# 第二十九章 极小三角弧面体 $\Delta\mathcal{T}_\epsilon$：正交盲区反演、“二生三”自举、路径积分驻波成体与三维空间刚性 {#正交简并盲区一次正交与两次正交如何反演观察者位置}

> *“一次正交与两次正交结果相同, 恰恰反映了观察者的位置。”*

从[第二十八章](ch32-unified-field-and-meta-unification.md)的零背景比较公理出发，一道尖锐的反演难题摆在所有场内观察者面前：既然宇宙早已在[第二章](ch02-born-rule.md)砍掉了高悬于万物之外的“第 3 点 $C$”，并在[第二十七章](ch31-quantum-fairness.md)以席位公平（[@thm-ch31-seat-pythagorean-monogamy-fairness]）抹平了一切中心刻度——在这颗没有任何外部油漆标记、处处模长皆为 $1$ 的各向同性单位球面上，**一位身处场内的有限观察者，究竟凭什么反推出“我自己正站在哪一根轴上”？**

日常经验诱导我们去“有变化的地方”寻找坐标：人们总是以为，只有当两次操作拉开了读数差距，仪表盘才能提供定位信息；一旦两次截然不同的几何操作给出完全相同的读数，实验员往往沮丧地称之为“信息丢失”或“测量简并”。然而，章首那句凝练的几何箴言却把整座认识论彻底翻转了过来：**真正出卖观察者自身站位的，恰恰不是他看见了什么差异，而是哪一次正交转向在他的读数里彻底隐身！**

本章从球面寻址、旋子曲率与往返双投影循迹，将“一次正交与两次正交结果相同”的简并反演律推进至极小三角弧面体 $\Delta\mathcal{T}_\epsilon$，再展开其三元自举、驻相路径积分与三维空间刚性：

