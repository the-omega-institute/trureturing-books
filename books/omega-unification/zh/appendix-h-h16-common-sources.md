# H.4 十六槽镜像壁与外尔轻模能否共用一套源？ {#sec-ou-apph-h16-common-sources}

在[镜像壁的时间格](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-thermal)上，每个时空点有两道单点门。各在门后留一份源，恰好凑成四自旋 Dirac 场的变量数。能否换一次线性坐标，就把所有轻模插入和镜像插入分开？**在任一 Wilson 核有隙的分块背景上，都得不到这样的规范等变乘积。** 即使指数为零、外尔映射可逆，十六次相互作用也迫使同一条腿上的变量留在一起。二次项再决定哪些腿相连。

若在每一道跃迁门和时间输运后也留源，情形就变了。外尔映射双射时，可以从这些辅助变量中取出自由轻模高斯因子。若只问撤去其余源后轻模的读数，物种旋转又给出一道选择定则。最后我们回到原来的等时产生、湮灭算符，先看线性变换在任意跃迁下的限制，再问非线性变换能否绕过去。

以下为有限维的书面论证（ARGUED）。比较均在固定链上、高斯定律的群平均之前进行，泛函不归一化。只有 H.4.6 的具体磁场例子和该背景上的推论用到两项条件性惯性读数。

## H.4.1 同一组链上的壁与独立源 {#sec-ou-apph-h16-gates}

