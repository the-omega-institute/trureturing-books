# Pick 矩阵与零点定位

[有限射流的对照](appendix-m-finite-jets-and-simplicity.md)说明，精确采样和有限正性仍允许远处出现重零点。这里追问需要增加哪些信息，才能用 Pick 矩阵判定零点的位置。对多项式，次数和根质量限制有限矩阵必须看见多少信息。对无穷乘积，探针的阶数和核所用的实轴都会影响结论。

## 完整次数界何时让有限正性具有判定力 {#sec-appm-complete-degree-pick}

有限射流对照中的无限支撑为何允许每个有限核严格正定，却仍有重零点？关键是区分三个问题：是否知道全部谱的尺寸、零点是否全实、每个零点是否单重。对具有完整次数界的实多项式，有限正性确实能判定实根性。下面给出**完整手工推导，未另经 Lean 验证**；这里暂不要求多项式为偶函数。

设非零实多项式 $p$ 有 $d$ 个不同复根 $r_j$，重数为正整数 $m_j$，其中有 $q$ 对不同的非实共轭根。共轭诱导一个对合 $\sigma$，满足 $r_{\sigma(j)}=\overline{r_j}$、$m_{\sigma(j)}=m_j$。取 $n$ 个互异的上半平面探针 $z_i$，每个均非 $p$ 的根，定义

