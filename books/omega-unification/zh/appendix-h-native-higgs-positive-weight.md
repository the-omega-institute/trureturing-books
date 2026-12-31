# 反射正的规范–希格斯测度与五步 Wilson 算子的统一谱隙 {#sec-ou-apph-native-higgs-positive-weight}

能否让一条局部概率律同时给出五步外尔测度所需的谱隙、整代外尔迹的普适刚度和规范场与希格斯场的混合反射正性？可以。在各边长至少为五的四维周期矩形格上，我们给出一族有硬截断的玻色权重。对所有共同实自旋边界符号，两个 Wilson 块在概率支集上都有与体积无关的正谱隙，沿原来的希格斯对齐路径仍有正余量。局部因子的实际幂次为任意实数 $p\ge63$ 时，每个坐标反射都满足混合不等式，包括 $5^4$ 上同时穿过格点层和格链层的反射。

难处来自两种不同的局部比较。绕一个小方格的两条路几乎相同，只能直接控制平移算子的交换子，长回路的输运仍可很大。我们在辅助的有限整数窗中比较有序平移和可交换的相位，连同闭合的第五步一起估计误差。反射面上则要比较整个横截面的两组场。我们把实际幂次的权重写成球交体积的正混合经积分所得的内积，再把穿过反射面的链变量按 Haar 测度积分。这样，同一局部作用量既选出可用的场域，又通过该场域上的反射检验。

## 1. 场、权重与结论 {#sec-ou-apph-native-higgs-positive-result}

记 $X=\prod_{\mu=1}^4\mathbb Z/\ell_\mu\mathbb Z$，$\ell_\mu\ge5$。取

$$
\begin{aligned}
 G&=G_6=S(U(3)\times U(2)),\qquad D=V\oplus W=\mathbb C^3\oplus\mathbb C^2,\\
 \mathcal R&=D^*\oplus\Lambda^2D .
\end{aligned}
$$

正向坐标边 $e=(x,y)$，$y=x+\hat\mu$，带有从 $y$ 到 $x$ 的输运 $U_{xy}=(A_{xy},B_{xy})\in G$，反向取逆。格点上给定任意半径 $r_x>0$，令 $\phi_x=r_x n_x$，$n_x\in S^3\subset W$。基准测度 $d\lambda$ 是各正向边的 Haar 概率与各点的圆球均匀概率的独立乘积。对 $k\in G^X$，取

$$
 U_{xy}\mapsto k_xU_{xy}k_y^{-1},\qquad n_x\mapsto W(k_x)n_x .
$$

每个坐标小方格只计一次，$U_\square$ 是沿边界的有序输运。用未除维数的 Hilbert–Schmidt 范数 $\|M\|_{\rm HS}^2=\operatorname{Tr}(M^\dagger M)$，定义

$$
 \epsilon_\square=\|\mathcal R(U_\square)-I\|_{\rm HS},\qquad
 d_e=\|n_x-B_{xy}n_y\|,\qquad \delta=\max_e d_e .
 \tag{1}
$$

例如$n_x$ 与 $B_{xy}n_y$只差相位 $e^{i\theta}$ 时，$d_e=2|\sin(\theta/2)|$。这个量在同一条复射线上也能达到 $2$。

**所检验的算子。** 对 $R=D^*,\Lambda^2D$ 分别取 $\mathbb C^4\otimes\ell^2(X,R)$，用计数测度和共同的 $\eta_\mu\in\{1,-1\}$。在坐标代表元 $0,\ldots,\ell_\mu-1$ 下，

$$
 (T_\mu f)(x)=\eta_\mu^{\mathbf1_{x_\mu=\ell_\mu-1}}R(U_{xy})f(y),
 \qquad T_5=(T_1T_2T_3T_4)^\dagger .
 \tag{2}
$$

第五步携带乘积诱导的全部符号，式 (1) 中的输运不带自旋符号。以 $X_1,X_2,X_3$ 表示依 $x,y,z$ 排列的 Pauli 矩阵，取共同质量 $139/40$，令

