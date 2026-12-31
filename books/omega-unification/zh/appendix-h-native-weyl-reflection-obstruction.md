# 五步外尔场在闭半格上的反射障碍 {#sec-ou-apph-native-weyl-reflection-obstruction}

在空间周期、时间反周期的 $5^4$ 格子上，[规范场与希格斯场](appendix-h-native-higgs-positive-weight.md)已经满足混合反射正性。加入同一背景上的五步轻外尔场、沿希格斯对齐路径选定的体积和全部源以后，含时间零层的两个闭半格还能给出正半定的反射形式吗？

**对[@thm-ou-apph-native-weyl-closed-half-obstruction] 所述的每个反射，答案都是否定的。** 设反射共轭线性、乘积反序，按几何反射作用于标量，把正半格的完整偶代数映满负半格的偶代数，并把固定层的偶代数送入两者的交集。若在规范不变偶部上满足相应条件，仅在该不变偶部上要求正性也有矛盾。结论适用于原局部权重的每一组容许截断和每个有限实幂 $p\ge63$。证明用一个时间零层的幂零元。正性迫使含它的一族矩全部消失。我们把所有穿面链积分掉，证明其中一个矩的实部严格为正。因此，原来的玻色正性与外尔体积的存在合在一起，仍不能给出这种粘合。

另有一个独立的障碍。在这个有限格子的正密度区域内，选取由连续四环面参数化的一族平坦背景。全部轻场的一次坐标丛的第二陈特征在该四环面上的积分为 $15000$。时间反射反转定向，使积分变号。由此排除[@thm-ou-apph-native-weyl-continuous-lift-obstruction] 所述的连续全场提升。闭半格的积分结论无需这种连续性，也不判定仅可测的提升本身是否存在。两者都没有排除把边界另作处理的重构。

## 1. 所检验的反射与结论 {#sec-ou-apph-native-weyl-reflection-results}

令 $X=(\mathbb Z/5)^3\times\mathbb Z/5$，时间代表元为 $0,\ldots,4$，$\vartheta(\mathbf x,t)=(\mathbf x,-t)$。记

$$
 X_+=\{t=0,1,2\},\qquad X_-=\{t=0,4,3\},\qquad X_0=\{t=0\}.
 \tag{1}
$$

玻色背景 $u=(U,n)$ 由有向链输运和单位希格斯列组成。反射取 $n_{\vartheta x},U_{\vartheta x,\vartheta y}$，反向取逆。对标量系数取 $\overline{f(\vartheta u)}$。每个半格可用其全部格点方向、两端都在其中的全部链，包括固定层内的链。共用数据只积一次。两侧都不能用 $2,3$ 层之间的链作系数。半格上的费米场取 §2 的实际投影场

$$
 \psi=p_F c,\qquad \bar\psi=\bar c q_F^\dagger,\qquad
 \psi\in P,\quad \bar\psi\in Q^* .
 \tag{2}
$$

这里的值域表示场所满足的线性约束。分量为奇元，行与列独立。$p_F,q_F$ 是局部正交归一标架。$\mathcal A_\pm$ 由半格上所有这些格点分量及有界复 Borel 半格系数生成，采用通常的外代数乘法。固定层同法给出 $\mathcal A_0$。用实际场代入后按几乎处处相等识别，也可用连续系数和支集上逐点相等。格点指读出位置，$P$ 本身可依赖全场。没有把 $P$ 截到半格、复制边界奇元或准许任意全场标量作半格系数。

