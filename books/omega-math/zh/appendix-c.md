# 附录 C 有限迹精度与单谱证书

[第十五章](ch15-rational-hecke-ramanujan-spectrum.md#rem-ch15-independent-rh-routes)区分了两件事：已知维数时，前若干阶精确迹能否唯一确定谱；带误差的同样数据能否排除重根。本附录给出第二问的正向证书。机制很具体：先把每个迹的误差传到特征多项式系数，再在每个候选根两侧保住相反符号。全部论证均为手工推导，不是新增的 Lean 验证；有限有理算例也不涉及实际 ζ 零点。

## C.1 保留非线性项的 Newton 误差传播 {#sec-om-appc-newton-errors}

设 $d\ge1$，$P(x)=\sum_{k=0}^dc_kx^{d-k}$ 为实首一多项式，$c_0=1$。其前 $d$ 个幂和记为 $p_i$；对于自伴 $d\times d$ 矩阵的特征多项式，$p_i=\operatorname{Tr}(A^i)$，特征值按重数计。Newton 恒等式给出

$$
k c_k=-\sum_{i=1}^k p_i c_{k-i},\qquad 1\le k\le d.
$$

给定实数报告 $\widehat p_i$ 与经独立保证的误差界 $|p_i-\widehat p_i|\le\varepsilon_i$，其中 $\varepsilon_i\ge0$。用相同递推从 $\widehat c_0=1$ 算出 $\widehat c_k$，再定义

$$
\begin{aligned}
B_0&=1,& B_k&=\frac1k\sum_{i=1}^k\varepsilon_iB_{k-i},\\
E_0&=0,& E_k&=\sum_{j=1}^k|\widehat c_{k-j}|B_j,\qquad 1\le k\le d,\\
\widehat P(x)&=\sum_{k=0}^d\widehat c_kx^{d-k},&
F(x)&=\sum_{k=1}^dE_k|x|^{d-k}.
\end{aligned}
$$

于是 $B_k,E_k\ge0$，且

$$
|c_k-\widehat c_k|\le E_k,\qquad
|P(x)-\widehat P(x)|\le F(x).
$$

**证明。** 置 $\delta_i=p_i-\widehat p_i$，并由 $D_0=1$、$kD_k=-\sum_{i=1}^k\delta_iD_{k-i}$ 定义 $D_k$。归纳与三角不等式给出 $|D_k|\le B_k$。有限卷积满足

$$
c_k=\sum_{j=0}^k\widehat c_{k-j}D_j.
$$

事实上，将右侧记为 $C_k$，在 $kC_k$ 中拆成 $k=(k-j)+j$，分别代入 $\widehat c$ 和 $D$ 的递推，再重排有限和，便得 $kC_k=-\sum_{i=1}^k(\widehat p_i+\delta_i)C_{k-i}$。由 $C_0=1$ 和三角递推的唯一性，$C_k=c_k$。减去卷积的 $j=0$ 项即得系数界；代入多项式再用三角不等式即得求值界。在 $x=0$ 处，常数项仍按多项式的通常约定取值。

误差并未被一阶近似替代。例如

$$
E_1=\varepsilon_1,\qquad
E_2=|\widehat c_1|\varepsilon_1+
\frac{\varepsilon_1^2+\varepsilon_2}{2}.
$$

取 $\widehat c_1=\widehat c_2=0$、$\delta_1=\varepsilon_1$、$\delta_2=0$，系数误差恰为 $\varepsilon_1^2/2$；丢掉该项就会失去一般系数界。有理报告、有理误差界与有理求值点只需有限次有理运算和比较。

## C.2 从严格符号护栏到简单实根 {#sec-om-appc-sign-certificate}

选 $d$ 个区间 $(l_j,r_j)$，满足 $l_j<r_j$ 且 $r_j\le l_{j+1}$，要求每个区间的报告多项式满足

$$
\widehat P(l_j)\widehat P(r_j)<0,\qquad
|\widehat P(l_j)|>F(l_j),\qquad
|\widehat P(r_j)|>F(r_j).
$$

求值界保证真实 $P$ 在每个端点与 $\widehat P$ 同号。介值定理在每个开区间给出一个根；区间内部互不相交，故得到 $d$ 个不同实根。首一 $d$ 次多项式按重数至多有 $d$ 个根，因此这些根穷尽全部根，每个重数均为一。这一步同时证明实根性，不预先假定它。若 $r_j<l_{j+1}$，则相应根还满足 $\lambda_{j+1}-\lambda_j>l_{j+1}-r_j$；端点相接足以证明单重，但只给出零的数值间隙下界。已知次数和完整的 $d$ 个区间不可省略。

**一个有理算例。** 取

$$
\begin{aligned}
Q(x)&=(x-2)^2(x-4)+\frac9{256},\\
(p_1,p_2,p_3)&=\left(8,24,\frac{20453}{256}\right),
\qquad \varepsilon=\frac9{1392512}.
\end{aligned}
$$

任意满足 $|\widehat p_i-p_i|\le\varepsilon$ 的报告，在声明误差界 $\varepsilon_i=\varepsilon$ 时，都会在以下三个区间通过证书：

$$
\left(\frac74,\frac{31}{16}\right),\qquad
\left(\frac{33}{16},\frac94\right),\qquad
\left(\frac{15}4,\frac{17}4\right).
$$

下面的统一估计给出可手算的核验。该例可取 $H=46$、$X=17/4$、$C=H(X^2+2X+3)=10879/8$。六个端点上 $Q$ 的绝对值依次为 $27/256,111/4096,113/4096,19/256,187/256,333/256$，均大于 $2\varepsilon C$；符号依次为负、正、正、负、负、正。因此三根均正且单重，前两根间隙严格大于 $1/8$。这是有限合成谱的算例。

**为什么分离谱总有足够精度？** 若 $0\le\varepsilon_i\le\varepsilon\le1$，将 $B_0=1$ 单独保留，归纳给出

$$
kB_k\le\varepsilon\bigl(1+(k-1)\varepsilon\bigr)\le k\varepsilon,
\qquad E_k\le\varepsilon\sum_{j=0}^{k-1}|\widehat c_j|.
$$

对固定的单实根多项式 $P$，选有理隔离区间，使端点均非根。置 $H_0=\sum_{k=0}^d|c_k|$ 和 $C_0(x)=H_0\sum_{k=1}^d k|x|^{d-k}$。把真实数据作为递推中心，上界反向应用于报告，得到 $|\widehat c_k|\le|c_k|+\varepsilon\sum_{j<k}|c_j|\le H_0$。因此实际求值误差和报告算出的 $F(x)$ 都不超过 $\varepsilon C_0(x)$。只要所有端点满足 $2\varepsilon C_0(x)<|P(x)|$，报告符号就正确，且报告值的绝对值严格大于 $F(x)$。有限个非零端点裕量保证存在这样的正精度。证书本身只用报告和声明的误差界；这里的真实系数只是完备性证明的工具，不是额外隐藏输入。

## C.3 孤立双根附近的平方谱隙精度 {#sec-om-appc-gap-precision}

沿用第十五章的 $P(x)=(x-a)^2R(x)$、$Q_t=P-\sigma t$、$\sigma=\operatorname{sign}R(a)$ 以及互不相交的半径 $\eta$ 邻域、外端点集 $G$、正数 $\tau,m,M$。令 $c_k(P)$ 为 $P$ 的系数，并取

$$
\begin{aligned}
H&=1+\sum_{k=0}^d|c_k(P)|,&
X&=\max\left(1,\max_{x\in G}|x|\right),\\
C&=H\sum_{k=1}^d kX^{d-k}>0,&
r(t)&=\sqrt{\frac{t}{4M}}.
\end{aligned}
$$

设 $0<t<\min(1,\tau/2)$。由 $\tau\le M\eta^2$ 得 $r(t)<\eta$。在中央邻域 $R$ 的符号为 $\sigma$，且 $m\le|R|\le M$；故两个内护栏满足

$$
\sigma Q_t(a\pm r(t))=r(t)^2|R(a\pm r(t))|-t\le-\frac{3t}{4}.
$$

外护栏保留 $P$ 的符号，且 $|Q_t(x)|\ge\tau-t>t$。按从左到右的顺序采用 $(a-\eta,a-r(t))$、$(a+r(t),a+\eta)$ 和各个 $(b_i-\eta,b_i+\eta)$。所有护栏的绝对值至多为 $X$，真实函数值的绝对值至少为 $3t/4$，而 $Q_t$ 的系数绝对值之和至多为 $H$。

假设报告的前 $d$ 个迹各自误差至多为同一个 $\varepsilon$，并声明相同误差界，其中

$$
0\le\varepsilon\le\frac{t}{4C}.
$$

由上一节的估计，实际求值误差和证书的 $F$ 均至多为 $\varepsilon C\le t/4$。于是每个报告端点符号正确，且 $|\widehat P|\ge t/2>F$，所以**每份**这样的报告都会通过证书，认证的中央间隙大于 $2r(t)=\sqrt{t/M}$。实际间隙满足第十五章的 $2\sqrt{t/M}\le g(t)\le2\sqrt{t/m}$。因此充分精度半径 $t/(4C)$ 至少为 $mg(t)^2/(16C)$；另一方面，半径达到 $dt/2$ 时，简单谱与重谱的中点报告已对两者都相容，且 $dt/2\le dMg(t)^2/8$。沿这条固定的孤立碰撞族，可保证所有报告均可认证的精度半径与 $g(t)^2$ 同阶，常数不依赖 $t$。这不求解整个迹空间中最近碰撞的位置，也不优化常数或处理多簇同时碰撞。

还须区分另一种量词：固定报告恰为 $Q_t$ 的精确迹，只允许第 $d$ 个迹带误差，较低阶迹完全精确。此时 $E_k=0$ 对 $k<d$ 成立，且 $E_d=\varepsilon_d/d$。使用外护栏与共同中央护栏 $a$，当 $\varepsilon_d<dt$ 时即可认证单重；当 $\varepsilon_d=dt$ 时，重根多项式 $P$ 已相容，故此受限切片的阈值严格且精确。$dt/2$ 则属于可能位于两种真实谱中间的共同报告，不能混用两种报告约定。

这些证书连接的是有限迹、系数误差与有限谱间隙。推广到算术零点仍需保重数的谱对应、完整维数和实际迹误差的独立证明。它们既不构造 ζ 的谱算子，也不解决零点单重性开放问题。

## C.4 对称性重数与逐因子单重性 {#sec-om-appc-symmetry-multiplicity}

上面的证书检验某个指定算子的谱。当算子与非阿贝尔对称性可交换时，全谱与表示重数空间上的谱回答不同的单重性问题。以下有限论证均为手工证明；算术比较保留局部解析假设。

**两类循环探针。** 设有限群 $G$ 酉作用于非零有限维复希尔伯特空间 $H$，自伴算子 $A$ 与此作用可交换。按互不等价的复不可约表示分解，Schur 引理给出

$$
H=\bigoplus_\chi V_\chi\otimes M_\chi,\qquad
U(g)=\bigoplus_\chi U_\chi(g)\otimes I,\qquad
A=\bigoplus_\chi I\otimes B_\chi.
$$

这里 $d_\chi=\dim V_\chi$，各 $B_\chi$ 自伴，$n_{\chi,\gamma}$ 是其 $\gamma$ 本征空间的维数，允许为零。全空间的 $\gamma$ 本征空间维数为 $m_\gamma=\sum_\chi d_\chi n_{\chi,\gamma}$。对自由选择的种子 $b_1,\ldots,b_q$，区分 $A^k b_j$ 与 $U(g)A^k b_j$ 的张成空间，两者都包含 $k=0$。使其张成全空间所需的最少种子数分别为

$$
q_A=\max_\gamma\sum_\chi d_\chi n_{\chi,\gamma},\qquad
q_{G,A}=\max_{\chi,\gamma}\left\lceil\frac{n_{\chi,\gamma}}{d_\chi}\right\rceil.
$$

对第一式，投影到完整本征空间后只剩至多 $q$ 个种子的投影。反过来，为每个本征空间选基，将各列表用零补齐到 $q_A$ 项，再把各本征值下的第 $j$ 项相加作为 $b_j$。$A$ 的 Lagrange 多项式逐个隔离本征空间，恢复全部所选基向量。这同时证明必要性和可达性，并在求和中保留不同表示扇区的本征值相撞。

对第二式，把每个种子在 $V_\chi\otimes E_{\chi,\gamma}$ 上的分量写成 $\sum_{a=1}^{d_\chi}e_a\otimes w_{j,a}$。群平移及 $A$ 的幂都不能离开 $V_\chi\otimes\operatorname{span}\{w_{j,a}\}$，所以张成全块要求 $n_{\chi,\gamma}\le qd_\chi$。为达到此界，将各 $E_{\chi,\gamma}$ 的基分成 $q$ 份，每份至多 $d_\chi$ 项，用作这些系数向量。中心投影 $Q_\chi=(d_\chi/|G|)\sum_g\overline{\chi(g)}U(g)$ 隔离 $\chi$，Lagrange 投影隔离 $\gamma$。矩阵系数正交性给出不可约酉块上的全部矩阵单位：

$$
\frac{d_\chi}{|G|}\sum_{g\in G}
 \overline{U_\chi(g)_{ab}}\,U_\chi(g)=E_{ab}.
$$

施加 $E_{ra}$ 即恢复每个 $e_r\otimes w_{j,a}$，证明张成性及最小值。这是对所选复种子的有限维存在性结论，不声称无限谱实现或带噪恢复。单个群轨道种子只要求 $n_{\chi,\gamma}\le d_\chi$，当 $d_\chi>1$ 时仍允许 $B_\chi$ 有重本征值。每个 $B_\chi$ 的普通循环性是逐因子单重性的一个有限充分检验。整个 $A$ 的普通循环性则要求 $m_\gamma=1$，连对称性强制的重数也会排除。

**两枚显式的 $S_3$ 算子。** 在 $\mathbb C[S_3]$ 上，取左平移 $L_g\delta_h=\delta_{gh}$ 与右平移 $R_g\delta_h=\delta_{hg^{-1}}$，二者可交换。令 $u=(12)$、$v=(23)$、$w=(13)$，置

$$
A=R_u+2R_v,\qquad C=R_u+R_v+R_w.
$$

两者都是与全部 $L_g$ 可交换的自伴整数矩阵。正则表示的平凡与符号扇区各出现一次，二维标准表示出现两次。在标准重数空间上，$u,v$ 为对合，$uv$ 是三循环，故 $uv+(uv)^{-1}=-I$。于是 $(u+2v)^2=3I$，且其迹为零。此重数空间上的本征值为 $\sqrt3,-\sqrt3$，各一次；平凡与符号值为 $3,-3$。对 $C$，中心的换位类和在三个不可约表示上的标量依次为 $3,-3,0$，其中标准标量为 $3\chi_{\mathrm{std}}((12))/2=0$。因此

$$
\begin{aligned}
\det(xI-A)&=(x^2-9)(x^2-3)^2,& q_A&=2,\\
\det(xI-C)&=x^4(x^2-9),& q_C&=4.
\end{aligned}
$$

两种情况下，$\delta_1$ 的群轨道都张成全空间，因为 $L_g\delta_1=\delta_g$。然而 $A$ 的标准重数算子具有单谱，$C$ 的则是二维空间上的零算子。因此，单个群轨道探针既不能区分因子单重性，也不能区分普通种子数。这里没有使用极限或舍入论证。

**全部普通迹也会丢失因子标签（手工推导）。** 上面两枚算子的完整特征多项式不同。现在仍在同一个左正则表示上，令 $c=(123)$，定义

$$
Q=\frac{2I-R_c-R_{c^{-1}}}{3},\qquad
X=Q(I+R_u),\qquad Y=2(I-Q).
$$

$R_c+R_{c^{-1}}$ 是中心类和，在平凡与符号表示上取值 $2$，在标准表示上为 $-I$。因此 $Q$ 正是秩四的标准等型正交投影。它与自伴对合 $R_u$ 可交换，故 $X,Y$ 都是有理自伴半正定矩阵，且与全部左平移可交换。标准重数空间上的 $R_u$ 本征值为 $1,-1$，所以 $X$ 的三个扇区依次为 $0,0,\{0,2\}$，$Y$ 的则为 $2,2,\{0,0\}$。计入标准表示维数二后，两者的完整谱都是 $\{0,0,0,0,2,2\}$。于是

$$
\begin{aligned}
\det(xI-X)&=\det(xI-Y)=x^4(x-2)^2,\\
\operatorname{Tr}(X^k)&=\operatorname{Tr}(Y^k)=2^{k+1}\quad(k\ge1).
\end{aligned}
$$

在 $k=0$ 时两迹均为 $6$，按算子零次幂为恒等算子解释。$X$ 的标准重数块具有单谱，$Y$ 的标准重数块却有二重本征值。这个信息障碍在已知严格正谱下界时仍成立：对有理数 $\alpha,\beta>0$，置 $X_\alpha=\alpha I+\beta X$、$Y_\alpha=\alpha I+\beta Y$。两者的完整谱均为四重的 $\alpha$ 与二重的 $\alpha+2\beta$，而标准重数块分别是 $\{\alpha,\alpha+2\beta\}$ 与 $\{\alpha,\alpha\}$。故对任意 $Z\in\{X_\alpha,Y_\alpha\}$，

$$
\begin{aligned}
\operatorname{Tr}(Z^k)&=4\alpha^k+2(\alpha+2\beta)^k\quad(k\ge0),\\
\operatorname{Tr}(e^{-tZ})&=4e^{-t\alpha}+2e^{-t(\alpha+2\beta)},\\
\operatorname{Tr}(zI-Z)^{-1}&=\frac4{z-\alpha}+\frac2{z-\alpha-2\beta}.
\end{aligned}
$$

最后一式要求 $z$ 不在谱上；热迹式对实数 $t$ 成立。因而连完整热迹或计数重数的预解迹也无法区分两种因子单重性。问题在表示标签丢失，不在截断或舍入。

**用字符分辨的迹恢复重数块。** 对本节已给定的有限维分解，令 $p_{\chi,k}=\operatorname{Tr}(B_\chi^k)$、$T_k(g)=\operatorname{Tr}(U(g)A^k)$。张量积与直和的迹公式给出 $T_k(g)=\sum_\chi\chi(g)p_{\chi,k}$。乘以共轭字符并在群上平均，字符正交性立即给出

$$
p_{\chi,k}=\frac1{|G|}\sum_{g\in G}\overline{\chi(g)}T_k(g)
=\frac{\operatorname{Tr}(Q_\chi A^k)}{d_\chi}\qquad(k\ge0).
$$

这里使用前面定义的中心投影 $Q_\chi$。等型投影迹包含表示维数的倍数；在 $k=0$ 时，左端是 $\dim M_\chi$，投影迹则是 $d_\chi\dim M_\chi$。若按共轭类代表求和，仍须乘各类大小，不能等权平均。

对 $S_3$ 正则表示，令 $E_k=T_k(e)$、$F_k=T_k(u)$、$C_k=T_k(c)$，并以 $a,b$ 表示两个一维扇区的本征值，以 $w_k=\operatorname{Tr}(B_{\mathrm{std}}^k)$ 表示标准重数块的矩。三类大小为 $1,3,2$，平凡、符号和标准字符分别为 $(1,1,1)$、$(1,-1,1)$、$(2,0,-1)$，所以

$$
\begin{aligned}
E_k&=a^k+b^k+2w_k,&F_k&=a^k-b^k,&C_k&=a^k+b^k-w_k,\\
w_k&=\frac{E_k-C_k}{3},&a^k&=\frac{E_k+2C_k+3F_k}{6},&b^k&=\frac{E_k+2C_k-3F_k}{6}.
\end{aligned}
$$

$k=0$ 仍按恒等算子处理，得到 $w_0=2$ 及两个一维块的矩各为 $1$。若标准块的实本征值为 $r,s$，则

$$
6(E_2-C_2)-(E_1-C_1)^2
=9(2w_2-w_1^2)=9(r-s)^2.
$$

严格正性因此恰好检测这个二维块的单谱；对于更大维数，仅有方差严格为正不足以证明单重性。对上述 $X,Y$，当 $k\ge1$ 时恒等类迹均为 $2^{k+1}$，换位类迹均为零，但三循环类迹分别为 $-2^k$ 与 $2^{k+1}$。代入判据分别得到 $36$ 和 $0$。恒等类与三循环类的前两阶矩足以区分这个标准块，全部普通迹却不足；这不声称任意预先线性组合的测量也需要两个通道，因投影加权通道 $\operatorname{Tr}(QA^k)/2$ 已直接给出 $w_k$。

两枚算子的有标签行列式分解为

$$
\begin{aligned}
X:&\quad x\cdot x\cdot[x(x-2)]^2,\\
Y:&\quad(x-2)\cdot(x-2)\cdot[x^2]^2.
\end{aligned}
$$

两乘积在零处的阶数都为四，标准因子的阶数却分别为一与二。所有因子都是多项式，没有极点消去。这说明全纯性与不消去本身仍不能从乘积恢复因子标签。这些是有限行列式因子，不是实际 Artin $L$ 函数；以下算术比较必须另给保留重数的对应、正确归一化、定义域、收敛性及完整误差。这组有限手工证明没有构造算术谱实现，也没有证明任何 ζ 零点单重。

**究竟是哪种算术重数？** 设 $K/\mathbb Q$ 是群为 $G$ 的有限伽罗瓦扩张，$J\le G$，置 $F=K^J$。Artin 形式化中，此不动域的指数为

$$
\zeta_F(s)=\prod_\chi L(s,\chi)^{a_\chi},\qquad
 a_\chi=\dim V_\chi^J.
$$

这些权来自置换表示 $\mathbb C[G/J]$：Frobenius 互反律给出其不可约重数 $a_\chi$。在每个非分歧素数处，Frobenius 在陪集上的循环长度就是剩余次数。因此行列式 Euler 因子正是戴德金 Euler 因子，不可约分解给出所示指数。在分歧素数处，Artin 因子采用惯性不变空间。即使比较时省去这有限多个因子，它们在 $\operatorname{Re}s>0$ 内也全纯且非零：其 Frobenius 本征值为单位根，而 $|p^{-s}|<1$。因此，在共同连通域上给定亚纯延拓并应用恒等定理以后，非分歧行列式比较就足以支持以下局部阶数计算；完整 Artin 形式化也包括分歧因子。

固定开临界带内的 $s_0$，假设这些延拓具有非零亚纯芽，且有限阶数为 $\nu_\chi$。将各芽写成 $(s-s_0)^{\nu_\chi}$ 乘以全纯单位，得到

$$
\operatorname{ord}_{s_0}\zeta_F=\sum_\chi a_\chi\nu_\chi.
$$

负阶数表示极点。若各因子在此全纯，则阶数非负，因子零点的贡献不会被消去。没有这个假设，仅凭加权阶数恒等式不能传递零点定位：权 $(1,1,2)$ 与阶数 $(-2,0,1)$ 的加权和为零。芽 $t^{-2},1,t$ 直接展示这种消去的代数机制，并非 Artin 反例。

对 $S_3$，在恒等、换位和三循环共轭类上的字符分别为 $(1,1,1)$、$(1,-1,1)$ 与 $(2,0,-1)$。伽罗瓦闭包的权为 $(1,1,2)$；非正规三次不动域的 $J$ 阶数为二，$a_\chi=(d_\chi+\chi((12)))/2$，给出 $(1,0,1)$。因此

$$
\zeta_K=\zeta L_{\mathrm{sgn}}L_{\mathrm{std}}^2,\qquad
\zeta_F=\zeta L_{\mathrm{std}}.
$$

若 $L_{\mathrm{std}}$ 在 $s_0$ 有单重零点，而其余因子在此全纯且非零，则这两个戴德金函数的阶数恰为 $2$ 和 $1$。这项条件比较没有展示实际算术零点，说明逐个本原因子单重与戴德金乘积单重是不同的问题。谱路线必须先识别正确的重数空间并保留算术阶数，才能应用有限证书。对称性计算与 Artin 分解都没有提供缺失的全纯性、一般零点定位或逐因子单重性结果。第十五章的 ζ 零点单重性问题仍然开放。