$$
\begin{aligned}
 (\gamma_1,\gamma_2,\gamma_3,\gamma_4)
 &=(X_1\otimes I,X_2\otimes I,X_3\otimes X_1,X_3\otimes X_2),\\
 \chi&=\gamma_1\gamma_2\gamma_3\gamma_4,\\
 v_\mu&=\gamma_\mu-\frac{1-1/\sqrt5}{4}\sum_{\nu=1}^4\gamma_\nu
 \quad(\mu\le4),\qquad v_5=-\sum_{\mu=1}^4 v_\mu,\\
 H_R^W&=\frac{61}{40}\chi\otimes I+
 \sum_{\mu=1}^5\left(\frac{\chi(v_\mu-I)}{2}\otimes T_\mu+\mathrm{h.c.}\right),\\
 \Delta(U)&=\min_R\min_{\lambda'\in\operatorname{spec}H_R^W}|\lambda'|.
\end{aligned}
\tag{3}
$$

沿用五步希格斯测度流定理 [@thm-ou-apph-native-higgs-current-locality] 的记号（引文 1，式 (1)–(5)）。写 $e_2=(0,1)^t$，用下式对齐并在对齐后的标架中插值，

$$
\begin{aligned}
 S(z)&=\begin{pmatrix}\bar z_2&z_1\\-\bar z_1&z_2\end{pmatrix},
 \qquad a_x'=(I_3,S(n_x)^{-1}),\\
 B'&=S(n_x)^\dagger B_{xy}S(n_y),\qquad z=B'e_2,\\
 U_t'(xy)&=(A_{xy},\exp(t\log S(z))\operatorname{diag}(\det B',1)),\\
 \gamma&=\min_{0\le t\le1}\Delta(U_t'),\qquad
 b(u)=4u(1+\sqrt{1-u^2/4}).
\end{aligned}
\tag{4}
$$

在 $\delta<2$ 上取主对数。$t=0$ 时各链固定 $e_2$，$t=1$ 时得到对齐后的原场。

**固定常数与参数。** 在四维角环面上令 $\theta_5=-\sum_{\mu=1}^4\theta_\mu$，以下三角函数的求和均含第五项。定义

$$
\begin{aligned}
 \bar s&=\tfrac15\sum_\mu\sin\theta_\mu,\\
 h(\theta)^2&=\left(61/40-\sum_\mu\cos\theta_\mu\right)^2
       +\sum_\mu(\sin\theta_\mu-\bar s)^2,\qquad h\ge0,\\
 c_0&=\min_{\theta\in\mathbb T^4} h(\theta).
\end{aligned}
\tag{5}
$$

可直接取 $c=1/1000$。一般地，取 $0<c\le c_0$，并令

$$
\begin{aligned}
 N&=\lceil32\pi/c\rceil,\qquad a_*=\frac{c}{48N},\qquad g_0=\frac c2,\\
 0&<a\le a_*,\qquad 0<d\le g_0/8,\qquad g=g_0-b(d).
\end{aligned}
\tag{6}
$$

$N$ 是证明中辅助整数窗的边长，无须格子容得下这个窗。$a,d$ 分别限制小方格和格链上的误差。设 $K=63$，$L=4K$，$u(t)=t-\log(1+t)$，$C=u(L)$。选取这个函数有两个用途。$u'(0)=0,\ u''(0)=1$ 给出规范二次项，而 $u'(t)/t=1/(1+t)$ 在 $t>0$ 上的导数符号交替，这让 §2.5 可以直接处理非整数幂。对 $t\ge0$、$p>0$ 取

$$
 w_p(t)=(1-u(t)/C)_+^p,\qquad y_+=\max(y,0).
 \tag{7}
$$

取裸幂次 $\alpha>0$、逆温度 $\beta>0$，两者有限。实际幂次为 $p=\alpha\beta$。写 $S_G,S_H$ 分别为下式中方格、格链两组因子在幂次 $\alpha$ 下的负对数之和，$S=S_G+S_H$。规定 $-\log 0=+\infty$，$e^{-\beta\infty}=0$。考察

$$
\begin{aligned}
 W_p(U,n)&=e^{-\beta S}
 =\prod_\square w_p(L\epsilon_\square/a)
   \prod_e w_p(Ld_e/d),\\
 Z_p&=\int W_p\,d\lambda,\qquad d\mu_p=Z_p^{-1}W_p\,d\lambda,\\
 \kappa_{\rm arc}&=\frac{\alpha L^2}{C a^2},\qquad
 \kappa_{\rm eff}=\beta\kappa_{\rm arc}.
\end{aligned}
\tag{8}
$$

**反射检验。** 选任一坐标 $j$，其周期为 $l$，取 $b_0\in\mathbb Z/l\mathbb Z$。反射 $\vartheta$ 把该坐标变成 $b_0-j\bmod l$，其余坐标不变。反射场取 $n_{\vartheta x}$ 和 $U_{\vartheta x,\vartheta y}$，遇到反向链即取逆。记 $\Theta F=\overline{F\circ\vartheta}$。在两反射面之间任选一个闭半部，正半代数含该半部所有格点方向、两端都在其中的全部格链的任意有界复 Borel 函数。固定面上的方向和面内链可以使用，穿过反射面的链只积分。具体分层见 §2.5。

::: {.theorem #thm-ou-apph-native-higgs-positive-weight title="局部权重、统一谱隙与混合反射正性" status="written-proof" proof="pf-ou-apph-native-higgs-positive-weight" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/2365"}

对上述每个格子、每组正半径及每组共同实自旋符号，$1/1000<c_0\le1/40$，且式 (6)–(8) 给出下列结论。

1. $\mu_p$ 是局部规范不变的概率律，$0<Z_p<1$。密度严格为正的集合 $\Omega$ 恰由全部 $\epsilon_\square<a$、$d_e<d$ 定义。其内有曲率与相对相位都可独立涨落的开集。概率支集恰为 $\overline\Omega$。
2. 在整个支集上，$\Delta(U)>g_0$，$\delta\le d<1$，输运后的单位列 $B_{xy}n_y$ 到反极点 $-n_x$ 的最短距离至少为 $\sqrt{4-d^2}$，并且 $\gamma\ge\Delta(U)-b(\delta)>g>0$。因此在这些共同余量下，原相位的等变单位截面、测度流及其局域性、曲率与全部回路恒等式均适用，含规范相关的端点。
3. 对任意未重标度的厄米生成元 $X_A$，每个独立方格的规范作用量在单位元的 Hessian 为 $\kappa_{\rm arc}\operatorname{Tr}_{\rm Weyl}(X_A^2)$，实际负对数密度的规范部分换成 $\kappa_{\rm eff}$。二次 Taylor 系数各为其一半，希格斯边项另计。
4. 周期为偶数且反射经过两个格点面时，任意 $p>0$ 均有

$$
 \int (\Theta F)F\,d\mu_p\ \ge\ 0 .
 \tag{9}
$$

周期为偶数且反射经过两个格链面时，或周期为奇数且反射同时经过格点面与格链面时，式 (9) 对所有实数 $p\ge K$ 成立。每种情形都包括上述整个正半代数并延拓到其 $L^2(\mu_p)$ 闭包。检验在 $(U,n)$ 上进行。若直接反射原柱 $\phi$，须取 $r_{\vartheta x}=r_x$ 的半径扇区。

固定 $a,d$、可调节逆温度时，裸刚度遍历 $(0,\infty)$。对给定的 $\alpha$，双格点面容许所有 $\beta>0$，含格链面的上述保证范围是 $\beta\in[K/\alpha,\infty)$。相应有效刚度分别遍历 $(0,\infty)$ 和 $[KL^2/(Ca^2),\infty)$。反过来，固定 $\beta>0$ 时，双格点面允许任意正裸刚度，含格链面时所给范围为 $\kappa_{\rm arc}\ge KL^2/(\beta Ca^2)$。例如 $c=1/1000,\ a=a_*,\ d=g_0/8,\ \alpha=K,\ \beta=1$ 在所有格子上同时达到两个截断上端点和含格链面情形的有效刚度下端点。这是本构造证明的范围，未断言含格链面时下端点最优。

:::

::: {.proof #pf-ou-apph-native-higgs-positive-weight}

以下论证见 Auric 与 Lexa《OMEGA 统一》[中文原文，定理 1 及证明 §§2.1–2.6](https://github.com/the-omega-institute/trureturing-books/blob/053bcfaae2a67da4f81a8166fd7d5b632ccc7047/books/omega-unification/zh/appendix-h-native-higgs-positive-weight.md#L119-L441)。

**2.1 局部性与概率支集**

小方格换起点给出共轭，换方向再取逆，式 (1) 的范数均不变。规范变换在方格上也只给出共轭，在边上则把差向量左乘同一个酉矩阵。Haar 概率左右不变，球面概率在 $U(2)$ 下不变。因此作用量和测度都规范不变。每点有四条出边和六个以它为约定起点的方格，每条边参加六个方格和一个希格斯因子。所有参数可在全体体积上固定。若在同一边两侧选择不同的规范标架，式 (2) 也由端点作用交织，内部矩阵在有序乘积中相消。

$u(0)=0$，$u'(t)=t/(1+t)$，故 $w_p$ 连续，介于 $0$ 与 $1$ 之间，只在 $t=0$ 取 $1$，在 $t\ge L$ 恰为零。于是 $W_p>0$ 等价于所列严格条件。单位链和常方向给出 $W_p=1$，其邻域内有 $W_p>1/2$。任一非空开集含有非空乘积开集，每个因子的有限多个平移或旋转覆盖相应紧空间，故其测度为正。取一条链的弱块为 $-I_2$、色块为 $I_3$ 和常方向，则 $d_e=2>d$，邻域内 $W_p=0$。这证明 $0<Z_p<1$，没有用到与体积无关的概率下界。连续性和基准测度的全支性还给出

$$
 \operatorname{supp}\mu_p=\overline{\Omega}
 \subseteq\{\max_\square\epsilon_\square\le a,\ \delta\le d\}.
 \tag{10}
$$

确实，闭包内每点的任一邻域与 $\Omega$ 交于非空开集，闭包外则有零密度邻域。等号场是否在支集上，准确判据是能否同时由全部严格条件逼近。后面只用右端包含，因而也覆盖一切可达的边界点。任一因子触及或越过截断，作用量即为 $+\infty$，包括仍在支集上的零密度点。

从单位链和常方向 $e_2$ 出发，只改一条链的色块为 $\operatorname{diag}(e^{i\xi},e^{-i\xi},1)$。相关方格在对偶块中有两个、在外平方块中有六个非平凡相位，故其误差是 $4\sqrt2|\sin(\xi/2)|$。独立地把一个点的 $e_2$ 改为 $e^{i\psi}e_2$，其邻边误差全为 $2|\sin(\psi/2)|$。在出边上取被改变的格点为 $x$，则规范不变量 $n_x^\dagger B_{xy}n_y=e^{-i\psi}$ 还分辨相位的正负。方格与边的两个误差在小正角下分别严格增加，可以在开区间内独立变化。取两角都小而非零，严格不等式和非平凡读数在全场空间的小开邻域仍成立，容许非对角扰动。这些曲率不能由纯规范场产生。由下方趋近截断还可让式 (10) 中任一类或两类等号同时实现在支集上。

**2.2 自由符号的定量下界**

用五个相位 $e^{i\theta_\mu}$ 代替式 (2) 的平移，得自旋矩阵

$$
 H(\theta)=\chi(61/40-\sum_\mu\cos\theta_\mu)
              +i\chi\sum_\mu v_\mu\sin\theta_\mu .
$$

四个 Clifford 矩阵两两反对易且平方为 $I$。前四个 $v_\mu$ 的实系数矩阵为 $I-(1-1/\sqrt5)\mathbf1\mathbf1^t/4$，平方为 $I-\mathbf1\mathbf1^t/5$。添入负和后五向量的 Gram 矩阵为 $(\delta_{\mu\nu}-1/5)$。$\chi$ 是与它们反对易的厄米对合，故 $H(\theta)^2=h(\theta)^2 I$。这正是引文 1 §2 式 (9) 的全环面自由符号。取前四角均为 $\pi/3$，第五角模 $2\pi$ 同余于 $2\pi/3$，得 $h=1/40$。

为给出无需最小化的常数，假设有 $h\le e=1/1000$。记 $s_\mu=\sin\theta_\mu$。则 $\sum_\mu|s_\mu-\bar s|\le\sqrt5 e$，且某个余弦的绝对值至少为 $(61/40-e)/5>3/10$。任意两个正弦相差至多 $2e$，平方相差至多 $4e$。因此所有余弦的绝对值都大于 $\sqrt{9/100-4e}>2/7$。在这些正弦及其均值所张的区间内，$\arcsin$ 的导数至多为 $7/2$。置 $\omega=\arcsin\bar s$。按余弦的正负把各角替换为 $\omega$ 或 $\pi-\omega$，在适当的模 $2\pi$ 代表元下，总绝对误差不超过 $(7/2)\sqrt5 e<8e$。

若有 $k$ 个正余弦，记 $q=2k-5$。由余弦的 Lipschitz 界和五角的闭合，存在整数 $j$ 使

$$
 |q\cos\omega-61/40|<9e,\qquad
 |q\omega+(5-k)\pi-2\pi j|<8e .
$$

第一式迫使 $k=4$ 或 $5$。令 $\omega_*=(2\pi j-(5-k)\pi)/q$。由 $|\omega|<\pi/2$ 及 $|\omega_*-\omega|<8e/q$，$k=4$ 时只可能为 $\pm\pi/3$，$k=5$ 时只可能为 $0,\pm2\pi/5$。故 $q\cos\omega_*$ 属于集合 $\{3/2,5,5(\sqrt5-1)/4\}$，末值由五次单位根求和得到。三者与 $61/40$ 的距离都大于 $1/50$，末值用 $\sqrt5>559/250$ 即可。然而两式给出距离小于 $17e<1/50$，矛盾。紧性遂给出 $c_0>1/1000$。

**2.3 从小方格到两个相互作用块**

固定任一 $R$。$T_iT_j$ 与 $T_jT_i$ 具有相同的终点置换。两条路在每一方向的绕回符号相同，因为另一方向的移动不改变该坐标。两路输运相除即为小方格输运，至多差共轭和取逆。由式 (10) 得

$$
 \|[T_i,T_j]\|\le\max_\square\|R(U_\square)-I\|
 \le\max_\square\epsilon_\square\le a,\qquad 1\le i<j\le4 .
 \tag{11}
$$

这里及以下不带下标的矩阵范数为算子范数。这个估计同时控制两个块，因为式 (1) 把两块的 Hilbert–Schmidt 范数平方相加。

在 $\mathbb Z$ 上令 $v(j)=\sqrt{2/(N+1)}\sin(\pi j/(N+1))$，$1\le j\le N$，其余处为零。对正弦平方求和（等比级数）得 $\|v\|_2=1$。在窗内 $v(j-1)+v(j+1)=2\cos(\pi/(N+1))v(j)$，乘以 $v(j)$ 求和，得

$$
 \|v(\cdot+1)-v\|_2=2\sin\frac{\pi}{2(N+1)}
 \le\frac{\pi}{N+1}.
$$

令 $w(n)=\prod_{j=1}^4 v(n_j)$，$T^n=T_1^{n_1}\cdots T_4^{n_4}$。在取概率 Haar 测度的辅助角环面上作映射

$$
 (Jf)(\theta)=\sum_{n\in\mathbb Z^4}w(n)e^{-i n\cdot\theta}T^n f,
 \qquad (M_i u)(\theta)=e^{i\theta_i}u(\theta).
$$

$J$ 在自旋上取恒等。字符正交且每个 $T^n$ 酉，所以 $J$ 等距，即使许多整数指标在原格子上到达同一点。$JT_i-M_iJ$ 的第 $n$ 个系数为

$$
 w(n)(T^n T_i-T^{n+\hat i})+
 (w(n)-w(n+\hat i))T^{n+\hat i}.
$$

第一项仅须把最右的 $T_i$ 移过至多 $(4-i)N$ 个因子，每次代价至多 $a$。对这两项分别用字符正交，再用三角不等式，得到

$$
 \|JT_i-M_iJ\|\le e_i:=\frac{\pi}{N+1}+(4-i)Na .
 \tag{12}
$$

由 $JT_i^\dagger-M_i^\dagger J=-M_i^\dagger(JT_i-M_iJ)T_i^\dagger$，逆向也有同界。依序替换四因子，乘积的误差至多 $\sum_{i=1}^4e_i$。再取逆向的同一恒等式，这就是 $T_5$ 对 $M_5=(M_1M_2M_3M_4)^\dagger$ 的误差界。

在一个正反向跃迁对中，设对应误差为 $D_+,D_-$。左乘 $\chi$ 后误差为 $(v_i-I)D_+/2-(v_i+I)D_-/2$，省略张量积。$v_i^2=4I/5$，在其每个本征空间内两系数的绝对值之和为一，误差至多 $\max(\|D_+\|,\|D_-\|)$。对五对求和，记 $\mathcal H$ 为逐点乘以 $H(\theta)$ 的算子，则

$$
\begin{aligned}
 \|JH_R^W-\mathcal H J\|&\le2\sum_{i=1}^4 e_i
 \le\frac{8\pi}{N+1}+12Na<\frac c2,\\
 \|H_R^W f\|&\ge\|\mathcal H Jf\|-\|(JH_R^W-\mathcal H J)f\|\\
 &\ge\left(c_0-\frac{8\pi}{N+1}-12Na\right)\|f\| .
\end{aligned}
\tag{13}
$$

严格性来自 $N+1>32\pi/c$ 和 $12Na\le c/4$。式 (5) 对整个环面有效，所以式 (13) 对任意体积、绕回和两个 $R$ 同时给出 $\Delta>g_0$。没有把几乎可交换的平移改成原空间上的可交换矩阵。

由平行四边形恒等式，$\min_e\|n_x+B_{xy}n_y\|=\sqrt{4-\delta^2}$。在式 (4) 中，$\|I-S(z)\|=\|e_2-z\|=d_e$，而 $\delta\le d\le c/16<1$。因此可以直接用引文 2 证明 §4 在 $5^4$ 上的路径估计及引文 1 §2 对矩形格的同一估计。取 $S(z)$ 的本征角 $\pm\theta$，其中 $0\le\theta<\pi$，则 $\|I-S(z)\|=2\sin(\theta/2)$。弱块距终值为 $2\sin((1-t)\theta/2)\le d_e$。色块和弱行列式固定，仅 $W^*$ 与 $V\otimes W$ 改变。共同实符号不变，上述估计遂给出四个坐标步各至多 $\delta$ 的变化和逆乘积至多 $4\delta\sqrt{1-\delta^2/4}$ 的变化。故

$$
 \gamma\ge\Delta(U)-b(\delta)>g_0-b(d)=g>0 .
 \tag{14}
$$

这里 $b'(u)=4+4(1-u^2/2)/\sqrt{1-u^2/4}>0$ 对 $0\le u<1$ 成立，并且 $0<u<1$ 时 $b(u)<8u$。更具体地，$g=(g_0-8d)+d^3/(1+\sqrt{1-d^2/4})$，即使 $8d=g_0$ 也有正余量。式 (14) 控制的是路径的谱隙，无须假设整条路径仍在概率支集上。$\delta=0$ 时路径恒定。一般的等号 $8\delta=\Delta>0$ 也足够，因为由各跃迁对的范数界得 $\Delta\le261/40$，从而 $\delta<1$。若只知 $b(\delta)=\Delta$，该下界为零，仍可另检实际的 $\gamma$。$\delta=1$ 仍在主对数图内，$\delta=2$ 时有一条链给出 $S(z)=-I$。$\gamma=0$ 会中断有隙输运，$\Delta=0$ 则连输入正负谱的有隙分解也失去。

**2.4 普适刚度**

对 $X_A=\operatorname{diag}(X_V,X_W)$，$X_A^\dagger=X_A$，$\operatorname{Tr}_D X_A=0$，采用 $U=\exp(i\vartheta X_A)$ 的弧度约定。把 $X_A$ 在 $\mathcal R$ 中的厄米生成元写成 $X_{\mathcal R}$，即 $\mathcal R(U)=\exp(i\vartheta X_{\mathcal R})$。设 $x_1,\ldots,x_5$ 是 $X_A$ 的本征值。整代外尔迹为

$$
\begin{aligned}
 Q_{\rm W}(X_A)&=\operatorname{Tr}_{\rm Weyl}(X_A^2)
 =\operatorname{Tr} X_{\mathcal R}^2\\
 &=\sum_i x_i^2+\sum_{i<j}(x_i+x_j)^2
 =4\operatorname{Tr}_D X_A^2 .
\end{aligned}
\tag{15}
$$

对偶取负，外平方取成对之和，交叉项由 $(\sum_i x_i)^2=0$ 化简。极化即得任意两个生成元的双线性形式。在引文 3 的约定下，色和弱生成元在各自基本表示的平方迹取 $1/2$，超荷取 $Y=\operatorname{diag}(-2,-2,-2,3,3)/6$，电荷取 $T_3+Y$。这里 $T_3$ 在 $W$ 上是 $\operatorname{diag}(1/2,-1/2)$，在 $V$ 上为零。$V^*,W^*,\Lambda^2 V,V\otimes W,\det W$ 的超荷依次是 $1/3,-1/2,-2/3,1/6,1$，对应 $d_R^c,L_L,u_R^c,Q_L,e_R^c$。各块无迹部分与块标量正交，故色、弱、超荷、电荷的整代平方迹依次为 $2,2,10/3,16/3$。这给出迹比 $(10/3)/2=5/3$ 和 $2/(16/3)=3/8$。这里没有自旋倍数，也没有各多重态的自由权重。规范惰性单态贡献零。

令 $U_\square=\exp(i\vartheta X_A)$。在每个本征值上展开 $2-2\cos(\vartheta x)$，得 $\epsilon_\square^2=\vartheta^2 Q_{\rm W}(X_A)+O(\vartheta^4)$。又因 $u(t)=t^2/2+O(t^3)$，

$$
 -\log w_\alpha(L\epsilon_\square/a)
   =\tfrac12\kappa_{\rm arc}\,\vartheta^2 Q_{\rm W}(X_A)
      +O(|\vartheta|^3).
 \tag{16}
$$

径向函数的一阶导数在原点为零，径向二阶导数与一阶导数除以半径趋于同一值，故在欧氏坐标下确有连续的二阶导数。若 $X_A\ne0$，$u(t)$ 的下一项为 $-t^3/3$，故式 (16) 的余项为 $-\alpha L^3 Q_{\rm W}(X_A)^{3/2}|\vartheta|^3/(3Ca^3)+O(\vartheta^4)$。所以该作用量在原点没有三阶导数。式 (16) 以每个无向方格一次计数，对应引文 3 第 4 条的 $g_A^{-2}=\kappa_{\rm arc}Q_{\rm W}(X_A)$，即每个独立平面的系数为 $1/(2g_A^2)$。若把 $\vartheta^2 Q_{\rm W}(X_A)$ 的系数本身记作刚度，其值便是 $\kappa_{\rm arc}/2$。在平直单位链处令 $U_e=\exp(i\vartheta X_e)$，方格一阶生成元为沿边界带符号的 $\sum_{e\in\partial\square}\pm X_e$，逆边取负。代入式 (16) 并对方格求和就是实际链变量的规范二次型。

在 $d_e=0$ 处，令 $\dot U_e=iX_eU_e$，$\dot n_x,\dot n_y$ 为单位球面的切向量。边项的二次 Taylor 系数另为

$$
 \frac{\alpha L^2}{2Cd^2}
 \|\dot n_x-i(X_e)_W B_{xy}n_y-B_{xy}\dot n_y\|^2 .
 \tag{17}
$$

范数中的向量是差向量的一阶变化。即使固定方向，这一项也可能给出弱链响应。它没有并入规范刚度。相对于 $d\lambda$ 的归一化负对数密度为 $\beta S+\log Z_p$，故在可微处所有场导数乘 $\beta$，对数密度本身再变号。参数范围由 $\alpha=\kappa_{\rm arc}Ca^2/L^2$ 和 $p=\alpha\beta$ 直接互换。取 $a=a_*$ 可达到固定 $c$ 下所列含格链面范围的最小有效刚度 $KL^2/(Ca_*^2)$。

**2.5 穿过反射面的实际权重**

**实幂次的内积表示。** $\mathcal R$ 的五个酉块为 $V^*,W^*,\Lambda^2V,V\otimes W,\det W$，维数依次为 $3,2,3,6,1$。把每个块的实部、虚部分开，Hilbert–Schmidt 距离就是实维数 $2(9+4+9+36+1)=118$ 的欧氏距离。方向只需四个实坐标。以下证明 $w_p(\|x-y\|)$ 对 $p\ge K$ 在 $\mathbb R^{119}$ 上是单位向量的内积。较小维数补零即可，缩放距离则缩放坐标。

先设 $K\le p\le2K$。取 $m=60$，于是 $119+2=2m+1$，$K=m+3$。记 $f(t)=w_p(t)$，并置

$$
 G_p(t)=-f'(t)/t,\qquad H_p(x)=-G_p'(\sqrt x).
$$

$G_p(0)$ 取右极限，$H_p$ 中先对半径求导再代值。在 $0<t<L$，直接求导得

$$
\begin{aligned}
 G_p(t)&=\frac{p}{C^p}\frac{(C-u(t))^{p-1}}{1+t},\\
 H_p(t^2)&=\frac{p}{C^p}(C-u(t))^{p-2}B_p(t),\\
 B_p(t)&=\frac{p-2}{1+t}+
 \frac{C-p+2+\log(1+t)}{(1+t)^2}.
\end{aligned}
\tag{18}
$$

$G_p,H_p$ 在各自的右端点及其右侧均取零。我们需要 $(-1)^jH_p^{(j)}(x)\ge0$，$0<x<L^2$，$0\le j\le m+1$。先看 $B_p$。第二项的第 $j$ 阶导数乘 $(-1)^j$ 为

$$
 \frac{(j+1)!}{(1+t)^{j+2}}
 \left(C-p+2+\log(1+t)-\sum_{i=2}^{j+1}\frac1i\right).
$$

此式逐次求导即得，$j=0$ 取空和。因 $e^K>1+K+K^2/2>1+4K$，有 $C>3K$，从而 $C-p+2>K+2>m+1$。第一项显然也有这些符号。与 $\sqrt x$ 复合后符号保持，因为第 $j$ 阶链式法则中含外层第 $q$ 阶导数的每一项还含 $q$ 个总阶数为 $j$ 的根号导数，后者的乘积符号为 $(-1)^{j-q}$。

再令 $A(x)=C-u(\sqrt x)>0$。$-A'(x)=1/(2(1+\sqrt x))$，故 $A$ 的各阶导数也符号交替。$p-2\ge m+1$ 保证正数幂函数 $y^{p-2}$ 至第 $m+1$ 阶导数非负，故 $A^{p-2}$ 的对应导数符号交替。由乘积法则得到 $H_p$ 的所需符号。在 $L^2$ 左侧，$A$ 有一阶零点，故 $H_p$ 至第 $m$ 阶导数的左极限全为零，第 $m+1$ 阶导数在该端点附近有界。

在 $L^2$ 处用带积分余项的 Taylor 公式。以

$$
 d\nu(y)=\frac{(-1)^{m+1}}{m!} H_p^{(m+1)}(y)\,dy,
 \qquad 0<y<L^2
$$

为非负测度，得到 $H_p(x)=\int(y-x)_+^m\,d\nu(y)$。密度在开区间上连续，故 $\nu$ 为 $\sigma$ 有限测度，无须假设在零附近总质量有限。先取 $0<x<L^2$，再以单调收敛和式 (18) 的右极限延至 $x=0$。代入 $x=r^2$ 得 $H_p(r^2)=-G_p'(r)$。从 $t$ 积到 $L$，Tonelli 定理给出

$$
 G_p(t)=\int\left[\int_t^\infty (y-r^2)_+^m\,dr\right]d\nu(y).
 \tag{19}
$$

在 $\mathbb R^{2m+1}$ 中，半径 $\sqrt y/2$、中心相距 $t$ 的两球的交体积等于方括号乘 $\omega_{2m}4^{-m}$，其中 $\omega_{2m}$ 为 $2m$ 维单位球体积。沿连心线在中垂面两侧切片，两倍球冠积分的轴坐标从 $t/2$ 到 $\sqrt y/2$，代入轴坐标 $r/2$ 即得。不相交或外切时两边均为零。

令 $I_y$ 为该半径的原点球指示函数，$b_y(v)=\int_{\mathbb R^2}I_y(v,z)\,dz$，$v\in\mathbb R^{119}$。交体积是两个平移指示函数的内积。再对最后两坐标的相对位移积分，利用极坐标得

$$
\begin{aligned}
 f(\|x-x'\|)&=\int_{\|x-x'\|}^\infty tG_p(t)\,dt\\
 &=\frac1{2\pi}\int_{\mathbb R^2}
       G_p(\sqrt{\|x-x'\|^2+\|z\|^2})\,dz\\
 &=\frac{4^m}{2\pi\omega_{2m}}\int d\nu(y)
    \int_{\mathbb R^{119}} b_y(v-x)b_y(v-x')\,dv .
\end{aligned}
\tag{20}
$$

最后一行中先对相对位移积分，得到第二个球的边缘积分，再对第一个球的末两坐标积分。全是非负积分，取 $x=x'$ 时等于 $f(0)=1$，所以确为 $L^2$ 空间中单位向量的内积。对复可观测量取这个空间的复化。对任意实数 $p\ge K$，取 $n=\lfloor p/K\rfloor\ge1$，则 $K\le p/n\le2K$。把 $w_{p/n}$ 的向量取 $n$ 重张量积就给出 $w_p$，也包括零值。这样验证的是实际幂次，未假设正定性对任意分数幂封闭。例如 $\alpha=2K$ 时 $\beta=1/2$ 也在范围内。取 $\alpha=1,\ \beta=63.5$ 则实际幂次本身也不是整数。

**各周期的分割。** 设 $h_0=\lfloor l/2\rfloor$。平移坐标原点及交换两半后，所有反射如下。表中的区间含端点，穿面边按层号列出，每一横向位置各有一条。

| 周期与反射 | 正半格点层 | 固定层 | 穿面边 |
| --- | --- | --- | --- |
| $l=2h_0,\ j\mapsto-j$ | $0,\ldots,h_0$ | $0,h_0$ | 无 |
| $l=2h_0,\ j\mapsto1-j$ | $1,\ldots,h_0$ | 无 | $(0,1),(h_0,h_0+1)$ |
| $l=2h_0+1,\ j\mapsto-j$ | $0,\ldots,h_0$ | $0$ | $(h_0,h_0+1)$ |

因为平移使 $b_0$ 改变偶数，奇周期只有一类，偶周期按奇偶性分为两类。$l=5$ 时正半部为 $0,1,2$，另一半为 $0,4,3$，在层 $0$ 共用变量并把层 $2,3$ 间的穿面链积分掉。基准测度在反射下不变，包含反向链的 Haar 反演。小方格只改变位置、起点或取逆，反向的 $d_e$ 相同，故全密度也不变。

**整层的积分。** 对每个被切开的格链层，用 $\Sigma$ 表示横向格点集。按反射对应横向坐标，记负侧和正侧的相邻切片数据为 $A=(A_e,n_x^-)$、$B=(B_e,n_x^+)$，这里 $A_e,B_e$ 暂指完整的横向 $G$ 链。令 $k_x$ 为从正侧到负侧的穿面输运，必要时取原链的逆。它们在基准测度下服从 $G^\Sigma$ 的乘积 Haar 概率。每个横向正边 $e=(x,y)$ 对应的穿面方格及每条穿面希格斯边给出

$$
 A_e k_y B_e^{-1}k_x^{-1}
     =A_e(k_x B_e k_y^{-1})^{-1},\qquad
 \|n_x^- -W(k_x)n_x^+\| .
$$

第二个式子取各 $x\in\Sigma$ 一次。因 $\mathcal R$ 酉，$\|\mathcal R(uv^{-1})-I\|_{\rm HS}=\|\mathcal R(u)-\mathcal R(v)\|_{\rm HS}$。于是穿面因子的乘积恰为 $\mathcal K(A,kB)$，其中

$$
\begin{aligned}
 \mathcal K(A,B)
 &=\prod_{e\subset\Sigma}w_p(L\|\mathcal R(A_e)-\mathcal R(B_e)\|_{\rm HS}/a)\\
 &\quad{}\times\prod_{x\in\Sigma}w_p(L\|n_x^--n_x^+\|/d).
\end{aligned}
\tag{21}
$$

$kB$ 使用同一个切片规范变换，所有相邻方格和希格斯边共享相应的 $k_x$。按式 (20) 及其张量积推广，$\mathcal K(A,B)=\langle v(A),v(B)\rangle$，内积第二项线性。向量范数为一，内积连续，由差的范数平方可知向量随切片数据连续，因而可作 Hilbert 空间积分。同步变换两侧保持式 (21) 不变，故以 $\bar v(A)=\int v(hA)\,dh$ 记

$$
 \int\mathcal K(A,kB)\,dk
 =\iint\mathcal K(hA,kB)\,dh\,dk
 =\langle\bar v(A),\bar v(B)\rangle .
 \tag{22}
$$

第一个等式用 $h^{-1}k$ 的 Haar 不变性。这里没有固定穿面输运，也没有逐个方格独立平均同一条链。

将反射后的负半部与正半部用同一坐标描述。记 $b$ 为所有固定切片数据，$z$ 为其余正半部变量。把完全落在固定面内的因子乘成 $W_0(b)$，其余完全落在正半部内的因子乘成 $W_+(b,z)$。负半部是同一函数的另一份。余下的每个因子必为式 (21) 中的一项，因为一个方格在法向至多跨一个格距。把各穿面层的正侧 $\bar v$ 取张量积，记作 $\Phi(b,z)$。两层情形的穿面链在基准测度下彼此独立。没有穿面层时取 $\Phi=1$，此时完全不需要式 (20)，任意 $p>0$ 都适用。以 $d\lambda_0,d\lambda_+$ 表示相应的基准乘积概率，缺少的变量按单点计。将式 (22) 代回原积分，得

$$
\begin{aligned}
 Z_p\!\int(\Theta F)F\,d\mu_p
 =\int W_0(b)\left\|
 \int W_+(b,z)F(b,z)\Phi(b,z)\,d\lambda_+(z)
 \right\|^2 d\lambda_0(b).
\end{aligned}
\tag{23}
$$

所有因子有界，故可换序。特别是两半共用的边界变量只积一次。等号为零当且仅当内层向量对 $W_0d\lambda_0$ 几乎处处为零。取 $F=1$ 时式 (9) 左端为一。反射保持 $\mu_p$，故由 Cauchy–Schwarz 不等式及截断，式 (9) 延至正半部的 $L^2$ 闭包，式 (23) 的内层映射也按范数连续延拓。

若半径不对称，在固定半径扇区内反射方向等于把原柱送到 $r_x\phi_{\vartheta x}/r_{\vartheta x}$。直接交换原柱会换到另一扇区。事实上若一对反射点的半径不同，取二者之间的数 $s$，正侧可观测量 $\|\phi_x\|-s$ 与直接反射所得函数的乘积恒负。故原柱版本的半径条件不可略去。

**2.6 同一支集上的外尔体积与流**

由式 (10)、(13)、(14)，支集落在开域 $\mathcal N=\{\delta<1,\ b(\delta)<\Delta\}$ 内，因而也在 $\{\delta<2,\ \gamma>0\}$ 内。现在按 [@thm-ou-apph-native-higgs-weyl-line] 的第 2 部分（引文 2）和 [@thm-ou-apph-native-higgs-current-locality] 及其证明（引文 1，§§3–7）使用原构造。前者处理 $5^4$，后者给出这里全部矩形格及共同实符号的结论。令

$$
\begin{aligned}
 Q_R&=(1+\chi)/2,\quad P_R=(1+\operatorname{sign}H_R^W)/2,\\
 \mathscr L&=\bigotimes_{R=D^*,\Lambda^2D}
     [\det\operatorname{im}Q_R\otimes(\det\operatorname{im}P_R)^*].
\end{aligned}
$$

按 $D^*,\Lambda^2D$ 的次序取直和 $P,Q$，行列式取最高外幂，$\det 0=\mathbb C$。$P_t$ 为式 (4) 路径上的正谱投影，$\rho$ 为直和空间的格点作用，$F_0=\rho((a')^{-1})$，即引文 1 式 (3) 的标架矩阵 $F$，故 $P=F_0 P_1 F_0^\dagger$。在平行端点用引文 1 §3 的四元数配对基给出 $Q,P_0$ 的单位体积 $q_0,p_0$。后者沿端点场的变化平行。令 $p_1$ 是由 $\dot K_t=[\dot P_t,P_t]K_t,\ K_0=I$ 输运的 $p_0$。光滑等变单位截面为 $\sigma=(a')^{-1}\cdot(q_0\otimes p_1^\vee)$，其中 $p_1^\vee$ 为复线性对偶，$p_1^\vee(p_1)=1$。合并正谱秩为偶数，无须两侧秩相等。对 $Q\,d,P\,d$ 诱导的相对联络，写 $\nabla\sigma=i j\sigma$。引文 1 式 (6)、(10)–(12) 给出

$$
\begin{aligned}
 i j(A)&=-\operatorname{Tr}(P_1 F_0^\dagger (A F_0))
 -\int_0^1\operatorname{Tr}(P_t[\dot P_t,A P_t])\,dt,\\
 i\,dj(A,B)&=-\operatorname{Tr}(P[A P,B P]),\\
 j(\xi^\#)&=-i\operatorname{Tr}((Q-P)\rho_*(\xi)),\\
 \exp(-i\!\int_\Gamma j)
 &=\frac{\det(\rho(k)^{-1}|_{\operatorname{im}Q})}
 {\det(1-P_{\rm in}+P_{\rm in}\rho(k)^{-1}K_\Gamma)} .
\end{aligned}
\tag{24}
$$

这里 $A,B$ 作方向微分，$A F_0$ 指整个标架矩阵的导数。$dj(A,B)=A j(B)-B j(A)-j([A,B])$。$\xi^\#$ 同时改变链 $\xi_x U_{xy}-U_{xy}\xi_y$ 和方向 $dW(\xi_x)n_x$，单点支承的 $\xi$ 给出该点的 Ward 恒等式。固定规范变换保持流，场依赖的规范变换还须在变换后计入 $\dot k k^{-1}$ 的规范方向项。$\Gamma$ 是开域 $\{\delta<2,\gamma>0\}$ 内任意从 $b_{\rm in}$ 到 $k b_{\rm in}$ 的分段光滑路，$P_{\rm in}=P(b_{\rm in})$，$K_\Gamma$ 沿原投影输运。分子为一，分母体现正谱行列式的对偶。$k=1$ 包含全部回路，包括不可缩的回路。除去相应指数相位后的输运与路径无关，无须裸输运回路平凡。

中心 $(t^{-2}I_3,t^3I_2)$ 对线的指数为 $3\kappa$。取 $z=t^3$，引文 1 式 (18) 给出 $\sigma(U,z\phi)=z^\kappa\sigma(U,\phi)$ 及 $\sum_x j_x(i n_x)=\kappa$。若 $L_V=(\det V)^{-1}$，则 $\kappa=r_{\mathbf1}+r_{V\otimes L_V}-r_{L_V}-r_V$，此处 $r_E$ 是平行端点的正谱秩。$\kappa=0$ 恰好消去共同相位的依赖，不能据此消去任意方向。固定相位保持流。若共同相位随场变化，局部写作 $e^{i\theta}$，则拉回的流增加 $\kappa\,d\theta$，因为这些秩在有隙路径上不变。这个整数与式 (8) 的刚度无关。保留标架导数正是为了保留该相位约定。

具体取引文 1 式 (7) 的 $d_*=d$ 与式 (6) 的 $g$。记 $\mu=\frac14\log(1+g/20)$。在单链左乘的反厄米生成元（在 $D$ 上范数至多一）和单点 $SU(2)$ 生成元（范数至多一，作用于 $n_x$）方向，记固定生成元的微分为 $D_\alpha$、$D_\beta$，此处下标只是方向标号。以支承点集（链取两端）间最短周期图距为 $D_{\alpha\beta}$，则

$$
\begin{aligned}
 \|P_t(x,y)\|&\le L_0 e^{-\mu\operatorname{dist}(x,y)},\\
 |j_\alpha|&\le C_0,\qquad
 |D_\beta j_\alpha|\le C_1 e^{-2\mu(D_{\alpha\beta}-8)_+}.
\end{aligned}
\tag{25}
$$

$L_0,C_0,C_1$ 取引文 1 §5 式 (13)–(16) 的常数，只依赖上述余量和固定模板。式 (25) 包括四种有序变化、同点与绕回。边界点的导数取自开域。引文 1 §6 式 (17) 还允许同格子、同符号和同生成元下的两场在远处作有限改变，二者各满足余量即可，无须连接路径。径向分量为零。对链取 $\omega_\alpha=1$，对原柱的固定单位变化取 $\omega_\alpha=1/r_x$。此时流系数界为 $C_0 \omega_\alpha$，导数界中 $C_1$ 换为 $(C_1+4C_0)\omega_\alpha \omega_\beta$，包括同点。若要在原变量中统一控制，可规定 $r_x\ge r_{\min}>0$。半径为零时方向无定义。$g\downarrow0$ 时所给指数率趋零，$d_*\uparrow2$ 时标架导数估计失去统一控制。局域性是流系数的指数估计，既未给出总流与体积无关的界，也未给出流的严格有限作用程。至此定理得证。

:::

## 3. 作用量的选择与物理问题 {#sec-ou-apph-native-higgs-positive-scope}

**有限格子的边界。** ARGUED。引文 2 在原 $5^4$ 上的全域障碍保留其周期磁场惯性数据前提，并由符号平均分别处理自旋结构。这里的局部硬零避开了有隙配对空间中稳定子非平凡作用于线的场，因为式 (14) 和 §2.6 在支集上给出等变单位截面。若在全空间处处采用有限实作用量，正密度会给每个非空开集正质量。这样的支集会包含 $\delta=2$ 的场，直接违背要求的反极点余量。引文 2 的障碍与本构造相容。式 (13) 和式 (23) 都不使用磁场数表。

$\beta=0$ 或 $\alpha=0$ 不在定义内。若把所有零次幂都取一，就得到全基准测度。若从 $p>0$ 令 $p\downarrow0$，支配收敛给出限制到 $\Omega$ 再归一化的基准测度，两种约定不同。没有从小幂次极限推出跨格链的反射正性。$a=0$ 或 $d=0$ 不能代入式 (8)。若改为强制每个方格平坦或每条边平行，这些事件的基准测度为零，因固定其余变量后一个方格已指定一条 Haar 链，或一条边已指定一个圆球方向。当 $c\downarrow0$ 时，式 (6) 迫使两个截断与所保证的谱隙下界都趋零。固定正截断和有限格子，令 $p\to\infty$。此时  $W_1=1$ 的集合恰由平坦方格与平行方向组成，因为 $D^*$ 忠实。在其任一开邻域的非空紧补集上，$W_1$ 的最大值 $s$ 严格小于一。因而  $\{W_1>(1+s)/2\}$ 有正测度，两处的幂次之比给出补集概率趋零。这不选择极限中的真空。本文不交换零温、热力学或连续极限。

引文 4 H.3.1 的有限开空间盒使用双自旋壁、热核和有序半历史。在热圆上按伴随反序粘合，普通热迹给出平方范数，插入奇偶性的周期闭合可给出两种符号，固定链的普通费米因子也可为负。H.3.2 的壁标量在周期 $5^4$ 上删去空间绕回链、匹配时间符号并拉回后，在核可逆处仍有平凡规范特征。式 (9) 检验的是周期格上式 (8) 的玻色测度。这项检验没有把双自旋壁等同于四自旋正谱空间，也没有证明行列式、截面、费米积分的反射正性。这里不推断单步转移、连续极限的反射正性或整个振荡引力理论的正性。无质量外尔映射仍可能有零模，需要源插入。

**加入五步外尔场。** 在空间周期、时间反周期的 $5^4$ 格子上，保持同一局部权重，取任意容许截断、有限实幂 $p\ge63$ 和希格斯对齐给出的体积相位。若两个闭半格共用时间零层，且共轭线性反射满足 [@thm-ou-apph-native-weyl-closed-half-obstruction] 的乘法、标量和像条件，则未经费米真空归一化的带源泛函在偶部上不满足混合反射正性。对规范不变偶部施加相应条件，结论仍成立。正性会迫使一个含共用幂零元的矩为零，但积掉全部穿面链后，该矩的实部严格为正。这个论证无需反射连续。[@thm-ou-apph-native-weyl-continuous-lift-obstruction] 则在平坦背景的四环面上计算第二陈特征，由此独立地排除该定理所述的连续全场提升。仅可测的提升本身是否存在仍未判定。

**增加了哪些选择。** MODEL。引文 3 第 1–3 条在极小圆弧单纯复形 $\mathcal K$ 上以共同钟 $\nu_0=c_{\rm light}/\ell_P$ 比较水平联络、垂直希格斯折叠和铰链角亏，给出符号振荡泛函

$$
 \mathcal Z_{\text{AF-GUT}}=
 \sum_{\{\Delta\mathcal T_\epsilon,U_\ell,\Phi_H,\psi\}}
 \exp i\left(
 \Phi_{\text{arc-gauge}}[U_\ell]
 +\Phi_{\text{Higgs-Zitter}}[U_\ell,\Phi_H,\psi]
 +\frac1{8\pi}\sum_{h\in\mathcal K^{(1)}} N_h\delta_h(\Delta\mathcal T_\epsilon)\right).
 \qquad\text{(26)}
$$

这里 $\delta_h=2\pi-\sum_{s\ni h}\theta_s$ 是 Regge 角亏。按引文 5 H.6.1，乘积覆盖群以圆周荷 $6Y$ 通过 $(A_3,A_2,z)\mapsto(z^{-2}A_3,z^3 A_2)$ 作用在本文的有效群上，$A_j\in SU(j)$、$|z|=1$。对 $(A,B)\in G$ 取 $z^6=\det B$ 给出满射，核为 $(z^2I_3,z^{-3}I_2,z)$，$z^6=1$。这只说明场上的有效作用。式 (8) 采用了第 4 条的整代迹读法，另选周期欧氏格、每个坐标方格一次、最近邻单位柱差、式 (7) 的形状与硬零、两个截断、裸刚度及逆温度。半径外给，所有方向相位保留。规范不变性本身允许各不可约块不同的权重，不能推出这个普适读法。这里没有从式 (26) 作 Wick 旋转，也没有指定物理的联合权重。

**从内部迹到时空度量。** 式 (16) 确定各生成元的相对刚度。若分别给六类元方格的负对数赋正权重 $w_{ij}$，规范场的导数型何时来自一个度量？[@thm-ou-apph-native-principal-geometry] 给出的充要条件是 $w_{12}w_{34}=w_{13}w_{24}=w_{14}w_{23}$。此时逆度量在坐标链中必为对角阵。五步外尔场与平直雷吉格共用的逆度量却要求[有一条公共坐标轴的平面之间出现混合项](appendix-h-native-principal-geometry.md#sec-ou-apph-native-principal-couplings)。在原权重下，式 (17) 对未破缺的色方向没有贡献，因而这项障碍在物理偏振上仍然存在。

在引文 3、5 的单代 KO 维数六有限谱模型中，$\phi$ 是总四元数矩阵的第二列。用 $s=\|\phi\|^2=r_x^2$，$m_j=|y_\nu|^{2j}+|y_e|^{2j}+3|y_u|^{2j}+3|y_d|^{2j}$，并以 $M$ 表示 Majorana 输入，有限 Dirac 算子 $D_F$ 的全迹给出引文 5 H.6.3 的裸势

$$
\begin{aligned}
 P_F(s)&=a_F\operatorname{Re}\operatorname{tr}D_F^4
          -b_F\operatorname{Re}\operatorname{tr}D_F^2\\
 &=4a_Fm_2s^2-4(b_Fm_1-2a_F|M|^2|y_\nu|^2)s
       +2a_F|M|^4-2b_F|M|^2 .
\end{aligned}
\tag{27}
$$

实系数、复 Yukawa 和 Majorana 参数均为输入。$a_F>0,m_2>0$ 时，配方得唯一极小点 $s=\max(0,(b_Fm_1-2a_F|M|^2|y_\nu|^2)/(2a_Fm_2))$，分子为零也取零。$m_2=0$ 时势恒定。$m_2>0$ 时，$a_F<0$ 无下界，$a_F=0$ 则依 $b_F>0,=0,<0$ 分别无下界、恒定、仅在零处极小。在固定半径下加入 $\sum_x P_F(r_x^2)$ 只改变配分函数的整体因子 $\exp(-\beta\sum_x P_F(r_x^2))$，归一化测度不变。引文 5 H.6.6 在静态开盒、普通闭合、单位时间输运、零源、Gauss 投影前得到的输运双线性响应，也没有指定式 (7)。

**算术与物理边界。** 引文 6 所列经典 RH 给出非平凡零点 $\rho=1/2+i\gamma_\rho$ 的位置。按解析重数的计数、零点隔离与显式公式中的解析估计另有各自的前提。引文 5 H.6.7 所述带标记的半步流还需给定零点出现次数上的严格正概率及有限正计数增益。该增益与 $\kappa_{\rm arc}$ 是不同输入。式 (1)–(25) 不使用 RH、零点统计或算术钟的物理实现。

OPEN。引文 3 的四问与引文 6 的同一主联络、零事后拟合标准仍为 **4/4 MODEL，0/4 第一性原理**。一个共同作用量仍须完成以下四项。

1. 从格子到连续的匹配、重阈值、高圈项和普朗克尺度引力修正中导出规范耦合与绝对质量单位，同时得到希格斯势、希格斯质量及电弱层级 $v/M_P\sim10^{-17}$。
2. 选出恰好三代手征费米子，控制镜像退耦，建立严格局部、规范不变、无倍增的四维相互作用手征测度和连续极限。
3. 在同一真空中导出可迁移的 Yukawa 矩阵、CKM 与 PMNS 混合、CP 规律和中微子质量算子，含重扇区反馈。确定 $qqq\ell/M_P^2$ 等六维算子的紫外系数是否全阶消失，以及质子寿命的相应预言。
4. 从角亏与共同钟的负载导出四维洛伦兹、微分同胚协变的无质量螺旋度 $\pm2$ 传播和牛顿常数，在控制电弱势与截断敏感性的同时，不预设宇宙视界而导出正的 $\Lambda_{\rm cos}\ell_P^2\sim10^{-122}$。

此处新增的相容性是，同一条有曲率涨落的局部玻色测度，可以在其完整支集上使用原外尔体积和指数局域流，同时保持普适规范刚度与混合反射正性。

## 4. 引文定位 {#sec-ou-apph-native-higgs-positive-sources}

以下按所用英文版定位。

1. Auric 与 Lexa，《Omega Unification》，附录 H，[五步外尔行列式线上的希格斯测度流的指数局域性](https://github.com/the-omega-institute/trureturing-books/blob/9d2e2a5a92e3cc8e4d0f89304b2fe950d9c54921/books/omega-unification/en/appendix-h-native-higgs-current-locality.md#L7-L415)，§1 定理与 §§2–7 的证明。§2 给出式 (5) 所用的自由符号正性及对齐路径估计。§§3–7 给出式 (24)–(25) 的适用范围。
2. Auric 与 Lexa，《Omega Unification》，附录 H，[弱希格斯双重态与五步外尔行列式线](https://github.com/the-omega-institute/trureturing-books/blob/9d2e2a5a92e3cc8e4d0f89304b2fe950d9c54921/books/omega-unification/en/appendix-h-native-higgs-weyl-line.md#L7-L324)，§1 定理与 §§2–6 的证明。比较 [§7.2.2 的两种标架构造](https://github.com/the-omega-institute/trureturing-books/blob/9d2e2a5a92e3cc8e4d0f89304b2fe950d9c54921/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md#L453-L467)。质量 $-1$ 的四向块使用对偶于本文的物质和正谱行列式，不能为式 (13) 提供谱隙。
3. Auric，《量子计算的几何直觉》，[§33.9.1 主联络第 1–4 条与 §33.9.2 的迹约定](https://github.com/the-omega-institute/trureturing-books/blob/0d97fd43ad1b1c1456cd8c820d0a4c759599349f/books/quantum-geometry/en/ch39-s11-af-gut-arc-field-grand-unification.md#L26-L96)，[§33.9.4 的四问](https://github.com/the-omega-institute/trureturing-books/blob/0d97fd43ad1b1c1456cd8c820d0a4c759599349f/books/quantum-geometry/en/ch39-s11-af-gut-arc-field-grand-unification.md#L351-L359)，[单代 KO 维数六有限谱三元组的约定](https://github.com/the-omega-institute/trureturing-books/blob/0d97fd43ad1b1c1456cd8c820d0a4c759599349f/books/quantum-geometry/en/ch39-s11-af-gut-arc-field-grand-unification.md#L441-L443)。
4. 《Omega Unification》，[H.3.1–2 的热迹与外尔线](https://github.com/the-omega-institute/trureturing-books/blob/9d2e2a5a92e3cc8e4d0f89304b2fe950d9c54921/books/omega-unification/en/appendix-h-h16-euclidean-regulator.md#L9-L564)，特别是热圆反射和相对行列式方向。另见 [C.11.1 对单因子与实际幂次的区分](https://github.com/the-omega-institute/trureturing-books/blob/0d97fd43ad1b1c1456cd8c820d0a4c759599349f/books/omega-unification/en/appendix-c-winding-vacua.md#L5-L15)。式 (18)–(23) 直接验证这里所需的混合检验。
5. 《Omega Unification》，[H.6 开篇的 Yukawa 矩及 H.6.1–3 的表示、柱和裸谱势](https://github.com/the-omega-institute/trureturing-books/blob/9d2e2a5a92e3cc8e4d0f89304b2fe950d9c54921/books/omega-unification/en/appendix-h-h16-spectral-higgs.md#L3-L212)，[H.6.6–7 的响应与物理输入](https://github.com/the-omega-institute/trureturing-books/blob/9d2e2a5a92e3cc8e4d0f89304b2fe950d9c54921/books/omega-unification/en/appendix-h-h16-spectral-higgs.md#L277-L406)。
6. 《Omega Unification》，[序言 §§0.1–2 的问题与 RH 声明](https://github.com/the-omega-institute/trureturing-books/blob/0d97fd43ad1b1c1456cd8c820d0a4c759599349f/books/omega-unification/en/README.md#L10-L56)，[§15.1 的判据与零点计数实例](https://github.com/the-omega-institute/trureturing-books/blob/0d97fd43ad1b1c1456cd8c820d0a4c759599349f/books/omega-unification/en/ch15-unified-verdict-and-open-roadmap.md#L1-L27)。
