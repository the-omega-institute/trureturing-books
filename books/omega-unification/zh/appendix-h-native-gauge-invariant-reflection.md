# 规范不变的完全积分反射障碍 {#sec-ou-apph-native-gauge-invariant-reflection}

原版出处：[《规范不变的完全积分反射障碍》](https://github.com/the-omega-institute/trureturing-books/blob/872d77b0a2da926f072d4edb6b7019b2ad140ed2/books/omega-unification/zh/appendix-h-native-gauge-invariant-reflection.md)，定理及式 (15)、(40)–(41)；下文完整保留原版陈述、证明与参考文献。

对于文献 [1] 的原始有限规范–希格斯概率律，以及文献 [3] 在其 $M=9$ 斜环面上、具有法向反周期特征标和有序五步结构的外尔源泛函，反射正性是否在严格半区读出量的完整规范不变偶不动点代数上成立？答案是否定的。对任意预先指定的正半径集合，所规定的两个由常自旋矩阵给出的几何交换都保持实际不动点代数，但同一个费米次数为二的规范不变观测量，在这两个交换下的反射积分都具有严格负实部。积分使用原来的复线性对偶 Kato 相位和原来的玻色权重。所有基本玻色变量及所有费米变量，包括接缝上的费米变量，均参与积分。

关键一步是对文献 [3] 中惰性行列式前的标量作规范不变的局部化。基本希格斯失配量给出不变的半区系数；在希格斯对齐坐标下作精确的 Haar 测度分解后，每条色链仍参与积分。在极限的平行列构型上，规定的相位使真空系数非负，并在一个开集上严格为正。一致收敛随后为原泛函给出一个实际的正宽度系数，整个论证并不以极限泛函代替原泛函。

该结果是在指定作用量、代数和自旋类别下的有限模型障碍，不作连续极限、所有体积或所有反射的断言。四问状态仍为 $4/4$ MODEL、$0/4$ 第一性原理 [8]；黎曼猜想未被使用。本文给出书面证明，而非经过内核验证的形式化证明。

## 1. 原问题与原泛函 {#sec-ou-apph-native-gauge-invariant-functional}

记 $a=e_1,b=e_2,c=e_3,d=e_4$，$w=a+b,v=a-b,s=a+b+c+d$，并令

$$
\Gamma=\mathbb Z(9w)+\mathbb Z(9v)+\mathbb Z(9c)+\mathbb Z(9d),\qquad
X=\mathbb Z^4/\Gamma,\qquad N=|X|=13122.
\tag{1}
$$

在这四个生成元上，实覆叠特征标为 $(+1,-1,+1,+1)$。覆盖空间上的费米截面满足 $z(x+\gamma)=\chi(\gamma)z(x)$。对合 $r$ 交换第 1、2 个坐标。令 $t=x_1-x_2\pmod {18}$。正、负严格半区的费米读出量分别使用 $1\le t\le8$ 和 $10\le t\le17$。正半区的玻色系数可以使用 $0\le t\le9$ 内的所有格点方向，以及两端点均在其中的所有基本链；负闭半区为 $9\le t\le18$。两条接缝 $t=0,9$ 上的玻色变量都是双方共享的同一组变量。

令 $G_6=S(U(3)\times U(2))$，$D=\mathbb C^3\oplus\mathbb C^2$，$\mathcal R=D^*\oplus\Lambda^2D$，$R_{16}=\mathcal R\oplus\mathbf1$。为每条正向坐标边赋予一个独立变量 $U_e=(A_e,B_e)\in G_6$，其中 $e=(x,x+e_i)$；反向边取其逆。每个格点有一个 $n_x\in S^3\subset\mathbb C^2$。参考概率测度 $\lambda$ 是归一化 Haar 概率测度与完整球面均匀概率测度的乘积。原始列为 $\phi_x=r_xn_x$，其中每个 $r_x>0$ 均独立预先指定。其反射为 $\phi_x\mapsto(r_x/r_{rx})\phi_{rx}$。

为明确起见，下面写出所用的完整玻色权重。以 $y_+=\max(y,0)$ 记正部，令

$$
\begin{gathered}
c_*=10^{-3},\quad J=\lceil32\pi/c_*\rceil,\quad
a_*={c_*\over48J},\quad d_*={c_*\over32},\quad p=L=252,\\
u(z)=z-\log(1+z),\quad C_u=u(L),\quad
w_q(z)=(1-u(z)/C_u)_+^q,\\
\epsilon(L';x)=\|\mathcal R(U(L';x))-I\|_{\rm HS},\qquad
D(P;x)=\|n_x-B(P;x)n_{x+q_P}\|,\\
Q_a(L';x)=-\log w_1(L\epsilon(L';x)/a_*),\qquad
Q_d(P;x)=-\log w_1(LD(P;x)/d_*).
\end{gathered}
\tag{2}
$$

路径输运从终点指向基点，$q_P$ 表示路径 $P$ 的位移。拼接时平移后续路径；取逆时同时颠倒顺序和方向。Hilbert–Schmidt 范数不作归一化。以词 $\mathcal C(P,Q)=PQP^{-1}Q^{-1}$ 表示交换子，严格使用以下路径词：

$$
\begin{aligned}
L_{ij}&=(i,j,-i,-j),\quad i<j,\\
P_o&=(1,2,1,3,4,2),\quad rP_o=(2,1,2,3,4,1),\quad L_o=P_o(rP_o)^{-1},\\
C_w^+&=\mathcal C((1,2),(3,4)),\\
C_3^+&=\mathcal C((3),(1,2,4)),\quad
C_4^+=\mathcal C((4),(1,2,3)),\quad C_j^-=rC_j^+,\\
H^+&=(1,2,3,4),\qquad H^-=(2,1,3,4).
\end{aligned}
\tag{3}
$$

