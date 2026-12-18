# 五步外尔场在严格半格上的反射正性失效 {#sec-ou-apph-native-weyl-strict-half-obstruction}

在取普通热迹的 $5^4$ 格子上，若两侧的可观测量都去掉时间零层，H.4 [2] 的轻外尔场能否恢复混合反射正性？**不能。对每一组容许截断及每个有限实幂 $p\ge63$，§1 所述映满另一侧完整偶代数的反射都无法给出正性。** 若规范不变部分本身满足相应的像条件，仅检验这个部分也得出同一结论。两个格点集合彼此不交，投影后的场却有一个两侧都能读出的非零多项式，其平方为零。正性将迫使含它的一个混合矩为零。我们证明，采用指定相位对规范场和希格斯场的全部背景积分后，这个矩的实部严格为正。

文献 [1，定理 1] 对闭半格的论证用到共享层上的单项式。这里已无该层的像条件可用。[1，定理 2] 借助背景环面上的陈特征，排除了整个外代数上的连续提升。严格半格之间的偶代数映射未必有这样的延拓。[1，§6] 明确把严格内部的情形留作开放问题。这里需要先在**投影之后**找出两个代数的交，再在两侧都看不到零层的条件下控制积分。

## 1. 反射检验 {#sec-ou-strict-test}

取 $\Sigma=(\mathbb Z/5)^3$、$X=\Sigma\times\mathbb Z/5$，用 $0,\ldots,4$ 作代表元，令

$$
 \vartheta(\mathbf x,t)=(\mathbf x,-t),\qquad
 X_+^\circ=\{t=1,2\},\qquad X_-^\circ=\{t=4,3\}.
 \tag{1}
$$

在背景 $u=(U,n)$ 上，每侧可用的标量数据 $y_\pm$ 包括本侧的单位希格斯方向和两端都在本侧的链变量。接触零层的链及连接 $2$、$3$ 层的链都不能用作系数变量。反射按 $\vartheta$ 拉回方向和输运，边的定向反转时取逆。对可用标量的作用是 $f\mapsto\overline{f\circ\vartheta}$。半径 $r_x$ 预先给定且为正。反射方向时，原列 $\phi_x=r_x n_x$ 变为 $r_x\phi_{\vartheta x}/r_{\vartheta x}$。直接交换原列须有 $r_{\vartheta x}=r_x$。

用这些标量系数及本侧格点上的**全部**奇列、奇行分量生成半格代数，列和行相互独立，取

$$
 \psi=p_F c,\qquad \bar\psi=\bar c q_F^\dagger .
 \tag{2}
$$

这里 $p_F,q_F$ 是 §2 中定义在全格上的投影 $P,Q$ 的像空间的正交归一标架。在每个背景的同一个外代数中相乘，按代入 (2) 后的相等关系取商。可取连续系数并在支撑上逐点判等，也可取有界复 Borel 系数并按 (5) 的测度几乎处处判等。所得商就是代入映射的像，因而两侧都嵌入按相应方式判等的同一个截面代数。换标架不改变关系。反射保持 (5) 及其支撑，故两种情形下标量反射都可下降到商。投影列本身可依赖全格链变量。半格系数仍只依赖 $y_\pm$，而 $P$ 作用于全格。

