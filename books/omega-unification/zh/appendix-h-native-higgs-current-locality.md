# 五步 Weyl 行列式线上希格斯截面的指数局域测度流 {#sec-ou-apph-native-higgs-current-locality}

在[附录 H.3.2](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-weyl)的四自旋核中，第五步沿前四步的逆路闭合。用一个处处非零的弱希格斯双重态确定相对体积后，所得测度流是否局域？答案是肯定的。在希格斯对齐路径有统一正谱隙、各边输运后的单位列与反足点保持固定距离时，单边和单点流系数一致有界，它们对另一条边或另一点的全部一阶响应随距离指数衰减。常数适用于各边长至少为五的所有四维周期长方盒和全部共用实自旋边界符号。

关键在于确定截面本身的联络。平行希格斯端点的四元数体积给出零联络形式。沿路径积分曲率后，还要计入回到原标架时的导数。第 7 节用已报道的周期磁场数据说明，即使路径为常值，这一项也能给出非零的共同相位响应。我们将这两项都写成含局域扰动的迹，利用周期距离的指数权分别估计迹中往返两个支集的传播。

## 1. 场、路径与定理 {#sec-ou-apph-native-higgs-current-result}

记 $X=\prod_{\mu=1}^4\mathbb Z/\ell_\mu\mathbb Z$，$\ell_\mu\ge5$。取 $G=G_6=S(U(3)\times U(2))$，$D=V\oplus W=\mathbb C^3\oplus\mathbb C^2$。每条正坐标边 $e=(x,y)$，$y=x+\hat\mu$，配有从 $y$ 到 $x$ 的输运 $U_{xy}=(A_{xy},B_{xy})\in G$，反向取逆。每点给定周期列 $\phi_x=r_x n_x\in W$，$r_x>0$，$\|n_x\|=1$。对 $k\in G^X$ 有

$$
\begin{aligned}
 U_{xy}&\mapsto k_x U_{xy} k_y^{-1},\\
 \phi_x&\mapsto W(k_x)\phi_x,\\
 \delta&=\max_{xy}\|n_x-B_{xy}n_y\|.
\end{aligned}
$$

酉性保证 $\delta$ 规范不变。由平行四边形恒等式，输运后的列到接收点反足列的最小距离为 $\sqrt{4-\delta^2}$。这里比较的是带相位的列，包括跨越周期边界的边。费米子的边界符号不进入此比较。

对 $R=D^*,\Lambda^2D$ 取 $\mathbb C^4\otimes\ell^2(X,R)$，以格点计数。两种表示共用任意 $\eta_\mu=\pm1$。在第二因子上定义

$$
\begin{aligned}
 (T_\mu f)(x)&=\eta_\mu^{\mathbf1_{x_\mu=\ell_\mu-1}} R(U_{xy})f(y),\\
 T_5&=(T_1T_2T_3T_4)^\dagger .
\end{aligned}
$$

各坐标取代表元 $0,\ldots,\ell_\mu-1$。各步均为酉算子，第五步带有有序乘积诱导的全部符号。令 $X_1,X_2,X_3$ 为按 $x,y,z$ 排列的泡利矩阵。采用共同质量 $m=139/40$，即

$$
\begin{aligned}
 (\gamma_1,\gamma_2,\gamma_3,\gamma_4)
  &=(X_1\otimes I,X_2\otimes I,X_3\otimes X_1,X_3\otimes X_2),\\
 \chi&=\gamma_1\gamma_2\gamma_3\gamma_4,\\
 v_\mu&=\gamma_\mu-\frac{1-1/\sqrt5}{4}\sum_{\nu=1}^4\gamma_\nu
 \quad(\mu\le4),\\
 v_5&=-\sum_{\mu=1}^4 v_\mu,\\
 H_R^W&=\frac{61}{40}\chi\otimes I+
 \sum_{\mu=1}^5\left(\frac{\chi(v_\mu-I)}2\otimes T_\mu+\mathrm{h.c.}\right).
\end{aligned}
\tag{1}
$$

用 $H(U)$ 表示两核的直和，$\rho$ 表示相应的格点规范作用。相邻端点矩阵在每条路径上消去，故 $H(kU)=\rho(k)H(U)\rho(k)^\dagger$。记 $\Delta(U)=\min_{\|u\|=1}\|H(U)u\|$。在 $\Delta>0$ 上取

$$
\begin{aligned}
 P_R&=(1+\operatorname{sign} H_R^W)/2,\qquad Q_R=(1+\chi)/2,\\
 P&=\bigoplus_R P_R,\qquad Q=\bigoplus_R Q_R,\\
 \mathscr L&=\bigotimes_R
 [\det\operatorname{im} Q_R\otimes(\det\operatorname{im} P_R)^*].
\end{aligned}
\tag{2}
$$

这里 $\chi$ 在自旋以外作用为恒等，行列式指最高外幂，约定 $\det 0=\mathbb C$。直和依次楔合 $D^*,\Lambda^2D$ 两块，再用普通线的张量积。两侧秩可不同。把线及由 $Q\,d,P\,d$ 诱导的相对行列式联络 $\nabla$ 沿忘掉希格斯场的映射拉回。

**所用截面。** 沿用[@thm-ou-apph-native-higgs-weyl-line] [证明第 4、5 节的构造](appendix-h-native-higgs-weyl-line.md#pf-ou-apph-native-higgs-weyl-line)。令 $e_2$ 为第二个弱基矢，置

$$
\begin{aligned}
 S(z)&=\begin{pmatrix}\bar z_2&z_1\\-\bar z_1&z_2\end{pmatrix},\\
 a_x&=(I_3,S(n_x)^{-1}),\qquad F=\rho(a^{-1}),\\
 B'&=S(n_x)^\dagger B_{xy} S(n_y),\\
 z&=B'e_2,\qquad D_{xy}=\operatorname{diag}(\det B',1),\\
 U_t'(xy)&=(A_{xy},\exp(t\log S(z))D_{xy}),\quad 0\le t\le1 .