原来的代价函数与概率测度为

$$
\begin{aligned}
S_G=p\sum_x\{&\sum_{i<j}Q_a(L_{ij};x)+\tfrac12Q_a(L_o;x)
+\tfrac14[Q_a(C_w^+;x)+Q_a(C_w^-;x)]\\
&+\tfrac12\sum_{j=3,4}[Q_a(C_j^+;x)+Q_a(C_j^-;x)]\},\\
S_H=p\sum_x\{&\sum_{i=1}^4Q_d((i);x)+\tfrac12[Q_d(H^+;x)+Q_d(H^-;x)]\},\\
W&=e^{-S_G-S_H},\qquad Z=\int W\,d\lambda,\qquad d\mu=Z^{-1}W\,d\lambda.
\end{aligned}
\tag{4}
$$

在硬截断的零点处，$W$ 按实际因子以指数 $252,126,63$ 相乘来解释。式 (4) 的所有项都保留，包括较长的闭路词和希格斯路径词。

使用通常的 Pauli 矩阵 $\sigma_1,\sigma_2,\sigma_3$，按 $x,y,z$ 顺序排列，并令

$$
\begin{aligned}
(\gamma_1,\gamma_2,\gamma_3,\gamma_4)
&=(\sigma_1\otimes I,\sigma_2\otimes I,
\sigma_3\otimes\sigma_1,\sigma_3\otimes\sigma_2),\qquad
\chi_s=\gamma_1\gamma_2\gamma_3\gamma_4,\\
v_i&=\gamma_i-{1-1/\sqrt5\over4}\sum_{j=1}^4\gamma_j\quad(i\le4),\qquad
v_5=-\sum_{i=1}^4v_i,\\
T_i z(x)&=R(U_{x,i})z(x+e_i),\qquad T_5=(T_1T_2T_3T_4)^\dagger,\\
H_R&={61\over40}\chi_s+
\sum_{i=1}^5\left\{{\chi_s(v_i-I)\over2}T_i+\mathrm{h.c.}\right\},\\
P_R&={1+\operatorname{sign}H_R\over2},\qquad
Q_R={1+\chi_s\over2},\qquad S_R=1-Q_R.
\end{aligned}
\tag{5}
$$

质量为 $139/40$。不存在独立的第五条边。每个移位都带有原覆叠特征标，包括有序第五步乘积所诱导的符号。直和包含自由惰性分块；以下将这些直和记为 $P,Q,S$。

下面规定相位约定。在弱列公式中，$e_2=(0,1)^t$ 是弱空间的基向量。定义

