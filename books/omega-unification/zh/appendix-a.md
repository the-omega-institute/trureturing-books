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

   配 $\mu = \ell + 2$ 在全壳 $\mathbb{C}^{19}$ 上全局满足 $Q(h) + h^\dagger(L_3 - \mu I)h + 1 \ge 0$，且**恰好**在三条循环相位轨道 $e^{i\beta} P^j U v$（$j = 0, 1, 2$）上归零，给出一个规范零模与**全部 $37$ 个横向实 Hessian 本征值严格为正**（重块 $2I_{32}$ 加 $5$ 个严格正轻本征值），并在全部 $21$ 条拟合 A 档射线上保持 $J_{\mathrm{CKM}} > 2.8\times 10^{-5}$。反之，若局限于四算子局域四次家族（$Q_{\mathrm{site}}$、协变 $Q_{\mathrm{edge}}$、$Q_{\mathrm{bond}}$ 与两类 $Q_{\mathrm{Lap}}$ 之一；当 $\alpha_1 > 144\alpha_2^- + 9\alpha_3^- + C\alpha_4^-$，$C = 36^2$ 或 $36^4$ 时全壳强制有界），全部 $42$ 组测试中的有向 $5\times 5$ 驻点子式（模长均 $> 4.299\times 10^{-6}$）**逐一排除全部 $21$ 条精确拟合射线**成为全壳驻点，即便限制在三维轻投影内，唯一驻点解也始终是**鞍点**（角向加径向坐标下的最小二阶变分 $\le -7.365$）。然而（`PROVED / CERT`，`#3226`），在沿用第八章定向坐标循环 $P(x_1, x_2, x_3) = (x_2, x_3, x_1)$ 与平方拉普拉斯密度 $Q_{\mathrm{Lap}} = \sum_i |(L_3 h)_i|^4$（注：$(h^\dagger L_3 h)^2$ 在独立三元组上与相位无关）下，编号 `#11661` 背景上的显式有理参数点 $(\alpha_1, \alpha_2, \alpha_3, \alpha_4, \mu) = (1, 0, 3, -10^{-500}, 10^{1000})$ **恰有三条由循环作用联系的全局极小公共相位轨道**：每条均严格破缺 $\mathbb{Z}_3$，携带 $37$ 个正横向实 Hessian 特征值，并在冻结单位射线 $G_3$ 读出下给出 $J_{\mathrm{CKM}} \in (9.42094,\, 9.42095)\times 10^{-9}$；另在参数点 $(\alpha_1, \alpha_2, \alpha_3, \alpha_4, \mu) = (1, 1, 0, 0, 10000)$（$\alpha_4 = 0$，对两类 $Q_{\mathrm{Lap}}$ 均成立）强制原始轻子空间上的全局 $\mathbb{Z}_3$ 破缺。在 `#11661` 背景上，同一四算子族的强制参数点 $(1, 0.0004, 25, 0.000001722580783, 1000000)$ 存在一个模公共相位的全壳严格局部极小值，其 $37$ 个横向 Hessian 方向均为正，冻结 $G_3$ 单位射线读出给出 $J_{\mathrm{CKM}} \in (3.07999,\, 3.08002)\times 10^{-5}$（`CERT`，`#3315`）；其十个可观测量的 RMS 落在 $(0.99611170,\, 0.99611175)$ 内（有限尺度见证 $(1, 0.0004, 15, 0.00004, 120)$ 同样给出破缺严格局部极小值与 $J_{\mathrm{CKM}} \in (8.70073,\, 8.70075)\times 10^{-6}$）。完整相图、同时物理拟合及共同微观张量仍为 `OPEN`。
2. **旗舰零点 `#2,306,888,100,085` 盲迁移 vs. $24\times 24$ 时钟环面局域化（ARGUED / NUM / OPEN）**：完全冻结第 8.4.5 节的系数不做任何重拟合，在 $13$ 枚未见编号零点（含 `#8359`、`#11366`、`#11431`、`#11870`、`#50000`、`#100000` 以及经两处源端点哈代 $Z$ 函数独立验号的旗舰零点 `#2,306,888,100,085`）上盲测显示，三套夸克见证在 **`#8359` 与旗舰零点 `#2,306,888,100,085` 均直接盲测过关**：

   | 盲测零点 | 原始二次（RMS / 最大相对误差） | 两步二次（RMS / 最大相对误差） | 两步极点（RMS / 最大相对误差） | 共享希格斯轻子与活跃 PMNS |
   | :--- | :---: | :---: | :---: | :--- |
   | **`#8359`** | `0.0246` / `6.13%` | `0.0162` / `4.90%` | `0.0352` / `9.52%` | 带电轻子 $<2.97\%$；活跃中微子 $<13.37\%$ |
   | **`#2,306,888,100,085`** | **`0.0137` / `4.13%`** | **`0.0117` / `3.72%`** | **`0.0282` / `7.00%`** | 活跃中微子 $<11.59\%$；$y_e$ 偏低 `5.24%` |
   | `#11366` / `#11431` | `1.3098` / `1.2713` RMS | 无定义（丢失 $(1,1,1)$） | 无定义（丢失 $(1,1,1)$） | 有定义（`#11366` 处 $y_e$ 偏离） |

   在 $24\times 24$（$576$ 格点）时钟环面网格上，原始二次见证处处有定义（`576/576`，其中 `3/576` 满足 `RMS < 0.05` 且误差 `<10%`，包括处于第十三章两道角走廊之外的 $(0, \pi/12)$，其角间距 $\pi/12 > 0.256255$；而 $(11\pi/6, \pi/2)$ 的开邻域内 `RMS ≈ 0.6097` 且 $J \approx -7.318\times 10^{-6}$），而两步截断在 `555/576` 格点丢失所需的 $(1,1,1)$ 特征标重数（仅 `21/576` 有定义），印证了精确迁移高度局域于环面窄区（解析漂移由 $\partial E = -R(\partial C_q)E - E(\partial C_q)R$ 与 $\|\partial C_q\| \le |q|\sqrt{2}$ 刻画）。对硬星环面上另行冻结的 $G_3$ 重拟合，三个互不相交的矩形与顶夸克质量的必要条件给出通过面积的夹逼：当 RMS $< 0.05$ 且最大相对误差 $< 0.10$ 时，面积在 $(0.0075,\, 11.246986)\,\mathrm{rad}^2$ 内；当两个阈值均为 $0.017$ 时，面积在 $(0.002352,\, 2.024650)\,\mathrm{rad}^2$ 内（`CERT`，`#3315`）。两种判据均使用带符号的 $J$；除以 $4\pi^2$ 即得概率 Haar 测度（通过面积的锐界仍为 `OPEN`）。
