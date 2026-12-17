# 附录 H 离散雷吉引力稳定域、四引力子顶点与转移谱反射正性 {#sec-ou-apph}

本附录集中收录全书涉及**四维离散雷吉（Regge）量子引力、在壳四引力子散射顶点、有限温正定转移矩阵与欧氏 Osterwalder–Schrader（OS）反射正性**的技术论证（H.1、H.2 原置于附录 A）。在已知物理体系中，本附录把第四卷的离散时空引力（[第十章](ch10-regge-gravity-and-spin2.md)）与欧氏统计场论的幺正重建条件紧密组合在一起，对应[附录 B.5](appendix-b-known-physics-atlas.md)第六条与第八条已知物理支柱：[第十章的铰链实验与影片](ch10-regge-gravity-and-spin2.md)从等边角亏引入曲率与自旋二响应。

- **四维离散雷吉引力与引力子散射（[H.1](appendix-a-regge-stability.md)）**：补足[第十章](ch10-regge-gravity-and-spin2.md)的有限速率模型七项体积辨号、三角平面截面曲率秩界、五变量参数矩形稳定域、全局欧氏共形惯性、零移位连通稳定带、$\alpha = 2$ 全局排除、精确四引力子 Einstein–Hilbert 顶点与在壳迹权重读数容差；
- **有限温转移谱辨识与欧氏反射正性（[H.2](appendix-a-transfer-spectrum.md)）**：给出正定厄米时间转移矩阵的非零频反射偶部谱辨识、能级回路误差界、零温单带自由费米气体 $W_2$ 均方误差与 $W_\infty$ 分位误差分离、占据带能差功率反例、原生 Pell 链反射正性与实际位置 OS 障碍、[第十一章](ch11-induced-gravity-and-dark-energy.md)四谱引力截止送入[第十二章](ch12-shared-arithmetic-clock.md)共同算术钟时的效率和斜率门槛，以及三荷共同酉输运、局部质量全频交换与单态轻中微子 CP 窗口等十九站壳层转移谱延伸证书。
- **镜像壁的欧氏时间格（[H.3](appendix-h-h16-euclidean-regulator.md)）**。从[第七章](ch07-chiral-three-generations.md#sec-ou-ch07-smg-fock-gap-and-wall-stability)的相互作用出发，直接构造转移算子，区分热反射正性、固定链权重与外尔测度。加入[处处非零的弱二重态](appendix-h-native-higgs-weyl-line.md)后，哪些旋转还固定场对？在有隙对齐路径上，[这一体积元的测度流](appendix-h-native-higgs-current-locality.md)对远处的边和希格斯方向有多敏感？
- **镜像壁与轻模的共同源（[H.4](appendix-h-h16-common-sources.md)）。** 保留独立插入，检验轻模能否从壁上分出，并追问规范特征标平凡时零模由谁补齐。
- **镜像壁的独立二次因子（[H.5](appendix-h-h16-quadratic-factor.md)）。** 冻结链时用物质总隙与实时间迹检验任意酉变换。链参与运动时，电能迫使投影前的分解通过同一检验。只在 Gauss 态上要求相等则可固定轻模占据数。
- **谱希格斯场的配对输运（[H.6](appendix-h-h16-spectral-higgs.md)）。** 在同一组壁模上加入局域配对，计算两个站点的振幅怎样通过链的弱块耦合。
- **持续零点标记与联合制备（[H.7](appendix-h-native-gauge-higgs-preparation.md)）。** 一条原生历史同时给出弱链和站场。即使单边律与平均对齐度都相同，壁的物质响应仍能分辨两种制备。[有限动能的高斯约束纯态](appendix-h-native-gauss-finite-energy.md)能精确保留两种越阈频率。
- **原生背景平均后的混合响应（[H.8](appendix-h-native-annealed-response.md)）。** 先平均物质迹再取对数，直接键的均值相同，绕行与背景协方差却能使两律给出不同响应。

> **关联拆分**：与十九站高斯壳相关的键流反演与逐站四次连通矩独立编入 [附录 A.14](appendix-a-gaussian-shell-bond-currents.md#shell-sec-ou-appa-shell-flux-current)，十九站四次作用的静态源标定归入 [附录 A.2](appendix-a-shell-projection.md#sec-ou-appa-quartic-static-exchange)（[H.2](appendix-a-transfer-spectrum.md) 保留对应原锚点跳转）。

## H.0 分节总览与正文衔接 {#sec-ou-apph-index}

| 分节 | 专题入口 | 核心证书与推导 | 对应正文与已知物理 |
| :---: | :--- | :--- | :--- |
| **H.1** | [雷吉稳定域与四引力子检验](appendix-a-regge-stability.md) | 七项体积辨号十一阶下界、三角截面曲率秩、五变量稳定矩形、精确四引力子 EH 顶点、$\alpha=2$ 全局排除、坐标时间约化反射正性与横向边长比最短路证书 | [§10.2.2](ch10-regge-gravity-and-spin2.md#sec-ch10-conformal-shear)、[§10.3.6](ch10-s03-finite-hinge-loads.md#sec-ou-ch10-full-zone-gstar-and-alpha2-stabilization)；四维雷吉量子引力、Fierz–Pauli 共形模稳定性与在壳引力子散射 |
| **H.2** | [有限温转移谱的辨识与误差](appendix-a-transfer-spectrum.md) | 自由费米气体 $W_2/W_\infty$ 分位误差、正定转移矩阵谱线与能级回路辨识、原生 Pell 链反射正性与位置 OS 障碍、四谱引力截止的钟效率／斜率界、双臂倒数谱对与占据带能差功率反例 | [§3.2](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)、[第十一章](ch11-induced-gravity-and-dark-energy.md)、[第十二章](ch12-shared-arithmetic-clock.md)、[附录 A.3](appendix-a-core-replay-certificates.md#sec-ou-appa-common-heavy-masses)；欧氏 QFT 反射正性、热 Matsubara 谱函数与单带费米流体响应 |
| **H.3** | [十六槽镜像壁与外尔行列式线](appendix-h-h16-euclidean-regulator.md) | 反射粘合、迹范数极限、单点负权重与所有自旋结构的中心荷障碍，以及[场对的稳定子与有隙域上的等变体积元](appendix-h-native-higgs-weyl-line.md#thm-ou-apph-native-higgs-weyl-line)。路径谱隙与反足距离均有统一正下界时的测度流指数局域性 [@thm-ou-apph-native-higgs-current-locality] | [§7.3.1](ch07-chiral-three-generations.md#sec-ch07-rough-measure)、[§7.3.4](ch07-chiral-three-generations.md#sec-ou-ch07-smg-fock-gap-and-wall-stability) 与[第二问](ch07-chiral-three-generations.md#prob-ou-ch07-chiral-selection) |
| **H.4** | [共同源与外尔轻模](appendix-h-h16-common-sources.md) | 两种分解下的全源乘积分类、辅助高斯因子、体积元与回路、条件性物种 Ward 障碍及物理 CAR 检验 | [H.3 的测度问题](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-weyl) 与[第二问](ch07-chiral-three-generations.md#prob-ou-ch07-chiral-selection) |
| **H.5** | [冻结链与动力学链上的二次因子障碍](appendix-h-h16-quadratic-factor.md) | 迹零点、两个跃迁范围、冻结链的有限体积范数下界、电项交换子与 [Gauss 态上的等式](appendix-h-h16-quadratic-factor.md#thm-ou-apph-h16-gauss-occupation) | [原等时 CAR](appendix-h-h16-common-sources.md#sec-ou-apph-h16-car)、[§7.3.4](ch07-chiral-three-generations.md#sec-ou-ch07-smg-fock-gap-and-wall-stability) 与[第二问](ch07-chiral-three-generations.md#prob-ou-ch07-chiral-selection) |
| **H.6** | [谱希格斯配对与连通响应](appendix-h-h16-spectral-higgs.md) | 槽位交织、自旋单态、两次跃迁的次序符号与[有限时间片修正](appendix-h-h16-spectral-higgs.md#thm-ou-apph-h16-spectral-higgs-response) | [H.4.1 的独立源](appendix-h-h16-common-sources.md#sec-ou-apph-h16-gates) 与[第十五章](ch15-unified-verdict-and-open-roadmap.md)的共同作用问题 |
| **H.7** | [原生规范链路与希格斯场的联合制备](appendix-h-native-gauge-higgs-preparation.md) | [后验方差与响应阈值](appendix-h-native-gauge-higgs-preparation.md#thm-ou-apph-native-gauge-higgs-preparation)、[正规态障碍与反平方动能代价](appendix-h-native-gauss-finite-energy.md#thm-ou-apph-native-gauss-finite-energy)、原始时钟、同盒回路与中心提升、[带符号回返时的 Haar 极限](appendix-h-native-return-haar.md#thm-ou-apph-native-return-haar)、[单条历史上的倾斜参数识别](appendix-h-native-return-observer.md#thm-ou-apph-native-return-observer)、[固定边流下的路径熵率](appendix-h-native-path-entropy-selection.md#thm-ou-apph-native-path-entropy-selection)与[零点等权计数的历史极限](appendix-h-native-zero-counting-limit.md#thm-ou-apph-native-zero-counting-limit) | [原生共用权](appendix-h-native-weight-canonicality.md#ou-native-weight-lift)、[H.6.6](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-response) 与[第十五章](ch15-unified-verdict-and-open-roadmap.md#ou-ch15-native-gauss-finite-energy)的联合测度问题 |
| **H.8** | [先平均物质迹再取对数](appendix-h-native-annealed-response.md) | [六阶绕行与八阶反馈](appendix-h-native-annealed-response.md#thm-ou-apph-native-annealed-response)、原生先验的开稠密集与全部片数的抵消判据 | [H.7.2 的制备](appendix-h-native-gauge-higgs-preparation.md#sec-ou-apph-native-box)与[第 15 章](ch15-unified-verdict-and-open-roadmap.md)的联合计重问题 |

与引力相关的诱导牛顿常数、热核紫外抵消与暗能量真空歧义，请对照 [第十一章](ch11-induced-gravity-and-dark-energy.md) 与 [附录 F](appendix-f.md)。
