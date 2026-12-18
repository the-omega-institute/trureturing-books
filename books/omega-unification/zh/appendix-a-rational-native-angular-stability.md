# 有理四元数射线上原生词相等记录的局部角稳定性 {#ou-rational-native-angular-stability}

`ARGUED` 固定一条有理射线，略微改变它的方向，记录能在多大的角球内保持同一个值？
这里要求记录在每个输入处都能判别任意两个原生词的输出是否相等。
**最优半径是该射线到其最近非恒等原生变换像的角距离的一半**，像与中心重合时距离计零。
只需比较 143 个有理数，就能确定这个角。给定中心后，336 个状态已经足够达到最优值。

为什么会出现一半？当所有非恒等变换都移动中心时，以中心和它最近的像各画一个同样大的球。
半径小时，各个像球互不相交，可以把第一个球内的所有点都标成同一个值，再用等变性给其余球标号。
在正的临界半径上，两个闭球却共享一个**有理**中点，而它们的中心必须有不同的标签。
这也解释了为何开球和闭球给出相同的半径上确界，却有不同的取等行为。

## 局部问题与精确答案 {#ou-rational-native-angular-stability-result}

沿用[原生词输出相等的定义](appendix-a-rational-native-word-equality.md#ou-rational-native-word-equality-result)。
在有理 Hamilton 代数 $\mathbb H_{\mathbb Q}$ 中，$i^2=j^2=k^2=-1$，$ij=k=-ji$。
按基 $(1,i,j,k)$ 取内积。共轭 $\bar q$ 将三个虚坐标变号，记

$$
P=\mathbb H_{\mathbb Q}^{\times}/\mathbb Q^\times,\qquad
\nu(q)=q\bar q=q\cdot q.
\tag{1}
$$

共轭反转乘法次序，故 $\nu(qr)=\nu(q)\nu(r)$，非零时 $q^{-1}=\bar q/\nu(q)$。
零是唯一排除项。射线 $[q]$ 包含一切非零有理倍，包括负倍数。
允许纯虚输入、任意零坐标和任意分母。
射线有有理单位代表当且仅当 $\nu(q)$ 为有理平方，充分性可除以有理平方根，必要性由重标度时范数乘一个平方得到。
例如 $[1+i]$ 也属于 $P$，尽管其范数平方类为二。

**原生变换。** 取八个卦旋子和十二个单位代表

$$
\begin{aligned}
u_\sigma&=(1+\sigma_1i+\sigma_2j+\sigma_3k)/2,
   \qquad \sigma\in\{\pm1\}^3,\\
\mathcal U&=\{1,i,j,k\}\cup\{u_\sigma:\sigma\in\{\pm1\}^3\},\\
A&=\{[\alpha]:\alpha\in\mathcal U\},\qquad E=A\times A.
\end{aligned}
\tag{2}
$$

两因子有序且固定，$(a,b)p=apb^{-1}$。全部 64 个字母是 $([u_\sigma],[u_\tau])$。
六个符号依次对应左侧的 $2,3,5$ 和右侧的 $7,11,13$。
地址是 $30030$ 的正因子，由所有正号位置的素数相乘得到，空积为一。
反过来，地址被哪个素数整除，对应位置就取正号，其余取负号。
从第一字母依次执行到第 $m$ 个字母，词 $W$ 的作用为

$$
\begin{aligned}
L_W&=u_{\sigma_m}\cdots u_{\sigma_1},\\
R_W&=u_{\tau_m}\cdots u_{\tau_1},\\
W[q]&=[L_WqR_W^{-1}].
\end{aligned}
\tag{3}
$$

空词两因子都为 $1$。[原生群与逐输入条件](appendix-a-rational-native-word-equality.md#ou-native-word-equality-criterion)的 (6)–(9)
证明 $A\cong A_4$，原字母的正词实现全部 $E$，且 $E$ 在 $P$ 上忠实。
两个全局词变换相等当且仅当 $L_{W'}=\epsilon L_W$、$R_{W'}=\epsilon'R_W$，两个符号可独立取 $\pm1$。

**容许记录。** 目标 $Y$ 是有限非空忠实左 $E$ 集合，$\pi:P\to Y$ 满射且等变。
对每个固定的 $p\in P$、任意两个有限原生词 $U,V$，还要求

$$
\pi(Up)=\pi(Vp)\quad\Longleftrightarrow\quad Up=Vp.
\tag{4}
$$

记全体这样的记录为 $\mathcal F_{\mathrm{fin}}$，其中取[最少 336 个状态](appendix-a-rational-native-word-equality.md#ou-native-word-equality-maps)的记录构成 $\mathcal F_{336}$。
不要求目标传递、保持堆运算或映射连续，也不对映射施加可计算性条件。

**角度与半径。** 只在输入上引入射影角距离，以弧度计，

$$
d([q],[r])=\arccos\frac{|q\cdot r|}{\sqrt{\nu(q)\nu(r)}}
\in[0,\pi/2].
\tag{5}
$$

输出取离散标签，只比较是否相等。对指定的映射 $\psi$，记以 $p$ 为中心、半径 $r$ 的有理开球和闭球分别为
$B^o(p,r)=\{x\in P:d(p,x)<r\}$ 和 $B^c(p,r)=\{x\in P:d(p,x)\le r\}$。
对 $\star\in\{o,c\}$ 定义

$$
\begin{aligned}
\rho^\star_\psi(p)
 &=\sup\{r\ge0:\ B^\star(p,r)\subseteq\psi^{-1}(\psi(p))\},\\
B^\star_{\mathcal F}(p)
 &=\sup_{\pi\in\mathcal F}\rho^\star_\pi(p).
\end{aligned}
\tag{6}
$$

第一行问指定记录能保持多大范围的常值。第二行允许针对中心选择记录。

取 $g=(a,b)\in E$，以 $\alpha,\beta\in\mathcal U$ 分别提升 $a,b$，令 $M_gq=\alpha q\bar\beta$。
四个有理列向量就是 $\alpha e\bar\beta$，其中 $e=1,i,j,k$。
若 $v,w$ 为纯虚向量、$a_0,c_0$ 为标量，逐列可用

$$
(a_0+v)(c_0+w)=(a_0c_0-v\cdot w)+(a_0w+c_0v+v\times w).
$$

**逐点最优值。** 对任意 $p=[q]\in P$，令

$$
\begin{aligned}
T(q)&=\max_{g\in E,\ g\ne1}\frac{|q\cdot M_gq|}{\nu(q)},\\
b(p)&=\tfrac12\arccos T(q),\qquad \tau(q)=\tfrac{1+T(q)}2.
\end{aligned}
\tag{7}
$$

改换任一提升的符号只会使矩阵整体变号。重标度 $q$ 时分子分母乘同一个平方。
因此 (7) 比较的是 $12^2-1=143$ 个确定的有理重叠值。四种最优值满足

$$
\begin{aligned}
B^o_{\mathcal F_{\mathrm{fin}}}(p)
 &=B^c_{\mathcal F_{\mathrm{fin}}}(p)\\
 &=B^o_{\mathcal F_{336}}(p)
 =B^c_{\mathcal F_{336}}(p)=b(p).
\end{aligned}
\tag{8}
$$

记 $K_p=\operatorname{Stab}_E(p)$。称 $K_p=1$ 的点为自由点，全体有理自由点记为 $P_0$。

- **在自由点**，$0<b(p)\le\pi/6$。有一个定义在整个 $P$ 上的最小记录同时达到两个数值上确界。
  任一达到者在临界开球和所有更小的闭球上恒定。每个容许记录在临界球面上都有异标签有理点，故临界闭球总失败。
- **在非自由点**，每个容许记录的两个半径都为零。零半径开球和闭球都满足要求。

[指定记录的判据](#ou-native-angular-parameters)给出达到最优值的全部参数条件及临界球面上每个标签的判定。
若先固定记录再选中心，[三个全局结论](#ou-native-angular-global)给出不同的答案。
没有一个有限容许记录能处处最优，却有一个最小记录能在每个自由点都有正半径。
对每个有限容许记录，即使只在自由点取半径的下确界，结果仍为零。
[固定映射的比较](#ou-rational-native-angular-stability-comparison)还会说明，两个九状态例子的半径等于到同一个 96 点集的距离，固定模四堆映射的半径则处处为零。

## 记录在每个轨道上能怎样取值 {#ou-native-angular-records}

由等变性，$K_p\subseteq\operatorname{Stab}_E(\pi(p))$。
用实现 $g\in E$ 的正词与空词比较，(4) 给出反向包含。反之，若

$$
\operatorname{Stab}_E(\pi(p))=K_p\qquad(p\in P),
\tag{9}
$$

则 $g\pi(p)=h\pi(p)$ 当且仅当 $h^{-1}g\in K_p$，也就是 $gp=hp$。
所以 (4)、(9) 和每个单独源轨道上的单射性等价。
固定全部标签的元素因而固定全部射线，由源作用忠实可知它为单位元。
全局忠实性本身无法推出 (9)。

**稳定子与重数。** 由 $apb^{-1}=p$ 解出

$$
C_p=A\cap p^{-1}Ap,\qquad
K_p=\{(pxp^{-1},x):x\in C_p\}.
\tag{10}
$$

两投影为 $pC_pp^{-1},C_p$。对 $p=[q]$、$\beta\in\mathcal U$，判定 $[\beta]\in C_p$
只需检验是否有 $\alpha\in\mathcal U$ 使 $q\beta\bar q/\nu(q)=\pm\alpha$。
共轭保持单位范数，故比例因子只能是这两个符号，反向也成立。

沿用[六种稳定子的分类](appendix-a-rational-native-word-equality.md#ou-native-word-equality-types)及该页 (5) 的代表 $H_\lambda$。
令 $u=u_{+++}$，$c=[u]$，$C=\langle c\rangle$，$s=[1+i]$，$z=i+j+k$。
$A$ 的 Klein 四元子群 $V_4=\{[1],[i],[j],[k]\}$ 和 $A$ 在 $P$ 中的
[正规化子](appendix-a-rational-native-word-equality.md#ou-native-word-equality-normalizer)相同，均为 $O=\langle A,s\rangle\cong S_4$。
所以四阶交会迫使两投影都为 $V_4$，进而 $p$ 正规化 $A$，交反而为整个 $A$。

- 交平凡时类型为 $0$，$H_0=1$。二阶时类型为 $2$，代表为 $\langle[i]\rangle$ 的对角子群。
- 三阶时，按 $A/V_4\cong C_3$ 上的特征，图同构保持或反转方向，类型相应为 $3+$ 或 $3-$。
  代表为 $(c^r,c^r)$ 或 $(c^{-r},c^r)$ 组成的图。
- 全 $A$ 时，$p$ 分别在 $A$ 或 $As$，类型为 $A+$ 或 $A-$。
  代表为恒等自同构或 $x\mapsto sxs^{-1}$ 的图，每种只有这一个源轨道。

该页[有理见证与轨道重数](appendix-a-rational-native-word-equality.md#ou-native-word-equality-witnesses)的 (13)–(14) 及随后的无限族证明，
按上述次序给出 $[1+2i+3j+4k]$、$[1+2i]$、$[2+z]$、$[i+j-2k]$、$[1]$、$[1+i]$。
前四种各有无限多个源轨道，六种类型两两不共轭。

**全部映射。** 依[有限记录的参数式 (15)–(18)](appendix-a-rational-native-word-equality.md#ou-native-word-equality-maps)，
将每条射线写成首个非零坐标为正的本原整数四元组，先按坐标绝对值之和、再按字典序排列。
每个和只对应有限多个四元组。取每个实际双陪集 $ApA=Ep$ 的首点 $t$ 组成 $\mathcal T$，不截断高度。
令 $\mathcal T_\lambda$ 为类型 $\lambda$ 的代表集。对 $t\in\mathcal T_\lambda$ 选

$$
\begin{aligned}
j(t)&\in\{1,\ldots,m_\lambda\},\\
\eta_t=x_tH_\lambda&\in\mathcal D_t
 =\{xH_\lambda:x\in E,\ xH_\lambda x^{-1}=K_t\}.
\end{aligned}
\tag{11}
$$

每个 $\mathcal D_t$ 由共轭分类可知非空。重数 $m_\lambda$ 是正有限整数，每种类型的 $j$ 都必须占满全部副本。
因此 $m_{A+}=m_{A-}=1$，其余各重数可以独立取任意正有限值。目标和映射为

$$
\begin{aligned}
Y(m)&=\coprod_\lambda\coprod_{j=1}^{m_\lambda}(\lambda,j,E/H_\lambda),\\
\pi(gt)&=(\lambda,j(t),gx_tH_\lambda),\qquad t\in\mathcal T_\lambda.
\end{aligned}
\tag{12}
$$

确实，$gt=g't$ 等价于 $g'^{-1}g\in K_t$，由 (11) 又等价于 $gx_tH_\lambda=g'x_tH_\lambda$。
这同时给出良定义和轨道单射性。左乘给出等变性，每个源轨道覆盖所分配的整个副本，故占满恰为满射条件。
反过来，由 (9) 任一容许映射把每个源轨道等变双射到像轨道。
满射使每个目标轨道都这样出现，代表值的稳定子迫使 (11)，等变性迫使 (12)。
不同类型不能有相同标签。每种只取一个副本时恰得最小值 $144+72+48+48+12+12=336$。

## 射影角与原生等距作用 {#ou-native-angular-metric}

式 (5) 中的绝对值消去独立重标度的符号，Cauchy–Schwarz 不等式使反余弦的自变量在 $[0,1]$ 内。
距离对称，等于零恰为实共线。有理向量若成比例，取 $q_j\ne0$，则比例 $r_j/q_j$ 已在 $\mathbb Q^\times$ 中。
所以有理射线等距嵌入带同一公式的实射影空间 $X=\mathbb{RP}^3$。

先在实单位球上验证球面角的三角不等式。设单位向量 $v_1,v_2,v_3$ 的相邻球面角为 $\alpha,\beta$。
将首尾向量沿 $v_2$ 及其正交补分解，垂直分量内积至少为两长度之积的负数，即使某一长度为零也成立。于是

$$
v_1\cdot v_3\ge\cos\alpha\cos\beta-\sin\alpha\sin\beta
=\cos(\alpha+\beta).
$$

若 $\alpha+\beta\le\pi$，余弦的单调性给出所需上界，否则球面角本来就至多为 $\pi$。
独立选择首尾符号使它们与 $v_2$ 的内积非负，则两个相邻角就是射影距离，而首尾射影距离至多为相应球面角。
这证明 (5) 是度量。正交的有理基向量实现直径 $\pi/2$。

逐坐标用有理数逼近非零实向量，并保持一个非零坐标不为零。实归一化和 (5) 连续，故 $P$ 在 $X$ 中稠密。
归一化只用作实坐标。在实单位代表 $v,w$ 上，记两射线的角距离为 $d$，直接平方给出

$$
\begin{aligned}
\min\{\|v-w\|,\|v+w\|\}&=2\sin(d/2),\\
1-|v\cdot w|^2&=\sin^2d.
\end{aligned}
\tag{13}
$$

例如取投影 $P_q=qq^{\mathsf T}/\nu(q)$，则 $\operatorname{tr}(P_qP_r)=|v\cdot w|^2$，
而 $\operatorname{tr}(P_q^2)=\operatorname{tr}(P_r^2)=1$，故 $\|P_q-P_r\|_F^2=2\sin^2d$。
这些距离给出相同拓扑，比较的是四坐标射影方向。

由范数乘法性及极化，$M_g$ 为有理正交矩阵，其逆也保持有理点。
故 $g$ 在 $X$ 和 $P$ 上均为等距变换。它把球双射到像中心的同半径球，标签作用也是双射，
所以任一等变记录满足 $\rho^\star_\pi(gp)=\rho^\star_\pi(p)$。
在 (7) 中对指标作共轭置换，得到 $b(gp)=b(p)$。

在整个 $X$ 上用 (7) 定义几何函数，则反余弦的单调性给出

$$
\delta(x)=2b(x)=\min_{g\ne1} d(x,gx).
\tag{14}
$$

每项都非负，有限最小值为零恰在某个非单位元固定 $x$ 时。
三角不等式与等距性给出 $|d(x,gx)-d(y,gy)|\le2d(x,y)$。
对两边分别在取到较小值的指标处比较，得到

$$
|b(x)-b(y)|\le d(x,y).
\tag{15}
$$

纯虚四元数左乘的转置是其共轭左乘，因而是原矩阵的负矩阵。
这也可从上面的向量乘法公式直接看出。故 $q\cdot(uq)=\nu(q)/2$。
取 $g=(c,1)$ 得 $T(q)\ge1/2$，所以 $\delta\le\pi/3$、$b\le\pi/6$。
这个方便的界足以排除直径端点。逐中心的锐值由 (7) 给出，这里没有断言 $\pi/6$ 是遍历中心的最小上界。

## 自由射线在实空间中的位置 {#ou-native-angular-free}

令 $S$ 为 $X$ 中有非平凡稳定子的点集，$X_0=X\setminus S$，于是 $P_0=P\cap X_0$。
下面需要两个不同的事实。$P_0$ 在整个 $X$ 中稠密，用于从有理自由点逼近边界。
$X_0$ 道路连通，只在后来排除同时最优时使用。

首先 $M_g$ 的行列式为一。对任意实单位四元数 $a+v$，取从 $1$ 到 $a+v$ 的路径
$\cos(t\theta)+e\sin(t\theta)$，其中 $0\le t\le1$、$\theta=\arccos a$。
$v\ne0$ 时取 $e=v/\|v\|$，标量单位时取 $e=i$、$\theta=0$ 或 $\pi$。
沿路径左乘或右乘得到从恒等矩阵出发的连续正交矩阵族，行列式只能恒为一。两者复合即得结论。

对 $g\ne1$，由 $P$ 上的忠实性，$M_g$ 不可能是 $I$ 或 $-I$。
正交矩阵若固定一条实射线，只能在其上乘 $\pm1$，故固定点集是下列两个实子空间的射影化之并，

$$
\ker(M_g-I),\qquad \ker(M_g+I).
$$

两者维数都至多为二。若三维子空间上为 $+I$，正交补直线不变，行列式一迫使该直线上也为 $+I$。
若三维子空间上为 $-I$，余下直线上也只可能为 $-I$。两种情形和四维情形都已排除。
所以 $S$ 是有限个至多一维的射影子空间的并，$X_0$ 和 $P_0$ 在各自空间中开。

有限个真线性子空间的并没有内点。对每个子空间选一个在其上消失的非零线性形式，乘积为非零多项式。
它不能在开长方体上恒为零，否则固定其余变量，由一元多项式的有限根性质得每个系数在低一维开长方体上为零，
归纳即得矛盾。因此任意非空射影开集的向量原像都含有避开全部禁用子空间的开邻域。
在其中逐坐标取有理逼近，便得 $P_0$ 在 $X$ 中稠密，包括每个非自由有理点的任意邻域。

再把 $\{0\}$ 也列入禁用子空间 $L$。给定避开它们的两个向量 $x,y$，选 $v$ 同时避开所有
$L+\mathbb Rx$ 和 $L+\mathbb Ry$。这些空间至多三维，刚才的多项式论证保证可选。
若 $(1-t)x+tv\in L$ 且 $0<t\le1$，则 $v\in L+\mathbb Rx$，矛盾，$t=0$ 时也已避开。
从 $y$ 到 $v$ 同理。折线 $x\to v\to y$ 全程避开禁用空间和零，归一化后射影化便给出 $X_0$ 中的道路。

## 临界球面和达到上界的记录 {#ou-native-angular-attainment}

### 半径与异标签点的距离 {#ou-native-angular-infimum}

对任一非常值映射 $\psi$，定义

$$
a_\psi(p)=\inf\{d(p,x):x\in P,\ \psi(x)\ne\psi(p)\}.
\tag{16}
$$

集合非空。低于这个下确界的非负半径对两种球都有效。
高于它时，由下确界定义，开球内已经有异标签点。故两个数值半径都等于 $a_\psi(p)$。
在此值上开球总有效，闭球有效当且仅当没有异标签有理点恰好达到此距离。

零半径开球为空，闭球是 $\{p\}$，都有效。
若下确界是直径 $\pi/2$，所有异标签点都必须恰在该距离，故临界闭球失败。
常值映射在 (6) 中的有效半径无上界。这里的容许记录及后面比较的固定映射都满射到多点集，适用 (16)。

若 $p$ 属于 $2,3+,3-,A+,A-$ 中任一类型，可取有理自由点任意逼近它。
由 (9)，这些点的标签有平凡稳定子，$\pi(p)$ 的稳定子却非平凡，标签必异。
因此所有容许记录在这五种类型的每一点上都有 $a_\pi(p)=0$。

### 每个最近像都给出有理见证 {#ou-native-angular-midpoint}

现在 $p=[q]\in P_0$。一个指定的 $g\ne1$ 在 (7) 达到最大值的区域恰由下列有理不等式给出，

$$
|q\cdot M_gq|\ge |q\cdot M_hq|\qquad(h\in E,\ h\ne1).
\tag{17}
$$

在此区域 $b(p)=\tfrac12\arccos(|q\cdot M_gq|/\nu(q))$。
所有等号都保留，所以多个最近像并列时每一个都可用。即使稳定子类型同为自由，几何位置仍影响半径。
例如自由点可以任意逼近 $[1]$，由 (15) 半径趋零，而固定自由点的最优半径严格为正。

取任一这样的 $g$。因 $T(q)\ge1/2$，可取 $\epsilon$ 为 $q\cdot M_gq$ 的符号。
置 $v=\epsilon M_gq$，则 $\nu(v)=\nu(q)$ 且 $q\cdot v=T(q)\nu(q)>0$。
于是 $q+v$ 是非零有理向量，令

$$
m=[q+v],\qquad m'=g^{-1}m.
\tag{18}
$$

由 $\nu(q+v)=2\nu(q)(1+T(q))$ 得

$$
\frac{q\cdot(q+v)}{\sqrt{\nu(q)\nu(q+v)}}
=\sqrt{\frac{1+T(q)}2}=\cos b(p).
$$

把分子中的第一个 $q$ 换为 $v$，值不变，所以 $d(p,m)=d(gp,m)=d(p,m')=b(p)$。
这两条射线在归一化前就已是有理的，$\nu(q)$ 无须有有理平方根。
若二者都读出 $y=\pi(p)$，则 $y=\pi(m)=g\pi(m')=gy$，与 (9) 矛盾。
故对**每个**容许记录，二者中至少有一个是异标签有理点。
临界闭球及所有更大半径的两种球都失败，(8) 的四项均至多为 $b(p)$。

### 在整个有理源上取到最优值 {#ou-native-angular-construction}

取 $\mathcal B=B^o(p,b(p))$。即使在相应的实开球中也只有自由点。
若 $h\ne1$ 固定其中的 $x$，则

$$
d(p,hp)\le d(p,x)+d(hx,hp)=2d(p,x)<2b(p),
$$

与 (14) 矛盾。同样，若 $x\in\mathcal B\cap h\mathcal B$，
经 $x$ 从 $p$ 到 $hp$ 的距离之和小于 $2b(p)$，也不可能。
任意两个不同的平移球可由逆变换化到这种情形，故平移球两两不交。
特别地，若 $x,hx$ 都在 $\mathcal B$，则 $hx$ 同时在 $\mathcal B$ 与 $h\mathcal B$ 内，故 $h=1$。
每个源轨道至多有一点落在球内。

在 (12) 中令所有 $m_\lambda=1$。若轨道 $Et$ 与 $\mathcal B$ 相交，
唯一交点写成 $g_tt$，自由性保证 $g_t$ 也唯一。取 $x_t=g_t^{-1}$，
于是交点的标签为正则轨道 $E/H_0=E$ 中的单位元，即 $(0,1,1)$。
其余自由轨道均取一个固定的 $E$ 元素。对每个非自由轨道，按 $E$ 的某个固定次序选 (11) 中首个允许陪集。

这些选择覆盖整个 $P$，由 (11)–(12) 得到良定义的等变记录，在每个轨道上单射，故满足 (4) 且忠实。
六种有理见证各自的轨道占满相应副本，所以确实满射到 336 个状态。
整个 $\mathcal B$ 连同中心只有一个标签。所有半径更小的闭球也都包含在内，故结合 (18)，两种半径均为 $b(p)$。
非自由中心取任一最小记录即可达到零。这样就证明了 (8)。
在正半径处，达到闭球半径的**数值上确界**与临界闭球本身有效是两件事。

## 指定记录何时达到最优值 {#ou-native-angular-parameters}

固定 (11)–(12) 中一组实际参数，包括占满副本的条件。
非自由中心自动达到零，无须额外条件。设 $p=g_pt_p=[q]$ 自由。
由于 $H_0=1$，每个自由轨道的 $x_t$ 是唯一的群元素。写

$$
j_p=j(t_p),\qquad e_p=g_px_{t_p},\qquad y_p=\pi(p)=(0,j_p,e_p).
\tag{19}
$$

对每个 $t=[h_t]\in\mathcal T$，用非零有理代表算出

$$
\begin{aligned}
L_t(g)&=2(q\cdot M_gh_t)^2,\\
U_t&=(1+T(q))\nu(q)\nu(h_t),\\
\Gamma_t^>(p)&=\{g\in E:L_t(g)>U_t\},\\
\Gamma_t^=(p)&=\{g\in E:L_t(g)=U_t\}.
\end{aligned}
\tag{20}
$$

因为 $\cos^2 b(p)=\tau(q)$，且余弦平方在 $[0,\pi/2]$ 上严格递减，
两个检验分别等价于 $d(p,gt)<b(p)$ 和 $d(p,gt)=b(p)$。
由开球的轨道性质，非自由轨道的 $\Gamma_t^>$ 为空，自由轨道的 $\Gamma_t^>$ 至多含一个元素。

**达到判据。** 对两种半径约定，在记录所属的任一族中，它在 $p$ 达到最优值当且仅当
每个满足 $\Gamma_t^>(p)=\{g_t\}$ 的 $t\in\mathcal T_0$ 都有

$$
j(t)=j_p,\qquad x_t=g_t^{-1}e_p.
\tag{21}
$$

必要性来自 (16)。数值达到 $b(p)$ 时，严格在球内的 $g_tt$ 必须读出 $y_p$。
对照 (12) 和 (19)，副本与群元素必须分别相等，正是 (21)。
反过来，(20) 找出全部内点，且它们都是自由点。(21) 使它们全都读出 $y_p$，
故半径至少为 $b(p)$，再由 (18) 得到等号。

其余轨道仅受原来的允许陪集与占满条件限制。
最小记录的副本等式自动成立，群元素的等式仍不可少。
有额外副本时，所有进入开球的轨道仍须用同一个副本，每个其余副本也必须由源轨道占用。
这里对每个实际代表只需有限次有理比较，条件本身遍及全部代表。

**球面标签和更小的半径。** 对任一 $g\in\Gamma_t^=(p)$，标签由 (12) 给出，故

$$
\pi(gt)=y_p\quad\Longleftrightarrow\quad
\lambda(t)=0,\quad j(t)=j_p,\quad gx_t=e_p.
\tag{22}
$$

非自由类型已经排除相等。自由类型时后两项逐项比较正则轨道中的标签，因而也充分。
(18) 中至少有一个点不满足 (22)，即使 (21) 成立也是如此。
若 (21) 失败，开球内就有标签不同的点，两种半径都严格小于 $b(p)$。
在这个映射自身较小的临界半径上，闭球是否有效仍由 (16) 中下确界是否被异标签点取到决定。

对指定自由中心，还可只问半径是否为正。
充要条件是存在 $0<r<b(p)$，把 (20) 的 $U_t$ 换为 $2\cos^2 r\,\nu(q)\nu(h_t)$ 后，
所有严格不等式选出的点都满足 (21)。事实上，正半径时可取更小的正 $r$，
反过来这些等式使整个半径 $r$ 的开球同标签。小球仍在原开球内，唯一性论证不变。

**表示的选择。** 在 (20) 中重标度 $q,h_t$，即使取负倍数，等式两边也乘以同一个正因子。
提升的符号在平方后消去。非自由轨道的多种表示由 (11) 给同一标签。
若将代表从 $t$ 换为 $kt$，副本不变，陪集换为 $kx_tH_\lambda$，$g$ 换为 $gk^{-1}$，
所以点和标签均不变，自由情形的积 $gx_t$ 也不变。

按[目标自同构与全局重命名](appendix-a-rational-native-word-equality.md#ou-native-word-equality-relabeling)的 (19)–(20)，
等变双射只能在同类型内置换副本。每个副本上 $H_\lambda$ 的像必须仍有稳定子 $H_\lambda$，
故只能是 $n^{-1}H_\lambda$，其中 $n\in N_E(H_\lambda)$。
于是由等变性，一整个副本上都以 $gH_\lambda\mapsto gn^{-1}H_\lambda$ 变换，
正规化条件也保证每个这样的变换都是良定义的双射。特别地，自由副本允许的全部变换为

$$
(0,j,e)\longmapsto(0,\sigma(j),e n_j^{-1}),\qquad n_j\in E,
\tag{23}
$$

其中 $\sigma$ 是副本置换。副本不同时仍不同，相同时 $gx_t$ 和 $e_p$ 同时右乘 $n_{j_p}^{-1}$。
故 (21) 和 (22) 都不变，其他类型仍不能给出自由标签。
一般地，两满射等变映射的相等核相同，恰好相差一个全局等变双射。
核相同使 $\pi(x)\mapsto\pi'(x)$ 良定义且单射，满射性和等变性分别给出满射与等变，反向由双射保持相等性即得。
这也允许随任意标签更名迁移作用，两原生因子始终固定。

## 先选中心还是先选记录 {#ou-native-angular-global}

式 (8) 允许先选中心再选记录。现在固定一个记录，考察它在所有中心的表现。

### 同一个最小记录可以在所有自由点有正半径 {#ou-native-angular-positive}

按本原整数四元组的次序枚举 $P_0=\{a_1,a_2,\ldots\}$。
对每个 $n$，取 $0<r_n<b(a_n)$，使 $\cos^2 r_n$ 无理。
具体可把所有 $a+b\sqrt2$（$a,b\in\mathbb Q$，$b\ne0$）排成一列。
仅取 $b=1$ 就有稠密集，故可取首个落在 $(\cos^2 b(a_n),1)$ 内的数，开平方后取反余弦。

两有理射线的归一化重叠平方是有理数，故 $d(a_n,x)=r_n$ 的球面上没有有理点。
于是 $U_n=B^o(a_n,r_n)$ 在有理空间中既开又闭，补集由严格反向不等式给出。
它包含于 $P_0$，其 144 个平移球两两不交。令

$$
\begin{aligned}
V_n&=\bigcup_{g\in E}gU_n,\\
W_n&=V_n\setminus\bigcup_{k<n}V_k,\qquad D_n=U_n\cap W_n.
\end{aligned}
\tag{24}
$$

$V_n$ 是不变的开闭集。每一步只减去有限个这样的集合，故 $W_n$ 仍不变且在 $P_0$ 中开闭。
它们两两不交，又因每个 $a_n\in U_n$ 而覆盖 $P_0$。
由 $W_n$ 的不变性，$gD_n=gU_n\cap W_n$，所以对固定 $n$，这些集合正好分割 $W_n$，空层可略。
置 $D_0'=\bigcup_nD_n$，则 $gD_0'$ 两两不交并覆盖 $P_0$。
每一块都是开集，补集是其他开块的并，故也闭。

在 $gD_0'$ 上赋值 $(0,1,g)$。块的唯一性保证良定义，左乘 $h$ 把该块送到 $hgD_0'$，
故映射等变，并将每个自由轨道双射到正则轨道。
每一块在 $P_0$ 中开，而 $P_0$ 在 $P$ 中开，故每个自由点都有一个全有理域中的同标签开球。
其余五种类型各取一个目标副本，对每个剩余源轨道取 (11) 的首个允许陪集，用 (12) 延拓。
每类都有实际轨道占满副本，所得映射是满射，满足 (4) 且忠实，恰有 336 个状态。
由 (16)，这个映射在每个自由点的两种半径都为正。

### 没有一个有限容许记录能处处最优 {#ou-native-angular-simultaneous}

假如某个容许 $\pi$ 在所有自由有理点都达到 $b(p)$，则由 (16) 每个临界开球都同标签。
暂把这些开球扩大到实点，取

$$
\mathcal B_p=\{x\in X:d(x,p)<b(p)\},\qquad p\in P_0.
\tag{25}
$$

由固定点的三角不等式，这些球包含于 $X_0$。它们还覆盖 $X_0$。
事实上，任给 $x\in X_0$，由稠密性可取 $p\in P_0$ 使 $d(x,p)<b(x)/3$。
由 (15) 有 $b(p)>2b(x)/3>d(x,p)$。
两个实开球若相交，交集为非空开集，含有理点。这个点属于两个有理临界开球，故两中心的标签相同。

因此对 $x\in X_0$，可以取任一包含它的球的中心标签来定义 $\widetilde\pi(x)$。
它在每个球上恒定，因而到离散 $Y$ 连续，在 $P_0$ 上与 $\pi$ 相同。
$X_0$ 道路连通，沿任一道路的连续离散值映射都恒定，故 $\widetilde\pi$ 必为常值。
但取 $p\in P_0$、$g\ne1$，则 $gp$ 也自由，且由 (9) 得 $\pi(gp)\ne\pi(p)$，矛盾。
这里从同时最优推出了实延拓。仅有逐点正半径时，(24) 的有理开闭分割并不要求这种延拓。

### 仅在自由点取下确界仍得零 {#ou-native-angular-uniform}

$[1]$ 的稳定子是对角 $A$，故每个容许记录在该点的半径为零。
再取有理自由点 $p_n$ 使 $d(p_n,[1])<1/n$。
由 (15) 和逐点上界，$0\le\rho^o_\pi(p_n)\le b(p_n)\le d(p_n,[1])\to0$。
所以对每个有限容许记录，

$$
\inf_{p\in P}\rho^o_\pi(p)=\inf_{p\in P_0}\rho^o_\pi(p)=0.
\tag{26}
$$

由 (16) 闭球数值半径也一样。这与 (24) 给出的逐点正性相容。
全部论证都不需要假定 $P$ 连通或完备。

## 两个九状态例子与固定模四映射 {#ou-rational-native-angular-stability-comparison}

式 (16) 只用了标签相等性，因而可以原样用于不满足 (4) 的映射。
下面固定具体的源映射。仅知道目标有多少个状态，无法算出哪些射线最先改变标签。

### 同一个 96 点集决定两个半径 {#ou-native-angular-nine}

令 $\mathcal X$ 为 $A$ 的四个三阶子群。$Y_9$ 由一个不动点 $*$ 和两份标为 $L,R$ 的 $\mathcal X$ 组成。
$(a,b)$ 在左份用 $a$ 共轭，在右份用 $b$ 共轭。
取[九状态构造中的两个映射](appendix-a-rational-equivariant-set-records.md#ou-set-record-attainment) $\pi_+,\pi_-$，
按[原生词比较中的 (26)](appendix-a-rational-native-word-equality.md#ou-native-word-equality-old-factors)记作 $\rho_+,\rho_-$。
令 $h_1=z$，$h_2=2+z$，$p_j=[h_j]$，$F=Ep_1\cup Ep_2$，则

$$
\begin{array}{c|cc}
 &ap_1b^{-1}&ap_2b^{-1}\\ \hline
\rho_+&(L,aCa^{-1})&(R,bCb^{-1})\\
\rho_-&(R,bCb^{-1})&(L,aCa^{-1})
\end{array}
\tag{27}
$$

两映射在 $F$ 外都取 $*$。两基点的稳定子均为 $\Delta C$，固定相应标签，所以各行良定义且等变。
各轨道覆盖对应的四点集，$[1]$ 给出 $*$，两行都是满射。
两个源轨道各有 $144/3=48$ 个点。原生变换保持范数平方类，而 $3$ 与 $7$ 之比不是有理平方，
故两个轨道不交，$|F|=96$。

在 $F$ 上标签非星号，而在射影坐标图中对一个坐标作任意小的有理扰动，避开有限个值就得到 $F$ 外的星号点。
故两种半径均为零，两个零半径球都有效。
在 $F$ 外，到有限集 $F$ 的距离严格为正，所有更近的点都读出星号，而最近点是异标签有理点。
因此临界开球和更小的闭球有效，临界闭球失败。
对两个映射和两种约定，所有中心的数值半径都是

$$
\begin{aligned}
D_F(p)&=\min_{x\in F}d(p,x)=\arccos\sqrt{Q_F(q)},\\
Q_F(q)&=\max_{g\in E,\ j\in\{1,2\}}
     \frac{(q\cdot M_gh_j)^2}{\nu(q)\nu(h_j)},\qquad p=[q].
\end{aligned}
\tag{28}
$$

同一点的多种表示不改变最大值。$F$ 含有 $z,iz,jz,kz$ 的射线。
右乘 $z$ 把正交基的长度同时乘 $\sqrt3$，非零 $q$ 不可能与这四个向量全都正交，故 $D_F(p)<\pi/2$。

每个 $x\in F$ 都非自由。取 $g\ne1$ 固定 $x$，就有
$2b(p)\le d(p,gp)\le2d(p,x)$，故 $D_F(p)\ge b(p)$。
对自由点，这等价于 $Q_F(q)\le\tau(q)$。恰在 $Q_F(q)=\tau(q)$ 时半径相等，严格小于时九状态半径严格较大。
对非自由点，$b(p)=0$，故恰在 $F$ 上相等，在其余非自由点上严格较大。
这些距离公式只针对 (27) 的两个映射。即使半径处处相同，它们的源关系仍不可比较。
例如令 $a=[i]$。因 $a\notin N_A(C)=C$，从 $p_1$ 到 $ap_1$ 只有 $\rho_+$ 改变标签，
从 $p_1$ 到 $p_1a^{-1}$ 则只有 $\rho_-$ 改变标签。

### 模四映射的每条纤维都稠密 {#ou-native-angular-fibers}

沿用[堆商的统一模四约化](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-mod-four)
和[共轭矩阵构造 (23)–(25)](appendix-a-rational-equivariant-set-records.md#ou-set-record-heap-matrix)。
对 $h=a+bi+c_0j+dk\ne0$，在有序纯虚基上取 $y\mapsto hyh^{-1}$ 的矩阵

$$
C(h)=\frac1{\nu(h)}
\begin{pmatrix}
a^2+b^2-c_0^2-d^2&2(bc_0-ad)&2(bd+ac_0)\\
2(bc_0+ad)&a^2-b^2+c_0^2-d^2&2(c_0d-ab)\\
2(bd-ac_0)&2(c_0d+ab)&a^2-b^2-c_0^2+d^2
\end{pmatrix}.
\tag{29}
$$

每列都是有理纯单位。若写成本原整数三元组除以偶数分母，三平方和模四为零会迫使三个分子全偶，矛盾。
因此要先将各项约分，再对奇分母求模四逆，即使显示的 $\nu(h)$ 为偶数也如此。
这一步在奇分母有理数环 $\mathbb Z_{(2)}$ 内完成。

令 $W$ 为 24 个行列式为一的带符号置换矩阵的模四像。
实际映射 $f$ 由唯一分解给出，

$$
\begin{aligned}
B&=\begin{pmatrix}1&2&2\\2&1&2\\2&2&1\end{pmatrix},\\
C(h)\bmod4&=B^{e(h)}f([h]),\qquad e(h)\in\{0,1\},\quad f([h])\in W.
\end{aligned}
\tag{30}
$$

所引构造对全部非零有理输入以正交列的奇偶性证明分解，且 $B^2=I$，$B$ 与 $W$ 交换。
因此由 $C(hh')=C(h)C(h')$ 和唯一性得 $f$ 的乘法性。
重标度不改变共轭。限制 $f|_O:O\to W\cong S_4$ 为同构，$f(A)$ 为交错子群。
原生作用 $(a,b)w=f(a)wf(b)^{-1}$ 保持奇偶性，单用左乘就能走遍每个陪集，故两轨道恰是偶、奇各十二个元素。

为证明纤维稠密，取有符号的有理单位群及标架交核

$$
\begin{aligned}
G&=\{m\in\mathbb H_{\mathbb Q}:\nu(m)=1\},\\
M&=\{m\in G\cap\mathbb Z_{(2)}^4:m\bmod4=\pm1\}.
\end{aligned}
\tag{31}
$$

乘法和共轭求逆都保留这些条件。
对 $m\in M$，模四的标量剩余类 $\pm1$ 共轭每个纯虚基向量后保持不变，故 $C(m)\equiv I$，$f([m])=I$。
这里需要较小的 $M$ 自身的稠密性。由[联合标架交核 (C79.4) 与 (C79.16)](appendix-a-rational-observer-frames.md#ou-rational-frame-c79-joint-record)
及[实稠密性证明 (C79.41)](appendix-a-rational-observer-frames.md#ou-rational-frame-readout-limits)，(31) 中这个 $M$ 在实单位球 $S^3$ 中稠密。
该证明使用 $t\in2\mathbb Z_{(2)}$ 的 $(1-t^2+2te)/(1+t^2)$，$e=i,j,k$，以及 $-1$，
用实际 $M$ 元素逼近三个圆因子后取有限乘积，包含分量为零时的相位选择。
仅知三个有理坐标圆生成的群稠密，或其正规包（对齐标架核 $N$）的各陪集稠密，并不能推出这一步。

现在任取 $w\in W$，由 $f|_O$ 选 $[o]\in O$ 使 $f([o])=w$，其中 $o$ 为非零有理代表。
由乘法性，

$$
\{[om]:m\in M\}\subseteq f^{-1}(w).
\tag{32}
$$

左边全是有理射线。其实单位代表为 $(o/\sqrt{\nu(o)})m$，
左乘这个固定的实单位四元数是 $S^3$ 的正交自同胚，故这些代表仍稠密。
这也适用于 $o=1+i$ 等非平方范数的代表。射影化并用 (13)，可知偶、奇两个轨道中的每条标签纤维都在 $X$ 中稠密，
能逼近任意有理射线。
任给 $p$，取 $w\ne f(p)$，由 (32) 有同属该异标签纤维的有理点趋于 $p$。由 (16) 得

$$
\rho^o_f(p)=\rho^c_f(p)=0\qquad(p\in P).
\tag{33}
$$

两个零半径球都有效，任一正半径均失败。这里没有假定 $f$ 连续，也没有将算术标签传过实极限。

### 用原生词和实际源点区分记录 {#ou-native-angular-factors}

先看[原字母的两个见证](appendix-a-rational-native-word-equality.md#ou-rational-native-word-equality-comparison)。

- 每个[最小九状态映射](appendix-a-rational-equivariant-set-records.md#ou-set-record-all-maps)在 $A$ 上都取 $*$，
  因为该轨道的稳定子向两因子的投影都是 $A$。依次执行 $(c,c)$ 和 $([u_{++-}],[u^{-1}])$，
  其中 $u^{-1}=u_{---}$。累计因子为 $(u_{++-}u,u^{-1}u)=(i,1)$。
  在 $[1]$ 处，二字词输出 $[i]$，空词输出 $[1]$，记录却相同。
- 在 $p_0=[1+2i]$ 处，地址 $30030$ 的单字母 $(c,c)$ 给出 $p_0'=[1+2j]$，
  空词仍给 $p_0$，两射线不同。(29) 的 $j,k$ 块为
  $\frac15\left(\begin{smallmatrix}-3&-4\\4&-3\end{smallmatrix}\right)$，模四为单位矩阵，
  且 $i$ 固定，故 $f(p_0)=I$。由共轭得 $f(p_0')=I$。

因此这些旧映射都不满足 (4)。甚至把九状态映射与 $f$ 合在一起也分不开 $p_0,p_0'$，
因为[九状态参数式 (24)](appendix-a-rational-native-word-equality.md#ou-native-word-equality-nine)在二阶类型上只允许 $*$。
对满射等变映射，记 $R_\psi$ 为同标签关系。
[源交换因子判据 (F1)–(F2)](appendix-a-rational-native-word-equality.md#ou-native-word-equality-factors)给出

$$
R_\pi\subseteq R_\psi
\quad\Longleftrightarrow\quad
\text{存在 }\beta\text{ 使 }\beta\pi=\psi.
\tag{34}
$$

向右定义 $\beta(\pi(x))=\psi(x)$，包含关系保证良定义，两满射和等变性给出唯一、满射且等变的因子。
向左只须对相等的 $\pi$ 值施以 $\beta$。刚才两对见证都在单个源轨道内，必被任一容许记录分开，
所以旧映射都不能确定容许记录。

反向要看[实际分配的轨道和对齐参数](appendix-a-rational-native-word-equality.md#ou-native-word-equality-old-factors)。
该页 (25) 给出最小记录确定指定九状态映射的充要条件，确有相容的九状态族。
但 (27) 中的两个源轨道同为 $3+$，在最小记录中必须覆盖同一传递目标轨道。
等变因子只能把它送入一个轨道，不能分别给出 $L,R$ 两种标签。
因此这两个固定关系各自与每个最小容许关系不可比较。

对 $f$，再取 $q_0=p_0s=[-1+3i]$。
两基点 $p_0,q_0$ 都与 $[i]$ 交换，将 $j$ 分别送到 $(-3j+4k)/5$、$(-4j-3k)/5$，
这两个像的射线都不在 $A$ 中，故两基点均不正规化 $A$。
由 (10)，两稳定子都含有 $([i],[i])$，阶为偶数，又排除了十二阶，六种类型中只剩二阶。
因此两稳定子都恰为 $H_2$。
范数平方类五和十不同，且 $f(p_0)=I$ 为偶，$f(q_0)=f(s)$ 为奇。
对任一最小记录，两像都在唯一的二阶类型轨道中，故可取 $g\in E$ 使 $g\pi(p_0)=\pi(q_0)$。
于是 $\pi(gp_0)=\pi(q_0)$ 而 $f(gp_0)$ 仍为偶。这给出反向不包含的实际源点对，
证明 $R_f$ 与每个最小容许关系也不可比较。

最后，$Y_9$ 的不动点在 $W$ 中没有可能的等变像，因为非单位纯左平移无不动点。
反过来，把 $A$ 与 $f(A)$ 识别，由 $A\triangleleft W$，$w\in W$ 的稳定子为
$\{(wbw^{-1},b):b\in A\}$，两投影都是 $A$，故在 $Y_9$ 中只固定 $*$。
所以 $W\to Y_9$ 的等变映射只能恒为 $*$，不能满射。
这给出[九状态与堆关系本身的不可比较性](appendix-a-rational-equivariant-set-records.md#ou-set-record-heap-incomparable)。
类数和局部半径的大小都不足以判定 (34)。

## 有限高度和十二参考读数的适用范围 {#ou-native-angular-height}

另一种正间距来自对输入的外加限制。沿用[有限高度页的定义](appendix-a-rational-height-separation.md#ou-rational-height-setting)，
在 (31) 的有符号 $G$ 上以固定基取

$$
\begin{aligned}
h(q)&=\min\{n\in\mathbb Z_{>0}:nq\in\mathbb Z^4\},\\
S_H&=\{[q]:q\in G,\ h(q)\le H\},\qquad H\in\mathbb Z_{\ge1}.
\end{aligned}
\tag{35}
$$

此处的射线只识别单位代表的两个符号，标签为 $qM$ 或 $qN'$。
倾斜标架核 $N'=(1+i+j)N(1+i+j)^{-1}$ 与联合核 $M$ 都含 $\pm1$。
在这个单位域上 $\operatorname{Re}(\bar q r)=q\cdot r$，故由 (13)，

$$
\delta_{\mathrm{old}}([q],[r])
=\sqrt{1-\operatorname{Re}(\bar q r)^2}=\sin d([q],[r]).
\tag{36}
$$

对 $J=M,N'$，令 $\Delta_J(H)$ 为 $S_H$ 中异 $J$ 标签端点对的最小 $\delta_{\mathrm{old}}$。
[分离界、取等高度和完整极限](appendix-a-rational-height-separation.md#ou-rational-height-result)给出

$$
\Delta_J(H)\ge\frac{\sqrt{2H^2-1}}{H^2},\qquad
\lim_{H\to\infty,\ H\in\mathbb Z}H\Delta_J(H)=\sqrt2.
$$

对异标签对 $q=a/d_1,r=b/d_2$，其中 $a,b$ 为整数向量、$d_1,d_2$ 为最小分母，
[间距达到下界](appendix-a-rational-height-separation.md#ou-rational-height-gap)恰要求 $d_1=d_2=H$ 且 $|a\cdot b|=H^2-1$。
[有理见证](appendix-a-rational-height-separation.md#ou-rational-height-witnesses)在每个 $H=2n^2+1$（整数 $n\ge0$）都取等。
极限沿全部整数高度成立。

用 $A$ 的十二条带标签射线作等权参考，取单位提升 $v$、同一标定偏置 $A_0$ 和正增益 $D>0$。
对读数 $F(q)_v=A_0+D\operatorname{Re}(\bar q v)^2$，
[十二参考恒等式 (24)–(25)](appendix-a-rational-height-separation.md#ou-rational-height-rms)与 (36) 给出

$$
\|F(q)-F(r)\|_{\mathrm{RMS}}
=\frac{D}{\sqrt6}\sin d([q],[r]).
\tag{37}
$$

均方根取十二个差值平方的平均再开方，偏置相消。
这里比较端点的完整数值表，没有给一个算术标签指定唯一的数值表。
在任意 $\mathbb R^{12}$ 报告、闭误差半径 $\varepsilon\ge0$ 下，真实端点和所有候选都在 $S_H$ 时，
[普适唯一标签恢复](appendix-a-rational-height-separation.md#ou-rational-height-decoding)恰要求
$2\varepsilon<(D/\sqrt6)\Delta_J(H)$。
严格不等式由三角不等式保证异标签不能同时拟合。等号及以上时，取最近异标签对的两张表的中点即有歧义。

已知按 (3) 执行的词 $g$ 后，真实端点和候选必须一起转到[精确像域 (37)–(40)](appendix-a-rational-height-separation.md#ou-rational-height-native)，

$$
S_H^g=g(S_H)=\{[x]:x\in G,\ h(L_W^{-1}xR_W)\le H\}.
\tag{38}
$$

这是对原像取高度，因逆变换仍在 $G$ 上，且独立换号仅使原像换号。
两核在 $G$ 中正规，所以词双射地迁移标签。它又等距地置换参考射线，故异标签最小距离和闭报告判据都保持。
一般不能用原集合代替像域。例如地址 $30$ 把 $1$ 送到 $u^2$，最小分母从一变为二。
这些高度约定不扩展到 (1) 的任意代表。

回到[标架页的记录选择](appendix-a-rational-observer-frames.md#ou-rational-frame-readout-decision)，
有符号 $G$ 上的十二类忠实堆商保留射影原生词变换，四十八类记录保留全部标架观察。
在 $P$ 上，[全局忠实集合记录](appendix-a-rational-equivariant-set-records.md#ou-set-record-minimum)最少九类，逐输入要求 (4) 最少 336 类。
若要求保持 $xy^{-1}z$，[最大正规核定理 (U3)–(U5)](appendix-a-rational-minimum-kernel-uniqueness.md#ou-minimum-kernel-statement)
才给出每个抽象正规核 $L\triangleleft P$ 的判据，包括无限指数情形。
作用忠实当且仅当 $L\cap A=1$，等价于 $L\subseteq L_*=\ker f$。
此时每个商都唯一地通过源交换堆映射满射到 $W$，有限商的大小为 $24[L_*:L]$，恰在 $L=L_*$ 时为 24。
[精确延拓](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-boundaries)有符号 $M$ 或奇分母单位子群 $R=G\cap\mathbb Z_{(2)}^4$ 的关系，
最少分别为 192 类和六类。三十六类算子投影和 288 阶有符号算子群计数的是算子。
上述正规核定理没有参与角半径的证明。

本页为手工书面论证。射影角和离散相等性是这里选定的数学条件，未将单条 Hopf 轴的夹角、钟或仪器误差认作 (5)。
原生字母立方已给恒等变换，保留 (4) 不恢复词历史。
符号消歧、有序实缝合和物理采集各有独立条件。堆律和其他 Omega 公理只在相应假设下使用，
物理诠释仍须另给 `MODEL` 前提。已证经典 RH 和 Dirichlet GRH 保留各自的算术与公理范围，本角度论证不使用它们。
