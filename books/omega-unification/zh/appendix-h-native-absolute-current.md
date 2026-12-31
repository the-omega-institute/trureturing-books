# 原坐标商格上的绝对行列式流 {#sec-ou-apph-native-absolute-current}

实际原生轻模线是否有一个仅依赖链路的等变单位截面，其实际行列式联络流既局域，又满足每条规范识别回路的完整可积性？在一个统一的小方面严格开域上，答案是肯定的，数学依赖是 Craig 的坐标覆盖上局部重构、保留全输出的谱隙及有限矩阵 Taylor 估计。关键是先将这些局部构造移植到每个原商格，再取行列式与流。这样得到原扇区内的绝对相位，不对矩形覆盖的全部特征标扇区取平均，也不从张量幂开根。

下面完整给出商格移植、局域收敛和原扇区回返的论证。[前一页](appendix-h-native-connection-comparison.md)证明固定特征标及原生联络的定量比较；[一致容许域](appendix-h-native-uniform-admissible-line.md)保留原算符和自由整系数输入。外部分析输入准确限于第 2 节所列 Craig arXiv:2610.09093v1 的书面结果；其矩形、实边界符号的主定理本身不被当作斜格定理。本页不声称重新执行其形式验证或重证全部分析附录。

## 1. 问题、数据与主结论

保留 $\Lambda\subset\mathbb Z^4$ 任意满秩、$\Gamma=\mathbb Z^4/\Lambda$、$G=S(U(3)\times U(2))\subset SU(5)$、$K=G^\Gamma$，以及

$$
 D=\mathbb C^3\oplus\mathbb C^2,\qquad
 E=D^*\oplus\Lambda^2D\oplus\mathbf1=R_{16},\qquad
 V_\eta=\ell^2_\eta(\Gamma,E).
 \tag{1}
$$

这里外平方是表示，不是周期子群。$\eta:\Lambda\to U(1)$ 是所有物种共同的任意固定标量特征标；$f(x+\lambda)=\eta(\lambda)f(x)$，范数按任意陪集代表的计数测度定义。所有独立边为原正坐标边 $(x,i)$，输运从 $x+e_i$ 到 $x$；短或斜回路不改变这一约定。参照算符为

$$
 (T_i^\eta f)(x)=E(U_i(x))f(x+e_i),\qquad
 H_{o,\eta}=\chi\left(3I-\sum_{i=1}^4\frac{T_i^\eta+(T_i^\eta)^*}{2}
             +\sum_{i=1}^4\gamma_i\frac{T_i^\eta-(T_i^\eta)^*}{2}\right),
 \tag{2}
$$

其中 $\gamma=(X\otimes I,Y\otimes I,Z\otimes X,Z\otimes Y)$，$\chi=\gamma_1\gamma_2\gamma_3\gamma_4$，$X,Y,Z$ 为 Pauli 矩阵。令

$$
 P_{o,\eta}=\mathbf1_{(0,\infty)}(H_{o,\eta}),\quad
 Q_\eta=(1+\chi)/2\otimes I,\quad
 L_{o,\eta}=\det Q_\eta\otimes(\det P_{o,\eta})^*.
 \tag{3}
$$

使用投影诱导的实际相对行列式联络，$\det0=\mathbb C$，外积次序固定。原生端点 $H_{N,\eta},P_{N,\eta},L_{N,\eta}$ 准确为[一致域第 1 节](appendix-h-native-uniform-admissible-line.md)及本页式 (54)，不换核、质量或第五步。设

$$
 U_{ij}(x)=U_i(x)U_j(x+e_i)U_i(x+e_j)^{-1}U_j(x)^{-1},\qquad
 S_D=\sum_{i<j}\max_x\|I-D(U_{ij}(x))\|,\qquad X_\sigma=\{S_D<\sigma\}.
 \tag{4}
$$

单边方向 $D_\alpha$、单位生成元 $\|dD(X_\alpha)\|\le1$、端点支撑 $S_\alpha$ 和最小连通树长 $\tau$ 按前页第 1 节定义；距离始终沿原四坐标方向的商图。导数固定生成元，保留次序。不同边即使端点相同也不合并为一个输入。

对分段光滑 $c:U\to kU$，令 $K_{r,c}$ 为原投影 $P_r$ 的 Kato 输运，定义实际相对对偶回返

$$
 h_r(c,k)=\frac{\det(\rho_r(k)^{-1}|_{\operatorname{Ran}Q_r})}
 {\det(1-P_r(U)+P_r(U)\rho_r(k)^{-1}K_{r,c})}.
 \tag{5}
$$

分母在补空间为恒等。逐格点 $\det D^*=1$、$\det\Lambda^2D=(\det D)^4=1$、惰性项中性，故分子为一。

