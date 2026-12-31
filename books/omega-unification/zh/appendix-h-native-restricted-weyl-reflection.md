# 五步 Weyl 场的固定手征反射 {#sec-ou-apph-native-restricted-weyl-reflection}

在热边界条件的 $5^4$ 格点上，若只保留 [H.4.2 中 Weyl 列](appendix-h-h16-common-sources.md#sec-ou-apph-h16-null)的固定负手征和独立行的固定正手征，两个严格半格能否满足反射正性？**不能。每个反转手征的常数 Hermitian 酉自旋交换都在实际半格代数上有定义，但对每个这样的交换，已有费米次数为二的规范不变多项式给出非实对角值。** 结论覆盖[涨落规范–Higgs 律](appendix-h-native-higgs-positive-weight.md) [4] 的全部截断和幂次范围，采用 [2,3] 的 Higgs 对齐与 Kato 输运所定的体积。

[闭半格的论证](appendix-h-native-weyl-reflection-obstruction.md#sec-ou-apph-native-weyl-reflection-vanishing)用到两半共用的时间零层。在严格半格上，这一层仍参与积分，两半都不能直接读取它。限制手征分量还去掉了严格半格上全投影场论证 [6] 所用的公共幂零元。我们证明四个可观测时间层上保留的坐标合在一起仍然独立。随后用自由单态的两个双线性式分离第五步的影响。它们的反射值含有相同的自旋行列式和相同的耦合标量因子。我们证明可用仅依赖正半格的系数使此因子非零。在所选的非零空间动量下，交换第四角和第五角会移动时间频率求和的对称中心。这使两个值之比落在开射线 $e^{i\pi/5}(0,\infty)$ 上。

## 1. 反射与结论 {#sec-ou-restricted-test}

取 $\Sigma=(\mathbb Z/5)^3$、$X=\Sigma\times\mathbb Z/5$，代表元为 $0,\ldots,4$。令

$$
 \vartheta(\mathbf x,t)=(\mathbf x,-t),\qquad
 X_+^\circ=\{t=1,2\},\quad X_-^\circ=\{t=4,3\},\qquad
 s(0)=1,\quad s(1)=\cdots=s(4)=-1 .
 \tag{1}
$$

每个半格能看到其内的方向以及两端都在其中的链，统记为 $y_\pm$。特别地，时间零层、所有接触它的链和从 $2$ 到 $3$ 的链都不能作为系数变量。背景 $u=(U,n)$ 的反射取 $n_{\vartheta x}$ 和 $U_{\vartheta x,\vartheta y}$，链反向时取逆。对给定半径 $r_x>0$，这把 $\phi_x=r_x n_x$ 送到 $r_x\phi_{\vartheta x}/r_{\vartheta x}$。直接交换 $\phi$ 要求 $r_x=r_{\vartheta x}$。

令 $P$ 为[第 2 节](#sec-ou-restricted-data)全格 Wilson 算子的正谱投影，$Q=(I+\chi)/2$，$S=I-Q$。将 H.4.2 中 $P,Q$ 的正交归一标架记为 $p_F,q_F$，以便用 $q$ 表示读出的列。取独立奇坐标 $c,\bar c$，使用

$$
 \psi=p_F c,\qquad \bar\psi=\bar c q_F^\dagger,\qquad
 q=S\psi,\qquad \bar q=\bar\psi=\bar\psi Q .
 \tag{2}
$$

用指定格点上 $q,\bar q$ 的全部分量和 $y_\pm$ 的全部允许复标量系数生成 $\mathcal A_\pm$。在每根纤维的**同一个**外代数中相乘。取代入 (2) 后的像，分别采用以下两种相等约定。

* 对连续系数，在 (4) 的支撑上逐点判定相等。
* 对有界 Borel 系数，在 (4) 下几乎处处判定相等。

全格投影可以依赖每条链。在半格读取坐标仍保留全格的 $P$。反射是共轭线性的，反转乘积次序，并由下式规定

$$
\begin{aligned}
 C^\dagger&=C,\qquad C^2=I,\qquad C\chi C=-\chi,\\
 \Theta_C f&=\overline{f\circ\vartheta},\\
 \Theta_C q(x)&=s(t)(\bar q(\vartheta x)C)^t,\\
 \Theta_C\bar q(x)&=s(t)(Cq(\vartheta x))^t .
\end{aligned}
\tag{3}
$$

这里 $C$ 是作用于四个自旋分量、在物质指标上作用平凡的常矩阵，上标 $t$ 表示转置。

::: {.theorem #thm-ou-apph-native-restricted-weyl-reflection title="严格半格上的非实反射值" status="written-proof" proof="pf-ou-apph-native-restricted-weyl-reflection" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4462"}

对 (4)–(5) 的每组选择，包括截断上端点、每个有限实数 $p=\alpha\beta\ge63$（含 $63$）以及任意给定的 $r_x>0$，取 (10) 的系数泛函 $\mathcal I$。在两种商的任一种上，(3) 都将两个半格代数互相满射，平方为恒等，并限制到规范不变代数及其偶部。这尤其适用于 $C=\gamma_4$。

对每个这样的概率律，存在连续不变系数 $f(y_+)$，使 (16) 的两个不变双线性式 $F_0,F_k$ 同乘这个 $f$ 后，对 (3) 中的**每个** $C$ 都有非零反射值，且满足

$$
 \frac{\mathcal I((\Theta_C(fF_k))\,fF_k)}
      {\mathcal I((\Theta_C(fF_0))\,fF_0)}
 \ \in\ e^{i\pi/5}(0,\infty) .
$$

因此，给 $\mathcal I((\Theta_C F)F)$ 乘上任何非零常数，都无法使它对所有不变偶元 $F\in\mathcal A_+$ 取非负实值。这也排除了整个多项式代数上的正性。

:::

::: {.proof #pf-ou-apph-native-restricted-weyl-reflection}

以下论证见 Auric 与 Lexa《OMEGA 统一》[中文原文，定理 1](https://github.com/the-omega-institute/trureturing-books/blob/9b83a3fee8e5d62b9d9a91855e1a0ec4e14f091d/books/omega-unification/zh/appendix-h-native-restricted-weyl-reflection.md#L41-L53)、[第 2–5 节](https://github.com/the-omega-institute/trureturing-books/blob/9b83a3fee8e5d62b9d9a91855e1a0ec4e14f091d/books/omega-unification/zh/appendix-h-native-restricted-weyl-reflection.md#L55-L321)及[附录 A、B](https://github.com/the-omega-institute/trureturing-books/blob/9b83a3fee8e5d62b9d9a91855e1a0ec4e14f091d/books/omega-unification/zh/appendix-h-native-restricted-weyl-reflection.md#L348-L602)。

## 2. 原有的耦合泛函 {#sec-ou-restricted-data}

**概率律与定义域。** 令 $G=G_6=S(U(3)\times U(2))$，$D=V\oplus W=\mathbb C^3\oplus\mathbb C^2$，$\mathcal R=D^*\oplus\Lambda^2D$，$R_{16}=\mathcal R\oplus\mathbf1$。正坐标链 $U_{xy}=(A_{xy},B_{xy})$ 从 $y=x+\hat i$ 向 $x$ 输运。格点变换 $h\in G^X$ 的作用为 $h_xU_{xy}h_y^{-1}$ 与 $W(h_x)n_x$。记其在格点旋量上的作用为 $\rho(h)$。正向链上取独立的 Haar 概率，$n_x\in S^3\subset W$ 上取保留完整相位的球面均匀概率，乘积记为 $\lambda$。每个坐标元方格计一次。使用未归一化的 Hilbert–Schmidt 范数，令

$$
\begin{aligned}
 \epsilon_\square&=\|\mathcal R(U_\square)-I\|_{\rm HS},&
 d_e&=\|n_x-B_{xy}n_y\|,\qquad \delta=\max_e d_e,\\
 L&=252,\quad u_0(v)=v-\log(1+v),\quad C_0=u_0(L),&
 w_p(v)&=(1-u_0(v)/C_0)_+^p,\qquad x_+=\max(x,0),\\
 W_p&=\prod_\square w_p(L\epsilon_\square/a)\prod_e w_p(Ld_e/d),&
 d\mu_p&=Z_p^{-1}W_p\,d\lambda,\qquad Z_p=\int W_p\,d\lambda .
\end{aligned}
\tag{4}
$$

对 $\theta\in\mathbb T^4$ 令 $\theta_5=-\sum_{i=1}^4\theta_i$，$\bar s=\frac15\sum_{i=1}^5\sin\theta_i$。参数为

$$
\begin{aligned}
 b_\theta&=61/40-\sum_{i=1}^5\cos\theta_i,\qquad
 h_\theta^2=b_\theta^2+\sum_{i=1}^5(\sin\theta_i-\bar s)^2,\qquad h_\theta\ge0,\\
 c_0&=\min_{\mathbb T^4} h_\theta,\quad
 0<c_*\le c_0,\qquad N=\lceil32\pi/c_*\rceil,\quad g_0=c_*/2,\\
 0&<a\le a_*=\frac{c_*}{48N},\qquad 0<d\le g_0/8,\qquad
 0<\alpha,\beta<\infty,\quad p=\alpha\beta\ge63 .
\end{aligned}
\tag{5}
$$

[4, §2.2] 的自由符号界给出 $1/1000<c_0\le1/40$，验证见[下文 A 节](#sec-ou-restricted-independence)。因此可同时取 $c_*=1/1000$、$a=a_*$、$d=g_0/8$、$\alpha=63$、$\beta=1$。由 $u_0'(v)=v/(1+v)$，正密度集 $\Omega$ 恰由严格不等式 $\epsilon_\square<a$、$d_e<d$ 给出。乘积概率有全支撑，权连续，恒等链配常方向的邻域和某条链将方向送到对跖点的邻域给出 $0<Z_p<1$。故 $\operatorname{supp}\mu_p=\overline\Omega$。达到任一截断时权为零，只有能由同时满足全部严格条件的场逼近才属于支撑。独立小幅改变一条色链和一个局部 Higgs 相位，在 $\Omega$ 内产生曲率和相对相位涨落 [4, §2.1]。

由 Haar 概率和球面概率的不变性以及元方格输运的共轭或取逆，规范变换和几何反射保持概率律及其支撑。裸作用量为 (4) 中幂次取 $\alpha$ 时各因子的负对数之和，因子为零时取 $+\infty$。由 $u_0''(0)=1$，每个元方格沿 Hermitian 生成元 $Y$ 的裸 Hessian 为 $\alpha L^2\operatorname{Tr}_{\mathcal R}(Y^2)/(C_0a^2)$。对 $D$ 上满足 $\sum_i y_i=0$ 的本征值，对偶表示贡献 $\sum y_i^2$，成对权贡献 $\sum_{i<j}(y_i+y_j)^2=3\sum y_i^2$。因此 $\operatorname{Tr}_{\mathcal R}(Y^2)=4\operatorname{Tr}_D(Y^2)$，惰性单态贡献为零。负对数密度把此 Hessian 乘以 $\beta$，二次项系数为 Hessian 的一半，边作用项另计。玻色反射正性定理 [4, Theorem 1, §§2.5–2.6] 在这些幂次下覆盖一个格点平面和一个链平面，故也适用于 $\mu_p$ 的严格半格标量检验。

**五步算子。** 在 $\mathbb C^4\otimes\ell^2(X,R_{16})$ 上按 $x,y,z$ 次序取 Pauli 矩阵 $X_1,X_2,X_3$，所有直和项的质量均为 $139/40$，令

$$
\begin{aligned}
 (\gamma_1,\ldots,\gamma_4)&=(X_1\otimes I,X_2\otimes I,X_3\otimes X_1,X_3\otimes X_2),
 \qquad \chi=\gamma_1\gamma_2\gamma_3\gamma_4,\\
 v_i&=\gamma_i-\tfrac{1-1/\sqrt5}{4}\sum_{j=1}^4\gamma_j\quad(i\le4),\qquad
 v_5=-\sum_{i=1}^4v_i,\\
 (T_i w)(x)&=\eta_i^{\mathbf1_{x_i=4}}R_{16}(U_i(x))w(x+\hat i)\quad(i\le4),\\
 \eta&=(1,1,1,-1),\qquad T_5=(T_1T_2T_3T_4)^\dagger,\\
 H&=\tfrac{61}{40}\chi\otimes I+
 \sum_{i=1}^5\left(\tfrac12\chi(v_i-I)\otimes T_i+\mathrm{h.c.}\right),\\
 \varepsilon&=\operatorname{sign}H,\qquad P=(I+\varepsilon)/2,\qquad Q=(I+\chi)/2,\\
 D_L&=q_F^\dagger(I+\chi\varepsilon)p_F=2q_F^\dagger p_F .
\end{aligned}
\tag{6}
$$

这里 $61/40=5-139/40$。内部规范因子沿有序路径相消，第五步保留由此产生的全部绕回符号。动能恒等式用到 $\varepsilon P=P$ 和 $Q\chi=Q$。环境空间维数为 $40000$，$m=\operatorname{rank}Q=20000$。另记 $n_P=\operatorname{rank}P$。$v_1,\ldots,v_4$ 的系数矩阵的平方为 $I-\mathbf1\mathbf1^t/5$，故五个 Clifford 向量的 Gram 矩阵为 $(\delta_{ij}-1/5)$。对于可交换相位有

$$
\begin{aligned}
 f_\theta&=\sum_{i=1}^5v_i\sin\theta_i,\qquad H(\theta)=\chi(b_\theta+i f_\theta),\\
 f_\theta^2&=|f_\theta|^2 I=(h_\theta^2-b_\theta^2)I,\qquad H(\theta)^2=h_\theta^2 I .
\end{aligned}
\tag{7}
$$

左乘 $\chi$ 后，正反两项合为 $-\cos\theta_i+i v_i\sin\theta_i$。符号迹为零，故正负本征值各两个。将 $\{H(\theta),\chi\}=2b_\theta I$ 压缩到正谱子空间，在该处得到 $PQP=(1+b_\theta/h_\theta)P/2$。

**体积与流。** 按 $D^*,\Lambda^2D$ 的次序使用 [2, theorem part 2, §§4–6] 和 [3, §§1–4, 7]，末尾接上自由单态的配对体积。对弱基 $e_1,e_2$ 令

$$
\begin{aligned}
 R(z)&=\begin{pmatrix}\bar z_2&z_1\\-\bar z_1&z_2\end{pmatrix},\qquad
 a'_x=(I_3,R(n_x)^{-1}),\qquad F_{\rm g}=\rho((a')^{-1}),\\
 B'&=R(n_x)^\dagger B_{xy}R(n_y),\qquad z=B'e_2,\\
 U'_s(xy)&=(A_{xy},\exp(s\log R(z))\operatorname{diag}(\det B',1)),\qquad
 P_s=P(U'_s),\quad 0\le s\le1 .
\end{aligned}
\tag{8}
$$

确有 $R(z)e_2=z$，而 $R(z)^\dagger B'$ 固定 $e_2$，所以 $s=1$ 给出对齐后的输入。记两个带荷块的 Wilson 本征值绝对值的最小值为 $\Delta$。在支撑上，[4, (11)–(14)] 给出 $\Delta(U)>g_0$、$\delta\le d<1$ 以及

$$
 \min_s\Delta(U'_s)\ge\Delta(U)-b(\delta)>g_0-b(d)>0,\qquad
 b(v)=4v(1+\sqrt{1-v^2/4}).
$$

该函数在 $[0,1]$ 上递增，且 $0<v\le1$ 时 $b(v)<8v$，故也覆盖 $8d=g_0$。自由块的谱隙来自 (5)–(7)。由 $R(z)+R(z)^\dagger=2\operatorname{Re}(z_2)I$ 得 $\|I-R(z)\|=d_e$，排除对跖点。这里使用主值对数。$\delta=0$ 时路径为常值，中间的 $s$ 无须使路径位于支撑内。零半径与路径谱隙闭合均在假设之外。

输入谱隙还可由[下文 A 节](#sec-ou-restricted-independence)的窗口估计得到。对路径估计，$R(z)$ 的本征角为 $\pm\theta$，其中 $0\le\theta<\pi$，因此弱链相对对齐输入的变化为 $2\sin((1-s)\theta/2)\le d_e$。由于弱行列式固定，只有 $W^*$ 和 $V\otimes W$ 改变。因此各坐标步的范数变化至多为 $\delta$。对于连续两步，在一个单位向量上逐个替换因子。每次替换在实单位球面上张开的角至多为 $2\arcsin(\delta/2)$。由角距离三角不等式，总角度至多为其两倍，小于 $\pi$。弦长至多为 $2\delta\sqrt{1-\delta^2/4}$。将四个因子分为 $(1,2),(3,4)$，逐项相减再取伴随，得到第五步的变化至多为 $4\delta\sqrt{1-\delta^2/4}$。每步的变化控制其跳跃项对的变化，见 (33) 前的推导。求和再用反三角不等式即得上述路径谱隙，无须交换平移的次序。

在 $s=0$，链属于 $H_2=\{(A,\operatorname{diag}((\det A)^{-1},1))\}$。写 $L_V=(\det V)^{-1}$、$E=V\oplus L_V$、$D=E\oplus\mathbb C e_2$。反酉算子 $j_m$ 通过 Hermitian 对偶交换 $E^*$ 和 $E\wedge e_2$，在两个单态上取共轭。在 $\Lambda^2E$ 上用 $u\wedge j_m v=\langle v,u\rangle\operatorname{vol}_E$ 定义，体积取有序基，内积对第二变量线性。互补指标对给出 $j_m^2=I$，而 $\det E=1$ 给出 $H_2$ 等变性。自旋因子 $\gamma_2\gamma_4\,\mathrm{conj}$ 与四个 $\gamma_i$ 都交换，平方为 $-I$。故由共同质量与实绕回符号，$J=(\gamma_2\gamma_4\,\mathrm{conj})\otimes j_m$ 保持 $Q,P_0$。

逐次取正交补得到这些空间的配对基 $v,Jv,\ldots$。由于与该结构交织的酉矩阵的本征值按共轭成对，实本征空间为偶维，单位外积 $q_0,p_0$ 与配对基的选择无关。取最高外幂并约定 $\det 0=\mathbb C$，对偶取复线性对偶。令

$$
\begin{aligned}
 \dot K_s&=[\dot P_s,P_s]K_s,\quad K_0=I,\quad p_1=(\bigwedge K_1)p_0,\quad p_1^\vee(p_1)=1,\\
 \mathscr L&=\det Q\otimes(\det P)^*,\qquad
 \sigma=F_{\rm g}\cdot(q_0\otimes p_1^\vee),\qquad \nabla\sigma=i j\sigma,\\
 i j(A)&=-\operatorname{Tr}(P_1 F_{\rm g}^\dagger(A F_{\rm g}))
 -\int_0^1\operatorname{Tr}(P_s[\dot P_s,A P_s])\,ds .
\end{aligned}
\tag{9}
$$

生成元反 Hermitian 且无迹。微分 $P_s^2=P_s$ 得 $[[\dot P_s,P_s],P_s]=\dot P_s$，所以 $K_s$ 酉交织各投影，$n_P$ 为偶数。剩余变换 $a'(hu)h\,a'(u)^{-1}$ 固定 $e_2$。其弱块为 $\operatorname{diag}(\det W(h_x),1)$，在 (8) 中由链起点处的该矩阵对 $R(z)$ 作共轭。因此它交织整条路径，保持配对体积，并由唯一性交织输运。这证明了 $\sigma$ 的等变性，包括稳定子作用。

对方向微分 $A$，(9) 最后一行同时保留返回原标架的项和曲率积分 [3, (6)]。配对端点的联络形式为零，弱对齐行列式为一使 $Q$ 的标架迹为零。[3] 的流局域性与环路恒等式适用于上述余量。公共相位 $z\in U(1)$ 给出 $\sigma(U,zn)=z^\kappa\sigma(U,n)$，其中 $\kappa=r_{\mathbf1}+r_{V\otimes L_V}-r_{L_V}-r_V$ 取自带荷系统平行端点处所示各表示的正谱秩 [3, (18)]。自由直和项不增加电荷。变化的公共相位 $e^{i\xi}$ 给流增加 $\kappa\,d\xi$。独立的局部相位仍进入 (8)。

**系数提取。** 按 $\zeta=(c_1,\ldots,c_{n_P},\bar c_1,\ldots,\bar c_m)^t$ 排序，令 $e_F=(\bigwedge q_F)\otimes(\bigwedge p_F)^\vee$。线元素之比表示以分母单位元为基的坐标。对插入 $T$ 取

$$
\begin{aligned}
 \mathcal I_u(T)&=\frac{e_F}{\sigma(u)}[\zeta_1\cdots\zeta_{n_P+m}]
 e^{-\bar cD_L c}T(u,p_F c,\bar c q_F^\dagger),\\
 \mathcal I(T)&=\int\mathcal I_u(T)\,d\mu_p(u),\\
 \mathcal D(u)&=
 \begin{cases}
 (e_F/\sigma(u))\det(q_F^\dagger p_F),&n_P=m,\\
 0,&n_P\ne m ,
 \end{cases}
 \qquad \mathcal I_u(1)=2^m\mathcal D(u).
\end{aligned}
\tag{10}
$$

在受限插入中按 (2) 将 $S$ 作用于列。提取真空时，每个 $-\bar c_i c_j$ 化为 $c_j\bar c_i$。把列集中到行之前给出符号 $(-1)^{m(m-1)/2}=1$，这里 $m=20000$，再反对称化得到行列式。列行数不同时无法由配对项饱和。

对置于左侧的独立奇源 $s_i$，取 $T=\exp(\sum_i s_i\zeta_i)$。在线因子之前，$s_I^\uparrow$ 的系数为

$$
 (-1)^{|I|(|I|-1)/2}\operatorname{sgn}(I^c,I)
 [\zeta_{I^c}^\uparrow]e^{-\bar cD_Lc}.
 \tag{11}
$$

在 $\prod_i(1+s_i\zeta_i)$ 中把源移到左侧，再由两个递增列表恢复顺序。变换 $\zeta=T_0\xi$ 将源行送到 $s^tT_0$。对长度为 $n_1,n_2$ 的两块独立偶密度，第二块留下的源项的奇偶性为 $n_2$，经过第一场块时产生符号 $(-1)^{n_1n_2}$。改排为 $Q_L,u_R^c,d_R^c,L_L,e_R^c,\nu^c$（维数依次为 $6,3,3,2,1,1$）时，外积和提取都用实际置换 [1, H.4.1, H.4.5]。完整格点源经标架拉回后张成纤维对偶。受限源只用 (2)。

对 $p_F\mapsto p_FA$、$q_F\mapsto q_FB$，用 $A c_{\rm new},\bar c_{\rm new}B^\dagger$ 代入旧变量。最高次系数乘以 $\det A/\det B$，$e_F$ 乘以其倒数。对于规范输运，令 $A_p=p_F(hu)^\dagger\rho(h)p_F(u)$，同样定义 $A_q$。输运后变量为 $A_pc,\bar c A_q^\dagger$。输运插入的新系数等于原系数乘以 $\det A_q/\det A_p$，这正是 $\rho(h)e_F(u)$ 在 $e_F(hu)$ 中的坐标。(9) 消掉该因子。若把 $\sigma$ 换为 $e^{i\xi(u)}\sigma$，被积函数会乘以 $e^{-i\xi(u)}$。这里保留 (9)。

动能映射秩为 $\ell$ 时，奇异向量标架给出 $\prod_{j=1}^\ell(1-\sigma_j\bar c_j c_j)$，其中 $\sigma_j>0$。核 $\operatorname{ran}P\cap\ker Q$ 贡献 $n_P-\ell$ 个零列，伴随核 $\operatorname{ran}Q\cap\ker P$ 贡献 $m-\ell$ 个零行。这些变量都必须插入。其余各对都须同时来自密度或同时来自插入。完整坐标中的最低可能次数为 $n_P+m-2\ell$，只插入零变量时模为 $\prod_j\sigma_j$，包括秩零时取值为一的空乘积。每个粒子种类块的列数减行数等于相应的秩差。每根纤维的完整最高次源总是存活，真空恰在 $n_P=m=\ell$ 时存活。总维数为偶数，故奇矩为零。谱隙给出光滑投影和局部常秩。紧支撑上的有限个局部标架图、$\|D_L\|\le2$ 和有限展开保证有界 Borel 数据可逐系数积分，连续插入给出连续标量。(10) 只用 $Z_p$ 归一化。

## 3. 关系与商上的反射 {#sec-ou-restricted-descent}

先确定 (3) 作用的代数。[下文 A 节](#sec-ou-restricted-independence)证明如下估计

$$
 \ker P(u)\cap\{w:Sw=w,\ w(\mathbf x,0)=0\ \forall\mathbf x\in\Sigma\}=\{0\}
 \qquad (u\in\overline\Omega).
 \tag{12}
$$

它用到 [4] 的元方格比较，以及时间频率平移下五个角的分离性质。后者的应用依赖于缺失的一层。从 $\operatorname{ran}P$ 到四层上 $S$ 分量的映射，其伴随先将检验向量在零层补零，再作用 $P$。由 (12)，此伴随是单射。因此即便同时读取两个严格半格，读取映射也是满射。由于 $Q$ 逐点作用，行坐标独立，而且两类坐标使用不同的奇变量。共有 $4\cdot125\cdot16\cdot2=16000$ 个独立列坐标，独立行坐标有同样多。线性无关族可扩充成基，故每一次数的有序外积单项式都线性无关。

因此，去掉 (2) 中冗余的自旋分量后，多项式为零当且仅当全部标量系数拉回到支撑上后按约定逐点或几乎处处为零。后一种情形只需对有限个例外集取并。两个半格没有正齐次次数的公共非零元。由第 2 节的可逆变换，使用两个不同标架时，这些结论也适用于实际截面。

冗余的自旋方程也得到保持。确实，$CS=QC$、$\bar S=S^t$ 和 $\bar Q=Q^t$ 给出 $\bar S(\bar q C)^t=(\bar q C S)^t=(\bar q C)^t$ 以及 $(Cq)^t\bar Q=(Q C q)^t=(Cq)^t$。令 $E_+,E_-$ 分别为 $Q,S$ 的两列正交归一自旋标架。将物质指标略去，记 $q_a^-=(E_-^\dagger q)_a$，$\bar q_b^+=(\bar q E_+)_b$。(3) 给出

$$
\begin{aligned}
 U_C&=E_+^\dagger C E_-,\qquad U_C^\dagger U_C=U_C U_C^\dagger=I_2,\\
 \Theta_C q_a^-(x)&=s(t)\sum_b (U_C)_{ba}\bar q_b^+(\vartheta x),\\
 \Theta_C\bar q_b^+(x)&=s(t)\sum_a (U_C)_{ba}q_a^-(\vartheta x).
\end{aligned}
\tag{13}
$$

对标架系数取共轭使两式都出现所示矩阵元。反之，每个这样的酉块配上 Hermitian 共轭块 $U_C^\dagger$，都定义 (3) 中的一个 $C$。其中 $\gamma_4=X_3\otimes X_2$ 为 Hermitian 矩阵，平方为一，且与三个空间矩阵和 $\chi$ 都反交换。这里无须 $P$ 在此自旋操作下协变。

在覆盖格上 $w(t+5)=-w(t)$。计算 $w(-t)$ 得 (1)，故 $s(t)s(-t\bmod5)=1$。拉回将时间平移换成反射背景上的逆时间平移，包括绕回 $4\to0$。跨越 $2\leftrightarrow3$ 只需反向。空间周期延拓，有序第五步逐因子变换。在 (13) 中第二次反射对第一次的矩阵取共轭，两个酉恒等式给出恒等作用。次序反转保持外代数关系，反转 $j$ 个奇因子后恢复原次序产生 $(-1)^{j(j-1)/2}$。支撑和 $\mu_p$ 的不变性分别保持两种标量相等关系。这就证明反射在商上有定义，两个方向互逆，也适用于两个严格半格共同生成的代数。

对每个格点规范矩阵 $g=R_{16}(h_x)$，有 $(\bar q g^\dagger)^t=\bar g\,\bar q^t$。这恰是反线性要求的列变换系数的复共轭。反方向由行上的伴随作用得到。因此 (13) 将规范作用与反射后的格点作用 $h_x\mapsto h_{\vartheta x}$ 交织，包括标量数据的拉回。它保持奇偶性，并将规范不变子代数互相满射。

用 $\Theta_C\theta=M\theta'$ 表示独立读取坐标 $\theta$ 上的交换。其左源取 $\Theta_C s=-M^{-t}s'$，其中 $M^{-t}=(M^t)^{-1}$。次序反转将源放到右侧，再移回左侧的符号消掉负号，使 $\sum s_i\theta_i$ 变为 $\sum s'_i\theta'_i$。由于反向矩阵为 $\bar M^{-1}$，对偶变换的平方也是恒等。这些源经 (2) 拉回用于 (11)。此处没有给未观测的全标架坐标定义交换。

## 4. 两个单态多项式 {#sec-ou-restricted-singlet}

**自由坐标。** 在惰性单态 $\nu^c$ 直和项中，空间频率取 $k\in(2\pi\mathbb Z/5)^3$ 模 $2\pi$，时间频率取 $\tau\in\mathcal T=\{\pi/5,-\pi/5,3\pi/5,-3\pi/5,\pi\}$。写 $\theta=(k,\tau)$。由 (7)，$Q$ 在正谱空间上失去单射性要求 $f_\theta=0$、$b_\theta<0$。此时五个正弦相等。将各角模 $2\pi$ 写成 $w$ 或 $\pi-w$，其中 $|w|\le\pi/2$，后一类有 $j$ 个。闭合条件给出 $(5-2j)w+j\pi=0\bmod2\pi$。余弦和 $(5-2j)\cos w$ 在 $j\ge2$ 时至多为一。在 $j=1$ 时，闭合条件迫使 $w=\pm\pi/3$，余弦和为 $3/2$。对 $j=0$，由 $5(\sqrt5-1)/4>61/40$，可能的 $w=0,\pm2\pi/5$ 都给出超过 $61/40$ 的和。它们都要求 $e^{5i\tau}=1$，而热边界符号给出 $-1$。所以 $h_\theta+b_\theta>0$，$Q$ 在每个频率的惰性单态正谱空间上都是双射，且与背景无关 [1, H.4.2]。

采用酉 Fourier 变换，列用因子 $e^{-i(k\cdot\mathbf x+\tau t)}$，行用相反符号，均除以 $\sqrt{625}$。令 $X_{k,\tau}=E_+^\dagger\widehat\psi_\nu(k,\tau)$，$\bar X_{k,\tau}=\widehat{\bar\psi}_\nu(k,\tau)E_+$。方程 $H(\theta)\widehat\psi_\nu=h_\theta\widehat\psi_\nu$ 的下行给出

$$
 E_-^\dagger\widehat q_\nu(k,\tau)
 =\frac{-i E_-^\dagger f_\theta E_+}{h_\theta+b_\theta}\,X_{k,\tau}.
 \tag{14}
$$

这是独立正手征坐标 $X$ 上的图。它也指出一个丢失的模。在 $(0,\pi)$ 处，第五角为 $-\pi$，$f_\theta=0$，且 $b_\theta=21/40>0$。此频率的列读取量全部为零。在**全部五层**上作交换，会由 (13) 和行的独立性将此零 Fourier 组合送到非零行组合。这里证明反射在商上有定义的范围恰为四个严格半格层。

**原有见证元。** [5, (15)] 的乘积 $M_0$ 用到时间零层的全部正手征列分量和全部独立行。在恒等链处，上述自由双射性适用于每个物质分量。于是该乘积非零，并在恒等链与常方向的一个开邻域中保持非零，由 (4) 该邻域有正测度。严格半格读取量无法生成它的零层行。

对 [6, (17)] 的词 $b_\circ$，取该处的正手征自旋基。记 $E_+^\dagger\psi_\nu$ 以 $125^{-1/2}$ 归一化的空间零模为 $x_a(t)$。该词的两个因子是 $c_1'x_a(1)+c_2'x_a(2)$，$a=1,2$，其中 $c_1'=k_2(k_1-k_2)$，$c_2'=k_1^2-k_2^2$。为核对常数，在此计算中选 $E_-=(v_4-v_5)E_+/\sqrt2$。由 Gram 矩阵，该差的平方为 $2I$。对 $\tau_1=\pi/5,\tau_2=3\pi/5$，写 $b_j=-59/40-2\cos\tau_j$、$h_j^2=b_j^2+2\sin^2\tau_j$、$h_j>0$ 及 $L_j=h_j-b_j$。在空间动量为零时，将 (14) 的相反频率配对，得到 [6, (15)–(16)] 在位移 $a=1,2$ 处的时间卷积系数

$$
 k_a=\frac{2}{5}\sum_{j=1}^2\frac{\sqrt2\sin\tau_j\sin(a\tau_j)}{h_j+b_j}
 =\frac{\sqrt2}{5}\sum_{j=1}^2 L_j\frac{\sin(a\tau_j)}{\sin\tau_j}.
$$

这里 $\pi$ 处的模贡献为零。用 $\sin(2\tau_j)/\sin\tau_j=2\cos\tau_j$、$\cos\tau_{1,2}=(1\pm\sqrt5)/4$ 和 $\varphi=(1+\sqrt5)/2$ 得

$$
\begin{aligned}
 k_1&=\tfrac{\sqrt2}{5}(L_1+L_2),\qquad
 k_2=\tfrac{\sqrt2}{5}(\varphi L_1-\varphi^{-1}L_2),\\
 40L_{1,2}&=\sqrt{10241\pm2760\sqrt5}+79\pm20\sqrt5 .
\end{aligned}
$$

上方符号对应 $1$。由 $20/9<\sqrt5<9/4$ 得 $40L_1<253$、$40L_2>97$ 和 $\varphi^2>47/18>253/97$。因此 $L_1<\varphi^2 L_2$，得到 $k_1-k_2=\sqrt2(\varphi L_2-\varphi^{-1} L_1)/5>0$ 和 $c_2'-c_1'=k_1(k_1-k_2)>0$。只保留 $X_{0,\pi}$ 的两个分量，将其余独立变量置零。此时 $x_a(t)=(-1)^t(X_{0,\pi})_a/\sqrt5$ 且

$$
 b_\circ\ \longmapsto\ \frac{(c_2'-c_1')^2}{5}(X_{0,\pi})_1(X_{0,\pi})_2\ne0 .
$$

在这一特化下全部 $q,\bar q$ 都为零。因此即使允许所有格点，受限坐标也无法重新生成 $b_\circ$。这在每根纤维成立，解决了两种商中的像问题。

**单态中的提取。** 在分块标架中，由 (6) 与 Fourier 正交性，单态指数为 $2\sum_i X_i\bar X_i$，其中 $i$ 遍历 $1250$ 个自旋和动量坐标。令 $\omega_\nu$ 用 $\prod_i(1+2X_i\bar X_i)$ 提取，并只除以它自身非零的最高次系数。由此得到 $\omega_\nu(X_i\bar X_j)=\delta_{ij}/2$ 和 $\omega_\nu(\bar X_jX_i)=-\delta_{ij}/2$。选取两个不同的配对时，交错次序 $(X_i\bar X_i)(X_j\bar X_j)$ 从密度中删去对应的两个因子，给出 $1/4$。重复变量给零，其余次序由反交换和线性得到。

对于每个偶单态词 $T$，有 $\mathcal I_u(T)=2^m\mathcal D(u)\,\omega_\nu(T)$。事实上，先排带荷列和行，再排单态列和行。将单态列移过带荷行的符号为 $(-1)^{1250\cdot18750}=1$。在此次序下，由于密度是直和空间上的乘积且插入为偶，提取可分解。带荷块最高次系数不变。单态坐标行列式和将单态各对分组的符号 $(-1)^{1250\cdot1249/2}=-1$ 都在单态比值中消去。若带荷变量无法饱和，两边都为零，包括秩不相等的情形。这是最高次系数的恒等式，整个过程没有除以带荷真空或积分真空。

用 $r_a(k,t)$ 和 $\bar r_b(k,t)$ 记 $q^-_{\nu,a},\bar q^+_{\nu,b}$ 的空间变换，因子分别为 $125^{-1/2}e^{-ik\cdot\mathbf x}$ 和 $125^{-1/2}e^{ik\cdot\mathbf x}$。(13)–(14) 给出

$$
\begin{aligned}
 \Theta_C r_a(k,2)&=-\sum_b (U_C)_{ba}\bar r_b(k,3),\\
 \omega_\nu(r_a(k,2)\bar r_b(l,3))&=\delta_{kl}\,\mathcal K(k)_{ab},\\
 \mathcal K(k)&=-\frac{i}{10}\sum_{\tau\in\mathcal T}
 e^{-i\tau}\frac{E_-^\dagger f_{(k,\tau)}E_+}{h_{(k,\tau)}+b_{(k,\tau)}} .
\end{aligned}
\tag{15}
$$

相位为 $e^{i\tau(2-3)}$，因子 $1/10$ 来自时间变换的 $1/5$ 与密度的 $1/2$。省写时间 $2$，取以下两个不变多项式

$$
 k=(2\pi/5,0,0),\qquad
 F_0=r_1(0)r_2(0),\qquad
 F_k=r_1(0)r_2(k)-r_2(0)r_1(k).
 \tag{16}
$$

由 (12) 和空间 Fourier 独立性，两者都非零。令 $A=\mathcal K(0)U_C$、$B=\mathcal K(k)U_C$。将 $r_i(0)r_j(k)$ 反射后与 $r_a(0)r_b(k)$ 配对，反射所得的行次序为 $k,0$。(15) 中的两个负号同时出现。四个变量留下的配对给出 $A_{ai}B_{bj}$，因为将最后一列移到对应行旁要跨越两个变量，且每个行在前的配对都给一个负号。动量相同时，交换配对另带相反符号。因此

$$
\begin{aligned}
 \omega_\nu((\Theta_C F_0)F_0)&=\det A,\\
 \omega_\nu((\Theta_C F_k)F_k)
 &=A_{11}B_{22}+A_{22}B_{11}-A_{21}B_{12}-A_{12}B_{21}\\
 &=\det A\,\operatorname{tr}(\mathcal K(k)\mathcal K(0)^{-1}).
\end{aligned}
\tag{17}
$$

末行用了二阶矩阵的伴随矩阵恒等式和 $BA^{-1}$ 中 $U_C$ 的消去。下面验证可逆性和相位。

## 5. 相位与耦合对角值 {#sec-ou-restricted-phase}

令 $v=v_4-v_5$，$G_v=E_-^\dagger v E_+$。Gram 矩阵给出 $v^2=2I$ 和 $G_v^\dagger G_v=G_vG_v^\dagger=2I_2$。空间动量为零时 $f_{(0,\tau)}=v\sin\tau$，(15) 中的分母关于 $\tau$ 为偶函数。将相反频率配对得

$$
 \mathcal K(0)=-a_0G_v,\qquad
 a_0=\frac1{10}\sum_{\tau\in\mathcal T}
 \frac{\sin^2\tau}{h_{(0,\tau)}+b_{(0,\tau)}}>0 .
$$

未配对频率 $\pi$ 贡献为零。故对每个 $C$ 都有 $\det A\ne0$。对实 Clifford 向量 $f_\theta$，二分量与四分量自旋迹满足

$$
 \operatorname{tr}(E_-^\dagger f_\theta E_+G_v^\dagger)
 =\operatorname{Tr}(S f_\theta v)=2 f_\theta\cdot v
 =2(\sin\theta_4-\sin\theta_5).
$$

事实上，Clifford 反交换子给出全迹，而用同时垂直于两个因子的单位 Clifford 向量作共轭时，$\chi$ 变号，两个因子的乘积保持不变，故含 $\chi$ 的迹为零。

对 (16) 的 $k$，令 $r=\sum_{j=1}^3 k_j=2\pi/5$，$y=\tau+r/2$。自由块中的有序逆乘积给出 $\theta_5=-\tau-r$。于是 $\sin\theta_4-\sin\theta_5=2\cos(r/2)\sin y$。代换 $\tau\mapsto-\tau-r$ 模 $2\pi$ 置换 $\mathcal T$，交换第四、第五角，并将 $y$ 送到 $-y$。由 (5)，它保持 $h+b$。用 $G_v^{-1}=G_v^\dagger/2$ 得

$$
\begin{aligned}
 \operatorname{tr}(\mathcal K(k)\mathcal K(0)^{-1})
 &=\frac{i\cos(r/2)}{5a_0}
   \sum_{\tau\in\mathcal T}\frac{e^{-i\tau}\sin y}{h_{(k,\tau)}+b_{(k,\tau)}}\\
 &=e^{ir/2}\frac{\cos(r/2)}{5a_0}
   \sum_{\tau\in\mathcal T}\frac{\sin^2 y}{h_{(k,\tau)}+b_{(k,\tau)}}
 \ \in\ e^{i\pi/5}(0,\infty).
\end{aligned}
\tag{18}
$$

$e^{-iy}\sin y$ 中含余弦的部分由此置换相消，不动角的贡献为零。各分母为正、$\cos(\pi/5)>0$，且存在非零正弦，故得到严格结论。相位的来源是时间间隔使用 $\tau$ 表示，而对称性交换的是 $\tau$ 与 $-\tau-r$。

还需为积分对角值找到非零公共因子。这里需要 [6, §§4–6, (33)–(35)] 的如下标量结论

$$
 \operatorname{Re}\int f_-(y_-) f_+(y_+)\mathcal D(u)\,d\mu_p(u)>0
 \tag{19}
$$

即对每组固定的 (5)，存在这样的连续不变 $f_\pm$。[下文 B 节](#sec-ou-restricted-integral)在本文约定下直接证明 (19)，包括全部隐藏变量与相位。这里使用标量积分，无须原来的词出现在受限像中。

对正半格的连续不变标量定义 $J_p(f,g)=\mathcal I((\Theta_C f)g)$。它是半双线性的，与 $C$ 无关。取 $f_1=\overline{f_-\circ\vartheta}$、$f_2=f_+$，由 (10) 与 (19) 得 $\operatorname{Re}J_p(f_1,f_2)>0$。在 $f_1,f_2,f_1+f_2,f_1+i f_2$ 中至少有一个满足 $J_p(f,f)\ne0$。否则展开后两个对角值，得到两个交叉项的和与差都为零。此步没有假设 $J_p$ 具有 Hermitian 对称性。

对这个 $f$ 和 $j=0,k$，单态提取恰给出

$$
 \mathcal I((\Theta_C(fF_j))\,fF_j)
 =J_p(f,f)\,\omega_\nu((\Theta_C F_j)F_j).
 \tag{20}
$$

两个公共因子 $J_p(f,f)$ 与 $\det A$ 都非零。(17)–(18) 证明了所述比值。两个非零实值的比必为实数，统一乘以非零常数也不改变比值。因此每个自旋交换都至少有一个非实对角值。所用检验都是连续不变偶元，非零积分也证明它们在几乎处处相等的商中仍然存活。

:::

## 6. 障碍的范围 {#sec-ou-restricted-scope}

**已有结果的哪些假设适用？** [5, Theorem 1, Lemma 1] 中的两个闭半格共享时间零层。偶部反射为满射，并将固定层代数送入交集。严格半格的全场证明 [6, (12), (17)] 要求像包含公共平方零元 $b_\circ$。第 4 节排除了这些见证元在本检验中的使用。[5, Theorem 2, (26)–(29)] 中的第二 Chern 特征标积分 $15000$ 是全线性坐标丛在背景四环面上的积分。定向反转阻碍在该全代数上作连续共轭线性提升。(13) 作用于较小的像。[1, H.4.1] 与 [5, §6] 讨论的有序壁历史采用另一种乘法，[4] 的玻色积分不含 $\mathcal D$。[11] 也区分四轴正谱行列式和五步相对线中正谱行列式的倒数。

Kikukawa 与 Usui [7, §§II–IV] 使用自由四轴算子 $D_{\rm ov}=(1+X_{\rm w}/\sqrt{X_{\rm w}^\dagger X_{\rm w}})/2$，其中 $X_{\rm w}=D_W-m_{\rm w}$，$0<m_{\rm w}\le1$。他们在空间周期、时间反周期的 $[-L+1,L]^4$ 上对带符号的镜像求和，使用链反射 $t\mapsto1-t$、共轭、次序反转和 $\gamma_0$ 交换。他们的 $e^{+A}$ 期望经过归一化，手征基可选到 Jacobian 为一。对负 $\widehat\gamma_5=\gamma_5(1-2D_{\rm ov})$ 手征的列和正 $\gamma_5$ 手征的行，检验使用 $\psi_{-\alpha_-},\bar\psi_{-\alpha_+}$，$\alpha_-=3,4$，$\alpha_+=1,2$。他们明确去掉 $\psi_{-\alpha_+}$。相应非对角收缩把检验归结为自由 Dirac 正性。其第 V 节的 Yukawa 推广没有 (4) 的涨落规范场。这种分量限制给出 (2) 的动机，而 (18) 的相位用到那里没有的第五步。

Lu 与 Shao [8, §§1, 2, 3.2] 区分受限读取量和整个投影代数。他们在 $\mathbb Z^d$、$d=2,4$ 上使用自由标准 overlap，取 $H_{\rm w}=\gamma_5(D_W-1)$ 与 $D_{\rm ov}=1+\gamma_5\operatorname{sgn}H_{\rm w}$。其障碍针对保持关系、满足反射与平移协变、线性核从反射格点指数衰减的反线性对合。与 $U(1)$ 交换迫使行列互换。在四维，其动量丛障碍也处理去掉该对称性后的混合。它不要求半格精确互换。这与他们对受限正性的讨论相容，无法给出 (20) 的符号。

Hsu [9, §1, F.5] 固定格距和体积，取偶数时间长度、两个格点平面、反周期时间、任意空间自旋结构、零 theta 角与零 Yukawa 耦合。取固定于 $(0,1/2)$ 的领圈比例，在平面附近得到乘积联络并重现链输运。按该文记号，短输运和同伦使用 $C\epsilon<1/8$、$C_{\rm box}\epsilon<1/8$、$C_{\rm vol}\epsilon<1/2$。具格点截断和非负、逆对称、满足容许性条件的元方格因子的实反射不变 Wilson–Higgs 测度在固定平面数据后分解。Higgs 通过玻色测度进入。连续算子 $\nabla_t+i\sigma_j\nabla_j$ 使用 $(\mathbf{10}\oplus\overline{\mathbf5})^{\oplus3}$。其行列式线源保留零模。通常的 zeta–Quillen 度量和平行 Bismut–Freed 标架对弱双态的十二次幂与单态取正参考。检验使用投影后的光滑内部剖面、连续半格系数和引理 19 的逐次一致 $L^2$ 极限。共轭与次序反转将法向变量送到反射剖面上的 $-\bar q_L,-q_L$，保留第二处反周期粘合符号。相位比较和 Gram 论证给出无须边界逆的未归一化正性。归一化所需的严格正性另论。尚无将这些连续剖面和相位认同于 (2)、(9) 的结论。

Liu [10, §§1, 2, 7, 8] 在固定环面上平凡 $SU(5)$ 丛的周期标架内取给定光滑场的精确链输运，至少一个方向反周期。空间反转在相应参考下匹配手征性。当格距趋零时，比较 Wilson 质量参数为一、采用 Craig 测度的无质量标准 overlap 与平行标架中的连续行列式。定理 1、6 和 8(a) 要求连续 Dirac 逆的一致界，并分别要求带 Fourier 尾部控制的 $\mathcal W_0$ 界、含规范抵消项的对数匹配所用的 $\mathcal W_3$ 界，以及领圈相位所用的 $\mathcal W_1$ 界。定理 8(b) 在固定有限 Fourier 支撑的有界集上匹配对数模的二次项。(6) 的谱隙不给出连续逆界，也不能据此过渡到涨落积分。

比较限于[下列文献所引的段落](#sec-ou-restricted-references)。其中的结果没有同时给出四层上的独立性 (12) 和对 (2)–(3) 的耦合判定。

**物理范围。** 定理检验的是普通热边界格盒中给定的轻场成分、严格半格层、乘法和常数自旋交换。其他像、依赖场的反射、以相互作用场替代自由单态、其他体积或自旋结构以及连续理论都还有待判定。本文没有给出 $\mathcal I(1)$ 的符号或非消失定理。没有取温度、体积或格距极限。

RH 仅按非平凡零点满足 $\rho=1/2+i\gamma_\rho$ 这一范围作为输入。按解析重数计数、孤立性和显式公式估计各有独立前提。本证明未用 RH 或算术时钟。这里由丢失的 Fourier 模与 (12) 具体体现底层空间与读取量的区别。[14] 的 Hopf 读取没有给出这些外代数坐标的恒等式。本文使用通常的有限维分析与积分，不对 [13] 讨论的两类内核结论作出新断言。

在单一主联络且无事后拟合的要求下，结论仍为 **4/4 MODEL，0/4 第一性原理** [5, §7]、[12]。四项要求均保留。

1. 由同一作用量导出规范耦合、绝对质量单位、Higgs 势和质量以及 $v/M_P\sim10^{-17}$，处理连续极限匹配、重粒子阈值、高圈和 Planck 尺度引力。
2. 恰好选出三代相互作用的手征粒子，控制镜像退耦，得到严格局域、规范不变且连续极限无倍增子的四维测度。
3. 在同一真空中导出可迁移的 Yukawa 矩阵、CKM 和 PMNS 混合、CP 规律以及包含重扇区反馈的中微子质量算子。判定 $qqq\ell/M_P^2$ 等六维项的紫外系数是否全阶消失，并预言质子寿命。
4. 由亏角和公共时钟负载导出无质量螺旋度 $\pm2$ 的四维 Lorentz 微分同胚协变传播与 Newton 归一化。在控制电弱势和截断依赖、不预设宇宙视界的条件下，得到正的 $\Lambda_{\rm cos}\ell_P^2\sim10^{-122}$。

## A. 四个可观测层的联合独立性 {#sec-ou-restricted-independence}

**自由谱隙余量。** 在 (5) 中，前四角为 $\pi/3$、第五角为 $2\pi/3$ 时得到 $h_\theta=1/40$。为证另一侧的界，设 $h_\theta\le e=1/1000$。则 $|b_\theta|\le e$ 且 $\sum_i|\sin\theta_i-\bar s|\le\sqrt5 e$。某个余弦超过 $3/10$，正弦平方两两相差至多 $4e$。故各余弦的绝对值都超过 $\sqrt{9/100-4e}>2/7$。在最小与最大正弦之间，$\arcsin$ 的导数至多为 $7/2$。置 $w=\arcsin\bar s$，按余弦符号将每个角替换为 $w$ 或 $\pi-w$。模 $2\pi$ 的角误差之和小于 $8e$。若负余弦有 $j$ 个，令 $d'=5-2j$，则由余弦的 Lipschitz 连续性与闭合条件，存在整数 $l$ 使

$$
 |d'\cos w-61/40|<9e,\qquad |d'w+j\pi-2\pi l|<8e .
$$

第一式迫使 $j=0,1$。角 $w_*=(2\pi l-j\pi)/d'$ 与 $w\in[-\pi/2,\pi/2]$ 相距小于 $8e/d'$，所以两种情形的可能值分别为 $0,\pm2\pi/5$ 和 $\pm\pi/3$。于是 $d'\cos w_*$ 只能取 $5,5(\sqrt5-1)/4,3/2$ 之一。它们到 $61/40$ 的距离都超过 $1/50$，这里用到 $\sqrt5>559/250$。但以上两式给出的距离小于 $17e<1/50$。由紧性即得严格下界。

**输入谱隙的一个推论。** 我们对所有容许背景一致证明 (12)，无须带荷 Weyl 映射的逆。记 $A_j=(T_j-T_j^\dagger)/(2i)$、$B_j=(T_j+T_j^\dagger)/2$、$D_b=61/40-\sum_j B_j$、$F=\sum_j v_j A_j$，求和遍历全部五步。则

$$
 H=\chi(D_b+iF),\qquad H^2=D_b^2+F^2+i[D_b,F].
$$

不同坐标平移的两种次序有相同的绕回符号，相差一个元方格输运，故由 (4) 得 $\|[T_i,T_j]\|\le a$ [4, (11)]。取逆只引入酉乘法，保留此界。将一个坐标步移过有序第五步，逐项相减给出至多 $3a$ 的误差。这些界通过平均也适用于 $[B_i,A_j]$，同指标项为零。因 $\|v_i\|=2/\sqrt5<1$ 且两个平方项都与 $\chi$ 交换，有

$$
 \|QH^2S\|\le(12+8\cdot3)a=36a .
$$

令 $D_+=Q|H|Q$、$D_-=S|H|S$ 分别作用于相应像空间，$Y=Q|H|S$。两个压缩都至少为 $g_0 I$。方程 $D_+Y+YD_-=QH^2S$ 给出

$$
 Y=\int_0^\infty e^{-tD_+}(QH^2S)e^{-tD_-}\,dt,\qquad
 \|Y\|\le18a/g_0 .
$$

这是对 $e^{-tD_+}Ye^{-tD_-}$ 微分并使用其极限为零得到的。若 $Pw=0$ 且 $Sw=w$，则 $Hw=-|H|w$、$QHw=iFw$，故

$$
 \|Fw\|\le (18a/g_0)\|w\|\le\frac{3}{4N}\|w\| .
 \tag{21}
$$

**与角变量比较。** 将 [4, §2.3] 所用的整数窗口置于原点两侧以减小平移误差。取

$$
\begin{aligned}
 d_N(j)&=(N+1)^{-1/2}\sin\frac{\pi(j+N+1)}{2N+2}
 \quad(-N\le j\le N),\\
 w_N(n)&=\prod_{i=1}^4d_N(n_i),\qquad
 T^n=T_1^{n_1}T_2^{n_2}T_3^{n_3}T_4^{n_4},\\
 (\mathcal J w)(\theta)&=\sum_{n\in\mathbb Z^4} w_N(n)e^{-in\cdot\theta}T^n w .
\end{aligned}
\tag{22}
$$

在窗口外将 $d_N$ 补零。用几何级数求正弦平方和得范数为一。窗口上两邻点之和为 $2\cos(\pi/(2N+2))d_N(j)$，故一阶差分范数为 $2\sin(\pi/(4N+4))\le\pi/(2N+2)$。由 $\mathbb T^4$ 上 Haar 概率的特征标正交性和 $T^n$ 的酉性，$\mathcal J$ 等距，即使在原格盒上重复到达同一端点也成立。

对乘法算子 $M_i=e^{i\theta_i}$，$\mathcal J T_i-M_i\mathcal J$ 在 $n$ 处的系数为

$$
 w_N(n)(T^nT_i-T^{n+\hat i})+
 (w_N(n)-w_N(n+\hat i))T^{n+\hat i}.
$$

在第一项中将末步移过至多 $(4-i)N$ 个正向或逆向因子。对两项分别用正交性，再用三角不等式，误差至多为 $e_i=\pi/(2N+2)+(4-i)Na$。逆向误差等于 $-M_i^\dagger(\mathcal J T_i-M_i\mathcal J)T_i^\dagger$，故有相同的界。乘积及其逆的误差各至多为 $\sum_{i=1}^4 e_i$。每对正逆步作差再除以 $2i$ 后保留相应的界。由于 $\mathcal J$ 在自旋上作用平凡，分别计入前四步和第五步，乘法算子 $f_\theta$ 满足 $\|f_\theta\mathcal J-\mathcal J F\|\le 2\sum_{i=1}^4 e_i$。现在由 (21) 得

$$
\begin{aligned}
 \|f_\theta\mathcal J w\|_2
 &\le \left(\frac{3}{4N}+2\sum_{i=1}^4e_i\right)\|w\|\\
 &\le\left(\frac{3}{4N}+\frac{4\pi}{N+1}+12Na\right)\|w\|
 \le\frac{49}{128}c_*\|w\| .
\end{aligned}
\tag{23}
$$

这里 $3/(4N)<c_*/128$、$4\pi/(N+1)<c_*/8$、$12Na\le c_*/4$。比较所用的是包含第五步的实际有序平移。特别地，(22) 得到的平移界独立于 (21)。如 (33) 前所示，将它们用于跳跃项对给出 $\|\mathcal J H-H(\theta)\mathcal J\|\le2\sum_{i=1}^4 e_i<3c_*/8$。由 (7)，对任意旋量均有 $\|Hw\|\ge(c_0-2\sum_{i=1}^4e_i)\|w\|$，从而得到上文所用的输入谱隙。

**时间轨道上的分离。** 固定空间角，在 $l=0,\ldots,4$ 给出的 $\tau+2\pi l/5$ 中，至多一点有 $|f_\theta|\le1/45$。假设有两点，调整次序使其时间角之差模整周为 $2\kappa$，其中 $\kappa=\pi/5$ 或 $2\pi/5$。相应第五角之差为 $-2\kappa$。令 $m_s$ 为三个不变的空间正弦的均值。在这两点的任一点，第四或第五正弦 $z$ 都满足 $|z-m_s|\le2/(45\sqrt3)$，因为在 (5) 中此差的系数向量之和为零，范数为 $2/\sqrt3$。同理，每个空间正弦与第四正弦相差至多 $\sqrt2/45$。

选取具有上述差的提升，记两组中点为 $\mu_4,\mu_5$。在坐标 $i=4,5$ 上，正弦差的绝对值为 $2|\cos\mu_i|\sin\kappa$。通过公共均值估计该差，得

$$
 |\cos\mu_i|\le \frac{2}{45\sqrt3\sin\kappa}<\sin(1/20)
 \qquad(i=4,5).
$$

这里 $\sin\kappa\ge\sin(\pi/5)>4/7$、$\sqrt3>5/3$，且正弦的三次下界给出 $\sin(1/20)>49/1000$。每个中点到 $\pi/2$ 的某个奇数倍的距离小于 $1/20$。由于所加减的 $\kappa$ 是 $\pi/10$ 的偶数倍，第一点的第四角和第五角都以小于 $1/20$ 的误差接近 $\pi/10$ 的奇数倍。

两个第四正弦的均值为 $\sin\mu_4\cos\kappa$。它与某个带符号的 $\cos\kappa$ 相差至多 $(1/20)^2/2$，这里用到 $1-\cos x\le x^2/2$。所以每个空间正弦与这个相同的带符号值相差至多 $\sqrt2/45+1/800<1/30$。整个区间内正弦绝对值小于 $\cos(\pi/5)+1/30<\sqrt3/2$，故 $\arcsin$ 导数至多为二。比较值的两个分支都给出 $\pi/10$ 的奇数倍，因为 $\pi/2-\kappa$ 就是这样的奇数倍。匹配余弦符号后，每个空间角的误差至多为 $1/15$。这五个比较角的和为 $\pi/10$ 的奇数倍，到 $2\pi\mathbb Z$ 的距离至少为 $\pi/10$。实际和属于 $2\pi\mathbb Z$，两者模 $2\pi$ 相差小于 $2/20+3/15=3/10<\pi/10$。矛盾也覆盖阈值取等的情形。

**利用缺失的一层。** 现在再设 $w$ 在时间零层为零。令 $W_l=(\mathcal J w)(\theta_1,\theta_2,\theta_3,\tau+2\pi l/5)$。在时间 $t$ 的分量中，每当 $n_4=-t\bmod5$，端点的时间为零，故 $T^n w$ 消失。对 (22) 中五个特征标求和给出

$$
 \sum_{l=0}^4 e^{-2\pi i lt/5}W_l(\mathbf x,t)=0.
$$

特别地，逐点用 Cauchy–Schwarz 不等式可知，任一 $W_l$ 的范数平方至多为其他四个范数平方之和的四倍。在至多一个可能的小值点以外，至少保留总范数平方的五分之一。由 (7)，乘以 $f_\theta$ 使范数乘以 $|f_\theta|$。沿每条轨道对范数平方求和并在环面上积分。由平移不变性，每个积分都被计入五次。消去这一重数并开平方，得

$$
 \|f_\theta\mathcal J w\|_2\ge\frac{1}{45\sqrt5}\|\mathcal J w\|_2
 =\frac{1}{45\sqrt5}\|w\| .
$$

但由 $\sqrt5<9/4$ 有 $49c_*/128\le49/5120<1/(45\sqrt5)$。结合 (23) 即证 (12)。

## B. 积掉全部隐藏数据后的非零标量矩 {#sec-ou-restricted-integral}

这里为 (19) 给出 [6, §§4–6] 论证中的标量部分。始终固定 (5)。记 $y=(y_+,y_-)$，令 $z$ 包含时间零层的所有方向和空间链，以及从 $0,2,4$ 出发的全部正向时间链。于是 $(y,z)$ 上有 $\lambda=\lambda_{\rm vis}\otimes\lambda_{\rm hid}$。先在可见数据的一个边界上约束全部可能的补全，再计算那里的相位。非零积分只用附近的内部数据。

### B.1. 一族可见场 {#sec-ou-restricted-family}

取

$$
\begin{aligned}
 \xi&=\pi/10,\qquad \tau_d=2\arcsin(d/2),\\
 g(v,w)&=(e^{iv}I_3,\operatorname{diag}(e^{-i(3v+w)},e^{iw})),\\
 G_j(r)&=g(\xi+jr\omega,r\tau_d),\quad 0\le r\le1,\quad j=0,1,2,\\
 (j_0,j_1,j_2,j_3,j_4)&=(1,0,0,1,2).
\end{aligned}
\tag{24}
$$

两个行列式的乘积为一。对偶取基本权的负值，外平方取两权之和，得到 $\mathcal R$ 中 $\exp(i(qv+\ell w))$ 的下列标号。此处标号中的 $q$ 为整数。

$$
\begin{array}{c|rrrrrrr}
 &V^*&(\mathbb C e_1)^*&(\mathbb C e_2)^*&\Lambda^2 V&
 V\wedge e_1&V\wedge e_2&\Lambda^2 W\\ \hline
 q&-1&3&0&2&-2&1&-3\\
 \ell&0&1&-1&0&-1&1&0\\
 \dim&3&1&1&3&3&3&1
\end{array}
\tag{25}
$$

以下式选定 $\omega$

$$
 a^2=\|\mathcal R(g(\omega,0))-I\|_{\rm HS}^2
 =4\big(6\sin^2(\omega/2)+6\sin^2\omega+2\sin^2(3\omega/2)\big).
 \tag{26}
$$

由 (5)，$a\le c_*^2/(1536\pi)<10^{-6}$、$d\le1/640$，且 $0<\tau_d\le\pi d/2<1/100$。右边在 $[0,a]$ 上从零严格递增，由 $\sin(a/2)\ge a/\pi$，仅第一项在 $a$ 处就超过 $a^2$。故唯一存在 $0<\omega<a$。

取 $n=e_2$，时间链为恒等，每层 $t$ 的三个空间方向的链都等于 $G_{j_t}(r)$。保留其可见数据 $y(r)$。此补全的空间元方格平坦，时间元方格的缺陷为零或为 (26) 在 $r\omega$ 处的缺陷。空间边缺陷为 $2\sin(r\tau_d/2)$，时间边缺陷为零。因此 $r<1$ 时存在严格补全。所给的 $1$ 处补全由同时逼近属于支撑，其权为零。

### B.2. 端点上的全部补全 {#sec-ou-restricted-completions}

在 $y(1)$ 上只假设非严格截断不等式。对每个 $x\in\Sigma$，在 $(x,0)$ 处用 $U_4(x,0)^{-1}$ 作规范变换，使 $U_4(x,0)=I$ 且保持 $y(1)$ 不变。记

$$
 V_j=\mathcal R(G_j(1)),\quad S_i(x)=\mathcal R(U_i(x,0)),\quad
 K(x)=\mathcal R(U_4(x,2)),\quad R_x=\mathcal R(U_4(x,4)).
$$

对 $x'=x+\hat i$、$i=1,2,3$，相应时间元方格的两条路径满足

$$
\begin{aligned}
 \|V_0 K(x')-K(x)V_1\|_{\rm HS}&\le a,\\
 \|S_i(x)-V_0\|_{\rm HS}&\le a,\qquad
 \|V_2 R_{x'}-R_x S_i(x)\|_{\rm HS}\le a .
\end{aligned}
\tag{27}
$$

取 $M(x)=K(x)$ 或 $R_x$，相应地取 $(b,e)=(0,1)$ 或 $(2,0)$。令 $u,v$ 分别为 $M(x)V_e,V_bM(x')$ 的第 $j$ 行，范数均为一。置 $M_\Sigma=3|\Sigma|$，$\phi_{j,b}=q_j(\xi+b\omega)+\ell_j\tau_d$，标号按重数重复。空间变换 $\widehat M_{jh}(l)=125^{-1/2}\sum_x e^{-2\pi i l\cdot x/5}M_{jh}(x)$ 给出

$$
\begin{aligned}
 \sum_{x,i}\operatorname{Re}\langle u,v\rangle
 &=\sum_{h,l}|\widehat M_{jh}(l)|^2
       \sum_{i=1}^3\cos(\phi_{j,b}-\phi_{h,e}+2\pi l_i/5)\\
 &\le M_\Sigma\cos((b-e)q_j\omega).
\end{aligned}
\tag{28}
$$

确实，Fourier 权的平方和为 $|\Sigma|$。标号相同时，由 $|(b-e)q_j\omega|\le6\omega<\pi/5$，每个余弦只在 $l_i=0$ 达到最大。不同标号只能在 $W^*$ 或 $V\otimes W$ 内混合。此时 $|q_j-q_h|=3$、$|\ell_j-\ell_h|=2$，故到 $(2\pi/5)\mathbb Z$ 的角距离至少为 $\pi/10-2\tau_d-12\omega>1/4$。因此 (28) 取等迫使该行只含零空间频率且标号匹配。

对 $K$，将 $\|v-u\|^2$ 对各行及 $x,i$ 求和，下界为 $M_\Sigma\sum_j2(1-\cos(q_j\omega))=M_\Sigma a^2$。(27) 第一行给出相同的上界，所以每行在 (28) 中取等。

对 $R_x$，令 $w$ 是 $R_xS_i(x)$ 的第 $j$ 行。由于 $\|w\|=1$，由 (28) 和 Cauchy–Schwarz 不等式得

$$
\begin{aligned}
 \sum_{x,i}(\|w-u\|^2+\|w-v\|^2)
 &\ge4M_\Sigma-2\sum_{x,i}\|u+v\|\\
 &\ge4M_\Sigma-2M_\Sigma\sqrt{2+2\cos(2q_j\omega)}\\
 &=4M_\Sigma(1-\cos(q_j\omega)).
\end{aligned}
\tag{29}
$$

第一行对 $\operatorname{Re}\langle w,u+v\rangle$ 取最大值。第二行用 $\sum\|u+v\|^2=2M_\Sigma+2\sum\operatorname{Re}\langle u,v\rangle$ 以及 $\cos(q_j\omega)>0$。逐行求和得到 $2M_\Sigma a^2$，由 $R_x$ 的酉性，这也是 (27) 后两个不等式的总上界。故 $R_x$ 的每一行都在 (28) 中取等。此时 $R_x$ 为常矩阵并保持标号，因而 $v=e^{2iq_j\omega}u$。于是 $u+v\ne0$，第一行取等迫使 $w=(u+v)/\|u+v\|=e^{iq_j\omega}u$。这给出 $R_x S_i(x)=R_x V_1$。由 $D^*$ 的忠实性，缺失层的空间链为 $G_1(1)$，两组时间输运在空间上恒定，并因保持两条弱对偶线而具有对角弱块。

最后，时间零层的弱空间本征角为 $-3(\xi+\omega)-\tau_d$ 和 $\tau_d$。前者到 $(2\pi/5)\mathbb Z$ 的距离至少为 $\pi/10-3\omega-\tau_d>\tau_d$。后者的最近平移唯一为零。在 $n(x,0)$ 的空间 Fourier 变换中，本征角 $\theta$ 和频率 $l$ 对空间边缺陷平方和的贡献为系数模平方乘以 $\sum_i|1-e^{i(\theta+2\pi l_i/5)}|^2$。此乘子最小值为 $3d^2$，只在第二分量的常数模上达到。总范数平方为 $|\Sigma|$，所以下界 $3|\Sigma|d^2$ 等于截断上界。故 $n(x,0)=e^{i\psi}e_2$，只有一个相位。全部时间边条件仍然保留，对色空间的闭路输运没有另加限制。

### B.3. 对齐路径上无零点 {#sec-ou-restricted-path}

对支撑中 $y(1)$ 上的任一补全，先作上述规范选择。(10) 不变。(8) 中的对齐在每层恒定，弱块为对角矩阵。对齐输入的时间链的第二个弱对角元为 $e^{i\psi_t}$，由时间边条件有 $|\psi_t|\le\tau_d$。因 $R(e^{i\psi_t}e_2)=\operatorname{diag}(e^{-i\psi_t},e^{i\psi_t})$，路径上该元为 $e^{is\psi_t}$，第一元为弱行列式乘以 $e^{-is\psi_t}$。这包括时间绕回，自旋符号保留在 $T_4$ 中。沿路径每层 $t$ 的三个空间方向的链均为

$$
 g(\xi+j_t\omega,s\tau_d).
 \tag{30}
$$

时间步在空间上恒定。因此 (25) 的各标号空间始终保持不变。

我们证明 $Q$ 在 $\operatorname{ran}P_s$ 上为单射。惰性单态情形已在第 4 节证明。对剩下的 $q=0$ 标号 $(0,-1)$，三个空间相位 $-s\tau_d$ 与时间步交换。在 $s>0$ 时，$2\pi k_i/5-s\tau_d$ 不可能是第 4 节的例外角 $0,\pm2\pi/5$ 之一。在 $s=0$ 时这条线上的时间链为一，反周期性排除这些例外。

对 $q\ne0$ 的标号，令 $\widetilde H_s$ 从 (30) 中删去 $j_t\omega$，保持时间步不变。每个标号上的比较空间相位都是恒定的标量，故即使不同时刻的色输运不交换，四个平移也彼此交换。在共同本征空间上，(7) 中的角满足

$$
 \theta_i=2\pi k_i/5+q\xi+\ell s\tau_d\quad(1\le i\le3),\qquad
 \theta_5=-\sum_{i=1}^4\theta_i ,
 \tag{31}
$$

其中时间本征角任意。这一步仅比较算子。

我们断言在 (31) 中 $b_\theta\le0$ 蕴含 $|f_\theta|>1/200$。否则，所有正弦与其均值相差至多 $1/200$，且某个余弦至少为 $61/200$。正弦平方两两相差至多 $2/100$，所以每个余弦的绝对值都超过 $1/4$。在最小和最大正弦之间，反正弦导数至多为四。取 $w_i=\arcsin(\sin\theta_i)$、$w=\arcsin\bar s$，得 $|w_i-w|\le1/50$。将各角模 $2\pi$ 写成 $w_i$ 或 $\pi-w_i$，后一类有 $j$ 个。于是

$$
 \left|\sum_i\cos\theta_i-(5-2j)\cos w\right|\le1/10,\qquad
 \operatorname{dist}((5-2j)w+j\pi,2\pi\mathbb Z)\le1/10 .
 \tag{32}
$$

对 $j\ge2$，该和至多为 $11/10<61/40$。对 $j=0$，每个角到 $(2\pi/5)\mathbb Z$ 的距离至多为 $1/25$，但由 $1\le|q|\le3$，(31) 给出的空间角距离至少为 $\pi/10-\tau_d$。对 $j=1$，主值区间中 $w$ 唯一可能的中心为 $\pm\pi/3$，与 $w$ 相距至多 $1/30$。每个角模 $2\pi$ 到 $\pm\pi/3$ 或 $\pm2\pi/3$ 的距离将至多为 $1/50+1/30$。未扰动的空间角是 $\pi/10$ 的整数倍，到该集合的距离至少为 $\pi/30$，且 $\pi/30-\tau_d>1/50+1/30$。断言得证。

左乘 $\chi$ 后每对跳跃项的系数为 $(v_i-I)/2,-(v_i+I)/2$。在 $v_i$ 的每个本征值 $\pm2/\sqrt5$ 上，两系数绝对值之和为一。故 $h_\theta\le61/40+5<7$，酉步变化的范数控制相应一对跳跃项的变化。对 $b_\theta\le0$，有理化得 $(1+b_\theta/h_\theta)/2\ge |f_\theta|^2/(4h_\theta^2)$。对 $b_\theta>0$，左边超过 $1/2$。记比较正谱投影为 $\widetilde P_s$，由 (7) 和其压缩恒等式得

$$
 \|Qv\|\ge\|v\|/2800\quad(v\in\operatorname{ran}\widetilde P_s),\qquad
 \|H_s-\widetilde H_s\|\le36\omega,\qquad H_s=H(U'_s).
 \tag{33}
$$

确实，三个空间平移各自的变化一致地至多为 $|q|j_t\omega\le6\omega$，有序逆乘积再增加至多 $18\omega$。

在这些标号上，令 $\widetilde R=I-\widetilde P_s$、$T=\widetilde R|_{\operatorname{ran}P_s}$、$A=-\widetilde H_s|_{\operatorname{ran}\widetilde R}\ge c_0 I$、$B=H_s|_{\operatorname{ran}P_s}>0$。则 $AT+TB=\widetilde R(H_s-\widetilde H_s)|_{\operatorname{ran}P_s}$。仿照 [A 节](#sec-ou-restricted-independence)对 $e^{-tA}Te^{-tB}$ 的导数积分，得到

$$
 \|T\|\le36\omega/c_0
 <\frac{36c_*^2}{1536\pi c_0}
 \le\frac{36}{1536\pi\cdot40}<1/5000 .
 \tag{34}
$$

$\operatorname{ran}P_s$ 中单位向量的比较投影范数至少为 $1-\|T\|$。其 $Q$ 投影范数至少为 $(1-\|T\|)/2800-\|T\|>0$。这证明了每个 $s$ 和全部标号上的单射性，给出了 Wilson 谱隙以外的独立估计。

### B.4. 指定体积下的符号 {#sec-ou-restricted-sign}

令 $\mathcal S_{12}$ 交换前两个空间坐标，$\gamma_\perp=(\gamma_1-\gamma_2)/\sqrt2$，$\mathcal U=i\chi\gamma_\perp\mathcal S_{12}$。这是 Hermitian 酉对合。对 Clifford 向量作共轭给出 $-\gamma_\perp v\gamma_\perp=v-\{\gamma_\perp,v\}\gamma_\perp$。它交换 $\gamma_1,\gamma_2$，固定 $\gamma_3,\gamma_4$，使 $\chi$ 变号，并交换 $v_1,v_2$ 而保持其余 $v_i$ 不变。在 (30) 中空间平移彼此交换，时间步在空间上恒定。交换 $T_1,T_2$ 无须移动 $T_4$，有序 $T_5$ 保持不变。因此

$$
 \mathcal U H_s\mathcal U=-H_s,\qquad
 \mathcal U P_s\mathcal U=I-P_s,\qquad \mathcal U Q\mathcal U=I-Q .
$$

由谱隙，$P_s$ 的秩为 $m$，B.3 的单射均为双射。此空间对称性只用于边界族。

在平行端点选配对标架 $p^{(0)},q^{(0)}$，置 $p^{(s)}=K_s p^{(0)}$。用 $\mathcal U$ 共轭 $[\dot P_s,P_s]$ 保持其不变，因为 $[-\dot P_s,I-P_s]=[\dot P_s,P_s]$。故由唯一性 $K_s$ 与 $\mathcal U$ 交换，由无迹性 $\det K_s=1$。补全标架给出酉矩阵

$$
\begin{aligned}
 A_s&=[q^{(0)},\mathcal U q^{(0)}]^\dagger[p^{(s)},\mathcal U p^{(s)}]
 =\begin{pmatrix}M_s&N_s\\N_s&M_s\end{pmatrix},\\
 M_s&=(q^{(0)})^\dagger p^{(s)},\qquad
 \det A_s=\det K_s\,\det A_0=\det A_0 .
\end{aligned}
\tag{35}
$$

由于 $M_s$ 可逆，分块消元给出 $\det A_s=\det M_s\det(M_s-N_sM_s^{-1}N_s)$。第二个矩阵的逆是 $A_s^{-1}=A_s^\dagger$ 的右下块，即 $M_s^\dagger$。故 $\det M_s=\det A_0\,\overline{\det M_s}$。

在 $s=0$，两个空间之间的投影与 $J$ 交织。其极分解的正因子具有正行列式。由于模平方的正平方根与 $J$ 交换，酉因子也与 $J$ 交织，从而将配对基送到配对基。因此 $\det M_0>0$ 且 $\det A_0=1$。连续非零的行列式始终为正实数。在 $s=1$，用 $F_{\rm g}$ 返回两个标架，由 (9) 恰得 $e_F=\sigma$。规范不变性允许撤销零层上的变换。我们证得

$$
 \mathcal D(y(1),z)>0\qquad ((y(1),z)\in\overline\Omega).
 \tag{36}
$$

### B.5. 积分与局部化 {#sec-ou-restricted-localization}

满足 $0\le r<1$、$W_p(y(r),z)>0$ 的点对 $(r,z)$ 的闭包是紧的。由 B.1，它在 $1$ 处的纤维非空且映入支撑。由 (36)，连续的 $\operatorname{Re}\mathcal D$ 在这根纤维上有严格正的最小值。因此当 $r<1$ 充分接近 $1$ 时，取该最小值的一半为 $\eta>0$，就得到所有严格补全上 $\operatorname{Re}\mathcal D(y(r),z)$ 的统一下界。否则取 $r\to1$ 且函数值低于该最小值一半的收敛子列，与连续性矛盾。

在支撑外将 $W_p\mathcal D$ 补零。由于 $\mathcal D$ 在支撑上有界且 $W_p$ 在支撑边界消失，延拓在整个紧乘积空间上连续。因此

$$
\begin{aligned}
 J(y)&=\int W_p(y,z)\mathcal D(y,z)\,d\lambda_{\rm hid}(z),\\
 \operatorname{Re}J(y(r))&\ge\eta\int W_p(y(r),z)\,d\lambda_{\rm hid}(z)>0
\end{aligned}
\tag{37}
$$

对上述 $r$ 成立，被积函数的一致连续性给出 $J$ 的连续性。严格正性来自 B.1 中严格补全的开邻域和参考概率的全支撑。每个隐藏变量恰好积分一次，未在零权事件上作条件化。

两个严格半格上的独立规范变换可在时间零层以恒等延拓。由此诱导的隐藏变量变换保持 Haar 概率和球面概率。由 (4)、(9)–(10)，$J$ 在两个半格轨道的乘积上为常数。固定满足 (37) 的 $r<1$。$y_\pm(r)$ 的轨道 $\mathcal O_\pm$ 紧。在矩阵和方向的不变乘积欧氏度量下，连续性与紧性给出 $\epsilon>0$，使到各自轨道的距离都小于 $\epsilon$ 时有 $\operatorname{Re}J>0$。取

$$
 f_\pm(y_\pm)=\big(1-\operatorname{dist}(y_\pm,\mathcal O_\pm)/\epsilon\big)_+ .
$$

这些连续不变系数的乘积在 $y(r)$ 的一个开邻域内为正。由 Fubini 定理和可见概率的全支撑得

$$
 \operatorname{Re}\int f_- f_+\mathcal D\,d\mu_p
 =Z_p^{-1}\int f_- f_+\operatorname{Re}J(y)\,d\lambda_{\rm vis}(y)>0 .
$$

这证明了 (19)。邻域可依赖参数。趋近边界的只有可见自变量。没有对概率律、幂次或任何归一化费米期望取极限。

由式 (19) 和[第 5 节](#sec-ou-restricted-phase)的论证，可使两个反射值共用的标量因子非零。这里的自由单态是轻场直和中的一项。[H.5](appendix-h-h16-quadratic-factor.md) 回到镜像壁本身，问能否从相互作用中分出一个独立的自由费米模。

## 来源与段落范围 {#sec-ou-restricted-references}

第 1–6 项链接到五步 Weyl 场及其反射检验的完整英文原文。第 1–5 项和第 11–14 项所引段落取自同一版本，第 6 项取自单独的原稿。各条目均标明所用段落。

1. *Omega Unification*，[H.4，共同源](https://github.com/the-omega-institute/trureturing-books/blob/9db91de9a2c983be5a10da841443b2fbcb9da322/books/omega-unification/en/appendix-h-h16-common-sources.md)，H.4.1 (2)–(3)、H.4.2、H.4.5–6。
2. 同上，[弱 Higgs 二重态与五步 Weyl 行列式线](https://github.com/the-omega-institute/trureturing-books/blob/9db91de9a2c983be5a10da841443b2fbcb9da322/books/omega-unification/en/appendix-h-native-higgs-weyl-line.md)，定理第 2 部分，第 4–6 节。
3. 同上，[五步 Weyl 行列式线上 Higgs 测度流的指数局域性](https://github.com/the-omega-institute/trureturing-books/blob/9db91de9a2c983be5a10da841443b2fbcb9da322/books/omega-unification/en/appendix-h-native-higgs-current-locality.md)，第 1–7 节，(6)、(10)–(12)、(18)。
4. 同上，[反射正的规范–希格斯测度与五步 Wilson 算子的统一谱隙](https://github.com/the-omega-institute/trureturing-books/blob/9db91de9a2c983be5a10da841443b2fbcb9da322/books/omega-unification/en/appendix-h-native-higgs-positive-weight.md)，定理 1，第 2.1–2.6 节，(10)–(14)、(21)–(25)。
5. 同上，[闭半格上五步 Weyl 场的反射障碍](https://github.com/the-omega-institute/trureturing-books/blob/9db91de9a2c983be5a10da841443b2fbcb9da322/books/omega-unification/en/appendix-h-native-weyl-reflection-obstruction.md)，定理 1–2，第 2 节，引理 1，(15)–(17)、(26)–(29)，第 6–7 节。
6. 同上，[严格半格上五步 Weyl 场的反射正性失效](https://github.com/the-omega-institute/trureturing-books/blob/44685a9c0bdbabd2d888d078a17b1d67af3aa13f/books/omega-unification/en/appendix-h-native-weyl-strict-half-obstruction.md)，原稿，第 1–3 节，(12)–(18)，第 4–6 节，(19)–(35)。[形式化请求 4458](https://github.com/the-omega-institute/trureturing-requests/issues/4458)。
7. Kikukawa 与 Usui，[Reflection Positivity of Free Overlap Fermions](https://arxiv.org/abs/1005.3751)，完整 [REVTeX 原文](https://arxiv.org/src/1005.3751)，使用正文第 II–V 节，尤其是第 IV 节第 791–887 行、第 869 行的排除条件与第 877–885 行的收缩。
8. Lu 与 Shao，[On reflection positivity of lattice chiral fermions](https://arxiv.org/html/2611.20084v1)，限第 1、2、3.2 节，尤其是 (2.12)、(3.11)–(3.22)。
9. Hsu，[The Standard Model on a finite bosonic lattice with continuum Weyl fermions](https://arxiv.org/html/2610.29019v2)，限第 1 节与附录 F.5，尤其是定理 5、F.5.1–2、(F.14)–(F.20)、(F.27)、引理 19、F.5.15。
10. Liu，[Matching lattice and continuum chiral determinants at finite volume](https://arxiv.org/html/2611.16544v1)，限第 1、2、7、8 节，尤其是 (2.2)、定理 1、6、8。
11. *Omega Unification*，[第 7.2 节，格点 Weyl 与味匹配](https://github.com/the-omega-institute/trureturing-books/blob/9db91de9a2c983be5a10da841443b2fbcb9da322/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md#L441-L475)，限第 441–475 行。
12. 同上，[第 15 章，四个问题](https://github.com/the-omega-institute/trureturing-books/blob/9db91de9a2c983be5a10da841443b2fbcb9da322/books/omega-unification/en/ch15-unified-verdict-and-open-roadmap.md#L1-L23)，限第 1–23 行。
13. *Omega Math*，[第 1 章](https://github.com/the-omega-institute/trureturing-books/blob/9db91de9a2c983be5a10da841443b2fbcb9da322/books/omega-math/en/ch01-axiom-omega-and-cic.md#L1-L90) 与 [第 18 章](https://github.com/the-omega-institute/trureturing-books/blob/9db91de9a2c983be5a10da841443b2fbcb9da322/books/omega-math/en/ch18-zero-axiom-kernel-and-shadow-bridge.md#L1-L90)，各限第 1–90 行。
14. *Quantum Geometry*，[第 38.18 节，Clifford–Hopf 几何与双侧旋子](https://github.com/the-omega-institute/trureturing-books/blob/9db91de9a2c983be5a10da841443b2fbcb9da322/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#L1-L80)，限第 1–80 行。
