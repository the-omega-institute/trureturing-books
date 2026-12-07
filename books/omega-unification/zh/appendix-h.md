# 附录 H 离散雷吉引力稳定域、四引力子顶点与转移谱反射正性 {#sec-ou-apph}

本附录收录全书涉及**四维离散雷吉（Regge）量子引力、在壳四引力子散射顶点、有限温正定转移矩阵与欧氏 Osterwalder–Schrader（OS）反射正性**的技术证书，以及光滑真空时空中的局部潮汐体积系数与点态 Weyl 观察者问题。H.1、H.2 原置于附录 A。在已知物理体系中，本附录把第四卷的离散时空引力（[第十章](ch10-regge-gravity-and-spin2.md)）与欧氏统计场论的幺正重建条件紧密组合在一起，对应[附录 B.5](appendix-b-known-physics-atlas.md)第六条与第八条已知物理支柱：[第十章的铰链实验与影片](ch10-regge-gravity-and-spin2.md)从等边角亏引入曲率与自旋二响应。

- **四维离散雷吉引力与引力子散射（[H.1](appendix-a-regge-stability.md)）**：补足[第十章](ch10-regge-gravity-and-spin2.md)的有限速率模型七项体积辨号、三角平面截面曲率秩界、五变量参数矩形稳定域、全局欧氏共形惯性、零移位连通稳定带、$\alpha = 2$ 全局排除、精确四引力子 Einstein–Hilbert 顶点与在壳迹权重读数容差；
- **有限温转移谱辨识与欧氏反射正性（[H.2](appendix-a-transfer-spectrum.md)）**：给出正定厄米时间转移矩阵的非零频反射偶部谱辨识、能级回路误差界、零温单带自由费米气体 $W_2$ 均方误差与 $W_\infty$ 分位误差分离、占据带能差功率反例、原生 Pell 链反射正性与实际位置 OS 障碍、[第十一章](ch11-induced-gravity-and-dark-energy.md)四谱引力截止送入[第十二章](ch12-shared-arithmetic-clock.md)共同算术钟时的效率和斜率门槛，以及三荷共同酉输运、局部质量全频交换与单态轻中微子 CP 窗口等十九站壳层转移谱延伸证书。