::: {.theorem #thm-ou-apph-native-absolute-current title="所有原商格上的源依赖原生绝对行列式流" status="written-proof" proof="pf-ou-apph-native-absolute-current" repository="https://github.com/the-omega-institute/trureturing-books" source="Absolute native determinant current, Theorem 1, Sections 1–9" request="https://github.com/the-omega-institute/trureturing-requests/issues/4620"}
使用第 2 节准确列明的外部局部书面结果，存在一个 $\sigma>0$，与 $\Lambda,\Gamma,\eta,U$ 和容许分支无关，使整个 $X_\sigma$ 上的普通线及实际原生线均有光滑、仅依赖链路、全格点群等变的单位截面 $s_{r,\eta}$，满足

$$
 \nabla_{r,\eta}s_{r,\eta}=ij_{r,\eta}s_{r,\eta},\qquad r=o,N.
 \tag{6}
$$

存在有限 $C_1,C_n,C_{\rm far}$ 及正率 $\mu_n,\mu_{\rm far}$，除固定算符与所选统一余量外不依赖上述变量，使

$$
 |j_{r,\eta}(D_\alpha)|\le C_1,\qquad
 |D_{\alpha_n}\cdots D_{\alpha_2}j_{r,\eta}(D_{\alpha_1})|
 \le C_ne^{-\mu_n\tau(S_{\alpha_1},\ldots,S_{\alpha_n})}\quad(n\ge2).
 \tag{7}
$$

包括所有固定阶混合、接触、重复标号、自环和绕回识别。对两容许场，令 $S$ 为变动边的全部端点；若非空，

$$
 |j_{r,\eta,U'}(D_\alpha)-j_{r,\eta,U}(D_\alpha)|
 \le C_{\rm far}e^{-\mu_{\rm far}d(S_\alpha,S)}.
 \tag{8}
$$

空集时差为零，不假设连接两场的容许路径。对任意光滑向量场 $A,B$、任意格点 Lie 元 $\xi$ 及每条 $c:U\to kU$，

$$
 \begin{aligned}
 i\,dj_{r,\eta}(A,B)&=-\operatorname{Tr}P_{r,\eta}[(AP_{r,\eta}),(BP_{r,\eta})],\\
 j_{r,\eta}(\xi^\#)&=-i\operatorname{Tr}((Q_\eta-P_{r,\eta})\rho_{\eta,*}(\xi)),\\
 e^{-i\int_cj_{r,\eta}}&=h_{r,\eta}(c,k).
 \end{aligned}
 \tag{9}
$$

最后一式包括非可缩环路和由不连通稳定子闭合的常值路径。普通三次幂截面为 $s_{o,\eta}^{\otimes3}$，流为 $3j_{o,\eta}$。全部截面和同构在下降前等变，故适用于所有关联格点丛及任意参数维数的 Borel 丛，保留挠类。所有分支、完整 $R_{16}$ 和轻模零点均保留。
:::

## 2. 外部局部分析输入的准确范围

唯一新的外部分析来源为 Nathaniel Craig，*A gauge-invariant measure for lattice chiral fermions*，[arXiv:2610.09093v1](https://arxiv.org/html/2610.09093v1)，2026 年 10 月 6 日，以下记为 [C]。其 §2.1 的全局格为矩形，边界为实符号；这里引用的是它明写在坐标覆盖或有限矩阵上的局部结果，而不是将 Theorem 4.1 扩大范围。

1. **局部重构。** 附录 A.1–A.5，式 (137)–(170)，在 $\ell^2(\mathbb Z^4)\otimes\mathbb C^5$ 中构造颜色纤维、归一化行列式体积及光滑无迹联络。公式仅使用有限短坐标路径和平移紧支撑权重。一个外层方面界 $\varepsilon_{\rm out}>0$ 给出固定局部输入界、空间曲率界 $C\varepsilon_{\rm out}$、每个固定阶的输入导数界和式 (168) 的抽样面积界。构造可用于许可的局部赋值，不要求全局容许延拓。祖先到子点的路径总长小于原单位中的二。式 (157)、(159)、(160) 分别规定规范协变、平移与抽样。
2. **自由隙与全输出支撑隙。** 附录 B.2，式 (176)–(193)，对全部粗动量和比较参数证明自由隙 $g_*>0$。B.3 的式 (207) 在坐标覆盖上给出支撑输入到全部输出的界，$g=g_*/2$、上界 13；需要的输入邻域包含定位盒、径向路径、填充方面及每条出射步。B.4 给出普通支撑隙及径向背景支撑隙 (210)。这些不是压缩 Hermitian 算符的隙；阈值不依赖支撑大小或导数阶。
3. **有限矩阵估计。** C.2–C.4，式 (216)–(238)，给出保持多项式乘积的估计与准确 Taylor 余项。总多项式阶 $M$、固定有序原链路导数表长 $\ell$ 的一项对角贡献满足

$$
 C_\ell(M+1)^{a_\ell}q^M,\qquad q<1.
 \tag{10}
$$

首步之后抽样比较还满足

$$
 C_\ell h^{2p}(M+1)^{b_\ell}q^M,\qquad
 p=4\ \text{（流或格点插入）},\quad p=3\ \text{（曲率）}.
 \tag{11}
$$

短路径证明保留 (227)–(229) 的全输出收缩，缩放局部径向势，保持指定正边生成元及逆边规则 (233)；长阶证明在实际场使用 (230)。不使用截断输入算符的谱投影。固定外部输入不随 $\ell$ 缩小容许阈值。
4. **光滑截断。** C.5，式 (240)–(242)，给出在目标方面界 $\varepsilon_{\rm out}/10$ 附近等于一、支撑闭包严格位于外层局部域内的固定截断。第 5 节在商变量识别之后使用它，不把矩形流的全输入范数当作未证明的斜格延拓定理。

式 (11) 的颜色抵消准确来自 [C, §7.2, (78)–(84); C.2–C.4]：

$$
 \chi_{\mathbf{10}\oplus\bar{\mathbf5}}(g)
 -\chi_{\bar{\mathbf{10}}\oplus\mathbf5}(g)=\det(1-g),\qquad g\in SU(5).
 \tag{12}
$$

该恒等式给出三次反常抵消；循环性使表示及共轭表示中至多四个 Lie 因子的有序迹相等，自旋共轭则反转相应实投影迹的符号。流或格点插入已有一个因子，曲率已有两个，故首个可能背景阶为四和三。保持全输出收缩的准确 Taylor 余项给出取迹位置求和前的 $h^8,h^6$。这些有限矩阵结论是明确引用的分析输入，不从反常多项式抵消单独推导。$E$ 的中性项链路导数为零，对 (10)–(11) 无贡献，但其固定行列式因子仍保留。[C, (16)] 使用同样的任意 Hermitian Euclidean $\gamma_i$ 及有序积 $\gamma_5$；不作手征互补或符号替换。

## 3. 重构的下降与细分塔

::: {.proof #pf-ou-apph-native-absolute-current}

先取平凡公共特征标。将原场提升为 $\mathbb Z^4$ 上的 $\Lambda$-周期场，对它应用 [C, A] 的显式覆盖公式。对任意 $\lambda\in\Lambda$，令 $\mathcal D_\lambda$ 平移环境顶点行。权重仅依赖 $y_\mu-i_\mu$，故平移不变；坐标有序路径平移后正是相应新端点的路径，链路矩阵相同。因此平均短输运、极分解归一化和行列式修正都准确平移。[C, (146)–(149)] 的矩阵满足

$$
 K(y+\lambda)=\mathcal D_\lambda K(y)\mathcal D_\lambda^{-1},\quad
 \Pi(y+\lambda)=\mathcal D_\lambda\Pi(y)\mathcal D_\lambda^{-1},\quad
 C_{i+\lambda}(y+\lambda)=\mathcal D_\lambda C_i(y).
 \tag{13}
$$

第一式逐块成立；第二式使用同一预解式围道；第三式使用极分解和一附近同一行列式分支。行列式体积以 $\bigwedge^5\mathcal D_\lambda$ 变换。因平移映射与位置和场无关，投影微分和无迹修正同样交织。$\mathcal D_{\lambda+\lambda'}=\mathcal D_\lambda\mathcal D_{\lambda'}$，故颜色丛、体积和联络下降到

$$
 M_\Lambda=\mathbb R^4/\Lambda.
 \tag{14}
$$

短周期识别顶点时，先保留不同提升顶点行，再下降，不在秩五谱投影前合并局部行空间。结果是可能非平凡的秩五丛，不是一个全局颜色标架。

取 $h_n=3^{-n}$，抽样点为

$$
 \Gamma_n=(h_n\mathbb Z^4)/\Lambda\simeq\mathbb Z^4/(3^n\Lambda),\qquad
 |\Gamma_n|=3^{4n}|\Gamma|.
 \tag{15}
$$

逐坐标唯一写作 $3p+r$，$r\in\{-1,0,1\}$。平移 $3^{n+1}\Lambda$ 使父点平移 $3^n\Lambda$ 且不改余数，故父商格乘以 81 个子标号与细商格双射。在继承基中复制映射是与链路无关的固定矩阵

$$
 (I_n\psi)(3p+r)=\psi(p)/9,\qquad I_n^*I_n=1.
 \tag{16}
$$

它交织复制格点作用：每个坐标的逐层中心子位移绝对和至多 $\sum_{j\ge1}3^{-j}=1/2$，有限层严格小于它，故逐层父点与直接原父点具有同一原祖先。祖先路径及原祖先初始标架按式 (13) 平移，抽样矩阵 $F_hU$ 因而准确 $\Lambda$-周期且为原独立链路的光滑函数。局部输入数和每阶导数界下降；同一变量的识别只将固定输入数内的各次出现按次序求导相加，每阶代价为固定因子，不依赖体积或覆盖次数。

保持

$$
 U^{(0)}=U,\qquad U^{(n)}=F_{h_n}U\quad(n\ge1).
 \tag{17}
$$

首场是原场而不是 $F_1U$。在细空间上定义 [C, (66)] 的商算符

$$
 \mathcal H_{n,s}=(1-s)H_o(F_{h_{n+1}}U)
 +s\{I_nH_o(U^{(n)})I_n^*+\chi(1-I_nI_n^*)\},\quad0\le s\le1.
 \tag{18}
$$

平移恒等式保证这正是覆盖公式的商，不增加物理端点核。复制像补空间上新加的正谱态与参照的 $Q$ 态相同，实际行列式线与联络由求值抵消，包含复制格点作用；不除指数，不把格点丛换成秩。

## 4. 支撑全输出隙通过任意商格

所需支撑引理是：若父块覆盖上的有界有限程、平移协变公式对每个有限支撑向量给出全输出下界 $g$，条件仅限规定系数邻域，则任意满秩子群的有限商上也有同一下界，只需投影后的完整邻域满足原条件。具有相同商端点的跃迁必须先相加再取输出范数。

证明如下。将所指定的商支撑、邻域、系数和向量周期提升；只使用邻域所需系数，不要求别处有容许延拓。令 $\xi_N$ 为父覆盖上边长 $2N+1$ 的整数盒指示。选整数 $d>0$ 使 $d\mathbb Z^4$ 包含于父周期子群，例如取其指数。用完整 $d$-盒及边层铺大盒。每完整块上的平方范数和相同，边层为 $O_{\Lambda,n}(N^3)$，故对固定商和层

$$
 \|\xi_N\widetilde v\|^2=a_N\|v\|^2+O_{\Lambda,n}(N^3)\|v\|^2,
 \qquad a_N\asymp_{\Lambda,n}N^4,
 \tag{19}
$$

全商输出同样成立。有限程及每行有界跃迁数给出

$$
 \|[\mathcal H,\xi_N]\widetilde v\|
 \le C_{\Lambda,n}N^{3/2}\|v\|.
 \tag{20}
$$

交换子支撑于固定宽边层；每行平方范数由固定跃迁数乘输入平方和控制，接触边层的周期块数为 $O(N^3)$。在提升的输出中，到达同一商点的项已相加，保留全部干涉。将 $\mathcal H(\xi_N\widetilde v)=\xi_N\widetilde{\mathcal Hv}+[\mathcal H,\xi_N]\widetilde v$ 代入覆盖下界，除以 $a_N^{1/2}$，令 $N\to\infty$。相对边误差为 $O(N^{-1/2})$，所得 $\|\mathcal Hv\|\ge g\|v\|$ 的常数准确不变。局部赋值时，这正是从指定输入到全部出射块的有限映射，未用别处系数。边误差常数允许依赖固定商和层；最终下界不依赖它们。

将此引理用于 [C, B.3, (207)]，包括其定位外圈和填充方面，得到所有全局场及许可局部赋值上的

$$
 g\|v\|\le\|K_{\rm out}v\|\le13\|v\|.
 \tag{21}
$$

所用商输入邻域是完整覆盖邻域的投影，包括填孔方面；每次出现的方面缺陷与其商代表相同，故同一阈值足够。B.4 的普通支撑隙同样下降。上界直接来自有限移位公式和范数一的复制映射，即使跃迁混叠也成立。首步由 [C, (156),(196)] 的 $U-F_1U=O(\varepsilon_{\rm out})$ 控制，故涵盖式 (17) 的原粗端点；不假设该差的导数仍带小方面因子。于是

$$
 \Pi_{n,s}=\mathbf1_{(0,\infty)}(\mathcal H_{n,s})
 \tag{22}
$$

在一个完整方面域上有同一隙和范数界，且光滑。下界取等不妨碍正负谱分离。

## 5. 原商格上的局域收敛与有限变动

对平凡特征标在原链路域定义

$$
 B_n(A)=i\int_0^1\operatorname{Tr}\Pi_{n,s}[\partial_s\Pi_{n,s},A\Pi_{n,s}]ds,
 \qquad j_{o,1}=\sum_{n\ge0}B_n.
 \tag{23}
$$

迹在式 (15) 的原商细空间中取，不附加覆盖特征标扇区，也不除覆盖次数。固定 $\mathcal B>13$，用一致有隙的二项展开

$$
 \Pi=\frac12\left(1+\sum_{m\ge0}c_m\mathcal H
                         (1-\mathcal H^2/\mathcal B^2)^m\right),\qquad
 c_m=4^{-m}{2m\choose m}/\mathcal B.
 \tag{24}
$$

有序导数按乘法法则分配，不交换因子。曲率迹中首投影的常数项先作为完整迹交换子删去，再分配迹位置。总阶 $M$ 的项至多经过 $2M+3$ 个算符步。在商上使用实际跃迁，先加相同端点的全部跃迁；识别变量的导数含其所有出现。

对一项选输入集 $\mathcal S$，包含全部许可次数路径和完整子块，$\mathcal S^+$ 保留全部出射块。式 (21) 给出

$$
 Z_{\mathcal S}=1-\mathcal B^{-2}K_{\rm out}^*K_{\rm out},\qquad
 0\le Z_{\mathcal S}\le q_{\rm ad}<1.
 \tag{25}
$$

$K_{\rm out}^*K_{\rm out}$ 的输入间矩阵元正是 $\mathcal H^2$ 的两步系数，包括中间点离开输入集后返回，以及混叠跃迁的干涉。以 $c_mK_{\mathcal S}Z_{\mathcal S}^m$ 代换各多项式因子，保持指定对角项及其导数不变，因为全部次数路径在输入集、全部中间输出在输出集中。这准确满足 [C, (226)–(230)] 的有限矩阵假设，故给出统一式 (10)。

选正欧氏半径 $r_0<1/8$，并小于来源径向上界，再一次缩小以容纳固定几何系数。任意非零 $\lambda\in\Lambda\subset\mathbb Z^4$ 长度至少一，故原单位下注入半径至少 $1/2$；上述小球均可单射提升。若完整系数路径满足

$$
 hC_{\rm supp}(M+1)<r_0,
 \tag{26}
$$

就能在同一提升中逐字应用 [C, C.4] 的径向构造、复制父标架、逆边导数和指定生成元处理。原重构输入可越出小球并在商下识别；它们只经有界局部光滑函数进入，保留出现导数，径向距离因子仍在。$n\ge1$ 时两端抽样同一联络，准确 Taylor 余项给出式 (11)。若式 (26) 不成立，以实际场的式 (10) 乘 $[hC_{\rm supp}(M+1)/r_0]^{2p}\ge1$，便得到同一式 (11)，仅增加多项式幂。绕短或斜周期的路径在不能容于径向提升时属于此长阶情形，其实际和乐保留。首比较 $n=0$ 使用式 (10)，不声称小间距收益。

令包含全部重构、祖先、定位和填充外圈的半径为

$$
 \rho_{h,M}=R_*+Ch(M+1).
 \tag{27}
$$

坐标路径投影不增长度；原坐标半径 $r$ 球至多含 $(2r+3)^4$ 个提升点。因此原链路和生成元输入数至多 $C(1+\rho_{h,M})^4$，对固定原输出可贡献的抽样迹位置数至多

$$
 Ch^{-4}(1+\rho_{h,M})^4.
 \tag{28}
$$

对每个商位置选一条到固定输出提升的许可坐标路径，其位移位于相应 $h\mathbb Z^4$ 盒中；不同商位置给出不同选定位移，故盒计数证明式 (28)。同一计数控制识别输入在路径邻域中的出现数。固定阶导数及其指标求和只增加 $M+1$ 的固定幂，不出现覆盖次数。

在识别实际商链路变量之后建立全输入延拓。对每个所需方面取

$$
 z_p=\operatorname{tr}_{\mathbf5}[(1-U(p))^*(1-U(p))].
$$

用 [C, (240)–(241)] 的固定光滑截断，$z\le\varepsilon_{\rm out}^2/16$ 时为一，$z\ge\varepsilon_{\rm out}^2/8$ 时为零。在目标方面界上

$$
 z_p\le5(\varepsilon_{\rm out}/10)^2
       =\varepsilon_{\rm out}^2/20<\varepsilon_{\rm out}^2/16.
 \tag{29}
$$

每个有限系数乘其完整所需方面表上的截断乘积，再延拓为零。其支撑闭包严格在式 (21) 的局部域内，因为 $\|1-U(p)\|^2\le z_p\le\varepsilon_{\rm out}^2/8$。重复方面可保留重复因子或去重，数量均受同一多项式控制。每固定阶截断导数仅增加多项式因子，每个乘法项仍保留原系数或其导数的小间距因子及 $q^M$。截断在每个目标场附近恒为一，跨分支亦然。

按以输出为中心的整数上取整输入半径 $r$ 分组。式 (10)–(11)、(27)–(29) 及计数给出每阶范数贡献

$$
 C_\ell h^{2p-4}(M+1)^{A_\ell}q^M
                         e^{C_{\rm rad}\lambda h(M+1)}.
 \tag{30}
$$

一次取 $0<\lambda<-\log q/(2C_{\rm rad})$；末两因子至多 $Cq^{M/2}$，可求和任意固定多项式。因此

$$
 \|B_0\|_{\lambda,\ell}\le C_\ell,\qquad
 \|B_n\|_{\lambda,\ell}\le C_\ell h_n^4\ (n\ge1),\qquad
 \|F_h^*\Omega\|_{\lambda,\ell}\le C_\ell h^2,
 \quad\Omega=i\operatorname{Tr}P_o[dP_o,dP_o].
 \tag{31}
$$

范数固定第一输出，对全部其他变分与导数指标求和，再按 $e^{\lambda r}$ 对不受全局容许限制的有限独立群矩阵输入上的系数上确界求和，准确对应 [C, (85)]。从固定正交 $\mathfrak{su}(5)$ 基换到定义算子范数至多一的生成元，每个参数至多损失 $\sqrt{120}$：Hilbert–Schmidt 范数至多 $\sqrt5$，24 个基系数的绝对和由 Cauchy–Schwarz 控制。限制到 $G$ 只改固定常数。

因 $\sum h_n^4$ 及 $\sum_M(M+1)^{A_\ell}q^{M/2}$ 收敛，式 (23) 光滑，且有

$$
 j_{o,1;I}=\sum_{r\ge0}j_{I,r},\qquad
 \sup_I\sum_{r\ge0}e^{\lambda r}
 \sum_{J_1,\ldots,J_\ell}\sup_{\text{独立输入}}
 |D_{J_1}\cdots D_{J_\ell}j_{I,r}|\le C_\ell.
 \tag{32}
$$

每固定阶一致收敛允许微分及沿固定紧路径积分。非零的 $n$ 标号导数要求全部输入位于半径 $r$ 的输出邻域；连接各边端点给出 $\tau\le(n-1)r+2n$，故只有 $r\ge\max(0,(\tau-2n)/(n-1))$ 的尾部贡献。式 (32) 证明式 (7)，可取率 $\lambda/(n-1)$。接触、重复及混叠不要求正距离。

若两场只在距离输出 $d$ 以外变化，则 $r<d$ 的全部项有完全相同输入，值相等；其余尾部至多 $2C_0e^{-\lambda d}$，即式 (8)。每固定阶导数同理由 $C_\ell$ 控制。这里比较的是同一局部函数，不在两场之间积分导数，故容许场可属于不同分支。

## 6. 准确曲率与完整格点 Ward 恒等式

正投影局部正交标架 $Z$ 的行列式联络为 $\operatorname{Tr}(Z^*dZ)$；插入 $1=P+(1-P)$ 并使用 $(1-P)dZ=dPZ$，内部部分为迹交换子，得到

$$
 F_{\det P}(A,B)=\operatorname{Tr}P[(AP),(BP)].
 \tag{33}
$$

式 (3) 的对偶反转符号。对式 (22) 在 $s$ 上作 Kato 输运，计入式 (18) 后的补空间抵消，得细相对线到粗相对线的等变同构 $\Phi_n$。输运标架的 $s$ 分量为零，积分混合曲率给出

$$
 \Phi_n^*\nabla_n=\nabla_{n+1}+iB_n.
 \tag{34}
$$

因为 $iB_n=-\int\operatorname{Tr}\Pi[\partial_s\Pi,d\Pi]ds$。反 Hermitian ODE 生成元及唯一性保证酉性和等变性，公共隙及有限区间迭代保证光滑。这里不收缩场空间。

令 $J_N=\sum_{n=0}^{N-1}B_n$，准确有限恒等式为

$$
 dJ_N=\Omega_0-F_{h_N}^*\Omega,\qquad
 e^{-i\int_cJ_N}=h_{o,1}(c,k)/h_N(F_{h_N}c,k_N).
 \tag{35}
$$

$k_N$ 从原祖先复制。中间线与回返实际相消，新增参照与对偶抵消，所以即使秩不同仍保留相对对偶方向。式 (31) 使首式余项趋零，给出式 (9) 的曲率。外微分为 $dj(A,B)=A(j(B))-B(j(A))-j([A,B])$，不遗漏接触括号。

Ward 恒等式中令 $G_n=\rho_{n,*}(\xi_n)$，$\xi_n$ 从祖先复制，则 $G_{n+1}I_n=I_nG_n$。投影的规范变分为 $[G,\Pi]$。对投影切向量 $X$，$PX+XP=X$，分块乘法给出

$$
 \operatorname{Tr}P[X,[G,P]]=\operatorname{Tr}(GX).
 \tag{36}
$$

代入式 (23)，在 $s$ 上积分，并减去两端相同参照迹、抵消公共补空间。若 $w_n=-i\operatorname{Tr}((Q_n-P_n)G_n)$，则

$$
 B_n(\xi^\#)=w_n-w_{n+1},\qquad J_N(\xi^\#)=w_0-w_N.
 \tag{37}
$$

式 (11) 的格点插入 $p=4$ 情形，对 $|\Gamma|h_N^{-4}$ 细点求和给出 $|w_N|\le C_{U,\Gamma,\xi}h_N^4\to0$。复制保留生成元最大范数，包括祖先边界，不使用它的空间导数。式 (37) 的极限给出任意单点 $\xi$ 的 Ward 恒等式，而非仅常值规范参数的总和。

## 7. 原扇区内的每条回返

曲率与 Ward 仍不足以构造绝对截面。现在在 $M_\Lambda$ 本身证明式 (35) 的细回返趋于一，不使用矩形覆盖各扇区回返的乘积。

固定光滑闭原环路 $c:t\mapsto U_t$，重新参数化使闭合处附近静止。第 3 节重构给出紧五维流形

$$
 Y=M_\Lambda\times S^1
 \tag{38}
$$

上的秩五 Hermitian 颜色丛及固定行列式体积，带重构联络 $\nabla^0$，含 $t$ 分量。依次取球丛，纤维为 $S^9$ 和 $S^7$，其至四阶同伦群为零，故五维 CW 延拓障碍消失，得到两个连续正交单位截面。紧基上光滑逼近并正交化，正的线性独立余量保留它们，因而

$$
 E_Y=V\oplus\mathbf1^2,\qquad \det V\simeq\mathbf1.
 \tag{39}
$$

在 $V$ 上取保持指定体积的 Hermitian 联络，并使两个单位截面平行，得到同一秩五丛上的光滑 $SU(3)$ 联络 $\nabla^1$。此辅助 $SU(3)$ 不要求是原颜色子群。完整物质限制为

$$
 (D^*\oplus\Lambda^2D\oplus\mathbf1)|_{SU(3)}
       =2V\oplus2V^*\oplus\mathbf1^4.
 \tag{40}
$$

Hermitian 对偶交换每对 $V,V^*$ 并共轭四个单态，给出平方 $+1$ 的平行颜色反酉。固定自旋反酉 $\gamma_2\gamma_4\mathcal C$ 与各 $\gamma_i,\chi$ 交换、平方 $-1$；两者在复张量积上给出平方 $-1$ 的反酉。平凡公共特征标为实，因此保持商边界关系。

在同一丛上取

$$
 \nabla^r=\nabla^0+r(\nabla^1-\nabla^0),\qquad0\le r\le1,
 \tag{41}
$$

令 $r$ 分量为零。在原继承基 $f_h(U_t)$ 中抽样空间输运，基不随 $r$ 变化；因原环路闭合且重构单值，基在 $t$ 中周期。抽样投影 $P_h(r,t)$ 因而在一个固定数值空间上，且 $P_h(r,1)=P_h(r,0)$。

固定紧柱面的全部空间曲率有界，表示方面缺陷为 $O_c(h^2)$，故第 4 节普通支撑 Wilson 界在足够小 $h$ 时给出全柱面隙至少 $1/2$。此时所需精细程度可依赖固定环路、商格和辅助联络，不是原域的容许阈值。继承基中时间联络 $A_t$ 的最大范数独立于 $h$：微分祖先输运，得到原祖先时间系数加沿长度小于二路径的混合曲率积分；固定历史丛上均有界。加上 $r(\nabla^1-\nabla^0)_t$ 仍有界。抽样边变分为沿边的混合曲率积分及两个端点时间系数，故

$$
 \Xi_{\tau,e}=(\partial_\tau U_{h,e})U_{h,e}^{-1},\qquad
 \sup\|\Xi_r\|+\sup\|\Xi_t\|+\sup\|A_t\|\le C_c.
 \tag{42}
$$

不要求这些插入场的空间差分界。记 $\mathcal T_h(r)$ 为正投影行列式沿 $t$ 圆周的回返，置

$$
 \kappa_h=i\operatorname{Tr}P_h[\partial_rP_h,\partial_tP_h],\qquad
 m_h=i\operatorname{Tr}((P_h(1,t)-Q_h)\rho_*(A_t(1,t))).
 \tag{43}
$$

行列式联络的柱面恒等式及时间颜色输运比较准确给出

$$
 \mathcal T_h(0)=\widehat{\mathcal T}_h(1)
       \exp\left(-i\int_{[0,1]\times S^1}\kappa_h-i\int_{S^1}m_h\right).
 \tag{44}
$$

符号可直接核对：正行列式曲率为 $-i\kappa_h$，边界输运比 $\mathcal T_h(1)/\mathcal T_h(0)=e^{i\int\kappa_h}$；时间颜色修正为 $\operatorname{Tr}((P_h-Q_h)\rho_*(A_t))=-im_h$，故 $\widehat{\mathcal T}_h(1)=\mathcal T_h(1)e^{i\int m_h}$。这不是用圆盘填原环路。

在 $r=1$ 使用协变投影输运

$$
 \partial_t\widehat K=
 \bigl([\partial_tP_h+[\rho_*(A_t),P_h],P_h]-\rho_*(A_t)\bigr)\widehat K,
 \tag{45}
$$

并在 $Q_h$ 上用时间输运。式 (40) 的反酉在 $t$ 中平行，与 $P_h,Q_h$ 交换，故式 (45) 交织两端反酉。圆周回返与初始平方 $-1$ 反酉交换；特征值 $z$ 的向量与特征值 $\bar z$ 的正交向量配对，实特征空间维数亦为偶数。逐次取不变正交补得到完整配对基，每对行列式贡献 $z\bar z=1$。正空间及参照空间的回返行列式都为 $+1$，因此

$$
 \widehat{\mathcal T}_h(1)=1.
 \tag{46}
$$

这在原商扇区固定符号，而不是在扇区乘积中固定符号。

检查 [C, D] 的局部估计：在半径小于 $1/8$ 的固定小空间球中，有限多项式项如式 (26) 单射提升。径向标架内空间势满足 $\|A^{\rm rad}(y)\|\le C_c|y-y_0|$。$\kappa_h$ 的两个链路插入和 $m_h$ 的一个格点插入仅把式 (42) 的已指定矩阵共轭，不重新对径向标架求导。将势从零缩放到实际值，全输出算符的改变量至多 $C_chr_0$；足够小 $h$ 使整个径向背景族保持隙至少 $1/2$。于是式 (11) 的零阶原链路导数情形给出

$$
 |\Phi^{\rm links}_{y,M}|\le C_ch^6(M+1)^bq_c^M,\qquad
 |\Phi^{\rm site}_{y,M}|\le C_ch^8(M+1)^{b'}q_c^M,
 \quad q_c<1.
 \tag{47}
$$

越出球的阶满足 $hC(M+1)\ge r_0$，在实际有隙算符使用式 (26) 后同一长阶乘法，仍得到式 (47)，保留绕回和乐。先求和 $M$，再对准确的 $|\Gamma|h^{-4}$ 个细点求和，得到

$$
 |\kappa_h|\le C_ch^2,\qquad |m_h|\le C_ch^4.
 \tag{48}
$$

这里常数可依赖固定环路、商格及辅助柱面，只用于该回返极限，不用于式 (7)–(8) 的统一局域界。式 (44) 的两参数域固定，由式 (46)、(48) 得

$$
 \mathcal T_h(0)\to1,\qquad
 h_N(F_{h_N}c,1)=\mathcal T_{h_N}(0)^{-1}\to1.
 \tag{49}
$$

式 (35) 在此固定环路上取极限，局域一致收敛允许积分，故

$$
 e^{-i\oint_cj_{o,1}}=h_{o,1}(c,1)
 \tag{50}
$$

对每条闭环成立，不选相位对数，不开根。分段光滑环路的各段可重参数化为接合处静止，输运和积分不变，然后应用同一论证。

$G$ 是 $SU(3)\times SU(2)\times U(1)$ 在 $(a,b,z)\mapsto\operatorname{diag}(z^{-2}a,z^3b)$ 下的像，故 $K$ 连通。对 $c:U\to kU$ 选 $g_t:1\to k$，令 $\beta(t)=g_tU$。Ward 恒等式使轨道自然向量的联络系数为 $ij_{o,1}(\dot\beta)$，所以 $\operatorname{PT}_\beta v=e^{-i\int_\beta j_{o,1}}kv$。对闭曲线 $c\beta^{-1}$ 应用式 (50)，得到全部规范识别回返式 (9)。若 $k$ 稳定 $U$，也不要求它在稳定子内连到恒等元；取常值 $c$ 可知其在线上的作用平凡。

最后在每个分支选一基点单位，定义

$$
 s_{o,1}(U)=e^{i\int_{\gamma_{0U}}j_{o,1}}
              \operatorname{PT}_{\nabla_{o,1}}(\gamma_{0U})s_0.
 \tag{51}
$$

开流形的连通分支路径连通；式 (50) 保证路径无关。局部光滑端点路径保证光滑，微分给出 $\nabla s=ijs$，规范识别回返给出全等变性，酉性保证单位范数。这构造了绝对截面，不是诉诸任意光滑平凡化。

## 8. 固定特征标、三次幂与原生联络

[@thm-ou-apph-fixed-character-connection] 在同一原商及公共特征标上给出

$$
 \Psi_{\eta,1}:L_{o,1}\longrightarrow L_{o,\eta},\qquad
 \Psi_{\eta,1}^*\nabla_{o,\eta}=\nabla_{o,1}+ia_{\eta,1}.
 \tag{52}
$$

其完整证明含统一系数、全部固定阶响应、无路径有限变动及每条回返比。故

$$
 s_{o,\eta}=\Psi_{\eta,1}s_{o,1},\qquad
 j_{o,\eta}=j_{o,1}+a_{\eta,1}.
 \tag{53}
$$

反酉论证仅在平凡实特征标使用，未延伸到复边界相位，也不要求整个特征标环面上的光滑选取。原生端点准确为

$$
 v_i=\gamma_i-\frac{1-1/\sqrt5}{4}\sum_{j=1}^4\gamma_j\ (i\le4),\quad
 v_5=-\sum_{i=1}^4v_i,\quad T_5^\eta=(T_1^\eta T_2^\eta T_3^\eta T_4^\eta)^*,
$$

$$
 H_{N,\eta}=\frac{61}{40}\chi\otimes I+
 \sum_{i=1}^5\left(\frac{\chi(v_i-I)}2\otimes T_i^\eta+\mathrm{h.c.}\right),\quad
 P_{N,\eta}=\mathbf1_{(0,\infty)}(H_{N,\eta}),\quad
 L_{N,\eta}=\det Q_\eta\otimes(\det P_{N,\eta})^*.
 \tag{54}
$$

$5-139/40=61/40$，有序闭合词中的全部特征标因子保留。[@thm-ou-apph-native-connection-comparison] 给出实际联络比较

$$
 \Phi_\eta:L_{o,\eta}^{\otimes3}\longrightarrow L_{N,\eta},\qquad
 \Phi_\eta^*\nabla_{N,\eta}=\nabla_{o,\eta}^{(3)}+ia_{N,\eta}.
 \tag{55}
$$

一次取 $\sigma$ 小于目标每方面阈值 $\varepsilon_{\rm out}/10$、式 (52)、(55) 及一致域来源的阈值。$S_D<\sigma$ 蕴含每个所需定义方面界；这个相交选择不依赖商、特征标、分支、场或导数阶。置

$$
 s_{o,\eta}^{(3)}=s_{o,\eta}^{\otimes3},\quad j_{o,\eta}^{(3)}=3j_{o,\eta},\qquad
 s_{N,\eta}=\Phi_\eta(s_{o,\eta}^{\otimes3}),\quad
 j_{N,\eta}=3j_{o,1}+3a_{\eta,1}+a_{N,\eta}.
 \tag{56}
$$

三角不等式给出统一系数、每固定阶响应和有限变动界，每阶取相关正率的最小值。式 (52)、(55) 给出实际原生 Ward 和曲率恒等式；对每条规范识别路径

$$
 e^{-i\int_cj_{N,\eta}}=h_{N,\eta}(c,k),
 \tag{57}
$$

因为 $h_N=h_o^3e^{-i\int a_N}$ 与式 (53)、(56) 相容，无有限阶相位歧义。

式 (51) 的单位等变；对任意主格点群丛和等变容许族取关联丛，式 (51)–(55) 给出实际非零截面和线同构。选主丛联络后可在水平方向求值，Ward 恒等式保证格点标架变换兼容。任意参数维数及 Borel 构造均成立，不用有理特征类或挠类相除。

旧的覆盖归一化流可能具有有限阶回返差；这里没有证明那个特定流的差为零。本构造绕过它，由原商比较及式 (49) 的原扇区极限获得截面。两个绝对流可相差具有整周期的规范不变闭形式，不要求与旧归一化候选相等。
:::

## 9. 边界、极限与物理问题的范围

定理仅在一次选定的严格开域成立，不扩张到 $S_D=\sigma$、谱隙闭合场、其他质量或其他第五步。正负谱各内部的简并无碍投影。自环、接触和绕回混叠保留每次出现及干涉，距离为零时用有限系数界，空变动集时准确相等。

三个极限分别承担不同工作：第 4 节边界截断将固定商上的支撑隙从覆盖传下，消失的边误差留下统一下界；式 (30)–(32) 的多项式阶与细分求和允许每阶微分、曲率运算及固定路径积分；式 (49) 对一个固定原商闭环控制相位本身。每个阶段原场、原算符和原行列式线都是准确有限恒等式 (35) 的端点，没有把最终细格结论替代原格结论，也不取热力学或物理连续极限。

任何公式都不除以 $2QP$、其行列式或费米配分函数，故轻零模及额外零对仍允许。完整物质、所有原商方向、固定复特征标、全部容许分支和非自由格点作用均保留。已有 Higgs 截面、正权重和反射障碍保持各自范围。RH 未用，不假设一般线性误差或投影等价公理。

这是第二问的有限调节器行列式流结果。四问仍为：第一问要求同一作用给出规范及重阈值、连续匹配、绝对单位、Higgs 势与质量、$v/M_P\sim10^{-17}$ 及高圈和 Planck 引力反馈；第二问要求恰三代相互作用手征物质、镜像解耦、正的局部规范不变无倍增四维连续测度；第三问要求同一真空的 Yukawa、CKM/PMNS、CP、中微子算符和重反馈，并决定 $qqq\ell/M_P^2$ 等六维系数是否全阶为零及质子寿命；第四问要求四维 Lorentz 协变的无质量 $\pm2$ 螺旋度、Newton 标定及正的 $\Lambda_{\rm cos}\ell_P^2\sim10^{-122}$，不预设宇宙视界并控制电弱势和截止敏感性。共同作用和不得事后拟合的标准不变；总账仍为 **4/4 MODEL，0/4 第一性原理**。

## 10. 可核对的数学依赖

- Craig，[arXiv:2610.09093v1](https://arxiv.org/html/2610.09093v1)：第 2 节逐项列明的 A–D 局部结果，尤其 (207)、(210)、(230)、(238)。§§9.1–9.4，(100)–(115) 及 D，(250)–(253) 的柱面机制在本页第 7 节具体用于 $M_\Lambda$；不是引用一个未陈述的斜格主定理。其形式化或评审声明不是数学前提。
- [原生联络比较及固定特征标输运](appendix-h-native-connection-comparison.md)，两个完整书面证明及式 (28)–(37)，给出第 8 节所需的定量和全路径比较。
- [原生一致容许域](appendix-h-native-uniform-admissible-line.md)，第 1、3–7 节，提供原始数据、整系数自由类和统一隙；任意光滑截面的存在性不被用作局域性前提。
- [H.4.5 实际轻模体积和 Kato 回返](appendix-h-h16-common-sources.md#sec-ou-apph-h16-volumes)固定物理消费者的相对对偶方向，本页式 (33)–(35) 亦直接推导该方向。

因此外部依赖可准确定位于第 2 节的局部分析结果，而非不可访问工作笔记、整篇矩形主定理的扩大解释或形式验证计数。若不将这些书面分析结果作为已建立输入，未满足的恰是它们在上述局部范围的验证；本页没有将其隐藏成新的原生场假设。
