# 原生联络与固定特征标的定量比较 {#sec-ou-apph-native-connection-comparison}

一个等变线丛同构并不自动给出局域的联络差。本页在自由符号的紧参数空间上先选定一条有限程有隙辅助路径，再将它作用于原来的四个移位。这样得到普通相对行列式线的三次张量幂到原生线的等距同构，并控制其实际联络差。相同的估计还控制任意两个固定公共特征标之间的输运。这两项比较是[原生绝对流构造](appendix-h-native-absolute-current.md)的定量依赖。

## 1. 原数据、联络与定量结论

沿用[一致容许域](appendix-h-native-uniform-admissible-line.md)第 1 节的全部数据：任意满秩 $\Lambda\subset\mathbb Z^4$，$\Gamma=\mathbb Z^4/\Lambda$，$G=S(U(3)\times U(2))$，$K=G^\Gamma$，以及任意固定公共特征标 $\eta:\Lambda\to U(1)$。置

$$
 D=\mathbb C^3\oplus\mathbb C^2,\qquad
 E=D^*\oplus\Lambda^2D\oplus\mathbf1=R_{16},\qquad
 V=\ell^2_\eta(\Gamma,E).
$$

格点作用为 $(\rho(k)f)(x)=E(k_x)f(x)$。链路从 $x+e_i$ 输运到 $x$，

$$
 (T_if)(x)=E(U_i(x))f(x+e_i),\qquad T_5=(T_1T_2T_3T_4)^*.
 \tag{1}
$$

保留原页的 $\gamma_i,\chi,A,v_j$ 及质量 $139/40$，定义

$$
 H_N=\frac{61}{40}\chi\otimes I+
 \sum_{j=1}^5\left(\frac{\chi(v_j-I)}2\otimes T_j+
                 \left(\frac{\chi(v_j-I)}2\otimes T_j\right)^*\right),
 \tag{2}
$$

$$
 H_o=\chi\left(3I-\sum_{j=1}^4\frac{T_j+T_j^*}{2}
                   +\sum_{j=1}^4\gamma_j\frac{T_j-T_j^*}{2}\right).
 \tag{3}
$$

普通算符仅作参照，不替代原生端点。令 $P_r=\mathbf1_{(0,\infty)}(H_r)$（$r=N,o$），$Q=(1+\chi)/2\otimes I_V$，并使用实际相对对偶线

$$
 L_r=\det Q\otimes(\det P_r)^*,\qquad \nabla_r.
 \tag{4}
$$

$\nabla_r$ 由两个投影联络诱导。行列式是最高复外幂，$\det0=\mathbb C$；外积次序固定。取原坐标方面及严格开域

$$
 S_D=\sum_{i<j}\max_x\|I-D(U_{ij}(x))\|,\qquad X_\sigma=\{S_D<\sigma\}.
 \tag{5}
$$

单链路方向 $\alpha=(e,X_\alpha)$ 表示 $U_e\mapsto e^{sX_\alpha}U_e$，其中 $\|dD(X_\alpha)\|\le1$，其向量场为 $D_\alpha$，支撑 $S_\alpha$ 为该边的端点集。所有导数保留固定生成元及次序。$\tau(S_1,\ldots,S_n)$ 是原四方向商图中包含全部端点的连通子图的最小边数。自环或重复端点不增加距离；具有相同端点的不同正坐标边仍是独立变量。

