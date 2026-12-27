# 附录 C 有限迹精度与单谱证书

[第十五章](ch15-rational-hecke-ramanujan-spectrum.md#rem-ch15-independent-rh-routes)区分了两件事：已知维数时，前若干阶精确迹能否唯一确定谱；带误差的同样数据能否排除重根。本附录给出第二问的正向证书。机制很具体：先把每个迹的误差传到特征多项式系数，再在每个候选根两侧保住相反符号。除逐处给出的冻结引用外，全部论证均为手工推导，不是新增的 Lean 验证；有限有理算例也不涉及实际 ζ 零点。其中只用 `OmegaInit` 与 `OmegaMath` 的引用，只覆盖各处写明的代数与计数步骤。行列式、差值阵列、两组根的判别式与由三个迹得出的恒等式在任意交换环上成立（载体取在最低宇宙层，即 Lean 中的 `Type`）；误差界、计数阈值、具体的 $S_3$ 矩阵与成对根的例子只涉及整数数据，以及通分后的有理数据。谱的来源、解析估计与实数据下的误差界仍是手工推导。这些引用在严格端的公理记录为 `[]`；官方端在商式行列式、差值阵列、两组根的判别式与由三个迹得出的恒等式上也记为 `[]`，其余各条记有 `propext`。

幂矩之外，[Cauchy 采集专题](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-resolvent-acquisition)比较完整迹 resolvent 与带标签的图读数：总质量作为常数特征行接入 Pick 矩阵，但只有完整计数源才能把满秩读成单重性。[最优固定组](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-optimal-fixed-probes)利用完整单位计数与已知紧支撑，对 $M\ge2$ 由 $\lceil M/2\rceil$ 个精心设计的复读数恢复计数多项式；每个更小的预定组都存在单重／重根歧义。另一个[坏组构造](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-counting-probe-ambiguity)说明较多探针也不保证每个组都好。[聚簇精度证明](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-clustered-resolvent-precision)给出固定高度下匹配的最坏情形 $\Delta^M$ 阶，连接牛顿幂矩反例与 resolvent 读数。完整手工证明、显式分离裕量与真实碰撞源将精确探针数、直接秩证书和带噪单重性区分开来。

相对固定高度，[近实轴标量证书](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-near-real-scalar-certificate)利用正峰与完整发生次数上界，直接证明每个不交窗口恰有一次出现；它不要求预先取得简单参考谱。完整手工论证同时给出单位峰高尺度的容限、真实重根对照与名义探针位置误差，明确缩小高度所增加的采集要求。 [预定上峰网格](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-count-free-grid)进一步在局部认证中去掉计数与源中心输入；另加完整源间距承诺，才能保证每份报告都通过。其完整证明给出匹配的非自适应查询阶及无计数位置登记界，并区分正外部项与带符号误差。 [自适应二分证明](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-adaptive-scalar-certificate)随后只细分未通过窗口，以逐层峰值计费取得更少查询；它严格区分无计数／间距输入的半判定与设计深度下的有限承诺判别，保留定位及完整尾项要求。

[实际 ξ 采集专题](appendix-c-actual-xi-acquisition.md#sec-om-appc-actual-xi-acquisition)随后从已有补偿 ξ 展开、无极点 θ 积分及有理商包围，在数学上供应完整标量。其完整手工证明区分逐查询终止与有限窗口单重性半判定；未提供已实现的评估器或实际零点证书。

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

数据都是有理数时，[系数界](lean:D5/S3/Algebra/NewtonRecursionErrorBounds.coefficient_error_bound)与[求值界](lean:D5/S3/Algebra/NewtonRecursionErrorBounds.value_error_bound)已由 Lean 验证。声明对整数陈述；把 $x$ 乘以公分母 $N$，把 $p_k$、$c_k$ 与它们的界乘以 $N^k$，便归结到这一情形。其中 $B_k$ 只须满足 $kB_k\ge\sum_{i=1}^k\varepsilon_iB_{k-i}$，$\lvert\widehat c_k\rvert$ 也可换成它的任何上界，所以中途允许向上取整。

**证明。** 置 $\delta_i=p_i-\widehat p_i$，并由 $D_0=1$、$kD_k=-\sum_{i=1}^k\delta_iD_{k-i}$ 定义 $D_k$。归纳与三角不等式给出 $|D_k|\le B_k$。有限卷积满足

$$
c_k=\sum_{j=0}^k\widehat c_{k-j}D_j.
$$

事实上，将右侧记为 $C_k$，在 $kC_k$ 中拆成 $k=(k-j)+j$，分别代入 $\widehat c$ 和 $D$ 的递推，再重排有限和，便得 $kC_k=-\sum_{i=1}^k(\widehat p_i+\delta_i)C_{k-i}$。由 $C_0=1$ 和三角递推的唯一性，$C_k=c_k$。减去卷积的 $j=0$ 项即得系数界；代入多项式再用三角不等式即得求值界。在 $x=0$ 处，常数项仍按多项式的通常约定取值。

误差并未被一阶近似替代。[前两阶的界](lean:D5/S3/Algebra/NewtonRecursionErrorBounds.first_two_bounds)是

$$
E_1=\varepsilon_1,\qquad
E_2=|\widehat c_1|\varepsilon_1+
\frac{\varepsilon_1^2+\varepsilon_2}{2}.
$$

取 $\widehat c_1=\widehat c_2=0$、$\delta_1=\varepsilon_1$、$\delta_2=0$，系数误差恰为 $\varepsilon_1^2/2$；丢掉该项就会失去一般系数界。[每一阶的系数界都能取到](lean:D5/S3/Algebra/NewtonRecursionErrorBounds.coefficient_bounds_attained)：报告全为零而真实幂和取 $-\varepsilon_i$ 时，$1\le k\le d$ 的系数误差恰等于 $E_k$；这组数据的多项式不必只有实根。有理报告、有理误差界与有理求值点只需有限次有理运算和比较。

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

**导数核读出同一个碰撞行列式（手工推导）。** 符号护栏通过多项式的取值排除重根；Hermite–Biehler 路线则考察一个复变量核的正性。两者在有限维有精确的秩对应，但内部正性与实边界的单重性必须分开。令 $p$ 为次数 $d\ge1$ 的首一实根多项式，互异实根为 $\lambda_j$，正整数重数为 $m_j$，其中 $1\le j\le r$、$\sum_jm_j=d$。固定 $\varepsilon>0$，置

$$
\begin{aligned}
E(z)&=p(z)+i\varepsilon p'(z),& E^\#(z)&=\overline{E(\bar z)},\\
K_\varepsilon(z,w)&=
\frac{E(z)\overline{E(w)}-E^\#(z)\overline{E^\#(w)}}{2i(\bar w-z)},
&\operatorname{Im}z,\operatorname{Im}w&>0.
\end{aligned}
$$

本段固定这个归一化；采用分母 $2\pi i(\bar w-z)$ 的核需再除以 $\pi$。令 $f_j(z)=p(z)/(z-\lambda_j)$，把它理解为多项式商。展开分子，再用 $p'/p=\sum_jm_j/(z-\lambda_j)$，得到

$$
K_\varepsilon(z,w)=\varepsilon\sum_{j=1}^r m_jf_j(z)\overline{f_j(w)}.
$$

具体地，展开后的分子为 $2i\varepsilon(p'(z)\overline{p(w)}-p(z)\overline{p'(w)})$，而每个对数导数差为 $(\bar w-z)/((z-\lambda_j)(\bar w-\lambda_j))$，恰好约去分母。右端也给出所有实边界取值的多项式延拓。因此每个内部 Gram 矩阵半正定，不需要根单重。

对互异的上半平面点 $z_1,\ldots,z_n$，事实上

$$
\operatorname{rank}(K_\varepsilon(z_a,z_b))_{a,b=1}^n=\min(n,r).
$$

其特征矩阵是 $S_{aj}=f_j(z_a)$，权重 $\varepsilon m_j$ 都正。除去非零行因子 $p(z_a)$，只需计算 $1/(z_a-\lambda_j)$ 的秩。若 $n\le r$，一个消失的行组合给出在全部 $\lambda_j$ 为零的有理函数 $\sum_a c_a/(z_a-x)$；乘以 $\prod_a(z_a-x)$ 后，分子次数至多 $n-1$，却有至少 $n$ 个互异根，所以恒零。在 $x=z_a$ 取值给出每个 $c_a=0$。若 $n\ge r$，对消失的列组合 $\sum_j b_j/(z-\lambda_j)$ 同理：分子次数至多 $r-1$，在所有 $z_a$ 为零，于是各 $b_j=0$。这证明了秩公式。

写 $s_k=\sum_jm_j\lambda_j^k$、$H_d=(s_{a+b})_{0\le a,b<d}$，并取恰好 $d$ 个互异内部采样点。令 $V(z)=\prod_{a<b}(z_b-z_a)$，则精确归一化为

$$
\det(K_\varepsilon(z_a,z_b))_{a,b=1}^d
=\varepsilon^d|V(z)|^2\det H_d.
$$

证明保留重根情形：若 $r<d$，两边的矩阵秩均为 $r$，故行列式均为零。若 $r=d$，所有重数均为一。令 $B$ 的第 $j$ 列为 $f_j$ 在 $1,x,\ldots,x^{d-1}$ 基下的系数，令 $L_{ja}=\lambda_j^a$、$Z_{ba}=z_b^a$，其中 $0\le a<d$。在根上求值得 $LB=\operatorname{diag}(p'(\lambda_j))$。置 $D=\prod_{j<k}(\lambda_k-\lambda_j)^2$；Vandermonde 公式给出 $(\det L)^2=D$，而把每个根差配对得 $\prod_jp'(\lambda_j)=(-1)^{d(d-1)/2}D$，故 $(\det B)^2=D$。由 $S=ZB$、$K=\varepsilon SS^*$ 和 $H_d=L^{\mathsf T}L$ 即得所述等式。

因此已知次数 $d$ 时，单重性等价于 $H_d\succ0$，也等价于任一组 $d$ 个互异内部点的核 Gram 矩阵正定。$d\ge2$ 时，较小的采样规模不能统一替代它：取 $d-1$ 个互异实根，其中一个重复，则每个至多 $d-1$ 点的内部 Gram 矩阵仍正定。对于 $p_h(z)=z^2-h^2$、$\varepsilon=1$，核为 $2(z\bar w+h^2)$；在 $i,2i$ 采样，其行列式与 $\det H_2$ 均为 $4h^2$，而 $h=0$ 时每个单点读数仍严格为正。第十五章的 Newton 接口可先由前 $d$ 个精确迹恢复 $p$，再递推较高矩；此行列式等式没有提出新的带噪采集成本界。

**为何无限维的严格内部正性仍不能排除双零点？** 对任意非零实整函数 $F$，用 $F$ 代替 $p$ 定义同一导数核。其可去的实边界对角线为

$$
K_\varepsilon(x,x)=\varepsilon(F'(x)^2-F(x)F''(x)).
$$

这是对 $\varepsilon(F'(x)F(w)-F(x)F'(w))/(w-x)$ 取极限的结果。若 $F(x)=(x-\lambda)^mg(x)$，其中 $g(\lambda)=c\ne0$，直接微分给出

$$
F'^2-FF''=m(x-\lambda)^{2m-2}g^2
 +(x-\lambda)^{2m}(g'^2-gg'').
$$

边界对角线的零阶数恰为 $2m-2$，首项系数为 $\varepsilon mc^2$。在 $F$ 的实零点处，边界对角线正当且仅当该零点单重。又有

$$
E(z)=(z-\lambda)^{m-1}\bigl((z-\lambda)g(z)
 +i\varepsilon(mg(z)+(z-\lambda)g'(z))\bigr).
$$

括号在 $\lambda$ 不为零，所以 $E$ 与 $E^\#$ 都恰有 $m-1$ 阶零。由于实轴上 $F,F'$ 均为实数，$E$ 在实轴无零点正好等价于 $F$ 的所有实零点单重。若 Hermite–Biehler 的定义还要求这个边界条件，就必须单独验证。

一个完整反例是 $F(z)=\cos^2z$。其每个实零点 $\pi/2+k\pi$ 都是双零点，然而每个规模的互异内部点 Gram 矩阵都严格正定。由 $E(z)=\cos z(\cos z-2i\varepsilon\sin z)$ 展开可得

$$
\begin{aligned}
K_\varepsilon(z,w)
 &=2\varepsilon\cos z\overline{\cos w}
     \frac{\sin(z-\bar w)}{z-\bar w}\\
 &=\varepsilon\cos z\overline{\cos w}
     \int_{-1}^1e^{it(z-\bar w)}\,dt.
\end{aligned}
$$

积分式由指数函数直接积分得到。任意有限 Gram 二次型因而是一个有限指数和的模平方积分，非负。若为零，连续非负被积函数必在整个区间为零。在零点求 $0,\ldots,n-1$ 阶导数，互异 $z_j$ 的 Vandermonde 系统迫使所有指数系数为零；上半平面内 $\cos z_j\ne0$，所以原 Gram 向量也为零。这就证明任意有限规模的严格正定性。特别地，内部有 $|E(z)|^2-|E^\#(z)|^2=4\operatorname{Im}z\,K_\varepsilon(z,z)>0$，但实边界为 $2\varepsilon\cos^2x$，在每个双零点都消失。

这个无限秩反例只检验核正性与边界重数的逻辑关系，不是算术谱实现。对于实际零点，临界线定位与内部正性之后，仍需独立证明边界的非零导数。有限情形也须保留完整次数与满秩条件；接下来精度分析说明接近碰撞时为何不能从严格正性取得统一误差裕量。

**移位相位保留重数（手工推导）。** 核的边界退化也可在实轴上方读取。设非零实整函数由正常收敛的乘积给出：

$$
F(z)=c z^{m_0}e^{-az^2+bz}
 \prod_{\gamma\ne0}[(1-z/\gamma)e^{z/\gamma}]^{m_\gamma},
\qquad \sum_{\gamma\ne0}m_\gamma/\gamma^2<\infty.
$$

这里 $c\ne0$、$b$ 为实数，$a\ge0$，$m_0$ 为非负整数；互异的非零实零点 $\gamma$ 局部有限，重数 $m_\gamma$ 为正整数。乘积本身是假设，不能由有限截断推断。若 $m_0>0$，以下求和也计入原点。对 $x\in\mathbb R$、$h>0$，完整读数为

$$
P_h(x)=-h\operatorname{Im}\frac{F'(x+ih)}{F(x+ih)}
 =2ah^2+\sum_\gamma\frac{m_\gamma h^2}{(x-\gamma)^2+h^2}.
$$

证明须保留尾项。补偿因子的对数导数是 $m_\gamma[1/(z-\gamma)+1/\gamma]=m_\gamma z/[\gamma(z-\gamma)]$；在 $|z|\le M$、$|\gamma|>2M$ 时，其模至多为 $2Mm_\gamma/\gamma^2$。故该级数在零点外局部一致收敛，乘积尾部在那里非零。在稍大无零圆盘上用 Cauchy 公式，可对局部一致的乘积极限求导，再除以非零极限。于是 $F'/F=m_0/z-2az+b+\sum_{\gamma\ne0}m_\gamma[1/(z-\gamma)+1/\gamma]$。实补偿项不贡献虚部，$-2az$ 则给出正项 $2ah^2$，从而得式。有限部分与远尾分开估计也给出固定 $h$ 时的连续性。

在重数为 $m$ 的零点 $\lambda$ 处，

$$
m\le P_h(\lambda)\le m+h^2B_\lambda,\qquad
B_\lambda=2a+\sum_{\gamma\ne\lambda}
 \frac{m_\gamma}{(\lambda-\gamma)^2}<\infty.
$$

该零点贡献恰为 $m$，其余分母至少为 $(\lambda-\gamma)^2$。邻近零点只有有限个且与 $\lambda$ 分离；远尾由 $4m_\gamma/\gamma^2$ 控制，故 $B_\lambda$ 有限。因此 $P_h(\lambda)\to m$；包含该零点的区域若有完整读数上界 $P_h<2$，便排除重零点。丢掉非负尾项能保留下界，却不能提供这种上界证书。

**双峰的锐分辨率。** 两个单位重数零点的中点为 $\mu$、间隙为 $\Delta=2\alpha h$，其中 $\alpha\ge0$。令 $t=(x-\mu)/h$、$\beta=\alpha^2$、$u=t^2$、$q=1+\beta$，其贡献满足

$$
\begin{aligned}
S_\alpha(t)&=\frac1{1+(t-\alpha)^2}+\frac1{1+(t+\alpha)^2}
 =\frac{2(u+q)}{D(u)},\\
D(u)&=u^2+2(1-\beta)u+q^2
 =(u-\beta)^2+2u+2\beta+1>0,\\
\frac{d}{du}\frac{2(u+q)}{D(u)}
 &=\frac{2[4\beta q-(u+q)^2]}{D(u)^2}.
\end{aligned}
$$

导数分子随 $u\ge0$ 严格下降。若 $\beta\le1/3$，最大值在 $u=0$；否则唯一非负变号点为 $u_*=2\sqrt{\beta(1+\beta)}-(1+\beta)>0$。因此取得的全局最大值为

$$
M(\alpha)=
\begin{cases}
2/(1+\alpha^2),&\alpha^2\le1/3,\\
\bigl(1+\sqrt{1+\alpha^{-2}}\bigr)/2,&\alpha^2>1/3.
\end{cases}
$$

第一分支有 $MD(u)-2(u+q)=2u(u+1-3\beta)/q\ge0$，在 $u=0$ 取等；第二分支有 $MD(u)-2(u+q)=M(u-u_*)^2$，在 $u=u_*$ 取等。用 $[\sqrt{\beta(1+\beta)}]^2=\beta(1+\beta)$ 展开即可核对。两分支在 $\beta=1/3$ 同为 $3/2$；$\alpha=0$ 只用第一分支。对 $1<C<2$，$M$ 随 $\alpha$ 从 $2$ 严格下降至极限 $1$。解 $M=C$ 得

$$
\beta_C=
\begin{cases}
2/C-1,&3/2\le C<2,\\
1/[4C(C-1)],&1<C\le3/2,
\end{cases}
\qquad
\begin{aligned}
(\forall t,\ S_\alpha(t)\le C)&\iff\alpha^2\ge\beta_C,\\
(\forall t,\ S_\alpha(t)<C)&\iff\alpha^2>\beta_C.
\end{aligned}
$$

严格版本依赖最大值实际取得。若完整读数在整条实轴上不超过 $C$，非负性便迫使每对互异零点的间隙至少为 $2h\sqrt{\beta_C}$；这只是必要条件，其他项仍可能使上界失败。在有限观察区间中，须确认一个取最大值的位置属于区间，才能使用完整双峰门槛。只测中点一般仅给出 $\beta\ge2/C-1$，当 $C<3/2$ 时严格较弱。

**有限区间的完整证书。** 设有限样点以半径 $r$ 覆盖非空紧区间 $I$。若 $R\ge1$ 且 $(R-1)^2\ge R(r/h)^2$，则 $|x-y|\le r$ 时有 $P_h(x)\le RP_h(y)$。逐原子令 $v=(y-\gamma)/h$、$d=(x-y)/h$；对 $R>1$，分母比较等价于

$$
R[1+(v+d)^2]-(1+v^2)
 =(R-1)\left(v+\frac{Rd}{R-1}\right)^2
 +\frac{(R-1)^2-Rd^2}{R-1}\ge0.
$$

$R=1$ 时条件迫使 $r=0$，结论为等式。对完整非负级数求和，并保留常数 $2ah^2$，即得比较。解二次不等式给出锐因子 $R_{\min}=(\sqrt{4+(r/h)^2}+r/h)^2/4$；当 $1<R<R_{\min}$ 时取 $|d|=r/h$，令平方项为零，就使余项为负；$R=1$、$r>0$ 时，分别在原子中心与距离 $r$ 处求值也给出反例。使用有理数 $R$ 满足条件即可。若完整样点上界为 $P_h(y_j)\le U_j$，且 $R\max_jU_j<2$，则 $I$ 内所有零点单重。

实际求值还须控制分母。若样点处 $|F-X|\le\epsilon$、$|F'-Y|\le\delta$ 且 $|X|>\epsilon$，则

$$
\left|\frac{F'}F-\frac YX\right|
 \le\frac{\delta}{|X|-\epsilon}
 +\frac{|Y|\epsilon}{|X|(|X|-\epsilon)}.
$$

将差写成 $(F'-Y)/F+Y(X-F)/(FX)$，使用 $|F|\ge|X|-\epsilon>0$ 与三角不等式即得。因此 $-h\operatorname{Im}(Y/X)$ 加上右侧的 $h$ 倍可作 $U_j$。完整函数与导数尾项、正分母裕量缺一不可；公式本身不提供实际 $\Xi$ 的求值证书。

在上述乘积类中，$I$ 内所有零点单重，当且仅当存在某个 $h>0$ 使 $\sup_I P_h<2$。为证明存在性，在 $I$ 两侧各扩一单位，列出其中有限个零点。取 $0<\eta<1/3$，小于互异零点最小间隙的三分之一，也小于扩大区间内各重零点到 $I$ 距离的三分之一；空列表不施加限制。这些重零点都在 $I$ 外，距离为正。任意 $x\in I$ 的 $\eta$ 邻域至多有一个零点，且若存在必单重，贡献至多为 $1$；其余有限零点由 $h^2$ 乘以总重数除以 $\eta^2$ 控制。扩大区间外的零点到 $I$ 的距离，其倒数平方可求和：去掉有限部分后，距离至少为 $|\gamma|/2$。故连同高斯项有统一界 $P_h(x)\le1+B_Ih^2$，其中 $B_I<\infty$ 与 $x,h$ 无关。小 $h$ 使它低于某个 $1<C<2$，细网格再使 $RC<2$。逆向由重数下界证明。这只是存在性，不给出有效算术 $h$ 或实际误差，也不要求无界零点集合有统一最小间隙。

**相位能量等于 Cauchy 格拉姆平方迹（手工推导）。** 点态峰值以外，还有一个把相位与核直接相连的积分读数。取 $M\ge1$ 个实数 $\lambda_1,\ldots,\lambda_M$，按零点出现次数列出，允许重复；固定 $h>0$。先只考虑这个有限目标，定义

$$
\begin{aligned}
P_h^{\mathrm{tar}}(t)&=\sum_{j=1}^M\frac{h^2}{(t-\lambda_j)^2+h^2},\\
\mathcal S_h&=\frac{2}{\pi h}\int_{\mathbb R}(P_h^{\mathrm{tar}}(t))^2\,dt,
&C_{jk}&=\frac{2h}{2h-i(\lambda_j-\lambda_k)}.
\end{aligned}
$$

积分绝对收敛，因为有限和在紧集上有界，在无穷远为 $O(t^{-2})$。取第一变量线性的复内积，函数 $q_j(x)=\sqrt{2h}e^{-hx}e^{i\lambda_jx}$ 在 $L^2(0,\infty)$ 中的格拉姆矩阵正是 $C$：积分指数 $e^{-(2h-i(\lambda_j-\lambda_k))x}$，无穷远端由 $h>0$ 消失。冻结定理 [`weightedEnergy_eq_gram`](lean:D5/S3/Analytic/ExponentialGramWeightedEvaluation.weightedEnergy_eq_gram) 取权 $2h$ 时，给出的正是相应的二次型恒等式：$\int_0^\infty e^{-2hx}\lvert\sum_ja_je^{i\lambda_jx}\rvert^2\,dx=\frac1{2h}\sum_{j,k}\overline{a_j}\,C_{kj}a_k$。因此 $C$ 为 Hermitian 半正定矩阵，$C_{jj}=1$，并且

$$
\operatorname{Tr}C=M,\qquad
\mathcal S_h=\operatorname{Tr}(C^2)
 =\sum_{j,k=1}^M\frac{4h^2}{(\lambda_j-\lambda_k)^2+4h^2}.
$$

这里是 $\operatorname{Tr}(C^2)$，并非 $(\operatorname{Tr}C)^2$。矩阵等式由 $C_{kj}=\overline{C_{jk}}$ 直接相乘得到；积分等式归结为

$$
\int_{\mathbb R}
\frac{h^2}{(t-a)^2+h^2}\frac{h^2}{(t-b)^2+h^2}\,dt
=\frac{2\pi h^3}{(a-b)^2+4h^2}.
$$

为不依赖 Fourier 归一化约定，令 $x=t-a$、$d=a-b\ne0$，取 $\beta=h^4/(d^2+4h^2)$、$\alpha=-2\beta/d$。通分展开给出

$$
\frac{h^4}{(x^2+h^2)((x+d)^2+h^2)}
=\alpha\left(\frac{x}{x^2+h^2}-\frac{x+d}{(x+d)^2+h^2}\right)
 +\beta\left(\frac1{x^2+h^2}+\frac1{(x+d)^2+h^2}\right).
$$

第一个括号整体的原函数是 $\tfrac12\log[(x^2+h^2)/((x+d)^2+h^2)]$，两端极限均为零；不能把其中两个未必绝对可积的项分开积分。第二个括号的两项各积分为 $\pi/h$。当 $d=0$，代换 $x=h\tan\theta$ 给出 $\int_{\mathbb R}h^4/(x^2+h^2)^2\,dx=\pi h/2$，与同一公式一致。展开有限平方再求和，就证明能量恒等式，也包括所有重复项。

**严格且锐的整数阈值。** 合并互异位置 $\gamma_\ell$ 及其正整数重数 $m_\ell$，则 $M=\sum_\ell m_\ell$，且

$$
\mathcal S_h\ge\sum_\ell m_\ell^2,\qquad
\mathcal S_h<M+2\ \Longrightarrow\ \lambda_1,\ldots,\lambda_M
\text{ are distinct}.
$$

只要一项重数至少为二，就有 $\sum_\ell m_\ell^2-M=\sum_\ell m_\ell(m_\ell-1)\ge2$；等价地，一对重复出现贡献两个值为一的有序非对角项。因此[正整数 $m_\ell$ 全为一，当且仅当 $\sum_\ell m_\ell^2<\sum_\ell m_\ell+2$](lean:D5/S3/Combinatorics/Partitions/UnitMultiplicitySquareSum.multiplicities_one_iff_square_sum_lt)；恰有一个二、其余为一时，两边相等。反之，若各位置互异，置 $Q=\sum_{j<k}(\lambda_j-\lambda_k)^{-2}$，有限求和给出

$$
0\le\mathcal S_h-M\le8h^2Q.
$$

所以有限目标单重当且仅当存在尺度 $h>0$ 使 $\mathcal S_h<M+2$。对 $M\ge2$，条件 $4h^2Q<1$ 足够；$M=1$ 时恒有 $\mathcal S_h=1$。常数二不能增大：一个二重位置与其余单重位置在 $h\downarrow0$ 时使能量趋于 $M+2$。严格号也不能去掉：$M=2$ 且两项相同时恒有 $\mathcal S_h=4=M+2$。

若 $M\ge2$，且可靠上界满足 $\mathcal S_h\le B<M+2$，令 $e=B-M$。所有非对角项为正，故 $0<e<2$。保留每对的两个有序项并解不等式，得到

$$
\frac{8h^2}{(\lambda_j-\lambda_k)^2+4h^2}\le e,
\qquad
(\lambda_j-\lambda_k)^2\ge4h^2\left(\frac2e-1\right)>0
\quad(j\ne k).
$$

当 $M=2$ 且 $B=\mathcal S_h$ 时取等，故间距界也锐。此能量不带表示标签，不能恢复 C.4 中普通迹丢失的因子身份。

**保留完整外部贡献的窗口证书。** 现在回到上面的整个乘积及其完整读数 $P_h$。选有限个零点，保留各自的全部重数，总出现次数为 $M$；设它们都位于 $[u+R,v-R]$，其中 $I=[u,v]$、$R>0$。此处 $M$ 必须是真实出现次数，而非互异位置数；$I$ 中允许存在未选中的其他零点。非负性给出 $0\le P_h^{\mathrm{tar}}\le P_h$。在 $t=v+s$、$s\ge0$ 处有 $P_h^{\mathrm{tar}}(t)\le Mh^2/(R+s)^2$，左端相同。积分 $(R+s)^{-4}$ 得

$$
\begin{aligned}
\frac2{\pi h}\int_{\mathbb R\setminus I}(P_h^{\mathrm{tar}})^2
 &\le\frac{4M^2h^3}{3\pi R^3},\\
\mathcal S_h&\le B_h:=\frac2{\pi h}\int_I P_h(t)^2\,dt
                  +\frac{4M^2h^3}{3\pi R^3}.
\end{aligned}
$$

因此 $B_h<M+2$ 认证所选零点单重，并给出前述间距界。完整外部贡献无需扣除，仍作为非负量留在 $P_h$ 中；直接包络整个函数的商已包括它们，若改用截断零点和求值，则仍须完整上尾界。泄漏修正不能省略：对 $F(z)=z^2$、$h=1$、$I=[-1/10,1/10]$，有 $P_h(t)=2/(1+t^2)\le2$，所以仅窗口积分的归一化值至多为 $8/(5\pi)<4=M+2$，而真实全线能量恰为四。计数也不能抬高：若误报 $M=3$，同一二重零点会通过错误阈值五。

将 $I$ 分为长度 $\ell_k$ 的有限个面板 $J_k$。若完整区间包络给出 $0\le P_h(t)\le U_k$，并取有理数 $0<\pi_-<\pi$，则可用下列上界；当 $h,R,\ell_k,U_k$ 也为有理数时，它完全是有理数计算：

$$
B_{\mathrm{cert}}
 =\frac2{\pi_-h}\sum_k\ell_kU_k^2
    +\frac{4M^2h^3}{3\pi_-R^3}.
$$

检验 $B_{\mathrm{cert}}<M+2$ 即可。单点采样不提供面板上界。具体地，若在整个面板的 $z=t+ih$ 上有 $|F-\widehat F|\le\eta_0$、$|F'-\widehat F'|\le\eta_1$、$|\widehat F|\ge b>\eta_0$、$|\widehat F'|\le D$，前面的商相减论证一致给出

$$
\left|\frac{F'}F-\frac{\widehat F'}{\widehat F}\right|
\le\delta:=\frac{\eta_1}{b-\eta_0}
       +\frac{D\eta_0}{b(b-\eta_0)}.
$$

若 $u_k$ 是整个面板上 $-h\operatorname{Im}(\widehat F'/\widehat F)$ 的上界，可取 $U_k=u_k+h\delta$，并要求 $U_k\ge0$。这保留正分母裕量、函数与导数两类误差以及完整外部贡献，但不产生实际 $\Xi$ 的包络。

对固定窗口还可给出存在性逆向。仅在此处另假设目标恰为 $I$ 中的全部零点、端点不是零点且目标单重。局部有限性与倒数平方可求和保证

$$
\begin{aligned}
C_I&:=2a+\sum_{\gamma\notin I}
 \frac{m_\gamma}{\operatorname{dist}(\gamma,I)^2}<\infty,\\
0\le P_h-P_h^{\mathrm{tar}}&\le C_Ih^2\quad\text{on }I,
&\int_I P_h^{\mathrm{tar}}&\le\pi Mh,\\
B_h&\le\mathcal S_h+4C_IMh^2
 +\frac{2|I|C_I^2}{\pi}h^3
 +\frac{4M^2h^3}{3\pi R^3}.
\end{aligned}
$$

附近有限个外部零点到 $I$ 的距离为正，足够远的距离至少为 $|\gamma|/2$，故 $C_I$ 有限。将 $P_h\le P_h^{\mathrm{tar}}+C_Ih^2$ 平方，积分交叉项并保留泄漏，就得到最后一界；由 $\mathcal S_h\to M$，其右侧也趋于 $M$。所以充分小的 $h$ 使理想证书通过。固定 $h$ 时连续性允许面板上和逼近积分；误差须随之细化，也须令 $\pi_-\uparrow\pi$。固定 $\pi_-=3$ 的极限放大因子为 $\pi/3$，对任意大 $M$ 不保证通过。充分证书允许窗口内还有其他零点，存在性逆向则要求目标完整。对无限零点集合先局部化再积分；这里没有给无限 $\Xi$ 零点集合赋予有限全线能量。实零点定位也不提供实际能量裕量，故零点单重性仍是独立的算术开放问题。

**从碰撞行列式到可用的谱裕量（手工推导）。** 平方迹给出标量证书；完整矩阵还保留各指数特征之间的投影残差。沿用上面的有限出现列表，记 $n=M\ge1$、$\alpha=2h>0$，并令 $H=(\sum_{j=1}^n\lambda_j^{r+s})_{0\le r,s<n}$。允许出现值重复。精确恒等式为

$$
D:=\det C=\prod_{j<k}\frac{(\lambda_j-\lambda_k)^2}{\alpha^2+(\lambda_j-\lambda_k)^2}
=\frac{\det H}{\prod_{j<k}(\alpha^2+(\lambda_j-\lambda_k)^2)}.
$$

这里需要经典 Cauchy 行列式的完整归一化，而不只是正负号。对独立变量 $x_j,y_k$，把 $\det((x_j+y_k)^{-1})$ 乘以 $\prod_{j,k}(x_j+y_k)$，得到总次数至多 $n(n-1)$、分别对两组变量交替的多项式。因此它是 $\prod_{j<k}(x_k-x_j)(y_k-y_j)$ 的常数倍。常数在 $n=1$ 时为一；对一般 $n$，将有理式乘以 $x_n+y_n$ 再令 $x_n=-y_n$，行列式只剩最后一个对角余子式，乘积中新增加的每个比值为

$$
\frac{(-y_n-x_j)(y_n-y_j)}{(x_j+y_n)(-y_n+y_j)}=1.
$$

归纳得常数为一；这是有理函数恒等式，清除分母后也是多项式恒等式。这一般公式已有冻结声明 [`det_cauchyMatrix`](lean:D5/S3/Arith/Lattices/HilbertSmith/CauchyDeterminant.det_cauchyMatrix)，对任意域及所有 $x_i+y_j\ne0$ 的两组变量成立，允许组内重复；严格端另有 [`quotient_matrix_determinant`](lean:D5/S3/LinearAlgebra/Matrix/WeightedGramDeterminants.quotient_matrix_determinant)，把域放宽为交换环，只要求每个 $x_i+y_j$ 可逆，等式写成乘过全部分母的形式。以下代入与化简仍为手工推导。代入 $x_j=h-i\lambda_j$、$y_j=h+i\lambda_j$，分母实部均为 $\alpha>0$。分子成对给出平方差，分母为 $\alpha^n\prod_{j<k}(\alpha^2+(\lambda_j-\lambda_k)^2)$，而 $\det C$ 的缩放因子 $\alpha^n$ 将它抵消，证明第一式，包括重复出现的情形。再以 $V_{rj}=\lambda_j^r$ 写 $H=VV^\mathsf T$，Vandermonde 行列式给出第二式。这里用到的乘法公式在交换环上带权成立：[$n$ 行、对 $n$ 个点求和的矩阵 $\bigl(\sum_jb_{ij}w_jb'_{kj}\bigr)$，行列式为 $\det b\,\det b'^{\mathsf T}\prod_jw_j$；行数多于点数时，行列式为零](lean:D5/S3/LinearAlgebra/Matrix/WeightedGramDeterminants.weighted_gram_determinant)。

因此 $C$ 的秩恰为互异出现值的个数：重复值产生重复行，而从每个互异值取一个代表得到的主子矩阵有严格正行列式。结合上面的半正定性，$C$ 正定当且仅当全部出现互异。这与前面的有限迹 Hankel 矩阵有相同的碰撞零点集；它没有推翻无限维严格内部核仍可带边界重根的反例。

若前 $n-1$ 个锚点互异，写 $C=\begin{pmatrix}A&b\\b^*&1\end{pmatrix}$，但允许最后一个出现与锚点相同。分块行列式与乘积式给出

$$
s:=1-b^*A^{-1}b=\frac{\det C}{\det A}
 =\prod_{j<n}\frac{(\lambda_n-\lambda_j)^2}{\alpha^2+(\lambda_n-\lambda_j)^2}.
$$

这是最后一个归一化特征到锚点张成空间的平方投影残差。没有锚点时 $s=1$；有锚点时 $0\le s<1$，且 $s=0$ 恰为锚点碰撞。现在假设全部出现互异。逆矩阵的对角余子式给出

$$
\begin{aligned}
R_j:=(C^{-1})_{jj}&=\prod_{k\ne j}\left(1+\frac{\alpha^2}{(\lambda_j-\lambda_k)^2}\right),\\
T:=\operatorname{Tr}(C^{-1})&=\sum_jR_j
 =\frac{\operatorname{Tr}(\operatorname{adj}C)}{\det C},\\
\frac1T&\le\ell:=\lambda_{\min}(C)\le\frac nT,
&\ell&\le\frac1{\max_jR_j}.
\end{aligned}
$$

所有这些实数均严格正。$C^{-1}$ 的最大本征值为 $1/\ell$，介于其正本征值之和的平均值与总和之间，且不小于每个对角元，故得到最后两界。比值 $D/\operatorname{Tr}(\operatorname{adj}C)$ 因此给出谱下界；仅取行列式大小会丢失小主子式所保留的尺度。

**紧簇的两个不同指数。** 固定 $n\ge2$、互异实数 $\mu_j$、$\alpha>0$ 及实数 $\lambda_0$。对 $0<\delta\le1$ 令 $\lambda_j=\lambda_0+\delta\mu_j$，并定义与 $\delta$ 无关的正常数

$$
\begin{aligned}
L&=\sum_j\prod_{k\ne j}\frac{\alpha^2}{(\mu_j-\mu_k)^2},
&U&=\sum_j\prod_{k\ne j}\left(1+\frac{\alpha^2}{(\mu_j-\mu_k)^2}\right),\\
c_-&=\prod_{j<k}\frac{(\mu_j-\mu_k)^2}{\alpha^2+(\mu_j-\mu_k)^2},
&c_+&=\prod_{j<k}\frac{(\mu_j-\mu_k)^2}{\alpha^2}.
\end{aligned}
$$

从每项 $R_j$ 提取 $\delta^{-2(n-1)}$ 后，剩余因子为 $\delta^2+\alpha^2/(\mu_j-\mu_k)^2$，逐因子夹在定义 $L,U$ 的两端之间。对行列式乘积逐因子比较，同样得到

$$
\begin{aligned}
L&\le\delta^{2(n-1)}T\le U,\\
\frac{\delta^{2(n-1)}}U&\le\ell\le\frac{n\delta^{2(n-1)}}L,\\
c_-\delta^{n(n-1)}&\le D\le c_+\delta^{n(n-1)}.
\end{aligned}
$$

这些是整个指定参数区间上的界，不是数值拟合。Schur 残差也有指数 $2(n-1)$。当 $n>2$ 时，行列式的指数 $n(n-1)$ 更大；伴随矩阵比值则在至多因子 $n$ 内恢复正确的最小本征值尺度。

**误差模型决定精度结论。** 若厄米报告 $\widehat C$ 有独立证明的算子范数误差 $\|\widehat C-C\|\le\varepsilon$，则 $\widehat C-\varepsilon I$ 正定足以认证全部出现互异。逐项误差至多 $\eta$ 时，可取 $\varepsilon=n\eta$，因为误差二次型至多 $\eta(\sum_j|v_j|)^2\le n\eta\|v\|^2$。有理厄米报告及有理裕量可用精确 LDL 枢轴检验，无需把近似行列式的符号当作证书。对误差球内的每一份报告，只要 $2\varepsilon<\ell$ 就必通过；$\varepsilon<1/(2T)$ 是充分条件。这只是以真实 $T$ 表述的先验尺度界；实际的后验证书使用报告矩阵和已证明的误差，不从不可信数据直接取得 $T$。

一般厄米不确定性下，这个指数不可改善。取单位 $\ell$-本征向量 $v$，则 $C-\ell vv^*$ 是距离恰为 $\ell$ 的奇异半正定矩阵。反之，任一奇异厄米矩阵 $Q$ 有单位核向量 $w$，于是 $\|C-Q\|\ge w^*Cw\ge\ell$。

即使对角元精确为一，若候选类仍是全部半正定相关矩阵，同阶障碍依然存在。取使 $R_j$ 最大的坐标置于最后，令 $s=1/R_j$，并沿用该坐标对应的分块 $A,b$。矩阵

$$
B=\begin{pmatrix}A&b\\b^*&1-s\end{pmatrix},\qquad
Q=\operatorname{diag}(I,(1-s)^{-1/2})\,B\,
   \operatorname{diag}(I,(1-s)^{-1/2})
$$

的第一个 Schur 补为零，故 $B$ 半正定、秩为 $n-1$，核向量为 $(-A^{-1}b,1)$。因 $n\ge2$，有 $0<s<1$；合同变换给出奇异、半正定且单位对角的 $Q$。差矩阵仅在最后的非对角行列非零，形如 $\begin{pmatrix}0&u\\u^*&0\end{pmatrix}$，非零本征值为 $\pm\|u\|$，因此

$$
\|Q-C\|=\bigl((1-s)^{-1/2}-1\bigr)\|b\|
 \le n\sqrt{n-1}\,\ell\qquad(s\le1/2).
$$

这里 $\|b\|\le\sqrt{n-1}$，$s\le n/T\le n\ell$；而 $(1-s)^{-1/2}-1\le s$ 在 $0\le s\le1/2$ 上平方后归结为 $1-s-s^2\ge0$。沿紧簇最终满足此条件。结合核向量下界，到奇异半正定单位对角矩阵的距离介于 $\ell$ 与 $n\sqrt{n-1}\ell$ 之间。$C,Q$ 的中点报告在两者距离的一半误差半径内兼容两种秩，所以指定相关矩阵误差类的必要与充分精度具有同一指数。

这个 $Q$ **未必来自另一组实出现值的 Cauchy 矩阵**。故以上下界不是受限 Cauchy 源、带标签本征值或前 $n$ 个普通迹的采集精度下界，也没有构造带实际重复 $\Xi$ 零点的歧义。取 $n=2$、$\alpha=4$ 和出现值 $0,3$，可精确手算

$$
C_{12}=\frac{16-12i}{25},\qquad \ell=\frac15,
\qquad Q_{12}=\frac{4-3i}{5},\qquad Q_{11}=Q_{22}=1.
$$

此 $Q$ 奇异半正定且 $\|Q-C\|=1/5$，达到一般下界；但两个重合实出现值的 Cauchy 矩阵全为一，与此 $Q$ 不同。

**限制为真实源后，精度会改变（手工推导）。** 上述奇异相关矩阵未必可由实出现值实现。现在把两个候选都限制为同一源类：固定 $n\ge2$、$\alpha>0$ 和全部出现标签，记

$$
C(\lambda)_{jk}=\frac{\alpha}{\alpha-i(\lambda_j-\lambda_k)},\qquad
R(\lambda)_{jk}=|C(\lambda)_{jk}|^2
 =\frac{\alpha^2}{\alpha^2+(\lambda_j-\lambda_k)^2}.
$$

这里允许重复出现。复矩阵使用已校准的特征相位；各特征若另带未知独立相位，矩阵变为 $UC(\lambda)U^*$，其中 $U$ 为对角酉矩阵，这属于另一种信息模型。平方模矩阵不受此变换影响。以下完整矩阵的读数不由标量相位能量自动提供。

先判定数据是否属于这个源类。对全部元素非零的复矩阵 $Z$，令 $W_{jk}=1/Z_{jk}$；这是逐元倒数，不是矩阵求逆。[精确的充要条件](lean:D5/S3/LinearAlgebra/Matrix/DifferenceArrays.reciprocal_array_iff)是

$$
\operatorname{Re}W_{jk}=1,\qquad
W_{jk}+W_{k\ell}-W_{j\ell}=1.
$$

条件遍及全部指标。必要性由 $W_{jk}=1-i(\lambda_j-\lambda_k)/\alpha$ 直接得到。反之，第二式取三个相同指标给出 $W_{jj}=1$。固定一个参考标签 $r$，令 $\lambda_j=-\alpha\operatorname{Im}W_{jr}$；第二式取 $\ell=r$，虚部相减便重建上述 $W_{jk}$，再取倒数得到 $Z=C(\lambda)$。因此源唯一到共同平移；[阵列由一组数的差值组成，当且仅当三点相加条件成立，而这组数唯一到共同平移](lean:D5/S3/LinearAlgebra/Matrix/DifferenceArrays.array_of_differences_iff)，这在任意交换环上都对。Hermitian 对称、单位对角与半正定性都是结论。它们单独不足以刻画源类：上面的相关见证满足 $1/Q_{12}=(4+3i)/5$，实部不是一；即使逐对满足实部条件，差值 $1,1,3$ 也违反三点相加条件。

平方模也有完整的实现判据。设实对称矩阵 $Z$ 满足 $Z_{jj}=1$、$0<Z_{jk}\le1$，置

$$
D_{jk}=\alpha^2(1/Z_{jk}-1),\qquad
J=I-\frac1n\mathbf1\mathbf1^{\mathsf T},\qquad
B=-\frac12JDJ.
$$

则 $Z=R(\lambda)$ 当且仅当 $B$ 半正定且秩至多为一。若 $D_{jk}=(\lambda_j-\lambda_k)^2$，展开即得 $B=(J\lambda)(J\lambda)^{\mathsf T}$。反之，令 $r_j$ 为 $D$ 的行均值、$m$ 为总均值；由对称性与零对角得

$$
B_{jk}=-\tfrac12(D_{jk}-r_j-r_k+m),\qquad
B_{jj}=r_j-m/2,\qquad
D_{jk}=B_{jj}+B_{kk}-2B_{jk}.
$$

有限实谱分解把秩至多一的半正定 $B$ 写为 $vv^{\mathsf T}$，包括 $v=0$；最后一式给出 $D_{jk}=(v_j-v_k)^2$，所以 $Z=R(v)$。非零秩一分解只差整体符号；源因此唯一到平移与反射。这是一维平方距离约束，不能只凭逐元倒数或半正定性省略。

**到真实碰撞源的精确距离。** 令 $\lambda$ 互异，$g=\min_{j<k}|\lambda_j-\lambda_k|>0$，以 $\mathcal S$ 表示保留同一标签数、但至少有一次重复的实源列表。用最大元素模范数，精确距离为

$$
d_C:=\inf_{\nu\in\mathcal S}\|C(\lambda)-C(\nu)\|_{\max}
 =\rho_C(g):=\frac{g}{\sqrt{\alpha^2+g^2}}.
$$

每个重复候选都有 $\nu_p=\nu_q$，相应矩阵元为一；它与原元的距离是 $|\lambda_p-\lambda_q|/\sqrt{\alpha^2+(\lambda_p-\lambda_q)^2}\ge\rho_C(g)$。单调性可平方后用正分母交叉相乘验证。为达到下界，选最近对 $p,q$，只把 $\lambda_p$ 移到 $\lambda_q$。这一真实源见证只改变第 $p$ 行列，碰撞对误差恰为 $\rho_C(g)$。对其他标签，令 $x=\lambda_p-\lambda_r$、$y=\lambda_q-\lambda_r$，有 $|x|,|y|\ge g$、$|x-y|=g$，所以

$$
\left|\frac{\alpha}{\alpha-ix}-\frac{\alpha}{\alpha-iy}\right|
 =\frac{\alpha|x-y|}{\sqrt{\alpha^2+x^2}\sqrt{\alpha^2+y^2}}
 \le\frac{\alpha g}{\alpha^2+g^2}\le\rho_C(g).
$$

因此下确界达到。每个元素模不超过算子范数；上述行列差矩阵的范数为其非对角向量的欧氏范数，故也有

$$
\rho_C(g)\le\inf_{\nu\in\mathcal S}\|C(\lambda)-C(\nu)\|_{\mathrm{op}}
 \le\sqrt{n-1}\,\rho_C(g).
$$

于是固定高度的整簇 $\lambda_j=\lambda_0+\delta\mu_j$，其中互异 $\mu_j$ 固定，受真实源约束的距离在这两种范数下都为 $\delta$ 阶。此前任意奇异相关矩阵的距离却为 $\delta^{2(n-1)}$ 阶；差别在候选类，算子范数并未改变。

精确源与测量报告必须分开。若独立证明 $\|\widehat Z-C(\lambda)\|_{\max}\le\eta$，则充分的后验非碰撞判据为

$$
|1-\widehat Z_{jk}|>\eta\quad(j<k).
$$

重复出现会使某个真实元素等于一，直接与此式矛盾。对固定真实源，若 $2\eta<\rho_C(g)$，反三角不等式使其误差球内的每个报告都通过。阈值对同时适用于简单源与重复源的可靠判定是锐的：把原矩阵与上述达到距离的碰撞源矩阵取算术中点，在半径 $\rho_C(g)/2$ 时便兼容两者。两个候选都来自真实源，中点报告本身不必属于源类。未知的真实 $g$ 只规定先验性能尺度；后验判据使用报告与已证误差。

**丢掉相位以后，整簇与外部锚点不同。** 记 $d_R=\inf_{\nu\in\mathcal S}\|R(\lambda)-R(\nu)\|_{\max}$。碰撞元立即给出

$$
d_R\ge\rho_R(g):=\frac{g^2}{\alpha^2+g^2}.
$$

两点时塌缩达到此界，共同报告的精确歧义半径为 $\rho_R(g)/2$；一般多点不声称等号。对整簇 $\lambda_j=\lambda_0+\delta\mu_j$，令 $m=\min_{j<k}|\mu_j-\mu_k|>0$、$M=\max_{j<k}|\mu_j-\mu_k|$。仍塌缩最近对，受影响的新旧差值满足 $|x|,|y|\le\delta M$、$|x-y|=\delta m$。逐元恒等式给出

$$
\begin{aligned}
\left|\frac{\alpha^2}{\alpha^2+x^2}-\frac{\alpha^2}{\alpha^2+y^2}\right|
 &=\frac{\alpha^2|x-y||x+y|}{(\alpha^2+x^2)(\alpha^2+y^2)},\\
\frac{\delta^2m^2}{\alpha^2+\delta^2m^2}
 &\le d_R\le\frac{2\delta^2mM}{\alpha^2}.
\end{aligned}
$$

因此整簇的平方模精度是 $\delta^2$ 阶：把后验判据中的真实矩阵换成 $R$，$2\eta<\rho_R(g)$ 保证全部报告通过；上述两个真实源的中点在同阶误差下产生歧义。这里匹配的是指数，不是一般多点最优常数。

固定外部锚点则能恢复线性尺度。取 $\lambda=(0,\delta,b)$、$b>0$、$0<\delta\le b/2$，令 $F(t)=\alpha^2/(\alpha^2+t^2)$。若候选的前两标签碰撞，它们到锚点的两个元素必相同，故最大误差至少为两原元素差的一半，即

$$
\frac{|F(b)-F(b-\delta)|}{2}
 =\frac{\alpha^2\delta(2b-\delta)}{2(\alpha^2+b^2)(\alpha^2+(b-\delta)^2)}
 \ge c\delta,\qquad c=\frac{3\alpha^2b}{4(\alpha^2+b^2)^2}>0.
$$

若碰撞涉及锚点，对应原差值至少为 $b/2$，误差至少为 $q=b^2/(4\alpha^2+b^2)$。三种碰撞对穷尽全部重复三元源；又由 $\delta\le b/2$，下界为 $\min(c,2q/b)\delta$。塌缩前两点给出上界 $2b\delta/\alpha^2$：锚点元使用上述逐元差式，碰撞元使用 $\delta^2/(\alpha^2+\delta^2)\le\delta^2/\alpha^2$。故这个几何下的平方模精度为线性，而不是二次；被省略的外部数据会改变精度指数。

这些均是有限真实源的手工结论。近似满足实现条件不等于精确属于源类；真实候选的来源证明与报告误差界是不同义务。相位规范、固定高度、完整标签与误差范数不能省略，也不能从标量能量恢复全部矩阵元。实际零点仍须非循环取得这些数据，不能先假定零点互异来构造一个“证明”互异的矩阵。

**未知特征相位：碰撞与镜像定向的精度不同（手工推导）。** 保持上述 $n\ge2$、$\alpha>0$、全部出现标签和真实源类，但现在允许对角酉变换 $UC(\lambda)U^*$，不置换标签。统一使用 $\|E\|_{\max}=\max_{j,k}|E_{jk}|$；共同酉重相位保持此范数、秩和重数。平方模仍不变，三点循环积还保留另一类信息。

对每个元素非零的 Hermitian 单位对角矩阵 $Z$，记 $T_{ijk}(Z)=Z_{ij}Z_{jk}Z_{ki}$。各元素模与全部以固定标签 $0$ 为根的 $T_{ij0}$，恰好决定其对角酉轨道。必要性来自相位相消。反过来，若 $Z,W$ 的这些量相同，置 $u_i=Z_{i0}/W_{i0}$；模相等给出 $|u_i|=1$、$u_0=1$。在根三角形等式中代入 $Z_{j0}=u_jW_{j0}$ 和 $Z_{0i}=\overline{u_i}W_{0i}$，约去非零根边，得 $Z_{ij}=u_iW_{ij}\overline{u_j}$。这只针对完整非零矩阵，不是稀疏图的一般结论。

在 Cauchy 源中，令 $x=\lambda_i-\lambda_j$、$y=\lambda_j-\lambda_k$、$z=\lambda_k-\lambda_i=-x-y$，直接相乘给出

$$
\begin{aligned}
D&=(\alpha^2+x^2)(\alpha^2+y^2)(\alpha^2+z^2)>0,\\
\operatorname{Re}T_{ijk}&=\frac{\alpha^4(\alpha^2+x^2+xy+y^2)}D>0,\\
\operatorname{Im}T_{ijk}&=-\frac{\alpha^3xyz}D.
\end{aligned}
$$

确切地，三个原分母的乘积为 $\alpha(\alpha^2+x^2+xy+y^2)-ixy(x+y)$，平方模为 $D$；取倒数即得公式。三点值两两不同时虚部非零，反射 $\lambda\mapsto-\lambda$ 将其反号。

稀疏采集需要自身的几何与误差预算。[专题子节](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-sparse-cauchy)保留完整的两锚点重构、真实源轨道判据与树碰撞障碍，再证明稀疏三角形循环积的有向重构、完整带噪分离界，以及指定五标签族匹配的单重性三次精度尺度。除逐处给出的冻结引用外，这些推导均为手工证明；所引的冻结定理只提供其所述的有限代数步骤，冻结实重相位定理仅提供其所述判据。

**相位未知时到碰撞类的距离。** 设真实源互异，$g=\min_{i<j}|\lambda_i-\lambda_j|>0$，$L=\max_i\lambda_i-\min_i\lambda_i$，沿用重复源集合 $\mathcal S$。定义

$$
\begin{aligned}
d_{\mathbb T}(\lambda)&=\inf_{\nu\in\mathcal S,\ U\text{ diagonal unitary}}
 \|C(\lambda)-UC(\nu)U^*\|_{\max},\\
q_\alpha(g)&:=1-\frac{\alpha}{\sqrt{\alpha^2+g^2}}
 \le d_{\mathbb T}(\lambda)\le\frac{gL}{\alpha^2}.
\end{aligned}
$$

重复候选的某一对元素模为一，反三角不等式及 $q_\alpha$ 的单调性给出下界。上界有实际源见证：将最近一对中的标签 $p$ 移到 $q$，其余不动；置 $t=\lambda_p-\lambda_q$，仅在标签 $p$ 取相位 $u_p=(2\alpha+it)/(2\alpha-it)$，其余相位为一。它的模严格为一。对受影响的 $r\ne p$，置 $x=\lambda_p-\lambda_r$、$y=\lambda_q-\lambda_r$，则 $x-y=t$，精确消去线性项得

$$
\begin{aligned}
C(\lambda)_{pr}-u_pC(\nu)_{pr}
 &=-\frac{\alpha t(x+y)}{(2\alpha-it)(\alpha-ix)(\alpha-iy)},\\
|C(\lambda)_{pr}-u_pC(\nu)_{pr}|^2
 &=\frac{\alpha^2t^2(x+y)^2}{(4\alpha^2+t^2)(\alpha^2+x^2)(\alpha^2+y^2)}.
\end{aligned}
$$

由 $|t|=g$、$|x|,|y|\le L$ 和分母的正下界，误差至多 $gL/\alpha^2$；其余列由共轭给出，对角及未动元素相同。整个见证在有理输入时只用高斯有理数，不依赖相位优化。

两个标签时下界精确达到：把重复源的非对角单位相位对齐原元素，误差恰为 $q_\alpha(g)$。两个真实候选的中点报告在半径 $q_\alpha(g)/2$ 同时兼容二者，更小半径由三角不等式排除；报告本身不必是源。此前 $\alpha=4$、源 $0,3$ 的 $Q_{12}=(4-3i)/5$ 虽不属校准源类，却正是重复源的重相位，故此时 $1/5$ 是真实碰撞距离。一般 $n$ 不宣称下确界达到或常数精确。

沿固定互异形状 $\lambda_i=\lambda_0+\delta\mu_i$、$\delta\downarrow0$，写 $m=\min_{i<j}|\mu_i-\mu_j|>0$、$M=\max_i\mu_i-\min_i\mu_i$，则 $g=\delta m$、$L=\delta M$。恒等式

$$
q_\alpha(g)=\frac{g^2}{\sqrt{\alpha^2+g^2}(\sqrt{\alpha^2+g^2}+\alpha)}
$$

与两侧界证明碰撞距离为二次尺度；显式见证的中点给出同阶歧义。若已独立认证报告误差至多 $\eta$，后验测试 $|\widehat Z_{ij}|+\eta<1$ 对全部 $i<j$ 成立便排除重复；每份误差内报告均通过的充分条件是 $2\eta<q_\alpha(g)$。两标签时它是锐的，一般情形可未充分利用几何信息。

外部锚点仍可恢复线性尺度。因源元素模不超过一，$||v|^2-|w|^2|\le2|v-w|$，且平方模规范不变，故 $d_R\le2d_{\mathbb T}\le2d_C$。上文三点源 $(0,\delta,b)$ 的下界令 $q=b^2/(4\alpha^2+b^2)$、$c=3\alpha^2b/(4(\alpha^2+b^2)^2)$、$k=\min(c,2q/b)>0$，即给出

$$
\frac{k\delta}{2}\le d_{\mathbb T}(0,\delta,b)\le\frac{\delta}{\alpha}
\qquad(b>0,\ 0<\delta\le b/2).
$$

上界可用校准源的最近对移动。二次结论针对整簇缩小，不由最小间隙单独决定。

**镜像定向的三次尺度。** 定义 $e_{\mathbb T}(\lambda)=\inf_U\|C(\lambda)-UC(-\lambda)U^*\|_{\max}$。模不超过一的三因子乘积逐项相减，给出差至多三个元素误差之和。相位相消而反射共轭循环积，因此

$$
e_{\mathbb T}(\lambda)\ge\frac23\max_{i,j,k}|\operatorname{Im}T_{ijk}|.
$$

显式上界来自根边归一化。令 $r_i=|C_{i0}|>0$、$v_i=\overline{C_{i0}}/r_i$，则 $H_{ij}=v_iC_{ij}\overline{v_j}=T_{ij0}/(r_ir_j)$；反射源同样归一化为 $\overline H$。它们是实际轨道代表，差为 $2|\operatorname{Im}T_{ij0}|/(r_ir_j)$。对该根三角形的差 $x,y,z$，公式化为

$$
\frac{|\operatorname{Im}T_{ij0}|}{r_ir_j}
 =\frac{\alpha|xyz|}{(\alpha^2+x^2)\sqrt{\alpha^2+y^2}\sqrt{\alpha^2+z^2}}
 \le\frac{|xyz|}{\alpha^3}.
$$

沿同一固定形状，取三个互异值的 $V=(\mu_i-\mu_j)(\mu_j-\mu_k)(\mu_k-\mu_i)\ne0$，便有

$$
\begin{aligned}
\frac{\delta^3|V|}{\alpha^3(1+\delta^2M^2/\alpha^2)^3}
 &\le|\operatorname{Im}T_{ijk}|\le\frac{\delta^3|V|}{\alpha^3},\\
e_{\mathbb T}(\lambda)&\le\frac{2\delta^3M^3}{\alpha^3}.
\end{aligned}
$$

结合三角形下界，这证明定向距离为三次尺度；至多两个不同值时则为零。镜像保留源的互异性与重数，所以定向歧义并不是碰撞见证。

报告的元素误差不超过 $\eta$ 时，在真实三因子乘积中展开误差，保留三项线性、三项二次和一项三次项，得

$$
|T_{ijk}(\widehat Z)-T_{ijk}(Z)|\le3\eta+3\eta^2+\eta^3.
$$

报告虚部绝对值严格超过此预算就认证真实符号。这给出三次阶的充分定向精度；根归一化的两枚实际镜像代表之中点给出同阶歧义，证明最坏情形指数锐。平方模在任何精度都不能区分反射。至此，校准相位的碰撞尺度为线性、未知相位整簇碰撞为二次、其镜像定向为三次；各自候选类与测量信息均不同。完整计数、非循环的矩阵或循环积采集、正分母裕量、全部外部零点、Gaussian 因子及归一化误差仍须独立取得。这些有限手工论证没有认证实际 $\Xi$ 零点单重性。

**自适应高度与尚缺的采集。** 若 $h=\kappa\delta$、$\kappa>0$ 固定，则

$$
C_{jk}=\frac{2\kappa}{2\kappa-i(\mu_j-\mu_k)},\qquad
0\le\operatorname{Tr}(C^2)-n
 \le8\kappa^2\sum_{j<k}\frac1{(\mu_j-\mu_k)^2}.
$$

矩阵与 $\delta,\lambda_0$ 无关，其行列式和谱裕量均固定为正；平方迹界由前面的逐对恒等式及分母下界直接得到。足够小的 $\kappa$ 也使严格 $n+2$ 证书通过。这说明为何需要自适应分辨率，却没有免费提供这种分辨率的选择或测量。实际 $\Xi$ 仍需完整出现计数、非循环取得完整矩阵或等价源数据、函数与导数的分母裕量，以及全部所需外部零点、高斯项与归一化误差。标量相位能量恒等式没有取得非对角矩阵元；标量中保留正外部贡献的单调性也不能未经证明转用到行列式或逆矩阵。以上比较没有构造从算术 theta-lift 空间到这些出现特征的映射，不产生独立 RH 证明或实际单重性结论。

**固定分辨率的全局障碍。** 令 $N(T)$ 为 $(0,T]$ 内按重数计的零点数，固定 $h,L>0$。每个零点在自身半径 $Lh$ 的邻域贡献积分 $2h\arctan L$，原函数为 $h\arctan((x-\gamma)/h)$。这些邻域都在 $[-Lh,T+Lh]$ 内。仅积分这个有限零点和，再用完整读数的非负性比较，得到

$$
\begin{aligned}
\sup_{[-Lh,T+Lh]}P_h
 &\ge\frac{2h\arctan L\,N(T)}{T+2Lh},\\
(\forall x,\ P_h(x)\le C)
 &\Longrightarrow N(T)\le\frac{2C(T+2h)}{\pi h}\quad(L=1).
\end{aligned}
$$

这里没有交换无限和与积分。对 $\Xi(z)=\xi(1/2+iz)$，本章所引[经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)提供实零点定位；Hadamard 乘积给出上述 $a=0$ 的情形，这是文献输入，见 Titchmarsh，*The Theory of the Riemann Zeta-Function*，Heath-Brown 修订第 2 版（Oxford，1986），§2.12。此处所需的 $P_h$ 零点和也可不经乘积公式取得：对冻结的[归一化预解式展开](lean:D5/S3/Zeros/Resolvent/XiNormalizedResolvent.xi_reading_normalized_resolvent_hasSum)作[反射相减](appendix-c-actual-xi-acquisition.md#sec-om-appc-xi-scalar-identity)（手工推导），即得没有 $2ah^2$ 项的公式。计数只用主项：冻结定理 [`zeta_cumulative_count_coarse`](lean:D5/S3/Weil/ZeroData/ZetaOrdinatePhaseStiffness.zeta_cumulative_count_coarse) 无条件给出常数 $U>1$、$D\ge0$，使 $T\ge U$ 时按重数计的 $N(T)$ 满足 $\lvert N(T)-T\log T/(2\pi)\rvert\le DT$。更精细的 $N(T)=T\log(T/(2\pi))/(2\pi)-T/(2\pi)+O(\log T)$ 见同书第 9 章，下面不需要。由 $N(T)/T\to\infty$，每个固定 $h>0$ 的任意有限全局上界都不可能，即使全部零点单重。更定量地，对每个固定 $L$，上述上确界除以 $\log T$ 的下极限至少为 $h\arctan L/\pi$；让固定参数 $L$ 任意大，系数趋近 $h/2$，但区间也随 $L$ 改变。

因此读数目标是带完整误差的有限区间自适应证书。使用已给出的 RH 实零点输入不会形成另一条独立 RH 证明；这里没有取得实际 $\Xi$ 的上界或单重性。下一节在明确碰撞族上定量比较另一类证书的迹精度。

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

上面的证书检验某个指定算子的谱。当算子与非阿贝尔对称性可交换时，全谱与表示重数空间上的谱回答不同的单重性问题。除逐处给出的冻结引用外，以下有限论证均为手工证明；算术比较保留局部解析假设。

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

施加 $E_{ra}$ 即恢复每个 $e_r\otimes w_{j,a}$，证明张成性及最小值。这是对所选复种子的有限维存在性结论，不声称无限谱实现或带噪恢复。单个群轨道种子只要求 $n_{\chi,\gamma}\le d_\chi$，当 $d_\chi>1$ 时仍允许 $B_\chi$ 有重本征值。每个 $B_\chi$ 都普通循环，当且仅当逐因子单重性成立；这是一个充分且必要的有限检验。整个 $A$ 的普通循环性则要求 $m_\gamma=1$，连对称性强制的重数也会排除。

**两枚显式的 $S_3$ 算子。** 在 $\mathbb C[S_3]$ 上，取左平移 $L_g\delta_h=\delta_{gh}$ 与右平移 $R_g\delta_h=\delta_{hg^{-1}}$，二者可交换。令 $u=(12)$、$v=(23)$、$w=(13)$，置

$$
A=R_u+2R_v,\qquad C=R_u+R_v+R_w.
$$

两者都是与全部 $L_g$ 可交换的自伴整数矩阵。正则表示的平凡与符号扇区各出现一次，二维标准表示出现两次。在标准重数空间上，$u,v$ 为对合，$uv$ 是三循环，故 $uv+(uv)^{-1}=-I$。于是 $(u+2v)^2=3I$，且其迹为零。此重数空间上的本征值为 $\sqrt3,-\sqrt3$，各一次；平凡与符号值为 $3,-3$。对 $C$，中心的换位类和在三个不可约表示上的标量依次为 $3,-3,0$，其中标准标量为 $3\chi_{\mathrm{std}}((12))/2=0$。因此得到[两个特征多项式](lean:D5/S3/LinearAlgebra/Matrix/ThreeLetterRegularTraces.transposition_sums_characteristic_polynomials)与各自的种子数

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

最后一式要求 $z$ 不在谱上；热迹式对实数 $t$ 成立。[$X$、$Y$ 的特征多项式相同，$X_\alpha$、$Y_\alpha$ 每个幂的迹相同，而 $QX=X$、$QY=0$](lean:D5/S3/LinearAlgebra/Matrix/ThreeLetterRegularTraces.equal_traces_of_different_blocks)，这三点已由 Lean 在清分母后的整数矩阵上验证；热迹与预解迹由谱得到，仍是手工推导。因而连完整热迹或计数重数的预解迹也无法区分两种因子单重性。问题在表示标签丢失，不在截断或舍入。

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

第二行乘过 $3$ 与 $6$ 以后，是[任意交换环上的恒等式](lean:D5/S3/LinearAlgebra/Matrix/ThreeLetterRegularTraces.block_moments_from_three_traces)。$k=0$ 仍按恒等算子处理，得到 $w_0=2$ 及两个一维块的矩各为 $1$。若标准块的实本征值为 $r,s$，则[同样有恒等式](lean:D5/S3/LinearAlgebra/Matrix/ThreeLetterRegularTraces.block_discriminant_from_traces)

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

**标签还会改变碰撞分辨的精度阶（手工推导）。** 恢复各块的矩以后，仍须区分块内单重与块间没有公共本征值。设给定自伴块 $A,B$，已知正维数为 $d,e$，实本征值按重数列为 $\lambda_i,\mu_j$。令

$$
p(x)=\prod_{i=1}^d(x-\lambda_i),\qquad
q(x)=\prod_{j=1}^e(x-\mu_j).
$$

各块分别的前 $d,e$ 阶迹经 Newton 递推恢复 $p,q$。采用升幂系数基，定义 Sylvester 矩阵 $S(p,q)$ 为映射 $(u,v)\mapsto qu+pv$ 的矩阵，其中 $\deg u<d$、$\deg v<e$；前 $d$ 列是 $q$ 的平移，后 $e$ 列是 $p$ 的平移。则

$$
\begin{aligned}
R(p,q):=\det S(p,q)&=\prod_{i,j}(\lambda_i-\mu_j),\\
\operatorname{Disc}(pq)&=\operatorname{Disc}(p)\operatorname{Disc}(q)R(p,q)^2.
\end{aligned}
$$

这里判别式定义为所有无序根对之差的平方乘积。第二式只需按块内、块间拆分根对；把 $R$ 换成根差乘积，它[在任意交换环上成立](lean:D5/S3/Algebra/RootDifferenceProducts.discriminant_of_two_lists)。为证明第一式且允许块内重根，在目标空间用基 $1,x,\ldots,x^{d-1},p,xp,\ldots,x^{e-1}p$；因 $p$ 首一，其换基行列式为一。矩阵成为块三角形，对角块是模 $p$ 乘以 $q$ 的映射及恒等映射。在 $\mathbb R[x]/(p)$ 中，首一基 $b_0=1$、$b_j=\prod_{i=1}^j(x-\lambda_i)$ 满足 $xb_j=\lambda_{j+1}b_j+b_{j+1}$，其中 $b_d=0$。故乘以 $x$ 的矩阵为三角形，对角元为 $\lambda_i$，乘以 $q$ 的对角元为 $q(\lambda_i)$；取行列式即得根差乘积。因此 $R\ne0$ 恰好排除块间碰撞；若两块内部也单重，则 $pq$ 单重。带权乘积 $p^aq^b$ 还须另保留权：例如 $a>1$ 已强制每个 $p$ 根在乘积中重现。

不要混淆两种核维数。若 $g=\gcd(p,q)$ 的次数为 $r$，写 $p=gp_1,q=gq_1$。互素性使 $qu+pv=0$ 的全部解恰为 $u=p_1w,v=-q_1w$、$\deg w<r$，所以 $S$ 的零度为 $\sum_t\min(m_A(t),m_B(t))$。而 $X\mapsto AX-XB$ 在本征向量矩阵单位上逐项乘以 $\lambda_i-\mu_j$，其零度为 $\sum_t m_A(t)m_B(t)$。对 $p=x^2,q=x^3$，两者分别为 $2,6$。

**从带标签的误差到严格分离。** 将 C.1 的递推分别应用于两个块的实迹报告，得到报告多项式 $\widehat p,\widehat q$ 与系数误差界 $E_{p,k},E_{q,k}$。定义

$$
\begin{aligned}
M_p&=\sum_{k=0}^d|\widehat c_{p,k}|,&\eta_p&=\sum_{k=1}^dE_{p,k},\\
M_q&=\sum_{k=0}^e|\widehat c_{q,k}|,&\eta_q&=\sum_{k=1}^eE_{q,k},\\
\mathcal B&=(M_q+\eta_q)^d(M_p+\eta_p)^e-M_q^dM_p^e.
\end{aligned}
$$

行列式逐列多线性展开后，减去全部取报告列的那一项。其余每项的绝对值不超过所用列的 $\ell^1$ 范数乘积：行列式的绝对 Leibniz 和只是全部列和之积的部分非负项。前 $d$ 列的报告范数为 $M_q$、误差至多 $\eta_q$，后 $e$ 列相应为 $M_p,\eta_p$；把所有非空误差列组合相加，恰得

$$
|R(p,q)-\det S(\widehat p,\widehat q)|\le\mathcal B.
$$

对有理矩阵，[这类误差界](lean:D5/S3/LinearAlgebra/Matrix/DeterminantErrorBounds.determinant_error_bound)与[由它得到的非零判据](lean:D5/S3/LinearAlgebra/Matrix/DeterminantErrorBounds.determinant_nonzero_of_error_bound)已由 Lean 在清分母后的整数矩阵上验证；Sylvester 行列式等于根差乘积，仍是上面的手工推导。所以完全由报告算出的严格条件 $|\det S(\widehat p,\widehat q)|>\mathcal B$ 足以认证两块谱不相交。报告多项式本身无需实根；所有混合及高次误差项都保留。这是充分证书，不声称给出了到整个碰撞集合的精确距离。

**相同的四个读数，线性与平方两种尺度。** 取 $0<h\le1/4$，令

$$
\begin{aligned}
A_h&=\operatorname{diag}(1-h,3),& B_h&=\operatorname{diag}(1+h,5),\\
p_h&=(x-1+h)(x-3),&q_h&=(x-1-h)(x-5),\\
R(p_h,q_h)&=-4h(4+h)(2-h),&|R(p_h,q_h)|&\ge119h/4.
\end{aligned}
$$

$h$ 为有理数时，最后一行对[根差乘积](lean:D5/S3/Algebra/RootDifferenceProducts.split_pair_difference_product)已由 Lean 验证，下面两列读数的[八个幂和](lean:D5/S3/Algebra/RootDifferenceProducts.split_pair_power_sums)也是。各块在 $h=0$ 也内部单重，唯一的块间碰撞发生于 $1$；对 $h>0$，最小块间间隙为 $2h$。分别读取两块的前两阶迹，或读取直和的前四阶普通迹，得到同样各含四个实数的列表

$$
\begin{aligned}
L_h&=(4-h,10-2h+h^2,6+h,26+2h+h^2),\\
U_h&=(10,36+2h^2,154+6h^2,708+12h^2+2h^4),\\
\|L_h-L_0\|_\infty&=2h+h^2,&\|U_h-U_0\|_\infty&=12h^2+2h^4.
\end{aligned}
$$

以两个指定精确列表为中心、各坐标半径为 $\varepsilon$ 的闭误差盒相交，当且仅当中心距离不超过 $2\varepsilon$。必要性来自三角不等式，充分性由中点给出。因此分离谱与上述碰撞谱的共同报告，带标签时从 $\varepsilon=h+h^2/2$ 开始出现，普通迹时从 $\varepsilon=6h^2+h^4$ 开始出现。若固定报告恰为分离谱的精确列表，相容阈值则为完整中心距离。这些都是指定两模型之间的精确阈值，未计算最近碰撞。

还可以证明两个尺度都有对**每份**报告成立的充分证书，而不只给出障碍。先设四个带标签读数各自误差不超过声明的 $\varepsilon\le h/4096$。此时 $\varepsilon\le1/16$，C.1 的二次式给出

$$
M_p\le9,\qquad M_q\le15,\qquad
\eta_p\le6\varepsilon,\qquad\eta_q\le8\varepsilon.
$$

具体地，二次多项式的误差和为 $(|\widehat a_1|+3/2)\varepsilon+\varepsilon^2/2$；报告第一矩的绝对值分别不超过 $65/16,101/16$，故得后两界。真实系数范数为 $8-4h\le8$ 和 $12+6h\le27/2$；再以真实数据为递推中心反向应用同一估计，即得前两界。误差多项式的各系数非负，故

$$
\mathcal B\le(15+8\varepsilon)^2(9+6\varepsilon)^2-15^2 9^2
\le50000\varepsilon.
$$

最后一个常数可直接展开核对：右侧差除以 $\varepsilon$ 随正 $\varepsilon$ 递增，在 $\varepsilon=1/16$ 时为 $740025/16<50000$。于是 $2\mathcal B\le100000h/4096<119h/4\le|R(p_h,q_h)|$。由行列式误差界，报告行列式的绝对值至少为 $|R|-\mathcal B>\mathcal B$；每份报告均通过分离证书。

再对四个普通迹，设各坐标误差不超过声明的 $\varepsilon\le h^2/10000$。真实多项式为

$$
P_h=\bigl((x-1)^2-h^2\bigr)(x-3)(x-5).
$$

选 C.2 的四个区间 $(1/2,1)$、$(1,3/2)$、$(5/2,7/2)$、$(9/2,11/2)$。有序护栏 $1/2,1,3/2,5/2,7/2,9/2,11/2$ 上的符号依次为 $+,-,+,+,-,-,+$。在 $1$ 处绝对值为 $8h^2$，其余六点的下界依次为

$$
135/64,\quad63/64,\quad175/64,\quad297/64,\quad585/64,\quad1615/64,
$$

都至少为 $8h^2$。真实系数范数为 $24(4-h^2)\le96$。因 $\varepsilon\le1$，C.1 给出 $B_j\le\varepsilon$；反向估计保证每个报告系数的绝对值至多为 $96$。所以实际求值误差及报告算出的包络，在所有护栏处均至多为

$$
96\varepsilon\sum_{j=1}^4j(11/2)^{4-j}=23748\varepsilon.
$$

此界的两倍严格小于 $8h^2$。每份报告因此都保留护栏符号，且报告值严格超过自身误差包络；C.2 在四个内部互不相交的开区间内各给出一枚单实根。

对于这条固定的横截碰撞族，带标签数据的充分半径和出现共同报告的半径均与 $h$ 同阶，普通数据的相应半径均与 $h^2$ 同阶。这里比较相同的标量读数个数，保留全部高阶迹项；没有声称标签在任意内部重根或多簇碰撞处都有同样优势。若标签来自上面的字符投影，须先证明归一化后的块迹误差；原始通道的误差不能直接照搬。算术应用还须证明标签与零点阶数对应、完整谱范围及遗漏谱的控制。有限分离证书本身不提供这些接口。

**究竟是哪种算术重数？** 上面的乘积判别式已把块内单重、块间分离与权重分开。相同区别也出现在算术分解中。设 $K/\mathbb Q$ 是群为 $G$ 的有限伽罗瓦扩张，$J\le G$，置 $F=K^J$。Artin 形式化中，此不动域的指数为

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

若把一个固定域乘积扩大为全部中间域，标签损失便有更精确的边界：[子域阶数与有理轨道](appendix-c-artin-subfield-orders.md#sec-om-appc-artin-subfields)给出完整手工恢复证明，区分 $S_3$ 的可恢复情形与 $C_3$ 的剩余歧义，并保留有符号阶数和独立全纯性条件。