3. **站点规范不变轻强 CP 诊断与代数零相位兼容性（ARGUED / NUM / OPEN）**：由于 $(q_L - q_R)_u + (q_L - q_R)_d = (1 - 4) + (1 - (-2)) = 0$，行列式乘积 $\det Y_u^{\mathrm{light}} \det Y_d^{\mathrm{light}}$ 严格站点规范不变（且任意正有限谱门控 $G_n$ 均不改变其相位）。但在全部 $21$ 组冻结 A 档见证上，主值轻相位 $\arg(\det Y_u^{\mathrm{light}}\det Y_d^{\mathrm{light}})$ 均为 **$O(1)$ 非零**（原始二次近 $\pm\pi$、两步二次近 $-2.58\,\mathrm{rad}$、两步极点近 $+1.0\,\mathrm{rad}$），零相位集在希格斯坐标空间中测度为零。代数层面上，精确零轻行列式相位与全部七零点质量、CKM 及带符号 $J$ 相容：既可在固定裸拓扑角下于 $Y_d$ 右端施加协变特征标 $0$ 酉算子 $1 + (\bar d/|d| - 1)E_{-2,0}$（指定附加汤川相位），也可逐背景用第 8.4.3 节的普适单对 Nelson–Barr 公式（$\rho \in [0.956, 0.985]$）替换复下型块。导出统一微观 CP 守恒作用与完整带色阈值计算仍属开放问题（OPEN）。
4. **精确最小全顶点门控阶数 $n_{\min}^{\mathrm{full}} = (16, 5, 17)$ 与六次分母联合重拟合见证（ARGUED / NUM / OPEN）**：在冻结 A 档系数上同时要求七零点 `RMS < 0.05` 与全 $19\times 19$ 顶点范数 $\|Y_f\|_{\mathrm{op}} < \sqrt{4\pi}$（自动压制 $HH, LH, HL$），精确锁定最小有理门控阶数为 **$n_{\min}^{\mathrm{full}} = 16$**（原始二次，$n = 15$ 时 RMS 为 `0.05750` 越界）、**$5$**（两步二次，$n = 4$ 时全范数 `4.494` 越界）与 **$17$**（两步极点，$n = 16$ 时全范数 `3.705` 越界）。在轻—重分块 $Y = \left(\begin{smallmatrix}A&B\\C&D\end{smallmatrix}\right)$ 中，精确正项裸重迹诊断 $3(\operatorname{Tr}[(Y^\dagger Y)^2] - \operatorname{Tr}[(A^\dagger A)^2]) = 3(2\|AC^\dagger\|_F^2 + \|C^\dagger C\|_F^2 + 2\|A^\dagger B + C^\dagger D\|_F^2 + \|B^\dagger B + D^\dagger D\|_F^2)$ 在两步首过阶数处的无量纲系数仍达 `245.66`（两步二次，$n=5$）与 `131.02`（两步极点，$n=17$），至 $n=45$ 降至 $\le 7.09\times 10^{-9}$、$n=64$ 降至 $\le 2.38\times 10^{-15}$（注意上述最小阶数仅针对 RMS 与微扰上限，尚非完整一圈有效势匹配）。最后，直接在低阶门控 $G_3$（分母 $6$ 次、分子 $2$ 次）下**联合重拟合**原始二次分子与希格斯方向，给出显式七零点见证：**RMS `0.008133`**、**全部 $10$ 项观测量误差 `< 2.551%`**（$J \in [3.0047, 3.1549]\times 10^{-5}$）、七零点有限背景上的全 $19\times 19$ 顶点范数 **`< 0.878445`**（`NUM`：时钟网格通过 `5/576`，抽样极大值 `0.8791`），并由精确有理 Sturm 序列认证全连续环面一致上界 $\|Y_u\|_{\mathrm{op}} < 54.471$、$\|Y_d\|_{\mathrm{op}} < 0.61439$。深度为 $16$ 的自适应二分覆盖无未决单元，给出硬星连续环面算符范数上确界的区间，上型为 $(0.87909627,\, 0.87952)$，下型为 $(0.01935854,\, 0.0193675)$（`CERT`，`#3315`）。在 $0 \le \delta \le 4.48\times 10^{-9}$ 上，相应的一致区间为 $(0.87908127,\, 0.879535)$ 与 $(0.01935829,\, 0.01936775)$，且在整个软化上限内，上型最大化相位到 $(0, 0)$、下型最大化相位到 $(4.895794,\, 1.394839)$ 的环绕坐标距离均小于 $0.075$（精确的最大化相位仍为 `OPEN`）。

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