\end{aligned}
\tag{3}
$$

在 $\delta<2$ 上取主对数。定义 $H_t=H(U_t')$，$\gamma=\min_{0\le t\le1}\Delta(U_t')$。在 $\gamma>0$ 时记其正谱投影为 $P_t$，于是 $P=F P_1 F^\dagger$。取第 3 节指定的配对单位体积 $q_0,p_0$，分别属于 $Q,P_0$ 的行列式。将 $p_0$ 沿 $P_t$ 作 Kato 平行输运得到 $p_1$。截面为

$$
\begin{aligned}
 \sigma&=a^{-1}\cdot(q_0\otimes p_1^\vee),\quad p_1^\vee(p_1)=1,\\
 \nabla\sigma&=i j\,\sigma .
\end{aligned}
\tag{4}
$$

点号表示诱导的线作用，$p_1^\vee$ 是复线性对偶，$j$ 是实测度流。式 (1) 至 (4) 在一般盒上是对原 $5^4$ 定义的数学延拓。

**局域变分。** 单边方向 $\alpha$ 的流为 $U_e\mapsto e^{sX_\alpha}U_e$，$X_\alpha\in\mathfrak g$ 在 $D$ 上的算子范数至多为一。单点方向取 $n_x\mapsto e^{sY_\alpha}n_x$，$Y_\alpha\in\mathfrak{su}(2)$，$\|Y_\alpha\|\le1$。其余变量不动。任意这样的 $Y$ 满足 $Y^\dagger Y=\|Y\|^2 I$，故 $Y\mapsto Yn$ 是两个三维实空间之间的等距同构，覆盖整个单位球面切空间，包括 $in$。记微分为 $D_\alpha$，$j_\alpha=j(D_\alpha)$。$D_\beta j_\alpha$ 保持生成元固定，包含同一变量上切向量本身的变化，不交换求导次序。支集 $S_\alpha$ 为边的两端或单点。$d(\alpha,\beta)$ 是两支集间的最小周期坐标图距离，即各坐标最短循环距离之和取最小值。

