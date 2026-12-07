# J.5.21 对手任取八格：两拍的极值与平局轨道附近的结构 {#sec-klein64-two-beat-extremum}

[J.5.16](appendix-j-s05-s16-klein64-low-rank.md#sec-klein64-low-rank) 第 7 节的引理 20 给出：对手任取按份分开的八格时，一拍之后权重之比的最小值 $\mathfrak z(\rho)$，以及取到它的八格。定理 W 证明了纯初态 $\gamma_1\ge4\gamma_2$ 时同一条历史上 $\mathsf z_2\ge\mathsf z_1\ge\mathsf z_0$。[定理 W 的精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/6b3e69e7a8b7c77557232896271b467ba757891b/experiments/quantum-geometry/replay/klein64-two-beat-certificate.py)。背景是 J.5.16 末节的猜想：纯态的 $\gamma_2<\tfrac15$ 时第一份胜出。对手每一拍任取八格时，它只在 $0<c\le\tfrac1{10}$ 与 $0<1-c\le\tfrac1{40}$ 上已经证明（[J.5.22](appendix-j-s05-s22-klein64-threshold-small-retention.md#sec-klein64-threshold-small-retention)，[J.5.20](appendix-j-s05-s20-klein64-threshold-near-one.md#sec-klein64-threshold-near-one) 定理 P⁺），其余的 $c$ 上连权重之比逐拍不减也只证到第二拍（定理 W）。第二份只占一格、每一拍第二份的基都含那一格的约化模型里，[J.5.23](appendix-j-s05-s23-klein64-threshold-one-cell.md#sec-klein64-threshold-one-cell) 证明了 $0<c\le\tfrac7{20}$ 上门槛恰为 $\tfrac15$（计算机辅助的证明）。本页问的是不同历史之间的比较：对手每一拍都取引理 20 的八格（初态平局时，这就是每一拍都使当拍的态平局的八格），是不是使若干拍之后的权重之比最小的打法？回答分四层。两拍时回答是完整的。纯初态满足 $4\gamma_2\le\gamma_1$，并且 $\gamma_1\le250\gamma_2$ 或 $c\ge c_\sharp$（$c_\sharp\approx0.0969513663$ 是一个十三次整系数多项式的唯一正根），则对任意两组按份分开的八格，两拍之后的权重之比不低于逐拍取引理 20 的八格时的值（定理 E，第 3 节）。$0<c<c_\sharp$ 时有一个门槛 $\mathsf z_\sharp(c)>250$：初始的权重之比不超过门槛时结论成立，超过门槛时有精确的反例，例如 $c=\tfrac1{20}$、初始的权重之比为 $1000$（定理 E′，第 4 节）。三拍起只有数值：反例只在 $c\le0.45$、权重之比已经很大时找到（第 5 节）。平局的轨道附近有一条精确的展开式，说明扰动的三个分量里只有张量分量使下一拍的比降低（第 6 节）。

证据。第 2 节的事实 1 至 5、第 3 节的引理 1 至 3 与定理 E 的第 1、2、3、5、6 步、第 4 节的判据在 $\check w^*$ 可行处是精确的这一条、定理 E′ 由证书推出结论的各步、第 6 节平局轨道的递推与它趋于零的条件、命题 1 与命题 2，是手工推导；命题 1 的两条恒等式另用符号计算核对（$\mathbf e$ 取第一个坐标向量，$R$ 取一般的迹为零的对称阵），命题 2 另用高精度数值核对，事实 1 至 5 另用四十位精度的随机 $5\times5$ 与 $8\times8$ 矩阵核对。定理 E 第 4 步的系数由符号计算得到，并与 J.5.16 定理 W 证明第 1 步的式子对照（精确计算）；第 2 步的式子另用四十位精度的真实两拍核对。定理 E 第 7 步的证书与定理 E′ 里 $\check w^*$ 可行的证书是计算机辅助的证明（精确有理数的伯恩斯坦系数与笛卡尔符号法则；每条证书都有两份独立写成的核对）。第 4 节的反例、$c_\sharp$ 的有理包围区间、第 6 节的例 2 与 J.5.16 的 (iv) 在本页记号下的值，是精确计算；例 1 另用五十位精度的 $8\times8$ 矩阵核对；定理 E′ 的反例另在 $c=\tfrac1{100},\tfrac1{20},\tfrac{19}{200}$ 各取一个超过门槛的初始之比，用精确有理数的 $8\times8$ 矩阵真实地走两拍核对。只是数值（`NUM`）的是：第 4 节门槛 $\mathsf z_\sharp(c)$ 的数值与它的最小值，第 5 节的全部内容（反例另用五十位精度核对）。用到的前文结论是：J.5.16 第 7 节的引理 20 与它后面的例 (1)、(2)，定理 W（只用它证明第 1 步的式子），定理 F 末尾的平局轨道，「只看当拍的条件不够」里的 (iv)；J.5.13 第 8 节「一拍后两份的迹」。

**记号。** 沿用 [J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat)，含义不变：保留率 $c=1-\eta$，结论 8 第 3 条的 $r_Q(c)$。沿用 [J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant)，含义不变：第 8 节的 $v,\Pi_1,\Pi_2,\gamma_1,\gamma_2$ 与 $\pi_i$（按 J.5.16 定理 W 证明第 1 步的用法，是 $v$ 在第一拍各格上的分量的平方）；“胜出”。沿用 [J.5.15](appendix-j-s05-s15-klein64-rate-near-one.md#sec-klein64-rate-near-one)，含义不变：$\varepsilon=1-c$。沿用 J.5.16，含义不变：对角块 $A,D$ 与跨叶块 $B$，八格 $\mathbf f_1,\dots,\mathbf f_8$（前四格在第一份），第 7 节的 $\rho_n,\mathsf S_n,\mathsf z_n,\mathsf z(\cdot)$（$\mathsf S_n=c\rho_n+\varepsilon\operatorname{diag}\rho_n$，$\rho_{n+1}=\mathsf S_n^2$，第一拍是 $\mathsf S_0$），$\lambda_i(\cdot)$（第 $i$ 大的本征值），引理 20 与定理 W 的 $\mathfrak z(\cdot),\mathsf A_k,\mathsf D_k$ 与 $\rho_1$ 的三块 $A_1,D_1,B_1$，定理 F 末尾的 $\mathfrak J,\mathfrak M_n$，以及「只看当拍的条件不够」的 (iv)。本页另引入的记号只在本页有效，与前文的同名字母无关：第 2 节的 $M$ 与它的三块 $A_M,D_M,B_M$，迹为零的部分 $(\cdot)_0$，$Q(\cdot),\breve u(\cdot),\breve s(\cdot)$，单位本征向量 $\mathbf h_k$，$\mathbb E_1,\mathbb E_2,\operatorname{Var}_1,\operatorname{Var}_2$，$\rho_n^\flat,\mathsf z_n^\flat$；第 3、4 节的 $\hat\pi_i,\hat{\mathsf A}_m,\hat{\mathsf D}_m,\tilde A_1,\tilde D_1,\tilde B_1,\mathcal N_1,\mathcal N_2,\mathcal N_\times,\mathcal N_2^\circ,\mathcal N_\times^\circ,\mathcal N_1^\flat,\mathcal N_\times^\flat,\check\pi_i,\check{\mathsf A}_m,\check w,\check w^*,\mathcal P,\mathcal P_0,\dots,\mathcal P_4,\mathcal P^\sharp,\mathcal P^\sharp_0,c_\sharp,\ell_\sharp,\mathsf z_\sharp(\cdot)$；第 2、6 节的 $\mathbf u$（$D$ 的秩为一时 $D=\mathbf u\mathbf u^{\!\top}$ 的单位向量）与 $\boldsymbol\beta=B\mathbf u$；第 6 节的 $Y,w,\breve x,\breve x_n,\breve x_\pm,\breve f,\mathbf e,T_{\mathbf e},\Pi_{\mathbf e}^\perp,R,\breve q,\mathbf r,R_\perp,\mathcal O_3,\breve t_k$。

## 结论与骨架

问题的形状是这样的。初态是纯态 $\rho_0=vv^{\!\top}$，$\gamma_1\ge4\gamma_2>0$，对手每一拍任取一组按份分开的八格。引理 20 说，一拍之内，八格的最佳取法使 $A$ 的对角元相等、使 $D$ 成为对角阵；这时 $\mathsf S_n$ 与取哪一组这样的八格无关（事实 3）。把这样走出的轨道记作 $\rho_n^\flat$，它的权重之比记作 $\mathsf z_n^\flat$；它只依赖 $c$、$\mathsf z_0$ 与 $n$。$\mathsf z_0=4$ 时它就是 J.5.16 例 (2) 的平局轨道，$\mathsf z_n^\flat=4$。要问的是：任一条历史是否都有 $\mathsf z_n\ge\mathsf z_n^\flat$？

各条结论如下。

- 一拍的精确式（第 2 节，手工推导）。把 $\operatorname{Tr}D$ 归一之后，一拍之后的权重之比减 $4$ 等于一个只含 $\mathsf z-4$、$Q$ 与 $\breve s$ 的分式（事实 1）；$D$ 的秩为一时，$Q/4$ 是两份看到的本征值的方差之差（事实 4）；八格不摊平第一份时，$Q$ 多出一项非负的增益（事实 2）；引理 20 的值由此重写（事实 3）；半拍态的跨叶块受一条记忆不等式约束（事实 5）。
- 两拍的极值（第 3 节，定理 E，手工推导与计算机辅助的证明）。在完整的八维模型里，两份的八格都任取：$0<c<1$，$\mathsf z_0\ge4$，并且 $\mathsf z_0\le250$ 或 $c\ge c_\sharp$，则 $\mathsf z_2\ge\mathsf z_2^\flat$。证明把问题化成第一拍的格上权重的中心矩的一个多项式，再用两条矩不等式化成一个两变量多项式 $\mathcal P^\sharp_0(c,\mathsf z_0)$ 的非负性。
- 范围之外（第 4 节，定理 E′，手工推导与计算机辅助的证明；门槛的数值是 `NUM`）。上面的化简在一族权重上取等，并且在 $\mathcal P^\sharp<0$ 处最优点 $\check w^*$ 总是可行的。所以对 $0<c<1$、$\mathsf z_0\ge4$，$\mathsf z_2\ge\mathsf z_2^\flat$ 对全部两拍的八格成立当且仅当 $\mathcal P^\sharp_0(c,\mathsf z_0)\ge0$。$c\ge c_\sharp$ 时这总成立；$0<c<c_\sharp$ 时它恰在 $\mathsf z_0\le\mathsf z_\sharp(c)$ 时成立，$\mathsf z_\sharp(c)>250$，超过门槛就有精确的反例；例如 $c=\tfrac1{20}$、$\mathsf z_0=1000$ 时 $\mathsf z_2-\mathsf z_2^\flat\approx-1670.56$。门槛的最小值约为 $279.41$（`NUM`）。
- 更多拍（第 5 节，`NUM`）。三拍起 $\mathsf z_n\ge\mathsf z_n^\flat$ 不再普遍成立：在 $c\le0.45$ 找到反例，找到的反例处 $\mathsf z_n^\flat$ 都不低于约 $328$；$c\ge0.5$ 没有找到。$\mathsf z_n\ge\min(\mathsf z_n^\flat,19)$、权重之比逐拍不减、$\mathsf z_0=4$ 时 $\mathsf z_n\ge4$，都没有找到反例。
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

本节全部是 `NUM`。搜索对初态与各拍的八格求梯度，做带结构化起点的局部下降，比较 $\mathsf z_n$ 与 $\mathsf z_n^\flat$。参数：$c\in\{0.05,0.1,0.2,0.3,0.4,0.45,0.5,0.6,0.7,0.8,0.9,0.97\}$，$\mathsf z_0\in\{4,\ 4+10^{-6},\ 4.001,\ 4.05,\ 4.5,\ 6,\ 20\}$；约化模型（第二份的八格总含 $\Pi_2v$ 的方向）取 $n=2,\dots,12$，共 $924$ 组；完整的八维模型取 $n\in\{2,3,4,5,6,8,10,12\}$，共 $672$ 组；总共约 $8.7\times10^4$ 个起点。两种模型给出同样的失效处。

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
- 三拍起。$\mathsf z_n\ge\mathsf z_n^\flat$ 在 $c\le0.45$ 有数值反例（第 5 节）；$c\ge\tfrac12$ 时它是否成立没有证明，也没有找到反例。截断的比较 $\mathsf z_n\ge\min(\mathsf z_n^\flat,19)$、权重之比逐拍不减、$\mathsf z_0=4$ 时 $\mathsf z_n\ge4$，都只有局部搜索（`NUM`）。第 5 节表里的值来自局部搜索，真实的最小失效处可能更低。
- 平局轨道附近。命题 1 是恒等式，命题 2 是一阶的；张量分量在多拍里是否总被其余分量压住，没有证明。例 2 与 (iv) 说明只看当拍的 $Q\ge0$ 传不下去；命题 1 提示，能传下去的前提需要控制张量分量 $R_\perp$ 相对于向量分量 $\mathbf r$ 的大小。第 5 节的违反是否来自第 6 节末尾的那种八格，没有核对。$0<c\le\tfrac1{10}$ 时，[J.5.22](appendix-j-s05-s22-klein64-threshold-small-retention.md#sec-klein64-threshold-small-retention) 不只传递当拍的 $Q\ge0$，而传递一个势函数为正；势函数里的三阶项 $\breve x\lVert R\rVert_F^2+\lVert R\rVert_F^3$ 压住 $R$（含张量分量 $R_\perp$），由此证明了纯态的门槛恰为 $\tfrac15$；更大的 $c$ 上没有这样的论证；第二份只占一格的约化模型是例外，[J.5.23](appendix-j-s05-s23-klein64-threshold-one-cell.md#sec-klein64-threshold-one-cell) 在那里用同类的势函数证明到 $0<c\le\tfrac7{20}$。
