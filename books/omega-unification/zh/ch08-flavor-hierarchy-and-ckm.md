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

这套反演也能说明三次曝光中的**哪一个通道受抑**为何重要。在相位 $t_k=2\pi k/3$（$k=0,1,2$），给通道 $m_k\in\{0,1,2\}$ 指定概率 $(1-v)/3$，另两个通道各取 $(2+v)/6$，其中 $0\le v\le1$。在这个四站模型中，复读数为 $-v\omega^{m_k}/2$。记 $(c_{-1},c_0,c_1)=(B_{01},B_{12},B_{20})$，则逆变换给出 $c_h=-(v/6)\sum_k\omega^{m_k-hk}$。以下直接从这些矩阵元手算共同态。

若 $M=m_0+m_1+m_2$ 模三为零，则标号恰可写成 $m_k=a+bk\bmod 3$。将下标按模三计算，此时仅 $c_b$ 可能非零，模为 $v/2$。在它连接的两个坐标上取布居 $(1\pm\sqrt{1-v^2})/2$，选相对相位使相干项等于 $c_b$，便得到实现全部读数的纯态。任意两次曝光的标号都能唯一延拓成这样的仿射标号，因此**每一对曝光都可由纯态实现**。

若 $M$ 模三非零，则每个 Fourier 和中的三个指数恰有两个模三相同，故 $|c_h|^2=v^2/12$。三个和相乘得 $\prod_h c_h=-v^3(1-\omega^M)/72$。设 $B$ 的布居为 $x,y,z$，和为一。行列式展开为

$$
\det B=xyz-\frac{v^2}{12}-\frac{v^3}{24}
\le \frac{8-18v^2-9v^3}{216}.
$$