沿用[第七章 §7.3.3](ch07-chiral-three-generations.md#sec-ou-ch07-smg-balanced-selection-and-leakage) 和 [H.3.1](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-thermal) 的槽次序。令 $D_5=V\oplus W=\mathbb C^3\oplus\mathbb C^2$，取

$$
\begin{aligned}
G&=G_6=S(U(3)\times U(2)),\\
R_{16}&=\wedge^2 D_5\oplus D_5^*\oplus\mathbf1,\\
L&=R_{16}\otimes I_2 .
\end{aligned}
$$

从 $SU(3)\times SU(2)\times U(1)$ 到 $G$ 的映射把 $(A_3,A_2,z)$ 送到 $\operatorname{diag}(z^{-2}A_3,z^3A_2)$。令 $z^6$ 等于弱块行列式就能取到原像。核恰由 $z^6=1$ 的 $(z^2 I_3,z^{-3}I_2,z)$ 组成。按

$$
\begin{aligned}
&(Q_{\rm quark},u^c,d^c,L_{\rm lep},e^c,\nu^c)\\
&=(V\otimes W,\wedge^2 V,V^*,W^*,\wedge^2 W,\mathbf1)
\end{aligned}
$$

排列物种，其重数与 $Y_6=\operatorname{diag}(-2,-2,-2,3,3)$ 的权分别为

$$
d=(6,3,3,2,1,1),\qquad y=(1,-4,2,-3,6,0).
$$

用有序坐标基及其诱导的外积基，每槽内依次取自旋 $0,1$，站点按字典序。开盒 $\Lambda=\{0,\ldots,4\}^3$ 上取完整的 Fock 空间 $\wedge^\bullet(\bigoplus_\Lambda\mathbb C^{32})$。每点有 $32$ 个物理模，满足正则反对易关系（CAR）$\{c_i,c_j^\dagger\}=\delta_{ij}$、$\{c_i,c_j\}=0$。单点作用为

$$
\begin{aligned}
H_{16}&=-g(A+A^\dagger),\qquad A=\mathcal O_{16}^\dagger,\\
A&=\sum_s T_6(s_1,\ldots,s_{12})T_2(s_{13},\ldots,s_{16})
\prod_{i=1}^{16}c_{i,s_i}^\dagger,\\
T_m(s)&=\mathbf1_{|s|=m}K_m(-1)^r r!(m-r)!,\\
r&=\sum_{i=1}^m s_i,\qquad K_6=36,\quad K_2=1 .
\end{aligned}
$$

这里 $s$ 是二进制字，$|s|$ 数相应 $2m$ 位中的一，乘积按槽递增。两个弱双重态物种全取零，其余全取一，系数就是 $51840$。反序的符号为 $(-1)^{120}=1$。每个物种内自旋系数对称，产生算符的反对易便让规范指标交替，给出该物种的行列式。把两两配对的本征值相乘，在 $G$ 上得到总因子 $\det R_{16}=(\det D_5)^{4-1}=1$。每个产生字给各物种的粒子数加上同一个向量 $d$。

在周期图 $(\mathbb Z/5)^4$ 上，$U_\mu(n)$ 从 $n+\hat\mu$ 输运到 $n$，变换为 $k_n U_\mu(n) k_{n+\hat\mu}^{-1}$。去掉空间绕回链，记第 $j$ 片保留的空间链为 $U_j$，令 $v_{j,x}=U_4(x,j)^{-1}$，于是逐点有 $v_j\mapsto k_{j+1}v_j k_j^{-1}$。被删链可任填，故限制到有隙域之前这是等变满射。

四个自旋符号 $\eta_\mu=\pm1$ 任取。空间符号在壁上消失。时间符号写成 $\eta_4=(-1)^{1+\sigma}$，普通迹取 $\sigma=0$，插入宇称取 $\sigma=1$。时间片指标模五。取 $a,u,g>0$、$t\in\mathbb R$、$\beta=5a$。

**一步中门的次序。**

开边 $e=xy$ 从 $y=x+\hat i$ 指向 $x$。两端上的 $q_e$ 对角块为零，上、下非对角块分别为 $L(U_{xy}),L(U_{xy})^\dagger$，二次量子化生成元为 $h_e=c_x^\dagger L(U_{xy})c_y+\mathrm{h.c.}$。按轴和较小坐标的奇偶分成六个匹配，依固定次序施行。每条匹配边上 $q_e^2=1$，故用

$$
e^{-atq_e/2}=\cosh(at/2)I-\sinh(at/2)q_e
$$

作门，未配对处取恒等。记这六层单粒子矩阵的乘积为 $B_j$，先作用的写在右边。令 $\Gamma$ 为各阶外幂的直和，$r(v)=\bigoplus_x L(v_x)$，并记

$$
\begin{aligned}
C&=e^{ag(A+A^\dagger)/2},\qquad \mathcal C=\prod_x C_x,\\
\mathcal D_j&=\Gamma(B_j)\mathcal C .
\end{aligned}
$$

微分外幂正给出 $h_e$，所以这里用的是精确跃迁门。物质一步和迹为

$$
\begin{aligned}
\mathcal T_j&=\mathcal D_{j+1}^\dagger\Gamma(r(v_j))\mathcal D_j,\\
w_\sigma&=\operatorname{tr}\big[(-1)^{\sigma N_f}\mathcal T_4\cdots\mathcal T_0\big].
\end{aligned}
$$

每步的两半磁权和电热核放在物质多项式之外，合为

$$
\begin{aligned}
&e^{-a(M(U_{j+1})+M(U_j))/2}
 \prod_{e=xy}p_a(U_{j+1,e}v_{j,y}U_{j,e}^{-1}v_{j,x}^{-1}),\\
&M(U)=u^{-2}\sum_{\square}(5-\operatorname{Re}\operatorname{Tr}_{D_5}U_\square).
\end{aligned}
$$

开盒单位方面各计一次。$u^2 C_2/2$ 的紧群热核与 Casimir 本征值为

$$
\begin{aligned}
p_a(w)&=\sum_\lambda \dim(\lambda)\chi_\lambda(w)e^{-au^2 c_\lambda/2},\\
c_\lambda&=(p^2+pr+r^2+3p+3r)/3\\
&\quad+\ell(\ell+2)/4+q^2/60 .
\end{aligned}
$$

这里 $\lambda$ 遍历在上述核上平凡的不可约表示，色标号 $(p,r)$、弱标号 $\ell$、荷 $q$。维数多项式增长，指数中有二次衰减，故绝对收敛。特征标正交性给出总质量一，连通性和热方程强极值原理给出 $a>0$ 时严格正性。这些标量不影响源的分解。

所有保留链和时间输运均用概率 Haar 测度，包括边界顶点。顶点作用为 $f(U)\mapsto\Gamma(r(k))f(k^{-1}U)$，其中 $k^{-1}U$ 按链的两端变换。由反演和平移不变性，平均就是向不变向量的正交投影。将它代入热卷积，对输入链作顶点变换 $U\mapsto vU$，恰得上式热核的自变量和 $\Gamma(r(v))$。这样每一步都施行完整的 Gauss 投影。热核自变量按共轭变换，物质步按两端表示变换。我们比较平均前的被积式。拉回既不添空间绕回项，也不添第五跳。限制比较背景不改变壁原有的 Haar 积分律。

**怎样保留插入？**

行、列都用独立的奇生成元。占据基用递增子集编号，定义

$$
\begin{aligned}
F_T(b,x)&=\sum_{I,J} b_I^\uparrow T_{IJ}x_J^\downarrow,\\
\mathcal I_z f&=[z_1\bar z_1\cdots z_n\bar z_n]\exp(-\bar z z)f .
\end{aligned}
$$

箭头指乘法次序。取系数前把外部符号移到左边。在 $\mathcal I_z(z_I^\downarrow\bar z_J^\uparrow)$ 中，从最内一对起逐次移出匹配的偶对，缺的对由 $1+z_i\bar z_i$ 补齐。未配对则为零，故结果为 $\delta_{IJ}$。于是收缩 $F_T(b,z)F_{T'}(\bar z,x)$ 得 $F_{TT'}(b,x)$。闭合 $F_T(\eta_4\bar z,z)$ 时将行块移过输入，得到所需的 $\sum_I(-\eta_4)^{|I|}T_{II}$。按子式展开又有

$$
F_{\Gamma(M)}(b,x)=e^{bMx},\qquad F_{T\Gamma(M)}(b,x)=F_T(b,Mx).
$$

不相交的偶门可直接相乘。按块排列时，把第一门的输入移过第二门的两组变量，符号因偶性为正，输入便成反序。改变模次序同时置换两个外积基。这就是有限相干态分解（参见 Palumbo [1, (20)–(22)]）。

把十个单点层按时间循环编号为 $h$，每片先到达层、后出发层。前一单点层到第 $h$ 层之间的单粒子乘积记为 $M_h$。出发层取恒等，到达第 $j+1$ 片则取

$$
B_{j+1}^\dagger r(v_j)B_j ,
$$

从 $4$ 回到 $0$ 时还要乘 $\eta_4$。所有门保持宇称，特别是 $F_C(\eta_4 Y,X)=F_C(Y,\eta_4 X)$，故可把符号放在这次输运上。源按此约定定义。若把闭合处移过带源的分解，场与对偶源都要乘相应符号。跃迁生成元无迹，$\det L=1$，每片维数为偶，故每个 $M_h$ 可逆且行列式为一。

每个单点层后留 $4000=125\cdot32$ 对 $z_h,\bar z_h$。在不再附权的成对顶次取系数约定下，物质密度为

$$
\begin{aligned}
W_g&=\exp\Big(-\sum_h\bar z_h z_h\Big)\prod_{h,x} F_C(Y_{hx},X_{hx}),\\
Y_h&=\bar z_h,\qquad X_h=M_h z_{h-1}.
\end{aligned}\tag{1}
$$

下标 $x$ 取站点分量。用新变量写，指数为 $-\sum_h Y_{h-1}M_h^{-1}X_h$。偶维列块的循环置换与各 $M_h$ 合计行列式为一。原来耦合到 $z_{h-1}$ 的源也要代入 $M_h^{-1}X_h$。由端点变换律，每个门的 $X,Y$ 分别按本站的 $L$ 与其对偶变换，成对 Jacobian 相消。这给出输入、输出各自带独立源的等价坐标，共 $40000$ 列变量和 $40000$ 行变量。每个时空点两次分解的是同一组 $32$ 模。

**从源逐项读回密度。**

固定长度为 $n$ 的场坐标 $\theta$ 的次序，取对偶源 $s$，令

$$
Z_W(s)=[\theta_1\cdots\theta_n]\, W(\theta)\exp\Big(\sum_i s_i\theta_i\Big).
\tag{2}
$$

若 $W$ 为偶多项式，$s_I^\uparrow$ 的系数为

$$
(-1)^{|I|(|I|-1)/2}\operatorname{sgn}(I^c,I)
[\theta_{I^c}^\uparrow]W .
\tag{3}
$$

置换依次拼接两个递增表。展开 $\prod_i(1+s_i\theta_i)$，把源移到左边，就得到这个符号。由此能读出含零方向在内的所有矩。式 (1) 的门系数可逐个把有序 CAR 字作用在占据子集上，增删一个模的符号由前面已占模数的奇偶决定，禁止的操作给零。也可令 $X_0=A+A^\dagger$，在互异本征值上写出精确谱多项式

$$
C=\sum_\lambda e^{ag\lambda/2}\prod_{\mu\ne\lambda}
\frac{X_0-\mu}{\lambda-\mu}.
$$

换元 $\theta=T\xi$ 时源变为 $sT$，顶次字代入后乘 $\det T$，故测度乘 $\det(T)^{-1}$。规范输运取对偶作用。若长 $n_1,n_2$ 的两块依次排列，密度为各块偶密度之积，则 (2) 等于两个变换的有序积乘 $(-1)^{n_1 n_2}$，因为第二块留下的外部系数要越过第一块场。多块依次照做。改序须另计置换符号，特别是 $m$ 对改排成先列后行要乘 $(-1)^{m(m-1)/2}$。

所问乘积恒等式须对**所有独立源**成立。容许线性换元、相应行列式、次序符号与任一非零背景标量。各因子可有任意偶多项式密度。没有混合源前因子或共同隐变量积分，不删方向，也不添源。由 (2)–(3)，每个系数恰有一个补集，故这等价于场空间直和上的密度分解。

即使先给出源多项式因子，也可逐块反演。这里 $W_g(0)=\prod_{h,x}C_{00}>0$，因为 $C$ 正定。它除符号外恰是用齐全部源的系数。各因子的顶次源系数因而非零。固定其余块的顶次项，可知每个因子的奇偶性等于该块的长度模二，反演后密度就是偶的。方形源映射也须满秩，否则顶次字会消失。无源迹读的是密度的顶次项，即使它为零，上述反演仍成立。

## H.4.2 五步外尔映射及每个秩上的插入 {#sec-ou-apph-h16-null}

在[周期图的粗糙差分格式](appendix-a.md#sec-ou-appa-period-five-cartan-readings)中，$D_5^*,\wedge^2D_5$ 两块的质量都取 $139/40$，并给惰性单态 $\nu^c$ 加上同质量的自由格式。总空间 $\mathcal H_D$ 的维数为 $625\cdot4\cdot16=40000$。对内部指标与站点作移位

$$
\begin{aligned}
(T_i f)(n)&=\eta_i^{\mathbf1_{n_i=4}}R_{16}(U_i(n)) f(n+\hat i),\quad i\le4,\\
T_5&=(T_1T_2T_3T_4)^\dagger .
\end{aligned}
$$

用通常的 Pauli 矩阵 $X,Y,Z$ 定义

$$
\begin{aligned}
(\gamma_1,\ldots,\gamma_4)&=(X\otimes1,Y\otimes1,Z\otimes X,Z\otimes Y),\\
\chi&=\gamma_1\gamma_2\gamma_3\gamma_4 ,\\
v_i&=\gamma_i-\frac{1-1/\sqrt5}{4}\sum_{\mu=1}^4\gamma_\mu\quad(i\le4),\\
v_5&=-\sum_{i=1}^4 v_i .
\end{aligned}
$$

此处 $v_i$ 为自旋矩阵，与时间链有别。Wilson 核及其投影为

$$
\begin{aligned}
H^W&=\tfrac{61}{40}\chi\otimes1+
 \sum_{i=1}^5\left(\tfrac12\chi(v_i-1)\otimes T_i+\mathrm{h.c.}\right),\\
\varepsilon&=\operatorname{sign} H^W,\qquad D_{\rm ov}=1+\chi\varepsilon,\\
P&=(1+\varepsilon)/2,\qquad Q=(1+\chi)/2,\\
R&=1-P,\qquad S=1-Q .
\end{aligned}
$$

这里 $61/40=5-139/40$。以后只取 $H^W$ 可逆的背景。端点矩阵沿第五条路径也逐一相消，故上述算符在$\mathcal H_D$ 上的顶点作用 $\rho(k)$ 下协变，并保持物种。对预解式沿包围正谱或负谱的围道积分，便知符号投影局部光滑。下文也用投影表示其像。

**零模要由哪些源补齐？** 轻模取 $P$ 中的列与 $Q^*$ 中的行，互补模取 $R$ 中的列与 $S^*$ 中的行。

由 $\varepsilon^2=\chi^2=1$，

$$
\begin{aligned}
D_{\rm ov}P&=Q D_{\rm ov}=2QP,\\
D_{\rm ov}R&=S D_{\rm ov}=2SR .
\end{aligned}
$$

分别取 $P,Q,R,S$ 的正交归一列标架 $p,q,r,s$。轻模作用 $\bar c\,D_L c$ 中 $D_L=q^\dagger D_{\rm ov}p$。列核与行零空间（取伴随后）分别为

$$
K=P\cap S,\qquad C'=Q\cap R .
$$

因为 $D_L$ 代表两倍投影，伴随代表两倍反向投影。互补动能映射 $s^\dagger D_{\rm ov}r$ 则交换 $K,C'$ 的角色。由秩与零度的关系，

$$
\begin{aligned}
I&=\dim Q-\dim P=-\tfrac12\operatorname{Tr}\varepsilon\\
 &=\dim C'-\dim K=\dim R-\dim S .
\end{aligned}
$$

半迹公式用到了 $\operatorname{Tr}\chi=0$，对每个物种和下文保留完整自旋的块均成立。在任意共同不变子空间上，秩差应取该空间上的 $\tfrac12\operatorname{Tr}(\chi-\varepsilon)$。例如自由全周期零动量处的一条 $\chi=+1$ 直线上 $\varepsilon=-1$，秩差为一，只取 $\varepsilon$ 的负半迹却是 $1/2$。核与余核的公式不需要迹平衡。全空间上 $\dim Q=\dim S=20000$。不假定零模数已达最小值。

对秩为 $l$ 的 $m\times n$ 动能矩阵取奇异标架，密度就是 $\prod_{i=1}^l(1-\sigma_i\bar c_i c_i)$，其中 $\sigma_i>0$。单项式插入必须补齐 $n-l$ 个零列和 $m-l$ 个零行。每个正奇异值对要么两者全插，此时密度取一，要么都不插，此时取 $-\sigma_i\bar c_i c_i$。按指定次序取顶次，系数就是相应标量之积乘置换符号。由多线性或 (3) 即得所有系数。

只插全部零变量，所得模为 $\prod_i\sigma_i$（空积为一），次数 $n+m-2l$ 最低。真空项非零当且仅当 $m=n=l$，最高次源项总非零。轻模在物种基下每个非零单项式检验的列数减行数逐物种等于 $-I$。额外成对零模提高最低次数，不改变差值。

对维数至多为二的固定紧有限 CW 参数空间 $B$、可能非平凡的系数丛 $E\to B\times T$ 上连续竖直光滑的 Hermitian 联络族，以及固定共同标量边界特征，[@thm-ou-apph-native-integral-family-index] 在整系数 $K^0(B)$ 中识别同一源不平衡：采用定向自旋分次 $\Gamma=-\chi$ 时，$[Q_N]-[P_N]=-3\operatorname{Ind}_{\mathbb C}(D_E^+)$。一个对整个族统一的谱隙和阈值适用于每个充分细、满足 $5\mid N$ 的原相容网格。格点类仍为 $[Q_N]=2[V_N]$ 及 $[P_N]+4[V_N]=3[P_{W,N}]$，其中 $V_N=\bigoplus_xE|_{B\times\{x\}}$。实际 $D_5^*,\Lambda^2D_5$ 与惰性块全部保留。[完整论证](appendix-h-native-integral-family-index.md)把三个自由锥连接到此拓扑响应，并不将全部源系数、相位或相互作用识别成三个独立副本。

**先验算一个自由槽。**

取动量 $e^{5i\theta_i}=\eta_i$（$i\le4$），$\theta_5=-\sum_{i=1}^4\theta_i$。符号矩阵为

$$
\begin{aligned}
H^W&=\chi(b+i f),\\
b&=61/40-\sum_{i=1}^5\cos\theta_i,\qquad
f=\sum_{i=1}^5 v_i\sin\theta_i .
\end{aligned}
$$

Clifford 关系给出 $(H^W)^2=(b^2+|f|^2)1$，范数取 $\gamma$ 基下的欧氏范数。由反对易性，$H^W$ 无迹。前四个 $v_i$ 的系数矩阵本征值为 $1,1,1,1/\sqrt5$，故线性无关。于是 $f=0$ 当且仅当五个正弦全相等。把五角模 $2\pi$ 写成 $\theta$ 或 $\pi-\theta$，其中 $|\theta|\le\pi/2$，后一种有 $k$ 个，则

$$
\begin{aligned}
(5-2k)\theta+k\pi&=0\bmod 2\pi,\\
\sum_i\cos\theta_i&=(5-2k)\cos\theta .
\end{aligned}
$$

$k\ge2$ 时和至多为一，$k=1$ 时 $\theta=\pm\pi/3$，和为 $3/2$。$k=0$ 时 $\theta=0,\pm2\pi/5$，和至少为 $5(\sqrt5-1)/4>61/40$。故自由核从不闭隙，每个动量有二正二负。

这里 $D_{\rm ov}=1+(b+if)/\sqrt{b^2+|f|^2}$。对角化 $f$ 可知，零点恰在 $f=0,b<0$，此时整块为零。符合的正是 $k=0$ 的三个动量，只有全周期自旋才允许。每个动量在每槽给出两种手征各两个零模，每槽合计各六个。单位链只要有一个非平凡扭转，轻模映射就是双射。

## H.4.3 每步两道单点门的全部线性分解 {#sec-ou-apph-h16-site-products}

两边都有 $40000$ 列和同样多的行。要检验这样的配对，先放宽要求，甚至允许行列、站点、时刻任意混合。

::: {.theorem #thm-ou-apph-h16-site-products title="单点门上全部独立源的线性乘积分解" status="written-proof" proof="pf-ou-apph-h16-site-products" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.4.3, site-gate source products" request="https://github.com/the-omega-institute/trureturing-requests/issues/2176"}
在 H.4.1 的壁上按 (1)–(3) 保留每步两个单点层后的全部源。允许任意可逆复线性源识别、独立的相互作用因子及非零背景标量。除去因子内部换元，所有乘积恰由下列连通分量的任意分组给出。

- $t=0$ 时有 $125$ 个分量，每个空间点的整条时间柱为一个分量。
- $t\ne0$ 时只有一个分量。

任取四个自旋符号，在每个 Wilson 核有隙的 $G$ 背景上，即使识别依赖于背景，也无规范等变乘积能对应 H.4.2 的轻模和互补空间。把整个惰性物种划给互补空间，结论仍成立。
:::

::: {.proof #pf-ou-apph-h16-site-products}
由 H.4.1，密度的常数项严格为正，故即使无源迹为零，也可取 $\log(W_g/W_g(0))$ 的有限幂零展开。偶多项式交换，故乘积等价于对数在各直和项上分开相加。将对数的 $k$ 次部分记成交替形式 $F_k$，沿其余直和项向任一项投影，记投影为 $E$，则

$$
F_k(Ev,w,\ldots)=F_k(v,Ew,\ldots).
\tag{4}
$$

因为只有所有自变量都落在同一直和项上的取值才可能留下。

**十六次纯项。**

记 $\mathfrak a=A|0\rangle$，$b_*=\|\mathfrak a\|^2$。每个括号在给定 $r$ 时有 $\binom mr^2$ 个字。每项系数平方乘此数得 $(K_m m!)^2$，故每个括号的模方为 $(m+1)(K_m m!)^2$，两者相乘得

$$
b_*=21\cdot51840^2 .
$$

$m$ 为偶，互补字系数相等。只有互补字才能填满单点。交错排列再按槽内排序，符号为 $(-1)^{120+8}=1$。于是 $A^2|0\rangle=b_*|32\rangle$，同样配对得 $A^\dagger|32\rangle=\mathfrak a$。在 $|0\rangle,\mathfrak a/\sqrt{b_*},|32\rangle$ 上，$X_0$ 是两条边权均为 $\sqrt{b_*}$ 的三点链，故 $X_0^3=2b_*X_0$。令 $\lambda=ag\sqrt{2b_*}/2$，指数展开给出

$$
\begin{aligned}
C_{00}&=(1+\cosh\lambda)/2,\\
(C|0\rangle)_{16}&=\frac{\sinh\lambda}{\sqrt{2b_*}}\mathfrak a .
\end{aligned}
$$

把每个 $32$ 维的 $X_{hx}$ 或 $Y_{hx}$ 空间称为一条腿。由厄米性、实系数和反序符号，$F_{16}$ 在每条腿上的纯项都是 H.4.1 的有序自旋张量乘 $\sinh\lambda/(\sqrt{2b_*} C_{00})\ne0$。确实，门中每项的输出次数减输入次数都是十六的倍数，归一化对数保留此性质。没有更低的正次纯项，故对数展开中的二次及更高幂不影响这个纯项。在总次数十六处，余下只可能是同一道门内的双次数 $(8,8)$。门间连接的指数只贡献二次项。

**一次收缩就能分辨每个槽。**

纯项的第一变量收缩无核。缺不同槽留下的支撑互不相交。对缺槽的任一自旋，可选其余自旋使两个括号恰好满足重量条件。反向自旋给零，选定字系数非零，从而分出每个分量。

固定一条腿 $H$，取 $v$ 在其余腿的直和中，(4) 的另外十五个自变量都在 $H$ 中。右边至少十四个自变量仍在 $H$，又有一个在外，按双次数只能给零。左边检验 $(Ev)_H$ 的纯项收缩，故它为零。遍历 $H$ 得 $E$ 保持每条腿。把任意向量逐腿与十五个自变量收缩，也知整个 $F_{16}$ 的根空间（第一变量收缩的核）为零。

在一条腿内，令 $v$ 属于槽 $i$，检验其像在另一槽 $k$ 的分量。把 $w$ 放在第三槽 $j$，余下十四个自变量占据除 $j,k$ 外所有槽。式 (4) 右边重复槽 $i$，左边只有槽 $k$ 的分量能贡献。分别补齐 $k$ 的两种自旋，就排除了像的这两个分量。故 $E$ 逐槽作用。再取分属两括号的槽 $i,j$，任给两处自旋 $s,r$。两个重量条件独立，余下十四个自变量可以强制选中这对自旋。消去公共的带符号非零系数，得

$$
(E_i v)_s w_r=v_s(E_j w)_r .
$$

这对任意槽向量成立。先让一边取偏离指定自旋的基向量，另一边对准，就消去非对角元。再让两边都对准，便知对应对角元相等。跨括号的比较连通所有对角元，由幂等性，$E$ 在整条腿上只能是零或恒等。

**二次项把哪些腿连起来？**

对数无一次项，二次项是

$$
\sum_{h,x}Y_{hx}\,(C_{11}/C_{00})\,X_{hx}
-\sum_h Y_{h-1}M_h^{-1}X_h .
\tag{5}
$$

$C_{11}$ 是 $C$ 到单粒子态的压缩，因而正定。两和连接的腿对互异。(4) 迫使每个非零块两端的投影值相等，先连起每道门的两条腿，再借恒等连接连起每个顶点的两层。

$t=0$ 时其余连接逐点可逆，恰留下各条时间柱。$t\ne0$ 时，把 $M_h^{-1}$ 限制到一个惰性自旋。除闭合符号外，时间输运为恒等。逆匹配层对角元为正，匹配边上的非对角元为 $\sinh(at/2)$。必要时用同一个空间二分符号 $(-1)^{x_1+x_2+x_3}$ 共轭，使之全正。反序的伴随层也如此。去掉闭合符号后各路径没有抵消。全程不动给出每个对角元，只动一次给出每个有向最近邻元，开盒因而连通所有时间柱。

反过来，(1) 的高次作用都在门内，连接也都留在各分量内，故任意分组都给出乘积，允许空直和项。这里用到了 $ag>0$。若 $g=0$，单点符号成为 $e^{YX}$，上述刚性论证不再适用。

最后看规范等变性。$Y_6$ 生成的常值圆群固定每个分块背景。由权表，即使混合行列，不动方向也只有惰性变量。由 H.4.2 的自由计算，$P\oplus Q^*$ 有 $1250+1250=2500$ 个不动方向。$t=0$ 时一整柱有 $10\cdot2\cdot2=40$ 个，任意并都凑不出 $2500$。只保留带荷轻模又要求零个，而非空并做不到。$t\ne0$ 时连不要求等变的非平凡乘积都不存在。全程无需非平凡的行列式特征标。
:::

## H.4.4 留下全部十五层时的辅助高斯因子 {#sec-ou-apph-h16-auxiliary}

把已经合成的跃迁与时间输运重新逐层写开。每加一次相干态分解，就多出可以独立求导的源。它能携带哪种轻模？

::: {.theorem #thm-ou-apph-h16-aux-products title="全部层的乘积分类与自由外尔因子" status="written-proof" proof="pf-ou-apph-h16-aux-products" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.4.4, all-layer auxiliary products" request="https://github.com/the-omega-institute/trureturing-requests/issues/2177"}
在 [@thm-ou-apph-h16-site-products] 的条件下，每步在两个单点层、十二个匹配层和一个时间输运层后都保留独立源。显式线性换元给出 (1) 乘 $260000$ 个非奇异辅助高斯对。除原分量的分组与因子内换元外，乘积分解的全部自由度恰为辅助空间的正交直和分解，正交性取自二次项对应的交替双线性形式。

在 Wilson 核有隙的背景上，允许任意余因子并计入实际换元行列式，自由重叠轻模积分可分出当且仅当 $D_L$ 为双射。这个因子完全来自辅助对，且可等变地取出。
:::

::: {.proof #pf-ou-apph-h16-aux-products}
相邻单点层之间的单粒子矩阵按时间记为 $U_1,\ldots,U_m$（此处指层矩阵，含必要的闭合符号）。第一道单点层之后起共有 $m+1$ 组 $\psi_i,\bar\psi_i$，$0\le i\le m$。接到相互作用的两条腿是 $\bar\psi_0,\psi_m$，连接的整个指数为

$$
-\sum_{i=0}^m \bar\psi_i\psi_i+\sum_{i=1}^m\bar\psi_i U_i\psi_{i-1}.
$$

$m>0$ 时将 $\psi_0,\ldots,\psi_{m-1}$ 叠成列 $z$，令 $b=(\bar\psi_1,\ldots,\bar\psi_m)$。取上双对角块矩阵 $T$，主对角为 $U_i$，上副对角为 $-1$。记 $e$ 为末块嵌入，$f$ 为首块取出，则上式为

$$
\begin{aligned}
&(b-\bar\psi_0 fT^{-1})T(z-T^{-1}e\psi_m)\\
&\quad-\bar\psi_0 fT^{-1}e\psi_m .
\end{aligned}
$$

回代得 $fT^{-1}e=(U_m\cdots U_1)^{-1}$。$m=0$ 时只取末项，矩阵用恒等。留下的相互作用密度正是 $X,Y$ 坐标下的 (1)。两个平移的行列式为一。令

$$
\begin{aligned}
b_{\rm aux}&=-(b-\bar\psi_0 fT^{-1})T,\\
z_{\rm aux}&=z-T^{-1}e\psi_m ,
\end{aligned}
$$

就得到 $-b_{\rm aux}z_{\rm aux}$。各层行列式为一，每片大小 $4000$，故 $\det(-T)=1$。交换偶维块无符号，每片重排符号为 $(-1)^{4000\cdot3999/2}=1$。辅助指数单独成对取顶次得一。端点协变性使 $T$ 将列块表示交织到行块的对偶表示，故换元等变，新行与新列对偶。原源耦合须代入逆变换。剪切混合了源，只保留部分原源未必给出新坐标中的乘积。

这里 $m=0$ 或 $13$，总计 $5\cdot15\cdot4000=300000$ 对，辅助对有 $260000$ 个。把辅助行列合称 $A_0$，把 (1) 的场空间记为 $G_0$。由 H.4.3，$F_{16}$ 的根空间恰为 $A_0$，由 (4) 每个乘积投影都保持它。$F_2$ 无交叉项且在 $A_0$ 上非奇异，故 $A_0$ 的 $F_2$ 正交空间恰为 $G_0$。即使 $F_2$ 在 $G_0$ 上奇异，(4) 仍保证投影保持 $G_0$。

所以投影分别约化两个空间，在 $A_0$ 上给出关于交替形式两两正交的直和项。各项限制非奇异，因为在本项中与全项配对为零的向量也与整个辅助空间配对为零。反之，每个这样的直和配上 H.4.3 的任一分组，都把对数分开。

纯高斯直和项本身没有十六次项，又无混合项，必在 $F_{16}$ 的根空间里。因此其二次项对应的交替形式非奇异。由 H.4.2，轻模因子须有双射 $D_L$。反过来，每步取一个辅助列块及其新对偶行，例如出发门后对应 $\psi_0$ 的块。它们合起来恰承载所有顶点的双自旋表示。用固定自旋基选逐点的等距同构 $J_+$ 到 $Q$，交织规范作用。在选出的对中代入

$$
\begin{aligned}
z_{\rm aux}&=J_+^\dagger D_{\rm ov}p c,\\
b_{\rm aux}&=\bar c q^\dagger J_+ .
\end{aligned}
$$

这是内在映射 $J_+^\dagger D_{\rm ov}|_P$ 和行限制到 $J_+$ 的标架表示，恰在上述条件下可逆。指数成为 $-\bar c D_L c$。两普通行列式乘积为 $\det D_L$，因为 $J_+J_+^\dagger=Q$，所以测度乘 $\det(D_L)^{-1}$。$20000$ 对排成先列后行符号为正。例如

$$
j z_{\rm aux}+b_{\rm aux}\bar j
\ \longmapsto\
j J_+^\dagger D_{\rm ov}p c+\bar c q^\dagger J_+\bar j .
$$

双射使每个轻模检验都能实现。高斯真空行列式与 Jacobian 正好相消。这里没有多出一份独立的物理动力学，出现轻模零点时这个换元失效。
:::

## H.4.5 共同 Dirac 场的体积元与回路输运 {#sec-ou-apph-h16-volumes}

即使作用不分解，一个周期 Dirac 场的测度仍可逐项计算。写成

$$
\Psi=pc+rh,\qquad\bar\Psi=\bar c q^\dagger+\bar h s^\dagger .
\tag{6}
$$

耦合到列的源右乘 $p,r$。行写在源前时，源列左乘 $q^\dagger,s^\dagger$（若用 (2)，把奇源移过行须变号）。由酉标架的逆变换可恢复独立的投影源。从环境空间先列后行的次序改到 $c,\bar c,h,\bar h$，顶次取系数须乘

$$
(-1)^{\dim Q\dim R}\frac{\det[q\ s]}{\det[p\ r]} .
\tag{7}
$$

因为把行转成列坐标后，矩阵是拼接标架的复共轭，而 $\bar c$ 要跨过 $h$。这里符号为正。若再把源变换写成乘积，仍须计入 H.4.1 的乘积符号。式 (7) 对不等手征秩同样有效。

轻模体积线为 $\mathcal L=\det Q\otimes(\det P)^*$。按 H.4.1 的物种序排列，等价于计入固定置换后取各物种线的张量积。图 $i$ 上的最高外积标架 $e_i$ 满足 $e_j=e_i\tau_{ij}$ 和 $k e_i(U)=e_j(kU)\alpha_{ji}$，其中

$$
\begin{aligned}
\tau_{ij}&=\frac{\det(q_i^\dagger q_j)}{\det(p_i^\dagger p_j)},\\
\alpha_{ji}&=\frac{\det(q_j(kU)^\dagger\rho(k)q_i(U))}
 {\det(p_j(kU)^\dagger\rho(k)p_i(U))}.
\end{aligned}
$$

复合即得余循环律。若 $p\mapsto pA,q\mapsto qB$，原被积式中代入 $c=A c_{\rm new},\bar c=\bar c_{\rm new}B^\dagger$。故新坐标中读出的系数为旧值的 $\det A/\det B$ 倍，正是标架比的倒数。

对协变密度与一同输运的插入，在 $kU$ 处新场坐标为 $A_p c,\bar c A_q^\dagger$，其中 $A_p=p_j(kU)^\dagger\rho(k)p_i(U)$，$A_q$ 同理。代入新取系数式，测度乘 $\det A_q/\det A_p=\alpha_{ji}$。混合密度时这些是联合取系数中的相应因子。互补式换用 $r,s$。局部选行列式相等的两套拼接标架，分块取行列式，由环境规范矩阵相同知两组余循环互逆。任意标架下 (7) 实现同一抵消。

沿任意分段光滑路径解 $\dot V=[\dot P,P]V,\ V(0)=1$。生成元斜自伴、无迹且等于 $[\dot R,R]$。微分投影关系得 $P\dot P P=0$ 和 $[[\dot P,P],P]=\dot P$，故 $V^\dagger P V=P(0)$ 且 $\det V=1$。每条回路上 $\det P$ 的返回因子为

$$
\det(1-P(0)+P(0)V(1)),
$$

$\det R$ 上则取倒数。$Q$ 固定，轻模线取 $P$ 返回因子的倒数。若端点由 $k$ 识别，列空间用 $\rho(k)^{-1}V(1)$，参照空间用 $\rho(k)^{-1}$。两条线的返回因子相乘仍为一，因为所得是两个全空间行列式之比。这是有限维的 Kato 输运与行列式函子。

单独一条线上，从基点单位向量出发，用光滑乘性路径相位去除输运的相位，所得单位向量与路径无关，当且仅当该相位在**每条**闭路上等于有向返回因子。回到基点给出必要性，其他点的回路可用路径共轭到基点。把两条竞争路径中的一条反向再拼接，就得充分性。在每个连通有隙分支上局部取光滑路径，便得光滑性。下降到规范商还须满足端点余循环，包括稳定子与无穷小规范变分。这区分了 Lüscher [2, §§3, 5–6, 8，特别是 (5.10)、(6.6)] 的流方程和全局检验。线性代数本身不给时空局域估计。

对 [@thm-ou-apph-native-integral-family-index] 指定的光滑紧参数族，此相对线是整系数虚类 $[Q_N]-[P_N]=-3\operatorname{Ind}_{\mathbb C}(D_E^+)$ 的行列式。这是原生比较在行列式线上的必要结论，也保留挠元信息。类恒等式既不选择截面，也不等同 Kato 联络或源相位；上述回路、规范下降与局域性仍是另外的义务。

## H.4.6 规范特征标平凡时的物种 Ward 障碍 {#sec-ou-apph-h16-ward}

不再要求作用分解。把其余源全关掉，能否至少读出轻模的全部高斯矩？这一次要数的是插入带的物种荷。

按 H.4.1 次序取 $\alpha=(1,-1,-1,1,-1,-1)$，物种 $i$ 的列乘 $e^{i\phi\alpha_i}$，行乘其逆。$\alpha\cdot d=0$。有序字使每个门矩阵元的占据改变量都是 $d$ 的整数倍，跃迁与时间输运又分别保持各物种。因此门符号、成对权、闭合与规范平均都保持此旋转。各投影保持物种，交织旋转的换元继承这一对称性。单靠规范不变性并不保证它。

考察 (6) 的完整 Dirac 对，允许再加任意多成对的壁分解变量或其他权为相反单位荷的变量对。取系数中性、旋转不变的任意偶多项式密度，容许混合相互作用。用正则投影插入，或用交织旋转且保持仅插轻模这一含义的识别。确切地，关掉其余源后，每个定权轻模检验须由同权插入表示。要留下 H.4.2 的轻模泛函，就必须在局部标架中对所有这类检验得到同一非零倍数的高斯读数。也可只在成对壁变量上按此要求读系数。

::: {.theorem #thm-ou-apph-h16-species-ward title="仅插轻模的物种选择定则与补偿下界" status="written-proof" proof="pf-ou-apph-h16-species-ward" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.4.6, species Ward obstruction and sharp compensation" request="https://github.com/the-omega-institute/trureturing-requests/issues/2178"}
记六个物种的指数向量为 $\mathbf I$。上述联合积分若 $\alpha\cdot\mathbf I\ne0$，则关掉其余源后，在局部标架中不可能对所有轻模检验给出 H.4.2 的高斯泛函乘同一个非零常数。

假设质量 $139/40$ 时两种周期单位磁权 $k=\pm1$ 的 $100$ 维块各有 $50-n_+=2$，$n_+$ 为正本征值数。则对每种自旋结构都有连通有隙分支，$\mathbf I=(300,0,0,100,0,0)$。在下述代表场上，整个规范稳定子在轻模线上作用平凡。要让轻扇区中非零的零模检验在联合积分中存活，至少还需 $400$ 个绝对物种荷为一的基本场，等号要求全为正荷。

在该代表场上，改用下述含精确壁门的模型 (9)，取 $t=0$，并严格要求

$$
\beta>\frac{\log(2^{32}-1)}{g(\sqrt2-1)\sqrt{b_*}},
\qquad b_*=21\cdot51840^2 .
$$

此时两种闭合均可恰用 $400$ 个补偿场得到非零联合系数。
:::

::: {.proof #pf-ou-apph-h16-species-ward}
轻模顶次字的权为 $-\alpha\cdot\mathbf I$，互补顶次字为 $+\alpha\cdot\mathbf I$，全体顶次字为零权。从不变密度乘插入中取全体顶次，比较所有 $\phi$ 的相位，即知非零权插入一律消失。H.4.2 的高斯零模插入却有权 $-\alpha\cdot\mathbf I$，在轻模积分中非零。权非零就矛盾，即使混合密度没有独立镜像积分也一样。

若有独立不变的镜像因子，其每个存活插入须有权 $+\alpha\cdot\mathbf I$。若保留所有满足 $\prod_i z_i^{d_i}=1$ 的物种旋转，则插入的列数减行数向量须落在 $\mathbf I+\mathbb Z d$。因为与镜像顶次字的指数差给出这个环面上的平凡特征标，微分得它正比于 $d$，再由 $d_6=1$ 知比例为整数。保持物种的壁代入与物种对角动能有此更强对称性。各分量求和即得模十六的同余。

**每种自旋结构的代表场。**

取 $\zeta=e^{2\pi i/5}$，$b=(0,0,0,1,-1)$。背景 $U_*$ 在基本表示第 $i$ 轴上沿四个方向的对角元依次为

$$
(1,\zeta^{b_i n_1},1,\zeta^{b_i n_3}).
$$

若 $\eta_\mu=-1$，再把该方向绕回链乘 $\operatorname{diag}(I_3,-I_2)$。所有链都在 $G$ 中。每个弱双重态上的绕回符号遂与自旋符号抵消，重建的第五条路径也如此。其余槽只见自由带符号移位，因为弱行列式为一。故 H.4.2 处理了所有自旋下的弱单态。

每个双重态分量看到的是模五周期磁权 $k=1$ 或 $-1$。对方向 $2,4$ 作 Fourier 变换得 $25$ 块。每个平面中 $k$ 模五可逆，平移平面的第一坐标即可吸收钟矩阵的 Fourier 相位。余下的一对算符就是五点循环移位 $f(i)\mapsto f(i+1)$ 与对角钟 $\zeta^{ki}$。两平面取张量积，第五步取有序积的伴随。连同四维自旋，恰为[附录 A.9](appendix-a.md#sec-ou-appa-period-five-cartan-readings) 所用的 $100$ 维磁块。

**条件性数值输入**仅为[第七章 §7.3.1](ch07-chiral-three-generations.md#sec-ch07-rough-measure)、附录 A.9 及下列磁场复算中这两种周期单位磁权各自的 $50-n_+=2$。这里不重新认证惯性。可逆性却能分开验证。在 $\mathbb Q(i,\zeta,\sqrt5)$ 的代数整数环中添入 $5$ 的逆元，模一个在 $2$ 上方的素理想约化。整扩张保证存在这样的素理想，添入 $5$ 的逆元后它仍是素理想。所有移位及伴随的元都在此环中。

$20(v_i-1)$ 及其伴随也在环中且约化为零，因为 $(1+\sqrt5)/2$ 是代数整数，$5-\sqrt5$ 是代数整数的两倍。对 $v_5$ 求和也成立。于是 $40H^W$ 约化为 $61\chi\otimes1$，由 $\chi^2=1$ 可逆，原行列式必非零。这个论证不计正负号，也没有靠约化或连续性把周期惯性赋给扭转块。

条件下每个双重态分量的指数为 $25\cdot2=50$，所以

$$
\begin{aligned}
\mathbf I&=(300,0,0,100,0,0),\\
\dim P&=19600,\qquad\dim R=20400,\\
\alpha\cdot\mathbf I&=400 .
\end{aligned}
$$

稳定子是常值的 $S(U(3)\times U(1)\times U(1))$。基于一点的 $12$ 方面在色空间和两条弱轴上有三个互异本征值。稳定该背景的顶点值必须与它交换，而这个中心化子与每条链交换。沿连通图平行传播便强制常值。反过来这些常值都稳定背景。对 $(A_3,b_1,b_2)$，H.4.5 给出的线特征标为

$$
(\det A_3)^{100}(b_1 b_2)^{150}(b_1 b_2)^{-50}=1.
$$

每条弱轴上夸克每色的重数空间指数为 $50$，轻子取弱相位的逆，其他指数皆零，且 $\det A_3\,b_1b_2=1$。非零奇异子空间由动能同构成对抵消，故轻模零列与零行的外积也有平凡稳定子特征标（线特征标的逆），检验可沿规范轨道输运。规范特征标和 $400$ 被十六整除这两项都看不出物种失配。

物种秩由投影光滑性局部常值，所以整个连通有隙分支都有这一障碍。分支在链流形中开，由乘积 Haar 测度的全支撑知其测度为正。这只描述比较背景，不给带符号积分指派概率。权 $-400$ 的轻模零模插入需要权 $+400$ 的补偿。基本场权为 $\pm1$，故至少用 $400$ 个，恰用这么多时只能全为正权。

**改用一步一组边界变量。**

先按 H.4.1 合成步内各层，每片只在步边界为每个模留一对，得

$$
\begin{aligned}
W_1(\xi,\bar\xi)&=e^{-\sum_j\bar\xi_j\xi_j}
 \prod_{j=0}^4 F_{\mathcal T_j}(\delta_j\bar\xi_{j+1},\xi_j),\\
\delta_j&=1\ (j<4),\qquad \delta_4=\eta_4 .
\end{aligned}\tag{8}
$$

这里有 $20000$ 对，成对取顶次恰为 $w_\sigma$。在 (1) 中保留每片到达层和出发层之间的变量，积掉其他变量，把闭合符号移到输出，就得 (8)。这个边缘积分可独立插入的变量更少。H.4.3–4 未分类它的任意乘积。

取周期空间的 (6)，仿照 $J_+$ 固定逐点双自旋等距同构 $J_-$ 到 $S$。设 $B:R\to\mathcal W$ 是保持物种、规范协变的线性映射，$\mathcal W$ 为 (8) 的 $20000$ 维壁列空间。把密度改为

$$
e^{-\bar c D_L c}\,
 W_1(B r h,\ \bar h s^\dagger J_-).
\tag{9}
$$

拉回 H.4.1 的标量权，用 (7) 和独立的轻模、互补源，壁插入也作同样代入。没有另加镜像动能项。动力学和独立变量都已改变。常数项非零时可提出它，以归一化密度的有限对数的负值作作用量。(9) 本身不用除法。任意秩下，(8) 各单项式按 $B r$ 和 $s^\dagger J_-$ 的子式展开，即取外幂，再用 (3) 和 H.4.2 得到全部系数。适配坐标中 $B r$ 看不见的方向必须由插入提供。重叠动能的零方向却未必在相互作用顶点中缺席。

**如何使指定的四百个方向恰好缺席？**

在 $U_*$ 上，每条夸克弱轴承载色表示乘该轴相位，轻子轴承载逆相位。块内的移位与投影在色因子上为恒等，只作用于重数空间。由 H.4.2，每条轴每色或每个轻子副本的 $C'$ 重数比 $K$ 多 $50$。在 $C'$ 中为夸克和轻子的每条轴各选 $50$ 个重数方向，夸克取完整色因子，得到维数 $2(3+1)50=400$ 的 $E_*$，权全为 $+1$。

其余物种指数为零，自由自旋与站点重数相等。故 $R\ominus E_*$ 与 $S$ 逐块等重。重数空间取酉同构，内部因子取恒等，再接 $J_-^\dagger$。在 $E_*$ 和 $P$ 上延拓为零，所得环境矩阵 $B_*$ 交织稳定子，在 $R$ 上满射且核恰为 $E_*$。

为作光滑等变延拓，令紧顶点群 $\mathcal K$ 按 $k\cdot F=\rho_{\mathcal W}(k) F\rho(k)^\dagger$ 作用，$\rho_{\mathcal W}$ 是双自旋表示。坐标链矩阵用不变的欧氏距离，取光滑非负函数 $\varphi$，在零点为正，在非负轴上的支撑包含于 $[0,1)$。令

$$
F_\delta(U)=c_\delta\int_{\mathcal K}
\varphi(\|U-kU_*\|^2/\delta^2)\, k\cdot B_*\,dk .
$$

$c_\delta$ 把 $U_*$ 处的标量积分归一化，因单位元附近为正而存在。紧群积分给出光滑性，Haar 平移给出等变性，物种仍保持。在 $U_*$ 处令 $\delta\downarrow0$，缩小的支撑上 $k\cdot B_*$ 一致趋于 $B_*$，否则紧性给出收敛子列，其极限在稳定子中，与交织性矛盾。故 $F_\delta(U_*)\to B_*$。

这些值张成有限维矩阵空间的闭子空间，因此可从中取基，有限线性组合出 $B_*$。对映射本身用同一组合，再限制到 $R(U)$，即得 $B$。满射性只在代表场处需要。此延拓不保证局域性。

在镜像标架 $r$ 中把 $E_*$ 排在最前，按递增次序插入它的 $400$ 个列坐标的积。在 (9) 的镜像因子中，余下变量按 $h,\bar h$ 取顶次，得

$$
\det(B r_{\rm rest})\,\det(s^\dagger J_-)\,w_\sigma .
\tag{10}
$$

壁的列和行各沿原序，$20000$ 对重排符号为正。那 $400$ 个坐标在密度中缺席，其余代入是方阵，故只有 (8) 的顶次字有贡献，两个行列式在此模都为一。镜像真空项为零。壁读数经 $B$ 看不见这 $400$ 个独立坐标。按上面的双重态行列式计算，补偿外积也有平凡稳定子特征标。

**精确壁门给出非零系数。**

取 $t=0$。单点门与规范输运交换，偶算符逐点分解。每点取宇称的 $\sigma$ 次幂、酉回路输运与 $e^{\beta g X_0}$ 之积的迹。H.4.3 的三点链由偶单态组成，$X_0$ 在其上的本征值为 $0,\pm\sqrt{2b_*}$。其余谱的模至多为 $\sqrt{b_*}$，可按占据型逐一看出。

同时有双占槽和空槽时两项都给零。对任一非空真子集，若其中各槽单占而其余为空，产生项将该集合变成双占、其余变成单占，湮灭项反向作用。两空间间矩阵的输入自旋必须与集合内产生的自旋互补，输出的单占自旋指定其余各位。除排序符号外每个张量系数恰出现一次，故 Frobenius 范数平方为 $b_*$，由奇异值知双向厄米块范数至多为 $\sqrt{b_*}$。全单占态中与 $\mathfrak a$ 正交者由互补字计算知也被消去。至此占据型已尽。

所以 $-gX_0$ 的基态唯一，宇称为偶且规范不变。提出 $e^{\beta g\sqrt{2b_*}}$ 后，每点的迹与一之差的模至多为

$$
(2^{32}-1)e^{-\beta g(\sqrt2-1)\sqrt{b_*}} .
$$

在改动后的 (9) 中取 $t=0$ 且 $\beta>\log(2^{32}-1)/(g(\sqrt2-1)\sqrt{b_*})$，此界严格小于一，两种闭合的 (10) 均非零。配上 H.4.2 的轻扇区的零模插入和非零的 (7)，恰用 $400$ 个补偿场就得到非零联合系数。此处没有取阈值等号，也没有推出积分后的配分函数非零。

事实上，同一条件下原壁在 $U_*$ 处已有 $w_\sigma\ne0$，而轻模高斯真空为零，故不可能有保持零源、把此迹写成轻模高斯真空乘有限镜像真空的乘积。全源分类还需要前面的独立论证。
:::

## H.4.7 等秩时再加一次投影的代价 {#sec-ou-apph-h16-projected}

即使秩相等，也可能丢掉插入方向。保留 (6) 及其轻模高斯密度，把 (9) 的整个镜像密度换成

$$
\begin{aligned}
&\prod_{n\in(\mathbb Z/5)^4}\exp\!\Big(
\kappa A((\bar h s^\dagger J_-)_n)\\
&\qquad +\kappa A^\dagger((J_+^\dagger r h)_n)\Big),
\qquad \kappa>0 .
\end{aligned}\tag{11}
$$

$A$ 是行上的有序产生多项式，$A^\dagger$ 是列上的反序湮灭多项式。这个周期投影顶点代替了热演化。代入交织规范作用和物种旋转，(7) 与全部独立源仍适用。每 $32$ 个变量的纯指数只有 $0,16,32$ 次，依次为 $1$、顶点乘 $\kappa$、顶次系数 $\kappa^2 b_*/2$，最后一项由 H.4.3 得出。低次或矩形情形都由外幂子式给出。设 $T=J_+^\dagger r$，未投影的列乘积为 $F$，则 $h$ 的有序子集 $J$ 上系数为

$$
\sum_{|I|=|J|} [x_I^\uparrow]F(x)\,\det T_{I,J}.
$$

行侧用行映射的转置。两系数相乘并计置换符号，再用 (3)。列过多便使真空为零。$\dim R=20000$ 时先列后行的镜像真空为

$$
\det(J_+^\dagger r)\det(s^\dagger J_-)(\kappa^2 b_*/2)^{1250}.
$$

第二个矩阵酉。全周期单位链允许五角全为 $4\pi/5$ 的动量，此时 $f=0,b>0$，$H^W=b\chi$，所以该块 $R=S$。虽然这里 $D_{\rm ov}=2$，$J_+^\dagger$ 却消去这一块，镜像真空于是为零。插入所有镜像列则留下 $\det(s^\dagger J_-)(\kappa^2 b_*/2)^{625}\ne0$。再配轻扇区的零模插入即可。也可插入整个环境顶次字，成对行列式使它规范不变，物质积分给一。这里的失效来自额外投影，和轻模物理零点有别。它既不排除这个多项式理论，也不证明另一作用的饱和。

## H.4.8 原等时 CAR 上的正则变换 {#sec-ou-apph-h16-car}

现在撤去相干态分解所添的坐标。若要求独立源由原来等时 CAR 的线性正则变换携带，能否把轻模的生成元降到二次？

::: {.corollary #cor-ou-apph-h16-canonical title="物理生成元的十六次障碍" status="written-proof" proof="pf-ou-apph-h16-canonical" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.4.8, canonical generator obstruction" request="https://github.com/the-omega-institute/trureturing-requests/issues/2179"}
在 Gauss 限制前的完整源代数上，取光滑空间链波函数，令

$$
H=(u^2/2)\sum_e C_{2,e}+M+\sum_x H_{16,x}+t\sum_e h_e .
$$

对 H.4.1 的参数，线性正则变换（允许 Bogoliubov 混合）不能把 $H$ 分成非空轻模因子上的至多二次物质项、仅含镜像 CAR 的项和纯规范项之和。此结论也适用于局部光滑依赖于链的酉实现。固定变换若交织独立源与时间复合，也排除了从恒等出发、局部一致有界、强连续且在光滑函数上分别以这些负生成元为右导数的演化族乘积。
:::

::: {.proof #pf-ou-apph-h16-canonical}
先看演化族。把乘积与恒等之差逐因子展开，每个收敛的差商再受其余强趋于恒等且一致有界的因子作用，极限不变。因此乘积恒等式要求生成元相加。未投影的一步含两半磁门与电热演化，每个半步生成元出现两次，故 $a=0$ 右导数正是 $-H$。电算符的每个谱值 $x\ge0$ 满足 $(e^{-ax}-1)/a\to-x$ 且差商模至多为 $x$，故在定义域上由支配收敛得强收敛。紧群 Laplace 算符的定义域包含光滑函数，也可在 H.4.1 的矩阵元基中分部积分得到。这不涉及孤立的一步映射。

按生成元个数过滤有限 CAR 代数。伴随分次代数就是产生和湮灭算符复线性张成空间上的外代数。确实，最高次的 CAR 是外代数关系，重排后有序无平方单项式张成全代数。$n$ 模时共有 $4^n$ 个，而在产生与湮灭字之间插入真空投影 $\prod_i(1-c_i^\dagger c_i)$ 就给出所有矩阵单位，故这些单项式也线性无关。

相互作用和的十六次符号为各点纯产生与纯湮灭形式之和乘 $-g$。由 H.4.3 的缺槽论证，第一次收缩为单射，因为不同站点或相反类型的十五次输出不可能抵消。线性正则变换保持过滤且在一次可逆。若符号仅支撑在镜像上，任何在镜像上消失的余向量都会把它收缩为零，轻模非空就有这样的非零余向量。跃迁与标量项的次数太低，不能改变矛盾。

再取随链光滑变化的酉实现 $U_f$。对链向量场 $X$，共轭微分多出 $U_f^\dagger(XU_f)$。微分对 Majorana 生成元的正交作用，知它与每个生成元的交换子线性。每个无穷小斜对称矩阵都由二次项实现，因为若 $\{\gamma_i,\gamma_j\}=2\delta_{ij}$，则 $i\ne j$ 时

$$
[\gamma_i\gamma_j,\gamma_k]=2(\delta_{jk}\gamma_i-\delta_{ik}\gamma_j).
$$

差项与全矩阵代数交换，故为标量。按固定归一化，Casimir 是不变微分平方的负和，连同系数的导数最多添四次物质项，十六次障碍仍在。只在规范单态观测量上定义的变换不在此论证内。
:::

非线性变换还能用这个符号吗？令 $n_j=c_j^\dagger c_j$。在 $n_2=0,1$ 两块上分别计算，偶酉矩阵 $e^{i\pi n_1 n_2}$ 把 $c_1$ 共轭为 $(1-2n_2)c_1$。一次变成了三次，过滤已不保持。

冻结链后可看酉变换保持的谱。零频使基态简并，正频使两个占据态在实时间迹中成对抵消。[H.5.1](appendix-h-h16-quadratic-factor.md#sec-ou-apph-h16-factor-test) 用物质总隙限定抵消的最迟时刻。在所有有限开长方盒上，$g>0$、$|t|\le\Delta/6144$ 时，基态唯一且迹到那时仍非零。该处还给出依赖盒子的两个闭区间。

若链也参与运动，电项会微分酉变换。设 $u>0$，轻模二次项可随链而变，余项只作用于链与镜像。在同一跃迁范围内，[H.5.2](appendix-h-h16-quadratic-factor.md#thm-ou-apph-h16-joint-quadratic) 用任意斜率的测试截面证明，这种分解将迫使冻结物质也分解，故投影前即使光滑的逐点酉变换非线性也做不到。[只测 Gauss 态](appendix-h-h16-quadratic-factor.md#thm-ou-apph-h16-gauss-occupation)时，固定轻模占据数却能使等式成立。

## H.4.9 比较的范围与出处 {#sec-ou-apph-h16-common-references}

Wilson 核可逆、$D_{\rm ov}$ 的零度和多体激发隙回答三个不同问题。H.4.6 的单点估计在这里控制零跃迁迹。(9)、(11) 给出改变动力学后的成对源积分。H.4.3–4 要求保留指定的全部源并线性识别，不处理非线性或依赖源的代入、其他边缘积分或只在规范平均后成立的恒等式。H.4.6 需要所列物种对称性，仍容许另行研究破坏它或加入其他补偿自由度的作用。

Kikukawa [3, §§2–3, 5–6] 已使用互补重叠变量并讨论子群限制。其容许域上的 $\mathrm{Spin}(10)$ 构造取四轴 Wilson 核、$0<m_0<2$、半归一化重叠算符、四次顶点与辅助平均，见 (4)、(10)、(13)–(15)、(26)–(30)、(65)–(78)。行变量饱和不保证平均后的列式一般非零（§3.4），光滑性与局域性还须另证（§3.7）。(217)–(218) 对额外投影的警告促使我们直接检验 (11)。式 (1) 未引入那里的顶点或容许界，Lüscher [2, §2] 的小方面条件在这里也不给一致结论。

回到[第二问](ch07-chiral-three-generations.md#prob-ou-ch07-chiral-selection)，共同的局域手征作用仍须交代边界交织、源与测度映射，并控制物理插入。本节没有取连续、体积、时间细分或耦合极限。粗糙域上的投影与流尚无体积一致的局域估计，带荷镜像退耦、洛伦兹对称性、三代唯一选择与物理截止也未由此推出。上述论证未用黎曼猜想或算术标定。全书仍为模型内 4/4（MODEL），第一性原理 0/4。

模型见[第七章 §§7.3.1、7.3.3–4](ch07-chiral-three-generations.md#sec-ch07-rough-measure) 和 [H.3](appendix-h-h16-euclidean-regulator.md)。[粗糙重叠指数](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-rough-overlap-index.py) 给出差分格式，[磁场外尔指数](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-magnetic-weyl-index.py) 中的 `magnetic_irrep`、`charge_index` 给出 [A.9](appendix-a.md#sec-ou-appa-period-five-cartan-readings) 的磁块与指数约定。这里不需要中心荷 $75,300$ 的其他嵌入或一般 $SU(5)$ 例子。

1. F. Palumbo, [The transfer matrix with Kogut–Susskind fermions](https://arxiv.org/abs/hep-lat/0208005), (20)–(22).
2. M. Lüscher, [Weyl fermions on the lattice and the non-abelian gauge anomaly](https://arxiv.org/abs/hep-lat/9904009v2), §§2–6, 8.
3. Y. Kikukawa, [On the gauge invariant path-integral measure for the overlap Weyl fermions in 16 of SO(10)](https://arxiv.org/abs/1710.11618v5), §§3.4, 3.7, 6.2.
