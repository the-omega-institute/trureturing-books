# J.5.3 哪些族在一拍下闭合：十三类不变族与六个量子比特族 {#sec-klein64-closed-families}

[J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat) 里散着不少在保留标签的一拍下闭合的族：平谱、顶点族、平面族、在一个顶点标架或根标架上对角的态、十八个通道，以及「根的锥」第 5、6 条的六维族与分块族。这里“闭合”指族里的态一拍之后仍在族里（在原来的坐标里，是落进门把这个族搬到的那个族），不是 J.3 的闭合帧。还有哪些？答案分三步。把叶内态的九个系数按四元数的左、右指标排成一个 $3\times3$ 实矩阵，平方归一就成了一个带余子式的闭式。对任何一个固定的保留率 $0<c<1$，线性的不变族恰有十三类、一百二十六个，全部由带符号置换的对称给出：在三个顶点标架里各取四个向量的一个分划、要求对角元在各块上相等，$15^3$ 种取法里恰有这些在平方下闭合。J.5 已有的族各占其中一类。此前没有出现的两类里，六个“量子比特族”可以算到底：三个分量之比只由行的历史决定，半径的上、下极限都能写出。

下面的结论都是由 J.5 保留门标签的接法（`MODEL`）出发的手工推导与枚举，另有浮点证据（`NUM`）与解释，各处分别标明。

