# 9.4 谱分级与辅助流探针

## 9.4.1 谱分级与站点超荷的 $1801$ 维冲突

在[第八章](ch08-flavor-hierarchy-and-ckm.md)中，三腿输运的重—重汤川块曾威胁真空配平。一个极为巧妙的方案是（[`ch39-heavy-shift-baryon-triality.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-heavy-shift-baryon-triality.py)）：在十九维内部空间上，对十六个原始重模相对三个轻模统一平移一单位重子三重余荷（轻模荷 $x$，重模荷 $x + 1$，镜像取反荷），生成元写作 $\omega^x [P + \omega(I - P)]$（其中 $P = I - D^\dagger (D D^\dagger)^{-1} D$ 为轻空间投影）。这枚单一生效的模三律一箭三雕：精确保留轻汤川与混合、完全禁绝含重费米子的普通汤川顶角、同时禁止低能 $\Delta B = 1$ 单质子衰变，而且拥有无反常连续提升 $X' = 2Y - B + 3L_\tau$！

然而代价藏在几何基里：在 #22027 与 #28325 的五种荷上，轻投影矩阵 $P$ 在十九站点基中的**每一个非对角元绝对值都严格大于 $4.3 \times 10^{-6}$**——这条三重分级活在**谱空间**，与站点对角基格格不入！若硬要同时固定这套轻重谱分级，又给十九个站点各自赋予独立的超荷生成元，在 $T$ 共轭与对易子闭合下，最小矩阵李代数瞬间膨胀为

$$
\mathfrak{su}(19)^5 \oplus \mathfrak{u}(1) \qquad (\dim = 1801)
$$

（[Ω 复算说明](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/Ω复算说明.md#固定轻重三重性与站点规范联络的最小闭包)）；甚至在公共超荷之外只允许**单个站点**独立区分，最小李闭包也已有 $17$ 维，且每个二重态都把轻方向与重方向强行混在一起，彻底破坏所拟三维质量核！

同样地，若把球壳三重作用提升为四维格点上的逐点离散规范场，在 $5^4$ 盒的混合 $U(2) \times \mathbb{Z}_3$ 磁通下立刻冒出 $I(S) = 16, J = 32$ 的测度反常（[`ch39-local-triality-mixed-flux.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-local-triality-mixed-flux.py)），在完整 $SU(5)$ 多重态中最小补全为新增复维数 $15$ 的镜像代 $\mathbf{5} \oplus \overline{\mathbf{10}}$；反倒是当电弱希格斯携带壳荷 $1$ 将残余群约化为 $U(3) \times \mathbb{Z}_3$ 时，每代七个带荷分量与其共轭精确配对，即使在粗糙离散边上也能保住有隙测度并封杀 $\Delta B = 1$ 局域项（[`ch39-higgs-baryon-triality-measure.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-higgs-baryon-triality-measure.py)）。

## 9.4.2 联合见证 #2,306,888,100,085 上的双支分叉 {#sec-ou-ch09-joint-witness-fork}

全卷最具戏剧张力的实证分叉，发生在[第十三章](ch13-winding-ladder-and-joint-vacuum.md)的核心联合见证、**第 2,306,888,100,085 枚实际正黎曼零点**上（[`ch39-fixed-vacuum-proton-currents.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-fixed-vacuum-proton-currents.py)）。这枚真实零点用自身两只钟同时穿过三代、强耦合与四层曲率三窗，其 $105$ 圈作用仅高出同高度自由真空 $4.857224 \times 10^{-8}$，且 $|V_{ub}|^2$ 与 $J$ 的相对偏差分别只有 $+1.328\,\mathrm{ppm}$ 与 $+0.811\,\mathrm{ppm}$。现在把完全相同的 $105$ 圈权装到六维轻场重子顶点上：

- 在所考察的定向三角平均族内，这枚零点给出的六维威尔逊因子模长严格满足精确下界

  $$
  \bigl|W_{\text{proton}}(\gamma_{2{,}306{,}888{,}100{,}085})\bigr| \;\ge\; 0.0314398418770995 \;\approx\; 0.03144.
  $$

- 然而，**完全同一座 $105$ 圈壳真空与完全相同的树级谱**，精确兼容两支截然相反的紫外相互作用扩张：
  - **正交辅助电流支**。在该扩张的共同标量交换核下，两支源的正交性使六维交换项精确相消。要把这种消去提升为全阶重子三元选择定则，还需第 9.4.3 节的精确对称条件。
  - **平行辅助电流支**。取两支源平行会产生非零的六维 $QQQL$ 项，其无量纲威尔逊因子至少约为 $0.03144$。

联合零点落在三个物理窗内。其 $105$ 圈作用比同高度的自由真空高 $4.857224 \times 10^{-8}$，而 $|V_{ub}|^2$ 和带符号的 $J$ 与参考值的相对偏差均小于百万分之二。在这一背景上，两支紫外扩张给出不同的六维交换系数。

两支的差别可以压缩为一个复数，即两个辅助电流方向的重叠 $c = g_L^\dagger g_D$：正交支取 $c = 0$，平行支取 $|c| = 1$，一维辅助空间只能实现后者。在共同标量核下，交换项的取向依赖恰由 $c$ 给出。

**商群背景上的测度相位（手工推导）。** 在闭自旋四流形 $X$ 上只开启标准模型规范场，取全局规范群 $G=S(U(3)\times U(2))$。其秩三、秩二基本丛 $E,W$ 满足 $\det E\otimes\det W=1$。每代左手夸克 $Q,u^c,d^c$ 分别取值于 $E\otimes W,\Lambda^2E,E^*$，重子数依次为 $1/3,-1/3,-1/3$。在直积覆盖群上，超荷圆对 $E,W$ 的整数权为 $-2,3$，于是三种夸克的 $6Y$ 依次为 $1,-4,2$。[标准模型超荷表](lean:D5/S3/Quantum/Gauge/FiniteSpectralTripleSM.hypercharge_table)

记 $I(V)$ 为丛 $V$ 的扭曲手征 Dirac 指标。四维指标公式只用到丛的秩和陈特征的四次分量，故 $I(V^*)=I(V)$。由 $(\Lambda^2E)^*=E\otimes\det W$，每代夸克与反夸克的指标差为

$$
\begin{aligned}
J&=I(E\otimes W)-I(\Lambda^2E)-I(E^*)\\
 &=I\big(E\otimes(W-\det W-1)\big)=-3\langle c_2(W),[X]\rangle .
\end{aligned}
$$

这里 $1$ 是平凡线丛。若 $y_1,y_2$ 为 $W$ 的陈根，虚丛 $W-\det W-1$ 的陈特征是 $-(e^{y_1}-1)(e^{y_2}-1)$。四次项为 $-y_1y_2$，更低次项均为零，故 $E$ 只贡献秩三。对三代标准费米子作常数变换 $e^{2\pi i B/3}$ 时，测度相位因而是 $\exp(2\pi i\,3J/9)=1$。