::: {.theorem #thm-ou-apph-native-higgs-current-locality title="五步 Weyl 线上希格斯截面的测度流与指数局域性" status="written-proof" proof="pf-ou-apph-native-higgs-current-locality" repository="https://github.com/the-omega-institute/trureturing-books" source="Native Higgs-section current theorem, §1" request="https://github.com/the-omega-institute/trureturing-requests/issues/2317"}

对上述每个盒和每组符号，式 (4) 在开集 $\mathcal D=\{\delta<2,\ \gamma>0\}$ 上给出光滑的全格点规范等变单位截面，两块合并后的正谱子空间维数为偶数。特别地，原定义域

$$
\begin{aligned}
 b(u)&=4u(1+\sqrt{1-u^2/4}),\\
 \mathcal N&=\{\delta<1,\ b(\delta)<\Delta(U)\}
\end{aligned}
\tag{5}
$$

满足 $\gamma\ge\Delta(U)-b(\delta)>0$，包含 $8\delta\le\Delta(U)$ 且 $\Delta(U)>0$ 的情形。式 (3) 在 $\mathcal N$ 上完全保留原路径和相位。在 $\mathcal D$ 上，令 $E=F^\dagger dF$，$E_\alpha=E(D_\alpha)$，则

$$
 i j_\alpha=-\operatorname{Tr}(P_1 E_\alpha)
 -\int_0^1\operatorname{Tr}\bigl(P_t[\dot P_t,D_\alpha P_t]\bigr)\,dt .
\tag{6}
$$

此流满足第 4 节的曲率、任意闭路和逐点规范恒等式。取固定余量

$$
 0\le\delta\le d_*<2,\qquad \gamma\ge g>0 .
\tag{7}
$$

第 5 节给出有限常数 $C_0,C_1$，仅依赖 $d_*,g$ 和式 (1) 的固定数据，使

$$
\begin{aligned}
 |j_\alpha|&\le C_0,\\
 |D_\beta j_\alpha|&\le C_1 e^{-2\mu (d(\alpha,\beta)-8)_+},\\
 \mu&=\tfrac14\log(1+g/20).
\end{aligned}
\tag{8}
$$

这里 $u_+=\max(u,0)$。两个方向可各自任选边或点。在 $\mathcal N$ 上一律可取 $d_*=1$。存在一组共同的正余量，使每种体积与边界符号下都有满维开集满足式 (7)，具体选取见第 2 节。第 6 节还在无需连接两场的条件下估计远处有限改动的影响。

:::

::: {.proof #pf-ou-apph-native-higgs-current-locality}

以下论证见 Auric 与 Lexa《OMEGA 统一》[《五步 Weyl 行列式线上希格斯截面的指数局域测度流》中文原文，§1 及完整证明 §§2–7](https://github.com/the-omega-institute/trureturing-books/blob/6b51b9d9003aeb6e84fd4e8c44a5deb084c101f2/books/omega-unification/zh/appendix-h-native-higgs-current-locality.md)。

**2. 谱隙与非空性**

单位列 $z$ 唯一确定以它为第二列的 $SU(2)$ 矩阵 $S(z)$，故 $B'=S(z)D_{xy}$。由 $S(z)+S(z)^\dagger=2\operatorname{Re}z_2\,I$ 得

$$
 \|I-S(z)\|=\|e_2-z\|=\|n_x-B_{xy}n_y\|\le\delta .
$$

特征角为 $\pm\theta$，$0\le\theta<\pi$，所以主对数光滑、反厄米且无迹，在单位阵处也如此。路径在 $G$ 内，从固定 $e_2$ 的链变量走到对齐后的输入。弱块到终点的距离为 $2\sin((1-t)\theta/2)\le\delta$。在 $D^*$ 中只改变 $W^*$，在 $\Lambda^2D$ 中只改变 $V\otimes W$，因为弱行列式固定。复共轭和与酉矩阵作张量积都保持差的范数。每个坐标步由分块乘法与带固定符号的置换组成，故其变化范数至多为 $\delta$。

对规范变换 $k$ 后的对齐矩阵 $a'$ 有 $a'k=h a$，其中 $h_x$ 的色块为 $V(k_x)$，弱块为 $\operatorname{diag}(\det W(k_x),1)$，因为它固定 $e_2$ 且行列式已定。于是 $D_{xy}$ 按两端弱块变换，$S(z)=B'D_{xy}^{-1}$ 按端点 $x$ 的弱块共轭。式 (3) 整条路径按与 $t$ 无关的 $h$ 变换。因此 $\gamma$ 规范不变。它连续，因为最小奇异值对算子范数是 $1$-Lipschitz 的，取最小值的时间区间紧。

泡利关系给出厄米 Clifford 生成元，$\chi$ 为厄米对合，与各生成元反对易。前四个 $v_\mu$ 的实系数矩阵平方为 $I-\mathbf1\mathbf1^t/5$，其中 $\mathbf1$ 为四维全一列。加上负和后，五个向量的 Gram 矩阵为 $(\delta_{\mu\nu}-1/5)_{\mu,\nu=1}^5$。故每个 $v_\mu^2=4I/5$。把一项跃迁及其伴随的变化左乘 $\chi$，若前后向步分别变化 $M_+,M_-$，所得算子为

$$
 \frac{v_\mu-I}{2}\otimes M_+-\frac{v_\mu+I}{2}\otimes M_- .
$$

在每个 $v_\mu$ 本征空间上两系数绝对值之和为一，故范数至多为 $\max(\|M_+\|,\|M_-\|)$。这也适用于独立加权的两项。特别地 $\|H_t\|\le M=261/40$。

当 $\delta<1$ 时，将两个连续步的乘积从路径值改到终值，每次替换一个因子。作用于同一单位向量，三次所得单位向量的相邻弦长至多为 $\delta$。用实内积 $\operatorname{Re}\langle\cdot,\cdot\rangle$，相邻夹角 $a,b$ 各至多为 $\alpha_0=2\arcsin(\delta/2)$。沿中间向量正交分解可知首尾内积至少为 $\cos a\cos b-\sin a\sin b=\cos(a+b)$。由于 $2\alpha_0<\pi$，首尾弦长至多为 $2\sin\alpha_0=2\delta\sqrt{1-\delta^2/4}$。取上确界，再依次替换 $(1,2),(3,4)$ 两组并取伴随，第五步的变化至多为 $4\delta\sqrt{1-\delta^2/4}$。故 $\|H_t-H_1\|\le b(\delta)$，由反三角不等式得式 (5) 后的谱隙估计。若 $8\delta\le\Delta(U)$，则 $\delta\le261/320<1$。当 $\delta>0$ 时 $b(\delta)<8\delta$，当 $\delta=0$ 时路径恒定。故输入有隙时简单判据允许等号。更具体地，若 $8\delta\le g_0\le\Delta(U)$ 且 $g_0>0$ 固定，则可取 $g=g_0-b(g_0/8)>0$。确实，$g_0\le M$ 且 $b'(u)=4+4(1-u^2/2)/\sqrt{1-u^2/4}>0$ 在 $0\le u<1$ 上成立。

**所有体积共用的开集。** 在单位链变量上，四个带符号的平移对易，其联合本征值为 $e^{ip_\mu}$，$e^{i\ell_\mu p_\mu}=\eta_\mu$，可沿各坐标解平移本征方程得到。令 $p_5=-\sum_{\mu=1}^4p_\mu$。展开式 (1)，得到 $\chi$ 乘以 $61/40-\sum\cos p_\mu$ 加上 $\sum i\chi v_\mu\sin p_\mu$。由 Gram 矩阵，平方为标量乘单位阵。对五步求和，这个标量为

$$
\begin{aligned}
 h(p)^2&=\left(61/40-\sum_\mu\cos p_\mu\right)^2\\
 &\quad+\sum_\mu\left(\sin p_\mu-\tfrac15\sum_\nu\sin p_\nu\right)^2 .
\end{aligned}
\tag{9}
$$

若为零，则各正弦相等，各余弦的绝对值相同，由余弦和非零知该绝对值也非零。取 $\alpha\in(-\pi/2,\pi/2)$ 使其正弦为此公共值。五个角模 $2\pi$ 分别为 $\alpha$ 或 $\pi-\alpha$。若前者有 $k$ 个，则 $(2k-5)\cos\alpha=61/40$ 迫使 $k=4,5$。由角和为零模 $2\pi$，$k=4$ 时 $3\alpha+\pi=0\bmod 2\pi$，余弦和为 $3/2$。$k=5$ 时 $5\alpha=0\bmod 2\pi$，余弦和为 $5$ 或 $5(\sqrt5-1)/4$，后者由五次单位根求和得到。均不符。因此在整个连续四维动量环面上 $c_0=\min h(p)>0$，其中 $h$ 取非负根。各动量块无迹，因为 $\gamma_1$ 交换 $\chi$ 的两个本征空间，$\chi$ 使 $i\chi v_\mu$ 变号。故自由正秩为 $30|X|$。

取 $0<\epsilon<\min(1/3,c_0/80)$，要求每条边 $\|U_e-I\|<\epsilon$ 且每点 $\|n_x-e_2\|<\epsilon$。此时 $\delta<3\epsilon$。对偶表示的变化至多为 $\epsilon$，外平方看作张量平方的限制，逐因子替换给出 $2\epsilon$。第五步逐步替换给出 $8\epsilon$，故输入核离自由核至多 $16\epsilon$。于是 $\Delta-b(\delta)>c_0-40\epsilon>c_0/2$。这些独立开邻域在所有盒中均满足式 (7)，可取 $d_*=1,\ g=c_0/2$。固定任意正半径时，对边上概率 Haar 测度和点上圆球均匀概率的乘积，每个有限盒中该集合均有正测度，因为每个非空开因子的群平移或旋转有有限子覆盖。这不给出与体积无关的概率下界。

**3. 配对体积与输运**

在自旋坐标中取复共轭 $\mathcal C$。恰有 $\gamma_2,\gamma_4$ 为纯虚，其乘积为实酉矩阵，平方为 $-I$，只与这两个生成元反对易。因此 $j_s=\gamma_2\gamma_4\mathcal C$ 反酉，平方为 $-I$，与各 $\gamma_\mu,\chi,v_\mu$ 对易。厄米内积对第二变量线性。任意酉表示 $B$ 的厄米对偶映射 $c_B:u\mapsto\langle u,\cdot\rangle$ 反酉并交织 $B,B^*$。故 $j_s\otimes c_B$ 交织同质量、同实边界符号的两个核，特别是它们的正秩相等。

式 (3) 的初端及剩余格点作用都取值于

$$
 H_2=\{(A,\operatorname{diag}((\det A)^{-1},1)): A\in U(3)\}.
$$

令 $L=(\det V)^{-1}$，$F_0=V\oplus L$，其有序坐标给出不变单位体积 $\Omega$。由 $D=F_0\oplus\mathbb C e_2$ 得

$$
 D^*\oplus\Lambda^2D=(F_0^*\oplus\mathbf1^*)\oplus
 (\Lambda^2 F_0\oplus(F_0\wedge e_2)).
$$

用 $u\wedge e_2\mapsto u$ 识别最后一项与 $F_0$，用 $c_{F_0}$ 及其逆交换 $F_0,F_0^*$，在单态上按对偶基取复共轭。在 $\Lambda^2 F_0$ 上以 $u\wedge j_2 v=\langle v,u\rangle\Omega$ 定义 $j_2$。它共轭系数并把每对基矢换为带定向符号的互补对，交换两对的符号为正，故为反酉对合。定义式的内积及体积均不变，所以它交织剩余作用。合并得物质反酉对合 $j_m$。

逐点取 $J=j_s\otimes j_m$。标量移到任一因子均被共轭，故此映射在复张量积上反线性且 $J^2=-I$。它与剩余格点作用、初端各坐标步、有序乘积及其伴随、自旋系数都对易。实符号和共同质量保证跨表示交换时也成立。因而 $P_0,Q$ 均受这个固定的 $J$ 保持。

在这样的子空间内，反酉性与 $J^2=-I$ 给出 $u\perp Ju$，其张成平面的正交补仍受 $J$ 保持。归纳得到正交归一基 $u_1,Ju_1,\ldots,u_l,Ju_l$。两组配对基之间的酉变换与 $J$ 对易，非实本征值共轭配对，实本征空间为偶维，故行列式为一。配对基的有序外积唯一定义 $p_0,q_0$，秩零时取 $1$。局部可投影固定向量再逐对正交归一，因独立性在近旁保持而光滑。更重要的是，沿任意场变分每对的联络贡献为

$$
 \langle u,du\rangle+\langle Ju,Jdu\rangle
 =2\operatorname{Re}\langle u,du\rangle=0 .
$$

故 $p_0$ 在行列式联络下平行。$q_0$ 固定，且任意格点作用在每个参考行列式上均为一，因为正手征维数为二，而 $\det D^*=1$ 和 $\det\Lambda^2D=(\det D)^4=1$，后式按每个本征值出现四次计数。

令 $\dot K_t=[\dot P_t,P_t]K_t$，$K_0=I$。生成元反厄米，$K_t$ 酉。对 $P_t^2=P_t$ 求导得 $P_t\dot P_t P_t=0$ 和 $[[\dot P_t,P_t],P_t]=\dot P_t$。故 $K_t^\dagger P_t K_t=P_0$，且 $P_t\dot K_t P_0=0$。于是 $p_t=(\bigwedge^{\rm top} K_t|_{\operatorname{im}P_0})p_0$ 沿时间平行，正秩保持偶数，相对自由正秩的差也为偶数。谱隙在每个输入附近沿紧时间段有正下界。用固定围道积分预解算子即得光滑投影，包括同号本征值重合时。迭代输运积分方程，第 $l$ 项在紧邻域上由 $C^l/l!$ 控制，任意固定阶微分仅需增大 $C$ 并乘 $l$ 的多项式，故解光滑。两解之差满足初值为零的积分方程，迭代 $l$ 次，其上确界至多为自身乘 $C^l/l!$，故解唯一。第 2 节的 $h$ 保持配对规则并交织两条路径，按唯一性也交织输运。由 $a'k=h a$ 得 $\sigma(kU,k\phi)=k\cdot\sigma(U,\phi)$，包括稳定子作用。

**4. 相对联络、规范恒等式与闭路**

若 $Z$ 为投影 $\Pi$ 的局部正交归一列标架，正谱行列式的联络形式为 $\operatorname{Tr}(Z^\dagger dZ)$，这是对外积逐列求导的结果。其外微分为 $\operatorname{Tr}(\Pi\,d\Pi\wedge d\Pi)$。事实上 $\operatorname{Tr}(dZ^\dagger\wedge dZ)$ 中插入 $\Pi=ZZ^\dagger$ 的部分由 $dZ^\dagger Z=-Z^\dagger dZ$ 化为交换子的负迹，因而为零。余项用 $(1-\Pi)dZ=d\Pi\, Z$ 即得。对偶线将两式同时变号。

在时间与场的乘积上，$p_t$ 的时间联络分量为零，场分量在 $t=0$ 为零。因 $D_\alpha$ 与时间微分对易，对场分量求时间导数即得曲率在 $(\partial_t,D_\alpha)$ 上的值。积分后施加 $F$，由乘积法则正谱行列式再增加 $\operatorname{Tr}(P_1 E_\alpha)$，参考项增加 $\operatorname{Tr}(Q E_\alpha)=0$，后一个等号来自第 3 节的行列式恒等式。按式 (2) 取差，得到式 (6)。此处 $D_\alpha P_t$ 已包括式 (3) 两端的希格斯变分。对原场直接用曲率公式，任意向量场 $A,B$ 满足

$$
 i\{A j(B)-B j(A)-j([A,B])\}
 =-\operatorname{Tr}(P[A P,B P]).
\tag{10}
$$

这里 $A P$ 指沿 $A$ 求导。若有一个方向只动希格斯，右端为零，但第 7 节的周期例子说明，在所述数值前提下式 (6) 的相应系数仍可非零。

固定规范变换在环境空间上是常酉矩阵，保持联络，故等变性给出 $k^*j=j$。若 $\xi=(\xi_x)\in\mathfrak g^X$，记 $\xi_x^W=dW(\xi_x)$，$\rho_*(\xi)$ 为无穷小格点作用。沿 $\exp(s\xi)$，截面按线作用移动。对各列求导再投影，得到

$$
\begin{aligned}
 &\sum_{xy}j_{xy}(\xi_x-\operatorname{Ad}_{U_{xy}}\xi_y)
   +\sum_x j_x(\xi_x^W n_x)\\
 &\hspace{12mm}= -i\operatorname{Tr}((Q-P)\rho_*(\xi))
   =i\operatorname{Tr}(P\rho_*(\xi)).
\end{aligned}
\tag{11}
$$

边和取正坐标边，边系数以左乘生成元为参数，点系数以实际切向量为参数。这里 $\dot U_{xy}=\xi_x U_{xy}-U_{xy}\xi_y$，半径不变。只在 $x$ 取非零生成元即得该点的 Ward 恒等式，右端只读 $P(x,x)$。稳定子方向左端为零。对随场变化的规范变换 $k$，沿曲线另加式 (11) 在变换后场上对 $\dot k k^{-1}$ 的值，这由曲线的乘积法则得到。

令 $c$ 是 $\mathcal D$ 内从 $b_0$ 到 $k b_0$ 的分段光滑路径，$P_{\rm in}=P(b_0)$。沿原投影 $P(c)$ 解第 3 节同一输运方程，记终值为 $K_c$。在截面 (4) 中平行系数满足 $\dot f=-i j(\dot c) f$。用 $k^{-1}$ 识别两端，得到

$$
 \exp\left(-i\int_c j\right)=
 \frac{\det(\rho(k)^{-1}|_{\operatorname{im} Q})}
 {\det(1-P_{\rm in}+P_{\rm in}\rho(k)^{-1}K_c)} .
\tag{12}
$$

因为 $\rho(k)^{-1}K_c$ 保持起始正子空间，分母取该空间的行列式，补空间贡献一。分子为一。取 $k=1$ 覆盖一切闭路，包括不可缩闭路。任意两条同端路径的输运除以各自的指数因子后都把初始截面送到终点截面，这是所需的可积性。裸联络的闭路输运无须恒等。

**5. 流系数和全部一阶响应**

**链变量的微分与支集**

以下在式 (7) 的点上估计开域内的微分，边界点也不用沿等值面求导。置

$$
 s_*=(1-d_*^2/4)^{-1/2},\qquad c_*=8s_*^2 .
$$

单个输入矩阵或单位列的一阶及有序二阶导数范数至多为一。即使同点，$D_\beta D_\alpha n=Y_\alpha Y_\beta n$，同边亦按此顺序。$S$ 对列实线性且 $S(w)^\dagger S(w)=\|w\|^2 I$。故 $B'$ 及 $S(z)$ 的两阶界分别为 $3,9$。$\det B'=\det B_{xy}$ 只随该边变化，生成元弱迹的模至多为二，故 $D_{xy}$ 的两阶界为 $2,4$。

写 $Y=S(z)-I$，$Z_u=(I+uY)^{-1}$。沿从一到每个特征值的线段积分标量对数的导数，得到

$$
 \log S(z)=\int_0^1 Y Z_u\,du,\qquad
 \|Z_u\|\le s_* .
$$

因为 $|1-u+ue^{i\theta}|^2=1-u(1-u)|1-e^{i\theta}|^2$，分母一致非零。被积式的一阶导数为 $Z_u(D_\alpha Y)Z_u$。再求导时两个逆矩阵各产生 $-u Z_u(D_\beta Y)Z_u$。用 $\int_0^1 2u\,du=1$，对数的一阶界为 $3s_*^2$，二阶界为 $9s_*^2+9s_*^3$。

允许任一微分为 $\partial_t$。对 $T=t\log S(z)$，由 $\|\log S(z)\|\le\pi$ 得一、二阶界 $4s_*^2,18s_*^3$。对指数使用

$$
 D_\alpha e^T=\int_0^1 e^{(1-u)T}(D_\alpha T)e^{uT}\,du .
$$

此式可逐项展开绝对收敛的幂级数并积分得到。指数均酉，再微分两端指数的权重之和为一，故两阶界为 $4s_*^2,18s_*^3+16s_*^4$。再乘 $D_{xy}$ 后分别至多为 $6s_*^2,54s_*^4$，所以整个基本链变量可用 $c_*,c_*^2$ 控制。

每个矩阵元的输运依次沿一条坐标边或四条指定次序的坐标边，或沿其反路。对偶取共轭，外平方限制张量平方，故至多有八个基本因子。$j$ 阶有序乘积法则至多有 $8^j$ 项，$j=1,2$，输运导数的界为 $(8c_*)^j$。这也控制一步的整体算子范数，因为每条此类路径族按起点到终点给出一个置换。重复求导不会改变该置换或实符号。

令 $N_\alpha$ 为 $S_\alpha$ 的闭四邻域，$\Pi_{N_\alpha}$ 为其格点投影。凡含场微分 $D_\alpha$ 的 $H_t$ 导数，左右各乘一次 $\Pi_{N_\alpha}$ 后都不变，因为路径必须用到指定边或经过指定点，两个端点均在 $N_\alpha$ 内。时间微分不改变这一结论。同一 $H_t$ 上两个场微分要求一条路径同时遇到两个支集，所以 $d(\alpha,\beta)>4$ 时该项为零。周期回绕只会缩短图距离，每个以单点为中心的四邻域可由每轴九个连续整数的笛卡尔积投影覆盖。因此

$$
 \operatorname{rank}\Pi_{N_\alpha}\le r=60\cdot2\cdot9^4 ,
$$

其中每点有 $4(5+10)=60$ 个分量。$E_\alpha$ 对边方向为零，对点方向只在该点有支集，$D_\beta E_\alpha$ 只可能在同点非零。$F$ 的格点块至多有两个基本因子，故一、二阶导数界为 $2,4$，从而 $\|E_\alpha\|\le2$，$\|D_\beta E_\alpha\|\le8$。

**指数权与预解算子**

P. Hernández、K. Jansen 与 M. Lüscher 在 [*Locality properties of Neuberger’s lattice Dirac operator*](https://arxiv.org/abs/hep-lat/9808010)（1998，第 2.1 至 2.3 节及附录 B）用谱的正下界、有限作用距离和有界微分控制逆平方根的多项式展开。这里 $\operatorname{sign} H_t=H_t(H_t^2)^{-1/2}$，且 $g^2 I\le H_t^2\le M^2 I$，可用更大的上界保证上下界严格分离。我们采用同一局域性原理，用加权预解算子直接证明所需的周期盒估计。他们的最近邻核及小方格回路偏差条件不用于推出式 (7)。

对图上任意实值 $1$-Lipschitz 函数 $f$，用 $W_f=e^{\mu f}$ 作格点乘法，记 $[B]_f=W_f B W_f^{-1}$。每条跃迁乘以 $e^{\mu(f(x)-f(y))}$，指数绝对值至多为 $4\mu$。用第 2 节的前后向系数界和上述导数界，得到

$$
\begin{aligned}
 \|[H_t]_f-H_t\|&\le5(e^{4\mu}-1)=g/4,\\
 \|[D^j H_t]_f\|&\le B_j=5e^{4\mu}(8c_*)^j,\qquad j=1,2 .
\end{aligned}
\tag{13}
$$

这里 $D^j$ 表示任意上述有序微分，允许时间微分。取逆时针矩形 $\Gamma$，实部范围 $[g/2,M+g/2]$，虚部范围 $[-g/2,g/2]$。它围住全部正谱，到谱的距离至少为 $g/2$。故 $R_z=(z-H_t)^{-1}$ 的范数至多为 $2/g$。由式 (13)，预解算子乘扰动的范数至多为 $1/2$，几何级数给出

$$
\begin{aligned}
 \|[R_z]_f\|&\le R_*=4/g,\\
 P_t&=\oint_\Gamma R_z\,\frac{dz}{2\pi i},\\
 h_*&=\frac{|\Gamma|}{2\pi}=\frac{M+g}{\pi}.
\end{aligned}
$$

围道公式由逐本征值积分得到。在每个受估点附近围道仍分离两谱，故可在围道下微分。暂略时间下标，记 $H_\alpha=D_\alpha H_t$，$H_{\beta\alpha}=D_\beta D_\alpha H_t$，写 $R=R_z$。一阶被积式为 $R H_\alpha R$，二阶为

$$
 R H_{\beta\alpha}R+
 R H_\beta R H_\alpha R+
 R H_\alpha R H_\beta R .
\tag{14}
$$

这是对逆矩阵求导及有序乘积法则。对零、一、二阶各项，先将每个因子换成统一加权范数上界，再相乘、求和、按围道绝对长度积分，所得界依次为

$$
\begin{aligned}
 L_0&=h_*R_*,\\
 L_1&=h_*R_*^2 B_1,\\
 L_2&=h_*(R_*^2 B_2+2R_*^3 B_1^2).
\end{aligned}
\tag{15}
$$

特别地，取 $f$ 为到 $y$ 的距离，便有 $\|P_t(x,y)\|\le L_0 e^{-\mu d(x,y)}$。

**迹中的两个支集**

若乘积 $B$ 各因子都有上述对任意 $f$ 成立的界，记这些界的乘积为 $b_B$。对格点集合 $A,C$，取 $f$ 为到 $C$ 的距离，由 $B=W_f^{-1}[B]_f W_f$ 得

$$
 \|\Pi_A B\Pi_C\|\le b_B e^{-\mu d(A,C)} .
$$

这里 $\Pi_A,\Pi_C$ 投影到所示集合。迹中只要有一个两侧均带 $\Pi_{N_\alpha}$ 的插入，循环移位即可将迹限制在秩至多为 $r$ 的空间上。故其绝对值至多为 $r$ 乘各因子界之积。若另有一个两侧均带 $\Pi_{N_\beta}$ 的插入，则从一个插入到另一个插入的两段乘积都可用上式，各取到相应出发集合的距离。即使一段为空积也成立。因此还可乘以

$$
 e^{-2\mu d(N_\alpha,N_\beta)}\le e^{-2\mu(d(\alpha,\beta)-8)_+}.
$$

若两个微分落在同一个插入上，非零时 $d(\alpha,\beta)\le4$，右侧等于一，单支集估计足够。这个论证逐项用于围道被积式，**不要求投影的导数本身具有有限秩上界**。

现在展开式 (6)。标架项有 $E_\alpha$，交换子两项各有 $D_\alpha H_t$。再作 $D_\beta$ 微分，标架项分别出现 $(D_\beta P_1)E_\alpha$ 和 $P_1 D_\beta E_\alpha$。积分项中微分依次落在 $P_t,\dot P_t,D_\alpha P_t$，相应乘积界为 $L_1^3,L_0L_2L_1,L_0L_1L_2$。式 (14) 已包括同一插入与分开插入两种情况。交换子给出因子二，时间区间长一。由此式 (8) 可取

$$
\begin{aligned}
 C_0&=r(2L_0+2L_0 L_1^2),\\
 C_1&=r\{2L_1+8L_0+2(L_1^3+2L_0L_1 L_2)\}.
\end{aligned}
\tag{16}
$$

这个估计分别适用于边对边、点对边、边对点和点对点，包含同边同点及跨边界的接触项。它控制有序导数的全部分量，因而也控制对称部分。把 $C_1$ 乘以 $e^{16\mu}$ 即可将衰减写成 $e^{-2\mu d(\alpha,\beta)}$。至此定理得证。

**6. 远处改动与希格斯半径**

在同一个盒上固定边界符号和生成元。若两场都满足式 (7)，设 $S$ 为所有不同的方向所在点及不同链变量的两端的并集。若 $S$ 为空，流系数相同。否则令 $D_0=d(S_\alpha,S)$，则

$$
\begin{aligned}
 |j_\alpha'-j_\alpha|&\le C_2 e^{-2\mu(D_0-8)_+},\\
 C_2&=2C_0+r\{2L_0(2M R_*)\\
 &\qquad+2L_0L_1^2(10M R_*+2)\}.
\end{aligned}
\tag{17}
$$

当 $D_0\le8$ 时直接用式 (8)。其余情形中 $E_\alpha,D_\alpha H_t$ 均未改变，因为遇到 $S_\alpha$ 的路径不会遇到 $S$。差 $H_t'-H_t,\dot H_t'-\dot H_t$ 均支撑在 $S$ 的四邻域内，范数至多为 $2M,2B_1$。在同一围道上逐因子作差，每个预解算子之差为 $R'_z(H_t'-H_t)R_z$。每项保留了 $\alpha$ 处的插入，且增加一个远处插入，故仍可用第 5 节的两个支集估计，只需在 $\alpha$ 处限制迹的秩。标架项中有一个预解算子，积分项的每个乘积中有五个，替换其中一个使乘积界多出因子 $2M R_*$。替换 $\dot H_t$ 时因子为二。这就给出式 (17)，对两场之间的插值没有谱隙要求。

在半径坐标中截面和流均由单位列拉回，径向分量为零。若用原始列的固定实单位方向 $u$，写 $n=\phi/r$，则

$$
 dn[u]=(u-n\operatorname{Re}\langle n,u\rangle)/r .
$$

故一阶范数至多为 $1/r$。分子是实正交投影作用于 $u$，其导数范数至多为 $2/r$，且 $|dr[u]|\le1$，所以二阶范数至多为 $3/r^2$。令 $w_\alpha$ 对边取一，对原始列取 $1/r_x$。实现 $dn[u]$ 的生成元为 $S(dn[u])S(n)^\dagger$，这是对 $S(n)$ 求导所得，属于 $\mathfrak{su}(2)$。沿同点另一原始单位方向的导数范数至多为 $4/r_x^2$，异点时为零。由线性及乘积法则，原始变量的系数界为 $C_0 w_\alpha$，导数界为

$$
 (C_1+4C_0)w_\alpha w_\beta e^{-2\mu(d(\alpha,\beta)-8)_+}.
$$

因此对原始坐标取统一界可规定 $r_x\ge r_{\min}>0$，对单位列不需要此余量。

**7. 共同相位和定义域的界限**

常值中心元 $Z(t)=(t^{-2}I_3,t^3 I_2)$，$|t|=1$，固定全部链变量。反之，中心的两个块各为标量 $a,b$，由 $a^3b^2=1$ 可取 $t=ab$。在线上记其作用为 $t^{q(U)}$。中心权空间内的正秩在有隙路径上是连续整数，且对齐保持各权空间，故可在 $P_0$ 计算此指数。在 $V^*,W^*,\Lambda^2V,V\otimes W,\det W$ 上的权依次为 $2,-3,-4,1,6$。记 $r_B$ 为平行端点上系数表示 $B$ 的正秩（与格点半径 $r_x$ 区分）。由第 3 节的共轭关系与楔积配对 $\Lambda^2V\simeq(V\otimes L)^*$，正谱行列式的指数为

$$
\begin{aligned}
 &2r_V-3(r_L+r_{\mathbf1})-4r_{V\otimes L}\\
 &\quad+r_{V\otimes L}+r_V+6r_L=-3\kappa,\\
 &\kappa=r_{\mathbf1}+r_{V\otimes L}-r_L-r_V .
\end{aligned}
$$

故 $q(U)=3\kappa$。任取 $z=t^3$，由等变性和式 (4) 得

$$
 \sigma(U,z\phi)=z^\kappa\sigma(U,\phi),\qquad
 \sum_x j_x(i n_x)=\kappa .
\tag{18}
$$

这里沿共同相位投影不动，联络就是通常微分。三个根给出同一答案。截面与共同相位无关当且仅当 $\kappa=0$，这不判定其对任意方向改变的依赖。对固定 $z$ 流在拉回下不变。若共同相位随场变化，局部写成 $z=e^{i\theta}$，则拉回流增加 $\kappa\,d\theta$，因为 $\kappa$ 局部常值。式 (8) 没有采用这种重新定相。

**周期磁场的检验。** 以下例子以[附录 H.3.2 的周期惯性数据](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-weyl)及其[计算来源](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-sources)为数值前提（`NUM`），仅用于周期自旋 $5^4$。取 $\zeta=e^{2\pi i/5}$，第 $i$ 轴的四个对角输运为 $1,\zeta^{d_i x_1},1,\zeta^{d_i x_3}$，$\sum_i d_i=0$。非零模五的磁荷 $k$ 在方向 $2,4$ 傅里叶分解后有 $25$ 个块，因 $k$ 模五可逆，平移 $x_1,x_3$ 即吸收偏移，连同有序第五步得到所引的百维块。记每块的正本征值个数（计重数）为 $n_+$。所报 $k=1,2,3,4$ 的 $50-n_+$ 依次为 $2,1,1,2$，在 $\pm1/100$ 两处计数相符。在这一输入下各带荷块有隙，每个权在全盒上的秩差为 $I(k)=\operatorname{rank}Q_k-\operatorname{rank}P_k=25(50-n_+)$，因为每块的正手征维数为 $50$。结合式 (9) 的中性块，得到 $I(0)=0,I(\pm1)=50,I(\pm2)=25$，参数模五。对偶及外平方的权分别取负和两两相加，故

$$
\begin{aligned}
 q&=(-2,-2,-2,3,3)\cdot C,\\
 C_i&=-I(-d_i)+\sum_{j\ne i}I(d_i+d_j).
\end{aligned}
$$

取 $d=(1,1,1,-3,0)$，得 $C=(75,75,75,75,175)$，$q=300$。取 $n_x=e_2$ 则 $\delta=0$，式 (6) 中积分为零，单靠标架项就给出 $\kappa=100$。把全部半径趋于零，两个共同相位的百次幂若不同，在同一纤维内就有不同极限。又因式 (18) 至少有一个点的相位系数非零，沿该点的原始单位方向 $i n_x$，系数随 $1/r_x$ 增长。取 $d=(1,1,-2,1,-1)$ 则 $C=(50,50,150,50,-25)$，$q=-425$。此时 $Z(e^{2\pi i/3})$ 固定每个双重态却在线上作用非平凡，排除了该场上任何等变单位截面。上述数值不移用于扭曲自旋或其他体积。[原构造的符号平均论证](appendix-h-native-higgs-weyl-line.md#pf-ou-apph-native-higgs-weyl-line)在同一 $5^4$ 盒上另行处理其他自旋结构。

当 $\delta<1$ 且 $b(\delta)=\Delta(U)$ 时，式 (5) 的估计只给出零下界，仍可直接检验 $\gamma$。$\delta=1$ 在式 (3) 的对数域内。$\delta=2$ 时某条边给出 $-I$，主对数失效。$\gamma=0$ 时所要求的有隙路径中断，$\Delta=0$ 时输入本身已不符合条件。零列也无归一化方向。若 $g\downarrow0$，式 (8) 的速率趋于零，若 $d_*\uparrow2$，第 5 节的微分界失去一致性。这些估计没有给出极限处的延拓，也不能据此断言局域性必然失效。

:::

## 8. 与已有测度流的关系 {#sec-ou-apph-native-higgs-current-scope}

Auric 与 Lexa 在《OMEGA 统一》[第七章 §7.2.2 的希格斯标架构造](ch07-s02-lattice-weyl-and-taste-matching.md#ou-higgs-frame-wilson-section)中，对质量 $-1$、物质 $D\oplus(\Lambda^2D)^*$ 的标准四方向 Wilson 核取正谱行列式。若输入谱隙下界 $g_{\rm in}>0$ 满足 $4\delta<g_{\rm in}$，则从平行端点输运配对体积时，谱隙至少为 $g_{\rm in}-4\delta$。固定希格斯方向，按第 3、4 节的计算，配对体积的联络形式为零，Kato 标架的时间分量也为零。故正谱行列式在边方向上的联络形式为 $\int_0^1\operatorname{Tr}(P_t[\dot P_t,D_\alpha P_t])\,dt$，这里 $P_t$ 取该四方向核的投影。同节还用共同相位的特征标判定由单重最低拉普拉斯本征线选出的方向能否给出仅依赖边的截面。

[第 7 章的阈值间输运](https://github.com/the-omega-institute/trureturing-books/blob/82305ee98cea13b6682a831fb6445072b67ebacf/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md#L155-L161)和[局部色标架](https://github.com/the-omega-institute/trureturing-books/blob/82305ee98cea13b6682a831fb6445072b67ebacf/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md#L364-L370)说明了两次局域插入和标架微分的作用。这里对五步核的相对对偶取向，将这两种运算同时用于独立给定的希格斯列和链变量，得到指定截面本身的式 (6) 至 (8)。由链变量另行选择本征向量时，其空间依赖还需单独控制。

哪些局部权重能保证式 (7) 的余量？对 [@thm-ou-apph-native-higgs-positive-weight] 的规范–希格斯测度，在方格截断和单位列偏差截断 $d$ 下，整个支集都可取 $d_*=d$ 和 $g=g_0-b(d)>0$，包括可达的截断边界点。见[谱隙估计及其在测度流界中的应用](appendix-h-native-higgs-positive-weight.md#pf-ou-apph-native-higgs-positive-weight)，式 (13)–(14)、(25)。

这是有限矩阵的书面证明。它控制局域系数，不对广延一形式的总范数作统一断言。指数衰减不保证严格有限作用距离。这里没有取无限体积或洛伦兹连续极限。Wilson 谱隙也允许无质量 Weyl 映射有零模，此时仍需源插入。高斯投影后的态支撑、两自旋分量镜像壁的迹以及物理测度权重各有不同的定义。对于[第 7 章的问题二](ch07-chiral-three-generations.md#prob-ou-ch07-chiral-selection)，仍须由共同作用量选出希格斯场、场域、真空、截断与三代，证明镜像退耦并建立局域相互作用手征连续理论。固定的经典黎曼猜想保留其算术适用范围，未用于本文推导。[四个问题](ch15-unified-verdict-and-open-roadmap.md#sec-ch15)仍为 **4/4 MODEL，0/4 第一性原理**，规范与电弱尺度、味与质子稳定性、引力与暗能量的第一性原理要求也都保留。
