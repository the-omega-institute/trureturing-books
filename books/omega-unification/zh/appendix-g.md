# 附录 G 旋量输运、霍普夫纤维几何相位与相对论固有时运动学 {#sec-ou-appg}

本附录汇集全书关于**单位四元数旋量输运、霍普夫纤维（Hopf fibration）几何相位、有理赫维茨门（Hurwitz gates）与极小圆弧体固有时标定**的十二篇专题推导与计算证书（原分散于第三章深层子树 `3.4.1.1.*` 与附录 A）。在已知物理框架中，本附录直接对应四大基础主题：[第二章的四元数实验与影片](ch02-quaternion-clocks-and-haar-zeros.md)演示由两根虚轴张成的有向面积。

- **$\mathrm{SU}(2)\to\mathrm{SO}(3)$ 旋量双覆盖与几何相位**：单位四元数 $S^3 \cong \mathrm{SU}(2)$ 经霍普夫纤维丛 $S^1 \hookrightarrow S^3 \to S^2$ 投射到布洛赫球面与三维旋转群 $\mathrm{SO}(3)$，闭合球面环路产生的纤维相位即量子力学与经典陀螺力学中的 Berry / Pancharatnam 几何和乐；
- **正交闭路与球面求积校准**：四段正交路径、周期旋转轴探针与带时钟的闭合矩形，刻画有限步长离散旋转在何种误差预算内可分辨连续旋转轴与闭路和乐；
- **二元四面体群 $2T$ 与六十四卦原生门**：[§15.5](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md) 与姊妹卷《量子几何》§38.18.4 中的双侧赫维茨门（`8 + 24 + 32 = 64`）在有理输入与精确直角约束下如何承担离散规范输运与霍普夫计时；
- **极小圆弧体上的切标架、法线时间与相对论固有时**：当观察者仅能沿极小圆弧体边界读取切平面或法线方向的局部相干标架时，哪些路径时钟保持同步、哪些相对论固有时差可被有限精度的角度读数分辨。

本附录上承[第二章](ch02-quaternion-clocks-and-haar-zeros.md)的单位四元数双时钟与[§15.5](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md)的跨账本正交时空律，与[附录 B.5](appendix-b-known-physics-atlas.md)第九条已知物理支柱严格对应。

## G.0 专题目录与已知物理对应 {#sec-ou-appg-index}

十二篇专题按“**球面环路与霍普夫观测（G.1–G.5） $\to$ 有理原生门与霍普夫计时（G.6–G.8） $\to$ 极小圆弧体切／法标架动力学（G.9–G.12）**”三条递进主线编排：

| 分节 | 专题入口 | 核心内容 | 匹配的已知物理概念 |
| :---: | :--- | :--- | :--- |
| **G.1** | [各向同性弧对的终点与霍普夫观测](ch03-s04-s01-isotropic-arc-pair-observations.md) | 各向同性弧对在终态射线与固定轴霍普夫纤维上的条件分布、旋转不变对比度与零点高度响应 | 霍普夫纤维投影 $S^3\to S^2$ 与各向同性散射角分布 |
| **G.2** | [四段正交路径的几何与计时](ch03-s04-s02-four-leg-orthogonal-routes.md) | 四段相互正交圆弧构成的闭合与开放回路几何、步长配比及路径计时标定 | 分段测地线平行输运与闭路和乐（holonomy） |
| **G.3** | [原生方向与闭路校准](ch03-s04-s03-native-directions-and-loop-calibration.md) | 由壳层原生方向构造的闭合环路校准、方位漂移边界与双路相位对照 | 陀螺仪平行输运、Thomas–Wigner 旋转与闭路标定 |
| **G.4** | [周期探针与旋转轴](ch03-s04-s06-periodic-probes-and-rotation-axes.md) | 周期性局部探针对未知 $\mathrm{SO}(3)$ 旋转轴方向与转角的分辨阈值 | 拉莫尔进动与周期脉冲自旋共振探针 |
| **G.5** | [带时钟的矩形与观察者读数](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md) | 闭合矩形路径上的观察者时间读数、可同步性与不同路径的固有时偏置 | 相对论固有时差与 Sagnac 型闭路时钟偏置 |
| **G.6** | [原生门的有理输入与精确直角](appendix-a-rational-orthogonal-gates.md) | 二元四面体双侧赫维茨门在有理单位四元数输入上的精确直角轨道与正交闭包 | 离散克利福德／赫维茨量子门与有限旋转子群 |
| **G.7** | [原生门路径的标定与时钟](appendix-a-native-gate-calibration-and-clocks.md) | 原生门词路径的单调进度标定、联合姿态—时钟误差预算与多标签分辨界 | 量子时钟—姿态联合制备与门线路同步误差界 |
| **G.8** | [霍普夫纤维的原生门计时](appendix-a-hopf-fiber-clocks.md) | 利用原生赫维茨门沿霍普夫纤维 $S^1$ 读出零点凯莱半角与遗漏坐标轴分辨 | $\mathrm{U}(1)$ Berry 相位干涉计与纤维计时 |
| **G.9** | [实际圆弧体注册与切标架输运](appendix-a-actual-body-transport.md) | 极小圆弧体上的实际空间注册、反足射影等价与切标架平行输运法则 | 黎曼流形上的标架丛（frame bundle）与切丛平行移动 |
| **G.10** | [极小圆弧体上的边界输运与时钟](appendix-a-arc-body-transport.md) | 极小圆弧体边界传输算子、边长约束与局部边界时钟的一致性条件 | 边界输运传播子与局部固有时间一致性 |
| **G.11** | [两种直角构型下的切平面时钟](appendix-a-two-shape-tangent-clocks.md) | 两种直角三角形构型诱发的切平面局部时钟读数比较与几何形变灵敏度 | 局域惯性切空间时钟与曲率引起的路径依赖 |
| **G.12** | [实际法线时间与相干标架动力学](appendix-a-actual-normal-frame-dynamics.md) | 沿极小圆弧体法线方向演化的相干标架动力学与法线时间参数化 | 法向演化叶状结构（normal foliation）与相干标架演化 |

读者若关注这些几何输运规律如何与四维单纯形雷吉曲率和欧氏反射正性汇合，可继续对照 [附录 H](appendix-h.md)；若关注有限门词如何充当量子测量与态层析的离散探针，则可转入 [附录 D](appendix-d.md)。
