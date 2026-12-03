# 第十一章 诱导引力、四层热核真空配平与暗能量敏感性 {#sec-ch11-induced-gravity-and-dark-energy}

上一章留下了一个悬念：即便我们允许单纯形雷吉作用作为离散几何的骨架，几何本身也不曾告诉你牛顿常数 $G_N$ 有多大、宇宙学常数 $\Lambda$ 为何落在 $\Lambda G \sim 10^{-122}$ 这根细如发丝的悬崖边缘。物理学家萨哈罗夫（Sakharov）早年提出过一条极具吸引力的思路：**或许引力常数和真空能根本不是裸几何输入，而是所有物质场在弯曲背景上的量子一圈涨落自动“诱导”出来的。**

听起来很美妙，但一旦我们把第二卷已经锁定的三代规范交汇完整重谱放进一圈固有时热核，让算术自己说话，结果会怎样？本章把这把标尺一毫米一毫米地卡紧：先核算仅凭可见重谱会产生多大的牛顿与暗能量缺口，以及它与标定雷吉几何体积尺度的对称困境；再计算如果引入极小耦合隐单态去填补缺口，最少要多少个场、截止漂移到小数点后第几位就会让宇宙学常数翻号；接着构造四层 $(-1, 3, -3, 1)$ 有限正真空配平，看看它如何惊人地逼近 $10^{-122}$、却又怎样在电弱对称破缺的希格斯树势面前骤然撞墙；最后交出第四问的一份诚实总账。

## 11.1 固有时诱导引力与可见重谱的巨大缺口 {#sec-ch11-visible-spectrum-gap}

为了消除一切模糊空间，我们先把一圈固有时（proper-time）诱导引力与四层有限正真空差分的精确数学处方固定下来。

::: {.definition #def-ou-ch11-four-layer-vacuum title="一圈固有时诱导引力、牛顿标定与四层正真空差分"}
记指数积分 $E_j(z) := \int_1^\infty e^{-zt} t^{-j}\,dt$（$j = 1, 2, 3$），取普朗克质量 $M_P = 1.22089\times 10^{19}\,\mathrm{GeV}$ 与无量纲固有时紫外截止 $x := Q^2/M_P^2$，各粒子的无量纲平方质量为 $z_k := m_k^2/M_P^2$。在裸牛顿项与裸宇宙学项均取零的一圈最小曲率耦合处方下，定义平坦真空能量密度 $\rho$、归一牛顿倒数 $K$ 与无量纲视界曲率 $C$ 为

$$
\rho = -\frac{Q^4}{32\pi^2}\sum_k g_k E_3\!\left(\frac{z_k}{x}\right), \qquad K := \frac{G^{-1}}{M_P^2} = \frac{x}{2\pi}\sum_k \alpha_k E_2\!\left(\frac{z_k}{x}\right), \qquad C := \Lambda G = \frac{8\pi\rho/M_P^4}{K^2}.
$$

此处 $g_k$ 为玻色减费米净偏振数；最小耦合牛顿权重 $\alpha_k$ 对实标量、外尔（Weyl）费米子、狄拉克（Dirac）费米子、含鬼无质量规范矢量及有质量普罗卡（Proca）矢量依次取 $1/6, 1/6, 1/3, -2/3, -1/2$。牛顿标定条件记作 $K = 1$，观测目标记作 $c = 10^{-122}$。

给定轻质量标度 $\mu = v^2/M$（$v = 246.22\,\mathrm{GeV}$，$M$ 为重谱质量）与正整数偏振倍数 $D$，**四层正真空差分**在等距平方质量 $(0, \mu^2, 2\mu^2, 3\mu^2)$ 上配置净偏振权重 $D(-1, 3, -3, 1)$。该权重向量唯一（至常数倍）令第 $0, 1, 2$ 阶质量平方矩同时归零，其热迹为 $-D(1 - e^{-at})^3$（$a := \mu^2/M_P^2$），产生处处为正的有限真空读数

$$
V_{\mathrm{4L}} := \frac{8\pi\rho_{\mathrm{4L}}}{M_P^4} = \frac{D a^2}{4\pi}\,I\!\left(\frac{a}{x}\right), \qquad I(y) := \int_y^\infty \frac{(1 - e^{-t})^3}{t^3}\,dt, \qquad I(0) = \frac{9\ln 3 - 12\ln 2}{2}.
$$

:::

::: {.viz src="curvature-and-vacuum" preset="vacuum-stencil" height="500"}
令 $D=1$，调节无量纲热时间 $at$，比较四个有符号的热迹项与它们的和 $-(1-e^{-at})^3$。 [观看本章影片](ch11-04-gravity-balance-sheet.md#watch-four-layer-vacuum)。
:::

第五章给出的母群谱同时固定了带电物质质量和重向量质量。将它代入本节的核函数，可以分别检验牛顿标定、曲率目标和截止稳定性。完整的谱计数与质量构造见[母群谱标定算例](ch11-parent-spectrum-calibration.md)。

先用 [@def-ou-ch11-four-layer-vacuum] 直接检验前几卷已经推出的**可见重谱**本身：取电弱对称原点，计入无质量三代标准模型轻外尔费米子、一个轻希格斯复双重态与 $12$ 个规范矢量（轻层净偏振 $24 + 4 - 90 = -62$），加上五种荷各 $16$ 个重狄拉克多重态（按荷 $1, 4, 2, 3, 6$ 的纯狄拉克单层偏振权依次为 $-24, -12, -12, -8, -4$；其中荷 $3$ 狄拉克双重态与 $16$ 个同质量重复标量双重态的 $+4$ 合并后同质量门槛净权为 $-4$，而 $19$ 双重态变体再多计 $3$ 个重标量双重态）及 $18$ 个中性重矢量层（每层 $12$ 个普罗卡矢量、净偏振 $+36$；$16$ 标量基线合计 $1{,}790$ 个可见实偏振、净偏振 $g = -310$），中心奇质量为 $\kappa h$、中心偶质量为 $R\kappa h$。

按质量由轻到重累加净偏振，为什么可见谱永远逃不脱巨大的正真空能？直觉极其清楚：因为带负权的费米子层总是先于带正权的中性重矢量开启，在全相位顺序统计量包络下，从最轻到最重的每一个完整质量前缀都留有严格负的偏振亏量 $-d$。用有限分部求和配合 $E_3(0) = 1/2$ 立得 $\rho \ge d Q^4/(64\pi^2)$；再以 $E_2 \le 1$ 封住正牛顿项并保留 $12$ 个无质量规范矢量的负贡献（$-8$），即得 $K \le b Q^2/(2\pi)$。只要诱导牛顿常数为正（$K > 0$），无量纲曲率必然服从 $\Lambda G \ge \pi d/(2b^2)$——该界对**所有共同质量单位、全部双钟相位及任意有限四阶矩的正归一截止混合**一致成立（[可见重谱诱导引力证书](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-chiral-induced-gravity-vacuum.py)）：

| 中心偶质量倍率 $R$ | 重标量双重态数 | 全前缀最小偏振亏量 $d$ | $\Lambda G$ 严格下界（任意 $G > 0$） |
| :---: | :---: | :---: | :---: |
| $R \ge 4$ | $16$ | $46$ | $0.0087576$ |
| $R \ge 4$ | $19$ | $34$ | $0.0061971$ |
| $R \ge 16$ | $16$ | $62$ | $0.0118037$ |
| $R \ge 16$ | $19$ | $50$ | $0.0091134$ |

特别地，在三代规范交汇的基准配置（$16$ 重标量、$R = 32$、钟弦 $d = 724$、$\kappa = \bar{M}_P/724^2$）下，任意双钟相位与任意使 $G > 0$ 的截止都有 **$\Lambda G > 0.01180$**，与目标 $10^{-122}$ 相隔至少 $119$ 个数量级！进一步包住 $K/(R\kappa)^2$ 沿正截止轴的唯一极大点，精确证得 $\frac{G^{-1}}{M_P^2} < 6.688\times 10^{-6} \quad (\text{19 重标量时 } < 7.369\times 10^{-6})$。早期两档矢量状交汇谱的诱导牛顿倒数不足观测值的 $1.591\times 10^{-11}$。

有效引力系数取决于微观谱和裸项。对第 $11485$ 至 $11490$ 枚实际黎曼零点，取规范检验所用的同一希格斯化 $SU(5)\times SU(10)$ 锁定桥谱，计入匹配的基本表示希格斯多重态，并沿用上述最小曲率耦合的带符号一圈处方。将裸爱因斯坦项、裸体积项和树级真空偏置置零后，给牛顿矩和真空矩共用任意归一化的正硬截止混合，只要所得系数有限且诱导牛顿项匹配实测 $G$，就有 $\Lambda G<-47.67631$。在每枚零点上，只有将全部权重集中在原来的单一匹配截止处，才能使 $\Lambda G$ 取到最大值。 [单截止谱与区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/8a5804de60e7dc26277c3913c9654073b1be9847/experiments/ch39-omega-research/standalone/ch39-locking-gravity-supertrace/README.md) · [截止混合的锐界证明](https://github.com/the-omega-institute/trureturing-experiments/blob/463fbc72bd77337bfe6e10a98a7b35d2c4b36620/experiments/ch39-omega-research/standalone/ch39-locking-gravity-supertrace/cutoff-mixtures.md) 放宽质量取值后，还可用最重带电阈值衡量截止的分辨能力。记 $m_c$ 为带标准模型荷的最大质量。在每个固定谱上，允许质量变化，只须保留锁定模型的带符号场计数、$299$ 个实标量自由度及其平方质量之和 $1506v^2$、$m_c^2\ge12v^2$，以及至少 $198$ 个质量不超过 $m_c$ 的带超荷矢量偏振。裸项和绝对树级真空能仍置零时，任意使系数有限、$G>0$ 的共用正截止混合若给出非负的局域宇宙学系数，就必须满足 $\mathbb{E}[e^{-m_c^2/Q^2}]<0.351581$，低于单一截止 $Q=m_c$ 的响应 $e^{-1}\approx0.367879$。这个平均响应是最重带电块的一圈核对所有 $\log Q^2$ 同步位移的斜率。完整的规范交汇还要计入各块的群论权重和微观匹配项。 [平均阈值界的书面证明](https://github.com/the-omega-institute/trureturing-experiments/blob/6be7e2c2b92400e8076ec07e8982b434d77cad57/experiments/ch39-omega-research/standalone/ch39-averaged-charged-resolution/README.md#global-supporting-lines) · [定向区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/6be7e2c2b92400e8076ec07e8982b434d77cad57/experiments/ch39-omega-research/standalone/ch39-averaged-charged-resolution/certificate.txt)

在自由、最小曲率耦合的重狄拉克模型中，把表示 $R$ 的平方质量移动 $\sigma+\eta\Xi_R$，其中 $\sigma$ 是普适位移，$\Xi_R=2Y_R^2-5C_2(R)/12$ 由超荷与色二次卡西米尔决定。将 $(Q,u^c,d^c,L,e^c)$ 的规范极化按 $(-3,1,-1,1,2)$ 加权，再把三个高度的结果作带符号组合。在同一有限固有时带内，这个组合对欧氏动量平方的零动量斜率等于归一化曲率响应的 $1/30$。后者等于 $6\pi$ 乘以牛顿项在零源处对 $\sigma,\eta$ 的混合导数的加权和，两边使用相同的三高度权。十九站壳在极点有五条固定闭路，能读出这五个源值。每条闭路的相位在整个高度区间内固定。对荷 $q=6Y_R$ 的读数 $2-2\operatorname{Re}(U^q)$ 作有理加权，其中 $U$ 是荷一闭路相位。一组单位根相位的实现最长走 120 条原边，五个权的绝对值之和仅为 $23/24$。其他站沿辐边往返极点，就可把同一源逐站对角施加，每条闭路多走两步。放开单位根限制，极点处五条四步闭路也能精确实现同一源。若每条完整闭路的读数误差可在 $[-\varepsilon,\varepsilon]$ 内独立变化，则极点处任何仅用至多四步静态闭路的此类有理加权实现，其最坏输出误差都超过 $6.38\times10^{13}\varepsilon$（$\varepsilon>0$）。由原物质作用选出这些闭路耦合及其系数，仍是开放问题。 [共用质量源的曲率与规范响应](https://github.com/the-omega-institute/trureturing-experiments/blob/66bb702a7e8dbe4f567fb3fb586cd992e4d614bc/experiments/ch39-omega-research/replay/ch39-three-height-polarization-sign.py) · [五条有限阶闭路](https://github.com/the-omega-institute/trureturing-experiments/blob/3e6b9647b48f7e9fe1816c14366be08e8318b986/experiments/ch39-omega-research/replay/ch39-shell-casimir-mass-source.py) · [四步读数的误差下界](https://github.com/the-omega-institute/trureturing-experiments/blob/a935af5b4bdb45ad384c4b72795af005ab454088/experiments/ch39-omega-research/replay/ch39-four-step-casimir-source.py)

这五个质量系数也可由同一对背景确定。在完整规范群的 $SU(5)$ 嵌入中，超荷生成元 $6Y=\operatorname{diag}(-2,-2,-2,3,3)$ 的基本五维平方迹为 30。取整数无迹色对角生成元的等权混合，使其平均五维平方迹同为 30。将各表示的迹除以维数后，色三重态及反三重态的色二次矩均为 10，色单态的为零。因此对这五个场，$\Xi_R=(q^2-10\,\mathbf{1}_{\mathrm{colored}})/18$。取原壳一条四步静态闭路的相位，在两种背景中对其重复绕行的归一化角色的实部作同一有理加权，便能精确读出此二次矩差。选取等平方迹背景、将角色差耦合到平方质量并确定耦合强度，仍需原物质作用给出。 [等平方迹背景与有理角色读数](https://github.com/the-omega-institute/trureturing-experiments/blob/1883bb7330e1f3b01b44d8ed1693bde990a93f04/experiments/ch39-omega-research/replay/ch39-equal-index-color-source.py)

若在这条四步闭路上同时打开超荷与色背景，还能区分色权 $+k$ 和 $-k$。在十二阶色迹锐界固定六个绝对频率的平均占据数后，对单代十五态取不除以维数的角色实部。五个选定绕数的迹均值与色生成元无迹条件一起，恰好确定各频率的平均占据差 $d_k=\mathbb E(N_k-N_{-k})$。四个固定的线性均值总会留下歧义。取共同裸平方质量为 1、欧氏动量平方为 1 及自由一圈最小电磁顶角，三个参考零点各自的前一个正零点（编号 2,346,291、2,346,311、4,000,010）给出的电磁响应组合就是这五个均值的仿射函数。可由同一组读数分别计算十九站谱和删行十六重谱的预测。 [混合实迹与三高度电磁读数](https://github.com/the-omega-institute/trureturing-experiments/blob/31dbb0b6385ebd7ab2c67496e66498820c511e39/experiments/ch39-omega-research/replay/ch39-mixed-color-windings.py)

若只固定裸平方迹，高阶迹就能检验制备的选择。取原壳十九站与 135 条边的关联矩阵，在站与边上放置高斯 Grassmann 场，并对前十四枚正黎曼零点等权平均。对每个共同裸平方质量 $M>0$，在所有无迹整数色三元组的概率分布中固定平均平方迹 $s=\mathbb E\sum_i k_i^2$。当 $24\le s\le122$ 时，使费米子对数行列式均值最大的分布唯一（各三元组内可置换）。它以概率 $(s-24)/98$ 取 $(-9,4,5)$，其余概率取 $(-2,-2,4)$。两型的平方范数分别为 122 和 24，所得整代四阶色迹为 $292s-5856$。在账本值 $s=30$ 处，两型的概率依次为 $3/49$ 与 $46/49$，四阶色迹为 2904，而整代整数超荷的四阶迹为 2280。在 $M=1$、$s=30$ 时，从十四枚零点等权分布到最优解首次可能并列的最小总变差距离约为 $0.01976033$。从第二枚零点向第四枚转移两个百分点的概率后，唯一最优制备按 $16:3$ 混合 $(-2,-2,4)$ 与 $(-6,1,5)$，四阶色迹降为 2184。这里的 $M$ 用于选取色制备，计算物质响应时还需指定读出所用的质量。 [费米子行列式与四阶色迹](https://github.com/the-omega-institute/trureturing-experiments/blob/9e4b9ce61ac266780a68a28f3386f3cce23cd1a1/experiments/ch39-omega-research/replay/ch39-bare-color-fermion.py) · [全正质量上的色制备](https://github.com/the-omega-institute/trureturing-experiments/blob/78ab1156941f8a389ce7cc3376c3cb7c78e791d4/experiments/ch39-omega-research/replay/ch39-bare-fermion-positive-mass.py) · [零点权重的稳定半径](https://github.com/the-omega-institute/trureturing-experiments/blob/1a8c87384230ce76fa724cfae9d70804d1ec2466/experiments/ch39-omega-research/replay/ch39-bare-zero-weight-transition.py)

原壳的热平衡能否选出这十四枚零点？给前 $N$ 枚正黎曼零点相同的计数权。在每个高度 $h_j$ 上，取原十九站磁拉普拉斯在荷 $q\in\{0,1,-4,2,-3,6\}$ 下的热迹 $\operatorname{Tr}e^{-tL_q(h_j)}$。用各高度共用的非负权混合荷与逆温度 $t\ge0$，再对各高度归一化。在所有 $N\ge36$ 的前缀与这些热混合中，前十四枚的总占据概率最大约为 45.28133%。只有恰取前 36 枚、单取荷 2 并集中在唯一的热时间 $t\approx3.40584$ 时才达到这个值。若 $14\le N\le35$，荷 2 在第十四枚的基态能量严格低于该前缀的其余各枚，单取此荷并降温，就能使第十四枚自身的占据概率趋于 1。原作用怎样选出前十四枚并赋予等权，仍待解释。 [零点热占据的谱证书](https://github.com/the-omega-institute/trureturing-experiments/blob/fe9c4139476514c9361752a06b097e65c009747f/experiments/ch39-omega-research/replay/ch39-fourteen-thermal-occupation.py) · [热占据最大值与取等条件](https://github.com/the-omega-institute/trureturing-experiments/blob/c769c557c681b714cede5abd38a5e5da5b8aa928/experiments/ch39-omega-research/replay/ch39-fourteen-thermal-maximum.py)

把截止推向无穷，首先要问所有正零点上的权重能否求和。在裸平方质量为 1 的单代费米模型中，取前 $N$ 枚零点等权计数，按逐站颜色约束投影后的费米迹赋权。只要色型先验在各高度共用，即使随 $N$ 重新选定，任一固定有限零点集的占据仍随 $N\to\infty$ 趋于零。[有限截止占据界](https://github.com/the-omega-institute/trureturing-experiments/blob/e5e981a62a1b2828bc5be73da7ab4a30b9fe6494/experiments/ch39-omega-research/replay/ch39-canonical-height-cutoff.py#L12)

三条极点辐边提供了另一种制备。原十九站壳在高度 $h$ 将这三条边的电导从 1 减为 $1-\delta_h$，其中 $\delta_h=(23/25)2^{-20}/(h^2+\alpha)$，$\alpha=30+1/4+2/15$。在边关联物质作用中取两份完整世代，共同裸平方质量为 $M>0$。每份选一个无迹整数色三元组，两组三元组的平方范数之和取 60，按两份的次序及各自不同的颜色排列计重。在同一高度、同一色型下，取三十个物质分量的行列式乘积，以满电导的值减去三条边按原图软化后的值，作为这一设置的权重。对边集展开行列式乘积，含软边共 $k$ 次的项在差值中留下因子 $1-(1-\delta_h)^k$。各项系数非负，含软边的项给出严格正的响应。固定 $M$ 时，所有设置的总响应以一个与高度无关的常数乘 $\delta_h$ 为上界，因而可在全部正零点上归一化。[软辐边行列式差与全谱尾界](https://github.com/the-omega-institute/trureturing-experiments/blob/d0ce7289633623ca7aef40c48e3b741918b4b11a/experiments/ch39-omega-research/replay/ch39-soft-spoke-height-law.py#L13)

按重数计正零点高度，令 $S_\alpha=\sum_{h>0}(h^2+\alpha)^{-1}$。经典黎曼猜想的临界线结论与完成函数 $\xi$ 的对称乘积给出 $S_\alpha=\xi'(1/2+\sqrt\alpha)/(2\sqrt\alpha\,\xi(1/2+\sqrt\alpha))$。当 $M\to\infty$，归一化的高度分布依总变差收敛到 $1/[S_\alpha(h^2+\alpha)]$，前十四枚的总占据趋于 **62.3421852361%**。

这一行列式差记录两份中至少一份发生软边删除。固定高度及色型，若两份探针独立标记删除，实验也可以只记录两份均有删除的事件。将色型求和后，随裸平方质量 $M$ 从零增大，两种读数的最高占据都依次从第 3 枚移到第 2 枚，再到第 1 枚。前一读数的两次换位约在 $M=1.80268,3.56721$，后一读数约在 $M=1.00623,1.88434$。每个临界质量上恰有相邻的两枚并列。因此在同一 $M=3/2$，记录至少一份删除时第 3 枚最可能，要求两份均有删除时第 2 枚最可能。[全正质量的众数与换位证书](https://github.com/the-omega-institute/trureturing-experiments/blob/2bbb2b67b122de27d3ba0ada4204790af5ee4e53/experiments/ch39-omega-research/replay/ch39-soft-spoke-mass-modes.py#L97) **手工推导。** 双删除制备能否驱动单位尺度的钟？保留上述色迹条件，只调辐边的平滑尺度 $\sqrt\alpha$（$\alpha\ge0$）。由经典黎曼猜想的临界线结论，每个正零点的谱变量为 $X=-(\rho-1/2)^2=h^2>0$，按重数计。每条软化的辐边使一代十五个块中每块的迹减少 $2\delta_h$，故每份行列式差的首项为 $90\delta_h M^{284}$。提出 $\delta_h$ 后，低次系数一致有界。将两份差相乘，对色型求和并按高度归一，得到极限律 $p_\alpha(h)\propto(X+\alpha)^{-2}$，总变差误差对所有 $\alpha\ge0$ 一致为 $O(M^{-1})$。本检验固定钟尺度 $A=1$，取比较律 $q(h)\propto X^{-1}$，第 $j$ 拍读 $f_j(X)=(1+\operatorname{Re}((h+ij)/(h-ij)))/2=X/(X+j^2)$。记 $R_j=\mathbb E_{p_\alpha}f_j$、$T_j=\mathbb E_q f_j$。令 $U=(X+\alpha)^{-1}$，《OMEGA 数学》§7.1.1 的有限逆取实系数一次项，乘回即得 $(X+\alpha+s)(U-U^2s)=1-U^2s^2$。正的最小高度与 $\sum_h X^{-1}<\infty$ 允许对归一化谱和逐项求导，得 $R_1'=-2\operatorname{Cov}_{p_\alpha}(f_1,U)>0$，因为 $f_1$ 严格递增而 $U$ 严格递减。$\alpha=0$ 时，递减的密度比 $p_{\alpha=0}/q$ 使 $R_1<T_1$。随 $\alpha$ 增大，$\sum_h[\alpha/(X+\alpha)]^2$ 趋于无穷，任一有界高度段的概率趋零，故 $R_1\to1$。因此恰有一个 $\alpha_*>0$ 使命中第一拍。此时差密度 $L=p_{\alpha_*}/q-1=cX/(X+\alpha_*)^2-1$ 在 $q$ 下均值为零且高尾为负，故有两个正根，符号依次为负、正、负。对 $j>1$，$f_j=u/[j^2-(j^2-1)u]$ 是 $u=f_1(X)$ 的严格凸函数。取经过两根对应读数的割线 $\ell$。由 $\mathbb E_qL=\mathbb E_q(Lu)=0$，得 $R_j(\alpha_*)-T_j=\mathbb E_q[L(f_j-\ell)]<0$，因为乘积处处非正且高尾严格为负。极限第一拍的严格单调性和一致误差界把有限 $M$ 下任何第一拍标定点限制在 $\alpha_*$ 附近。$M$ 充分大时，该邻域的第二拍缺口大于误差，两拍无法同时命中。放开 $A$ 后的联合标定仍待检验。原作用仍须确定物质探针、色迹条件、可观测的删除事件及平滑尺度，并判定同一高度律能否满足全书四个统一问题。 [冻结的临界线结论](https://github.com/the-omega-institute/trureturing/blob/d798b913861da6f254d6bff7ae8d04c1cb67746b/D5/S3/Zeros/GRH.lean#L18) · [《OMEGA 数学》§7.1.1 的有限逆](https://github.com/the-omega-institute/trureturing-books/blob/e1e51213eac7b5e8758e4da7b1ed97dcd88f4a49/books/omega-math/zh/ch07-second-order-jet-calculus.md#L31)

在任一正零点高度 $h$，改变探针的裸平方质量时固定三条辐边电导 $T_i$ 的联合概率律。两份探针共用每次抽到的电导，给定电导和色型后独立记录删除。对颜色设置取平均后，若能标定两种响应的绝对权重，由“至少一份删除”权重中 $M^{569},M^{568}$ 的系数和“两份均有删除”权重中 $M^{568}$ 的系数，就能精确求出总均方偏离 $\mathbb{E}\sum_{i=1}^3(T_i-(1-\delta_h))^2$。若逐边均值未知，可以从原制备出发，在每个高度以同一概率 $0<p<1$ 混入三条边全为满电导的样本。这些样本的两种删除响应都为零，故归一化后的两种零点分布都与原来相同，尽管总均方偏离已经为正。[绝对响应的三个质量系数](https://github.com/the-omega-institute/trureturing-experiments/blob/a7068c15e34cefeb93712d5820ff9119b0b566b8/experiments/ch39-omega-research/replay/ch39-soft-spoke-color-summed-variance.py#L13)

两只钟也可以由同一个黎曼零点的高度驱动。只取单位模的边相位，在十九站壳的所有简单三角环与四边环上，荷 1 至 11 共产生 84 个非零复谐波（共轭成对计一次）。要用同一组零点概率把各环的这些分量同时平均为零，最高零点编号至少须为 275。一个整系数三角多项式在前 274 枚正零点处取值全为正，而谐波全消去时它的均值应为零。加入第 275 枚后，Arb 区间求解验证了一个精确解，在其中 169 枚零点上赋予严格正权。这里的概率按消去条件选取，其动力学来源仍待解释。 [实际零点上的短环相位平均](https://github.com/the-omega-institute/trureturing-experiments/blob/d5bc784991cf5f55692789b784c713e7102a30c3/experiments/ch39-omega-research/replay/ch39-actual-clock-face-cutoff.py)

若按原十九站磁拉普拉斯 $L_q$ 逐边传播，一步取 $P_q=I-L_q/36$，在同一制备下用两绕返回减去一绕返回并合计所有起点，得到 $D_k=\operatorname{Tr}(P_2^k-P_1^k)$。荷一目标要求负号，而 $D_0=D_1=D_2=0$，从第三至第十一步即使任意选取两钟相位也始终为正。首次能取负的是第十二步，第 396 个正零点就给出一例。在证书所列的另六个零点高度上，任意非负混合高度、热时间或传播步数，即使各高度分别选权，也达不到所需负号。在其中第 2,346,228 个零点，即便按任意经典概率选择起点，仍得不到负号。若预先按选定的概率和相对正负号制备实两站叠加态的混合，一步传播即可得到五场目标方向的同一个正倍数。原作用仍须选出这些制备权。 [全相位步数界与六高度全时核验](https://github.com/the-omega-institute/trureturing-experiments/blob/6f7a975ec769527cc54aa000ce29b06d06a52102/experiments/ch39-omega-research/replay/ch39-native-winding-heat-order.py) · [单站概率与两站干涉](https://github.com/the-omega-institute/trureturing-experiments/blob/6a73fcb699e6399e04aae3333d05cbb55a9fd01c/experiments/ch39-omega-research/replay/ch39-native-winding-preparation.py)

同样巨大的数量级鸿沟也出现在几何一侧。回到[第十章](ch10-regge-gravity-and-spin2.md)带有局部形状界 $\chi_\sigma \ge 1/16$ 的四维连续平方边长雷吉模型，取六个牛顿匹配零点共用的刚度区间 $\lambda \in [30484476, 30484477]$，并以宇宙学体积系数 $L_*$ 将平均四体积锚定在平直参考体积 $V_b = n/\sqrt{5}$。对整体缩放 $q \mapsto s q$ 在 $s = 1$ 求导给出精确的尺度恒等式 $2L_*\mathbb{E}V = M + \xi\lambda\tau\mathbb{E}S$（$M = 15n$ 为边数），配合大偏差下界把 $L_*/\lambda$ 严格夹在 $(1/50, 600)$ 之内。按牛顿标定 $M_P^2 a_{\mathrm{lat}}^2 = 8\pi\lambda$ 恢复物理单位后，裸宇宙学系数满足（[微观体积系数证书](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-cosmological-volume-scale.py)）

$$
\Lambda_{\mathrm{bare}}\ell_P^2 = \frac{L_*}{8\pi\lambda^2} > 2.6\times 10^{-11}.
$$

即便不看裸系数，而是把每张三角面的有符号雷吉曲率逐块求和再按物理体积平均，由同一尺度恒等式 $\xi\tau\mathbb{E}S/(2\mathbb{E}V) = L_*/\lambda - 15\sqrt{5}/(2\lambda)$ 立得：其迹曲率期望在任意网格划分下仍严格满足 $\xi\ell_P^2\langle R/4\rangle_{\mathrm{vol}} > 2.6\times 10^{-11}$（固定平直总体积时，高曲率块以高于 $1 - 2^{-410000n}$ 的概率占据超过 $2^{-31}$ 的块数与体积分数，见[分块曲率证书](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-block-curvature.py)）。无论走纯可见重谱的一圈诱导，还是走标定雷吉体积的直接粗化，都与 $10^{-122}$ 相隔超过一百个数量级。

<a id="ou-critical-regge-volume-sectors"></a>让希格斯双重态沿八层格的高度方向绕一圈，回到原值还是变号，会改变体积积分能否归一化。在这个四维有限雷吉模型中，形状限于狭窄的非退化区域，整体尺度取遍所有正值。采用恒等联络，若曲率系数与破缺凝聚的耦合恰好抵消（$\beta=\xi v_*^2$，$v_*$ 为真空模长），则当体积系数 $\Gamma$ 从上方趋近临界值 $\Gamma_c$ 时，平均四体积按 $1/(\Gamma-\Gamma_c)$ 发散，在 $\Gamma_c$ 处配分函数也发散。改用沿高度绕一圈为 $-I_2$、其余周期为恒等的固定平坦联络，双重态绕回时变号，逐单纯形仿射插值因此必须付出严格正的平均势能代价。可归一化的阈值随之降到 $\Gamma_c$ 以下。在原临界值处，对任意固定的曲率与铰链耦合，配分函数和各非负整数阶体积矩都有限。一般曲率耦合在新阈值处的行为，以及主作用如何给不同联络赋权并确定净真空能，仍待求解。 [恒等联络的临界体积分布](https://github.com/the-omega-institute/trureturing-experiments/blob/b9f21753ddf70dd0648a367f304ef380bd898d38/experiments/ch39-omega-research/replay/%E6%9B%B2%E7%8E%87%E4%B8%8E%E5%87%9D%E8%81%9A%E7%B2%BE%E7%A1%AE%E6%8A%B5%E6%B6%88%E6%97%B6%E4%B8%B4%E7%95%8C%E5%87%80%E4%BD%93%E7%A7%AF%E6%9C%8D%E4%BB%8EGamma%E6%9E%81%E9%99%90.md) · [反周期输运的势能代价与阈值](https://github.com/the-omega-institute/trureturing-experiments/blob/576a58c3a236509e6a9ff4134e2508b2a5e0efa1/experiments/ch39-omega-research/replay/%E5%8F%8D%E5%91%A8%E6%9C%9F%E8%A7%84%E8%8C%83%E8%BE%93%E8%BF%90%E4%BD%BF%E5%85%AB%E5%B1%82%E6%A0%BC%E7%9A%84%E5%B8%8C%E6%A0%BC%E6%96%AF%E4%BD%93%E7%A7%AF%E9%98%88%E5%80%BC%E4%B8%A5%E6%A0%BC%E4%B8%8B%E9%99%8D.md)[完整周期符号分类与证明](appendix-a-regge-stability.md#ou-regge-central-period-signs)

若用场值网格近似上述连续积分，怎样放置网格也会影响读数。取恒等联络、$\beta=\xi=0$、$\Gamma=\Gamma_c$，把每站四个归一化实希格斯分量限制在 $[-2,2]^4$，总体积截在 $V\le B$。设网格间距为 $1/n$，用事件 $V\le tB$ 比较两种加密方式，取 $t=(4095/4096)^4$，两者均固定 $B/n^4=7680/(\Gamma_c t)$。网格原点固定时，若 $n$ 依次取从 3 开始的连续奇素数之积，事件概率趋近 $2.35\%$。若 $n$ 依次取二的幂，概率下极限超过 $1-10^{-500}$，比前者的极限高出逾 $97.64$ 个百分点。若各站在一个网格单元内独立、均匀地平移原点，先对未归一的权重作平均，再取概率比，则每个有限 $n,B$ 都精确给出同一场盒内的连续场概率。 [场网格分母、逐站偏移与临界体积概率](https://github.com/the-omega-institute/trureturing-experiments/blob/2582ad9cff34daf82845fe4576c988fb97ebdd68/experiments/ch39-omega-research/replay/%E4%B8%B4%E7%95%8C%E4%BD%93%E7%A7%AF%E8%AF%BB%E6%95%B0%E5%8F%96%E5%86%B3%E4%BA%8E%E5%B8%8C%E6%A0%BC%E6%96%AF%E7%BD%91%E6%A0%BC%E7%9A%84%E5%88%86%E6%AF%8D%E4%B8%8E%E7%AB%99%E7%82%B9%E7%9B%B8%E5%85%B3%E6%80%A7.md)

临界体积分布也取决于怎样积分联络。仍取八层周期格、紧非退化形状域、$\Gamma=\Gamma_c$ 和 $\beta=\xi=0$，将全部 $7680$ 条边上的 $SU(2)$ 联络按独立的归一 Haar 测度积分。在每个四单纯形上轮流以五个顶点为锚，从其余各顶点沿直连边把场平行输运至锚点，再平均这五种仿射希格斯作用。此时即使撤去体积截止，配分函数仍有限。把真空半径归一为 $1$。在上述场盒内取未平移的网格 $(1/n)\mathbb Z^4$，它含有精确的单位壳。保留各半径的全部壳重数并对方向作 Haar 平均。对任意固定 $n$ 和 $s\ge0$，归一后的体积矩 $\mathbb E(V^s)$ 有限当且仅当 $s<1920$。连续场在每个站还要积分真空半径附近的径向涨落，矩有限的条件变为 $s<2176$。 [逐边 Haar 联络下的临界体积尾](https://github.com/the-omega-institute/trureturing-experiments/blob/f91519f3e07372d3ef1618f0b08137380ae110c1/experiments/ch39-omega-research/replay/%E9%80%90%E8%BE%B9Haar%E8%81%94%E7%BB%9C%E4%B8%8B%E4%B8%B4%E7%95%8C%E4%BD%93%E7%A7%AF%E7%9A%84%E5%B0%BE%E4%B8%8E%E5%9C%BA%E7%BD%91%E6%A0%BC.md)

## 11.2 隐扇区最少实单态计数、固定截止凸障碍与极端紫外敏感性 {#sec-ch11-hidden-singlets-sensitivity}

既然仅靠可见重谱（净偏振总和 $\operatorname{Str} 1 = -310$）缺口太大，最自然的补救便是只向电弱规范中性扇区添加最小耦合的**实规范单态标量**，并问一个纯数学问题：在零点候选 #11661、#11934 与 #12207 的 $16$ 重标量规范谱（$R = 32$、$d = 724$）上，同时匹配 $G^{-1} = M_P^2$ 与 $\Lambda G = 10^{-122}$，最少需要多少份实单态？这种匹配又有多脆弱？

### 11.2.1 最少 $311$ 份实单态与固定截止的严格凸障碍 {#sec-ch11-singlet-counts-convexity}

先看场数下界。若新增最小耦合实单态数不超过 $310$ 份（允许质量各不相同，甚至允许归一化正截止混合），利用 $0 \le E_3(v) - \tfrac{1}{2} + v \le 2v^{3/2}$ 放缩可见质量平方矩，牛顿标定必然强迫 $\Lambda G > 1.5\times 10^{-7}$。一旦达到 **$311$ 份**，等质量单态即可在 $Q/M_P \approx 0.42929$、$M_s/M_P \approx 0.017260$（$u = M_s^2/Q^2 \approx 0.00161647$）同时命中两项目标；但沿牛顿曲线从 $\Lambda G = 0$ 移动到 $\Lambda G = 10^{-122}$，平方质量比 $u$ 只需微调 $\Delta u \in (1.2030, 1.2031)\times 10^{-122}$——彻头彻尾的 $122$ 位精细微调（[最少实单态证书](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-chiral-minimal-neutral-gravity.py)）。

若进一步把紫外截止固定在某个指定值 $x = Q^2/M_P^2$，把可见谱移项即定出隐单态所需的两个热核矩 $S = \sum E_3(u_i)$ 与 $T = \sum E_2(u_i)$。因为 $E_2(u)/E_3(u)$ 严格单调落在 $(1, 2]$ 且映射 $f(t) = E_2(E_3^{-1}(t))$ 严格凸，任何有限隐单态谱存在的前提是 $1 < T/S \le 2$。由此立即把两个最自然的普朗克截止——**$Q = M_P$** 与 **$Q = \bar{M}_P = M_P/\sqrt{8\pi}$**——彻底排除，并精准定出可行窗口内的场数跳升（[固定截止矩条件证书](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-chiral-fixed-cutoff-singlets.py)）：

| 固有时紫外截止 $Q$ | 热核矩比 $T/S$ 或连续下界（#11661 / #11934 / #12207） | 同时匹配 $G_N$ 与 $\Lambda G = 10^{-122}$ 的最少实单态数 |
| --- | --- | :---: |
| $Q = M_P$ | $T/S \approx 0.907722 < 1$ | 无解（任意数目均不可能） |
| $Q = \bar{M}_P = M_P/\sqrt{8\pi}$ | $T/S \approx 6.77698 > 2$ | 无解（任意数目均不可能） |
| $Q = M_P/2$ | 连续下界 $435.33928$ / $435.33952$ / $435.33926$ | **$436$** |
| $Q = M_P/\sqrt{2}$ | 连续下界 $77{,}665.194$ / $77{,}665.679$ / $77{,}665.161$ | **$77{,}666$** |
| 自由优化截止（$Q \approx 0.42929\,M_P$） | $\operatorname{Str} 1_{\mathrm{vis}} = -310$ | **$311$**（等质量可取到） |

### 11.2.2 共用截止反向移动律、$4.22\times 10^{-120}$ 紫外悬崖与三锚格拉姆恒等式 {#sec-ch11-uv-cliff-gram}

现在考察跨零点共享截止与紫外稳定性。若让 #11661、#11934、#12207 共用同一个引力截止（必要条件 $x > 0.18$），按 $12207 \to 11661 \to 11934$ 排序，所需隐矩满足 $\Delta S > 0$（相邻 $x\Delta S > 9.07\times 10^{-8},\; 1.36\times 10^{-6}$）而 $\Delta T < 0$（相邻 $\Delta K_{\mathrm{vis}} > 1.48\times 10^{-8},\; 2.13\times 10^{-7}$）。由于 $E_3$ 与 $E_2$ 同向递减，**至少有两个隐单态必须沿相反方向改变质量**。这一界限是尖锐的：取共同截止 $Q = 3M_P/7$，可以把 $311$ 个单态中的 **$309$ 个固定在共同质量 $Q/32$**，仅调动余下 $2$ 个即可逐枚精确配平。

在电弱真空取第 $2\,306\,888\,100\,085$ 枚正零点及其左右邻点，固定重标量门户强度为 $0.42995401872$，符号由各壳的三循环决定。在 $0<Q^2/M_P^2\leq1$ 内自由选取五个截止位置，一组归一化的有符号权重就能在三处同时满足牛顿项 $K=1$ 和真空项 $W=8\pi\rho/M_P^4=10^{-122}$。用 $b$ 记负权绝对值之和，这个五点解的 $b\simeq1.797\times10^7$。若把代价限制在接近最低值的 $b\leq1\,308\,843.19305$，每组解都必须在六个互不相交的区间中各占一个位置，且有六点解达到这一预算。因此在此预算内，六个截止位置恰为最少。[五点构造](https://github.com/the-omega-institute/trureturing-experiments/blob/7f02423e1c24e735988d534c6b813f672c7304fe/experiments/ch39-omega-research/replay/ch39-three-index-five-cutoffs.py) · [近最优代价下的六点下界](https://github.com/the-omega-institute/trureturing-experiments/blob/7f02423e1c24e735988d534c6b813f672c7304fe/experiments/ch39-omega-research/replay/ch39-cutoff-window-stability.py)

若再要求中心零点满足[第六章](ch06-higgs-portals-and-electroweak-scale.md)的八个端点条件，可在十七个截止位置使用同一组有符号权重匹配三处引力，并使中心的中性动能矩阵与色逆耦合从 $M_Z$ 到交汇能标全程保持正定。能否从壳谱本身得到所需的截止位置与权重？取四个算术 Gram 源及其主舒尔残向量，对总内积非零的两源，把各本征空间内积与总内积之比的实部作为权重。在上述破缺模型与普朗克截止上限下，即使允许任意等距嵌入，要兼顾弱动能匹配和 $K=1$，最高与最低截止能量之比也须大于 $1.30\times10^{13}$。若令每个截止能量满足 $Q_j^2=\kappa\lambda_j$，其中 $\lambda_j$ 是单一荷的十九站原磁拉普拉斯本征值，则模型允许的两钟相位和软边亏额 $0\le\delta\le10^{-8}$ 仅给出 $Q_{\max}/Q_{\min}<32.53$。改变共同标尺 $\kappa$ 无法弥合这段差距。 [十七点构造](https://github.com/the-omega-institute/trureturing-experiments/blob/65a40539edbdd12f8d422ed64953d8ccbfcd72fa/experiments/ch39-omega-research/replay/ch39-three-index-positive-running.py) · [所需能量跨度](https://github.com/the-omega-institute/trureturing-experiments/blob/65a40539edbdd12f8d422ed64953d8ccbfcd72fa/experiments/ch39-omega-research/replay/ch39-rh-shell-necessary-bandwidth.py) · [原壳全相位界](https://github.com/the-omega-institute/trureturing-experiments/blob/65a40539edbdd12f8d422ed64953d8ccbfcd72fa/experiments/ch39-omega-research/replay/ch39-native-clock-independent-bandwidth.py)

在电弱对称原点，取上、下型夸克各一枚中央编号、一枚替代编号，分别重建完整重谱。固定基准零点 $N=2\,306\,888\,100\,085$ 的四个截止及其权重，三支一圈逆耦合在四处都失去精确交汇。用 26 个有理截止共同校准五个背景，每处都可得到 $K=1$、$W=10^{-122}$，并在约 $5.03\times10^{16}\,\mathrm{GeV}$ 交于同一逆耦合 $37.8345$。这组解的负权总量约为 $2.28\times10^{13}$。将它原样用于 $N+1$，牛顿项降至约 $0.99664$，三支再次失去交汇。[五背景区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/cdc92150bfc596befcc891b76aa955e76823d419/experiments/ch39-omega-research/replay/ch39-five-zero-gravity-gauge-transfer.py)

若让六个重场部门独立取高度，交汇能选出它们的配置吗？按上下型指定两个夸克单态部门，其余部门在两高度间整组取谱，四个候选编号给出 64 种分配，基准四权在每种分配上都失配。若把 $N+1$ 也纳入校准，六个部门各选六个高度，共 $6^6=46\,656$ 种重谱配置，却可用同一组有符号权全部保持上述引力矩与交汇。每个部门在每个高度都有一条可与其他组分开的质量线，由此可证明 96 个响应约束线性无关，至多 96 个有理截止便足够。允许任意普朗克有界截止时，仅要求上型中央与替代编号的两个完整背景共用引力矩，负权总量就须超过 $18\,292.7$。一旦固定归一有符号截止与五个带荷部门，单独改变中性重矢量的高度，能精确交汇的实际零点编号就只有有限多个，即使每次都允许重选交汇能标。这些结论采用零外动量的重场阈值。[六部门书面推导与谱线复算](https://github.com/the-omega-institute/trureturing-experiments/blob/5b691ea04b8f858ec82982935bd665b92e363704/experiments/ch39-omega-research/replay/%E5%85%AD%E4%B8%AA%E5%AE%9E%E9%99%85%E9%9B%B6%E7%82%B9%E6%8C%89%E9%87%8D%E5%9C%BA%E9%83%A8%E9%97%A8%E7%8B%AC%E7%AB%8B%E5%8F%96%E5%80%BC%E6%97%B6%E7%9A%84%E5%85%B1%E5%90%8C%E6%88%AA%E6%AD%A2.md) · [全区间负权下界](https://github.com/the-omega-institute/trureturing-experiments/blob/bb49aa96cb183c74d5539f2caff9d87d395bb23c/experiments/ch39-omega-research/replay/ch39-quark-background-cutoff-cost-floor.py) · [固定截止下的有限性推导](https://github.com/the-omega-institute/trureturing-experiments/blob/8a9ad1cba9db778bcb8505aa70251eac3b10ce02/experiments/ch39-omega-research/replay/%E5%9B%BA%E5%AE%9A%E5%85%B6%E4%BD%99%E9%87%8D%E5%9C%BA%E6%97%B6%E4%BB%BB%E4%B8%80%E5%85%B1%E5%90%8C%E6%88%AA%E6%AD%A2%E5%8F%AA%E5%AE%B9%E8%AE%B8%E6%9C%89%E9%99%90%E5%A4%9A%E4%B8%AA%E4%B8%AD%E6%80%A7%E9%9B%B6%E7%82%B9%E9%AB%98%E5%BA%A6.md)

若直接用基准零点 $N$ 的壳谱给定截止，可将两份十九线谱各除以其最大本征值，以两谱线之积乘共同标尺作截止位置。在上型中央第 $2\,345\,666$ 枚的完整重谱上，对同向与共轭 Gram 乘积实部的任一凸混合，在 $120$ 种无序配方与全部普朗克有界的共同标尺中取最大，都有 $0.05660<\max K<0.05678$，而目标为 $K=1$。唯一最佳配方的两份谱都取荷 $2$ 的第三枢轴，其余 $119$ 种均有 $K<0.05533$。若固定荷 $-3$ 前两个枢轴的实谱权，在谱线乘积与算术平均之间插值，校准插值比例和共同标尺即可在同一中央背景精确达到 $K=1$、$W=10^{-122}$，三支规范耦合在这组参数下仍无共同交点。[双副本谱截止的牛顿界与两项引力匹配](https://github.com/the-omega-institute/trureturing-experiments/blob/ee2feeb7cf3ebbe712a71c1a4f729084e416dbef/experiments/ch39-omega-research/replay/%E4%B8%A4%E4%B8%AA%E7%AE%97%E6%9C%AF%E6%9E%A2%E8%BD%B4%E5%A3%B3%E8%B0%B1%E7%9A%84%E4%B9%98%E7%A7%AF%E6%88%AA%E6%AD%A2%E8%83%BD%E4%BA%A7%E7%94%9F%E5%A4%9A%E5%A4%A7%E7%9A%84%E7%89%9B%E9%A1%BF%E9%A1%B9.md)

在同一中央背景，若要求三支逆耦合在 $10^{16}\,\mathrm{GeV}$ 精确交汇，则任何归一有符号截止测度 $\mu$ 的正部均须满足 $\int x^{-1}\,d\mu^+(x)>12\,755\,720.35$，其中 $x=Q^2/M_P^2$。取荷 $-4$ 第一枢轴与荷 $2$ 第三枢轴的实谱权，对应的 $361$ 个谱线对仍用同一普朗克有界标尺。在局域一圈模型中，先让每对的全部权重只占一个位置，从乘积到算术平均连续插值。要同时达到 $K=1$、$W=10^{-122}$，并使色逆耦合从 $M_Z$ 到普朗克质量始终为正，至少要有四对偏离共同插值。至多三对时色支全程为负，四对各取一个端点、其余 $357$ 对共用一个比例即可达到目标。若进一步要求三支在 $10^{16}\,\mathrm{GeV}$ 有正的共同逆耦合，则全部 $695\,946\,630$ 种四对选法均被排除。要在这个指定能标获得正的共同逆耦合，至少需要五个单位置例外，五个是否足够仍待判定。固定共同标尺 $c=0.007$，让 $357$ 个线对各从十二个插值位置中选一个，其余四对各把原权重分到其中两个位置，按目标校准位置与份额，即可同时满足两个引力矩，并在 $10^{16}\,\mathrm{GeV}$ 处得到约 $37.562781$ 的共同逆耦合，从 $M_Z$ 至交汇处的最低逆耦合约为 $1.546161$。将这些参数原样用于相邻两个零点编号，三支在指定能标处均失去交汇。[指定交汇能标的正权下界](https://github.com/the-omega-institute/trureturing-experiments/blob/45bca5d82a703c19d3556eee9f3db84d37cbd602/experiments/ch39-omega-research/replay/%E5%8F%8C%E5%89%AF%E6%9C%AC%E7%AE%97%E6%9C%AF%E5%A3%B3%E8%B0%B1%E7%9A%84%E5%BD%A2%E5%BC%8F%E4%BA%A4%E6%B1%87%E4%B8%8E%E4%B8%8A%E8%A1%8C%E4%BA%A4%E6%B1%87%E7%9A%84%E6%88%AA%E6%AD%A2%E5%80%92%E6%95%B0%E7%9F%A9.md) · [使色支为正的四端点构造](https://github.com/the-omega-institute/trureturing-experiments/blob/115e8850374d8d0c3595357c3f06769a6e231a17/experiments/ch39-omega-research/replay/%E5%9B%BA%E5%AE%9A%E4%BA%A4%E6%B1%87%E8%83%BD%E6%A0%87%E4%B8%8B%E5%8F%8C%E5%89%AF%E6%9C%AC%E6%88%AA%E6%AD%A2%E7%9A%84%E5%8F%8C%E4%BE%8B%E5%A4%96%E6%8E%92%E9%99%A4.md#%E5%BC%BA%E9%80%86%E8%80%A6%E5%90%88%E4%B8%BA%E6%AD%A3%E6%89%80%E9%9C%80%E7%9A%84%E6%9C%80%E5%B0%91%E4%BE%8B%E5%A4%96%E6%95%B0) · [指定能标的四例外排除](https://github.com/the-omega-institute/trureturing-experiments/blob/5d4881798d7b4e2a9760c6ce48e14d34c3163c5d/experiments/ch39-omega-research/replay/%E5%9B%BA%E5%AE%9A%E4%BA%A4%E6%B1%87%E8%83%BD%E6%A0%87%E4%B8%8B%E5%8F%8C%E5%89%AF%E6%9C%AC%E6%88%AA%E6%AD%A2%E7%9A%84%E5%8F%8C%E4%BE%8B%E5%A4%96%E6%8E%92%E9%99%A4.md#%E6%8C%87%E5%AE%9A%E8%83%BD%E6%A0%87%E7%9A%84%E5%AE%8C%E6%95%B4%E4%BA%A4%E6%B1%87%E8%87%B3%E5%B0%91%E9%9C%80%E8%A6%81%E4%BA%94%E6%9D%A1%E4%BE%8B%E5%A4%96) · [四条线对分权的构造与邻点检验](https://github.com/the-omega-institute/trureturing-experiments/blob/95ebc022cf8943751ec95a4b5b2a6e6f3bbcb64c/experiments/ch39-omega-research/replay/ch39-two-copy-four-split-lines.py)

更换背景时，哪些参数可以共用？取壳编号 $N=2\,306\,888\,100\,085$ 和 $N+1$，重谱分别取第 $2\,345\,666$ 和第 $2\,345\,668$ 枚零点。两组各用本身的壳权和端点。对任意共同标尺 $0<c\le 1$，若对应线对共用插值比例 $t\in[0,1]$ 的概率分布，且两边都精确匹配两个引力矩，则无论各自在 $M_Z$ 至普朗克质量间选哪个能标，至少一边的超荷或弱逆耦合与色逆耦合之差的绝对值都大于 $0.05$。要使这两组都精确匹配两个引力矩并在 $10^{16}\,\mathrm{GeV}$ 实现三支正交汇，分布须随背景改变的线对最少为一个。在 $c=0.007$ 时，按两组目标联合校准全部分布，独立分配的线对恰可取 $(0,0)$ 或 $(17,0)$（从零编号），两者都用荷 $+2$ 部门的最低谱值。其余 $360$ 对逐对共用分布，从 $M_Z$ 到交汇处三支逆耦合均为正。 [全标尺上的共同分布失配界](https://github.com/the-omega-institute/trureturing-experiments/blob/6c801894040bf818d9352da8b6c26a6e2882cc7a/experiments/ch39-omega-research/replay/%E5%9B%BA%E5%AE%9A%E4%BA%A4%E6%B1%87%E8%83%BD%E6%A0%87%E4%B8%8B%E5%8F%8C%E5%89%AF%E6%9C%AC%E6%88%AA%E6%AD%A2%E7%9A%84%E5%8F%8C%E4%BE%8B%E5%A4%96%E6%8E%92%E9%99%A4.md#%E5%85%A8%E6%99%AE%E6%9C%97%E5%85%8B%E6%9C%89%E7%95%8C%E6%A0%87%E5%B0%BA%E4%B8%8A%E7%9A%84%E5%85%B1%E5%90%8C%E5%88%86%E5%B8%83%E6%8E%92%E9%99%A4) · [只需一个谱对独立分配的构造](https://github.com/the-omega-institute/trureturing-experiments/blob/1a3660fa1bb58339c966cbdf49b069bae58b328c/experiments/ch39-omega-research/replay/%E5%9B%BA%E5%AE%9A%E4%BA%A4%E6%B1%87%E8%83%BD%E6%A0%87%E4%B8%8B%E5%8F%8C%E5%89%AF%E6%9C%AC%E6%88%AA%E6%AD%A2%E7%9A%84%E5%8F%8C%E4%BE%8B%E5%A4%96%E6%8E%92%E9%99%A4.md#%E4%B8%A4%E7%BB%84%E4%B9%8B%E9%97%B4%E6%81%B0%E9%A1%BB%E4%B8%80%E6%9D%A1%E8%B0%B1%E7%BA%BF%E7%8B%AC%E7%AB%8B%E5%88%86%E9%85%8D) · [两种可行谱对的完整分类](https://github.com/the-omega-institute/trureturing-experiments/blob/fed433410e84222801f199be3303604358f1bc2f/experiments/ch39-omega-research/replay/%E5%9B%BA%E5%AE%9A%E4%BA%A4%E6%B1%87%E8%83%BD%E6%A0%87%E4%B8%8B%E5%8F%8C%E5%89%AF%E6%9C%AC%E6%88%AA%E6%AD%A2%E7%9A%84%E5%8F%8C%E4%BE%8B%E5%A4%96%E6%8E%92%E9%99%A4.md#%E4%B8%A4%E7%BB%84%E4%B9%8B%E9%97%B4%E6%81%B0%E9%A1%BB%E4%B8%80%E6%9D%A1%E8%B0%B1%E7%BA%BF%E7%8B%AC%E7%AB%8B%E5%88%86%E9%85%8D)

沿壳编号每次加一、重谱编号每次加二的次序加入第三、第四组，仍取 $c=0.007$，至多允许一个线对按背景独立分配，则只有 $(0,0)$ 可行。各组须精确匹配两个引力矩，在同一能标三支交汇，并从 $M_Z$ 至交汇处全程保持正的逆耦合。对每个候选能标联合校准这些背景的分布，可行交汇能标的上确界在三组时落在 $[5.852,6.025]\times10^{15}\,\mathrm{GeV}$，四组时降至 $[5.67,5.79]\times10^{15}\,\mathrm{GeV}$。 [三背景交汇能标的上下界](https://github.com/the-omega-institute/trureturing-experiments/blob/7a0753ac3fced64ca4e754a8f81679c85edbb4d8/experiments/ch39-omega-research/replay/%E4%B8%89%E7%BB%84%E5%AE%9E%E9%99%85%E9%9B%B6%E7%82%B9%E7%9A%84%E5%85%B1%E5%90%8C%E4%BA%A4%E6%B1%87%E4%B8%8E%E5%85%A8%E7%A8%8B%E6%AD%A3%E6%80%A7%E8%83%BD%E6%A0%87.md) · [四背景交汇能标的上下界](https://github.com/the-omega-institute/trureturing-experiments/blob/e7beea87a4407a227f658255c688d934ee351fad/experiments/ch39-omega-research/replay/%E5%9B%BA%E5%AE%9A%E4%BA%A4%E6%B1%87%E8%83%BD%E6%A0%87%E4%B8%8B%E5%8F%8C%E5%89%AF%E6%9C%AC%E6%88%AA%E6%AD%A2%E7%9A%84%E5%8F%8C%E4%BE%8B%E5%A4%96%E6%8E%92%E9%99%A4.md#%E5%9B%9B%E8%83%8C%E6%99%AF%E5%85%B1%E5%90%8C%E4%BA%A4%E6%B1%87%E8%83%BD%E6%A0%87%E7%9A%84%E5%8F%AF%E8%A1%8C%E5%8C%BA%E9%97%B4)

继续按此步长取第五组。若它也用标尺 $0.007$，即使 $361$ 个线对各自任取插值位置分布，只要精确匹配两个引力矩，三支就无法在 $M_Z$ 至普朗克质量间交汇。前四组仍取 $0.007$、仅将第五组降至 $0.006$ 时，要使五组都匹配两个引力矩并在同一能标正交汇，允许按背景独立分配的线对最少为两个。按 $19i+j$ 从零编号，全部 $64\,980$ 种搭配中，恰可取第 $0$ 线配第 $15$、$18$、$285$ 或 $323$ 线。每种搭配联合校准后，五组都精确匹配两个引力矩，并在 $10^7\,\mathrm{GeV}$ 交汇，三支逆耦合从 $M_Z$ 至交汇处全程为正。再按同一步长取第六组的壳权与重谱，即使各线独立选取任意分布，对全部 $0<c\le1$，两个引力矩与三支交汇也无法在这一组同时达到，交汇能标可在 $M_Z$ 至普朗克质量间任取。 [第五组在原标尺的排除](https://github.com/the-omega-institute/trureturing-experiments/blob/78e61556c63b7122a67fad4922cf126be4bb2535/experiments/ch39-omega-research/replay/%E5%9B%BA%E5%AE%9A%E4%BA%A4%E6%B1%87%E8%83%BD%E6%A0%87%E4%B8%8B%E5%8F%8C%E5%89%AF%E6%9C%AC%E6%88%AA%E6%AD%A2%E7%9A%84%E5%8F%8C%E4%BE%8B%E5%A4%96%E6%8E%92%E9%99%A4.md#%E7%AC%AC%E4%BA%94%E7%BB%84%E7%9A%84%E5%85%A8%E7%BA%BF%E8%87%AA%E7%94%B1%E6%8E%92%E9%99%A4) · [五组的四种可行搭配](https://github.com/the-omega-institute/trureturing-experiments/blob/f4767d474bcdcf8bf994855d9c77b82268480c7f/experiments/ch39-omega-research/replay/%E7%AC%AC%E4%BA%94%E7%BB%84%E9%99%8D%E4%BD%8E%E6%A0%87%E5%B0%BA%E5%90%8E%E4%BA%94%E7%BB%84%E5%85%B1%E5%90%8C%E6%AD%A3%E4%BA%A4%E6%B1%87%E6%81%B0%E9%9C%80%E4%B8%A4%E6%9D%A1%E7%8B%AC%E7%AB%8B%E7%BA%BF.md#%E5%93%AA%E5%9B%9B%E7%A7%8D%E7%BA%BF%E5%AF%B9%E5%8F%AF%E8%A1%8C) · [第六组的全标尺排除](https://github.com/the-omega-institute/trureturing-experiments/blob/21ac115968beb5a7397e819c3cc89ad5c587ff04/experiments/ch39-omega-research/replay/%E7%AC%AC%E5%85%AD%E7%BB%84%E5%AE%9E%E9%99%85%E8%83%8C%E6%99%AF%E5%9C%A8%E5%85%A8%E9%83%A8%E6%99%AE%E6%9C%97%E5%85%8B%E6%9C%89%E7%95%8C%E6%A0%87%E5%B0%BA%E4%B8%8A%E6%8E%92%E9%99%A4%E4%BA%A4%E6%B1%87.md)

固定第五壳及在重谱 $2\,345\,698$ 上校准的源布局，能否预报新重谱的交汇能标？保留全部支点，只重选标尺 $0<c\le1$ 和第 $16$、$301$ 线各自两支点间的份额。每个目标可在 $[M_Z,M_P]$ 内独立选择交汇能标。对预先选定的 $20$ 个重谱，一阶预报辨出了全部五个正例。区间验证表明，这五例各有唯一一组参数和交汇能标，另外十五例无解。这里要求两个引力矩精确匹配，三支从 $M_Z$ 至交汇处全程为正。重谱 $2\,346\,002$ 的预报与认证能标分别约为 $7.58482\times10^{15}$ 和 $7.58597\times10^{15}\,\mathrm{GeV}$。在同一第五壳上固定重谱 $2\,345\,712$，若允许第 $16$、$285$、$301$ 线在原支点间调节份额，其余份额仍取源值，则可行交汇能标恰为 $[M_Z,E_{\max}]$，其中 $3.095481\times10^{15}<E_{\max}/\mathrm{GeV}<3.095483\times10^{15}$。每个能标唯一确定标尺与三项份额。要选定其中一个能标，还需独立的选择条件。 [一阶预报与认证读数](https://github.com/the-omega-institute/trureturing-experiments/blob/174f20968b54ec64f7f4cd4559fcad89573afedf/experiments/ch39-omega-research/replay/%E4%B8%A4%E6%9D%A1%E5%8E%9F%E6%9C%89%E8%B0%B1%E7%BA%BF%E4%BB%BD%E9%A2%9D%E5%90%8C%E6%97%B6%E6%81%A2%E5%A4%8D%E5%BC%95%E5%8A%9B%E4%B8%8E%E8%A7%84%E8%8C%83%E4%BA%A4%E6%B1%87.md#%E4%BB%8E%E6%BA%90%E7%82%B9%E7%9A%84%E4%B8%80%E9%98%B6%E5%93%8D%E5%BA%94%E9%A2%84%E6%8A%A5%E5%8F%8C%E7%BA%BF%E6%AD%A3%E4%BA%A4%E6%B1%87) · [双线参数的全域解数](https://github.com/the-omega-institute/trureturing-experiments/blob/1c3eee9f75336164099b2344fa3dd0ac730a36f7/experiments/ch39-omega-research/replay/%E4%B8%A4%E6%9D%A1%E5%8E%9F%E6%9C%89%E8%B0%B1%E7%BA%BF%E4%BB%BD%E9%A2%9D%E5%90%8C%E6%97%B6%E6%81%A2%E5%A4%8D%E5%BC%95%E5%8A%9B%E4%B8%8E%E8%A7%84%E8%8C%83%E4%BA%A4%E6%B1%87.md#%E4%BA%8C%E5%8D%81%E4%B8%AA%E5%89%8D%E5%90%91%E7%9B%AE%E6%A0%87%E5%9C%A8%E5%85%A8%E9%83%A8%E7%89%A9%E7%90%86%E6%A0%87%E5%B0%BA%E4%B8%8E%E4%BB%BD%E9%A2%9D%E4%B8%8A%E7%9A%84%E8%A7%A3%E6%95%B0) · [三线参数的完整可达能区](https://github.com/the-omega-institute/trureturing-experiments/blob/efdb319dcb9c31ff7096c6167b7204cfa1eec888/experiments/ch39-omega-research/replay/%E4%B8%A4%E6%9D%A1%E5%8E%9F%E6%9C%89%E8%B0%B1%E7%BA%BF%E4%BB%BD%E9%A2%9D%E5%90%8C%E6%97%B6%E6%81%A2%E5%A4%8D%E5%BC%95%E5%8A%9B%E4%B8%8E%E8%A7%84%E8%8C%83%E4%BA%A4%E6%B1%87.md#%E5%85%A8%E9%83%A8%E5%8F%AF%E8%BE%BE%E8%83%BD%E5%8C%BA%E4%B8%8E%E6%9C%80%E9%AB%98%E7%82%B9)

若固定 $c=0.007$、中央壳权和 $357$ 个位置，只连续改变重谱高度，则两项端点分权和两项单线位置可随高度连续调整。在高度闭区间 $[1310310.5534,1310311.7259]$ 上（涵盖第 $2\,345\,665$ 至 $2\,345\,667$ 枚零点），这四项调整可保持两个引力矩和 $10^{16}\,\mathrm{GeV}$ 的精确交汇，从 $M_Z$ 到交汇处三支逆耦合均大于 $1.50866$。 [随重谱高度连续调整的解支](https://github.com/the-omega-institute/trureturing-experiments/blob/642e33004e17dd15658a58b0238f78b5f93bdb2b/experiments/ch39-omega-research/replay/%E4%B8%89%E6%9E%9A%E7%9B%B8%E9%82%BB%E9%9B%B6%E7%82%B9%E4%B9%8B%E9%97%B4%E7%9A%84%E8%BF%9E%E7%BB%AD%E6%AD%A3%E4%BA%A4%E6%B1%87%E8%A7%A3%E6%94%AF.md)

保留能级次序，允许相邻层共用截止，能否再匹配真空项？在中心零点 $N=2\,306\,888\,100\,085$，把四个算术源的正交化方向依次放在极点和三条射线首站，由五种荷和三枚枢轴得到十五组固定的实权。区间计算表明，其中恰有四组可以同时达到 $K=1$、$W=10^{-122}$ 和 $A_{T_3T_3}=A_{QT_3}$。取第一枢轴时可用荷 $6,-4$，取第三枢轴时可用荷 $1,-3$。每个可行组至少需要三个不同的截止位置，三个也足够。若所有截止均须达到 $M_Z$，荷 $-4$ 的第一枢轴也被排除。还能用一条函数规定十九层的位置。写 $r=\lambda/\lambda_{\max}$、$x=Q^2/M_P^2$。在普朗克上限内，任取有限个非负实幂的非负线性组合 $x(r)=\sum_k a_k r^{d_k}$，十五组均无法满足三式。荷 $6$ 的第一枢轴若取饱和函数 $x(r)=h+\kappa r^{6000}/(r^{6000}+s)$，则有一组正参数使三式成立，且最低截止约为 $91.90005$ GeV。同一个次数至多三十的实多项式还能把这些读数与[第八章](ch08-flavor-hierarchy-and-ckm.md)的夸克味谱接起来。在荷六上逐层平方振幅给出十九个截止，在上下夸克两荷上先压缩到三代空间再平方，就能同时重现六个质量与完整 CKM。多项式的系数由十九个截止值和两副味矩阵的十二个实坐标确定。 [四组的三位置构造](https://github.com/the-omega-institute/trureturing-experiments/blob/f5d4e07402489ac2ad0b0e4ca7b3ba124b594073/experiments/ch39-omega-research/replay/ch39-ordered-cross-gravity-roots.py) · [幂函数组合的界](https://github.com/the-omega-institute/trureturing-experiments/blob/f921bbbe92f7a5fa4886e7ca7fd49a5751119358/experiments/ch39-omega-research/replay/ch39-positive-polynomial-gravity-pivots.py) · [双对数凸性](https://github.com/the-omega-institute/trureturing-experiments/blob/f921bbbe92f7a5fa4886e7ca7fd49a5751119358/experiments/ch39-omega-research/replay/ch39-log-convex-native-cutoffs.py) · [饱和截止](https://github.com/the-omega-institute/trureturing-experiments/blob/f921bbbe92f7a5fa4886e7ca7fd49a5751119358/experiments/ch39-omega-research/replay/ch39-charge-six-hill-cutoff.py) · [共同振幅的有限插值](https://github.com/the-omega-institute/trureturing-experiments/blob/bcacc2b5931b0931bf20d1a29dbf468cad6c1fa2/experiments/ch39-omega-research/replay/ch39-hill-quark-common-polynomial.py)

若还要求所有零点的截止都低于普朗克质量，第八章的复味空间给出一个有限构造。在中心零点，把荷六的十九个截止 $Q/M_P$ 与两个夸克荷的三十八个正振幅合在一起，记为谱点 $t_i$ 上的读数 $w_i$。这五十七个谱点互异，且 $0<w_i<0.948$。用 $B_i(t)=\prod_{k\ne i}(t-t_k)^2$ 作权，同一个函数 $R(t)=\sum_i w_iB_i(t)/\sum_i B_i(t)$ 逐点重现全部读数，在整个实轴上也保持这个界。因此中心的引力与夸克读数可同时匹配。在本节的破缺背景中固定轻场输入，把同一函数和味空间用于左右两枚相邻零点。所有截止仍低于普朗克质量，但牛顿项 $K$ 分别约为 $-0.48636$ 和 $-0.47095$，均偏离目标 $1$。[公共有理函数与邻点检验](https://github.com/the-omega-institute/trureturing-experiments/blob/b7b39455dda1dc8627e0b92029a57c00f078fa7b/experiments/ch39-omega-research/replay/ch39-unit-common-quark-gravity-response.py)

在 $N$ 与 $N+1$，另选一个共用复三代空间，把两个零点的 $114$ 个互异谱点一起用于校准。这样得到的共同函数在两点都重现六个夸克中心质量和完整 CKM，荷六首枢轴也都给出 $K=1$、$W=10^{-122}$ 和弱差 $D=0$。每个零点的十九个荷六截止都随能级非降。把上下夸克的谱点也放到同一条能量轴上，情形就变了。只要求顶、底汤川耦合满足 $y_t\ge0.8573$、$y_b\le0.01410$ 并匹配上述两项引力读数，任意四站复三代空间和任意三荷共用的非负函数都必须出现回落。存在 $t_i<t_j$，使 $R(t_i)-R(t_j)$ 在 $N$ 超过 $0.013$，在 $N+1$ 超过 $0.050$。这个界允许两点各自重选函数，回落的两层可以不相邻。原因在于，底质量限制了下型末两层中较小的振幅，顶质量又要求上型有一个大振幅。从三个荷的实际能序可知，回落太小就会压低前十六个荷六截止、抬高最后一个，使牛顿项与真空项无法同时匹配。[双零点构造](https://github.com/the-omega-institute/trureturing-experiments/blob/84f57790ba91cf8e373dfa9c31b5e8f28dcdd1e3/experiments/ch39-omega-research/replay/ch39-two-zero-simultaneous-quark-gravity.py) · [三荷合并后的回落界](https://github.com/the-omega-institute/trureturing-experiments/blob/7437dc7590cc15073c6910f156eeaf68c34e76cf/experiments/ch39-omega-research/replay/ch39-common-response-required-drawdown.py)

这两个零点能决定左邻的读数吗？把上述插值公式原样用于左邻，牛顿项约为 $-0.43577$。即使重新选择三代空间，顶汤川耦合也小于 $0.252$，底汤川耦合大于 $0.1584$，两者都在参考窗外。若只固定已校准的 $114$ 个振幅，仍可在 $(M_Z/M_P,0.948)$ 内逐一指定 $N-1$ 的全部 $57$ 个振幅。三个编号的谱点两两互异，每组指定值都有一个分子、分母次数至多 $170$ 的共同有理函数，且函数值在整个实轴都落在同一区间。物理限制来自这些振幅如何进入壳算子。例如在本节的破缺背景和荷六首枢轴下，若左邻的十九个截止在 $[M_Z,M_P]$ 内随能级非降，弱差必有 $D<-0.00027260$。要同时恢复 $K,W,D$ 的目标值，略去持平层后，能序中的升降方向至少改变两次。一次相邻下降就能做到，但这一步只能从第七层到第八层，或从第八层到第九层。两种位置各有一个“升、降、升”的构造。[固定公式在左邻的读数](https://github.com/the-omega-institute/trureturing-experiments/blob/eb5412e17063d45e6121a7cd5dea269543e6d393/experiments/ch39-omega-research/replay/ch39-frozen-pair-left-shell.py) · [有界插值与实际谱点](https://github.com/the-omega-institute/trureturing-experiments/commit/4d158f0411961122484b319aaa12753aeae87a13) · [左邻的保序界与单次下降](https://github.com/the-omega-institute/trureturing-experiments/blob/84f57790ba91cf8e373dfa9c31b5e8f28dcdd1e3/experiments/ch39-omega-research/replay/ch39-adjacent-ordered-charge-six-cutoffs.py) · [转向次数与下降位置](https://github.com/the-omega-institute/trureturing-experiments/blob/679578c68c047c16917fa8df286ca992e1277d99/experiments/ch39-omega-research/replay/ch39-left-cutoff-two-turns.py)

把三枚零点一起校准，则可以选取第八章的两个味空间，让三处共用同一个谱函数，同时给出六个中心质量、完整 CKM 和荷六首枢轴的三项目标。两种空间已是最少。三个编号共有 $171$ 个互异的谱点，所得有理函数次数至多 $170$，且全实轴满足 $M_Z<M_P R(t)<0.999M_P$。若只考察中心或右邻一处，各有一个仅用九个谱点、次数至多十八的共同函数可以达到同样目标。三点的校准值究竟能预测多远？在读出外侧两枚零点以前，固定上文的平方倒距离加权公式来延拓这 $171$ 个值。这个指定函数的分子、分母次数至多 $340$。在未参与校准的 $N-2,N+2$，即使任选四站三代空间，两处各自的六个夸克质量也全部落在各自的 $1\sigma$ 窗外。沿用本节的轻场背景，牛顿项分别约为 $6.039$、$3.675$，目标为 $1$。[三点共用的函数](https://github.com/the-omega-institute/trureturing-experiments/blob/6d5ac0f06e75d0781f1564685f37ad746ace83fb/experiments/ch39-omega-research/replay/ch39-three-shell-two-space-readout.py) · [单点的九峰构造](https://github.com/the-omega-institute/trureturing-experiments/blob/b46823d1855c42499c806996d57d5502eebbcbfd/experiments/ch39-omega-research/replay/ch39-nine-peak-quark-gravity.py) · [预先固定的读数规则](https://github.com/the-omega-institute/trureturing-experiments/commit/c1f49504028e2387903aa45433e9c6c47577649d) · [外侧两点的检验](https://github.com/the-omega-institute/trureturing-experiments/blob/3a7d2c5f95534f43ebee8330568486c9ee016875/experiments/ch39-omega-research/replay/ch39-three-shell-outer-holdout.py)

把平方倒距离改成任意非负、随谱点距离非增的核，能否恢复三个目标？若每壳的十九层共用一个核，将它在各层的权重分别归一，弱差 $D=0$ 就迫使 $N-2$ 的牛顿项 $K>5.177$、$N+2$ 的 $K>6.263$，两处真空项 $W$ 均为负。原因在于，弱差为零要求第十六层的截止低于 $16M_Z$。按同一核给近邻赋权，这又把第十八层的振幅推到 $0.7546$ 以上，而该层在首枢轴带负权。若十九层各自选核，两枚外壳就都能通过校准同时达到 $K=1$、$W=10^{-122}$ 和 $D=0$。第八章给出的顶质量上界在逐层选权时仍然成立。[逐层选权的三项公共解](https://github.com/the-omega-institute/trureturing-experiments/blob/5dc5ad5b477e097bac65fb7b87e4c051ff1e4e68/experiments/ch39-omega-research/replay/ch39-outer-monotone-distance-gravity.py) · [共同距离核的严格界](https://github.com/the-omega-institute/trureturing-experiments/blob/3481af527b4973f842fc3a78dc468300da93d89b/experiments/ch39-omega-research/replay/ch39-outer-shared-distance-kernel.py)

把五枚零点全部用于校准则有一个明确的构造。第八章的三个味空间配合一条共同实有理函数，可在五处同时重现六个夸克中心质量、完整 CKM 和荷六首枢轴的三项目标。五壳三荷共有 $285$ 个互异谱点，有界插值给出的函数次数至多 $284$，且在全实轴满足 $M_Z/M_P<R(t)<1$。壳本身的本征矢能否给出跨零点的权重？用极点的十八条辐边对齐相邻两壳的站位相位。在辐边相位均为一的规范下，从两侧各自最近的训练壳出发，按相邻两壳本征线的重叠模平方 $|\langle u_j(b),u_i(a)\rangle|^2$ 输运振幅，走第二步时直接使用第一步的输出。这条预先固定的规则在 $N\pm2,N\pm3$ 均给出 $K>1$、$W<0$、$D<0$。四处的上夸克和奇夸克汤川耦合也都高于各自的 $1\sigma$ 窗，即使每处重选四站复三代空间。 [五壳联合构造](https://github.com/the-omega-institute/trureturing-experiments/blob/e92b1976421a840dd7b77a7350ac79b3d9510417/experiments/ch39-omega-research/replay/ch39-five-shell-joint-response.py) · [预先固定的输运](https://github.com/the-omega-institute/trureturing-experiments/commit/b31b4bde7860746fe91ee433358e34cb4a2b61f7) · [四枚外壳检验](https://github.com/the-omega-institute/trureturing-experiments/commit/109334e678cae1fd1d1610de6200dfa51b2dfa97) · [极点辐边与换规不变性](https://github.com/the-omega-institute/trureturing-experiments/blob/7eac0ef59ef7a2cf6f186b5217a89476b7d3cc87/experiments/ch39-omega-research/replay/ch39-pole-gauge-covariant-transport.py)

跨壳输运至少要怎样改变极点态，才能让弱差 $D$ 为零？冻结同侧内邻的十九个荷六振幅，将极点态输运一次。从 $N-1$ 到 $N-2$，落到其余十八站的总概率必须超过 $3.4318\%$，从 $N+1$ 到 $N+2$ 则必须超过 $0.3329\%$。弱差为零要求外壳第十六层的截止低于 $16M_Z$。源壳的极点态在高截止子空间中有较大分量，要把它与外壳这个低截止方向分开，几何上至少需要上述转移概率。允许站间混合后，两条边各自都能通过校准达到三个荷六目标。若其余站严格保持恒等，左侧一步最少恰需五站参与输运，右侧恰需三站。左壳必须抑制四条源高层在目的第十六层的重叠，右壳只有两条。左侧可取极点 14、站 6 和完整的三站轨道 $(11,12,18)$，右侧可取极点 14 与站 6、7。若允许块外各站独立改变相位，两侧都只需混合极点 14 与站 17，两站已是最少。[极点概率的下界](https://github.com/the-omega-institute/trureturing-experiments/blob/5e40904e08d85c3d7a55c6f461cc959afd0c0f0d/experiments/ch39-omega-research/replay/ch39-weak-match-required-pole-motion.py) · [荷六的三项匹配](https://github.com/the-omega-institute/trureturing-experiments/blob/6ff0834e3e9939395e4036c853ce507cac4c6dce/experiments/ch39-omega-research/replay/ch39-schur-horn-gravity-holdout.py) · [右侧一步的最小站数](https://github.com/the-omega-institute/trureturing-experiments/blob/8968ea0ea79b5c4d849a9bda138b4bbe4d4792b8/experiments/ch39-omega-research/replay/ch39-minimal-support-right-gravity.py) · [左侧一步的最小站数](https://github.com/the-omega-institute/trureturing-experiments/blob/1080ab3e118923d46967ea74b7f3b649d1e8c300/experiments/ch39-omega-research/replay/ch39-minimal-support-left-gravity.py)

能把上述右侧荷六输运直接用于味谱吗？一组校准混合三站，另一组混合两站并改变另外四站的相位。两组校准各自容许参数在一个经过验证的小区间盒内变化。对于盒内每个荷六输运 $G$，取遍满足 $X^3=G$ 的酉矩阵，上型输运 $X^{-2}$ 给出的最轻上夸克仍高于参考窗。要兼顾两类读数，荷六输运也须重新选取。[两组荷六校准的全部立方根](https://github.com/the-omega-institute/trureturing-experiments/blob/7699969d96390d24f43dfe9ec0320dc7a70e55a9/experiments/ch39-omega-research/replay/ch39-local-gravity-cube-root-flavor.py)

同一个生成元能同时容纳夸克质量、混合和引力吗？在右侧相邻零点 $N+1\to N+2$，固定内壳的谱振幅。区间计算给出一个按目标校准的十九维酉矩阵 $X$。在四个站位的同一三维子空间上，$X^{-2}$ 和 $X$ 分别给出上型和下型的三个汤川耦合，六个值都精确达到参考中心。两组质量本征方向之间的九个混合概率 $|V_{ij}|^2$ 也同时达到四个 CKM 中心参数所确定的值，带符号的 CP 不变量为 $J\approx+3.2063\times10^{-5}$。同一个 $X$ 的三次幂在荷六首枢轴给出牛顿项 $K=1$、真空项 $W=10^{-122}$ 和弱差 $D=0$。[共同生成元的区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/69b731c6fb84e103eba8db36a0c0a971060719cb/experiments/ch39-omega-research/replay/ch39-one-generator-gravity-full-ckm.py)

下一枚零点检验了跨壳输运需要保留多少信息。若只传递 $N+2$ 的十九个上型振幅，即使重选输运和四站三维子空间，$N+3$ 的最轻上型汤川耦合也超过 $7.1789\times10^{-6}$，高于参考窗上端 $6.29\times10^{-6}$。在中间壳的能量本征基中，把所有非对角元乘以同一个数 $r$，就能连续调节传给下一壳的相干程度。重选下一步酉输运和三维子空间时，同时恢复上、粲、顶三个精确中心所需的最小 $r$ 介于 $86.2503\%$ 与 $86.2505\%$ 之间。完全保留相干时，可为第二步校准一个新的酉生成元 $Y$。在 $N+3$ 的同一个新三代空间上，$Y^{-2}X^{-2}$ 和 $YX$ 再次给出六个夸克质量中心与完整 CKM，$Y^3X^3$ 也再次给出 $K=1,\ W=10^{-122},\ D=0$。两步必须不对易。若 $XY=YX$，即使重选三代空间并调节 $r$，最轻的上型夸克也无法入窗。[下一零点的最优界](https://github.com/the-omega-institute/trureturing-experiments/blob/34e38ac4a8cf8c2edf6ce6427a6b4f7d0c26acf7/experiments/ch39-omega-research/replay/ch39-next-shell-arbitrary-up-transport-floor.py) · [三质量共同阈值](https://github.com/the-omega-institute/trureturing-experiments/blob/b47e7d24871c1abe1227ed439115ebf847892e2f/experiments/ch39-omega-research/replay/ch39-next-shell-three-up-coherence.py) · [两壳连续联合解](https://github.com/the-omega-institute/trureturing-experiments/blob/748a3679972c6dd13874a94dd10a4f939350b6e5/experiments/ch39-omega-research/replay/ch39-next-common-ckm-gravity.py) · [两步不对易的必要界](https://github.com/the-omega-institute/trureturing-experiments/blob/b5a3d039c51408e3e266c611118d6153293ce1a3/experiments/ch39-omega-research/replay/ch39-next-shell-commuting-flavor.py)

再向前一步到 $N+4$，奇夸克对第三步提出了更具体的要求。固定上述校准的 $X,Y$，若第三步保持三循环作用下的七维不变空间，即使任意混合其余十二维并重选四站内的三代空间，奇夸克汤川耦合的可达最小值仍约为 $0.000276229$，高于参考窗上端 $0.000271$。允许两侧各自作酉变换后，只需选一对方向，在两个空间之间转过约 $0.365$ 度，便可在同一个三代空间上同时达到下、奇、底三个参考中心。[第四壳奇夸克耦合的最优下界](https://github.com/the-omega-institute/trureturing-experiments/blob/df584d59ba6423089586563f2c13210b99162f94/experiments/ch39-omega-research/replay/ch39-fourth-shell-strange-invariant-minimum.py) · [一对方向的跨空间旋转](https://github.com/the-omega-institute/trureturing-experiments/blob/df584d59ba6423089586563f2c13210b99162f94/experiments/ch39-omega-research/replay/ch39-fourth-shell-small-down-leakage.py)

若用第四壳的目标校准第三步生成元 $Z$，它的三个幂可以在这一壳上同时给出六个夸克汤川耦合中心、完整 CKM 和荷六的 $K=1,\ W=10^{-122},\ D=0$。这样，三个连续输出壳共用同一组源振幅，每一步的生成元各自按目标选取。在下一壳 $N+5$ 原样沿用 $Z$，即使重选三代空间，上、下、奇三个耦合仍高于各自参考窗，荷六三项也都偏离目标。[三壳联合解](https://github.com/the-omega-institute/trureturing-experiments/blob/3b0437d13d8564d4b880b2b21208fd21c3aa4eb7/experiments/ch39-omega-research/replay/ch39-fourth-full-ckm-gravity.py) · [下一壳的独立检验](https://github.com/the-omega-institute/trureturing-experiments/blob/0324ecfbc7e8fcce26e4fa4baeec58e7187b9434/experiments/ch39-omega-research/replay/ch39-fifth-repeated-generator-holdout.py)

在破缺背景的一圈模型中，完整的中性规范交汇要求光子和混合中性流相对于色项的两个残差以及弱差 $D$ 同时为零。第四壳的算术枢轴决定十九层如何加权。若保留第一枚枢轴的权重，只要牛顿项 $K=1$ 且 $D(M)=0$，其余两个残差在任何比较能标 $M\ge M_Z$ 都无法同时归零，即使允许在每个能标重新选择荷六源谱的酉输运。在原能标 $1.176397\times10^{14}$ GeV，第二枚枢轴也无法同时满足两条引力条件和三条规范等式。[首枢轴的低能界](https://github.com/the-omega-institute/trureturing-experiments/blob/1d5ca53fc124d780bd16794b4bc10e8822698bfb/experiments/ch39-omega-research/replay/ch39-fourth-low-scale-neutral-gauge.py) · [中能界](https://github.com/the-omega-institute/trureturing-experiments/blob/1d5ca53fc124d780bd16794b4bc10e8822698bfb/experiments/ch39-omega-research/replay/ch39-fourth-variable-scale-neutral-gauge.py) · [高能界](https://github.com/the-omega-institute/trureturing-experiments/blob/1d5ca53fc124d780bd16794b4bc10e8822698bfb/experiments/ch39-omega-research/replay/ch39-fourth-high-scale-neutral-gauge.py) · [第二枢轴的排除](https://github.com/the-omega-institute/trureturing-experiments/blob/1d5ca53fc124d780bd16794b4bc10e8822698bfb/experiments/ch39-omega-research/replay/ch39-fourth-second-pivot-obstruction.py)

第三枚枢轴容许夸克、引力与中性规范交汇共用同一个第三步生成元 $Z$。固定前两步 $X,Y$，令 $(Z^2)^*$ 作用于上型夸克源，$Z$ 作用于下型夸克源，$Z^3$ 产生荷六截止。在第四壳的同一个三代空间中，前两者同时给出六个汤川耦合中心和完整 CKM。由同一个 $Z$ 产生的截止则在该能标同时给出 $K=1$、$W=10^{-122}$ 和三条中性规范等式。这个 $Z$ 由第四壳目标校准。按预先登记的规则在第五壳原样复用它，并在第五壳自身的第三枢轴读数，任选四站三代空间，上、粲、下、奇四个耦合均落在参考窗外，荷六五项也各自偏离目标。恢复粲夸克质量窗要求新一步与 $Z$ 的射影算子距离超过 $0.0474$。若按第五壳的目标重选第四步和三代空间，只有第三枢轴允许荷六五项同时成立。在这个枢轴上，同一第四步的三个幂又能同时给出六个夸克中心、完整带号 CKM 和荷六五项。两枚相邻壳都容许联合解，选取下一步仍用到了该壳的目标数据。[同一生成元的联合解](https://github.com/the-omega-institute/trureturing-experiments/blob/b560e6f5301977c97fc00ec844d8bf5ddc613710/experiments/ch39-omega-research/replay/ch39-fourth-third-pivot-joint.py) · [第五壳的预登记检验](https://github.com/the-omega-institute/trureturing-experiments/blob/0ae577b586710133845869e87dc7385fe7fd0811/experiments/ch39-omega-research/replay/ch39-fifth-repeated-third-joint-holdout.py) · [恢复味谱所需的最小位移界](https://github.com/the-omega-institute/trureturing-experiments/blob/89a423ca87257a826dbff74e2b9f7785193de6bf/experiments/ch39-omega-research/replay/ch39-fifth-quark-distance-integers.py) · [第五壳可行的枢轴](https://github.com/the-omega-institute/trureturing-experiments/blob/f1d3a8269176fcc408237e85a7ceff3ea5920263/experiments/ch39-omega-research/replay/第五壳任意新酉输运的三个实际枢轴与荷六五式.md) · [第五壳的同一第四步](https://github.com/the-omega-institute/trureturing-experiments/blob/1e4af9e43076e0bc3271dfc7a304baf46bcd6b6e/experiments/ch39-omega-research/replay/ch39-fifth-third-pivot-joint.py)

在原匹配能标，先要求同一荷六输运同时满足两条引力条件和三条规范等式，再要求色动能与中性动能矩阵从 $M_Z$ 到交汇点始终为正。两次筛选得到的原生枢轴如下。

| 球壳 | 满足五个端点条件 | 同时保持全程正动能 |
| --- | --- | --- |
| 第四壳 | 第三枚 | 无 |
| 第五壳 | 第三枚 | 第三枚 |
| 第六壳 | 第三枚 | 无 |
| 第七壳、第八壳 | 第二、三枚 | 第三枚 |

第五壳第三枢轴上，一组按本壳目标选定的酉输运可以同时给出夸克味、引力和规范耦合的读数。同一个第四步在共同的三代空间上给出六个夸克耦合中心与完整 CKM 矩阵，包括 CP 符号。它在荷六部门产生的十九个截止逐项等于一组已验证的全程正解，仅第 3、4、15 层取高截止。因此两条引力条件与三条规范端点等式均成立，色与中性规范动能在从 $M_Z$ 到 $M_0$ 的整个区间保持正定。即使把第五壳的味读数和十九个截止都固定，仍可连续改变这个第四步，使第六壳最低谱层读出的荷六截止随之改变。第六壳的端点解还允许按本壳目标校准同一酉生成元，在共同三代空间中给出六个夸克耦合中心和完整带号 CKM。其沿程障碍却适用于所有酉输运。两条引力条件迫使至少一个正权层的截止平方比超过 $0.0006$。若三条规范等式也成立，五个中间探测能标中至少一处的色逆耦合或电磁动能系数低于 $-0.1968$。[第五壳完整联合解的区间复算](https://github.com/the-omega-institute/trureturing-experiments/commit/e4f4104428fc1bf6de8e33f54c75617f3c4c7098) · [第五壳五式与全程正动能的共同解](https://github.com/the-omega-institute/trureturing-experiments/blob/64400ac233d0c256cbac32b5908b1243955178be/experiments/ch39-omega-research/replay/ch39-fifth-third-pivot-three-high-positive.py) · [同一生成元的味与端点联合解](https://github.com/the-omega-institute/trureturing-experiments/blob/8885f5305838b5a8eac9e88bee0bc0112fe1c9d4/experiments/ch39-omega-research/replay/ch39-sixth-third-pivot-joint.py) · [第六壳的沿程动能排除](https://github.com/the-omega-institute/trureturing-experiments/blob/48cd9ee34e0193ce613b85e011fed81d3f7561c3/experiments/ch39-omega-research/replay/ch39-sixth-third-pivot-global-kinetic-obstruction.py) · [第五壳联合解不能唯一决定下一壳读数](https://github.com/the-omega-institute/trureturing-experiments/commit/8d62ab075b15b1f08f3284d5db2cb9810de0ab51)

由第四、第五壳预先指定第三枚为第六壳唯一的端点枢轴，这项预测命中。对第七壳，预先登记的预测仍是只有第三枚满足端点五式，并进一步预测全程可行集为空。第二枚的端点解推翻了第一项预测，第三枚的全程正解推翻了第二项。第二枚若满足端点条件，至少一处中间能标会出现负动能。 [第六壳的预登记](https://github.com/the-omega-institute/trureturing-experiments/commit/49234c9a7a59625294d459816a2aee47c4f96ebf) · [留出壳三枚枢轴的检验](https://github.com/the-omega-institute/trureturing-experiments/blob/fb2f640316317de469b6f0c0b98ad1b0ba35840b/experiments/ch39-omega-research/replay/ch39-sixth-pivot-holdout.py) · [第七壳预登记](https://github.com/the-omega-institute/trureturing-experiments/commit/c1acdcac9f76390dd375e03caf984999a49bcd45) · [第一枢轴排除](https://github.com/the-omega-institute/trureturing-experiments/blob/942fa1e99f2574538e4ffe03ae7bb33378aba123/experiments/ch39-omega-research/replay/ch39-seventh-first-pivot-obstruction.py) · [第二枢轴端点解](https://github.com/the-omega-institute/trureturing-experiments/blob/ba78b20d125aa4553a85197884705a7601688b1f/experiments/ch39-omega-research/replay/ch39-seventh-second-pivot-endpoint.py) · [第三枢轴全程正解](https://github.com/the-omega-institute/trureturing-experiments/blob/f8d5691e28a3d27be9ba2049c8a42c796ecb916b/experiments/ch39-omega-research/replay/ch39-seventh-third-pivot-positive-path.py) · [第二枢轴的沿程排除](https://github.com/the-omega-institute/trureturing-experiments/blob/c8dab2d17dffe07850c7595444824ffe19d9a2c7/experiments/ch39-omega-research/replay/ch39-seventh-second-pivot-global-kinetic.py)

第八壳提供了对另一项预测的检验。取绝对值最大的三个谱权，连同其余正权之和与负权之和，可对固定能标的色逆耦合给出上界。在读取第八壳前，已登记这一判据将排除第一、第二枚枢轴的全程正色动能，并对第三枚不给出排除。三项符号均命中。在三个规范端点等式成立时，前两枚在 $5.6\times10^5\,\mathrm{GeV}$ 的色逆耦合分别低于 $-4.44$ 和 $-1.01$。第三枚由独立的五式全程正解确认。 [事前登记](https://github.com/the-omega-institute/trureturing-experiments/commit/0032eab2b9579c045a830ac7d2560c81a26209f2) · [三个谱指标的检验](https://github.com/the-omega-institute/trureturing-experiments/commit/d2bf1bcbad939f5e5e1e8520567ac01401c15931) · [第一、第二枢轴的端点分类](https://github.com/the-omega-institute/trureturing-experiments/commit/ce44cfcca620e0594b0258bd7e74290e92d77065) · [第三枢轴的全程正解](https://github.com/the-omega-institute/trureturing-experiments/commit/28ecbe3d8a103fdfe9127984624ae5b5c9bea216)

贝伦德球壳的极小圆弧给出了移动这些读出位置的几何尺度。第八壳使用的十九个站位满足球壳方程 $\|A\|^2=867$。逐对比较，恰有三条最短弦，平方弦长均为 12，三个原生读出锚各占一条弦的一个端点。由弦中点公式，三条弧的半角读数都是 $\kappa=1-12/(4\times867)=288/289$。从球面位置读出量子态还需指定对应规则。让球面弧和站位态的最短射影弧走过各自总角度的相同比例，第一枢轴沿整段均被排除。在球面弧长的四分之三处，第二枢轴有一组解满足三个规范端点，且在 $5.6\times10^5\,\mathrm{GeV}$ 取色逆耦合 $A_c=2$。其两个引力读数均偏离目标。 [最短弦、相干读出与区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/4723d6fe116ef727bd733cf8b70998a77eb06498/experiments/ch39-omega-research/replay/%E7%AC%AC%E5%85%AB%E5%A3%B3%E4%B8%89%E6%9D%A1%E8%B4%9D%E4%BC%A6%E5%BE%B7%E6%9C%80%E7%9F%AD%E5%BC%A7%E4%B8%8A%E7%9A%84%E6%9E%A2%E8%BD%B4%E6%94%AF%E6%92%91%E5%88%A4%E6%8D%AE.md) · [弧内的正色见证](https://github.com/the-omega-institute/trureturing-experiments/commit/01f3003dbd10efd0ee86ff271bc775bad3df5f36) · [同一球面点的两种读出](https://github.com/the-omega-institute/trureturing-experiments/commit/9da358bb84e952ea2bdc1c95d41f1a08b6bc8160)

在保持两端弦距比的读出下，球面弧的归一半角参数和站位态的半角参数能在内点同时取有理数，当且仅当 $2\kappa$ 是有理数的平方。对十九个站位的 171 对逐一做整数开方检验，恰好选出这三条最短弧，均有 $2\kappa=(24/17)^2$。在平方半径为 1083 的另一只十九点完整非负整数壳中，171 对均未通过。整体缩放保持这个判据。取第一条极小弧上的有理点 $P=(4195,1969,1969)/171$，其余两条弧取坐标轮换。这个点到两端的平方弦距之比为 $289/32$。让站位态到两端态的弦距保持同一比例，得到有理混合系数 $(168/457,425/457)$。在第八壳第二枢轴，三个规范端点可同时成立，且 $A_c(560000\,\mathrm{GeV})=2$。若令两条弧的半角正切各除以其终点值，再令所得比值相等，同一球面点给出 $(7/25,24/25)$，任何满足三个端点的解在该能标都满足 $A_c\le-2.834355$。[有理弦距与两种色读数](https://github.com/the-omega-institute/trureturing-experiments/commit/fce425eb473367d4501a817b19b328b4ac4fcf40) · [两个十九点完整整数壳的逐对检验](https://github.com/the-omega-institute/trureturing-experiments/commit/e07c10f1599065a1be8b2bcd79c36b43ee232e94)

同一路径可用有理参数取点。令 $t=v/(1+u)$，其中 $(u,v)$ 是两个站位态的实混合系数。在 $t=1/2,2/3,3/4$ 三处，第八壳第二枢轴的排除指标依次为正、负、正。对第九壳事前登记了相同的三个符号，实际得到正、负、负。最后一项推翻了这次外推，两壳使用的最短弦及读出系数完全相同。在最后一项，保留第八壳谱权、换用第九壳的响应表，指标仍为正。改用第九壳谱权，两张表都给出负值。沿用第九壳响应，只用第十壳零点高度更新平方弦长 804 的边相位，在同一有理点事前算得指标约为 $-0.976631$。第十壳完整读数为 $-0.972117$，绝对误差小于 $0.004514$。第十三壳提供了单时钟的反号例。 [有理读出](https://github.com/the-omega-institute/trureturing-experiments/commit/ce031f5833b86e36e5cebbb93531c65dd70be663) · [第九壳事前登记](https://github.com/the-omega-institute/trureturing-experiments/commit/1b6f430f916c454a4abecbcbbd733ef066af04ed) · [第九壳检验](https://github.com/the-omega-institute/trureturing-experiments/commit/6ce69d61ea42747b3c259675f4bbd623c94202b3) · [交换两壳谱权与响应表的检验](https://github.com/the-omega-institute/trureturing-experiments/commit/554ee1a90928600e02a8a15e515046cd3cdec6a5) · [第十壳事前数值与完整读数](https://github.com/the-omega-institute/trureturing-experiments/commit/1f082d752f748d29e86c7c4ae57497685a7e1259) · [同一规则的三次事前检验](https://github.com/the-omega-institute/trureturing-experiments/commit/60a53a6f2241951f0d5b85b0c5f330b3ad73c8a4)

取随后十二对互不重叠的相邻壳，从第 22 壳到第 23 壳，依此至第 44 壳到第 45 壳。三种规则都在相同的十二个目标上预测 $t=3/4$ 处的排除指标。三十六个预测区间全部公开后，才计算目标壳的完整读数。

| 从起始壳传递到目标壳的规则 | 符号命中 | 绝对误差小于 $0.15$ | 平均绝对误差（约） |
| --- | ---: | ---: | ---: |
| 沿用起始壳的指标 | 11/12 | 9/12 | 0.142138 |
| 按目标零点高度更新 804 边相位 | 9/12 | 6/12 | 0.350883 |
| 按目标零点高度更新 724 和 804 边相位 | 12/12 | 12/12 | 0.012186 |

[揭晓前公布的预测区间](https://github.com/the-omega-institute/trureturing-experiments/commit/39046f22b01b15f1ad05c0d865b558bb8c1388aa) · [十二个目标的完整读数与误差](https://github.com/the-omega-institute/trureturing-experiments/commit/d038de2c1c910714ab11113890760f0b7149f1ae) · [此前的六目标比较](https://github.com/the-omega-institute/trureturing-experiments/commit/7406722aae1519068b30a8920ea79f29ce0b49a4)

第五、第七壳都能在第三枚枢轴保持全程正动能。取第五壳任一满足端点五式且全程正动能的解。按原生谱的层号逐层比较，只要第七壳的第三枚枢轴满足真空条件，十九层中至少有一层的截止能量就须改变超过 $0.04M_P$。仅改变读数所用的谱基也无法实现这一步。若保留第五壳的同一个荷六正算子，允许任意非对角相干项，在第七壳谱基中读出的真空项仍小于 $-0.09689$，而目标为 $10^{-122}$。 [跨壳截止的必要变化](https://github.com/the-omega-institute/trureturing-experiments/blob/9844531a0f60d08236c33406b2a1be2d4bd12f81/experiments/ch39-omega-research/replay/ch39-fifth-seventh-cutoff-separation.py) · [同一正算子在两套谱基下的界](https://github.com/the-omega-institute/trureturing-experiments/blob/22834e1e734aa960f2c8a1c7179fd8b44d847322/experiments/ch39-omega-research/replay/ch39-fifth-seventh-common-positive-operator.py)

固定上文第五壳同时满足夸克、引力与规范条件的荷六算子。将三条最短弦分别从靠近极点的一端定向到远端，只在每条弦的两个端点之间混合站位态，其余站位保持不动。三条边共用一个实旋转角时，没有一个角度能同时达到第七壳第三枢轴的牛顿项和真空项目标。若实角可分别选择，恰需三条边。任取两条边，真空项始终低于 $-0.49$。 [同角排除与三边见证](https://github.com/the-omega-institute/trureturing-experiments/commit/5e8dc9a66c7abc8ce9b3c3d86bd293a7dedbd1bd) · [实旋转所需的最少边数](https://github.com/the-omega-institute/trureturing-experiments/commit/16abaa730477be996bc2a355bc26524cc4bd62b0)

若引入复相位，在三条定向弦上各施用一次同一二阶酉矩阵，也能同时达到第七壳的两个目标。这个矩阵和前述三个实角都按第七壳目标校准。仍取同一第五壳算子，在第八壳原生第三枢轴读出，让平方弦长相同的边共用一个门，其余站位不动。只用平方弦长为 12 的三条最短弦，任意共同酉矩阵都无法同时达到两项目标。再加入下一组三条平方弦长为 32 的弦，六条弦的端点互不重合，两组各按第八壳目标校准一个相位，即可精确达到 $K=1$ 和 $W=10^{-122}$，因此所需的最小平方弦长上限为 32。[第七壳的共同复门](https://github.com/the-omega-institute/trureturing-experiments/commit/dc8cd6b9d28eddf8fd30af6ccb62a2f8f72b9933) · [三条最短弦上的酉矩阵排除](https://github.com/the-omega-institute/trureturing-experiments/commit/0a913f06108fd4f9d96bfb1e259bd234da0cf482) · [第八壳所需的最小弦长范围](https://github.com/the-omega-institute/trureturing-experiments/commit/e51c507ce5926642e4e8d6f45663dc7486e23543)

从同一第五壳算子出发，把平方弦长不超过 52 的十二条边排成固定的四轮，每条边只施门一次，同长度的边共用一个门。两组不同的门角都能使第七、八壳各自的原生第三枢轴同时达到牛顿项和真空项的目标。第一组参数封存后，事前登记的外推是第九壳原生第三枢轴也能达标。实际读出的牛顿项为正、真空项为负，两项均失配。揭晓后构造的第二组参数在第九壳给出负的牛顿项和正的真空项。即使初态与门序固定，前两壳的四个等式也不能决定下一壳任一项的符号。[第九壳的事前登记](https://github.com/the-omega-institute/trureturing-experiments/commit/9364ec5e998a86ba03b38fd2323c67917fb4e0b8) · [第一组门角的留出读数](https://github.com/the-omega-institute/trureturing-experiments/commit/5591436b583cc992901157bfe900f1e04952903e) · [同一门序下的反例](https://github.com/the-omega-institute/trureturing-experiments/commit/79d86bab1ce5823dd6808407f631b512c983b4da)

保持同一组十二条有向短弦和四轮门顺序，七个门角独立变化时仍能精确保持六个引力目标中的五个。在两个校准中心附近，七个自由角各可向两侧变化 $10^{-6}$ 弧度。每个七角参数点在指定五角盒内都有唯一的调整，使第七、八壳各自的两项目标都成立。第一族还给出 $K_9=1$，活动五角的半宽为 $6\times10^{-5}$ 弧度。第二族给出 $W_9=10^{-122}$，半宽为 $5\times10^{-5}$ 弧度。在各自的整块十二维盒内，余下读数与目标的差分别满足
$$
-0.010113<W_9-10^{-122}<-0.010064,\qquad
-0.203912<K_9-1<-0.202978 .
$$
第一个区间属于第一族，第二个区间属于第二族。细分五个活动角后，区间计算在七个自由角的全部取值上验证了预条件五式映射在活动盒内为压缩映射。两盒之外能否同时实现六个目标仍待判定。 [五式校准族](https://github.com/the-omega-institute/trureturing-experiments/blob/d89fba8472ea34aed3e657fa3238f1a4065bb368/experiments/ch39-omega-research/replay/ch39-three-shell-radius52-five-families.md) · [区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/d89fba8472ea34aed3e657fa3238f1a4065bb368/experiments/ch39-omega-research/replay/ch39-three-shell-radius52-five-families.py)

只改变两轮 52 弦门的相对符号，三壳的六个目标就能同时实现。沿原来的十二条弦依次施 $G_{12},G_{32},G_{52},-G_{52}$，每轮三条边共用一个门。最后的负号使该轮六个端点的振幅反号，与其余十三个站点的干涉随之改变。三个可调门共十二个角，固定其中六个，对另六个角做区间校准，同一个第五壳算子在第七、八、九壳的第三枢轴都精确给出 $K=1,\ W=10^{-122}$。固定这组门后，第十壳读得 $1.1134<K_{10}<1.1152$ 和 $-0.00955<W_{10}<-0.00937$，两个偏离目标的方向都与预登记预测一致。末轮负号是这项构造引入的离散选择。两轮 52 弦强制同号时的六式可达性仍开放。[固定末轮符号的区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/a163c19610f94de225de6e2b0c22a0c56aad75a9/experiments/ch39-omega-research/replay/ch39-three-shell-final-sign.md)

末轮负号可看作相位 $e^{i\phi}$ 在 $\phi=\pi$ 的取值。设 $P$ 投影到末轮触及的六站，$U_\phi$ 为末轮采用 $e^{i\phi}G_{52}$ 时的输运，则 $U_\phi=(I-P+e^{i\phi}P)U_0$。站点 $9,13$ 分别只参加第三、第四轮，且都在定向弦的第二端。因此 $U_\phi$ 在这两站的对角元是 $d,e^{i\phi}d$，其中 $d=(G_{52})_{22}$。写 $z=e^{i\phi}$，记 $b,d$ 与 $b',d'$ 分别为原门和同号共门的第二列。两片叶子的原输入列在各自对角元以外的长度均为 $|b|$，候选列的相应长度均为 $|b'|$。令 $\eta=\|U_\phi-V\|_{\mathrm{op}}$。比较这两对单位向量的距离，得到
$$
\eta^2\ge 2-2|b||b'|-2\min\{\operatorname{Re}(\bar d d'),\operatorname{Re}(\bar z\bar d d')\}.
$$
最小值至多为两者的平均，而该平均不超过 $|d||d'||1+z|/2$。用 $|b'|^2+|d'|^2=1$ 和 Cauchy–Schwarz 不等式，取 $L=|z-1||d|/2$，得到
$$
\|U_\phi-V\|_{\mathrm{op}}\ge \sqrt{2-2\sqrt{1-L^2}}.
$$
$L>0$ 时这个下界严格大于 $L$。若原门是对角门，选 $d'$ 为 $d,zd$ 的单位圆短弧中点，并让左上元的平方等于 $za^2$，即可取到该界，其中 $a$ 是原门的左上元。[两叶输入列的核验](https://github.com/the-omega-institute/trureturing-books/issues/1627#issuecomment-7232485216)

若 $d=0$，酉性使两个对角元都为零。记右上、左下元为 $b,c$。两轮的三组弦各构成一颗二边星，中心为 $a$，第三、第四轮的叶子分别为 $p,q$。合成后 $e_a\mapsto c e_p$，$e_p\mapsto e^{i\phi}bc\,e_q$，$e_q\mapsto e^{i\phi}b\,e_a$。两轮都改用右上元为 $e^{i\phi}b$、左下元仍为 $c$ 的同一酉门，就复制了这三个映射。因此末轮相位能被同号共门精确吸收，当且仅当 $e^{i\phi}=1$ 或 $d=0$。

一般情形也有显式上界。令 $w^2=z$ 且 $\operatorname{Re}w\ge0$。将两轮的门同时改为 $\operatorname{diag}(w,1)G_{52}\operatorname{diag}(1,w)$，并保留前两轮。在每颗星上，误差算子的早叶列与另外两列的像正交。前者的范数是 $|1-w|\sqrt{|ab|^2+|d|^2}$，后两列共用一个像方向，沿该方向的行范数为 $|1-w|\sqrt{|ac|^2+|d|^2}$。两者相等，故这组门给出的误差为 $|1-w|\,|d|\sqrt{2-|d|^2}$。三颗星的直和与前两轮的酉输运都保留该算子范数。[共门显式构造](https://github.com/the-omega-institute/trureturing-books/issues/1627#issuecomment-7232623572)

小相位下还能求出最优误差的首项。记 $D=|d|$，则同号重选的最小误差为
$$
\frac{D}{\sqrt{2(1+D^2)}}|\phi|+O(\phi^2).
$$
这里的余项常数允许依赖原门。消去原门的相位后，在线性化的单星上，两个正交试验向量给出这个下界。其中的输入只落在两片叶上，故重选前轮的门也无法减小它。反向取一个厄米生成元重选共门，使线性残差的谱为零和该系数的正负值，便达到首项。对有混合的原门，两片叶的列也迫使每个误差趋零的候选靠近原门，因此局部计算控制了最优值。[首项的精确计算](https://github.com/the-omega-institute/trureturing-books/issues/1627#issuecomment-7232674150)

固定三门和第五壳源 $H$，记 $H_0=U_0HU_0^*$。末轮相位只改变六站与其余十三站间的交叉块，故
$$
\|U_\phi H U_\phi^*-H_0\|_{\mathrm{op}}
=2|\sin(\phi/2)|\,\|PH_0(I-P)\|_{\mathrm{op}}.
$$
把负号证书中的末轮乘数改为区间 $-\exp(i[-10^{-7},10^{-7}])$，并保留原来的六个固定角和六个活动角共用的一个六维盒。对每个 $|\phi-\pi|\le10^{-7}$，预条件映射的自映行界小于 $0.726791$，所以活动角盒内有唯一一组角度同时满足三壳六式。允许重新选门的同号六式可达性仍开放。[相位下界与交叉块恒等式](https://github.com/the-omega-institute/trureturing-books/issues/1627#issuecomment-7231068482) · [退化门的显式构造](https://github.com/the-omega-institute/trureturing-books/issues/1627#issuecomment-7231094749) · [相位区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1627#issuecomment-7231273037)

若同时重选三个门，同号输运能得到已知负号解的源算子吗？固定第五壳源和十二条定向弦，负号解所在六维角盒内的每个输运后源算子，与全部同号共门所得算子的算子范数距离都大于 $1.2\times10^{-5}$。两条重本征线提供了这一区分。在三条射线的早、晚两片叶上逆推，负号门以相反的符号留下同一对角元，同号门在两处留下相同的对角元。六组读数足以分辨这两个系数，而未受门作用的站点 $14$ 固定了两条重线各自的相位。因此，同号六式若有解，必须由与这个负号角盒相隔正距离的算子实现。[两条重本征线给出的距离界](https://github.com/the-omega-institute/trureturing-experiments/blob/a646b9d10eed33e413ee0bd2b65125c674025e2d/experiments/ch39-omega-research/replay/ch39-three-shell-source-phase-distance.md)

**消去一个相位（`ARGUED`）。** 固定前两门与 $G_{52}$ 的第一行 $(a,b)$，其第二行是 $(-h\bar b,h\bar a)$，其中 $h=\det G_{52}$。按早、晚两轮相乘后，改变 $h$ 只将三颗二边星的六片叶子同时乘以 $h$。以 $X(h)$ 记输运后的自伴算子。对三壳的 57 条归一化谱线 $u_i$，实读数 $A_i=u_i^*X(h)u_i$ 共有同一个参数 $t=(\Re h,\Im h)$，写成 $A=m+Mt$，其中 $\|t\|_2=1$。给定 $A$，先检查 $A-m$ 是否落在 $M$ 的列空间。若 $M$ 秩为二，原像唯一且须为单位向量。秩为一时，最短原像的长度至多为一便可沿核补足，留下一个或两个相位。秩为零时，若 $A=m$，整个相位圆都可行。这样可将公共相位的存在性化为线性方程与单位圆的相容性。其余门角仍须和作用于这些读数平方的六个热方程联立。[相位消元与三壳振幅](https://github.com/the-omega-institute/trureturing-books/issues/1627#issuecomment-7234045041)

**强度松弛（`ARGUED`）。** 若只约束两条重线的逐站强度，并允许任意相位来恢复正交，已知负号解就为该松弛提供了六读数见证。末轮的对角符号保留每条重线的逐站强度和两线的正交性，同时改变跨站相干。因此全域判定还需要约束同号门产生的相干。[所用负号见证（`CERT`）](https://github.com/the-omega-institute/trureturing-books/issues/1627#issuecomment-7234053080)

**只改变公共相位时的排除（`CERT`）。** 将负号证书中心的前十一个角固定，只让同号重复 $G_{52}$ 的整体相位绕行一周。每壳投影振幅来自整体相位的至多二次复多项式。Arb 的 316 次区间求值覆盖全圆，每个终盒至少有一个热读数余项避开零。因此这个一维切片无法同时满足六式。允许其余门角共同变化时的可达性仍开放。[固定输入版本和全圆复算](https://github.com/the-omega-institute/trureturing-experiments/blob/be74a3657a65f06b756d49db4bb81bb37344d67d/experiments/ch39-omega-research/replay/ch39-pinned-interval-replays.md#same-sign-repeated-gate-with-one-free-phase)

前三壳的六个等式对第十壳还留下多少自由？保留相同的第五壳源、十二条弦和末轮负号，重新选择三个门。固定其中四角，其余八角在一个区间盒内调整。任取 $|u|\le 4\times10^{-6}$、$|v|\le 5\times10^{-7}$，都能选出同一组门，使前三壳保持上述六个等式，并在第十壳同时读得 $K_{10}=1+u$、$W_{10}=10^{-122}+v$。取 $u=v=0$ 即配平四壳八式；取偏移的四种符号组合，则两项偏离的方向可以独立改变。此处第十壳也参与校准，真空尺度仍是输入。 [四壳校准与第十壳响应的区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/c6bbae236604130b5618b1c906ed36e8c532faf9/experiments/ch39-omega-research/replay/ch39-four-shell-final-sign.md)

固定这组门后，第十一壳提供了留出检验。取第十一壳自身的第三枢轴，在整个四壳校准角盒上得到 $0.37799<K_{11}<0.37885$、$0.06957<W_{11}<0.06970$。事前预测的方向是 $K_{11}>1$、$W_{11}<0$，两项均被推翻。这个结果也约束重新选门的幅度。以算子范数度量，在原盒内任一输运后源算子的 $0.009$ 邻域内，每个同谱源的第十一壳真空读数仍高于目标 $10^{-122}$。若要在五壳同时校准，新的输运后源必须离开整个邻域。[第十一壳的留出读数与邻域界](https://github.com/the-omega-institute/trureturing-experiments/blob/3d9dbd921b88455cc7ed17e6153854f8946f72ae/experiments/ch39-omega-research/replay/ch39-four-shell-eleventh-holdout.md)

重新选择三枚共用门，可以看出前四壳的校准对第十一壳约束了多少。保持前八项读数精确成立，第十一壳的牛顿读数 $K_{11}$ 可以在 $\{0.40,0.44\}$ 中任选，真空读数 $W_{11}$ 可以独立在 $\{0.05,0.06\}$ 中任选，四种组合都能达到。在每组读数附近，牛顿读数变动至多 $0.000003$、真空读数变动至多 $0.000000375$ 时，整个矩形中的目标也都可达。每组分别固定两个门角，用其余十个角的区间界给出对应解。同一电路能否在五个壳上都达到 $(1,10^{-122})$ 仍开放。[两项读数的条件可达范围](https://github.com/the-omega-institute/trureturing-experiments/blob/3a513fdb9d79b8082400ce116f4ef07e310db415/experiments/ch39-omega-research/replay/ch39-five-shell-conditional-targets.md)

还可以保留这十二条弦和四轮顺序，让第四轮独立选门。每轮的三条弦仍用同一枚门，五个壳也共用整套电路。在第七至十一壳各自的原生第三枢轴上，五个真空读数可同时达到 $W_j=10^{-122}$，前四个牛顿读数同时达到 $K_j=1$。在这些等式成立时，第十一壳的牛顿读数可取 $0.70$ 或 $0.72$，每个值都有独立的十维角盒证书。独立末轮改变了可观察的混合幅度：叶站 $9$、$13$ 各只参加一轮，若后两枚门仅差一个相位，这两个站点回到自身的振幅必定等模。解盒中的输运与所有这类输运的算子距离都大于 $0.01$。五壳同时达到原牛顿与真空目标的可能性仍开放。[五壳真空校准、门的相位判据与区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/93664fc0761e87ada11fb3fff474ac99149f7763/experiments/ch39-omega-research/replay/ch39-five-shell-independent-fourth.md)

如果同一轮中有一条弦可单独选门，五个壳的全部原引力目标就都可达到。仍取同一第五壳源、这十二条定向弦和四轮顺序。单独选门的弦可取第二轮的 $(1,3)$、第三轮的 $(6,9)$ 或 $(8,16)$、第四轮的 $(6,13)$ 或 $(7,10)$。每种选择各有一套五枚门，使第七至十一壳在各自原生第三枢轴上同时给出 $K_j=1$、$W_j=10^{-122}$。这些壳都参与了校准。对事前指定的 $(6,13)$ 方案固定全部门，第十二壳的整盒留出读数为 $0.170<K_{12}<0.172$ 和 $0.1030<W_{12}<0.1033$，两项都与事前预测方向相反。[五种五壳校准与第十二壳检验](https://github.com/the-omega-institute/trureturing-experiments/blob/d204b150c860ac295cd97f8cb358047ad55abda4/experiments/ch39-omega-research/replay/ch39-five-shell-split-bond.md)

给第二轮的 $(0,2)$ 和第四轮的 $(6,13)$ 各自单独设门。从同一第五壳源出发，这六枚门使第七至十二壳在各自原生第三枢轴上同时满足 $K_j=1$ 和 $W_j=10^{-122}$。六个壳都参与校准。二十四个门角固定十二个，余下十二个用于求解十二项读数。区间计算先合并同一第五壳源对六壳的扰动贡献，再取绝对值，得到角盒的最大半宽小于 $2.452\times10^{-7}$、自映比小于 $0.91301$，且整盒上严格压缩。只拆一条弦能否校准全部六壳仍开放。[六壳区间证书](https://github.com/the-omega-institute/trureturing-books/issues/1743#issuecomment-7235856614) · [钉版区间复算 `verify`](https://github.com/the-omega-institute/trureturing-experiments/blob/ce1dad241f670cf05fb1f03c99a7a78a08bc8cfd/experiments/ch39-omega-research/replay/ch39-six-shell-correlated/certify-correlated-shells.py#L18)

若分六轮在平方弦长不超过 56 的全部十八条边上各施门一次，同长度仍共用一个门，则可用第七、八、九壳的六项目标共同校准这四个门，使同一第五壳算子共轭一次后在三壳各自的原生第三枢轴都精确给出 $K=1$ 和 $W=10^{-122}$。第十壳的两个目标事先登记。对封存参数盒内每个满足前三壳六式的解，第十壳原生第三枢轴都给出 $1.07020<K_{10}<1.07540$ 和 $-0.002820<W_{10}<-0.002444$，两项均失配。能否由同一算术联络预先给出跨壳输运，仍是开放问题。 [三壳六式的共同解](https://github.com/the-omega-institute/trureturing-experiments/commit/9e2b8abfe862acb15667d5a0154731a67e491a95) · [第十壳的事前登记](https://github.com/the-omega-institute/trureturing-experiments/commit/062393b79f354aedffa0c211fedb458e5dfa2e35) · [第十壳的区间读数](https://github.com/the-omega-institute/trureturing-experiments/commit/2326ecde013a0e40d6487cb52bd10ae519edf08a)

已知的共轭算子与整个截止 52 的算子族之间有正的距离。固定同一个第五壳源，用原四轮和任意三个同长共门所得的每个算子，与截止 56 的已认证角盒内每个算子的算子范数距离都大于 $0.0325$。有三个站点在第一轮同时受门作用，后三轮都不再触及它们。因此最高本征向量在这三个站点上的分量必是两个固定源向量的线性组合，且两个公共系数的模平方和为一。沿 $(2,2+3i,-1+2i)$ 的投影给出分离界：即使选取最接近的相位，截止 56 的盒内最高本征向量与所有满足这一约束的归一化最高本征向量之间的距离仍大于 $0.10$。再用最高与次高本征值之差，即得算子距离下界。另一个截止 52 的算子能否再现同样的六个标量读数，仍待确定。 [算子距离下界](https://github.com/the-omega-institute/trureturing-experiments/blob/c3b1887b274a227d3827658b9ee337d3447af92d/experiments/ch39-omega-research/replay/ch39-gravity-radius52-leaf-bound.md) · [区间计算](https://github.com/the-omega-institute/trureturing-experiments/blob/c3b1887b274a227d3827658b9ee337d3447af92d/experiments/ch39-omega-research/replay/ch39-gravity-radius52-leaf-bound.py)

十二条短边上的门可以同时满足三壳的引力条件，并使三个端点弱差归零。取第五壳的荷六算子，让平方弦长不超过 $52$ 的十二条边各作用一次，每条边独立选一个只混合两个端点的 $U(2)$ 门。四轮的平方弦长依次为 $12,32,52,52$，每轮的三条边互不相交。这些门合成一次保留源谱的酉共轭。在原匹配能标 $1.176397\times10^{14}\,\mathrm{GeV}$，用全部九项目标校准这组门后，第七、八、九壳各自的原生第三枢轴都精确给出牛顿项 $K=1$、真空项 $W=10^{-122}$ 和弱差 $D=0$。按本征值递增给谱线编号，三壳的低截止依次落在第一、第十六、第一条线上，约为 $522$、$896$、$545\,\mathrm{GeV}$。第九壳第一、十六条线承担了几乎全部正权重。即使允许任意酉共轭，弱差归零也要求这两条线中较低的截止小于 $2241\,\mathrm{GeV}$。再加上真空条件，它必须低于 $1888\,\mathrm{GeV}$。单独在第九壳，三式可以同时成立且较低的截止严格位于 $1887$ 与 $1888\,\mathrm{GeV}$ 之间。若从同一第五壳算子出发，按原定方向和次序走完平方弦长至多 $56$ 的十八条边，六轮中同长边共用一个 $U(2)$ 门，三壳的弱差仍可同时归零。但在任何这样的弱差解上，只要第九壳的真空项 $W_9\ge0$，牛顿项便满足 $K_9<-2.5$，无法达到 $K_9=1$。这就排除了这组六轮共门布局的九式共同解。更长弦或其他布局能否用共门达标，仍待确定。[十二条短边的区间构造](https://github.com/the-omega-institute/trureturing-experiments/blob/7825590bdc72fc7ad8dcd3126634a660c7eb0445/experiments/ch39-omega-research/replay/ch39-twelve-independent-gates-nine.py) · [一般酉共轭的构造](https://github.com/the-omega-institute/trureturing-experiments/blob/8983f28b250ce4251623dcaf26041e35dafce2bd/experiments/ch39-omega-research/replay/ch39-common-three-shell-nine-endpoints.py) · [第九壳的两线截止界](https://github.com/the-omega-institute/trureturing-experiments/blob/61cc9e0de0e4ff6fb548cfdf72c0d8140340caa1/experiments/ch39-omega-research/replay/ch39-ninth-gravity-weak-two-line-threshold.py) · [同长共门的弱差解](https://github.com/the-omega-institute/trureturing-experiments/blob/519c9f00e6b777d7ccde2e3ca1643859ccf28741/experiments/ch39-omega-research/replay/ch39-shared-four-gates-weak-boxes.py) · [第九壳引力界](https://github.com/the-omega-institute/trureturing-experiments/blob/519c9f00e6b777d7ccde2e3ca1643859ccf28741/experiments/ch39-omega-research/replay/ch39-shared-block-ninth-gravity.py)

若放开弦长限制，只要求输运与坐标三循环对易，则从同一第五壳初态出发，可以找到一个酉输运，在第七至第十壳各自的原生第三枢轴同时精确满足 $K=1$、$W=10^{-122}$ 和 $D=0$。这四个壳都参与了十二式的校准。固定这组参数后，在事前登记的第十一壳读得 $K_{11}\approx0.890$、$W_{11}<0$、$D_{11}<0$，三项目标全部失配。固定第五壳初态，只要求弱差归零时，另一个与坐标三循环对易的输运能从第七壳连续匹配到第十二壳。这个上限恰为六壳，因为即使重新校准，也没有一个这样的输运能使第七至第十三壳的弱差全部归零。对任何与坐标三循环对易的酉输运，第七至第十二壳的十八个无量纲读数中，至少一项与其目标的绝对偏差严格大于 $10^{-6}$。因此，从第七壳起连续满足三项目标的最大壳数 $L$ 满足 $4\le L\le5$。这类输运能否同时满足五壳十五式，仍是开放问题。[四壳校准](https://github.com/the-omega-institute/trureturing-experiments/blob/c7e562f381bb15257edeedc14a5d91ca457935d5/experiments/ch39-omega-research/replay/ch39-four-cyclic-twelve.py) · [第十一壳事前登记](https://github.com/the-omega-institute/trureturing-experiments/commit/3d12a9998fb24ccd42d5ddd68ba907638d4f3eb4) · [留出读数](https://github.com/the-omega-institute/trureturing-experiments/blob/b775744b3a4620fcb6ac33dd7814165c134af30a/experiments/ch39-omega-research/replay/ch39-four-cyclic-eleventh.py) · [六壳弱差共同解](https://github.com/the-omega-institute/trureturing-experiments/blob/25f0302c4dc4fd7210bb5a22620f30695035a481/experiments/ch39-omega-research/replay/ch39-six-cyclic-weak-horizon.py) · [七壳弱差排除界](https://github.com/the-omega-institute/trureturing-experiments/blob/3f62198e5d5ccc488c4da3475580e57f4012569d/experiments/ch39-omega-research/replay/ch39-seven-cyclic-weak-horizon.py) · [六壳统一误差界](https://github.com/the-omega-institute/trureturing-experiments/commit/7daf8989ad2fd3c40933297e7ec7465605b1dae7)

若只要求酉输运保持七维三循环不变子空间，它也会保持该空间的十二维正交补。五壳构造在这个正交补内混合两个六维非平凡字符空间。从同一第五壳源出发，一个这样的输运在第七至第十一壳各自的原生第三枢轴精确满足全部十五式，五个壳都参与校准。固定这一组参数后，事前登记的第十二壳给出 $1.24228<K_{12}<1.24291$、$W_{12}<0$、$D_{12}<0$，三项均偏离目标。七壳排除只用到输运保持七维子空间，因为两条加权重列投影到它的总平方范数也随之保持。因此，从第七壳起，这个较大输运族连续满足三项目标的最大壳数 $L$ 满足 $5\le L\le6$。[五壳十五式](https://github.com/the-omega-institute/trureturing-experiments/blob/0d195aa47fe779ba67c1372160463a5eb687c87a/experiments/ch39-omega-research/replay/ch39-five-trivial-fifteen.py) · [第十二壳事前登记](https://github.com/the-omega-institute/trureturing-experiments/commit/1aad0f521a0ceb5b3bc4e1027212a7b9f1a9b299) · [留出读数](https://github.com/the-omega-institute/trureturing-experiments/blob/bf273cb553077e4e8376cf64b9ac6198d4fa1831/experiments/ch39-omega-research/replay/ch39-five-trivial-twelfth.py) · [七壳投影界](https://github.com/the-omega-institute/trureturing-experiments/blob/3f62198e5d5ccc488c4da3475580e57f4012569d/experiments/ch39-omega-research/replay/ch39-seven-cyclic-weak-horizon.py)

若允许在十九个站位间作任意酉输运，从同一第五壳源出发，有一个保持源谱的输运能在第七至第十二壳各自的原生第三枢轴同时精确满足全部十八式。这六个壳都参与校准。固定参数后，事前登记的第十三壳读得 $1.13389<K_{13}<1.13391$、$W_{13}<0$、$D_{13}<0$，三项目标全部失配。另一个区间证书覆盖七壳的全部 972 种候选低谱线组合。对任意同谱输运，若第七至第十三壳均满足 $D_j\ge-0.001$，则第十壳必有 $W_{10}<-10^{-4}$。因此七壳同时达到弱差与真空目标已不可能。结合上述六壳构造，一般同谱输运从第七壳起能连续匹配全部三项目标的最大壳数恰为六。若只要求同一输运使第七至第十三壳的弱差归零，至少须动八站，十九站中恰有 32 个八站集合可行，其余站位保持不动。允许按目标壳重新校准时，八站支撑最多连续匹配十一壳（第七至第十七壳）。要匹配十二或十三壳，最少都须动九站。怎样预先选出可行支撑？对上述 32 个集合，集合内两站的中点或三等分点总能严格落入集合外四站所成的四面体。因此即使允许阈值并列，也没有一个方向能把可行的八站排在最高或最低八位。十九站到球心等距，到任意锚点的平方距离取任意实权和，只要分数非常数，也只给出一种方向排序。第五壳任一原生谱线的站位 Born 权排序同样选不中。看过分类后，按第二坐标的 $(y-13)^2$ 取最高八站，可选中 $\{1,2,3,4,7,10,12,15\}$（站号从零起），入选最低分 100，落选最高分 64。算术联络能否在校准前确定所需的输运，仍是开放问题。 [六壳十八式](https://github.com/the-omega-institute/trureturing-experiments/blob/0b4c4d72af33135e20a85019f50edbf4d3081d37/experiments/ch39-omega-research/replay/ch39-six-unrestricted-eighteen.py) · [第十三壳预登记](https://github.com/the-omega-institute/trureturing-experiments/commit/3ba21eb6386b01bbc5ae13352b81141067ceb938) · [第十三壳留出读数](https://github.com/the-omega-institute/trureturing-experiments/blob/5791deb30ac498737e3956633ea1f8be3c96eb7c/experiments/ch39-omega-research/replay/ch39-six-unrestricted-thirteenth.py) · [七壳统一排除](https://github.com/the-omega-institute/trureturing-experiments/blob/eb62aeef88e434bfcdc242c57da4e2929dfff150/experiments/ch39-omega-research/replay/ch39-seven-unrestricted-vacuum-weak.py) · [八站支撑全分类](https://github.com/the-omega-institute/trureturing-experiments/blob/32f649930ad4f045417b30d008c7590ca2720d20/experiments/ch39-omega-research/replay/ch39-eight-optimal-classification.py) · [方向、锚距与单谱线的排序检验](https://github.com/the-omega-institute/trureturing-experiments/blob/32f649930ad4f045417b30d008c7590ca2720d20/experiments/ch39-omega-research/replay/ch39-eight-native-port-rankings.py) · [二次分数的严格截取](https://github.com/the-omega-institute/trureturing-experiments/blob/58bd892348f9e2c8cce9b8198107e1e3a916149e/experiments/ch39-omega-research/replay/ch39-eight-polynomial-rankings.py) · [八站的十一壳上限](https://github.com/the-omega-institute/trureturing-experiments/blob/5cf1bd689a33cc6fd43d5b90cf7c7489839a19ef/experiments/ch39-omega-research/replay/ch39-twelve-weak-fixed-pole-obstruction.py) · [九站的十三壳构造](https://github.com/the-omega-institute/trureturing-experiments/blob/6a9aedc4ef9dd7c7689c051a3a4fb04dbe04ac77/experiments/ch39-omega-research/replay/ch39-thirteen-weak-nine-sites.py)

按预先登记的规则把第五壳生成元原样用于第六壳，上、粲、下、奇四个汤川耦合在任意三代空间都落在各自的参考窗外。顶和底各自可以覆盖整个参考窗。若为两者分别选取三代空间，可达的耦合对填满一个矩形。要求共用同一个三代空间后，可达范围恰好是沿对角线切出的一个闭三角形。取三循环固定的二维空间，再添一条由两种字符混合的直线作为第三个方向。改变混合比例就能走完整条斜边。顶耦合落在参考窗内时，底耦合能达到的最小值约为 $0.016525$，已经高于底窗上端 $0.01410$。[第六壳的夸克留出检验](https://github.com/the-omega-institute/trureturing-experiments/blob/fc6c363ae52c9331d7be74a5772b00b22b76eb4d/experiments/ch39-omega-research/replay/ch39-sixth-repeated-quark-holdout.py) · [共同三代空间的可达三角形](https://github.com/the-omega-institute/trureturing-experiments/blob/f3f2884384c7f2407e6f04207a5f2f27e8e977e9/experiments/ch39-omega-research/replay/ch39-sixth-heavy-frontier.py)

从 $M_Z$ 走到交汇点，色逆耦合 $A_c$ 必须沿途为正。写 $x_i=Q_i^2/M_P^2$，称 $x_i<10^{-6}$ 的层为低截止层。固定第四壳第三枢轴的权重和 $N+1$ 的荷六源谱，单在交汇点满足三条中性规范等式，最少需要三个低截止层。上述夸克与引力联合解恰好用了三个。至多三层时，所有端点匹配解都有 $A_c(5.6\,\mathrm{TeV})<-1$。要在该处也保持正色动能，最少需要四层。一个四层解从 $5.59$ 到 $5.61$ TeV 保持色项和中性动能矩阵正定，但在 $1$ TeV 有 $A_c\approx-4.21$。[端点所需的最少低截止层数](https://github.com/the-omega-institute/trureturing-experiments/blob/3aac25946709eb5b75879592f803e362b230f783/experiments/ch39-omega-research/replay/ch39-fourth-third-pivot-minimum-low-cutoffs.py) · [联合解的沿程动能](https://github.com/the-omega-institute/trureturing-experiments/blob/b560e6f5301977c97fc00ec844d8bf5ddc613710/experiments/ch39-omega-research/replay/ch39-fourth-third-pivot-joint-box-kinetics.py) · [三层低截止的沿程界](https://github.com/the-omega-institute/trureturing-experiments/blob/3aac25946709eb5b75879592f803e362b230f783/experiments/ch39-omega-research/replay/ch39-fourth-third-pivot-three-low-path-obstruction.py) · [四层构造的正定区间](https://github.com/the-omega-institute/trureturing-experiments/blob/a7b9a14f59cc0e946ac5ea547e2a98bfd49462b2/experiments/ch39-omega-research/replay/ch39-fourth-third-pivot-four-low-kinetic.py)

在原匹配能标，单独要求端点三条规范等式时，全程正动能可以实现。十九层中最少恰需九个低截止层。八层的所有位置组合均已排除，九层已有全程正解。再要求同一输运给出 $K=1$ 和 $W=10^{-122}$，第四壳就遇到了全域障碍。两条引力条件迫使六个绝对权重最大的层中至少一层有 $x_i>10^{-6}$。无论是哪一层，只要端点三条规范等式成立，在 $5.6\times10^{3},\,5.6\times10^{5},\,5.6\times10^{7},\,5.6\times10^{9},\,5.6\times10^{11}$ GeV 这五个能标中，至少一处的色逆耦合或电磁动能系数严格为负。前两枚枢轴已在端点被排除。固定原荷六源谱和本节的一圈破缺背景，令 $M_0=1.176397\times10^{14}$ GeV。对 $M_0e^{-1/16}\le M\le M_0e^{1/16}$ 的每个匹配能标，第四壳的三枚原生枢轴都无法兼顾两条引力条件、三条规范等式和全程正动能。即使每个能标都可重选酉输运，这个障碍仍然成立。[低截止层数下界](https://github.com/the-omega-institute/trureturing-experiments/commit/2ce911b26844e56fe3ef5cef1349cacf0632676f) · [九层的全程正解](https://github.com/the-omega-institute/trureturing-experiments/blob/33732348f01eba3f880262c4ed5096847069f078/experiments/ch39-omega-research/replay/ch39-fourth-third-pivot-sparse-positive-path.py) · [引力矩强制的大权层](https://github.com/the-omega-institute/trureturing-experiments/blob/506a39f5e28ed5c19d39004aadd3df9349365b9f/experiments/ch39-omega-research/replay/ch39-fourth-third-pivot-strong-gravity-cutoff.py) · [五个能标的全域排除](https://github.com/the-omega-institute/trureturing-experiments/blob/eee33b96faaef1ef947a108224efcdff5ca99807/experiments/ch39-omega-research/replay/ch39-fourth-third-pivot-global-kinetic-obstruction.py) · [连续匹配能标的三枢轴排除](https://github.com/the-omega-institute/trureturing-experiments/blob/44572bff3dbfa4cc7db552b18dcc859346e9ee31/experiments/ch39-omega-research/replay/ch39-fourth-third-pivot-kinetic-energy-band.py)

更致命的测试是**固定全部物理质量、微调紫外截止 $Q$**。利用热核递推 $2E_3(u) + uE_2(u) = E_2(u) + uE_1(u) = e^{-u}$，在匹配点 $K = 1,\; C = c$ 对 $x = Q^2/M_P^2$ 求导，立得

$$
C' + (3x + 2c)K' = \frac{x}{4\pi}\sum_{\mathrm{vis}}(6\alpha_k - g_k)\exp\!\left(-\frac{z_k}{x}\right).
$$

因为每个最小耦合实单态都精确满足 $6\alpha - g = 6(1/6) - 1 = 0$，**全部隐单态在这条斜率组合中逐项消去**！仅凭可见谱便锁定 $\max(|\dot{C}|, |\dot{K}|) > 0.68$，排除了 $G$ 与 $\Lambda G$ 对截止同时驻定的可能。对**任意**已匹配 $K = 1, C = 10^{-122}$ 的隐实单态谱，只要把截止相对上调 **$7.2\times 10^{-117}$**，宇宙学常数就已经严格转负；而在上述 $311$-单态实例中，首次过零翻号仅需相对上调约 **$4.22\times 10^{-120}$**（[共用截止与正曲率窗口证书](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-chiral-shared-gravity-spectrum.py)）：

| 正零点编号 | $311$ 单态实例首次过零的相对截止增量 $(Q - Q_0)/Q_0$ | 任意匹配隐实单态谱的通用转负上界 |
| :---: | :---: | :---: |
| #12207 | $(4.217575,\, 4.217579)\times 10^{-120}$ | $< 7.2\times 10^{-117}$ |
| #11661 | $(4.217566,\, 4.217570)\times 10^{-120}$ | $< 7.2\times 10^{-117}$ |
| #11934 | $(4.217440,\, 4.217444)\times 10^{-120}$ | $< 7.2\times 10^{-117}$ |

这条排除针对单一截止。若不加隐场，只取三枚候选的可见谱，把截止换成形状固定、整体标度可调的归一有符号截止测度，牛顿读数与曲率读数就可以对共同截止标度同时驻定，但只能到有限阶：对任何谱，只要测度的支撑紧且离开零，两种读数都不能在一个截止区间上恒等于非零常数。两点测度在匹配 $K = 1$ 时不能使真空项驻定；四点测度可以同时精确给出 $K = 1$、$\Lambda G = 10^{-122}$ 与一阶驻定，曲率沿共同标度取局部极大，截止整体相对移动约 $10^{-58}$ 才转负；#11661 上的六点测度达到二阶驻定，整体下调约 $7.1\times 10^{-38}$ 才转负，上调一侧在 $1.4\times 10^{-37}$ 以内保持为正。三点不够。对三枚候选的可见谱与一切 $|c| \le 10^{-15}$（$c$ 为所要求的 $\Lambda G$ 值），任取三个互异节点 $0<x_1<x_2<x_3\leq1$（$x=Q^2/M_P^2$），都不能同时给出 $K = 1$、曲率读数 $c$ 与对共同标度的一阶驻定。三点解要求一条由归一化响应构成的曲线上两道二阶除差同时为零；三个节点都满足 $\log x\leq-22.5$ 时，两道除差的一个固定组合在整段上定号，其余情形用除差核的凹性，把 $-26.875\leq\log x\leq-25.3125$ 内可能为正的部分压在其右侧的加权负部之下。先前在 #11661 上逐段得到的同侧组合与含小节点组合的排除，都是它的特例（[区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/6cf5c0a4c0f106e5857fd84af3f1fe9cc327d771/experiments/ch39-omega-research/replay/ch39-three-cutoff-stationarity.py) · [三点不可能](https://github.com/the-omega-institute/trureturing-experiments/blob/0382ed8bb2cd901b85f322063845a616acca1b88/experiments/ch39-omega-research/replay/%E4%B8%89%E7%82%B9%E6%88%AA%E6%AD%A2%E4%B8%8D%E8%83%BD%E5%AF%B9%E5%85%B1%E5%90%8C%E6%88%AA%E6%AD%A2%E6%A0%87%E5%BA%A6%E4%B8%80%E9%98%B6%E9%A9%BB%E5%AE%9A%E6%95%85%E6%9C%80%E5%B0%91%E6%88%AA%E6%AD%A2%E6%95%B0%E6%81%B0%E4%B8%BA%E5%9B%9B%E4%B8%94%E9%A9%BB%E5%AE%9A%E5%8C%B9%E9%85%8D%E6%B5%8B%E5%BA%A6%E7%9A%84%E6%80%BB%E5%8F%98%E5%B7%AE%E4%B8%8B%E7%A1%AE%E7%95%8C%E5%A4%B9%E5%9C%A8%E4%B8%87%E5%88%86%E4%B9%8B%E4%BA%8C%E7%82%B9%E5%85%AD%E4%BB%A5%E5%86%85.md) · [证书](https://github.com/the-omega-institute/trureturing-experiments/blob/0382ed8bb2cd901b85f322063845a616acca1b88/experiments/ch39-omega-research/replay/ch39-three-cutoff-stationarity-obstruction.py)）。连同两点的排除与四点的构造，$\Lambda G = 10^{-122}$ 时一阶驻定恰需四个截止。

**手工推导。** 在固有时积分里，截止 $x$ 从 $t=1/x$ 起计权。因此有限有符号截止测度 $\mu$ 实际给热核乘上的权是 $\mathcal R(t)=\mu([1/t,1])$（$t\ge1$）。令 $D$ 对共同位移 $x\mapsto e^s x$ 在 $s=0$ 求导，$W=8\pi\rho/M_P^4$。把移动的积分下限换回固定下限后，得到
$$
DW=\frac1{4\pi}\int_1^\infty \mathcal R(t)t^{-3}
\left[-\sum_k g_k(2+tz_k)e^{-tz_k}\right]\,dt.
$$
括号内的核是可见谱前缀偏振亏量的加权和。因为 $(2+u)e^{-u}$ 从 $2$ 严格降到 $0$，对按质量排序的和分部求和，权重都非负且总和为 $2$。按 [§11.1](#sec-ch11-visible-spectrum-gap) 的 $16$ 重标量基准，亏量在 $62$ 与 $958$ 之间，上界由轻层和所有带负净偏振的重层相加得到。若 $\mathcal R\ge0$，归一化使 $\mathcal R(t)\to1$，所以 $DW>0$。要使 $DW=0$，以 $t^{-3}\,dt$ 度量的负权面积必须至少占绝对权面积的 $62/(62+958)=31/510$，因为正权部分的斜率贡献至少为 $124$ 乘以其面积，而负权部分的贡献幅度至多为 $1916$ 乘以其面积。尺度无关的裸牛顿项与裸真空项的导数为零，所以当总牛顿倒数驻定且为正时，同一限制也适用于曲率驻定。

一阶驻定处，牛顿倒数等于质量加权的对数项，二次发散部分不作贡献。取 $c=10^{-122}$，对 #11661、#11934、#12207，满足匹配和一阶驻定的有限有符号测度在 $(0,1]$ 上的总变差下确界依次约为 $316387.026$、$328912.837$、$315973.947$，三者均不取到。允许 $x=0$ 后，每个谱都有唯一的四点最优解，其中零截止的权重为负。Arb 区间证书同时核对矩条件与对偶函数的四个接触值，并验证其余各处的绝对值严格小于一。达到对偶下界要求测度集中在这四点。四个矩向量线性无关，因而矩条件唯一确定权重。把零截止移到趋于零的正截止，再用五个固定正截止的独立矩向量修正矩残差，修正权重趋于零，故两种定义域给出相同下确界。[五个截止矩的精确修复](lean:D5/S3/Topology/Measures/AtomicMomentRepair.exists_exact_moment_repair) · [总变差与取到性的区间证书](https://github.com/the-omega-institute/trureturing-books/issues/1963#issuecomment-7240332362)

三条谱共用一组截止位置与权重。仍在电弱对称原点取零裸项和无隐场。令 $r$ 为共同尺度因子，$D=r\,d/dr$。在下述谱线条件下，对任意整数 $N\ge1$，可从 $(0,1)$ 的任意非空开子区间内选取至多 $6(N+1)+1$ 个有理截止位置，使同一归一化有符号测度在 $r=1$ 对三条谱给出 $K=1$、$W=10^{-122}$，且 $D^jK=D^jW=0$（$1\le j\le N$）。由 $C=W/K^2$，曲率也同时驻定到第 $N$ 阶。

**手工推导。** 对校准行的任一线性关系求一次对数导数，换元 $t=1/x$ 后乘以 $t^2$，原热核积分便化成按质量平方分组的指数多项式。沿 $t\to\infty$ 依次抽出最慢衰减的指数，得到每组的多项式系数恒为零。若在合并同质量项后，每条谱各有两条本谱独有的正质量线，且两线上均有 $g\ne0$、$\alpha/(zg)$ 互异，则每条线都给出本谱的真空多项式等于牛顿多项式乘以一次单项式后的常数倍。两种比例不同，故这两个多项式都为零。全部校准行连同归一化由此线性无关。由有理点的稠密性，可在所选区间内取有理节点使评估矩阵可逆。固定三谱的研究说明报告了上述谱线条件。同一逐层比较也能判定固定重壳谱和电弱背景时，光滑截止轮廓是否允许真空漂移。设切换固有时的概率密度 $p$ 在某开区间严格为正，所用读数有限。合并同质量项后，记 $H(u)=\sum_a h_a e^{-au}$、$J(u)=\sum_a j_a e^{-au}$，其中平方质量 $a>0$，且 $H\not\equiv0$、$H(u)=O(u^3)$（$u\to0$）。单点真空核 $v$ 和牛顿核 $k$ 在无穷远消失，满足 $v'=-H/u^3$、$k'=-J/u^2$。共同缩放切换时间时，原尺度驻定即 $\int sp=0$，其中 $s=uv'$。若所有保持归一化、有限阶矩、$\int kp$ 和 $\int sp$ 的局部密度扰动都保持 $\int vp$，则由约束泛函的线性关系和解析延拓，得到 $v=P+\alpha s+\beta k$，其中 $P$ 为多项式。乘积律给出 $u^3s'=2H-uH'$。将线性关系求导并乘以 $u^3$，由指数衰减得 $P'=0$，再逐层比较常数项和一次项，得到 $\alpha=-1/2$、$\beta J=H'/2$。反过来，若 $J=\kappa H'$ 且 $\kappa\ne0$，分部积分给出 $k=\kappa(s+2v)$。因此，除非同一个非零 $\kappa$ 使各层均满足 $j_a=-\kappa a h_a$，否则可取足够小的双向紧支撑扰动，在保持各项约束的同时使一圈真空读数精确线性变化。实际允许的轮廓方向及完整破缺背景的热权仍须由壳动力学给出。 [《OMEGA 数学》§8.1 的系数莱布尼茨律](https://github.com/the-omega-institute/trureturing-books/blob/202db1f118db9cb51c4b4b79bd6602e60f9d86e4/books/omega-math/zh/ch08-dfinite-jets-and-cayley-unification.md#L7) [谱线条件与驻定构造](https://github.com/the-omega-institute/trureturing-books/issues/2798#issuecomment-7250406586) · [固定可见谱的质量平方区间算法](https://github.com/the-omega-institute/trureturing-experiments/blob/53b87f9bd8d5b6ab5dfa6f02dfdf10351a556a59/experiments/ch39-omega-research/replay/ch39-cutoff-total-variation-attainment.py#L268)

取测度支撑于 $x\in(0,1]$，固定的抵消预算给驻定阶设定上限。记 $A_i=\sum_k|\alpha_{ik}|$，任何实现第 $N$ 阶的共同测度对每条谱 $i$ 都满足 $\|\mu\|_{\mathrm{TV}}\ge 2\pi(N+1)/A_i$。令 $t=1/r$，将 $tK_i(1/t)$ 用 $\eta=(t-1)/(t+1)$ 写到单位圆盘上。在 $\operatorname{Re}t>0$，热核积分与 $x\le1$ 将函数模控制在 $A_i\|\mu\|_{\mathrm{TV}}/(2\pi)$ 以内。驻定条件使前 $N+1$ 个泰勒系数为 $1,2,\ldots,2$，非负 Fejér 核的加权和为 $N+1$，给出所需下界。把《OMEGA 数学》的截断系数换成 $\log r=0$ 处的实热核导数除以阶乘，圆盘坐标复合保留齐次消失的阶数。Fejér 平均在此控制解析函数的圆周值，半平面的模界由本节的热积分给出。 [《OMEGA 数学》§8.1 的射流](https://github.com/the-omega-institute/trureturing-books/blob/265384e74068a7b43938443a5052bfb37dc7e03b/books/omega-math/zh/ch08-dfinite-jets-and-cayley-unification.md#sec-ch08-dfinite-jet-ring) · [§10.1 的非负平滑核](https://github.com/the-omega-institute/trureturing-books/blob/265384e74068a7b43938443a5052bfb37dc7e03b/books/omega-math/zh/ch10-peter-weyl-rational-spin-shells.md#sec-ch10-flat-fourier-pathology) · [热核换元与 Fejér 估计](https://github.com/the-omega-institute/trureturing-books/issues/2798#issuecomment-7250406586) 若再限制基准截止于 $[a,X]$（$0<a<X\le1$），且有效牛顿谱有正质量层，则消去前 $N-1$ 个推前谱矩，一致逼近的几何余项给出随 $N$ 指数增长的必要抵消预算；有限导数误差通过同一线性投影进入该界。 [正截止下限及误差传播](appendix-f-smooth-exposure-and-mixed-readings.md#sec-ou-appf-mixed-reading-layout)

对于一阶驻定，十三点构造的总变差约为 $2.022\times10^9$。把三条谱的读数组成同一个对偶函数，在全截止区间控制其绝对值，可得任何一阶共同测度的总变差都超过 $1.9658\times10^9$。共同标定的代价超过逐谱最优代价中最大者的 $5976$ 倍。 [共同权重及全区间下界](https://github.com/the-omega-institute/trureturing-books/issues/2798#issuecomment-7245635148)

若三条谱的物理质量标尺共同偏移，这组双驻定还能保护牛顿标定吗？固定上述十三点的权重与相对布局，把所有平方质量乘以 $e^\lambda$，再把所有截止 $x$ 乘以 $e^t$，保持外部 $M_P$ 固定。记 $s=t-\lambda$，原谱在共同截止位移 $s$ 处的读数为 $K_i(s),W_i(s)$。新的读数分别为 $e^\lambda K_i(s)$ 与 $e^{2\lambda}W_i(s)$。当 $0<\lambda\le10^{-26}$、$|s|\le10^{-12}$ 且 $t\le0$ 时，任何共同截止重标都不能恢复三条谱的精确牛顿标定。即使允许在该邻域内选最好的 $t$，最大牛顿误差 $\max_i|e^\lambda K_i(s)-1|$ 的最小值仍介于 $0.01803(e^\lambda-1)$ 与 $0.01804(e^\lambda-1)$ 之间。若 $-10^{-26}\le\lambda<0$，最小值恰为 $1-e^\lambda$，在 $t=\lambda$ 处达到。

**手工推导与区间计算。** 双驻定给出 $K_i(s)=1-A_i(s)s^2/2$。由三谱的二阶导数及整段三阶导数界，$A_i(s)$ 依次落在 $(1.48752613,1.48752616)$、$(1.54050822,1.54050824)$、$(1.48593329,1.48593332)$。对后两谱，消去共同的 $s^2$ 项即得最大误差至少为 $(A_2-A_3)(e^\lambda-1)/(A_2+A_3)$。选 $s=-\sqrt{4(1-e^{-\lambda})/3.02644}$ 给出上界，且始终满足截止上限。整段内各 $W_i''<-4.8\times10^{-8}$。因此对 $10^{-114}\le\lambda\le10^{-26}$，若重标后最大牛顿误差不超过 $0.019(e^\lambda-1)$，便必有 $s^2>0.63\lambda$，三条真空读数全部转负。此处保持固定的一圈谱形和有符号权重，检验的是共同质量标尺的局部漂移及单一共同截止的补偿能力。 《OMEGA 数学》§7.1.1 的二阶射流给出复合展开的系数。从同一十三节点系统解出的权重出发，对每条实谱在中心计算二阶导数，在 $|s|\le10^{-12}$ 上包住三阶导数，将这些界代入积分余项，便得到上面的 $A_i$ 区间和 $W_i^{\prime\prime}$ 上界。 [十三节点权重、三谱导数及区间复算](https://github.com/the-omega-institute/trureturing-books/issues/2798#issuecomment-7250712017)

第 $11431$ 枚零点由规范与味窗口选出，未参与这组三谱的引力标定。保持十三个截止和权重，在该枚的可见谱上得到 $K\approx1.15794$、$W\approx-1.96462\times10^{-7}$、$DK\approx-1.44554$、$DW\approx1.32206\times10^{-6}$，四项均失配。原三谱的矩方程已唯一确定这十三个位置的权重。在原位置之外增加四个正截止，并把第四条谱也纳入标定，十七项约束可以同时精确满足，这组新权重的总变差约为 $1.0654\times10^{12}$。[味候选的独立预测与四谱重新标定](https://github.com/the-omega-institute/trureturing-books/issues/2809#issuecomment-7245668463)

若允许十七个截止位置一起移动，同样的四谱约束可以用总变差约 $2.93222\times10^{10}$ 的权重满足。记 $T_3$、$T_4$ 为在三条、四条谱上共同标定时，对所有正截止归一化有符号测度取的总变差下确界。全截止区间上的对偶界与这组可行权重给出 $2.8175\times10^{10}<T_4<2.9323\times10^{10}$。结合三谱的上下界，得到 $13.9<T_4/T_3<15$。因此，即使重新选择所有位置，加入味候选的四项引力读数仍使最低抵消代价增加到原来的近十四倍。[十七个正截止与连续对偶界](https://github.com/the-omega-institute/trureturing-books/issues/2819#issuecomment-7245709384) 固定这组权重和截止，取保端、非减且 Lipschitz 常数至多为 $10^4$ 的确定性桥。要让第十二章的前两拍同时达到参考值，在闭径向坐标中，钟的配权效率倍率门槛介于 $109.4522$ 与 $109.4523$ 之间。严格递增的桥只能从上方逼近这个门槛。 [两拍条件与端点](appendix-a-transfer-spectrum.md#sec-ou-appa-gravity-clock-efficiency) 固定这组截止和权重时，给第十二章的连续径向钟加一条保端、非减且具有单位效率的确定性桥。第一拍达到参考值所需的斜率上限至少为 $8218.304261\ldots$，再放宽上限便打开第二拍的可达区间。严格递增时两个区间端点只能逼近。 [斜率上限与两拍区间](appendix-a-transfer-spectrum.md#sec-ou-appa-gravity-clock-slope) `MODEL` 允许重选截止和权重。源为总有符号质量一的实测度，支撑在至多十七个正截止上，且满截止 $X=1$ 处有非零原子。将归一总变差经保端、非减、Lipschitz 的确定性单位效率桥推至单位尺度的连续径向钟。 `ARGUED` 将前 $32$ 拍读数清分母后写成幂矩。若所得矩矩阵正定，钟律就恰有十七个不同节点，满截止的原子固定最右节点。这使每个钟节点只对应一个源权重。将清分母后的测度乘以在右端点消失的线性因子，其余十六个节点就是相应矩阵对的广义特征值。记总变差为 $V$，节点概率为 $p_i$，对应源权重的符号为 $s_i$。有符号质量一给出 $V=1/|\sum_i s_i p_i|$。 [算术钟矩](ch12-shared-arithmetic-clock.md#def-ou-ch12-shared-clock) `CERT` 当前 $32$ 拍各自在全零点参考值的闭误差区间 $\pm10^{-58}$ 内时，区间估计保证上述矩矩阵正定，并夹住节点与概率权，使每个符号和的绝对值都大于 $1/230000$。因此 $V<230000$，低于四谱共同标定的下界。这里的误差半径是充分界。 [推导与符号和的区间证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7344767381)

第四条谱上的哪项约束最费代价？保持前三条谱的标定，每次只增加第四条谱的一项读数，四种情形都有总变差低于 $2.446\times10^9$ 的解。同时要求 $W$ 和 $DK$ 时，总变差仍可低于 $2.4566\times10^9$。同时要求 $W$ 和 $K$ 时，全区间下界却超过 $1.22837\times10^{10}$。这两个组合共用同一项真空读数；将牛顿读数的尺度导数换成牛顿读数本身，最小总变差便增加到五倍以上。各次比较都允许重新选择截止与权重。[逐项和成对标定的区间复算](https://github.com/the-omega-institute/trureturing-books/issues/2819#issuecomment-7245781183)

若截止权重的总变差至多为 $10^{10}$，保持前三条谱的全部标定，在第 $11431$ 枚上仍精确要求 $K=1$、$DK=DW=0$，真空读数 $W$ 能到哪里？所有可行测度都给出 $W<c=10^{-122}$，最小可能偏差的下确界满足 $4.2225\times10^{-8}<\inf(c-W)<4.3828\times10^{-8}$。十七点测度达到给定预算并给出上界。下界来自一个在全截止区间上有界的对偶函数，其积分随 $W-c$ 线性增加。因而在此预算下，第四条谱的真空读数甚至无法保持为正。[有方向的真空误差与十七点构造](https://github.com/the-omega-institute/trureturing-books/issues/2834#issuecomment-7245839013)

若其他标定保持精确，十七个权重的误差能让第四条谱的真空读数改变多少？固定上文 $10^{10}$ 预算构造所用的十七个截止位置，将扰动后的权重写为 $w_j(1+e_j)$，其中 $|e_j|\le\eta$。保持归一化、前三条谱各自的四个读数和第 $11431$ 枚上的 $K,DK,DW$ 不变。这十六个独立约束使权重误差只有一个方向。若不再限制扰动后的总变差，沿正负任一方向可达到的最大 $W$ 改变量为 $(6.17459148\ldots\times10^{-10})\eta$。若各权重误差可以独立变化，对应的系数是 $1.80572569\ldots$。

在这组截止上，沿标定约束允许的方向变化，最先触及相对误差上限的位置是 $x=\exp(-270/16)$。原真空读数为 $-4.38271894\ldots\times10^{-8}$。既保存十六个条件又把该读数移到 $10^{-122}$，最小需要 $\eta=70.97990\ldots$，此时新权重的总变差为 $6.68033538\ldots\times10^{10}$。因此在这些固定节点上，保持标定的百分之几的权重误差仍会保留真空读数的符号。

若允许四条谱共用一个裸真空常数 $h$，要求改为 $W_i+h=c$。这个常数与共同截止标度无关，各谱的 $K_i=1$ 和 $DK_i=DW_i=0$ 照旧。此时只需令四个诱导真空读数相等，再选 $h$。用三个压力差消去 $h$ 后，在所有正截止测度与所有实数 $h$ 上，精确标定所需的总变差下确界落在 $1.7916\times10^{10}$ 与 $1.8164\times10^{10}$ 之间。因此一个可自由选择的共同常数仍无法把四谱精确标定纳入 $10^{10}$ 的抵消预算。[共同裸真空项的区间复算](https://github.com/the-omega-institute/trureturing-books/issues/2834#issuecomment-7245863860)

总变差接近最优值时，四点对偶证书把测度集中在接触点附近，并给出权重转移的有界 Lipschitz 距离估计。 [复算细节](appendix-a-core-replay-certificates.md#sec-ou-appa-cutoff-contact)

若用有界的截止密度 $d\mu=f(x)\,dx$ 分布权重，五矩标定还要求多高的峰值？沿用零裸项、无隐场和 $c=10^{-122}$，分别标定三枚谱，$\operatorname*{ess\,sup}|f|$ 的最小值在 #11661、#11934、#12207 上依次约为 $5.0075193\times10^{10}$、$5.0709008\times10^{10}$、$5.0057400\times10^{10}$。每个最优密度依次取负、正、负、正、负五段，各段绝对值相同。以 #12207 为例，四次换号发生在 $x\approx0.037540,0.214910,0.544173,0.866803$。五个矩确定换号位置与峰值，对偶函数在每一段的符号迫使最优密度几乎处处唯一。若另要求密度连续，同一个峰值仍能任意逼近，换号跳跃使下确界无法取到。[五矩标定所需的最小峰值密度](https://github.com/the-omega-institute/trureturing-books/issues/2787#issuecomment-7246876916)

对 #12207，只保留归一化和 $\ell=-1$ 时，峰值约需 $381\,068$。另加 $\Phi=0$ 或另加 $P=4c$，两种情况下都只需约 $1.010\times10^6$。将这两项同时加回，最小峰值却达到 $4.7445\times10^{10}$，已有完整五矩代价的 $94.78\%$。若进一步问连续密度的斜率最小可以多大，在两端的密度值都可自由选择时，满足五矩的 $\operatorname*{ess\,sup}|f'|$ 在 #11661、#11934、#12207 上分别约为 $9.1593\times10^{11}$、$9.2756\times10^{11}$、$9.1560\times10^{11}$。达到最小斜率的密度连续且分段线性。归一化确定它的起点，其余四个矩确定斜率幅度和三处折点。[连续截止密度的最小斜率](https://github.com/the-omega-institute/trureturing-books/issues/2787#issuecomment-7246936807)

若要求同一个有符号密度同时标定前三枚谱，归一化条件只需施加一次，但每枚谱都要满足自己的四个读数。此时所需的最小峰值落在 $2.2723\times10^{16}$ 与 $2.3168\times10^{16}$ 之间，超过各自标定时三者最大值的 $448\,000$ 倍。加上由味读数独立选出的 #11431 后，四谱共同标定的最小峰值落在 $8.5392\times10^{17}$ 与 $8.7953\times10^{17}$ 之间，较三谱再增至 $36.85$ 至 $38.71$ 倍。下界来自对偶矩组合在整个截止区间上的绝对积分，上界来自显式满足全部矩的分段常值密度。[共同截止密度的构造与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/2819#issuecomment-7247043032)

四谱共同标定对截止分辨率也有要求。仍取 $x=Q^2/M_P^2\in[0,1]$，设归一化有符号输入测度的总变差为 $T$，用保持质量的非负分辨核将它展宽成密度 $f$。若每个核对 $dx$ 的密度都不超过 $1/\delta$，则 $f$ 的正、负峰分别至多为 $(T+1)/(2\delta)$ 和 $(T-1)/(2\delta)$，因为输入的正、负质量分别为 $(T+1)/2$ 和 $(T-1)/2$。与四谱共同峰值下界结合，若 $T\le10^{11}$，必有 $\delta<5.85535\times10^{-8}$。若在 $x$ 上使用等宽分箱，把每份输入质量均匀铺在所属箱中，就至少需要 $17\,078\,400$ 个箱。这里 $\delta$ 衡量的是无量纲平方截止的分辨率。

对直接给出的、同时取两种符号的归一化密度 $f\in H^1(0,1)$，另取 $T=\int|f|\,dx$，令 $D_+=\max f$、$D_-=-\min f$，则

$$
\int_0^1 |f'(x)|^2\,dx\ \ge\ \frac89\left(\frac{D_+^3}{T+1}+\frac{D_-^3}{T-1}\right).
$$

四谱标定需要两种符号。对每种符号，从峰走到一个零点，将 $|f|^{3/2}$ 的变化写成积分，再用柯西–施瓦茨不等式及该符号的质量即可得界。若两符号的峰位于相反端点，且各自的抛物线段能在区间内无重叠地降到零，这个正则性界可取等。在 $T\le10^{11}$ 的预算下，四谱标定要求积分大于 $5.5347\times10^{42}$。将这个关于 $x$ 的导数平方积分换算成制备能量，还需指定动力学系数。

若用一条多项式描述整个截止区间，次数本身也可检验。对 #11661、#11934、#12207 分别标定，最低可行次数都是四；各自唯一的四次密度峰值约为 $2.0990\times10^{11}$、$2.1258\times10^{11}$、$2.0983\times10^{11}$。要求前两枚谱共用一条曲线，再依次加入 #12207、#11431，最低次数升至八、十二、十六。相应多项式都在 $x=1$ 达到绝对值峰值，依次约为 $3.0498\times10^{27}$、$2.7422\times10^{41}$、$1.1766\times10^{57}$。这给出了限定为最低次数多项式时的代价。[多项式矩方程与峰值复算](https://github.com/the-omega-institute/trureturing-books/issues/2819#issuecomment-7247119886)

把次数逐步放开，多项式可以多接近共同密度的最小峰值？对三谱和四谱，答案都是任意接近。矩核的对偶组合除有限多个零点外决定了最优密度的符号；最优密度几乎处处唯一，只取正负两个峰值。若有 $r$ 种不同的正质量平方，换号至多 $3r+2$ 次。将这些跳跃平滑后以多项式逼近，再用已求得的可逆矩方阵修正系数，便能精确恢复全部读数，且所需峰值趋于最优值。每个固定的可行次数仍有严格差距。[换号上界与多项式逼近的推导](https://github.com/the-omega-institute/trureturing-books/issues/2819#issuecomment-7247179191)

要让峰值至多比最优值高 $1\%$，多项式必须有足够高的次数。在正负对偶质量相邻的短区间上，低次多项式不能足够快地改变取值。用 $x=(1-\cos\theta)/2$ 将次数换算成角距离上的变化界，逐对累加损失，可排除三谱中所有次数低于 $39\,808$ 的曲线，以及四谱中所有次数低于 $57\,100$ 的曲线。反过来，将区间示性函数和极小密度都用同一非负 Jackson 核平滑，再沿这些平滑后的函数修正矩误差，可以在三谱用至多 $313\,575\,822$ 次、四谱用至多 $1\,078\,824\,498$ 次达到该容差。实际最低次数仍在相应的上下界之间。[必要次数与充分次数的区间复算](https://github.com/the-omega-institute/trureturing-books/issues/2819#issuecomment-7247318269)

如果四项读数只有有限精度，哪些误差会真正改变最小总变差？保持总质量为一，记 $u=(K,W,DK,DW)$，$D$ 表示对共同截止尺度的对数导数，基准读数为 $u_*=(1,10^{-122},0,0)$。令四项无量纲读数各有至多 $\eta$ 的绝对误差。对上述三条谱，若布局的总变差至多为 $T_0+\varepsilon$，$\varepsilon\ge0$，同一插值给出
$$
d_{\mathrm{BL}}(\mu,\mu_*)\le(1+L)\sqrt{(T_0+\varepsilon)(\varepsilon+2\times10^{12}\eta)/\kappa}+1.29\times10^6\eta .
$$
根号内的误差来自对偶函数对四个读数的响应，线性项来自接触权重的变化。令 $T(u)$ 为满足读数 $u$ 的最小总变差。以最大绝对误差衡量，$T(u)$ 在基准点的最坏一阶斜率因谱而异，约在 $1.9365\times10^{12}$ 到 $2.0000\times10^{12}$ 之间。误差间的关联会改变结论。例如保持 $K,DK$，同时把 $W$ 改变 $h$、$DW$ 改变 $2h$，压力矩 $4W-2DW$ 就维持原值。此时三条谱的 $T$ 对 $h$ 的导数分别约为 $0.338$、$0.284$、$0.340$。[读数误差的证明与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/2791#issuecomment-7245546151)

若矩向量在待分拆内点附近为 $C^2$，且在零点附近满足 $\|v(x)-v(0)\|=O(x)$，对称分拆该原子，位移各为 $h$，并把零原子移到 $h^2$，只留下 $O(h^2)$ 的矩残差。用五个独立正截止矩列精确修复后，总变差超额仍为 $O(h^2)$，而测试函数 $d$ 的积分差为 $|w|h+O(h^2)$，其中 $w$ 是被分拆的权重，积分差取绝对值。因此即使只允许正截止，固定五矩下的有界 Lipschitz 距离一般也只能得到平方根阶。[稳定性推导与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/1963#issuecomment-7238907372)

固定 #11661 可见谱、零裸项和无隐场时，正负权的牛顿斜率能否各自配平，受总变差约束。记 $k,w$ 为单点牛顿与真空响应，$D=x\,d/dx$。令 $\mu^+,\mu^-$ 为归一有符号测度的正部和负部，$T=\|\mu\|_{\mathrm{TV}}$。在 $K=1$、$W=c=10^{-122}$ 和 $DK=DW=0$ 的条件下，两部分的牛顿斜率积分相同，记为 $A=\int Dk\,d\mu^+=\int Dk\,d\mu^-$。取 $d=Dk$、$\ell=Dw$、$h=w-\ell/2$。将真空斜率 $\ell$ 以同一系数加入两部分的矩函数，利用 $DW=0$ 消去它的有符号积分。对 $f_\eta=10^6(k-d-3207430h-\eta d+0.15804\ell)$，Arb 区间计算在 $[0,1]$ 上给出 $f_{0.85895}<0.0002$ 与 $f_{2.27536}>-1.9402$。以两部分的质量 $(T+1)/2$ 和 $(T-1)/2$ 积分，得到

$$
1-3207430c < 10^{-6}(0.9702T-0.9700)-1.41641A.
$$

因此 $T\le T_*$ 迫使 $A<0$，其中

$$
T_*=\frac{10^6(1-3207430c)+0.9700}{0.9702}
\approx1\,030\,716.316.
$$

对四个 $a_j$ 均非零、且 $\lvert a_j\rvert$ 被一道严格斜率间隔平分的布局，$DK=DW=0$ 迫使间隔两侧的 $a_j$ 两两等幅反号。若一对的两个 $Dk$ 异号，它们对应同号权重，斜率在该权重部分内抵消。若同号，两部分各得到同一符号的斜率贡献。因此在此预算内，至少一对的两个 $Dk$ 都必须为负。 [手工推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/2157#issuecomment-7240392121)

若规定截止下限 $\delta>0$，记 $[\delta,1]$ 上的最小总变差为 $T(\delta)$。对上述三枚谱，零裸项、无隐场且 $c=10^{-122}$ 时，每个 $0\le\delta\le10^{-14}$ 都有唯一最优测度，由四个原子组成，最左点就是 $\delta$。区间证书将移动端点的五个矩一起包住，逐谱验证同一根盒对所有 $\delta$ 的严格压缩性，并用对偶函数的严格导数符号与接触矩阵的满列秩判定全域唯一最优性。记 $w_0$ 为闭区间最优解的零截止权重，$F_0$ 为对应的对偶函数。对矩条件求导并与对偶向量配对时，两个内点的位移项由驻点条件消去，得到 $T'(0+)=-w_0F_0'(0)$。三枚谱的系数依次约为 $3.97935\times10^9$、$4.12593\times10^9$、$3.97489\times10^9$，截止变量为 $x=Q^2/M_P^2$。在上述区间内，对每一枚谱都有 $|T(\delta)-T(0)-\delta T'(0+)|\le6\times10^{13}\delta^2$。将矩与接触方程对 $\delta$ 求导，用预条件雅可比的行和界估计最左权重和对偶向量的导数，再对 $T'(\delta)=-w_0(\delta)F_\delta'(\delta)$ 求导即可。这里 $F_\delta'$ 是固定对偶系数时对截止变量的导数。三个谱的 $|T''|/2$ 均小于 $6\times10^{13}$。 同一证书将解的导数保留为带符号的区间，在整个区间上给出 $1.13\times10^{14}<T''(\delta)<1.19\times10^{14}$，所以三枚谱的代价曲线都严格凸，且都在零处切线的上方（$\delta>0$）。 [截止下限与成本曲率的区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1963#issuecomment-7240332362)

截止下限也约束负权必须放在哪里。**区间计算与手工推导。** 对固定 #11661 可见谱，在上述五矩条件下，令 $T=\|\mu\|_{\mathrm{TV}}$、$b=e^{-14.5}$，以 $\mu^-$ 表示测度的负部。取五个矩函数的线性组合，在 $[b,1]$ 上把它夹在 $-1.01$ 与 $1.01$ 之间，在 $[0,b)$ 上把下界放宽到 $-5.675$。该组合的积分由五矩固定，于是得到

$$
1\,046\,134.326+4.12833\times10^{12}c<1.01T+4.665\,\mu^-([0,b)).
$$

若所有截止均不低于 $b$，则 $T>1\,035\,776$。在 $T\le T_*$ 时，积分界要求 $\mu^-([0,b))>0$。在 $0<x<b$ 处，单点牛顿斜率 $Dk(x)$ 为正。对四个 $a_j$ 均非零的严格半权布局，带有小截止负权的配对也须跨过上文双负斜率对所跨的间隔。由于 $\ell>0$，它的搭档斜率必须为负，因此同取负权。布局只有一个正权节点，位于双负斜率对。 [五矩组合、符号推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/2013#issuecomment-7239564941)

真空矩排除了这一符号布局。令 $v$ 为唯一正权所在的节点，其 $Dk(v)<0$。把 $h$ 写成 $\ell$ 的函数，在 $v$ 处取切线。区间计算验证了凹性和小截止端的包络，故这条切线在整个 $0\le x\le1$ 上压住 $h$，且纵截距大于 $6\times10^{-14}$。正部集中在切点，负部支撑上的 $h$ 值至多等于切线值。对归一有符号测度积分时，$DW=0$ 消去了切线的斜率项，使纵截距成为 $W$ 的下界。这与 $W=10^{-122}$ 矛盾。因此四个梯度均非零、具有严格半权间隔的四点内布局必须有 $T>T_*$。 [热核切线界与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/2013#issuecomment-7239766559)

在较宽的预算 $T\le1\,031\,000$ 内，只要四个梯度均非零，跨间隔相消的两对节点就必须分别同取正权、同取负权。**手工推导与区间计算。** 小截止负权在这一预算内仍然存在，因此任一双负斜率对仍会留下唯一的正权，并被上面的切线界排除。剩下的异号权重对只能有双正斜率。对正负部各用一道五矩组合，得到 $0\le A<0.022$，且在 $-15.5\le\log x\le-14.5$ 内有超过 $200\,000$ 的负权绝对质量。该区间的 $d>8\times10^{-7}$。若区间内的负权都属于异号权重对，它们对 $A$ 的贡献就超过 $0.16$，所以至少有一对同取负权。若另一对权重异号，就只有一个正权节点。为抵消负部的真空斜率，这个节点必须满足 $\log x>-16.25$。当 $\log x\ge-13.8$ 时，切线界给出矛盾。当 $-16.25<\log x<-13.8$ 时，该节点的牛顿斜率使 $A>0.05$，同样超出上界。因此预算内的两个权重部分各自达到牛顿驻定。 [完整推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/2270#issuecomment-7241422759)

若有零梯度且 $A<0$，上述两个对偶界仍要求一个小截止负权和两个负斜率节点，后两者权重异号。三个非零梯度中，只有负斜率负权节点满足 $a_j>0$。它单独占一半绝对梯度权重，且斜率比严格小于另两点。于是这三个节点的真空斜率加权和为负，$DW=0$ 迫使第四点的权重为正。区间计算给出 $Dk$ 在 $(0,1]$ 上唯一的零点 $x_0$，满足 $\log x_0\in(-13.74,-13.73)$，其前斜率为正，其后为负。

若负斜率负权节点位于两个正权节点的右侧，以 $\ell$ 为横坐标，过两个正权节点的 $h$ 割线便压住两处负权的 $h$ 值。它在零处的截距至少等于 $x_0$ 处切线的截距，因而仍推出 $W>6\times10^{-14}$。若负斜率负权节点位于另一负斜率节点左侧，斜率比在 $[e^{-12.75},1]$ 上严格递减，迫使该负权节点小于 $e^{-12.75}$。此时区间计算给出 $F=10^6k-3\times10^{12}h-2\,138\,205Dk$ 在正支撑上小于 $1/2$，在负支撑上大于 $-1$。积分得 $10^6-3\times10^{12}c<0.75T-0.25$，超出预算。

上述符号归约只需 $A<0$ 和小截止负权。两道矩界在 $T\le T_*$ 时保证这两点，因此所有四点严格半权布局的代价都高于 $T_*$，包括角点牛顿二阶量为零的情形。小截止负权在 $T\le1\,030\,993.778$ 时仍然存在，故对含零梯度的布局，上述割线和受限支撑证书也在这一预算内排除了 $A<0$。 [预算下界的推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/2157#issuecomment-7240392121)

**手工推导与区间计算。** 若有零梯度且 $A\ge0$，在 $T\le1\,030\,993.778$ 时，分符号矩界给出 $A<0.022$，且 $-15.5\le\log x\le-14.5$ 内的负权绝对质量超过 $200\,000$。结合真空斜率与切线界，两正权必须分别位于 $x_0$ 和一个更早节点，负部则必须含一枚负斜率节点。若较早的正权节点满足 $\log x\ge-18$，同一个矩组合在两个正权节点处都留下正缺口。两处缺口的加权和超过预算余量。若它落在 $\log x<-18$，用 $h-[h(x_0)/\ell(x_0)]\ell$ 消去零点的真空贡献，由其余三点得到 $W>10^{-6}$，也与目标 $W=c$ 矛盾。因此含零梯度的四点严格半权布局必须有 $T>1\,030\,993.778$。 [零斜率节点的预算推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/2322#issuecomment-7241899891)

在小截止下限的延续区间 $0\le\delta\le10^{-14}$ 内，四个接触矩向量线性无关，把任一内点的矩导数添为第五列都能张成五维矩空间。可用这两个秩条件解释延续方程的雅可比为何可逆。记 $A$ 为接触矩阵，$B$ 为内点矩导数矩阵。在齐次线性化方程中，接触值固定给出 $A^{\mathsf T}y=0$，其中 $y$ 为对偶系数的增量。消去内点位移后，与 $y$ 配对得到 $\sum_i(-w_i/c_i)((B^{\mathsf T}y)_i)^2=0$，其中 $w_i$ 是内点权重，$c_i$ 是对偶函数在该点对数截止变量的二阶导数。区间证书给出 $-w_i/c_i>0$，故 $B^{\mathsf T}y=0$。联合张成迫使 $y=0$，非零曲率迫使位移为零，接触列的独立性迫使权重增量为零。 [秩与曲率的区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1963#issuecomment-7240332362)

固定 #11661 可见谱、零裸项和无隐场时，即使要求严格斜率间隔平分绝对牛顿斜率权重，四点布局的总变差也能低于 $1\,031\,000$。**手工消元与区间计算。** 取 $t_j=\log x_j$，固定 $t_3=-5.66$、$t_4=-10^{-7}$。记 $a_j=p_jDk(x_j)$、$b_j=p_jDw(x_j)$，其中 $D=x\,d/dx$，$k,w$ 是单点的牛顿与真空读数。令 $a_1=-a_3$、$a_2=-a_4$，由 $DW=0$ 确定两对梯度的比例。权重归一后，Arb 区间计算在 $t_1\approx-14.99011407$、$t_2\approx-13.73849598$ 附近认证精确根，同时满足 $K=1$ 和 $W=10^{-122}$。四枚截止互异且均在 $(0,1)$ 内。

斜率比 $s_j=b_j/a_j$ 满足 $s_4<s_3<0<s_1<s_2$，因此中间的间隔把两对梯度分别切成等幅反号的两半。每对梯度都在同一权重部分内抵消，故两部分各自的牛顿斜率积分都为零。唯一的一阶最优速度 $v=(1,-1,1,-1)$ 在四个坐标上都触及位移上限，牛顿二阶项 $\tfrac12v^{\mathsf T}\nabla^2K(0)v$ 在 $(-0.37017,-0.37016)$ 内。总变差在 $1\,030\,993.80749$ 与 $1\,030\,993.80750$ 之间。 [消元推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/2187#issuecomment-7240654018)

以下固定 #11661 的 16 重标量可见谱、零裸项与无隐场。谱重建对十九点壳的全部 18 条径向边施加同一刚度修正，并在每个带电层按变换后质量排序、去掉最轻三条。取四枚互异内截止 $0<x_1<x_2<x_3<x_4<1$，保留归一及 $K=1$、$W=c=10^{-122}$、$DK=DW=0$。若正负部各有两点，且各自的牛顿斜率积分为零，则预算 $T\le B=1\,030\,993.778$ 强制权重按截止递增排成 $(-,+,-,+)$，同号配对为 $(1,3),(2,4)$。 [固定谱重建](https://github.com/the-omega-institute/trureturing-books/issues/1982#issuecomment-7239007009)

令 $t_j=\log x_j$。因为 $d=Dk$ 在 $-\infty<t\le0$ 上只有一个零点，每个同号对分居零点两侧。记早、晚节点为 $e_\pm,l_\pm$，由斜率相消知晚节点占该对绝对质量的比例为 $d(e_\pm)/(d(e_\pm)-d(l_\pm))$。**手工推导与区间计算。** 对 $F_\pm=k-d+\alpha h+\beta\ell+\lambda_\pm d$，允许两部的斜率系数 $\lambda_\pm$ 不同。若负部质量为 $N$，正部质量 $P=N+1$，两部的绝对质量归一平均满足 $P\bar F_+-N\bar F_-=1+\alpha c$。矩界先给出 $e_->-15.4$、$l_->-10$，并夹定 $(N/P)\bar\ell_->3\times10^{-10}$、$(N/P)\bar h_->5\times10^{-13}$。若 $e_+\le-18$，正部必须把晚点放到 $l_+>-10$ 才能满足 $DW=0$，但斜率相消所给的晚点权重又使 $W/P<-3.97\times10^{-13}$，与 $W=c>0$ 矛盾。 [两条真空矩的截断论证](https://github.com/the-omega-institute/trureturing-books/issues/2291#issuecomment-7241661527)

排除小截止尾部后，可在相应支撑上使用 $F_->L=-0.00000199485127795$ 和 $F_+<U=-0.00000005497337194$。固定 18 边谱上，原常数也成立，给出的缺口上界小于 $6\times10^{-10}$。只修正 3 条径向边或完全省去修正时，原负部下界会失效。使用上述宽界时，四点的带权缺口均为正，总和为 $PU-NL-(1+\alpha c)<7\times10^{-10}$。把区间外的点态缺口乘以斜率相消给出的质量下界，先将 $e_-,e_+$ 分别夹入 $[-14.99020,-14.99004]$、$[-13.73858,-13.73842]$，再将 $l_-,l_+$ 分别夹入 $[-5.67,-5.64]$、$[-10^{-3},0)$。四个区间互不相交，因而同时确定两端的次序。 [带权缺口推导](https://github.com/the-omega-institute/trureturing-books/issues/2245#issuecomment-7241270934) · [固定谱与响应界复算](https://github.com/the-omega-institute/trureturing-books/issues/2380#issuecomment-7244065182)

这一定位把所有预算内布局送入同一解析解支。给定 $t_3,t_4$，归一与牛顿标定确定两对总权重，余下两条真空矩在共同根盒内唯一确定 $t_1,t_2$。总变差随 $t_4$ 严格下降，$t_4=0$ 的代价曲线严格凸且两端导数异号。闭包中的唯一极小布局位于 $(t_3^*,0)$，其中 $t_3^*\in(-5.65655,-5.65653)$，代价 $T_{\inf}\in(1\,030\,993.777,1\,030\,993.778)$。由于它严格低于预算，任何更低的候选和任一最小化序列的尾部都必须经过同一定位。在严格内点类中，固定 $t_3=t_3^*$ 并令 $x_4\to1^-$ 可逼近全域下确界。严格内点不取到该值，所有最小化序列都趋于这个闭包布局。解支上的严格斜率间隔平分绝对梯度权重。结合前述异号配对排除，同一下确界也适用于四个斜率贡献均非零的严格半权类。 [异号配对排除](https://github.com/the-omega-institute/trureturing-books/issues/2270#issuecomment-7241422759) · [根支与闭包极小值](https://github.com/the-omega-institute/trureturing-books/issues/2207#issuecomment-7241039259)

代价余量对两种位移的约束不同。令 $u=t_3-t_3^*$、$v=-t_4$。全矩形上的 $-\partial_4T$ 介于 $2500$ 与 $2900$ 之间，$t_4=0$ 上的 $\partial_{33}T$ 介于 $4000$ 与 $6500$ 之间。先沿第四坐标积分，再沿边界从驻点积分两次，得到

$$
2500v+2000u^2\le T-T_{\inf}\le2900v+3250u^2.
$$

沿内点路径 $(u,v)=(0,s)$ 和 $(s,s^4)$ 令 $s\to0^+$，代价余量分别与 $s$ 和 $s^2$ 同阶。因此第四截止的位移至多为余量的线性量级，第三截止的位移至多为余量的平方根量级，两阶均为最优。 [代价界的推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/2344#issuecomment-7242276206)

现在对同一类布局加上硬上限 $x_4\le e^{-\rho}$，其中 $\rho\ge0$。预算内布局存在，当且仅当 $\rho\le\rho_*$，其中唯一的交点满足

$$
2.0364717066\times10^{-7}<\rho_*<2.0364717097\times10^{-7}.
$$

此夹界落在 $(2.0364717006,2.0364717126)\times10^{-7}$ 内。对 $0<\rho\le\rho_*$，唯一的全域最优布局取 $t_4=-\rho$，其第三坐标 $t_3(\rho)$ 是上限切片上唯一的代价驻点。沿这条驻点曲线，最小代价 $m(\rho)=T(t_3(\rho),-\rho)$ 严格上升，在 $\rho=\rho_*$ 达到 $B$，此时预算只容许该布局。任何足以与此段驻点竞争的布局都在预算内，故已落入唯一根支。更紧的上限只会缩小可行集，排除全部预算内布局。含零斜率贡献的严格半权布局在此预算内是否可行，以及更紧上限下的超预算最优代价，仍待确定。 [阈值推导与初始夹界](https://github.com/the-omega-institute/trureturing-books/issues/2411#issuecomment-7242695596) · [交点精细夹界](https://github.com/the-omega-institute/trureturing-books/issues/2380#issuecomment-7244065182)

硬上限收紧时，第三截止也严格向小值移动。把《OMEGA 数学》§7.1.1 的截断乘积与有限逆用于实系数热响应射流，逐阶消去前两点。以下记 $T_i,T_{ij}$ 为消元后代价在 $(t_3^*,0)$ 的一、二阶偏导。从 $\partial_3T(t_3(\rho),-\rho)=0$ 得

$$
t_3(\rho)=t_3^*+\frac{T_{34}}{T_{33}}\rho+O(\rho^2),\qquad
m(\rho)=T_{\inf}-T_4\rho+\frac12\left(T_{44}-\frac{T_{34}^2}{T_{33}}\right)\rho^2+O(\rho^3).
$$

区间计算给出 $T_{34}/T_{33}\approx-0.539828$、$-T_4\approx2680.956$，二阶代价系数约为 $626.859$。允许第三截止调整所节省的二阶代价系数为 $T_{34}^2/(2T_{33})\approx724.305$。对 $0<\rho\le\rho_*$，$m(\rho)-(T_{\inf}-T_4\rho)$ 介于 $149\rho^2$ 与 $1091\rho^2$ 之间。 [射流运算](https://github.com/the-omega-institute/trureturing-books/blob/94ad6c52db61555ca7d9365a64ff9764e488bfd1/books/omega-math/zh/ch07-second-order-jet-calculus.md#sec-ch07-jet2-inverse-chain) · [实热响应与灵敏度复算](https://github.com/the-omega-institute/trureturing-books/issues/2380#issuecomment-7242491058)

当 $\delta=\rho_*-\rho$ 趋于零时，可行区的高度为 $O(\delta)$，宽度为 $O(\sqrt{\delta})$。在对数坐标 $(s,r)=(t_3,-t_4)$ 中写 $V(s,r)=T(s,-r)$，并在阈值极小点 $(s_*,\rho_*)$ 记 $a=V_r>0$、$b=V_{ss}>0$。等预算边界 $r=g(s)$ 在该点的曲率为 $-b/a$。令 $z$ 为带 $s-s_*$ 符号的 $\sqrt{\rho_*-g(s)}$，则 $ds/dz$ 在零点为 $\sqrt{2a/b}$。积分可行高度 $\delta-z^2$ 时，$ds/dz$ 的奇次项在对称区间上抵消，得到

阈值附近，第四截止的剩余移动量为 $O(\delta)$，第三截止为 $O(\sqrt{\delta})$，其中 $\delta=\rho_*-\rho$。把约化代价记为 $V(s,r)=T(s,-r)$，其中 $(s,r)=(t_3,-t_4)$。在阈值极小点 $(s_*,\rho_*)$ 记 $a=V_r>0$、$b=V_{ss}>0$。等预算边界 $r=g(s)$ 在该点的曲率为 $-b/a$。用带符号的坐标 $z$ 写成 $\rho_*-g(s)=z^2$，其中 $z$ 与 $s-s_*$ 同号。于是距阈值 $q$ 的水平切片由 $z=\pm\sqrt q$ 给出两个端点。两端相减时 $s(z)$ 的偶次项抵消，积分得到满足硬上限和预算的对数坐标面积

$$
A(\rho)=C_0\delta^{3/2}+C_1\delta^{5/2}+R(\delta).
$$

首项系数在 $(1.38477211,1.38477213)$ 内。用两道抛物线包住等预算边界，对 $0<\delta\le10^{-10}$ 得到 $1.383\,\delta^{3/2}<A(\rho)<1.387\,\delta^{3/2}$。面积以 $ds\,dr$ 计，每对可行坐标在预算内唯一确定前两枚截止与全部权重。 [面积推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/2490#issuecomment-7243446134)

如果在平方截止坐标中读出面积，靠近阈值的形状误差也有确定方向。对同一谱与配对，取预算 $B\in[1\,030\,993.7779,1\,030\,993.778]$，并用各自阈值的 $(s_*,\rho_*,a,b)$。实际边界和二次参照 $r=\rho_*-b(s-s_*)^2/(2a)$ 都用 $dx_3\,dx_4=e^{s-r}ds\,dr$。令 $D(q)$ 为深度 $q=\rho_*-r$ 处实际切片减去参照切片的带权贡献，$J_*=e^{s_*-\rho_*}$。**手工推导与区间计算。** 对每条 $0<q\le10^{-8}$ 的完整切片，

$$
0.54<\frac{D(q)}{J_*q^{3/2}}<1.90.
$$

因而当 $0<\delta\le10^{-8}$ 时，实际面积比同测度下的二次参照多 $0.216J_*\delta^{5/2}$ 至 $0.760J_*\delta^{5/2}$。强凸性和垂直方向的代价界把每条完整切片夹在两枚预算根之间。写逆位移为 $\psi(z)=s(z)-s_*$，则切片差来自在 $z=\pm\sqrt q$ 处相减的 $\Delta(z)=e^{z^2+\psi(z)}-e^{z^2+\sqrt{2a/b}\,z}$。两个指数的一次格相同，成对取差又消去偶次格。因此归一化切片差是 $\Delta'''/3$ 的非负加权平均。以阈值为中心，借《OMEGA 数学》§8.1–8.2 的有限卷积与复合包住三阶导数，便可在整个条带上判正。进一步夹定阈值处的三次格与五阶余项，得到上面的双侧界。 [有限射流复合](https://github.com/the-omega-institute/trureturing-books/blob/2cca15af66f204602814069c605bf2afba3d1125/books/omega-math/zh/ch08-dfinite-jets-and-cayley-unification.md#thm-ch08-cayley-composition-unification) · [完整切片的推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/2682#issuecomment-7244827839)

给这类配对布局加入硬上限 $t_4\le-\rho$，且固定总变差预算 $B=1\,030\,993.778$，第三截止还能在多大的区间内移动？**手工推导与区间计算。** 记 $\rho_*$ 为预算允许的最大收紧量，$s=t_3$，$V(s,\rho)=T(s,-\rho)$ 为消去前两点及权重后在上限处的代价。取阈值附近的正收紧量 $0<\rho\le\rho_*$。此时上限 $t_4=-\rho$ 满足严格符号条件。提高 $t_4$ 会降低代价，所以第三坐标的可行集为闭区间 $V(s,\rho)\le B$，两端的布局均用尽预算且达到第四截止上限。若 $\rho=0$，严格条件 $t_4<0$ 排除了上限处的布局，可行集相应为严格子水平集 $V(s,0)<B$。

令 $\delta=\rho_*-\rho>0$。在阈值极小点，记 $a=V_\rho>0$、$b=V_{ss}>0$。等预算曲线以第三坐标为横轴时有二阶极大值，曲率为 $-b/a$。将第三坐标的位移乘以一个正的解析因子，等预算方程就化为该乘积的平方等于 $\delta$。两端对应同一个解析逆在 $\pm\sqrt{\delta}$ 处的值，相减消去偶次项，故区间宽度为

$$
2\sqrt{2a/b}\,\sqrt{\delta}+O(\delta^{3/2}).
$$

用《OMEGA 数学》第 7 章的截断乘积与有限逆处理实系数热响应，得到首项系数 $2.07715817<2\sqrt{2a/b}<2.07715819$。在 $0<\delta\le10^{-10}$ 内，实际宽度介于 $2.075\sqrt{\delta}$ 与 $2.080\sqrt{\delta}$。 [二阶射流](https://github.com/the-omega-institute/trureturing-books/blob/1ff32194d87412533d2c0f09f368323188a5f23e/books/omega-math/zh/ch07-second-order-jet-calculus.md#sec-ch07-jet2-inverse-chain) · [投影推导与端点复算](https://github.com/the-omega-institute/trureturing-books/issues/2438#issuecomment-7243033023)

共同标度的驻定仍允许对单个截止的移动高度敏感。对单独检验截止敏感性的四点算例，移动最敏感的截止，相对移动不到 $8.6\times 10^{-120}$ 曲率就已转负，比上表的通用上界小 $800$ 倍以上，与 $311$ 单态实例同量级，截止之间的比值须精确到约 $120$ 位。$10^{-122}$ 的微调没有减少，只是转移并分摊到截止比值与权重上（[共同标度驻定及其代价](https://github.com/the-omega-institute/trureturing-experiments/blob/f516e0f09642194c1a309ffc0cfd94e129844b15/experiments/ch39-omega-research/replay/%E4%B8%A4%E7%82%B9%E6%88%AA%E6%AD%A2%E5%9C%A8%E5%8C%B9%E9%85%8D%E7%89%9B%E9%A1%BF%E9%A1%B9%E6%97%B6%E4%B8%8D%E8%83%BD%E9%A9%BB%E5%AE%9A%E7%9C%9F%E7%A9%BA%E8%AF%BB%E6%95%B0%E8%80%8C%E5%9B%9B%E7%82%B9%E6%B5%8B%E5%BA%A6%E5%AF%B9%E5%85%B1%E5%90%8C%E6%88%AA%E6%AD%A2%E6%A0%87%E5%BA%A6%E4%B8%80%E9%98%B6%E9%A9%BB%E5%AE%9A.md) · [区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/f516e0f09642194c1a309ffc0cfd94e129844b15/experiments/ch39-omega-research/replay/ch39-cutoff-scale-stationarity.py)）。

改用原来的平方截止坐标时，面积元为 $dx_3\,dx_4=e^{s-r}ds\,dr$。记实际面积为 $A_x$，并用同一面积元计算二次边界 $r=\rho_*-b(s-s_*)^2/(2a)$ 在同一硬上限下的面积 $A_{x,2}$。令 $J_*=e^{s_*-\rho_*}$。**手工推导与区间计算。** 对上述固定谱、配对与预算，当 $0<\delta\le10^{-10}$ 时，

$$
0.485<\frac{A_x-A_{x,2}}{J_*\,\delta^{5/2}}<0.491.
$$

距阈值 $q=\rho_*-r$ 的切片两端为 $s=s_*+\psi(\pm\sqrt q)$，其中 $\psi(z)=s(z)-s_*$。用《OMEGA 数学》§8.1–8.2 的截断卷积和指数复合，比较 $e^{z^2+\psi(z)}$ 与二次边界的 $e^{z^2+p_1z}$，其中 $p_j$ 为 $\psi$ 的第 $j$ 阶系数。偶次格在两端相减时消去。指数复合使 $p_2$ 贡献三次项 $p_1p_2$。积分给出 $\frac45(p_3+p_1p_2)\in(0.48803,0.48805)$，这是归一化面积差的 $\delta^{5/2}$ 项系数。五阶导数的区间包络将余项绝对值限制在 $2.4\times10^7\delta^{7/2}$ 以内。 [推导与平方截止切片复算](https://github.com/the-omega-institute/trureturing-books/issues/2583#issuecomment-7244115951)

继续展开可分辨原来包含在余项中的 $\delta^{7/2}$ 项。记 $L=p_3+p_1p_2$，则该项的系数为

$$
\frac47\left(L+p_5+p_1p_4+p_2p_3+\frac{p_1^2p_3+p_1p_2^2}{2}+\frac{p_1^3p_2}{6}\right).
$$

括号内后六项来自 $e^{\psi(z)}-e^{p_1z}$ 的五次系数，$L$ 来自面积元的因子 $e^{z^2}$。两端相减消去偶次项，对深度积分即得 $4/7$，解析逆位移给出固定预算下 $O(\delta^{9/2})$ 的余项。对 $B=1\,030\,993.7779,\ 1\,030\,993.77795,\ 1\,030\,993.778$ 分别用有向区间夹住阈值，由等预算边界的六阶格反演五阶位移，三点的 $\delta^{7/2}$ 系数均在 $(0.5279523,0.5279525)$ 内。

在阈值处只有一种布局，且 $t_4=-\rho_*$、$T=B$。这是因为解支的代价随 $t_4$ 严格降低，在阈值附近只需比较 $t_4=-\rho$ 上的最小值。用《OMEGA 数学》§7.1.1 的截断乘积与有限逆计算实系数热响应射流，消去前两点后读出第三坐标的代价曲率。区间证书将极小点定位在严格凸的区间，再夹定最小代价穿过预算的位置。进一步降低第四截止的上限会继续缩小可行集。 [射流运算](https://github.com/the-omega-institute/trureturing-books/blob/94ad6c52db61555ca7d9365a64ff9764e488bfd1/books/omega-math/zh/ch07-second-order-jet-calculus.md#sec-ch07-jet2-inverse-chain) · [模型推导与阈值复算](https://github.com/the-omega-institute/trureturing-books/issues/2411#issuecomment-7242695596)

如果预算稍有变化，平方截止坐标下的可行区仍比它的局部二次近似更大。**手工推导与区间计算。** 对同一谱与配对，令 $B\in[1\,030\,993.7779,1\,030\,993.778]$，用各自的阈值布局 $(s_*,\rho_*)$ 和 $V(s,r)=T(s,-r)$，其中 $(s,r)=(t_3,-t_4)$。记 $a=V_r(s_*,\rho_*)$、$b=V_{ss}(s_*,\rho_*)$、$\delta=\rho_*-\rho$。以 $A_x$ 为实际面积，以 $A_{x,2}$ 为同一硬上限下将边界换成 $r=\rho_*-b(s-s_*)^2/(2a)$ 的面积。两者都用 $dx_3\,dx_4=e^{s-r}ds\,dr$。当 $0<\delta\le10^{-10}$ 时，

$$
0.197<\frac{A_x-A_{x,2}}{e^{s_*-\rho_*}\delta^{5/2}}<0.803.
$$

设深度为 $q=\rho_*-r$，用 $z=\pm\sqrt q$ 标记左右边界，第三坐标的逆位移写成 $\psi(z)=s-s_*=p_1z+p_2z^2+p_3z^3+\cdots$。用《OMEGA 数学》§8.1–8.2 的截断卷积与复合展开 $e^{z^2+\psi(z)}$，与二次边界的 $e^{z^2+p_1z}$ 比较。两端相减消去偶次项，两个切片的一次项相同。指数复合在三次项中留下 $p_3+p_1p_2$，所以深度积分的归一化面积差系数为 $4(p_3+p_1p_2)/5$。移动阈值的闭区间证书将该系数统一夹在 $(0.2,0.8)$ 内，归一化余项绝对值小于 $2.32\times10^7\delta^{7/2}$。 [全预算区间的推导和复算](https://github.com/the-omega-institute/trureturing-books/issues/2609#issuecomment-7244357932)

在同一固定谱与交错同号配对下，取预算 $B\in[1\,030\,993.7779,1\,030\,993.790]$，每个预算按各自的阈值布局归一化。把点态缺口按同号对内的斜率抵消份额加权，可把全部预算内布局定位到同一根支。代价沿 $r$ 严格递增，在可行条带内沿 $s$ 强凸，所以每条完整切片的端点都是预算根。记 $D(q)$ 为同用平方截止面积元时，实际切片减去二次参照的贡献。**手工推导与有向区间计算。** 在全部 $0<q=\rho_*-r\le\rho_*$ 上，

$$
1.152<\frac{D(q)}{J_*q^{3/2}}<1.289.
$$

写等预算边界的深度为 $q=u^2H(u)$，其中 $u=s-s_*$。用《OMEGA 数学》的有限卷积与零常数项复合，逐阶消去三个剩余矩，得到边界的五阶射流。它的区间界给出 $Z(u)=u\sqrt{H(u)}$ 的逆位移 $\psi$ 满足 $\psi''>0$、$\psi'''>0$。令 $z=\sqrt q$，则 $\psi(\pm z)$ 的平均值为正，半差严格大于二次参照的 $\psi'(0)z$。因此实际切片的指数差等于较大的均值因子乘较大的双曲正弦。定量界来自这两项的导数上下界。沿深度积分给出 $0.4608<(A_x-A_{x,2})/(J_*\delta^{5/2})<0.5156$，适用于 $0<\delta\le\rho_*$。最深切片取自 $x_4=1$ 的连续闭包。在最高预算处，$\rho_*\approx4.679656772\times10^{-6}$，用原热响应直接二分得闭包切片的归一化差位于 $(1.22010471100,1.22010471106)$。 [有限射流复合](https://github.com/the-omega-institute/trureturing-books/blob/2cca15af66f204602814069c605bf2afba3d1125/books/omega-math/zh/ch08-dfinite-jets-and-cayley-unification.md#thm-ch08-cayley-composition-unification) · [区间证书与原矩复算](https://github.com/the-omega-institute/trureturing-books/issues/2822#issuecomment-7247111259)

预算扩至 $B\in[1\,030\,993.790,1\,030\,994.000]$ 时，仍能用各自峰值处的二次参照比较全部切片。**手工推导与有向区间计算。** 每个预算的完整边界上有 $1.004<\psi''<1.042$、$0.247<\psi'''<0.717$，并且 $3(Z'')^2-Z'Z'''>0.1968$。对 $0<q\le\rho_*$，归一化切片差 $D(q)/(J_*q^{3/2})$ 在 $(1.119,1.328)$ 内。对 $0<\delta\le\rho_*$，归一化面积差 $(A_x-A_{x,2})/(J_*\delta^{5/2})$ 在 $(0.4476,0.5312)$ 内。在中间预算 $B=1\,030\,993.895$，原热响应直接二分给出闭包切片差的归一化区间 $(1.220177235928,1.220177235932)$。 [统一导数界与原矩复算](https://github.com/the-omega-institute/trureturing-books/issues/2822#issuecomment-7247609841)

在端点预算 $B=1\,030\,994.000$，单独的全边界证书给出 $1.016<\psi''<1.030$、$0.0294<\psi'''<0.947$。归一化切片差在 $(1.065,1.385)$ 内，归一化面积差在 $(0.4260,0.5540)$ 内，深度范围同上。该预算的峰高约为 $8.300830822\times10^{-5}$，原矩二分给出闭包切片差的归一化区间 $(1.220249763881,1.220249763884)$。 [端点预算的区间证书](https://github.com/the-omega-institute/trureturing-books/issues/2822#issuecomment-7247335283)

单独取总变差预算 $B=1\,030\,994.500$，固定 #11661 的十六重标量双重态可见谱、零裸项与无隐场。四枚平方截止满足 $0<x_1<x_2<x_3<x_4<1$，权号为 $(-,+,-,+)$，同号对 $(1,3),(2,4)$ 各自抵消 $Dk$，保留五矩 $\sum_i p_i=K=1$、$W=10^{-122}$、$DK=DW=0$。**手工推导与有向区间计算。** 带权支持缺口将所有预算内布局限于共同根盒，收缩与局部自映射用 $(s,r)=(\log x_3,-\log x_4)$ 唯一确定前两枚截止，五矩消元唯一确定权重。代价 $V$ 随 $r$ 严格增加。竖向两端的代价夹住 $B$，给出唯一等预算图 $r=g(s)$，边界射流证得 $g''<0$。因而闭包恰为 $s_-\le s\le s_+$、$0\le r\le g(s)$，其中 $s_\pm$ 是 $g(s)=0$ 的两根。严格物理域取 $r>0$，$r=0$ 是 $x_4=1$ 的连续闭包。唯一峰高 $\rho_*\approx0.00026949355008352$，低于峰值的每条切片由左右两枚预算根夹定，峰处退化为一点。 [全域定位、边界证明与原始证书](https://github.com/the-omega-institute/trureturing-books/issues/2822#issuecomment-7247843630)

沿等预算图用六阶系数控制五阶系数在格内的变化。写 $u=s-s_*$、$G(u)=\rho_*-g(s_*+u)=u^2H(u)$，由 $H(u)=\int_0^1(1-v)G''(vu)\,dv$ 得 $H'''/3!$ 是从峰值到所取点的五阶系数按密度 $20(1-v)v^3$ 的平均。在整个边界上，包括峰值和连续闭包，$Z=u\sqrt H$ 满足 $Z'>0.9461$ 与 $0.2983<3(Z'')^2-Z'Z'''<0.5184$，其逆位移满足 $1.0126<\psi''<1.0325$、$0.3864<\psi'''<0.6106$。在共同的平方截止面积元 $dx_3\,dx_4=e^{s-r}ds\,dr$ 下，正二、三阶导数分别抬高两端位移的均值和半差。以该预算自身峰值的二次边界作参照，对 $0<q=\rho_*-r\le\rho_*$ 得 $1.1805<D(q)/(J_*q^{3/2})<1.277$。沿深度积分 $q^{3/2}$，面积界的常数为切片界的 $2/5$，从而 $0.4722<(A_x-A_{x,2})/(J_*\delta^{5/2})<0.5108$，其中 $0<\delta\le\rho_*$。原热响应二分给出 $r=0$ 的归一化差在 $(1.2205951770048,1.2205951770050)$ 内，高于 $B=1\,030\,994.000$ 的闭包值，两者各用自身峰值归一化。在严格内点 $r=0.00013$，归一化差在 $(1.220354882826,1.220354882828)$ 内。这组全深度界限定于 $B=1\,030\,994.500$，数值比较限定于所列切片。 [有向区间复算与原矩二分](https://github.com/the-omega-institute/trureturing-books/issues/2822#issuecomment-7269865998)

在 $B=1\,030\,993.778$ 的阈值附近，**手工推导与区间计算**给出对数坐标面积的首项系数 $C_0=\frac43\sqrt{2a/b}\in(1.38477211,1.38477213)$。用《OMEGA 数学》§8.2 的有限截断复合逐阶解等预算方程。若 $h_j$ 是 $\rho_*-g(s_*+u)$ 的 $u^j$ 系数，则反演 $z$ 的三次项给出 $C_1=h_3^2/(2h_2^{7/2})-2h_4/(5h_2^{5/2})$。区间计算给出 $0.06325<C_1<0.06329$。对 $0<\delta\le10^{-10}$，七阶边界射流给出 $|R(\delta)|<2.4\times10^7\delta^{7/2}$，所以实际面积比二次边界预测多出 $0.060\,\delta^{5/2}$ 到 $0.066\,\delta^{5/2}$。面积以 $ds\,dr$ 计，每对可行坐标在预算内唯一确定前两枚截止及全部权重。 [截断复合](https://github.com/the-omega-institute/trureturing-books/blob/9ab4b65e41eb42c4f01c9e43cc89cbc4c3147e7e/books/omega-math/zh/ch08-dfinite-jets-and-cayley-unification.md#sec-ch08-cayley-trig-unification) · [推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/2559#issuecomment-7243926126)

若要求移动截止时牛顿标定始终精确等于 $K=1$，真空读数还能翻负吗？固定这些驻定解的有符号权重 $p_j$，记单点牛顿、真空响应为 $k,w$，则 $K=\sum_jp_jk(x_j)$、$W=\sum_jp_jw(x_j)$，沿标定面有 $C=W$。在对数坐标 $u_j=\log(x'_j/x_j)$ 中，记 $a_j=p_jDk(x'_j)$、$b_j=p_jDw(x'_j)$，其中 $D=x\,d/dx$。在内部正规点 $a\ne0$，允许的速度满足 $a\cdot v=0$。各坐标限速 $|v_j|\le1$ 时，最大的一阶真空下降率为 $\min_\lambda\sum_j|b_j-\lambda a_j|$。任取 $\lambda$ 即给出上界。取 $b_j/a_j$ 按 $|a_j|$ 加权的中位数（仅计 $a_j\ne0$），令非零剩余量对应的速度取其符号的相反数，中位数处的速度即可补足约束并达到上界。

当一阶最优速度刚好触及盒面时，二阶补偿只能向盒内移动。把 $a,b$ 固定在起点，记 $S=\min_\lambda\sum_j|b_j-\lambda a_j|$，$F_*=\{v\in[-1,1]^n:a\cdot v=0,\ b\cdot v=-S\}$，并记 $\mathcal M=[\lambda_-,\lambda_+]$ 为全部加权中位数构成的区间。若 $a\ne0$ 且 $K,W$ 三次连续可微，半径 $r$ 的原盒内、沿 $K=1$ 的最小真空读数仍展开为 $c-Sr+Br^2+O(r^3)$。二阶系数为

$$
B=\min_{v\in F_*}\max_{\lambda\in\mathcal M}
   \tfrac12 v^{\mathsf T}\bigl(\nabla^2W(0)-\lambda\nabla^2K(0)\bigr)v.
$$

手工推导从位移 $u=rv+r^2z$ 出发。记 $\kappa(v)=\tfrac12v^{\mathsf T}\nabla^2K(0)v$，则标定要求 $a\cdot z=-\kappa(v)$，而每个已触边的坐标必须满足 $v_jz_j\le0$。任一最优乘子都给出 $b\cdot z\ge\lambda\,a\cdot z$。在允许的坐标方向中，若需降低牛顿读数，取实现下端点 $\lambda_-$ 的方向就能达到这个代价界。若需提高读数，则用上端点 $\lambda_+$。试点的标定余量可以用盒内 $O(r^3)$ 的位移补足。反过来，缩放后的精确最小点距一阶最优面至多 $O(r)$，因而两个端点的二阶式也给出所需的下界。

例如，取三节点 $x=(1/8,1/4,1/2)$、$p=(1/2,1/4,1/4)$，以 $k(x)=4x$、$w(x)=-(x-3/16)^3$ 作算例。一阶最优速度为 $(-1,-1,1)$。因为 $\kappa(v)=1/2$，须在二阶降低牛顿读数，第三坐标退入盒内，得到 $B=-87/2048$。若只代入第一节点的斜率比，则会低估 $9/256$。将 $w$ 反号后，所有坐标仍触边，但第一坐标退入盒内便能达到相应的二次型值。 [完整推导与精确有理复算](https://github.com/the-omega-institute/trureturing-books/issues/1953#issuecomment-7238876110)

从 $W=c=10^{-122}$ 出发，记 $R_*$ 为沿连续标定路径抵达 $W<0$ 所需的最小对数半径（取下确界），半径以路径上 $\max_j|u_j|$ 的最大值计。牛顿斜率非零的节点 $q$ 可作补偿，按当前位置取 $v_q=-\sum_{j\ne q}a_jv_j/a_q$，故沿全程 $dK/dt=0$。在半径 $10^{-113}$ 的盒内，区间计算验证了所选补偿速度的绝对值小于一，并给出 $-dW/dt$ 的正下界，足以使终点严格翻负。反向估计使用标量 $W-\lambda(K-1)$。它在两个标定端点分别等于相应的 $W$，沿盒内直线积分其梯度就给出任一标定终点翻负所需的位移下界。

在翻号尺度上，这条路径还给出原位移盒内的唯一最小值。对下表四组布局，取 $0<r\le4\times10^{-116}$。把补偿坐标的比较范围扩大到 $|u_q|\le1.7r$ 后，每组 $|u_j|\le r$（$j\ne q$）都有唯一的标定根。在整张标定图上，真空读数对非补偿坐标的偏导 $b_j-(b_q/a_q)a_j$ 保持严格定号。逐坐标取使读数下降的端点 $u_j=\pm r$，便得到唯一的最小角点。沿这个角点随半径移动的路径，补偿速度的绝对值小于 $0.999$，所以最小点始终落在原盒的 $|u_q|<r$ 内。

记 $S$ 为初始点的最大一阶下降率，$\phi(r)$ 为原盒内的最小真空读数。沿角点路径对 $K=1$ 两次求导，可以消去补偿坐标的加速度。以 $v$ 表示初始速度、$\lambda=b_q(0)/a_q(0)$ 表示初始斜率之比，$\phi(r)=c-Sr+Br^2+O(r^3)$ 的二阶系数为

$$
B=Q(v),\qquad Q(v)=\tfrac12 v^{\mathsf T}\bigl(\nabla^2W(0)-\lambda\nabla^2K(0)\bigr)v.
$$

若初始约化斜率 $d_j=b_j(0)-\lambda a_j(0)$ 有零分量，一阶下降率便可能在一整张面上相同。记 $F$ 为完整标定图上的一阶最优方向集。取 $a(0)\cdot v=0$、$|v_j|\le1$（$j\ne q$），并让每个 $d_j\ne0$ 的坐标取 $v_j=-\operatorname{sgn}(d_j)$。设两个读数在原点邻域三次连续可微。若 $Q$ 在这张面上有一个最小方向满足 $|v_q|<1$，则二阶系数为 $B=\min_{v\in F}Q(v)$。

手工推导从完整隐函数图出发。非零斜率在一个足够小的比较盒内保持符号，因此可逐坐标固定使读数下降的端点。把余下的方向按 $r$ 缩放，图上位移为 $u=rv+O(r^2)$，余项在 $F$ 上一致。展开 $W-\lambda(K-1)$ 时，补偿坐标的线性系数为零，故其二阶位移修正不会进入线性项。于是图上读数一致展开为 $c-Sr+r^2Q(v)+O(r^3)$，其中 $S=\sum_{j\ne q}|d_j|$。在完整图上取最小值得到下界，补偿严格内点的最小方向则给出原盒内达到同阶精度的试点。

四节点多项式算例中，二次型选出的自由速度为 $1/39$，位于许可区间内部。三节点触边算例中，精确标定迫使一个非零斜率坐标以 $r^2$ 阶退离端点，使真二阶系数比原单位切盒的一阶最优方向上算出的 $Q$ 多 $9/256$。[手工推导与精确有理复算](https://github.com/the-omega-institute/trureturing-books/issues/1932#issuecomment-7238778063)

对表中的四组非退化布局，把同一求导式用在整条角点路径上，区间计算给出 $|\phi''(r)|<3S$。因此 $\phi$ 在半径 $(1-10^{-115})c/S$ 处仍为正，在 $(1+10^{-115})c/S$ 处已为负。原盒内的最小值排除了前一半径内的翻号，角点路径在后一半径内给出了连续的翻号路径。这个相对误差界衡量沿精确标定面作线性近似的误差。表中的十进制区间还包含初始布局的数值不确定性。[最小路径的手工推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1843#issuecomment-7238331172)

| 可见谱与驻定布局 | $R_*$ 的区间 | 只动两点的充分半径 |
| --- | --- | --- |
| #11661，四点 | $[2.05401,2.05424]\times10^{-120}$ | $3.500\times10^{-120}$ |
| #11934，四点 | $[1.59458,1.59476]\times10^{-119}$ | $3.021\times10^{-119}$ |
| #12207，四点 | $[2.05609,2.05632]\times10^{-120}$ | $3.834\times10^{-120}$ |
| #11661，六点 | $[3.41190,3.41228]\times10^{-116}$ | $6.816\times10^{-116}$ |

只动两点时，一个节点推动真空读数下降，另一个补偿牛顿读数。表中两列均使用平方截止 $x=Q^2/M_P^2$ 的对数，换成 $\max_j|\Delta\log Q_j|$ 时，所有界均除以二。

表中四组布局的翻号半径还可用一个二次式估计。令 $\phi(r)$ 为半径 $r$ 内精确标定的最小真空读数。在翻号尺度上，各非补偿节点取各自的下降端点，补偿节点沿 $K=1$ 移动。记 $S=-\phi'(0)$、$B=\phi''(0)/2$，则 $c-Sr+Br^2$ 的近端正根为

$$
\widehat r=\frac{2c}{S+\sqrt{S^2-4Bc}}.
$$

沿最小读数路径三次求导，用 $K=1$ 消去补偿节点的三阶导数，便可估计二次式的余项。四组布局的 Arb 区间计算都给出 $\phi'''<0$ 与 $-\phi'>0$，覆盖从零到 $\widehat r$ 以及首次翻号边界的区间。因此 $\phi(\widehat r)<0$。Taylor 余项给出 $\widehat r$ 处的读数误差，再由中值定理除以途中下降斜率，得到 $0<(\widehat r-R_*)/\widehat r<10^{-231}$。这个界针对精确布局的近似误差，表中十进制区间仍受初始布局包络宽度限制。[手工推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1900#issuecomment-7238653866)

相同的三枚可见谱也允许翻号永远不可达的标定布局。取二节点匹配族中充分小的 $y>0$，另一节点 $x(y)$ 趋向满足 $w(x_*)/k(x_*)=c$、$k(x_*)>0$ 的内部点 $x_*>0$。这族解的起始值精确满足 $K=1,W=c$。因 $k(y)\to0$ 且 $k(x)<1$，充分小的 $y$ 给出 $x>y$，对应的权重为 $p=(1-k(y))/(k(x)-k(y))>1$ 和 $1-p<0$。将此处的权重固定。沿 $K=1$ 的连续路径，若两点相遇于 $z$，即有 $1=k(z)$，与全域 $k(z)<1$ 相矛盾。因此两点始终保序。由偏振前缀界得 $w$ 为正且严格递增，故 $W=w(y')+p(w(x')-w(y'))>0$。这两点满足起始匹配条件，四点与六点表中的共同标度驻定是额外条件。[标定路径与节点次序的区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/969e8412d3419bc6718ef060093016aa5a6f8dff/experiments/ch39-omega-research/replay/ch39-newton-preserving-cutoff.md)

同一 #11661 可见谱也有四点驻定布局，其一阶最优速度在四个坐标上都达到位移上限。取 $t_j=\log x_j$，前两个节点为 $-21.61,-21.58$，后两个约为 $-14.14124534,-14.12911366$。先令 $a_1=-a_4,\ a_2=-a_3$，再用真空读数的驻定条件确定两对斜率权重的比例。由 $\sum_jp_j=1$ 归一化后，区间压缩证书给出其余两个节点，使 $K=1$、$W=10^{-122}$ 均精确成立。此时 $s_j=b_j/a_j$ 随节点严格递增，前两点与后两点各占 $\sum_j|a_j|$ 的一半，故整段 $[s_2,s_3]$ 都是一阶最优乘子。

唯一一阶最优速度为 $v=(1,-1,-1,1)$，而牛顿读数沿 $v$ 的二阶项系数 $\kappa=\tfrac12 v^{\mathsf T}\nabla^2K(0)v$ 在 $(-0.683,-0.681)$ 内。为了精确配平，二阶内向位移必须提高 $K$。盒内所有能提高 $K$ 的坐标方向中，第三坐标的线性真空代价最小，故二阶系数取 $B=\tfrac12 v^{\mathsf T}\nabla^2W(0)v-s_3\kappa$，落在 $(1.486,1.489)\times10^{-5}$ 内。若采用同样满足一阶最优条件的 $s_2$，二阶系数会少算约 $1.50\times10^{-5}$。这个见证布局的权重总变差约为 $2.99\times10^{10}$。 [手工消元与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1982#issuecomment-7239007009)

固定上述可见谱和权重，若容许牛顿读数在半径 $r$ 的盒内偏离标定值至多 $\tau r^2$，曲率读数须用 $C=W/K^2$。**手工推导。** 固定 $0\le\tau\le-\kappa$，当 $r\downarrow0$ 时，最小曲率的展开为 $c-Sr+B_\tau r^2+O(r^3)$，其中 $B_\tau=B-(s_3-2c)\tau$。若把标定偏差写为 $K-1=\eta r^2$，内向位移须补上 $\eta-\kappa\ge0$ 的二阶牛顿系数。原来的第三坐标仍能以最低真空代价完成这一步。对 $K^{-2}$ 取二阶射流再乘 $W$，把每单位偏差的曲率代价从 $s_3$ 改为 $s_3-2c>0$，故二阶系数在 $\eta=-\tau$ 时最小。上述四节点区间证书给出 $(s_3-s_2)(-\kappa)>1.496\times10^{-5}$，偏振前缀的符号给出 $s_2>0$。因此 $B_0>1.486\times10^{-5}$，而 $B_{0.680}<-4.28\times10^{-9}$。在允许角点保留全部二阶标定偏差之前，最小曲率展开的二阶系数就已经变号。 [容差下的二阶最优值推导](https://github.com/the-omega-institute/trureturing-books/issues/2822#issuecomment-7248504175)

这里的除差以 $s=-\Psi_0/A$ 为横坐标，其中 $A=1+L$，$L$ 是质量加权的指数积分项。按质量排序的谱满足有符号偏振前缀非正、总和为负。对 $0<x\le1$，同一谱给出 $|L|\le1.2205\times10^{-4}$，而 $DL=(2\pi)^{-1}\sum_i\alpha_i z_i e^{-z_i/x}$ 的上界为正权质量矩 $(2\pi)^{-1}\sum_i\max(\alpha_i,0)z_i<2.494\times10^{-6}$，其中 $D=x\,d/dx$，$z_i$ 是无量纲平方质量，$\alpha_i$ 是牛顿读数的谱系数。于是 $A>0$、$A-DA>0$。在单调性定理中取分母 $B=-A$ 即得 $s$ 严格递增。除差符号使用上面的区间证书。[归一化有符号热迹的单调性](lean:D5/S3/Analytic/Asymptotics/NormalizedSignedHeatTrace.normalized_cutoff_heat_strictMono)

若第三个截止达到 $\log x_3\ge-22.5$，把两道除差的固定线性组合视为 $s$ 的函数，记其二阶导数为 $h$。以 $s(e^{-26.875})$、$s(e^{-25.3125})$、$s(e^{-22.5})$ 依次为 $a,b,d$。区间证书给出 $[a,b]$ 之外的 $h<0$。若节点跨过 $[a,b]$ 的一部分，帐篷核在这部分的最大值控制正部，再用同一点到 $d$ 的弦控制右侧的负部。若首节点不小于 $b$，整个节点区间的内部已经定号。只要 $[a,b]$ 上 $h$ 的正部积分小于 $[b,d]$ 上 $-h$ 乘权重 $(d-s)/(d-a)$ 的积分，相邻弦斜率就严格下降，二阶除差为负。前面的区间证书核验了三枚可见谱的符号和积分界。[三节点除差的符号判据](lean:D5/S3/Analytic/Interpolation/ConcaveKernelDividedDifference.three_node_slope_sub_slope_neg_of_lobe_bound)

在这三枚候选的固定可见谱上，这种灵敏度还有一个覆盖任意布局的界。令 $w(x),k(x)$ 为零裸项、无隐场的单截止真空与牛顿读数，并令固定带号权 $p_i$ 的和为一。原布局满足 $W=\sum_i p_iw(x_i)=c$ 与 $K=\sum_i p_ik(x_i)=1$。记 $D=x\,d/dx$、$T=\sum_i|p_i|$、$L=\sum_i|p_i|x_i$、$J=\sum_i|p_i|x_i^2$。对可见谱的偏振前缀分部求和给出 $ax^2\le Dw(x)\le bx^2$，可取 $a=62/(4\pi)$、$b=958/(4\pi)$。由牛顿权重还得 $|k(x)|,|Dk(x)|\le Bx$，可取 $B=32$。这些界在整个正截止轴成立。独立移动 $\log x_i$ 时，以最大单点位移为单位，最坏方向的真空导数为 $S_W=\sum_i|p_i|Dw(x_i)$，因而
$$
 S_W\ \ge\ aJ\ \ge\ a\max\{1/(B^2 T),\,\min_i x_i/B,\,2c/b\}.
$$
三项分别来自 $1\le BL$ 与 $L^2\le TJ$、$J\ge(\min_i x_i)L$，以及 $w(x)\le bx^2/2$。在 $n$ 个节点中，最敏感的单点至少能达到 $S_W/n$。在 $K=1$ 处曲率的相应导数为 $S_C=\sum_i|p_i||Dw(x_i)-2cDk(x_i)|$。记 $r=\max\{\min_i x_i,1/(BT)\}$，则 $S_C\ge(a-2cB/r)J$。

有限形变取 $x_i(t)=x_i e^{-\operatorname{sgn}(p_i)t}$。沿途有 $W(t)\le c-aJ(1-e^{-2t})/2$ 与 $|K(t)-1|\le BL(e^t-1)$。若 $aJ\ge8c$，取 $t=2c/(aJ)$ 即得到 $W(t)<0$。若另有 $4Bc/(ar)<1$，全程保持 $K>0$，曲率随真空读数一同翻号。例如 $T\le10^6$ 时，取 $t<4.2\times10^{-114}$ 即可翻负，而且始终有 $|K-1|<8.4\times10^{-114}$。这些位移用 $\log x=2\log(Q/M_P)$ 计。若不许向上越过普朗克截止，可只下调正权节点。由真空匹配式，其平方和 $J_+$ 至少为 $aJ/(2b)$。若 $aJ_+\ge8c$，只下调这些节点 $t_+=2c/(aJ_+)$ 即有 $W<0$。当 $BL(1-e^{-t_+})<1$ 时，沿途的牛顿读数保持为正。

在仅要求两条匹配方程和权重归一化时，正的导数下界仍允许翻号距离任意大。在小 $x$ 处，无质量层给出 $k(x)\sim x/(12\pi)$、$w(x)/k(x)\sim93x$。质量间隙使正质量层的修正呈指数衰减。对 $c=10^{-122}$，方程 $w(x_*)/k(x_*)=c$ 在 $c/186<x_*<2c/93$ 有单根。取两个节点 $x,y$，令权重为 $(p,1-p)$，其中 $p=(1-k(y))/(k(x)-k(y))$，即精确匹配 $K=1$。对充分小的 $y>0$，隐函数定理给出精确匹配 $W=c$ 的 $x=x(y)\to x_*$。负权趋于有限值 $1-1/k(x_*)$。在任意固定的独立对数位移盒内，负权的真空贡献一致趋零，正权贡献则有严格正的最小值。这族布局有量级为 $1/c$ 的共同有限总变差上界。这样的预算仍可能容许任意大的翻号半径。

只要求共同缩放的真空斜率为零时，$aJ_+\le bJ_-$，其中 $J_-$ 是负权节点的加权平方和。下调正权截止并上调负权截止，$W(t)\le(bJ_+e^{-2t}-aJ_-e^{2t})/2$，故 $t>\tfrac12\log(b/a)$ 就能翻负。若须遵守普朗克上限，只下调正权截止，$t>\log(b/a)$ 仍足够。两条路径上的 $K(t)$ 均为实解析函数且 $K(0)=1$，所以任一达到上述条件的开时间区间都含有 $K(t)\ne0$、曲率为负的点。

**手工推导。** 同时要求牛顿与真空驻定，可使翻号位移的上界与目标值 $c$ 成正比，比例由可见谱控制。沿用三枚可见谱、零裸项和无隐场。取共用的有限归一有符号截止测度，在三谱均满足 $K=1$、$W=c=10^{-122}$、$DK=DW=0$。热核递推给出 $k-Dk=-(2\pi)^{-1}\sum_{z_k>0}\alpha_k z_k E_1(z_k/x)$。无质量项恰好消去，且 $u^2E_1(u)\le ue^{-u}\le1/e$。因此 $|k-Dk|\le M_ix^2$，其中 $M_i=(2\pi e)^{-1}\sum_{z_k>0}|\alpha_k|/z_k$。对每一谱积分，$K_i-DK_i=1$ 给出 $J\ge1/M_i$，无需预设总变差上限。

在每条谱上，正权部分贡献了绝对真空斜率总量的一半，故至少为 $aJ/2$。由 $\sum_k|g_k|=1606$、$Dw\ge ax^2$ 及 $ue^{-u}\le1/e$，有 $|D\log(Dw)|<12$。只把正权截止乘以 $e^{-t}$，沿途向下的真空斜率至少为 $(aJ/2)e^{-12t}$。因此取 $t=3c/(aJ)$，只要 $e^{-12t}>2/3$，三个真空读数就同时翻负。沿途任一谱的牛顿偏差至多为 $32t\sqrt{TJ}$，这里用到了 $L^2\le TJ$。

对 $t>0$，真空读数还可从初始正权斜率 $S_i=\int Dw_i(x)\,d\mu^+(x)$ 得到双边界。沿途斜率的大小在 $S_i e^{-12s}$ 与 $S_i e^{12s}$ 之间（$0\le s\le t$）。由 $W_i(0)=c$ 积分得到

$$
1-\frac{S_i}{12c}(e^{12t}-1)\ \le\ \frac{W_i(t)}{c}\ \le\
1-\frac{S_i}{12c}(1-e^{-12t}).
$$

离散布局的 $S_i$ 是正权节点处 $Dw_i$ 的加权和。取 $k-Dk$ 对应于在对数尺度射流中用常数项减去一次项。有限位移的界则来自本节对实热核斜率的积分。 [《OMEGA 数学》§7.1.1 的射流运算](https://github.com/the-omega-institute/trureturing-books/blob/265384e74068a7b43938443a5052bfb37dc7e03b/books/omega-math/zh/ch07-second-order-jet-calculus.md#sec-ch07-jet2-inverse-chain) · [单侧翻号的实分析推导](https://github.com/the-omega-institute/trureturing-books/issues/2798#issuecomment-7250406906)

采用谱区间计算报告的 $M_{12207}<3.43\times10^{10}$，上述位移 $t=3c/(aJ)$ 小于 $2.09\times10^{-112}$。若总变差 $T\le10^{10}$，三条牛顿读数沿途均满足 $|K-1|<3.61\times10^{-111}$，曲率随真空读数一同翻负。上文的十三点共同标定满足这个总变差条件。这里沿固定权重的形变允许牛顿读数在上述误差内移动。所有位移按 $\log x=2\log(Q/M_P)$ 计。 [十三点节点、权重方程与总变差证书](https://github.com/the-omega-institute/trureturing-books/issues/2798#issuecomment-7245635148) · [可见谱输入算法](https://github.com/the-omega-institute/trureturing-experiments/blob/53b87f9bd8d5b6ab5dfa6f02dfdf10351a556a59/experiments/ch39-omega-research/replay/ch39-cutoff-total-variation-attainment.py#L268)

这三枚固定谱的无条件曲率灵敏度也严格为正。令 $s$ 为 $H(x)=Dw(x)-2cDk(x)$ 的唯一正零点。正质量层使 $s>x_*$。用 $(j-1)E_j(u)+uE_{j-1}(u)=e^{-u}$ 可把判断化为 $x_*$ 处的指数小余项。一个质量小于 $57\kappa$ 的带荷重层压倒质量均大于 $96\kappa$ 的负普罗卡贡献。令 $q=w(s)/k(s)>c$，小截止段和其余正轴上的估计给出 $|w(x)-qk(x)|\le50|H(x)|$。按带号权求和即得 $S_C\ge(q-c)/50>0$。这个下界可以比 $c$ 小一个指数因子。[完整推导与谱校验](https://github.com/the-omega-institute/trureturing-experiments/blob/d59dc6b6a7e2877bc0181d62646a02180e34a09a/experiments/ch39-omega-research/replay/ch39-independent-cutoff-sensitivity.md)

在背后支撑上述多矩独立性检验（例如判断真空值、牛顿常数与截止/希格斯斜率这三条实响应向量究竟是否线性无关，或衡量三枚候选零点响应空间的非退化体积）的，是实内积空间中三锚格拉姆（Gram）行列式的精确展开恒等式。该恒等式已由 Lean 4 内核冻结验证：

::: {.theorem #thm-ou-ch11-three-anchor-gram title="三锚实格拉姆行列式展开公式" lean="D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_formula"}
设 $E$ 为任意实内积空间（`[NormedAddCommGroup E]`、`[InnerProductSpace ℝ E]`），$u, v, w \in E$ 为任意三个向量，记 $G(u, v, w)$ 为其 $3\times 3$ 格拉姆矩阵（矩阵元为两两实内积 $\langle\cdot,\cdot\rangle_{\mathbb{R}}$，记为 `threeAnchorGram u v w`）。则其行列式精确满足

$$
\det G(u, v, w) = \|u\|^2\|v\|^2\|w\|^2 + 2\langle u, v\rangle\langle u, w\rangle\langle v, w\rangle - \|u\|^2\langle v, w\rangle^2 - \|v\|^2\langle u, w\rangle^2 - \|w\|^2\langle u, v\rangle^2.
$$

:::

::: proof
记 $a = \|u\|^2 = \langle u, u\rangle$、$b = \|v\|^2 = \langle v, v\rangle$、$c = \|w\|^2 = \langle w, w\rangle$，以及非对角实内积 $x = \langle u, v\rangle$、$y = \langle u, w\rangle$、$z = \langle v, w\rangle$。由实内积对称性，$G(u, v, w)$ 为对称三阶矩阵；按第一行展开三阶行列式得 $a(bc - z^2) - x(xc - yz) + y(xz - by) = abc + 2xyz - az^2 - by^2 - cx^2$，代回即证。完整证明由 Lean 内核检查。
:::

[@thm-ou-ch11-three-anchor-gram] 属于纯实内积代数（不宣称形式化任何引力动力学），但它精确刻画了多约束系统何时线性独立、何时塌缩为刚性依赖——而这正是下一节在“零点多目标联立”与“逐层热迹抵消”中反复遭遇的核心几何结构。

## 11.3 四层 $(-1, 3, -3, 1)$ 有限正真空配平与电弱破缺代价 {#sec-ch11-four-layer-ewsb}

$311$-单态方案之所以对截止如此脆弱，是因为它靠不同质量之间 $O(Q^4)$ 发散项的偶然抵消去拼出 $10^{-122}$。有没有办法让发散项在**一切**紫外截止下都精确相消，只留下一小块自然有限、严格为正的真空能？

### 11.3.1 对称点逐层配平、四层正真空与双钟曲率窗 {#sec-ch11-four-layer-hits}

若同时允许最小耦合实标量与规范单态**狄拉克费米子**，能否只在几个截止处测量真空密度，就判定每个质量层的净偏振数都为零？在 [@def-ou-ch11-four-layer-vacuum] 的零裸真空项约定下，令 $u=1/x$，按平方质量 $z_i$ 递增排列各层，合并同层偏振数 $g_i$。换积分变量得到

$$
F(u):=-32\pi^2\rho/M_P^4=\int_u^\infty H(t)\,\frac{dt}{t^3},
\qquad H(t)=\sum_i g_i e^{-z_i t}.
$$

**手工推导。** 对有限谱，若至少一个 $g_i$ 非零，删去零项后记符号交替次数为 $s$。指数 $-z_i$ 严格递减，故 $H$ 的不同实零点至多有 $s$ 个。若 $F$ 在 $r\ge1$ 个不同正逆截止为零，相邻两点间及最后一点至无穷远的尾区间上，$H(t)/t^3$ 的积分各为零。正权重与连续性保证每个开区间内至少有一个 $H$ 的零点，故 $r\le s$。这就把开区间上的逐层配平判据化成了有限观测判据。所引冻结声明给出 $H$ 的零点界。[指数和的符号交替界](lean:D5/S3/Analytic/ExponentialSum/DescartesRule.zero_bound)

把正负偏振分别看作两座正权谱塔。若参考塔恰有 $d\ge1$ 个不同质量层，全为正质量时，任意 $2d+1$ 个不同正逆截止的真空密度精确配平就强制两塔逐层相等；若其中一层无质量，只需 $2d$ 个。即使对照谱有无限多层，只要它在最小逆截止的固有时积分有限，正塔的热迹随 $t$ 递减，因此在该逆截止右侧有限，并由控制收敛定理知其连续。积分配平给出的热迹相等点数，恰好达到[第五章 §5.1](ch05-kinetic-trace-and-uv-ceilings.md#sec-ou-ch05-s01) 的非等距判据。

为什么少测一次就会留下歧义？记 $m$ 为上述次数减一，并固定这 $m$ 个逆截止 $u_j$。用新层与参考层交错排列成 $m+1$ 个节点，最后一个是新层；首个节点在全正质量情形是新层，在无质量情形是参考层 $0$。每个节点 $z$ 给出一列读数 $B(u_j,z)=\int_{u_j}^\infty e^{-zt}t^{-3}\,dt$。任取 $m$ 列都可逆，否则非零的至多 $m$ 项组合在 $m$ 个截止为零，超过其符号交替上界。这些有序子式同号，因为连续移动有序节点时行列式始终非零。依次删列所得的带号余子式因而正负交替，构成读数矩阵的零向量。选取其负项落在参考层，向原谱加上这个向量的足够小的正倍数，便得到一座读数完全相同的不同正权塔。这里允许任意给定的正实参考权重。

**只测固有时窗口的两端之差（手工推导）。** 设一次观测只给出 $F(a)-F(b)$，其中 $0<a<b$。与截止无关的裸真空常数在每次作差时消去。若两塔各占至多 $d\ge1$ 个平方质量层，正实权重的总和已知且相等，把同一宽度 $h>0$ 的窗口平移到任意 $2d-1$ 个互异正起点，就能唯一确定谱。即使所有窗口都有公共内点，次数也一样。少一次时，任意起点布局都容许两个不同的 $d$ 层谱给出相同读数。

将两谱之差合并到 $m\le2d$ 个系数非零的质量层 $z_i$，系数记作 $c_i$。若两谱不同，则 $m\ge2$。累计权重差 $C(y)=\sum_{z_i\le y}c_i$ 在最轻层之前和最重层之后都为零，至多变号 $m-2$ 次。令 $T(y)=\tfrac12\sum_i c_i(y-z_i)_+^2$，其中 $(s)_+=\max(s,0)$。这是 $C$ 从零起连续积分两次的结果。每次积分都不会增加变号次数，因为原函数从初值零出发，每到一个符号交替的取值，其增量都要求被积函数在相应区间取到该符号。对每个截断平方作 Laplace 变换，再沿窗口积分，得到两谱读数之差

$$
D_h(a)=\int_0^\infty e^{-ay}\phi_h(y)T(y)\,dy,\qquad
\phi_h(y)=\int_0^h e^{-ry}\,dr>0.
$$

若 $T$ 变号 $k$ 次，而 $D_h$ 在 $k+1$ 个起点 $a_j$ 为零，就可取这些 $e^{-a_j y}$ 的非平凡线性组合 $p$，令其在 $k$ 个变号分界点为零。这些零点已用尽系数变号数的上界。由指数和在达到上界时的符号公式，可选取整体符号使 $pT\ge0$ 且在一段区间上严格为正。于是 $\int_0^\infty p\phi_h T\,dy>0$，但按各起点的读数展开，此积分为零。故不同谱至多配平 $m-2$ 个起点。反过来，在任意 $2d$ 个有序质量上取总权重行和 $2d-2$ 行窗口读数。上述界保证每个最大子式非零，连续改变有序质量可知这些子式同号。逐列删除所得子式交替加号、减号，构成核向量。正负两侧各有 $d$ 层，归一后即为所求的等总权谱对。[指数和达到变号界时的符号](lean:D5/S3/Analytic/ExponentialSum/DescartesRule.exact_sign)

若宽度可变，即使两个端点都严格递增，任意多次读数也可能无法区分平方质量为 $(1,6,6)$ 与 $(2,2,10)$ 的两组单位权态。令 $x=e^{-t}$，热迹差为 $J(t)=x-2x^2+2x^6-x^{10}$。它在零点附近为 $t+O(t^2)$，在 $t=\log(3/2)$ 为负，在充分大的 $t$ 为正。扣除 $t=0$ 的零点后，指数和的界只容许两个正根 $p<q$。原函数 $P(t)=\int_p^t J(s)s^{-3}\,ds$ 在 $(0,p)$ 从负无穷严格增至零，在 $q$ 处取负的局部极小值。任取略大于 $q$ 的右端点 $b$，恰有一个 $a<p$ 满足 $P(a)=P(b)$。这些 $a$ 随 $b$ 严格递增，每个窗口都覆盖 $[p,q]$，两谱在每个窗口的积分都相等。若三窗的左右端点分别严格递增且第一窗的右端不超过第三窗的左端，则可区分任意两个等总权的至多两层谱。两端窗口若各自配平，便各用去一次热迹变号；中窗落在第一窗的尾段、两窗之间及第三窗的首段，各段的非零积分全都同号。[三窗判据、三态反例与独立积分复算](https://github.com/the-omega-institute/trureturing-books/issues/1689#issuecomment-7252409688) 若窗口端点分别严格递增，而且任意两个不相邻的窗口至多在端点相接，这个三窗判据可推广到任意层数。即使窗宽各异，$2d-1$ 个窗口也能辨认任意两份等总权的至多 $d$ 层正谱。少一窗时，每种这样的布局都有精确配平的两份不同谱。固定有限质量带时，窗差误差 $\varepsilon$ 给出平方质量输运界 $W_1=O(\varepsilon^{1/(2d-1)})$，指数为锐界。[变宽窗口的手工推导](appendix-f-smooth-exposure-and-mixed-readings.md#ou-ordered-overlap-vacuum-windows)

能否在测量之前，仅凭三个窗口的端点判断它们能否区分任意两份等总权的至多两层谱？设 $a_1<a_2<a_3$ 且 $b_1<b_2<b_3$。对每个试探平方质量 $z\ge0$，在三个窗口上分别计算

$$
M_{ik}(z)=\int_{a_i}^{b_i} e^{-zt}t^{k-2}\,dt
\quad (i=1,2,3,\ k=0,1,2),\qquad D(z)=\det M(z).
$$

三个读数能唯一确定谱，当且仅当 $D(z)$ 处处非负，允许孤立零点。例如 $[1,4],[2,6],[3,8]$ 虽有公共内点且宽度各异，仍能识别。换成 $[4,13],[5,24],[6,25]$，行列式在零质量处为正，在 $z=1/20$ 处为负。这个布局存在精确配平的两层谱对。

看出这个符号的意义，只需比较三个窗口各自偏重哪一段固有时。令 $A_i=M_{i0}$，$\mu_i=M_{i1}/A_i$ 是密度正比于 $e^{-zt}t^{-2}$ 的窗内平均时间。端点右移使平均时间严格增大，故 $r_i=A_i/A_1$ 满足 $r_2'=r_2(\mu_1-\mu_2)<0$。展开行列式得到 $(r_3'/r_2')'=-D/(A_1^3(r_2')^2)$。当 $z$ 增大时，各行归一化后的前两阶矩趋于 $a_i,a_i^2$，故 $D/\prod_i A_i$ 趋于正的 Vandermonde 乘积 $\prod_{i<j}(a_j-a_i)$。若 $D\ge0$，解析性保证 $r_3'/r_2'$ 严格递减。记 $f_i(z)$ 为单位权重质量层的第 $i$ 个窗读数，则 $f_i'=-A_i$。若 $c_0+\sum_i c_i f_i$ 有四个不同零点，用两次 Rolle 定理，求导后依次除以 $-A_1$ 和 $r_2'$，便得 $c_2+c_3r_3'/r_2'$ 至少有两个零点。这迫使四个系数依次为零，因而总权与三个窗读数在任意四个不同质量上的列向量线性无关。

反过来，在等距平方质量 $s,s+h,s+2h,s+3h$ 上取这四列。把它们换成零至三阶前向差分，行列式除以 $h^6$ 后在 $h\downarrow0$ 时趋于 $D(s)$。若 $D$ 某处为负，它在充分大的质量处又为正。因此对每个充分小的 $h>0$，两处之间都存在使四列行列式为零的平移 $s$。$r_2'<0$ 保证总权与前两窗的所有有序三列子式非零且同号。交替取子式构造带号权重，正负两侧各占两个质量层，得到等总权且前两窗配平的正谱对。第三窗也配平，恰当且仅当加上该窗后得到的四列行列式为零。若三窗首尾相接，总权给出热迹差在 $t=0$ 的零点，两窗配平又各给一个正零点。四项指数和的零点额度已用完，第三窗积分严格非零。前三个截止的真空积分只差同一非零常数，各谱用自己的常数裸项即可配平这三个原始水平。 [有限质量搜索区间与两组布局的复算](https://github.com/the-omega-institute/trureturing-books/issues/1689#issuecomment-7252557305)

**在一个截止处读取导数（手工推导）。** 若两份正权谱的总权重已知且相等，并且平方质量均在 $[0,Z]$（$Z>0$）内，可以把观测集中在同一个逆截止 $u_0>0$。参考谱占据 $d\ge1$ 层，其中 $e$ 层在区间端点。此时从 $F(u_0)$ 开始连续取到第 $2d-e-1$ 阶导数，恰好足以判定逐层配平。因为 $-u^3F'(u)$ 是热迹，这些导数逐项读出由 $e^{-u_0z}$ 加权的平方质量矩，函数值则保留一个固有时尾积分。把这些观测函数乘以 $e^{u_0z}$ 后，逐次应用 Rolle 定理可控制零点数。于是可以用观测的线性组合构造一个非负函数，让它恰在参考内层取双零点、在参考端层取单零点。该函数对两谱的积分都为零，因而对照谱只能占据同样的层，各层权重随后由矩方程确定。少取一项时，上文的交替子式构造仍给出同总权重的反例。[矩空间的边界唯一性](https://arxiv.org/html/1306.4872#S2) · [固有时核的推导](https://github.com/the-omega-institute/trureturing-books/issues/1824#issuecomment-7238099277)

例如取 $u_0=1$、$Z=2$，在 $z=1/2$ 和 $3/2$ 各放一份单位权重。用总权重、$F$、$F'$ 和 $F''$ 构造有序子式，便可从两层各移出少量权重，转放到 $z=0,1,2$，精确保留这四项数据。第四项真空读数 $F'''(1)$ 随之上升约 $0.00643933$。同一个截止位置因此也能区分这两份谱，前提是掌握足够多阶的精确导数。[两层算例复算](https://github.com/the-omega-institute/trureturing-books/issues/1824#issuecomment-7238099277)

同一热核也能读出固定截止下的质量分裂响应。以同一质量单位计，取平方质量 $a(1+j\epsilon)$，其中 $j=0,1,2,3$，$|\epsilon|<1/3$。在 $a=1,4$ 两层分别取带号重数 $16c_j$ 和 $-c_j$，其中 $(c_0,c_1,c_2,c_3)=(-1,3,-3,1)$。由 $(y-1)^3=-1+3y-3y^2+y^3$，带号热迹为 $H_\epsilon(t)=16B_\epsilon(t)-B_\epsilon(4t)$，其中 $B_\epsilon(t)=e^{-t}(e^{-\epsilon t}-1)^3$。热迹在原点为 $O(t^3)$，所以平方质量的零至二次带号矩精确为零。在共同逆平方截止 $u=Q^{-2}$ 下，略去公共因子，记真空差为 $F_\epsilon(u)=\int_u^\infty H_\epsilon(t)t^{-3}\,dt$。在第二层的积分中换元 $v=4t$，再用柯西卷积 $(e^{-s}-1)^3=-s^3+O(s^4)$，取 $s=\epsilon t$，得到

$$
F_\epsilon(u)=16\int_u^{4u}B_\epsilon(t)\frac{dt}{t^3}=16(e^{-4u}-e^{-u})\epsilon^3+O(\epsilon^4).
$$

撤去截止时，$u=0$ 的积分精确为零。每个 $u>0$ 的三阶系数都严格为负。实际重谱仍须联合匹配重壳阈值与电弱树势来确定层内位移，并给出各层截止独立变化的动力学控制。 [《OMEGA 数学》§8.1 的柯西卷积](https://github.com/the-omega-institute/trureturing-books/blob/703299494604dc4bd54dbee516445b91b1fe7375/books/omega-math/zh/ch08-dfinite-jets-and-cayley-unification.md#L7)

**未知裸项下，读数可分布在不同截止（手工推导，`ARGUED`）。** 若有些截止便于测量斜率，另一些只能测量真空密度本身，需要多少次读数？设两份候选谱各至多占据 $d\ge1$ 个不同的非负平方质量，层权为正实数，总权重相同且已知。每份谱各有一个未知的、与截止无关的裸项 $b$，实测量为 $Y(u)=b+F(u)$。任选 $k$ 个互异正逆截止 $u_1<\cdots<u_k$，在 $u_j$ 处从函数值连续读到第 $r_j-1$ 阶导数，$r_j\ge1$。只要 $N=\sum_j r_j=2d$，这些精确读数就能唯一确定各层质量、权重和裸项。任一种少一次读数的布局都有歧义。

记 $G$ 为两份真空读数之差，$J$ 为热迹之差，则 $G'(u)=-u^{-3}J(u)$。在每个 $u_j$，导数配平给 $J$ 至少 $r_j-1$ 重的零点（只读函数值时贡献为零）。相邻两处的 $G$ 都为零，由 Rolle 定理，它们之间还各有一个 $J$ 的零点。总权重相等又给出 $J(0)=0$，合计至少 $N$ 个零点，按重数计。合并同质量项后，非零的 $J$ 含有 $m\le2d$ 个指数项。不同零点的个数受系数变号次数限制。要计入任意重数，可先除以其中一个指数函数，再求导，这使项数减少一，而零点总重数至多损失一。从单个指数项处处非零出发归纳，便得上界 $m-1$。因此 $N=2d$ 迫使各层配平，此时一次绝对读数就确定裸项。[指数和的不同零点界](lean:D5/S3/Analytic/ExponentialSum/DescartesRule.zero_bound)

当 $N=2d-1$ 时，任选 $2d$ 个严格递增的平方质量，每个质量取一列。矩阵以总权重、相邻截止的函数值之差及所有实测正阶导数为行，共 $N$ 行。任取 $N$ 列均线性无关，否则相应的热迹差至多有 $N$ 项，却有上述 $N$ 个零点。每个有序最大子式都是同一个连续函数在有序质量组上的取值，在此连通域内处处非零，故符号相同。逐列删除所得子式交替取号便给出核向量。其正负两侧各占 $d$ 层，缩放到已知总权后，调节裸项之差即可配平首个函数值。例如在逆截止 $1,2,4$ 处读取三个函数值以及首末两处的斜率，总权重为一的两份谱可分别占据 $1,3,5$ 和 $0,2,4$ 三个平方质量。补读中间的斜率就能区分它们，差值约为 $8.86781\times10^{-6}$。[两谱的精确构造与积分复算](https://github.com/the-omega-institute/trureturing-books/issues/1689#issuecomment-7255427846) 当两份概率谱在 $[0,1]$ 上各至多占两层，在逆截止 $1,2$ 各测值与斜率时，四项读数的最大差 $\varepsilon$ 将平方质量输运距离控制在 $C\varepsilon^{1/3}$ 内，此指数已锐。见[附录 F 的推导](appendix-f.md#sec-ou-appf-mixed-stability)。

**五项热迹读数下的最大真空余量（手工推导，`ARGUED`）。** 取逆截止 $u_0=1$、平方质量带 $[1/2,4]$、正实权总量 $27$，并令裸真空项为零。记原谱为 $\sigma$，其加权矩为 $M_j=\int z^j e^{-z}\,d\sigma(z)$，故 $H^{(j)}(1)=(-1)^j M_j$。为指定前三项矩，沿射线

$$
m(r)=\left(3,\tfrac{17}{2}\log 2,27(\log 2)^2\right)+r(-1,1,-1)
$$

从 $r=0$ 起增大 $r$，记首次到达可行矩集边界的参数为 $r_*$。取 $(M_0,M_1,M_2)=m(r_*-1/100)$。在这三项矩和总权重给定时，分别取使 $F(1)$ 最小和最大的谱，将两谱等权混合。第四项读数 $H^{(3)}(1)=-M_3$ 就是这两份谱的三阶热导数的算术平均值。 [四项精确读数的构造](https://github.com/the-omega-institute/trureturing-books/issues/1958#issuecomment-7242853299) · [固定数据下的真空极值](https://github.com/the-omega-institute/trureturing-books/issues/1958#issuecomment-7242964840)

令 $h=H^{(4)}(1)$，$h_0$ 为其可行区间的精确中点，$W(h)$ 为给定五项读数时 $F(1)$ 的尖锐区间宽度。$W$ 在可行区间上严格凹，故仅有一个使真空余量最大的第五项读数 $h_*$。有 $0.0049<h_*-h_0<0.0052$，且 $0.000103659544<W(h_*)<0.000103661390$。 [第五项热迹读数的可行端点](https://github.com/the-omega-institute/trureturing-books/issues/1958#issuecomment-7243047690)

以 $e^{-z}$ 重加权后，热迹读数成为多项式矩，总权重成为 $e^z$ 的积分。第五项处于可行区间内部时，两端谱的混合给出六个互异的正权质量层，于是该矩点位于五维矩域内部。罗尔定理表明，四次多项式与指数项之和若不恒为零，至多有五个互异零点，故这六个层的投影点仿射无关。此处的真空下界有支撑仿射函数，对应于质量带上的核下界 $P=p_4+b e^z$，其中 $p_4$ 至多四次。若核与 $P$ 的接触累积到七重零点，罗尔定理先由核的负五阶导数推出 $b<0$，再与余差的严格正六阶导数矛盾。内点接触至少为二重，因而至多有四个接触层。若不同第五读数的两个极小谱混合后仍取到下界，它们便共用这些接触层，而前四项矩已在这些层上唯一确定权重。故真空下界严格凸。上界由混合可知为凹函数，二者之差 $W$ 遂严格凹。

在 $h_0+0.0049$ 与 $h_0+0.0052$ 处，区间算术分别验证宽度斜率为正与为负。左端读数处的宽度及该处的切线给出最大余量的上下界。在左端读数处，同五项热迹读数且总权重相同的两个正谱给出约 $0.646063618280118$ 与 $0.646167277824559$ 的真空读数。绝对误差不超过 $0.000051829772$ 的直接 $F(1)$ 测量足以区分二者。 [严格凹性证明与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1958#issuecomment-7244278452)

在约化模型的九个等距平方质量上，二阶矩之差的二次修正在中点 $m_*\approx3.8035896124$ 消失。见[附录 F](appendix-f.md#sec-ou-appf-vacuum-midpoint)。

**两次较晚热迹读数的剩余歧义（约化模型的手工推导）。** 已知热迹在逆截止 $1$ 的第 $0$ 至 $4$ 阶导数，并在两个不同的逆截止 $v_1,v_2>1$ 再测热迹。即使再测 $F(1)$，某些截止组合仍允许不同的正权谱。取 $q=2/3$、平方质量 $z_i=1/2-i\log q$（$0\le i\le8$）、零裸真空项及共同总权重 $27$。令 $r_j=q^{v_j}$。热迹差是 $e^{-t/2}P(q^t)$，其中 $P$ 的系数是权重差。总权重及热迹读数要求 $P$ 是 $(X-1)(X-q)^5(X-r_1)(X-r_2)$ 的常数倍。系数正负交替，取正部和负部并分别归一到总权重 $27$，即得一个五层谱和一个四层谱。

在 $t>1$ 上，以 $e^{-t/2}(1-q^t)(q-q^t)^5t^{-3}$ 为未归一的概率密度。记 $m,b$ 为该分布下 $q^t$ 的一阶矩和二阶矩。把热迹差代入固有时积分，得到 $F(1)$ 相同的充要条件
$$
(r_1-m)(r_2-m)=-(b-m^2).
$$
因为 $0<q^t<q$ 且方差严格为正，有 $m^2<b<qm$。于是恰在 $r_1>b/m$ 或 $r_1<(qm-b)/(q-m)$ 时，方程给出唯一的 $r_2\in(0,q)$，且 $r_2\ne r_1$。用逆截止表示，允许区间是 $(1,v_{\mathrm a})$ 和 $(v_{\mathrm b},\infty)$，其中 $v_{\mathrm a}\approx3.24163927$，$v_{\mathrm b}\approx4.15533504$。例如 $v_1=2$ 时，唯一的对应截止为 $v_2\approx4.51648070$。这两个谱在该处的热迹斜率相差约 $6.76623\times10^{-5}$。一次绝对误差不超过 $3.38\times10^{-5}$ 的斜率读数即可区分它们。 [推导、区间证书和独立积分复算](https://github.com/the-omega-institute/trureturing-books/issues/1958#issuecomment-7245342426)

**两个固有时积分给定时的剩余歧义（约化模型的手工推导与区间计算）。** 固定逆截止为 $1$，取九个平方质量 $z_i=m+(i-4)h$，其中 $0\le i\le8$ 且 $0<h<m/4$。裸真空项取零，热迹 $H(t)$ 与固有时积分 $J_p=\int_1^\infty H(t)t^{p-3}\,dt$ 共用正实权重。对充分小的 $h$，可构造一份五层谱与一份四层谱，各自总权重为 $27$，使 $H(1)$ 至 $H^{(4)}(1)$ 及 $J_0,J_1$ 分别相同。设 $\Delta J_2(h)>0$ 为两谱的第三项积分之差。在平方质量中点 $m_*$ 满足 $3.8035896123922123893744968<m_*<3.8035896123922123893744971$ 时，有

$$
\Delta J_2(h)=h^8\bigl(C_*+D_*h^4+O(h^6)\bigr),\qquad
\frac{\Delta J_2(h)}{\Delta J_2(h/2)}
=256+\frac{240D_*}{C_*}h^4+O(h^6).
$$

其中 $C_*\approx7.842479186\times10^{-6}$，$0.0000063828762366<D_*<0.0000063828762374$，且 $195.33240196<240D_*/C_*<195.33240200$。间距减半时，差值之比从上方趋于 $256$，其偏差每次约缩小为原来的 $1/16$。在 $h=1/192$ 处直接求解谱权重，得到 $\Delta J_2(h)\approx4.246621414\times10^{-24}$。这里的 $J_1$ 沿用热迹权重，物理牛顿项则使用各粒子种类自身的耦合系数。

令 $x=e^{-ht}$、$q=e^{-h}$，以权重差为系数写出多项式 $P(x)$，使热迹差为 $e^{-(m-4h)t}P(x)$。总权重及五个热迹读数要求 $P(x)$ 含因子 $(x-1)(x-q)^5$。把余下因子写成 $xh^2R_h(t)$，令

$$
\begin{aligned}
R_h(t)&=\frac{2(\cosh(ht)-1)}{h^2}+b_h\frac{\sinh(ht)}{h}+a_h,\\
d\nu_h(t)&=e^{-mt}t^{-3}\frac{2\sinh(ht/2)}{h}
             \left(\frac{2\sinh(h(t-1)/2)}{h}\right)^5dt .
\end{aligned}
$$

匹配 $J_0,J_1$ 等价于 $R_h$ 对 $1,t$ 正交。正密度下 $t$ 与 $\sinh(ht)/h$ 的协方差严格为正，故 $a_h,b_h$ 由这两个方程唯一确定。正交性迫使 $R_h$ 在 $t>1$ 至少两次变号，二次因子因而恰有两个根，均在 $0<x<q$。八个根都为正使多项式系数交替变号。以 $P(-1)$ 求出系数绝对值之和，再把正负两部各归一到总权重 $27$，得到

$$
\frac{\Delta J_2(h)}{h^8}=
\frac{27\int_1^\infty t^2R_h\,d\nu_h}{(2\cosh(h/2))^5(4-a_hh^2)}.
$$

在 $|h|\le r<m/4$ 内，被积式直到六阶的导数都受 $e^{-(m-4r)t}$ 乘一个多项式控制。上式为 $h$ 的偶函数，故可按 $1,h^2,h^4$ 依次展开两条正交方程，每次都用 $d\nu_0=e^{-mt}(t-1)^5t^{-2}\,dt$ 对应的同一个二阶矩阵求解。把系数代回归一化公式，再用 $E_1(m)$ 的交错级数与分部积分围住 $d\nu_0$ 的前九个矩。区间计算给出二次系数在所示中点范围内的一个更窄区间两端异号，并给出二次系数与首项之比在区间上严格递减，确定了唯一的局部零点 $m_*$。在此区间上计算四次系数即得上述 $D_*$ 的界。

**真空与热迹取在不同截止（手工推导，`ARGUED`）。** 两份正权谱的总权重相同、已知且为正，裸真空项取零，平方质量均在 $[0,Z]$ 内，$0<Z<\infty$。若参考谱只占一层，能否在 $u>0$ 测真空 $F(u)$，在另一个 $v>0$ 测热迹 $H(v)$？把总权重归一化为 $1$，令 $x=e^{-vz}$、$a=e^{-vZ}$、$f(x)=B(u,-\log(x)/v)$。热迹给出 $x$ 的均值，真空读数给出 $f(x)$ 的均值。若 $f$ 严格凸，Jensen 不等式取等就能认出单层。由此得到识别**每个**单层的锐条件

$$
v\le R_u(Z),\qquad R_u(z)=\frac{I_1(z)}{I_2(z)},\qquad I_j(z)=\int_u^\infty t^{-j}e^{-tz}\,dt .
$$

事实上，$v^2x^2 f''(x)=I_2(z)(R_u(z)-v)$。在 $z>0$ 处，$R_u$ 是按 $[u,\infty)$ 上密度正比于 $t^{-2}e^{-tz}$ 的分布计算的固有时均值，其导数是方差的相反数。它从 $z\downarrow0$ 时的无穷大严格降至 $R_u(Z)>u$。故阈值取等时曲线内部仍严格凸。超过阈值时，曲线沿 $x$ 增大的方向先凹后凸。在两段内各取一个中心和相同的充分小步长 $h$，则 $f(x-h)+f(x+h)-2f(x)$ 在两个中心异号。中间某处两态 $(x-h,x+h)$ 与重合的两态 $(x,x)$ 就有相同的两项读数。

对指定的参考坐标 $s\in(a,1)$，只需看切线在两端的余差 $D_s(y)=f(y)-f(s)-f'(s)(y-s)$。单层可唯一识别，当且仅当 $D_s(a)D_s(1)\ge0$。曲率至多变号一次，因此两端余差同号或有一个为零时，曲线始终在切线同侧，除 $s$ 外至多还接触一个端点。同读数迫使权重全在接触点上，均值 $s$ 排除了那个端点的权重。两端余差异号时，把一端与 $s$ 另一侧的近点连成弦，两种选端方式在 $s$ 处的弦高分居 $f(s)$ 两侧。连续移动弦端便可用两层正权精确复现读数。若 $s$ 本身是端点，单凭均值就能识别。[端点判据的推导与整数两态算例](https://github.com/the-omega-institute/trureturing-books/issues/1689#issuecomment-7239914242)

取 $u=1$、$Z=3$。重端切线在轻端的余差为 $D_a(1)=1/2-I_3(3)-I_2(3)\int_0^3 e^{vt}\,dt$，随 $v$ 严格递减，其唯一零点 $v_{\mathrm L}$ 落在 $(1.39286084691,1.39286084692)$。在 $1.35\le v\le1.50$ 内，靠轻端始终有一段可识别的内层。当 $v>v_{\mathrm L}$，靠重端也出现一段可识别内层，直至其切线恰好接触轻端的那一层。到达阈值时，重端仍可单凭均值识别，它附近的内层尚不能识别。在整个截止区间内，归一化曲率 $f''/(1+f')$ 在 $a<x<1$ 上随热迹坐标 $x$ 严格递增。[端点余差的推导与区间证书](https://github.com/the-omega-institute/trureturing-books/issues/1689#issuecomment-7242491459)

若两项归一化读数都有误差，记最大绝对差为 $\varepsilon$，用平方质量坐标中的 $W_1$ 度量对照谱到单层的距离。固定 $u,v,Z$，当 $v<R_u(Z)$ 时，这个距离为 $O(\varepsilon^{1/2})$，常数对所有参考层一致。阈值 $v=R_u(Z)$ 处，一致界变为 $O(\varepsilon^{1/3})$。此时任意固定内层仍有平方根界，两端点则始终由热迹单独给出线性界。

这两个指数来自切线余差。阈值以下，$f''$ 在区间内部有严格正的统一下界。阈值处，$f''(a)=0$，而正的固有时方差使 $f'''(a)>0$，从而 $f''(x)\ge c(x-a)$，其中 $c>0$。沿线段积分，$D_s(x)$ 至少为常数乘 $|x-s|^2$ 或 $|x-s|^3$。其谱平均由两项读数误差控制，因为 $f'$ 有界。Jensen 不等式和 $|x-s|\ge va|z-z_*|$ 随即给出距离界，其中 $z_*$ 是参考平方质量。将固定内层在 $x$ 坐标等权分到两侧，热迹精确相同，真空误差为二阶。阈值处取参考坐标 $s=a+h$，等权分到 $a$ 和 $a+2h$，热迹仍精确相同，真空误差为三阶，而距离仍与 $h$ 同阶。这两种拆分给出锐性。[统一误差界与固有时积分复算](https://github.com/the-omega-institute/trureturing-books/issues/1689#issuecomment-7240850180)

超过阈值后，只要参考层满足端点识别判据，仍有平方根界。这个界对固定 $u,v,Z$ 下的所有可识别参考层一致，包含切线恰好再接触质量带端点的情形。设拐点为 $c$。拐点切线在两端的余差异号，因此可识别内层与 $c$ 相隔一段正距离。对其中一层 $s$，令 $\sigma=\operatorname{sgn}f''(s)$，并记 $Y=\max\{\sigma(x-s),0\}$。沿 $Y>0$ 的方向，曲率符号相同，绝对值有统一正下界 $m$。这里用到 $f''(a)<0$，以及 $I_1(z)\to\infty$ 而 $I_2(z)\le1/u$，从而 $f''(x)\to+\infty$ 当 $x\uparrow1$。因此 $\sigma D_s(x)\ge mY^2/2$，另一侧也有 $\sigma D_s(x)\ge0$。热迹控制两侧位移之差，因为 $\mathbb E|x-s|=2\mathbb E Y-\sigma(\mathbb E x-s)$。对切线余差取谱平均，再用 $f'(s)\le1/(uva)$，得到 $\mathbb E Y^2\le 2(1+1/(uva))\varepsilon/m$。于是

$$
vaW_1\le 2\sqrt{\frac{2(1+1/(uva))}{m}\,\varepsilon}+\varepsilon .
$$

内层的等权拆分表明指数 $1/2$ 仍是锐的。若切线再接触端点 $e$，也可把一小份权重 $h/(|e-s|+h)$ 放在 $e$，其余放在 $s+\sigma h$。这个拆分精确保持热迹。端点上的切线余差为零，故真空误差为二阶，而移到端点的权重与平方质量输运距离都与 $h$ 同阶。[端点接触的手工推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1689#issuecomment-7241164027)

若切线接触重端 $a$，同时容许两项读数有误差，可以求出固定接触层的锐常数。记 $p=f'(s)$、$k=f''(s)>0$，并令 $\omega_s(\varepsilon)$ 为误差至多 $\varepsilon$ 时所有正对照谱的平方质量输运距离的上确界。则

$$
\lim_{\varepsilon\downarrow0}\frac{\omega_s(\varepsilon)}{\sqrt{\varepsilon}}
=\left(\frac{1}{vs}+\frac{Z-z_*}{s-a}\right)\sqrt{\frac{2(1+p)}{k}} .
$$

参考层附近的二次余差把热迹坐标的平均绝对位移控制在 $\sqrt{2(1+p)\varepsilon/k}$ 的首项内。重端附近的余差从零线性上升，所以这里的权重可以移到 $a$ 而只引入 $O(\varepsilon)$ 的输运误差。热迹平衡把这个重端权重限制在平均位移除以 $s-a$ 的首项内。公式中的两项分别将参考层的位移与重端权重换算成平方质量距离。达到首项的两层谱把权重放在 $a$ 与 $s+h$，使热迹差为 $-\varepsilon$、真空差为 $+\varepsilon$，从而用足切线余差的预算 $(1+p)\varepsilon$。[锐常数的手工推导、近阈值一致极限及区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1689#issuecomment-7241652592)

临近阈值时，重质量端旁有一段不能识别的内层，而端点本身仍由均值识别。固定 $u,Z$，令 $v_0=R_u(Z)$、$\delta=v-v_0>0$，记 $V=-R'_u(Z)>0$ 为平方质量 $Z$ 处的固有时方差。当 $\delta$ 充分小时，全部可识别层为 $[0,z_c]\cup\{Z\}$，其中

$$
Z-z_c=\frac{3}{2V}\delta+O(\delta^2).
$$

边界 $z_c$ 对应的切线恰好再次接触重质量端 $a$。若 $d=Z-z_*$，则 $D_s(a)=B(u,Z)-B(u,Z-d)+I_2(Z-d)(1-e^{-vd})/v$。将余差除以 $I_2(Z)d^2$ 后在 $d=0$ 延拓，得到 $-\delta/2+Vd/3+O(\delta d+d^2)$，其零点给出上式。由于 $\partial_s D_s(a)=(s-a)f''(s)$，重端余差先降后升，只有这一处内点零点。轻端余差 $D_s(1)$ 则先升后降至零，且 $D_a(1)$ 在阈值处严格为正，故略超阈值时所有内点的轻端余差仍为正。取 $u=1$、$Z=3$ 时，只要 $0<\delta\le 1/200$，上述识别范围就成立，且 $0<3-z_c<28\delta$。在整个区间内，上述接触层的局部常数也给出所有可识别单层在任意正读数误差下的锐统一平方根界。[手工推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1689#issuecomment-7242151559)

在这一临界邻域内，对所有可识别单层和所有正误差对照概率谱，$W_1/\sqrt{\varepsilon}$ 的上确界为 $K_c$，且每个比值都严格小于 $K_c$。固定接触层 $s_c=e^{-vz_c}$，令 $\omega_{s_c}(\eta)$ 为归一化读数误差满足 $\varepsilon\le\eta$ 时，对照谱到该层的平方质量输运距离 $W_1$ 的上确界。于是

$$
\begin{aligned}
K_c&=\lim_{\eta\downarrow0}\frac{\omega_{s_c}(\eta)}{\sqrt{\eta}}\\
&=\left(\frac{1}{vs_c}+\frac{Z-z_c}{s_c-a}\right)
\sqrt{\frac{2(1+f'(s_c))}{f''(s_c)}}.
\end{aligned}
$$

在 $a$ 和 $s_c+h$ 放置两层，调节权重，使归一化热迹和真空读数相对于参考层的差分别为 $-\varepsilon$ 和 $+\varepsilon$。当 $h\downarrow0$ 时，这些对照谱的比值趋于 $K_c$。热迹偏低时，承载重侧位移的权重会减少轻侧可用的权重。对轻侧位移使用带该权重的 Cauchy–Schwarz 界，就能抵消热迹偏低带来的增量。随着 $\delta\downarrow0$，$K_c=\Theta(\delta^{-1/2})$。 [临界展开](https://github.com/the-omega-institute/trureturing-books/issues/1689#issuecomment-7241441212) · [固定接触层的锐常数](https://github.com/the-omega-institute/trureturing-books/issues/1689#issuecomment-7241652592) · [全误差锐界的手工推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/1689#issuecomment-7241841089)

**多层谱的最后一次热迹应取在哪里？** 仍取零裸真空项，两谱均为平方质量带 $[0,Z]$ 上的概率测度。参考谱恰占 $d\ge2$ 个不同内层。固定真空积分 $F(u)$ 和 $0<v_1<\cdots<v_{2d-2}\le u$ 处的热迹，再在 $v>v_{2d-2}$ 处测一次热迹。与单层情形一样，能否识别每一份参考谱取决于一个固有时均值。此时先前的热迹读数改变了均值的权重。令

$$
w(t)=\frac{1}{t^2}\prod_{j=1}^{2d-2}(t-v_j),\qquad
R(z)=\frac{\int_u^\infty t\,w(t)e^{-tz}\,dt}{\int_u^\infty w(t)e^{-tz}\,dt}.
$$

识别每一份上述参考谱的充要条件是 $v\le R(Z)$。例如 $u=7/2$、$Z=5$、$(v_1,v_2)=(1,3)$ 时，阈值约为 $3.74756038$。取 $v=4$，在五个平方质量 $b+j\log 2$（$0\le j\le4$）上分别放置带号重数 $(1,-27,202,-432,256)$。以 $X=2^{-t}$ 为变量，其热迹差是 $e^{-bt}$ 乘以 $256(X-1)(X-1/2)(X-1/8)(X-1/16)$。因此正负两侧各有 $459$ 个态，三次热迹都相同。真空积分差在 $b=1.63043661513$ 和 $1.63043661514$ 处异号。两者之间有一个平移量使两层谱和三层谱的真空读数也精确相同。各自除以总态数后，额外热迹 $H(2)$ 在三层侧高出约 $0.0000940071$。

**手工推导。** 记 $S=\{0,v_1,\ldots,v_{2d-2},v\}$。算子 $L=\prod_{s\in S}(\partial_z+s)$ 消去已知总权的常数行和所有热迹行，留下 $LB(u,z)=\int_u^\infty(t-v)w(t)e^{-tz}\,dt$。$R'(z)$ 是相应方差的相反数。若 $v\le R(Z)$，则 $LB$ 在开区间严格为正。用 $S$ 对应的 $2d$ 个指数函数在每个参考质量处插值 $B$ 的值与一阶导数。除去一个指数因子再求导，逐次使用 Rolle 定理，可知 $k$ 项非零指数和按重数至多有 $k-1$ 个零点，故插值唯一。若余差在所指定的二重零点外另有零点，或其中一个零点的重数更高，由 $\partial_z+s=e^{-sz}\partial_z e^{sz}$ 逐次应用 Rolle 定理，就会得到 $LB$ 的一个内点零点。因此余差在支撑外严格同号。读数相同迫使对照谱只占这些质量，再由指数行确定权重。

若 $v>R(Z)$，由于 $w(t)\sim t^{2d-4}$，当 $z\downarrow0$ 时归一化权重移出每个有界区间，故 $R(z)\to\infty$。于是 $LB$ 在两个内点异号。把 $\prod_{s\in S}(X-e^{-hs})$ 的升幂系数依次放在 $b+jh$，就能在任意平移量 $b$ 下保持总权和全部热迹配平。对固定 $b>0$，真空差除以 $h^{2d}$ 后趋于 $LB(u,b)$，因为积分内每个因子 $(e^{-ht}-e^{-hs})/h$ 趋于 $s-t$，绝对值至多为 $|t-s|$。取充分小的 $h>0$，网格在带内，两处真空差仍异号。平移至一个零点，交错系数的两侧就给出读数相同的 $d$ 层谱和 $d+1$ 层谱。[插值推导、区间夹逼与独立积分复算](https://github.com/the-omega-institute/trureturing-books/issues/1689#issuecomment-7246767765)

若把两个热迹截止都放在真空截止之后，同一对谱沿质量轴平移，真空读数可以先后两次配平。取 $u=7/4$，在 $b+j\log 2$（$0\le j\le4$）放置带号重数 $(1,-23,126,-232,128)$。三层侧与两层侧各有 $255$ 个态。令 $X=2^{-t}$，则热迹差为 $e^{-bt}P(X)$，其中 $P(X)=128(X-1)(X-1/2)(X-1/4)(X-1/16)$。所以在每个平移量 $b\ge0$，两侧在 $t=1,2,4$ 的热迹都相等。真空积分差在 $(0.0216890402,0.0216890403)$ 和 $(2.0350348722,2.0350348723)$ 两个区间的端点分别异号。每个区间各有一次精确配平，此时所有平方质量都在 $(0,5)$ 内。多测一次 $H(3)$ 就可区分两侧，因为按总态数归一化后，三层侧减去两层侧的差为 $-21e^{-3b}/(64\cdot255)$。

**为何至多配平两次（手工推导）。** 两份不同的正谱总权相等，合计至多占据五个平方质量 $b+a_j$，其中偏移 $a_j\ge0$ 和各层权重固定，偏移间距任意。设它们在 $0<v_1<u<v_2<v_3$ 的三个热迹截止 $v_i$ 配平。将偏移递增排列，记 $J(t)=\sum_j c_j e^{-a_jt}$，其中 $c_j$ 为两侧权重之差。集合 $S=\{0,v_1,v_2,v_3\}$ 给出四个零点，而至多五个系数最多变号四次。由指数和的零点界，变号数恰为四。选取相减方向使首个非零系数为正，则 $J(t)$ 与 $\prod_{s\in S}(t-s)$ 处处同号。因此任何有别于这三处的正热迹截止都能区分两谱。[指数和的零点界](lean:D5/S3/Analytic/ExponentialSum/DescartesRule.zero_bound) · [达到变号数时的精确符号](lean:D5/S3/Analytic/ExponentialSum/DescartesRule.exact_sign)

令 $G(b)=\int_u^\infty t^{-3}e^{-bt}J(t)\,dt$ 为真空读数差。它在 $b=0$ 连续，在 $b>0$ 可由指数衰减在积分号下求导。对 $t>u$ 有 $t(t-v_1)>0$，故

$$
(\partial_b+v_3)(\partial_b+v_2)G(b)
=\int_u^\infty (t-v_2)(t-v_3)t^{-3}e^{-bt}J(t)\,dt>0.
$$

若 $G$ 在三个平移量为零，对 $e^{v_2b}G(b)$ 用 Rolle 定理，便得 $(\partial_b+v_2)G$ 的两个内点零点。再乘 $e^{v_3b}$ 使用一次 Rolle 定理，会使上式在内点为零。于是上述算例已经达到平移配平次数的上界。[两个根的区间夹逼与独立积分复算](https://github.com/the-omega-institute/trureturing-books/issues/1689#issuecomment-7249608681)

回到单层参考谱。继续增大其热迹截止 $v$，重质量端旁会重新出现一段可识别的内层。取 $u=1$、$Z=3$，令 $v_{\mathrm L}\in(1.39286084691,1.39286084692)$ 为重端切线恰好经过轻端的截止值。写 $\eta=v-v_{\mathrm L}$。当 $0<\eta\le1/1000$ 时，重端旁的可识别区间为 $[3-d(v),3]$。其内边界的切线恰好经过轻端，故可对 $D_{e^{-v(3-d)}}(1)=0$ 隐式求导。区间计算给出初始增长率 $k=d'(v_{\mathrm L}+) \in (13.96697518,13.96697520)$，并得到一致误差界 $|d(v)-k\eta|\le58\eta^2$。这里的宽度沿平方质量坐标度量。[手工推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1689#issuecomment-7242960770)

匹配热迹的有限谱算例、例外逆截止，以及区分归一化谱对的固定读数见[附录 F](appendix-f.md)。

**固定整数重数的锐界（`ARGUED`）。** 参考谱各质量层有正整数个态，对照谱也允许任意正整数重数。按平方质量递增排列参考谱的正质量层。设其中 $h$ 层有至少两个态，其余是单态层。用这 $h$ 层隔开单态层，得到长度依次为 $\ell_0,\ldots,\ell_h$ 的连续段，允许空段。任意预先选定的互异正逆截止中，确定参考谱所需的读数恰为 $r+1$ 次。参考谱含零质量时取 $\delta=1$，否则取 $\delta=0$。

$$
r=
\begin{cases}
2h+\ell_0+2\sum_{j=1}^h\lfloor\ell_j/2\rfloor,&\delta=0,\\
1+2h+2\sum_{j=0}^h\lfloor\ell_j/2\rfloor,&\delta=1.
\end{cases}
$$

全为单态层时，通常需 $d+1$ 次。若含无质量层且参考谱总层数 $d$ 为偶数，则需 $d$ 次。每个正质量层都有至少两个态时，整数谱达到上面的实权锐界。

记 $C(z)$ 为截至平方质量 $z$ 的对照态数减参考态数。由 $B(u,z)=\int_z^\infty A(u,w)\,dw$ 与 $A(u,w)=\int_u^\infty e^{-wt}t^{-2}\,dt$，两谱的读数差等于 $\int_u^\infty t^{-2}L(t)\,dt$，其中 $L(t)=\int_0^\infty e^{-zt}C(z)\,dz$。对两谱的非负累计数分别换序。最小逆截止处读数有限，保证其右侧的两个 Laplace 变换有限且连续。相邻采样点之间和末点之后各给出一个 $L$ 的零点。若 $C$ 非零且有 $s$ 次变号，取 $L$ 的 $s+1$ 个不同零点将导致矛盾。以这些零点为指数参数作线性组合，在 $C$ 每次换号处各插一个零点。指数和的零点按重数至多有 $s$ 个，故所插零点均为单根。选择总体符号使指数和在 $C$ 非零处与它同号，则两者乘积的积分严格为正。按 $L$ 的定义展开，它却等于零。

累计数从正转负，必须经过一个多态参考层，或在同一连续段内经过至少两个单态参考层。不同转折使用互不重叠的参考层。若从正开始，所有正质量层给出的转折预算为 $m=h+\sum_{j=0}^h\lfloor\ell_j/2\rfloor$，总变号数至多 $2m$。若从负开始，最早的参考层也已经耗用，有 $m'$ 次正转负的预算，其中 $m'$ 按去掉最早参考层后的序列计算。总变号数至多 $1+2m'$。无质量层不能用于任何正转负，因此含无质量层时的上界为 $1+2m$。无零质量时，去掉最早参考层使预算恰减一，唯有首段长度为奇数时预算不变。两种起始符号合起来给出 $s\le r$，故 $r+1$ 次读数保证逐层相等。

为在任意 $r$ 处保留歧义，给对照谱加一个平方质量为 $X$ 的单位态，再移动部分参考态恢复原读数。无零质量时选中全部首段单态层，其余各段各取偶数个，至多舍弃末尾一个。含零质量时各段都这样取，并将整个无质量层作为一个可移动质量。所选单态层和无质量层各提供一个位移参数。对每个正质量多态层，将原来同处于 $z$ 的 $w$ 个态放在 $z+a-(w-1)\sqrt v$ 和 $z+a+\sqrt v$，两处各放一个和 $w-1$ 个。参数 $a$ 移动平均质量，$v\ge0$ 使两处质量分离。两处的一阶根号项相消，故读数关于 $v$ 在零处的导数是 $w(w-1)B_{zz}(u,z)/2$。沿切线延拓到 $v<0$ 可得一阶连续可微的映射。无质量层的位移也可按 $B_z(u,0)=-1/u$ 作切线延拓。

这 $r$ 个参数的雅可比矩阵 $J$，按参数所属质量递增排列各列。每个可动质量的位移列正比于 $-A(u,z)$，每个分离参数列紧随其后，正比于 $-\partial_z A(u,z)$，比例系数均为正。相关的有序子式都非零。否则按相邻截止和尾积分可得一个含 $n$ 个系数的指数多项式有至少 $n$ 个不同零点。乘一个指数因子，再用微分消去首个多项式块，Rolle 定理归纳给出至多 $n-1$ 个零点。纯 $A$ 列的 $n$ 阶子式符号为 $(-1)^{n(n-1)/2}$，可令所有质量同时放大，让行列式中逆序配对的指数项主导。把相邻两质量作正向差商并令它们合并，便得到同样的符号，包括紧随其原列的导数列。

令 $b_j=B(u_j,X)$。逆函数定理给出参数向量 $-J^{-1}b+o(\lVert b\rVert)$，其中 $b_1$ 渐近支配其余分量。用有序子式计算，$J^{-1}$ 第 $j$ 行首项的符号为 $(-1)^{r+j+1}$，这里 $j$ 是列参数的编号。各分离参数的编号与 $r$ 同奇偶，因为其后的单态层按偶数个选取，其他多态层成对贡献参数。无质量位移的编号为一，此时 $r$ 为奇数。这些参数对应的逆矩阵项均为负，因而 $X$ 足够大时，分离参数和无质量位移均为正。构造留在非负质量域内，在指定的 $r$ 个逆截止处与参考谱精确相合。

一个无质量层已经能说明少测一次的代价。取 $u=1$，一个无质量态给出 $B(1,0)=1/2$。两个同质量的有质量态给出 $2B(1,z)$，它随 $z$ 从 $1$ 严格连续降至 $0$，故恰有一个 $z>0$ 能配平这一次读数。任取第二个不同的正逆截止就能区分二者。

**实权谱的局部稳定性（`ARGUED`）。** 设两座正谱塔的平方质量均在已知区间 $[0,Z]$，其中 $0<Z<\infty$。固定参考谱的 $d$ 个占据层，其中 $e$ 个位于区间端点，记 $k=2d-e$。任意 $k+1$ 个互异正逆截止已经足够。若另已知两谱总权重相等，任意 $k$ 次即可。令 $\delta$ 为这些位置的 $B(u,z)$ 读数绝对差的最大值。小误差下，两谱的总权重及按最近参考层归集的各层权重，差均至多为 $C\delta$。用平方质量为距离、把两谱各自归一为概率后，只要参考谱占有内点层，$W_1$ 就至多为 $C\sqrt{\delta}$。参考谱只占端点时，上界为 $C\delta$。常数可依赖于截止位置、区间与固定参考谱。

将逆截止排序并对相邻核作差，各行即在有序互不相交区间上以 $t^{-3}$ 加权积分 $e^{-tz}$。总权重已知时，常数行对应 $t=0$。取函数值及连续各阶导数的插值矩阵可逆。由多线性，其行列式等于合流指数行列式的积分。不同指数的带重数零点界保证被积式同号且非零。零端点只用到一阶导数 $B_z(u,0)=-1/u$。在这些行的张成空间内，取 $q$ 在参考内点成双零、在占据端点成单零，并在支集外一点取正值。插值行列式保证零点和重数恰如所定，故其余各处 $q>0$。计入常数因子后，$q$ 在最近层为内点的区域控制平方距离，在最近层为端点的区域控制距离本身。$q$ 对对照谱的积分为 $O(\delta)$。再把各层指示函数插值到参考层，并令插值函数在内点层的一阶导数为零。它与最近层归集的指示函数相差至多为 $q$ 的常数倍，因而可控制各层权重。先将对照谱移至最近参考层，再调整层权，得到输运上界。

把一个内点层等权分到 $z-h$ 和 $z+h$，输运距离为 $h$ 阶、读数差为 $h^2$ 阶。把端点层向内移动 $h$，输运距离与读数差的绝对值均为 $h$ 阶。这给出两种最优指数。少一次读数时，在相邻参考层之间各插一个新层，两端有空余时也各插一层。这样得到 $k+1$ 个新旧交错层。有序观测矩阵为 $k$ 行，其中包括已知总权重时的常数行。带号最大子式交替。选取总体符号使新层系数都为正，将其小倍数加到原参考谱上，就得到读数完全相同的另一座正谱。端点的线性指数在平方质量坐标中成立。把无质量层移到平方质量 $h$，在质量坐标中距离为 $\sqrt h$。

对照同一标量族的无质量参考谱时，固定逆截止起点、平方质量带、参考谱总权和各间距占总跨度的正比例。即使四个真空读数精确，只要二次背景差的预算固定且为正，短窗极限的最坏平方质量输运误差仍为正。四点锐界、无质量层的混合读数及两个独立背景下的最优窗口均见[附录 F](appendix-f-smooth-exposure-and-mixed-readings.md#sec-ou-appf-massless-mixed-readings)。

两个逆截止靠近时，读数间距进入稳定界。沿用零裸项，取共同总权为一，固定 $u>0$、$0<s<Z$ 和参考谱 $\delta_s$。在 $u,u+h$ 处各允许绝对读数偏差 $\varepsilon$。对 $[0,Z]$ 上任意正实权概率谱，最大的平方质量输运在 $h\downarrow0$、$\varepsilon/h\to0$ 时等价于 $2\sqrt{\varepsilon/(hD)}$，其中 $D=e^{-us}(R_u(s)-u)/u^2>0$，$R_u(s)=I_1(s)/I_2(s)$。

写 $B_w(z)=B(w,z)$，从 $B_{u+h}-r_hB_u$ 减去其在 $s$ 的值，其中 $r_h=B'_{u+h}(s)/B'_u(s)$。所得 $q_h$ 在 $s$ 有双零，其积分至多为 $(1+r_h)\varepsilon$。$q_h/h$ 的极限在 $s$ 曲率为 $D$、在别处严格为正，因为 $e^{uz}[-B'_u(z)]$ 严格递减。离开 $s$ 的固定小邻域，输运为 $O(\varepsilon/h)$，邻域内由二次项给出锐上界。取 $s-d,s+d$ 两层，调权使首项偏差为 $-\varepsilon$，再取 $d\sim 2\sqrt{\varepsilon/(hD)}$ 使第二项为 $+\varepsilon$。两层权重均趋于一半。 [推导与两层复算](https://github.com/the-omega-institute/trureturing-books/issues/1689#issuecomment-7243211314)

仍取 $[0,Z]$ 上任意正实权概率谱，令 $h\downarrow0$、$\varepsilon_h\to0$ 且 $\varepsilon_h/h\to\lambda\in[0,\infty]$。可行谱的弱极限恰为满足 $\int B_u\,d\nu=B_u(s)$ 和 $0\le H(s)-\int H\,d\nu\le 2u^3\lambda$ 的概率谱，其中 $H(z)=e^{-uz}$。$\lambda=\infty$ 时略去第二式的上界。两核差商一致趋于 $H/u^3$，而 $H$ 作为 $B_u$ 的函数严格凹。反过来，向适当端点混入 $O(h)$ 权重即可配平两读数的平均，剩余偏差互为相反数。若 $\lambda>0$ 且误差略超预算，再向参考层混入趋零的权重即可。$\lambda=0$ 时严格凹性迫使 $\nu=\delta_s$。任意 $\lambda>0$ 都可混入小份匹配 $B_u(s)$ 的端点谱而产生正输运。例如 $u=s=1,Z=3$、$\lambda=1/16$ 允许逼近纯端点谱，其输运距离约为 $1.79481244$。 [极限谱与端点权重复算](https://github.com/the-omega-institute/trureturing-books/issues/1689#issuecomment-7243389068)

若改为已知恰有 $N\ge2$ 个等权正单位态，参考仍只有一层 $s>0$，两读数按态数平均，则即使移去质量上限也有正的误差门槛（手工推导）。令 $p=(N-1)/N$、$C_h=(B_u+B_{u+h})/2$。若 $C_h(s)\le p C_h(0)$，用 $pC_h(t_h)=C_h(s)$ 决定剩余 $N-1$ 态的共同平方质量，门槛为 $B_u(s)-pB_u(t_h)$。否则剩余态全取零质量，门槛为 $B_u(s)-pB_u(0)$。低于门槛时所有可行质量一致有界，达到门槛便可有任意重的有限质量态。固定态数迫使最重的一态带走恰 $1/N$ 的权重。对 $u=s=1$、$N=3$，门槛随 $h\downarrow0$ 约为 $0.0194865h$。 [门槛推导与复算](appendix-a-core-replay-certificates.md#sec-ou-appa-vacuum-mass-bound)

这一锐界也适用于含端点的实权参考谱（手工推导，`ARGUED`）。若 $d$ 个占据层中有 $e$ 个位于已知平方质量带 $[0,Z]$ 的端点，并且至少有一个内层，令 $r=2d-e-1$，在 $u+a_jh$ 取 $r+1$ 次读数，偏移 $0=a_0<\cdots<a_r$ 固定。对原始读数各偏离参考值至多 $\varepsilon$ 的所有带内概率谱，最坏 $W_1$ 趋零当且仅当 $\varepsilon/h^r\to0$，其间的锐首项为 $C\sqrt{\varepsilon/h^r}$。每占据一个端点便少需一次读数，误差门槛也少一阶。譬如一层无质量、一层在带内时，三次读数要求 $\varepsilon=o(h^2)$。证书在端点呈线性、在内层呈二次，故首项的系数由内层分裂决定。[系数、推导与复算](appendix-a.md#sec-ou-appa-vacuum-confluent-transport)

设重部门只含同一带电表示的最小耦合复标量与狄拉克场。取固定质量单位 $M>0$，令 $y=M^2/m^2\in[1/4,1]$、$u=M^2/Q^2$。按紫外规范斜率计权，取纯标量参考谱 $S_0=\delta_1$，混合谱取 $S=3\delta_1/4+\delta_{1/4}/16$、$dD=dy/4$。于是

$$
\int(f+yf')\,dD=[yf]_{1/4}^1/4=\int f\,d(S_0-S).
$$

对去除调节器、在零动量相减的一圈欧氏规范极化，令 $w=r(1-r)$、$b=1-2r$、$L=\log(1+\xi yw)$，其中 $r\in[0,1]$、$\xi=p_E^2/M^2$。按上述权重归一的标量与狄拉克核分别为 $F_s=3\int_0^1 b^2L\,dr$ 和 $F_d=6\int_0^1 wL\,dr$。积分 $\partial_r(wbL)$ 即得 $F_d=F_s+y\partial_yF_s$。取 $f=F_s$，便知两谱在所有欧氏动量处的规范响应相等。取 $f=e^{-u/y}$，则在同一截止下，参考谱减混合谱的净偏振热迹为 $\int(3/2+u/y)e^{-u/y}\,dD>0$。

在只计该重部门、裸牛顿项与裸真空项均为零的一圈固有时处方中，两类场的逐场牛顿权均为 $1/3$，净偏振分别为 $2$ 和 $-4$，狄拉克场的逐场规范斜率是复标量的四倍。因此混合谱的牛顿与真空权分别为 $S+D/4$ 和 $S-D/2$。分别用 $A_2$ 和 $A_3$ 积分，其中 $A_n(u,y)=\int_u^\infty e^{-s/y}s^{-n}\,ds$，得到归一牛顿读数 $\widehat K$ 和真空和 $V$。两谱的 $\widehat K$ 都随 $u$ 从无穷连续降到零，每个正读数各自确定唯一截止。当 $\widehat K\to\infty$ 时，$u\to0$ 且 $A_n\sim u^{1-n}/(n-1)$，故同一牛顿读数下的真空比值趋于 $(23/32)/(55/64)^2=2944/3025<1$。

当 $\widehat K\downarrow0$ 时，记参考逆截止为 $u_0$。令 $s=u+t$，在连续项中再令 $y=(1+h/u)^{-1}$，得到 $A_n(u,1)=e^{-u}u^{-n}(1-n/u+O(u^{-2}))$ 及 $\int_{1/4}^1 A_n(u,y)\,dy=e^{-u}u^{-n-1}(1+O(u^{-1}))$。匹配 $\widehat K$ 给出 $u-u_0=\log(3/4)+O(u_0^{-1})$。混合谱与参考谱的 $V/\widehat K$ 分别提取首项 $1/u$ 和 $1/u_0$ 后，一阶修正为 $-5/(4u)$ 和 $-1/u_0$。相除即得

$$
\frac{V_{\rm mix}}{V_0}=1+\frac{\log(4/3)-1/4}{u_0}+O(u_0^{-2}).
$$

在 $1\le t<4/3$ 上有 $1/t>3/4$，故一阶系数为正。由连续性，至少有一个有限的正牛顿读数使两谱的真空能量密度也相等。此时 $V_0>0$，而 $\rho$ 与 $-V$ 成正比，故共同能量密度为负。物理模型仍须独立确定微观谱权、其余部门的贡献与绝对真空归一。 [连续谱的规范响应配平](https://github.com/the-omega-institute/trureturing-books/issues/3410#issuecomment-7251552285) · [牛顿标定与真空交叉复算](https://github.com/the-omega-institute/trureturing-books/issues/3410#issuecomment-7251605139)

逐质量配平后，重场在各表示之间如何分配，仍可用一个固定磁场来检验。取平直欧氏四维中的自由、最小耦合物质部门。在每个表示内，复标量与热迹除以四的完整 Dirac 场共用一份有限非负平方质量测度 $\mu_R$，五份测度均支撑在已知闭窗 $[a,a+W]\subset[0,\infty)$。在 $12$ 平面打开标定强度为 $B>0$ 的恒磁场，生成元为色基本表示特征值 $(1,-1,0)$ 对应的生成元、弱双重态特征值 $(1,-1)$ 对应的生成元与 $6Y$ 之和。对 $Q,u^c,d^c,L,e^c$，计重数的非零权绝对值依次为 $(1,1,1,2,3)$、$(3,4,5)$、$(1,2,3)$、$(2,4)$、$(6)$。令 $v=|q|Bt$，标量核减去自旋归一的 Dirac 核给出 $v/\sinh v-v\coth v=-v\tanh(v/2)$，零权抵消。因此，单独提取的热迹密度 $K$ 在每个 $t>0$ 给出
$$
-\frac{(4\pi t)^2}{Bt}K(t,B)=\sum_R U_R(x)\int e^{-st}\,d\mu_R(s),
\qquad U_R(x)=\sum_{q\ne0}|q|\frac{1-x^{|q|}}{1+x^{|q|}},\qquad x=e^{-Bt}.
$$

展开 $U_R$ 时，$x^n$ 将平方质量右移 $nB$。展开系数有界，任何正指数阻尼都使平移所得的有符号测度具有有限总变差，故完整精确曲线由拉普拉斯变换唯一性确定该测度。从 $a$ 起把它与原谱按宽 $B$ 切成半开带，并将每带移回 $[a,a+B)$。对基带的任一 Borel 子集，把各带在该集合上的权重作为 $H_R(x)$ 的系数。若 $W<4B$，每个 $H_R$ 至多三次，读数的前二十带给出 $\sum_R H_RU_R$ 的前二十项系数。公分母的次数为 $17$，通分并约去公因子 $1-x$ 后，分子次数至多为 $19$。因此读数相同的两套谱，其差对应的有理函数恒为零。四个本原十二次单位根处只有 $U_{e^c}$ 有极点，四个本原十次单位根处只有 $U_{u^c}$ 有极点，所以 $H_{e^c}=H_{u^c}=0$。再用四个本原八次单位根，得到 $H_L=0$。

对余下两个表示，令 $P_Q=3+2x+4x^2+2x^3+3x^4$，$P_d=4+x+6x^2+x^3+4x^4$。直接通分得到
$$
(U_Q,U_{d^c})=\frac{2(1-x)}{(1+x^2)(1+x^3)}(P_d,P_Q).
$$
两式之差 $P_d-P_Q=(1+x^2)(1-x+x^2)$，而 $P_Q$ 在这两个因子的根上分别取值 $2$ 与 $3(x-1)$。两个四次式互素，遂有 $H_Q=H_{d^c}=0$。因此带方程可逐表示解出各带的测度，包括原子与连续部分。

在 $W=4B$ 时，取平方质量 $a,a+B,\ldots,a+4B$。一套谱只在各层放 $Q$ 配平对，重数为 $(3,2,4,2,3)$。另一套只放 $d^c$ 配平对，重数为 $(4,1,6,1,4)$。由 $P_QU_Q=P_dU_{d^c}$，两套谱在全部固有时上的曲线相同。

两套谱在哪些质量上还能不同？对每个 Borel 集 $E\subset(0,B)$，在各平移带 $a+nB+E$ 上比较读数。只有前四个输入带经平移后能对这些集合贡献谱权，所以上述三次多项式论证仍逐表示确定其在 $a+jB+E$ 上的谱权。因而所有差异都集中在五个格点 $a+jB$（$0\leq j\leq4$），连奇异连续部分也已唯一确定。

记 $h_{R,j}$ 为这五点处两套谱的原子权重之差，$H_R(x)=\sum_{j=0}^4 h_{R,j}x^j$。在格点之外一致的前提下，两条曲线相同当且仅当 $\sum_R H_R U_R$ 的前二十一项系数全为零：通分并除以 $1-x$ 后所得多项式至多二十次，而所乘因子的常数项为一。这二十一条方程在二十五个原子权重上秩为二十一，故恰有四个独立的有符号重分配方向。给定一套谱，沿这些方向移动时，只须保持每个原子权重非负，即得同一曲线的全部非负谱。[四个方向与精确秩计算](https://github.com/the-omega-institute/trureturing-books/issues/3553#issuecomment-7255559174)。

要把这个判据用于实际重场，还须由物质作用导出配平谱及其耦合，并单独提取该部门正确归一的响应。

在同一最小耦合实标量的正谱模型中，真空与牛顿读数还可联合辨认单层。若两通道各有一个未知的截止无关背景，固定的三次真空读数与两次牛顿读数足以识别已知平方质量带内的任意单层。若两通道均须读取，四项固定读数总会漏掉某个内点参考。割线证明和立方误差门槛见[附录 F](appendix-f-smooth-exposure-and-mixed-readings.md#sec-ou-appf-mixed-reading-layout)。

**有限质量范围内的局部稳定性（`ARGUED`）。** 固定整数参考谱，令参考谱与对照谱的平方质量均落在 $[0,Z]$，其中 $Z>0$。在上面恰好够用的 $r+1$ 个逆截止处，记归一化读数的最大误差为 $\delta$。当 $\delta$ 足够小时，两谱的总态数相同，可按从轻到重的顺序匹配各态。若某个 $0<z<Z$ 的参考层含两个或更多态，匹配后平方质量的绝对位移之和至多为 $C\sqrt\delta$。其余情形至多为 $C\delta$。常数可依赖参考谱、质量上界与采样位置。

固定一个采样位置时，每个态的贡献至少为 $B(u,Z)>0$，所以有界读数给出态数上界。允许质量重合，固定态数的有序谱落在紧集内。由精确读数的唯一性，误差趋零时，每个参考层附近的态数最终等于该层的重数。记所有位移的最大绝对值为 $\eta$。对正质量层 $z_i$，记该层位移之和与平方和为 $a_i,b_i$。无质量层只需位移和 $a_0\ge0$。首阶读数项为 $-A(u,z_i)a_i$，正质量层的二阶项为 $-\partial_z A(u,z_i)b_i/2$，余项为 $O(\eta\sum b_i)+o(a_0)$。在单态层和上端点 $Z$ 处，$b_i\le\eta|a_i|$。由正质量节点的 $A$ 列线性无关，吸收这些小项，得到 $\sum_{z_i>0}|a_i|\le C(\delta+a_0+\sum_* b_i)$，其中星号限于区间内部的正质量多态层。若两个待控项都为空，此式已给出线性估计。

若有无质量层或内部多态层，取采样函数的实线性组合 $g(z)=\sum_j c_j A(u_j,z)$，使它在每个正参考质量处有一个简单零点。在相邻两个内部多态层之间，若夹有偶数个参考层，就在间隙里加一个简单零点。同时有无质量层和内部多态层时，若首个内部多态层之前有偶数个正参考层，再在它之前加一个。所需零点数至多是正质量层数加上多态层之间偶数长度单态段的数目，含无质量层时再计首段为偶数的情形。由 $r$ 的公式，该数至多为 $r$。使用比所需零点多一个的采样位置求线性组合，上面的有序及合流子式保证这些零点全为单根，且没有其他零点。取总体符号，使所有星号层处的 $-g'(z_i)$ 为正，并在有无质量层时使 $-g(0)>0$。若只有无质量层需要控制，单独选取零质量处的符号。

用这一线性组合读取误差，会消去正质量层的首阶项，并以严格正的系数读取 $a_0$ 与各星号层的 $b_i$。用位移和的估计吸收余项，得到 $a_0+\sum_*b_i\le C\delta$，进而 $\sum_{z_i>0}|a_i|\le C'\delta$。单态层及端点的绝对位移和就是 $|a_i|$。内部多态层的绝对位移和至多为 $\sqrt{w_i b_i}$，其中 $w_i$ 为该层重数。当存在这样的层时，将其中两态的平方质量分别移动 $\pm\epsilon$，总位移为 $2\epsilon$，读数误差为 $O(\epsilon^2)$。其余情形将任一态移入区间内 $\epsilon$，读数误差与 $\epsilon$ 同阶。这给出两个最优指数。

**共同整数态数已知时的无界识别（`ARGUED`）。** 假定两谱都有恰好 $N>0$ 个单位权态，且总数另已知。固定有 $d$ 个有限占据层的参考谱。令 $\delta_0$ 表示是否占据无质量层，$h$ 为重数至少二的正质量层数，$\ell_0,\ldots,\ell_h$ 为这些层所隔开的正质量单态段长度，包括首段和末段。若裸真空项已知，任意互异正逆截止的精确读数门槛为
$$
 K=\begin{cases}
 d,&h=0,\\
 d+h-\sum_{j=1}^{h-1}(\ell_j\bmod 2)-\delta_0(\ell_0\bmod 2),&h>0 .
 \end{cases}
$$

将两谱按质量升序配对。向左移动的态给累计差贡献正区间，向右移动则给负区间。异号区间内部不交，并按配对顺序排列。正质量单态可选任一符号，正质量多态层至多贡献有序的 $+,-$，无质量层只能贡献负号。最长交替列恰有 $K$ 项。在两个多态层之间，以及已占据的无质量层到首个多态层之间，单态段长度若为奇数便少用一项。因此上面的积分核定号论证在裸项已知时从 $K$ 个读数给出唯一性。要证明少一次不够，按一个最长交替列移动各态。每个贡献两个符号的多态层另设一个对称分裂参数。合流矩阵的带号最大子式将一维核定向，使各分裂参数和无质量位移都为正。隐函数定理给出同总数、同 $K-1$ 次读数的不同精确谱。

该论证也容许对照态暂到无穷处，此时核取零。于是 $x=e^{-u_1z}$ 中的紧性与精确唯一性保证，读数误差 $\varepsilon$ 充分小时，所有对照态自动落入某个有界质量区间。其上平方质量的排序绝对位移和与 $x$ 坐标中归一概率的输运具有同一局部阶。用一组带号读数控制正质量多态层的位移平方和与无质量层的非负位移，再用其余首阶项控制单态位移。如果参考谱含正质量多态层，锐阶为 $O(\sqrt{\varepsilon})$，否则为 $O(\varepsilon)$。前一种用分裂两态达到，后一种移动一态即可达到。 [最少读数及合流核证明](https://github.com/the-omega-institute/trureturing-books/issues/1689#issuecomment-7236934209)

若还需从读数中确定一个未知的、与截止无关的裸真空常数，门槛恰为 $K+1$ 次。设 $Y(u)=b+\int B(u,z)\,d\sigma(z)$。将相邻读数相减，每项差只读出相应有限固有时窗，裸常数消去。$K$ 个窗各给累计态数之差的拉普拉斯变换一个零点。上面的交替符号界最多容许 $K-1$ 个零点，故谱必相同，再代回任一读数求 $b$。少测一次时，$K-1$ 个窗的平移和分裂矩阵仍有相同的有序子式符号。因此可沿合流矩阵的可行方向构造另一座同总态数的谱，并用裸常数吸收第一个读数差，使全部 $K$ 次读数精确相等。例如参考平方质量 $(0,1,2,2,3)$ 的 $K=4$，裸项未知时便需要五次。 [有限窗与合流子式](https://github.com/the-omega-institute/trureturing-books/issues/1689#issuecomment-7252218441)

如果参考谱也在质量带内变化，质量层可以同时聚在一起。固定正整数 $N$ 与 $0<Z<\infty$。设两谱各有 $N$ 个单位权态，平方质量都在 $[0,Z]$，且各有一个与截止无关的未知裸真空常数。在任给 $N+1$ 个固定互异正逆截止处，若完整真空读数的最大差为 $\varepsilon$，则按质量升序配对的平方质量总位移 $D$ 满足 $D\le C\varepsilon^{1/N}$，其中 $C$ 只依赖态数、质量带和采样位置。指数 $1/N$ 最优。

**手工推导。** 相邻读数相减，裸常数消去。对两谱的累计态数差 $A(z)$ 积分，所得读数差对应的核为 $\int_{u_j}^{u_{j+1}}t^{-2}e^{-zt}\,dt$。相反方向的配对区间内部不重叠，所以 $\int|A|=D$，而 $A$ 至多变号 $N-1$ 次。若有 $r$ 个变号点，前 $r+1$ 个窗口核的有序行列式给出一个系数有统一界的线性组合。它与 $A$ 同号，其绝对值至少为某个正的常数乘以到这 $r$ 个点的距离之积。这个下界来自对有序固有时积分的指数行列式展开。用范德蒙德因子抽出质量差，再用除差约去变号点相互接近时出现的因子。每个变号点周围取半径 $D/(4N\max(1,r))$，这些邻域至多容纳一半的 $\int|A|$，因为 $|A|\le N$。故 $D^{r+1}\le C_r\varepsilon$，再用 $D\le NZ$ 得到所述界。取两组互异实根，所对应的两个首一 $N$ 次多项式只差常数项。将两组根以同一比例 $\eta$ 缩入同一个正质量内点附近，前 $N-1$ 阶幂和配平，位移与 $\eta$ 成正比，读数差至多为 $O(\eta^N)$。 [有限质量带的统一界与锐性](https://github.com/the-omega-institute/trureturing-books/issues/1689#issuecomment-7252218755)

若有测量误差，还要考虑重层的可见度。由 $e^{-zt}\le e^{-zu}$（$t\ge u$），增添一个单位权重的重层，在所有 $u\ge u_{\min}>0$ 处造成的 $F$ 读数变化至多为 $e^{-u_{\min}z}/(2u_{\min}^2)$。

**无质量上界时的输运（`ARGUED`）。** 固定逆截止 $0<u_1<\cdots<u_m$，在 $x=e^{-u_1z}$ 中度量距离。总权重未知时，把原谱各自归一成概率也无法得到局部 Hölder 界。取 $\mu=\delta_0$、$\nu_n=\delta_0+n^{-1}\delta_n$。对所有 $u\ge u_1$，最大读数差为 $B(u_1,n)/n\sim e^{-u_1n}/(u_1^3n^2)$。概率输运距离恰为 $(1-e^{-u_1n})/(n+1)$，衰减慢于读数差的任意正幂。若改加一个单位重数，读数误差趋零而距离趋于 $1/2$。

两种概率可以恢复锐界。若固定参考谱的 $d$ 个有限占据层包含无质量层，取 $k=2d-1$，否则取 $k=2d$。若已知两谱总权重相同，$k$ 个互异逆截止读数已足以控制原谱归一化后的概率。若对谱塔 $\sigma$ 有 $F_\sigma(u_1)>0$ 且有限，其中 $F_\sigma(u)=\int B(u,z)\,d\sigma(z)$，则可用概率 $B(u_1,z)\,d\sigma(z)/F_\sigma(u_1)$，原谱的总权重允许无限。这时需 $k+1$ 次读数，首读数也计入。两种情形中，若参考谱含正质量层，$W_1$ 的最优局部阶为 $O(\sqrt{\varepsilon})$。若参考谱只含无质量层，最优阶为 $O(\varepsilon)$。这里 $\varepsilon$ 是直接积分读数差的最大绝对值。

证明分别用函数组 $(1,B_1,\ldots,B_k)$ 和 $(1,B_2/B_1,\ldots,B_{k+1}/B_1)$，其中 $B_j=B(u_j,\cdot)$。由 $B(u,z)\sim e^{-uz}/(u^3z)$，各非常数函数在紧化的重端均趋零。插值一个在该端取一、在正质量参考层成双零、在占据的无质量层成单零的证书。有序核积分使合流插值矩阵可逆，比值组先乘回 $B_1$。证书在正质量参考层附近控制距离平方，在无质量层附近控制距离本身。再插值层指示函数即可控制最近层归集后的概率变化。分裂内点权重和将无质量层向内移动分别达到两种锐阶。少一次读数时，交错节点上的带号最大子式给出精确歧义。 [无界输运证明与重尾例](https://github.com/the-omega-institute/trureturing-books/issues/1689#issuecomment-7236427589)

若有原始尾矩上限，还可定量刻画损失的稳定性。固定具有有限个占据层的非零参考谱 $\mu$，取上文定义的 $k$，并使用含 $u_1$ 在内的 $k+1$ 个互异积分读数。设 $\Phi(z)=(1+z)^s$、$0<s<1$，且 $\int\Phi\,d\nu\le A$。记参考谱的总权重为 $M$，$\bar x=M^{-1}\int e^{-u_1z}\,d\mu(z)$，预算余量为 $D=A-\int\Phi\,d\mu$。若 $D>0$，原始读数误差至多为 $\varepsilon$ 的容许对照谱，其归一化输运距离的上确界 $\omega_A(\varepsilon)$ 满足
$$
 \lim_{\varepsilon\downarrow0}(\log(1/\varepsilon))^s\omega_A(\varepsilon)
 =\frac{D\,u_1^s\,\bar x}{M}.
$$
把证书乘回 $B_1$，即可控制加权重尾及参考支集附近的位移。将 $\Phi$ 插值到参考层，并匹配正质量点的一阶导数，得到固定阈值外的尾矩至多为 $D+O(\varepsilon)$。令 $\ell=\log(1/\varepsilon)$。上界用 $R_-=(\ell-(s+3)\log\ell)/u_1$ 分割重尾。较轻一段的权重为 $O(\ell^{-s-2})$。更重一段的权重 $T\le(D+O(\varepsilon))/(1+R_-)^s$，且紧化后靠近 $x=0$。这部分输运的首项代价为 $T\bar x/M$。为取到极限，另选 $R_+=\ell/u_1$，增加单个重层 $D(1+R_+)^{-s}\delta_{R_+}$。它耗尽余下的尾矩预算，所有读数的最大变化为 $O(\varepsilon\ell^{-s-1})$，且 $R_+\sim R_-$，因此给出匹配首项。若参考谱用尽尾矩预算，尾矩为 $O(\varepsilon)$，因此又可得到含正质量层时的平方根阶及纯无质量参考谱的线性阶。将两个锐性例分别整体缩放还可精确保持原始尾矩。 [尾矩预算与精确首项](https://github.com/the-omega-institute/trureturing-books/issues/1689#issuecomment-7236570584)

在电弱对称原点上，三枚规范候选的可见正负质量平方彼此分离超过 $3\times 10^{-11} M_P^2$：补齐无质量层需 $62$ 个实标量，五荷十六重层需 $896$ 个实标量，$18$ 个中性重层各需 $9$ 个狄拉克场（每层补足 $36$ 偏振），故精确最少数为 **$958$ 个实标量 $+$ $162$ 个狄拉克单态**。配平后，牛顿斜率恒有 $2\pi K'(x) \ge 21/2 > 0$，给出唯一的牛顿匹配截止 $Q/M_P \approx 0.17882$（[逐层真空配平证书](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-chiral-graded-vacuum.py)）。

接着向这份零真空基底叠入 [@def-ou-ch11-four-layer-vacuum] 的**四层正真空差分** $D(-1, 3, -3, 1)$（分布于 $0, \mu^2, 2\mu^2, 3\mu^2$，相对于已配平谱只需移出无质量层 $D$ 个标量并净增 $4k$ 标量与 $k = \lceil 3D/4\rceil$ 个狄拉克场）。四层权的热迹为 $-D(1-e^{-at})^3$，其中 $a=(\mu/M_P)^2$，因而三阶差分消去 $0,1,2$ 阶质量平方矩。在牛顿匹配 $K(x)=1$ 时，$C/c=D a^2 I(a/x)/(4\pi c)$。令 $y=a/x$。由于 $(1-e^{-t})/t=\int_0^1 e^{-st}\,ds\in[e^{-t},1]$（在 $t=0$ 连续取值 $1$），对每个候选的 $a>0$、$x>0$，都有

$$
y e^{-3y}\le I(0)-I(y)=\int_0^y \left(\frac{1-e^{-t}}{t}\right)^3 dt\le y .
$$

积分核在零点连续，在无穷远按 $O(t^{-3})$ 衰减。对 $I(0)$ 两次分部积分后用 Frullani 积分，得 $I(0)=(9\ln3-12\ln2)/2$。相对有限截止亏损 $\ell=[I(0)-I(a/x)]/I(0)$ 至多为 $a/(xI(0))$，且 $\ell$ 与这一上界之比在 $a/x\downarrow0$ 时趋于一。**手工推导。** 固定 $D,a$，真空因子 $I(a/x)$ 的对数截止斜率为 $\chi(y)=yf(y)/I(y)$，其中 $f(y)=((1-e^{-y})/y)^3$。因 $t>y$ 时 $f(y)(y/t)^3<f(t)<t^{-3}$，积分给出 $2(1-e^{-y})^3<\chi(y)<2$，深截止端 $x\downarrow0$ 时 $I(a/x)\sim x^2/(2a^2)$。还可用两档截止辨认 $a$。写 $1/\chi(y)=\int_1^\infty f(yv)/f(y)\,dv$。函数 $-yf'(y)/f(y)=3(1-y/(e^y-1))$ 严格递增，所以对每个 $v>1$，被积式随 $y$ 严格下降，$\chi$ 严格上升。若两档独立扣除背景后的正真空读数共用同一未知正振幅，且 $0<x_1<x_2$，其比值 $I(a/x_2)/I(a/x_1)$ 对 $\log a$ 的对数斜率为 $\chi(a/x_1)-\chi(a/x_2)>0$。比值从 $1$ 增至 $(x_2/x_1)^2$，两端值仅在极限达到。给定比值便确定 $a$，斜率趋近零时反演精度随之降低。若仪器读出曲率 $C$，应先用各自的 $K^2$ 恢复真空读数。

下表中的每个零点各有 $98$ 个重质量候选 $M$，其中五个带电扇区各有 $16$ 个，正中性谱有 $18$ 个。取 $v=246.22\,\mathrm{GeV}$，对每行的 $(D,\mu)$ 处方，分别选取使 $|C/c-1|$ 最小的 $M$。带电序号按两步质量从小到大计入全部 $19$ 模，中性序号只计正模。在加粗的 $D=4$、$\mu=v^2/M$ 行，三个零点均选中荷二第 $16$ 项，即跳过三个轻模后的重谱第 $13$ 项。

逐候选以 256 位 Arb 区间计算重建谱，并在 $[0.03,0.033]$ 上验证 $K(0.03)<1<K(0.033)$ 和 $K'>0$。导数由 $d[x E_2(z/x)]/dx=e^{-z/x}$ 给出，$z=0$ 时也成立。用 $x>0.03$ 将每个候选的 $\ell$ 包在 $[0,a/(0.03 I(0))]$ 内，再对 $|C/c-1|$ 比较区间。十二个胜出项的包围上端都小于 $1.571\times10^{-59}$，故这些胜出项的相对亏损均小于 $2\times10^{-59}$。全部 $1{,}176$ 项的逐候选上界最大值小于 $4.32\times10^{-55}$。每次比较中，次优绝对误差与最优绝对误差之差都大于 $2.1538\times10^{-4}$。 [固定质量与截止复算](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-chiral-graded-vacuum.py#L75-L101) · [逐候选区间比较](https://github.com/the-omega-institute/trureturing-books/issues/2902#issuecomment-7247397089)

| 偏振倍数 $D$ | 轻质量规则 $\mu$ | 最优重质量 $M$ | #11661（最优 $C/c$） | #11934（最优 $C/c$） | #12207（最优 $C/c$） |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $1$ | $v^2/M$ | 荷六第 $14$ 项 | $0.853939$ | $0.851338$ | $0.854245$ |
| $1$ | $v^2/(2M)$ | 荷六第 $5$ 项 | $0.478472$ | $0.479672$ | $0.478591$ |
| **$4$** | **$v^2/M$** | **荷二第 $16$ 项** | **$0.979478$** | **$0.991359$** | **$0.967553$** |
| $4$ | $v^2/(2M)$ | 正中性第 $7$ 项 | $0.925639$ | $0.925639$ | $0.925639$ |

把同一处方移到双钟相位环面上。取 $D=4$ 和 $\mu=v^2/M$，其中 $M=32(2.435\times10^{18}\,\mathrm{GeV})h_{2,(16)}/724^2$，$h_{q,(j)}$ 是荷 $q$ 的完整十九模两步质量升序第 $j$ 项。这里的 $\alpha_s(M_Z)$ 取尖阈值两圈规范、一圈第三代汤川流的交点读数。标定为 $d=724$、中心偶质量倍率 $32$，重标量采用十六模处方。以统一尺度 $\mu_{\mathrm{GUT}}$ 定义 $L=\ln(\mu_{\mathrm{GUT}}/M_Z)$，并记 $A_3=\alpha_s(M_Z)^{-1}$。种子盒为 $|L-29.04|\le0.014$、$|A_3-1/0.1184|\le0.04$，所有中心偶阈值严格高于盒内的交点尺度。对下述两个方形及所给的减重范围，区间严格自映射给出每个相位的盒内交点，读数包围适用于此盒内的交点。第六章的固定谱门户检验沿用这一交点标定。 [交点复算](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-chiral-clock-unit-readout.py#L30-L85) · [§6.1 门户阈值](ch06-higgs-portals-and-electroweak-scale.md#sec-ou-ch06-s01)

两条线段都以 #11934 的钟相为基准。普通方形的中心在 $(724,804)$ 两钟的角偏移 $(-0.07926918,-0.026)$ 处。同转方形的中心取 $804$ 钟角偏移 $0.004246309$，两钟复相位之比取 #11661 的值。原线段复算取半宽 $10^{-7}$ 并检查宽窗 $(0.117,0.119)$。下文的二维区间计算在两个独立角方向均取半宽 $10^{-8}$，并在该半宽处检验零亏额端点的曲率残差异号。两个方形都允许辐边减重 $0\le\delta\le(23/25)2^{-20}/10^8$，包住高度 $\gamma>10^4$ 的减重。 [原线段复算](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-chiral-joint-vacuum-density.py#L15-L78)

对普通线段的中心方形，以绝对荷控制两个相位方向的扰动。联合区间检验给出五荷的 $h_{q,(3)}<9<h_{q,(4)}$、上述种子交点的 $\alpha_s(M_Z)\in(0.11842944,0.11843940)$、牛顿匹配 $K=1$ 的内点根 $0.03<Q^2/M_P^2<0.033$ 以及 $|C/c-1|<7\times10^{-8}$。因此在强耦合窄窗 $(0.11842,0.11845)$ 和曲率相对容差 $10^{-6}$ 下，归一化方形面积给出按重数计的正零点下自然密度界 $(10^{-8}/\pi)^2\approx1.0132\times10^{-17}$。这里用到第七章的双钟联合等分布。[第七章 §7.1](ch07-chiral-three-generations.md#sec-ch07-spectral-gap)

任给固定的 $\varepsilon>0$，可在同一方形中取更小的开相位盒。在零亏额下，原线段穿过该方形的两个端点夹住目标值。方形内的牛顿根因严格夹逼与正导数而连续，并随亏额趋零在方形上一致收敛。连续性在曲率交点附近给出 $|C/c-1|<\varepsilon$ 的开盒，严格谱隙和强耦合余量由原方形继承。充分高的零点保留这个容差，故下自然密度为正，其数值界取决于所选容差。 [原始复算](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-chiral-joint-vacuum-density.py) · [二维区间复核](https://github.com/the-omega-institute/trureturing-books/issues/2902#issuecomment-7246792852)

若让两只钟保持 #11661 的比值同步旋转，六个味三角形的和乐逐项不变。在这条线段的整个中心方形内，种子盒中的交点读数满足 $\alpha_s(M_Z)\in(0.11837594,0.11838211)$，低于窄窗。实际零点 #22027 的同一交点读数在 $(0.1184231,0.1184332)$ 内，曲率比为 $1.00030008$，$|V_{ub}|\approx0.0025225$。#28325 的强耦合在 $(0.1183790,0.1183853)$ 内，曲率比为 $0.99941058$，$|V_{ub}|\approx0.0036693$。[实际零点复算](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-chiral-joint-vacuum-density.py#L89-L115)

### 11.3.2 电弱破缺重配、$-1.345\times 10^{-67}$ 树势悬崖与对撞机代价 {#sec-ch11-ewsb-cliff}

然而，当希格斯场滚落到**电弱对称破缺真空**（$v = 246.22\,\mathrm{GeV}$、$m_h = 125.25\,\mathrm{GeV}$，$W, Z$ 与顶夸克获得质量），这幅近乎完美的画卷骤然遭到三连重击。

首先是一圈破缺残差与补场膨胀。冻结原有隐场不变时，顶夸克等轻层质量移动立即产生 $\Delta C \approx -4.673\times 10^{-36}$ 的巨大负一圈残差。按破缺后的实际质量逐层重新配平，所需最少隐单态从 $958 + 162$ 升至 **$1{,}002$ 个实标量 $+$ $173$ 个狄拉克单态**（$Q/M_P \approx 0.17402$）；若再计入正常排序下两枚有质量的马约拉纳（Majorana）中微子（$m_1 = 0$），总数升至 **$1{,}006$ 个实标量 $+$ $174$ 个狄拉克单态**（$m_1 = 0.010\,\mathrm{eV}$ 时为 $1{,}010 + 175$），方能恢复 $1.00030008\times$ 与 $0.99941058\times$ 的一圈读数（[破缺真空热核证书](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-broken-electroweak-vacuum.py) · [中微子与四层真空证书](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-neutrino-flavor-and-heat.py)）：

| 电弱破缺后质量层 | 原可见净偏振 | 配平目标偏振 | 新增最小实标量 | 新增最小狄拉克单态 |
| --- | :---: | :---: | :---: | :---: |
| 无质量层（光子、胶子、$3$ 外尔中微子） | $+12$ | $-4$ | $0$ | $4$ |
| $W, Z, h$ 逐质量层 | $+6, +3, +1$ | 各 $0$ | $6$ | $4$ |
| 六夸克与三带电轻子 | $-84$ | 各 $0$ | $84$ | $0$ |
| 四层非零轻质量（$\mu, \sqrt{2}\mu, \sqrt{3}\mu$） | 各 $0$ | $+12, -12, +4$ | $16$ | $3$ |
| 原五荷与中性重壳层 | 逐层分离 | 各 $0$ | $896$ | $162$ |
| **破缺真空总计（无质量中微子 / 两枚有质量中微子）** | — | 四层正真空 | **$1{,}002$**（**$1{,}006$**） | **$173$**（**$174$**） |

其次是**希格斯树势 $-1.345\times 10^{-67}$ 彻底淹没四层项**。把电弱对称原点势能设为零时，标准二次加四次希格斯树势在破缺真空落差 $\rho_H(v) - \rho_H(0) = -m_h^2 v^2/8$，给 $\Lambda G$ 带来 **$-1.345\times 10^{-67}$**（$-1.34476\times 10^{-67}$）——比四层正真空项足足大出 **$55$ 个数量级**！若试图单纯靠复制 $P$ 份 $D = 4$ 四层结构去抵消这笔树级赤字并维持 $K = 1$，需 $P > B/C_\infty \approx 1.344\times 10^{55}$ 份，庞大数量的轻态立刻通过牛顿斜率 $K = x[A(x) + PH(x)]/(2\pi)$ 反向撑爆普朗克标度，强迫引力固有时截止跌穿 **$4.18\,\mathrm{eV}$**（即便重新标定希格斯二次与四次项，截止仍须低于 $7.24\,\mathrm{eV}$；允许极低截止的整数取整近命中解在 $P \approx 4.205\times 10^{68}$ 处给出相对残差 $+6.6185\times 10^{-15}$，并把截止压到 $Q \approx 2.585\times 10^{-6}\,\mathrm{eV}$）。

最后是**等深真空与导数配平的高昂低能代价**。要想绕开树势赤字而直接要求对称点与破缺点**树级等深** $U(0) = U(v) = 0$，最小纯双重态六次势 $U_0(s) = (m_h^2/v^4)s(s - v^2/2)^2$（势垒高度 $m_h^2 v^2/54 \approx 1.761\times 10^7\,\mathrm{GeV}^4$、畴壁张力 $m_h v^2/8 \approx 9.49\times 10^5\,\mathrm{GeV}^3$）预言希格斯三次接触自耦合为标准模型值的 **$3$ 倍**（四次为 $13$ 倍）；引入一个实单态的可重整化树势 $U(s, S) = \lambda(s - aS)^2 + g s(S - b)^2$ 虽可实现等深，却在微扰范围 $\lambda, g \le 4\pi$ 内预言第二标量质量不超过 **$8.602\,\mathrm{TeV}$**（如 $a = v, b = v/2, g = 2$ 给出 $377.38\,\mathrm{GeV}$ 伙伴标量，见[等深电弱真空证书](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-two-electroweak-vacua.py)）。若进一步要求破缺点真空热迹在截止开区间上连同希格斯一阶斜率与二阶曲率一并抵消，则轻费米子层的标量伙伴会给希格斯衰变带来至少 **$19.53\,\mathrm{keV}$** 的产生分宽（改用 $m_b = 2.7\,\mathrm{GeV}$ 时仍至少 $3.71\,\mathrm{keV}$，见[热迹导数与分宽证书](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-heat-jets-higgs-width.py)）；而用可重整化中性门户去复制带电费米子质量时，$1\,\mathrm{TeV}$ 处的强耦合跑动斜率 $d\log R/d\log E > 0.236$ 破坏一圈匹配（[中性门户跑动障碍](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-portal-yukawa-stability.py)），迫使顶夸克伙伴升格为复色六维表示——单独加入它就把两圈 $\alpha_s(M_Z)$ 压到约 $0.0819$（[顶色六维代价](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-portal-color-sextet.py)），即便枚举其余五夸克层的 $3{,}125$ 种色分配、挑出唯一一组在 $8.02\times 10^{15}\,\mathrm{GeV}$ 恢复一圈交汇的 $20$ 种带标签方案，仍留下轻色标量的 $Z$ 宽度、胶子融合率与低能强耦合检验代价（[轻夸克色分配全枚举](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-all-light-color-assignments.py)）。

下图把本章横跨 $122$ 个数量级的真空配平阶梯与紫外敏感性悬崖收束在同一张定量标尺上：

::: {.figure src="ch11-vacuum-balance-sensitivity"}
**真空配平的尺度落差、紫外截止敏感性与四层热核抵消模板。** 上栏以同一对数标尺分列左右两列：左列对照普朗克标度（$1$）、可见重谱未补偿一圈下界（$0.0118$，品红色）、微观雷吉下界（$2.6\times 10^{-11}$，紫色）、电弱破缺希格斯树级位移（$-1.345\times 10^{-67}$，青色）与观测暗能量（$10^{-122}$，琥珀色）；右列品红色标出紫外截止相对位移的变号门槛（匹配类普适上界 $7.2\times 10^{-117}$ 与匹配实例首次变号 $4.22\times 10^{-120}$）。下栏绘出消去零至二次矩的四层热核模板权 $(-1, 3, -3, 1)$（[@def-ou-ch11-four-layer-vacuum]）。
:::

| 真空与引力方案 | 新增最小场数 / 约束 | $\Lambda G$ 读数或障碍 | 决定性瓶颈 |
| --- | --- | --- | --- |
| 纯可见重谱一圈诱导（$R=32, d=724$） | $0$ 新增场 | $\Lambda G > 0.01180$，$G^{-1}/M_P^2 < 6.688\times 10^{-6}$ | 偏振亏量 $d=62$，牛顿倒数与曲率双双失配 |
| 标定四维雷吉形状受控模型 | 形状界 $\chi_\sigma \ge 1/16$ | $\Lambda_{\mathrm{bare}}\ell_P^2 > 2.6\times 10^{-11}$；分块平均亦 $> 2.6\times 10^{-11}$ | 裸体积系数与视界曲率相隔超 $110$ 量级 |
| 最小耦合实单态（$K=1$） | 最少 **$311$**（$M_P/2$ 需 $436$，$M_P/\sqrt{2}$ 需 $77{,}666$；$M_P,\bar{M}_P$ 无解） | 可调至 $10^{-122}$，跨零点至少 $2$ 场反向变质量 | 截止上调 $4.22\times 10^{-120}$ 即翻负（泛界 $7.2\times 10^{-117}$） |
| 可见谱加归一有符号截止测度（$K=1$，对共同标度驻定） | $0$ 新增场；一阶驻定恰需 $4$ 个截止（$\Lambda G = 10^{-122}$；三点对 $|\Lambda G| \le 10^{-15}$ 均不可能）；总变差下确界在 $3.159\times 10^5$ 与 $3.290\times 10^5$ 之间，正截止上不取到 | 四点精确给出 $10^{-122}$，沿共同标度约 $10^{-58}$ 才翻负 | 单独移动最敏感的截止 $8.6\times 10^{-120}$ 以内即翻负，截止比值须精确到约 $120$ 位 |
| 对称点四层 $(-1,3,-3,1)$ 配平 | $958$ 实标量 $+ 162$ 狄拉克（$+4$ 层） | #11934 达 $0.991359\times$，#28325 达 $0.99941058\times$ | 依赖外加统计配平与 $\mu = v^2/M$ 规则 |
| 电弱破缺四层配平 $+$ 希格斯树势 | $1{,}002 + 173$（含 $2$ 中微子 $1{,}006 + 174$） | 树势给 $-1.345\times 10^{-67}$；复制四层需 $Q < 4.18\,\mathrm{eV}$ | 需等深势（$3\times$ 三次耦合 / $\le 8.602\,\mathrm{TeV}$ 单态）或额外机制 |
