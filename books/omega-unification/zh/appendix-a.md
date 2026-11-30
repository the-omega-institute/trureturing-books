# 附录 A 复算仓库结构、核心脚本与证书索引

本附录完整索引本书五卷十五章所依赖的上游研究与复算目录 [`experiments/ch39-omega-research/`](https://github.com/the-omega-institute/trureturing-experiments/tree/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research)（归档于组织实验库 [`the-omega-institute/trureturing-experiments`](https://github.com/the-omega-institute/trureturing-experiments)，本书固定快照提交 `ba0ac9539cdb641744054bf3a0398494f4cba1c8`）。

A.1–A.5 介绍上游复算目录与核心专题档案、独立 Lean 4 整数压缩证书、分章复算脚本、复现规程以及临界弦长的边束计数。A.6 先由质量谱辨认右味圆定向，再考察壳层动力学如何选出味背景。全书的证据分级、静态图与交互实验室总索引见 [附录 B](appendix-b.md)，编译期冻结声明统计见 [§B.4](appendix-b.md#sec-ou-appb-live-stats)。

## A.1 上游研究与复算仓库全景结构 {#sec-ou-appa-repo-layout}

在所钉提交 `ba0ac9539cdb641744054bf3a0398494f4cba1c8` 上，`experiments/ch39-omega-research/` 由顶层主索引、离线归档压缩包与完整 `replay/` 证书目录三部分构成。除 1,668 支 Python 证书脚本与 60 份中文论证与专题记录档案外，`replay/` 还包含 46 份 JSON 参考区间输入表（例如保存 288 位参考区间的 `ch39-minimum-tick-finite-inputs.json`）、4 份制表符分隔的零点与谱数据表（`.tsv`）、2 份 C++ 高速枚举程序（`.cpp`）、1 份独立 Lean 4 核验文件（`ShellProjection.lean`）、2 份纯文本数据文件以及 2 文件的 `ch39-smdr/` 参考子目录：

| 仓库路径（快照 `ba0ac953...`） | 体量与文件构成 | 核心职责 |
| :--- | :--- | :--- |
| [`README.md`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/README.md) | 2,070 行中文主索引 | 全景四问总图、阶段性发现摘要、绕数阶梯与记忆秩结论及各脚本入口 |
| [`ch39-omega-math-replay.zip`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/ch39-omega-math-replay.zip) | 约 7.8 MB 离线归档包 | 打包全部复算脚本、参考区间输入数据与专题说明，供离线校验 |
| [`replay/`](https://github.com/the-omega-institute/trureturing-experiments/tree/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay) | 共 **1,785 个文件**（1,668 `.py`、60 `.md`、46 `.json`、4 `.tsv`、2 `.cpp`、2 `.txt`、1 `.lean` 及 2 文件的 `ch39-smdr/`） | 覆盖全部五卷精确有理推导、Arb 区间证书、反例构造与独立 Lean 4 压缩验证 |

在 `replay/` 目录内的 60 份 Markdown 档案中，主档案 `Ω复算说明.md`（18,051 行，共 **1,135 个子节**：913 个二级节与 222 个三级节）与 **9 份核心专题档案**（另附 50 份单题专题复算札记）共同组成可逐节追索的书面证明与复算记录：

| 序号 | 档案文件（永久快照链接） | 规模 | 核心主题与对应本书卷章 |
| :---: | :--- | :---: | :--- |
| 0 | [`Ω复算说明.md`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/Ω复算说明.md) | 18,051 行 / 1,135 节 | 全书主复算总账：十九点壳谱、双时钟、三窗筛选、绕数阶梯、624 通道与记忆秩（贯穿 [第 1–15 章](ch01-behrend-shell-and-frequencies.md)） |
| 1 | [`复算说明.md`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/复算说明.md) | 621 行 | 早期双时钟复算顺序脚本清单、依赖版本约定与区间断言说明（[第 1–3 章](ch01-behrend-shell-and-frequencies.md)） |
| 2 | [`ch39-公开议题与研究成果.md`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-公开议题与研究成果.md) | 812 行 | 第 39 章公开议题追踪表、已闭环结果与待解问题映射（[第 15 章](ch15-unified-verdict-and-open-roadmap.md)） |
| 3 | [`ch39-四元数双时钟与极小圆弧.md`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-四元数双时钟与极小圆弧.md) | 259 行 | 单位四元数双时钟三锚比较、换位子实部 $1 - 2E$ 与球壳几何读数（[第 2 章](ch02-quaternion-clocks-and-haar-zeros.md)） |
| 4 | [`ch39-零点与标准模型规范群积分.md`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-零点与标准模型规范群积分.md) | 118 行 | 最短原弧 $v = \theta_{12}\gamma$ 引入与最大密度 $1/(2\pi)$ 零点哈尔积分（[第 2 章](ch02-quaternion-clocks-and-haar-zeros.md)） |
| 5 | [`ch39-规范动能谱迹与阈值.md`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-规范动能谱迹与阈值.md) | 413 行 | 单正热核谱迹配平、$r \le 189$ 排除、$r = 400$ 两圈解与 $3.9Q$ 微扰封顶（[第 5–6 章](ch05-kinetic-trace-and-uv-ceilings.md)） |
| 6 | [`ch39-双时钟的三代手征环面.md`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-双时钟的三代手征环面.md) | 4,190 行 | 四维环面双时钟手征三代、54 模矩阵希格斯味重构与谱阈值界（[第 7–8 章](ch07-chiral-three-generations.md)） |
| 7 | [`ch39-三代轮换与质子选择定则.md`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-三代轮换与质子选择定则.md) | 38 行 | 坐标轮换破缺界 $\|[T,X]\|_{\mathrm{HS}} > 0.0414$、36 单项 $QQQL$ 算符与 $\mathbb{Z}_3$ 重子三重性（[第 8–9 章](ch08-flavor-hierarchy-and-ckm.md)） |
| 8 | [`ch39-四维角亏与球壳谱权重.md`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-四维角亏与球壳谱权重.md) | 55 行 | 等边四维单纯流形角亏、条件系综系数消去与高斯球壳行列式权重（[第 10–11 章](ch10-regge-gravity-and-spin2.md)） |
| 9 | [`ch39-共同算术钟的三项检验.md`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-共同算术钟的三项检验.md) | 109 行 | 二次预解式第七项 35 位留出码 `32071996606`、三高度带浓缩与中性刚度微扰（[第 12 章](ch12-shared-arithmetic-clock.md)） |

## A.2 ShellProjection.lean：平方半径 17 九点壳的精确整数压缩证书 {#sec-ou-appa-shell-projection}

除 Python 与 Arb 脚本外，仓库另含一份仅导入 Lean 4 标准最小内核 `Init` 的独立机械核验文件 [`replay/ShellProjection.lean`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ShellProjection.lean)（59 行，设置 `maxRecDepth 80000` 与 `maxHeartbeats 4000000`）。该文件不依赖 `Mathlib` 与任何实数或经典公理，全部构造皆在四元组整四元数结构体 `H := (w, x, y, z : Int)` 上以纯整数算术展开。

固定纯虚四元数参考轴 $b = \mathrm{axis} = (0, 0, 1, 4)$（满足 $b^2 = -17$），则对任意半径 $\sqrt{17}$ 壳点 $p$，四维有理空间上的秩二正交投影 $P_p = \frac{1}{2}(I + \frac{1}{17} L_p R_b)$ 经乘以 $34$ 消去全部分母后化为纯整数算子：

$$
P_p^{\mathbb{Z}}(v) = 17 v + (p v) b, \qquad v \in \mathbb{Z}^4.
$$

文件枚举平方半径 $17$ 的九点整数壳 `shell`——$(0, 1, 4)$ 的全部 6 种坐标置换与 $(2, 2, 3)$ 的全部 3 种坐标置换——并在四维标准基 `basis` 上用布尔判定函数 `checkAll` 穷举检验以下三条精确整数恒等式：

$$
P_p^{\mathbb{Z}}\!\left(P_q^{\mathbb{Z}}\!\left(P_p^{\mathbb{Z}}(v)\right)\right) = 34(17 + p \cdot q)\,P_p^{\mathbb{Z}}(v),
$$

$$
P_p^{\mathbb{Z}}\!\left(P_q^{\mathbb{Z}}\!\left(P_r^{\mathbb{Z}}(z)\right)\right) = 34(1105 z + 7 z b), \qquad \sum_{\mathrm{cyc}} u_p u_q u_r(x) - \sum_{\mathrm{cyc}} u_p u_r u_q(x) = 714\,x b,
$$

其中 $p = (0,3,2,2)$、$q = (0,2,3,2)$、$r = (0,2,2,3)$、$z = P_p^{\mathbb{Z}}(v)$ 且 $u_a(x) = a x b$。全部三条定理均由内核归约 `rfl` 一步证毕，并随附 `#print axioms` 输出确认零经典公理依赖：

| 定理名与源码定位 | 证明方式与内核依赖 | 精确整数代数陈述 |
| :--- | :---: | :--- |
| [`shell_compressions`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ShellProjection.lean#L42) | `rfl`（仅 `Init`） | 对九点壳上全部 $9 \times 9 = 81$ 对 $(p, q)$ 与四维基向量 $v$，精确验证三步压缩恒等式 $P_p^{\mathbb{Z}} P_q^{\mathbb{Z}} P_p^{\mathbb{Z}}(v) = 34(17 + p \cdot q)\,P_p^{\mathbb{Z}}(v)$ |
| [`inner_oriented_triangle`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ShellProjection.lean#L43) | `rfl`（仅 `Init`） | 对内层三点 $p, q, r$ 与 $z = P_p^{\mathbb{Z}}(v)$，精确验证有向闭路乘积等于 $34(1105 z + 7 z b)$，无误差析出有向面积因子 $7 b$ |
| [`oriented_axis_from_shell`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ShellProjection.lean#L58) | `rfl`（仅 `Init`） | 精确验证内层三点正逆轮换三重复合之差在全部基向量上恒等于 $714\,x b$，直接由壳层非对易子反演参考有向轴 |

需要明确区分：`ShellProjection.lean` 这份文件属于上游研究仓库的独立计算证书（归入 [附录 B §B.2](appendix-b.md#sec-ou-appb-epistemic-ledger) 的第 4 层 `NUM`），文件本身不计入 §B.4 的 `trureturing@dev` 实时冻结定理统计。它的前两条恒等式是 [@thm-ou-ch01-shell-compression-triangle] 在 $s = 17$、$N(p) = N(b) = 17$ 处的实例；该定理对一切满足 $s^2 = N(p)\,N(b)$ 的整数 $s$ 与纯虚整四元数成立，已冻结在 `the-omega-institute/trureturing` 的 D5 声明库并计入 §B.4。第三条 `oriented_axis_from_shell` 是 [@thm-ou-ch01-oriented-axis] 在 $N(b) = 17$、$p \cdot (q r) = 7$ 处的实例；该定理对一切纯虚整四元数成立，不需要范数条件，同样已冻结并计入 §B.4。

## A.3 分章核心复算脚本与证书总索引 {#sec-ou-appa-script-index}

[查看复算脚本与证书索引](appendix-a-core-replay-certificates.md)。

### 五站强度均值的闭盒反演 {#sec-ou-appa-five-station-means}

沿用第七章的[五荷一步磁拉普拉斯](ch07-chiral-three-generations.md#def-ou-ch07-site-variance-cut)。记 $P_q$ 为最低三维谱投影，$U_q$ 为等距标架，$a_v$ 为横接五个 $U_q$ 后的站点行。单位强度增益下，以批内二阶矩 $I_{15}/15$ 与正读出算子 $a_v^*a_v$ 作迹配对，得到 $m_v=\sum_q(P_q)_{vv}/15$。令 $F_v=15m_v$。有限维正算子的格拉姆分解是这一步的代数依据。 [格拉姆因子分解](lean:D5/S3/QuantumBounds/GramRealizability.gram_realizability)

按非负整数平方和 $867$ 的十九站取字典序，从零编号。连接平方弦长至多 $804$ 的站对。用 $o=(17,17,17)$，取非极点定向边 $u\to v$ 的相位为 $867+o\cdot u+u\cdot v+v\cdot o-i\det(o,u,v)/\sqrt{867}$ 的单位方向。极点边相位取一，平方弦长 $200$ 的边翻号。平方弦长 $724,804$ 的边由远极点一端指向近端，分别乘 $e^{i\theta_1},e^{i\theta_2}$。按荷 $q$ 取幂、乘负边权填入非对角项，反向共轭，对角为权重之和。将极点到 $(1,5,29),(5,29,1),(29,1,5)$ 的边权依次改为 $1-d_1,1-d_2,1-d_3$。极点的编号是 $11$。

原点的参考梯度以 $10^{-8}$ 为单位。列顺序为 $\theta_1,\theta_2,d_1,d_2,d_3$。

~~~text
 0   20682409 -18290425 64495782  -4503987 -4601783
 1  -20682409  18290425 -4505716 -42702226 -4618210
 2  -20682409  18290425 -42702226 -4618210 -4505716
 3   20682409 -18290425 -4601783  64495782 -4503987
 4    -315976   -313018  -360790   -514143   -63998
 5     315976    313018  -496306   -366999   -62072
10     315976    313018  -366999    -62072  -496306
12    -315976   -313018   -63998   -360790  -514143
13    -315976   -313018  -514143    -63998  -360790
15     315976    313018   -62072   -496306  -366999
17   20682409 -18290425 -4503987  -4601783 64495782
18  -20682409  18290425 -4618210  -4505716 -42702226
~~~

从 $(0,3,17)$ 取两行，从 $(1,2,18),(4,12,13),(5,10,15)$ 各取一行，组成参考矩阵 $M$。每个轨道至多缺一站，所以总可在幸存站中选出这五站。对全部 $81$ 个 $M$ 做有理消元，得 $\|M^{-1}\|_{\mathrm F}<265$。

原点证书把相位两分量外包在步长 $10^{-27}$ 的有理区间内。每荷取近似特征基 $V$ 和升序对角矩阵 $\Lambda$，按 $10^{-16}$ 舍入后核验 $\|V^*V-I\|_{\mathrm F}<10^{-12}$、$\|L_qV-V\Lambda\|_{\mathrm F}<10^{-11}$ 及 $\|\Lambda\|<37$。又核验 $\Lambda_3+10^{-10}<8.639$、$\Lambda_4-10^{-10}>10.961$。将 $V$ 换为酉极因子 $U$，有 $\|U-V\|<10^{-12}$。由 $\|L_q\|\le36$，$L_q$ 距参考算子 $U\Lambda U^*$ 小于 $10^{-10}$，故轻重谱分处两个内端点的外侧。

对投影求导，用 $P^2=P$ 和 $[L_q,P]=0$。在参考基中，一阶导数只有轻重交叉块，其重轻指标 $(b,a)$ 处为 $(V^*L_iV)_{ba}/(\Lambda_a-\Lambda_b)$。二阶导数的两个对角块分别是 $-(P_iP_j+P_jP_i)$ 的轻块与 $P_iP_j+P_jP_i$ 的重块。交叉块用同一能差除 $L_{ij}+[L_i,P_j]+[L_j,P_i]$ 的对应元，算子导数取在参考基中。将各导数转回站点坐标并按五荷求和。用距离谱超过 $1.15$ 的分割线 $\operatorname{Re}z=9.8$ 比较参考预解式与真预解式，一、二阶导数的输运误差分别小于 $4.6\times10^{-9}$ 和 $1.05\times10^{-7}$。连同区间包围，上表十二站的 $DF(0)$ 逐项距表值小于 $2\times10^{-7}$，$D^2F(0)$ 的角角、角亏额、亏额亏额项绝对值分别小于 $0.285,0.047,0.341$。这些上界用在表中站点。

令 $R=4.5\times10^{-4}$、$D=10^{-8}$，取 $h=(\theta_1,\theta_2,d_1,d_2,d_3)$ 为闭盒内任一点。每类钟边是三个二叶星，单钟第 $k$ 阶算子导数范数为 $\sqrt{2}|q|^k$。单辐边的范数为 $2$，三条辐边之和的范数为 $4$。令 $b=1.415>\sqrt2$，沿线段 $th$ 有 $\|L_h\|\le H=2b|q|R+4D$、$\|L_{hh}\|\le J=2bq^2R^2$，分割线仍距谱超过 $1.15$。对坐标 $i$，将 $\|L_i\|,\|L_{hi}\|,\|L_{hhi}\|$ 分别记为待估的三项。它们在角列可用 $(b|q|,bq^2R,b|q|^3R^2)$，在亏额列可用 $(2,0,0)$ 作上界。

设 $(u,v,w)$ 为上述三项上界，$a=1.15$，取 $(r_2,r_3,r_4)=(1/(2a),1/(3a^2),1/(4a^3))$，分别上界竖线上的二、三、四重预解式积分。沿线段展开 $\partial_i P_q$，三阶项的范数界为 $r_2w+2r_3(2Hv+Ju)+6r_4H^2u$。前两项来自一次三阶算子导数及三对一、二阶导数，末项来自三个一阶导数的六种排列。按五荷求和后乘 $1/2$，角列和亏额列的 Taylor 余项分别小于 $0.000572$ 和 $0.000125$。加上中心梯度误差及 Hessian 的线性项，得 $\|DF_{\mathrm{five}}(h)-M\|_{\mathrm F}<0.00270$。对任意两背景之间的线段积分，把固定线性项 $M(x-y)$ 提出，再除以 $15$，即得均值距离比大于 $(1/265-0.00270)/15>1/16000$。

少于五个固定站时，均值映射在开盒内的最大秩至多为四。在取得最大秩的一处，非零子式与秩的极大性给出局部常秩。若最大秩为零，映射局部常值。两种情形都有正维等值集。此下界针对站位预先固定的标量均值。 双层泡的有限读数识别取决于局部项与动量标定各自含有哪些未知量。

### 第七条泡读数与未知共同动量尺度 {#sec-ou-appa-bubble-gain-seven}

沿用[四个拟合点与两个检验点](appendix-a-core-replay-certificates.md#sec-ou-appa-bubble-gain-six)，追加第七点 $P_7=1.8$。平方质量 $1-r,1+r$ 精确已知，读数精确且沿用零背景、扣零和固定的局部减除。模方坐标为 $(x_L,x_M,x_H)=(|F_{11}|^2,2|F_{12}|^2,|F_{22}|^2)$。下述手工推导允许每个候选有自己的共同偏置和对数尺度 $h$。对任意固定 $K>0$，取 $|h|\le Kr$ 且 $r>0$ 充分小，实际动量平方 $e^hP_i$ 仍在窗内。

设两个不同尺度为 $h_\pm=m\pm s/2$，$s=cr>0$，并记 $X=c^2$。沿用 $t=r^2$、$\theta=(\beta,S,b,tV)$ 及四列矩阵 $A=(1,M,B,T)$，置 $A_\pm=A(t,h_\pm)$、$C=(A_++A_-)/2$、$G=(A_+-A_-)/s$。上横线取平均，$\Delta$ 取高尺度减低尺度。读数之差为 $C\Delta\theta+sG\bar\theta$。常数列在差商中消失。若 $\bar S>0$，置 $u=\bar b/(t\bar S)$、$v=\bar V/\bar S$。反射配对确保列关于 $t$ 解析。对数在原点的共同复邻域中一致避开分支截线，因此交换积分与有限 Taylor 展开有一致余项。

记 $E=P\partial_P$，$Q_0=E^2B_0$、$W_0=EB_0$、$Z_0=ET_0$。在前文的恒等式 $6D_0+Z_0=-4B_0+3T_0-4W_0$ 之外，利用 $I$ 的二阶方程得到 $Q_0+2W_0-Z_0=I+6I'=-B_0+3T_0/2$。在第 $i$ 行，以中点尺度的平方动量 $e^mP_i$ 取各零阶核及其导数，对称差商给出 $(G_M-C_B)/t=D_0-XQ_0/12+O(t)$。设 $u_0=(4-X)/6$、$v_0=(2+X)/12$、$a_B=(X-8)/12$、$\lambda=(4-X)/8$，两条恒等式相加便在全部节点上消去下一式分子的零阶项。

$$
D=\frac{(G_M-C_B)/t+u_0G_B+v_0G_T-a_BC_B-\lambda C_T}{t}.
$$

于是 $D$ 在 $(t,m,X)=(0,0,X)$ 附近解析。用上标 $(6)$ 表示首六行，记 $J_6=\det[(C,G_B,G_T)^{(6)}]$，$J_7=\det(C,G_B,G_T,D)$。首六行的 $J_6$ 非零保证在固定两尺度、$\bar S>0$ 和首组偏置时，恰有一组实权重使六点相同。以 $C,G_B,G_T$ 插值第七行，读数差等于 $st^2\bar S J_7/J_6$。由首六行反解得 $u=u_0+O(t)$、$v=v_0+O(t)$、$\Delta b/\bar S=-s(1+ta_B+O(t^2))$、$\Delta V/\bar S=-s(\lambda+O(t))$，其中余项在有界 $c$ 上一致。特别是低尺度重权与高尺度轻权除以 $\bar S$ 后为 $p(c)\pm r(c\lambda-u_0)/2+O(r^2)$，其中 $p(c)=(c-1)(c-2)/12$。其他四权的极限为 $v_0+c/4$（两个对角权）和 $(4-c^2)/6$（两个混合权）。在 $c=1$，低尺度重权的一次项系数为 $-1/16$，$p'(1)=-1/12$，因此它先在 $c=1-3r/4+O(r^2)$ 过零。该根附近其余五权为正，根以下存在严格正的六点碰撞。

计算第七行所需的极限列时，写 $C_{U,1}=U_1+XE^2U_0/8$、$G_{U,1}=EU_1+XE^3U_0/24$，其中 $U$ 指任一核列。由对称平均与差商的四次尺度项之差 $1/1920-1/384=-1/480$ 得

$$
\begin{aligned}
D(0,0,X)={}&EM_2-B_2+X(E^3M_1/24-E^2B_1/8)-X^2E^4B_0/480\\
 &+u_0G_{B,1}+v_0G_{T,1}-a_BC_{B,1}-\lambda C_{T,1}.
\end{aligned}
$$

直接展开核的对数得到 $B_2=(1-J_5)/5$、$M_2=(1/5-U_4)/4$、$T_1=(4/5-J_4+U_4)/2$。用 $\alpha=1+P/4$ 和 $\tau=2z-1$，有 $U_4=\int_0^1\tau^4(1+Pq)^{-4}dz=(\alpha^2J_4-2\alpha J_3+J_2)/(\alpha-1)^2$。递推 $J_{j+1}=[1+(2j-1)J_j]/(2j\alpha)$ 来自积分 $\partial_\tau[\tau(1+Pq)^{-j}]$。由 $P(P+4)I'=2-(P+2)I$ 递推局部动量射流，然后用 $E$ 取各阶导数。令 $\xi=P/(P+4)$，以 $F=\sum_{n\ge0}\xi^n/(2n+1)$ 的首 52 项和尾界 $\xi^{52}/[105(1-\xi)]$ 夹住 $I=(1-\xi)F$。行列式对每行的 $F$ 仿射，枚举 128 个有理角点即可夹定七行的系数。

纯轻组与纯重组在 $c_{\rm sw}=r^{-1}\log[(1+r)/(1-r)]$ 匹配，因为 $e^{h_-}/(1-r)=e^{h_+}/(1+r)$。所有正动量都给出相同核值。在 $c=2$ 的一个邻域内，首六点匹配的低尺度重权严格递增，低尺度混合权严格递减，两者在交换点同为零。因此在该邻域内，$c<c_{\rm sw}$ 时低尺度重权为负，$c>c_{\rm sw}$ 时低尺度混合权为负。远离 $1,2$ 时极限权重已决定符号。因此在有界尺度差内，六点的非零非负碰撞只出现在临界根以下（含根）或纯交换处，均须满足两尺度在给定窗内。这个精确零点使二次多项式 $J_7(0,0,X)$ 含因子 $X-4$。写成 $(X-4)(j_0+j_1 X)$，用 $X=0,1$ 的行列式即得 $j_0=-J_7(0,0,0)/4$、$j_1=-J_7(0,0,1)/3-j_0$。有理外包给出 $J_6(0,0,X)\in(3.17318,3.17319)10^{-20}$、$j_0\in(1.81077,1.81079)10^{-28}$、$j_1\in(-1.45021,-1.45019)10^{-28}$。第二个根的 $c$ 值在 $(1.117,1.118)$。此处 $p(c)<0$，故对应六点碰撞的低尺度重权为负。两个极限根均简单，隐函数定理和紧区间上远离零的下界保证充分小的正分裂下没有其他根。靠近 $c=2$ 的唯一根由精确交换实现，首六行的唯一性随即固定两组权重与偏置。若尺度相同，前四行可逆。若 $\bar S=0$，非负性迫使所有权重为零。

例如取 $r=10^{-4}$、$c=1/2$、$m=r/5$ 与 $\bar S=1$。直接积分原核并拟合首六点得到低、高尺度重权约为 $0.06248046159$ 和 $0.31245702252$。第七条读数的高减低除以 $cr^5$ 约为 $-1.71157421\times10^{-8}$。第七条的区分量可随分裂快速衰减。这里的唯一性属于精确读数模型，实际噪声下的恢复精度还需要单独估计。

### 电弱 Higgs 的带荷核与汤川味矩阵 {#sec-ou-appa-ch09-higgs-flavor-kernels}

固定[第 9.4.3 节](ch09-proton-stability-and-baryon-triality.md#sec-ou-ch09-nonliftable-b3-and-character-fork)荷六提升中的紧连通 Kähler 曲面及相容的 Chern 联络。用全纯线丛 $J$ 扭转典范 $\mathrm{Spin}^c$ 结构，行列式线为 $\mathcal L=K_M^{-1}J^2$。取 $U=W\otimes\mathcal L^5$，$B=J\otimes E\otimes\mathcal L^{-4}$。电弱 Higgs 是 $U$ 的全纯截面 $H$。记 $\zeta=e^{2\pi i/9}$。以中心规范圆的 $\zeta^{-10}$ 补偿自旋圆的 $\zeta^3$，转动 $g$ 的权为 $3X-10(6Y)$ 模九。$Q$ 带权 $-1$，$d^c,u^c$ 带权 $+1$，轻子与凝聚场带权零。对 $g^m$ 按 $\zeta^{-jm}/9$ 加权求和便投影到权 $j$。在权 $k$ 上平移求和指标会使平均值乘 $\zeta^{k-j}$，故只留下 $k=j$ 的分量。这里以九阶群的归一计数测度代入《OMEGA 数学》的 Haar 平均，再以标量角色代替表示矩阵。 [《OMEGA 数学》§10.4.1](https://github.com/the-omega-institute/trureturing-books/blob/baaab74baa5714a53bbfff30ce1cac97bb2f88b3/books/omega-math/zh/ch10-peter-weyl-rational-spin-shells.md#sec-ch10-ternary-convolution)

奇荷 $x$ 的 Weyl 场以 $\mathcal L^{(x-1)/2}$ 扭转。$\det E\,\det W=1$ 给出对偶反夸克与 $Q$ 的三列系数丛 $C^0=B$、$C^1=B\otimes U$、$C^2=B\otimes\det U$。反夸克的正手征变量经电荷共轭列在 $j=0,2$ 的偶 Dolbeault 次数，$Q$ 的负手征对偶变量经厄米识别列在 $j=1$ 的奇 Dolbeault 次数。故权 $+1$ 对应总次数偶。设 $V_d,V_Q,V_u$ 是三维的平凡味空间。指定全纯的汤川耦合为列间微分 $H\wedge\otimes A$ 和 $H\wedge\otimes G$，其中 $A:V_d\to V_Q$、$G:V_Q\to V_u$ 为常矩阵。在 Dolbeault 次数 $q$ 上给两箭头加 $(-1)^q$，与 $\sqrt2\bar\partial$ 相加为总微分 $\delta$。全纯性和 $H\wedge H=0$ 给 $\delta^2=0$。取偶至奇的 $\delta+\delta^\dagger$ 为权 $+1$ 块，斜二次型给另一块为其负复转置。两核维数 $N_\pm$ 分别等于偶、奇超上同调维数，因为拉普拉斯是该椭圆总复形的 Hodge 拉普拉斯。 [Kähler 旋量与 Dirac 算符](https://arxiv.org/abs/math/9905089)

**味矩阵秩（手工推导）。** 记 $F_\pm$ 为关掉两箭头所得的三味核维数，符号按 $j+q$ 的奇偶选取。对单味且两箭头都取 $H\wedge$ 的复形，令 $R_j$ 为第 $j$ 个箭头在 $H^q(M,C^j)$ 上的秩对所有 $q$ 求和。按列过滤的谱序列第一页是这些层上同调，第二页对列间箭头取同调。令 $\kappa$ 为单味第二页从列零到列二的微分总秩，更高微分越出三列。 [按列过滤的谱序列](https://stacks.math.columbia.edu/tag/0FLK)

设 $r=\operatorname{rk}A$、$s=\operatorname{rk}G$、$t=\operatorname{rk}(GA)$。每个第一页面的秩一像消去一对相反总奇偶的维数，因此第一步各减 $rR_0+sR_1$。在 $\operatorname{im}A$ 内选 $\operatorname{im}A\cap\ker G$ 的补空间，得 $t$ 条可穿过两箭头的独立味方向。以它们在左右两端的原像和像为基，再将 $\operatorname{im}A\cap\ker G$ 的基补入 $\ker G$ 的基，在 $V_Q$ 中补齐余下能映到 $\operatorname{im}G$ 的方向。两箭头遂分解为 $t$ 份三列链、$r-t$ 份前两列链、$s-t$ 份后两列链和若干孤立列。只有三列链有第二页微分，且各给同一个 $\kappa$。于是

$$
N_\pm=F_\pm-rR_0-sR_1-t\kappa .
$$

这一步可用非酉的常基变换，因为它计算的是复形的上同调。任意上述耦合的指标差均为 $9\int_M c_2(U)$。事实上，单味 Euler 示性数由 $B(1-U+\det U)$ 给出。若 $u_1,u_2$ 是 $U$ 的陈根，$(1-e^{u_1})(1-e^{u_2})$ 的最低非零项是 $u_1u_2$，乘 $B$ 的秩三再乘三味即得。 [Dirac 指标公式](https://annals.math.princeton.edu/1968/87-3/p07)

**两矩阵均可逆时的 Higgs 零方案。** 此时有三份单味复形。设 $H\ne0$，以含重数的最大公共有效除子 $D$ 写 $H=hH'$，其中 $h$ 是 $D$ 的典范截面，$H'$ 是 $U(-D)$ 的截面，残余零方案 $Z'$ 有限。约去公共因子后，两分量在共同零点处构成正则列。在局部写 $H=h(f,g)$，列一的核由 $(f,g)$ 生成，列零的像多一个因子 $h$。故复形的层同调依次为 $0$、$B(D)|_D$、$B\det U/(hI_{Z'}B\det U)$。最后一层限制到 $(B\det U)|_D$ 的核为 $(B\det U)(-D)|_{Z'}$，即使 $Z'$ 与 $D$ 相交也成立。两层同调支撑至多一维，于是先取层同调的谱序列只有上同调次数 $0,1$，在第二页退化。令 $h^i$ 为复上同调维数，便有

$$
\begin{aligned}
N_- &=3\bigl(h^0(B(D)|_D)+h^1((B\det U)|_D)\bigr),\\
N_+ &=3\bigl(h^1(B(D)|_D)+h^0((B\det U)|_D)+3\,\operatorname{length}(Z')\bigr).
\end{aligned}
$$

当 $D$ 为空，$N_-=0$、$N_+=9\,\operatorname{length}(Z')$。空零方案时两数均为零。 [正则列的 Koszul 复形](https://stacks.math.columbia.edu/tag/062F)

**在同一背景上的计数。** 取 $M=\mathbb P^1\times\mathbb P^1$、$J=\mathcal O(-1,-1)$、$\mathcal L=\mathcal O$、$W=\mathcal O(1,0)^{\oplus 2}$、$E=\mathcal O(-1,1)\oplus\mathcal O(0,-1)\oplus\mathcal O(-1,0)$，以第一因子的齐次坐标取 $H=(x,y)$。$W$ 的行列式次数为 $(2,0)$，没有六次根。$B$ 的三个分量为 $\mathcal O(-2,0),\mathcal O(-1,-2),\mathcal O(-2,-1)$。首分量只在 $H^1(C^0)$ 与 $H^0(C^2)$ 各留一维。两个标准开集上，$1$ 沿末箭头的原像可取 $(0,1/x)$、$(-1/y,0)$，差为 $-H/(xy)$，故 $1/(xy)$ 与 $1$ 由第二页微分联系，$\kappa=1$。第二分量的 $H^1(C^1)\to H^1(C^2)$ 是 $(-y,x)$ 诱导的同构，秩二。第三分量各列均无上同调。因而 $F_+=F_-=9$、$R_0=0$、$R_1=2$。固定 $A=\operatorname{diag}(1,1,0)$，取 $G=\operatorname{diag}(1,1,0)$ 或 $\operatorname{diag}(0,1,1)$，所得 $(N_+,N_-)$ 依次为 $(3,3)$、$(4,4)$。

精确核维数依赖所指定的全纯微分及其伴随。保留补偿对称和主符号的平滑零阶变形保持带荷指标差。如何饱和这些零模并决定 $c_6$，仍由[主配分函数问题](ch09-proton-stability-and-baryon-triality.md#prob-ou-ch09-proton-uv-selection)承接。

### 维数二十二重子算符的混味汤川计数 {#sec-ou-appa-d22-mixed-yukawa}

取平坦四维、平凡的 $G_6$ 背景、三代标准模型和一枚左手无质量单态 $N=\nu_\tau^c$。凝聚场 $\Phi$ 与电弱双重态 $H$ 的背景值均为零，动能非退化。用 $t=3B-9L_\tau$ 标记费米场和 $H$。第 9.4.3 节的另一圆荷取 $x=2Y-B+3L_\tau$，故 $t=6Y-3x$，零超荷下的两种中性条件一致。凝聚场沿用 $t(\Phi)=9$，且 $B(\Phi)=L(\Phi)=0$。输入为 $t=0$、$(\Delta B,\Delta L)=(-3,-3)$ 且 $n_N-n_{N^\dagger}=2$ 的平移不变规范与洛伦兹标量，禁止 $\Phi$、$\Phi^\dagger$ 及其射流。两套可重整经典作用量均守恒 $B,L$，有相同的非零 $y_\tau N(HL_\tau)$ 耦合及其共轭。其余耦合保持 $t$，比较时只打开 $\kappa e_e^c H^\dagger L_\tau+\mathrm{h.c.}$。比较作用量的规范群为 $G_6$。当 $\kappa=0$ 时可精确保持连续 $t$ 圆，当 $\kappa\ne0$ 时该顶点保留由 $\exp(2\pi it/9)$ 生成的离散变换。两套作用量都用其完整经典运动方程与总散度取商。

中性给出 $\Delta L_\tau=-1$。维数至多 $22$ 时，净占据只能由九枚反夸克、两枚 $N$、两枚非 $\tau$ 反轻子和一枚 $\tau$ 味轻子数为 $+1$ 的可见场饱和。多加一对费米场就增加三维。记两枚非 $\tau$ 反轻子中有 $m$ 枚带电单态，令 $\delta=0,1$ 分别表示正轻子数槽为 $L_\tau,(e_\tau^c)^\dagger$。如果不加导数或 Higgs，零超荷要求 $n_Q+2n_u=7+m-\delta$，点旋量数是 $n_Q+2-m+\delta=9-2n_u$，为奇数。点旋量群的中心于是排除维数 $21$。维数 $22$ 可以加一枚 $H$ 或 $H^\dagger$，形成无导数空间 $A$，也可以加一次协变导数，形成一次射流空间 $D$。

记 $W\subset D$ 为各费米槽的 Weyl 迹空间，$I\subset D$ 为零阶不变矢量流的散度像。将复化质量零动量写成固定旋量与可变旋量的外积。至少七条费米腿同手征，因此固定两条同手征旋量成基可使总动量映射满秩。若散度在自由方程商中为零，其矢量流必须为零，故 $I\cap W=0$。去迹在逐腿极化中是忠实的，因为同手征秩一平方张成对称平方。若去迹一次式在总动量为零时恒消失，在每个满秩子式开集上，它都唯一写成总动量与某个零阶系数的收缩。各开集上的系数在交集上一致。失秩集包含在多数手征旋量矩阵秩至多一的集合中，余维至少六，故约分后的分母不能有余维一极点。系数于是为多项式，逐腿缩放和极化使它继承原式的多线性、交替性与等变性，正是一个合法矢量流。十四腿读数因此分离 $D/(W+I)$。

相互作用把 $W$ 的迹换成无导数源。保持 $t$ 的带电汤川源落在 $A$。$N$ 迹给 $H^\dagger L_\tau^\dagger$，$L_\tau$ 迹的惰性部分给 $H^\dagger N^\dagger$，分别留下 $(n_N,n_{N^\dagger})=(1,0),(2,1)$。加入混味项后，电子单态 $e_e^c$ 的迹给 $H L_\tau^\dagger$。这一像仍有两枚 $N$，且带 $t=9$。对这三种源，替换引入了旁观槽未含的费米场。固定适当的 Higgs 弱分量，再分别读新费米场的两个旋量分量，即可恢复原迹系数。混味项也改变 $L_\tau$ 的迹，不过在 $(2,1)$ 占据上的投影仍恢复该迹，故它的秩已由非零 $y_\tau$ 确定。先投影到 $(2,1)$ 读出整个 $L_\tau$ 源，再按 $t$ 和惰性占据区分电子源、$N$ 源与 $A$。选取 $D/(W+I)$ 的一个线性代表空间，用迹替换和总散度关系可知，它与 $A$ 及所列源像张成所求商像。

在完整经典商中，先用十四个自由外部标签读出 $D/(W+I)$，再用十五腿读出剩余的无导数项。相互作用的读数可在形式经典解上实现。取外部总动量为零，令二至四腿子和避开二次算符的质量壳，再把外波逐阶续解到四阶。在 Lorenz 规范下，较低阶方程及规范 Noether 恒等式保证各阶规范源横向，故用逆二次算符所得解也满足原方程。守恒 $B,L$ 允许按目标荷投影关系，费米方程的乘子至少含十一枚费米场，因而四阶解足以消去十五腿以内的方程关系。总散度给总动量零。对每个大小二至四的子集，其平方可以随子集内动量变化，补集总有两条可用的同手征费米腿平衡动量。有限个避壳条件因此可在同一稠密开集满足。各无导数项在十五腿只读其外部线性波，故按场组成和交替极化逐项分离。 [Henning、Lu、Melia 与 Murayama，JHEP 10 (2017) 199，§5.1 的自由壳上商](https://doi.org/10.1007/JHEP10(2017)199)

用 $(6Y,w,r,l)$ 记录超荷和弱、点及未加点旋量的倍增权。每色反夸克字母 $Q_*$ 为 $(-1,\pm1,\pm1,0),(-4,0,0,\pm1),(2,0,0,\pm1)$，各重复三代。非 $\tau$ 反轻子字母 $D_*,E_*$ 分别为 $(3,\pm1,\pm1,0),(6,0,0,\pm1)$，各两味。正 $\tau$ 槽字母 $T_0,T_1$ 分别为 $(-3,\pm1,0,\pm1),(-6,0,\pm1,0)$，$N$ 为 $(0,0,0,\pm1)$，Higgs 字母 $H_*$ 为 $(\pm3,\pm1,0,0)$，矢量字母 $V$ 为 $(0,0,\pm1,\pm1)$。符号独立。记 $e_j(F)$ 为从 $\prod_{a\in F}(1+s z^a)$ 取 $s^j$，并写 $e_1(F^{\rm tr})$ 表示交换 $F$ 的 $r,l$ 后的迹字母字符。

对九枚反夸克取色形 $(3,3,3)$，对八枚旁观反夸克取 $(3,3,2)$。相应系数 $C_9,C_8$ 是 $\det(e_{\lambda_i-i+j}(Q_*))_{i,j=1}^3$。这是在三个标记反色的变量上乘单边 Weyl 分母并取最高权的结果。八枚旁观反夸克的色形加一个反色盒可唯一达到九枚的行列式色形。令 $U=e_{2-m}(D_*)e_m(E_*)e_1(T_\delta)e_2(N)$。$A$ 与散度分别投影 $C_9Ue_1(H_*)$ 与 $C_9Ue_1(V)$。反夸克导数用 $C_8Ue_1(Q_*)e_1(V)$，其余导数将 $U$ 中相应的 $e_j(F)$ 换成 $e_{j-1}(F)e_1(F)e_1(V)$。求迹时把标记腿上的 $e_1(F)e_1(V)$ 换为 $e_1(F^{\rm tr})$。电子迹只在标记腿取一个味，未标记的同种场仍保留两味。每个表达式取零超荷，再在其余三权分别取零权减二权。任一偶最高权的非平凡 $SU(2)$ 表示在零权与二权各贡献一次，奇最高权两处均无贡献，所以差分只留下单态。这与《OMEGA 数学》对基本迹 $\xi$ 作有理 Haar 积分相同，映射为 $\kappa_{\rm Haar}=\xi^2/4$，由阶乘矩递推取偶次矩并用中心反演消去奇次矩。 [阶乘矩与特征标投影](https://github.com/the-omega-institute/trureturing-books/blob/7d88f81cd1a8b747b676b12438afff29afd33a95/books/omega-math/zh/ch11-pi-free-haar-integration.md#sec-ch11-intrinsic-functional-and-recurrence)

| $m$ | $\delta$ | $A$ | $D/(W+I)$ | $N$ 迹源 | $L_\tau$ 迹的惰性源 | 电子迹源 |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 0 | 0 | 6338049 | 42754680 | 5131935 | 2015820 | 0 |
| 0 | 1 | 2620935 | 16192680 | 1977315 | 0 | 0 |
| 1 | 0 | 9937272 | 73379700 | 8696268 | 3205512 | 1602756 |
| 1 | 1 | 4681752 | 33599412 | 4033800 | 0 | 786744 |
| 2 | 0 | 3143898 | 23474952 | 2724540 | 1001790 | 1119840 |
| 2 | 1 | 1688904 | 13304682 | 1571949 | 0 | 662472 |

令 $\kappa=y_\tau=0$，两种惰性迹源均消失，维数为 $231{,}116{,}916$。固定 $y_\tau\ne0$，精确保持连续 $t$ 时维数为 $261{,}475{,}845$。打开这一项混味耦合增加 $4{,}171{,}812$ 维，得到 $265{,}647{,}657$。这些数是固定输入扇区在经典局域商中的复维数。确定实际 Wilson 系数和主配分函数中的六维接触系数仍需动力学。 [第 9.2 节的输入选择](ch09-proton-stability-and-baryon-triality.md#sec-ch09-triality-uv)

### 未知局部多项式下的双层泡读数 {#sec-ou-appa-bubble-affine-local}

沿用第 6.1 节的零背景一圈泡，平方质量 $a,2-a$ 精确已知，$0<a<1$。设 $Y(P)=b(P)+x_LL(P)+x_MM(P)+x_HH(P)+\eta(P)$，其中 $b$ 是次数至多为固定非负整数 $d$ 的任意实多项式，$(x_L,x_M,x_H)=(|F_{11}|^2,2|F_{12}|^2,|F_{22}|^2)$，原读数的误差为 $|\eta|\le\sigma$。扣去各核的零动量值只重定义 $b$ 的常数项。以测点作顶点，端点差 $\delta_0Y(P_i,P_j)=Y(P_j)-Y(P_i)$ 消去截距，高阶差商依次消去更高次项。差商共享原读数误差，锐界仍以原读数上的绝对权重和计算。 [《OMEGA 数学》§9.2 的端点差](https://github.com/the-omega-institute/trureturing-books/blob/77af1817f70b345d8b9bf08e76622fdfa7e2591c/books/omega-math/zh/ch09-telescoping-stokes-and-arc-manifold.md#sec-ch09-simplicial-cone-homotopy)

**对每一阶都成立的谱凸性（手工推导）。** 设 $D_z=(1-z)m_i+zm_j$、$q=z(1-z)$，其中 $m_i,m_j$ 是已知平方质量。把扣零泡核的对数写为从 $D_z/q$ 到无穷的 $P/[s(s+P)]$ 的积分。交换积分得到谱密度 $G_{ij}(s)$，即满足 $sq\ge D_z$ 的费曼参数区间的长度。解二次不等式，得 $G_{ij}(s)=\sqrt{(1-T_+/s)(1-T_-/s)}$（$s>T_+$），其余为零，其中 $T_\pm=(\sqrt{m_i}\pm\sqrt{m_j})^2$。取 $n=d+1$，对每条泡核 $K$ 有


$$
J_K(P)=\frac{(-1)^{n-1}}{n!}K^{(n)}(P)=\int_0^\infty\frac{G_K(s)}{(s+P)^{n+1}}\,ds=\frac1n\int_0^1\left(\frac q{D_z+Pq}\right)^n dz .
$$


记三个开启阈值为 $A=4a<T=2+2\sqrt{a(2-a)}<B=4(2-a)$。在 $s>A$ 令 $Q=G_M/G_L$、$y=G_H/G_L$。三个密度比 $G_M/G_L,G_H/G_L,G_H/G_M$ 在各自分子开启后严格递增。取 $u=1/s$、$r=1-a$，三个平方比分别为 $(1-4u+4r^2u^2)/(1-Au)$、$(1-Bu)/(1-Au)$、$(1-Bu)/(1-4u+4r^2u^2)$。其 $u$ 导数清去正分母后的分子依次是 $-4r(1-2ru+4aru^2)$、$A-B$、$4-B-4r^2u(2-Bu)$，在各自开启区间均负。按分母密度及 $(s+P)^{-(n+1)}$ 加权后，密度比与核的对数导数 $-(n+1)/(s+P)$ 的协方差严格为正。所以 $\mu=J_M/J_L$、$\nu=J_H/J_L$ 和 $\nu/\mu$ 均严格递增。 [共同偏置模型的谱密度与导数比](https://github.com/the-omega-institute/trureturing-books/issues/2649#issuecomment-7244637549)

费曼参数积分中的 $[q/(D_z+Pq)]^n$ 关于 $D_z$ 严格递减且严格凸。对轻重质量作凸性比较，再配对 $z$ 与 $1-z$，得到 $J_L>J_M>J_H$ 和 $2J_M<J_L+J_H$。故 $k=(1-\nu)/(1-\mu)$ 满足 $1<k<2$。谱密度差比 $(1-y)/(1-Q)$ 在 $(A,T]$ 为一，在 $(T,B)$ 严格递增。过了 $B$，令 $w=y^2$、$\gamma=A/B$，则 $Q^2=h(w)=(1+w)/2+(1-\gamma)(1-w)^2/[16(1-\gamma w)]$，从而 $Q>(1+y)/2$，差比大于二。因此 $W=(G_L-G_H)-k(G_L-G_M)$ 从负到正恰变号一次。其核积分为零。从核的对数导数减去它在变号点的值后，对 $k$ 求导的积分严格为正，故 $k'>0$。

固定 $P_0$，在 $(\mu,\nu)$ 图上取切线 $c_L+c_M\mu$。由 $\nu/\mu$ 严格递增得 $c_M=\nu'/\mu'>\nu/\mu>0$，所以 $c_L<0$。由 $c_M=k-(1-\mu)k'/\mu'$ 又得 $1-c_L-c_M=(1-\mu)(k-c_M)>0$。残差密度 $G=G_H-c_LG_L-c_MG_M$ 除以 $G_L$ 后，在重阈前从正值开始且非增，在重阈后为 $y-c_L-c_M\sqrt{h(y^2)}$，且 $y\uparrow1$ 时极限为正。由 $h'\ge3/8$、$h''\ge0$、$h-wh'\ge1/2$ 可知 $\sqrt{h(y^2)}$ 的二阶导数 $[h'(h-wh')+2whh'']/h^{3/2}$ 严格为正。故重阈后的残差密度比严格凹，整个 $G$ 至多有一个负区间。令 $\xi=(s+P_0)^{-1}$。切线条件给出 $\int G\xi^{n+1}\,ds=\int G\xi^{n+2}\,ds=0$，所以 $G$ 确有负区间，两端变号。若 $\xi_1,\xi_2$ 对应两变号点，则 $\int G\xi^{n+3}\,ds=\int G\xi^{n+1}(\xi-\xi_1)(\xi-\xi_2)\,ds>0$。这给出 $d^2\nu/d\mu^2>0$，因为 $\partial_P^2(J_H-c_LJ_L-c_MJ_M)$ 等于该正积分乘 $(n+1)(n+2)$，也等于 $J_L(\mu')^2\,d^2\nu/d\mu^2$。

**读数门槛与锐误差（手工推导）。** $n$ 阶导数消去次数至多为 $d$ 的局部项。除去公共因子后的组合是 $\mu,\nu$ 的仿射函数。严格凸性使含重列的组合至多有两个零点，计重数亦然。只含轻、混合泡列时至多一个零点。由 Rolle 定理，带三个泡列的 $d+4$ 列在任意 $d+4$ 个互异正点上可逆，去掉重列后的干扰空间 $V=\operatorname{span}(1,P,\ldots,P^d,L,M)$ 在任意 $d+3$ 点上可逆。因此可在 $d+3$ 点用 $V$ 插值 $H$。从任一严格正参考模方组沿插值残差的系数方向向两侧小幅移动，重层模方发生变化而读数不变。确定性自适应取点亦可先沿参考回复确定同一组点，再构造这对模型。

在 $[1,3]$ 上记 $D_*=\inf_{v\in V}\|H-v\|_\infty>0$。固定 $d+3$ 个满秩点限制了最小化序列的系数，故最佳残差存在。其饱和点上，带残差符号的干扰行的凸包含零，否则可沿严格分离方向改进。消去仿射依赖，并用干扰行的独立性，得到恰有 $d+4$ 项的正凸组合。按测点排序的干扰子式同号，故消去权交错。中间 $d+2$ 点为驻点。最佳残差的 $n$ 阶导数至多两零，用 Rolle 定理往回数，残差的一阶导数至多有 $d+2$ 个零点，计重数。于是外侧两点只能是窗端，所有内驻点都非退化。凸组合强制最佳残差在这些点的取值，再用插值唯一性可得唯一拟合。

归一化消去权 $w$ 满足 $\sum_i|w_i|=1$ 和 $wH=D_*$，故 $wY/D_*$ 的误差至多 $\sigma/D_*$。在严格正参考组两边沿全窗残差各移动 $\sigma/D_*$ 足以共享整个窗口的回复，也给出确定性自适应取点的同一下界。这里先固定质量、参考组与布局，再取充分小的噪声。固定布局使用相应离散拟合距离，且在恰取 $d+4$ 点时，权重全非零，只有每个点都在全窗饱和集内才能达到全窗锐界。

**近等质量极限。** 令 $r=1-a\downarrow0$，改用未扣零的核，置 $U=1+Pq$、$f=\int_0^1\log U\,dz$、$I=\int_0^1 U^{-1}\,dz$。配对 $z$ 与 $1-z$ 的截断射流给出 $M,(M-L)/r,(L+H-2M)/r^2$ 的全窗一致极限 $f,I,4I'$，余项由 $U\ge1$ 控制。消元后 $D_*/r^2$ 趋于 $4I'$ 到 $\operatorname{span}(1,P,\ldots,P^d,f,I)$ 的距离。这一距离为正。若在窗上有线性关系，实解析性将它延拓到全部正 $P$。先由 $f=O(\log(1+P))$ 消去正次数项，再用 $f\to\infty$ 消去 $f$ 列。随后由 $I\to0$ 和 $|4I'|/I\le4/P$ 依次消去常数和 $I$ 列，最后用 $I'<0$ 消去末项。极限干扰空间可取 $d+3$ 个满秩评价行，其邻近逆矩阵有界，从而限制有限质量最优拟合的系数并保证距离收敛。因此每个固定 $d$ 的逐质量最优放大率仍按 $r^{-2}$ 增长。恰等质量时，三个泡核重合，只留下模方之和。 [《OMEGA 数学》§8.1 的截断射流](https://github.com/the-omega-institute/trureturing-books/blob/77af1817f70b345d8b9bf08e76622fdfa7e2591c/books/omega-math/zh/ch08-dfinite-jets-and-cayley-unification.md#sec-ch08-dfinite-jet-ring)

例如用 $d+4$ 个等距动量平方 $P_i=1+2i/(d+3)$，记 $x=P/(P+4)$、$F(x)=\sum_{j\ge0}x^j/(2j+1)$。直接积分得 $f=2(F-1)$、$I=(1-x)F$、$4I'=4[2-(P+2)I]/[P(P+4)]$。取前 $96$ 项，以 $x^{96}/[193(1-x)]$ 夹定尾项，用有符号的余子式计算极限矩阵的逆。$d=1$ 的五点布局给出 $r^2C\to126697.7688$，$d=2$ 的六点布局给出 $r^2C\to2533627.8069$（舍入值）。这里的有理尾界直接来自几何级数。 [《OMEGA 数学》§8.3 的有理包络方法](https://github.com/the-omega-institute/trureturing-books/blob/77af1817f70b345d8b9bf08e76622fdfa7e2591c/books/omega-math/zh/ch08-dfinite-jets-and-cayley-unification.md#sec-ch08-machin-brackets)

### 两枚惰性场插入的维数二十五接触秩 {#sec-ou-appa-ch09-dimension-25-matching}

取第 9.2 节的单态提升，令 $\Phi$ 均匀凝聚且 $H$ 的真空值为零。规范连接平凡，轻 Weyl 场无质量，$H,H^\dagger$ 服从平方质量 $\mu$ 相同的自由方程。唯一的重场相互作用是 Majorana 质量 $M\ne0$ 和线性轻源 $yJ$，其中 $J=(HL_\tau)$、$y\ne0$，括号内缩并弱指标。只考察一次树级插入。[正文中的匹配设定](ch09-proton-stability-and-baryon-triality.md#sec-ch09-triality-uv)

凝聚前连续中性要求 $\Delta L_\tau=-1$。两枚 $N$ 填满其二维旋量外平方，输入可写成 $F(NN)$。九枚反夸克、两枚非 $\tau$ 反轻子和一枚正 $\tau$ 荷的场饱和其余费米槽。最后一槽只能取 $L_\tau,(e_\tau^c)^\dagger,N^\dagger$。解自由重线得 $N=aJ+bK+O(p^2)$，其中 $K=i\sigma^\mu\partial_\mu J^\dagger$、$a=-y/M$、$|b|=|y|/|M|^2$。局域展开的收敛域是各重线动量满足 $|q^2|<|M|^2$。对于前两种可见槽，零阶项 $a^2F(JJ)$ 落入 $\Delta L=+1$。所求项是 $2abF(JK)$。第三槽写成 $F=R_{\dot\alpha}N^{\dagger\dot\alpha}$，所求项是 $a^2a^*(R_{\dot\alpha}J^{\dagger\dot\alpha})(JJ)$。两式的外场组成各自可辨。此处按局域项的正典维数计数。

自由 Weyl 方程使 $K$ 只读到作用于 $H^\dagger$ 的导数。在复化动量空间，固定 $L_\tau^\dagger$ 的升指标点旋量 $v$，使弱缩并非零。可令 $p_{H^\dagger}v=k$ 取任一非零未加点方向，同时满足 $\det p_{H^\dagger}=\mu$。在首基向量为 $v$ 的定向基中，第一列为 $k$，第二列提供任意指定的行列式。每个种类的 Higgs 腿可取相同的极化与动量，玻色指派同号相加。固定非零弱极化 $h$ 后，两次读数抽取与 $J_0(h),J_1(h)$ 的外积。两条一次式独立，若可见槽是 $L_\tau$，两次外积的核是两条不同的线。若可见槽是 $(e_\tau^c)^\dagger$，它与 $J$ 的费米场标签独立。惰性共轭槽则用同一个非零外积 $J_0(h)\wedge J_1(h)$，并以两条独立的点旋量读取 $R$。遍历弱极化即可恢复输入中的单个旁观 Higgs 槽。

在反夸克与非 $\tau$ 反轻子的十一条旁观腿中，至少有六条同手征。取其中两条在该手征的旋量形成一组基，改变它们的另一手征旋量便能配平总动量，同时保留接触项读到的极化。这种基的选择占极化空间的稠密开集，足以检验多线性系数。同种费米腿取反对称极化。壳上且总动量为零的读数消去自由运动方程与总导数。两类替换的像有不同的 Higgs 枚数，自由商保留每种场的枚数，故两类秩相加。[Henning、Lu、Melia 与 Murayama，*Operator bases, S-matrices, and their partition functions*，§§5.1、5.4.4](https://arxiv.org/html/1706.08520v1#S5.SS1)

计数时用 $(y,w,r,l)$ 记录 $6Y$ 及弱、加点、未加点环面的两倍权。每色有三代字母 $(-1,\pm1,\pm1,0),(-4,0,0,\pm1),(2,0,0,\pm1)$，符号独立。记此字母表的外幂字符为 $E_k$。辅助 $U(3)$ 的色单态取 $\det^3$，用 Weyl 交错式给出 $E_3^3-2E_2E_3E_4+E_2^2E_5+E_1E_4^2-E_1E_3E_5$。再乘两味的 $L^\dagger,e^c$ 外幂、一个正 $\tau$ 槽与一个 Higgs 字符。其权分别为 $(3,\pm1,\pm1,0),(6,0,0,\pm1)$，以及 $(-3,\pm1,0,\pm1),(-6,0,\pm1,0),(0,0,\pm1,0)$ 和 $(\pm3,\pm1,0,0)$。取零超荷并对三个 $SU(2)$ 逐次取零权减二权。等价地，对三个因子各作一次《OMEGA 数学》§11.2–11.3 的 Haar 平均，将双重态迹 $\xi$ 映到 $\xi^2=4\kappa$。偶次迹矩是 Catalan 数，奇次由中心反演消去。冻结声明给出 Haar 恒等式，匹配秩来自本节的壳上推导。[矩递推](https://github.com/the-omega-institute/trureturing-books/blob/fe5816ea4b0dd98cdefb66e9a5cd841484820684/books/omega-math/zh/ch11-pi-free-haar-integration.md#thm-ch11-haar-kappa-moment-succ) · [偶次角色平均](https://github.com/the-omega-institute/trureturing-books/blob/fe5816ea4b0dd98cdefb66e9a5cd841484820684/books/omega-math/zh/ch11-pi-free-haar-integration.md#thm-ch11-haar-even-char-expectation)

按两枚非 $\tau$ 反轻子中 $e^c$ 的数目 $m$ 排列，表内各对依次为 $H,H^\dagger$。

| $m$ | $L_\tau$ | $(e_\tau^c)^\dagger$ | $N^\dagger$ |
| ---: | ---: | ---: | ---: |
| 0 | 4,360,734 / 1,977,315 | 2,015,820 / 605,115 | 3,060,210 / 2,015,820 |
| 1 | 5,903,472 / 4,033,800 | 3,205,512 / 1,476,240 | 3,205,512 / 3,205,512 |
| 2 | 1,571,949 / 1,571,949 | 1,001,790 / 687,114 | 687,114 / 1,001,790 |

三列总和是 $41{,}586{,}768$。相互作用方程的商、电弱真空中的匹配及主配分函数决定的系数仍需另行推导。

### 未知共同动量比例的四点反演 {#sec-ou-appa-bubble-gain-four}

沿用第 6.1 节零背景的一圈泡，精确平方质量为 $1-r,1+r$，局部项已固定，四条精确读数共用一个自由截距。四个名义动量平方 $1\le P_1<P_2<P_3<P_4\le3$ 对应的实际值为 $e^h P_i$。若 $|h|\le\delta$，实际值也须留在窗内，则可行比例区间是 $[-\delta,\delta]\cap[-\log P_1,\log(3/P_4)]$，记其端点为 $h_-,h_+$。两窗端同时入选时，区间缩为 $\{0\}$。以下以 $h=0$ 和固定严格正的权重 $(x_L^0,x_M^0,x_H^0)$ 生成参考读数，其中 $x_L^0=x_H^0=x_d$。所求误差是与这组读数相容的重层模方的最小最坏绝对误差。

令 $q=z(1-z)$、$U=1+Pq$。将三个泡列 $L,M,H$ 的扣零项吸收到截距中，它们便是 $\log(U+r\alpha)$ 的积分，其中 $\alpha=-1,2z-1,1$。取 $B_r=(L-H)/(2r)$、$T_r=(L+H-2M)/r^2$，并以 $A_r(h)$ 记列 $(1,M,B_r,T_r)$ 在实际点的评价矩阵。它的坐标为 $(\beta,S,b,v)$，其中 $S=x_L+x_M+x_H$、$b=r(x_L-x_H)$、$v=r^2(x_L+x_H)/2$。配对 $z$ 与 $1-z$ 后，$M,B_r,T_r$ 在 $r=0$ 附近均为偶解析函数。极限列是 $f=\int_0^1\log U\,dz$、$B_0=-I$、$T_0=4I'$，其中 $I=\int_0^1U^{-1}\,dz$。对数级数在任一 $|r|\le r_0<1$ 上一致收敛，有限阶动量导数也可逐项计算。

任意固定的四个互异正节点都使 $A_0(0)$ 可逆（手工推导）。函数 $1,f,I,4I'$ 线性无关。若在某个开区间有线性关系，解析性将它延至整个正轴。依次用 $f\to\infty$、$I\to0$、$|4I'|/I\le4/P$ 和 $I'<0$ 消去各系数。假设某个非平凡极限组合在四点取零。在每个相邻节点间取一个函数值非零的点，分别在它左右用中值定理得到符号相反的导数值。六个严格符号在小的正 $r$ 下保留，迫使导数至少有三个不同零点。若此时重列系数非零，第 6.1 节的重核残差谱界只容许两个零点。若重列系数为零，导数除以 $L'>0$ 后是严格递增的 $M'/L'$ 的仿射函数，至多有一个零点，或者导数恒为零。两种情形都与这六个严格符号矛盾。故矩阵的逆在 $(r,h)=(0,0)$ 附近解析。 [共同偏置模型的谱零点界](https://github.com/the-omega-institute/trureturing-books/issues/2649#issuecomment-7244637549)

把参考坐标记为 $\theta^0=(\beta^0,S_0,0,r^2x_d)^{\mathsf T}$，其中 $S_0=2x_d+x_M^0$。相容坐标满足 $A_r(h)\theta(h)=A_r(0)\theta^0$。记 $E=P\partial_P$，则 $Ef=1+B_0$。在 $h=0$ 微分一次得 $\theta'(0)=-S_0(1,0,1,0)^{\mathsf T}+O(r^2)$。微分两次并令 $r=0$，右端为 $S_0(2EB_0-E^2 f)=S_0 EB_0$。因此 $\theta''(0)$ 的极限等于 $S_0$ 乘以将 $EB_0$ 在四点用极限列插值的系数向量。记该向量的末分量为 $\gamma$。

若 $\delta=o(r)$，反解 $x_H=v/r^2-b/(2r)$ 得 $x_H'(h)=S_0/(2r)+O(1+\delta/r^2)$，三个权重的变化均为 $O(\delta/r+\delta^2/r^2)$。充分小的 $r$ 保证整个尺度区间的权重均正，且 $x_H$ 递增。重模方的锐误差因而为 $S_0(h_+-h_-)/(4r)+O((h_+-h_-)(1+\delta/r^2))$。仅选一个窗端时，固定布局的区间长度最终是 $\delta$，四点均严格内置时是 $2\delta$。

若 $\delta=\kappa r$，二阶比例项也会进入重模方。在 $h=kr$ 处，还原坐标后有

$$
\begin{aligned}
x_L(r,kr)&=x_d-S_0k/2+S_0\gamma k^2/2+O(r),\\
x_H(r,kr)&=x_d+S_0k/2+S_0\gamma k^2/2+O(r),\\
x_M(r,kr)&=x_M^0-S_0\gamma k^2+O(r).
\end{aligned}
$$

余项在固定有界 $k$ 区间上对 $k$ 的零至二阶导数一致为 $O(r)$。这是因为二元解析展开中，$b(r,kr)$ 有因子 $r$，$v(r,kr)$ 有因子 $r^2$，且带入上述导数后得到所列常数项。

例如取 $P=(11/10,7/5,12/5,29/10)$ 和参考权重 $(2,2,2)$。可由行列式之比求 $\gamma$，分子将 $A_0(0)$ 的末列换成 $EB_0$。沿用上节的 $F(x)$ 级数，并用 $EI=([1-x]-(1+x)I)/2$、$T_0=4EI/P$。取前 48 项，将尾项夹在零和 $x^{48}/[97(1-x)]$ 之间。逐项外包有符号的行列式乘积可得 $1.01664976<\gamma<1.01664978$。

两个对角权重的极限二次式处处为正。混合权重的极限 $2-6\gamma k^2$ 在 $\pm K$ 处简单过零，其中 $K=1/\sqrt{3\gamma}$。对每个固定 $\kappa$，两根及其间的非负区间随 $r$ 延续，端点位移为 $O(r)$。可行区间再与 $[-\kappa,\kappa]$ 相交。令 $t=\min(\kappa,K)$、$s=\min(t,1/(2\gamma))$、$g(k)=2+3k+3\gamma k^2$。$g$ 在 $[-t,t]$ 的最大值为 $g(t)$，最小值为 $g(-s)$。相容重模方的最大值和最小值各自与这两个值相差 $O(r)$，因而锐误差半宽为 $[g(t)-g(-s)]/2+O(r)$。取相容区间的中点达到半宽，两个极端候选共享精确读数，给出同一下界。半宽极限在 $\kappa\le1/(2\gamma)$ 时为 $3\kappa$，在 $\kappa\ge K\approx0.57260309$ 时饱和于约 $1.72776323$。

### 六点泡读数在两个质量端的最坏设置 {#sec-ou-appa-bubble-setting-box}

**手工推导。** 沿用[第 6.1 节](ch06-higgs-portals-and-electroweak-scale.md#sec-ou-ch06-s01)的零背景一圈泡。已知平方质量为 $a,2-a$，局部项已扣除，保留一个共同自由截距。原读数逐点噪声有界，锐界在严格正模方组附近取小噪声极限。记 $I=[1,3]$，$Q$ 为实际校准的六点。令 $d_S$ 为靶列 $g$ 到 $\operatorname{span}(1,f,h)$ 在 $S$ 上的一致距离。轻质量端取 $(f,h,g)=(\log P,\int\log(1+Pz/2),\int\log(1+Pq/2))$，其中 $q=z(1-z)$，积分均在 $[0,1]$。这是从轻列扣去 $\int\log q$、混合列分解 $2z+Pq=z[2+P(1-z)]$ 得到的，$\lvert\log q\rvert+\lvert\log z\rvert$ 可积。等质量端置 $r=1-a,\ U=1+Pq$，将 $(M,(M-L)/r,(L+H-2M)/r^2)$ 取极限，得到 $(\int\log U,\int U^{-1},-4\int qU^{-2})$。反射消去奇项，$(2z-1)^2-1=-4q$ 给二阶系数。$U\ge1$ 控制展开余项。两端各列及一阶动量导数在 $I$ 上一致收敛。三个固定点上可逆的干扰行约束最佳拟合系数，因此距离随这些极限收敛。重靶列的公共比例因子在相对放大率 $d_I/d_Q$ 中消去。

在两端的极限列上，任意三个有序干扰行的行列式均为正。轻端 $h'/f'=\int Pz/(2+Pz)$ 严格递增。等质量端置 $x=P/(P+4)$，则 $f=2(F(x)-1)$、$h=(1-x)F(x)$，其中 $F(x)=\sum_{n\ge0}x^n/(2n+1)$。两列正阶系数之比 $h_n/f_n=-1/(2n-1)$ 递增，导数比的商法则分子按 $i<j$ 配对后各项为正。任一极限残差 $g-c_0-c_1f-c_2h$ 的导数至多严格变号两次，否则其四个交替带号值会由一阶一致收敛传到正质量残差，违背谱零点界。由解析性和下文的名义正距离，四个不同点上不可能同时有零残差，否则四个零点之间会产生三次严格导数变号。 [共同偏置模型的谱零点界](https://github.com/the-omega-institute/trureturing-books/issues/2649#issuecomment-7244637549)

最优残差的饱和点带符号干扰行的凸包含零，否则沿严格分离方向小幅移动可降低最大误差。消去仿射依赖可只取四点，三点干扰行独立使这四点均必要。相应的归一化余子式权 $w$ 消去干扰列、符号交错且 $\sum|w_i|=1$。在四点子表 $D$ 上，令 $s_i=\operatorname{sgn}w_i$ 并定向使 $d_D=w\cdot g>0$。四点最优残差由 $g(P_i)-c_0-c_1 f(P_i)-c_2 h(P_i)=s_i d_D$ 求得。支撑论证给 $d_Q=\max_{D\subset Q,\ |D|=4}d_D$。公共比例为 $s>0$ 时，原读数权给出锐误差 $\sigma/(s d_Q)$。沿残差对应的系数向量双侧微扰严格正参考组，可以让两组共用处于信号中间的报告，得到同一下界。

**最小幅度与实际支撑。** 固定一个四点子表的三点，令试探残差 $E_T$ 在这三点取交错值 $s_i T$。当第四点为 $p$ 时，消去权给出 $d_D-T=|w_p|(s_pE_T(p)-T)$。对内点，令 $T$ 为其位置区间两端幅度的较小者。两个区间端点的 $s_pE_T$ 至少为 $T$，两个固定邻点取 $-T$。若区间内部跌破 $T$，四段割线斜率依次为正、负、正、负，迫使导数至少三次变号。若内部仅触及 $T$，解析性保证触点两侧任意近有大于 $T$ 的值，也迫使同样的变号。因此内点的最小幅度只在盒角。向窗端外移任一实际最外读点也会严格增大幅度。旧残差在三个相邻间隔已有交错斜率，用尽两次变号，向外移动时的带号值严格增大。新消去权作用于这条旧残差即给出严格增幅。可内移协议的最小幅度因此在两个最外读点都向内移满时取得。

设 $\delta=10^{-6}$。用第 6.1 节的名义六点，轻端指定下标 $(1,2,4,6)$，等质量端指定 $(1,3,5,6)$，从 1 开始计数。对每种协议，在指定支撑上取四个盒角的最小幅度 $b$。对其他十四个支撑，用各自名义等幅拟合的残差 $R_0$ 作为试探，在实际位置所得的幅度上界是 $d_{D_0}+\delta\max_{p\in D_0}|R_0'(p)|+\delta^2\|R_0''\|_\infty/2$。逐项微分积分给轻端的二阶界 $1/64+|c_1|+|c_2|/4$，等质量端为 $3/8+|c_1|/16+|c_2|/8$。下述有理计算中，$b$ 超过每个竞争上界至少 $2.29\times10^{-6}$（轻端）或 $1.69\times10^{-6}$（等质量端）。整个闭盒内因此只有指定支撑决定 $d_Q$。每行最小盒角唯一，其幅度与次小者之差均大于 $2.4\times10^{-18}$。最坏相对超额是 $d_I/b-1$，所有达到布局均允许其余两内点在各自的区间任取。

| 质量端 | 实际最外两点 | 达到最坏时支撑的内点 | 相对超额的严格区间 |
| --- | --- | --- | --- |
| 轻端 | $1,3$ | $1.35461065,2.33552063$ | $(4.58533723290,4.58533723291)\times10^{-12}$ |
| 等质量端 | $1,3$ | $1.41931669,2.41146628$ | $(4.21523726911,4.21523726912)\times10^{-12}$ |
| 轻端 | $1+\delta,3-\delta$ | $1.35460865,2.33552263$ | $(3.28762427404639,3.28762427404641)\times10^{-6}$ |
| 等质量端 | $1+\delta,3-\delta$ | $1.41931469,2.41146628$ | $(3.11225350893628,3.11225350893631)\times10^{-6}$ |

**有理区间复算。** 对任意精确有理点 $P$，把相应分母写成 $K(1-x t^j)$，其中 $x=1-1/K$。轻端混、重列取 $(K,j)=(1+P/2,1),(1+P/8,2)$。等质量端取 $(1+P/4,2)$。对数均值是 $\log K-\sum_{n\ge1}x^n/[n(jn+1)]$，反幂均值 $A_m$ 是 $K^{-m}\sum_{n\ge0}\binom{n+m-1}{m-1}x^n/(jn+1)$。前者取 $1\le n\le112$，用第 113 项除以 $1-x$ 夹尾。后者取 $0\le n<112$，用第 112 项除以 $1-x(112+m)/113$ 夹尾。用 $t=(b-1)/(b+1)$ 将 $\log b$ 展成 $2\sum_{n=0}^{111}t^{2n+1}/(2n+1)$，尾至多 $2t^{225}/[225(1-t^2)]$。原子区间向外舍入到 $10^{-52}$，后续运算用精确分数。轻端 $(f',h',g')=(1,1-A_1^{\rm mix},1-A_1^{\rm heavy})/P$。等质量端 $(h,g)=(A_1,-4(A_1-A_2)/P)$，$(f',h',g')=((1-A_1)/P,-(A_1-A_2)/P,8(A_1-2A_2+A_3)/P^2)$。用列 $(1,f,h,s_i)$ 的克莱姆法求每个名义支撑及指定角点的幅度。选取 $s=(-1,1,-1,1)$，计算所得幅度为正。

复算 $d_I$ 时用两组试探系数，分别以 $10^{32}$ 除以下整数。轻端是 $(-4597123565229900398075157064237,-3777555271502990487663818524344,58078086230846312504984098204434)$，等质量端是 $(179327294183304049009929671162344,-98789204436359065959365528289858,-244980778104860519457930607982833)$。从各名义支撑的两个内点起，在各自半径 $\delta$ 的区间验证残差导数异号，再各二分 47 次。以所得区间的中点和 $1,3$ 作四点拟合，把每个拟合系数区间的中点舍入到最近的 $10^{-52}$ 网格，再用新试探系数重复导数夹分。两处变号已达到上限，最大绝对残差在窗端或两夹区内取得。夹区上界取端点最大绝对值再加 $\|R''\|_\infty(u-l)^2/8$。取四处上界最大者为 $d_I$ 上界，取第二轮两个夹区中点与 $1,3$ 的四点幅度下端为下界。两端得到的 $d_I$ 区间宽度分别小于 $3.33\times10^{-29}$ 与 $3.20\times10^{-38}$。将该区间除以指定最小幅度区间并减一即得表中界。 [名义六点与试探系数](https://github.com/the-omega-institute/trureturing-books/issues/3105#issuecomment-7251723067) · [固定窗端的保守界](https://github.com/the-omega-institute/trureturing-books/issues/3105#issuecomment-7251785758)

这两种位置协议都要求回读实际位置。表中的放大率比值先在每组精确校准位置上取质量极限。正质量全窗的支撑切换及未知位置误差需要另行控制。

## A.4 本地复现环境、断言规程与标准核验命令 {#sec-ou-appa-reproducibility}

仓库中全部脚本按依赖分为两档：纯整数、有理数与组合证书仅需 **Python 3 标准库**；使用严格实复球算术（Arb）或精确有理矩阵（FLINT `fmpq_mat`）的证书需要 **`python-flint 0.9.0`**。少数多面体有限元探索与连续试探拟合脚本另使用 **`NumPy 2.x`**（其最终不等式仍由 `python-flint` 独立外包认证），八面体手征精确矩阵运算另使用 **`SymPy 1.14`**；`ShellProjection.lean` 使用 **Lean `v4.35.0`** 核验。

为确保跨平台复现无静默偏差，所有脚本遵循五条审计规程：

1. **快照或离线包一致**：通过固定提交 `ba0ac9539cdb641744054bf3a0398494f4cba1c8` 或离线压缩包 `ch39-omega-math-replay.zip` 获取完全一致的脚本与 JSON 参考输入；
2. **先探测、后严包**：凡使用 `NumPy` 搜寻试探解、极值点或系数向量的步骤，其最终不等式与符号判定均由 `python-flint` 的有向舍入球算术独立复核，不采信裸浮点输出；
3. **断言失败即中止**：每个证书脚本均内嵌严格 `assert` 校验，一旦区间重叠、惯性计数翻转或精确分式不相等，进程即刻抛出异常并以非零状态码退出；
4. **公理表显式打印**：重放 `ShellProjection.lean` 时，终端末尾的三条 `#print axioms` 输出须确认除 `Init` 内置定义外不引入任何经典公理；
5. **跨库分账留痕**：组织实验库 `the-omega-institute/trureturing-experiments` 的提交 `ba0ac9539cdb641744054bf3a0398494f4cba1c8` 作为本书第一版全部 `NUM` 证书的不可变基准，与 `trureturing@dev` 冻结声明独立核算。

可在本地通过以下命令检出固定快照并运行代表性核验：

```sh
# 1. 获取本书所钉组织实验库快照
git clone https://github.com/the-omega-institute/trureturing-experiments.git
cd trureturing-experiments
git checkout ba0ac9539cdb641744054bf3a0398494f4cba1c8

# 2. 准备 Python 复算环境（按需安装严格区间与符号依赖）
python3 -m pip install "python-flint==0.9.0" "numpy>=2,<3" "sympy==1.14.*"

# 3. 进入复算目录，运行纯标准库精确证书（零浮点误差，失败即触发异常）
cd experiments/ch39-omega-research/replay
python3 ch39-native-hypercharge-filter.py
python3 ch39-heldout-schur-threshold.py
python3 ch39-baryon-triality-operator-floor.py

# 4. 运行 python-flint (Arb / fmpq_mat) 严格区间与有理矩阵证书
python3 ch39-shared-clock-checks.py
python3 ch39-fixed-vacuum-weight-dimension.py
python3 ch39-three-clock-minimal-memory.py

# 5. 独立重放平方半径 17 九点壳的 Lean 4 纯整数压缩证书
lean +leanprover/lean4:v4.35.0 ShellProjection.lean
```

### 同一场律下的 Wilson 谱矩 {#sec-ou-appa-wilson-representation-moments}

**手工推导与精确计算。** 取固定格距、边长 $L\ge16$ 的无扭周期盒。Wilson 核的第五步取前四步有序输运的逆。定义 $M_k^{(R)}=\mathbb E[\operatorname{Tr}H_R^k]/(4\dim R\,L^4)$，并写 $\Delta M_k=M_k^{(\bar{\mathbf 5})}-M_k^{(\wedge^2\mathbf 5)}$。前三阶以及第零阶的归一迹与表示无关。第四阶留下十类有序方向对 $a<b$ 的基本闭圈 $W_{y,ab}$。自旋迹与起点及取向计数给每类同一系数 $-29/50$，乘以格点平均的 $\mathbb E\operatorname{Re}\bigl(\chi_{\bar{\mathbf 5}}(W)/5-\chi_{\wedge^2\mathbf 5}(W)/10\bigr)$。原 Freudenthal–Kuhn 三角面权保留所有几何对角链作为独立的 Haar 积分变量，包括体对角链。逐边乘以中心元要求每条局部链上的总荷模五为零。六种纯坐标方格的二次插入各由沿实际对角拼接的两张三角给出。另四种围线的二次插入为零。条件 Haar 积分用 Schur 正交计算非零主项，再用逐边的 $L^2$ 界控制十类圈的高阶项。上下界对外链条件一致，因而允许空间任意排列的逐面强度 $s_j=(\gamma_j^2+1/4)^{-1}$。若所有面选同一个零点，则第 18 至 3200 个都有 $\Delta M_4<-0.0028s_j^2$。[模五求和、零点区间与精确重放](https://github.com/the-omega-institute/trureturing-books/issues/3103#issuecomment-7252037723)

取 $m=139/40$，把两个因子 $\det(H_R^2+\mu_R^2 I)$ 同乘到原场律。固定局部围线附近的 $k$ 条基本坐标键之外的链。改变这些键时，$H_R^2$ 改变量的秩至多 $32k\dim R$。在 $H_R^2$ 的谱区间 $[0,36]$ 上，令 $x=\mu_R^{-2}$。海权对数的一阶迹场无关，二阶项由上述闭圈迹给出。余项 $\log(1+xz)-xz+(xz)^2/2$ 单调，取值宽度至多 $(36x)^3/3$。有限秩交错给出其迹的局部振幅界。对数权振幅为 $A$ 的条件重加权把总变差改变量压在 $\tanh(A/4)$ 内。将这一估计施于十类圈的条件期望，就得到第七章两个调节量各至少 $300000$ 时的第四矩界。[正海条件比较与有限秩计数](https://github.com/the-omega-institute/trureturing-books/issues/3103#issuecomment-7252097995)

也可令 $\kappa=0$、各面同用强度 $s>0$，并取 $\mu_5^{-2}=s$、$\mu_{10}^{-2}=\alpha_{10}s$。对纯坐标方格 $12,23,34$，两张三角都用方格最小顶点作基点。对 $13,14,24$，经过较小轴第一步的三角改用该步终点，另一张仍用最小顶点。其余三角保留最小顶点约定。共有基点与分开基点的 Schur 配对分别贡献 $c_A=18/625$ 与 $c_B=448/15625$。每类闭圈的海项都贡献 $b=(29/25)(1/10-\alpha_{10}^2/20)$。第四矩差的 $s^2$ 系数为 $-(29/50)(3c_A+3c_B+10b)$，在 $\alpha_{10}=1$ 与 $2$ 时严格异号。展开在局部链上进行，三阶余量对盒长一致，故对充分小的 $s$，每个 $L\ge16$ 的盒都有 $1<\alpha_{10}<2$ 的精确第四矩相等点。沿任一这样的选择，$s\downarrow0$ 时有

$$
\alpha_{10}^2\longrightarrow\frac{41638}{18125},\qquad
\frac{\Delta M_5}{s^2}\longrightarrow\frac{3\sqrt5}{50000}.
$$

在 $\kappa=0$ 的二次项中，五阶自旋迹在 $12,23,34,45,15$ 五类围线上各给 $5\sqrt5/16$。其中三个纯坐标对恰好共享三角基点。第五阶的系数因此为 $(5\sqrt5/16)(3c_A+5b)$，在第四矩相等时趋于 $(5\sqrt5/16)\,3(c_A-c_B)/2$。[面基点、Clifford 迹与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/3103#issuecomment-7252097995)

保持这组基点、质量及闭合输运，恢复 $0\le\kappa\le1/8$。长度为 $\ell$ 的海圈项在弱边积分后多出因子 $1+(\kappa/24)^\ell$，来自伴随表示的正交关系。用 $\Delta M_5+\frac{125\sqrt5}{464}\Delta M_4$ 消去第四矩中的共同贡献，再按围线合并系数。自旋系数在 $\mathbb Q(\sqrt5)$ 中用《OMEGA MATH》§12.1 的有理数对精确计算。对条件积分的三次项，逐边要求总中心荷模五为零。三面插入因而全部消失，面海插入和六步海圈只留下能抵消观测围线中心荷的项。更高阶的海对数余项用变动跳块端点上的有限秩估计控制，因而误差界与盒长无关。上述条件积分给第四矩和消元组合的三次余项界 $50101s^3$ 与 $104686s^3$。[基点、弱边与有理余项](https://github.com/the-omega-institute/trureturing-books/issues/3103#issuecomment-7252962027)

要在原归档强度下定量分辨五阶，先把观测圈与四张不同三角的边合并计数。若任何一边只出现一次，则相对于中心不变的单边底律，该项积分为零。即使这条边位于局部积分区域之外，它的条件边际仍是全单边条件律的混合，故可用同一个单边总变差界控制替换误差。独立按递归覆盖和两对并集计数，在二十八类观测圈上得到相同结果。分离纯四面项与一面乘三阶海项的四阶部分后，再按真实相交圈对数控制调节导数。在 $0<s\le2.006\times10^{-7}$、$\alpha_{10}\in[1,2]$ 上，得到

$$
\partial_{\alpha_{10}}\Delta M_4>0.11584\,\alpha_{10}s^2 .
$$

记 $s_n=(\gamma_n^2+1/4)^{-1}$。两个充分高度 $2232.535207728097\ldots$ 和 $2465.567167760120\ldots$ 的下方分别计得 $1732$ 和 $1952$ 枚正零点。对每个 $0\le\kappa\le1/8$ 和 $L\ge16$ 的无扭周期盒，从第 $1733$ 枚起，第四矩在 $(1.513,1.518)$ 有唯一调节根，且根上的 $\Delta M_5>0$。从第 $1953$ 枚起更有 $\Delta M_5>s_n^2/20000$。两起点单独的差值下界分别为 $4.5102\times10^{-21}$ 和 $1.3542\times10^{-18}$。由于界对盒长一致，固定 $s_n,\kappa$ 后可沿盒长序列取调节比与均匀取根场律的共同收敛子序列。各矩是有界局部读数，第四矩等值和统一的第五矩正差传到该极限。实际最早分离的零点编号仍开放。沿 $s_n\downarrow0$ 的构造，两海调节量都增大。[逐边中心平均、调节导数与零点计数](https://github.com/the-omega-institute/trureturing-books/issues/3103#issuecomment-7254281868)

取同一面强度 $s=s_n$，其中 $n\ge1733$。几何链以独立弱 Haar 律为底，每条链至多接 $14$ 张三角。令 $C_{ij}$（$i\ne j$）为同时触及链 $i,j$ 的各项对数势的一致范数之和，$C_{ii}=0$。改变链 $j$ 后，链 $i$ 的条件对数权变化的振幅至多 $4C_{ij}$。沿对数权插值，事件概率的导数是指标函数与对数权差的协方差，绝对值至多为振幅的四分之一。因此 $C_{ij}$ 控制条件律的总变差改变。去掉与场无关的项后，正海对数中长度 $2r$ 的闭词（$r\ge2$）至多用到 $8r$ 条基本链，链基址的最大范数跨度至多 $r$。驻点自旋块范数为 $61/40$，另十个跳块的范数至多一，所以可用 $12^{2r}$ 控制长度 $2r$ 的范数积之和。原五步闭合输运计入这个链支撑。[逐词与影响矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/3103#issuecomment-7253571509)

用链基址的最大范数距离 $d(i,j)$ 作权。以 $S$ 为 $s$ 的上界，令 $a=32S/(1-32S)$、$q_5=144WS$、$q_{10}=288WS$，并令 $d_5=5$、$d_{10}=10$。由三角和海闭词的几何级数，

$$
\sup_i\sum_j C_{ij}W^{d(i,j)}
\le c(W)=28Wa+\sum_{R\in\{5,10\}}64d_R\frac{q_R^2(2-q_R)}{(1-q_R)^2}.
$$

取 $S=2.006\times10^{-7}$，覆盖从第 $1733$ 枚起的全部强度。复算给出 $c(1)<0.000185$、$c(256)<0.367726$。局部条件比较按 $I+C+C^2+\cdots$ 传播边界变化，故同一组参数下无限体积 Gibbs 态唯一且平移遍历。闭词尾部逐边一致可和，所以周期盒的极限满足该条件律，参数沿序列收敛时亦然。单键条件 Haar 密度大于 $0.87484$，满足正文的谱支撑条件。对一份典型链场，遍历定理把每个有界局部矩变成以原点为中心、边长均趋无穷的长方盒空间平均。若用盒内压缩算子的特征值计数，固定阶矩的边界误差只占趋零的体积分数。Wilson 核的算子范数一致有界，因此这些矩确定归一积分态密度。[唯一态、遍历平均与谱支撑](https://github.com/the-omega-institute/trureturing-books/issues/3103#issuecomment-7253571509)

对每枚固定零点，有限盒在四矩根处的第五矩正余量传到无限体积。把前述正斜率界在两参数之间积分，所得严格增量下界亦传到极限，给出唯一的无限体积四阶根。[整个强度窗的有理数证书](https://github.com/the-omega-institute/trureturing-books/issues/3103#issuecomment-7257882074)

归档第 $3200$ 枚处，取更小的上界 $S=71834322/10^{15}$。此时 $c(1024)<0.732117$，且全窗组合下界 $\Delta M_5+(125\sqrt5/464)\Delta M_4>3.56949\times10^{-19}$ 传到极限。比较两个周期盒时，先在二者的共同内部立方体保留同一组完整相互作用，再用 $W=1024$ 的条件比较控制删去的远处闭词。若 $L,L'\ge64$，用较短边长给出的距离界，再除以 $0.10958s^2$ 的保守斜率下界，可得 $|\alpha_L-\alpha_{L'}|<6.693\times10^{-74}$。一盒取无限体积时同样成立。此处固定格距，两海权均为正，手征行列式的相位仍需另行确定。[组合下界](https://github.com/the-omega-institute/trureturing-books/issues/3103#issuecomment-7253049995) · [根差与距离加权复算](https://github.com/the-omega-institute/trureturing-books/issues/3103#issuecomment-7253644308)

**周期接缝的五阶矩增量。** <span id="sec-ou-appa-wilson-parity-seam"></span> 取第 $3199$、$3200$ 枚零点的面强度 $S>T$，写 $h=(S-T)/2$。用方格锚点的第一坐标 $x_1\in\{0,\ldots,L-1\}$ 标记各层。普通层中，每类第一张三角在 $x_1$ 偶数时取 $S$，奇数时取 $T$。布局 $P$ 的第二张三角在坐标对 $12,23,34$ 上与第一张同相，在 $13,14,24$ 上反相。布局 $Q$ 交换第二张三角的两组相位。偶盒全用普通层规则，奇盒只在 $x_1=L-1$ 把两布局每类的有序面强度改为 $(S,T)$。其余三角强度固定为 $S$，基点按所引布局规定。两布局在同一盒逐有序面型的强度边际相同。令第一海 $\mu_5^{-2}=S$，第二海 $\mu_{10}^{-2}=\alpha S$。两布局各取 $[37/25,31/20]$ 中唯一的四阶等值根，并在该根上以 $G_L=\Delta M_5(P)-\Delta M_5(Q)$ 比较。对固定格距、无扭周期盒、探针与海的 Wilson 质量 $139/40$、原闭合第五步和 $0\le\kappa\le1/8$，所有奇数 $L\ge17$ 满足

$$
3.519452\times10^{-23}\le L(G_{L+1}-G_L)\le3.526180\times10^{-23}.
$$

以 $F=\Delta M_4$ 和 $C=\Delta M_5/\sqrt5+(125/464)F$ 计沿根变化。若 $S_O$ 表示固定调节比下读数 $O$ 对接缝比例的导数，沿根的 $C$ 导数是 $S_C-C_\alpha S_F/F_\alpha$。用《OMEGA MATH》的截断乘积与商计算该系数，再用二阶界控制奇盒割线。长度至多十六的周期闭词在每个轴上都不能绕行，因此可将两种标记跳步后的余词按整数位移精确计数。长度十八起允许绕行，统一用几何范数尾处理。沿根有 $\Delta M_5=\sqrt5 C$。以下归一系数和误差均已乘 $\sqrt5$ 并除以 $h^2$。接缝极限系数在 $[0.120473969,0.120486549]$ 内。 取距离权 $11000$，影响行和小于 $0.846925550$。除以 $h^2$ 后，空间比较和根割线的误差分别至多 $1.278811\times10^{-6}$ 和 $1.07450618\times10^{-4}$，两界均在 $L=17$ 处最大。[布局、定向余量与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3103#issuecomment-7258409620) · [有序面标签、原矩单位与外舍入](https://github.com/the-omega-institute/trureturing-books/issues/3103#issuecomment-7258665737)

### A.4.1 粗糙 Wilson 核的闭质量窗与扭角复算 {#sec-ou-appa-rough-bloch-replay}

第七章 §7.3.1 的 A、B、C 采用固定脚本的 `fields`，其四条链由 `field` 构造。下表给出原周期盒按表示所用的全部闭质量窗及其整盒指数。任一质量矩形由同一参照场的两种表示窗作直积，中心荷按两指数加权计算。

| 参照场 | 共轭基本表示 $\bar{\mathbf{5}}$ | 外平方表示 $\mathbf{10}$ |
| :--- | :--- | :--- |
| A | $[3.4540,3.5000]$：$0$ | $[3.4540,3.4740]$：$-1$，$[3.4745,3.4818]$：$-2$，$[3.4823,3.5000]$：$-3$ |
| B | $[3.4540,3.4700]$：$1$ | $[3.4740,3.4745]$：$10$，$[3.4818,3.4823]$：$11$ |
| C | $[3.4700,3.5000]$：$5$ | $[3.4740,3.4823]$：$3$ |

在两份固定源码所在目录将下面代码保存为 `ch07-closed-box-replay.py`，使用 Python 3 和 `python-flint 0.8.0` 执行。程序读取 `fields`、`stencil` 和 `positive_roots`，逐纤维在正负切值数根。切值为半个质量子窗宽加链扰动预算，所以每个成功的切值检验覆盖整个闭子窗。程序还检查 A 共轭基本表示的细格惯性以及中心质量的两个整盒端点。[`ch39-uniform-center-obstruction.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-uniform-center-obstruction.py) · [`ch39-rough-overlap-index.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-rough-overlap-index.py)

```python
from itertools import product
from pathlib import Path
from runpy import run_path

from flint import acb, arb, arb_poly, ctx

model = run_path(str(Path(__file__).with_name("ch39-uniform-center-obstruction.py")))
base = model["base"]
ctx.prec = 320
model["check_cover"]()
m0 = arb(139) / 40
coordinates = list(product(range(0, 10, 2), repeat=4))
phase = [acb(0, arb.pi() * k / 5).exp() for k in range(10)]

def fiber(values):
    zero, forward = base["stencil"](values)
    phased = [[coefficient * z for z in phase] for coefficient in forward]

    def at(momentum):
        powers = (*momentum, -sum(momentum) % 10)
        terms = [row[k] for row, k in zip(phased, powers)]
        hopping = sum(terms[1:], terms[0])
        return zero + hopping + base["adjoint"](hopping)

    return at, zero * (arb(40) / 61)

def index_with_gap(matrix, cut):
    polynomial = arb_poly([c.real for c in matrix.charpoly().coeffs()])
    try:
        above = base["positive_roots"](polynomial, cut)
        below = base["positive_roots"](polynomial, -cut)
    except AssertionError:
        return None
    if above == below:
        return matrix.nrows() // 2 - above
    return None

def cover(matrix, chirality, low, high, gap, depth=0):
    middle = (low + high) / 2
    index = index_with_gap(matrix - chirality * (middle - m0),
                           gap + (high - low) / 2)
    if index is not None:
        return index
    assert depth < 30, (low, high, gap)
    left = cover(matrix, chirality, low, middle, gap, depth + 1)
    assert left == cover(matrix, chirality, middle, high, gap, depth + 1)
    return left

for name, (rows, exponents, fundamental, exterior) in model["fields"].items():
    transport = base["field"](rows, exponents)
    for represent, windows, factor in (
        (lambda u: u.conjugate(), fundamental, 8),
        (base["wedge"], exterior, 16),
    ):
        at, chirality = fiber([represent(u) for u in transport])
        matrices = [at(momentum) for momentum in coordinates]
        for low, high, expected in windows:
            lo, hi = arb(low) / 10000, arb(high) / 10000
            indices = [cover(h, chirality, lo, hi, arb(factor) / 2**20) for h in matrices]
            assert sum(indices) == expected
            if name == "A" and factor == 8:
                assert set(indices) == {0}
                assert cover(at((0, 2, 9, 2)), chirality, lo, hi, arb(0)) == -1
            print(name, factor, low, high, expected, flush=True)
        if name == "A" and factor == 8:
            for shift, denominator, expected in ((0, 250, 0), (1, 200, -1)):
                indices = [index_with_gap(at((p[0] + shift, *p[1:])), arb(1) / denominator)
                           for p in coordinates]
                assert all(index is not None for index in indices)
                assert sum(indices) == expected
                print("twist", shift, denominator, expected, flush=True)
```

#### 非负 Wilson 海的近零谱重 {#sec-ou-appa-positive-wilson-window}

**手工推导。** 沿用[第七章的闭合五步 Wilson 核](ch07-chiral-three-generations.md#sec-ch07-rough-measure)，令 $m=139/40$，并假定周期盒底律的单键全条件 Haar 密度至少为 $1/100$。以 $P_\mu=\prod_{R\in\{\bar{\mathbf 5},\,\wedge^2\mathbf 5\}}\det(H_R^2+\mu_R^2 I)$ 重加权，其中各 $\mu_R\ge 0$ 可随盒长变化。平凡链上，每个周期动量的 Wilson 标量部非零，否则 $2(5-m)=61/20$ 将是五项单位根及其逆的和，因而是代数整数。两个核在该场均可逆，底律又给该场的开邻域正概率，故重加权可归一化。

对 $0<\varepsilon\le 1/2$，取 $n=\lceil 32/\varepsilon\rceil-1$、$b=n+2$、$\delta=\varepsilon/64$、$D=128$、$M=\binom{850}{50}$。令 $q(\delta)=(\delta/5)^{50}/[100M(2D+1)^4(128D/\delta)^{8D}]$。当周期盒边长 $L\ge b$ 时，两个表示分别取 $d_{\bar{\mathbf5}}=8$ 与 $d_{\wedge^2\mathbf5}=24$，满足

$$
L^{-4}\,\mathbb E_{P_\mu}\operatorname{Tr}\mathbf 1_{(-\varepsilon,\varepsilon)}(H_R)
\ge d_R\frac{q(\delta)^{16n^4}}{(2b)^4}.
$$

取前四条常值链为 $A_0,A_0,B_0,B_0$。两种反射的首块为 $\left(\begin{smallmatrix}c&\pm s\\ \pm s&-c\end{smallmatrix}\right)$、尾块为 $\operatorname{diag}(-1,1,1)$，且 $c=21/160$、$s=\sqrt{25159}/160$。第五步为单位。动量角点满足 $\epsilon_j=e^{ip_j}\in\{1,-1\}$。令 $a=\epsilon_1+\epsilon_2$、$b'=\epsilon_3+\epsilon_4$ 和 $\eta=\prod_{j=1}^4\epsilon_j$。动能项抵消，首颜色块的零模条件为

$$
(244-160\eta)^2=441(a+b')^2+25159(a-b')^2.
$$

外平方中首块与第三颜色轴的乘积将两条反射同时变号，零模条件仍是这条平方等式。另外的标量块有整数输运和，无法取非整数 $5-m-\eta$。枚举十六组符号，只有全正和全负满足等式。全正时的零色子空间在共轭基本中由 $e_1$ 张成，在外平方中由 $e_1\wedge e_4,e_1\wedge e_5,e_2\wedge e_3$ 张成。全负时交换 $e_1,e_2$。每条零色线都配四个自旋，所以奇盒允许的周期动量角点贡献 $(4,12)$ 个零模，偶盒角点贡献 $(8,24)$ 个。

把两种角点的颜色子空间分别记作 $E_+$、$E_-$。乘以边长 $n$ 的同一个四维乘积正弦窗 $w$，试探态为 $w(x)(v_++(-1)^{x_1+x_2+x_3+x_4}v_-)$，其中 $v_\pm\in\mathbb C^4\otimes E_\pm$。一格边缘留空使奇盒内也可使用交错相位。两色空间正交，各方向的链把它们送到正交的像空间，自旋移位系数不混合颜色。在每个方向上，两分量的残差平方相加，轴向窗差给出 $\pi/(n+1)$，四轴对角窗差给出 $2\pi/(n+1)$。因此原来的 $6\pi/(n+1)$ 残差界对整个试探空间成立。若涉及的基本链都在参照链的 $\delta$ 开球内，外平方的链距至多 $2\delta$，闭合对角积的链距按四段相加。两个表示的整个试探空间都有相对残差界 $r=6\pi/(n+1)+16\delta\le47\varepsilon/56$。

正海因子给每条基本链的任意 $\delta$ 开球统一的条件概率下界 $q(\delta)$。固定其余链后，该键只影响一个轴移和一个闭合对角移。计入伴随，四个有向项各占四个自旋分量。依行列式的列多线性，$P_\mu$ 在该键的五十个实矩阵坐标中次数至多 $2(16\cdot5+2\cdot16\cdot10)=800$。次数至多 $800$ 的限制多项式空间在左平移下封闭，维数至多 $M$。正交投影核的对角由平移不变性为常数，因而 $\sup P_\mu\le M\int P_\mu\,\mathrm d\mathrm{Haar}$。另一方面，沿 $\operatorname{diag}(e^{it},e^{-it},1,1,1)$ 的任意共轭子群，两表示的正、负权空间各有维数 $1$、$3$，故两个 Laurent 方向的次数均至多 $D=2\cdot16(1+3)$。任意相对群元可分成四个同一特征基下的这种子群元。四次短弧 Lagrange 插值将全群积分与球内积分比较，每次系数绝对值和至多 $(2D+1)(128D/\delta)^{2D}$，再用 Haar 的双边不变性在半径 $\delta/2$ 的球内平均。该半径的 Haar 体积至少为 $(\delta/5)^{50}$，由五十维矩阵范数球装填得到。结合底律的密度下界即得 $q(\delta)$，海条件分母为零的纤维在重加权边缘律下为零测。[短弧插值、活动链图与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/3103#issuecomment-7251401789)

同一试探空间共用至多 $16n^4$ 条基本链，每个支撑点至多用八个轴向单键和两条各含四键的对角路径。依次取条件期望，试探块成功的概率至少为 $q(\delta)^{16n^4}$。在周期盒内铺 $\lfloor L/b\rfloor^4$ 个不交块，成功块上的试探态及其核像均有互不相交的支撑。由 $H_R^2$ 的极小极大原理，每个成功块贡献至少 $d_R$ 个落入 $[-r,r]$ 的本征值，再取期望并用 $\lfloor L/b\rfloor/L\ge 1/(2b)$。在格点中均匀取根后，根谱测度的各阶矩是有界局部链函数的期望，局部弱收敛时这些矩收敛，且谱位于同一紧区间。对闭窗 $[-r,r]$ 应用弱收敛的闭集上极限不等式，再把它嵌入开窗，即得极限的同一下界。迹按每格点计，按每内部态计时还须除以 $4\dim R$。

### A.4.2 合流真空积分的输运系数 {#sec-ou-appa-vacuum-confluent-transport}

沿用[第 11 章的实权正谱](ch11-induced-gravity-and-dark-energy.md#sec-ch11-four-layer-hits)，取零裸真空项和共同已知总权，将两谱及读数同除以总权。固定中心逆截止 $u>0$、质量带 $[0,Z]$ 和参考概率谱 $\mu=\sum_i p_i\delta_{s_i}$，其中 $p_i>0$，$s_i$ 互异。记 $I$ 为内层的指标集，假定 $I$ 非空。令 $r=2d-e-1$，$d$ 和 $e$ 分别是总层数及占据的端点数。以下的 $W_1$ 以平方质量 $z=m^2/M_P^2$ 为距离。

在 $u+a_jh$ 的 $r+1$ 个原始读数各有绝对误差上限 $\varepsilon$，偏移满足 $0=a_0<\cdots<a_r$。定义 $c_{kj}=\prod_{0\le l\le k,\,l\ne j}(a_j-a_l)^{-1}$、$b_{k,h}=h^{-k}\sum_{j\le k}c_{kj}B(u+a_jh,\cdot)$ 和 $\tau=\varepsilon/h^r$。插值多项式最高项消去所有低次幂，故 $b_{k,h}\to b_k=\partial_u^k B(u,\cdot)/k!$，误差为 $O(h)$。这项射流展开在全带上对函数及质量一阶导数一致，在正内层附近也对二阶导数一致。对 $k\ge1$，所需的 $u$ 导数由 $\partial_u B=-u^{-3}e^{-uz}$ 给出。对于 $B$ 自身，$B_z(u,0)=-1/u$ 由积分收敛得到。设 $\Delta f=\int f\,d(\nu-\mu)$，则 $|\Delta b_{k,h}|\le \tau h^{r-k}\sum_j|c_{kj}|$。

用 $1,b_0,\ldots,b_{r-1}$ 在全部参考层插值 $b_r$ 的值，并在内层插值一阶导数。可逆性来自计重零点界。对 $g\in\operatorname{span}(1,b_0,\ldots,b_m)$ 和 $m\ge1$，$e^{uz}g'(z)$ 是次数至多 $m-1$ 的多项式加上 $J(z)=\int_u^\infty t^{-2}e^{-(t-u)z}\,dt$ 的倍数。$J$ 连续至零质量端，其 $m$ 阶导数在 $z>0$ 严格定号。Rolle 定理给出 $g'$ 至多 $m$ 个零点，正内点计重，端点至多计一次。若 $J$ 的系数为零，则直接数多项式的根，常函数单独处理。$m=0$ 用 $B_z<0$。所以非零 $g$ 至多有 $m+1$ 个零点，计数规则相同。低阶插值有 $r+1$ 个条件，超过低阶空间的齐次零点上限 $r$。全阶插值余差恰好达到零点上限 $r+1$。其内层是严格双零，端点的向内一阶导数非零，否则在 Rolle 推出的 $r$ 个内部导数零点以外还会有一个端点导数零点。取余差的符号 $\sigma$ 使所得 $q_0$ 在参考支集外严格为正。令 $\kappa_i=q_0''(s_i)>0$（$i\in I$）。同样插值 $b_{k,h}$ 得 $q_h$，小 $h$ 下由矩阵逆的连续性保留上述局部线性和二次控制。

设 $L=\sum_j|c_{rj}|$。低阶除差的误差至多为 $O(h\tau)$，故 $\int q_h\,d\nu\le (L+O(h))\tau$。把质量归集到最近参考层。用低阶空间插值各层指标函数，并将内层导数设为零。所得函数与最近层指标之差受 $q_h$ 的常数倍控制，所以各归集权重偏离 $p_i$ 至多 $O(\tau)$。远离参考层的输运和端点附近的输运均为 $O(\tau)$。给定充分小的 $\eta>0$，先缩小各内层邻域，再取充分小的 $h$，就有 $q_h(z)\ge(\kappa_i-\eta)(z-s_i)^2/2$。加权柯西–施瓦茨给出内层的总位移至多为 $\sqrt{2(L+O(h))\tau\sum_{i\in I}(p_i+O(\tau))/(\kappa_i-\eta)}$。修正归集权重的代价为 $O(\tau)$。取上极限后令 $\eta\downarrow0$，得到系数上界。

为达到上界，让端点保持原位，在内层 $i$ 把权重等分到 $s_i+\eta_i\pm\sqrt T/\kappa_i$，同时允许所有层的权重微调并保持总和一。先以共同平方半宽参数 $T$ 写出两点读数的对称平均，它在 $T=0$ 有解析延拓。低阶矩对 $d-1$ 个自由权重和 $d-e$ 个内层中心的雅可比由低阶插值矩阵的转置给出，乘上内层的正权重并消去常数行，故可逆。末行取 $\Delta q_h$，其对这些变量的一阶导数为零，对 $T$ 的导数趋于 $A=\sum_{i\in I}p_i/(2\kappa_i)>0$。带参数隐函数定理给出一组真实谱，同时实现各原始误差 $\sigma\varepsilon\operatorname{sgn}(c_{rj})$。解有 $T=(L/A+O(h+\tau))\tau$，各权重和中心的改变量为 $O(\tau)$。小 $\tau>0$ 下两侧分裂点跨越参考层且留在带内。最近层距离给出每个运输计划的代价下界，修正归集权重只加 $O(\tau)$。于是

$$
\sup_\nu W_1(\nu,\mu)\sim C\sqrt{\tau},\qquad
C=\left(2L\sum_{i\in I}\frac{p_i}{\kappa_i}\right)^{1/2}.
$$

候选谱 $\nu$ 也是同一质量带 $[0,Z]$ 上的 Borel 概率测度。若 $\tau$ 沿某子列有正下界，选一个更小且固定的 $\tau_*>0$ 代入同一局部构造。误差 $\tau_* h^r$ 在预算内，谱的输运距离在子列上保持正下界。由此得到任意 $h,\varepsilon\to0$ 时恢复的充要门槛。上述局部解析步骤只移动正内层，允许端点 $0$ 的 $B$ 缺少二阶质量导数。

**增加读数后的误差门槛（手工推导）。** 取固定偏移 $0=a_0<\cdots<a_m$，$m\ge r$，仍以同一参考谱为中心逐项限制原始读数误差。记 $C_q$ 为首一 $q$ 次多项式在全组偏移上的最小最大绝对值。对 $0\le q\le r$，

$$
C_q=\max_{\substack{J\subset\{0,\ldots,m\}\\ |J|=q+1}}
\left(\sum_{j\in J}\prod_{\substack{i\in J\\i\ne j}}|a_j-a_i|^{-1}\right)^{-1}.
$$

最高项的 Lagrange 权重给出每个子集的下界。最优多项式须有 $q+1$ 个交替达到最大绝对值的点。否则在相邻异号组之间各放一个根，减去一个充分小、与活跃值同号的低次多项式即可降低最大值。在交替点上，最高项权重也交替，所示下界取等。

若 $\varepsilon_h/h^q\to\lambda\in(0,\infty)$，可行谱的 $W_1$ Hausdorff 极限由 $\Delta b_k=0$（$k<q$）和 $|\Delta b_q|\le\lambda/C_q$ 给出。若 $q<r$ 且 $h^{q+1}\ll\varepsilon_h\ll h^q$，极限恰为匹配至 $b_q$ 的全部谱，其中 $\ll$ 表示前者与后者之比趋于零。第 $q$ 阶截断射流在 $a_jh$ 求值，除以 $h^q$ 后的系数为 $h^{k-q}\Delta b_k$，余项统一为 $O(h)$。任取 $q+1$ 个偏移插值，控制全部系数。低阶矩的参考值在其凸包内部，因为支撑超平面会给出一个在参考层计重至少 $r+1$ 次为零的非负低阶函数。为达到极限带内一点，先混入少量参考谱获得严格误差裕量，再用该内点性质混入一份带 $q+1$ 个预留正权点的低阶矩匹配谱。利用这些权重作 $O(h)$ 修正，使低阶系数趋于 $\Delta b_q$ 乘最优首一式的相应系数。质量带的紧性将逐谱逼近提升为集合收敛。$q=0$ 只需混入参考谱，故绝对误差有正极限时，零阶矩也只有一个容差带。

末阶 $q=r$ 的容差在 $\lambda=C_rM$ 起覆盖整个低阶匹配纤维，其中 $M$ 是纤维上 $|\Delta b_r|$ 的最大值。非负插值余差使末阶差同号。最大端的支撑超平面给出另一非负余差，其零点计数恰为 $r+1$。计数更少时，用低阶空间在这些零点插值一个非负函数，与低阶矩的内点性矛盾。相同端点配置的两份饱和谱合计至多 $r+1$ 个节点，低阶矩可唯一确定其权重。因此最大端由唯一一份取参考谱互补端点配置的谱达到。 [支集节点计数与正权实现的推导](https://github.com/the-omega-institute/trureturing-books/issues/1689#issuecomment-7269300468)

当 $\tau=\varepsilon_h/h^r\to0$，输运首项仍由上式给出，此时取 $L=1/C_r$。上界用达到最大值的 $r+1$ 个节点。下界在同一组节点上按最优首一式的取值设定目标误差，留出相对裕量 $\sqrt h$，再作上述对称分裂。分裂平方半宽、中心位移与权重变化均为 $O(\tau)$，所以读数差的第 $r+1$ 阶逆截止导数也为 $O(\tau)$。对目标误差作 $r$ 次插值，其余节点上的余项为 $O(h^{r+1}\tau)=O(h\varepsilon_h)$，落在预留裕量内。相同构造给出 $\tau$ 不趋零时的正输运下界。

例如取 $u=1$、$Z=4$，参考谱 $(\delta_0+2\delta_2)/3$。偏移 $(0,1,3)$ 的 $C_2$ 为 $1$。加入 $5$ 后，在 $(0,3,5)$ 交替取等的首一式 $a^2-5a+3$ 给出 $C_2=3$，最坏输运的首项系数降至原来的 $1/\sqrt3$。互补谱的内层约为 $0.13845525$，该层权重约为 $0.47541952$。代入 $b_2$ 得 $M\approx0.04235077512$，因此最后一阶的饱和容差从约 $0.04235077512$ 升至 $0.12705232536$。

例如 $u=1,\ Z=3$，参考层位 $(0,1)$、权重 $(1/3,2/3)$、偏移 $(0,1,3)$。最高除差权为 $(1/3,-1/2,1/6)$，$L=1$。由 $1,B(1,z),-e^{-z}$ 插值 $b_2=(3+z)e^{-z}/2$，在 $0,1$ 匹配值，在 $1$ 匹配斜率。取正余差得 $\kappa_1\approx0.08746091514920936$（内层 $z=1$），$C\approx3.904472421893944$。取 $h=10^{-6}$ 与 $\varepsilon=h^4$，从上述等权分裂解出层权、中心和半宽，再以 $2E_3(x)=(1-x)e^{-x}+x^2E_1(x)$ 复算原始积分。给交替目标预留相对余量 $h$ 时，所得 $W_1/(Ch)$ 约为 $1.00000249013$。$e=0$、一个内层及偏移 $(0,1)$ 时恢复正文的 $C=2/\sqrt D$。

## A.5 临界弦长的边束计数 {#sec-ou-appa-clock-bundle-count}

沿用第 2 章 §2.1 的临界弦长模型，取 $D=724$，用顶点重定相尽可能多地保留原边输运。[第 2 章](ch02-quaternion-clocks-and-haar-zeros.md#sec-ou-2-1)

先在三个内点吸收长边的钟移 $\beta$，使六条不可改的长边标签归零，再将十九个顶点压缩成十三个分量。取追加相位全为零作为比较基准。这个规范留下 $93$ 个恒为零的标签、$36$ 个 $\pm\beta$ 标签和 $6$ 个 $\pm\delta$ 标签。除双半周点外，三个主分量之间的非零标签重数至多与零标签持平，即使角标签合并也如此。当 $\beta\ne0$ 时，其余分量对中，可能多保留一条边的只有三对，每对各有一条由零标签严格占优的两边路径。三条路径的边互不相交。改变相对相位去保留那条边会在对应路径上损失至少一条，故不能改进计数。

双半周点的标签只取 $0,\pi$。若十个单点分量的相位不全相同，它们之间的零标签完全图至少损失九条边。三对主分量之间各有六条平行边，两条标为 $0$，四条标为 $\pi$，故每组至少改两条，合计至少改六条，主分量通往单点分量的九组双零边束和十八组单零边束各至少改一条，所以总数至少为 $42$。若十个单点分量同相，可取其公共相位为零。每个主分量相位为 $0,\pi$ 或其他角时，通往单点分量的改边数分别为 $10,12,22$。任何其他角都会使总数至少为 $48$。若有 $r$ 个主分量取相位 $\pi$，总数为 $30+2r+12-2r(3-r)$，在 $r=1$ 时最少，恰为 $40$。

## A.6 多特征标味背景的定向读数与动力学检验 {#sec-ou-appa-multicharacter-flavor-backgrounds}

### A.6.1 从带旧线标签的三份质量谱恢复右味圆定向 {#sec-ou-appa-tagged-flavor-spectra}

**手工推导。** 各型的左右轻空间与希格斯轻空间各取三条固定正交归一特征模，每个 $C_3$ 特征标各占一条。固定汤川响应，取希格斯系数 $h(z)=(1,z,z)/\sqrt{3}$（$|z|=1$）。在相异端点 $z_A,z_B$，上型在 $z_A$ 保持平面二重值、在 $z_B$ 劈裂，下型恰好相反。两型在两端的质量均为正，旧值与平面谱隔离。两型共用一条固定的旧左单值线及同一个劈裂左圆，各型有固定配对的旧右线。每型的旧左线与旧右线均恰好支撑于同一对特征标，并各自在这两个特征标上等幅。所有平方质量用同一尺度读取，三份谱都须标明旧线。第三个相位只须区别于两端，允许零质量，也允许旧值与平面值相碰。[第 8.4.5 节](ch08-flavor-boundaries-and-gates.md#sec-ou-ch08-multicharacter-covariant-flavor)

荷 $k$ 的希格斯分量把右特征标 $b$ 耦合到左特征标 $a$，其三站平均 $\tfrac13\sum_{m=0}^2\omega^{m(b-a+\sigma_f k)}$ 只保留 $a-b\equiv\sigma_f k\pmod{3}$，其中 $\sigma_u=-1$、$\sigma_d=1$、$\omega=e^{2\pi i/3}$。中性响应在特征标基中对角，合并两带荷分量所得响应的对角为零。各型在两端都将固定旧右线及其正交补分别映到旧左线及其正交补。两端的带荷系数不同，因此相减得带荷响应也保持这两对空间，再代回即得中性响应亦如此。

每型分别重定左右特征标的相位，再共同循环重标，把两侧旧线都写成 $(e_0+e_1)/\sqrt{2}$ 张成的线，补平面以 $(e_0-e_1)/\sqrt{2},e_2$ 为基。设本型二重端为 $z_0$，下型取 $s=z/z_0$，上型取 $s=\overline{z/z_0}$，把固定因子吸收到带荷矩阵，使二重端为 $s=1$。中性响应对角且保持旧线，前两个字符的对角元因而相等，适配基中的中性块为 $\operatorname{diag}(d,d,e)$。带荷响应在 $e_0,e_1$ 上的对角元原为零，故在它们的和、差轴上的对角元互为相反数，第三轴对角元仍为零。于是旧振幅为 $d-sp$，平面块为

$$
N(s)=\begin{pmatrix}d+sp&sq\\sr&e\end{pmatrix}.
$$

记 $S>0$ 为二重平方质量，$t\ne1$ 为劈裂相位，$\Delta>0$ 为劈裂端的平面平方质量差。由 $N(1)/\sqrt S$ 为酉矩阵，比较行、列的长度可得

$$
|d+p|^2=|e|^2=E,\qquad |q|^2=|r|^2=x=S-E.
$$

令 $D=|d|^2$、$A=D+|p|^2$、$B=p\bar d$。三个互异单位相位处的旧平方质量 $A-2\operatorname{Re}(sB)$ 唯一确定 $A,B$，因为一条仿射直线至多与单位圆交于两点。总谱迹为 $2A+S+x$，因此已知 $x,E$。若 $x=0$，平面块对角，$\kappa=1$。若 $x>0$ 且 $E=0$，则 $d+p=0$，所以 $D=A/2$。其余情形，二重端两行的正交性给出 $qr=-xe(d+p)/E$。代入 $\det N(s)=e(d+sp)-s^2qr$，其模平方就是两枚平面平方质量的乘积

$$
\begin{aligned}
|\det N(s)|^2
&=E\bigl(A+2\operatorname{Re}(sB)\bigr)+x^2\\
&\quad+2x\operatorname{Re}\bigl(s^2(D+B)+s(A-D+\bar B)\bigr).
\end{aligned}
$$

在 $x>0$、$E>0$ 的一般情形，上式中 $D$ 的系数为 $2x\operatorname{Re}(s^2-s)=2x(\operatorname{Re}s-1)(2\operatorname{Re}s+1)$，在单位圆上恰于三个三次单位根消失。当该系数非零时，可减去式中 $D=0$ 的部分并除以该系数，求出 $D$。若 $xE>0$ 且只读三个三次单位根，$D$ 至多有两个候选，即 $X^2-AX+|B|^2=0$ 的根。两个可行候选若给出相同的 $\kappa$，仍能恢复定向读数。由上型的共轭相位与下型的直接相位，两型的劈裂相位同为 $t=z_A/z_B$。若 $t^3\ne1$，一般情形的系数在劈裂端已非零，任一不同于两端的第三相位均可用。若 $t^3=1$，两型都只需避开补齐原两端等间距三点的第三个物理相位。可取 $z=-z_A$，而当它与 $z_B$ 重合时，$t=-1$，任意异于两端的相位都可用。

选劈裂平面较大平方质量对应的左本征线作共同标记。分别通过二重端和劈裂端的极分解酉因子向右回拉，所得两条右线的平方重叠记为 $\kappa$。为算出这个重叠，令 $U=N(1)/\sqrt S$、$L=\operatorname{diag}(d,e)$、$M=N(t)=t\sqrt S\,U+(1-t)L$。把两条右标记线同经 $U$ 送回左平面，所得投影 $P,Q$ 分别是 $H=MM^\dagger$ 和 $G=UM^\dagger MU^\dagger$ 的大根投影，所以 $P-Q=(H-G)/\Delta$。展开可见交叉项相消，且

$$
H-G=|1-t|^2(D-E)(E_{11}-UE_{11}U^\dagger),
$$

其中 $E_{11}$ 投到面内第一轴。秩一投影 $P=vv^\dagger$、$Q=ww^\dagger$ 满足 $\operatorname{tr}(PQ)=|v^\dagger w|^2$。用 $P^2=P$、$Q^2=Q$ 展开便得 $\operatorname{tr}((P-Q)^2)=2(1-\kappa)$。右端所含两投影的平方重叠为 $|U_{11}|^2=1-x/S$，故

$$
\kappa=1-\frac{|1-t|^4x(D-E)^2}{S\Delta^2}.
$$

同取两投影的补线给出相同读数。$\kappa=1$ 恰在 $x=0$ 或 $D=E$ 时成立，$\kappa=0$ 恰在 $|1-t|^4x(D-E)^2=S\Delta^2$ 时成立。依次以两条右标记线的投影 $P_R$ 构造生成元 $i(2P_R-I)$。这两个生成元在归一迹内积 $-\operatorname{tr}(AB)/2$ 下的内积为 $2\kappa-1$。内点时两轴不共线，连同交换子生成 $\mathfrak{su}(2)$。两型共用左圆且带电轻子保持固定的正单谱与配对时，按两型的读数即可判定每型的两圆是否重合，以及重合时的定向。[第 9.2 节的共同味群](ch09-proton-stability-and-baryon-triality.md#sec-ch09-triality-uv)

**三个盲相位的反例。** 对 $j=0,1$，取 $p_j=2(1+2\omega)/3+j$、$d_j=1-p_j$、$q_j=\omega^j$、$r_j=-\bar q_j$、$e=1$。把旧块和平面块组成的整矩阵右乘固定的列调相矩阵 $\operatorname{diag}(1,1,\omega^j)$，该调相矩阵在特征标基中也为对角。令上型用 $s=\bar z$，下型用 $s=\omega z$。$z=1$ 仅下型劈裂，$z=\bar\omega$ 仅上型劈裂。逐项相乘，两种响应都在 $s=1$ 给出左右平面矩阵 $2I$ 和旧平方质量 $19/3$。在 $s=\omega$，左右平面质量平方矩阵分别为

$$
\begin{pmatrix}4&1\\1&2\end{pmatrix},\qquad
\begin{pmatrix}4&-1\\-1&2\end{pmatrix}.
$$

两者的平面谱为 $3\pm\sqrt{2}$，与旧平方质量 $13/3$ 分离，两型劈裂时共享左圆。两响应皆有 $S=2,\ x=E=1$，$D$ 依次为 $7/3,4/3$。固定列调相只会对两条右标记线施加同一个酉变换，故仍可代入重叠公式，得 $\kappa$ 依次为 $0,15/16$。

把两响应分配给上下型再交换，反向重合的一侧随之互换。在第三个物理单位根 $z=\omega$，两型都读到旧平方质量 $1/3$、平面迹 $10$、平面质量平方矩阵的行列式 $3$。两响应的 $A=11/3$、$B=(-2+4\omega)/3$ 相同。将两个 $D$ 代入行列式公式，得平面平方质量乘积之差（$j=1$ 减 $j=0$）在任一 $s$ 都等于 $|1-s|^2(1+2\operatorname{Re}s)$。例如取 $z=-1$，上型的两个谱读数三元组（旧平方质量、平面迹、平面平方质量乘积）为 $(1,28/3,28/3)$、$(1,28/3,16/3)$，下型为 $(3,22/3,13/3)$、$(3,22/3,19/3)$。两型都能区分两个响应，且谱仍为正，旧线仍隔离。

这组矩阵可以由十九点壳上的固定模式与局域点乘实现。取以 $(1,5,29),(1,29,5),(7,17,23),(7,23,17)$ 为首的四条三点轨道。在第 $i$ 轨以 $E_{i,k}(m)=\omega^{km}/\sqrt{3}$ 表示局部字符，轨道依次编号 $0,1,2,3$，$m$ 按坐标轮换寻址。三条共同左模为 $E_{i,i}$（$i=0,1,2$），第 $k$ 条希格斯模为 $\sum_{i=0}^2 E_{i,k}/\sqrt{3}$。将上述矩阵转回字符基，保留列相位与下型带荷项的 $\omega$ 因子，记物理相位 $z=1$ 的目标矩阵为 $T_f$。第 $b$ 条右模在前三轨用 $E_{i,b}$ 的系数 $3\varepsilon(T_f)_{ib}$，$\varepsilon=1/100$，在第四轨用同一特征标的 $E_{3,b}$，系数取 $1-9\varepsilon^2\sum_{i=0}^2 |(T_f)_{ib}|^2$ 的正平方根。每个 $T_f$ 的弗罗贝尼乌斯范数的平方至多为 $14$，故前三轨的范数平方至多为 $9\varepsilon^2\cdot14<1$。不同字符正交，且第四轨没有左模或希格斯支撑。带电轻子用 $T_e=\operatorname{diag}(1,2,3)$，只留下中性响应。三点选择律使每个矩阵元只取一个荷，逐站点乘给出目标矩阵乘统一尺度 $\varepsilon/\sqrt{3}$，平方质量统一乘 $\varepsilon^2/3$，$\kappa$ 不变。 [十九点壳的定义](ch01-behrend-shell-and-frequencies.md#def-ou-ch01-behrend-shell)

这套读数以轻模、响应和相位已给定、旧线可跟踪为前提。接下来的四次势检验转而考察壳层动力学如何选出味背景。

### A.6.2 动力学味见证的四项检验 {#sec-ou-appa-dynamical-flavor-checks}

将第 8.4.5 节的多特征标味见证进一步置于动力学希格斯凝聚、未见零点外推、树级强 CP 以及最小全顶点微扰门控四项严苛压力测试下，可得四道精确边界（追踪议题 `#2705`）：

1. **精确全局 $\mathbb{Z}_3$ 破缺谱四次势 vs. 四算子家族鞍点／秩障碍（ARGUED / NUM / OPEN）**：在三特征标轻希格斯子空间上，站点规范不变性与 $\mathbb{Z}_3$ 循环不变性张成 $12$ 实维的双次数 $(2, 2)$ 四次势空间（注意协变边差分须使用 $u_{xy}^3$；反向链元在站点规范变换下不不变，会把双站四次项从 $0$ 变为 $16$）。对任意指定的三特征标单位目标 $v$（$v_0 v_1 v_2 \ne 0$），令 $c = U^\dagger h$、$t = \|h\|^2$、$P_{\mathrm{L}} = UU^\dagger$、$\ell = \sum_k \lambda_{3,k}|v_k|^2$、$E = h^\dagger(L_3 - \ell I)h$、$z_k = c_k/v_k$，则联络依赖的齐次规范不变且 $\mathbb{Z}_3$ 不变谱四次势

   $$
   Q(h) \;=\; t^2 - tE + E^2 + t\|(I - P_{\mathrm{L}})h\|^2 + \sum_{k=0}^2 \bigl(|c_k|^2 - |v_k|^2 t\bigr)^2 + |z_0^2 - z_1 z_2|^2 + |z_1^2 - z_0 z_2|^2
   $$

   配 $\mu = \ell + 2$ 在全壳 $\mathbb{C}^{19}$ 上全局满足 $Q(h) + h^\dagger(L_3 - \mu I)h + 1 \ge 0$，且**恰好**在三条循环相位轨道 $e^{i\beta} P^j U v$（$j = 0, 1, 2$）上归零，给出一个规范零模与**全部 $37$ 个横向实 Hessian 本征值严格为正**（重块 $2I_{32}$ 加 $5$ 个严格正轻本征值），并在全部 $21$ 条拟合 A 档射线上保持 $J_{\mathrm{CKM}} > 2.8\times 10^{-5}$。反之，若局限于四算子局域四次家族（$Q_{\mathrm{site}}$、协变 $Q_{\mathrm{edge}}$、$Q_{\mathrm{bond}}$ 与两类 $Q_{\mathrm{Lap}}$ 之一；当 $\alpha_1 > 144\alpha_2^- + 9\alpha_3^- + C\alpha_4^-$，$C = 36^2$ 或 $36^4$ 时全壳强制有界），全部 $42$ 组测试中的有向 $5\times 5$ 驻点子式（模长均 $> 4.299\times 10^{-6}$）**逐一排除全部 $21$ 条精确拟合射线**成为全壳驻点，即便限制在三维轻投影内，唯一驻点解也始终是**鞍点**（角向加径向坐标下的最小二阶变分 $\le -7.365$）。然而（`PROVED / CERT`，`#3226`），在沿用第八章定向坐标循环 $P(x_1, x_2, x_3) = (x_2, x_3, x_1)$ 与平方拉普拉斯密度 $Q_{\mathrm{Lap}} = \sum_i |(L_3 h)_i|^4$（注：$(h^\dagger L_3 h)^2$ 在独立三元组上与相位无关）下，编号 `#11661` 背景上的显式有理参数点 $(\alpha_1, \alpha_2, \alpha_3, \alpha_4, \mu) = (1, 0, 3, -10^{-500}, 10^{1000})$ **恰有三条由循环作用联系的全局极小公共相位轨道**：每条均严格破缺 $\mathbb{Z}_3$，携带 $37$ 个正横向实 Hessian 特征值，并在冻结单位射线 $G_3$ 读出下给出 $J_{\mathrm{CKM}} \in (9.42094,\, 9.42095)\times 10^{-9}$；另在参数点 $(\alpha_1, \alpha_2, \alpha_3, \alpha_4, \mu) = (1, 1, 0, 0, 10000)$（$\alpha_4 = 0$，对两类 $Q_{\mathrm{Lap}}$ 均成立）强制原始轻子空间上的全局 $\mathbb{Z}_3$ 破缺。在 `#11661` 背景上，同一四算子族的强制参数点 $(1, 0.0004, 25, 0.000001722580783, 1000000)$ 存在一个模公共相位的全壳严格局部极小值，其 $37$ 个横向 Hessian 方向均为正，冻结 $G_3$ 单位射线读出给出 $J_{\mathrm{CKM}} \in (3.07999,\, 3.08002)\times 10^{-5}$（`CERT`，`#3315`）；其十个可观测量的 RMS 落在 $(0.99611170,\, 0.99611175)$ 内（有限尺度见证 $(1, 0.0004, 15, 0.00004, 120)$ 同样给出破缺严格局部极小值与 $J_{\mathrm{CKM}} \in (8.70073,\, 8.70075)\times 10^{-6}$）。完整相图、同时物理拟合及共同微观张量仍为 `OPEN`。在编号背景 $11661$ 处，严格强制四算子族的两种拉普拉斯变体在冻结 $G_3$ 希格斯代表元周围半宽 $0.00003$ 的坐标邻域内（模去公共相位）均无全壳驻点射线；而在该邻域之外，平方拉普拉斯密度变体的一个严格局部极小值给出 $0.85759<\mathrm{RMS}<0.85761$ 与 $0.0000307824<J_{\mathrm{CKM}}<0.0000307826$（`CERT / OPEN`，[证明与证书附录 #3429](https://github.com/the-omega-institute/trureturing-books/issues/3429#issuecomment-7252900870)）。

   **同一四次势中的换侧劈裂（手工推导）。** 单个极小轨道可以选定一组质量背景。要用第 9.2 节的共同味群约束，还要在同一标架下比较两组背景。取三条预选的归一希格斯特征模，令它们在第 $r$ 条三点轨道的第 $m$ 站取值 $\phi_{k,r}\omega^{km}/\sqrt{3}$，其中 $\omega$ 为三次本原单位根，$m$ 按坐标轮换编号。前四条轨道的起点为 $(1,5,29),(1,29,5),(7,17,23),(7,23,17)$。在这四轨取 $\phi_0=(3/5,0,4/5,0)$、$\phi_1=\phi_2=(2,-1,0,0)/\sqrt{5}$，其余站取零。振幅虽有相同的轨道剖面，$k=1,2$ 的三点字符正交。各费米特征模采用同一字符约定，前三轨的振幅为下表的 $1/10$，第四轨取正根补足单位范数，其余站取零。两型夸克共用 $L_Q$，所有轻模在第一轨起点取正实值。 [十九点壳的定义](ch01-behrend-shell-and-frequencies.md#def-ou-ch01-behrend-shell)

   | 费米腿 | 第一轨 | 第二轨 | 第三轨 |
   | --- | --- | --- | --- |
   | $L_Q$ | $(1,1,1)$ | $(1,2,2)$ | $(1,1,1)$ |
   | $L_e$ | $(1,1,1)$ | $(1,1,1)$ | $(1,1,1)$ |
   | $R_u$ | $(1,1/5,7/5)$ | $(1,2/5,14/5)$ | $(17/4,11/10,1/5)$ |
   | $R_d$ | $(1,1,1)$ | $(1,2,2)$ | $(17/4,1/2,1/2)$ |
   | $R_e$ | $(1,1,1)$ | $(2,2,2)$ | $(1/2,7/4,3)$ |

   令希格斯系数分别取 $h_A=(4,-5,5)$ 和 $h_B=(4,1,-7)$，总模长均为 $\sqrt{66}$。站点局部点乘取 $\bar L H R$，上型把 $H$ 换成 $\bar H$。三点平均 $(1+\omega^j+\omega^{2j})/3$ 只保留 $j=0\bmod 3$，逐项求和后除以公共尺度 $4/(100\sqrt{3})$，两型旧轴均为 $4$，带电轻子矩阵均为 $\operatorname{diag}(1,2,3)$。写 $b=\sqrt{5}/2$、$M=\left(\begin{smallmatrix}1&7b/5\\-b/5&1\end{smallmatrix}\right)$、$N(k)=\left(\begin{smallmatrix}1&k\\-k&1\end{smallmatrix}\right)$，两套背景的上、下型平面块分别为 $(M,N(-b))$ 和 $(N(-7b/25),M)$。$M$ 的两平方质量为 $9/20,81/20$，另两块的平方二重值为 $9/4,549/500$，均与旧平方值 $16$ 隔离。两处劈裂共用较大的左本征线 $\mathbb C(\sqrt{5},1)$。以该线的单位向量为 $a$，任一平面块 $X$ 的右标记线由 $X^\dagger a$ 给出。将每对右向量的内积模平方除以两个范数平方，得 $(\kappa_u,\kappa_d)=(16/61,0)$，故只有下型右圆反向重合。 [共同味群](ch09-proton-stability-and-baryon-triality.md#sec-ch09-triality-uv)

   模系数上的相位耦合能同时稳定这两个背景。取下列同一个有效势，其中每个四次单项式的公共相位荷和循环荷都守恒。

   $$
   \begin{gathered}
   V=F+\tfrac{925}{32}u+\tfrac{21}{2}v+\tfrac{25}{2}w+\tfrac{125}{128}uw+\tfrac38 vw-\tfrac7{16}w^2+2(u^2+v^2),\\
   F=\operatorname{Re}\bigl[\tfrac{11}{16}h_1h_2\bar h_0^2-h_1^2\bar h_0\bar h_2-\tfrac14 h_2^2\bar h_0\bar h_1\bigr],\\
   (u,v,w)=(|h_0|^2-16,\ |h_1|^2+|h_2|^2-50,\ |h_1|^2-25).
   \end{gathered}
   $$

   取 $h_0>0$ 固定公共相位，使用占据数偏移 $(u,v,w)$ 和 $h_1,h_2$ 的相位作为局部坐标。两点处 $F$ 的占据梯度依次为 $(-925/32,-21/2,-25/2)$ 和 $(-175/32,-3/2,-67/2)$，恰被其余项抵消，能量同为 $-650$。实系数使占据与相位的混合二阶项为零。相位块的首对角元依次为 $2150,14$，行列式为 $365625,2205$。占据块先消去 $w$，其主元依次为 $63/200,12483/392$，所得两阶舒尔补在两点的对角元都大于 $3$，非对角元的模都小于 $1$，故五个横向方向均严格稳定。令 $R=\sum_j |h_j|^2$，由 $|F|\le 31R^2/128$ 和 $2(|h_0|^4+(|h_1|^2+|h_2|^2)^2)\ge R^2$，势的齐次四次部分至少为 $41R^2/128$。这给出同一三模势的两个等能严格局部极小轨道。实际壳算符能否生成所选剖面、原生局域作用能否生成此处的相位耦合，以及全壳的真空排序，仍须由动力学决定。

   **固定轻模下的右标记连续变化（手工推导）。** 上述构造选定两个势能极小点。考察固定顶点所允许的制备范围时，可以先只要求归一、正谱和共同左轴。取前述前两条三点轨道为汤川乘积的支撑，用第三条归一费米模。对每条轨道，字符 $k$ 的第 $m$ 个站值仍乘 $\omega^{km}/\sqrt3$。费米腿在前两轨的振幅如下，各乘 $1/20$，第三轨用非负平方根补足范数。希格斯在第三轨取零，费米腿在极点取零。

   | 费米腿 | 第一轨 | 第二轨 |
   | --- | --- | --- |
   | $L_Q$ | $(1,2,1)$ | $(1,-2i,-i)$ |
   | $R_u$ | $(10,1/2,1)$ | $(-10,-i/2,-i)$ |
   | $R_d$ | $(10,1/2,1)$ | $(10,i/2,i)$ |
   | $L_e$ | $(1,1,1)$ | $(1,1,1)$ |
   | $R_e$ | $(1,2,3)$ | $i(1,2,3)$ |

   取复数 $P,Q,b,c$，满足 $Q-P=1$。活跃中性振幅为 $((iP+Q)/2,(iP-Q)/2)$，两个带荷字符在第二轨分别取 $(1-i)b,(1-i)c$，在第一轨乘以 $-i$。将这些振幅统一乘 $1/4$，用极点的非负实振幅补足希格斯范数。三点平均筛出荷匹配项。除掉共同因子 $1/(1600\sqrt3)$，带电轻子矩阵恒为 $(1-i)\operatorname{diag}(1,2,3)/2$，两型旧条目分别为 $10\overline Q,10iP$，其余两个平面块为

   $$
   Y_u^{\mathrm{pl}}=-i\begin{pmatrix}\overline P&-4\overline b\\-\overline c&\overline P\end{pmatrix},
   \qquad
   Y_d^{\mathrm{pl}}=\begin{pmatrix}Q&-4c\\-b&Q\end{pmatrix}.
   $$

   固定只劈裂上型的背景 $A=(1,2,-8/17,2/17)$。在其余背景取 $z=(17/8)e^{i\theta}$、$P=1/(z-1)$、$Q=zP$、$\rho=\overline z/z$、$x=32(16-\rho)/255$、$c=-Qx/4$、$b=-P\overline c/(4\overline P)$，其中 $0\le\theta\le\pi$。除去各自标量后，上型块是 $\left(\begin{smallmatrix}1&t\\-\overline t&1\end{smallmatrix}\right)$，其中 $t=c/P=-\cos\theta-(17/15)i\sin\theta$，故始终正二重。下型块是 $M_\rho=\left(\begin{smallmatrix}1&x\\-\rho\overline x/16&1\end{smallmatrix}\right)$。其左平方阵的对角差等于非对角元的两倍，且该非对角元为正实数，故与 $A$ 的上型劈裂共用左轴 $\ell\propto(1,\sqrt2-1)$ 及其补线。由 $|x|\le32/15$、$|b|=|c|/4$、$|P|\le8/9$ 和 $|Q|\le17/9$，活跃范数平方在乘 $1/16$ 前小于 $7$。两个平面块均可逆。上型平面最大平方值为 $|P|^2(1+|t|^2)<100|Q|^2$，下型至多为 $|Q|^2(1+|x|)^2<100|P|^2$，故旧轴全程隔离。

   对单位 $\ell=(l_1,l_2)$，当 $\rho$ 变化时，$M_\rho^\dagger\ell=a+\overline\rho\,b_0$，其中 $a,b_0$ 为实向量。令 $\alpha=32/255$，展开得 $\det(a,b_0)=\alpha(l_2^2-l_1^2)+(255/16)\alpha^2l_1l_2=0$，所以右线固定。取 $\rho=1$ 时直接与 $A$ 的下型右标记配对，得 $\kappa_d=169/610$。上型在 $A$ 的极因子为 $\left(\begin{smallmatrix}1&1\\-1&1\end{smallmatrix}\right)/\sqrt2$，与另一端的上型块直接回拉 $\ell$，得到

   $$
   \kappa_u=1-\frac{(1+\cos\theta)^2}{2\bigl(1+\cos^2\theta+(17/15)^2\sin^2\theta\bigr)}.
   $$

   因此改变同一对带荷剖面上的系数和活跃中性振幅，就能使上型重叠连续取遍 $[0,1]$。若在两条活跃轨道上把中性振幅限制在 $A$ 的复直线，固定轻子矩阵会把该振幅完全锁定。上型二重及共同左轴此时只允许一个有效换侧背景 $(1,2,4/17,-16/17)$，给 $\kappa_u=1/1090$。若还把极点固定为 $A$ 的分量，这个背景的范数平方为 $20/17$。允许极点补足范数时，它的相位对汤川读数无影响。这里的归一轻模是为点乘模型选取的，从共同壳算符和势能导出这条路径仍属开放问题。 [味群接口](ch09-proton-stability-and-baryon-triality.md#sec-ch09-triality-uv)

2. **旗舰零点 `#2,306,888,100,085` 盲迁移 vs. $24\times 24$ 时钟环面局域化（ARGUED / NUM / OPEN）**：完全冻结第 8.4.5 节的系数不做任何重拟合，在 $13$ 枚未见编号零点（含 `#8359`、`#11366`、`#11431`、`#11870`、`#50000`、`#100000` 以及经两处源端点哈代 $Z$ 函数独立验号的旗舰零点 `#2,306,888,100,085`）上盲测显示，三套夸克见证在 **`#8359` 与旗舰零点 `#2,306,888,100,085` 均直接盲测过关**：

   | 盲测零点 | 原始二次（RMS / 最大相对误差） | 两步二次（RMS / 最大相对误差） | 两步极点（RMS / 最大相对误差） | 共享希格斯轻子与活跃 PMNS |
   | :--- | :---: | :---: | :---: | :--- |
   | **`#8359`** | `0.0246` / `6.13%` | `0.0162` / `4.90%` | `0.0352` / `9.52%` | 带电轻子 $<2.97\%$；活跃中微子 $<13.37\%$ |
   | **`#2,306,888,100,085`** | **`0.0137` / `4.13%`** | **`0.0117` / `3.72%`** | **`0.0282` / `7.00%`** | 活跃中微子 $<11.59\%$；$y_e$ 偏低 `5.24%` |
   | `#11366` / `#11431` | `1.3098` / `1.2713` RMS | 无定义（丢失 $(1,1,1)$） | 无定义（丢失 $(1,1,1)$） | 有定义（`#11366` 处 $y_e$ 偏离） |

   在 $24\times 24$（$576$ 格点）时钟环面网格上，原始二次见证处处有定义（`576/576`，其中 `3/576` 满足 `RMS < 0.05` 且误差 `<10%`，包括处于第十三章两道角走廊之外的 $(0, \pi/12)$，其角间距 $\pi/12 > 0.256255$；而 $(11\pi/6, \pi/2)$ 的开邻域内 `RMS ≈ 0.6097` 且 $J \approx -7.318\times 10^{-6}$），而两步截断在 `555/576` 格点丢失所需的 $(1,1,1)$ 特征标重数（仅 `21/576` 有定义），印证了精确迁移高度局域于环面窄区（解析漂移由 $\partial E = -R(\partial C_q)E - E(\partial C_q)R$ 与 $\|\partial C_q\| \le |q|\sqrt{2}$ 刻画）。对硬星环面上另行冻结的 $G_3$ 重拟合，三个互不相交的矩形与顶夸克质量的必要条件给出通过面积的夹逼：当 RMS $< 0.05$ 且最大相对误差 $< 0.10$ 时，面积在 $(0.0075,\, 11.246986)\,\mathrm{rad}^2$ 内；当两个阈值均为 $0.017$ 时，面积在 $(0.002352,\, 2.024650)\,\mathrm{rad}^2$ 内（`CERT`，`#3315`）。两种判据均使用带符号的 $J$；除以 $4\pi^2$ 即得概率 Haar 测度（通过面积的锐界仍为 `OPEN`）。不交 Laurent 矩形下覆盖与自适应上覆盖进一步将这些硬星通过面积区间收紧为标准判据的 $(0.1186,0.374851)\,\mathrm{rad}^2$ 与紧判据的 $(0.02108,0.124555)\,\mathrm{rad}^2$，而上下端点比小于 $2$ 的面积区间仍为 `OPEN`（`CERT / OPEN`，[证明与证书附录 #3429](https://github.com/the-omega-institute/trureturing-books/issues/3429#issuecomment-7252900870)）。
3. **站点规范不变轻强 CP 诊断与代数零相位兼容性（ARGUED / NUM / OPEN）**：由于 $(q_L - q_R)_u + (q_L - q_R)_d = (1 - 4) + (1 - (-2)) = 0$，行列式乘积 $\det Y_u^{\mathrm{light}} \det Y_d^{\mathrm{light}}$ 严格站点规范不变（且任意正有限谱门控 $G_n$ 均不改变其相位）。但在全部 $21$ 组冻结 A 档见证上，主值轻相位 $\arg(\det Y_u^{\mathrm{light}}\det Y_d^{\mathrm{light}})$ 均为 **$O(1)$ 非零**（原始二次近 $\pm\pi$、两步二次近 $-2.58\,\mathrm{rad}$、两步极点近 $+1.0\,\mathrm{rad}$），零相位集在希格斯坐标空间中测度为零。代数层面上，精确零轻行列式相位与全部七零点质量、CKM 及带符号 $J$ 相容：既可在固定裸拓扑角下于 $Y_d$ 右端施加协变特征标 $0$ 酉算子 $1 + (\bar d/|d| - 1)E_{-2,0}$（指定附加汤川相位），也可逐背景用第 8.4.3 节的普适单对 Nelson–Barr 公式（$\rho \in [0.956, 0.985]$）替换复下型块。导出统一微观 CP 守恒作用与完整带色阈值计算仍属开放问题（OPEN）。
4. **精确最小全顶点门控阶数 $n_{\min}^{\mathrm{full}} = (16, 5, 17)$ 与六次分母联合重拟合见证（ARGUED / NUM / OPEN）**：在冻结 A 档系数上同时要求七零点 `RMS < 0.05` 与全 $19\times 19$ 顶点范数 $\|Y_f\|_{\mathrm{op}} < \sqrt{4\pi}$（自动压制 $HH, LH, HL$），精确锁定最小有理门控阶数为 **$n_{\min}^{\mathrm{full}} = 16$**（原始二次，$n = 15$ 时 RMS 为 `0.05750` 越界）、**$5$**（两步二次，$n = 4$ 时全范数 `4.494` 越界）与 **$17$**（两步极点，$n = 16$ 时全范数 `3.705` 越界）。在轻—重分块 $Y = \left(\begin{smallmatrix}A&B\\C&D\end{smallmatrix}\right)$ 中，精确正项裸重迹诊断 $3(\operatorname{Tr}[(Y^\dagger Y)^2] - \operatorname{Tr}[(A^\dagger A)^2]) = 3(2\|AC^\dagger\|_F^2 + \|C^\dagger C\|_F^2 + 2\|A^\dagger B + C^\dagger D\|_F^2 + \|B^\dagger B + D^\dagger D\|_F^2)$ 在两步首过阶数处的无量纲系数仍达 `245.66`（两步二次，$n=5$）与 `131.02`（两步极点，$n=17$），至 $n=45$ 降至 $\le 7.09\times 10^{-9}$、$n=64$ 降至 $\le 2.38\times 10^{-15}$（注意上述最小阶数仅针对 RMS 与微扰上限，尚非完整一圈有效势匹配）。最后，直接在低阶门控 $G_3$（分母 $6$ 次、分子 $2$ 次）下**联合重拟合**原始二次分子与希格斯方向，给出显式七零点见证：**RMS `0.008133`**、**全部 $10$ 项观测量误差 `< 2.551%`**（$J \in [3.0047, 3.1549]\times 10^{-5}$）、七零点有限背景上的全 $19\times 19$ 顶点范数 **`< 0.878445`**（`NUM`：时钟网格通过 `5/576`，抽样极大值 `0.8791`），并由精确有理 Sturm 序列认证全连续环面一致上界 $\|Y_u\|_{\mathrm{op}} < 54.471$、$\|Y_d\|_{\mathrm{op}} < 0.61439$。深度为 $16$ 的自适应二分覆盖无未决单元，给出硬星连续环面算符范数上确界的区间，上型为 $(0.87909627,\, 0.87952)$，下型为 $(0.01935854,\, 0.0193675)$（`CERT`，`#3315`）。在 $0 \le \delta \le 4.48\times 10^{-9}$ 上，相应的一致区间为 $(0.87908127,\, 0.879535)$ 与 $(0.01935829,\, 0.01936775)$，且在整个软化上限内，上型最大化相位到 $(0, 0)$、下型最大化相位到 $(4.895794,\, 1.394839)$ 的环绕坐标距离均小于 $0.075$（精确的最大化相位仍为 `OPEN`）。全软化区间内的单位方向曲率界进一步收紧至 $M_u<9720$ 与 $M_d<120$，而全局最大点的更精确定位仍为 `OPEN`（`CERT / OPEN`，[证明与证书附录 #3429](https://github.com/the-omega-institute/trureturing-books/issues/3429#issuecomment-7252900870)）。

## A.7 五荷共用输运树的重叠界 {#sec-ou-appa-shared-tree-overlap}

五荷共用一棵树时，同一个三维读数在换树后能保证多少重叠？在第 $2\,306\,888\,100\,085$ 枚正零点，以极点 $p=14$ 为生成树的根。令 $P_q$ 投到两步质量小于 $9$ 的模，$J_q(T)$ 的对角元为荷 $q$ 沿树 $T$ 从极点到各站的输运相位。极点参考系中的秩三正交投影 $F$ 给出读数 $\operatorname{tr}(FJ_q(T)^*P_qJ_q(T))$。用对角矩阵 $D$ 逐站重相位时，沿路的站点因子相消，得到 $J'_q=D^qJ_qD_{pp}^{-q}$。代入 $P'_q=D^qP_qD^{-q}$ 后，$J_q^*P_qJ_q$ 不变。记 $V_d$ 为在五荷及树高至多 $d$ 的所有树上取最差读数，再对 $F$ 取最大值。

对荷 $-3$，复算检验了一族树高至多三的树，其中十站的路径固定，九个叶站各有三种相位 $1,u,v$。正权 $\operatorname{Im}(\bar u v),-\operatorname{Im}v,\operatorname{Im}u$ 归一化后给出零均值，因为 $\operatorname{Im}(\bar u v)-u\operatorname{Im}v+v\operatorname{Im}u=0$。各叶独立选择，故不同叶站满足 $\mathbb E[\bar z_i z_j]=\overline{\mathbb E[z_i]}\,\mathbb E[z_j]=0$，叶站与固定路径站之间的非对角项也在平均后消失。固定路径块半正定，迹小于 $0.004403$。站 $(11,12,18)$ 的三个对角元均大于 $0.39719$，其余叶站的对角元均小于 $0.301$。最差读数至多为平均读数。在平均矩阵的本征基中，投影每有一单位权重落在前三个本征方向之外，读数与前三本征值之和的差就至少增加第三、第四本征值之差。因此取等只可能投到这三个站。该坐标投影的读数与树无关，逐荷区间给出荷 $-3$ 最低，故它确实达到上界。

当树高至多二时，在同一坐标投影中把 $e_{11}$ 换为 $(e_{11}+t e_p)/\sqrt{1+t^2}$，取 $t=1/3000$。若 $z$ 为荷 $q$ 到站 11 的输运相位，读数增量为
$$
\frac{2t\operatorname{Re}(\bar z(P_q)_{11,p})+t^2((P_q)_{p,p}-(P_q)_{11,11})}{1+t^2}.
$$
只需核对到该站的一条直达路径和十三条两边路径。逐路径、逐荷的区间复算给出
$$
1.19159305727<V_d<1.19159305728<1.19159310210<V_2\qquad(d\ge3).
$$
要把这组界用于物理读出，还须由读出机制确定哪些输运路径可用。[树相位检验与区间谱复算](https://github.com/the-omega-institute/trureturing-books/issues/3321#issuecomment-7250901477)

在第 $2\,306\,888\,100\,085$ 枚正零点的十九站壳上，固定磁拉普拉斯与两步质量分界 $9$。独立制备同一个归一三模态 $\rho$ 的多个副本，所有副本都属于五种荷 $q\in\{1,-4,2,-3,6\}$ 中同一个未知扇区。各站计数除以全部入射数，未落在被测站的入射也计入分母。设 $u_s$ 为正交归一轻模矩阵 $U_q$ 的第 $s$ 行，则站点概率为 $p_s=\operatorname{tr}(E_s\rho)$，其中 $E_s=u_s^*u_s$，站点相位在乘积中抵消。在无迹态差上，测量行由 $B_s=E_s-\operatorname{tr}(E_s)I/3$ 表示。记 $P_q=U_qU_q^*$，展开得
$$
\operatorname{tr}(B_sB_t)=\operatorname{tr}(E_sE_t)-\frac{\operatorname{tr}(E_s)\operatorname{tr}(E_t)}{3}=|(P_q)_{st}|^2-\frac{(P_q)_{ss}(P_q)_{tt}}{3}.
$$
从零编号的八站 $(0,1,2,3,4,10,11,14)$ 可同时确定荷与轻态。区间复算给出每个荷内的八个测量行均线性独立。对实权重 $c$，将 $\rho$ 在 $\sum_s c_sE_s$ 的本征基中的对角元作为凸权，便知加权读数 $c\cdot p$ 恰填满两端本征值之间的区间。复算为十对荷逐对找到满足 $\|c\|_1=1$ 的权重，使对应两段区间相距大于 $1.2589\times10^{-7}$。由 $|c\cdot(p-p')|\le\|p-p'\|_\infty$，跨荷的概率向量至少也相隔这么远。至多七站时，核中仍有非零无迹方向 $X$，故充分小的 $t>0$ 给出同读数的两态 $I/3\pm tX$。已知荷且只辨认纯态时，七站便足够。站 $(9,11,12,13,15,17,18)$ 仅留下一个满秩核方向，而纯态差的秩至多为二。六站时，核内一个二维平面的单位圆上，行列式是连续奇函数，必有零点。所得非零无迹奇异矩阵正比于两个正交纯态之差。微观动力学仍须解释各荷为何有这三个轻模，并给出实现上述概率读数的机制。 [八站荷与轻态联合辨识复算](https://github.com/the-omega-institute/trureturing-books/issues/3321#issuecomment-7251939618) [七站纯态辨识复算](https://github.com/the-omega-institute/trureturing-books/issues/3321#issuecomment-7251868288)

## A.8 四份希格斯标架的单链路误差锐界 {#sec-ou-appa-four-frame-link-error}

单条边上可以直接算出四份标架控制得有多紧。把两端的有序正交标架各补成一个行列式为一的基，在这两个基下记链矩阵为 $U\in SU(5)$。四个可见方向的平方误差之和为 $E=\sum_{j=1}^4\|(U-I)e_j\|^2$。若手征表示中的算子范数位移为 $\|\rho(U)-I\|_{\mathrm{op}}=2\sin(\theta/2)$，其中 $0\le\theta\le\pi$，则最小标架误差为

$$
E_{\min}(\theta)=4k\sin^2\!\left(\frac{\theta}{2k}\right),
\qquad k=4\text{ 对应 }\bar{\mathbf 5},\qquad k=3\text{ 对应 }\mathbf{10}.
$$

从五个本征值的平方弦长 $|\lambda_i-1|^2$ 之和中减去最大一项，得到 $E$ 的下界，因为未观测的第五个方向贡献至多为该最大值。在共轭基本表示中，最大位移对应 $U$ 的一个本征值，在外平方表示中则对应两个本征值的乘积。将这一个或两个本征值分为一组，其余分为另一组。两组乘积互逆，主相角的绝对值同为 $\theta$。删去最大弦长后总有一组完整保留，且至多有 $k$ 项。组内绝对相角之和至少为 $\theta$。先缩减角度至总和恰为 $\theta$，再补零至 $k$ 项。任意两角的和至多为 $\pi$，把它们平均只会降低或保持平方弦长之和。反复平均最大角和最小角，便得到等分时的下界。

取对角链，前 $k$ 个可见方向都取 $e^{i\theta/k}$，其余可见方向取 $1$，隐去的方向取 $e^{-i\theta}$，即达到下界。半转位移 $\|\rho(U)-I\|_{\mathrm{op}}=2$ 所需的最小误差分别为 $8-4\sqrt2$ 和 $3$。小角度极限给出最优的线性常数，亦即 $\|\rho(U)-I\|_{\mathrm{op}}^2\le kE$。若只观测前三个方向，$\operatorname{diag}(1,1,1,-1,-1)$ 在两种表示中都达到位移 $2$，而三方向的标架误差为零。[手算推导与有理 Cayley 复算](https://github.com/the-omega-institute/trureturing-books/issues/3058#issuecomment-7247437146)

## A.9 五周期磁通的两次 Cartan 读数 {#sec-ou-appa-period-five-cartan-readings}

固定同一闭合 Abelian 背景与调节质量，设各电荷扇区都有谱隙，指数满足 $I(-a)=I(a)$、$I(a+5)=I(a)$ 和 $I(0)=0$。对嵌入 $(a,-a,a,-a,0)$，用迹为零的生成元 $\operatorname{diag}(1,0,0,0,-1)$ 读取第一轴相对第五轴的行列式荷 $D_a$。沿用本节上表证书的符号约定，$\bar{\mathbf{5}}$ 给第一轴贡献 $-I(a)$，$\mathbf{10}$ 的配对给它贡献 $I(2a)+I(a)$，第五轴的总贡献为 $4I(a)$。于是 $D_a=I(2a)-4I(a)$。取 $a=1,2$，由 $I(4)=I(1)$ 得到

$$
\begin{aligned}
I(1)&=-\frac{4D_1+D_2}{15},\\
I(2)&=-\frac{D_1+4D_2}{15}.
\end{aligned}
$$

在五周期偶表中，要用整数系数的标量线性读数恢复两个独立的整数指数，至少需要两项。对任一非零系数行 $(c_1,c_2)\in\mathbb Z^2$，将指数对平移 $(c_2,-c_1)$ 后，单项读数仍相同。如果每项读数误差至多 $\varepsilon$，每个反演指数的误差至多 $\varepsilon/3$，两项同向等误差时取等。以每个不可约磁块为单位，上表的 $5^4$ 盒磁通样本给出 $(D_1,D_2)=(-7,-2)$，即全盒读数 $(-175,-50)$。除去 $25$ 重简并后，反演给出 $I(1)=2$、$I(2)=1$。同一差值也适用于任意有限电荷周期。在 $|I(a)|$ 最大的电荷上有 $|D_a|\ge 3|I(a)|$，因此全体倍增读数同时为零时，整个周期的指数为零。[推导与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/3137#issuecomment-7248106800)

还可在同一背景上用两个 Cartan 生成元恢复指数。取对角嵌入 $(1,1,1,-2,-1)$，写 $(x,y,z)=(I(1),I(2),I(3))$。$\bar{\mathbf5}$ 与 $\mathbf{10}$ 的权作用给出相对行列式线系数 $(2y,2y,2y,3x-y+z,-x+z)$。第一减第五与第四减第五生成元给读数 $A=x+2y-z$ 和 $B=4x-y$。五周期偶性给 $z=y$，所以在同一背景上 $x=(A+B)/5$，$y=(4A-B)/5$。任一荷非零时，生成元固定背景并非平凡地作用于行列式线，因此等变测度在这条轨道上的值必须为零。 [OmegaMath 对角费米子权](https://github.com/the-omega-institute/trureturing/blob/ec34dca18974c7ccc035a1a2d59d6051dbe6948b/D5/S3/Quantum/Gauge/SU5SO10GrandUnification4D.lean#L409)

在调节器质量 $139/40$ 的 $5^4$ 磁通例中，二十五个相同的磁通块给出 $(x,y)=(50,25)$ 与 $(A,B)=(75,175)$，中性部门在该质量也有谱隙。全表示指数为 $(225,250)$，故中心指数 $-225+2(250)$ 模五为零。例中的 Cartan 障碍在平凡中心特征下仍然存在。

## A.10 横向平方边长比的最短路证书 {#sec-ou-appa-regge-edge-ratios}

沿用[第 10.2.2 节](ch10-regge-gravity-and-spin2.md#sec-ch10-conformal-shear)的周期格和边比约束。

令 $t=\log_r u$，并记最大横向平方边长比为 $R(t)$。精确枚举给出以下最短路上界，且各段在指定范围内可达。

| $t$ 的范围 | $\log_r R(t)$ |
|---|---:|
| $[0,1/7]$ | $12t$ |
| $[1/7,1/6]$ | $1+5t$ |
| $[1/6,1/3]$ | $11t$ |
| $[1/3,2/3]$ | $2+5t$ |
| $[2/3,1]$ | $8t$ |
| $[1,2]$ | $4+4t$ |
| $[2,3]$ | $6t$ |
| $[3,t_*]$ | $6+4t$ |
| $[t_*,t_*+1]$ | $6+3t+t_*$ |
| $[t_*+1,393/8]$ | $5+4t$ |

枚举保留未被更短且总指数更小的路支配的签名 $(m,n)$。每个终边的最短路距离是 $m+nt$ 的下包络，再取所有横向终边与两类起边的最大值。路径截断由按 $(m,n)$ 字典序求最短路保证。若某终边的最小总指数已经在长度 $n_0$ 处实现，更长的路径不可能改进任何 $t\ge0$ 上的距离。前七段和末段至 $t=39$ 由二轴起边的最短路赋值取等。几何可行性在 $t\le12$ 由正单纯形比较给出，在 $12\le t\le39$ 由 1,057 种局部长度型的 Gram 行列式区间核验。

末段的精确端点 $t_*\approx39.8650639493963$ 由一个必须取等的单纯形决定。在最后一段只有二轴起边可达到图上界。固定起边后，两个取等终边由交换横向坐标互相得到。记起边为 $s$，选定的终边为 $f$，以 $d(e,g)$ 表示比较图中的最短路距离。在满足 $L_s/L_f=r^{d(s,f)}$ 的赋值中，位于任一最短路上的边 $e$ 满足 $L_e/L_s=r^{-d(s,e)}$。这些边包含一个完整四单纯形。将其最大平方边长归一化为一，按顶点对 $01,02,03,04,12,13,14,23,24,34$ 排列的十个长度为 $(q,q,q,q,q,q,q,rq,1,rq)$，其中 $q=r^{-(t+2)}$。它的形状量为
$$
\chi=q^2\left(-\frac3{16}+\frac{3r-r^2}{4}q\right).
$$
$t_*$ 是该形状量等于 $1/16$ 的唯一解。更大的 $t$ 下，该单纯形的形状量低于下限，末段图上界严格不可达。

为实现 $39\le t\le t_*$，取赋值 $r^{-d(s,e)}$ 与 $r^{d(e,f)-d(s,f)}$ 的凸组合，权分别为 $3/4$ 与 $1/4$。每个有序比较在平方边长上是线性不等式。两份赋值满足比较且在起终边具有相同的值，组合保留取等比。其余单纯形的 Gram 行列式在 $[39,40]$ 上通过区间核验，归一形状量均严格大于 $1/16$。延续性保持 Gram 正定。

过了 $t_*$，第一个形状受限分支的斜率为三。用 $D(t)=6+4t$ 记最后一段的图上界指数。若起终边的比为 $r^{D(t)-\delta}$，则在归一化 $L_s=1$ 后，上述单纯形的九条自由边逐项不超过同一型在 $t-\delta$ 的值。在 $t_*$ 的长度型处，Gram 对数行列式对九条自由边的偏导均为正。由凹性及其支撑平面，$\delta<t-t_*$ 会使形状量小于 $1/16$。其他横向边对的图上界不超过 $r^{D(t)-1}$，所以对所有 $t\ge t_*$ 有 $R(t)\le r^{D(t)-\min\{t-t_*,1\}}$。

该界在 $t_*\le t\le t_*+1$ 可达。记从 $s$ 到 $e$ 的最短路径长度为 $n_e$，从 $e$ 到 $f$ 的为 $\ell_e$，此处两者均先按步数最小、再按总指数最小。取 $y=r^{-(t-t_*)}$，将 $t_*$ 处的两份赋值分别乘以 $y^{\max(n_e-1,0)}$ 和 $y^{\max(3-\ell_e,0)}$，然后等权平均。沿任一比较弧，这两个指数各自至多增加一，因此有序比较仍成立。所迫单纯形保持 $t_*$ 处的长度，其他局部长度型经区间检验均满足形状下限。终边比的对数为 $6+3t+t_*$。

从 $t_*+1$ 到 $44$，另一个终边实现 $\log_r R(t)=5+4t$。固定起边为原点处沿两个横向轴的边，用第一轴位掩码 $1$、其余轴掩码 $2,4,8$ 编号。取终边为从 $(3,0,0,1)$ 沿掩码 $8$ 的边。其最短路长度为四，总指数为五。以 $5/8$ 与 $3/8$ 混合该边对的两种端点赋值，得到同一取等比。对 2,985 种局部长度型的 Gram 行列式核验覆盖全区间，形状量均大于 $1/16$。

在 $[44,45]$ 上改取终边为从 $(3,1,1,3)$ 沿掩码 $6$ 的边。先混合端点赋值，再用由局部边定出的最短路势调整几个形状量接近下限的单纯形。先以终点给出的逐边上界截断各个调整后的赋值，再同当前赋值逐点取最大。最小值与最大值都保持所有有序比较，起边和终边的比也保持不变。七次调整的区间核验给出所有单纯形的形状量均大于 $0.06250633$。

较大容差处的证书和上界见[Regge 稳定性附录](appendix-a-regge-stability.md#sec-ou-regge-large-tolerance)。

**锐容差下的边长自由度（手工推导，`ARGUED`）。** 沿用上述局部读数，要求边 Gram 矩阵正定，以及无量纲形状下界 $\chi_\sigma=(24V_\sigma)^2/Q_\sigma^4\ge1/16$，其中 $Q_\sigma$ 是单形 $\sigma$ 内的最大平方边长。在任一单纯形中，若 $q^\sigma_e=1$ 且 $q^\sigma_f=r$，就从边 $e$ 向边 $f$ 画箭头。令 $u=F/r$，有序比较给出 $L_e/L_f\le u$。在锐容差 $F=r$ 上，沿任意有向路径平方边长单调不减，故能沿箭头互达的边必有相同的平方边长。

将一条横向边记作 $(v,S)$，其中 $v$ 是起点，$S$ 是三个横向单位步 $a,c,d$ 的非空子集，也表示这些方向的步长向量之和。横向边之间的箭头恰为

$$
(v,S)\longrightarrow(v+S+x+U,T),
\qquad S\cap T=\varnothing,\quad U\subseteq \{a,c,d\}\setminus(S\cup T),
$$

坐标按模 $4$ 相加。沿单形的坐标链先走 $S$，跨过 $x$ 和任意一组剩余的步 $U$，再走 $T$。从类型 $a$ 经 $c$ 回到 $a$ 的两步路径可平移 $a+c+2x$，也可多走一步 $d$。有限周期格上，反复走同一返回路径可实现该平移的逆，故两条路径的位移之差给出平移 $d$。交换 $c,d$ 也能得到平移 $c$。在类型 $c$ 上同理可平移 $a$，先从 $a$ 到 $c$，再返回并抵消往返位移，就在类型 $a$ 上实现了平移 $a$。两步和三步返回路径沿第一轴的位移分别为 $2x$ 和 $3x$，扣除横向平移后便能生成 $x$。因此三个单轴类型的所有平移都能互达，每个双轴类型也可经剩余的单轴类型往返。这些回路同时给出上面的容差下界。

箭头的终点总在跨过 $x$ 之后，因此不含 $x$。若起点也是横向边，两端的方向集就不相交，任何一端均不能含三个横向方向。故除上述互达类 $C$ 的 $6\cdot4^4=1536$ 条边外，每条边自成一个等长类。取含 $x$ 的边平方长 $999/1000$，上述互达类取 $1$，三个横向方向的边取 $1001/1000$。每条跨类箭头严格递增，且任意两边的比不超过 $1001/999<r$。所以除类内箭头对应的紧约束外，所有比值约束都有余量。以等边 Gram 矩阵 $G_0=(I+J)/2$ 为基准，实对称扰动的对角项的绝对值至多为 $1/1000$，非对角项的绝对值至多为 $3/2000$，所以各行绝对值之和至多为 $11/2000$。由 $G_0\ge I/2$ 得 $G\ge(989/1000)G_0$，从而 $\chi_\sigma\ge(5/16)(989/1001)^4>1/16$。

因此，最优度量在上述等长子空间内含有相对开集。其维数为 $3840-1536+1=2305$。固定互达类的共同平方边长为 $1$ 即去掉整体尺度，余下 $2304$ 条边的平方边长可在该见证附近独立微扰。

**锐容差附近的平方边长比（手工推导与精确枚举，`ARGUED / NUM`）。** 当 $u=F/r$ 接近一时，同一箭头图给出锐界。以起点 $(0,S)$ 为第零层，反复取当前层所有后继再去掉已出现的边，得到下一层。平移与横向轴置换只留下两种起点。对 $S=\{a\}$ 与 $S=\{a,c\}$，各层大小分别为

| 起点的步集 | 按距离递增的层大小 |
| :--- | :--- |
| $\{a\}$ | 1, 5, 17, 45, 93, 157, 226, 290, 290, 222, 141, 49 |
| $\{a,c\}$ | 1, 1, 5, 17, 45, 93, 157, 226, 289, 290, 222, 141, 49 |

两种起点都到达 $C$ 中的每条边，有向直径为 $12$。沿回路连乘，边长比首尾消去，给出 $u\ge 1$。沿最短路连乘时，只留下端点之比，所以 $C$ 中任意两边的平方边长比至多为 $u^{12}$。

若 $u^{12}\le 1000/999$，取距某条边最远可达 $12$ 步的起点 $s$，并令 $L_e=u^{-d(s,e)}$（$e\in C$）。箭头 $e\to f$ 满足 $d(s,f)\le d(s,e)+1$。含 $x$ 的边取 $999/1000$，跨三个横向轴的边取 $1001/1000$。含 $x$ 的边只能是箭头的源点，跨三个横向轴的边只能是终点或不在箭头上，因此 $C$ 外的箭头端点也满足 $L_e/L_f\le u$。所有平方边长之比至多为 $1001/999<r$，所以同读数边对与反向的异读数边对也满足容差。

这些平方边长与 $1$ 的差至多为 $1/1000$，所以上述 Gram 与形状下界适用于整个构造族。起点 $s$ 与距离 $12$ 的边恰好达到比值 $u^{12}$。因此狭窄容差区间内，$C$ 上最大平方边长比精确等于 $(F/r)^{12}$。特别地，$F=r$ 时 $C$ 中所有边的平方边长相同。

**有限形状读数的容差（手工推导与精确枚举，`ARGUED / NUM`）。** 对上面的局部读数，选取一份周期平方边度量 $L$，要求各单纯形的 Gram 矩阵正定且 $\chi_\sigma\ge1/16$。每个单纯形内的每对有序边都须满足 $L_e/L_f\le Fq_e^\sigma/q_f^\sigma$。令 $u=F/r$。零指数比较组成的闭路给出 $1\le u^n$，其中 $n>0$ 是闭路长度。故容差因子必须满足 $F\ge r$。全部平方边长取 $1$ 即达到这个阈值。记 $E_{\mathrm{tr}}$ 为沿一条或两条横向坐标轴前进的 $1536$ 条边。在 $r^{1/7}\le u\le r^{1/6}$ 内，对所有可行度量 $L$ 和所有有序边对 $(e,f)\in E_{\mathrm{tr}}^2$ 取最大值，得到 $\max_{L,\,(e,f)\in E_{\mathrm{tr}}^2} L_e/L_f=ru^5$。

把有序比较 $e\to f$ 的上界写成 $r^ku$，其中 $k=1+\log_r(q_e^\sigma/q_f^\sigma)\in\{0,1,2\}$。沿 $n$ 步路径使用 OmegaMath 的端点消去，中间边长约去，得到上界 $r^mu^n$，其中 $m$ 为沿途 $k$ 之和。枚举从原点出发的一轴边和二轴边即可覆盖所有起点，其他起点由平移及横向坐标置换得到。对给定步数，逐条弧更新到达各边的最小总指数。仅使用 $k=0$ 的弧时，一轴起点到所有横向边至多需 $11$ 步，二轴起点到其中 $49$ 条边需要 $12$ 步，其余至多需 $11$ 步。 任取两条不同的横向边，往返的零指数路径便组成所需闭路。到这 $49$ 条边均有总指数为 $1$ 的五步路径。所有横向边对的上界因此为 $\max(u^{11},ru^5)$，在该区间内等于 $ru^5$。

固定二轴起点 $s=\{(0,0,0,0),(0,1,1,0)\}$。在区间两端分别以 $1+7k$ 和 $1+6k$ 为弧权，求得到边 $\{(0,0,2,1),(0,0,3,2)\}$ 的整数最短距离为 $12$ 和 $11$。这恰是两端 $ru^5$ 的指数，底数分别为 $r^{1/7}$ 和 $r^{1/6}$。每条路径的因子除以 $ru^5$ 后，其对数关于 $\log u$ 是仿射函数。两端该函数非负，故整段内也非负。取 $L_e$ 为 $s$ 到 $e$ 的最小路径因子的倒数。最短路径不等式保证全部有序比较成立，选定的横向边对恰达到 $ru^5$。

右端点的整数最短路径到达全部 $3840$ 条边，最大距离为 $16$。最小路径因子随 $u$ 非减，所以在整段上都有 $r^{-3}\le L_e\le1$。令 $a=r^{-3}$。以单纯形首顶点为基点所得 Gram 矩阵，相对于等边 Gram 矩阵 $G_0$ 的改变量绝对行和至多为 $4(1-a)$。由 $G_0\ge I/2$ 可得二次型下界 $G\ge (1-8(1-a))G_0$，从而 $G$ 正定且 $\chi_\sigma\ge (5/16)(1-8(1-a))^4>1/16$。在右端点，逐单纯形的整数比较和有理区间计算还分别复核了 $614400$ 项有序约束和 $6144$ 个单纯形的 Gram 正定性与形状界。

**较大容差下的横向平方边长比（手工推导与精确枚举，`ARGUED / NUM`）。** 在相邻区间 $r^{1/6}\le u\le r^{1/3}$ 内，对同一组可行度量和有序横向边对取最大值，得到 $\max_{L,\,(e,f)\in E_{\mathrm{tr}}^2} L_e/L_f=u^{11}$。在公共端点 $u=r^{1/6}$，两个表达式满足 $ru^5=u^{11}$。对每个 $u>r^{1/3}$，这些横向边对的平方边长比都有同一个严格低于 $u^{11}$ 的上界。

用整数权 $1+6k$ 求最短路，单轴与双轴起点到横向目标的最大距离分别为 $10$ 与 $11$。可用广度优先搜索复核这两个数，搜索状态记录当前边和累计指数 $m\le4$，再对各状态的步数 $n$ 取 $n+6m$ 的最小值。预算以外的路径已有 $m\ge5$。由于 $r\le u^6$，枚举所得路径在整个区间都给出上界 $u^{11}$。

在子区间 $r^{1/6}\le u\le r^{1/4}$ 内，从上述双轴边 $s$ 到目标 $t_1=\{(3,3,0,1),(3,3,1,2)\}$，用整数权 $1+6k$ 与 $1+4k$ 分别求得最短距离 $11$ 与 $11$。每条路径的对数上界减去 $11\log u$ 是 $\log u$ 的仿射函数，在两端都非负。上述最短路径度量因此满足 $L_s/L_{t_1}=u^{11}$。

在 $u=r^{1/4}$ 处，从 $s$ 到全部 $3840$ 条边的最大整数距离为 $14$，故此子区间内有 $r^{-4}\le L_e\le1$。在该端点，独立区间计算复核了 $614400$ 个有序比较和全部 $6144$ 个单纯形的 Gram 正定性与形状界。

以 $1+4k$ 为弧权时，最短距离为 $11$ 的横向目标分别有 $0$ 个和 $14$ 个。其余目标已有满足 $n+4m<11$ 的路径。这些路径在 $u\ge r^{1/4}$ 时一直给出严格低于 $u^{11}$ 的上界。对这 $14$ 个目标，逐个记录每个累计指数 $m$ 所需的最少步数 $n$，只须搜索 $m\le4$。所得最短路包含 $11$ 步、$m=0$ 的路径和 $5$ 步、$m=2$ 的路径，且全部路径在 $u=r^{1/3}$ 时均满足 $n+3m\ge11$。指数预算以外的路径也满足该式。这 $14$ 个目标都在该点达到上界，并在其后受 $r^2u^5$ 严格压低。从同一源边 $s$ 出发，可取目标边 $t_2=\{(3,0,2,2),(3,1,3,2)\}$。

每条通往 $t_2$ 的路径都满足 $n\ge11$ 或 $3m\ge11-n$，因此在 $r^{1/6}\le u\le r^{1/3}$ 上有 $L_s/L_{t_2}=u^{11}$。以 $1+3k$ 为弧权，$s$ 到全部 $3840$ 条边的最短距离至多为 $13$，故上述整段都有 $a\le L_e\le1$，其中 $a=r^{-5}$。把一个单纯形的平方距离矩阵的非对角元素都替换成 $(1+a)/2$，差矩阵的绝对行和至多为 $2(1-a)$。平方距离矩阵乘以 $-1/2$ 后限制到五个顶点坐标的零和子空间，所得 Gram 二次型的最小特征值至少为 $(5a-3)/4>0$。从该子空间换到四条顶点差向量的基，Gram 行列式乘以 $5$。因此 $\chi_\sigma\ge(5/16)((5a-3)/2)^4>1/16$。在右端点以二进有理区间独立核对了 $614400$ 项有序比较及全部 $6144$ 个单纯形的 Gram 正定性与形状下界。

**横向平方边长比的可实现上界（手工推导与精确枚举，`ARGUED / NUM`）。** 在 $r^{1/3}\le u\le r^{2/5}$ 上，仍对上述可行周期度量和 $E_{\mathrm{tr}}^2$ 中的有序边对取最大值，得到 $\max_{L,e,f} L_e/L_f=r^2u^5$。例如，均匀度量 $L_e=1$ 可行，其每个边长平方比都是 $1$。

把每项约束 $L_e/L_f\le Fq_e^\sigma/q_f^\sigma$ 记成从 $e$ 到 $f$ 的弧，弧因子写成 $r^ku$，其中 $k\in\{0,1,2\}$。沿路径相乘时，中间平方边长逐项约去，给出上界 $r^mu^n$，其中 $n$ 是步数，$m$ 是累计指数。平移与横向坐标置换将源边归成从原点出发的单轴、双轴两类。逐个目标枚举路径可得，对每一类源边的每个横向目标，都有同一条路径同时满足 $n+3m\le11$ 与 $2n+5m\le20$。这两式分别是两个端点的上界；把指数写成 $\log_r u$ 的仿射函数，便得到全段的上界。

从双轴源边 $s=\{(0,0,0,0),(0,1,1,0)\}$ 出发，恰有 $14$ 个横向目标在整数弧权 $1+3k$ 与 $2+5k$ 下的最短距离分别为 $11$ 与 $20$。例如可取 $t=\{(3,0,2,2),(3,1,3,2)\}$。每条从 $s$ 到 $t$ 的路径在两端点的因子都至少为 $r^2u^5$，因而在全段上亦然。取 $L_e$ 为从 $s$ 到 $e$ 的最小路径因子的倒数。最短路不等式保证每项比较成立，所以 $L_s/L_t$ 达到该上界。

以 $2+5k$ 为弧权时，$s$ 到全图的最大最短距离为 $23$。由于各路径因子随 $u$ 非减，全段的平方边长都在 $[a,1]$ 内，其中 $a=r^{-5}$。将单纯形的平方距离矩阵与非对角元素均为 $(1+a)/2$ 的等边矩阵比较，差矩阵的绝对行和至多为 $2(1-a)$。平方距离矩阵乘以 $-1/2$ 后在零和子空间上给出 Gram 二次型，最小特征值至少为 $(5a-3)/4>0$。四条顶点差向量的基将行列式乘以 $5$，所以 $\chi_\sigma\ge(5/16)((5a-3)/2)^4>1/16$。在右端点另以二进有理区间核对了 $614400$ 项有序比较及全部 $6144$ 个 Gram 矩阵，所得最小形状下界大于 $0.28898$。

**横向平方边长比的转折容差（手工推导与精确枚举，`ARGUED / NUM`）。** 设 $z=\log_r u$。对同一组度量和有序横向边对，平方边长比的最大值在 $2/5\le z\le2/3$ 为 $r^2u^5$，而在 $2/3<z\le1$ 至少为 $u^8>r^2u^5$。

给每个局部约束 $L_e/L_f\le Fq_e^\sigma/q_f^\sigma$ 一条从 $e$ 到 $f$ 的弧，弧因子为 $r^ku$，其中 $k\in\{0,1,2\}$。沿路径逐项约去中间平方边长，得到上界 $r^mu^n$，$n$ 是步数，$m$ 是累计指数。由平移及横向坐标置换，只需从原点的一轴边和二轴边出发。对每个起点 $s$，初始化 $h_0(s)=0$，其余值为 $+\infty$；按 $h_{n+1}(f)=\min_{e\to f}(h_n(e)+k)$ 递推。每个横向目标都有至多 $12$ 步且 $m=0$ 的路径，所以在 $z>0$ 时只需比较 $0\le n\le12$，取 $nz+h_n(f)$ 的最小值。枚举保留步数与累计指数均未被其他路径同时改进的路径代价，并按这些仿射函数与 $2+5z$ 的交点分段。在 $[2/5,1]$ 内部，交点只有 $1/2$ 与 $2/3$。在两段 $[2/5,1/2]$ 和 $[1/2,2/3]$ 内，对每一对横向边均有一条路径在两端满足 $nz+m\le2+5z$。

从二轴边 $s=\{(0,0,0,0),(0,1,1,0)\}$ 出发，$14$ 个目标在 $2/5\le z<2/3$ 取到上界。在 $z=2/3$ 又有 $8$ 个目标达到相等，其中之一为 $t=\{(0,0,2,0),(0,1,3,0)\}$。这八对的非支配路径代价 $(n,m)$ 恰为 $(4,4),(6,2),(8,0)$，故最小路径指数在 $2/3\le z\le1$ 为 $8z$。取 $L_e$ 为从 $s$ 到 $e$ 的最小路径因子的倒数，最短路径不等式保证所有局部比较，且 $L_s/L_t$ 取到相应路径上界。由此在 $z>2/3$ 有严格超过原上界的有限度量读数。

在 $z=1$，弧的整数权为 $1+k$，从两类横向起点到全部 $3840$ 条边的最大最短距离均为 $8$。路径因子随 $z$ 单调不减，因此两类最短路径度量在整个区间均满足 $a\le L_e\le1$，其中 $a=r^{-8}$。在每个四单纯形上，将平方距离矩阵与非对角元皆为 $(1+a)/2$ 的等边矩阵比较，差的绝对行和至多为 $2(1-a)$。将平方距离矩阵乘以 $-1/2$ 并限制到坐标和为零的子空间，所得 Gram 二次型最小特征值至少为 $(5a-3)/4>0$。四条顶点差基的 Gram 行列式还乘以 $5$，故 $\chi_\sigma\ge(5/16)((5a-3)/2)^4>1/16$。因此上述转折容差在形状受限的有限度量域内实际可达。

**横向读数的六步上界（手工推导与精确枚举，`ARGUED / NUM`）。** 仍取上述局部读数，以 $u=F/r$ 和 $z=\log_r u$ 表示容差。在 $2\le z\le3$ 上，沿第一坐标之外的一条或两条轴前进的 $1536$ 条横向边，其最大有序平方边长比恰为 $u^6$。

将单纯形内的每个比较 $L_e/L_f\le Fq_e^\sigma/q_f^\sigma$ 写为从 $e$ 到 $f$ 的弧，因子为 $r^ku$，其中 $k=1+\log_r(q_e^\sigma/q_f^\sigma)\in\{0,1,2\}$。沿路径相消中间边长，$n$ 步及累计指数 $m$ 给出 $L_s/L_t\le r^{nz+m}$。平移与横向坐标置换把源边归为从原点出发的单轴和双轴两种。对这两个源边以 $2+k$ 为整数弧权求最短路，全部 $3072$ 个目标距离都不超过 $12$。因此每对边都有路径满足 $2n+m\le12$。由 $m\ge0$ 得 $n\le6$，故这条路径对 $z\ge2$ 满足 $nz+m\le6z$。

由双轴源边 $\{(0,0,0,0),(0,1,1,0)\}$ 到靶边 $\{(2,0,2,3),(2,1,3,3)\}$，用整数弧权 $2+k$ 和 $3+k$ 得到的距离分别为 $12$ 和 $18$。一条 $n=6$、$m=0$ 的路径在两端均取等。每条路径的指数随 $z$ 仿射变化，故最短路径指数在整个区间都是 $6z$。将各边的 $L_e$ 取为从该源边到它的最短路径因子之倒数，最短路径不等式确保所有局部比较成立，也使该边对取等。

形状条件可在各单纯形内直接核验。比较不等式给出局部最大与最小平方边长之比至多为 $Fr\le r^5$。将最大平方边长归一为 $1$，则十条平方边长均在 $[a,1]$，其中 $a=r^{-5}$。平方距离矩阵相对非对角元为 $(1+a)/2$ 的等边矩阵的扰动，其绝对行和至多为 $2(1-a)$。在坐标和为零的子空间上，平方距离矩阵乘以 $-1/2$ 所给的二次型最小特征值至少为 $(5a-3)/4$。换到四条顶点差构成的基，行列式乘以 $5$，因此每个比较可行的正平方边长指派都给出正定 Gram 矩阵，且 $\chi_\sigma\ge5((5a-3)/4)^4>1/16$。

## A.11 有限速率混合中的曲率符号分辨 {#sec-ou-appa-regge-rate-mixtures}

沿用[第 10 章](ch10-regge-gravity-and-spin2.md#sec-ch10-conformal-shear)的体积平移实验与形状律。

有限混合仍可从精确曲线辨号，但允许速率个数增长时，两符号的曲线可以一致地任意接近。记上述共同曲线的零平移均值为 $X>0$。对任意整数 $N\ge1$，在均值等于 $iX/N$（$1\le i\le N$）的平移处各匹配一次。每个给定均值乘以配分函数后，对裸速率律给出一个线性条件。由卡拉泰奥多里定理，每个符号至多用 $N+1$ 个正权速率就能精确匹配这 $N$ 个值。均值随平移递减至零，故两条有限混合曲线在零平移都取 $X$，且在整个 $b\ge0$ 上相差至多 $X/N$。[一般矩阶的正密度构造与有限混合误差界](https://github.com/the-omega-institute/trureturing-books/issues/1604#issuecomment-7252789930)

在平移点同时匹配几个体积矩，所需速率数可以大幅减少（手工推导，`ARGUED`）。固定径向幂 $v^{k-1}$、$k>0$、$|hT|\le A$ 和裸速率下界 $\lambda_0>0$。以上述两符号的共同体积律为目标，令 $D=2k+A^2/(2\lambda_0)$。对每个整数 $p\ge1$，两侧都能保持零平移均值 $X$，并满足

$$
\#\{\lambda_i\}\le 1+\frac{p(p+1)}2,\qquad
\sup_{b\ge0}|m_+(b)-m_-(b)|\le \frac{4D\,4^{2D}}{\lambda_0}\,2^{-p}.
$$

取 $q=2^j\lambda_0$，$a=q-\lambda_0$，其中 $0\le j<p$。在平移 $a$ 匹配前 $n=p-j$ 个归一化体积矩。每个矩乘回配分函数后都给出一个关于裸速率律的线性约束。目标向量是这些约束函数的重心，属于其值域的凸包。在彩色卡拉泰奥多里定理中令各颜色对应同一值域，即得上述速率个数。再加一个可积的裸速率观测量，只需多留一个速率。[有限点选择定理](lean:D5/S3/Geometry/ColourfulCaratheodory.colourful_caratheodory)

为什么后面的平移点可以少匹配几个矩？记两条有限混合曲线的配分函数为 $Z_\pm$，$N_\pm=-Z_\pm'$。匹配体积矩使 $F=N_+Z_--N_-Z_+$ 在 $a$ 至少有 $n$ 阶零点。令 $u=a-q/2$。在半平面 $\Re z>u$，拉普拉斯积分的正性给出 $|F(z)|\le Z_+(u)Z_-(u)(m_+(u)+m_-(u))$。映射 $w=(z-a)/(z-a+q)$ 将半平面映到单位圆盘，把 $[a,a+q]$ 映到 $[0,1/2]$。对 $F/w^n$ 用最大模原理，在这段实区间上便多得因子 $2^{-n}$。对固定速率和形状作径向分部积分，再用 $A\sqrt v/2\le(\lambda+t)v/2+A^2/[8(\lambda+t)]$，得到 $m_\pm(t)\le D/(\lambda_0+t)$（$\lambda_0+t\ge\lambda_0/2$）。积分此界得 $Z_\pm(u)/Z_\pm(b)\le4^D$。除以 $Z_+(b)Z_-(b)$ 后，均值差的界正比于 $2^{-n}/q=2^{-p}/\lambda_0$。在余下的半直线上，两个正均值各自已降到 $D/(2^p\lambda_0)$ 以下或取等。

在上述两点形状律中取 $k=\lambda_0=1$。两符号可以共用五个裸速率 $(21,29,30,120,160)/20$ 和裸均值 $199/100$。在平移零匹配前两个体积矩、在平移一匹配均值，即可连同总权和裸均值解出各自的五个权重，每个都大于 $0.008$。区间计算给出 $3.26\times10^{-6}<|m_+(4)-m_-(4)|\le\sup_{b\ge0}|m_+(b)-m_-(b)|<4\times10^{-6}$。取逐点中值作观测，即使这些速率和裸均值已知，$2\times10^{-6}$ 的绝对误差也足以掩盖符号。[五速率算例的区间复算与一般误差界](https://github.com/the-omega-institute/trureturing-books/issues/1604#issuecomment-7255686046)

当六个体积均值与裸速率均值都要求精确相合时，曲率符号的歧义可以只出现在一条窄带内（手工推导与有理证书，`ARGUED`）。仍取 $k=1$ 和上述两点形状律，形状与原始速率独立。固定六个平移 $b_j=(j-1/(2j))^2-2$（$1\le j\le6$）。正支耦合为 $h>0$，补偿速率 $x=\lambda-h^2$ 取 $(5/2,7/2,9/2)$，概率为 $(1/5,3/10,1/2)$。负支耦合为 $-t$，其补偿速率 $w=\lambda-t^2$ 可取 $I=[l,u]=[15/8,5]$ 上的任意概率律。在充分小的共同耦合邻域，存在使七项相合的负支律当且仅当 $t_u(h)\le t\le t_l(h)$，其中

$$
t_u(h)=h+0.042427496\ldots\,h^2+O(h^3),\qquad
t_l(h)=h+0.043739350\ldots\,h^2+O(h^3).
$$

因此等模反号时，六点完全相合仍会留下裸速率均值差。带的两端分别由新增速率固定在 $u$ 和 $l$ 的四原子律取得。裸均值使用体积加权前的概率。

将负支配分函数乘回读数差，就得到关于速率律的六个线性条件 $\int F_j\,d\nu=0$，其中 $F_j(w)=(D-m_{+,j})f_{-t,w}(b_j)$、$D=-\partial_b$，$f_{\beta,w}(b)$ 是 $e^{-(b+w)v}e^{-\beta^2v}\mathbb E e^{\beta T\sqrt v}$ 在正体积上的积分。零耦合时令 $R_j(w)=F_j(w)|_{h=t=0}$。对 $y\in\{l,u\}$，作六列矩阵 $B_y$，其列为 $R(x_1)-R(x_3)$、$R(x_2)-R(x_3)$、三个 $R'(x_i)$ 和 $R(y)-R(x_3)$。令 $d_y=(x_1-x_3,x_2-x_3,1,1,1,y-x_3)$、$L_y=d_y B_y^{-1}$。有理消元给出可逆性，故小耦合下可调整三枚旧槽和四个归一化权重以匹配六点。形状因子用《OMEGA 数学》§8.1 的射流乘法展开为 $1+z^3/3+O(z^4)$，其中 $z=\beta\sqrt v$。设 $s_{ji}=b_j+x_i$、$U_j=(\sqrt\pi/4)\sum_i a_i(5/2-m_j^0s_{ji})/s_{ji}^{7/2}$，其中 $a_i$ 是参照概率，$m_j^0$ 是零耦合参照读数。则新权重的首项为 $(h^3+t^3)(B_y^{-1}U)_6>0$。补偿均值的首项变化为 $(h^3+t^3)L_yU$。

为什么端点在任意正混合中仍是极值？为每支四原子律作 Hermite 插值，使 $w-c_y-\widetilde L_y F(w)$ 在三枚移动槽有双零点，在 $y$ 有单零点。这使 $c_y$ 等于该支的补偿均值。零耦合时 $c_y=19/5$、$\widetilde L_y=L_y$。将 $w-c_y-L_yR(w)$ 乘以 $\prod_j(b_j+w)^2$，再除以 $(w-y)\prod_i(w-x_i)^2$，所得六次多项式在 $I$ 上的 Bernstein 系数全部为正。其最小系数对 $l$ 大于 $409656$、对 $u$ 大于 $705731$。小耦合下，七阶合流差商的连续性保持除去这些零点后的严格正号。因此线性条件 $\int F\,d\nu=0$ 夹住补偿均值 $c_l\le\int w\,d\nu\le c_u$。在同一耦合对上混合两端的概率律可实现所有中间值。

换回裸均值后，端点差为 $t^2-h^2+(h^3+t^3)L_yU+O(h^4+t^4)$。每个端点差在 $h/2\le t\le2h$ 内随 $t$ 递增，且有唯一零点。对该区间之外的小耦合，$t^2-h^2$ 给出符号。根满足 $t_y(h)=h-(L_yU)h^2+O(h^3)$，即上式两界。这个算例固定了正支参照与两点形状律，耦合邻域由连续性保证。[耦合带推导与有理证书](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7269847195)

当一个参照混合已知时，速率的分散程度也能提供辨号信息（手工推导与有理证书，`ARGUED`）。回到第 10.2.2 节的 $k=1$、两点形状律与六个固定平移 $b_j=(j-1/(2j))^2-2$。取参照的补偿速率 $x=(5/2,7/2,9/2)$ 与原始混合权重 $a=(1/5,3/10,1/2)$。参照耦合记为 $\alpha\ge0$。共同平移 $\lambda=x+\alpha^2$ 不改变方差，故参照的裸速率方差为 $61/100$。负支耦合记为 $\beta\le0$，其补偿速率律 $\nu$ 为 $[15/8,5]$ 上的任意概率律。在零耦合的充分小邻域内，存在常数 $C>0$ 使得

$$
C\|m_--m_+\|_\infty+\operatorname{Var}_-(\lambda)-61/100
\ge \alpha^3-\beta^3 .
$$

精确匹配六点体积均值时，负支的裸速率方差至少为 $61/100+\alpha^3-\beta^3$，故在 $\alpha>\beta$ 时严格大于参照方差。在 $\alpha=\beta=0$ 时，两支可取同一速率律达到等号。方差按体积加权前的原始概率取值。上式中的方差差值取绝对值后，同一下界依然成立。即使另行校准裸速率均值，这两个界也适用。

为复算这个例子，记 $m_j^0$ 为参照在零耦合的读数，$R_j(w)=(b_j+w)^{-2}-m_j^0(b_j+w)^{-1}$，并设 $q(w)=(w-19/5)^2-61/100$、$p(w)=\prod_i(w-x_i)^2$。用六列矩阵 $B$ 记录五个混合方向和一个辅助取值。各列依次为两个 $R(x_i)-R(x_3)$（$i=1,2$）、三个 $a_iR'(x_i)$，以及 $R(y)-R(x_3)$，其中 $y=15/8$。定义行 $L$，使 $LB$ 的各项为把这些列中的 $R$ 换成 $q$ 的结果，末项再减去 $p(y)/100$。定义 $\ell$ 使 $\ell B=(0,0,0,0,0,1)$。清分母 $P(w)=\prod_j(b_j+w)^2$ 后，$P(q-LR)/p$ 和 $P\ell R/p$ 都是多项式。这两个多项式在 $[15/8,5]$ 上的 Bernstein 系数最小值分别大于 $12\,960\,239$ 和 $182\,342\,393$。把 $w=15/8+(25/8)t$ 代入并用 $\sum_{j=0}^i c_j\binom{i}{j}/\binom{n}{j}$ 可将幂基系数 $c_j$ 转成第 $i$ 个 Bernstein 系数，其中 $n$ 是多项式的次数。

令 $U$ 为形状三阶项对未归一化读数残差的贡献。《OMEGA 数学》§8.1 的射流乘法在这里给出 $e^{-s^2}(2e^{-s}+e^{2s})/3=1+s^3/3+O(s^4)$。取 $t_{ji}=b_j+x_i$，则 $4U_j/\sqrt\pi=\sum_i a_i(5/2-m_j^0t_{ji})/t_{ji}^{7/2}$。用有理上下界夹住平方根可得 $16/5<4LU/\sqrt\pi<33/10$。这给出 $LU>1$。

$\ell R$ 的保号使 $\int p$ 受 $\|\int R\|_\infty$ 控制。对任意六阶光滑的速率观测量，用前五列匹配三槽的取值差和导数，则扣除参照平均后的剩余项可被 $p$ 除尽，因而其均值变化同样受 $\|\int R\|_\infty$ 控制。将体积均值差乘回负支配分函数，在小耦合下展开，得 $\int R=(\alpha^3-\beta^3)U+O(\|m_--m_+\|_\infty)+o(\alpha^3-\beta^3)$，余量对区间内的负支概率律一致。由 $\int q\ge L\int R$，从 $\int q$ 中扣除补偿速率均值差的平方 $(\int w\,d\nu-19/5)^2$，即得方差差值的下界。在 $\|m_--m_+\|_\infty\le\alpha^3-\beta^3$ 时，该平方为高阶项。读数差更大时，增大 $C$ 即可。取同一补偿速率律和等模异号耦合，裸均值与方差均精确相等，读数只差三阶，故分辨尺度为三阶。[方差下界与有理证书](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7269845847)

若速率个数固定，且 $m(0)\ge x>0$，则对已知的不对称形状律和固定的 $h>0$，任一正长度的紧平移区间 $I\subset[0,\infty)$ 上，两类可行符号的曲线仍有严格正的一致距离。以零平移配分占比作权，将速率空间补上 $\lambda=\infty$。单速率均值为 $O(1/\lambda)$，故其归一化体积律在该端点趋于零体积点质量，均值曲线在紧平移区间上连续延拓。均值下界保证每侧都保留有限速率的正质量。若两条极限曲线在 $I$ 上一致，则拉普拉斯唯一性给出同一体积律。在正体积部分，有限速率之和的对数仍是 $w=\sqrt v$ 的偶函数，而 $\log M(\pm h w)$ 的首个非零奇次系数可辨号。两个紧集因此不交。固定 $X$ 时，最小距离随速率个数增长的最优渐近阶仍待确定。

## A.12 有限相位窗的阈值偏移与带宽切换 {#sec-ou-appa-phase-window-thresholds}

[第 3.4 节](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-4)选取了第 11422 至 11440 个正零点。同一窗口也可校准[共享算术钟](ch12-shared-arithmetic-clock.md#sec-ch12)的读数误差。取 $A=\gamma_{11431}$，把等权分布的前两次读数作为输入，再让十九个零点的非负权重自由变化，要求总权为一并复现这两次读数。第三次读数的下界在第 11422、11434、11435 个零点上取到，上界在第 11427、11428、11440 个零点上取到。Arb 区间运算逐一核对了全部 $969$ 个三点支撑，所得上下界相差约 $4.52569\times10^{-12}$。整段共享同一编码 $\lfloor 2^{36}F(3)\rfloor=6871704241$，第 37 位在两端不同。

若前两次读数各有至多 $\varepsilon$ 的独立绝对误差，达到编码上边界所需的最小 $\varepsilon$ 介于 $4.83845210063719\times10^{-12}$ 与 $4.83845210063721\times10^{-12}$ 之间。在上界的三个零点上用 $1,k_1,k_2$ 线性插值 $k_3$，所得平面在窗口内其余零点上严格高于 $k_3$。第一次读数下移、第二次读数上移相同的临界量时，三个插值点的权重仍严格为正，第三次读数恰到下一编码。[区间证书与复算程序](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7262310998)

若支撑点也可移动，约束误差的读数可能来自短于最大滞后的某一阶。以第三章 [@thm-ou-ch03-fejer-gap] 的凯莱单位相位为出发点，取正的合成无量纲高度 $h$，令 $z=(ih-1)/(ih+1)$、$X=\operatorname{Re}z$。每组在两个高度上取概率权重，并用同一组权重读取 $f_j(h)=h^2/(h^2+j^2)$ 的均值（$j=1,2,3$）、高度均值与托普利茨矩阵 $T_{ij}=\mathbb{E}[z^{j-i}]$（$0\le i,j\le N$）的主子式。矩阵秩至多为二，随准备改变的主子式只有 $D_k=1-|\mathbb{E}[z^k]|^2$（$1\le k\le N$）。用各道读数的最大绝对差 $E$ 归一化。

取 $N=128$、$w=15/N^4$，四个高度为 $h_i=2+w d_i$，其中 $d=(10,109,2459,2460)/1000$。相位都落在从 $\arccos(3/5)-w$ 到 $\arccos(3/5)$ 的窗内。解有符号权重 $m_i$，令它们对 $1,f_2,h,f_2-25f_1/16$ 的加权和依次为 $0,1,-1,(15/32)(19/5)/N^2$。将正、负部分各自归一化，得到两组两点分布。

有理数复算给出 $\Delta D_{91}/E\approx0.957310151$，在所有滞后中绝对值最大，而 $\Delta D_{128}/E\approx0.032750623$。均值 $\mathbb{E}[X^2]$ 的读数差满足 $N^2(\Delta\mathbb{E}[X^2]/E-288/125)\approx0.605442686$。同样的偏移下，令 $N$ 增大并保持 $N^4w=15$，以 $y=(k/N)^2$ 表示滞后，归一化主子式差趋近 $(19/5)y-(2352/625)y^2$。二次曲线在 $0<y<1$ 处达到最大值，因此只比较最长滞后会漏掉主要约束。

仍取 $N=128$，把窗宽改为 $w=23/N^4$，并把第四个加权和中的 $19/5$ 改为 $479/100$。同样的复算给出 $\Delta D_{82}/E\approx0.991479593$ 与 $\Delta D_{128}/E\approx-0.986557305$，内部峰值和最长滞后以相反符号逼近误差上限。[推导与有理数复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7266307480)

若只保留 $D_k,D_N$，两侧窗沿的间距也会左右增益。取 $L=2\pi$、$k^2/N\to6/L$、$s_N=(k/N)^2/N^3$，相位窗从 $\arccos(3/5)-L/N$ 延伸到 $\arccos(3/5)$。分别从两侧窗沿向内量，以 $L^3s_N$ 为单位，取上沿合成深度 $(1/100,7/100)$ 和下沿合成深度 $(1/100,3/100)$。第一组配对上沿浅点与下沿深点，第二组用另两点。六道读数是高度均值、三道 $f_j$ 的均值及 $D_k,D_N$。令 $\delta=s_N/N^2$，拟合两组权重，使高度均值差为 $-9L^5\delta/1280$，$D_k$ 差为 $9L^5\delta/1280$。

两组的上沿权重都趋于 $1/4$。在 $N=68629$、$k=256$ 时，$E$ 约为所设差值下限 $L^5\delta/200$ 的 $1.406536$ 倍，增益 $|\Delta\mathbb{E}[X^2]|/E$ 约为 $2.474319$，沿此拟合趋于 $928/375>12/5$。交换两侧的深度对后，两侧仍各有两点，上沿间距缩为 $1/50$，下沿间距增为 $3/50$。采用同一差值下限时，交换后的四点在充分大的 $N$ 下无法配出过阈增益。

将四个合成点分别扩成半径 $1/1000$ 的小区间，从每个区间任取一点，仍可拟合出过阈的极限增益。若假定两侧窗沿分别服从强度 $\lambda$ 的独立正弦点过程，四个小区间各至少出现一点的概率为 $\Theta(\lambda^8)$（$\lambda\downarrow0$）。每侧需要一对点，间距为 $r$ 时二点密度的首项为 $\pi^2\lambda^4r^2/3$。[六道读数的拟合、窗沿概率与复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7267928984)

有限相位窗里，若各道读数共用一个加性校准偏移，逐一检验权重的非负性可能低估拟合所需的偏置。沿用凯莱单位相位判据 [@thm-ou-ch03-fejer-gap]，在经典 RH 下，共轭零点对的平方凯莱相位为 $e^{\pm i\theta}$，其中 $\theta=4\arctan(1/(2\gamma))$。以下用人工临界线纵坐标作有理算例。令 $t=\cos\theta$，取截断处 $t=1/2$，用 $t_i=(15-i)/16$（$0\le i\le6$）作为允许替代的七个节点。每单位质量在节点 $t$ 给出六项增益 $F_{2k}(\theta)=|\sum_{j=0}^{2k-1}e^{ij\theta}/(2k)|^2$（$1\le k\le6$）及一项质量读数 $1$。各节点的替代权重可任取非负数。

设 $L_0$ 为在编号 $0,1,2,4,6$ 上各取质量 $1/5$ 得到的七维读数。偏置方向 $v$ 的第 $k$ 项是 $-(4k^2-1)/16$，即 $F_{2k}$ 对 $\sin^2\theta$ 在零处的导数乘以截断处的 $\sin^2\theta=3/4$，质量分量为零。目标取 $L_0-10^{-6}v$，可由七个节点加上 $t=27/32$ 上的非负权重制备，总质量为一。拟合时加上偏置 $\tau v$，并给六项增益各加同一个 $u$、给质量读数加 $(999/1000)u$，其中 $|u|\le10^{-4}$。

**共同偏移下的费耶尔偏置（手工推导与有理复算）。** 七个节点的读数向量组成可逆矩阵，逆矩阵给出拟合所需的七个权重。当 $\tau=0$ 时，逐一检验，每个权重都能在允许的偏移区间内取到非负值。但编号 $5$ 的权重给出下界 $u\ge\ell$，其中 $\ell\approx2.91529\times10^{-5}$，编号 $3$ 的权重给出上界 $u\le h$，其中 $h\approx-8.64522\times10^{-5}$。两个不等式的正权和消去 $u$，给出精确下界 $\tau\ge10^{-6}$。取等号及 $u=0$ 即复现 $L_0$，所以即使放宽偏移上界，最小偏置仍为 $10^{-6}$。 [非负制备、消元证书与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7271847927)

**MODEL**　若还保留三点回路的带符号读数，选择滞后时也要考虑权重和间隔能否稳定反演。以经典 RH 下的凯莱单位圆为背景（见 [@thm-ou-ch03-fejer-gap]），取两个合成相位 $z_\pm=e^{i(\phi\pm x)}$，角度沿固定方向计量。两组测量共用权重 $(1\pm d)/2$，并保留复矩 $m_j=\mathbb E[z^j]$ 的相干性。设 $N=1000$、$t=Nx/\pi\in[1/2,2.29124]$、$P=1-d^2\ge1/20$。对每个等臂三角形 $(0,j,2j)$，记录 $D_j$ 与 $B_j=\operatorname{Im}(m_j^2\overline{m_{2j}})$。

**ARGUED**　对本例比较的两组滞后，在 $t=1000/a$ 处，$D_a$ 与 $B_a$ 的一阶变化都为零。沿 $D_c$ 固定的方向，$B_c$ 也在 $P=2-\csc^2(\pi c/a)$ 处失去一阶灵敏度。取 $(a,c)=(454,337)$ 时，该点的 $P\approx0.09236704$ 落在允许范围内，故四项读数不能给出统一的 Lipschitz 反演界。改用 $(453,338)$，临界值降至约 $0.04739063$，整个所给范围都可稳定反演 $(t,d)$。

交换两个权重会使 $B_a,B_c$ 同时变号。把两者较大的绝对值除以 $|d|P$（在 $d=0$ 处取连续延拓），即可比较不同滞后在全窗内最弱的辨号能力。**CERT**　对 $(453,338)$，两项绝对值在 $t=1000/791$ 相等，归一化量在此取得全窗最小值，介于 $0.41842273$ 与 $0.41842275$ 之间。在 $1\le c\le a\le500$ 且满足统一 Lipschitz 反演要求的整数滞后对中，只有这一对使该最小值达到最大。[稳定性推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7269451689)

回到十九个实际零点，逐步改变带宽，考察完整费耶尔读数与中点读数首次超过占据对角的半径。

采用局部调和权，将 $\gamma_j/(1/4+\gamma_j^2)$ 在十九零点窗内归一化，并以相应的占据对角为阈值。在 $\eta=10^{-3}$ 时，完整读数与仅保留对角及中点配对的读数分别首次严格过阈于 $111532$ 和 $111535$。把带宽降至 $0.000999992750$ 的过程中，完整读数先切换，次序与等权情形相反。两处临界带宽分别为 $\eta_I^{\mathrm{harm}}\in(0.000999997267,0.000999997268)$ 与 $\eta_J^{\mathrm{harm}}\in(0.000999992819,0.000999992820)$。在 $\eta\le\eta_I^{\mathrm{harm}}$ 时，完整读数的首过半径升至 $111533$。在 $\eta\le\eta_J^{\mathrm{harm}}$ 时，中点读数的首过半径升至 $111536$。两次切换之间（$\eta_J^{\mathrm{harm}}<\eta\le\eta_I^{\mathrm{harm}}$），首过半径只差两个单位，整线孤立配对依旧相同。[局部调和权区间证书与复算脚本](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7241230555)

让权重从等权向局部调和权 $q_j$ 线性变化，取 $p_j(\lambda)=(1-\lambda)/19+\lambda q_j$，并以相应的占据对角 $B(\lambda)$ 作阈值。从 $10^{-3}$ 向下调带宽时，切换次序首次反转于 $\lambda_*\in(0.0698340625,0.06983421875)$。在 $0\le\lambda<\lambda_*$ 时，中点读数 $J_\eta$ 先切换。到 $\lambda=\lambda_*$，它在起始带宽、半径 $111526$ 处等于阈值，首次严格过阈的起点半径因而升至 $111527$，完整读数 $I_\eta$ 转而先切换。[首次反转的区间证书](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7241398183)

当 $J_\eta$ 的起点半径仍为 $111527$ 时，$I_\eta$ 的起点半径在 $\alpha\in(0.12207199,0.12207204)$ 处升至 $111522$，仍是 $I_\eta$ 先切换。到 $\beta\in(0.1341334765625,0.134133515625)$，$I_{10^{-3}}(111522)$ 降至 $B(\beta)$，起点半径升至 $111523$，由 $J_\eta$ 先切换的次序恢复。[完整读数跳变的区间证书](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7241612699)

随后 $I_\eta$ 的起点半径保持在 $111523$。中点读数的起点半径升至 $111528$ 与 $111529$ 时，仍是 $J_\eta$ 先切换。到 $\lambda=\chi\in(0.4121722900,0.4121722925)$，$J_{10^{-3}}(111529)$ 降至 $B(\chi)$，起点半径升至 $111530$，于是 $I_\eta$ 先切换。这个次序保持到下一次完整读数的起点半径跳变。设 $\lambda_d\in(0.418858349609375,0.4188583740234375)$ 为 $I_{10^{-3}}(111523)=B(\lambda_d)$ 的边界，则从 $\lambda_d$ 起，$I_\eta$ 的起点半径升至 $111524$，$J_\eta$ 仍从 $111530$ 起步并恢复先切换，直至 $\lambda=0.420$。区间算术在整个比较范围内严格分开两处临界带宽，整线孤立配对始终相同。[中点读数跳变的区间证书](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7241765575) [完整读数升至 $111524$ 的区间证书](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7241915865)

固定局部调和权，把共同阈值提高到 $B+\epsilon$，其中 $0\le\epsilon\le4\times10^{-10}$。在起始带宽 $0.001$，完整读数的首过半径从 $111532$ 升至 $111533$，再升至 $111534$，两处临界偏移量分别在 $(8.3834,8.3835)\times10^{-11}$ 和 $(2.2458,2.2459)\times10^{-10}$ 内。中点读数从 $111535$ 升至 $111536$，临界偏移量在 $(2.2057,2.2058)\times10^{-10}$ 内。各临界值都是原起始半径上的读数减去 $B$，等号处已取较大半径。把带宽降至 $0.000999988$ 时，两种读数对每个偏移量都在带宽区间内部切换。球算术表明，各起始半径上的读数随带宽严格增大，并且在下端点低于它适用的最低阈值。[端点余量的区间证书与复算脚本](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7248717635)

记 $h=0.001$、$\ell=0.000999988$、$a=I_h(111532)-B$、$b=J_h(111535)-B$。当带宽从 $0.001$ 降至 $0.000999988$ 时，只有在 $a\le\epsilon<b$ 时中点读数先完成第一次切换，在其余偏移量上则是完整读数先切换。在中点读数先切换的范围内，同一带宽下，$I_\eta(111533)-J_\eta(111535)$ 在包含两处临界带宽的区间 $[0.000999995,0.001]$ 内始终大于 $3.57\times10^{-12}$。两个读数的带宽导数均小于 $0.031$，所以这两处临界带宽相差超过 $1.15\times10^{-10}$。[区间证书与复算脚本](https://github.com/the-omega-institute/trureturing-books/issues/3190)

在上述偏移范围内，第一次与第二次切换的次序可以不同。当 $a\le\epsilon<b$ 时，完整读数与中点读数的起始半径分别为 $111533$ 和 $111535$。把带宽从 $h$ 降到 $\ell$，中点读数先完成第一次切换。若 $\epsilon\ge d=J_\ell(111536)-B\approx1.273323064\times10^{-10}$，两个读数都会完成第二次切换，此时完整读数先切换，两处临界带宽相差超过 $2.48\times10^{-9}$。在 $\epsilon=d$ 处，中点读数恰在 $\ell$ 切换，因为等于阈值不算严格通过。若 $a\le\epsilon<d$，完整读数仍会完成第二次切换，而中点读数在 $\ell$ 处仍以 $111536$ 为首过半径。整线积分始终只保留同一非对角碰撞。[区间证书与复算脚本](https://github.com/the-omega-institute/trureturing-books/issues/3216)

同一区间 $a\le\epsilon<b$ 内，将带宽降至 $\ell$。若阈值低于 $I_\ell(111535)$，完整读数恰有两次切换，首过半径为 $111535$。阈值达到或超过 $I_\ell(111535)$ 则恰有三次切换，首过半径为 $111536$，相等时第三次切换恰在 $\ell$ 发生。半径 $111536$ 的读数随带宽严格递增，即使在 $\ell$ 处也比阈值区间的上端高出 $1.77569\times10^{-10}$ 以上。[首过半径区间证书](https://github.com/the-omega-institute/trureturing-books/issues/3292#issuecomment-7250260870)

保持十九零点的局部调和权，单独把共同阈值从 $B$ 降为 $B-\delta$，其中 $0\le\delta\le6\times10^{-11}$。在起始带宽 $0.001$ 下，只有当 $\delta$ 超过 $\delta_I=B-I_{0.001}(111531)\in(2.762,2.764)\times10^{-12}$ 时，完整读数的首过半径才从 $111532$ 降至 $111531$。同样，只有当 $\delta$ 超过 $\delta_J=B-J_{0.001}(111534)\in(5.481,5.483)\times10^{-11}$ 时，中点读数的首过半径才从 $111535$ 降至 $111534$。在两个边界上，较小半径处的读数恰等于阈值，因而首过半径仍取较大值。

将带宽降至 $0.000999988$，在 $0\le\delta\le\delta_J$ 时完整读数先切换，在 $\delta_J<\delta\le6\times10^{-11}$ 时中点读数先切换。两种读数在各自的起始半径处均随带宽严格递增，并在区间内各一次达到阈值。比较同一带宽下的两个读数时，共同阈值抵消。只有中点读数的起始半径降至 $111534$ 后，它才在整个带宽区间内低于相应的完整读数，因此缩窄带宽时先达到阈值。整线积分在这一带宽区间内仍只有同一中点碰撞。[区间证书与复算脚本](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7248481700)

回到未作偏移的占据对角阈值。接近纯调和权时，完整读数仍先切换。令 $\lambda$ 为等权与局部调和权线性混合中的调和比例，沿用对应的占据对角作严格阈值。在 $0.980\le\lambda\le1$ 内，中点读数在带宽 $0.001$ 下的首过半径恒为 $111535$。完整读数的首过半径在唯一的 $\lambda_h\in(0.9988720343046,0.9988720343048)$ 处从 $111531$ 升至 $111532$，因为此时 $I_{0.001}(111531)$ 恰好等于阈值。带宽由 $0.001$ 降至 $0.000999988$ 时，完整读数在跳变前、取等处和跳变后都先切换。在整个带宽区间，以各自的起点半径比较，中点读数在跳变前比完整读数高出 $2.21\times10^{-10}$ 以上，自取等起仍高出 $1.35\times10^{-10}$ 以上。[区间证书与复算脚本](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7247844368)

固定十九零点窗内归一化的局部调和权，以 $B+\epsilon$ 为共同阈值。令 $h=0.001$、$\ell=0.000999988$，取 $I_h(111530)-B\le\epsilon<I_\ell(111540)-B$。带宽由 $h$ 降到 $\ell$ 时，整线积分始终只含同一组额外配对，两个有限读数的首过半径却可以有不同的切换次数。区间算术给出相关整数半径上两个读数的带宽导数均为正。对读数 $X=I,J$，半径 $r$ 恰在 $X_\ell(r)-B\le\epsilon<X_h(r)-B$ 时退出首过判定。左端取等时恰在终点切换，右端取等时在起点已经不过阈。两种 Arb 展开均给出切换次数之差（完整减中点）的锐界 $-2$ 和 $2$。如取 $\epsilon=10^{-9}$，完整读数的首过半径始终为 $111538$，中点读数则从 $111538$ 两次切换至 $111540$。[区间证书、取等区间与复算脚本](https://github.com/the-omega-institute/trureturing-books/issues/3366#issuecomment-7251043392)

回到纯局部调和权（$\lambda=1$），容许阈值在占据对角附近变化。记 $L_r=I_{0.000999988}(r)$、$H_r=I_{0.001}(r)$。对 $[H_{111530},L_{111540})$ 内的任意严格阈值，把带宽由 $0.001$ 降到 $0.000999988$ 时，完整读数的首过半径至多切换三次（区间算术证书）。半径 $r$ 恰在阈值落入 $[L_r,H_r)$ 时失去首过资格，因为读数随带宽严格递增，而等于阈值就已不再严格过阈。按两端读数的次序计算这些区间的重叠，恰有三次切换的阈值为 $[L_{r+2},H_r)$，其中 $r=111531,111532,111533,111534$。当阈值落在 $[H_{111537},L_{111538})$ 内时，首过半径始终是 $111538$。[区间证书与复算脚本](https://github.com/the-omega-institute/trureturing-books/issues/3323) 固定十九零点窗内归一化的局部调和权，以 $B+\epsilon$ 为共同阈值。令 $h=0.001$、$\ell=0.000999988$，取 $I_h(111530)-B\le\epsilon<I_\ell(111540)-B$。带宽由 $h$ 降到 $\ell$ 时，整线积分始终只含同一组额外配对，两个有限读数的首过半径却可以有不同的切换次数。区间算术给出相关整数半径上两个读数的带宽导数均为正。对读数 $X=I,J$，半径 $r$ 恰在 $X_\ell(r)-B\le\epsilon<X_h(r)-B$ 时退出首过判定。左端取等时恰在终点切换，右端取等时在起点已经不过阈。两种 Arb 展开均给出切换次数之差（完整减中点）的锐界 $-2$ 和 $2$。如取 $\epsilon=10^{-9}$，完整读数的首过半径始终为 $111538$，中点读数则从 $111538$ 两次切换至 $111540$。[区间证书、取等区间与复算脚本](https://github.com/the-omega-institute/trureturing-books/issues/3366#issuecomment-7251043392)

第 11422–11440 枚零点的有限读数还可用来衡量阈值误差（区间证书，`CERT`）。沿用窗内归一化的局部调和权，将带宽从 $h=0.001$ 降至 $\ell=0.000999988$。记 $H_R(T)=R_h(T)-B$ 与 $L_R(T)=R_\ell(T)-B$，其中 $R=I$ 是完整读数，$R=J$ 是中点读数，$B$ 是占据对角。两种读数各自使用阈值 $B+\varepsilon_R$，并要求两种实际偏移 $\varepsilon_R$ 都落在 $[H_I(111530),L_I(111540))$ 内。半径 $T$ 在降带宽时退出严格过阈的条件是 $\varepsilon_R\in[L_R(T),H_R(T))$。这个区间包含在终点带宽处恰好等于阈值的情形，排除起始带宽处已等于阈值的情形。

在上述偏移范围内，完整读数切换零至三次，中点读数切换一次或两次。因此完整读数比中点读数多切换两次时，两者的次数只能是 $(3,1)$。少切换两次时只能是 $(0,2)$。若两种偏移各自可在同一个闭区间 $[c-r,c+r]$ 内独立变化，这个闭区间就必须落在两种次数都保持固定的某个共同区间 $[a,b)$ 内。取 $c$ 为区间中点可容许任意 $r<(b-a)/2$。右端点的次数会改变，因而闭区间的半径取不到上确界。

多切换两次时，最宽的共同区间是 $[H_J(111534),H_I(111531))$，半宽在 $[2.602645,2.602646]\times10^{-11}$ 内。少切换两次时，共同区间是 $[H_I(111537),L_I(111538))$，半宽在 $[1.377048,1.377049]\times10^{-11}$ 内。无论如何选择共同的标称偏移 $c$，两种偏移若各可能有 $5\times10^{-11}$ 的误差，就无法保证任一方向的两次切换差。[区间证书与复算](https://github.com/the-omega-institute/trureturing-books/issues/3408#issuecomment-7251555039)

### 三次相干功率读数辨认零点权重 {#sec-ou-appa-three-coherent-powers}

取 RH 下前三个正零点纵坐标 $\gamma_1,\gamma_2,\gamma_3$，在这三个已知位置分别放上未知正权 $p_i$，总和为 $1$。每次只读同一制备的相干功率 $C(t)=|\sum_i p_i e^{it\gamma_i}|^2$。在 $t=1/4,1/2,3/4$ 各读一次，就能还原三个权重（手工推导，`ARGUED`）。将 $(1-C(t))/2$ 展开，每一对零点给出一项 $p_i p_j[1-\cos(t(\gamma_j-\gamma_i))]$。三个时刻给出三个线性方程。求出三个乘积后，例如 $p_1=\sqrt{(p_1p_2)(p_1p_3)/(p_2p_3)}$。

读数的时刻也决定了误差的大小。**CERT**　逐项功率误差至多为 $\epsilon$ 时，上述线性反演使每个乘积的误差小于 $0.56\epsilon$（$\epsilon>0$）。若将三个时刻一并减半，最坏乘积误差可达约 $79.43\epsilon$。**ARGUED**　若只取两次读数，即使依第一次功率来选第二个时刻，仍有两种不同的正权制备给出完全相同的读数。先固定第一次的功率，第二次的测量时刻就随之固定。若三个初相位各异，第一次功率略小于一的同一水平集在权重三角形的三个顶点附近各有一段弧。同一条边上的两个弧端点恰好交换权重，故第二次功率在该边的两个端点相等。若三条边的端点值各异，连接最低与最高值的弧和连接最低与中间值的弧有共同的内部读数。若一段弧两端等值，连续的第二读数也无法在该弧内部单射。若两个初相位相同，给第三个相位分配 $1/4$ 或 $3/4$ 权重会得到两条对应端点等值的线段，同一论证适用。若三相位全同，在三角形内部取一小圆，第二读数在某对对径点相等。[两次读数的下界、三次反演与区间计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7269086042)

### 零伸缩附近的有限窗带符号读数 {#sec-ou-appa-finite-sine-mask}

沿用[第 3.2 节](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)定义的有限矩与余弦三次方窗权，取带宽 $B=1/64$，在零伸缩附近改用正弦参考，就能分辨伸缩方向。仍取经典 RH 为输入，在 $|\gamma|\le T=8192$ 上沿用正负两侧按重数计入的零点和权 $w(\gamma)$。固定掩模尺度 $\ell=201/1048576$，用平均值为一的核 $J(x)\propto|\sum_{r=0}^{79}e^{irx}|^4$ 与 $\operatorname{sgn}(\sin x)$ 作圆周卷积。所得奇掩模 $m$ 的绝对值至多为 $1$，最高非零谐波为 $157$。在同一谱制备与已校准的正弦参考下，读数为 $Q(t)=M_T^{-1}\sum_\gamma w(\gamma)m(\ell\gamma)\sin(t\gamma)$，反向伸缩使它变号。

比较正负伸缩 $\pm L$，其中 $L=\pi/16384$。在 $t=\ell$ 处把正弦乘积拆成余弦差，所用显式公式的测试函数支撑落在 $|u|\le B+158\ell<\log 2$，没有素幂项。显式公式先对全谱求和，再用第一李质量乘以 $w(\gamma)(\gamma^2+1/4)$ 在 $T$ 处的递减包络，控制被删谱尾的未归一化质量及矩误差均小于 $10^{-6}$。在保留的正纵坐标 $0<\gamma\le8192$ 上，$\ell\gamma<\pi/2$ 且 $m(\ell\gamma)\ge0$。由于正弦在误差区间内凹，且两端值之差 $2\cos(L\gamma)\sin(10^{-5}\gamma)\ge0$，正向读数在 $[L-10^{-5},L+10^{-5}]$ 上的最小值出现在靠近零的端点。逐项用正弦的凹性比较该端点与 $t=\ell$ 的读数，可得即使两支的伸缩误差各达 $10^{-5}$、报告误差各达 $0.045$，两支报告仍各自离零超过 $0.000408$（条件算例，`CERT`）。[误差界与独立区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7267623853)

### 正权采样下的中点配对消去 {#sec-ou-appa-midpoint-cancellation}

沿用 [§3.4](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-4) 的第 $11427$、$11431$、$11436$ 枚正零点和频差 $\Delta$。由第三章的 [@thm-ou-ch03-imported-rh] 得到单位相位表示。以下书面推导只需 $\Delta>0$。设 $\mu$ 是支撑于 $[-T,T]$ 的非负概率测度，采样时刻可取实数。响应 $K(x)=\int e^{itx}\,d\mu(t)$ 满足 $K(0)=1$ 与 $K(-x)=\overline{K(x)}$，故只需考察正频差。对整数 $m\ge1$，要求 $K^{(k)}(\Delta)=0$（$0\le k<m$）。最小半径和达到它的唯一测度为

$$
\begin{aligned}
T_m &= \frac{m\pi}{2\Delta}, \qquad t_j=\frac{(2j-m)\pi}{2\Delta},\\
\mu(\{t_j\}) &= 2^{-m}\binom{m}{j} \qquad (0\le j\le m).
\end{aligned}
$$

这里借用斯捷潘诺夫方法中让辅助函数及其低阶导数同时为零的一步。写 $y=\Delta t$、$y_j=\Delta t_j$，消去条件等价于 $\int (\Delta t)^k e^{i\Delta t}\,d\mu(t)=0$（$0\le k<m$）。若 $T\le T_m$，在 $[-m\pi/2,m\pi/2]$ 上取 $Q(y)=\prod_{j=1}^{m-1}(y-y_j)$。偶数 $m$ 用 $Q(y)\sin y$，奇数 $m$ 用 $Q(y)\cos y$。每个内节点处两个因子同时变号，端点也是零点。乘以适当的总符号后，乘积非负且仅在 $y_j$ 为零。因为 $Q$ 的次数为 $m-1$，消去条件使这个乘积关于采样测度的积分为零，故所有质量都在节点上。

将节点质量记为 $w_j$，利用 $e^{iy_j}=e^{-im\pi/2}(-1)^j$，得到 $\sum_j(-1)^j w_j y_j^k=0$（$0\le k<m$）。互异节点的 Vandermonde 矩阵给出秩 $m$，等距节点的 $m$ 阶有限差分消去所有次数小于 $m$ 的多项式，因而得到唯一归一化解 $w_j=2^{-m}\binom{m}{j}$。两个端点都有正权重，所以半径不能再短。二项式展开给出该测度的 $K(x)=\cos^m(\pi x/(2\Delta))$，在 $\Delta$ 恰有 $m$ 重零点。[RH 导读 §3.1 的高重数方法](https://github.com/the-omega-institute/riemann-hypothesis-book/blob/7fe3e8cd6906a12c5dc4158d5c8e7842cc2cda0c/books/riemann-hypothesis/zh/ch03-differentiating-integers.md#sec-ch03-stepanov)

也可用格拉姆矩阵检查保留下来的信号。以 $L^2(\mu)$ 中的常函数作参考，取 $v_k(t)=(t/T_m)^k e^{i\Delta t}$（$0\le k<m$）为干扰方向。令 $G$ 为这些方向的格拉姆矩阵，$b$ 为它们与参考函数的内积列。当 $G$ 正定时，减去干扰方向的线性组合后，最小平方残差是舒尔补 $1-b^*G^{-1}b$。在上述节点上，Vandermonde 秩保证 $G$ 正定，消去条件使 $b=0$，故单位参考信号完整保留。[《OMEGA MATH》§12.3 的舒尔补配方](https://github.com/the-omega-institute/trureturing-books/blob/8858ea5af63af2fff72299b73955439e97b4d856/books/omega-math/zh/ch12-algebraic-extensions-and-schur-positivity.md#sec-ch12-lagrange-schur-positivity)

区间计算给出 $\Delta\approx1.6812114283932192\times10^{-6}$，故 $T_1\approx934324.083376$、$T_2\approx1868648.166752$。若三枚输入高度各自独立允许误差至多 $r$，则频差可移动至多 $4r$。保持按名义 $\Delta$ 选定的时刻与权重，当 $0\le r\le\Delta/4$ 时，最坏残余振幅为 $\sin^m(2\pi r/\Delta)$，取各高度误差区间的适当端点即达到上界。二重消去时，要使残余振幅至多 $10^{-8}$，可取 $r\le\Delta\arcsin(10^{-4})/(2\pi)\approx2.6757310965732\times10^{-11}$。[零点区间、精确有限差分与格拉姆矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/3968#issuecomment-7261944445)

若目标是在整个漂移带内压低响应，设实际频差满足 $|x-\Delta|\le\epsilon$，其中 $0<\epsilon<\Delta$。仍要求 $K(\Delta)=0$，并取 $\pi/2\le a=\Delta T\le\pi$。在满足这些条件的非负概率测度中，最小的带内最大振幅为

$$
\frac{\cos((\Delta-\epsilon)T)-\cos a}{1-\cos a}.
$$

取 $q=1-\epsilon/\Delta$、$u=\cos(\Delta|t|)$。函数 $f(u)=\cos(q\arccos u)$ 在 $[\cos a,1]$ 上严格凹。写 $u=\cos y$，则导数 $q\sin(qy)/\sin y$ 随 $y$ 增大而增大，因为 $y\cot y$ 在 $(0,\pi)$ 上严格递减。由于 $\int u\,d\mu=0$，将 $f$ 的端点连弦积分，得到 $\operatorname{Re}K(\Delta-\epsilon)$ 的下界，即上式。$-T$、$T$ 两端各赋权 $1/[2(1-\cos a)]$，剩余权重放在 $0$，便在左端频差达到该下界。对 $0\le b\le\epsilon T$，由 $\cos a\le0$ 和 $\sin a,\sin b\ge0$ 得 $|\cos(a+b)-\cos a|\le\cos(a-b)-\cos a$，右边随 $b$ 增大。因此左端频差也是三点方案在整个误差带上的最坏情形。

例如，要求频差漂移至多 $5\%$ 时，残余振幅至多为参考信号的 $1\%$。最优误差随可用半径增大而不增。区间计算在半径 $1837315.8546057235147$ 与 $1837315.8546057235149$ 处分别给出大于和小于 $0.01$ 的误差，夹住实数时刻的最小半径。限制时刻为整数时，半径 $1837315$ 的最优误差约为 $0.0100001029707020$，而 $1837316$ 处的三点方案给出约 $0.00999998248155974$，所以最小整数半径是 $1837316$。整数时刻的高重数消去仍需另求一般的最小半径。[漂移带推导与相邻整数半径的区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3968#issuecomment-7261976501)

同一频差也可在整数时刻精确消去。连续时间的下界向上取整，给出一至四重消去所需的半径下界 $934325,1868649,2802973,3737297$。这四个下界均可达到。把所选正整数时刻与其相反数等权配对，再用零时刻（如选入）及各对的总质量作为未知量。令 $x_j=\Delta t_j$，第 $k$ 条消去方程的系数为 $x_j^k\cos(x_j+k\pi/2)$。在各例选取 $m+1$ 个非负时刻，逐列删去后所得子式带交错号同号且严格离零，归一化即为正权。该取整结论经这三枚零点的区间证书验证，一般整数采样的最小半径仍待求定。[一至四重的精确整数证书](https://github.com/the-omega-institute/trureturing-books/issues/3968#issuecomment-7262048527)

单个近中点的消去只控制一个频差。对编号 11422 至 11440 的整窗，写 $z_i(t)=e^{it\gamma_i}$。四阶读数用到无序相位乘积 $z_i z_j$（允许 $i=j$），称为占据相位。全部 190 个占据频率 $\gamma_i+\gamma_j$ 已逐项验证互异。若要求每对不同占据的交叉读数都为零，可从上面的二重采样出发，对其余每种非零频差 $d$ 卷积一项在 $\pm\pi/(2|d|)$ 各取一半的时间分布（$d$ 与 $-d$ 共用一项）。各项都在所针对的频差处乘零，在零频处乘一。区间求和给出一个实数采样半径小于 $1884849$ 的充分构造。[整窗的频差与半径证书](https://github.com/the-omega-institute/trureturing-books/issues/3968#issuecomment-7262048527)

时刻数受另一项约束。把常函数 $1$ 和所有 $z_i\overline{z_j}$（$i\ne j$）放入一个格拉姆矩阵。两个相位比的内积等于一对占据相位 $z_i z_l$、$z_j z_k$ 的交叉读数。与常函数配对时，可在分子和分母同时乘上同一个零点相位，仍得到不同占据的交叉读数。不同的相位比因此正交，每个函数的平方范数都是一。若用 $s$ 个实数时刻采样，该矩阵可由 $s$ 行的加权相位矩阵生成，故 $s\ge 1+19\cdot18=343$。若恰有 343 个时刻，方阵的行也须正交归一，因此各时刻等权。对任意两个时刻之差 $v$，行内积为零要求 $\left|\sum_i e^{iv\gamma_i}\right|^2=18$。能否在这个零点窗用 343 个时刻实现所有条件仍待确定。[《OMEGA MATH》的格拉姆正性](https://github.com/the-omega-institute/trureturing-books/blob/8858ea5af63af2fff72299b73955439e97b4d856/books/omega-math/zh/ch06-bargmann-gram-spherical-trigonometry.md) · [整窗的秩证书](https://github.com/the-omega-institute/trureturing-books/issues/3968#issuecomment-7262096836)

如果只要求每对不同占据的交叉振幅至多为 $\epsilon$，同一矩阵 $G$ 的对角元仍为一，每个非对角元的模至多为 $\epsilon$。记 $D=343$。对非零本征值使用 Cauchy–Schwarz 不等式，得到

$$
s\ \ge\ \frac{(\operatorname{tr}G)^2}{\operatorname{tr}(G^2)}
\ \ge\ \frac{D}{1+(D-1)\epsilon^2}.
$$

逐对容差为 $1\%$ 时仍至少要 332 个时刻。这里的误差逐对约束占据交叉振幅。若只对加权四阶和给定容差，各交叉项可相互抵消，需要另作估计。以上支撑数界是基于经典 RH 单位相位与已核对频差的手工推导。[逐对误差与同时高重数消去的证书](https://github.com/the-omega-institute/trureturing-books/issues/3968#issuecomment-7262096836)