$$
\begin{aligned}
h_p(z)&=-\frac{p'(z)}{p(z)}=-\sum_{j=1}^d\frac{m_j}{z-r_j},\\
(K_p)_{ik}&=\frac{h_p(z_i)-\overline{h_p(z_k)}}{z_i-\overline{z_k}},\\
C_{ij}&=\frac1{z_i-r_j},\qquad
W_{jk}=\begin{cases}m_j,&k=\sigma(j),\\0,&k\ne\sigma(j).\end{cases}
\end{aligned}
$$

核分母的虚部为 $\operatorname{Im}z_i+\operatorname{Im}z_k>0$。对共轭后的部分分式重编号，直接相减得到

$$
(K_p)_{ik}=\sum_j\frac{m_j}{(z_i-r_j)(\overline{z_k}-r_j)},
\qquad K_p=CWC^*.
$$

**共轭对产生负方向，实重根只改变正权重。** 实根给 $W$ 一个正块 $(m_j)$；一对非实共轭根给一个块 $\left(\begin{smallmatrix}0&m_j\\m_j&0\end{smallmatrix}\right)$，其特征值为 $m_j,-m_j$。故 $W$ 的惯性为 $(d-q,q,0)$，三个数依次计正、负、零特征值。列按不同根编排，不能把同一根的重数误当成不同列。

当 $n\ge d$ 时，$C$ 满列秩。若 $Cv=0$，将 $\sum_jv_j/(z-r_j)$ 乘以 $Q(z)=\prod_j(z-r_j)$，得到次数至多 $d-1$ 的多项式。它在至少 $d$ 个不同的非极点处为零，故恒为零；再代入 $r_j$ 得 $v_j\prod_{\ell\ne j}(r_j-r_\ell)=0$，所以 $v=0$。取可逆行变换 $S$ 使 $SC=[I_d;0]$，便有 $SK_pS^*=\operatorname{diag}(W,0_{n-d})$。Hermitian 合同保持惯性，因而

$$
\operatorname{inertia}(K_p)=(d-q,q,n-d),\qquad n\ge d.
$$

常数多项式对应 $d=q=0$ 与零矩阵。对任意 $n$，负特征值数至多为 $q$：$K_p$ 的负定子空间经 $C^*$ 单射到 $W$ 的负定子空间。采样不足时，这个上界不保证达到。

特别地，已知 $\deg p\le M$，在 $M$ 个互异且非根的上半平面点取样，则

$$
K_p\succeq0\quad\Longleftrightarrow\quad p\text{ 的全部根为实数},
\qquad \operatorname{rank}K_p=d.
$$

同一个 $M\times M$ 矩阵严格正定，当且仅当 $p$ 的次数恰为 $M$ 且有 $M$ 个简单实根。半正定本身不排除重根；例如 $p(z)=z^M$ 的矩阵在 $M\ge2$ 时秩仅为一。完整次数界与探针非根都是前提；若已知系数，可以检查 $p(z_i)\ne0$ 并更换不合格点，不能事先假定未知非实根不会落在探针上。

**每个更小的指定探针组都可能漏掉非实根。** 固定 $M\ge2$、$1\le n<M$ 及任意 $n$ 个互异上半平面探针。选互异实数 $a,b_1,\ldots,b_{M-2}$，令

$$
p_s(z)=((z-a)^2+s)\prod_{j=1}^{M-2}(z-b_j),\qquad s\ge0.
$$

$M=2$ 时乘积为空。$s=0$ 时有 $M-1$ 个不同实支撑点，$a$ 的权重为二。相应的 $n$ 行 Cauchy 矩阵任取 $n$ 列，都由刚才的清分母论证得到可逆方阵。因此它满行秩，正权重分解给出 $K_0\succ0$。记

$$
\eta=\min_i\operatorname{Im}z_i>0,\qquad
\rho=\min_i|z_i-a|>0,\qquad
\lambda_0=\lambda_{\min}(K_0)>0.
$$

对 $u=z-a$，其余实根的贡献相消，得到精确恒等式

$$
h_{p_s}(z)-h_{p_0}(z)=\frac{2s}{u(u^2+s)}.
$$

若 $0<s\le\rho^2/2$，则探针均非新根，且每个探针处的差绝对值至多 $4s/\rho^3$。又因 $|z_i-\overline{z_k}|\ge2\eta$，有

$$
|(K_s-K_0)_{ik}|\le\frac{4s}{\eta\rho^3},\qquad
\|K_s-K_0\|_{\rm op}\le\frac{4ns}{\eta\rho^3}.
$$

后一式来自 Hermitian 矩阵的最大绝对行和界。Rayleigh 商于是给出 $\lambda_{\min}(K_s)\ge\lambda_0-4ns/(\eta\rho^3)$。每个满足

$$
0<s<\min\left\{\frac{\rho^2}{2},
\frac{\lambda_0\eta\rho^3}{4n}\right\}
$$

的参数都保持指定矩阵严格正定，但 $p_s$ 恰有非实根对 $a\pm i\sqrt{s}$。可以取整数 $a,b_j$ 和足够小的正有理数 $s$；清除系数分母便得到同次数的整数多项式，而 $h_p,K_p$ 不变。

所以对 $M\ge2$，在次数至多 $M$ 的实多项式类中，以指定探针组的半正定性作为唯一接受条件时，$M$ 个探针充分且必要。零探针的条件为空，非实二次根对已给反例；$M=1$ 例外，因为次数至多一的实多项式无需探针便全实。这不是对可读取系数、其他数据或作非线性重建的所有算法的下界。

这里有限正性与零点定位之间的桥梁是完整根数控制，而非 RH 假设。不能给完成黎曼函数默配一个有限次数；无限乘积另需收敛、归一化与全谱控制。单重性仍是另一层信息：有限完整次数下严格正定可以读出它，前面的无限实支撑却能在含重根时让每个有限矩阵严格正定。接下来，无穷精确采样提供了不同的完整性条件。

## 根质量预算为何能省去一个探针 {#sec-appm-mass-budget-pick}

上面的最小探针数只针对未经中心化的 $K_p$。若把完整的整数次数上界也用作质量预算，便可减少一个有限探针。这是有限 Cauchy 特征、Schur 补与 Nevanlinna 约化之间的直接桥梁；以下仍是**完整手工推导，未另经 Lean 核验**。

先看二次多项式 $p_s(z)=(z-a)^2+s$，其中 $a,s$ 为实数。在上半平面的非零点 $z$，令 $H=h_{p_s}(z)$。直接计算得

$$
\begin{aligned}
K_{p_s}(z,z)&=\frac{2(|z-a|^2-s)}{|(z-a)^2+s|^2},\\
K_{p_s}(z,z)-\frac{|H|^2}{2}&=\frac{-2s}{|(z-a)^2+s|^2}.
\end{aligned}
$$

$s>0$ 时存在非实共轭根，第一行仍可能为正，第二行却必为负；$s=0$ 的重实根使第二行为零，$s<0$ 的两个单实根使它为正。减去的量来自已知总次数二，不能任意指定。

沿用前节的 $C,W,h_p,K_p$，设 $p$ 的次数为 $N\le M$，整数 $M\ge2$，并取 $n\ge M-1$ 个互异的上半平面非零点探针。这里“非零点”指 $p(z_i)\ne0$。记 $H_i=h_p(z_i)$，$H$ 为列向量，定义

$$
G_M=K_p-\frac{HH^*}{M},\qquad
A_M=\begin{pmatrix}K_p&-H\\-H^*&M\end{pmatrix}.
$$

则 $G_M\succeq0$ 当且仅当 $p$ 的根全实。更精确地，若 $d$ 是不同根的个数，$q$ 是不同非实共轭根对的个数，则按正、负、零的次序，

$$
\operatorname{inertia}(G_M)=
\begin{cases}
(d-q-1,q,n+1-d),&N=M,\\
(d-q,q,n-d),&N<M.
\end{cases}
$$

因此在 $n=M-1$ 时，$G_M\succ0$ 当且仅当根全为单实根且 $N\in\{M-1,M\}$。若已知次数恰为 $M$，这给出有限的单重性判据；半正定本身仍允许重实根。常数多项式属于第二种情形，$d=q=0$ 且 $G_M=0$。

**常数特征行补足一个方向。** 令 $\mathbf1$ 为根坐标中的全一列向量。前节的因子分解同时给出

$$
\begin{aligned}
CW\mathbf1&=-H,&\mathbf1^*W\mathbf1&=N,\\
T&=\begin{pmatrix}C\\\mathbf1^*\end{pmatrix},&
A_N&=TWT^*.
\end{aligned}
$$

多项式满足 $(iy)h_p(iy)\to-N$。将一个附加探针 $iy$ 送向无穷，并把其 Cauchy 特征行乘以 $iy$，便得到常数行，因为 $(iy)/(iy-r_j)\to1$；相应列乘以 $-iy$。故 $A_N$ 的底角确为无穷远总质量。$M>N$ 时，$A_M$ 另加正松弛量 $M-N$，不能把 $M$ 称作实际总质量。

若 $d\ge2$ 且 $Tv=0$，则 $\sum_jv_j=0$，且有理函数 $\sum_jv_j/(z-r_j)$ 在全部探针消失。乘以 $\prod_j(z-r_j)$ 后，分子的最高次系数是 $\sum_jv_j=0$，次数至多为 $d-2$。$n\ge d-1$ 个互异非极点零点迫使分子恒零，再代入各 $r_j$ 得 $v=0$。$d=1$ 时常数行直接给出单射。故 $T$ 比普通 Cauchy 矩阵少用一个有限探针仍有满列秩。

$N=M$ 时 $d\le M$，满列秩因子分解与前节相同的合同变换给出 $\operatorname{inertia}(A_M)=(d-q,q,n+1-d)$。另一方面，显式块消元为

$$
\begin{pmatrix}I&H/M\\0&1\end{pmatrix}
A_M
\begin{pmatrix}I&0\\H^*/M&1\end{pmatrix}
=\operatorname{diag}(G_M,M).
$$

移去正标量主元便得到第一条惯性公式。若 $0<N<M$，整数性给出 $d\le N\le M-1\le n$，所以普通 $C$ 已有满列秩。此时

$$
A_M=
\begin{pmatrix}C&0\\\mathbf1^*&1\end{pmatrix}
\operatorname{diag}(W,M-N)
\begin{pmatrix}C&0\\\mathbf1^*&1\end{pmatrix}^{*}.
$$

此特征矩阵也有满列秩：顶块先消去根坐标，底行再消去松弛坐标。正松弛量增加一个正方向，再移去主元 $M$ 即得第二条公式；$N=0$ 直接计算。两种情形的负指标均恰为 $q$，据此得到全实根判据。取 $n=M-1$，再比较 $d$ 与总次数 $N$，便得到上述正定与单重性分类。

**更小的预定中心化矩阵仍会漏检。** 固定 $0\le n<M-1$ 个探针，使用前节的 $p_s=((z-a)^2+s)\prod_{j=1}^{M-2}(z-b_j)$，其中所有实数 $a,b_j$ 互异。$s=0$ 时有 $M-1$ 个不同实支撑。$T$ 的行关系对应于

$$
\alpha_\infty+\sum_{i=1}^n\frac{\alpha_i}{z_i-x}
$$

在这些支撑上消失。清去 $n$ 个分母后，次数至多为 $n$ 的分子有至少 $n+1$ 个零点，故恒零；无穷远值及各主部分再给出所有系数为零。因此 $T$ 有满行秩，正权重使 $A_0\succ0$，其 Schur 补 $G_{M,0}\succ0$。连续性保证充分小的 $s>0$ 仍使两者正定，但 $p_s$ 已有非实根 $a\pm i\sqrt{s}$。

若 $n\ge1$，可保留前节的 $\eta,\rho$，改令 $\lambda_0=\lambda_{\min}(A_0)>0$。同一对数导数差值估计给出

$$
\begin{aligned}
\|A_s-A_0\|_{\rm op}&\le Bs,&
B&=\frac4{\rho^3}\max\{n/\eta+1,n\},\\
0<s&<\min\{\rho^2/2,\lambda_0/B\}.
\end{aligned}
$$

最后一行是保持正定的充分预算；$n=0$ 时空矩阵判据本来就是空条件，不使用未定义的 $\eta,\rho$。这证明 $M-1$ 对此中心化半正定判据是精确阈值，不是对所有能读取系数或其他数据的算法的下界。

**协方差与倒数变换。** 当全部根为实且 $N>0$ 时，设 $c_j$ 为 $C$ 的第 $j$ 列，$\mu=-H/N$。直接展开得

$$
\begin{aligned}
G_N&=\sum_jm_j(c_j-\mu)(c_j-\mu)^*,\\
G_M&=G_N+(1/N-1/M)HH^*.
\end{aligned}
$$

中心化去掉一个总质量方向。若所有采样 $H_i\ne0$，定义 $g=-N/h_p-z=Np/p'-z$，则除差直接给出

$$
K_g=N\operatorname{diag}(1/H_i)G_N\operatorname{diag}(1/H_i)^*.
$$

这把同一个有限证书写成无穷远归一化的倒数 Nevanlinna 约化；不主张它是新方法。增广矩阵的判据本身不要求 $H_i\ne0$。预算与探针数必须一起使用：对上述二次例子，若把锚值二改为 $\alpha>2$ 而仍只用一个探针，则中心化标量的分子变为 $2(1-2/\alpha)|z-a|^2-2s$，小的 $s>0$ 又可使它为正。

**无穷实谱明确拒绝每个有限预算。** 回到[有限射流附录中的无限配对乘积](appendix-m-finite-jets-and-simplicity.md#sec-appm-finite-jets-positivity)，写 $a_j=u_j^{-1/2}$。在 $iy$ 处，

$$
\begin{aligned}
h_F(iy)&=iyd_F(y),&
d_F(y)&=\sum_j\frac{2m_j}{a_j^2+y^2}>0,\\
y^2d_F(y)&=\sum_j\frac{2m_jy^2}{a_j^2+y^2}\longrightarrow\infty.
\end{aligned}
$$

加权可和性保证每个读数有限。最后的发散不需对无限总质量逐项作渐近展开：任取有限多个支撑，其各项随 $y$ 增大趋于 $2m_j$，且所有省略项非负。先选足够多的支撑，再令 $y$ 足够大，有限前缀就超过任意给定界；各项的单调性保证此后一直超过该界。

因此任意固定的有限 $M>0$ 都满足

$$
G_M(iy,iy)=d_F(y)\left(1-\frac{y^2d_F(y)}M\right)<0
\quad\text{当 }y\text{ 充分大时}.
$$

例如单实零点配对乘积 $a_j=j,m_j=1$，当 $y\ge M+1$、$M$ 为正整数时，前 $M+1$ 项各至少为一，已经证明负性。即使全部零点实且单，有限预算也会失败。故此有限维桥梁不能向 $\Xi$ 偷渡一个有限根质量；实际算术路线需要另外证明归一化或完整无穷尾部控制。它既未决定实际零点的重数，也未给出新的 Hecke、Dedekind 或 Artin GRH 结果。下一节的无穷精确采样使用的是不同的完备性前提。

## 每一对高度都通过，三个高度仍可失败 {#sec-appm-pairwise-pick-localization}

上述实零点乘积给出任意阶正定矩阵，却不保证单重性。若要反过来用正性判定零点是否在实轴上，矩阵的阶数也不能省略：即使精确检验安全区域内的**每一对**虚轴高度，仍可能漏掉非实零点。下面给出完整手工推导，不另作 Lean 验证声明；此处暂把比较类扩大到允许非实零点的实偶整函数。

取 $a,b>0$，定义归一化四次多项式及其读数

$$
\begin{aligned}
Q(z)&=\frac{((z-a)^2+b^2)((z+a)^2+b^2)}{(a^2+b^2)^2},&
h&=-Q'/Q,\\
c&=a^2-b^2,& k&=4a^2b^2,\\
D(y)&=(y^2+c)^2+k,&
d(y)&=\frac{\operatorname{Im}h(iy)}y
=\frac{4(y^2+c)}{D(y)}.
\end{aligned}
$$

$Q(0)=1$，四个零点 $\pm a\pm ib$ 均非实且单重。只在 $y_i>b$ 取互异虚轴探针，使用相对于**原实轴**的矩阵

$$
P_{ij}=\frac{h(iy_i)-\overline{h(iy_j)}}{i(y_i+y_j)}
=\frac{y_i d(y_i)+y_j d(y_j)}{y_i+y_j}.
$$

分母始终为 $y_i+y_j$，不把坐标移到零带边界。此族有如下锐界：所有不同双高度矩阵均半正定，当且仅当 $a\ge2b$；在该范围，它们实际上全部正定，而**每个**不同三高度矩阵恰有两个正特征值和一个负特征值。这里量化的是整个 $y>b$ 区域内的虚轴探针，不是任意复节点，也不是改变下端截断后的阈值。

**双高度的精确阈值。** 展开 $Q$ 的分子得到 $z^4-2cz^2+(a^2+b^2)^2$，直接微分便给出 $h(iy)=iyd(y)$。因 $y^2+c>a^2>0$，任一单高度读数为正。一般双高度矩阵满足

$$
\det P_2=-\frac{(d(x)-d(y))(x^2d(x)-y^2d(y))}{(x+y)^2}.
$$

令 $A=(x^2+c)(y^2+c)$，代入并分别通分两个差值得

$$
\det P_2=
\frac{16(x-y)^2(A-k)\{cA+k(x^2+y^2+c)\}}
{D(x)^2D(y)^2}.
$$

若 $a\ge2b$，则 $c>0$、$A>a^4\ge k$，第二个花括号也为正，因此不同高度给出正定矩阵。反之，若 $0<a<2b$，让 $x,y$ 从上方趋向 $b$。两个决定符号的因子分别趋向

$$
\begin{aligned}
A-k&\longrightarrow a^2(a^2-4b^2)<0,\\
cA+k(x^2+y^2+c)&\longrightarrow
a^2(a^4+3a^2b^2+4b^4)>0.
\end{aligned}
$$

连续性使这两个符号在一个邻域内保持；在该邻域选取不同的 $x,y>b$，便有负行列式。虽然极限处 $(x-y)^2=0$，附近不同探针的负号仍严格。这也证明边界 $a=2b$ 包含在正定一侧。

**三高度的负方向。** 写

$$
V=\prod_{i<j}(y_j-y_i),\quad S=\sum_i y_i^2,\quad
E=\sum_{i<j}y_i^2y_j^2,\quad T=\prod_i y_i^2.
$$

精确恒等式为

$$
\det P_3=-\frac{64kV^2\{(c^2+k)(c^2-k+cS+E)+cT\}}
{\prod_{i=1}^3D(y_i)^2}.
$$

为核对该恒等式，置 $v(y)=(1,y,y^2,y^3)^T$ 和

$$
M=\begin{pmatrix}
c(c^2+k)&0&c^2+k&0\\
0&c^2-k&0&c\\
c^2+k&0&c&0\\
0&c&0&1
\end{pmatrix}.
$$

乘以 $x+y$ 并展开可得 $P(x,y)=4v(x)^TMv(y)/(D(x)D(y))$。令 $W$ 的三行为 $v(y_i)^T$，并以 $e_1,e_2,e_3$ 表示三个高度的初等对称多项式。$W$ 的带符号三阶子式是 $V$ 乘以 $\prod_i(t-y_i)$ 的系数，至多差一个共同符号。因此 Cauchy–Binet 展开给出

$$
\begin{aligned}
q&=(-e_3,e_2,-e_1,1)^T,\\
\det(WMW^T)&=V^2q^T\operatorname{adj}(M)q,\\
q^T\operatorname{adj}(M)q
&=k(c^2+k)\{k-(e_2-c)^2-ce_1^2+2e_1e_3\}-kce_3^2\\
&=-k\{(c^2+k)(c^2-k+cS+E)+cT\}.
\end{aligned}
$$

倒数第二行可由 $M$ 的偶、奇坐标两个 $2\times2$ 块计算，它们的行列式分别为 $-k(c^2+k)$ 与 $-k$；最后用 $S=e_1^2-2e_2$、$E=e_2^2-2e_1e_3$、$T=e_3^2$。再乘回三个 $4/D(y_i)^2$ 因子便得到所述行列式。

当 $a\ge2b$ 时，$c>0$ 且 $y_i^2>b^2$，故

$$
c^2-k+cS+E>
c^2-k+3cb^2+3b^4
=a^4-3a^2b^2+b^4\ge5b^4>0.
$$

最后一步令 $u=a^2/b^2\ge4$，使用 $u^2-3u+1-5=(u-4)(u+1)\ge0$。其余因子均为正，且不同高度使 $V\ne0$，所以 $\det P_3<0$。首个双高度主块正定，其 Schur 补为负，因而惯性恰为 $(2,1)$。此族首次失败的矩阵阶数正是三。

**一条含无穷实谱的反例。** 取 $a=2,b=1$ 和高度 $2,3,4$，直接代入得到

$$
\begin{aligned}
P&=\begin{pmatrix}
28/65&229/650&524/1885\\
229/650&3/10&919/3770\\
524/1885&919/3770&76/377
\end{pmatrix},\\
\det P&=-\frac{3024}{1154798125},\\
w&=(30455,-86640,62611)^T,&
w^TPw&=-\frac{26115264}{13}=-\gamma<0.
\end{aligned}
$$

取 $R>0$，令 $H_R(z)=\prod_{n\ge0}(1-z^2/(R2^n)^2)$。逆平方和为 $4/(3R^2)$，所以乘积局部一致收敛，且只有无穷多个互异单重实零点对。一个实根对 $\pm t$ 的虚轴核为

$$
K_t(ix,iy)=\frac{2(t^2+xy)}{(t^2+x^2)(t^2+y^2)}.
$$

这是两个实根特征组成的半正定 Gram 核，各特征模长至多 $1/t$，故各项绝对值至多 $2/t^2$。配对对数导数级数在零点之外局部收敛，给出核的可加性。于是 $F=QH_R$ 的所有双高度矩阵仍正定，新增核的每个矩阵元绝对值至多 $8/(3R^2)$。在选定的三高度上，

$$
w^TP_Fw\le-\gamma+\frac{8\lVert w\rVert_1^2}{3R^2}.
$$

取 $R=400$，新增上界为 $2691187203/5000<26115264/13$，所以这个固定三高度仍有负方向。这个归一化实偶整函数的零点全部单重且位于 $|\operatorname{Im}z|\le1$，却通过所有双高度检验。任意实谱因子可能掩盖负方向；这里只保留所选三高度，不把四次多项式的“每个三高度”结论转移给乘积。

显式二进制乘积 $H_R$ 的阶为零：在 $2^n\le r/R$ 与其余指标之间拆分 $\sum_n\log(1+r^2/(R2^n)^2)$，分别用 $O(\log(e+r/R))$ 个至多 $O(\log(e+r/R))$ 的项和几何尾和，得到对数最大模的 $O(\log^2(e+r/R))$ 上界。若改取[一阶乘积 $F_*$](appendix-m-finite-jets-and-simplicity.md#sec-appm-finite-jets-arithmetic-boundary) 的充分远尾部，则 $2\sum_{t>R}m_t/t^2\to0$，同一负向量也保持；删除有限个根对并加入四元组使计数仅改变 $O_R(1)$，保留其一阶增长与原有计数主项。这仍不保留 Euler 乘积、算术显式公式或作为同一个 $\Xi$ 函数的身份。此例说明局域化所需的矩阵量词，既不否定经典 RH 与狄利克雷 GRH 的既有证明，也不决定实际零点的单重性或一般 Hecke、Dedekind、Artin GRH。

## 高处的全阶正性为何必须锚定原实轴 {#sec-appm-original-axis-pick-localization}

前节比较两个已知实零点函数的精确读数。现在允许零点离开实轴，但把全部零点限制在已知水平带内。问题变为：只在带上方采样，能否判定整个零点集是否实？以下是**完整手工推导，未经额外 Lean 验证**；有限插值与有界全纯函数唯一性是经典工具。

考虑完整的归一化配对乘积

$$
F(z)=\prod_j(1-z^2/a_j^2)^{m_j},\qquad
a_j\ne0,\quad m_j\in\mathbb Z_{\ge1},\quad
\sum_j\frac{m_j}{|a_j|^2}<\infty,\qquad
|\operatorname{Im}a_j|\le b.
$$

假定 $b\ge0$，至少有一个因子，不同指标代表不同的零点对 $\{a_j,-a_j\}$，且完整带重数零点集在共轭下不变。有限乘积也允许；不另乘无零点的指数因子。可和性给出局部一致收敛、实偶整函数与 $F(0)=1$。令 $h=-F'/F$。它在上半平面亚纯，在每个重数为 $m$ 的零点有留数 $-m$；成对求和的对数导数级数在零点集外局部一致收敛。

写 $H_\eta=\{z:\operatorname{Im}z>\eta\}$。若 $y>b$，每个零点 $\lambda$ 都满足

$$
\operatorname{Im}\frac1{\lambda-z}
=\frac{y-\operatorname{Im}\lambda}{|\lambda-z|^2}>0,
\qquad z=x+iy.
$$

因此 $h:H_b\to H_0$ 全纯；这里用的是整个安全半平面的映射性质。实偶对称性还给出 $h(iy)=iyd(y)$，其中 $d(y)=\operatorname{Im}h(iy)/y>0$。

固定 $\eta\ge b$，取互异高度 $y_n>\eta$，令 $t_n=y_n-\eta$ 并假定 $\sum_n t_n/(1+t_n^2)=\infty$，例如 $y_n=\eta+n$。保持分母锚定在**原实轴**，定义

$$
P_N(j,k)=\frac{h(iy_j)-\overline{h(iy_k)}}{i(y_j+y_k)}
=\frac{y_jd(y_j)+y_kd(y_k)}{y_j+y_k},\qquad 1\le j,k\le N.
$$

则 $F$ 的全部零点实，当且仅当每个 $N$ 的 $P_N$ 都半正定。每个高度的一个精确实对角读数就给出整个矩阵；一般非偶函数不享有这种复值恢复。这里要求**所有有限阶**，不假定总次数、有限总质量或单重性。

**有限插值，包括奇异半正定矩阵。** 对单位圆盘中互异节点 $\alpha_j$ 与目标 $\beta_j$，设

$$
T_{jk}=\frac{1-\beta_j\overline{\beta_k}}
{1-\alpha_j\overline{\alpha_k}},\qquad
\theta_c(v)=\frac{v-c}{1-\bar c v}.
$$

若 $T$ 正定，令 $A_j=\theta_{\alpha_1}(\alpha_j)$、$B_j=\theta_{\beta_1}(\beta_j)$。变换后的 Pick 矩阵为 $DTD^*$，其中 $D_j=\sqrt{(1-|\beta_1|^2)/(1-|\alpha_1|^2)}(1-\overline{\alpha_1}\alpha_j)/(1-\overline{\beta_1}\beta_j)$，且其首行、首列均为一。对 $j\ge2$ 令 $c_j=B_j/A_j$；首元的 Schur 补为

$$
A_j\overline{A_k}\,
\frac{1-c_j\overline{c_k}}{1-A_j\overline{A_k}}.
$$

因此缩小后的 Pick 矩阵正定，且由对角元知 $|c_j|<1$。归纳构造圆盘值全纯函数 $g$，满足 $g(A_j)=c_j$，再取 $f(v)=\theta_{\beta_1}^{-1}(\theta_{\alpha_1}(v)g(\theta_{\alpha_1}(v)))$。它插值全部原数据；单节点情形取常函数。

若 $T$ 仅半正定，以 $r\beta_j$ 代替目标，$0<r<1$。新矩阵为

$$
T_r=r^2T+(1-r^2)S,\qquad
S_{jk}=\frac1{1-\alpha_j\overline{\alpha_k}}.
$$

$S$ 正定：展开为幂矩平方和，前 $N$ 个幂矩与互异节点的 Vandermonde 行列式已排除非零零向量。故可先构造 $f_r$，再令 $r\uparrow1$。圆盘有界全纯函数的 Taylor 系数绝对值至多一；逐系数取对角子列，以几何尾和控制紧子圆盘，得到局部一致收敛子列。极限插值全部目标，首个目标严格在圆盘内，最大值原理排除边界常值极限。于是奇异情形也有圆盘值插值。

对半平面节点 $z_j$ 与目标 $w_j\in H_0$，取 $\alpha_j=(z_j-i)/(z_j+i)$、$\beta_j=(w_j-i)/(w_j+i)$。圆盘矩阵与半平面矩阵通过非零对角元 $(z_j+i)/(w_j+i)$ 合同。因此每个半正定 $P_N$ 都有全纯插值 $q_N:H_0\to H_0$。

**把各阶插值变为同一个延拓。** 先把定义域 $H_0$ 共形映到单位圆盘，再对 $(q_N-i)/(q_N+i)$ 使用同一系数紧性论证，令子列的 $N\to\infty$。所有函数在 $iy_1$ 取同一个圆盘内值，故极限仍严格圆盘值。逆 Cayley 变换给出 $q:H_0\to H_0$，同时匹配全部 $h(iy_n)$；不能预先假定各阶插值彼此兼容。

在 $H_\eta$ 上，$B_h=(h-i)/(h+i)$ 与 $B_q=(q-i)/(q+i)$ 都有界于一。用前节已证明的有限 Blaschke 除法，移坐标 $\zeta=z-i\eta$，得到

$$
|B_h(z)-B_q(z)|\le2\prod_{n=1}^N
\left|\frac{\zeta-it_n}{\zeta+it_n}\right|.
$$

前节同一估计与 $\sum_n t_n/(1+t_n^2)=\infty$ 迫使右侧趋零。所以 $h=q$ 在 $H_\eta$ 成立，再由亚纯恒等定理延伸到连通的 $H_0$。因此 $h$ 在整个上半平面无极点。若 $F$ 有非实零点，共轭对称性给出上半平面零点；局部分解 $F(z)=(z-\lambda)^mG(z)$、$G(\lambda)\ne0$ 给出 $h=-m/(z-\lambda)-G'/G$ 的真实极点，矛盾。反向由前文实支撑的绝对收敛 Gram 展开得到全部 $P_N$ 半正定。无限不同实支撑时它们甚至严格正定，而正整数重数无需等于一。

安全映射条件不能换成仅在节点的虚部为正。例如 $\eta=1$ 时，$h_{\mathrm{bad}}(z)=z+\sinh(\pi z)/(z-i/2)$ 在 $H_1$ 全纯，在每个 $y_n=1+n$ 都满足 $h_{\mathrm{bad}}(iy_n)=iy_n$，所有原轴矩阵都是全一矩阵。但它在 $i/2$ 有真实极点，故不满足整个 $H_1$ 上的映射条件。这只是一般亚纯函数的负对照，不是上述规范乘积类的反例。

**移动分母会丢失所要判定的信息。** 若改用

$$
P_N^\eta(j,k)=\frac{h(iy_j)-\overline{h(iy_k)}}
{i(y_j+y_k-2\eta)},
$$

则带内零点是否实都不影响全阶半正定性。直接证明如下。对一个零点置 $g_\lambda(z)=1/(\lambda-z)$、$\delta=\eta-\operatorname{Im}\lambda\ge0$，令 $\zeta=z-i\eta$、$\omega=w-i\eta$。其移轴核为

$$
\frac{g_\lambda(z)-\overline{g_\lambda(w)}}
{z-\bar w-2i\eta}
=g_\lambda(z)\overline{g_\lambda(w)}
\left(1+\frac{2\delta i}{\zeta-\bar\omega}\right),\qquad
\frac{i}{\zeta-\bar\omega}
=\int_0^\infty e^{i\zeta t}\overline{e^{i\omega t}}\,dt.
$$

这是常数特征与非负积分特征的 Gram 核之和。完整核按重数求和；固定带宽与逆平方可和性保证绝对收敛。因此移轴后的所有阶自动通过，不能据此定位到原实轴。

即使不移动分母，**只测所有高处的标量对角也不足够**。取 $0<b<\eta$ 与 $F(z)=1+z^2/b^2$，零点为 $\pm ib$，但每个 $z=x+iy$、$y>b$ 都有

$$
\frac{\operatorname{Im}h(z)}y
=\frac{2(x^2+y^2-b^2)}{|z^2+b^2|^2}>0,\qquad
\det P_2=-\frac{4b^2(y_1-y_2)^2}
{(y_1^2-b^2)^2(y_2^2-b^2)^2}<0
\quad(y_1\ne y_2).
$$

关系型的两点检验检出了全部标量检验遗漏的非实根。仍取 $0<b<\eta$，任何预设有限矩阵也不能取代全阶量词：固定一个具有无穷不同实支撑的原函数 $H$，以及互异节点 $z_1,\ldots,z_q\in H_\eta$；对应矩阵最小特征值为 $\delta_*>0$。乘上远处四根因子

$$
Q_{R,b}(z)=\frac{((z-R)^2+b^2)((z+R)^2+b^2)}{(R^2+b^2)^2},
\qquad F_R=H Q_{R,b}.
$$

它在 $\pm R\pm ib$ 有非实零点。若 $S=\max_j|z_j|$、$R>2(S+b)$，共轭重排后的原轴核之四项各至多 $4/R^2$，故矩阵扰动算子范数至多 $16q/R^2$。再取 $16q/R^2<\delta_*$，给定矩阵仍严格正定。所有高处标量对角也仍为正：四根因子是两个移中心二根因子的乘积，应用上式即可。每个有限前缀各有这样的反例；但每个固定非实函数在所选无穷序列上终会出现失败前缀。这两个量词不能交换。

这个准则定位零点，仍容许实重零点。用于实际 $\Xi$ 时，须提供同一坐标的完整规范乘积、零点带与响应恒等式，并独立取得所有原轴矩阵不等式；它本身没有取得算术正性。由[已冻结的经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)推出这些正性是有效后果，但不是另一条独立证明，也不解决单重性或更一般的 Hecke、Dedekind、Artin GRH。
