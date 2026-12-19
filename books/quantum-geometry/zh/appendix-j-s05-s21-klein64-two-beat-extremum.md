# J.5.21 对手任取八格：两拍的极值与平局轨道附近的结构 {#sec-klein64-two-beat-extremum}

[J.5.16](appendix-j-s05-s16-klein64-low-rank.md#sec-klein64-low-rank) 第 7 节的引理 20 给出：对手任取按份分开的八格时，一拍之后权重之比的最小值 $\mathfrak z(\rho)$，以及取到它的八格。定理 W 证明了纯初态 $\gamma_1\ge4\gamma_2$ 时同一条历史上 $\mathsf z_2\ge\mathsf z_1\ge\mathsf z_0$。[定理 W 的精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/6b3e69e7a8b7c77557232896271b467ba757891b/experiments/quantum-geometry/replay/klein64-two-beat-certificate.py)。背景是 J.5.16 末节的猜想：纯态的 $\gamma_2<\tfrac15$ 时第一份胜出。对手每一拍任取八格时，它只在 $0<c\le\tfrac38$ 与 $0<1-c\le\tfrac1{40}$ 上已经证明（[J.5.22](appendix-j-s05-s22-klein64-threshold-small-retention.md#sec-klein64-threshold-small-retention) 证明了 $0<c\le\tfrac1{10}$，[J.5.24](appendix-j-s05-s24-klein64-threshold-retention-fifth.md#sec-klein64-threshold-retention-fifth) 以计算机辅助的证明延伸到 $0<c\le\tfrac38$；[J.5.20](appendix-j-s05-s20-klein64-threshold-near-one.md#sec-klein64-threshold-near-one) 定理 P⁺），其余的 $c$ 上连权重之比逐拍不减也只证到第二拍（定理 W）。第二份只占一格、每一拍第二份的基都含那一格的约化模型里，[J.5.23](appendix-j-s05-s23-klein64-threshold-one-cell.md#sec-klein64-threshold-one-cell) 与 [J.5.25](appendix-j-s05-s25-klein64-threshold-one-cell-high.md#sec-klein64-threshold-one-cell-high) 证明了 $0<c\le\tfrac9{20}$ 与 $\tfrac{23}{40}\le c\le\tfrac{619}{800}$ 上门槛恰为 $\tfrac15$（计算机辅助的证明）。本页第 2 节的一拍精确式给出 $0<c<\tfrac12$ 上这个猜想的一个充分条件，即可达的半拍态上的一个符号条件：它若逐拍成立，权重之比减 $4$ 每拍至少乘 $2/(1+4c^2)>1$（推论 1）；这个条件在前两拍对任意八格成立，在约化模型的一类历史上对每一拍成立（第 5 节命题 3、4），三拍起一般的历史只有数值。本页主要问的是不同历史之间的比较：对手每一拍都取引理 20 的八格（初态平局时，这就是每一拍都使当拍的态平局的八格），是不是使若干拍之后的权重之比最小的打法？回答分四层。两拍时回答是完整的。纯初态满足 $4\gamma_2\le\gamma_1$，并且 $\gamma_1\le250\gamma_2$ 或 $c\ge c_\sharp$（$c_\sharp\approx0.0969513663$ 是一个十三次整系数多项式的唯一正根），则对任意两组按份分开的八格，两拍之后的权重之比不低于逐拍取引理 20 的八格时的值（定理 E，第 3 节）。$0<c<c_\sharp$ 时有一个门槛 $\mathsf z_\sharp(c)>250$：初始的权重之比不超过门槛时结论成立，超过门槛时有精确的反例，例如 $c=\tfrac1{20}$、初始的权重之比为 $1000$（定理 E′，第 4 节）。三拍起这样的比较只有数值：反例只在 $c\le0.45$、权重之比已经很大时找到（第 5 节）。平局的轨道附近有一条精确的展开式，说明扰动的三个分量里只有张量分量使下一拍的比降低（第 6 节）。

证据。第 2 节的事实 1 至 5、推论 1、符号条件对八格取最小的式子与不减的判据，第 5 节的引理 4、5，命题 3、4，推论 2、3 与紧随推论 2、推论 3 的两段比较，第 3 节的引理 1 至 3 与定理 E 的第 1、2、3、5、6 步、第 4 节的判据在 $\check w^*$ 可行处是精确的这一条、定理 E′ 由证书推出结论的各步、第 6 节平局轨道的递推与它趋于零的条件、命题 1 与命题 2，是手工推导；命题 1 的两条恒等式另用符号计算核对（$\mathbf e$ 取第一个坐标向量，$R$ 取一般的迹为零的对称阵），命题 2 另用高精度数值核对，事实 1 至 5 另用四十位精度的随机 $5\times5$ 与 $8\times8$ 矩阵核对；推论 1、符号条件对八格取最小的式子与不减的判据所用的代数恒等式、命题 3 第一拍的恒等式、引理 5 的系数（由 $5\times5$ 矩阵直接算出，并与第 3 节第 2 步的式子对照）与命题 4 的递推另用符号计算核对，命题 3 与推论 2 另用五十位精度的 $8\times8$ 矩阵真实地走两拍核对（随机的八格，以及对符号条件的余量与推论 2 的两个比做爬山得到的八格），命题 4 的递推另用六十位精度的 $8\times8$ 矩阵在两种四格随机混用的历史上核对。定理 E 第 4 步的系数由符号计算得到，并与 J.5.16 定理 W 证明第 1 步的式子对照（精确计算）；第 2 步的式子另用四十位精度的真实两拍核对。定理 E 第 7 步的证书与定理 E′ 里 $\check w^*$ 可行的证书是计算机辅助的证明（精确有理数的伯恩斯坦系数与笛卡尔符号法则；每条证书都有两份独立写成的核对）。第 4 节的反例、$c_\sharp$ 的有理包围区间、第 6 节的例 2 与 J.5.16 的 (iv) 在本页记号下的值，是精确计算；例 1 另用五十位精度的 $8\times8$ 矩阵核对；定理 E′ 的反例另在 $c=\tfrac1{100},\tfrac1{20},\tfrac{19}{200}$ 各取一个超过门槛的初始之比，用精确有理数的 $8\times8$ 矩阵真实地走两拍核对。只是数值（`NUM`）的是：第 4 节门槛 $\mathsf z_\sharp(c)$ 的数值与它的最小值，第 5 节里上面列出的手工推导以外的内容（反例另用五十位精度核对；符号条件的余量小的候选另用六十至二百位精度从矩阵重算），但那里线性化的矩阵是手工推导。用到的前文结论是：J.5.16 第 7 节的引理 20 与它后面的例 (1)、(2)，定理 W（只用它证明第 1 步的式子），定理 F 末尾的平局轨道，推论 F，「只看当拍的条件不够」里的 (iv)；J.5.13 第 8 节「一拍后两份的迹」；[J.5.22](appendix-j-s05-s22-klein64-threshold-small-retention.md#sec-klein64-threshold-small-retention) 第 2 节引理 1 的 (M1)（一般的 $D$ 的记忆不等式 $\breve u\le c^2\mathsf z$）。

**记号。** 沿用 [J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat)，含义不变：保留率 $c=1-\eta$，结论 8 第 3 条的 $r_Q(c)$。沿用 [J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant)，含义不变：第 8 节的 $v,\Pi_1,\Pi_2,\gamma_1,\gamma_2$ 与 $\pi_i$（按 J.5.16 定理 W 证明第 1 步的用法，是 $v$ 在第一拍各格上的分量的平方）；“胜出”。沿用 [J.5.15](appendix-j-s05-s15-klein64-rate-near-one.md#sec-klein64-rate-near-one)，含义不变：$\varepsilon=1-c$。沿用 J.5.16，含义不变：对角块 $A,D$ 与跨叶块 $B$，八格 $\mathbf f_1,\dots,\mathbf f_8$（前四格在第一份），第 7 节的 $\rho_n,\mathsf S_n,\mathsf z_n,\mathsf z(\cdot)$（$\mathsf S_n=c\rho_n+\varepsilon\operatorname{diag}\rho_n$，$\rho_{n+1}=\mathsf S_n^2$，第一拍是 $\mathsf S_0$），$\lambda_i(\cdot)$（第 $i$ 大的本征值），引理 20 与定理 W 的 $\mathfrak z(\cdot),\mathsf A_k,\mathsf D_k$ 与 $\rho_1$ 的三块 $A_1,D_1,B_1$，定理 F 末尾的 $\mathfrak J,\mathfrak M_n$，以及「只看当拍的条件不够」的 (iv)。本页另引入的记号只在本页有效，与前文的同名字母无关：第 2 节的 $M$ 与它的三块 $A_M,D_M,B_M$，迹为零的部分 $(\cdot)_0$，$Q(\cdot),\breve u(\cdot),\breve s(\cdot)$，单位本征向量 $\mathbf h_k$，$\mathbb E_1,\mathbb E_2,\operatorname{Var}_1,\operatorname{Var}_2$，$\rho_n^\flat,\mathsf z_n^\flat$，推论 1 的倍率 $\breve m$ 与放宽量 $\breve k$；第 5 节的 $\breve y,\mathcal K,\mathcal K_0,\dots,\mathcal K_4,\breve\lambda$；末节的 $\breve\theta$；第 3、4 节的 $\hat\pi_i,\hat{\mathsf A}_m,\hat{\mathsf D}_m,\tilde A_1,\tilde D_1,\tilde B_1,\mathcal N_1,\mathcal N_2,\mathcal N_\times,\mathcal N_2^\circ,\mathcal N_\times^\circ,\mathcal N_1^\flat,\mathcal N_\times^\flat,\check\pi_i,\check{\mathsf A}_m,\check w,\check w^*,\mathcal P,\mathcal P_0,\dots,\mathcal P_4,\mathcal P^\sharp,\mathcal P^\sharp_0,c_\sharp,\ell_\sharp,\mathsf z_\sharp(\cdot)$；第 2、6 节的 $\mathbf u$（$D$ 的秩为一时 $D=\mathbf u\mathbf u^{\!\top}$ 的单位向量）与 $\boldsymbol\beta=B\mathbf u$；第 6 节的 $Y,w,\breve x,\breve x_n,\breve x_\pm,\breve f,\mathbf e,T_{\mathbf e},\Pi_{\mathbf e}^\perp,R,\breve q,\mathbf r,R_\perp,\mathcal O_3,\breve t_k$（第 5 节的命题 4 与线性化也用其中的 $Y,w,\breve x,\breve x_+,\mathbf e,T_{\mathbf e},R,\breve q$，含义相同）。

## 结论与骨架

问题的形状是这样的。初态是纯态 $\rho_0=vv^{\!\top}$，$\gamma_1\ge4\gamma_2>0$，对手每一拍任取一组按份分开的八格。引理 20 说，一拍之内，八格的最佳取法使 $A$ 的对角元相等、使 $D$ 成为对角阵；这时 $\mathsf S_n$ 与取哪一组这样的八格无关（事实 3）。把这样走出的轨道记作 $\rho_n^\flat$，它的权重之比记作 $\mathsf z_n^\flat$；它只依赖 $c$、$\mathsf z_0$ 与 $n$。$\mathsf z_0=4$ 时它就是 J.5.16 例 (2) 的平局轨道，$\mathsf z_n^\flat=4$。要问的是：任一条历史是否都有 $\mathsf z_n\ge\mathsf z_n^\flat$？

各条结论如下。

- 一拍的精确式（第 2 节，手工推导）。把 $\operatorname{Tr}D$ 归一之后，一拍之后的权重之比减 $4$ 等于一个只含 $\mathsf z-4$、$Q$ 与 $\breve s$ 的分式（事实 1）；$D$ 的秩为一时，$Q/4$ 是两份看到的本征值的方差之差（事实 4）；八格不摊平第一份时，$Q$ 多出一项非负的增益（事实 2）；引理 20 的值由此重写（事实 3）；半拍态的跨叶块受一条记忆不等式约束（事实 5）。由事实 1 与一般的 $D$ 的记忆不等式，只要半拍态满足符号条件 $Q/(\operatorname{Tr}D)^2+4\breve s\ge0$，下一拍的权重之比减 $4$ 就至少是 $\mathsf z-4$ 的 $(2+\tfrac14(\mathsf z-4))/(1+c^2\mathsf z)$ 倍，$0<c\le\tfrac12$ 时至少是 $2/(1+4c^2)$ 倍（推论 1）；对当拍的八格取最小，半拍态上的符号条件等价于整拍态上的 $c^2Q(\rho)/(\operatorname{Tr}D_\rho)^2+4\breve s(\rho)\ge0$，最小值只在引理 20 的八格上取到；权重之比不减也有一个同样形状的判据。
- 两拍的极值（第 3 节，定理 E，手工推导与计算机辅助的证明）。在完整的八维模型里，两份的八格都任取：$0<c<1$，$\mathsf z_0\ge4$，并且 $\mathsf z_0\le250$ 或 $c\ge c_\sharp$，则 $\mathsf z_2\ge\mathsf z_2^\flat$。证明把问题化成第一拍的格上权重的中心矩的一个多项式，再用两条矩不等式化成一个两变量多项式 $\mathcal P^\sharp_0(c,\mathsf z_0)$ 的非负性。
- 范围之外（第 4 节，定理 E′，手工推导与计算机辅助的证明；门槛的数值是 `NUM`）。上面的化简在一族权重上取等，并且在 $\mathcal P^\sharp<0$ 处最优点 $\check w^*$ 总是可行的。所以对 $0<c<1$、$\mathsf z_0\ge4$，$\mathsf z_2\ge\mathsf z_2^\flat$ 对全部两拍的八格成立当且仅当 $\mathcal P^\sharp_0(c,\mathsf z_0)\ge0$。$c\ge c_\sharp$ 时这总成立；$0<c<c_\sharp$ 时它恰在 $\mathsf z_0\le\mathsf z_\sharp(c)$ 时成立，$\mathsf z_\sharp(c)>250$，超过门槛就有精确的反例；例如 $c=\tfrac1{20}$、$\mathsf z_0=1000$ 时 $\mathsf z_2-\mathsf z_2^\flat\approx-1670.56$。门槛的最小值约为 $279.41$（`NUM`）。
- 更多拍（第 5 节；引理、命题与推论是手工推导，其余是 `NUM`）。三拍起 $\mathsf z_n\ge\mathsf z_n^\flat$ 不再普遍成立：在 $c\le0.45$ 找到反例，找到的反例处 $\mathsf z_n^\flat$ 都不低于约 $328$；$c\ge0.5$ 没有找到。$\mathsf z_n\ge\min(\mathsf z_n^\flat,19)$、权重之比逐拍不减、$\mathsf z_0=4$ 时 $\mathsf z_n\ge4$，都没有找到反例。符号条件在完整模型的前两拍对任意八格成立（命题 3，第二拍化到约化模型里第二拍的 $Q$ 的一个下界，引理 5），所以 $0<c\le\tfrac12$ 时 $\mathsf z_2-4\ge(2/(1+4c^2))^2(\mathsf z_0-4)$（推论 2）；约化模型里，每一拍第一份的四格或者使 $\Pi_1v$ 的方向四格等幅、或者含这个方向时，半拍态落在一个前向不变的类里，类上 $Q\ge0$，$0<c<\tfrac12$ 时第一份胜出（命题 4、推论 3）。三拍起一般的历史上符号条件没有找到反例；$c\ge\tfrac12$ 时可达态上每拍的相对增量的下确界数值上为正，并与平局族的线性化比较。
- 平局轨道附近（第 6 节，手工推导）。以跨叶块定坐标，把半拍态写成平局形状加一个迹为零的扰动 $R$。下一拍的 $Q$ 有精确的展开式（命题 1）；在权重平局处，它的二次部分是 $(2+3\breve x)(2+\breve x)Q$ 加上三个分量的平方项，标量分量与向量分量的系数为正，张量分量的系数为负。由此有 $Q=0$ 而下一拍 $Q<0$ 的显式的态（例 2）；J.5.16 的 (iv) 是同一种现象。逐拍取引理 20 的八格时，三个分量的一阶倍率也算了出来（命题 2）。

## 归一的块与一拍的精确式

本节对任意半正定的 $M$（八格上的 $8\times8$ 矩阵）陈述，$\operatorname{Tr}D_M>0$。$A_M,D_M,B_M$ 是 $M$ 的两个对角块与跨叶块，$\mathsf z(M)=\operatorname{Tr}A_M/\operatorname{Tr}D_M$。第一份上的矩阵 $X$ 的迹为零的部分记作 $X_0=X-\tfrac14(\operatorname{Tr}X)\Pi_1$。定义

$$
Q(M)=\lVert(A_M)_0\rVert_F^2-3\lVert B_M\rVert_F^2,\qquad \breve u(M)=\frac{\lVert B_M\rVert_F^2}{(\operatorname{Tr}D_M)^2},\qquad \breve s(M)=1-\frac{\operatorname{Tr}D_M^2}{(\operatorname{Tr}D_M)^2}.
$$

$Q$ 对 $M$ 是二次齐次的，$\breve u,\breve s$ 是零次齐次的。$0\le\breve s(M)\le\tfrac34$，$\breve s(M)=0$ 当且仅当 $D_M$ 的秩为一。

**事实 1（$M^2$ 的权重之比；手工推导）。** 记 $\mathsf z=\mathsf z(M)$。则

$$
\mathsf z(M^2)-4=\frac{2(\mathsf z-4)+\tfrac14(\mathsf z-4)^2+Q(M)/(\operatorname{Tr}D_M)^2+4\breve s(M)}{1+\breve u(M)-\breve s(M)} .
$$

*证明。* $M^2$ 在第一份上的迹是 $\operatorname{Tr}A_M^2+\lVert B_M\rVert_F^2$，在第二份上是 $\operatorname{Tr}D_M^2+\lVert B_M\rVert_F^2$。又 $\operatorname{Tr}A_M^2=\lVert(A_M)_0\rVert_F^2+\tfrac14(\operatorname{Tr}A_M)^2$。两份的迹都除以 $(\operatorname{Tr}D_M)^2$，第一份是 $\lVert(A_M)_0\rVert_F^2/(\operatorname{Tr}D_M)^2+\tfrac14\mathsf z^2+\breve u$，第二份是 $1-\breve s+\breve u$。第一份减去第二份的 $4$ 倍，再用 $\tfrac14\mathsf z^2-4=2(\mathsf z-4)+\tfrac14(\mathsf z-4)^2$。∎

**事实 2（不摊平的增益；手工推导）。** 设 $\rho\ge0$，八格按份分开，$\mathsf S=c\rho+\varepsilon\operatorname{diag}\rho$。则 $\operatorname{Tr}D_{\mathsf S}=\operatorname{Tr}D_\rho$，$B_{\mathsf S}=cB_\rho$，并且

$$
Q(\mathsf S)=c^2Q(\rho)+(1-c^2)\bigl\lVert\operatorname{diag}\bigl((A_\rho)_0\bigr)\bigr\rVert_F^2\ge c^2Q(\rho),
$$

等号当且仅当 $A_\rho$ 在第一份的四格里对角元相等。*证明。* $\operatorname{diag}$ 保持每一份的迹，不改变跨叶块以外的分块结构，并把跨叶块变成零，所以 $B_{\mathsf S}=cB_\rho$。$\operatorname{diag}(\tfrac14(\operatorname{Tr}A_\rho)\Pi_1)=\tfrac14(\operatorname{Tr}A_\rho)\Pi_1$，所以 $(A_{\mathsf S})_0=cX+\varepsilon\operatorname{diag}X$，$X=(A_\rho)_0$。由 $\langle X,\operatorname{diag}X\rangle=\lVert\operatorname{diag}X\rVert_F^2$，$\lVert cX+\varepsilon\operatorname{diag}X\rVert_F^2=c^2\lVert X\rVert_F^2+(2c\varepsilon+\varepsilon^2)\lVert\operatorname{diag}X\rVert_F^2$，而 $2c\varepsilon+\varepsilon^2=1-c^2$。∎

**事实 3（引理 20 的重写；手工推导）。** 记 $\mathsf z=\mathsf z(\rho)$。则

$$
\mathfrak z(\rho)-4=\frac{2(\mathsf z-4)+\tfrac14(\mathsf z-4)^2+c^2Q(\rho)/(\operatorname{Tr}D_\rho)^2+4\breve s(\rho)}{1+c^2\breve u(\rho)-\breve s(\rho)} .
$$

在引理 20 的任何一组取到最小值的八格里，$\mathsf S=c\rho+\varepsilon\bigl(\tfrac14(\operatorname{Tr}A_\rho)\Pi_1+D_\rho\bigr)$，与取哪一组无关。*证明。* 取到最小值的八格使 $A_\rho$ 的对角元都等于 $\tfrac14\operatorname{Tr}A_\rho$，并且 $D_\rho$ 在第二份的四格里是对角的，所以 $\operatorname{diag}\rho=\tfrac14(\operatorname{Tr}A_\rho)\Pi_1+D_\rho$，这给出第二句。于是 $D_{\mathsf S}=D_\rho$，$\breve s(\mathsf S)=\breve s(\rho)$；由事实 2，$Q(\mathsf S)=c^2Q(\rho)$，$\breve u(\mathsf S)=c^2\breve u(\rho)$；$\mathsf z(\mathsf S)=\mathsf z$。把这些代入事实 1（$M=\mathsf S$）。∎

$\mathsf z=4$ 时，事实 3 说 $\mathfrak z(\rho)\ge4$ 当且仅当 $c^2Q(\rho)+4(\operatorname{Tr}D_\rho)^2\breve s(\rho)\ge0$。乘以 $\operatorname{Tr}D_\rho$，这就是引理 20 之后通分的式子在 $\operatorname{Tr}A=4\operatorname{Tr}D$ 时的值：第一项变成 $4\operatorname{Tr}D\,\bigl((\operatorname{Tr}D)^2-\operatorname{Tr}D^2\bigr)$，第二项变成 $c^2\operatorname{Tr}D\,Q(\rho)$。

由事实 3 的第二句，从纯初态出发逐拍取引理 20 的八格，轨道 $\rho_{n+1}^\flat=\bigl(c\rho_n^\flat+\varepsilon(\tfrac14(\operatorname{Tr}A_n^\flat)\Pi_1+D_n^\flat)\bigr)^2$ 是唯一确定的（$A_n^\flat,D_n^\flat$ 是 $\rho_n^\flat$ 的两个对角块），记 $\mathsf z_n^\flat=\mathsf z(\rho_n^\flat)$。这个映射与两份里各自的正交变换交换，而权重之比相同的两个单位纯态差一个这样的变换，所以 $\mathsf z_n^\flat$ 只依赖 $c$、$\mathsf z_0$ 与 $n$。$\mathsf z_0=4$ 时，引理 20 的八格就是使 $v$ 五格等幅的八格，这条轨道是 J.5.16 例 (2) 的平局轨道。

**事实 4（两个方差之差；手工推导）。** 设 $D_M$ 的秩为一，$\operatorname{Tr}D_M=1$。这时 $M$ 落在第一份与 $D_M$ 的值域张成的五维子空间里（见证明）；取 $M$ 在这个子空间里的五个两两正交的单位本征向量 $\mathbf h_1,\dots,\mathbf h_5$，本征值是 $\lambda_k(M)$（$k\le5$；其余三个本征值为零）。第一份给第 $k$ 个本征值权重 $\tfrac14\lVert\Pi_1\mathbf h_k\rVert^2$，第二份给它权重 $\lVert\Pi_2\mathbf h_k\rVert^2$；两组权重各自之和为 $1$。记这两个分布下本征值的均值为 $\mathbb E_1,\mathbb E_2$、方差为 $\operatorname{Var}_1,\operatorname{Var}_2$。则 $\mathbb E_1-\mathbb E_2=\tfrac14(\mathsf z(M)-4)$，

$$
\operatorname{Var}_1-\operatorname{Var}_2=\tfrac14Q(M).
$$

*证明。* $D_M$ 的秩为一时，$M$ 落在第一份与 $D_M$ 的值域张成的五维子空间里（半正定阵在 $D_M$ 的核上的跨叶块为零），所以 $\sum_k\lVert\Pi_2\mathbf h_k\rVert^2=1$，$\sum_k\lVert\Pi_1\mathbf h_k\rVert^2=4$。$\sum_k\lambda_k^p\lVert\Pi_\alpha\mathbf h_k\rVert^2=\operatorname{Tr}(\Pi_\alpha M^p)$。$p=1$ 给出 $\mathbb E_1=\tfrac14\operatorname{Tr}A_M$、$\mathbb E_2=1$。$p=2$ 给出 $\operatorname{Var}_1=\tfrac14(\operatorname{Tr}A_M^2+\lVert B_M\rVert_F^2)-\tfrac1{16}(\operatorname{Tr}A_M)^2=\tfrac14(\lVert(A_M)_0\rVert_F^2+\lVert B_M\rVert_F^2)$，$\operatorname{Var}_2=1+\lVert B_M\rVert_F^2-1=\lVert B_M\rVert_F^2$。相减。∎

解释。平局（$\mathsf z(M)=4$）时两个均值相同；事实 1 说 $M^2$ 的权重之比高于 $4$ 当且仅当第一份看到的本征值比第二份看到的更分散。

**事实 5（记忆不等式；手工推导）。** 设 $\rho\ge0$，$D_\rho$ 的秩为一，八格按份分开，$\mathsf S=c\rho+\varepsilon\operatorname{diag}\rho$，$\operatorname{Tr}D_\rho=1$。则

$$
A_{\mathsf S}\succeq\frac1c\,B_{\mathsf S}B_{\mathsf S}^{\!\top}+\frac{\varepsilon}{c^2}\operatorname{diag}\bigl(B_{\mathsf S}B_{\mathsf S}^{\!\top}\bigr),\qquad \breve u(\mathsf S)\le c^2\,\mathsf z(\mathsf S),
$$

$\rho$ 是纯态时后一条取等号。*证明。* 记 $D_\rho=\mathbf u\mathbf u^{\!\top}$，$\mathbf u$ 是单位向量。半正定性使 $B_\rho$ 在 $D_\rho$ 的核上为零，所以 $B_\rho=\boldsymbol\beta\mathbf u^{\!\top}$（$\boldsymbol\beta=B_\rho\mathbf u$），舒尔补给出 $A_\rho\succeq\boldsymbol\beta\boldsymbol\beta^{\!\top}$。$\operatorname{diag}$ 保持半正定序，所以 $A_{\mathsf S}=cA_\rho+\varepsilon\operatorname{diag}A_\rho\succeq c\,\boldsymbol\beta\boldsymbol\beta^{\!\top}+\varepsilon\operatorname{diag}(\boldsymbol\beta\boldsymbol\beta^{\!\top})$；又 $B_{\mathsf S}B_{\mathsf S}^{\!\top}=c^2\boldsymbol\beta\boldsymbol\beta^{\!\top}$，这是第一条。取迹：$\operatorname{Tr}A_{\mathsf S}\ge(c+\varepsilon)\lvert\boldsymbol\beta\rvert^2=\lVert B_{\mathsf S}\rVert_F^2/c^2$，而 $\operatorname{Tr}D_{\mathsf S}=1$，这是第二条。$\rho$ 是纯态时舒尔补为零，取迹的一步取等号。∎

$D_\rho$ 的秩不为一时，后一条仍成立：这是 [J.5.22](appendix-j-s05-s22-klein64-threshold-small-retention.md#sec-klein64-threshold-small-retention) 第 2 节引理 1 的 (M1)，对每个 $\rho\ge0$（$\operatorname{Tr}D_\rho>0$）与每组按份分开的八格，$\mathsf S=c\rho+\varepsilon\operatorname{diag}\rho$ 满足 $\breve u(\mathsf S)\le c^2\mathsf z(\mathsf S)$。

**推论 1（归约；手工推导）。** 设 $\rho\ge0$，$\operatorname{Tr}D_\rho>0$，八格按份分开，$\mathsf S=c\rho+\varepsilon\operatorname{diag}\rho$，$\mathsf z=\mathsf z(\mathsf S)\ge4$。若 $\mathsf S$ 满足符号条件

$$
\frac{Q(\mathsf S)}{(\operatorname{Tr}D_{\mathsf S})^2}+4\breve s(\mathsf S)\ge0 ,
$$

则

$$
\mathsf z(\mathsf S^2)-4\ \ge\ \frac{2(\mathsf z-4)+\tfrac14(\mathsf z-4)^2}{1+c^2\mathsf z} ;
$$

特别地，$0<c\le\tfrac12$ 时 $\mathsf z(\mathsf S^2)-4\ge\breve m\,(\mathsf z-4)$，$\breve m=2/(1+4c^2)$。更一般地，若只有 $Q(\mathsf S)/(\operatorname{Tr}D_{\mathsf S})^2+4\breve s(\mathsf S)\ge-\breve k\,(\mathsf z-4)$，其中 $0\le\breve k<2$ 且 $4c^2(1-\breve k)\le1$（$c\le\tfrac12$ 时后一条自动成立），则 $\mathsf z(\mathsf S^2)-4\ge\tfrac{2-\breve k}{1+4c^2}(\mathsf z-4)$；这个倍率大于 $1$ 当且仅当 $\breve k<1-4c^2$。*证明。* 记 $L=\mathsf z-4\ge0$。事实 1 取 $M=\mathsf S$：分母 $1+\breve u-\breve s=(\operatorname{Tr}D_{\mathsf S}^2+\lVert B_{\mathsf S}\rVert_F^2)/(\operatorname{Tr}D_{\mathsf S})^2>0$，由 (M1) 它不超过 $1+\breve u\le1+c^2\mathsf z$；分子不小于 $(2-\breve k)L+\tfrac14L^2\ge0$。所以 $\mathsf z(\mathsf S^2)-4\ge\bigl((2-\breve k)L+\tfrac14L^2\bigr)/(1+4c^2+c^2L)$。又

$$
(2-\breve k)L+\tfrac14L^2-\frac{2-\breve k}{1+4c^2}\,L\,(1+4c^2+c^2L)=\frac{1-4c^2(1-\breve k)}{4(1+4c^2)}\,L^2\ \ge\ 0 .
$$

$\breve k=0$ 是前两条。∎

**符号条件对八格取最小（手工推导）。** 设 $\rho\ge0$，$\operatorname{Tr}D_\rho>0$，八格按份分开，$\mathsf S=c\rho+\varepsilon\operatorname{diag}\rho$。则

$$
\frac{Q(\mathsf S)}{(\operatorname{Tr}D_{\mathsf S})^2}+4\breve s(\mathsf S)=c^2\frac{Q(\rho)}{(\operatorname{Tr}D_\rho)^2}+4\breve s(\rho)+(1-c^2)\,\frac{\bigl\lVert\operatorname{diag}\bigl((A_\rho)_0\bigr)\bigr\rVert_F^2+4\bigl(\lVert D_\rho\rVert_F^2-\lVert\operatorname{diag}D_\rho\rVert_F^2\bigr)}{(\operatorname{Tr}D_\rho)^2} .
$$

最后一项非负，为零当且仅当 $A_\rho$ 在第一份的四格里对角元相等、$D_\rho$ 在第二份的四格里是对角的，即八格是引理 20 的一组取到最小值的八格。所以对八格取最小，左端的最小值是 $c^2Q(\rho)/(\operatorname{Tr}D_\rho)^2+4\breve s(\rho)$，只在引理 20 的八格上取到；$D_\rho$ 的秩为一时它是 $c^2Q(\rho)/(\operatorname{Tr}D_\rho)^2$。*证明。* $\operatorname{Tr}D_{\mathsf S}=\operatorname{Tr}D_\rho$。第一项与 $\lVert\operatorname{diag}((A_\rho)_0)\rVert_F^2$ 来自事实 2；把事实 2 证明里的恒等式用于 $X=D_\rho$，$\lVert D_{\mathsf S}\rVert_F^2=c^2\lVert D_\rho\rVert_F^2+(1-c^2)\lVert\operatorname{diag}D_\rho\rVert_F^2$，所以 $\breve s(\mathsf S)=\breve s(\rho)+(1-c^2)\bigl(\lVert D_\rho\rVert_F^2-\lVert\operatorname{diag}D_\rho\rVert_F^2\bigr)/(\operatorname{Tr}D_\rho)^2$。$\lVert\operatorname{diag}D_\rho\rVert_F^2\le\lVert D_\rho\rVert_F^2$，等号当且仅当 $D_\rho$ 的非对角元为零。∎

于是半拍态上的符号条件可以换成整拍态上一个不含当拍八格的不等式：对手每拍任取八格时，可达的半拍态都满足符号条件，当且仅当可达的整拍态 $\rho_n$ 都满足 $c^2Q(\rho_n)/(\operatorname{Tr}D_{\rho_n})^2+4\breve s(\rho_n)\ge0$；$D_{\rho_n}$ 的秩为一时就是 $Q(\rho_n)\ge0$。

**权重之比不减的判据（手工推导）。** 对第 2 节开头的任意 $M$，记 $\mathsf z=\mathsf z(M)$，则 $\mathsf z(M^2)\ge\mathsf z$ 当且仅当

$$
\frac{Q(M)}{(\operatorname{Tr}D_M)^2}+(\mathsf z-4)\bigl(\tfrac14\mathsf z-\breve u(M)\bigr)+\mathsf z\,\breve s(M)\ \ge\ 0 .
$$

*证明。* 由事实 1，$\mathsf z(M^2)-\mathsf z$ 等于事实 1 的分子减去 $(\mathsf z-4)(1+\breve u-\breve s)$ 再除以正的分母 $1+\breve u-\breve s$；用 $2+\tfrac14(\mathsf z-4)-1=\tfrac14\mathsf z$ 与 $4+(\mathsf z-4)=\mathsf z$，这个差恰是上式的左端。∎

解释。推论 1 只用到事实 1、$\breve s\ge0$ 与 (M1)。纯初态 $\mathsf z_0>4$、$0<c<\tfrac12$ 时，若每一个可达的半拍态 $\mathsf S_n$ 都满足符号条件，则 $\mathsf z_n-4\ge\breve m^n(\mathsf z_0-4)\to\infty$，$\breve m>1$，第一份胜出；而 $\mathsf z_0=4$ 时逐拍取引理 20 的八格使权重之比一直是 $4$（J.5.16 例 (2)）。所以对 $0<c<\tfrac12$，可达的半拍态上的符号条件是“纯态的门槛恰为 $\tfrac15$”的充分条件；$c=\tfrac12$ 时 $\breve m=1$，推论 1 只给出不减。$\mathsf z=4$ 时事实 1 的分子就是符号条件的左端，所以 $\mathsf z(\mathsf S^2)\ge4$ 当且仅当符号条件成立；$\mathsf S$ 取引理 20 的八格时，这就是事实 3 后面那一句的判据（那时 $Q(\mathsf S)=c^2Q(\rho)$，$\breve s(\mathsf S)=\breve s(\rho)$）。符号条件是可达态的性质，不能只靠当拍传下去：第 6 节的例 2 里 $\mathsf z(M)=4$、$Q(M)=0$、$\breve s(M)=0$，$M$ 满足符号条件，而下一拍取引理 20 的八格得到的半拍态 $\mathsf S'$ 有 $\breve s(\mathsf S')=0$、$Q(\mathsf S')=c^2Q(M^2)<0$，不满足它；J.5.16 的 (iv) 也是这样。所以证明它要用到初态是纯态（第 5 节命题 3、4）。

## 两拍的极值

**定理 E（两拍的极值；手工推导，其中第 4 步的展开是精确计算，第 7 步是计算机辅助的证明）。** 设 $0<c<1$，纯初态满足 $\gamma_1\ge4\gamma_2>0$，并且 $\mathsf z_0\le250$ 或 $c\ge c_\sharp$；这里 $c_\sharp$ 是多项式

$$
\ell_\sharp(c)=144c^{13}+1584c^{12}+5592c^{11}+8280c^{10}+9313c^9+8631c^8+6844c^7+4732c^6+2614c^5+1042c^4+324c^3+52c^2+c-1
$$

唯一的正根，$c_\sharp\approx0.0969513663$（第 7 步）。对手在前两拍各任取一组按份分开的八格（完整的八维模型，两份都任取，两拍的可以不同）。则

$$
\mathsf z_2\ge\mathsf z_2^\flat .
$$

*证明。* 取 $v$ 为单位向量，第一拍的八格是 $\mathbf f_1,\dots,\mathbf f_8$，$\pi_i=\langle\mathbf f_i,v\rangle^2$。记 $\mathsf z=\mathsf z_0=\gamma_1/\gamma_2$，$\hat\pi_i=\pi_i/\gamma_2$，$\hat{\mathsf A}_m=\sum_{i\le4}\hat\pi_i^m=\mathsf A_m/\gamma_2^m$，$\hat{\mathsf D}_m=\sum_{i\ge5}\hat\pi_i^m=\mathsf D_m/\gamma_2^m$；于是 $\hat{\mathsf A}_1=\mathsf z$，$\hat{\mathsf D}_1=1$，$1/\gamma_2=\mathsf z+1$。

*第 1 步：第二拍。* 由引理 20，对第一拍的每组八格，$\mathsf z_2\ge\mathfrak z(\rho_1)$，等号在第二拍取引理 20 的八格时取到。所以只需对第一拍的八格比较 $\mathfrak z(\rho_1)$。

*第 2 步：$\mathfrak z(\rho_1)$ 的式子。* 记 $\tilde A_1=A_1/\gamma_2^2$，$\tilde D_1=D_1/\gamma_2^2$，$\tilde B_1=B_1/\gamma_2^2$。把 J.5.16 定理 W 证明第 1 步的式子除以 $\gamma_2$ 的相应次幂，并用 $\gamma_1=\mathsf z\gamma_2$、$1/\gamma_2=\mathsf z+1$，得

$$
\begin{aligned}
\operatorname{Tr}\tilde A_1&=(1-c^2)\hat{\mathsf A}_2+c^2\mathsf z(\mathsf z+1),\\
\operatorname{Tr}\tilde A_1^2&=c^4\mathsf z^4+4c^3\varepsilon\mathsf z^2\hat{\mathsf A}_2+4c^2\varepsilon^2\mathsf z\hat{\mathsf A}_3+2c^2\varepsilon^2\hat{\mathsf A}_2^2+\varepsilon^3(3c+1)\hat{\mathsf A}_4\\
&\quad+2c^2\bigl(c^2\mathsf z^3+2c\varepsilon\mathsf z\hat{\mathsf A}_2+\varepsilon^2\hat{\mathsf A}_3\bigr)+c^4\mathsf z^2,\\
\operatorname{Tr}\tilde D_1^2&=c^4+4c^3\varepsilon\hat{\mathsf D}_2+4c^2\varepsilon^2\hat{\mathsf D}_3+2c^2\varepsilon^2\hat{\mathsf D}_2^2+\varepsilon^3(3c+1)\hat{\mathsf D}_4\\
&\quad+2c^2\mathsf z\bigl(c^2+2c\varepsilon\hat{\mathsf D}_2+\varepsilon^2\hat{\mathsf D}_3\bigr)+c^4\mathsf z^2,\\
\lVert\tilde B_1\rVert_F^2&=c^2\Bigl[\varepsilon^2(\hat{\mathsf A}_3+\mathsf z\hat{\mathsf D}_3)+2\varepsilon^2\hat{\mathsf A}_2\hat{\mathsf D}_2+2c\varepsilon(\hat{\mathsf A}_2+\mathsf z\hat{\mathsf D}_2)(1+\mathsf z)+c^2\mathsf z(1+\mathsf z)^2\Bigr].
\end{aligned}
$$

记 $\mathcal N_1=c^2\operatorname{Tr}\tilde A_1^2+\tfrac14(1-c^2)(\operatorname{Tr}\tilde A_1)^2$，$\mathcal N_2=\operatorname{Tr}\tilde D_1^2$，$\mathcal N_\times=c^2\lVert\tilde B_1\rVert_F^2$。引理 20 的式子是零次齐次的，所以

$$
\mathfrak z(\rho_1)=\frac{\mathcal N_1+\mathcal N_\times}{\mathcal N_2+\mathcal N_\times} .
$$

*第 3 步：第二份集中在一格时最小。* 第二份的四个 $\hat\pi_i$ 非负、和为 $1$，所以 $\hat{\mathsf D}_m\le1$，等号当且仅当第二份只占一格。$\mathcal N_2$ 与 $\mathcal N_\times$ 对 $\hat{\mathsf D}_2,\hat{\mathsf D}_3,\hat{\mathsf D}_4,\hat{\mathsf D}_2^2$ 的系数都非负（由上面的式子逐项读出），$\mathcal N_1$ 不含 $\hat{\mathsf D}_m$。记 $\mathcal N_2^\circ,\mathcal N_\times^\circ$ 为 $\hat{\mathsf D}_2=\hat{\mathsf D}_3=\hat{\mathsf D}_4=1$ 时的值；直接代入，$\mathcal N_2^\circ=(1+c^2\mathsf z)^2$。于是 $\mathcal N_2\le\mathcal N_2^\circ$，$\mathcal N_\times\le\mathcal N_\times^\circ$。又 $\operatorname{Tr}\tilde A_1^2\ge\tfrac14(\operatorname{Tr}\tilde A_1)^2$，所以 $\mathcal N_1\ge\tfrac14(\operatorname{Tr}\tilde A_1)^2$；由 $\hat{\mathsf A}_2\ge\tfrac14\mathsf z^2$，

$$
\operatorname{Tr}\tilde A_1-2(1+c^2\mathsf z)\ge\tfrac14\mathsf z^2-2+c^2\bigl(\tfrac34\mathsf z^2-\mathsf z\bigr)>0\qquad(\mathsf z\ge4),
$$

所以 $\mathcal N_1>\mathcal N_2^\circ$。两个正数之比大于 $1$ 时，给分子与分母加上同一个非负数，比不增大，加得越多比越小。因此

$$
\mathfrak z(\rho_1)\ge\frac{\mathcal N_1+\mathcal N_\times}{\mathcal N_2^\circ+\mathcal N_\times}\ge\frac{\mathcal N_1+\mathcal N_\times^\circ}{\mathcal N_2^\circ+\mathcal N_\times^\circ} .
$$

右端是第一拍的八格把第二份集中在一格、第一份的权重不变时的 $\mathfrak z(\rho_1)$。所以只需对第一份的四个权重比较这个值。

*第 4 步：中心矩。* 第一拍取引理 20 的八格时，$\hat\pi_i=\tfrac14\mathsf z$（$i\le4$），第二份只占一格；记这时的 $\mathcal N_1,\mathcal N_\times^\circ$ 为 $\mathcal N_1^\flat,\mathcal N_\times^\flat$，于是 $\mathsf z_2^\flat=(\mathcal N_1^\flat+\mathcal N_\times^\flat)/(\mathcal N_2^\circ+\mathcal N_\times^\flat)$。记 $\check\pi_i=\hat\pi_i-\tfrac14\mathsf z$（$i\le4$，四者之和为零），$\check{\mathsf A}_m=\sum_{i\le4}\check\pi_i^m$，并令

$$
\mathcal P=256\Bigl[(\mathcal N_1+\mathcal N_\times^\circ)(\mathcal N_2^\circ+\mathcal N_\times^\flat)-(\mathcal N_1^\flat+\mathcal N_\times^\flat)(\mathcal N_2^\circ+\mathcal N_\times^\circ)\Bigr].
$$

两个分母为正，所以第 3 步右端不低于 $\mathsf z_2^\flat$ 当且仅当 $\mathcal P\ge0$。把 $\hat{\mathsf A}_m$ 用 $\mathsf z$ 与 $\check{\mathsf A}_2,\check{\mathsf A}_3,\check{\mathsf A}_4$ 写出并展开（精确计算），$\mathcal P$ 只含四个单项式：

$$
\mathcal P=\mathcal P_1\check{\mathsf A}_2+\mathcal P_2\check{\mathsf A}_2^2+\mathcal P_3\check{\mathsf A}_3+\mathcal P_4\check{\mathsf A}_4 ,
$$

其中 $\mathcal P_0=9c^6\mathsf z^3+6c^5\mathsf z^3+24c^5\mathsf z^2+c^4\mathsf z^3+24c^4\mathsf z^2+16c^4\mathsf z+32c^2\mathsf z+16>0$，$\mathcal P_2=4\varepsilon^2(7c^4-2c^3+2c+1)\mathcal P_0$，$\mathcal P_4=16c^2\varepsilon^3(3c+1)\mathcal P_0$（$7c^4-2c^3+2c+1=7c^4+2c(1-c^2)+1>0$，所以 $\mathcal P_2,\mathcal P_4>0$），以及

$$
\begin{aligned}
\frac{\mathcal P_1}{\varepsilon}&=c^4(48c^7+168c^6+93c^5+115c^4+58c^3+22c^2+9c-1)\,\mathsf z^5+8c^4(6c^7+18c^6+88c^5+101c^4+62c^3+28c^2+12c+5)\,\mathsf z^4\\
&\quad+16c^2(-15c^9+15c^8+75c^7+61c^6+58c^5+74c^4+22c^3+22c^2+4c+4)\,\mathsf z^3\\
&\quad+32(-12c^{10}+16c^9+20c^8+56c^7+32c^6+14c^5+22c^4+5c^3+5c^2+c+1)\,\mathsf z^2+64c^2(16c^4+13c^3+7c^2+2c+2)\,\mathsf z+512c^4,\\
\frac{\mathcal P_3}{4c^2\varepsilon^2}&=c^2(24c^6+72c^5+67c^4+32c^3-2c^2-1)\,\mathsf z^4+8c^4(c+1)(3c^3+9c^2+25c+11)\,\mathsf z^3\\
&\quad+16c^2(c+1)(-3c^5+15c^4+4c^3+4c^2+8c+8)\,\mathsf z^2+64(2c^6+6c^4+c^2+2c+1)\,\mathsf z+192c^2 .
\end{aligned}
$$

$\check{\mathsf A}_2=0$ 时四个 $\check\pi_i$ 都为零，$\mathcal P=0$。下面设 $\check{\mathsf A}_2>0$。

**引理 1（四阶矩；手工推导）。** 四个实数 $\check\pi_i$ 之和为零，记 $\check{\mathsf A}_m=\sum\check\pi_i^m$。则 $\check{\mathsf A}_3^2\le\check{\mathsf A}_2\bigl(\check{\mathsf A}_4-\tfrac14\check{\mathsf A}_2^2\bigr)$，等号当且仅当 $(\check\pi_i)$ 是 $(3t,-t,-t,-t)$ 或 $(t,t,-t,-t)$ 的置换。*证明。* 对两组数 $\check\pi_i^2-\tfrac14\check{\mathsf A}_2$ 与 $\check\pi_i$ 用柯西不等式。由 $\sum\check\pi_i=0$，两组数的内积是 $\check{\mathsf A}_3$；前一组的平方和是 $\check{\mathsf A}_4-\tfrac12\check{\mathsf A}_2^2+\tfrac14\check{\mathsf A}_2^2$。等号当且仅当每个 $\check\pi_i$ 是同一个二次方程 $s^2-\lambda s-\tfrac14\check{\mathsf A}_2=0$ 的根；和为零的两值组恰是上面两种。∎

**引理 2（三阶矩；手工推导）。** 同样的条件下，$\lvert\check{\mathsf A}_3\rvert\le\check{\mathsf A}_2^{3/2}/\sqrt3$，等号当且仅当 $(\check\pi_i)$ 或 $(-\check\pi_i)$ 是 $(3t,-t,-t,-t)$（$t>0$）的置换。*证明。* 记 $t=\sqrt{\check{\mathsf A}_2/12}$。其余三个数之和是 $-\check\pi_i$，所以它们的平方和至少是 $\tfrac13\check\pi_i^2$，$\check{\mathsf A}_2\ge\tfrac43\check\pi_i^2$，即 $\check\pi_i\le3t$。于是 $(\check\pi_i+t)^2(\check\pi_i-3t)\le0$，展开是 $\check\pi_i^3-t\check\pi_i^2-5t^2\check\pi_i-3t^3\le0$。对 $i$ 求和：$\check{\mathsf A}_3\le t\check{\mathsf A}_2+12t^3=\check{\mathsf A}_2^{3/2}/\sqrt3$。对 $-\check\pi_i$ 同样。等号要求每个 $\check\pi_i\in\{-t,3t\}$。∎

*第 5 步：化成两个变量。* 记 $\check w=\check{\mathsf A}_3/\check{\mathsf A}_2$。由引理 1 与 $\mathcal P_4>0$，$\mathcal P_4\check{\mathsf A}_4\ge\mathcal P_4(\tfrac14\check{\mathsf A}_2^2+\check w^2\check{\mathsf A}_2)$；由引理 2，$\check{\mathsf A}_2\ge3\check w^2$，又 $\mathcal P_2+\tfrac14\mathcal P_4>0$。所以

$$
\frac{\mathcal P}{\check{\mathsf A}_2}\ge\mathcal P_1+\mathcal P_3\check w+\bigl(\mathcal P_2+\tfrac14\mathcal P_4\bigr)\check{\mathsf A}_2+\mathcal P_4\check w^2\ge\mathcal P_1+\mathcal P_3\check w+\bigl(3\mathcal P_2+\tfrac74\mathcal P_4\bigr)\check w^2 .
$$

右端是 $\check w$ 的二次式，首项系数为正。记

$$
\mathcal P^\sharp=\mathcal P_1\,(12\mathcal P_2+7\mathcal P_4)-\mathcal P_3^2 .
$$

$\mathcal P^\sharp\ge0$ 时这个二次式的判别式 $-\mathcal P^\sharp\le0$，它对每个实数 $\check w$ 非负，所以 $\mathcal P\ge0$。（$\mathcal P^\sharp\ge0$ 本身推出 $\mathcal P_1\ge0$；这一步没有用到 $\hat\pi_i\ge0$。）

*第 6 步：因子。* $\mathcal P^\sharp=\varepsilon^3\mathcal P^\sharp_0$，$\mathcal P^\sharp_0$ 是 $c$ 与 $\mathsf z$ 的整系数多项式，对 $c$ 二十一次、对 $\mathsf z$ 八次（精确计算）。它由第 4 步的 $\mathcal P_1,\dots,\mathcal P_4$ 按上式定义，读者可以从那里重算。

*第 7 步：证书（计算机辅助的证明）。* 把 $\mathcal P^\sharp_0$ 按 $\mathsf z$ 的幂展开，$\mathsf z^0$ 到 $\mathsf z^8$ 的系数各是 $c$ 的整系数多项式（精确计算）。(a) $\mathsf z^8$ 的系数是 $64c^8\ell_\sharp(c)$。它只来自 $\mathcal P_1$ 的 $\mathsf z^5$ 项、$\mathcal P_0$ 的 $\mathsf z^3$ 项与 $\mathcal P_3$ 的 $\mathsf z^4$ 项；由第 4 节定理 E′ 的证明中的 $12\mathcal P_2+7\mathcal P_4=16\varepsilon^2(8c^3+7c^2+6c+3)\mathcal P_0$ 与 $\mathcal P_0$ 的 $\mathsf z^3$ 系数 $c^4(3c+1)^2$，读者可以核对 $4\ell_\sharp(c)=(8c^3+7c^2+6c+3)(3c+1)^2(48c^7+168c^6+93c^5+115c^4+58c^3+22c^2+9c-1)-(1-c)(24c^6+72c^5+67c^4+32c^3-2c^2-1)^2$。$\ell_\sharp$ 的系数只变号一次，由笛卡尔符号法则，它恰有一个正根 $c_\sharp$；$\ell_\sharp(0)=-1$，所以 $0\le c<c_\sharp$ 时 $\ell_\sharp(c)<0$，$c>c_\sharp$ 时 $\ell_\sharp(c)>0$。又 $\ell_\sharp(\tfrac{969513663}{10^{10}})<0<\ell_\sharp(\tfrac{969513664}{10^{10}})$（精确计算），所以 $\tfrac{969513663}{10^{10}}<c_\sharp<\tfrac{969513664}{10^{10}}$。(b) $\mathsf z^0,\dots,\mathsf z^7$ 的系数依次是 $c^4,c^2,1,c^2,c^4,c^4,c^6,c^8$ 乘一个在 $[0,1]$ 上伯恩斯坦系数（精确有理数）全部为正的多项式，所以它们在 $0<c\le1$ 上都为正。(c) $c\in[0,1]$、$\mathsf z\in[4,250]$：在 $c\in[0,\tfrac1{16}],[\tfrac1{16},\tfrac18],[\tfrac18,\tfrac14],[\tfrac14,\tfrac12],[\tfrac12,1]$ 五个盒子上，$\mathcal P^\sharp_0$ 的二元伯恩斯坦系数（精确有理数）全部为正，所以 $\mathcal P^\sharp_0>0$。$c\ge c_\sharp$ 时，由 (a)(b)，九个系数都非负，$\mathcal P^\sharp_0\ge0$ 对全部 $\mathsf z\ge0$ 成立；$\mathsf z_0\le250$ 时用 (c)。两种情形都得到 $\mathcal P^\sharp\ge0$，由第 5 步 $\mathcal P\ge0$，再由第 3、4 步 $\mathfrak z(\rho_1)\ge\mathsf z_2^\flat$，由第 1 步 $\mathsf z_2\ge\mathsf z_2^\flat$。∎

定理 W 比较的是同一条历史的前后两拍，定理 E 比较的是不同的历史；两者互不蕴含。$\mathsf z_0=4$ 时 $\mathsf z_2^\flat=4$，定理 E 给出的 $\mathsf z_2\ge4$ 也是定理 W 的推论。

## 范围之外

第 5 步的两次放缩可以同时取等。**引理 3（化简在一族上取等；手工推导）。** 在 $(\check\pi_i)=(\tfrac32\check w,-\tfrac12\check w,-\tfrac12\check w,-\tfrac12\check w)$ 上，$\check{\mathsf A}_2=3\check w^2$，$\check{\mathsf A}_3=3\check w^3$，引理 1、2 都取等号，并且

$$
\mathcal P=3\check w^2\Bigl[\mathcal P_1+\mathcal P_3\check w+\bigl(3\mathcal P_2+\tfrac74\mathcal P_4\bigr)\check w^2\Bigr].
$$

*证明。* 代入；两条引理的等号情形都包含这一族。∎ 方括号在 $\check w^*=-\mathcal P_3/(6\mathcal P_2+\tfrac72\mathcal P_4)$ 处取最小值 $\mathcal P^\sharp/(12\mathcal P_2+7\mathcal P_4)$。这一族的权重 $\hat\pi_i=\tfrac14\mathsf z+\check\pi_i$ 非负，当且仅当 $-\tfrac16\mathsf z\le\check w\le\tfrac12\mathsf z$；称 $\check w^*$ 在这个区间里时为可行。所以：若 $\mathcal P^\sharp(c,\mathsf z_0)<0$ 且 $\check w^*$ 可行，则第一拍取权重 $\hat\pi=\tfrac14\mathsf z_0+(\tfrac32\check w^*,-\tfrac12\check w^*,-\tfrac12\check w^*,-\tfrac12\check w^*)$、第二份只占一格，第二拍取引理 20 的八格，这条历史的 $\mathsf z_2<\mathsf z_2^\flat$（$\check w^*=0$ 时改取 $0$ 附近不为零的 $\check w$）。在 $\check w^*$ 可行的 $(c,\mathsf z_0)$ 上，结论 $\mathsf z_2\ge\mathsf z_2^\flat$ 对全部两拍的八格成立当且仅当 $\mathcal P^\sharp(c,\mathsf z_0)\ge0$。

**定理 E′（两拍的门槛；手工推导，其中用到定理 E 第 7 步的证书与下面的可行性证书，两者是计算机辅助的证明）。** 设 $0<c<1$，$\mathsf z_0\ge4$。

- $c\ge c_\sharp$ 时，$\mathsf z_2\ge\mathsf z_2^\flat$ 对全部两拍的八格成立（定理 E）。
- $0<c<c_\sharp$ 时，$\mathcal P^\sharp_0(c,\cdot)$ 在 $\mathsf z>0$ 上恰有一个零点，记作 $\mathsf z_\sharp(c)$，并且 $\mathsf z_\sharp(c)>250$。$\mathsf z_0\le\mathsf z_\sharp(c)$ 时，$\mathsf z_2\ge\mathsf z_2^\flat$ 对全部两拍的八格成立；$\mathsf z_0>\mathsf z_\sharp(c)$ 时，上一段的历史（第一拍取引理 3 那一族在 $\check w^*$ 处的权重、第二份只占一格，第二拍取引理 20 的八格）给出 $\mathsf z_2<\mathsf z_2^\flat$。

所以对每个 $0<c<c_\sharp$，$\mathsf z_0$ 足够大时就有精确的反例；对全部 $0<c<1$ 与 $\mathsf z_0\ge4$，$\mathsf z_2\ge\mathsf z_2^\flat$ 对全部两拍的八格成立当且仅当 $\mathcal P^\sharp_0(c,\mathsf z_0)\ge0$。

*证明。* 第一条是定理 E。设 $0<c<c_\sharp$。由第 7 步 (a)(b)，$\mathcal P^\sharp_0$ 按 $\mathsf z$ 的幂展开时，$\mathsf z^0$ 到 $\mathsf z^7$ 的系数为正，$\mathsf z^8$ 的系数 $64c^8\ell_\sharp(c)<0$。系数只变号一次，由笛卡尔符号法则，$\mathcal P^\sharp_0(c,\cdot)$ 恰有一个正零点 $\mathsf z_\sharp(c)$；它在 $\mathsf z=0$ 处的值是 $\mathsf z^0$ 的系数，为正，所以它在 $0\le\mathsf z<\mathsf z_\sharp(c)$ 上为正，在 $\mathsf z>\mathsf z_\sharp(c)$ 上为负。由第 7 步 (c)，它在 $4\le\mathsf z\le250$ 上为正，所以 $\mathsf z_\sharp(c)>250$。$\mathsf z_0\le\mathsf z_\sharp(c)$ 时 $\mathcal P^\sharp\ge0$，定理 E 的第 1 至 6 步给出结论。$\mathsf z_0>\mathsf z_\sharp(c)$ 时 $\mathcal P^\sharp<0$，由上一段，只需说明 $\check w^*$ 可行。由第 4 步的 $\mathcal P_2,\mathcal P_4$ 与 $24(7c^4-2c^3+2c+1)+56c^2(1-c)(3c+1)=8(8c^3+7c^2+6c+3)$，

$$
6\mathcal P_2+\tfrac72\mathcal P_4=8\varepsilon^2(8c^3+7c^2+6c+3)\,\mathcal P_0 ,\qquad 12\mathcal P_2+7\mathcal P_4=16\varepsilon^2(8c^3+7c^2+6c+3)\,\mathcal P_0 ,
$$

所以 $6\mathcal P_2+\tfrac72\mathcal P_4>0$，$\check w^*\le\tfrac12\mathsf z_0$ 与 $\check w^*\ge-\tfrac16\mathsf z_0$ 分别等价于 $\mathsf z=\mathsf z_0$ 时的

$$
\mathsf z\,(8c^3+7c^2+6c+3)\,\mathcal P_0+\frac{\mathcal P_3}{4\varepsilon^2}\ge0,\qquad \mathsf z\,(8c^3+7c^2+6c+3)\,\mathcal P_0-\frac{3\mathcal P_3}{4\varepsilon^2}\ge0 .
$$

两式左端都是 $c$ 与 $\mathsf z$ 的整系数多项式（$\mathcal P_3/(4\varepsilon^2)$ 是第 4 步 $\mathcal P_3/(4c^2\varepsilon^2)$ 的式子乘 $c^2$）。按 $\mathsf z-4$ 的幂展开，每个系数在 $c\in[0,\tfrac{969513664}{10^{10}}]$ 上的伯恩斯坦系数（精确有理数）都非负，$(\mathsf z-4)^0$ 的系数的都为正（计算机辅助的证明）。所以 $0<c\le c_\sharp$、$\mathsf z\ge4$ 时两式都严格成立，$-\tfrac16\mathsf z_0<\check w^*<\tfrac12\mathsf z_0$。∎

**例 1（精确计算）。** $c=\tfrac1{20}$，$\mathsf z_0=1000$，第一拍的权重 $\hat\pi=(255,245,250,250\mid1,0,0,0)$，第二拍取引理 20 的八格：

$$
\mathsf z_2-\mathsf z_2^\flat=-\frac{155263950196416525}{92940997654076}\approx-1670.5647035800600024,
$$

$\mathsf z_2^\flat\approx29790243.1454636425$。这里 $\check{\mathsf A}_3=0$，负号来自 $\mathcal P_1<0$。用五十位精度的 $8\times8$ 矩阵真实地走两拍，得到同样的差。

**引理 3 那一族上的五个点（精确计算）。** 下面五点都有 $\mathcal P_1>0>\mathcal P^\sharp$，$\check w^*$ 是有理数且可行，表中的差按上面的历史用精确有理数算出（这里只列十进制的前几位）。

| $c$ | $\mathsf z_0$ | $\check w^*$ | $\mathsf z_2-\mathsf z_2^\flat$ |
| --- | --- | --- | --- |
| $\tfrac3{50}$ | $300$ | $27.19$ | $-11539.169065$ |
| $\tfrac3{50}$ | $285$ | $25.46$ | $-2791.192947$ |
| $\tfrac1{20}$ | $310$ | $28.70$ | $-18707.465384$ |
| $\tfrac9{100}$ | $700$ | $57.76$ | $-1034.995154$ |
| $\tfrac{19}{200}$ | $2500$ | $203.30$ | $-1607.517895$ |

门槛 $\mathsf z_\sharp(c)$ 的形状。$\mathsf z^0$ 到 $\mathsf z^7$ 的系数为正，所以 $\mathcal P^\sharp_0$ 大于只保留 $\mathsf z^2$ 与 $\mathsf z^8$ 两项的和，也大于只保留 $\mathsf z^7$ 与 $\mathsf z^8$ 两项的和。$\mathsf z^2$ 的系数在 $c=0$ 处是 $24576$，$\mathsf z^7$ 的系数在 $c_\sharp$ 处为正，而 $\mathsf z^8$ 的系数在 $c\to0$ 与 $c\to c_\sharp$ 时都趋于零；所以 $c\to0$ 与 $c\to c_\sharp$ 时 $\mathsf z_\sharp(c)\to\infty$（手工推导）。其余是 `NUM`：$\mathsf z_\sharp(c)$ 的最小值约为 $279.41$，在 $c\approx0.0622$（对 $\mathsf z_0$ 求根；在 $c$ 每隔 $10^{-4}$、$\mathsf z_0$ 每隔 $0.1$ 的网格上，第一个负值出现在 $\mathsf z_0=279.5$，$c$ 从 $0.0615$ 到 $0.063$）；例如 $\mathsf z_\sharp(\tfrac1{100})\approx1578.13$，$\mathsf z_\sharp(\tfrac1{20})\approx299.11$，$\mathsf z_\sharp(\tfrac{19}{200})\approx1819.35$。所以 $c<c_\sharp$ 时，定理 E 的范围 $\mathsf z_0\le250$ 离门槛的最小值（约 $279.41$）不远。

## 更多拍

本节前五段与第一张表是 `NUM`；其后的引理 4、5，命题 3、4，推论 2、3 与紧随推论 2、推论 3 的两段比较是手工推导；最后两段又是 `NUM`。搜索对初态与各拍的八格求梯度，做带结构化起点的局部下降，比较 $\mathsf z_n$ 与 $\mathsf z_n^\flat$。参数：$c\in\{0.05,0.1,0.2,0.3,0.4,0.45,0.5,0.6,0.7,0.8,0.9,0.97\}$，$\mathsf z_0\in\{4,\ 4+10^{-6},\ 4.001,\ 4.05,\ 4.5,\ 6,\ 20\}$；约化模型（第二份的八格总含 $\Pi_2v$ 的方向）取 $n=2,\dots,12$，共 $924$ 组；完整的八维模型取 $n\in\{2,3,4,5,6,8,10,12\}$，共 $672$ 组；总共约 $8.7\times10^4$ 个起点。两种模型给出同样的失效处。

$\mathsf z_n\ge\mathsf z_n^\flat$ 三拍起不再普遍成立。下表由另一组搜索得到：对每个 $c$ 与每个 $n\in\{2,3,4,5,6,8,10,12\}$（$c=0.45$ 另加 $n=14,16$），在 $4<\mathsf z_0\le40$ 上对 $\log(\mathsf z_0-4)$ 二分七步，每一步做一次上面那样的完整搜索，相对差低于 $-10^{-8}$ 算作违反。对每个 $c$，表中列出各个 $n$ 的二分结果里 $\mathsf z_n^\flat$ 最小的那一处的 $\mathsf z_0$、$n$、$\mathsf z_n^\flat$ 与相对差（违反处的 $\mathsf z_n$ 与 $\mathsf z_n^\flat$ 另用五十位精度的 $8\times8$ 矩阵核对）。表中的 $\mathsf z_0$ 不是找到违反的最小初始之比：$n$ 越大，二分得到的初始之比越接近 $4$，那里的 $\mathsf z_n^\flat$ 也越大（例如 $c=0.05$、$n=12$ 时初始之比约为 $4.055$，$\mathsf z_{12}^\flat\approx9\times10^{24}$）。若对固定的 $c$ 与 $n$，违反在初始之比更大时也出现，表中的 $\mathsf z_n^\flat$ 就是违反开始出现处的权重之比的一个上界。搜索是局部的，真实的最小失效处可能更低。

| $c$ | $\mathsf z_0$ | $n$ | $\mathsf z_n^\flat$ | $\mathsf z_n/\mathsf z_n^\flat-1$ |
| --- | --- | --- | --- | --- |
| $0.05$ | $29.94$ | $3$ | $2.67\times10^7$ | $-1.2\times10^{-3}$ |
| $0.1$ | $18.61$ | $3$ | $3.54\times10^5$ | $-2.6\times10^{-4}$ |
| $0.2$ | $14.528$ | $3$ | $6.79\times10^3$ | $-1.9\times10^{-3}$ |
| $0.3$ | $7.937$ | $4$ | $1.08\times10^3$ | $-9.8\times10^{-4}$ |
| $0.4$ | $4.3368$ | $8$ | $328$ | $-9.7\times10^{-4}$ |
| $0.45$ | $4.14838$ | $12$ | $381$ | $-2.9\times10^{-6}$ |

$c\ge0.5$ 时没有找到违反（$n\le16$，$\mathsf z_0\le1000$）。违反可以很小：$c=0.2$、$\mathsf z_0=8$、$n=4$ 时，只把第三拍的八格从引理 20 的八格转一个 $0.05$ 的角，$\mathsf z_4=27238.711140\ldots$，低于 $\mathsf z_4^\flat=27242.805088\ldots$；$c=0.45$、$\mathsf z_0=8$、$n=21$ 时，把第二十拍转 $0.03$，相对差是 $-5.4\times10^{-5}$。J.5.16 第 7 节「平局的轨道附近与不逐拍取最小的对手」后面一段有同类的例子。

同一批搜索里，三种较弱的比较没有找到反例。(a) 截断：对每个 $k\le n$，$\mathsf z_k\ge\min(\mathsf z_k^\flat,19)$（约化模型 $324$ 组，$\mathsf z_0\in\{4,4+10^{-6},4.001,4.05,4.5,6,10,15,18.9\}$，$n\in\{4,12,16\}$；完整模型 $108$ 组，$n=8$）。(b) 权重之比逐拍不减（约化模型，$216$ 组）。(c) $\mathsf z_0=4$ 时 $\mathsf z_n\ge4$。这些是局部搜索，不是证明。

解释。找到的违反处，$\mathsf z_n^\flat$ 至少约 $328$，$\mathsf z_n$ 与它的相对差不超过约 $2\times10^{-3}$，两者都远高于 J.5 结论 8 第 3 条的 $r_Q(c)$（$c\le0.45$ 时 $r_Q(c)<5.5$；权重之比超过它时第一份对任意按份分开的八格胜出），所以它们不影响“是否胜出”一类的问题；但它们说明，三拍起的证明不能只同 $\mathsf z_n^\flat$ 比较，至多能同 (a) 那样截断的量比较。第 6 节给出一种与此相容的机制：只使跨叶块的方向 $\mathbf e$ 摊平、而不使整个第一份块的对角元相等的八格，会保留扰动的张量分量。搜索到的违反历史是否走的是这条路，没有核对。

比较 (b) 在前两拍与一类历史上可以证明，而且带倍率。由推论 1，$0<c\le\tfrac12$ 时只需证明可达的半拍态满足符号条件。前两拍要用第一拍的格上权重的中心矩（第 3 节的 $\hat\pi_i,\check\pi_i,\check{\mathsf A}_m$）。

**引理 4（非负权重的两条矩不等式；手工推导）。** 设 $\hat\pi_1,\dots,\hat\pi_4\ge0$，和为 $\mathsf z$，$\check\pi_i=\hat\pi_i-\tfrac14\mathsf z$，$\check{\mathsf A}_m=\sum_{i\le4}\check\pi_i^m$。则

$$
\check{\mathsf A}_3\ge-\tfrac14\mathsf z\,\check{\mathsf A}_2,\qquad \check{\mathsf A}_4\ge\tfrac14\check{\mathsf A}_2^2 .
$$

*证明。* $\sum_{i\le4}\hat\pi_i\check\pi_i^2\ge0$；代入 $\hat\pi_i=\tfrac14\mathsf z+\check\pi_i$，它就是 $\tfrac14\mathsf z\check{\mathsf A}_2+\check{\mathsf A}_3\ge0$。后一条是四项的柯西不等式 $\bigl(\sum\check\pi_i^2\bigr)^2\le4\sum\check\pi_i^4$（也可由引理 1 读出）。∎

前一条用到权重非负，引理 2 不用。

**引理 5（约化模型里第二拍的 $Q$；手工推导，系数另用符号计算核对）。** 设 $0<c<1$，第一拍的权重 $\hat\pi_1,\dots,\hat\pi_4\ge0$ 和为 $\mathsf z\ge4$，第二份只占第一拍的一格（$\hat{\mathsf D}_2=\hat{\mathsf D}_3=\hat{\mathsf D}_4=1$）。记 $\mathcal K$ 为第 3 节第 2 步的 $\operatorname{Tr}\tilde A_1^2-\tfrac14(\operatorname{Tr}\tilde A_1)^2-3\lVert\tilde B_1\rVert_F^2$ 在这时的值，即 $Q(\rho_1)/\gamma_2^4$。则

$$
\mathcal K=\mathcal K_0+\mathcal K_1\check{\mathsf A}_2+\mathcal K_2\check{\mathsf A}_2^2+\mathcal K_3\check{\mathsf A}_3+\mathcal K_4\check{\mathsf A}_4 ,
$$

$$
\begin{aligned}
\mathcal K_0&=\tfrac3{16}c^2\mathsf z(\mathsf z-4)\bigl(c^2\mathsf z^2-c^2\mathsf z+2c\mathsf z^2+6c\mathsf z+\mathsf z^2+3\mathsf z+4\bigr),\qquad \mathcal K_2=\tfrac14\varepsilon^2(7c^2-2c-1),\\
\mathcal K_1&=\tfrac14\varepsilon\bigl(3c^3\mathsf z^2-7c^3\mathsf z+7c^2\mathsf z^2-5c^2\mathsf z-24c^2+c\mathsf z^2+\mathsf z^2\bigr),\qquad \mathcal K_3=\varepsilon^2\bigl((1+c)^2\mathsf z-c^2\bigr),\qquad \mathcal K_4=\varepsilon^3(1+3c),
\end{aligned}
$$

并且

$$
\mathcal K\ \ge\ \mathcal K_0+\varepsilon c^2(\mathsf z-2)\bigl((c+2)\mathsf z+3\bigr)\check{\mathsf A}_2+\varepsilon^2c^2\check{\mathsf A}_2^2\ \ge\ \mathcal K_0\ \ge\ 0 ,
$$

$\mathcal K=0$ 当且仅当 $\mathsf z=4$ 且 $\check{\mathsf A}_2=0$。*证明。* 在第 2 步的式子里令 $\hat{\mathsf D}_2=\hat{\mathsf D}_3=1$（$\operatorname{Tr}\tilde A_1$ 与 $\operatorname{Tr}\tilde A_1^2$ 不含 $\hat{\mathsf D}_m$），再由 $\sum_{i\le4}\check\pi_i=0$ 写出

$$
\hat{\mathsf A}_2=\tfrac14\mathsf z^2+\check{\mathsf A}_2,\qquad \hat{\mathsf A}_3=\tfrac1{16}\mathsf z^3+\tfrac34\mathsf z\check{\mathsf A}_2+\check{\mathsf A}_3,\qquad \hat{\mathsf A}_4=\tfrac1{64}\mathsf z^4+\tfrac38\mathsf z^2\check{\mathsf A}_2+\mathsf z\check{\mathsf A}_3+\check{\mathsf A}_4 ,
$$

代入展开，得第一式（$\check{\mathsf A}_2^2$ 以外的乘积项都消去）。$\mathcal K_3>0$（因为 $\mathsf z\ge4>c^2/(1+c)^2$），$\mathcal K_4>0$，所以由引理 4，$\mathcal K_3\check{\mathsf A}_3\ge-\tfrac14\mathsf z\mathcal K_3\check{\mathsf A}_2$，$\mathcal K_4\check{\mathsf A}_4\ge\tfrac14\mathcal K_4\check{\mathsf A}_2^2$。再用

$$
\mathcal K_2+\tfrac14\mathcal K_4=\varepsilon^2c^2,\qquad \mathcal K_1-\tfrac14\mathsf z\,\mathcal K_3=\varepsilon c^2(\mathsf z-2)\bigl((c+2)\mathsf z+3\bigr)
$$

（前一式：$7c^2-2c-1+(1-c)(1+3c)=4c^2$；后一式展开即得），就是第二式。$\mathsf z\ge4$ 时 $\mathcal K_0\ge0$，中间一项的系数为正，$\check{\mathsf A}_2\ge0$，所以后两个不等式成立；$\mathcal K_0=0$ 当且仅当 $\mathsf z=4$，中间两项都为零当且仅当 $\check{\mathsf A}_2=0$，而 $\check{\mathsf A}_2=0$ 时四个 $\check\pi_i$ 都为零，$\mathcal K=\mathcal K_0$。∎

**命题 3（前两拍的符号条件；手工推导，系数另用符号计算核对）。** 完整的八维模型，$0<c<1$，纯初态满足 $\gamma_1\ge4\gamma_2>0$，前两拍各任取一组按份分开的八格（两份都任取，两拍的可以不同）。$\hat\pi_i,\check{\mathsf A}_2,\hat{\mathsf D}_2$ 取自第一拍的八格（第 3 节的写法），$\mathsf z_0=\gamma_1/\gamma_2$。则

$$
\frac{Q(\mathsf S_0)}{(\operatorname{Tr}D_{\mathsf S_0})^2}+4\breve s(\mathsf S_0)=\tfrac34c^2\mathsf z_0(\mathsf z_0-4)+(1-c^2)\check{\mathsf A}_2+4(1-c^2)(1-\hat{\mathsf D}_2)\ \ge\ \tfrac34c^2\mathsf z_0(\mathsf z_0-4)\ \ge\ 0 ,
$$

$$
\frac{Q(\mathsf S_1)}{(\operatorname{Tr}D_{\mathsf S_1})^2}+4\breve s(\mathsf S_1)\ \ge\ \frac{c^2\gamma_2^4}{(\operatorname{Tr}D_1)^2}\,\mathcal K\ \ge\ 0 ,
$$

其中 $\mathcal K$ 是引理 5 在 $\mathsf z=\mathsf z_0$ 与第一拍的 $\hat\pi_1,\dots,\hat\pi_4$ 上的值。第一式的不等号取等当且仅当第一拍的八格使第一份的四个权重相等、第二份只占一格，即引理 20 的八格。

*证明。* 第一拍。取 $v$ 为单位向量。在第一拍的八格里，$\mathsf S_0$ 的元是 $c\langle\mathbf f_i,v\rangle\langle\mathbf f_j,v\rangle$，对角元另加 $\varepsilon\pi_i$。所以 $\operatorname{Tr}D_{\mathsf S_0}=\gamma_2$，并且

$$
\lVert A_{\mathsf S_0}\rVert_F^2=c^2\gamma_1^2+(2c\varepsilon+\varepsilon^2)\mathsf A_2,\qquad \lVert B_{\mathsf S_0}\rVert_F^2=c^2\gamma_1\gamma_2,\qquad \lVert D_{\mathsf S_0}\rVert_F^2=c^2\gamma_2^2+(2c\varepsilon+\varepsilon^2)\mathsf D_2 .
$$

除以 $\gamma_2^2$，用 $2c\varepsilon+\varepsilon^2=1-c^2$ 与 $\hat{\mathsf A}_2=\tfrac14\mathsf z_0^2+\check{\mathsf A}_2$：$\lVert(A_{\mathsf S_0})_0\rVert_F^2/\gamma_2^2=c^2\mathsf z_0^2+(1-c^2)\hat{\mathsf A}_2-\tfrac14\mathsf z_0^2$，$\breve u(\mathsf S_0)=c^2\mathsf z_0$，$\breve s(\mathsf S_0)=(1-c^2)(1-\hat{\mathsf D}_2)$。代入 $Q$ 的定义，$c^2\mathsf z_0^2-3c^2\mathsf z_0-\tfrac14c^2\mathsf z_0^2=\tfrac34c^2\mathsf z_0(\mathsf z_0-4)$，得等式。不等号来自 $\check{\mathsf A}_2\ge0$ 与 $\hat{\mathsf D}_2\le1$（第二份的四个 $\hat\pi_i$ 非负、和为 $1$），等号的情形由此读出。

第二拍。$\mathsf S_1=c\rho_1+\varepsilon\operatorname{diag}\rho_1$，$\operatorname{Tr}D_{\mathsf S_1}=\operatorname{Tr}D_1$。由第 2 节符号条件对八格取最小的式子（取 $\rho=\rho_1$）与 $\breve s(\rho_1)\ge0$，左端不小于 $c^2Q(\rho_1)/(\operatorname{Tr}D_1)^2$。按定义 $Q(\rho_1)/\gamma_2^4=\operatorname{Tr}\tilde A_1^2-\tfrac14(\operatorname{Tr}\tilde A_1)^2-3\lVert\tilde B_1\rVert_F^2$。第 3 节第 2 步的式子里，$\lVert\tilde B_1\rVert_F^2$ 中 $\hat{\mathsf D}_2$ 的系数是 $2c^2\varepsilon\bigl(\varepsilon\hat{\mathsf A}_2+c\mathsf z_0(1+\mathsf z_0)\bigr)\ge0$，$\hat{\mathsf D}_3$ 的系数是 $c^2\varepsilon^2\mathsf z_0\ge0$，其余两项不含 $\hat{\mathsf D}_m$；又 $\hat{\mathsf D}_m\le1$（第 3 步）。所以 $Q(\rho_1)/\gamma_2^4\ge\mathcal K$，再用引理 5。∎

**推论 2（前两拍的倍率；手工推导）。** 设 $0<c\le\tfrac12$，纯初态满足 $\gamma_1\ge4\gamma_2>0$。对任意两组按份分开的八格（完整的八维模型），

$$
\mathsf z_1-4\ \ge\ \breve m\,(\mathsf z_0-4),\qquad \mathsf z_2-4\ \ge\ \breve m\,(\mathsf z_1-4)\ \ge\ \breve m^2(\mathsf z_0-4),\qquad \breve m=\frac2{1+4c^2}\ge1 .
$$

*证明。* $\mathsf z(\mathsf S_0)=\mathsf z_0\ge4$，由命题 3 的第一式与推论 1，$\mathsf z_1-4=\mathsf z(\mathsf S_0^2)-4\ge\breve m(\mathsf z_0-4)$。于是 $\mathsf z(\mathsf S_1)=\mathsf z_1\ge4$，由命题 3 的第二式与推论 1，$\mathsf z_2-4\ge\breve m(\mathsf z_1-4)\ge\breve m^2(\mathsf z_0-4)$。∎

与定理 W、定理 E 的关系。$0<c\le\tfrac12$ 时推论 2 推出定理 W 的 $\mathsf z_2\ge\mathsf z_1\ge\mathsf z_0$（$\breve m\ge1$）并给出倍率；$c>\tfrac12$ 时本页的结论不推出定理 W。推论 2 对每个 $\mathsf z_0\ge4$ 成立，包括定理 E′ 的反例，例如例 1 的历史（$c=\tfrac1{20}$，$\mathsf z_0=1000$）。反过来它不推出定理 E：$\mathsf z_0>4$ 时第一拍取引理 20 的八格，命题 3 第一式取等，事实 1 的分子比推论 1 证明里用的 $2L+\tfrac14L^2$ 多出 $\tfrac34c^2\mathsf z_0(\mathsf z_0-4)>0$，所以 $\mathsf z_1^\flat-4>\breve m(\mathsf z_0-4)$，$\mathsf z_2^\flat-4\ge\breve m(\mathsf z_1^\flat-4)>\breve m^2(\mathsf z_0-4)$，推论 2 的下界严格小于 $\mathsf z_2^\flat-4$。

约化模型里还有一类历史，符号条件对每一拍成立。

**命题 4（一个前向不变的类；手工推导，递推另用符号计算核对）。** 约化模型：纯初态 $v$ 满足 $\gamma_1\ge4\gamma_2>0$，每一拍第二份的四格都含 $\Pi_2v$ 的方向。设每一拍第一份的四格是下面两种之一：(i) 使 $\Pi_1v$ 的方向四格等幅，即 $\langle\mathbf f_k,\Pi_1v\rangle^2=\tfrac14\lvert\Pi_1v\rvert^2$（$k\le4$）；(ii) 含 $\Pi_1v$ 的方向。两种可以逐拍任意混用，同一种的四格也可以逐拍不同。把每个 $\mathsf S_n$ 按 $\operatorname{Tr}D_{\mathsf S_n}=1$ 归一，用第 6 节的 $Y,\boldsymbol\beta,w,\breve x,\mathbf e,T_{\mathbf e}$ 写出。则对每个 $n\ge0$，$\mathbf e=\Pi_1v/\lvert\Pi_1v\rvert$，$D_{\mathsf S_n}$ 的秩为一，并且

$$
Y=w\,\Pi_1+\breve y\,T_{\mathbf e},\qquad \boldsymbol\beta=2\breve x\,\mathbf e,\qquad w\ge1,\qquad 0<\breve x\le\breve y ,
$$

即第 6 节的 $R=(\breve y-\breve x)T_{\mathbf e}$ 只有标量分量 $\breve q=3(\breve y-\breve x)\ge0$。于是 $\breve s(\mathsf S_n)=0$，

$$
Q(\mathsf S_n)=12(\breve y^2-\breve x^2)\ \ge\ 0 ,
$$

每一拍都满足符号条件。从一拍到下一拍（下一拍的量带撇号），

$$
w'=\frac{w^2+3\breve y^2+\breve x^2}{1+4\breve x^2},\qquad \breve x'=\frac{c\,\breve x\,(w+3\breve y+1)}{1+4\breve x^2},\qquad \breve y'=\frac{c\,(2w\breve y+2\breve y^2+\breve x^2)}{1+4\breve x^2}\ \text{(i)},\qquad \breve y'=\frac{2w\breve y+2\breve y^2+\breve x^2}{1+4\breve x^2}\ \text{(ii)} ,
$$

(i)(ii) 指下一拍第一份的四格是哪一种。第一拍是第 (i) 种时 $w=\tfrac14\mathsf z_0$、$\breve y=\tfrac14c\mathsf z_0$、$\breve x=\tfrac12c\sqrt{\mathsf z_0}$；是第 (ii) 种时 $w=\breve y=\tfrac14\mathsf z_0$、$\breve x=\tfrac12c\sqrt{\mathsf z_0}$。

*证明。* 记 $\mathbf e=\Pi_1v/\lvert\Pi_1v\rvert$，$\mathbf u=\Pi_2v/\lvert\Pi_2v\rvert$。要用的代数是 $T_{\mathbf e}^2=2T_{\mathbf e}+3\Pi_1$，$T_{\mathbf e}\mathbf e=3\mathbf e$，$\mathbf e\mathbf e^{\!\top}=\tfrac14(T_{\mathbf e}+\Pi_1)$；第 (i) 种的四格里 $\operatorname{diag}T_{\mathbf e}=\sum_k(4\langle\mathbf f_k,\mathbf e\rangle^2-1)\mathbf f_k\mathbf f_k^{\!\top}=0$，第 (ii) 种的四格里 $T_{\mathbf e}$ 是对角的，$\operatorname{diag}T_{\mathbf e}=T_{\mathbf e}$；两种里都有 $\operatorname{diag}\Pi_1=\Pi_1$；第二份的四格含 $\mathbf u$，所以 $\operatorname{diag}(\mathbf u\mathbf u^{\!\top})=\mathbf u\mathbf u^{\!\top}$。

起点。$\mathsf S_0/\gamma_2$ 的第二份块是 $\mathbf u\mathbf u^{\!\top}$，跨叶块是 $c\sqrt{\mathsf z_0}\,\mathbf e\mathbf u^{\!\top}$，第一份块是 $c\,\mathsf z_0\mathbf e\mathbf e^{\!\top}+\varepsilon\mathsf z_0\operatorname{diag}(\mathbf e\mathbf e^{\!\top})$；把 $\mathbf e\mathbf e^{\!\top}=\tfrac14(T_{\mathbf e}+\Pi_1)$ 代入，得上面的起点。$\breve x\le\breve y$ 在第 (i) 种时等价于 $\mathsf z_0\ge4$，在第 (ii) 种时等价于 $\mathsf z_0\ge4c^2$。

一拍。设 $\mathsf S=\mathsf S_n$ 有上面的形状。$\mathsf S^2$ 的第一份块是 $Y^2+\boldsymbol\beta\boldsymbol\beta^{\!\top}=(w^2+3\breve y^2+\breve x^2)\Pi_1+(2w\breve y+2\breve y^2+\breve x^2)T_{\mathbf e}$，跨叶块是 $(Y+\Pi_1)\boldsymbol\beta\,\mathbf u^{\!\top}=2\breve x(w+3\breve y+1)\,\mathbf e\mathbf u^{\!\top}$，第二份块是 $(1+4\breve x^2)\mathbf u\mathbf u^{\!\top}$。下一拍的 $\operatorname{diag}$ 不动 $\Pi_1$ 与 $\mathbf u\mathbf u^{\!\top}$，把 $T_{\mathbf e}$ 变成 $0$（第 (i) 种）或保持（第 (ii) 种），把跨叶块变成零；所以 $\mathsf S_{n+1}=c\mathsf S^2+\varepsilon\operatorname{diag}\mathsf S^2$ 的第一份块里 $T_{\mathbf e}$ 的系数乘以 $c$ 或 $1$，跨叶块乘以 $c$，其余不变。再除以 $1+4\breve x^2$，得递推式；形状、$\mathbf e$ 与秩为一都保持，$\breve x'>0$。

不等式。第 (ii) 种的 $\breve y'$ 是第 (i) 种的 $1/c$ 倍，所以只需对第 (i) 种证明 $\breve x'\le\breve y'$，即 $\breve x^2-(w+3\breve y+1)\breve x+2w\breve y+2\breve y^2\ge0$。左端是 $\breve x$ 的凸二次函数，在 $\breve x=\breve y$ 处的值是 $\breve y(w-1)\ge0$，导数是 $-(w+\breve y+1)<0$，所以它在 $[0,\breve y]$ 上递减，处处不小于 $\breve y(w-1)\ge0$。$w'\ge1$：$\operatorname{diag}$ 保持每一份的迹，所以 $\mathsf z(\mathsf S_{n+1})=\mathsf z(\mathsf S^2)$；事实 1 里 $\mathsf z-4=4(w-1)\ge0$、$Q\ge0$、$\breve s=0$，所以 $\mathsf z(\mathsf S^2)\ge4$。最后，$\lVert Y_0\rVert_F^2=\breve y^2\lVert T_{\mathbf e}\rVert_F^2=12\breve y^2$，$\lVert B\rVert_F^2=\lvert\boldsymbol\beta\rvert^2=4\breve x^2$，$D$ 的秩为一给出 $\breve s=0$，这给出 $Q$ 的式子。∎

**推论 3（手工推导）。** 设 $0<c<\tfrac12$，约化模型，纯初态满足 $\gamma_1>4\gamma_2>0$，各拍第一份的四格如命题 4。则 $\mathsf z_n-4\ge\breve m^n(\mathsf z_0-4)$，$\breve m>1$，所以 $\mathsf z_n\to\infty$，第一份胜出。*证明。* 由命题 4，每个 $\mathsf S_n$ 满足符号条件，$\mathsf z(\mathsf S_n)=\mathsf z_n\ge4$；逐拍用推论 1。∎

与已发表结论的关系。命题 4 的半拍态只依赖每一拍是哪一种四格，递推里不出现四格本身。所以只用第 (i) 种或只用第 (ii) 种的历史，与每一拍都用同一组八格的历史有相同的半拍态，由 J.5.16 第 7 节推论 F 对每个 $0<c<1$ 覆盖（第 (i) 种时 $v$ 在第一份四格等幅、第二份只占一格，第 (ii) 种时 $v$ 在两份各只占一格）。只用第 (i) 种的历史也是 [J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant) 第 1 节的五槽族只用带符号置换的门的情形：五槽族的 $A=aI_4+bJ_4$（J.5.13 第 1 节的记号）就是 $(a+b)\Pi_1+bT_{\mathbf e}$，$\mathbf e$ 取第一份的等幅方向。[J.5.17](appendix-j-s05-s17-klein64-extended-family.md#sec-klein64-extended-family) 的三个顶点标架里，含 $\mathbf e$ 的偶标架同时把第二份摊平，不在约化模型里；J.5.16 第 7 节定理 S 的三个顶点标架两份用同一个，在第二份里两两无偏，所以至多一个含 $\mathbf u$；那里约化模型的历史每一拍都用这一个标架，不会把两种四格逐拍混用（一直用同一组八格的历史由推论 F 覆盖）。所以命题 4 新增的是两种四格逐拍混用、第二份一直只占一格的历史。这些历史都在 [J.5.23](appendix-j-s05-s23-klein64-threshold-one-cell.md#sec-klein64-threshold-one-cell) 的模型里，$0<c\le\tfrac9{20}$ 时它们的胜出已由 J.5.23 第 1 节的定理给出（计算机辅助的证明）；推论 3 新增的是 $\tfrac9{20}<c<\tfrac12$ 上的胜出，以及整个 $0<c<\tfrac12$ 上带倍率 $\breve m$ 的手工证明。逐拍取引理 20 的八格的轨道 $\rho_n^\flat$ 每一拍都是第 (i) 种，所以在这个类里。

**更多拍的符号条件（`NUM`）。** 两种模型，$c\in\{0.02,0.05,0.1,0.2,0.3,0.4,0.44,0.45,0.5,0.6,0.7,0.8,0.9,0.95\}$，$\mathsf z_0-4$ 从 $10^{-9}$ 到 $996$，至多 $35$ 拍。历史先逐拍取引理 20 的八格走若干拍，再接一个至多五拍的窗口，窗口里每拍的八格是一组基准的基乘一个自由的转动：第一份的基准是使当拍第一份块的对角元相等的基或它的本征基，第二份的基准是当拍第二份块的本征基或把它摊到四格上的基。目标是窗口最后一拍的 $(Q/(\operatorname{Tr}D)^2+4\breve s)/(\mathsf z-4)$ 或 $(Q/(\operatorname{Tr}D)^2+4\breve s)/(\lVert A_0\rVert_F^2/(\operatorname{Tr}D)^2+3\breve u+4\breve s)$，做局部爬山；余量小的候选从矩阵按六十至二百位精度重算。没有找到不满足符号条件的可达半拍态；双精度报出的负值，在八十位精度下全部为正。约化模型里，同一 $\mathsf z_0$、同一拍上 $(Q/(\operatorname{Tr}D)^2+4\breve s)/(\mathsf z-4)$ 的最小值就是 $\rho_n^\flat$ 上的值：在 $\mathsf z_0-4\in\{10^{-6},\,0.1\}$、每一拍上比较，两者之比在全部十四个 $c$ 上都是 $1.000000$。这个值沿 $\rho_n^\flat$ 趋于零，例如 $c=0.02$、$\mathsf z_0-4=10^{-9}$、第 $25$ 拍是 $5.7\times10^{-66}$（一百位与二百位精度一致），所以它没有与历史无关的正下界。完整模型里，对手能把它压到同一 $\mathsf z_0$、同一拍的约化值以下，最低到 $0.845$ 倍（$c=0.4$），没有压到零以下。

**$c\ge\tfrac12$ 时的增长（`NUM`；线性化的矩阵是手工推导）。** 这时 $\breve m\le1$，符号条件经推论 1 不再给出增长。平局族附近的增长要同时看 $\mathsf z-4$ 与 $Q$：$c\ge\tfrac49$ 时 $\breve x_n$ 趋于 $\breve x_+>0$（第 6 节），在命题 4 的递推（第 (i) 种）里于 $w=1$、$\breve y=\breve x=\breve x_+$ 处线性化，$\breve x$ 的偏离不进入 $\mathsf z-4$ 与 $Q$（按 $\operatorname{Tr}D=1$ 归一）的一阶项，并且 $1+4\breve x_+^2=c(2+3\breve x_+)$，得

$$
\begin{pmatrix}\mathsf z'-4\\ Q'\end{pmatrix}\approx\frac1{1+4\breve x_+^2}\begin{pmatrix}2&1\\ 6c\breve x_+^2&c(2+\breve x_+)\end{pmatrix}\begin{pmatrix}\mathsf z-4\\ Q\end{pmatrix} .
$$

记它的主本征值为 $\breve\lambda$。下表是可达态上每拍的相对增量 $(\mathsf z_{n+1}-4)/(\mathsf z_n-4)-1$ 在 $\mathsf z_n\le19$ 的拍上的最小值（局部爬山，取到最小值的历史用六十位精度重算），第一拍另列：第一拍的最小值取在 $\mathsf z_0\to4$、引理 20 的八格上，由事实 3 是 $(1-c^2)/(1+4c^2)$。

| $c$ | $\breve\lambda-1$ | 第一拍 | 约化模型，第二拍起 | 完整模型，第二拍起 |
| --- | --- | --- | --- | --- |
| $0.5$ | $0.5103$ | $0.375$ | $0.4368$ | $0.4347$ |
| $0.6$ | $0.2953$ | $0.2623$ | $0.2866$ | $0.2415$ |
| $0.7$ | $0.1788$ | $0.1723$ | $0.1788$ | $0.1123$ |
| $0.8$ | $0.1015$ | $0.1011$ | $0.1015$ | $0.0490$ |
| $0.9$ | $0.0446$ | $0.0448$ | $0.0436$ | $0.0162$ |
| $0.95$ | $0.0211$ | $0.0211$ | $0.0194$ | $0.00655$ |

约化模型里第二拍起的最小值在 $c=0.7,\ 0.8$ 时与 $\breve\lambda-1$ 到所列的位数相同；$c=0.9,\ 0.95$ 时一条离开平局族的历史把它压到 $\breve\lambda-1$ 以下；$c=0.5,\ 0.6$ 时它取在 $\rho_n^\flat$ 的第二拍上，也低于 $\breve\lambda-1$。同一模型里 $(Q/(\operatorname{Tr}D)^2+4\breve s)/(\mathsf z-4)$ 的最小值（这时 $\breve s=0$）在 $c\ge0.6$ 时与主本征向量上的 $Q/(\mathsf z-4)=\breve\lambda(1+4\breve x_+^2)-2$ 一致到五位。$c\ge0.6$ 时完整模型的最小值明显更小，取在 J.5.16 第 7 节「第三拍起」一段所说的那种历史上：$\mathsf z_0=4+10^{-6}$，先若干拍取引理 20 的八格，接着一拍第一份仍使四个分量等幅、第二份把分量等幅地摊到四格上，再下一拍取引理 20 的八格（摊开的一拍在 $c=0.8,\ 0.95$ 时是第六拍，在 $c=0.6,\ 0.9$ 时是第十一拍，在 $c=0.7$ 时是第十拍）。以 $c=0.8$ 为例，第六拍的摊开使 $\breve s(\mathsf S_5)$ 变大而 $\mathsf z_5-4$ 仍很小，由事实 1，$\mathsf z_6-4$ 主要来自 $4\breve s(\mathsf S_5)$；这时 $\mathsf z_6-4\approx0.3348$，$\breve s(\mathsf S_6)\approx0.0046$。$c=0.8,\ 0.9,\ 0.95$ 时表中的值与 J.5.16 那里在平局的轨道上精确算出的 $n=6$ 的值 $0.0490$、$0.0162$、$0.00655$ 到所列的位数相同，那里证明了这个量对每个 $0<c<1$ 为正。所以数值上（所试的 $c$，$\mathsf z_n\le19$ 的拍，局部搜索），可达态上权重之比减 $4$ 每拍至少乘一个与历史无关、大于 $1$ 的倍率；这个倍率减 $1$ 随 $c$ 增大迅速变小（J.5.16 那里 $c=0.99$ 时是 $0.00110$），并且小于 $\breve\lambda-1$。

## 平局轨道附近的展开

本节的 $M$ 满足 $D_M$ 的秩为一，并按 $\operatorname{Tr}D_M=1$ 归一。由事实 4 的证明，$M$ 落在五维子空间里：记 $Y=A_M$（第一份上的 $4\times4$ 块），$\boldsymbol\beta=B_M\mathbf u$（$D_M=\mathbf u\mathbf u^{\!\top}$），$w=\tfrac14\operatorname{Tr}Y=\tfrac14\mathsf z(M)$，于是 $Q(M)=\lVert Y_0\rVert_F^2-3\lvert\boldsymbol\beta\rvert^2$，$\breve u(M)=\lvert\boldsymbol\beta\rvert^2$。设 $\boldsymbol\beta\ne0$，记 $\breve x=\tfrac12\lvert\boldsymbol\beta\rvert$，$\mathbf e=\boldsymbol\beta/\lvert\boldsymbol\beta\rvert$，$T_{\mathbf e}=4\mathbf e\mathbf e^{\!\top}-\Pi_1$，$\Pi_{\mathbf e}^\perp=\Pi_1-\mathbf e\mathbf e^{\!\top}$，以及

$$
R=Y_0-\breve x\,T_{\mathbf e},\qquad \breve q=\mathbf e^{\!\top}R\,\mathbf e,\qquad \mathbf r=\Pi_{\mathbf e}^\perp R\,\mathbf e,\qquad R_\perp=\Pi_{\mathbf e}^\perp R\,\Pi_{\mathbf e}^\perp+\tfrac13\breve q\,\Pi_{\mathbf e}^\perp .
$$

于是 $R$ 的迹为零，$R=\tfrac13\breve q\,T_{\mathbf e}+(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top})+R_\perp$：$\breve q$ 是标量分量，$\mathbf r$ 是向量分量，$R_\perp$（$\mathbf e$ 的正交补上迹为零的对称阵）是张量分量；$\lVert R\rVert_F^2=\tfrac43\breve q^2+2\lvert\mathbf r\rvert^2+\lVert R_\perp\rVert_F^2$，$\lvert R\mathbf e\rvert^2=\breve q^2+\lvert\mathbf r\rvert^2$。

平局形状是 $R=0$、$w=1$：$Y=\Pi_1+\breve xT_{\mathbf e}$，$\boldsymbol\beta=2\breve x\mathbf e$。这时 $Q(M)=\lVert\breve xT_{\mathbf e}\rVert_F^2-12\breve x^2=0$，$M$ 的本征值是 $1-\breve x$（四重）与 $1+4\breve x$。J.5.16 定理 F 末尾的平局轨道上（$\mathfrak J=5$），半拍态 $\mathsf S_n$ 正是这个形状，

$$
\breve x_n=\frac{c\,\mathfrak M_n}{5+\mathfrak M_n},\qquad \breve x_{n+1}=\frac{c\,\breve x_n(2+3\breve x_n)}{1+4\breve x_n^2},\qquad \breve x_0=c .
$$

*推导（手工推导）。* $\rho_n$ 正比于五格上的单位阵加 $\mathfrak M_nvv^{\!\top}$，$v$ 五格等幅；在这五格上 $\operatorname{diag}\rho_n$ 正比于 $(1+\tfrac15\mathfrak M_n)$ 乘单位阵。所以 $\mathsf S_n$ 正比于 $(c+\varepsilon+\tfrac15\varepsilon\mathfrak M_n)I+c\mathfrak M_nvv^{\!\top}$，按第二份那一格的元 $1+\tfrac15\mathfrak M_n$ 归一，得 $\boldsymbol\beta=\tfrac{2c\mathfrak M_n}{5+\mathfrak M_n}\mathbf e$ 与 $Y=(1-\breve x_n)\Pi_1+4\breve x_n\mathbf e\mathbf e^{\!\top}$。递推式是命题 2 在 $R=0$ 时的情形；纯初态 $\mathfrak M_0=\infty$ 给出 $\breve x_0=c$，与事实 5 的等号 $4\breve x_0^2=\breve u(\mathsf S_0)=4c^2$ 一致。∎

$\breve x_n\to0$ 当且仅当 $c<\tfrac49$（手工推导）。记 $\breve f(\breve x)=c\breve x(2+3\breve x)/(1+4\breve x^2)$。$\breve f(\breve x)<\breve x$ 等价于 $4\breve x^2-3c\breve x+1-2c>0$；判别式是 $9c^2+32c-16$，在 $c<\tfrac49$ 时为负，这时 $\breve x_n$ 严格递减趋于 $0$。$c\ge\tfrac49$ 时 $\breve f$ 的非零不动点是 $\breve x_\pm=\tfrac18\bigl(3c\pm\sqrt{9c^2+32c-16}\bigr)$（$\tfrac49\le c<\tfrac12$ 时两个都为正，$c\ge\tfrac12$ 时 $\breve x_-\le0$），$\breve x>\breve x_+$ 时 $\breve f(\breve x)<\breve x$；$c\ge\breve x_+$ 等价于 $16(1-c)^2\ge0$，而 $\breve f'(\breve x)$ 正比于 $2+6\breve x-8\breve x^2>0$（$0\le\breve x<1$），所以 $\breve x_n$ 单调趋于 $\breve x_+>0$。这与 J.5.16 定理 F 末尾的分界 $\tfrac49$ 一致。

**命题 1（展开式；手工推导，另用符号计算核对）。** 对上面的 $M$，

$$
Q(M)=8\breve x\breve q+\lVert R\rVert_F^2 ,
$$

$$
\begin{aligned}
Q(M^2)&=12\breve x^2(w-1)(3w+1+6\breve x)+\breve q\bigl[32w^2\breve x+(88w-24)\breve x^2+24\breve x^3\bigr]+\lVert R\rVert_F^2\,(4w^2-12w\breve x-2\breve x^2)\\
&\quad+\lvert R\mathbf e\rvert^2(48w\breve x+12\breve x^2)+16\breve x^2\breve q^2+(4w-4\breve x)\operatorname{Tr}R^3+16\breve x\,\mathbf e^{\!\top}R^3\mathbf e-4\breve x\breve q\lVert R\rVert_F^2+\operatorname{Tr}R^4-\tfrac14\lVert R\rVert_F^4 .
\end{aligned}
$$

$w=1$（权重平局）时，用三个分量写出，

$$
Q(M^2)=(2+3\breve x)(2+\breve x)\,Q(M)+\breve x\Bigl[\tfrac{64}3(1+\breve x)\breve q^2+(8+2\breve x)\lvert\mathbf r\rvert^2-5(4+\breve x)\lVert R_\perp\rVert_F^2\Bigr]+\mathcal O_3 ,
$$

$\mathcal O_3=(4-4\breve x)\operatorname{Tr}R^3+16\breve x\,\mathbf e^{\!\top}R^3\mathbf e-4\breve x\breve q\lVert R\rVert_F^2+\operatorname{Tr}R^4-\tfrac14\lVert R\rVert_F^4$ 是 $R$ 的三次与四次项。*证明。* $Y_0=\breve xT_{\mathbf e}+R$，$T_{\mathbf e}^2=2T_{\mathbf e}+3\Pi_1$，$T_{\mathbf e}\mathbf e=3\mathbf e$。$M^2$ 的第一份块是 $Y^2+\boldsymbol\beta\boldsymbol\beta^{\!\top}$，跨叶列是 $(Y+\Pi_1)\boldsymbol\beta$；把它们代入 $Q$ 的定义逐项展开，用 $\operatorname{Tr}R=0$、$\operatorname{Tr}T_{\mathbf e}R=4\breve q$、$\operatorname{Tr}(T_{\mathbf e}R^2)=4\lvert R\mathbf e\rvert^2-\lVert R\rVert_F^2$ 化简，得第一、二式。$w=1$ 时，第二式减去 $(2+3\breve x)(2+\breve x)(8\breve x\breve q+\lVert R\rVert_F^2)$，$R$ 的二次项剩下 $\breve x\bigl[-(20+5\breve x)\lVert R\rVert_F^2+(48+12\breve x)\lvert R\mathbf e\rvert^2+16\breve x\breve q^2\bigr]$，一次项全部消去；代入三个分量的范数即得方括号。∎

解释。权重平局且 $Q(M)=0$ 时，由事实 1，$M^2$ 的权重之比仍是 $4$，下一拍能否不降由 $Q(M^2)$ 的符号决定（事实 3，此时 $\breve s=0$）。$Q(M)=0$ 迫使 $\breve q=-\lVert R\rVert_F^2/(8\breve x)$ 是 $R$ 的二阶量，所以到二阶为止 $Q(M^2)\approx\breve x\bigl[(8+2\breve x)\lvert\mathbf r\rvert^2-5(4+\breve x)\lVert R_\perp\rVert_F^2\bigr]$：向量分量有利，张量分量有害，标量分量在这里只以四阶出现。

**例 2（一拍的障碍；精确计算）。** 取 $\boldsymbol\beta=(\tfrac12,0,0,0)$，$Y=\operatorname{diag}(\tfrac{169}{100},\tfrac{101}{100},\tfrac{53}{100},\tfrac{77}{100})$，第二份那一格的元为 $1$。它是正定的：本征值是 $\tfrac{101}{100},\tfrac{53}{100},\tfrac{77}{100}$ 与 $(269\pm\sqrt{14761})/200$，最小的是 $\tfrac{53}{100}$。这里 $w=1$，$\breve x=\tfrac14$，$\mathbf e$ 是第一个坐标向量，$\breve q=-\tfrac3{50}$，$\mathbf r=0$，$R_\perp=\operatorname{diag}(0,\tfrac6{25},-\tfrac6{25},0)$。于是 $\mathsf z(M)=4$，$Q(M)=0$，$\mathsf z(M^2)=4$，而

$$
Q(M^2)=-\frac{436077}{781250}\approx-0.558
$$

（二阶的近似 $-5\breve x(4+\breve x)\lVert R_\perp\rVert_F^2$ 给出 $-0.612$）。以 $\rho'=M^2$ 再走一拍，取引理 20 的八格，权重之比减 $4$ 是 $-13954464c^2/\bigl(625(72361c^2+62500)\bigr)<0$，对每个 $0<c<1$；例如 $c=\tfrac1{20},\tfrac12,\tfrac9{10}$ 时依次约为 $-8.905\times10^{-4}$、$-0.06926$、$-0.1493$。

J.5.16 第 7 节「只看当拍的条件不够」的 (iv) 是同一种现象（精确计算）：那个态 $\rho$ 满足 $\mathsf z(\rho)=4$、$Q(\rho)=0$、$\breve s(\rho)=0$；在引理 20 的八格里（那里就是坐标格），由事实 2，$\mathsf S$ 的 $Q(\mathsf S)=c^2Q(\rho)=0$，而 $Q(\mathsf S^2)=\tfrac49c^3(c-4)<0$，所以由事实 3，$\mathfrak z(\mathsf S^2)<4$；代入事实 3 得到的值与 J.5.16 的闭式相同。$c=\tfrac12$ 时 $\mathsf S$ 的坐标是 $w=1$、$\breve x=\tfrac{\sqrt6}{12}$、$\breve q=\tfrac16-\tfrac{\sqrt6}4$、$\lvert\mathbf r\rvert^2=\tfrac1{18}$、$\lVert R_\perp\rVert_F^2=\tfrac{19}{54}$：张量分量是主要的部分，但那里的 $R$ 不小，三次与四次项也起作用。

**命题 2（逐拍取引理 20 的八格时的一阶倍率；手工推导，另用高精度数值核对）。** 设 $M$ 是某一拍的半拍态，$w=1$，按上面的坐标写出；下一拍从 $\rho'=M^2$ 出发并取引理 20 的八格，得到半拍态 $M'$，它的坐标带撇号（$\mathbf e'$ 由 $M'$ 的跨叶列定出）。则到 $R$ 的一阶，

$$
\begin{aligned}
\breve x'&=\frac{c\,\breve x(2+3\breve x+\breve q)}{1+4\breve x^2},&\qquad w'-1&=\frac{2\breve x\breve q}{1+4\breve x^2},&\qquad \breve q'&=\frac{c(2+\breve x)\breve q}{1+4\breve x^2},\\
\mathbf r'&=\frac{c(2-2\breve x)}{1+4\breve x^2}\,\mathbf r,&\qquad R_\perp'&=\frac{c(2-2\breve x)}{1+4\breve x^2}\,R_\perp ,
\end{aligned}
$$

误差是 $\mathcal O(\lVert R\rVert_F^2)$（$\mathbf r',R_\perp'$ 按 $\mathbf e$ 与 $\mathbf e'$ 的正交补的自然对应来比较，差别也是二阶的）。*证明。* $M^2$ 在第二份那一格的元是 $1+4\breve x^2$。由 $T_{\mathbf e}^2=2T_{\mathbf e}+3\Pi_1$ 与 $T_{\mathbf e}R+RT_{\mathbf e}=2\breve q\Pi_1+\tfrac43\breve qT_{\mathbf e}+2(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top})-2R_\perp$，到一阶，$M^2$ 的第一份块是 $(1+4\breve x^2+2\breve x\breve q)\Pi_1+(2\breve x+3\breve x^2)T_{\mathbf e}+\tfrac13\breve q(2+4\breve x)T_{\mathbf e}+(2+2\breve x)(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top})+(2-2\breve x)R_\perp$，跨叶列是 $2\breve x\bigl[(2+3\breve x+\breve q)\mathbf e+\mathbf r\bigr]$。引理 20 的八格使第一份块的对角元相等，所以由事实 2 的证明，$M'$ 的第一份块的迹为零的部分与跨叶列都是 $M^2$ 的乘以 $c$，迹不变；再除以 $1+4\breve x^2$。这给出 $w'$ 与 $\breve x'$，以及 $\mathbf e'=\mathbf e+\mathbf r/(2+3\breve x)$。$T_{\mathbf e'}=T_{\mathbf e}+4\bigl(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top}\bigr)/(2+3\breve x)$，从第一份块减去 $\breve x'T_{\mathbf e'}$，标量分量剩 $c(2+4\breve x-3\breve x)\breve q/(1+4\breve x^2)$，向量分量剩 $c(2+2\breve x-4\breve x)\mathbf r/(1+4\breve x^2)$，张量分量剩 $c(2-2\breve x)R_\perp/(1+4\breve x^2)$。∎

只摊平 $\mathbf e$ 的八格（手工推导）。设下一拍第一份的四格 $\mathbf f_1,\dots,\mathbf f_4$ 满足 $\langle\mathbf f_k,\mathbf e\rangle^2=\tfrac14$，但不一定使整个第一份块的对角元相等。这时 $\operatorname{diag}(T_{\mathbf e})=0$，由事实 2，扰动的对角部分不乘以 $c$ 而保留下来。迹为零的对角阵 $\sum_k\breve t_k\mathbf f_k\mathbf f_k^{\!\top}$（$\sum\breve t_k=0$）在这样的四格里没有标量分量，向量分量与张量分量各占一半：$2\lvert\mathbf r\rvert^2=\lVert R_\perp\rVert_F^2=\tfrac12\sum\breve t_k^2$。一般的四格里，$\operatorname{diag}(T_{\mathbf e})=\sum_k\breve t_k\mathbf f_k\mathbf f_k^{\!\top}$，$\breve t_k=4\langle\mathbf f_k,\mathbf e\rangle^2-1$，$\sum\breve t_k=0$，它的标量分量是 $\mathbf e^{\!\top}\operatorname{diag}(T_{\mathbf e})\mathbf e=\sum_k\breve t_k\langle\mathbf f_k,\mathbf e\rangle^2=\tfrac14\sum\breve t_k^2\ge0$。解释：不摊平 $\mathbf e$ 时，$\breve xT_{\mathbf e}$ 留下的对角部分的标量分量非负，是有利的方向；只摊平 $\mathbf e$ 的八格则让扰动的对角部分，连同其中占一半的张量分量，免于乘 $c$。

## 尚未证明的部分

- 两拍的门槛。定理 E′ 对每个 $0<c<1$ 给出了完整的回答，但 $\mathsf z_\sharp(c)$ 没有闭式：已证明的只有 $\mathsf z_\sharp(c)>250$ 与它在 $c\to0$、$c\to c_\sharp$ 时趋于无穷；它的最小值约为 $279.41$（$c\approx0.0622$）只是数值（`NUM`）。
- 三拍起。$\mathsf z_n\ge\mathsf z_n^\flat$ 在 $c\le0.45$ 有数值反例（第 5 节）；$c\ge\tfrac12$ 时它是否成立没有证明，也没有找到反例。符号条件只在前两拍（命题 3）与命题 4 的一类历史上证明了；第三拍起的可达半拍态上，完整模型与约化模型里都没有证明，只有数值（第 5 节），等价地说，可达的整拍态上的 $c^2Q(\rho_n)/(\operatorname{Tr}D_{\rho_n})^2+4\breve s(\rho_n)\ge0$ 没有证明。它若成立，$0<c<\tfrac12$ 时纯态的门槛恰为 $\tfrac15$（推论 1），$c=\tfrac12$ 时只得到权重之比逐拍不减。$c>\tfrac12$ 时 $\breve m<1$，归约不适用：要的是同时看 $\mathsf z-4$ 与 $Q$ 的势，例如 $(\mathsf z-4)+\breve\theta\,Q/(\operatorname{Tr}D)^2$（$\breve\theta>0$ 是待定的常数），第 5 节的线性化说明平局族附近它沿主本征向量每拍乘 $\breve\lambda$；这样的势在可达态上是否每拍增长，没有证明。截断的比较 $\mathsf z_n\ge\min(\mathsf z_n^\flat,19)$、第三拍起的权重之比逐拍不减、$\mathsf z_0=4$ 时 $\mathsf z_n\ge4$，都只有局部搜索（`NUM`）。第 5 节表里的值来自局部搜索，真实的最小失效处可能更低。
- 平局轨道附近。命题 1 是恒等式，命题 2 是一阶的；张量分量在多拍里是否总被其余分量压住，没有证明。例 2 与 (iv) 说明只看当拍的 $Q\ge0$ 传不下去；命题 1 提示，能传下去的前提需要控制张量分量 $R_\perp$ 相对于向量分量 $\mathbf r$ 的大小。第 5 节的违反是否来自第 6 节末尾的那种八格，没有核对。$0<c\le\tfrac1{10}$ 时，[J.5.22](appendix-j-s05-s22-klein64-threshold-small-retention.md#sec-klein64-threshold-small-retention) 不只传递当拍的 $Q\ge0$，而传递一个势函数为正；势函数里的三阶项 $\breve x\lVert R\rVert_F^2+\lVert R\rVert_F^3$ 压住 $R$（含张量分量 $R_\perp$），由此证明了纯态的门槛恰为 $\tfrac15$；[J.5.24](appendix-j-s05-s24-klein64-threshold-retention-fifth.md#sec-klein64-threshold-retention-fifth) 把同类的势函数配上区间算术的证书，做到 $0<c\le\tfrac38$（计算机辅助的证明）；更大的 $c$ 上没有这样的论证（$0<c<\tfrac12$ 时只差可达态上的符号条件，推论 1）；第二份只占一格的约化模型是例外，[J.5.23](appendix-j-s05-s23-klein64-threshold-one-cell.md#sec-klein64-threshold-one-cell) 在那里用同类的势函数证明到 $0<c\le\tfrac7{20}$，再用限幅的势函数证明到 $0<c\le\tfrac{21}{50}$，用 $Q$ 的系数随 $\breve x$ 分段线性变化的势函数证明到 $0<c\le\tfrac9{20}$，[J.5.25](appendix-j-s05-s25-klein64-threshold-one-cell-high.md#sec-klein64-threshold-one-cell-high) 在那里用只在一个区域里增长的势函数与轨道上的态的性质证明了 $\tfrac{23}{40}\le c\le\tfrac{619}{800}$（计算机辅助的证明）。