弱与超荷两项各自可以变号。把 $-y_1y_2$ 写成弱无迹部分 $(y_1-y_2)^2/4$ 与超荷部分 $-(y_1+y_2)^2/4$ 之和。在 $S^2\times S^2$ 上，取两球面的正向生成元 $a,b$，令 $W=L_a\oplus L_b$、$E=L_{-a-b}\oplus1\oplus1$，其中 $c_1(L_z)=z$。直积提升要求 $\det W$ 有六次根，而 $a+b$ 不能被六整除。由 $a^2=b^2=0$、$\int ab=1$，两项的积分均为 $-1/2$，相位相乘得 $(-1)(-1)=1$。此检验只开启 $G$ 背景。将三重对称提升为规范对称性还须考虑独立的离散背景场。[指标展开与算例](https://github.com/the-omega-institute/trureturing-books/issues/2206#issuecomment-7240833094)

**加入一枚带荷单态后的选择律。** `MODEL` 保留三代最小左手 Weyl 谱和逐味守恒的带电汤川，加入一枚对 $G$ 中性的左手 Weyl 单态。令 $(t,n_e,n_\mu,n_\tau)\in\mathbb F_3^4$ 按 $t(2Y-B)+\sum_i n_i L_i$ 作用，单态取任意荷 $\chi$。在闭普通自旋五流形上，考察 $G$ 与所选有限子群的独立背景。在同一规范丛、连接、度规及自旋结构上，以平凡有限丛为基准取相对约化 $\eta$ 指数，并用 $\exp(2\pi i\,\cdot)$ 得到相位。相互作用保持所选子群，且无额外相位补偿或反常流入。 [带荷单态的模型与选择律](https://github.com/the-omega-institute/trureturing-books/issues/2206#issuecomment-7364067134)

`ARGUED` 将有限和乐放在时间圈上，沿用双球面丛，弱指标要求 $\sum_i n_i=0$。记这条超平面为 $K$，记 $x=\chi|_K$。改取时间圈乘 $K3$、平凡规范丛，$\widehat A(K3)=2$ 使相对相位指数为 $2x/3$。通过的作用因此落在 $K\cap\ker x$ 内，新增单态在整个通过子群上作用平凡。

`ARGUED` 还需检验只靠常值变换看不见的相位。对平凡 $G$ 丛的五维三阶透镜空间，荷 $k=0,\pm1$ 的左手 Weyl 线的相对指数为 $-k/9$。把纤维生成元送到 $K\cap\ker x$ 的元素，三味荷若各不相同，逐表示相消。若三味荷同为非零的 $n$，相对指数为 $-n/3$。通过子群在二维零和味荷平面上的像须避开对角线的非零元素，故至多为一条非对角直线。三条非对角直线分别由 $n_i=0$ 给出，所以子群必含于某个 $P_i\cap\ker x$，其中 $P_i=K\cap\{n_i=0\}$。反向在 $P_i$ 上延拓重子与味背景到辅助圆，记重子线为 $U$。三代味荷为 $0,f,-f$ 时，六次指数密度的味项配对相消，剩 $3c_1(U)c_2(W\otimes U)$。两个辅助圆与 $G$ 的普通自旋五维配边为零，故可在共同填充上用边界微分陈类求此积分。$U^{\otimes3}$ 作为平坦线平凡，积分模一为零。此充分性允许同一背景上重子与味和乐同时非零。 [自旋配边与边界指数](https://arxiv.org/html/1910.11277v3#S3) · [循环群的透镜空间相位](https://arxiv.org/html/1808.02881#S2.SS2)

`CERT` 若 $x=0$，三个极大子群均为九阶。若 $x$ 是某一味荷 $n_i$ 的非零倍数，只有 $P_i$ 一个极大九阶子群。其余非零纯味荷仅保留重子三重直线。$x$ 含非零的 $t$ 系数时，极大子群是三条不同的三阶直线。比如给单态荷 $-n_\tau$，只剩由重子三重与 $L_e-L_\mu$ 生成的九阶群。若作用量和真空都保持该群，超荷中性的顶点须满足 $\Delta B=0\bmod3$ 和 $\Delta L_e=\Delta L_\mu\bmod3$。下文的接触项选择律适用于纯重子三重作用保留的情形。

设其余顶点均有 $\Delta B\in3\mathbb Z$。在读数展开式中，$e_{21},e_{12}$ 分别计数重子数 $+1,-1$ 的接触插入。它们与外插入的总荷给出选择律 $e_{21}-e_{12}\equiv-\Delta B\pmod3$。于是 $1/M^2$ 阶的一切三重中性读数都与取向无关，这一阶能区分两支的读数必须自带非平凡三重荷；到 $1/M^4$ 阶为止，三重中性读数至多经模长 $\rho = |c|^2$ 感知取向，更高阶上选择律不再禁止弱瞬子顶点把 $c$ 的相位带入。若以 $Q$–$L$ 接触项的静态单点格拉斯曼积分作探针，在威尔逊因子非零时可构造一个与辅助质量 $M$、威尔逊因子模长及算符归一都无关的读数比 $X(\rho)$：正交支取 $1$，平行支取 $5/4$，其间严格单调。这个探针取零跳跃且不含其余单点项，是人为定义的读数，不是模型配分函数的极限。在这个零跳跃探针上，取向因此可由一个比值读出；原配分函数给出哪一个 $\rho$，仍是下面第 1 款的开放问题。[选择律与静态读数比](https://github.com/the-omega-institute/trureturing-experiments/blob/0987c3cc83f40918fedaa72d271eab91cb526646/experiments/ch39-omega-research/replay/%E8%BE%85%E5%8A%A9%E7%94%B5%E6%B5%81%E5%8F%96%E5%90%91%E7%9A%84%E4%B8%89%E9%87%8D%E8%8D%B7%E9%80%89%E6%8B%A9%E5%BE%8B%E4%B8%8E%E5%BD%92%E4%B8%80%E6%97%A0%E5%85%B3%E7%9A%84%E9%9D%99%E6%80%81%E6%8E%A5%E8%A7%A6%E8%AF%BB%E6%95%B0.md) · [精确证书](https://github.com/the-omega-institute/trureturing-experiments/blob/0987c3cc83f40918fedaa72d271eab91cb526646/experiments/ch39-omega-research/replay/ch39-proton-current-overlap-static.py)

两个探针站点还可以检验辅助电流是否共用取向。各站取相同的非零威尔逊因子和接触尺度，跳跃为零。令 $g_D$ 独立于单位向量 $g_L$，在 $\mathbb C^d$ 的单位球面上均匀分布。重叠 $c=g_L^\dagger g_D$ 的相位均匀，$\mathbb E c=0$。当 $d\ge2$ 时，$\rho=|c|^2$ 在 $[0,1]$ 上的密度为 $(d-1)(1-\rho)^{d-2}$。归一化单点配分权为 $P(\rho)=1+24\rho+90\rho^2+80\rho^3+15\rho^4$。若各站共用一次抽样，归一化的 $n$ 站配分函数为 $Z_n=\mathbb E[P(\rho)^n]$；若各站独立抽样，则为 $Z_n=(\mathbb E P(\rho))^n$。复维数为二时，$\rho$ 均匀分布，两种模型都有 $Z_1=66$。两站比值 $Z_2/Z_1^2$ 在共用取向时为 $1984/1089$，在独立取向时为 $1$。

相位平均要求 $c$ 与 $\bar c$ 的次数相等。共用取向时按所有站合计，独立抽样时逐站计算。在两个不同站点各作一次荷相反的插入，相应的取向因子分别为 $1/d$ 和 $0$；即使在两种配分比均为一的 $d=1$ 情形，这两个因子仍不同。实际插入还需相应的格拉斯曼收缩非零。固定 $d\ge2$，按共用取向的配分权加权后，$n(1-\rho)$ 依分布收敛到形状参数为 $d-1$、速率为 $P'(1)/P(1)=12/5$ 的伽马分布，相位仍然均匀。原始弧场作用诱导怎样的取向关联，仍待推导。[取向矩与大体积极限](https://github.com/the-omega-institute/trureturing-experiments/blob/1823bf30ebf98bc00b4f69cdb93fe634dc943630/experiments/ch39-omega-research/replay/ch39-proton-averaged-orientations.md)

配分读数与独立模型一致，能否判定各站的重叠模长独立？在复二维情形，给第 $i$ 站放入 $r_i$ 个共用 $x_i=|c_i|^2$ 的格拉斯曼副本，联合读数为 $\mathbb E\prod_i P(x_i)^{r_i}$。任取单站副本上限 $m\ge1$，都有一种可交换取向分布，对任意站点数和任意 $r_i\le m$ 给出与独立模型相同的读数。取 $k=4m+1$ 及 $H_k(x)=(d/dx)^k[x^k(x-1)^k]/k!$，先为整个探针等概率抽取一个符号 $S$，再按密度 $1+S\varepsilon H_k(x)$ 逐站独立抽样，其中 $\varepsilon>0$ 充分小。各站的边缘分布均匀。分部积分给出 $\int_0^1x^jH_k(x)\,dx$ 在 $j<k$ 时为零，在 $j\ge k$ 时为 $(j!)^2/[(j-k)!(j+k+1)!]$。因此当 $r_i\le m$ 时，$P^{r_i}$ 的条件均值与 $S$ 无关。若在两个站各放入 $m+1$ 个副本，联合读数比独立值高 $\varepsilon^2(\int_0^1P^{m+1}H_k)^2>0$。在 $m=1$、$\varepsilon=1/10$ 时，差值恰为 $26569/6084$。

若各站可以扩展为无限可交换序列，两站的全阶副本读数就足以判定独立性。记 $Y_i=P(x_i)$。若每个 $r\ge1$ 都有 $\mathbb E[Y_1^rY_2^r]=(\mathbb E Y_1^r)^2$，则 $N$ 站上 $Y_i^r$ 的经验均值方差为 $\operatorname{Var}(Y_1^r)/N$。这些有界经验均值之积的期望收敛到各边缘矩之积。因子数固定时，站点指标重复的乘积所占比例趋于零。由可交换性，所有混合矩都可分解，而紧立方体上的混合矩决定联合分布。$P$ 严格单调，故各站模长独立。只有有限可交换性时有反例。对独立均匀的 $U,V$ 将 $(U,V,(U+V)\bmod 1)$ 随机置换，任意两项独立，三项却落在有限个平面的并集内。此判据检验的是模长关联。[有限副本反例与全阶判据](https://github.com/the-omega-institute/trureturing-experiments/blob/950129cbda440dc9c7e6ae765187e93daa118508/experiments/ch39-omega-research/replay/ch39-proton-replica-identification.md)

加入最近邻跳跃 $t$ 后，这一比值读法不再成立。在两点格上（跳跃在色、同位旋与旋量指标上对角，仍是人为探针），$X$ 不再只依赖 $\rho$，而是 $U = 1/(Mt)^2$、$V = |F|^2 U$ 与 $\rho$ 的有理函数，其中 $|F|$ 是威尔逊因子的模长。$t \to 0$ 时 $X$ 连续回到静态值；首阶修正为 $O(t^4)$，在不含三角形的图上等于配位数乘两点闭式，正交支只差 $O(t^8)$。沿 $U, V \to 0$ 的幂律方向，极限为 $3(1 + \rho)/4$；沿所查的混合幂律方向，极限为 $1$，与 $\rho$ 无关。在有限 $Mt$ 上，$X$ 对 $\rho$ 可以不单调；在 $M$、$|F|$ 未知时，两支的取值区间相交，没有分开两支的阈值。把 $X$ 与两个读数算符各自的二阶矩比合在一起，共有三个与归一无关的比值；它们的雅可比行列式作为有理函数不恒为零，所以在一般点附近能局部确定 $\rho$，而任两个在一般点附近都不够。无论跳跃到哪一阶，$c$ 的相位都不进入这一探针，因为它不含瞬子顶点。[跳跃项下的读数比与三比值的局部可识别性](https://github.com/the-omega-institute/trureturing-experiments/blob/46facb42ce16ec26b52bfb017f20f8a417628ddb/experiments/ch39-omega-research/replay/%E6%9C%80%E8%BF%91%E9%82%BB%E8%B7%B3%E8%B7%83%E4%B8%8B%E6%8E%A5%E8%A7%A6%E8%AF%BB%E6%95%B0%E6%AF%94%E9%9A%8FMt%E6%BC%82%E7%A7%BB%E4%B8%8E%E4%B8%89%E6%AF%94%E5%80%BC%E5%B1%80%E9%83%A8%E7%A1%AE%E5%AE%9A%E9%87%8D%E5%8F%A0%E6%A8%A1%E9%95%BF.md) · [精确证书](https://github.com/the-omega-institute/trureturing-experiments/blob/46facb42ce16ec26b52bfb017f20f8a417628ddb/experiments/ch39-omega-research/replay/ch39-proton-current-overlap-hopping.py)

相位何时可以吸收、何时成为物理参数，可以分三层说清。在接触探针里，只要其余作用在 $Q$ 的重相下不变、各格点的乘积 $Fc$ 相同，$Q \to e^{-i\arg(Fc)/3} Q$ 就是别列津雅可比为 $1$ 的场重定义，它把 $Fc$ 变成 $|Fc|$；由荷确定的算符构成、对每个算符的复数重标度不变的读数因此都只依赖 $|Fc|$。相位要成为物理参数，必须有不保持这一重相的顶点。

在三代模型里，固定味基底，并把非零弱瞬子耦合记作 $\eta_I$。接触项与瞬子项的重子数分别为一与三，所以含接触相位的不变量只能取 $k\Phi_I$ 加上味耦合的相位，其中 $\Phi_I=3\arg(Fc)-\arg\eta_I$，$k$ 是非零整数。若接触项落在第一代，须用味耦合配平的荷差为 $3(3Q_1+L_1)-\sum_{i=1}^3(3Q_i+L_i)$，其中 $Q_i,L_i$ 表示各场的重相荷。哪些 $k$ 可行取决于哪些汤川与 Weinberg 矩阵元非零。例如，取三个汤川矩阵的对角元全非零，此外只在上型矩阵的第一列增加两个非对角元。此时三个矩阵都可逆。三行共享同一右手场，列内两项的荷相减便给出任意两代左手夸克的荷差。轻子端要补出的荷是 $b=2L_1-L_2-L_3$。若 Weinberg 矩阵只有三个对角元，各项在每一代的轻子荷都是偶数，故无法补出 $b$。但若 $w_{ij}=L_i+L_j+2H$ 是该项的荷，则 $2w_{11}-w_{22}-w_{33}=2b$，恰好允许二倍谐波。若改为只有 $w_{11},w_{23}$ 两项，$w_{11}-w_{23}=b$，一次谐波就已允许。

任意稀疏纹理都可按此分类。在夸克侧，只要两行在同一个上型或同一个下型汤川矩阵中共享非零列，就连一条边。三代必须连通，因为权重 $(2,-1,-1)$ 的任何非空真子集之和都不为零。在轻子侧，先按带电轻子汤川矩阵的共享列连接各行，将每个连通分量缩成一个顶点，并把各代的权重相加。每个非零的 $w_{ij}$ 再在相应顶点间画边，允许自环。沿边移动一次，商格中的生成元就换一次符号。在每个二分分量，两侧的权重和必须相等，孤点的另一侧视为空集。若夸克连通性或任一二分条件失败，就没有允许的正谐波。其余情形中，含奇环的分量给出 $2x=0$ 的关系，只保留权重和的奇偶性。只要有一个这样的分量总权为奇数，就恰好允许所有正偶数 $k$，否则所有正整数 $k$ 都允许。这一判据给出生成重相不变量所需的最小谐波。完整模型中是否有非零的相位响应仍待计算。[稀疏味纹理的整数荷格与逐类复算](https://github.com/the-omega-institute/trureturing-experiments/blob/fa0f7753c5df1e4550bce34250156bfa58ec0687/experiments/ch39-omega-research/replay/ch39-sparse-flavor-phase.md)

允许三代粒子作任意酉弱基变换时，还须检查保持接触方向的变换。把秩一接触张量写成 $g\,q^{\otimes3}\otimes\ell$，其中 $g=Fc\ne0$，$q,\ell$ 分别是夸克和轻子味空间的单位向量。代表元变为 $e^{ia}q,e^{ib}\ell$ 时，同一个张量的系数变为 $e^{-i(3a+b)}g$。给定三个左手格拉姆矩阵 $A=Y_uY_u^\dagger$、$B=Y_dY_d^\dagger$、$E=Y_eY_e^\dagger$ 及复对称 Weinberg 矩阵 $W$，取保持 $A,B$ 的酉矩阵 $U$ 与保持 $E$、满足 $VWV^T=W$ 的酉矩阵 $V$。对保持两条接触直线的变换，写 $Uq=\alpha q$、$V\ell=\beta\ell$。瞬子对每种夸克色各给出一个味行列式，轻子再给出一个，故瞬子与三次接触项的相对特征为

$$
\chi(U,V)=\left(\frac{\det U}{\alpha^3}\right)^3\frac{\det V}{\beta^3}.
$$

对每个保持背景和这两条直线的变换都满足 $\chi^k=1$，恰是味对称允许第 $k$ 次谐波的条件。右手味基可独立转动，因此即使汤川矩阵奇异，三个格拉姆矩阵仍足以描述 Dirac 味背景。夸克侧从 $q$ 出发依次作用 $A,B$，看这些向量能否张成三维味空间。只需长度至多二的乘积，并计入 $q$ 本身。张成空间上 $U$ 都等于标量 $\alpha$。若维数不足，正交补可任意转相，使 $\chi$ 遍历整个单位圆，从而排除所有正次谐波。以下设夸克侧已张满。若 $W=0$，对 $\ell,E\ell,E^2\ell$ 作同样检验，张满时允许基本谐波，否则所有正次谐波均被排除。

若 $W$ 的三个 Takagi 奇异值互异且为正，在使 $W$ 成为正对角矩阵的基中，$V$ 只能逐坐标取正负号。当 $E_{ij}\ne0$ 时连接 $i,j$，再将 $\ell$ 的全部非零坐标彼此连接。每个连通分量可独立取一个符号，含 $\ell$ 支撑的分量取 $\beta$。翻转其他分量时，每个坐标在行列式中贡献一个负号。因此只要有一个不含支撑的奇数阶分量，就恰好允许正偶次谐波。其余情形允许基本谐波及其所有正整数倍。譬如 $W=\operatorname{diag}(1,2,3)$、$E$ 为正对角矩阵且 $\ell=e_1$ 时，单独翻转第二个坐标就排除了基本谐波。

重复或为零的 Takagi 奇异值也可用两个实线性方程组处理。令 $P=\ell\ell^\dagger$，考察与 $E,P$ 对易且满足 $XW=W\overline{X}$ 的反厄米矩阵 $X$。若其中有一个满足 $\operatorname{tr}X-3\ell^\dagger X\ell\ne0$，则 $e^{sX}$ 的相对特征遍历单位圆。否则，只要 $\ell^\perp$ 中存在一条被 $E$ 和 $z\mapsto W\bar z$ 同时保持的复直线，沿该线翻转符号便恰好留下偶次谐波。可求解 $YE=EY$、$YW=W\overline{Y}$、$Y\ell=0$ 的厄米矩阵 $Y$ 来检验这条直线是否存在。只要有一个解在二维 $\ell^\perp$ 上非标量，它的一个单重非零特征值就给出所求直线，反向取该直线的正交投影即可。这两个检验穷尽可能性，因为每个稳定子元素都可写成连续转动与其 $-1$ 特征空间上反射的乘积。若两次检验都未给出障碍，则基本谐波允许。例如在 $W=I$、$E=I$ 时，$\ell=e_1$ 允许偶次谐波，而 $\ell=(e_1+i e_2)/\sqrt2$ 在同一实平面转动下获得连续相位，排除所有正次谐波。这里得到的是味对称的选择规则，实际瞬子振幅仍需由动力学计算。[弱基稳定子、精确算例与证明](https://github.com/the-omega-institute/trureturing-experiments/blob/9778d414ef3b94ddb7207197753389e683aeb20b/experiments/ch39-omega-research/replay/ch39-weak-basis-phase.md)

在单点接触项外加一个保持同一荷关系的替身顶点 $\eta W^3 + \bar\eta \bar W^3$（$W = \sum_a (QL)_a D_a$；这是人为选择，不是完整模型的瞬子）时，$\Phi = 3\arg(Fc) - \arg\eta$ 是唯一的相位不变量，并确实经 $\cos\Phi$ 进入归一无关的读数比：在 $\rho = 1$ 与一组取定的替身强度上，$X_{AB}$ 在 $\Phi = 0$ 与 $\Phi = \pi$ 处分别等于 $2747/2058$ 与 $380123/321602$（[重叠相位的三层判定](https://github.com/the-omega-institute/trureturing-experiments/blob/a6a358f5167c57f3eada67026298cf6327e288cf/experiments/ch39-omega-research/replay/%E8%BE%85%E5%8A%A9%E7%94%B5%E6%B5%81%E9%87%8D%E5%8F%A0%E7%9A%84%E7%9B%B8%E4%BD%8D%E5%9C%A8%E6%8E%A5%E8%A7%A6%E6%8E%A2%E9%92%88%E4%B8%AD%E5%8F%AF%E5%90%B8%E6%94%B6%E8%80%8C%E5%9C%A8%E9%87%8D%E5%AD%90%E6%95%B0%E6%94%B9%E5%8F%983%E7%9A%84%E5%8D%95%E7%82%B9%E6%9B%BF%E8%BA%AB%E9%A1%B6%E7%82%B9%E4%B8%8B%E8%BF%9B%E5%85%A5%E5%BD%92%E4%B8%80%E6%97%A0%E5%85%B3%E8%AF%BB%E6%95%B0.md) · [精确证书](https://github.com/the-omega-institute/trureturing-experiments/blob/a6a358f5167c57f3eada67026298cf6327e288cf/experiments/ch39-omega-research/replay/ch39-proton-current-phase-spurion.py)）。

即使电流重叠的均值为零，对相位积分后仍可能有带荷响应。在含 $\eta W^3+\bar\eta\bar W^3$ 顶点的单点模型中，令 $K_{11}=K_{22}=1$，$K_{21}=\overline{K_{12}}=r e^{i\theta}$，固定 $0<r\le1$。给定相位分布，记 $m_j=\mathbb E e^{ij\theta}$。中性配分函数对相位分布的依赖只通过 $m_3$ 及其共轭。为读出 $W$，先固定 $K_{12}$ 对 $K_{21}$ 求导，再代入物理取值。采用 $P$ 的单点归一化，积分后的分子为
$$
D=r[P'(r^2)+8640|\eta|^2]m_{-1}+1440\bar\eta\,r^2(1+r^2)m_2+360\eta r^4m_{-4}.
$$
带荷期望等于 $D/\mathbb E Z$。均匀分布在四次和六次单位根上的两种相位，在任意 $\eta$ 下给出相同的中性配分函数。取 $r=1,\eta=1/24$，两者均给出 $\mathbb E Z=230$，带荷期望则分别为 $3/46$ 和 $0$。固定 $h>0$，在 $\eta=h\exp(2\pi i j/3)$、$j=0,1,2$ 三处取值，由离散傅里叶变换可分开三个矩。三个读数都为零，恰好等价于该插入对所有 $\eta$ 都为零。两处源取值仍给这三个矩留下非零核向量，在均匀密度上加足够小的傅里叶扰动即可实现。相位分布在旋转三分之一圈下不变足以使响应为零；均匀的五次单位根分布同样通过检验，且 $m_5=1$。求物理的维六系数仍需原始作用的相位分布与顶点。[带荷源导数与单位根算例](https://github.com/the-omega-institute/trureturing-experiments/blob/a0f8fd7c40cbdfe61622278dca0c807052e64132/experiments/ch39-omega-research/replay/ch39-proton-averaged-spurion.md)

模长也随相位抽样时，可让零跳跃的接触探针各站共用一次 $(r,J)$ 抽样，其中 $0\le r\le1$、$|J|=1$。给定抽样后，各站积分分解。各站独立设定 $K_{21}=\lambda rJ$、$K_{12}=\lambda r\bar J$，两个对角元固定为一，抽样律在各设置下保持相同。令 $x=r^2$、$b=x^2$。无源中性站的权重为 $P(\lambda^2x)$，其中 $P(q)=1+24q+90q^2+80q^3+15q^4$。五个不同的 $\lambda^2$ 使范德蒙德矩阵可逆，且五项系数均非零，因此可用线性组合提取 $1,x,\ldots,x^4$。在带荷站取 $\lambda=1$，记源 $\eta=\omega^j/24$ 下与 $P$ 同归一化的插入分子为 $D_j$，其中 $\omega=e^{2\pi i/3}$。乘 $\omega^{-j}$ 后取三点平均，源相位无关项和共轭源项都消去，留下

$$
\frac13\sum_{j=0}^2\omega^{-j}D_j=15x^2\bar J^4.
$$

线性组合施于联合读数，条件因子先相乘再取期望。两个中性站即可读出 $d_n=\mathbb E[b^n]$。将上式取共轭、除以 $15$，再配上中性因子 $x^{2n-2}$，便可读出 $c_n=\mathbb E[b^nJ^4]$，其中 $1\le n\le4$。例如，读 $c_4$ 时两个中性站各提供一个 $x^3$。物理应用仍须从原弧场作用导出共享抽样与校准，并将交换振幅和独立接触项共同匹配到 $c_6$。[三站读数的推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/3346#issuecomment-7251476907)

在精确锁定 $\operatorname{Re}\mathbb E[J^3b^2]=d_2$ 时，非零谱的相位只能落在三个三次单位根上。四对读数于是约束每根的质量。例如，取 $(d_1,d_2,d_3,d_4)=(1/4,1/8,5/64,7/128)$ 及 $c_n=3d_n/8$。此时 $J=1$ 的质量至少为 $7/18$，已超过三根等重所允许的 $1/3$。即使调节零谱相位使第四谐波消失，转过三分之一圈仍会产生至少 $1/3$ 的总变差距离。[原子构造、取等情形及第八和第十二谐波的可行圆盘](appendix-a-core-replay-certificates.md#sec-ou-appa-baryon-moment-certificate)

另作一种共用抽样标定（MODEL）。令 $b=r^4$ 的边缘为四元数哈尔保真度律 $\beta$，取 $J=e^{is\Gamma}$。用[临界线定理](https://github.com/the-omega-institute/trureturing/blob/d70dc5b9fd7d224ebfee30caccf650aeb847790e/D5/S3/Zeros/GRH.lean)给出的全谱，按重数和权重 $h_T(t)=w((t-T)/H)+w((t+T)/H)$ 抽取带符号零点纵标，其中 $w$ 非零、非负、偶且为 Schwartz 函数，傅里叶变换 $\widehat w(u)=\int w(y)e^{-iuy}dy$ 有紧支撑。取 $H=\sqrt T$、$L=\log(T/(2\pi))$、$\ell=\log2$，假定矩形滞后可校到 $4s=\ell$。由 $\widehat h_T(u)=2H\cos(Tu)\widehat w(Hu)$，Guinand–Weil 显式公式给出

$$
D_T=\sum_\gamma h_T(\gamma)=\frac{H\widehat w(0)}{\pi}[L+O_w(T^{-1})],\qquad
\frac{\sum_\gamma h_T(\gamma)\cos(k\ell\gamma)}{D_T}=-\frac{\ell}{2^{k/2}L}+O_w(T^{-1}L^{-2}),\quad k=1,2.
$$

分母的 Gamma 项由偶窗消去一阶变化，分子的两个移频频带恰好采集素数幂 $2^k$，振荡 Gamma 项由反复分部积分控制。极点项比任意负幂衰减得更快。因此 $X=\operatorname{Re}J^4$ 的均值为 $m=-\ell/(\sqrt2L)+O_w(T^{-1}L^{-2})$，方差为 $v=\mathbb E X^2-m^2=1/2+O_w(L^{-1})$。由临界线定理，这一正权抽样可用带符号纵标表示完整零点谱。[矩形素数扫描](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

在此模型中可以计算偏离独立抽样的最小幅度（ARGUED）。由《OMEGA 数学》[§11.2 的阶乘矩](https://github.com/the-omega-institute/trureturing-books/blob/02a156f42a55c38678fba42b0afa910f89271575/books/omega-math/zh/ch11-pi-free-haar-integration.md#L71)，$\mathbb E_\beta b^k=(2k)!/(4^kk!(k+1)!)$。令 $E_j(b)=U_{2j}(\sqrt b)$，其中 $U_j$ 是第二类切比雪夫多项式。写 $b=\cos^2\theta$，哈尔角密度在 $[0,\pi]$ 上为 $(2/\pi)\sin^2\theta$。代入 $E_j(b)=\sin((2j+1)\theta)/\sin\theta$，由正弦正交得到 $\mathbb E_\beta E_iE_j=\delta_{ij}$。由于 $E_j(0)=(-1)^j$，多项式 $K_N=\sum_{j=0}^N(-1)^jE_j$ 对次数不超过 $N$ 的多项式 $p$ 满足 $\mathbb E_\beta[K_Np]=p(0)$。将三角式求和得 $K_N(b)=U_N(1-2b)$，故 $S_N=K_N-1$ 的均值为零、平方范数为 $N$，且 $\|S_N\|_\infty\le N+2$。

以 $P_0$ 为两边缘的乘积律，考虑保持两边缘且共轭对称的联合律 $fP_0$。若 $c_1,\ldots,c_N$ 均为零，则 $\langle f-1,(X-m)S_N\rangle_{P_0}=Nm$。柯西–施瓦茨不等式给出

$$
\|f-1\|_{2,P_0}\ge |m|\sqrt{N/v},\qquad f_*=1+\frac{m}{v}(X-m)S_N.
$$

两个中心化因子保证 $f_*$ 保持两边缘，再生式保证前 $N$ 矩消失。若 $|m|(1+|m|)(N+2)\le v$，该密度非负，因而固定 $N$ 时在充分大的 $T$ 上唯一达到下界。此时 $c_n(f_*)=m\mathbb E_\beta[b^nK_N]$。利用 $E_{N+1}$ 的首项系数 $4^{N+1}$，从 $b^{N+1}$ 减去 $4^{-(N+1)}E_{N+1}$ 将次数降至 $N$，遂得 $c_{N+1}(f_*)=(-1)^Nm/4^{N+1}$。四矩取等时，同一三站用带荷因子 $x^2J^4$ 乘两个中性站各自提取的 $x^4$，以未除配分函数的插入分子计算，便可读出 $c_5=m/1024$。第五矩据此检验最小偏差制备，固定的模长边缘则保留全部无源中性读数。有限半径壳作用仍须给出这一校准联合律及其到 $c_6$ 的低动量匹配。

将此检验用于物理模型，仍须从原配分函数导出同一电流的中性和带荷读数，并将归一化交换振幅与独立接触项共同匹配到维六威尔逊系数 $c_6$。

要检验共用相位分布的完整三重旋转对称性，可将带荷站点的 $\eta$ 固定为零，给另外 $n$ 个中性站点施加同一个已标定的源 $h e^{i\phi}$，其中 $h>0$。各站的格拉斯曼变量独立，取向共享。带荷站点向分子贡献 $rP'(r^2)e^{-i\theta}$。每个中性站的配分权为 $a+2b\cos(3\theta-\phi)$，其中 $b=120hr^3(4+3r^2)>0$。计入中性配分归一化后，$n=0,\ldots,N$ 的读数可张成关于该余弦的不超过 $N$ 次的全部多项式。切比雪夫多项式 $2T_k$ 给出 $e^{-ik\phi}m_{3k-1}+e^{ik\phi}m_{-3k-1}$。因此两个源角相差 $\Delta$ 时，在第 $k$ 阶得到两个线性方程，行列式的绝对值为 $2|\sin(k\Delta)|$。

当 $\Delta/\pi$ 为无理数时，两个源角下任意站点数的带荷读数均为零，恰好刻画相位分布在三分之一圈旋转下的不变性。此时每一对矩均为零，零副本读数给出 $m_{-1}=0$，再取复共轭便覆盖所有不能被三整除的指标。这些傅里叶矩刻画圆周测度的旋转对称性。若 $\Delta/\pi$ 为有理数，某一对方程的矩阵奇异。在均匀密度上仅扰动该对谐波及其共轭，即可得到破坏对称性、却通过所有站点数检验的正密度。固定阶数上限 $N$，各阶二角方程的最小奇异值所能达到的最佳统一下界为 $2\sin(\pi/[2(N+1)])$，取 $\Delta=\pi/(N+1)$ 即可达到。它衡量提取切比雪夫读数后这一步反演的稳定性。若各站独立抽取取向，带荷分子分解为乘积，只能检验 $m_{-1}$。[二角判据、共振反例与有限阶最佳间距](https://github.com/the-omega-institute/trureturing-experiments/blob/5ac830016f59a6faa52ab12ac82b39b5517e9e38/experiments/ch39-omega-research/replay/ch39-proton-two-angle-test.md)

在 $N$ 个站点上，电流相位可以服从任意联合分布。设第 $i$ 站的各个副本共用相位 $\theta_i$ 和已知的正模长 $r_i$。允许各站独立选取上述中性源，并在至多 $s$ 个不同站点各加入一个零源的 $W$ 或 $\bar W$ 插入。这样能确定的联合谐波 $m_\nu=\mathbb E e^{i\sum_i\nu_i\theta_i}$ 恰好对应于至多有 $s$ 个分量不能被三整除的 $\nu$。写 $\nu_i=3k_i+c_i$，其中 $c_i\in\{-1,0,1\}$。两个中性源角的读数经线性组合给出 $e^{3ik_i\theta_i}$，每个非零的 $c_i$ 需要一个带荷插入。反过来，可用乘积的傅里叶支撑只含这些剩余类。

联合分布在所有站点同时旋转三分之一圈下不变，当且仅当每个满足 $\sum_i\nu_i\not\equiv0\bmod3$ 的 $m_\nu$ 均为零。检验此条件可能需要同时在每一站作带荷插入。令每个 $\nu_i=1$，若 $3\mid N$ 则把末项改为 $-1$。相对于独立均匀相位，正密度 $1+2\epsilon\cos(\nu\cdot\theta)$ 在 $0<\epsilon<1/2$ 时保留每个真子集的边缘分布，也保留带荷站点少于 $N$ 个的所有读数。其联合矩 $m_\nu=\epsilon$ 却破坏三重对称性。在模长均为一的两个站上取 $\epsilon=1/4$。零辅助源下各站的一个 $W$ 插入给出归一化响应 $(P'(1)/P(1))^2/4=36/25$，而独立均匀相位给出零。原始弧场电流具有怎样的联合关联仍待确定。[联合对称性与带荷站点数](https://github.com/the-omega-institute/trureturing-experiments/blob/7fc6b3279a286e25abc6d211cfe76799bce892c2/experiments/ch39-omega-research/replay/ch39-proton-joint-phase-triality.md)

若可见相位的有效相互作用只涉及有限个站点，检验所需的带荷站点数也随之减少。设可见相位相对于乘积 Haar 测度有正密度 $p$，满足 $\log p=c+\sum_A f_A(\theta_A)$，其中 $f_A$ 是定义在已知站点集 $A$ 上的有界实势。记所有角度同时旋转三分之一圈后的密度为 $q$。则 $p=q$ 当且仅当每个相互作用集上的边缘分布 $p_A,q_A$ 都相同。由于 $\log p-\log q$ 是各站点集上函数的和，边缘分布相同便有 $\int(p-q)(\log p-\log q)=0$。被积函数非负，且只在 $p=q$ 处为零。这个判据也适用于含环的图。若每项相互作用至多涉及 $k$ 个站点，同时检验 $k$ 个带荷站点就足够。在一个允许的 $k$ 站集合上取上述余弦算例即可达到此上限。

同一恒等式也控制近似对称性。允许 $\log p$ 含有有界余项 $R$。以 $\Delta f$ 表示势与旋转后势之差，令 $\delta=\operatorname{osc}(\Delta R)$、$L=\sum_A\operatorname{osc}(\Delta f_A)\operatorname{TV}(p_A,q_A)$。记 $t=\operatorname{TV}(p,q)$，则上述双向相对熵之和介于 $4t^2$ 和 $L+\delta t$ 之间，故 $t\le(\delta+\sqrt{\delta^2+16L})/8$。应用此界需要约束可见相位的分布。例如，让一个隐变量在满足 $\prod_iH_i=1$ 的符号向量上均匀取值。给定 $H$ 后，各相位独立，密度为 $1+sH_i\cos\theta_i$，其中 $0<s<1$。每个微观因子只涉及一个隐变量和一个可见变量。当 $N\ge2$ 时，对 $H$ 积分得到 $1+s^N\prod_i\cos\theta_i$。每个真子集上的边缘分布都均匀，所有相位同时转动三分之一圈却会改变联合密度。[局部作用、误差界与隐变量算例](https://github.com/the-omega-institute/trureturing-experiments/blob/0884e13ed54c7018e4eaae1fabcea416cd9db06c/experiments/ch39-omega-research/replay/ch39-proton-local-phase-laws.md)

共同转过三分之一圈时，可在 $0\le t<1$ 上加强前述 Pinsker 界。记 $t=\operatorname{TV}(p,q)$，令 $F(t)$ 为 $\sum_{x\in\{a,b,c\}}(3x-1)\log x$ 在 $0<a\le b\le c$、$a+b+c=1$ 和 $c-a=t$ 下的最小值。对每条三点轨道上的密度排序并归一化，即得到这个条件熵。由凸性和平均得到 $F(t)\le L+\delta t$，且在 $0<t<1$ 时 $F(t)>9t^2/2$、$F(t)/t^2\to9/2$，从而将显式界加强为 $t\le(\delta+\sqrt{\delta^2+18L})/9$。将圆周三个等长扇区的密度取为 $3a,3b,3c$ 即达到熵下界。沿允许边或三角形上的带荷谐波拉回这三个扇区后，其所有真子集的边缘仍为 Haar 分布。 [#3595](https://github.com/the-omega-institute/trureturing-books/issues/3595#issuecomment-7255037304)

隐状态的个数也能限制联合测量需要覆盖的站数。设隐变量至多有 $r$ 个取值，给定其值后，$N$ 站的相位独立，各站的条件分布可以不同。只要每个不超过 $\min(N,2r-1)$ 站的完整边缘分布都在共同转过三分之一圈后保持不变，联合分布就具有该对称性。考虑旋转前后两种分布之差，它是至多 $2r$ 个乘积分布的带号和。对一个矩形事件，每个乘积分量给出的概率都是各站事件概率之积。若矩形至少涉及与分量数一样多的站，给每个分量分配一个不同的站，从该站的概率变量中减去所配分量的概率。这些差的乘积在每个分量上都为零。展开后，原矩形的概率可用真子集上的概率表示，逐次降阶便得到上述界。

恰有两种隐状态时，对 $N\ge2$，最坏只需两站，且一站不够。设两种状态的权重为 $w,1-w$，第 $i$ 站两种条件分布之差为 $d_i$。两站联合分布减去其边缘分布的乘积，恰为 $w(1-w)d_i\otimes d_j$。若它非零且旋转不变，分别旋转这两个实带号测度时，每个只能乘上一个实常数。转三次回到原状，故常数为一。若至多一站随隐状态而变，联合分布本身就是各边缘的乘积。锐性可在三点相位圆上直接测出：给定均匀隐符号 $H=\pm1$，各站独立，概率相对均匀分布的密度为 $1+\tfrac12H\cos\theta$。单站完全均匀，而同取零角的双站概率为 $5/36$，同取 $2\pi/3$ 为 $17/144$，相差 $1/48$。原生弧场的相位是否具有有限隐状态的条件乘积分解仍待确定。[有限隐状态的推导与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/b3ab7d62db2ec7366ee3182310ca4c58b986915b/experiments/ch39-omega-research/replay/ch39-proton-finite-hidden-support.md)

当 $N\ge3$ 且隐状态至多有三种时，三站是锐界。看一个所有单站和两站都通过的例子。三个隐状态的权重取 $1/4,3/8,3/8$，取向参数 $z$ 依次为 $1,(-1+2i)/3,(-1-2i)/3$。各站给定 $z$ 后独立，条件相位密度为 $1+(z e^{-i\theta}+\bar z e^{i\theta})/4$，处处至少为 $1/2$。对隐状态取平均得 $\mathbb E z=\mathbb E z^2=0$，所以单站和两站的带荷矩全为零。但 $\mathbb E[z|z|^2]=1/9$，三站频率 $(1,1,-1)$ 的矩为 $1/576$，共同转过三分之一圈便改变它。

为何三站足够？把每个傅里叶读数在各隐状态的条件期望写成向量。单站检验使带荷向量的加权均值为零，因此在三种隐状态上只剩一个二维复空间。不同站的两个荷一向量在双线性配对 $\mathbb E[xy]$ 下正交。若至少三站能带荷，这些向量必同属一条满足 $\mathbb E z^2=0$ 的直线。三站检验又给出 $\mathbb E[z|z|^2]=0$，从而 $|z|$ 为常数。此时三个隐值等权排列成正三角形，每个总荷非零的联合矩都消失。若仅一站或两站能带荷，其他站的中性向量只须在三个隐值上比较，三站检验仍足够。对一般的 $r\ge2$，按总荷分组计数先把初步上界降到 $\lfloor(3r-1)/2\rfloor$ 站；另有正密度例子需要整整 $r$ 站，其中可以包含中性读数。[三站锐界、退化情形与一般站数界](https://github.com/the-omega-institute/trureturing-experiments/blob/689504952cff67dc198284dc47d58df280efa067/experiments/ch39-omega-research/replay/ch39-proton-three-hidden-states.md)

对至多四个隐状态，最坏恰需 $\min(N,4)$ 站。一般上界只把潜在反例缩到五站。在最小的五站带荷乘积中，按总荷累加的维数估计迫使至少四个因子同为荷一，必要时先将全部频率取负。这些因子的条件均值向量在三维零均值空间中两两满足 $\mathbb E[xy]=0$。至少三个向量必正比于同一个 $z$，且 $\mathbb E z^2=0$。三站和四站的检验进一步迫使 $z^2$ 正比于 $\bar z$。于是可把两个荷一因子替换成原有一站上的共轭读数，总荷模三不变，站数却减少一，排除了最小五站反例。

四站的必要性只需一个带荷位置即可演示。令隐值 $h=0,1,2,3$ 的权重为 $\binom3h/8$；给定 $h$ 后各站独立，首站密度为 $1+(-1)^h\cos\theta/2$，其余三站均为 $1+h\cos(3\theta)/6$。各密度至少为 $1/2$。少观察任何一个中性站，交错二项式和只作用于次数至多为二的多项式，结果为零。观察全四站时，频率 $(1,3,3,3)$ 的联合矩为 $-1/9216$。该例区分了需要同时观测的站数与带非零模三荷的站数。[四隐状态推导与精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/08636e5f1a6fd703af3f27d716e1e0c906de2162/experiments/ch39-omega-research/replay/ch39-proton-four-hidden-states.md)

**更紧的隐状态站数界（PROVED）。** 对异质条件乘积律，最坏情形的锐界为 $B(5)=5$、$B(6)=6$、$B(7)=7$ 与 $B(8)=8$，改进了上文的初步维数上界。取最小带荷见证中中性傅里叶读数复张成空间里的实值元，减去其最小值并用所得非负函数重加权隐状态；迭代可去掉 $m$ 个中性因子及至少 $m$ 个隐状态，并保留一个全带荷最小见证。至多六种隐状态的全带荷情形可用成对正交、三站与四站检验及共线零范向量的荷分次排除，七种与八种隐状态则由二维乘积空间与连续幂窗的 Vandermonde 分离排除。对任意 $r\ge5$，一般上界再降二至 $\lfloor(3r-1)/2\rfloor-2$。 [#3651](https://github.com/the-omega-institute/trureturing-books/issues/3651#issuecomment-7256604687)

**任意隐状态数的异质见证（PROVED）。** 取 $r=n+1$ 个状态，权重为 $2^{-n}\binom nh$。带荷站点相对于 Haar 测度的条件密度为 $1+(-1)^h\cos\theta/2$，其余 $n$ 个中性站点各取 $1+h\cos(3\theta)/(2n)$。含 $k$ 个中性站点的带荷谐波所对应的隐状态求和正比于 $\sum_h(-1)^h\binom nh h^k$。当 $k<n$ 时该和为零，当 $k=n$ 时等于 $(-1)^n n!$。故 $B(r)\ge r$ 对 $r\ge2$ 成立。结合先前的上界，得到 $9\le B(9)\le11$ 与 $10\le B(10)\le12$。 [#3774](https://github.com/the-omega-institute/trureturing-books/issues/3774#issuecomment-7259476625)

**收紧后的九态与十态预算界（PROVED）。** 九态与十态的支撑论证将异质隐状态界收紧为 $9\le B(9)\le10$ 与 $10\le B(10)\le11$。通过加权倾斜消去中性读数后，短带荷检验给出旋转不变支撑上的插值，或经由二维读数空间导出荷分解。$B(9)$ 与 $B(10)$ 的精确值仍待确定。 [#3882](https://github.com/the-omega-institute/trureturing-books/issues/3882#issuecomment-7340274440)

如果给定隐状态后，各站都从同一个相位分布 $P$ 独立取样，所需站数还能直接用隐状态数 $r$ 控制。设混合律 $\Lambda$ 至多给 $r$ 个不同的 $P$ 分配正权重，且 $N\ge r$。只要一份完整的 $r$ 站边缘分布在共同三分之一转下不变，转动也保持各个条件分布及其权重组成的集合，因而任意阶的联合律都不变。这里每个 $P$ 可以是离散、连续或奇异分布。原初弧相位是否具有这种重复取样表示仍待推导。

为什么有限次读数能判定混合律？记 $T$ 为三分之一转，两个混合律之差 $D=\Lambda-T_*\Lambda$ 至多有 $2r$ 个支撑点。$r$ 站试验给出至多 $r$ 个单站读数的所有乘积，故所有次数至多为 $r$ 的多项式对 $D$ 的积分都为零。若要读出某一点的权重，可把其余点按经过该点的直线分组。每组至多有 $r$ 点时，将每组连续排入一列，末尾补空至 $2r$ 个位置，再把第 $j$ 个位置与第 $j+r$ 个配对。每对实点来自不同直线，故一个仿射函数即可在这对上取零、在所选点取一。至多 $r$ 个这样的因子相乘就读出了该点的权重。若某条直线容纳至少 $r+2$ 个支撑点，同一办法能分离线外的每个点。因此非零的 $D$ 只能支撑在一条实直线上。三分之一转若保持这条线，就逐点固定它。否则用 $D+T_*D+(T^2)_*D=0$，非零权重只可能出现在该线与两条转像线的交点，至多两处；常数与一次读数已能分离它们。

当 $3\nmid r$ 时，少一站就有正密度反例。等概率选取正 $r$ 边形的顶点 $z$，每站重复使用 Haar 密度 $1+(ze^{-i\theta}+\bar z e^{i\theta})/4\ge1/2$。少于 $r$ 站时每个带荷谐波对顶点求和都为零，而 $r$ 站全取频率 $+1$ 时读到 $4^{-r}$，共同旋转会改变它。$3\mid r$ 时这一正多边形本身具有三分之一转对称性。 [完整推导与有限混合复算](https://github.com/the-omega-institute/trureturing-experiments/blob/a9554342aa22e9caa4a13f09676c0f1d92ed056e/experiments/ch39-omega-research/replay/ch39-proton-repeated-phase-law.md)

当 $r\ge6$ 且 $3\mid r$ 时，最坏所需站数恰好下降到 $k=r-1$。例如，六个隐状态的预算下，五站就足够。取五边形的正密度例时，任意四站都看不出破缺，五站全取 $+1$ 却读到 $1/1024$。

为看清少一站的原因，设 $k$ 站均未检出破缺而隐混合律仍会改变。前面的配对插值可覆盖 $2k+1$ 个支撑点，因为只须配对所选点以外的 $2k$ 个位置。因此差测度只能恰有 $2k+2=2r$ 个支撑点，原支撑与其转像互不相交。若有 $k+2$ 点共线，用一个因子消去整条线，其余至多 $k-1$ 个因子可分离任一线外点。在每个真子集内，配对法都能分离其中的任一点，故完整点集的依赖关系是极小的。Couvreur 的点插值判据将这些点限制在同一平面圆锥曲线上。二次矩确定原支撑的仿射平面，因为在原支撑上恒为零的仿射函数，其平方在转像上的均值也为零。取平面坐标使转动成为 $z\mapsto \omega z$，其中 $\omega=e^{2\pi i/3}$。用四次矩检验圆锥方程的平方，其三种旋转分量都必须在所有原结点上为零。带荷一的分量形如 $az+b\bar z^2$，若非零至多有四个零点。六个以上不同结点迫使两个带荷分量都消失，剩下的方程给出一个圆。这个论证也容许可约圆锥曲线。

把圆半径化为一，令 $Q(z)=\prod_{h=1}^r(z-z_h)$。对 $c=1,2$，记 $Q_c$ 为次数模三余 $c$ 的项。$3\mid r$ 使这些项的次数介于 $1$ 与 $r-1$ 之间。在圆上，$Q\overline{Q_c}$ 的交叉项只读到绝对值至多 $r-1$ 的频率，因而带荷项的均值均为零。于是 $0=\int Q\overline{Q_c}\,d\Lambda=\int|Q_c|^2\,d\Lambda$。正权重使 $Q_c$ 在全部 $r$ 个结点上为零，它的次数小于 $r$，故恒为零。$Q$ 只含 $z^3$ 的幂，其根集在三分之一转下封闭，这与两个支撑互不相交矛盾。 [完整推导与整数复算](https://github.com/the-omega-institute/trureturing-experiments/blob/71152e4d3a69eb550fff109d5a4c9e4a33348ea4/experiments/ch39-omega-research/replay/ch39-proton-repeated-law-sharp.md)

若测量精度有限，设每个至多 $d=\min(N,2r-1)$ 站的完整边缘分布在共同转过三分之一圈后，总变差距离至多为 $\epsilon$。对于至多含 $r$ 个乘积分量的混合律，联合分布的变化至多为 $\epsilon\sum_{j=1}^d\binom Nj(2^j-1)$。站点数为何进入误差界？把旋转前后的差写成至多 $2r$ 个乘积的带号和。在各站把因子拆成参考分布以及与参考分布之差，每取一次差项就换到下一个参考分量。取到 $2r$ 次差项时，每个分量都有一个零因子。留下的 $j$ 个差项展开后，至多有 $2^j-1$ 个非零边缘差，各自与概率分布作张量积。

稀有发射能说明误差放大的幅度。每站以 $1/N$ 的概率发射带标记的连续角，其取向偏向共同均匀抽取的一个 $r$ 次单位根，其余时候均匀发射三次单位根。在隐标号 $h$ 下，带标记角的密度为 $1+\tfrac12\cos(\theta-2\pi h/r)$。标记数少于 $r$ 时，对隐标号取平均只留下总频率为零的标记项。若 $3\nmid r$，恰好 $r$ 个标记就给出条件期望为 $4^{-r}$ 的带荷乘积。全体站点上恰好出现这么多标记的概率趋于 $e^{-1}/r!$，而预先选定的 $d$ 个站点上出现至少这么多标记的概率至多为 $\binom dr N^{-r}$。因此，对这些 $r$，线性误差界的统一系数至少按 $N^r$ 增长。这里的边缘误差针对完整分布。[总变差界、稀有标记与精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/f405b2082c57abe4a5131e600b954281fc2bccc1/experiments/ch39-omega-research/replay/ch39-proton-hidden-stability.md)

若隐状态只有两种，仅测单站和两站就能得到随站数二次增长的稳定性界，而且指数二最优。设这些边缘分布的总变差误差至多为 $\epsilon$，全局误差的最优统一系数为 $C_N$。两站协方差分解为 $w(1-w)D_i\otimes D_j$，其中 $D_i$ 为两个隐状态在站 $i$ 的条件分布之差。把这两个实带号测度投影到三重旋转的荷分量，可以用两站误差控制一个站的带荷差与另一个站的全部差的乘积。依次对每个站单独作旋转平均，求和只需遍历有序的异站对，给出 $C_N\le 4N/3+12\sqrt3\,N(N-1)$。反向检验可用两个隐状态、两条不相交的三点轨道。每站以概率 $p$ 落到标记轨道，单个标记服从不变分布，两个确定标记的总变差缺陷为 $1/3$。全格恰有两个标记的概率为 $\binom N2 p^2(1-p)^{N-2}$，选定的一对同时有标记的概率仅为 $p^2$。令 $p$ 趋于零便有 $C_N\ge\binom N2$。[双隐态证明与九种标记结果的精确求和](https://github.com/the-omega-institute/trureturing-experiments/blob/4894d3839c567f48f0596b3e0f71126e76f0003c/experiments/ch39-omega-research/replay/ch39-proton-two-state-stability.md)

在十九顶点壳上可以直接给出三个闭路。沿 $(0,7,6,0)$、$(0,8,6,0)$、$(0,2,8,0)$ 分别相乘有向边相位，得单位复数 $H_1,H_2,H_3$。三条路对 $724$ 与 $804$ 两种弦的净绕数依次为 $(1,0),(0,1),(1,-1)$。在双钟的极限 Haar 律下，任意两路相位独立且均匀。可是 $H_1\overline H_2\overline H_3$ 在每个钟点都是同一个模长为一的常数。若把三路同时转过三分之一圈，它就乘上 $e^{-2\pi i/3}$。两站读数全通过的这一例，三站即可完全区分原分布与转后的分布。把每个简单三角统一定向为 $i\to j\to k\to i$（$i<j<k$），共有 $21168$ 组三角的各对相位均服从 Haar 律。其中 $1404$ 组保有联合三重对称，$19764$ 组在转动前后的总变差距离为一。判据是每条整数绕数关系的系数和都应被三整除。它适用于指定闭路的相位乘积。将原生电流写成这些闭路振幅之和后，还需处理相干叠加。[实际壳三角的枚举、整数关系与第三圈平移](https://github.com/the-omega-institute/trureturing-experiments/blob/c0b0fa482e5729790c3aef403f49f4fa2030a787/experiments/ch39-omega-research/replay/ch39-proton-clock-word-triality.md)

若用同一对钟实施第一问的谱筛选，单条闭路的相位也会改变分布。要求五种电荷 $1,2,3,4,6$ 各自恰有三个轻能级。把两只钟的角度各分成 $256$ 段，逐个方格估计五个谱的惯性指数，留下 $948$ 个尚可能通过的方格。投影到任一只钟，其角度与零或 $\pi$ 的圆距离至多为 $5\pi/64$。因此上面绕数为 $(1,0)$ 或 $(0,1)$ 的闭路，只测其一就足以检出联合三重对称破缺。在两条允许弧上再加第三圈转角 $2\pi/3$，与原来两弧仍至少相隔 $17\pi/96$（$31.875^\circ$）。对任意支撑在所选形状上的权重，单站分布的总变差缺陷都是一。若 $\beta$ 是该闭路的固定几何相位，则 $\operatorname{Re}(e^{-2i\beta}\mathbb E H^2)\ge\cos(5\pi/32)>0.88192$。再要求规范耦合拟合成功时，这些界仍适用于非空的所选样本。[五荷谱筛选后的投影、角间隙与带荷二次谐波](https://github.com/the-omega-institute/trureturing-experiments/blob/baacf023530b39e73f0eee42a535b8c732c26f2e/experiments/ch39-omega-research/replay/ch39-gauge-selected-triality.md)

还可以先把内部路径相干相加，再计算闭路相位。在零能标量高斯壳上保留七个反射壁顶点 $W$，积去十二个内部顶点 $I$。舒尔补 $K=M_{WW}-M_{WI}M_{II}^{-1}M_{IW}$ 给出有效耦合。沿壁顶点凸包的每个外向面，将 $-K_{ij}$ 连乘得到 $B_f$，再取单位相位 $H_f=B_f/|B_f|$。各站重新定相时，闭路上的相位因子两两抵消。用同一对钟实施五荷三代筛选，在全部 $948$ 个候选方格中，四个三角面和三个四边形面都满足 $|B_f|>1/2$ 且 $8|\operatorname{Im} B_f|<|\operatorname{Re} B_f|$。因此 $H_f$ 与正、负实轴之一的夹角小于 $\arctan(1/8)$。允许的方向与其第三圈平移至少相隔 $45.74^\circ$，任何所选钟分布都给出 $\operatorname{Re}\mathbb E[H_f^2]>63/65$。从这七个有效高斯耦合的回路读数推出原生重子数破缺接触系数，还缺少相应的电流映射。[舒尔回路、全方格区间界与直接矩阵校验](https://github.com/the-omega-institute/trureturing-experiments/blob/1ad2ee4727738daf4e1cafec1d2e97beecc0554b/experiments/ch39-omega-research/replay/ch39-gauge-selected-schur-triality.md)

这个带荷二次谐波的正实部依赖谱参数。把两只钟固定在通过耦合拟合的原点，改变同一标量高斯壳的谱参数 $u$。四边形 $(6,7,12,11)$ 的回路在 $2.97846130<u<2.97846131$ 内有一处实部为零、虚部小于 $-0.03$。三角形 $(6,14,7)$ 在 $2.98222401<u<2.98222403$ 内有一处实部为零、虚部大于 $0.03$。每段的两个端点有相反的实部符号，在全段上求解舒尔补则使虚部与零分离。内部块保持正定，所以连续性给出过零点，单位回路相位在那里满足 $H_f^2=-1$。可见同一钟点上零能的扇区界也有确定的有限谱参数反例。[两个有限能量区间与直接矩阵求解](https://github.com/the-omega-institute/trureturing-experiments/blob/6f3ece28b2fc8d698f66ff45648a5ba7f796bdcd/experiments/ch39-omega-research/replay/ch39-schur-energy-triality.md)

即使所有微观两体相互作用都很弱，也可能需要同时观察全部 $N$ 站才能发现三重对称性破缺。取 $N\ge3$ 个隐角 $\phi_i$ 构成一圈，每点再连一个可见角 $\theta_i$。圈边的权重为 $1+2a\cos(2\phi_i+\phi_{i+1})$，连接可见角的边权为 $1+2a\cos(\nu_i\theta_i-3\phi_i)$，其中 $0<a<1/6$。各 $\nu_i=1$，仅在 $3\mid N$ 时把最后一个取为 $-1$。改变一个邻点使单站条件分布变化的总变差至多为 $2a$；每点至多三个邻点，影响之和至多 $6a<1$。积分掉隐角时，只有各边傅里叶指标同为零、同为一或同为负一的三项留下。可见密度恰为 $1+2a^{2N}\cos(\sum_i\nu_i\theta_i)$。所有真子集的边缘都均匀，完整的 $N$ 站带荷矩却为 $a^{2N}$。共同转过三分之一圈前后，两种联合分布的总变差为 $2\sqrt3\,a^{2N}/\pi$。若能独立抽取完整的相位构型，要使判别这两个指定分布的两类错误概率都至多为 $1/3$，所需样本数为 $a^{-4N}$ 量级。把这一结论用于原生弧场，还需要确定其微观权重和相位观测方式。[隐环积分、弱耦合界与观测精度](https://github.com/the-omega-institute/trureturing-experiments/blob/531d71caf22e55bcade253569bb3ec7eed4b7c95/experiments/ch39-omega-research/replay/ch39-proton-hidden-cycle.md)

若两个核共用取向，可用同一个 $R\in SO(3)$ 作共轭 $(H,K)\mapsto(RHR^{\mathsf T},RKR^{\mathsf T})$。设主转角 $\theta\in[0,\pi]$ 至多取 $N$ 个值，给定转角后转轴均匀。令 $t=4\cos^2(\theta/2)$、$d_j=2j+1$、$m_j=\mathbb E\chi_j/d_j$，以及 $S=\sum_{j=1}^N d_j^2$。则 $M=\max_{1\le j\le2N}|m_j|$ 的最小值为 $1/S$。将整数自旋的权 $-j,\ldots,j$ 逐项相乘并计数，得 $\chi_i\chi_j=\sum_{k=|i-j|}^{i+j}\chi_k$。取在支撑上消失的非零实多项式 $p=\sum_{j=0}^N a_j\chi_j$，写 $p^2=\sum_k b_k\chi_k$。由 $b_0=\sum_j a_j^2>0$ 和 $\mathbb E p^2=0$ 得
$$
b_0\le M\sum_{k>0}d_k|b_k|\le M\bigl[(\sum_j d_j|a_j|)^2-b_0\bigr]\le MSb_0.
$$
取等时 $|a_j|\propto d_j$，而 $b_1$ 中的正平方项与相邻乘积迫使各系数同号，故 $p$ 正比于 $P=\sum_{j=0}^N d_j\chi_j$，且上述各 $m_j$ 均等于 $-1/S$。由《OMEGA 数学》§11.3 的特征标正交式，$P$ 对 $t$ 的 Haar 律 $\nu$ 再生端点 $4$ 处的值。因此 $P$ 对 $(4-t)d\nu$ 下的低次多项式正交，并有 $N$ 个内点单根。以这些根及 $4$ 插值时，除以 $(t-4)P$ 所得商项的积分为零，故求积精确到 $2N$ 次。积分插值基函数的平方给出正权，端点权为 $1/(1+S)$。删去端点并重新归一化即达下界，节点和矩唯一确定该角律。对可独立探测的实对称无迹等对角双核，按 $(23,31,12)$ 排列非对角元并取两组三元组的叉积 $c$。若 $c$ 有垂直于循环轴的分量，则 $N\ge2$ 时至多 $N$ 阶联合矩可检出此界。交换子和 $F(x)=x\cdot(Hx\times Kx)$ 的调和部分分别给出自旋 $1$ 和 $3$ 的见证。取两核的一个线性组合，使其非对角三元组 $u\perp c$ 同时含零与非零坐标，记对应二次型为 $f$。在循环排列的 $n_i=e_{i+1}+\mathrm i e_{i+2}$ 上，$f(n_i)=2\mathrm i u_i$，$F(n_i)=-2(c_{i+1}-\mathrm i c_{i+2})$。对 $k\ge1$，$f^k$ 与 $Ff^k$ 在这些点上都有零值与非零值，最高调和分量保留这些取值，分别给出 $k$ 阶自旋 $2k$ 和 $k+2$ 阶自旋 $2k+3$ 的见证。共轭不变的平均在自旋 $j$ 上乘以 $m_j$，故其循环差范数恰保留原来的 $|m_j|$ 倍。将此界用于质子稳定性，仍须从微观作用导出两路电流、共享转动律与独立读数，并匹配到 $c_6$。

剥离两个已知且不同的带电重极点后，在同一谱单位、归一化和相位约定下比较两路同荷响应。设每路只有一条等质量双粒子割。阈值为 $c>0$ 时，取 $\rho_c(s)=\sqrt{1-c/s}\,L_c(s)^2$（$s>c$），阈值以下为零，其中 $L_c$ 至多一次。令 $X=4\kappa$，假定响应满足三次减除色散式

$$
F_c(X)=P_c(X)+\int_c^\infty K(s,X)\rho_c(s)\,ds,
\qquad K(s,X)=\frac1{s+X}-\frac1s+\frac X{s^2}-\frac{X^2}{s^3}=-\frac{X^3}{s^3(s+X)}.
$$

记 $M_n(c)=\int\chi_nF_c\,dH$。写成 $X=2+2\cos(2\phi)$ 后，$\phi\in[0,\pi]$ 上的哈尔权重为 $dH=(2/\pi)\sin^2\phi\,d\phi$。特征标 $\chi_n=\sin((2n+1)\phi)/\sin\phi$ 由两正弦的积化和差式给出 $\chi_n\,dH=[\cos(2n\phi)-\cos(2(n+1)\phi)]\,d\phi/\pi$，故 $k<n$ 时 $X^k$ 的投影为零。减除后的被积函数在无穷远处一致为 $O(s^{-2})$，可交换积分次序。令 $0<r=r(s)<1$ 满足 $r+r^{-1}=s+2$。将 $(1+r e^{\pm 2i\phi})^{-1}$ 两个因子分别按几何级数展开，得到 $k\ge0$ 时 $\pi^{-1}\int_0^\pi\cos(2k\phi)/(s+X)\,d\phi=r(-r)^k/(1-r^2)$。取相邻余弦积分之差，得 $\int\chi_n/(s+X)\,dH=r(-r)^n/(1-r)$。[《OMEGA 数学》§11.2 的哈尔权重](https://github.com/the-omega-institute/trureturing-books/blob/3a39936de2aa668e833ca7aaae0202500b176164/books/omega-math/zh/ch11-pi-free-haar-integration.md#L71)

固定已知阈值 $c$，取高于局域多项式次数的 $N\ge3$。把顶点 $L_c(s)=a+bs$ 加倍会使 $M_N,M_{N+1},M_{N+2}$ 这三个复矩变为四倍。局域多项式对这三阶均无贡献。设 $z=(a,b)$，这一平方关系决定了弱信号的恢复精度。三个复矩满足

$$
y_j=(-1)^{N+j}M_{N+j},\qquad y=Aq(z),\qquad q(z)=(a^2,2ab,b^2)^{\mathsf T},\qquad
A_{jk}=\int_c^\infty \frac{\sqrt{1-c/s}\,r(s)^{N+1+j}s^k}{1-r(s)}\,ds
$$

其中 $j,k=0,1,2$。各项在无穷远处至多为 $O(s^{1-N})$。展开行列式并按三个积分变量的大小排序，在 $c<s_1<s_2<s_3$ 上得到两个范德蒙德因子的乘积。因 $r$ 递减，三个 $r(s_j)-r(s_i)$（$i<j$）均为负，而三个 $s_j-s_i$ 均为正，其余权重为正，故 $\det A<0$。解出 $q(z)$ 即得到多项式 $L_c^2$，开方后只余整体符号。

设两个可行顶点 $z,w$ 的矩向量相距 $\varepsilon$（欧氏范数），记 $d=\min(\|z-w\|,\|z+w\|)$，$K=\sqrt2\|A^{-1}\|_2$。令 $u=z-w$、$v=z+w$。两顶点多项式的平方差等于和与差的乘积，展开其系数可得 $2\|q(z)-q(w)\|^2=\|u\|^2\|v\|^2+|u^*v|^2+|u_1v_2+u_2v_1|^2$。故 $\|u\|\|v\|\le K\varepsilon$，从而 $d\le\sqrt{K\varepsilon}$。若 $\|z\|\ge m>0$，由 $2z=u+v$ 又有 $d\le K\varepsilon/m$。取 $z=(t,0)$、$w=(2t,0)$，$t>0$，则 $d=t$，矩差正比于 $t^2$，所以趋近零顶点时指数 $1/2$ 已最优。若阈值也随候选割而变，每个候选对应各自的矩阵。 [误差界与区间计算](https://github.com/the-omega-institute/trureturing-books/issues/3992#issuecomment-7264501149)

取 $a=1$、$b=2$、$L_a=s-9/5+i/8$、$L_b=1+2i/15$，始终用同一个实投影 $\Delta(s)=4\operatorname{Im}(\rho_a(s)-\rho_b(s))$。在 $1<s<2$ 时，$\Delta$ 的符号就是 $s-9/5$ 的符号，在 $s=2$ 处仍为正。令 $x=s-2>0$，除去高阈值割的正相空间因子后，所比较的两项均为正，故其差与平方差同号，而

$$
(x+1)(x+1/5)^2-x(16/15)^2=(x-1/15)(x-1/3)(x+9/5).
$$

三个变号点是 $s_1=9/5$、$s_2=31/15$、$s_3=7/3$。若从 $N\ge3$ 且高于两路局域多项式 $P_c$ 次数的一阶起，四个连续矩都相等，则对各阶矩差作上述实投影并去掉 $(-1)^{N+j}$，得到 $\int_1^\infty w_N(s)r(s)^j\Delta(s)\,ds=0$（$j=0,1,2,3$），其中 $w_N=r^{N+1}/(1-r)>0$。取节点 $0,r(s_1),r(s_2),r(s_3)$，对应零节点的拉格朗日基多项式为 $p(Y)=\prod_{i=1}^3(1-Y/r(s_i))$。[《OMEGA 数学》§11.3 的拉格朗日基公式](https://github.com/the-omega-institute/trureturing-books/blob/3a39936de2aa668e833ca7aaae0202500b176164/books/omega-math/zh/ch11-pi-free-haar-integration.md#L141)

由 $s=(1-r)^2/r$，$r(s)$ 严格递减。$p(r(s))$ 的三个因子在 $\Delta$ 的变号点依次由负转正，所以 $\int_1^\infty w_Np(r)\Delta\,ds>0$，与四个零积分矛盾。这就以精确读数区分了指定的谱对。

若顶点为非零复常数 $A$，即使阈值未知，两个连续的精确矩也足以反演。仍取高于局域多项式次数的 $N\ge3$。校正符号后的矩为 $y_n=(-1)^nM_n=A^2I_n(c)$，其中

$$
I_n(c)=\int_c^\infty \sqrt{1-c/s}\,\frac{r(s)^{n+1}}{1-r(s)}\,ds .
$$

因此比值 $R(c)=y_{N+1}/y_N$ 是 $r(s)$ 在 $I_N(c)$ 的归一化积分权重下的均值。把阈值从 $c$ 提高到 $d$，原权重在 $s\le d$ 处消失，在 $s>d$ 处乘以严格递增的 $\sqrt{(s-d)/(s-c)}$。归一化后，新旧密度之差恰好由负变正一次，因为两者总质量相等。将此差乘以严格递减的 $r(s)$ 再积分，相当于先从 $r(s)$ 减去它在变号点的值，故 $R(d)<R(c)$。

用 $s=(1-r)^2/r$ 换元，在阈值趋于零时，积分的控制函数为可积的 $r^{n-1}(1+r)$，极限为 $I_n(0)=1/n+1/(n+1)$。同一控制函数给出连续性，而 $0<R(c)<r(c)$ 使无穷远处的极限为零。因此两个非零矩可行，当且仅当校正后的比值为实数且落在开区间 $\bigl(0,\frac{N(2N+3)}{(N+2)(2N+1)}\bigr)$ 内。该比值唯一确定 $c$，再由 $A^2=y_N/I_N(c)$ 取两个互为相反数的平方根。若只给出 $y_N\ne0$，每个正阈值都可如此选取顶点。

有限半径壳仍须从动力学导出割形与复顶点，并独立作低动量匹配以确定局域六维系数 $c_6$ 及电流的相对取向。

固定实频率，使 $C_\gamma=xI-T_\gamma\succ0$。假设两源共用相位参考，扣除接触项后的交换矩阵为 $R_\gamma=(C_\gamma^{-1/2}V_\gamma)^*(C_\gamma^{-1/2}V_\gamma)$，且这些矩阵一致有界、与泊松宽度无关。经典黎曼猜想给出非平凡零点 $1/2+i\gamma$。在带符号的目标高度 $u$，取以高度为单位的宽度 $w>0$，沿用正核归一化 $Z_w(u)=\operatorname{Re}(\xi'/\xi)(1/2+w+iu)=\sum_\gamma w/[w^2+(\gamma-u)^2]$，按重数求和。将矩阵均值乘以 $wZ_w(u)$，每枚中心零点的权重便为一。由此得到读数 $M_w=X+\sum_{s>0}k_w(s)G_s$，其中 $k_w(s)=w^2/(w^2+s)$，$X$ 为中心响应之和，$G_s$ 为平方距离 $s=(\gamma-u)^2$ 处的响应之和。[冻结的黎曼猜想声明](https://github.com/the-omega-institute/trureturing/blob/947c989078688061417e391c92ef802ddd968d2b/D5/S3/Zeros/GRH.lean) · [泊松制备](ch03-s04-poisson-preparations-and-clock-readouts.md)

对宽度 $0<a<b$ 的两档精确读数，令 $\Delta=M_b-M_a$、$H=(b^2M_a-a^2M_b)/(b^2-a^2)$。通分得到
$$
D_s=\frac{(b^2-a^2)s}{(a^2+s)(b^2+s)}G_s,\qquad \Delta=\sum_{s>0}D_s,\qquad H-X=\frac{a^2b^2}{b^2-a^2}\sum_{s>0}\frac{D_s}{s}.
$$
将各 $D_s^{1/2}$ 竖排为两列 $p,q$，其格拉姆矩阵就是 $\Delta$。《OMEGA 数学》§12.3 的有限有理拉格朗日–格拉姆恒等式将每对行的贡献写成一个子式的平方。对复列逐对展开，$i<j$ 的贡献为 $|p_iq_j|^2+|p_jq_i|^2-2\operatorname{Re}(p_iq_j\overline{p_jq_i})=|p_iq_j-p_jq_i|^2$。两列平方可和，故可取有限截面的极限。若 $\Delta$ 的秩为一，这些二阶子式全为零，各 $D_s$ 都支撑在同一条直线上。因此 $H-X=\tau\Delta$。只要标定一项满足 $\Delta_{ii}>0$ 的中心对角 $X_{ii}$，就得到 $\tau=(H_{ii}-X_{ii})/\Delta_{ii}$，进而恢复复交叉项 $X_{12}=H_{12}-\tau\Delta_{12}$。若 $\Delta=0$，各 $D_s$ 都为零，故 $X=H$。[有限有理拉格朗日–格拉姆恒等式](https://github.com/the-omega-institute/trureturing-books/blob/f58583a2cd234721764abdc9d98399b666730117/books/omega-math/zh/ch12-algebraic-extensions-and-schur-positivity.md#L198)

用替代高度 $1,2,3$ 可手算一个有歧义的例子。取中心 $1$、宽度 $1,2$，令 $J=\begin{pmatrix}0&1\\1&0\end{pmatrix}$。两组半正定块 $(X,G_1,G_4)$ 分别取 $(I,10I/3,20I/3)$ 和 $(I+J,10(I-J)/3,10(2I+J)/3)$，均给出 $(M_1,M_2)=(4I,7I)$。两档尾权依次为 $(1/2,1/5)$ 和 $(4/5,1/2)$，新增的 $J$ 系数分别按 $1-5/3+2/3=0$ 和 $1-8/3+5/3=0$ 抵消。两组中心对角相同，秩分别为二和一。若允许自由改变尾增益，任意有限个互异宽度 $a_i$ 都可出现这类歧义。取同样数目的互异尾平方距离 $s_j$，矩阵 $K_{ij}=k_{a_i}(s_j)$ 可逆。将 $Ky=0$ 逐行除以 $a_i^2$ 后通分，所得至多 $n-1$ 次的多项式在 $n$ 个点 $a_i^2$ 消失，故恒为零。在各 $-s_j$ 处代入便得 $y_j=0$。解 $Ky=-\mathbf 1$，把各尾块由 $B_jI$ 改为 $B_jI+y_jJ$，其中 $B_j>|y_j|$，即可在所有指定宽度上抵消中心由 $I$ 到 $I+J$ 的变化。

对单重中心，若两项中心增益为正且两路电流共用正标量交换核，则 $X_{12}/\sqrt{X_{11}X_{22}}$ 是归一化电流重叠，正交支和平行支的模长分别为零和一。对重零点，在上述可辨识条件下恢复的 $X$ 是同高响应之和。分辨各枚零点仍需额外观测。用于质子交换时，仍须由同一壳作用给出相位标定的复响应和中心增益，验证调宽只改变采样权重，并独立匹配局域系数 $c_6$。

固定联合见证，以 $x=p_E^2/p_*^2\in[0,1]$ 扫描欧氏平方动量，其中 $p_*>0$ 是固定尺度。假定归一化后的有限维辅助核为 $A+xI$，$A$ 厄米正定，两路电流 $u,v$ 固定，且在同一减除约定下局域项 $C$ 为常数。记 $A$ 的 $d\ge1$ 个互异且已标定的本征值为 $\lambda_j$，谱投影为 $\Pi_j$。令 $r_j=u^\dagger\Pi_jv$、$F=C+\sum_j r_j/(x+\lambda_j)$、$D=\prod_j(x+\lambda_j)$。在动量窗口上，$D^2|F|^2$ 等于实多项式 $R=(DF)(DF)^\#$，其中 ${}^\#$ 表示逐系数取共轭。由 $(DF)(-\lambda_j)=D'(-\lambda_j)r_j$ 得 $R(-\lambda_j)=D'(-\lambda_j)^2|r_j|^2$，而 $R$ 的 $x^{2d}$ 项系数为 $|C|^2$。用单位四元数标量部平方的归一化 Haar 律给动量窗口加权。$k$ 次整数自旋特征标 $E_k$ 满足 $\mathcal H[E_iE_j]=\delta_{ij}$，将 $R$ 按此基展开即得
$$
\mathcal H\!\left[D^2|F|^2\sum_{j=1}^d\sum_{k=0}^{2d}\frac{E_k(-\lambda_j)E_k(x)}{D'(-\lambda_j)^2}\right]=\sum_{j=1}^d|r_j|^2.
$$
这个带符号的强度加权值为零，当且仅当两路电流在每个谱块都正交。任取 $2d+1$ 个互异测点即可插值确定 $R$。给定任意 $2d$ 个测点 $x_i$，取 $R_\epsilon=D^2+\epsilon\prod_i(x-x_i)$，它在各测点都等于 $D^2$。窗口内 $D^2$ 有正下界，窗口外乘积为正，所以充分小的 $\epsilon>0$ 使 $R_\epsilon$ 在全实轴为正。每对共轭根取一个，并取首项系数的正平方根作首项系数，便得 $R_\epsilon=PP^\#$，其中 $P$ 为 $d$ 次多项式。于是 $P/D$ 与 $1$ 在各测点的强度相同，而 $R_\epsilon(-\lambda_j)>0$ 显示 $P/D$ 在每块都有交换。每块有两个方向时，可在保持两路正对角留数的同时实现这些任意小的重叠。实际应用仍须从壳作用导出这一有限响应及其强度，并把零动量总响应 $F(0)$ 匹配到维六系数 $c_6$。 [《OMEGA 数学》§11.3 整数自旋特征标的 Haar 正交式](https://github.com/the-omega-institute/trureturing-books/blob/21675aa983ffd9237e5a14fe68836927104836e9/books/omega-math/zh/ch11-pi-free-haar-integration.md#L141)

三比值雅可比行列式的 $t^{16}$ 系数只依赖读数点的配位数。回到无瞬子顶点的接触探针。在有限简单图上取各点同参、各边同一标量跳跃 $t$，并沿用上文的 $U,V$，记 $u=t^2U=1/M^2$、$v=t^2V=|F|^2u$。在配位数 $z\ge 1$ 的格点，设 $u,v>0$、$\rho\in[0,1]$，固定 $t$ 对 $(\rho,u,v)$ 求导所得的雅可比行列式在静态极限附近为 $z^2 J^{(2)}_{16}\,t^{16} + O(t^{18})$，$t^8$ 到 $t^{14}$ 的系数恒为零：到 $t^8$ 阶为止，三角形、四边形和邻点的度只沿静态曲线的切向平移读数，只有单键的二阶修正贡献横向分量。两点格系数 $J^{(2)}_{16}$ 有精确闭式，正比于 $\rho^2$ 乘一个不可约多项式；对每个 $\rho \in (0, 1]$，除至多六个 $|F|^2$ 的取值外，首个非零阶恰为 $t^{16}$。改用 $(\rho,U,V)$ 坐标时，链式法则使行列式多出因子 $t^4$，故在同样的非例外参数处，固定 $M$、$|F|$ 与 $\rho$ 取静态极限时，行列式按 $(Mt)^{20}$ 衰减。在 $|F|=1$ 上，正 $\rho$ 中唯一的例外落在 $\rho \in (0.929583,\, 0.929584)$ 内。把同一个跳跃放在十九点壳图 $G_{19}$ 的全部 $135$ 条边上时，四类格点的度为 $10, 14, 16, 18$，系数依次是两点格的 $100, 196, 256, 324$ 倍，所以三个比值在 $G_{19}$ 的每个格点上都在一般点附近局部确定 $\rho$。例外取值与正交支在下文两点格与十九点壳之外的一般图上的首个非零阶仍待判定（[三角形图与三点链上的三比值](https://github.com/the-omega-institute/trureturing-experiments/blob/a6a358f5167c57f3eada67026298cf6327e288cf/experiments/ch39-omega-research/replay/%E4%B8%89%E6%AF%94%E5%80%BC%E5%9C%A8%E4%B8%89%E8%A7%92%E5%BD%A2%E5%9B%BE%E4%B8%8E%E4%B8%89%E7%82%B9%E9%93%BE%E4%B8%8A%E4%BA%8E%E5%8F%82%E6%95%B0%E5%8F%96%E4%B8%89%E5%88%86%E4%B9%8B%E4%B8%80%E4%B8%8E%E4%BA%8C%E5%88%86%E4%B9%8B%E4%B8%80%E5%A4%84%E5%88%B0t16%E9%98%B6%E6%89%8D%E5%B1%80%E9%83%A8%E7%A1%AE%E5%AE%9A%E9%87%8D%E5%8F%A0%E6%A8%A1%E9%95%BF.md) · [精确证书](https://github.com/the-omega-institute/trureturing-experiments/blob/a6a358f5167c57f3eada67026298cf6327e288cf/experiments/ch39-omega-research/replay/ch39-proton-overlap-identifiability-graphs.py)；[配位数律与 $G_{19}$ 的判定](https://github.com/the-omega-institute/trureturing-experiments/blob/df7150304d6bb1c02cc294d03a2808751ccab62f/experiments/ch39-omega-research/replay/%E4%B8%89%E6%AF%94%E5%80%BC%E9%9B%85%E5%8F%AF%E6%AF%94%E8%A1%8C%E5%88%97%E5%BC%8F%E5%9C%A8%E4%BB%BB%E6%84%8F%E6%9C%89%E9%99%90%E5%9B%BE%E4%B8%8A%E7%9A%84t16%E7%B3%BB%E6%95%B0%E4%B8%BA%E9%85%8D%E4%BD%8D%E6%95%B0%E5%B9%B3%E6%96%B9%E4%B9%98%E4%B8%A4%E7%82%B9%E6%A0%BC%E7%B3%BB%E6%95%B0%E4%B8%94%E4%B8%80%E8%88%AC%E5%8F%82%E6%95%B0%E5%A4%84%E9%A6%96%E4%B8%AA%E9%9D%9E%E9%9B%B6%E9%98%B6%E4%B8%BAt16%E7%94%B1%E6%AD%A4%E5%88%A4%E5%AE%9AG19%E5%9B%9B%E7%B1%BB%E6%A0%BC%E7%82%B9.md) · [精确证书](https://github.com/the-omega-institute/trureturing-experiments/blob/df7150304d6bb1c02cc294d03a2808751ccab62f/experiments/ch39-omega-research/replay/ch39-proton-overlap-jacobian-coordination-law.py)）。

在两点格上，正交支的三个参数也都能在跳跃充分小且非零时由三个读数局部反解。记按 $t$ 重标度前的两个对角接触耦合为 $u,v>0$，令 $w=v/u=|F|^2$。把读数按 $(X_{AB},X_{AA},X_{BB})$、参数按 $(u,v,\rho)$ 排列，$\rho=0$ 处雅可比行列式的首个非零项是
$$
-\frac{(w^2-14)^2+60}{30198988800\,u^{14}w^9}\,t^{24}.
$$
对每个 $w>0$，该系数都严格为负。在 $u=v=1$ 且 $\rho$ 取 $(0.929583,0.929584)$ 内的正例外根时，首个非零项出现在 $t^{20}$ 阶。求这些阶数时，先对含 225 项的配分多项式取单点插入导数，再令两端耦合相同，所得比值都是 $T=t^4$ 的有理函数。在等耦合处，定义例外根的多项式与静态分母、清分母后雅可比分子的 $T^5$ 系数分别互素，故这里也可局部反解。 [单键上的推导](https://github.com/the-omega-institute/trureturing-experiments/blob/f01d5991eab30bad79298a4168bf7df6a02295a7/experiments/ch39-omega-research/replay/ch39-proton-two-site-exceptional-orders.md) · [精确多项式计算](https://github.com/the-omega-institute/trureturing-experiments/blob/f01d5991eab30bad79298a4168bf7df6a02295a7/experiments/ch39-omega-research/replay/ch39-proton-two-site-exceptional-orders.py)

在十九点壳上，按参数次序 $(u,v,\rho)$ 求导，正交支的雅可比首项为 $t^{20}$，系数为 $75(n+d)^2/(301989888\,u^{12}w^6)$。这里 $n$ 为读数点所参与的三角形数，$d$ 为其邻域内长度为二的路径数。按度数递增，四类点的 $(n,d)$ 依次为 $(45,360),(83,916),(100,1192),(117,1488)$。在 $u=v=1$ 且重叠模方为正例外根 $\rho_*$ 时，首项为 $t^{18}$，四类点的系数均为负。十阶收缩包含一条边承担六次跳跃的三角形，以及由读数点和成路径的三个邻点组成的四点图形。 [#3595](https://github.com/the-omega-institute/trureturing-books/issues/3595#issuecomment-7255037304)

局部反解在不同分支上可以给出不同答案。当两个接触耦合都未知时，取两点格探针的 $t=1$，参数 $(U,V,\rho)=(1/4,1/8,1/2)$ 与另一点给出完全相同的三个比值。另一点的三个坐标分别与 $(0.1476388875849972,0.0560800415954564,0.7716008713962137)$ 相差小于 $10^{-11}$，两点都满足 $0<V/U=|F|^2<1$。以第一点的精确有理读数为目标，在三个方程中清去正分母，再用压缩映射证明第二点所在的小盒内有解。两解处的雅可比矩阵都可逆，所以附近有一整个读数开集，其中每组三比值都容许两个不同的重叠模长。

对任一固定有限图上度数为正的格点，配位数律还给出一个限制。在 $(u,v)=(1,1/2)$ 处，$t^{16}$ 系数在 $\rho=1/2$ 时为正，在 $\rho=3/4$ 时为负。当跳跃充分小且非零，这两个行列式在分母为正的同一连通参数开集内异号。等维开集间的连续单射在每个连通分支上具有一致定向，故三个读数无法全局唯一确定参数三元组。 [不同重叠值的两个分支](https://github.com/the-omega-institute/trureturing-experiments/blob/efc258cc375f0f58ad2b88582a1c142444245f8f/experiments/ch39-omega-research/replay/ch39-proton-ratio-global-ambiguity.md) · [有理数证书](https://github.com/the-omega-institute/trureturing-experiments/blob/efc258cc375f0f58ad2b88582a1c142444245f8f/experiments/ch39-omega-research/replay/ch39-proton-ratio-global-ambiguity.py)

十九点壳上，同样的三个比值可以对应不同的重叠模方 $\rho=|c|^2$。任选一个格点，其度数为 $z=10,14,16,18$ 之一。对每个充分小的非零实跳跃 $t$，存在一个三维读数开集，其中每组三比值都有两支正则原像，二者的 $\rho$ 不同，且均满足 $u>0$、$0<w=v/u<1$、$0<\rho<1$。同一构造适用于任意有限简单图上度数为正的每个格点，条件是各点共用一组接触参数，各边共用同一跳跃。

固定 $A=X_{AB}$ 和 $Y=(X_{BB}-X_{AA})/(zt^8)$，考察第三个读数如何随 $w$ 变化。在 $u=1$、$\rho=1/2$ 附近，前两个约束把 $u,\rho$ 局部确定为 $w$ 的函数。在此截面上，雅可比行列式首项系数在 $0.4000162<w_*<0.4000163$ 有一个简单零点。该零点在小跳跃下延续，此时 $X_{AA}$ 沿固定 $A,Y$ 的曲线有非退化极值。单键展开给出极值处 $t^{-4}\,d\rho/dw$ 的非零极限。因此极值两侧可取三个读数完全相同而 $\rho$ 不同的两点。两支在这对原像处分别局部可逆，故共同读数构成开集。若接触参数的尺度可调，任意指定的 $t\ne0$ 都允许这种歧义。从已有双解的小跳跃 $t_0\ne0$ 出发，将两支的 $u,v$ 同乘 $(t/t_0)^2$，即保持 $u/t^2,v/t^2$ 和全部三个比值。 [折叠的推导与精确根证书](https://github.com/the-omega-institute/trureturing-experiments/blob/fd415c626eb98bbc4cde18e39f97fac828351308/experiments/ch39-omega-research/replay/ch39-proton-shell-overlap-fold.md)

对充分小的非零跳跃，在第二个格点以同一强度补测一次混合比值，就能分辨折叠附近的两支。选取度数分别为 $z_1,z_2$ 的两个格点，要求 $z_1,z_2>0$ 且 $z_1\ne z_2$，整图共用 $u,v,\rho$ 和已知实跳跃 $t$。在第一点读原来的三个比值，在第二点只读 $X_{AB}$。记 $A_i=X_{AB}^{(i)}$，将这四个原始读数组合为

$$
A_1,\qquad D_t=\frac{A_2-A_1}{(z_2-z_1)t^4},\qquad
Y_t=\frac{X_{BB}^{(1)}-X_{AA}^{(1)}}{z_1t^8}.
$$

配位数律给出 $(A_1,D_t,Y_t)$ 在 $t\to0$ 时的极限 $(S,S'\ell/u^2,h/u^4)$。这里 $S=S_{AB}(\rho)$ 是静态混合比值，$\ell(w,\rho)$ 和 $h(w,\rho)$ 分别由$u=1$ 时单键的四阶混合响应和八阶对角差给出。先由 $S'>0$ 读出 $\rho$。将极限的第二项除以 $S'\sqrt{-h/u^4}$ 得到 $\ell/\sqrt{-h}$，其中尺度 $u$ 已消去。在 $0<w,\rho<1$ 上，单键矩的有理数证书给出 $h<0$ 和 $2h\,\partial_w\ell-\ell\,\partial_w h<0$。因此 $\ell/\sqrt{-h}$ 对 $w$ 的导数严格为正，即使 $\ell=0$ 也能恢复 $w$。最后由 $h/u^4$ 恢复正尺度 $u$，继而求出 $v=uw$。

预先在 $u>0$、$0<w,\rho<1$ 内任选一个紧参数盒 $K$。极限读数在 $K$ 上单射且导数处处可逆，所以两组读数的距离至少是对应参数距离的一个正倍数。邻近点对由导数及其一致连续性控制，相隔给定距离的点对由紧致性与单射性控制。有限图的解析展开在 $K$ 上连同一阶参数导数以 $O_K(t^2)$ 趋于上述极限，故对某个 $t_K>0$，每个 $0<|t|<t_K$ 都保持这个距离下界的至少一半。十九点壳上格点对有限，取各阈值的最小值即可覆盖四种度数的六种不同度数组合。对盒内任意两个候选，若四个原始比值逐项相差至多 $\varepsilon$，则参数距离至多为 $O_K(\varepsilon/|t|^8)$，其中跨点差与对角差分别将原始误差放大到 $O(\varepsilon/|t|^4)$ 与 $O(\varepsilon/|t|^8)$。$t=0$ 时只剩依赖于 $\rho$ 的静态读数，同度两点也会消去跨点差中的四阶信息。 [两格点反演的推导](https://github.com/the-omega-institute/trureturing-experiments/blob/5b6aff90cdc561c0f0c8c56842e943d0110b9f69/experiments/ch39-omega-research/replay/ch39-proton-two-degree-inverse.md) · [单键矩的符号证书](https://github.com/the-omega-institute/trureturing-experiments/blob/5b6aff90cdc561c0f0c8c56842e943d0110b9f69/experiments/ch39-omega-research/replay/ch39-proton-two-degree-signs.py)

两站四个原始读数的八阶误差放大是尖锐的。记 $n_j$ 为经过格点 $j$ 的三角形数。到六阶为止，该站的三个比值都沿同一条静态曲线移动，有效重叠为 $e_j=\rho+z_jt^4L+n_jt^6M$，其中 $L=u^{-2}\ell(w,\rho)$、$M=u^{-3}m(w,\rho)$。这里 $m$ 是一个三角形对混合比值的六阶贡献在 $u=1$ 时除以 $S'$ 所得的系数。取同时消去 $de_1,de_2$ 的单位参数方向，四个原始读数在这个方向上的导数都只有 $O(t^8)$。结合前面的逆估计，已知的跳跃 $t$ 趋于零时，恢复整个参数三元组的最坏局部误差放大恰为 $\Theta(|t|^{-8})$。

若再测第三个格点的混合比值 $A_3$，可以选一组系数消去三个 $A_j$ 中的静态项与四阶项。这个组合保留六阶项的条件是三行 $(1,z_j,n_j)$ 的行列式非零。还须由 $M$ 提供独立于 $L$ 的参数方向，即 $G=3m\,\partial_w\ell-2\ell\,\partial_wm\ne0$。两个条件同时成立时，最坏局部误差放大降至 $\Theta(|t|^{-6})$。若任一条件失效，在该参数点仍为 $\Theta(|t|^{-8})$。这是原始读数对 $(\rho,u,w)$ 的雅可比最小奇异值倒数的阶数。

十九点壳的四类 $(z_j,n_j)$ 依次是 $(10,45),(14,83),(16,100),(18,117)$。在三个不同度数中，选入度为 $10$ 的格点时，三角形计数通过行列式检验。仅用度为 $14,16,18$ 的格点时，三对计数共线。精确收缩给出 $G(1/2,1/2)=-101786027/52502068096$。在 $\rho=1/100$ 处，$w=1/100$ 与 $w=1/2$ 的 $G$ 异号，所以即使选对格点，两者之间也有只能达到八阶的参数。[三角形系数、奇异值与误差阶](https://github.com/the-omega-institute/trureturing-experiments/blob/fc88f9ba3aa8cc31e88b5fd2a603beae24eac9c5/experiments/ch39-omega-research/replay/ch39-proton-contact-noise-orders.md)

若能调节两点格的跳跃强度，并在各次测量中保持 $u,v,\rho$ 不变，就可以分开上述双解。在 $t=2$ 时，第一点的 $X_{AB}$ 落在 $(1.095,1.096)$，第二点的落在 $(1.222,1.223)$。对整个参数域 $u,v>0$、$0\leq\rho\leq1$，任取 $25$ 个不同的正跳跃强度，每档精确测量 $(X_{AB},X_{AA},X_{BB})$，就能唯一确定 $(u,v,\rho)$。若仪器只读 $X_{AA}$，任取 $28$ 个不同的正强度，足以确定重叠模方 $\rho$。若允许挑选三比值的测量档位，七个在有理数域上代数独立的 $T=t^4$ 也足够。最小档数仍待确定。

在存在性上进一步改进上文七个代数独立档位的显式充分保证，在 $u,v>0$、$0\le\rho\le1$ 上，六个预选正有理档位即足以用三比值反解参数。固定 $T_1=1$。首档三比值向量的降秩集维数至多为二，因此共享同一首档三比值向量的不同参数对所构成集合的维数至多为四。每一对至多还有有限个共同档位，关联集合向其余五个档位的投影避开一个含有理点的开集。若只测对角比值以恢复 $\rho$，则在四个有理档位 $T\in\{0.01065,1.4793,38.438,103.204\}$ 上，有重叠模方不同的两组参数给出相同的 $X_{AA}$，因此全参数域上任取档位恢复 $\rho$ 的最坏情形保证至少需要五档（而预选七档已足以恢复 $\rho$）。 [#3595](https://github.com/the-omega-institute/trureturing-books/issues/3595#issuecomment-7255037304)

为什么有限个读数就够？令 $T=t^4$。把三个读数组成 $Q=X_{AB}^2/(X_{AA}X_{BB})$，共同的配分函数因子消去，所得分子、分母关于 $T$ 的次数都至多为 $12$，分母在正参数域内严格为正。两组候选若在 $25$ 档上给出相同的 $Q$，交叉相乘得到的至多 $24$ 次多项式便恒为零。于是两者在无穷远的极限 $(1+\rho)^2$ 也相等，唯一确定 $\rho$。

固定这个值后，$X_{AB}/X_{AA}$ 和 $X_{AB}/X_{BB}$ 各自的交叉差都至多 $25$ 次，在 $T=0$ 还有一个共同零点。两条商曲线因此也被确定。它们在无穷远的展开结合 $Q$ 给出 $16u^2-v^2$，并由严格单调关系确定 $16u^2+v^2$，唯一的例外是 $\rho=1,\ v=4u$。在这条射线上，$X_{AA}$ 作为 $T/u^2$ 的函数先严格下降，再严格上升，两种不同尺度的曲线至多相交一次。

若只读 $X_{AA}$，其共同高跳跃极限 $3/4$ 把交叉差的次数降至至多 $27$，故 $28$ 档足以确定整条曲线。其静态值随 $\rho$ 从 $0$ 到 $1$ 严格地由 $3/4$ 降至 $5/8$，因而给出 $\rho$。

固定任意有限组正强度，取 $(u,v,\rho)=(L,L/2,0)$ 与 $(L^{-1},L^{-1}/2,1/3)$。当 $L\to\infty$，两组在每一档的读数都趋于 $(1,3/4,3/4)$，而重叠模方始终相差 $1/3$。因此整个参数域上连 $\rho$ 的反演也缺乏一致的噪声稳定性。上述识别结果只涉及人为控制的探针，真实配分函数选择哪种取向仍待裁决。[两点格的有限采样推导与精确矩复算](https://github.com/the-omega-institute/trureturing-experiments/blob/20e04e804e291521c842b33a161e30c9112fb255/experiments/ch39-omega-research/replay/ch39-proton-hopping-recovery.md)

**跳跃档数的改进（PROVED / CERT）。** 在 $u,v>0$、$0\le\rho\le1$ 上进一步收紧上文的三比值六档上界与对角四交点见证：三比值设计预选五个正有理档位即可全局反解，因为在 $T_1=1$ 处至多有有限个读数值对应二维纤维，泛型第二档能使包括纤维内点对在内的全部不同参数对碰撞集维数降至至多二。对角读数设计任取预设三档均有不同重叠模方的正规碰撞（即使限制在 $v/u<1$ 内），且一对显式有理参数有五个经有理 Krawczyk 区间盒认证的不同正跳跃交点。因此 $2\le N_{\mathrm{all}}^{\mathrm{opt}}\le5$、$4\le N_{AA}^{\mathrm{opt}}\le7$、$6\le N_{AA}^{\mathrm{arb}}\le28$。 [#3651](https://github.com/the-omega-institute/trureturing-books/issues/3651#issuecomment-7256604687)

两站 225 项多项式给出的对角差式清分母后最高为 $27$ 次。在完整参数域 $u,v>0$ 上，不同重叠在高跳跃展开的前四个非常数系数上出现正规碰撞。借助差商、隐函数定理及共同缩放，可在任意预先指定的四个互异正档位上实现碰撞。因此 $u,v>0$ 上的对角预选档数满足 $5\le N_{AA}^{\mathrm{opt}}\le7$。对不同重叠，$27$ 次系数可以非零。一对有理参数有五个不同的正跳跃档位交点，给出 $N_{AA}^{\mathrm{arb}}\ge6$ 的独立见证。在 $\rho>0$ 时，高跳跃混合极限和两个对角读数的一阶系数区分完整曲线，而在 $\rho=0$ 时，混合读数的一阶系数补足标度信息。在两档碰撞集的每个最高维连通实解析层中取一对代表参数。避开这些代表对的有限碰撞档位，便可使碰撞集的维数至少降低一。若能证明两档碰撞集的维数至多为 $1$，则再选有理档位便可得 $N_{\mathrm{all}}^{\mathrm{opt}}\le4$。所需的维数界仍待证明。 [#3774](https://github.com/the-omega-institute/trureturing-books/issues/3774#issuecomment-7259476625)

**紧盒稳定性与定档折叠（PROVED / CERT）。** 与上文全无界域缺乏一致稳定性相对照，在 $u,v>0$、$0\le\rho\le1$ 内任取预先给定的紧盒，只要 $L$ 依紧盒取得充分大，两个档位 $T=L,2L$ 即给出全局逆 Lipschitz 界：缩放线性组合在 $C^1$ 中趋于 $\rho$、$16u^2-v^2$、$\rho uv$ 及在 $\rho=0$ 时等于 $3(16u^2+v^2)$ 的混合斜率，其单射满秩极限在任意非平凡紧盒（含 $\rho=0$ 与 $\rho_*$ 邻域）上给出锐反演 Hölder 指数 $1$。区别于上文的小跳跃折叠，在固定 $T=1$、$(u,v)=(1/4,1/8)$ 处，清分母 $80$ 次行列式中的一个认证正则折叠给出锐局部分支反演 Hölder 指数 $1/2$。 [#3651](https://github.com/the-omega-institute/trureturing-books/issues/3651#issuecomment-7256604687)
