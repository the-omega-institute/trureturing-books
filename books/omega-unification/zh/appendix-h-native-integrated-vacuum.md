# 规定相位下五步 Weyl 积分真空的最终正性 {#sec-ou-apph-native-integrated-vacuum}

对于《Omega Unification》中“Reflection obstructions for five-step Weyl fields on closed half-lattices”的式 (12)、(17) 及第 6 节范围说明所留下的无插入费米子积分问题 [3]，答案是：原热规范–Higgs 权重的每个充分大的有限实数幂都给出严格正的积分。结论适用于原来的 $5^4$ 格点、每一组固定的合法正截断，保留原 Higgs 对齐和 Kato 相位、全部规范与 Higgs 涨落，以及全部平坦闭回路输运。证明在中心闭回路输运平移下比较权重，并证明一个在平坦场奇异点处仍然成立的配分函数比较。我们既不假定平坦场上的极限测度，也不用这种测度代替有限幂积分。

本节完整保留 Auric 和 Lexa 的书面证明，[英文原稿](https://github.com/the-omega-institute/trureturing-books/blob/2b3cdf40d80ec817a440c8be288713c619f33276/books/omega-unification/en/appendix-h-native-integrated-vacuum.md)与[中文原稿](https://github.com/the-omega-institute/trureturing-books/blob/2b3cdf40d80ec817a440c8be288713c619f33276/books/omega-unification/zh/appendix-h-native-integrated-vacuum.md)均有固定版本；形式化由[请求 #4482](https://github.com/the-omega-institute/trureturing-requests/issues/4482)跟踪。

## 1. 原积分与结论 {#sec-ou-apph-native-integrated-vacuum-original}

令 $X=(\mathbb Z/5)^4$，空间周期而时间反周期。取

$$
G=S(U(3)\times U(2)),\qquad D=V\oplus W=\mathbb C^3\oplus\mathbb C^2,
\qquad \mathcal R=D^*\oplus\Lambda^2D,\qquad R_{16}=\mathcal R\oplus\mathbf1.
\tag{1}
$$

每条正坐标边 $e=(x,y)$、$y=x+\hat i$ 上的 $U_e=(A_e,B_e)\in G$ 从 $y$ 输运至 $x$，反向使用逆矩阵。每个格点给定 $r_x>0$，写成 $\phi_x=r_xn_x$，其中 $n_x\in S^3\subset W$。参考概率 $\lambda$ 是各边 Haar 概率与各点完整球面均匀概率的独立乘积，因而包含所有方向相位。格点规范作用为

$$
(U_{xy},n_x)\longmapsto(k_xU_{xy}k_y^{-1},W(k_x)n_x).
$$

每个坐标小方格只计一次，定义

$$
\epsilon_\square=\|\mathcal R(U_\square)-I\|_{\rm HS},\qquad
 d_e=\|n_x-B_en_y\|,
\tag{2}
$$

所有向量范数均为 Euclidean 范数。矩阵或算子的不带下标范数均为诱导算子范数；$\|M\|_{\rm HS}^2=\operatorname{Tr}(M^\dagger M)$ 使用未归一化的迹。特别地，在 $n$ 维定义域上有 $\|M\|_{\rm HS}\le\sqrt n\|M\|$，而 Hilbert–Schmidt 范数的平方在直和上相加。置 $L=252$、$u(s)=s-\log(1+s)$、$C=u(L)$，并令

$$
\begin{aligned}
 w_p(s)&=(1-u(s)/C)_+^p,\\
 W_p&=\prod_\square w_p(L\epsilon_\square/a)\prod_e w_p(Ld_e/d)
       =W_1^p,\\
 Z_p&=\int W_p\,d\lambda,\qquad d\mu_p=Z_p^{-1}W_p\,d\lambda .
\end{aligned}
\tag{3}
$$

这里 $p=\alpha\beta$，其中 $\alpha,\beta$ 均为有限正数。为明确“合法”的含义，写 $\theta_5=-\sum_{i=1}^4\theta_i$、$\bar s=\frac15\sum_{i=1}^5\sin\theta_i$，取

$$
\begin{aligned}
 b_\theta&=61/40-\sum_{i=1}^5\cos\theta_i,\\
 h_\theta^2&=b_\theta^2+\sum_{i=1}^5(\sin\theta_i-\bar s)^2,
 \qquad c_0=\min_{\mathbb T^4}h_\theta,\\
 0<c_*&\le c_0,\quad N=\lceil32\pi/c_*\rceil,\quad g_0=c_*/2,\\
 0<a&\le c_*/(48N),\qquad 0<d\le g_0/8.
\end{aligned}
\tag{4}
$$

已有间隙定理 [1，定理 1，证明第 2.2–2.3 节] 给出 $1/1000<c_0\le1/40$，并证明 $0<Z_p<1$、正密度集合为

$$
\Omega=\{\epsilon_\square<a\text{ for every plaquette},\ d_e<d\text{ for every edge}\},
\qquad \operatorname{supp}\mu_p=\overline\Omega.
\tag{5}
$$

达到截断时权重为零。等号场属于支撑，当且仅当能够由同时满足全部严格不等式的场逼近。

Pauli 矩阵 $X_1,X_2,X_3$ 按 $x,y,z$ 排序。在维数为 $40000$ 的 $\mathcal H=\mathbb C^4\otimes\ell^2(X,R_{16})$ 上使用

$$
\begin{aligned}
 (\gamma_1,\gamma_2,\gamma_3,\gamma_4)
 &=(X_1\otimes I,X_2\otimes I,X_3\otimes X_1,X_3\otimes X_2),\\
 \chi&=\gamma_1\gamma_2\gamma_3\gamma_4,\\
 v_i&=\gamma_i-\frac{1-1/\sqrt5}{4}\sum_{j=1}^4\gamma_j\quad(i\le4),
 \qquad v_5=-\sum_{i=1}^4v_i,\\
 (T_if)(x)&=\eta_i^{\mathbf1_{x_i=4}}R_{16}(U_i(x))f(x+\hat i),
 \qquad\eta=(1,1,1,-1),\\
 T_5&=(T_1T_2T_3T_4)^\dagger,\\
 H&=\frac{61}{40}\chi+
 \sum_{i=1}^5\left(\frac{\chi(v_i-I)}2\otimes T_i+\mathrm{h.c.}\right),\\
 P&=(I+\operatorname{sign}H)/2,\qquad Q=(I+\chi)/2,
 \qquad D_{\rm ov}=I+\chi\operatorname{sign}H.
\end{aligned}
\tag{6}
$$

共同质量为 $139/40$，固定的自由惰性单态也使用此质量。第五步始终是这个有序逆乘积，包含乘积诱导的自旋符号，尤其不是一条独立的第五方向边。记 $m=\operatorname{rank}Q=20000$、$n_P=\operatorname{rank}P$。局部正交列标架 $p_F,q_F$ 给出独立场与动能矩阵

$$
\psi=p_Fc,\qquad \bar\psi=\bar c q_F^\dagger,
\qquad D_L=q_F^\dagger D_{\rm ov}p_F=2q_F^\dagger p_F.
\tag{7}
$$

相位是问题的一部分，必须明确保留。对单位列向量取

$$
S(z)=\begin{pmatrix}\bar z_2&z_1\\-\bar z_1&z_2\end{pmatrix},\quad
 a'_x=(I_3,S(n_x)^{-1}),\quad F_0=\rho((a')^{-1}).