> **关联拆分**：与十九站高斯壳相关的键流反演与逐站四次连通矩独立编入 [附录 A.14](appendix-a-gaussian-shell-bond-currents.md#shell-sec-ou-appa-shell-flux-current)，十九站四次作用的静态源标定归入 [附录 A.2](appendix-a-shell-projection.md#sec-ou-appa-quartic-static-exchange)（[H.2](appendix-a-transfer-spectrum.md) 保留对应原锚点跳转）。

[H.3](appendix-h-vacuum-causal-diamond.md#sec-ou-apph-vacuum-causal-diamond)先在光滑 Ricci 平坦、因果凸且正规凸的邻域中，以完整固有时求固定观察者的局部体积系数。
[H.4](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-observer-spectrum)随后固定一个有定向的切空间与 Weyl 张量，求所有观察者的加权潮汐读数、下确界及全部取等者；
[H.5](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-profile-fibres)保留观察者标签，回答整个系数函数究竟确定哪些张量。
[H.6](appendix-h-weyl-relative-phases.md#sec-ou-apph-weyl-relative-phases)再在额外给定的光滑洛伦兹背景与无源方程下，
确定两个同剖面候选场的光滑相对相位，包括 N 型自由、全局周期与零边界。
[H.7](appendix-h-bel-robinson-compatible-metrics.md#sec-ou-apph-bel-robinson-compatible-metrics)转向背景未知的点态逆问题：
在带标签的四维实空间上固定同一个协变 Bel–Robinson 张量，完整分类所有相容度规，且只模正的常数缩放。
它给出五支度规集合及各自完整实 Weyl 纤维；H.4、H.5 固定度规，H.6 的光滑背景与无源方程则仍是独立的额外前提。
H.3–H.7 采用书面论证（`ARGUED`）；将 H.4、H.5 的代数比较用于体积时，先逐个观察者取 H.3 的小尺度极限，再变化观察者。
H.7 的输入张量获取、实际曲率识别及 RH 到几何的桥梁仍须另行提供。
全书仍保持 **4/4 模型见证、0/4 第一性原理推导**。

## H.0 分节总览与正文衔接 {#sec-ou-apph-index}

| 分节 | 专题入口 | 核心证书与推导 | 对应正文与已知物理 |
| :---: | :--- | :--- | :--- |
| **H.1** | [雷吉稳定域与四引力子检验](appendix-a-regge-stability.md) | 七项体积辨号十一阶下界、三角截面曲率秩、五变量稳定矩形、精确四引力子 EH 顶点、$\alpha=2$ 全局排除、坐标时间约化反射正性与横向边长比最短路证书 | [§10.2.2](ch10-regge-gravity-and-spin2.md#sec-ch10-conformal-shear)、[§10.3.6](ch10-s03-finite-hinge-loads.md#sec-ou-ch10-full-zone-gstar-and-alpha2-stabilization)；四维雷吉量子引力、Fierz–Pauli 共形模稳定性与在壳引力子散射 |
| **H.2** | [有限温转移谱的辨识与误差](appendix-a-transfer-spectrum.md) | 自由费米气体 $W_2/W_\infty$ 分位误差、正定转移矩阵谱线与能级回路辨识、原生 Pell 链反射正性与位置 OS 障碍、四谱引力截止的钟效率／斜率界、双臂倒数谱对与占据带能差功率反例 | [§3.2](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)、[第十一章](ch11-induced-gravity-and-dark-energy.md)、[第十二章](ch12-shared-arithmetic-clock.md)、[附录 A.3](appendix-a-core-replay-certificates.md#sec-ou-appa-common-heavy-masses)；欧氏 QFT 反射正性、热 Matsubara 谱函数与单带费米流体响应 |
| **H.3** | [真空小因果菱形的潮汐体积系数](appendix-h-vacuum-causal-diamond.md) | 固定观察者的完整局部推导、电磁 Weyl 平方项与精确几何标定 | [第十五章](ch15-unified-verdict-and-open-roadmap.md)的局部体积检验；光滑 Ricci 平坦几何 |
| **H.4** | [加权 Weyl 潮汐读数的观察者谱](appendix-h-weyl-observer-spectrum.md) | 六类 Petrov 取值域、全部极小者、推进边界与实电磁重构 | H.3 系数的点态代数比较；主观察者与 Bel–Robinson 密度 |
| **H.5** | [带标签 Weyl 观察者剖面的精确张量纤维](appendix-h-weyl-profile-fibres.md) | 剖面提取、统一唯一性证明、二元／四元／圆／单点纤维与对偶相位 | H.4 的带标签逆问题；在 H.3 假设下逐观察者取极限 |
| **H.6** | [无源 Weyl 候选场的光滑相对相位](appendix-h-weyl-relative-phases.md) | 全类型实湮灭子、相位乘积法则、N 型可积性、全局周期与光滑场例 | H.5 的光滑场比较；洛伦兹背景与无源方程为额外假设 |
| **H.7** | [给定协变 Bel–Robinson 张量的相容洛伦兹度规](appendix-h-bel-robinson-compatible-metrics.md) | 内在秩、五支完整度规分类、实逆向构造、精确参数与对偶纤维 | H.4、H.5 固定背景问题的度规逆向分支；给定 $T$ 及可实现承诺，不导出实际曲率或动力学 |

与引力相关的诱导牛顿常数、热核紫外抵消与暗能量真空歧义，请对照 [第十一章](ch11-induced-gravity-and-dark-energy.md) 与 [附录 F](appendix-f.md)。
