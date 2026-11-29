# 第七章 共同谱隙、站点方差分界与四维格点手征三代 {#sec-ch07}

> “数出三个低本征值，只是听见了三声回响；造出四维手征外尔测度，才算替宇宙安上了不可逆的心脏。”

在第二卷中，十九点贝伦德球壳的重模塔决定了规范耦合的跑动、双尺度配平与希格斯门户的秩五下界。现在视线翻过谱隙，落到低能端——直面统一总账的第二问：**为什么轻费米子恰有三代，而且在四维时空中只保留标准模型所需的手征？**

这是整个研究计划中最容易产生幻觉、也最考验诚实尺度的关口。人们往往把“内部有限图上出现三个低模”直接当成“三代手征费米子已经导出”。实则二者之间隔着三道深沟：第一，十九点壳上的五种超荷磁拉普拉斯为何恰好切出三模而非一模或十五模，切口究竟是人为数字还是球壳内禀不变量；第二，有限图上的正本征值绝不是四维手征外尔费米子，它必须经由单侧边界伙伴或四维格点重叠核升维，并在微扰与味色散阶上经受检验；第三，真正致命的考验不在平直背景而在粗糙规范场——一旦放开完整四维规范路径积分，手征行列式线上的中心反常与 Cartan 荷会无情击穿粗糙背景，迫使我们量清到底需要几份正交希格斯标架才能守住谱隙，以及非微扰的十二费米子电弱瞬子顶点究竟活不活着。

本章把这三道深沟逐一丈量到底，并将 Lean 内核冻结定理、精确区间证书与尚未闭合的动力学问题彻底划清。

## 7.1 五荷壳谱隙、站点方差分界与特征标正交底座 {#sec-ch07-spectral-gap}

沿用[第一章](ch01-behrend-shell-and-frequencies.md)与[第四章](ch04-gauge-crossings-and-monotone-barriers.md)的几何设定：十九点贝伦德球壳有 $135$ 条无向边（$270$ 个有向矩阵元）、两条原生钟弦平方长 $d = 724, 804$ 驱动的两只相位时钟，以及三条连接极点 $(17,17,17)$ 的软化辐边（边权 $1 - \delta$，其余边权为 $1$，其中 $\delta > 0$ 为随黎曼零点高度衰减的正辐边亏额）。标准模型一代手征物质的五种有符号超荷表示为 $Q, d^c, L, u^c, e^c$，在整数归一化 $6Y$ 下对应五组有符号荷 $q \in \{1, 2, -3, -4, 6\}$（因 $L_{-q} = \overline{L_q}$，其谱仅依赖绝对荷 $|q| \in \{1, 2, 3, 4, 6\}$）。

::: {.definition #def-ou-ch07-site-variance-cut title="五荷磁拉普拉斯、站点方差分界与三循环特征标分解"}
设 $L_0$ 为十九点贝伦德球壳的中性加权图拉普拉斯算子，边权为 $w_{uv} > 0$；对五种超荷 $q \in \{1, 2, -3, -4, 6\}$，记 $L_q$ 为将弧相位 $u_{uv}^q$ 装入各边后得到的 $19 \times 19$ 厄米磁拉普拉斯算子，令均值中心 $c := \operatorname{tr}(L_0)/18$，并定义两步无量纲质量算子

$$
D_q := L_q(L_q - cI), \qquad h_{q,j} := \bigl|\lambda_j(L_q)\bigl(\lambda_j(L_q) - c\bigr)\bigr|.
$$

在此算子族上并列两套轻重分界口径：

1. **固定数字分界**：以统一无量纲常数 $9$ 截断低谱（轻模记作满足 $h_{q,j} < 9$ 或单步谱 $\lambda_j(L_q) < 9$ 的模式）。
2. **内禀最小割（站点方差分界）**：对球壳全部非平凡二分计算跨界边权平方和，其最小值等价于中性拉普拉斯在单站点态 $|v\rangle$ 上的最小方差，

   $$
   T := \min_v \Bigl(\langle v|L_0^2|v\rangle - \langle v|L_0|v\rangle^2\Bigr) = \min_v \sum_{u \sim v} w_{uv}^2 = 9 + (1 - \delta)^2.
   $$

此外，空间三坐标的循环置换 $P : (x, y, z) \mapsto (y, z, x)$ 保持球壳顶点、边权与定向输运相位，从而与每个 $L_q$ 对易；记 $\omega := e^{2\pi i/3}$，每个十九维荷扇区随之正交分解为三条循环特征标子空间 $(1, \omega, \omega^2)$。
:::

### 7.1.1 全双钟环面的一致谱隙与特征标正交性

这套分解的第一个惊人之处，是低端谱隙对时钟相位的彻底不敏感性。为何无论两只黎曼零点时钟转到环面上的哪个角落，五种荷的第三与第四本征值都绝不相撞？直觉上只需做一个“剪枝手术”：把两类钟边汇入的三处内站（编号 $6, 7, 8$）暂时删去，剩下的 $16 \times 16$ 主块 $D$ 完全不依赖两只钟的相位！经全域区间舒尔补认证（[`ch39-all-zero-three-mode-gap.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-all-zero-three-mode-gap.py)），在 $\delta = 0$ 时五种荷的主块均满足 $\lambda_3(D) < 8.685 < 9.6001 < \lambda_4(D)$；由柯西特征值交错定理，完整 $19 \times 19$ 矩阵的第三特征值立刻被死死压在 $8.685$ 以下。

接着在能量 $t = 9.6001$ 对 $D - tI$ 做舒尔消元，三站点上的补块 $C - tI - B^*(D - tI)^{-1}B$ 因循环对称而在 $(1, \omega, \omega^2)$ 特征标基中彻底对角化为十五个标量——每个都是一个实常数加上 $u, v, \bar{u}v$ 及其共轭的三角谐波。检验全部十五个标量，常数项减两倍谐波系数绝对值之和均大于 $0.04$；计入三条软化辐边引入的负半定扰动（范数至多 $6\delta$，覆盖全部正零点所满足的 $\delta \in (0, (23/25)2^{-20}/14^2) \subset [0, 10^{-8}]$），便得到覆盖**整张双钟环面与全部正黎曼零点**的统一谱隙：

$$
\lambda_3(L_q) < 8.685 \;<\; 9 \;<\; 9.6 < \lambda_4(L_q) \qquad (\forall\, q \in \{1, 2, -3, -4, 6\}),
$$

且三个循环特征标 $(1, \omega, \omega^2)$ 在截断以下永远各占严格一模——即重数恒为 $(1, 1, 1)$，绝不随零点高度翻越边界。

固定荷、两钟相位和软化参数后，要确定轻带中的一个态，最少需要读取三个站位的复振幅。任取两个坐标，三维轻带中总有非零态在这两处同时为零。在中央正零点（编号 $2\,306\,888\,100\,085$）比较第三枢轴末端口所选八站内的三站组合，得到三站组 $S=\{0,3,5\}$。在上述五种荷、整个双钟相位环面和允许的软化范围内，每个归一化轻态在 $S$ 上的振幅向量范数都大于 $0.29747$，即坐标限制的最小奇异值大于 $0.29747$。这三个站位经过候选比较选定，由作用量选出它们仍是开放问题。

即使让三条辐边各自取亏额 $0\le d_j\le D=10^{-8}$，这组三站仍有同样的读数下界（手工推导）。每卸去一条辐边的部分权重，都是减去一个半正定算子。因此 $H(D,D,D)\preceq H(d_1,d_2,d_3)\preceq H(0,0,0)$，两端的谱界将第三级压在 $8.685$ 以下，把第四级托在 $9.6$ 以上。从共同亏额 $D/2$ 出发，算子的改变量在二次型意义下夹在 $\pm(D/2)K$ 之间，其中三辐边星图的拉普拉斯算子 $K$ 的范数为 $4$。沿线段对轻带投影求导，其轻重带之间的块满足 Sylvester 方程，故投影和三站最小奇异值的改变量都至多为 $2D/(9.6-8.685)$。等亏额证书把下界按百万分之一向下取整仍至少为 $297471$，扣除这项误差后，$\{0,3,5\}$ 的下界仍大于 $0.29747$。[整数下界](https://github.com/the-omega-institute/trureturing-experiments/blob/cb58c8e64ecea67184e0c1d68a690be098a7a384/experiments/ch39-omega-research/replay/ch39-terminal-port-trial-energy.py#L94-L98) · [Sylvester 算子范数界](lean:D5/S3/HilbertOperators/DavisKahanProjector.opNorm_le_div_of_comp_sub_comp_eq)

这里用于消元的三条边界射线首站 $\{6,7,8\}$ 所起的作用不同。对每种荷和每个固定的允许软化参数，环面上都有一个相位背景，使某个非零轻态在这三站同时消失。固定 $\varepsilon>0$。在零软化下，轻带的谱隙保证连续性。每个盲点周围都有一个开方格，其中最小奇异值低于 $\varepsilon/2$。将方格取得足够小，软化量充分小时整个方格仍低于 $\varepsilon$。径向软化量随高度趋于零，因而双钟的无条件等分布给出各荷在任意 $\varepsilon>0$ 下的正下密度，正零点按重数计。对 $0<\varepsilon\le1$，所引证书给出下界 $(\varepsilon/(5\pi))^2$。[三站读取的区间界](https://github.com/the-omega-institute/trureturing-experiments/blob/cb58c8e64ecea67184e0c1d68a690be098a7a384/experiments/ch39-omega-research/replay/ch39-terminal-port-trial-energy.py) · [实际零点上的下密度](https://github.com/the-omega-institute/trureturing-experiments/blob/4c6373343aac016bf533de5bbb2ee3ff3da2bdc6/experiments/ch39-omega-research/replay/%E4%B8%89%E4%B8%AA%E7%AB%99%E4%BD%8D%E8%AF%BB%E5%8F%96%E4%BA%94%E8%8D%B7%E8%BD%BB%E5%B8%A6%E7%9A%84%E4%B8%8B%E7%95%8C%E4%B8%8E%E4%B8%89%E6%9D%A1%E5%8E%9F%E7%94%9F%E5%B0%84%E7%BA%BF%E9%A6%96%E7%AB%99%E7%9A%84%E7%9B%B2%E7%82%B9.md) · [三射线的不可见轻态](https://github.com/the-omega-institute/trureturing-experiments/blob/cb58c8e64ecea67184e0c1d68a690be098a7a384/experiments/ch39-omega-research/replay/ch39-first-ray-light-zeros.py)

现在让五种荷共用同一对物理钟。固定 $0\leq\delta\leq10^{-8}$ 时，对每种荷 $q$，三条射线首站只在两个**有效**相位对失去一个秩。物理钟角 $(a,b)$ 通过 $(qa,qb)$ 进入算子，每个有效相位对在物理环面上有 $q^2$ 个原像。对于 $q=1,-4,2,-3,6$，盲点数依次为 $2,32,8,18,72$，而这五个集合两两不交。因而在任何共同背景下，至少四种荷的每个轻态都由这三站的振幅唯一确定。

固定两钟后，还可以从本征值直接读出每条轻线在三站留下多少振幅（`ARGUED`）。在三个首站上作单位 Fourier 变换，每个特征标 $k=0,1,2$ 的读数沿各自的单位向量 $e_k$，把 $e_k$ 在站外补零。记 $H_k$ 为该特征标的磁拉普拉斯块，$u_k$ 为其归一化轻态，$\lambda_k$ 为相应的单本征值。三个输出方向正交，所以三站限制的三个奇异值正是 $s_k=|\langle e_k,u_k\rangle|$。沿 $e_k$ 删去一行一列得到 $D_k$。令 $p_k(z)=\det(zI-H_k)$、$d_k(z)=\det(zI-D_k)$，则

$$
s_k^2=\frac{d_k(\lambda_k)}{p'_k(\lambda_k)}.
$$

余子式公式给出预解式在 $e_k$ 上的对角元 $d_k(z)/p_k(z)$。按本征向量展开，同一对角元在 $\lambda_k$ 的留数是 $s_k^2$。Lean 核验了任意有限维厄米矩阵在单本征值处的导数非零性与相应的余子式恒等式。在每个特征标块内，取包含 $e_k$ 的标准正交基，把 $e_k$ 作为删去的坐标，即可应用该恒等式。分子为零恰好表示该线不可见，此时预解式的这个对角元在该点可去。三站的秩等于 $d_k(\lambda_k)\ne0$ 的特征标个数，即使不同特征标的轻本征值重合也可逐块判定。[Denton、Parke、Tao 与 Zhang，*Eigenvectors from eigenvalues: A survey of a basic identity in linear algebra*（2022），定理 1](https://doi.org/10.1090/bull/1722) · [删点主子式恒等式的 Lean 证明](lean:D5/S3/HilbertOperators/PrincipalMinorSpectralReadout.charpoly_delete_eval_at_simple_eigenvalue)

要在整个环面上数尽失秩点，只须考察删点块的最低态。若最低态在这里消失，变分原理迫使其余坐标组成删点块的最低本征向量。十五个块的这条本征线都由能隙隔离，能量都低于 $8.685$。将向量补零后只须满足剩下的边界行 $A+B e^{-iqa}+C e^{-iqb}=0$。每种荷只有一个特征标允许这三项闭合成三角形，两种朝向给出全部解。对每一对不同的荷，第一只物理钟已经将两组解分开。[全部盲点的区间枚举](https://github.com/the-omega-institute/trureturing-experiments/blob/0552844d61bd96ceae35e463e603d92d0cd01219/experiments/ch39-omega-research/replay/ch39-common-ray-blind-clocks.md)

三条辐边各取亏额 $d_j\in[0,10^{-8}]$ 后，三首站的盲点会移动，但每种荷在有效钟面上仍恰有两个秩二盲点（手工推导，常数经区间核验）。记 $\theta=(qa,qb)$，$Z_q(d)$ 为这两个点。每个点离对应的零亏额盲点不到 $5\times10^{-7}$ 弧度。提升到物理钟面后，五种荷的盲点数仍依次为 $2,32,8,18,72$，不同荷的盲点仍两两分离。对于该荷的整个三维轻带，三站限制的最小奇异值满足
$$
\sigma_q(\theta,d)\ge
\min\{5\times10^{-8},\;0.045\,\operatorname{dist}(\theta,Z_q(d))\},
$$
其中距离取有效钟面上的最短欧氏弧度距离。

要排尽其他盲点，只须追踪那些读数已经很弱的背景。共同谱隙将独立亏额引起的轻带投影变化控制在 $2\times10^{-8}/0.915$ 以内。因此只要 $\sigma_q\le5\times10^{-8}$，零亏额模型中就至少有一条特征线在三首站上的振幅很小。将其分解到删去首站坐标所得矩阵的最低线及其正交补上，便得到边界三角形的闭合误差界。两种朝向把全部候选钟角圈在以零亏额盲点为中心、半径 $10^{-5}$ 弧度的两个圆盘内。在各盘内消去始终可见的两个方向，剩下一个复标量方程。中心处零亏额方程的实雅可比最小奇异值大于 $0.0487$，整个圆盘及亏额立方体内的导数偏差小于 $0.00321$。压缩映射给出唯一的根，沿线段积分便得上式的局部斜率。[全域推导、区间端点与复算](https://github.com/the-omega-institute/trureturing-books/issues/1679#issuecomment-7242598007)

把三条辐边的亏额重新分配，同时保持平均值不变，原盲点会恢复几维读数？写 $d_j=\bar d+h_j$，令 $r^2=\sum_j h_j^2$。在平均亏额 $\bar d$ 下任选一个盲点 $\theta_0$，记重新分配后同一圆盘内的盲点为 $\theta_*$。对五个荷中的每一个，只要 $r>0$，三条射线首站在原钟角处的秩就从二升到三。秩二点发生的位移满足（手工推导，系数经区间核验）

$$
0.003\,r^2<\|\theta_*-\theta_0\|_2<0.085\,r^2 .
$$

这里用有效钟角 $(qa,qb)$ 的弧度量位移。在整个亏额立方体中，$r^2\le 2(10^{-8})^2/3$，故盲点最多只移动 $5.67\times10^{-18}$ 弧度。上面的斜率界给出原钟角处的最小奇异值大于 $0.000135\,r^2$。

二次尺度来自辐边的轮换对称性。局部唯一的盲点随 $h$ 解析变化，轮换三条辐边保持其位置。在零和偏差平面上，这相当于旋转 $120^\circ$，故位移的一次项为零，二次项为 $v r^2$。要判定 $v$ 是否为零，只需求一个方向。让两条辐边的亏额一增一减，消去两个可见方向，取剩余复振幅的二次项。用角度雅可比反解，在五个荷的两支盲点上均得 $0.00385<\|v\|_2<0.084$，覆盖全部平均亏额。公共谱隙控制轻空间的变化，在试探角 $\theta_0+vr^2$ 处将剩余振幅界为 $4400r^3$ 以内。再用读数斜率界，试探角与实际盲点相距小于 $98000r^3$（$r>0$），得到上述双边估计。[固定均值的对称性推导](https://github.com/the-omega-institute/trureturing-books/issues/1679#issuecomment-7239377312) · [二次系数、余项与十九站复算](https://github.com/the-omega-institute/trureturing-books/issues/1679#issuecomment-7245970107)

这些孤立的盲点还决定了实际读数能以多高的频率接近零。记 $\sigma_q$ 为三站限制的最小奇异值，在正黎曼零点上按重数计数。固定一个充分小的阈值 $\varepsilon>0$，先让计数高度趋于无穷。由上述双钟等分布与辐边软化趋零，$\sigma_q<\varepsilon$ 的极限比例等于零软化环面上的归一化面积。再令 $\varepsilon\downarrow0$，这个面积为 $C_q\varepsilon^2+O(\varepsilon^4)$。按上面的荷顺序，$C_q$ 约为 $25.99279,17.37426,26.16959,12.59218,14.28552$。每个盲点处，边界复振幅对两个钟角的实雅可比可逆，半径 $\varepsilon$ 的振幅圆盘因此在钟面上截出面积为二阶的邻域。五种荷的这些邻域在充分小的阈值下仍两两不交，故至少一荷近盲的二次项系数约为 $96.41434$。精确失秩的正零点集由此具有自然密度零。[面积系数的推导和复算](https://github.com/the-omega-institute/trureturing-experiments/blob/408bafb236c0918d30571356d15798d2cd21a511/experiments/ch39-omega-research/replay/ch39-ray-near-blind-density.md)

::: {.theorem #thm-ou-ch07-two-clock-frequency-separation title="双钟频率的显式分离" lean="D5/S3/Fourier/Asymptotics/TwoClockFrequencySeparation.frequency_separation"}
令 $\theta_d=\arccos(1-d/1734)$，$a=\theta_{724}-\theta_{244}$，$b=\theta_{804}-\theta_{244}$。对任意不同时为零的整数 $m,n$，令 $M=\max(|m|,|n|)$，则
$$
|ma+nb|\ge \frac{1}{128\cdot 1734^{32M}}.
$$
:::

三个相位所在的共同数域次数至多为八。独立共轭能单独反转任一相位，而三个相位的有理迹均非整数，使它们各自具有无限阶。非零模式的相位积因此异于一。用 $1734$ 清除各相位和逆相位的分母后，非零代数整数的范数给出显式下界。

::: {.theorem #thm-ou-ch07-zeta-ordinate-reflection title="零点和的反射抵消" lean="D5/S3/Weil/ZeroData/ZetaOrdinateReflectionTransfer.actual_reflection_bound"}
令 $\rho=\beta+i\gamma$ 遍历互异的非平凡零点，$m_\rho$ 为解析重数。任取实数 $v,T$，记 $d_\rho=|v(\beta-1/2)|$。则

$$
\left|\sum_{0<\gamma\le T}m_\rho e^{v(\rho-1/2)}
      -\sum_{0<\gamma\le T}m_\rho e^{iv\gamma}\right|
\le \sum_{0<\gamma\le T}m_\rho\,d_\rho^2e^{d_\rho}.
$$
:::

::: proof
映射 $\rho\mapsto1-\bar\rho$ 保持高度与重数，并把实部偏移反号。将原求和与反射重排后的求和取平均，指数展开的一次项相消，剩下的二阶余项给出上界。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ou-ch07-zeta-density-transfer title="由右半条带计数控制纵坐标和" lean="D5/S3/Weil/ZeroData/ZetaOrdinateDensityTransfer.actual_reflection_bound_of_exponential_tail"}
沿用上面的零点和重数。设 $r>0$，对每个 $t>0$，在 $0<\gamma\le T$ 的零点中，满足 $\beta\ge1/2+t$ 的带重数计数至多为 $Ae^{-rt}$。若实频率 $v$ 满足 $|v|\le r/4$，则

$$
\left|\sum_{0<\gamma\le T}m_\rho e^{v(\rho-1/2)}
      -\sum_{0<\gamma\le T}m_\rho e^{iv\gamma}\right|
\le 64A(v/r)^2.
$$
:::

::: proof
同高反射把左尾的计数化为右尾计数。记 $D=|\beta-1/2|$。沿距离积分，得到 $e^{rD/2}-1$ 的带重数总和至多为 $2A$。指数级数给出 $D^2e^{|v|D}\le(32/r^2)(e^{rD/2}-1)$，代回反射定理即得上界。完整证明由 Lean 内核检查。
:::

取 $L=\log T$。Selberg 的零点密度界给出 $r=L/4$ 和 $A=O(TL)$。将这两个参数代入传递定理，在 $|v|\le L/16$ 内得到 $O(Tv^2/L)$ 的误差。 [Ford–Zaharescu，引理 2](https://arxiv.org/abs/math/0405459v2)

**随高度缩小的阈值（`ARGUED`）。** 若 $\varepsilon(T)\to0$ 且 $\varepsilon(T)\sqrt L\to\infty$，那么在模型的五种荷中，每种荷的近盲零点比例均为 $C_q\varepsilon(T)^2+o(\varepsilon(T)^2)$，仍按重数计数。取 $J=\lfloor L/[128(1+\pi+\log1734)]\rfloor$。对 $0<\|m\|_\infty\le J$，双钟频率 $v=m_1a+m_2b$ 满足 $(128T^{1/4})^{-1}\le |v|\le L/16$。在 Ford–Meng–Zaharescu 引理 1 中取 $x=e^{|v|}$，最近素数幂主项除以 $\sqrt{x}$ 后为 $O(T)$。其余项为 $O(T^{1/32}L^2+T^{1/4}L)=o(T)$。负频率的纵坐标和是正频率的复共轭。结合上述传递界和 $N(T)\asymp TL$，标准化纵坐标和为 $O(L^{-1}+\|m\|_\infty^2L^{-2})$。 [零点和估计](https://arxiv.org/abs/1511.06814v2) · [频率截断与归一化](https://github.com/the-omega-institute/trureturing/issues/35082#issuecomment-7236017586)

在每个盲点，取以该点为中心的局部角坐标。设边界振幅在盲点的实雅可比为可逆映射 $A$。给定 $0<\eta<1$，选取 $0<r_-<(1+\eta)^{-1}$ 和 $r_+>(1-\eta)^{-1}$。在固定的局部坐标球内，把位移写成 $\varepsilon u$。对所有足够小的正阈值 $\varepsilon$，两个预先选定的光滑紧支撑函数分别从下、从上夹住振幅模小于 $\varepsilon$ 的指示函数。两窗的平面积分分别至少为 $\pi r_-^2/|\det A|$ 和至多为 $\pi r_+^2/|\det A|$。这里的指示函数在坐标球之外取零。 [局部椭圆的光滑夹逼](lean:D5/S3/Fourier/Asymptotics/PlanarSublevelSandwich.smooth_local_ellipse_sandwich)

在周期一的坐标中，连续振幅在整数平移下不变。取一张基本方形，在其内部无重复地列出全部零点，并设每点在该坐标中的雅可比 $B_i$ 都可逆。每个零点预先选定一对光滑紧支撑的测试窗。对所有低于同一正上界的正阈值，缩放后的窗可放在互不相交的邻域内。各邻域之外若有剩余的紧集，振幅模在其上有统一的正下界。将各缩放窗沿整数格平移求和后，得到整个严格次水平集指示函数的上下界。各个未缩放下窗在平面上的积分之和至少为 $\pi r_-^2\sum_i|\det B_i|^{-1}$，对应的上窗积分之和至多为 $\pi r_+^2\sum_i|\det B_i|^{-1}$。 [周期次水平集的光滑夹逼](lean:D5/S3/Fourier/Asymptotics/PeriodicSublevelSandwich.periodic_test_sandwich)

将钟角除以 $2\pi$，以 $p_\gamma=(a\gamma,b\gamma)/(2\pi)$ 作为周期一的采样点，并以各零点的重数除以 $N(T)$ 作为权重。设 $c_T=O(L^{-1})$、$d_T=O(L^{-2})$ 为上面标准化频率和的两项系数。由于 $L\varepsilon^2\to\infty$ 且 $J\asymp L$，$c_T/\varepsilon^2$、$d_T/\varepsilon^4$ 和 $1/(\varepsilon^6J^4)$ 都趋于零。加权计数定理把这三项界与全环面的夹逼合在一起。对满足上面零点枚举和可逆雅可比条件的周期振幅，严格次水平比例除以 $\varepsilon^2$ 后趋于 $\pi\sum_i|\det B_i|^{-1}$。若 $A_i$ 是物理钟角坐标中的雅可比，则 $B_i=2\pi A_i$，每个零点的贡献为 $1/(4\pi|\det A_i|)$。 [周期次水平的加权计数极限](lean:D5/S3/Fourier/Asymptotics/PeriodicSublevelSampling.tendsto_weighted_sublevel_of_fourier)

应用到平坦模型时，固定可能失秩的特征标，把该删点块的单位最低态补零为向量 $v$。它在完整块中的瑞利商始终低于 $8.685$。若它与轻线正交，瑞利商至少是其余本征值的下界 $9.6$。因此将 $v$ 投影到轻线后归一化，就在整个物理环面上选定了连续周期的单位轻态。取它的边界傅里叶振幅。另两个特征标的振幅模在紧环面上都有正下界，所以充分小的阈值下，三站最小奇异值与这条振幅模给出同样的次水平集。

在有效钟角 $(\alpha,\beta)$ 下，写 $p=A+B e^{-i\alpha}+C e^{-i\beta}$。设 $H$ 是完整块，$\mu$ 是删点块最低能量，$e$ 是单位边界方向。补零态满足 $(H-\mu I)v=p e$。在盲点上，归一化投影给出 $u=v$。轻线简单且其余谱在 $\mu$ 上方，因此 $H-\mu I+P$ 在该点正定，其中 $P$ 投影到轻线。其逆 $R$ 在邻域内连续。以 $f=e^*u$ 表示实际振幅，则在盲点有 $df=-G\,dp$，其中 $G=e^*Re>0$。在有效钟角中的绝对实雅可比为 $G^2\big|\operatorname{Im}(\overline{B e^{-i\alpha}}\,C e^{-i\beta})\big|$，其中 $G^2$ 来自振幅导数的实二维缩放。 [边界振幅的导数与雅可比](lean:D5/S3/HilbertOperators/DeletedRowReadout.hasFDerivAt_readout_with_positive_det_factor)

荷 $q$ 的角度变换使物理角中的绝对行列式乘上 $q^2$，每个有效盲点也恰有 $q^2$ 个物理原像。双钟频率界、谱隙和盲点枚举分别由前述算术和模型分析给出。 [模型系数的推导和复算](https://github.com/the-omega-institute/trureturing-experiments/blob/408bafb236c0918d30571356d15798d2cd21a511/experiments/ch39-omega-research/replay/ch39-ray-near-blind-density.md)

固定荷与钟角，轻线随辐边软化能移动多远？写 $H_k(\delta)=H_k(0)-\delta K_k$。三条单位辐边构成一个星图。在极点与三叶均匀单位向量的基下，平凡特征标上的星图块为 $\left(\begin{smallmatrix}3&-\sqrt3\\-\sqrt3&1\end{smallmatrix}\right)$。两个非平凡叶模式在极点相消，各自的本征值为 $1$。其余方向上的星图作用为零，故 $K_k$ 的谱宽依次为 $w_k=4,1,1$。[软化权重的定义](https://github.com/the-omega-institute/trureturing-experiments/blob/cb58c8e64ecea67184e0c1d68a690be098a7a384/experiments/ch39-omega-research/replay/ch39-three-ray-chiral-boundary.py#L34)

取共同谱隙下界 $g=9.6-8.685=183/200$。沿软化区间选取相位使 $\langle u_k,u'_k\rangle=0$，并记 $P_k=u_ku_k^*$。对本征方程求导，得到 $(H_k-\lambda_k I)u'_k=(I-P_k)K_ku_k$。右边可将 $K_k$ 换为 $K_k-w_k I/2$，其范数为 $w_k/2$。在轻线的正交补上，$H_k-\lambda_k I$ 的本征值至少为 $g$，把 $u'_k$ 和右端分别看作一维域上的算子 $X,Y$。分离谱估计 $\|X\|\le\|Y\|/g$ 给出 $\|u'_k\|\le w_k/(2g)$。[Sylvester 算子范数界](lean:D5/S3/HilbertOperators/DavisKahanProjector.opNorm_le_div_of_comp_sub_comp_eq)

对单位向量 $e_k$ 取内积再积分，在任意 $0\le\delta_0,\delta_1\le10^{-8}$ 下都有

$$
|s_k(\delta_1)-s_k(\delta_0)|\le\frac{w_k}{2g}|\delta_1-\delta_0|.
$$

因此三站最小奇异值的改变量至多为 $(400/183)|\delta_1-\delta_0|$。盲点枚举还表明每种荷只有一个可能不可见的特征标，且它非平凡。只要这条轻线的 $s_k(0)>(100/183)10^{-8}$，同一对钟角在整个软化区间都保持三站满秩。模型给出的亏额为 $\delta(\gamma)=O(\gamma^{-2})$。在 $\sqrt T\le\gamma\le T$ 上，读数误差为 $O(T^{-1})=o(\varepsilon(T))$，早期零点的比例则为 $O(T^{-1/2})=o(\varepsilon(T)^2)$。于是用平坦模型的两个相对扰动阈值即可夹住实际计数。

**逆平方阈值下的计数上界（`ARGUED`）。** 对每个固定 $C>0$，在 $0<\gamma\le T$ 的正零点中按重数计数，至少一荷满足 $\sigma_q(\gamma)\le C\gamma^{-2}$ 的零点数至多为 $O_C(T^{1-\eta}\log T)$，其中 $\eta>0$ 只依赖双钟速度。统一谱隙控制软化带来的 $O(\gamma^{-2})$ 读数扰动。再用平坦盲点的可逆雅可比，得到钟相位与某个平坦盲点相距 $O_C(\gamma^{-2})$。在一个二倍高度区间 $[U,2U]$ 固定盲点，以两钟的整数圈数记每次接近。两个读数的圈数差 $(k,\ell)$ 满足 $|k|=O(U)$ 和 $|\alpha k-\ell|=O_C(U^{-2})$，其中 $\alpha$ 是第二钟速度与第一钟速度的比。

以同一次接近为原点，任意两圈数差向量的整数行列式为 $O_C(U^{-1})$，故在足够大的 $U$ 处为零。若有不同的第一钟圈数，差向量都为同一原始整向量 $(d,e)$ 的整数倍，取 $d>0$。两钟的角速度是固定代数旋转的对数除以 $i$，且两个旋转乘法独立。Baker–Wüstholz 的复对数线性型下界给出 $|\alpha d-e|\gg d^{-\tau}$，可取固定 $\tau>2$。因此占用圈数至多为 $1+O_C(\min(U/d,U^{-2}d^\tau))=O_C(U^{1-3/(\tau+1)})$。每圈的高度区间长 $O_C(U^{-2})$，其中至多有 $O(\log U)$ 个带重数的正零点。对有限盲点和二倍高度区间求和即可取 $\eta=3/(\tau+1)$。精确失秩也受此界约束。[Baker–Wüstholz，*Logarithmic forms and group varieties*（1993），第 20 页主定理](https://doi.org/10.1515/crll.1993.442.19) · [圈数计数推导](https://github.com/the-omega-institute/trureturing-books/issues/1687#issuecomment-7233591419)

**有限高度的排除（`CERT`）。** 对原软化模型，Arb 区间计算在整个连续高度段 $14\le t\le14\cdot2^{80}$ 上排除了五种荷的首站精确失秩。先在每个二倍高度区间圈住删除块的最低本征线，求出边界三角方程的全部相位分支，再把双钟同时命中的必要条件化为有理模余数计数。$180$ 位和 $200$ 位两种有理网格均给出零个候选圈数。第一枚正零点高于 $14$，所以该段涵盖截至 $14\cdot2^{80}$ 的全部正零点。更高处的精确命中仍开放。[固定输入版本和两种网格的复算](https://github.com/the-omega-institute/trureturing-experiments/blob/be74a3657a65f06b756d49db4bb81bb37344d67d/experiments/ch39-omega-research/replay/ch39-pinned-interval-replays.md#finite-height-exclusion-for-the-ray-readout)

如果保留原来的三个首站，只能再装一个读数器，该放在哪里？在三条辐边亏额相等时，其余十六个站点中，除极点 $14$ 外，任一站都可以。每种荷在盲点只丢失一个非平凡循环特征的轻态。这个态在极点的振幅因旋转对称而恒为零，在其余十五个候选站的单站振幅却都大于 $0.0174$。加上其中任一站后，对每种荷分别读取四个坐标，在整个双钟环面和 $0\le\delta\le10^{-8}$ 上，三维轻空间限制的最小奇异值都大于 $4\times10^{-5}$。这个较小的界计入了不同特征在第四站的干涉。若读数站集本身也须保持三循环，最少要补一个完整三站轨道，共用六站。 [十五种单站补读与全域下界](https://github.com/the-omega-institute/trureturing-experiments/blob/7168d863ca1b4d92fec7cd8cbf50f5013f9282ac/experiments/ch39-omega-research/replay/ch39-ray-head-extra-site.md)

若三条辐边的亏额可以各自变化，极点本身就能测出这种不对称。令 $\bar d=(d_1+d_2+d_3)/3$，$r=(\sum_j(d_j-\bar d)^2)^{1/2}$，其中各 $d_j\in[0,10^{-8}]$。取单荷的整个三维轻空间，在三个首站与极点以单位增益分别读取复振幅。只要 $r>0$，在三个首站的两个盲点处，单位盲态的极点振幅模都介于 $0.0401r$ 与 $0.0481r$ 之间。令 $m_q(d)$ 为四站最小奇异值在整个双钟环面上的最小值，则 $0.0339r<m_q(d)<0.0376r$（手工推导，系数经区间运算）。所以对任何已知钟角都能从四站恢复轻态，当且仅当三条辐边的亏额不全相等。三者趋于相等时，反演对噪声的放大率按 $1/r$ 增长。

为何移动钟角也消不掉这个一阶信号？在等亏额盲点，把三个首站读数作傅里叶变换，再从极点读数中减去适当倍数的旋转不变分量，使平凡特征的可见轻态在这项组合中抵消。改变钟角保持旋转对称，只能在原先不可见的特征中产生一阶读数。重新分配辐边亏额却在上述极点与首站的组合中产生一阶响应。循环置换三条辐边时，其模不变，故一阶响应的模正比于 $r$。在两个盲点分别算出这个系数，再用共同谱隙控制二阶余项，即得全环面界。 [极点响应的推导、误差界与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1679#issuecomment-7248974314)

在所有钟角中，有多大比例的读数会弱到落在仪器阈值以下？固定 $\tau>0$，以 $F_q(\tau,d)$ 表示四站最小奇异值低于 $\tau r$ 的钟角对所占的归一化环面面积。在等亏额 $\bar d$ 的两个盲点 $z$ 处，以 $J_z$ 表示盲态首站傅里叶振幅对两个有效钟角的实雅可比矩阵，以 $b_zr$ 表示扣除可见轻态后、亏额不均在另一正交方向产生的一阶振幅模。记 $(x)_+=\max(0,x)$。当 $r\downarrow0$ 时，有（手工推导）

$$
F_q(\tau,d)=r^2\sum_z\frac{(\tau^2-b_z^2)_+}{4\pi|\det J_z|}+O_\tau(r^3).
$$

在 $z$ 附近移动钟角 $t$，上述两个正交分量的平方模之和为 $\|J_zt\|^2+b_z^2r^2$。弱读数只能出现在两个盲点的 $O_\tau(r)$ 邻域内，其中的振幅误差为 $O_\tau(r^2)$。所以每支弱读数区域都夹在两条椭圆所围的区域之间。它们在 $J_zt$ 坐标中是圆盘，半径平方的首项为 $r^2(\tau^2-b_z^2)_+$。若 $\tau=b_z$，该支的面积至多为 $O_\tau(r^3)$。取 $\tau=0.0357$，荷 $-4,2$ 的最小奇异值在整个钟面上均高于阈值。荷 $1,-3,6$ 则各有一支在正面积的区域内低于阈值。这一判别对允许范围内的每组不全相等的亏额都成立。 [椭圆面积的推导、有限亏额误差界与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1679#issuecomment-7249159239)

若仪器只能同时读取极点与两个首站，漏掉哪一个首站就会改变盲点的位置。仍取单荷、单位增益和不全相等的亏额。在等亏额 $\bar d$ 的任一三首站盲点 $z$ 周围，取有效钟角中半径为 $2r$ 的闭圆盘。每种漏读布局在盘内恰有一个秩二点，其余位置均为满秩。三个秩二点到 $z$ 的距离均在 $0.45r$ 与 $1.19r$ 之间，彼此相距均超过 $0.78r$。若已知钟角，可依此选择读数站。盘内每处都有至少两种布局的最小奇异值大于 $0.022r$（手工推导，系数经区间运算）。这两个圆盘外是否还有秩亏点，仍待判定。

为何会分出三个盲点？在 $z$ 处消去两条可见轻态后，记 $J_z t$ 为钟角位移 $t$ 在盲态首站傅里叶分量上产生的一阶振幅。漏掉首站 $j$ 后，余下三行只有一个复约束。适当归一化后，它的一阶项为 $J_z t+\xi_j w$。其中 $w$ 是亏额重新分配在极点与旋转不变首站分量的线性组合中产生的振幅，模正比于 $r$。三个 $\xi_j$ 恰为三个三次单位根。故在 $J_z t$ 坐标中，三种一阶抵消位置构成等边三角形。共同谱隙控制高阶项，每个实际盲点的钟角位移与相应的一阶预测相差至多 $84000r^2$ 弧度。[三种布局的秩判据、误差界与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1679#issuecomment-7251739020)

若仪器只记录五种荷的总振幅，站数怎样改变？这里假定五荷共用已知的站点坐标和相位参考，输入是五个独立的三维轻态。十五个复系数至少需要十五个复读数。在中心正零点，六个三站轨道中任选五个都能还原这五个态。两个物理钟角各移动至多 $10^{-7}$ 弧度、辐边软化遍取允许区间时，六种方案的最小奇异值都大于 $0.00019$。沿轨道作傅里叶变换后，每个循环特征只需分辨来自五荷的五列。在完整双钟环面上，每种十五站方案都有一个零软化背景，使平凡特征中的五列线性相关；此时某个非零输入在十五站相消。各方案的失秩背景可不同。[五荷总振幅的局部反演与六个失秩角盒](https://github.com/the-omega-institute/trureturing-experiments/blob/914db8de6ac29a9dca8cca4261b32247725fe221/experiments/ch39-omega-research/replay/ch39-common-charge-amplitudes.md)

给这十五站加上极点能消去所有盲点吗？极点在非平凡循环特征中的振幅恒为零。对六种选法中的每一种，也对每个允许的辐边软化值，都有一对共同钟角使第一非平凡特征的五个荷分量在十五站相消，极点也读到零。因此，要让旋转不变的站集在全环面上还原五荷，至少需要六个完整轨道，共十八站。补回缺少的轨道后，十八站在六个已认证的盲点角盒内都恢复满秩，最小奇异值大于 $0.00467$。[十六站盲点与十八站补读的区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/2f7cd9b8705205f7437d9ca5acff651f751c1f04/experiments/ch39-omega-research/replay/ch39-five-charge-pole-readout.md)

取齐六个轨道也足以覆盖整个共同双钟环面。对每对钟角和每个辐边软化值 $0\leq\delta\leq10^{-8}$，十八站读取的最小奇异值都大于 $0.00004$。为控制采样点之间的钟角，在每个循环特征内对五列作插值，在每个角盒内给所有控制矩阵验证同一个近似左逆。统一谱隙控制试探列投到真实最低线时的误差。因此，在背景已知且五荷共用相位参考时，要从旋转不变的站集还原五个轻态，最少恰需十八站。[全环面下界与推导](https://github.com/the-omega-institute/trureturing-experiments/blob/1499a01569f845d3230d2120ad8c4c3a347b20c7/experiments/ch39-omega-research/replay/ch39-five-charge-full-torus.md)

若同一个三站轨道有两站失效，余下十六站在整个共同双钟环面和允许的软化区间内仍能还原五个输入。在每个背景上，五个完整轨道都能分别还原至少两个循环特征的输入。扣除这两部分的贡献后，受损轨道的幸存站以模为 $1/\sqrt3$ 的系数读到余下一个特征。无论哪个轨道受损、哪一站幸存，最小奇异值都大于 $5\times10^{-11}$。若该轨道还保留第二站，十七站也有同一下界。[轨道缺站时的证明与误差界](https://github.com/the-omega-institute/trureturing-experiments/blob/c27504b38d60383f43ee456154edc1f09a9db377/experiments/ch39-omega-research/replay/ch39-five-charge-orbit-erasure.md)

**任意两普通站缺失（`CERT`）。** 两个失效站分属不同轨道时，整体循环置换保持奇异值。六个轨道的十五个无序对各有三种相对位置，所以四十五个代表覆盖全部一百三十五种情形。复算把三个循环特征的试探列变回物理站坐标，删去对应两行，再为每个通过检验的双钟角盒（含细分后的角盒）选取一个共同近似左逆，核对它对九个控制矩阵的最大左逆残差严格低于证书阈值。扣除连续角插值与软化投影误差后，对全环面和 $0\le\delta\le10^{-8}$，异轨道布局的归一化最小奇异值大于 $1.5\times10^{-9}$。结合前面的同轨道界，在已知背景和共同相位参考下，十八个普通站任意丢失两个，剩余读数都能恢复五个轻态，统一最小奇异值仍大于 $5\times10^{-11}$。[四十五类的区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/33a29e92533c75630538304fac7909a21d2583eb/experiments/ch39-omega-research/replay/ch39-distinct-orbit-erasure.md)

**保留极点时的三站缺失判据（`ARGUED`）。** 设十八普通站的读数矩阵为 $A$，极点行是 $p$。失去三个普通站后，所有幸存普通站读数为零，恰好意味着 $Ax$ 只支撑在三个缺失位置。用三个循环特征各自的左零空间约束检验这个向量是否在 $A$ 的像内，再用满足 $b^*A=p$ 的旋转不变行检验极点读数。将三条左零空间行限制到缺站坐标，得到三阶矩阵。它的任意两列都独立，否则只失去两站就会留下盲输入。因此十五个普通读数一旦失秩，盲输入恰有一个复维度。补读极点能否消除盲点，只须检查极点行在这条线上的读数是否非零。

同样三个缺站坐标也能判定读数是否超过正阈值（手工推导）。记 $D$ 为 $A$ 中删去的三行，$G=A^*A$。对平方读数阈值 $0\le\lambda\le(4\times10^{-5})^2$，十八站下界保证 $T=(G-\lambda I)^{-1}$ 存在且正定。令 $v=DTp^*$。极点振幅增益为 $\eta>0$ 时，加权读出的最小奇异值严格大于 $\sqrt{\lambda}$，当且仅当
$$
I_3-DTD^*+\frac{vv^*}{\eta^{-2}+pTp^*}
$$
正定。本布局的 $p\ne0$，故 $pTp^*>0$。将 $\eta^{-2}$ 取为零，同一个判据给出限制在 $px=0$ 的最小读数。推导以完整站的正定块为主元，消去十五个输入坐标，留下三个缺站坐标的舒尔补。固定钟角、亏额和阈值后，只需用三个循环特征块各求解一次，便可为不同布局截取相应的三阶主子矩阵。[《OMEGA 数学》§12.3](https://github.com/the-omega-institute/trureturing-books/blob/290e9caac5496884f8891d9f7c0a61312866845b/books/omega-math/zh/ch12-algebraic-extensions-and-schur-positivity.md#thm-ch12-schur-minimum) [极点行范数的区间下界](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7251045115)

若两个缺失位置在同一轨道，改用这两个振幅的和与差。至少一条非平凡特征行能解出差值，否则同轨道二缺站也会出现盲点。消去差值后，唯一恢复等价于余下三行两列的矩阵具有满列秩。仅用两条旋转不变的行就得到一个充分判据，等价于检验平凡特征中四个未受损轨道与极点组成的五行五列矩阵。[三行两列判据的推导](https://github.com/the-omega-institute/trureturing-books/issues/1784#issuecomment-7237324584)

**平凡特征子式的零点仍可补读（`CERT`）。** 对十对轨道，区间复算各给出一个角半宽为 $3\times10^{-8}$ 弧度的角盒。每个允许的软化值在各自角盒内都有一对钟角，使上述五行五列的行列式为零。每个角盒中，两站缺失的轨道有两种选法，第三站有三种相对位置。全部六种布局在整个角盒与软化区间内仍可恢复五种荷、三个循环特征的十五条轻线，单位范数轻线的读数最小奇异值大于 $6.61\times10^{-5}$。[十个角盒与六十个读数矩阵的区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/4e80d089798d24fb8aa479521d12bba72e668052/experiments/ch39-omega-research/replay/ch39-pole-trivial-character-roots.md) · [复算函数 `verify`](https://github.com/the-omega-institute/trureturing-experiments/blob/4e80d089798d24fb8aa479521d12bba72e668052/experiments/ch39-omega-research/replay/ch39-pole-trivial-character-roots.py#L41)

**两轨道三缺站的全环面恢复（`CERT`）。** 保留极点，从一个循环轨道失去两个普通站，从另一轨道失去一个普通站。固定已知的共同双钟背景、站点基与跨荷相位参考。以五荷三个循环特征上的十五条单位范数轻线为输入基，在整个双钟环面及 $0\leq\delta\leq10^{-8}$ 上，剩余十六行读数的最小奇异值严格大于 $5\times10^{-7}$。九十个循环代表覆盖全部二百七十种布局。交换两个空间坐标并取复共轭，会同时反转两个钟角并把软化的三条辐边移到反射轨道。两种软化共用一个误差界，因此只需复算半个环面。每个角盒用同一近似左逆核对全部三次 Bernstein 控制矩阵，再扣除插值、舍入和轻线投影误差。[反射推导、区间复算与覆盖记录](https://github.com/the-omega-institute/trureturing-experiments/blob/9cf2a32c4301fc2cf079e70c8afb0af1acb3dbb8/experiments/ch39-omega-research/replay/ch39-pole-two-orbit-torus.md)

**三条辐边分别软化时的恢复（`ARGUED`）。** 保持同一站点布局，令原来的三条辐边各取亏额 $d_j\in[0,D]$，其中 $D=10^{-8}$。分别改变辐边权重后，每荷的输入空间仍取最低三维轻带，并用其中任意一个标准正交基表示。固定钟角和荷 $q$，沿 $t\in[0,1]$ 从共同亏额 $D/2$ 直线移到所选的 $(d_1,d_2,d_3)$。算子导数夹在 $\pm(D/2)K_q$ 之间，$K_q$ 是三辐边的单位权星图拉普拉斯算子，范数为 $4$。前面的端点排序给出沿途统一谱隙 $g=183/200$。

记 $P_q$ 为轻带投影。统一谱隙使 $P_q$ 沿路径光滑，可用输运方程 $U'_q=(P'_qP_q-P_qP'_q)U_q$ 选取标准正交标架，使 $U_q^*U'_q=0$。设 $A_q$、$B_q$ 分别为重带算子和轻带在此标架中的矩阵。对 $H_qU_q=U_qB_q$ 求导并投到重带，得 $A_qU'_q-U'_qB_q=-(I-P_q)H'_qU_q$。分离谱的 Sylvester 范数界给出 $\|U'_q\|\le 2D/g$。积分后把五荷的标架横向拼接，再限制到十六个幸存站。由 Cauchy–Schwarz 不等式，读数算子的改变量至多为 $2\sqrt{5}D/g$。把它从共同亏额中点的证书下界扣除，得到 $5\times10^{-7}-2\sqrt{5}D/g>4.51\times10^{-7}$。改用其他标准正交基只会在输入端乘以酉矩阵，因此这个最小奇异值下界适用于全部二百七十种布局和整个双钟环面。[Sylvester 算子范数界](lean:D5/S3/HilbertOperators/DavisKahanProjector.opNorm_le_div_of_comp_sub_comp_eq)

**三个不同轨道各缺一站时的原点邻域（`CERT`）。** 保留极点，六个普通轨道中任选三个，各失去一站。整体旋转保持读数矩阵的奇异值，所以二十组轨道选择各只需检查九种相对站位。一百八十个代表覆盖全部五百四十种布局。在共同钟角满足 $|\theta_1|,|\theta_2|\leq10^{-6}$ 弧度且 $0\leq\delta\leq10^{-8}$ 时，十六个读数可恢复五荷在三个循环特征上的十五个复振幅。以单位范数轻线为输入基，最小奇异值严格大于 $1.32\times10^{-5}$。区间复算在原点检验每个矩阵的近似左逆，再用谱隙控制各循环特征的轻线随钟角与软化的变化。 [区间证书与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/baf6f85649cd36a0eede93f0b61dbf8cb83c0996/experiments/ch39-omega-research/replay/ch39-pole-three-orbit-origin.md)

利用上面的标架输运界，还可以让三条辐边分别取亏额（`ARGUED`）。在共同亏额中点固定站点限制，扣除 $2\sqrt{5}D/g$ 后，全部五百四十种布局在同一原点邻域的最小奇异值仍严格大于 $1.3151\times10^{-5}$。对下文等亏额全环面下界至少为 $4.08\times10^{-7}$ 的具体布局，同一扣除给出分别软化后的全环面下界 $3.59\times10^{-7}$。这两个估计都以每荷三维轻带的标准正交基为输入。

**三轨道各缺一站时的全环面恢复（`CERT`）。** 保留极点，六个普通轨道中任选三个，各缺一站。共同亏额 $0\le\delta\le10^{-8}$ 时，十六行读数在整个双钟环面上的最小奇异值严格大于 $3\times10^{-7}$。输入为五荷的十五条单位最低线，背景、站点基和跨荷相位参考均已知。零亏额时，交换前两个空间坐标再取复共轭把钟角反号，并把这类缺站布局送回同一类。沿两种软化配置的扰动界相同，故只需覆盖半个环面。对一百八十个循环代表的闭角盒用整数 Bernstein 控制矩阵和共同左逆检验。对三次插值留下的角行和布局，再用四次插值覆盖完整角行。两批证书合起来覆盖全部五百四十种布局。[半环面计数、余区覆盖与复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7241382082)

十六站的恢复依赖复相位。沿用上述布局和单位极点增益，固定已知共同亏额，让两枚钟角 $\theta$ 待定。各次制备及其候选拟合的系数都可以独立遍取 $\mathbb C^{15}$，输入范数不另行观测。设 $A_\theta$ 为十六站复振幅读出，$n_\theta$ 为其像的单位法向量。若每站只记录五荷相干总和的强度 $I_j$，令 $r_j=\sqrt{I_j}$，则候选角相容恰当且仅当长度 $\ell_j=|n_{\theta,j}|r_j$ 中的最大值至多占总长一半。给定一组候选复振幅 $z$，舒尔极小值将输入系数消去，给出残差 $|n_\theta^*z|$。逐站调节 $z_j$ 的相位，等于转动长度为 $\ell_j$ 的平面边。能闭合时各边和为零，出现过长边时把其余边反向排齐，最小残差便是 $\max(0,2\max_j\ell_j-\sum_j\ell_j)$。它亦是 $r$ 到候选角可实现振幅模集合的欧氏距离（手工推导）。 [舒尔极小值](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least) · [非负边长的平面闭合](lean:D5/S3/Geometry/Polygons/BalancedPlanarClosure.result)

若真角的法向量至少有三个非零分量，几乎每份自由制备都使多边形不等式严格成立。两条加权边可独立改变，第三条可补足闭合条件。任一不等式取等时，各边必共线，而这种制备的集合为零测集。对任意固定的有限制备次数，几乎每组输入的各次严格不等式都在真角的同一开邻域内成立。邻域内的每个候选角都可逐次独立拟合。在上述 540 种布局的每一种中，对每个允许的共同亏额，钟角原点处单位法向量的第三大分量模都大于 $0.1753$。轻带的谱隙与读出矩阵的满列秩使正交投影 $n_\theta n_\theta^*$ 在环面上实解析，其中对应这三个站点的对角元各不恒为零。避开它们的零集即得到上述结论成立的开满测角域。实际仪器能否形成这样的跨荷干涉，以及如何约束各次制备，仍需另外建立。 [闭合推导与原点残差核验方法](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7250405233) · [原点法向的逐布局证明](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7250702762)

若极点通道的振幅增益降为 $0<\eta\leq1$，十五个普通站的矩阵 $B$ 保持原有读数单位，极点行 $p$ 则乘以 $\eta$。对每个固定布局，把最小奇异值在整张环面及共同亏额区间上取最小，记为 $m(\eta)$。逐行缩放立即给出 $m(\eta)\geq\eta m(1)>3\times10^{-7}\eta$。降到弱增益时，最坏读数的首项系数由普通站完全看不见的输入决定。设 $c_*$ 是在上述参数域及所有满足 $\|x\|=1$、$Bx=0$ 的输入上，极点振幅 $|px|$ 的最小值，则 $m(\eta)=\eta c_*+o(\eta)$（手工推导，$c_*>0$）。把取到 $c_*$ 的盲输入代入 $\|Bx\|^2+\eta^2|px|^2$ 给出上界。反过来，任何取到 $m(\eta)$ 的单位输入在普通站的范数都至多为 $\eta c_*$，所以增益趋零时，背景与输入的任一联合极限都给出盲输入，极点振幅的极限至少为 $c_*$。这也给出首项下界。因此，在输出噪声以相同读数单位计量时，最坏的反演误差放大率渐近于 $1/(\eta c_*)$。真实仪器能否在各荷之间提供这样的相干幅度读数，仍需另外建立。

**三站缺失布局的分类（`ARGUED`）。** 保留极点时，十八个普通站的三站缺失布局中，二百七十种跨两个轨道，五百四十种跨三个轨道。它们在三条辐边各自取亏额 $d_j\in[0,10^{-8}]$ 时都能全环面恢复。以每荷三维最低轻带的标准正交基为输入，从共同亏额中点的下界扣去 $2\sqrt{5}D/g$，得到这八百一十种布局的最小奇异值统一严格大于 $2.51\times10^{-7}$。剩下六种布局各缺掉一个完整轨道。在等亏额时，每一种都有前述十五个普通站加极点的盲点，因此这六种布局在独立亏额的整个闭立方体上都不存在统一的正下界。

**固定两个外缺站，内站可沿轨道换位（区间证书，`CERT`）。** 省去外站 $(1,29,5)$ 和 $(5,29,1)$，第三个缺站可取内轨道上的任一站 $(13,13,23)$、$(13,23,13)$ 或 $(23,13,13)$。保留极点，在上述背景与输入条件下，三个布局的十六行读数在整个双钟环面及 $0\leq\delta\leq10^{-8}$ 上的最小奇异值都严格大于 $4.08\times10^{-7}$。交换后两个坐标再作一次整体三循环，会互换第一和第三种内站，固定第二种。区间复算在零亏额下利用这一对称，再分别用谱隙扣除原软化对轻线的影响。三个布局各作整体三循环，共覆盖九种物理布局。[两种换位的全环面区间证书与复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7240856990)

撤去极点后，第一和第三种内站布局各有一个发布闭角盒。对每个允许的亏额，各自盒内恰有一个秩十四盲点，极点对单位盲输入的振幅模都大于 $1.0483\times10^{-3}$。第二种内站布局有两个互不相交的闭角盒，每个允许的亏额在每盒内恰有一个秩十四盲点，极点振幅模都大于 $1.65326\times10^{-4}$。零亏额时，后两处盲点的钟角在环面上互为相反数。取盒中的角度代表，亏额为正时第二钟的两角之和比 $2\pi$ 少 $0.0430\delta$ 至 $0.0432\delta$ 弧度。反射把实际软化的三条辐边移到另一外轨道，因而正亏额下两角不再恰好相消。[第一和第三种内站的发布角盒](https://github.com/the-omega-institute/trureturing-experiments/blob/1c485355843e787bf64af78c6c21b0dffd0fbd78/experiments/ch39-omega-research/replay/ch39-five-charge-fifteen-masks.json#L179-L189) · [第二种内站的全环面证书与双角盒复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7240449523) · [第二种内站的发布角盒](https://github.com/the-omega-institute/trureturing-experiments/blob/1c485355843e787bf64af78c6c21b0dffd0fbd78/experiments/ch39-omega-research/replay/ch39-five-charge-fifteen-masks.json#L168)

**一个异轨道布局的全环面极点补读（`CERT`）。** 保留极点 $(17,17,17)$，固定省去 $(1,29,5)$、$(7,17,23)$ 与 $(13,23,13)$。给定共同双钟背景、站点基和跨荷相位参考，以五荷各三个循环特征的单位范数轻线为输入基，在整个共同双钟环面及 $0\leq\delta\leq10^{-8}$ 上，十六行读数的最小奇异值大于 $4.06\times10^{-7}$。区间复算用各角盒内的共同近似左逆控制读数，再用谱隙计入各轻线随软化的变化。交换后两个坐标并计入整体三循环，同一界共覆盖六种物理布局。若撤去原布局的极点，每个允许亏额在发布的同一个角盒内都恰有一个秩十四盲点，单位盲输入在极点的振幅模大于 $0.0010321$。 [全环面区间证书与复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7239455711) · [发布的盲点角盒](https://github.com/the-omega-institute/trureturing-experiments/blob/1c485355843e787bf64af78c6c21b0dffd0fbd78/experiments/ch39-omega-research/replay/ch39-five-charge-fifteen-masks.json#L834)

**三个不同轨道的盲点与极点补读（`CERT`）。** 固定失去 $(1,29,5)$、$(7,17,23)$ 与 $(23,13,13)$。以 $(0.070570416068505,6.012461310014705)$ 弧度为中心，两钟角的半宽各为 $10^{-8}$ 弧度。在每个 $0\le\delta\le10^{-8}$ 下，盒内恰有一对钟角使十五个幸存普通站的读数矩阵秩为十四。保留极点后，这个布局及其余异轨道三缺站布局在整盒内均可恢复，最小奇异值大于 $2.5\times10^{-6}$。在同一失站布局的已发表盲点角盒中，十五个普通读数也恰有一个盲点，而保留极点后，全部异轨道布局在该盒内的最小奇异值大于 $5.9\times10^{-4}$。两个角盒互不相交。区间复算用 Schur 补的压缩映射隔离普通站盲点，再用轻线的谱扰动界把十六行矩阵的格心下界传到整盒。 [已发表角盒](https://github.com/the-omega-institute/trureturing-experiments/blob/1c485355843e787bf64af78c6c21b0dffd0fbd78/experiments/ch39-omega-research/replay/ch39-five-charge-fifteen-masks.json#L879) · [两盒的推导与 Arb 复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7238582634)

**固定三缺站布局的全环面恢复（`CERT`）。** 保留极点，固定失去 $(1,29,5)$、$(7,17,23)$ 与 $(23,13,13)$。在整个共同双钟环面及 $0\leq\delta\leq10^{-8}$ 内，十六个读数的最小奇异值严格大于 $2.9\times10^{-7}$，输入基取五荷三个循环特征的单位范数轻线。因此，无论普通站在何处相消，极点都能补足这一布局的读数。区间复算先用三角多项式近似轻线，再在每个角盒用同一个左逆候选控制插值矩阵，最后扣除插值、舍入和谱投影误差。三个缺站一起循环轮换时下界相同。[全环面区间证书与复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7238769348)

若两个中轨道各缺一站，极点也能补读。固定省去 $(1,29,5)$、$(7,17,23)$ 与 $(17,7,23)$，保留极点，以同样的十五条单位范数轻线为输入基。整个共同双钟环面及 $0\leq\delta\leq10^{-8}$ 上，十六行读数的最小奇异值严格大于 $4.06\times10^{-7}$（区间证书，`CERT`）。交换后两个坐标，再对两组缺站分别作整体三循环，同一界覆盖六种布局。零亏额下由反射与复共轭传递读数界，随后沿实际辐边从零亏额输运轻带。三条辐边各取 $[0,10^{-8}]$ 内的亏额时，沿此路径的算子导数仍可减去标量，使其范数至多为 $2D$，所以在每荷三维轻带的标准正交基下，同一个全域下界仍成立（`ARGUED`）。若撤去极点，两组布局对每个共同亏额都在各自的发布闭盒内恰有一个秩十四盲点。极点在单位盲输入上的振幅模均大于 $8.117\times10^{-4}$。[区间证书与输运推导](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7241370196) · [原布局角盒](https://github.com/the-omega-institute/trureturing-experiments/blob/1c485355843e787bf64af78c6c21b0dffd0fbd78/experiments/ch39-omega-research/replay/ch39-five-charge-fifteen-masks.json#L941) · [反射布局角盒](https://github.com/the-omega-institute/trureturing-experiments/blob/1c485355843e787bf64af78c6c21b0dffd0fbd78/experiments/ch39-omega-research/replay/ch39-five-charge-fifteen-masks.json#L612)

这套补读也适用于两个外轨道同时丢站。固定省去互为反射、分属不同循环轨道的 $(1,29,5)$ 和 $(1,5,29)$，第三个缺站可取内轨道上的任一站 $(13,13,23)$、$(13,23,13)$ 或 $(23,13,13)$。保留极点，以同样的十五条单位范数轻线为输入基，十六行读数在整个共同双钟环面及 $0\leq\delta\leq10^{-8}$ 上的最小奇异值都严格大于 $4.06\times10^{-7}$（区间证书，`CERT`）。交换后两个坐标时，前两个内站互换，第三个内站固定。再作整体三循环，一共覆盖九种布局。[反射互换布局的全环面证书](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7240088601) · [反射固定布局的全环面证书](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7240268268)

撤去极点后，内站缺在 $(13,13,23)$ 时，每个允许亏额在发布闭角盒内恰有一个秩十四盲点，单位盲输入在极点的振幅模大于 $3.394\times10^{-4}$。内站缺在 $(23,13,13)$ 时，两个互不相交的闭角盒内各恰有一个秩十四盲点，极点对单位盲输入的振幅模都大于 $4.1685\times10^{-4}$。零亏额时，后两处盲点的钟角在环面上互为相反数。亏额为正时，取两个角盒中的角度代表，第二钟的角度之和比 $2\pi$ 少 $0.04645\delta$ 至 $0.04647\delta$ 弧度。这个偏移来自实际软化的三条辐边在反射下移到另一外轨道。[第一种内站的发布角盒](https://github.com/the-omega-institute/trureturing-experiments/blob/1c485355843e787bf64af78c6c21b0dffd0fbd78/experiments/ch39-omega-research/replay/ch39-five-charge-fifteen-masks.json#L64) · [双角盒与软化偏移的区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7240268268)

如果把第二个外缺站移到 $(29,1,5)$，内轨道的三个位置仍可任选。固定省去 $(1,29,5)$、$(29,1,5)$，再省去 $(13,13,23)$、$(13,23,13)$ 或 $(23,13,13)$。保留极点时，在同样的背景与输入条件下，十六行读数在整个共同双钟环面及 $0\leq\delta\leq10^{-8}$ 上的最小奇异值严格大于 $4.06\times10^{-7}$（区间证书，`CERT`）。整体三循环给出九种布局。交换前两个坐标互换后两种内缺站。零亏额下，这一反射配合复共轭可传递全域界，再对两种布局分别计入实际软化的轻线位移。[九种布局的全环面区间证书](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7241146723)

内缺站为 $(13,13,23)$ 时已有更强的全域下界 $4.08\times10^{-7}$。撤去极点后，每个允许亏额在两个不相交的闭角盒内各有一个秩十四盲点。在这两处，单位盲输入的极点振幅模均大于 $3.4227\times10^{-4}$。零亏额时，两处角对在环面上互为相反数。正亏额时，取盒中的角度代表，第一钟角之和比 $2\pi$ 多 $0.04037\delta$ 至 $0.04041\delta$ 弧度，第二钟角之和比 $2\pi$ 少 $0.06319\delta$ 至 $0.06323\delta$ 弧度。[发布的盲点角盒](https://github.com/the-omega-institute/trureturing-experiments/blob/1c485355843e787bf64af78c6c21b0dffd0fbd78/experiments/ch39-omega-research/replay/ch39-five-charge-fifteen-masks.json#L335) · [全环面、双盲点与角度漂移的区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7240613830)

内缺站为 $(13,23,13)$ 或 $(23,13,13)$ 时，撤去极点后，每个允许亏额在各自的发布闭角盒内也恰有一个秩十四盲点。在这两处，单位盲输入的极点振幅模均大于 $0.00159328$。 [第一处发布角盒](https://github.com/the-omega-institute/trureturing-experiments/blob/1c485355843e787bf64af78c6c21b0dffd0fbd78/experiments/ch39-omega-research/replay/ch39-five-charge-fifteen-masks.json#L345) · [第二处发布角盒](https://github.com/the-omega-institute/trureturing-experiments/blob/1c485355843e787bf64af78c6c21b0dffd0fbd78/experiments/ch39-omega-research/replay/ch39-five-charge-fifteen-masks.json#L324)

全环面固定读出至少需要十六站。从十九站中无论选哪十五站，对每个允许的软化值，都有一对共同钟角使某个非零输入完全相消。全部 $3876$ 种布局按旋转分为 $1296$ 类。其中 $36$ 类省去了一个完整轨道，继承极点方案的盲点，其余 $1260$ 类各有一个经过区间检验的盲点角盒。 [固定布局的盲点角盒](https://github.com/the-omega-institute/trureturing-experiments/blob/1c485355843e787bf64af78c6c21b0dffd0fbd78/experiments/ch39-omega-research/replay/ch39-five-charge-fifteen-masks.md)

如果某个站仍给出读数，错误的位置和复振幅却均未知，固定站集就需要十八站（手工推导，`ARGUED`）。唯一可行的十八站布局是六个完整普通轨道。设 $A_S$ 为固定站集 $S$ 的相干读出。两种轻态各容许一个错站时，它们的干净读数之差至多可由两个坐标上的错误抵消。反过来，若非零输入的读数只落在两个站上，可把这两个坐标分别归给两组读数的单站错误，得到同一份记录。因此，任意删去两行后仍满列秩，恰好保证能纠正一处未知位置的任意错误。十七站删去两站后只剩十五站，必有盲点。十八个普通站删去任意两站仍有上述全域下界。若十八站中包含极点，唯一未安装的普通站所属轨道还剩两站，删去这两行就留下五个完整轨道和极点，仍有整轨道缺失的盲点。若必须保留极点，读齐十九站足够，因为任删两站仍至少保留十六个普通站。

在十八个普通站上，逐一假设某站出错，在其余站做最小二乘，取残差最小的拟合。若错站之外的噪声欧氏范数至多为 $\varepsilon$，真态与所选拟合在双方都保留的至少十六站上相差至多 $2\varepsilon$。由任意两普通站缺失时的奇异值下界，轻态系数的误差至多为 $4\times10^{10}\varepsilon$。这个界以已知的共同双钟和亏额、同一跨荷相位参考及复振幅读数为前提。

**十五个普通读数的第二个盲点。** 撤去极点，并从三个不同普通轨道各省一站。在上述已知背景与跨荷相位参考下，每个共同亏额 $0\leq\delta\leq10^{-8}$ 都使每个固定布局至少有两个秩十四盲点。对 $540$ 种布局的 $180$ 个旋转代表，区间复算核实各自发布闭盒内恰有一个简单盲点（`CERT`）。盒外至少还有一个盲点（`ARGUED`）。在零亏额下，把钟边汇入轨道与余块之间的耦合连续关掉，门槛处的标量 Schur 补始终为正，隔离的最低线便接到一条与钟角无关的线。再沿实际软化路径输运，可在整个环面上光滑、周期地选取十五条轻线的单位向量。这样，十五行读数的行列式是一个全局复函数。它在简单根的盒边界绕零一周。若盒外处处非零，行列式的相位微分在余下环面上的边界积分必须为零，故盒外还须有零点。任意补回一个普通站即恢复满秩，所以两处都只漏掉一条复直线。 [谱隙、区间复算与绕数推导](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7241547073)

这个简单盲点还决定了其角盒内的弱增益精度。设 $c_D(\delta)$ 为极点在该角盒唯一单位盲方向上的响应模，把极点振幅增益调至 $\eta$。手工推导给出盒内最坏读数 $m_D$ 的界 $\eta c_D/\sqrt{1+L^2\eta^2}\le m_D\le\eta c_D$，其中有限的 $L$ 可对这些代表及共同亏额 $0\le\delta\le10^{-8}$ 一致选取。原因是证书中的收缩把角度到盲点的距离控制在普通站残差的常数倍内，而其余十四个方向在盲点仍有正的奇异值下界。因此盒内一阶近似的误差至多为三次量。全环面还须控制盒外的盲方向。 [盒内误差界的推导与适用范围](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7248288918) 192 位区间计算将这批盲线中的最弱极点响应缩小到两个旋转代表。对每个允许的共同亏额，它在 $9.133\times10^{-6}$ 与 $9.193\times10^{-6}$ 之间，其余 178 个代表的响应均超过 $1.59\times10^{-4}$。 [区间包围与复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7248375459) 零亏额时，交换第二、第三坐标并取复共轭，使两个代表的极点响应严格相等。对每个正的允许亏额，原表掩码 $[1,14,15,18]$ 的响应严格小于 $[0,13,14,18]$ 的响应，以 $c_A,c_B$ 分别记 $[0,13,14,18]$ 和 $[1,14,15,18]$ 的响应，则 $3.54\times10^{-5}\delta<c_A-c_B<5.12\times10^{-5}\delta$。因此在正共同亏额下，已认证角盒中的最弱盲线属于同一个旋转类。 [反射与移动盲线的导数](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7248587702)

整个钟角环面上的最坏读数更低。原表掩码 $[0,8,10,14]$ 在另一个闭盒中有简单盲点。对每个共同亏额 $0\le\delta\le10^{-8}$，其单位盲输入的极点响应严格小于 $3.112\times10^{-6}$（区间证书）。因此当 $0<\eta\le2.7\times10^{-13}$ 时，全域最小读数严格小于原表每个布局在自身角盒内的最小读数。固定亏额后，在上述 540 个布局和全部钟角上取极小值。$\eta\downarrow0$ 时，全域最小读数与 $\eta$ 的比值趋于所有单位盲输入中的最小极点响应模。其精确值仍待确定。 [盒外盲点与全域极小值](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7248753908)

有限增益还能通过改变输入进一步降低最坏读数。记全域单位盲输入的最小极点响应模为 $c(\delta)$，全域十六站最小读数为 $m(\eta,\delta)$。整个钟角环面上的区间证书给出极点行范数 $\|p\|>0.467$。在盲输入上叠加极点行共轭转置 $p^*$ 在该输入正交补上的分量并选择相消的符号，对 $\eta>0$ 可得 $m(\eta,\delta)<\eta c(\delta)/\sqrt{1+0.04\eta^2}$。当 $\eta\to\infty$ 时，最小读数单调收敛到极点响应为零的单位输入中最小的普通站读数，该极限小于 $4.79c(\delta)$。 [极点行的全域下界与有限增益](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7248952496) 一个极点读数严格为零的试输入说明该极限严格小于 $5.434\times10^{-6}$。当 $\eta\ge50$ 时，最小读数已超过这一极限的 $99.5\%$。 [零极点试输入](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7249076824) · [强增益收敛界](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7249009404)

固定共同亏额 $\delta$，记 $d=d(\delta)$ 为强增益极限，$B$ 为普通站矩阵，$p$ 为极点行，$e=p^*/\|p\|$。在全部 540 个布局和整个双钟环面上，取满足 $pu=0$、$\|u\|=1$、$\|Bu\|=d$ 的方向。将带权读数限制到 $u,e$ 张成的平面，得 $\lim_{\eta\to\infty}\eta^2(d^2-m(\eta,\delta)^2)=K(\delta)$，其中 $K(\delta)$ 是这些受限极小方向上 $|\langle Bu,Be\rangle|^2/\|p\|^2$ 的最大值。全域系数满足 $K(\delta)\ge0$。它若为正，最小读数在任一有限增益下都严格低于 $d$。固定上述试输入的布局与钟角，则在整个亏额区间内，相应的局部系数介于 $9.02\times10^{-11}$ 与 $9.05\times10^{-11}$ 之间。全域系数的数值与正性仍待确定。 [饱和系数、有限增益判据与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7249388689)

固定十九站五荷模型中的两组布局。原布局 $A$ 的掩码为 $[0,8,10,14]$，钟角为 $(6.212359569737882,0.27076340011703853)$ 弧度。交换第二、第三空间坐标得到掩码为 $[1,8,9,14]$ 的布局 $B$，并把两只钟的角度取反。掩码 $A$ 包含极点 $(17,17,17)$ 和 $(1,5,29)$、$(7,23,17)$、$(23,13,13)$ 三站。掩码 $B$ 取这四站的反射。以各自补集取十五条普通行 $O_i$，再把极点行 $p_i$ 按增益 $\eta$ 加回。十五列取五荷与三个循环特征各自的单位最低本征线，共用站点相位参考。两组都只把极点连到 $(1,5,29)$ 的循环轨道的三条原边权从 $1$ 降为 $1-\delta$。记 $m_i$ 为单位输入的最小加权读数。 [十九站矩阵构造](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7238582634) · [布局、钟角与归一化](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7249631107)

零亏额时，反酉对称给出每个增益上的 $m_A=m_B$。对每个 $0<\delta\le10^{-8}$，$m_B$ 在 $\eta=2.30$ 时较低，在 $\eta=2.40$ 时较高。两者在全部有限非负增益中恰交一次，交叉增益 $\eta_*(\delta)$ 位于 $(2.30,2.40)$。反射布局的读数在交叉点左侧较低，右侧较高（手工推导与向外区间证书，`ARGUED` / `CERT`）。两个固定增益各用 $640$ 个闭亏额格，给出 $\partial_\delta(m_B-m_A)$ 在 $\eta=2.30$ 时小于 $-5.29\times10^{-7}$，在 $\eta=2.40$ 时大于 $1.88\times10^{-7}$，从零亏额积分即得换序。 [端点换序证书](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7249631107) · [唯一性交叉证书](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7249889163)

写 $t=\eta^2$、$x=\lambda-c$，其中 $\lambda=m_i^2$、$c=1.6\times10^{-11}$。令 $q_i$ 为 $O_i^*O_i$ 的移位特征多项式，秩一项 $t p_i^*p_i$ 使特征式成为 $P_i=q_i+t r_i$，其中 $r_i=P_i|_{t=1}-q_i$。强增益谱窗使用投影 $I-ee^*$，其中 $e=p_A^*/\|p_A\|$，这是《OMEGA 数学》§4.3.1 射线投影在复列空间中的形式。消去 $t$ 得 $E=q_A r_B-q_B r_A$，零亏额时 $E=0$。证书在 $192$ 个闭亏额格上包围谱窗，并在 $\lambda\in[1.8,30]\times10^{-12}$ 验证 $\partial_\delta\partial_x E<0$。在 $\lambda=1.1\times10^{-11}$ 与 $2.55\times10^{-11}$，$\partial_\delta E$ 分别大于 $1.24\times10^{-82}$ 和小于 $-1.98\times10^{-83}$。从零亏额积分后，$E$ 在谱窗严格递减，唯一的零点落在 $\lambda\in[1.1,2.55]\times10^{-11}$，且 $r_A<0$ 固定了唯一的 $t=-q_A/r_A$。 [《OMEGA 数学》§4.3.1](https://github.com/the-omega-institute/trureturing-books/blob/50c32cb4df6402ff863d8cc0a7cbcad62e75164f/books/omega-math/zh/ch04-heaps-and-lie-triple-curvature.md#L183) · [谱窗和闭格消元](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7249889163)

亏额趋于零时，交叉增益趋于 $2.352813740129\ldots$。在 $\delta=5\times10^{-9}$ 和 $10^{-8}$ 两个数值样点，交叉增益分别约为 $2.352813952$ 和 $2.352814163$。 [极限增益](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7249677845) · [两个正亏额的数值](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7249745670)

交叉点处的斜率差由两个简单特征根求导得到，撇号表示 $x$ 导数。

$$
\partial_\eta(m_B^2-m_A^2)=-\frac{2\eta E_x}{P'_A P'_B}.
$$

在上述谱窗的 $192$ 个闭亏额格上，$-\partial_\delta\partial_x E$ 的向外包络为 $[2.5339,4.1559]\times10^{-71}$。在 $\lambda\in[1.1,2.55]\times10^{-11}$、$\eta\in[2.30,2.40]$ 及同一组闭格上，两个 $P'_i$ 均落在 $[6.0403,6.3759]\times10^{-31}$。在固定 $x$ 处从 $E_x(x,0)=0$ 积分，并将这些包络代入上式，得到对每个 $0<\delta\le10^{-8}$，交叉处的斜率差严格介于 $2.8\times10^{-10}\delta$ 与 $5.5\times10^{-10}\delta$ 之间（`ARGUED` / `CERT`）。这一交叉及斜率界适用于这两组固定布局和钟角。 [闭格斜率证书](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7249916981) · [十九站原始输入与完整复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7250258749)

让布局 $A$ 的两只钟各自偏离基准角度至多 $2\times10^{-14}$ 弧度，并把调整后两角的相反数分别用作布局 $B$ 的钟角。对每组这样的配对钟角，以及原三条星边上的每个共同亏额 $0<\delta\le10^{-8}$，两布局的最小读数在全部有限非负增益中仍恰交一次，交叉增益落在 $(2.30,2.40)$ 内。 [配对钟角的区间证明](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7250282674)

回到两组基准钟角。若原来的三条星形边和它们的三条镜像边分别有亏额 $a,b$，反射会交换这两组亏额。$a=b$ 时，两种布局在每个增益上的最小读数都相等。若 $a,b$ 非负且不相等，且 $0<a+b\le10^{-10}$，整条非负增益轴上恰有一次交叉，交叉增益介于 $2.30$ 与 $2.40$ 之间。 [双星边全区间证书](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7250518529)记零亏额极限为 $\eta_0$，则交叉增益等于 $\eta_0+\kappa(a+b)+O((a+b)^2)$，其中 $42.288587<\kappa<42.288589$。在上述范围内固定总亏额，比较两种均不平衡的分配，$|a-b|$ 越大，唯一交叉增益越低。 [总亏额的一阶位移](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7250238141) · [分配效应的二阶符号](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7250359664) · [整个亏额三角形上的排序证明](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7250529528) 总亏额为 $10^{-10}$ 时，将三比一的分配改为全部亏额集中于第一组星边，交叉增益降低约 $2.662\times10^{-18}$。 [位移界与直接读数](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7250577520)

这些读数也能反推出两组亏额。沿用基准钟角和前述读数归一化，设 $a,b\ge 0$ 且 $a+b\le 10^{-10}$。在增益 $2.30$ 和 $2.40$ 各取布局 $B$ 与布局 $A$ 的最小读数平方之差 $m_B^2-m_A^2$。当 $a\ne b$ 时，这两个有符号差唯一确定有序对 $(a,b)$。平衡线上的差都为零。 [两增益的差分辨识](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7250696822) 若在增益 $2.30$ 分别保留布局 $A$ 和 $B$ 在同一已知绝对尺度下的最小读数平方，就能在整个亏额三角形上恢复有序对，包括平衡线。两组参数之差的无穷范数至多是其预测平方读数之差的无穷范数的 $4.59\times10^{10}$ 倍。 [单增益绝对读数与误差界](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7250724728) 若三项观测共用已知乘法刻度，每项最小读数的平方上再加同一未知实零点，则在增益 $2.30$ 测布局 $A,B$，再在 $2.40$ 测布局 $A$，便能在整个闭三角形上唯一确定有序亏额和零点，包括平衡线和边界。任取两个预先固定的连续标量读数，总有两组不同的亏额能借助各自的公共零点得到相同的数据。 [公共零点与最少读数](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7250818033) 若读数的正比例和零点均为未知公共参数，还需在增益 $2.00$ 补测布局 $A$。布局 $A$ 在 $2.40$ 与 $2.30$ 的读数之差恒正，用它归一化另外两个差，就能在同一闭三角形上恢复两组亏额，再求比例和零点。任意三项预先固定的连续标量读数都不能在整个三角形上做到这一点。 [四项读数及其最小性](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7250948798) 精确辨识对观测精度的要求很高。在平衡线 $a=b$ 上，用第一组经过校准后在增益 $2.40$ 与 $2.00$ 的平方读数之差作单位。公共正比例和零点都可调整时，两组预测各自允许约 $8.68547\times10^{-14}$ 的逐项误差便达到端点 $a+b=0$ 与 $a+b=10^{-10}$ 的相容门槛。平衡线上其余参数对所需的误差均不超过这个门槛。 [平衡线的精确误差界](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7251164797) 固定零亏额模型的刻度与零点，在这一误差限下甚至有同一组四项观测，同时与整条平衡线相容，每个候选模型各用一对校准参数。 [共用观测的构造](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7251261994)

极点增益也可能要由读数本身校准。先固定已知的钟角和共同亏额，写 $B$ 为普通站矩阵，$p$ 为未加权极点行，$A_g=(B;gp)$ 为候选增益 $g>0$ 下的读出矩阵。轻态 $x$ 的振幅和范数均未知。若 $B$ 可逆，普通站先确定 $x$，再由极点读数除以 $px$ 求出真增益 $\eta$，前提是 $px\ne0$。在普通站的盲点，取 $Bv=0$、$pv\ne0$，任何候选增益 $g$ 都可以把轻态改为 $x+(\eta/g-1)(px/pv)v$，逐站复现同一组读数。

辨别两个增益时，允许候选轻态自由拟合。在同一读数单位下，从真数据 $A_\eta x$ 到候选读出空间的最短距离是

$$
\min_{x'}\|A_\eta x-A_gx'\|
=|\eta-g|\,|px|\,
\frac{|\det B|}{\sqrt{\det(A_g^*A_g)}} .
$$

增益差只直接改变极点坐标。对轻态作舒尔消元，便只剩这个坐标在候选读出空间正交补上的投影。该投影长度的平方是把极点单位列加入 $A_g$ 后的格拉姆行列式除以 $\det(A_g^*A_g)$，展开新增列即得上式。固定正增益，在简单盲点附近，这个几何因子随到盲点的角距离线性趋零。补回任意一个普通站后，任意两缺站的下界保证普通读数在整个环面上先独立确定轻态，因而只要 $px\ne0$ 就能校准增益（手工推导）。[分块舒尔补极小值](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least)

若增益已校准，但钟角要从同一次读数中求出，固定钟角的反演就成了联合反演问题。把已知增益吸收到极点行，写 $A_\theta=(B_\theta;p_\theta)$，普通站在前，极点在末。对一组读数 $y$，每个相容角对都给出唯一的轻态系数。由于 $A_\theta$ 满列秩，相容条件恰为 $f_y(\theta)=\det[A_\theta,y]=0$。把 $y$ 取为普通站全零、极点为一，按末列展开就得 $f_y=\det B_\theta$。每个普通站盲点都能产生这组极点数据，只须把盲输入除以它的极点振幅。

在一个简单盲点，$f_y$ 对两枚钟角的实雅可比可逆。邻近的读数于是能在该处唯一恢复钟角和轻态。不过，整张环面上总还有另一个相容解。若圆外再无零点，环面挖去局部解的小圆盘后，边界绕数应为零，与简单根的单位绕数矛盾。因此上述每种三轨道各缺一站的布局都存在一整个开集的读数，允许局部联合反演，同时具有全环面歧义（手工推导，`ARGUED`）。若两枚钟由同一个实际零点的纵坐标驱动，还须另查这条轨道是否经过同一读数的多个相容角对。 [联合反演与绕数推导](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7248502955)

固定钟角、让极点振幅增益 $g>0$ 待定时，已知制备范数会约束盲点处的反演。设 $v$ 为普通站矩阵 $B$ 的单位盲向量。十五个普通读数确定 $u\perp v$，保留极点满秩给出 $pv\ne0$。记 $t=1/g$、$q=y_{\mathrm{pole}}/(pv)$、$a=pu/(pv)$，候选轻态就是 $u+(tq-a)v$。已知范数 $R$ 时，须有 $\|u\|^2+|tq-a|^2=R^2$。若极点读数非零，这是中心为 $h=\operatorname{Re}(a/q)$ 的实二次方程，至多给出两个正增益。 若极点读数为零，则在已知范数与数据相容时，所有正增益都给出同一候选轻态。

两个解确实可以出现。极点行的伴随 $p^*$ 经全普通站合成后，在同一循环轨道内的读数恒定。各轨道都有幸存站，十八普通站矩阵又满列秩，故 $Bp^*\ne0$，极点必能读到某个 $w\perp v$。取 $v,w$ 为单位向量，相位使 $pv,pw$ 均为正。沿 $v$ 反射只翻转盲方向的分量，保留普通读数和范数。对任意两个不同的正增益 $g_1,g_2$，取反射前的两个分量之比为 $\bigl[(g_2-g_1)/(g_2+g_1)\bigr]pw/(pv)$（盲分量除以 $w$ 分量），反射前后连加权极点读数也相同。若两次范数已知的制备各有非零极点读数，且给出不同的 $h$，将两个关于 $t$ 的首一二次式相减，就能唯一求出共享增益（手工推导，`ARGUED`）。

若允许依据已知背景换站，也可以用十五个普通站避开盲点。在十八个非极点站中选行列式模最大的十五行，另三行在此基底中的每个系数模至多为一，所以所选读数的最小奇异值大于 $4\times10^{-5}/\sqrt{46}$。十四个复读数无法确定十五个独立复振幅。[按背景选站的界](https://github.com/the-omega-institute/trureturing-experiments/blob/1c485355843e787bf64af78c6c21b0dffd0fbd78/experiments/ch39-omega-research/replay/ch39-five-charge-fifteen-masks.md)

若共同钟角落在指定相位窗内，也可以固定十五站。撤去极点 $(17,17,17)$ 与普通站 $(1,29,5)$、$(7,17,23)$、$(17,7,23)$。给定共同双钟背景、站点基和跨荷相位参考，以五荷三个循环特征的十五条单位最低线为输入。以 $2\pi/1024$ 弧度为角单位，闭矩形 $[981,1006]\times[911,942]$ 和 $[113,126]\times[99,109]$ 都允许固定站位。对每个共同亏额 $0\leq\delta\leq10^{-8}$，十五站读数的最小奇异值分别严格大于 $3.50\times10^{-7}$ 和 $1.84\times10^{-5}$（CERT）。第二个窗内，在零亏额与物理角对 $(2\pi/16384)(1949,1645)$ 处，有一个输入的输出与输入范数之比小于 $2.153\times10^{-5}$，给出该窗最坏读数的上界。正定块的舒尔极小值用于隔开最低线与其余谱。闭格检验把近似读数矩阵的逆尺度分摊到左右奇异方向，再扣除插值、舍入和谱投影误差，并把下界换算到单位最低线。若希望保持站位而不限制钟角，可以保留极点并采用下面的十六站构造。[舒尔极小值](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least) · [第一相位窗的区间证书](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7242812282) · [第二相位窗与单点复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7243428062)

固定站位的相位窗也能容纳三条辐边分别软化。沿用同一布局与角单位，在闭矩形 $[984,990]\times[641,646]$ 内，对每个共同亏额 $0\leq\delta\leq10^{-8}$，最小奇异值关于角对的最小值严格介于 $2.800\times10^{-5}$ 和 $2.846\times10^{-5}$。舒尔极小值给出全窗下界，角对 $(986.4,643.375)$ 处的零亏额单位轻线读出沿亏额输运后给出上界。三条原软化辐边的亏额各自取 $[0,1.4\times10^{-5}]$ 中任意值时，以每荷最低三维谱子空间的标准正交基为输入，整个窗内的最小奇异值仍严格大于 $10^{-6}$（区间证书与手工推导）。轻带的移动由辐边扰动在轻谱与重谱之间的块控制。用零亏额的三循环对称性，只需在各角格中心检查分别涉及一条、两条和三条辐边的扰动算子，再用角度扰动界覆盖闭格，用凸性覆盖整个亏额立方。 [舒尔余量、谱带输运与复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7244393778)

同一十五站布局在闭矩形 $[521,527]\times[985,1001]$ 内也能稳定读出，角单位仍为 $2\pi/1024$ 弧度。在该窗与全部允许共同亏额上，最坏的最小奇异值严格介于 $5.20\times10^{-5}$ 与 $5.450\times10^{-5}$（`CERT`）。下界来自缩放插值矩阵的厄米部分。十四个方向给出正定主块，消去它们之后，最弱方向的舒尔余项仍为正，从而给出读数的统一扰动余量。上界则由零亏额、角对 $(2\pi/4096)(2099,3962)$ 处的一个输入范数商给出。在较窄的闭矩形 $[203,208]\times[810,812]$ 内，对每个允许的共同亏额，最小奇异值关于角对的最小值严格介于 $1.007\times10^{-4}$ 和 $1.009\times10^{-4}$（区间证书与手工推导）。开内窗 $(205,206)\times(810.75,811.5)$ 以外的窗内读数严格大于 $1.015\times10^{-4}$。因此整窗都可稳定反演，而误差放大最强的角对都落在开内窗内。 [推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7243582387) · [内外界与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7245715982)

三条辐边也可以分别软化。在闭窗 $[306,316]\times[423,425]$ 内，角单位仍为 $2\pi/1024$ 弧度。三条原辐边分别取 $[0,7.5\times10^{-5}]$ 内的亏额时，以每荷最低三维谱带的标准正交基作输入，十五站读出的最小奇异值严格大于 $2.7\times10^{-6}$（`CERT`）。共同亏额 $0\leq\delta\leq10^{-8}$ 时，窗内最小奇异值的极小值严格介于 $6.10\times10^{-5}$ 与 $6.128\times10^{-5}$，全部极小点均位于开内窗 $(309,312)\times(423.5,424.5)$。分别软化的估计只计入把轻带推向重谱的扰动分量。对每种辐边子集先合计五荷的标架变化，再用凸组合覆盖连续亏额。 [舒尔下界、带间耦合与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7245422524)

要判断误差放大最强的相位是否在窗内，可将外缘的读出下界与一个内点的上界比较。沿用同一十五站布局和角单位，在闭矩形 $[100,105]\times[979,985]$ 内，对每个允许的共同亏额，最小奇异值关于角对的最小值严格介于 $5.38\times10^{-5}$ 和 $5.416\times10^{-5}$（`CERT` 与手工推导）。在开子窗 $(101,104)\times(980,984)$ 以外，窗内各点的最小奇异值都严格大于 $5.82\times10^{-5}$。因此最易放大读数误差的角对都在开子窗内。舒尔极小值给出整窗与外缘的下界，删站前用局部 Bernstein 控制点换算到单位轻线。在内部角对 $(102.924,981.888)$ 直接计算零亏额的输入范数商，再沿亏额输运轻带标架，给出每个亏额的上界。 [外缘下界、内部见证与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7244211163)

这一比较在外缘与内点读数很接近时仍可使用。沿用同一布局和角单位，在闭窗 $[499,501]\times[28,33]$ 中，对每个共同亏额 $0\leq\delta\leq10^{-8}$，最小奇异值在全窗严格大于 $1.179\times10^{-4}$。沿四条边分别用舒尔极小值检验一维 Bernstein 插值，再按单位轻线扣除误差。由整组三条辐边在轻重谱带间的实际耦合，奇异值因共同软化的移动小于 $6.106\times10^{-9}$。计入这个余量后，四条边的下界仍高于 $1.180825\times10^{-4}$，而内点 $(499.1,32.85)$ 的范数商上界低于该值。故全窗最弱的读出均在内部取得（区间证书与手工推导）。 [《OMEGA 数学》§12.3](https://github.com/the-omega-institute/trureturing-books/blob/b3517680495c854f2cb34aa68953c449ae39c07f/books/omega-math/zh/ch12-algebraic-extensions-and-schur-positivity.md#thm-ch12-schur-minimum) · [四边、内点与谱带输运的复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7246026217)

外缘比较与局部曲率合起来，可以确定窗内最易放大读数误差的唯一角对。沿用同一十五站布局和角单位，在闭窗 $[499,501]\times[28,33]$ 内，每个共同亏额 $0\le\delta\le10^{-8}$ 都给出唯一的全窗极小点（区间证书与手工推导）。它位于以 $(499.1073005345,32.8259933968)$ 为中心、沿 $(1,-3)$ 和 $(3,1)$ 的参数半宽分别为 $3\times10^{-8}$、$5\times10^{-9}$ 的闭平行四边形内。先把盒外下界与内点范数商比较，把全窗极小值的位置限制在开盒 $(499.03125,499.1875)\times(32.625,33)$ 内。按[舒尔极小值](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least)从移位 Gram 矩阵 $A^*A-\lambda I$ 消去十四个正定方向，剩下的标量方程确定最小奇异值的平方。区间梯度检验把可能的驻点收入一个凸邻域，在那里正定的二角 Hessian 保证驻点至多一个。 [闭格定位与局部证书](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7246195597) · [梯度排除与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7246861895)

这一定位方法也适用于读出余量更小的闭窗 $[515,523]\times[194,206]$。对每个共同亏额 $0\leq\delta\leq10^{-8}$，窗内最小奇异值的极小值严格介于 $3.298\times10^{-5}$ 和 $3.311\times10^{-5}$。开内窗 $(517,521)\times(197,203)$ 之外的最小奇异值严格大于 $4.097\times10^{-5}$，因此所有极小点都在开内窗内（`CERT`）。固定窗内一点，沿共同亏额输运单位轻线的标架，所得范数商上界在整个亏额区间内都低于外侧下界。 [闭窗下界、定点范数商与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7245212078)

相位窗内最弱的读出可以出现在内部。沿用同一十五站布局和角单位，在闭矩形 $[100,105]\times[979,985]$ 内，对每个允许的共同亏额，最小奇异值关于角对的最小值严格介于 $5.38\times10^{-5}$ 和 $5.416\times10^{-5}$，而开内窗 $(101,104)\times(980,984)$ 外的读出严格大于 $5.82\times10^{-5}$。在闭矩形 $[327,329]\times[943,950]$ 内，相应的逐亏额极小值严格介于 $4.660\times10^{-5}$ 和 $4.680\times10^{-5}$，而开内窗 $(327.75,328.25)\times(945,947)$ 外的读出严格大于 $4.777\times10^{-5}$。两个窗的全部极小点因而分别落在各自的开内窗中（区间证书与手工推导）。舒尔极小值给出整窗与外侧的下界，删站前用局部 Bernstein 控制点换算到单位轻线。窗内一点的零亏额输入范数商再加上轻线沿共同亏额的移动界，就得到逐亏额上界。 [第一窗的内外界与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7244211163) · [第二窗的内外界与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7245594236)

第二个窗也容许三条原辐边分别取亏额于 $[0,5.5\times10^{-5}]$。以每荷最低三维谱带的标准正交基为输入，整个闭窗的最小奇异值仍严格大于 $2.3\times10^{-6}$（区间证书与手工推导）。三条辐边的亏额对五荷相同。把减权算子写成各子星图的凸组合时，同一组权重适用于五荷。先合计每个子星图引起的五荷标架移动，再取顶点中的最大值，就能从零亏额的下界扣出严格正的稳定余量。 [带间耦合与软化复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7245594236)

外缘比较能确定窗内最易放大读数误差的角对。沿用同一十五站布局和角单位，三条原辐边各自取 $[0,10^{-8}]$ 内的亏额时，闭窗 $[499,501]\times[28,33]$ 内恰有一个使最小奇异值达到全窗最低值的角对（区间证书与手工推导）。分别软化会混合循环特征，因此每荷取最低三维谱带的任意标准正交基作输入。若 $S$ 只保留读出站，$P_q$ 是荷 $q$ 的轻带投影，则读出的行 Gram 矩阵为 $AA^*=S(\sum_q P_q)S^*$，换带内基不改变读数。

先比较开盒 $(499.03125,499.1875)\times(32.625,33)$ 之外的严格下界与一个内点的范数商，把极小点限制在盒内。再从移位 Gram 矩阵 $A^*A-\lambda I$ 消去十四个正定方向，用所得标量方程确定最小奇异值的平方。区间梯度排除核心之外的驻点，核心内的二角 Hessian 严格正定，故全窗只能有一个极小点。它位于以 $(499.1073005345,32.8259933968)$ 为中心、沿 $(1,-3)$ 和 $(3,1)$ 的参数半宽分别为 $5\times10^{-8}$、$10^{-8}$ 的闭平行四边形内。三条亏额相等时，半宽进一步缩至 $3\times10^{-8}$、$5\times10^{-9}$。 [舒尔极小值](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least) · [分别软化的全窗证书](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7247093573) · [共同亏额的精细定位](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7246195597)

当三条辐边分别软化时，最弱读出仍集中在同一个小角域。沿用上述十五站布局和角单位，三条原辐边各取 $[0,10^{-7}]$ 内的亏额，闭窗 $[499,501]\times[28,33]$ 内恰有一个使最小奇异值达到全窗最低值的角对（区间证书与手工推导）。每荷取最低三维谱带的标准正交基。若 $S$ 为站点限制、$P_q$ 为轻带投影，则行 Gram 矩阵为 $AA^*=S(\sum_q P_q)S^*$，因此带内换基保持读出奇异值。

将远区的读出下界与固定内点的上界比较，把极小点限制在 $(499.03125,499.3125)\times(32.375,33]$。远区的最小奇异值严格大于 $1.18098\times10^{-4}$，固定内点处严格小于 $1.18076\times10^{-4}$。在近区，从 $A^*A-\lambda I$ 消去十四个正定方向，以剩下的标量方程确定最小奇异值的平方。角梯度把内点驻点限制在一个小凸盒内，闭窗顶边则用切向导数及朝窗内的单侧导数排除极小点。凸盒内的 Hessian 严格正定，唯一的极小点位于以 $(499.1073005345,32.8259933968)$ 为中心、沿 $(1,-3)$ 和 $(3,1)$ 的参数半宽分别为 $2\times10^{-7}$、$3\times10^{-8}$ 的闭平行四边形内。分别亏额至多 $10^{-8}$ 时，半宽可缩至 $5\times10^{-8}$、$10^{-8}$。若三条亏额在此范围内相等，半宽可进一步缩至 $3\times10^{-8}$、$5\times10^{-9}$。 [舒尔极小值](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least) · [全窗区间证书和站点基复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7247310517) · [较小亏额下的定位](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7247093573)

即使三条原软化辐边的亏额分别取自 $[0,10^{-6}]$，最弱读出仍在同一小角域取得。沿用这个十五站布局和角单位，以每荷最低三维谱带的标准正交基为输入，闭窗 $[499,501]\times[28,33]$ 对每组亏额恰有一个全局极小角对（区间证书与手工推导）。若 $S$ 为站点限制、$P_q$ 为各荷轻带投影，则行 Gram 矩阵为 $AA^*=S(\sum_qP_q)S^*$，带内酉换基保持奇异值。

将外区的读出下界与同一组亏额下固定内点的上界比较，可把搜索缩到 $[499,499.5]\times[31.75,33]$。在这个近区，从移位 Gram 矩阵 $A^*A-\lambda I$ 消去十四个正定方向，剩下的标量方程确定最小奇异值的平方。先在固定相位沿亏额积分混合偏导，再沿角位移积分 Hessian，可收紧谷底的角梯度包围。梯度与左边、顶边的单侧极小条件将极小点限制在一个小凸盒内，盒内的 Hessian 严格正定。唯一极小角对落在以 $(499.1073005345,32.8259933968)$ 为中心的闭平行四边形内，沿 $(1,-3)$ 和 $(3,1)$ 的参数半宽分别为 $2\times10^{-6}$ 和 $3\times10^{-7}$。独立亏额上限取 $10^{-7}$ 时，半宽可分别缩到 $2\times10^{-7}$ 和 $3\times10^{-8}$；取 $10^{-8}$ 时可进一步缩到 $5\times10^{-8}$ 和 $10^{-8}$。三条亏额相等且都不超过 $10^{-8}$ 时，半宽分别为 $3\times10^{-8}$ 和 $5\times10^{-9}$。 [舒尔极小值](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least) · [全窗证书与站点基复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7247542344) · [较小亏额的位置界](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7247310517) · [共同亏额的位置界](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7247093573)

**极点补读达到十六站下界（`CERT`）。** 保留极点 $(17,17,17)$，固定省去 $(1,29,5)$、$(23,7,17)$ 和 $(23,13,13)$。在整个共同双钟环面及 $0\leq\delta\leq10^{-8}$ 上，以五荷三个循环特征的单位范数轻线为输入基，十六行读数的最小奇异值严格大于 $3\times10^{-7}$。同时循环轮换三个缺站保留此界。全环面区间复算在每个角盒为插值矩阵检验共同近似左逆，再扣除插值、舍入和轻线投影误差。撤去极点后，每个允许的软化值在以 $(0.10916845464151226,6.001545099145768)$ 弧度为中心、两角半宽各 $10^{-8}$ 弧度的闭盒内恰有一个秩十四盲点。在该点取单位盲输入，极点读到的振幅模仍大于 $3.04\times10^{-5}$。 [全环面下界与盲点角盒的区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7239039416)

**保留极点的十六站构造（`CERT`）。** 固定省去 $(1,29,5)$、$(17,23,7)$ 和 $(23,13,13)$，保留极点 $(17,17,17)$。以五荷三个循环特征的单位范数轻线为输入基，十六行读数在整个共同双钟环面及 $0\leq\delta\leq10^{-8}$ 上的最小奇异值严格大于 $2.9\times10^{-7}$。同时轮换三个缺站保持此界。若撤去极点，每个允许的亏额值都在一个固定的闭角盒内恰有一个秩十四盲点。沿这条一维盲方向，十五个普通站的振幅相消，极点仍能读出振幅。全域下界来自逐盒检验插值矩阵的共同近似左逆，再扣除插值、舍入和轻线投影误差。 [全环面下界与盲点角盒的区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7238902136)

**固定十六站的全环面读出（区间证书，`CERT`）。** 保留极点 $(17,17,17)$，固定省去 $(1,29,5)$、$(17,23,7)$ 与 $(13,23,13)$。给定共同双钟背景、站点基与跨荷相位参考，以五荷在三个循环特征中的十五条单位范数轻线为输入基，读数矩阵在全环面及 $0\leq\delta\leq10^{-8}$ 上的最小奇异值严格大于 $4.06\times10^{-7}$。区间复算在每个角盒中检验共同近似左逆的残差。零亏额的反射对称性与软化误差界将下界传给交换后两个坐标的布局，两个布局各自整体轮换，共得到六种物理布局。对原布局撤去极点后，每个允许亏额在以 $(1.21516103101645979556790,1.21713882847807256312945)$ 弧度为中心、两角半宽各为 $1.000001\times10^{-9}$ 弧度的闭盒内恰有一个秩十四盲点。该点的单位盲输入在极点产生的振幅模大于 $3.370\times10^{-4}$。 [壳算子](https://github.com/the-omega-institute/trureturing-experiments/blob/cb58c8e64ecea67184e0c1d68a690be098a7a384/experiments/ch39-omega-research/replay/ch39-three-ray-chiral-boundary.py#L29) · [全环面区间证书与复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7239606424) · [已发表的盲点角盒](https://github.com/the-omega-institute/trureturing-experiments/blob/1c485355843e787bf64af78c6c21b0dffd0fbd78/experiments/ch39-omega-research/replay/ch39-five-charge-fifteen-masks.json#L865)

若前两个缺站仍是 $(1,29,5)$ 和 $(17,23,7)$，把第三个缺站移到同一轨道的 $(13,13,23)$，极点仍能补足读数。对同样的十五条单位轻线，在整个共同双钟环面及 $0\leq\delta\leq10^{-8}$ 上，十六行矩阵的最小奇异值严格大于 $4.08\times10^{-7}$（区间证书，`CERT`）。交换后两个坐标得到的布局与两种布局的整体三循环也有同一下界。只用原布局的十五个普通站时，每个允许亏额在发布闭盒内恰有一个秩十四的盲点。在该点，任一单位盲输入在极点产生的振幅模大于 $9.3173\times10^{-4}$。 [全环面证书、对称性推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7239820534) · [发布的盲点角盒](https://github.com/the-omega-institute/trureturing-experiments/blob/1c485355843e787bf64af78c6c21b0dffd0fbd78/experiments/ch39-omega-research/replay/ch39-five-charge-fifteen-masks.json#L810)

**十六站的全环面极点补读（区间证书，`CERT`）。** 保留极点 $(17,17,17)$，固定省去 $(1,29,5)$、$(23,7,17)$ 和 $(13,23,13)$。在整个共同双钟环面和 $0\leq\delta\leq10^{-8}$ 上，以五荷各三个循环特征的单位范数轻线为输入基，十六行读数的最小奇异值大于 $4.04\times10^{-7}$。零亏额下，复共轭与交换后两个坐标把这一界的零亏额部分传给反射布局。再用三个循环特征的谱宽控制原软化边集对轻线的移动，同一个界适用于两种布局及其整体循环轮换。撤去原布局的极点时，每个允许的亏额都在已认证的闭角盒内给出一个秩十四盲点。极点在该盲方向上的单位输入振幅模大于 $2.27\times10^{-4}$。 [全环面证书、反射推导与盲点角盒](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7239332953)

保持前两个缺站 $(1,29,5)$、$(23,7,17)$，把第三个从 $(13,23,13)$ 移到 $(13,13,23)$，就得到另一组布局。对这一布局、交换后两个坐标得到的反射布局及两者的整体三循环，在同一环面和亏额范围内，十六行读数的最小奇异值都大于 $3\times10^{-7}$。只在第三个缺站为 $(13,13,23)$ 的原布局撤去极点，取中心为 $(5.783384228530862,1.5385522156509284)$ 弧度、两角半宽均为 $10^{-8}$ 弧度的闭盒。每个允许的亏额在此盒内恰有一个秩十四盲点，任一单位盲输入在极点产生的振幅模都大于 $5.2\times10^{-4}$。其余相对站位的全域分类仍开放。[全环面证书、反射推导与盲点角盒](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7239192062)

固定撤去极点 $(17,17,17)$ 与三个异轨道普通站 $(1,29,5)$、$(7,17,23)$、$(17,7,23)$。以同样的十五条单位轻线为输入，每个共同亏额 $0\leq\delta\leq10^{-8}$ 下，十五站读数至少有 $284$ 个秩十四的简单盲点（`CERT`）。利用三个循环特征的左余核，把失秩判据写成三阶复行列式。逐盒区间复算同时保证零点唯一和实雅可比可逆。按两钟角的顺序与复平面实部在前的定向，互不相交的闭角盒中各有一个根，正、负度数各 $142$ 个。在周期轻线标架下，读数行列式是环面上的全局复函数。若零点均为孤立点，Stokes 定理给出局部度数之和为零（`ARGUED`）。这些盒内的度数已经抵消，完整盲点计数还需排除盒外的根。 [三阶行列式推导、角盒表与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7241997613)

排除盲点还可以定位读出最弱的角对。沿用这组站位，以 $2\pi/1024$ 弧度为角单位，在闭窗 $[427,433]\times[261,267]$ 内，每个共同亏额 $0\leq\delta\leq10^{-8}$ 对应的最小奇异值极小值都介于 $3.3359\times10^{-5}$ 与 $3.360\times10^{-5}$ 之间，且两端均为严格界（`CERT`）。在开内窗 $(428,432)\times(262,266)$ 外，闭窗内的余量均大于 $3.5979\times10^{-5}$，因此所有极小角对都在内窗。逐列用删站前的局部范数上界缩放试探向量，再以正定内部块的舒尔极小值检验闭格，可把下界传给单位轻线。逐亏额上界来自内窗中固定角对的范数商和谱输运界。 [内外窗证书与复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7244782988)

对这个布局，相位窗内的读出余量也可容纳三条辐边分别软化。以 $2\pi/1024$ 弧度为角单位，取闭矩形 $[873,880]\times[909,913]$。在此窗与共同亏额 $0\leq\delta\leq10^{-8}$ 的乘积域上，十五条单位轻线读出的最坏最小奇异值严格介于 $1.020\times10^{-4}$ 和 $1.071\times10^{-4}$（`CERT`）。下界由缩放读出厄米部分的舒尔极小值给出，区间复算直接包围插值节点。上界来自零亏额时窗的上边界处的一个输入范数商。

令三条原辐边分别取亏额 $d_j\in[0,D]$，取 $D=10^{-5}$。从零亏额沿直线输运每荷轻带的标准正交标架。三条辐边合成的减权算子介于 $0$ 和 $4DI$ 之间，故沿途轻重谱隙大于 $g=0.915-4D$。导数可加上 $2DI$ 而保持轻重带之间的块不变，所以上述 Sylvester 估计给出每荷标架变化至多 $2D/g$。从共同亏额下界扣除五荷拼接的改变量上界 $2\sqrt{5}D/g$，得到同一闭窗内最小奇异值仍严格大于 $5.31\times10^{-5}$（`ARGUED`）。分别软化可以破坏循环对称，此时每荷以三维轻带的标准正交基作为输入。[闭窗、单点见证与分别软化的推导](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7243905450)

若利用轻态在辐边两端的振幅，还能扩大分别软化的容许范围。对同一固定布局，在闭窗 $[927,929]\times[48,56]$ 内，每个共同亏额 $0\leq\delta\leq10^{-8}$ 对应的最小奇异值极小值严格介于 $1.1597\times10^{-4}$ 与 $1.1675\times10^{-4}$。若三条原辐边的亏额分别取 $[0,4.9\times10^{-5}]$ 中任意值，整窗的最小奇异值仍大于 $2.05\times10^{-6}$（均为 `CERT`）。角单位仍为 $2\pi/1024$ 弧度。依据《OMEGA 数学》第十二章的舒尔极小值，先在闭窗内认证试探读出的扰动余量。每条软化边对一个试探列的作用正比于它在两端的振幅差。用原循环特征给这些差作界，再用轻重谱隙控制试探列在重带中的分量，即可把余量传给各荷软化后最低三维谱子空间的标准正交基。 [推导与闭窗区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7244930393)

若按各条辐边与轻带的实际耦合来估计标架移动，固定站位还能容许更大的亏额。沿用同一布局与角单位，在闭窗 $[409,414]\times[411,416]$ 中，每个共同亏额 $0\leq\delta\leq10^{-8}$ 下，最小奇异值关于钟角的最小值严格介于 $2.777\times10^{-4}$ 和 $2.782\times10^{-4}$。在闭窗中，凡落在开子窗 $(410,412)\times(412,414)$ 之外的角对，最小奇异值都大于 $3.100\times10^{-4}$，故所有极小点都在开子窗内。取每条原辐边的亏额独立落在 $[0,4\times10^{-4}]$ 中，并以每荷三维轻带的标准正交基为输入，整个闭窗仍有严格下界 $2.63\times10^{-6}$（区间证书与手工推导）。对同一个子星图，先合并五荷的轻重带耦合界，再取所有子星图的最大值。三条辐边的亏额由五荷共用，使这个次序能保留共同的凸权重。 [闭窗、单点见证与子星图输运的复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7245865790)

同一十五站布局也有可稳定反演的相位窗。以 $2\pi/1024$ 弧度为角单位，在闭矩形 $[75,97]\times[991,1015]$ 内，单位轻线读数的最小奇异值对每个共同亏额 $0\leq\delta\leq10^{-8}$ 都严格大于 $1.16\times10^{-5}$（`CERT`）。谱隙通过《OMEGA 数学》第十二章的正定块舒尔极小值定位。逐闭格核验读数的双侧近似逆，再用荷角网格上的试探列范数与导数界把下界传给单位轻线。在零亏额及物理角对 $(2\pi/4096)(334.5,4015.5)$ 处，有一个输入的输出与输入范数之比严格小于 $1.527\times10^{-5}$，给出整个相位窗的最坏读数上界。[闭格证书、归一化误差与单点复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7243240867)

同一十五站布局还可用于闭矩形 $[911,925]\times[230,232]$，角单位仍为 $2\pi/1024$ 弧度。在这个窗与共同亏额 $0\leq\delta\leq10^{-8}$ 的乘积域上，最小奇异值的极小值严格介于 $1.010\times10^{-4}$ 和 $1.053\times10^{-4}$（`CERT`）。对缩放后插值矩阵的厄米部分，消去十四个正定方向后，最弱方向的舒尔余项仍有正的扰动余量。扣除插值、舍入和谱投影的误差，再按单位轻线换算，即得下界。在零亏额、角坐标 $\frac{1}{4096}(3762083,946491)$ 处，用单位轻线计算一个输入的范数商，得到整窗上界。 [闭窗证书与单点复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7243776247)

在同一角单位下，闭矩形 $[7,16]\times[497,500]$ 与同一共同亏额区间的乘积域上，十五站读出的最小奇异值的极小值严格介于 $7.84\times10^{-5}$ 和 $7.906\times10^{-5}$（`CERT`）。沿用上述厄米舒尔判据。在删站前用窗内的 Bernstein 向量控制点及插值误差给出试探列范数的严格上界 $0.999961$。正交投影收缩范数，因此用该局部上界作除数，就能把投影后读出的下界换算到单位轻线。在零亏额、角坐标 $(51/4,4983/10)$ 处，直接用单位轻线计算一个输入的范数商，得到该窗的上界。 [局部归一化、闭格证书与单点见证](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7244047796)

在同一布局的另一闭矩形 $[896,906]\times[123,134]$ 内，角单位仍为 $2\pi/1024$ 弧度。对每个允许的共同亏额，该窗内最小奇异值的极小值严格介于 $3.838\times10^{-5}$ 和 $3.858\times10^{-5}$（区间证书，`CERT`）。舒尔正性给出整窗下界，删站前的局部列范数将其换算为单位轻线的读数。固定一个窗内角对，把零亏额下的输入范数商与共同软化的谱输运界相加，即得每个亏额下的上界。 [闭窗证书与单位轻线复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7244590221)

在另一个闭窗里，可以进一步定位最弱读出。取 $W=[800,806]\times[108,114]$，角单位仍为 $2\pi/1024$ 弧度。对每个共同亏额 $0\leq\delta\leq10^{-8}$，$W$ 上最小奇异值的极小值都严格介于 $1.2537\times10^{-4}$ 与 $1.2561\times10^{-4}$。开内窗 $(802,805)\times(109,113)$ 之外，最小奇异值严格大于 $1.3397\times10^{-4}$，所以所有极小点都在内窗（`CERT`）。按上述舒尔判据分别认证内窗及其外侧的下界，再把窗内固定角对的范数商按共同亏额的扰动界上移。这样得到的上界仍低于外侧下界。 [闭窗证书与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7245082296)

实际的两只钟由同一个黎曼零点的纵坐标驱动。它们多常走近固定布局的盲点？在第 $2\,306\,888\,100\,085$ 个正零点逐一取出所有十五行方阵，无论用实际软化还是零软化，每个布局的最小奇异值都大于 $3.11736\times10^{-6}$。这个共同锚点也决定了一个密度问题。每个布局的行 Gram 矩阵都可用各荷、各循环特征的最低线投影来写。谱隙使这些投影随钟角实解析，各布局的 Gram 行列式之积在零软化锚点严格为正，故其零集面积为零。由两钟等分布及实际软化随高度趋零，按重数计的正零点中，全部 $3876$ 种布局同时满秩的比例趋于一。

满秩之后还要问测量误差会放大多少。固定撤去极点 $(17,17,17)$ 与普通站 $(1,29,5)$、$(7,17,23)$、$(17,7,23)$。在共同双钟背景、站点基和跨荷相位参考已知时，以五荷各三个循环特征的单位最低线为输入。在一组覆盖环面面积超过 $99.40\%$ 的闭角块内，读数的最小奇异值对每个 $0\leq\delta\leq10^{-8}$ 都严格大于 $3.16\times10^{-7}$（`CERT`）。先用正主元舒尔消元隔开最低线与其余谱，再对每个角块的读数插值核验共同近似逆。这些闭角块的边界面积为零。由双钟等分布，实际正零点中，达到此奇异值下界的比例，其下极限至少为这些角块的面积分数。零点按重数计（`ARGUED`）。 [面积、谱隙与逐块复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7242566951)

**近盲零点计数（手工推导，`ARGUED`）。** 固定一种布局，记 $s$ 为其最小奇异值。零软化时，两钟角沿短弧总共移动 $h$ 弧度，$s$ 至多改变 $\sqrt{132}h$。故一个盲点周围就有一块面积可算的近盲菱形。令 $\varepsilon(T)\downarrow0$ 且 $\varepsilon(T)\log T\to\infty$。在高度 $T$ 以内全部正零点中，满足 $s<\varepsilon(T)$ 且所有布局都满秩的比例，除以 $\varepsilon(T)^2$ 后下极限至少为 $1/(264\pi^2)$。先将近盲菱形的半径乘以任意固定的 $1-\eta$，其中 $0<\eta<1$。依[附录 C.3](appendix-c.md#sec-ou-appc-shrinking-windows)，收缩后的菱形计数等于其 Haar 面积乘 $N(T)$ 加上低阶项。在盲相位处，所有零软化 Gram 行列式之积具有一个非零的首项齐次 Taylor 多项式。这个首项在缩放后的菱形中只在零测集上为零。用有限个闭包避开零集和边界的小方形逼近菱形面积。由同一收缩计数，每个方形给出相应比例的零点。方形内首项有正的绝对值下界，乘积在原角坐标下至少为 $\varepsilon(T)$ 的固定幂乘一个正数。对高于 $\sqrt T$ 的零点，实际软化造成的 $O(T^{-1})$ 扰动更小，故这里的所有布局都满秩。实际软化对 $s$ 的 $O(T^{-1})$ 扰动也小于余量 $\eta\varepsilon(T)$。舍去高度低于 $\sqrt T$ 的零点只损失 $O(\sqrt T\log T)=o(\varepsilon(T)^2N(T))$。最后令 $\eta\downarrow0$，恢复整个菱形给出的常数。各布局各有自己的近盲零点。某个实际零点是否恰好失秩仍开放。[逐布局锚点、近盲面积与零点计数](https://github.com/the-omega-institute/trureturing-experiments/blob/bc1aeeab70bbe7a36e7f8df8365267542da81aad/experiments/ch39-omega-research/replay/ch39-five-charge-zero-density.md) · [收缩计数与精确失秩的局部排除](https://github.com/the-omega-institute/trureturing-books/issues/1725#issuecomment-7235116636)

在简单盲点 $p$，同一对数尺度给出精确的局部首项。设零软化读出在 $p$ 的秩为十四，取单位左右零向量 $u,v$，令 $J_p h=u^*D_\theta A(p,0)[h]v$。要求 $J_p$ 作为从两枚物理弧度坐标到 $\mathbb C$ 的实线性映射可逆。标量 Schur 余项给出 $s(p+h)=|J_p h|+O(|h|^2)$。极限椭圆的面积除以 $(2\pi)^2$，得到局部近盲零点数 $N(T)\varepsilon(T)^2/(4\pi|\det_{\mathbb R}J_p|)+o(N(T)\varepsilon(T)^2)$。用方格逼近并沿用 Taylor 排除，即使要求全部布局在同一零点满秩，首项也成立。省去站点 $\{0,1,2,3\}$ 的布局有一个已认证盲点，其首项系数经区间复跑严格介于 $1400$ 与 $1500$。省去 $\{0,1,2,4\}$ 时，另一已认证盲点的系数在 $(18.34553814,18.34553818)$ 内。区间检验覆盖 $1260$ 个旋转代表，各有一个已认证简单盲点，系数均在 $(1.87,55680)$ 内。旋转只置换行并改变列的单位相位，因而这些证书适用于 $3780$ 个布局。其余 $36$ 个旋转代表共用六个继承根，亦通过简单性检验。因此每个布局至少有一个已认证简单盲点。全部 $1266$ 个选定根的邻域两两分离。对每个布局，只取两钟相位落在该布局的指定根邻域内、且该布局的实际读数满足 $s<\varepsilon(T)$ 的正零点。对这些集合取并集，再保留全部布局同时满秩的零点。同一继承根的多个极限椭圆同心且成比例，只计最大的一个。这个选定并集的首项为 $C_{\mathrm{sel}}N(T)\varepsilon(T)^2$，其中 $880360<C_{\mathrm{sel}}<880361$。整环面首项仍需分类其余盲集。[局部首项与归一化复算](https://github.com/the-omega-institute/trureturing-books/issues/1725#issuecomment-7237713397) · [旋转代表的区间证书](https://github.com/the-omega-institute/trureturing-books/issues/1725#issuecomment-7237961900) · [所有布局与选定局部并集](https://github.com/the-omega-institute/trureturing-books/issues/1725#issuecomment-7238210477)

将内部空间按特征标正交拆块，背后依托的是一条无 $\pi$、纯有理的群论正交骨架。正如[第二章](ch02-quaternion-clocks-and-haar-zeros.md)在双时钟球面哈尔积分中所确立的，偶次切比雪夫特征多项式 $E_m(\kappa)$ 在全阶上的正交归一性已在 Lean 内核中不依赖实数极限而严格冻结：

::: {.theorem #thm-ou-ch07-peter-weyl-orthonormal title="全阶偶次彼得—魏尔特征核的无 π 有理哈尔正交归一性" lean="D5/S3/Quantum/AURICOmega/OmegaSphericalHaarMidpoint.all_degree_peter_weyl_orthonormal"}
在 `OmegaSphericalHaarMidpoint` 中，记 `haarInner` 为无 $\pi$ 有理球面哈尔内积，记 `evenCharPoly m` 为第 $m$ 阶偶次切比雪夫特征多项式 $E_m(\kappa)$，并记 `degreeDelta m n` 为取值于 `Omega.IntRatio` 的克罗内克增量 $\delta_{m,n}$。则对一切自然数 $m, n \in \mathbb{N}$，在有理等价关系 `Equivalent` 下恒有

$$
\operatorname{haarInner}(\operatorname{evenCharPoly}\; m,\; \operatorname{evenCharPoly}\; n) \;\approx\; \delta_{m,n}.
$$

:::

::: {.proof}
先由偶次切比雪夫特征标乘积融合律将 $E_m(\kappa) E_n(\kappa)$ 展开为有限和 $\sum_{r = |m - n|}^{m + n} E_r(\kappa)$，再利用 `haarKappaPoly` 在逐项相等系数表下的良定义性化为对单阶特征标的逐项求积。证明对全部移位幂次 $j \in \mathbb{N}$ 与阶数 $r \in \mathbb{N}$ 同步建立闭式移位矩表，通过双阶归纳与无 $\pi$ 阶乘矩递推将每一步归约为整系数多项式恒等式；令 $j = 0$ 时，所有 $r \ge 1$ 的分子均含下降阶乘首因子 $0$ 而精确归零，仅 $r = 0$ 给出 $1$。由于 $r = 0$ 落入区间 $[|m - n|, m + n]$ 当且仅当 $m = n$，有限和精确坍缩为 `degreeDelta m n`。完整证明由 Lean 内核检查。
:::

### 7.1.2 全零点容许秩分类、六次有理滤波与双分界对决

[@thm-ou-ch07-peter-weyl-orthonormal] 保证了特征标投影的代数正交性绝非数值凑巧。然而，物理诚实立刻要求我们追问下一句：**在全环面与全部正零点上，共同谱隙究竟是不是只有“留三模”这一条？** 答案是否定的。对五种荷与全部正零点统一排查所有可能的单一固定截断，全环面区间舒尔证书连同 $34$ 枚实际零点排尽其他一切可能后，给出完整分类（[`ch39-all-common-shell-ranks.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-all-common-shell-ranks.py)）：

- **全部非平凡共同低模数集合**恰为 $\{1, 3, 7, 15\}$。
- 若按“最宽共同谱隙”原则自动切分，胜出的不是 $3$，而是 **$1$ 模**。
- 若施加对称条件“三个循环特征标 $(1, \omega, \omega^2)$ 等重”，则 $1$ 与 $7$ 被排除，但 **$3$ 与 $15$ 同时幸存**。

换言之，三代并非从单纯谱隙宽度中白捡来的，它需要一条额外机制把 $3$ 从 $\{3, 15\}$ 中真正钉死。

有理滤波的算术障碍来自真实双钟的联合等分布。令 $\theta_d=\arccos(1-d/1734)$，$a=\theta_{724}-\theta_{244}$，$b=\theta_{804}-\theta_{244}$。三个相位 $e^{i\theta_d}$ 所在的平方类 $-d(3468-d)$ 分别含有仅见于各自一项的素因子 $13,181,37$，因此可以分别共轭。若 $ka+lb=0$，将关系指数化并对 $724$ 或 $804$ 的相位单独共轭，就会有 $e^{2ik\theta_{724}}=e^{2il\theta_{804}}=1$。这两个相位的有理迹 $2\cos\theta_d$ 均非整数，所以都不是单位根，故 $k=l=0$。Hlawka 的定理给出任意非零实数 $\alpha$ 下零点纵坐标的 $\{\alpha\gamma\}$ 无条件等分布（按重数计）。对每个非零整数对 $(k,l)$ 取 $\alpha=q(ka+lb)/(2\pi)$，多维 Weyl 判据便给出各非零荷的双钟相位在整个环面上等分布。[Ford 与 Zaharescu，*On the distribution of imaginary parts of zeros of the Riemann zeta function*（2005），§1](https://doi.org/10.1515/crll.2005.2005.579.145)

荷二最低本征值的闭包因此覆盖连续区间 $[0.042, 2.035]$，于是任何固定的单变量有理函数若在全部正零点上精确湮灭轻带，就只能恒等于零。一旦允许有限精度误差，局势立刻逆转：**固定六次有理复合滤波**即可把整张双钟环面上的轻重两带平方质量提升误差压制到 **$1.26 \times 10^{-47}$** 以下。

::: {.figure src="ch07-three-generation-gap"}
**十九点贝伦德球壳五荷共用的三模单步谱隙。** 在任意单位双钟相位与辐边减重 $\delta \le 10^{-8}$ 下，五种超荷扇区 $q \in \{1, 2, -3, -4, 6\}$ 的单步磁拉普拉斯前三轻模（青色，按三循环特征标 $1, \omega, \omega^2$ 各占一模）均严格低于 $8.685$，其余十六个重模均严格高于 $9.6$（空心圆圈标示严格界）；琥珀色虚线标出位于共享谱隙 $(8.685, 9.6)$ 内的公共截断 $9$。
:::

若用**每个保留态的平均单步能量**比较这两个截断，秩十五要为多收的十二个态付出多少？在上述辐边减重范围内固定任一荷与任一对钟相位，令 $Q_*$ 投到三个最低本征态，$E_*=(\lambda_1+\lambda_2+\lambda_3)/3$。对任意秩为 $r\ge3$ 的正交投影 $Q$，记 $s=\operatorname{tr}(Q Q_*)$。在能量本征基中，$Q$ 的对角元介于零与一之间。相对 $Q_*$，轻带少了 $3-s$ 的权重，每单位至多损失 $\lambda_3$，重带多了 $r-s$ 的权重，每单位至少增加 $\lambda_4$。于是
$$
\frac{\operatorname{tr}(L_q Q)}{r}-E_*
\ge (\lambda_4-\lambda_3)\left(1-\frac{s}{r}\right)
  +(\lambda_3-E_*)\left(1-\frac{3}{r}\right)
\ge 0.915\left(1-\frac{s}{r}\right).
$$
等于最低平均能量要求 $s=r$，即整个保留空间都在三维轻带内，故 $r=3$ 且 $Q=Q_*$。要求子空间在轮换下不变、每个特征标内保留相同正秩，就给出了所需的秩下限。只要求测量三个特征标的概率相同则允许秩一：沿三条轻线各取一根单位向量，它们的等幅归一化叠加也有平均能量 $E_*$。由作用量推出采用哪种占据约束和能量泛函，仍是三代问题的一部分。

上面的极小化容许五个荷各选一套轻态。如果五荷使用相同的站点基、同一对钟角和同一辐边减重，并且须共用**同一个三维子空间**，最低平均能量会升高多少？记 $e(A)=(\lambda_1(A)+\lambda_2(A)+\lambda_3(A))/3$，用尖括号表示五荷等权平均。各荷单独择态时，每态平均能量的最小值是 $\langle e(L_q)\rangle$。共用投影 $Q$ 时，先对矩阵取平均再选其最低三态，最小值为 $e(\langle L_q\rangle)$。对每一个 $0\le\delta\le10^{-8}$，两者之差即使在整张双钟环面上取最小，仍严格介于 $0.09$ 和 $0.09236$ 个单步能量单位之间。上界由钟角 $(2\pi/48,-2\pi/48)$ 给出；下界利用单荷轻带的谱隙控制格点之间的能量变化，覆盖所有钟角及任意秩三投影。这里的代价依赖五荷之间给定的站点识别；独立重相或改用两步质量都会改变比较。[五荷共用轻空间的区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/5d8a634411623615974fe8139da257218503d2ad/experiments/ch39-omega-research/replay/ch39-common-single-step-energy.md)

若改用谱截断的可加能量，选择会怎样改变？整张双钟环面上，无论取五荷共同的还是单荷的谱隙宽度与谱隙比，逐点胜出的都是单模。对一切可加泛函 $\Phi(r) = \sum_{j \le r} \varphi(\lambda_j)$，所选的秩完全由第 $2$–$3$、$4$–$7$、$8$–$15$ 三段层上的增量 $\Delta_1, \Delta_2, \Delta_3$ 决定，选出三代当且仅当 $\Delta_1 < 0$、$\Delta_2 > 0$ 且 $\Delta_2 + \Delta_3 > 0$。在新增的各层上，一圈零点能、对数行列式与配分函数的被加项均为正，所以这三个和随秩严格递增。有限逆温度 $\beta\ge0$ 时，截断吉布斯熵也严格递增，而自由能 $-\log Z_r/\beta$ 在 $\beta>0$ 时严格递减。这些量的极值都在端点 $1$ 或 $15$ 处。被加项单调递增时条件化为 $\Delta_1 < 0 < \Delta_2$，典型是以能级 $\mu$ 计量的狄拉克海 $\sum_{j \le r}(\lambda_j - \mu)$：它在每个荷、每一点一致选出三代，当且仅当 $\mu$ 落在一个宽约 $2.4$ 的窗内，该窗包含 $[8.221, 10.6]$、含于 $(8.220648, 10.635617)$。球壳自带的能级中，站点方差最小割、最小度与固定数 $9$ 落在此窗；度 $14$、平均度与谱中心选出 $7$，度 $18$ 选出 $15$，度 $16$ 处于 $7$ 与 $15$ 的过渡带。三代的选择由此被归约为“费米能级落在此窗内”，取哪一个原生能级仍是模型输入；这一结论只针对单步谱，不推及下面的两步质量读数（[完全判别与窗口证书](https://github.com/the-omega-institute/trureturing-experiments/blob/ac54bd3d7a08f15c1d8b64b7ba503edd479ebce6/experiments/ch39-omega-research/replay/%E8%B4%B9%E7%B1%B3%E8%83%BD%E7%BA%A7%E7%8B%84%E6%8B%89%E5%85%8B%E6%B5%B7%E9%80%89%E5%87%BA%E4%B8%89%E4%BB%A3%E5%BD%93%E4%B8%94%E4%BB%85%E5%BD%93%E8%83%BD%E7%BA%A7%E8%90%BD%E5%9C%A8%E5%AE%BD%E7%BA%A6%E4%BA%8C%E7%82%B9%E5%9B%9B%E7%9A%84%E7%AA%97%E5%86%85.md) · [区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/ac54bd3d7a08f15c1d8b64b7ba503edd479ebce6/experiments/ch39-omega-research/replay/ch39-native-rank-selector-classes.py)）。

若只给定总粒子数而允许粒子在五种超荷之间重新分配，三条轻带的占据能经受多大的热扰动？在自由费米壳中，取左手超荷 $q=(1,-4,2,-3,6)$、对应多重度 $d_q=(6,3,3,2,1)$，固定 $45$ 个粒子和零总超荷。填满每个副本的三个最低模恰好用尽 $45$ 个粒子，是唯一基态。每产生一个粒子–空穴对，至少要跨过 $0.915$ 的单步能隙。全部 $2832$ 个中性单对态都保持各荷的粒子总数 $N_q=3d_q$。两个空穴的荷为 $(-4,2)$ 时，两个重带粒子的荷可为 $(-3,1)$，已能改变各荷总数。这样的中性双对态共有 $904176$ 个。对所有双钟相位，将各阶简并数乘以相应的玻尔兹曼因子可得，逆温度 $\beta\ge10.082$ 时五个 $N_q$ 同时保持基态值的概率超过 $99\%$，$\beta\ge13.715$ 时仍占满全部原轻模的概率超过 $99\%$。这两个充分条件都以总填充 $45$ 为输入。[中性费米壳的精确计数与温度界](https://github.com/the-omega-institute/trureturing-books/issues/2855#issuecomment-7245901482)

实际谱给出了比一致界更细的温度读数。在 $\beta=3$ 时，以两种独立的正则配分函数计算第 $11431,11661,11934,12207$ 枚零点，五个荷总数同时正确的概率依次为 $0.99332,0.99848,0.99870,0.99843$，原来全部轻模仍被占据的概率则分别为 $0.87816,0.90280,0.90828,0.90148$。升到 $\beta=4$ 时，四个候选中只有 $11431$ 的完整基态概率仍低于 $99\%$。到 $\beta=5$ 时，四者均超过 $99\%$。[四枚零点上的两种正则配分函数复算](https://github.com/the-omega-institute/trureturing-books/issues/2855#issuecomment-7245940321)

释放总粒子数、仍要求超荷中性时，可以直接比较每种填充的最低能量 $E_N$ 与化学势项 $\mu N$。对这四个候选，完全占满原三条轻带的态都能成为唯一基态。四谱共同化学势窗口的下端约为 $8.561012643$，由第 $12207$ 枚的 $41$ 粒子态给出；上端约为 $9.979454964$，由第 $11431$ 枚的 $49$ 粒子态给出。端点处相应的粒子数与 $45$ 简并。若四谱还须共用一个化学势，使每条谱处于完整填满态的热概率都至少为 $99\%$，最低逆温度落在 $4.260923$ 与 $4.260925$ 之间。第 $11431$ 与 $12207$ 枚在下端附近对化学势变化的响应方向相反，两个中性配分函数的凸性给出了覆盖所有化学势的排除界。共同化学势仍需模型指定。[零温填充窗口与有限温度门槛](https://github.com/the-omega-institute/trureturing-books/issues/2863#issuecomment-7245990912)

在这四枚候选上，化学势窗口内哪一处最能保护填满态？取每条谱的第一激发相对填满态的大势差，再取四者中的最小值。这个共同能隙在窗口内分成五段，斜率依次为 $4,3,0,-3,-4$。每个斜率就是该激发相对填满态少占的粒子数。中段的两个端点约为 $9.081994$ 与 $9.557931$，其间能隙处处达到最大值，约为 $1.621879$。这段由第 $11431$ 枚决定，把一个超荷 $6$ 粒子从第三层提到第四层就能达到该能量。若进一步要求态在全局色群与弱同位旋群下也保持不变，每段都有一个单态达到原能隙。在决定能隙的那条谱上，五个开区间的第一激发简并度由 $9,1,1,9,9$ 分别变为 $1,1,1,1,1$。这个投影检验限于自由壳的全局对称性。限制到这些全局单态后，达到前述 $99\%$ 填满概率所需的最低共同逆温度在 $3.53254805$ 与 $3.53254811$ 之间。在上界取共同化学势 $9.24867544$，四枚候选均满足要求。[四枚候选的单粒子谱与复算输入](https://github.com/the-omega-institute/trureturing-books/issues/2855#issuecomment-7245940321)

若背景标签本身也参与热平衡，填满三条轻带以后，哪枚零点更常出现？取上述四枚候选、相同先验和同一个能量零点，各背景都沿用自由壳给出的绝对能量。记 $E_n$ 为其 $45$ 粒子填满态能量，$p_n$ 为在背景 $n$ 的全局单态系综内得到该态的概率，则标签权重正比于 $\exp[-\beta(E_n-45\mu)]/p_n$。当四个 $p_n$ 都至少为 $99\%$ 时，第 $11431$ 枚的权重小于 $6.104\times10^{-13}$。这个上界接近可达，在 $\beta=3.53254811$、$\mu=9.24867544$ 时，该权重超过 $6.0785\times10^{-13}$。原因在于第 $11431$ 枚的填满能量比第 $11934$ 枚高出约 $7.869585$ 个单步能量单位。要把第 $11431$ 枚的权重提至一半，若只提高它的先验，倍率必须超过 $1.63827\times10^{12}$。另一种选择是保留等先验，将这个背景的所有能级同时下移同一常数。仍要求四谱都达到上述填满概率时，所需下移量的下确界介于 $7.869049886$ 和 $7.869049891$ 之间。[四个自由壳的能谱与复算输入](https://github.com/the-omega-institute/trureturing-books/issues/2855#issuecomment-7245940321)

能否从壳谱本身算出背景的能量偏移？定义 $T_k=\sum_q d_q\operatorname{Tr}(L_q^k)$，其中 $L_q$ 是该背景在荷 $q$ 上的单粒子算子，$d_q$ 是其内部重数。若把每个背景的整条多体谱平移 $-cT_3$，在原来四枚候选中取 $c>0.000867739$ 就能让第 $11431$ 枚的填满态能量低于其余三枚。但加入第 $11127$ 与 $10889$ 枚后，按约 $0.618865$ 与 $0.381135$ 的权重混合它们，可精确重现目标的三次迹，而平均填满能量低了约 $2.068821$。因此在包含这三枚的等先验目录中，只要目标自身的条件填满概率达到 $99\%$，对任何实数 $c$、共同温度和化学势，其标签概率都小于 $0.000348064$。即使改为三、四、五次迹的任意线性组合，另四枚候选 $10889,10921,11799,11959$ 也能同时配平三项。目录包含它们和目标时，同一条件下目标的标签概率小于 $0.068472$。[单粒子壳算子与固定谱源](https://github.com/the-omega-institute/trureturing-books/issues/2855#issuecomment-7245940321)

加入六次迹后，可以在一份有限目录上拟合出相反的排序。给从第 $10815$ 到第 $12092$ 枚及第 $12207$ 枚零点相同先验，按这份目录选择三至六次迹的系数。在 $\beta=3.53254811$、$\mu=9.24867544$ 时，第 $11431$ 枚的标签概率超过 $1-10^{-9}$。保持系数、温度和化学势不变，只在目录中加入第 $14211$ 枚，其填满态能量已比目标低约 $237.314289$ 个单步能量单位，目标的标签概率随即低于 $8.42\times10^{-365}$。这一反转量化了按有限目录调节能量偏移对候选选择的依赖。

这样的反转在更高零点上有多常见？按重数计入全部正的黎曼零点纵坐标，保持这组六次谱迹系数，以第 $11431$ 枚的实际填满态能量为基准。能量严格低于基准的零点，其极限比例在 $0.1781\%$ 与 $0.1845\%$ 之间；低出超过 $100$ 个单步能量单位的比例在 $0.0887\%$ 与 $0.0921\%$ 之间。两只算术时钟在相位环面上联合等分布，而真实谱的辐条软化随纵坐标升高趋于零，所以可以用环面上相应区域的面积计算这些频率。[零点纵坐标的等分布](https://doi.org/10.1515/crll.2005.2005.579.145)

按同一六次谱迹作用抽取背景，得到的味混合能否进入实验窗口？固定 $\beta=3.53254811$、$\mu=9.24867544$，在每个高度截断以下给各正零点相同先验，再按各背景的全局单态大配分函数加权。截断趋于无穷时，超过 $99.6125\%$ 的标签概率集中在两个相位方盒内。它们以 $(3.92026505,1.98869619)$ 和 $(2.36292026,4.29448911)$ 为中心，每个相位坐标的半宽均为 $0.01$ 弧度。对书中固定的局部味作用，两盒内的 $|V_{us}|^2$ 分别始终大于 $0.05648378$ 和 $0.05318594$。以同一标签分布平均 CKM 观测量后，第一混合角读数 $s_{12}=\sqrt{\langle |V_{us}|^2\rangle/(1-\langle |V_{ub}|^2\rangle)}$ 大于 $0.23017$，超过窗口上端 $0.225065$。因此，这组拟合系数在上述热参数及高度极限下无法同时给出四个味读数。[固定的局部味作用](https://github.com/the-omega-institute/trureturing-experiments/blob/0382ed8bb2cd901b85f322063845a616acca1b88/experiments/ch39-omega-research/replay/ch39-fixed-local-flavor.py)

若要使这份热分布的四个 CKM 读数同时入窗，至少须改变多少能量？在高度极限相位环面上，保留拟合的六次作用，固定 $\beta=3.53254811$、$\mu=9.24867544$。同一背景的所有态都加上有界能量 $V(\theta)$，其概率在归一化前便乘以 $e^{-\beta V(\theta)}$。用单步能量为单位，把 $V$ 的本性上确界与本性下确界之差记作 $w$。仅第一混合角就要求 $w>313.56$，相应地，受偏好最多和最少的区域之间，Gibbs 因子之比必须超过 $10^{481}$。取 $G=|V_{us}|^2-0.225065^2(1-|V_{ub}|^2)$。第一窗口要求改权后 $G$ 的均值不大于零，而在原热分布中，$G$ 的正部积分远大于负部绝对值积分。反过来，在两个互为反演的小方盒及其补集上分别赋予三个能量值，可以用 $w<349.64$ 使四个读数同时入窗。这两个界限定了该热模型内所需的能量代价。

第三混合角还检验了相位分布的反演对称性。把两钟相位记为 $\theta=(a,b)$，用同一局部味作用计算 $U(\theta)=|V_{ub}(\theta)|^2$。在整个相位环面上，反演点对的算术平均 $[U(\theta)+U(-\theta)]/2$ 始终大于 $0.000020$。只要背景分布在反演下不变，以概率权重作非相干平均就给出 $s_{13}=\sqrt{\langle U\rangle}>0.0044721$，超过窗口上端 $0.003787$。在辐条软化趋于零的高零点极限，交换前两个空间坐标并取复共轭，会把每个电荷的单粒子哈密顿量从 $\theta$ 映到 $-\theta$，保留本征值。因此，从均匀相位按壳谱及其全局单态配分函数加权也具有这项对称性。此约束对这类分布的任意固定正温都适用。[壳谱的相位构造](https://github.com/the-omega-institute/trureturing-experiments/tree/0382ed8bb2cd901b85f322063845a616acca1b88/experiments/ch39-omega-research/replay)

反演两侧的概率要相差多少，四个味窗才有可能同时通过？设 $K$ 是把任一相位区域的概率与其反演区域的概率相比时所需的最小统一上界。用第一、第三混合角一起限制非相干平均，得到必要条件 $K>110$。若等先验的 Gibbs 权重在 $\beta=3.53254811$ 下产生这种不平衡，反演点对的能量差绝对值的上确界须超过 $1.33062$。作为可行构造，给弧度相位 $(2.309040342,3.993793085)$ 及其反演点分配 $185.248:1$ 的质量，四个读数都严格落在窗内。把这两个点展宽为充分窄、形状相同的 von Mises 峰，也能用处处为正的光滑密度通过四窗，并保持同一赔率上界。这个构造中的相位与权重都是按味窗选择的。[双时钟上的局部味作用](https://github.com/the-omega-institute/trureturing-experiments/blob/0382ed8bb2cd901b85f322063845a616acca1b88/experiments/ch39-omega-research/replay/ch39-fixed-local-flavor.py)

反演赔率只需在某一对相位上很大。混合角还限制了整份概率分布。令 $R\theta=-\theta$，将相位分布 $\nu$ 与其反演分布 $R_*\nu$ 比较。三个混合角同时入窗要求二者的总变差距离超过 $0.97046413$，因此两种分布可共享的概率质量不到 $3\%$。具体地，等概率选取原分布或反演分布，再抽取一个相位，只看这一个样本，最优判别规则的正确率就超过 $98.52\%$。相对于反演平均 $\nu_{\mathrm{sym}}=(\nu+R_*\nu)/2$，所需的相对熵 $D(\nu\Vert\nu_{\mathrm{sym}})$ 超过 $0.61623$ 个自然信息单位。[局部味作用和三个混合角的读数](https://github.com/the-omega-institute/trureturing-experiments/blob/0382ed8bb2cd901b85f322063845a616acca1b88/experiments/ch39-omega-research/replay/ch39-fixed-local-flavor.py)

相位分布要偏向哪个方向，可以沿一条三角形走一圈来读出。沿 $(5,1,29)\to(1,5,29)\to(13,23,13)$ 再回到起点，三条边的长度平方依次为 $32,724,804$。将定向回路上三个链路相位的乘积除以两只时钟都置零时的同一乘积，便得到 $e^{i(x-y)}$。站点上的规范相位在闭路中逐个抵消，六种坐标置换给出相同的读数。两步闭路只能沿同一边往返，因此这是一条能读出相位差的最短闭路。对固定味作用，满足三个混合角窗口的任意非相干相位分布都须有 $\mathbb E[-\sin(x-y)]>0.90$。这要求超过 $80\%$ 的权重落在以 $-\pi/2$ 为中心、半宽 $\pi/3$ 的开弧内。[固定味作用和壳图](https://github.com/the-omega-institute/trureturing-experiments/blob/0382ed8bb2cd901b85f322063845a616acca1b88/experiments/ch39-omega-research/replay/ch39-fixed-local-flavor.py)

让两只时钟从同相位起跑，每次重置后以恒定的相对角速度运行。在平稳时刻读数，改变两次重置之间的等待时间分布，能否选出上述三角回路所需的方向？设重置间隔有正的有限均值。在一次这样的观测中，较长的间隔按长度获得较大权重，给定间隔长度后，观测位置在其中均匀分布。若相对相位在一个间隔内扫过 $z$ 弧度，从同相位出发所得正弦均值的绝对值为 $(1-\cos z)/|z|$，在 $z=0$ 时为零。对所有长度和两种旋转方向取极值，所得锐上界为 $M\approx0.72461135$，低于三个混合角窗口所需的 $0.90$。若在这类制备中掺入任意其他相位分布，其权重须超过 $(0.90-M)/(1-M)\approx0.63687682$ 才可能过关。

另一种可检验的改变是允许每次重置带有相位偏移。以弧度计，若每次重置的相对相位到零的圆周距离至多为 $d_*$，上述平稳读数仍无法通过。令 $t=\pi-\arcsin(0.90)$，则 $d_*\approx0.65915986$ 是 $\cos d_*-\cos t=0.90(t-d_*)$ 在 $(0,1)$ 内的唯一根。这个阈值对单项方向读数是锐的。朝有利方向从 $d_*$ 匀速走到 $t$ 的区间均值恰为 $0.90$，略微增大起始偏移并保持终点即可超过它。对三个混合角的同时拟合还要检验其余约束。

只用两钟中的一个整数相位组合来分配背景权重，能给出四个味读数吗？设相位为 $(a,b)$，相对于均匀面积的概率密度只依赖 $ma+nb\pmod{2\pi}$，其中 $m,n$ 为整数。三种非零半周期平移 $(\pi,0),(0,\pi),(\pi,\pi)$ 中，总有一种保持这个组合。对固定的局部味作用，每一种平移下成对的 $|V_{ub}|^2$ 的算术平均在整个环面上都超过 $0.000015$。所以第三混合角读数已高于窗口上端 $0.003787$。拟合两个独立余弦项的参数，可以构造过窗的连续正密度。取中心 $(a_*,b_*)$ 为第 $11431$ 枚零点的两钟相位，令密度正比于 $\exp\!\left(\kappa[\cos(a-a_*)+\cos(b-b_*)]\right)$，则在 $\kappa=10^{15}$ 时，非相干平均后的四个读数均严格位于窗口内。该数值给出一个充分的集中强度。

同时调节两个钟相位时，双余弦分布至少要集中到什么程度？在均匀环面底测度上，给两个余弦项各自的非负强度与相位中心，再按前述顺序平均味观测量。若两项强度都不超过 $139$，任何中心都不能同时命中四个窗口。即使在这些制备之间再作概率混合，同一个线性不等式仍排除整个范围。取共同强度 $140$、拟合中心 $(2.322428,4.010362)$ 弧度，四个读数依次约为 $0.2249551$、$0.0417751$、$0.0037827$、$1.1410102$，都在窗内。因此在这个制备族中，能命中四窗的最小共同整数强度为 $140$。下界用到余弦权重的一个性质。把相位中心和强度写成平面向量 $p$，单位圆上的角向量写作 $u$，则 $\Delta_p e^{p\cdot u}=e^{p\cdot u}$。线性观测量的未归一积分也满足这个方程。在两个半径均为 $139$ 的边界上验证它为正，分别在两个圆盘上应用最大值原理，就覆盖了更小的强度。

若两轴可以自由分配固定的总强度，把更多强度给其中一轴能省下多少？对同样的双余弦分布，任意非负实数强度只要满足 $\kappa_a+\kappa_b\le279$，四个窗口就不能同时命中。为同时覆盖极不均匀的分配和近乎等分的情形，可用 $88$ 个矩形覆盖强度平面中的整个预算三角形。在每个矩形的右上角，同一个味观测量线性组合对所有中心都严格为正，而四窗要求它非正。两个圆盘上的最大值原理把这一分隔延伸到整个矩形。取不同的整数强度 $(136,144)$ 和中心 $(2.32232648,4.01025419)$ 弧度，四项全部入窗。因此能过窗的最小整数总强度恰为 $280$。允许实数时，$(140.718,138.542)$ 已给出总强度为 $279.26$ 的可行分配。

现在把两个余弦项的中心都钉在第 $11431$ 枚零点的精确时钟相位，并让两轴共用同一个浓度 $\kappa$。在 Haar 先验上，这个双余弦密度给出四个窗口内的读数，当且仅当非负整数浓度满足 $\kappa\ge547$。在 $\kappa=546$ 时，第二混合角比窗口下沿还低约 $0.00006077$ 个半窗宽；再增加一个单位，第二混合角便进入窗口，其余三项也都在窗内。固定到该零点，所需最小整数浓度比可调中心的 $140$ 多 $407$。区间计算还覆盖全部实浓度 $\kappa\ge547$，因此继续收窄分布会保留四窗匹配。

把两轴强度都固定在最小可行整数 $140$，有多少制备中心能同时通过四个味窗口？以整个相位环面的 Haar 面积为 $1$，接受中心所占的面积 $\rho$ 满足

$$
\frac{802957}{2^{50}}\le \rho\le\frac{850568}{2^{50}}.
$$

在固定局部作用下，先对五个基本观测量作双余弦平均，再从平均值重建四项读数。用区间算术逐格检验整个环面，完全通过的格子计入下界，尚不能分类的边界格也计入上界。独立求解原始 Schur 系统并沿两钟平均相位作切片积分，估计 $\rho\approx7.34181\times10^{-10}$，即每十亿个按 Haar 面积取样的中心，平均约有 $0.734$ 个通过。

若依次以各枚正 $\zeta$ 零点的双钟相位作中心，按重数计，四窗同时通过的自然密度也等于 $\rho$。八条窗边的余量可写成实解析函数，至少一个通过的格子使全部余量严格为正，故这些函数的零集均为零面积。由此可把双钟联合等分布用于接受域的指示函数。这个密度给出无限高度极限中的比例。要确定首次命中的零点编号，仍需控制有限高度的实际零点。[双钟等分布](ch02-quaternion-clocks-and-haar-zeros.md)

四项重建读数通过窗口后，五个原始观测量还提供一次检验，考察这些平均值能否来自同一个三阶幺正矩阵。记 $A,B,U,D$ 分别为 $|V_{us}|^2,|V_{cb}|^2,|V_{ub}|^2,|V_{cd}|^2$ 的平均值，$J$ 为 Jarlskog 不变量的平均值。令 $C=1-U$、$s^2=A/C$、$t^2=B/C$，并置

$$
q=\frac{D-s^2(1-t^2)-(1-s^2)t^2U}{2},\qquad P^2=s^2(1-s^2)t^2(1-t^2)U.
$$

在这里的非退化角窗内，标准 CKM 参数化给出 $(q,J/C)=P(\cos\delta,\sin\delta)$，其中 $P>0$。因此相位半径平方 $R^2=(q^2+(J/C)^2)/P^2$ 必须等于 $1$。反过来，若 $R^2=1$，取这一向量的辐角作 $\delta$，便能同时还原这五个读数。对上述双余弦制备，当共同强度为 $140$ 时，在整个四窗通过域上都有 $0.976391<R^2<0.976399$。改用第 $11431$ 枚零点的双钟中心，取刚能过窗的整数强度 $547$，直接积分给出 $0.99374470852<R^2<0.99374470855$。在这两种情形中，五个平均读数都无法同时由单个三阶幺正矩阵实现。

把双钟中心固定在第 $11431$ 枚零点，再逐渐收窄两轴的分布，第五项读数还能辨出相位平均吗？对每个有限实数浓度 $\kappa\ge547$，四项重建读数都已入窗，而相位半径仍满足 $3/\kappa<1-R^2<4/\kappa$。因此独立测得五个原始观测量时，只要精度足够，就能在整个浓度范围内用 $R^2=1$ 检验单矩阵解释。偏离量随浓度倒数衰减，$\kappa(1-R^2)$ 的极限约为 $3.463969740706598$。这个系数可在参考相位处算出。沿两只钟分别微调相位，求五个原始观测量的变化率；相位半径平方沿这两个切向量的二阶导数各取一半，相加便得到该系数。

若允许第二个可调的相位中心，两份平滑制备的等权混合能同时通过四窗，而且五个平均读数可由同一个三阶幺正矩阵实现。具体地，对每个中心 $(a,b)$，在 Haar 底测度上取归一密度正比于 $\exp\{10^{12}[\cos(x-a)+\cos(y-b)]\}$。第一份以第 $11431$ 枚零点的双钟相位为中心，第二份的中心为 $(2.29983402,y_*)$ 弧度。两份密度均处处为正。让第二个中心的纵坐标从 $3.98659878$ 变到 $3.98660878$，四项读数与各自窗口中心的距离全程小于对应半窗宽的 $0.943$ 倍。两端的 $R^2-1$ 分别约为 $8.94\times10^{-12}$ 和 $-2.88\times10^{-11}$。由连续性，在 $3.9866040023342<y_*<3.9866040023349$ 内至少有一点严格满足 $R^2=1$。第二个中心是为满足这些条件而拟合的。

上述双峰分布的五个读数虽可由同一矩阵重建，完整过程层析仍能区分这份制备与任一幺正通道。对相位概率 $\mu$，不相干平均给出完全正、保迹的通道 $\Phi_\mu(\rho)=\int W_\theta\rho W_\theta^\dagger\,d\mu(\theta)$。固定局部作用的每个 $W_\theta$ 都在同一条径向线上取恒等，在其正交平面上作用为 $U_\theta$，故这些矩阵的复线性张成空间至多为五维。以 $\pi/2$ 为角度单位，在 $(0,0),(1,0),(0,1),(1,1),(2,1)$ 五点，完整矩阵的 Hilbert–Schmidt Gram 行列式约为 $1.30995\times10^{-19}$，严格为正。

$\Phi_\mu$ 的 Choi 矩阵是向量化矩阵 $W_\theta$ 的外积平均。若其核中的向量与某个 $W_\theta$ 的内积非零，连续性会使内积在一个开集上非零。因此，对每个开集都赋予正质量的概率，Choi 秩恰为 $5$。各矩阵元对双钟相位实解析，任何不恒为零的此类内积仅在零面积集合上消失。因此只要概率含有质量非零的 Haar 绝对连续分量，同一秩结论就成立。单个幺正通道的 Choi 秩为 $1$。

要在上述双峰例中看见这种区别，可以两次制备同一纯输入 $(e_1+i e_2)/\sqrt{2}$，每次独立抽取双钟相位，再对两个输出测量交换算子。记单次平均输出为 $\rho$。测得反对称结果的概率是 $(1-\operatorname{Tr}\rho^2)/2$。固定的幺正通道每次给出同一纯态，这一结果的概率为零。在五项味读数恰与单矩阵相容的双峰制备中，区间积分给出这个概率在 $1.30397\times10^{-11}$ 与 $1.30399\times10^{-11}$ 之间。这个输入还给出通道间距离的下界。取菱形范数的一半为距离，该制备离任何单幺正通道都超过 $1.3039\times10^{-11}$。

固定在第 $11431$ 枚零点的双钟中心，也可以通过调节两个方向的展宽，使五个平均值恰好来自同一个幺正矩阵。记 $u=(u_1,u_2)$ 为相对中心的相位，密度正比于 $e^{-\kappa S(u)}$。先取有限个正权余弦代价 $S(u)=\sum_k w_k[1-\cos(k\cdot u)]$，其整数频率生成整个二维整数格。这样密度只在中心取全局最大值。若所有频率的两个坐标的绝对值都不超过 $206$，则每个固定制备的 $\kappa(1-R^2)$ 在大浓度极限都严格为正。能反转这个首项符号的最小坐标上限为 $207$。取两个单位轴频率各占权重 $1$，再加入频率 $(207,-206)$。其权重由 $0$ 调到 $100000$ 时，首项变号。因此在每个充分大而有限的浓度，都能拟合一个权重使 $R^2=1$，且四个读数仍在窗内。

逐项正权的要求决定了上述频率门槛。若可直接耦合两条钟链，令 $z_j=e^{iu_j}-1$，取 $S=(|z_1|^2+|z_2|^2+s|207z_1-206z_2|^2)/2$。这个非负代价只有中心一个零点，傅里叶展开只用两个单位轴频率和它们的差，展开系数可有两种符号。它在中心有与上一构造相同的二阶导数矩阵。因此充分大的每个有限浓度也都容许一个拟合强度 $s$，使全部五项平均值与单矩阵解释相容。按两只钟的原生弧度度量，若要让首项非正，低温高斯近似的最大与最小主轴标准差之比至少约为 $3074.49$。

只给三角回路加一个取向系数，能把热分布的四个味读数推入窗口吗？在高度极限的二时钟环面上，取回路相位差 $x-y$，保留上面拟合的六次谱迹、$\beta=3.53254811$ 与 $\mu=9.24867544$。将原单态大配分函数乘以 $\exp[-42860\sin(x-y)]$ 再归一化。这个按窗口校准的单系数给出 $0.2250353<s_{12}<0.2250639$、$0.0417902<s_{23}<0.0417937$、$0.0037168<s_{13}<0.0037210$ 和 $1.14521<\delta<1.14714$ 弧度，四个区间均落在相应窗口内。同一分布的五个原始均值给出 $0.99998278<R^2<0.99999666$。单个三阶幺正矩阵要求 $R^2=1$，因此这一取向系数通过了四窗检验，仍留下可分辨的五量偏差。

四窗对回路取向系数容许多大的变化？在同一温度、化学势和六次谱迹底权下，改用 $\exp[-\lambda\sin(x-y)]$。对闭区间 $42820\le\lambda\le46200$ 中的每个实数，四个读数都在各自的窗口内。在子区间 $42820\le\lambda\le43920$ 上，还有 $0.99997973<R^2<0.999999961$，从而五个均值始终无法由单个三阶幺正矩阵复现。另一方面，$\lambda\le19285.35$、$37400\le\lambda\le41000$ 和 $\lambda\ge600000$ 均已排除。强取向会把概率集中到 $x-y$ 接近 $-\pi/2$ 的相位差，此时第一混合角低于窗口下沿。其余参数区段的四窗判定，以及上述子区间以外的五量判定，仍有待确定。

加入实流库仑代价后，这种背景选择仍受低温限制。沿用等先验、共同的能量零点和化学势，对四个背景取相同的 $0\leq\lambda\leq0.04737$。仅要求在背景 $11431$ 内热测量得到原填满态的概率至少为 $99\%$，就已要求逆温度 $\beta>3.34$。这一界来自同一 $45$ 粒子空间内的 $240$ 个正交单态。各选一个占据轨道和一个空轨道，并把同一多重态内各分量的跃迁相干相加。在这个温度范围，三个竞争背景各自具有更低的可达能量，按四个配分函数归一化后，背景 $11431$ 的概率小于 $2.708\times10^{-12}$。

能否由相互作用产生这个填充？取零化学势，在原图的每条边上加入相同的密度吸引 $-J n_i n_j$，$J\ge0$。还可同时加入依赖总粒子数的吸引 $-\sum_{k\ge2}g_k\binom{N}{k}$，$g_k\ge0$。原图最大团有 $13$ 个站，$45$ 个粒子的边占据乘积总和至多为 $933$，满态则给出 $135\cdot15^2$。结合相位无关的单步动能迹和平方迹，在整个双钟环面上，任一中性 $45$ 粒子态的能量都比空态与满态中的较低者高出至少 $7.54$ 个单步能量单位。这一类吸引因而无法在零化学势下选出目标填充。[原图上的相互作用与能量余量](https://github.com/the-omega-institute/trureturing-books/issues/2863#issuecomment-7246019591)

把吸引集中在极点的三条平方距离 $68$ 的辐条端点之间，情况随之改变。这三个内站两两以平方距离 $200$ 的边相连。只在这三条内边上取 $J\ge36$ 时，在全部双钟相位上得到唯一的零化学势基态，每个内部分量恰有三个粒子，到下一态的能隙超过 $0.3$。三内站全满态与该基态的重叠平方至少为 $405/409$，而原三个轻模全满态与它的重叠平方小于 $0.01$。这个例子从指定的局部吸引选出了粒子数，同时揭示了三代选择的另一项要求，即选中正确的单粒子子空间。若按平方长度 $200$ 选取全部六条边，其端点还包括三个二聚体，$J\ge162$ 时基态有 $135$ 个粒子。逐一核对全部 $23$ 个长度类，在每次只选一个完整长度类且 $J\ge203$ 时，粒子数等于该类端点数的十五倍，最少为 $60$。[三角形吸引的占据、能隙与原轻带重叠](https://github.com/the-omega-institute/trureturing-books/issues/2863#issuecomment-7246061446)

调节同一三角形吸引的强度也无法恢复轻带。把原轻带填满态投影到中性基态空间，在任何 $J\ge0$ 与两钟相位下，投影范数的平方都小于 $0.448$。空态与内站全满态两个试探态给出基态能量上界，原轻带在内站的四阶占据矩则限制了吸引能产生的混合。对上述四枚候选，直接用轻带投影的主子式计算占据矩，四者的投影范数平方在一切耦合强度下都小于 $2.75\times10^{-4}$。[所有耦合强度上的轻带投影界](https://github.com/the-omega-institute/trureturing-books/issues/2863#issuecomment-7246104667)

总超荷为零时，单个站点仍可能带电。在这个只含物质、没有链路电通量的自由壳中，可以直接检验填满态与逐站超荷中性子空间的重叠。先考察超荷为奇数的两种多重态。要使每站中性，它们在各站合计的占据数都须为偶数。由三个轻模的占据投影算出，这一条件在四枚候选上的概率均小于 $1.42\times10^{-4}$。再固定这些奇数荷的站点占据，剩余偶数荷须在每一站精确抵消其超荷。把十九个站点的待抵消量作一次整数加权求和，仅要求和在模 $65521$ 意义下相等，已经把四枚候选的逐站中性概率上界都压到 $1.37\times10^{-8}$ 以下。带有动力学链路的格点理论还可用电通量的散度平衡物质荷。[填满态的轻带投影及其固定谱源](https://github.com/the-omega-institute/trureturing-books/issues/2863#issuecomment-7246104667)

补上链路以后，可以问平衡这些站点电荷需要多少电通量。在十九站点的 $135$ 条等权边上任选方向，把测得的整数超荷记为 $Q$，允许每个测量构型分别选取满足散度约束 $Bm=Q$ 的链路通量。以 $\sum_e m_e^2$ 计，允许实数通量时，四枚候选上的平均最小代价在 $21.330$ 与 $21.635$ 之间。只给平均电荷配通量，所得代价均小于 $0.00271$，可见主要贡献来自电荷的量子涨落。紧致 $U(1)$ 链路的电通量取整数时，四个平均最小代价都大于 $30.54$ 且小于 $41.024$。这些界对填满态的电荷测量分布取平均。若电哈密顿量为 $H_E=(\kappa/2)\sum_e m_e^2$，相应的平均电能界还须乘以 $\kappa/2$。[壳图的站点次序与边](https://github.com/the-omega-institute/trureturing-experiments/blob/0382ed8bb2cd901b85f322063845a616acca1b88/experiments/ch39-omega-research/replay/ch39-arc-relative-determinant.py)

实通量还能给出一个具体的物质哈密顿量。把每种站点荷构型所需的最小实流代价记为 $V(Q)$，在自由哈密顿量上加一个对角项 $\lambda V(Q)$。取共同化学势 $\mu=9.3$。若 $0\leq\lambda\leq0.01393$，四个背景上全局单态扇区的新基态与原填满态的重叠模方均超过 $99\%$。这个范围由自由壳能隙和填满态下 $V(Q)$ 的方差共同控制。若将对角势改为每个构型的最小整数通量代价，同一重叠界在 $0\leq\lambda\leq0.00533$ 仍成立。

还可以辨认哪些激发首先改变了填满态的能量。实流库仑势是电荷密度的二次式。从填满态出发，它一次至多把两个粒子从轻带提升到重带，每次提升都在轻带留下一个空穴。在四个背景上，能量展开的二阶降幅中均有超过 $99.3\%$ 来自两个不同内部分量各提供一对粒子–空穴的激发。将每种激发按其实际能量代价计入谱和，在 $\mu=9.3$ 时可把连续库仑势的共同保真度范围扩大到 $0\leq\lambda\leq0.04298$。在此区间，四个全局单态基态与对应自由填满态的重叠模方均超过 $99\%$。

库仑耦合增大时，调节化学势还能维持同样的保真度吗？在这个实流模型中，对每个站点电荷构型的库仑代价同时取上界和下界，可以在 $\mu=9.3$ 把四个背景的 $99\%$ 保真度保证延伸到 $0\leq\lambda\leq0.04737$。为了从另一端检验这一条件，把填满态和库仑势对它产生的正交分量放入同一个二维试探空间。两者都有 $45$ 个粒子，所以化学势给它们的能量平移相同。当 $\lambda\geq0.113647$ 时，对任意化学势，编号 $12207$ 的背景已经达不到 $99\%$；当 $\lambda\geq0.117697$ 时，四个背景都达不到。两个界之间的共同保真度仍待确定。

上述区间证书还可量出秩十五的代价。记 $a_{i,j}$ 为第 $i$ 至 $j$ 层的平均能量。证书给出 $\lambda_1<3.1$、$a_{2,3}<8.22501$、$a_{4,7}>10.5999$、$a_{8,15}>15.81795$。任何十五维子空间的总能量至少是最低十五层之和，故其平均能量比 $E_*$ 至少多 $(4a_{4,7}+8a_{8,15}-12E_*)/15>6$ 个单步能量单位，其中 $E_*=(\lambda_1+2a_{2,3})/3$。

两步质量读数下的情形确实不同。取 $h = |\lambda(\lambda - c)|$ 并在每个荷内按 $h$ 升序编号，在整张双钟环面上，五荷逐点共同的两步分界只剩秩 $15$：$\max_q h_{(15)} < 60.3494 < 61.94212 < \min_q h_{(16)}$。秩 $3$ 只在一个开集上是共同分界，例如在 $U = V = 1$ 处有 $\max_q h_{(3)} < 7.53559 < 10.6225 < \min_q h_{(4)}$；在另一个开集上它失效。$q = 1$ 与 $q = -3$ 两个扇区各有一致的三模窗，障碍来自 $q = 2$、$-4$、$6$：它们的第三与第四两步质量在环面上值域相交。所以只要容许的秩包含 $2$、$3$、$4$，任何被加函数不随相位变的可加泛函 $\sum_{j \le r}\varphi(h_{(j)})$ 都不能在整张环面上一致选出三代，以 $h$ 计量的费米能级窗是空集。容许的秩不同时含 $2$ 与 $4$ 时可以有窗：沿用单步读数的 $\{1, 3, 7, 15\}$，窗包含 $[13, 17]$、含于 $(11.68872, 17.97989)$，这时最小割、最小度与固定数 $9$ 全部落在窗的下方，度 $14$ 至 $16$、平均度与谱中心落在窗内。两步读数下共同的秩只有 $15$，$\{1, 3, 7, 15\}$ 在这里是外加的选择（[两步读数下的共同秩与能级窗](https://github.com/the-omega-institute/trureturing-experiments/blob/6c0c783f5f6b1a0691611ae65607a3f018d4cebb/experiments/ch39-omega-research/replay/%E4%B8%A4%E6%AD%A5%E8%B4%A8%E9%87%8F%E8%AF%BB%E6%95%B0%E4%B8%8B%E5%AE%B9%E8%AE%B8%E7%A7%A9%E5%90%AB%E4%BA%8C%E4%B8%89%E5%9B%9B%E6%97%B6%E4%BA%94%E8%8D%B7%E4%B8%80%E8%87%B4%E7%9A%84%E4%B8%89%E4%BB%A3%E8%B4%B9%E7%B1%B3%E8%83%BD%E7%BA%A7%E7%AA%97%E4%B8%BA%E7%A9%BA%E8%80%8C%E5%85%A8%E7%8E%AF%E9%9D%A2%E5%85%B1%E5%90%8C%E4%B8%A4%E6%AD%A5%E5%88%86%E7%95%8C%E5%8F%AA%E5%89%A9%E7%A7%A915.md) · [区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/6c0c783f5f6b1a0691611ae65607a3f018d4cebb/experiments/ch39-omega-research/replay/ch39-two-step-three-generation-window.py)）。

若容许秩保留 $2$ 与 $3$，上方最近的竞争秩究竟可以多近？设它为 $R>3$。手工比较各秩的能量 $\sum_{j\le r}(h_{(j)}-\mu)$。逐项相减可见，秩 $3$ 胜过秩 $2$ 当且仅当 $\mu>h_{(3)}$，胜过秩 $R$ 当且仅当 $\mu<(h_{(4)}+\cdots+h_{(R)})/(R-3)$。质量按升序排列，前一条件也排除更小的秩，后一条件也排除更大的秩。在五荷、整张双钟环面及 $0\le\delta\le10^{-8}$ 上，区间证书给出 $h_{(3)}<16.4$，且第四至第七质量的均值大于 $17.5$。所以 $R\ge7$ 时，整个能级区间 $[16.4,17.5]$ 都可用。反过来，荷 $-4$ 在一处的第三质量超过 $16.28$，荷 $1$ 在双钟相位皆为 $1$ 处的第四至第六质量均值低于 $12.82$，同一个能级无法满足两端。由于右侧均值随 $R$ 不减，$R\le6$ 全部被排除。若 $3$ 已是最高容许秩，只需满足下界。 [区间复算与见证](https://github.com/the-omega-institute/trureturing-books/issues/1818#issuecomment-7238183105)

这两条全环面结论还可以完全不经过余弦与正弦来核验。把两只钟的相位当作单位圆上的自由点，用 Cayley 参数的两张图覆盖圆；球壳的固定边相位是代数数，$117$ 条非辐边中有 $114$ 条含无理平方根，分属 $20$ 个平方类，把它们换成分母为 $2^{30}$ 的有理点，并用整数平方根把由此带来的本征值误差精确控制在 $10^{-8}$ 以内。两条结论于是化为有理系数矩阵族的惯性命题，由三循环分块、舒尔补的惯性可加性与伯恩斯坦系数定号逐盒核验，全程只有整数与有理数运算。上面两处的界就取自这份证书：它覆盖整张实环面，端点的见证点又都取在有理联合相位上，所以无论对每个荷各自的有理相位量化，还是只对两只钟的有理联合相位量化，这些界都原样成立。费米能级落在 $(8.220648,\, 8.221)$ 或 $(10.6,\, 10.635617)$ 时是否仍一致选出三代，尚未判定。换一种证明没有改变结论的身份，它们仍是模型内定理（[精确有理证书](https://github.com/the-omega-institute/trureturing-experiments/blob/0382ed8bb2cd901b85f322063845a616acca1b88/experiments/ch39-omega-research/replay/%E9%92%9F%E7%9B%B8%E4%BD%8D%E5%8F%96%E5%9C%86%E4%B8%8A%E8%87%AA%E7%94%B1%E7%82%B9%E6%97%B6%E4%B8%A4%E6%AD%A5%E5%88%86%E7%95%8C%E5%8F%AA%E5%89%A9%E7%A7%A915%E4%B8%94%E5%8D%95%E6%AD%A5%E4%B8%89%E4%BB%A3%E7%AA%97%E5%8C%85%E5%90%AB%E5%85%AB%E7%82%B9%E4%BA%8C%E4%BA%8C%E4%B8%80%E8%87%B3%E5%8D%81%E7%82%B9%E5%85%AD%E5%B9%B6%E5%90%AB%E4%BA%8E%E5%85%AB%E7%82%B9%E4%BA%8C%E4%BA%8C%E9%9B%B6%E5%85%AD%E5%9B%9B%E5%85%AB%E8%87%B3%E5%8D%81%E7%82%B9%E5%85%AD%E4%B8%89%E4%BA%94%E5%85%AD%E4%B8%80%E4%B8%83%E5%9D%87%E6%9C%89%E7%B2%BE%E7%A1%AE%E6%9C%89%E7%90%86%E8%AF%81%E4%B9%A6.md) · [复算脚本](https://github.com/the-omega-institute/trureturing-experiments/blob/0382ed8bb2cd901b85f322063845a616acca1b88/experiments/ch39-omega-research/replay/ch39-rational-torus-shell-gap-certificates.py)）。

这三个轻态能直接充当[第八章](ch08-flavor-hierarchy-and-ckm.md)的三代味空间吗？在两只钟的全部允许相位上，任一单位轻态至少有八分之一的概率落在极点与三条射线首站之外。因此轻带与支撑在这四站上的味空间只有零向量相交。在第 $2\,306\,888\,100\,085$ 枚正零点，五种荷分别与四种三源空间配对，二十个正交投影全都满秩，但最小主夹角仍超过 $65.73^\circ$。即使把投影换成距离它最近的保长映射，上下夸克轻线得到的九个混合矩阵元的模也全部大于 $0.025$，超过参考上界 $|V_{ub}|\le0.003787$。把轻模数定为三之后，还须解释它们怎样耦合到夸克味空间。[轻带与三源的主夹角](https://github.com/the-omega-institute/trureturing-experiments/blob/5f3cbc15b521eb464c16e0b08dcca0c2fdf98cdf/experiments/ch39-omega-research/replay/ch39-native-band-gram-angles.py) · [保长映射与夸克混合](https://github.com/the-omega-institute/trureturing-experiments/blob/5f3cbc15b521eb464c16e0b08dcca0c2fdf98cdf/experiments/ch39-omega-research/replay/ch39-polar-light-band-ckm.py)

取支撑在这四站上的三个算术 Gram 源 $g_1,g_2,g_3$。对每种荷 $q$，在第一枚正零点的高度 $\gamma_1$ 对三个源施加 $F(L_q(\gamma_1))$，其中 $F(x)=1/(1+(x/9)^{512})$。对双钟的任意目标相位和 $0\le\delta\le10^{-8}$，把三个制备源正交投影到目标单步磁拉普拉斯的最低三态上，所得三列总能张成这一轻带，其最小奇异值大于 $1.36754\times10^{-5}$。若把这三列的奇异值直接读作夸克质量（每个部门可自选标尺），即使对三源作任意共同可逆换基，上、下部门最重与最轻质量比的商 $(m_t/m_u)/(m_b/m_d)$ 也小于 $9.874$，而 $1\,\mathrm{TeV}$ 的参考区间要求它大于 $128.56$。[三源滤波](https://github.com/the-omega-institute/trureturing-experiments/blob/d3cb0b4a94354155c551903735e34d1dc42640fd/experiments/ch39-omega-research/replay/ch39-first-zero-filtered-gram-sources.py) · [质量层级界](https://github.com/the-omega-institute/trureturing-experiments/blob/da61c6d00d968234d46c687971ca3ebcb9b87467/experiments/ch39-omega-research/replay/ch39-first-zero-relative-quark-spectrum.py) · [跑动质量参考区间](https://arxiv.org/html/2510.01312v2#Sx1.T2)

换一个共同制备背景，能同时恢复六个夸克质量和 CKM 混合吗？沿用上述三源与滤波器，在各自目标单步轻带的正交归一标架中把上、下型投影列记为 $A_u,A_d$。任一矩阵失秩便给出零质量。若两者可逆，共同换基在 $A_uA_d^{-1}$ 中消去，两部门各自的整体标尺也保留其奇异值 $j_1\le j_2\le j_3$ 的两个相邻比。在整个允许的共同制备域内，即使两部门独立选取目标轻带，$j_2/j_1$ 和 $j_3/j_2$ 至少有一个小于 $52.90$，而 $1\,\mathrm{TeV}$ 的质量与混合参考窗分别要求它们大于 $77.12$ 和 $61.32$。若两部门各选连续制备相位并在各自的制备背景上读取，按目标校准相位、共同换基和部门标尺就能精确达到六质量及带号 CKM 的中心值。对应到实际零点，上型取第 $2\,345\,666$ 枚、下型取第 $964\,890$ 枚正零点，按数据校准任意可逆的共同复换基与两个独立正标尺后，无论只拟合六个 Yukawa 耦合和三个 CKM 混合角，还是再计入带号 CP 相位，各项相对参考中心的绝对偏差除以各自半宽后的最大值，最小都约为 $5.7433945\%$。让两个编号各自在中心前后 $64$ 号内变化，每个部门在自己的制备壳上读出并逐对校准共同换基和部门标尺，$16\,641$ 对中有 $97$ 对能达到六质量窗，再要求最小混合角 $\theta_{13}$ 入窗就只剩中央对。即使可逐对另选两个目标轻带，十项同时入窗的仍只有这一对。复共轭保留质量和相对奇异谱，却翻转 Jarlskog 不变量的符号，因此这项校准仍需输入 CP 方向。[共同背景的相邻比界](https://github.com/the-omega-institute/trureturing-experiments/blob/313876c5c32cb7dc5a40161c6108581f582ca5e2/experiments/ch39-omega-research/replay/ch39-moving-preparation-quark-shape.py) · [独立制备的中心解](https://github.com/the-omega-institute/trureturing-experiments/blob/0952a5c729475f341f367b3ffe731dfcd099301b/experiments/ch39-omega-research/replay/ch39-independent-preparation-quark-target.py) · [CP 符号辨识](https://github.com/the-omega-institute/trureturing-experiments/blob/977f4ebfc50aa2b6ea73dae7fbd7e17ed5114d7d/experiments/ch39-omega-research/replay/ch39-relative-spectrum-ckm-reconstruction.py) · [实际零点对与邻号唯一性](https://github.com/the-omega-institute/trureturing-experiments/blob/fa54e8191067267e884e04f5f6897efefe4cbf23/experiments/ch39-omega-research/replay/%E5%AE%9E%E9%99%85%E5%A4%B8%E5%85%8B%E9%9B%B6%E7%82%B9%E5%AF%B9%E5%9C%A8%E5%89%8D%E5%90%8E%E5%85%AD%E5%8D%81%E5%9B%9B%E5%8F%B7%E7%BB%84%E5%90%88%E4%B8%AD%E7%9A%84%E5%94%AF%E4%B8%80%E6%80%A7.md) · [九项与十项的最优校准精度](https://github.com/the-omega-institute/trureturing-experiments/blob/d0c5ab50ebaf763fea12e2629cb6760205448f08/experiments/ch39-omega-research/replay/%E4%B8%A4%E4%B8%AA%E6%8C%87%E5%AE%9A%E9%9B%B6%E7%82%B9%E4%B8%8A%E5%A4%B8%E5%85%8B%E4%B9%9D%E9%A1%B9%E4%B8%8E%E5%8D%81%E9%A1%B9%E7%9A%84%E6%9C%80%E4%BD%B3%E5%90%8C%E6%97%B6%E6%8B%9F%E5%90%88%E7%B2%BE%E5%BA%A6.md)

若改用壳的三个轻能量选编号，在每个三循环字符块取最低能量 $e_{q,j}(n)$，两部门对所有正零点编号 $n$ 分别最小化同一非常数实多项式给出的 $\sum_{j=0}^{2}f(e_{q,j}(n))$。即使允许并列，要让两枚中央编号各自达到全局最小，$f$ 的最低次数也恰为十二。取六个目标能量的指定有限小数近似 $a_i$，所得有理系数多项式 $f(t)=\prod_{i=1}^{6}(t-a_i)^2$ 使上型与下型的中央编号各自成为本部门唯一的全局极小点。两钟相位置零、辐边权取一，在每个含三站轨道的循环不变子集上，以主子块或诱导图的三个字符最低能量为参考根。上下型共有 $63\,504$ 种配对。对每一对，都有一枚竞争零点，在六根各自偏移至多 $1/200$ 的整个闭盒内，其完整软化壳作用比本部门目标低 $112$ 以上。固定一组十二种配方及其全部参考根，只按目标校准正有理权重，就能使上下型中央编号及其各自前后邻号组成的九对中的任意一对，在各自部门的全体正零点中唯一取到最小作用。若上下型各自从全部 $126$ 个子集中独立均匀抽取，只要边界约定与子集选择独立，上型第 $24\,685$ 枚的平均作用就低于上型中央编号。要复现每对编号各自的校准多项式（容许相差常数），可问在几何类内等权抽样之外，至少须用多少概率直接指定子集对。中央配对约需 $0.01654324\%$，在两部门各取中央及前后各两枚的 $25$ 对中唯一最低，预登记的外圈 $16$ 对均高于它。固定同一个已校准的复源、制备算子和两个部门标尺，上型改用第 $27\,804\,036$ 枚、下型仍用第 $964\,890$ 枚，所需比例就严格低于中央，且六个夸克质量、三个 CKM 混合角和 CP 相位到各自参考中心的偏差都小于对应半宽的 $1/8$。按重数计的零点正纵坐标上，双钟等分布还保证存在满足这两项条件、两枚零点高度都可任意大的配对。若允许三个轻能量之间出现对称交叉项，也允许其他编号并列，则共同实对称多项式所需的最低总次数是四，达到该次数的构造用两个目标的能量总和校准。[十一次及以下的排除](https://github.com/the-omega-institute/trureturing-experiments/blob/5434b34bb36e0b45997a48bd7c1dcc1081fabbdd/experiments/ch39-omega-research/replay/%E4%B8%A4%E4%B8%AA%E5%A4%B8%E5%85%8B%E9%9B%B6%E7%82%B9%E5%85%B1%E5%90%8C%E5%8F%96%E5%BE%97%E5%8F%AF%E5%8A%A0%E8%B0%B1%E4%BD%9C%E7%94%A8%E5%85%A8%E5%B1%80%E6%9C%80%E5%B0%8F%E7%9A%84%E6%9C%80%E4%BD%8E%E6%AC%A1%E6%95%B0.md) · [十二次有理构造与唯一性](https://github.com/the-omega-institute/trureturing-experiments/blob/1e1b690191e430c95bc87a0663bd532914fdf17a/experiments/ch39-omega-research/replay/%E5%8D%81%E4%BA%8C%E6%AC%A1%E6%9C%89%E7%90%86%E8%B0%B1%E4%BD%9C%E7%94%A8%E5%9C%A8%E5%85%A8%E4%BD%93%E9%9B%B6%E7%82%B9%E4%B8%AD%E5%94%AF%E4%B8%80%E9%80%89%E5%87%BA%E4%B8%A4%E6%9E%9A%E5%A4%B8%E5%85%8B%E7%BC%96%E5%8F%B7.md) · [允许对称交叉项时的最低总次数](https://github.com/the-omega-institute/trureturing-experiments/blob/514b82caf47eb3fc7e5802097da011c73aedf456/experiments/ch39-omega-research/replay/%E5%85%81%E8%AE%B8%E4%B8%89%E4%B8%AA%E8%BD%BB%E8%83%BD%E9%87%8F%E4%BA%A4%E5%8F%89%E6%97%B6%E5%85%B1%E5%90%8C%E6%9E%81%E5%B0%8F%E7%9A%84%E6%9C%80%E4%BD%8E%E6%80%BB%E6%AC%A1%E6%95%B0.md) · [子图权重与九个可选配对](https://github.com/the-omega-institute/trureturing-experiments/blob/1c85262bb02c0eda3bdfe2417b844d0ac2693894/experiments/ch39-omega-research/replay/%E5%8E%9F%E5%A3%B3%E5%AD%90%E5%9B%BE%E4%BD%9C%E7%94%A8%E7%9A%84%E5%8D%95%E4%B8%80%E9%85%8D%E6%96%B9%E4%B8%8E%E6%AD%A3%E6%9D%83%E6%B7%B7%E5%90%88.md) · [指定子集的最小概率与近邻比较](https://github.com/the-omega-institute/trureturing-experiments/blob/346ea0a3e9b196486a7f7ba1e3c4e3b4cf3e69ab/experiments/ch39-omega-research/replay/%E6%8C%89%E8%BD%A8%E9%81%93%E8%BA%AB%E4%BB%BD%E9%85%8D%E9%87%8D%E7%9A%84%E6%9C%80%E5%B0%8F%E6%A6%82%E7%8E%87%E4%B8%8E%E5%8D%81%E5%85%AD%E7%BB%84%E7%95%99%E5%87%BA%E6%A3%80%E9%AA%8C.md) · [冻结十项读出后的任意高低费用配对](https://github.com/the-omega-institute/trureturing-experiments/blob/99d2dfdc981e39188b389241e6adfa814282d956/experiments/ch39-omega-research/replay/%E5%86%BB%E7%BB%93%E5%A4%B8%E5%85%8B%E5%8D%81%E9%A1%B9%E8%AF%BB%E5%87%BA%E5%90%8E%E4%BB%8D%E6%9C%89%E4%BB%BB%E6%84%8F%E9%AB%98%E7%9A%84%E4%BD%8E%E8%B4%B9%E7%94%A8%E7%BC%96%E5%8F%B7%E5%AF%B9.md)

**三能量的孤立极小值（`ARGUED`）。** 若要求同一实对称多项式在整个实能量空间非负，且零点恰为两组三能量的所有排列，最低总次数是六。写 $S_1,S_2,S_3$ 为三个基本对称多项式，在能量变量中的次数依次为 $1,2,3$。次数至多五的作用对 $S_3$ 至多是仿射函数。每组目标的三个能量互异，因此从能量到 $(S_1,S_2,S_3)$ 的 Vandermonde 雅可比可逆。在目标附近固定 $S_1,S_2$，$S_3$ 可以向两侧改变。仿射函数若在这段区间内非负且在内点为零，就在整段为零，无法给出孤立零点。设两组目标的能量和为 $a,b$，对 $j=2,3$，令 $L_j$ 线性插值两组目标的 $(S_1,S_j)$。六次作用

$$
[(S_1-a)(S_1-b)]^2+[S_2-L_2(S_1)]^2+[S_3-L_3(S_1)]^2
$$

的零点由三个基本对称量确定，恰是目标能量的排列。只在实际零点编号上要求唯一时，已知的总次数范围为四至六。

在这两个零点各自的制备壳上读取，取正交三源坐标中的两个 Gram 矩阵 $U=A_u^*A_u$ 和 $D=A_d^*A_d$，则要用它们的厄米多项式直接给出正定源协方差 $S=KK^*$ 并使十项同时入窗，最低次数是二。若再固定原校准的部门标尺并要求精确重现原换基给出的十项读数，恰有四个不同的二次协方差满足条件，每个解中 $i(UD-DU)$ 的系数都非零。若每个矩阵乘积与它的反序乘积共用一个实系数，重现同一组精确读数的最低次数是三，全部三次协方差解构成两条互不相交的光滑闭曲线。[最低次数](https://github.com/the-omega-institute/trureturing-experiments/blob/7f7156132c22c3c1194c770cf0f773b2ee23cf88/experiments/ch39-omega-research/replay/%E4%B8%A4%E4%B8%AA%E5%A4%B8%E5%85%8B%E5%AE%9E%E9%99%85%E9%9B%B6%E7%82%B9%E7%9A%84%E6%9C%80%E4%BD%8E%E4%BA%8C%E6%AC%A1Gram%E5%A4%9A%E9%A1%B9%E5%BC%8F.md) · [四个协方差](https://github.com/the-omega-institute/trureturing-experiments/blob/7f7156132c22c3c1194c770cf0f773b2ee23cf88/experiments/ch39-omega-research/replay/%E5%9B%BA%E5%AE%9A%E4%B8%A4%E9%9B%B6%E7%82%B9%E5%8D%81%E9%A1%B9%E8%AF%BB%E6%95%B0%E6%81%B0%E6%9C%89%E5%9B%9B%E4%B8%AA%E5%8E%84%E7%B1%B3%E4%BA%8C%E6%AC%A1%E6%BA%90%E5%8D%8F%E6%96%B9%E5%B7%AE.md) · [实系数下的三次解](https://github.com/the-omega-institute/trureturing-experiments/blob/7957c7a1c405c8248edde2c8afc7de3afbd136b9/experiments/ch39-omega-research/replay/%E5%9B%BA%E5%AE%9A%E5%8D%81%E9%A1%B9%E8%AF%BB%E6%95%B0%E6%97%B6%E5%AE%9E%E7%B3%BB%E6%95%B0%E4%B8%89%E6%AC%A1%E6%BA%90%E7%9A%84%E4%B8%A4%E6%9D%A1%E9%97%AD%E6%9B%B2%E7%BA%BF.md)

在上述实系数约束下，二次协方差可以让六个夸克质量同时入窗，但再要求最小混合角 $\theta_{13}$ 入窗就排除了整个二次族，即使允许各部门任选正标尺。在同一对制备背景上，若令单个振幅 $X$ 为 $U,D$ 的至多二次复系数多项式，则每个三阶半正定协方差都可写成 $S=XX^*$，因此要预测质量与混合，仍须由作用量独立于目标数据确定系数。[六质量与一个混合角](https://github.com/the-omega-institute/trureturing-experiments/blob/20621e8c850a1b22e863fd009c702edde8139d2d/experiments/ch39-omega-research/replay/%E5%85%AD%E8%B4%A8%E9%87%8F%E4%B8%8E%E4%B8%80%E4%B8%AA%E6%B7%B7%E5%90%88%E8%A7%92%E6%8E%92%E9%99%A4%E5%85%A8%E9%83%A8%E5%AE%9E%E7%B3%BB%E6%95%B0%E4%BA%8C%E6%AC%A1%E6%BA%90.md) · [二次振幅的因子分解](https://github.com/the-omega-institute/trureturing-experiments/blob/78e2205080b6770d57f6a429328e7af9a3582ebc/experiments/ch39-omega-research/replay/%E5%8D%95%E4%B8%AA%E4%BA%8C%E6%AC%A1%E6%8C%AF%E5%B9%85%E5%A4%8D%E7%8E%B0%E5%A4%B8%E5%85%8B%E6%BA%90%E5%B9%B6%E5%9C%A8%E5%85%A8%E9%83%A8%E8%BF%91%E9%82%BB%E4%BF%9D%E6%8C%81%E6%AD%A3%E5%AE%9A.md)

这个三阶例子恰在一个余维界上。七个词 $I,U,D,U^2,UD,DU,D^2$ 在这对制备上复线性无关，在九维矩阵空间中留下两个独立的复约束。一般地，设振幅有 $m$ 行、$n$ 列。手工推导表明，只要允许的复线性子空间的复余维至多为 $n-1$，每个秩至多为 $n$ 的 $m$ 阶半正定源都有振幅因子，即使源是奇异的。右乘酉矩阵保持 $XX^*$ 不变，这一自由度足以同时满足这些约束。再多一个约束便可能漏掉指定的非零目标 $S$：取 $u^*Su>0$，要求 $u^*X=0$ 恰好给出 $n$ 个独立复约束，却使 $u^*XX^*u=0$。零源总可取 $X=0$，而超过 $n$ 的秩已超出振幅的列数。[余维界的变分推导](https://github.com/the-omega-institute/trureturing-books/issues/1617#issuecomment-7230510590) · [矩形因子](https://github.com/the-omega-institute/trureturing-books/issues/1617#issuecomment-7230517942)

**哪些制备能生成所有源（`ARGUED`）。** 对任意固定的三阶厄米制备 $u,d$，七词复振幅能生成所有半正定源，当且仅当这七个词线性无关。判据只涉及制备本身。两者须无公共本征向量，且对每个非零实数对 $(a,b)$，$au+bd$ 都须有三个相异本征值。若有公共本征向量，所有词都保持它张成的直线及其正交补，跨这两个块的秩一源便无法生成。在没有公共本征向量时，$i(ud-du)$ 非零，且在迹内积下与其余六个对称化词正交。因此词之间的依赖给出一条实二次关系。旋转两变量并配方，若二次部分满秩，便得到两个移位生成元的平方之间的仿射关系。每个平方都与两个生成元对易，故为标量，其生成元至多有两个本征值。若二次部分秩一，另一变量的一次项系数非零就会使两者对易，系数为零则留下单变量的二次关系。反过来，有重本征值的三阶厄米矩阵满足二次多项式。

后一种失秩怎样限制源？排除公共本征向量后，平移并缩放有重本征值的矩阵，可把两个生成元写为秩一投影 $vv^*$ 与厄米矩阵 $H$。在 $H$ 的本征基中，三个本征值 $h_i$ 相异，且可取 $v_i>0$。对角元可由 $I,H,H^2$ 任意指定，而非对角元必须满足 $X_{ij}/(v_iv_j)=\alpha+\beta h_i+\gamma h_j$。由此解秩一因子 $X=xy^{\mathsf T}$ 的条件，可达的源射线恰好构成复射影平面内的一条光滑二次曲线及其一条切线。例如 $x=(v_1,iv_2,0)^{\mathsf T}$ 在两者之外，归一化后仍无法生成。

即使保持制备正定且迹为一，逼近失秩点也可能迫使系数发散。取 $u=\operatorname{diag}(1,2,3)/6$，$d_t=(I+J+t\operatorname{diag}(1,-2,1))/6$，其中 $J$ 的每个元素都是一，$|t|<1/2$，$t$ 为实数。固定 $x=(1,1,0)^{\mathsf T}/\sqrt{2}$。当 $t\ne0$ 时，源 $xx^*$ 的每个因子中 $d_t^2$ 的系数模都恰为 $3/|t|$。要读出这个系数，取振幅转置对称部分的第 $23,31,12$ 项，分别以 $-1,2,-1$ 加权求和。前六个词的加权和均为零，$d_t^2$ 给出 $t/6$。反对称部分只有对易子这一个方向，其像由 $(1,1,1)^{\mathsf T}$ 与 $(1,2,3)^{\mathsf T}$ 张成。因 $x$ 不在这个平面内，各因子只差整体相位都等于 $xx^{\mathsf T}$，后者的加权和为 $-1/2$。在 $t=0$ 处，这个源便失去因子。[射线判据、精确系数与矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/2890#issuecomment-7246177093)

如果只要求近似这个源，系数还会发散吗？取 $\|X\|_F=1$，则 $p=x^*XX^*x$ 是迹一输出在目标射线上的概率，输出也可以是混合态。设 $P$ 是到前六个词张成空间的 Frobenius 正交投影，$T(X)=(x^*X)^{\mathsf T}$。改变 $t$ 只给前六词中的矩阵加上对角项，而 $I,u,u^2$ 已张成全部对角矩阵，故投影 $P$ 保持不变。在 $t=0$ 处，第七个词也落在这个空间内，最大可达概率是 $TPT^*$ 的最大本征值。投影计算给出

$$
TPT^*=\frac1{12}\begin{pmatrix}9&2&-1\\2&9&2\\-1&2&10\end{pmatrix}.
$$

因此最大可达概率是 $576z^3-1344z^2+1008z-239$ 的最大根 $\rho\approx0.97394996$。连正定源 $0.99xx^*+0.01I/3$ 也不可达，其目标概率为 $149/150$。当 $0<|t|<1/2$ 时，第七个词垂直于前六词的分量长为 $|t|/\sqrt{108}$。若要求 $p\ge0.99$，沿这个方向优化振幅所得的第七个系数的最小模为 $\kappa/|t|$，其中 $1.38828<\kappa<1.38829$。[投影计算与有限精度下的最小系数](https://github.com/the-omega-institute/trureturing-books/issues/2890#issuecomment-7246381417)

在同一族制备中固定 $0<|t|<1/2$。给定迹一半正定源 $S$，记 $C_t(S)$ 为所有满足 $XX^*=S$ 的七词振幅中第七个系数 $c_7$ 模长的最小值。为求最费系数的源，把前述加权和写作 $\operatorname{tr}(HX)=tc_7/6$，其中 $H$ 是实对称矩阵，对角元为零，$(H_{23},H_{31},H_{12})=(-1,2,-1)/2$。词空间包含所有复转置对称矩阵：对角元已可任取，$d_t$ 与 $ud_t+d_tu$ 的非对角三元组分别正比于 $(1,1,1)$ 和 $(5,4,3)$，而 $d_t^2$ 的加权和非零，补足第三个方向。取谱分解 $S=\sum_j\lambda_j z_jz_j^*$，本征向量正交归一。任取三个符号 $\epsilon_j=\pm1$，对称振幅 $X=\sum_j\epsilon_j\sqrt{\lambda_j}\,z_jz_j^{\mathsf T}$ 都生成同一个 $S$。对八种符号组合取平均，$|\operatorname{tr}(HX)|^2$ 的交叉项相消，故

$$
\frac{t^2 C_t(S)^2}{36}\le\sum_j\lambda_j|z_j^{\mathsf T}Hz_j|^2
\le\operatorname{tr}(H^2S).
$$

秩一源的代价可以逐条射线算出。写 $P_x=xx^*$，其中 $\|x\|=1$，并记对易子的像平面为 $L=\{x:x_1-2x_2+x_3=0\}$。每个因子都形如 $xy^{\mathsf T}$，其中 $\|y\|=1$。若 $x,y$ 线性无关，因子的反对称部分就以二者张成的平面为像，故该平面必须是 $L$。反过来，若 $x,y\in L$，则 $xy^{\mathsf T}-yx^{\mathsf T}$ 必为对易子的倍数，因为一个二维平面内两向量的外积只张成一个方向。对称部分又总在词空间内。于是平面外的 $y$ 只能与 $x$ 相差一个相位，平面内则可统一取 $y=(1,1,1)^{\mathsf T}/\sqrt3$，此时 $Hy$ 垂直于 $L$。由迹配对得到

$$
C_t(P_x)=\frac{6}{|t|}
\begin{cases}
|2x_1x_3-x_2(x_1+x_3)|,&x\notin L,\\
0,&x\in L.
\end{cases}
$$

$H$ 的本征值为 $-1,(1\pm\sqrt3)/2$，所以对所有源所得的迹上界仅当 $S$ 为到 $w=(1,1-\sqrt3,1)^{\mathsf T}$ 所张直线的正交投影时才达到 $\|H\|_{\mathrm{op}}^2$。由于 $w\notin L$，代入其单位向量便得到最大代价 $3(1+\sqrt3)/|t|$，且极大源唯一。[最坏情形的推导与精确矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/2890#issuecomment-7249361387)

现在固定制备，只改变所测的源。若从平面外趋近 $L$ 内的一条射线，则在极限处代入 $x_2=(x_1+x_3)/2$，得到代价趋于 $3|x_1-x_3|^2/|t|$，而该射线本身的代价为零。平面内只有 $(1,1,1)^{\mathsf T}$ 所张射线处连续，最大跳幅 $6/|t|$ 只在 $(-1,0,1)^{\mathsf T}$ 所张射线处达到。在平面外，按 $X=xv^*$ 的记法，唯一的右因子射线由 $v=\bar x$ 给出。复共轭保持两射线投影之差的算子范数，因此在任意两条这样的射线之间，右因子的距离恰等于源的距离。[逐射线代价、测量误差与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/2890#issuecomment-7249482263)

代价的跳变也会发生在正定源内部。取实正交归一基 $e=(1,1,1)^{\mathsf T}/\sqrt3$、$h=(-1,0,1)^{\mathsf T}/\sqrt2$、$n=(1,-2,1)^{\mathsf T}/\sqrt6$，其中 $n$ 垂直于对易子的像平面 $L$。设正定源 $S$ 满足 $Sn=\gamma n$，且 $\gamma$ 是 $S$ 的单重最大或单重最小本征值。记 $\beta=h^*Sh$，则手工推导给出 $C_t(S)=6\max(0,\sqrt\gamma-\sqrt\beta)/|t|$。

把振幅写成 $X=S^{1/2}U$，其中 $U$ 酉。由于反对称部分只作用在 $L$ 内，$X$ 沿 $n$ 的行与列互为转置，故 $\|Xn\|^2=\|X^*n\|^2=\gamma$。于是单位向量 $Un$ 的瑞利商取到单重极值，只能沿 $n$。所有因子因此都按 $L$ 与 $n$ 分块。法向块是模为 $\sqrt\gamma$ 的标量 $z$。平面块可取遍 $(S|_L)^{1/2}V$，其中 $V$ 是任意二维酉矩阵，因为每个这样的分块因子都满足词空间的反对称约束。在这组基下，迹配对化为 $tc_7/6=z-h^*Xh$。当 $Vh$ 取遍平面内的单位向量，$h^*Xh$ 取遍半径 $\sqrt\beta$ 的闭圆盘。$z$ 到圆盘的距离乘以 $6/|t|$，就是所求的最小系数模长。

例如在 $(e,h,n)$ 基中取 $S_\delta=\operatorname{diag}(3/7-\delta,1/7,3/7+\delta)$，其中 $0\le\delta<2/7$。在 $\delta=0$ 处，原坐标中的 $X_0=(\operatorname{diag}(1,-2,1)+J/3)/\sqrt7$ 平方即得 $S_0$，三个非对角元相等使加权和为零。只要 $\delta>0$，法向本征值就成为单重最大值。虽然 $\|S_\delta-S_0\|_{\mathrm{op}}=\delta$，最小本征值始终为 $1/7$，代价却从零跳到正的单侧极限 $6(\sqrt3-1)/(\sqrt7\,|t|)$。[极端本征值处的因子与原矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/2890#issuecomment-7251961314)

**七个词的条件数（`ARGUED`）。** 从振幅反求七个系数时，误差会放大多少？先固定各词的尺度，令 $u=U/\operatorname{tr}U$、$d=D/\operatorname{tr}D$，以 $Wc$ 表示系数为 $c\in\mathbb C^7$、按 $I,u,d,u^2,ud,du,d^2$ 排列的振幅。系数取欧氏范数，振幅取 Frobenius 范数。在上型第 $2{,}345{,}666$ 个零点与下型第 $964{,}890$ 个零点的两个制备盒内，$W$ 的最小奇异值大于 $0.000155736$，最大与最小奇异值之比介于 $17092.48$ 与 $17092.53$ 之间。用区间包住七个词，再对舍入后的词计算Gram 矩阵，以精确的行列式符号即可核对这些界。因此，词空间中两个振幅的系数差满足 $\|\Delta c\|_2\le\|\Delta X\|_F/\sigma_{\min}(W)$。给定协方差后，每个容许因子 $X=Wc$ 都满足 $\|c\|_2\le\sqrt{\operatorname{tr}S}/\sigma_{\min}(W)$，因为 $\|X\|_F^2=\operatorname{tr}S$。协方差仍允许每个非零因子取任意整体相位。[条件数证书与推导](https://github.com/the-omega-institute/trureturing-books/issues/1771#issuecomment-7236486034)

这个估计还给出了所有半正定源都能分解的邻域。在同一组源坐标内扰动 $u,d$，使各自的 Frobenius 误差至多为 $\eta$，并保持半正定且迹为一。各矩阵的算子范数都至多为一，由 $a'b'-ab=(a'-a)b'+a(b'-b)$，每个二次词的误差至多为 $2\eta$。两个一次词与四个二次词合起来给出 $\|W'-W\|_{\mathrm{op}}\le\sqrt{2+4\cdot 2^2}\,\eta$。对单位系数向量取最小值，就得到最小奇异值变化的同一个上界。也可把正奇异值看作对角块为零、非对角块为 $W,W^*$ 的厄米矩阵的本征值，应用[厄米矩阵的本征值扰动界](lean:D5/S3/SpectralTopology/HermitianEigenvaluePerturbation.abs_eigenvalues0_sub_le_norm)。当 $\eta\le 3.67\times10^{-5}$ 时，七个词仍然线性无关，所张空间的复余维仍为二，因而上述分解论证也覆盖奇异的目标源。

**秩一源能确定振幅吗？（`ARGUED`）** 在上述两个制备盒中各固定一处制备，把秩一源归一为 $S=xx^*$，其中 $\|x\|=1$。除三条复射线外，$S$ 都将七个系数确定到一个整体相位。要找出例外，先看因子 $X$ 的像空间。它与 $XX^*$ 的像空间相同，所以每个因子都可写成 $X=xv^*$，其中 $\|v\|=1$。在 Frobenius 内积下，七词空间的正交补有一组厄米基 $A,B$。因子属于词空间恰好要求 $v$ 同时垂直于 $Ax$ 和 $Bx$。这两个向量线性无关时，其共同垂直空间只剩一条复直线，确定了 $v$ 的方向。每个这样的振幅都有唯一的一组系数。

用七个词的迹约束解出 $A,B$，区间计算给出一组基，使 $\det B\in(-0.618,-0.617)$，实三次多项式 $\det(A+tB)$ 的判别式在 $(-1.076,-1.075)$ 内。因此 $B^{-1}A$ 有三个互异的本征值。$Ax$ 与 $Bx$ 线性相关的源射线恰好是三条本征线。在每条本征线上，$v$ 可取 $(Bx)^\perp$ 内任意方向，除去整体相位后，这些方向构成一条复射影直线。这里的反演也失去连续性。取三条本征线的代表 $x_1,x_2,x_3$。沿 $x_1+t x_2$ 趋近 $x_1$ 时，$v$ 始终垂直于 $Bx_1,Bx_2$。沿 $x_1+t x_3$ 趋近时，$v$ 则垂直于 $Bx_1,Bx_3$。三个像向量线性无关，所以两条路径给出的右因子方向有不同的极限。其余两条本征线同理。[区间证书、秩一分解与局部误差界](https://github.com/the-omega-institute/trureturing-books/issues/2428#issuecomment-7242809605)

在例外射线附近，源的微小误差会把系数推开多远？用两个单位向量的投影之差的算子范数度量射线距离，令 $\delta$ 为源到该例外射线的距离。对固定的制备对，在每个充分靠近它的正规源上，右因子方向的最大局部误差放大率都是 $\Theta(1/\delta)$。沿刚才的两条路径分别径向移动，右因子方向保持不变；放大率取的是所有微扰方向中的最大值。

将源射线写成 $[x_1+s x_2+t x_3]$。对 $y_j=v^*Bx_j$，两条正交条件给出 $y_1+s y_2+t y_3=0$ 和 $\lambda_1 y_1+\lambda_2 s y_2+\lambda_3 t y_3=0$，其中 $\lambda_j$ 为相应的本征值。解得的三个坐标分别是 $st,t,s$ 乘以固定的非零本征值差。记 $r=(|s|^2+|t|^2)^{1/2}$。固定的可逆换基只改变距离估计的常数，故 $\delta$ 与 $r$ 同阶。向量 $(st,t,s)$ 的长度与 $r$ 同阶，导数有界，归一化后方向的变化率至多为 $O(1/r)$。反过来，沿单位方向 $(\dot s,\dot t)=(-\bar t,\bar s)/r$ 扰动，后两个坐标的速度为一，且与 $(t,s)$ 正交。归一化仍保留这个横向分量，给出同阶下界。因子 $xv^*$ 记录了左右两条射线，而 $W$ 的最小奇异值为正，因此七个系数按欧氏距离对整体相位取最小值时也有相同的放大阶。[投影距离推导与独立算例](https://github.com/the-omega-institute/trureturing-books/issues/2428#issuecomment-7243002896)

若约束只要求实线性，二阶振幅的统一保证是三个实约束。设 $S=TT^*\succeq0$。任意因子 $X$ 与 $T$ 有相同的行 Gram 矩阵，行张成空间之间的等距映射可扩张为整个空间上的酉变换，所以 $X=TU$，也涵盖奇异的 $S$。取 $\det U$ 的一个单位复数平方根，可写 $U=(c+is)Q(z,w)$，其中 $c^2+s^2=1$，$Q$ 的两行为 $(z,w)$ 和 $(-\bar w,\bar z)$，且 $|z|^2+|w|^2=1$。用 $q\in\mathbb R^4$ 表示 $z,w$ 的实坐标。若 $F$ 汇集实约束，记 $Aq=F(TQ)$、$Bq=F(iTQ)$。三个约束至多使 $A$ 有三行，取其任意非零核向量归一化，就得到一个因子。对任意指定的非零 $S$，取 $v^*Sv>0$。条件 $v^*X=0$ 给出四个独立的实约束，并将 $v^*XX^*v$ 强制为零，因此三个的保证是锐的。$S=0$ 总可取 $X=0$。

恰有四个实约束时，给定 $S$ 能否实现，等价于齐次式 $\det(cA+sB)$ 在实投影直线上是否有根。以 $s/c$ 为仿射坐标时还须检查 $[0:1]$。将根的代表 $(c,s)$ 和对应的非零核向量 $q$ 各自归一化，便可重构因子。若 $S=uu^*$ 且 $u\ne0$，所有因子可写成 $X=uv^*$，其中 $\|v\|=1$，此时只须判断实线性映射 $v\mapsto F(uv^*)$ 的秩是否小于四。此时行列式要么恒为零，要么对所有实投影点都非零。以 $S=I$ 为例，选取 $T=I$。规定第一行全为零给出行列式 $(c^2+s^2)^2$，没有实投影根。规定四个元素的虚部都为零则允许 $X=I$，对应 $[c:s]=[1:0]$。[实约束锐界与行列式判据](https://github.com/the-omega-institute/trureturing-books/issues/1630#issuecomment-7230975830)

在这两个零点的原制备区间内，要用多少个壳算子的谱来制备六个夸克质量？令 $R$ 表示壳的坐标三循环 $(x,y,z)\mapsto(y,z,x)$，将 $i(R-R^*)$ 和极点的坐标投影压缩到三源空间，分别记为 $H,P$。每个部门用三个正质量平方之和除以这三个平方的几何平均数，便可消去部门标尺。六个 $1\,\mathrm{TeV}$ 质量参考窗要求上型与下型两项之比超过 $75.43$。只用非零实线性组合 $aH+bP$ 选源时，即使将与不同组合对易的半正定源按正权混合，这个比值也小于 $34$。加入 $H^2$ 后，取 $L\in\operatorname{span}_{\mathbb R}\{P,H,H^2\}$。与单个非零 $L$ 对易的半正定源仍无法达到六个窗，即使允许重本征空间内有任意复相干。按质量校准两个方向、谱权与部门标尺，就能使六项同时入窗，所得 $S=f_1(L_1)+f_2(L_2)$ 的两项都是正定谱函数。在六质量入窗、CP 相位自由时，极点与壳三循环所定的实对称源能同时拟合的混合角对只有 $\{\theta_{12},\theta_{13}\}$，因此三个角无法全部入窗。在这对实际零点上，增添一个纯虚厄米方向 $i[H,P]$ 并取实系数即可达到含带号 CP 相位的十项全局最优，固定下型标尺为一时恰有四个这样的最优协方差。[两项壳算子的迹比界](https://github.com/the-omega-institute/trureturing-experiments/blob/2741b3dda6d6ebbf0398291aad3347dd77f52673/experiments/ch39-omega-research/replay/%E5%85%AD%E4%B8%AA%E5%A4%B8%E5%85%8B%E8%B4%A8%E9%87%8F%E6%8E%92%E9%99%A4%E5%85%A8%E9%83%A8%E5%A3%B3%E4%B8%89%E5%BE%AA%E7%8E%AF%E4%B8%8E%E6%9E%81%E7%82%B9%E7%9A%84%E5%AE%9E%E5%8E%84%E7%B1%B3%E9%93%85%E7%AC%94%E8%B0%B1%E6%BA%90.md) · [两个谱方向的必要性与构造](https://github.com/the-omega-institute/trureturing-experiments/blob/14bde35861a49cf9db6cdb15c2e47b8ef7d49ff8/experiments/ch39-omega-research/replay/%E4%B8%89%E9%A1%B9%E5%AE%9E%E5%A3%B3%E9%93%85%E7%AC%94%E6%BB%A1%E8%B6%B3%E5%85%AD%E8%B4%A8%E9%87%8F%E7%AA%97%E6%81%B0%E9%9C%80%E4%B8%A4%E4%B8%AA%E8%B0%B1%E6%96%B9%E5%90%91.md) · [实源可同时拟合的两个混合角](https://github.com/the-omega-institute/trureturing-experiments/blob/526fd479e652ec84adcf31c8a21e6ad770266f13/experiments/ch39-omega-research/replay/%E5%85%AD%E8%B4%A8%E9%87%8F%E6%9D%A1%E4%BB%B6%E4%B8%8B%E5%A3%B3%E5%AE%9E%E6%BA%90%E7%9A%84%E7%AC%AC%E4%BA%8C%E6%B7%B7%E5%90%88%E8%A7%92%E4%B8%8D%E8%83%BD%E4%B8%8E%E5%8F%A6%E4%B8%80%E4%B8%AA%E8%A7%92%E5%90%8C%E7%AA%97.md) · [四个十项最优源](https://github.com/the-omega-institute/trureturing-experiments/blob/2846e3d51e4c026377bd34278e3948559173509f/experiments/ch39-omega-research/replay/%E5%9B%BA%E5%AE%9A%E4%B8%A4%E9%9B%B6%E7%82%B9%E7%9A%84%E5%8D%95%E4%BA%A4%E6%8D%A2%E5%AD%90%E5%A3%B3%E6%BA%90%E8%BE%BE%E5%88%B0%E5%8D%81%E9%A1%B9%E5%85%A8%E5%B1%80%E6%9C%80%E4%BC%98.md)

不同荷的三维轻空间彼此之间又错开多少？旗舰零点上的读数见[第十三章](ch13-winding-ladder-and-joint-vacuum.md)的压力测试，它并不是那一个钟相位的偶然。按 $h$ 升序取前三个模作轻空间（在旗舰零点上与以 $h < 9$ 取轻模的读法一致；在环面上五种荷都不是处处恰有三个 $h < 9$ 的模），在整张双钟环面与全部辐边亏额上，每个荷的三个轻模恰在轮换特征标 $1, \omega, \omega^2$ 中各占一维：奇荷三条轻线的扇区标签处处固定，偶荷只有特征标 $1$ 的那条线在两个候选之间换手。两种荷之间按固定站点对应计的泄漏 $\Lambda(q, r) = 1 - \tfrac13 \operatorname{tr}(P_q P_r)$ 因此等于 $1$ 减去三个扇区夹角余弦平方的平均：奇荷与偶荷之间处处大于 $0.4$、小于 $0.65$；任意两荷之间处处至少 $0.001$，没有一个钟相位能让两种荷的轻空间重合。允许逐站调相与站点重排时，旗舰零点上给出 $31\%$ 的那个下界泛函在环面上别处可以低于 $0.3015$，不是一致下界；调相与重排后的泄漏在整张环面上的下确界尚未判定（[全环面上的跨荷轻空间泄漏](https://github.com/the-omega-institute/trureturing-experiments/blob/9c43576f64e505d1aacf5a19e3c21831d842fff3/experiments/ch39-omega-research/replay/%E4%BA%94%E8%8D%B7%E4%B8%A4%E6%AD%A5%E4%B8%89%E7%BB%B4%E8%BD%BB%E7%A9%BA%E9%97%B4%E5%9C%A8%E5%85%A8%E9%92%9F%E7%9B%B8%E4%BD%8D%E7%8E%AF%E9%9D%A2%E4%B8%8A%E6%AF%8F%E4%B8%AA%E8%BD%AE%E6%8D%A2%E7%89%B9%E5%BE%81%E6%A0%87%E5%90%84%E5%8D%A0%E4%B8%80%E7%BB%B4%E5%A5%87%E5%81%B6%E8%8D%B7%E9%97%B4%E6%B3%84%E6%BC%8F%E5%A4%84%E5%A4%84%E5%A4%A7%E4%BA%8E%E9%9B%B6%E7%82%B9%E5%9B%9B%E8%80%8C%E4%BB%BB%E6%84%8F%E4%B8%A4%E8%8D%B7%E9%83%BD%E4%B8%8D%E9%87%8D%E5%90%88.md) · [区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/9c43576f64e505d1aacf5a19e3c21831d842fff3/experiments/ch39-omega-research/replay/ch39-torus-cross-charge-light-leakage.py)）。

把固定分界 $9$ 与内禀站点方差最小割 $T = 9 + (1 - \delta)^2$ 放到真实黎曼零点序列的**两步质量读数** $h_{q,j} = |\lambda_j(L_q)(\lambda_j(L_q) - c)|$ 上正面交锋，二者的物理差异马上水落石出。在十九点图中，按“(顶点度数, 软辐边数)”统计，顶点分布依次为 $(10, 0):3$、$(10, 1):3$、$(14, 0):3$、$(16, 0):6$、$(18, 0):3$ 与 $(18, 3):1$；度为 $d$ 且带 $k$ 条软边的顶点给出跨界平方权和 $d - k + k(1 - \delta)^2$，故三个受软化的十度外点同时取到最小割 $T = 9 + (1 - \delta)^2$。对全体实际正零点有 $0 < \delta < (23/25)2^{-20}/14^2$，于是 $9.99999999 < T < 10$。

::: {.example #ex-ou-ch07-cutoff-comparison title="零点 #8236、#8359 与 #148341 在两步质量读数下的固定分界 9、最小割 T 与双态投影逐项对账"}
在两步无量纲质量读数 $h_{q,j} = |\lambda_j(L_q)(\lambda_j(L_q) - c)|$（$c = 15 - \delta/3$）与原十六重标量两圈强耦合窗 $[0.117, 0.119]$、四层曲率窗 $[0.998, 1.002]$ 下，三枚关键实际正黎曼零点清晰暴露了三套分界口径的边界差异（[`ch39-first-native-cut.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-first-native-cut.py)、[`ch39-neutral-site-variance-gap.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-neutral-site-variance-gap.py)、[`ch39-conjugate-site-projection-gap.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-conjugate-site-projection-gap.py)）：

| 零点编号 | 两步谱在固定分界 $9$ 下表现 | 两步谱在内禀最小割 $T = 9 + (1-\delta)^2$ 下表现 | 物理窗读数与结构注记 |
| :---: | :--- | :--- | :--- |
| **#8236** | 荷六第三两步质量落在 $(9, T)$，未通过分界 $9$ | **最小割首枚三窗命中**（$\gamma \approx 8354.9185$） | $\max_q h_{q,3} \approx 9.2061 < T < 10.5855 \approx \min_q h_{q,4}$；$\alpha_s \in (0.118306, 0.118312)$；曲率比 $\approx 1.000938$ |
| **#8359** | **分界 $9$ 首枚三窗命中**（前 $8192$ 枚中 $67$ 枚三模但 $0$ 枚三窗） | 通过（居中方盒与原三窗零点的共同两步间隙皆含 $[9, 10.19]$） | 扩充至正负荷双态共轭实投影时，**荷二仅余两模** |
| **#148341** | 荷六两步谱仅剩两模低于 $9$，被分界 $9$ 淘汰 | **被最小割挽救**：五荷各三模且过另两窗 | $\max_q h_{q,3} \approx 9.4749 < T < 10.5917 \approx \min_q h_{q,4}$；两钟角距 $\approx 0.2315\,\mathrm{rad}$，六面味坐标 $\approx 0.9722$ |

这两个零点把谱投影与另两窗的作用分开。令 $P_q(a)$ 投影到两步质量严格小于 $a$ 的模。因为 $T>9$，从 $P_q(9)$ 换到 $P_q(T)$ 恰好纳入质量落在 $[9,T)$ 的模。在第 $8359$ 枚零点，五种荷的共同谱隙覆盖这段区间，两个分界给出完全相同的五个投影。在第 $8236$ 枚零点，荷六的第三个模落在 $(9,T)$，因而两个分界给出的轻谱不同。两种比较均沿用同一十六重标量表与四层曲率处方，所以在各自零点上强耦合和曲率的读数与分界选择无关。要检验手征分界会怎样反过来影响另两窗，需要按该分界选出的重场谱重新计算它们。

尤为警醒的是正负荷双态站点投影反例：在每个站点放入一对电荷 $(+q, -q)$ 并以 $U_{ij} = \operatorname{diag}(u_{ij}^q, \bar{u}_{ij}^q)$ 沿边输运，允许每站独立取非平凡复正交投影 $P_i \in M_2(\mathbb{C})$，其平方对易子能量 $E_q(P) = \frac{1}{2}\|[L_q \oplus L_{-q}, P]\|_{\mathrm{HS}}^2$ 在五种荷与全部双钟相位上的**极小值全部归零**！原因在于无钟三角形 $14 \to 0 \to 16 \to 14$ 的闭路相位 $u$ 对五个荷皆满足 $u^q \neq \bar{u}^q$，迫使与和乐对易的秩一投影精确锁在两根恒定电荷轴上。即使强加电荷共轭实结构 $J P_i J^{-1} = P_i$ 使极小值重返正数（荷六恰等于 $T$），把这条实投影规则用到 #8359 时仍会把荷二轻模从三减为二。
:::

这组对账说明，站点方差分界 $T$ 是一枚仅读原壳边权的简洁内禀量，它确实严格扩宽了三窗零点集合、把首枚见证前移到 #8236 并挽救了 #148341，但它本身仍是模型假设，而非在任意站点代数扩充下都纹丝不动的普适不变量。在下面的交互实验卡中，读者可以沿高度轴 $\gamma$ 连续扫描单步磁拉普拉斯 $L_q$（无软化 $\delta = 0$）的五荷谱，拖动谱分界 $\Lambda$ 并与站点方差线 $T = 10$ 正面比对。

::: {.viz src="behrend-unification-lab" preset="three-gen-gap" height="500"}
**十九点球壳五荷谱隙与站点方差分界实验卡（`three-gen-gap`）。** 沿高度时间轴 $\gamma$ 连续扫描五种超荷 $q \in \{1, 2, -3, -4, 6\}$ 的单步磁拉普拉斯 $L_q$ 全谱（纵轴在 $7 \le \lambda \le 11.5$ 区间放大；青色三轻模恒低于 $8.685$ 且按 $(1, \omega, \omega^2)$ 循环特征标各占一模，紫色重模恒高于 $9.6$），自由拖动谱分界 $\Lambda$ 并对照未软化站点方差线 $T = 10$（例如在 $\gamma_3 \approx 25.01$ 处，$q = -4$ 扇区的第四模已落入 $T = 10$ 之下——对照模式下以品红色高亮——但仍稳居共同谱隙 $(8.685, 9.6)$ 与 $\Lambda = 9$ 之上）。
:::

## 7.2 四维格点手征外尔构造、边界伙伴与味色散匹配 {#sec-ch07-4d-lattice-weyl}

内部球壳上的三个正本征值绝不自动等同于四维手征外尔费米子。首先横着一条硬限制：如果正权磁拉普拉斯自身提供荷一零模，那么所有整数荷的平行输运都可以同时规范化为平坦，彻底丧失非平凡磁通。因此，必须区分**内部边界手征零模**与**四维格点重叠手征算子**两条显式升维路径。

### 7.2.1 三射线单侧边界伙伴、钟边覆盖与零陈数

在内部球壳侧，几何拓扑给出了清晰的低模读取结构：

- **三射线单侧边界伙伴**：十九点壳上存在三条最小分母射线；对每类标准模型表示，在三条射线的首站缺去一侧手征伙伴后，精确留下**三个同手征内部零模**。
- **唯一三站点覆盖与零陈数**：三条射线首站恰是球壳全部钟边的**唯一最小三站点顶点覆盖**；随着两只钟绕遍整个相位环面 $\mathbb{T}^2$，三条低模循环特征标线丛的第一陈数严格为 **$(0, 0, 0)$**，意味着低模纤维丛在钟环面上整体平凡、无拓扑缠绕障碍。
- **外端三点轨道读出与内站盲相位**：每组三条时钟边的外端轨道均能在全相位域稳定独立地读出全部三个轻态，重构矩阵的逆放大因子严格小于 $4$；相反，三条内射线首站上存在使某一轻模完全不可见的“盲相位”。

原壳上有四个站各与其余十八站相连。沿极小圆弧联络绕这四点组成的四个无钟三角面各走一圈，取荷一输运的实部。唯一读数最大的面恰以三条射线的首站为顶点，与其余三面的读数相差 $g=\sqrt{3267/3268}/817$。在这三个边界站取动能权为零，在极点取 $g$，其余站取 18 减去该站的邻站数。指定这些权的正支撑为右手空间，用权的平方根乘磁拉普拉斯的对应行，得到的内部质量块恰有三个左手零模。对所有高度和物质荷，第一个正平方质量至少为 $9g>0.01101422$。若也把这个质量块用于 Grassmann 色制备，给前十四枚正黎曼零点等权并固定平均裸平方迹 30，则对每个共同裸平方质量 $M>0$，按 $1:12$ 混合 $(-1,-1,2)$ 和 $(-4,0,4)$ 的平均对数行列式都严格高于第十一章边点模型的 $46:3$ 制备。在 $M=1$ 且各高度共用同一色型分布时，全整数色格上存在最优制备。任取一个最优制备，在两个钟的净绕数都为零的 433 个原壳三角面中，恰有 70 个面的色基本表示归一化 Wilson 迹实部的均值为负，而 $46:3$ 制备在这些面上均为正。上述选边界的四个面全在其中，符号对所有零点读出高度相同。 [三角面选择与质量隙](https://github.com/the-omega-institute/trureturing-experiments/blob/d8f67671e8a888a41463082cc4ad23f7809b122b/experiments/ch39-omega-research/replay/ch39-three-step-boundary-chirality.py) · [同一手征块的行列式比较](https://github.com/the-omega-institute/trureturing-experiments/blob/1c53807259c96a58443775c448511a5f3116b582/experiments/ch39-omega-research/replay/ch39-chiral-bare-mass-witness.py) · [第十一章的边点制备](ch11-induced-gravity-and-dark-energy.md#sec-ch11-visible-spectrum-gap) · [最优制备的存在性](https://github.com/the-omega-institute/trureturing-experiments/blob/085799ff95c07e64cc71c97e46c2640ef43d0866/experiments/ch39-omega-research/replay/ch39-chiral-color-attainment.py) · [三角面符号检验](https://github.com/the-omega-institute/trureturing-experiments/blob/58b0f0eafb84c67376492ecfcc59c89b9b73686a/experiments/ch39-omega-research/replay/ch39-chiral-color-triangle-signs.py)

若允许色型随高度而变，仍取前十四枚零点等权、$M=1$，只要求十四枚合在一起的平均裸平方迹为 30，则联合制备在全整数色格上也达到最优值。对每个联合最优制备，第一枚零点的主导色型都是 $(0,0,0)$。同一组 70 个三角面上的归一化色 Wilson 迹实部的条件均值在第一枚为正，在第 2 至 14 枚均为负。其余 363 个面在十四枚上均为正。每个面的输运相位固定，符号变化来自给定高度下的色型概率。若先用零色背景下一整代费米子的行列式给前 36 枚零点赋权，再用同一手征块以裸平方质量 1 联合选色并保持全体平均裸平方迹 30，则对任意正的赋权裸平方质量，这 70 个面的读数恰在第 1、26、27、33 枚为正，其余 32 枚均为负。 [联合最优制备的存在性](https://github.com/the-omega-institute/trureturing-experiments/blob/d618e1565cc0c17682bc67c34b1c333d34d26aa9/experiments/ch39-omega-research/replay/ch39-joint-color-attainment.py) · [逐高度的三角面符号](https://github.com/the-omega-institute/trureturing-experiments/blob/d618e1565cc0c17682bc67c34b1c333d34d26aa9/experiments/ch39-omega-research/replay/ch39-chiral-color-triangle-signs.py) · [三十六枚零点的物质赋权与读数](https://github.com/the-omega-institute/trureturing-experiments/blob/ac3d4247a5f9eb810fba5adde7d45c39a80f58be/experiments/ch39-omega-research/replay/%E5%8D%81%E4%B8%89%E4%B8%8E%E5%8D%81%E5%9B%9B%E4%B8%AA%E7%AD%89%E6%9D%83%E9%9B%B6%E7%82%B9%E7%9A%84%E5%8E%9F%E7%89%A9%E8%B4%A8%E8%A1%8C%E5%88%97%E5%BC%8F%E9%80%89%E6%8B%A9.md#%E7%94%A8%E5%89%8D%E4%B8%89%E5%8D%81%E5%85%AD%E6%9E%9A%E7%9A%84%E7%89%A9%E8%B4%A8%E9%AB%98%E5%BA%A6%E6%9D%83%E6%A3%80%E9%AA%8C%E5%90%8C%E4%B8%80%E6%89%B9%E4%B8%89%E8%A7%92%E9%9D%A2)

### 7.2.2 五步单纯形重叠核、十九点壳升维与有限程味匹配

进入真正的四维欧氏格点时，常数通量共用的有理度量是 $g = I - J/5$（该度量将在[第十章](ch10-regge-gravity-and-spin2.md)同样充当四维单纯形雷吉引力的平直底座）。在这一度量上构造**五步单纯形威尔逊—重叠核**（[`ch39-simplex-overlap.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-simplex-overlap.py)）：

1. **三物种自由质量窗**：当威尔逊调节器质量 $m$ 落在区间

   $$
   \frac{25 - 5\sqrt{5}}{4} \;<\; m \;<\; \frac{7}{2}
   $$

   之内时，自由核恰好给出**三个同手征定向的外尔物种**，其重叠核的统一谱隙精确等于 $m$ 到最近窗口端点的距离（在格盒边长为 $30$ 的倍数时取到）。
2. **光滑磁通的普法夫指数律**：对严格闭合的五步核（负对角步取四条坐标链的逆积），取 $m = 139/40$，只要有限周期盒上单位荷方格的主转数全都至多为 $2^{-29}$，手征指数便严格等于

   $$
   I = -3\operatorname{Pf}(C),
   $$

   其中 $C$ 为六个整数磁通组成的 $4 \times 4$ 反对称矩阵（[`ch39-smooth-flux-index.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-smooth-flux-index.py)）。例如两面单位磁通精确给出 $I_{\bar{\mathbf{5}}} = -6$、$I_{\mathbf{10}} = -18$，且所有满足同一光滑界的对角规范场中，各 Cartan 行列式荷统统精确抵消。

3. **十九点壳升维为四维重叠核**：将十九点壳质量矩阵本身作为四维威尔逊质量项、令外部规范输运在十九分量间共用，小曲率规范场下**十九点壳的完整重叠指数恰为单份指数的三倍**，而其余十六个重层的手征指数全部为零。更进一步，零超荷磁通的小曲率弱扇区以及纯超荷的全部容许磁通扇区都拥有规范不变的三代外尔测度——甚至允许四维每个格点在零点 #11431 与 #133931 之间独立切换，仍保有同一测度与三倍指数！让两只钟分别沿不同空间轴各绕相位环面一周时，只要控制相邻格点的质量变化界，四维核在整个构型空间仍维持严格谱隙 **$> 0.008$**。这一升维核的局域性有显式常数：凡方格误差不超过 $1/200$，任一正零点常数壳的重叠核满足 $\|D(x, y)\| \le 1155\,e^{-0.001523793\,d(x, y)}$，测度构造中的加藤（Kato）输运项对两条相距 $d$ 的链的二阶变分，在一代十五个分量上合计不超过 $1.002 \times 10^{20}\,e^{-0.003047586\,d}$（变分范数取各表示中的最大值），常数与体积无关；四维各格在 #11431 与 #133931 之间任意切换时，率降到 $0.000850412$，前因子仍有限。这些界要到约 $2900$ 至 $25000$ 个格距之外才小于一，衡量的是谱隙仅约 $10^{-2}$ 时该估计方法的上界尺度，不是物理关联长度（[符号核与输运项的显式界](https://github.com/the-omega-institute/trureturing-experiments/blob/d2ca3fd9b24cc2591e2d49a308c04407fce60ee0/experiments/ch39-omega-research/replay/%E5%8D%81%E4%B9%9D%E7%82%B9%E5%A3%B3%E9%87%8D%E5%8F%A0%E6%A0%B8%E4%B8%8E%E6%B5%8B%E5%BA%A6%E8%BE%93%E8%BF%90%E9%A1%B9%E7%9A%84%E6%98%BE%E5%BC%8F%E6%8C%87%E6%95%B0%E5%B1%80%E5%9F%9F%E6%80%A7.md) · [常数证书](https://github.com/the-omega-institute/trureturing-experiments/blob/d2ca3fd9b24cc2591e2d49a308c04407fce60ee0/experiments/ch39-omega-research/replay/ch39-shell-overlap-kato-locality.py)）。

   完整测度流还包含参考测度的连接。它对两条不同链的二阶变分可分为反对称的曲率部分与对称部分，两者的身份不同。曲率部分只由手征投影决定，与参考测度的具体构造无关；这是测度项的可积性条件（文献结果，未在本书形式化：M. Lüscher，*Abelian chiral gauge theories on the lattice with exact gauge invariance*（1999），第 3.4 节，[10.1016/S0550-3213(99)00115-7](https://doi.org/10.1016/S0550-3213%2899%2900115-7)）。由此，参考连接的曲率等于终点三个标准重叠块的贝里（Berry）曲率，完整测度的曲率等于十九点壳投影的贝里曲率，加藤输运项的曲率恰为两者之差。曲率部分也有与体积无关的显式常数：凡方格误差不超过 $1/200$，参考连接的曲率在一代十五个分量上合计不超过 $2.606 \times 10^6\,e^{-0.15069244\,d}$，任一正零点常数壳的完整测度曲率不超过 $1.184 \times 10^{16}\,e^{-0.003047586\,d}$。对称部分则不由手征投影与容许性条件决定：在不限定局域范围的容许参考测度类中，给参考测度乘以一个局域的规范不变相位，就能把对称部分放大到任意倍，并使其衰减慢于任一给定的率。因此对称部分须对所选的参考测度构造另行估计（[曲率部分的显式界与对称部分的任意性](https://github.com/the-omega-institute/trureturing-experiments/blob/c9b3a7d9d302879ba9a8d632ed831bdb31cb1dc3/experiments/ch39-omega-research/replay/%E5%A4%96%E5%B0%94%E6%B5%8B%E5%BA%A6%E6%B5%81%E7%9A%84%E6%9B%B2%E7%8E%87%E9%83%A8%E5%88%86%E6%98%BE%E5%BC%8F%E6%8C%87%E6%95%B0%E5%B1%80%E5%9F%9F%E8%80%8C%E5%AF%B9%E7%A7%B0%E9%83%A8%E5%88%86%E5%8F%AF%E9%9A%8F%E5%8F%82%E8%80%83%E9%80%89%E6%8B%A9%E4%BB%BB%E6%84%8F%E6%94%BE%E5%A4%A7%E4%B8%94%E8%A1%B0%E5%87%8F%E4%BB%BB%E6%84%8F%E5%8F%98%E6%85%A2.md) · [常数证书](https://github.com/the-omega-institute/trureturing-experiments/blob/c9b3a7d9d302879ba9a8d632ed831bdb31cb1dc3/experiments/ch39-omega-research/replay/ch39-shell-measure-curvature-locality.py)）。对称部分里与相位选取无关的那一部分可以单独定出：它随相位的变动是相位泛函的海森矩阵，不随相位改变的是它的旋度，而旋度恒等于曲率的一阶导数；在凸的或单连通的场区域上，对称部分模去相位海森矩阵后的等价类由旋度完全决定，全局情形未判定。曲率导数同样有与体积无关的显式界：参考端点上，三条链的十五个分量合计不超过 $7.929 \times 10^7\,e^{-0.07534622\,P}$，$P$ 为三个基点的周长，对一切相位选取成立；若直接计算指数而不采用粗放界 $e^{6b} \le 1/(1-6b)$，并完整计入多维链图卡上的全部同链碰撞情形（$10$ 个六预解项加上三方向同落一链时至多 $4$ 个五预解混合导数项，给出 $80\rho^6 e^{6b} + 16\rho^5 e^{4b} < 88\rho^6 e^{6b}$，因参考端点与常数壳上 $80 + 16/(\rho e^{2b})$ 分别小于 $86.344$ 与 $80.138$，均严格小于 $88$），则可将相位无关旋度前因子在全图卡范围内收紧为参考端点 **$6.84 \times 10^7\,e^{-0.075346220\,P}$** 与常数壳 **$1.514 \times 10^{19}\,e^{-0.001523793\,P}$**（追踪议题 `#2840`）。在纯超荷切片上平凡场的一个凸邻域内，若取沿每条射线平行输运的定相，超荷方向的参考对称部分不超过 $2.434 \times 10^{12}\,e^{-0.11301933\,d}$；但这条定相规则规范不变当且仅当十五分量加权的手征密度在该邻域上恒为零，小格点上的数值迹象指向它不为零，尚未证明。所以这些界还不是任何容许参考测度的对称部分常数，对所选构造的显式常数仍待给出（[对称部分的相位无关部分与射线定相](https://github.com/the-omega-institute/trureturing-experiments/blob/69984f1cb28f4d691551bc34867ee203e243fd2e/experiments/ch39-omega-research/replay/%E5%87%B8%E7%89%87%E4%B8%8A%E5%A4%96%E5%B0%94%E6%B5%8B%E5%BA%A6%E6%B5%81%E5%AF%B9%E7%A7%B0%E9%83%A8%E5%88%86%E6%A8%A1%E7%9B%B8%E4%BD%8DHessian%E7%94%B1%E6%9B%B2%E7%8E%87%E5%AF%BC%E6%95%B0%E5%86%B3%E5%AE%9A%E4%B8%94%E7%BA%AF%E8%B6%85%E8%8D%B7%E5%87%B8%E7%89%87%E4%B8%8A%E7%9A%84%E5%B0%84%E7%BA%BF%E5%AE%9A%E7%9B%B8%E5%8F%82%E8%80%83%E9%83%A8%E5%88%86%E4%BB%A5%E7%8E%87%E9%9B%B6%E7%82%B9%E4%B8%80%E4%B8%80%E4%B8%89%E6%8C%87%E6%95%B0%E5%B1%80%E5%9F%9F.md) · [常数证书](https://github.com/the-omega-institute/trureturing-experiments/blob/69984f1cb28f4d691551bc34867ee203e243fd2e/experiments/ch39-omega-research/replay/ch39-measure-symmetric-part-ray-gauge.py)）。

**固定扇区计数下的指数。** 取一个对称排序的两步比较核，固定 $m=139/40$ 与 $1\le\lambda\le100$。取正整数 $B,M$，其中 $5$ 与 $M$ 互素。在四边长均为 $5M$ 的周期盒上，按 $12,13,14,23,24,34$ 的顺序取常曲率方格转数
$$
\frac{(1,Mx,My,Mz,Mw,0)}{M^2},
\qquad x,y,z,w\in\mathbb Z,\quad \lvert x\rvert,\lvert y\rvert,\lvert z\rvert,\lvert w\rvert\le B.
$$
各平面总磁通均为整数。若 $44B/(7M)<10^{-12}$，整族共享一个正谱隙下界，且对应同一个有三个轻动量的自由核。模 $M^2$ 的交换签名由前两列生成，周期签名则由 $5M e_1,5M e_2$ 生成。因此每个背景都有 $625M^2$ 个磁平移中心扇区，每个扇区恰含一份不可约表示。比较核的普法夫指数律给出单扇区指数 $c(yz-xw)$，其中 $c$ 是该核的非零系数。 [扇区计数](https://github.com/the-omega-institute/trureturing-books/issues/950#issuecomment-7243864719) · [比较核的谱隙与指数律](https://github.com/the-omega-institute/trureturing-books/issues/950#issuecomment-7242660081)

归一化指数的取值恰是两个有界整数积之差。最大的绝对值为 $2B^2$，次大值为 $2B^2-B$，因为最大的两个乘积为 $B^2$ 和 $B(B-1)$。例如，取 $M=2^{44}$、$B=2$，归一化指数遍历 $-6$ 到 $6$ 的每个整数，另有 $\pm8$。这族背景给出了绝对值 $6\lvert c\rvert$ 和 $8\lvert c\rvert$ 之间的缺口。总指数等于单扇区指数乘以扇区数。连续护隙路径保持负谱投影的秩，因此总指数不同的核位于不同的护隙连通分支。

当 $B\ge2$ 时，每个绝对值至多为 $B^2+2B-2$ 的整数都能由两个有界整数积之差实现。除法带余数先覆盖 $0$ 至 $B^2+B$，随后用 $B^2+B+r=B(r+2)+(B-1)(B-r)$ 覆盖 $1\le r\le B-2$ 的余量。对奇数 $B\ge5$，连续覆盖延伸至绝对值 $B^2+3B-3$。例如，取 $M=2^{47}$、$B=16$，精确枚举得到全段 $[-394,394]$，而 $\pm395$ 缺席。总指数由单扇区指数乘扇区数，因此在同一有限盒上，这段指数区分出至少 $789$ 个保持谱隙的连通分支。 [推导及精确复算](https://github.com/the-omega-institute/trureturing-books/issues/950#issuecomment-7244634433)

在零磁通下，四维单纯形格上的三个轻锥并不天然享有三阶对称。在裸动能层面，三个物种的平移特征只允许交换共轭一对，而不支持十九点壳上的三阶坐标轮换，并且裸动能从二、三阶余动量展开起就区分三个中心。能否靠有限程改进把三锥色散拉平？答案是一套清晰的有限步分级结构（[`ch39-finite-taste-jets.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-finite-taste-jets.py)）：

- 仅用单步虚部的严格递增五次多项式，即可在整个三物种质量窗内配平三个轻锥的全部二、三阶色散并保留自由谱隙（五次最小；固定原威尔逊项时，四阶两个动量不变量留下不可消去的差）。
- 若要三个轻中心的**完整重叠算子**在相同余动量下匹配到 $K\ge1$ 阶，至多用 $2\lceil K/3\rceil$ 步。另一构造至多用 $\max(2,K-1)$ 步。对 $K=4,5$，三步均已足够。步数指极分解前核中五种基本平移及其逆的最长字长。$K=1,2,3$ 时最少恰需两步。单步核若配平三个非退化锥的线性项，必会产生额外的轻动量点。

记 $z_j=e^{i\theta_j}$、$u=\tfrac15\sum_j z_j$。两步动能向量 $Y_j=\operatorname{Im}(z_j\bar u)$ 在五个中心附近完全相同。可选择一个两步标量，使它在三个轻中心的展开到二阶均为零，在两个重中心取正值。取其 $n$ 次幂后，它在轻点附近只贡献 $O(|k|^{3n})$。记轻点处取负值的威尔逊标量为 $B$，归一化算子是 $Y/(-B)$ 的解析函数。由于 $Y=O(|k|)$，三个中心的完整算子匹配到 $3n$ 阶。在 $B$ 中加入中心移位不变的 $1-|u|^2$ 的适当倍数，可使其在其他动能零点均取正值。由自由环面的紧性可得统一正隙，将整个核乘以正整数即可达到原谱隙下界，且极分解所得的归一化算子相同。另用逐分量 Hermite 插值，奇数 $K$ 至多用 $3K$ 步、偶数 $K$ 至多用 $3K+1$ 步，即可在每个动量逐点控制核范数不低于原值。

要配平到五阶，标量在轻中心可以有非零曲率，只需三个轻中心的曲率及其余四阶以内的展开系数相同。一个显式三步构造取 $N=\sum_j z_j^2/5$、$c=\cos(2\pi/5)$、$t=2(1+c)$ 和 $f=-(t+6c)/(6t+28c)$，令
$$
 F=t-1+\Re\!\left(2tfu-t(1+f)u|u|^2-tfN\bar u-5fu^2+fN+(1+4f)u^3\right).
$$
$F$ 在三个轻中心取零，在两个重中心均取 $5(1+\sqrt5)/4$。傅里叶矩的精确复算给出轻中心共同的四阶展开。令 $B=-1+F+32(1-|u|^2)$，在 $Y$ 的线性项为 $k$ 的单位下，自由谱隙至少为 $1/200$，三个同定向轻锥的完整矩阵匹配到五阶。若动能向量在中心移位下不变，四阶与五阶的最短作用程都是三步，六阶恰需四步。此时四阶匹配强制标量的三阶展开相同，而这对两步标量已强制五个中心同值。六阶匹配对三步标量施加的相应约束秩为七，已强制取平均后的轻重中心同值。即使允许任意动能向量，只要三个轻中心的威尔逊质量相等，四阶与五阶匹配仍恰需三步。对两步核，三次傅里叶矩恒等式迫使两个标量梯度差的正加权平方和正比于四维余动量的欧氏二次型。平方和的秩至多为二，故两个梯度差均须为零。此时四阶匹配又强制重中心与轻中心同号。因此一般两步解必须具有不全相等的轻中心质量，且零号中心的动能展开满足秩亏条件。固定五个中心质量后，这类标量落在一个余维至少为四的代数集合内。写 $b=-B$，给它加上 $t(\sin\theta_1+\cos\theta_1-\sin\theta_2-\cos\theta_2)$，五个中心的质量均固定。即使每个 $t$ 都另选动能向量，也至多有十二个实数 $t$ 能配平四阶。理由是一个四十八次行列式在每个可行点至少要有四重零点，才能容纳四个独立速度方向。更一般地，取 $\sum_j v_j=0$，给同一标量加上 $\sum_j v_j(\sin\theta_j+\cos\theta_j)$。即使同时改变四个独立权重，每个这样的四维族也只有有限多个候选。例外点上是否有解仍待确定。[构造、谱隙与精确秩检验](https://github.com/the-omega-institute/trureturing-experiments/blob/fe602dba36bfa75bd1e664c4e570947104ce8685/experiments/ch39-omega-research/replay/ch39-three-step-fifth-jet.md)

还可以单独检验一对轻中心。若威尔逊标量在这两点同值且梯度相同，动能三阶项之差就是二次型 $H$ 乘余动量 $x$。两步带电频率的三次幂张成十四维空间；四个分量同时满足这一限制，迫使 $H$ 正比于 $\sum_i x_i^2$。再比较置换平均后的四阶项，第三个轻中心也必须取相同质量，遂落入上述等质量障碍。因此，若恰有两个轻中心同质量，任何两步解都必须在这两点具有不同的标量梯度。[两中心的系数推导](https://github.com/the-omega-institute/trureturing-experiments/blob/6c8a495f532db3784728865920b7f1194566f057/experiments/ch39-omega-research/replay/ch39-three-step-fifth-jet.md#coinciding-scalar-first-jets-at-any-pair-of-light-centers)

质量不全相等时，三个轻中心的对数梯度 $d\log(-B)$ 也不能全相同。若它们相同，把每个中心的动能除以该点的正质量后，三阶差便是余动量乘一个二次型。分别对三坐标作交错和、对两对互不相交的坐标作交换投影，两组检验在十维二次型空间中均有秩九，迫使这个二次型正比于欧氏平方范数。此时可以对动能作置换平均；四阶系数对相位的要求与三个轻质量均为正相矛盾。这个限制也适用于三个中心共有同一个非零对数梯度的情形。[对数梯度与轻质量的相位条件](https://github.com/the-omega-institute/trureturing-experiments/blob/b4d8ad6e50863b86bc90688571f46b235f77ad84/experiments/ch39-omega-research/replay/ch39-three-step-fifth-jet.md#common-logarithmic-gradients-at-three-positive-light-masses)

还可以用两点的曲率检验质量。记 $m_s=-B_s(0)>0$，在各中心把标量除以自身的 $m_s$。若两个外侧中心的对数梯度相同，且归一化标量的二次项之差正比于 $\sum_i x_i^2$，则四阶配平要求 $m_0=(m_+^2+m_-^2)/(m_++m_-)$。例如两侧质量为 $1,2$ 时，中间质量必须为 $5/3$。对任意一对轻中心，若两点归一化标量的一阶、二阶项都相同，四阶配平会迫使三个质量全相等。[两点曲率的质量判据](https://github.com/the-omega-institute/trureturing-experiments/blob/51aa7b2469249f9640368fa776e45d9f771556bd/experiments/ch39-omega-research/replay/ch39-three-step-fifth-jet.md#a-mass-test-from-the-curvature-at-two-centers)

质量与梯度还有一个联合限制。令 $g_s=d(-B_s)(0)$。任何两步解都要求三个点 $(m_s,g_s)$ 仿射无关。若质量不全相等而 $g_s=g_*+m_s v$，取一个同时消去常数和质量的中心线性组合，它也消去梯度。三、四阶比较将质量差限制到一个例外比值；在该比值处，两个带电傅里叶矩阵的秩分别为 $20,99$，迫使带电动能系数具有置换对称性。取平均便得到梯度全为零、轻质量仍为正且不全相等的三个标量振幅，已被共同对数梯度的障碍排除。仿射无关时的完整四阶匹配仍然开放。[质量与梯度的联合限制](https://github.com/the-omega-institute/trureturing-experiments/blob/50902f50eecc74bcd202cb3e300afa8ac3cf7c7a/experiments/ch39-omega-research/replay/ch39-three-step-fifth-jet.md#the-wilson-gradient-contrasts-cannot-be-affine-in-the-mass-contrasts)

动量反演还给出一个锐的作用程界。若 $B(-\theta)=B(\theta)$，或动能向量满足 $Y(-\theta)=-Y(\theta)$，四阶配平的最短作用程都是三步。两种条件中的任意一个都会使外侧中心相对于中间中心的振幅比 $R_\pm(x)=B_\pm(x)/B_0(x)$ 满足 $R_+(x)$ 与 $R_-(-x)$ 的二阶展开相同，其中一阶项可以非零。取动能的反演奇部，二步频率在每个分量上只给出三十个正弦系数。三阶条件确定这些系数，剩下的两个四阶横向分量不能同时为零。上述三步构造同时具有两种反演性质。[反演条件与精确消元](https://github.com/the-omega-institute/trureturing-experiments/blob/7ec305604987e42d8047a24d57078f004be3da5d/experiments/ch39-omega-research/replay/ch39-three-step-fifth-jet.md#reflection-of-two-outer-amplitude-jets)

仿射无关的轻中心数据已可在有隙二步模型中实现。令 $\alpha=2\pi/5$、$\epsilon=\lambda=10^{-3}$，一个显式核给出 $m_s=1+\epsilon\sin(2s\alpha)$ 与 $g_s=-\lambda\epsilon\cos(2s\alpha)(x_1-x_2)$。两端质量不同，梯度相同且与中间梯度不同，故三组数据仿射无关。自由谱隙至少为 $1/300$，恰有三个正定向轻中心。三个完整矩阵匹配至三阶，因此标量色散匹配至四阶。固定此标量，仅比较中间与任一外侧轻中心的完整四阶展开，再加上五个中心的动能零值，便在全部 $61$ 个二步频率上给出满列秩：重选动能也无法使这一对达到完整四阶匹配。[显式二步核、全环面谱隙与两点秩检验](https://github.com/the-omega-institute/trureturing-experiments/blob/95d40941c33bb2a8a930d4b0fdba3ba2e372885c/experiments/ch39-omega-research/replay/ch39-three-step-fifth-jet.md#a-gapped-example-with-affinely-independent-light-data)

甚至在选取标量曲率之前，一般的一阶数据就已排除四阶配平。固定三个轻质量及两个相对振幅 $b_\pm/b_0$ 的梯度，把未知的二步动能系数、相对标量二次项和共同速度尺度代入三阶比较，得到 $300\times265$ 的矩阵。若其秩为 $263$，所有三阶解均由两个共轭复解生成。实动能必须同时使用二者，而四阶横向项的消去要求它们在两端的二次振幅均相等，这与三个正质量不全相等矛盾。故候选只可能出现在秩至多为 $262$ 处。在质量各异的情形，以及每一种恰有两质量相等的情形中，这都是一阶数据空间的真代数子集；其中是否有解仍开放。[三阶矩阵、四阶差项与精确子式](https://github.com/the-omega-institute/trureturing-experiments/blob/e6589f0e8cb29f58a4beb1fea1d439ad27e164be/experiments/ch39-omega-research/replay/ch39-three-step-fifth-jet.md#a-cubic-rank-test-using-only-light-masses-and-gradients)

在各类不等轻质量的一个开集内，只看中间轻锥的二阶弯曲就有一个必要判据。一个四阶配平的二步核，至少要在十条成对方向中的一条上，于二阶偏离自身的速度直线。设在速度坐标中，动能向量的二次项 $S$ 在十条方向上都满足 $S(w)$ 平行于 $w$。上述两个参考解也有这一性质，因为 $P(w_i^2)_i=-w$。减去它们的线性组合并消去径向二次项后，原来 $35$ 个二次振幅仅余五个。三阶匹配给这五个振幅和八个相对梯度分量施加 $75$ 条双线性条件。分别乘以每个振幅，系数矩阵的秩为 $120$，恰等于两个振幅与一个梯度分量相乘所得的单项式数。在质量对 $(2,3),(2,2),(1,2),(2,1)$ 处均可核验这一点，并可推广到各自质量层中的非空 Zariski 开集。只要相对梯度非零，余项就必须消失，剩下的参考解张成空间无法通过实四阶比较。[成对方向与精确秩计算](https://github.com/the-omega-institute/trureturing-experiments/blob/0a4a7b9f2d07c70f6a6818b183c245251bed348f/experiments/ch39-omega-research/replay/ch39-three-step-fifth-jet.md#a-candidate-must-bend-transversely-in-its-central-quadratic)

固定上述满秩区域内的轻质量，并指定两个相对梯度的共同方向。即使这个方向通过了射影检验，至多也只有 $35$ 个梯度大小可能给出参考解之外的三阶解。减去参考组合后，用 $q$ 表示中心动能二次项中 $35$ 个非径向系数。若梯度大小为 $t$，解一个可逆常系数子矩阵便将未知的动能和标量系数写成 $tAq$。从中读回二次项就得 $q=tKq$，其余方程再要求 $Pq=0$。因此 $t^{-1}$ 必须是 $K$ 的特征值，且有特征向量落在 $\ker P$ 中。多项式 $\det(I-tK)$ 的常数项为一，次数至多为 $35$。候选射影方向的维数至多为四，如今各方向只留下有限个大小，因此八维仿射梯度空间中剩下的候选集维数也至多为四。四阶比较与全环面条件仍待满足。[二次项回读与梯度大小的有限谱](https://github.com/the-omega-institute/trureturing-experiments/blob/7c4cd0833029ffa4090aa485de300ab17310b127/experiments/ch39-omega-research/replay/ch39-three-step-fifth-jet.md#finite-gradient-magnitudes-on-each-exceptional-direction)

再加入两个重中心的动能零值，还能限制梯度的方向。两个相对梯度共有八个分量，约去共同的非零倍数后，其方向属于七维射影空间。对质量各异及三种恰有两质量相同的情形，各有一个非空的质量开集，使其中每组质量允许的候选梯度方向都落在维数至多为四的代数集合内。证明给出一个完全避开候选方向的射影平面：在平面的三个参数上，七次系数矩阵秩为 $1260$，故平面上每个方向的任意非零幅度都被排除。四个开集分别包含归一化外侧质量 $(2,3),(2,2),(1,2),(2,1)$。[射影平面与七次系数矩阵](https://github.com/the-omega-institute/trureturing-experiments/blob/f01fc9fbc239c1170b53d068ed4e6739b7291497/experiments/ch39-omega-research/replay/ch39-three-step-fifth-jet.md#projective-directions-of-the-relative-wilson-gradients)

环面上有十条圆周经过全部五个中心，每条都给出只涉及标量核的检验。在 $(2,2,2,-3,-3)$ 的排列 $w$ 中选定两个 $-3$ 的位置，令 $k=tw$。二步动能分量在此圆周上的词频率从 $-6$ 到 $6$。取 $z=e^{it}$，五个中心零点给出分解 $z^{-6}(z^5-1)P(z)$，其中 $\deg P\le7$。中央速度可逆，故至少一个分量满足 $P(1)\ne0$。对 $s=\pm1$，记 $r_s(t)=b_s(tw)/b_0(tw)$、$\xi_s=\exp(6\pi i s/5)$。四阶匹配要求 $\xi_s^{-1}P(\xi_s e^{it})-r_s(t)P(e^{it})=O(t^4)$。所得八式作用于 $P$ 的八个系数，因此每条圆周上的行列式都须为零。

只要某一条圆周上的 $r_+$、$r_-$ 到三阶都为常数，对应矩阵的元素便化为 $j^d(\xi_s^{j-1}-r_s(0))$，其中 $0\le d\le3$、$0\le j\le7$。对不全相等的三个正轻质量，行列式严格为正。将其乘以 $b_0(0)^4/90000$，再把从小到大排列的质量写成 $a,a+b,a+b+c$。对每种质量次序，所得四次式的十二个非零系数均为正，其中包括 $a^2b^2$ 和 $a^2c^2$ 的系数。故轻质量不全相等时，每条圆周上都须至少有一个相对振幅的方向三阶喷射含非常数项。被排除的标量轮廓仍允许任意横向梯度。其余标量轮廓能否与某个二步动能场完成匹配，仍待解决。[方向行列式与精确质量不等式](https://github.com/the-omega-institute/trureturing-experiments/blob/4772204deec723877aafdf9bf951eba50ec30bcf/experiments/ch39-omega-research/replay/ch39-two-step-directional-curves.md)

各条圆周上的相对振幅离常数至少有多远？归一化 $b_0(0)=1$，记 $\delta=((m_+-1)^2+(m_--1)^2)^{1/2}$，令 $J$ 为 $r_+,r_-$ 在零处一至三阶导数绝对值的最大值。在任意紧致的正质量比范围内，存在常数 $c>0$，使十条圆周上逐条都有 $J\ge c\delta$。等质量时，$\sin(5t)$、$\cos(5t)-1$ 给出常数比矩阵 $M_0$ 的两个线性无关核向量，因此其伴随矩阵为 $O(\delta)$。行列式关于两个质量差的二次首项正定，在其余点严格为正。故在该紧集上，质量不全相等时有 $\|M_0^{-1}\|\le C/\delta$。完整矩阵与 $M_0$ 相差 $O(J)$ 且有非零核，由此即得下界。

在任一条圆周上，这个线性阶可以达到。对预先给定的任意一对充分小的质量差，取 $G(t)=1+p(\cos t-1)+q\sin t$，使 $G(\pm6\pi/5)=m_\pm$ 且 $p,q=O(\delta)$。令 $Y=\sin(5t)G$，从 $G$ 减去 $\prod_{s=0,\pm1}(1-\cos(t-6\pi s/5))^2$ 的充分大正倍数得到 $b$。两轮廓的频率均可由二步词实现。其余七个动能零点的 $b<0$，圆周核有隙。三个轻中心的 $Y_s/b_s$ 匹配至四阶，且 $J=O(\delta)$。同时满足全部横向匹配仍待解决。[线性下界与圆周构造](https://github.com/the-omega-institute/trureturing-experiments/blob/58b7a54d7cab9b71156149c3644e8bd6ba487d79/experiments/ch39-omega-research/replay/ch39-two-step-directional-curves.md)

十条圆周的读数能否决定横向项？设标量和四个动能分量都按同一标尺测量原始值。每条圆周上等距的十三次采样即可确定限制后的傅里叶多项式。将二步核的 $61$ 个频率 $f$ 按圆周上读到的 $f\cdot w$ 归类，所得线性限制的秩为 $55$。其六个不可见实模恰是沿三角形 $(1,i,j)$ 的有向正弦环流，其中 $2\le i<j\le5$。在只有两个坐标值的圆周上，三条边的非零差成反向对而相消。在四维中，这些环流从三阶开始，其三次项足以确定六个系数。各差多项式在沿 $\mathbf1$ 平移下不变，单项式 $k_i^2k_j$ 直接读出 $i,j\ne1$ 的边系数。

为原始读数任选一个延拓，记其匹配残差为 $R_s=b_0Y_s-b_sY_0$。低阶项已确定质量 $m_s$、全部梯度，以及共同的定向轻速度 $V$ 是否存在。到四阶为止，其他延拓在各中心加入同一个不可见标量三次项 $h$ 和动能三次向量 $T$。若 $m_s\ne m_0$，要求 $[R_s]_3+(m_0-m_s)T$ 为零便唯一确定 $T$。接着四阶方程要求
$$
 [R_s]_4+(db_0-db_s)T+(m_s-m_0)h\,Vk=0.
$$
在标量三次式上，乘以 $Vk$ 是单射。逐分量检查求得的 $T,h$ 是否属于六维环流空间，并检验两个外侧中心的方程。连同中心条件和至二阶的匹配，这就给出局部延拓的充要判据。质量不全相等时，给定的原始数据至多对应一个完成匹配的二步核，其全环面能隙及额外零点仍需核验。质量全相等时，轻中心方程对不可见标量环流的依赖消失，而重中心符号条件已排除二步匹配。[傅里叶限制及横向延拓](https://github.com/the-omega-institute/trureturing-experiments/blob/c395bcb72b60ded4d5037b8061271af98d199fb2/experiments/ch39-omega-research/replay/ch39-two-step-transverse-extension.md)

两个重中心的速度也限制轻中心的标量曲率。在共同轻速度 $V$ 的坐标中写 $A_\pm=V^{-1}dY_{\pm2}$。若某条圆周的八阶 Hermite 矩阵秩为七，四个动能分量只能共用核中的同一条函数。因此沿整条圆周，动能向量都落在轻中心切向 $Vw$ 所张的直线上。到重中心求导可知，$A_+$ 和 $A_-$ 都保持方向线 $\mathbb Rw$。在十个方向中任取六个，保持这六条线的四维线性变换都只能是标量。任取五条线，这种变换的空间至多二维。只要一个重速度在上述坐标中不是标量，至少五条圆周的矩阵就必须降到秩六或更低。若两个重速度模掉标量矩阵后线性无关，至少六条圆周必须降秩。

降秩还固定了哪些可测量量？取 $h=4\pi/5$，在一条圆上按位置 $sh$ 给两个外轻点编号，写 $R_s(t)=b((t+sh)w)/b(tw)$、$\lambda_s=R_s(0)$。从动能除去五个中心共用的因子 $\sin(5t/2)$，余下函数只有 $1/2,3/2,5/2,7/2$ 四个正频率及其负频率。秩至多六时，核中有一个函数 $q$ 在三个轻点都为零。若 $\lambda_++\lambda_-\ne\sqrt5-2$，可将它归一到 $q'(0)=1$。其余一阶、二阶匹配条件由质量和相对梯度唯一确定 $q$。三阶条件便给出两项曲率 $3R_s''(0)=q'''(sh)-\lambda_s q'''(0)-3R_s'(0)q''(0)$。十个方向的二次读数可以独立指定，二步实标量允许独立改变两个相对 Hessian。因此在上述质量平面以外固定质量与梯度后，两种重速度条件分别要求至少十个和十二个独立的曲率等式，具体方向可随解而变。一般二步核能否在全环面实现四阶匹配仍开放。 [方向线、质量例外与曲率约束的推导](https://github.com/the-omega-institute/trureturing-experiments/blob/a129d9b657111655f75daf90f2fb6a07e8375d75/experiments/ch39-omega-research/replay/ch39-two-step-heavy-velocities.md)

恰在例外平面 $\lambda_++\lambda_-=\sqrt5-2$ 上，一阶读数受到约束。记 $c=\cos(h/2)$、$s=\sin(h/2)$、$C=(\lambda_+-\lambda_-)(4c^2-1)/(4sc)$。设 $L$ 为两个相对标量梯度之和。对每条降至秩六或更低的圆周，零值核函数在中心可有简单零点或二重零点。简单零点时，在 $\pm h$ 对匹配方程求二阶导数再相加，得到 $L(w)=3C$。二重零点时，二阶条件把函数固定到一条直线，再求三阶导数给出 $L(w)=2C$。

只要一个重速度不是标量，至少五个方向须取这两个值。任意五个方向都张成四维空间。两外质量相等时，这迫使 $L=0$。两外质量不等时，选取四个独立方向，逐一指定 $L(w)/C$ 为 $2$ 或 $3$，再检验其余方向。合并重复项后，恰有 180 个协向量在五个方向命中，150 个在六个方向命中，没有能命中七个方向的协向量。若两个重速度模标量线性无关，便只剩后面 150 个一阶候选。逐项满足完整矩阵射流和全环面谱隙仍须另验。[两类零点推导与精确枚举](https://github.com/the-omega-institute/trureturing-experiments/blob/d89cfca2771f93edde994bc74069074ab3ed9c95/experiments/ch39-omega-research/replay/ch39-two-step-heavy-velocities.md)

若两个重速度在轻速度标架中都是标量，可直接看圆周动能偏离切线 $Vw$ 的部分。把动能投到模掉这条直线的商空间，投影在五个中心的值与导数都为零。二步的频率界为 $[-6,6]$，提取五个二重零点后只余一阶三角多项式。因此投影必为 $\sin^2(5t/2)G(t)u$，其中 $u$ 是常向量，$G(0)=1$、$G(\pm h)=\lambda_\pm$ 唯一确定 $G(t)=1+p(\cos t-1)+v\sin t$。只要 $u\ne0$，两项相对标量在这条圆周的二阶射流都必须等于 $G(t\pm h)/G(t)$ 的对应射流。

质量不全相等时，两个数 $d_\pm=G'(\pm h)-\lambda_\pm G'(0)$ 至少有一个非零。如果动能在某个方向偏离了切线，两项梯度在该方向的取值便分别固定为 $d_+$、$d_-$。十个方向中最多六个能出现偏离。若至少五个方向出现偏离，两个相对梯度必须分别等于 $d_+$、$d_-$ 乘同一个协向量。这个协向量只有十五种选择，分别由五种单坐标和十种成对坐标的中心化指标给出，比例由单位读数固定。这些限制同样适用于例外质量平面。[横向分量的完整圆周形状与十五种梯度](https://github.com/the-omega-institute/trureturing-experiments/blob/e5a1ffa496d69042c7137252534dd2f424892c40/experiments/ch39-omega-research/replay/ch39-two-step-heavy-velocities.md)

对给定的轻质量和相对梯度，还能直接缩小两个相对 Hessian 的候选范围。把 $m_0$ 归一到一。在双标量重速度情形，对每条圆周用一个在 $Vw$ 上取值为一的线性泛函读取动能，得到 $y_w(t)$。它在五个中心为零，一阶导数在三个轻中心分别为 $1,\lambda_+,\lambda_-$，在两个重中心则是十条圆周共用的两个数。设 $u_w=y_w''(0)$、$g_z=R_z'(0)$。匹配要求 $y_w''(zh)=\lambda_z u_w+2g_z$。五个值、五个一阶导数与三个二阶导数唯一确定六阶三角多项式，因为齐次方程按重数给出十三个零点，超过十二次多项式所能容纳的数目。

于是 $3R_z''(0)=y_w'''(zh)-\lambda_z y_w'''(0)-3g_z u_w$ 是两个共同重速度和十个 $u_w$ 的仿射函数。二十个相对曲率读数至多占十二维。在质量比 $(2,3)$ 的一个算例中，允许各圆周独立插值时达到十二维。若 $\lambda_++\lambda_-\ne\sqrt5-2$，此前非标量重速度的结果至多留下十维。因此无论重速度怎样，给定质量与梯度后，四阶解允许的两个相对 Hessian 都落在若干个至多十二维的仿射子空间内。二步标量本身能提供二十个独立曲率读数，所以这个限制也能用于通过三阶秩检验的梯度。[十三项插值、曲率空间与秩十二的算例](https://github.com/the-omega-institute/trureturing-experiments/blob/0aaaeb86da55a5ecb8f6a59c191ad4e1df35ba5d/experiments/ch39-omega-research/replay/ch39-two-step-heavy-velocities.md)

怎样判断十条圆周的原始读数能否来自同一个二步符号？每个中心的十个函数值须相同，十个切向导数须由一个线性映射给出。这两个条件也已足够。先按中心编号做五点 Fourier 插值，配出五个值与五个导数映射。每条圆周的余项都有五个二重零点，故为 $\sin^2(5t/2)(a_w+b_w\cos t+c_w\sin t)$。令 $Pz=z-\operatorname{mean}(z)\mathbf1$。在方向 $w$ 上，$Pz=-(e^{-3it}-e^{2it})w/5$。取 $Pz$ 的中性二次型与复二次型的实部、虚部，便得到上述三个谐波。二次型可在十个方向上独立取值，故三十个余项系数能够同时实现。每个实分量的五十五个可见参数就分成五个值、二十个导数分量与三十个余项系数。

这个圆周几何还给出全环面的符号要求。轻质量不全相等且两个重速度都是标量时，至少四条圆周上的动能始终沿 $Vw$。每条这样的圆周有三个导数为正的轻零点。若两个重导数中有 $p$ 个严格为正，圆周至少有 $3+p$ 次向上穿零，两次相邻的向上穿零之间必有一次向下穿零。至多 $2-p$ 个中心能承担向下穿零，因此每条这样的圆周至少还有 $1+2p$ 个中心以外的动能零点。不同圆周在中心以外互不相交，故总共至少有 $4(1+2p)$ 个。若相对梯度不属于上述十五种共同形状，下界增至 $6(1+2p)$。有隙而仅保留三种轻物种时，这些点都必须取重号 $b<0$。[共同延拓构造与额外零点的计数](https://github.com/the-omega-institute/trureturing-experiments/blob/0b0e583604124a47f64566b0fa4d5d5d0e7797bc/experiments/ch39-omega-research/replay/ch39-two-step-transverse-extension.md)

十条圆周即使各自有隙、四阶配平且共享同一个原始二步符号，横向四阶条件仍能检出反例。取 $a=\cos h$、$d=\cos(2h)$、$k=-(3+\sqrt5)/2$，令 $Q(x)=1+k(x-a)+10(x-a)^2$。在每条圆周使用同一动能形状 $Y(tw)=y(t)w$，其中 $y(t)=\sin t\,S(\cos t)$、$S(x)=(x-a)(x-d)Q(x)/[(1-a)(1-d)Q(1)]$。由于 $k^2<40$，$Q$ 恒正，五个中心之外只有 $t=\pi$ 一处动能零点。中间轻点的斜率为一，两外轻点均为 $m=(15\sqrt5-29)/426$。

取 $b(t)=P(\cos t)$，用六次多项式配出轻质量 $1,m,m$、两个重质量读数 $b(\pm2h)=-2$、五个中心处的零导数，以及外轻点处使 $y/b$ 匹配到四阶所需的二阶和三阶导数。七条独立方程给出 $b(\pi)=(510363\sqrt5-1159885)/2573750<0$。逐圆因而恰有三个轻零点并有正谱隙。这些圆周的中心值和导数相容，存在一个共同的四维原始符号。然而任一延拓在两个外轻点的标量梯度都为零，且两点的质量相同。配对一阶射流的必要条件要求中间质量也相同，与 $m<1$ 矛盾。因此没有任何延拓能通过完整四维四阶检验。[精确圆周反例与七条插值方程](https://github.com/the-omega-institute/trureturing-experiments/blob/01b0ba01b30b5a6b7ba2b2f0f0e23dd75b84a812/experiments/ch39-omega-research/replay/ch39-two-step-transverse-extension.md)

十条圆周的漏检还可经受独立扰动。中间质量保持为一，两外质量可在 $(m,m)$ 的邻域内任意选择，两个相对标量梯度也可在零附近的八维空间中任意选择。因此可取三个互异的轻质量与两个线性无关的梯度。每条圆周先规定 $y,b$ 的五个值和五个一阶导数。这给各函数留下三个系数，余项为 $1-\cos5t$ 乘 $1,\cos t,\sin t$ 的线性组合。两个外轻点的二、三、四阶匹配正给出六条方程。上述反例处的六阶 Jacobian 行列式模 $101$ 为 $42$、模 $181$ 为 $159$，故实隐函数定理给出附近的匹配圆周。六个动能根都是简单根，轻重符号和圆周谱隙随之保持。

每组圆周数据仍有共同的原始二步延拓。若任意接近原反例的这些数据都含有趋近原点的一列完整四阶解，三阶方程给出的隐形动能环流会随数据收敛，因为中间质量与外质量有正间隔。四阶方程中乘以 $Vk$ 的映射也是单射，隐形标量环流同样收敛。极限就会完成原反例的横向匹配，产生矛盾。因此在一个更小的开邻域内，逐圆有隙且配平，完整横向匹配却始终受阻。[独立扰动与横向完成条件的闭性](https://github.com/the-omega-institute/trureturing-experiments/blob/ec97d6c544b165243afd4fd3958afafb532b9872/experiments/ch39-omega-research/replay/ch39-two-step-transverse-extension.md)

对十条圆周的相容原始读数，还能判定是否存在全环面有隙的二步延拓。除十条成对方向外，再检验五条单坐标方向，其中一项以 $-4$ 转动，其余四项以 $1$ 转动。有隙延拓存在的充要条件是 $(b,Y)$ 在这十五条圆周上处处非零。原因是三角环流等于三个半角差正弦乘积的四倍，符号取决于定向。六个隐形环流共同为零，恰好意味着五个坐标至多取两个不同相位，也就是上述十五条圆周。所有原始延拓在那里完全一致。在其余点至少一个环流非零，可以独立调节五个分量。要产生一个零点，三十个环流系数中有五个必须由其余二十五个和四个环面坐标确定。所得二十九维光滑图投到三十维系数空间的测度为零；几乎所有选择都避开零点，再由紧致性获得正谱隙。

对上面的对称反例，五条单坐标圆周上的标量为 $B_1(\cos t)$，动能为 $w\sin t\,S_1(\cos t)$。八次的 $B_1$ 与 $(1-x^2)S_1$ 在 $\mathbb Q(\sqrt5)$ 上互素，故原始数据确有全环面有隙延拓。但在 $[0.259,0.261]$ 与 $[0.354,0.356]$ 两段，$S_1$ 在端点换号而 $B_1$ 始终为正。每段在每条单坐标圆周给出两个非中心角，合计至少二十个额外的重叠算子零点，且所有原始延拓都保留它们。[十五圆周判据、互素检验与符号证书](https://github.com/the-omega-institute/trureturing-experiments/blob/1a3cb91c13e98dba293c02c6bba413df5a0b197f/experiments/ch39-omega-research/replay/ch39-two-step-transverse-extension.md)

这二十个额外零点也给出了可检验的改进方向。把成对圆周动能中的乘子改为 $Q(x)=1+k(x-a)+3(x-a)^2-(x-a)^3$，七条标量插值方程中的重值取 $b(2h)=-3$。两外质量变为 $(14+10\sqrt5)/19$，十条成对圆周仍配平至四阶。对每一类圆周，从动能因子 $S(x)$ 除去已知的外轻根后，Sturm 检验分别给出一个与三个区间内部根。标量在这些根上的符号和分别为 $-1$ 与 $-3$，且 $b(\pi)<0$。因此十五条两值圆周都只含三个指定的轻零点，并存在全环面有隙的原始延拓。任何额外轻物种都只能位于这十五条圆周以外。两外一阶射流仍相同，中间质量不同，故完整横向四阶比较仍会失配。[新乘子、插值与逐根符号证书](https://github.com/the-omega-institute/trureturing-experiments/blob/3e95adaefe3d1219de951eb8d4f240908ca0f11b/experiments/ch39-omega-research/replay/ch39-two-step-transverse-extension.md)

对第二个例子的置换等变延拓，可以把剩余环面也检完。记 $p=\sum_jz_j$，动能为 $P\operatorname{Im}(Az+Dz^2)$，其中 $A=a_0+Ep+F\bar p$。在动能零点，五个虚部相同，记为 $k$。每个坐标相位都是 $Dz^4+Az^3-2ikz^2-\bar A z-D=0$ 的根。若有四个不同相位，根积为 $-1$、五个坐标之积为一，所以重复的相位只能是 $-1$。根和方程又迫使其余三相为 $1,e^{it},e^{-it}$，而这里的精确系数给出 $\cos t>1$。若有三个不同相位，重数只能是 $(3,1,1)$ 或 $(2,2,1)$。以三重相位或两个二重相位之积记为 $e^{it}$，根和与根积把两种情形分别化为关于 $\cos t$ 的三次和二次方程。每种在 $(-1,1)$ 仅有一个实根；符号检验表明对应的两个单位相位之和的模大于二。端点也与根积或模界矛盾。

因此全环面的动能零点全在已检的十五条圆周上。这个二步核全域有隙，恰有三个同定向非退化轻物种，十条成对圆周的矩阵射流均配平至四阶，完整四维射流却失配。对这个例子重做六变量插值，Jacobian 行列式模 $101,181$ 分别为 $77,136$。正谱隙与轻零点的非退化性在小扰动下保持，故上述结论也能同时容纳三个互异轻质量和两个线性无关的相对梯度。一般二步核能否配平完整四阶射流依然开放。[全环面相位分类、符号证书与稳定性](https://github.com/the-omega-institute/trureturing-experiments/blob/0cd4d9fbdd3dd638ac442d858b60fc9d5745deb1/experiments/ch39-omega-research/replay/ch39-two-step-transverse-extension.md)

相同的精度也约束最短作用程。在五个中心连续三轻、其余两个重中心的标量色散均为四时，任一有隙的平移不变实标量与克利福德向量核，若配平完整算子，必须有 $12r\ge 2K+7$；只配平标量色散也须有 $24r\ge 2K+10$。沿零和方向 $(2,2,2,-3,-3)$ 绕环面一周会经过所有五个中心。长度 $r$ 限制了沿此方向所见的傅里叶频率，而三轻中心的匹配要求相邻读数的差在两处出现高重数零点，两者给出上述必要界。一般阶数的最短作用程仍待确定。[插值构造、谱隙与五中心下界](https://github.com/the-omega-institute/trureturing-experiments/blob/021220d28b25ffdc2bcbe07f1ad59675b464edcb/experiments/ch39-omega-research/replay/%CE%A9%E5%A4%8D%E7%AE%97%E8%AF%B4%E6%98%8E.md#%E4%B8%89%E4%B8%AA%E8%BD%BB%E9%94%A5%E9%85%8D%E5%B9%B3%E5%88%B0%E4%BB%BB%E6%84%8F%E6%8C%87%E5%AE%9A%E6%9C%89%E9%99%90%E9%98%B6%E9%9C%80%E8%A6%81%E5%A4%9A%E8%BF%9C%E7%9A%84%E4%BD%9C%E7%94%A8)

轻锥数固定时，手征指数还能取多少个值？在对称排序的两链路重叠比较族中，取质量 $139/40$、固定动能尺度 $\lambda\in[1,100]$，以及边长 $5M$、$M=2^{47}$ 的周期格点。六个面的主转数依次为 $(1,Mx,My,Mz,Mw,0)/M^2$。四个整数系数的绝对值至多为 $B=13$ 时，自由核共有三个轻动量，磁平移共有 $625M^2$ 个扇区，每个扇区含一份不可约表示，谱隙有统一的正下界。扇区指数是 $n=yz-xw$ 的固定非零倍数。

靠近最大值时，可把两个正贡献写成 $(B-i)(B-j)$ 与 $(B-k)(B-l)$。于是距最大值的差是 $B(i+j+k+l)-(ij+kl)$。在这同一个格点上，$234\le n\le241$ 的八个整数都能取到。$238$ 与 $240$ 的四项总和只能为 $8$，其余六个指数的总和可为 $8$ 或 $9$。例如 $n=234$ 时，系数 $(-6,12,13,13)$ 和 $(-10,12,12,9)$ 分别实现这两种总和。每个不同的指数对应不同的有隙连通分支，因为负谱投影的秩沿有隙路径恒定。[有限构造、谱隙前提与整数复算](https://github.com/the-omega-institute/trureturing-books/issues/950#issuecomment-7245843254)

下表将这四类从球壳通往四维手征三代的显式构造并列成一张清晰的对照账：

| 构造路径 | 核心条件与质量窗 | 拓扑指数 / 读出常数 | 保留的结构局限 |
| :--- | :--- | :--- | :--- |
| 三射线单侧边界伙伴 | 最小分母三射线首站缺单侧伙伴 | $3$ 枚同手征内部零模；唯一 $3$ 站钟边覆盖；钟环面第一陈数 **$(0, 0, 0)$** | 内站存在盲相位；外端三点轨道读出逆放大 $< 4$ |
| 五步单纯形重叠核 | 度量 $g = I - J/5$，$(25 - 5\sqrt{5})/4 < m < 7/2$ | 自由 $3$ 同手征物种；光滑（方格主转数 $\le 2^{-29}$）指数 **$-3\operatorname{Pf}(C)$** | 裸动能自二、三阶起区分三轻锥，不支持三阶轮换 |
| 十九点壳四维重叠升维 | 壳矩阵作四维威尔逊质量，共用外部规范链 | 小曲率下全壳重叠指数 **$3 \times$ 单份指数**，十六重层指数恒零 | 逐格切换 #11431/#133931 保测度；双钟空间绕周保隙 $> 0.008$ |
| 高阶味色散匹配核 | 改进动能与威尔逊标量至任意阶 $K$ | 自由环面至多 $2\lceil K/3\rceil$ 步即可配平完整算子，$K=1,2,3$ 时恰需两步，$K=4,5$ 时三步足够 | 引入光滑或粗糙规范背景须给出相应的规范协变延拓 |

逐分量插值与原自由核之间存在保隙的连续形变。其规范协变延拓继承足够光滑单位磁通背景上的指数 $-3$。

沿用本节固定扇区计数的对称排序两步比较核，取 $m=139/40$ 和固定的动能尺度 $1\le\lambda\le100$。取 $M=2^{47}$，周期盒的四条边长均为 $5M$。取秩一 $U(1)$ 背景，按 $12,13,14,23,24,34$ 的顺序取常方格主转数 $(1,Mx,My,Mz,Mw,0)/M^2$，其中 $B$ 为整数，$5\le B\le16$，且 $x,y,z,w\in[-B,B]\cap\mathbb Z$。此时 $44B/(7M)<10^{-12}$，满足已建立的谱隙与指数律的曲率条件。整族共享一个正谱隙下界，同一个自由核有三个轻动量，每个背景都有 $625M^2$ 个磁平移中心扇区，每个扇区含一份不可约磁平移表示。单扇区指数为 $cn$，其中 $c$ 是该核固定的非零系数，$n=yz-xw$ 是归一化扇区指数。[比较族、谱隙与扇区指数的前提](https://github.com/the-omega-institute/trureturing-books/issues/950#issuecomment-7244288095)

当 $|n|>B^2$ 时，将两个正的乘积写为 $(B-i)(B-j)$ 和 $(B-k)(B-l)$。若四个亏量之和为 $s$，则指数绝对值距最大值的亏量为 $D=2B^2-|n|=Bs-ij-kl$。令 $t$ 为满足 $\lfloor t^2/4\rfloor\ge B$ 的最小非负整数，$L=Bt-\lfloor t^2/4\rfloor$。在首次重叠区间 $L\le D\le B(t-1)$ 内，每个整数亏量都可取总和 $t-1$。它还能取总和 $t$，当且仅当 $D-L$ 在 $t$ 为偶数时是平方数，在 $t$ 为奇数时是两个连续非负整数的乘积。例如 $B=13$ 时，归一化指数 $249$ 与 $250$ 均容许两种总和，$247$ 与 $248$ 只容许较小的总和。[推导与整数复算](https://github.com/the-omega-institute/trureturing-books/issues/950#issuecomment-7245154697)

## 7.3 粗糙规范测度障碍、正交希格斯标架与纯弱十二费米子顶点 {#sec-ch07-rough-measure}

在光滑背景上一切看似风平浪静。可是一旦进入真正的四维格点路径积分，测度由粗糙规范链主导——在六个满足规范与牛顿标定的黎曼零点上，把共同系数放进完整 $SU(5)$ 微观面权，单个坐标方格距单位不超过 $0.15$ 的条件概率仍小于 $0.184$，而满足光滑定理所需 $2^{-26}$ 小球的概率更是跌到 **$2^{-560}$ 以下**（[`ch39-amplified-smoothness.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-amplified-smoothness.py)）！更直白地说，在未放大的黎曼零点三角面权下，即便将费米子的负对角步严格锁定为四条坐标链的逆积，任意固定正谱隙阈值在足够大的有限盒内都以任意高置信度被最小奇异值击穿，且任意固定近零窗口内的期望本征值数都有正比于可容纳不交子盒数的正下界（[`ch39-closed-link-spectrum.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-closed-link-spectrum.py)）。粗糙背景不是罕见边缘，而是路径积分的压倒性主体。

### 7.3.1 粗糙中心反常、电磁 Cartan 荷与二次指数律

正是在这片粗糙海洋里，四项非微扰判定定理划出了生与死的精确边界：

| 检验维度 | 显式格点构造与输入 | 量化障碍或阈值结论 | 复算证书 |
| :--- | :--- | :--- | :--- |
| $SU(5)$ 粗糙中心反常 | $5^4$ 周期盒闭合 $SU(5)$ 链 | $(I_{\bar{\mathbf{5}}}, I_{\mathbf{10}}) = (2, 7)$，左手行列式中心荷 $-2 + 14 \equiv 2 \pmod 5$；三背景覆盖全质量窗 | [`ch39-rough-overlap-index.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-rough-overlap-index.py) |
| 电磁 Cartan 荷与二次律 | $5^4$ 盒两面电磁方向有限磁通 | 五阶中心荷消去后，弱同位旋 Cartan 荷仍为 **$-100$**（$460/625$ 赋值非平凡）；无障碍等价于 $I(k) = c k^2$ | [`ch39-magnetic-weyl-index.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-magnetic-weyl-index.py) |
| 平行正交希格斯标架数 | 有序正交基本 $SU(5)$ 希格斯场 | **$3$ 份**仍留 $SU(2)$，大盒必现近零模；**$4$ 份**维持共同谱隙 $1/100$，所需动能刚度 $\kappa$ 仅随盒长对数增长 | [`ch39-higgs-rank-gap.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-higgs-rank-gap.py) |
| 纯弱三代瞬子顶点 | $2^4$ 盒纯 $SU(2)$ 奇指数链 + 六 RH 面权 | $12$ 份双重态实配对使 $(QQQL)^3$ 积分处处同号，归一 $\Delta B = \Delta L = 3$ 期望 **$> 2^{-9472}$** | [`ch39-rh-weighted-weak-vertex.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-rh-weighted-weak-vertex.py) |

第一道重击是**全域正测度中心障碍**：在 $5^4$ 周期盒上构造的显式闭合 $SU(5)$ 粗糙背景，直接给出共轭基本表示与外平方表示的重叠指数 $(I_{\bar{\mathbf{5}}}, I_{\mathbf{10}}) = (2, 7)$。在左手外尔行列式线上，$\mathbb{Z}_5$ 中心生成元积累的净荷为

$$
-I_{\bar{\mathbf{5}}} + 2 I_{\mathbf{10}} = -2 + 14 = 12 \equiv 2 \pmod 5 \neq 0.
$$

这一反例在零点面权的一个正概率开集上稳定存在；即便放宽让 $\bar{\mathbf{5}}$ 与 $\mathbf{10}$ 独立挑选各自的三物种窗口质量 $(m_{\bar{\mathbf{5}}}, m_{\mathbf{10}})$，只需三个显式背景就能彻底覆盖整片二维质量窗（[`ch39-uniform-center-obstruction.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-uniform-center-obstruction.py)）。由此一锤定音：不约束粗糙规范域，这套五步重叠核无法在全构型空间定义规范等变的外尔测度。

在原 $5^4$ 盒上，这个障碍有一个显式的稳定邻域。令 $\delta$ 为四个基本方向所有格链相对参照场的最大算子范数距离，第五步仍取有序四步输运的逆。每个方向的前后移位系数在相应自旋本征空间上绝对值之和为一，各方向的链距因而可直接相加。第五步的链距至多 $4\delta$，外平方表示至多把链距加倍。共轭基本与外平方核的算子改变量于是分别至多 $8\delta$ 与 $16\delta$。对 A、B、C 三个参照场，九个闭质量窗的逐纤维谱隙认证表明，$\delta\le2^{-20}$ 保持各参照盒的惯性，允许扰动随格点变化。因此，指定质量矩形上相应的非零中心荷也保持。[参照场、闭质量窗与复算入口](appendix-a.md#sec-ou-appa-rough-bloch-replay)

周期放大时，原盒的离散动量格开始读到更细的 Bloch 纤维。九窗中有八窗的整盒指数模 $625$ 余数非零，故粗格中至少两个纤维的惯性不同。粗格的相邻点只差一个动量坐标，沿连通格找一条惯性不同的相邻边即可。剩下的 A 共轭基本表示窗，粗格纤维指数全为零，而细格动量 $(0,2,9,2)\pi/5$ 在整窗的纤维指数为 $-1$。它与粗点 $(0,2,8,2)\pi/5$ 也只差一个坐标。对每个质量，沿对应的单坐标弧连续变化，改号的本征值必经过零。

在无扭角的 $5\mid L$ 周期盒中，把这个零点的变化坐标舍入到最近的可用动量，误差角 $|\eta|\le\pi/L$。该坐标相位与闭合第五相位各使核改变至多 $|e^{i\eta}-1|$。由厄米本征值的算子范数扰动界，离零间隙 $\gamma_L(m)$ 满足

$$
\gamma_L(m)\le 4\sin\frac{\pi}{2L}\le\frac{2\pi}{L}.
$$

这一上界覆盖九个表示级质量窗的平移不变参照场。对 A 的共轭基本表示，在 $m_0=139/40$ 还有一个整盒见证。第一轴从周期变为反周期时，整盒指数由 $0$ 变为 $-1$，两端间隙分别大于 $1/250$ 与 $1/200$。只要 $|m-m_0|+8\delta<1/250$，即使单胞内的链逐格变化，两个端点的惯性也保持。将扰动后的单胞按五周期重复，连续扭角仍会触零。把最近的可用单胞扭角均布到五步，得到同一 $\gamma_L$ 上界。[细格见证与整盒端点复算](appendix-a.md#sec-ou-appa-rough-bloch-replay)

在整盒中，按升序排列的第 $6250$ 个本征值从负端走到正端。只要横向三个扭角足够小，这条带仍扫过一段含零的固定能窗。将扭角均布后，沿第一轴的本征值是 $2/5$-Lipschitz 的。它扫过长度 $|B|$ 的能量集时，每个半周至少占用 $5|B|/2$ 的扭角长度。取 $|m-m_0|\le1/1000$ 且 $\delta\le1/8000$，允许横向扭角的正分量和与负分量绝对值之和各自至多 $1/400$。它们引起的范数改变量至多 $1/1000$，故两半周仍扫完整个 $[-1/1000,1/1000]$。这个横向域由各卦限内的单纯形乘积拼成，体积为 $10/(3\cdot400^3)$。对扭角积分并按每单胞 $12500$ 个内部态归一，得到周期 Bloch 态密度测度对该能窗内任意 Borel 集 $B$ 的权重下界 $50|B|/[3\cdot12500(2\pi)^4\cdot400^3]$。这种周期场的谱权重由单胞扭角给出。对随机路径积分，局部配置的概率和近零模的局部化是另外的输入。

**无限体积的 Wilson 谱支撑（手工推导与区间证书）。** 保持格距固定、第五步严格闭合，并采用原未放大的 RH 正面权。若无限体积 Gibbs 态中任一基本链给定其余变量后的条件密度相对 Haar 一致不低于 $1/100$，每个有限链型就能以任意精度在任意远处重现。指定有限组链的开球后，每次在不相交的盒中尝试都有统一的正条件概率。对可数个盒大小、球和排除区域取交集，便得到同一个概率一事件。有限支撑的近似本征向量可随其局部链型搬到这些远盒，给出奇异 Weyl 序列。因此在同一个事件上，对每个实质量 $m$，$H_U(m)=\chi X_U(m)$ 的谱与本质谱相等，都是所有允许基本链背景的谱并。这适用于共轭基本表示、外平方表示及其直和。[局部链型与谱逼近的推导](https://github.com/the-omega-institute/trureturing-books/issues/3103#issuecomment-7249526146)

这个谱并有定量的有限盒逼近。令 $\mathcal S_L(m)$ 遍历边长 $L\ge3$ 的无扭周期盒里的全部基本链并收集本征值，则 $\mathcal S_L(m)$ 包含于上述谱并，Hausdorff 距离至多 $12\pi/(L-1)$。在有限支撑近似本征向量上乘边长 $L-2$ 的四维乘积正弦窗，按各截窗向量的范数平方加权，对全部窗中心平均相对残差的平方。轴向的归一窗差至多 $\pi/(L-1)$，对角方向至多 $2\pi/(L-1)$。核有八个轴移和两个对角移，各自系数的范数至多一。于是至少有一处截窗满足该残差界，且在周期化时有一层余地保留全部相关输运。这里的盒谱必须遍历链场。前面的 $2\pi/L$ 则是对特定重复背景的近零谱隙估计。[正弦截窗与闭合路径证书](https://github.com/the-omega-institute/trureturing-books/issues/3103#issuecomment-7249526146)

在 $m=139/40$，三种表示选择共享一个闭区间 $[-R_-,R_+]$，且
$$
5.9657626<R_-<5.9657629,\qquad 5.9654400<R_+<5.9654402.
$$

连通性可以从常值链看出。令前四步依次取两次反射 $A$、两次反射 $B$，第五步为单位。零动量的动能项抵消，Wilson 项在二维色块上化为 $(4-m)I-2(A+B)$。转动两个反射轴使 $A+B$ 的非负本征值扫过 $[0,2]$。将反射嵌为 $\operatorname{diag}(A,-1,1,1)$ 及 $\operatorname{diag}(B,-1,1,1)$，共轭基本表示保留这一实二维块，外平方则在该块与第四色轴的楔积上读到它。于是两种表示的允许谱均含 $[-m,m]$。每个周期盒中的链场可连续变到平凡场，平凡场的布洛赫动量又可连续走到零，令各有序本征值通向 $\pm m$。取有限盒谱并的闭包便得到一个区间。[二维反射构造与谱端证书](https://github.com/the-omega-institute/trureturing-books/issues/3103#issuecomment-7249605459)

谱边的上下界来自同一个五环压缩。沿前四步把试探向量依次平行搬运，五份向量有相同的自旋 Gram 对角块。由此得到二十阶 Gram 半定规划。外界用对偶松弛矩阵的逐主元正定检验，内界用可嵌入两种表示的四维酉色块。互补松弛与对偶的第五小本征值证书把最优 Gram 秩压到至多四，因此在 $|m-139/40|\le10^{-5}$ 内两个精确谱端仍各自在实际常值链的零动量取得，并在两种表示间相同。这里辨认的是固定格距的谱支撑。态密度、传播、连续极限和带相位的手征测度仍需各自的论证。[五环 Gram 归约与秩证书](https://github.com/the-omega-institute/trureturing-books/issues/3103#issuecomment-7249642343)

第二道重击来自**电磁 Cartan 荷与二次指数律**：哪怕把目光缩回普通电磁方向，在 $5^4$ 盒上施加两面有限磁通使五阶中心荷恰好归零，弱同位旋生成元仍在左手行列式线上留下 **$-100$** 的巨额 Cartan 荷，且全部 $625$ 种有序对角磁通赋值中有 $460$ 种带有非平凡 Cartan 荷！对任意尚未发生模合并的有限阿贝尔链场，这条检验给出充要判据：所有对角赋值上的 Cartan 荷全消，**当且仅当指数函数满足精确的二次定律 $I(k) = c k^2$**（平行四边形恒等式）。光滑普法夫区自动服从二次律，粗糙区公然背叛它。

### 7.3.2 正交希格斯标架的护隙相变与纯弱十二费米子瞬子顶点

能否借协变平行的基本希格斯标架把粗糙规范场拉回安全区？这里的相变精准得如同刀刻：

::: {.remark #rem-ou-ch07-three-vs-four-frames title="为何三份正交希格斯标架守不住谱隙，而四份恰好以对数刚度锁死"}
把 $SU(5)$ 规范群逐个钉在有序正交的基本希格斯向量上，剩余未破缺子群依次为 $SU(4)$（$1$ 份）、$SU(3)$（$2$ 份）、$SU(2)$（$3$ 份）与平凡群 $\{1\}$（$4$ 份）。

- **一至三份标架失守**：只要还留着一个非交换的 $SU(2)$ 子群，即便希格斯动能刚度 $\kappa$ 任意大、甚至取严格平行约化，在足够大的有限盒内总能塞进足够多彼此不交的小子盒，令 $\bar{\mathbf{5}}$ 与 $\mathbf{10}$ 两核以任意给定高置信度同时涌现近零模；在 $(2, 7)$ 粗糙背景的局部轨道上，三份基本场虽可由列行列式构造近最优等变相位，却挡不住大盒中的 $SU(2)$ 粗糙涨落。
- **四份标架的对数护隙**：当正交基本希格斯标架增至**四份**，所有非平凡连续规范自由度被全部钉死！要在边长 $L$ 的大盒中以固定置信度维持共同核谱隙 $\delta \ge 1/100$，所需的有限动能刚度 $\kappa$ 随 $L$ 的增长阶**仅仅是对数级**。在四标架加一条对角边复读数的满概率开域上，还可构造与全部格点平移相容的光滑等变手征测度相位（额外缺陷集实余维至少为 $2$），且测度流满足体积无关的指数局域性界 $\le 2^{45}\delta^{-4}(1 + \delta^2/2^{18})^{-2D}$。
:::

最后，检验一套三代格点手征模型是否真正活着的终极试金石，是它能否在非微扰规范积分后生出 ’t Hooft 预言的三代重子—轻子数破坏顶点 $\Delta B = \Delta L = 3$。在 $2^4$ 格上构造纯 $SU(2)$ 奇指数弱链时，三代共十二份弱双重态的实配对奇迹般地使 $(QQQL)^3$ 乘积的费米子积分在每个有隙构型上**处处同号**！于是完成全部弱规范链积分后不存在符号相消灾难：逐面代入六个校准黎曼零点高度的面权，三代十二费米子顶点的归一化期望严格满足

$$
\bigl\langle (QQQL)^3 \bigr\rangle_{\text{weak}} \;>\; 2^{-9472},
$$

且任意更换全部面上的这六个零点编号，相对变化小于 $2.576 \times 10^{-7}$；在纯弱有隙域之上打开色场与超荷的显式正体积邻域后，全标准模型规范链积分的顶点模仍严格大于 **$2^{-9474}$**！同时在一切 $L \ge 2^{22}$ 的大周期盒上均存在光滑纯弱奇指数链（每方格距单位至多 $360464/L^2$，威尔逊作用上界与体积无关）。

### 7.3.3 15 态与 16 态的 $\mathrm{Spin}^{\mathbb{Z}_4}$ 镜像配边障碍、非加性三代选择子与全环面单项式泄漏下界 {#sec-ou-ch07-smg-balanced-selection-and-leakage}

在粗糙规范链障碍之外，针对第二问（追踪议题 `#2374`）的三条独立论证与独立复算把“为何需要完整 $16$ 态、如何条件选出三代、以及跨荷轻子空间为何无法靠换基消除”压缩到了精确边界：

| 检验维度 | 精确数学陈述或构造 | 定量结论与边界 | 论证层级 |
| :--- | :--- | :--- | :--- |
| $15$ 态 vs $16$ 态 $\mathrm{Spin}^{\mathbb{Z}_4}\times G_6$ 镜像配边 | $z = 5(B-L)-4Y \equiv 1\pmod 4$，$\overline\eta_z = (7z-z^3)/96\pmod{\mathbb{Z}}$，镜像顶点 $\mathcal{O}_{16}$ | 三代 $15$ 态 Smith 余数为 $13\pmod{16}$（镜像余数 $3$）、K3 雅可比为 $-1$，阻断局域对称短程纠缠退耦；每代补一枚 $\nu^c$（$z=5$）令全部联合反常归零，且 $\mathcal{O}_{16}$ 含 $5544$ 项、指定单项式精确系数 $+51840$ | ARGUED / NUM |
| 非加性均衡选择子与三代三重交集 | $\mathcal{F}_q(Q) = \operatorname{tr}(L_q Q)/r + \alpha\sum_{k=0}^2(r_k-r/3)^2$；四行微扰反常核 + $B_3$ + 一圈 QCD 渐近自由 | 五非零荷 $q\in\{1,2,-3,-4,6\}$、全环面相位与统一径向亏额 $\delta\in[0,10^{-8}]$ 上的精确全秩锐阈值为 $\alpha_* = \tfrac12(\mu_1(2,0,0)+\mu_2(2,0,0))-\mu_0(2,0,0)\in(8.1788438805,8.1788438822)$（等号仅在 $\delta=0$ 与秩一并列）；独立地 $\{1,3,7,15\}\cap 3\mathbb{N}\cap[1,8] = \{3\}$ | ARGUED / NUM |
| 无钟三角形和乐与全环面单项式泄漏 | 三角形 $(1,5,29)$–$(17,17,17)$–$(23,7,17)$ 与 $160\times 160$ 有效环面排序站点密度证书 | $g^2+g^{-2} = 2942782/1493863$ 非单位根；补齐偶荷交接排序裕度 $>6.3505$ 后，任意单项式换基 $U$ 与独立双钟均有 $\Lambda(P,UQU^\dagger) > 14.108\%$ | ARGUED / NUM |

1. **15 态镜像配边障碍与 16 态对称质量生成顶点（ARGUED / NUM）**：在商群 $G_6 = (SU(3)\times SU(2)\times U(1)_q)/\mathbb{Z}_6$（$q = 6Y$）上取 $z = 5(B-L)-4Y$，每代左手外尔费米子的 $z$ 均满足 $z \equiv 1 \pmod 4$，故其平方恰为费米子宇称并定义 $\mathrm{Spin}^{\mathbb{Z}_4} = (\mathrm{Spin}\times \mathbb{Z}_4)/\mathbb{Z}_2^F$ 结构。由 Smith 同构 $\Omega_5^{\mathrm{Spin}^{\mathbb{Z}_4}} \cong \Omega_4^{\mathrm{Pin}^+} = \mathbb{Z}_{16}$ 与 APS 约化 $\eta$ 不变量 $\overline\eta_z = (7z-z^3)/96\pmod{\mathbb{Z}}$ 可知，含 $N$ 代与 $n_\nu$ 枚惰性单态 $\nu^c$（$z=5$）时的纯扭转余数为 $n_\nu - N \pmod{16}$。于是三代 $15$ 态的纯余数为 $13\pmod{16}$（镜像壁余数为 $3$），且在复定向 K3 曲面（$\sigma = -16$）上的行列式线变换相位为 $(-1)^{3} = -1$；因此在局域、无反常、保持精确对称的向量型紫外格点平板中，三代 $15$ 态无法以短程纠缠的唯一有隙对称态退耦镜像壁。相反，每代补入一枚左手 $\nu^c$ 凑齐 $16$ 态后，全部局域多项式迹（含 $q^{3-j}z^j$）与 $\mathrm{Spin}^c\times G_6$ 的五维配边同时归零（常规自旋情形下由 Leray–Hirsch 与 $\mathrm{Sq}^2$ 已得 $\Omega_5^{\mathrm{Spin}}(BG_6) = 0$），并允许显式写出站点局域、$\mathbb{Z}_3$ 轮换不变的十六费米子镜像单态顶点

$$
\mathcal{O}_{16}
\;=\;
\big\langle T_Q,\, T_{u^c}\otimes T_{d^c}\big\rangle_{\epsilon^{\otimes 6}}\,
\big\langle T_L,\, T_{e^c}\otimes T_{\nu^c}\big\rangle_{\epsilon^{\otimes 2}},
$$

其中 $T_R^{\alpha_1\cdots\alpha_{d_R}} = \sum \epsilon_{a_1\cdots a_{d_R}}\chi_R^{a_1,\alpha_1}\cdots \chi_R^{a_{d_R},\alpha_{d_R}}$。在 $32$ 个格拉斯曼生成元的外代数中精确展开可得夸克括号含 $924$ 项、轻子括号含 $6$ 项，乘积共 $5544$ 项；取 $\epsilon_{12}=1$ 时，全部 $Q,L$ 自旋取 $1$ 而其余取 $2$ 的排序单项式精确系数为 $+25920 \times 2 = +51840$，从而严格非零。同时，若将站点 $\mathbb{Z}_3$ 轮换提升为权重 $(0,1,-1)$ 的内部 $U(1)_F$，其在 $BG_6\times BU(1)_F$ 上的所有局域迹与自旋 AHSS 五维对角元（由 $\mathrm{Sq}^2(\ell u_F)=\ell^2 u_F+\ell u_F^2$ 消去混合列）同样全消。需要强调的是，$\mathcal{O}_{16}$ 仅确立对称性与反常匹配；即便单点与自主冻结规范背景三维壁的谱隙已在第 7.3.4 节严格闭合，将其嵌入动态粗糙规范链测度并构造相互作用手征连续极限仍属开放问题（OPEN）。

2. **非加性均衡选择子与独立的三代条件交集（ARGUED / NUM）**：在五个非零荷 $q \in \{+1,+2,-3,-4,+6\}$ 上，中心列 Schur 补的定向区间惯性证书确定了全环面共享的一步秩与 $(1,\omega,\omega^2)$ 特征标计数分别为 $1:(1,0,0)$、$3:(1,1,1)$、$7:(3,2,2)$ 与 $15:(5,5,5)$，并排除了全部其余 $14$ 个一步秩与 $17$ 个两步固定截断（对五非零荷的狄拉克海加性窗为 $\mu \in [8.221, 10.6]$，而不含零荷 $q=0$，因后者在 $\delta=0$ 处有 $\lambda_2=\lambda_3\approx 8.24686$）。若脱离加性迹，考虑与循环算子 $P$ 对易的非零正交投影 $Q$（秩 $r=\operatorname{tr}Q$，三特征标分秩 $r_k$）上的非加性均衡占据泛函

$$
\mathcal{F}_q(Q)
\;=\;
\frac{\operatorname{tr}(L_q Q)}{r}
\;+\;
\alpha\sum_{k=0}^2\Bigl(r_k - \frac{r}{3}\Bigr)^2,
\qquad
\alpha > \alpha_* := \tfrac12\bigl(\mu_1(2,0,0) + \mu_2(2,0,0)\bigr) - \mu_0(2,0,0) \in (8.1788438805,\, 8.1788438822),
$$

其中 $\mu_k(q,x,y)$ 为零辐条亏额下循环特征标 $k$ 的最低本征值（追踪议题 `#2771`）。在全部五个非零荷、全部 $391$ 种非零特征标分秩及任意统一径向辐条亏额 $0 \le \delta \le 10^{-8}$（对任一反射外辐轨道 $(1,5,29)$ 或 $(1,29,5)$ 均成立）上的定向区间四叉树证书，将早先的充分常数（$\alpha > 54$ 与 $\alpha > 10.235$）收紧至精确一致锐阈值 $\alpha_*$：Ky Fan 不等式排除一切 $r \ge 4$（含均衡秩 $r \in \{6,9,12,15,18\}$），令秩一对比度 $f(q,\delta,x,y) = (\mu_1+\mu_2)/2 - \mu_0$ 成为精确局域障碍。当 $\alpha = \alpha_*$ 时，$(1,1,1)$ 秩三投影在全部背景上仍保持唯一，**唯独**在 $(q,\delta,x,y) = (2,0,0,0)$ 处与秩一基态投影并列；而在半径 $1/120$ 的 $q=2$ 原点帽内恒有 $\partial_\delta f < -0.348$（使 $f(2,10^{-8},0,0) \approx 8.1788438768 < \alpha_*$），因此在开正亏额族 $\delta \in (0,10^{-8}]$ 上，$\alpha = \alpha_*$ 在每个 $\delta > 0$ 处均严格唯一选中三代，而任意 $\alpha < \alpha_*$ 在零有效相位处随 $\delta \downarrow 0$ 失守（在闭族上直接于 $\delta = 0$ 失守）。对一般连续 $C_3$ 不变泛函 $\Phi(E,s)$，唯一选中前三模投影等价于 $\Phi(E,s_*) > \Phi(E_*,s_*)$（$E \in I_{s_*}, E > E_*$）且对一切 $s \ne s_* = (1,1,1)$ 有 $\min_{E\in I_s}\Phi(E,s) > \Phi(E_*,s_*)$（且投影须与 $C_3$ 对易，否则三轻本征态的等权秩一叠加对任意 $\alpha$ 均以零失衡并列）。另一条独立路径来自物理约束的交集：四行微扰反常矩阵把五个荷秩唯一锁到共同代数线 $r_Q = r_u = r_d = r_L = r_e = N$；规范化的重子三元性 $B_3$（$b = 2Y-B$，在非提升自旋 $G_6$ 丛上的加权指数为 $-N n_2$）要求 $3 \mid N$；极小物质表下的一圈 QCD 渐近自由 $b_0 = 11 - \tfrac{4}{3}N > 0$ 等价于 $N \le 8$，三者联立唯一给出 $\{1,3,7,15\}\cap 3\mathbb{N}\cap [1,8] = \{3\}$（而仅凭 CKM CP 破坏的 $N \ge 3$ 与渐近自由仍留 $\{3,7\}$）。从同一微观作用量导出上述占据泛函与规范内容仍属开放问题（OPEN）。

3. **无钟三角形和乐与全环面单项式换基泄漏下界（ARGUED / NUM）**：在无钟三角形 $(1,5,29)$–$(17,17,17)$–$(23,7,17)$ 上，球面和乐 $g$ 满足精确有理迹 $g^2 + g^{-2} = 2942782/1493863 \notin \mathbb{Z}$，故 $g$ 非任何单位根，令任意两异荷算子在任意对角重相位 $U$ 下满足 $\|L_q - U L_r U^\dagger\|_{\mathrm{op}} \ge |1-g^{q-r}|/\sum_{e\in\Delta} w_e^{-1}$。但三点环反例表明仅凭非零三角形磁通不足以给出轻投影间距下界；决定性界必须直接来自投影算子的排序站点密度 $p_{(i)} = (P_{ii})_\uparrow$ 与 $s_{(i)} = (Q_{ii})_\uparrow$。在每个有效钟环面的 $160\times 160$ 单元覆盖（$0\le\delta\le 10^{-8}$）上，独立区间复算既认证了候选集之外全部质量的间隔裕度（五荷均 $>4.4465$），又补齐了偶荷交接所需的两步排序条件 $\max(\underline a,\underline b) - \max(\overline c_1,\overline c_2) > 0$（对 $q=+2,-4,+6$ 严格裕度分别超过 $8.4450$、$7.3960$ 与 $6.3505$，从而排除两条平凡特征标线同时挤占轻模），由此一致得到奇荷与偶荷排序站点密度满足 $p_{(11)} > 0.2953458$ 与 $s_{(16)} < 0.1075396$。对任意单项式站点换基 $U$（任意站点重相位与任意站点置换）及独立双钟与软边参数，由排序匹配极小化绝对差和及主夹角正弦 $x_i = \sin\theta_i$ 上的柯西–施瓦茨不等式立即给出

$$
\|P - U Q U^\dagger\|_{\mathrm{op}}
\;\ge\;
\frac{\|P - U Q U^\dagger\|_1}{6}
\;>\; 0.375612,
\qquad
\Lambda(P, U Q U^\dagger)
\;=\;
\frac{\sum_{i=1}^3 x_i^2}{3}
\;\ge\;
\frac{\|P - U Q U^\dagger\|_1^2}{36}
\;>\; 0.14108 \; (> 14.108\%).
$$

在同一独立双钟覆盖下，固定站点基的奇偶泄漏满足 $0.50255 < \Lambda < 0.56417$；在旗舰零点 $2{,}306{,}888{,}100{,}085$ 上，松弛指派下界进一步给出 $(1,2)$ 单项式泄漏 $> 31.060\%$、$(1,-4)$ 单项式泄漏 $> 31.097\%$，而同宇称荷对 $(2,-4)$ 在 $(0, 4\pi/3)$ 处虽具非零磁通，泄漏却降至 $0.008589$，清晰划定了奇偶跨荷泄漏与同宇称近对齐之间的边界。必须明确区分：上述 $> 14.108\%$ 与旗舰 $> 31\%$ 下界仅针对**两步质量升序投影 $P_q^{(2)}$**（取 $h = |\lambda(\lambda - 15 + \delta/3)|$ 最小三模）。反观**一步磁拉普拉斯投影 $P_q^{(1)}$**（取 $L_q$ 最低三个本征值，在整张环面与 $0 \le \delta \le 4.48\times 10^{-9}$ 上一致保持 $[8.685, 9.6]$ 谱隙），认证过的共同相位试探标架仅用恒等置换与对角调相就在全环面上把泄漏压到 $(1,2)$（于 $(0,0)$）严格 **$< 0.0051$**（$0.005023$）、$(1,-4)$（于 $(1.24, 1.24)$）严格 **$< 0.0198$**（$0.019699$），从而否定了在一步投影上沿用 $14.108\%$ 一致下界的可能（而原两步下界在其既定范围内依然成立；追踪议题 `#2840`）。在独立有效环面与 $0 \le \delta \le 4.48\times 10^{-9}$ 上，$512 \times 512$ Riesz 轮廓区间网格进一步认证了任意对角调相／任意单项式换基下的严格正一步下界：$(1,2)$（$> 1.282\times 10^{-4}$ / $> 2.42\times 10^{-8}$）、$(1,-4)$（$> 9.88\times 10^{-5}$ / $> 9.34\times 10^{-7}$）、$(1,6)$（$> 7.85\times 10^{-5}$ / $> 3.26\times 10^{-7}$）与 $(-3,-4)$（$> 5.86\times 10^{-5}$ / $> 2.43\times 10^{-9}$），外加 $(2,-3)$（$> 8.09\times 10^{-5}$）与 $(-3,6)$（$> 4.75\times 10^{-5}$）的对角调相正下界；同时，极点星生成树平行输运虽可平凡化全部极点辐边（原生单位 $1$、零钟），却无法消除无钟三角形在异荷间的非单位根和乐障碍 $u^2 + \bar{u}^2 = 2942782/1493863 \notin \mathbb{Z}$。

在同一旗舰零点，若五种荷分别读取同一个三维空间，最差的一荷能读到多少？固定十九站的相位约定和实际辐边亏额 $\delta$，以两步质量 $|\lambda(\lambda-15+\delta/3)|<9$ 选出各荷的轻空间，记其正交投影为 $P_q$。对 $\mathbb C^{19}$ 上的秩三正交投影 $F$，$\operatorname{tr}(FP_q)$ 是该荷三条正交轻线投到读数空间的平方范数之和，满分为三。区间复算给出

$$
2.33087345333 < \max_F\min_q\operatorname{tr}(FP_q) < 2.33087345345 .
$$

上界取五个归一化非负荷权所给平均投影的前三个本征值之和：最差荷的读数至多为加权读数，而秩三投影的加权读数至多为这三个本征值之和。下界在三个循环特征中各选该加权算子在参考高度中点、零亏额处的一条首本征线，组成同一个 $F$，再在实际背景逐荷核对，连零权的荷 $2$ 也须计入。[荷权、十九站矩阵与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3321#issuecomment-7250440240)

固定相位约定在这里有可测的代价。对任意逐站相位矩阵 $D$，若还要求五荷变换后的原站点矩阵 $D^qFD^{-q}$ 彼此相同，则对任意两种不同的荷，$F$ 与一切 $D^{q-r}$ 对易。各站相位可独立变化，故 $F$ 必为对角投影，恰好选取三个站。枚举 $\binom{19}{3}=969$ 组，唯一最优的是站点 $(11,12,18)$，它本身构成一个循环轨道。其最差荷 $-3$ 的迹重叠在 $(1.19159305727,1.19159305728)$ 内。若要在不同相位约定间使用分布式读数，还需指定跨荷的输运规则。由作用量选出秩三以及构造四维相互作用外尔测度仍是开放问题。[逐站协变条件与全部三站选择](https://github.com/the-omega-institute/trureturing-books/issues/3321#issuecomment-7250530119)

在这一固定零点，五荷共用秩三读出时，树高至多二给出 $V_2>1.19159310210$，而 $d\ge3$ 时 $V_d<1.19159305728$。采用哪个树高上限取决于实际输运机制。[推导与复算](appendix-a.md#sec-ou-appa-shared-tree-overlap)。

### 7.3.4 十六费米子单点精确谱隙、固定背景三维壁谱隙与十五外尔局域反例 {#sec-ou-ch07-smg-fock-gap-and-wall-stability}

针对对称质量生成与手征镜像壁的动力学边界（追踪议题 `#2466`），在 $32$ 模完整福克空间上的精确分解与 Kirkwood–Thomas 簇展开给出如下三条严格结果与清晰边界：

| 检验维度 | 精确数学陈述或构造 | 定量结论与适用范围 | 论证层级 |
| :--- | :--- | :--- | :--- |
| 十六费米子单点精确全谱 | $H_{\mathrm{SMG}} = H_{16} = -g(\mathcal{O}_{16}+\mathcal{O}_{16}^\dagger)$，零额外稳定子项 | $B = 56{,}435{,}097{,}600$；唯一单态基态与精确谱隙 $\Delta E_{\mathrm{site}} = 51{,}840\sqrt{21}(\sqrt{2}-1)|g|$；总计 $3{,}468{,}798$ 个非零本征值 | ARGUED / NUM |
| 固定背景与强电场耦合三维壁谱隙及诱导面元算符 | 最大度数 $d \le 6$ 有限简单图上的冻结链或耦合连通紧李群 Kogut–Susskind 电磁哈密顿量 | 冻结链：$|t|/\Delta E_{\mathrm{site}} \le 1/7680 \implies \operatorname{gap} \ge \tfrac{437}{648}\Delta E_{\mathrm{site}}$（$C_{\mathrm{plaq}} = -1/(8e_0^3)$）；强电场耦合：$\lambda = \max\{128d|t|, 128|t|+256B|\beta_B|\}/\Delta_0 \le 1/64 \implies$ 满空间唯一且满足高斯定律的基态与体积一致物理谱隙 $\ge \tfrac{61}{64}\Delta_0$（$G_6$ 下 $\Delta_{\mathrm{el}} = 3g_{\mathrm{YM}}^2/10$），不可约表示分辨面元系数 $[8(\epsilon+\delta_r/2)^2(\epsilon+3\delta_r/2)]^{-1}$（Haar 真空标量能仅留单态 $t^4/(8\epsilon^3)$；弱耦合／手征连续极限与粗糙含时测度符号仍开放） | PROVED / ARGUED / OPEN |
| 十五外尔单点反例与四维边界反常分界 | $30$ 模空间取 $X = i^N$、$H_{15} = \mu N$（$\mu>0$）与全偶占据单态序列 | 给出唯一单态基态 $|0\rangle$ 与谱隙 $\mu$（反驳无半满条件的单点禁行猜想），偶占据单态维数 $(1,0,6,14,53,92,181,233,233,\dots,1)$，$N=15$ 无自旋单态 | ARGUED / NUM |

1. **十六费米子算符 $H_{16}$ 的 $2^{32}$ 单点精确谱隙与偶然对称（ARGUED / NUM）**：按多重态顺序 $Q, u^c, d^c, L, e^c, \nu^c$（维数 $(6,3,3,2,1,1)$）及每槽位两自旋态 $0,1$，令 $A = \mathcal{O}_{16}^\dagger$。夸克与轻子两个括号张量 $T_m$（$m=6,2$，因子 $K_6=(3!)^2=36$、$K_2=1$）在第一半自旋 $1$ 计数为 $r$ 时具有精确闭式 $T_m(s) = K_m(-1)^r r!(m-r)!$（$|s|=m$，其余为零），共 $924\times 6 = 5{,}544$ 个非零系数，极值项仍为 $+51{,}840$。真空链 $(|0\rangle, A|0\rangle, A^2|0\rangle)$ 满足精确恒等式

$$
B := \|A|0\rangle\|^2 = 7\cdot 3\cdot 51{,}840^2 = 56{,}435{,}097{,}600,
\qquad
A^2|0\rangle = +B|32\rangle,
$$

故 $H_{16} = -g(A + A^\dagger)$（实数 $g \ne 0$）在该三维链上的本征值为 $\{-|g|\sqrt{2B},\, 0,\, +|g|\sqrt{2B}\}$，基态为唯一的 $G_6 \times \mathbb{Z}_4^X \times SU(2)_{\mathrm{spin}}$ 联合单态 $|\Psi_0\rangle = \tfrac12\bigl(|0\rangle + \sqrt{2}\,\operatorname{sgn}(g)\,v + |32\rangle\bigr)$（其中 $v = A|0\rangle/\sqrt{B}$）。对其余 $2^{32}$ 个福克态，凡同时含双占槽与空槽的状态被 $A, A^\dagger$ 双双湮灭；无双占或无空槽的活跃空间总维数为 $2\cdot 3^{16} - 2^{16} = 86{,}027{,}906$。对每个真非空单占槽位子集 $S$，状态空间精确直和分解为正交配对块 $\mathcal{U}_S \oplus \mathcal{V}_S$，块间跃迁即系数的矩阵展平 $F_S$（计入格拉斯曼列符号），全谱共有 $3{,}468{,}798$ 个非零本征值，各粒子数扇区的精确平方算子范数比 $\|A|_{\mathcal{H}_N}\|^2/B$ 在 $N = 0,1,\dots,8$ 依次为 $1,\, \tfrac12,\, \tfrac34,\, \tfrac12,\, 1,\, \tfrac12,\, \tfrac{7}{12},\, \tfrac{7}{18},\, \tfrac{7}{15}$（关于 $N \mapsto 16-N$ 对称，$N \ge 17$ 全零）。由于每个展平块满足弗罗贝尼乌斯上界 $\|F_S\|_{\mathrm{op}} \le \|F_S\|_F = \sqrt{B}$，且等号**当且仅当** $S$ 恰为全部 $12$ 个夸克槽或全部 $4$ 个轻子槽时取到（对应两重简并单态第一激发态 $-|g|\sqrt{B}$），无需任何额外稳定子项即可严格锁定单点精确谱隙

$$
H_{\mathrm{SMG}} = H_{16},
\qquad
\Delta E_{\mathrm{site}}
\;=\;
(\sqrt{2}-1)|g|\sqrt{B}
\;=\;
51{,}840\sqrt{21}(\sqrt{2}-1)|g|.
$$

须明晰其适用范围与偶然对称：该单点哈密顿量实现的是空间自旋 $SU(2)_{\mathrm{spin}} \times G_6 \times \mathbb{Z}_4^X$（而非相对论性 $3+1$ 维时空连续极限），并额外守恒单点偶然对称 $N_q \bmod 12$、$N_\ell \bmod 4$、$N \bmod 16$、$N_q - 3N_\ell$ 及 $B-L$；保物种的规范壁跃迁仍保持整体 $N_q \bmod 12, N_\ell \bmod 4$，而一般 $U(32)$ 链将其破缺至仅留整体 $N \bmod 16$。

2. **冻结规范背景下的有限体积一致三维壁谱隙与精确四阶诱导面元项（ARGUED / OPEN）**：在任意最大度数 $d \le 6$ 的有限图（涵盖任意有限三维立方镜像壁）上，于每格点放置独立 $32$ 模并在每条近邻边施加冻结幺正规范链 $U_{xy}$ 耦合 $V = t\sum_e h_e$（$h_{xy} = c_x^\dagger U_{xy} c_y + \mathrm{h.c.}$，单边精确范数 $\|h_{xy}\| = 32$）。单点奇占据链精确激发隙为 $\epsilon = e_0|g|$（$e_0 = \sqrt{B/2} = 51{,}840\sqrt{21/2} \approx 167{,}980.80$），每条边在乘积真空上产生范数为 $4$、激发能为 $2\epsilon$ 的双点激发列。将估计从原始福克基切换为支撑块列范数 $\|A\|_{\mathrm{col}} = \max_S \sum_T \|P_T A P_S\|_{\mathrm{op}}$ 后，单边块范数收紧为 $J \le 128|t|$（彻底消去因子 $2^{32}$）。对易偶支撑块创生子的 Kirkwood–Thomas 共轭 $e^C H e^{-C}$ 仍在第五阶严格截断，控制多项式为 $F(R) = \sum_{k=0}^4 \frac{(1+k/2)(4R)^k}{k!}$；取 $R = 1/12$（$F(1/12) = 1055/648$、$F'(1/12) = 251/27$、$\lambda = dJ/\Delta E_{\mathrm{site}} \le 1/10$），可将早先的充分谱隙半径（$R=1/4$ 处的 $1/32{,}985{,}348{,}833{,}280$ 与 $\mathrm{gap} \ge \tfrac{383}{480}\Delta E_{\mathrm{site}}$）精确放大 **$2^{32}$ 倍**（追踪议题 `#2771`）：

$$
\frac{|t|}{\Delta E_{\mathrm{site}}}
\;\le\;
\frac{1}{7680}
\quad\Longrightarrow\quad
\operatorname{gap}(H_{\mathrm{wall}})
\;\ge\;
\frac{437}{648}\,\Delta E_{\mathrm{site}}.
$$

在配备物理规范链表示 $\mathcal{U}_{xy} = R_{16}(U_{xy}) \otimes I_2$ 与实耦合 $g \ne 0$ 的有限二分简立方壁上，子格反号消除全部奇次项，二阶项与链无关（每边 $-8/\epsilon$），而所有森林折返四阶词均可规范消去。对每个基本方面元 $P$，枚举全部 $24$ 条有序 CAR 跃迁词得到精确符号计数：前两步相邻的 $(8+, 8-)$ 精确相消，前两步相对的 $(0+, 8-)$（中间能量 $4\epsilon$）全部同号相加，锁定精确的四阶冻结链基态能量（静态零温欧氏有效作用量为 $\beta E_0[U]$）：

$$
E_0[U]
\;=\;
E_{\mathrm{const}}
\;+\;
\frac{1}{8e_0^3}\,\frac{t^4}{|g|^3}\sum_P \operatorname{Re}\operatorname{Tr}_{16} R_{16}(U_P)
\;+\;
O\!\left(\frac{t^6}{|g|^5}\right),
\qquad
C_{\mathrm{plaq}} = -\frac{1}{8e_0^3} \simeq -2.63712724629\times 10^{-17}.
$$

值得注意的是，诱导面元能量系数 $+1/(8e_0^3)$ 严格为**正**，对应威尔逊耦合约定 $-\beta_W\operatorname{Re}\operatorname{Tr}U_P$ 下的*负*贡献 $C_{\mathrm{plaq}} < 0$（已由双副本环玩具的 $256\times 256$ 精确对角化独立校验）。对保持对称性的链背景，唯一有限壁基态因与乘积真空 $\Omega = \bigotimes_x |\Psi_0\rangle_x$ 非正交而严格留在同一单态扇区；对一般冻结链则保持规范协变性并随 $t$ 沿偶局域带隙路径连续延拓（推广至无穷格点须另行指定兼容的 CAR 谱流与无穷冻结链背景）。进一步开启**动态 Kogut–Susskind 电磁规范场**（追踪议题 `#3083`）：对任意保持单点相互作用的连通紧李规范群 $G$（配正双不变 Casimir $C_2$、电场谱隙 $\Delta_{\mathrm{el}} = \tfrac12 g_{\mathrm{YM}}^2 C_2^{\min}(G)$、厄米磁项 $-\beta_B\sum_P\operatorname{Re}\operatorname{Tr}_R(U_P)$，$\dim R \le 16$ 且单链最大面元关联度 $B \le (d-1)^2$，立方壁上 $B \le 4$，记 $\Delta_0 = \min(\Delta E_{\mathrm{site}}, \Delta_{\mathrm{el}})$），八阶支撑块 Kirkwood–Thomas 共轭（$F(1/32) = 11{,}444{,}385/8{,}388{,}608 < 3/2$）结合有限体积 $\ell^1\simeq\ell^2$ 上三角预解式求逆严格证明：只要 $\lambda = \max\{128d|t|,\, 128|t| + 256B|\beta_B|\}/\Delta_0 \le 1/64$，耦合哈密顿量在**完整张量积空间上具有唯一基态**，该基态自动满足高斯定律，归一基态分支沿实参数路径实解析（Riesz 投影局域全纯），且物理扇区具有**体积一致谱隙 $\ge (61/64)\Delta_0$**（在 GUT 归一的 $G_6$ 上，遍及全部容许不可约表示的最小值由纯阿贝尔六荷特征标取到，$C_2^{\min}(G_6) = 3/5$、$\Delta_{\mathrm{el}} = 3g_{\mathrm{YM}}^2/10$；连通性不可或缺，因不连通群 $G = \{I, -I\}$ 在 $t = \beta_B = 0$ 的单环上已有多个零能规范不变和乐态）。在二阶项取负的 Feshbach 舒尔补约定下（谱参数 $E_0^{(0)}$），$\beta_B = 0$ 时作用于电 Haar 真空的四阶四异向面元算符按不可约表示 $r \subset R_{16}$ 精确分辨为 $t^4\sum_r [8(\epsilon + \delta_r/2)^2(\epsilon + 3\delta_r/2)]^{-1}\operatorname{Re}\operatorname{Tr}_r(U_P)$（$\delta_r = \tfrac12 g_{\mathrm{YM}}^2 C_2(r)$），$\delta_r = 0$ 时退回静态系数；而在 Haar 真空标量能期望中，单链 Haar 积分消去全部非平凡表示，仅保留 $G_6$ 平凡单态 $\nu^c$ 的每面元贡献 $t^4/(8\epsilon^3)$。迈向弱耦合（$g_{\mathrm{YM}} \to 0$）与相互作用手征连续极限以及建立粗糙含时链上的动态费米测度符号定理仍属开放问题（OPEN）。

3. **十五外尔单点反例与四维边界反常的精确区分（ARGUED / NUM）**：若不附加半满（$N=15$）或粒子—空穴对称条件，关于「$30$ 模十五外尔单点希尔伯特空间不存在 $G_6 \times \mathbb{Z}_4^X \times SU(2)_{\mathrm{spin}}$ 不变的唯一带隙基态」的普遍单点猜想并不成立：在真空平凡提升下取 $X = i^N$（严格满足费米群关系 $X^2 = (-1)^N$）与 $H_{15} = \mu N$（$\mu > 0$），即直接得到唯一单态基态 $|0\rangle$ 与谱隙 $\mu$。精确外尔特征标环面常数项给出偶占据 $N = 0,2,\dots,30$ 上的联合 $G_6 \times SU(2)_{\mathrm{spin}}$ 单态维数序列为

$$
(1,\, 0,\, 6,\, 14,\, 53,\, 92,\, 181,\, 233,\, 233,\, 181,\, 92,\, 53,\, 14,\, 6,\, 0,\, 1),
$$

而全部奇数占据因自旋中心 $(-1)^N$ 作用均无任何单态（特别地，精确半满 $N=15$ 受自旋中心阻断而无单态，满占 $N=30$ 为 $X=-1$ 的偶宇称单态；若将 $X$ 平移为 $i^5 X$ 则破坏固定宇称约定下的 $X^2 = (-1)^N$）。由此清晰界分了两类命题：上述有限维单点反例属于局域代数构造，而第 7.3.3 节的 $\mathrm{Spin}^{\mathbb{Z}_4}$ 协边反常（单代 $15 \bmod 16$、三代 $45 \equiv 13 \bmod 16$）阻断的是反常 $3+1$ 维手征理论的自主对称平凡带隙边界。

::: {.problem #prob-ou-ch07-chiral-selection title="第二问未解边界：三代唯一选择律与无外置标架的四维相互作用手征理论"}
本章在球壳与四维格点上确立了覆盖全部正黎曼零点的五荷三模谱隙（$\lambda_3 < 8.685 < 9.6 < \lambda_4$）、内禀站点方差分界 $T = 9 + (1-\delta)^2$、五步单纯形三物种重叠核（光滑指数 $-3\operatorname{Pf}(C)$）、四标架对数护隙测度，以及非零的 $\Delta B = \Delta L = 3$ 纯弱十二费米子顶点（$> 2^{-9472}$）。但依原书第一性原理标准，仍有三道根本缺口尚未闭合：

1. **三代唯一性**：全零点共享截断的容许低模数为 $\{1, 3, 7, 15\}$，最宽谱隙选出 $1$，循环字符等重仍同时容许 $3$ 与 $15$；尚未由圆弧几何自身唯一排除 $1$ 与 $15$。
2. **分界的动力学起源**：站点方差最小割 $T$ 仅依赖原球壳边权，但在扩充为正负荷双态站点投影时会坍缩或改变荷二计数；为何物理有效理论恰好读取 $T$（或 $9$）仍属模型假设。
3. **非微扰手征测度的内生护盾**：在无外置四份正交基本希格斯标架的纯规范粗糙路径积分中，如何消除 $(I_{\bar{\mathbf{5}}}, I_{\mathbf{10}}) = (2, 7)$ 留下的中心荷 $2 \pmod 5$ 与电磁 Cartan 荷 $-100$，仍待新的四维相互作用格点方案解答。
:::

::: {.film src="three-light-modes"}
**十九点球壳上，五种超荷各自恰有三个轻模（2 分 46 秒）。** 片中沿极点 $(17, 17, 17)$ 俯视十九点球壳及其 $135$ 条边（青色与品红是两类钟边），在 $\delta = 0$ 时现算五种荷 $q \in \{1, 2, -3, -4, 6\}$ 磁拉普拉斯算子的全部本征值：琥珀色点沿钟环面上一条缠绕路径扫过时，三个青色轻模始终低于 $8.685$，其余十六个始终高于 $9.6$；覆盖整张环面与全部正零点的结论标为区间复算证书（NUM）。坐标轮换把画面转 $120^\circ$ 映回自身，特征标 $1, \omega, \omega^2$ 的三块（大小 $7, 6, 6$）各含一个轻模；绿色标签只给 [@thm-ou-ch07-peter-weyl-orthonormal]。共同低模数 $\{1, 3, 7, 15\}$、零点 #8236、#148341 与 #8359 的两步质量读数、五步重叠核的质量窗与指数均标为证书；站点方差分界 $T = 9 + (1-\delta)^2$ 由屏幕上现算的度数普查读出，把 $T$ 读作物理分界与四份希格斯标架护隙标为论证（紫色），第二问的三道缺口 [@prob-ou-ch07-chiral-selection] 以红色标为开放。
:::

现在我们手上已经握住了三代轻费米子的内部舞台与它的全部非微扰裂纹。但只要把三代放进质量与混合的熔炉，一场更剧烈的风暴立刻迎面扑来：保护三代完美等重的 $\mathbb{Z}_3$ 轮换对称，恰恰是夸克混合与质量层级的死敌。这就是下一章要正面剖开的第三问前半程。