**记号。** 沿用 J.5：$c=1-\eta$ 是保留率；$D_\eta$、$\Theta$；门 $G_{u,v}=J\circ T_{u,v}$ 与集合 $S$；$L_a$、$R_a$；九个矩阵 $P_{b,k}$、系数 $\zeta_{b,k}$ 与符号 $\epsilon$（「九个矩阵的方阵」）；$\mathcal W$（结论 7 第 5 条）；随动坐标、在第 $a$ 行的顶点标架上的去相干 $E_a$、当拍的行及其马尔可夫链、$d_b$（「随动坐标里的一拍」）；三个模 $m_l$ 与映射 $Q$（「六个标架上的本征值」）；$\chi(y)=2y/(1+y^2)$；$\Psi$；$x_*=\sqrt{2c-1}/c$（结论 2）；$x_+$（结论 5）；$\Lambda=\ln2+\tfrac23\ln c$；通道 $\mathcal C_{a,k,s}$ 与其中的 $\xi,w,\alpha,\beta$、因子 $f$、$\varkappa(y)=(1-y)/(1+y)$、$\varphi$、$K$、$\varsigma$、$v_\pm$（「从顶点到根的通道」「顶点族的横向」）。本页另引入的记号只在本页有效：$3\times3$ 矩阵 $\mathsf K$，余子式矩阵 $\operatorname{cof}$，平方归一 $\widehat\Theta$，转动 $\operatorname{rot}(u)$，转动 $U_1,U_2$，$\mathcal W$ 的元 $V$ 与子群 $H$，固定的族 $\operatorname{Fix}(H)$，在第 $a$ 行的顶点标架上取对角部分 $\operatorname{diag}_a$（J.5 结论 4 第 3 条的证明里用过），方阵第 $a$ 行的三个矩阵张成的空间 $\mathcal D_a$，线性子空间 $\mathcal U$、$\mathcal U_a=\mathcal U\cap\mathcal D_a$ 与其中的正定矩阵 $\mathcal U_+$，稳定子群 $\operatorname{Stab}(\tau)$，一行的系数向量 $\mathsf v$、$\mathsf v'$，对称矩阵 $Y$、$Y'$（各段里各自取定），布洛赫向量 $\vec n$，拍数 $t$ 与计数 $\bar t_l(t)$，平面族的系数 $x$。与 J.5 同名而不同义的有两个：$x$ 在本页是平面族的系数，不是 J.5 结论 2 里的坐标 $x$；$H$ 是 $\mathcal W$ 的子群，不是 J.5 里的 $H_n$。证明里临时用的字母只在所在的那一段有效，与 J.5 的同名记号无关：全反对称符号 $\epsilon_{abc}$ 与符号 $\epsilon'$、$\sigma$，拍数 $M$、$k$、$j$，$z$，$\delta$、$\delta'$、$\varepsilon$，态 $\tau'$，正数 $s$，态的集合 $\mathcal S$。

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
| 3 | 16 | 过 $1$ 的那一个是 $-(\lambda_0I+\lambda_1P+\lambda_2P^2)$，$P=\operatorname{rot}\bigl((1+i+j+k)/2\bigr)$ | 31, 31, 31；三个单点共面 | 平谱与一个大六边形上三条顶点线的纯态的组合 | 新 |
| 2 | 18 | 一个偶置换图样上，两个元相等或相反 | 211, 4, 4 | 在一个顶点标架上对角、有两个本征值相等 | |
| 2 | 18 | $\mathsf K$ 的同一行（或列）里的两个元 | $22_k$, $22_{k'}$, 4 | 量子比特族里过球心的一个圆盘 | |
| 1 | 12 | $-p\operatorname{rot}(q)$，$q$ 是顶点 | 31, 4, 4 | 顶点族 | 「顶点族：只剩一个极化」 |
| 1 | 9 | 单独一个元 | $22_k$, 4, 4 | 平面族 | 同上 |
| 0 | 1 | 零 | 4, 4, 4 | 平谱 | |

每一类“是什么”也是枚举核对的：例如六维的十二个恰是十二条根线各自的“以它为本征向量的态”（这是关于根线的反射 $I-2rr^{\!\top}$ 的固定子空间，那个反射是 $\mathcal W$ 里的一个对换），五维的九个恰是九个矩阵各自的交换子（九个矩阵都在 $\mathcal W$ 里），四维的十八个恰是 J.5 的十八个通道，也恰是“与九个矩阵之一可交换、又与一个根反射可交换”的四维族。二十四胞有 $16$ 个大六边形，每个是含三条顶点线的大圆，三条线分属三个顶点标架、两两相隔 $60^\circ$；那 $16$ 个三维的族与 $16$ 个大六边形一一对应，每个就是那三个顶点族张成的族。

**表怎样读。** J.5 已有的族各占一行：顶点族、平面族、两类标架、通道，以及「根的锥」第 6 条按一个根标架的四个向量分块的态（四个单点就是根标架，一个二元块就是通道，二加二是五维的一行，三加一是六维的一行）。几条要紧的包含关系（枚举）：根标架族含 $3$ 个平面族、不含顶点族；顶点标架族含 $4$ 个顶点族、$3$ 个平面族与 $6$ 个“两个本征值相等”的二维族；每个量子比特族含 $3$ 个平面族、不含顶点族；每个大六边形族含 $3$ 个顶点族、不含平面族；每个六维族含 $6$ 个顶点族（与那条根线正交的六条顶点线）、$4$ 个大六边形族、$3$ 个通道与 $1$ 个根标架族。此前没有出现的是量子比特族与大六边形族，以及两类二维的族（前者是顶点标架族里本征值的一个等式，后者是量子比特族里的一个圆盘）。量子比特族在下一节。其中含纯态的几类与纯态的分层的对应见 [J.5.2](appendix-j-s05-s02-klein64-slow-diffusion.md#sec-klein64-slow-diffusion)。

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
3. 方向。$n_l(t)$ 与 $c^{\bar t_l(t)}\,n_l(0)$ 只差一个三个分量共同的正因子。所以三个分量之比只由行的历史决定，与半径无关。
4. 半径。$\lvert\vec n\,'\rvert=\chi\bigl(\lvert D\vec n\rvert\bigr)$，而 $c\lvert\vec n\rvert\le\lvert D\vec n\rvert\le\lvert\vec n\rvert$；$\chi$ 在 $[0,1]$ 上递增，所以 $\lvert\vec n\,'\rvert\ge\chi(c\lvert\vec n\rvert)$。$\tfrac12<c\le1$ 时，$z\mapsto\chi(cz)$ 在 $[0,1]$ 上递增，在 $(0,x_*)$ 上大于 $z$，在 $(x_*,1]$ 上小于 $z$。于是对每一条门序列：$\lvert\vec n_0\rvert\ge x_*$ 时一切 $\lvert\vec n_t\rvert\ge x_*$；$\lvert\vec n_0\rvert>0$ 时 $\liminf_t\lvert\vec n_t\rvert\ge x_*$。这与顶点族的 $x_+$（结论 5 第 3 条）平行：那里的门槛是 $c=2\sqrt3-3$，这里是 $c=\tfrac12$。
5. 几乎必然的去向。设 $\lvert\vec n_0\rvert>0$，$0<c<1$。
   - $\tfrac12<c<1$：$\liminf_t\lvert\vec n_t\rvert=x_*$。
   - $0<c\le\tfrac12$：$\liminf_t\lvert\vec n_t\rvert=0$。
   - $2^{-3/2}\le c<1$：$\limsup_t\lvert\vec n_t\rvert=1$。 临界情形见下方[单叶半径与纯度定理](#thm-klein64-critical-qubit-radius)。

   所以 $2^{-3/2}\le c\le\tfrac12$ 时半径无穷多次任意接近零，又无穷多次任意接近一；$c<2^{-3/2}$ 时它几乎必然趋于零（J.5 结论 4 第 1 条）。$c=1$ 时 $\lvert\vec n_t\rvert$ 单调增到一。
6. 族里的闭合帧。同一行 $l$ 一直当拍时，一拍的不动点是：球心（平谱）；那条轴的两极 $\vec n=\pm e_l$（秩二的平谱 $\tfrac12\Pi$，$\Pi$ 是在第 $l$ 行的顶点标架里两个向量上的投影）；$\tfrac12<c<1$ 时，与那条轴垂直的赤道面上半径为 $x_*$ 的整个圆。

证明。第 1 条：$A_l$ 是同一个 $L_a$ 乘以不同的 $R$，两两反交换；$L_a$ 与 $L_aR_{a'}$ 交换，与 $L_bR_{b'}$（$b\ne a$）反交换，所以与 $L_a$ 可交换的对称矩阵恰由 $I$ 与这一行张成（维数直接算出是四）。与 $L_a$ 交换的实对称矩阵，读成复矩阵就是厄米矩阵，每个本征值在实的意义下出现两次。第 2 条：方阵的每一行在 $\mathsf K$ 的这一行里恰占一格，所以 $E_l$ 恰不缩第 $l$ 个分量；秩一的 $\mathsf K$ 的二阶子式全为零，$\operatorname{cof}\mathsf K=0$，由上一节第 2 条即得。门：$\operatorname{rot}(u)$ 是带符号置换，把一行送到一行，$J$ 转置。第 3 条：每拍各分量乘以 $1$ 或 $c$，再乘以共同的正因子 $2/(1+\lvert D\vec n\rvert^2)$。第 4 条：$\chi(cz)>z$ 当且仅当 $c^2z^2<2c-1$；由单调性，从 $z_0=\lvert\vec n_0\rvert$ 出发的 $z_{t+1}=\chi(cz_t)$ 满足 $\lvert\vec n_t\rvert\ge z_t$，而 $z_t$ 单调地趋于 $x_*$。

第 5 条用两段固定的行序列。设某拍的态 $\vec n$，$l^\star$ 是 $\lvert n_l\rvert$ 最大的那个 $l$。

(i) 先让第 $l^\star$ 行连续当拍 $M$ 拍。由第 3 条，这之后 $\lvert n_l/n_{l^\star}\rvert\le c^M$（$l\ne l^\star$）。再让另一行 $l\ne l^\star$ 连续当拍 $k$ 拍：第 $l$ 个分量相对于第 $l^\star$ 个每拍乘以 $1/c$，另一个分量相对于它不变，所以这 $k$ 拍里 $n_l^2/\lvert\vec n\rvert^2\le c^{2(M-k)}$，$\lvert D\vec n\rvert/\lvert\vec n\rvert$ 在 $c$ 与 $c+c^{M-k}$ 之间。于是这 $k$ 拍里半径夹在 $z\mapsto\chi(cz)$ 与 $z\mapsto\chi\bigl((c+c^{M-k})z\bigr)$ 的迭代之间（$M$ 足够大使 $c+c^{M-k}\le1$ 时，两者在 $[0,1]$ 上都递增）。

(ii) $\tfrac12<c<1$。由第 4 条，从某个确定的拍起 $\lvert\vec n_t\rvert\ge x_*/2$。给定 $\delta>0$，取 $k$ 使 $z\mapsto\chi(cz)$ 的 $k$ 次迭代把 $[x_*/2,1]$ 送进 $[x_*-\delta/2,x_*+\delta/2]$（两端单调地趋于 $x_*$），再取 $M$ 使 $\chi\bigl((c+c^{M-k})\,\cdot\bigr)$ 的不动点不超过 $x_*+\delta/4$、其 $k$ 次迭代把 $1$ 送到 $x_*+\delta$ 以下。在 (i) 的序列之后半径在 $[x_*-\delta,x_*+\delta]$ 里。给定此前的历史，接下来恰好走这条行序列的条件概率不小于 $\tfrac1{16}2^{-(M+k-2)}$，与历史无关；由莱维零一律（J.5 已引用的文献结果），几乎必然无穷多次如此。所以 $\liminf\le x_*$，再用第 4 条。

(iii) $0<c\le\tfrac12$。这时 $\chi(cz)<z$ 在 $(0,1]$ 上成立，$\chi(cz)$ 的 $k$ 次迭代把 $1$ 送到零附近；同样取 $M$，(i) 的序列之后半径不超过任给的 $\delta$，不需要半径的下界。

(iv) $2^{-3/2}<c<1$，先证半径不会最终一直很小。对每个分量，$\ln\lvert n_l(t)\rvert=\ln\lvert n_l(t_0)\rvert+(t-t_0)\ln2+\bigl(\bar t_l(t)-\bar t_l(t_0)\bigr)\ln c-\sum_{t_0\le s<t}\ln\bigl(1+\lvert D\vec n_s\rvert^2\bigr)$；某个 $n_l(0)\ne0$，由第 3 条 $n_l(t_0)\ne0$。若从 $t_0$ 起一直 $\lvert\vec n_t\rvert<\delta$，最后一项不超过 $(t-t_0)\delta^2$；由有限马尔可夫链的强大数律，$\bar t_l(t)/t\to\tfrac23$，所以 $\tfrac1t\ln\lvert n_l(t)\rvert$ 的下极限不小于 $\Lambda-\delta^2$。取 $\delta^2<\Lambda$，它为正，与 $\lvert n_l\rvert\le1$ 矛盾。对 $t_0$ 取可数并：几乎必然 $\lvert\vec n_t\rvert\ge\delta$ 无穷多次。在这样的一拍之后让第 $l^\star$ 行连续当拍 $M$ 拍：那时 $\lvert D\vec n\rvert/\lvert\vec n\rvert\ge n_{l^\star}/\lvert\vec n\rvert$，第 $j$ 拍之后不小于 $(1+2c^{2j})^{-1/2}$，起初至少 $1/\sqrt3$；半径不小于从 $\delta$ 出发、第 $j$ 拍用 $z\mapsto\chi\bigl((1+2c^{2j})^{-1/2}z\bigr)$ 的迭代，后者趋于一（系数趋于一，$\chi\bigl((1-\varepsilon)\,\cdot\bigr)$ 的正不动点 $\sqrt{1-2\varepsilon}/(1-\varepsilon)$ 随 $\varepsilon\to0$ 趋于一）。所以 $M$ 足够大时半径超过 $1-\delta'$，条件概率至少 $\tfrac14 2^{-(M-1)}$；在 $\lvert\vec n_t\rvert\ge\delta$ 的每一拍用莱维零一律（用法同 J.5 结论 5 的证明），得 $\limsup=1$。

第 6 条：不动点满足 $n_l\bigl(1-2/(1+\lvert D\vec n\rvert^2)\bigr)=0$ 与 $n_{l'}\bigl(1-2c/(1+\lvert D\vec n\rvert^2)\bigr)=0$（$l'\ne l$）；$c<1$ 时两个括号不能同时为零，于是 $\vec n=0$，或 $n_l^2=1$ 而其余为零，或 $n_l=0$ 而 $c^2\lvert\vec n\rvert^2=2c-1$。

::: {.theorem #thm-klein64-critical-qubit-radius title="临界保留率下的单叶半径与纯度" status="written-proof" proof="pf-klein64-critical-qubit-radius" repository="https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/26416a7f95021b90ffd636277562c546c0944a33#file-critical-qubit-radius-md" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/1639"}
取 $c=2^{-3/2}$，令 $R_t=\lvert\vec n_t\rvert$。在上述任一行族或列族中，每拍保留标签。同一行在下一拍继续当拍的概率为 $1/2$，其余两行各为 $1/4$。对任意初始行及任意固定的 $0<R_0\le1$ 的初态，几乎必然有

$$
\limsup_{t\to\infty}R_t=1,\qquad \liminf_{t\to\infty}R_t=0,\qquad
\lim_{T\to\infty}\frac1T\sum_{t=0}^{T-1}R_t^2=0.
$$

单叶纯度 $\operatorname{Tr}(\rho_t^2)=(1+R_t^2)/4$ 的上极限、下极限与时间平均依次为 $1/2,1/4,1/4$。若 $R_0=0$，半径恒为零，纯度恒为 $1/4$。
:::

::: {.proof #pf-klein64-critical-qubit-radius}
记 $J_{t+1}$ 为从 $t$ 到 $t+1$ 当拍的行。若第一拍已指定，从该拍结束时开始即可，因为正的乘数保留非零分量。令 $I=\{i:n_i(0)\ne0\}$，$g_i(j)=\log(2(D_j)_{ii})$，$S_i(t)=\sum_{k=1}^t g_i(J_k)$。将所有分量共有的归一化因子记作 $B_t$。由第 2 条，$B_0=1$，$B_{t+1}=B_t(1+b_t)$，其中 $b_t=\lvert D_{J_{t+1}}\vec n_t\rvert^2\le1$。因此 $B_t n_i(t)=n_i(0)e^{S_i(t)}$。取 $A_t=B_tR_t$，则 $A_{t+1}^2=4B_t^2b_t$，从而

$$
B_{t+1}^2-B_t^2=A_{t+1}^2(1/2+b_t/4).
$$

临界时 $g_i$ 在三行的取值为 $\log2,-(\log2)/2,-(\log2)/2$，平稳均值为零。有限马尔可夫链的强大数律给出各 $S_i(t)=o(t)$，故 $H_t=\max_{k\le t,i\in I}S_i(k)=o(t)$。上式求和，利用 $A_k^2\le e^{2H_t}$，得 $\log B_t\le H_t+O(\log(t+2))$。又有 $\log(1+b_t)\ge b_t/2\ge c^2R_t^2/2$，所以平方半径的时间平均为零，下极限也为零。

为证上极限，设 $Y_t=\min_{i\in I}(4-\log\lvert n_i(t)\rvert-g_i(J_t)/3)>1$，根据截至 $t$ 的历史选一个取到最小值的 $i$。转移矩阵 $P$ 满足 $Pg_i=g_i/4$。于是 $Y_{t+1}\le Y_t+\xi_t+\log(1+b_t)$，其中 $\xi_t=(g_i(J_t)-4g_i(J_{t+1}))/3$ 的条件均值为零，绝对值至多 $2\log2$。它的两个可能值相距 $2\log2$，其中一值的概率为 $1/4$ 或 $1/2$，故条件方差至少为 $3(\log2)^2/4$。由 $Y_t$ 的定义，每个分量绝对值至多 $e^{4+(\log2)/3-Y_t}$，因而 $\log(1+b_t)\le C e^{-2Y_t}$。对 $\log(Y_t+\xi_t)$ 作二阶泰勒估计，负的条件二阶项量级为 $Y_t^{-2}$，而最后的正增量至多 $C e^{-2Y_t}/(Y_t-2\log2)$。故存在 $L,d>0$，当 $Y_t>L$ 时，$\log Y_t$ 的条件期望增量至多 $-d/Y_t^2$。

以 $\sigma$ 表示首次进入 $Y_t\le L$ 的时刻。停住的 $\log Y_t$ 是非负超鞅，几乎必然收敛到有限值。漂移不等式求和给出 $\mathbb E\sum_{t<\sigma}Y_t^{-2}<\infty$。若永不进入，收敛性会让 $Y_t$ 有界，使该级数发散。因此等待任意固定拍数后也几乎必然再进入。每次进入时，某个分量绝对值 $w$ 至少为固定的 $\delta=e^{4-(\log2)/3-L}>0$。若其对应的行连续当拍，$w$ 单调不减，经过 $k$ 拍后，其余分量与它的平方比之和至多 $\delta^{-2}c^{2k}$。给定 $0<\varepsilon<1$，先取 $k$ 使 $a=(1+\delta^{-2}c^{2k})(1-\varepsilon)^2<1$。此后只要 $w\le1-\varepsilon$，每拍它至少乘以 $2/(1+a)>1$。故存在统一的有限长度 $m$ 使半径达到 $1-\varepsilon$。该行连续 $m$ 拍的条件概率至少为 $2^{-(m+1)}$。在相隔至少 $m$ 拍的进入时刻尝试，连续 $N$ 次失败的概率至多为 $(1-2^{-(m+1)})^N$。从每次尝试重新计数可知几乎必然成功无穷多次。令 $\varepsilon$ 沿可数序列趋零，即得上极限。第 1 条的两对本征值给出纯度的三个结论。
:::

**与丢掉标签的两槽映射、与 J.3 的闭合帧。** 赤道上的半径走的映射 $z\mapsto\chi(cz)=2cz/(1+c^2z^2)$，与 J.5 结论 2 第 2 条两叶等权时的 $x\mapsto2cx/(1+c^2x^2)$ 是同一个，不动点都是 $x_*$。但两者不是同一件事：那里是丢掉标签之后两叶上的平均态，这里是保留标签时叶内一个族的动力学，而且只在同一行一直当拍时才只走这个映射。赤道上的圆指认如下（手工推导）。同一行 $l$ 一直当拍时，在第 $l$ 行的顶点标架里一拍就是四个槽上 J.3 的一拍 $T_\eta$（J.5 结论 4 的证明 (ii)），所以第 6 条的不动点就是 J.3 的闭合帧。在这个标架里，赤道上的态是 $\tfrac14\bigl(I+x_*(\cos\phi\,A_{l'}+\sin\phi\,A_{l''})\bigr)$，对角元全是 $\tfrac14$，本征值 $\tfrac14(1\pm x_*)$ 各两重：这是 J.3「秩二的块：闭合的等边多边形」里 $m=4$、$\lambda_+$ 二重的块（菱形块），那里的二次式给出 $\lambda_+=\tfrac14\bigl(1+\sqrt{1-\eta^2/c^2}\bigr)=\tfrac14(1+x_*)$。$A_{l'}$、$A_{l''}$ 在这个标架里是两种不同的配对（例：$a=i$、$l$ 为轴标架时是 $X\otimes I$ 与 $W\otimes W$，配对 $\{13\},\{24\}$ 与 $\{14\},\{23\}$），所以一般的 $\phi$ 给出连通四个槽的一块；只有 $\phi$ 是 $\tfrac\pi2$ 的整数倍的四个点上，它分成两个带相干的两槽帧的等权直和，这就是 J.3 所说的“菱形压扁成两条重合的边”。反过来，在一个顶点标架里，对角元全是 $\tfrac14$ 的秩二块 $\tfrac14\bigl(I+x_*Y\bigr)$（$Y$ 对称、$Y^2=I$、对角元为零）恰是这六个量子比特族的赤道圆：$Y$ 是另两行的六个矩阵的组合，$Y^2=I$ 要求每一行至多用一个、两行用的又不在同一列，即恰是一对反交换的矩阵。六个圆首尾相接成一圈：共用一格的两个圆在那一格的正负两点相交，每个圆恰与另两个相交，交点合起来就是那十二个两槽帧的直和，所以六个圆合起来连通。所以这一圈连续的闭合帧 J.3 已经列出；本页只是指出它在量子比特族里，是赤道。

## 平面族的八个横向

**设定（手工推导）。** 平面族是 $\mathsf K$ 只有一个元 $x$ 的态，记那一格为 $(a,a')$，它所在的方阵的行为 $p$。$\mathcal W$ 里与 $L_aR_{a'}$ 反交换的那几个矩阵（例如九个矩阵里与它在方阵上不同行也不同列的四个）的共轭把 $x$ 变号，而保持平面族，所以下面设 $x>0$。一拍是 $x'=\chi(y)$，$y=d_px$：当拍的行是 $p$ 时 $d_p=1$，否则 $d_p=c$。其余八格与 $(a,a')$ 各恰共一条线：四格与它同在 $\mathsf K$ 的一行或一列（两个量子比特族），两格与它同在方阵的第 $p$ 行（顶点标架族），两格与它同在方阵的一列（根标架族）。设 $\tfrac12<c<1$。由上一节第 4 条（平面族在量子比特族里），对每一条门序列 $\liminf_tx_t\ge x_*$，于是 $\liminf_ty_t\ge cx_*=\sqrt{2c-1}$。又 $[x_*,1]$ 不变，第 $p$ 行当拍时 $x\ge cx_*$ 的态一拍进入其中（$\chi(cx_*)=x_*$），所以几乎必然从某拍起 $x_t\ge x_*$、$y_t\ge\sqrt{2c-1}$。

1. 同行或同列的四个。一格 $e$ 上的扰动 $t$ 拍之后的累计乘子恰是 $(x_t/x_0)\,c^{\bar t_e(t)-\bar t_x(t)}$，$\bar t_e$、$\bar t_x$ 分别是前 $t$ 拍里 $e$ 所在、$(a,a')$ 所在的方阵的行不当拍的拍数。几乎必然 $\tfrac1t$ 乘以它的对数趋于零：这四个方向是中性的。
2. 同一个顶点标架上的两个。两格的系数异号的方向，累计乘子恰是 $(x_t/x_0)\prod_{s\le t}(1+y_s)$；同号的方向恰是 $(x_t/x_0)\prod_{s\le t}(1-y_s)$。前者对每一条门序列按不低于 $\ln\bigl(1+\sqrt{2c-1}\bigr)$ 的速率增长（$\tfrac1t\ln$ 的下极限）；后者几乎必然比任何指数都快地收缩：$\tfrac1t\sum_{s\le t}\ln(1-y_s)\to-\infty$。异号的方向就是朝那个标架里的顶点族倾斜的方向：顶点族的 $\mathsf K=-p\operatorname{rot}(q)$ 在一个偶置换图样上三个元之积为负。
3. 同一个根标架上的两个。按两格的系数，一拍的线性化是

   $$
   \frac2{1+y^2}\begin{pmatrix}1&y\\ y&1\end{pmatrix}\begin{pmatrix}d'&0\\ 0&d''\end{pmatrix},
   $$

   $d',d''$ 是两格所在的方阵的行的 $d$，与顶点族横向的那一对同型。这一对里增长的是两格的系数同号的方向。平面族在通道 $\mathcal C_{p,k,s}$ 里（$k$ 是 $(a,a')$ 所在的列，$s$ 取使通道的 $w$ 是第 2 条异号方向的那个符号），这一对就是通道的 $(\alpha,\beta)$，第 2 条异号的方向就是通道的 $w$。由「从顶点到根的通道」第 3 条（对切向量同样成立），沿 $\alpha$ 的累计乘子恰是沿 $w$ 的乘以 $\prod_sf_s$，$f_s$ 里的 $\beta/\alpha$ 取切向量的值。$c\ge0.55$ 时，从 $x_t\ge x_*$ 的第一拍起 $\lvert\beta/\alpha\rvert\le1$ 不变，于是每拍 $f\ge c$（当拍是第 $p$ 行）或 $f\ge1$（否则），这一对的较大奇异值不小于 $(x_t/x_0)\,c^{\,t-\bar t_x(t)}\prod_{s\le t}(1+y_s)$，几乎必然其增长率的下极限不小于 $\tfrac13\ln c+\ln\bigl(1+\sqrt{2c-1}\bigr)>0$；较小的奇异值几乎必然比任何指数都快地收缩。
4. 沿族的方向。乘子是 $d_p\chi'(y)$，$\chi'(y)=2(1-y^2)/(1+y^2)^2\le4(1-y)$，所以它也几乎必然比任何指数都快地收缩。

所以 $c\ge0.55$ 时平面族有两个失稳的方向（朝顶点族一个、朝根标架一个），四个中性的，三个收缩得比任何指数都快的。$\tfrac12<c<0.55$ 时第 3 条的增长只有数值证据（下一节）。

证明。在 $\mathsf K=y\,e_{aa'}$（去相干之后）处把 $\widehat\Theta$ 线性化：分母 $1+\lVert\mathsf K\rVert^2$ 对横向的一阶变化为零；余子式矩阵的一阶部分是 $(\operatorname{cof})_{cc'}=\epsilon_{cab}\epsilon_{c'a'b'}\,y\,\dot{\mathsf K}_{bb'}$（$\dot{\mathsf K}$ 是横向的扰动，$\{a,b,c\}$、$\{a',b',c'\}$ 各取遍三个指标），只在与 $(a,a')$ 在 $\mathsf K$ 里不同行也不同列的四格之间，把 $(b,b')$ 与 $(c,c')$ 配成一对：这一对与 $(a,a')$ 同在一个置换图样上。所以一对的矩阵是 $\tfrac2{1+y^2}\bigl(\begin{smallmatrix}1&\sigma y\\ \sigma y&1\end{smallmatrix}\bigr)\operatorname{diag}(d',d'')$，$\sigma=-\epsilon_{abc}\epsilon_{a'b'c'}$：偶置换图样上 $\sigma=-1$，奇置换图样上 $\sigma=+1$。同行同列的四格没有余子式的一阶项，每拍乘以 $2d_e/(1+y^2)$。平面族自己每拍乘以 $x'/x=2d_p/(1+y^2)$，相除即得各式。第 1 条：$\liminf_tx_t\ge x_*>0$，$x_t\le1$，又几乎必然 $\bar t_e(t)/t$、$\bar t_x(t)/t\to\tfrac23$。第 2 条：偶置换图样上三格的 $d$ 相同，矩阵在 $(1,\mp1)$ 上对角，本征值相对于平面族的因子是 $1\pm y$；$\liminf_ty_t\ge\sqrt{2c-1}$ 给出增长。收缩：第 $p$ 行连续当拍时 $x\mapsto\chi(x)$，而 $1-\chi(x)=(1-x)^2/(1+x^2)\le(1-x)^2$，所以从 $x\ge x_*$ 起连续当拍的第 $j+1$ 拍有 $\ln(1-y)\le2^{j}\ln(1-x_*)$。对任给的 $N$，把每一拍的 $2^{j}$ 换成 $2^{\min(j,N)}$，它是最近 $N+1$ 拍的行的函数，由有限马尔可夫链的强大数律，平均值趋于平稳时的期望；平稳时“第 $p$ 行已连续当拍 $j$ 拍再加一拍”的概率是 $\tfrac16\,2^{-j}$，所以期望不小于 $\tfrac16(N+1)$。于是 $\tfrac1t\sum\ln(1-y_s)$ 的上极限不超过 $\tfrac16(N+1)\ln(1-x_*)$，$N$ 任意。第 3 条：在 $v_\pm=(1,\pm1)$ 下，当拍是第 $p$ 行时这一对乘以 $c\operatorname{diag}(1+y,1-y)$，否则乘以 $\tfrac1c\operatorname{diag}(1+y,1-y)\,K$，$K$ 同「顶点族的横向」（都已除以平面族的因子），这就是通道里 $(\alpha,\beta)$ 的一拍。记 $\varsigma=\lvert\beta/\alpha\rvert$：第 $p$ 行当拍时 $\varsigma'=\varkappa(y)\varsigma$；否则 $\varsigma'\le\varkappa(y)\varphi(\varsigma)$，$\varphi(1)=1/c$，而 $y=cx\ge\sqrt{2c-1}$ 给出 $\varkappa(y)\le\varkappa(\sqrt{2c-1})\le c$，后一个不等式即 $\sqrt{2c-1}\ge(1-c)/(1+c)$，在 $c\ge0.55$ 时成立（左边递增、右边递减，$c=0.55$ 时约为 $0.316$ 与 $0.290$）。所以 $\varsigma\le1$ 不变；这时 $\lvert\alpha\rvert$ 每拍至少乘以 $c(1+y)$ 或 $\tfrac1c(1+y)\cdot\tfrac12\bigl((1+c)-(1-c)\bigr)=1+y$。较大的奇异值不小于从 $v_+$ 出发的 $\lvert\alpha_t\rvert$；行列式每拍是 $c^2(1-y^2)$ 或 $(1-y^2)/c$，较小的奇异值是行列式除以较大的，不超过 $(x_t/x_0)\,c^{\,2(t-\bar t_x)-t}\prod(1-y_s)$，由第 2 条的论证比任何指数都快地收缩。$\tfrac13\ln c+\ln(1+\sqrt{2c-1})$ 随 $c$ 递增，$c=0.55$ 时约为 $0.075$。第 4 条：$1+y\le2$，$(1+y^2)^2\ge1$。

## 数值（`NUM`）

- 平面族的完整谱：随动坐标里，底轨道按平面族的一维映射精确迭代，九维的切映射按一拍的精确导数推进，QR 分解。$c=0.6$：八千拍两次运行是 $0.514,\ 0.487$，四个绝对值不超过 $0.008$ 的，三个在 $-2.8$ 与 $-3.1$ 之间；十万拍（舍去开头一千拍）是 $0.514,\ 0.487$，四个不超过 $0.005$ 的，三个在 $-2.8$ 与 $-3.1$ 之间。$c=0.8$：$0.619,\ 0.613$，四个不超过 $0.004$ 的，三个在 $-5.0$ 与 $-5.2$ 之间。第二个与同一次运行的 $\tfrac1t\sum\ln(1+y_s)$ 一致（$0.4867$ 与 $0.6135$）；两者之差是 $\ln f$ 沿底轨道的时间平均。只迭代根标架那一对（一百万拍，两个种子）：$c=0.6$ 是 $0.513$，$\tfrac1t\sum\ln(1+y_s)$ 是 $0.4877$，差 $0.025$；$c=0.8$ 是 $0.618$ 与 $0.6138$，差 $0.0045$；$c=0.505,\ 0.52,\ 0.54,\ 0.55$ 时这一对的增长率是 $0.433,\ 0.448,\ 0.467,\ 0.475$。中性的四个随拍数减小，与指数为零相符。三个负的数不是指数的估计：由上一节第 2 至 4 条，它们在精确的算术里是 $-\infty$；浮点下 $x$ 在第 $p$ 行连续当拍时舍入到恰好为一，切映射在那里的值由舍入误差定出，换一种实现，其中一个直接是 $-\infty$。
- 半径（量子比特族，第 5 条）：$c=0.6,\ 0.8$ 各四个随机的初态、二十万拍，后十万拍里半径的最小值与 $x_*$（$0.745356$ 与 $0.968246$）的前三位相同，最大值在浮点下等于一；$c=0.45$ 时最小值在 $0.004$ 与 $0.014$ 之间，$c=0.4$ 时在 $10^{-8}$ 到 $10^{-6}$ 的量级，最大值仍在浮点下等于一。
- 各族之内的去向：在随动坐标里迭代，每拍把 $\mathsf K$ 正交投影回族所在的子空间（族在随动坐标里不变，投影只去掉舍入误差；不投影时横向失稳的族几十拍内就被舍入误差带出族）。“贴近根标架”指系数平方和落在某一个奇置换图样之外的份额低于 $10^{-6}$。$c=0.6$ 三万拍、每类六个样本，$c=0.8$ 四万拍、每类四个样本：
  - 九维、五维、四维的族：全部贴近根标架（各自所含的那一个）。
  - 根标架族：留在族内，就是 J.5 的根标架上对角的态。
  - 顶点标架族（只迭代四个本征值，各六十个样本、两万拍）：最大本征值单重的态全部落到最大本征向量的顶点族；最大的两个本征值相等的态全部落到平面族（这时两个本征值永远相等，是表里第一类二维的族）。本征值的大小次序逐拍保持（手工推导：由「六个标架上的本征值」的等价写法，每个本征值的像是它自己的递增函数）。
  - 六维的族：与其余的不同，去向分两种，两种所占的比例随初态的抽法而变（几种抽法下，贴近根标架的占四成到三分之二）。$c=0.6$ 走三万拍与十五万拍、$c=0.8$ 走十万拍：一部分样本早早贴近根标架后一直留下；其余的一直没有，与族里所含的四个大六边形族之一的距离（相对的平方）在 $10^{-19}$ 以下到 $10^{-1}$ 的量级之间反复起落。两种去向可以由最大本征向量分辨。记那条根线为 $r$，看最大本征向量在 $r$ 的根标架里另三个根向量上的分量：贴近根标架的样本，最大本征向量是 $r$ 本身，或是那三个根向量之一；其余的样本，最大本征向量与 $r$ 正交，三个分量的绝对值各不超过另两个之和（舍去开头三分之一之后每一次记录都如此），约一半的时间离最近的一条顶点线不到 $1^\circ$。后一种样本的最大本征向量所在的区域，就是镜面 $r^\perp$ 上的“顶点—顶点—顶点”三角形；$\eta$ 很小时那里的平稳分布见 [J.5.2](appendix-j-s05-s02-klein64-slow-diffusion.md#sec-klein64-slow-diffusion)。
  - 大六边形族：族内没有根标架。这一族的一拍与 $\eta$ 很小时的平稳分布见 [J.5.2](appendix-j-s05-s02-klein64-slow-diffusion.md#sec-klein64-slow-diffusion)，本页不做数值。
  - 量子比特族与过球心的圆盘：方向大部分时间贴着三条轴之一（平面族），时而换轴，与第 3 条的方向公式一致。

## 尚未证明的部分

- 非线性的不变集没有分类：凸的不变集只定出了线性包（「线性的不变族只有这些」第 3 条），集合本身没有分类，已知其中有不是 $\operatorname{Fix}(H)$ 的（同一段第 4 条）。
- 对超临界区间 $2^{-3/2}<c<1$，半径的长时间分布仍有待确定。
- 平面族：$\tfrac12<c<0.55$ 时根标架那一对的增长只有数值；两个失稳方向的增长率是否存在（时间平均是否收敛）没有证明，只有上下界；$c\le\tfrac12$ 时没有讨论。
- 各族之内的去向大多只有数值：九维的族就是全体单叶的态，$\eta$ 不超过 J.5.2 的 $\eta_{**}$ 时，勒贝格几乎所有的态几乎必然趋于某个根标架已经证明（[J.5.2](appendix-j-s05-s02-klein64-slow-diffusion.md#sec-klein64-mixed-initial-states)）；其余的 $\eta$ 下九维的族，以及五、四维的族是否几乎必然趋于所含的根标架，顶点标架族是否几乎必然趋于顶点族（「顶点族的横向」第 5 条只给出标架内两个方向在线性化里的收缩），六维的族里哪些态不趋于根标架、它们长时间停在哪里，都没有证明；大六边形族之内的去向本页没有讨论（$\eta$ 很小时见 J.5.2）。
