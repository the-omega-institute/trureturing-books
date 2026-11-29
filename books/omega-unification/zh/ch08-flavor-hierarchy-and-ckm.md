# 第八章 轮换破缺、汤川层级障碍与夸克混合重构 {#sec-ch08}

> “保护三代整齐列队的对称，必先死去，质量与混合才得以诞生；但草率地砸碎它，只会撞上一堵又一堵精密的禁行高墙。”

如果[第七章](ch07-chiral-three-generations.md)是十九点贝伦德球壳的胜利序曲——坐标三循环把五种超荷的三个轻模锁进等重排列——那么本章直面的就是第三问前半程的残酷逆转：**各代粒子的质量层级与夸克混合究竟从何而来？**

自然界的费米子味谱绝不温和：顶夸克与底夸克在 $1\,\mathrm{TeV}$ 处的质量比逾四十，粲夸克与顶夸克之比压低至 $0.00361$，上型夸克与带电轻子的总范数比超过 $84.98$，而夸克混合矩阵 $V_{\mathrm{CKM}}$ 既远离单位阵又携带着不可消去的 CP 破坏相角。把这些冰冷的实验事实直接塞回十九点球壳，一场系统性的淘汰赛随即展开：精确的三重轮换强制 CKM 退化为置换阵；单希格斯局域顶角、任意站点密度势、七轨道非负权与单腿输运顶角逐一被区间证书击穿；三腿八系数输运虽能在单枚零点上拟合全部九个带电费米子质量与完整 CKM，却在重块耦合、真空四次迹和跨三零点检验上暴露出毁灭性的反噬。

在废墟之上，正向构造同样清晰浮现：电弱单态六面相位、二十八圈镜像三角、两边界站点五次脉冲与跨七零点精确到 $10^{-11}$ 的有限有理响应 $(I + T^{16})^{-1}$。同时，Lean 内核冻结的有理凯莱正交性与复格拉姆幺正扩张定理，则给折叠维数、四步有理牛顿逼近与跨零点固定矩阵刚性立下了不可撼动的代数界碑。

## 8.1 精确三重轮换障碍与定量破缺下界 {#sec-ch08-cyclic-obstruction}

在讨论任何具体汤川机制之前，先给十九点球壳的三重轮换写一张精确的几何体检单。

