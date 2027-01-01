# 有限规范–Higgs–Weyl 概率律的积分反射障碍 {#sec-ou-apph-native-skew-weyl-reflection}

一个有限规范–Higgs 概率律若具有其五步 Weyl 算子的主部几何，其反射正性能否在坐标交换下延伸到耦合的固定手性源泛函？在 $M=9$、覆盖变换特征为 $(\chi_w,\chi_v,\chi_3,\chi_4)=(+1,-1,+1,+1)$ 的斜周期环面上，答案是否定的。对于任意预先指定的正半径，几何常矩阵自旋交换都能下降到实际的严格半格代数；然而，一个连续闭半格玻色系数乘以惰性单态双线性式，其反射积分对整个自旋类均具有严格负的实部。该积分保留指定的复相位，对全部玻色变量及全部费米子积分，包括未被观测的接缝层费米子，并且不除以耦合真空系数。

符号由一个十八频率 Hankel 行列式及其初等正积分表示决定。联合严格读出的独立性使反射在代入后的代数上成立。随后，支撑在恒等链变量附近的系数使负的惰性单态值在保留原相位的完整玻色积分中仍然成立。

## 1. 有限概率律与主定理 {#sec-ou-apph-native-skew-weyl-result}

记 $a=e_1,b=e_2,c=e_3,d=e_4$、$w=a+b,v=a-b,s=a+b+c+d$，并令

$$
\begin{aligned}
\Gamma=\mathbb Z(9w)+\mathbb Z(9v)+\mathbb Z(9c)+\mathbb Z(9d),
 \qquad X=\mathbb Z^4/\Gamma,\qquad N=|X|=2\,9^4=13122.
\end{aligned}
$$

固定 $M=9$ 及上述实覆盖变换特征。截面满足 $z(x+\gamma)=\chi(\gamma)z(x)$。反射 $r$ 交换第 1、2 坐标，且 $t=x_1-x_2\pmod {18}$。两条接缝层为 $t=0,9$；正半格的费米子格点满足 $1\le t\le8$，负半格的费米子格点满足 $10\le t\le17$。正半格玻色数据包含 $0\le t\le9$ 内的所有格点，以及两个端点均在其中的所有基本链。负半格玻色数据由 $9\le t\le18$ 定义，其中 $18$ 与 $0$ 视为同一点。共享变量始终是同一个变量，不另设副本。

玻色概率取自文献 [1, §§1–4] 的概率律。每条正向坐标边上有一个独立的 $G_6=S(U(3)\times U(2))$ 变量 $U=(A,B)$，每个格点有一个独立的 $n_x\in S^3\subset\mathbb C^2$。记玻色构型为 $u=(U,n)$。反向边使用逆元。参考概率 $\lambda$ 是归一化 Haar 概率与整个标准球面上的均匀概率的乘积。列为 $\phi_x=r_xn_x$，其反射为 $\phi_x\mapsto(r_x/r_{rx})\phi_{rx}$。

令 $V=\mathbb C^3$、$D=V\oplus\mathbb C^2$、$\mathcal R=D^*\oplus\Lambda^2D$、$R_{16}=\mathcal R\oplus\mathbf1$。对于有序坐标字 $P$，$U(P;x)$ 从路径终点输运到基点；$q_P$ 是其位移。路径拼接时须平移后续路径，取逆则同时反转顺序和方向。路径输运的弱块记为 $B(P;x)$。对于 $y\in\mathbb R$，记 $y_+=\max(y,0)$；下文径向函数的自变量均非负。令

$$
\begin{aligned}
 c_*=1/1000,\quad J=\lceil32\pi/c_*\rceil,\quad
 a_*={c_*\over48J},\quad d_*={c_*\over32},\quad L=252,\quad p=252,\\
 u(z)=z-\log(1+z),\quad C_u=u(L),\quad
 w_q(z)=(1-u(z)/C_u)_+^q,\\
 \epsilon(L';x)=\|\mathcal R(U(L';x))-I\|_{\rm HS},\qquad
 D(P;x)=\|n_x-B(P;x)n_{x+q_P}\|,\\
 Q_a(L';x)=-\log w_1(L\epsilon(L';x)/a_*),\qquad
 Q_d(P;x)=-\log w_1(LD(P;x)/d_*).
\end{aligned}                                                    \tag{1}
$$

第一个缺陷中的矩阵范数是未作维数归一化的 Hilbert–Schmidt 范数。记 $\mathcal C(A,B)=ABA^{-1}B^{-1}$，使用的路径字为

$$
\begin{aligned}
 L_{ij}&=(i,j,-i,-j),\quad 1\le i<j\le4,\\
 P_o&=(1,2,1,3,4,2),\quad rP_o=(2,1,2,3,4,1),\quad L_o=P_o(rP_o)^{-1},\\
 C_w^+&=\mathcal C((1,2),(3,4)),\\
 C_3^+&=\mathcal C((3),(1,2,4)),\quad
 C_4^+=\mathcal C((4),(1,2,3)),\quad C_j^-=rC_j^+\ (j=w,3,4),\\
 H^+&=(1,2,3,4),\qquad H^-=(2,1,3,4).
\end{aligned}                                                     \tag{2}
$$

实际的代价与概率律为

$$
\begin{aligned}
 S_G=p\sum_x\{&\sum_{i<j}Q_a(L_{ij};x)+\tfrac12Q_a(L_o;x)
 +\tfrac14[Q_a(C_w^+;x)+Q_a(C_w^-;x)]\\
 &+\tfrac12\sum_{j=3,4}[Q_a(C_j^+;x)+Q_a(C_j^-;x)]\},\\
 S_H=p\sum_x\{&\sum_{i=1}^4Q_d((i);x)
 +\tfrac12[Q_d(H^+;x)+Q_d(H^-;x)]\},\\
 W&=e^{-S_G-S_H},\qquad Z=\int W\,d\lambda,\qquad d\mu=Z^{-1}W\,d\lambda.
\end{aligned}                                                     \tag{3}
$$

在硬截断零点处，上式按所列因子分别取 $252,126,63$ 次幂后的乘积理解，无须对无穷代价作算术运算。这里没有独立的第五条链。

按通常的 $x,y,z$ 顺序采用 Pauli 矩阵，并严格取

