# 弱 Higgs 二重态与五步 Weyl 行列式线 {#sec-ou-apph-native-higgs-weyl-line}

处处非零的弱 Higgs 二重态能否消除[附录 H.3.2](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-weyl) 中选取规范等变体积元的障碍？**不能。** 取常值的第二个弱基向量时，两个周期磁场的剩余稳定子特征标分别为 $(\det A)^{-100}$ 和 $1$，其中 $A\in U(3)$。把同一组磁场对角元重新分配到各轴，还可使固定所有场对的三阶子群在线上非平凡地作用。对每种自旋结构，都有正乘积测度的开集带有这一障碍。另一方面，只要坐标边上最大的 Higgs 方向误差的八倍不超过正的 Wilson 绝对谱隙，就存在光滑的规范等变单位体积元。第二个磁场与上述 Higgs 向量组成的场对就在此域中。

这一区分关系到[第七章 §7.3](ch07-chiral-three-generations.md#sec-ch07-rough-measure) 的手征测度问题。固定链变量的旋转可能移动二重态。反过来，即使单看链变量时中心荷非零，平行的二重态也能提供所缺的相位。我们对同一四分量自旋算子证明这两点。下文的磁场数值沿用 H.3.2 公布的周期惯性计数，证据强度限于原有的数值结果。其余论证均为有限维书面证明。

## 1. 场对空间与结论 {#sec-ou-apph-native-higgs-weyl-result}

取 $X=(\mathbb Z/5)^4$，群 $G=G_6=S(U(3)\times U(2))$ 的定义表示为 $D=V\oplus W=\mathbb C^3\oplus\mathbb C^2$。记从 $y=x+\hat\mu$ 到 $x$ 的输运为 $U_{xy}=(A_{xy},B_{xy})$，其中 $\mu=1,\ldots,4$。反向输运取逆。每个顶点给定周期列向量 $\phi_x\in W\setminus\{0\}$，令 $n_x=\phi_x/\|\phi_x\|$。全顶点群 $G^X$ 的作用与方向误差定义为

$$
 U_{xy}\longmapsto k_x U_{xy}k_y^{-1},\qquad
 \phi_x\longmapsto W(k_x)\phi_x,\qquad
 \delta=\max_{xy}\|n_x-B_{xy}n_y\|.
$$

酉性保证 $\delta$ 不变。这里在所有坐标边上比较带相位的列向量，包括跨越周期边界的边。各点的正模长可自由变化。固定任意一组模长后，链变量取乘积 Haar 概率测度，方向独立地取 $S^3$ 上的均匀球面概率测度。

对 $R=D^*,\Lambda^2D$ 分别取空间 $\mathbb C^4\otimes\ell^2(X,R)$。固定两者共用的符号 $\eta_\mu=\pm1$。在第二个因子上定义

$$
 (T_\mu f)(x)=\eta_\mu^{\mathbf1_{x_\mu=4}}R(U_{xy})f(y),
 \qquad T_5=(T_1T_2T_3T_4)^\dagger .
$$

这些移位都是酉的。最后一步包含路径诱导的全部跨界符号。费米子符号不进入 Higgs 输运。将 Pauli 矩阵 $X_1,X_2,X_3$ 按 $x,y,z$ 排列，取

$$
\begin{aligned}
 (\gamma_1,\gamma_2,\gamma_3,\gamma_4)
 &=(X_1\otimes I,X_2\otimes I,X_3\otimes X_1,X_3\otimes X_2),\\
 \chi&=\gamma_1\gamma_2\gamma_3\gamma_4,\\
 v_\mu&=\gamma_\mu-\frac{1-1/\sqrt5}{4}\sum_{\nu=1}^4\gamma_\nu
 \quad(\mu\le4),\qquad v_5=-\sum_{\mu=1}^4v_\mu,\\
 H_R^W&=\frac{61}{40}\chi\otimes I+
 \sum_{\mu=1}^5\left(\frac{\chi(v_\mu-I)}2\otimes T_\mu+\mathrm{h.c.}\right).
\end{aligned}
$$

共同质量为 $m=139/40$，故 $5-m=61/40$。记 $\Delta(U)=\min_R\min_{\lambda\in\operatorname{spec}H_R^W}|\lambda|$。在 $\Delta>0$ 上，沿忘掉 $\phi$ 的映射拉回原来的线丛，

$$
\begin{aligned}
 P_R&=(1+\operatorname{sign}H_R^W)/2,\qquad Q_R=(1+\chi)/2,\\
 \mathscr L&=\bigotimes_{R=D^*,\,\Lambda^2D}
 \left[\det\operatorname{im}Q_R\otimes(\det\operatorname{im}P_R)^*\right],\\
 I_R&=\operatorname{rank}Q_R-\operatorname{rank}P_R
 =-\tfrac12\operatorname{Tr}\operatorname{sign}H_R^W .
\end{aligned}
$$

这里 $\chi$ 在自旋以外的因子上按恒等变换作用。由 Clifford 关系得 $\chi^\dagger=\chi$、$\chi^2=1$，且 $\gamma_1$ 交换两个手征空间，故两者等维。行列式指最高外幂，约定 $\det 0=\mathbb C$。上式无需两个投影等秩。相邻边的端点矩阵相消，在有序乘积及其伴随中也成立，因而顶点作用 $\rho_R(k)$ 交织相应的核。在谱隙域内，可局部固定围住正谱的围道，对 $(z-H_R^W)^{-1}/(2\pi i)$ 积分，得到光滑的正谱投影。

::: {.theorem #thm-ou-apph-native-higgs-weyl-line title="原生五步算子上的 Higgs–Weyl 场对定理" status="written-proof" proof="pf-ou-apph-native-higgs-weyl-line" repository="https://github.com/the-omega-institute/trureturing-books" source="Native Higgs–Weyl pair theorem, §1" request="https://github.com/the-omega-institute/trureturing-requests/issues/2311"}

对每个 $\eta$ 均有以下结论。

**1. 全域障碍。** 采用下文列明的周期磁场输入，$\mathscr L$ 与其对偶在全部有隙场对上均无处处非零的等变截面。甚至有一个正测度开集，使同一个固定的规范变换迫使截面在其上为零。因此，即使只要求对每个固定变换几乎处处满足等变关系，也无法在全域上几乎处处非零。

**2. 有隙域上的构造。** 无需惯性表，令

$$
 b(d)=4d\left(1+\sqrt{1-d^2/4}\right)\quad(0\le d<1),\qquad
 \mathcal N=\{\delta<1,\ b(\delta)<\Delta(U)\}.
$$

在 $\mathcal N$ 上，$\mathscr L$ 有光滑的规范等变单位截面，两个正谱空间的总秩为偶数。给定任意下界 $0<g\le\Delta(U)$ 时，$8\delta\le g$ 即为充分条件，含等号。构造全程的谱隙至少为 $\Delta(U)-b(\delta)$。对每种自旋结构，此开域都有正的乘积测度。

:::

::: {.proof #pf-ou-apph-native-higgs-weyl-line}

从标量线丛出发的等变同构把 $1$ 送到这样的非零截面。反过来，乘以一个处处非零的等变截面就给出同构。对偶单位元上的特征标取逆。下面先证明障碍，再构造体积元。

**2. 哪些旋转固定场对？**

[H.3.1 的覆盖映射](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-thermal) $(a,b,t)\mapsto(t^{-2}a,t^3b)$ 从 $SU(3)\times SU(2)\times U(1)$ 映满 $G$，因为对目标弱块 $B$ 可取 $t^6=\det B$。其核由满足 $t^6=1$ 的 $(t^2I_3,t^{-3}I_2,t)$ 组成。在 $G$ 本身中，弱投影的核为 $SU(3)$，中心为

$$
 Z(t)=(t^{-2}I_3,t^3 I_2),\qquad Y_6=(-2,-2,-2,3,3).
$$

事实上，中心元与两个特殊酉群都交换，故两个块各为标量。若标量 $a_0,b_0$ 满足 $a_0^3b_0^2=1$，取 $t=a_0 b_0$ 即可。因此 $t=e^{i\theta}$ 忠实地参数化这个圆，周期为 $2\pi$。群在所有场对上的作用核是常值子群

$$
 K_0=\{Z(t):t^3=1\}=\{(t I_3,I_2):t^3=1\}.
$$

固定单位链变量时，由连通性知 $k$ 为常值。再要求固定任意链变量便得到中心条件，而固定 Higgs 又要求 $t^3=1$。即使限制在有隙域上，论证也成立。下文的模二约化说明单位链变量有隙。与单位元邻域交换就与整个连通群 $G$ 交换，因为此邻域生成全群。考虑行列式线上的作用时须保留这个核。

令 $\zeta=e^{2\pi i/5}$。对分量之和为零的整数向量 $d$，在轴 $i$ 上依次取方向 $1,2,3,4$ 的链变量对角元为

$$
 1,\quad\zeta^{d_i x_1},\quad1,\quad\zeta^{d_i x_3}.
$$

将这一组链变量记为 $U(d)$。先取原来的两个嵌入

$$
 d^a=(1,1,1,-2,-1),\qquad d^b=(1,1,1,-3,0).
$$

以 $e_1,e_2$ 表示轴 $4,5$ 上的弱基向量。对这两个场，固定链变量的变换在每点都与 $12$ 平面上对角元为 $\zeta^{d_i}$ 的基本方环输运交换（反向时取逆）。因 $\zeta^5=1$，跨界也成立。两个弱对角元不同，故弱变换必为对角矩阵。色输运是标量。因此这些变换矩阵与边上的矩阵交换，$k_x U_{xy}=U_{xy}k_y$ 迫使它们处处相同。取 $n_x=e_2$ 时，完整稳定子为

$$
 H_2=\{(A,\operatorname{diag}((\det A)^{-1},1)):A\in U(3)\}.
$$

取 $e_1$ 时交换两个弱对角元，得到 $H_1$。若常向量的两个分量均非零，便只剩 $SU(3)$。固定向量要求对应的特征值等于一。仅保持其张成的直线会得到不同的答案。

**2.1. 周期情形的数值**

磁荷为 $k$ 的单个权在整个周期盒上的秩差记为 $I(k)$。若 $k\not\equiv0\pmod5$，沿方向 $2,4$ 作 Fourier 展开得到 $25$ 个块。因乘以 $k$ 置换模五剩余类，平移 $x_1$ 或 $x_3$ 可以分别吸收两个 Fourier 相位偏移，并同时保持第五步的有序乘积关系。这样得到 $\mathbb C^5\otimes\mathbb C^5$ 上的两对移位与时钟矩阵，连同四个自旋分量恰为 H.3.2 的 $100$ 维块。

记单块中按重数计算的正特征值个数为 $n_+$。对 $k=1,2,3,4$，沿用其中公布的 $50-n_+=2,1,1,2$，在阈值 $\pm1/100$ 的计数一致。全盒指标为 $25(50-n_+)$。对中性移位，各平移彼此交换，把跃迁项展开成正弦和余弦后，每个动量上的矩阵都是 $\chi,i\chi\gamma_\mu$ 的实线性组合。这些矩阵无迹、两两反对易且平方为一，故组合的平方为标量，有隙时正负号数相等。可逆性见下文。所得表与[附录 A.9](appendix-a.md#sec-ou-appa-period-five-cartan-readings) 一致，自变量按模五取值，

$$
 I(0)=0,\qquad I(\pm1)=50,\qquad I(\pm2)=25.
$$

给定无迹整数对角矩阵 $h$，常值旋转 $\exp(i\theta h)$ 在权为 $w$ 的块上乘以 $e^{i\theta w}$。取 $Q$ 上的行列式再乘以 $P$ 上行列式的逆，使指数乘上该块的指标。$D^*$ 的权是 $-h_i$，$\Lambda^2D$ 的权是 $h_i+h_j$，其中 $i<j$。故总指数为 $h\cdot C$，其中

$$
 C_i=-I(-d_i)+\sum_{j\ne i} I(d_i+d_j).
$$

记 $x=50,y=25$，$c=C_1=C_2=C_3$。对 $d^a$，$c,C_4,C_5$ 依次是 $-x+2y+x+0$、$-y+3x+y$、$-x+0+y$。对 $d^b$，三项为 $-x+2y+y+x$、$-y+3y+y$、$0+3x+y$。逐一计入三个色轴对、两组三个色弱混合对和一个弱轴对，得到

$$
\begin{array}{c|c|c|r}
 d&C&(I_{D^*},I_{\Lambda^2D})&Y_6\cdot C\\ \hline
 d^a&(50,50,50,150,-25)&(225,250)&75\\
 d^b&(75,75,75,75,175)&(175,325)&300
\end{array}
$$

当 $A$ 对角时，$H_2$ 的约束使每个色指数都减去 $C_4$。任意 $A$ 都能酉对角化，且特征标在稳定子内共轭不变。因此 $H_2$ 上的特征标为 $(\det A)^{c-C_4}$，$H_1$ 上为 $(\det A)^{c-C_5}$。同样的对角计算表明，两个弱分量均非零时特征标平凡。具体数值为

$$
\begin{array}{c|rr|rr}
 &c-C_4&c-C_5&(1,1,1,-3,0)\cdot C&(1,1,1,0,-3)\cdot C\\ \hline
 d^a&-100&75&-300&225\\
 d^b&0&-100&0&-300
\end{array}
$$

前两个读数取 $A=\operatorname{diag}(e^{i\theta},1,1)$，后两个取 $A=e^{i\theta}I_3$。这些圆在 $G$ 中的周期均为 $2\pi$。色标量圆的行列式绕行三次，其三次单位根落在 $SU(3)$ 中。原来的 $75,300$ 对应把 $n$ 送到 $t^3 n$ 的旋转。两者都能被三整除，故在这里限制到 $K_0$ 后均平凡。H.3.2 中指标为 $(2,7)$ 的粗糙 $SU(5)$ 场不能约化到 $G$，这里未使用它。

**2.2. 自旋符号与剩余稳定子的精确检验**

采用 [H.3.2 的符号场](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-weyl)。取 $s_i=\pm1$ 且 $\prod_i s_i=1$。在每个自旋符号为负的方向上，把跨界的坐标链变量乘以同一个 $\operatorname{diag}(s_i)$，其余链变量不动，得到 $U_s(d)$。随后重新构造 $T_5$。这些链变量中的符号是实际的规范矩阵元，因此其中的弱符号进入 $\delta$。Higgs 场本身仍为周期场。

**可逆性。** 论证适用于这里的所有 $d,s,\eta$，包括 $d=0,s=\mathbf1$。在 $\mathbb Q(i,\zeta,\sqrt5)$ 的整数环中将 $5$ 可逆化，再模去 $2$ 上方的一个素理想。事实上，没有一个 $5^j/2$ 是有理代数整数，故 $1/2$ 不在此环中，$(2)$ 包含于某个极大理想。这些场的所有移位及其伴随的矩阵元都在环中，Pauli 矩阵元也一样。因为 $5-\sqrt5=6-2(1+\sqrt5)/2$ 且 $(1+\sqrt5)/2$ 为代数整数，$20(v_\mu-I)$ 的各元均在 $2$ 倍环中。求和可得第五项也具有同样的整除性，伴随项亦然。故 $40H_R^W$ 约化为 $61\chi\otimes I$，由 $\chi^2=I$ 知其可逆。原行列式因而非零。这个论证不给出谱隙大小或扭曲情形的惯性计数。

对未修改的链变量，记自旋符号为 $\eta$ 的标量指标为 $I_\eta(k)$。它关于 $k$ 以五为周期，且由同一交换移位论证知 $I_\eta(0)=0$。下文证明的自旋共轭把标量链变量变为其复共轭，同时保留实符号，故指标是 $k$ 的偶函数。于是前面的公式只需将 $x,y$ 换成 $x_\eta=I_\eta(1),y_\eta=I_\eta(2)$。特别地，与 $(e_2,e_1)$ 对应的行列式指数依次为

$$
 d^a:\ (2y_\eta-3x_\eta,\ x_\eta+y_\eta),\qquad
 d^b:\ (0,\ 2y_\eta-3x_\eta).
$$

对所有符号场，令 $J_+(k)=I_\eta(k), J_-(k)=I(k)$。完整的系数公式为

$$
 C_i^\eta(s)=-J_{s_i}(-d_i)+\sum_{j\ne i}J_{s_i s_j}(d_i+d_j).
$$

对偶权看到 $s_i^{-1}=s_i$，二次外幂的权看到 $s_i s_j$。额外的负号在每个负自旋跨界处抵消自旋符号，使全部移位都恢复为周期移位，包括第五步。正号则保留原扭曲。对 $d^a,d^b$，弱方环仍区分两轴。不跨界的边已连通整个盒子，且其色输运为标量，故上述稳定子仍在空间上取常值。若存在负自旋跨界，还须与跨界矩阵交换，故 $A$ 限于按色符号相同而分块的各酉群之积。这些条件已足以固定全部边。对这样限制的 $H_2$，各块行列式的指数为 $C_i^\eta(s)-C_4^\eta(s)$，其中 $i$ 为块中任一色轴，由置换对称性知块内取值相同。对 $H_1$ 将 $4$ 换为 $5$。若两个弱分量均非零，再加上 $\det A=1$。没有负自旋跨界时用未修改的公式。

对**每个** $\eta$ 都能明确给出带荷场对。取 $d^a,e_2$，只把 $s_1,s_4$ 改为负号。记轴投影为 $E_{ii}$。对 $h=E_{11}-E_{44}$，每个有贡献的对偶权或外幂权恰含这两轴中的一轴。它看到周期输运，故荷恰为 $50-150=-100$。此圆固定场对，周期为 $2\pi$。对 $d^b,e_1$，在符号修改与 $h$ 中均改用轴 $1,5$，得 $75-175=-100$。这里没有将任何未抵消的扭曲指标赋成周期值。

**3. 从不动场对到乘积测度**

在不动场对处，等变性要求截面值不变。若线上特征标非平凡，此值只能为零。对给定的圆，在有隙的**不动点集**上，投影与此圆交换，故各权空间上的投影秩都是连续的整数。于是荷在该集合的每个连通分支上为常数。例如轴 $1,4$ 的圆要求每个弱列向量的第一分量都为零。即使只在一点施加此条件，球面测度也为零。单凭这个不动场对论证，无法在一般场对的开集上得到障碍。

对中心，记链变量处行列式线上的整数指数为 $q(U)$。于是 $Z(t)$ 从 $(U,\phi)$ 上方的纤维到 $(U,t^3\phi)$ 上方的纤维作用为乘以 $t^{q(U)}$。因线丛由拉回而得，这两个纤维自然是同一个向量空间。中心固定所有链变量，同一权空间论证说明 $q$ 在有隙链变量空间的每个连通分支上为常数。在场对上检验 $K_0$ 时，起作用的是 $q\bmod3$。

为使此检验给出非零值，在 $U(d)$ 的公式中交换 $d^a$ 的第 $3,4$ 个分量，得到新的对角场

$$
 d'=(1,1,-2,1,-1),\qquad C'=(50,50,150,50,-25).
$$

这个场仍然分块对角且行列式为一。跨越色弱分解交换两轴给出新的赋值，这里无需二者在 $G$ 下规范等价。每个权仍使用同一标量表，系数公式将各项按上式置换。因此

$$
 q_{\rm per}=-2(50+50+150)+3(50-25)=-425\equiv1\pmod3 .
$$

固定 $\eta$，以 $q_\eta(s)$ 表示 $U_s(d')$ 上的指数。每个权的额外符号都是十六元符号群的非平凡特征标，因为同时翻转一条入选轴与一条未入选轴就改变其符号。因此对该权，八个场保留原自旋，八个场恢复周期自旋。始终乘以**相同的中心权**再求和，得到整数恒等式

$$
 \sum_s q_\eta(s)=8\big(q_\eta(\mathbf1)+q_{\rm per}\big).
$$

若左边各项都能被三整除，则 $q_\eta(\mathbf1)$ 也能被三整除，与 $3\nmid8q_{\rm per}$ 矛盾。故某个有隙分支满足 $q\not\equiv0\bmod3$。有隙集是流形中的开集，故其连通分支也是开集。该分支与所有方向的乘积有正测度，因为非空开集的 Haar 测度为正（有限个平移即可覆盖紧群）。在整个乘积上，同一个元素 $Z(e^{2\pi i/3})$ 固定每个场对且在线上作用非平凡。即使只在零测集外要求满足该元素的截面方程，也迫使截面在此乘积上几乎处处为零。定理第一部分得证。乘以严格正的连续密度后结论仍成立。这里没有给这些场指定物理概率。

取 $N$ 个相同副本时，各指数均乘以 $N$。对每个 $N\ge1$，连续荷 $-100N$ 仍阻碍全局处处非零的截面。上述三阶检验恰在 $3\nmid N$ 时仍有效。若 $3\mid N$，它不给出几乎处处的结论。中性旁观者只贡献平凡特征标。

**4. 通往平行 Higgs 方向的有隙路径**

[第七章 §7.2.2 的希格斯标架构造](ch07-s02-lattice-weyl-and-taste-matching.md#ou-higgs-frame-wilson-section)（Auric 与 Lexa，《OMEGA 统一》，[英文版标架插值与输运](https://github.com/the-omega-institute/trureturing-books/blob/e2d11d153652c5b3f9a68e1f3bff142de7fe37fa/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md#L453-L457)）用本文的记号取物质表示 $D\oplus(\Lambda^2D)^*$，在 $4\delta<g$ 下处理质量为 $-1$ 的标准四方向 Wilson 块的正谱行列式。这里沿用其标架约化与输运思路。当前物质表示是该表示的对偶，正谱行列式取倒数，且[五步格式](https://github.com/the-omega-institute/trureturing-books/blob/e2d11d153652c5b3f9a68e1f3bff142de7fe37fa/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md#L45-L66)还须控制闭合路径。

**单个方向。** 在四个 Clifford 生成元的实系数空间中，前四个向量组成矩阵 $I-(1-1/\sqrt5)\mathbf1\mathbf1^t/4$，其中 $\mathbf1$ 是全一列向量。此矩阵的平方为 $I-\mathbf1\mathbf1^t/5$。四个向量的负和的长度平方也等于 $4-16/5=4/5$。所以每个 $v_\mu$ 都是 Hermitian 矩阵，平方为 $4I/5$，且与 $\chi$ 反对易。若某个移位的改变量为 $M$，把对应跃迁项的改变量左乘酉矩阵 $\chi$，得到

$$
 \frac{v_\mu-I}{2}\otimes M-\frac{v_\mu+I}{2}\otimes M^\dagger .
$$

在 $v_\mu$ 的特征值 $\lambda=\pm2/\sqrt5$ 上，系数绝对值之和为 $(1-\lambda)/2+(1+\lambda)/2=1$。因此范数至多为 $\|M\|$。取 $M=T_\mu$，同一估计也适用于跃迁项本身。特别地，$\Delta(U)\le\|H_R^W\|\le61/40+5=261/40$。

**标架与链变量路径。** 对任意单位列向量 $z$，第二列为 $z$ 的唯一 $SU(2)$ 矩阵是

$$
 S(z)=\begin{pmatrix}\bar z_2&z_1\\-\bar z_1&z_2\end{pmatrix}.
$$

标架变换 $a_x=(I_3,S(n_x)^{-1})$ 把 $n_x$ 对齐到 $e_2$。若弱矩阵为 $B_x=W(k_x)$，则 $S(B_xn_x)^{-1} B_x S(n_x)$ 固定 $e_2$ 且行列式为 $\det B_x$，故等于 $h_x=\operatorname{diag}(\det B_x,1)$。它与色矩阵一起给出 $H_2$ 中的顶点变换。

对齐后的弱链变量为 $B'=S(n_x)^{-1}B_{xy}S(n_y)$，写成

$$
 z=B'e_2,\quad L_{xy}=\det B'=(\det A_{xy})^{-1},\quad
 D_{xy}=\operatorname{diag}(L_{xy},1),\quad B'=S(z)D_{xy}.
$$

最后一列与行列式确定了这个分解。由 $S(z)+S(z)^\dagger=2\operatorname{Re}z_2\, I$ 得

$$
 \|I-S(z)\|=\|e_2-z\|=\|n_x-B_{xy}n_y\|\le\delta .
$$

当 $\delta<1$ 时，取主值对数并令 $B'_t=\exp(t\log S(z))D_{xy}$，$0\le t\le1$，固定 $A_{xy}$。两个特征角为 $\pm\theta$，$0\le\theta<\pi$。因此该对数无迹、斜 Hermitian 且光滑，幂级数也给出单位元处的光滑性。每条边均留在 $G$ 中，且

$$
 \|B'_t-B'_1\|=2\sin((1-t)\theta/2)\le 2\sin(\theta/2)\le\delta.
$$

在剩余端点作用下，$D_{xy}$ 变为 $h_xD_{xy}h_y^{-1}$，而由 $SU(2)$ 矩阵被第二列唯一确定，$S(z)$ 变为 $h_x S(z)h_x^{-1}$。函数演算保持这一共轭关系。因此即使各顶点的变换不同，整条路径仍协变。$t=0$ 时各链变量固定 $e_2$，$t=1$ 时回到对齐后的输入。

**四个移位与乘积的逆。** 只有 $D^*$ 中的 $W^*$ 和 $\Lambda^2D$ 中的 $V\otimes W$ 发生变化，因为 $\Lambda^2W=\det W$ 与纯色块沿路径保持固定。复共轭及与酉矩阵作张量积均保持差的范数。每个坐标移位都由带固定符号的置换与分块乘法复合而成。因此在两种表示中，$\mu\le4$ 时均有 $\|T_\mu(t)-T_\mu(1)\|\le\delta$。把有序乘积逐因子相减，给出第五步变化量的上界 $4\delta$。为处理简单判据的等号情形，下面在 $\delta>0$ 时严格改进这个界。

对相邻两因子 $U,V$ 及其输入值 $U_1,V_1$，让 $UV,UV_1,U_1V_1$ 作用于同一单位向量。相邻的两个单位输出之差至多为 $\delta$，故在实内积 $\operatorname{Re}\langle\cdot,\cdot\rangle$ 下的夹角至多为 $\alpha=2\arcsin(\delta/2)$。设这两个角为 $a,b$，把首尾向量沿中间向量及其正交补分解。它们的实内积至少为 $\cos a\cos b-\sin a\sin b=\cos(a+b)$。因 $a+b\le2\alpha<\pi$，首尾弦长至多为 $2\sin\alpha=2\delta\sqrt{1-\delta^2/4}$。取上确界，把移位按 $(1,2),(3,4)$ 分组，将两组的乘积逐组相减再取伴随，得到

$$
\begin{aligned}
 \|T_5(t)-T_5(1)\|&\le4\delta\sqrt{1-\delta^2/4},\\
 \|H_R^W(t)-H_R^W(1)\|&\le b(\delta),\\
 \min_{\|u\|=1}\|H_R^W(t)u\|&\ge\Delta(U)-b(\delta).
\end{aligned}
$$

最后一行用了反三角不等式及标架变换的酉性。整个论证无需移位彼此交换。若 $8\delta\le g\le\Delta(U)$，则 $\delta\le261/320<1$。当 $\delta>0$ 时，$b(\delta)<8\delta$，而 $\delta=0$ 时对齐后的路径为常值。因此即使 $8\delta=g>0$，仍处在 $\mathcal N$ 内部。若 $b(\delta)=\Delta(U)$，下界为零，无法据此判定。输入谱隙闭合或任一 Higgs 列向量为零时，此构造不适用。若输运后的列向量与目标向量互为反向，则 $\delta=2$，该边上 $S(z)=-I$，已超出主值对数的定义域。

**5. 参照体积元及其输运**

**自旋共轭。** 记自旋坐标上的复共轭为 $\mathcal C$，取 $j_s=\gamma_2\gamma_4\mathcal C$。四个生成元中恰有 $\gamma_2,\gamma_4$ 是纯虚矩阵。两者的乘积是实酉矩阵，平方为 $-I$，与这两个生成元反对易而与另两个交换。因此 $j_s^2=-I$，且 $j_s$ 与所有 $\gamma_\mu$、$\chi$ 和 $v_\mu$ 交换，包括 $v_5$。对任意酉系数空间 $E$，Hermitian 对偶映射 $c_E:E\to E^*$，$u\mapsto\langle u,\cdot\rangle$（内积对第二个变量线性）是反酉的，交织原作用与对偶作用。当质量相同且共用实跨界符号时，逐点作用的 $j_s\otimes c_E$ 因而交织 $E,E^*$ 的核，也交织 $P,Q$。将此用于标量磁场就证明了前面用到的关于 $k$ 的偶性。

**平行端点的物质表示。** 在 $H_2$ 上记 $L=(\det V)^{-1}$，$F=V\oplus L$。于是 $D=F\oplus\mathbf1$，最后一条直线的单位向量取 $e_2$。$F$ 的有序坐标轴确定单位体积元 $\Omega$，由 $\det F=1$ 知它不变。此时

$$
 D^*\oplus\Lambda^2D
   = (F^*\oplus\mathbf1^*)\oplus
     \big(\Lambda^2F\oplus(F\wedge e_2)\big).
$$

将 $F\wedge e_2$ 与 $F$ 等同。用 $c_F,c_F^{-1}$ 交换 $F,F^*$，在单态的对偶单位基下取复共轭。在 $\Lambda^2F$ 上由 $u\wedge j_2 v=\langle v,u\rangle\Omega$ 定义 $j_2$。在标准正交外积基下，此映射对系数取共轭，把每一对轴送到其补对，符号取使楔积等于 $\Omega$ 的那一个。交换两对轴的符号为 $(-1)^4=1$，故 $j_2^2=I$。由内积和 $\Omega$ 的不变性，定义式给出等变性。这几个映射合成反酉对合 $j_m$。

在合并的空间上逐点取 $J=j_s\otimes j_m$。两个反线性因子在复张量积上给出良定义的反线性映射，因为将标量放在任一因子中都会将它共轭。此时 $J^2=-I$。它与剩余顶点作用、带实符号的端点移位、这些移位的有序乘积和伴随以及自旋系数均交换。共同的对角质量项也与之交换，这一点很关键，因为 $j_m$ 跨越两种表示交换直和项。故 $J$ 保持 $P(0)=\bigoplus_R P_R(0)$ 与 $Q=\bigoplus_R Q_R$ 的像空间。

**行列式。** 每个这样的不变子空间都有标准正交基 $u_1,Ju_1,\ldots,u_l,Ju_l$。事实上，由反酉性有 $\langle Ju,J^2u\rangle=\langle Ju,u\rangle$，故 $Ju\perp u$，且二者的正交补也不变。归纳即可。按此顺序的最高外积与基的选择无关。把一组成对基送到另一组的酉变换与 $J$ 交换，故非实特征值与其共轭配对，实特征值的特征空间由同样的归纳知为偶数维。因此其行列式为一。这个外积光滑变化，因为局部可投影固定向量并成对正交归一化，在给定点附近保持线性无关。秩为零时取 $1$。由此在 $\det\operatorname{im}P(0)$ 上得到对剩余群等变的单位元 $p_0$。

对 $Q$ 用同一方法得到固定单位元 $q_0$。事实上，全顶点群在每个参照行列式上均平凡地作用。每个顶点的乘子为 $(\det R(k_x))^2$，因为正手征空间为二维。$\det D^*=(\det D)^{-1}$ 和 $\det\Lambda^2D=(\det D)^4$ 均为一，后式来自每个特征值在四个轴对中出现。将直和的行列式分解时，外积顺序始终先取 $D^*$，再取 $\Lambda^2D$，线之间用普通张量积。成对基确定合并行列式的取向，无需两个带荷块各自具有四元数结构。

**输运。** 在对齐标架中令 $P(t)=\bigoplus_R P_R(t)$，求解 [H.3.2 中的 Kato 输运方程](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-weyl)

$$
 \dot M=[\dot P,P]M,\qquad M(0)=I.
$$

生成元斜自伴，故 $M$ 为酉矩阵。对 $P^2=P$ 求导得 $P\dot P P=0$ 及 $[[\dot P,P],P]=\dot P$，因而 $M^\dagger P M$ 恒定。用诱导到终点正谱行列式的映射令 $p_1=(\bigwedge^{\rm top} M(1)|_{\operatorname{im}P(0)})p_0$。输运保持总秩为偶数。它与自由秩的差也为偶数，因为单位链变量上的中性动量计算给出 $2\cdot625\cdot15$ 个正谱态。以 $p_1^\vee$ 表示该直线上将 $p_1$ 送到一的线性泛函。所需单位元为

$$
 \sigma(U,\phi)=a^{-1}\cdot(q_0\otimes p_1^\vee),
$$

其中点表示线上的诱导作用，$a$ 是对齐变换。由 $\Delta,\delta$ 的连续性，每个输入都有一个邻域，使路径谱隙的严格正下界在此邻域内一致成立。围道公式因而在整个紧区间上局部给出光滑投影。这个有限维线性方程有唯一且光滑依赖参数的解，例如可迭代其积分方程得到。在紧参数邻域上，第 $j$ 阶迭代积分以 $C^j/j!$ 为界，每个固定阶数的求导至多再引入关于 $j$ 的多项式因子并增大 $C$。即使某些 $S(z)=I$ 或正特征值重合，光滑性仍成立。

对变换后的输入 $k(U,\phi)$，由上面的计算，两次对齐满足 $a'k=ra$，其中 $r\in H_2^X$。此 $r$ 沿路径时间不变。它交织两条路径，由唯一性知它以共轭联系两个输运，且将初始体积元送到相应的新体积元。撤销对齐后得到 $\sigma(k(U,\phi))=k\cdot\sigma(U,\phi)$。这包括每个场对稳定子的作用。局部基的选择不会在重叠处引入相位。此路径构造无需假定任意闭路上的平行输运与路径无关。

**6. 相位与定义域边界**

定理的两部分合在一起给出一个定量排除条件。在任一稳定子特征标非平凡的有隙场对处，必有 $8\delta>\Delta(U)$，否则取 $g=\Delta(U)$ 即可在该处得到不变的单位元。若 $3\nmid q(U)$，此结论对任意方向选择均成立。由于 $(S^3)^X$ 紧，且有限条边上误差的最大值连续，最小值能够取到，故

$$
 3\nmid q(U)\quad\Longrightarrow\quad 8\min_{n\in(S^3)^X}\delta(U,n)>\Delta(U).
$$

这适用于上面带有障碍的整个开分支。就单个场对而言，稳定子特征标平凡并不蕴含小误差条件。在周期的 $U(d^a)$ 上处处取 $n=(e_1+e_2)/\sqrt2$。稳定子是 $SU(3)$，特征标平凡，但在 $x_1=1$ 的第二方向边上，由五次单位根之和为零可得误差平方为 $(|1-\zeta^{-2}|^2+|1-\zeta^{-1}|^2)/2=5/2$。

在 $U(d^b),e_2$ 处，第五轴的规范输运平凡，故对每个自旋选择均有 $\delta=0$。模二约化给出 $\Delta>0$。由连续性，在整个乘积空间中有一个开邻域包含于 $\mathcal N$，即使模长固定也有正测度。在 $U(d^a),e_2$ 处，第五轴在第二坐标方向的边上取遍全部五次单位根。因此 $\delta=2\sin(2\pi/5)>1$。这两个场具体展示了定理中两个结论的区别。

中心作用的方程精确给出 Higgs 提供的相位。在 $\mathcal N$ 上，由 $K_0$ 的作用知非零性蕴含 $3\mid q(U)$。任取公共相位 $z=t^3$，方向误差不变，且

$$
 \sigma(U,z\phi)=z^\kappa\sigma(U,\phi),\qquad \kappa=q(U)/3.
$$

选择哪个三次根均可。等价地，以 $r_E$ 表示对齐后的平行端点处系数表示 $E$ 的正谱秩，则

$$
 \kappa=r_{\mathbf1}+r_{V\otimes L}-r_L-r_V .
$$

事实上，$q$ 沿有隙链变量路径保持恒定，中心又与所有顶点变换交换，故对齐也不改变 $q$。中心在 $V^*,W^*,\Lambda^2V,V\otimes W,\det W$ 上的权分别为 $2,-3,-4,1,6$。参照指数为零。在正谱行列式中，用自旋共轭给出的 $r_{E^*}=r_E$，再用外积配对给出的 $\Lambda^2 V\simeq V^*\otimes\det V=(V\otimes L)^*$。该行列式上的指数为

$$
 2r_V-3(r_L+r_{\mathbf1})-4r_{V\otimes L}
 +r_{V\otimes L}+r_V+6r_L=-3\kappa ,
$$

负号来自相对取向。这样用当前算子的秩恢复了[§7.2.2 英文版的四方向相位检验](https://github.com/the-omega-institute/trureturing-books/blob/e2d11d153652c5b3f9a68e1f3bff142de7fe37fa/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md#L459-L465)中的秩组合。截面与公共相位无关当且仅当 $\kappa=0$。若要求截面与任意方向选择都无关，还须另作论证。

对周期的 $d^b,e_2$ 场对有 $\kappa=100$。因此即使中心阻止仅依赖链变量的体积元存在，场对上的截面在此处仍可非零。沿公共正比例缩放，截面不变。取两个百次幂不同的公共相位，沿这两个相位将所有模长缩至零，便在同一纤维中得到不同的极限。全中心也不可能固定该零 Higgs 场处的等变单位元。当路径谱隙余量趋于零时，估计不能保证一致延拓。全部论证均在有限矩阵上进行。

:::

## 适用范围与出处 {#sec-ou-apph-native-higgs-weyl-scope}

在[问题二](ch15-unified-verdict-and-open-roadmap.md#prob-ou-q2-interacting-chiral-lattice)中，这个体积元怎样随场变化？[@thm-ou-apph-native-higgs-current-locality] 沿用这里的路径和相位，将构造延拓到各边长至少为五的周期四维长方盒，允许任意共用实自旋边界符号。若 $\delta\le d_*<2$ 且整条路径的绝对谱隙至少为固定的 $g>0$，则单边与单点方向的测度流系数有与体积无关的界，所有边与单位列方向的一阶响应均随支集间距指数衰减。在上述周期磁场对 $(d^b,e_2)$ 上，对齐路径恒定，曲率积分为零。回到原标架的导数却给出 $\sum_x j_x(i n_x)=100$，其中 $\nabla\sigma=i j\sigma$。这个数值依赖周期 $5^4$ 的惯性输入，局域性证明与之无关。

Wilson 谱隙非零时投影已有定义，无质量 Weyl 映射仍可能有零模并需要源插入。H.3.1 中的规范标量拉回后无论取值如何都带平凡特征标。乘上它无法抵消稳定子特征标。镜像壁的双自旋 Fock 空间也没有给出与四分量自旋正谱子空间的等同。仍须由共同作用量选出 Higgs 场、真空、场的定义域与世代，在所选域上建立物理测度，并得到无镜像倍增的相互作用手征连续极限。固定的经典黎曼猜想输入保留其算术适用范围，以上有限维论证均未使用它。[四个问题的总账](ch15-unified-verdict-and-open-roadmap.md#sec-ch15)仍为 **4/4 MODEL，0/4 第一性原理**，其中电弱、味与质子、引力与暗能量方面的要求也仍待完成。

Auric 与 Lexa，《OMEGA 统一》，[《弱 Higgs 二重态与五步 Weyl 行列式线》中文原文，§1 及完整证明](https://github.com/the-omega-institute/trureturing-books/blob/a2e643103909a0512126dd32113537779a311598/books/omega-unification/zh/appendix-h-native-higgs-weyl-line.md)。周期磁场的数值输入见 [H.3.2 的磁场分块与惯性计数](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-weyl)及其[计算来源](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-sources)。