均匀布居取到上界，且此时三个二阶主子式都为 $1/9-v^2/12>0$。因此在这十八种标号下，共同态恰在 $v\le v_*$ 时存在，其中 $v_*$ 是 $9v_*^3+18v_*^2=8$ 的唯一正根。等号处只能取均匀布居，所得秩二态唯一。对 $0<v<v_*$，循环乘积 $\prod_h c_h$ 有非零虚部，而纯态的循环乘积等于三个布居之积，故由前面的秩上界可知最低秩也是二。$v=0$ 时任一 Fourier 基态都给出均匀读数。例如取 $(m_0,m_1,m_2)=(0,0,1)$、$v=3/5$，受抑概率为 $2/15$，其余各为 $13/30$。三次曝光两两都有纯态见证，而共同矩阵的行列式至多为 $-53/27000$。[按原质量基逐项复算与边界态](https://github.com/the-omega-institute/trureturing-books/issues/1649#issuecomment-7253598259)

要让这九个概率能由同一态产生，读数至少要改动多少？在欧氏距离中给各项相同权重，允许三组概率各自调整并保持归一。对上述十八种标号，当 $v>v_*$ 时，最小距离恰为 $(v/v_*-1)/\sqrt6$。取 $v=3/5$，其值约为 $0.00957025$。

在 Fourier 基中，用均匀布居补全读数，所得矩阵 $A$ 的最小特征值是 $-s=(1-v/v_*)/3$。三个相干项等模，调整各坐标的相位即可把 $A$ 化为循环矩阵，故最低特征向量的三个坐标等模，其投影 $P$ 的对角部分为 $I/3$。在这三个相位，Parseval 恒等式把概率距离化为非对角修正的 Frobenius 范数。为了使矩阵半正定，沿 $P$ 的期望值至少要增加 $s$。修正前后迹均为一，故这一增量只取决于 $P$ 的非对角部分 $P-I/3$，其 Frobenius 范数为 $\sqrt{2/3}$。由此得到的距离下界恰由一个秩二制备取到，它在 Fourier 基中的矩阵为 $A+(3s/2)(P-I/3)$。[正性、唯一性与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/1649#issuecomment-7253737883)

如果两次 Fourier 曝光的对比度不同，哪些读数能来自同一制备？仍取均匀的 $p$，在已校准的 $\pm2\pi/3$ 分别给定 $Q(v_\pm)=(1+2v_\pm,1-v_\pm,1-v_\pm)/3$，其中 $-1/2\le v_\pm\le1$。令 $m=(v_++v_-)/2$，$h=(v_+-v_-)/2$。这个四站模型的手工推导给出整个可行域

$$
\begin{cases}
h^2\le 3/16+m/2, & -3/8\le m\le1/4,\\
h^2\le 2m-3m^2, & 1/4\le m\le2/3 .
\end{cases}
$$

三次复读数依次是 $0,v_+,v_-$。在三个单位立方根处作逆 Fourier 变换，得 $B_{01}=B_{02}=a=-m/3+ih/\sqrt3$，$B_{12}=b=2m/3$。把对角线写成 $(1-2x,x+z,x-z)$。在第零坐标与后两坐标的归一化和、差所成的基中，对角线变为 $(1-2x,x+b,x-b)$，上三角的三个非对角元依次为 $\sqrt2a,0,z$。故可行的充要条件是某个 $|b|\le x\le1/2$ 满足 $D(x)=(1-2x)(x+b)-2|a|^2\ge0$。必要性来自主子矩阵，充分性只须取 $z=0$。这个二次式在区间中的最大点，随 $b$ 越过 $1/6$，从抛物线顶点 $1/4-b/2$ 转为左端点 $b$，代回即得两段边界。

边界上 $x$ 唯一且 $D(x)=0$。行列式 $(x-b)D(x)-(1-2x)z^2$ 非负，而 $1-2x>0$，故 $z=0$。此时前两维的块秩为一，差方向的本征值 $x-b$ 仅在 $m<1/4$ 时为正。因此一段边界唯一确定秩二态，另一段连同交点唯一确定纯态。例如 $(v_+,v_-)=(5/8,-3/8)$ 时，九个概率全为正，唯一制备的谱为 $(7/8,1/8,0)$。

在可行域内部可以取 $|b|<x<1/2$、$D(x)>0$、$z=0$ 得到满秩态。纯态轨迹也有一段伸入内部。当 $a\ne0$ 时，秩一分解 $B=\psi\psi^*$ 要求 $\psi_1=\psi_2$，故 $z=0$、$x=b$ 且 $D(b)=0$。反过来，这些条件给出秩一块。连同 $a=0$ 时的均匀读数，纯态恰对应 $h^2=2m-3m^2$、$0\le m\le2/3$。其余可行点由上面的闭合构造取到最小秩二。[唯一混合态的矩阵与质量基复算](https://github.com/the-omega-institute/trureturing-books/issues/1649#issuecomment-7250918338)

正性有时能把缺少的对角元也完全确定。记 $m=\max_{|u_j|=1}(-u^*Cu)$。去掉共同相位后写 $u=(1,v,w)^T$。给定 $v$，选择 $w$ 使 $w(C_{02}+\bar v C_{12})$ 的实部最小，就只剩下一个圆周上的极值。

$$
m=2\max_{|v|=1}\left(\left|C_{02}+\bar v C_{12}\right|-\operatorname{Re}(C_{01}v)\right).
$$

下面手推 $m$ 是给 $C$ 补对角元所得半正定矩阵的最小迹。加上充分大的标量阵就能得到正定阵，而半正定且迹有界的矩阵构成有界集，故最小迹可取到，记一个极小矩阵为 $B_*$。在这个迹上，补对角元的仿射平面与正定锥不交，否则可减去小的正标量阵。分离两者的非零泛函 $\operatorname{tr}(Y\,\cdot)$ 可取在正定锥一侧有较大的值。沿锥缩放得 $Y\succeq0$ 及 $\operatorname{tr}(YB_*)=0$。平面包含全部无迹对角方向，故 $Y$ 的对角元相等，可归一为一。

对复相关矩阵上的实线性泛函 $X\mapsto-\operatorname{Re}\operatorname{tr}(CX)$ 应用三维相位格拉姆极大值定理，得 $m\ge-\operatorname{tr}(CY)=\operatorname{tr}B_*$。反向不等式来自每个相位向量都满足 $u^*B_*u\ge0$。[相位格拉姆极大值定理](lean:D5/S3/Quantum/Recovery/CommutingRandomUnitaryRecovery.phase_gram_max)

因此 $m>1$ 时无共同态。$m=1$ 时，任取一个取到极大值的 $u$，每个可行的 $B$ 都有 $u^*Bu=0$，正性迫使 $Bu=0$，故三个对角元唯一地等于 $x_j=-\bar u_j(Cu)_j$。$m<1$ 时，$B_*+(1-m)I/3$ 正定，沿两个独立的无迹对角方向作小扰动仍给出同一记录。

当制备不唯一时，每个未测的 Fourier 布居究竟能变动多少？以下在四站模型中手推其精确范围。将所问坐标排到首位，记 $x=B_{00}$，并按此顺序写 $(a,b,c)=(B_{01},B_{02},B_{12})$。三个互异的已校准相位已确定这三个复数。对 $0<x\le1$，布居 $x$ 可实现的充要条件是

$$
L=x(1-x)-|a|^2-|b|^2\ \ge\ 2|xc-\bar a b|.
$$

记另两个布居为 $y,z$。以 $x$ 为主元消元，把剩下的二阶矩阵乘以 $x$，其对角元为 $xy-|a|^2,xz-|b|^2$，和为 $L$，非对角元为 $h=xc-\bar a b$。正性要求这两个对角元非负且乘积至少为 $|h|^2$，故 $L\ge2|h|$。反过来，选 $y,z$ 使两个对角元均为 $L/2$ 即得到半正定补全。若 $x=0$，首行必须为零，剩下的二阶块迹为一，故可补全当且仅当 $a=b=0$ 且 $2|c|\le1$。相容态的集合紧且凸，故每个布居的可行范围都是闭区间。任取两个相容态，它们在 Fourier 基中的差为无迹对角阵。三个和为零的实数中，绝对值最大的一项等于三项绝对值之和的一半。因此，**相容态的迹距离直径就是最宽布居区间的宽度**，取该区间两端的制备即达到直径。

例如，在 $0,2\pi/3,4\pi/3$ 依次读到 $(3,1,1)/5$、$(2,1,2)/5$、$(2,2,1)/5$。反演得到 $B_{01}=B_{12}=1/5$、$B_{02}=0$。纯态若有前两个非零相干项，则三个振幅都非零，与第三项为零矛盾。中间布居 $p$ 须满足 $p(1-p)\ge4/25$，范围为 $[1/5,4/5]$。其余任一布居 $r$ 满足 $r(3/5-r)\ge1/25$，区间宽仅为 $1/\sqrt5$。在 $p$ 的两个端点各取另外两个布居为 $(1-p)/2$，即得两种给出全部九个概率的秩二制备，迹距离恰为 $3/5$。[布居端点与质量基读数的精确复算](https://github.com/the-omega-institute/trureturing-books/issues/1649#issuecomment-7253888747)

例如，各相位读数都均匀时 $C=0$，整个 Fourier 对角概率单纯形中的态都符合读数，秩一、二、三皆有。另一方面，取 $u=(1,1,-1)^T$，$B=(I-uu^*/3)/2$。它的秩为二且 $Bu=0$，故上述取等条件唯一确定它。在每个相位，其三个概率依次为 $4/9$、$(5+2\sqrt3\sin t)/18$ 和 $(5-2\sqrt3\sin t)/18$，全部严格为正。[补全构造与精确矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/1649#issuecomment-7238251495)

**共同相位幅值未知时的辨识（`ARGUED`）。** 记刚才的秩二态为 $B_{\mathrm{ref}}$。设读数来自相位 $0,\pm\alpha$，其中 $0<\alpha<\pi$。拟合时只知道两个下型相位互为相反数，幅值 $\beta\in(0,\pi)$ 未知。记上面的复读数为 $s_B(t)$，则 $s_{B_{\mathrm{ref}}}(t)=1/6+i\sin(t)/3$。零相位读数与两次下型读数的平均值给出 $B_{01}+B_{20}=0$ 和 $B_{12}=1/6$。两次下型读数之差再给出 $(B_{01},B_{12},B_{20})=(-k,1,k)/6$，其中 $k=\sin\alpha/\sin\beta$。

由 $u^*Bu=2(1-k)/3$，正性要求 $k\leq1$。取等时 $Bu=0$，三个对角元都等于 $1/3$，故只有 $B_{\mathrm{ref}}$ 相容。对所有允许的 $k$，循环乘积 $B_{01}B_{12}B_{20}=-k^2/216$。任一纯态的这一乘积都是三个布居的乘积，因此相容态都为混合态。

在同一候选幅值 $\beta$ 下，把上述布居判据用于 $6B$，记其对角元为 $(x,y,z)$。现在迹为六，以第一、第二个坐标为主元分别得到

$$
4k^2\le x(4-x),\qquad (1+k)^2\le y(6-y-2k).
$$

以第三个坐标为主元得到与 $y$ 相同的区间。因此 $x$ 的区间宽为 $4\sqrt{1-k^2}$，而 $y$ 与 $z$ 的端点都是 $y_\pm=3-k\pm\sqrt{8(1-k)}$。对任一端点 $y=y_\pm$，取 $r=k(1+1/y)$、$x=k^2/y+r$、$z=1/y+r$。端点方程给出 $x+y+z=6$。以 $y$ 为主元消元后，余下的二阶矩阵四项皆为 $r>0$，故两个端点都由秩二态实现。交换后两个坐标并将第一个坐标取反，便得到第三个布居的端点。这也证明了 $\sin\beta\geq\sin\alpha$ 足以补全读数。

由于 $1-k^2\le2(1-k)$，最宽的是第二、第三个布居。按 $6B$ 的尺度除以六，得到固定 $\beta$ 时的迹距离直径 $(y_+-y_-)/6=2\sqrt{2(1-k)}/3$。例如 $e^{i\alpha}=(4+3i)/5$、$\beta=\pi/2$ 时，$k=3/5$，两个端点态的迹距离为 $4\sqrt5/15$。若再要求 $y=z$，可取 $(x,y,z)=(2+2h,2-h,2-h)$，其中 $|h|\le\sqrt{1-k^2}$。这一族在该例中的端点距离为 $8/15$。实际幅值 $\alpha\ne\pi/2$ 时，把候选幅值从 $\alpha$ 略向 $\pi/2$ 移动即有 $k<1$，直径随之变正。$\alpha=\pi/2$ 时，读数同时确定幅值和 $B_{\mathrm{ref}}$。 [端点制备与逐通道复算](https://github.com/the-omega-institute/trureturing-books/issues/1649#issuecomment-7251076742)

**两个相位幅值独立未知时（`ARGUED`）。** 保留已校准的零相位，允许正、负两次曝光的幅值分别变化。对同一个 $B_{\mathrm{ref}}$，记两次实测的 $3\operatorname{Im}s_B$ 为 $H_+,-H_-$，其中 $0<H_\pm\le1$。给定候选相位 $t_+\in(0,\pi)$、$t_-\in(-\pi,0)$，三次读数的实部均为 $1/6$。实部是一次三角多项式，在三个不同相位取同一值，故处处为常数。于是整个响应及循环非对角元可写成

$$
s_B(t)=\frac{1}{6}+\frac{i}{3}f(t),\qquad f(t)=x(\cos t-1)+y\sin t,\qquad
6(B_{01},B_{12},B_{20})=(-y+ix,1-2ix,y+ix).
$$

方程 $f(t_\pm)=\pm H_\pm$ 唯一确定实数 $x,y$。两式分别除以 $1-\cos t_\pm$ 后，$y$ 的系数 $\cot(t_\pm/2)$ 一正一负，因而 $y>0$。令 $R^2=x^2+y^2$，把 $6B$ 的对角写成 $(6-2d,d+z,d-z)$。两次曝光能共用一个制备，当且仅当存在 $1<d<3$ 使下式在 $z=0$ 时成立。保留 $z\in\mathbb R$ 就给出所有相容制备。

$$
R^2+(d-2)^2+\frac{3-d}{d+1}(z^2+4x^2)\le1.
$$

若只需判定相位对，可取 $z=0$，将右端减左端后乘以 $d+1$。所得三次多项式在 $d=1,3$ 均为负，只需检查它在 $(1,3)$ 的驻点。

为看清这个条件，改用后两个坐标的归一化和与差。第零坐标与和方向之间的矩阵元为零，两者的对角元分别为 $6-2d$ 与 $d+1$。正性要求前者为正，因为 $B_{01}\ne0$，后者也为正，因为 $d\ge0$。差方向的对角元为 $d-1$，它到这两个方向的耦合模平方分别为 $2R^2$ 与 $z^2+4x^2$。消去两个正对角元，余下的条件为 $d-1\ge 2R^2/(6-2d)+(z^2+4x^2)/(d+1)$，即上式。等号给秩二，严格不等号给秩三。每个可行相位对都能取 $|z|$ 使等号成立，故最小秩恰为二。

只有 $H_+=H_-=1$ 时，这三次读数才同时辨认制备和两个相位。此时 $f$ 的最大值与最小值之差至少为 $2$，而这个差恰为 $2R$。正性条件迫使 $R=1$、$d=2$、$x=z=0$，于是 $y=1$，唯一解是 $B_{\mathrm{ref}}$ 与 $t_\pm=\pm\pi/2$。

其余读数都有任意接近 $B_{\mathrm{ref}}$ 的满秩解。取 $d=2$、$z=0$、$y=1-\varepsilon$。两读数 $H_\pm$ 均小于一时取 $x=0$，仅 $H_+=1$ 时取 $x=-2\varepsilon$，仅 $H_-=1$ 时取 $x=2\varepsilon$。对充分小的 $\varepsilon>0$，有 $y^2+7x^2/3<1$。此时 $f(0)=0$，而 $f(\pm\pi/2)=\pm y-x$ 分别达到或越过两个目标，连续性给出所需的正、负相位。例如 $H_+=1$、$H_-=17/25$ 时，取 $(x,y,d,z)=(-1/10,9/10,2,0)$，在 $e^{it_+}=i$、$e^{it_-}=(3-4i)/5$ 处重现两次读数，且 $\det(6B)=1$。 [非对称相位的矩阵与逐通道核验](https://github.com/the-omega-institute/trureturing-books/issues/1649#issuecomment-7250818637)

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

对于给定的两套读数，可以沿一个四边形逐边检验相位能否闭合，区分最小秩一与二。唯一性的矩阵证书、第一读数的适用区域和相位重建见[附录 D.2.1](appendix-d.md#sec-ou-appd-four-site-readouts)。

**支撑差集与最小实现秩（手工推导）。** 在 $d$ 维的坐标基与循环 Fourier 基中，设第一读数恰支撑在 $S\subset\mathbb Z_d$ 上，令 $k=|S|$ 表示支撑大小。记 $m$ 为 $S$ 中不同位置之间的非零有向差所取的不同值数。每个可达的第二读数都有秩至多 $\lfloor\sqrt{k+m}\rfloor$ 的共同态。能强制秩 $k$ 的充要条件是全部 $k(k-1)$ 个有向差互异。在这个条件下，均匀第二读数唯一确定对角态。

正性使支撑外的行列消失。将第二读数作离散 Fourier 逆变换，每个循环差只读到该差上的矩阵元之和。相反的两个差给出一对共轭复数，偶数维时自逆的差单独给出一个实数，共至多 $m$ 条实条件。连同 $k$ 个对角元，在秩 $r$ 的像空间内若 $r^2>k+m$，就有非零厄米扰动同时保持两读数。将它加到原态，沿该方向移动到半正定锥的边界，秩下降而读数不变。若全部非零有向差互异，均匀第二读数使每个非对角元单独为零，故唯一的共同态秩为 $k$。

四维全支撑时 $k=4$、$m=3$，所以每套可达读数都能由秩至多二的共同态实现。上面的指定读数例子确能强制秩二。[附录 D](appendix-d.md) 给出满支撑秩的差集门槛，以及由子支撑收紧的秩界。三点支撑上，三条边的长度决定纯态到均匀 Fourier 读数的最近距离。在 $d\ge7$ 时给 $\{0,1,3\}$ 补上第 $2$ 站，要求 Fourier 读数严格均匀，并让原三站权重相等。新增站的概率达到 $(5-3\sqrt2)/8$ 时，最小秩就从三降为二。[三点半径与连续四站的秩判据](appendix-d.md#sec-ou-appd-three-site-radius)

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

**固定小夹角时的共同轮换轴（手工推导）。** 顶底夹角给出了只指定两套谱时的锐界。若完整 CKM 已固定，还须同时安置两条次重质量线。可以先选一条候选轮换轴 $x$，再解其正交补中的两轴。令 $Q_x=I-xx^*$，$v_i=\|Q_xH_i x\|^2$，其中 $H_i$ 已按本算例去掉最轻本征值并除以谱直径。在 $x^\perp$ 中，将两部门压缩的无迹部分写成 $b_i\cdot\sigma$。这里 $\sigma$ 是泡利矩阵，$b_i$ 是实布洛赫向量。若补平面两轴的布洛赫方向为 $\pm n$，该部门的平方破缺除以 $6$ 就是 $v_i+|b_i|^2-(b_i\cdot n)^2$。 按《OMEGA 数学》§12.3 的双列格拉姆计算，取 $w_u=w$、$w_d=1-w$，令 $G_w$ 为两列 $\sqrt{w_i}b_i$ 的格拉姆矩阵。对所有复轮换基取优的破缺 $D_*$ 满足

$$
\begin{aligned}g_w(x)&=\sum_{i=u,d}w_i(v_i+|b_i|^2)-\lambda_{\max}(G_w),\\
D_*^2/6&=\min_{[x]\in\mathbb{CP}^2}\ \max_{0\le w\le1}g_w(x).\end{aligned}
$$

固定 $x$ 时，加权成本在顶部本征方向取小。若取优权重在区间内部，最大点的左右斜率夹住零。沿顶部本征空间可选到两成本相等的方向。在端点则可选到由该端点部门主导的方向。因此加权下界可达，补平面可精确消去。在 Antusch、Hinze 和 Saad 表 2 的 $1\,\mathrm{TeV}$ 边际输入盒内，将两部门最轻与次重质量平方各乘 $0\le\varepsilon\le1$，固定重质量与两套质量本征基。所有全局取优基中，顶、底两条重线最接近同一根轮换轴。折半基的试探成本和谱隙将该轴到顶底角平分线的夹角正弦限制在 $6.5\times10^{-4}$ 以内。在这片区域，补平面顶部谱隙大于 $2\times10^{-8}$。用《OMEGA 数学》§5.1 的凯莱坐标移回固定补平面，沿最大本征方向的正交补求逆，就能界定本征方向变化带来的二阶成本。四个实坐标上的每个 $g_w$ 的 Hessian 均大于 $1.8I$（平方破缺除以 $6$）。权重最大值保留这一强凸性，因此全局取优基恰有一组，按列相位和置换识别。取表 2 中心和 $\varepsilon=1$，直接复算得 $D_*\simeq0.05253529227$。 [手工推导、整盒有理界与矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/2981#issuecomment-7247060586) · [同尺度输入表 2](https://arxiv.org/pdf/2510.01312v2#page=14)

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

**秩一端点的共轭相位。** 在顶底平面取正交单位向量 $t,v$，令 $n$ 为单位法线。设 $b=(4t+3v)/5$、$s=(-3t+4v)/5$、$c=(4v+3n)/5$，并用 $P_x=xx^*$ 表示单位向量 $x$ 的投影。取 $A=P_t+\varepsilon P_c$、$B_q=P_b+hP_{Cs+qSn}$，其中 $C=\cos z$、$S=\sin z$、$|q|=1$。在 $\varepsilon=0$ 时，让法线乘以 $\bar q^2$ 的共同酉变换将 $B_q$ 送到 $B_{\bar q}$，并保持 $A_0=P_t$。当 $0<\varepsilon,h<1$ 时，两套质量平方谱均为简单谱。将 $q$ 换为 $\bar q$ 会逐项共轭 CKM 矩阵，保留全部九个模平方，同时反转 $J=\operatorname{Im}(V_{cs}V_{tb}\overline{V_{cb}V_{ts}})$ 的符号。直接计算重叠可得 $J=-(432/3125)CS\operatorname{Im}q$。

能读出这个符号的共同酉不变量多项式，按两套厄米质量平方阵的实坐标计，最低总次数为六。由迹生成定理，逐次齐次的不变量是迹词乘积的线性组合。长度至多五的二字母词至少有一个字母出现至多两次，反读等于循环移位，故其迹为实数。长度六的 $A^2B^2AB$ 则可读出虚部。对三阶矩阵，展开对易子的三次幂并取迹，得到 $\operatorname{Im}\operatorname{tr}(A^2B^2AB)=\det[A,B]/(2i)$。对按递增顺序排列的简单谱，Jarlskog 恒等式给出 $\det[A,B]/(2i)=\Delta_A\Delta_B J$，其中 $\Delta_A,\Delta_B$ 分别为两套谱的三个正谱隙之积。此处两套谱分别为 $(0,\varepsilon,1)$ 与 $(0,h,1)$，因此

$$
W(q)=\operatorname{Im}\operatorname{tr}(A^2B_q^2AB_q)
    =\varepsilon(1-\varepsilon)h(1-h)J .
$$

例如固定 $h=2/5$，取 $\varepsilon=1/7$、$\tan(z/2)=1/5$，$q=i$ 给出 $J=-5184/105625$ 和 $\operatorname{Im}\operatorname{tr}(A^2B^2AB)=-186624/129390625$，$q=-i$ 给出相反的值。若倾角随开隙一起趋零，取 $\tan(z/2)=(\sqrt{389}/25)\varepsilon$，则六次迹的虚部首项为 $-(5184\sqrt{389}/1953125)\varepsilon^2\operatorname{Im}q$。两个小因子分别来自上型轻谱隙和倾角。[迹生成定理](https://doi.org/10.1016/0001-8708(76)90027-X) · [共轭相位算例与复算](https://github.com/the-omega-institute/trureturing-books/issues/1928)

若也让下型轻谱隙随 $h$ 趋零，$h=0$ 或 $z=0$ 时，$q$ 与 $\bar q$ 给出相同的矩阵对。再加上 $\varepsilon=0$ 时的共同酉等价，任意固定的 $C^3$ 共同酉不变量在两组矩阵之间的读数差便在三个坐标平面上都为零。该不变量定义在秩一端点的开邻域上，沿三个参数依次用微积分基本定理，得到联合界 $O(|\varepsilon h z|)$，且对单位圆上的 $q$ 一致成立。

当 $h=\varepsilon/2$、$\tan(z/2)=\varepsilon/2$、$q=i$ 时，迹读数之差 $W(q)-W(\bar q)=-(432/3125)\varepsilon^3+O(\varepsilon^4)$。这个三次项来自两个轻谱隙和一个倾角因子。在同一路径上，质量基中的 $J$ 为一阶小量。从 $W$ 恢复它需要除以趋零的谱隙乘积。[对易子恒等式](https://doi.org/10.1103/PhysRevLett.55.1039) · [有理 Cayley 坐标的精确复算](https://github.com/the-omega-institute/trureturing-books/issues/1928#issuecomment-7244676070)

若要比较两组共轭质量平方阵在共同酉变换下能对齐到什么程度，只让法线变相位会漏掉更好的对齐。沿用 $t,v,n,b,s$，取 $a=\varepsilon/2+29\varepsilon^3/48$、$c=(v+an)/\sqrt{1+a^2}$、$h=\varepsilon/2$、$\tan(z/2)=\varepsilon/2$ 和 $q=\pm i$。把 $q=-i$ 的矩阵对用同一个 $U$ 共轭，再与 $q=+i$ 的矩阵对比较。记 $B_\pm=B_{\pm i}$，成本为 $F(U)=\|A-UAU^*\|_{\mathrm{HS}}^2+\|B_+-UB_-U^*\|_{\mathrm{HS}}^2$。对 $0<\varepsilon\le1/2$，在同时保持两个端点重投影的变换中，恒等变换取得最小成本。令 $T=sn^*+ns^*$，取 $\tan(\theta/2)=\varepsilon^3/40$，则横向转动 $\exp(i\theta T)$ 将成本从该最小值再降低超过 $\varepsilon^6/45$。 [稳定子上的精确最小值与横向成本界](https://github.com/the-omega-institute/trureturing-books/issues/3433#issuecomment-7251886952) 当 $\varepsilon$ 充分小时，所有共同酉变换中的最优解模整体相位唯一。在端点稳定子的正交指数坐标中，它的法线相位趋向 $-i$，偏离角首项为 $(12199/7680)\varepsilon^2$。 [法线相位与轨道距离的展开](appendix-a.md#sec-ou-appa-ckm-common-alignment)

在这条共轭路径中用 $a=\varepsilon/2+\tau\varepsilon^3$ 替换固定系数，可以选定最优变换的极限法线相位。略去整体相位，将极小元写成 $Q(K)\operatorname{diag}(1,1,\lambda)$，其中 $Q$ 是 Cayley 变换，$K$ 取在端点稳定子李代数的七维实 Hilbert–Schmidt 正交补中。$\lambda$ 给出法线相对于顶底平面的相位。令 $p=29/12-4\tau$、$q_0=40/9$。对每个固定实数 $\tau$，当 $\varepsilon\downarrow0$ 时，法线相位为 $-(p+iq_0)/\sqrt{p^2+q_0^2}+O(\varepsilon^2)$。给定开下半圆上的 $x+iy$，恰有一个参数 $\tau=29/48-(10/9)x/y$ 使相位趋于该点。例如，$\tau=23/16$ 给出 $(3-4i)/5$。 [相位反演与七阶消去](https://github.com/the-omega-institute/trureturing-books/issues/3433#issuecomment-7252218535)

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

两处分支在阈值邻域内可以定量分开（手工推导）。取共同尺度 $c=\sqrt{\mu^2+|S|^2}=1$、$v\in[0.78,0.79]$、$w\in[1.13,1.14]$，令 $S=-\sqrt{vw}$，保持线性平衡，并取 $\kappa+8\mu^2q=\eta\varepsilon$、$|\eta|\le2$。重排轮换基并调相后，先用一项直接旋转将 $e_0$ 对准第一列，再让其余两列在轻子空间内转动。取前一项旋转首行的两个非对角元为 $\varepsilon^3(X+iI,Y)$，后一项的上三角元为 $\varepsilon^2Z$，其中 $X,I$ 为实数，$Y,Z$ 为复数。对 $0<\varepsilon\le2\times10^{-8}$，任意全局取优复基到最近分支中心的缩放坐标欧氏距离满足

$$
\min_{z_*\in\{0,2\mu S\}}\sqrt{(X-4\mu)^2+I^2+|Y|^2+|Z-z_*|^2}
<3600\varepsilon\le7.2\times10^{-5}.
$$

重线投影先把取优复基限制在有界缩放坐标内。两项直接旋转各满足《OMEGA 数学》§5.1 的凯莱闭合式 $(I-K)R=I+K$，其中 $K$ 是相应的块反厄米生成元。用半径 $1/200$、$1/16$ 和 $1/4$ 的复尺度圆盘依次收紧坐标域，就能把成本的一次射流和二阶余项分开估计。此时选定最近的分支中心，按下型的一次成本修正试探基的平面分角，再比较同支的上型成本。共同的一次项相消，余下的一次项之差只与偏转距离成正比，而首项成本的增量与距离的平方成正比。这给出线性尺度的半径界。两个中心相距超过 $0.45$，每个全局取优基都落入两个分离的 $10^{-3}$ 邻域之一。 [分支内比较、统一误差界与原矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/2613#issuecomment-7244299353)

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

在同一尺度 $0<\varepsilon\le2\times10^{-8}$，在形状盒内固定振幅并沿实际交换曲线求解。$z_0$ 的半边长 $10^{-3}$ 形状盒内恰有一个使平面基达到全复基最小值的形状 $z_\varepsilon^\rho$。它与秩一形状 $z_\varepsilon^0$ 的距离满足 $\|z_\varepsilon^\rho-z_\varepsilon^0\|_\infty<3\varepsilon^2$。对上述二次比例，令 $a=\rho_d$，则

$$
\|z_\varepsilon^\rho-z_\varepsilon^0-a\varepsilon^5w_3\|_\infty<2.1\times10^7\varepsilon^6.
$$

因此二次比例下两形状相距不到 $0.73\varepsilon^5$，抬升后的形状相对原四次近似的余项小于 $37\varepsilon^5$。两支成本的共同漂移在换支时相消，使固定形状的换支参数改变量从四阶起。两条平面横向条件对换支参数的导数从三阶起，故这项参数移动只从七阶起进入横向残差。以极限形状的逆雅可比预处理两条横向条件，给出形状盒上的收缩。 [平面消元、余项界与原矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/2758#issuecomment-7246636370)

这个近正交的参数族能否容纳同一尺度的夸克质量与混合？将两部门的最重质量平方各归一为一，秩一轻块的非零特征值等于其迹。沿原零模抬升仍保留次重谱 $\varepsilon(p+p_2)$ 与 $\varepsilon(t+r)$，以及两条重线。由 $pp_2=q$ 和重线平面的凯莱旋转，消去共同尺度得到

$$
R=\frac{m_c^2/m_t^2}{m_s^2/m_b^2}=\frac{\sqrt{4q+(p-p_2)^2}}{t+r},
\qquad h=|V_{tb}|=\sin\!\bigl(\varepsilon\sqrt{1-tr}\bigr).
$$

在上述有限尺度盒内，原调参式给出 $\bigl|4q+(p-p_2)^2-4\bigr|<17\varepsilon$，故 $1.03626<R<1.04713$，且 $0<h<6.89\times10^{-9}$。固定 $h$ 还可用 $\varepsilon=\arcsin(h)/\sqrt{1-tr}$ 求出整个输入盒的精确 $R$ 区间。作为比较，取下文 $1\,\mathrm{TeV}$ 表 2 的边际区间组成输入盒。同尺度汤川比给出 $0.0329<R<0.0387$，标准 CKM 参数化给出 $0.99906<h<0.99910$。两个读数各自已排除该正交端点族，包括其中的同成本形状。（手工推导。）[联合可达域与原矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/2967#issuecomment-7246765595) · [参考输入表 2](https://arxiv.org/pdf/2510.01312v2#page=14)

若固定夹角与两套质量基，只让次重质量平方趋于零，最小破缺又以什么速度趋近锐界 $F$？记 $D_*$ 为这对矩阵在全部轮换本征基上的最小破缺。令两套归一次重质量平方分别为 $a\varepsilon,b\varepsilon$，其中 $a,b>0$，并固定 $0<\theta<\pi/2$。记 $\lambda_u=|V_{ub}|^2/\sin^2\theta$、$\lambda_d=|V_{td}|^2/\sin^2\theta$，它们分别是上、下型最轻质量线在顶底平面内的投影长度平方。手工推导给出

$$
D_*-F=\frac{\sqrt{3/2}\sin d}{2}(a\lambda_u+b\lambda_d)\varepsilon+O(\varepsilon^2).
$$

对固定的质量基和角度，首阶只读取最轻质量线在平面内的分量。在顶底平面内重做最优分角时，各部门的有效谱隙为 $1-a\varepsilon(1-\lambda_u)$、$1-b\varepsilon(1-\lambda_d)$，平面与法线间的矩阵元只在平方破缺的二次项中出现。任意使破缺达到最小的轮换基，在秩一极限都以顶底平面为一个坐标平面。控制偏离该平面的代价后，得到相同的首阶下界。因此在 $|V_{ud}|<1$ 时，差距的一次项系数严格为正。[首阶下界与矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/1902#issuecomment-7238657944)

固定夹角满足 $0<\theta<\pi/4$ 时，还可以算出让轮换基离开平面后节省的二阶代价。先把两部门的最重质量平方各归一为一，将原谱写成 $(\varepsilon\ell_i,\varepsilon m_i,1)$，其中 $i=u,d$，$0\le\ell_i<m_i$，且 $\varepsilon m_i<1$。减去最轻质量平方并除以谱直径后，矩阵为 $P_i+\delta_i M_i$，其中 $P_i,M_i$ 是重、次重质量投影，$\delta_i=\varepsilon(m_i-\ell_i)/(1-\varepsilon\ell_i)$。在顶底平面内取标架，使重向量为 $(c,\sigma_i s,0)$，其中 $c=\cos(\theta/2)$、$s=\sin(\theta/2)$、$\sigma_u=1$、$\sigma_d=-1$。记平面内与重向量垂直的单位向量为 $q_i=(-\sigma_i s,c,0)$，公共单位法线为 $n$，并取 $r_i=(m_i-\ell_i)\langle q_i,M_i n\rangle$。若 $D_{\mathrm{plane}}$ 为保留法线时的最小破缺，则手工推导给出

$$
D_{\mathrm{plane}}^2-D_*^2
=\frac{3}{2}\varepsilon^2\left(s^2|r_d-r_u|^2+c^2|r_d+r_u|^2\right)
+O(\varepsilon^3).
$$

按《OMEGA 数学》§5.1 与 §7.1 的凯莱坐标和二阶射流，在折半基附近先调平面分角，让两部门的平方成本相等。法线的两个复偏转方向分别具有 $c^4$ 与 $s^4$ 的二次成本系数（平方破缺除以 $6$）。完成平方后便读出上式的收益，二阶系数恰在两部门的平面—法线耦合均为零时消失。余项在固定内点闭角窗及有界谱斜率下对充分小的 $\varepsilon$ 一致。 记 $K$ 为破缺差 $D_{\mathrm{plane}}-D_*$ 的二阶系数。在表 2 的 $1\,\mathrm{TeV}$ 边际直积盒内，对每组输入固定完整 CKM，同时缩放两部门的两项轻谱。先提出补平面格拉姆收益中的 $\varepsilon^2$，再夹定重平衡与共同轴移动的代价。由手工推导和有理区间复算，整个 $0.9\le\varepsilon\le1$ 尺度段上，$(D_{\mathrm{plane}}-D_*)/\varepsilon^2-K$ 严格介于 $1.07\times10^{-8}$ 和 $6.71\times10^{-8}$ 之间。二阶项在这一整段都低估解除平面约束的收益。[推导与有理区间证书](https://github.com/the-omega-institute/trureturing-books/issues/3022#issuecomment-7247515397)

在表 2 的 $1\,\mathrm{TeV}$ 边际直积盒内，二阶近似在 $\varepsilon=1$ 时始终低估解除平面约束的收益（手工推导与有理区间复算）。记 $K$ 为上式换算到破缺差 $D_{\mathrm{plane}}-D_*$ 的二阶系数。对六个汤川耦合与四个 CKM 参数的印刷边际区间逐点构造完整 CKM，得到 $1.30\times10^{-8}<D_{\mathrm{plane}}-D_*-K<6.61\times10^{-8}$。表中中心值的原矩阵证书将余项夹在 $3.690385\times10^{-8}$ 与 $3.690390\times10^{-8}$ 之间。[同尺度输入表 2](https://arxiv.org/pdf/2510.01312v2#page=14) · [二阶系数推导](https://github.com/the-omega-institute/trureturing-books/issues/2981#issuecomment-7246908751) · [中心值证书](https://github.com/the-omega-institute/trureturing-books/issues/3022#issuecomment-7247212092)这个比较从每组输入的平面等成本轴出发。用使加权平面成本驻定的权重构造补平面的布洛赫二次型。其非零谱与两列加权布洛赫向量的格拉姆矩阵相同，顶本征值和原法线方向的读数之差给出加权收益。按《OMEGA 数学》§12.3 的舒尔消元夹定该收益，再计入两部门重新等成本所需的分角与共同轴可移动的余量，即得整盒双侧界。[推导与有理区间证书](https://github.com/the-omega-institute/trureturing-books/issues/3022#issuecomment-7247349101)二阶项对趋零轻谱的误差也有确定的方向。令 $K$ 为 $D_{\mathrm{plane}}-D_*$ 的二阶系数。在同一 $1\,\mathrm{TeV}$ 边际直积盒内，沿固定 CKM 的谱路径，三阶展开 $D_{\mathrm{plane}}-D_*=K\varepsilon^2+C_3\varepsilon^3+O(\varepsilon^4)$ 中的 $C_3$ 严格介于 $2.72\times10^{-8}$ 与 $8.39\times10^{-8}$ 之间。用《OMEGA 数学》§8.1 的射流卷积，取两条首阶取优路径上的三阶成本，再用两部门等成本条件校正平面分角。切向的二阶偏转因首阶驻定而从三阶成本中消去。手工推导和有理区间复算由此说明，二阶项在全盒上对充分小的正 $\varepsilon$ 一致低估解除平面约束的收益。[推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/3022#issuecomment-7247629516)

在同尺度 $1\,\mathrm{TeV}$ 的表 2 边际输入盒内，严格的横向下降延续至 $\varepsilon=1$。要估计下降多少，可先固定共同近轴的复凯莱坐标 $z$，再对补平面取两部门的加权最小。权重固定为 $w,1-w$ 时，这个成本 $g_w(z)$ 由两部门的重轴方差和补平面格拉姆矩阵的较小本征值给出。所有全局取优基的共同近轴都落在折半轴附近的同一个凯莱球内，其中 $g_w$ 的 Hessian 下界为 $1.8I$。按《OMEGA 数学》§12.3 的正主元配方消去从试探轴 $z_0$ 到取优轴的位移，得到全复破缺的下界

$$
\frac{D_*^2}{6}\ge g_w(z_0)-\frac{\|\nabla g_w(z_0)\|^2}{3.6}.
$$

将试探基代回两部门的原矩阵，可独立取得上界。对保留法线的基，则在二维平面内用加权成本给下界、用实旋转给上界。在表 2 的中心输入与 $\varepsilon=1$ 处，有理区间夹定 $D_{\mathrm{plane}}-D_*$ 约为 $1.124926\times10^{-7}$，二阶近似约为 $7.558872\times10^{-8}$。实际收益超出二阶近似的量介于 $3.690385\times10^{-8}$ 与 $3.690390\times10^{-8}$ 之间。这个双侧界使用中心输入。[二阶推导与整盒横向下降](https://github.com/the-omega-institute/trureturing-books/issues/2981#issuecomment-7246908751) · [同尺度输入表 2](https://arxiv.org/pdf/2510.01312v2#page=14) · [有限尺度区间证书](https://github.com/the-omega-institute/trureturing-books/issues/3022#issuecomment-7247212092)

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

跨越分角截断点的一致过渡见[附录 E](appendix-e.md)。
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

在第 $11661$、$11934$、$22027$ 个正零点，沿用每腿至多两次邻边输运的二十七项字典。三处共用一组复系数，轻希格斯方向分别归一化。记 $T$ 为三处、三部门共九个完整 $19\times19$ 汤川顶角的最大谱范数。为在改变 $|V_{ub}|$ 时仍能固定 PDG 相位，记 $x=|V_{us}|^2$、$y=|V_{cb}|^2$、$c=|V_{ub}|^2$、$Q=V_{us}V_{cb}\overline{V_{ub}V_{cs}}$。把 $V_{cs}=c_{12}c_{23}-s_{12}s_{23}s_{13}e^{i\delta}$ 代入 $Q$，实常数项在下式中抵消

$$
(1-c)Q+xyc=s_{12}c_{12}s_{23}c_{23}s_{13}c_{13}^4e^{i\delta},
$$

其中 $s_{ij},c_{ij}$ 是混合角的正弦、余弦。各角在 $(0,\pi/2)$ 内时，右侧振幅为正，辐角即为所求相位。

区间证书给出三组解，每组都在三处精确匹配九个带电费米子质量、$|V_{us}|=\sin(0.22704)\cos(0.00377)$、$|V_{cb}|=\sin(0.04275)\cos(0.00377)$ 和 $\delta=1.139$。其中一组满足 $12.5662<T<12.56625<4\pi$，在第 $11934$ 个零点又有 $|V_{ub}|=\sin(0.00377)$，因此完整匹配参考 CKM。同组在第 $11661$ 个零点精确给出 $0.01387$，偏差为 $0.01387-\sin(0.00377)<0.010100009$，而第 $22027$ 个零点的第三个模约为 $0.97411845$。另两组分别在第 $11661$ 与 $11934$、第 $11934$ 与 $22027$ 个零点完整匹配，对应的 $T$ 分别落在 $(14.4332,14.4333)$ 与 $(14.8321,14.8322)$。这两对能否各自在 $4\pi$ 以下完整匹配，以及三处能否在同一门槛内同时完整匹配，仍待确定。匹配希格斯有效势仍需计算同一组顶角带来的重阈值修正。 [CKM 拟合与完整顶角范数的区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3444#issuecomment-7253034823)

同时，按站点稀疏度逐级扫描 #11431 揭露出清晰的最小支撑阶梯：要凑出 $1\,\mathrm{TeV}$ 的 $m_t / m_b$ 至少要用 **$8$ 个站点**（全壳恰有六组，全部强迫 $m_c / m_t > 0.559$；$9$ 站仍 $> 0.208$，$10$ 站仍 $> 0.01$，另有 $12$ 站精确匹配顶、底、粲）；任取 **$14$ 个站点**即可同时拟定顶底与粲顶、奇底双层级（任取 $18$ 站可拟定两张完整矩阵）；但若要求剖面真正满足任意可微密度势的驻态场方程，至少必须点亮 **$16$ 个非零站点**，否则空站上必然留下严格正残差。

为何不同超荷的轻子空间在站点局域顶角下天然互相错位？在[第九章](ch09-proton-stability-and-baryon-triality.md)与[第十三章](ch13-winding-ladder-and-joint-vacuum.md)的联合零点见证 #2,306,888,100,085 上，把荷 $1$ 的三轻模分别与荷 $2$、荷 $-4$ 的三轻模直接配对比较，给出最直观的几何解释（[`ch39-joint-zero-light-subspaces.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-joint-zero-light-subspaces.py)）：即使给十九个站点各自任选一个对角相位来对齐，均匀输入的荷 $1$ 轻态落入另一荷**重空间**的概率仍分别超过 **$38.321\%$** 与 **$37.290\%$**；即使进一步允许任意重排十九个站点，两者仍分别超过 **$31.060\%$** 与 **$31.097\%$**！不同超荷的轻子空间在站点基中天生大幅错开，这正是单希格斯与朴素站点局域汤川必然受挫的几何根源。

允许希格斯剖面遍及十九站，顶底层级仍对耦合强度有要求。在三射线手征轻空间的树级模型中，取任意满足 $\sum_s|h_s|^2=1$ 的复剖面，同站乘法对上型用 $\bar h$、对下型用 $h$，两者共用站点无关的系数 $y_0$。在第 $11429$ 至 $11433$ 及第 $2346312$ 个正零点各自半宽 $0.005$ 的窗内，若同一高度同时命中 $1\,\mathrm{TeV}$ 顶、底汤川耦合的边际误差盒，必有 $|y_0|>15.5594$。在第 $11432$ 窗更有 $|y_0|>60.4017$。这一条件也约束整座夸克塔。取实希格斯振幅 $v$，约定 $v^2=H^\dagger H$。每个色、每个部门的四次质量迹中，$v^4$ 的系数为 $|y_0|^4\sum_s|h_s|^4\ge |y_0|^4/19$。合计上下型和三个色，每个狄拉克奇异值计一次，整塔系数减去仅保留三轻代的系数大于 $18503$。从树级迹转到一圈有效势，需要给定重谱与积分测度。 [任意归一剖面的公共耦合下界](https://github.com/the-omega-institute/trureturing-experiments/blob/76aeb10ed3db607f1180df6f47399f20cf2ff3c8/experiments/ch39-omega-research/replay/%E4%BB%BB%E6%84%8F%E5%B8%8C%E6%A0%BC%E6%96%AF%E5%89%96%E9%9D%A2%E7%9A%84%E4%B8%89%E5%B0%84%E7%BA%BF%E9%A1%B6%E5%BA%95%E5%B1%82%E7%BA%A7%E9%9C%80%E8%A6%81%E5%A4%A7%E7%9A%84%E5%85%AC%E5%85%B1%E8%80%A6%E5%90%88.md) · [整塔与三轻代的四次质量迹差](https://github.com/the-omega-institute/trureturing-experiments/blob/9187f0a5a969a000c7fc954e7efd3159f65a1a3f/experiments/ch39-omega-research/replay/%E8%BD%BB%E5%A4%B8%E5%85%8B%E5%B1%82%E7%BA%A7%E5%AF%B9%E6%95%B4%E5%BA%A7%E5%A1%94%E5%B8%8C%E6%A0%BC%E6%96%AF%E4%BA%8C%E6%AC%A1%E5%92%8C%E5%9B%9B%E6%AC%A1%E8%B4%A8%E9%87%8F%E8%BF%B9%E7%9A%84%E4%B8%8B%E7%95%8C.md)

在第 $11431$ 枚正零点，用三射线强耦合校准固定左右手重谱与质量标尺。保留上述共用希格斯剖面及顶、底轻模输入，每个部门的十六维伴侣空间仍可有任意复汤川顶角。用四维欧氏径向测度在 $10^{13}$ 至 $10^{17}\,\mathrm{GeV}$ 的完整动量窗积分，十八个重标量双重态取正则动能，质量平方 $Q(v)=B+vS+v^2K$ 在所有实背景上半正定，且 $\|K\|_{\mathrm{op}}\le1$。弱矢量取 $1\,\mathrm{TeV}$ 输入 $(g_2,g_1)=(0.63811,0.467453)$，$W,Z$ 净重数分别为 $6,3$。合计三色整塔、扣去三轻代并加入这些玻色贡献后，该有限窗一圈有效势的希格斯四次系数余量严格大于 $2371.51$。物理希格斯自耦合的匹配仍需独立的四次反项、窗外贡献与高圈修正。 [实际左右重谱与完整能窗的一圈积分](https://github.com/the-omega-institute/trureturing-experiments/blob/e1307f0dffd417019c047bb7820e85618d899c34/experiments/ch39-omega-research/replay/%E5%AE%9E%E9%99%85%E5%B7%A6%E5%8F%B3%E9%87%8D%E8%B0%B1%E7%9A%84%E5%88%86%E7%A6%BB%E4%BD%BF%E4%BB%BB%E6%84%8F%E9%95%9C%E5%83%8F%E5%A4%B8%E5%85%8B%E9%A1%B6%E8%A7%92%E5%9C%A8%E5%AE%8C%E6%95%B4%E7%BB%9F%E4%B8%80%E8%83%BD%E7%AA%97%E4%BB%8D%E6%9C%89%E6%AD%A3%E4%BD%99%E9%87%8F.md)

这一校准下，夸克对的产生直接检验一圈近似。取正则归一的中性希格斯扰动 $h$，约定 $H^\dagger H=h^2/2$。在整个类时能窗 $p_0\le\sqrt{s}\le2p_0$（$p_0=5\times10^{16}\,\mathrm{GeV}$）内，三色上下型整塔对希格斯自能的一圈吸收部满足 $|\operatorname{Im}\Pi_{h,q}(s)|/s>109.92$，对任意伴侣顶角均成立。实的局域质量与波函数反项无法抵消这一吸收部。仅这段谱对欧氏二差的贡献，其绝对值除以 $p_0^2$ 后就大于 $6.208$，其中二差取在动量平方 $p_0^2,2p_0^2,3p_0^2$。夸克一圈修正已超过裸动能项，因而上述四次系数在这套固定顶角下只能作为形式上的一圈结果，直接据此预测物理希格斯自耦合缺乏微扰控制。 [希格斯自能的夸克对割与色散二差](https://github.com/the-omega-institute/trureturing-experiments/blob/52d48cb5c270caee63a66437e35f17e68af4e1b9/experiments/ch39-omega-research/replay/%E9%A1%B6%E5%BA%95%E8%BD%BB%E7%9B%92%E5%8C%B9%E9%85%8D%E4%BD%BF%E5%90%8C%E4%B8%80%E9%AB%98%E8%83%BD%E7%AA%97%E7%9A%84%E5%B8%8C%E6%A0%BC%E6%96%AF%E5%A4%B8%E5%85%8B%E5%89%B2%E8%B6%85%E8%BF%87%E8%A3%B8%E5%8A%A8%E8%83%BD.md)

这一限制取决于味顶角。若上下型各自在三个边界站及其有向边上取九个独立复系数，镜像顶角取零，则在第 $11431$ 枚正零点可拟合全部六个 $1\,\mathrm{TeV}$ 夸克汤川耦合和任意指定的 CKM 混合，同时对所有类时 $s>0$ 有 $|\operatorname{Im}\Pi_{h,q}(s)|/s<0.2341$。若希格斯剖面与边界系数保持固定，则无论怎样选取这些系数，都无法在第 $11431$、$11432$ 枚正零点各自半宽 $0.005$ 的闭窗中各取一个高度，使三个上型汤川输入盒在两处均获匹配。 [三边界站的单高度拟合与跨窗约束](https://github.com/the-omega-institute/trureturing-experiments/blob/586865a322b1dad23d6b922e1b5afc9dea184268/experiments/ch39-omega-research/replay/%E4%B8%89%E8%BE%B9%E7%95%8C%E7%AB%99%E8%83%BD%E4%BD%8E%E4%BB%A3%E4%BB%B7%E6%8F%92%E5%80%BC%E5%85%AD%E5%91%B3%E4%BD%86%E4%B8%8A%E5%9E%8B%E8%B4%A8%E9%87%8F%E4%B9%98%E7%A7%AF%E5%9C%A8%E9%82%BB%E7%AA%97%E5%A4%B1%E9%85%8D.md)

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
设 $m$ 为有限可判定指标集、$n$ 为有限指标集，设复矩阵 $A, B \in M_{m \times n}(\mathbb{C})$ 具有完全相同的厄米格拉姆矩阵，即 $B^* B = A^* A$。则存在幺正矩阵 $U \in \mathrm{U}(m, \mathbb{C})$，使得 $B = U A$。
:::

::: {.proof}
条件 $B^* B = A^* A$ 表明线性映射 $A x \mapsto B x$ 在像空间 $\operatorname{ran}(A) \subseteq \mathbb{C}^m$ 上良定义且精确保内积（因为 $\|B x\|^2 = \langle x, B^* B x\rangle = \langle x, A^* A x\rangle = \|A x\|^2$，特别地 $\ker(A) = \ker(B)$）。因此它在 $\operatorname{ran}(A)$ 与 $\operatorname{ran}(B)$ 之间诱发等距同构，两者具有相同复维数，其正交补 $\operatorname{ran}(A)^\perp$ 与 $\operatorname{ran}(B)^\perp$ 亦具有相同复维数。在两正交补上各自选取标准正交基并将其一一对应，即得 $\mathbb{C}^m$ 上保内积的全体线性扩张 $U \in \mathrm{U}(m, \mathbb{C})$，满足对一切 $x$ 皆有 $U(A x) = B x$，亦即 $B = U A$。完整证明由 Lean 内核检查。
:::

[@thm-ou-ch08-cayley-orthogonal] 与 [@thm-ou-ch08-gram-unitary] 把“酉折叠”的边界刻画得纤毫毕现（[`ch39-unitary-fold-dilation.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-unitary-fold-dilation.py)、[`ch39-finite-rational-fold-accuracy.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-finite-rational-fold-accuracy.py)）：

- **跨零希格斯的严格酉折叠维数底线**：仅在电弱破缺点处做九十度酉折叠以压缩出三代带电质量，两侧已各至少需要 **$42$ 维**（配齐左手弱双重态则需 **$48$ 维**）。一旦要求严格酉折叠从破缺点平滑延拓到**零希格斯背景**（$H = 0$），每侧最小维数立刻抬升至 **$45$ 维**，且取等必须由对侧辅助空间容纳物理规范表示；同时，有限次数有理酉矩阵的物理子块会受到可在有限有理点直接检出的次数障碍，且若顶质量饱和折叠上限，光滑径向顶角必然归零。
- **四步有理牛顿折叠的高精度救赎**：放弃一步线性硬折，改在奇异值至多为 $4/5$ 的收缩窗内执行**四步有理牛顿迭代**，可在整个收缩窗内严格保持折叠酉性，同时把线性质量逼近误差压至 **$4^{-16}$** 以内、把任意方向的 Frobenius 导数误差压在扰动范数的 $2.03 \times 10^{-8}$ 倍以下，并在 #22027 与 #28325 两枚实零点上精确保留全部四项夸克混合读数！但代价同样可被对撞机直接证伪：若把严格有理凯莱折叠的质量斜率分支与[第六章](ch06-higgs-portals-and-electroweak-scale.md)的最少顶色六维标量伙伴联立，在全部 $26$ 种分配及五个轻夸克的任意斜率符号下，最低阶胶子融合相对顶夸克伴随产生（$gg \to H$ 比 $t\bar{t}H$）的归一率比严格大于标准模型值的 **$2.91467$ 倍**。

## 8.4 正向夸克混合重构、最小定向耦合与跨零点刚性 {#sec-ch08-ckm-reconstructions}

清楚界定输入，才能判断壳层弧相位与边界端口重构了什么。即使知道共同左手代空间上所有实线性组合 $xA+yB$ 的谱，并另外给定带符号的 $J$，三代混合仍可能有两个解（手工推导）。取 $A=H_u$、$B=H_d$，两套质量平方谱都非简并，并按递增排序。在 $A$ 的本征基中，组合谱确定 $B$ 的对角元，并固定三个非对角模平方 $q=(|B_{23}|^2,|B_{31}|^2,|B_{12}|^2)$ 的两道独立线性约束。记 $z=B_{12}B_{23}B_{31}$。沿这条直线，$\operatorname{Re}z$ 由 $\det B$ 给出，$\operatorname{Im}z$ 由 $J$ 和下型谱隙给出。只需再指定任意一个 CKM 模平方，便能定出在线上的位置，因为下型谱投影是 $B$ 的二次多项式，其第 $i$ 个对角元随 $q_i$ 严格线性变化。 设 $P_i$ 为 $A$ 的本征线投影。取共同复厄米空间上的加权边配对，闭环量就是 $z=\operatorname{tr}(P_1BP_2BP_3B)$。 [投影闭环与双解的推导](https://github.com/the-omega-institute/trureturing-books/issues/1849#issuecomment-7250709936)

例如取

$$
A=\operatorname{diag}(1,2,3),\qquad
B_t=2I+\begin{pmatrix}
0&\sqrt t&-i\sqrt{1-2t}\\
\sqrt t&0&\sqrt t\\
i\sqrt{1-2t}&\sqrt t&0
\end{pmatrix}.
$$

对 $0\le t\le 1/2$，两套质量平方谱均为 $(1,2,3)$，组合 $xA+yB_t$ 的三个本征值恒为 $2(x+y)$ 及 $2(x+y)\pm\sqrt{x^2+y^2}$。直接计算得 $J=t\sqrt{1-2t}/2$ 与 $|V_{tb}|^2=(1-t)/2$。于是 $t=3/14$ 和 $t=3/7$ 给出同一个正 $J=3/(14\sqrt{7})$，而 $|V_{tb}|^2$ 分别为 $11/28$ 和 $2/7$。这是对重构输入的信息量检验。壳层模型仍须解释由什么作用选定这些输入。下面四组构造逐一给出校准所用的味系数或边界数据，并检验其跨零点刚性。

### 8.4.1 六面电弱单态、二十八圈镜像三角与跨七零点有理响应

1. **六面电弱单态味标量与跨零点移用**：用含双钟的最短第三边六个三角形的平均和乐实部作为真空参数，引入一支电弱单态味标量并配以六次实势，即可通过 $\mathbb{Z}_3$ 破缺产生相互隔离的共轭 CP 破坏真空（[`ch39-chiral-neutral-flavor-phase.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-chiral-neutral-flavor-phase.py)）。在 **#11661** 的指定基底上用实系数标定夸克矩阵后，**完全冻结这些系数**直接移用到其他三窗零点，留出读数依次给出：
   - **#11934**：$|V_{ub}| \approx 0.001943$；
   - **#12207**：$|V_{ub}| \approx 0.004011$；
   - **#28325**：$|V_{ub}| \approx 0.003669$（且该零点同步给出两圈 $\alpha_s \approx 0.11838$ 与四层曲率比 $0.999411$）；
   - **#8359**：$|V_{ub}| \approx 0.002873$（比参考低 $23.026\%$）。

   六个三角对两只钟的相对相位有多敏感？下述容差界来自手工推导。记单位荷钟相位之比为 $Q=z_{724}/z_{804}$，以第 $11661$ 个正零点的比值 $Q_*$ 为参考。每个三角都含一条正向钟边和一条反向钟边，所以它的和乐等于固定单位相位乘 $Q$ 或 $Q^{-1}$。两钟同步旋转时六个和乐逐一保持。在同转线段中点附近，取两钟各自的角偏移 $x,y\in[-w,w]$，其中 $w=10^{-8}$ 弧度。六个和乐各自到参考值的弦长都等于 $2|\sin((x-y)/2)|$。给定固定弦长容差 $0\le\eta\le2$，令 $s=\min\{2w,2\arcsin(\eta/2)\}$。从方形剪去两个直角边长为 $2w-s$ 的三角形，可得满足容差的面积 $4ws-s^2$。按第七章的双钟等分布，全部正零点中落入该方形且满足容差的比例，按重数计，趋于 $(4ws-s^2)/(4\pi^2)$。因此，精确同转的线段密度为零，而弦长容差 $2\sin(w/2)$ 已覆盖方形的四分之三。把和乐容差换算为 CKM 数值误差，还需要控制所选汤川映射的变化。[第七章 §7.1](ch07-chiral-three-generations.md#sec-ch07-spectral-gap) · [方形位置、推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/2902#issuecomment-7247551937)

   取六面和乐实部的平均后，还能区分哪些钟比？写 $Q=z_{724}/z_{804}=e^{i\phi}$。从有向边的整数坐标直接相乘，把逆向钟比的项取共轭，六个实部便都具有 $\Re(KQ)$ 的形式。三个面的常数 $K$ 是 $13872+23i\sqrt{867}$ 的单位相位，其余三个取其共轭。平均值遂为 $A\cos\phi$，其中 $A=\sqrt{221952/222481}$。取模型的正分支 $S(Q)=\exp(i\arccos(A\cos\phi)/3)$ 时，$Q$ 和 $\overline Q$ 给出相同单态，这正是全部简并。手工推导还给出全圆上的最优误差界。给定钟比弦长容差 $0\le\eta\le2$，单态弦长的最大值为 $2\sin(\arcsin(A\eta/2)/3)$。将输入角折到 $[0,\pi]$ 后，单态相角的导数在 $\pi/2$ 两侧对称递减，因此以 $\pi/2$ 为中点的弧达到此界。[整数相位、极值推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/2902#issuecomment-7247710637)

   为何坚持用电弱单态而非第二个电弱希格斯双重态提供额外轮换特征标？因为在 $125.25\,\mathrm{GeV}$ 实增一个复弱双重态（即便其新汤川为零、仅计规范负载），就会把 #11661、#11934、#12207 三枚候选的两圈反推强耦合 $\alpha_s(M_Z)$ 统统顶高到 **$0.1251$ 以上**，直接击穿第一问的规范交汇窗口！
2. **二十八圈镜像三角对照四十二圈基线**：若允许任意实正交味旋转，仅借不同零点之间的夸克三角闭路提供复 CP 相位，则原五枚候选的基线三角恰需 **$42$ 圈**才能重建参考 CKM（$41$ 圈的四元乘积相角至多 $1.115814$ 弧度，不及参考值 $1.139034$ 弧度）。换用**镜像候选三角 $(28325, 48067, 58214)$**，最少圈数锐降至恰为 **$28$ 圈**；更可贵的是，#48067 与 #58214 同样满足分界 $9$ 的五荷三模、两圈强耦合窗（分别约 $0.11844$、$0.11833$）与千分之二曲率窗，固定味校准下的 $|V_{ub}|$ 分别约 $0.00205$ 与 $0.00460$。
3. **两边界站点五次脉冲与跨七零点的有限有理响应 $(I + T^{16})^{-1}$**：利用荷一轻谱投影选通味平面并施以凯莱旋转（呼应 [@thm-ou-ch08-cayley-orthogonal]），任何单个固定站点的实强度脉冲序列永远只给 $J = 0$。但一旦取**两条边界射线的端点**，在 #28325 上仅用**五次校准脉冲**即可精确重建完整参考 CKM，同一组强度直接移至 #48067 与 #58214 分别给出 $|V_{ub}| \approx 0.003799$ 与 $0.003746$（跨七枚已核对零点，即使首尾任选站点并放宽目标角窗，首尾脉冲强度之比仍必超 $1.0548$）。进一步把离散脉冲提升为纯由原壳边与三个边界站点写出的**有限有理壳响应**：令 $T = \frac{3}{4} L_n (L_n - cI)$ 并取响应算子

   $$
   R_n := \bigl(I + T^{16}\bigr)^{-1},
   $$

   固定在 #28325 上校准的一组有理强度，便能在**全部七枚三窗零点**上把理想夸克混合门的轻块逼近到 **$10^{-11}$** 以内，同时将三轻态等权输入漏入重空间的概率死死压在 **$1.70 \times 10^{-30}$** 以下！
4. **固定厄米壳作用的最小定向耦合下界 $0.03010$**：若试图用一个固定的、保持径向向量不动的厄米作用直接生成味方向，将其反对称定向项写作 $\lambda\, i[\Pi_1, \Pi_2]$（其中 $\Pi_1, \Pi_2$ 为两条原钟边单位法向的投影），则书中整个 CKM 参数盒——在允许任意实对称部分、任意上下质量基重定相位与任意对数分支下——全部强迫 $|\lambda| \;>\; 0.03010$。精确取中心 CKM 时的可达最小值落在 $(0.03898381516, 0.03898381517)$。这彻底排除了任何纯实对称的固定壳作用，证明时间反演／定向破缺的虚部对易子必不可少。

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

关于轻子–中微子见证、协变泛函演算障碍、多特征标希格斯谱门控以及动力学 $\mathbb{Z}_3$ 破缺球壳四次势的补充边界核验（第 8.4.3–8.4.6 节），收录于[味谱边界、协变选型与谱门控](ch08-flavor-boundaries-and-gates.md)。