$$
\begin{aligned}
 (\gamma_1,\gamma_2,\gamma_3,\gamma_4)
 =(\sigma_1\otimes I,\sigma_2\otimes I,
   \sigma_3\otimes\sigma_1,\sigma_3\otimes\sigma_2),\quad
 \chi_s=\gamma_1\gamma_2\gamma_3\gamma_4,\\
 v_i=\gamma_i-{1-1/\sqrt5\over4}\sum_{j=1}^4\gamma_j\ (i\le4),
 \qquad v_5=-\sum_{i=1}^4v_i,\\
 T_i z(x)=R(U_{x,i})z(x+e_i),\quad T_5=(T_1T_2T_3T_4)^\dagger,\\
 H_R={61\over40}\chi_s+
 \sum_{i=1}^5\left\{{\chi_s(v_i-I)\over2}T_i+\mathrm{h.c.}\right\},\\
 P_R={1+\operatorname{sign}H_R\over2},\qquad Q_R={1+\chi_s\over2},
 \qquad S_R=1-Q_R .
\end{aligned}                                                     \tag{4}
$$

平移中的表示 $R$ 是当前讨论的表示块。质量为 $139/40$。单态采用相同的自由算子和覆盖变换特征。式 (4) 中的自旋张量和平移分别作用于各自的因子。下文若未指定表示块，$P,Q,S$ 均表示它们在一代表示上的直和。

以下保留既定的相位和源约定。在随后的弱列公式中，$e_2=(0,1)^t$ 是弱表示的基向量，可由其所属空间与坐标向量区分。在下面定义的路径 $U'_\tau$ 上，令 $P_\tau$ 为两个带荷块投影的直和；附加的惰性单态投影及其输运为常量。令 $p_0,q_0$ 表示平行构型端点处的配对体积元，具体构造如下。令