$$
\begin{aligned}
S(z)&=\begin{pmatrix}\bar z_2&z_1\\-\bar z_1&z_2\end{pmatrix},\qquad
a'_x=(I_3,S(n_x)^{-1}),\\
B'_{xy}&=S(n_x)^\dagger B_{xy}S(n_y),\qquad z_{xy}=B'_{xy}e_2,\\
U'_\tau(xy)&=(A_{xy},\exp(\tau\log S(z_{xy}))\operatorname{diag}(\det B'_{xy},1)),
\qquad0\le\tau\le1,\\
\dot K_\tau&=[\dot P_\tau,P_\tau]K_\tau,\quad K_0=I,\qquad
p_1=(\bigwedge K_1)p_0,\\
\sigma&=(a')^{-1}\cdot(q_0\otimes p_1^\vee),\qquad p_1^\vee(p_1)=1.
\end{aligned}
\tag{6}
$$

式 (6) 中，$P_\tau$ 是 $U'_\tau$ 上两个带电正谱投影的直和；附加的惰性投影及其输运均为常量。对数取主值，对偶取复线性对偶。在平行端点，剩余群为

$$
H_2=\{(A,\operatorname{diag}((\det A)^{-1},1)):A\in U(3)\}.
\tag{7}
$$

记 $F_0=\mathbb C^3\oplus(\det\mathbb C^3)^{-1}$。其物质反酉映射通过 Hermitian 对偶交换 $F_0^*$ 与 $F_0\wedge e_2$，对对偶单态作共轭，并在 $\Lambda^2F_0$ 上由 $u\wedge j_2z=\langle z,u\rangle\Omega_0$ 定义。内积对第二个变量线性，$\Omega_0$ 是按既定顺序的单位体积元。与 $j_s=\gamma_2\gamma_4\mathrm{conj}$ 作张量积，得到 $\mathcal J^2=-I$。端点体积元 $p_0,q_0$ 是成对正交归一基 $u_1,\mathcal Ju_1,\ldots$ 的楔积。带电分块按 $D^*,\Lambda^2D$ 排列，行列式线之间使用普通张量积，约定 $\det0=\mathbb C$，最后附加固定的自由惰性成对体积元。式 (6) 保留的联络为

$$
ij(A)=-\operatorname{Tr}(P_1E(A))
-\int_0^1\operatorname{Tr}(P_\tau[\dot P_\tau,A P_\tau])\,d\tau,
\quad E=\mathcal F^\dagger d\mathcal F,\quad\mathcal F=\rho((a')^{-1}).
\tag{8}
$$

在正交归一标架 $p_F,q_F$ 中（分别对应 $P,Q$），使用相互独立的奇列 $c$ 和奇行 $\bar c$，令

$$
\psi=p_Fc,\quad\bar\psi=\bar c q_F^\dagger,\quad
q=S\psi,\quad\bar q=\bar\psi Q,\quad D_F=2q_F^\dagger p_F.
\tag{9}
$$

令 $n_P=\operatorname{rank}P$，$m=\operatorname{rank}Q=32N=419904$，$e_F=(\bigwedge q_F)\otimes(\bigwedge p_F)^\vee$。带源泛函严格定义为

$$
\mathcal I_u(T)={e_F\over\sigma(u)}
[c_1\cdots c_{n_P}\bar c_1\cdots\bar c_m]
e^{-\bar cD_Fc}\,T(u,Sp_Fc,\bar c q_F^\dagger),\qquad
\mathcal I(T)=\int\mathcal I_u(T)\,d\mu(u).
\tag{10}
$$

对于按递增顺序置于左侧的源 $s_I$，并记 $\zeta=(c,\bar c)$，在线因子之前的系数约定为

$$
(-1)^{|I|(|I|-1)/2}\operatorname{sgn}(I^c,I)
[\zeta_{I^c}^{\uparrow}]e^{-\bar cD_Fc}
\tag{11}
$$

下文不改变源的符号，也不改变外乘法。

令 $\mathcal A_\pm$ 为严格半区读出量 (9) 在单个纤维外代数中的实际像，允许所有有界 Borel 闭半区玻色系数。等式指代入后关于 $\mu$ 的几乎处处相等。特别地，必须先使用完整投影，再读出格点；行不是列的共轭。周期格点群 $\mathcal G=G_6^X$ 同时作用为

$$
U_{xy}\mapsto g_xU_{xy}g_y^{-1},\qquad n_x\mapsto B(g_x)n_x,
\qquad q(x)\mapsto R_{16}(g_x)q(x),\quad
\bar q(x)\mapsto\bar q(x)R_{16}(g_x)^\dagger.
\tag{12}
$$

将偶部分的不动点代数记为 $\mathcal B_\pm=(\mathcal A_\pm^{\rm even})^{\mathcal G}$。该定义包括由玻色系数补偿的带电复合量，并非仅由各自不变的生成元所生成的子代数。

所检验的自旋类别及覆盖空间上的交换为

$$
C^\dagger=C,\quad C^2=I,\quad C\chi_sC=-\chi_s,\quad
Cv_iC=-v_{r(i)},\quad r(5)=5,
\tag{13}
$$

$$
\Theta_Cf=\overline{f\circ r},\qquad
\Theta_Cq(x)=(\bar q(rx)C)^t,\qquad
\Theta_C\bar q(x)=(Cq(rx))^t,
\tag{14}
$$

按共轭线性、颠倒乘积顺序的规则延拓。代表元中的覆叠符号均由该覆盖空间公式诱导。

::: {.theorem #thm-ou-apph-native-gauge-invariant-reflection status="written-proof" proof="pf-ou-apph-native-gauge-invariant-reflection" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem, equations (15), (40)-(41)" request="https://github.com/the-omega-institute/trureturing-requests/issues/4550"}

**定理。** 严格采用 (1)–(14) 时，对每个预先指定的正半径集合 $r_x>0$，每个满足 (13) 的交换都给出保持奇偶性的对合反同构 $\mathcal B_+\to\mathcal B_-$。存在连续、实值、非负、规范不变的正侧闭半区系数 $f$，以及费米次数为二的非零惰性多项式 $F\in\mathcal B_+$，使得对 (13) 中的两个交换都有

$$
\mathcal I((\Theta_C(fF))fF)=dJ_f,\qquad
\mathcal I((\Theta_Cf)f)=J_f,\qquad
d<0,\quad\operatorname{Re}J_f>0.
\tag{15}
$$

精确数值 $d,J_f$，包括定义 $J_f$ 的完整相位加权积分，将在 (21)、(36) 中给出。因此，反射正性在整个 $\mathcal B_+$ 上不成立。不存在一个共同的非零标量重缩放，使其所有偶反射对角值都成为非负实数。

:::

::: {.proof #pf-ou-apph-native-gauge-invariant-reflection}

## 2. 证明：已有结果及其假设匹配 {#sec-ou-apph-native-gauge-invariant-prior-results}

由文献 [1, §§3–4, 6]，有 $0<Z<1$，$W$ 连续，其严格正值集为 $\Omega$，且 $\operatorname{supp}\mu=K=\overline\Omega$。原核具有谱隙 $>c_*/2$，该界在整个 $K$ 上成立；对齐路径的谱隙 $>c_*/4$，输运列始终远离对跖点。概率律、支集和测度均规范不变且反射不变。其玻色反射正性包含每个有界 Borel 闭半区系数以及两条共享接缝。这里 $M=9\ge9$，四个符号均为实数，词和幂次恰为 (2)–(4)，所有半径均非零。这些条件正好匹配所引用结果的假设。这里并未假设玻色正性能推出 (10) 的正性。

文献 [2, §§1–4，尤其是 (2)–(6)] 给出相位、其精确规范等变性及复线性对偶约定。对于当前斜环面，文献 [1, §3.2, (12)–(17)] 在所需谱隙和实覆叠约定下给出了相应的有限维端点论证与等变性论证。这里使用的是这种适用性，而非矩形格点的局域性定理。特别地，在该定义域上有 $\sigma(gu)=g\sigma(u)$，包括存在稳定子的情形。

文献 [3，“Support, spectral gaps, and the spin class” 及 “Independence of the joint strict-half readouts”，(12)–(19)] 证明 (13) 的类别恰为

$$
C=\pm C_0,\qquad C_0=(\gamma_1-\gamma_2)/\sqrt2,
\tag{16}
$$

并证明 (14) 能下降到这些实际半区代数。特别地，十六个严格层上的所有约化行与列，在 $K$ 的每个纤维中合在一起仍线性无关。因此，在上述几乎处处约定下，代入后的每个多项式关系都归结为标量系数关系。这里保留该结果及其对有序第五步的使用，不断言该核的反射协变性。文献 [3, (8)–(9)] 的源公式和提取公式正是这里的 (10)–(11)。

第 4 节回顾的惰性恒等式也取自文献 [3，“The exact free sterile determinant”，(20)–(30)，以及 “A nonzero scalar with the prescribed phase and full integration”，(31)–(32)、(36)]。这些恒等式严格采用 (1) 的特征标、$N=13122$、质量 $139/40$、完整一代、成对惰性体积元和上述提取顺序。不复用该文献中随规范变换而改变的局部化系数 (34)。本证明的第 5–7 节将给出规范不变的局部化及其实部严格为正的积分标量。

## 3. 实际不动点代数上的规范作用与反射 {#sec-ou-apph-native-gauge-invariant-fixed-point}

首先，规范作用 (12) 在代入后良定义。端点因子消去，给出

$$
T_i(gU)=\rho(g)T_i(U)\rho(g)^\dagger,
\qquad T_5(gU)=\rho(g)T_5(U)\rho(g)^\dagger.
\tag{17}
$$

第二个恒等式来自同一个有序乘积中的端点消去，再取伴随。泛函演算给出 $P$ 的相同协变性。逐格点物质作用与 $Q,S$ 对易。因此，(12) 恰将允许的代入列空间和行空间映到 $gu$ 处的对应空间；这里使用的是独立的行与列。$\mu$ 的规范不变性保持标量零测集。由此定义的是 $\mathcal A_\pm$ 上的规范作用，而不只是自由标签上的作用。

用 $rg$ 表示周期格点变换 $(rg)_x=g_{rx}$，用 $\alpha_g$ 表示 (12) 对表达式的作用，其中 $\alpha_g f(u)=f(gu)$。对生成元和标量系数，有

$$
\Theta_C\alpha_g=\alpha_{rg}\Theta_C.
\tag{18}
$$

对一个列，反线性作用将 $R_{16}(g_x)$ 的各元素取共轭。反射后的行按伴随矩阵变换，且

$$
(\bar q(rx)R_{16}(g_x)^\dagger C)^t
=\overline{R_{16}(g_x)}(\bar q(rx)C)^t.
\tag{19}
$$

物质矩阵与自旋矩阵对易。行的恒等式是反向的交换，同样将矩阵元素逐项取共轭。对标量，有 $r((rg)u)=g(ru)$，由此得到 (18)。颠倒乘积顺序的规则将这些恒等式延拓到每个表达式。

这些都是覆盖空间上的恒等式。$g$ 的周期性与 $\chi(r\gamma)=\chi(\gamma)=\overline{\chi(\gamma)}$ 保证它们与每次代表元变换相容。特别地，法向反周期的负号不会被另行赋予一个规范变换。源的规则 $\Theta s=-M^{-t}s'$ 适用于读出交换 $\Theta\theta=M\theta'$，正是文献 [3] 原有的对偶规则：将反序后的源移回左侧，即得到 (11)。

文献 [3] 的下降结果与 (17) 表明，(18) 两侧都保持实际零理想，因此 (18) 是商代数中的恒等式。对于被每个 $\alpha_g$ 固定的类，将 (18) 应用于 $rg$，可知其反射类也被每个 $\alpha_g$ 固定。这里的几乎处处等式，是对每个 $g$ 分别成立的类等式；不需要假设存在一个适用于不可数个变换的共同例外零测集。奇偶性及对合恒等式来自文献 [3] 的下降结果。这就证明了所断言的完整不动点代数之间的映射，包括由带电系数作补偿的表达式。

## 4. 保留的惰性观测量与标量系数 {#sec-ou-apph-native-gauge-invariant-sterile}

选取一个正交归一的双列标架 $E_-$，作为自旋空间上 $S$ 的标架，并令 $E_+=C_0E_-$。采用代表元 $x=(t+j,j,k,l)$，$0\le t<18$，$0\le j,k,l<9$，定义

$$
\begin{aligned}
r_a(t)&=729^{-1/2}\sum_{j,k,l}
(E_-^\dagger q_\nu(t+j,j,k,l))_a,\\
\bar r_a(t)&=729^{-1/2}\sum_{j,k,l}
(\bar q_\nu(t+j,j,k,l)E_+)_a,\qquad
F=r_1(1)r_1(3).
\end{aligned}
\tag{20}
$$

这里 $a=1,2$ 是约化自旋指标，$\nu$ 表示惰性直和分量。惰性表示是平凡表示，故 $F$ 在整个周期格点群下不变，且次数为偶数。由文献 [3]，其两个因子是独立的实际严格半区读出量，而不只是形式符号。覆盖空间上的反射给出 $\Theta_{C_0}r_a(t)=-\bar r_a(18-t)$；换成 $-C_0$ 时符号反转。因此，这两个交换给出相同的反射四次表达式。

下面给出文献 [3] 的精确标量，保留全部十八个频率：

$$
\begin{gathered}
\mathcal T=\{(2j+1)\pi/18:0\le j<18\},\qquad
b_\tau=-59/40-2\cos\tau,\qquad
h_\tau=\sqrt{b_\tau^2+2\sin^2\tau},\\
g_n={1\over18}\sum_{\tau\in\mathcal T}
{\sin(n\tau)\sin\tau\over h_\tau+b_\tau},\qquad
d={g_2g_6-g_4^2\over2}<0.
\end{gathered}
\tag{21}
$$

严格不等式取自文献 [3, (26)–(30)]：其在区间

$$
A=(118-\sqrt{562})/80>1,\qquad B=(118+\sqrt{562})/80>A
$$

上的积分表示给出 $h_1>0$、$h_3>h_5>0$，其中系数为 $h_n=18^{-1}\sum_{\tau\in\mathcal T}h_\tau\cos(n\tau)$，并有 $g_2g_6-g_4^2=g_2(h_5-h_3)-h_3^2<0$。该证明包含反周期混叠符号以及在 $[A,B]$ 上的一致收敛。因此，这里没有将有限频率和替换成周期频率和。

在具有谱隙的相位定义域上，定义不依赖标架的标量

$$
\mathcal D(u)=
\begin{cases}
(e_F/\sigma(u))\det(q_F^\dagger p_F),&n_P=m,\\
0,&n_P\ne m.
\end{cases}
\tag{22}
$$

它在该定义域上连续：秩局部恒定，标架与相位局部光滑，而标架变换在行列式与线因子之间相互抵消。其模不超过一，因为 $q_F^\dagger p_F$ 是收缩算子，且 $e_F/\sigma$ 的模为一。由 $\sigma$ 的精确等变性，选取标架 $\rho(g)p_F,\rho(g)q_F$ 即得 $\mathcal D(gu)=\mathcal D(u)$。这里保留了其复相位。

文献 [3] 的提取恒等式不需要带电逆矩阵，直接给出

$$
\mathcal I_u(1)=2^m\mathcal D(u),\qquad
\mathcal I_u((\Theta_CF)F)=2^m\mathcal D(u)d.
\tag{23}
$$

所有列在前、所有行在后的真空提取符号为 $+1$，因为 $m$ 是四的倍数。惰性行秩 $2N=26244$、带电行秩 $30N=393660$ 以及两个带电分块各自的行秩 $10N,20N$，给出文献 [3, (36)] 中为正的分块交叉符号。当秩不等时，带电真空无法饱和，第二个恒等式两侧均为零。该已有恒等式中，唯一用非零费米标量作除法的缩写，是用惰性提取除以其固定且明确非零的自由最高次系数 $2^{26244}$。等价地，将恒等式乘回该常数，便是乘积提取恒等式。这里没有除以带电真空或耦合真空。

在单位链和 $n_x=e_2$ 处，文献 [3, (31)] 证明 $\mathcal D(u_0)>0$。它在当前特征标下的每个自由频率上验证 $Q|_P$ 的双射性，而非只验证空间零动量。

## 5. 对齐列坐标下的精确 Haar 测度分解 {#sec-ou-apph-native-gauge-invariant-haar}

令 $E$ 为所有正向坐标边的列表。对 $A\in U(3)$，记

$$
D_A=\operatorname{diag}((\det A)^{-1},1).
$$

有如下双射光滑参数化：

$$
(A,z)\longmapsto(A,S(z)D_A),\qquad U(3)\times S^3\longrightarrow G_6.
\tag{24}
$$

事实上，对 $(A,B)\in G_6$，有 $V=BD_A^{-1}\in SU(2)$；它的第二列 $z=Ve_2=Be_2$ 唯一确定 $V=S(z)$。令 $d\eta$ 为 $U(3)$ 上的 Haar 概率测度，$d\nu_3$ 为 $S^3$ 上完整的球面均匀概率测度。乘积测度 $d\eta(A)d\nu_3(z)$ 在 (24) 下的推前就是 $G_6$ 上的 Haar 概率测度。为在不假设 Jacobian 的情况下验证这一点，将 $d\nu_3$ 与 $SU(2)$ 上的 Haar 测度通过 $z\mapsto S(z)$ 相识别。左乘 $(A_0,B_0)$ 将变量变为

$$
A\mapsto A_0A,\qquad
V\mapsto B_0VD_{A_0}^{-1}
=(B_0D_{A_0}^{-1})(D_{A_0}VD_{A_0}^{-1}).
\tag{25}
$$

第一个因子属于 $SU(2)$；酉矩阵 $D_{A_0}$ 的共轭作用保持该群的 Haar 概率测度。这里与球面均匀概率测度的识别，来自 $SU(2)$ 在单位列上的标准作用是单传递的，并保持实球面度量。因此，该乘积测度左不变且已归一化，结论得证。

对每个固定的方向元组 $n$，将原弱链变量改写为 $B'_e=S(n_x)^\dagger B_eS(n_y)$。这是在 $G_6$ 中作左右乘法，所用矩阵的色分块为 $I_3$，弱分块行列式为一。它保持每条原链的 Haar 概率测度，并使 $A_e$ 不变。再在每条边上独立使用 (24)，参考测度精确变为

$$
d\lambda=
\prod_xd\nu_3(n_x)\prod_{e\in E}d\eta(A_e)d\nu_3(z_e),
\qquad B'_e=S(z_e)D_{A_e}.
\tag{26}
$$

这是对基本 Haar 变量的换元，而非断言各路径的输运量彼此独立。每个基本失配量都有特别简单的表达式

$$
D_e:=\|n_x-B_en_y\|=\|e_2-z_e\|.
\tag{27}
$$

为在 $W$ 的零点处仍能一致处理，选取一个包含 $K$ 的开相位定义域，要求其上有谱隙；第 2 节的严格余量保证这样的定义域存在。在该域上令 $H(u)=W(u)\mathcal D(u)$，域外置 $H=0$。这样就在整个紧玻色空间上定义了连续函数。事实上，$\mathcal D$ 在该域上连续有界，且 $W=0$ 在 $K$ 外成立；由于 $K$ 是该开域的紧子集，此延拓不会引入不连续。两个因子均规范不变，故该函数也规范不变；在原权重为零的所有构型上，它都为零。

施加 (6) 中的周期规范变换 $a'(n)$。变换后的所有方向均为 $e_2$，链则如 (26) 所示。因此，在这些坐标下，$H$ 与 $n$ 无关。在 $U(3)^E\times(S^3)^E$ 上定义其连续代表

$$
\Xi(A,z)=H\bigl(n_x=e_2,\ U_e=(A_e,S(z_e)D_{A_e})\bigr).
\tag{28}
$$

在权重为正处，这恰是使用原式 (6) 得到的 $W\mathcal D$，既不是其实部，也不是其模。在其他位置，其零延拓值就是积分所需的值。

## 6. 严格为正的完全积分极限标量 {#sec-ou-apph-native-gauge-invariant-limiting-scalar}

记 $z^0=(e_2)_{e\in E}$。在这些列处，所有对齐链均为 $(A_e,D_{A_e})\in H_2$。对 $U(3)$ 链 $A_e$ 不施加任何限制，特别是允许其具有曲率。若 $W(A,z^0)>0$，则相位有定义，且对齐路径 (6) 为常路径：$S(z_e)=I$，$a'=I$，$K_1=I$。其成对体积元正是 $p_0,q_0$。

对每个这样的剩余链构型，有

$$
\mathcal D(A,z^0)\ge0.
\tag{29}
$$

下面给出包含零值情形的符号论证。如文献 [1, §3.2] 所述，端点反酉映射 $\mathcal J$ 与每条剩余链、每个实覆叠符号、原有序第五步乘积以及自旋系数对易。因此，它保持 $P,Q$，投影 $M=Q|_{\operatorname{im}P}$ 交织这两个空间上的反酉映射。若秩不等，(22) 为零；若秩相等，在两像空间中选取成对正交归一标架，并使用规定的成对惰性标架。由于路径恒定，在这些标架中有 $e_F=\sigma$。

若 $M$ 奇异，其行列式为零。若可逆，作极分解 $M=V(M^\dagger M)^{1/2}$。正因子与源空间的反酉映射对易，$V$ 则是酉交织映射。在成对标架中，$V$ 与同一个平方为 $-I$ 的标准反酉映射对易。其非实特征值成共轭对出现，每个实特征子空间都被该反酉映射保持，且复维数为偶数，因为平方为 $-I$ 的反酉映射具有成对正交归一基。因此，$\det V=1$。正因子的行列式严格为正。故 (22) 中的行列式在 $M$ 可逆时为正，且恰在奇异时为零，(29) 得证。这里使用的是规定的成对体积元，没有重新选择相位。

于是 $\Xi(A,z^0)\ge0$ 对所有 $A$ 成立：权重为零的构型即使位于有谱隙定义域外，也贡献零。当每条边均有 $A_e=I_3$ 时，由第 4 节有 $W=1$ 和 $\mathcal D(u_0)>0$。连续性给出一个乘积开邻域，在其中 $\Xi(A,z^0)>0$。乘积 Haar 概率测度赋予该集合正测度。因此，精确积分

$$
\mathscr L=\int_{U(3)^E}\Xi(A,z^0)\prod_{e\in E}d\eta(A_e)
\tag{30}
$$

是严格正实数。这证明了它的符号，而没有对某个真空的符号作假设。所有剩余链都按原权重参与积分，包括每一个原闭路因子。

## 7. 实际的不变半区系数及其完整积分值 {#sec-ou-apph-native-gauge-invariant-coefficient}

令 $E_+,E_-$ 为两个闭半区的基本边列表。每条边都属于它们的并集，因为一步基本移位使 $t$ 改变 $0,1$ 或 $-1$。交集 $E_0$ 恰由两条接缝上第 3、4 个坐标方向的边组成。因此

$$
|E|=52488,\quad |E_0|=2916,\quad |E\setminus E_0|=49572,
\qquad rE_+=E_-.
\tag{31}
$$

对于 $0<\varepsilon<\min(d_*,1)$，令

$$
k_\varepsilon(t)=(1-t/\varepsilon)_+,\qquad
f_\varepsilon(y_+)=\prod_{e\in E_+}k_\varepsilon(D_e).
\tag{32}
$$

每个 $D_e$ 在整个格点群下逐点不变，且只使用一条链及其两个端点方向。因此，$f_\varepsilon$ 是允许的连续不变正半区系数。由于它为实值且 $rE_+=E_-$，有

$$
(\Theta f_\varepsilon)f_\varepsilon
=\prod_{e\notin E_0}k_\varepsilon(D_e)
\prod_{e\in E_0}k_\varepsilon(D_e)^2.
\tag{33}
$$

特别地，共享接缝链虽然对应的标量因子被平方，但作为积分变量仍只积分一次。

下面的归一化只涉及已知的球面均匀概率测度：

$$
\begin{aligned}
\beta_j(\varepsilon)
&=\int_{S^3}k_\varepsilon(\|e_2-z\|)^j\,d\nu_3(z)\\
&={2\over\pi}\int_0^\varepsilon
(1-t/\varepsilon)^j t^2\sqrt{1-t^2/4}\,dt>0\qquad(j=1,2),\\
B_\varepsilon&=\beta_1(\varepsilon)^{49572}\beta_2(\varepsilon)^{2916},\qquad
\kappa_{j,\varepsilon}(z)={k_\varepsilon(\|e_2-z\|)^j\over\beta_j(\varepsilon)}.
\end{aligned}
\tag{34}
$$

径向公式来自 $S^3$ 的极角密度 $(2/\pi)\sin^2\theta\,d\theta$ 及换元 $t=2\sin(\theta/2)$。它还直接证明了这些有限归一化因子的严格正性。令 $j_e=2$ 于 $E_0$ 上，在其他边上令 $j_e=1$，并定义

$$
V_\varepsilon=\int_{U(3)^E}\int_{(S^3)^E}
\Xi(A,z)\prod_{e\in E}\kappa_{j_e,\varepsilon}(z_e)
\prod_{e\in E}d\nu_3(z_e)\prod_{e\in E}d\eta(A_e).
\tag{35}
$$

由 (23)、(26)–(28) 和 (33)，得到原泛函的精确完整积分值

$$
\boxed{
J_\varepsilon:=\mathcal I((\Theta f_\varepsilon)f_\varepsilon)
={2^m\over Z}\,B_\varepsilon V_\varepsilon,
\qquad
\mathcal I((\Theta_C(f_\varepsilon F))f_\varepsilon F)
=d\,{2^m\over Z}\,B_\varepsilon V_\varepsilon.}
\tag{36}
$$

$V_\varepsilon$ 中没有消去任何相位：在每个有贡献的构型上，$\Xi=W\mathcal D$ 都使用 (6)、(10)、(22)。对 (26) 中 $n$ 的积分因精确规范不变性而等于一，并非在原积分中固定了它的值。(35) 中的剩余链积分和所有对齐列积分，正是原参考概率测度的分解。

还需证明，在某个有限的 $\varepsilon$ 处，这个完整数值具有所需符号。$\Xi$ 在 (28) 的紧空间上一致连续，故

$$
\omega(\varepsilon)=
\sup_{\substack{A\in U(3)^E\\\|z_e-e_2\|\le\varepsilon\ \forall e}}
|\Xi(A,z)-\Xi(A,z^0)|\longrightarrow0
\quad(\varepsilon\downarrow0).
\tag{37}
$$

(35) 中的乘积核是概率密度，其支集上每列与基准列的弦距离均不超过 $\varepsilon$。因此，对 (37) 中的逐点差作积分，得到

$$
|V_\varepsilon-\mathscr L|\le\omega(\varepsilon).
\tag{38}
$$

这是对完整复数的一致误差估计，而不只是对其实部的估计。特别地，这一极限交换无需带电行列式或耦合真空的正下界。

为完全指定这一存在性选择，令 $n_*$ 为满足下式的最小正整数：

$$
1/n_*<\min(d_*,1),\qquad
\omega(1/n_*)<\mathscr L/2,
\tag{39}
$$

并置 $\varepsilon_*=1/n_*$、$f=f_{\varepsilon_*}$、$J_f=J_{\varepsilon_*}$。由 (30)、(37)，这样的整数确实存在，故 (39) 没有附加未经证明的条件。由 (34)、(36)、(38)，有

$$
\operatorname{Re}J_f\ge
{2^m\over Z}B_{\varepsilon_*}
(\mathscr L-\omega(\varepsilon_*))
>{2^{m-1}\over Z}B_{\varepsilon_*}\mathscr L>0.
\tag{40}
$$

结合 $d<0$，即以同一组 $f,F$ 对两个 $C=\pm C_0$ 都证明了 (15)。特别地，完全积分后的费米数值满足精确严格界

$$
\operatorname{Re}\mathcal I((\Theta_C(fF))fF)
=d\,{2^m\over Z}B_{\varepsilon_*}\operatorname{Re}V_{\varepsilon_*}
<d\,{2^{m-1}\over Z}B_{\varepsilon_*}\mathscr L<0.
\tag{41}
$$

该系数具有正宽度。在单位链和常方向的一个充分小的原乘积开邻域内，每个 $D_e<\varepsilon_*$，且 $W>0$、$f>0$。第 2 节的严格半区独立性使得每个纤维中都有 $F\ne0$，故 $fF$ 是非零的实际几乎处处类。也可以由 (36)、(40) 中其积分非零直接得出这一点。由 (12)、(20)、(32)，它属于完整不动点代数。该代数中的一个元素足以否定要求对每个元素都成立的正性；这里没有断言惰性生成元穷尽整个代数。

最后，$J_f\ne0$ 与 $dJ_f$ 是符号相反的非零实倍数。若一个非零标量能使二者均为非负实数，则它与 $J_f$ 的乘积必严格为正，与 $dJ_f$ 的乘积必严格为负，矛盾。这证明了关于重缩放的断言。

## 8. 边界情形与积分的精确范围 {#sec-ou-apph-native-gauge-invariant-scope}

(4) 的硬截断零点均贡献零，包括位于 $K$ 上的零点。严格谱隙余量保证 (22) 及反射下降在每个可达到的支集边界上都适用。不需要断言所有同时满足弱截断条件的构型都属于 $K$。第 5 节的 $H$ 是加权零延拓，因此在不需要相位或投影的构型上，既不引入相位选择，也不引入投影。

在平行端点，(29) 将秩不等及动能映射奇异的情形都作为零处理。严格正性仅用于已经证明存在的 $u_0$ 的开邻域；其他位置的零点不削弱 (30)。对每个有限的 $\varepsilon_*>0$，(34) 中的两个数均严格为正。它们在 $\varepsilon\downarrow0$ 时趋于零，并不造成除以零标量：(35) 只使用有限宽度下的参考归一化因子，而 (40) 也在有限宽度处应用。该极限确立的是原问题中一个测试系数的存在性，而不是把原概率律条件化到一个零测集上。

所有求和及 Grassmann 展开均为有限的。紧支集上的局部有界标架、一致谱隙以及 $\|D_F\|\le2$，给出文献 [3] 所述的逐系数可积性。零延拓后的玻色被积函数有界，空间是紧概率空间的有限乘积。因此，(26)、(35) 中的 Fubini 换序以及先提取再积分都是合法的。唯一新增的极限是 (37)–(38)，其依据是一致连续性。全部原相位、闭路权重和基本测度均保留在 $\Xi$ 中。

更明确地说，原玻色变量仍可分为共享接缝变量、正半区内部变量和负半区内部变量，其乘积测度为 $d\lambda_0(b)d\lambda_+(z_+)d\lambda_-(z_-)$。在 (33) 中，共享边作为系数出现两次，作为积分变量只出现一次。不存在连接两个严格半区的基本边，因此没有遗漏跨区链的测度。所有费米坐标，包括未观测的接缝坐标以及其他隐藏坐标，都由一次提取 (10) 积分；(23) 是该提取的精确分块恒等式。本证明从未以半区压缩投影、有序历史乘积或无源带电逆矩阵替代这一提取。

第 6 节的剩余联络不要求平坦。更关键的是，最终见证具有正宽度，并对带独立基本涨落的完整原概率律作积分。作用量、质量、覆叠特征标、第五步顺序以及相位均未改变。预先指定的正半径仅通过 $\phi_x=r_xn_x$ 及其已规定的重缩放反射进入，故证明适用于每个这样的半径集合。

文献 [3] 关于完整偶代数的结果按其既定范围使用。本结论进一步解决该文献排除在外的规范不变偶代数问题，范围为所规定的几何自旋类别。热 $5^4$ 模型中的受限读出论证 [4]，以及此前的共享层障碍和全场障碍 [5]，具有不同的几何或代数假设。Kikukawa–Usui 的自由四轴重叠费米子正性 [6, §§II–IV] 与 Lu–Shao 的全场障碍 [7, §3.2]，同样不能判定这个有限、耦合、受限读出的不动点检验。其他作用量与反射规定、正的相互作用手征连续测度、费米子世代数的选择，以及 Q1–Q4 的其余动力学问题，仍然开放。

:::

## 参考文献 {#sec-ou-apph-native-gauge-invariant-references}

1. *A finite gauge–Higgs law with native principal geometry and reflection positivity*，§§1–4、6，尤其是 (8)、(12)–(18)、(25)–(27)、(36)–(37)。[不可变源文](https://github.com/the-omega-institute/trureturing-books/blob/bc4627e37a86e9c169b37a9bafe687c7298e458a/books/omega-unification/en/appendix-h-native-metric-positive-law.md)。
2. *Exponential locality of the Higgs measure current on the five-step Weyl determinant line*，§§1–4，尤其是 (2)–(6)，用于精确等变相位与成对端点约定。[不可变源文](https://github.com/the-omega-institute/trureturing-books/blob/6b51b9d9003aeb6e84fd4e8c44a5deb084c101f2/books/omega-unification/en/appendix-h-native-higgs-current-locality.md)。
3. *An integrated reflection obstruction for a finite gauge–Higgs Weyl law*，“Support, spectral gaps, and the spin class”、“Independence of the joint strict-half readouts”、“The exact free sterile determinant” 及 “A nonzero scalar with the prescribed phase and full integration” 各节，尤其是 (12)–(32)、(36)。[不可变原始源文](https://github.com/the-omega-institute/trureturing-books/blob/b3195d7b9b92bfe808b5cc7ab6570c6dcb7fec0a/books/omega-unification/en/appendix-h-native-skew-weyl-reflection.md)。
4. *Fixed-chirality reflection for the five-step Weyl fields*，§§1–3，(2)、(10)–(13)，所提供的选段用于比较。[不可变源文](https://github.com/the-omega-institute/trureturing-books/blob/9b83a3fee8e5d62b9d9a91855e1a0ec4e14f091d/books/omega-unification/en/appendix-h-native-restricted-weyl-reflection.md)。
5. *Reflection obstructions for five-step Weyl fields on closed half-lattices*，§§1、5–6，所提供的选段用于比较。[不可变源文](https://github.com/the-omega-institute/trureturing-books/blob/c8de8e2ea08946d7f3faa74d549465254d3edd91/books/omega-unification/en/appendix-h-native-weyl-reflection-obstruction.md)。
6. Kikukawa 与 Usui，*Reflection Positivity of Free Overlap Fermions*，arXiv:1005.3751，所提供的第一手选段来自 §§II–IV。[第一手文献](https://arxiv.org/src/1005.3751)。
7. Lu 与 Shao，*On reflection positivity of lattice chiral fermions*，arXiv:2611.20084v1，所提供的完整 §3.2，(3.11)–(3.22)。[第一手章节](https://arxiv.org/html/2611.20084v1#S3.SS2)。
8. *The Four-Question Balance Sheet, Five Structural Tensions, and the Open Roadmap*，§15.1 及 Open Problem 2。[不可变源文](https://github.com/the-omega-institute/trureturing-books/blob/c8de8e2ea08946d7f3faa74d549465254d3edd91/books/omega-unification/en/ch15-unified-verdict-and-open-roadmap.md)。