::: {.theorem #thm-ou-apph-native-weyl-strict-half-obstruction title="严格半格上的积分反射正性障碍" proof="pf-ou-apph-native-weyl-strict-half-obstruction"}

任取下文 (4)–(6) 的参数和各点的正半径 $r_x>0$。记 (10) 中未作费米子归一化的轻场泛函为 $\mathcal I$。上述两种系数约定任选其一。令 $\mathcal B_\pm$ 同为两侧完整严格半格代数的偶部，或同为其规范不变偶部。设 $\Theta:\mathcal B_+\to\mathcal B_-$ 为共轭线性满射，对可用标量按几何反射作用，且满足 $\Theta(FG)=(\Theta G)(\Theta F)$。对每个常数 $\lambda_0\in\mathbb C\setminus\{0\}$，均不可能有

$$
 B(F,F)\in[0,\infty)\quad(F\in\mathcal B_+),\qquad
 B(F,G)=\lambda_0\mathcal I((\Theta F)G).
 \tag{3}
$$

事实上，满射条件可弱化为像中含有 (17) 的单个元素 $b_\circ$。映射须在指定商代数上良定义。无需假设它们随背景连续、有算子范数界或满足对合恒等式。交换两侧以及平移到任意时间反射 $t\mapsto b-t\bmod5$ 后，结论仍成立。

:::

若只检验规范不变量，映射须把不变量送入不变量，并在该部分满足所述像条件。相互为逆、交换两侧的规范等变提升满足此条件。完整偶部上的满射性本身并未保证不变元素有不变原像。本定理排除的是正性，不能据此断言商代数之间连不要求正性的映射也不存在。

**自旋与源。** 在覆盖格上取 $f(t+5)=-f(t)$，空间周期。拉回 $f(-t)$ 在代表元中给出 $s(0)=1$、$s(t)=-1$（$1\le t\le4$），且 $s(t)s(-t\bmod5)=1$。在覆盖格上代入，时间移位变为反射后时间移位的逆，空间各移位保持原方向。这就计入了 $4\to0$ 的符号，而 $2\leftrightarrow3$ 只反向，不绕回。第五步逐因子变换。这里没有假设其有序路径或 $P$ 具有时间反射协变性。

在未经投影的 Dirac 坐标中，通常的时间伴随把列、行分别送到 $s(t)(\bar\psi(\vartheta x)\gamma_4)^t$ 和 $s(t)(\gamma_4\psi(\vartheta x))^t$，上标表示转置。由厄米性及 $\gamma_4^2=I$ 得到对合，且 $\gamma_4$ 与空间矩阵反对易。这一约定本身并未证明映射可下降到 (2) 的商。反转 $j$ 个奇因子再恢复原序会产生 $(-1)^{j(j-1)/2}$。独立奇变量若按可逆线性式 $\Theta\theta=M\theta'$ 交换，则左置源的列取 $\Theta s=-M^{-t}s'$。逆序后源在右边，移回左边的符号抵消负号，$\sum s_i\theta_i$ 遂变成 $\sum s'_i\theta'_i$。任何几何分次反射，只要限制后满足定理的条件，均在结论内，与自旋标架选择无关。证明仅使用偶部的乘法法则。

## 2. 耦合源系数 {#sec-ou-strict-functional}

**概率律。** 令 $V=\mathbb C^3$、$W=\mathbb C^2$、$D=V\oplus W$，取

$$
 G=G_6=S(U(3)\times U(2)),\qquad
 \mathcal R=D^*\oplus\Lambda^2D,\qquad R_{16}=\mathcal R\oplus\mathbf1 .
 \tag{4}
$$

若 $y=x+\hat i$，则 $U_{xy}=(A_{xy},B_{xy})$ 把向量从 $y$ 输运到 $x$。格点规范变换 $k\in G^X$ 给出 $k_xU_{xy}k_y^{-1}$ 及 $W(k_x)n_x$。正向链上取 Haar 概率，格点的 $n_x\in S^3\subset W$ 上取保留全部相位的圆球均匀概率，各变量独立，其乘积记作 $\lambda$。每个坐标元方格只计一次。定义

$$
\begin{aligned}
 \epsilon_\square&=\|\mathcal R(U_\square)-I\|_{\rm HS},&
 d_e&=\|n_x-B_{xy}n_y\|,\qquad \delta=\max_e d_e,\\
 L&=252,\quad u_0(v)=v-\log(1+v),\quad C=u_0(L),&
 w_p(v)&=(1-u_0(v)/C)_+^p,\\
 W_p&=\prod_\square w_p(L\epsilon_\square/a)\prod_e w_p(Ld_e/d),&
 d\mu_p&=Z_p^{-1}W_p\,d\lambda,\qquad Z_p=\int W_p\,d\lambda .
\end{aligned}
\tag{5}
$$

Hilbert–Schmidt 范数使用未归一化的迹。取 $\theta_5=-\sum_{i=1}^4\theta_i$、$\bar s=\frac15\sum_{i=1}^5\sin\theta_i$，令

$$
\begin{aligned}
 b_\theta&=61/40-\sum_{i=1}^5\cos\theta_i,\qquad
 h_\theta^2=b_\theta^2+\sum_{i=1}^5(\sin\theta_i-\bar s)^2,\qquad h_\theta\ge0,\\
 c_0&=\min_{\mathbb T^4}h_\theta,\quad 0<c_*\le c_0,\quad
 N=\lceil32\pi/c_*\rceil,\quad g_0=c_*/2,\\
 0&<a\le a_*=\frac{c_*}{48N},\qquad 0<d\le g_0/8,\qquad
 p=\alpha\beta\ge63,\quad 0<\alpha,\beta<\infty .
\end{aligned}
\tag{6}
$$

由 [5，定理 1 及 (13)–(14)]，$1/1000<c_0\le1/40$、$0<Z_p<1$，支撑为 $\overline\Omega$，其中 $\Omega$ 恰由所有 $\epsilon_\square<a$、$d_e<d$ 给出。其内允许曲率和相对相位独立涨落。达到任一截断时权重为零，边界点须能由同时满足全部严格条件的数据逼近才属于支撑。规范变换和坐标反射保持此概率律。对厄米生成元 $Y$，每个独立元方格的裸规范作用量 Hessian 为 $\alpha L^2\operatorname{Tr}_{\mathcal R}(Y^2)/(Ca^2)$。由迹零条件下的对偶权与两两相加的权求和，$\operatorname{Tr}_{\mathcal R}(Y^2)=4\operatorname{Tr}_D(Y^2)$。负对数密度还乘以 $\beta$，二次项系数为相应 Hessian 的一半，边上的 Higgs 项另计。一个格点反射面与一个链反射面并存时，玻色正性定理适用于 (6) 的所有实幂，包括 $63$，限制到严格半格的标量检验也成立。

例如 $c_*=1/1000$、$a=a_*$、$d=g_0/8$、$\alpha=63$、$\beta=1$ 可以同时取到。下文证明适用于 (6) 的整个范围。

**算子与体积元。** 在 $\mathbb C^4\otimes\ell^2(X,R_{16})$ 上按 $x,y,z$ 次序取 Pauli 矩阵 $X_1,X_2,X_3$，所有块共用质量 $139/40$，包括保持自由的惰性单态。按 [2，H.4.2] 的约定，

$$
\begin{aligned}
 (\gamma_1,\ldots,\gamma_4)&=(X_1\otimes I,X_2\otimes I,X_3\otimes X_1,X_3\otimes X_2),
 \qquad \chi=\gamma_1\gamma_2\gamma_3\gamma_4,\\
 v_i&=\gamma_i-\tfrac{1-1/\sqrt5}{4}\sum_{j=1}^4\gamma_j\quad(i\le4),
 \qquad v_5=-\sum_{i=1}^4v_i,\\
 (T_i f)(x)&=\eta_i^{\mathbf1_{x_i=4}}R_{16}(U_i(x))f(x+\hat i)\quad(i\le4),\\
 \eta&=(1,1,1,-1),\qquad T_5=(T_1T_2T_3T_4)^\dagger,\\
 H&=\tfrac{61}{40}\chi\otimes I+
 \sum_{i=1}^5\left(\tfrac12\chi(v_i-I)\otimes T_i+\mathrm{h.c.}\right),\\
 \varepsilon&=\operatorname{sign}H,\qquad P=(I+\varepsilon)/2,\qquad Q=(I+\chi)/2,\\
 D_L&=q_F^\dagger(I+\chi\varepsilon)p_F=2q_F^\dagger p_F .
\end{aligned}
\tag{7}
$$

末式用到 $\varepsilon P=P$ 与 $Q\chi=Q$。有序路径保留全部实自旋符号，内部格点的规范因子逐一相消。以 $\rho$ 表示格点作用。环境空间维数为 $40000$，$m=\operatorname{rank}Q=20000$，一开始不假定 $n_P=\operatorname{rank}P$ 等于 $m$。

依照 [3，定理第 2 部分、§§4–6] 和 [4，§§1–4、7]，按 (4) 的次序取直和，最后附上自由块的配对体积元。以 $e_1,e_2$ 表示弱空间的坐标基。将方向对齐，取插值

$$
\begin{aligned}
 S(z)&=\begin{pmatrix}\bar z_2&z_1\\-\bar z_1&z_2\end{pmatrix},\qquad
 a'_x=(I_3,S(n_x)^{-1}),\qquad F_0=\rho((a')^{-1}),\\
 B'&=S(n_x)^\dagger B_{xy}S(n_y),\\
 U'_s(xy)&=(A_{xy},\exp(s\log S(B'e_2))\operatorname{diag}(\det B',1)),\qquad 0\le s\le1 .
\end{aligned}
\tag{8}
$$

以 $\Delta$ 表示两个带荷块上 Wilson 本征值绝对值的最小值。由 [5]，在支撑上 $\Delta(U)>g_0$、$\delta\le d<1$，且 $\min_s\Delta(U'_s)\ge\Delta(U)-b(\delta)>g_0-b(d)>0$，其中 $b(v)=4v(1+\sqrt{1-v^2/4})$。它在 $[0,1]$ 上递增，在 $0<v\le1$ 时严格小于 $8v$，因而包括 $8d=g_0$。惰性块的隙由 (6) 保证。对数取主值。$\delta=0$ 时路径为常值。路径无须始终位于支撑内。零半径、对跖方向及路径上闭隙的情形均不在这些假设内。

在 $s=0$，链变量属于 $H_2=\{(A,\operatorname{diag}((\det A)^{-1},1))\}$。令 $E=V\oplus L_V$、$L_V=(\det V)^{-1}$，则 $D=E\oplus\mathbb C e_2$。物质空间的反酉映射 $j_m$ 以厄米对偶交换 $E^*$ 与 $E\wedge e_2$，在两个单态上作共轭，在 $\Lambda^2E$ 上由有序体积元下的 $u\wedge j_m v=\langle v,u\rangle\operatorname{vol}_E$ 决定，内积对第二个变量线性。由互补指标对知它的平方为一，因 $\det E=1$ 而与 $H_2$ 对易。自旋因子 $\gamma_2\gamma_4\,\mathrm{conj}$ 与每个 $\gamma_i$ 对易，平方为 $-I$。共同质量和实绕回符号于是保证 $J=(\gamma_2\gamma_4\,\mathrm{conj})\otimes j_m$ 保持 $Q,P_0$，这里 $P_s=P(U'_s)$。

取配对正交归一基 $v,Jv,\ldots$，其单位顶楔记为 $q_0,p_0$。逐次取不变正交补即可构造这类基。配对换基的非实本征值共轭配对，实本征空间维数为偶数，故行列式为一。约定零空间的顶外幂 $\det 0=\mathbb C$，令

$$
\begin{aligned}
 \dot K_s&=[\dot P_s,P_s]K_s,\qquad K_0=I,\qquad p_1=(\bigwedge K_1)p_0,\\
 \mathscr L&=\det Q\otimes(\det P)^*,\qquad
 \sigma=F_0\cdot(q_0\otimes p_1^\vee),\qquad p_1^\vee(p_1)=1 .
\end{aligned}
\tag{9}
$$

这里取复线性对偶。生成元反厄米且迹为零，$[[\dot P_s,P_s],P_s]=\dot P_s$ 给出酉交织关系，特别有 $n_P$ 为偶数。对齐后规范变换经由 $H_2$ 作用，交织 (8) 并保持配对体积元。由输运的唯一性，$\sigma$ 具有规范等变性，包括稳定子作用。其流 $\nabla\sigma=i j\sigma$ 由 [4，(6)] 给出，对方向导数 $A$ 有

$$
 i j(A)=-\operatorname{Tr}(P_1 F_0^\dagger(A F_0))
 -\int_0^1\operatorname{Tr}(P_s[\dot P_s,A P_s])\,ds .
$$

在这些隙和方向界下，[4] 的曲率、回路和局域性结果适用。对共同单位相位 $z$，有 $\sigma(U,zn)=z^\kappa\sigma(U,n)$，其中 $\kappa=r_{\mathbf1}+r_{V\otimes L_V}-r_{L_V}-r_V$ 由带荷系统在平行端点的正谱秩给出 [4，(18)]。自由直和项不增加荷。依赖于场的共同相位 $e^{i\xi}$ 会给流加上 $\kappa\,d\xi$。此公式不能用来计算各格点独立的相位变化。

**全部系数。** 令 $\theta=(c_1,\ldots,c_{n_P},\bar c_1,\ldots,\bar c_m)^t$、$e_F=(\bigwedge q_F)\otimes(\bigwedge p_F)^\vee$。线丛元素之比表示在分母给出的单位元中的坐标。按所示次序提取系数，

$$
 \mathcal I_u(T)=\frac{e_F}{\sigma(u)}[\theta_1\cdots\theta_{n_P+m}]
 e^{-\bar cD_L c}T(u,p_F c,\bar c q_F^\dagger),\qquad
 \mathcal I(T)=\int\mathcal I_u(T)\,d\mu_p(u).
 \tag{10}
$$

对左置的独立奇源取 $T=\exp(\sum s_i\theta_i)$。乘上线丛因子前，$s_I^\uparrow$ 的系数为

$$
 (-1)^{|I|(|I|-1)/2}\operatorname{sgn}(I^c,I)
 [\theta_{I^c}^\uparrow]e^{-\bar cD_Lc}.
 \tag{11}
$$

这是将 $\prod(1+s_i\theta_i)$ 展开，源移至左边，再拼接两份升序列表所得。若 $\theta=T_0\xi$，源行变为 $s^tT_0$。场变量数为 $n_1,n_2$ 的独立偶密度相乘时，第二块留下的源系数跨过第一块场变量，带来 $(-1)^{n_1 n_2}$。若按维数为 $6,3,3,2,1,1$ 的物种顺序 $Q_{\rm quark},u^c,d^c,L_{\rm lep},e^c,\nu^c$ 排列，顶楔与取系数的次序均须计入实际置换符号 [2，H.4.1、H.4.5]。格点源按 (2) 拉回，在每个纤维张成全部对偶空间。

若 $p_F\mapsto p_FA,\ q_F\mapsto q_FB$，旧变量以 $A c_{\rm new},\bar c_{\rm new} B^\dagger$ 表示。顶次系数乘以 $\det A/\det B$，$e_F$ 乘以倒数。对规范输运，取 $A_p=p_F(ku)^\dagger\rho(k)p_F(u)$，$A_q$ 同理。新坐标是 $A_pc,\bar c A_q^\dagger$，所以新系数为旧系数乘以 $\det A_q/\det A_p$，恰等于 $\rho(k)e_F(u)$ 在 $e_F(ku)$ 中的坐标。由 (9) 的等变性，随场一起输运的插入量的矩不变。若真将 $\sigma$ 改为 $e^{i\xi(u)}\sigma$，被积函数会乘以 $e^{-i\xi(u)}$。本文保持原相位。

若 $D_L$ 的秩为 $\ell$，在奇异向量标架下密度为 $\prod_{j=1}^{\ell}(1-\sigma_j\bar c_j c_j)$，$\sigma_j>0$。插入量必须补齐 $P\cap\ker Q$ 内的 $n_P-\ell$ 个零列变量及与 $Q\cap\ker P$ 对应的 $m-\ell$ 个零行变量。每个正奇异值对应的一对变量必须同由插入量或同由密度提供。最低次数是 $n_P+m-2\ell$，只补齐零变量时模为 $\prod_j\sigma_j$，空积为一。各物种的列数减行数等于相应的秩差。每个纤维的顶次源系数均非零，奇矩消失，真空项非零当且仅当 $n_P=m=\ell$。隙保证投影光滑且秩局部常值。支撑紧致，有限个标架图即可覆盖，$\|D_L\|\le2$，故有界 Borel 数据的有限展开可逐项积分。连续插入给出连续标量。(10) 仅用 $Z_p$ 归一化。

::: {.proof #pf-ou-apph-native-weyl-strict-half-obstruction}

## 3. 在互不相交的格点上读出同一个多项式 {#sec-ou-strict-intersection}

**正性迫使哪些矩消失？** 设 $b_\circ\in\mathcal B_+\cap\mathcal B_-$、$b_\circ^2=0$ 且 $\Theta A=b_\circ$。若 (3) 成立，由极化知 $B$ 为厄米型，在对角不等式中改变复系数可知每个零范向量与所有向量正交。任取 $F\in\mathcal B_+$，令 $Y=b_\circ A F$。则

$$
 B(Y,Y)=\lambda_0\mathcal I((\Theta F)b_\circ(\Theta b_\circ)b_\circ A F)=0,\qquad
 B(AF,AF)=B(F,Y)=0 .
$$

这里用到偶元素相互交换。两次使用零范向量的正交性，得到

$$
 \mathcal I((\Theta F)b_\circ G)=0\qquad(F,G\in\mathcal B_+).
 \tag{12}
$$

与 [1，引理 1] 相比，我们从落在交集内的**像**出发。无需 $A^2=0$，对 $\Theta b_\circ$ 也只要求它属于目标代数。

**自由单态。** 前四个 Clifford 向量的系数矩阵为 $I-(1-1/\sqrt5)\mathbf1\mathbf1^t/4$，平方为 $I-\mathbf1\mathbf1^t/5$。添上它们之和的负向量，得到 Gram 矩阵 $(\delta_{ij}-1/5)_{1\le i,j\le5}$。对本征值为 $e^{i\theta_i}$ 的一组可交换移位，展开 (7) 得

$$
 H(\theta)=\chi(b_\theta+i f_\theta),\qquad
 f_\theta=\sum_{i=1}^5v_i\sin\theta_i,\qquad
 H(\theta)^2=h_\theta^2 I,\qquad
 P Q P=\tfrac12(1+b_\theta/h_\theta)P .
 \tag{13}
$$

事实上，左乘 $\chi$ 后正、反向项之和为 $-\cos\theta_i+i v_i\sin\theta_i$。由 Gram 矩阵知 $f_\theta^2=|f_\theta|^2 I$，其中 $|f_\theta|^2=h_\theta^2-b_\theta^2$。符号矩阵的迹为零，正负本征值各两个。把 $\{H,\chi\}=2b_\theta I$ 压缩到正谱空间即得末式。

在 (13) 中，$Q|_P$ 只能在 $f_\theta=0,\ b_\theta<0$ 时有核。此时五个正弦相等。将各角模 $2\pi$ 写成 $w$ 或 $\pi-w$，其中 $|w|\le\pi/2$，后一种有 $j$ 个。则 $(5-2j)w+j\pi=0\bmod2\pi$，余弦和为 $(5-2j)\cos w$。当 $j\ge2$ 时至多为一，当 $j=1$ 时为 $3/2$。当 $j=0$ 时，由 $5(\sqrt5-1)/4>61/40$，恰有 $w=0,\pm2\pi/5$ 三种情形符合条件。它们都要求 $e^{5i\theta_4}=1$。惰性块满足 $e^{5i\theta_4}=-1$，故在每个背景上该块向 $Q$ 的投影都是双射 [2，H.4.2]。

在 $\chi=+1$ 的自旋空间取正交归一基 $u_1,u_2$，令 $\Gamma=(v_4-v_5)/\sqrt2$。则 $\Gamma^2=I$，且 $\Gamma u_1,\Gamma u_2$ 是负手征空间的基。对 $\alpha=1,2$，定义单态 $\nu^c$ 的空间零动量分量

$$
 (x_\alpha(t),z_\alpha(t),\bar x_\alpha(t))=
 125^{-1/2}\sum_{\mathbf x\in\Sigma}
 (u_\alpha^\dagger\psi_\nu,u_\alpha^\dagger\Gamma\psi_\nu,\bar\psi_\nu u_\alpha)(\mathbf x,t).
 \tag{14}
$$

暂略 $\alpha$。取 $\widehat x(q)=5^{-1/2}\sum_t e^{-iqt}x(t)$，$z$ 同理，其中 $q=\pm\pi/5,\pm3\pi/5,\pi$。由正交性，逆变换取相反的指数符号。第五角为 $-q$，故 $b(q)=-59/40-2\cos q$、$h(q)^2=b(q)^2+2\sin^2 q$。在基 $u_\alpha,\Gamma u_\alpha$ 下，$H$ 的下行为 $(-i\sqrt2\sin q,-b(q))$。由正本征值方程得

$$
 \widehat z(q)=\frac{-i\sqrt2\sin q}{h(q)+b(q)}\widehat x(q),\qquad
 z(t)=\sum_{v=0}^4 k(t-v)x(v),\qquad
 k(j)=\frac25\sum_{q=\pi/5,3\pi/5}
 \frac{\sqrt2\sin q\sin(jq)}{h(q)+b(q)} .
 \tag{15}
$$

这里在逆变换中把频率 $q$ 的正负两项配对。在 $\pi$ 处分子为零而 $b(\pi)=21/40>0$。其余频率因正弦项非零而分母为正。特别地，$k$ 为奇函数，$k(j+5)=-k(j)$，$k(5-j)=k(j)$。

令 $k_i=k(i)$（$i=1,2$）、$\varphi=(1+\sqrt5)/2$，对 $q_1=\pi/5,q_2=3\pi/5$ 取 $L_j=h(q_j)-b(q_j)$。在 (15) 中将分母有理化，用 $\sin q_2=\varphi\sin q_1$、$\sin(2q_1)=\sin q_2$、$\sin(2q_2)=-\sin q_1$，得到

$$
\begin{aligned}
 k_1&=\tfrac{\sqrt2}{5}(L_1+L_2),\qquad
 k_2=\tfrac{\sqrt2}{5}(\varphi L_1-\varphi^{-1}L_2),\\
 40L_{1,2}&=\sqrt{10241\pm2760\sqrt5}+79\pm20\sqrt5 .
\end{aligned}
\tag{16}
$$

上面的符号对应 $1$。事实上 $\cos q_{1,2}=(1\pm\sqrt5)/4$、$\sin^2 q_{1,2}=(5\mp\sqrt5)/8$，故 $L_1>L_2>0$。由 $20/9<\sqrt5<9/4$，两个根式分别小于 $129$ 和大于 $63$，故 $40L_1<253$、$40L_2>97$。因 $\varphi^2>47/18$ 且 $47\cdot97>18\cdot253$，得 $L_1<\varphi^2 L_2$。因此 $k_1>k_2>0$。

现在 $z(3)+k_1x(4)=k_2x(0)+k_2x(1)+k_1x(2)$，且 $z(4)-k_1x(3)=k_1x(0)+k_2x(1)+k_2x(2)$。对每个自旋分量分别消去 $x(0)$，得

$$
\begin{aligned}
 c_1'&=k_2(k_1-k_2),\qquad c_2'=k_1^2-k_2^2>0,\\
 \ell_\alpha&=c_1'x_\alpha(1)+c_2'x_\alpha(2)\\
 &=k_1(z_\alpha(3)+k_1x_\alpha(4))-k_2(z_\alpha(4)-k_1x_\alpha(3)),\\
 b_\circ&=\ell_1\ell_2,\qquad R_\circ=\bar x_2(2)\bar x_1(2).
\end{aligned}
\tag{17}
$$

$\ell_\alpha$ 的两种写法各只用一侧，按实际投影关系逐点相等。惰性块的双射性保证各 $x$ 坐标独立，故 $b_\circ$ 是两侧共有的非零、规范不变、平方为零的偶元素。$R_\circ$ 属于正侧的规范不变偶部。两种读法均未使用时间零层的系数。

**取系数。** 定义连续规范不变标量 $\mathcal D$。我们要用的恒等式为

$$
 \mathcal D(u)=
 \begin{cases}
 (e_F/\sigma(u))\det(q_F^\dagger p_F),&n_P=m,\\
 0,&n_P\ne m .
 \end{cases}
 \qquad
 \mathcal I_u(b_\circ R_\circ)=2^{m-2}(c_2')^2\mathcal D(u).
 \tag{18}
$$

先取真空项。把 $-\bar c_i c_j$ 改排为 $c_j\bar c_i$，再把所有列移至所有行之前，等秩时得到 $(-1)^{m(m-1)/2}2^m\mathcal D=2^m\mathcal D$，秩不等时为零。取分块标架，惰性块的 $Q$ 基包含 (14) 中每层空间常值的自旋向量。在该块中对 (7) 的 $Q$ 作基展开，指数即为 $2\sum_i X_i\bar X_i$，其中 $X_i$ 是列的 $Q$ 分量，$\bar X_i$ 是独立的配对行分量。自由块的计算保证它们可作坐标。对 $\prod_i(1+2X_i\bar X_i)$，$R_\circ$ 的每个行变量都迫使配对列变量来自 $b_\circ$。只有两个都取时间 $2$ 的项能留下。此时 $x_1 x_2\bar x_2\bar x_1$ 等于 $(x_1\bar x_1)(x_2\bar x_2)$，符号为正。因此同一次序的取系数中，$(c_2')^2$ 替代了 $2^2$，坐标行列式不变。带荷块中若有未补齐的零变量，两次提取都为零，包括秩不等的情形。这就证明了 (18)，无须对带荷动能算子求逆或除以真空项。

## 4. 截断边界上的全部隐藏场 {#sec-ou-strict-boundary}

还需找到两个标量检验，使 (18) 积分后非零。写 $y=(y_+,y_-)$，以 $z$ 汇集第 $0$ 层的**全部**方向和空间链，以及起点时间为 $0,2,4$ 的所有正向时间链。于是 $d\lambda=d\lambda_{\rm vis}(y)d\lambda_{\rm hid}(z)$。我们让可见数据趋于一个边界，在那里每一种可能的极限补全都满足 $\mathcal D>0$。边界本身的权重为零。

取 $\xi=\pi/10$、$\tau=2\arcsin(d/2)$，定义

$$
\begin{aligned}
 g(v,w)&=(e^{iv}I_3,\operatorname{diag}(e^{-i(3v+w)},e^{iw})),\\
 G_j(r)&=g(\xi+jr\omega,r\tau),\qquad 0\le r\le1,\quad j=0,1,2,\\
 (j_0,j_1,j_2,j_3,j_4)&=(1,0,0,1,2).
\end{aligned}
\tag{19}
$$

这些链变量属于 $G$。把基本表示的权取负得到对偶权，两两相加得到外平方的权。由此可列出 $\mathcal R$ 中相位 $e^{i(qv+\ell w)}$ 的标号，

$$
\begin{array}{c|rrrrrrr}
 & V^*&(\mathbb C e_1)^*&(\mathbb C e_2)^*&\Lambda^2 V&
 V\wedge e_1&V\wedge e_2&\Lambda^2 W\\ \hline
 q&-1&3&0&2&-2&1&-3\\
 \ell&0&1&-1&0&-1&1&0\\
 \dim&3&1&1&3&3&3&1
\end{array}
\tag{20}
$$

用下式确定 $\omega$，

$$
 a^2=\|\mathcal R(g(\omega,0))-I\|_{\rm HS}^2
 =4\big(6\sin^2(\omega/2)+6\sin^2\omega+2\sin^2(3\omega/2)\big).
 \tag{21}
$$

在 $(0,a)$ 内解唯一，因为右边从零严格递增，且由 $\sin(a/2)\ge a/\pi$ 知仅第一项在 $a$ 处就超过 $a^2$。这里及下文均用到

$$
 a\le c_*^2/(1536\pi)<10^{-6},\qquad
 d\le1/640,\qquad 0<\tau\le\pi d/2<1/100 .
 \tag{22}
$$

取 $n=e_2$，所有时间链为单位元，第 $t$ 层的所有空间链均为 $G_{j_t}(r)$。只保留其中的可见部分 $y(r)$ 作为隐藏变量积分的参数。在刚给出的补全中，空间元方格平坦。时间元方格或平坦，或其缺陷由 (21) 中以 $r\omega$ 代替 $\omega$ 得到。空间边的缺陷为 $2\sin(r\tau/2)$，时间边的缺陷为零。因此 $r<1$ 时有严格容许的补全，$r=1$ 时由同时逼近得到支撑内的一点。

**$y(1)$ 上的刚性。** 这里只要求弱不等式 $\epsilon_\square\le a$、$d_e\le d$。仅在零层作格点规范变换，在各 $x\in\Sigma$ 处取 $U_4(x,0)$ 的逆，使 $U_4(x,0)=I$。我们将证明，在这个规范下，零层空间链必为 $G_1(1)$，以 $2,4$ 层为起点的时间链分别在空间上为常值且弱块为对角阵，$n(x,0)$ 为同一相位乘以 $e_2$。

写 $V_j=\mathcal R(G_j(1))$、$S_i(x)=\mathcal R(U_i(x,0))$、$K(x)=\mathcal R(U_4(x,2))$、$R(x)=\mathcal R(U_4(x,4))$。比较每个时间元方格上两条路径的输运，对 $y'=x+\hat i$、$1\le i\le3$ 得到

$$
\begin{aligned}
 \|V_0 K(y')-K(x)V_1\|_{\rm HS}&\le a,\\
 \|S_i(x)-V_0\|_{\rm HS}&\le a,\qquad
 \|V_2 R(y')-R(x)S_i(x)\|_{\rm HS}\le a .
\end{aligned}
\tag{23}
$$

下面的 Fourier 估计同时用于两处跨层输运。令 $M(x)$ 为 $K(x)$ 或 $R(x)$，相应地取 $(b,e)=(0,1)$ 或 $(2,0)$。把 $M(x)V_e$ 与 $V_b M(y')$ 的第 $j$ 行分别记作 $u,v$，二者均为单位向量。按 (20) 的维数重复各行标号，置 $\phi_{j,b}=q_j(\xi+b\omega)+\ell_j\tau$。取 $\widehat M_{jk}(l)=125^{-1/2}\sum_x e^{-2\pi i l\cdot x/5}M_{jk}(x)$，则

$$
\begin{aligned}
 \sum_{x,i}\operatorname{Re}\langle u,v\rangle
 &=\sum_{k,l}|\widehat M_{jk}(l)|^2
 \sum_{i=1}^3\cos(\phi_{j,b}-\phi_{k,e}+2\pi l_i/5)\\
 &\le 3|\Sigma|\cos((b-e)q_j\omega).
\end{aligned}
\tag{24}
$$

事实上 $\sum_{k,l}|\widehat M_{jk}(l)|^2=|\Sigma|$。若标号相同，因 $|(b-e)q_j\omega|\le6\omega<\pi/5$，余弦只在 $l_i=0$ 处最大。不同标号间的混合只能发生在 $W^*$ 内或 $V\otimes W$ 内。两种情形都有 $|q_j-q_k|=3$、$|\ell_j-\ell_k|=2$。由 (22)，相位差到 $(2\pi/5)\mathbb Z$ 的角距离至少为 $\pi/10-2\tau-12\omega>1/4$，余弦严格更小。因此 (24) 取等时只能留下相同标号和空间零频率。

对 $K$，将 $\|v-u\|^2$ 按 $x,i$ 及各行求和。由 (24) 得下界 $3|\Sigma|\sum_j 2(1-\cos(q_j\omega))=3|\Sigma|a^2$，恰等于 (23) 第一行给出的上界之和。故 $K$ 在空间上为常值并保持各标号的分块。

对 $R$，在 $u,v$ 之间插入 $R(x)S_i(x)$ 的对应行 $w$。令 $M_\Sigma=3|\Sigma|$。由 Cauchy–Schwarz 不等式和 $(2,0)$ 情形的 (24)，逐行得到

$$
\begin{aligned}
 \sum_{x,i}(\|w-u\|^2+\|w-v\|^2)
 &\ge4M_\Sigma-2\sum_{x,i}\|u+v\|\\
 &\ge4M_\Sigma-2M_\Sigma\sqrt{2+2\cos(2q_j\omega)}\\
 &=4M_\Sigma(1-\cos(q_j\omega)).
\end{aligned}
\tag{25}
$$

第一步在单位向量中最大化 $\operatorname{Re}\langle w,u+v\rangle$。根式来自 $\sum\|u+v\|^2=2M_\Sigma+2\sum\operatorname{Re}\langle u,v\rangle$，并用到 $\cos(q_j\omega)>0$。将 (25) 求和得 $2M_\Sigma a^2$，恰好达到 (23) 后两个上界的平方和。因此 $R$ 的每一行都在 (24) 中取等，且处处有 $w=(u+v)/\|u+v\|$。此时 $R$ 为常值且保持标号，故 $v=e^{2iq_j\omega}u$，$w=e^{iq_j\omega}u$。于是 $R S_i(x)=R V_1$。由 $D^*$ 的忠实性得到所断言的链变量，两条弱对偶直线分别被保持，故两组时间输运的弱块均为对角阵。

最后，零层空间链的两个弱本征角为 $-3(\xi+\omega)-\tau$ 和 $\tau$。第一个角到 $(2\pi/5)\mathbb Z$ 的距离至少为 $\pi/10-3\omega-\tau>\tau$。第二个角唯一最近的移位是零。对 $n(x,0)$ 作相同的酉空间 Fourier 变换，每个分量的各频率对空间边缺陷平方和的贡献，等于该频率系数的模方乘以相应本征角 $\theta$ 的 $\sum_i|1-e^{i(\theta+2\pi l_i/5)}|^2$。这个因子的最小值为 $3d^2$，只在常值的第二分量上取得。由 Parseval 等式，空间边缺陷平方和至少为 $3|\Sigma|d^2$，这也是上界。故单位方向必为同一个 $e^{i\psi}e_2$。其余时间边条件仍然保留。这里没有把颜色绕圈输运限制为单位元。

## 5. 输运体积元中的严格正号 {#sec-ou-strict-sign}

任取 $y(1)$ 上属于支撑的补全。§4 的规范选择保持 $\mathcal D$ 不变。按 (8) 对齐后，所有时间链在空间上均为常值，弱块均为对角阵。若对齐后的输入中某条时间链的第二个弱对角元是 $e^{i\psi_t}$，由边界条件可取 $|\psi_t|\le\tau$。因 $S(e^{i\psi_t}e_2)=\operatorname{diag}(e^{-i\psi_t},e^{i\psi_t})$，路径上该元为 $e^{is\psi_t}$。第一个对角元是弱块行列式乘以 $e^{-is\psi_t}$。对齐变换在每层为常值且呈对角形，故在整条路径上，第 $t$ 层三个方向的空间链均为

$$
 g(\xi+j_t\omega,s\tau).
 \tag{26}
$$

这些公式在时间绕回处也由主值对数给出。自旋负号仍保留在 $T_4$ 中。下面先排除整条路径上的零点，再确定相位。

### 5.1 外尔投影的下界 {#sec-ou-strict-projection}

在 (20) 中添上惰性单态的标号 $(0,0)$。所有弱块均为对角阵，故沿路径各标号空间保持不变。在第二条弱直线的对偶 $(0,-1)$ 上，三个空间相位处处为 $-s\tau$，与时间移位相容可交换。若 $s>0$，空间角 $2\pi k/5-s\tau$ 不可能取到 (13) 的例外角。若 $s=0$，该直线上的时间链为一，反周期性排除这些例外。自由单态已在 §3 检验。

只对 $q\ne0$ 的块，将 $H_s=H(U'_s)$ 与 $\widetilde H_s$ 比较。后者从 (26) 中去掉 $j_t\omega$，**时间步完全保留**。每个标号空间中，比较算子的空间相位为标量且不随时间变化，所以即使各时刻的颜色输运彼此不对易，四个带符号移位仍然可交换。将空间平移和酉时间步同时对角化，(13) 的角满足

$$
 \theta_i=2\pi k_i/5+q\xi+\ell s\tau\quad (1\le i\le3),
 \qquad \theta_5=-\sum_{i=1}^4\theta_i,
 \tag{27}
$$

对 $\theta_4$ 无须另加限制。此比较仅用于算子估计，积分概率律中的场均未改动。

我们证明，在 (27) 中若 $b_\theta\le0$，则 $|f_\theta|>1/200$。否则每个正弦与均值之差至多为 $1/200$。至少有一个余弦不小于 $61/200$，且任意两个正弦的平方相差至多 $2/100$。所以每个余弦的绝对值都大于 $1/4$。令 $w_i=\arcsin(\sin\theta_i)$、$w=\arcsin\bar s$，则各正弦的最小值和最大值之间，反正弦的导数至多为四，故 $|w_i-w|\le1/50$。把各角模 $2\pi$ 写作 $w_i$ 或 $\pi-w_i$，记后者有 $j$ 个，则

$$
 \left|\sum_i\cos\theta_i-(5-2j)\cos w\right|\le1/10,\qquad
 \operatorname{dist}((5-2j)w+j\pi,2\pi\mathbb Z)\le1/10 .
 \tag{28}
$$

若 $j\ge2$，则余弦和至多为 $11/10<61/40$。若 $j=0$，每个角到 $(2\pi/5)\mathbb Z$ 的距离至多为 $1/25$，但因 $1\le|q|\le3$，(27) 给出下界 $\pi/10-\tau$。若 $j=1$，则 $w$ 到主值范围内仅有的两个可能中心 $\pm\pi/3$ 之一的距离至多为 $1/30$。因此每个角模 $2\pi$ 到 $\pm\pi/3,\pm2\pi/3$ 之一的距离至多为 $1/50+1/30$。未受扰动的空间角 $2\pi k_i/5+q\xi$ 是 $\pi/10$ 的整数倍，到该集合的距离至少为 $\pi/30$。受至多 $\tau$ 的扰动后，距离仍大于 $1/50+1/30$。这就证明了断言。

左乘 $\chi$ 后，每对正反向跳跃项化为 $(v_i-I)T_i/2-(v_i+I)T_i^\dagger/2$。在 $v_i$ 的每个本征值 $\pm2/\sqrt5$ 上，两系数的绝对值之和为一。因此 $h_\theta\le61/40+5<7$，且移位改变量的范数控制相应跳跃项之和的改变量。若 $b_\theta\le0$，由 (13) 有 $(1+b_\theta/h_\theta)/2\ge |f_\theta|^2/(4h_\theta^2)$。若 $b_\theta>0$，该系数大于 $1/2$。于是

$$
 \|Qv\|\ge\|v\|/2800\quad(v\in\widetilde P_s),\qquad
 \|H_s-\widetilde H_s\|\le36\omega ,
 \tag{29}
$$

其中 $\widetilde P_s$ 是这些标号上比较算子的正谱空间。每个空间步在任意时间 $t$ 的变化至多为 $|q|j_t\omega\le6\omega$。对有序逆乘积逐因子作差，至多再加 $18\omega$。

为转移下界，在同一组标号上写 $\widetilde R=I-\widetilde P_s$、$T=\widetilde R|_{P_s}$、$A=-\widetilde H_s|_{\widetilde R}\ge c_0 I$、$B=H_s|_{P_s}>0$。则 $AT+TB=\widetilde R(H_s-\widetilde H_s)|_{P_s}$。将 $e^{-vA}T e^{-vB}$ 的导数从零积分至无穷远，上端项消失，故

$$
 \|T\|\le 36\omega/c_0
 <\frac{36c_*^2}{1536\pi c_0}\le\frac{36}{1536\pi\cdot40}<1/5000 .
 \tag{30}
$$

对 $P_s$ 中单位向量，它在 $\widetilde P_s$ 上的投影范数至少为 $1-\|T\|$，故其 $Q$ 投影范数至少为 $(1-\|T\|)/2800-\|T\|>0$。这是在 Wilson 隙之外另行证明的外尔投影估计。每个标号上、每个 $s$ 处都得到了单射性。

### 5.2 相位为何保持不变 {#sec-ou-strict-phase}

令 $\mathcal S_{12}$ 交换前两个空间坐标，取

$$
 \mathcal U=i\chi\,\frac{\gamma_1-\gamma_2}{\sqrt2}\,\mathcal S_{12}.
 \tag{31}
$$

这是一个厄米酉对合。令 $\gamma_\perp=(\gamma_1-\gamma_2)/\sqrt2$，则自旋部分对 Clifford 向量 $v$ 的共轭作用为 $-\gamma_\perp v\gamma_\perp=v-\{\gamma_\perp,v\}\gamma_\perp$，它交换 $\gamma_1,\gamma_2$，保持 $\gamma_3,\gamma_4$。该作用使 $\chi$ 变号，交换 $v_1,v_2$，保持 $v_3,v_4,v_5$。在 (26) 中，空间移位彼此可交换，时间步在空间上为常值。因此交换 $T_1,T_2$ 无须移动 $T_4$，仍保持**有序**的 $T_5$。于是 $\mathcal U H_s\mathcal U=-H_s$、$\mathcal U P_s\mathcal U=I-P_s$、$\mathcal U Q\mathcal U=I-Q$。特别地，两秩都等于 $m$，§5.1 的单射遂为双射。这里只在边界族上使用这种空间对称性。

在平行端点取配对标架矩阵 $p^{(0)},q$，其顶楔为 $p_0,q_0$，并令 $p^{(s)}=K_s p^{(0)}$。生成元 $[\dot P_s,P_s]$ 在 $\mathcal U$ 共轭下不变，故 $K_s$ 与 $\mathcal U$ 对易，且 $\det K_s=1$。将两个标架各自补全，得到酉矩阵

$$
 A_s=[q,\mathcal U q]^\dagger[p^{(s)},\mathcal U p^{(s)}]
 =\begin{pmatrix}M_s&N_s\\N_s&M_s\end{pmatrix},
 \qquad M_s=q^\dagger p^{(s)},\qquad \det A_s=\det A_0 .
 \tag{32}
$$

因 $M_s$ 可逆，分块消元给出 $\det A_s=\det M_s\det(M_s-N_s M_s^{-1}N_s)$。第二个行列式所对应矩阵的逆，正是 $A_s^{-1}=A_s^\dagger$ 的右下块 $M_s^\dagger$。故 $\det M_s=\det A_0\,\overline{\det M_s}$。

在 $s=0$ 处，投影 $Q|_{P_0}$ 交织 $J$。其极分解的正因子行列式为正，酉因子将配对基送到配对基，故 $\det M_0>0$。这迫使 $\det A_0=1$。连续且不为零的 $\det M_s$ 因此沿全程均为正实数。在 $s=1$ 处，对 $q,p^{(1)}$ 作用 $F_0$ 得到原规范中的标架，由 (9) 恰有 $e_F=\sigma$。撤销零层上的规范选择仍保持 (18)。我们证明了

$$
 \mathcal D(y(1),z)>0
 \qquad ((y(1),z)\in\overline\Omega).
 \tag{33}
$$

此正号已包括局部希格斯相位和全部容许的绕圈输运。推导中没有把局部相位化为共同相位。

## 6. 完整概率律下的非零矩 {#sec-ou-strict-integration}

将满足 $0\le r<1$、$W_p(y(r),z)>0$ 的所有 $(r,z)$ 取闭包。此闭包紧致，对应的背景都在支撑中。由 (19)–(22)，它在 $1$ 处的纤维非空。由 (33)，连续函数 $\operatorname{Re}\mathcal D$ 在该纤维上的最小值严格为正。因此存在 $\eta>0$，使得 $r<1$ 充分接近一时，每个严格容许的补全均满足 $\operatorname{Re}\mathcal D(y(r),z)>\eta$。否则取收敛子列就与此最小值矛盾。这一步对固定的容许参数进行，无须估计容许体积收缩的速度。

在支撑外将 $W_p\mathcal D$ 延为零。因 $\mathcal D$ 在支撑上有界而 $W_p$ 在边界为零，延拓在整个紧乘积空间上连续。因此对上述 $r$ 有

$$
\begin{aligned}
 J_p(y)&=\int W_p(y,z)\mathcal D(y,z)\,d\lambda_{\rm hid}(z),\\
 \operatorname{Re}J_p(y(r))&\ge
 \eta\int W_p(y(r),z)\,d\lambda_{\rm hid}(z)>0
\end{aligned}
\tag{34}
$$

且 $J_p$ 连续。严格不等式来自 §4 的严格补全的一个开邻域及乘积参考测度的满支撑性。这里联合积分了全部隐藏方向和链，每个变量恰计一次，没有在 $r=1$ 处取条件概率。

两侧规范群可独立作用于 $y$。在零层取恒等变换即可将两侧作用延拓成一个全格规范变换。由此诱导的隐藏变量变换保持 Haar 与圆球均匀概率的乘积。由 (5)、(9) 和 (18) 得到 $J_p$ 的不变性。固定一个满足 (34) 的 $r<1$，以 $\mathcal O_\pm$ 表示 $y_\pm(r)$ 的紧半格规范轨道，在矩阵与方向上使用不变的乘积欧氏距离。于是 $\operatorname{Re}J_p$ 在 $\mathcal O_+\times\mathcal O_-$ 上严格为正。由紧致性，存在 $\epsilon>0$，使得两侧数据到各自轨道的距离都小于 $\epsilon$ 时该实部仍严格为正。令

$$
 f_\pm(y_\pm)=\big(1-\operatorname{dist}(y_\pm,\mathcal O_\pm)/\epsilon\big)_+ .
$$

这些连续规范不变系数的乘积在 $y(r)$ 的一个开邻域内严格为正。由 (18)、Fubini 定理和 $\lambda_{\rm vis}$ 的满支撑性，

$$
 \operatorname{Re}\mathcal I(f_- b_\circ R_\circ f_+)
 =\frac{2^{m-2}(c_2')^2}{Z_p}
 \int f_- f_+\operatorname{Re}J_p(y)\,d\lambda_{\rm vis}(y)>0 .
 \tag{35}
$$

在 (12) 中取 $F=\overline{f_-\circ\vartheta}$、$G=R_\circ f_+$。则 $\Theta F=f_-$，与 (35) 矛盾。这样就在两种判等约定下都排除了正性，也包括满足自身像条件的规范不变版本。积分始终使用正截断。只有可见数据的一族取值趋于边界，没有对概率律、幂次或归一化期望取极限。正号论证只用到 $p>0$，而取 (6) 的范围可在同一格盒上保留已有的玻色正性结论。

**交换两侧与平移时间原点。** 对反向选择，用 (15) 写成

$$
 k_2(z_\alpha(1)+k_1 x_\alpha(2))-k_1(z_\alpha(2)-k_1 x_\alpha(1))
 =c_2'x_\alpha(3)+c_1'x_\alpha(4).
 \tag{36}
$$

事实上两括号内的 $x_\alpha(0)$ 系数分别为 $k_1,k_2$，负时间两层的系数分别为 $(-k_2,-k_2)$ 与 $(-k_1,-k_2)$。取 (36) 中两个自旋分量的乘积作为像中共有的元素，并取第 $3$ 层逆序的行变量对。(18) 不变，故交换标量的角色即可使用 (35)。

平移 $l$ 层时，对玻色数据用通常的平移 $\tau_l$，在反周期覆盖格上用实带符号置换 $(S_l f)(\mathbf x,t)=f(\mathbf x,t-l)$。依定义代入即可交织四个移位，从而交织它们的有序逆乘积。对齐变换逐点平移，$S_l$ 与 $J$ 对易并将配对顶楔送至配对顶楔，再由唯一性交织 Kato 输运。因此 $\sigma(\tau_l u)=S_l\cdot\sigma(u)$，行变量按逆变换。方向、链和插入量同时平移时 (5) 与 (10) 不变。平移后的标量反射是 $t\mapsto2l-t$，遍及模五的全部剩余类。各情形均使用相应平移后的共有像元素。定理得证。

:::

## 7. 哪一种重构被排除了？ {#sec-ou-strict-comparison}

此障碍用到实际线性关系下同一个外代数内的乘法以及完整耦合积分。[1，§6] 和 [2，H.4.1] 讨论的 H.3.1 有序历史使用开放空间盒、双自旋壁和热核。其普通迹的伴随拼接未将该乘法等同于 (10)。插入宇称的闭合另有检验。[5] 的玻色耦合没有 (18) 中的行列式。在 [1，定理 2、(26)–(29)] 中，全体线性坐标丛的第二陈特征积分为 $15000$，而反射反转参数环面的定向。因此在指定邻域上，即使不要求正性，也不存在连续逐纤维的共轭线性反同构。这里没有假定严格半格偶代数的映射能推出这样的丛映射。

Kikukawa 和 Usui [6，§§II–IV] 取 $[-L+1,L]^4$、空间周期、时间反周期、反射 $t\mapsto1-t$，采用自由四轴算子 $D=(1+X/\sqrt{X^\dagger X})/2$，其中 $X=D_W-m$、$0<m\le1$。其核对带时间符号的像求和，期望按 $e^{+A}$ 归一化，手征基可选到 Jacobian 为一，反射复共轭并逆序，以 $\gamma_0$ 交换行列。对 $\widehat\gamma_5=\gamma_5(1-2D)$ 负手征列和 $\gamma_5$ 正手征行，他们保留 $\psi_{-\alpha_-},\bar\psi_{-\alpha_+}$，其中 $\alpha_-=3,4$、$\alpha_+=1,2$。其非对角收缩的论证将 $\psi_{-\alpha_+}$ 排除在可观测代数之外。(17) 需要列的两个自旋投影。该文 §V 的 Yukawa 推广不含 (5) 这种动力学规范场积分。

Lu 和 Shao [7，§§2、3.2、(2.12)、(3.11)–(3.22)] 区分受限的 $P_-\psi,\bar\psi P_+$ 和完整投影代数。他们在 $\mathbb Z^d$、$d=2,4$ 上的自由标准重叠算子取 $H_{\rm w}=\gamma_5(D_W-1)$、$D=1+\gamma_5\operatorname{sgn}H_{\rm w}$。其动量环面障碍针对保持关系的反线性对合，要求平移与反射复合下的协变性，并要求线性核相对于反射点指数衰减。有 $\mathrm U(1)$ 对称时须交换行列。在四维，去掉这一对称性后他们还排除了所述混合。他们不要求两个半代数恰好互换。这里 (12) 需要实际的半格像条件，无须对提升施加 Fourier 正则性。

Hsu [8，附录 F.5、定理 5、(F.14)–(F.20)] 使用两个格点反射面、偶数时间长度、时间反周期、任意空间自旋结构、固定格距和体积、零 Yukawa 耦合及零 theta 角。领圈宽度比例固定在 $(0,1/2)$。短程输运的归一化须有定义并满足 $C\epsilon<1/8$，同伦中用 $C_{\rm box}\epsilon<1/8$、$C_{\rm vol}\epsilon<1/2$ 保证投影与体积归一化。实的反射不变 Wilson–Higgs 测度带有格点截断及非负、取逆对称的元方格因子，在反射面数据固定后分解。希格斯场只进入这一玻色测度。

在 [8，F.5.1–2、(F.27)] 中，连续体算子 $P_A=\nabla_t+i\sigma_j\nabla_j$ 作用于 $(\mathbf{10}\oplus\overline{\mathbf5})^{\oplus3}$。行列式线丛的源截面保留零模，使用经投影的内部光滑涂抹、连续半侧系数及引理 19 允许的剖面极限。反射共轭系数、反转乘积次序，在法向坐标中将 $q,\bar q$ 送到反射剖面上的 $-\bar q_L,-q_L$，并在第二个反射面保留反周期负号。取标量时使用通常的 zeta–Quillen 度量和 Bismut–Freed 平行平凡化，参考处对弱双重态取第十二张量幂的正定向，对单态取正因子。所得未归一化正性不要求外尔算子或边界算子可逆，真空项的严格正性另需证明。这种领圈构造没有给出与 (9) 或投影格点代数的等同关系。

Liu [9，§§2、7、8] 在至少一个方向反周期的固定自旋环面上，在平凡 $SU(5)$ 丛的周期标架中预先指定光滑场，比较标准无质量重叠行列式（Wilson 质量参数为一、Craig 测度）与连续体平行标架中的行列式。格距趋于零时，定理 1、6 和 8(a) 假设连续体 Dirac 逆算子有界，另分别要求 $\mathcal W_0$ 界及指定的 Fourier 尾控制、$\mathcal W_3$ 界和 $\mathcal W_1$ 界。式 (2.2) 中的空间拉回在参考相位对应的约定下匹配手征性。定理 8(b) 对领圈情形下模的结论涉及固定有限 Fourier 支撑上的二次项系数。Wilson 隙不给出连续体逆算子界。这些比较没有对 (10) 作积分。

## 8. 对共同作用量问题的意义 {#sec-ou-strict-scope}

(17) 和 (35) 排除了固定热格盒上轻场的这种重构。像中缺少共有元素的较小映射、受限读出、其他乘法、其他自旋结构与体积，以及连续体理论，仍须分别研究。局部化的混合矩不给出积分后费米子真空项的符号，也不能保证它非零。这里未取零温极限或热力学极限。(5) 中的共同迹刚度是预先指定的。此证明没有选出作用量、截断、绝对尺度或真空。

与 [1，§7] 和 [10] 一样，输入的 RH 只规定非平凡零点满足临界线条件 $\rho=1/2+i\gamma_\rho$。按解析重数计数、孤立零点及显式公式中的估计各需独立前提。本证明没有使用 RH、算术时钟或新的核命题。(17) 具体区分了投影与取关系商后仍可读出的信息。它并未将此欧氏权重等同于基本共同作用量。

在单一主联络、不得事后拟合的要求下，四项物理要求全部保留，仍为 **4/4 MODEL, 0/4 first principles** [1，§7]。

1. 从同一作用量导出规范耦合、绝对质量单位、希格斯势与质量以及 $v/M_P\sim10^{-17}$ 的层级，包括连续体匹配、重粒子阈值、高圈和普朗克尺度引力修正。
2. 选出恰好三代相互作用的手征费米子，控制镜像退耦，并构造严格局域、规范不变且具有无倍增子连续极限的四维测度。
3. 在同一真空中导出可迁移的 Yukawa 矩阵、CKM 与 PMNS 混合、CP 规律和中微子质量算子，计入重扇区反馈。判定 $qqq\ell/M_P^2$ 等六维项的紫外系数是否在所有阶均为零，并预言质子寿命。
4. 从角亏和共同时钟负载导出四维洛伦兹时空中微分同胚协变的无质量螺旋度 $\pm2$ 传播及牛顿归一化。不预设宇宙视界，在控制电弱势和截断敏感性的同时，导出正的 $\Lambda_{\rm cos}\ell_P^2\sim10^{-122}$。

## 9. 文献与定位 {#sec-ou-strict-references}

1. 《Omega Unification》，[五步外尔场在闭半格上的反射障碍](https://github.com/the-omega-institute/trureturing-books/blob/60bbcc05ed46ebab7e841f44b9d9670564e59829/books/omega-unification/en/appendix-h-native-weyl-reflection-obstruction.md)，§§1–2、引理 1、(17)、(23)–(25)、§5 及 §§6–7。
2. 同书，[H.4.1–2、H.4.5–6](https://github.com/the-omega-institute/trureturing-books/blob/60bbcc05ed46ebab7e841f44b9d9670564e59829/books/omega-unification/en/appendix-h-h16-common-sources.md)，(2)–(3)、自由符号、零模插入和体积元的上循环。
3. 同书，[弱希格斯双重态与五步外尔行列式线丛](https://github.com/the-omega-institute/trureturing-books/blob/60bbcc05ed46ebab7e841f44b9d9670564e59829/books/omega-unification/en/appendix-h-native-higgs-weyl-line.md)，定理第 2 部分及证明 §§4–6。
4. 同书，[五步外尔行列式线丛上希格斯测度流的指数局域性](https://github.com/the-omega-institute/trureturing-books/blob/60bbcc05ed46ebab7e841f44b9d9670564e59829/books/omega-unification/en/appendix-h-native-higgs-current-locality.md)，§§1–7、(6)、(10)–(12)、(18)。
5. 同书，[具有一致五步 Wilson 隙并满足反射正性的规范场与希格斯场测度](https://github.com/the-omega-institute/trureturing-books/blob/60bbcc05ed46ebab7e841f44b9d9670564e59829/books/omega-unification/en/appendix-h-native-higgs-positive-weight.md)，定理 1、§§2.1–2.6。
6. Kikukawa 和 Usui，[Reflection Positivity of Free Overlap Fermions](https://arxiv.org/abs/1005.3751)，§§II–V。
7. Lu 和 Shao，[On reflection positivity of lattice chiral fermions](https://arxiv.org/html/2611.20084v1)，§§2、3.2。
8. Hsu，[The Standard Model on a finite bosonic lattice with continuum Weyl fermions](https://arxiv.org/html/2610.29019v2)，§1 及附录 F.5，特别是 F.5.1 和定理 5。
9. Liu，[Matching lattice and continuum chiral determinants at finite volume](https://arxiv.org/html/2611.16544v1)，§§2、7、8。
10. 《Omega Unification》，[§15.1 开篇的适用范围](https://github.com/the-omega-institute/trureturing-books/blob/0d97fd43ad1b1c1456cd8c820d0a4c759599349f/books/omega-unification/en/ch15-unified-verdict-and-open-roadmap.md#L1-L27)。