$$
\begin{aligned}
 S(z)=\begin{pmatrix}\bar z_2&z_1\\-\bar z_1&z_2\end{pmatrix},\quad
 a'_x=(I_3,S(n_x)^{-1}),\quad
 B'=S(n_x)^\dagger B_{xy}S(n_y),\quad z=B'e_2,\\
 U'_\tau(xy)=(A_{xy},\exp(\tau\log S(z))\operatorname{diag}(\det B',1)),
 \quad 0\le\tau\le1,\\
 \dot K_\tau=[\dot P_\tau,P_\tau]K_\tau,\quad K_0=I,\quad
 p_1=(\bigwedge K_1)p_0,\quad
 \sigma=(a')^{-1}\cdot(q_0\otimes p_1^\vee),\quad p_1^\vee(p_1)=1.
\end{aligned}                                                     \tag{5}
$$

对数取主支，对偶取复线性对偶。Hermitian 内积对第二个变量线性。具体而言，该端点的剩余群为 $H_2=\{(A,\operatorname{diag}((\det A)^{-1},1))\}$。记 $F_0=V\oplus(\det V)^{-1}$，物质反幺正映射以 Hermitian 对偶交换 $F_0^*,F_0\wedge e_2$，对对偶单态取共轭，并在 $\Lambda^2F_0$ 上使用 $u\wedge j_2z=\langle z,u\rangle\Omega_0$，其中 $\Omega_0$ 是有序单位体积元。将该物质反幺正映射与 $j_s=\gamma_2\gamma_4\mathrm{conj}$ 作张量积，得到满足 $\mathcal J^2=-I$ 的 $\mathcal J$。配对正交归一基 $u_1,\mathcal Ju_1,\ldots$ 的外积定义 $p_0,q_0$。两个带荷块按 $D^*,\Lambda^2D$ 的顺序取外积，各条线使用普通张量积，最后附加固定的自由配对单态体积元；约定 $\det0=\mathbb C$。令 $A$ 表示场方向导数，$\rho$ 表示带荷旋量上的格点作用。保留的联络为

$$
\begin{aligned}
i j(A)=-\operatorname{Tr}(P_1E(A))
 -\int_0^1\operatorname{Tr}(P_\tau[\dot P_\tau,A P_\tau])\,d\tau,
 \quad E=\mathcal F^\dagger d\mathcal F,
 \quad\mathcal F=\rho((a')^{-1}).
\end{aligned}
\tag{6}
$$

这正是指定的相位联络 [1, §3.2；2, §§1–4]。

在 $\operatorname{im}P,\operatorname{im}Q$ 的正交归一标架 $p_F,q_F$ 中，分别使用独立奇坐标 $c,\bar c$，实际读出为

$$
\begin{aligned}
\psi=p_Fc,\quad\bar\psi=\bar c q_F^\dagger,\quad
 q=S\psi,\quad\bar q=\bar\psi Q,\quad
 D_F=2q_F^\dagger p_F.
\end{aligned}
\tag{7}
$$

令 $n_P=\operatorname{rank}P$、$m=\operatorname{rank}Q=32N=419904$，并记 $e_F=(\bigwedge q_F)\otimes(\bigwedge p_F)^\vee$。泛函定义为

$$
\begin{aligned}
\mathcal I_u(T)={e_F\over\sigma(u)}
 [c_1\cdots c_{n_P}\bar c_1\cdots\bar c_m]
 e^{-\bar cD_Fc}
 T(u,Sp_Fc,\bar c q_F^\dagger),\qquad
 \mathcal I(T)=\int\mathcal I_u(T)\,d\mu(u).
\end{aligned}
\tag{8}
$$

该定义也固定了每一个源系数。将全部奇坐标排序为 $\zeta=(c,\bar c)$ 后，$\exp(\sum s_i\zeta_i)$ 中按递增顺序排列的左源 $s_I$ 的系数，在乘上线因子之前为

$$
\begin{aligned}
(-1)^{|I|(|I|-1)/2}\operatorname{sgn}(I^c,I)
 [\zeta_{I^c}^{\uparrow}]e^{-\bar cD_Fc}.
\end{aligned}
\tag{9}
$$

把源移到左侧给出第一个符号，将两个递增列表恢复为原顺序给出第二个符号。因此，式 (8) 使用原来的外积及源符号，而非有序历史乘积。

半格代数 $\mathcal A_\pm$ 是严格半格上这些读出的像，其系数允许是闭半格玻色数据的任意有界 Borel 函数，并在每个纤维的同一个外代数中相乘。行和列是独立的奇变量；先使用完整投影，再限制读出所在的格点。相等指代入后几乎处处相等。论证也适用于连续系数，此时相等指在支撑上逐点相等。

常矩阵 $C$ 作用于四维自旋因子。定理所检验的自旋类及覆盖空间上的交换严格规定为

$$
\begin{aligned}
C^\dagger=C,\quad C^2=I,\quad C\chi_sC=-\chi_s,\quad
 Cv_iC=-v_{r(i)}\ (1\le i\le5),\quad r(5)=5,
\end{aligned}
$$

$$
\begin{aligned}
\Theta_Cf=\overline{f\circ r},\qquad
 \Theta_Cq(x)=(\bar q(rx)C)^t,\qquad
 \Theta_C\bar q(x)=(Cq(rx))^t.
\end{aligned}
$$

该交换共轭线性，并反转乘积顺序。代表元中的符号由这一覆盖空间公式及同一个实特征诱导，并非在各坐标绕回处独立指定。

::: {.theorem #thm-ou-apph-native-skew-weyl-reflection status="written-proof" proof="pf-ou-apph-native-skew-weyl-reflection" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem, equations (10)-(11)" request="https://github.com/the-omega-institute/trureturing-requests/issues/4519"}
**定理。** 对任意 $r_x>0$，每个指定的几何常矩阵自旋交换均下降到上述实际半格代数，交换两个半格，保持奇偶性，且平方为恒等映射。存在同一个连续、实值、非负的正半格系数 $f$，以及一个非零、费米子次数为二的惰性单态多项式 $F$，使每个这样的交换均满足

$$
\begin{aligned}
\operatorname{Re}\mathcal I((\Theta_C(fF))fF)<0.
\end{aligned}
\tag{10}
$$

同一对 $f,F$ 对整个自旋类均适用。更确切地，存在一个精确实数 $d<0$，使得

$$
\begin{aligned}
\mathcal I((\Theta_C(fF))fF)=d\,\mathcal I((\Theta_Cf)f),
 \qquad \operatorname{Re}\mathcal I((\Theta_Cf)f)>0.
\end{aligned}
\tag{11}
$$

因此，即使对泛函作统一的非零常数倍缩放，也不可能使其所有偶次反射对角值成为非负实数。

:::

::: {.proof #pf-ou-apph-native-skew-weyl-reflection}

## 2. 支撑、谱隙与自旋类 {#sec-ou-apph-native-skew-weyl-support}

文献 [1, §§3–4] 的支撑和谱隙结果适用于式 (1)–(5)，其参数严格为 $M=9$、上述实覆盖变换符号、幂次 $252,126,63$ 以及任意正半径。用本文记号，这些结果给出：

* $0<Z<1$，$W$ 连续，且 $W>0$ 恰好成立于各严格截断条件同时满足的集合 $\Omega$，并有 $\operatorname{supp}\mu=\overline\Omega$。
* 在该支撑上，基本小方格给出 $\|[T_i,T_j]\|\le a_*$，原核的谱隙 $>c_*/2$，整条原始对齐路径的谱隙 $>c_*/4$，且输运后的列与对跖点分离。因此，各投影及式 (5) 在每个支撑点的某个邻域中局部光滑。
* 反射保持 $\lambda,W,\mu$ 及其支撑。这些结论包括可达到的截断边界和权重的全部零点。

这些是玻色概率、谱隙和相位的事实，并不是费米子反射定理；这里没有改变其假设。严格谱隙还保证式 (8) 的各系数有界且可积：紧支撑可由有限多个局部标架坐标图覆盖，其上有 $\|D_F\|\le2$，线因子的模为一，Grassmann 展开为有限和。秩局部恒定；除随后使用的邻域外，不预设两个秩相等。

令

$$
\begin{aligned}
C_0={\gamma_1-\gamma_2\over\sqrt2}={v_1-v_2\over\sqrt2}.
\end{aligned}
$$

Clifford 乘法给出 $C_0^\dagger=C_0$、$C_0^2=I$、$C_0\chi_sC_0=-\chi_s$ 以及 $C_0v_iC_0=-v_{r(i)}$，其中也包括 $i=5$。反过来，若 $C$ 具有所要求的性质，则 $CC_0$ 与全部 $v_i$ 对易，从而与四个 $\gamma_i$ 都对易。它们的十六个 Clifford 乘积张成完整的 $4\times4$ 矩阵代数，其迹内积给出通常的正交 Clifford 基，因此，与全部这些矩阵对易的矩阵只能是标量矩阵。再由 Hermitian 性得到

$$
\begin{aligned}
C\in\{C_0,-C_0\}.
\end{aligned}
\tag{12}
$$

这两个反射在偶次部分上一致。在自旋空间中，为 $S$ 的像任选正交归一标架 $E_-$，并取 $E_+=C_0E_-$ 作为 $Q$ 的标架。记 $q_a^-=(E_-^\dagger q)_a$、$\bar q_a^+=(\bar qE_+)_a$。在这些约化自旋坐标中，$C_0$ 的覆盖空间反射就是 $q_a^-(x)\mapsto\bar q_a^+(rx)$、$\bar q_a^+(x)\mapsto q_a^-(rx)$，共轭线性且反转顺序。对于 $-C_0$，两个生成元的像都多一个负号。

在这一初步层面，覆盖变换的下降是精确的：$r(9w)=9w$、$r(9v)=-9v$，其余生成元不变。因此 $\chi(r\gamma)=\chi(\gamma)=\overline{\chi(\gamma)}$。行具有同一个实对偶特征。交换两次给出 $C^\dagger C=I$。尚须证明它能穿过实际投影读出的关系而下降，这由下一段论证完成。

## 3. 联合严格半格读出的独立性 {#sec-ou-apph-native-skew-weyl-readouts}

我们在整个支撑上一致地证明

$$
\begin{aligned}
Pw=0,\quad Sw=w,\quad w|_{t=0,9}=0
                         \quad\Longrightarrow\quad w=0.
\end{aligned}
\tag{13}
$$

这适用于包含单态在内的直和。下列所有估计都使用原来的完整投影，不把投影压缩到某个半格。

记 $a=a_*$、$g_0=c_*/2$，并定义

$$
\begin{aligned}
A_i={T_i-T_i^\dagger\over2i},\quad
 B_i={T_i+T_i^\dagger\over2},\quad
 D_b={61\over40}-\sum_{i=1}^5B_i,\quad F_b=\sum_{i=1}^5v_iA_i.
\end{aligned}
$$

于是 $H=\chi_s(D_b+iF_b)$ 且 $H^2=D_b^2+F_b^2+i[D_b,F_b]$。前两项保持手性。将一个坐标步与有序第五步交换时，依次替换另外三个坐标因子，总代价至多为 $3a$；伴随算子满足相同界。因此

$$
\begin{aligned}
\|QH^2S\|\le(12+8\cdot3)a=36a.
\end{aligned}
\tag{14}
$$

事实上，$\|v_i\|<1$，十二个不同坐标的有序配对各耗费 $a$，含第五步的八个有序配对各耗费 $3a$，而相同指标的交换子为零。

令 $Y=Q|H|S$、$D_+=Q|H|Q$、$D_-=S|H|S$，每个压缩均限制在相应的像上。后两个算子均至少为 $g_0I$，并有 $D_+Y+YD_-=QH^2S$。对 $e^{-zD_+}Ye^{-zD_-}$ 求导，再从零到无穷积分，得到

$$
\begin{aligned}
Y=\int_0^\infty e^{-zD_+}(QH^2S)e^{-zD_-}\,dz,
 \qquad \|Y\|\le18a/g_0.
\end{aligned}
$$

由式 (13) 的前两个条件有 $Hw=-|H|w$ 和 $QHw=iF_bw$，从而

$$
\begin{aligned}
\|F_bw\|\le {3\over4J}\|w\|.
\end{aligned}
\tag{15}
$$

使用有限的中心正弦窗

$$
\begin{aligned}
d_J(j)=(J+1)^{-1/2}\sin{\pi(j+J+1)\over2J+2}
 \quad(-J\le j\le J),\qquad \omega(n)=\prod_{i=1}^4d_J(n_i),
\end{aligned}
$$

在所示范围之外取零。在带归一化 Haar 概率的辅助角环面上，令

$$
\begin{aligned}
(\mathcal Vw)(\theta)=\sum_n\omega(n)e^{-in\cdot\theta}T^nw,
 \qquad T^n=T_1^{n_1}\cdots T_4^{n_4},
\end{aligned}
$$

并定义

$$
\begin{aligned}
f_\theta=\sum_{i=1}^5v_i\sin\theta_i,\qquad
 \theta_5=-\theta_1-\theta_2-\theta_3-\theta_4.
\end{aligned}
\tag{16}
$$

不同整数角特征的正交性使 $\mathcal V$ 成为等距映射，即使不同整数平移到达同一个格点也如此。该窗的范数为一，其一阶差分范数为 $2\sin(\pi/(4J+4))\le\pi/(2J+2)$。对于乘以 $e^{i\theta_i}$ 的操作，相应的平移误差至多为

$$
\begin{aligned}
e_i={\pi\over2J+2}+(4-i)Ja.
\end{aligned}
$$

为说明这一点，指标 $n$ 处的系数为 $\omega(n)(T^nT_i-T^{n+e_i})+ (\omega(n)-\omega(n+e_i))T^{n+e_i}$；其中第一项至多须交换 $(4-i)J$ 个坐标因子。此处多重指标中的 $e_i$ 是坐标单位向量，而标量误差是上式所定义的 $e_i$。由特征正交性及三角不等式即得该界。伴随误差相同，第五步中四个因子的替换误差至多为 $\sum_{i=1}^4e_i$。因此，式 (15)–(16) 给出

$$
\begin{aligned}
\|f_\theta\mathcal Vw\|_2
 \le\left({3\over4J}+{4\pi\over J+1}+12Ja\right)\|w\|
 <{49c_*\over128}\|w\|.
\end{aligned}
\tag{17}
$$

最后一个不等式使用 $J\ge32\pi/c_*$、$\pi>3$ 和 $12Ja=c_*/4$。

以下分离论证使用斜周期几何。在每个九点角轨道

$$
\begin{aligned}
(\theta_1+2\pi l/9,\theta_2-2\pi l/9,\theta_3,\theta_4),
 \qquad 0\le l<9,
\end{aligned}
\tag{18}
$$

上，至多有一个点满足 $|f_\theta|\le\delta$，其中 $\delta=1/400$ 且 $f_\theta^2=|f_\theta|^2I$。令 $\overline s=\frac15\sum_{i=1}^5\sin\theta_i$。五向量的 Gram 矩阵给出 $|f_\theta|^2=\sum_i(\sin\theta_i-\overline s)^2$。反设有两个点满足这个小量条件。可将它们的间隔取为 $2\kappa$，其中 $\kappa=\pi j/9$、$1\le j\le4$。两个变化角的中点为 $\mu_1,\mu_2$，增量方向相反。其余三个正弦值不变。若这三个值的均值为 $m_3$，则对零和对比向量应用 Cauchy–Schwarz 不等式，在两个点处分别得到

$$
\begin{aligned}
|\sin\theta_i-m_3|\le2\delta/\sqrt3\quad(i=1,2).
\end{aligned}
$$

由 $\sin(\pi/9)>1/3$ 和 $\sqrt3>5/3$，可知 $|\cos\mu_i|\le2\delta/(\sqrt3\sin\kappa)<9/1000 <\sin(1/100)$。因此，每个中点距某个 $\pi/2$ 的奇数倍小于 $1/100$。对于任一不变的正弦值，它与第一个变化正弦在两点处取值的均值之差至多为 $\sqrt2\delta$。所以，它与某个带符号的 $\cos\kappa$ 之差小于 $\sqrt2/400+1/20000<1/250$。在该区间上，反正弦的导数小于 4，因为 $\cos(\pi/9)<19/20$ 且 $19/20+1/250<\sqrt{15}/4$。选取余弦符号相同的分支，每个不变角与某个“$\pi/2$ 的奇数倍加上或减去 $\kappa$”形式的角相距小于 $1/50$。两个变化角也具有这一形式，误差小于 $1/100$。

五个比较角之和是 $\pi/2$ 的奇数倍加上 $\pi j/9$ 的奇数倍。它距 $2\pi\mathbb Z$ 至少为 $\pi/18$：乘以 $18/\pi$ 后，其分子为奇数。然而，实际五个角的和模 $2\pi$ 为零，总误差又小于 $2/100+3/50=2/25<\pi/18$，矛盾。这里使用的初等三角界可由 $31/10<\pi<22/7$，以及相应区间上的 $\sin x\ge x-x^3/6$ 和 $\cos x\le1-x^2/2+x^4/24$ 得到。该证明包含小量阈值 $|f_\theta|\le\delta$ 取等号的情形。

最后，令 $W_l(x)=(\mathcal Vw)(\theta_1+\pi l/9,\theta_2-\pi l/9,\theta_3,\theta_4)(x)$，其中 $0\le l<18$。若 $w$ 在两条接缝层上均为零，有限特征求和便选出终点落在各接缝层的平移，在 $t=t(x)$ 处给出

$$
\begin{aligned}
\sum_l e^{-i\pi lt/9}W_l(x)=0,\qquad
 \sum_l(-1)^l e^{-i\pi lt/9}W_l(x)=0.
\end{aligned}
\tag{19}
$$

事实上，$T^nw(x)$ 在 $t+n_1-n_2$ 处读出 $w$，输运及覆盖变换符号都不会改变该处的零值。将式 (19) 相加、相减，分别得到偶数和奇数九点轨道上的零和。由式 (18)，每个轨道至多有一个满足 $|f_\theta|\le\delta$ 的点。在由九个向量及模为一的系数组成的零和中，任一向量的范数平方至多是其余向量范数平方之和的八倍。因此，总范数平方至少有九分之一落在可能的小量点以外。对全部格点和两个轨道求和，再对辅助角积分。平移不变性使每个积分恰被计数十八次，于是

$$
\begin{aligned}
\|f_\theta\mathcal Vw\|_2\ge{\delta\over3}\|\mathcal Vw\|_2
 ={1\over1200}\|w\|.
\end{aligned}
$$

由于 $49/128000<1/1200$，除非 $w=0$，这就与式 (17) 矛盾。式 (13) 得证。

从 $\operatorname{im}P$ 到全部十六个严格层上 $S$ 分量的映射，其伴随先把测试向量在接缝层延拓为零，再作用 $P$。式 (13) 说明此伴随单射，故读出映射满射。$Q$ 行坐标在各格点独立，并使用独立的奇变量。因此，两个严格半格合在一起的全部约化列、行读出，在每个纤维内线性独立。将它们扩充为线性坐标基，即知其外积单项式在每个次数上线性独立。

于是，一个多项式关系成立，当且仅当其有限多个标量系数拉回支撑后，依相应约定逐点为零或几乎处处为零。反射保持测度与支撑，因而保持这些标量关系。又因 $CS=QC$，它保持冗余的自旋方程。因此，覆盖空间交换确实下降到实际代数，将两个半格互相满射地映到对方，且平方为一。这并不要求有序核在 $r$ 下协变。

为完整起见，若约化读出生成元满足 $\Theta\theta=M\theta'$，其独立左源按 $\Theta s=-M^{-t}s'$ 共轭线性变换。反序将 $s_i\theta_i$ 变为 $(\Theta\theta_i)(\Theta s_i)$；把源移回左侧时恰好抵消负号，故源配对保持不变。反向矩阵是 $\bar M^{-1}$，所以这一源规则的平方也是一。它在拉回后适用于式 (9)，并不在隐藏的完整标架坐标上定义交换。

## 4. 精确的自由惰性单态行列式 {#sec-ou-apph-native-skew-weyl-determinant}

取代表元

$$
\begin{aligned}
x=(t+j,j,k,l),\quad 0\le t<18,\quad 0\le j,k,l<9.
\end{aligned}
$$

在这些坐标中，独立周期为带符号 $-1$ 的 $(18,0,0,0)$，以及三个带符号 $+1$ 的长度为九的空间周期。事实上，$18e_1=9w+9v$，故第一个符号为 $-1$。覆盖空间上的反射把 $(t,j,k,l)$ 送到 $(-t,j+t,k,l)$。当 $1\le t\le17$ 时，化回这些代表元恰好给出一个反周期负号，与 $j$ 无关。在 $t=0$ 处符号为正，在 $t=9$ 处为负。因此，虽然不观测接缝层费米子，两条接缝层及法向反周期性仍均已计入。

令 $L_s=9^3=729$，下标 $\nu$ 表示惰性单态。定义其空间零模读出

$$
\begin{aligned}
r_a(t)=L_s^{-1/2}\sum_{j,k,l}(E_-^\dagger q_\nu(t+j,j,k,l))_a,
 \quad
 \bar r_a(t)=L_s^{-1/2}\sum_{j,k,l}(\bar q_\nu(t+j,j,k,l)E_+)_a.
\end{aligned}
$$

这里 $a=1,2$ 是约化自旋指标。因此

$$
\begin{aligned}
\Theta_{C_0}r_a(t)=-\bar r_a(18-t),\qquad 1\le t\le8.
\end{aligned}
\tag{20}
$$

对于 $-C_0$，右侧符号相反。

在这一空间扇区中，四个角为 $(\tau,-\tau,0,0)$，第五个角为零，其中

$$
\begin{aligned}
\tau\in\mathcal T=\{(2j+1)\pi/18:0\le j<18\}.
\end{aligned}
$$

记 $a_0=59/40$、$c=\cos\tau$，并令 $h$ 表示正平方根。原来的符号为

$$
\begin{aligned}
b=-a_0-2c,\quad f=\sqrt2 C_0\sin\tau,\quad
 h^2=b^2+2\sin^2\tau
       =2c^2+{59\over10}c+{6681\over1600}.
\end{aligned}
\tag{21}
$$

在这些频率上有 $\sin\tau\ne0$，所以 $h+b>0$。事实上，惰性单态的动能映射在每个空间频率上都可逆，下一节将予以证明。在已指定的空间变换之后，采用幺正时间 Fourier 变换，列的因子为 $18^{-1/2}e^{-i\tau t}$，行取相反的指数符号。使用其正手性坐标 $X=E_+^\dagger\widehat\psi_\nu$ 和 $\bar X=\widehat{\bar\psi}_\nu E_+$。在这些惰性单态坐标中，$H\psi=h\psi$ 的下行及惰性单态密度给出

$$
\begin{aligned}
\widehat q^-_\nu={-iE_-^\dagger fE_+\over h+b}X,
 \qquad e^{-\bar cD_Fc}=e^{2\sum X_i\bar X_i}.
\end{aligned}
\tag{22}
$$

仅为简化代数记号，令 $\omega_\nu$ 表示惰性单态的最高次系数提取除以它自身明确非零的最高次系数。于是 $\omega_\nu(X_i\bar X_j)=\delta_{ij}/2$、$\omega_\nu(\bar X_jX_i)=-\delta_{ij}/2$。从 $\prod_i(1+2X_i\bar X_i)$ 中删去相应因子即可直接得到。共有 $2N=26244$ 对惰性单态坐标，故按全部列在前、全部行在后的顺序，其最高次系数为 $(-1)^{26244\cdot26243/2}2^{26244}=2^{26244}>0$。这里没有除以带荷或耦合真空系数。等价地，下列各式均可乘回这个固定非零的惰性单态系数。

由式 (20)–(22)，对于 $u,v\in\{1,3\}$，有

$$
\begin{aligned}
\omega_\nu((\Theta_{C_0}r_a(u))r_b(v))
       =\delta_{ab}\,\kappa_{u+v},\qquad
 \kappa_n=-{g_n\over\sqrt2},\quad
 g_n={1\over18}\sum_{\tau\in\mathcal T}
           {\sin(n\tau)\sin\tau\over h+b}.
\end{aligned}
\tag{23}
$$

这里，行在前的收缩贡献一个负号，式 (20) 的覆盖变换反射贡献一个负号，Fourier 协方差还保留 $e^{-18i\tau}=-1$。更明确地，位移为 $z$ 时的列–行协方差为 $-i\sqrt2\,\sum e^{i\tau z}\sin\tau/[36(h+b)]$。在 $z=u+v-18$ 处，它为 $i\sqrt2\sum e^{i\tau(u+v)}\sin\tau/[36(h+b)]$，也就是 $-g_{u+v}/\sqrt2$。这逐一确定了式 (23) 的符号。

取

$$
\begin{aligned}
F=r_1(1)r_1(3).
\end{aligned}
\tag{24}
$$

它是严格正半格上的偶多项式；由于属于惰性单态，故规范不变。由式 (13) 及读出映射的满射性，两个线性因子相互独立。反射反转其顺序。直接作四变量系数提取得到

$$
\begin{aligned}
\omega_\nu((\Theta_C F)F)
 =\kappa_2\kappa_6-\kappa_4^2
 ={1\over2}(g_2g_6-g_4^2)=:d.
\end{aligned}
\tag{25}
$$

例如，反射后的顺序为：第 3 层的行、第 1 层的行、第 1 层的列、第 3 层的列。直接配对给出带正号的对角乘积，交换配对给出其负号项。对于 $-C_0$，两个反射生成元都变号，因此式 (25) 不变。

下面精确证明 $d<0$。对于 $c=\cos\tau$ 的函数，用尖括号表示在 $\mathcal T$ 上的平均，并记 $h_n=\langle h(c)\cos(n\tau)\rangle$。由有限特征的正交性和 $h^2-b^2=2\sin^2\tau$，有

$$
\begin{aligned}
 g_n&=\tfrac12\langle(h+a_0+2c)
                       {\sin(n\tau)\over\sin\tau}\rangle,\\
 g_2&=1+h_1,\qquad g_4=g_2+h_3,\qquad g_6=g_2+h_3+h_5.
 \end{aligned}                                                    \tag{26}
$$

后两个恒等式使用 $\sin((n+2)\tau)/\sin\tau-\sin(n\tau)/\sin\tau =2\cos((n+1)\tau)$；在频率 3、5 上，所有常数项和 $c$ 项的平均均为零。

令

$$
\begin{aligned}
A={118-\sqrt{562}\over80},\qquad B={118+\sqrt{562}\over80}.
\end{aligned}
$$

则 $1<A<B$、$(A+B)/2=a_0$，并且 $h(c)=\sqrt2\sqrt{(c+A)(c+B)}$。对于 $-1\le c\le1$，有

$$
\begin{aligned}
h(c)=\sqrt2(c+a_0)-{\sqrt2\over\pi}
       \int_A^B{\sqrt{(\rho-A)(B-\rho)}\over c+\rho}\,d\rho.
\end{aligned}
\tag{27}
$$

一个初等推导是作代换 $\rho=a_0+d_0\cos\theta$，其中 $d_0=(B-A)/2$。不计前置系数的积分变为 $d_0^2\int_0^\pi\sin^2\theta/(c+a_0+d_0\cos\theta)\,d\theta$。用 $y=\tan(\theta/2)$ 可得 $\int_0^\pi (z+d_0\cos\theta)^{-1}d\theta =\pi/\sqrt{z^2-d_0^2}$；再将 $\cos^2\theta$ 除以其分母作多项式除法，便把前一积分算为 $\pi(z-\sqrt{z^2-d_0^2})$，其中 $z=c+a_0>d_0$。这就是式 (27)。

对于 $\rho>1$，令 $q=\rho-\sqrt{\rho^2-1}\in(0,1)$。Poisson 级数

$$
\begin{aligned}
{1\over\rho+\cos\tau}
 ={1\over\sqrt{\rho^2-1}}
       \sum_{m\in\mathbb Z}(-q)^{|m|}e^{im\tau}
\end{aligned}
$$

绝对收敛。又有 $\langle e^{im\tau}\rangle=0$，除非 $18\mid m$；在后一情形，其值为 $(-1)^{m/18}$。因此，对于 $1\le n<18$，精确的有限频率系数为

$$
\begin{aligned}
R_n(\rho):=\left\langle{\cos(n\tau)\over\rho+\cos\tau}\right\rangle
 ={(-1)^n(q^n-q^{18-n})\over
                \sqrt{\rho^2-1}(1+q^{18})}.
\end{aligned}
\tag{28}
$$

对混叠项 $m=18k-n$ 求和即得此式；反周期混叠带负号，而不是周期情形的正号。对于 $n=1,3,5$，有 $R_n<0$，并且

$$
\begin{aligned}
q^3-q^{15}-(q^5-q^{13})=(1-q^2)(q^3+q^{13})>0.
\end{aligned}
$$

式 (27) 中的密度在 $A<\rho<B$ 上为正。因此，式 (27)–(28) 蕴含

$$
\begin{aligned}
h_1>0,\qquad h_3>h_5>0.
\end{aligned}
\tag{29}
$$

对于 $h_1$，线性项贡献 $\sqrt2/2>0$；对于 $h_3,h_5$，其贡献为零。这些符号来自非空区间上的严格正积分，而非数值估计。代入式 (26) 得到

$$
\begin{aligned}
g_2g_6-g_4^2=g_2(h_5-h_3)-h_3^2<0,\qquad d<0.
\end{aligned}
\tag{30}
$$

端点 $A,B$ 不产生奇性：$A>1$，且分子中的密度在两端为零。Poisson 级数对 $\rho\in[A,B]$ 一致绝对收敛，因而式 (27)–(29) 中的平均和积分次序交换均有依据。

## 5. 保留指定相位并作完整积分的非零标量 {#sec-ou-apph-native-skew-weyl-integration}

令 $u_0$ 表示所有链变量为恒等元、所有格点上 $n_x=e_2$ 的构型。式 (1)–(3) 的每个路径字缺陷均为零，故 $W(u_0)=1$ 且 $u_0\in\Omega$。我们先证明该处纤维真空系数非零并确定其符号，不对耦合真空积分作任何假设。

可交换的自由平移具有上述覆盖变换特征所规定的角。在每个动量块上有 $H=\chi_s(b+if)$、$H^2=h^2I$，且正、负特征值各有两个。将 $\{H,\chi_s\}=2bI$ 压缩到正子空间，得到 $PQP=(1+b/h)P/2$。因此，投影 $Q:\operatorname{im}P\to\operatorname{im}Q$ 仅在 $f=0$ 且 $b<0$ 时才可能不是双射。

当 $f=0$ 时，五个正弦值相等。取它们共同的主值角 $\alpha\in[-\pi/2,\pi/2]$；每个角模 $2\pi$ 都是 $\alpha$ 或 $\pi-\alpha$。若有 $j$ 个余弦为负，$b<0$ 要求 $(5-2j)\cos\alpha>61/40$，迫使 $j=0,1$。若 $j=1$，闭合条件给出 $3\alpha+\pi=0\pmod{2\pi}$，故 $\alpha=\pm\pi/3$；其余弦和为 $3/2<61/40$，矛盾。若 $j=0$，所有角都等于 $\alpha$，闭合条件给出 $\alpha=0,\pm2\pi/5$。特别地，此时 $e^{9i(\theta_1-\theta_2)}=1$，与 $\chi_v=-1$ 矛盾。余弦为零的情形不可能给出 $b<0$。因此，所有自由频率都有 $h+b>0$，且 $Q$ 在整个正子空间上为双射。这也证明了式 (22) 所用的惰性单态可逆性对每个空间动量都成立。

在 $u_0$ 处，$a'=I$，对齐路径为常路径，且 $K_1=I$。所以，在指定的配对标架中有 $e_F=\sigma(u_0)$，这里保留的是截面本身而非其模。投影 $Q|_P$ 与端点反幺正映射 $\mathcal J$ 对易。其极分解中的正因子具有严格正的行列式；幺正因子将配对基送到配对基，且行列式为一，因为非实特征值成共轭对，而实特征空间具有偶数维。因此

$$
\begin{aligned}
\mathcal D(u_0):={e_F\over\sigma(u_0)}\det(q_F^\dagger p_F)>0.
\end{aligned}
\tag{31}
$$

其中已包含固定的自由配对惰性单态体积元。该处的总秩为 $n_P=m=32N$。由于 $m$ 是四的倍数，按全部列在前、全部行在后的顺序提取时，真空符号为 $(-1)^{m(m-1)/2}=+1$：每项 $-\bar c_i(D_F)_{ij}c_j$ 等于 $c_j\bar c_i(D_F)_{ij}$，将各对归并恰好产生该符号。在支撑上定义

$$
\begin{aligned}
\mathcal D(u)=
 \begin{cases}
 (e_F/\sigma(u))\det(q_F^\dagger p_F),&n_P=m,\\
 0,&n_P\ne m.
 \end{cases}
 \qquad \mathcal I_u(1)=2^m\mathcal D(u).
\end{aligned}
\tag{32}
$$

该量与标架无关。在 $p_F\mapsto p_FA$、$q_F\mapsto q_FB$ 下，行列式乘以 $\det A/\det B$，而 $e_F$ 乘以其倒数。式 (8) 的插入系数有同样的抵消。秩不相等时，双线性密度不能饱和真空，故式 (32) 的零值由此得到，而不是通过除以真空得到。在 $u_0$ 附近，两个秩保持相等，且式 (5)、(7)、(32) 连续。因此，存在 $u_0$ 的开邻域 $\mathcal U\subset\Omega$，使得

$$
\begin{aligned}
\operatorname{Re}\mathcal D(u)>\mathcal D(u_0)/2>0
                       \quad(u\in\mathcal U).
\end{aligned}
\tag{33}
$$

这一陈述在每个 $u$ 处使用完整的复 Kato／线性对偶截面，并没有把 $\mathcal U$ 上的相位取为常量。

每条基本边使 $t$ 改变 $+1,-1,0$，没有基本边连接两个严格半格。因此，每个基本玻色变量至少属于一个闭半格。仅有接缝层的方向变量和切向第 3、4 方向链为两边共享。在有限多个基本矩阵和方向上采用任意反射不变的最大值度量。令 $y_+(u)$ 为闭正半格玻色数据组成的元组，$\mathscr V_+$ 表示其中的基本变量列表。在正半格取连续截断函数

$$
\begin{aligned}
f(y_+)=\prod_{z\in\mathscr V_+}
             (1-\operatorname{dist}(z,z_0)/\varepsilon)_+ .
\end{aligned}
\tag{34}
$$

这里 $z_0$ 是相应的恒等链或 $e_2$，所有距离均为普通矩阵或向量距离。由于两个闭半格的变量列表覆盖全部基本变量，充分小的固定 $\varepsilon>0$ 保证 $f(y_+(u))f(y_+(ru))\ne0$ 蕴含 $u\in\mathcal U$。该乘积在 $u_0$ 的某个开邻域上严格为正，且该处 $W>0$。系数 $f$ 无须规范不变；它属于完整的闭半格系数代数。定理针对这一完整偶代数，不断言在较小的规范不变偶代数上也有反射正性失败。

因此，精确标量

$$
\begin{aligned}
J_f:=\mathcal I((\Theta f)f)
 ={2^m\over Z}\int f(y_+(ru))f(y_+(u))W(u)\mathcal D(u)\,d\lambda(u)
 \qquad \operatorname{Re}J_f>0.
\end{aligned}
\tag{35}
$$

除 $\mathcal D$ 外的所有因子均非负；凡这些因子非零，式 (33) 就适用，而且被积函数在一个非空乘积开集上的实部严格为正。Haar 概率和球面均匀概率均有满支撑，故该集合具有正测度。因此，$Z>0$ 和式 (35) 的严格性都不依赖费米子归一化。

特别地，式 (35) 是完整积分，而不是条件值或固定背景值。将变量分为共享接缝数据 $b$、正侧内部变量 $z_+$ 和负侧内部变量 $z_-$，其测度恰为 $d\lambda_0(b)d\lambda_+(z_+)d\lambda_-(z_-)$。共享变量在式 (35) 的两个系数中都会出现，但其测度只出现一次。不存在被遗漏的跨界链测度，因为根本没有这样的基本链。全部接缝层及其他费米子坐标，已由式 (8) 那一次完整系数提取饱和或积分。

最后，对任意偶次惰性单态插入 $T$，精确的分块提取给出

$$
\begin{aligned}
\mathcal I_u(T)=2^m\mathcal D(u)\,
                                              \omega_\nu(T).
\end{aligned}
\tag{36}
$$

这里，单态与全部玻色变量无关，带荷部分的相位仍保留在 $\mathcal D(u)$ 中。惰性单态的行秩为 $2N=26244$，带荷行秩为 $30N=393660$，二者均为四的倍数。因此，将惰性单态列越过带荷行的符号为 $+1$。各个带荷块的行秩 $10N,20N$ 也都是偶数，所以将其列块越过前面的行块不会引入额外符号。密度均为偶次、块对角，各条线的普通张量积遵循指定顺序。若带荷真空不能被饱和，式 (36) 两边都为零；否则，其最高次系数分解，非零的惰性单态最高次系数在缩写 $\omega_\nu$ 内抵消。因此，式 (36) 不需要带荷逆算子，也不除以 $\mathcal D(u)$ 或 $J_f$。式 (22)–(25) 的惰性单态成对收缩保留了原来全部列在前、全部行在后的提取符号。

将式 (36) 应用于 $(\Theta_CF)F$，由式 (25)–(30)，其恒定的惰性单态值为 $d<0$，再与式 (34) 的系数一起积分，即得式 (11)，而式 (35) 给出式 (10)。由于反射积分非零，$f$ 与 $fF$ 在实际的几乎处处商中均不为零。它们的对角值是彼此符号相反的非零实数倍，因此，没有任何共同的非零标量能把二者同时送入 $[0,\infty)$。定理证毕。

:::

## 6. 边界、相关结果与重构范围 {#sec-ou-apph-native-skew-weyl-scope}

由文献 [1, §4] 的严格谱隙及闭交换子界，下降论证在整个 $\operatorname{supp}\mu$ 上成立，包括可达到的硬截断边界。权重为零的构型贡献为零；支撑等于 $\overline\Omega$，并不将其认同为所有同时满足弱截断不等式的构型。非零积分使用原正密度集合内的开子集，并保留 $p=252$ 的精确原权重。恒等链用于建立式 (31)，随后积分的是基本变量独立涨落的一个固定开邻域。这里不以平坦场为条件，也不替换权重。不取幂次、体积、格距、集中、热力学或连续极限。所有半径都可独立指定为任意正数：模型、路径和读出均使用完整单位方向，$\phi$ 的重标度反射恰好就是 $n$ 的反射。

《Fixed-chirality reflection for the five-step Weyl fields》[3, §§1–3] 也采用这一系数约定以及先证独立性、再定义反射的策略。其热五层分离、复数比值见证及隐藏变量补全不是本证明的依赖。这里由式 (18)–(19)、(21)–(30)、(33)–(35) 分别给出斜环面的分离、行列式符号及完整积分。行列式线的约定来自《Exponential locality of the Higgs measure current on the five-step Weyl determinant line》[2, §§1–4]；这些约定在本斜环面上的适用性由文献 [1, §3] 给出，而非来自矩形几何下的局部性结论。

Kikukawa 和 Usui 的《Reflection Positivity of Free Overlap Fermions》[5, §§II–IV] 讨论标准四轴自由重叠算子，Wilson 质量范围为 $0<m\le1$，采用链反射及其指定归一化，并未给出式 (21) 的正性。Lu 和 Shao 的《On reflection positivity of lattice chiral fermions》[6, §3.2, (3.11)–(3.22)] 区分完整投影代数与本文的受限读出；其中完整场的拓扑障碍既不证明式 (13)，也不证明式 (30)。《Reflection obstructions for five-step Weyl fields on closed half-lattices》[4, §§1, 5–6] 中的共享接缝幂零元及连续完整场障碍针对另一种代数：本文的可观测量中不含接缝层费米子。

对于构造相互作用手性格点测度的问题 [7, 开放问题 2]，本结果的含义是明确的。原生玻色主部几何和正的玻色反射律，并不能使所保留的有序五步 Weyl 源概率律在整个指定的几何常矩阵自旋交换类下满足混合反射正性。所声明的玻色族包含本文处理的成员。本结果不决定其他费米子模型或反射规定的成败。三代、作用量、真空及尺度的动力学选择，镜像解耦，正的相互作用手性连续测度，连续及 Lorentz 重构，引力和味问题仍然开放。这里未使用黎曼猜想。四问共同作用量目标仍是四问均有模型层面的构造，而没有任何一问达到第一性原理的完成 [7, §15.1]。

## 7. 参考文献 {#sec-ou-apph-native-skew-weyl-references}

1. *A finite gauge–Higgs law with native principal geometry and reflection positivity*，§§1–4 及 §6，尤其是式 (8)、(12)–(18)、(25)–(27)。[固定提交版本](https://github.com/the-omega-institute/trureturing-books/blob/bc4627e37a86e9c169b37a9bafe687c7298e458a/books/omega-unification/en/appendix-h-native-metric-positive-law.md)。
2. *Exponential locality of the Higgs measure current on the five-step Weyl determinant line*，§§1–4，尤其是式 (2)–(6)，用于指定的相位约定。[固定提交版本](https://github.com/the-omega-institute/trureturing-books/blob/6b51b9d9003aeb6e84fd4e8c44a5deb084c101f2/books/omega-unification/en/appendix-h-native-higgs-current-locality.md)。
3. *Fixed-chirality reflection for the five-step Weyl fields*，§§1–3，尤其是式 (2)、(10)–(13)。[固定提交版本](https://github.com/the-omega-institute/trureturing-books/blob/9b83a3fee8e5d62b9d9a91855e1a0ec4e14f091d/books/omega-unification/en/appendix-h-native-restricted-weyl-reflection.md)。
4. *Reflection obstructions for five-step Weyl fields on closed half-lattices*，§§1、5–6，尤其是式 (26)–(29)。[固定提交版本](https://github.com/the-omega-institute/trureturing-books/blob/c8de8e2ea08946d7f3faa74d549465254d3edd91/books/omega-unification/en/appendix-h-native-weyl-reflection-obstruction.md)。
5. Kikukawa 和 Usui，*Reflection Positivity of Free Overlap Fermions*，§§II–IV，arXiv:1005.3751。[原始文献](https://arxiv.org/src/1005.3751)。
6. Lu 和 Shao，*On reflection positivity of lattice chiral fermions*，§3.2，式 (3.11)–(3.22)，arXiv:2611.20084v1。[原文小节](https://arxiv.org/html/2611.20084v1#S3.SS2)。
7. *The Four-Question Balance Sheet, Five Structural Tensions, and the Open Roadmap*，§15.1 及开放问题 2。[固定提交版本](https://github.com/the-omega-institute/trureturing-books/blob/c8de8e2ea08946d7f3faa74d549465254d3edd91/books/omega-unification/en/ch15-unified-verdict-and-open-roadmap.md)。