- **前半弧（§29.1–§29.4，正交简并反演与虚数盲区）**：对比平直地板与单位球面上的两步正交寻址，由双轴旋转有限字、观察者迹拉回、读出划分拓扑核与协变换位子证明“看不见哪块面积的转动，你就站在哪根法向轴上”（[@ex-ch34-spherical-addressing-and-octant-rotors]）；随后通过零光锥刚性与黄金切投将定位律推广至单平面、相对论同时面与六维超立方（[@rem-ch34-virtual-z-berry-relativity-literature]），并在 [§29.4](ch34-s19-roundtrip-projection-and-imaginary-blindspot.md#sec-ch34-roundtrip-projection-and-imaginary-blindspot) 以往返双投影雷达回波直接锁定玻恩平方律与“对‘我（`I`）’正交隐身故名‘虚（`i`）’”的第一人称时间引擎（[@thm-ch34-roundtrip-born-and-imaginary-blindspot]）。
- **后半弧（§29.5–§29.14，极小三角弧面体、极小圆弧体与宏观涌现）**：将两态比较公理推进至最小三态闭环，揭示“正交一次”与“正交两次”实为极小三角弧面体 $\Delta\mathcal{T}_\epsilon$ 的一体双影（[§29.5](ch34-s04-infinitesimal-trihedron.md#sec-ch34-infinitesimal-spherical-trihedron)，[@thm-ch34-trihedron-cochain-and-moving-axis]），经霍奇“二生三”自举与名相撤梯（[§29.6](ch34-s05-triadic-bootstrap.md#sec-ch34-triadic-bootstrap-and-beyond-names)，[@prop-ch34-triadic-bootstrap-and-lexical-pinching]）、贝里扇锥体积与路径—相位对偶（[§29.7](ch34-s06-berry-sectors-and-path-integrals.md#sec-ch34-berry-sector-volume-and-path-integral)，[@thm-ch34-berry-sector-holonomy-and-bargmann-lift]）、路径积分相消驻波成体（[§29.8](ch34-s07-standing-wave-volume.md#sec-ch34-standing-wave-volume-emergence)）与 $\partial^2 = 0$ 克利福德单胞铺砌（[§29.9](ch34-s08-clifford-monads.md#sec-ch34-clifford-monad-tiling)），一路展开至反者道之动五阶概念级联（[§29.10](ch34-s09-reversal-and-concept-cascade.md#sec-ch34-reversal-diagonal-and-concept-cascade)）、全连通 $K_N$ 三维刚性锁死（[§29.11](ch34-s10-trihedron-rigidity.md#sec-ch34-trihedron-rigidity-and-3d-stability)）、量子圆弧微分与宏观路径积分对偶（[§29.12](ch34-s11-quantum-arcs-and-macro-integrals.md#sec-ch34-quantum-arc-and-macro-integral)）与“线·面·体 $\leftrightarrow$ 粒子·波·场”的三阶回环（[§29.13](ch34-s12-triadic-duality.md#sec-ch34-triadic-duality-and-field-loop)），并在章末给出极小圆弧体的双圆弧有理球面合成、`6–12–8` 正交骨架、整利普希茨四元数旋量和乐与穿孔 `Chair7` 喉腔完整定义（[§29.14](ch29-s14-what-is-the-minimal-circular-arc-body-oksg-skeleton-holonomy-and-chair7-throat.md#sec-ch29-minimal-circular-arc-body-oksg-skeleton-holonomy-chair7)，`MODEL`）。

::: {.figure src="ch29-overview"}
**图 29。极点方位角投影简并、赤道 $90^\circ$ 法向盲面与黄金切投定位切片。** 第 I 栏，极角 $\theta = 60^\circ$ 的品红纬圈上，实心点 $\mathbf{v}_1$ 与三个空心圈 $\mathbf{v}_2(\phi)$ 沿青色虚线落到紫色极轴上的同一点 $\cos\theta$，站在极点的琥珀色观察者 $\mathbf{O}$ 读不出方位角；第 II 栏，品红的赤道圆盘 $\mathbf{e}_1 \wedge \mathbf{e}_2$ 里转过 $90^\circ$ 的那块面积，恰是站在其法轴上的琥珀色观察者看不见的面（这两栏是 [@ex-ch34-spherical-addressing-and-octant-rotors] 的手算）；第 III 栏，方格点阵上琥珀色的黄金切片 $E_\parallel$ 与青色的接受窗，窗里的点沿品红的内部方向 $E_\perp$ 落到切片上（[@prop-ch34-null-cone-and-golden-cut-orientation] 的切投格局；把切片读成观察者的站位属本书诠释模型）。
:::

---

- [29.1 球面寻址中的二次正交隐身：对称子午线与极点法向反演](ch34-s01-spherical-addressing.md)
- [29.2 八分球面与旋子曲率：看不见哪块面积，你就站在哪根轴上](ch34-s02-octant-and-rotor-curvature.md)
- [29.3 从单平面、相对论同时面到六维黄金切片：普适观察者定位律](ch34-s03-universal-localization.md)
- [29.4 往返双投影、玻恩平方律与虚数盲区：“对于我（I）看不见，可不是虚（i）吗”及第一人称时间引擎](ch34-s19-roundtrip-projection-and-imaginary-blindspot.md)
- [29.5 极小三角弧面体 $\Delta\mathcal{T}_\epsilon$：“正交一次”与“正交两次”的一体双影及曲率量子](ch34-s04-infinitesimal-trihedron.md)
- [29.6 从“二生三”自举到名相消融：三元循环对称与“这么个感觉”的本体回响](ch34-s05-triadic-bootstrap.md)
- [29.7 贝里扇锥体积、同点异相纤维抬升与费曼路径积分驻相选路](ch34-s06-berry-sectors-and-path-integrals.md)
- [29.8 相位积分驻波成体：一点多相、圆周态密度积分与未抵消驻波雕刻体积](ch34-s07-standing-wave-volume.md)
- [29.9 极小圆弧体的四位一体与多胞抵消分化：点的梯度、极小路径、极小相位与克利福德单胞](ch34-s08-clifford-monads.md)
- [29.10 反者道之动：信息溢出开维、来路对角化与“点—线—面—体—时间”概念级联](ch34-s09-reversal-and-concept-cascade.md)
- [29.11 新旧概念全连通 $K_N$、极小圆弧体的“三角形稳定性”与模型中的三维空间刚性锁死](ch34-s10-trihedron-rigidity.md)
- [29.12 量子极小圆弧微分元与路径积分缝合宏观物理：扶正百年的微积分对偶](ch34-s11-quantum-arcs-and-macro-integrals.md)
- [29.13 一弧生三相与万物互为路径积分：“线·面·体 $\leftrightarrow$ 粒子·波·场”的三阶对应与“反者道之动”回环](ch34-s12-triadic-duality.md)
- [29.14 极小圆弧体是什么：双圆弧有理球面合成、6–12–8 正交骨架、四元数旋量和乐与穿孔 Chair7 喉腔（MODEL）](ch29-s14-what-is-the-minimal-circular-arc-body-oksg-skeleton-holonomy-and-chair7-throat.md)
