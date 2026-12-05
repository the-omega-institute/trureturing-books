# J.5.3 哪些族在一拍下闭合：十三类不变族与六个量子比特族 {#sec-klein64-closed-families}

[J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat) 里散着不少在保留标签的一拍下闭合的族：平谱、顶点族、平面族、在一个顶点标架或根标架上对角的态、十八个通道，以及「根的锥」第 5、6 条的六维族与分块族。这里“闭合”指族里的态一拍之后仍在族里（在原来的坐标里，是落进门把这个族搬到的那个族），不是 J.3 的闭合帧。还有哪些？答案分三步。把叶内态的九个系数按四元数的左、右指标排成一个 $3\times3$ 实矩阵，平方归一就成了一个带余子式的闭式。对任何一个固定的保留率 $0<c<1$，线性的不变族恰有十三类、一百二十六个，全部由带符号置换的对称给出：在三个顶点标架里各取四个向量的一个分划、要求对角元在各块上相等，$15^3$ 种取法里恰有这些在平方下闭合。J.5 已有的族各占其中一类。此前没有出现的两类里，六个“量子比特族”可以算到底：三个分量之比只由行的历史决定，半径的上、下极限都能写出。最后逐类说族里的态去哪里：顶点标架族里最大本征值单重的态，对每一条门序列靠向最大本征向量的顶点族（含平谱），根的锥在大六边形族里切出四个不变的卦限，五维的族里锥中的态靠向通道。

下面的结论都是由 J.5 保留门标签的接法（`MODEL`）出发的手工推导与枚举，另有浮点证据（`NUM`）与解释，各处分别标明。

**记号。** 沿用 J.5：$c=1-\eta$ 是保留率；$D_\eta$、$\Theta$；门 $G_{u,v}=J\circ T_{u,v}$ 与集合 $S$；$L_a$、$R_a$；九个矩阵 $P_{b,k}$、系数 $\zeta_{b,k}$ 与符号 $\epsilon$（「九个矩阵的方阵」）；$\mathcal W$（结论 7 第 5 条）；随动坐标、在第 $a$ 行的顶点标架上的去相干 $E_a$、当拍的行及其马尔可夫链、$d_b$（「随动坐标里的一拍」）；三个模 $m_l$ 与映射 $Q$（「六个标架上的本征值」）；$\chi(y)=2y/(1+y^2)$；$\Psi$；$x_*=\sqrt{2c-1}/c$（结论 2）；$x_+$（结论 5）；$\Lambda=\ln2+\tfrac23\ln c$；通道 $\mathcal C_{a,k,s}$ 与其中的 $\xi,w,\alpha,\beta$、因子 $f$、$\varkappa(y)=(1-y)/(1+y)$、$\varphi$、$K$、$\varsigma$、$v_\pm$（「从顶点到根的通道」「顶点族的横向」）。本页另引入的记号只在本页有效：$3\times3$ 矩阵 $\mathsf K$，余子式矩阵 $\operatorname{cof}$，平方归一 $\widehat\Theta$，转动 $\operatorname{rot}(u)$，转动 $U_1,U_2$，$\mathcal W$ 的元 $V$ 与子群 $H$，固定的族 $\operatorname{Fix}(H)$，在第 $a$ 行的顶点标架上取对角部分 $\operatorname{diag}_a$（J.5 结论 4 第 3 条的证明里用过），方阵第 $a$ 行的三个矩阵张成的空间 $\mathcal D_a$，线性子空间 $\mathcal U$、$\mathcal U_a=\mathcal U\cap\mathcal D_a$ 与其中的正定矩阵 $\mathcal U_+$，稳定子群 $\operatorname{Stab}(\tau)$，一行的系数向量 $\mathsf v$、$\mathsf v'$，对称矩阵 $Y$、$Y'$（各段里各自取定），布洛赫向量 $\vec n$，拍数 $t$ 与计数 $\bar t_l(t)$，平面族的系数 $x$。「族里的态去哪里」一节另有：顶点标架上的差比 $\mathfrak g$、比 $\mathfrak r$ 与等效的极化 $\mathfrak p$；大六边形所在的平面 $\mathsf P$ 与其上的顶点线 $q_a$（同 J.5.2「每一层的不变族」），系数 $\lambda_a$ 与其和 $\lambda_\Sigma$，复数 $\mathsf z$，卦限 $\mathcal O_{ab}$、$\mathcal O_-$ 与它们的闭包；五维的族的坐标 $w_\pm$；去相干之后的量加波浪号（$\tilde\lambda_i$、$\tilde\lambda_\Sigma$、$\tilde{\mathsf z}$、$\tilde w_\pm$，同 J.5 通道里的 $\tilde w$）。那一节里 $\lambda_i$（$i=0,\dots,3$）是顶点标架上按大小排的本征值，$\lambda_a$（$a=1,2,3$）是大六边形族的系数，两者都与 $\lambda_{\mathrm V}$、$\lambda_{\mathrm R}$、$\lambda_\sharp$ 无关；那一节的 $\varrho$ 同 J.5 通道；$y$ 与归一因子 $\mathcal N$ 在各条里按所在的族取定（通道与五维的族同 J.5 通道，大六边形族第 6 条的 $y$ 同「顶点族的横向」）；$A$、$B$、$h$、$\mu_b$、$\phi$、$\psi$ 只在所在的条目与证明里有效。那一节还沿用 J.5 的 $c_2$、$\xi_0$、$\mathcal R$、$\varsigma_*$、$\Xi$（「从顶点到根的通道」），$\mathcal A_r^{(k')}$、$\upsilon_b$、$\check\upsilon_b$、$\iota_a$、$\check r$（「根的锥」），$\Phi_4$（「顶点族：只剩一个极化」），$\delta_\pm$（「顶点族的横向」），以及 J.5.2 的 $\eta_{**}$。第 7 条的实根 $c_0$，底链的平稳分布 $\pi_c$ 与其 $x$ 边缘 $\bar\pi_c$，尾指数 $\mathfrak q_0(c)$、$\mathfrak q_*(c)$，平面族两个失稳方向的增长率 $\lambda_{\mathrm V}$、$\lambda_{\mathrm R}$。与 J.5 同名而不同义的有两个：$x$ 在本页是平面族的系数，不是 J.5 结论 2 里的坐标 $x$；$H$ 是 $\mathcal W$ 的子群，不是 J.5 里的 $H_n$。第 7 条与证明里临时用的字母只在所在的那一段有效，与 J.5 的同名记号无关：全反对称符号 $\epsilon_{abc}$ 与符号 $\epsilon'$、$\sigma$，拍数 $M$、$k$、$j$，$z$，$\delta$、$\delta'$、$\varepsilon$，态 $\tau'$，正数 $s$，态的集合 $\mathcal S$，对数半径的增量 $g_s$、线性化的对数半径 $\mathcal Z_t$、可加游动 $Z_l$、水平 $h$、首达拍 $t_h$ 与 $t_{h,l}$、常数 $C$ 与 $C'$，下一拍的 $d_+$，宽度 $\Delta$，缺口 $\mathcal I$、对数长度的上确界 $\ell^*$ 与比值 $\lambda_\sharp$，尾里的 $z$、$\mathfrak w$、$\vartheta$、$C_1$、$C_2$ 与正本征向量 $\mathsf e$，非负矩阵 $\mathsf B$，$\theta_s$，$\varepsilon_s$。

## 同一个方阵的另一种排法

**按左右指标排（手工推导）。** 记 $\mathsf K_{aa'}=\operatorname{Tr}(\tau L_aR_{a'})$，$a,a'\in\{i,j,k\}$，排成 $3\times3$ 实矩阵 $\mathsf K$：行是左指标，列是右指标。它就是 J.5 结论 9 第 5 条的 $\zeta^{LR}$。九个 $L_aR_{a'}$ 就是九个 $\pm P_{b,k}$（「九个矩阵的方阵」第 4 条），所以