::: {.definition #def-ou-ch08-cyclic-rotation title="十九点球壳坐标轮换、六条三点轨道与希尔伯特—施密特对易子度量"}
定义十九点贝伦德球壳上的空间坐标循环置换 $P : (x, y, z) \mapsto (y, z, x)$。它在球壳上唯一固定极点 $(17, 17, 17)$，并将余下十八个站点精确划分为**六条互不相交的三点轨道**。在三维左手夸克代空间中，记带相位的三阶轮换生成元为

$$
T e_i = z_i e_{i + 1 \bmod 3}, \qquad |z_i| = 1 \quad (i = 0, 1, 2),
$$

于是 $T^3 = (z_0 z_1 z_2) I$，其三个本征值为同一单位数的三个互异立方根。对任意 $3 \times 3$ 复矩阵 $X$，定义轮换平均投影（掐对角算子）

$$
\mathcal{E}(X) := \frac{1}{3}\bigl(X + T X T^* + T^2 X T^{*2}\bigr).
$$

在 $T$ 的本征基中，$\mathcal{E}(X)$ 精确提取 $X$ 的对角元；由于三个互异单位立方根两两之间的弦长恒等于 $\sqrt{3}$，希尔伯特—施密特对易子范数满足精确恒等式

$$
\|[T, X]\|_{\mathrm{HS}} = \sqrt{3}\,\|X - \mathcal{E}(X)\|_{\mathrm{HS}}.
$$

:::

由此立刻落下第一道铁律（[三代轮换与混合推导](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-三代轮换与质子选择定则.md)）：

1. **未破缺轮换锁死置换型 CKM**：若一支希格斯双重态在轮换下只乘单一相位，且上下型汤川顶角均保持 $T$ 对称，则作用于共同左手代空间的厄米质量平方阵 $H_u = Y_u Y_u^*$ 与 $H_d = Y_d Y_d^*$ 均与 $T$ 对易（右手味旋转与希格斯相位在乘积中精确抵消）。两矩阵遂在 $T$ 的三条本征线上同时对角化。只要质量非简并，**不论三条边相位 $z_i$ 取何值，CKM 矩阵都只能是置换与相位的乘积**，绝无真实代际混合。
2. **连通混合图的共同相位定理**：更一般地，只要上下夸克质量均非简并，任何同时保持 $H_u, H_d$ 的左手幺正变换在各自质量基中必为对角相位阵，记作 $d_i, e_j$，于是 $d_i V_{ij} = V_{ij} e_j$。一旦由非零 $V_{ij}$ 构成的二部图连通，所有相位必须完全相等——**在已混合的轻夸克上，任何精确左手对称都只能退化为世代共同的整体相位**。特别地，一个连续 $SU(2)$ 时钟若同时保持两套固定汤川，因 $SU(2)$ 的连续一维特征标全为平凡，它对轻夸克只能作平凡作用。

一个有限投影实验可以直接比较三代的相位。取十九点壳上十二条钟边的关联矩阵，在每个相对钟相投影到它的三个边零模。用第 2,346,312 至 2,346,534 个正零点依次给两只钟定相，再从末点沿短弧闭合。区间复算得到，投影乘积在三个轮换扇区的相位因子都是 $-1$。共同负号在任意两代的相对相位中抵消。若把同一圈改用 29 个等距相位采样，从负半步起算，第一个扇区读为正号，另外两个仍为负号。判断代际相位差时，采样步长也是实验条件。[钟边投影与连续零点区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/f8611fe22351246e440ec46fbd47195c393f3063/experiments/ch39-omega-research/replay/ch39-clock-kernel-geometric-phase.py)

三个内站的场也能通过原有关联矩阵激发这些零模。用一个钟相产生边振幅，再投影到另一个钟相的零模上，把此映射记为 $S$。任一非零相对钟相跳变都能激发三个模式。若质量矩阵取为 $SKS^\dagger$，其中 $K$ 是内站上任意固定正定矩阵，则可用零点检验这一选择。取编号 2,346,312、2,346,344、2,346,376、2,346,408。区间复算给出，三个质量之和除以其几何平均数，在四处的最大值至少比最小值高 11.061%。这个比值消去了质量单位，而本章采用的上型、下型夸克质量窗只容许约 3.293% 和 2.553% 的变化。即使两部门各自选取 $K$，这个固定站源机制仍无法跨四处重现质量窗。[四个零点的质量比例检验](https://github.com/the-omega-institute/trureturing-experiments/blob/fec2df2df7390847b5a94092cdf6cc86b0d4b573/experiments/ch39-omega-research/replay/ch39-clock-jump-four-mass-shapes.py)

把两个四维算子压缩到同一个三维超平面时，它们在压缩前彼此对易，会给出一条更强的限制。设这个超平面为 $W=n^\perp$。在两个厄米算子的共同本征基中，逐个调整基向量的相位即可让 $n$ 的分量全为实数。两算子在这个基下都是实对角阵，$W$ 也有实正交基。压缩后，上下型质量本征基因而都可取实。质量非简并时，有向混合量 $J=\operatorname{Im}(V_{11}V_{22}\overline{V_{12}V_{21}})$ 必为零。这个论证同样适用于复超平面。

允许增加站点后，两个可交换母算子能产生多大的混合？给定任意两个正定三代质量矩阵 $A,B$，只须五个站点，就能把站点上的两个正对角矩阵压缩到同一三维轻空间，分别得到 $A,B$。先从每个目标扣去一个小的正标量，记余项为 $A',B'$，设 $S=A'+B'$、$L=\|S\|_{\mathrm{op}}$。在 $S^{-1/2}$ 缩放的坐标里，两项之和为单位阵，因而可以在同一组基底中对角化。将这三个方向变回原坐标，除以 $\sqrt L$，三个站点对范数的贡献就是 $S/L$。它已有一个特征值等于一，补足范数所需的 $I-S/L$ 至多秩二，另外两个站点便够用。把扣去的标量加回每个站点即可。结合四站的超平面障碍，五是实现任何给定非零 $J$ 目标的最少站数。若 $A+B\le I$，两组母值都可选在 $(0,1)$ 内。

**第二个轻重耦合方向（手工推导）。** 即使站点数够用，压缩所得的 CP 混合也受轻空间通往重空间的耦合限制。令 $P$ 为轻空间 $W$ 上的正交投影，$Q=I-P$，并记对易母算子 $\widehat A,\widehat B$ 的轻重块为 $X=Q\widehat A|_W$、$Y=Q\widehat B|_W$。将两块横向拼接为 $L=(X\ \ Y)$，以 $\sigma_2(L)$ 记其第二奇异值，秩不足二时取零。由母算子对易可得 $C=[A,B]=Y^*X-X^*Y$，且

$$
\sigma_{\min}(C)\le \sigma_2(L)^2.
$$

无重空间时 $C=0$。否则取 $L$ 的第一左奇异方向，把两个块的输出各自拆成该方向与其正交余项。第一方向对 $C$ 的贡献至多秩二，在三维轻空间中必有零向量。记余项块为 $X_\perp,Y_\perp$。在任一单位向量 $v$ 上，余项对 $-iC$ 的期望值是 $\|(X_\perp+iY_\perp)v\|^2/2$ 与 $\|(X_\perp-iY_\perp)v\|^2/2$ 之差。两项都在 $[0,\sigma_2(L)^2]$ 内，所以余项的算子范数至多为 $\sigma_2(L)^2$。沿第一方向贡献的单位零向量应用此界，便得到上式。

对于两套非简并质量平方谱，记各自三个正谱隙的乘积为 $\Delta_A,\Delta_B$。由 $|\det C|=2\Delta_A\Delta_B|J|$，可得 $2\Delta_A\Delta_B|J|\le \sigma_1(C)\sigma_2(C)\sigma_2(L)^2$。因此可用的重空间即便超过一维，若两种耦合仍只通往同一条重方向，$J$ 也必为零。五站算例可在谱隙保持分离时使 $|J|$ 与 $\sigma_2(L)^2$ 同阶。[Jarlskog 的对易子不变量](https://doi.org/10.1103/PhysRevLett.55.1039) · [可复算的五站算例](https://github.com/the-omega-institute/trureturing-books/issues/1823#issuecomment-7238122058)

对站点规定旋转，还要说明轻空间是否随旋转保持不变。设旋转仅循环三个站点、固定其余站点，并要求两组母矩阵在站点基底中对角且在循环上取常值。五站只有两个固定站，其投影的公共正交补给两组质量矩阵留下一条共同本征线。六站可把上述三个对角化方向放在三个固定站，用三循环容纳补足范数的两行。若还要求轻空间在旋转下不变，非零 $J$ 迫使旋转在轻空间上是标量；两个非平凡特征空间都只有一维，故三代只能落在平凡特征空间。它含每个固定站和循环上的一条均匀线，共有 $N-2$ 维。要有五个有效坐标，物理站点便至少需要七个，且七站恰能实现。三个最少站数分别依赖这些几何条件。构造中的轻空间和母值都随给定质量矩阵选择。 [同一轻空间的构造与站数下界](https://github.com/the-omega-institute/trureturing-experiments/blob/ba92cd4b7b42fa78490a36e7a64d1411c9cf555c/experiments/ch39-omega-research/replay/ch39-commuting-flavor-sites.md)

若两个四维算子只须各自与同一轮换对易，质量谱还能留下多少相位自由？取一个固定点和一个三点轨道，在特征标基中写 $P=\operatorname{diag}(1,\omega,\bar\omega,1)$，其中 $\omega=e^{2\pi i/3}$。取 $n=(e_4+e_2+e_3)/\sqrt3$，令 $B$ 交换 $e_1,e_4$、固定 $e_2$、把 $e_3$ 变为 $-e_3$。上型算子取 $A_u=2I+B$。下型算子取 $A_d=D_t A_u D_t^*$，其中 $D_t=\operatorname{diag}(e^{it},1,1,1)$。两算子均正定且与 $P$ 对易。$D_t$ 固定 $n$，所以两者压缩到同一个 $W$ 后仍有相同的谱。具体地，$B$ 交换正交单位向量 $n,Bn$，在它们的正交补上各余一条本征值为 $-1,+1$ 的线。因此 $B$ 压缩到 $W$ 后的中间本征线由 $Bn$ 张成，两套质量平方均为 $(1,2,3)$。

基向量 $e_1$ 在中间本征线上的权重为 $|\langle e_1,Bn\rangle|^2=1/3$。由 $\langle e_1,Be_1\rangle=0$，其余两条线的权重也各为 $1/3$。在按质量递增排列的上型基中，可选相位使 $e_1$ 的三个坐标相等。相应下型基由 $D_t$ 作用得到，故 $V_{ij}=\delta_{ij}+(e^{it}-1)/3$。在 $t=0$ 处，$V=I$。在 $t=\pm2\pi/3$ 处，九个模平方均为 $1/3$，而 $J=\pm\sqrt3/18$。这组四站点算例固定了质量谱、轮换和压缩空间，调节的是两算子的相对相位。轮换会把 $W$ 送到另一个超平面。真实壳层须给出选择轻空间与相对相位的物理规律。

这两套质量基若测量同一个态，哪些上型概率 $p$ 与下型概率 $q$ 能够同时出现？先固定四站算例的任意相位 $t$。将密度矩阵分解为 $\rho=XX^*$，记 $X$ 的三行为 $x_j$，则 $p_j=\|x_j\|^2$。在下型基中，$V^*X$ 把每一行都平移同一个向量 $h=(e^{-it}-1)\sum_j x_j/3$，故 $q_j=\|x_j+h\|^2$。以下手工推导只须搜索平移长度 $r=\|h\|$。

若 $e^{it}=1$，恰好 $p=q$ 可达，振幅 $\sqrt{p_j}$ 就给出纯态。其余相位下，$r=0$ 时三行之和为零。此时恰好要求 $p=q$ 且三条长度 $\sqrt{p_j}$ 能闭合成三角形，允许退化。取其有向边为复振幅就得到纯态。对 $r>0$，令 $u=h/r$。在实内积 $\operatorname{Re}\langle\cdot,\cdot\rangle$ 下，写 $x_j=d_j u+v_j$，其中 $v_j$ 与 $u$ 正交。记横向向量之和的长度为 $K$。将两次范数读数相减，再对三行求和，得到
$$
d_j=\frac{q_j-p_j-r^2}{2r},\qquad
\ell_j=\sqrt{p_j-d_j^2},\qquad
K=\frac{3r}{2}\left|\cot\frac{t}{2}\right|.
$$
只取三个根号都有意义的 $r$。由归一化得 $\sum_j d_j=-3r/2$。另一方面，$\sum_j x_j=3ru/(e^{-it}-1)$，故横向向量 $v_j$ 的长度为 $\ell_j$，其和必须等于 $(3r/2)\cot(t/2)\,iu$，长度为 $K$。

于是，正长度 $r$ 可行当且仅当 $\ell_0,\ell_1,\ell_2,K$ 中的最大值至多占总长的一半。必要性来自三角不等式。反过来，满足此条件的四条非负边长能在平面内闭合。在 $\mathbb C^2$ 中选一个实平面，使它与 $u$ 实正交且包含 $iu$，再旋转闭合图形，使前三边之和等于指定向量。取这三边为 $v_j$，加回 $d_j u$ 就重建了一个秩至多二的共同态。若用纯态，横向只剩实直线 $\mathbb R\,iu$，故还须且只须某组符号满足 $|\sum_j\varepsilon_j\ell_j|=K$，其中 $\varepsilon_j\in\{-1,1\}$。对一对可达读数，若所有可行的 $r$ 都排除纯态，则最小秩为二。[非负边长的平面闭合定理](lean:D5/S3/Geometry/Polygons/BalancedPlanarClosure.result)

如何找齐正的纯态半径？令 $\lambda=r^2$，将四条边长的平方都乘以 $4\lambda$，得到 $D_j=4\lambda p_j-(q_j-p_j-\lambda)^2$（$0\le j<3$）和 $D_3=9\lambda^2\cot^2(t/2)$。记 $A=D_0+D_1-D_2-D_3$、$B=D_0D_1$、$C=D_2D_3$，则只须检验六次方程
$$
\frac{(A^2-4B-4C)^2-64BC}{\lambda^2}=0 .
$$
分子是八个带符号和 $\sqrt{D_0}\pm\sqrt{D_1}\pm\sqrt{D_2}\pm\sqrt{D_3}$ 的乘积。由 $\sum_j(q_j-p_j)=0$ 得 $A(0)^2=4B(0)$，而 $C$ 含因子 $\lambda^2$，故分母可以约去。每个使全部 $D_j\ge0$ 的正根都给出纯态半径 $r=\sqrt{\lambda}$。

若纯态判据无解，混合态只须检验一个半径 $U=\min_j(\sqrt{p_j}+\sqrt{q_j})$。事实上，每个根号都要求 $|\sqrt{p_j}-\sqrt{q_j}|\le r\le\sqrt{p_j}+\sqrt{q_j}$。若有正的可行半径，取其中最大者，正端点处的条件闭合。若它小于 $U$，稍增 $r$ 仍在根号的共同定义域内，因此四边中必有一边等于另三边之和，否则严格不等式会保持。这种共线闭合已经给出纯态。因此，排除纯态后，恰在 $U>0$ 且 $U$ 通过上述四边检验时最小秩为二，其余读数不可达。[六次式、端点判据与精确算例](https://github.com/the-omega-institute/trureturing-books/issues/1649#issuecomment-7235260192)

哪些相位能迫使制备混合？在 $t\equiv\pi\pmod{2\pi}$ 处，$K=0$。在正端点 $U$ 又有一条 $\ell_j=0$。若四边能闭合，余下两边必等长，仍可沿直线闭合。故此相位的每对可达读数都能由纯态实现。每个满足 $\sin t\ne0$ 的相位都能强制秩二。取 $\rho=\operatorname{diag}(1/2,1/2,0)$，记 $b=(e^{it}-1)/3$，则 $q_2=|b|^2$，$q_0=q_1=(1-|b|^2)/2$。例如在 $t=\pi/2$，$q=(7,7,4)/18$。上型读数中的零排除了第三行列，下型读数便能辨认余下的相干元。

这个零读数何时是唯一辨认混合态所必需的？固定任意两个带标号的三维质量基，设换基矩阵为 $V$，两套概率来自同一秩二态。以下是双基读数的手工推导。若 Jarlskog 不变量 $J\ne0$，六个读数中只要有一个为零，便唯一确定制备。设 $p_a=0$，余下两个指标为 $r,s$。正性给出 $\rho_{ai}=0$，唯一待定元是 $z=\rho_{rs}$ 及其共轭。令 $\gamma_j=\overline{V_{rj}}V_{sj}$，则

$$
q_j-\sum_i p_i|V_{ij}|^2=2\operatorname{Re}(\gamma_j z).
$$

任取两个不同的下型指标，去掉因子 $2$ 后，关于 $\operatorname{Re}z,\operatorname{Im}z$ 的实行列式绝对值就是 $|J|$。解得的 $z$ 也给出了归一化零概率读数的可达性判据：$|z|^2\le p_rp_s$，其中等号给秩一，严格不等给秩二。若零在 $q$ 中，交换两基即可。[三维酉矩阵的带符号四元组恒等式](lean:D5/S3/Quantum/Gauge/CKMFlavorJarlskog4D.jarlskogQuartet_unitary_universal)

反过来，若六个读数皆正，取单位向量 $w$ 张成 $\ker\rho$，令 $d=V^*w$。没有一个测量基向量落在核中，故 $w,d$ 各至少有两个非零坐标。取这样的坐标 $w_r,w_s,d_j,d_k$，写 $h_{ij}=\bar w_i V_{ij}d_j$。乘积 $h_{rj}h_{sk}\overline{h_{rk}h_{sj}}$ 的虚部为 $\pm |w_rw_sd_jd_k|^2J$，故至少有一个 $h_{i\ell}$ 非实。令 $P_i,Q_\ell$ 为相应的两个基投影。$H=i[P_i,Q_\ell]$ 在两基中的对角线均为零，而 $w^*Hw=-2\operatorname{Im}h_{i\ell}$。选取 $H$ 的正负号使此量为正。$\det(\rho+\varepsilon H)$ 在零点的导数是 $\rho$ 的两个正特征值之积乘以 $w^*Hw$。这两个特征值由连续性保持为正，故充分小的 $\varepsilon>0$ 给出同读数的正定态。

当 $J=0$ 时，每对可达读数都有纯态实现。此时可将 $V$ 的行列调相为实。若有一行全非零，先把它调为实，再利用所有四元组的虚部为零，将其余各行分别调为实。若无此行，两个不同的二元支撑只交于一点，不可能对应正交行，故有一行只含一项，余下的二维酉块也能调为实。在这对实基中，任一实现态的实部都是实对称正半定见证。六维实对称矩阵空间中，两组对角线因共迹至多给五个独立约束。正定见证可沿一个非零的零读数方向移动至迹一正半定集的边界。于是总有秩至多二的实见证 $xx^T+yy^T$，而单位向量 $x+iy$ 在两基中给出相同概率。四站族的 $J=2(1-\cos t)\sin t/27$，所以在这个算例里，唯一辨认秩二态恰需 $\sin t\ne0$ 且至少一个读数为零。[双基推导与精确矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/1649#issuecomment-7241337261)

若一个通道的概率很小，两套精确读数还能隐藏多大的制备差异？在四站模型中固定 $t=2\pi/3$ 或 $t=-2\pi/3$。令 $D(\delta)$ 为两态在六个通道中逐项读数相同、且指定上型通道的共同概率 $p_0\le\delta$ 时，迹距离 $\|\rho-\sigma\|_1/2$ 的最大值。平方根尺度来自正性：二阶主子式给出 $|\rho_{10}|^2+|\rho_{20}|^2\le p_0(1-p_0)$。在这两个相位，调节基向量的相位可将换基矩阵化成傅里叶矩阵或其共轭。两态之差的对角为零，三个循环元之和也为零，故首行列中两个小相干元的差还约束了第三个。对这组基，手算得到近零区间的精确直径

$$
D(\delta)=\frac{\sqrt2+\sqrt6}{2}
\left(2\sqrt{\delta(1-\delta)}-\sqrt2\,\delta\right),
\qquad 0\le\delta\le\frac{1}{15+8\sqrt3}.
$$

例如，$\delta=1/51$ 时最大距离为 $3(1+\sqrt3)/17$，由一个纯态和一个秩二态达到。随着上限增大，距离首次达到一是在 $\delta=1/6$。可在上述傅里叶约定下取零对角厄米阵 $G$，置 $(G_{01},G_{12},G_{20})=(i,-2i,i)$。由 $G^3=6G$，其两个非零本征值对应的正交纯态投影为 $(G^2\pm\sqrt6\,G)/12$。它们的差与 $G$ 成正比，在两基中的对角均为零；首个概率都是 $(G^2)_{00}/12=1/6$。[各概率区间的锐界证明与等号态](https://github.com/the-omega-institute/trureturing-books/issues/1649#issuecomment-7241613512)

若转动下型质量基时保持制备不变，能把分开取得的读数拼在一起吗？在上述四站算例中固定上型基，令 $\mathbf1=(1,1,1)^T$。给定该基中的概率 $p$，再在两个已知的相位读出 $q(t_1),q(t_2)$，其中 $0,t_1,t_2$ 模 $2\pi$ 两两不同。以下是这个有限模型的手工推导。设 $\lambda=\mathbf1^*\rho\mathbf1/3$ 为态在方向 $\mathbf1/\sqrt3$ 上的概率，$z=\rho\mathbf1-\lambda\mathbf1$。展开 $V(t)^*\rho V(t)$ 的对角线，利用 $|e^{it}-1|^2=2(1-\cos t)$，得到

$$
q_j(t)-p_j=\frac{2}{3}\operatorname{Re}\bigl((e^{it}-1)z_j\bigr).
$$

从单位圆上的点 $1$ 指向 $e^{it_1},e^{it_2}$ 的两条弦不共线，所以每个通道的两次读数唯一确定 $\operatorname{Re}z_j,\operatorname{Im}z_j$。三组概率各自归一，故 $\sum_j z_j=0$。这样便能预言其余相位的读数。要判定这些读数是否来自同一制备，还须检验正性。

若三次曝光都有误差，怎样选相位才能稳健地读出一个通道？把参考相位也算作一次等权曝光。令 $x=(\operatorname{Re}z_j,\operatorname{Im}z_j)^T$，矩阵 $U$ 的第 $k$ 行为 $u_k^T=(\cos t_k,-\sin t_k)$。三次读数合成 $y=a\mathbf1+(2/3)Ux+e$，其中 $a=p_j-(2/3)\operatorname{Re}z_j$ 未知，$\|e\|_2\le\epsilon$。减去三个读数的均值相当于乘 $H=I-\mathbf1\mathbf1^T/3$。在这个仿射模型中，沿 $HU$ 的最弱奇异方向反演，误差最多为 $3\epsilon/(2\sigma_{\min}(HU))$，沿对应左奇异方向的噪声恰能取等。

因此应让两条正交方向都尽量容易测量。两奇异值的平方和为 $3-\|\sum_k u_k\|^2/3\le3$，较小者的平方至多为 $3/2$。取等要求三个单位向量之和为零，两两内积便都是 $-1/2$。反过来，选 $0,\pm2\pi/3$ 时，$U$ 的两列均值为零、互相正交且平方范数均为 $3/2$。于是直接用 $U^Ty$ 即可重建，最坏误差为 $\sqrt{3/2}\,\epsilon$；在参考相位固定时，只有这一对相位（次序任意）达到最优放大率。[共用参考读数的误差与正性取等算例](https://github.com/the-omega-institute/trureturing-books/issues/1649#issuecomment-7238249917)

若 $\lambda=0$，正性要求 $\rho\mathbf1=0$。若且唯若 $z=0$ 且三个 $\sqrt{p_j}$ 能围成三角形，此支可行，允许退化。必要性可由 $\rho=XX^*$ 的三行向量之和为零看出，反过来三条有向边就是纯态振幅。对 $0<\lambda\le1$，置 $w=z+\lambda\mathbf1$ 及 $d_j=3\lambda p_j-|w_j|^2$。此 $\lambda$ 的可行条件是三个 $d_j$ 都非负，且三个 $\sqrt{d_j}$ 能围成三角形。事实上，任何见证都使 $R=3\lambda\rho-ww^*$ 半正定，这是对 $\rho^{1/2}\mathbf1$ 应用柯西–施瓦茨不等式的结果。又有 $R\mathbf1=0$，故其格拉姆向量长度为 $\sqrt{d_j}$ 且和为零。反过来，取闭合的复平面边向量 $v_j$，则 $\rho=(ww^*+vv^*)/(3\lambda)$ 给出所需的对角线和行和。

因此，只须在 $0<\lambda\le1$ 上检验三个 $d_j\ge0$ 和三角不等式的多项式形式 $(d_2-d_0-d_1)^2\le4d_0d_1$。每组可行读数都有秩至多二的见证。在正 $\lambda$ 支，纯态存在的充要条件是某个可行 $\lambda$ 使所有 $d_j=0$，因为秩一时柯西–施瓦茨取等。[平面边长的冻结闭合定理](lean:D5/S3/Geometry/Polygons/BalancedPlanarClosure.result)

以两个 Fourier 相位 $t=\pm2\pi/3$ 为例。取 $p=(1,1,1)/3$，要求两处都读出 $q=(1+2v,1-v,1-v)/3$，其中 $0\le v\le1$。上式给出实向量 $z=(-2v,v,v)/3$。按 $0,1,2$ 编号，两行和之差给出 $v=\operatorname{Re}(\rho_{12}-\rho_{02})\le2/3$，因为二阶主子式要求 $|\rho_{ij}|\le1/3$。端点 $v=0,2/3$ 分别由 $\mathbf1/\sqrt3$ 与 $(-1,1,1)^T/\sqrt3$ 取得，混合二者便得到整个区间。区间内点的最小秩为二。纯态若给出 $v>0$，其非零行和向量 $\rho\mathbf1$ 为实，故可取实振幅 $\pm1/\sqrt3$，上面的差只能取 $0,\pm2/3$。

即使三对基各自都容许所给概率，三组读数也可能无法共用一个态。例如取 $v=17/25$，两处的 $q$ 都是 $(59,8,8)/75$。在任一 Fourier 相位，取该下型基中对角线为 $q$ 的对角态，便有均匀的上型读数。两套下型基也能一起给出这组 $q$。它们的第零个基向量内积的模为 $1/\sqrt3$。调相使内积为正后，沿两向量之和制备纯态，在两套基中第零个概率均为 $(1+1/\sqrt3)/2$，其余两个因交换对称而相等。这对应 $v=(1+\sqrt3)/4$。与 $I/3$ 混合可降至 $17/25$，而三组共用制备的上限为 $2/3$。[单变量判据与精确矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/1649#issuecomment-7238042900)

若三组读数相容，它们能否辨认出制备？在同一四站模型中，取 $F_{jk}=\omega^{jk}/\sqrt3$（$0\le j,k\le2$），写 $B=F^*\rho F$。三点 Fourier 基的第一列沿 $\mathbf1$，因而 $F^*V(t)F=\operatorname{diag}(e^{it},1,1)$。把各通道的概率合成一个复数，直接展开得
$$
\sum_{j=0}^2\omega^j q_j(t)= e^{-it}B_{01}+B_{12}+e^{it}B_{20},\qquad q(0)=p.
$$

两边乘以 $e^{it}$，右边成为关于 $e^{it}$ 的二次多项式。三个互异相位便确定三个系数。由于每组概率均为实数且和为一，这个复数也确定整组概率。于是全部相容制备恰为 $F B F^*$，其中 $B=C+\operatorname{diag}(x)$ 半正定，$\sum_j x_j=1$，而零对角厄米阵 $C$ 的非对角元已由读数确定。

正性有时能把缺少的对角元也完全确定。记 $m=\max_{|u_j|=1}(-u^*Cu)$。去掉共同相位后写 $u=(1,v,w)^T$。给定 $v$，选择 $w$ 使 $w(C_{02}+\bar v C_{12})$ 的实部最小，就只剩下一个圆周上的极值。

$$
m=2\max_{|v|=1}\left(\left|C_{02}+\bar v C_{12}\right|-\operatorname{Re}(C_{01}v)\right).
$$

下面手推 $m$ 是给 $C$ 补对角元所得半正定矩阵的最小迹。加上充分大的标量阵就能得到正定阵，而半正定且迹有界的矩阵构成有界集，故最小迹可取到，记一个极小矩阵为 $B_*$。在这个迹上，补对角元的仿射平面与正定锥不交，否则可减去小的正标量阵。分离两者的非零泛函 $\operatorname{tr}(Y\,\cdot)$ 可取在正定锥一侧有较大的值。沿锥缩放得 $Y\succeq0$ 及 $\operatorname{tr}(YB_*)=0$。平面包含全部无迹对角方向，故 $Y$ 的对角元相等，可归一为一。

对复相关矩阵上的实线性泛函 $X\mapsto-\operatorname{Re}\operatorname{tr}(CX)$ 应用三维相位格拉姆极大值定理，得 $m\ge-\operatorname{tr}(CY)=\operatorname{tr}B_*$。反向不等式来自每个相位向量都满足 $u^*B_*u\ge0$。[相位格拉姆极大值定理](lean:D5/S3/Quantum/Recovery/CommutingRandomUnitaryRecovery.phase_gram_max)

因此 $m>1$ 时无共同态。$m=1$ 时，任取一个取到极大值的 $u$，每个可行的 $B$ 都有 $u^*Bu=0$，正性迫使 $Bu=0$，故三个对角元唯一地等于 $x_j=-\bar u_j(Cu)_j$。$m<1$ 时，$B_*+(1-m)I/3$ 正定，沿两个独立的无迹对角方向作小扰动仍给出同一记录。

例如，各相位读数都均匀时 $C=0$，整个 Fourier 对角概率单纯形中的态都符合读数，秩一、二、三皆有。另一方面，取 $u=(1,1,-1)^T$，$B=(I-uu^*/3)/2$。它的秩为二且 $Bu=0$，故上述取等条件唯一确定它。在每个相位，其三个概率依次为 $4/9$、$(5+2\sqrt3\sin t)/18$ 和 $(5-2\sqrt3\sin t)/18$，全部严格为正。[补全构造与精确矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/1649#issuecomment-7238251495)

**共同相位幅值未知时的辨识（`ARGUED`）。** 记刚才的秩二态为 $B_{\mathrm{ref}}$。设读数来自相位 $0,\pm\alpha$，其中 $0<\alpha<\pi$。拟合时只知道两个下型相位互为相反数，幅值 $\beta\in(0,\pi)$ 未知。记上面的复读数为 $s_B(t)$，则 $s_{B_{\mathrm{ref}}}(t)=1/6+i\sin(t)/3$。用零相位读数和两次下型读数的平均值求和项，再用两次下型读数之差求差项，得到

$$
(B_{01},B_{12},B_{20})=\frac16(-k,1,k),
\qquad k=\frac{\sin\alpha}{\sin\beta}.
$$

由 $u^*Bu=2(1-k)/3$，正性要求 $k\leq1$。取等时 $Bu=0$，三个对角元都等于 $1/3$，故只有 $B_{\mathrm{ref}}$ 相容。对所有允许的 $k$，循环乘积 $B_{01}B_{12}B_{20}=-k^2/216$。任一纯态的这一乘积都是三个布居的乘积，因此相容态都为混合态。

当 $0<k<1$ 时，下面的一族补全证明 $\sin\beta\geq\sin\alpha$ 也是充分条件。

$$
B(k,h)=\frac16
\begin{pmatrix}
2+2h&-k&k\\
-k&2-h&1\\
k&1&2-h
\end{pmatrix},
\qquad |h|\leq\sqrt{1-k^2}.
$$

沿 $(0,1,1)^T$ 的本征值为 $(3-h)/6$。在正交补上，$6B(k,h)$ 的两个对角元为 $2+2h$ 和 $1-h$，行列式为 $2(1-h^2-k^2)$。区间的两个端点给出不同的秩二态，迹距离为 $2\sqrt{1-k^2}/3$。例如实际相位满足 $e^{i\alpha}=(4+3i)/5$ 时，取候选幅值 $\beta=\pi/2$ 得 $k=3/5$，两态的迹距离为 $8/15$，三组概率逐项相等。除 $\alpha=\pi/2$ 外，让幅值稍向 $\pi/2$ 移动就会出现这类歧义。实际幅值恰为 $\pi/2$ 时，读数同时确定幅值和 $B_{\mathrm{ref}}$。


**平均读数保持时的相位门槛（`ARGUED`）。** 设零相位的复读数为 $y$，两个相反相位的复读数为 $s_+,s_-$，并满足 $(s_++s_-)/2=y$。令 $D=(s_+-s_-)/(2i)$。若幅值为 $\beta\in(0,\pi)$，循环非对角元必为 $(-w,y,w)$，其中 $w=D/(2\sin\beta)$。当 $D=0$ 时，可行性等价于 $|y|\leq1/2$，且可取任一幅值。以下取 $D\ne0$。正性要求 $r=|y|<1/2$。令 $\ell=\operatorname{Re}(yD^2)/|D|^2$，则 $-r\leq\ell\leq r$。

交换 Fourier 坐标 $1,2$、取复共轭并翻转坐标 $0$ 的符号，保持三个循环非对角元。把一个可行矩阵与其变换平均，可以取对角元为 $(1-2t,t,t)$。若 $r<t<1/2$，对右下两行两列块取 Schur 补，正性恰好要求

$$
\sin^2\beta\geq\frac{|D|^2}{G(t)},
\qquad
G(t)=\frac{2(1-2t)(t^2-r^2)}{t+\ell}.
$$

当 $t=r$ 且 $\ell>-r$ 时，耦合向量在该块的零方向上有非零分量，故不可行。若 $r>0$ 且 $\ell=-r$，耦合向量在该块的像内，约去因子 $t-r$ 后所得 $G(t)=2(1-2t)(t+r)$ 也适用于该端点。$t=r=0$ 时整个右下块为零，同样排除 $w\ne0$。$t=1/2$ 时第零个布居为零，与 $w\ne0$ 冲突。于是可行幅值恰是满足 $\sin^2\beta\geq |D|^2/G_{\max}$ 的那些，其中 $G_{\max}$ 是 $G$ 在 $[r,1/2]$ 上连续延拓的最大值。写 $G(t)/2=(1-2t)[t-\ell-(r^2-\ell^2)/(t+\ell)]$ 可见 $G$ 在内部严格凹，比较两个端点，并在存在内部驻点时一并比较，即可确定最大值。

门槛取等时，任何正定补全都允许稍增 $|w|$ 而仍保持迹一，违反极大值。所以上面的最小迹判据给出唯一相容态。若 $D\ne0$，纯态恰要求 $\ell=-r$ 且 $|w|^2=(1-2r)r$。必要性来自纯态循环乘积与二阶主子式，取 $t=r$ 时右下块秩一，广义 Schur 补为零，故条件也充分。在门槛处，仅在 $\ell=-r$ 且 $r\geq1/6$ 时得到纯态，因为此时二次式 $G$ 在 $t=r$ 处最大。其余取等情形得到唯一秩二态。例如取 $y=5i/32$、$D=1/8$，最大点是 $t=5/16$，给出精确门槛 $\sin^2\beta=4/45$ 和唯一秩二补全。

若前三次曝光的相位均已校准，怎样用一次额外曝光读出剩下的两个 Fourier 布居自由度？假设在同一制备上可以先施加校准的相位掩模 $D_\theta=\operatorname{diag}(1,e^{i\theta},-1)$，再施加混合器 $H=V(\pi)$，最后按原顺序测量三个通道。令 $W=HD_\theta F$。从读数中减去已知的 $\operatorname{diag}(WCW^*)$，余量就是 $Mx$，其中 $M_{jk}=|W_{jk}|^2$。

手算只需两个通道。任意布居差都可唯一写成 $\delta=h(2,-1,-1)^T+k(0,1,-1)^T$。记 $c=\cos\theta,\ s=\sin\theta$，将 $W$ 前两行逐项取模平方，得

$$
\begin{aligned}
(M\delta)_0 &= (4/9-4c/3)h-(4\sqrt3\,s/27)k,\\
(M\delta)_1 &= -8h/9+(8\sqrt3\,s/27)k.
\end{aligned}
$$

系数矩阵的行列式为 $-32\sqrt3\,cs/81$。因此当且仅当 $\theta\notin(\pi/2)\mathbb Z$ 时，第四次曝光能辨认每一个制备：以均匀布居为原点解出 $h,k$，再补回 $C$ 即可。在每个例外角，第二行仍非零，恰有一个盲方向。沿该方向取充分小的非零布居差 $\delta$，则 $\mathbf1/3\pm\delta$ 给出两个正定态，四次读数完全相同。[精确矩阵复算与盲方向](https://github.com/the-omega-institute/trureturing-books/issues/1649#issuecomment-7238485270)

若前三次相位为 $0,+\beta,-\beta$，幅值 $0<\beta<\pi$ 未知，哪些记录能强制制备为满秩？先取 $\sin\theta\cos\theta\ne0$，让第四次曝光随幅值逐一确定候选态。把前三组有序概率编码成上面的复读数 $y,s_+,s_-$，记 $E=y-(s_++s_-)/2$、$D=(s_+-s_-)/(2i)$。对 $x=\cot(\beta/2)>0$，设循环元为 $(a,b,g)=(B_{01},B_{12},B_{20})$。在 $a e^{-it}+b+g e^{it}$ 中依次取零相位值、两侧平均值与差值，便得

$$
a+g=\frac{1+x^2}{2}E,\qquad
g-a=\frac{x+x^{-1}}{2}D,\qquad b=y-a-g .
$$

以这三元构成零对角厄米矩阵 $C$，从第四组概率 $r$ 解出布居 $v=M^{-1}(r-\operatorname{diag}(WCW^*))$。于是 $B(x)=C+\operatorname{diag}(v)$ 重现四组读数，迹为一，因为 $M$ 的每列之和为一。手工推导只剩正性一步。$K=xB(x)$ 的元素至多是三次多项式。令 $P=(x^2-\operatorname{tr}(K^2))/2$、$Q=\det K$，则该幅值可行当且仅当 $P\ge0$ 且 $Q\ge0$。事实上，$\det(tI+K)=t^3+xt^2+Pt+Q$ 在两系数非负时没有正根，而 $K$ 的负本征值必给正根。反向由非负本征值的乘积与两两乘积之和得到。故只需判定两个次数至多为六和九的实多项式的符号，连同根本身一起检查。在可行点，$Q>0$ 给秩三，$Q=0<P$ 给秩二，$P=Q=0$ 给秩一。

只要前三组读数并非全同，$E,D$ 中至少一个非零，故 $x\to\infty$ 时至少一个循环元无界。物理态的每个非对角元模长至多为 $1/2$。因此非空可行集有最大正元素，在这一点的态必奇异，否则正定性允许继续增大 $x$。**每份这样的可行记录都容许秩至多二的制备。** 若前三组全同，候选态与幅值无关，此时确可强制满秩，例如四组都均匀时唯一态为 $I/3$。幅值的歧义也可来自不同制备：当 $E\ne0$ 时，$a+g$ 区分任意两个不同的 $x$。若 $E=0$ 而 $D\ne0$，候选恰在 $x+x^{-1}$ 相同时重合，即两个幅值相等或互补。例如取 $\theta=\pi/3$、$y=1/6$、$E=1/1000$、$D=1/5$ 和 $r=(8,77,77)/162$，全部概率严格为正。正根隔离给出两个不相交的可行闭区间，分别含 $x=2/5$ 和 $x=5/2$，在 $x=1$ 处行列式为负。四个端点均为秩二，两段内部均为秩三。[精确区间、制备唯一性判据与四组读数复算](https://github.com/the-omega-institute/trureturing-books/issues/1649#issuecomment-7244971855)

若前三次相位为 $0,+\alpha,-\alpha$，只知道 $0<\alpha<\pi$，同一掩模能否辨认前面的秩二参考态 $B_{\mathrm{ref}}$？手工推导给出的充要条件是 **$\alpha=\pi/2$ 或 $\cos\theta=0$**。这里比较全部迹一正半定制备，候选制备可取自己的幅值 $\beta\in(0,\pi)$。即使确定了制备，$\alpha$ 与 $\pi-\alpha$ 仍给出同一记录。

令 $\eta=1-\sin\alpha/\sin\beta$。前三次读数使 $\eta$ 落在 $[0,1-\sin\alpha]$，并固定 $B-B_{\mathrm{ref}}$ 的三个循环非对角元为 $(\eta,0,-\eta)/6$。将它的对角线写成 $h(2,-1,-1)^T+j(0,1,-1)^T$。在第四次曝光中，仅非对角元的变化就给前两个通道带来 $(10,-2)\sqrt3\,s\eta/81$ 的概率差。代入上面的布居公式，把第一条通道方程加上第二条的一半，四组读数相等便要求

$$
-\frac{4c}{3}h+\frac{\sqrt3\,s}{9}\eta=0.
$$

当 $c=0$ 时，这条方程迫使 $\eta=0$。当 $\alpha=\pi/2$ 时，前三次读数已迫使 $\eta=0$。两种情形下，正性都给出 $Bu=0$，从而恢复 $B_{\mathrm{ref}}$。若 $c\ne0$ 且 $\alpha\ne\pi/2$，取

$$
h=\frac{\sqrt3\,s}{12c}\eta,\qquad j=\frac{3+c}{12c}\eta .
$$

代回两条通道方程，概率差都为零，第三条由归一化确定。这个补全记作 $B_\eta$。参考态的两个非零本征值均为 $1/2$，沿单位核向量 $u/\sqrt3$ 的期望从零升至 $2\eta/9$。在含此向量的本征基中展开行列式，得 $\det B_\eta=\eta/18+O(\eta^2)$。故每个充分小的正 $\eta$ 都给出同读数的正定态。例如取 $\theta=\pi/3$、$\sin\alpha=3/5$ 和 $\sin\beta=2/3$，这时 $\eta=1/10$，候选态的三个顺序主子式为 $23/60,17/144,673/216000$。 [可行幅值区间与四组概率的精确复算](https://github.com/the-omega-institute/trureturing-books/issues/1649#issuecomment-7244714873)

在 Fourier 相位，还可以数出实现同一对读数的纯态。先取 $t=2\pi/3$ 和 $D=\operatorname{diag}(\omega,1,1)$，直接相乘得 $iDVD=F$，其中 $F_{jk}=\omega^{jk}/\sqrt3$，指标从零起。基向量的相位不影响概率。负相位给出 $\bar F$，将态也取共轭便得到相同的可达读数。以下手工推导采用 $F$。在上型基中写密度矩阵 $\rho$，则 $p_j=\rho_{jj}$。把下型概率合成一个复数，由 $q_k=(F^*\rho F)_{kk}$ 得

$$
s=\sum_{k=0}^2 q_k\omega^{-k}=\rho_{01}+\rho_{12}+\rho_{20},\qquad q_k=\frac{1+2\operatorname{Re}(\omega^k s)}{3}.
$$

给定 $p$，这三个非对角元在纯态中的长度依次为 $a=\sqrt{p_0p_1}$、$b=\sqrt{p_1p_2}$、$c=\sqrt{p_2p_0}$。它们的相角是三个振幅的循环相位差，故纯态恰好给出平面点集

$$
\mathcal P_p=\{a e^{i\alpha}+b e^{i\beta}+c e^{-i(\alpha+\beta)}:\alpha,\beta\in\mathbb R\}.
$$

允许混合制备时，$s$ 的可达域恰为 $\mathcal P_p$ 的凸包。凸包中的点可由具有同一 $p$ 的纯态混合得到。反过来，正性迫使 $p_j=0$ 的整行整列为零。在余下的支撑上取 $S=\operatorname{diag}(\sqrt{p_j})$，则 $S^{-1}\rho S^{-1}$ 半正定且对角元全为一。对维数一至三的这类复相关矩阵，每个实线性泛函都在某个秩一相位矩阵上取到最大值。将这一结论用于 $s$ 在各方向的投影，凸包外的每个点都有一个投影超过纯态最大值，因而不可达。[相位格拉姆矩阵的极值定理](lean:D5/S3/Quantum/Recovery/CommutingRandomUnitaryRecovery.phase_gram_max)

特别地，均匀的 $q$ 对应 $s=0$，此时 $\operatorname{diag}(p)$ 总能实现读数。纯态可行当且仅当 $a,b,c$ 能首尾闭合成三角形，允许等号和零边。闭合后将三条边一起旋转，即可使三个方向角之和为零模 $2\pi$，零边的方向可以任取。将海伦公式的四个因子展开，并用 $p_0+p_1+p_2=1$，同一判据可写为 $(p_0p_1+p_1p_2+p_2p_0)^2\le 4p_0p_1p_2$。若三角不等式失效，最小秩恰为二。例如 $p=(1,8,8)/17$ 时最长边 $8/17$ 超过另外两边之和 $2\sqrt8/17$。在调过相位的上型基中，把向量 $(1,4,0)/\sqrt{17}$ 与 $(1,0,-4)/\sqrt{17}$ 等权混合，就得到所需的秩二态。

一般的 $q$ 也有一元纯态判据。若 $p$ 全正且不均匀，可循环移动上型指标而使 $b\ne c$。这只置换 $\rho_{j,j+1}$ 的三个求和项，因而保持 $s$。令 $w=e^{i\alpha}$、$u=e^{i\beta}$。相位方程为 $s-aw=bu+cw^{-1}\bar u$，与其共轭联立即得
$$
\begin{aligned}
N(w)&=bs-abw-c\bar s\,w^{-1}+acw^{-2},\\
u&=\frac{N(w)}{b^2-c^2}.
\end{aligned}
$$
因而只须检验 $w^3[N(w)\overline{N(1/\bar w)}-(b^2-c^2)^2]$ 有没有单位圆根。最高项和常数项的系数都是 $-a^2bc$。每个不同的单位圆根恰好给出一个纯态，整体相位视作相同。可先检验 $w=-1$，再用 $w=(1+ix)/(1-ix)$，将模平方的 Laurent 条件乘以 $(1+x^2)^3$ 得到实多项式。该因子在实轴上严格为正。重根只计一次。

$p$ 恰有两个正分量时，纯态的循环和位于对应单边长度的圆上，每个可行点给出唯一相对相位。单支撑只给 $s=0$。若 $p$ 均匀而 $q$ 不均匀，可交换两套基后使用同一判据。两者都均匀时，等边三角形的两个方向各给出三种整体旋转，恰有六个制备。六也是一般上界，可以在非均匀 $p$ 取到。例如 $p=(4,9,9)/22$、$q=(1,1,1)/3$ 的六次式可化为 $-8w^6+9w^3-8$，它有六个不同的单位圆根。 [六次判据与端点样例](https://github.com/the-omega-institute/trureturing-books/issues/1653#issuecomment-7232049615)

哪些四站点算子也能通过这种压缩产生非零的 $J$？按轮换特征标把空间分成二维不动平面 $F$ 和两条非平凡特征标线。与轮换对易的两个厄米算子可写成 $A=A_0\oplus a_+\oplus a_-$ 与 $B=B_0\oplus b_+\oplus b_-$。将共同轻空间的单位法向量写作 $n=(n_0,n_+,n_-)$。令 $C=[A_0,B_0]$、$\alpha=a_+-a_-$、$\beta=b_+-b_-$，并令 $X_0=\beta(A_0-a_-I)-\alpha(B_0-b_-I)$。把两算子压缩到 $n^\perp$ 得到 $H_A,H_B$，其对易子的有向行列式可分解为
$$
\det[H_A,H_B]=-|n_+n_-|^2\det(X_0)\,n_0^*C n_0.
$$
若两套谱均非简并并按递增排序，这个行列式等于 $2i\Delta_A\Delta_B J$，其中每个 $\Delta$ 是相应压缩算子的三个正本征值差的乘积。因此有向混合要求法向量在两条特征标线上均有非零权重、$X_0$ 可逆且不动平面分量满足 $n_0^*Cn_0\ne0$。任一压缩谱出现重根，行列式即为零。[Jarlskog 的对易子不变量](https://doi.org/10.1103/PhysRevLett.55.1039)

先取 $(\alpha,\beta)\ne(0,0)$。将 $A,B$ 分别减去 $a_-I,b_-I$ 得到 $A',B'$，再取 $X=\beta A'-\alpha B'$ 与 $Y=(\alpha A'+\beta B')/(\alpha^2+\beta^2)$。这个线性变换的行列式为一，压缩后的对易子保持不变。$X$ 只作用于 $F$，而 $Y$ 在两条特征标线上分别取值 $1,0$。令 $Q=I-nn^*$、$x=X_0n_0$，取 $F$ 的标准正交基 $f_1,f_2$，以 $Qf_1,Qf_2,QYn$ 为 $R$ 的三列。在两算子之间插入 $Q$ 得
$$
[H_A,H_B]=R\begin{pmatrix} C&-x\\ x^*&0\end{pmatrix}R^*.
$$
把单位法向量作为第四列补上，前三列张成的平行体的体积平方为 $|\det(f_1,f_2,Yn,n)|^2=|n_+n_-|^2$。中间矩阵的行列式为 $-x^* Cx$，因为二维对易子的迹为零。在 $X_0$ 的本征基中，$C=[X_0,Y|_F]$ 的对角元为零，故 $X_0 C X_0=\det(X_0) C$。若 $\alpha=\beta=0$，两条特征标线张成的平面中有一条垂直于 $n$ 的共同本征线，公式两端均为零。

固定 $A,B$ 并遍取共同复超平面，可得 $\max_n |\det[H_A,H_B]|=|\det X_0|\,\|iC\|_{\mathrm{op}}/27$。三个权重 $\|n_0\|^2,|n_+|^2,|n_-|^2$ 之和为一，乘积至多为 $1/27$。令三者相等，并让 $n_0$ 沿 $iC$ 取到算子范数的本征方向，即可达界。因而存在两套压缩谱均非简并且 $J\ne0$ 的轻空间，当且仅当 $\det X_0\ne0$ 且 $C\ne0$。若要比较不同法向量所得 $J$ 的大小，还需计入随法向量而变的质量谱隙 $\Delta_A\Delta_B$。

**四维 Fourier 双基（手工推导）。** 把共同态问题移到四维，取 $F_4=(i^{jk}/2)_{j,k=0}^3$，仍以 $p=\operatorname{diag}(\rho)$ 和 $q=\operatorname{diag}(F_4^*\rho F_4)$ 记读数。令 $u=(2,-1,2,-1)^T$、$v=(4,i,-4,-i)^T$，则 $\rho=(uu^*+vv^*)/44$ 给出
$$
p=(10,1,10,1)/22,\qquad q=(1,25,9,9)/44.
$$
这对读数只有这一个共同态，故最小秩恰为二。固定 $p$ 时，混合态的第二读数可达域在四维可以严格大于同一 $p$ 的纯态读数凸包。

取第一行 $(0,5+2i,2,5-2i)$ 的厄米循环矩阵 $A$。设 $c=(12,-6,-8,2)$，则 $F_4^*AF_4=\operatorname{diag}(c)$。令 $S=\operatorname{diag}(3,18,3,18)+A$。在平移两格的正、负特征空间上，其两个块分别为
$$
\begin{pmatrix}5&10\\10&20\end{pmatrix},\qquad
\begin{pmatrix}1&4i\\-4i&16\end{pmatrix}.
$$
两块各秩一且半正定，核由 $u,v$ 张成。共同实现 $p,q$ 的任一态 $X$ 都满足 $\operatorname{tr}(SX)=3(p_0+p_2)+18(p_1+p_3)+c\cdot q=0$，因而 $X=UHU^*$，其中 $U=[u\ v]$。第 $0,2$ 项对角元相等，第 $1,3$ 项对角元也相等，分别迫使 $H$ 的非对角元实部和虚部为零。其余两条对角方程确定 $H=I_2/44$。若 $q$ 来自第一读数同为 $p$ 的纯态凸组合，每个正权重分量都须使非负量 $\operatorname{tr}(SX)$ 为零。核内具有读数 $p$ 的态只有上述秩二态。[四维反例的精确核对](https://github.com/the-omega-institute/trureturing-books/issues/1657#issuecomment-7232238573)

**哪些第一读数会出现差距？** 记 $E=(p_0+p_2)/2$、$O=(p_1+p_3)/2$、$\delta_e=(p_0-p_2)/2$、$\delta_o=(p_1-p_3)/2$。四维 Fourier 双基中，固定 $p$ 的混合态读数严格超出同一 $p$ 的纯态读数凸包，当且仅当
$$
EO>0,\qquad E\ne O,\qquad
\left(\frac{\delta_e}{E}\right)^2+\left(\frac{\delta_o}{O}\right)^2<1.
$$
有零分量时，正性把问题限在至多三维的支撑上。此时对任一方向，前述相位格拉姆矩阵的极值定理保证纯态可以达到混合态的极值。

对满支撑的 $p$，用线性泛函分离两种读数的可达域。目标矩阵是厄米循环矩阵，固定对角的半正定规划有严格可行点。对偶松弛 $S$ 只调整对角元，最优态支撑在 $\ker S$。秩为零或三的 $S$ 总允许纯态最优解。秩一时，核条件给出闭合的向量和，其边长由 $p$ 与 $S$ 决定。同样边长可排成闭合平面多边形，给出所需的纯态。秩二时，若循环非对角元可通过对角酉变换化为实数，取实部可得核内实半正定解。将它的至多两个实外积因子作为一个复向量的实、虚部，就得到同一第一读数。

余下的秩二松弛由偶主块的 Schur 补分成平移两格的正、负特征块，核基可取 $(1,r,1,r)^T$、$(1,is,-1,-is)^T$，其中 $r,s$ 是非零实数。对置矩阵元相同，迫使 $r^2,s^2$ 位于 $1$ 的同一侧，或同为 $1$。若两个平方相等，核内可将任一可行对角读数实现为秩一。若它们不等，固定 $p$ 唯一确定核内的厄米系数矩阵 $\begin{pmatrix}a&z\\\bar z&b\end{pmatrix}$。差距要求它正定。于是 $E=a+b$、$O=r^2a+s^2b$ 给出 $E\ne O$，而 $E^2\ge4ab$、$O^2\ge4r^2s^2ab$、$|z|^2<ab$ 给出严格椭圆不等式。反过来，在严格区域内取 $a=b=E/2$，将两个互异的平方取在 $O/E$ 的两侧并充分靠近它，且使均值为 $O/E$。对角方程给出正定的系数矩阵，两个秩一块可拼出满足循环条件的 $S$。它的零面于是暴露一个唯一的秩二最优态。[分类的完整推导](https://github.com/the-omega-institute/trureturing-books/issues/1663)

**指定两套读数时的最小秩（手工推导）。** 把态写成 $XX^*$，其中 $X$ 的四行是向量 $x_0,\ldots,x_3$，令 $A=x_0+x_2$、$B=x_0-x_2$、$C=x_1+x_3$、$D=x_1-x_3$。傅里叶变换后的四个向量是 $(A+C,B-iD,A-C,B+iD)/2$。记 $a,b,c,d$ 为 $A,B,C,D$ 的范数平方。给定 $p,q$ 后只需搜索 $a$，因为 $b=2(p_0+p_2)-a$、$c=2(q_0+q_2)-a$、$d=2(p_1+p_3)-c$。四个平方须非负。记

$$
g=(p_0-p_2,\ q_1-q_3,\ p_1-p_3,\ q_0-q_2),\qquad m=(ab,bd,dc,ca).
$$

四个数 $g_j$ 是沿 $A,B,D,C,A$ 一圈的实重叠，第二条边先乘 $i$。任何实现都须满足 $g_j^2\le m_j$。若有范数为零，删去对应的顶点和边，剩余的每条路径可逐边选相位。因此这些不等式在退化情形已足以构造纯态。

若 $abcd>0$，先检验秩一。四段相位绕一圈相消，留下第二条边的因子 $i$。于是某组 $\epsilon_j\in\{-1,1\}$ 给出纯态，当且仅当

$$
\prod_{j=1}^4\bigl(g_j+i\epsilon_j\sqrt{m_j-g_j^2}\bigr)=i\,abcd.
$$

先将每个因子除以 $\sqrt{m_j}$，再将第二项乘以 $-i$，得到相邻相位比。依次恢复 $A,B,D,C$ 后即可反解 $x_j$。

在 $abcd>0$ 时，将 $g_j/\sqrt{m_j}$ 依次记为 $r,w,t,s$。把复向量当作实向量，$B,A,C$ 上两个已知的归一化内积把 $B,C$ 的归一化内积限制在以 $rs$ 为中心、半宽 $\sqrt{(1-r^2)(1-s^2)}$ 的区间。另一方面，$B$ 与 $-iD$ 的归一化内积为 $w$，故 $B,D$ 的归一化内积可以取遍 $[-T,T]$，其中 $T=\sqrt{1-w^2}$。再用 $C,D$ 的已知内积 $t$，从这条路径得到 $B,C$ 的区间 $[-M,M]$，其中 $|t|\le T$ 时 $M=1$，否则 $M=T|t|+|w|\sqrt{1-t^2}$。后一公式来自在 $|h|\le T$ 上最大化 $ht+\sqrt{(1-h^2)(1-t^2)}$。两个区间相交就可在实四维选取 $B,D$，再依次放入 $C,A$，因此有复二维见证。若某个 $a$ 通过秩一检验（零范数时用边不等式，正范数时用相位乘积），最小秩为一。其余可行情形的最小秩为二。若没有 $a$ 通过任一可行性检验，则两套读数无法共同实现。[区间端点与重建](https://github.com/the-omega-institute/trureturing-books/issues/1667)

**支撑差集与最小实现秩（手工推导）。** 在 $d$ 维的坐标基与循环 Fourier 基中，设第一读数恰支撑在 $S\subset\mathbb Z_d$ 上，令 $k=|S|$ 表示支撑大小。记 $m$ 为 $S$ 中不同位置之间的非零有向差所取的不同值数。每个可达的第二读数都有秩至多 $\lfloor\sqrt{k+m}\rfloor$ 的共同态。能强制秩 $k$ 的充要条件是全部 $k(k-1)$ 个有向差互异。在这个条件下，均匀第二读数唯一确定对角态。

正性使支撑外的行列消失。将第二读数作离散 Fourier 逆变换，每个循环差只读到该差上的矩阵元之和。相反的两个差给出一对共轭复数，偶数维时自逆的差单独给出一个实数，共至多 $m$ 条实条件。连同 $k$ 个对角元，在秩 $r$ 的像空间内若 $r^2>k+m$，就有非零厄米扰动同时保持两读数。将它加到原态，沿该方向移动到半正定锥的边界，秩下降而读数不变。若全部非零有向差互异，均匀第二读数使每个非对角元单独为零，故唯一的共同态秩为 $k$。

四维全支撑时 $k=4$、$m=3$，所以每套可达读数都能由秩至多二的共同态实现。上面的指定读数例子确能强制秩二。[附录 D](appendix-d.md) 给出满支撑秩的差集门槛，以及由子支撑收紧的秩界。三点支撑若有重复差，还可用三条边的长度直接求出纯态到均匀 Fourier 读数的最近距离，见[附录 D.3](appendix-d.md#sec-ou-appd-three-site-radius)。

在第 $2\,306\,888\,100\,085$ 枚正零点，把四个算术 Gram 源的正交化方向依次放在极点与三条射线的首站，用后三个原始源张成的空间代表三代。把荷 $-4,2$ 的壳算子分别压缩到这个空间，作为上型、下型左手夸克的质量平方矩阵。一步传播保留共同的反酉对称，Jarlskog 不变量 $J=0$。走两步再投影，多出了中途离开三代空间又返回的路径，给出 $J\simeq3.00189\times10^{-4}$。产生 CP 破坏后，还要同时解释夸克质量与顶底混合。在 $1\,\mathrm{TeV}$ 六个夸克汤川耦合各自的 $1\sigma$ 区间内，即使上下两部门各自任取十九个非负谱值，所得 $|V_{tb}|$ 也只能小于 $0.9936401$ 或大于 $0.99915018$，同尺度参考窗落在两者之间。若允许壳上的读数取负而压缩后的质量平方保持正定，两荷共用一个至多十一次的实多项式就能重现任意给定的六个正夸克质量与 CKM 矩阵。这个自由度使多项式的系数也成为统一模型必须解释的量。[两步传播](https://github.com/the-omega-institute/trureturing-experiments/blob/b0f5a77f57448869a358fdfb61c96dad5aa3f039/experiments/ch39-omega-research/replay/ch39-three-gram-source-flavor.py) · [非负谱的混合限制](https://github.com/the-omega-institute/trureturing-experiments/blob/b0f5a77f57448869a358fdfb61c96dad5aa3f039/experiments/ch39-omega-research/replay/ch39-three-source-positive-ckm.py) · [有符号多项式构造](https://github.com/the-omega-institute/trureturing-experiments/blob/b0f5a77f57448869a358fdfb61c96dad5aa3f039/experiments/ch39-omega-research/replay/ch39-signed-three-source-quark-pair.py) · [参考输入表 2](https://arxiv.org/html/2510.01312v2#Sx1.T2)

夸克数据还约束三代空间本身的取向。取极点与三个首站构成的实四维空间，将其中一个实三维超平面复化，作为上下型共有的味空间。记 $a$ 为其单位法向在三循环固定平面上的投影长度。允许两部门各自在四站上选取任意保持三循环的正半定算子，并把压缩读作质量平方。用同一张 $1\,\mathrm{TeV}$ 表的质量与混合误差窗，区间计算给出必要条件 $0.0096549<a<0.0332714$。四个算术源中任选三个，得到的 $a$ 都在 $0.5198$ 与 $0.5774$ 之间。取 $a=0.02145737$，同表中心值有严格正定的四站扩张。[四站正扩张的范围与构造](https://github.com/the-omega-institute/trureturing-experiments/blob/cd7ec54bd5afd349e0a6734cc600f16e66ce612c/experiments/ch39-omega-research/replay/ch39-free-four-site-positive-extensions.py)

在上述零点，取同一 $a$ 并选定共同味空间，给上下两荷的十九个壳能级分别赋予严格正的振幅，先压缩再平方，也能同时重现六个中心质量和完整 CKM。在这种读法下，即使任选共同实三维空间，匹配表中十个参数各自的 $1\sigma$ 区间，也要求至少一个上型谱振幅超过 $1.18$（以物理汤川耦合为单位）。精确匹配中心值时，这个下界提高到 $1.22$。上述构造的上型峰值约为 $1.768$。把空间固定，再将两组振幅按能量次序原样用于前后两枚零点，六个质量中分别有三项、四项出窗。第一、二代混合角也从中心的 $0.22704$ 弧度变为约 $0.15892$ 和 $0.25816$ 弧度。 [实际壳上的正振幅](https://github.com/the-omega-institute/trureturing-experiments/blob/f3a9b2fe627f7a47bb84763cfb0750a4a440c316/experiments/ch39-omega-research/replay/ch39-free-four-site-native-positive-spectrum.py) · [相邻零点检验](https://github.com/the-omega-institute/trureturing-experiments/blob/f3a9b2fe627f7a47bb84763cfb0750a4a440c316/experiments/ch39-omega-research/replay/ch39-native-positive-spectrum-holdout.py) · [上型谱振幅下界](https://github.com/the-omega-institute/trureturing-experiments/blob/850b244f08028f0b505652894aaaa2c44ecdf693/experiments/ch39-omega-research/replay/ch39-four-site-physical-amplitude-cap.py) · [十维误差窗](https://github.com/the-omega-institute/trureturing-experiments/blob/e459474410c699a431741bf2ca6d62be2170aba7/experiments/ch39-omega-research/replay/ch39-four-site-physical-cap-window.py)

若允许四站法向为复向量，其在两个非平凡循环特征方向上的模长可以不同。这样选取同一个三代空间，在中心零点也能精确重现上述夸克数据，而三十八个谱振幅全都小于一，上、下型峰值分别约为 $0.948$ 和 $0.376$。固定这个复空间，在左右两枚邻点分别重新选择两荷的全部非负谱权并允许任意大的振幅，仍找不到共同味基能重现六个中心质量与完整 CKM。在三个相邻编号中，最少需要几个这样的空间？将两荷谱振幅限于 $[0,1]$，答案恰为两个。中心 $N$ 与右邻 $N+1$ 可以共用空间，两点的味矩阵相差一次共同酉共轭。左邻可以单独实现同一组夸克数据，却无法与中心共用任何四站三代空间，即使两点各自选取共同味基、重新分配两荷的全部谱权。原因在于，共同超平面的法向确定同一条轴。若两处都匹配六个夸克质量和完整混合，各自允许的原生方向之间的弦距必须小于 $0.748$，实际最小弦距超过 $0.75042$。左邻与右邻也无法共用空间，其最小弦距超过 $0.67579$，而共轴要求小于 $0.670$。因此使用两个空间时，唯一的分组是左邻独用一个，中心与右邻共用另一个。[复味空间的有界振幅](https://github.com/the-omega-institute/trureturing-experiments/blob/b7b39455dda1dc8627e0b92029a57c00f078fa7b/experiments/ch39-omega-research/replay/ch39-complex-four-site-unit-quark-amplitudes.py) · [邻点的全部共同味基](https://github.com/the-omega-institute/trureturing-experiments/blob/51bfcbb58a8967557baa419327e272191843ab25/experiments/ch39-omega-research/replay/ch39-complex-neighbour-quark-orbits.py) · [左邻与中心的全参数分离](https://github.com/the-omega-institute/trureturing-experiments/blob/6d5ac0f06e75d0781f1564685f37ad746ace83fb/experiments/ch39-omega-research/replay/ch39-global-independent-weak-frame-separation.py) · [两个外邻的分离](https://github.com/the-omega-institute/trureturing-experiments/blob/5ad3848d5b67113a6b75980220939bc3bf49bd4b/experiments/ch39-omega-research/replay/ch39-left-right-independent-weak-frame-separation.py)

这三个零点能预测再向外一步的顶夸克质量吗？取 $N=2\,306\,888\,100\,085$，把 $N-1,N,N+1$ 的谱振幅固定。在 $N-2$ 或 $N+2$ 的每一层，用距离该层较近的训练谱点赋予较大或相等的权重，再作非负加权平均。这样的读数恰好落在一个简单的区间里：依距离排序，分别求最近一个、两个、三个直到全部训练点的平均，取这些平均的最小值和最大值作为两端。即使每层独立混合本荷 $57$ 点平均与三荷 $171$ 点平均，并重选四站复三代空间，两处顶汤川耦合的可达最大值也分别只有 $0.82723$ 和 $0.78561$（近似值），均低于 $1\,\mathrm{TeV}$ 参考窗的下限 $0.8573$。若五壳全部重新校准，恰好需要三个味空间。$N-2,N-1,N$ 中任意两枚对同一个超平面法向的要求都不相容，这给出三的下界。让 $N-2$ 和 $N-1$ 各用一个空间，$N,N+1,N+2$ 共用第三个。五处都能精确重现六个中心质量和完整 CKM。[近邻平均的可达范围](https://github.com/the-omega-institute/trureturing-experiments/blob/5dc5ad5b477e097bac65fb7b87e4c051ff1e4e68/experiments/ch39-omega-research/replay/ch39-distance-ordered-quark-holdout.py) · [五壳的三个味空间](https://github.com/the-omega-institute/trureturing-experiments/blob/e92b1976421a840dd7b77a7350ac79b3d9510417/experiments/ch39-omega-research/replay/ch39-five-shell-three-space-quark-witness.py) · [三个空间的下界](https://github.com/the-omega-institute/trureturing-experiments/blob/3ea9711819b9c0e12ef205afc43e272af7c3998d/experiments/ch39-omega-research/replay/ch39-five-shell-oriented-axis-triangle.py)

若内壳的振幅已经固定，跨壳输运在不同荷上能有多相似？从 $N+1$ 走到 $N+2$，固定上、下型各十九个源振幅。让两荷分别选取酉输运 $U_u,U_d$，可以在同一个四站三代空间中精确恢复六个夸克中心质量和完整 CKM。若两荷共用一个十九维酉矩阵，则即使重新选择整个四站复三代空间和弱基，仍无解。原因在于，同一输运使三循环的三个表示块各自受到一条两荷联合迹下界的约束。观测中心值至少违反其中一条。定量地，即使扣除整体相位，任一匹配也须有 $\min_\phi\lVert U_u-e^{i\phi}U_d\rVert_{\mathrm{op}}>0.000319$。[两荷分别输运的构造](https://github.com/the-omega-institute/trureturing-experiments/blob/bcd3487f2073c5a027055f80c4687d455b18fc1d/experiments/ch39-omega-research/replay/ch39-independent-unitary-quark-right-holdout.py) · [共同输运的全域下界](https://github.com/the-omega-institute/trureturing-experiments/blob/5057a85c532e6d4c3bcc4dc31006022e270eea10/experiments/ch39-omega-research/replay/ch39-all-spaces-common-unitary-quark-right.py)

即使两荷分别输运，三循环对称性也必须明显破缺。考虑在每个三站轨道上振幅相同的态。六个轨道加一个极点张成七维不变空间。要在右外壳精确匹配夸克中心，至少对一种荷，存在一个这样的输入态，输运后落在该空间之外的概率超过 $50.134\%$。若下型取 $X$、上型取 $X^{-2}$，则生成元 $X$ 本身也必须把某个不变态以超过 $23.244\%$ 的概率送出该空间。还能确定，上型输运本身也必须将某个不变态以超过 $45\%$ 的概率送出这个七维空间。即使允许在十二维正交补内任意混合两个非平凡字符，并让下型的十九个谱权任取非负值，保持七维空间仍无法同时恢复六个质量与完整 CKM。这也排除了仅由保持三循环的内、外壳磁拉普拉斯谱函数相乘得到的上型输运。[三循环不变空间的转移界](https://github.com/the-omega-institute/trureturing-experiments/blob/4f1ff7795f9386eec808590e1746124a40ff8e59/experiments/ch39-omega-research/replay/ch39-quark-cyclic-subspace-transfer.py) · [上型单荷的转移概率下界](https://github.com/the-omega-institute/trureturing-experiments/blob/97792698f89d64b04d9952cdef4f0cad8965f067/experiments/ch39-omega-research/replay/ch39-up-leakage-probability-floor.py)

若荷六输运 $G=X^3$ 保持这个七维空间，条件还能收紧。由 $X^{-2}=G^*X$，同一个输入态在上、下型输运下落到空间之外的概率相同，故必有一个态在两荷下都超过 $50.134\%$。要让态跨过这条边界，空间内外必须有一个共同的荷六本征值，生成元才能在该本征空间内混合两侧的方向。两壳的荷六谱投影和坐标轮换都保持这一区分。若只用这些输入，以同时换基下协变的单值规则选择生成元，所得算子仍保持七维空间。一个按目标校准的例子只调整第一条荷六高振幅源态在目的谱层上的相位，保留全部十九个荷六振幅及三项引力读数。所得荷六输运的一个四相位立方根，让两荷的转移概率都超过 $82.67\%$，并能在同一三代空间实现上、粲、顶三个质量中心。另一种选择是把两壳的十九条荷六谱线按能量次序逐一配对。即使每对的相位都可自由选择，再任选一对谱线互换，最轻的上型与下型夸克也无法同时入窗。[任意相位及单次交换的区间界](https://github.com/the-omega-institute/trureturing-experiments/blob/c639c08bfc88479f95bdf3b3b42802e939c3000b/experiments/ch39-omega-research/replay/ch39-energy-order-arbitrary-phases.py) · [荷六谱与两荷转移概率](https://github.com/the-omega-institute/trureturing-experiments/blob/7b29b6729564062f4a8732105bc65640d82d9024/experiments/ch39-omega-research/replay/%E8%8D%B7%E5%85%AD%E8%B0%B1%E7%9A%84%E5%AF%B9%E7%A7%B0%E6%80%A7%E4%B8%8E%E5%85%B1%E5%90%8C%E7%94%9F%E6%88%90%E5%85%83%E6%89%80%E9%9C%80%E7%9A%84%E7%AE%80%E5%B9%B6.md) · [四相位构造](https://github.com/the-omega-institute/trureturing-experiments/blob/a8f29cba49d1141de1c35f02da7356648a3649d3/experiments/ch39-omega-research/replay/ch39-rephased-involution-up-centers.py) · [两壳投影的共同对称性](https://github.com/the-omega-institute/trureturing-experiments/blob/708cd9fc62d2dba2d6b456c08b0a9fb0a7ff84ed/experiments/ch39-omega-research/replay/ch39-charge-six-projector-algebra-transport.py)

这个转移至少要动多少个站位？若其余站位严格保持恒等，在十九站中任选十站混合，最轻上夸克都高于参考窗上端。区间计算覆盖了全部 92,378 种选择。另一方面，已有十三站输运让四站振幅的四个本征值与三个目标质量严格交错，从而能在同一三代空间精确实现上、粲、顶三个质量中心。所需的最小站数因此在十一至十三之间。[十站排除](https://github.com/the-omega-institute/trureturing-experiments/blob/7699969d96390d24f43dfe9ec0320dc7a70e55a9/experiments/ch39-omega-research/replay/ch39-up-ten-site-cover.py) · [十三站构造](https://github.com/the-omega-institute/trureturing-experiments/blob/0c51fd050d0460ee3f7bc6f3b260db46b441ce61/experiments/ch39-omega-research/replay/ch39-local-unitary-up-mass-witness.py)

能产生六个质量的共同谱函数至少需要几次？在上面这枚零点和它的右邻分别考察，让上、下型共用一个在全实轴满足 $0<R(t)<1$ 的实有理函数，在共同的四站复三维空间上先压缩再平方。以约分后分子、分母次数的较大值计，最低次数恰为四。三次及以下即使允许两荷各选三代空间，也无法把六个质量同时送入各自的 $1\sigma$ 窗口。四次时，每枚零点各有一个函数能精确重现六个中心值。完整的混合矩阵还需要多少自由度？在中心零点，另一条四次函数能同时重现六个质量和 $|V_{ub}|$，但它给出 $|V_{cb}|\simeq0.9983$，远离参考值 $0.0427$。在中心及右邻分别取两荷各自的第十和第十七层，用这四个谱点构造次数至多为八的有理函数，则六个中心质量、九个 CKM 模平方和带符号的 Jarlskog 不变量都能同时重现。函数系数和味空间按编号分别选取。全实轴有界的非常数实有理函数约分后分母次数为偶数，右邻还有一个六次构造。因此完整夸克数据的最低次数在中心只可能是四、六或八，在右邻只可能是四或六。[低次数排除](https://github.com/the-omega-institute/trureturing-experiments/blob/cd77e22ffcdfad79fa9f5885649fbe24488859c9/experiments/ch39-omega-research/replay/ch39-common-quadratic-flavor-exclusion.py) · [四次构造与混合检验](https://github.com/the-omega-institute/trureturing-experiments/blob/cd77e22ffcdfad79fa9f5885649fbe24488859c9/experiments/ch39-omega-research/replay/ch39-common-quartic-six-masses.py) · [四次函数匹配 $|V_{ub}|$](https://github.com/the-omega-institute/trureturing-experiments/blob/679578c68c047c16917fa8df286ca992e1277d99/experiments/ch39-omega-research/replay/ch39-central-quartic-vub.py) · [四个谱点的完整混合构造](https://github.com/the-omega-institute/trureturing-experiments/blob/c434c5bc2be68117b9fb9aac02de3e193013b45b/experiments/ch39-omega-research/replay/ch39-sparse-rational-full-ckm.py) · [右邻的六次函数](https://github.com/the-omega-institute/trureturing-experiments/blob/39b561099993b46a610ea55d77cc5c58a2151abc/experiments/ch39-omega-research/replay/ch39-common-sextic-full-ckm.py)

这些质量基的几何关系还给出轮换必须破缺的最小幅度。

::: {.example #ex-ou-ch08-commutator-floor title="从 $1\,\mathrm{TeV}$ 质量与混合输入估计轮换破缺"}
把两个质量平方矩阵 $H_u, H_d$ 各自减去最小本征值再除以谱直径，记作无量纲归一矩阵 $A, B$（谱直径皆为 $1$）。因为 $\mathcal{E}(A)$ 与 $\mathcal{E}(B)$ 在 $T$ 本征基中同时对角，故 $[\mathcal{E}(A), \mathcal{E}(B)] = 0$。将 $[A, B]$ 拆作 $[A - \mathcal{E}(A), B] + [\mathcal{E}(A), B - \mathcal{E}(B)]$，并对谱直径至多为 $1$ 的厄米矩阵使用基本不等式 $\|[H, X]\|_{\mathrm{HS}} \le \|X\|_{\mathrm{HS}}$，立得

$$
\|[A, B]\|_{\mathrm{HS}} \;\le\; \|A - \mathcal{E}(A)\|_{\mathrm{HS}} + \|B - \mathcal{E}(B)\|_{\mathrm{HS}} \;\le\; \frac{2}{\sqrt{3}}\max_{X \in \{A, B\}} \|[T, X]\|_{\mathrm{HS}}.
$$

现在切入上型质量基，于是 $A = \operatorname{diag}(0, a_c, 1)$ 而 $B = V \operatorname{diag}(0, b_s, 1) V^*$。沿用 $1\,\mathrm{TeV}$ 汤川初值与保守混合输入 $|V_{cb}| > 0.035$、$|V_{tb}| > 0.98$，单看 $(c, t)$ 元就有 $|B_{ct}| \ge |V_{cb} V_{tb}| - b_s$；仅计入 $[A, B]$ 的 $(c, t)$ 与 $(t, c)$ 两项，已有 $\|[A, B]\|_{\mathrm{HS}} > 0.0479$，乘以 $\sqrt{3}/2$ 立刻钉死

$$
\max_{X \in \{A, B\}} \|[T, X]\|_{\mathrm{HS}} \;>\; 0.0414.
$$

**顶底质量线给出的锐界（手工推导）。** 记顶、底质量本征线的射影夹角为 $\theta=\arccos|V_{tb}|$，并取 $d=\min(\theta,\pi/2-\theta)$。若两套归一质量平方的最大与次大本征值之差均至少为 $g>0$，则

$$
\max_{X\in\{A,B\}}\|[T,X]\|_{\mathrm{HS}}
\ \ge\ \sqrt{3/2}\,g\sin d.
$$

在质量基中只保留连到最大本征值的矩阵元，可得 $\|[T,X]\|_{\mathrm{HS}}\ge g\|[T,P_X]\|_{\mathrm{HS}}$，其中 $P_X$ 投影到该质量线。在轮换本征基中，若该线的模平方读数为 $p_j$，则 $\|[T,P_X]\|_{\mathrm{HS}}^2=3(1-\sum_j p_j^2)$。两条质量线到各自最近轮换本征线的距离之和至少为 $d$。若就近的是同一条线，三角不等式给出下界 $\theta$。若是两条正交线，则给出 $\pi/2-\theta$。因此至少一条质量线的最大读数 $p=\max_j p_j$ 不超过 $\cos^2(d/2)$。当 $p\ge1/2$ 时，将其余读数合并得 $1-\sum_j p_j^2\ge 2p(1-p)\ge(\sin^2 d)/2$。当 $p\le1/2$ 时，直接用 $\sum_j p_j^2\le p$。

分别用上、下型实际谱隙 $g_u,g_d$ 时，可将总偏角 $d$ 分为 $x$ 与 $d-x$。两个投影下界分别随 $x$ 上升和下降，故两者的最大值在 $g_u\sin(2x)=g_d\sin(2d-2x)$ 时最小，得

$$
F=\sqrt{3/2}\,
\frac{g_u g_d\sin(2d)}{\sqrt{g_u^2+g_d^2+2g_u g_d\cos(2d)}}.
$$

只指定两套谱与顶底夹角时，可以在两条顶线张成的平面内达到 $F$。若 $\theta\le\pi/4$，一条轮换本征线从中间分开两条顶线。若 $\theta\ge\pi/4$，两条最近的轮换本征线分别向外偏到彼此正交。两部门各把次大本征线放在平面内、最小本征线放在法线上。谱隙相同时，两侧各偏 $d/2$。[射影角的三角不等式](lean:D5/S3/QuantumBounds/FubiniStudyRecordTime.fs_angle_triangle) · [不同谱隙的最优分角](https://github.com/the-omega-institute/trureturing-books/issues/1849#issuecomment-7238283999)

**秩一极限附近的共轭相位对齐（手工推导）。** 固定顶底夹角，在实正交单位基 $(t,v,n)$ 中取 $b=(4t+3v)/5$、$s=(-3t+4v)/5$。以 $P_x$ 表示单位向量 $x$ 的投影。令 $a=\varepsilon/2+\tau\varepsilon^3$、$c=(v+an)/\sqrt{1+a^2}$，其中 $\tau$ 固定。比较 $A=P_t+\varepsilon P_c$ 与 $B_\pm=P_b+(\varepsilon/2)P_{Cs\pm iSn}$ 所成的两对矩阵。$(C,S)$ 的凯莱坐标为 $\varepsilon/2$。在 $\varepsilon=0$ 处，两对都退化为 $(P_t,P_b)$。正的充分小 $\varepsilon$ 给出简单谱，两套 CKM 矩阵互为共轭，九个模平方相同，而带符号的 Jarlskog 四元组 $J_\pm=\operatorname{Im}(V_{cs}V_{tb}\overline{V_{cb}V_{ts}})$ 的首项分别为 $\mp(18/125)\varepsilon^2$。

用两部门 Frobenius 残量平方和度量对齐的平方代价，遍历公共酉矩阵，把 $(A,B_-)$ 对齐到 $(A,B_+)$，所得最小值记为 $d_{\mathrm{orb}}^2$。重投影的共同稳定子除去公共相位后为 $D_\lambda=\operatorname{diag}(1,1,\lambda)$，其中 $|\lambda|=1$。写 $p=29/12-4\tau$、$q=40/9$，则最小代价和取优矩阵的法向相位满足

$$
d_{\mathrm{orb}}^2=2\varepsilon^4+
\left(4\tau-\frac{277}{36}-\sqrt{p^2+q^2}\right)\varepsilon^6+O(\varepsilon^7),
\qquad \lambda_*\longrightarrow-\frac{p+iq}{\sqrt{p^2+q^2}}.
$$

纯法向重定相的精确代价为 $4X^2(1-\operatorname{Re}\lambda)+4Y^2(1+\operatorname{Re}\lambda)$，其中 $X=\varepsilon a/(1+a^2)$、$Y=\varepsilon CS/2$，四阶项恒为 $2\varepsilon^4$。恒等试探与重谱隙把任一取优矩阵限制在稳定子的 $O(\varepsilon^2)$ 邻域。相对于 $D_\lambda$ 的残量各自支撑在轻平面，所以与重投影对易子正交。横向反厄米生成元 $K$ 的重代价因而有正定二次下界，而残量给出大小为 $O(\varepsilon^3\|K\|)$ 的线性项。由于取优代价至多等于 $D_\lambda$ 的代价，必有 $K=O(\varepsilon^3)$。

写 $w$ 为 $\varepsilon^{-3}K$ 中把法线映入平面的列。六阶项的横向增量为 $2w^*Mw+4\operatorname{Re}(g^*w)$，平面内的项另给非负二次代价。这里 $M=(P_t+P_b)|_{\operatorname{span}(t,v)}$，$g=(1-\bar\lambda)v/2-i(1+\bar\lambda)s/4$。配方得到增量的最小值 $-2g^*M^{-1}g$，其中 $v^*M^{-1}s=40/9$。它与纯重定相的六阶项相加给出 $4\tau-277/36+p\operatorname{Re}\lambda+q\operatorname{Im}\lambda$。余项在相位圆上是一致的，故所有取优相位均趋向这个线性函数在圆上的唯一极小点。当 $\tau=29/48$ 时，该相位为 $-i$。

**正交端点附近的分角（手工推导）。** 当 $d=\pi/2-\theta=\mu\varepsilon$ 与次重谱同阶时，两条重线各自锁定一个轮换坐标。取端点正交基 $(e_0,e_1,e_2)$，其中 $e_0,e_1$ 为上下型端点重线的单位向量，$e_2$ 垂直于顶底平面。固定上型质量基，把下型端点质量基在该平面内整体转过 $\mu\varepsilon$，使底线朝顶线靠近。令归一次重质量平方为 $a\varepsilon,b\varepsilon$，$\mu,a,b>0$。设 $c,s$ 为上型和下型端点次重单位向量，$c_j,s_j$ 为它们在端点基中的分量。记 $U=a|c_1 c_2|$、$V=b|s_0 s_2|$，即端点基中两部门各自轻块的首阶非对角元模。设 $D_*$ 为在所有复轮换本征基上最小化最大破缺的结果，则

$$
\begin{aligned}
x_*&=\min\left\{\mu,\max\left\{0,\frac{\mu^2+V^2-U^2}{2\mu}\right\}\right\},\\
D_*&=\sqrt6\,\varepsilon\max\left\{\sqrt{x_*^2+U^2},\sqrt{(\mu-x_*)^2+V^2}\right\}+O(\varepsilon^2).
\end{aligned}
$$

在顶底平面内将端点基旋转 $x_*\varepsilon$ 并保留法线，即可取得这个首阶值。因为任何达到 $O(\varepsilon)$ 破缺的轮换基都有两条线分别距 $e_0,e_1$ 至多 $O(\varepsilon)$，其一阶变化可用反厄米矩阵表示。记该矩阵的上三角元为 $(x,y,z)$，则首阶平方成本除去共同因子 $6\varepsilon^2$ 后为 $|x|^2+|y|^2+U^2$ 与 $|\mu-x|^2+|z|^2+V^2$。所以可以把 $x$ 投影到实线段 $[0,\mu]$，并将两个离开平面的分量 $y,z$ 置零。两侧各分得正角当且仅当 $|U^2-V^2|<\mu^2$。若 $U^2\ge V^2+\mu^2$，上型轮换线在首阶与顶线重合。若 $V^2\ge U^2+\mu^2$，下型轮换线在首阶与底线重合。

两线界的首阶系数 $\sqrt{6}\mu/2$ 恰在 $U=V=0$ 时达到。例如 $\mu=a=b=1$、$c=(e_1+i e_2)/\sqrt2$、$s=(e_0+e^{0.4i}e_2)/\sqrt2$ 时，两侧各分一半偏角，最优系数升为 $\sqrt3$。[全局下界、取优基与矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/1951#issuecomment-7238865467)

固定整对质量矩阵后，若 $0<\theta<\pi/2$，最小破缺等于 $F$ 当且仅当顶底平面的法线同时落在 $A,B$ 的核中。取等时，两条顶线各占两个轮换坐标，并且两线偏角之和恰为 $d$。若两线只共用一个坐标，最近轮换线相同会迫使 $\theta<d$，最近轮换线不同则会迫使 $\pi/2-\theta<d$。因此它们共用同一个坐标平面。对谱简单的部门，谱隙估计取等还要求最轻质量线本身是轮换本征线，只能取该平面的法线。秩一部门自动湮灭法线。两谱均简单时，等号条件化为 $|V_{ud}|=1$。若 $|V_{ud}|<1$，最小破缺严格大于 $F$。[等号判据与定量裕量的推导](https://github.com/the-omega-institute/trureturing-books/issues/1875)

**秩一端点的共轭相位。** 在顶底平面取正交单位向量 $t,v$，令 $n$ 为单位法线。设 $b=(4t+3v)/5$、$s=(-3t+4v)/5$、$c=(4v+3n)/5$，并用 $P_x=xx^*$ 表示单位向量 $x$ 的投影。取 $A_\varepsilon=P_t+\varepsilon P_c$、$B_q=P_b+(2/5)P_{\cos z\,s+q\sin z\,n}$，其中 $|q|=1$。在 $\varepsilon=0$ 时，让法线乘以 $\bar q^2$ 的共同酉变换将 $B_q$ 送到 $B_{\bar q}$，并保持 $A_0$。当 $0<\varepsilon<1$ 时，两组 CKM 矩阵的平方模仍逐项相等，有向四元积 $J=\operatorname{Im}(V_{cs}V_{tb}\overline{V_{cb}V_{ts}})$ 则随共轭变号。

能读出这个符号的共同酉不变量多项式，按两套厄米质量平方阵的实坐标计，最低总次数为六。由迹生成定理，逐次齐次的不变量是迹词乘积的线性组合。长度至多五的二字母词至少有一个字母出现至多两次，反读等于循环移位，故其迹为实数。长度六的 $A^2B^2AB$ 则可读出虚部。对三阶矩阵，展开对易子的三次幂并取迹，得到 $\operatorname{Im}\operatorname{tr}(A^2B^2AB)=\det[A,B]/(2i)$。对按递增顺序排列的简单谱，Jarlskog 恒等式给出 $\det[A,B]/(2i)=\Delta_A\Delta_B J$，其中 $\Delta_A,\Delta_B$ 分别为两套谱的三个正谱隙之积。

例如取 $\varepsilon=1/7$、$\tan(z/2)=1/5$，$q=i$ 给出 $J=-5184/105625$ 和 $\operatorname{Im}\operatorname{tr}(A^2B^2AB)=-186624/129390625$，$q=-i$ 给出相反的值。若倾角随开隙一起趋零，取 $\tan(z/2)=(\sqrt{389}/25)\varepsilon$，则六次迹的虚部首项为 $-(5184\sqrt{389}/1953125)\varepsilon^2\operatorname{Im}q$。两个小因子分别来自上型轻谱隙和倾角。[迹生成定理](https://doi.org/10.1016/0001-8708(76)90027-X) · [共轭相位算例与复算](https://github.com/the-omega-institute/trureturing-books/issues/1928)

若两个轻谱隙同时闭合，最优对齐的相位也随开隙移动。沿用 $t,v,n,b,s$，改取 $a=\varepsilon/2+(29/48)\varepsilon^3$、$c=(v+an)/\sqrt{1+a^2}$、$A=P_t+\varepsilon P_c$ 和 $B_\pm=P_b+(\varepsilon/2)P_{Cs\pm iSn}$，其中 $C,S$ 是凯莱坐标 $\varepsilon/2$ 对应的余弦和正弦。此时两套质量平方阵在端点都为秩一。开隙后，九个 CKM 平方模仍相同，有向四元积的首项分别为 $\mp(18/125)\varepsilon^2$。

在所有共同酉变换 $U$ 上，最小化 $F(U)=\|A-UAU^*\|_{\mathrm{HS}}^2+\|B_+-UB_-U^*\|_{\mathrm{HS}}^2$。去掉整体相位后，将取优点在端点稳定子附近写成 $U=\exp(K)\operatorname{diag}(1,1,\lambda)$，其中反厄米生成元 $K$ 与稳定子的李代数正交。于是对充分小的正 $\varepsilon$，取优法线相位和平方距离满足

$$
\begin{aligned}
\lambda_*&=-i\exp\!\left(i\left[\frac{12199}{7680}\varepsilon^2-\frac{459}{640}\varepsilon^3+O(\varepsilon^4)\right]\right),\\
\min_U F(U)&=2\varepsilon^4-\frac{175}{18}\varepsilon^6+\frac{90443}{1296}\varepsilon^8
-\frac{3721}{384}\varepsilon^9+O(\varepsilon^{10}).
\end{aligned}
$$

重谱隙把所有取优点限制到端点稳定子附近。各部门在稳定子上的残差与重投影的对易子正交，比较两者的平方成本即得 $K=O(\varepsilon^3)$。在缩放变量 $K/\varepsilon^3$ 中，六阶系数的横向二次型为正定，故驻点随相位和尺度解析变化。沿这条驻点曲线，首阶生成元只混合顶底平面与法线。七阶项中，两次平面与法线之间的混合产生块对角项，与领先残差正交；其余交叉项因同一部门的重线与轻线正交而消失。对八阶成本中的平面内修正配方后，在 $\lambda=-ie^{i\delta}$ 的 $\delta=0$ 处，八阶系数的角导数为 $-12199/1728$，六阶系数的角曲率为 $40/9$，由驻点方程得到上式中的二阶相移。用《OMEGA 数学》§5.1 的凯莱闭合式复算，在 $\varepsilon=1/64$ 时，按该相移构造的有理酉矩阵比零相移和反向相移的两个试探矩阵成本更低。

九阶项只需用到横向生成元的前两项。一阶驻点方程消去了二阶横向修正的系数。按顶底平面与法线分块，九阶内积保留了重投影与两个横向项的混合二重对易子。写 $\lambda=x+iy$，单位圆上的九阶系数为

$$
\frac{23}{8}x-\frac{5}{16}xy-\frac{123}{128}y^2+\frac{205}{48}y-\frac{107}{24}.
$$

它在 $-i$ 的值为 $-3721/384$，对 $\delta$ 的导数为 $51/16$。将导数除以角向曲率并取负，便得到三阶相位偏移。以二阶预测为中心，比较附加角度以 $\pm\varepsilon^3$ 为首项的有理 Cayley 试探值。代价之差除以 $2\varepsilon^{12}$ 后，在 $\varepsilon=1/64$ 时落在 $[2.621,2.622)$，在 $\varepsilon=1/128$ 时落在 $[2.904,2.905)$，向导数 $51/16$ 靠近。

**十阶距离的手工推导与精确有理运算（ARGUED / NUM）。** 让两个轻谱隙同时闭合。仍用上述 $t,v,n,b,s$，取 $a=\varepsilon/2+(29/48)\varepsilon^3$、$c=(v+an)/\sqrt{1+a^2}$、$A=P_t+\varepsilon P_c$、$B_\pm=P_b+(\varepsilon/2)P_{Cs\pm iSn}$，其中 $C,S$ 由凯莱坐标 $\varepsilon/2$ 给出。两组 CKM 模平方仍逐项相等，有向四元积的首项分别为 $\mp(18/125)\varepsilon^2$。记共同酉对齐的平方成本为 $F(U)=\|A-UAU^*\|_{\mathrm{HS}}^2+\|B_+-UB_-U^*\|_{\mathrm{HS}}^2$。

对充分小的正 $\varepsilon$，最优法线相位及平方距离为

$$
\begin{aligned}
\lambda_*&=-i\exp\!\left(i\left[\frac{12199}{7680}\varepsilon^2-\frac{459}{640}\varepsilon^3+O(\varepsilon^4)\right]\right),\\
\min_U F(U)&=2\varepsilon^4-\frac{175}{18}\varepsilon^6+\frac{90443}{1296}\varepsilon^8\\
&\quad-\frac{3721}{384}\varepsilon^9-\frac{127631991289}{238878720}\varepsilon^{10}+O(\varepsilon^{11}).
\end{aligned}
$$

重谱隙把最优解限制在端点稳定子附近。去掉整体相位，写成 $U=\exp(K)\operatorname{diag}(1,1,\lambda)$。首项残差与重投影的对易子正交，比较成本给出横向生成元 $K=O(\varepsilon^3)$。记 $p_j$ 为归一成本 $(F-2\varepsilon^4)/\varepsilon^6$ 在变量 $H=K/\varepsilon^3$ 固定时的第 $j$ 阶系数。$p_0$ 的横向海森矩阵 $2G$ 正定，故驻点可解析延拓。横向最小化后，六阶成本在 $\lambda=-i$ 唯一取极小。写 $\lambda=-ie^{i\delta}$，该处曲率为 $40/9$。七阶项恒为零，八、九阶项的角导数为 $-12199/1728$、$51/16$，分别给出相位的二、三阶修正。

设横向驻点为 $H_0+\varepsilon H_1+\varepsilon^2 Z+O(\varepsilon^3)$。前两阶驻点方程消去更高修正，十阶中含 $Z$ 的项为 $Z^{\mathsf T}GZ+2g^{\mathsf T}Z$，其中 $2g=\nabla p_2(H_0)+D^2p_1(H_0)H_1$。在 $-i$，只保留 $H_0,H_1$ 得到十阶系数 $-1723421/13824$。横向配方使其减少 $37699975/93312$，角度配方再减少 $148815601/26542080$。用有理凯莱变换乘出八阶残差即可复算十阶系数。在 $\varepsilon=1/128$，两次有限成本下降量除以 $\varepsilon^{10}$，分别落在 $[402.904,402.905)$ 和 $[5.563,5.564)$。 [十阶系数与两次有理凯莱比较](https://github.com/the-omega-institute/trureturing-books/pull/3607#issuecomment-7254775837)

**接近正交且上型轻块近等对角时（手工推导）。** 取正交端点的上、下型重线 $e_0,e_1$ 和顶底平面法线 $e_2$ 为单位基。把下型参考质量基在平面内朝上型重线转过 $\mu\varepsilon$（$\mu>0$）。除去共同因子 $\varepsilon$，记两个秩一轻块的非对角元为 $C,S$，上型对角元为 $p,p_2$，下型在 $e_0$ 上的对角元为 $v$。两轻块有界且耦合模有正下界。平方成本为非对角元模平方之和除以 $\varepsilon^2$，每对指标只计一次。令 $q=|C|^2$、$\ell=(p-p_2)/\varepsilon^{3/2}$，再用

$$
a=\frac{1}{\varepsilon}\left[q-|S|^2-
(1-\varepsilon v)^2\frac{\sin^2(\mu\varepsilon)\cos^2(\mu\varepsilon)}{\varepsilon^2}\right]
$$

衡量端点基中下型平方成本留下的余量。记 $D_{\mathrm{plane}}$ 为保留法线时的最小破缺，$D_*$ 为遍历任意复轮换基所得的最小破缺。对有界的 $a,\ell$ 一致有

$$
D_{\mathrm{plane}}-D_*=
\frac{\sqrt6\,\varepsilon^4}{2\sqrt q}
\left(4q a_++2|\ell|\sqrt{q a_+}+\frac{|S|^2}{2}(-a)_+\right)
+O(\varepsilon^{17/4}),\qquad x_+=\max(x,0).
$$

正余量容许轻块法线转过 $O(\varepsilon^{3/2})$，上型轻块的收益包含线性项与二次项。余量为负时，法线转过 $O(\varepsilon^2)$ 即可削弱下型在该方向的耦合，减少被迫分给上型的平面转角。余量的符号分界在 $q-|S|^2-\mu^2=-2v\mu^2\varepsilon+O(\varepsilon^2)$。[全复基上下界与矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/2051#issuecomment-7239397935)

**两条重线趋于正交时（手工推导）。** 在顶底平面内将下型参考质量基整体朝上型重线转过 $\mu\varepsilon$，其中 $\mu>0$。除去 $\varepsilon$ 后，两部门在 $(e_1,e_2)$ 和 $(e_0,e_2)$ 上的秩一轻块有界，其上三角元 $C,S$ 的模有正下界。基 $(e_0,e_1,e_2)$ 由两条参考重线与顶底平面法线组成。每对非对角元只计一次，将模平方之和除以 $\varepsilon^2$，得到平方成本。记 $q=|C|^2$，下型在参考基中的成本为 $E_B(I)$，精确端点余量为 $q-E_B(I)=k\varepsilon^{5/3}$，其中 $k$ 有界。设上型轻块的第一、第二对角元之差为 $\ell\varepsilon^{3/2}$，其中 $|\ell|$ 有正下界且有界。记 $L=|\ell|\sqrt q$，令 $x>\sqrt{k_+}$ 解 $x(x^2-k)=2\mu^2 L$，其中 $k_+=\max(k,0)$。

轻块沿降低上型成本的复相位转动时，线性收益伴随下型成本的二次上升。补偿这一上升所需的平面分角给上型带来四次代价，两项平衡使法线转角与 $\varepsilon^{11/6}$ 同阶。固定法线的最小破缺 $D_{\mathrm{plane}}$ 因而高于全复基的最小值 $D_*$，差的首项为 $\varepsilon^{13/3}$ 阶，且在 $k$ 过零时保持同阶。写 $u_0=(x^2-k)/(2\mu)$，首项及其相位修正为

$$
\begin{aligned}
D_{\mathrm{plane}}-D_*&=\frac{\sqrt6}{2\sqrt q}\varepsilon^{13/3}
\bigl[\Gamma-2\mu\ell\operatorname{Re}(C\bar S)\varepsilon^{1/6}\\
&\qquad +(4qx^2+\mu u_0|S|^2)\varepsilon^{1/3}+O(\varepsilon^{1/2})\bigr],\\
\Gamma&=\frac{(-k)_+^2}{4\mu^2}-u_0^2+2Lx.
\end{aligned}
$$

精确零余量时，$\Gamma=\tfrac32 L(2\mu^2 L)^{1/3}$。下型重线的转动诱发了额外的轻块耦合，其沿取优相位的分量决定 $\varepsilon^{9/2}$ 项的符号。如果 $\operatorname{Re}(C\bar S)=0$，这个修正消失，下一项为正，阶数为 $\varepsilon^{14/3}$，括号余项收紧为 $O(\varepsilon^{2/3})$。[任意复基的匹配界与矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/2051#issuecomment-7239648355)

若余量和上型对角差都缩至二阶，四阶公式中的收益便退居更高阶。沿用下型转动的约定 $R_{01}(\mu\varepsilon)=\sin(\mu\varepsilon)$，取 $C,S$ 为轻块的上三角元，令 $a=\kappa\varepsilon$、$p-p_2=\lambda\varepsilon^2$，其中 $\kappa,\lambda$ 有界。法线的复偏转 $\varepsilon^2 Z$ 与平面分角同受下型成本约束。补偿下型余量所需的平面分角为 $O(\varepsilon^3)$，其平方代价与上型轻块收益在同一阶相争。令 $R_Z=\operatorname{Re}(C\bar Z)$，则在上述参数界内一致有

$$
\begin{aligned}
f(Z)&=\left(\frac{|Z|^2-2\mu\operatorname{Re}(S\bar Z)-\kappa}{2\mu}\right)_+^2
      +2\lambda R_Z-4R_Z^2,\\
D_{\mathrm{plane}}-D_*&=\frac{\sqrt6\,\varepsilon^5}{2\sqrt q}
   \left(f(0)-\min_{Z\in\mathbb C}f(Z)\right)+O(\varepsilon^6).
\end{aligned}
$$

五阶系数恰在 $\kappa\le-8\mu^2q$ 且 $\lambda C=-\kappa S/(2\mu)$ 时消失。后一个条件平衡两部门的线性变化，前一个条件控制偏转的二次代价。在阈值 $\kappa=-8\mu^2q$ 且线性项平衡时，零偏转与反射偏转 $Z=2\mu S$ 同时使 $f$ 最小。[五阶公式的双向估计与取等条件](https://github.com/the-omega-institute/trureturing-books/issues/2095#issuecomment-7239878715)

这两支所需的平面分角在首阶相同。将偏转分别固定在首阶极小点 $Z=0$ 与 $Z=2\mu S$，并在重轻谱隙中保留下型轻块的法线对角元 $w=|S|^2/v$。此时反射支为平衡两部门代价所需的平面分角在下一阶更小。两处极小点都具有正定的二次变分，故继续优化复基只会使 $Z$ 移动 $O(\varepsilon)$，且这一移动对平方成本的影响比两支之差高一阶。反射支因而给出全复基的最小值，且在上述参数界内一致有

$$
D_{\mathrm{plane}}-D_*=8\sqrt6\,\mu^2\sqrt q\,w|S|^2\,\varepsilon^6+O(\varepsilon^7).
$$

六阶系数严格为正，说明即使五阶系数消失，固定顶底平面在精确阈值上仍会高估最小破缺。[两支的成本展开、全复基下界与矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/2126#issuecomment-7240142503)

两处分支在阈值邻域内可以定量分开（手工推导）。取共同尺度 $c=\sqrt{\mu^2+|S|^2}=1$、$v\in[0.78,0.79]$、$w\in[1.13,1.14]$，令 $S=-\sqrt{vw}$，保持线性平衡，并取 $\kappa+8\mu^2q=\eta\varepsilon$、$|\eta|\le2$。重排轮换基并调相后，先用一项直接旋转将 $e_0$ 对准第一列，再让其余两列在轻子空间内转动。取前一项旋转首行的两个非对角元为 $\varepsilon^3(X+iI,Y)$，后一项的上三角元为 $\varepsilon^2Z$，其中 $X,I$ 为实数，$Y,Z$ 为复数。对 $0<\varepsilon\le10^{-12}$，任意全局取优复基到最近分支中心的缩放坐标欧氏距离满足

$$
\min_{z_*\in\{0,2\mu S\}}\sqrt{(X-4\mu)^2+I^2+|Y|^2+|Z-z_*|^2}
<70\sqrt{\varepsilon}\le7\times10^{-5}.
$$

重线投影先把取优复基限制在有界缩放域内。两项直接旋转各满足《OMEGA 数学》§5.1 的凯莱闭合式 $(I-K)R=I+K$，其中 $K$ 是相应的块反厄米生成元。按 §7.1 的截断乘积显式保留归一化成本的一次项，再用 Cauchy 估计约束二阶及以上余项。把下型成本给出的 $X$ 下界代入上型成本的平方分解，所得平方缺口的平方根满足一个二次不等式。这让半径 $1/200$ 的复尺度盘就足以将全局取优点限制到内域，随后可在半径 $1/4$ 的盘上收紧欧氏距离界。两个实偏转中心相距超过 $0.45$，所以每个全局取优基都落入原有半径 $10^{-3}$ 的两个分离邻域之一。[全复基定位推导与矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/2548#issuecomment-7243835901)

首项的约化 Hessian 还可以给出显式下界（手工推导）。在平衡面 $D_0=0$ 上消去 $X$，令

$$
L(Z)=\frac{|Z|^2-2\mu S\operatorname{Re}Z}{2\mu},\qquad X=A_0+L(Z),\quad A_0=4\mu.
$$

代回上型首项得到

$$
U_0\big|_{X=A_0+L(Z)}=A_0^2+L(Z)^2+4(\operatorname{Im}Z)^2+I^2+|Y|^2.
$$

在 $Z=0$ 与 $Z=2\mu S$ 两个中心，按 $(\operatorname{Re}Z,\operatorname{Im}Z,I,\operatorname{Re}Y,\operatorname{Im}Y)$ 排列的 Hessian 均为
$$
\operatorname{diag}(2S^2,8,2,2,2),
$$
因为 $\nabla L=(-S,0)$ 或 $(S,0)$ 且 $L=0$。参数盒给出 $2S^2=2vw\ge1.7628$。在五个自由坐标中，以两分支的中心为圆心，取欧氏半径 $\rho=10^{-3}$。令
$$
\mu_-=\sqrt{1-0.79\cdot1.14},\quad S_+=\sqrt{0.79\cdot1.14},\quad
g_\Delta=\frac{\sqrt2\rho}{\mu_-},\quad
L_+=S_+\rho+\frac{\rho^2}{2\mu_-},
$$
则秩一项和 $2L\nabla^2L$ 的扰动分别至多
$$
2(2S_++g_\Delta)g_\Delta<0.01706762,\qquad
\frac{2L_+}{\mu_-}<0.00603015.
$$
所以首项约化 Hessian 在两个邻域内的最小特征值均大于 $1.7397$。[首项曲率界的推导与端点复算](https://github.com/the-omega-institute/trureturing-books/issues/2203#issuecomment-7241143812)

在同一参数盒内，对 $0<\varepsilon\le10^{-36}$，局部等成本图的约化 Hessian 在这两个邻域内的最小特征值均大于 $1.7396$（手工推导）。把六个实缩放坐标独立复化，在每个坐标的半径 $1$ 多圆盘和复尺度圆盘 $|\varepsilon|\le10^{-3}$ 上，取零尺度处为正的平方根支。坐标绝对值的上界从 $20000$ 放宽到 $20001$。对所用的小尺度，解析余项

$$
R_u=E_u-q-\varepsilon^4U_0,\qquad R_d=E_d-q-\varepsilon^2D_0
$$

满足

$$
|R_u|\le10^{30}|\varepsilon|^5,\qquad |R_d|\le10^{24}|\varepsilon|^3.
$$

令 $F_u=(E_u-q)/\varepsilon^4$、$F_d=(E_d-q)/\varepsilon^2$。半径 $1$ 的 Cauchy 估计给出 $F_u-U_0$ 和 $F_d-D_0$ 的 Hessian 逐项绝对值上界，分别为 $2\times10^{30}\varepsilon$ 和 $2\times10^{24}\varepsilon$。归一化等成本条件是 $F_d-\varepsilon^2 F_u=0$，其首项满足 $\partial_XD_0=-2\mu$、$\mu\ge\mu_-$。用一阶余项界控制等成本方程沿 $X$ 的导数，其绝对值大于 $0.6305$，从而得到从 $X=A_0+L(Z)$ 延拓的解析图 $X=X_\varepsilon(Z,I,Y)$。把该图代入 $F_u$ 后，链式法则给出的约化 Hessian 与首项约化 Hessian 的算子范数差小于 $3\times10^{-5}$，因此保有上述曲率下界。[Cauchy 导数证书与端点复算](https://github.com/the-omega-institute/trureturing-books/issues/2203#issuecomment-7241378323)

若保持线性平衡并取 $\kappa+8\mu^2q=\eta\varepsilon$，两处分支在有限 $\varepsilon$ 下的等成本点会偏离五阶阈值（手工推导）。固定 $\mu$ 与下型轻块，调相取 $C>0$ 和实数 $S$，保留其相对符号。令 $v,w$ 分别为下型轻块沿 $e_0,e_2$ 的对角元，$c=\sqrt{\mu^2+|S|^2}$。实际交换点满足 $\eta_{\mathrm c}(\varepsilon)=-8\mu^2c^2w+O(\varepsilon)$。对于有界的 $\eta$ 和充分小的正 $\varepsilon$，$\eta>\eta_{\mathrm c}(\varepsilon)$ 时反射支胜出，$\eta<\eta_{\mathrm c}(\varepsilon)$ 时零偏转附近的分支胜出。

在上述 $c=1$ 的参数盒内，对每个 $0<\varepsilon\le2\times10^{-8}$，两个分支邻域各有唯一的严格局部极小基（手工推导，模列相位与置换）。六个缩放坐标逐项偏离各自中心不到 $350\varepsilon$。固定其余坐标时，上、下型成本沿 $X$ 一升一降，最大成本在两者交点处最小。凯莱闭合控制复尺度半径 $1/4$ 内的成本分子。显式保留归一化成本的首项与一次项，再用 Cauchy 估计控制其余各阶，可在复尺度半径 $2\times10^{-6}$ 内延拓等成本图和各支的解析驻点。五个自由坐标距各自分支中心逐项至多 $10^{-3}$ 时，约化 Hessian 在所述实尺度内的最小特征值大于 $1.73$。

记反射支减去零偏转附近分支的最优平方成本差为 $\Delta E$。两支在缩放极限有相同的驻点值，且各支的首项成本在中心驻定。因此驻点的位移只从二阶起影响约化值。按《OMEGA 数学》§7.1 的射流复合方法将等成本图的一次系数代回上型成本，可将 $\Delta E/\varepsilon^5$ 相对 $-2|S|^2(\eta+8\mu^2w)$ 的误差和误差的一阶 $\eta$ 导数均控制在 $4.4\times10^6\varepsilon$ 内。归一化差在 $[-2,2]$ 严格递减且两端异号，唯一交换点满足

$$
|\eta_{\mathrm c}(\varepsilon)+8\mu^2w|<2.5\times10^6\varepsilon.
$$

交换点上方由反射支取优，下方由零偏转附近的分支取优。在上文全复基定位所覆盖的尺度内，全局取优必在这两支中，故交换点上两支同时全局取优。[等成本图的射流、余项界与原矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/2566#issuecomment-7244001035)

若允许轻块形状随 $\varepsilon$ 变化，固定平面可以在等成本点上精确取优（手工推导）。固定共同尺度 $c$，让 $t=v/c$ 和 $r=w/c$ 独立微调，保持 $S=-c\sqrt{tr}$、$\mu=c\sqrt{1-tr}$ 及上述线性平衡。两条归一化横向梯度在 $\varepsilon=0$ 的延拓值为 $(r-t)\sqrt{tr/(1-tr)}-1$ 和 $2-4t+r$。在共同零点 $t\simeq0.783854$、$r=4t-2$，第一式沿第二式的零线严格递增，所以两梯度对形状的雅可比可逆。

令 $z_0=(t_0,r_0)$ 为此极限形状，$J_0$ 为两条极限横向条件在 $z_0$ 的雅可比。对 $c=1$ 和每个 $0<\varepsilon\le2\times10^{-8}$，沿两支的实际交换曲线，固定平面恰在以 $z_0$ 为中心、半边长 $10^{-3}$ 的形状盒内的唯一形状 $z_\varepsilon$ 达到全复基最小值。记下文九阶代价中的系数 $U,V$ 取在 $z_0$，则

$$
\begin{aligned}
d &=-J_0^{-1}(U,V)^{\mathsf T}\simeq(-0.0597672,-0.0240174),\\
d_2&\simeq(-1.13390342,-0.23206483),\qquad
d_3\simeq(-3.77800316,-0.79278429),\\
d_4&\simeq(-10.71953409,-5.08214928),\\
\|z_\varepsilon-z_0-\varepsilon d-\varepsilon^2d_2-\varepsilon^3d_3-\varepsilon^4d_4\|_\infty
&<36\varepsilon^5.
\end{aligned}
$$

使用精确系数时，一次、二次与三次形状近似的误差分别小于 $1.134\varepsilon^2$、$4.20\varepsilon^3$ 与 $10.721\varepsilon^4$。前两阶由轻块形状决定。记 $\eta_0(z)=-8(1-tr)r$，第三阶首次读到换支参数，只用极限值 $\eta_0(z_0)$。第四阶开始需要知道换支参数怎样移动。

按《OMEGA 数学》§5.1 的凯莱闭合写出平面内的等成本角 $\sin\phi=\varepsilon^3X$。消去该角的导数后，用 §8.1–8.2 的截断乘积与凯莱射流展开两个横向残差，再逐阶用 $-J_0^{-1}$ 校正形状。第二残差的分子中含 $X$ 的二阶项相消，两条残差直到三阶才用到含 $\eta$ 的 $X$ 一次项。设 $\Lambda$ 为三阶形状系数对固定 $\eta$ 的导数，则实际换支相对于冻结 $\eta_0(z_0)$ 对 $d_4$ 的修正为 $\bigl(a_0+D\eta_0(z_0)d\bigr)\Lambda$，约为 $(2.21592870,0.30455685)$。

固定形状 $z_0$ 的换支斜率 $a_0\simeq2.477171014$ 来自两支的二阶驻点成本差，固定形状的一次近似误差小于 $13\varepsilon^2$。若只让等成本角移动，把横向偏转固定在两支首阶中心，斜率约为 $2.729590381$。横向驻点移动后，各支的二阶成本减去相应 Hessian 二次型的一半。形状漂移又贡献 $D\eta_0(z_0)d\simeq-0.766267928$，所以沿调谐形状的换支斜率约为 $1.710903086$。控制两支成本差的射流余项可将一次换支近似的误差传到横向条件，两条横向残差对换支参数的导数从三阶开始。再用半径 $0.02$ 的复尺度盘控制平面残差的解析尾项，实形状盒的收缩界便给出上述五阶误差。

调谐后的平面基在等成本图上驻定，正定二次变分使它在零偏转支取优。全复基定位把全局极小限制在两支内，因而在交换点平面基与反射支达到同一全局最小值。反过来，任何全局取优的平面基都含法线为一列，只能来自零偏转支，并须满足同一组横向条件。[换支斜率与余项证书](https://github.com/the-omega-institute/trureturing-books/issues/2592#issuecomment-7244895989) · [形状射流与原矩阵复算（手工推导）](https://github.com/the-omega-institute/trureturing-books/issues/2592#issuecomment-7245174335) · [实际换支证书](https://github.com/the-omega-institute/trureturing-books/issues/2566#issuecomment-7244001035) · [全复基定位](https://github.com/the-omega-institute/trureturing-books/issues/2613#issuecomment-7244299353)

要在调谐形状上判断哪一支取优，须把阈值和换支系数都在移动的形状上求值。以 $a(z),b(z)$ 表示固定形状时换支偏移的一、二阶系数。形变 $z_\varepsilon=z_0+\varepsilon d+O(\varepsilon^2)$ 将 $a(z)$ 的方向导数带入二阶项，故

$$
\left|\eta_{\mathrm c}(\varepsilon,z_\varepsilon)-\eta_0(z_\varepsilon)
-a_0\varepsilon-B\varepsilon^2\right|<70\varepsilon^3,
\qquad B=b(z_0)+Da(z_0)d .
$$

代入一次换支近似后，两支归一化驻点成本的三阶差给出 $b(z_0)\simeq10.68382329$，形状漂移再贡献 $2.05558761$，合成 $B\simeq12.73941090$。用三次形状近似代入成本差的射流，再以 Cauchy 导数界控制形状误差，便得到同一尺度内的三阶余项。在 $|\eta|\le2$ 内，参数比上述二次近似高出 $70\varepsilon^3$ 时反射支取优，低出 $70\varepsilon^3$ 时零偏转附近的分支取优。 [二阶换支系数与原矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/2592#issuecomment-7245036767)

若保持形状和 $\mu$ 固定，两支实际等成本时，可从零偏转附近的两个方向算出固定平面的代价。

$$
\begin{aligned}
D_{\mathrm{plane}}-D_*={}&8\sqrt6\,\mu^2c^3
\left[(2c-4v+w)^2+\left(c-\frac{S(v-w)}{\mu}\right)^2\right]\varepsilon^7\\
&+O(\varepsilon^8).
\end{aligned}
$$

第一平方来自轻块法线的偏转，第二平方来自取优基中上型重线对应的轴向平面外偏转。任一平方为正时，七阶就是首项。两项同时消失的条件是 $w=4v-2c$ 和 $S(v-w)=\mu c$。这确定了唯一的参数比例，且 $S<0$。[任意复基的分支定位、等成本曲线与矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/2142#issuecomment-7240252783)

在这个比例上，两支实际等成本时，横向梯度的一阶项同时消失。二阶梯度给出九阶首项（手工推导）

$$
\begin{aligned}
U&=c(c-v)+\mu^2w/c,\\
V&=6v^2-8vc+3c^2-\mu^2(2v/c+25/6),\\
D_{\mathrm{plane}}-D_*&=8\sqrt6\,\mu^2c^3(U^2+V^2)\varepsilon^9
  +O(\varepsilon^{10}).
\end{aligned}
$$

该比例上 $v<c$，所以 $U>0$。固定平面仍有严格正的代价，首项来自横向梯度的二阶残量。[全复基推导与直接矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/2162#issuecomment-7240373923)

沿原零模抬升最轻质量平方时，两套质量本征基保持不变，正交端点的调谐形状随谱隙移动（手工推导）。在 $c=1$ 的上述实参数族中，保留重线、次重谱与原调参定义，在两部门各加 $\rho_j\varepsilon^k P_{j,0}$，其中 $P_{j,0}$ 是原零模投影，$\rho_j$ 为小的非负常数。记 $z_\varepsilon^\rho$ 为两支局部极小同成本且近平面支保留法线时的调谐形状，$z_\varepsilon^0$ 为秩一轻块的对应形状。对 $k\ge5$，在充分小的正尺度，令 $\mu_0^2=1-t_0r_0$，有

$$
z_\varepsilon^\rho-z_\varepsilon^0
=\varepsilon^{k-4}J_0^{-1}
\begin{pmatrix}
0\\
\bigl(\rho_u-2t_0r_0\rho_d/(t_0+r_0)\bigr)/(8\mu_0^2)
\end{pmatrix}
+O(\varepsilon^{k-3}).
$$

《OMEGA 数学》§5.1 的凯莱共轭和 §8.1 的截断乘积给出这四阶的差距。最轻谱先改变平面等成本角，再使原线性平衡在第二条归一化横向条件中留下残量。因此八阶质量平方已能改写四阶形状系数。要对两个部门任意独立的小抬升保住该系数，最小的整数阶是九阶。固定形状时，两支共用的首项成本漂移相消，换支参数的首个直接变化为 $8\mu^2\rho_d\varepsilon^{k-2}/(t+r)$，余项为 $O(\varepsilon^{k-1})$。这些渐近式描述两支局部极小。[临界阶推导与矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/2758#issuecomment-7245339395)

若两个部门按固定比例抬升，首项可以抵消。取 $\rho_d>0$ 且 $\rho_u/\rho_d=2t_0r_0/(t_0+r_0)\simeq0.92743612$。无抬升形状随 $\varepsilon$ 移动，使首阶失配在下一阶重新出现。同一阶还读到下型重轻谱隙的变化。把这两项代回第二条横向条件，得到

$$
z_\varepsilon^\rho-z_\varepsilon^0
=\rho_d\varepsilon^{k-3}w+O(\varepsilon^{k-2}),\qquad
w\simeq(0.04109842,-0.01773144),\qquad k\ge5.
$$

七阶抬升因此已改写四阶形状系数，八阶抬升则把首个变化推到五阶。对这个固定比例，保持原形状展开至四阶的最小整数阶是八阶。[射流推导、低阶边界与原矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/2758#issuecomment-7245585701)

允许比例随尺度变化，就能补偿形状漂移与谱隙变化。令 $f(t,r)=2tr/(t+r)$，取 $\rho_u(\varepsilon)/\rho_d=f(z_0)+B\varepsilon$，其中

$$
B=Df(z_0)d+\mu_0^2t_0 f(z_0)+\frac{2\mu_0^2 r_0}{t_0+r_0}\simeq0.16027023.
$$

将无抬升形状的二阶射流代入平面等成本式，再保留上型横向对角差与非对角耦合共同缩小的谱隙因子，得到

$$
z_\varepsilon^\rho-z_\varepsilon^0
=\rho_d\varepsilon^{k-2}w_2+O(\varepsilon^{k-1}),\qquad
w_2\simeq(-0.19682036,0.08491586),\qquad k\ge5.
$$

在充分小的固定正振幅及这个一次比例下，保持原四阶展开的最小整数阶降为七阶，六阶仍改写四阶系数。[二阶响应推导、非零区间证书与原矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/2758#issuecomment-7245873559)

再给比例加上 $B_2\varepsilon^2$，可以消去第二条横向条件的这一项。取 $B_2=-8\mu_0^2(J_0w_2)_2\simeq-0.76753422$，对 $k\ge5$，两支局部极小等成本时的形状差为

$$
z_\varepsilon^\rho-z_\varepsilon^0
=\rho_d\varepsilon^{k-1}w_3+O(\varepsilon^k),\qquad
w_3\simeq(-0.30467684,0.21590651).
$$

此时保持四阶展开的最小整数阶是六。五阶抬升仍会改写四阶形状。沿原形状，第一条横向条件的首个谱响应来自下型非对角元与对角差的共同缩小，以及上型非对角元在分母中的变化。其 $\rho_d\varepsilon^{k-1}$ 系数 $(t_0r_0-2)/(t_0+r_0)<0$ 只读比例的常数项，因此继续添加比例的高次项也无法消去五阶抬升留下的四阶残差。[两条横向条件的射流推导、区间证书与原矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/2758#issuecomment-7245999516)

六阶抬升后，两支仍覆盖有限尺度上的全部全复基取优点（手工推导）。取 $t\in[0.78,0.79]$、$r\in[1.13,1.14]$、$|\eta|\le2$，在每个固定尺度扫描 $\eta$ 时固定振幅 $0\le\rho_u,\rho_d\le1$，包括上述二次比例。以抬升后的上型端点成本为共同基准，两个缩放成本保留原凯莱坐标中的零阶与一阶射流。按下型成本的一次修正调整同一分支的试探分角，比较上型成本时只余下与偏转距离成正比的一次项和二阶余项，首项成本则以偏转距离的平方增长。对 $0<\varepsilon\le2\times10^{-8}$，任一全局取优复基经列置换和调相后，在六维缩放坐标中距两个原分支中心之一小于 $3600\varepsilon\le7.2\times10^{-5}$。消去平面分角后，两支各有一个局部极小，约化 Hessian 的最小特征值均大于 $1.73$。固定形状扫描 $\eta$ 时，两支恰交换一次，交换点上的两支给出全部全局取优基。 [分支内比较、曲率界与矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/2758#issuecomment-7246484159)

在 $0<\varepsilon\le10^{-12}$ 且振幅固定时，沿实际交换曲线，$z_0$ 的半边长 $10^{-3}$ 形状盒内恰有一个使平面基达到全复基最小值的形状 $z_\varepsilon^\rho$。它与秩一形状 $z_\varepsilon^0$ 的距离满足 $\|z_\varepsilon^\rho-z_\varepsilon^0\|_\infty<2\times10^4\varepsilon^2$。对上述二次比例，令 $a=\rho_d$，则

$$
\|z_\varepsilon^\rho-z_\varepsilon^0-a\varepsilon^5w_3\|_\infty<1.3\times10^{11}\varepsilon^6.
$$

因此二次比例下两形状相距不到 $0.45\varepsilon^5$，抬升后的形状相对原四次近似的余项小于 $37\varepsilon^5$。换支处的成本差抵消把交换参数的移动推到四阶。将这一误差传入两条横向方程，再用极限形状的逆雅可比收缩，得到上述有限尺度界。 [平面消元、收缩界与原矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/2758#issuecomment-7246334263)

若固定夹角与两套质量基，只让次重质量平方趋于零，最小破缺又以什么速度趋近锐界 $F$？记 $D_*$ 为这对矩阵在全部轮换本征基上的最小破缺。令两套归一次重质量平方分别为 $a\varepsilon,b\varepsilon$，其中 $a,b>0$，并固定 $0<\theta<\pi/2$。记 $\lambda_u=|V_{ub}|^2/\sin^2\theta$、$\lambda_d=|V_{td}|^2/\sin^2\theta$，它们分别是上、下型最轻质量线在顶底平面内的投影长度平方。手工推导给出

$$
D_*-F=\frac{\sqrt{3/2}\sin d}{2}(a\lambda_u+b\lambda_d)\varepsilon+O(\varepsilon^2).
$$

对固定的质量基和角度，首阶只读取最轻质量线在平面内的分量。在顶底平面内重做最优分角时，各部门的有效谱隙为 $1-a\varepsilon(1-\lambda_u)$、$1-b\varepsilon(1-\lambda_d)$，平面与法线间的矩阵元只在平方破缺的二次项中出现。任意使破缺达到最小的轮换基，在秩一极限都以顶底平面为一个坐标平面。控制偏离该平面的代价后，得到相同的首阶下界。因此在 $|V_{ud}|<1$ 时，差距的一次项系数严格为正。[首阶下界与矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/1902#issuecomment-7238657944)

**两套轻谱隙同时闭合时的共轭相位（手工推导）。** 固定顶底夹角，在实正交标架 $(t,v,n)$ 中取 $b=(4t+3v)/5$、$s=(-3t+4v)/5$ 和 $c=(4v+3n)/5$。记 $P_x=xx^*$，令 $A=P_t+\varepsilon P_c$、$B_q=P_b+hP_{Cs+qSn}$，其中 $C=\cos z$、$S=\sin z$、$|q|=1$。当 $\varepsilon=0$ 时，固定 $t,v$ 并将 $n$ 乘以 $\bar q^2$ 的共同酉变换把 $q$ 送到 $\bar q$。当 $h=0$ 或 $z=0$ 时，两组矩阵分别相同。因此，从秩一端点的开邻域上取任意固定的 $C^3$ 共同酉不变量，其共轭相位读数之差在三个坐标平面上都为零。沿三个参数依次应用微积分基本定理即得联合界 $O(|\varepsilon h z|)$，且在单位圆上对 $q$ 一致成立。

当 $0<\varepsilon,h<1$，两套质量平方谱均为简单谱。把 $q$ 换为 $\bar q$ 会逐项共轭 CKM 矩阵，保留全部九个模平方，同时反转 $J=\operatorname{Im}(V_{cs}V_{tb}\overline{V_{cb}V_{ts}})$ 的符号。直接计算重叠得 $J=-(432/3125)CS\operatorname{Im}q$，而对易子行列式给出
$$
W(q)=\operatorname{Im}\operatorname{tr}(A^2B_q^2AB_q)
    =\varepsilon(1-\varepsilon)h(1-h)J .
$$
因此，当 $h=\varepsilon/2$、$\tan(z/2)=\varepsilon/2$、$q=i$，迹读数之差 $W(q)-W(\bar q)=-(432/3125)\varepsilon^3+O(\varepsilon^4)$。这个三次项来自两个轻谱隙和一个倾角因子。在同一路径上，质量基中的 $J$ 为一阶小量。从 $W$ 恢复它需要除以趋零的谱隙乘积。[对易子恒等式](https://doi.org/10.1103/PhysRevLett.55.1039) · [有理 Cayley 坐标的精确复算](https://github.com/the-omega-institute/trureturing-books/issues/1928#issuecomment-7244676070)

**分辨两种相位时的倾角切换（手工推导）。** 沿用这组质量线，记上型谱隙为 $g=\varepsilon$，下型谱隙为 $h=2/5$，并把倾角和相位同时写进下型矩阵 $B_{u,p}$。在 $g=0$ 时，共同酉变换固定顶底平面并让法线乘以 $-i$，故相同倾角的相位 $i$ 与相位 $1$ 等价。开隙后，以倾角 $z$、相位 $i$ 为参考，在相位 $1$ 下拟合倾角 $0\le w\le\pi/2$。损失取 $\operatorname{tr}(P_tB)$、$\operatorname{tr}(AB)$、$\operatorname{Im}\operatorname{tr}(A^2B^2AB)$ 三个读数的平方残差之和。令 $z_*(g)$ 为零倾角首次与正倾角同为全局最优时的参考倾角。对整个 $0<g<1$，有 $0<g z_*'(g)<z_*(g)$。因此谱隙增大时，切换角变大，而单位谱隙的切换角变小。

令 $m=9h/25$、$a=1+31g/225$、$d=32g/15$。相对于零倾角，前两个读数的偏移为 $-m\sin^2u$ 与 $m(d\sin u\cos u\,\operatorname{Re}p-a\sin^2u)$。拟合相位的第三个读数恒为零。令 $r=a-d\cot w$、$x=a-r$、$K=d^2/(d^2+x^2)$。对 $w>0$，损失减去零倾角的损失，再除以 $m^2\sin^4w$，得 $1+r^2-2\sin^2z(1+ar)/K$。当 $1+ar\le0$ 时，此差值为正。在其余区间上，首次同成本由下式给出。

$$
\sin^2 z_*=\min_{-1/a<r\le a} H_g(r),\qquad
H_g(r)=\frac{K(1+r^2)}{2(1+ar)}.
$$

$H_g$ 在左端趋于无穷，在右端等于 $1/2$ 且斜率为正，故极小值在内部，且 $0<z_*<\pi/4$。在切换角处，乘以 $d^2$ 后的归一化损失差是非负三次多项式。每个内部零点的重数都是偶数，所以只有一个内部零点，且恰为二重。相应的极小点随 $g$ 光滑变化。

在极小点，$\partial_r\log H_g=2r/(1+r^2)-a/(1+ar)+2x/(d^2+x^2)=0$。若 $r\le-1/3$，末项小于 $2/x$，且 $2(1+ar)-ax=2-a^2+3ar\le2-a^2-a<0$，故导数为负。若 $r\ge1/2$，前两项的通分分子为 $ar^2+2r-a\ge1-3a/4>0$，故导数为正。因此极小点满足 $-1/3<r<1/2$。

对此极小值求导时，驻点条件消去了 $r$ 的导数。下式的最后一个等式也用到了同一个驻点条件。

$$
\begin{aligned}
g z_*'\cot z_*
&=\frac{x(1-r)}{d^2+x^2}-\frac{(a-1)r}{2(1+ar)}\\
&=1-K-\frac{(a-1)x(1-r^2)}{2(1+ar)(1+r^2)} .
\end{aligned}
$$

若 $r\le0$，第一行直接为正。若 $r>0$，其第一项大于 $1/24$，因为 $x,1-r>1/2$ 且 $d^2+x^2<6$。第二项的绝对值小于 $31/900$。另一方面，$-1/3<r<1/2$ 与 $a<4/3$ 给出 $1-r^2+2ar>0$，所以 $H_g(r)<K$。由第二行和 $\sin z_*\le z_*$ 可得 $g z_*'\cot z_*<1-K<\cos^2 z_*<z_*\cot z_*$。

用有理凯莱坐标复算，在 $g=1/4$ 时，$z_*\in(0.324813,0.324834)$、$z_*/g\in(1.299255,1.299334)$。在 $g=3/4$ 时，$z_*\in(0.604475,0.604495)$、$z_*/g\in(0.805967,0.805993)$。角度以弧度计。角度界由 $\tan(z_*/2)$ 的有理区间和反正切交错级数得到。[相位族与矩阵读数](https://github.com/the-omega-institute/trureturing-books/issues/1928#issuecomment-7244676070)

固定极限质量矩阵对时，带符号 $J$ 的歧义有精确区间。保留孤立的顶投影 $P$ 与简单下型谱的投影 $Q_d,Q_s,Q_b$，令 $p_j=\operatorname{tr}(PQ_j)$。若仅上型轻谱隙闭合，可达的极限值为
$$
-\frac{\sqrt{p_dp_sp_b}}2\le J\le\frac{\sqrt{p_dp_sp_b}}2.
$$
调整下型基的相位，使顶行是实单位向量 $r=(\sqrt{p_d},\sqrt{p_s},\sqrt{p_b})$。将粲行写成 $x+iy$，其中 $x,y\in r^\perp$。于是 $x\times y=\kappa r$，Gram 恒等式与单位范数给出 $\kappa^2\le1/4$。通用四元组给 $J=-\kappa r_dr_sr_b$。取 $a\times b=r$ 的实正交单位对，再置 $x=\cos t\,a$、$y=\sin t\,b$。补全酉矩阵并沿该基打开轻谱隙，便实现整个区间。证明也容许顶行坐标为零。 [OmegaMath Gram 恒等式](https://github.com/the-omega-institute/trureturing/blob/ec34dca18974c7ccc035a1a2d59d6051dbe6948b/D5/S3/QuantumBounds/LagrangeGramIdentity.lean#L17) · [通用四元组](https://github.com/the-omega-institute/trureturing/blob/ec34dca18974c7ccc035a1a2d59d6051dbe6948b/D5/S3/Quantum/Gauge/CKMFlavorJarlskog4D.lean#L359)

两套轻谱隙都闭合时，固定顶、底投影并写 $c=\sqrt{\operatorname{tr}(PQ_b)}$。相容区间为 $[-c(1-c^2)/4,c(1-c^2)/4]$。转动下型轻质量基，在区间端点实现 $p_d=p_s=(1-c^2)/2$。只有 $c=0$ 或 $c=1$ 时极限唯一，值为零。若再给定全部九个相容的模，则粲行与顶行的三角形边长为 $|V_{cj}||V_{tj}|$，其两倍面积给 $|J|$。面积非零时两个取向给相反符号。

同一界也可只用质量算子表示。取 $G_{ij}=\operatorname{tr}(PB^{i+j})$，$0\le i,j\le2$，谱 Vandermonde 分解给 $\det G=\Delta_B^2p_dp_sp_b$。对易子恒等式给 $|\det[A,B]|\le\Delta_A\sqrt{\det G}$，重根处仍成立。若 $B$ 为简单谱，$\det G=0$ 恰当顶线正交于某条下型本征线。 [OmegaMath 对易子恒等式](https://github.com/the-omega-institute/trureturing/blob/ec34dca18974c7ccc035a1a2d59d6051dbe6948b/D5/S3/Quantum/Gauge/KobayashiMaskawaJarlskogRigidity.lean#L549)

沿这条路径，两对矩阵在秩一端点重合。记 $B_\pm=B_{\pm i}$。对 $0<\varepsilon\le1/4$，以两部门 Frobenius 范数的平方和开根计距离，并在所有共同酉共轭中取最小值 $d_{\mathrm{orb}}$。距端点越近，轨道距离的首项越精确地由下型轻平面决定。 $d_{\mathrm{orb}}=\sqrt2\,\varepsilon^2+O(\varepsilon^3)$.

恒等对齐的代价为 $\sqrt2\,\varepsilon CS=\sqrt2\,\varepsilon^2+O(\varepsilon^4)$。紧致性保证最小值由某个酉矩阵 $U$ 取得。将残差右乘 $U$，再用 $B_+-B_-=O(\varepsilon^2)$，可得 $[U,A],[U,B_-]=O(\varepsilon^2)$。在各自的质量基中，连接重线和轻平面的矩阵元所乘的谱隙至少为 $1-\varepsilon$，因此 $[U,P_t],[U,P_b]=O(\varepsilon^2)$。前者控制与 $t$ 相连的非对角元，后者控制其余非对角元和对角差 $U_{vv}-U_{tt}$。由 $\varepsilon[U,P_c]=[U,A]-[U,P_t]$，再用 $25[U,P_c]_{nv}=7U_{nv}+12(U_{nn}-U_{vv})$，得 $U_{nn}-U_{vv}=O(\varepsilon)$。酉性允许除去一个整体相位，使 $U=I+O(\varepsilon)$，同时 $U_{sn},U_{ns}=O(\varepsilon^2)$。

将 $B_+U-UB_-$ 压缩到下型轻平面 $(s,n)$，两项重投影都消失。压缩块的 $sn$ 元为 $h(C^2-S^2)U_{sn}-ihCS(U_{ss}+U_{nn})$，$ns$ 元为 $-h(C^2-S^2)U_{ns}+ihCS(U_{ss}+U_{nn})$。由 $2hCS=\varepsilon^2+O(\varepsilon^4)$，两项的首阶分别为 $-i\varepsilon^2$、$i\varepsilon^2$，余项均为 $O(\varepsilon^3)$。把两项的平方模相加再开根，便得到与恒等对齐首项一致的 Frobenius 下界。[尖锐系数的手工推导](https://github.com/the-omega-institute/trureturing-books/commit/e74cb11cd44b9b861a037806cf2a087890ad6479)

再让上型次重特征线向顶底平面靠拢，取 $a=\kappa\varepsilon$、$c=(v+an)/\sqrt{1+a^2}$，其中 $\kappa\ge0$ 固定。仍取 $A=P_t+\varepsilon P_c$、$B_\pm=P_b+hP_{Cs\pm iSn}$、$h=\varepsilon/2$ 和 $\tan(z/2)=\varepsilon/2$。两套 CKM 矩阵的九个模仍逐项相等，此时距离满足 $d_{\mathrm{orb}}^2=\varepsilon^4\min(8\kappa^2,2)+O(\varepsilon^5)$。两种对齐方式的竞争可以直接算出。将残量压到两个轻平面后，只剩法向相位 $\lambda$，其中 $|\lambda|=1$。记 $x=\varepsilon a/(1+a^2)$、$y=hCS$，其精确平方代价为 $2x^2|1-\lambda|^2+2y^2|1+\lambda|^2$。重线的谱隙迫使任一取优酉矩阵在去掉整体相位后距这种重定相至多 $O(\varepsilon^2)$，故压缩后的代价给出同首项的下界。$\kappa<1/2$ 时取优法向相位趋于 $-1$，$\kappa>1/2$ 时趋于 $+1$。$\kappa=1/2$ 时所有相位的首项相同，$\kappa=0$ 时翻转法线即给出精确等价。[重定相计算与误差估计](https://github.com/the-omega-institute/trureturing-books/commit/2d7be145c35d948d4b6959db6e2930bbd5af9dbb)

**正交端点附近，首阶取优的平面仍有高阶代价（手工推导）。** 取端点重线的单位向量 $e_0,e_1$ 与平面单位法线 $e_2$。将下型参考质量基在顶底平面内转向上型重线，使夹角为 $\pi/2-\mu\varepsilon$，并令归一次重谱为 $a\varepsilon,b\varepsilon$，其中 $\mu,a,b>0$。当两轻块的首阶非对角元均非零，且首阶最优分角在两侧都为正时，平面最优破缺 $D_{\mathrm{plane}}$ 与全基最优破缺 $D_*$ 有相同的首阶系数。平衡两部门的平方破缺后，偏转法线的二次代价为正，而轻块的非对角元可以产生线性变化。原基中 $O(\varepsilon^2)$ 的偏转因而能给出 $O(\varepsilon^3)$ 的破缺改进。若三阶系数消失，将分角的漂移计入法线方向的变分后，仍得到严格为正的五阶系数。因而在这两个轻块与内点分角的条件下，对充分小的正 $\varepsilon$，固定平面总会高估最小破缺。[五阶系数的推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/1983#issuecomment-7239062129)

例如取 $\mu=a=b=1$，端点次重线由 $c=(e_1+e_2)/\sqrt2$、$s=(e_0+i e_2)/\sqrt2$ 张成。两侧在首阶各分一半偏角，但 $D_{\mathrm{plane}}-D_*=(\sqrt3/16)\varepsilon^3+O(\varepsilon^4)$。[匹配上下界、三阶消失条件与矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/1983#issuecomment-7238976867)

**顶底夹角与次重谱同阶时（手工推导）。** 若连顶底夹角也随次重谱缩小，单靠顶底平面分角会漏掉同阶的轻块代价。取顶线单位向量 $e_0$，在其正交补中固定上、下型参考次重单位向量 $c,s$ 及转动方向 $v$。把下型参考质量基在 $e_0,v$ 平面内整体转过 $\theta=\mu\varepsilon$，并令两套归一次重质量平方分别为 $a\varepsilon,b\varepsilon$，其中 $\mu,a,b>0$。记 $D_*$ 为所有轮换本征基上的最小破缺，令 $\kappa=2|\langle c,s\rangle|^2-1$、$r_w=wa^2/4$、$s_w=(1-w)b^2/4$。则

$$
\begin{aligned}
q(w)&=\mu^2w(1-w)+\frac{r_w+s_w-\sqrt{(r_w-s_w)^2+4r_ws_w\kappa^2}}{2},\\
D_*&=\varepsilon\sqrt{6\max_{0\le w\le1}q(w)}+O(\varepsilon^2).
\end{aligned}
$$

轮换基中靠近 $e_0$ 的线承担两条重线之间的偏移，其余两条线分担轻块的非对角项。以 $w$ 和 $1-w$ 加权两个部门的平方破缺，前一项配平方，后一项化为两条轻质量线的布洛赫向量所张成平面上的本征值计算。在 $q$ 的唯一最大点 $w_*$，轮换重线的首阶偏移为 $(1-w_*)\mu\varepsilon v$，可选轻线使两部门的首阶破缺相等。两线锐界的首阶值 $\sqrt{3/2}\,\mu$ 当且仅当 $c,s$ 同线或正交时达到。

例如在标准正交基 $(e_0,e_1,e_2)$ 中取 $\mu=a=b=1$、$v=c=e_1$、$s=(e_1+i e_2)/\sqrt2$。最优首阶系数为 $3/2$。若规定一条轮换本征线是顶底平面的法线 $e_2$，最小首阶系数升至 $5\sqrt6/8>3/2$。允许两条轻轮换线重新取向，才可达到真实最小值。[全局推导、取优基与矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/1928#issuecomment-7238762769)

**趋于正交时的分角截断点（手工推导）。** 取端点重线 $e_0,e_1$ 和平面法线 $e_2$ 为正交单位基，把下型参考质量基在顶底平面内朝上型重线转过 $\mu\varepsilon$。两套归一次重谱均与 $\varepsilon$ 成正比。除去共同因子 $\varepsilon$ 后，记两部门固定的秩一轻块在 $(e_1,e_2)$、$(e_0,e_2)$ 中的非对角元为 $C,S$，上型的对角元为 $p,p_2$，下型在 $e_0$ 上的对角元为 $v$。在截断等号 $q=|C|^2=|S|^2+\mu^2$ 处，假设 $\mu>0$ 且 $C,S\ne0$，令 $L=|(p-p_2)C|$。保留平面法线时，上型非对角成本在端点基已达最小，下型比它略低，因此对充分小的正 $\varepsilon$，平面最优破缺恰为 $D_{\mathrm{plane}}=\sqrt{6q}\,\varepsilon$。允许法线偏转后，手工计算给出

$$
D_{\mathrm{plane}}-D_*=\frac{\sqrt6}{2\sqrt q}
\begin{cases}
\tfrac32 L(2\mu^2 L)^{1/3}\varepsilon^{7/3}+O(\varepsilon^{8/3}), & p\ne p_2,\\
8qv\mu^2\varepsilon^4+O(\varepsilon^{9/2}), & p=p_2.
\end{cases}
$$

上型轻块的两个对角元不等时，偏转法线能线性降低上型成本。下型成本因法线偏转而二次上升，需要靠平面转角来抵消，而该转角又给上型带来二次代价。平衡这两种变化得到 $7/3$ 阶。对角元相等时，法线偏转对上型的收益从二次项开始，首项由下型在端点基留下的余量决定。两种情形的首项系数都为正。[完整上下界与矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/2016#issuecomment-7239160733)

在 $1\,\mathrm{TeV}$ 的参考输入表 2 中，$y_c/y_t\le0.00316/0.8573$，$y_s/y_b\le0.000271/0.01392$，因此可取 $g=0.9996$。沿用上面的保守混合输入，$|V_{tb}|>0.98$ 使 $d=\theta$，而 $\sin\theta\ge |V_{cb}|>0.035$ 使破缺严格大于 $0.0428$。用表 2 的边际区间构成输入盒时，仍有 $d=\theta$。由 $|V_{tb}|=\cos\theta_{23}\cos\theta_{13}$，$\sin^2\theta$ 随两个混合角分别增大。代入下端点 $\theta_{23}=0.04233$、$\theta_{13}=0.00369$，得破缺严格大于 $0.0520$。[参考输入表 2](https://arxiv.org/pdf/2510.01312v2#page=14) · [CKM 标准参数化，式 (12.3)](https://pdg.lbl.gov/2024/reviews/rpp2024-rev-ckm-matrix.pdf#page=1)

**正交端点的过渡区（手工推导）。** 当顶底夹角为 $\pi/2-\mu\varepsilon$（$\mu>0$）时，取端点重线 $e_0,e_1$ 和平面法线 $e_2$ 为正交单位基。下型质量基在重线平面内整体转向上型重线。除去次重谱的共同因子 $\varepsilon$，设两部门秩一轻块的非对角元为 $C,S$，上型的对角元为 $p,p_2$。令 $q=|C|^2$、$L=|(p-p_2)C|$、$k=(q-|S|^2-\mu^2)/\varepsilon^{2/3}$，并记 $x_+=\max(x,0)$。当两轻块耦合均趋于非零极限且上型对角元的极限不等时，对有界 $k$ 有一致渐近式

$$
\begin{aligned}
D_{\mathrm{plane}}-D_*&=\frac{\sqrt6\,\varepsilon^{7/3}}{2\sqrt q}
\left[\frac{(-k)_+^2}{4\mu^2}-m(k)\right]+O(\varepsilon^{8/3}),\\
m(k)&=\min_{s\ge0}\left\{\frac{(s^2-k)_+^2}{4\mu^2}-2Ls\right\}.
\end{aligned}
$$

这里 $D_{\mathrm{plane}}$ 是固定平面法线时的最小破缺，$D_*$ 允许任意复轮换基。法线偏转量在原基中为 $O(\varepsilon^{4/3})$，其上型线性收益与下型引起的四次代价相竞争。括号严格为正，极小点满足 $s>\sqrt{k_+}$ 和 $s(s^2-k)=2\mu^2L$。因此跨越首阶分角截断点时，平面的代价仍为 $7/3$ 阶，系数随偏移连续变化。[一致上下界与矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/2033#issuecomment-7239259812)
:::

## 8.2 汤川层级障碍图谱：单希格斯、密度势、输运顶角与最小站点支撑 {#sec-ch08-yukawa-nogo}

既然精确轮换必须破缺，最自然的物理猜测是：直接把十九点壳的轻夸克模与壳上的希格斯模或近邻输运耦合起来，让质量层级自然涌现。然而，跨越单枚零点与千枚连续零点窗的全面证书，把整整五类直觉机制逐一封死：

| 被检机制 | 检验零点与模型口径 | 精确禁行上界 / 强制代价 | 参考目标与出处 |
| :--- | :--- | :--- | :--- |
| 单轻希格斯局域顶角 | #22027, #28325；共享十九站顶角，前三希格斯模任意复叠加 | **$m_c / m_t > 0.0272$**；放开全部 $19$ 模求上下比须 **$99.858\%$** 真空入重模，希格斯质量平方改动 **$> 2.015 \times 10^{28}\,\mathrm{GeV}^2$** | 参考 $m_c / m_t \approx 0.00361$；右夸克单调平滑仍给上/下比 $< 1.557$ |
| 任意站点密度势局部真空 | #11431 单枚；以及 $[10855, 12092]$ 全部 $1238$ 枚零点 | #11431 任意密度势局部真空 **$m_t / m_b < 2.690$**（扩散动能 $< 3.923$）；**全部 $1238$ 枚**荷三动能配任意密度势 **$m_t / m_b < 30$** | 参考 $1\,\mathrm{TeV}$ $m_t / m_b > 40$；实测剖面必有负曲率相位方向 $< -0.006\|h\|^2$ |
| 七轨道非负局域汤川 | #22027, #28325；极点加六三点轨道任取非负权，三轻希格斯模 | 上型夸克／带电轻子总范数比 **$m_u / m_\ell < 3.34$** | $1\,\mathrm{TeV}$ 参考窗下端 **$84.98$**（缺口逾 $25$ 倍） |
| 单腿一步与三腿八系数输运 | #22027, #28325；三零点 (#11661, #11934, #22027) | 单腿输运至少一比低于目标 **$2.363\%$**；三腿八系数单枚可拟但重上块范数 **$> 16.63$**、真空四次迹系数 **$> 3.45 \times 10^{34}\,\mathrm{GeV}^2$**；三枚共用至少一比 **$< 98.7\%$** | 单枚校准交换失效（#28325 上 $m_u / m_\ell < 47.366$） |
| 最小站点支撑分类 | #11431 共同希格斯剖面；可微密度势驻态方程 | 达 $m_t / m_b$ 至少 **$8$ 站**（恰六组，全强制 **$m_c / m_t > 0.559$**；$9$ 站 $> 0.208$，$10$ 站 $> 0.01$）；双层级需 **$14$ 站**；驻态方程至少 **$16$ 站** | 少于 $16$ 站则在空站点留严格正场方程残差 |

### 8.2.1 单希格斯与任意密度势为何集体失灵

每一行数字背后都有硬核的变分几何理由（复算证书见 [`ch39-positive-orbit-yukawa.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-positive-orbit-yukawa.py)、[`ch39-minimum-flavor-support.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-minimum-flavor-support.py) 与 [Ω 复算说明](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/Ω复算说明.md)）：

- **单希格斯与重模脱耦势同水火**：在不外加味拟合系数的十九站点共享局域顶角下，前三轻希格斯模的任意复叠加都压不低粲顶比（$m_c/m_t > 0.0272$）。若硬把全部十九个希格斯分量都拉进来凑足上下型夸克整体范数比，至少要把希格斯真空期望平方范数的 **$99.858\%$** 倾泻到十六个重模上！对应的裸 Rayleigh 能标至少 $1.279 \times 10^{14}\,\mathrm{GeV}$，若要求该真空同时充当 $125.25\,\mathrm{GeV}$ 物理希格斯方向，原壳质量平方的厄米改动必须超过 **$2.015 \times 10^{28}\,\mathrm{GeV}^2$**（至少沿一方向负改动超 $1.63 \times 10^{28}\,\mathrm{GeV}^2$）——轻希格斯瞬间被重壳撕碎。即便只在右手夸克上加入任意共同非增拉普拉斯谱响应，两枚零点上的轻希格斯仍只能给出上下范数比 $< 1.557$。
- **任意密度势的相位盲区**：任意仅依赖各站密度 $|h_i|^2$ 的势能（哪怕非凸、哪怕跨站耦合）对站点相对相位浑然不觉；在 #11431 上，任何能凑出实测顶底层级的剖面都在保密度相位变分方向上带有严格负曲率（二阶变分小于 $-0.006\|h\|^2$），因此永远无法成为局部极小，所有真正的局部真空都被压在 $m_t / m_b < 2.690$（齐次凸势下甚至 $< 1.796$）。这一障碍绝非 #11431 的孤例：在连续区间 $[10855, 12092]$ 的**全部 $1238$ 枚实际零点**上，经 $1231$ 份单点证书与另 $7$ 枚的 $180$ 个方向分区认证，荷三动能加任意密度势的非零局部真空逐枚严格满足 $m_t / m_b < 30$。即便把 #11431 的 $117$ 条非树边权压到千分之一做对照，也只有单独篡改希格斯动能才能调到 $60.80$；若五荷共用同一两档边权，密度势局部真空仍被压死在 $3$ 以下，且一切回路相位均为 $\pm 1$ 时上下型奇异值直接逐项相等！

希格斯凝聚后，三代是否就能混合？取十九站的荷三磁拉普拉斯、均匀负二次项和站点上的正四次势，令 $\mu$ 为与拉普拉斯同单位的二次项系数的绝对值。全双钟环面的区间证书给出，当 $4\le\mu\le6.5$ 时真空具有非零场值，而每个驻点都在坐标轮换下不变。在上一节四个质量检验高度，把 $\mu$ 从 6.5 增至 100.5，逐高度的全局真空在整体相位外仍然唯一，且保持轮换。这样的局域希格斯场在三个内站取同一个值。若其余耦合保留轮换，它就无法连通两个不同的代际字符。[全相位驻点判据](https://github.com/the-omega-institute/trureturing-experiments/blob/e9f9e7a00b977d9244e2c0c57e8fdcca04aa55ab/experiments/ch39-omega-research/replay/ch39-higgs-character-stationarity.py) · [四个高度的全局真空检验](https://github.com/the-omega-institute/trureturing-experiments/blob/e9f9e7a00b977d9244e2c0c57e8fdcca04aa55ab/experiments/ch39-omega-research/replay/ch39-higgs-vacuum-density-gap.py)

### 8.2.2 输运顶角的反噬与最小站点支撑阶梯

单腿一步平行输运完全不够力（至少一项质量比跌在参考下限的 $2.363\%$ 以下）。放大到三条腿各自在原场与一次邻边输运之间组合的八复系数顶角（[`ch39-minimal-product-transport.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-minimal-product-transport.py)），确实可以在单枚零点（#22027 或 #28325，最少需两项乘积输运项）上把九个带电费米子质量与完整 CKM 一网打尽。但它马上交出一张天价账单：任何满足参考范数比与顶质量窗的解，在重—重上型汤川块上的谱范数都必然超过 **$16.63$**（#28325 上超过 $16.68$），进而沿线性希格斯背景把既有重阈值的每色费米子质量四次迹二次项系数推高至 **$3.45 \times 10^{34}\,\mathrm{GeV}^2$ 以上**，直接掀翻[第六章](ch06-higgs-portals-and-electroweak-scale.md)的希格斯门户与[第十一章](ch11-induced-gravity-and-dark-energy.md)的真空配平！（虽然在每条费米子腿上叠加两次基于手征质量映射 $B$ 的有限有理响应，可把单枚零点上 $M_Z$ 至 $M_P$ 内的一圈真空增量压到暗能量基准密度的 $2.49 \times 10^{-9}$ 以下，但三枚候选 `#11661, #11934, #22027` 共用任意八系数时，六个部门质量比中至少一个仍低于参考下限的 **$98.7\%$**，跨零点障碍依然屹立。）

这道跨零点障碍是八项字典上的定理。若把作用律扩充为每腿至多两次邻边输运，在原八项外任加一个含二次输运的单项，三枚候选就能以同一组九个复系数使六个质量比全部越过参考下限的 $98.7\%$，十九种加法中有十五种越过下限本身；这一层面只涉及质量比，九项能否完整命中尚不知道。取全部二十七项，同一组系数在 `#11661`、`#11934`、`#22027` 上同时重现九个带电费米子质量与完整 CKM。代价仍在真空一侧：逐零点证书只能把重—重上型谱范数强制到 $0.2976$ 以上，而对这一字典及其任一子字典，任何命中都把重阈值每色费米子质量四次迹的二次项系数推到 $1.13 \times 10^{31}\,\mathrm{GeV}^2$ 以上；现有跨零点见证的重块谱范数超过 $6.5 \times 10^4$，该系数超过 $5.7 \times 10^{40}\,\mathrm{GeV}^2$。放弃跨零点共用后，这一代价可以大幅降低，但只降在重—重块上：在这三枚零点上各取一组互不相同的系数，九个质量与完整 CKM 精确等于目标值，重—重上型块谱范数依次小于 $4.4319$、$4.4289$、$4.1574$，低于 $4\pi$ 而高于 $\sqrt{4\pi}$；同一组系数下，完整的未投影上型顶角与重双重态乘轻单态的混合块谱范数仍大于 $53.7$，四次迹的二次项系数仍大于 $7.3 \times 10^{32}\,\mathrm{GeV}^2$。单零点精确命中的重—重块下确界因此夹在逐零点证书的下界与这些上界之间，而只用“在该零点上精确命中”这一条件的论证给不出高于它的下界：要证明共用命中的重块更大，必须用到共用条件（[单零点精确命中](https://github.com/the-omega-institute/trureturing-experiments/blob/55ea415e5a3274df2401423715e5f1121339982d/experiments/ch39-omega-research/replay/%E5%8D%95%E6%9E%9A%E9%9B%B6%E7%82%B9%E4%B8%8A%E4%BA%8C%E5%8D%81%E4%B8%83%E9%A1%B9%E5%AD%97%E5%85%B8%E5%AD%98%E5%9C%A8%E9%87%8D%E9%87%8D%E4%B8%8A%E5%9E%8B%E5%9D%97%E8%B0%B1%E8%8C%83%E6%95%B0%E4%BD%8E%E4%BA%8E%E5%9B%9B%E7%82%B9%E5%9B%9B%E5%9B%9B%E7%9A%84%E7%B2%BE%E7%A1%AE%E5%AE%8C%E6%95%B4%E5%91%BD%E4%B8%AD%E4%B8%94%E5%90%8C%E4%B8%80%E9%9B%B6%E7%82%B9%E7%9A%84%E9%80%90%E9%9B%B6%E7%82%B9%E8%AE%BA%E8%AF%81%E4%B8%8D%E8%83%BD%E7%BB%99%E5%87%BA%E6%9B%B4%E9%AB%98%E4%B8%8B%E7%95%8C.md) · [区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/55ea415e5a3274df2401423715e5f1121339982d/experiments/ch39-omega-research/replay/ch39-single-zero-heavy-block-double-hop-hit.py)）。共用的精确命中确实存在：在上述跨零点见证的相对距离 $10^{-9}$ 以内，有一组二十七项系数，配上三枚零点各自的希格斯真空方向，使九个质量与完整 CKM 在三枚零点上同时精确等于目标值，其重—重上型块谱范数依次落在 $(66633.4, 66633.5)$、$(66488.6, 66488.7)$、$(65983.2, 65983.3)$ 内。共用条件也给出了更高的已认证下界：只要同一组系数在三枚零点上都使各部门质量矩阵的 Frobenius 范数取目标值（完整命中满足这一条件），三枚零点重—重块谱范数的最大值就大于 $0.6233$，高于逐零点证书在这三枚零点上的最大下界 $0.4473$；这条界约束的是三者中的最大值，不是每一枚。共用完整命中上这一最大值的下确界因此落在 $(0.6233, 66633.5)$ 内，是否超过 $\sqrt{4\pi}$、$4.44$ 或 $4\pi$ 都未判定；新下界仍低于单零点命中给出的上界，所以还不能断言共用一定抬高下确界（[共用精确命中与联合下界](https://github.com/the-omega-institute/trureturing-experiments/blob/444f698dc38dbbc4252ea49d8f91d5c66038c094/experiments/ch39-omega-research/replay/%E4%B8%89%E9%9B%B6%E7%82%B9%E5%85%B1%E7%94%A8%E4%BA%8C%E5%8D%81%E4%B8%83%E9%A1%B9%E7%B3%BB%E6%95%B0%E7%9A%84%E7%B2%BE%E7%A1%AE%E5%AE%8C%E6%95%B4%E5%91%BD%E4%B8%AD%E5%AD%98%E5%9C%A8%E4%B8%94%E5%85%B1%E7%94%A8%E6%9D%A1%E4%BB%B6%E6%8A%8A%E4%B8%89%E9%9B%B6%E7%82%B9%E9%87%8D%E9%87%8D%E4%B8%8A%E5%9E%8B%E5%9D%97%E8%B0%B1%E8%8C%83%E6%95%B0%E6%9C%80%E5%A4%A7%E5%80%BC%E7%9A%84%E4%B8%8B%E7%95%8C%E6%8A%AC%E5%88%B0%E9%9B%B6%E7%82%B9%E5%85%AD%E4%BA%8C%E4%B8%89%E4%B8%89.md) · [区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/444f698dc38dbbc4252ea49d8f91d5c66038c094/experiments/ch39-omega-research/replay/ch39-shared-zero-exact-hit-and-joint-heavy-bound.py)）。单零点上重—重块低于 $\sqrt{4\pi}$ 的完整命中是否存在，仍是开放问题（[扩充字典的可迁移性与重块界](https://github.com/the-omega-institute/trureturing-experiments/blob/e89ffddb8b8e299add2ac0edca523c221a17a4f8/experiments/ch39-omega-research/replay/%E6%AF%8F%E8%85%BF%E8%87%B3%E5%A4%9A%E4%B8%A4%E6%AC%A1%E9%82%BB%E8%BE%B9%E8%BE%93%E8%BF%90%E6%97%B6%E7%AC%AC%E4%B9%9D%E9%A1%B9%E5%8D%B3%E8%A7%A3%E9%99%A4%E4%B8%89%E9%9B%B6%E7%82%B9%E5%85%B1%E5%90%8C%E7%B3%BB%E6%95%B0%E7%9A%84%E8%B4%A8%E9%87%8F%E6%AF%94%E9%9A%9C%E7%A2%8D.md) · [区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/e89ffddb8b8e299add2ac0edca523c221a17a4f8/experiments/ch39-omega-research/replay/ch39-per-leg-double-hop-transfer.py)）。

同时，按站点稀疏度逐级扫描 #11431 揭露出清晰的最小支撑阶梯：要凑出 $1\,\mathrm{TeV}$ 的 $m_t / m_b$ 至少要用 **$8$ 个站点**（全壳恰有六组，全部强迫 $m_c / m_t > 0.559$；$9$ 站仍 $> 0.208$，$10$ 站仍 $> 0.01$，另有 $12$ 站精确匹配顶、底、粲）；任取 **$14$ 个站点**即可同时拟定顶底与粲顶、奇底双层级（任取 $18$ 站可拟定两张完整矩阵）；但若要求剖面真正满足任意可微密度势的驻态场方程，至少必须点亮 **$16$ 个非零站点**，否则空站上必然留下严格正残差。

为何不同超荷的轻子空间在站点局域顶角下天然互相错位？在[第九章](ch09-proton-stability-and-baryon-triality.md)与[第十三章](ch13-winding-ladder-and-joint-vacuum.md)的联合零点见证 #2,306,888,100,085 上，把荷 $1$ 的三轻模分别与荷 $2$、荷 $-4$ 的三轻模直接配对比较，给出最直观的几何解释（[`ch39-joint-zero-light-subspaces.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-joint-zero-light-subspaces.py)）：即使给十九个站点各自任选一个对角相位来对齐，均匀输入的荷 $1$ 轻态落入另一荷**重空间**的概率仍分别超过 **$38.321\%$** 与 **$37.290\%$**；即使进一步允许任意重排十九个站点，两者仍分别超过 **$31.060\%$** 与 **$31.097\%$**！不同超荷的轻子空间在站点基中天生大幅错开，这正是单希格斯与朴素站点局域汤川必然受挫的几何根源。

## 8.3 有理凯莱折叠、格拉姆幺正扩张与四步牛顿逼近 {#sec-ch08-cayley-folding}

要把味矩阵从离散球壳的有限维线性代数稳健地压缩进低能质量与混合算子，我们需要两块毫无浮点漂移的代数基石：一是用有理向量生成精确三维正交旋转的**凯莱—伴随桥梁**，二是把两个具有相同厄米格拉姆矩阵 $B^* B = A^* A$ 的味张量严格联系起来的**左幺正扩张定理**。这两块基石均已由 Lean 内核直接冻结验证：

::: {.theorem #thm-ou-ch08-cayley-orthogonal title="三维有理凯莱变换的正交性与四元数伴随同态律" lean="D5/S3/Quantum/AURICOmega/OmegaCayleyRotation.cayley_orthogonal D5/S3/Quantum/AURICOmega/OmegaCayleyRotation.ad_hom"}
在 `OmegaCayleyRotation` 中，记 `Cayley s` 为有理三维向量 `s : RatVec3` 诱导的三阶有理凯莱旋转矩阵，记 `Ad p` 为非零四元数 `p : Quaternion` 在 `RatVec3` 上的有理伴随旋转作用。则以下两条精确恒等式同时成立：

1. **有理凯莱正交性**（`cayley_orthogonal`）：对任意 `s : RatVec3`，在 `RatMat3.Equiv` 下恒有

   $$
   \operatorname{Cayley}(s)^\top \operatorname{Cayley}(s) \;\equiv\; I_3.
   $$

2. **伴随作用乘法同态**（`ad_hom`）：对任意非零四元数 `p, q : Quaternion` 与任意向量 `v : RatVec3`，在 `RatVec3.Equiv` 下恒有

   $$
   \operatorname{Ad}(p q)(v) \;\equiv\; \operatorname{Ad}(p)\bigl(\operatorname{Ad}(q)(v)\bigr).
   $$

:::

::: {.proof}
第一条直接展开 `Cayley s` 的去分母有理分子矩阵与公分母 $1 + s_1^2 + s_2^2 + s_3^2$，逐元核对乘积 $\operatorname{Cayley}(s)^\top \operatorname{Cayley}(s)$ 的九个有理矩阵元：对角三元交叉相乘后恒等于公分母平方，非对角六元恒归零，由多项式环恒等式直接闭合。第二条利用四元数乘法的结合律与共轭反同态性 $\overline{pq} = \bar{q}\bar{p}$，配合四平方模方的乘法性 $\|pq\|^2 = \|p\|^2 \|q\|^2$，在有理等价意义下约去非零范数因子，把 $\operatorname{Ad}(pq)(v)$ 化归为嵌套伴随作用 $\operatorname{Ad}(p)(\operatorname{Ad}(q)(v))$。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ou-ch08-gram-unitary title="复格拉姆矩阵相等下的左幺正扩张定理" lean="D5/S3/Quantum/Algebra/GramUnitaryExtension.exists_unitary_mul_eq_of_conjTranspose_mul_eq"}
设 $m$ 为有限可判定指标集、$n$ 为有限指标集，设复矩阵 $A, B \in M_{m \times n}(\mathbb{C})$ 具有完全相同的厄米格拉姆矩阵：

$$
B^* B = A^* A.
$$

则存在幺正矩阵 $U \in \mathrm{U}(m, \mathbb{C})$，使得

$$
B = U A.
$$

:::

::: {.proof}
条件 $B^* B = A^* A$ 表明线性映射 $A x \mapsto B x$ 在像空间 $\operatorname{ran}(A) \subseteq \mathbb{C}^m$ 上良定义且精确保内积（因为 $\|B x\|^2 = \langle x, B^* B x\rangle = \langle x, A^* A x\rangle = \|A x\|^2$，特别地 $\ker(A) = \ker(B)$）。因此它在 $\operatorname{ran}(A)$ 与 $\operatorname{ran}(B)$ 之间诱发等距同构，两者具有相同复维数，其正交补 $\operatorname{ran}(A)^\perp$ 与 $\operatorname{ran}(B)^\perp$ 亦具有相同复维数。在两正交补上各自选取标准正交基并将其一一对应，即得 $\mathbb{C}^m$ 上保内积的全体线性扩张 $U \in \mathrm{U}(m, \mathbb{C})$，满足对一切 $x$ 皆有 $U(A x) = B x$，亦即 $B = U A$。完整证明由 Lean 内核检查。
:::

[@thm-ou-ch08-cayley-orthogonal] 与 [@thm-ou-ch08-gram-unitary] 把“酉折叠”的边界刻画得纤毫毕现（[`ch39-unitary-fold-dilation.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-unitary-fold-dilation.py)、[`ch39-finite-rational-fold-accuracy.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-finite-rational-fold-accuracy.py)）：

- **跨零希格斯的严格酉折叠维数底线**：仅在电弱破缺点处做九十度酉折叠以压缩出三代带电质量，两侧已各至少需要 **$42$ 维**（配齐左手弱双重态则需 **$48$ 维**）。一旦要求严格酉折叠从破缺点平滑延拓到**零希格斯背景**（$H = 0$），每侧最小维数立刻抬升至 **$45$ 维**，且取等必须由对侧辅助空间容纳物理规范表示；同时，有限次数有理酉矩阵的物理子块会受到可在有限有理点直接检出的次数障碍，且若顶质量饱和折叠上限，光滑径向顶角必然归零。
- **四步有理牛顿折叠的高精度救赎**：放弃一步线性硬折，改在奇异值至多为 $4/5$ 的收缩窗内执行**四步有理牛顿迭代**，可在整个收缩窗内严格保持折叠酉性，同时把线性质量逼近误差压至 **$4^{-16}$** 以内、把任意方向的 Frobenius 导数误差压在扰动范数的 $2.03 \times 10^{-8}$ 倍以下，并在 #22027 与 #28325 两枚实零点上精确保留全部四项夸克混合读数！但代价同样可被对撞机直接证伪：若把严格有理凯莱折叠的质量斜率分支与[第六章](ch06-higgs-portals-and-electroweak-scale.md)的最少顶色六维标量伙伴联立，在全部 $26$ 种分配及五个轻夸克的任意斜率符号下，最低阶胶子融合相对顶夸克伴随产生（$gg \to H$ 比 $t\bar{t}H$）的归一率比严格大于标准模型值的 **$2.91467$ 倍**。

## 8.4 正向夸克混合重构、最小定向耦合与跨零点刚性 {#sec-ch08-ckm-reconstructions}

在排清了五类朴素禁行路线之后，十九点球壳的弧相位与边界端口究竟能走多远？四组精确的正向构造给出了清晰回答，同时也顺手量出了跨零点刚性的极限尺度。

### 8.4.1 六面电弱单态、二十八圈镜像三角与跨七零点有理响应

1. **六面电弱单态味标量与跨零点移用**：用含双钟的最短第三边六个三角形的平均和乐实部作为真空参数，引入一支电弱单态味标量并配以六次实势，即可通过 $\mathbb{Z}_3$ 破缺产生相互隔离的共轭 CP 破坏真空（[`ch39-chiral-neutral-flavor-phase.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-chiral-neutral-flavor-phase.py)）。在 **#11661** 的指定基底上用实系数标定夸克矩阵后，**完全冻结这些系数**直接移用到其他三窗零点，留出读数依次给出：
   - **#11934**：$|V_{ub}| \approx 0.001943$；
   - **#12207**：$|V_{ub}| \approx 0.004011$；
   - **#28325**：$|V_{ub}| \approx 0.003669$（且该零点同步给出两圈 $\alpha_s \approx 0.11838$ 与四层曲率比 $0.999411$）；
   - **#8359**：$|V_{ub}| \approx 0.002873$（比参考低 $23.026\%$）。

   为何坚持用电弱单态而非第二个电弱希格斯双重态提供额外轮换特征标？因为在 $125.25\,\mathrm{GeV}$ 实增一个复弱双重态（即便其新汤川为零、仅计规范负载），就会把 #11661、#11934、#12207 三枚候选的两圈反推强耦合 $\alpha_s(M_Z)$ 统统顶高到 **$0.1251$ 以上**，直接击穿第一问的规范交汇窗口！
2. **二十八圈镜像三角对照四十二圈基线**：若允许任意实正交味旋转，仅借不同零点之间的夸克三角闭路提供复 CP 相位，则原五枚候选的基线三角恰需 **$42$ 圈**才能重建参考 CKM（$41$ 圈的四元乘积相角至多 $1.115814$ 弧度，不及参考值 $1.139034$ 弧度）。换用**镜像候选三角 $(28325, 48067, 58214)$**，最少圈数锐降至恰为 **$28$ 圈**；更可贵的是，#48067 与 #58214 同样满足分界 $9$ 的五荷三模、两圈强耦合窗（分别约 $0.11844$、$0.11833$）与千分之二曲率窗，固定味校准下的 $|V_{ub}|$ 分别约 $0.00205$ 与 $0.00460$。
3. **两边界站点五次脉冲与跨七零点的有限有理响应 $(I + T^{16})^{-1}$**：利用荷一轻谱投影选通味平面并施以凯莱旋转（呼应 [@thm-ou-ch08-cayley-orthogonal]），任何单个固定站点的实强度脉冲序列永远只给 $J = 0$。但一旦取**两条边界射线的端点**，在 #28325 上仅用**五次校准脉冲**即可精确重建完整参考 CKM，同一组强度直接移至 #48067 与 #58214 分别给出 $|V_{ub}| \approx 0.003799$ 与 $0.003746$（跨七枚已核对零点，即使首尾任选站点并放宽目标角窗，首尾脉冲强度之比仍必超 $1.0548$）。进一步把离散脉冲提升为纯由原壳边与三个边界站点写出的**有限有理壳响应**：令 $T = \frac{3}{4} L_n (L_n - cI)$ 并取响应算子

   $$
   R_n := \bigl(I + T^{16}\bigr)^{-1},
   $$

   固定在 #28325 上校准的一组有理强度，便能在**全部七枚三窗零点**上把理想夸克混合门的轻块逼近到 **$10^{-11}$** 以内，同时将三轻态等权输入漏入重空间的概率死死压在 **$1.70 \times 10^{-30}$** 以下！
4. **固定厄米壳作用的最小定向耦合下界 $0.03010$**：若试图用一个固定的、保持径向向量不动的厄米作用直接生成味方向，将其反对称定向项写作 $\lambda\, i[\Pi_1, \Pi_2]$（其中 $\Pi_1, \Pi_2$ 为两条原钟边单位法向的投影），则书中整个 CKM 参数盒——在允许任意实对称部分、任意上下质量基重定相位与任意对数分支下——全部强迫

   $$
   |\lambda| \;>\; 0.03010,
   $$

   精确取中心 CKM 时的可达最小值落在 $(0.03898381516, 0.03898381517)$。这彻底排除了任何纯实对称的固定壳作用，证明时间反演／定向破缺的虚部对易子必不可少。

下表并列总结上述四类正向夸克混合重构及其各自所需的校准与结构界限：

| 正向重构协议 | 相位 / 旋转驱动源 | 核心精度与跨零点读数 | 仍需外加的校准或硬性门槛 |
| :--- | :--- | :--- | :--- |
| 六面电弱单态相位 | 六个最短第三边双钟三角平均和乐 + 六次实势 | #11661 标定移至 #11934 / #12207 / #28325 给 $|V_{ub}| \approx 0.00194 / 0.00401 / 0.00367$ | 须用电弱单态（第二弱双重态把 $\alpha_s$ 推过 $0.1251$）；味系数由 #11661 校准 |
| 镜像三角绕数闭路 | 候选三角 $(28325, 48067, 58214)$ + 任意实味旋转 | 重建参考 CKM 恰需 **$28$ 圈**（原五枚基线恰需 **$42$ 圈**） | 实旋转按参考 CKM 选取；物理回路选路律待解 |
| 两边界站点五次脉冲 | 荷一轻投影选通 + 两条边界射线端点凯莱脉冲 | #28325 五脉冲重建 CKM，移用至 #48067 / #58214 给 $|V_{ub}| \approx 0.00380 / 0.00375$ | 单站点恒给 $J = 0$；跨七零点首尾强度不对称度 $> 1.0548$ |
| 有限有理壳响应 | $(I + T^{16})^{-1}$，$T = \tfrac{3}{4}L_n(L_n - cI)$，三边界站 | 跨**全部七零点**匹配理想 CKM 轻块至 **$10^{-11}$**，入重泄漏 **$< 1.70 \times 10^{-30}$** | 有理强度固定于 #28325 校准；固定厄米作用须满足 $|\lambda| > 0.03010$ |

### 8.4.2 跨零点固定矩阵刚性阶梯

为什么上述跨七枚零点成功的混合门必须写成**依赖零点背景的谱函数** $(I + T^{16})^{-1}$，而绝不能是一张跨零点恒定不变的 $19 \times 19$ 矩阵？下面这份刚性阶梯给出了精确到整数枚数的终极答案（[`ch39-common-local-rigidity.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-common-local-rigidity.py)、[`ch39-covariant-edge-weight-rigidity.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-covariant-edge-weight-rigidity.py)）：

::: {.remark #rem-ou-ch08-rigidity-ladder title="跨零点刚性阶梯：从两枚零点到五枚与七枚的代数坍缩"}
| 共享零点数量与集合 | 允许的矩阵或动力学类 | 强制坍缩的唯一代数结论 | 最小性注记 |
| :--- | :--- | :--- | :--- |
| **$2$ 枚**（#28325 配 #22027 / #48067 / #58214） | 固定 $19 \times 19$ 酉矩阵保轻空间 | **禁止代际混合**（固定 #28325 CKM 在 #48067 必留 $\ge 6.94 \times 10^{-9}$ 入重泄漏） | 跨零点共享静态酉门即刻失效 |
| **$2$ 枚**（#28325, #48067） | 边相位随零点变、共享站点势与边磁动能系数 | 唯一作用族为 **$a I + b L_n$** | 含独立有向边电流时最小数为 **$5$ 枚** |
| **$5$ 枚**（`28325, 48067, 58214, 22027, 11661`） | 沿原壳边作用的固定局域生成元 | 全部坍缩为**单位矩阵标量倍 $\mathbb{C}I$** | 任取 $4$ 枚仍留一枚非标量局域候选 |
| **$7$ 枚**（再加 `11934, 12207`） | 放开距离的任意全站点固定矩阵 | 全部坍缩为**坐标轮换 $P$ 的二次多项式** | $7$ 为精确最小数 |
:::

这张刚性表把所有侥幸心理一扫而空：只要物理规律跨越多枚候选零点保持轻重分离，任何静态矩阵都会迅速坍缩为平凡标量或循环多项式；真正能携带夸克混合而不泄入重空间的统一法则，必然是随背景联络协变演化的算子（例如联络协变谱算子）。

::: {.film src="folding-the-mixing-matrix"}
**轮换锁死混合、证书筑起禁行墙，有理凯莱旋转与格拉姆幺正扩张给出精确的折叠工具，而共同的味作用律仍然开放（2 分 42 秒）。** 青色的十九个整点沿 $(1, 1, 1)$ 轴俯视，在坐标轮换下绕琥珀色极点 $(17, 17, 17)$ 转过三分之一圈、分成六条三点轨道（屏幕计算）；若 $H_u, H_d$ 都与 $T$ 对易，$|V_{\mathrm{CKM}}|$ 的方格只剩置换图样（紫色，书面论证）。三个单位立方根之间的弦长 $\sqrt{3}$ 与 $0.035 \times 0.98 = 0.0343$ 在屏幕上算出，品红的近对称区被 $0.0414$ 的下界排除（[@ex-ou-ch08-commutator-floor]，手算论证）。同一把对数标尺上，青色可达区与品红缺口对照 8.2 节区间证书给出的禁行界（`NUM`）。取 $s = (1/3, 2/3, 2/3)$，凯莱旋转是一张九分之几的矩阵，每行长度为一；绿色标签对应 [@thm-ou-ch08-cayley-orthogonal] 的正交性与四元数伴随同态律。两组列向量共用格拉姆矩阵 $\begin{pmatrix} 4 & 2 \\ 2 & 5 \end{pmatrix}$，紫色弧 $U$ 把一组转到另一组，绿色标签对应 [@thm-ou-ch08-gram-unitary]；折叠维数下界、二十八圈镜像三角、在 #28325 上校准（琥珀色）的 $(I + T^{16})^{-1}$ 与两枚、五枚、七枚零点的刚性阶梯均为复算证书（[@rem-ou-ch08-rigidity-ladder]）；红色的结尾对应开放问题 [@prob-ou-ch08-common-flavor-law]。
:::

### 8.4.3 轻子—中微子见证、三维普适 Nelson–Barr 强 CP 实现与输运格拉姆重块界 {#sec-ou-ch08-leptons-nelsonbarr-gram-bounds}

针对第三问味侧边界（追踪议题 `#2375`），独立论证与复算将轻子扇区、强 CP 机制与输运重块界的三条结构性分界精确落定如下：

| 检验维度 | 精确数学陈述或构造 | 定量结论与边界 | 论证层级 |
| :--- | :--- | :--- | :--- |
| 中性壳谱、轻子跷跷板与热轻子生成 | $\det(xI - L_0(0))$ 精确分解；四分量跷跷板与 NuFit 6.0 基准校准 | 轻模 $\{0, 15.23524308, 15.23524308\}$（三特征标各一）；单味（$M_1=5\times 10^{12}\,\mathrm{GeV}$）与双味（$2\times 10^{11}\,\mathrm{GeV}$）均达 $\eta_B = +6.10\times 10^{-10}$；惰性对称全迹 $4.584\times 10^{29}\,\mathrm{GeV}^2$ | ARGUED / NUM |
| 直接钟强 CP 障碍与单对三维普适 Nelson–Barr | 单对 $\mathbb{Z}_2$ 奇矢量类夸克 $(D_L,D_R)$ $+$ 复单态 $\Sigma$ 精确退耦实现 | 直接钟相达 $(-0.125,-0.078)\,\mathrm{rad}$（#11661 六面解 $3.289\times 10^{-5}\,\mathrm{rad}$）；TeV 见证（$M_F\approx 2.153\,\mathrm{TeV}$）给 $J=3.080\times 10^{-5}$、一圈 $+6.407\times 10^{-12}$、两圈对数 $-8.347\times 10^{-14}$、五维 $\le 7.946\times 10^{-12}$，窗 $538.55\,\mathrm{GeV} < |\Sigma| < 11.763\,\mathrm{TeV}$ | ARGUED / NUM |
| 输运格拉姆重块锐界与主夹角反例 | 互反弗罗贝尼乌斯下确界 $\Gamma = \|A G_B^{+1/2}\|_{\mathrm{op}}$ 与层级条件 PSD 证书 | 两点反例证主夹角自身不强迫重块下界；无约束固定 $h$ 重轻比下界仅 $0.0349$（$8$ 项）/ $0.00514$（$27$ 项），施加 $r_d, r_e$ 层级约束后跃升至 $16.637$ / $0.2977$–$0.4473$ | ARGUED / NUM |

1. **中性壳特征多项式、循环马约拉纳简并障碍与轻子生成见证（ARGUED / NUM）**：在 $\delta = 0$ 时，十九点中性拉普拉斯算子的精确特征多项式分解为

$$
\det(xI - L_0(0))
\;=\;
x(x-19)^4(x-17)^3(x-11)^3(x^2-28x+191)(x^3-41x^2+537x-2201)^2.
$$

截断 $|\lambda(\lambda - c_0)| < 9$（$c_0 = 15 - \delta/3$）在整个物理区间 $0 \le \delta \le 10^{-8}$ 上稳定保留 $\{0, 15.23524308, 15.23524308\}$（三循环特征标各一，距截断裕度 $>5.416$）。在精确未破缺的循环真空下，任何单一特征标下的对称马约拉纳质量矩阵（包括 $M_R$ 与有效轻中微子矩阵 $m_\nu$）都会被特征标乘积律锁死为一对相等的 Takagi 奇异值 $(|a|, |b|, |b|)$，且简单左格拉姆矩阵迫使置换混合，因此大 PMNS 混合与非共振轻子生成同样必须破缺壳循环对称。采用自洽四分量约定 $m_\nu = -v^2 Y_\nu M_R^{-1} Y_\nu^T = U_\nu D_m U_\nu^T$（$v = 174\,\mathrm{GeV}$，带电流 $U_e^\dagger U_\nu$）并代入 NuFit 6.0 正序基准（$m_1 = 5\,\mathrm{meV}$、$\Delta m_{21}^2 = 7.41\times 10^{-5}\,\mathrm{eV}^2$、$\Delta m_{31}^2 = 2.51\times 10^{-3}\,\mathrm{eV}^2$、$\sin^2\theta_{12,23,13} = (0.307, 0.546, 0.0220)$、$\delta_{\mathrm{PMNS}} = -\pi/2$，得 $J_{\mathrm{PMNS}} = -0.03331273$），在衰减／逆衰减热轻子生成动力学截断下（$z_T = 0.2 \to 45$），单味（$M_1 = 5\times 10^{12}\,\mathrm{GeV}$）与双味（$M_1 = 2\times 10^{11}\,\mathrm{GeV}$）基准均严格满足锋利的 Davidson–Ibarra 上确界 $|m^2 - ab| \le (b-a)m$ 并命中 $\eta_B = +6.10\times 10^{-10}$。以最优三站点 $(11,25,11),(23,17,7),(25,11,11)$（$\sigma_{\min}=0.249519$）做谱投影压缩可令重—重块严格归零，仅留物理惰性中微子对希格斯匹配的裸四次质量迹；对称块矩阵 $\mathcal{M} = \left(\begin{smallmatrix}0 & hY_\nu\\ hY_\nu^T & D_M\end{smallmatrix}\right)$ 的全迹 $\operatorname{Tr}[(\mathcal{M}^\dagger \mathcal{M})^2]$ 在 $h^2$ 项的精确系数为 $4\operatorname{Tr}(D_M^2 Y_\nu^\dagger Y_\nu) = 4.5839652\times 10^{29}\,\mathrm{GeV}^2$（外尔归一半迹 $2\operatorname{Tr} = 2.2919826\times 10^{29}\,\mathrm{GeV}^2$）。相反，在固定希格斯向量的 $27$ 项输运字典中，中微子重—重块弗罗贝尼乌斯极小解仍给出谱范数下界 $5.15337 > \sqrt{4\pi}$ 与 $1.1154\times 10^{32}\,\mathrm{GeV}^2$ 的重块迹代价。

2. **直接钟强 CP 障碍与三维单对普适 Nelson–Barr 实现（ARGUED / NUM）**：在联合零点上，固定轴向标架下直接由壳钟相位输运构造的四个代表单项式给出 $\arg\det(Y_u Y_d) \in (-0.1254, -0.0780)\,\mathrm{rad}$（多项式零点测度为零，泛泛不消），即便第 8.4.1 节的 #11661 六面重建仍留有 $3.28907\times 10^{-5}\,\mathrm{rad}$ 的轻行列式相位。若改由微观 CP（$\theta = 0$、实普通汤川）配单对 $\mathbb{Z}_2$ 奇下型矢量类夸克 $(D_L, D_R)$ 与复单态 $\Sigma$ 自发破缺 CP，则成立如下**三维普适实现定理**：对任意正定厄米目标 $H = G + iC$（白化反对称部 $G^{-1/2} C G^{-1/2} = \rho(xy^T - yx^T)$，$0 \le \rho < 1$，平面投影 $P = xx^T + yy^T$，$a = 2\rho/(1+\rho)$），取实可逆矩阵

$$
m \;=\; G^{1/2}\Bigl(I + \bigl[(1 - a/2)^{-1/2} - 1\bigr] P\Bigr),
\qquad
\frac{F}{M_D} \;=\; \sqrt{\frac{a}{2(1-a)}}\,(x - iy)^T,
$$

即可在退耦极限内精确重现 $m\bigl(I - F^\dagger F/(M_D^2 + FF^\dagger)\bigr)m^T = H$，同时在正行列式支上严格保持树级 $\bar\theta = 0$。在 $M_D = |\Sigma| = 1\,\mathrm{TeV}$（物理重夸克质量 $2.153\,\mathrm{TeV}$）的显式校准中，精确 $4\times 4$ 对角化给出 $J_{\mathrm{CKM}} = 3.0800000\times 10^{-5}$；精确零动量一圈门户积分（$\lambda_R = \lambda_I = 0.01$）给出 $\Delta\bar\theta^{(1)} = +6.4074\times 10^{-12}$，两圈费米子诱导门户对数（$\Lambda = 10^5\,\mathrm{GeV}$）给出 $-8.3466\times 10^{-14}$，单位立方体上全部 $256$ 个五维算符顶点的最大偏移为 $7.9462\times 10^{-12}$，使固定 $M_D = 1\,\mathrm{TeV}$ 切片上的微扰与指定阈值窗宽达 $538.55\,\mathrm{GeV} < |\Sigma| < 11.763\,\mathrm{TeV}$（从动态链作用导出紫外 CP 隔离及完整有限两圈匹配仍属开放问题，OPEN）。

   **双靶共用实轻矩阵（ARGUED）。** 在退耦恒等式 $H_s=m(I+f_s^\dagger f_s)^{-1}m^T$（$s\in\{u,d\}$）中，要求两扇区在固定实基底下共用同一个实可逆 $m$。各 $f_s$ 是以本扇区裸重质量归一的混合行。令 $G=mm^T$，秩一求逆恒等式给出 $G-H_s=z_sz_s^\dagger$，其中 $z_s=mf_s^\dagger/\sqrt{1+\|f_s\|^2}$。

   对实对称正定目标，若每扇区最多允许 $r$ 个重行，最小的 $r$ 为 $\max\{n_+(D),n_-(D)\}$，其中 $D=H_d-H_u$，$n_\pm$ 按重数计正、负特征值。因为 $D=(G-H_u)-(G-H_d)$ 为两个秩不超过 $r$ 的正半定修正之差，$D$ 的正子空间与第一个修正的核仅交于零，故维数不超过 $r$。交换两扇区即得负惯性数上界。反之，将 $D$ 写为正负谱部之差 $D_+-D_-$，取 $G=H_u+D_+=H_d+D_-$，再令 $m=G^{1/2}$。各扇区的 $m^TH_s^{-1}m-I$ 为秩不超过 $r$ 的正半定矩阵，可分解为 $f_s^\dagger f_s$。对于三个实轻模，每扇区至多一个重行可行，当且仅当 $(H_d,H_u)$ 的中位广义特征值等于一。

   对正定厄米目标 $H_s=R_s+iC_s$ 且每扇区只有一个重行时，能共用 $m$ 当且仅当有实修正 $S_u-S_d=R_d-R_u$，其中 $S_s$ 满足下列条件。若 $C_s=0$，取 $S_s=vv^T$，允许 $v=0$。若 $\operatorname{rank}C_s=2$，则 $S_s$ 在 $\operatorname{im}C_s$ 上正定、在其正交补上为零，且在该平面上的行列式为 $\|C_s\|_F^2/2$。秩更高时单个重行不可行。写 $z=x+iy$，即得 $S=xx^T+yy^T$ 与 $C=xy^T-yx^T$。平面上 $S$ 的行列式是 $(x,y)$ 的有向面积的平方。反之，在该平面分解 $S$ 即得到 $x,y$，选定一列的符号即可匹配 $C$。给定两扇区的修正后，令 $m=(R_u+S_u)^{1/2}$ 与 $w_s=m^{-1}z_s$。由 $I-w_sw_s^\dagger=m^{-1}H_sm^{-T}$ 正定，取 $f_s=w_s^\dagger/\sqrt{1-\|w_s\|^2}$ 即得所需重行。因此，即便 $H_d-H_u$ 恰有一个正特征值和一个负特征值，实部相同而非零虚部的像平面不同时也无法共用实矩阵。

   三个目标可以两两共用一个实轻矩阵，而三个一起时无解。在同一个实二维平面取 $J_0=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$ 与 $H_s=R_s+2iJ_0$，其中 $R_1=\operatorname{diag}(2,5)$、$R_2=\operatorname{diag}(5,2)$、$R_3=3I_2$。三个目标均正定。对每对目标，取 $(G_{12},G_{13},G_{23})=(6I_2,\operatorname{diag}(4,7),\operatorname{diag}(7,4))$。相应的实修正 $G_{ij}-R_s$ 都正定且行列式为 $4$，所以 $G_{ij}-H_s$ 为秩一正半定修正。

   若三者有共用的 $G$，令 $X=G-R_3\succ0$，$D_i=R_i-R_3$（$i=1,2$）。由 $\det(X-D_i)=\det X=4$ 得 $\operatorname{tr}(\operatorname{adj}(D_i)X)=\det D_i$。在二维中伴随矩阵关于矩阵元素是线性的，而 $D_1+D_2=I_2$，$\det D_1=\det D_2=-2$，故 $\operatorname{tr}X=-4$，与正定矛盾。给各目标和成对见证添加同一个值为 $8$ 的旁观方向，反例也成立于三个轻模。取 $G=7I_2$ 时三个修正均可由两个重行实现，因此这个例子的统一重行预算恰为二。

3. **输运格拉姆矩阵的重块锐界与层级驱动机制（ARGUED / NUM）**：固定希格斯向量 $h$ 与输运系数空间 $E$，令 $A$ 与 $B$ 分别向量化轻—轻块与重—重块（格拉姆矩阵 $G_A = A^\dagger A$、$G_B = B^\dagger B$）。当 $\ker B \subseteq \ker A$ 且 $A, B \ne 0$ 时，互反弗罗贝尼乌斯下确界精确等于 $\Gamma = \|A G_B^{+1/2}\|_{\mathrm{op}}$，从而对一切 $Aw \ne 0$ 给出重—轻算子范数比的下界

$$
\frac{\|\operatorname{mat}(Bw)\|_{\mathrm{op}}}{\|\operatorname{mat}(Aw)\|_{\mathrm{op}}}
\;\ge\;
\frac{1}{\sqrt{r_B}\,\Gamma}.
$$

两点反例（$P_L = |1\rangle\langle 1|$、$P_R = |2\rangle\langle 2|$ 配单跳 $Y = |1\rangle\langle 2|$ 与 $|2\rangle\langle 1|$）证明：单凭轻子空间主夹角或站点泄漏既不能强迫任何正的重—重下界，也不能限制重块上界。在 #22027、#28325 与 #2,306,888,100,085 上，不加轻质量层级条件时，固定 $h$ 的无约束重—轻算子比下界落在 $[0.0349, 0.1048]$（$8$ 项）与 $[0.00514, 0.0127]$（$27$ 项）；而一旦通过半正定条件 $s G_{\mathrm{HH}} - U + \mu(D - U) \succeq 0$ 注入所需的轻味比率 $r_d = 61.365$、$r_e = 84.981$，重块下界立即跃升至 $16.637$–$16.687$（$8$ 项）与 $0.2977$–$0.4473$（$27$ 项），清晰揭示了第 8.2 节重块代价来源于跨味层级约束而非单纯的轻空间几何夹角。

### 8.4.4 全泛函演算协变味选择律、单辐破缺恒等式与原生缺口 CP 禁行界 {#sec-ou-ch08-covariant-spectral-flavor-nogo}

针对第 8.4.2 节跨零点刚性阶梯留下的联络协变谱算子出路（追踪议题 `#2466`），将循环选择律推广至完整谱泛函演算并在单辐软化壳上检验原生与自由缺口，确立如下三条精确结论：

| 检验维度 | 精确数学陈述或构造 | 定量结论与适用范围 | 论证层级 |
| :--- | :--- | :--- | :--- |
| 全泛函演算协变性与循环选择律 | $Y = f(L_{q_L})\operatorname{diag}(g(L_{q_H})h)\tilde{f}(L_{q_R})$ 与单特征标跷跷板 $YM_R^{-1}Y^T$ | 任意谱函数严格规范协变；未破缺壳上单特征标（三特征标各一线）强迫置换混合（$J=0$），且跷跷板继承特征标 $2a-b\bmod 3$ 并锁定 Takagi 简并 | ARGUED |
| 单辐对易恒等式与原生缺口 CP 禁行界 | 软化单极辐 $(17,17,17)\text{--}(1,5,29)$；宽 $1$ 有界有理协变族（$A_f \le 512$） | 精确 $\|PL_qP^\dagger - L_q\|_{\mathrm{op}} = \sqrt{3}\epsilon$（相对原生三星为 $3\delta$）；原生 $\delta(\gamma)$ 下凡六汤川落基准两倍内必有 $|J_{\mathrm{CKM}}| \le 1.3638\times 10^{-9} < 3\times 10^{-9}$ | ARGUED / NUM |
| 七零点共享拟合基准与精确代数重块范数 | $16$ 次精确特征多项式 $p_f(s)$ 根、高斯有理区间证书与自由 $\epsilon$ 见证 | 原生单辐 RMS $0.613615$、自由 $\epsilon \approx 0.859557$ 见证 RMS $0.506196$（$|J| \le 7.062\times 10^{-10}$）；最大重块范数区间 $(14.6423,14.6543)$ 与 $(14.6487,14.6607)$ | ARGUED / NUM / OPEN |

1. **全谱泛函演算的规范协变性与循环选择律推广（ARGUED）**：在站点规范重相位 $u_{xy} \mapsto e^{i(\alpha_x - \alpha_y)}u_{xy}$ 下，磁拉普拉斯算子变换为 $L_q \mapsto D_q L_q D_q^\dagger$（$D_q = \operatorname{diag}(e^{iq\alpha_x})$）。只要 $q_L = q_R + q_H$，对任意定义在相应有限谱上的函数 $f, \tilde{f}, g$（含任意高次多项式与无极点预解式），算子

$$
Y \;=\; f(L_{q_L})\operatorname{diag}\bigl(g(L_{q_H})h\bigr)\tilde{f}(L_{q_R})
$$

及其在匹配荷空间之间的复合与线性组合均严格规范协变。在未破缺的 $\mathbb{Z}_3$ 对称球壳上（$[P, L_q]=0$，特征标重数 $(7,6,6)$），若希格斯向量携带单一特征标 $Ph = \omega^k h$（如由不变种子经谱函数生成的 $k=0$ 态），则 $Y$ 仅连通 $j_L - j_R \equiv k \pmod 3$ 的特征标对；当共同轻空间在三特征标各含一线且质量无简并时，夸克 CKM 与狄拉克 PMNS 仍被锁死为置换加相位矩阵且 $J = 0$。同一选择律把第 8.4.3 节的循环马约拉纳 Takagi 简并 $(|a|,|b|,|b|)$ 无条件推广至全部单特征标谱顶点与跷跷板机制：当轻空间在三特征标各含一线、狄拉克块满足 $P_L Y P_R^\dagger = \omega^a Y$ 且可逆惰性块满足 $\overline{P_R} M_R P_R^\dagger = \omega^b M_R$ 时，Schur 补严格满足 $P_L(Y M_R^{-1} Y^T)P_L^T = \omega^{2a-b}(Y M_R^{-1} Y^T)$，从而排除三个互异活跃马约拉纳质量（跨不同希格斯特征标求和虽保规范协变，但一般不再满足单特征标选择律）。

2. **单辐对易恒等式与原生缺口下的有界协变响应 CP 禁行界（ARGUED / NUM）**：仅把单条极辐 $(17,17,17)\text{--}(1,5,29)$ 的边权减小 $\epsilon$，在极点规范下无论荷 $q$ 均向 $L_q$ 叠加秩一微扰 $-\epsilon E$（$E = (e_p - e_{(1,5,29)})(e_p - e_{(1,5,29)})^\dagger$），精确给出循环破缺对易范数 $\|P L_q P^\dagger - L_q\|_{\mathrm{op}} = \sqrt{3}\,\epsilon$；而把原生三辐 $\delta(\gamma)$ 星（$\delta(\gamma) = \frac{(23/25)2^{-20}}{\gamma^2 + 30 + 1/4 + 2/15}$）替换为单条 $\delta(\gamma)$ 辐则产生范数恰好为 $3\delta$ 的拉普拉斯差。在七枚基准零点（`28325, 48067, 58214, 22027, 11661, 11934, 12207`）及整个单辐区间 $0 \le \epsilon \le 1$ 上，二进网格定向区间证书认证了截断 $|\lambda(\lambda - c)| < 9$（$c = \operatorname{tr}(L_0)/18$）在全部四类带电荷扇区保持相同三条单轻模（原生轻重原始间距 $>0.60$）及孤立的第十条 $q=3$ 希格斯特征线（间距 $>0.017$）。考虑宽度为 $1$ 的实有理协变响应族

$$
\varphi_a(x) = \frac{1}{x - a - i} + \frac{1}{x - a + i},
\qquad
r_{a,b}(x) = \varphi_a(x)\varphi_b(x),
\qquad
Y_f = A_f\, r_{a_L,b_L}(L_1)\operatorname{diag}(h_f)\,r_{a_f,b_f}(L_{q_R(f)}),
$$

其中 $f \in \{u,d\}$、$q_R = (4,-2)$、$h_u = \bar{h}$、$h_d = h$、$a,b \in [0,36]$ 且 $0 < A_f \le 512$。在原生缺口尺度 $\delta(\gamma)$ 上（无论在三星基础上单辐追加，抑或以单辐替换全星），算子微扰估计给出 $e \le 2\delta < 14\times 10^{-15}$、轻块压缩漂移 $D = 116\cdot 512\cdot 14\times 10^{-15} \approx 8.315\times 10^{-10} < 10^{-9}$；对任何使六枚夸克汤川全部落在 $1\,\mathrm{TeV}$ 基准两倍以内的共享或逐零点拟合，厄米扩张奇异值间距至少为 $d_* = 3\times 10^{-6}$，逐点导出

$$
|J_{\mathrm{CKM}}|
\;\le\;
\left(\frac{4D}{d_* - D}\right)^3
\;\le\;
1.3638\times 10^{-9}
\;<\;
3\times 10^{-9},
$$

在全部七枚零点处均落后实验值 $3.08\times 10^{-5}$ 四个量级以上。

3. **七零点共享拟合基准与精确代数重块范数（ARGUED / NUM / OPEN）**：对任意固定参数组，以精确伴随矩阵投影 $P_{q,\lambda} = \operatorname{adj}(\lambda I - L_q)/\chi_q'(\lambda)$ 构造重空间投影 $Q_q = I - \sum_{\lambda\,\mathrm{light}} P_{q,\lambda}$，则重—重算子范数的精确平方即显式 $16$ 次标量多项式

$$
p_f(s) \;=\; s^{-3}\det\!\left(sI_{19} - Q_{q_R(f)} Y_f^\dagger Q_1 Y_f Q_{q_R(f)}\right)
$$

的最大实根（跨七零点与两扇区的全局极大重—重范数之平方为这 $14$ 个多项式乘积的最大实根，取其平方根即得全局最大范数）。在涵盖 $70$ 个实读数（每零点六汤川、三 CKM 模长与带符号 $J$）的多起点七零点拟合中，原生单辐见证的 RMS 为 $0.613615$（$|V_{us}| \approx 1$、其余两模长 $< 9\times 10^{-13}$、$y_t \in (0.375, 0.381)$）；放开公共单辐缩减量后，观测到的最佳见证位于 $\epsilon \approx 0.859557$（RMS $0.506196$），令五枚较轻汤川在全七零点落入基准两倍内（$y_t \in (0.375, 0.381)$），并把 $|V_{us}|$ 拉至 $0.1705$–$0.1831$，但 $|V_{cb}| \in [4.02\times 10^{-5}, 2.19\times 10^{-4}]$、$|V_{ub}| \in [4.16, 4.21]\times 10^{-5}$，且七零点 $J$ 皆负、最大幅值仅 $7.062\times 10^{-10}$。计入完整 Odlyzko 零点高度不确定度的高斯有理区间证书将七零点最大重—重范数严格夹在 $(14.6423, 14.6543)$（原生见证，中心极值在 #48067 处 $14.6483$）与 $(14.6487, 14.6607)$（自由见证，中心极值在 #11661 处 $14.6547$，下型重范数 $4.479$）。大 $\epsilon$ 下的全局最优性、更窄极点宽度、其余希格斯制备律及显式破缺循环下的一般谱字典仍属开放问题（OPEN）。

### 8.4.5 多特征标轻希格斯、单站点协变相位锚定、谱门控界与共享希格斯七零点味谱 {#sec-ou-ch08-multicharacter-covariant-flavor}

直接检验第 8.4.4 节留下的多特征标希格斯出路（追踪议题 `#2611`）表明：在未破缺的 $\mathbb{Z}_3$ 对称十九点球壳上组合三条轻希格斯特征线，不仅越过单特征标与原生单辐 CP 禁行界，还能用同一套跨七枚基准零点共享的参数同时校准夸克、带电轻子与跷跷板中微子：

| 检验维度 | 精确数学陈述或构造 | 定量结论与适用范围 | 论证层级 |
| :--- | :--- | :--- | :--- |
| 单点协变相位锚定、精确 CP 与 Takagi 判据 | $u_{q,j}=E_{q,j}e_{x_0}/\sqrt{(E_{q,j})_{x_0x_0}}$（$x_0=(1,5,29)$）；$J=\det[H_u,H_d]/(2i\Delta_u\Delta_d)$；Takagi 三次判别式 | 轻顶点坐标严格规范不变；严格实双特征标 $c=(1,1,0)/\sqrt{2}$ 在全七零点（原始与两步）均给 $J<0$；双扇区 Takagi 简并反例 $S_0+2S_1$（`9,3,3`）对照劈裂见证（判别式 `592`） | ARGUED / NUM |
| 七零点共享系数夸克见证与门控层级 | A 档（未破缺壳多特征标 $h$ 配二次/极点滤波与谱门控 $G_n$）对照 B 档（双/三辐不对称中性种子） | 两步二次滤波 RMS `0.01493`（全部 $10$ 读数 $<5.3\%$，$J\in(2.925,3.238)\times 10^{-5}$）；原始二次滤波 RMS `0.02422`（$<9\%$）；精确投影使 $HH=LH=HL=0$，而 $n=1,4$ 两步门控混合块 $Q_LYP_R$ 仍达 $4.41\text{–}314.53$，至 $n=45$（$\le 4.14\times 10^{-5}$）与 $n=64$（$\le 2.394\times 10^{-8}$）方同步压低 | ARGUED / NUM / OPEN |
| 共享希格斯带电轻子与跷跷板 PMNS | 复用完全相同的原始夸克 $h$、共享四次 $Y_e$ 与中性标架常矩阵 $B$（或精确 $B(\gamma)=N^{-1}S_*N^{-T}$） | 带电轻子对极点质量比偏差 $<4\%$（对 $1\,\mathrm{TeV}$ 基准 $<7.74\%$）；常矩阵 $B$（物理惰性质量 $1.61\times 10^{10}, 8.95\times 10^{11}, 9.38\times 10^{13}\,\mathrm{GeV}$，$\|Y_\nu\|_{\mathrm{op}}\approx 0.231$，裸惰性迹 $1.85\times 10^{27}\,\mathrm{GeV}^2$）使七项独立活跃中微子读数在全七零点皆 $<15\%$（$J_{\mathrm{PMNS}}\in(-0.03404,-0.03152)$） | ARGUED / NUM / OPEN |

1. **单站点规范协变相位锚定、精确带符号 CP 判据与 Takagi 劈裂二分法（ARGUED / NUM）**：在未破缺的 $\mathbb{Z}_3$ 对称球壳（$P_q = W_q P W_q^\dagger$）上，于站点 $x_0 = (1,5,29)$ 将每条特征标的单重轻投影 $E_{q,j}$ 锚定为

$$
u_{q,j} \;=\; \frac{E_{q,j}e_{x_0}}{\sqrt{(E_{q,j})_{x_0x_0}}},
$$

只要 $(E_{q,j})_{x_0x_0} > 0$（全七零点均经区间认证：希格斯锚定幅值下界在原始截断为 $(0.24518, 0.37253, 0.38900)$、在两步截断为 $(0.01627, 0.01466, 0.00350)$；极点 $(17,17,17)$ 在非平凡特征标 $1,2$ 上恒为零），在任意站点重相位 $D_q = \operatorname{diag}(e^{iq\alpha_x})$ 下严格协变变换为 $u'_{q,j} = e^{-iq\alpha_{x_0}}D_q u_{q,j}$。取 $h = \sum_{k=0}^2 c_k u_{3,k}$（$\sum|c_k|^2 = 1$）、$(u,d,e,\nu)$ 对应 $h_f \in \{\bar h, h, h, \bar h\}$，由 $q_L = q_R + q_H$，锚定标量相位在轻顶点坐标 $(Y_f^{\mathrm{light}})_{ab} = (D_L)_{aa} c^f_{\sigma_f(a-b)}\Omega^{(f)}_{ab;\sigma_f(a-b)} (D_R)_{bb}$ 中精确相消，所有质量与混合观测量均严格规范不变（取局域中性算子 $v = \mathbf{1}_{\{x_0\}}$ 可得非零特征线比对；只要至少两个 $c_k \ne 0$ 即有 $|\langle h, Ph\rangle| < 1$ 破缺循环）。对升序无简并平方质量，记 $\Delta_f = \prod_{i<j}(y_{f,j}^2 - y_{f,i}^2)$ 与 $H_f = Y_f^{\mathrm{light}}(Y_f^{\mathrm{light}})^\dagger$，带符号 Jarlskog 不变量满足精确实多项式恒等式

$$
J_{\mathrm{CKM}} \;=\; \frac{\det[H_u, H_d]}{2i\,\Delta_u \Delta_d}.
$$

即便取**严格实**双特征标组合 $c = (1,1,0)/\sqrt{2}$ 且全部响应取 $1$，壳层内禀复重叠已在全七零点给出严格负值：$J \in [-8.62, -4.54]\times 10^{-3}$（原始截断）与 $J \in [-5.40, -4.40]\times 10^{-2}$（两步截断），证明 CP 破缺无需复希格斯系数。在对称马约拉纳扇区（记 $t = \operatorname{tr}(SS^\dagger)$、$s = \tfrac12(t^2 - \operatorname{tr}((SS^\dagger)^2))$、$d = |\det S|^2$），三个互异 Takagi 质量当且仅当 $t^2 s^2 - 4s^3 - 4t^3 d - 27d^2 + 18tsd > 0$（正质量另需 $d > 0$）；双特征标并不自动迫使劈裂（反例 $S_0 + 2S_1$ 的平方 Takagi 质量为 $9, 3, 3$），而支持在 $0,1$ 两扇区的 $S = \left(\begin{smallmatrix}2&1&0\\1&0&1\\0&1&0\end{smallmatrix}\right)$ 给出平方质量多项式 $X^3 - 8X^2 + 12X - 4$（判别式 $592$），表明劈裂在每类双扇区族中均泛泛成立。

2. **七零点共享系数多特征标夸克见证与重—重块／混合块谱门控分层（ARGUED / NUM / OPEN）**：用精确 Euler–Maclaurin 与 Stirling 余项在 $\pm 3\times 10^{-9}$ 公开盒内将全部七枚 Odlyzko 零点隔离至半径 $10^{-20}$，未破缺壳上一套跨七零点共享的系数同时命中全部六枚 $1\,\mathrm{TeV}$ 夸克汤川、三枚 CKM 模长与带符号 $J_{\mathrm{CKM}}$：

| 共享参数模型（跨全部 $7$ 零点） | 七零点 RMS（无门控 / $n=64$） | 最大相对误差 / 带符号 $J_{\mathrm{CKM}}$ | 无门控 $HH$ 极大值 | $n=4$（$HH$ / 混合 $HL$） | $n=64$（$HH$ / 最大混合 $LH,HL$） |
| :--- | :---: | :--- | ---: | :---: | :---: |
| A 档原始二次滤波（$\lambda<9$） | `0.02422` / `0.02420` | $<8.61\%$；$J\in(2.866, 3.001)\times 10^{-5}$ | `15.031` | `0.0163` / `0.0151` | $6.10\times 10^{-21}$ / $3.82\times 10^{-12}$ |
| A 档两步二次滤波（$|\lambda(\lambda-c)|<9$） | `0.01493` / `0.01493` | $<5.22\%$；$J\in(2.925, 3.238)\times 10^{-5}$ | `132.26` | `0.00338` / **`4.412`** | $5.02\times 10^{-52}$ / $1.27\times 10^{-10}$ |
| A 档两步极点滤波（$r_{a,b,\ell}$） | `0.03884` / `0.03884` | $J\in(2.854, 3.013)\times 10^{-5}$ | `4220.1` | `1.420` / **`314.53`** | $2.11\times 10^{-49}$ / $2.39\times 10^{-8}$ |
| B 档双辐 / 三辐（中性极点种子） | `0.5923` / `0.5883` | $|J|\le 4.76\times 10^{-6}$（负）/ $+4.27\times 10^{-7}$（正） | `0.237` / `0.227` | `0.0110` / `0.0079` | $\le 1.23\times 10^{-16}$ / $\le 7.61\times 10^{-10}$ |

由于联络协变谱顶点跳出了第 8.2 与 8.4.3 节的固定输运字典（引入精确投影即在扩充字典中给出 $\ker B \setminus \ker A$ 方向），精确投影 $Y^{\mathrm{proj}} = P_L Y P_R$ 在保持无门控轻块 RMS 不变的同时，使**全部三类**涉重分块（$HH = Q_L Y Q_R$、$LH = P_L Y Q_R$、$HL = Q_L Y P_R$）严格归零。对有限有理门控 $G_n(x) = [1 + (x/9.15)^{2n}]^{-1}$（原始）与 $[1 + (x(x-15)/9)^{2n}]^{-1}$（两步），独立审计揭示出与第 8.2.2 节呼应的关键区分：尽管 $n=1$（两步二次，$HH < 0.693$）与 $n=4$（两步极点，$HH < 1.420$）已把**重—重块**压至 $\sqrt{4\pi} \simeq 3.545$ 以下，其**混合块** $Q_L Y P_R$ 仍高达 $12.316$（$n=1$）、$4.412$（$n=4$ 二次）与 $314.532$（$n=4$ 极点），尚不满足全顶点微扰性；而在 $n=45$ 与 $n=64$ 时三类涉重分块同步压低（$n=45$ 时 $\le 4.14\times 10^{-5}$，$n=64$ 时 $\le 2.394\times 10^{-8}$），使全顶点范数贴合轻块范数（$\le 0.8763$）。在第 7 章原始谱隙 $[8.685, 9.6]$ 上，$n=45$（$HH < 3.40$，单侧轻块改变量 $< 0.92\%$）及 $13{,}400$ 次 Hoeffding 二项式多项式门控（$HH < 3.35$）均已给出全环面一致重—重上界；B 档双/三辐压力测试则显示，多特征标希格斯凝聚在同步拟合层级与 CKM 上远胜中性种子的显式辐破缺。

3. **同一希格斯贯穿夸克、带电轻子与跷跷板中微子（ARGUED / NUM / OPEN）**：在全七零点原封不动地复用上述**原始带夸克希格斯** $h$ 与同一锚定标架，仅对 $Y_e$ 右腿施加单一共享四次滤波（精确轻投影令狄拉克重块与混合块严格归零），即可令全部三枚带电轻子汤川相对极点质量比误差控制在 **$3.56\%$** 以内（相对 $1\,\mathrm{TeV}$ 表 2 跑动中心在 $7.74\%$ 以内）。对投影狄拉克中微子矩阵 $N = Y_\nu^{\mathrm{light}}$ 取单位轻响应（两步中性截断，$\sigma_{\min}(N) \in (0.00191, 0.00216)$，微扰范数 $\|Y_\nu\|_{\mathrm{op}} \in (0.23060, 0.23062)$），并在中性特征标架下固定单一可逆对称常矩阵 $B = -10^9 v^2 M_R^{-1}$，对应的物理惰性 Takagi 质量为 $(1.6052\times 10^{10},\, 8.9496\times 10^{11},\, 9.3792\times 10^{13})\,\mathrm{GeV}$（条件数 $\kappa_2 \approx 5843$），裸惰性四次迹 $4\operatorname{Tr}(M_R^\dagger M_R N^\dagger N) \in (1.8473, 1.8480)\times 10^{27}\,\mathrm{GeV}^2$，同时在全七零点将全部七项独立活跃中微子观测量（$m_1, \Delta m^2_{21}, \Delta m^2_{31}, s_{12}^2, s_{23}^2, s_{13}^2, J_{\mathrm{PMNS}} \in (-0.03404, -0.03152)$ 以及 $m_2, m_3$）控制在 NuFit 6.0 基准的 **$14.21\%$** 以内。若允许显式联络依赖的惰性响应 $B(\gamma) = N^{-1} S_* N^{-T}$（以带电轻子左特征标 0 非零分量 $\ge 0.1220$ 定相），则在每枚测试零点上精确重现参考活跃谱与 PMNS 矩阵。从微观球壳配分函数导出多特征标希格斯方向、响应系数与惰性纹理，以及一般滤波器的全局极优性、对未测零点的迁移与完整希格斯有效势重整化，仍属开放问题（OPEN）。

### 8.4.6 动力学 $\mathbb{Z}_3$ 破缺壳层四次势、旗舰零点盲迁移、轻强 CP 审计与低阶全顶点门控 {#sec-ou-ch08-dynamical-z3-higgs-blind-transfer-strong-cp}

将第 8.4.5 节的多特征标味见证进一步置于动力学希格斯凝聚、未见零点外推、树级强 CP 以及最小全顶点微扰门控四项严苛压力测试下，可得四道精确边界（追踪议题 `#2705`）：

1. **精确全局 $\mathbb{Z}_3$ 破缺谱四次势 vs. 四算子家族鞍点／秩障碍（ARGUED / NUM / OPEN）**：在三特征标轻希格斯子空间上，站点规范不变性与 $\mathbb{Z}_3$ 循环不变性张成 $12$ 实维的双次数 $(2, 2)$ 四次势空间（注意协变边差分须使用 $u_{xy}^3$；反向链元在站点规范变换下不不变，会把双站四次项从 $0$ 变为 $16$）。对任意指定的三特征标单位目标 $v$（$v_0 v_1 v_2 \ne 0$），令 $c = U^\dagger h$、$t = \|h\|^2$、$P_{\mathrm{L}} = UU^\dagger$、$\ell = \sum_k \lambda_{3,k}|v_k|^2$、$E = h^\dagger(L_3 - \ell I)h$、$z_k = c_k/v_k$，则联络依赖的齐次规范不变且 $\mathbb{Z}_3$ 不变谱四次势

   $$
   Q(h) \;=\; t^2 - tE + E^2 + t\|(I - P_{\mathrm{L}})h\|^2 + \sum_{k=0}^2 \bigl(|c_k|^2 - |v_k|^2 t\bigr)^2 + |z_0^2 - z_1 z_2|^2 + |z_1^2 - z_0 z_2|^2
   $$

   配 $\mu = \ell + 2$ 在全壳 $\mathbb{C}^{19}$ 上全局满足 $Q(h) + h^\dagger(L_3 - \mu I)h + 1 \ge 0$，且**恰好**在三条循环相位轨道 $e^{i\beta} P^j U v$（$j = 0, 1, 2$）上归零，给出一个规范零模与**全部 $37$ 个横向实 Hessian 本征值严格为正**（重块 $2I_{32}$ 加 $5$ 个严格正轻本征值），并在全部 $21$ 条拟合 A 档射线上保持 $J_{\mathrm{CKM}} > 2.8\times 10^{-5}$。反之，若局限于四算子局域四次家族（$Q_{\mathrm{site}}$、协变 $Q_{\mathrm{edge}}$、$Q_{\mathrm{bond}}$ 与两类 $Q_{\mathrm{Lap}}$ 之一；当 $\alpha_1 > 144\alpha_2^- + 9\alpha_3^- + C\alpha_4^-$，$C = 36^2$ 或 $36^4$ 时全壳强制有界），全部 $42$ 组测试中的有向 $5\times 5$ 驻点子式（模长均 $> 4.299\times 10^{-6}$）**逐一排除全部 $21$ 条精确拟合射线**成为全壳驻点，即便限制在三维轻投影内，唯一驻点解也始终是**鞍点**（角向加径向坐标下的最小二阶变分 $\le -7.365$）。该四算子家族内是否存在其他破缺且 $J \ne 0$ 的全局极小，以及单一联络无关微观张量能否同时选出七条拟合射线，仍属开放问题（OPEN）。
2. **旗舰零点 `#2,306,888,100,085` 盲迁移 vs. $24\times 24$ 时钟环面局域化（ARGUED / NUM / OPEN）**：完全冻结第 8.4.5 节的系数不做任何重拟合，在 $13$ 枚未见编号零点（含 `#8359`、`#11366`、`#11431`、`#11870`、`#50000`、`#100000` 以及经两处源端点哈代 $Z$ 函数独立验号的旗舰零点 `#2,306,888,100,085`）上盲测显示，三套夸克见证在 **`#8359` 与旗舰零点 `#2,306,888,100,085` 均直接盲测过关**：

   | 盲测零点 | 原始二次（RMS / 最大相对误差） | 两步二次（RMS / 最大相对误差） | 两步极点（RMS / 最大相对误差） | 共享希格斯轻子与活跃 PMNS |
   | :--- | :---: | :---: | :---: | :--- |
   | **`#8359`** | `0.0246` / `6.13%` | `0.0162` / `4.90%` | `0.0352` / `9.52%` | 带电轻子 $<2.97\%$；活跃中微子 $<13.37\%$ |
   | **`#2,306,888,100,085`** | **`0.0137` / `4.13%`** | **`0.0117` / `3.72%`** | **`0.0282` / `7.00%`** | 活跃中微子 $<11.59\%$；$y_e$ 偏低 `5.24%` |
   | `#11366` / `#11431` | `1.3098` / `1.2713` RMS | 无定义（丢失 $(1,1,1)$） | 无定义（丢失 $(1,1,1)$） | 有定义（`#11366` 处 $y_e$ 偏离） |

   在 $24\times 24$（$576$ 格点）时钟环面网格上，原始二次见证处处有定义（`576/576`，其中 `3/576` 满足 `RMS < 0.05` 且误差 `<10%`，包括处于第十三章两道角走廊之外的 $(0, \pi/12)$，其角间距 $\pi/12 > 0.256255$；而 $(11\pi/6, \pi/2)$ 的开邻域内 `RMS ≈ 0.6097` 且 $J \approx -7.318\times 10^{-6}$），而两步截断在 `555/576` 格点丢失所需的 $(1,1,1)$ 特征标重数（仅 `21/576` 有定义），印证了精确迁移高度局域于环面窄区（解析漂移由 $\partial E = -R(\partial C_q)E - E(\partial C_q)R$ 与 $\|\partial C_q\| \le |q|\sqrt{2}$ 刻画；连续环面可行面积仍属开放问题，OPEN）。
3. **站点规范不变轻强 CP 诊断与代数零相位兼容性（ARGUED / NUM / OPEN）**：由于 $(q_L - q_R)_u + (q_L - q_R)_d = (1 - 4) + (1 - (-2)) = 0$，行列式乘积 $\det Y_u^{\mathrm{light}} \det Y_d^{\mathrm{light}}$ 严格站点规范不变（且任意正有限谱门控 $G_n$ 均不改变其相位）。但在全部 $21$ 组冻结 A 档见证上，主值轻相位 $\arg(\det Y_u^{\mathrm{light}}\det Y_d^{\mathrm{light}})$ 均为 **$O(1)$ 非零**（原始二次近 $\pm\pi$、两步二次近 $-2.58\,\mathrm{rad}$、两步极点近 $+1.0\,\mathrm{rad}$），零相位集在希格斯坐标空间中测度为零。代数层面上，精确零轻行列式相位与全部七零点质量、CKM 及带符号 $J$ 相容：既可在固定裸拓扑角下于 $Y_d$ 右端施加协变特征标 $0$ 酉算子 $1 + (\bar d/|d| - 1)E_{-2,0}$（指定附加汤川相位），也可逐背景用第 8.4.3 节的普适单对 Nelson–Barr 公式（$\rho \in [0.956, 0.985]$）替换复下型块。导出统一微观 CP 守恒作用与完整带色阈值计算仍属开放问题（OPEN）。
4. **精确最小全顶点门控阶数 $n_{\min}^{\mathrm{full}} = (16, 5, 17)$ 与六次分母联合重拟合见证（ARGUED / NUM / OPEN）**：在冻结 A 档系数上同时要求七零点 `RMS < 0.05` 与全 $19\times 19$ 顶点范数 $\|Y_f\|_{\mathrm{op}} < \sqrt{4\pi}$（自动压制 $HH, LH, HL$），精确锁定最小有理门控阶数为 **$n_{\min}^{\mathrm{full}} = 16$**（原始二次，$n = 15$ 时 RMS 为 `0.05750` 越界）、**$5$**（两步二次，$n = 4$ 时全范数 `4.494` 越界）与 **$17$**（两步极点，$n = 16$ 时全范数 `3.705` 越界）。在轻—重分块 $Y = \left(\begin{smallmatrix}A&B\\C&D\end{smallmatrix}\right)$ 中，精确正项裸重迹诊断 $3(\operatorname{Tr}[(Y^\dagger Y)^2] - \operatorname{Tr}[(A^\dagger A)^2]) = 3(2\|AC^\dagger\|_F^2 + \|C^\dagger C\|_F^2 + 2\|A^\dagger B + C^\dagger D\|_F^2 + \|B^\dagger B + D^\dagger D\|_F^2)$ 在两步首过阶数处的无量纲系数仍达 `245.66`（两步二次，$n=5$）与 `131.02`（两步极点，$n=17$），至 $n=45$ 降至 $\le 7.09\times 10^{-9}$、$n=64$ 降至 $\le 2.38\times 10^{-15}$（注意上述最小阶数仅针对 RMS 与微扰上限，尚非完整一圈有效势匹配）。最后，直接在低阶门控 $G_3$（分母 $6$ 次、分子 $2$ 次）下**联合重拟合**原始二次分子与希格斯方向，给出显式七零点见证：**RMS `0.008133`**、**全部 $10$ 项观测量误差 `< 2.551%`**（$J \in [3.0047, 3.1549]\times 10^{-5}$）、全 $19\times 19$ 顶点范数 **`< 0.878445`**（时钟网格通过 `5/576`，抽样极大值 `0.8791`），并由精确有理 Sturm 序列认证全连续环面一致上界 $\|Y_u\|_{\mathrm{op}} < 54.471$、$\|Y_d\|_{\mathrm{op}} < 0.61439$（将连续上界压至 $1.5$ 以下仍属开放问题，OPEN）。

::: {.problem #prob-ou-ch08-common-flavor-law title="第三问味侧未解边界：从同一弧作用律导出味谱、轻子混合与无校准混合门"}
本章完成了对十九点球壳味机制的系统清障与正向测绘：确立了 $\max_{X\in\{A,B\}}\|[T,X]\|_{\mathrm{HS}}>0.0428$ 的轮换破缺下界、五类朴素汤川层级的精确禁行界、四步有理牛顿折叠（$4^{-16}$ 精度）、$|\lambda| > 0.03010$ 的定向耦合下界、五／七零点跨背景刚性，以及跨七零点精确至 $10^{-11}$ 的有限有理响应 $(I + T^{16})^{-1}$。但两大核心环节依然开放：

1. **共同味作用律的缺失**：所有成功的 CKM 重构（六面单态、二十八圈镜像三角、五次边界脉冲与 $(I + T^{16})^{-1}$）所用的味系数、实旋转或脉冲强度仍由参考混合校准，尚未从球壳配分函数第一性原理推演而出。
2. **完整轻子谱与统一折叠**：在同一低维无反噬折叠算子下，如何不引发 $m_u/m_\ell$ 坍缩与 $10^{34}\,\mathrm{GeV}^2$ 重块四次迹反噬，同步导出全部夸克、带电轻子、中微子质量与 PMNS 混合，仍待解答。
:::

味谱的门槛已经量清，但第三问还有另一半更加古老、更加致命的拷问悬在头顶：把夸克与轻子写进同一套大统一账本之后，**质子到底会不会衰变？** 下一章我们将直视六维 $QQQL$ 算符，看看重子三重对称究竟如何保住质子、又在李代数与离散反常上索要怎样的代价。
