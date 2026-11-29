# 附录 A 复算仓库结构、核心脚本与证书索引

本附录完整索引本书五卷十五章所依赖的上游研究与复算目录 [`experiments/ch39-omega-research/`](https://github.com/the-omega-institute/trureturing-experiments/tree/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research)（归档于组织实验库 [`the-omega-institute/trureturing-experiments`](https://github.com/the-omega-institute/trureturing-experiments)，本书固定快照提交 `ba0ac9539cdb641744054bf3a0398494f4cba1c8`）。

以下五节依次给出：上游复算目录的顶层架构、数据支撑与十份核心专题档案；独立 Lean 4 整数压缩证书 `replay/ShellProjection.lean` 的代数结构与全部定理导读；按全书十五章归类的 34 支代表性 Python / `python-flint`（Arb）/ SymPy 复算脚本永久链接；本地复现依赖、标准运行命令与失败即中止的断言规程；以及临界弦长的边束计数。关于本仓库外接的 `trureturing@dev` 冻结声明与编译期实时统计，请参阅 [附录 B §B.4](appendix-b.md#sec-ou-appb-live-stats)。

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

下表从 `replay/` 的 1,668 支脚本中精选 34 支最具代表性的核心证书，按全书五卷十五章的逻辑顺序排列。每条链接均指向快照提交 `ba0ac9539cdb641744054bf3a0398494f4cba1c8` 下的真实源码，并与 §A.1 中对应专题档案的推导节一一锚定：

| 对应章节 | 脚本文件（永久快照链接） | 计算引擎 | 核验的核心数学结论或边界证书 |
| :---: | :--- | :---: | :--- |
| [第 1–2 章](ch01-behrend-shell-and-frequencies.md) | [`ch39-zero-haar-clocks.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-zero-haar-clocks.py) | `stdlib` / Arb | 贝伦德壳独立原弧与算术 $\mathrm{SU}(2)$ 环面采样的精确极限密度 $1/(2\pi)$ |
| [第 2 章](ch02-quaternion-clocks-and-haar-zeros.md) | [`ch39-shell-standard-model-haar.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-shell-standard-model-haar.py) | `python-flint` | 22 个独立球壳角、两条阿贝尔和乐与两枚哈尔色矩阵的标准模型群积分 |
| [第 2–3 章](ch02-quaternion-clocks-and-haar-zeros.md) | [`ch39-short-arc-born-weights.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-short-arc-born-weights.py) | `stdlib` / Arb | 两步开路与三步闭路相干圆弧输运对逆平方谱权的最大调制区间 |
| [第 3 章](ch03-riemann-zeros-fejer-and-landau.md) | [`ch39-native-hypercharge-filter.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-native-hypercharge-filter.py) | `stdlib` | 手征账本上十二回返生成元的稀疏精确超荷相位过滤轮廓 |
| [第 3 章](ch03-riemann-zeros-fejer-and-landau.md) | [`ch39-heldout-schur-threshold.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-heldout-schur-threshold.py) | `Fraction` | 第九个留出时间节点相对中心枢轴阈值 $266.6444299$ 的精确有理比较 |
| [第 4 章](ch04-gauge-crossings-and-monotone-barriers.md) | [`ch39-gauge-diffusion-wilson.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-gauge-diffusion-wilson.py) | `Fraction` | 张量积威尔逊扩散检验与规范统一耦合迹比的精确有理核算 |
| [第 4–5 章](ch04-gauge-crossings-and-monotone-barriers.md) | [`ch39-ten-two-loop-crossing.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-ten-two-loop-crossing.py) | `python-flint` | 部分两圈退耦处方下由单三角刚度实现精确规范交汇的 Arb 证书 |
| [第 5 章](ch05-kinetic-trace-and-uv-ceilings.md) | [`ch39-shell-renormalizable-radial-pair.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-shell-renormalizable-radial-pair.py) | `stdlib` / Arb | 具有相同树级质量与一圈阈值但两圈振幅分别为 $0$ 与 $12/5$ 的双标量势反例 |
| [第 5–6 章](ch05-kinetic-trace-and-uv-ceilings.md) | [`ch39-spin-balanced-rge.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-spin-balanced-rge.py) | `Fraction` / Arb | 自旋配平等谱塔的两圈规范与一圈轻汤川重整化群交汇积分 |
| [第 6 章](ch06-higgs-portals-and-electroweak-scale.md) | [`ch39-five-singlet-floor.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-five-singlet-floor.py) | `python-flint` | 排除 $d \le 4$ 并确立自旋配平两圈交汇的秩五平坦中性门户舒尔正定证书 |
| [第 6 章](ch06-higgs-portals-and-electroweak-scale.md) | [`ch39-dense-heat-portal.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-dense-heat-portal.py) | `python-flint` | 第 35 枚零点窗内共同热核门户与全塔树级稳定性边界核验 |
| [第 7–8 章](ch07-chiral-three-generations.md) | [`ch39-joint-zero-light-subspaces.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-joint-zero-light-subspaces.py) | `stdlib` | 联合近真空零点上五荷轻子空间的规范无关与置换无关重叠下界（$> 31.06\%$） |
| [第 9 章](ch09-proton-stability-and-baryon-triality.md) | [`ch39-baryon-triality-operator-floor.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-baryon-triality-operator-floor.py) | `stdlib` | 格拉斯曼单项展开核验重子三重性允许的最低 $\Delta B \neq 0$ 算符（维数 15 / 18） |
| [第 9、13 章](ch09-proton-stability-and-baryon-triality.md) | [`ch39-fixed-vacuum-proton-currents.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-fixed-vacuum-proton-currents.py) | `stdlib` / Arb | 105 圈联合真空上六维轻重子电流威尔逊因子下界（$\ge 0.03143984$）与正交/平行双支 |
| [第 10 章](ch10-regge-gravity-and-spin2.md) | [`ch39-regge-move-readout.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-regge-move-readout.py) | `stdlib` | 有限四维雷吉比较中的精确单纯形面数、角亏与铰链阶数计数 |
| [第 10–11 章](ch10-regge-gravity-and-spin2.md) | [`ch39-regge-shell-determinant.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-regge-shell-determinant.py) | `python-flint` | 等体积、等总曲率四维球面上球壳诱导高斯标量行列式权重比较 |
| [第 10–11 章](ch10-regge-gravity-and-spin2.md) | [`ch39-regge-equal-orders.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-regge-equal-orders.py) | `stdlib` / Arb | 构造两座铰链阶数完全相同但标量行列式权重严格不同的四维球面反例 |
| [第 12 章](ch12-shared-arithmetic-clock.md) | [`ch39-shared-clock-checks.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-shared-clock-checks.py) | `Fraction` / Arb | 共同算术钟第七项 35 位码 `32071996606`、三段谱权与中性壳刚度扰动复算 |
| [第 12 章](ch12-shared-arithmetic-clock.md) | [`ch39-six-time-height-bands.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-six-time-height-bands.py) | `stdlib` / Arb | 六项固定算术时间在三条零点高度带 $B$ 上强迫 $>99.931\%$ 谱权的伯恩斯坦证书 |
| [第 12 章](ch12-shared-arithmetic-clock.md) | [`ch39-seventh-time-zero-dictionary.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-seventh-time-zero-dictionary.py) | `stdlib` / Arb | 六项时间固定时第七项在 23 枚零点字典及全体三窗上的锐界与内外界 |
| [第 13 章](ch13-winding-ladder-and-joint-vacuum.md) | [`ch39-fixed-vacuum-numbered-zero.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-fixed-vacuum-numbered-zero.py) | `stdlib` / Arb | 第 $2{,}306{,}888{,}100{,}085$ 等三枚编号零点上的 105 圈真空能差与 $\sim 1\text{ ppm}$ 味误差 |
| [第 13 章](ch13-winding-ladder-and-joint-vacuum.md) | [`ch39-fixed-vacuum-weight-dimension.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-fixed-vacuum-weight-dimension.py) | `python-flint` | 105 圈跨高度固定全局真空的 100 维连续权自由度与前 100 枚零点辨识条件数 |
| [第 13 章](ch13-winding-ladder-and-joint-vacuum.md) | [`ch39-monotone-winding-action.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-monotone-winding-action.py) | `stdlib` / Arb | 单调绕数权前缀分解、固定竞争相位全阶排斥 $>1/4$ 与单调锥距离 $>13/19200$ |
| [第 13 章](ch13-winding-ladder-and-joint-vacuum.md) | [`ch39-monotone-finite-flavor-code.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-monotone-finite-flavor-code.py) | `stdlib` / Arb | 单调非增权下的 10 位参考味码（`1011`）全局排斥门槛与 9 位码（`505`）反例 |
| [第 13 章](ch13-winding-ladder-and-joint-vacuum.md) | [`ch39-joint-vacuum-scale-window.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-joint-vacuum-scale-window.py) | `stdlib` / Arb | 联合零点见证上中心偶倍率 $k = 32$、钟弦分母 $d = 724$ 与 $k/d^2$ 连续补偿窗 |
| [第 13 章](ch13-winding-ladder-and-joint-vacuum.md) | [`ch39-near-vacuum-weight-resolution.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-near-vacuum-weight-resolution.py) | `stdlib` / Arb | 近真空开窗内 $2\times 10^{-9}$ 权差仅产生 $< 1.690 \times 10^{-75}$ 作用差的病态分辨率界 |
| [第 14 章](ch14-624-channels-and-memory-rank.md) | [`ch39-independent-integer-gain.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-independent-integer-gain.py) | `Fraction` | 联合玻色、三代费米与外平方阈值独立反推整数端口增益 $624$（误差带 $\pm 0.09$） |
| [第 14 章](ch14-624-channels-and-memory-rank.md) | [`ch39-intrinsic-shell-comparisons.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-intrinsic-shell-comparisons.py) | `Fraction` | 由壳极点三条最近邻弦有向比较构造 624 内部通道及三步回返概率 $10/13$ 与 $85/208$ |
| [第 14 章](ch14-624-channels-and-memory-rank.md) | [`ch39-local-shell-return.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-local-shell-return.py) | `stdlib` | 整数壳 216 通道单边受困障碍与三分之一球面格九步统一回程最小下界 |
| [第 14 章](ch14-624-channels-and-memory-rank.md) | [`ch39-refined-mass-obstruction.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-refined-mass-obstruction.py) | `Fraction` | 中转边接入同图质量传播时固定旧块导致的迹凸性障碍（读数均增 $> 3.163\times 10^{-5}$） |
| [第 14 章](ch14-624-channels-and-memory-rank.md) | [`ch39-local-memory-rank.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-local-memory-rank.py) | `stdlib` / Arb | 旧壳修正弦距截止 $D = 56, 1152, 1376, 1568$ 对应的三时钟最小辅助秩阶梯 |
| [第 14 章](ch14-624-channels-and-memory-rank.md) | [`ch39-three-clock-symmetric-cutoff.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-three-clock-symmetric-cutoff.py) | `stdlib` | 保持三坐标循环对称时将 24 态首次可达弦距截止精确锁定在 $D = 392$ 的全参数排除 |
| [第 14 章](ch14-624-channels-and-memory-rank.md) | [`ch39-three-clock-nine-cycle.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-three-clock-nine-cycle.py) | `stdlib` / Arb | $D = 392$ 处用九环二次代数解显式达成 24 态极小辅助维数的对称构造证书 |
| [第 14 章](ch14-624-channels-and-memory-rank.md) | [`ch39-three-clock-minimal-memory.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-three-clock-minimal-memory.py) | `python-flint` (`fmpq_mat`) | 固定旧块需 38 态与秩十九正定修正需 19 态的精确有理矩阵双极小构造 |

### 三次热迹读数的最优误差与低谱 {#sec-ou-appa-late-heat-inverse}

沿用[第 5.2 节](ch05-kinetic-trace-and-uv-ceilings.md#sec-ou-ch05-s02)的中央十九顶点弧、$r=400$、第 $35$ 个正零点双钟角各 $\pm1/512$ 的闭窗及尖阈两圈规范方程。固定相位和原弧或允许的 $h\le0.01$ 保边集总细分。记 $\mathcal E(v,w,u)$ 为三次热迹的最大绝对差在所有允许有限谱和微扰规范交点上的下确界。十八个规定低左态的归一平方质量为 $y_j$，其热迹为 $B(u)=\sum_{j=1}^{18}e^{-uy_j}$。以下是书面推导与严格区间复算，范围为 $v\in[1/2,2]$、$w\in[12,13.60]$、$u\ge37000$。 [区间证书及重放](https://github.com/the-omega-institute/trureturing-books/issues/3088#issuecomment-7253133602)

两项早时误差均不超过 $0.063$ 时，每个右态的截断曝光都至多为 $19/4$。证明把 $e^{-wy}-e^{-0.9(w-v)}e^{-vy}$ 按单态曝光估价。若有一份曝光超过 $19/4$，取出最大曝光的一份，并将它的贡献按 $1$ 上界。总曝光用 $47.80191$ 上界，当所有单份曝光至多 $9$ 时可收紧到 $46.624$。用剩余曝光估计其余右态，再与左侧低谱及全图计数比较，区间复算给出两项早时误差中至少一项超过 $0.063$。 [条件曝光预算](https://github.com/the-omega-institute/trureturing-books/issues/3088#issuecomment-7252682102) · [两种估价复算](https://github.com/the-omega-institute/trureturing-books/issues/3088#issuecomment-7253133602)

因此通过早时检验的右谱有统一质量底 $y_c=e^{-9.5}$，且 $S_R(v)<626$。在 $y<0.9$ 的部分，单位曝光的晚时热权在允许曝光窗上递增，故右迹上界为 $L(u)=(46.624/(19/4))e^{-uy_c}+626e^{-0.9(u-2)}$。第二项利用了 $y\ge0.9$ 部分从早时到晚时的衰减。低左态保证 $L(u)<0.47B(u)$，所以 $\mathcal E(v,w,u)\ge\min\{0.063,B(u)-L(u)\}>0$。另一方面，秩 $198$ 的早时见证精确配平 $v,w$，其余 $180$ 个左态的平方质量都大于 $1$，从而 $\mathcal E(v,w,u)\le B(u)+180e^{-u}$。当 $u\ge600000$ 时，区间界给出 $B(u)<0.063$ 且两侧余项合并为

$$
\lvert\mathcal E(v,w,u)-B(u)\rvert<9.816e^{-uy_c},
\qquad \max_j y_j<0.000067<y_c .
$$

取固定步长 $h_0>0$ 和 $Nh_0\ge600000$。每个低左态为采样序列提供一个公比为 $e^{-h_0y_j}$ 的等比项。把这些项从误差序列中减去，余下幂级数由上界知在 $\lvert z\rvert<e^{h_0y_c}$ 内解析。于是采样序列的母函数在该圆盘内延拓为亚纯函数

$$
\sum_{n=N}^{\infty}\mathcal E(v,w,nh_0)z^n
=\sum_{j=1}^{18}\frac{(ze^{-h_0y_j})^N}{1-ze^{-h_0y_j}}+A(z),
$$

其中 $A$ 解析。圆盘内每个极点 $z_y=e^{h_0y}$ 都是简单极点，留数为 $-m_y z_y$，给出平方质量 $y=(\log z_y)/h_0$ 和重数 $m_y$。这一步在共同收敛盘内使用有限 Prony 母函数的部分分式恒等式，误差的解析余项与极点恢复则由上式推得。 [冻结的有限 Prony 恒等式](https://github.com/the-omega-institute/trureturing/blob/4f1cd7be6e27dd56107965e3ead82857aed129a2/D5/S3/Analytic/GoldenTomography/FinitePronyGeneratingFunction.lean#L50) · [极点推导与常数核验](https://github.com/the-omega-institute/trureturing-books/issues/3088#issuecomment-7253133602)

固定相同的 $v,w$。要约束两个钟角，可以只取两个晚时读数，利用最低两个谱窗的不同衰减率。原连续弧中这两个窗各含一个二重态。记其能量为 $E_j$，相应的归一平方质量为 $E_j/400^2$。十九顶点矩阵按三坐标循环分解后，这两个窗分别对应扇区 $1,2$ 的特征标方程。在整个双角盒上，沿两角对之间的线段对这两条方程求差，区间包围使平均雅可比的行列式大于 $0.02093$。把逆矩阵逐项乘上对应方程的能量导数上界，可得

$$
\begin{pmatrix}|\Delta a|\\|\Delta b|\end{pmatrix}
\le
\begin{pmatrix}51.526&56.637\\47.588&57.308\end{pmatrix}
\begin{pmatrix}|\Delta E_1|\\|\Delta E_2|\end{pmatrix}.
$$

这两个能量因而唯一确定原弧的两角。保边集总细分在每窗仍恰有两个按重数计的方向，允许分裂。极小极大比较在网格上限 $H$ 下给出相对于原弧的单侧能量偏差 $-D_jH^2\le E_{j,h}-E_j\le U_jH^2$。这里 $D_j,U_j$ 是统一的正系数，因而比较两套未知网格时，每窗的几何误差预算为 $(D_j+U_j)H^2$。 [原弧矩阵与钟输入](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-quaternion-spectral-polynomial.py) · [扇区分解与全窗导数](https://github.com/the-omega-institute/trureturing-books/issues/3088#issuecomment-7253351893) · [细分能量比较](https://github.com/the-omega-institute/trureturing-books/issues/3088#issuecomment-7250276136)

设一窗的两平方质量为 $y_-,y_+$，宽至多 $b$。将其平均热权写成 $Z(u)=(e^{-uy_-}+e^{-uy_+})/2$，记有效质量 $m(u)=-\frac{\log Z(u)}{u}$。在此处的实函数上作二阶展开，$(\log Z)''$ 恰为热权方差，至多为 $b^2/4$。因为 $\log Z(0)=0$，积分给出 $0\le-m'(u)\le b^2/8$。于是，在 $T+d$ 用 $m(T)$ 代表这一对质量所产生的热迹误差至多为 $2e^{-(T+d)L}(T+d)db^2/8$，其中 $L$ 是该窗的质量下端。在 $T$ 处代表式精确。 [《OMEGA 数学》的二阶链式法则](https://github.com/the-omega-institute/trureturing-books/blob/d5d55f422772b691e93dcd19c2c60b91f40a8653/books/omega-math/zh/ch07-second-order-jet-calculus.md#thm-ch07-jet2-algebra-and-chain)

令 $x_j=e^{-dm_j(T)}$、$p=T/d$。将两次热迹各除以 $2$，前两窗的代表式分别为 $\sum_j x_j^p$ 和 $\sum_j x_j^{p+1}$。比较两套相容谱时，每个节点差在两式中的系数分别为 $p$ 乘 $x^{p-1}$ 的线段平均与 $p+1$ 乘 $x^p$ 的线段平均。约去 $p,p+1$ 后，第二个系数除以第一个是窗内的正权平均节点。两窗分离，因此可以消去另一窗，剩余系数由节点窗间距及本窗的节点下界控制。右端误差包括十四个更高低态、上式的 $9.816e^{-uy_c}$、第二时刻的窗内漂移和读数精度。由此得到两个有效质量的差，再加几何误差并用上面的矩阵换算角差。

对 $H=0.01$，取 $T=10000000$、$d=600000$ 和逐读数绝对误差 $10^{-67}$，区间核验给出角对直径小于 $3.923\times10^{-6}$ 弧度。对原连续弧，取 $T=20000000$、$d=1700000$ 和逐读数绝对误差 $10^{-140}$，直径小于 $1.248\times10^{-18}$ 弧度。两项界均作用于相容拟合之间的距离。有限读数的精确识别与网格误差的最优常数需要另外判定。 [完整误差传播与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3088#issuecomment-7253441351)

### 镜像亏额的校准与平衡拟合 {#sec-ou-appa-mirror-balance}

在[第 7 章的镜像星形布局](ch07-chiral-three-generations.md)中，布局 $B$ 反射布局 $A$，三条原边和三条镜像边的亏额分别为 $a,b$。以下固定该处的基准钟角与读数归一化。

设 $a,b\ge 0$ 且 $a+b\le 10^{-10}$。在增益 $2.30$ 和 $2.40$ 各取布局 $B$ 与布局 $A$ 的最小读数平方之差 $m_B^2-m_A^2$。当 $a\ne b$ 时，这两个有符号差唯一确定有序对 $(a,b)$。平衡线上的差都为零。 [两增益的差分辨识](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7250696822) 若在增益 $2.30$ 分别保留布局 $A$ 和 $B$ 在同一已知绝对尺度下的最小读数平方，就能在整个亏额三角形上恢复有序对，包括平衡线。两组参数之差的无穷范数至多是其预测平方读数之差的无穷范数的 $4.59\times10^{10}$ 倍。 [单增益绝对读数与误差界](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7250724728)

若三项观测共用已知乘法刻度，每项最小读数的平方上再加同一未知实零点，则在增益 $2.30$ 测布局 $A,B$，再在 $2.40$ 测布局 $A$，便能在整个闭三角形上唯一确定有序亏额和零点，包括平衡线和边界。任取两个预先固定的连续标量读数，总有两组不同的亏额能借助各自的公共零点得到相同的数据。 [公共零点与最少读数](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7250818033) 若读数的正比例和零点均为未知公共参数，还需在增益 $2.00$ 补测布局 $A$。布局 $A$ 在 $2.40$ 与 $2.30$ 的读数之差恒正，用它归一化另外两个差，就能在同一闭三角形上恢复两组亏额，再求比例和零点。任意三项预先固定的连续标量读数都不能在整个三角形上做到这一点。 [四项读数及其最小性](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7250948798)

精确辨识对观测精度的要求很高。在平衡线 $a=b$ 上，用第一组经过校准后在增益 $2.40$ 与 $2.00$ 的平方读数之差作单位。公共正比例和零点都可调整时，两组预测各自允许约 $8.68547\times10^{-14}$ 的逐项误差便达到端点 $a+b=0$ 与 $a+b=10^{-10}$ 的相容门槛。平衡线上其余参数对所需的误差均不超过这个门槛。 [平衡线的精确误差界](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7251164797) 固定零亏额模型的刻度与零点，在这一误差限下甚至有同一组四项观测，同时与整条平衡线相容，每个候选模型各用一对校准参数。 [共用观测的构造](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7251261994)

面对一组给定记录，也能直接检验平衡假设。记布局 $A$ 在低、中、高三个增益的平方读数为 $K,M,H$，镜像布局的中增益读数为 $N$，并设 $H>K$。取 $B=|M-N|/2$、$C=(M+N)/2$。先把每个平衡模型的低、高端校准到 $K,H$，设总亏额为 $s$ 的平衡模型经端点校准后预测的中间读数为 $v(s)$。当 $s$ 从 $0$ 变化到 $S=10^{-10}$，$v(s)$ 填满闭区间 $I$。在给定误差限 $r$ 下，相容的平衡总亏额恰为满足 $r\ge B$ 和 $|C-v(s)|\le2r-B$ 的全部 $s\in[0,S]$。允许重新选共同正比例和零点时，最佳平衡模型的最大逐项误差恰为 $\max\{B,(B+\operatorname{dist}(C,I))/2\}$。 [相容判据](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7251381361) 例如取 $S=10^{-10}$，按单位刻度和零零点生成记录。亏额 $(a,b)=(S,0)$ 的最佳平衡拟合允许总亏额从零连续变化到约 $0.51248S$，而 $(0,S)$ 的最佳拟合只有总亏额 $S$。 [相容总亏额的区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7251555426)

### 七零点的相位锚定与共享希格斯证书 {#sec-ou-appa-seven-zero-higgs}

| 检验维度 | 精确数学陈述或构造 | 定量结论与适用范围 | 论证层级 |
| :--- | :--- | :--- | :--- |
| 单点协变相位锚定、精确 CP 与 Takagi 判据 | $u_{q,j}=E_{q,j}e_{x_0}/\sqrt{(E_{q,j})_{x_0x_0}}$（$x_0=(1,5,29)$）；$J=\det[H_u,H_d]/(2i\Delta_u\Delta_d)$；Takagi 三次判别式 | 轻顶点坐标严格规范不变；严格实双特征标 $c=(1,1,0)/\sqrt{2}$ 在全七零点（原始与两步）均给 $J<0$；双扇区 Takagi 简并反例 $S_0+2S_1$（`9,3,3`）对照劈裂见证（判别式 `592`） | ARGUED / NUM |
| 七零点共享系数夸克见证与门控层级 | A 档（未破缺壳多特征标 $h$ 配二次/极点滤波与谱门控 $G_n$）对照 B 档（双/三辐不对称中性种子） | 两步二次滤波 RMS `0.01493`（全部 $10$ 读数 $<5.3\%$，$J\in(2.925,3.238)\times 10^{-5}$）；原始二次滤波 RMS `0.02422`（$<9\%$）；精确投影使 $HH=LH=HL=0$，$\lVert Q_LYP_R\rVert_{\mathrm{op}}$ 在 $n=1$ 时约为 $12.316$，在 $n=4$ 的二次与极点滤波中分别约为 $4.412$ 与 $314.532$。三类涉重块在 $n=45$ 与 $64$ 时分别验证了上界 $4.14\times10^{-5}$ 与 $2.394\times10^{-8}$ | ARGUED / NUM / OPEN |
| 共享希格斯带电轻子与跷跷板 PMNS | 复用完全相同的原始夸克 $h$、共享四次 $Y_e$ 与中性标架常矩阵 $B$（或精确 $B(\gamma)=N^{-1}S_*N^{-T}$） | 带电轻子对极点质量比偏差 $<4\%$（对 $1\,\mathrm{TeV}$ 基准 $<7.74\%$）；常矩阵 $B$（物理惰性质量 $1.61\times 10^{10}, 8.95\times 10^{11}, 9.38\times 10^{13}\,\mathrm{GeV}$，$\|Y_\nu\|_{\mathrm{op}}\approx 0.231$，裸惰性迹 $1.85\times 10^{27}\,\mathrm{GeV}^2$）使七项独立活跃中微子读数在全七零点皆 $<15\%$（$J_{\mathrm{PMNS}}\in(-0.03404,-0.03152)$） | ARGUED / NUM / OPEN |

1. **单站点规范协变相位锚定、精确带符号 CP 判据与 Takagi 劈裂二分法（ARGUED / NUM）**：在未破缺的 $\mathbb{Z}_3$ 对称球壳（$P_q = W_q P W_q^\dagger$）上，于站点 $x_0 = (1,5,29)$ 将每条特征标的单重轻投影 $E_{q,j}$ 锚定为

$$
u_{q,j} \;=\; \frac{E_{q,j}e_{x_0}}{\sqrt{(E_{q,j})_{x_0x_0}}},
$$

只要 $(E_{q,j})_{x_0x_0} > 0$（全七零点均经区间认证：希格斯锚定幅值下界在原始截断为 $(0.24518, 0.37253, 0.38900)$、在两步截断为 $(0.01627, 0.01466, 0.00350)$；极点 $(17,17,17)$ 在非平凡特征标 $1,2$ 上恒为零），在任意站点重相位 $D_q = \operatorname{diag}(e^{iq\alpha_x})$ 下严格协变变换为 $u'_{q,j} = e^{-iq\alpha_{x_0}}D_q u_{q,j}$。取 $h = \sum_{k=0}^2 c_k u_{3,k}$（$\sum|c_k|^2 = 1$）、$(u,d,e,\nu)$ 对应 $h_f \in \{\bar h, h, h, \bar h\}$，由 $q_L = q_R + q_H$，锚定标量相位在轻顶点坐标 $(Y_f^{\mathrm{light}})_{ab} = (D_L)_{aa} c^f_{\sigma_f(a-b)}\Omega^{(f)}_{ab;\sigma_f(a-b)} (D_R)_{bb}$ 中精确相消，所有质量与混合观测量均严格规范不变（取局域中性算子 $v = \mathbf{1}_{\{x_0\}}$ 可得非零特征线比对；只要至少两个 $c_k \ne 0$ 即有 $|\langle h, Ph\rangle| < 1$ 破缺循环）。对升序无简并平方质量，记 $\Delta_f = \prod_{i<j}(y_{f,j}^2 - y_{f,i}^2)$ 与 $H_f = Y_f^{\mathrm{light}}(Y_f^{\mathrm{light}})^\dagger$，带符号 Jarlskog 不变量满足精确实多项式恒等式

$$
J_{\mathrm{CKM}} \;=\; \frac{\det[H_u, H_d]}{2i\,\Delta_u \Delta_d}.
$$

即便取**严格实**双特征标组合 $c = (1,1,0)/\sqrt{2}$ 且全部响应取 $1$，壳层内禀复重叠已在全七零点给出严格负值：$J \in [-8.62, -4.54]\times 10^{-3}$（原始截断）与 $J \in [-5.40, -4.40]\times 10^{-2}$（两步截断），证明 CP 破缺无需复希格斯系数。在对称马约拉纳扇区（记 $t = \operatorname{tr}(SS^\dagger)$、$s = \tfrac12(t^2 - \operatorname{tr}((SS^\dagger)^2))$、$d = |\det S|^2$），三个互异 Takagi 质量当且仅当 $t^2 s^2 - 4s^3 - 4t^3 d - 27d^2 + 18tsd > 0$（正质量另需 $d > 0$）；双特征标并不自动迫使劈裂（按从零起算的矩阵单位，取 $S_0=E_{00}+E_{12}+E_{21}$、$S_1=E_{22}+E_{01}+E_{10}$，则 $S_0+2S_1$ 的平方 Takagi 质量为 $9,3,3$），而支持在 $0,1$ 两扇区的 $S = \left(\begin{smallmatrix}2&1&0\\1&0&1\\0&1&0\end{smallmatrix}\right)$ 给出平方质量多项式 $X^3 - 8X^2 + 12X - 4$（判别式 $592$），对指标作三循环重标号便覆盖其余特征标对。因此对每对特征标，判别式在其允许的完整复对称矩阵空间上是非零实多项式，劈裂在该空间的稠密开集上成立。对预先固定的响应矩阵及自由复系数，须另查限制后的判别式并非恒零，才能得到同样的泛型结论。

若要求两套正谱背景在上、下型换侧劈裂，希格斯所需的特征标数还受左右配对约束。固定未破缺壳的轻空间和各特征标的汤川响应，只改变希格斯系数。设两套背景保留同一条旧左单值线及各型配对的旧右线，且两次劈裂确定相同的左平面圆。若两套系数合计只用两个特征标，手工推导给出两个右圆都重合且同向。其原因是两套系数必须独立，所以每条旧左右配对线也由两枚单特征标响应共同保留。两枚响应在旧线上都有非零幅值时，旧线支撑经三循环闭合，响应各为标量乘以酉，两套质量基遂共享左右配对。若一枚响应在旧线上为零，旧线只占一条特征轴，正二重平面只能在纯特征标背景出现。两型共享旧左线，此时若换侧劈裂，就会有一种夸克在另一纯特征标背景中失去旧线质量。 [第 9.2 节](ch09-proton-stability-and-baryon-triality.md#sec-ch09-triality-uv) [两特征标的排除与三特征标构造](https://github.com/the-omega-institute/trureturing-books/issues/3115#issuecomment-7251304614)

允许任取满足选择律的权重时，三个特征标就能制备恰有一个右圆重合的背景。取旧线为第 $0$ 轴，$D=\operatorname{diag}(4,1,1)$，以 $(c_0,c_-,c_+)$ 标记 $(0,-1,1)$ 三个特征标，令 $b=c_-/\sqrt{3}$、$c=c_+/\sqrt{5}$。矩阵单位 $E_{ij}$ 取从 $0$ 开始的指标。两型可取

$$
Y_d=c_0D+bE_{12}-cE_{21},\qquad
Y_u=\overline{c_0}D+\sigma\left(\tfrac32\overline{c}E_{12}-\tfrac12\overline{b}E_{21}\right),\qquad \sigma=\pm1.
$$

用 $(1,\sqrt{3},\sqrt{5})/3$ 和 $(1,\sigma\,3\sqrt{3}/2,\sigma\,\sqrt{5}/2)/3$ 作两个归一化背景。第一套只劈裂上型，第二套只劈裂下型，两个劈裂平面有相同的左平方质量矩阵。两条右标记线的投影迹 $(\kappa_u,\kappa_d)$ 在 $\sigma=1$ 时是 $(49/50,1)$，在 $\sigma=-1$ 时是 $(1/50,0)$。下型右圆在两例中分别同向和反向，上型的两圆均互异。这里算出的是选择律允许的最少特征标数。十九点壳的谱重叠和滤波能否实现这些权重，仍需另行构造。

左手质量基读数还留下左右配对的问题。以两套背景中的同一夸克部门为例，设汤川矩阵 $Y_1,Y_2$ 作用于共同的左右代空间，各自保留同一条旧单值线。补平面内，一套的奇异值为互异的 $p,q>0$，另一套仍为 $c,c$（$c>0$）。用劈裂侧的一条左本征线作共同标记，通过两套极分解向右传递，所得秩一投影记为 $P_1,P_2$。在二重平面内改变配对，可以保持每套单独的左右质量平方矩阵，同时改变右标记线的重叠 $\kappa=\operatorname{tr}(P_1P_2)$。当右圆重合时，$\kappa=1,0$ 分别给出同向和反向，控制共同味单态的权约束。 [第 9.2 节](ch09-proton-stability-and-baryon-triality.md#sec-ch09-triality-uv) [三阶矩的四相位判据](https://github.com/the-omega-institute/trureturing-books/issues/3115#issuecomment-7251304308)

若能在同一标架中制备 $Y(z)=Y_1+zY_2$，取 $z=1,i,-1,-i$ 并对各自质量平方谱的幂和取等权平均，手工展开给出前两阶与 $\kappa$ 无关，第三阶满足

$$
M_3=M_3^{\parallel}-3c^2(p^2-q^2)^2(1-\kappa).
$$

这里 $M_3^{\parallel}$ 按相同奇异值和同向配对计算。每条同向轴上一对奇异值 $a,b$ 贡献 $(a^2+b^2)^3+6a^2b^2(a^2+b^2)$，三条轴的贡献直接相加。四个相位消去三阶展开中的全部非恒定谐波，留下一个两条右标记线的投影迹。结合原背景的奇异值，完整三维组合谱即可恢复 $\kappa$，谱隙 $|p^2-q^2|$ 变小时，同向与反向的谱矩差按其平方缩小。共同壳作用能否提供这种相干叠加及其谱读数，仍需给出动力学构造。

2. **七零点共享系数多特征标夸克见证与重—重块／混合块谱门控分层（ARGUED / NUM / OPEN）**：用精确 Euler–Maclaurin 与 Stirling 余项在 $\pm 3\times 10^{-9}$ 公开盒内将全部七枚 Odlyzko 零点隔离至半径 $10^{-20}$，未破缺壳上一套跨七零点共享的系数同时命中全部六枚 $1\,\mathrm{TeV}$ 夸克汤川、三枚 CKM 模长与带符号 $J_{\mathrm{CKM}}$：

| 共享参数模型（跨全部 $7$ 零点） | 七零点 RMS（无门控 / $n=64$） | 最大相对误差 / 带符号 $J_{\mathrm{CKM}}$ | 无门控 $HH$ 极大值 | $n=4$（$HH$ / 混合 $HL$） | $n=64$（$HH$ / 最大混合 $LH,HL$） |
| :--- | :---: | :--- | ---: | :---: | :---: |
| A 档原始二次滤波（$\lambda<9$） | `0.02422` / `0.02420` | $<8.61\%$；$J\in(2.866, 3.001)\times 10^{-5}$ | `15.031` | `0.0163` / `0.0151` | $6.10\times 10^{-21}$ / $3.82\times 10^{-12}$ |
| A 档两步二次滤波（$|\lambda(\lambda-c)|<9$） | `0.01493` / `0.01493` | $<5.22\%$；$J\in(2.925, 3.238)\times 10^{-5}$ | `132.26` | `0.00338` / **`4.412`** | $5.02\times 10^{-52}$ / $1.27\times 10^{-10}$ |
| A 档两步极点滤波（$r_{a,b,\ell}$） | `0.03884` / `0.03884` | $J\in(2.854, 3.013)\times 10^{-5}$ | `4220.1` | `1.420` / **`314.53`** | $2.11\times 10^{-49}$ / $2.39\times 10^{-8}$ |
| B 档双辐 / 三辐（中性极点种子） | `0.5923` / `0.5883` | $|J|\le 4.76\times 10^{-6}$（负）/ $+4.27\times 10^{-7}$（正） | `0.237` / `0.227` | `0.0110` / `0.0079` | $\le 1.23\times 10^{-16}$ / $\le 7.61\times 10^{-10}$ |

由于联络协变谱顶点跳出了第 8.2 与 8.4.3 节的固定输运字典（引入精确投影即在扩充字典中给出 $\ker B \setminus \ker A$ 方向），精确投影 $Y^{\mathrm{proj}} = P_L Y P_R$ 在保持无门控轻块 RMS 不变的同时，使**全部三类**涉重分块（$HH = Q_L Y Q_R$、$LH = P_L Y Q_R$、$HL = Q_L Y P_R$）严格归零。对有限有理门控 $G_n(x) = [1 + (x/9.15)^{2n}]^{-1}$（原始）与 $[1 + (x(x-15)/9)^{2n}]^{-1}$（两步），独立审计揭示出与第 8.2.2 节呼应的关键区分：尽管 $n=1$（两步二次，$HH < 0.693$）与 $n=4$（两步极点，$HH < 1.420$）已把**重—重块**压至 $\sqrt{4\pi} \simeq 3.545$ 以下，其**混合块** $Q_L Y P_R$ 仍高达 $12.316$（$n=1$）、$4.412$（$n=4$ 二次）与 $314.532$（$n=4$ 极点），尚不满足全顶点微扰性；而在 $n=45$ 与 $n=64$ 时三类涉重分块同步压低（$n=45$ 时 $\le 4.14\times 10^{-5}$，$n=64$ 时 $\le 2.394\times 10^{-8}$），使全顶点范数贴合轻块范数（$\le 0.8763$）。在第 7 章原始谱隙 $[8.685, 9.6]$ 上，$n=45$（$HH < 3.40$，单侧轻块改变量 $< 0.92\%$）及 $13{,}400$ 次 Hoeffding 二项式多项式门控（$HH < 3.35$）均已给出全环面一致重—重上界；B 档双/三辐压力测试则显示，多特征标希格斯凝聚在同步拟合层级与 CKM 上远胜中性种子的显式辐破缺。

3. **同一希格斯贯穿夸克、带电轻子与跷跷板中微子（ARGUED / NUM / OPEN）**：在全七零点原封不动地复用上述**原始带夸克希格斯** $h$ 与同一锚定标架，仅对 $Y_e$ 右腿施加单一共享四次滤波（精确轻投影令狄拉克重块与混合块严格归零），即可令全部三枚带电轻子汤川相对极点质量比误差控制在 **$3.56\%$** 以内（相对 $1\,\mathrm{TeV}$ 表 2 跑动中心在 $7.74\%$ 以内）。对投影狄拉克中微子矩阵 $N = Y_\nu^{\mathrm{light}}$ 取单位轻响应（两步中性截断，$\sigma_{\min}(N) \in (0.00191, 0.00216)$，微扰范数 $\|Y_\nu\|_{\mathrm{op}} \in (0.23060, 0.23062)$），并在中性特征标架下固定单一可逆对称常矩阵 $B = -10^9 v^2 M_R^{-1}$，对应的物理惰性 Takagi 质量为 $(1.6052\times 10^{10},\, 8.9496\times 10^{11},\, 9.3792\times 10^{13})\,\mathrm{GeV}$（条件数 $\kappa_2 \approx 5843$），裸惰性四次迹 $4\operatorname{Tr}(M_R^\dagger M_R N^\dagger N) \in (1.8473, 1.8480)\times 10^{27}\,\mathrm{GeV}^2$，同时在全七零点将全部七项独立活跃中微子观测量（$m_1, \Delta m^2_{21}, \Delta m^2_{31}, s_{12}^2, s_{23}^2, s_{13}^2, J_{\mathrm{PMNS}} \in (-0.03404, -0.03152)$ 以及 $m_2, m_3$）控制在 NuFit 6.0 基准的 **$14.21\%$** 以内。若允许显式联络依赖的惰性响应 $B(\gamma) = N^{-1} S_* N^{-T}$（以带电轻子左特征标 0 非零分量 $\ge 0.1220$ 定相），则在每枚测试零点上精确重现参考活跃谱与 PMNS 矩阵。从微观球壳配分函数导出多特征标希格斯方向、响应系数与惰性纹理，以及一般滤波器的全局极优性、对未测零点的迁移与完整希格斯有效势重整化，仍属开放问题（OPEN）。

[返回正文](ch08-flavor-boundaries-and-gates.md#sec-ou-ch08-multicharacter-covariant-flavor)

### 近极小截止测度的四点证书 {#sec-ou-appa-cutoff-contact}

四点证书还约束总变差接近下确界的测度。**手工推导。** 固定五个矩，记闭区间最优测度为 $\mu_*$、其总变差为 $T_0$，四个接触点为 $S$，对偶函数为 $F_0$。令 $\varepsilon=\|\mu\|_{\mathrm{TV}}-T_0$，$d(x)=\operatorname{dist}(x,S)$。若内点有严格的二阶接触、端点间隙向内线性增长，则局部展开和其余紧区间的严格间隙给出 $1-|F_0(x)|\ge\kappa d(x)^2$，其中 $\kappa>0$。由于两个测度的五矩相同，$\int F_0\,d\mu=T_0$，于是
$$
\kappa\int d(x)^2\,d|\mu|(x)\le\varepsilon,
\qquad
\int d(x)\,d|\mu|(x)\le\sqrt{(T_0+\varepsilon)\varepsilon/\kappa}.
$$
**区间计算。** 固定零裸项、无隐场及 $c=10^{-122}$，在整个 $x=Q^2/M_P^2\in[0,1]$ 上，#11661 可取 $\kappa=1$，#11934 可取 $\kappa=59/50$，#12207 可取 $\kappa=13/10$。证书在端点附近使用一阶导数界，在两个内点附近使用带符号的二阶导数界，在其余单调区间用子段两端的对偶间隙给出下界。因此，离四个接触点均至少 $r>0$ 的总变差质量至多为 $\varepsilon/(\kappa r^2)$。[两枚谱的二次间隙复算](https://github.com/the-omega-institute/trureturing-books/issues/1963#issuecomment-7240332362) [第三枚谱的二次间隙与稳定性复算](https://github.com/the-omega-institute/trureturing-books/issues/2787#issuecomment-7245496040)

归一化矩固定了有符号总质量，因此衡量接触点之间的权重交换时，只需控制相邻接触点之间的测试函数差。设 $s_0<s_1<s_2<s_3$ 为接触点，$v(x)$ 为单截止的五矩向量，$A=[v(s_j)]_{j=0}^3$，取包含归一化矩的四行选择算子 $R$，使 $RA$ 可逆，并记 $B=(RA)^{-1}R$。由于 $RA\,Bv(x)=Rv(x)$ 的归一化行在每个 $x$ 都等于 $1$，故 $\sum_j(Bv(x))_j=1$。对满足 $\|f\|_\infty\le1$ 且 $\operatorname{Lip}(f)\le1$ 的测试函数，从 $f(x)$ 减去 $\sum_j(Bv(x))_j f(s_j)$。所得差在接触点归零，且减去的部分由固定五矩决定。离散分部求和从常数 $f(s_0)$ 出发，再用相邻函数差乘以累计权重 $q_k(x)=\sum_{j=k}^3(Bv(x))_j$。从最近接触点积分导数，得到有界 Lipschitz 距离的上界

$$
d_{\mathrm{BL}}(\mu,\mu_*)\le(1+L)\sqrt{(T_0+\varepsilon)\varepsilon/\kappa},
\qquad
L=\sup_{0<x<1}\sum_{k=1}^3(s_k-s_{k-1})|q_k'(x)|.
$$

三枚谱各用归一化、对数、二次和压力四行构造自己的左逆，再以 Arb 区间逐段控制累计权重的导数。#11661 满足 $L<3.6$、$T_0<316388$，#11934 满足 $L<3.177$、$T_0<328913$，#12207 满足 $L<3.472$、$T_0<315974$。当 $0\le\varepsilon\le1$ 时，有界 Lipschitz 距离分别至多为 $2600\sqrt{\varepsilon}$、$2210\sqrt{\varepsilon}$ 和 $2205\sqrt{\varepsilon}$。[两枚谱的稳定性复算](https://github.com/the-omega-institute/trureturing-books/issues/1963#issuecomment-7240332362) [第三枚谱的二次间隙与稳定性复算](https://github.com/the-omega-institute/trureturing-books/issues/2787#issuecomment-7245496040)

[返回正文](ch11-induced-gravity-and-dark-energy.md#sec-ch11-uv-cliff-gram)

### 秩一 CKM 端点的共同酉对齐 {#sec-ou-appa-ckm-common-alignment}

沿[第 8 章](ch08-flavor-hierarchy-and-ckm.md)的共轭路径 $a=\varepsilon/2+29\varepsilon^3/48$，把 $(A,B_-)$ 同时酉共轭后与 $(A,B_+)$ 比较。保持两个端点重投影的稳定子有两个实维度。在 $\mathfrak u(3)$ 的七维正交补中，除三个非对角位置各自的两个实方向外，还需保留 $i\operatorname{diag}(1,-1,0)$。它与顶底平面内的虚混合共同决定高阶成本。

把最优变换写为 $\exp(K)\operatorname{diag}(1,1,-i e^{i\delta_*})$ 乘一个整体相位。下式给出 $\varepsilon\downarrow0$ 时的最优相移和两部门的最小平方成本。

$$
\begin{aligned}
\delta_* &= \frac{12199}{7680}\varepsilon^2-\frac{459}{640}\varepsilon^3-\frac{69079717}{29491200}\varepsilon^4+O(\varepsilon^5),\\
\min_U F(U)&=2\varepsilon^4-\frac{175}{18}\varepsilon^6+\frac{90443}{1296}\varepsilon^8-\frac{3721}{384}\varepsilon^9-\frac{127631991289}{238878720}\varepsilon^{10}+O(\varepsilon^{11}).
\end{aligned}
$$

固定法线相位后先在七个横向方向配方，再用角向曲率 $40/9$ 求相位。十阶成本同时包含横向修正与法线相移带来的降幅。 [七方向推导与有理证书](https://github.com/the-omega-institute/trureturing-books/issues/3433#issuecomment-7252084909) · [四阶相移与十阶成本](https://github.com/the-omega-institute/trureturing-books/issues/3433#issuecomment-7252253303)

也可以把相位作为输入。将路径改为 $a=\varepsilon/2+\tau\varepsilon^3$，并在七维正交补中用 Cayley 变换 $Q(K)$ 写出最优矩阵 $Q(K)\operatorname{diag}(1,1,\lambda)$（略去整体相位）。给定开下半圆上的相位 $\lambda=x+iy$，在 $\tau_0=29/48-(10/9)x/y$ 附近存在唯一的实解析调谐支，使每个充分小的正 $\varepsilon$ 都精确取得该相位。以 $\lambda=-i$ 为例，须取 $\tau=29/48-(12199/6912)\varepsilon^2+(51/64)\varepsilon^3+O(\varepsilon^4)$。 [固定相位的调谐支与四阶系数](https://github.com/the-omega-institute/trureturing-books/issues/3433#issuecomment-7252254432)

### A.3.1 维数十八的单右味圆权分解 {#sec-ou-appa-ch09-flavor-weights}

沿用第 9.2 节的固定汤川背景，取左圆重合且仅一个右侧的圆重合。把重合右侧记作 $f$，另一侧记作 $a$。后者生成独立的 $SU(2)$。令 $m=n_{e^c}$，场组成满足 $0\le m\le3$、$n_Q+n_u+n_d=9$ 和 $n_Q+2n_u=9+m$，这里 $n_Q$ 计 $Q^\dagger$。轻子味环面要求每条味线恰占一枚反轻子。给定 $m$ 后，这三条线的场种分派给出系数 $\binom3m$。[第 9.2 节的场与味权约束](ch09-proton-stability-and-baryon-triality.md#sec-ch09-triality-uv)

用 $x_1,x_2,x_3$ 标记反色，用 $W,S,T$ 分别记弱、未加点旋量和加点旋量的环面变量。对 $i\in\{Q,f,a\}$，令 $b_i$ 计场数，$z_i$ 计平面味权，$h$ 计三个旧单值线的总占据。每个颜色 $x_j$ 上，$Q^\dagger$ 的物理单粒子单项式为 $v=x_jW^{\pm1}T^{\pm1}$，两符号独立。两种右场均用 $v=x_jS^{\pm1}$。对每个场 $i$ 的每个 $v$，乘入外代数因子

$$
(1+b_i h v)(1+b_i v z_i)(1+b_i v z_i^{-1}).
$$

三个线性因子各表示一条味线上的单个费米槽。再乘轻子因子 $\binom3m(W+W^{-1})^{3-m}(T+T^{-1})^{3-m}(S+S^{-1})^m$。取 $b_Q^{n_Q}b_f^{n_f}b_a^{n_a}h^3$ 的系数，得剩余变量的 Laurent 多项式 $F$。

对 $\rho=(2,1,0)$，用带符号的颜色系数和

$$
\sum_{\sigma\in S_3}\operatorname{sgn}(\sigma)
\left[x^{(3,3,3)+\rho-\sigma\rho}\right]F
$$

抽取色单态。在总次数九的辅助 $U(3)$ 颜色表示上，限制到 $SU(3)$ 后的平凡表示只可能来自 $\det^3$。Weyl 分母把最高权 $\lambda$ 的特征标变成以 $\sigma(\lambda+\rho)-\rho$ 为指数的交错和。因 $(3,3,3)+\rho$ 严格递减，所取系数正好选中 $\lambda=(3,3,3)$。对 $W,S,T,z_a$ 逐个取权零系数减权二系数。每条 $SU(2)$ 不可约权串中，两项之差只有在平凡表示中等于一。最后取 $z_Q^w z_f^{-w}$ 的系数，记为 $c_w$。同时交换两处平面的正负味轴给出 $c_{-w}=c_w$。同向维数为 $c_0+2\sum_{w>0}c_w$，反向维数为 $c_0$。

逐项复算时，令系数表 $A_0(0)=1$，其余指数处为零。逐个读取所有线性槽因子 $1+y^\nu$，以上一张表计算 $A_{k+1}(\alpha)=A_k(\alpha)+A_k(\alpha-\nu)$。轻子因子的三个幂可按二项式卷积，表外取零。依次应用颜色交错和、四次权差以及 $z_Q,z_f$ 的取系数，就得到下表。另一条复算路径将 $a$ 的两个平面槽合写为 $1+b_avX+b_a^2v^2$，其中 $X=z_a+z_a^{-1}$。由《OMEGA 数学》§11.2 归一化哈尔矩取 $X=2w_0$，$w_0$ 为单位四元数的实分量。于是奇次矩为零，$X^{2k}$ 的平均为 $\binom{2k}{k}/(k+1)$。这与 $[z_a^0]X^{2k}-[z_a^2]X^{2k}$ 一致。这里的味权表来自外代数与手工投影，有理矩递推沿用《OMEGA 数学》的冻结结果。

两列依次写出 $c_0,c_1,\ldots$，表外的更高权为零。作为逐占据核对，在 $(1,4,4,0)$ 中令旧左平面、重合右平面、另一右平面分别占 $(1,1,4)$ 枚。给每个平面槽额外标记本场的平面次数，同一递推给出 $c_1=c_{-1}=32$、$c_0=0$。

| $(n_Q,n_u,n_d,m)$ | 上型重合 | 下型重合 |
| --- | --- | --- |
| $(9,0,0,0)$ | 3486 | 3486 |
| $(7,1,1,0)$ | 2076, 3108 | 2076, 3108 |
| $(5,2,2,0)$ | 4414, 2747, 1048 | 4414, 2747, 1048 |
| $(3,3,3,0)$ | 2625, 1538, 650, 30 | 2625, 1538, 650, 30 |
| $(1,4,4,0)$ | 252, 324 | 252, 324 |
| $(8,1,0,1)$ | 3132, 3132 | 3132 |
| $(6,2,1,1)$ | 6882, 4122, 2061 | 3786, 4122 |
| $(4,3,2,1)$ | 6249, 4581, 1635, 237 | 5610, 3936, 1215 |
| $(2,4,3,1)$ | 2502, 1752, 546 | 2136, 1164, 438 |
| $(0,5,4,1)$ | 408 | 339 |
| $(7,2,0,2)$ | 2760, 2070, 690 | 1725 |
| $(5,3,1,2)$ | 3945, 2628, 1299, 231 | 1971, 2202 |
| $(3,4,2,2)$ | 2787, 2058, 744, 96 | 2130, 1164, 438 |
| $(1,5,3,2)$ | 657, 738 | 450, 444 |
| $(6,3,0,3)$ | 685, 436, 218, 25 | 358 |
| $(4,4,1,3)$ | 604, 588, 196, 62 | 252, 322 |
| $(2,5,2,3)$ | 481, 296, 119 | 294, 150, 39 |
| $(0,6,3,3)$ | 378 | 250 |

### A.3.2 四阶接触读数的相位矩证书 {#sec-ou-appa-baryon-moment-certificate}

下列计算只使用四阶以内的矩。《OMEGA 数学》§11.2 的坐标平方 $\kappa=w^2/\lVert q\rVert^2$ 有矩 $H(n,0,0,0)=(2n)!/[4^n n!(n+1)!]$。将这些矩与下面给定的 $d_n$ 逐项对照，就可以把 §11.3 的多项式内积用于此次读数。

设同一归一化辅助电流给出实谱值 $b\in[0,1]$ 与单位相位 $J$ 的联合概率律，记 $d_n=\mathbb E[b^n]$、$c_n=\mathbb E[J^4b^n]$。若 $\operatorname{Re}\mathbb E[J^3b^2]=d_2$，则 $\mathbb E[b^2|1-J^3|^2]=0$，所以非零谱上的 $J$ 几乎处处落在三个根 $\zeta^r$ 上，其中 $\zeta=e^{2\pi i/3}$。在这些根上，$(1+2\operatorname{Re}(\bar\zeta^{\,r}J))/3$ 是第 $r$ 根的指示函数，且 $J^4=J$，故可从读数逐根求得正次谱矩。读数容许相位边缘律保持三重旋转对称，当且仅当每根都能用至多 $1/3$ 的质量实现其谱矩。对称要求三根等重，而在 $b=0$ 处给各根补足 $1/3$ 不改变任何正次矩。

例如，取
$$
(d_1,d_2,d_3,d_4)=(1/4,1/8,5/64,7/128),\qquad c_n=3d_n/8\quad(1\le n\le4).
$$
各根的谱矩为 $\alpha_r d_n$，其中 $\alpha=(7/12,5/24,5/24)$。含 $d_0=1$ 的中性矩与《OMEGA 数学》§11.2 的哈尔矩 $C_n/4^n$ 吻合至四阶。由 §11.3 的特征标正交式，$p=(\chi_0-\chi_1+\chi_2)/3=(16b^2-16b+3)/3$ 满足 $\mathbb E[p^2]=1/3$。$1-p^2$ 在零处消失且处处至多为一，故它在 $J=1$ 上的积分给出该根的质量下界 $(7/12)(2/3)=7/18>1/3$。

在第 $r$ 根取谱测度 $\alpha_r(\tfrac12\delta_{1/4}+\tfrac16\delta_{3/4})$，可实现全部四阶读数并达到相应下界。非零谱对 $\mathbb E[J^4]$ 的贡献为 $1/4$。在零谱上把质量 $7/24$、$1/24$ 分别放在 $J=e^{i\pi/4}$、$J=i$，便使 $\mathbb E[J^4]=0$，而四阶读数仍排除相位边缘律的三重旋转对称。

在这个例子里，即使第四谐波完全抵消，转动三分之一圈仍会让某个事件的概率至少改变 $1/3$。设 $x,y,z$ 为三根依次所占的质量，$s=1-x-y-z$ 为根外质量。三根贡献的第四谐波为 $H=x+\zeta y+\zeta^2 z$，其实部 $t=(3x+s-1)/2$。根外质量须抵消 $H$，故 $s\ge |H|\ge t$，代入即得 $t\ge 3x-1\ge 1/6$。

为何根上与根外各自都要付出至少 $|H|$ 的总变差距离？在一个三点轨道上，把三个权重从小到大记为 $l\le m\le u$。轮换后的总变差为 $u-l$，第四谐波模长的平方为 $(u-l)^2-(u-m)(m-l)$。对一般分布，将三个扇区的测度旋回同一扇区，以三者之和为参考测度，逐点对三个密度使用此式再积分即可。根上和根外是两个旋转不变集，距离相加，故总距离至少为 $2|H|\ge 1/3$。

取等时必有 $s=H=t=1/6$，三根质量为 $(7/18,2/9,2/9)$。根外的第四谐波恰为 $-s$，所以那里的相位几乎处处满足 $J^4=-1$。反过来，沿用上面的非零谱，在零谱处给两个非实立方根各加 $1/12$，再把 $1/6$ 任意分给 $J^4=-1$ 的四个相位。转动后这四点与原集合不交，根上与根外的距离各为 $1/6$。这就给出了全部达到最小距离的相位边缘律。[原子权重与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/3346#issuecomment-7251736367)

第四谐波抵消后，第八谐波还能有多小？考虑满足上述读数与锁定条件的全部联合律。三根上的质量下界 $(7/18,5/36,5/36)$ 对第四、第八谐波各贡献 $1/4$。从相位边缘律中扣除这三份质量，余下的 $1/3$ 可按任意相位分布放在零谱上，与上面的两个正谱值合成一个实现该边缘律的联合律。把余量归一化，以 $Z=J^4$ 记其单位圆上的像。抵消要求其均值为 $a=-3/4$。记余量下的期望为 $E$，则 $|E[(Z-a)^2]|\le E[|Z-a|^2]=1-a^2$。由 $\mathbb E[J^8]=1/4+E[Z^2]/3$ 得到闭圆盘
$$
\left|\mathbb E[J^8]-\frac7{16}\right|\le\frac7{48}.
$$

过 $a$ 作方向角为 $\theta/2$ 的弦，在两端分配使重心落在 $a$ 的权重。两个端点的 $(Z-a)^2$ 辐角均为 $\theta$，故恰好达到圆盘在这个方向的边界。混合直径两端对应的分布即可走遍整条直径；在零谱处为每个端点任选一个四次根作为 $J$ 即可实现。因此第八谐波的模最小为 $7/24$。

固定第八谐波后，第十二谐波还能取哪些值？令 $H_k=\mathbb E[J^k]$，记剩余分布的二阶矩为 $b=E[Z^2]=3(H_8-1/4)$。三个必需相位的十二次幂都等于一，故三阶矩为 $w=E[Z^3]=3H_{12}-2$。写 $D=1-a^2$。在容许范围 $|b-a^2|\le D$ 内，每个 $b$ 都给出一个圆盘：
$$
 C=\frac{2ab-a^3-ab^2}{D},\qquad R=D-\frac{|b-a^2|^2}{D},\qquad |w-C|\le R.
$$

在 $1,Z,Z^2,Z^3$ 的格拉姆矩阵中，中间两行两列构成的块对角元为一，非对角元为 $a$，行列式为 $D>0$。对这个块取舒尔补，两个对角元均为 $R$，右上角为 $w-C$，故圆盘条件恰好保证格拉姆矩阵半正定。取具有此矩阵的向量 $e_0,\ldots,e_3$。前三个向量与后三个向量的格拉姆矩阵相同，故即使向量线性相关，平移 $e_j\mapsto e_{j+1}$ 也在相应张成空间之间保内积，可延拓为全空间上的酉算子。它在 $e_0$ 处的谱测度给出所需的矩，在零谱处取四次根即可实现该相位分布。

因此 $H_{12}$ 的圆心为 $(2+C)/3$，半径为 $R/3$。在第八谐波圆盘的中心，$b=a^2$，所得圆心为 $101/192$，半径为 $7/48$。移到 $H_8=7/16+7i/96$ 时，圆心变为 $383/768-7i/64$，半径缩至 $7/64$。到达外缘时，$R=0$，第十二谐波随之唯一确定。

四次根的选择还决定第一谐波。保持 $H_4=0$，让 $H_8,H_{12}$ 自由变化。三个必需相位对 $H_1$ 贡献 $1/4$。把剩余质量归一化，记其相位为 $U$，则 $E[U^4]=-3/4$，且 $H_1=1/4+E[U]/3$。令 $X=\operatorname{Re}(U^4)$。两次使用半角公式得到
$$
 |\operatorname{Re} U|\le f(X),\qquad f(x)=\sqrt{\frac{1+\sqrt{(1+x)/2}}{2}}.
$$
内层平方根严格凹，外层函数递增且凹，因此詹森不等式给出 $|\operatorname{Re} E[U]|\le f(-3/4)=c$，其中 $c=\sqrt{(4+\sqrt{2})/8}$。于是 $\operatorname{Re} H_1$ 的值域恰为 $[1/4-c/3,1/4+c/3]$。为看清两个端点，取 $\theta=\arccos(-3/4)/4$。严格凹性迫使等号处 $X$ 恒定；要使实部达到相应极值，四次根只能取 $s e^{\pm i\theta}$，上、下端点分别对应 $s=1,-1$。由 $E[U^4]$ 的虚部为零，这对共轭相位各占一半。将它们置于零谱处，保留六个正谱原子，就能达到端点并保持全部读数。混合这两种分布即得区间内每一点。

把投影方向转过角度 $t$，就能确定 $H_1$ 在复平面上的整个值域。取 $V=e^{-it}U$，写 $x+iy=E[V^4]=-3e^{-4it}/4$，令 $\theta=\arccos(x)/4$。对 $V$ 使用同一半角界与詹森不等式，得到每个方向的支撑半平面
$$
 \operatorname{Re}(e^{-it}H_1)\le h(t)=\frac{\cos t}{4}+\frac{\cos\theta}{3}.
$$
要取等号，$V$ 只能取 $e^{\pm i\theta}$。两点的四次幂实部同为 $x$，虚部分别为 $\pm\sin(4\theta)$，故正号点的权重为 $p=(1+y/\sin(4\theta))/2$。因 $\sin^2(4\theta)-y^2=7/16$ 且 $0<\theta<\pi/4$，两个权重都为正。将这对相位转回 $U=e^{it}V$，按剩余的三分之一质量置于零谱处，即达到支撑线。满足指定四阶矩的圆周概率律在弱收敛下构成紧凸集，其均值也构成紧凸集，故这些半平面的交集恰为所求值域。

例如 $t=\pi/8$ 时，$U$ 在 $e^{i\pi/4}$ 与 $1$ 处的权重分别为 $7/8$ 与 $1/8$。此时 $E[U^4]=-3/4$，边界点为 $H_1=7(1+e^{i\pi/4})/24$。点 $1/2+i/4$ 虽然满足两个坐标轴上的界，其在此方向的投影却比 $h(t)$ 大 $(3\sqrt{2}-4)\cos(t)/12$。

这个边界点还能约束相位分布本身。取正实方向，记 $x=-3/4$、$\theta=\arccos(x)/4$、$c=\cos\theta$、$s=\sin\theta$、$S=\sin(4\theta)$。在 $E[U^4]=x$ 下，令 $\mu$ 为 $U$ 的律，$\mu_0$ 为 $z_\pm=e^{\pm i\theta}$ 上的等权律，$\Delta=c-E[\operatorname{Re}U]$。以弦长为搬运代价时，第一 Wasserstein 距离满足
$$
W_1(\mu,\mu_0)\le (1+4s/S)(2/s)\sqrt{2c\Delta}.
$$
为看出平方根从何而来，置 $A=\operatorname{Re}U$、$B=\operatorname{Re}(U^2)$。由 $2A^2=1+B$ 和 $E[B^2]=(1+x)/2=\cos^2(2\theta)$ 得 $E[A^2]\le c^2$，故 $E[(A-c)^2]\le2c\Delta$。到两根的距离之积为 $2|A-c|$，较大者至少为 $s$。投影到近根（等距时取正根）的平均代价 $D$ 因而至多为 $2\sqrt{2c\Delta}/s$。设投影后正根质量为 $p$。两根四次幂的虚部分别为 $\pm S$，而 $\operatorname{Im}E[U^4]=0$。四次幂在单位圆上为 $4$-Lipschitz，故 $S|2p-1|\le4D$。再花 $s|2p-1|$ 即可平衡两根的质量。

用两个共轭相位对可检验指数的最优性。取充分小的 $t>0$，角度 $\pm(\theta+t)$ 的一对共占质量 $w=(1-x\tan(2t)/S)/2$，角度 $\pm(\theta-t)$ 的一对共占其余质量，各对内均分。由余弦加法公式，四阶矩恰为 $x\cos(4t)-(2w-1)S\sin(4t)=x$。每个原子到近根的弦长都是 $2\sin(t/2)$，且投影后两根等重，故这就是 $W_1$。另一方面，
$$
\Delta=c(1-\cos t)-(xs/S)\tan(2t)\sin t
       =(c/2-2xs/S)t^2+O(t^4).
$$
系数为正，因此任何大于 $1/2$ 的指数都会失效。回到完整相位边缘律，两律之差为 $(\mu-\mu_0)/3$。由 $W_1$ 的 Lipschitz 对偶公式，距离与第一谐波实部缺额均恰好缩至三分之一，指数仍为 $1/2$。

若按弦长的平方计费，残余相位律的稳定性取决于两根之间要搬运多少质量。弦长 $\ell\le2$ 给出 $\ell^2\le2\ell$，故 $W_2^2(\mu,\mu_0)\le2W_1(\mu,\mu_0)$。上面的估计立即给出 $W_2(\mu,\mu_0)=O(\Delta^{1/4})$，常数对所有满足 $E[U^4]=x$ 的残余律一致。

为看出指数为何降至 $1/4$，把两原子的质量取为 $p=1/2+h$ 和 $1-p$，再调整相位以保持四阶矩。记 $\phi=4\theta$，考察方程
$$
p e^{ia}+(1-p)e^{ib}=x.
$$
在 $(h,a,b)=(0,\phi,-\phi)$ 处，左端实部、虚部对 $(a,b)$ 的雅可比行列式为 $-\sin(2\phi)/4\ne0$。由隐函数定理，零点两侧都有光滑角度 $a(h),b(h)$ 满足该方程。取相位 $e^{ia(h)/4},e^{ib(h)/4}$，所得律的缺额光滑非负且在零点消失，故 $\Delta=O(h^2)$。每个目标原子只能接收一半质量，至少有 $|h|$ 的质量须运向对侧，其弦长趋于 $2s>0$。因此充分靠近零点时 $W_2^2\ge s^2|h|$，任何大于 $1/4$ 的距离指数都会失效。

### 双层泡预选四点的代价下界 {#sec-ou-appa-bubble-four-point}

沿用第 6.1 节的双层泡读数。对于每个见证质量 $a$，令 $q=z(1-z)$，三核 $L,M,H$ 的通式是 $K(P)=\int_0^1\log(m+kz+Pq)\,dz$，$(m,k)$ 依次为 $(a,0),(a,2-2a),(2-a,0)$。动量无关的核常数并入共同偏置。归一化交错余子式权 $w$ 消去 $1,L,M$，其符号为 $s=(-1,1,-1,1)$，且 $\|w\|_1=w\cdot s=1$。于是等幅插值方程 $E=H-c_0-c_1L-c_2M=sd$ 的幅度为 $d=wH$。$M'/L'$ 严格递增，三点干扰列可逆。任意这样的残差导数在正动量平方上至多有两个不同零点，故 $wH$ 不为零，且在有序节点域内与下表的正参考幅度同号。三个以下或恰三个互异点可用干扰列插值重列，重层模方不可单独识别。 [谱比较与零点界](https://github.com/the-omega-institute/trureturing-books/issues/2649#issuecomment-7244637549)

四点上的锐放大率是 $1/d$。线性估计 $wY/d$ 达到上界，沿残差所定的系数方向对严格正模方组取两侧微扰，在充分小的逐点噪声下可使两组回复相同，得到同一下界。两内点之间及其两侧的三段各有一点的残差斜率依次为正、负、正。这用尽两个导数零点，故外点移到窗端时，相应的带号残差值只增不减。在新四点用新交错权对同一残差取平均，得到新幅度至少为旧幅度。这个移动可同时用于两个见证质量。 [第 6.1 节的读数模型](ch06-higgs-portals-and-electroweak-scale.md#sec-ou-ch06-s01)

| $a$ | 参考首内点 $u_B$ | 参考次内点 $v_B$ |
| ---: | ---: | ---: |
| $0.001$ | $1.355549$ | $2.33667$ |
| $0.99$ | $1.419312$ | $2.411461$ |

记各参考布局 $(1,u_B,v_B,3)$ 的插值残差为 $E$、幅度为 $D$，并设 $t=D/(1+99/20000)$。定义 $x=(L(P)-L(1))/(L(3)-L(1))$ 及 $W=M(1)+x[M(3)-M(1)]-M(P)$。由 $M$ 关于 $L$ 严格凸，$1<P<3$ 时 $W>0$。把端值从 $\pm D$ 调整到 $\pm t$ 得 $E_t=E+(t-D)(2x-1)$。所有端值为 $-t,t$ 的重核残差都形如 $E_t+kW$，因为保留端值只容许一个拟合自由度。令 $N^+=E_t-t$、$N^-=-E_t-t$，并置 $U=N^+/W$、$V=N^-/W$。在布局 $(1,u,v,3)$ 的实际幅度 $d$，把上述式子中的 $t$ 换成 $d$，可由同一个 $k$ 满足两个内点的等幅条件，故 $U_d(u)+V_d(v)=0$。该和关于阈值的斜率是 $-2[(1-x(u))/W(u)+x(v)/W(v)]<0$。因此 $d\ge t$ 等价于 $U(u)+V(v)\ge0$。若某布局在两个质量都符合容差 $99/20000$，由于逐质量最优幅度至少为各自的 $D$，便必须同时满足这两个不等式。

$U$ 的每个上水平集都是区间。对水平 $b$，令 $J=E_t-bW$，则 $U(P)\ge b$ 等价于 $J(P)\ge t$，且 $J(1)=-t$、$J(3)=t$。若三个升序内点依次在水平集内、外、内，从左端到这三点的三段便各有一点的斜率依次为正、负、正，迫使两处导数零点。最后一个内点到右端还有一处零点，或因斜率降到负值而迫使第三处零点，均矛盾。反射 $P\mapsto4-P$ 后用 $-E_t-bW$ 得到 $V$ 的同一性质。因而只须在两个端值都严格低于同一个内部试值的闭区间上求一元上界。区间外的值若高于就近端值，该点与内部试值将分居端点两侧，并违反上水平集的区间性。

分别取 $U$ 的闭区间 $[1.2,1.55]$、$V$ 的闭区间 $[2.1,2.65]$。每个质量分别用表中 $u_B,v_B$ 作内部试值。下标 $1,2$ 对应表的两行。区间复算在整个 $1<P<3$ 上给出 $U_1+30U_2<-32/10^6$、$V_1+30V_2<31/10^6$。相加为负，排除同时满足的两项容差条件。故每套固定四点在至少一个见证质量上的相对代价严格大于 $99/20000$，全质量最坏代价对布局取下确界后至少为 $99/20000$。

**有理区间复算。** 用克莱姆法在参考布局解矩阵列 $(1,L,M,s)$。设 $B=\sqrt{(P+k)^2+4Pm}$、$\xi=2m/(P+k+B)$、$\zeta=\xi+k/P$。对数的自变量分解成 $P(z+\xi)(1+\zeta-z)$，故泡核值为 $\log P+I(\xi)+I(\zeta)$，其中 $I(y)=(1+y)\log(1+y)-y\log y-1$。所有输入为精确有理数。各区间四则和平方根均向外舍入到 $10^{-42}$ 网格。夹定对数时，单调地处理两个输入端点，分别按二次幂缩放到 $y\in[1,2]$。以 $z=(y-1)/(y+1)$ 计算 $2\sum_{j=0}^{47}z^{2j+1}/(2j+1)$，尾项在 $[0,2/(97\cdot3^{97}(1-1/9))]$ 内。$\log 2$ 同法。

先验证两个闭区间端值均低于相应的各质量内部试值，并验证各行的 $L(3)-L(1)>1/5$、$0<M(3)-M(1)<L(3)-L(1)$、$0<D<10^{-3}$ 和 $1+|c_1|+|c_2|<4$。对每组闭区间使用分子
$$
G=N_1 W_2+30N_2 W_1-b W_1W_2,
$$
其中依次取 $N=N^+$、$b=-32/10^6$ 与 $N=N^-$、$b=31/10^6$。先做射流乘法再判号。对每个待验子段的中心 $p$ 和半宽 $h$，令动量为 $p+X$，保留到 $X^7$。乘法是柯西卷积，除法从分母乘商等于分子逐次解系数，平方根从平方回代，正阶对数系数由原射流的导数除以原射流再积分得到。

在复盘 $|P-p|\le p/2$，每个核相对 $P=1$ 的差的模小于 $\log3+1<3$。沿实轴从 $1$ 到 $p$ 后沿直线积分泡导数即可验证，因为 $\Re(m+kz+Pq)\ge(\Re P)q$。因此 $|x|<15$、$|W|<6$、$|N^\pm|<15$，从而 $|G|<4000$。在 $X\in[-h,h]$ 用区间 Horner 法取上端，加柯西尾 $4000(2h/p)^8/(1-2h/p)$ 的上界。若所得上端为负，接受该闭段，否则等分并重复。两组分别接受 22 与 20 个闭段，最大上端乘 $10^{42}$ 依次为 $-1367661072824568946678206024891$ 和 $-1221963436527227817140390235702$。直接对费曼参数作复合 Simpson 积分，在 $P=1.3878$、$2.3744$ 分别复得两个组合值约为 $-3.41555\times10^{-5}$、$2.85725\times10^{-5}$。闭窗结论由有理包络给出。

### 有限动量读数的共同重质量证书 {#sec-ou-appa-common-heavy-masses}

在固定源模型里，还可以问有限次动量读数需要多少个共同重质量。设两源使用同一相位约定，读出 $x=0,1,2,4$ 的完整厄米响应矩阵。已知两个轻质量平方及其留数，重谱由支撑在 $t\ge8$ 的有限正半定矩阵测度 $\Sigma$ 给出，响应是各轻极点与重积分 $\int (t+x)^{-1}\,d\Sigma(t)$ 之和，再加厄米仿射接触 $C_0+xC_1$。若四档数据可实现且 $C_0$ 可重拟合，至多四个不同的有限重质量平方便能重现全部数据，同时保留原接触斜率、轻留数和完整裸源归一化矩阵（手工推导）。只测两条源的裸对角归一化时，同一界仍成立。

令 $D(t)=t(t+1)(t+2)(t+4)$，对 $d\nu=d\Sigma/D$ 记矩 $M_k=\int t^k\,d\nu(t)$。保住 $M_0,M_1,M_2$ 与 $\int D\,d\nu$ 即可。四个 $D(t)/(t+x)$ 都是首一三次多项式，故四档的变化是同一个 $\Delta M_3$，可并入接触常数。为取得有限维表示，先用 $y=1/t$ 把 $d\Sigma$ 推前，再除以 $(1+y)(1+2y)(1+4y)$。新测度的零至四次矩依逆序正是 $M_4,\ldots,M_0$。将乘法算子 $y$ 压到两条源及其一、二次幂像所张成的空间，保持这五个矩。有限维压缩的每个特征值都在 $(0,1/8]$ 内，因为新测度在 $y=0$ 无质量。记压缩为 $Y$、源列为 $U$。取 $T=Y^{-1}\ge8I$ 与 $J=Y^2U$，便有 $M_k=J^*T^kJ$。

再按源空间 $V$、$TV$ 在 $V^\perp$ 中的投影 $W$、以及余空间分块。若 $\dim V=\dim W=2$，记 $T$ 的前两个对角块为 $B,E$，从 $V$ 到 $W$ 的块为可逆的 $C$，从 $W$ 到余空间的块为 $K$。在 $V$ 的正交归一基中，以《OMEGA 数学》§12.3 的 Gram 分块配方展开 $T^2J$ 的 Gram 乘积。截掉余块并把 $E$ 提高到 $E+P$，$J$ 与 $TJ$ 都不受影响。保留四次多项式矩 $\int D\,d\nu$ 的条件是

$$
P^2+A^*P+PA=K^*K,\qquad A=CBC^{-1}+E+\tfrac72 I.
$$

存在半正定解 $P$。从零出发解 $\dot P=K^*K-A^*P-PA-P^2$，两解之差随时间作矩阵合同演化，因此保持半正定序。同一合同的变常数公式也给出上下解比较，零是下解，足够大的 $\kappa I$ 是上解。自治流给出单调有界的轨道，极限即所求解。四维压缩加上 $P$ 仍满足重阈。若任一个块的维数小于二，直接压到 $V+TV+T^2V$ 即可，此时空间至多四维并保持零至四次矩。

**只校准一个非零实线性斜率读数，最坏情形就需要四个共同重质量（手工推导）。** 先校准第一条源的对角斜率。取 $t=8,9,11,12$，在每点给裸重谱 $\Sigma$ 放权 $v(t)v(t)^*/20$，其中 $v(t)=(1,t-10)^{\mathsf T}$。重裸权总和 $F=\int D\,d\nu$ 为 $\operatorname{diag}(1/5,1/2)$。在轻质量平方 $1,4$ 处分置秩一留数 $\operatorname{diag}(4/5,0)$、$\operatorname{diag}(0,1/2)$，完整裸归一化即为 $I$。用零接触生成四档数据。

扣除轻项后，两组二阶差商确定 $M_0,M_1$。减去已校准的斜率，$0,1$ 两档的第一对角差为 $-(M_2+6M_1+8M_0)_{11}$，因此也确定 $(M_2)_{11}$。对任何拟合，向量 $(t-10)e_1-e_2$ 的积分平方由这几项矩确定，在原数据上等于零。半正定性迫使拟合的 $d\nu$ 也形如 $v(t)v(t)^*d\mu(t)$。$M_0,M_1$ 的对角元依次给出标量矩 $m_0,\dots,m_3$。$F$ 的三项独立读数是 $D,(t-10)D,(t-10)^2D$ 的积分，依次给出 $m_4,m_5,m_6$。原四点的 Vandermonde 分解给出 $\det[m_{i+j}]_{i,j=0}^3=1/3086941777920000000$。任意三点的 Hankel 矩阵至多秩三。 [四点构造与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3102#issuecomment-7250725895)

推广到混合斜率或斜率的迹时，须控制拟合质量逃向无穷远。用 $y=1/t\in[0,1/8]$ 和以 $F$ 为总和的裸矩阵权紧化三点模型。$y=0$ 只贡献裸权，对 $M_0,M_1,M_2$ 的贡献都为零。若有一点在 $y=0$，有限部分只能是由 $m_0,\ldots,m_3$ 确定的两点高斯求积。其首一消去多项式 $t^2+bt+c$ 由 $m_2+bm_1+cm_0=m_3+bm_2+cm_1=0$ 确定，随后各矩用同一递推求得。记这条两点求积的裸权为 $F_{\mathrm{G}}$。由此算出余量 $F-F_{\mathrm{G}}$ 的行列式为 $-211612239225791/229140054795383680000$，排除了无穷端点。紧性于是保证对充分小的 $\epsilon>0$，只校准 $\operatorname{tr}(HC_1)$，取 $H=\operatorname{diag}(1,\pm\epsilon)$，同一组数据仍至少需要四点。

任意非零厄米读数矩阵 $H$ 在源基合同下，按惯性归为上述两种或秩一情形，允许整体改变读数的符号和尺度。对重留数作可逆合同可保留最少节点数。整体缩小合同矩阵，使变换后的重裸权总和严格小于 $I$，再把正定余量的两个秩一项放回两个轻极点，就能保持完整裸归一化。上面的四点压缩保留整个斜率，因此也给出任一单读数的上界。 [无穷端点与一般斜率读数的复算](https://github.com/the-omega-institute/trureturing-books/issues/3102#issuecomment-7250738534)

**逐次测量裸源归一化（手工推导）。** 另取两个轻质量平方 $2,3$ 与四个重质量平方 $8,9,21/2,14$。写 $s=t-8$、$\eta=1098405/957334$。在四个重节点取 $d\nu$ 的秩一权 $10^{-6}v_iv_i^*$，其中 $v_i=(1,y_i-\eta)^{\mathsf T}$，$y_0=93674/101619$，其余 $y_i=(29-s_i)/(63/2)$。乘回 $D(t_i)$ 得裸重权。将单位矩阵扣除这些裸重权后的正定余量按首主元分成两个秩一轻留数，得到总裸 Gram 矩阵 $G=I$。四档响应用此谱和仿射接触生成，只校准 $\Re(C_1)_{12}$。

对任意一个单位纯源 $u$，读出 $u^*Gu$。两个二阶差商固定重权 $d\nu$ 的零、一阶移位矩，斜率固定二阶移位矩的实交叉项。三维自伴扩张保留这三项，同时留下可调的舒尔补。裸归一误差是纯源球面坐标的仿射函数。对六个扩张皆不给出负误差的球面坐标被半空间约束在单位球内部，另两个扩张的裸归一误差矩阵之和正定。对任意 $u$，在异号的扩张参数间连续插值即可配平。扩张的非负性和迹上界给出至多三个有限质量平方，均在 $[8,69)$。 [三维扩张与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3102#issuecomment-7253925426)

若只能在给定实源平面内转动探针，哪些方向只需两个有限质量？在上述合成中心保持相同的读数与校准，令 $u=(\cos\theta,\sin\theta)^{\mathsf T}$，角度以 $\pi$ 为周期。两质量拟合的低质量节点可在一个闭区间内移动。在区间两端分别计算裸归一的缺额（中心减去拟合值）。经正因子缩放后，缺额随节点严格递增，故两端夹住零的方向恰好可拟合，端点取等也包括在内。所得两段闭弧的端点以弧度计，约为 $[0.271015,0.298103]$ 与 $[0.996730,1.006053]$。在这个实平面内均匀选取射线，两弧总长除以 $\pi$ 给出概率 $0.01159012101185\ldots$。其余方向恰需三个有限重质量。[端点符号判据与弧长复算](https://github.com/the-omega-institute/trureturing-books/issues/3102#issuecomment-7254490917)

两个单位纯源 $u_\pm=(\eta\pm i,1)^{\mathsf T}/\sqrt{2+\eta^2}$ 给出同一个正定矩阵对 $G$ 的迹配对。它们的裸读数 $m_\pm=u_\pm^*Gu_\pm$ 满足

$$
\frac{2+\eta^2}{2}(m_++m_-)=\operatorname{tr}(CG),
\qquad
C=\begin{pmatrix}1+\eta^2&\eta\\\eta&1\end{pmatrix}.
$$

四个对偶矩阵多项式共享裸系数 $C$，其余系数只用已知的零、一阶移位矩和二阶移位矩的实交叉项。用 $z=(1+s)^{-1}$ 将质量半轴紧化，逐段验证首主元与行列式为正。这正是《OMEGA 数学》§12.3 的舒尔补判号。每个多项式在一个指定有限区的闭补集上正定，在中心读数上的配对却严格为负。因此四个质量平方区间 $[8,8.32)$、$(8.32,9.72)$、$(9.72,12.25)$、$(12.25,18)$ 都须有谱权。即使容许 $z=0$ 的额外正半定裸权，结论仍成立，因为其配对系数为 $C>0$。四档响应的 $16$ 个实坐标、两个轻留数的 $8$ 个实坐标、一项斜率及两项纯源读数各有独立绝对误差至多 $4.58\times10^{-15}$ 时，四个对偶配对仍为负。因此在这个中心，认证四个有限重质量所需的纯源归一测量恰为两次。 [四区证书与原读数误差界](https://github.com/the-omega-institute/trureturing-books/issues/3102#issuecomment-7253948528)

**正交极化可分辨不同数目的质量（手工推导）。** 在同一合成中心，沿 $C$ 的两条正交特征射线测裸归一，其带权和仍给出 $\operatorname{tr}(CG)$，因而仍须四处有限质量。改测固定源坐标中的圆极化 $w_\pm=(1,\pm i)^{\mathsf T}/\sqrt2$，两项分别为 $\operatorname{tr}G/2\mp\Im G_{12}$。拟合只须匹配这两个裸读数，以及前述四档、轻留数与实交叉斜率。 [极化方向与共同裸系数](https://github.com/the-omega-institute/trureturing-books/issues/3102#issuecomment-7254403129)

把 $d\nu$ 的零、一、二阶移位矩和 $g(s)=D(8+s)-D(8)$ 的积分分别记为 $A,B,N,E$。在一处有限节点有 $B=sA$，而 $B-\tfrac{11}{2}A$ 在 $(1,0)^{\mathsf T}$ 与 $(1,4)^{\mathsf T}$ 上异号。若有两处有限节点，记其和、积为 $\sigma,\pi$。中心的 $A,B$ 为实矩阵，由此唯一确定的两个权也为实。节点二次方程给出拟合的二阶矩为 $\sigma B-\pi A$，校准的实交叉项固定 $\pi=(\sigma B_{12}-\Re N_{12})/A_{12}$。正权使两节点跨过 $11/2$，代入二次式即得 $\sigma>61/10$。将 $g$ 除以这一二次式，余式写为 $a+bs$。两节点的裸迹误差是 $f(\sigma)=\operatorname{tr}(aA+bB-E)$，因为轻留数和 $D(8)A$ 已固定。将 $f$ 写成 $\sigma-61/10$ 的三次多项式，四个系数全为负，圆极化两读数的和无法由两个有限节点配平。

在实三维扩张中调节舒尔补，半迹误差穿过零，且全部质量平方落在 $[8,17)$。扩张的裸误差矩阵为实对称，两圆极化各读出误差迹的一半，故纯有限谱恰需三处。若允许无穷端点的裸权，取 $\sigma=1253/200$。由 $A,B$ 解出的两节点权均正定，在端点加 $-f(\sigma)I/2$ 即配平两项归一。端点在四档有限动量处的核均为零，也不贡献 $A,B$，所以此时恰需两处有限质量。这个端点是紧化的边界输入。 [三节点构造、迹多项式与端点权的有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3102#issuecomment-7254459653)

**多项极化读数的联合相容性（手工推导）。** 保持同一合成中心的四档响应、两个轻留数及实交叉斜率。单位纯源的投影写为 $(I+n\cdot\boldsymbol\tau)/2$，其中 $n$ 是布洛赫球上的单位向量，$\boldsymbol\tau$ 是泡利矩阵。固定一组满足矩条件的两节点，按 $10^6$ 放大有限部分的裸归一误差，写成 $R=-bI+h\cdot\boldsymbol\tau$。令 $K$ 为同单位的正半定无穷端点权。三个不同方向确定截平面 $m\cdot n=q$，取 $|m|=1$、$|q|<1$。要使三项总误差为零，须有 $R+K=\lambda(m\cdot\boldsymbol\tau-qI)$，此式也使整个截圆上的误差为零。将 $h$ 分成沿 $m$ 的分量 $h_\parallel m$ 与垂直分量 $h_\perp$，端点权的最小本征值经 $\lambda$ 优化后为

$$
\max_{\lambda\in\mathbb R}\bigl(b-\lambda q-|\lambda m-h|\bigr)
=b-qh_\parallel-\sqrt{1-q^2}\,|h_\perp|.
$$

取 $\lambda=h_\parallel-q|h_\perp|/\sqrt{1-q^2}$ 达到此值。右边正是整个截圆上 $b-h\cdot n$ 的最小值。这给出固定两节点时三项可共同拟合的充要条件。若方向共面，三个不同方向足以检验全组。若不共面，四个仿射无关方向的精确读数已恢复整个裸 Gram 矩阵，故前述四区证书适用。因此逐一检验至多四项的子集，足以判定全组能否由两个有限节点和一个正半定端点权共同拟合。

取四个方向 $(-1,0,0)$、$(-3/5,4/5,0)$、$(-3/5,0,4/5)$、$(-3/5,-12/25,-16/25)$。它们仿射无关。在 $\sigma=1253/200$ 的同一对有限节点上，有理计算给出每个三项截圆上 $\max h\cdot n<60$，而 $b>84$。每组三项都可拟合，端点权可随子集选择。四项联合读出 $\operatorname{tr}(CG)$，重用四区对偶多项式即可排除缺失任何一个有限区的谱。四档响应、轻留数、斜率和四项裸归一共 $29$ 个实读数，各自绝对误差至多 $4.58\times10^{-15}$ 时，四个有限区仍须各有谱权。中心原谱恰有四处有限质量。 [截圆、线性配对与原读数误差的有理证书](https://github.com/the-omega-institute/trureturing-books/issues/3102#issuecomment-7254782032)

**接触常数和斜率都可重拟合时，三个共同重质量是锐上界（手工推导）。** 四个 $D(t)/(t+x)$ 的三次项相同，二次项系数都是 $7-x$。所以只须保存 $M_0,M_1$ 和 $F=\int D\,d\nu$，四个重响应的改变量 $\Delta M_3+(7-x)\Delta M_2$ 可由接触吸收。

令 $u=t-8$，写 $D(8+u)=D(8)+u h(u)$，其中 $h(u)=3624+566u+39u^2+u^3$。记 $S=\int u\,d\nu$。$S=0$ 时全部重谱都在阈值。否则在 $S$ 的像空间取 $dN=S^{-1/2}u\,d\nu\,S^{-1/2}$，其总质量为单位矩阵。设 $\Lambda=\int h(u)\,dN=\sum_i\lambda_i E_i$。至多两个特征值，且各大于 $h(0)$。在 $u_i=h^{-1}(\lambda_i)$ 放权 $S^{1/2}E_i S^{1/2}/u_i$，在阈值放余下的 $M_0$。这样保存 $S$ 和 $\int u h(u)\,d\nu$，也就保存了 $M_1$ 和 $F$。

阈值余权的正性可用二阶差商检验。令 $f(h(u))=1/u$，$L(u,v)=566+39(u+v)+u^2+uv+v^2$，$q_w(u,v)=(39+u+v+w)/L(u,v)$。二阶差商 $f[h(u),h(v),h(w)]$ 等于 $(1+wq_w(u,v))/(uvw L(u,w)L(v,w))$。对任意两个正节点，$q_w$ 的矩阵半正定。为见此，令 $r=39+u+v$，则 $\partial_u\partial_v\log q_w=(r^2-566+2uv)/L^2-1/(r+w)^2>0$。写 $s=u+v$，乘去正分母后的下界为 $1132199+148980s+5907s^2+78s^3$。在两节点围成的方形上积分即得二阶主子式非负。因此二阶差商矩阵也半正定，重节点取连续极限。在 $\Lambda$ 的特征基中逐项作线性插值，插值项的积分是 $f(\Lambda)$。余项由差商矩阵的对角合同及 Schur 乘积正性给出 $\int f(h(u))\,dN\succeq f(\Lambda)$。乘回 $S^{1/2}$ 即证阈值余权非负。

三点确有必要。将两条对角谱各自归一为概率，分别取 $\delta_9$ 和 $(\delta_8+\delta_{10})/2$。均值同为 $9$，$D$ 矩分别是 $12870$ 与 $13560$。若共用两个质量，概率与均值已唯一确定两点权，因而不能得到不同的 $D$ 矩。两谱可各缩到一半裸归一化，其余由两个轻极点各放 $I/4$ 补足。原圆弧场的真实两源和四档读数仍需由主配分函数给出。 [三点构造与复算](https://github.com/the-omega-institute/trureturing-books/issues/3102#issuecomment-7250641486)

**增加动量读数时的谱识别（手工推导）。** 仍用上面的四个秩一重模，固定两个轻极点及留数，允许整个厄米仿射接触重拟合。记 $x_1,\ldots,x_m$ 为互异非负动量读数点，$s=t-8$，$D_m(s)=\prod_j(s+8+x_j)$，并对重谱作归一化 $d\nu=d\Sigma/D_m$。扣除轻极点后，取加权和，系数为

$$
c_{jk}=\frac{(-8-x_j)^k}{\prod_{\ell\ne j}(x_\ell-x_j)},\qquad 0\le k\le m-3.
$$

拉格朗日插值给出 $\sum_j c_{jk}D_m(s)/(s+8+x_j)=s^k$。比较最高两次幂的系数可见 $\sum_j c_{jk}=\sum_j c_{jk}x_j=0$。这 $m-2$ 行独立，恰好消去节点上的仿射函数。因此可重拟合接触的 $m$ 档匹配等价于匹配矩 $M_k=\int s^k\,d\nu$，$0\le k\le m-3$。

五档给出 $A=M_0,B=M_1,N=M_2$。中心各点的归一权写作 $w_i(1,z_i)^{\mathsf T}(1,z_i)$，其中 $w_i>0$，$z_i=y_i-\eta$ 随 $s_i$ 严格递减。以 $(11,\Re 12,22)$ 展开三个矩，行列式中的每个三点项是正权与两个 Vandermonde 行列式的乘积。各项同号且非零，所以三个矩线性无关，两点不能配平。另一方面，取 $B^{-1/2}NB^{-1/2}$ 的两个不同正特征值 $\lambda_j$ 为正节点，谱投影 $E_j$ 给出权 $B^{1/2}E_j B^{1/2}/\lambda_j$，立即匹配 $B,N$。在零点放余权 $A-BN^{-1}B$。中心的块矩 $\left(\begin{smallmatrix}A&B\\ B&N\end{smallmatrix}\right)$ 正定，因为四个求值行 $(1,z_i,s_i,s_iz_i)$ 独立。三个正节点的 $z_i$ 落在同一条非水平直线上，三行张成该直线上的二次多项式求值空间，零节点的 $z_0$ 偏离此线。故余权由舒尔补判为正定。

六档再给出 $M_3$。设 $h(s)=(29-s)/(63/2)-\eta$，$q(s)=(-h(s),1)^{\mathsf T}$。中心满足 $\int s q^*d\nu q=0$、$\int q^*d\nu q>0$。这两项由已知的矩确定。第一式的正性把 $s>0$ 的谱权限制到 $g(s)=(1,h(s))^{\mathsf T}$ 的方向，第二式迫使 $s=0$ 有原子。移位 Gram 矩阵 $\left(\begin{smallmatrix}M_1&M_2\\M_2&M_3\end{smallmatrix}\right)$ 的秩为三，每个正支撑点最多贡献一秩。于是有限谱至少有四点，含阈值 $t=8$。

六档仍允许不同谱。写 $M_k=J^*T^kJ$，$T=\operatorname{diag}(s_i)$，$J$ 的第 $i$ 行是 $\sqrt{w_i}(1,z_i)$。取非零 $v$ 同时垂直于 $J$ 的两列与零本征向量。将 $T$ 扩为

$$
\widetilde T=
\begin{pmatrix}
T & v\\
v^* & 1+\sum_{s_i>0}|v_i|^2/s_i
\end{pmatrix},\qquad
\widetilde J=\begin{pmatrix}J\\0\end{pmatrix}.
$$

正块的舒尔补为一。零至三阶矩保持，四阶矩增加 $(J^*Tv)(J^*Tv)^*$。由四个求值行的独立性，$[J,TJ]$ 可逆，故该增量非零。用 $D_6$ 乘回谱权并重拟合接触便得到另一条正谱。

第七点 $x$ 的任一非盲纯源足以区分原谱与所有这些六档完成。仍用 $D_6$，在 $s>0$ 写归一谱差为 $gg^*d\rho$。由 $M_1,M_2,M_3$ 相等及 $h$ 的非零斜率，标量差的 $1$ 至 $5$ 阶矩都为零。由 $M_0$ 相等，把 $\rho$ 在 $s=0$ 补上抵消总质量的原子，就能表示整个矩阵谱差，同时令零阶矩为零。记 $c=8+x$，由六阶差商消去仿射接触。将 $g(s)g(s)^*$ 减去 $g(-c)g(-c)^*$ 再除以 $s+c$，商为一次矩阵多项式，其积分为零。因此重拟合后的原响应差为

$$
\Delta R(x)=\prod_{j=1}^{6}(x-x_j)\,
g(-c)g(-c)^* \int\frac{d\rho(s)}{s+c}.
$$

若单位纯源 $u$ 满足 $u^*g(-c)\ne0$，沿它测得相同读数即迫使整矩阵差为零。第一条坐标源总能胜任。垂直于 $g(-c)$ 的那条复射线对所有六档完成给出同一个第七读数。

于是可用七档的 $D_7$ 归一，恢复零至四阶矩。用这组权重重新写 $J$。因 $[J,TJ]$ 可逆，可取 $2\times2$ 矩阵 $C,L$ 使 $T^2J=JC+TJL$。令 $P(s)=s^2I-C-sL$，则中心有 $\int P^*d\nu P=0$。其行列式为首一四次式，并在四个互异 $s_i$ 上为零。积分平方的正性因此迫使任何匹配谱支撑于 $s_i=0,1,5/2,6$。零至三阶矩的 Vandermonde 线性方程逐项确定矩阵权，两个原动量读数随后确定接触。以上结论使用精确合成读数，容许 $t\ge8$ 上任意有限正半定矩阵测度。若模型另设无穷端点裸权，所有有限动量的核在该端点为零。[有理复算与完整推导](https://github.com/the-omega-institute/trureturing-books/issues/3102#issuecomment-7255131820)

**裸权和第七档联合约束重谱（手工推导）。** 仍固定 $x=0,\ldots,5$ 的六档完整响应与两个轻留数。在第一坐标源上，令 $B$ 为有限谱的总裸归一减去中心值 $1$，令 $720S$ 为 $x=6$ 的响应减去中心响应。两项新增读数可以偏离中心。上述秩一约束和零至三阶矩匹配把任一完成写成零点的固定中心矩阵权加上 $g(s)g(s)^*d\sigma$。这里 $\sigma$ 是半线上的正标量测度。事实上，$s>0$ 的谱权沿 $g(s)$，其一至五阶标量矩由矩阵矩确定。零点余权与固定中心权相差 $g(0)g(0)^*$ 的标量倍数。中心零点方向与 $g(0)$ 线性无关，正性要求该倍数非负。这样 $\sigma$ 的零至五阶矩与中心三原子测度 $\sigma_*$ 一致。

令 $p(s)=(s-1)(s-5/2)(s-6)$，$c=14$，$d=-p(-c)>0$。由于 $D_6$ 首一，有限裸权超额为 $B=\int p^2\,d\sigma$。六档差商公式在 $x=6$ 给出第一源的原始响应超额 $\Delta R_{11}(6)=720S$，其中

$$
S=d^{-2}\int\frac{p(s)^2}{s+c}\,d\sigma(s).
$$

系数 $720=D_6(-c)$ 来自六个动量差的乘积。积分公式用到 $(p(s)^2-d^2)/(s+c)$ 的次数至多为五。$B$ 与 $S$ 均非负，任一为零都使有限谱回到中心。记 $q(s)=s^2-(173677/22782)s+233215/22782$ 和 $N=49/303760000$，分别是中心测度 $s\,d\sigma_*$ 的首一二次正交多项式及其平方范数。对 $B>0$，$(B,S)$ 的可行域恰为

$$
0<S\le U(B),\qquad U(B)=\frac{B}{c\,d\,[d+(B/N)q(-c)]}.
$$

因此原始第七档响应超额的上界为 $720U(B)$。

恰有四处有限质量的完成都在上边界。为看出这一点，将 $s\,d\sigma$ 写成三节点测度，用归一正交多项式的基表示乘法算子。其零至四阶矩固定三对角矩阵的前两列，只有最后一个对角元可以相对中心增加 $h$。首一特征多项式变为 $p-hq$。由秩一求逆，零点沿 $g(0)$ 的余权为 $hN/\{[-p(0)][-p(0)+h q(0)]\}$，故正谱恰允许 $h\ge0$。三对角矩阵的五次幂给出 $B=hN$，因为从第一坐标出发且经过改动对角元的唯一五步路径是 $1,2,3,3,2,1$。在 $-c$ 处作同样的秩一求逆，并计入零点余权，得到 $S=U(B)$。[三对角矩阵与有限谱权的复算](https://github.com/the-omega-institute/trureturing-books/issues/3102#issuecomment-7255355362)

任意正谱在同一 $B$ 下也满足这条上界。令 $F(s)=s[p(s)-(B/N)q(s)]^2$。六次多项式 $[1-F(s)/F(-c)]/(s+c)$ 在半线上压住 $1/(s+c)$，因为 $F(-c)<0$ 且 $F(s)\ge0$。它的积分由固定的零至六阶矩决定，上边界谱在接触点取等。等号迫使支撑落在这四个点，已知矩随即确定权。对 $B'>B$，以 $B/B'$ 的比例混合上边界的 $B'$ 谱和中心谱，可保持 $B$，又使 $S$ 取到从 $U(B)$ 到零之间的任一严格内值。由于 $U$ 严格递增且 $S>0$ 时必在 $U$ 的值域内，两项新增读数各自单测都容许四处质量。

严格内区恰需五处有限质量。令 $d\gamma=d\sigma/(s+c)$，以 $g_j$ 记 $\gamma$ 的矩，由 $g_0=g_{0,*}+S$ 和 $g_{j+1}=\int s^j\,d\sigma-cg_j$ 确定零至七阶矩。令 $H=(g_{i+j})$、$K=(g_{i+j+1})$，其中 $0\le i,j\le3$。上述混合谱的正节点至少有四个，因此 $H,K$ 都正定。$K$ 的秩迫使任何完成有至少四个正节点，再加六档已强制的阈值点。反过来，在 $H$ 内积下，$H^{-1}K$ 是正的自伴算子，前三次作用把常数依次送到 $s,s^2,s^3$。常数向量循环，因此它的谱测度有四个不同正节点并重现零至七阶矩。各权乘以 $s+c$ 后还原为 $\sigma$，再乘回 $D_6(s)g(s)g(s)^*$ 并加回固定阈值权，得到五个秩一模。[《OMEGA 数学》的正分块矩阵消元](https://github.com/the-omega-institute/trureturing-books/blob/caec051cd203c35c509501348c144ebdd8411b47/books/omega-math/zh/ch12-algebraic-extensions-and-schur-positivity.md#ex-ch12-schur-worked)

这四个正节点还给出最高质量平方的锐下界 $8+\lambda_{\max}(K,H)$，因为支撑 $s\le R$ 蕴含 $RH-K\succeq0$，而上述谱取等。例如 $B=49/303760000$、$720S=7/23288985500000$ 时，这个下界约为 $14.0457385306358$。若裸读数另计任意正半定无穷端点权，只需四处有限质量即可覆盖 $B_\mathrm{tot}\ge0$、$0\le S\le U(B_\mathrm{tot})$。取达到 $S$ 的上边界有限谱，把剩余的裸权放在端点。$S=0$ 时有限谱取中心。第五处的判据因此依赖裸读数能否单独测得有限谱权。这是精确合成读数的结论。[可行域和广义特征值的有理证书](https://github.com/the-omega-institute/trureturing-books/issues/3102#issuecomment-7255440574)

**从时间转移到可辨识的谱线（手工推导）。** 若已给定正定厄米转移矩阵 $T$、周期 $N$ 个时间层、格距 $a>0$ 及两局域源算符 $J_i$，记 $Z=\operatorname{tr}T^N$、$C_{ij}(n)=Z^{-1}\operatorname{tr}(T^{N-n}J_iT^nJ_j^\dagger)$。反射偶部取 $R(k)=\sum_{n=0}^{N-1}\cos(2\pi kn/N)C(n)$，对应 $x_k=2[1-\cos(2\pi k/N)]/a^2$。在转移本征基中，设 $p_l=\lambda_l^N/Z$，$v_{lm}=((J_1)_{lm},(J_2)_{lm})^{\mathsf T}$。每对 $\lambda_l>\lambda_m$ 给出 $z=\lambda_m/\lambda_l$ 及

$$
\begin{aligned}
t_{lm}&=\frac{(1-z)^2}{a^2z},\\
W_{lm}&=\frac{(p_l-p_m)(z^{-1}-z)}{2a^2}
       (v_{lm}v_{lm}^*+v_{ml}v_{ml}^*)\succeq0.
\end{aligned}
$$

同一极点的矩阵权相加。对有序跃迁作有限几何求和，再平均正负频率，利用 $(1-z\cos\omega)/(1-2z\cos\omega+z^2)=1/2+(1-z^2)/[2(1-2z\cos\omega+z^2)]$，得到非零频率上的 $R(k)=[C(0)-C(N)]/2+\sum W_{lm}/(t_{lm}+x_k)$。等时两种次序的平均消去这个常数，原作用中的额外局域源 Hessian 还须单独确定。零频额外含等能级块的 $N\sum_{\lambda_l=\lambda_m}p_l v_{lm}v_{lm}^*$，取连通响应时再减去热均值的外积乘 $N$。在已有微观转移矩阵时，还能直接计算有限裸权

$$
\sum_{\lambda_l>\lambda_m}W_{lm}
=\frac{C(-1)-C(1)+C(N+1)-C(N-1)}{2a^2}.
$$

两侧对每对有序跃迁展开即相等，简并块自动抵消。式中的负时间和超周期时间须用实际逆幂计算。该普通周期热迹推导覆盖复源及简并能级。[离散热迹恒等式与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/3102#issuecomment-7255612132)

在上述合成中心，两个轻极点与四个重极点的平方共为 $t_i=2,3,8,9,21/2,14$。若连轻留数也未知，可对正半线上的整个有限半正定矩阵谱测度 $d\mu$ 作动量差商，用 $d\nu=d\mu/\prod_{j=1}^m(t+x_j)$ 提取零至 $m-3$ 阶矩。将中心每条实秩一留数写成 $b_i g_i^*g_i$，其中 $b_i>0$，源行 $g_i$ 的首个非零分量归一为一。令 $G$ 收集六行，$T_0=\operatorname{diag}(t_i)$。求值矩阵 $V=[G,T_0G,T_0^2G]$ 的行列式为 $41852695981515930425/9183216112116451794$。故有唯一首一三次矩阵多项式 $P(t)$ 满足 $g_iP(t_i)=0$，且 $\det P(t)=\prod_i(t-t_i)$。九档不同的正动量确定直至六阶矩，因而确定 $\int P^*d\nu P=0$。正性把谱支撑限制于六个根，前六个矩的 Vandermonde 方程确定全部权，任两档再确定仿射接触。

八档已能固定六维空间中由两源及其一、二次乘法生成的内积和乘法压缩。对第九档 $c>0$，取二次列多项式 $f$，在中心满足 $g_i(t_i+c)f(t_i)=g_i u$。第九档归一 Stieltjes 函数之差在源 $u$ 上恰等于

$$
\int\frac{[u-(t+c)f(t)]^*d\nu(t)[u-(t+c)f(t)]}{t+c}\ge0.
$$

展开后除原 Stieltjes 项外仅含前六个矩，这正是《OMEGA 数学》§12.3 有理 Gram 配方在矩空间中的用法。乘回已知因子 $\prod_{j=1}^8(c-x_j)$，便得到重拟合接触后的第九档原始响应差。故第九档只测迹也足以迫使整个差为零。八档本身仍容许正自伴扩张。在八档中心归一权的对角度量 $W$ 中，取 $v$ 垂直于 $[G,T_0G]$ 的列，向乘法矩阵增添一维，取交叉块 $v,v^*W$ 和末对角 $1+v^*WT_0^{-1}v$。舒尔补给出正定性，观测方向走到新增维并返回至少需六步，故零至五阶矩保持。第九档的归一 Stieltjes 差为正倍数的 $zz^*$，$z=G^*W(T_0+c)^{-1}v$。由 $V$ 可逆，二维许用 $v$ 空间到 $z$ 为同构，可以让任一指定纯源看不到差异。周期 $N=18$、$a=1/4$ 已提供九个不同的正动量 $x_k=32[1-\cos(\pi k/9)]$。在只用非零时间动量的这个中心实验中，前八档测矩阵、第九档测迹便可识别六组权及接触，而 $N\le17$ 仍存在不同正谱的精确完成。[六条谱线、矩空间与扩张的有理核验](https://github.com/the-omega-institute/trureturing-books/issues/3102#issuecomment-7255692793) · [《OMEGA 数学》的舒尔配方](https://github.com/the-omega-institute/trureturing-books/blob/caec051cd203c35c509501348c144ebdd8411b47/books/omega-math/zh/ch12-algebraic-extensions-and-schur-positivity.md#ex-ch12-schur-worked)

这个谱的转移能级数也有独立约束。格距 $a=1/4$ 时，六个比值 $z_t=(32+t-\sqrt{t(t+64)})/32$ 乘法独立。比如 $z_8=1/2$，其余五个判别式的平方类各有独有奇赋值素因子 $11,67,73,149,13$。合成二次域中可逐个改变根号符号，将对应比值送到其倒数。对任意整数幂积等于一的关系施加这一共轭，便逐个迫使指数为零。为每条已分辨谱线选出一对产生它的能级，以能级为顶点、跃迁为边。任何回路都给出比值乘积关系，六条边因此构成森林，至少要七个不同的转移本征值。取本征值 $1,z_{t_1},\ldots,z_{t_6}$，两源只连接公共本征态与其余六态，按正热因子缩放即可实现本例六个秩一留数，达到七级下界。

若六个平方极点只能独立确定在 $[t_i-e,t_i+e]$，令 $g_a(t)=2\operatorname{arsinh}(a\sqrt t/2)$。至多六个能级的图必须出现一个有向简单回路，故存在符号 $r_i\in\{-1,0,1\}$、至少三个非零，使 $\sum_i r_i g_a(u_i)=0$。整体反向归一后，长度三至六的候选数为 $60,105,90,31$。函数单调，带符号和在箱上的最小、最大值由各端点取得。固定 $a=1/4$，对全部 $286$ 种候选作有向区间检验，首次可闭合的回路是 $r=(-1,1,-1,1,1,-1)$。其阈值由

$$
\sum_i r_i g_a(t_i-r_i e_*)=0
$$

唯一确定，且 $0.0112101683337203903358608631<e_*<0.0112101683337203903358608632$。在等号处沿前五步作带符号能隙的累加，连同初点零得到六个互异的顶点，第六步精确回到零。平移后取指数可实现六个正转移本征值，缩放选定边的源元又可实现六个给定秩一权。下阈值内原七级星形仍可取。若共同格距在 $[0.2475,0.2525]$ 变化，首次闭合阈值由格距下端达到，介于 $0.01084850956540$ 与 $0.01084850956545$。这些阈值约束的是已分辨的极点平方误差。应用于原生圆弧场，还需由主配分函数给出正定转移矩阵、实际源响应、谱权和接触约定，并解释热能级差与物理粒子质量的关系。[回路阈值及格距标定的两套证书](https://github.com/the-omega-institute/trureturing-books/issues/3102#issuecomment-7255779774)

**周期加倍后的跃迁端点（手工推导）。** 若这个六谱线模型恰有七个不同的转移本征值，保持同一 $T$、格距和源，把周期从 $N=18$ 加倍到 $36$，就能从留数重建每条谱线的两个端点。六条选定的边在七个顶点上组成一棵树。假如另一对能级也给出 $z_t$，沿树上连接它们的唯一路径相乘便得一个带符号的比值乘积。乘法独立性迫使这条路径只含原来标为 $t$ 的边。能级内部的简并仍可使同一条边有多个源矩阵元。

令 $Z_n=\operatorname{tr}T^n$，$w_t(n)=\operatorname{tr}W_t(n)>0$。对于端点 $\lambda_u>\lambda_v=z_t\lambda_u$，热迹公式给出 $w_t(n)=b_t(\lambda_u^n-\lambda_v^n)/Z_n$，其中 $b_t>0$ 由格距、比值和固定源在这两个本征空间之间的矩阵元给定。平方差分解给出

$$
U_t=\frac{w_t(2N)}{(1+z_t^N)w_t(N)}
    =\frac{Z_N}{Z_{2N}}\lambda_u^N,\qquad
L_t=z_t^N U_t=\frac{Z_N}{Z_{2N}}\lambda_v^N .
$$

所有端点共用同一个正因子。将相等的端点读数并在一起，即恢复带谱线标签的树。每个读数除以最大值再取 $N$ 次方根，即得相对转移本征值。第二个周期的六个极点已由第一段数据给定。任选八档不同的正动量测迹即可确定六个留数迹和两项仿射接触，因为两个拟合的差乘以 $\prod_t(x+t)$ 后至多七次，在八点为零。

例如，以 $1$ 为公共上端点的星形和从 $1$ 起依次乘入 $z_8,z_2$ 及其余四个比值的链形，都能通过逐边缩放各自的源矩阵元匹配 $18$ 层的留数。每个模型内部固定其源再测 $36$ 层，星形给出 $U_2/U_8=1$，链形给出 $2^{-18}$。七级假设限定了这项重建的范围。将 $T$ 换成 $T\otimes S$、源换成 $J_i\otimes I$ 时，每个周期的正规化热迹中 $\operatorname{tr}S^n$ 都约掉，附加的正定转移因子 $S$ 可以增加系统的能级数。

固定上述精确极点，若两个周期的留数迹各有至多 $\varepsilon<1$ 的相对误差，则 $\widehat U_t/U_t$ 和 $\widehat L_t/L_t$ 都在 $[(1-\varepsilon)/(1+\varepsilon),(1+\varepsilon)/(1-\varepsilon)]$ 内。对端点读数取对数后除以 $N$，误差上界为

$$
E=\frac{1}{N}\log\frac{1+\varepsilon}{1-\varepsilon}.
$$

同一能级的任意两次读数相差至多 $2E$。将十二个读数排序，在每个大于 $2E$ 的相邻间隔处切开。每个能级的全部读数必落在同一组。若恰切成七组，七级假设保证每组只对应一个能级，谱线标签随各端点归组而恢复。若真实最小对数谱隙大于 $4E$，不同能级的任意两次读数至少相隔真实谱隙减去 $2E$，所以此程序必给出七组。

第二周期的原始迹读数也有直接的误差预算。令 $D(x)=\prod_t(x+t)$，用八个不同节点 $x_j$ 的 Lagrange 基 $\ell_j(x)$ 插值分子 $D(x)R_{\mathrm{tr}}(x)$，其中 $R_{\mathrm{tr}}$ 为响应的迹。因 $w_t(2N)$ 等于该分子在 $-t$ 的值除以 $D'(-t)$，节点读数的绝对误差界 $\eta_j$ 导致

$$
|\widehat w_t(2N)-w_t(2N)|
 \le \frac{\sum_j |D(x_j)\ell_j(-t)|\eta_j}{|D'(-t)|}.
$$

这个界让动量采样位置对端点重建精度的影响可直接核算。第一周期的留数误差需另行界定，同一相对误差预算须覆盖两个周期。

### 双真空读数的质量上界 {#sec-ou-appa-vacuum-mass-bound}

沿用 [§11.3.1](ch11-induced-gravity-and-dark-energy.md#sec-ch11-four-layer-hits) 的零裸真空项和固定外部 $M_P$，记 $B_w(z)=\int_w^\infty t^{-3}e^{-zt}\,dt$、$z=m^2/M_P^2$。参考的 $N\ge2$ 个等权正单位态都在 $s>0$，对照的 $N$ 个态取任意有限非负平方质量。比较 $u>0$ 与 $v=u+h$ 处的逐态平均读数，两个偏差分别记为 $e_1,e_2$。令 $f=B_u$、$g=B_v$、$p=(N-1)/N$、$C_h=(f+g)/2$。可将一态移到任意大的有限质量，恰从 $\max(|e_1|,|e_2|)$ 的允许值达到下述阈值开始。对于参考单层，$W_1=N^{-1}\sum_i|z_i-s|$，故质量上界和输运上界同时失效。

为计算阈值，先在紧化区间 $[0,\infty]$ 上取 $f(\infty)=g(\infty)=0$。令 $A_w(z)=\int_w^\infty t^{-2}e^{-zt}\,dt$。$g\circ f^{-1}$ 的斜率为 $A_v/A_u$。因为 $A_v$ 的条件积分均值严格大于短段 $A_u-A_v$ 的均值，$A_v/(A_u-A_v)$ 对 $z>0$ 的对数导数严格为负。故 $A_v/A_u$ 随 $f(z)$ 严格上升，$g\circ f^{-1}$ 严格凸。$g\circ C_h^{-1}$ 的斜率为 $2(A_v/A_u)/(1+A_v/A_u)$，也严格上升。连续性将严格凸性延至闭区间。

若一态在无穷端，其余 $f$ 坐标的均值为 $x$，则 $e_1=px-f(s)$，$e_2\ge p(g\circ f^{-1})(x)-g(s)$。若 $C_h(s)\le pC_h(0)$，取 $t_h$ 使 $pC_h(t_h)=C_h(s)$。在边界谱 $(\infty,t_h,\ldots,t_h)$，Jensen 不等式作用于 $g\circ C_h^{-1}$，给出 $e_2=-e_1>0$。若 $x\le f(t_h)$，首项负误差至少为 $\varepsilon_*=f(s)-pf(t_h)$。若 $x\ge f(t_h)$，第二项正误差至少为 $\varepsilon_*$。若 $C_h(s)>pC_h(0)$，因为短段上 $e^{-st}$ 的 $t^{-3}$ 加权均值严格大于全区间均值，后者又严格大于尾段均值，所以 $C_h(s)/C_h(0)<f(s)/f(0)$。每个边界谱都满足 $e_1\le pf(0)-f(s)<0$。令其余态都取零质量，第二误差严格大于第一误差，因为 $(f(s)-g(s))/(f(0)-g(0))>f(s)/f(0)>p$，且两误差之和仍为负。故此时 $\varepsilon_*=f(s)-pf(0)$。

低于边界最小误差，紧性给出有限质量上界。若有中心根，在任意大的有限 $X$ 放一态，令其余态在 $t(X)$，由 $C_h(t(X))=C_h(t_h)-C_h(X)/(N-1)$ 配平平均。新坐标是旧边界坐标向常坐标 $C_h(s)$ 的严格凸组合。由 $g\circ C_h^{-1}$ 的严格凸性，$0<e_2=-e_1<\varepsilon_*$。若没有中心根，把边界谱的无穷态改为充分大的有限质量，两项误差也进入预算。固定态数保证每个远离参考的态都带 $1/N$ 的权重。对无质量上限的任意正实权谱，任意正误差预算都可在远端加入一份足够小的权重，故没有正的阈值。

[《OMEGA 数学》§7.3 的有限割线](https://github.com/the-omega-institute/trureturing-books/blob/1a5a9ce005a7c851b4b88e5fdd11c872680b2820/books/omega-math/zh/ch07-second-order-jet-calculus.md#sec-ch07-fidelity-derivation) 对应这里以 $u$ 为基点、对实函数 $w\mapsto-B_w(z)$ 取步长 $h$。其割线 $G_h=(f-g)/h$ 是 $w^{-3}e^{-wz}$ 在短段的平均，导数界 $(3+e^{-1})u^{-4}$ 来自 $ze^{-wz}\le 1/(ew)$，故 $G_h$ 在整个质量半轴一致趋于 $e^{-uz}/u^3$，误差至多 $h(3+e^{-1})/(2u^4)$。若 $f(s)\le pf(0)$，以 $pf(t_0)=f(s)$ 定义 $t_0$，则 $\varepsilon_*(h)/h\to\lambda_*=(e^{-us}-p e^{-ut_0})/(2u^3)>0$。这里严格正号来自 $e^{-uz}$ 作为 $f(z)$ 的函数严格凹，其斜率 $u/\int_u^\infty t^{-2}e^{-(t-u)z}dt$ 随 $z$ 严格上升。

沿 $h\downarrow0$、$\varepsilon_h\to0$ 且 $\varepsilon_h/h\to\lambda$ 的路径，若 $\lambda<\lambda_*$ 而质量无界，则紧化极限至少有一个无穷态。第一读数固定其余态的平均 $f$ 值为 $f(t_0)$，Jensen 不等式使热读数亏差至少为 $2u^3\lambda_*$，与原误差预算矛盾。若 $\lambda\ge\lambda_*$，对每个固定且足够大的 $X$，上述有限态构造的极限坐标严格收缩边界谱，故两项原误差的模除以 $h$ 后趋于严格小于 $\lambda_*$ 的值。每个这样的 $X$ 最终可行。若 $f(s)>pf(0)$，任何单态都有 $f(z_i)\ge N(f(s)-\varepsilon_h)-(N-1)f(0)$，误差趋零时始终给出统一质量上界。

若保留质量带 $[0,Z]$ 并固定 $N$，§11.3.1 的弱极限条件还须加上 $\nu=N^{-1}\sum_{i=1}^N\delta_{z_i}$。沿 $h\downarrow0$、$\varepsilon_h\to0$、$\varepsilon_h/h\to\lambda\in[0,\infty]$，这些条件对等权谱也充分。必要性用 $[0,Z]^N$ 的紧性和核的一致收敛。$\lambda=0$ 只剩参考谱。$\lambda>0$ 时将目标的 $f(z_i)$ 坐标略向共同均值 $f(s)$ 收缩，得到内点和严格的差读数余量，再把每一坐标加上 $C_h(s)-f(s)$ 并用 $C_h^{-1}$ 还原质量。平均读数精确匹配，原误差之模除以 $h$ 后收敛到收缩后热读数亏差的一半（热核取 $e^{-uz}/u^3$）。令收缩量随 $h$ 分阶段趋零，便逼近目标。$\lambda=\infty$ 时略去亏差上界。

取 $u=s=1$、$N=3$，二分求解 $pC_h(t_h)=C_h(s)$。可直接在 $x=1/t$ 下求积 $B_w(z)=\int_0^{1/w}x e^{-z/x}\,dx$，也可用 $B_w(z)=((1-wz)e^{-wz}+(wz)^2 E_1(wz))/(2w^2)$，其中 $E_1(x)=-\gamma-\log x-\sum_{k\ge1}(-x)^k/(k\,k!)$。在 $h=0.1$，$t_h\approx0.716734597894$，$\varepsilon_*\approx0.00157116417526$。令 $X=8$，得 $t(X)\approx0.716785172747$，两原始误差约为 $\pm0.00156848431075$，均在门槛之内。以 $h=0$ 的单核方程计算，$t_0\approx0.706516852279$，$\lambda_*\approx0.019486503024$。本推导适用于正等权的一圈模型。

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

当 $0<s\le7.63385\times10^{-10}$ 时，两端 $\alpha_{10}=1,2$ 的第四矩差严格异号，且消元组合在整个 $[1,2]$ 上大于 $s^2/20000$。连续性给出第四矩等值点，在那里消元组合就是第五矩差。取实际零点时，计重数的第 $44\,119$ 个正非平凡零点纵坐标在 $(36193.71482,36193.71483)$ 内，对应的 $s=(\gamma^2+1/4)^{-1}$ 低于上述上界。实际最早发生第五矩分离的编号仍待确定。对固定 $s,\kappa$，沿盒长序列令调节比和均匀根场律同时取收敛子序列。各矩是有界局部读数，因而第四矩等号与统一的第五矩正差传到极限。沿 $s\downarrow0$ 的构造，两海调节量都增大。[实际零点计数及强度换算](https://github.com/the-omega-institute/trureturing-books/issues/3103#issuecomment-7252962027)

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

对 $0<\varepsilon\le 1/2$，取 $n=\lceil 32/\varepsilon\rceil-1$、$b=n+2$、$\delta=\varepsilon/64$、$D=128$、$M=\binom{850}{50}$。令 $q(\delta)=(\delta/5)^{50}/[100M(2D+1)^4(128D/\delta)^{8D}]$。当周期盒边长 $L\ge b$ 时，每个表示满足

$$
L^{-4}\,\mathbb E_{P_\mu}\operatorname{Tr}\mathbf 1_{(-\varepsilon,\varepsilon)}(H_R)
\ge \frac{q(\delta)^{16n^4}}{(2b)^4}.
$$

先构造零动量零模。前四条常值链依次取 $A_0,A_0,B_0,B_0$，其中两种反射的首块为 $\left(\begin{smallmatrix}c&\pm s\\ \pm s&-c\end{smallmatrix}\right)$、尾块为 $\operatorname{diag}(-1,1,1)$，且 $c=21/160$、$s=\sqrt{25159}/160$。第五步为单位，四条基本链各等于自己的逆，零动量动能项抵消。Wilson 标量部在共轭基本的 $e_1$ 和外平方的 $e_1\wedge e_4$ 上都为 $(4-m)-4c=0$。将颜色向量乘以边长 $n$ 的四维乘积正弦窗并归一化。轴向窗差的范数至多 $\pi/(n+1)$，四轴对角窗差至多 $2\pi/(n+1)$。在各方向的自旋矩阵本征空间上，前后移位系数的绝对值之和为一，且两个窗差范数相等。五步总残差至多 $6\pi/(n+1)$。若涉及的基本链都在参照链的 $\delta$ 开球内，外平方的链距至多 $2\delta$，闭合对角积的链距按四段相加。两表示的残差于是至多 $r=6\pi/(n+1)+16\delta\le 47\varepsilon/56$。

正海因子给每条基本链的任意 $\delta$ 开球统一的条件概率下界 $q(\delta)$。固定其余链后，该键只影响一个轴移和一个闭合对角移。计入伴随，四个有向项各占四个自旋分量。依行列式的列多线性，$P_\mu$ 在该键的五十个实矩阵坐标中次数至多 $2(16\cdot5+2\cdot16\cdot10)=800$。次数至多 $800$ 的限制多项式空间在左平移下封闭，维数至多 $M$。正交投影核的对角由平移不变性为常数，因而 $\sup P_\mu\le M\int P_\mu\,\mathrm d\mathrm{Haar}$。另一方面，沿 $\operatorname{diag}(e^{it},e^{-it},1,1,1)$ 的任意共轭子群，两表示的正、负权空间各有维数 $1$、$3$，故两个 Laurent 方向的次数均至多 $D=2\cdot16(1+3)$。任意相对群元可分成四个同一特征基下的这种子群元。四次短弧 Lagrange 插值将全群积分与球内积分比较，每次系数绝对值和至多 $(2D+1)(128D/\delta)^{2D}$，再用 Haar 的双边不变性在半径 $\delta/2$ 的球内平均。该半径的 Haar 体积至少为 $(\delta/5)^{50}$，由五十维矩阵范数球装填得到。结合底律的密度下界即得 $q(\delta)$，海条件分母为零的纤维在重加权边缘律下为零测。[短弧插值、活动链图与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/3103#issuecomment-7251401789)

每个试探态至多涉及 $16n^4$ 条基本链，每个支撑点至多用八个轴向单键和两条各含四键的对角路径。依次取条件期望，试探块成功的概率至少为 $q(\delta)^{16n^4}$。在周期盒内铺 $\lfloor L/b\rfloor^4$ 个不交块，成功块上的试探态及其核像均有互不相交的支撑。由 $H_R^2$ 的极小极大原理，每个成功块贡献至少一个落入 $[-r,r]$ 的本征值，再取期望并用 $\lfloor L/b\rfloor/L\ge 1/(2b)$。在格点中均匀取根后，根谱测度的各阶矩是有界局部链函数的期望，局部弱收敛时这些矩收敛，且谱位于同一紧区间。对闭窗 $[-r,r]$ 应用弱收敛的闭集上极限不等式，再把它嵌入开窗，即得极限的同一下界。迹按每格点计，按每内部态计时还须除以 $4\dim R$。

### A.4.2 合流真空积分的输运系数 {#sec-ou-appa-vacuum-confluent-transport}

沿用[第 11 章的实权正谱](ch11-induced-gravity-and-dark-energy.md#sec-ch11-four-layer-hits)，取零裸真空项和共同已知总权，将两谱及读数同除以总权。固定中心逆截止 $u>0$、质量带 $[0,Z]$ 和参考概率谱 $\mu=\sum_i p_i\delta_{s_i}$，其中 $p_i>0$，$s_i$ 互异。记 $I$ 为内层的指标集，假定 $I$ 非空。令 $r=2d-e-1$，$d$ 和 $e$ 分别是总层数及占据的端点数。以下的 $W_1$ 以平方质量 $z=m^2/M_P^2$ 为距离。

在 $u+a_jh$ 的 $r+1$ 个原始读数各有绝对误差上限 $\varepsilon$，偏移满足 $0=a_0<\cdots<a_r$。定义 $c_{kj}=\prod_{0\le l\le k,\,l\ne j}(a_j-a_l)^{-1}$、$b_{k,h}=h^{-k}\sum_{j\le k}c_{kj}B(u+a_jh,\cdot)$ 和 $\tau=\varepsilon/h^r$。插值多项式最高项消去所有低次幂，故 $b_{k,h}\to b_k=\partial_u^k B(u,\cdot)/k!$，误差为 $O(h)$。这项射流展开在全带上对函数及质量一阶导数一致，在正内层附近也对二阶导数一致。对 $k\ge1$，所需的 $u$ 导数由 $\partial_u B=-u^{-3}e^{-uz}$ 给出。对于 $B$ 自身，$B_z(u,0)=-1/u$ 由积分收敛得到。设 $\Delta f=\int f\,d(\nu-\mu)$，则 $|\Delta b_{k,h}|\le \tau h^{r-k}\sum_j|c_{kj}|$。

用 $1,b_0,\ldots,b_{r-1}$ 在全部参考层插值 $b_r$ 的值，并在内层插值一阶导数。可逆性来自计重零点界。对 $g\in\operatorname{span}(1,b_0,\ldots,b_m)$ 和 $m\ge1$，$e^{uz}g'(z)$ 是次数至多 $m-1$ 的多项式加上 $J(z)=\int_u^\infty t^{-2}e^{-(t-u)z}\,dt$ 的倍数。$J$ 连续至零质量端，其 $m$ 阶导数在 $z>0$ 严格定号。Rolle 定理给出 $g'$ 至多 $m$ 个零点，正内点计重，端点至多计一次。若 $J$ 的系数为零，则直接数多项式的根，常函数单独处理。$m=0$ 用 $B_z<0$。所以非零 $g$ 至多有 $m+1$ 个零点，计数规则相同。低阶插值有 $r+1$ 个条件，超过低阶空间的齐次零点上限 $r$。全阶插值余差恰好达到零点上限 $r+1$。其内层是严格双零，端点的向内一阶导数非零，否则在 Rolle 推出的 $r$ 个内部导数零点以外还会有一个端点导数零点。取余差的符号 $\sigma$ 使所得 $q_0$ 在参考支集外严格为正。令 $\kappa_i=q_0''(s_i)>0$（$i\in I$）。同样插值 $b_{k,h}$ 得 $q_h$，小 $h$ 下由矩阵逆的连续性保留上述局部线性和二次控制。

设 $L=\sum_j|c_{rj}|$。低阶除差的误差至多为 $O(h\tau)$，故 $\int q_h\,d\nu\le (L+O(h))\tau$。把质量归集到最近参考层。用低阶空间插值各层指标函数，并将内层导数设为零。所得函数与最近层指标之差受 $q_h$ 的常数倍控制，所以各归集权重偏离 $p_i$ 至多 $O(\tau)$。远离参考层的输运和端点附近的输运均为 $O(\tau)$。在固定小内层邻域内，对任意给定 $\eta>0$ 有 $q_h(z)\ge(\kappa_i-\eta)(z-s_i)^2/2$。加权柯西–施瓦茨给出内层的总位移至多为 $\sqrt{2(L+O(h))\tau\sum_{i\in I}(p_i+O(\tau))/(\kappa_i-\eta)}$。修正归集权重的代价为 $O(\tau)$。取上极限后令 $\eta\downarrow0$，得到系数上界。

为达到上界，让端点保持原位，在内层 $i$ 把权重等分到 $s_i+\eta_i\pm\sqrt T/\kappa_i$，同时允许所有层的权重微调并保持总和一。先以共同平方半宽参数 $T$ 写出两点读数的对称平均，它在 $T=0$ 有解析延拓。低阶矩对 $d-1$ 个自由权重和 $d-e$ 个内层中心的雅可比由低阶插值矩阵的转置给出，乘上内层的正权重并消去常数行，故可逆。末行取 $\Delta q_h$，其对这些变量的一阶导数为零，对 $T$ 的导数趋于 $A=\sum_{i\in I}p_i/(2\kappa_i)>0$。带参数隐函数定理给出一组真实谱，同时实现各原始误差 $\sigma\varepsilon\operatorname{sgn}(c_{rj})$。解有 $T=(L/A+O(h+\tau))\tau$，各权重和中心的改变量为 $O(\tau)$。小 $\tau>0$ 下两侧分裂点跨越参考层且留在带内。最近层距离给出每个运输计划的代价下界，修正归集权重只加 $O(\tau)$。于是

$$
\sup_\nu W_1(\nu,\mu)\sim C\sqrt{\tau},\qquad
C=\left(2L\sum_{i\in I}\frac{p_i}{\kappa_i}\right)^{1/2}.
$$

若 $\tau$ 沿某子列有正下界，选一个更小且固定的 $\tau_*>0$ 代入同一局部构造。误差 $\tau_* h^r$ 在预算内，谱的输运距离在子列上保持正下界。由此得到任意 $h,\varepsilon\to0$ 时恢复的充要门槛。上述局部解析步骤只移动正内层，允许端点 $0$ 的 $B$ 缺少二阶质量导数。

例如 $u=1,\ Z=3$，参考层位 $(0,1)$、权重 $(1/3,2/3)$、偏移 $(0,1,3)$。最高除差权为 $(1/3,-1/2,1/6)$，$L=1$。由 $1,B(1,z),-e^{-z}$ 插值 $b_2=(3+z)e^{-z}/2$，在 $0,1$ 匹配值，在 $1$ 匹配斜率。取正余差得 $\kappa_1\approx0.08746091514920936$（内层 $z=1$），$C\approx3.904472421893944$。取 $h=10^{-6}$ 与 $\varepsilon=h^4$，从上述等权分裂解出层权、中心和半宽，再以 $2E_3(x)=(1-x)e^{-x}+x^2E_1(x)$ 复算原始积分。给交替目标预留相对余量 $h$ 时，所得 $W_1/(Ch)$ 约为 $1.00000249013$。$e=0$、一个内层及偏移 $(0,1)$ 时恢复正文的 $C=2/\sqrt D$。

## A.5 临界弦长的边束计数 {#sec-ou-appa-clock-bundle-count}

沿用第 2 章 §2.1 的临界弦长模型，取 $D=724$，用顶点重定相尽可能多地保留原边输运。[第 2 章](ch02-quaternion-clocks-and-haar-zeros.md#sec-ou-2-1)

先在三个内点吸收长边的钟移 $\beta$，使六条不可改的长边标签归零，再将十九个顶点压缩成十三个分量。取追加相位全为零作为比较基准。这个规范留下 $93$ 个恒为零的标签、$36$ 个 $\pm\beta$ 标签和 $6$ 个 $\pm\delta$ 标签。除双半周点外，三个主分量之间的非零标签重数至多与零标签持平，即使角标签合并也如此。当 $\beta\ne0$ 时，其余分量对中，可能多保留一条边的只有三对，每对各有一条由零标签严格占优的两边路径。三条路径的边互不相交。改变相对相位去保留那条边会在对应路径上损失至少一条，故不能改进计数。

双半周点的标签只取 $0,\pi$。若十个单点分量的相位不全相同，它们之间的零标签完全图至少损失九条边。三对主分量之间各有六条平行边，两条标为 $0$，四条标为 $\pi$，故每组至少改两条，合计至少改六条，主分量通往单点分量的九组双零边束和十八组单零边束各至少改一条，所以总数至少为 $42$。若十个单点分量同相，可取其公共相位为零。每个主分量相位为 $0,\pi$ 或其他角时，通往单点分量的改边数分别为 $10,12,22$。任何其他角都会使总数至少为 $48$。若有 $r$ 个主分量取相位 $\pi$，总数为 $30+2r+12-2r(3-r)$，在 $r=1$ 时最少，恰为 $40$。

上述复算产物与全书认识论证据分级、九幅静态图、交互实验室及 `trureturing@dev` 实时形式化统计的总对照，请继续参阅 [附录 B](appendix-b.md)。

## A.6 动力学味见证的四项检验 {#sec-ou-appa-dynamical-flavor-checks}

将第 8.4.5 节的多特征标味见证进一步置于动力学希格斯凝聚、未见零点外推、树级强 CP 以及最小全顶点微扰门控四项严苛压力测试下，可得四道精确边界（追踪议题 `#2705`）：

1. **精确全局 $\mathbb{Z}_3$ 破缺谱四次势 vs. 四算子家族鞍点／秩障碍（ARGUED / NUM / OPEN）**：在三特征标轻希格斯子空间上，站点规范不变性与 $\mathbb{Z}_3$ 循环不变性张成 $12$ 实维的双次数 $(2, 2)$ 四次势空间（注意协变边差分须使用 $u_{xy}^3$；反向链元在站点规范变换下不不变，会把双站四次项从 $0$ 变为 $16$）。对任意指定的三特征标单位目标 $v$（$v_0 v_1 v_2 \ne 0$），令 $c = U^\dagger h$、$t = \|h\|^2$、$P_{\mathrm{L}} = UU^\dagger$、$\ell = \sum_k \lambda_{3,k}|v_k|^2$、$E = h^\dagger(L_3 - \ell I)h$、$z_k = c_k/v_k$，则联络依赖的齐次规范不变且 $\mathbb{Z}_3$ 不变谱四次势

   $$
   Q(h) \;=\; t^2 - tE + E^2 + t\|(I - P_{\mathrm{L}})h\|^2 + \sum_{k=0}^2 \bigl(|c_k|^2 - |v_k|^2 t\bigr)^2 + |z_0^2 - z_1 z_2|^2 + |z_1^2 - z_0 z_2|^2
   $$

   配 $\mu = \ell + 2$ 在全壳 $\mathbb{C}^{19}$ 上全局满足 $Q(h) + h^\dagger(L_3 - \mu I)h + 1 \ge 0$，且**恰好**在三条循环相位轨道 $e^{i\beta} P^j U v$（$j = 0, 1, 2$）上归零，给出一个规范零模与**全部 $37$ 个横向实 Hessian 本征值严格为正**（重块 $2I_{32}$ 加 $5$ 个严格正轻本征值），并在全部 $21$ 条拟合 A 档射线上保持 $J_{\mathrm{CKM}} > 2.8\times 10^{-5}$。反之，若局限于四算子局域四次家族（$Q_{\mathrm{site}}$、协变 $Q_{\mathrm{edge}}$、$Q_{\mathrm{bond}}$ 与两类 $Q_{\mathrm{Lap}}$ 之一；当 $\alpha_1 > 144\alpha_2^- + 9\alpha_3^- + C\alpha_4^-$，$C = 36^2$ 或 $36^4$ 时全壳强制有界），全部 $42$ 组测试中的有向 $5\times 5$ 驻点子式（模长均 $> 4.299\times 10^{-6}$）**逐一排除全部 $21$ 条精确拟合射线**成为全壳驻点，即便限制在三维轻投影内，唯一驻点解也始终是**鞍点**（角向加径向坐标下的最小二阶变分 $\le -7.365$）。然而（`PROVED / CERT`，`#3226`），在沿用第八章定向坐标循环 $P(x_1, x_2, x_3) = (x_2, x_3, x_1)$ 与平方拉普拉斯密度 $Q_{\mathrm{Lap}} = \sum_i |(L_3 h)_i|^4$（注：$(h^\dagger L_3 h)^2$ 在独立三元组上与相位无关）下，编号 `#11661` 背景上的显式有理参数点 $(\alpha_1, \alpha_2, \alpha_3, \alpha_4, \mu) = (1, 0, 3, -10^{-500}, 10^{1000})$ **恰有三条由循环作用联系的全局极小公共相位轨道**：每条均严格破缺 $\mathbb{Z}_3$，携带 $37$ 个正横向实 Hessian 特征值，并在冻结单位射线 $G_3$ 读出下给出 $J_{\mathrm{CKM}} \in (9.42094,\, 9.42095)\times 10^{-9}$；另在参数点 $(\alpha_1, \alpha_2, \alpha_3, \alpha_4, \mu) = (1, 1, 0, 0, 10000)$（$\alpha_4 = 0$，对两类 $Q_{\mathrm{Lap}}$ 均成立）强制原始轻子空间上的全局 $\mathbb{Z}_3$ 破缺。在 `#11661` 背景上，同一四算子族的强制参数点 $(1, 0.0004, 25, 0.000001722580783, 1000000)$ 存在一个模公共相位的全壳严格局部极小值，其 $37$ 个横向 Hessian 方向均为正，冻结 $G_3$ 单位射线读出给出 $J_{\mathrm{CKM}} \in (3.07999,\, 3.08002)\times 10^{-5}$（`CERT`，`#3315`）；其十个可观测量的 RMS 落在 $(0.99611170,\, 0.99611175)$ 内（有限尺度见证 $(1, 0.0004, 15, 0.00004, 120)$ 同样给出破缺严格局部极小值与 $J_{\mathrm{CKM}} \in (8.70073,\, 8.70075)\times 10^{-6}$）。完整相图、同时物理拟合及共同微观张量仍为 `OPEN`。在编号背景 $11661$ 处，严格强制四算子族的两种拉普拉斯变体在冻结 $G_3$ 希格斯代表元周围半宽 $0.00003$ 的坐标邻域内（模去公共相位）均无全壳驻点射线；而在该邻域之外，平方拉普拉斯密度变体的一个严格局部极小值给出 $0.85759<\mathrm{RMS}<0.85761$ 与 $0.0000307824<J_{\mathrm{CKM}}<0.0000307826$（`CERT / OPEN`，[证明与证书附录 #3429](https://github.com/the-omega-institute/trureturing-books/issues/3429#issuecomment-7252900870)）。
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
| $[t_*+1,48]$ | $5+4t$ |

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

在 $[45,48]$ 上沿用这条终边。对需要降低的边，改用反向最短路势。令调整后的锚值为 $A>0$，使用 $A r^{d(v,e)}$，先用起边给出的逐边下界截住，再与当前赋值逐点取最小。两种调整都保持比较与起终比。合计 20,827 项区间单纯形检验给出 $\chi>0.06250176$，故精确最优比 $r^{5+4t}$ 延续至 $48$。严格形状余量还保证存在一小段继续取等的区间，其右端仍开放。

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

若速率个数固定，且 $m(0)\ge x>0$，则对已知的不对称形状律和固定的 $h>0$，任一正长度的紧平移区间 $I\subset[0,\infty)$ 上，两类可行符号的曲线仍有严格正的一致距离。以零平移配分占比作权，将速率空间补上 $\lambda=\infty$。单速率均值为 $O(1/\lambda)$，故其归一化体积律在该端点趋于零体积点质量，均值曲线在紧平移区间上连续延拓。均值下界保证每侧都保留有限速率的正质量。若两条极限曲线在 $I$ 上一致，则拉普拉斯唯一性给出同一体积律。在正体积部分，有限速率之和的对数仍是 $w=\sqrt v$ 的偶函数，而 $\log M(\pm h w)$ 的首个非零奇次系数可辨号。两个紧集因此不交。固定 $X$ 时，最小距离随速率个数增长的最优渐近阶仍待确定。

## A.12 有限相位窗的阈值偏移与带宽切换 {#sec-ou-appa-phase-window-thresholds}

沿用[第 3.4 节](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-4)的十九零点窗及完整读数与中点读数。

采用局部调和权，将 $\gamma_j/(1/4+\gamma_j^2)$ 在十九零点窗内归一化，并以相应的占据对角为阈值。在 $\eta=10^{-3}$ 时，完整读数与仅保留对角及中点配对的读数分别首次严格过阈于 $111532$ 和 $111535$。把带宽降至 $0.000999992750$ 的过程中，完整读数先切换，次序与等权情形相反。两处临界带宽分别为 $\eta_I^{\mathrm{harm}}\in(0.000999997267,0.000999997268)$ 与 $\eta_J^{\mathrm{harm}}\in(0.000999992819,0.000999992820)$。在 $\eta\le\eta_I^{\mathrm{harm}}$ 时，完整读数的首过半径升至 $111533$。在 $\eta\le\eta_J^{\mathrm{harm}}$ 时，中点读数的首过半径升至 $111536$。两次切换之间（$\eta_J^{\mathrm{harm}}<\eta\le\eta_I^{\mathrm{harm}}$），首过半径只差两个单位，整线孤立配对依旧相同。[局部调和权区间证书与复算脚本](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7241230555)

固定局部调和权，把共同阈值提高到 $B+\epsilon$，其中 $0\le\epsilon\le4\times10^{-10}$。在起始带宽 $0.001$，完整读数的首过半径从 $111532$ 升至 $111533$，再升至 $111534$，两处临界偏移量分别在 $(8.3834,8.3835)\times10^{-11}$ 和 $(2.2458,2.2459)\times10^{-10}$ 内。中点读数从 $111535$ 升至 $111536$，临界偏移量在 $(2.2057,2.2058)\times10^{-10}$ 内。各临界值都是原起始半径上的读数减去 $B$，等号处已取较大半径。把带宽降至 $0.000999988$ 时，两种读数对每个偏移量都在带宽区间内部切换。球算术表明，各起始半径上的读数随带宽严格增大，并且在下端点低于它适用的最低阈值。[端点余量的区间证书与复算脚本](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7248717635)

记 $h=0.001$、$\ell=0.000999988$、$a=I_h(111532)-B$、$b=J_h(111535)-B$。当带宽从 $0.001$ 降至 $0.000999988$ 时，只有在 $a\le\epsilon<b$ 时中点读数先完成第一次切换，在其余偏移量上则是完整读数先切换。在中点读数先切换的范围内，同一带宽下，$I_\eta(111533)-J_\eta(111535)$ 在包含两处临界带宽的区间 $[0.000999995,0.001]$ 内始终大于 $3.57\times10^{-12}$。两个读数的带宽导数均小于 $0.031$，所以这两处临界带宽相差超过 $1.15\times10^{-10}$。[区间证书与复算脚本](https://github.com/the-omega-institute/trureturing-books/issues/3190)

在上述偏移范围内，第一次与第二次切换的次序可以不同。当 $a\le\epsilon<b$ 时，完整读数与中点读数的起始半径分别为 $111533$ 和 $111535$。把带宽从 $h$ 降到 $\ell$，中点读数先完成第一次切换。若 $\epsilon\ge d=J_\ell(111536)-B\approx1.273323064\times10^{-10}$，两个读数都会完成第二次切换，此时完整读数先切换，两处临界带宽相差超过 $2.48\times10^{-9}$。在 $\epsilon=d$ 处，中点读数恰在 $\ell$ 切换，因为等于阈值不算严格通过。若 $a\le\epsilon<d$，完整读数仍会完成第二次切换，而中点读数在 $\ell$ 处仍以 $111536$ 为首过半径。整线积分始终只保留同一非对角碰撞。[区间证书与复算脚本](https://github.com/the-omega-institute/trureturing-books/issues/3216)

同一区间 $a\le\epsilon<b$ 内，将带宽降至 $\ell$。若阈值低于 $I_\ell(111535)$，完整读数恰有两次切换，首过半径为 $111535$。阈值达到或超过 $I_\ell(111535)$ 则恰有三次切换，首过半径为 $111536$，相等时第三次切换恰在 $\ell$ 发生。半径 $111536$ 的读数随带宽严格递增，即使在 $\ell$ 处也比阈值区间的上端高出 $1.77569\times10^{-10}$ 以上。[首过半径区间证书](https://github.com/the-omega-institute/trureturing-books/issues/3292#issuecomment-7250260870)

保持十九零点的局部调和权，单独把共同阈值从 $B$ 降为 $B-\delta$，其中 $0\le\delta\le6\times10^{-11}$。在起始带宽 $0.001$ 下，只有当 $\delta$ 超过 $\delta_I=B-I_{0.001}(111531)\in(2.762,2.764)\times10^{-12}$ 时，完整读数的首过半径才从 $111532$ 降至 $111531$。同样，只有当 $\delta$ 超过 $\delta_J=B-J_{0.001}(111534)\in(5.481,5.483)\times10^{-11}$ 时，中点读数的首过半径才从 $111535$ 降至 $111534$。在两个边界上，较小半径处的读数恰等于阈值，因而首过半径仍取较大值。

将带宽降至 $0.000999988$，在 $0\le\delta\le\delta_J$ 时完整读数先切换，在 $\delta_J<\delta\le6\times10^{-11}$ 时中点读数先切换。两种读数在各自的起始半径处均随带宽严格递增，并在区间内各一次达到阈值。比较同一带宽下的两个读数时，共同阈值抵消。只有中点读数的起始半径降至 $111534$ 后，它才在整个带宽区间内低于相应的完整读数，因此缩窄带宽时先达到阈值。整线积分在这一带宽区间内仍只有同一中点碰撞。[区间证书与复算脚本](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7248481700)

回到未作偏移的占据对角阈值。接近纯调和权时，完整读数仍先切换。令 $\lambda$ 为等权与局部调和权线性混合中的调和比例，沿用对应的占据对角作严格阈值。在 $0.980\le\lambda\le1$ 内，中点读数在带宽 $0.001$ 下的首过半径恒为 $111535$。完整读数的首过半径在唯一的 $\lambda_h\in(0.9988720343046,0.9988720343048)$ 处从 $111531$ 升至 $111532$，因为此时 $I_{0.001}(111531)$ 恰好等于阈值。带宽由 $0.001$ 降至 $0.000999988$ 时，完整读数在跳变前、取等处和跳变后都先切换。在整个带宽区间，以各自的起点半径比较，中点读数在跳变前比完整读数高出 $2.21\times10^{-10}$ 以上，自取等起仍高出 $1.35\times10^{-10}$ 以上。[区间证书与复算脚本](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7247844368)

固定十九零点窗内归一化的局部调和权，以 $B+\epsilon$ 为共同阈值。令 $h=0.001$、$\ell=0.000999988$，取 $I_h(111530)-B\le\epsilon<I_\ell(111540)-B$。带宽由 $h$ 降到 $\ell$ 时，整线积分始终只含同一组额外配对，两个有限读数的首过半径却可以有不同的切换次数。区间算术给出相关整数半径上两个读数的带宽导数均为正。对读数 $X=I,J$，半径 $r$ 恰在 $X_\ell(r)-B\le\epsilon<X_h(r)-B$ 时退出首过判定。左端取等时恰在终点切换，右端取等时在起点已经不过阈。两种 Arb 展开均给出切换次数之差（完整减中点）的锐界 $-2$ 和 $2$。如取 $\epsilon=10^{-9}$，完整读数的首过半径始终为 $111538$，中点读数则从 $111538$ 两次切换至 $111540$。[区间证书、取等区间与复算脚本](https://github.com/the-omega-institute/trureturing-books/issues/3366#issuecomment-7251043392)

回到纯局部调和权（$\lambda=1$），容许阈值在占据对角附近变化。记 $L_r=I_{0.000999988}(r)$、$H_r=I_{0.001}(r)$。对 $[H_{111530},L_{111540})$ 内的任意严格阈值，把带宽由 $0.001$ 降到 $0.000999988$ 时，完整读数的首过半径至多切换三次（区间算术证书）。半径 $r$ 恰在阈值落入 $[L_r,H_r)$ 时失去首过资格，因为读数随带宽严格递增，而等于阈值就已不再严格过阈。按两端读数的次序计算这些区间的重叠，恰有三次切换的阈值为 $[L_{r+2},H_r)$，其中 $r=111531,111532,111533,111534$。当阈值落在 $[H_{111537},L_{111538})$ 内时，首过半径始终是 $111538$。[区间证书与复算脚本](https://github.com/the-omega-institute/trureturing-books/issues/3323) 固定十九零点窗内归一化的局部调和权，以 $B+\epsilon$ 为共同阈值。令 $h=0.001$、$\ell=0.000999988$，取 $I_h(111530)-B\le\epsilon<I_\ell(111540)-B$。带宽由 $h$ 降到 $\ell$ 时，整线积分始终只含同一组额外配对，两个有限读数的首过半径却可以有不同的切换次数。区间算术给出相关整数半径上两个读数的带宽导数均为正。对读数 $X=I,J$，半径 $r$ 恰在 $X_\ell(r)-B\le\epsilon<X_h(r)-B$ 时退出首过判定。左端取等时恰在终点切换，右端取等时在起点已经不过阈。两种 Arb 展开均给出切换次数之差（完整减中点）的锐界 $-2$ 和 $2$。如取 $\epsilon=10^{-9}$，完整读数的首过半径始终为 $111538$，中点读数则从 $111538$ 两次切换至 $111540$。[区间证书、取等区间与复算脚本](https://github.com/the-omega-institute/trureturing-books/issues/3366#issuecomment-7251043392)