::: {.theorem #thm-ou-apph-native-weyl-closed-half-obstruction title="积分后的闭半格障碍" status="written-proof" proof="pf-ou-apph-native-weyl-closed-half-obstruction" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/2367"}

取 [§2](#sec-ou-apph-native-weyl-reflection-sources) 的任意参数、正半径和指定相位。记 $\mathcal I$ 为式 (12) 的带源矩泛函。把 $\mathcal B_\pm$ 同时取为 $\mathcal A_\pm$ 的偶部，或同时取其规范不变偶部。设 $\Theta:\mathcal B_+\to\mathcal B_-$ 为共轭线性、反序乘法的满射，按上述几何反射作用于可用标量，把相应的固定层代数送入 $\mathcal B_+\cap\mathcal B_-$。则不可能有

$$
 B(F,F)\in[0,\infty)\quad(F\in\mathcal B_+),\qquad
 B(F,G)=\mathcal I((\Theta F)G).
 \tag{3}
$$

连续系数按支集上逐点相等、有界 Borel 系数按几乎处处相等，两种陈述各自成立。无需假设 $\Theta$ 在背景上连续、在函数空间上有界或满足 $\Theta^2=1$。[@thm-ou-apph-native-weyl-closed-half-obstruction] 排除的是式 (3) 的正性。若不要求正性，它并未排除仅可测的提升。

特别地，满足上述条件的局部线性自旋反射提升不能给出式 (3) 的正性。按上述方式作用于标量且互换两半的全代数分次反对合自动保持两半的交集，其偶部限制同样不能给出式 (3) 的正性。只检验规范不变量时，满射与固定层的像条件须在相应的不变偶部上成立。互换两半的规范等变互逆提升满足这一要求。将反射形式乘以任何非零常数仍不能得到正性。这里没有除以费米真空。

:::

[证明见 §§3–4](#pf-ou-apph-native-weyl-closed-half-obstruction)。

::: {.theorem #thm-ou-apph-native-weyl-continuous-lift-obstruction title="连续全场提升" status="written-proof" proof="pf-ou-apph-native-weyl-continuous-lift-obstruction" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 2" request="https://github.com/the-omega-institute/trureturing-requests/issues/2368"}

在正密度开集上，甚至仅在含 [§5](#sec-ou-apph-native-weyl-reflection-continuous-lift) 平坦背景参数四环面的反射不变邻域上，不存在覆盖 $\vartheta$ 的连续、逐纤维共轭线性外代数反同构，把所有轻场送到反射背景上的所有轻场。允许混合行、列、格点与种类，也允许一次项以上的修正。此结论无需半格条件或正性假设。它单独不能决定可测的半格检验。

:::

[证明见 §5](#pf-ou-apph-native-weyl-continuous-lift-obstruction)。

**自旋和源的约定。** 在覆盖格上用 $f(t+5)=-f(t)$，空间绕回为正。拉回 $f(-t)$ 在所选代表元上给出 $s(0)=1,\ s(1)=\cdots=s(4)=-1$ 乘反射值，$s(t)s(-t\bmod5)=1$。该拉回将时间步变成反射背景的逆时间步，将空间步变成反射背景的相应空间步，直接在覆盖格上代入即可。特别是 $4\to0$ 的负号在反向后由这次换标架补偿，$2\leftrightarrow3$ 只反向。第五步必须按原乘积逐因子变换。这里没有假定该乘积或其谱投影具有时间反射协变性。

在未投影的狄拉克分量上，通常的欧氏时间伴随把列、行分别送到 $s(t)(\bar\psi(\vartheta x)\gamma_4)^t$、$s(t)(\gamma_4\psi(\vartheta x))^t$，上标 $t$ 表示转置。$\gamma_4^2=1$，它厄米且与三个空间矩阵反对易，故伴随交换两次还原，用 $\gamma_4$ 共轭时法向矩阵保持、切向矩阵变号。该公式仅说明自旋约定。能否在投影关系下定义这样的交换本身就需证明。容许其他自旋标架及行列的线性混合。若逐点可逆的局部几何提升及其逆保持投影关系，且对每个闭半格，其系数均可在反射后的半格使用，则它把各半格送满另一半，固定点读出的像也同时属于两半。于是[@thm-ou-apph-native-weyl-closed-half-obstruction] 排除这种提升在偶部上的反射正性。对满足同样乘法、标量与像条件的更一般映射，结论相同。

具体地，奇元乘积在反射下反序，恢复原次序给出 $(-1)^{j(j-1)/2}$（$j$ 个奇元）。复数共轭。若独立奇坐标满足 $\Theta\theta=M\theta'$，对同为列向量的独立奇源取 $\Theta s=-M^{-t}s'$，其中 $M^{-t}=(M^t)^{-1}$。反序后把源移回左边的负号抵消这个负号，故 $\sum s_i\theta_i$ 变成 $\sum s'_i\theta'_i$。这说明共轭对偶约定，与普通线性换标架有别。定理只用偶元的反序和普通乘积。仅改变奇偶配对中奇部的符号或相位不能改变证明。若直接交换原列 $\phi_x=r_xn_x$，须有 $r_{\vartheta x}=r_x$。任意给定 $r_x>0$ 时反射方向等价于取 $r_x\phi_{\vartheta x}/r_{\vartheta x}$。

## 2. 同一权重下的源与体积 {#sec-ou-apph-native-weyl-reflection-sources}

本节沿用文献 [1–4] 的有限格结果。§§3–5 给出本文的推论及证明。

**玻色概率律。** 令 $V=\mathbb C^3,\ W=\mathbb C^2,\ D=V\oplus W$，取

$$
 G=G_6=S(U(3)\times U(2)),\qquad
 \mathcal R=D^*\oplus\Lambda^2D,\qquad R_{16}=\mathcal R\oplus\mathbf1.
 \tag{4}
$$

正链 $U_{xy}=(A_{xy},B_{xy})$ 从 $y=x+\hat\mu$ 输运到 $x$，$n_x\in S^3\subset W$。$k\in G^X$ 作用为 $k_xU_{xy}k_y^{-1},W(k_x)n_x$。基准概率 $\lambda$ 是正链的独立 Haar 概率与各点的独立圆球概率之积，保留全部相位。每个坐标方格只计一次。令

$$
\begin{aligned}
 \epsilon_\square&=\|\mathcal R(U_\square)-I\|_{\rm HS},&
 d_e&=\|n_x-B_{xy}n_y\|,\qquad \delta=\max_e d_e,\\
 L&=252,\quad u_0(s)=s-\log(1+s),\quad C=u_0(L),&
 w_p(s)&=(1-u_0(s)/C)_+^p,\\
 W_p&=\prod_\square w_p(L\epsilon_\square/a)\prod_e w_p(Ld_e/d),&
 d\mu_p&=W_p\,d\lambda/Z_p,\qquad Z_p=\int W_p\,d\lambda .
\end{aligned}
\tag{5}
$$

Hilbert–Schmidt 范数用未除维数的迹。写 $\theta_5=-\sum_{i=1}^4\theta_i$，五项的正弦均值为 $\bar s$，并令

$$
\begin{aligned}
 b_\theta&=61/40-\sum_{i=1}^5\cos\theta_i,\qquad
 h_\theta^2=b_\theta^2+\sum_{i=1}^5(\sin\theta_i-\bar s)^2,\qquad h_\theta\ge0,\\
 c_0&=\min_{\mathbb T^4} h_\theta,\quad 0<c_*\le c_0,\quad
 N=\lceil32\pi/c_*\rceil,\quad g_0=c_*/2,\\
 0&<a\le c_*/(48N),\quad 0<d\le g_0/8,\quad
 p=\alpha\beta,\qquad 0<\alpha,\beta<\infty .
\end{aligned}
\tag{6}
$$

文献 [4] 定理 1 给出 $1/1000<c_0\le1/40$，$0<Z_p<1$，$\Omega=\{W_p>0\}$ 恰由所有 $\epsilon_\square<a,\ d_e<d$ 定义，支集恰为 $\overline\Omega$。在截断处权重为零，达到等号的场须能同时由严格不等式逼近才在支集上。规范变换和坐标反射保持此律。支集含曲率与相对相位独立涨落的开集。规范裸作用量每方格在单位元沿厄米生成元 $Y$ 的 Hessian 为

$$
 \kappa_{\rm arc}\operatorname{Tr}_{\mathcal R}(Y^2)
 =4\kappa_{\rm arc}\operatorname{Tr}_D(Y^2),\qquad
 \kappa_{\rm arc}=\alpha L^2/(Ca^2).
 \tag{7}
$$

实际负对数密度再乘 $\beta$，二次系数是 Hessian 的一半，希格斯边项另计。文献 [4] 在边长至少五的周期矩形格上，对两个格点面的玻色检验给出全部 $p>0$，对两个格链面或一格点面一格链面给出 $p\ge63$，含端点与非整数幂。本文的混合障碍固定在式 (1)，采用后一个幂次范围。下文的非消去证明本身只用 $p>0$。

**轻场。** 在 $40000$ 维的 $\mathbb C^4\otimes\ell^2(X,R_{16})$ 上，以 $X_1,X_2,X_3$ 表示依 $x,y,z$ 排列的 Pauli 矩阵。取共同质量 $139/40$，惰性单态保留同质量的自由算子。文献 [1] [H.4.2](appendix-h-h16-common-sources.md) 的定义为

$$
\begin{aligned}
 (\gamma_1,\ldots,\gamma_4)&=(X_1\otimes I,X_2\otimes I,X_3\otimes X_1,X_3\otimes X_2),\\
 \chi&=\gamma_1\gamma_2\gamma_3\gamma_4,\qquad
 v_i=\gamma_i-\tfrac{1-1/\sqrt5}{4}\sum_{j=1}^4\gamma_j,\quad
 v_5=-\sum_{i=1}^4v_i,\\
 (T_i f)(x)&=\eta_i^{\mathbf1_{x_i=4}}R_{16}(U_i(x))f(x+\hat i),\quad
 \eta=(1,1,1,-1),\qquad T_5=(T_1T_2T_3T_4)^\dagger,\\
 H&=\tfrac{61}{40}\chi+\sum_{i=1}^5
 \left(\tfrac{\chi(v_i-I)}2\otimes T_i+\mathrm{h.c.}\right),\\
 \varepsilon&=\operatorname{sign}H,\qquad D_{\rm ov}=I+\chi\varepsilon,\qquad
 P=(I+\varepsilon)/2,\qquad Q=(I+\chi)/2,\\
 D_L&=q_F^\dagger D_{\rm ov}p_F=2q_F^\dagger p_F .
\end{aligned}
\tag{8}
$$

前四个 $v_i,T_i$ 的下标为 $1\le i\le4$。最后一式用 $\varepsilon P=P,\ Q\chi=Q$。$Q$ 秩为 $m=20000$，记 $n_P=\operatorname{rank}P$。所有自旋符号都随第五步的有序路径走，不进入式 (5)。端点规范矩阵在乘积内部相消，故式 (8) 按格点表示 $\rho$ 协变。

**体积。** 先按 $D^*,\Lambda^2D$ 取直和，再接固定自由单态。用以下文献 [2,3] 的截面，行列式取最高外幂，零维取 $\mathbb C$。令 $e_2=(0,1)^t$，

$$
\begin{aligned}
 S(z)&=\begin{pmatrix}\bar z_2&z_1\\-\bar z_1&z_2\end{pmatrix},
 \qquad a_x'=(I_3,S(n_x)^{-1}),\qquad F_0=\rho((a')^{-1}),\\
 B'&=S(n_x)^\dagger B_{xy}S(n_y),\\
 U'_s(xy)&=(A_{xy},\exp(s\log S(B'e_2))\operatorname{diag}(\det B',1)),
 \qquad 0\le s\le1 .
\end{aligned}
\tag{9}
$$

对两带荷块的最小绝对本征值 $\Delta$，文献 [4] 式 (13)–(14) 在支集上给出 $\Delta(U)>g_0,\ \delta\le d<1$，且

$$
 \min_s\Delta(U'_s)\ge\Delta(U)-b(\delta)>g_0-b(d)>0,\qquad
 b(v)=4v(1+\sqrt{1-v^2/4}) .
 \tag{10}
$$

$b$ 在 $[0,1]$ 递增，$0<v<1$ 时 $b(v)<8v$，故含 $8d=g_0$。$\delta=0$ 时路径恒定。这里使用主对数，路径本身无须留在概率支集。一般若只知 $\Delta=b(\delta)$，该下界不能保证有隙。零柱、反极点与路径闭隙均不在这里。自由单态由式 (6) 有隙。

在 $s=0$，各链属于

$$
 H_2=\{(A,\operatorname{diag}((\det A)^{-1},1)): A\in U(3)\}.
$$

写 $L_V=(\det V)^{-1},\ E=V\oplus L_V$，则 $D=E\oplus\mathbb C e_2$。物质反酉对合 $j_m$ 以厄米对偶交换 $E^*$ 与 $E\wedge e_2$，在对偶单态上取共轭，在 $\Lambda^2E$ 上由 $u\wedge j_m v=\langle v,u\rangle\operatorname{vol}_E$ 确定，内积第二位线性，体积按有序坐标轴取。另接自由单态的共轭。$J=(\gamma_2\gamma_4\,\mathrm{conj})\otimes j_m$ 满足 $J^2=-I$。互补二指标交换的符号为正，$\det E=1$，故 $j_m$ 与 $H_2$ 交换。自旋因子与各 $\gamma_i$ 交换。共同实绕回符号与共同质量遂保证 $J$ 保持 $P_0=P(U'_0)$ 和 $Q$。

取配对基 $u_1,Ju_1,\ldots$ 的单位楔积 $p_0,q_0$。这样的基存在，因为 $u\perp Ju$ 且正交补仍不变。配对基变换的非实本征值共轭成对，实本征空间为偶维，故行列式为一。记 $P_s=P(U'_s)$，令

$$
\begin{aligned}
 \dot K_s&=[\dot P_s,P_s]K_s,\quad K_0=I,\quad p_1=(\det K_{1|P_0})p_0,\\
 \mathscr L&=\det Q\otimes(\det P)^*,\qquad
 \sigma=F_0\cdot(q_0\otimes p_1^\vee),\qquad p_1^\vee(p_1)=1.
\end{aligned}
\tag{11}
$$

这里 $\det K_{1|P_0}$ 是到 $\det P_1$ 的诱导映射，$\vee$ 是复线性对偶。$K_s$ 酉且交织投影，由 $P_s\dot P_sP_s=0$ 及 $[[\dot P_s,P_s],P_s]=\dot P_s$ 得到。两带荷块合并后的秩为偶数，单态也为偶秩。固定单态用其自由配对体积，若另以常单位数记该固定体积，全部矩只同乘其逆。

文献 [2,3] 证明了这一[光滑单位截面](appendix-h-native-higgs-weyl-line.md)的规范等变性。具体说，对齐后的剩余格点变换在弱块上为 $\operatorname{diag}(\det W(k_x),1)$，它沿整条路径交织式 (9)，保持配对体积并交织输运。返回原标架即给等变性，含稳定子。采用 $\nabla\sigma=i j\sigma$ 时有

$$
 i j(A)=-\operatorname{Tr}(P_1F_0^\dagger(A F_0))
 -\int_0^1\operatorname{Tr}(P_s[\dot P_s,A P_s])\,ds ,
$$

其中 $A$ 是方向导数。文献 [3] 的曲率、含规范端点的回路恒等式和[指数局域的流响应](appendix-h-native-higgs-current-locality.md)在式 (10) 的余量下适用。它们没有给出反射。特别地，$\sigma(U,zn)=z^\kappa\sigma(U,n)$，$|z|=1$，其中 $\kappa=r_{\mathbf1}+r_{V\otimes L_V}-r_{L_V}-r_V$ 用带荷系统在平行端点各表示的正谱秩计算。自由附加块不贡献。固定共同相位保持流，场依赖的共同相位 $e^{i\xi}$ 增加 $\kappa\,d\xi$。即使 $\kappa=0$ 也不能略去一般方向变化或标架项。

**提取与积分。** 按先列后行的次序写 $\theta=(c_1,\ldots,c_{n_P},\bar c_1,\ldots,\bar c_m)^t$，令 $e_F=(\bigwedge q_F)\otimes(\bigwedge p_F)^\vee$。括号提取所示有序字的系数，线之比表示相对于分母单位的复坐标。定义

$$
\begin{aligned}
 \mathcal I_u(T)&=\frac{e_F}{\sigma(u)}
 [\theta_1\cdots\theta_{n_P+m}]\,
 e^{-\bar cD_Lc}T(u,p_Fc,\bar c q_F^\dagger),\\
 \mathcal I(T)&=\int\mathcal I_u(T)\,d\mu_p(u).
\end{aligned}
\tag{12}
$$

独立奇源放在左边，取 $T=\exp(\sum_i s_i\theta_i)$。按文献 [1] H.4.1 式 (2)–(3)，在乘 $e_F/\sigma$ 之前，$s_I^\uparrow$ 的系数为

$$
 (-1)^{|I|(|I|-1)/2}\operatorname{sgn}(I^c,I)
 [\theta_{I^c}^\uparrow]e^{-\bar cD_Lc}.
 \tag{13}
$$

这是将源左移并把两个递增列表并回原序的符号。由 $\theta=T_0\xi$ 得源行向量右乘 $T_0$。独立偶密度的两个有序块拼接时，第二块存活的源系数移过第一块还给出 $(-1)^{n_1n_2}$，$n_i$ 为块长。$m$ 个列行对改为先列后行给出 $(-1)^{m(m-1)/2}$。按 $Q_L,u_R^c,d_R^c,L_L,e_R^c,\nu^c$（维数 $6,3,3,2,1,1$）读出时把实际种类置换同时用于楔积和提取。格点源通过式 (2) 拉回，随场逆变。在每个纤维，全部格点读出张成一次对偶空间，故不会漏掉独立源方向。

在 $p_F\mapsto p_F A,\ q_F\mapsto q_F B$ 下，旧变量为 $A c_{\rm new},\bar c_{\rm new} B^\dagger$。代入后顶系数乘 $\det A/\det B$，$e_F$ 乘其逆。规范变换时令 $A_p=p_F(ku)^\dagger\rho(k)p_F(u)$，类似定义 $A_q$。列、行坐标变成 $A_p c,\bar c A_q^\dagger$。将新提取拉回旧坐标，得新系数为旧系数乘 $\det A_q/\det A_p$，恰为 $\rho(k)e_F(u)$ 在 $e_F(ku)$ 中的坐标。这与 $\sigma$ 的等变性一起给出带输运插入的规范下降。把截面实际改成 $e^{i\xi(u)}\sigma$ 则会使被积量乘 $e^{-i\xi(u)}$，本文没有作此改变。

在奇异值标架中若 $\ell=\operatorname{rank}D_L$，密度为 $\prod_{i=1}^{\ell}(1-\sigma_i\bar c_i c_i)$，$\sigma_i>0$。必须供齐全部 $n_P-\ell$ 个核列与 $m-\ell$ 个零行，其空间分别为 $P\cap\ker Q$ 和按伴随识别的 $Q\cap\ker P$。每一非零对要么同时插入，要么都由密度提供，按式 (13) 或直接重排取符号。最小次数为 $n_P+m-2\ell$，只插零方向时模为 $\prod_i\sigma_i$，空积为一。按种类，列数减行数须等于该种类的 $\operatorname{rank}P-\operatorname{rank}Q$。顶源在每个纤维均存活，真空只在 $n_P=m=\ell$ 时存活。总变量数为偶数，奇矩为零。谱隙只保证投影光滑及秩局部恒定。紧支集上可取有限个局部标架，$\|D_L\|\le2$，所有展开有限，故有界可测系数逐项可积，连续插入给出连续标量。用格点源即可在同一固定标签集上积分，独立标架源用式 (13) 逐图变换。全篇只用玻色 $Z_p$ 作概率归一化。

::: {.proof #pf-ou-apph-native-weyl-closed-half-obstruction}

以下论证见 Auric 与 Lexa《OMEGA 统一》[中文原文，定理 1](https://github.com/the-omega-institute/trureturing-books/blob/18687b24c77c4d6e488fd5c4dca66540c4964687/books/omega-unification/zh/appendix-h-native-weyl-reflection-obstruction.md#L28-L38)及[证明 §§3–4](https://github.com/the-omega-institute/trureturing-books/blob/18687b24c77c4d6e488fd5c4dca66540c4964687/books/omega-unification/zh/appendix-h-native-weyl-reflection-obstruction.md#L199-L415)。

## 3. 共用面强制的零矩 {#sec-ou-apph-native-weyl-reflection-vanishing}

**引理 1。** 若式 (3) 成立，$a_0\in\mathcal B_+$ 满足 $a_0^2=0$ 且 $b_0=\Theta a_0\in\mathcal B_+$，则

$$
 \mathcal I(H_- a_0 F_+)=0\qquad
 (H_-\in\mathcal B_-,\ F_+\in\mathcal B_+).
 \tag{14}
$$

事实上，对角非负由极化给出厄米性。对 $F+zG$ 的二次式取最小值得 Cauchy–Schwarz 不等式，若 $B(G,G)=0$，任意大小和相位的 $z$ 迫使交叉项为零。偶元交换且 $b_0^2=0$。令 $Y=b_0a_0F_+$，则

$$
 B(Y,Y)=\mathcal I((\Theta F_+) b_0(\Theta b_0)b_0a_0F_+)=0,
 \qquad B(a_0F_+,a_0F_+)=B(F_+,Y)=0 .
$$

再用一次零向量的正交性和满射性即得式 (14)。这里没有假定乘法在任何完备化上有界，也没有使用 $\Theta^2=1$。

在每点的 $Q$ 空间固定正交归一基 $q_x$，有 $32$ 列。以完全相同的指标次序定义

$$
 M(x)=\prod_{j=1}^{32}(q_x^\dagger\psi(x))_j
       \prod_{j=1}^{32}(\bar\psi(x)q_x)_j,\qquad
 M_0=\prod_{x\in X_0}M(x),\qquad
 M_\pm=\prod_{x\in X_\pm\setminus X_0}M(x) .
 \tag{15}
$$

换基的两个行列式互消，格点规范作用与 $Q$ 交换，也给出互逆行列式。故三个字均为规范不变偶元，$M_0^2=0$。取 $a_0=M_0$，[@thm-ou-apph-native-weyl-closed-half-obstruction] 的假设保证引理适用。若正性成立，对任意两个规范不变连续半格函数 $f_\pm$ 都应有

$$
 \int f_- f_+\,D(u)\,d\mu_p(u)=0,\qquad
 D(u)=\mathcal I_u(M_-M_0M_+).
 \tag{16}
$$

此处 $D(u)$ 是标量矩，区别于表示空间 $D$。将各行块移过其后的列块，交换符号均为 $(-1)^{32^2}=1$。取拼成的参考基 $q_*=\bigoplus_x q_x$，按上述格点次序排列。全部 $m$ 行已经用尽，密度只能取常数，若 $n_P\ne m$ 则顶系数为零。若 $n_P=m$，两列系数矩阵的行列式之积为

$$
 \det(q_*^\dagger p_F)\det(q_F^\dagger q_*)=\det(q_F^\dagger p_F),
 \qquad D(u)=\frac{e_F}{\sigma(u)}\det(q_F^\dagger p_F).
 \tag{17}
$$

这里第一因子来自列场，第二因子来自行场。作为符号核对，$-\bar c_i c_j=c_j\bar c_i$，故方阵真空提取为 $(-1)^{m(m-1)/2}2^m D(u)=2^mD(u)$。式 (16) 仍是带两个独立半格系数的费米字检验。某一背景上的非零值还不能否定它。

## 4. 穿面链积分后仍有非零矩 {#sec-ou-apph-native-weyl-reflection-integration}

写 $y=(y_+,y_-)$ 表示两侧可见的玻色数据，两份固定层相同。令 $\Sigma=(\mathbb Z/5)^3$，$k_x$ 表示从 $(x,2)$ 输运到 $(x,3)$ 的链，故为正向时间链的逆。下文 $x\in\Sigma$。记 $dk$ 为 $G^\Sigma$ 上的乘积 Haar 概率。只在这一节以 $u=(y,k)$ 记完整背景。目标是找到一对半格函数使式 (16) 左端实部为正。

### 4.1 截断等号所容许的输运 {#sec-ou-apph-native-weyl-reflection-transports}

对 $0\le r\le1$ 选取可见数据 $y(r)$。除第 $3$ 层外，空间链全为单位元。第 $3$ 层三个方向都取同一输运

$$
 C_r=(\operatorname{diag}(e^{i\omega_r},e^{-i\omega_r},1),I_2),\qquad
 \omega_r=2\arcsin(ra/(4\sqrt2)).
 \tag{18}
$$

全部可见时间链取单位元。令 $\tau=2\arcsin(d/2)$。所有方向为 $e_2$，唯有第 $3$ 层的 $x_1=(0,0,0),x_2=(2,0,0)$ 分别为 $e^{ir\tau}e_2,e^{-ir\tau}e_2$。这两点不相邻。$\mathcal R(C_r)$ 有八个非平凡相位槽（对偶两个、外平方六个），故 $\|\mathcal R(C_r)-I\|_{\rm HS}=ra$。取所有 $k_x=h\in H_2$ 时，空间方格平坦，跨 $2,3$ 或 $3,4$ 的方格误差为 $ra$，其余为零。所有边误差至多 $2\sin(r\tau/2)$。因此 $r<1$ 时这些背景在 $\Omega$ 内，$r=1$ 时在支集上。末端权重为零。

**引理 2。** 在 $y(1)$ 上只要求各误差不超过截断，可能的穿面数据就恰为 $k_x=h\in H_2$，与 $x$ 无关。

设 $A=\mathcal R(C_1),\ S_x=\mathcal R(k_x)$。每个横向边 $x\to x+\hat i$ 的穿面方格为 $C_1 k_{x+\hat i}k_x^{-1}$，至多差共轭或取逆。由酉不变性，

$$
 \|A S_{x+\hat i}-S_x\|_{\rm HS}^2\le a^2 .
 \tag{19}
$$

在 $A$ 的本征基中看 $S_x$ 的第 $j$ 行向量 $v_j(x)$。可固定右侧基，左侧乘同一换基矩阵，故每行长度为一。令 $\lambda_j$ 为相应本征值。对空间作酉离散 Fourier 变换，式 (19) 左端对 $x,i$ 求和得

$$
 \sum_{j,\ell}\|\widehat v_j(\ell)\|^2
 \sum_{i=1}^3|\lambda_j e^{2\pi i\ell_i/5}-1|^2
 \ \ge\ 3|\Sigma|\sum_j|\lambda_j-1|^2=3|\Sigma|a^2 .
 \tag{20}
$$

确实，式 (6) 给 $a\le c_*^2/(1536\pi)<10^{-6}$，故 $|\arg\lambda_j|\le\omega_1<\pi/5$。各项到 $1$ 的弦长在相应方向的零频率唯一最小，且 $\sum_\ell\|\widehat v_j(\ell)\|^2=|\Sigma|$。式 (19) 的上界之和恰与式 (20) 右端相同，迫使每行只有零频率。$D^*$ 忠实，故对所有点都有同一个 $k_x=h\in G$。

令 $v=W(h)e_2$。两个特殊点的穿面边要求 $\|v-e^{\pm i\tau}e_2\|\le d$。平方后相加给出 $\cos\tau\,\operatorname{Re}\langle e_2,v\rangle\ge\cos\tau$。由 $d<1$ 知 $\cos\tau=1-d^2/2>0$，而 $v$ 为单位向量，所以 $v=e_2$。反向包含已由式 (18) 后的直接计算证明。

### 4.2 原相位下的符号与严格性 {#sec-ou-apph-native-weyl-reflection-sign}

**引理 3。** 以 $\underline h$ 表示常穿面链。对每个 $h\in H_2$，$D(y(1),\underline h)$ 是非负实数，在 $h=1$ 时严格为正。

所有实际链均在 $H_2$，但两个希格斯相位仍在。写 $n_x=e^{i\psi_x}e_2$，此处 $\psi_x$ 是实角，取值 $0,\tau,-\tau$。置

$$
 a_s(x)=(I_3,\operatorname{diag}(e^{is\psi_x},e^{-is\psi_x})),\qquad
 \rho(a_s)=e^{sX_\psi}.
$$

因 $|\psi_y-\psi_x|<\pi$，式 (9) 的 $S(B'e_2)$ 正是对角元 $e^{\pm i(\psi_x-\psi_y)}$ 的矩阵。故 $U'_s=a_s\cdot U$，$P_s=e^{sX_\psi}Pe^{-sX_\psi}$，$F_0=e^{-X_\psi}$。在随动标架 $e^{sX_\psi}p_F$ 中，行列式联络的系数为 $\operatorname{Tr}(P X_\psi)$。确实，标架导数左乘其伴随再取迹就是该数，Kato 标架的相同表达式为零，因为 $P_s[\dot P_s,P_s]P_s=0$。两标架间换基行列式的对数导数遂为两系数之差。因此

$$
\begin{aligned}
 p_1&=e^{-\operatorname{Tr}(P X_\psi)}
       (\bigwedge e^{X_\psi})p_0,\\
 \sigma&=e^{\operatorname{Tr}((P-Q)X_\psi)}q_0\otimes p_0^\vee
       =q_0\otimes p_0^\vee .
\end{aligned}
\tag{21}
$$

最后一步用实际链在每层的空间平移不变性。空间周期且时间符号与空间无关，故有序第五步也与空间平移交换，$P,Q$ 的格点对角块在同一层相同。$X_\psi$ 是各点的同一个生成元乘 $\psi_x$，而每层的角和为零。这是对原截面的计算，没有用共同相位定律代替局部相位。

$H_2\simeq U(3)$ 道路连通（对角化后逐个改变本征角）。先改变 $h$ 到单位元，再把 $r$ 从一减到零，式 (10) 保持有隙，故 $P$ 与自由点同秩 $m$。在配对标架下，式 (17) 是 $Q|_P$ 的行列式。此映射与 $J$ 交织。奇异时行列式为零，非奇异时极分解的正因子行列式严格为正，酉因子也与 $J$ 交织，在配对基中行列式为一。故得非负性。

为证严格性，先记单位链下的算子为 $H_f,P_f$。动量满足 $e^{5i\theta_i}=\eta_i$，符号为 $\chi(b_\theta+i f_\theta)$，$f_\theta=\sum_i v_i\sin\theta_i$。五向量的 Gram 矩阵为 $(\delta_{ij}-1/5)$，故 $|f_\theta|^2=h_\theta^2-b_\theta^2$，这里用 Clifford 系数的欧氏范数。该符号无迹、平方为 $h_\theta^2 I$，每个动量有两个正本征值。按文献 [1] H.4.2，$f_\theta=0$ 要求五个正弦相等。若将角写为 $w$ 或 $\pi-w$，$|w|\le\pi/2$，后者有 $j$ 个，则

$$
 (5-2j)w+j\pi=0\bmod 2\pi,\qquad
 \sum_i\cos\theta_i=(5-2j)\cos w .
 \tag{22}
$$

$j\ge2$ 时和至多为一，$j=1$ 时为 $3/2$。只有 $j=0$ 且 $w=0,\pm2\pi/5$ 时 $b_\theta<0$。它们都不服从时间反周期条件。故 $f_\theta=0$ 时 $b_\theta\ge1/40$。若正弦不全相同，由于每个角均为 $\pi/5$ 的整数倍，两个不同正弦至少相差 $1/4$。正值仅有 $\sin(\pi/5)\in(1/2,3/5)$ 和 $\sin(2\pi/5)>\sqrt3/2$，前者用 $\sin^2(\pi/5)=(5-\sqrt5)/8$。这两项到均值的平方差之和至少是差值平方的一半，故 $|f_\theta|\ge1/(4\sqrt2)>1/6$。

因此 $\min|H_f|\ge1/40$。由 $\{H_f,\chi\}=2b_\theta I$ 在各动量正空间压缩得

$$
 P_fQP_f=\tfrac12(1+b_\theta/h_\theta)P_f,\qquad
 \|Qv\|\ge\|v\|/84\quad(v\in P_f).
 \tag{23}
$$

第一式逐动量理解。$f_\theta=0$ 时系数为一，否则系数至少为 $|f_\theta|^2/(4h_\theta^2)$，而 $h_\theta\le261/40<7$。后一个上界来自每个正反跃迁对的范数至多一。左乘 $\chi$ 后在 $v_i$ 的本征值 $\lambda=\pm2/\sqrt5$ 上，两个系数的绝对值之和为一，所以改变一个步的算子范数也控制相应跃迁对的变化。

取 $h=1,r=1$。三个空间步各改变至多 $a$，时间步不变，第五步按序逐项替换改变至多 $3a$，故 $\|H-H_f\|\le6a$。令 $R_f=I-P_f$，$T=R_f|_P$，$A=-H_f|_{R_f}$，$B=H|_P$。则

$$
 AT+TB=R_f(H-H_f)|_P,\qquad
 T=\int_0^\infty e^{-sA} R_f(H-H_f)|_P e^{-sB}\,ds .
$$

第二式由求导 $e^{-sA}Te^{-sB}$ 得到，$A\ge I/40,\ B>0$ 使无穷远项为零。因此 $\|T\|\le240a<1/1000$。每个 $P$ 中的单位向量 $v$ 满足

$$
 \|Qv\|\ge (1-\|T\|)/84-\|T\|>0 .
$$

等秩给出双射，从而证明引理 3。全周期自由零模没有用于推断反周期积分的符号。

### 4.3 从等号场到正测度的两个半格检验 {#sec-ou-apph-native-weyl-reflection-half-tests}

由引理 3、连续性和 Haar 概率的全支性，

$$
 d_*=\int_{H_2}D(y(1),\underline h)\,dh>0 .
$$

对固定 $y(r)$，同时把每个 $k_x$ 右乘同一个 $h\in H_2$ 保持 $dk$ 与 $W_p$。事实上第 $2$ 层的空间链为单位元，故穿面方格只用 $k_{x+\hat i}k_x^{-1}$，而穿面边只用 $W(k_x)e_2$。所有其余因子均与 $k$ 无关。此对称性只用于平均权重下的矩，不要求 $D$ 本身不变。

在紧集 $\mathcal C=\overline{\{(r,k):0\le r<1,\ W_p(y(r),k)>0\}}$ 上定义

$$
 \overline D(r,k)=\int_{H_2}D(y(r),k\underline h)\,dh .
$$

该集在右乘下不变，所涉背景都在支集上，故积分连续。引理 2 表明 $\mathcal C$ 的 $r=1$ 纤维仅有常 $H_2$ 链。左平移 Haar 概率给出其上 $\overline D=d_*$。由紧性，当 $r<1$ 充分接近一时，所有容许 $k$ 上都有 $\operatorname{Re}\overline D(r,k)>d_*/2$。否则有反例子列收敛到末端纤维，与连续性矛盾。因此若

$$
 J_p(y)=\int W_p(y,k)D(y,k)\,dk ,
$$

则 Fubini 定理和共同右乘给出

$$
 \operatorname{Re}J_p(y(r))
 =\int W_p(y(r),k)\operatorname{Re}\overline D(r,k)\,dk
 \ \ge\ \tfrac{d_*}{2}\int W_p(y(r),k)\,dk>0 .
 \tag{24}
$$

零权重点的乘积规定为零。末项严格为正，因为单位穿面链及其某开邻域满足严格截断。没有用零密度纤维作条件概率，也没有除以一个趋零的积分。式 (24) 在原有限幂次成立。

在全背景空间上把 $W_pD$ 在支集外补零，所得函数连续。理由是 $D$ 在支集上连续有界，支集边界处 $W_p=0$。因此 $J_p$ 连续。全格规范变换在穿面链上给出独立的左右平移，式 (12) 和式 (15) 给出矩的不变性，所以 $J_p$ 在可见数据的规范轨道上恒定。固定一个满足式 (24) 的 $r<1$，令 $\mathcal O_\pm$ 为 $y_\pm(r)$ 在各自半格规范群下的紧轨道。

若两个半格的数据分别在这两个轨道内且固定层相同，它们来自一个全格规范变换。确实，两个变换在固定层上的相对变换稳定单位空间链和 $e_2$。由固定层连通性它为常数 $h\in H_2$。正半格的原数据全为单位链和 $e_2$，故可在正半格上将其变换右乘适当的常 $h$ 以匹配负半格，正半格像不变。两变换遂可粘合。由此，所有这种相容数据上 $\operatorname{Re}J_p$ 取同一正值。

在两个半格取规范不变距离，例如各链矩阵与方向的欧氏乘积距离。可见相容数据空间紧，故存在 $\epsilon>0$，使两半分别距 $\mathcal O_\pm$ 小于 $\epsilon$ 时 $\operatorname{Re}J_p>0$。否则取距离趋零的收敛子列即可反驳上段。取

$$
 f_\pm(y_\pm)=\big(1-\operatorname{dist}(y_\pm,\mathcal O_\pm)/\epsilon\big)_+ .
$$

它们是允许的规范不变连续系数。乘积在 $y(r)$ 的开邻域严格为正。用只计一次固定层的可见乘积概率 $\lambda_{\rm vis}$，有

$$
 \operatorname{Re}\mathcal I(f_-M_- M_0 f_+M_+)
 =Z_p^{-1}\int f_- f_+\,\operatorname{Re}J_p\,d\lambda_{\rm vis}>0 .
 \tag{25}
$$

严格性来自可见乘积概率的全支性。所有穿面链都在式 (24) 中共同积分，每条只积一次。邻域允许规范与希格斯涨落，不是固定背景上的检验。式 (25) 与式 (14) 矛盾，证明了[@thm-ou-apph-native-weyl-closed-half-obstruction]。若乘非零常数，引理 1 仍迫使同一矩为零，矛盾不变。事实上只要 $M_0$ 的像可在正半格使用，且 $f_-M_-$ 在像内，论证便成立。它还适用于先在格点标签的自由外代数上反射、再代入式 (2) 的检验，只要上述乘法和像条件在标签上成立，因为式 (12) 给出的正性假设可以直接拉回标签代数。

可将检验限制在至多四个正半格多项式的线性张成中。取

$$
 F=f_+M_+,\qquad A=M_0F,\qquad Y=(\Theta M_0)A,\qquad
 V_-\in\mathcal B_+,\quad \Theta V_-=f_-M_- .
$$

任取一个这样的原像。若 $B(A,A)\ne0$，则 $B(Y,Y)=0$ 与 $B(F,Y)=B(A,A)$ 已使 $F,Y$ 的张成上不可能正半定。若 $B(A,A)=0$，则式 (25) 给出 $B(V_-,A)\ne0$，故在 $V_-,A$ 的张成上失败。两种情形均只用原代数内的偶检验。

**推论（同一格子的所有时间反射）。** [@thm-ou-apph-native-weyl-closed-half-obstruction] 对任意 $t\mapsto b-t\bmod5$ 和任一正半格成立。先交换两半。式 (25) 只交换偶因子 $f_-M_-$ 与 $f_+M_+$，不改变矩，引理 1 可从另一侧使用。再把原点平移 $\ell$ 层。记 $\tau_\ell$ 为玻色场的普通平移，自旋场则按反周期延拓取 $(S_\ell f)(\mathbf x,t)=f(\mathbf x,t-\ell)$。这是实带符号置换。逐步代入给出

$$
 T_i(\tau_\ell U)=S_\ell T_i(U)S_\ell^{-1}\quad(1\le i\le5),\qquad
 \sigma(\tau_\ell u)=S_\ell\cdot\sigma(u).
$$

第一式对前四步在覆盖格上成立，第五步由有序乘积与酉性得到。第二式因为对齐逐点平移，$S_\ell$ 与 $J$ 交换，故保持配对楔积，并由微分方程的唯一性交织 Kato 输运。行按逆矩阵变换。因此式 (12) 对同时平移的场与插入不变，式 (5) 也平移不变。闭半代数和共用代数随之平移，反射变为 $t\mapsto2\ell-t$。模五的 $2\ell$ 遍历全部 $b$。正半径仍只作方向的参数，若直接反射原柱则对相应的反射要求半径对称。

:::

::: {.proof #pf-ou-apph-native-weyl-continuous-lift-obstruction}

以下论证见 Auric 与 Lexa《OMEGA 统一》[中文原文，定理 2](https://github.com/the-omega-institute/trureturing-books/blob/18687b24c77c4d6e488fd5c4dca66540c4964687/books/omega-unification/zh/appendix-h-native-weyl-reflection-obstruction.md#L40)及[证明 §5](https://github.com/the-omega-institute/trureturing-books/blob/18687b24c77c4d6e488fd5c4dca66540c4964687/books/omega-unification/zh/appendix-h-native-weyl-reflection-obstruction.md#L417-L480)。

## 5. 连续全场提升的独立障碍 {#sec-ou-apph-native-weyl-reflection-continuous-lift}

考虑四个独立的 $z_i=e^{i\varphi_i}$，在每一点取 $n=e_2$，在方向 $i$ 的每条正链上取

$$
 U_i=(\operatorname{diag}(z_i,1,1),\operatorname{diag}(z_i^{-1},1)).
 \tag{26}
$$

各链彼此交换并保持 $e_2$，故所有 $\epsilon_\square$ 和 $d_e$ 均为零。固定这个 $5^4$ 格子，让各 $\varphi_i$ 在 $\mathbb R/2\pi\mathbb Z$ 上连续变化，便在 $\Omega$ 内得到按 $d\varphi_1\cdots d\varphi_4$ 定向的背景参数四环面。这里保留格点标架，不按规范等价约化参数。反射诱导 $\iota(z)=(z_1,z_2,z_3,z_4^{-1})$，次数为 $-1$。$D$ 的权为 $1,-1,0,0,0$。在 $D^*$ 中各有一个非零正负权，在外平方中各有三个，故 $R_{16}$ 的权 $1,-1,0$ 的重数依次为 $4,4,8$。

每个权 $q$ 和每个反周期时间、周期空间的 Fourier 模 $k$ 都在与参数无关的基中给出 $\theta_i=k_i+q\varphi_i$。第五角仍为负和。引入

$$
\begin{aligned}
 \Gamma&=(i\chi\gamma_1,i\chi\gamma_2,i\chi\gamma_3,i\chi\gamma_4,\chi),\\
 V_0&=I-(1-1/\sqrt5)\mathbf1\mathbf1^t/4,\qquad
 f=V_0(\sin\theta_i-\sin\theta_5)_{i=1}^4,\\
 \nu(\theta)&=(f,b_\theta)/h_\theta\in S^4,\qquad
 \Pi(\theta)=(I+\nu\cdot\Gamma)/2 .
\end{aligned}
\tag{27}
$$

$f$ 是 §4 的 Clifford 系数向量。由式 (8)，$\Pi$ 正是此模的正谱投影。以外法向优先定向 $S^4$。式 (22) 给出南极的全部原像，恰为四个角同取 $w=0,2\pi/5,-2\pi/5$ 的三点。各点前四个球坐标的导数为

$$
 \frac{\cos w}{|b_\theta|}V_0(I+\mathbf1\mathbf1^t).
$$

行列式严格为正。南极的这四坐标与球面定向相反，故南极为正则值，$\deg\nu=-3$。

以下写 $\operatorname{ch}_2$ 表示陈特征的四次分量。对酉联络曲率 $\mathcal F$ 取 $\operatorname{ch}_2=-\operatorname{Tr}(\mathcal F^2)/(8\pi^2)$，微分形式乘法含外积。对投影联络 $\Pi\,d$，由 $\Pi d\Pi\Pi=0$ 及 $d\Pi$ 交换像与正交补得 $\operatorname{Tr}\mathcal F^2=\operatorname{Tr}\Pi(d\Pi)^4$。五个 $\Gamma$ 两两反对易，平方为一，有序乘积为 $I$。四个不同矩阵的积与余下矩阵只差符号，迹为零。展开时若含 $\nu$ 的指标与四个微分指标之一相同，余下三个不同矩阵的积也无迹（与未用矩阵反对易）。所以

$$
\begin{aligned}
 \operatorname{Tr}\Pi(d\Pi)^4
 &=\tfrac4{32}\sum_{a,b,c,d,e}\epsilon_{abcde}
 \nu_a\,d\nu_b\,d\nu_c\,d\nu_d\,d\nu_e
 =3\nu^*\operatorname{vol}_{S^4},\\
 \int_{\mathbb T^4}\operatorname{ch}_2(\Pi)
 &=-\tfrac3{8\pi^2}(-3)\operatorname{vol}(S^4)=3 .
\end{aligned}
\tag{28}
$$

这里用正则值计数的次数积分公式及单位四球面的面积 $8\pi^2/3$。对 $5^4=625$ 个离散 Fourier 模中的每一个，每个非零权都给出从背景四环面到式 (28) 角四环面的映射 $\varphi\mapsto k+q\varphi$，次数为 $q^4=1$，零权给常投影。在背景四环面上积分并把各模的贡献相加，得

$$
 \int_{\mathbb T^4}\operatorname{ch}_2(P)=625\cdot8\cdot3=15000 .
 \tag{29}
$$

说明这个数对所需同构的不变性。直和用分块联络，迹相加。对偶曲率为负转置，四次分量不变。厄米度量把共轭丛线性识别为对偶丛。改变联络时沿仿射路径 $\nabla_s$，有 $\partial_s\mathcal F_s=d_{\nabla_s}\dot\nabla_s$ 和 $d_{\nabla_s}\mathcal F_s=0$（在局部展开 $\mathcal F=dA+A^2$ 即得）。故迹平方的导数为 $2d\operatorname{Tr}(\dot\nabla_s\mathcal F_s)$，闭环面上积分为零。光滑同构可拉回联络，连续同构也足够。把它先在源丛正交补上补零，依托平凡环境丛把矩阵元周期光滑化，再用两端光滑投影压回。由紧性，原同构在源丛上的最小奇异值有正下界，一致逼近保持可逆性。

纤维外代数中所有正次数之和构成幂零元理想 $\mathfrak n$，因为常数项非零者可逆，正次数元的高次幂为零。反同构保持 $\mathfrak n$ 及其平方。因此即使允许高次项，也诱导一次坐标丛

$$
 \mathcal E=\mathfrak n/\mathfrak n^2=P^*\oplus Q
$$

上的共轭线性同构，等价于 $\overline{\mathcal E}\simeq\iota^*\mathcal E$。$Q$ 恒定，式 (29) 使左端积分为 $15000$，右端因定向反转为 $-15000$，矛盾。若连续的映射与逆映射仅被要求几乎处处满足乘法与互逆恒等式，也得到同一结论。局部标架下各恒等式连续，正密度开集的每个非空开子集都有正测度，故恒等式处处成立。仅有几乎处处可逆而无连续逆或连续对合恒等式时不能这样推断。至此[@thm-ou-apph-native-weyl-continuous-lift-obstruction] 得证。

这个计算在背景参数空间上进行。所有平移后的时间反射在式 (26) 上仍诱导同一个 $\iota$，故[@thm-ou-apph-native-weyl-continuous-lift-obstruction] 同样适用。行列式线的单位截面只平凡化一条线，不能消去式 (29)。平坦族本身可能是零测集，所以[@thm-ou-apph-native-weyl-closed-half-obstruction] 另需式 (24)–(25) 的证明。

:::

## 6. 与已有反射结论的关系 {#sec-ou-apph-native-weyl-reflection-comparison}

**格点代数。** 文献 [5] H.3.1 用开空间盒、双自旋壁、热核与有序半历史。普通热迹按伴随反序粘合成平方范数，插入奇偶性的周期闭合则可能变号。这里的固定层奇元由两侧在同一个外代数中相乘。H.3.2 删去空间绕回后拉回的壁标量及其规范特征没有给出式 (12) 的全源恒等式。H.4 的线性源乘积分解和种类选择规则也没有把有序历史变为这里的半格乘法。文献 [4] 式 (21)–(23) 对玻色系数把整层穿面链的平均化成内积，那里的被积量没有式 (17)。

Kikukawa 与 Usui [6] §§II–IV 取 $[-L+1,L]^4$、反周期时间、周期空间和链反射 $t\mapsto1-t$，正时间与非正时间不共用格点。自由算子为 $D=\tfrac12(1+X/\sqrt{X^\dagger X})$，$X=D_W-m$ 使用四坐标 Wilson 步，$0<m\le1$。有限体积核按时间反周期符号求像和。其归一化 Berezin 期望用 $e^{+A}$，反射共轭系数、反序并用 $\gamma_0$ 交换行列。外尔列按 $\widehat\gamma_5=\gamma_5(1-2D)$ 取负手征，行按 $\gamma_5$ 取正手征。手征基可选得分解测度时的雅可比为一。正时间检验只用 $\psi_{-\alpha_-}$ 与 $\bar\psi_{-\alpha_+}$ 生成的多项式（$\alpha_-=3,4$，$\alpha_+=1,2$），由相应非对角收缩归到自由狄拉克正性。这里排除了 $\psi_{-\alpha_+}$。§V 的手征 Yukawa 模型无动力学规范场。该文没有对式 (5)、(8)、(11) 的规范积分给出这种跨面谱分解。

Lu 与 Shao [7] §§2、3.2，特别是式 (2.12)、(3.11)–(3.22)，区分 $q=P_-\psi,\ \bar q=\bar\psi P_+$ 与完整投影外尔代数。其自由标准重叠算子在无限格 $\mathbb Z^d$（$d=2,4$）上取 $H_{\rm w}=\gamma_5(D_W-1)$、$D=1+\gamma_5\operatorname{sgn}H_{\rm w}$，列取 $\operatorname{sgn}H_{\rm w}$ 的正空间，行取固定正手征。所考察的反线性对合保持这些关系，对与反射复合的平移协变，且线性场核从反射点起指数衰减，无须精确互换半代数。要求与 $U(1)$ 交换时，对合须交换行列，两种维数下均有动量丛障碍。四维还可去掉此要求，让行列混合。链反射多出的 Fourier 相位不改变格点反射的障碍。受限读出的正性与此相容。

文献 [7] 的连续底空间是无限格的 Brillouin 环面。式 (26)–(29) 的底空间是固定有限格子上由链相位扫出的连续背景四环面，无须取无限体积极限或估计局域尾部。由此排除的是[@thm-ou-apph-native-weyl-continuous-lift-obstruction] 的连续全场提升。[@thm-ou-apph-native-weyl-closed-half-obstruction] 对闭半格正性的否定另依赖共用层和式 (25)。

**Hsu 的格点反射。** 文献 [8] §1、附录 F.5 定理 5 和式 (F.14)–(F.20) 固定格距和体积，在时间长度为偶数的有限周期格上过两个格点面反射。费米子在时间方向反周期，空间自旋结构任意。取零 Yukawa 耦合、零 $\theta$ 角和固定的 $0<\delta_{\rm c}<1/2$。命题 7 的短程复制权重精确再现输入链输运，在各格点面附近给出乘积领圈。时间领圈内 $A_t=0$，切向联络与时间无关，完全由该层空间链决定。

标准模型链与希格斯变量的玻色测度使用实的反射不变 Wilson–Higgs 作用量、逐点希格斯截断和满足 $w_\epsilon(U^{-1})=w_\epsilon(U)\ge0$ 的面元因子。其紧支集在共同容许域内。按 F.5.1 的记号，要求短程输运的归一化有定义，取 $C\epsilon<1/8$，对命题 7 的同伦还取 $C_{\rm box}\epsilon<1/8$、$C_{\rm vol}\epsilon<1/2$。这些界保证式 (F.16) 的谱隙分离出秩五投影，体积向量的归一化分母非零，并不要求外尔算子或边界算子可逆。固定两面上的空间链和希格斯变量 $b$ 后，式 (F.18) 把测度分成 $d\rho(b)d\nu_b(x)d\nu_b(y)$，各因子均非负，两个半格测度互为反射。希格斯场只进入玻色测度。

在重构的四环面联络上，连续外尔算子 $P_A=\nabla_t+i\sigma_j\nabla_j$ 作用于 $R=(\mathbf{10}\oplus\overline{\mathbf5})^{\oplus3}$。式 (F.19)–(F.20) 将保留零模外代数因子的行列式线带源截面按通常的 zeta–Quillen 度量和环境 $SU(5)$ 联络空间上无反常、规范等变的 Bismut–Freed 平行平凡化取标量，再对玻色测度积分。限制到嵌入的弱 $SU(2)$ 时有 $12$ 份双重态和 $21$ 份自由单态。各分支的参考采用单份双重态的实行列式线之第十二张量幂的正定向，并为各自由单态取正因子。

F.5.1–2 的正半代数由有限个 Grassmann 字的和组成。玻色系数连续，只依赖正闭半格及其边界数据。基本源剖面取自严格支于半格内部、满足自旋符号与提升格点平移律的固定光滑环境剖面，经 $1_S\otimes\widehat\Pi_R[U]$ 投影到重构丛，其中 $\widehat\Pi_R=(\Lambda^2\Pi_{\rm c}\oplus\overline{\Pi_{\rm c}})^{\oplus3}$。$q,\bar q$ 分别对 $S^+,S^-$ 剖面反线性、线性。在法向自旋坐标中，反射共轭系数、反转源次序，对反射后的剖面取 $\Theta q=-\bar q_L,\ \Theta\bar q=-q_L$。式 (F.27) 在第二个粘合面保留反周期负号。引理 19 逐个有限次数允许半格局域的连续剖面族取一致 $L^2$ 极限。粘合面为零测集，因而没有式 (15) 那样独立的共用格点字。

式 (F.30)–(F.36)、(F.60) 的源比较与相位三角关系及 F.5.15 的有限 Gram 矩阵积分给出 $\omega_{\rm c}((\Theta F)F)\ge0$，包括规范不变子代数和不同相对类间的系数。限于诱导的闭 $SU(5)$ 荷为零也成立。这里只得到 $Z_{\rm c}\ge0$，归一化另需 $Z_{\rm c}>0$。该结论没有把上述连续边界态配对与式 (12) 的共用层乘法等同起来。

**Liu 的行列式比较。** 以下沿用文献 [9] §§1–2、7–8 的局部记号，$a$ 表示格距。固定边长为 $L$ 的平坦四环面和至少一个方向反周期的自旋结构，在平凡 $SU(5)$ 丛的固定光滑周期标架中给定光滑反厄米势 $A$ 及光滑变分 $b$。取一份 $R=\mathbf{10}\oplus\overline{\mathbf5}$，无 Yukawa 耦合。以 $L$ 为单位，令 $\varepsilon=a/L=1/N$ 趋于零。两侧均用 $U_a(A)$，每条正链取从 $x+\varepsilon\hat\mu$ 到 $x$ 的精确平行输运，均沿 $A+ub$ 变分。这里不对规范场积分。

格点权重 $W_{\rm ov}^{(a)}$ 使用 Wilson 质量参数为一的无质量标准重叠算子和 Craig 的手征测度。Liu 定理 1、6 的连续权重是式 (2.3) 的 $W_{\rm CW}^{(a)}[U]=W_{\rm H}(r^*A_{\rm rec}[U])$。这里 $A_{\rm rec}$ 用 Craig 的插值，$W_{\rm H}$ 是在 Quillen 度量和 Bismut–Freed 平行标架下取出的 Hsu 连续行列式系数。两端参考相位对应归一化。式 (2.2) 用空间反向 $r(\mathbf x,t)=(-\mathbf x,t)$ 拉回联络及其变分，把 Hsu 的 $\nabla_t+i\sigma_j\nabla_j$ 酉共轭到 Craig 的负手征算子 $\nabla_t-i\sigma_j\nabla_j$（已乘固定的 $-i$）。这里的空间反向只为匹配手征，未作式 (3) 的时间反射检验。

记 $f_s=\|f\|_{\mathcal W_s}$ 为式 (2.4) 以 $(1+|h|)^s$ 加权的 Fourier 系数范数绝对和，$h\in2\pi\mathbb Z^4$，各分量求和。式 (2.5) 的 $\omega_\varepsilon(f)$ 将权换为 $\min\{1,\varepsilon(1+|h|)\}$。以下变分估计均要求式 (2.1) 的连续狄拉克算子满足 $\|D_A^{-1}\|\le G$，界 $B,G$ 固定且有限。各自在所列条件下对充分小的 $\varepsilon$ 保证所比较的两个权重非零。

- 定理 1 式 (2.6) 要求 $A_0\le B$、$\omega_\varepsilon(A)\le\omega_0$ 和 $b_0<\infty$。权重之比 $W_{\rm ov}^{(a)}/W_{\rm CW}^{(a)}$ 的相位变分绝对值至多为 $C(\omega_\varepsilon(b)+\omega_\varepsilon(A)b_0)$。若 $A,b$ 在 $\mathcal W_0$ 中一致有界且两者的 Fourier 尾和均一致趋零，先截去尾部再令 $\varepsilon$ 趋零即得一致收敛。
- 固定谱尺度 $\mu$，定理 6 式 (7.4) 在 $A_3\le B$ 下比较同一比值的复对数变分。扣除 $c_R(a,\mu)\delta_b I(A)$ 后误差至多为 $C_{B,G}\varepsilon b_3$，其中 $I(A)=-\tfrac12\int\operatorname{tr}_{\mathbf5}F_{\mu\nu}F_{\mu\nu}$ 为式 (7.1) 的 Yang–Mills 泛函。
- 定理 8 改用固定 $0<\delta_{\rm c}<1/2$ 的 Hsu 领圈重构，保留式 (2.3) 的空间拉回和固定谱尺度，得到连续权重 $W_{\rm c}^{(a)}$。在 $A_1\le B$ 下，式 (8.7) 对 $W_{\rm ov}^{(a)}/W_{\rm c}^{(a)}$ 的相位变分给出绝对值上界 $C_{B,G,\delta_{\rm c}}\varepsilon b_1$。模的结论另在固定有限 Fourier 支集的有界族上成立。式 (8.8)–(8.9) 沿 $sA$ 在零点只比较对数模的二次系数，得到 $c_R^{\rm c}(a,\mu)I_2(A)+O(\varepsilon(1+\log(1/\varepsilon)))$。$I_2$ 是 $I$ 的二次部，系数依赖领圈剖面。这没有给出有限振幅下的完整模比较。

式 (10) 的 Wilson 隙不能给出上述连续逆界。这些给定背景上的行列式极限也没有给出式 (12) 在固定格距下经积分的全部源系数。

**相位与测度。** Witten [10] §1 式 (1)–(2) 考虑紧致定向自旋四维流形上的连续正手征费米子，要求微扰和整体反常均消失。对面元充分接近单位的容许链场作规范协变的连续插值。在零瞬子数且定向、自旋结构和规范场延拓到五维填充 $Y$ 的情形，用正则化模乘 APS 相位 $\exp(-i\pi\eta(\mathcal D_Y))$，再和格点作用量权重一起对容许链积分。瞬子扇区另用带插入关联函数及参考流形上的相位。

Craig [11] §1 式 (1)–(10) 及 §1.3 从有限周期四维格子上 $SU(5)$ 的一份左手 $\mathbf{10}\oplus\overline{\mathbf5}$ 出发。充分小且与体积无关的面元界保证四坐标 Wilson 核 $H=\gamma_5(aD_W-1)$ 有隙。物理算子保持为 $D=(1+\gamma_5\operatorname{sign}H)/a$，列投影为 $(1+\operatorname{sign}H)/2$，行投影为 $(1+\gamma_5)/2$。在原格距固定时，对重构联络作辅助细化采样，用相邻尺度的投影输运比较建立测度流及闭路相位匹配。每个容许连通分支仍须选定一个常相位。限制到标准模型子群时，像链须保持容许。以上两种构造均未给出式 (11) 指定相位下两半的配对。存在规范不变测度或存在复权重本身均不能决定式 (3)。

**结论的边界。** 引理 1 从式 (3) 的正性、共用幂零元和足够大的反射像推出消失式 (14)。本文未判定仅可测的提升本身是否存在。[@thm-ou-apph-native-weyl-continuous-lift-obstruction] 不用正性，所排除的是覆盖 $\vartheta$ 的全轻场外代数的连续、逐纤维共轭线性反同构。严格内半格、将固定层分成不同边界变量、只用某些手征读出、改用有序算符乘法或允许反射越出半格，都须重新检验各自适用的条件。本文没有证明这些方案成立或全部失败。也没有判定费米真空积分的非零性、实性或符号，没有作零温、热力学或连续极限，没有外推到别的自旋结构、体积或非时间反射。

若两半都不能读取时间零层，式 (15) 的 $M_0$ 便不能用作见证元。再把列限制在固定负手征、行保留固定正手征，两个严格半格甚至不再有正齐次次数的公共非零元。[固定手征反射检验](appendix-h-native-restricted-weyl-reflection.md)转而比较自由单态的两个双线性式。给它们同乘一个适当选取的正半格连续不变系数后，两个积分反射值都非零，其比值揭示了有序第五步带来的相位。

## 7. 共同作用量尚须满足什么 {#sec-ou-apph-native-weyl-reflection-scope}

文献 [12] §33.9.1 第 1–3 条在同一主联络与共同钟 $\nu_0=c_{\rm light}/\ell_P$ 下组织水平规范输运、垂直希格斯折叠与 Regge 角亏。其符号振荡权重含

$$
 \exp i\left(\Phi_{\text{arc-gauge}}
 +\Phi_{\text{Higgs-Zitter}}
 +\tfrac1{8\pi}\sum_h N_h\delta_h\right),\qquad
 \delta_h=2\pi-\sum_{s\ni h}\theta_s .
$$

第 4 条另设整代迹的普适刚度。式 (7) 保留此读法，规范不变性本身不固定各不可约块的相对权重。式 (5) 的欧氏盒、截断、列半径与幂次都是选择。文献 [5] H.6 的有限谱势还含 Yukawa 与 Majorana 输入，固定半径的势只给玻色权重一个常因子。静态开盒的输运响应也没有选出式 (5)。这里没有从振荡和作 Wick 旋转。沿这条有限格路线，在[@thm-ou-apph-native-weyl-closed-half-obstruction] 的闭半代数与反射像条件下，共用外尔边界字的配对连正半定性也不满足。这个障碍未选定物理联合权重、绝对尺度、截断或真空。

按文献 [13]，所给 RH 只把非平凡零点放在 $\rho=1/2+i\gamma_\rho$ 上。按解析重数计数、隔离零点与显式公式的解析估计各需自身前提。H.6.7 的标记半步流还需零点出现上的正概率和有限正计数增益，该增益不同于 $\kappa_{\rm arc}$。两个定理均未用 RH 或算术钟的物理实现。

在同一主联络、零事后拟合的标准下，文献 [12] §33.9.4 的四项要求全部保留，仍为 **4/4 MODEL，0/4 第一性原理**。

1. 由共同作用量经格子到连续的匹配、重阈值、高圈与普朗克尺度引力修正，确定规范耦合、绝对质量单位、希格斯势与质量及 $v/M_P\sim10^{-17}$ 的层级。
2. 选出恰好三代手征费米子，控制镜像退耦，构造严格局部、规范不变、无倍增的四维相互作用手征测度及连续极限。
3. 在同一真空导出可迁移的 Yukawa 矩阵、CKM 与 PMNS 混合、CP 规律和中微子质量算子，含重扇区反馈，确定 $qqq\ell/M_P^2$ 等六维算子的紫外系数是否全阶为零并预言质子寿命。
4. 从角亏和共同钟负载导出四维洛伦兹、微分同胚协变的无质量螺旋度 $\pm2$ 传播和牛顿归一化，在控制电弱势与截断敏感性且不预设宇宙视界的条件下导出正的 $\Lambda_{\rm cos}\ell_P^2\sim10^{-122}$。

## 8. 引文定位 {#sec-ou-apph-native-weyl-reflection-references}

1. 《Omega Unification》，附录 H.4.1–2、H.4.5–6，[源、五步轻场与体积](https://github.com/the-omega-institute/trureturing-books/blob/23ae71941225dd423612ca7a730de7851d3822ab/books/omega-unification/en/appendix-h-h16-common-sources.md)。
2. 同书，[弱希格斯双重态与五步外尔行列式线](https://github.com/the-omega-institute/trureturing-books/blob/23ae71941225dd423612ca7a730de7851d3822ab/books/omega-unification/en/appendix-h-native-higgs-weyl-line.md)，定理第 2 部分及证明 §§4–6。
3. 同书，[五步外尔行列式线上的希格斯测度流的指数局域性](https://github.com/the-omega-institute/trureturing-books/blob/23ae71941225dd423612ca7a730de7851d3822ab/books/omega-unification/en/appendix-h-native-higgs-current-locality.md)，§§1–7，特别是式 (6)、(10)–(12)、(18)。
4. 同书，[反射正的规范–希格斯测度与五步 Wilson 算子的统一谱隙](https://github.com/the-omega-institute/trureturing-books/blob/23ae71941225dd423612ca7a730de7851d3822ab/books/omega-unification/zh/appendix-h-native-higgs-positive-weight.md)，定理 1、§§2.1–2.6。
5. 同书，[H.3.1–2 的热迹与外尔线](https://github.com/the-omega-institute/trureturing-books/blob/23ae71941225dd423612ca7a730de7851d3822ab/books/omega-unification/en/appendix-h-h16-euclidean-regulator.md) 与 [H.6.1–3、H.6.6–7 的有限谱势、响应和算术输入](https://github.com/the-omega-institute/trureturing-books/blob/23ae71941225dd423612ca7a730de7851d3822ab/books/omega-unification/en/appendix-h-h16-spectral-higgs.md)。
6. Kikukawa 与 Usui，[Reflection Positivity of Free Overlap Fermions](https://arxiv.org/abs/1005.3751)，§§II–VI。
7. Lu 与 Shao，[On reflection positivity of lattice chiral fermions](https://arxiv.org/html/2611.20084v1)，§§1、2、3.2。
8. Hsu，[The Standard Model on a finite bosonic lattice with continuum Weyl fermions](https://arxiv.org/html/2610.29019v2)，§1、附录 F.5。
9. Liu，[Matching lattice and continuum chiral determinants at finite volume](https://arxiv.org/html/2611.16544v1)，§§1、2、7、8。
10. Witten，[A Note On Lattice Definition of Gauge Theories With Chiral Fermions](https://arxiv.org/html/2611.05051v1)，§1。
11. Craig，[A gauge-invariant measure for lattice chiral fermions](https://arxiv.org/html/2610.09093v1)，§1。
12. 《量子计算的几何直觉》，[§§33.9.1–2、33.9.4](https://github.com/the-omega-institute/trureturing-books/blob/23ae71941225dd423612ca7a730de7851d3822ab/books/quantum-geometry/en/ch39-s11-af-gut-arc-field-grand-unification.md)。
13. 《Omega Unification》，[序言 §§0.1–2](https://github.com/the-omega-institute/trureturing-books/blob/23ae71941225dd423612ca7a730de7851d3822ab/books/omega-unification/en/README.md) 与 [§15.1](https://github.com/the-omega-institute/trureturing-books/blob/0d97fd43ad1b1c1456cd8c820d0a4c759599349f/books/omega-unification/en/ch15-unified-verdict-and-open-roadmap.md#L1-L27)。
