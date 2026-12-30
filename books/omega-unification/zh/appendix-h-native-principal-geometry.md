# 坐标元方格与五步 Weyl 场共用度量的障碍及其最优界 {#sec-ou-apph-native-principal-geometry}

[1] 的[规范–Higgs 作用量](appendix-h-native-higgs-positive-weight.md#thm-ou-apph-native-higgs-positive-weight)、[2, §H.4.2] 的[三个轻 Weyl 分支](appendix-h-h16-common-sources.md#sec-ou-apph-h16-null)以及 [4, §10.2] 的[平坦 Regge 格点](ch10-regge-gravity-and-spin2.md#sec-ch10-spin2-reflection-shear)，能否在导数主部共用一个欧氏度量？**不能。** Weyl 项和 Regge 项的度量一致。存在波协向量相同的两个横向色场，它们的元方格作用量取值相等，而按这套度量计算，一个场的代价恰为另一个的五倍。给六类元方格分别赋予任意正刚度，这个差异仍然存在。即使采用最优的整体缩放，以度量代价为基准的最大相对误差也至少为 $2/3$。刚度全相等时达到这个界。

这一区别关系到能否写出共同作用量。在完整一代 Weyl 表示上取迹，确定的是各个*内部*生成元的相对代价 [1, §2.4]、[6]。不同时空平面之间如何收缩，还要看作用量的另一部分。[自由场度量和物种数](ch07-s02-lattice-weyl-and-taste-matching.md)已有结论 [2, 3]。这里采用 [7] 的本构关系观点，像 [8, 9] 那样区分坐标标架与物理标架，在模去规范变换后的商空间上比较该度量与规范场的收缩规则。计算采用光滑场的精确平行移动，固定裸参数，在对场积分之前进行。

## 1. 度量判据与主要结果 {#sec-ou-apph-native-principal-result}

用 $x=hm$ 表示坐标链上的位置，其中 $h$ 为格距，$m$ 为格点。用 $e_i$ 表示四个坐标向量，$e^i$ 表示对偶基中的协向量。用列向量记分量，置 $s=(1,1,1,1)^{\mathsf T}$、$J=ss^{\mathsf T}$。给定的切空间度量、协向量上的对偶度量以及度量体积元分别为

$$
 g=I-J/5,\qquad G=g^{-1}=I+J,\qquad
 dV_g=\sqrt{\det g}\,d^4x=d^4x/\sqrt5 .
 \tag{1}
$$

事实上 $J^2=4J$，而 $g$ 在对角方向上的特征值为 $1/5$，在其三维正交补上为 $1$。

对正定对称的**逆度量** $M$（切空间度量的逆矩阵），记 $q_M(k)=k^{\mathsf T}Mk$。标量场使用 $q_M$。在正交归一的自旋标架中，二分量 Weyl 符号的行列式正比于 $q_M$。规范势在每个内部方向上的振幅是协向量 $a$。当 $k\ne0$ 时，对 $a\mapsto a+\lambda k$ 取商。记 $F=k\wedge a$，即 $F_{ij}=k_i a_j-k_j a_i$。这个商空间上的度量代价与坐标元方格代价为

$$
\begin{aligned}
 E_M(k,a)&=q_M(k)q_M(a)-(k^{\mathsf T}Ma)^2
          =F^{\mathsf T}(\Lambda^2 M)F,\\
 W_w(k,a)&=\sum_{i<j}w_{ij}F_{ij}^2,\qquad w_{ij}=w_{ji}>0 .
\end{aligned}
\tag{2}
$$

在基 $e^i\wedge e^j$（$i<j$）中，$\Lambda^2 M$ 的元素是 $M$ 的二阶子式。取 $M^{1/2}k,M^{1/2}a$ 的 Gram 行列式即得第一行。这里使用实振幅，对 Fourier 系数则取相应的 Hermitian 型。

我们按各动能块给定的格距因子比较其最高阶导数项。**共同度量**必须在同一坐标系中给出全部物理主部。它在每个无质量规范方向上诱导 $E_M$，在与 $M$ 相容的标架中给出 (B5) 的 Clifford 收缩，并以 $M$ 为逆度量给出 (C1) 的张量。常数体积密度与各部分的正因子可吸收到归一化中。场分量的局部线性变换在每一点由常数可逆矩阵作用，必须在物理等价类之间诱导映射，且不能依赖于动量。欧氏情形下，单凭零点之外的实特征集同为空集，无法判断这一点。

::: {.theorem #thm-ou-apph-native-principal-geometry title="坐标元方格与五步 Weyl 场的共同度量障碍" status="written-proof" proof="pf-ou-apph-native-principal-geometry" repository="https://github.com/the-omega-institute/trureturing-books" source="§1, Theorem" request="https://github.com/the-omega-institute/trureturing-requests/issues/4470"}

令 $D=\mathbb C^3\oplus\mathbb C^2$ 承载 $S(U(3)\times U(2))$ 的定义表示。采用 (A1)–(A2) 中的独立 Haar 测度与单位列向量的球面均匀测度，半径给定且为正，径向函数、截断和有限实数 $p=\alpha\beta\ge63$ 均如该处所定。采用 (B1) 在 $D^*\oplus\Lambda^2D\oplus\mathbf1$ 上质量参数为 $139/40$ 的原始有序五步重叠算子。以恒等链变量与平行单位列向量为背景，按附录 A 细化周期盒。各表示共用的实自旋边界符号可任取。采用附录 C 所述 [4] 的平坦边长平方几何及其长波度量块。

1. 在四个动量坐标都等于 $\theta=0,2\pi/5,-2\pi/5$ 三种取值之一的各个中心，投影后的轻场映射具有相同的手征性和相同的逆度量 $G$。按 (B1) 的 $D_{\rm ov}=1+\chi\operatorname{sign}H$ 归一化，一阶导数系数为

   $$
   z_\theta=\frac{\cos\theta}{5\cos\theta-61/40}.
   \tag{3}
   $$

   规范场的导数型为取 $w_{ij}=1$ 的 $W_w$。单位列向量的导数按 $I$ 收缩，与破缺方向的规范分量按 (A6)–(A8) 混合。

2. 即使允许各部分共用一次可逆实线性坐标变换，并允许常数可逆的局部场变换和耦合归一化，也不存在共同度量。给已有的六类元方格**作用量项**分别赋予任意有限正标量权重，定义

   $$
   m_w=\min_{k\wedge a\ne0}\frac{W_w(k,a)}{E_G(k,a)},\qquad
   M_w=\max_{k\wedge a\ne0}\frac{W_w(k,a)}{E_G(k,a)} .
   $$

   则 $0<m_w\le M_w<\infty$，且

   $$
   \frac{M_w}{m_w}\ge5,
   \qquad
   \frac{M_w}{m_w}=5\quad\Longleftrightarrow\quad
   \exists\,w>0\quad\forall\,i<j,\quad w_{ij}=w .
   \tag{4}
   $$

3. 单独考察规范场的导数型，它来自某个度量的充要条件是

   $$
   w_{12}w_{34}=w_{13}w_{24}=w_{14}w_{23}.
   \tag{5}
   $$

   此时逆度量在坐标链的坐标系中为对角矩阵，除整体尺度外唯一。要求约化特征多项式为度量二次型的平方，或者只要求全部额外的复零模都出现在同一个度量锥上，也都恰好得到 (5)。第 3 节确定与 $G$ 完全相符所需的平面间混合项。

:::

::: {.proof #pf-ou-apph-native-principal-geometry}

本证明采用 Auric 与 Lexa《OMEGA 统一》[中文原文第 1 节定理、第 2–4 节及附录 A–C](https://github.com/the-omega-institute/trureturing-books/blob/d2fc2f2dbcbfcec0629edf8b638fc4384377668b/books/omega-unification/zh/appendix-h-native-principal-geometry.md#L7-L570) 的论证。

定理考察光滑测试场及其主符号。附录 A 保留实际作用量中不同的 $h$ 次幂。附录 B 在采样的光滑场上处理谱符号函数。这两项推导已足以证明障碍。附录 C 从边长平方和带符号的守恒源极点辨认出同一个目标度量。比较中只采用所列动能块，没有添加任何规范场与引力的混合项。

## 2. 在物理偏振上证明障碍 {#sec-ou-apph-native-principal-polarizations}

### 2.1 变量变换的作用范围 {#sec-ou-apph-native-principal-transformations}

在坐标 $y=Lx$ 中，$k$ 和 $a$ 变为 $L^{-\mathsf T}k,L^{-\mathsf T}a$，逆度量变为 $LML^{\mathsf T}$，切空间度量变为 $L^{-\mathsf T}M^{-1}L^{-1}$，且 $d^4x=|\det L|^{-1}d^4y$。特别地，二形式 $F$ 按协向量变换的外平方变换。同一个拉回同时消去各部分的坐标变换。除整体归一化外，(4) 中比值的取值范围不变。这个局部张量比较允许任意 $L\in GL(4,\mathbb R)$，无须 $L$ 保持某个特定环面的周期格。

例如，取附录 B 中的 $L=E=g^{1/2}$。在这组正交归一的 Regge 坐标中，Weyl 项与 Regge 项的逆度量变为 $EGE^{\mathsf T}=I$。原规范场和单位列向量的逆度量变为 $E I E^{\mathsf T}=I-J/5$，现在作用于新坐标下的**协向量**。体积密度无法消除这个差异。事实上，对于 $c>0$，即使作 $M\mapsto cM$，四维中的度量规范场作用量密度 $(\det M)^{-1/2}E_M$ 也保持不变，因为两因子分别乘以 $c^{-2}$ 和 $c^2$。

由 (B5)，每个内部分量的三个轻分支的符号行列式分别为 $z_\theta^2 q_G(k)$。对独立的行、列作任意常数可逆复线性变换，即使混合分支和内部分量，整个符号的行列式也只乘以非零常数。它对动量的依赖为 $q_G(k)^{48}$，来自 $3\cdot16$ 个二分量块。因此对实 $k\ne0$ 取正根再极化，任何共同的正定 $q_M$ 都必须与 $q_G$ 成比例。提出共同的 Fourier 因子后，复线性映射的实矩阵的行列式等于其复行列式的模方，因为实矩阵复化后分解为原映射及其共轭的直和。故即使对加倍后的实分量作实变换，结论也不变。改变正交归一的自旋标架保持度量不变。反转定向会同时改变手征性的约定。

在每个未破缺的内部方向上，(A8) 给出的正是规范势模去 $\mathbb R k$ 后的空间。对每个 $k\ne0$，色规范场都在其中。取商前 $W_w(k,\cdot)$ 的核恰为 $\mathbb R k$，因为每个平方项的系数为正，而 $k\wedge a=0$ 迫使 $a$ 与 $k$ 成比例。度量代价的核相同。若内部分量组成正定内积空间 $U$，则核为 $k\otimes U$。设势空间上的常数线性变换对每个 $k$ 都诱导可逆的商空间映射。消去共同坐标变换后，它必须将 $k\otimes U$ 映到整个 $k\otimes U'$。以 $e^i$ 测试，在每个内部副本上得到映射 $B_i$。再以 $e^i+e^j$ 测试，得到 $B_i=B_j$。故变换为 $I\otimes B$。限制在固定内部直线上，它只改变一个常数因子。这一论证对所有规范分量的导数部分都适用。

在消去单位列向量的切向变量之前，按差分次数对 (A6) 分级，保留 $h^{-2}$ 作为系数。二次差分符号包含上述势场块和正比于 $|k|^2 I_3$ 的正定切向块，在格点上用 $\widehat k$ 代替 $k$。作齐次比较时，其核为 $(k\otimes U,0)$。由上一段，这种块型之间的常数合同变换必须保持势场子空间。二阶混合块为零，又因势场上的变换可逆，任何从切向变量到势场的剩余块，其像都必须落在每个势场核内。诸核之交为零。

还可在比较代价之前，直接从**规范势与单位列向量的联合规范轨道**验证这一限制。由 (A5)–(A8)，在一个频率上，无穷小轨道的振幅为 $(-\mathrm{i}k\otimes\lambda,\mathcal B\lambda)$。映射 $\mathcal B$ 满射到三个实切向分量，在 Fourier 空间中取其复化。用撇号表示具有相同规范自由度的另一种描述。设作用在势场和切向变量上的常数可逆分块矩阵

$$
 \begin{pmatrix}A&C\\D_0&E_0\end{pmatrix}
$$

将每个这样的轨道映到对应的带撇轨道上。取 $k$ 和 $-k$，变换后的势场部分都落在 $k\otimes U'$ 中。相加得到 $2C\mathcal B\lambda$ 对每个 $k$ 都在该空间中，故 $C=0$。相减并用前面的基向量检验得 $A=I\otimes B$。当 $k\ne0$ 时，带撇参数便只能为 $B\lambda$。比较相反频率上的切向部分得 $D_0=0$ 和 $E_0\mathcal B=\mathcal B' B$。特别地，$B$ 将 $\ker\mathcal B$ 映到整个 $\ker\mathcal B'$。对 (A6) 采用 (A8) 中的中点相位，取 $\widehat k$ 只有一个或两个分量非零的相反频率，同一代数论证也成立。

在 (A8) 对齐后的变量中，零动量质量型的核也选出未破缺空间。这样得到相同的检验，无须另外计入物理 Higgs 标量。固定频率展开 (A7) 含有涉及破缺方向规范势导数的有限边项修正。它在未破缺方向的检验上恒为零。第 3.1 节再给出不依赖于主符号具体分块的秩论证。

也可以直接比较守恒源的响应。在一个未破缺方向上，以 $j^{\mathsf T}a$ 将向量 $j$ 与 $a$ 配对。该配对在商空间上有定义当且仅当 $k^{\mathsf T}j=0$。直接相乘可知，(12) 中度量矩阵对这种源的响应可取代表元 $a=M^{-1}j/q_M(k)$。因此相应的逆二次型为

$$
 R_M(k,j)=\frac{j^{\mathsf T}M^{-1}j}{q_M(k)} .
$$

对 $W_w$ 在同一个商空间上求逆，所得对偶空间上的型记为 $R_w$。对每个非零实 $k$，取关于 $E_G$ 正交归一且使 $W_w$ 对角化的商空间基。若正对角元为 $\lambda_1,\lambda_2,\lambda_3$，则在对偶基下 $R_G$ 为单位矩阵，$R_w$ 的对角元为 $1/\lambda_i$。所以对所有 $k$ 和非零守恒源取遍比值 $R_w/R_G$，其极值为 $1/M_w$ 与 $1/m_w$。此处逐个 $k$ 选基是为了计算不变量，等价性检验中的场映射仍须为常数。这里求逆的对象是除去整体系数的线性化未破缺方向 Hessian 矩阵。

### 2.2 覆盖全部方向的最优界 {#sec-ou-apph-native-principal-bound}

记 $|F|^2=\sum_{i<j}F_{ij}^2$、$(\iota_s F)_j=\sum_i F_{ij}$，各分量按反对称性延拓。将 $G=I+J$ 代入 (2) 展开得

$$
\begin{aligned}
 E_G&=|F|^2+|\iota_s F|^2,\\
 \frac{E_G}{|F|^2}&=1+|\operatorname{proj}_{\Pi}s|^2,
 \qquad \Pi=\operatorname{span}\{k,a\}.
\end{aligned}
\tag{6}
$$

这里用坐标欧氏内积识别列向量并作投影。取 $\Pi$ 的正交归一基 $u,v$，则非零可分解二形式 $F$ 是 $u\wedge v$ 的某个倍数，收缩后得到 $(s\cdot u)v-(s\cdot v)u$ 的同一倍数。两个极值 $1,5$ 分别恰在 $\Pi\subset s^\perp$ 和 $s\in\Pi$ 时取得。固定 $k\ne0$，在等价类中选取 $a\perp k$，置 $s_\perp=s-(s\cdot k)k/|k|^2$。于是

$$
 E_G(k,a)=q_G(k)|a|^2+|k|^2(s_\perp\cdot a)^2 .
$$

在这个三维空间上，相对于 $E_I$ 的特征值为两重的 $q_G(k)/|k|^2$ 和一重的 $5$，因为 $|s_\perp|^2=4-(s\cdot k)^2/|k|^2$。三个特征值相等当且仅当 $k$ 平行于 $s$。而 $q_G(k)=q_I(k)$ 当且仅当 $k\perp s$，此时三个相对特征值为 $1,1,5$。若 $F=0$，两个型都为零，比值无定义。

把极值问题限制在正交归一向量对组成的紧集上即可知 (4) 的极值存在。$W_w$ 又介于最小和最大权重各乘 $|F|^2$ 所得的两个界之间。对实 $k$ 和采用相同内部内积的复振幅，在内部正交归一基中，两个 Hermitian 型的取值都是各分量实部和虚部的实二次型取值之和。略去纯梯度后，总比值是各非零分量比值的加权平均，权重正比于相应的度量代价。因此极值不变，且取等号当且仅当每个有贡献的分量都达到同一个极值。

对每一对 $i<j$ 取下列协向量与两个偏振，此处也用 $s$ 记对偶基下分量全为一的列向量，

$$
 k=e^i-e^j,\qquad a_+=s,\qquad a_-=2(e^i+e^j)-s .
 \tag{7}
$$

两者对 $I$ 和 $G$ 都是横向的。它们的 $F$ 在 $ij$ 上的分量都为 $2$，将这一对指标与补集相连的四个分量的模都为 $1$，补集 $\{r,l\}$ 对应的分量 $F_{rl}$ 为零。记 $T_w=\sum_{m<n}w_{mn}$，则两种代价为

$$
 W_w(k,a_\pm)=D_{ij}:=T_w+3w_{ij}-w_{rl},
 \qquad E_G(k,a_+)=40,\qquad E_G(k,a_-)=8 .
 \tag{8}
$$

所以对每一对指标都有 $M_w\ge D_{ij}/8$ 和 $m_w\le D_{ij}/40$。若 (4) 取等号，则每一对指标的这两个界都须取等号。所有 $D_{ij}$ 必须相等。比较互补的两对指标，先得 $w_{ij}=w_{rl}$，再由 $D_{ij}=T_w+2w_{ij}$ 推出权重全相等。反之，若共同权重为 $w$，则由 (6) 得 $m_w=w/5$、$M_w=w$，取等号的平面已在该处给出。这就证明了 (4)。任意共同标量重标度都保持 (8) 中两个元方格代价相等，故即使取这类归一化对角代价的序列，也无法在每个偏振上收敛到 $E_G$ 的同一个非零倍数。

若两种内部内积不同，则在度量代价的内部内积下取正交归一基，将元方格代价的内部内积对角化，记其正特征值为 $d_j$。由同一加权平均论证，总的极值为 $m_w\min_j d_j$ 与 $M_w\max_j d_j$，各自都能在单一内部方向上取得。极值比至少为 $M_w/m_w$，且取等号当且仅当两种内部内积成比例。

对单一内部方向，以共同因子 $\lambda>0$ 缩放 $W_w$。使相对误差 $|\lambda W_w/E_G-1|$ 的最大值尽可能小，所得结果为

$$
 \min_{\lambda>0}\max\{|\lambda m_w-1|,|\lambda M_w-1|\}
 =\frac{M_w-m_w}{M_w+m_w}\ge\frac23 .
$$

由凸性，最大误差在端点取得。唯一的最优尺度 $\lambda=2/(M_w+m_w)$ 使递减的误差 $1-\lambda m_w$ 与递增的误差 $\lambda M_w-1$ 相等。由 (4)，只有权重全相等时才能达到 $2/3$，此时按 (2) 的单位有 $\lambda w=5/3$。这个最优尺度依赖于所选的基准归一化，不能据此预言规范耦合。

### 2.3 实现检验的精确周期场 {#sec-ou-apph-native-principal-periodic}

取各周期为 $2\pi$，令 $h=2\pi/N$，$N$ 沿五的倍数趋于无穷，在 (7) 中取 $(i,j)=(1,2)$。Hermitian 色生成元 $X=\operatorname{diag}(1,-1,0,0,0)/\sqrt8$ 按 (A3) 满足 $\|X\|_{\mathcal R}=1$。分别取

$$
 A(x)=tX\cos(x_1-x_2)\,a_\pm,\qquad n(x)=n_*=(0,1)^{\mathsf T}
 \tag{9}
$$

其中实数 $t\ne0$ 固定。每条边的平行移动是 $i$ 乘 $A$ 的精确线积分再取指数。所有平行移动两两交换，弱块为恒等，满足行列式约束。因此各边失配均为零。元方格回路矩阵的指数是 $iX$ 乘 $-t\sin(x_1-x_2)k\wedge a_\pm$ 的有向通量。通量的模不超过 $2|t|h^2$，对各特征值用 $|e^{iu}-1|\le |u|$，再用 $\|X\|_{\mathcal R}=1$，可知缺陷也满足同一上界。因此只要 $N$ 足够大，两种构型就各有一个密度为正的邻域。

即使模去有限规范变换，这两个构型仍然不同。取 $x=(h,0,0,0)$ 为 $12$ 和 $13$ 两个回路的共同基点。当 $0<h<\pi/2$ 时，正弦函数在两个方格内部均为正。两个非零通量对 $a_+$ 同号，对 $a_-$ 异号。当 $h$ 充分小时，两个回路在 $D$ 上的平行移动矩阵的主值对数恰为 $iX$ 分别乘以这两个通量。因 $\operatorname{Tr}_D X^2>0$，两对数乘积的迹在两个构型上符号相反。这个迹在基点 $x$ 处的同时共轭下不变。

每个元方格上的两种通量至多相差符号。取逆保持精确缺陷不变，所以在每一次这样的细化中，原玻色作用量都相等，给各平面分别加权也一样。由 (A4) 和 $\sin^2$ 的平均值，两个规范作用量的极限都是 $t^2\kappa_G(2\pi)^4 D_{12}/4$。若按 $G$ 收缩，除共同归一化外，$D_{12}$ 将分别换成 $40$ 与 $8$。这就在原支集内实现了 (8)，Higgs 背景和费米子算子的定义保持不变。

## 3. 六个刚度何时能由一个度量给出？ {#sec-ou-apph-native-principal-stiffnesses}

### 3.1 约化特征多项式 {#sec-ou-apph-native-principal-characteristic}

Hehl 和 Obukhov [7, §§9–12] 从四维预度量电动力学的局部线性本构关系出发。在他们对无源情形的 Hadamard 分析中，场强连续，其一阶导数的跳跃振幅 $f$ 满足 $k\wedge f=0$，故 $f=k\wedge a$。消去在 $a$ 上加 $k$ 的倍数的自由度，得到不受轴子项影响的四次 Fresnel 方程。他们要求真空无双折射，由此得到二重光锥，并将 Lorentz 号差与感应定律中的相对符号联系起来。这里的对象为实对称的欧氏作用量 Hessian 矩阵。下面直接推导四次式及其成为完全平方的判据。

令 $L_w(k)$ 为 $W_w(k,\cdot)$ 的矩阵。它的元素和伴随矩阵（余子式带符号后组成的矩阵的转置）满足

$$
\begin{aligned}
 (L_w)_{ii}&=\sum_{j\ne i}w_{ij}k_j^2,\qquad
 (L_w)_{ij}=-w_{ij}k_i k_j\quad(i\ne j),\\
 \operatorname{adj}L_w(k)&=\Phi_w(k)\,kk^{\mathsf T}.
\end{aligned}
\tag{10}
$$

对实 $k\ne0$，由核与对称性得到第二行，其标量因子为正，因为其余三个特征值均为正。为说明它的多项式结构，将 $k$ 的任一坐标反号。这相当于用同一个符号矩阵共轭 $L_w$，故每个对角代数余子式关于每个坐标都是偶函数。当 $k_i=0$ 时，第 $i$ 个对角代数余子式为零，因为余下的三坐标块以 $k$ 的其余分量为零向量解。因此这个代数余子式可被 $k_i^2$ 整除。所得齐次四次多项式在所有坐标都非零时相等，从而恒等。这也证明了 (10) 在原点成立，且按多项式延拓到 $\mathbb C$ 后仍成立。对实 $k\ne0$，在 $k^\perp$ 的正交归一基下，限制所得的型的行列式是 $|k|^2\Phi_w(k)$。多出的因子来自 (10) 中核向量的长度。

限制到 $k_i,k_j$ 所在的坐标平面，令互补指标 $r,s'$ 对应的分量都为零，则由 (10) 得

$$
 \Phi_w(k)=w_{ij}
 (w_{ir}k_i^2+w_{jr}k_j^2)
 (w_{is'}k_i^2+w_{js'}k_j^2).
 \tag{11}
$$

事实上，$ij$ 块等于 $(k_j,-k_i)$ 与自身的外积乘 $w_{ij}$，另两个特征值就是上式两个括号中的因子。因只可能出现 $k_i^4$ 与 $k_i^2k_j^2$，六个限制确定整个四次式。特别地，某个分量为零时也没有遗漏方向。

对度量情形有

$$
 L_M^{\rm met}=q_M M-(Mk)(Mk)^{\mathsf T},\qquad
 \operatorname{adj}L_M^{\rm met}=(\det M)\,q_M^2\,kk^{\mathsf T}.
 \tag{12}
$$

置 $u=M^{1/2}k$，把左式写成 $q_M I-uu^{\mathsf T}$ 左右各乘 $M^{1/2}$。中间矩阵在 $u^\perp$ 上的三个特征值都是 $q_M$，故其伴随矩阵为 $q_M^2 uu^{\mathsf T}$。当 $B$ 可逆时，$B^{\mathsf T}LB$ 的伴随矩阵为 $(\det B)^2 B^{-1}(\operatorname{adj}L)B^{-\mathsf T}$。先对非奇异的 $L$ 用逆矩阵公式，再用连续性即得。由此证明 (12)，也说明除常数密度外，(10) 在共同换基下协变。

可用固定规范下的坐标作一项检验。取坐标欧氏内积下的单位向量 $v$，当 $k(v)\ne0$ 时，以 $a(v)=0$ 选取每个等价类的代表元。若 $P_v$ 的列是该超平面的一组正交归一基，在基 $[P_v,v]$ 下取最后一个对角代数余子式，得到

$$
 \det(P_v^{\mathsf T}L_wP_v)=k(v)^2\Phi_w(k).
$$

对代表元的三个分量作常数可逆变换只会使这个行列式乘以常数。即使度量型选用另一法向量 $v'$，在共同开集上成比例也给出处处成立的多项式恒等式。由正定性，原点之外的实零点恰为各自的坐标失效超平面。故 $v'$ 平行于 $v$，约去共同因子后可知 $\Phi_w$ 正比于 $q_M^2$。若有多个时空结构相同的副本，且内部型正定，则行列式变为相应的幂再乘内部常数因子。取正根给出同一检验。

若 $\Phi_w$ 正比于 $q_M^2$，则由其偶性及实 $k\ne0$ 时 $q_M>0$ 可知，$q_M$ 本身在各坐标单独反号时均不变。因此 $M$ 为对角矩阵。(11) 中的乘积除整体倍数外为完全平方，当且仅当

$$
 w_{ir}w_{js'}=w_{is'}w_{jr}.
$$

确实，除去 $w_{ij}$ 后，把它看成关于 $k_i^2,k_j^2$ 的二元二次型，其判别式就是这两个乘积之差的平方。合并这些条件即得 (5)。反过来，置

$$
 r_1=\sqrt{w_{12}w_{13}/w_{23}},\qquad r_i=w_{1i}/r_1\quad(i=2,3,4).
$$

按定义有 $r_2r_3=w_{23}$，并由 (5) 得 $r_2r_4=w_{14}w_{23}/w_{13}=w_{24}$ 和 $r_3r_4=w_{14}w_{23}/w_{12}=w_{34}$。故在整个商空间上 $W_w=E_{\operatorname{diag}(r_i)}$。由 (12) 和正定性，逆度量除尺度外唯一。若还要与单位列向量的导数收缩矩阵 $I$ 相符，则所有 $r_i$ 都必须相等。任何对角逆度量都不可能与 (1) 中的 $G$ 成比例。

只看秩也足够。把多项式矩阵按双线性方式复化。对非零复协向量，$L_w$ 的秩降至三以下当且仅当 $\Phi_w=0$，因为伴随矩阵包含全部三阶子式。将核模去 $\mathbb C k$ 后得到的维数为 $3-\operatorname{rank} L_w$。即使在 $k^{\mathsf T}k=0$、规范直线包含在自身正交补中的情形，这种描述也适用。

假设所有这样的降秩点都落在 $q_M=0$ 上。对每一对指标 $i,j$，取 $k=e^i+\mathrm{i}t e^j$，其中 $t>0$，$t^2$ 分别取 $w_{ir}/w_{jr}$ 与 $w_{is'}/w_{js'}$。两种取值均使 (11) 为零。即使 $t=1$，$ij$ 块的秩也为一，两个互补因子每消失一个，就在规范直线之外多出一个核方向。然而

$$
 q_M(e^i+\mathrm{i}t e^j)=M_{ii}-t^2M_{jj}+2\mathrm{i}t M_{ij}.
$$

所以 $M_{ij}=0$，两个比值都必须等于 $M_{ii}/M_{jj}$。由此再得 (5)。反过来，(5) 给出完整的度量型，再由 (12) 确定其降秩集合。特别地，对所要求的逆度量 $G$，取

$$
 k=(1,i t,0,0)^{\mathsf T},\qquad
 t=\sqrt{w_{13}/w_{23}},\qquad q_G(k)=2(1-t^2)+2it\ne0,
 \tag{13}
$$

则 (11) 为零，而 $M=G$ 时 (12) 的伴随矩阵秩为一。权重全相等时两个互补因子都为零，故有两个额外的核方向。这里用复协向量检验在所有实协向量上必须成立的多项式恒等式。实际的物理实场见 (9)。

对场和方程作常数可逆换基，即使复化后也保持秩。直和的泛型秩等于各块泛型秩之和。一块降秩时，其他块不可能超出自己的泛型秩来补偿，因为在实协向量上恒为零的更高阶子式是零多项式。若各主符号共用度量，在 $q_M\ne0$ 处每个规范副本的秩为三，各标量与 Weyl 符号满秩，度量扰动的核恰为位移自由度（在该度量的标架中应用附录 C）。

即使比较整体主符号时允许打乱上述分块，Weyl 行列式也迫使总秩在非零复锥 $q_G=0$ 上处处下降。记完整的 Weyl 符号为 $\sigma(k)$。把 $-k$ 处的独立行与 $k$ 处的列配对，写成非对角块为 $\sigma(k),-\sigma(k)^{\mathsf T}$ 的交错型，所得秩为原来的两倍。取规范商只消去对所有动量都存在的核方向。当 $k\ne0$ 时，梯度直线始终是一维的，而位移映射 $v\mapsto kv^{\mathsf T}+vk^{\mathsf T}$ 即使在 $\mathbb C$ 上也是单射，只须从对角元开始检查某个 $k_i\ne0$ 的行即可。

因此共同的 $q_M$ 必须在 $q_G=0$ 上为零。在使 $G=I$ 的坐标中，代入 $e^i\pm \mathrm{i} e^j$，可知变换后 $M$ 的每两个对角元相等，且各非对角元为零。由此仍得 $M$ 与 $G$ 成比例，与 (13) 矛盾。该论证针对齐次主部。比较不同阶时不允许使用依赖动量的变换。

改用场强写规范方程，检验结果相同。定义 $D_k a=k\wedge a$，令 $C$ 为二形式上二次型的矩阵。场强满足的方程为

$$
 k\wedge F=0,\qquad D_k^{\mathsf T} C F=0 .
$$

第二式将 $CF$ 与每个变分 $k\wedge b$ 配对。对 $k\ne0$，任取满足 $k(v)=1$ 的向量 $v$，用它收缩第一式即得 $F=k\wedge\iota_v F$。故复化后，解空间经映射 $[a]\mapsto D_k a$ 与 $\ker(D_k^{\mathsf T} C D_k)/\mathbb C k$ 同构。当 $C$ 是以 $w_{ij}$ 为对角元的对角矩阵时，这正好给出 (10) 的秩检验。

即使对场强作保持每个 $k$ 对应约束空间的可逆常数变换，也不能单独重标度各个坐标平面。$e^i,e^j$ 对应的两个空间之交就是 $ij$ 分量及其内部副本。对互异指标测试 $(e^i+e^j)\wedge e^l$ 即知 $il$ 与 $jl$ 上的内部映射相同，从而所有分量上的映射一致。若在各个动量处分别选择不同的等距映射，就改变了所检验的问题。

### 3.2 在单个协向量处相符的条件 {#sec-ou-apph-native-principal-covector}

固定实 $k\ne0$，考察何时存在 $\lambda>0$，使得仅在这个 $k$ 处对*每个*偏振都有 $W_w(k,\cdot)=\lambda E_G(k,\cdot)$。两个型在商空间上都有定义，故商空间上的相等等价于所有代表元上的矩阵相等。记 $u=\sum_i k_i$。

* 若所有分量均非零，则充要条件为

  $$
   \frac{w_{ij}}{\lambda}
    =1+\frac{u(k_i+k_j)-|k|^2}{k_i k_j}\qquad(i<j).
  $$

  这是令 (10) 与乘以相应系数的 (12) 的非对角元相等所得的条件。它们充分，因为此时矩阵之差为对角矩阵，又将 $k$ 映到零。

* 若两个分量为零，则对应非对角元在 (10) 中为零，在乘以系数后的度量矩阵中为 $\lambda|k|^2$，故无法相等。三个分量为零时亦然。
* 若只有 $k_l=0$，则该行的非对角元方程对每个 $i\ne l$ 都要求 $u k_i=|k|^2$。余下三个分量必须相等，记为 $b\ne0$。于是 $q_G(k)=12b^2$。它们之间的非对角元方程要求在 $i,j\ne l$、$i<j$ 时有 $w_{ij}=4\lambda$。由 $2q_G(k)-u^2=15b^2$，$ll$ 元要求 $\sum_{i\ne l}w_{il}=15\lambda$。对三个非零分量应用相同的对角矩阵论证，可知这些条件也充分。

即使权重不全相等，也可能在某个协向量处恰好相符。(4) 则定量说明，无法用同一个归一化使这种相符延伸到所有协向量。

### 3.3 商空间上的相等要求哪些耦合 {#sec-ou-apph-native-principal-couplings}

设二形式上的对称双线性型在每个 $k\wedge a$ 上都与 $\lambda\Lambda^2G$ 取值相同，其中 $\lambda>0$ 包含常数密度因子。记二者之差为 $B$。对 $a$ 极化得 $B(u\wedge v,u\wedge z)=0$。再对 $u$ 极化可知
$B(u\wedge v,w\wedge z)$ 在交换第一、第三个变量时变号。它在前两个变量互换及后两个变量互换时本就变号。这三个对换生成所有置换。因此它对四个变量全反对称，在四维必有

$$
 B(F,F')=\tau\,\frac{F\wedge F'}{dx^1\wedge dx^2\wedge dx^3\wedge dx^4}
 \tag{14}
$$

其中 $\tau$ 是实常数。反之，对共用 $k$ 的每一对二形式，(14) 都为零。若带内部指标，可在两个内部方向上用独立振幅极化。上述论证逐块适用，由交换两对变量的对称性可知 (14) 中的常数组成对称矩阵。

对互异的指标，按有序分量 $ij,il$ 计算，所需度量矩阵元为 $\lambda(G_{ii}G_{jl}-G_{il}G_{ji})=\lambda$，这里用逆度量的矩阵元素。度量部分的对角元为 $3\lambda$，指标不相交的矩阵元为零。将一对指标反序，相应符号反转。(14) 只能影响指标不相交的分量。故即使允许这个在商空间上不可见的项，仍须有 (6) 中共用一个指标的平面之间的耦合。独立标量因子无法产生这些耦合。单位列向量的动能项若要采用同一时空度量，也需要不同坐标方向导数之间的混合项。这些是必要的张量条件。如何构造另一种格点测度及其正性仍是开放问题。

给元方格密度乘上与场无关的正常数，归一化时该常数消去。给负对数加权才会按 (A4) 改变刚度。本比较考察后一种操作，对任意改变后的幂次不作反射正性断言。若某一权重为零，该平面上非零偏振 $k=e^i,a=e^j$ 的代价即为零。若为负权重，代价则为负。两者都不能给出正定非退化度量。某一部分的整体系数为零、坐标或场变换奇异、刚度无穷所施加的约束，都不属于这里的等价关系。$k=0$ 时各齐次导数符号均为零，此时没有要模去的梯度直线，在极点处也不存在逆。

## 4. 物理适用范围 {#sec-ou-apph-native-principal-scope}

**与超金刚石格点费米子的两项比较。** Creutz [8] 在 $\cos\widetilde p=C$、$\widetilde p>0$ 附近展开含两个 Dirac 物种的手征作用量，其参数满足 $1/2<C<1$、$B\ne0$。变换到物理动量时，三个带正负号的动量和的系数为 $C$，各项全取正号的动量和的系数为 $B\sin\widetilde p$。四个符号行向量正交，长度平方为四，最后一行为 $s^{\mathsf T}$。所以该变换的 Gram 矩阵为

$$
 4C^2 I+\big((B\sin\widetilde p)^2-C^2\big)J .
$$

取 $B=C/\sin\widetilde p$ 时各轴正交，他在此情形下讨论通常的 Wilson 元方格作用量。他给出的对称零点排列取 $\widetilde p=\pi/5$、$B=\sqrt5\cot\widetilde p$，所得矩阵为 $4C^2 G$。可见不同的费米子物种配置也能具有相同的动量几何。

Bedaque、Buchoff、Tiburzi 和 Walker-Loud [9, §§II–IV] 采用两两内积为 $-1/4$ 的五条单位键。前四条键的 Gram 矩阵为 $5g/4$。从各键减去第五条键得到两个子格的平移向量。其 Gram 矩阵的对角元为 $5/2$，非对角元为 $5/4$，故为 $5G/4$。他们在偶置换下不变的跳跃作用量具有额外极点，也讨论了作为比较的最小倍增作用量中额外的跳跃项如何破坏循环对称性。本文的坐标链各步的 Gram 矩阵为 $g$，而第五步的平行移动取有序乘积的逆，才使对偶向量出现在 (B3)–(B5) 中。

对零通量下的五步重叠算子 [3, 第 758–771、854–864 行]，原平移特征标区分中心分支与共轭分支对，色散在二阶和三阶出现分裂。**改变**动能项与 Wilson 项，使极分解归一化前的作用范围至多为 $2\lceil K/3\rceil$ 个基本平移步，就有构造可让完整自由算子匹配到任意给定的 $K\ge1$ 阶。本文保留 (B1)。自由场的匹配构造和共同的一阶几何都无法推出具体的规范场收缩规则或交换三个相互作用世代的对称性。

[1] 的有限体积 Wilson 谱隙和坐标反射不等式适用于所定的支集与玻色测试量。[5, §6] 中受限反射的障碍涉及热边界条件下的 $5^4$ 盒、严格半区、指定乘积以及常数自旋交换。它没有给出连续极限的度量判据。以上论证既不用反射提升，也不除以费米子真空振幅。这是运用通常实分析和复分析的书面证明，不作证明内核验证的声明。与已有工作的比较限于所引段落。受访问限制，近期 arXiv 预印本和 zbMATH、Google Scholar 的检索均未完成，由此无法判断优先权或相关结果是否存在。

这里给定的 RH 仅指非平凡 zeta 零点位于临界线 $\rho=1/2+i\gamma_\rho$。按解析重数计数、隔离零点以及显式公式中的估计都需要各自的前提。本证明未用 RH 或算术时钟。模型采用统一内部迹的约定后，仍须独立检验时空条件 (2)。

上述障碍排除了直接从这些裸作用量项读出共同主部几何的可能。若要在对场积分之后推出共同几何，须先定义共同测度，再在同一标度极限中控制重整化二点函数、相应规范恒等式、相对动能张量及留数。这项计算没有给出趋向或偏离此类极限的重整化群流。按不作事后拟合、从同一作用量推导的标准，结论仍为 **4/4 MODEL，0/4 第一性原理** [1, §3]、[10]。以下四项要求全部有待解决。

1. 从同一作用量推出规范耦合、重粒子阈值、绝对质量单位、Higgs 势与质量以及 $v/M_P\sim10^{-17}$，包括连续极限匹配、高阶圈修正和 Planck 尺度的引力修正。
2. 选出恰好三个相互作用的手征世代，控制镜像场退耦，构造严格局域且规范不变的四维测度，并得到无额外倍增物种的连续极限。
3. 在同一真空中，计入重粒子部分的反馈，导出可迁移的 Yukawa 矩阵、CKM 与 PMNS 混合、CP 规律和中微子质量算子。判定 $qqq\ell/M_P^2$ 等六维算子的紫外系数是否逐阶为零，并预言质子寿命。
4. 从亏角和共同的时钟负载推出四维 Lorentz 号差下满足微分同胚协变性的无质量螺旋度 $\pm2$ 传播及 Newton 归一化。不预设宇宙视界，控制电弱势与截断敏感性，得到正的 $\Lambda_{\rm cos}\ell_P^2\sim10^{-122}$。

## 附录 A. 精确平行移动与规范–Higgs 作用量的 Hessian 矩阵 {#sec-ou-apph-native-principal-hessian}

### A.1 测度与定义域 {#sec-ou-apph-native-principal-law}

采用群 $\mathcal G=S(U(3)\times U(2))$，令 $D=V\oplus W=\mathbb C^3\oplus\mathbb C^2$、$\mathcal R=D^*\oplus\Lambda^2D$。先在各周期 $b_i>0$ 可公度的固定矩形环面上取格距 $h\downarrow0$，使 $N_i=b_i/h$ 为不小于五的整数。局部主符号中的实协向量不受限制。即使只考虑周期频率 $(2\pi n_i/b_i)_i$，$n_i\in\mathbb Z$，它们的方向在单位球面上也稠密，因为可以沿任意方向取越来越大的倍数，在这些频率单位下逐坐标取整。

若目标周期 $b_i$ 任意，可在足够细的格点上取 $N_i=\lfloor b_i/h\rfloor$，使用周期为 $b_i(h)=hN_i$ 的盒，沿 $x_i\mapsto b_i x_i/b_i(h)$ 拉回数据，对联络也带上相应协向量因子。在取极限之前各式都用实际周期，尤其是 (A7) 中的发散项和 (B2) 中的绕回条件。各尺度因子和 Jacobian 行列式都趋于一，各固定阶的导数界保持一致，每个固定 Fourier 标号的频率趋于目标值。因此下文的局部符号与归一化首项积分具有相同的极限。

正向链变量 $U_{x,i}$ 将 $x+he_i$ 处的纤维映到 $x$ 处，反向取逆。其弱块为 $B_{x,i}$。任意指定 $r_x>0$，写 $\phi_x=r_x n_x$、$n_x\in S^3\subset W$。格点变换 $k_x\in\mathcal G$ 将链变量变为 $k_x U_{x,i}k_{x+he_i}^{-1}$，将单位列变为 $W(k_x)n_x$。正向边上用独立 Haar 概率测度，各点的完整 $n_x$ 用独立球面均匀概率测度，乘积记为 $d\lambda$。按 $i,j,-i,-j$ 的顺序绕行边界，令 $\epsilon_{x,ij}=\|\mathcal R(U_{\square_{ij}})-I\|_{\rm HS}$，并令 $d_{x,i}=\|n_x-B_{x,i}n_{x+he_i}\|$。Hilbert–Schmidt 范数采用未归一化的迹。

由端点抵消及酉性，两类缺陷均规范不变。同一条射线上的相对相位 $\psi$ 产生距离 $2|\sin(\psi/2)|$。为与 [11] 中的 Hopf 纤维比较，取 $\mathbf i$ 为复数虚轴，将 $n=(z_1,z_2)^{\mathsf T}$ 与单位四元数 $q=z_1+\mathbf j z_2$ 对应。给 $n$ 乘共同相位相当于给 $q$ 右乘 $e^{\mathbf i\psi}$，故 $q\mathbf i\bar q$ 保持不变。等价地，$n$ 与 $e^{i\psi}n$ 的投影矩阵 $nn^\dagger$ 相同。除非 $\psi=0\bmod 2\pi$，恒等平行移动的边就能区分它们。即使各点半径不同，半径也不出现在这些缺陷中。若半径为零，方向便无定义。

为准确给出 [1, (5)–(8)] 的截断，令 $\vartheta_5=-\sum_{i=1}^4\vartheta_i$，$\bar u=\frac15\sum_{j=1}^5\sin\vartheta_j$，定义

$$
\begin{aligned}
 c_0^2&=\min_{\vartheta\in\mathbb T^4}
 \left[(61/40-\textstyle\sum_{j=1}^5\cos\vartheta_j)^2+
 \textstyle\sum_{j=1}^5(\sin\vartheta_j-\bar u)^2\right],\\
 0<c&\le c_0,\qquad N_*=\lceil32\pi/c\rceil,\qquad g_0=c/2,\\
 0<a_0&\le c/(48N_*),\qquad 0<d\le g_0/8 .
\end{aligned}
\tag{A1}
$$

这里 $a_0$ 表示 [1] 中称为 $a$ 的元方格截断。令 $L_0=4\cdot63$、$u(v)=v-\log(1+v)$、$C_0=u(L_0)$，对 $v\ge0$ 取 $w_\nu(v)=(1-u(v)/C_0)_+^\nu$，其中 $y_+=\max(y,0)$。取有限 $\alpha,\beta>0$ 及 $p=\alpha\beta\ge63$。原测度为

$$
\begin{aligned}
 e^{-\beta S}&=\prod_{x,i<j}w_p(L_0\epsilon_{x,ij}/a_0)
                 \prod_{x,i}w_p(L_0 d_{x,i}/d),\\
 d\mu_p&=Z_p^{-1}e^{-\beta S}\,d\lambda,\qquad
 Z_p=\int e^{-\beta S}\,d\lambda .
\end{aligned}
\tag{A2}
$$

每个无向坐标元方格仅计一次。每个格点的六个元方格因子共用同一径向函数，不含第五方向的元方格。记 $\nu=\alpha$ 时两类负对数之和分别为 $S_G,S_H$。$\nu=p$ 时两者变为 $\beta S_G,\beta S_H$，相对于 $d\lambda$ 的归一化密度的负对数还要加 $\log Z_p$。下面对两种取值统一记

$$
 \kappa_G=\frac{\nu L_0^2}{C_0 a_0^2},\qquad
 \kappa_H=\frac{\nu L_0^2}{C_0 d^2}.
$$

对裸作用量有 $\kappa_G=\kappa_{\rm arc}$，对密度有 $\kappa_G=\kappa_{\rm eff}$。作加权比较时，只给元方格负对数乘以 $w_{ij}$，等价于把其幂次 $\nu$ 换成 $\nu w_{ij}$，支集保持不变。这样得到的有效幂次可能低于反射平面穿过链时保证反射正性的已证充分下界。边因子始终保留原幂次。

因为 $u$ 在 $v>0$ 上严格递增，密度严格为正的区域恰由处处满足 $\epsilon_{x,ij}<a_0$ 和 $d_{x,i}<d$ 给出。恒等链变量与常值 $n_*=(0,1)^{\mathsf T}$ 属于该区域。乘积参考测度具有全支集，所以 $Z_p>0$，概率测度的支集为该区域的闭包。达到或超过截断时作用量为无穷大，即使该点是可以逼近的支集边界点也如此。截断与幂次均不可取零。对原测度 (A2)，[1] 的玻色反射结论覆盖闭半区内链变量和方向组成的代数上的坐标反射，跨界链变量按原测度积分。若直接反射 $\phi$，还要求半径在反射下对称。

我们在 (A1) 的原参数、上述盒尺寸以及 (B1) 的有序第五路径和共同边界符号下应用 [1, 定理 1, (13)–(14)]。该结果给出 $1/1000<c_0\le1/40$，且在整个支集上两个带荷块的 Wilson 绝对谱隙都 $>g_0$。自由单态的谱隙至少为 $c_0$。为明确约定，写出 [1, (4)] 的原对齐路径，

$$
\begin{aligned}
 S(z)&=\begin{pmatrix}\bar z_2&z_1\\-\bar z_1&z_2\end{pmatrix},
 \qquad B'=S(n_x)^\dagger B_{x,i} S(n_{x+he_i}),\\
 B_\tau'&=\exp\big(\tau\log S(B'n_*)\big)\operatorname{diag}(\det B',1)
\end{aligned}
$$

其中 $0\le\tau\le1$，色块固定。这里 $S(z)\in SU(2)$ 将 $n_*$ 映到完整的单位列向量 $z$。失配界 $\|B'n_*-n_*\|\le d<2$ 排除了对跖点，故可取主值对数。$\tau=0$ 时路径端点固定 $n_*$，$\tau=1$ 时得到 $B'$，因为 $S(B'n_*)^\dagger B'$ 固定 $n_*$ 且行列式为 $\det B'$。路径谱隙大于 $g_0-4d(1+\sqrt{1-d^2/4})>0$，由 $d>0$ 可知即使 $8d=g_0$ 也是如此。(B4) 只需输入处的谱隙。

### A.2 光滑场与两种归一化 {#sec-ou-apph-native-principal-transports}

在平凡丛的周期标架中工作。以总迹为零的分块对角 Hermitian 矩阵 $X$ 为生成元，$iX$ 属于 Lie 代数。记 $\mathcal R$ 上的 Hermitian 生成元为 $X_{\mathcal R}$。若 $X$ 在 $D$ 上的特征值为 $x_l$，则

$$
 \|X\|_{\mathcal R}^2=\operatorname{Tr}X_{\mathcal R}^2
 =\sum_l x_l^2+\sum_{l<n}(x_l+x_n)^2
 =4\operatorname{Tr}_D X^2 .
 \tag{A3}
$$

对偶表示将权取负，外平方表示将权两两相加。在配对和中每个平方出现四次，交叉项合计为 $-\sum_l x_l^2$。极化给出实内部内积。与 [1, (15)–(17)] 一致，在基本表示中平方的迹为 $1/2$ 的色或弱生成元给出 $2$，而 $Y=\operatorname{diag}(-2,-2,-2,3,3)/6$ 给出 $10/3$。惰性单态贡献为零。(A2) 中没有自旋或分支重数因子。

对上述 Hermitian 类型的光滑周期场 $A_i(x)$，在相应表示上置 $\nabla_i=\partial_i+iA_i$，并令 $\mathcal F_{ij}=\partial_i A_j-\partial_j A_i+i[A_i,A_j]$，于是 $[\nabla_i,\nabla_j]=i\mathcal F_{ij}$。精确链变量是方程 $U(0)=I$、$U'(v)=U(v)iA_i(x+ve_i)$ 的解在 $h$ 处的值 $U(h)$。解始终为分块对角矩阵。由 Hermitian 性和总迹为零，$UU^\dagger$ 与 $\det U$ 的导数都为零，故 $U(h)\in\mathcal G$。

对 $U(v)f(x+ve_i)$ 求导得 $U(v)\nabla_i f(x+ve_i)$。重复求导，平行移动后的 Taylor 展开至二阶各项依次为 $f,h\nabla_i f,h^2\nabla_i^2 f/2$，对固定光滑场有一致余项 $O(h^3)$。反向取 $-h$。把四个展开式相乘，一阶项抵消，二阶项为 $h^2[\nabla_i,\nabla_j]$。这里各截面都在经相应平移后的基点求值。作用在常截面上得到元方格回路矩阵。故

$$
 \epsilon_{x,ij}^2=h^4\|\mathcal F_{ij}(x)\|_{\mathcal R}^2+O(h^5),
 \qquad d_{x,i}^2=h^2\|\nabla_i^W n(x)\|^2+O(h^3).
$$

由紧性及路径所含边数固定，所有误差界均一致。因此盒细化到一定程度后，每个固定的光滑场对都严格落在两类截断之内。

缺陷为 $\delta$、截断为 $b>0$ 时，由 $u(v)=v^2/2+O(v^3)$ 可知负对数为 $\nu L_0^2\delta^2/(2C_0 b^2)+O(\delta^3)$。径向一阶导数在零点消失，除以半径后的极限等于零点的二阶导数，故真正的 Hessian 矩阵存在。范数的三次项在原点未必三次可导。记幂次 $\nu$ 下两类和为 $S_{G,h}^{(\nu)},S_{H,h}^{(\nu)}$。用 $h^4\sum_x\to\int d^4x$ 作 Riemann 求和得

$$
\begin{aligned}
 S_{G,h}^{(\nu)}
 &\longrightarrow \frac{\kappa_G}{2}
  \int \sum_{i<j} w_{ij}\|\mathcal F_{ij}\|_{\mathcal R}^2\,d^4x,\\
 h^2 S_{H,h}^{(\nu)}
 &\longrightarrow \frac{\kappa_H}{2}
  \int \sum_i\|\nabla_i^W n\|^2\,d^4x .
\end{aligned}
\tag{A4}
$$

在这些归一化下，总误差为 $O(h)$ 或更小。若改用 (1) 的度量体积元 $dV_g$，两个被积函数都要乘以 $\sqrt5$。体积因子无法引入不同平面之间的交叉项。参数固定时，若第二行极限积分为正，原边作用量按 $h^{-2}$ 发散。若积分为零，光滑性迫使各处都平行，因此沿边精确平行移动在每个格距下都给出零代价。第二行的因子 $h^2$ 用来辨认首项系数，(A2) 的作用量保持不变。

由 (A3) 和权重严格为正，规范项极限为零当且仅当 $\mathcal F=0$。此时精确的坐标平行移动作为光滑截面上的平移算子彼此交换。事实上，令 $T_i(v)$ 表示取平移后点处的截面值并沿长度 $v$ 的坐标线段平行移动回来。由链变量的方程和路径拼接可知，它是生成元为 $\nabla_i$ 的流。$T_i(v)\nabla_j T_i(-v)$ 的导数为 $T_i(v)[\nabla_i,\nabla_j]T_i(-v)=0$。因而 $T_i(v)$ 与 $\nabla_j$ 交换，同样求导即知它与任意长度 $u$ 的 $T_j(u)$ 交换。因此即使某些不可缩回路的平行移动非平凡，每个格距下的元方格回路矩阵也都是恒等矩阵。

### A.3 振幅、混合和实际规范商空间 {#sec-ou-apph-native-principal-quotient}

通过常数弱旋转取 $n_*=(0,1)^{\mathsf T}$。以实振幅 $t$ 将联络缩放为 $tA$。令光滑场 $\xi$ 取值于三维实切空间

$$
 \mathcal T=\{\xi\in W:\Re(n_*^\dagger\xi)=0\}
$$

取 $n_t=(n_*+t\xi)/\sqrt{1+t^2\|\xi\|^2}$。特别地，$i n_*$ 方向仍然保留。定义

$$
\begin{aligned}
 \mathcal B X&=iX_W n_*,&
 R_i&=\partial_i\xi+\mathcal B A_i,\\
 A_i^h(x)&=\int_0^1 A_i(x+uhe_i)\,du,&
 \Delta_i f(x)&=\frac{f(x+he_i)-f(x)}h .
\end{aligned}
\tag{A5}
$$

用 $[t^2]$ 表示在每个固定 $h$ 下取零点二阶导数的一半。在零点对平行移动方程求导得 $\dot U_{x,i}=ihA_i^h(x)$。元方格回路矩阵与单位列之差的一阶变分分别为 $D$ 上的 $ih^2(\Delta_i A_j^h-\Delta_j A_i^h)$ 和 $W$ 中的 $-h(\Delta_i\xi+\mathcal B A_i^h)$。背景缺陷为零，故只有这些一阶变分进入 Hessian 矩阵。记 $\int_h f=h^4\sum_x f(x)$，则精确系数为

$$
\begin{aligned}
 {}[t^2]S_{G,h}^{(\nu)}
  &=\frac{\kappa_G}{2}\int_h\sum_{i<j}w_{ij}
       \|\Delta_i A_j^h-\Delta_j A_i^h\|_{\mathcal R}^2,\\
 {}[t^2]S_{H,h}^{(\nu)}
  &=\frac{\kappa_H}{2h^2}\int_h\sum_i
       \|\Delta_i\xi+\mathcal B A_i^h\|^2 .
\end{aligned}
\tag{A6}
$$

若考察不受光滑采样限制的格点 Hessian 矩阵，$A_i^h$ 同样可以是恒等元处任意链变量切向量除以 $ih$。对光滑场的精确链变量，沿两对相对边积分可知，(A6) 中的旋度是 $\partial_i A_j-\partial_j A_i$ 在元方格上的平均值。边向量为 $R_i$ 在线段上的平均值。因此第一行收敛到用线性旋度代替曲率的 (A4) 第一行积分，第二行乘以 $h^2$ 后收敛到 $\frac{\kappa_H}{2}\int\sum_i\|R_i\|^2\,d^4x$。这与在 $t=0$ 展开 (A4) 的两个极限表达式得到的系数一致。分开计算就无须对尚未证明一致收敛的极限求导。

两个**归一化后**的极限也可对格距和振幅同时取。固定光滑场 $A,\xi$，以 $S_{G,h}^{(\nu)}(t),S_{H,h}^{(\nu)}(t)$ 表示 $tA,n_t$ 处的代价。对 $0<|t|\le t_0$ 和充分小的 $h$，下式中的常数一致有界，

$$
\begin{aligned}
 t^{-2} S_{G,h}^{(\nu)}(t)
 &=\frac{\kappa_G}{2}\int\sum_{i<j}w_{ij}
   \|\partial_i A_j-\partial_j A_i\|_{\mathcal R}^2\,d^4x+O(h+|t|),\\
 h^2 t^{-2} S_{H,h}^{(\nu)}(t)
 &=\frac{\kappa_H}{2}\int\sum_i\|R_i\|^2\,d^4x+O(h+|t|).
\end{aligned}
$$

事实上，A.2 中元方格回路矩阵展开到二阶的 Taylor 余项为 $O(h^3|t|)$。该余项在 $t=0$ 时为零，关于 $t$ 的导数为 $O(h^3)$，因为平行移动方程在紧参数区间上光滑，故关于线段长度至三阶、关于 $t$ 至一阶的混合导数有界。$tA$ 的曲率是线性旋度乘以 $t$ 再加 $O(t^2)$。同样，利用一阶展开及其余项的导数，平行移动后的列向量之差为 $-ht R_i+O(h^2|t|+ht^2)$。取平方，代入径向展开并求和即得两式，全程无须除以场的范数。例如若 $t/h\to u$ 为有限值，则规范场代价趋于零，边项代价趋于上式第二行带系数积分的 $u^2$ 倍。固定振幅时，未缩放的边项代价仍按 (A4) 所述变化。

具体地，边项系数含有 $\|\partial_i\xi\|^2$、$2\Re\langle\partial_i\xi,\mathcal B A_i\rangle$ 和 $\|\mathcal B A_i\|^2$，导数阶数分别为二、一、零。三者的共同前因子按 $h^{-2}$ 增长。按给定方式采样光滑场时，有界修正为

$$
 [t^2]S_{H,h}^{(\nu)}
 =\frac{\kappa_H}{2h^2}\int\sum_i\|R_i\|^2\,d^4x
 -\frac{\kappa_H}{24}\int\sum_i\|\partial_i R_i\|^2\,d^4x+o(1).
 \tag{A7}
$$

事实上，在线段中点 $y$ 处作 Taylor 展开，利用以中点为原点的线段二阶矩，可知 $\|R_i\|^2$ 的平均值减去 $R_i$ 的平均值的模方，等于 $h^2\|\partial_i R_i(y)\|^2/12+O(h^3)$。将线段平均值求和，在该方向上恰好给出积分。在其余各周期坐标上，对光滑数据的求积误差为 $O(h^4)$。为见这一点，在各个居中的小区间上积分。二阶导数项为 $h^2/24$ 乘二阶导数的求积和。因其积分为零而中点公式为二阶，后一个和本身为 $O(h^2)$。四阶余项求和后仍受四阶界控制。逐坐标应用这一估计便证明了 (A7)。这是对 Hessian 矩阵的展开，未从作用量中作任何减除。特别地，当各 $R_i$ 都为零时，边项修正也为零。

令 $\mathfrak u=\ker\mathcal B$，$\mathfrak b$ 为它在 12 维实生成元空间中对 (A3) 的正交补。对角元为 $v,-v$、右上元为 $z$ 的无迹 Hermitian 弱块映到 $(iz,-iv)^{\mathsf T}$，故 $\mathcal B$ 为满射，两空间维数分别为九和三。记 $J_{\mathcal B}=(\mathcal B|_{\mathfrak b})^{-1}$。格点变换 $\exp(it\lambda_x)$ 在切向量上的作用为

$$
 A_i^h\mapsto A_i^h-\Delta_i\lambda,\qquad
 \xi\mapsto\xi+\mathcal B\lambda .
$$

在规范轨道上取 $\lambda=-J_{\mathcal B}\xi$。对齐后，破缺方向的规范势为 $C_i^h=(A_i^h)_{\mathfrak b}+\Delta_i J_{\mathcal B}\xi$。剩余规范自由度使 $U_i^h=(A_i^h)_{\mathfrak u}$ 减去 $\Delta_i\lambda_{\mathfrak u}$。这一步描述无穷小规范变换下的商空间。由于差分可交换，旋度保持不变。选取这个代表元时出现的导数来自规范变换，没有在度量检验中额外引入场等价。保持每条恒等链变量不变要求相邻格点的变换相等，故背景的稳定子群恰由固定 $n_*$ 的常数群元素组成。它的伴随作用保持内部内积和两个子空间，也无法把第 2.3 节中区分出的两个构型相互变换。

在实正交归一基中，对生成元和切向量的**实**分量取 Fourier 系数，将实内积延拓为复化空间上的 Hermitian 内积。对每个特征标 $e^{ik\cdot x}$ 选取 $-\pi<hk_i\le\pi$。把链变量振幅放在中点 $x+he_i/2$，把元方格振幅放在方格中心。提出相应相位后，$\Delta_i$ 就是乘以 $i\widehat k_i$，其中 $\widehat k_i=2\sin(hk_i/2)/h$。若代表元相差 $2\pi/h$，对应的中点相位符号也随之一致改变。由 Fourier 正交性，(A6) 在商空间上每个特征标的贡献除以盒体积后为

$$
 \frac{\kappa_G}{2}
  \bigl(W_w(\widehat k,U^h)+W_w(\widehat k,C^h)\bigr)
 +\frac{\kappa_H}{2h^2}\sum_i\|\mathcal B C_i^h\|^2 .
 \tag{A8}
$$

此处 $W_w$ 对内部基求和。若 $\widehat k\ne0$，则 $U^h$ 要模去 $\widehat k\otimes\mathfrak u$，这里默认已复化。破缺方向的纵向振幅仍保留，由质量项控制。按 (A3) 归一化，$\mathcal B$ 在 $\mathfrak b$ 上的奇异值的平方为 $1/8,1/8,1/5$。弱块的非对角元 $z$ 产生代价 $8|z|^2$。固定最后一个对角元为 $v$ 时，其余四个对角元全取 $-v/4$ 使对角部分的代价最小，等于 $5v^2$。对应于 $z$ 的两个实分量和 $v$ 的最小范数原像相互正交。因此，以规范项系数为单位，质量项的系数就是上述三个奇异值的平方各乘 $\kappa_H/(\kappa_G h^2)$。当 $w_{ij}=1$，横向导数特征值为 $|\widehat k|^2$，纵向为零。对一般正权重，(2) 的导数核仍只有纵向，在三维商空间上正定。这里计算的是欧氏离壳维数，不能当作 Lorentz 号差下的在壳螺旋度数目。

在平凡特征标处，所有未破缺方向的常振幅二次代价为零，周期无穷小梯度无法将它们消去。破缺方向的质量项仍为正。在非平凡特征标处，总代价为零当且仅当破缺方向振幅为零，且未破缺方向的规范势为纯梯度。由于破缺方向质量随细化增长，固定动量极限与在固定截断下按导数阶数分级是两个不同的问题。即使比较时略去破缺块，无质量部分仍然存在这一障碍。

取光滑极限时，每个固定频率都满足 $\widehat k\to k$。相对于中点采样，单个光滑模态的链平均值多一个因子 $\sin(hk_i/2)/(hk_i/2)$，在 $k_i=0$ 时按极限取一。它将纵向偏振 $k$ 的各分量恰好变为 $\widehat k$ 的各分量。对于 (9)，除去共同振幅，两个采样偏振为 $(b_h,b_h,\pm1,\pm1)^{\mathsf T}$，其中 $b_h=2\sin(h/2)/h$。由于正频率对应 $\widehat k=b_h(1,-1,0,0)^{\mathsf T}$，每个格距下这两个偏振对 $I$ 和 $G$ 都是横向的，且旋度非零。负频率给出相同的检验。

## 附录 B. 三个投影后的 Weyl 符号 {#sec-ou-apph-native-principal-weyl}

### B.1 算子与源 {#sec-ou-apph-native-principal-sources-operator}

取 $R_{16}=\mathcal R\oplus\mathbf1$，惰性单态为自由场。在四分量自旋空间中，按通常顺序使用 Pauli 矩阵 $X,Y,Z$。记 $E=I-(1-1/\sqrt5)J/4$、$\gamma(u)=\sum_{i=1}^4\gamma_i u_i$。采用 [2, §H.4.2] 的准确约定及 [1, (2)–(3)] 到矩形盒的推广，

$$
\begin{aligned}
 (\gamma_1,\gamma_2,\gamma_3,\gamma_4)
 &=(X\otimes I,Y\otimes I,Z\otimes X,Z\otimes Y),\\
 \chi&=\gamma_1\gamma_2\gamma_3\gamma_4=-Z\otimes Z,\\
 v_i&=\gamma(E e_i)\quad(i\le4),\qquad v_5=-\sum_{i=1}^4v_i,\\
 (T_i f)(x)&=\eta_i^{\mathbf1_{m_i=N_i-1}}R_{16}(U_{x,i})f(x+he_i),
 \qquad x=hm,\quad \eta_i=\pm1,\quad i\le4,\\
 T_5&=(T_1T_2T_3T_4)^\dagger,\\
 H&=\frac{61}{40}\chi+\sum_{j=1}^5
       \left(\frac{\chi(v_j-I)}2 T_j+\mathrm{h.c.}\right),\\
 \varepsilon&=\operatorname{sign}H,\qquad D_{\rm ov}=1+\chi\varepsilon,\\
 P&=(1+\varepsilon)/2,\quad Q=(1+\chi)/2,\quad S_-=1-Q .
\end{aligned}
\tag{B1}
$$

其中 $61/40=5-139/40$，自旋算子与平移算子可交换。共同的绕回符号也进入有序乘积。玻色链变量不带自旋符号。各平移算子对计数测度为酉算子。也可等价地使用范数 $\|f\|_h^2=h^4\sum_x\|f(x)\|^2$，等距映射将采样场变为计数测度下的 $h^2 f$。

轻场的列属于 $P$，独立的行属于 $Q^*$。在正交归一列标架 $p_P,q_Q$ 中，动能矩阵为 $q_Q^\dagger D_{\rm ov}p_P$。直接相乘得 $D_{\rm ov}P=Q D_{\rm ov}=2QP$。也用投影记其像，则列零空间为 $P\cap S_-$，用伴随识别后的行零空间为 $Q\cap(1-P)$。在奇异向量标架中，零行或零列变量不出现在任何动能因子内，故要使 Grassmann 积分非零就必须用源插入补足。我们保持两个投影的次序，也不除以真空振幅。

带荷块上的相对行列式线为 $\det Q\otimes(\det P)^*$。沿用 [1, §2.6] 的相位，路径及谱隙条件见 A.1。按 $D^*,\Lambda^2D$ 的次序，保留平行端点处由配对基给出的单位体积元，沿投影族 $P_\tau$ 以 $\dot K_\tau=[\dot P_\tau,P_\tau]K_\tau$、$K_0=I$ 移动正谱子空间的体积元，取其复线性对偶与固定的 $Q$ 体积元作张量积，再撤销对齐变换。这样选定相对行列式线上的体积元，上述动能映射本身保持不变。[12] 中的相位结论及对体积一致成立的流估计没有给出无质量映射的逆算子界。

在恒等链变量处，Fourier 角满足 $e^{iN_i\vartheta_i}=\eta_i$ 和 $\vartheta_5=-\sum_{i\le4}\vartheta_i$。反对易关系给出 $H=\chi(b+if)$，其中 $b=61/40-\sum_j\cos\vartheta_j$、$f=\sum_j v_j\sin\vartheta_j$。由于 $E^2=g$ 且五个向量的 Gram 矩阵为 $(\delta_{jl}-1/5)$，有 $H^2=(b^2+|f|^2)I$，其中 $|f|^2=\sum_j(\sin\vartheta_j-\bar u)^2$。故 $D_{\rm ov}=1+(b+if)/\sqrt{b^2+|f|^2}$。Hermitian 矩阵 $f$ 的平方为 $|f|^2 I$，故存在零模要求 $f=0,b<0$，此时整个动量块都为零。无迹的 $H$ 有两个正特征值和两个负特征值，故该动量上的轻场映射在每个内部分量上有两行两列。$D_{\rm ov}$ 可逆时该映射也可逆。

这里沿用 [2, §H.4.2]、[3, §7.2.2] 的自由场分类。核对参数，$50\sqrt5>111$ 且 $139<140$，故 $139/40$ 严格位于 $(25-5\sqrt5)/4$ 与 $7/2$ 之间。当 $f=0$ 时，五个正弦值相同。若共同主值角为 $\omega\in[-\pi/2,\pi/2]$，其中 $l$ 个角取补角，则闭合条件给出 $(5-2l)\omega+l\pi=0\bmod 2\pi$。当 $l\ge2$ 时余弦和 $(5-2l)\cos\omega$ 至多为一，当 $l=1$ 时因 $\omega=\pm\pi/3$ 而为 $3/2$。只有 $l=0$ 给出 (3) 中的三个轻中心。在各中心置 $c_\theta=\cos\theta$、$\mu_\theta=5c_\theta-61/40>0$。于是 $H=-\mu_\theta\chi$、$P=S_-$，若该动量出现在盒中，则每个内部分量各有两个轻场列零模和两个行零模。在零角处有 $\mu_0=139/40$。另两个中心的 $c_\theta=(\sqrt5-1)/4$、$\mu_\theta=(50\sqrt5-111)/40$。特别地，$z_0=40/139$、$z_+=z_-=10(\sqrt5-1)/(50\sqrt5-111)$。即使在 $D_{\rm ov}$ 的这些零点，$H$ 仍有谱隙。

单就光滑场而言，也可直接看出正负谱分解的稳定性。取 $C_A$ 为四个生成元在 $R_{16}$ 上的范数上界，积分酉平行移动方程得 $\|T_i-T_i^{\rm free}\|\le h C_A$。对有序乘积的逆逐项作差，得到第五步的上界 $4h C_A$。由 $v_j^2=4I/5$，(B1) 中每个跳跃系数的范数至多为一。因此 $\|H-H^{\rm free}\|\le16h C_A$，$\|H u\|\ge(c_0-16h C_A)\|u\|$，沿着把 $A$ 从零缩放到给定值的路径也成立。当盒足够细时，正谱子空间的维数沿这条路径保持自由场时的值，而轻场映射的零空间维数未必保持不变。

### B.2 中心附近的精确链变量 {#sec-ou-apph-native-principal-centers}

对光滑旋量场作如下调制，

$$
 (\mathcal J_{\theta,h}f)(hm)=e^{i\theta\sum_i m_i}f(hm),
 \qquad
 f(x+b_i e_i)=\eta_i e^{-iN_i\theta} f(x).
 \tag{B2}
$$

在 $5\mid N_i$ 的细化序列上，余下的边界符号就是 $\eta_i$。其他盒子可按各边长模五的剩余类分别讨论，使余下相位固定。这样的剩余类只有有限个。这包含任意共同边界符号，无须假设每个盒上都恰有零模动量。中心实际出现当且仅当余下的边界相位全为一。对 $\theta=0$ 这要求所有符号为周期符号，对另外两个中心还要求每个 $i$ 都满足 $5\mid N_i$。对可公度的周期，总能使这些整除条件同时成立。下面的局部符号与余下的边界条件无关。

除去调制后，$T_i$ 给出 $e^{i\theta}$ 乘 A.2 中的协变 Taylor 展开，$T_i^\dagger$ 则给出相反相位和步长 $-h$。用 $R_{16}$ 上的 $\nabla$，记 $D_i=\nabla_i$、$D_5=-\sum_{i=1}^4\nabla_i$ 及 $\mathcal C=\sum_{i<j\le4}[\nabla_i,\nabla_j]$。本段中的展开均作用于固定的光滑输入。因为 $e^{-4i\theta}=e^{i\theta}$，有

$$
\begin{aligned}
 T_5&:\ e^{i\theta}
 \left[I+hD_5+\tfrac{h^2}{2}(D_5^2-\mathcal C)\right]+O(h^3),\\
 T_5^\dagger&:\ e^{-i\theta}
 \left[I-hD_5+\tfrac{h^2}{2}(D_5^2+\mathcal C)\right]+O(h^3).
\end{aligned}
\tag{B3}
$$

正向乘积的有序二阶导数为 $\sum_i\nabla_i^2/2+\sum_{i<j}\nabla_i\nabla_j$。次序反过来时，交叉项为 $\nabla_j\nabla_i$，这就说明了 (B3) 的符号。沿各段对平行移动后的光滑场求导，所有平移点都在同一紧环面上，故这些有限乘积的 Taylor 余项具有一致界。这里没有假设存在一条直的第五链。

由 $\chi v_j=-v_j\chi$ 得

$$
 \chi H=\frac{61}{40}I-\frac12\sum_j(T_j+T_j^\dagger)
                 +\frac12\sum_j v_j(T_j-T_j^\dagger).
$$

Wilson 标量部分的一阶导数为 $-i\sin\theta\sum_jD_j=0$。二阶系数为 $-c_\theta\sum_jD_j^2/2+i\sin\theta\,\mathcal C/2$。在自旋部分，常数项 $i\sin\theta\sum_j v_j$ 消失，一阶导数为 $c_\theta\mathscr D$，其中

$$
 \mathscr D=\sum_{i=1}^4(v_i-v_5)\nabla_i
            =\sum_{i=1}^4\gamma(E^{-\mathsf T}e^i)\nabla_i .
$$

事实上，系数矩阵为 $E(I+J)=E g^{-1}=E^{-\mathsf T}$，其行列式为 $\sqrt5>0$。自旋部分的二阶项系数为 $i\sin\theta\sum_j v_jD_j^2/2-c_\theta v_5\mathcal C/2$。故有序路径的曲率修正不进入一阶项。

### B.3 经过谱符号函数并取配对 {#sec-ou-apph-native-principal-projection}

略去 $\mathcal J$ 的下标。在采样范数下，上述展开给出

$$
\begin{aligned}
 H\mathcal J f
  &=\mathcal J(-\mu_\theta\chi f+h c_\theta\chi\mathscr D f)+O_h(h^2),\\
 (H^2-\mu_\theta^2 I)\mathcal J f&=O_h(h^2),\\
 D_{\rm ov}\mathcal J f&=h z_\theta\mathcal J\mathscr D f+O_h(h^2),\\
 P\mathcal J f&=\mathcal J S_- f+
       \tfrac{h z_\theta}{2}\mathcal J\chi\mathscr D f+O_h(h^2).
\end{aligned}
\tag{B4}
$$

这里 $O_h(h^j)$ 表示在 $\|\cdot\|_h$ 下范数 $\le C_f h^j$ 的向量，对固定光滑场和足够细的盒一致成立。为得第二行，将第一行应用于输出的两个光滑场。平移算子的范数为一，故 $H$ 一致有界，余项保持二阶。由 $\chi\mathscr D=-\mathscr D\chi$，一次交叉项消失。当 $x\ge g_0^2$ 时，函数 $x^{-1/2}$ 的导数绝对值不超过 $1/(2g_0^3)$，又有 $\mu_\theta\ge c_0$。因此对角化 $H^2$ 即得

$$
 \|((H^2)^{-1/2}-\mu_\theta^{-1})\mathcal J f\|_h
 \le (2g_0^3)^{-1}\|(H^2-\mu_\theta^2 I)\mathcal J f\|_h .
$$

这一与固定数的标量比较足以处理 $\varepsilon=H(H^2)^{-1/2}$，从而证明最后两行。无需在整个 Brillouin 区内围绕常数符号作算子范数意义下的 Taylor 展开。

对 $S_- f=f$ 取经过精确投影的列 $P\mathcal J f$，对 $Qb=b$ 取行 $(\mathcal J b)^\dagger$。由 (B1) 和 (B4) 得

$$
\begin{aligned}
 h^{-1}D_{\rm ov}P\mathcal J f
 &=z_\theta\mathcal J\mathscr D f+O_h(h),\\
 \sigma_\theta(k)&=i z_\theta Q\gamma(E^{-\mathsf T}k)|_{S_-},\\
 \sigma_\theta(k)^\dagger\sigma_\theta(k)&=z_\theta^2 q_G(k) I_2 .
\end{aligned}
 \tag{B5}
$$

事实上 $\mathscr D f$ 属于 $Q$，对实 $k$ 用 Clifford 关系取平方即得最后一个等式。在 $Z=\operatorname{diag}(1,-1)$ 的张量积基中，依次取 $S_-$ 的两个基向量 $00,11$ 及 $Q$ 的两个基向量 $01,10$。矩阵 $Q\gamma(u)|_{S_-}$ 的两行是 $(u_3+iu_4,u_1-iu_2)$ 和 $(u_1+iu_2,-u_3+iu_4)$。对实 $u$，其行列式是 $-|u|^2$。将矩阵乘以 $i z_\theta$ 就得到第 2.1 节所用的行列式，后者作为多项式可延拓到复协向量。所有 $z_\theta$ 都为正，有向标架也相同。特别地，两个共轭中心不会反转这一手征性。

由 Cauchy–Schwarz 不等式与 Riemann 求和，采用采样内积时，$\langle\mathcal J b,h^{-1}D_{\rm ov}P\mathcal J f\rangle_h$ 的极限为 $z_\theta\int b^\dagger\mathscr D f\,d^4x$。等价地，在未经缩放的计数作用量中，给采样的行和列各乘 $h^{3/2}$，因为 $h^3=h^4/h$。按 (1) 改用度量体积元后，系数为 $\sqrt5 z_\theta$。若希望在 $dV_g$ 下得到单位系数，计数测度中的行、列应各乘 $h^{3/2}(\sqrt5 z_\theta)^{-1/2}$。这些标量归一化保持 $\mathscr D$ 中的标架和联络不变。

不同中心之间的交叉项趋于零。由 (B4)，沿第一坐标的每条线上，首项和式的相邻相位比为 $\zeta=e^{i(\theta-\theta')}\ne1$。将 $\sum_{m=0}^{N-1}\zeta^m u_m$ 乘以 $1-\zeta$，剩下两个端点项及 $1\le m<N$ 时 $\zeta^m(u_m-u_{m-1})$ 的和。光滑场的乘积 $u_m$ 一致有界，差分为 $O(h)$，故每条线上的和有界。余下三重求和再乘 $h^4$ 给出 $O(h)$。对任意固定有限组光滑负手征输入，若各分支内在 $L^2(d^4x)$ 中正交归一，则由同一论证及 $P\mathcal J f=\mathcal J f+O_h(h)$，在采样范数下投影列的 Gram 矩阵趋于恒等矩阵。它的逆平方根也趋于恒等矩阵，故将这些测试向量正交归一化不影响极限。这些估计针对光滑输入，不能据此推出全模态收敛、行列式极限或无质量算子的逆算子界。

## 附录 C. Regge 标架与带符号的动能块 {#sec-ou-apph-native-principal-regge}

[4, §10.2] 的平坦 Freudenthal–Kuhn 三角剖分按四个坐标步的 24 种排列细分一个坐标胞元，所有亏角为零。其 15 类无向边的代表元是 $e=\sum_{i\in I} e_i$，其中 $I\subset\{1,2,3,4\}$ 非空。若 $l=|I|$，边长平方为 $h^2(l-l^2/5)$。第五个生成向量 $-s$ 使四步闭合。在正交归一标架中，五步各除以 $h$ 后分别为 $Ee_i$ 与 $-Es$，两两内积为 $\delta_{ij}-1/5$。因此物理位置是 $y=Ex$，且 $k^{\mathsf T}x=(E^{-\mathsf T}k)^{\mathsf T}y$。一个胞元的度量体积为 $h^4/\sqrt5$。由边长就能直接确定 (B5) 中的对偶收缩。取本原分层，例如按 $g(e_i-e_j,x)$ 分层，只是选定一个协向量，不能改变这一对偶关系。

传播块的归一化以 [4, §10.2.1] 的长波结果为输入。在单位坐标链中，以 $S_R=\sum_f A_f\delta_f$（面积乘亏角之和）为作用量，取对边长平方求导的 $K=-D^2(S_R/\sqrt5)$，用中点 Fourier 相位，并以对称度量扰动 $H_{ij}=H_{ji}$ 诱导 $\delta q_e=e^{\mathsf T}He$。此处 $H$ 表示度量扰动，与附录 B 的 Wilson 矩阵有别。五个非度量组合在零动量处有谱隙，其 Schur 消元修正始于动量四阶。在十个度量方向上，带符号的 Hessian 矩阵首项加上指定规范固定项后为

$$
\begin{aligned}
 \mathcal D_k(H)&=H Gk-\tfrac12 k\operatorname{tr}_g H,\\
 K^{(2)}(k)[H,H]+\frac{2}{20}\|\mathcal D_k(H)\|_G^2
 &=\frac{q_G(k)}{20}
   \left(H:H-\tfrac12(\operatorname{tr}_g H)^2\right).
\end{aligned}
\tag{C1}
$$

冒号表示用背景度量收缩两个指标，此处 $H:H=\operatorname{tr}(GHGH)$、$\operatorname{tr}_g H=\operatorname{tr}(GH)$，且 $\|u\|_G^2=u^{\mathsf T}Gu$。这里写出实二次型，作多项式秩检验时用其双线性延拓。实 $k\ne0$ 时，规范固定后的型不定。取 $H=g$ 时 (C1) 的括号等于 $-4$，而在横向无迹张量上，剩下的收缩为 $q_G(k)(H:H)/20$。

对 $H_v=kv^{\mathsf T}+vk^{\mathsf T}$，有 $\mathcal D_k(H_v)=q_G(k)v$ 以及
$H:H_v-\frac12\operatorname{tr}_g H\operatorname{tr}_g H_v=2v^{\mathsf T}G\mathcal D_k(H)$。代入 (C1) 极化所得的等式，即得 $K^{(2)}(k)[H,H_v]=0$。反过来，若 $H$ 在核内且 $q_G(k)\ne0$，则取 $v=\mathcal D_k(H)/q_G(k)$ 并减去 $H_v$。所得张量仍在核内，又满足 $\mathcal D_k=0$，故也在规范固定后的型的核内。四维中的迹反转 $H\mapsto H-\frac12 g\operatorname{tr}_g H$ 连作两次等于恒等映射，故后一个型非退化。这就证明了 (13) 后所用的秩结论。

在 [4] 的极点计算中，取动量为 $-k,k$ 的有界守恒边源，分别用 $T,S$ 表示它们在度量扰动上的限制。例如，中点系数 $t_e$ 给出 $T=\sum_e t_e\,ee^{\mathsf T}$，配对为 $\operatorname{tr}(TH)$。对逆变应力张量，有 $T:S=\operatorname{tr}(gTgS)$ 及 $\operatorname{tr}_g T=\operatorname{tr}(gT)$。守恒指与顶点位移所致变分的配对为零。由两端点位移之差可知，振幅为 $u$ 的位移在提出中点相位后使边 $e$ 的长度平方改变 $4\mathrm{i}\sin(k^{\mathsf T}e/2)g(e,u)$。因此 $\sum_e t_e\sin(k^{\mathsf T}e/2)e=0$，由系数有界得 $Tk=O(|k|^3)$，对 $S$ 也一样。故应力首项与 $H_v$ 的配对为零。在对偶配对下，迹反转给出 (C1) 中张量部分的逆，因而 [4] 在单位格距下的极点为

$$
 \frac{20}{q_G(k)}
 \left(T:S-\tfrac12\operatorname{tr}_g T\,\operatorname{tr}_g S\right)+O(1)
 \tag{C2}
$$

这里取实 $k\to0$ 且 $k\ne0$。由 $Tk=O(|k|^3)$，将 $T$ 的两个指标都投影到横于 $k$ 的方向只会使它改变 $O(|k|^2)$，故这种差异至多影响有界部分。这个带符号的比较无须假设完整欧氏引力积分具有正性。

对固定的坐标频率 $k$，用无量纲动量 $hk$，在每个中点取边长平方变分 $h^2 e^{\mathsf T}He$。各边长平方同乘 $h^2$ 会使每个面积乘 $h^2$，所有角度则保持不变。因此，带符号的物理 Hessian 矩阵作用在这些重标度变分上的值为单位格距时的 $h^2$ 倍。动量二阶项再给出 $h^2$，恰好组成 $d^4x$ 对应的胞元因子。Taylor 二次系数取该 Hessian 型的一半。固定频率时，四阶 Schur 修正求和后为 $O(h^2)$，由 Fourier 正交性，这也适用于固定有限个模态之和。

将裸作用量直接限制到度量扰动时，可对任意光滑 $H(x)$ 取极限。记 $H_e(x)=e^{\mathsf T}H(x)e$，并用 $K_{ef}(r)$ 表示单位格距下相隔 $r\in\mathbb Z^4$ 的胞元内两类边 $e,f$ 之间的 Hessian 矩阵元。每个铰链只涉及与之相接的单形，故位移只有有限种。置 $\rho=r+(f-e)/2$，重标度后的型为

$$
 h^{-2}\sum_{e,f,r}K_{ef}(r)
 \int_h H_e(x+he/2)\,H_f(x+he/2+h\rho).
$$

由 A.3 中一致的 $O(h^4)$ 估计，将各个平移后的求积和换为关于 $y=x+he/2$ 的积分。把 $H_f(y+h\rho)$ 展开到二阶，余项一致为 $O(h^3)$。在带因子 $\exp(\mathrm{i}k^{\mathsf T}\rho)$ 的中点符号的 Taylor 展开中代入 $k=-\mathrm{i}\partial$，各项系数便由这些位移的矩给出。由 [4]，其度量块的常数项和一次项为零，二次项为 $K^{(2)}$。故极限为 $H$ 与 $K^{(2)}(-\mathrm{i}\partial)H$ 的双线性配对关于 $d^4x$ 的积分，误差为 $O(h)$。这个论证无须在大动量处作 Schur 消元求逆。[4] 对守恒源作 Lorentz 延拓后得到的两个螺旋度属于该线性计算的结论。

:::

## 文献与出处 {#sec-ou-apph-native-principal-references}

下列书中段落的链接均指向所列版本的英文原文。

1. Auric 和 Lexa，*Omega Unification*，附录 H，[具有反射正性与一致五步 Wilson 谱隙的规范–Higgs 测度](https://github.com/the-omega-institute/trureturing-books/blob/f2d3f55208a4efa126fdc743c3dde50e4829e824/books/omega-unification/en/appendix-h-native-higgs-positive-weight.md)，定理 1、第 2.1–2.6 节及第 3 节。
2. *Omega Unification*，[H.4.2，五步 Weyl 映射与源](https://github.com/the-omega-institute/trureturing-books/blob/f2d3f55208a4efa126fdc743c3dde50e4829e824/books/omega-unification/en/appendix-h-h16-common-sources.md#L172-L265)。
3. *Omega Unification*，第 7 章，[自由场质量窗口](https://github.com/the-omega-institute/trureturing-books/blob/f2d3f55208a4efa126fdc743c3dde50e4829e824/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md#L45-L66)、[味道匹配](https://github.com/the-omega-institute/trureturing-books/blob/f2d3f55208a4efa126fdc743c3dde50e4829e824/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md#L758-L771)及[物种表](https://github.com/the-omega-institute/trureturing-books/blob/f2d3f55208a4efa126fdc743c3dde50e4829e824/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md#L854-L864)。
4. *Omega Unification*，[第 10.2–10.2.1 节，平坦背景块与守恒源极点](https://github.com/the-omega-institute/trureturing-books/blob/f2d3f55208a4efa126fdc743c3dde50e4829e824/books/omega-unification/en/ch10-regge-gravity-and-spin2.md#L228-L257)、[本原分层](https://github.com/the-omega-institute/trureturing-books/blob/f2d3f55208a4efa126fdc743c3dde50e4829e824/books/omega-unification/en/ch10-regge-gravity-and-spin2.md#L318-L324)及[坐标链生成向量](https://github.com/the-omega-institute/trureturing-books/blob/f2d3f55208a4efa126fdc743c3dde50e4829e824/books/omega-unification/en/appendix-a-regge-stability.md#L58-L77)。
5. *Omega Unification*，附录 H，[第 6 节，受限 Weyl 反射障碍的适用范围](https://github.com/the-omega-institute/trureturing-books/blob/229555be54f238f5135ffa44a705d971a42aa961/books/omega-unification/en/appendix-h-native-restricted-weyl-reflection.md#L379-L405)。
6. Auric，*The Geometric Intuition of Quantum Computing*，[第 33.9.1–2 节，主联络与完整一代的迹假设](https://github.com/the-omega-institute/trureturing-books/blob/f2d3f55208a4efa126fdc743c3dde50e4829e824/books/quantum-geometry/en/ch39-s11-af-gut-arc-field-grand-unification.md#L24-L96)。
7. F. W. Hehl 和 Y. N. Obukhov，[Spacetime metric from local and linear electrodynamics: a new axiomatic scheme](https://arxiv.org/abs/gr-qc/0508024)，第 9–12 节。[DOI](https://doi.org/10.1007/3-540-34523-x_7)。
8. M. Creutz，[Four-dimensional graphene and chiral fermions](https://arxiv.org/abs/0712.1201)，正零点处的展开以及正交坐标轴的讨论。[DOI](https://doi.org/10.1088/1126-6708/2008/04/017)。
9. P. F. Bedaque、M. I. Buchoff、B. C. Tiburzi 和 A. Walker-Loud，[Search for Fermion Actions on Hyperdiamond Lattices](https://arxiv.org/abs/0804.1145)，第 II–IV 节。[DOI](https://doi.org/10.1103/PhysRevD.78.017502)。
10. *Omega Unification*，[第 15.1 节，四问标准与算术结论范围](https://github.com/the-omega-institute/trureturing-books/blob/f2d3f55208a4efa126fdc743c3dde50e4829e824/books/omega-unification/en/ch15-unified-verdict-and-open-roadmap.md#L1-L23)。
11. *The Geometric Intuition of Quantum Computing*，[第 38.18.1 节，单个 Hopf 读数及其圆纤维](https://github.com/the-omega-institute/trureturing-books/blob/f2d3f55208a4efa126fdc743c3dde50e4829e824/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#L1-L80)。
12. *Omega Unification*，附录 H，[Weyl 线上的 Higgs 相位](https://github.com/the-omega-institute/trureturing-books/blob/f2d3f55208a4efa126fdc743c3dde50e4829e824/books/omega-unification/en/appendix-h-native-higgs-weyl-line.md#L330-L334)及[流局域性的适用范围](https://github.com/the-omega-institute/trureturing-books/blob/f2d3f55208a4efa126fdc743c3dde50e4829e824/books/omega-unification/en/appendix-h-native-higgs-current-locality.md#L425-L427)。