$$
\tau=\tfrac14\Bigl(I+\sum_{a,a'\in\{i,j,k\}}\mathsf K_{aa'}L_aR_{a'}\Bigr),
$$

$P_{b,k}=\pm L_aR_{a'}$ 时 $\zeta_{b,k}=\pm\mathsf K_{aa'}$，纯度是 $(1+\lVert\mathsf K\rVert^2)/4$，$\lVert\mathsf K\rVert^2$ 是九个元的平方和。

1. 两种排法。照「九个矩阵的方阵」第 4 条把一条线读成 $\{i,j,k\}$ 的置换。方阵的第 1 行是 $\mathsf K$ 的主对角线，第 2 行是 $(i,k),(j,i),(k,j)$ 三格，第 3 行是 $(i,j),(j,k),(k,i)$ 三格：三个偶置换。方阵的三列是三个奇置换：第 1 列 $(i,k),(j,j),(k,i)$，第 2 列 $(i,i),(j,k),(k,j)$，第 3 列 $(i,j),(j,i),(k,k)$。反过来，$\mathsf K$ 的每一行、每一列在方阵的每行每列各占一格。例如 $\mathsf K$ 的第 $i$ 行是 $L_iR_i=-P_{1,2}$、$L_iR_j=-P_{3,3}$、$L_iR_k=-P_{2,1}$。于是九个点上有十二条线，分成四个平行类，每类三条：方阵的行（顶点标架）、方阵的列（根标架）、$\mathsf K$ 的行（左指标相同）、$\mathsf K$ 的列（右指标相同）。任意两点恰在一条线上。前两类线上的三个矩阵两两交换，后两类线上的两两反交换。
2. 平方归一。记 $\widehat\Theta(\mathsf K)$ 为 $\Theta(\tau)$ 的系数矩阵，$\operatorname{cof}\mathsf K$ 为余子式矩阵（第 $(c,c')$ 元是删去第 $c$ 行、第 $c'$ 列的二阶子式乘以 $(-1)^{c+c'}$）。则

   $$
   \widehat\Theta(\mathsf K)=\frac{2\,(\mathsf K-\operatorname{cof}\mathsf K)}{1+\lVert\mathsf K\rVert^2}.
   $$

   例：只有一个元 $x$ 的 $\mathsf K$，余子式矩阵为零，像是 $\chi(x)$，这是 J.5 的平面族；$\mathsf K=-pI$（轴顶点 $1$ 的顶点族），$\operatorname{cof}\mathsf K=p^2I$，像是 $-\Psi(p)\,I$，这是 J.5 的 $p'=\Psi(p)$。
3. 去相干与门。计算基就是轴标架，即方阵的第 1 行，所以 $D_\eta$ 不动 $\mathsf K$ 的三个对角元，把六个非对角元乘以 $c$；一般地，$E_a$ 不动方阵第 $a$ 行的三格，把其余六格乘以 $c$。记 $\operatorname{rot}(u)$ 为 $x\mapsto ux\bar u$ 在 $(i,j,k)$ 上的 $3\times3$ 矩阵。$T_{u,v}$ 把 $\mathsf K$ 换成 $\operatorname{rot}(u)\,\mathsf K\operatorname{rot}(v)^{\!\top}$，$J$ 把 $\mathsf K$ 换成 $-\mathsf K^{\!\top}\operatorname{diag}(-1,1,1)$；合起来就是 J.5 结论 9 第 5 条的式子。$u\in S$ 时 $\operatorname{rot}(u)$ 是带符号的三轮换，例如 $\operatorname{rot}\bigl((1+i+j+k)/2\bigr)$ 把 $i,j,k$ 依次送到 $j,k,i$，不带负号。
4. 纯态。$\mathbb R^4$ 的单位向量就是单位四元数 $q$，纯态 $qq^{\!\top}$ 的系数矩阵是 $\mathsf K=-\operatorname{rot}(q)$。所以纯态恰是行列式为 $-1$ 的正交矩阵 $\mathsf K$，$q$ 与 $-q$ 给出同一个。十二条顶点线给出十二个置换部分为偶的带符号置换矩阵（正四面体的十二个转动，取负），十二条根线给出十二个置换部分为奇的（立方体其余的十二个转动，取负）。例：$q=1$ 给出 $\mathsf K=-I$；$q=(1+i)/\sqrt2$ 是绕 $i$ 转 $90^\circ$，$\mathsf K$ 落在 $(i,i),(j,k),(k,j)$ 三格上，即方阵第 2 列，这条根线正在 $\{12\mid34\}$ 那个根标架里。
5. 奇异值。每个 $\mathsf K$ 都可以写成 $\mathsf K=-U_1\operatorname{diag}(m_1,m_2,m_3)\,U_2^{\!\top}$，$U_1,U_2$ 是转动（行列式为一的正交矩阵）；$\lvert m_l\rvert$ 是奇异值，$m_1m_2m_3=-\det\mathsf K$，$m$ 只差次序与同时改变两个分量的符号（例如取 $m_1\ge m_2\ge\lvert m_3\rvert$，$m_3$ 与 $-\det\mathsf K$ 同号）。则

   $$
   \widehat\Theta(\mathsf K)=-U_1\operatorname{diag}\bigl(Q(m)\bigr)\,U_2^{\!\top}.
   $$

   所以 J.5「六个标架上的本征值」里“$Q$ 对六条线是同一个式子”对一切态成立：$\widehat\Theta$ 不动左右两个奇异标架，只把 $m$ 换成 $Q(m)$。在一条线上对角的态，两个标架可以取成带符号置换，$m$ 就是那里的三个模；例如在轴标架上，以 $1$ 为向量 $0$，三个模依次是 $-\mathsf K_{jj},-\mathsf K_{ii},-\mathsf K_{kk}$（方阵第 1 行的列序）。纯态的 $m=(1,1,1)$。门只转两个奇异标架（$J$ 另把两者对调），不改 $m$；去相干一般同时改两者。

证明。第 1 条：「九个矩阵的方阵」第 4 条逐格读出；$L$ 与 $R$ 交换，不同的 $L_a$ 反交换，不同的 $R_{a'}$ 也反交换，所以 $L_aR_{a'}$ 与 $L_bR_{b'}$ 交换当且仅当两个指标都相同或都不同。第 2 条：$a\ne b$ 时 $L_aL_b=\epsilon_{abc}L_c$；$R_{a'}R_{b'}q=qb'a'$，所以 $a'\ne b'$ 时 $R_{a'}R_{b'}=-\epsilon_{a'b'c'}R_{c'}$（这里 $\epsilon$ 是 $\{i,j,k\}$ 上的全反对称符号）。两个指标都不同的两项交换，乘积是 $-\epsilon_{abc}\epsilon_{a'b'c'}L_cR_{c'}$；对有序的两项求和，$L_cR_{c'}$ 的系数是 $-\sum\epsilon_{abc}\epsilon_{a'b'c'}\mathsf K_{aa'}\mathsf K_{bb'}=-2(\operatorname{cof}\mathsf K)_{cc'}$。恰有一个指标相同的两项反交换，互相抵消；每项的平方是 $I$。所以 $16\tau^2=(1+\lVert\mathsf K\rVert^2)I+2\sum_{c,c'}(\mathsf K-\operatorname{cof}\mathsf K)_{cc'}L_cR_{c'}$，迹是 $4(1+\lVert\mathsf K\rVert^2)$，归一即得。第 3 条：去相干见「随动坐标里的一拍」；$T_{u,v}=L_uR_{\bar v}$ 把 $L_aR_{a'}$ 共轭成 $L_{ua\bar u}R_{va'\bar v}$，展开即得前一式；对九个 $L_aR_{a'}$ 逐个计算 $J$ 的共轭，得 $J\,L_aR_{a'}J^{\!\top}=-\epsilon'_aL_{a'}R_a$，$\epsilon'=(-1,1,1)$，即得后一式。第 4 条：$\mathsf K_{aa'}=q^{\!\top}L_aR_{a'}q=\operatorname{Re}(\bar q\,aqa')$；$\bar qaq$ 与 $a'$ 都是纯虚的，纯虚四元数之积的实部是内积的相反数，而 $\bar qaq=\operatorname{rot}(q)^{\!\top}a$，所以 $\mathsf K_{aa'}=-a^{\!\top}\operatorname{rot}(q)\,a'$。二十四个单位的 $\operatorname{rot}$ 都是带符号置换矩阵，十二条根线的也是（绕坐标轴转 $90^\circ$ 的复合）；置换部分的奇偶直接数。第 5 条：$\operatorname{cof}(AB)=\operatorname{cof}A\operatorname{cof}B$，转动的余子式矩阵是它自己（$\operatorname{cof}A=\det A\cdot A^{-\top}$），$3\times3$ 矩阵的余子式是二次的，所以 $\operatorname{cof}(-M)=\operatorname{cof}M$；又 $\operatorname{cof}\operatorname{diag}(m)=\operatorname{diag}(m_2m_3,m_1m_3,m_1m_2)$。代入第 2 条，$\widehat\Theta(\mathsf K)=-U_1\cdot2\bigl(\operatorname{diag}(m)+\operatorname{cof}\operatorname{diag}(m)\bigr)U_2^{\!\top}/(1+\lvert m\rvert^2)$，对角元正是 $Q(m)$。$Q$ 对置换与同时改变两个分量的符号是协变的，所以 $m$ 的取法不影响结论。门：第 3 条，$-\operatorname{diag}(-1,1,1)=\operatorname{diag}(1,-1,-1)$ 是转动。轴标架上的模：直接比较本征值与系数，两者逐项相同。

一句话的来由：$\mathbb R^4$ 的每个转动都是某个 $L_uR_{\bar v}$（$u,v$ 是单位四元数），它的共轭在 $\mathsf K$ 上就是 $\mathsf K\mapsto\operatorname{rot}(u)\,\mathsf K\operatorname{rot}(v)^{\!\top}$；$\Theta$ 与一切正交共轭可交换，所以 $\widehat\Theta$ 与 $\mathsf K\mapsto U_1\mathsf KU_2^{\!\top}$ 可交换。门只是其中的六十四个。

## 对称保护的不变族

**原理（手工推导）。** 沿用 J.5 结论 7 第 5 条：$\mathcal W$ 是负号个数为偶数的 $4\times4$ 带符号置换矩阵的全体，共 $192$ 个，恰是把三个顶点标架各自映回自身的带符号置换，每个门把 $\mathcal W$ 共轭回 $\mathcal W$。对 $\mathcal W$ 的子群 $H$，记 $\operatorname{Fix}(H)$ 为对每个 $V\in H$ 都有 $V\tau V^{\!\top}=\tau$ 的单叶的态。

1. 带门 $G$ 的一拍把 $\operatorname{Fix}(H)$ 映进 $\operatorname{Fix}(GHG^{\!\top})$。所以 $\operatorname{Fix}(H)$ 经门搬动得到的那些族，合起来在一拍下闭合。
2. 在随动坐标里，每一个 $\operatorname{Fix}(H)$ 自己就在每一拍下闭合：对每一种当拍的行 $a$，$\Theta\circ E_a$ 把它映进它自己。

证明。$V\in H$ 时 $GVG^{\!\top}\in\mathcal W$ 是带符号置换，它的共轭与 $D_\eta$ 可交换（把对角元换到对角元，非对角元换到非对角元）；$\Theta$ 与正交共轭可交换。所以 $V\tau V^{\!\top}=\tau$ 推出 $GVG^{\!\top}$ 固定 $\Theta\bigl(D_\eta(G\tau G^{\!\top})\bigr)$。随动坐标：$V$ 把第 $a$ 行的顶点标架的每个向量送到这个标架里某个向量的正负，所以 $V$ 的共轭与在这个标架上取对角部分可交换，也与 $E_a$ 可交换。$\mathcal W$ 不把三个顶点标架互换，所以不需要“把成员送到另一个成员”的说法。

**为什么是 $\mathcal W$。** 这个论证要求每个 $GVG^{\!\top}$（$G$ 取遍门的乘积）的共轭都与 $D_\eta$ 可交换。正交矩阵 $O$ 的共轭与 $D_\eta=c\,\mathrm{id}+(1-c)\operatorname{diag}$ 可交换（$c<1$），当且仅当它把对角矩阵映到对角矩阵，即把每个 $e_te_t^{\!\top}$ 映到某个 $e_{t'}e_{t'}^{\!\top}$，即 $O$ 是带符号置换。负号个数为奇数的带符号置换被半整型的门共轭成不是带符号置换的矩阵（J.5 结论 7 第 5 条；枚举：这样的 $192$ 个，每一个都至少被一个门送出带符号置换）。所以带符号置换里，被一切门的乘积共轭后仍是带符号置换的，恰是 $\mathcal W$。

**枚举（枚举）。** $\mathcal W$ 的每个元的共轭把九个矩阵各自换成另一个的正负，所以在九个系数上是带符号置换，它的固定子空间可以精确算出。$192$ 个元给出 $62$ 个不同的固定子空间；取交封闭之后共 $126$ 个，含全空间与零。任意一族元的固定子空间之交就是它们生成的子群的 $\operatorname{Fix}$，反之亦然，所以这 $126$ 个恰是全部 $\operatorname{Fix}(H)$。门把它们互相映射，分成 $13$ 类（“分划”一列见下面「线性的不变族只有这些」第 1 条）：

| 维数 | 个数 | $\mathsf K$ 的形状（一个代表） | 分划 | 是什么 | J.5 里 |
| --- | --- | --- | --- | --- | --- |
| 9 | 1 | 任意 | 1111, 1111, 1111 | 全体单叶的态 | 结论 4 |
| 6 | 12 | $\operatorname{rot}(r)^{\!\top}\mathsf K$ 对称，$r$ 是一条根线 | 211, 211, 211；二元块的平面共有一条根线 | 以一条根线为本征向量的态 | 「根的锥」第 5 条 |
| 5 | 9 | 一个元，加上与它在 $\mathsf K$ 里不同行也不同列的 $2\times2$ 块 | 1111, $22_k$, $22_k$ | 与九个矩阵之一可交换的态 | 「根的锥」第 6 条（二加二分块） |
| 4 | 18 | 同上，块里与那个元同在一个偶置换图样上的两个元相等或相反 | 211, $22_k$, $22_k$；二元块按第 $k$ 列 | 通道 | 「从顶点到根的通道」 |
| 3 | 3 | 一个偶置换图样（方阵的一行） | 1111, 4, 4 | 在一个顶点标架上对角 | 「六个标架上的本征值」 |
| 3 | 3 | 一个奇置换图样（方阵的一列） | $22_k$, $22_k$, $22_k$ | 在一个根标架上对角 | 结论 6 |
| 3 | 6 | $\mathsf K$ 的一行或一列 | $22_k$, $22_{k'}$, $22_{k''}$ | 量子比特族 | 新 |
| 3 | 16 | 过 $1$ 的那一个是 $-(\lambda_1I+\lambda_2P+\lambda_3P^2)$，$P=\operatorname{rot}\bigl((1+i+j+k)/2\bigr)$ | 31, 31, 31；三个单点共面 | 平谱与一个大六边形上三条顶点线的纯态的组合 | 新 |
| 2 | 18 | 一个偶置换图样上，两个元相等或相反 | 211, 4, 4 | 在一个顶点标架上对角、有两个本征值相等 | |
| 2 | 18 | $\mathsf K$ 的同一行（或列）里的两个元 | $22_k$, $22_{k'}$, 4 | 量子比特族里过球心的一个圆盘 | |
| 1 | 12 | $-p\operatorname{rot}(q)$，$q$ 是顶点 | 31, 4, 4 | 顶点族 | 「顶点族：只剩一个极化」 |
| 1 | 9 | 单独一个元 | $22_k$, 4, 4 | 平面族 | 同上 |
| 0 | 1 | 零 | 4, 4, 4 | 平谱 | |

每一类“是什么”也是枚举核对的：例如六维的十二个恰是十二条根线各自的“以它为本征向量的态”（这是关于根线的反射 $I-2rr^{\!\top}$ 的固定子空间，那个反射是 $\mathcal W$ 里的一个对换），五维的九个恰是九个矩阵各自的交换子（九个矩阵都在 $\mathcal W$ 里），四维的十八个恰是 J.5 的十八个通道，也恰是“与九个矩阵之一可交换、又与一个根反射可交换”的四维族。二十四胞有 $16$ 个大六边形，每个是含三条顶点线的大圆，三条线分属三个顶点标架、两两相隔 $60^\circ$；那 $16$ 个三维的族与 $16$ 个大六边形一一对应，每个就是那三个顶点族张成的族。

**表怎样读。** J.5 已有的族各占一行：顶点族、平面族、两类标架、通道，以及「根的锥」第 6 条按一个根标架的四个向量分块的态（四个单点就是根标架，一个二元块就是通道，二加二是五维的一行，三加一是六维的一行）。几条要紧的包含关系（枚举）：根标架族含 $3$ 个平面族、不含顶点族；顶点标架族含 $4$ 个顶点族、$3$ 个平面族与 $6$ 个“两个本征值相等”的二维族；每个量子比特族含 $3$ 个平面族、不含顶点族；每个大六边形族含 $3$ 个顶点族、不含平面族；每个六维族含 $6$ 个顶点族（与那条根线正交的六条顶点线）、$4$ 个大六边形族、$3$ 个通道与 $1$ 个根标架族。此前没有出现的是量子比特族与大六边形族，以及两类二维的族（前者是顶点标架族里本征值的一个等式，后者是量子比特族里的一个圆盘）。量子比特族在下一节。其中含纯态的几类与 [J.5.2](appendix-j-s05-s02-klein64-slow-diffusion.md#sec-klein64-slow-diffusion) 里纯态的七种层的对应见下一段。

**纯态的七种层（枚举）。** J.5.2「十二面镜子与九十六个四面体」用十二面镜子把纯态分成七种层。对每一层取 $\mathcal W$ 里逐点固定它的子群，它的 $\operatorname{Fix}$ 是上表的一行；前三列同 J.5.2「每一层的不变族」的表。$\mathcal W$ 保持每一行，所以带行标的层在 $\mathcal W$ 下各分三类。把 $L_u$、$R_u$（$u=\tfrac12(1+i+j+k)$）也加进来，生成的 $4\times4$ 矩阵群有 $576$ 个元，含 $-I$（模 $\pm I$ 是 $288$ 个），保持十二条顶点线与十二条根线；在它之下每一种层只有一类。

| 层 | 个数 | 逐点稳定子的阶（模 $\pm I$） | $\mathcal W$ 下的类 | $576$ 阶群下的类 | 族：维数，个数，每族含几个这种层 | 上表的行 |
| --- | --- | --- | --- | --- | --- | --- |
| 根线 | 12 | 8 | 1 | 1 | 3 维，3 个，各含 4 条 | 在一个根标架上对角 |
| 顶点线 | 12 | 24 | 3 类，各 4 条 | 1 | 1 维，12 个，各含 1 条 | 顶点族 |
| “根—顶点”弧 | 72 | 4 | 3 类，各 24 条 | 1 | 4 维，18 个，各含 4 条 | 通道 |
| “顶点—顶点”弧 | 48 | 6 | 3 类，各 16 条 | 1 | 3 维，16 个，各含 3 条 | 大六边形族 |
| “根—顶点—顶点”三角形 | 144 | 2 | 3 类，各 48 个 | 1 | 6 维，12 个，各含 12 个 | 以一条根线为本征向量的态 |
| “顶点—顶点—顶点”三角形 | 48 | 2 | 1 | 1 | 6 维，12 个，各含 4 个 | 同上 |
| 四面体的内部 | 96 | 1 | 1 | 1 | 9 维，1 个，含全部 96 个 | 全体单叶的态 |

两种三角形取到同一类族：每个六维的族含一面镜子上的十二个“根—顶点—顶点”三角形与四个“顶点—顶点—顶点”三角形。表里的族对每一个 $0\le c\le1$ 不变（「原理」）。层本身不同：对每一条门序列不变的是用锥定义的态的集合（J.5「根的锥」第 1 条，J.5.2「镜子与对称」第 6 条），“最大本征向量落在某一层”的态的集合一般不是不变的（大六边形族里的反例见「族里的态去哪里」）。

**不是什么。** 平谱与一个顶点纯态的混合是一族（顶点族），平谱与一个根线纯态的混合却不是：$\mathcal W$ 里固定顶点线的子群有 $48$ 个元，它的固定子空间就是那个一维的顶点族；固定根线的子群有 $16$ 个元，它的固定子空间是整个三维的根标架族（枚举）。直接看也是如此：$r=(e_1+e_2)/\sqrt2$ 时 $D_\eta(rr^{\!\top})$ 在 $r$ 与 $(e_1-e_2)/\sqrt2$ 上的本征值是 $\tfrac12(1\pm c)$，一拍之后已不是平谱与 $rr^{\!\top}$ 的混合，只是仍在那个根标架上对角。对固定的 $0<c<1$，表里的是全部线性的不变族（下一段）；非线性的不变集另有不是 $\operatorname{Fix}(H)$ 的（下一段第 4 条）。

**线性的不变族只有这些（手工推导与枚举）。** 固定一个保留率 $0<c<1$。设 $\mathcal U$ 是 $4\times4$ 实对称矩阵的一个线性子空间，至少含一个单叶的态，并且在随动坐标里，对每一种当拍的行 $a$，$\Theta\circ E_a$ 都把 $\mathcal U$ 里的态映进 $\mathcal U$。则 $\mathcal U$ 里的态恰是表里 $126$ 个 $\operatorname{Fix}(H)$ 之一；而且 $\mathcal U$ 里每个正定矩阵的正定平方根仍在 $\mathcal U$ 里，所以 $\mathcal U$ 对“逆拍” $Y\mapsto E_a^{-1}\sqrt Y$ 也封闭（作为矩阵，结果不必半正定）。反过来，每个 $\operatorname{Fix}(H)$ 对一切 $0\le c\le1$ 闭合（「原理」第 2 条）。所以对每一个 $0<c<1$，线性的不变族恰是这 $126$ 个，全部由 $\mathcal W$ 的对称给出。

1. 读法。记 $\operatorname{diag}_a$ 为在第 $a$ 行的顶点标架上取对角部分，$\mathcal D_a$ 为方阵第 $a$ 行的三个矩阵张成的空间，即在这个标架上对角、迹为零的对称矩阵。一个单叶的态由它在三个顶点标架里的十二个对角元决定（每个标架四个，和都是迹）。每个线性的不变族都是这样的族：在每个顶点标架里取四个向量的一个分划，族里的态在这个标架上的对角元在每一块上相等；这样的族不变，当且仅当它在平方下闭合（第 2 条）。一个标架的分划有 $15$ 种：平凡的（一块）、三加一（$4$ 种）、二加二（$3$ 种）、二加一加一（$6$ 种）、四个单点。第 $a$ 行标架的三种二加二，恰是按 $P_{a,1},P_{a,2},P_{a,3}$ 的正负把四个向量分成两对；按 $P_{a,k}$ 分的称为按第 $k$ 列的二加二，其中的一对称为按第 $k$ 列的一对。例：第 $a$ 行标架取按第 $k$ 列的二加二、另两个平凡，是只有系数 $\zeta_{a,k}$ 的平面族；一个取三加一、另两个平凡，是顶点族；一个取四个单点、另两个平凡，是顶点标架族。三个标架共 $15^3=3375$ 种取法，给出 $3375$ 个不同的子空间，其中恰有 $126$ 个在平方下闭合，就是表里的 $126$ 个；表的“分划”一列是每一类的取法（枚举），按块长记：4 是平凡的，31 是三加一，$22_k$ 是按第 $k$ 列的二加二，211 是二加一加一，1111 是四个单点；三个标架的次序不计，$k,k',k''$ 是三个不同的列。
2. 方阵里的闭合条件（手工推导）。把 $\mathcal U_a$ 看成第 $a$ 行三个系数的一个子空间。同一列、不同行的两个矩阵交换，乘积是那一列的第三个乘以 $\epsilon_k$；不同行也不同列的两个反交换（「九个矩阵的方阵」第 2 条）。设 $\{a,b,b'\}$ 是三行。对 $a\ne b$，$\sum_k\mathsf v_kP_{a,k}$ 与 $\sum_k\mathsf v'_kP_{b,k}$ 的对称化乘积（两种次序的乘积的平均）是 $\sum_k\epsilon_k\mathsf v_k\mathsf v'_kP_{b',k}$，$b'$ 是第三行：只留下同列的项，落在第三行。同一行里的乘积由分划保证。于是取定三个分划之后，族在平方下闭合，当且仅当对任意两行 $a\ne b$，$\mathsf v\in\mathcal U_a$、$\mathsf v'\in\mathcal U_b$ 推出 $(\epsilon_k\mathsf v_k\mathsf v'_k)_k\in\mathcal U_{b'}$。例：根标架族三行都只有第 $k$ 列，乘积落在第三行的第 $k$ 列；量子比特族三行用的列各不相同，乘积全为零；只在两行取同一列的二加二、第三行平凡时不闭合，因为乘积落在第三行的同一列，那里没有。
3. 三条推论（手工推导，$c$ 同上固定）。(a) 设 $\mathcal S$ 是态的一个非空凸集，三种拍都把它映进 $\mathcal S$，则 $\mathcal S$ 的线性包是 $126$ 个之一，所以不计迹的维数只能是 $0,1,2,3,4,5,6,9$。证明：$\mathcal S$ 的正数倍组成凸锥，对加法封闭、张成线性包；锥里 $Y,Y'$ 的 $(E_aY)^2$、$(E_aY')^2$、$(E_a(Y+Y'))^2$ 都在线性包里，相减得 $(E_aY)(E_aY')+(E_aY')(E_aY)$ 在其中，按双线性推到整个线性包，于是线性包里的态被三种拍映进线性包，套用上面的结论。(b) 三种拍公共的不动态只有平谱。这是 J.5 结论 4 第 3 条的特例：这样的态对每一条门序列都不动，本征值恒定，而那里说本征值若收敛，极限几乎必然是平谱。上面的结论另给一个不用概率的证明：这样的态 $\tau$ 张成的直线是含态的线性不变族，所以含 $I$，$\tau=I/4$。只被第 $a$ 行的拍固定的态很多：在第 $a$ 行的顶点标架上对角、对角元在若干个位置上相等、其余为零的态都是；$c>\tfrac12$ 时还有带相干的，例如只在这个标架的两个向量上、对角元都是 $\tfrac12$、非对角元是 $\pm\sqrt{2c-1}/(2c)$ 的态（非对角元与对角元之比是 $\sqrt{2c-1}/c$；这是 J.3 的闭合帧，两个槽的块）。(c) 记 $\operatorname{Stab}(\tau)$ 为 $\mathcal W$ 里满足 $V\tau V^{\!\top}=\tau$ 的元 $V$ 组成的子群。含一个给定的态 $\tau$ 的最小的线性不变族是 $\operatorname{Fix}(\operatorname{Stab}(\tau))$ 张成的那一个。证明：含 $\tau$ 的线性不变族之交仍是含 $\tau$ 的线性不变族；由上面的结论它是某个 $\operatorname{Fix}(H)$，$\tau\in\operatorname{Fix}(H)$ 当且仅当 $H\subset\operatorname{Stab}(\tau)$，这时 $\operatorname{Fix}(H)\supset\operatorname{Fix}(\operatorname{Stab}(\tau))$，而后者自己含 $\tau$、是线性不变族。
4. 没有说的事。两端都不同。$c=1$（不去相干）时，在任何一个正交标架上对角的态都在平方下闭合，线性的不变族有连续多个。$c=0$ 时 $E_a=\operatorname{diag}_a$，线性的不变族恰是全部 $15^3=3375$ 个分划三元组给出的族，不需要第 2 条的跨行条件，$126$ 个只是其中一部分（手工推导：$\mathcal U$ 里有态 $\tau$ 时，$\Theta(\operatorname{diag}_a\tau)$ 在第 $a$ 行标架上对角，再做第 $b\ne a$ 行的一拍得平谱，所以 $I\in\mathcal U$；对 $Y\in\mathcal U$ 与充分大的 $s$，$Y+sI$ 的正数倍是 $\mathcal U$ 里的态，所以 $(\operatorname{diag}_aY+sI)^2\in\mathcal U$，取三个 $s$ 得 $\operatorname{diag}_aY$ 与 $(\operatorname{diag}_aY)^2$ 都在 $\mathcal U$ 里，再由 (i) 把 $\mathcal U$ 拆成四块、按 (viii) 得到分划；反过来，$\operatorname{diag}_a\tau$ 在 $\mathbb RI\oplus\mathcal U_a$ 里，平方仍在其中）。所以条件 $0<c<1$ 去不掉。非线性的不变集不在这个分类里，而且确实有不是任何 $\operatorname{Fix}(H)$ 的：J.5「根的锥」第 1 条的二十四个集合 $\mathcal A_r^{(k')}$ 与 J.5.2「镜子与对称」第 6 条的九十六个四面体的锥，都是对每一个 $0\le c\le1$、每一拍不变的闭凸集。它们各含一个四面体的锥；平谱与四面体内部一个纯态的混合（纯态的权重在 $0$ 与 $1$ 之间）正定，在那三组取了号的基里非对角元全为正，是内点；有内点，所以它们的线性包是全空间。它们不是全体单叶的态，所以不是任何 $\operatorname{Fix}(H)$。凸的不变集只定出了线性包，集合本身与非凸的不变集都没有分类。

证明。设 $\mathcal U$ 满足所设的条件，记 $\mathcal U_+$ 为 $\mathcal U$ 里的正定矩阵。分九步。

(i) 分解。在第 $a$ 行的标架上取对角部分，是向 $\mathbb RI\oplus\mathcal D_a$ 的正交投影，其余六个矩阵与这个空间正交（J.5「随动坐标里的一拍」的证明）。所以 $4\times4$ 实对称矩阵是 $\mathbb RI\oplus\mathcal D_1\oplus\mathcal D_2\oplus\mathcal D_3$；$\operatorname{diag}_a$ 把 $\mathcal D_b$（$b\ne a$）映到零；$E_a=c\,\mathrm{id}+(1-c)\operatorname{diag}_a$ 在 $\mathbb RI\oplus\mathcal D_a$ 上是恒等，在另两个 $\mathcal D_b$ 上乘以 $c$。三个 $\operatorname{diag}_a$ 合起来给出全部四个分量，这就是第 1 条的“十二个对角元决定态”。

(ii) $\mathcal U$ 里有正定的态。两个顶点标架互相无偏（J.5 结论 4 第 3 条证明的 (d)）：第 $a$ 行标架的每个向量上的投影，在第 $b\ne a$ 行标架的每个向量上的期望都是 $\tfrac14$。对 $\mathcal U$ 里的态 $\tau$，$E_a\tau=c\tau+(1-c)\operatorname{diag}_a\tau\succeq(1-c)\operatorname{diag}_a\tau$，而 $\operatorname{diag}_a\tau$ 是这四个投影以 $\tau$ 的对角元（不为负、和为一）为权的组合，所以 $E_a\tau$ 在第 $b$ 行标架的每个向量上的期望不小于 $\tfrac14(1-c)>0$。期望为正推出 $E_a\tau$ 不把这个向量映到零，于是它的平方在这个向量上的期望也为正：$\tau'=\Theta(E_a\tau)$ 在第 $b$ 行标架上的对角元全为正，$E_b\tau'\succeq(1-c)\operatorname{diag}_b\tau'$ 正定，$\Theta(E_b\tau')$ 也正定，并且在 $\mathcal U$ 里。所以 $\mathcal U_+$ 不空；它是 $\mathcal U$ 里的开凸锥。

(iii) 一拍的平方把 $\mathcal U_+$ 映进自身，像是开集。对 $Y\in\mathcal U_+$，$Y/\operatorname{Tr}Y$ 是 $\mathcal U$ 里的态，所以 $\Theta(E_aY)\in\mathcal U$，$(E_aY)^2$ 是它的正数倍，也在 $\mathcal U$ 里；$E_aY=cY+(1-c)\operatorname{diag}_aY$ 正定，所以 $(E_aY)^2\in\mathcal U_+$。映射 $Y\mapsto(E_aY)^2$ 在 $Y$ 处的微分是 $Y'\mapsto(E_aY)(E_aY')+(E_aY')(E_aY)$，因为映射在 $\mathcal U$ 的开集 $\mathcal U_+$ 上取值于 $\mathcal U$，它把 $\mathcal U$ 映进 $\mathcal U$。$Y'\mapsto(E_aY)Y'+Y'(E_aY)$ 是单射（在 $E_aY$ 的本征基里是把每个元乘以两个本征值之和），$E_a$ 可逆，所以这个微分在 $\mathcal U$ 上是单射，也就是双射；由反函数定理（文献结果，未在本书形式化），$\mathcal U_+$ 的像是 $\mathcal U$ 里的非空开集。

(iv) 平方根在 $E_a\mathcal U$ 里。$E_aY$ 正定，是 $(E_aY)^2$ 的正定平方根，所以在 (iii) 的像上，正定平方根取值于 $E_a\mathcal U$。正定平方根在正定矩阵上实解析：它是正定矩阵上 $Y\mapsto Y^2$ 的反函数，后者的微分 $Y'\mapsto YY'+Y'Y$ 可逆（同 (iii) 的理由），由实解析的反函数定理（文献结果，未在本书形式化）即得。把 $\sqrt Y$ 投影到 $E_a\mathcal U$ 的正交补，得到 $\mathcal U_+$ 上的实解析函数；$\mathcal U_+$ 是凸的，所以连通，这个函数在一个非空开子集上为零，所以处处为零（实解析函数的唯一性定理，文献结果，未在本书形式化）。于是对每个 $Y\in\mathcal U_+$，$\sqrt Y\in E_a\mathcal U$。

(v) 三个 $E_a\mathcal U$ 相同。取定 $Y\in\mathcal U_+$。正定平方根在 $Y$ 处的微分是 $Y'\mapsto\sqrt YY'+Y'\sqrt Y$ 的逆，是单射；由 (iv)，沿 $\mathcal U$ 的方向求导，结果留在 $E_a\mathcal U$ 里。所以这个微分把 $\mathcal U$ 映成 $E_a\mathcal U$ 里一个与 $\mathcal U$ 同维的子空间；$E_a$ 可逆，$E_a\mathcal U$ 也与 $\mathcal U$ 同维，所以像就是 $E_a\mathcal U$。像与 $a$ 无关，所以 $E_1\mathcal U=E_2\mathcal U=E_3\mathcal U$。

(vi) $\mathcal U$ 按四块拆开，$I\in\mathcal U$。设 $\{a,b,b'\}$ 是三行。由 (v)，$E_b^{-1}E_a\mathcal U=\mathcal U$。由 (i)，$E_b^{-1}E_a$ 在 $\mathbb RI\oplus\mathcal D_{b'}$ 上是 $1$，在 $\mathcal D_a$ 上是 $1/c$，在 $\mathcal D_b$ 上是 $c$；$0<c<1$ 时三个值两两不同，向三个本征空间的投影都是这个映射的多项式，所以 $\mathcal U$ 是 $\mathcal U\cap(\mathbb RI\oplus\mathcal D_{b'})$、$\mathcal U_a$、$\mathcal U_b$ 的直和。取 $(a,b,b')=(1,2,3)$ 与 $(1,3,2)$ 各用一次：$\mathcal U\cap(\mathbb RI\oplus\mathcal D_3)$ 里的元按第二种拆法展开，它在 $\mathcal D_1$、$\mathcal D_2$ 上的分量为零，所以它在 $\mathbb RI\oplus\mathcal D_2$ 上的分量就是它的 $\mathbb RI$ 分量，在 $\mathcal D_3$ 上的分量就是它的 $\mathcal D_3$ 分量，两者都在 $\mathcal U$ 里。合起来，$\mathcal U=(\mathcal U\cap\mathbb RI)\oplus\mathcal U_1\oplus\mathcal U_2\oplus\mathcal U_3$。$\mathcal U$ 含迹为一的元，而各个 $\mathcal D_a$ 的元迹为零，所以 $\mathcal U\cap\mathbb RI\ne0$，$I\in\mathcal U$。

(vii) 对平方封闭。由 (vi)，$E_a\mathcal U=\mathcal U$，$E_a$ 是 $\mathcal U$ 到自身的双射。$\mathcal U$ 里使 $E_a^{-1}Y$ 正定的 $Y$ 组成一个含 $I$ 的开集，其上 $Y^2=\bigl(E_a(E_a^{-1}Y)\bigr)^2\in\mathcal U$（(iii)）。$Y^2$ 模 $\mathcal U$ 是 $Y$ 的二次多项式，在开集上为零，所以处处为零：$\mathcal U$ 对平方封闭；由 $YY'+Y'Y=(Y+Y')^2-Y^2-Y'^2$，也对对称化乘积封闭。陈述里的平方根与逆拍由 (iv) 与 $E_a\mathcal U=\mathcal U$ 得到。

(viii) 每个标架里是一个分划。把在第 $a$ 行标架上对角的矩阵看成这个标架的四个向量上的函数，乘法就是逐点相乘。$\mathbb RI\oplus\mathcal U_a=\mathcal U\cap(\mathbb RI\oplus\mathcal D_a)$ 含 $I$、对平方封闭（平方仍在这个标架上对角），对角矩阵又可交换，所以由 (vii) 的恒等式对乘积封闭。称两个向量等价，若这个子空间里每个元在两者上取值相同。对一个等价类与另一个类，取在两者上取值不同的元，减去它在后一个类上的值乘以 $I$，再除以两个值之差；对所有别的类把这些相乘，得到在前一个类上取一、别处取零的元。所以 $\mathbb RI\oplus\mathcal U_a$ 恰是在各等价类上取常数的对角矩阵，等价类就是分划的块。由 (i) 与 (vi)，$Y\in\mathcal U$ 当且仅当对每个 $a$，$\operatorname{diag}_aY$ 在 $\mathbb RI\oplus\mathcal U_a$ 里：这就是第 1 条的读法。

(ix) 哪些取法闭合（枚举）。反过来，任取三个分划，按第 1 条定出的子空间由 $\mathbb RI$ 与各个 $\mathcal D_a$ 里的部分组成，所以对每个 $E_a$ 不变；它由各标架里各块上的投影（块里各向量上的投影之和）张成，同一标架里两块的乘积还在其中，所以它在平方下闭合，当且仅当不同标架里任意两块上的投影的对称化乘积都在其中；这时 $\Theta\circ E_a$ 对每个 $0\le c\le1$ 把其中的态映进其中。用有理数精确地算 $3375$ 种取法：三个顶点标架两两无偏（逐对验算）；$3375$ 个子空间两两不同；恰有 $126$ 个在平方下闭合，含 $I$ 的维数是 $1,2,3,4,5,6,7,10$，个数依次是 $1,21,36,28,18,9,12,1$，即九个系数里的维数 $0$ 到 $6$ 与 $9$，与表的各行相加相符；它们与上面「枚举」里 $\mathcal W$ 的 $192$ 个元的固定子空间取交封闭得到的 $126$ 个（都看成 $I$ 加九个系数的子空间）是同一组；用 $64$ 个门把它们分类，各类的分划就是表里的“分划”一列。由 (vii)、(viii)，$\mathcal U$ 是这 $126$ 个之一，$\mathcal U$ 里的态就是一个 $\operatorname{Fix}(H)$。

## 量子比特族

**一行或一列（手工推导）。** 取 $\mathsf K$ 只有一行（左指标为 $a$）或只有一列（右指标为 $a'$）不为零的态。那三个系数各在方阵的一行上，按所在的行（顶点标架）记作 $\vec n=(n_1,n_2,n_3)$，对应的三个矩阵记作 $A_1,A_2,A_3$。拍数记作 $t$，$\bar t_l(t)$ 是前 $t$ 拍里当拍的行不是第 $l$ 行的拍数。

1. 它是什么。$A_1,A_2,A_3$ 两两反交换、平方为 $I$，所以 $\bigl(\sum_ln_lA_l\bigr)^2=\lvert\vec n\rvert^2I$：态是 $\tfrac14(I+\vec n\cdot A)$，本征值 $\tfrac14(1\pm\lvert\vec n\rvert)$ 各两重，半正定当且仅当 $\lvert\vec n\rvert\le1$。这些态恰是与 $L_a$（或 $R_{a'}$）可交换的态。$L_a^2=-I$，把四个实坐标按 $L_a$ 读成两个复坐标，它们就是一个量子比特的密度矩阵（迹归一后），$\vec n$ 是布洛赫向量。
2. 随动坐标里的一拍。当拍的行是 $l$ 时，记 $D$ 为不缩第 $l$ 个分量、把另两个乘以 $c$ 的对角矩阵，则

   $$
   \vec n\,'=\frac{2\,D\vec n}{1+\lvert D\vec n\rvert^2}.
   $$

   一个量子比特，每拍沿当拍那条轴以外的两个方向退相干，再平方归一。在原来的坐标里，每个门把“行”的族换成“列”的族，反之亦然（$J$ 转置）。
3. 方向。$n_l(t)$ 与 $c^{\bar t_l(t)}\,n_l(0)$ 只差一个三个分量共同的正因子。所以三个分量之比只由行的历史决定，与半径无关。设 $0<c<1$、$\vec n_0\ne0$，几乎必然地：初始不为零的每一个分量都无穷多次占优，而且占优到任意倍数（对每个 $K>1$，它无穷多次大于其余每个分量的 $K$ 倍），所以初始至少有两个分量不为零时，方向 $\vec n/\lvert\vec n\rvert$ 不收敛；方向与最近的一条轴的夹角超过任给的 $\delta>0$ 的拍所占的份额趋于零，所以态到平面族的距离不超过 $\delta$ 的拍所占的份额趋于一。$c=1$ 时方向不变。态本身：$c<2^{-3/2}$ 时几乎必然趋于平谱（J.5 结论 4 第 1 条），$2^{-3/2}<c<1$ 时不是平谱的态的本征值几乎必然不收敛（结论 4 第 3 条）。
4. 半径。$\lvert\vec n\,'\rvert=\chi\bigl(\lvert D\vec n\rvert\bigr)$，而 $c\lvert\vec n\rvert\le\lvert D\vec n\rvert\le\lvert\vec n\rvert$；$\chi$ 在 $[0,1]$ 上递增，所以 $\lvert\vec n\,'\rvert\ge\chi(c\lvert\vec n\rvert)$。$\tfrac12<c\le1$ 时，$z\mapsto\chi(cz)$ 在 $[0,1]$ 上递增，在 $(0,x_*)$ 上大于 $z$，在 $(x_*,1]$ 上小于 $z$。于是对每一条门序列：$\lvert\vec n_0\rvert\ge x_*$ 时一切 $\lvert\vec n_t\rvert\ge x_*$；$\lvert\vec n_0\rvert>0$ 时 $\liminf_t\lvert\vec n_t\rvert\ge x_*$。这与顶点族的 $x_+$（结论 5 第 3 条）平行：那里的门槛是 $c=2\sqrt3-3$，这里是 $c=\tfrac12$。
5. 几乎必然的去向。设 $\lvert\vec n_0\rvert>0$，$0<c<1$。
   - $\tfrac12<c<1$：$\liminf_t\lvert\vec n_t\rvert=x_*$。
   - $0<c\le\tfrac12$：$\liminf_t\lvert\vec n_t\rvert=0$。
   - $2^{-3/2}\le c<1$：$\limsup_t\lvert\vec n_t\rvert=1$。

   所以 $2^{-3/2}\le c\le\tfrac12$ 时半径无穷多次任意接近零，又无穷多次任意接近一。临界的 $c=2^{-3/2}$ 处还有：对每个 $\delta>0$，前 $t$ 拍里 $\lvert\vec n_s\rvert\ge\delta$ 的拍数几乎必然是 $o(t)$，并且 $\tfrac1t\ln\lvert\vec n_t\rvert\to0$。半径几乎全部时间贴近零，却无穷多次回到一附近：它既不趋于零，也不在正的份额里离开零。$c<2^{-3/2}$ 时它几乎必然趋于零（J.5 结论 4 第 1 条）。$c=1$ 时 $\lvert\vec n_t\rvert$ 单调增到一。
6. 族里的闭合帧。同一行 $l$ 一直当拍时，一拍的不动点是：球心（平谱）；那条轴的两极 $\vec n=\pm e_l$（秩二的平谱 $\tfrac12\Pi$，$\Pi$ 是在第 $l$ 行的顶点标架里两个向量上的投影）；$\tfrac12<c<1$ 时，与那条轴垂直的赤道面上半径为 $x_*$ 的整个圆。
7. 半径的长时间分布。设 $\vec n_0\ne0$。
   - 恒等式。$2^{-3/2}\le c<1$ 时，几乎必然 $\tfrac1t\ln\lvert\vec n_t\rvert\to0$，并且 $\tfrac1t\sum_{s<t}\ln\bigl(1+\lvert D_s\vec n_s\rvert^2\bigr)\to\Lambda$，$D_s$ 是第 $s+1$ 拍的 $D$。
   - 底链。$\vec n=xe_l$（$x>0$）在一条轴上时就是平面族（下一节）：一拍是 $x'=\chi(dx)$，当拍是第 $l$ 行（这条轴自己的行）时 $d=1$，否则 $d=c$。把（当拍的行，$x$）看成马尔可夫链，称为底链。$2^{-3/2}<c<1$ 时，它在 $\{1,2,3\}\times(0,1]$ 上恰有一个平稳分布 $\pi_c$；从任意 $x_0>0$ 出发，几乎必然经验分布收敛到 $\pi_c$，$x_t$ 的分布也弱收敛到 $\pi_c$；平稳时 $\mathbb E_{\pi_c}\ln(1+d_+^2x^2)=\Lambda$，$d_+$ 是下一拍的 $d$。$c\le2^{-3/2}$ 时 $(0,1]$ 上没有平稳分布。记 $\bar\pi_c$ 为 $\pi_c$ 的 $x$ 边缘。
   - 族里的平稳分布。$2^{-3/2}<c<1$ 时，（当拍的行，$\vec n$）在 $\vec n\ne0$ 上的平稳分布恰是六个遍历分布的凸组合：六条半轴 $\{\pm xe_l:x>0\}$ 上各放一份底链的 $\pi_c$。所以平稳分布不唯一，但六个的半径边缘都是 $\bar\pi_c$；从任意 $\vec n_0\ne0$ 出发，几乎必然 $\lvert\vec n_t\rvert$ 的经验分布收敛到 $\bar\pi_c$。方向一般不收敛（第 3 条）：初始方向至少有两个分量不为零时，态几乎必然无穷多次换轴；各半轴所占的时间份额几乎必然不收敛，（当拍的行，$\vec n$）的经验分布不收敛到这六个之一，也不收敛到它们某个固定的凸组合。收敛的只是半径；初态在一条轴上时，经验分布才收敛到那条半轴上的 $\pi_c$。
   - 支集。记 $c_0\approx0.5437$ 为 $c^3+c^2+c=1$ 的实根；$c\le c_0$ 当且仅当 $x_*\le c$。$c_0<c<1$ 时，$\operatorname{supp}\bar\pi_c$ 是 $\chi(c\,\cdot)$ 与 $\chi$ 在 $[x_*,1]$ 上的吸引子，是康托集，第一层的缺口是 $\bigl(\chi(c),\chi(x_*)\bigr)$（$c=0.6$ 时约为 $(0.882,0.958)$）；$\tfrac12<c\le c_0$ 时支集是 $[x_*,1]$；$2^{-3/2}<c\le\tfrac12$ 时支集是 $[0,1]$。
   - 三端的尾。一端为一，对每个 $2^{-3/2}<c<1$：$z\ge1$ 时 $\bar\pi_c\bigl(\ln\tfrac1{1-x}>z\bigr)$ 夹在 $C_1/z$ 与 $C_2/z$ 之间，即 $1-x<\varepsilon$ 的概率与 $1/\ln\tfrac1\varepsilon$ 同阶。一端为 $x_*$，$\tfrac12<c<1$：$\bar\pi_c(x-x_*<\varepsilon)$ 与 $\varepsilon^{\mathfrak q_*(c)}$ 同阶，$\mathfrak q_*(c)=\ln\tfrac43/\ln\tfrac c{1-c}$。一端为零，$2^{-3/2}<c<\tfrac12$：$\ln\bar\pi_c(x<\varepsilon)/\ln\varepsilon\to\mathfrak q_0(c)$，$\mathfrak q_0(c)$ 是 $2^{-\vartheta}(2c)^{-\vartheta}-2\cdot2^{-\vartheta}-3(2c)^{-\vartheta}+4=0$ 唯一的正根，即使 $\bigl(\begin{smallmatrix}\frac12\,2^{-\vartheta}&\frac12\,(2c)^{-\vartheta}\\ \frac14\,2^{-\vartheta}&\frac34\,(2c)^{-\vartheta}\end{smallmatrix}\bigr)$（两行两列依次是“当拍是自己的行”与“不是”）的较大本征值等于一的 $\vartheta>0$，也就是零附近 $\ln x$ 那条可加游动的矩函数的负零点的绝对值；$c\downarrow2^{-3/2}$ 时它趋于零，$c\uparrow\tfrac12$ 时它与 $\ln\tfrac43/\ln\tfrac1{2c}$ 之比趋于一。$c=\tfrac12$ 时对每个 $\vartheta>0$，$\bar\pi_c(x<\varepsilon)=O(\varepsilon^\vartheta)$。

证明。第 1 条：$A_l$ 是同一个 $L_a$ 乘以不同的 $R$，两两反交换；$L_a$ 与 $L_aR_{a'}$ 交换，与 $L_bR_{b'}$（$b\ne a$）反交换，所以与 $L_a$ 可交换的对称矩阵恰由 $I$ 与这一行张成（维数直接算出是四）。与 $L_a$ 交换的实对称矩阵，读成复矩阵就是厄米矩阵，每个本征值在实的意义下出现两次。第 2 条：方阵的每一行在 $\mathsf K$ 的这一行里恰占一格，所以 $E_l$ 恰不缩第 $l$ 个分量；秩一的 $\mathsf K$ 的二阶子式全为零，$\operatorname{cof}\mathsf K=0$，由上一节第 2 条即得。门：$\operatorname{rot}(u)$ 是带符号置换，把一行送到一行，$J$ 转置。第 3 条：每拍各分量乘以 $1$ 或 $c$，再乘以共同的正因子 $2/(1+\lvert D\vec n\rvert^2)$。所以 $\lvert n_l/n_m\rvert$ 是常数乘以 $c^{-(\bar t_m-\bar t_l)}$。从行的链第一次回到第 1 行起，按每次回到第 1 行切段（强马氏性）：各段独立同分布，段长有几何的尾；每段里 $(\bar t_2-\bar t_1,\bar t_3-\bar t_1)$ 的增量均值为零（平稳时每一行当拍的期望次数相同），取 $(1,1)$、$(0,1)$、$(1,0)$ 的概率都为正（只含第 1 行、第 1 行接第 2 行、第 1 行接第 3 行的段），所以协方差矩阵非退化。恰有两个分量不为零时，两者的 $\bar t_m-\bar t_l$ 是均值为零、不恒为零的一维游动，由 J.5 结论 5 证明末所引的振荡（文献结果），上、下极限是 $\pm\infty$。三个都不为零时，取一个固定的 $\varepsilon>0$，使闭锥 $\{\bar t_m-\bar t_l\ge\varepsilon\lvert(\bar t_2-\bar t_1,\bar t_3-\bar t_1)\rvert,\ m\ne l\}$ 有内点；第 $n$ 段末这个二维游动落在锥里且长度不小于 $\sqrt n$ 的概率趋于一个正数 $g$。这用 $\mathbb R^d$ 上的中心极限定理（文献结果，未在本书形式化；R. Durrett，*Probability: Theory and Examples*，第 5 版，讲中心极限定理的一章）：独立同分布、均值为零、二阶矩有限的随机向量，前 $n$ 个之和除以 $\sqrt n$ 依分布收敛到以它们的协方差矩阵为协方差的正态分布。这里各段的增量独立同分布、均值为零，每个分量的绝对值不超过段长，段长有几何的尾，所以二阶矩有限；协方差矩阵非退化，正态分布给锥里长度不小于一的那一块正的质量，那一块的边界质量为零，$g$ 就是这个质量。所以这件事无穷多次发生的概率不小于 $g$（反向的法图引理）。它是各段增量的序列的事件，不因交换有限个段而改变，所以由 Hewitt–Savage 零一律（文献结果，未在本书形式化；同一教材）概率是一：独立同分布的随机变量序列上，对有限个下标的置换不变的事件，概率只能是零或一；这里的随机变量就是各段的增量。在这些段末 $\bar t_m-\bar t_l\ge\varepsilon\sqrt n$。份额：同第 7 条「族里的平稳分布」一段的证明，那里的局部极限估计与 Borel-Cantelli 引理说明，最大的两个分量之比不超过任给常数的拍所占的份额几乎必然趋于零；那段论证不用 $c$ 的范围。第 4 条：$\chi(cz)>z$ 当且仅当 $c^2z^2<2c-1$；由单调性，从 $z_0=\lvert\vec n_0\rvert$ 出发的 $z_{t+1}=\chi(cz_t)$ 满足 $\lvert\vec n_t\rvert\ge z_t$，而 $z_t$ 单调地趋于 $x_*$。

第 5 条用两段固定的行序列。设某拍的态 $\vec n$，$l^\star$ 是 $\lvert n_l\rvert$ 最大的那个 $l$。

(i) 先让第 $l^\star$ 行连续当拍 $M$ 拍。由第 3 条，这之后 $\lvert n_l/n_{l^\star}\rvert\le c^M$（$l\ne l^\star$）。再让另一行 $l\ne l^\star$ 连续当拍 $k$ 拍：第 $l$ 个分量相对于第 $l^\star$ 个每拍乘以 $1/c$，另一个分量相对于它不变，所以这 $k$ 拍里 $n_l^2/\lvert\vec n\rvert^2\le c^{2(M-k)}$，$\lvert D\vec n\rvert/\lvert\vec n\rvert$ 在 $c$ 与 $c+c^{M-k}$ 之间。于是这 $k$ 拍里半径夹在 $z\mapsto\chi(cz)$ 与 $z\mapsto\chi\bigl((c+c^{M-k})z\bigr)$ 的迭代之间（$M$ 足够大使 $c+c^{M-k}\le1$ 时，两者在 $[0,1]$ 上都递增）。

(ii) $\tfrac12<c<1$。由第 4 条，从某个确定的拍起 $\lvert\vec n_t\rvert\ge x_*/2$。给定 $\delta>0$，取 $k$ 使 $z\mapsto\chi(cz)$ 的 $k$ 次迭代把 $[x_*/2,1]$ 送进 $[x_*-\delta/2,x_*+\delta/2]$（两端单调地趋于 $x_*$），再取 $M$ 使 $\chi\bigl((c+c^{M-k})\,\cdot\bigr)$ 的不动点不超过 $x_*+\delta/4$、其 $k$ 次迭代把 $1$ 送到 $x_*+\delta$ 以下。在 (i) 的序列之后半径在 $[x_*-\delta,x_*+\delta]$ 里。给定此前的历史，接下来恰好走这条行序列的条件概率不小于 $\tfrac1{16}2^{-(M+k-2)}$，与历史无关；由莱维零一律（J.5 已引用的文献结果），几乎必然无穷多次如此。所以 $\liminf\le x_*$，再用第 4 条。

(iii) $0<c\le\tfrac12$。这时 $\chi(cz)<z$ 在 $(0,1]$ 上成立，$\chi(cz)$ 的 $k$ 次迭代把 $1$ 送到零附近；同样取 $M$，(i) 的序列之后半径不超过任给的 $\delta$，不需要半径的下界。

(iv) $2^{-3/2}<c<1$，先证半径不会最终一直很小。对每个分量，$\ln\lvert n_l(t)\rvert=\ln\lvert n_l(t_0)\rvert+(t-t_0)\ln2+\bigl(\bar t_l(t)-\bar t_l(t_0)\bigr)\ln c-\sum_{t_0\le s<t}\ln\bigl(1+\lvert D\vec n_s\rvert^2\bigr)$；某个 $n_l(0)\ne0$，由第 3 条 $n_l(t_0)\ne0$。若从 $t_0$ 起一直 $\lvert\vec n_t\rvert<\delta$，最后一项不超过 $(t-t_0)\delta^2$；由有限马尔可夫链的强大数律，$\bar t_l(t)/t\to\tfrac23$，所以 $\tfrac1t\ln\lvert n_l(t)\rvert$ 的下极限不小于 $\Lambda-\delta^2$。取 $\delta^2<\Lambda$，它为正，与 $\lvert n_l\rvert\le1$ 矛盾。对 $t_0$ 取可数并：几乎必然 $\lvert\vec n_t\rvert\ge\delta$ 无穷多次。在这样的一拍之后让第 $l^\star$ 行连续当拍 $M$ 拍：那时 $\lvert D\vec n\rvert/\lvert\vec n\rvert\ge n_{l^\star}/\lvert\vec n\rvert$，第 $j$ 拍之后不小于 $(1+2c^{2j})^{-1/2}$，起初至少 $1/\sqrt3$；半径不小于从 $\delta$ 出发、第 $j$ 拍用 $z\mapsto\chi\bigl((1+2c^{2j})^{-1/2}z\bigr)$ 的迭代，后者趋于一（系数趋于一，$\chi\bigl((1-\varepsilon)\,\cdot\bigr)$ 的正不动点 $\sqrt{1-2\varepsilon}/(1-\varepsilon)$ 随 $\varepsilon\to0$ 趋于一）。所以 $M$ 足够大时半径超过 $1-\delta'$，条件概率至少 $\tfrac14 2^{-(M-1)}$；在 $\lvert\vec n_t\rvert\ge\delta$ 的每一拍用莱维零一律（用法同 J.5 结论 5 的证明），得 $\limsup=1$。

(v) $c=2^{-3/2}$，即 $\Lambda=0$。记 $g_s=\ln\bigl(1+\lvert D_s\vec n_s\rvert^2\bigr)\le\lvert\vec n_s\rvert^2$。由第 2 条，标量因子与 $D$ 可交换，从任一拍 $t_0$ 起精确地有 $\ln\lvert\vec n_t\rvert=\mathcal Z_t-\sum_{t_0\le s<t}g_s$，其中线性化的对数半径 $\mathcal Z_t=\tfrac12\ln\sum_le^{2Z_l(t)}$，$Z_l(t)=\ln\lvert n_l(t_0)\rvert+(t-t_0)\ln2+\bigl(\bar t_l(t)-\bar t_l(t_0)\bigr)\ln c$。每个 $Z_l$ 每拍加 $\ln2$ 或 $\ln2c=-\tfrac12\ln2$，平稳时均值为零。行的链每拍以 $\tfrac14$ 的概率留在原行、以 $\tfrac34$ 的概率独立地均匀重抽一行（这与“留下 $\tfrac12$、换到另两行各 $\tfrac14$”相同），所以 $Z_l$ 加上最近一拍步长的 $\tfrac13$ 倍是步长有界的鞅。由此得格林函数界：$Z_l$ 首次达到 $h$ 之前落在 $[h-i,h-i+1)$ 里的期望拍数不超过 $C(1+i)$，$C$ 与起点和起始的行无关（每次落进这个区间后，先用一段固定的行序列上升一个常数，再对这个鞅用停时定理，以不小于 $1/\bigl(C(1+i)\bigr)$ 的概率在回到区间之前越过 $h$）。取 $h=\ln\delta+1$，记 $t_h$、$t_{h,l}$ 为 $\mathcal Z_t$、$Z_l$ 首次达到 $h$ 的拍：零漂移的非退化游动上下振荡，$t_h<\infty$ 几乎必然，且 $\mathcal Z\ge Z_l$ 给出 $t_h\le t_{h,l}$。在 $[t_0,t_h)$ 上 $\lvert\vec n_s\rvert^2\le e^{2\mathcal Z_s}=\sum_le^{2Z_l(s)}$，所以给定此前的历史，

$$
\mathbb E\sum_{t_0\le s<t_h}g_s\ \le\ \sum_l\mathbb E\sum_{t_0\le s<t_{h,l}}e^{2Z_l(s)}\ \le\ 3C\sum_{i\ge1}(1+i)\,e^{2(h-i+1)}\ =\ C'\delta^2 .
$$

取 $\delta$ 使 $C'\delta^2\le\tfrac12$：以不小于 $\tfrac12$ 的条件概率 $\sum_{t_0\le s<t_h}g_s\le1$，这时 $\ln\lvert\vec n_{t_h}\rvert\ge h-1=\ln\delta$。所以对 $m\le t_0$，“第 $m$ 拍之后某拍 $\lvert\vec n\rvert\ge\delta$”的条件概率不小于 $\tfrac12$；令 $t_0\to\infty$，由莱维零一律它几乎必然发生，即 $\lvert\vec n_t\rvert\ge\delta$ 无穷多次，再照 (iv) 的后半得 $\limsup=1$。份额：取 $t_0=0$，设 $s\le t$ 是最后一个 $\lvert\vec n_s\rvert\ge\delta$ 的拍，则 $\sum_{u<s}g_u\le\mathcal Z_s-\ln\delta\le\max_{u\le t}\mathcal Z_u-\ln\delta$，右边由强大数律是 $o(t)$，而每个 $\lvert\vec n_u\rvert\ge\delta$ 的拍给左边至少贡献 $\ln(1+c^2\delta^2)$。$\tfrac1t\ln\lvert\vec n_t\rvert\to0$ 见第 7 条的证明。

第 6 条：不动点满足 $n_l\bigl(1-2/(1+\lvert D\vec n\rvert^2)\bigr)=0$ 与 $n_{l'}\bigl(1-2c/(1+\lvert D\vec n\rvert^2)\bigr)=0$（$l'\ne l$）；$c<1$ 时两个括号不能同时为零，于是 $\vec n=0$，或 $n_l^2=1$ 而其余为零，或 $n_l=0$ 而 $c^2\lvert\vec n\rvert^2=2c-1$。

第 7 条。恒等式：取 $t_0=0$，$\ln\lvert\vec n_t\rvert=\mathcal Z_t-\sum_{s<t}g_s$，$\mathcal Z_t/t\to\Lambda$（强大数律）。$c>2^{-3/2}$ 时取 $\delta^2<\Lambda$，$c=2^{-3/2}$ 时任取 $\delta>0$；由第 5 条 $\lvert\vec n_s\rvert\ge\delta$ 无穷多次。设 $s\le t$ 是其中最后一个，此后每拍 $g\le\delta^2$，而一拍至多把半径缩小到原来的 $c$ 倍，所以对任给的 $\varepsilon>0$，$t$ 大时 $\ln\lvert\vec n_t\rvert\ge\ln(c\delta)-C+(\Lambda-\delta^2)(t-s-1)-\varepsilon t\ge\ln(c\delta)-C-(\delta^2+\varepsilon)t$。于是 $\tfrac1t\ln\lvert\vec n_t\rvert\to0$，再由分解得恒等式。

底链。存在：链在紧集 $\{1,2,3\}\times[0,1]$ 上是费勒的，经验分布的极限点都是平稳分布（Krylov-Bogoliubov 定理，文献结果）；由恒等式，每个极限点下 $\mathbb E\ln(1+d_+^2x^2)=\Lambda>0$，所以它在 $x>0$ 上有质量，而 $\{x=0\}$ 与 $\{x>0\}$ 都不变，它在 $x>0$ 上的部分归一之后就是平稳分布。唯一：$\ln\chi(dx)$ 作为 $\ln x$ 的函数，导数是 $(1-y^2)/(1+y^2)$（$y=dx$），在 $(0,1]$ 上随 $x$ 递减；用同一列行推进 $x_0<x_0'$，$0\le\ln x_t'-\ln x_t\le(\ln x_0'-\ln x_0)\prod_{s\le t}\frac{1-y_s^2}{1+y_s^2}$（$y_s$ 取较小的那条），由恒等式 $\sum_sy_s^2=\infty$，所以差趋于零。两个平稳分布按相同的行耦合，各自的分布不随时间变而差趋于零，所以相同；唯一的平稳分布是遍历的，与平稳的副本耦合，由伯克霍夫遍历定理（文献结果）得任意出发点的经验收敛、分布的弱收敛与 $\mathbb E_{\pi_c}\ln(1+d_+^2x^2)=\Lambda$。$c\le2^{-3/2}$ 时，若 $(0,1]$ 上有平稳分布，这个期望为正，与时间平均为零矛盾（$c=2^{-3/2}$ 时由恒等式，$c<2^{-3/2}$ 时由 $x_t\to0$）。

族里的平稳分布。三个分量都不为零的集合，以及恰一个分量为零的三个集合，都不变；在其上，两个非零分量之比的对数是 $(\bar t_m-\bar t_l)\ln c$ 加常数，按重抽行的拍切开就是独立同分布的块之和，由局部极限定理（文献结果），$\bar t_m(t)-\bar t_l(t)$ 落在任一长为 $2\Delta$ 的区间里的概率不超过 $C(1+\Delta)/\sqrt t$。平稳时比值的分布不随时间变，与它弥散到无穷矛盾，所以平稳分布只落在轴上，每条半轴上就是底链。经验收敛：同一估计沿 $t=2^j$ 用 Borel-Cantelli 引理，说明最大的两个分量之比不超过 $e^\Delta$ 的拍所占份额趋于零；其余拍里方向离当时最大分量的轴不超过 $e^{-\Delta}$，$\bigl\lvert\lvert D\vec n\rvert^2/\lvert\vec n\rvert^2-d^2\bigr\rvert\le2e^{-2\Delta}$，下一拍“是不是那条轴自己的行”的条件概率与底链相同。所以（当拍是否那条轴自己的行，$\lvert\vec n_t\rvert$）的经验分布的极限点都对底链不变，由恒等式在 $x=0$ 上没有质量，只能是 $\pi_c$ 的相应边缘。份额不收敛：由泛函中心极限定理（文献结果），各半轴的时间份额依分布收敛到非退化的极限；份额的上、下极限不随有限拍改变（改变有限拍的行只使各 $\bar t_l$ 差一个有界量，只影响近乎打平的拍，由上面的估计其份额趋于零），所以由零一律几乎必然是常数，二者不能相等。

支集。$\operatorname{supp}\bar\pi_c$ 闭，在 $\chi(c\,\cdot)$ 与 $\chi$ 下映进自身（行的转移概率全正），所以补集里每个缺口在两个映射下的原像仍在补集里。$c_0<c<1$：$[x_*,1]$ 的两个像 $[x_*,\chi(c)]$ 与 $[\chi(x_*),1]$ 不相交，两个映射在 $[x_*,1]$ 上的导数分别不超过 $(1-c)/c$ 与 $\chi'(x_*)<1$（$x_*^2$ 随 $c$ 增大，$c=c_0$ 时约为 $0.296>\sqrt5-2$），所以支集是这个压缩迭代函数系的吸引子，是康托集。其余两种情形用 $\ln x$ 坐标里的长度：两个映射在那里的导数 $(1-y^2)/(1+y^2)\le1$，缺口的原像的对数长度不小于缺口的。设有缺口，记 $\ell^*$ 为缺口对数长度的上确界（有限：$c\le\tfrac12$ 时 $\chi(c\,\cdot)$ 从一出发的迭代都在支集里，相邻两点之比有界；$c>\tfrac12$ 时缺口离开零），取对数长度大于 $\lambda_\sharp\ell^*$ 的缺口 $\mathcal I$，$\lambda_\sharp<1$ 见下。$\chi(c)$ 在支集里，$\mathcal I$ 不跨过它。若 $\mathcal I$ 在 $\chi(c)$ 之上，它在 $\chi$ 的像里（$c>\tfrac12$ 时因为 $\chi(x_*)\le\chi(c)$），原像在 $(c,1)$ 里，那里的对数导数不超过 $(1-c^2)/(1+c^2)$。若在其下：$\tfrac12<c\le c_0$ 时取一次 $\chi(c\,\cdot)$ 的原像，它在 $(x_*,1)$ 里，对数导数不超过 $(1-c)/c$；$c\le\tfrac12$ 时反复取 $\chi(c\,\cdot)$ 的原像（位置每次严格增大，又不能停在正的不动点上，所以有限次后越到 $\chi(c)$ 之上），最后一次的原像在 $(\chi(c),1)$ 里，对数导数不超过 $\bigl(1-c^2\chi(c)^2\bigr)/\bigl(1+c^2\chi(c)^2\bigr)$。取 $\lambda_\sharp$ 为这几个数的最大者，就得到对数长度大于 $\ell^*$ 的缺口，矛盾。

尾。一端为一：$1-\chi(x)=(1-x)^2/(1+x^2)$，所以自己的行当拍时 $\mathfrak w=\ln\frac1{1-x}$ 变成 $[2\mathfrak w,2\mathfrak w+\ln2]$ 里的数，别的行当拍之后 $\mathfrak w\le\ln\frac1{1-\chi(c)}$；平稳时“自己的行已连续当拍至少 $k$ 拍”的概率是 $\tfrac13\,2^{-(k-1)}$，连拍的长度与连拍开始之前的状态独立，对某个 $a\in(0,1)$，连拍开始时 $x\ge a$ 的概率为正（$\bar\pi_c([a,1])>0$），两边夹出 $1/z$。一端为 $x_*$：$\chi(c\,\cdot)$ 在 $x_*$ 的导数是 $(1-c)/c$，别的行的连拍开始时 $x\ge\chi(x_*)$，由吸引不动点处的 Koenigs 线性化（文献结果），$x-x_*$ 与 $\bigl((1-c)/c\bigr)^k$ 同阶，$k$ 是别的行已连续当拍的拍数，平稳时这个拍数不小于 $k$ 的概率是 $\tfrac23(\tfrac34)^{k-1}$。一端为零：$-\ln x$ 每拍的增量不小于 $-\ln(2d)$，所以平稳时 $-\ln x$ 不小于倒向的线性可加游动的上确界，下界由马尔可夫调制游动的 Cramér-Lundberg 型下界（文献结果）；上界取 $0<\vartheta<\mathfrak q_0(c)$，$\mathsf e$ 是上面矩阵的正本征向量（本征值小于一），则 $x^{-\vartheta}\mathsf e$ 一拍的条件期望不超过它的 $(1+x^2)^\vartheta$ 倍乘以那个本征值，$x$ 小时这个漂移条件给出它在 $\pi_c$ 下可积。$c=\tfrac12$ 时对每个 $\vartheta>0$ 这个本征值都小于一。

**与丢掉标签的两槽映射、与 J.3 的闭合帧。** 赤道上的半径走的映射 $z\mapsto\chi(cz)=2cz/(1+c^2z^2)$，与 J.5 结论 2 第 2 条两叶等权时的 $x\mapsto2cx/(1+c^2x^2)$ 是同一个，不动点都是 $x_*$。但两者不是同一件事：那里是丢掉标签之后两叶上的平均态，这里是保留标签时叶内一个族的动力学，而且只在同一行一直当拍时才只走这个映射。赤道上的圆指认如下（手工推导）。同一行 $l$ 一直当拍时，在第 $l$ 行的顶点标架里一拍就是四个槽上 J.3 的一拍 $T_\eta$（J.5 结论 4 的证明 (ii)），所以第 6 条的不动点就是 J.3 的闭合帧。在这个标架里，赤道上的态是 $\tfrac14\bigl(I+x_*(\cos\phi\,A_{l'}+\sin\phi\,A_{l''})\bigr)$，对角元全是 $\tfrac14$，本征值 $\tfrac14(1\pm x_*)$ 各两重：这是 J.3「秩二的块：闭合的等边多边形」里 $m=4$、$\lambda_+$ 二重的块（菱形块），那里的二次式给出 $\lambda_+=\tfrac14\bigl(1+\sqrt{1-\eta^2/c^2}\bigr)=\tfrac14(1+x_*)$。$A_{l'}$、$A_{l''}$ 在这个标架里是两种不同的配对（例：$a=i$、$l$ 为轴标架时是 $X\otimes I$ 与 $W\otimes W$，配对 $\{13\},\{24\}$ 与 $\{14\},\{23\}$），所以一般的 $\phi$ 给出连通四个槽的一块；只有 $\phi$ 是 $\tfrac\pi2$ 的整数倍的四个点上，它分成两个带相干的两槽帧的等权直和，这就是 J.3 所说的“菱形压扁成两条重合的边”。反过来，在一个顶点标架里，对角元全是 $\tfrac14$ 的秩二块 $\tfrac14\bigl(I+x_*Y\bigr)$（$Y$ 对称、$Y^2=I$、对角元为零）恰是这六个量子比特族的赤道圆：$Y$ 是另两行的六个矩阵的组合，$Y^2=I$ 要求每一行至多用一个、两行用的又不在同一列，即恰是一对反交换的矩阵。六个圆首尾相接成一圈：共用一格的两个圆在那一格的正负两点相交，每个圆恰与另两个相交，交点合起来就是那十二个两槽帧的直和，所以六个圆合起来连通。所以这一圈连续的闭合帧 J.3 已经列出；本页只是指出它在量子比特族里，是赤道。

## 平面族的八个横向

**设定（手工推导）。** 平面族是 $\mathsf K$ 只有一个元 $x$ 的态，记那一格为 $(a,a')$，它所在的方阵的行为 $p$。$\mathcal W$ 里与 $L_aR_{a'}$ 反交换的那几个矩阵（例如九个矩阵里与它在方阵上不同行也不同列的四个）的共轭把 $x$ 变号，而保持平面族，所以下面设 $x>0$。一拍是 $x'=\chi(y)$，$y=d_px$：当拍的行是 $p$ 时 $d_p=1$，否则 $d_p=c$。其余八格与 $(a,a')$ 各恰共一条线：四格与它同在 $\mathsf K$ 的一行或一列（两个量子比特族），两格与它同在方阵的第 $p$ 行（顶点标架族），两格与它同在方阵的一列（根标架族）。设 $2^{-3/2}<c<1$。$\tfrac12<c<1$ 时，由上一节第 4 条（平面族在量子比特族里），对每一条门序列 $\liminf_tx_t\ge x_*$，于是 $\liminf_ty_t\ge cx_*=\sqrt{2c-1}$。又 $[x_*,1]$ 不变，第 $p$ 行当拍时 $x\ge cx_*$ 的态一拍进入其中（$\chi(cx_*)=x_*$），所以几乎必然从某拍起 $x_t\ge x_*$、$y_t\ge\sqrt{2c-1}$。$2^{-3/2}<c\le\tfrac12$ 时没有这样的下界：由上一节第 5、7 条，$x_t$ 的下极限是零、上极限是一。两种情形下几乎必然 $\tfrac1t\ln x_t\to0$，$\tfrac1t\sum_{s\le t}\ln(1+y_s^2)\to\Lambda$（上一节第 7 条的恒等式），而底链（当拍的行，$x$）有唯一的平稳分布 $\pi_c$。

1. 同行或同列的四个。一格 $e$ 上的扰动 $t$ 拍之后的累计乘子恰是 $(x_t/x_0)\,c^{\bar t_e(t)-\bar t_x(t)}$，$\bar t_e$、$\bar t_x$ 分别是前 $t$ 拍里 $e$ 所在、$(a,a')$ 所在的方阵的行不当拍的拍数。几乎必然 $\tfrac1t$ 乘以它的对数趋于零：这四个方向是中性的。
2. 同一个顶点标架上的两个。两格的系数异号的方向，累计乘子恰是 $(x_t/x_0)\prod_{s\le t}(1+y_s)$；同号的方向恰是 $(x_t/x_0)\prod_{s\le t}(1-y_s)$。$\tfrac12<c<1$ 时前者对每一条门序列按不低于 $\ln\bigl(1+\sqrt{2c-1}\bigr)$ 的速率增长（$\tfrac1t\ln$ 的下极限）；它的增长率 $\lambda_{\mathrm V}=\lim_t\tfrac1t\sum_{s\le t}\ln(1+y_s)$ 几乎必然存在、与出发点无关，等于 $\mathbb E_{\pi_c}\ln(1+y)$，并且 $\Lambda\le\lambda_{\mathrm V}\le\ln\bigl(1+\sqrt{2c^{2/3}-1}\bigr)$；$\tfrac12<c<1$ 时还有 $\lambda_{\mathrm V}\ge\tfrac23\ln\bigl(1+\sqrt{2c-1}\bigr)+\tfrac13\ln2$，这个几乎必然的界大于逐条门序列的界。同号的方向几乎必然比任何指数都快地收缩：$\tfrac1t\sum_{s\le t}\ln(1-y_s)\to-\infty$。异号的方向就是朝那个标架里的顶点族倾斜的方向：顶点族的 $\mathsf K=-p\operatorname{rot}(q)$ 在一个偶置换图样上三个元之积为负。
3. 同一个根标架上的两个。按两格的系数，一拍的线性化是

   $$
   \frac2{1+y^2}\begin{pmatrix}1&y\\ y&1\end{pmatrix}\begin{pmatrix}d'&0\\ 0&d''\end{pmatrix},
   $$

   $d',d''$ 是两格所在的方阵的行的 $d$，与顶点族横向的那一对同型。这一对里增长的是两格的系数同号的方向。平面族在通道 $\mathcal C_{p,k,s}$ 里（$k$ 是 $(a,a')$ 所在的列，$s$ 取使通道的 $w$ 是第 2 条异号方向的那个符号），这一对就是通道的 $(\alpha,\beta)$，第 2 条异号的方向就是通道的 $w$。由「从顶点到根的通道」第 3 条（对切向量同样成立），沿 $\alpha$ 的累计乘子恰是沿 $w$ 的乘以 $\prod_sf_s$，$f_s$ 里的 $\beta/\alpha$ 取切向量的值。这一对的较大奇异值的增长率 $\lambda_{\mathrm R}$ 几乎必然存在、与出发点无关，并且 $\lambda_{\mathrm V}\le\lambda_{\mathrm R}\le\lambda_{\mathrm V}-\tfrac13\ln c$，所以 $\lambda_{\mathrm R}\ge\Lambda>0$；$\lambda_{\mathrm R}-\lambda_{\mathrm V}$ 就是 $\ln f$ 沿底轨道的时间平均。较小的奇异值几乎必然比任何指数都快地收缩。
4. 沿族的方向。乘子是 $d_p\chi'(y)$，$\chi'(y)=2(1-y^2)/(1+y^2)^2\le4(1-y)$，所以它也几乎必然比任何指数都快地收缩。

所以对每个 $2^{-3/2}<c<1$，平面族有两个失稳的方向（朝顶点族一个、朝根标架一个，增长率 $\Lambda\le\lambda_{\mathrm V}\le\lambda_{\mathrm R}$），四个中性的，三个收缩得比任何指数都快的；$2^{-3/2}<c\le\tfrac12$ 时底点在 $[0,1]$ 上游荡，$c<\tfrac12$ 时 $\bar\pi_c$ 在零附近的尾在对数意义下是指数为 $\mathfrak q_0(c)$ 的幂，$c=\tfrac12$ 时比 $\varepsilon$ 的任何正幂都小。$c=2^{-3/2}$ 时 $\tfrac1t\ln x_t\to0$，四个中性方向仍为零，$\lambda_{\mathrm V}=0$（第 2 条的上下界不用平稳分布，此处都是零）。$c<2^{-3/2}$ 时 $x_t\to0$，$y_t$ 几何地趋于零，各对的矩阵乘积收敛，八个横向相对于平面族的指数都是零，九个指数都等于 $\Lambda<0$，与 J.5 结论 3 一致：平面族不再与其余方向区分。

证明。在 $\mathsf K=y\,e_{aa'}$（去相干之后）处把 $\widehat\Theta$ 线性化：分母 $1+\lVert\mathsf K\rVert^2$ 对横向的一阶变化为零；余子式矩阵的一阶部分是 $(\operatorname{cof})_{cc'}=\epsilon_{cab}\epsilon_{c'a'b'}\,y\,\dot{\mathsf K}_{bb'}$（$\dot{\mathsf K}$ 是横向的扰动，$\{a,b,c\}$、$\{a',b',c'\}$ 各取遍三个指标），只在与 $(a,a')$ 在 $\mathsf K$ 里不同行也不同列的四格之间，把 $(b,b')$ 与 $(c,c')$ 配成一对：这一对与 $(a,a')$ 同在一个置换图样上。所以一对的矩阵是 $\tfrac2{1+y^2}\bigl(\begin{smallmatrix}1&\sigma y\\ \sigma y&1\end{smallmatrix}\bigr)\operatorname{diag}(d',d'')$，$\sigma=-\epsilon_{abc}\epsilon_{a'b'c'}$：偶置换图样上 $\sigma=-1$，奇置换图样上 $\sigma=+1$。同行同列的四格没有余子式的一阶项，每拍乘以 $2d_e/(1+y^2)$。平面族自己每拍乘以 $x'/x=2d_p/(1+y^2)$，相除即得各式。第 1 条：$\tfrac1t\ln x_t\to0$（设定），又几乎必然 $\bar t_e(t)/t$、$\bar t_x(t)/t\to\tfrac23$。第 2 条：偶置换图样上三格的 $d$ 相同，矩阵在 $(1,\mp1)$ 上对角，本征值相对于平面族的因子是 $1\pm y$；$\tfrac12<c<1$ 时对每一条门序列 $\liminf_tx_t\ge x_*>0$、$\liminf_ty_t\ge\sqrt{2c-1}$（设定），给出逐条门序列的下界；增长率见下一段。收缩：第 $p$ 行连续当拍时 $x\mapsto\chi(x)$，而 $1-\chi(x)=(1-x)^2/(1+x^2)\le(1-x)^2$，所以从 $x\ge x_*$ 起连续当拍的第 $j+1$ 拍有 $\ln(1-y)\le2^{j}\ln(1-x_*)$。对任给的 $N$，把每一拍的 $2^{j}$ 换成 $2^{\min(j,N)}$，它是最近 $N+1$ 拍的行的函数，由有限马尔可夫链的强大数律，平均值趋于平稳时的期望；平稳时“第 $p$ 行已连续当拍 $j$ 拍再加一拍”的概率是 $\tfrac16\,2^{-j}$，所以期望不小于 $\tfrac16(N+1)$。于是 $\tfrac1t\sum\ln(1-y_s)$ 的上极限不超过 $\tfrac16(N+1)\ln(1-x_*)$，$N$ 任意。$2^{-3/2}<c\le\tfrac12$ 时把 $x_*$ 换成任一 $a\in(0,1)$，把那件事换成“$x\ge a$ 之后第 $p$ 行连续当拍 $j$ 拍再加一拍”：它是底链最近 $N+2$ 拍的函数，由底链的遍历性平均值仍收敛，平稳概率不小于 $\tfrac14\bar\pi_c([a,1])\,2^{-j}>0$，结论相同。第 3 条：在 $v_\pm=(1,\pm1)$ 下，当拍是第 $p$ 行时这一对乘以 $c\operatorname{diag}(1+y,1-y)$，否则乘以 $\tfrac1c\operatorname{diag}(1+y,1-y)\,K$，$K$ 同「顶点族的横向」（都已除以平面族的因子），这就是通道里 $(\alpha,\beta)$ 的一拍。较小的奇异值不超过行列式绝对值的平方根；行列式每拍是 $c^2(1-y^2)$ 或 $(1-y^2)/c$，其对数的时间平均里 $c$ 的部分为零，所以由第 2 条的论证，它比任何指数都快地收缩。第 4 条：$1+y\le2$，$(1+y^2)^2\ge1$。

增长率。设 $2^{-3/2}<c<1$。各方向的累计乘子都含平面族的因子 $x_t/x_0$，而 $\tfrac1t\ln x_t\to0$。$\lambda_{\mathrm V}$：$\ln(1+y)$ 是底链（连同下一拍的行）的有界连续函数，由上一节第 7 条的同步耦合与伯克霍夫遍历定理，时间平均几乎必然收敛到 $\mathbb E_{\pi_c}\ln(1+y)$，与出发点无关。$\lambda_{\mathrm R}$：除去平面族的因子后，这一对每拍乘以非负矩阵 $\mathsf B=\tfrac1{d_p}\bigl(\begin{smallmatrix}1&y\\ y&1\end{smallmatrix}\bigr)\operatorname{diag}(d',d'')$；从平稳的出发点，由 Furstenberg-Kesten 定理（Kingman 次可加遍历定理，文献结果），$\tfrac1t\ln\lVert\mathsf B_t\cdots\mathsf B_1\rVert$ 几乎必然收敛到常数；换出发点时，同步的两条底轨道 $y_s'/y_s\to1$，两列矩阵逐元之比在 $(1+\varepsilon_s)^{\pm1}$ 之间，$\varepsilon_s\to0$，乘积逐元之比在 $\prod_s(1+\varepsilon_s)^{\pm1}$ 之间，增长率相同。界：$y\in[0,1]$ 时 $\ln(1+y)\ge\ln(1+y^2)$，由恒等式得 $\lambda_{\mathrm V}\ge\Lambda$；$\theta\mapsto\ln\bigl(1+\sqrt{e^\theta-1}\bigr)$ 是凹的，用于 $\theta_s=\ln(1+y_s^2)$ 的有限平均得上界；$c>\tfrac12$ 时 $\theta_s$ 最终落在 $[\ln2c,\ln2]$ 上，凹函数不低于两端的弦，逐拍成立，平均得下界。对正向量 $v$，由算术—几何平均，

$$
\frac{(\mathsf Bv)_1(\mathsf Bv)_2}{v_1v_2}=\frac{d'd''(1+y^2)+y\bigl(d'^2v_1/v_2+d''^2v_2/v_1\bigr)}{d_p^2}\ \ge\ \frac{d'd''(1+y)^2}{d_p^2},
$$

所以 $\sqrt{v_1v_2}$ 每拍至少乘以 $(1+y)\sqrt{d'd''}/d_p$；$\tfrac12\ln(d'd'')-\ln d_p$ 在第 $p$ 行当拍时是 $\ln c$，否则是 $-\tfrac12\ln c$，时间平均为零，得 $\lambda_{\mathrm R}\ge\lambda_{\mathrm V}$。上界：$(\mathsf Bv)_1+(\mathsf Bv)_2=(1+y)(d'v_1+d''v_2)/d_p\le(1+y)\max(d',d'')(v_1+v_2)/d_p$，$\max(d',d'')/d_p$ 在第 $p$ 行当拍时是 $c$，否则是 $1/c$。第 2 条的上下界只用到恒等式，$c=2^{-3/2}$ 时同样成立。

## 族里的态去哪里

上面的表只回答哪些族闭合。下面逐类说族里的态长时间去哪里，最后一张表汇总。都在随动坐标里说，族在那里不动；“到一个族的距离”指九个系数到这个族的欧氏距离，在原来的坐标里换成门把这个族搬到的那个族。除标明者外都是手工推导；对每一条门序列成立的与几乎必然成立的分别写明。平面族与量子比特族见上两节，顶点族见 J.5 结论 5。

**顶点标架族（手工推导）。** 设态在第 $b$ 行的顶点标架上对角，本征值按大小记为 $\lambda_0\ge\lambda_1\ge\lambda_2\ge\lambda_3$。由 J.5「六个标架上的本征值」的等价写法，当拍是第 $b$ 行时记 $\tilde\lambda_i=\lambda_i$，否则 $\tilde\lambda_i=c\lambda_i+\tfrac14(1-c)$；一拍是 $\lambda_i'=\tilde\lambda_i^2/\sum_j\tilde\lambda_j^2$，并且 $\sum_i\tilde\lambda_i=1$。在一个顶点标架上对角、有两个本征值相等的二维族是它的子族，下面各条对它照样成立：相等的两个本征值永远相等。

1. 次序与比值。对每一个 $0<c\le1$ 与每一条门序列，本征值的大小次序永远保持，严格的不等号也保持；所以单重的最大本征值的本征向量在随动坐标里不动。对 $i\ne j$ 与 $\lambda_k\ne\lambda_l$，每一拍恰有

   $$
   \frac{\lambda_i'-\lambda_j'}{\lambda_k'-\lambda_l'}=\frac{\tilde\lambda_i+\tilde\lambda_j}{\tilde\lambda_k+\tilde\lambda_l}\cdot\frac{\lambda_i-\lambda_j}{\lambda_k-\lambda_l}.
   $$

2. 二分。设 $\lambda_0>\lambda_1$，记 $q$ 为 $\lambda_0$ 的本征向量，$\mathfrak g=(\lambda_1-\lambda_3)/(\lambda_0-\lambda_3)$。对每一个 $0<c\le1$ 与每一条门序列，或者 $\mathfrak g\to0$，或者态趋于平谱；两种情形都有 $\lambda_1-\lambda_3\to0$，即态到 $q$ 的顶点族（含 $p=0$ 的平谱）的距离趋于零。两支都会出现：$c<2\sqrt3-3$、当拍一直不是第 $b$ 行时，态趋于平谱（J.5 结论 4 第 1 条证明的 (ii)：$p=(4\lambda_0-1)/3$ 每拍不超过 $\Phi_4(p)$）。几乎必然地：$c<2^{-3/2}$ 时态趋于平谱（J.5 结论 4 第 1 条）；$2^{-3/2}<c\le1$ 时态不趋于平谱（结论 4 第 2 条），所以 $\mathfrak g\to0$，态靠近 $q$ 的顶点族而不靠近平谱。$c\ge2\sqrt3-3$ 且第 4 条的 $\mathfrak p_0\ge x_+$ 时，对每一条门序列都是 $\mathfrak g\to0$。
3. 重根。$\lambda_0=\lambda_1>\lambda_2$ 时两者永远相等，并且 $\lambda_2-\lambda_3\to0$：态到平面族（$\lambda_0,\lambda_1$ 的两个本征向量配成一对的那一个，含平谱）的距离趋于零。$\lambda_0=\lambda_1=\lambda_2>\lambda_3$ 时态永远是 $\tfrac14(1-p)I+p\,q'q'^{\!\top}$，$q'$ 是 $\lambda_3$ 的本征向量，$-\tfrac13\le p<0$，一拍是 $p'=\Psi(d_bp)$：这是过顶点族的那条直线上 $p<0$ 的一段，本页与 J.5 的“顶点族”只取 $0\le p\le1$。四个都相等时是平谱。
4. 速率。记 $\mathfrak r=\lambda_1/\lambda_0$，$\mathfrak p=(1-\mathfrak r)/(1+3\mathfrak r)$，即顶点族里有同一个比值的态的极化。用同一条门序列从 $p_0=\mathfrak p_0$ 起迭代顶点族的 $p'=\Psi(d_bp)$，则对每一个 $0<c\le1$、每一条门序列与每一个 $n$，$\mathfrak p_n\ge p_n$，并且

   $$
   \mathfrak g_n\ \le\ \mathfrak g_0\exp\Bigl(-\sum_{j<n}d_{b,j}\,p_j\Bigr),
   $$

   $d_{b,j}$ 是从第 $j$ 拍的态走一拍时的 $d_b$。所以 $c\ge2\sqrt3-3$、$\mathfrak p_0\ge x_+$ 时，对每一条门序列 $\mathfrak g_n\le\mathfrak g_0e^{-cx_+n}$；$c\ge2\sqrt3-3$、$\lambda_0>\lambda_1$ 时，几乎必然 $\limsup_n\tfrac1n\ln\mathfrak g_n\le-\tfrac13(1+2c)\,x_+$。

证明。第 1 条：$\tilde\lambda_i=A\lambda_i+B$，$A\in\{1,c\}$ 为正，$B=\tfrac14(1-A)$，$\tilde\lambda_i\ge0$，平方在非负数上严格递增；$\lambda_i'-\lambda_j'$ 与 $(\tilde\lambda_i-\tilde\lambda_j)(\tilde\lambda_i+\tilde\lambda_j)=A(\lambda_i-\lambda_j)(\tilde\lambda_i+\tilde\lambda_j)$ 只差一个共同的正因子，相除即得。第 2 条：由第 1 条，$\mathfrak g'=\mathfrak g\,(\tilde\lambda_1+\tilde\lambda_3)/(\tilde\lambda_0+\tilde\lambda_3)=\mathfrak g\bigl(1-(\tilde\lambda_0-\tilde\lambda_1)/(\tilde\lambda_0+\tilde\lambda_3)\bigr)$，而 $\tilde\lambda_0+\tilde\lambda_3\le1$，所以 $\mathfrak g'\le\mathfrak g\bigl(1-A(\lambda_0-\lambda_1)\bigr)\le\mathfrak g\,e^{-A(\lambda_0-\lambda_1)}$；又 $(\lambda_0-\lambda_1)/(\lambda_0-\lambda_3)$ 每拍乘以 $(\tilde\lambda_0+\tilde\lambda_1)/(\tilde\lambda_0+\tilde\lambda_3)\ge1$，不小于它的初值。若 $\sum_jA_j(\lambda_0-\lambda_1)_j=\infty$，则 $\mathfrak g\to0$，$\lambda_1-\lambda_3=\mathfrak g(\lambda_0-\lambda_3)\le\mathfrak g\to0$；否则，因为 $A_j\ge c$，$\lambda_0-\lambda_1\to0$，$\lambda_0-\lambda_3$ 不超过它除以那个初值，也趋于零，态趋于平谱。第 3 条：相等的本征值的 $\tilde\lambda$ 相等；对 $(\lambda_2-\lambda_3)/(\lambda_0-\lambda_3)$ 照第 2 条做。三重时以 $q'$ 作标号 $0$，三个模都是 $\lambda_3-\lambda_0=p$，一拍同「顶点族：只剩一个极化」。第 4 条：$\lambda_1,\lambda_2,\lambda_3\le\mathfrak r\lambda_0$、和为 $1-\lambda_0$，所以 $\lambda_0\ge1/(1+3\mathfrak r)$，$\lambda_0-\lambda_1=\lambda_0(1-\mathfrak r)\ge\mathfrak p$。$\tilde\lambda_1/\tilde\lambda_0=(A\mathfrak r+B/\lambda_0)/(A+B/\lambda_0)$ 对 $B/\lambda_0$ 递增，所以 $\mathfrak r'\le h(\mathfrak r)^2$，$h(\mathfrak r)=\bigl((A+3B)\mathfrak r+B\bigr)/\bigl(3B\mathfrak r+A+B\bigr)$，顶点族上取等号。$h$ 是分式线性的，行列式 $(A+3B)(A+B)-3B^2=A(A+4B)=A>0$，在 $[0,1]$ 上递增；归纳得 $\mathfrak r_n$ 不超过顶点族上同一条门序列给出的比值，即 $\mathfrak p_n\ge p_n$，代入第 2 条的不等式。最后两句：$c<1$ 时结论 5 第 3 条给出 $p_n\ge x_+$（$p_0\ge x_+$ 时对每一条门序列）或从某一拍起如此（几乎必然）；$c=1$ 时 $p_n$ 单调增到一（结论 5 各条之后的一段），而 $x_+=1$，所以 $\tfrac1n\sum_{j<n}d_{b,j}p_j\to1=x_+$；$d_b=1$ 的拍所占的份额几乎必然趋于 $\tfrac13$。

第 2 条把「顶点族的横向」第 5 条里标架内两个方向的线性化收缩推广到整个顶点标架族，不要求 $c\ge0.6$，也不只在顶点族旁；标架外的六个横向仍只有那里的线性化。

**大六边形族（手工推导，另有枚举与浮点）。** 取一个大六边形所在的平面 $\mathsf P$，它上面的三条顶点线分属三个顶点标架，记第 $a$ 行的那一条为 $q_a$（同 J.5.2「每一层的不变族」的棱族）。例：$\mathsf P$ 由 $e_1$ 与 $(e_2+e_3+e_4)/\sqrt3$ 张成，$q_1=e_1$，$q_2=\tfrac12(1,1,1,1)$，$q_3=\tfrac12(-1,1,1,1)$，在 $\mathsf P$ 里从 $q_1$ 量起依次在 $0^\circ$、$60^\circ$、$120^\circ$。下面都用这个例子，其余十五个由门搬来。

1. 坐标。族里的态是 $\tau=\tfrac14(1-\lambda_\Sigma)I+\sum_a\lambda_aq_aq_a^{\!\top}$，$\lambda_\Sigma=\lambda_1+\lambda_2+\lambda_3$；三个 $\lambda_a$ 就是上表 $\mathsf K=-(\lambda_1I+\lambda_2P+\lambda_3P^2)$ 里的系数，第 $a$ 行的三个系数都是 $\pm\lambda_a$。记 $\mathsf z=\lambda_1+\lambda_2e^{2\pi\mathrm i/3}+\lambda_3e^{4\pi\mathrm i/3}$。本征值是 $\mathsf P^\perp$ 上二重的 $\tfrac14(1-\lambda_\Sigma)$ 与 $\mathsf P$ 上的 $\tfrac14(1+\lambda_\Sigma)\pm\tfrac12\lvert\mathsf z\rvert$，后者较大的那个的本征向量在 $\mathsf P$ 里从 $q_1$ 量起的角是 $\tfrac12\arg\mathsf z$。半正定当且仅当 $\lambda_\Sigma\le1$、$\lvert\mathsf z\rvert\le\tfrac12(1+\lambda_\Sigma)$；纯态是 $\lambda_\Sigma=\lvert\mathsf z\rvert=1$。
2. 一拍。当拍是第 $a$ 行时，记 $\mu_b=d_b\lambda_b$，$\{b,b',b''\}$ 为三行，则

   $$
   \lambda_b'=\frac{2\bigl(\mu_b+\mu_b^2-\mu_{b'}\mu_{b''}\bigr)}{1+3\lvert\mu\rvert^2}.
   $$

   等价地，记 $\tilde\lambda_\Sigma=c\lambda_\Sigma+(1-c)\lambda_a$，$\tilde{\mathsf z}=c\mathsf z+(1-c)\lambda_ae^{2\pi\mathrm i(a-1)/3}$，归一因子 $\mathcal N=1+\tilde\lambda_\Sigma^2+2\lvert\tilde{\mathsf z}\rvert^2$（它等于 $1+3\lvert\mu\rvert^2$），则

   $$
   \lambda_\Sigma'=\frac{2\bigl(\tilde\lambda_\Sigma+\lvert\tilde{\mathsf z}\rvert^2\bigr)}{\mathcal N},\qquad \mathsf z'=\frac{2(1+\tilde\lambda_\Sigma)\,\tilde{\mathsf z}}{\mathcal N}.
   $$

   去相干把 $\mathsf z$ 沿当拍那一行的顶点的方向 $e^{2\pi\mathrm i(a-1)/3}$ 拉（$\lambda_a<0$ 时背向），平方不转 $\mathsf z$。这与 J.5.2 棱族的一拍是同一件事，只换了坐标。
3. 四个卦限（手工推导与枚举）。对每条根线 $r$，族与锥 $\mathcal A_r$ 之交是一个闭的符号卦限（与正性区域之交，下同）：第 $a$ 行三个系数的绝对值都是 $\lvert\lambda_a\rvert$，所以 $\mathcal A_r^{(k')}$ 的条件 $\upsilon_a\ge\lvert\zeta_{a,k'}\rvert$ 只是给 $\lambda_a$ 定号（允许为零）。十二条根线给出四个卦限，每个来自三条根线，三个根标架各一条（枚举）：$\bar{\mathcal O}_{12}=\{\lambda_1,\lambda_2\ge0\ge\lambda_3\}$ 来自 $(e_1+e_j)/\sqrt2$（$j=2,3,4$），$\bar{\mathcal O}_{23}$、$\bar{\mathcal O}_{13}$ 同样（两个下标的系数不为负，第三个不为正），$\bar{\mathcal O}_-=\{\lambda_1,\lambda_2,\lambda_3\le0\}$ 来自 $\mathsf P^\perp$ 里的三条根线 $(e_i-e_j)/\sqrt2$（$2\le i<j\le4$）；其余四个卦限的内部不在任何锥里。去掉横线的 $\mathcal O_{ab}$、$\mathcal O_-$ 是相应的开卦限（不等号全取严格）。$\bar{\mathcal O}_{12}$ 里的纯态恰是“顶点—顶点”弧 $q_1q_2$（J.5「根的锥」第 9 条的棱），$\mathcal O_{12}$ 里的是去掉两端的开弧。
4. 不变。闭卦限对每一个 $0\le c\le1$、每一条门序列不变，这是 J.5「根的锥」第 1 条在本族上的特例。开卦限也不变：对每一个 $0<c\le1$ 与每一种当拍的行，一拍把 $\mathcal O_{12}$ 映进 $\mathcal O_{12}$，把 $\mathcal O_-$ 映进 $\mathcal O_-$（$\mathcal O_{23}$、$\mathcal O_{13}$ 同样）。在 $\mathcal O_{12}$ 里 $\lambda_\Sigma+\lvert\mathsf z\rvert\ge\tfrac32(\lambda_1+\lambda_2)>0$，所以最大本征值 $\tfrac14(1+\lambda_\Sigma)+\tfrac12\lvert\mathsf z\rvert$ 单重、严格大于 $\mathsf P^\perp$ 上的值，它的本征向量的角 $\tfrac12\arg\mathsf z$ 严格在 $0$ 与 $\tfrac\pi3$ 之间。在 $\mathcal O_-$ 里 $\lvert\mathsf z\rvert<-\lambda_\Sigma$，最大本征值是 $\mathsf P^\perp$ 上二重的 $\tfrac14(1-\lambda_\Sigma)$。所以对每一条门序列：从 $\mathcal O_{12}$ 出发，最大本征值永远单重，本征向量永远在开弧 $q_1q_2$ 上，到不了 $q_1$、$q_2$，也到不了 $q_3$；从 $\mathcal O_-$ 出发，最大本征值的本征空间永远是 $\mathsf P^\perp$。
5. 不变的是卦限，不是弧。最大本征向量在开弧上的态不必在这样的卦限里，一拍之后它的最大本征向量可以离开弧。例（浮点）：$(\lambda_1,\lambda_2,\lambda_3)=(0.0926119,\ -0.11868265,\ -0.19078604)$ 的本征值约为 $0.068,\ 0.304,\ 0.304,\ 0.323$，最大的单重，本征向量在开弧 $q_1q_2$ 上、离 $q_1$ 约 $7.08^\circ$；$c=0.62509$、当拍是第 2 行时，一拍之后本征值约为 $0.0496,\ 0.3145,\ 0.3179,\ 0.3179$，最大的是 $\mathsf P^\perp$ 上二重的那个。这与 [J.5.2](appendix-j-s05-s02-klein64-slow-diffusion.md#sec-klein64-mixed-initial-states) 所说一般的混合态的最大本征向量一拍之内可以越过镜面一致。
6. 族里的顶点族。顶点族 $q_1$（$\lambda_1=p$，$\lambda_2=\lambda_3=0$）在族里的两个横向是 $(\lambda_2,\lambda_3)$。由第 2 条，记 $y=d_1p$，到一阶它们每拍乘以

   $$
   \frac2{1+3y^2}\begin{pmatrix}d_2&-y\,d_3\\ -y\,d_2&d_3\end{pmatrix},
   $$

   就是「顶点族的横向」里 $\sigma_k=-1$ 的一列的那一对的矩阵。那里第 1 至 4 条与其后一段的论证不用 $\sigma_k$ 的符号，所以 $0.6\le c<1$、$p_0>0$ 时，几乎必然这个二维线性化的最大增长率不低于 $\delta_->0$；$p_0\ge x_+$ 时从 $v_+$ 出发的增长率在 $[\delta_-,\delta_+]$ 里。顶点族在大六边形族里线性化失稳；增长的方向 $v_+=(1,-1)$ 是沿大圆朝 $q_2$ 或 $q_3$ 倾斜（进入 $\mathcal O_{12}$ 或 $\mathcal O_{13}$）。这只是切向量的增长率，不是扰动之后的轨道离开顶点族的邻域。
7. 长时间。$c<2^{-3/2}$ 时族里的态几乎必然趋于平谱（J.5 结论 4 第 1 条）；$2^{-3/2}<c<1$ 时不是平谱的态的本征值几乎必然不收敛（结论 4 第 3 条）。态是否几乎必然进入四个开卦限之一，只有浮点检验（「数值」）。

证明。第 1 条：$q_aq_a^{\!\top}$ 的 $\mathsf K$ 是 $-\operatorname{rot}(q_a)$（「同一个方阵的另一种排法」第 4 条），$q_1,q_2,q_3$ 给出 $-I,-P,-P^2$，都是带符号置换，分别在方阵的第 1、2、3 行。在 $\mathsf P$ 里取 $q_1$ 与它的正交单位向量作基，角为 $\phi$ 的单位向量上的投影是 $\tfrac12\bigl(I+\cos2\phi\,Z+\sin2\phi\,X\bigr)$（$Z,X$ 同 J.5「九个矩阵的方阵」），$q_a$ 的角是 $\tfrac\pi3(a-1)$，所以 $\sum_a\lambda_aq_aq_a^{\!\top}$ 在 $\mathsf P$ 上是 $\tfrac12\bigl(\lambda_\Sigma I+\operatorname{Re}\mathsf z\,Z+\operatorname{Im}\mathsf z\,X\bigr)$，在 $\mathsf P^\perp$ 上为零，即得本征值与本征向量。第 2 条：去相干把第 $b$ 行的系数乘以 $d_b$；$\mathsf K=-(\mu_1I+\mu_2P+\mu_3P^2)$ 的余子式矩阵是 $(\mu_1^2-\mu_2\mu_3)I+(\mu_2^2-\mu_1\mu_3)P+(\mu_3^2-\mu_1\mu_2)P^2$（$P^{\!\top}=P^2$，直接乘出），$\lVert\mathsf K\rVert^2=3\lvert\mu\rvert^2$，代入「同一个方阵的另一种排法」第 2 条。对 $\lambda_b'$ 求和、乘以 $e^{2\pi\mathrm i(b-1)/3}$ 求和，用 $\tilde\lambda_\Sigma=\sum_b\mu_b$、$\tilde{\mathsf z}=\sum_b\mu_be^{2\pi\mathrm i(b-1)/3}$、$\lvert\tilde{\mathsf z}\rvert^2=\sum_b\mu_b^2-\sum_{b<b'}\mu_b\mu_{b'}$，得等价的形式。第 3 条：$\mathcal A_r^{(k')}$ 与 $\upsilon_a$ 的定义见 J.5「根的锥」；每条根线给哪个卦限由枚举得到，也可以在卦限里的纯态上直接验算：$\mathsf P$ 里角为 $\phi$ 的纯态有 $\lambda_a=\tfrac13\bigl(1+2\cos(2\phi-\tfrac{2\pi}3(a-1))\bigr)$，$0<\phi<\tfrac\pi3$ 时 $\lambda_1,\lambda_2>0>\lambda_3$。第 4 条：态的系数的绝对值不超过一，所以 $\lvert\mu_b\rvert\le1$，$\mu_b(1+\mu_b)$ 在 $\mu_b<0$ 时不为正。在 $\mathcal O_{12}$ 里，$\lambda_1'$ 的分子中 $\mu_1>0$、$\mu_1^2\ge0$、$-\mu_2\mu_3>0$，$\lambda_2'$ 同样，$\lambda_3'$ 的分子中 $\mu_3+\mu_3^2\le0$、$-\mu_1\mu_2<0$。在 $\mathcal O_-$ 里每个分子都是 $\mu_b(1+\mu_b)\le0$ 加上 $-\mu_{b'}\mu_{b''}<0$。界：$\lambda_3<0$ 时 $\mathsf z=\lambda_1+\lambda_2e^{2\pi\mathrm i/3}+\lvert\lambda_3\rvert e^{\mathrm i\pi/3}$，三个系数都为正，所以 $\arg\mathsf z\in(0,\tfrac{2\pi}3)$；投影到 $e^{\mathrm i\pi/3}$ 上，$\lvert\mathsf z\rvert\ge\tfrac12(\lambda_1+\lambda_2)+\lvert\lambda_3\rvert$，加上 $\lambda_\Sigma=\lambda_1+\lambda_2-\lvert\lambda_3\rvert$ 即得。在 $\mathcal O_-$ 里 $\lvert\mathsf z\rvert^2=\lambda_\Sigma^2-3(\lambda_1\lambda_2+\lambda_2\lambda_3+\lambda_1\lambda_3)<\lambda_\Sigma^2$。第 6 条：在 $(p,0,0)$ 处把第 2 条的式子线性化，$\lambda_1'=\Psi(y)$，横向的一阶部分就是所写的矩阵。

解释，不是定理。纯态处的一拍：取 $\lambda_\Sigma=\lvert\mathsf z\rvert=1$、$\psi=\arg\mathsf z$、当拍是第 1 行，第 2 条给出 $\arg\mathsf z'=\arg\bigl(ce^{\mathrm i\psi}+\tfrac13(1-c)(1+2\cos\psi)\bigr)$。它固定三个顶点的方向 $\psi=0,\pm\tfrac{2\pi}3$，在当拍那一行自己的顶点的导数是 $c$，在另两个是 $\tfrac{1+c}{2c}$；三行等概率时，一个顶点处的平均对数导数是 $\tfrac13\ln c+\tfrac23\ln\tfrac{1+c}{2c}=\tfrac23\ln\tfrac{1+c}{2\sqrt c}>0$，正是「顶点族的横向」第 4 条的主项。$c<1$ 时纯态一拍之后已不纯，所以这只是 $\eta\to0$ 时的领头图像：顶点把态推开，态在弧上游走。

**通道与五维的族（手工推导）。** 通道的去向是 J.5「从顶点到根的通道」第 8 条：$c>c_2$ 时，区域 $\mathcal R$ 里 $w_0\ne0$、$\alpha_0\ne0$ 的态几乎必然按指数靠近第 $k$ 列的根标架族（到它的距离趋于零；$c<1$ 时态本身不收敛，结论 4 第 3 条）。五维的族是与 $P_{a,k}$ 可交换的态，系数只在第 $a$ 行与第 $k$ 列，含两个通道 $\mathcal C_{a,k,\pm}$。记 $\{k,k',k''\}$ 为三列、$\{a,b,\bar b\}$ 为三行，

$$
\xi=\zeta_{a,k},\qquad w_\pm=\tfrac12\bigl(\zeta_{a,k''}\pm\zeta_{a,k'}\bigr),\qquad \alpha=\tfrac12\bigl(\zeta_{b,k}+\epsilon_k\zeta_{\bar b,k}\bigr),\qquad \beta=\tfrac12\bigl(\zeta_{b,k}-\epsilon_k\zeta_{\bar b,k}\bigr).
$$

$w_-=0$ 是通道 $\mathcal C_{a,k,+}$，这里的 $\xi,w_+,\alpha,\beta$ 就是那里的 $\xi,w,\alpha,\beta$；$w_+=0$ 是 $\mathcal C_{a,k,-}$，那里的 $\xi,w,\alpha,\beta$ 是这里的 $-\xi,w_-,\beta,\alpha$。

1. 一拍与本征值。记 $y=d_a\xi$，$\tilde w_\pm=d_aw_\pm$，$(\tilde\alpha,\tilde\beta)$ 同通道第 2 条，$\mathcal N=1+y^2+2\tilde w_+^2+2\tilde w_-^2+2(\tilde\alpha^2+\tilde\beta^2)$。则 $\alpha',\beta'$ 同通道第 2 条（分母换成这里的 $\mathcal N$），并且

   $$
   \xi'=\frac{2\bigl(y+\tilde w_+^2-\tilde w_-^2+\tilde\alpha^2-\tilde\beta^2\bigr)}{\mathcal N},\qquad w_\pm'=\frac{2(1\pm y)\,\tilde w_\pm}{\mathcal N}.
   $$

   态在 $P_{a,k}$ 的两个本征平面上分块，本征值是 $\tfrac14\bigl(1+\xi\pm2\sqrt{w_+^2+\alpha^2}\bigr)$ 与 $\tfrac14\bigl(1-\xi\pm2\sqrt{w_-^2+\beta^2}\bigr)$。
2. 比值。$w_+\ne0$ 时每一拍恰有 $w_-'/w_+'=\varkappa(y)\,w_-/w_+$，不要求任何量小。
3. 锥里的二分。设 $r$ 是第 $k$ 列的一条根线，$P_{a,k}r=r$（$\iota_a=1$）。在五维的族与 $\mathcal A_r$ 之交上 $\xi\ge\lvert w_+\rvert+\lvert w_-\rvert$。所以对每一个 $0<c\le1$ 与每一条门序列，从这个交里 $w_+\ne0$ 的态出发，$w_-\to0$：态到通道 $\mathcal C_{a,k,+}$ 的距离趋于零。$P_{a,k}r=-r$ 时把 $w_+$ 与 $w_-$ 对调，到 $\mathcal C_{a,k,-}$ 的距离趋于零。
4. 区域 $\mathcal R$。取 $c>c_2$ 与 $\xi_0$ 同通道第 8 条，记 $\varrho=2\sqrt{w_+^2+\alpha^2}/(1+\xi)$（前一块的极化）。五维的族里的区域 $\{\xi\ge\xi_0,\ \varrho\ge x_*,\ \lvert\beta\rvert\le\varsigma_*\lvert\alpha\rvert\}$ 对每一种当拍的行不变。从其中 $w_+\ne0$、$\alpha\ne0$ 的态出发，对每一条门序列 $\lvert w_-/w_+\rvert$ 每拍所乘的因子不超过 $\varkappa(c\xi_0)<1$，而 $w_+$ 几乎必然按指数趋于零（同通道），所以几乎必然 $w_\pm\to0$ 按指数：态靠近第 $k$ 列的根标架族，到它的距离趋于零。

证明。第 1 条：代入「随动坐标里的一拍」的式子，同通道第 2 条的证明；通道第 1 条的分块照样成立，后一块里 $w_-$、$\beta$ 的地位同前一块里的 $w_+$、$\alpha$。第 2 条：两式相除，$\tilde w_-/\tilde w_+=w_-/w_+$。第 3 条：$\upsilon_a=\iota_a\zeta_{a,k}=\xi$，$\mathcal A_r$ 在第 $a$ 行的条件是 $\xi\ge\lvert\zeta_{a,k'}\rvert=\lvert w_+-w_-\rvert$ 与 $\xi\ge\lvert\zeta_{a,k''}\rvert=\lvert w_++w_-\rvert$，合起来就是 $\xi\ge\lvert w_+\rvert+\lvert w_-\rvert$；族与锥都不变，所以这个交不变。$\ln\varkappa(y)\le-2y\le-2c\xi$，所以 $\lvert w_-/w_+\rvert_n\le\lvert w_-/w_+\rvert_0\exp\bigl(-2c\sum_{j<n}\xi_j\bigr)$。若 $\sum_j\xi_j=\infty$，比值趋于零，又 $\lvert w_+\rvert\le1$；否则 $\xi_j\to0$，而 $\lvert w_-\rvert\le\xi_j$。两种情形都有 $w_-\to0$。第 4 条：通道第 8 条的证明照样适用。$\varrho'$ 只含 $w_+$、$\alpha$，$\varrho'\ge\chi(c\varrho)$ 不变；后一块半正定给出 $4(\tilde w_-^2+\tilde\beta^2)\le(1-y)^2$，而 $\xi'$ 是 $4(\tilde w_-^2+\tilde\beta^2)$ 的递减函数，所以那里的下界 $\xi'\ge\Xi(y,\xi)$ 照样成立；$\beta/\alpha$ 与 $\alpha/w_+$ 的递推不含 $w_-$。比值的界由第 2 条与 $y\ge c\xi_0$ 得到。

**六维的族（手工推导）。** 六维的族是以一条根线为本征向量的态。记这条根线为 $r-\check r$，$r$、$\check r$ 是另两列的根线（J.5「根的锥」第 5 条：$r$ 在第 $k$ 列，$\check r$ 在第 $k'$ 列，每个族对应四对）。面锥 $\mathcal A_r\cap\mathcal A_{\check r}$ 在族里，并且在族里有内点：族里 $\upsilon_b=\check\upsilon_b$，$\lvert\zeta_{b,k}\rvert=\lvert\zeta_{b,k'}\rvert=\lvert\upsilon_b\rvert$，所以面锥在族里就是 $\{\upsilon_b\ge\lvert\zeta_{b,k''}\rvert,\ b=1,2,3\}$；$(\upsilon_b,\zeta_{b,k''})_{b=1,2,3}$ 是族的六个坐标，平谱附近满足 $\upsilon_b>\lvert\zeta_{b,k''}\rvert$ 的态都是内点。由 J.5「根的锥」第 8 条（那里已有的结论），$2^{-3/2}<c\le1$ 时面锥里不是平谱的态几乎必然不趋于任何根标架。所以六维的族不是“几乎所有的态趋于根标架”的族：每个族里有四个面锥，各占正的六维测度。只在一个锥里的态与不在任何锥里的态去哪里，只有浮点检验（「数值」）。

**总表。** “每一条门序列”指对每一条门序列成立，“几乎必然”指对门的随机序列几乎必然成立。

| 族（维数） | 去向 | 已证的范围与依据 |
| --- | --- | --- |
| 平谱（0） | 不动 | 平凡 |
| 顶点族（1） | $c<2^{-3/2}$ 时趋于平谱；否则极化不收敛 | 一切 $0<c<1$，几乎必然（J.5 结论 5） |
| 平面族（1） | $c<2^{-3/2}$ 时趋于平谱；否则 $x$ 不收敛；$2^{-3/2}<c<1$ 时底链有唯一的平稳分布 | 一切 $0<c<1$，几乎必然（「量子比特族」第 5、7 条） |
| 两个本征值相等（2），顶点标架族（3） | 到最大本征向量的顶点族（最大的两个相等时到平面族）的距离趋于零，或趋于平谱 | 二分对一切 $0<c\le1$、每一条门序列；哪一支：$c<2^{-3/2}$ 与 $2^{-3/2}<c\le1$ 几乎必然，$c\ge2\sqrt3-3$、$\mathfrak p_0\ge x_+$ 时每一条门序列（上面第 2、4 条）；$0.55\le c<1$ 时两类族都整个在 [J.5.5](appendix-j-s05-s05-klein64-root-basin.md#sec-klein64-root-basin)「永不到达集里的线性族」的永不到达集里 |
| 圆盘（2），量子比特族（3） | 初始至少两个分量不为零时方向不收敛；几乎全部时间贴近平面族 | $0<c<1$，几乎必然（「量子比特族」第 3 条）；半径的分布见第 7 条；$0.55\le c<1$ 时两类族都整个在 [J.5.5](appendix-j-s05-s05-klein64-root-basin.md#sec-klein64-root-basin)「永不到达集里的线性族」的永不到达集里 |
| 根标架族（3） | 留在族内；$c\ge2^{-3/2}$ 时正区里的态不趋于平谱 | 正区的闭包每一条门序列不变（J.5「根的锥」第 7 条）；$c\ge2^{-3/2}$ 时正区里的态每一条门序列不趋于平谱（结论 6）；$0.55\le c<1$ 时同步（「根标架旁的同步」）；一般的态是否进入正区没有证明 |
| 大六边形族（3） | 四个开卦限各自不变；$2^{-3/2}<c<1$ 时本征值不收敛 | 卦限对一切 $0<c\le1$、每一条门序列（上面第 4 条）；$c<2^{-3/2}$ 时趋于平谱、$2^{-3/2}<c<1$ 时本征值不收敛，几乎必然（结论 4）；$0.6\le c<1$ 时顶点族在族里线性化失稳；是否进入卦限只有数值；$0.55\le c<1$ 时整个族都在 [J.5.5](appendix-j-s05-s05-klein64-root-basin.md#sec-klein64-root-basin)「永不到达集里的线性族」的永不到达集里 |
| 通道（4） | 到根标架族的距离趋于零 | $c>c_2$、区域 $\mathcal R$ 里，几乎必然（J.5 通道第 8 条）；其余只有数值 |
| 五维的族（5） | 锥里的态到通道的距离趋于零，再到根标架族的距离趋于零 | 前者对一切 $0<c\le1$、每一条门序列（上面第 3 条）；后者 $c>c_2$、区域 $\mathcal R$ 里，几乎必然（第 4 条）；其余只有数值 |
| 六维的族（6） | 面锥里的态不趋于根标架 | $2^{-3/2}<c\le1$，几乎必然（J.5「根的锥」第 8 条）；单锥里的与不在锥里的只有数值 |
| 九维的族（9） | 到根标架族的距离趋于零 | $\eta\le\eta_{**}$，勒贝格几乎所有的态，几乎必然（[J.5.2](appendix-j-s05-s02-klein64-slow-diffusion.md#sec-klein64-mixed-initial-states)）；其余只有数值 |

## 数值（`NUM`）

- 平面族的完整谱：随动坐标里，底轨道按平面族的一维映射精确迭代，九维的切映射按一拍的精确导数推进，QR 分解。$c=0.6$：八千拍两次运行是 $0.514,\ 0.487$，四个绝对值不超过 $0.008$ 的，三个在 $-2.8$ 与 $-3.1$ 之间；十万拍（舍去开头一千拍）是 $0.514,\ 0.487$，四个不超过 $0.005$ 的，三个在 $-2.8$ 与 $-3.1$ 之间。$c=0.8$：$0.619,\ 0.613$，四个不超过 $0.004$ 的，三个在 $-5.0$ 与 $-5.2$ 之间。第二个与同一次运行的 $\tfrac1t\sum\ln(1+y_s)$ 一致（$0.4867$ 与 $0.6135$）；两者之差是 $\ln f$ 沿底轨道的时间平均。只迭代根标架那一对（一百万拍，两个种子）：$c=0.6$ 是 $0.513$，$\tfrac1t\sum\ln(1+y_s)$ 是 $0.4877$，差 $0.025$；$c=0.8$ 是 $0.618$ 与 $0.6138$，差 $0.0045$。中性的四个随拍数减小，与指数为零相符。三个负的数不是指数的估计：由上一节第 2 至 4 条，它们在精确的算术里是 $-\infty$；浮点下 $x$ 在第 $p$ 行连续当拍时舍入到恰好为一，切映射在那里的值由舍入误差定出，换一种实现，其中一个直接是 $-\infty$。
- 增长率与界：底链迭代时 $\ln x$ 与 $\ln(1-x)$ 分别推进（不下溢），每个 $c$ 用两粒到四粒种子、各两千万拍，舍去开头一万拍。$\tfrac1t\sum\ln(1+y_s^2)$ 与 $\Lambda$ 之差在 $2\times10^{-4}$ 以内，与两千万拍里行频率的涨落同阶。$c=0.355,\ 0.36,\ 0.4,\ 0.45,\ 0.5,\ 0.505,\ 0.52,\ 0.54,\ 0.55,\ 0.6,\ 0.7,\ 0.8$ 时 $\lambda_{\mathrm V}$ 是 $0.0065,\ 0.0283,\ 0.1720,\ 0.2948,\ 0.3788,\ 0.3858,\ 0.4054,\ 0.4291,\ 0.4401,\ 0.4878,\ 0.5598,\ 0.6138$，$\lambda_{\mathrm R}$ 是 $0.0216,\ 0.0680,\ 0.2477,\ 0.3588,\ 0.4271,\ 0.4326,\ 0.4480,\ 0.4667,\ 0.4753,\ 0.5129,\ 0.5715,\ 0.6182$；$c\ge0.4$ 时不同种子相差不超过 $2\times10^{-4}$，$c=0.355,\ 0.36$ 时离临界近，不同种子的 $\lambda_{\mathrm V}$ 相差可达 $5\times10^{-4}$，$\lambda_{\mathrm R}$ 可达 $10^{-3}$；都在第 2、3 条的界内，例如 $c=0.6$ 时第 2 条的界是 $[0.4775,0.5009]$，$c=0.8$ 时是 $[0.6134,0.6155]$。$c=2^{-3/2}$ 时一千万拍与一亿拍的 $\lambda_{\mathrm V}$ 读数是 $3\times10^{-4}$ 与 $4\times10^{-5}$，根标架那一对是 $1.9\times10^{-3}$ 与 $3\times10^{-4}$。
- 半径（量子比特族，第 5 条）：$c=0.6,\ 0.8$ 各四个随机的初态、二十万拍，后十万拍里半径的最小值与 $x_*$（$0.745356$ 与 $0.968246$）的前三位相同，最大值在浮点下等于一；$c=0.45$ 时最小值在 $0.004$ 与 $0.014$ 之间，$c=0.4$ 时在 $10^{-8}$ 到 $10^{-6}$ 的量级，最大值仍在浮点下等于一。
- 临界的半径（量子比特族，第 5 条）：$c=2^{-3/2}$，一般的初态，三个分量的对数逐拍精确推进（不下溢），三粒种子各 $2^{30}$ 拍。每个区间 $[2^k,2^{k+1})$ 里半径的最大值在浮点下多为一（偶有长达 $10^8$ 拍的区间里半径一直低于 $5\times10^{-7}$）；半径大于 $0.99$ 的累计拍数到末尾是 $10322,\ 21913,\ 15408$，到末尾仍在增加；半径不小于 $0.1$ 的份额从 $2^{20}$ 拍时的约 $10^{-2}$ 降到 $2^{30}$ 拍时的 $1.8\times10^{-4}$ 到 $3.8\times10^{-4}$，大致与 $t^{-1/2}$ 成比例；$\tfrac1t\sum g_s$ 在 $2\times10^{-5}$ 与 $4\times10^{-5}$ 之间；$\ln\lvert\vec n_t\rvert$ 的最小值约为 $-1.4\times10^4$ 到 $-1.9\times10^4$。
- 半径的分布（第 7 条）：一亿拍、每百拍记一次，一般初态的半径与轴上底链的 $x$ 的分位数在 $c=0.6,\ 0.4$ 时一致到 $10^{-3}$，方向贴近某条轴（最大的两个分量之比超过 $e^5$）的拍占 $0.9998$ 以上；$c=0.6$ 时中位数落在一个两侧概率恰各为 $\tfrac12$ 的缺口里。底链两千万到三千万拍、把 $[0,1]$ 分成两万格的直方图：$c=0.55,\ 0.6$ 有成片的空格，$c=0.52,\ 0.54$ 在 $(x_*,1)$ 上、$c=0.38,\ 2^{-4/3},\ 0.42,\ 0.45$ 在 $[0.1,0.98]$ 上没有空格。尾：$c=0.36,\ 0.38,\ 0.4,\ 0.45$ 时 $\bar\pi_c(x<\varepsilon)$ 每十倍的斜率约为 $0.063,\ 0.301,\ 0.625,\ 2.4$，而 $\mathfrak q_0(c)=0.0633,\ 0.300,\ 0.623,\ 2.407$；$c=0.6$ 时 $x_*$ 一端的斜率约为 $0.71$，$\mathfrak q_*(0.6)=0.7095$；$z\,\bar\pi_c\bigl(\ln\frac1{1-x}>z\bigr)$ 在 $z=32$ 到 $2048$ 上近乎常数（$c=0.6$ 约为 $1.17$，$c=0.8$ 约为 $2.66$）。
- 各族之内的去向：在随动坐标里迭代，每拍把 $\mathsf K$ 正交投影回族所在的子空间（族在随动坐标里不变，投影只去掉舍入误差；不投影时横向失稳的族几十拍内就被舍入误差带出族）。“贴近根标架”指系数平方和落在某一个奇置换图样之外的份额低于 $10^{-6}$。$c=0.6$ 三万拍、每类六个样本，$c=0.8$ 四万拍、每类四个样本：
  - 九维、五维、四维的族：全部贴近根标架（各自所含的那一个）。
  - 根标架族：留在族内，就是 J.5 的根标架上对角的态。$c=0.36,\ 0.5,\ 0.6$ 各两千个态：开始时在正区里的占 $74\%,\ 75\%,\ 76\%$，其余的分别在 $30,\ 14,\ 9$ 拍之内全部进入正区，进入之后没有一个离开，与正区的闭包不变一致；$c\ge0.75$ 没有运行。
  - 顶点标架族（只迭代四个本征值，各六十个样本、两万拍）：最大本征值单重的态全部落到最大本征向量的顶点族；最大的两个本征值相等的态全部落到平面族。这已由「族里的态去哪里」顶点标架族第 2、3 条证明。
  - 六维的族：与其余的不同，去向分两种，两种所占的比例随初态的抽法而变（几种抽法下，贴近根标架的占四成到三分之二）。$c=0.6$ 走三万拍与十五万拍、$c=0.8$ 走十万拍：一部分样本早早贴近根标架后一直留下；其余的一直没有，与族里所含的四个大六边形族之一的距离（相对的平方）在 $10^{-19}$ 以下到 $10^{-1}$ 的量级之间反复起落。按锥分：$c=0.5,\ 0.6,\ 0.75,\ 0.9$ 各三百个样本，都在十一拍之内进入锥，只在一个锥里的是 $201,\ 208,\ 207,\ 203$ 个，在面锥里的是 $99,\ 91,\ 93,\ 97$ 个，$c=0.6$ 另有一个在三个锥里；从面锥出发的没有一个贴近根标架，只在一个锥里的除 $c=0.9$ 的 $80$ 个以外都贴近根标架。两种去向可以由最大本征向量分辨。记那条根线为 $r$，看最大本征向量在 $r$ 的根标架里另三个根向量上的分量：贴近根标架的样本，最大本征向量是 $r$ 本身，或是那三个根向量之一；其余的样本，最大本征向量与 $r$ 正交，三个分量的绝对值各不超过另两个之和（舍去开头三分之一之后每一次记录都如此），约一半的时间离最近的一条顶点线不到 $1^\circ$。后一种样本的最大本征向量所在的区域，就是镜面 $r^\perp$ 上的“顶点—顶点—顶点”三角形；$\eta$ 很小时那里的平稳分布见 [J.5.2](appendix-j-s05-s02-klein64-slow-diffusion.md#sec-klein64-slow-diffusion)。
  - 大六边形族：族内没有根标架。$(\lambda_1,\lambda_2,\lambda_3)$ 在半正定的区域里均匀抽取，$c=0.5,\ 0.6,\ 0.75,\ 0.9$ 各两千个，都在十六拍之内进入四个开卦限之一，进入 $\mathcal O_{ab}$ 一类的占 $95.4\%,\ 94.1\%,\ 93.8\%,\ 94.7\%$，其余的进入 $\mathcal O_-$。另做随机的一拍：从 $\mathcal O_{12}$ 一类出发与从 $\mathcal O_-$ 出发各一批二十万次，没有一次离开所在的开卦限；另一批二十万次里，最大本征向量在开弧上的态一拍之后离开开弧的有 $3106$ 次。三批都是一批的合计数，不按 $c$ 分列；后一个次数依赖抽法。$\eta$ 很小时的平稳分布见 [J.5.2](appendix-j-s05-s02-klein64-slow-diffusion.md#sec-klein64-slow-diffusion)。
  - 量子比特族与过球心的圆盘：方向大部分时间贴着三条轴之一（平面族），时而换轴，与第 3 条一致（那里已证）。

## 尚未证明的部分

- 非线性的不变集没有分类：凸的不变集只定出了线性包（「线性的不变族只有这些」第 3 条），集合本身没有分类，已知其中有不是 $\operatorname{Fix}(H)$ 的（同一段第 4 条）。
- 量子比特族：$c=2^{-3/2}$ 时只证了半径在份额的意义下趋于零，$\lvert\vec n_t\rvert$ 是否依概率趋于零（不取平均）没有证明；三端的尾只定到同阶（一与 $x_*$ 两端）或对数渐近（零端），精确常数没有求出；$c=\tfrac12$ 时零端的尾只知道比 $\varepsilon$ 的任何正幂都小，形状没有求出。
- 平面族：$\lambda_{\mathrm V}$、$\lambda_{\mathrm R}$ 没有闭式，只有第 2、3 条的界；$\lambda_{\mathrm R}>\lambda_{\mathrm V}$ 是否严格成立没有证明；$c=2^{-3/2}$ 时根标架那一对的增长率是否存在没有证明（只有 $0\le\liminf\le\limsup\le\tfrac12\ln2$），同一点上同号方向与沿族方向的速率是否为 $-\infty$ 也没有证明。
- 各族之内的去向只证了一部分（「族里的态去哪里」的总表）。没有证明的：$\eta>\eta_{**}$ 时九维的族，$c\le c_2$ 或区域 $\mathcal R$ 之外的通道与五维的族，是否几乎必然趋于所含的根标架；根标架族里一般的态是否进入正区；大六边形族里的态是否几乎必然进入四个开卦限之一，顶点族在族里是否在线性化之外也失稳；六维的族里只在一个锥里的与不在任何锥里的态去哪里，面锥里的态长时间停在哪里；$c=2^{-3/2}$ 时顶点标架族走二分的哪一支。