::: {.theorem #thm-ou-apph-native-connection-comparison title="原生线与普通三次幂的局域联络比较" status="written-proof" proof="pf-ou-apph-native-connection-comparison" repository="https://github.com/the-omega-institute/trureturing-books" source="Native connection comparison, Theorem 1, Sections 1–7" request="https://github.com/the-omega-institute/trureturing-requests/issues/4618"}
存在一次选定的 $\sigma>0$，与 $\Gamma,\Lambda,\eta,U$ 及分支无关，在整个 $X_\sigma$ 上有光滑全格点群等变酉同构及实的仅依赖链路的一形式

$$
 \Phi:L_o^{\otimes3}\longrightarrow L_N,\qquad
 \Phi^*\nabla_N=\nabla_o^{(3)}+ia.
 \tag{6}
$$

端点一致有隙。存在与上述变量均无关的有限常数 $C_1,C_n,C_{\rm far}$、$\mu>0$ 及固定整数 $R\ge1$，使

$$
 |a(D_\alpha)|\le C_1,\qquad
 |D_{\alpha_n}\cdots D_{\alpha_2}a(D_{\alpha_1})|
 \le C_ne^{-\mu\tau(S_{\alpha_1},\ldots,S_{\alpha_n})}\quad(n\ge2).
 \tag{7}
$$

这包括混合、接触、重复边和全部绕回识别。若 $U,U'\in X_\sigma$，$S$ 为所有变动边的端点并集，$D_0=d(S_\alpha,S)$，则

$$
 |a_{U'}(D_\alpha)-a_U(D_\alpha)|
 \le C_{\rm far}e^{-2\mu(D_0-2R)_+}.
 \tag{8}
$$

$S$ 为空时差为零，不要求两场间存在容许路径。同构满足第 7 节的 Ward、曲率及每条规范识别路径的回返恒等式；它在所有分支、稳定子、关联格点丛和 Borel 丛上成立，并保留整系数挠信息。
:::

## 2. 所用的自由整系数恒等式

::: {.proof #pf-ou-apph-native-connection-comparison}

[一致容许域的第 3 节](appendix-h-native-uniform-admissible-line.md)已完整计算同一自旋和同一次序下的自由符号。其式 (13)–(20) 给出正数 $\delta$、两个秩二正投影 $p_N,p_o$ 及

$$
 |h_N|\ge\delta,\qquad |h_o|\ge1,\qquad
 [p_N]+4[1]=3[p_o]\quad\text{in }K_0(C(\mathbb T^4)).
 \tag{9}
$$

那里以南极的三个原像及一个原像分别得到度 $-3,-1$，再由四维胞腔延拓与 Bott 群的度作用得到整系数等式。这里使用的是该整系数等式，不是有理 Chern 特征抵消；也不使用普通线已有光滑截面的局域性。

## 3. 一条固定的有限 Laurent 多项式路径

$K_0$ 是有限矩阵投影稳定同伦类的群完备化，故式 (9) 给出公共投影 $r$、有限零块及稳定投影同伦。将 $1-r$ 同时加到两端。自伴酉矩阵

$$
 W(r)=\begin{pmatrix}r&1-r\\1-r&-r\end{pmatrix}
$$

把 $r\oplus(1-r)$ 共轭为 $I\oplus0$，且通过 $\exp(i\pi s(1-W(r))/2)$ 与恒等元相连。在两端共轭并拼接，可取固定有限整数 $r_0,N$，$N\ge r_0+12$，使投影路径的端点为

$$
 e_0=p_o^{\oplus3}\oplus I_{r_0}\oplus0_{N-12-r_0},\qquad
 e_1=p_N\oplus I_{r_0+4}\oplus0_{N-8-r_0}.
 \tag{10}
$$

这是在选择任何格之前、在紧的自由环面上所作的选择。置

$$
 F_0=h_o^{\oplus3}\oplus I_{r_0}\oplus(-I)_{N-12-r_0},\qquad
 F_1=h_N\oplus I_{r_0+4}\oplus(-I)_{N-8-r_0}.
 \tag{11}
$$

先沿 $(1-s)F_0+s\operatorname{sign}F_0$ 压平，继以 $2e_t-I$，再反向展开到 $F_1$。压平不改变特征值符号，间隙至少为 $\min(\delta,1)$。因此得到紧空间 $[0,1]\times\mathbb T^4$ 上一致有隙的连续自伴路径 $F$。

在四个角变量上以乘积 Fejér 核卷积，再对各有限 Fourier 系数以 Bernstein 多项式逼近时间变量。两次逼近均一致且保持自伴。具体地，归一化圆周测度下的核 $m^{-1}|\sum_{j=0}^{m-1}e^{ijs}|^2$ 积分为一，在 $|s|\ge a$ 上至多为 $1/(m\sin^2(a/2))$。将误差分为小坐标立方体内的连续模和外部的核质量，即得紧参数上一致收敛。Bernstein 权重之和为一，$j/m$ 的均值为 $t$，方差至多 $1/(4m)$；故距 $t$ 至少 $a$ 的权重至多 $1/(4ma^2)$。相同分解给出时间上一致收敛。实权重保持相伴 Fourier 系数配对。

若逼近 $\widetilde F$ 的误差小于 $\varepsilon$，取

$$
 G(t)=\widetilde F(t)+(1-t)(F_0-\widetilde F(0))
                         +t(F_1-\widetilde F(1)).
$$

则误差至多 $2\varepsilon$，端点准确，且

$$
 G(t,z)=\sum_{n\in\mathcal F}G_n(t)z^n,\qquad G_{-n}=G_n^*.
 \tag{12}
$$

取 $2\varepsilon$ 小于 $F$ 间隙的一半。由 $\|Gv\|\ge\|Fv\|-\|(G-F)v\|$，$G$ 有固定自由隙 $b>0$。永久固定这一次有限逼近，不在格点构造中再取逼近极限。

指定保持伴随的求值：当 $n$ 的第一个非零分量为正时，令 $w_n(u)=u_1^{n_1}\cdots u_4^{n_4}$，$w_{-n}=w_n^*$，$w_0=I$，并置

$$
 \widehat G_t(u)=\sum_{n\in\mathcal F}G_n(t)\otimes w_n(u).
 \tag{13}
$$

特别地 $w_{(1,1,1,1)}=u_1u_2u_3u_4$，故负指数准确给出所规定的第五步。两个求值端点正是式 (11)，不是端点的近似。

存在与含幺 C*-代数无关的 $\varepsilon_0>0$，使

$$
 \max_{i<j}\|[u_i,u_j]\|<\varepsilon_0
 \ \Longrightarrow\ |\widehat G_t(u)|\ge b/2\quad(0\le t\le1).
 \tag{14}
$$

否则选交换子趋零的反例和时刻 $t_m$，取子列 $t_m\to t_*$。在 $\prod B_m/\bigoplus B_m$ 中，四个像酉元准确交换，给出 $C(\mathbb T^4)$ 的含幺 *-同态。有限公式及系数收敛将算符序列的像识别为 $G(t_*)$ 的像。取连续函数，在 $[-b/2,b/2]$ 等于一，在 $(-b,b)$ 外等于零。商中的泛函演算使其坐标范数趋零；每个反例却给出至少为一的范数，矛盾。序列有界来自式 (12) 的有限系数界，不需要识别乘积代数的 $K_0$。

原移位满足

$$
 \|[T_i,T_j]\|=\max_x\|I-E(U_{ij}(x))\|
 \le2\max_x\|I-D(U_{ij}(x))\|.
 \tag{15}
$$

对偶保持缺陷范数，外平方是张量平方的限制，后者的缺陷至多两倍；惰性项缺陷为零。两条提升的方面路径有相同标量边界因子。因而短周期、斜周期和任意复特征标都满足式 (15)，正如一致域第 5 节所证明。

一次选 $0<\sigma\le\min(\sigma_U,\varepsilon_0/4)$。令 $\mathcal H_t=\widehat G_t(T)$，$\Pi_t=\mathbf1_{(0,\infty)}(\mathcal H_t)$，$g=b/2$。式 (14) 在整个 $[0,1]\times X_\sigma$ 上给出隙 $g$。以固定 $R\ge1$ 控制所有词长，则这是一条沿原坐标图的有限程、光滑、协变辅助算符路径，且

$$
 \Pi_0=P_o^{\oplus3}\oplus I_{V^{r_0}}\oplus0,\qquad
 \Pi_1=P_N\oplus I_{V^{r_0+4}}\oplus0.
 \tag{16}
$$

辅助稳定块仅构造原两条线之间的映射，不增加物理场。这也不是两链路场之间的路径。

## 4. 等距同构及实际联络差

取同一参照 $\mathcal M_t=\det(V^{\oplus(r_0+6)})\otimes(\det\Pi_t)^*$。正手征自旋基固定，故 $Q\simeq V^{\oplus2}$，式 (16) 给出保持联络的自然识别

$$
 \mathcal M_0\simeq(\det V)^6\otimes(\det P_o)^{-3}=L_o^3,
 \qquad \mathcal M_1\simeq(\det V)^2\otimes(\det P_N)^{-1}=L_N.
 \tag{17}
$$

保留实际格点丛 $V$；因子的抵消使用线与对偶的求值，不选格点向量标架。解

$$
 \dot K_t=[\dot\Pi_t,\Pi_t]K_t,\qquad K_0=I.
 \tag{18}
$$

由 $\Pi\dot\Pi\Pi=0$ 及 $[[\dot\Pi,\Pi],\Pi]=\dot\Pi$，生成元反 Hermitian，$K_t$ 酉且在正空间中平行。公共隙给出公共预解式围道；有限区间上的 Picard 迭代有阶乘控制，其每阶参数导数在紧邻域上一致收敛，故解光滑。共轭后应用唯一性证明完整格点协变性，不假设作用自由。输运对偶行列式、固定参照并用式 (17)，即得 $\Phi$。

若 $Z$ 为投影 $\Pi$ 的局部正交标架，$\det\Pi$ 的联络形式为 $\operatorname{Tr}(Z^*dZ)$。微分后插入 $1=\Pi+(1-\Pi)$，使用 $dZ^*Z=-Z^*dZ$ 及 $(1-\Pi)dZ=d\Pi Z$；含内部 $\Pi$ 的部分是迹交换子，其余为

$$
 F_{\det\Pi}(A,B)=\operatorname{Tr}\Pi[(A\Pi),(B\Pi)].
 \tag{19}
$$

式 (18) 的输运标架中时间分量为零；对偶行列式反转曲率符号。对混合曲率积分得到

$$
 \Phi^*\nabla_N=\nabla_o^{(3)}+ia,\qquad
 ia(A)=-\int_0^1\operatorname{Tr}\Pi_t[\dot\Pi_t,A\Pi_t]dt.
 \tag{20}
$$

迹为纯虚数，故 $a$ 实。符号同时由相对对偶和普通到原生的路径方向决定；常数块不产生端点联络项。该公式仅依赖链路，并在固定格点规范变换的拉回下不变。

## 5. 每个固定阶有序响应的一致估计

置 $M=\sum_n\sup_t\|G_n(t)\|$、$M_t=\sum_n\sup_t\|\dot G_n(t)\|$。定义表示中的单位生成元在 $E$ 上范数至多为二。长至多 $R$ 的词，其 $j$ 阶有序导数至多有 $R^j$ 项，每项范数至多 $2^j$；绕回多次访问同一物理边时仍然如此。因此

$$
 \|D^j\mathcal H_t\|\le B_j=(2R)^jM,\qquad
 \|D^j\dot{\mathcal H}_t\|\le B_j^t=(2R)^jM_t.
 \tag{21}
$$

含方向 $\alpha$ 的一项在矩阵两侧均支撑于 $N_R(S_\alpha)$。若一因子含多个导数，非零时其词访问全部相应边；每组端点都在任一锚边的该邻域中。半径 $R$ 球是整数坐标球的像，至多有 $(2R+1)^4$ 个点。含全部 $16N$ 内部分量的单边邻域投影秩至多

$$
 r_*=32N(2R+1)^4.
$$

令 $f$ 为商图上实的 1-Lipschitz 函数，$W_f=e^{\mu f}$，其中

$$
 \mu=R^{-1}\log(1+g/(4M))>0.
$$

每个词的端点距离至多为 $R$，故

$$
 \|W_f\mathcal H_tW_f^{-1}-\mathcal H_t\|\le g/4,
 \quad\|W_fD^j\mathcal H_tW_f^{-1}\|\le e^{\mu R}B_j,
 \quad\|W_fD^j\dot{\mathcal H}_tW_f^{-1}\|\le e^{\mu R}B_j^t.
 \tag{22}
$$

取逆时针矩形围道 $\mathcal C$，实部范围 $[g/2,M+g/2]$，虚部范围 $[-g/2,g/2]$。它包围正谱，距谱至少 $g/2$，归一化长度 $h=|\mathcal C|/(2\pi)=(M+g)/\pi$。令 $R_z=(z-\mathcal H_t)^{-1}$。未加权界为 $2/g$；式 (22) 的 Neumann 级数扰动至多为 $1/2$，所以

$$
 \|W_fR_zW_f^{-1}\|\le R_*=4/g,\qquad
 \Pi_t=(2\pi i)^{-1}\oint_{\mathcal C}R_zdz,
 \qquad D_\alpha R_z=R_z(D_\alpha\mathcal H_t)R_z.
 \tag{23}
$$

围道公式可逐特征向量验证，并在每个容许场的邻域通用，故可在积分下取任意固定阶导数。乘法法则使每个导数标号准确出现一次，保留各项内部次序，不能在接触处交换导数或插入。

若所有 $f$ 下 $\|W_fBW_f^{-1}\|\le b_B$，取 $f=d(\cdot,C)$，则

$$
 \|1_AB1_C\|\le b_Be^{-\mu d(A,C)}.
 \tag{24}
$$

对具有局域插入 $A_j$（邻域 $N_j$）和间隔乘积 $B_j$ 的循环迹，在各插入两侧放入支撑投影，再将迹限制到第一邻域，得到

$$
 |\operatorname{Tr}(A_1B_1\cdots A_pB_p)|
 \le r_*\prod_j\|A_j\|\prod_j b_{B_j}
 e^{-\mu\sum_jd(N_j,N_{j+1})},\quad N_{p+1}=N_1.
$$

空的间隔乘积或者支撑相交，或者该项为零。每组插入的导数标号非空，故 $p\le n$。选相邻邻域间的最短路径，再在邻域内将入点、出点及所有标号端点连到一锚边端点；每段长度至多 $R+1$，点数至多为每标号两个及每邻域额外两个。因此

$$
 \tau\le\sum_jd(N_j,N_{j+1})+4n(R+1).
 \tag{25}
$$

式 (20) 的两个交换子项在围道展开后，各有三次围道积分、五个预解式、一个时间插入和一个局域场插入。再取 $n-1$ 阶有序导数后，至多有 $n+4$ 个预解式及 $n+1$ 个 Hamiltonian 插入，始终至少一项局域。未带场导数的时间插入并入间隔乘积。第 $j$ 步至多可微分 $2j+5$ 个因子，故可取

$$
 N_n=2\prod_{j=1}^{n-1}(2j+5),\qquad
 Z_n=\max\{1,R_*,e^{\mu R}B_j,e^{\mu R}B_j^t:0\le j\le n\},
$$

$$
 C_n=N_nr_*\max(1,h)^3Z_n^{2n+5}e^{4\mu n(R+1)}.
 \tag{26}
$$

空乘积给出 $n=1$。三条围道和单位时间区间的积分连同式 (24)–(26) 证明式 (7)。所用秩界针对有限程 Hamiltonian 的导数支撑，不是假设投影导数具有一致有限秩。

## 6. 无连接路径的有限远处变动

两场只在 $S$ 中的边变动，故 $\mathcal H_t'-\mathcal H_t$ 和 $\dot{\mathcal H}_t'-\dot{\mathcal H}_t$ 在矩阵两侧支撑于 $N_R(S)$，范数至多 $2M,2M_t$，与变动边数无关。若 $D_0>2R$，则 $D_\alpha\mathcal H_t'=D_\alpha\mathcal H_t$。在式 (20) 中逐因子相减，使用准确恒等式

$$
 R_z'-R_z=R_z'(\mathcal H_t'-\mathcal H_t)R_z.
 \tag{27}
$$

每项保留第一局域插入，又有一个 $N_R(S)$ 上的差插入。循环迹中的两条传播弧各给出 $e^{-\mu d(N_R(S_\alpha),N_R(S))}$。只使用第一邻域的秩，无需控制 $S$ 的大小。两个原迹的五个预解式及时间插入至多产生十二项，代换式 (27) 后至多九个因子。取

$$
 Z_f=\max\{1,R_*,e^{\mu R}M_t,B_1,2M,2M_t\},\qquad
 C_{\rm far}=2C_1+12r_*\max(1,h)^3Z_f^9.
$$

即得式 (8)。$D_0\le2R$ 时由 $2C_1$ 控制，$S$ 为空时公式一致。两场各自有隙即可，即使它们属于不同容许分支。

## 7. Ward、曲率与全部规范识别回返

对格点 Lie 元 $\xi$，$\xi^\#U_{xy}=\xi_xU_{xy}-U_{xy}\xi_y$。沿规范轨道微分正交列标架，实际相对线的联络系数为 $\operatorname{Tr}((Q-P)\rho_*(\xi))$。式 (6) 的等变性给出

$$
 ia(\xi^\#)=\operatorname{Tr}((Q-P_N)\rho_*(\xi))
                 -3\operatorname{Tr}((Q-P_o)\rho_*(\xi)).
 \tag{28}
$$

左端为正边上 $ia_{xy}(\xi_x-\operatorname{Ad}_{U_{xy}}\xi_y)$ 的和；任意单点 $\xi$ 给出各格点 Ward 恒等式，含无穷小稳定子。不变的一形式不必水平，其竖直值正是式 (28)。取曲率得到

$$
 i\,da(A,B)=-\operatorname{Tr}P_N[(AP_N),(BP_N)]
              +3\operatorname{Tr}P_o[(AP_o),(BP_o)],
 \tag{29}
$$

其中 $da(A,B)=A(a(B))-B(a(A))-a([A,B])$，包括非交换接触方向。

令 $c:U\to kU$ 为任意分段光滑路径，$V_{r,c}$ 为原投影 $P_r$ 的 Kato 输运，置

$$
 D_r(c,k)=\det(1-P_r(U)+P_r(U)\rho(k)^{-1}V_{r,c}),\qquad
 N_Q(k)=\det(\rho(k)^{-1}|_{\operatorname{Ran}Q}),\qquad
 h_r=N_Q/D_r.
$$

分母在初始正空间上取输运的行列式，在补空间上为恒等。对偶使其取倒数，参照贡献 $N_Q$。式 (6) 的标量平行方程为 $\dot f=-ia(\dot c)f$，端点等变性遂给出

$$
 h_N(c,k)=h_o(c,k)^3e^{-i\int_c a}.
 \tag{30}
$$

逐格点 $\det D^*=1$，$\det\Lambda^2D=(\det D)^4=1$，惰性项中性，故 $N_Q=1$，即

$$
 e^{-i\int_c a}=D_o(c,k)^3/D_N(c,k).
 \tag{31}
$$

各光滑段的输运可拼接；证明从未收缩 $c$，故涵盖非可缩环路及由任意稳定子闭合的常值路径。所有有限词、预解式、输运和行列式映射在下降前即等变，因此对任意关联格点丛及 $EK\times_KX_\sigma$ 给出实际线同构，包含挠类。若族上取主丛联络，在水平方向应用公式，竖直式 (28) 保证局部格点标架变换的兼容性。

至此证得第一个定理。严格容许域不含间隙闭合边界；接触或端点识别使树长为零时有限常数仍适用。全证明的极限仅用于在自由紧空间上选定有限逼近，以及反证中选定统一阈值，不是热力学或连续极限。
:::

## 8. 固定公共特征标之间的局域输运

现在仅对普通算符式 (3) 加下标 $\eta$，并记相应线、联络和回返为 $L_{o,\eta},\nabla_{o,\eta},h_{o,\eta}$。

::: {.theorem #thm-ou-apph-fixed-character-connection title="任意固定公共特征标的局域联络输运" status="written-proof" proof="pf-ou-apph-fixed-character-connection" repository="https://github.com/the-omega-institute/trureturing-books" source="Fixed-character connection comparison, Theorem 2, Section 8" request="https://github.com/the-omega-institute/trureturing-requests/issues/4619"}
一次选定的 $\sigma>0$ 对所有原商格和所有特征标对 $\eta_0,\eta_1$ 通用。存在光滑全格点等变酉同构

$$
 \Psi_{10}:L_{o,\eta_0}\longrightarrow L_{o,\eta_1},\qquad
 \Psi_{10}^*\nabla_{o,\eta_1}=\nabla_{o,\eta_0}+ia_{10}.
 \tag{32}
$$

实的仅依赖链路的一形式 $a_{10}$ 满足式 (7)，常数同时独立于两个特征标；有限变动满足

$$
 |a_{10,U'}(D_\alpha)-a_{10,U}(D_\alpha)|
 \le C_{\rm far}e^{-2\mu d(S_\alpha,S)}.
 \tag{33}
$$

空变动集时差为零。以证明中的固定空间识别两端后，准确恒等式为

$$
 \begin{aligned}
 ia_{10}(\xi^\#)&=\operatorname{Tr}((Q-P_1)\rho_*(\xi))
                    -\operatorname{Tr}((Q-P_0)\rho_*(\xi)),\\
 i\,da_{10}(A,B)&=-\operatorname{Tr}P_1[(AP_1),(BP_1)]
                   +\operatorname{Tr}P_0[(AP_0),(BP_0)],\\
 e^{-i\int_c a_{10}}&=h_{o,\eta_1}(c,k)/h_{o,\eta_0}(c,k).
 \end{aligned}
 \tag{34}
$$

最后一式对所有规范识别路径成立。同构保留全部稳定子、格点丛、Borel 丛及挠信息。
:::

::: {.proof #pf-ou-apph-fixed-character-connection}
选 $\Lambda$ 的整基 $\lambda_j$，取比值特征标在各基上的辐角 $b_j$，解可逆实线性方程 $\theta\cdot\lambda_j=b_j$。逐分量模 $2\pi$ 化到 $[-\pi,\pi]$，因 $\lambda_j$ 为整数向量，保持全部所需指数。因此

$$
 e^{i\theta\cdot\lambda}=\eta_1(\lambda)/\eta_0(\lambda),\qquad |\theta_i|\le\pi.
 \tag{35}
$$

令 $\eta_t(\lambda)=\eta_0(\lambda)e^{it\theta\cdot\lambda}$。乘以 $e^{it\theta\cdot x}$ 给出与链路无关、与格点及自旋作用交换的酉映射 $F_t:V_{\eta_0}\to V_{\eta_t}$。在固定初始空间上

$$
 F_t^{-1}T_i^{\eta_t}F_t=e^{it\theta_i}T_i^{\eta_0}=:u_i(t).
 \tag{36}
$$

代入式 (3) 得 $\mathcal H_t$。相位不改变交换子范数。普通自由符号令 $r_i=1-\cos\varphi_i$，有 $h_o^2=(1+2\sum_{i<j}r_ir_j)I\ge I$。与式 (14) 相同的乘积／范数零直和商及连续截断函数论证，给出统一近交换阈值 $\varepsilon_g>0$，保证隙 $g=1/2$。取 $\sigma\le\varepsilon_g/4$，可与前一定理阈值一次相交。该选择不依赖导数阶或特征标。

路径为最近邻，有限系数界可取 $M=11,M_t=8\pi$，因为 $|\theta_i|\le\pi$。式 (21) 取 $R=1$ 给出 $B_j=2^jM,B_j^t=2^jM_t$。这里带多个场导数的 Hamiltonian 插入非零时所有标号必在同一独立边上，两侧支撑直接在该边端点集。即使不同边端点相同，它们仍独立。重复微分逆边时保留固定生成元的有序乘积。

因此第 5 节的加权围道论证可直接取 $\mu=\log(1+g/(4M))$，单边支撑秩 $r=128$。循环连线只需再加每组的一条边，故此时 $\tau\le\sum_jd(S_j,S_{j+1})+n$。式 (26) 的最后因子可取 $e^{\mu n}$，其余照旧。第 6 节中差算符两侧直接支撑于 $S$；正距离时局域导数相同，两条传播弧给出式 (33)，距离零时由 $2C_1$ 控制。没有任何连接场的插值。

对 $\Pi_t=\mathbf1_{(0,\infty)}(\mathcal H_t)$ 解式 (18)，输运对偶行列式并在终点将 $F_1$ 用于两个行列式因子，得到 $\Psi_{10}$。$F_1$ 与链路无关，不增加场联络项。第 4 节的计算准确给出

$$
 ia_{10}(A)=-\int_0^1\operatorname{Tr}\Pi_t[\dot\Pi_t,A\Pi_t]dt.
 \tag{37}
$$

式 (28)–(30) 的标架、曲率和端点等变论证给出式 (34)；不收缩任何环路，并涵盖不连通稳定子中的元素。关联丛的自然性同样在下降前成立。没有要求在整个特征标环面上光滑选择 $\theta$；每一对固定特征标的存在性和统一界已经足够。
:::

## 9. 如何传递流与全局相位

若普通三次幂有满足全部定量和回返条件的单位截面 $s_o^{(3)}$，则 $s_N=\Phi s_o^{(3)}$，$j_N=j_o^{(3)}+a$；逆向用 $\Phi^{-1}$ 并减去 $a$。三角不等式传递式 (7)–(8)，式 (28)–(31) 传递全部准确恒等式。固定特征标输运同理给出 $j_{o,\eta}=j_{o,1}+a_{\eta,1}$。普通单份绝对截面足以给出三次幂，但不能从任意三次幂截面无条件开立方根。

具体地，若已有普通全局单位 $s_0$ 且 $s_o^{(3)}=f s_0^{\otimes3}$，兼容根要求 $g^3=f$。在每个分支上，这等价于 $f$ 在每条闭曲线上的绕数均被三整除：必要性来自立方，充分性来自沿路径提升相位再除三。局部对数保证光滑。$K$ 连通，故 $g(kU)/g(U)$ 是连续三次单位根，在恒等元为一，从而根等变。仅将流除三而不检查这些周期，可能留下三次单位根回返差。[下一页](appendix-h-native-absolute-current.md)直接构造单份绝对截面，不作这种开根操作。

所有估计保留实际端点投影及轻模映射 $2QP$，不除以轻模行列式，故允许零模和额外零对。无 Higgs 选择、规范切片或所选细网格族；辅助有限路径和阈值的存在性不宣称有效数值常数。RH 未用于两项比较。