$$

在对齐标架中令 $B'_e=S(n_x)^\dagger B_eS(n_y)$，使用原路径

$$
U'_s(e)=\left(A_e,\exp(s\log S(B'_ee_2))
                    \operatorname{diag}(\det B'_e,1)\right),
\quad 0\le s\le1,\qquad e_2=(0,1)^t.
\tag{8}
$$

对数取主值。在整个支撑上，[1，式 (13)–(14)] 对两个带电块给出

$$
\Delta>g_0,\qquad
\min_s\Delta(U'_s)>g_0-b(d)>0,\qquad
 b(t)=4t(1+\sqrt{1-t^2/4}).
\tag{9}
$$

由于 $0<d<1$ 时 $b(d)<8d$，这也涵盖 (4) 的两个上端点。单态具有自由间隙。路径本身不必留在玻色概率的支撑内。

在 $s=0$ 时各边属于

$$
H_2=\{(A,\operatorname{diag}((\det A)^{-1},1)):A\in U(3)\}.
\tag{10}
$$

令 $E=V\oplus(\det V)^{-1}$，于是 $D=E\oplus\mathbf1$、$\det E=1$，且

$$
R_{16}|_{H_2}=E^*\oplus\mathbf1\oplus\Lambda^2E\oplus E\oplus\mathbf1.
\tag{11}
$$

固定的物质反酉映射 $j_m$ 通过 Hermitian 对偶交换 $E^*,E$，在两个单态上取共轭，在 $\Lambda^2E$ 上由 $u\wedge j_mv=\langle v,u\rangle\operatorname{vol}_E$ 定义。这里体积按坐标顺序，内积对第二个变量线性。在固定的对偶和外积基中，$j_m=M\,\mathrm{conj}$，其中 $M$ 是实对合矩阵。取

$$
J=(\gamma_2\gamma_4\otimes M)\,\mathrm{conj},\qquad J^2=-I.
$$

它与端点算子交换，并保持 $Q$。令 $p_0,q_0$ 为 $P_0,Q$ 的配对正交基 $u_1,Ju_1,\ldots$ 的规范单位顶外积。这种外积与配对基的选择无关，零秩也包括在内：与 $J$ 交换的酉映射行列式为一。直和按 $D^*,\Lambda^2D,\mathbf1$ 排序，惰性单态使用固定的自由配对体积。对 $P_s=P(U'_s)$，定义

$$
\dot K_s=[\dot P_s,P_s]K_s,\quad K_0=I,\quad
p_1=(\det K_{1|P_0})p_0,\qquad
\sigma=F_0\cdot(q_0\otimes p_1^\vee),\quad p_1^\vee(p_1)=1.
\tag{12}
$$

这里行列式指顶外积，$\vee$ 指复线性对偶。构造的光滑性、规范等变性及其原相位见 [2，定理第 2 部分及证明第 4–6 节；3，式 (9)–(11)]。由 (9)，此构造在紧支撑的一个开邻域内有效。

先列后行排序：$\theta=(c_1,\ldots,c_{n_P},\bar c_1,\ldots,\bar c_m)$，并记 $e_F=(\bigwedge q_F)\otimes(\bigwedge p_F)^\vee$。精确带源积分是

$$
\begin{aligned}
\mathcal I_u(T)&=\frac{e_F}{\sigma(u)}
 [c_1\cdots c_{n_P}\bar c_1\cdots\bar c_m]
 e^{-\bar cD_Lc}T(u,p_Fc,\bar c q_F^\dagger),\\
\mathcal I_p(T)&=Z_p^{-1}\int W_p(u)\mathcal I_u(T)\,d\lambda(u).
\end{aligned}
\tag{13}
$$

这里只作玻色归一化，尚未除以费米子真空。与 $W_p$ 的乘积在其支撑外定义为零，不需要在有间隙域外选择截面。定义支撑上的连续规范不变标量

$$
D(u)=
\begin{cases}
\displaystyle \frac{e_F}{\sigma(u)}\det(q_F^\dagger p_F),&n_P=m,\\
0,&n_P\ne m.
\end{cases}
\tag{14}
$$

这里的 $D(u)$ 是标量，区别于 (1) 的定义表示 $D$。标架变换在 (13)–(14) 中相消。由于两个体积均为单位且投影是压缩映射，$|D(u)|\le1$。正谱秩的局部常值性保证不等秩分支上的零定义也是连续的。

正如 [3，式 (17)]，先列后行提取给出

$$
\mathcal I_u(1)=(-1)^{m(m-1)/2}2^mD(u)=2^mD(u),
\qquad
\mathcal I_p(1)=\frac{2^m}{Z_p}\int W_pD\,d\lambda.
\tag{15}
$$

具体地，$-\bar c_ic_j=c_j\bar c_i$，而将 $m$ 个列–行对整理为规定顺序的符号为 $(-1)^{m(m-1)/2}$，在 $m=20000$ 时等于一。秩不等时，密度无法同时耗尽两组独立变量；秩相等而 $D_L$ 奇异时，行列式为零。

::: {.theorem #thm-ou-apph-native-integrated-vacuum title="规定相位下积分真空的最终正性" status="written-proof" proof="pf-ou-apph-native-integrated-vacuum" repository="https://github.com/the-omega-institute/trureturing-books" source="§1, Theorem" request="https://github.com/the-omega-institute/trureturing-requests/issues/4482"}
对每组固定的 (4) 截断及任意给定的正半径数组，原配对相位下的 $\mathcal I_p(1)$ 对每个有限实数 $p\ge63$ 都为实数。存在有限常数 $p_0\ge63$、$\delta_*>0$，可依赖于固定截断与格点盒，使

$$
\mathcal I_p(1)\ge\delta_*\qquad\text{for every finite real }p\ge p_0.
\tag{16}
$$

因而，不作玻色归一化的真空 $Z_p\mathcal I_p(1)$ 在同一尾区间也严格正。我们不对后者声称正的一致下界。(16) 的常数为存在性结论；不声称数值阈值、收敛速率、截断趋零的一致性，或体积及连续极限的一致性。在这个单位列向量概率律中，积分本身不依赖于给定的正半径。

:::

新的推理在第 3–5 节。局部参考场真空结果 [5] 本身不能推出 (16)，[3，式 (24)–(25)] 的局部化插入矩也不能。

::: {.proof #pf-ou-apph-native-integrated-vacuum}

## 2. 规定相位下的实性 {#sec-ou-apph-native-integrated-vacuum-reality}

用 $\bar u=(\bar U,\bar n)$ 表示坐标共轭。在整个系数空间上定义

$$
\mathfrak C=(\gamma_2\gamma_4\otimes I)\,\mathrm{conj}.
\tag{17}
$$

实矩阵 $\gamma_2\gamma_4$ 的平方为 $-I$；它与实矩阵 $\gamma_1,\gamma_3$ 交换，与纯虚矩阵 $\gamma_2,\gamma_4$ 反交换。因此 $\mathfrak C$ 固定 (6) 的每个自旋系数。实边界符号及 $R_{16}(\bar U)=\overline{R_{16}(U)}$ 给出

$$
H(\bar U)=\mathfrak C H(U)\mathfrak C^{-1},\qquad
P(\bar U)=\mathfrak C P(U)\mathfrak C^{-1},\qquad
\mathfrak C Q\mathfrak C^{-1}=Q.
$$

这一检查逐因子覆盖有序第五步。由 $S(\bar z)=\overline{S(z)}$、主值对数的共轭协变性及 (8)，整个对齐路径也按同样方式共轭。Kato 方程的唯一性随即给出输运的共轭关系。

端点上 $J=(\gamma_2\gamma_4\otimes M)\mathrm{conj}$，其中 $M$ 为实矩阵，故 $\mathfrak C J=J\mathfrak C$。任何配对基在 $\mathfrak C$ 下的像，都是共轭端点的配对基。因此它将 $p_0$ 送到共轭端点的规范体积，并固定 $q_0$。输运与返回原标架后得到 $\sigma(\bar u)=\mathfrak C\cdot\sigma(u)$，其中使用行列式线及其对偶上诱导的反线性作用。在 (14) 取 $p_F(\bar u)=\mathfrak C p_F(u)$、$q_F(\bar u)=\mathfrak C q_F(u)$，得到

$$
D(\bar u)=\overline{D(u)}.
\tag{18}
$$

零值情形同样成立。坐标共轭保持 Haar 和球面概率，以及 (2)、(3)。在 (15) 中换元即证明实性。此证明实际上对所有 $p>0$ 有效。如果另给惰性体积一个常数相位，全部积分都会乘上其逆相位；(16) 使用的正是上面固定的配对体积。

## 3. 奇异极小场附近的配分函数比较 {#sec-ou-apph-native-integrated-vacuum-partition}

先证明一个有限维积分事实，以提供单独的集中性所不包含的控制。

**引理。** 设 $M$ 是光滑实仿射代数簇的连通紧实点集，带有光滑正密度 $d\nu$。设 $f\ge0$ 是在 $M$ 上非恒零的正则函数，非空零集为 $K$。设 $w:M\to[0,1]$ 连续，恰好在 $K$ 上等于一，并且在 $K$ 的一个邻域内有

$$
0<b_-f\le -\log w\le b_+f\quad\text{off }K,
\qquad 0<b_-\le b_+<\infty.
\tag{19}
$$

对每个固定 $A\ge1$，令 $Z(p)=\int w^p\,d\nu$，则存在 $\zeta_A>0$，使

$$
Z(Ap)\ge\zeta_A Z(p)\qquad(p\text{ sufficiently large, real}).
\tag{20}
$$

概率 $w^pd\nu/Z(p)$ 集中到 $K$ 的任意开邻域。无需假定 $K$ 光滑或维数固定。

*证明。* 置 $J(p)=\int_M e^{-pf}\,d\nu$。使用特征零主理想化定理的如下精确形式 [6，第 3 节，定义 22 与定理 26]：对于光滑实代数簇上的理想 $(f)$，存在由有限次光滑吹起组成的真映射 $\pi:\widetilde M\to M$，在 $f=0$ 之外为同构，使零集的逆像除子与例外除子在实局部坐标中正规交叉。其在紧实点集之上的限制仍然紧。实吹起在实点上满射：光滑中心的每个实点上，纤维是非空的实射影空间。

在 $K$ 逆像附近充分小的坐标盒中，该定理给出

$$
f\circ\pi=|y_1^{a_1}\cdots y_r^{a_r}|\,u(y),\qquad
\pi^*d\nu=|y_1^{b_1}\cdots y_r^{b_r}|\,v(y)\,dy,
\tag{21}
$$

其中各指数为非负整数，至少有一个 $a_i>0$，而 $u,v$ 上下均有正界。密度式包含完整 Jacobian。具体地，对余维为 $k$ 的坐标中心吹起，在一个吹起坐标图中 Jacobian 因子为 $y_1^{k-1}$。复合映射的 Jacobian 是可逆函数乘以例外除子的若干次幂；这些除子均在 (21) 的正规交叉坐标除子之中。再乘以拉回的光滑正密度后，只改变正有界因子。$f$ 的非负性允许上述绝对值写法。[6] 的定义 22 在实点处使用实际局部坐标，故这里没有假设复共轭分支能够在实数上分裂。

取有限个闭坐标盒 $Q_j$，其内部覆盖 $\pi^{-1}K$。每个盒的中心在该集合上，并且足够小以满足 (21)；在每个盒选择一个 $a_i>0$ 的指标，记为 $1$。令 $I_j(p)$ 为该盒上 $e^{-pf\circ\pi}$ 乘拉回密度的积分。给定 $B\ge1$，以 $u_-,u_+,v_-,v_+$ 表示该盒内的正上下界，取

$$
s=(u_-/(Bu_+))^{1/a_1}\in(0,1].
$$

换元 $(y_1,y')=(s x_1,x')$ 将盒映入自身，并满足 $Bf(\pi(sx_1,x'))\le f(\pi(x))$。计入换元 Jacobian 与 (21)，得到

$$
I_j(Bp)\ge s^{b_1+1}(v_-/v_+)I_j(p).
\tag{22}
$$

此不等式没有交换任何极限。

在这个连通光滑实点集上，非零正则函数的零集体积为零；局部可沿一个坐标作解析展开，再用归纳与 Fubini 定理证明。其逆像是坐标除子的并，由 (21) 可知拉回质量也为零。在这些零集之外 $\pi$ 为同构，因此普通换元不损失质量。记 $d\widetilde\nu=\pi^*d\nu$，其总质量为 $\nu(M)$。对于这 $q$ 个盒，重数 $\sum_{j=1}^q\mathbf1_{Q_j}$ 即使在重叠处也至多为 $q$。所以

$$
\sum_{j=1}^q I_j(p)\le qJ(p).
$$

各盒的内部覆盖 $\pi^{-1}K$，故其紧补集上有 $f\circ\pi\ge\eta>0$。因此，在各盒之并之外的积分至多为 $\nu(M)e^{-\eta p}$，从而

$$
J(p)\le\sum_{j=1}^q I_j(p)+\nu(M)e^{-\eta p}.
$$

令 $\kappa_B>0$ 为 (22) 右侧有限个常数的最小值。先在 $Bp$ 使用重数界，再使用 (22) 及前面在 $p$ 的上界，得到

$$
qJ(Bp)\ge\sum_{j=1}^q I_j(Bp)
\ge\kappa_B\sum_{j=1}^q I_j(p)
\ge\kappa_B\big(J(p)-\nu(M)e^{-\eta p}\big).
$$

因此，明确取正常数 $c_B=\kappa_B/q$，有

$$
J(Bp)\ge c_B\big(J(p)-\nu(M)e^{-\eta p}\big).
\tag{23}
$$

$J(p)$ 有多项式下界。在光滑非负函数 $f$ 的零点，一阶导数为零，局部坐标内有 $f(x)\le C_1|x|^2$。半径为 $p^{-1/2}$ 的球上密度有正下界，于是充分大 $p$ 时 $J(p)\ge C_2p^{-\dim M/2}$。对每个充分大的实数 $p$，(23) 的指数项至多为 $J(p)/2$，故 $J(Bp)\ge c'_B J(p)$，其中 $c'_B=c_B/2$。

选取满足 (19) 且包含 $\{f<\varepsilon\}$ 的邻域，其补集上 $w\le e^{-\eta'}<1$。所以

$$
J(b_+p)-\nu(M)e^{-b_+\varepsilon p}
\le Z(p)\le J(b_-p)+\nu(M)e^{-\eta' p}.
\tag{24}
$$

置 $B=b_+A/b_-\ge1$，在 $b_-p$ 使用前面的比较。对每个充分大的实数 $p$，分别在 $Ap$、$p$ 使用 (24)，结合多项式下界，得到

$$
\begin{aligned}
Z(Ap)&\ge J(b_+Ap)-\nu(M)e^{-b_+\varepsilon Ap}
       \ge (c'_B/2)J(b_-p),\\
Z(p)&\le 2J(b_-p).
\end{aligned}
$$

所以 (20) 成立，例如可取 $\zeta_A=c'_B/4=\kappa_B/(8q)>0$。这个常数明确包含有限覆盖的重叠因子。此外，(24) 对充分大的 $p$ 给出 $Z(p)\ge J(b_+p)/2$，因而也有同类多项式下界。最后，$K$ 任意开邻域的补集上 $w$ 的最大值严格小于一，以此多项式下界除去归一化因子后，其概率趋零，证明集中性。上述证明涵盖任意实数 $p$、$K$ 的全部奇异性和分解中的测度因子。∎

## 4. 平坦场、其零点与中心闭回路输运平移 {#sec-ou-apph-native-integrated-vacuum-flat}

先通过精确换元化简原积分。对每组固定方向，施加 (8) 的格点变换 $a'(n)$。各边 Haar 概率的双不变性及 $W_p,D$ 的规范不变性给出

$$
\int W_p(U,n)D(U,n)\,d\lambda(U,n)
=\int_{G^{E_+}}W_p(U,e_2)D(U,e_2)\,d\lambda_G(U),
\tag{25}
$$

$Z_p$ 也满足同样恒等式。这里 $E_+$ 是全部 $2500$ 条正坐标边，$\lambda_G$ 是其乘积 Haar 概率。换元后，被积函数与原来的 $n$ 无关，完整球面积分因而为一。对每个固定 $n$，边变量换元的 Jacobian 为一；变换依赖 $n$ 不影响这个条件 Haar 积分。这是球面变量的全局对齐，并没有除去剩余规范轨道。全部剩余规范变量及其稳定子仍按 Haar 测度积分，没有丢弃 Faddeev–Popov 因子或轨道体积。

在紧光滑实代数流形 $M=G^{E_+}$ 上定义

$$
f(U)=\sum_\square\epsilon_\square(U)^2/a^2
       +\sum_e\|e_2-B_ee_2\|^2/d^2,
\qquad K=\{f=0\}.
\tag{26}
$$

这是实矩阵坐标中的正则函数：酉矩阵的对偶和逆矩阵使用共轭元素，所有二次外幂元素都是多项式。行列式映射 $U(3)\times U(2)\to U(1)$ 的微分满射，所以其核 $G$ 是光滑实仿射代数群。第 4.3 节的分解将它光滑地等同于 $U(3)\times SU(2)$，证明其连通性；于是 $M$ 连通且光滑。Haar 测度是光滑正密度。取一条弱边为 $-I_2$、色块为 $I_3$，即可得到非零 Higgs 缺陷，所以 $f$ 非恒零。$D^*$ 的忠实性给出

$$
K=\{\text{all coordinate plaquettes flat and every link in }H_2\}.
\tag{27}
$$

它是 $W_1$ 的完整最大值集合，非空且紧，没有限制到正规层。以 $S=-\log W_1$ 表示单位幂的负对数：原裸幂 $\alpha$ 的作用量为 $\alpha S$，其原 Boltzmann 因子为 $e^{-\beta\alpha S}=e^{-pS}$。原轮廓在 $K$ 附近满足

$$
-\log(1-u(Lt)/C)=\frac{L^2}{2C}t^2+O(t^3),\qquad
S(U)=\frac{L^2}{2C}f(U)+O(f(U)^{3/2})
\tag{28}
$$

第二式由有限项求和及 $\sum t_j^3\le(\sum t_j^2)^{3/2}$ 得到。因此，尽管原轮廓有非解析的径向三次项，引理仍然直接适用于原来的 $W_1$。特别地，对每个固定 $A\ge1$，

$$
Z_{Ap}/Z_p\ge\zeta_A>0\quad\text{for sufficiently large real }p.
\tag{29}
$$

这里可按第 3 节取 $\zeta_A=\kappa_B/(8q)$，使用的正是此处的 $f$、$w=W_1$、$d\nu=d\lambda_G$ 及 $B=b_+A/b_-$；原配分函数比较中保留了有限覆盖的重数。

### 4.1 完整最大值集合上的符号与可能零点 {#sec-ou-apph-native-integrated-vacuum-flat-sign}

在 $K$ 上，$n=e_2$、$B_ee_2=e_2$，路径 (8) 恒定。因此在配对标架中 $\sigma=q_0\otimes p_0^\vee$，而 $Q|_P$ 与 $J$ 交换。维数相等时它的行列式非负：可逆时，正极分解因子的行列式为正；酉极分解因子与 $J$ 交换，行列式为一。奇异时行列式为零。

每个平坦场的维数确实相等。为完整起见，平坦 $U(3)$ 格点联络可通过周期规范变换化为四个恒定交换边。将其提升至 $\mathbb Z^4$，由平坦平行输运取 $g(0)=I$、$U_i(x)=g(x)g(x+\hat i)^{-1}$。交换的闭回路输运 $H_i$ 给出 $g(x+5\hat i)=g(x)H_i^{-1}$。通过同时对角化选择交换的酉五次根 $C_i^5=H_i$。于是 $\widetilde g(x)=g(x)\prod_i C_i^{x_i}$ 周期，规范变换 $\widetilde g^{-1}$ 将边化为 $C_i$。(10) 的嵌入 $U(3)\to H_2$ 是同态，故整个构造留在 $H_2$ 内。重复特征值不影响根的存在，这里也不要求对角化随背景光滑变化。

同时对角化及 Fourier 变换后，每个内部权重给出四自旋符号

$$
H_\theta=\chi(b_\theta+i f_\theta),\qquad
f_\theta=\sum_{i=1}^5v_i\sin\theta_i,\qquad
H_\theta^2=h_\theta^2 I.
\tag{30}
$$

它无迹，且因 $h_\theta\ge c_0>0$ 而有两个正特征值。因此在每个 $K$ 的点上都有 $n_P=2\cdot625\cdot16=m$，并且

$$
D(k)\ge0\qquad(k\in K).
\tag{31}
$$

还需要精确零点条件。前四个 $v_i$ 线性无关，所以 $f_\theta=0$ 当且仅当五个正弦相等。将每个角写成 $w$ 或 $\pi-w$，其中 $|w|\le\pi/2$，后者出现 $j$ 次。闭合条件给出

$$
(5-2j)w+j\pi=0\pmod{2\pi},\qquad
\sum_i\cos\theta_i=(5-2j)\cos w.
$$

若 $j\ge2$，和至多为一；若 $j=1$，闭合给出 $w=\pm\pi/3$，和为 $3/2$；若 $j=0$，三种可能为 $w=0,\pm2\pi/5$，每种和均大于 $61/40$。因此无质量符号 $I+(b_\theta+i f_\theta)/h_\theta$ 恰好在下列位置消失：

$$
(\theta_1,\ldots,\theta_4)=(w,w,w,w),\qquad
w=0,\ 2\pi/5,\ -2\pi/5.
\tag{32}
$$

其余位置可逆。也可直接对 Hermitian Clifford 矩阵 $f_\theta$ 对角化：$1+(b_\theta\pm i|f_\theta|)/h_\theta=0$ 要求 $|f_\theta|=0$、$b_\theta<0$。投影映射 $2Q|_P$ 恰好在这些情况下奇异。这与 [4，H.4.2] 一致。

### 4.2 保测度的比较族 {#sec-ou-apph-native-integrated-vacuum-shifts}

对 $t=(t_1,\ldots,t_4)\in\mathbb T^4$，取

$$
h_i(t)=\left(e^{it_i}I_3,\operatorname{diag}(e^{-3it_i},1)\right)\in H_2,
\qquad (\tau_tU)_i(x)=U_i(x)h_i(t).
\tag{33}
$$

这些 $H_2$ 的中心元固定 $e_2$。每个 $\tau_t$ 保持 $M$ 上完整的乘积 Haar 概率，并满足 $\tau_tK=K$。这是原规范边的换元族，始终在改变后的边上重新计算原算子 (6)，既不更换自旋符号，也不更换相位规定。权重一般不在该变换族下不变；下面会估计其畸变。

在 (11) 中，$E,E^*,\Lambda^2E$ 的中心电荷分别为

$$
(1,1,1,-3),\quad(-1,-1,-1,3),\quad
(2,2,2,-2,-2,-2).
\tag{34}
$$

只有所列两个单态电荷为零，它们都具有自由的时间反周期算子，由 (32) 可知可逆。对任意固定 $k\in K$，上述对角化给出带电角 $\theta_i=\kappa_i+\lambda_i+q t_i$，其中 $e^{5i\kappa_i}=\eta_i$，$\lambda_i$ 为对应恒定边的权重角，而 $q\ne0$ 是 (34) 的一个电荷。对有限多个权重、Fourier 模式及 (32) 的点，不良 $t$ 构成有限集：非零整数 $q$ 在 $\mathbb T^4$ 上的乘法映射只有有限纤维。因此

$$
D(\tau_tk)>0\quad\text{for almost every }t,\quad\text{for every }k\in K.
$$

这个中间陈述将用于完整积分的估计，并不是以一般位置背景代替原问题。令 $dt$ 为 $\mathbb T^4$ 上的 Haar 概率，由紧性与连续性，

$$
h_*:=\min_{k\in K}\int_{\mathbb T^4}D(\tau_tk)\,dt>0.
\tag{35}
$$

被积函数在紧乘积上连续，故积分是 $k$ 的连续函数。由 (31) 及前面的严格性，它在每个 $k$ 都为正，最小值因而严格正。这包括奇异闭回路输运及真空零点。这里没有声称 $K$ 上存在任何诱导或其他概率测度。

### 4.3 原权重的畸变 {#sec-ou-apph-native-integrated-vacuum-distortion}

每条对齐后的边唯一写成

$$
U_e=(A_e,S(z_e)D_e),\quad z_e=B_ee_2,\quad
D_e=\operatorname{diag}((\det A_e)^{-1},1),\quad
U_e^0=(A_e,D_e)\in H_2.
$$

这里必须使用第 1 节明确的范数约定。由于 $S(z_e)$ 酉且 $S(z_e)+S(z_e)^\dagger=2\operatorname{Re}(z_{e,2})I_2$，

$$
\begin{aligned}
(S(z_e)-I)^\dagger(S(z_e)-I)&=d_e^2I_2,\\
\|S(z_e)-I\|&=\|z_e-e_2\|=d_e,\qquad
\|S(z_e)-I\|_{\rm HS}=\sqrt2d_e.
\end{aligned}
$$

五维定义表示矩阵的差为 $0_3\oplus(S(z_e)-I)D_e$，算子范数为 $d_e$。对偶保持此范数，故五维界给出 $\|D^*(U_e)-D^*(U_e^0)\|_{\rm HS}\le\sqrt5d_e$。二次外幂是张量平方在反对称子空间上的限制。对两个酉张量因子依次求差，得到算子范数差至多为 $2d_e$，因此在这个十维子空间上 Hilbert–Schmidt 范数至多为 $2\sqrt{10}d_e$。由于 $\mathcal R$ 是二者的直和，

$$
\|\mathcal R(U_e)-\mathcal R(U_e^0)\|_{\rm HS}^2
\le (5+40)d_e^2=45d_e^2\le49d_e^2.
$$

因此

$$
\|\mathcal R(U_e)-\mathcal R(U_e^0)\|_{\rm HS}\le7d_e.
$$

取逆与共同右乘保持两个酉矩阵之间的 Hilbert–Schmidt 距离，所以同样的估计适用于反向边及施加 (33) 后的边。每个右乘因子固定 $e_2$，因而保持 $d_e$。它又是 $H_2$ 的中心元，故这些因子在 $U^0$ 的每个小方格边界上相消，$\tau_tU^0$ 与 $U^0$ 的小方格输运相同。先在 $U$ 与 $U^0$ 之间、再在 $\tau_tU$ 与 $\tau_tU^0$ 之间逐因子求差，两次误差各至多为 $7\sum_{e\in\partial\square}d_e$。因此得到对 $t$ 一致的界

$$
\epsilon_\square(\tau_tU)
\le\epsilon_\square(U)+14\sum_{e\in\partial\square}d_e(U),
\qquad d_e(\tau_tU)=d_e(U).
\tag{36}
$$

每条边属于六个坐标小方格。将 (36) 平方，使用 $(x+y)^2\le2x^2+2y^2$ 及 $(\sum_{1}^{4}d_e)^2\le4\sum_1^4d_e^2$，得到

$$
\epsilon_\square(\tau_tU)^2
\le2\epsilon_\square(U)^2+1568\sum_{e\in\partial\square}d_e^2.
$$

求和并加上未改变的 Higgs 项，得到 $f(\tau_tU)\le2\sum_\square\epsilon_\square^2/a^2+(1+9408d^2/a^2)\sum_e d_e^2/d^2$，其中 $1568\cdot6=9408$。故

$$
f(\tau_tU)\le B_f f(U),\qquad
B_f=\max\{2,1+9408d^2/a^2\}<\infty.
\tag{37}
$$

选择 $0<\rho<1$，使 $\{f<\rho\}$ 包含于由 (28) 保证 (19) 的邻域内。此集合处于 $\Omega$ 内，因为每个归一化缺陷的平方均至多为 $f<1$。取 $0<r<\rho/B_f$，置 $N_r=\{f<r\}$；由 (37)，其所有像均在 $\{f<\rho\}$ 内，且此界对 $t$ 一致。对 $U\in N_r$，有 $S(\tau_tU)\le b_+f(\tau_tU)\le b_+B_ff(U)\le(b_+B_f/b_-)S(U)$；在 $K$ 上两边均为零，也成立。令 $A=\max\{1,b_+B_f/b_-\}$，得到原有限作用量的精确不等式

$$
S(\tau_tU)\le A S(U)\qquad(U\in N_r,\ t\in\mathbb T^4).
\tag{38}
$$

固定截断差别很大时常数可能很大，但对每组合法正截断仍有限。我们没有以权重不变性或诱导闭回路输运测度的正性代替 (38)。

## 5. 完整有限幂积分中的不相消 {#sec-ou-apph-native-integrated-vacuum-noncancellation}

写 $D_+=(\operatorname{Re}D)_+$、$D_-=(-\operatorname{Re}D)_+$。它们在支撑上有界连续。由 (31)，$D_-=0$ 于 $K$。第 3 节的集中性因此给出

$$
Z_p^{-1}\int W_pD_-\,d\lambda_G\longrightarrow0.
\tag{39}
$$

这一结论无需假定极限概率律：对任意 $\varepsilon>0$，连续性给出 $K$ 的一个邻域，其上 $D_-<\varepsilon$；补集的归一化质量趋零，且 $D_-\le1$。

由 (35) 和连续性，必要时缩小 $r>0$，使

$$
\int_{\mathbb T^4}D_+(\tau_tU)\,dt\ge h_*/2\qquad(U\in N_r).
\tag{40}
$$

为 (38) 所作的选择保证这里 $D$ 的全部自变量均在 $\Omega$ 内。令 $P_p=\int_M W_pD_+\,d\lambda_G$，支撑外的被积函数置零。对每个 $t$，Haar 不变性与 (38) 给出

$$
\begin{aligned}
P_p
&\ge\int_{N_r}e^{-pS(\tau_tU)}D_+(\tau_tU)\,d\lambda_G(U)\\
&\ge\int_{N_r}e^{-ApS(U)}D_+(\tau_tU)\,d\lambda_G(U).
\end{aligned}
$$

对 $t$ 平均并使用 (40)。在 $N_r$ 的紧补集上，$W_1$ 最大值为某个 $s_r<1$，故

$$
P_p\ge\frac{h_*}{2}\int_{N_r}W_{Ap}\,d\lambda_G
\ge\frac{h_*}{2}\big(Z_{Ap}-s_r^{Ap}\big).
\tag{41}
$$

这些都是原完整正部积分的不等式，没有条件化或替换概率律。在 (29) 中使用第 3 节给出的正常数 $\zeta_A$，包括其中的重叠因子 $1/q$。$Z_p$ 的多项式下界保证，对每个充分大的有限实数 $p$，有 $s_r^{Ap}/Z_p\le\zeta_A/2$。将 (41) 除以 $Z_p$，得到 $(h_*/2)(\zeta_A-\zeta_A/2)$，即

$$
P_p/Z_p\ge h_*\zeta_A/4>0.
\tag{42}
$$

再由 (39)，提高这个有限阈值，直到负部积分除以 $Z_p$ 至多为 $h_*\zeta_A/8$。于是

$$
\operatorname{Re}\int D\,d\mu_p
\ge h_*\zeta_A/8>0.
\tag{43}
$$

结合实性 (18)、精确对齐恒等式 (25) 及 (15)，证明 (16)。例如使用 (29) 的选择，可取存在性常数 $\delta_*=2^m h_*\zeta_A/8=2^m h_*\kappa_B/(64q)>0$，并将 $p_0$ 提高到至少 $63$。每个估计对实数 $p$ 成立，没有使用整数幂论证或温度子序列，证明完成。

(29) 的作用不可省略：单独的集中性及某个极小场处的正性不能推出 (42)。控制整体相消的是每个极小场处一致为正的闭回路输运平均、完整边空间上的保测度比较，以及配分函数比较三者的结合。证明从未将奇异平坦场极限与归一化费米子积分交换。

:::

## 6. 归一化插入与边界范围 {#sec-ou-apph-native-integrated-vacuum-scope}

对 $p\ge p_0$，定义

$$
\langle T\rangle_p=\mathcal I_p(T)/\mathcal I_p(1).
\tag{44}
$$

对于以实际投影格点读出 $\psi(x),\bar\psi(y)$ 构成、玻色系数为原支撑上有界 Borel 函数的每个规范不变有限 Grassmann 多项式，这个比值都有定义。它包括有界规范不变玻色函数，以及用规范协变张量收缩成不变量的有限费米子读出乘积。格点读出的系数映射有界；有限外代数展开及 $\|D_L\|\le2$ 保证在有限标架覆盖中标量提取有界，因此积分有限。连续系数包含在内。在零模层上不需要动能矩阵的逆。

原选择规则保持精确。若 $\ell=\operatorname{rank}D_L$，插入必须补足全部 $n_P-\ell$ 个零列及 $m-\ell$ 个零行，最低可能次数为 $n_P+m-2\ell$。逐物种的列数减行数等于 $\operatorname{rank}P-\operatorname{rank}Q$，总次数为奇数的矩为零。这些是 [3，第 2 节；4，H.4.2] 的奇异标架提取事实，不是新增假设。不等秩分支与无质量零点始终留在 (13) 中；在 (15) 中其真空贡献恰为零。由紧性与 Wilson 间隙，完整最大值集合附近秩都等于 $m$；其他秩扇区由补集估计处理，并未删除它们的带源矩。

全部截断边界均按原来的零权重保留。由 (9)，投影及相位在可达支撑边界附近光滑延拓。估计允许 $a=c_*/(48N)$、$d=g_0/8$。玻色反射正性范围包含 $p=63$，但本证明不保证该特定幂处的真空严格正，除非它已超过存在性阈值。被排除的 $a=0,d=0$、零半径及 $p=\infty$ 不是本定理可代入的参数。全周期自旋下，自由惰性真空恒零 [4，H.4.2]；那是另一种自旋结构，不是热情形结论的例外。

正的标量分母不会使逐场费米子权重成为非负概率密度，也不提供反射正性或物理真空。特别是 [3] 的闭半格反射障碍不因除以非零常数而改变。这里没有热力学或连续极限，也不声称真空选择或 Lorentz 重构。给定的黎曼猜想在其临界线范围内不参与证明。

四项第一性原理要求仍为 **4/4 MODEL，0/4 first principles**：共同作用量仍须确定物理规范耦合、绝对尺度、Higgs 尺度及其层级；选出恰好三代相互作用手征费米子并得到局域、规范不变、无倍增的四维连续极限；在同一真空中导出味、微中子及质子预言；以及给出具有 Newton 归一化的 Lorentz 螺旋度二引力与小的正宇宙学常数，同时控制势和截断。有限体积归一化是定义关联函数的前提，并未解决其中任何一项要求。

## 参考文献 {#sec-ou-apph-native-integrated-vacuum-references}

1. Auric and Lexa，*Omega Unification*，[A reflection-positive gauge–Higgs measure with a uniform five-step Wilson gap](https://github.com/the-omega-institute/trureturing-books/blob/331f0915fd3f84ad240f738ef1310c2bdedf2cf1/books/omega-unification/en/appendix-h-native-higgs-positive-weight.md)，定理 1、证明第 2.1–2.3 节、第 2.6 节及第 3 节有限体积边界。本文使用其支撑、统一间隙及原有限实数幂轮廓。
2. Auric and Lexa，*Omega Unification*，[A weak Higgs doublet and the five-step Weyl determinant line](https://github.com/the-omega-institute/trureturing-books/blob/331f0915fd3f84ad240f738ef1310c2bdedf2cf1/books/omega-unification/en/appendix-h-native-higgs-weyl-line.md)，定理第 2 部分，证明第 4–6 节完整构造。仅使用不依赖惯性数值表的文字证明构造。
3. Auric and Lexa，*Omega Unification*，[Reflection obstructions for five-step Weyl fields on closed half-lattices](https://github.com/the-omega-institute/trureturing-books/blob/331f0915fd3f84ad240f738ef1310c2bdedf2cf1/books/omega-unification/en/appendix-h-native-weyl-reflection-obstruction.md)，第 2 节，尤其式 (8)–(13)、第 3 节式 (17)，以及第 6 节比较与范围。其中式 (24)–(25) 处理局部化插入矩，而非本文 (15) 的真空。
4. *Omega Unification*，[Common sources，H.4.2](https://github.com/the-omega-institute/trureturing-books/blob/331f0915fd3f84ad240f738ef1310c2bdedf2cf1/books/omega-unification/en/appendix-h-h16-common-sources.md)，原文第 174–265 行：有序算子、秩与零模选择规则、自由符号零点分类。
5. Auric and Lexa，*Omega Unification*，[Vacuum polarization of the ordered five-step Weyl field](https://github.com/the-omega-institute/trureturing-books/blob/0973257acacbd5b6853337be6278c8ed8b7f957e/books/omega-unification/en/appendix-h-native-weyl-quantum-response.md)，第 1 节定理及其归一化。其局部参考真空结论与本文积分结论相区别；极化公式不作为证明依赖。
6. János Kollár，[Resolution of Singularities—Seattle Lecture](https://arxiv.org/html/math/0508332v1)，arXiv:math/0508332v1，第 3 节，定义 22–23 与定理 26（Principalization III）。在 $\mathbb R$ 上用于光滑仿射群簇 $G^{E_+}$ 的正则函数 (26) 的主理想。本文第 3 节明确展开所用正规交叉形式及完整 Jacobian 的推论。

[3，第 6 节] 中最接近的行列式与反射比较，涉及 Hsu 的重构连续相位及 Liu 的标准 overlap 比较。它们没有将本文有序有限格点算子及 Higgs/Kato 相位等同起来，本文未转用其正性或连续极限结论。本文不声称优先权或穷尽文献。全部论证为文字证明，不声称新的内核验证或数值证据。
