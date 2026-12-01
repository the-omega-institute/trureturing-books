# A.3 分章核心复算脚本与证书总索引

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

## 双钟味平均与带电壳填充 {#ou-shell-clock-flavor-and-filling}

以下计算沿用[五荷壳的谱隙分析](ch07-chiral-three-generations.md#sec-ch07-spectral-gap)所定义的双钟相位、味观测量和质量排序。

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

可用一个独立指定的有限制备比较，检验平均密度遗漏了什么；它不假定上述自由壳或吸引模型实际产生这些制备。取三个内站与三个外站，每站的十五个分量采用已给出的超荷与重数 $q=(1,-4,2,-3,6)$、$d=(6,3,3,2,1)$（[荷扇区输入](https://github.com/the-omega-institute/trureturing-books/issues/2855#issuecomment-7245901482)），将内外同分量轨道配成四十五对，其余轨道留空。制备甲以相等概率填满全部内轨道或全部外轨道；制备乙在每对中独立等概率占据一个轨道。每次制备都有四十五个粒子、零总超荷，且两者在这九十个轨道上的单粒子密度矩阵均为 $I_{90}/2$。然而，三个内站的总占据 $N_T$ 在甲中只取 $0,45$，在乙中服从 $\mathrm{Binomial}(45,1/2)$：两者均值同为 $45/2$，方差分别为 $2025/4$ 与 $45/4$，内站全满概率分别为 $1/2$ 与 $2^{-45}$。由于 $\sum d_q q=0$、$\sum d_q q^2=120$，内站总超荷 $Q_T$ 的均值也同为零，但 $\mathbb E[Q_T^2]$ 分别为 $0$ 与 $90$。因此，对这两种指定制备，占据方差与超荷二阶矩给出不同的测量预测，即使完整单粒子密度相同。这里没有指定链路态或非阿贝尔单态投影，不能据此判断局部高斯约束是否满足，也不能把这些数值当作四枚候选的基态预测或电通量代价。

通量概率相同仍可有不同的相干读出。另行指定三维制备空间，按基底 $|-1\rangle,|0\rangle,|1\rangle$ 定义无量纲算符 $E=\operatorname{diag}(-1,0,1)$、$T=|0\rangle\langle-1|+|1\rangle\langle0|$、$X=T+T^\dagger$ 与 $Y=i(T-T^\dagger)$；这些是有限比较的假设，不是从上述壳模型导出的链路算符。比较纯态 $|\psi\rangle=(|-1\rangle+\sqrt{23}|0\rangle+|1\rangle)/5$ 与其完全去相干制备 $\rho_d=\operatorname{diag}(1,23,1)/25$。两者的完整 $E$ 测量分布都是 $(1,23,1)/25$。然而，在分别制备的样本上测量 $X$ 与 $Y$，直接矩阵计算给出纯态的二阶矩分别为 $2$ 与 $46/25$，去相干制备则均为 $48/25$，所以二阶矩之差分别为 $4/25$ 与零。完整读出也可复算：按本征值 $(-\sqrt2,0,\sqrt2)$ 排列，纯态的 $X$ 概率为 $(1/2-\sqrt{46}/25,0,1/2+\sqrt{46}/25)$，$Y$ 概率为 $(23/50,2/25,23/50)$；去相干制备的两种读出均为 $(12/25,1/25,12/25)$。这里的区别来自指定制备的相干项，而非通量占据概率；这项三维计算没有给出满足局部高斯约束的物质—链路实现，也没有预测上述四枚候选的动力学。

还可使完整粒子数分布相同，而让超荷关联不同。沿用前述十五个分量的[荷扇区输入](https://github.com/the-omega-institute/trureturing-books/issues/2855#issuecomment-7245901482)，在一个站点另行指定两种对角占据混合：制备丙以各半概率占据三个荷为 $-4$ 的分量或其十二分量补集；制备丁先以各半概率选取粒子数 $N=3$ 或 $12$，再在相应大小的全部分量子集中均匀抽样。这些是有限制备假设，不是自由壳的动力学预测。两者的每个分量占据概率都为 $1/2$，完整粒子数分布完全相同，且平均超荷均为零。丙的 $(N,Q)$ 只取 $(3,-12)$ 与 $(12,12)$，故 $\mathbb E[NQ^2]=1080$；丁在两种粒子数下都有 $\mathbb E[Q^2\mid N]=144/7$，故 $\mathbb E[NQ^2]=1080/7$。两者相差 $6480/7$，因此即使测得完整粒子数分布和全部单分量平均占据，也不能在这两种指定制备之间作出选择；联合测量粒子数与超荷可以区分它们。两种制备均未指定补偿荷、链路态或非阿贝尔单态投影，平均中性不代表逐次测量满足局部高斯约束。

补上链路以后，可以问平衡这些站点电荷需要多少电通量。在十九站点的 $135$ 条等权边上任选方向，把测得的整数超荷记为 $Q$，允许每个测量构型分别选取满足散度约束 $Bm=Q$ 的链路通量。以 $\sum_e m_e^2$ 计，允许实数通量时，四枚候选上的平均最小代价在 $21.330$ 与 $21.635$ 之间。只给平均电荷配通量，所得代价均小于 $0.00271$，可见主要贡献来自电荷的量子涨落。紧致 $U(1)$ 链路的电通量取整数时，四个平均最小代价都大于 $30.54$ 且小于 $41.024$。这些界对填满态的电荷测量分布取平均。若电哈密顿量为 $H_E=(\kappa/2)\sum_e m_e^2$，相应的平均电能界还须乘以 $\kappa/2$。[壳图的站点次序与边](https://github.com/the-omega-institute/trureturing-experiments/blob/0382ed8bb2cd901b85f322063845a616acca1b88/experiments/ch39-omega-research/replay/ch39-arc-relative-determinant.py)

实通量还能给出一个具体的物质哈密顿量。把每种站点荷构型所需的最小实流代价记为 $V(Q)$，在自由哈密顿量上加一个对角项 $\lambda V(Q)$。取共同化学势 $\mu=9.3$。若 $0\leq\lambda\leq0.01393$，四个背景上全局单态扇区的新基态与原填满态的重叠模方均超过 $99\%$。这个范围由自由壳能隙和填满态下 $V(Q)$ 的方差共同控制。若将对角势改为每个构型的最小整数通量代价，同一重叠界在 $0\leq\lambda\leq0.00533$ 仍成立。

还可以辨认哪些激发首先改变了填满态的能量。实流库仑势是电荷密度的二次式。从填满态出发，它一次至多把两个粒子从轻带提升到重带，每次提升都在轻带留下一个空穴。在四个背景上，能量展开的二阶降幅中均有超过 $99.3\%$ 来自两个不同内部分量各提供一对粒子–空穴的激发。将每种激发按其实际能量代价计入谱和，在 $\mu=9.3$ 时可把连续库仑势的共同保真度范围扩大到 $0\leq\lambda\leq0.04298$。在此区间，四个全局单态基态与对应自由填满态的重叠模方均超过 $99\%$。

库仑耦合增大时，调节化学势还能维持同样的保真度吗？在这个实流模型中，对每个站点电荷构型的库仑代价同时取上界和下界，可以在 $\mu=9.3$ 把四个背景的 $99\%$ 保真度保证延伸到 $0\leq\lambda\leq0.04737$。为了从另一端检验这一条件，把填满态和库仑势对它产生的正交分量放入同一个二维试探空间。两者都有 $45$ 个粒子，所以化学势给它们的能量平移相同。当 $\lambda\geq0.113647$ 时，对任意化学势，编号 $12207$ 的背景已经达不到 $99\%$；当 $\lambda\geq0.117697$ 时，四个背景都达不到。两个界之间的共同保真度仍待确定。

上述区间证书还可量出秩十五的代价。记 $a_{i,j}$ 为第 $i$ 至 $j$ 层的平均能量。证书给出 $\lambda_1<3.1$、$a_{2,3}<8.22501$、$a_{4,7}>10.5999$、$a_{8,15}>15.81795$。任何十五维子空间的总能量至少是最低十五层之和，故其平均能量比 $E_*$ 至少多 $(4a_{4,7}+8a_{8,15}-12E_*)/15>6$ 个单步能量单位，其中 $E_*=(\lambda_1+2a_{2,3})/3$。

两步质量读数下的情形确实不同。取 $h = |\lambda(\lambda - c)|$ 并在每个荷内按 $h$ 升序编号，在整张双钟环面上，五荷逐点共同的两步分界只剩秩 $15$：$\max_q h_{(15)} < 60.3494 < 61.94212 < \min_q h_{(16)}$。秩 $3$ 只在一个开集上是共同分界，例如在 $U = V = 1$ 处有 $\max_q h_{(3)} < 7.53559 < 10.6225 < \min_q h_{(4)}$；在另一个开集上它失效。$q = 1$ 与 $q = -3$ 两个扇区各有一致的三模窗，障碍来自 $q = 2$、$-4$、$6$：它们的第三与第四两步质量在环面上值域相交。所以只要容许的秩包含 $2$、$3$、$4$，任何被加函数不随相位变的可加泛函 $\sum_{j \le r}\varphi(h_{(j)})$ 都不能在整张环面上一致选出三代，以 $h$ 计量的费米能级窗是空集。容许的秩不同时含 $2$ 与 $4$ 时可以有窗：沿用单步读数的 $\{1, 3, 7, 15\}$，窗包含 $[13, 17]$、含于 $(11.68872, 17.97989)$，这时最小割、最小度与固定数 $9$ 全部落在窗的下方，度 $14$ 至 $16$、平均度与谱中心落在窗内。两步读数下共同的秩只有 $15$，$\{1, 3, 7, 15\}$ 在这里是外加的选择（[两步读数下的共同秩与能级窗](https://github.com/the-omega-institute/trureturing-experiments/blob/6c0c783f5f6b1a0691611ae65607a3f018d4cebb/experiments/ch39-omega-research/replay/%E4%B8%A4%E6%AD%A5%E8%B4%A8%E9%87%8F%E8%AF%BB%E6%95%B0%E4%B8%8B%E5%AE%B9%E8%AE%B8%E7%A7%A9%E5%90%AB%E4%BA%8C%E4%B8%89%E5%9B%9B%E6%97%B6%E4%BA%94%E8%8D%B7%E4%B8%80%E8%87%B4%E7%9A%84%E4%B8%89%E4%BB%A3%E8%B4%B9%E7%B1%B3%E8%83%BD%E7%BA%A7%E7%AA%97%E4%B8%BA%E7%A9%BA%E8%80%8C%E5%85%A8%E7%8E%AF%E9%9D%A2%E5%85%B1%E5%90%8C%E4%B8%A4%E6%AD%A5%E5%88%86%E7%95%8C%E5%8F%AA%E5%89%A9%E7%A7%A915.md) · [区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/6c0c783f5f6b1a0691611ae65607a3f018d4cebb/experiments/ch39-omega-research/replay/ch39-two-step-three-generation-window.py)）。

若容许秩保留 $2$ 与 $3$，上方最近的竞争秩究竟可以多近？设它为 $R>3$。手工比较各秩的能量 $\sum_{j\le r}(h_{(j)}-\mu)$。逐项相减可见，秩 $3$ 胜过秩 $2$ 当且仅当 $\mu>h_{(3)}$，胜过秩 $R$ 当且仅当 $\mu<(h_{(4)}+\cdots+h_{(R)})/(R-3)$。质量按升序排列，前一条件也排除更小的秩，后一条件也排除更大的秩。在五荷、整张双钟环面及 $0\le\delta\le10^{-8}$ 上，区间证书给出 $h_{(3)}<16.4$，且第四至第七质量的均值大于 $17.5$。所以 $R\ge7$ 时，整个能级区间 $[16.4,17.5]$ 都可用。反过来，荷 $-4$ 在一处的第三质量超过 $16.28$，荷 $1$ 在双钟相位皆为 $1$ 处的第四至第六质量均值低于 $12.82$，同一个能级无法满足两端。由于右侧均值随 $R$ 不减，$R\le6$ 全部被排除。若 $3$ 已是最高容许秩，只需满足下界。 [区间复算与见证](https://github.com/the-omega-institute/trureturing-books/issues/1818#issuecomment-7238183105)

这两条全环面结论还可以完全不经过余弦与正弦来核验。把两只钟的相位当作单位圆上的自由点，用 Cayley 参数的两张图覆盖圆；球壳的固定边相位是代数数，$117$ 条非辐边中有 $114$ 条含无理平方根，分属 $20$ 个平方类，把它们换成分母为 $2^{30}$ 的有理点，并用整数平方根把由此带来的本征值误差精确控制在 $10^{-8}$ 以内。两条结论于是化为有理系数矩阵族的惯性命题，由三循环分块、舒尔补的惯性可加性与伯恩斯坦系数定号逐盒核验，全程只有整数与有理数运算。上面两处的界就取自这份证书：它覆盖整张实环面，端点的见证点又都取在有理联合相位上，所以无论对每个荷各自的有理相位量化，还是只对两只钟的有理联合相位量化，这些界都原样成立。费米能级落在 $(8.220648,\, 8.221)$ 或 $(10.6,\, 10.635617)$ 时是否仍一致选出三代，尚未判定。换一种证明没有改变结论的身份，它们仍是模型内定理（[精确有理证书](https://github.com/the-omega-institute/trureturing-experiments/blob/0382ed8bb2cd901b85f322063845a616acca1b88/experiments/ch39-omega-research/replay/%E9%92%9F%E7%9B%B8%E4%BD%8D%E5%8F%96%E5%9C%86%E4%B8%8A%E8%87%AA%E7%94%B1%E7%82%B9%E6%97%B6%E4%B8%A4%E6%AD%A5%E5%88%86%E7%95%8C%E5%8F%AA%E5%89%A9%E7%A7%A915%E4%B8%94%E5%8D%95%E6%AD%A5%E4%B8%89%E4%BB%A3%E7%AA%97%E5%8C%85%E5%90%AB%E5%85%AB%E7%82%B9%E4%BA%8C%E4%BA%8C%E4%B8%80%E8%87%B3%E5%8D%81%E7%82%B9%E5%85%AD%E5%B9%B6%E5%90%AB%E4%BA%8E%E5%85%AB%E7%82%B9%E4%BA%8C%E4%BA%8C%E9%9B%B6%E5%85%AD%E5%9B%9B%E5%85%AB%E8%87%B3%E5%8D%81%E7%82%B9%E5%85%AD%E4%B8%89%E4%BA%94%E5%85%AD%E4%B8%80%E4%B8%83%E5%9D%87%E6%9C%89%E7%B2%BE%E7%A1%AE%E6%9C%89%E7%90%86%E8%AF%81%E4%B9%A6.md) · [复算脚本](https://github.com/the-omega-institute/trureturing-experiments/blob/0382ed8bb2cd901b85f322063845a616acca1b88/experiments/ch39-omega-research/replay/ch39-rational-torus-shell-gap-certificates.py)）。

**两次读数的晚时过渡。** <span id="sec-ou-appa-two-heat-reentry"></span> 沿用第 5.2 节的尖阈两圈模型，固定第 $35$ 枚正零点的双钟中心、连续原弧及恰好十八个规定低左态。写 $H(u)$ 为原始热迹左减右，取 $v=1$。在 $w\in[a,a+1]$，用 $H(w)-e^{-0.9(a-1)}H(1)$ 消去右侧大质量的影响。每个 $y\ge0.9$ 的右态在这一组合中的热权非正。其余右态用各自的阈下曝光估价。闭格比较在 $35900\le w\le36268$ 给出正余量。

向更晚的闭格推进时，双迹小误差只留下七份大曝光的分支。写 $W$ 为总右曝光、$C$ 为它的上界，$E$ 为其余曝光的总和。$f_w(c)=e^{-we^{-2c}}$ 在大曝光窗上严格凹。相对于在 $C/7$ 均分的上界，亏损至少为

$$
p(C-W)+(p-k)E+b\sum_{i=1}^7(c_i-C/7)^2 ,
$$

其中 $p$ 是均分处斜率下界，$k<p$ 是弱曝光的单位价格上界，$2b>0$ 是大曝光窗上 $-f_w''$ 的下界。把由此得到的总量与方差窗用于逐步累计阈值开启长度，并沿同一谱重积分两条规范差。两种区间重放将排除窗推进到 $w=36274$，在 $[36271,36274]$ 上给出 $\max(\lvert H(1)\rvert,\lvert H(w)\rvert)>10^{-8}$。

在 $36276.75\le w\le37000$，可让七份与六份分别共用两个阈下质量，再取一层 $65536$ 重的阈上质量。交汇对数、总曝光的规范投影、六份的合计曝光及阈上平方质量组成四维参数盒。两条规范差与两条原始迹差各在对应的相对两面异号。阈值积分随开启时刻连续变化，庞加莱–米兰达定理于是给出共同零点。指数射流及有理马青链提供指数与规范分母的有理计算基础，区间积分和同谱交汇采用书面推导与数值证书。 [排除分支、四面对照与复算](https://github.com/the-omega-institute/trureturing-books/issues/3088#issuecomment-7258752703)

记六份右态的总对数曝光为 $E$。它们的共同平方质量比为 $e^{-E/3}$。当 $E=0$ 时，六份都恰在阈值上，对热迹仍有贡献。在 $36275.23775<w<36275.24045$ 内至少有一个晚热时允许这样的共同解。对每个 $36275.24045\le w\le36275.369$，同样的整数重数允许 $E>0$ 的共同解。局部消元利用晚时热迹差对七份右态总曝光的严格单调性。相对端面的异号给出阈值上的解。消去强曝光后的局部端面检验覆盖 $36275.24045\le w\le36275.24100$，五个闭盒接续覆盖 $36275.24100\le w\le36275.369$。各热时可取不同的质量与交汇能标。 [接触区间、五个闭盒与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3088#issuecomment-7267017899)

若再固定初值和汤川方程中各味之间的交叉权，取值均在 $[0,1]$ 的这些权在跑动中保持常数，便可判别这条整数支怎样进入可行区。在 $36275.23775\le w\le36275.24045$、$26.9472226\le\log(Q/\mathrm{TeV})\le26.94722355$、$0\le E\le0.000040$ 和 $6\le z\le10$ 的局部参数盒内，零曝光接触唯一，其热时满足 $36275.23787<w_*<36275.24017$。这里 $z$ 是最重右层的平方质量比。盒内低于 $w_*$ 时没有共同解，高于它时每个热时恰有一个正曝光解。把两条热迹和第一条规范差依次消去，余下规范差对曝光的偏导为正、对热时的偏导为负，解沿同一条连续曲线进入正曝光区。两套变分积分均给出 $0.001191039<dE/dw<0.001191782$。 [固定交叉权、端面符号与导数复算](https://github.com/the-omega-institute/trureturing-books/issues/3088#issuecomment-7267306691)

## 倒高度时标上的相位 Gram 矩阵 {#sec-ou-appa-reciprocal-three-times}

由 [@thm-ou-ch03-imported-rh]，沿用[第 3.2 节](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)的调和权 $w_\gamma$ 与相位和 $Z_T(t)=\sum_{0<\gamma\le T}w_\gamma e^{i\gamma t}$；权重包含解析重数，总和为一。在时刻 $0,1/T,2/T$ 读数，Gram 矩阵为 $G_T=(Z_T((j-k)/T))_{0\le j,k\le2}$。两个时刻时，较小特征值恰是 $1-|Z_T(1/T)|$。

由 $|e^{ix}-1|\le |x|$，固定滞后 $d=j-k$ 的条目与 $1$ 之差至多为 $|d|N(T)/(TW(T))$。黎曼—冯·曼戈尔特计数给出 $N(T)=O(T\log T)$，分部求和给出 $W(T)\sim(\log T)^2/(4\pi)$。两个小特征值乘以 $\log T$ 后，趋于 $c_0+c_1+c_2=0$ 上二次型 $2\int_0^1|\sum_{j=0}^2\overline{c_j}e^{ijx}|^2\,dx/x$ 的特征值。在正交归一基 $(1,0,-1)/\sqrt2$、$(1,-2,1)/\sqrt6$ 中，约去共同相位后，两项分别正比于 $\sin x$ 与 $1-\cos x$，混合项非零且为纯虚数。两个极限的有理包围分别为 $(0.009519,0.009520)$ 与 $(1.759820,1.759821)$。较小者给出 Gram 矩阵到奇异矩阵的算子范数距离的首项。 [三时刻推导与有理区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7262321956)

若只保留凯莱相位 Gram 矩阵的两个 $2\times2$ 主子式，可用同尺度的预解式补充高度信息。取 $A=1/2$，两组人工纵坐标为 $(50,50.5)$ 与 $(50,51)$，各组内等权。记 $z=(\gamma+iA)/(\gamma-iA)$。四项读数是 $D_k=1-|\mathbb E z^k|^2$（$k=1,2$）与 $F(j)=\mathbb E[\gamma^2/(\gamma^2+j^2 A^2)]$（$j=1,2$）。最大绝对差 $\eta$ 出现在 $F(2)$，介于 $3.8\times10^{-6}$ 与 $4\times10^{-6}$ 之间。[第 12.1 节的共享算术钟](ch12-shared-arithmetic-clock.md#def-ou-ch12-shared-clock)

在固定正交标架内，以凯莱相位为横向方位，取共同倾角 $\sin\vartheta=3/5$，则沿相位实轴的平均投影能量为 $M=(9/25)\mathbb E[(\operatorname{Re}z)^2]$。两组的能量差介于 $1.3\times10^{-6}$ 与 $1.4\times10^{-6}$ 之间。取四项读数逐项的中点作报告，两组均与每项 $2\times10^{-6}$ 的误差相容。在此误差预算内，若两种相容制备各至多有两个纵坐标且均满足 $\gamma\ge2$，按上述尺度和倾角算得的能量差小于 $5.6\times10^{-5}$。[四项误差界与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7264798464)

**增长延迟下的近奇异读数。** 仍由 [@thm-ou-ch03-imported-rh]，记 $L=\log T$，用 $w_\gamma(1-(\gamma/T)^2)$ 归一化后的权重独立有放回地抽取 $N=\lfloor L\rfloor$ 个纵坐标。取 $B=L^{1/5}$。每次抽到 $x=\gamma/T$，就在同一个 $x$ 上取 $t=0,1,2,3,B,B+1$ 的六个相位 $e^{itx}$，把所有复交叉乘积的样本平均记为 Gram 矩阵 $\widehat G$。令 $\delta=(20/L)^{1/6}$，则 $B\delta=20^{1/6}L^{1/30}$ 随 $T$ 趋于无穷。在这个算例里，$\Pr(L^2\lambda_{\min}(\widehat G)\le1)\sim \mathrm e(20/L)^{1/3}\mathbb E[D^{-1/3}]$。其中 $D$ 是把 $y^3$ 投影到 $y,y^2,yU_y$ 张成的空间后所得的残差平方和。求和遍历 $(0,1)$ 上强度为 $2\,dy/y$ 的泊松过程及加上的端点 $1$，每个点的标记 $U_y$ 独立且在单位圆上均匀分布。[增长延迟的推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7265585912)

取四个节点 $y=(1/4,1/2,3/4,1)$，配上标记 $(1,-1,1,-1)$，可以手算这种投影。三列 $y,y^2,yU_y$ 的正交补由 $q=(-12,6,4,-3)$ 张成。因为 $q\cdot y^3=-3/4$ 且 $\|q\|^2=205$，这四个节点给出的残差平方和为 $(3/4)^2/205=9/3280$。

估计总体谱差额时，可以另取三对读数，用组内差分作为共同参照。记 $L=\log T$、$s=\log L$，把上面的调和权乘以 $1-(\gamma/T)^2$ 后重新归一化。每次试验独立抽取一个纵坐标 $\Gamma$，用 $x=\Gamma/T$ 生成六个相位 $Y_{g,j}=e^{-i(q_g+j)x}$，其中 $q=(0,a,L^2)$、$j=0,1$。令 $b=2\int_0^1(1-x^2)\sin x\,dx/x$、$c^2=2(8(1-\cos 1)-2)/b^2$ 且 $c>0$，取满足 $a=c\sqrt L=(2n+1)\pi$ 的截断高度。

令 $d(x)=1-\cos x$，总体差额为 $\Delta=\lambda_3(\mathbb E YY^*)-\mathbb E d(x)$，其中 $\lambda_3$ 是第三小特征值。用同一批 $N$ 次试验平均 $YY^*$ 和 $d(x)$，得到差额估计 $\widehat\Delta$。第三小特征值的单位特征向量可选得趋于 $z_0=(1,-1,1,-1,1,-1)/\sqrt6$。从 $|z_0^*Y|^2$ 减去同次试验的 $d(x)$，组内平方项恰好抵消，余下

$$
\frac23 d(x)\bigl[\cos(ax)+\cos(L^2x)+\cos((L^2-a)x)\bigr].
$$

平方后，三个余弦平方中的常数项给出 $L$ 倍单次方差的极限 $\sigma_2^2\approx 0.0255640732$。取 $N\sim100L^5/s^2$，书面推导给出 $\Delta\sim C_2s/L^3$，其中 $C_2\approx 0.0266452084$，而 $\sqrt{NL}(\widehat\Delta-\Delta)$ 趋于方差为 $\sigma_2^2$ 的中心正态分布。正确读出正号的概率因此趋于 $\Phi(10C_2/\sigma_2)$，落在 $95.21\%$ 与 $95.23\%$ 之间。 [六时刻推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7263635428)

少量试验能以多大概率几乎看不见一个固定的四相位差分？沿用截止高度 $T$，取 $L=\log T$、$a=L^{1/4}$、$N=\lfloor 2L\rfloor$。按与 $w_\gamma(1-(\gamma/T)^2)$ 成正比的概率独立有放回抽样。每次抽样用同一个 $x_i=\gamma_i/T$ 组成六个相位 $Y_i=(e^{-iqx_i})_{q\in(0,1,a,a+1,L^2,L^2+1)}$，以 $\widehat G_T=N^{-1}\sum_iY_iY_i^*$ 保留相位的交叉乘积。对单位向量 $u=(1,-1,-1,1,0,0)^{\mathsf T}/2$，两次作差使 $Y_i^*u$ 分解为 $(1-e^{ix_i})(1-e^{iax_i})/2$，于是

$$
L^2u^*\widehat G_Tu=\frac{L^2}{N}\sum_i(1-\cos x_i)(1-\cos(ax_i)).
$$

两个余弦亏损分别在小 $x_i$ 处二次消失，乘积的四次消失使单次得分达到一的首个高度落在 $x_i\asymp L^{-3/8}$。手工推导给出，所有单次得分均不超过一的概率渐近等于 $8e^2L^{-3/2}$。给定这一条件，合计得分不超过一的概率趋于 $e^{-\gamma_{\mathrm E}}$，其中 $\gamma_{\mathrm E}$ 是欧拉常数。因此，混合对比量 $L^2u^*\widehat G_Tu$ 不超过一的概率渐近等于 $8e^{2-\gamma_{\mathrm E}}L^{-3/2}$。给定这一事件，六个探针以趋于一的条件概率保持满秩，此时归一化读数算子 $h\mapsto N^{-1/2}(Y_i^*h)_i$ 在其像上的逆的算子范数至少为 $L$。 [抽样推导与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7264210975)

## 能量分位数与费米气体的含时核 {#sec-ou-appa-fermi-energy-quantiles}

将[第 3.2 节](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)的单区间占据平移到 $I=[-a,a]$，$a=1/2$，另设一维零温、单带、无自旋自由费米气体，取 $\hbar=1$。比较偶的 $C^2$ 色散 $\varepsilon_0(p)=p^2$ 与 $\varepsilon_1(p)=p^2+g(p)$，两者曲率均介于 $1$ 与 $3$。在转移 $0<q\le1$ 下，出射深度 $y\in[0,q]$ 对应的激发能量为 $\varepsilon(a+y)-\varepsilon(a-q+y)$，随 $y$ 严格递增。让两条色散共用一个正探针，其权重最大与最小之比至多为 $3$。在秩 $r=1/4,1/2$ 处，动量分位数的校准区间是 $[rq-\eta/2,rq+\eta/2]\cap[0,q]$，取 $\eta=1/4096$。

取 $A=\eta^2/5120$。令 $\psi(u)=10z^3-15z^4+6z^5$，其中 $z=\min\{1,\max\{0,u-1\}\}$，并令 $b=64\eta$、$F(v)=\sum_{k\ge0}\psi(v/(b\,2^k))$。在 $I$ 内取 $g(p)=AF(a^2-p^2)$，在外侧取 $g(a+y)=A[F(y)+5W(y)]$，沿原点作偶延拓。$W$ 在 $y\le 8\eta$ 时为零，其后以 $\eta$ 为周期，用同一隆起函数 $64v^3(1-v)^3$ 在两个半周期内依次取正、负号，每个半周期的局部坐标 $v$ 从 $0$ 走到 $1$。

预先选定转移 $\eta,40\eta,64\eta,65\eta,1/17,1/3,1$。在 $q=1$ 时，$g(a+y)-g(a-q+y)$ 在下列两段各自的两端异号。以 $(y-rq)/\eta$ 表示，秩 $1/4$ 的区间为 $[-549/8192,-137/2048]$，秩 $1/2$ 的区间为 $[-729/8192,-91/1024]$。在其余转移也能在各自的校准区间内选取零点。用两个零点把 $[0,q]$ 划为三段，给三段分配探针质量 $1/4,1/4,1/2$，各段内密度取常数。两条色散因此在七个转移上给出相同的两项能量分位数。在 $q\le16\eta$ 时取零偏移，其余转移处对分位数相对 $rq$ 的偏移作连续插值，密度比仍在约束内。

在 $|p|\le1/4$ 上，$a^2-p^2\ge3/16$，已有三个二倍深度层级各贡献 $A$。令 $K_\varepsilon(0,1)=\int_I e^{-i[\varepsilon(p)-\varepsilon(a)]}\,dp$。对占据区间作有理上下和，得到两核虚部之差的绝对值介于 $3513\times10^{-14}$ 与 $3666\times10^{-14}$。把 $\eta$ 缩小到四分之一，中央区间便多出两个完整层级，每个层级的高度变为原来的 $1/16$。[分位数包围、曲率界与复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7264438434)

## Wilson 临界窗口的相位积分 {#sec-ou-appa-wilson-critical-window}

[第 13.1 节](ch13-winding-ladder-and-joint-vacuum.md#def-ou-ch13-wilson-winding-action)的固定 $105$ 圈见证在单位辐边下有两个相位极小点 $\pm t_*$。固定权重复算的 `verify()` 以 `minimum_order_weights` 构造 105 圈见证，再调用 `global_cover()`。相位覆盖逐格排除能量较高或梯度不为零的格子，余下格子落在这两个小方框内，两框中 Hessian 均正定。单位辐边下，反射对称性和权重方程给出两个驻点。原生软化为正时，负相位框中每一点的能量均严格高于其反射的能量，因此有限高度只有 $t_*$ 取得全局最小值。[固定 105 圈相位覆盖复算](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-height-independent-flavor-vacuum.py)

两个极小点各有一个完全包含在全部原生三窗 $E_\gamma$ 内的邻域。正相位使用第 13.1 节的平行四边形 $P$。复算负相位时，将区间脚本中用于谱计算的中心和角度方框反射，仍取相同的软化区间和角度半宽。按电荷比较各谱，第三个两步能级的上界小于 $7.828$，第四个能级的下界大于 $10.572$，强耦合与曲率比分别在 $(0.11837,0.11839)$ 和 $(0.99998,1.00002)$ 内。[共同三窗的区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-joint-zero-vacuum-flavor-density.py)

**手工推导。** 以归一化 Haar 测度积分。在二维非退化极小点处，以 $\beta^{-1/2}$ 缩放两条相位坐标，二次型的高斯积分给出系数 $(2\pi\sqrt{\det\nabla^2 S})^{-1}$，乘上 $e^{-\beta m}/\beta$。正定 Hessian 控制近处的缩放积分，紧集上远离所有极小点的能隙使余项指数衰减。设 $D_*$ 为最低高度的 Hessian 行列式，$D_0$ 为任一单位辐边极小点的 Hessian 行列式。于是

$$
C_*=\frac{1}{2\pi\sqrt{D_*}},\qquad C_0=\frac{2}{2\pi\sqrt{D_0}}.
$$

取全部正零点时，代入钉住的 $105$ 圈权重，一区间复算给出 $4575468.3430<D_0<4575468.3431$，$4575468.4117<D_*<4575468.4118$。在书库根目录运行 `python3 books/omega-unification/replay/wilson-critical-window.py <pinned-replay-directory>` 可同时核验反射三窗、两处单位辐边 Hessian 和首枚正零点的行列式。使用 `python-flint`，参数为两份钉住复算所用版本的 `experiments/ch39-omega-research/replay` 目录。计算 $D_*$ 时使用 $\gamma_1$ 的原生软化量，两个行列式使用同一对原始钟角坐标。

记 $N=N_\Gamma(H)$、$\beta=\beta_H$。在 $\beta d_*/\log N\to1$ 的范围内，$\beta\to\infty$ 且 $\beta=O(\log N)$。对每个 $\gamma>\beta$，作用量偏离单位辐边作用量至多为 $54\delta(\gamma)=O(\beta^{-2})$。单位辐边积分在两个共同邻域的并集与全环面上具有相同的主项。将 $E_\gamma$ 的积分夹在这两个积分之间，再乘逐点能量差给出的 $1+O(\beta^{-1})$ 因子，可得在 $\gamma>\beta$ 上一致的主项 $C_0 e^{-\beta m_0}/\beta$。第 12.1 节的壳响应满足 $\eta_\gamma-1\le18 A^2/(A^2+8\gamma^2)$，故此处一致趋于 $1$。全零点计数给出 $N_\Gamma(\beta)=O(\beta\log\beta)=o(N)$，所以高处的总质量为 $(1+o(1))NC_0e^{-\beta m_0}/\beta$，且固定阶核一致趋于 $1$。

最低高度的总质量为 $(1+o(1))r_*\eta_{\gamma_*}C_*e^{-\beta(m_0-d_*)}/\beta$。其余 $\gamma\le\beta$ 的高度有统一正能隙 $g=d_*-d_{\mathrm{next}}$，其中 $d_{\mathrm{next}}$ 取第二个不同高度上的值。相对于最低高度的质量，这些中间高度的总质量为 $O(\beta^2\log\beta\,e^{-\beta g})$，因为各相位积分至多为 $e^{-\beta(m_0-d_{\mathrm{next}})}$，壳响应至多为 $19$。将两端主项相加归一化，就得到第 13.1 节的 $p_H$ 和读数公式。

**两阶读数的比较。** 当 $A=1$ 且取全部正零点高度时，令 $a_n=\gamma_n^2$、$p_n=\gamma_n^{-2}/\sum_m\gamma_m^{-2}$。使第 $j$ 阶混合读数匹配 $T_j$ 所需的最低高度质量为

$$
\frac{1-T_j}{1-a_1/(a_1+j^2)}
=\sum_n p_n \frac{a_1+j^2}{a_n+j^2}.
$$

每个 $a_n>a_1$ 的项随 $j^2$ 严格增加，且这部分总质量为正。因此两个不同的正整数阶要求不同的混合比例。RH 用于这一步的全谱参考表示。

## 三次热迹读数的最优误差与低谱 {#sec-ou-appa-late-heat-inverse}

固定两个早时采样时刻 $v,w$ 后，三次热迹的最优拟合误差 $\mathcal E(v,w,u)$ 随晚时 $u$ 衰减，其主项是十八个低左态的热迹。对这条误差曲线的无穷等步长尾部取精确样本，所得母函数的极点和留数给出这些态的平方质量和重数。 [热迹窗口、误差传播与极点恢复](appendix-f-finite-cap-heat-traces.md#sec-ou-appf-late-heat-inverse)

## 极点强度的增益校准与两盒判别 {#sec-ou-appa-pole-gain-calibration}

沿用第 7.1.1 节失去 $(1,29,5),(7,17,23),(23,13,13)$ 的两个闭角盒，记正文先给出格心的盒为 $A$，发布表中的盒为 $B$。两个观测模型均允许每盒各自的三条辐边亏额 $d_j\in[0,D]$，$D=10^{-8}$。记 $e_p$ 为极点坐标向量，$P_q$ 为荷 $q$ 的三模轻带正交投影。以 $Q=O=P_q$ 应用格拉姆配对，得 $T_q=\langle P_q e_p,e_p\rangle=\|P_qe_p\|^2$。等权制备三维轻带的任意标准正交基，三项平方分量之和为 $T_q$，平均强度为 $T_q/3$。共同亏额保持三循环，极点是不动点，因此共同亏额时只有平凡特征标的单位轻线在极点有分量。 [正算子的格拉姆分解](lean:D5/S3/QuantumBounds/GramRealizability.gram_realizability) · [第二角盒的掩码、格心及半宽](https://github.com/the-omega-institute/trureturing-experiments/blob/1c485355843e787bf64af78c6c21b0dffd0fbd78/experiments/ch39-omega-research/replay/ch39-five-charge-fifteen-masks.json#L879)

固定一对背景，写 $r_q=T_q(B)/T_q(A)$、$F=(1+\varepsilon)/(1-\varepsilon)$。逐项误差界为 $0\le\varepsilon<1$，各项可独立取值。荷 $q$ 的两段强度区间有交恰当 $r_q/F\le g_A/g_B\le r_q F$。校准允许的比值填满 $[1/\kappa,\kappa]$。因此全部观测可重合恰当 $\max(1/\kappa,r_{\max}/F)\le\min(\kappa,r_{\min}F)$，其中极值只遍历被读取的荷。取交集中的任一增益比，再对每个荷取两段强度的任一公共值，就得到重合记录。两闭盒的复算给出 $1<r_{-4}=\min_q r_q$，$r_2=\max_q r_q$。所以荷 $2,-4$ 保留五荷的全部交叠条件，点对临界误差由 $F=\max\{\sqrt{r_2/r_{-4}},\,r_2/\kappa\}$ 给出。闭盒间的临界误差在全部点对上取最小，等号处已经重合（手工推导）。

用有理区间包围陈述中的比值。两盒的格心和半宽分别为 $(0.070570416068505,6.012461310014705;10^{-8})$ 与 $(1.60472244672161927655337,5.15934211206274846488550;1.35129823289\times10^{-9})$，单位为弧度。在非负整点平方和 $867$ 的十九站上连接平方弦长至多 $804$ 的站对。极点入射边取相位 $1$，其余有向边 $a\to b$ 取 $867+p\cdot a+a\cdot b+b\cdot p-i\det(p,a,b)/\sqrt{867}$ 的单位相位。平方长 $200$ 的边翻号，两类平方长 $724,804$ 的边分别用第一、第二钟，从离极点较远的一端朝近端乘入钟相位。反向共轭。取有符号荷幂后，非对角元为负权相位，对角为边权之和。 极点是 $p=(17,17,17)$。失站只从观察中删掉坐标，拉普拉斯仍取十九站全图。三条改权辐边从 $p$ 连到 $(1,5,29)$ 及其两个循环像，边权分别为 $1-d_j$。

在零亏额格心，以 $10^{-19}$ 为步长取整相位各分量。几何项用平方不等式验舍入，钟项用百阶 Taylor 多项式，实、虚部各计入小于 $7^{101}/101!$ 的余项。乘入钟相位并取荷幂后，将矩阵元的实、虚部再次取到同一格点。幂差分解给出的格心矩阵算子误差小于 $10^{-14}$。由极点向量起步，在近似矩阵上做 $36I-\widehat L_q$ 的幂迭代并按最大分量模归一。将第八百步的试向量各分量按 $10^{-14}$ 取整，再以整数检验其循环不变性、归一化瑞利商小于 $3$、残差范数小于 $10^{-12}$。由轻重谱隙，格心 $T_q$ 和试向量的极点平方权相差小于 $3\times10^{-12}$。角半宽为 $h$ 时，两类各六边造成的 Frobenius 扰动合计小于 $8|q|h$，由两端共同亏额的 Loewner 夹定，独立亏额的三叶星扰动范数至多为 $4D$。在 $9.1425$ 的竖直分界线积分预解式差，将算子扰动除以 $0.9$ 即得投影误差界。 在固定角、固定平均亏额 $m=\sum_jd_j/3$ 下，置 $a_j=d_j-m$、$V=\sum_ja_j^2$、$K_j=(e_p-e_j)(e_p-e_j)^*$（$e_j$ 为相应辐边的外端坐标）、$E=-\sum_ja_jK_j$。记等亏额预解式为 $R$、独立亏额的为 $R_d$。循环共轭平均使 $e_p^*RER e_p=0$。在同一分界线积分 $RERER$ 定义二次项 $Q(E)$，剩余项为 $RERERER_d$ 的积分。循环不变的实二次型在 $\sum_ja_j=0$ 平面上必为 $cV$。取 $s=0.45$，各预解式范数至多 $(s^2+y^2)^{-1/2}$，余项至多 $\|E\|^3/(4s^3)$。此外，改变等亏额参考算子 $\Delta L$ 后，二次项改变至多 $3\|E\|^2\|\Delta L\|/(4s^3)$。由 $\|E\|\le2\sqrt3\sqrt V$、$V\le2D^2/3$，可把格心的二次项认证推广至整个盒及全部平均亏额。在两盒格心比较 $(D,0,0)$ 与 $(D/3,D/3,D/3)$，以各荷的符号投影权差除以 $2D^2/3$。装配矩阵时，将每条辐边的权重作为有理数处理，包括零亏额对应的单位权。先在有理数中完成除以 $32$ 的缩放，再将矩阵元截到定点网格，才能保持下述误差界。从 $X=(9.1425I-L_q)/32$ 起，用 $10^{-55}$ 定点矩阵迭代 $X\mapsto(3X-X^3)/2$ 二十二次，取最终矩阵加单位阵后除以二作为投影，单次投影权误差小于 $10^{-30}$。所得十个商在 $0.0031052$ 与 $0.0039353$ 之间。计入格心余项、$\|\Delta L\|\le8|q|h+4D$ 和目标亏额的余项后，每个比值 $(T_q(d)-T_q(m,m,m))/V$ 在 $0.003$ 与 $0.004$ 之间（$V>0$）。共同亏额因而严格最小化固定角、固定总亏额的极点权。

按荷 $1,2,-3,-4,6$ 排列，所得点对比值的有理外包围依次是 $[1.09232315,1.09232997]$、$[1.17507775,1.17509012]$、$[1.12653981,1.12655399]$、$[1.02955346,1.02957171]$、$[1.04012085,1.04014548]$。在 $\varepsilon=0.03$ 时，$r_2/r_{-4}>F^2$ 对所有点对成立，故两荷足够。单荷中 $r_q$ 逐点最大的是 $r_2$，因而最佳单荷的校准门槛为 $\kappa_*=\min_{A,B} r_2/F$。极值在紧致的参数域上达到，所以到达门槛时，每个单荷都已有一个重合见证。在 $\varepsilon=0.0331$ 时，$r_2/F<1.1<r_{-4}F$，当 $\kappa\ge1.1$ 时，两盒内任取一对背景都可用增益比 $1.1$ 构造五荷重合（区间复算）。两盒内 $T_q>1/20$，故将独立亏额与其等均值比较，每盒的 $\log T_q$ 增量在 $[0,4D^2/75]$ 内。两个盒的增量相减，各 $\log r_q$ 的改变量绝对值至多 $4D^2/75$。取 $\log F$ 中的最大值、再对点对取最小并通过 $\varepsilon=\tanh(\log F/2)$ 换回误差，临界相对误差降低至多 $2D^2/75$。 **已校准的单一平均读数。** 取单位强度增益，令 $D=10^{-8}$、$d_j\in[0,D]$、$S=\sum_qT_q$、$M=S/15$，只记录带绝对误差 $a$ 的 $M$。共同亏额端点在 Loewner 序下夹住独立亏额算子，故 $9.1425$ 处仍能截出三模轻带。沿用上述图和定向相位，用 $X=(9.1425I-L_q)/32$ 的符号计算 $P_q=(I+\operatorname{sgn}X)/2$。在 $10^{-60}$ 网格上以整数平方根和 120 阶钟相位 Taylor 多项式构造输入，迭代 $X\mapsto(15X-10X^3+3X^5)/8$ 十六次，每次乘法向零截断并保留厄米性，给 $S$ 的误差小于 $10^{-34}$。以各盒中央角和 $d_j=D/2$ 作中心差分，步长 $t=D/4$。令 $B_{ii}$ 在角轴上取 $792$、亏额轴上取 $80$，两角间取 $594$，角与亏额之间取 $192$，两亏额间取 $80$。两次微分竖直预解式积分给出这些 Hessian 上界。用 $10^{-34}/t+B_{ii}t/2+\sum_j B_{ij}\rho_j$ 扩张差分值，其中 $\rho=(h,h,D/2,D/2,D/2)$，A 盒两角的导数依次正、负，B 盒依次负、正，三条亏额导数在两盒都为正。逐角的亏额像由共同亏额从 $0$ 走到 $D$ 即可取遍。因而 $S_A^+$ 和 $S_B^-$ 分别在角偏移 $(+h,-h)$ 与全亏额 $D$、全亏额 $0$ 处达到。两域紧致连通，平均值的像是闭区间。加性误差把区间两端各扩张 $a$，故可区分恰当 $a<(S_B^- - S_A^+)/30$。端点复算给 $S_A^+=0.28714090647614877880\ldots$、$S_B^-=0.31363289337867865198\ldots$。在临界误差处两个端点相向移到共同读数 $(S_A^++S_B^-)/30$。

## 镜像亏额的校准与平衡拟合 {#sec-ou-appa-mirror-balance}

在[第 7 章的镜像星形布局](ch07-chiral-three-generations.md)中，布局 $B$ 反射布局 $A$，三条原边和三条镜像边的亏额分别为 $a,b$。以下固定该处的基准钟角与读数归一化。

设 $a,b\ge 0$ 且 $a+b\le 10^{-10}$。在增益 $2.30$ 和 $2.40$ 各取布局 $B$ 与布局 $A$ 的最小读数平方之差 $m_B^2-m_A^2$。当 $a\ne b$ 时，这两个有符号差唯一确定有序对 $(a,b)$。平衡线上的差都为零。 [两增益的差分辨识](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7250696822) 若在增益 $2.30$ 分别保留布局 $A$ 和 $B$ 在同一已知绝对尺度下的最小读数平方，就能在整个亏额三角形上恢复有序对，包括平衡线。两组参数之差的无穷范数至多是其预测平方读数之差的无穷范数的 $4.59\times10^{10}$ 倍。 [单增益绝对读数与误差界](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7250724728)

若三项观测共用已知乘法刻度，每项最小读数的平方上再加同一未知实零点，则在增益 $2.30$ 测布局 $A,B$，再在 $2.40$ 测布局 $A$，便能在整个闭三角形上唯一确定有序亏额和零点，包括平衡线和边界。任取两个预先固定的连续标量读数，总有两组不同的亏额能借助各自的公共零点得到相同的数据。 [公共零点与最少读数](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7250818033) 若读数的正比例和零点均为未知公共参数，还需在增益 $2.00$ 补测布局 $A$。布局 $A$ 在 $2.40$ 与 $2.30$ 的读数之差恒正，用它归一化另外两个差，就能在同一闭三角形上恢复两组亏额，再求比例和零点。任意三项预先固定的连续标量读数都不能在整个三角形上做到这一点。 [四项读数及其最小性](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7250948798)

精确辨识对观测精度的要求很高。在平衡线 $a=b$ 上，用第一组经过校准后在增益 $2.40$ 与 $2.00$ 的平方读数之差作单位。公共正比例和零点都可调整时，两组预测各自允许约 $8.68547\times10^{-14}$ 的逐项误差便达到端点 $a+b=0$ 与 $a+b=10^{-10}$ 的相容门槛。平衡线上其余参数对所需的误差均不超过这个门槛。 [平衡线的精确误差界](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7251164797) 固定零亏额模型的刻度与零点，在这一误差限下甚至有同一组四项观测，同时与整条平衡线相容，每个候选模型各用一对校准参数。 [共用观测的构造](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7251261994)

面对一组给定记录，也能直接检验平衡假设。记布局 $A$ 在低、中、高三个增益的平方读数为 $K,M,H$，镜像布局的中增益读数为 $N$，并设 $H>K$。取 $B=|M-N|/2$、$C=(M+N)/2$。先把每个平衡模型的低、高端校准到 $K,H$，设总亏额为 $s$ 的平衡模型经端点校准后预测的中间读数为 $v(s)$。当 $s$ 从 $0$ 变化到 $S=10^{-10}$，$v(s)$ 填满闭区间 $I$。在给定误差限 $r$ 下，相容的平衡总亏额恰为满足 $r\ge B$ 和 $|C-v(s)|\le2r-B$ 的全部 $s\in[0,S]$。允许重新选共同正比例和零点时，最佳平衡模型的最大逐项误差恰为 $\max\{B,(B+\operatorname{dist}(C,I))/2\}$。 [相容判据](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7251381361) 例如取 $S=10^{-10}$，按单位刻度和零零点生成记录。亏额 $(a,b)=(S,0)$ 的最佳平衡拟合允许总亏额从零连续变化到约 $0.51248S$，而 $(0,S)$ 的最佳拟合只有总亏额 $S$。 [相容总亏额的区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7251555426)

## 七零点的相位锚定与共享希格斯证书 {#sec-ou-appa-seven-zero-higgs}

| 检验维度 | 精确数学陈述或构造 | 定量结论与适用范围 | 论证层级 |
| :--- | :--- | :--- | :--- |
| 单点协变相位锚定、精确 CP 与 Takagi 判据 | $u_{q,j}=E_{q,j}e_{x_0}/\sqrt{(E_{q,j})_{x_0x_0}}$（$x_0=(1,5,29)$）；$J=\det[H_u,H_d]/(2i\Delta_u\Delta_d)$；Takagi 三次判别式 | 轻顶点坐标严格规范不变；严格实双特征标 $c=(1,1,0)/\sqrt{2}$ 在全七零点（原始与两步）均给 $J<0$；双扇区 Takagi 简并反例 $S_0+2S_1$（`9,3,3`）对照劈裂见证（判别式 `592`） | ARGUED / NUM |
| 七零点共享系数夸克见证与门控层级 | A 档（未破缺壳多特征标 $h$ 配二次/极点滤波与谱门控 $G_n$）对照 B 档（双/三辐不对称中性种子） | 两步二次滤波 RMS `0.01493`（全部 $10$ 读数 $<5.3\%$，$J\in(2.925,3.238)\times 10^{-5}$）；原始二次滤波 RMS `0.02422`（$<9\%$）；精确投影使 $HH=LH=HL=0$，$\lVert Q_LYP_R\rVert_{\mathrm{op}}$ 在 $n=1$ 时约为 $12.316$，在 $n=4$ 的二次与极点滤波中分别约为 $4.412$ 与 $314.532$。三类涉重块在 $n=45$ 与 $64$ 时分别验证了上界 $4.14\times10^{-5}$ 与 $2.394\times10^{-8}$ | ARGUED / NUM / OPEN |
| 共享希格斯带电轻子与跷跷板 PMNS | 复用完全相同的原始夸克 $h$、共享四次 $Y_e$ 与中性标架常矩阵 $B$（或精确 $B(\gamma)=N^{-1}S_*N^{-T}$） | 带电轻子对极点质量比偏差 $<4\%$（对 $1\,\mathrm{TeV}$ 基准 $<7.74\%$）；常矩阵 $B$（物理惰性质量 $1.61\times 10^{10}, 8.95\times 10^{11}, 9.38\times 10^{13}\,\mathrm{GeV}$，$\|Y_\nu\|_{\mathrm{op}}\approx 0.231$，裸惰性迹 $1.85\times 10^{27}\,\mathrm{GeV}^2$）使七项独立活跃中微子读数在全七零点皆 $<15\%$（$J_{\mathrm{PMNS}}\in(-0.03404,-0.03152)$） | ARGUED / NUM / OPEN |

在固定的十九站图上，将十六个荷三重层都补成软分裂的完整带荷五重态。从五种荷各有三个轻层的零点中，按双钟相位到已选零点的最小弦距依次选出 $116$ 个零点。在每个共同截止值 $0.0315030\le Q^2/(1.22089\times10^{19}\,\mathrm{GeV})^2\le0.0315032$ 处，记有限希格斯靶为 $T$，门户预测为 $Aw$。矩阵 $A$ 的列对应在所有入选零点均稳定的 $193$ 个有序塔内配对和 $16$ 个独立伙伴，平方耦合 $w$ 非负且跨零点共用。

区间证书为两种模型各给出一个整数法向 $z$，在整个截止窗内对每列都有 $z^{\mathsf T}A_j\le0$，且 $z^{\mathsf T}T>0$。由于 $w\ge0$，

$$
0<z^{\mathsf T}T\le z^{\mathsf T}(T-Aw)\le\lVert z\rVert_1\lVert T-Aw\rVert_\infty.
$$

冻结规范模型在截止窗中心可精确拟合前 $100$ 个零点。纳入全部 $116$ 个零点后，窗内任一共同拟合的最大绝对误差都大于 $2.8433\times10^{17}\,\mathrm{GeV}^2$。加入首个规范对数后，前 $100$ 个零点已迫使误差大于 $2.2611\times10^{18}\,\mathrm{GeV}^2$，对全部 $116$ 个零点取最大值仍保有此界。将这些界用于物理模型，还须从底层动力学导出谱、门户响应及希格斯靶，并计入可能的额外贡献。 [共同拟合构造与区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/63208158b4e5e50b6008a59bf8a7555805617352/experiments/ch39-omega-research/replay/ch39-chiral-gauge-portal-mass.py)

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

允许任取满足选择律的权重时，三个特征标就能制备恰有一个右圆重合的背景。取旧线为第 $0$ 轴，$D=\operatorname{diag}(4,1,1)$，以 $(c_0,c_-,c_+)$ 标记 $(0,-1,1)$ 三个特征标，令 $b=c_-/\sqrt{3}$、$c=c_+/\sqrt{5}$。矩阵单位 $E_{ij}$ 取从 $0$ 开始的指标。两型可取 $Y_d=c_0D+bE_{12}-cE_{21}$ 和 $Y_u=\overline{c_0}D+\sigma\left(\tfrac32\overline{c}E_{12}-\tfrac12\overline{b}E_{21}\right)$，其中 $\sigma=\pm1$。用 $(1,\sqrt{3},\sqrt{5})/3$ 和 $(1,\sigma\,3\sqrt{3}/2,\sigma\,\sqrt{5}/2)/3$ 作两个归一化背景。第一套只劈裂上型，第二套只劈裂下型，两个劈裂平面有相同的左平方质量矩阵。两条右标记线的投影迹 $(\kappa_u,\kappa_d)$ 在 $\sigma=1$ 时是 $(49/50,1)$，在 $\sigma=-1$ 时是 $(1/50,0)$。下型右圆在两例中分别同向和反向，上型的两圆均互异。这里算出的是选择律允许的最少特征标数。十九点壳的谱重叠和滤波能否实现这些权重，仍需另行构造。

**固定中性希格斯分量时的右味圆（手工推导）。** 对任意预设的中性系数 $0<\eta<1$ 和正旧奇异值 $m_u,m_d$，可选一组跨背景固定的两轨有效腿，使上型右圆反向重合，而下型重叠取任意指定的 $\kappa\in(0,1)$。对每个目标分别选腿，平面质量可随目标变化。取 $Se_j=e_{j+1\bmod3}$，两轨的裸核为 $C_1=I-2xS-2yS^2$ 和 $C_2=xS+yS^2$。三点字符平均只保留匹配位移。两轨傅里叶向量 $(1,-2x,-2y)$、$(0,x,y)$ 同除以 $H=1/\eta$，所得响应为 $Y_f=H^{-1}\sum_{i=1}^2 L_{f,i}C_i^{(f)}R_{f,i}$，其中上型取 $C_i^{(u)}=C_i^\dagger$，下型和轻子取 $C_i^{(f)}=C_i$。取实数 $r\in(\sqrt3-2,1)\setminus\{0\}$、$t=1$，或取 $0<r<1$、$t=1/2$。令 $b=\sqrt{(1+r^2t^2)/(1+t^2)}$、$\lambda=\sqrt{(H^2-1)/[5(1+r^2t^2)]}$，两背景分别用 $(x,y)=\lambda(1,-rt)$、$\lambda(-b,bt)$。因此两套的裸范数平方同为 $1+5(x^2+y^2)=H^2$，单位背景的中性分量均为 $\eta$。

令 $a=\sqrt{2/((1+r)b)}$、$k=a(1+r)/2$、$d=ar/b$。对上型取 $(P,Q)=(a,a/t)/\lambda$，对下型取 $(P,Q)=(a/(bt),ar/b)/\lambda$。令 $g^2=PQ$，取正实根或正虚部的纯虚根，并设 $w=P/g$、$G=2+g$。第一轨的左右对角腿为 $(1,sw,s)$ 和 $(m_f H,1/w,1)$，第二轨分别逐坐标乘 $(1,G/2,G/2)$、$(4/G,2,2)$。接旧轴的带荷项按增益 $2$ 抵消。平面增益 $G-2$ 给两槽系数 $gw=P$、$g/w=Q$。中性项给旧质量 $m_f$ 及平面尺度 $s/H$，取 $s>0$ 足够小便隔离旧值。轻子可用两轨左腿 $I$ 与右腿 $H\operatorname{diag}(1,2,3)$ 及其两倍，由 $C_1+2C_2=I$ 固定轻子矩阵。

置 $M=\left(\begin{smallmatrix}1&a\\-ar&1\end{smallmatrix}\right)$、$N(z)=\left(\begin{smallmatrix}1&z\\-z&1\end{smallmatrix}\right)$。去掉平面尺度后，两背景依次给 $(M,N(-d))$、$(N(-1/k),M)$，各对按上、下型排列。$M$ 的行列式 $1+a^2r$ 为正，$MM^{\mathsf T}$ 的非对角元为 $a(1-r)>0$，所以两次劈裂共享左轴。$MN(k)^{\mathsf T}$ 对称，且首主元 $1+ak$ 和行列式 $(1+a^2r)(1+k^2)$ 都为正，所以 $M$ 的左极分解酉因子为 $N(k)/\sqrt{1+k^2}$。用同一实左本征线回拉，秩一投影迹给 $\kappa_u=0$、$\kappa_d=(1-kd)^2/[(1+k^2)(1+d^2)]$。取 $t=1$ 时，该式在 $r\to\sqrt3-2,0,1$ 分别连续延拓为 $1,(1+1/\sqrt2)^{-1},0$，三个点均在该参数支之外。中间值由 $t=1/2$ 的正 $r$ 支补齐，因为这支的两端极限分列该值两侧。两部门的有效左腿可以独立选取。从同一电弱左轻模与十九点壳谱导出这些腿，以及由共同动力学选出两背景，仍需推导。

左手质量基读数还留下左右配对的问题。以两套背景中的同一夸克部门为例，设汤川矩阵 $Y_1,Y_2$ 作用于共同的左右代空间，各自保留同一条旧单值线。补平面内，一套的奇异值为互异的 $p,q>0$，另一套仍为 $c,c$（$c>0$）。用劈裂侧的一条左本征线作共同标记，通过两套极分解向右传递，所得秩一投影记为 $P_1,P_2$。在二重平面内改变配对，可以保持每套单独的左右质量平方矩阵，同时改变右标记线的重叠 $\kappa=\operatorname{tr}(P_1P_2)$。当右圆重合时，$\kappa=1,0$ 分别给出同向和反向，控制共同味单态的权约束。 即使读出实际的无序左轴，端点谱也可能留下反向重合的歧义（手工推导）。允许多轨、逐型未知而跨端点固定的三特征标响应。取希格斯系数 $(1,\pm1,\pm1)/\sqrt{3}$，旧左右线在同一对特征标轴上等幅。设二重端的全谱为 $\{B,S,S\}$，劈裂端为 $x<y<z$，均为正平方质量且旧值隔离。试选劈裂端的旧值 $A$，剩余平面值为 $L<U$。在旧线的正交补中，用同一对特征标的差线作第一坐标，较大平面值的左投影 $P_+$ 满足 $(2P_+-I)_{11}=(B-A)/(U-L)$。平面有 $L<S<U$ 且 $A<S$，故最多有 $x,y$ 两个旧值候选。若两者都能实现，它们给出同一无序左轴的充要条件是 $(z-S)^2=(S-x)(S-y)$，其中两候选的较大左线互补。两型应共用同一条物理左线作为标记。任一型若改用另一条线，其两枚右投影同时取补，$\kappa$ 不变。等式上可以有两套上下型端点谱及无序左轴完全相同的背景，一套恰有一个右圆反向重合，另一套的两个部门各有两个互异的右圆。 [第 9.2 节](ch09-proton-stability-and-baryon-triality.md#sec-ch09-triality-uv) [三阶矩的四相位判据](https://github.com/the-omega-institute/trureturing-books/issues/3115#issuecomment-7251304308)

若进一步要求上下型共用单条三点轨道的有效希格斯核，右标记的双反向会使旧质量和一个劈裂平面值相碰。具体地，令 $Se_j=e_{j+1\bmod 3}$，同一背景的两型响应为 $Y_{d,i}=L_d C_iR_d$、$Y_{u,i}=L_u C_i^\dagger R_u$，其中 $C_i$ 是 $S$ 的可逆多项式，每型的可逆对角谱腿固定于两套背景之间。三点字符平均 $(1+\omega^r+\omega^{2r})/3$ 只保留荷匹配位移，上型使用共轭场。两背景换侧劈裂且共用左平面轴。暂容许劈裂端旧质量与平面值相等，仍要求未劈裂端旧值与正二重平面值分离，并保持跨背景的旧左右配对。

**旧左线能读出多少质量信息（手工推导）。** 设 $\kappa_u=\kappa_d=0$。在未劈裂端，记旧平方质量与平面二重平方质量之比为 $g$。两型的 $g$ 相同，且 $g\ne1$。劈裂端以各自旧平方质量为单位，平面谱为 $\{1,g^{-2}\}$。令 $\pi_j=\operatorname{tr}(P_{\mathrm{old}} e_je_j^\dagger)$ 为共同旧左线在字符轴上的权重。循环重标后，$\pi_0=1/3$，另两权重之差的绝对值 $a=|\pi_1-\pi_2|$ 满足

$$
\frac{1}{3}<a^2=\frac{4(g+1)^2}{3(g+3)(3g+1)}<\frac{4}{9},
\qquad
g+g^{-1}=\frac{30a^2-8}{4-9a^2}.
$$

循环商解释了这些约束。对每型以 $A,B$ 记未劈裂和劈裂矩阵。正交右回拉令 $BA^{-1}$ 在共同左平面轴上为反对角，它的两个非零元模长不同。于是旧线属于循环商的重复根空间，单根的傅里叶轴可重标为 $q_0=(1,1,1)^\mathsf{T}/\sqrt3$。两型的对角左腿在去掉各自尺度与共同字符相位后，可取相同的正对角矩阵。写其平方为 $D=\operatorname{diag}(1,y,z)$，并令 $m=y+z$、$n=yz$、$b=y-z$。未劈裂格拉姆矩阵在傅里叶基下的匹配条件给 $n=m(2m-1)/(m+4)$。旧线正交于 $D^{1/2}q_0$ 和 $D^{-1/2}q_0$，故平行于 $D^{1/2}(b,z-1,1-y)^\mathsf{T}$。该向量的模平方为 $3b^2$，而 $g=3/(2m-1)$。取三个坐标的模平方便得到上式。

这三个权重只确定无序比值对 $\{g,g^{-1}\}$。例如取 $1/3<t<1$、$t\ne1/\sqrt3$，令 $y=t(1+3t)/(1+t)$、$z=t(3t-1)/(1-t)$、$g=3(1-t^2)/(9t^2-1)$。两腿平方可取 $D$ 与 $W=\operatorname{diag}(g,3t(1+t)/(1+3t),3t(1-t)/(3t-1))$，两型相同。取 $C_1=[I+(1-1/t)S+(1+1/t)S^2]/3$、$C_2=(2q_0q_0^\dagger-I)C_1$。直接乘算给共同旧线 $D^{1/2}(2t,-1-t,1-t)^\mathsf{T}$ 的方向，且两型未劈裂与劈裂端的平方质量分别为 $(g,1,1)$ 和 $(g,g,g^{-1})$，旧值列首。将 $t$ 换成 $1/(3t)$ 保留整条旧左线，并把 $g$ 换成 $g^{-1}$。例如 $t=1/2,2/3$ 都给 $(\pi_0,\pi_1,\pi_2)=(1/3,5/8,1/24)$，分别在较大和较小的平面平方质量处相碰。若要求劈裂端三个质量互异，单轨道模型就排除双反向。十九点壳的谱投影和共同作用律能否选中这些谱腿与背景，仍需单独推导。 [《OMEGA 数学》§6.1 的投影迹](https://github.com/the-omega-institute/trureturing-books/blob/236a762e10067b64f3d417a26c812d032c9663fa/books/omega-math/zh/ch06-bargmann-gram-spherical-trigonometry.md#def-ch06-bargmann-and-gram3) [§11.3 的特征标正交](https://github.com/the-omega-institute/trureturing-books/blob/236a762e10067b64f3d417a26c812d032c9663fa/books/omega-math/zh/ch11-pi-free-haar-integration.md#sec-ch11-peter-weyl-orthonormality) [旧左线质量比的消元与反例](https://github.com/the-omega-institute/trureturing-books/issues/3115#issuecomment-7268414729)

若能在同一标架中制备 $Y(z)=Y_1+zY_2$，取 $z=1,i,-1,-i$ 并对各自质量平方谱的幂和取等权平均，手工展开给出前两阶与 $\kappa$ 无关，第三阶满足

$$
M_3=M_3^{\parallel}-3c^2(p^2-q^2)^2(1-\kappa).
$$

这里 $M_3^{\parallel}$ 按原奇异值和同向配对计算，三条轴各贡献 $(a^2+b^2)^3+6a^2b^2(a^2+b^2)$，其中 $a,b$ 是该轴的两个奇异值。四相位消去全部非恒定谐波，留下右标记线的投影迹。用原谱与组合谱即可恢复 $\kappa$，同向和反向的三阶矩差正比于 $|p^2-q^2|^2$，相干叠加的动力学实现仍待构造。若可直接扫描三特征标希格斯系数 $(1,z,z)/\sqrt{3}$（$|z|=1$），则在轻模与汤川响应固定、两端为正谱并换侧劈裂、共用左圆且旧值与平面谱隔离时，也可用该相位圆上的谱恢复定向。这里每型有固定的旧左右配对，旧左右线均只支撑于同一对特征标，各自在这两个特征标上等幅。读取两端及第三个互异相位的带旧线标签精确谱，三个物理相位不等间距即可保证重建。[固定相位圆的三谱反演](appendix-a.md#sec-ou-appa-tagged-flavor-spectra)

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

## 仅由希格斯门户产生的双重态与三重态质量劈裂 {#sec-ou-appa-portal-gauge-exposure}

[第四章的八重标量处方](ch04-gauge-crossings-and-monotone-barriers.md)要求双重态净暴露。设 $N$ 份复标量 $\mathbf 5$ 在电弱破缺前共用份间质量平方矩阵 $X_0$，且质量劈裂完全来自 $H^\dagger H(D^\dagger P_DD+C^\dagger P_CC)$。令 $s=v^2/2$，$X_D=X_0+sP_D$，$X_C=X_0+sP_C$，二者均不低于 $M^2I$。按实分量数定义门户强度 $p^2=4\|P_D\|_F^2+6\|P_C\|_F^2$。固定交汇尺度，以 $w(x)$ 记平方质量 $x$ 的阈值暴露。阶跃与有限动量两种处方在 $p\le p_0$ 下的最大净暴露均为

$$
N\left[w(M^2)-w\left(M^2+\frac{s\,p_0}{\sqrt{12N/5}}\right)\right].
$$

两种 $w$ 均递减且凸。阶跃核取零和对数项的最大值，有限动量核是 $\log(x+a)-\log(x+b)$（$a\ge b\ge0$）的正权积分。令 $x_i,y_i$ 分别为 $X_D,X_C$ 的升序本征值，$d_i=(y_i-x_i)_+$。则 $w(x_i)-w(y_i)\le w(M^2)-w(M^2+d_i)$。由 $\operatorname{tr}(X_DX_C)\le\sum_i x_i y_i$，平方偏差和至多为 $s^2\|P_C-P_D\|_F^2$。配方得到

$$
p^2=10\left\|\frac{2P_D+3P_C}{5}\right\|_F^2+\frac{12}{5}\|P_C-P_D\|_F^2 .
$$

平均 $d_i$ 至多为 $s p_0/\sqrt{12N/5}$，而 $w(M^2)-w(M^2+d)$ 对 $d$ 凹，故得上界。取 $\delta=p_0/\sqrt{12N/5}$、$P_D=-3\delta I/5$、$P_C=2\delta I/5$ 和 $X_0=(M^2+3s\delta/5)I$ 在此强度预算内取等。

在门户本征基中，重实分量 $\phi$ 与各 Higgs 实分量 $h_a$ 的作用为 $\lambda h_a^2\phi^2/4$，归一化的同种双粒子态之间矩阵元为 $\lambda/2$。四种 Higgs 双粒子态的单位等权叠加与每种重分量的双粒子态之间矩阵元为 $\lambda$，所以接触矩阵这一列的重分量部分范数为 $p$。第六章的接触酉性由此要求 $p<8\pi$。两个阈值核都满足 $w(x)-w(x+d)\le\log(1+d/x)/(4\pi)$。取 $N=8$、$M=1000\,\mathrm{GeV}$、$v=246.22\,\mathrm{GeV}$，净暴露小于 $0.103$。第四章交汇方程在 $0.117\le\alpha_s(M_Z)\le0.119$ 上要求净暴露大于 $27.37$，所以共同破缺前质量模型需要额外的劈裂机制。

允许破缺前的双重态与三重态分别有 Hermitian 质量平方矩阵 $D_0,C_0$，故 $X_D=D_0+sP_D$、$X_C=C_0+sP_C$。记

$$
G_0=\frac1N\sum_{i=1}^N[\lambda_i(C_0)-\lambda_i(D_0)]_+,\qquad
d_*=\min\{d\ge0:N[w(M^2)-w(M^2+d)]\ge r_*\}.
$$

本征值按升序排列，$r_*$ 是第四章在交汇尺度所需的净暴露。上面的凹性估计给出 $r_*\le N[w(M^2)-w(M^2+\overline d)]$，其中 $\overline d=N^{-1}\sum_i d_i$。因此 $\overline d\ge d_*$。对每个分量分别比较破缺前后的有序本征值。Hermitian 谱变分不等式给出 $\|\lambda(X_S)-\lambda(S_0)\|_2\le s\|P_S\|_F$，其中 $S$ 为 $D$ 或 $C$。取正部、求和并用 Cauchy–Schwarz，得到

$$
\overline d\le G_0+\frac{s}{\sqrt N}(\|P_D\|_F+\|P_C\|_F)
\le G_0+s p_0\sqrt{\frac{5}{12N}}.
$$

故 $G_0\ge[d_*-s p_0\sqrt{5/(12N)}]_+$，而 $\|C_0-D_0\|_F/\sqrt N\ge G_0$。只施加闭合门户预算 $p\le p_0$ 时，令 $\delta=\min\{p_0\sqrt{5/(12N)},d_*/s\}$，仍取 $P_D=-3\delta I/5$、$P_C=2\delta I/5$。取 $D_0=(M^2+3s\delta/5)I$、$C_0=D_0+(d_*-s\delta)I$，便有 $X_D=M^2I$、$X_C=(M^2+d_*)I$，两个破缺前下界同时取等。

在八份标量的参数下，$p<8\pi$ 允许的平均平方质量位移小于 $173862.494\,\mathrm{GeV}^2$。阶跃核给 $d_*=M^2[\exp(4\pi r_*/8)-1]$，有限动量核给 $d_*=M^2(R_*^2-1)$，其中 $R_*$ 由第四章的边界暴露方程确定。直接复算有限动量根时，对 $k>0$ 令 $c=1+4/k$，将积分中的 $1-2z$ 换作变量并分部积分，得到

$$
I(k)=c^{3/2}\log\frac{\sqrt c+1}{\sqrt c-1}-2c-\frac23,\qquad
W(\mu,m)=\frac{I(\mu^2/m^2)-I(M_Z^2/m^2)}{4\pi}.
$$

在 $\alpha_s(M_Z)=0.118$ 时，代入 $R=3025146700$ 和 $3025146800$，两端的 $8[W(\mu_*,M)-W(\mu_*,RM)]-r_*$ 分别为负和正。在 $\alpha_s(M_Z)=0.117$ 时，取 $R=2240800300$ 和 $2240800400$ 得到同样的符号顺序。用严格的接触酉性约束，中心输入要求 $G_0>8.2624\times10^{24}\,\mathrm{GeV}^2$（阶跃）或 $G_0>9.1515\times10^{24}\,\mathrm{GeV}^2$（有限动量）。两个门槛随 $\alpha_s(M_Z)$ 单调增加，故在 $[0.117,0.119]$ 全区间，可分别取严格下界 $4.7021\times10^{24}\,\mathrm{GeV}^2$ 和 $5.0211\times10^{24}\,\mathrm{GeV}^2$。

## 由有限背景的两粒子阈值读数恢复双枢纽门户相位 {#sec-ou-appa-portal-threshold-phases}

[第六章的五场门户](ch06-higgs-portals-and-electroweak-scale.md)用高频系数补足相位信息。取 $n\ge2$ 个中间场，令 $m=n+2$，$M(X)=D+XP$。固定正对角裸平方质量 $D=\operatorname{diag}(d_i)$、$P$ 的对角元和非零边的模长。每个中间场都连接枢纽 $a,b$，非对角边仅为这些连接。只要求各 $d_i$ 两两互异。任取 $2m-5$ 个不同的充分小的正背景，相应的质量谱和归一化一圈两粒子阈值读数确定全部相位格拉姆项。

记质量本征值为 $\lambda_i(X)$，按 $X\downarrow0$ 时的极限 $d_i$ 标记。正性与单重性在足够小的背景下保持。平方质量为 $u,v$ 的相空间因子在 $s_+=(\sqrt u+\sqrt v)^2$ 开始，低根为 $s_-=(\sqrt u-\sqrt v)^2$。将上阈值相同的无序对分组，从最低阈值依次处理。减去已经恢复的更低组，并把剩余密度乘 $s/\sqrt{s-s_+}$，在 $s_+$ 右侧得到 $\sum_j q_j\sqrt{s-s_{-,j}}$，其中 $q_j$ 是包含无序对重数的权重。若该组有 $k$ 对，读其零至 $k-1$ 阶右导数，并分别除以 $(1/2)(1/2-1)\cdots(1/2-r+1)$（$r=0$ 时为一）。所得是节点 $1/(s_+-s_{-,j})$ 上的范德蒙德系统，未知量为 $q_j\sqrt{s_+-s_{-,j}}$。同一 $s_+$ 下不同对的低根互异，因为两根合在一起确定无序质量对。解出后，非对角对的 $q_j$ 再除以二，得到 $W_{ij}=|\widetilde P_{ij}|^2$。

从每个背景的 $\lambda$ 和 $W$ 可读出特征多项式和混合矩

$$
T_{rs}(X)=\operatorname{tr}(M^r P M^s P)
=\sum_{i,j}\lambda_i^r\lambda_j^s W_{ij}.
$$

特征多项式的系数关于 $X$ 次数至多 $m$，$T_{rs}$ 次数至多 $r+s$。两者在零处的值与一阶导数均由固定数据给出。特征多项式的一阶项只取 $P$ 的对角元。$T_{rs}'(0)$ 中的每项含三个 $P$ 因子，而双枢纽图没有连接三个不同场的三角环，因此相位因子只来自一条边往返，贡献为边模长的平方。由于 $m\le2m-4$，零处的两项信息加上 $2m-5$ 个正背景值，可以插值恢复特征多项式及全部 $r+s\le2m-4$ 的混合矩。

在 $0\le r,s<m$ 的矩方阵里，只缺 $T_{m-1,m-2}=T_{m-2,m-1}$ 和 $T_{m-1,m-1}$。对 $d=2m-3,\,2m-2$ 依次使用

$$
\frac{1}{d+2}\partial_X^2\operatorname{tr} M^{d+2}
=\sum_{r+s=d}T_{rs}(X).
$$

左端由恢复的特征多项式确定。右端任何指数达到 $m$ 的项都可由 Cayley–Hamilton 降次，降低总次数。未降次的项在两个步骤中分别是 $2T_{m-1,m-2}$ 与 $T_{m-1,m-1}$。于是全矩方阵已知，并可在任意足够小的 $X>0$ 通过 $\lambda_i^r$ 的范德蒙德矩阵解回 $W$。

最后在 $X=0$ 对中间场的本征向量作一阶展开。对 $i\ne j$，有

$$
\begin{aligned}
\widetilde P_{ij}(X)
&=X\sum_{h=a,b} B_h P_{ih}P_{hj}+O(X^2),\\
B_h&=\frac1{d_i-d_h}+\frac1{d_j-d_h}.
\end{aligned}
$$

将两项已知平方模从 $\lim_{X\downarrow0}W_{ij}/X^2$ 中扣去，得到 $2B_aB_bg_{ij}$，其中 $g_{ij}=\Re(w_i\overline{w_j})$，$w_i=P_{ai}\overline{P_{bi}}$。由此已知所有 $B_aB_b\ne0$ 的条目。若某个 $B_h$ 为零，则 $d_i+d_j=2d_h$。把这些中点对按枢纽着色成图。每种颜色在一个场处至多出现一次。若有一圈，颜色必交替，连续两次关于两个不同枢纽的反射会将平方质量平移一个固定非零差。绕圈无法回到起点，故剩余边构成路径森林。

从已恢复的特征多项式取 $X^4$ 项。唯一含相位的排列由两个枢纽和两个中间场组成四环，两种取向合为 $-2g_{ij}\prod_{k\ne i,j}(z-d_k)$，乘积仅取其余中间场。扣去固定项和已经恢复的四环后，除以全部中间场因子 $\prod_k(z-d_k)$。所得有理函数的未知部分是 $-2\sum_{ij}g_{ij}/[(z-d_i)(z-d_j)]$，求和限于中点森林。对叶场 $i$ 取 $z=d_i$ 处留数，只剩唯一相邻边，得到 $-2g_{ij}/(d_i-d_j)$。逐次删叶便可恢复全部条目。对角元由 $|w_i|^2$ 给出。实格拉姆矩阵半正定且秩至多二时，可以实现复相位。相位构型由此确定到共同旋转和复共轭。

六场算例可取枢纽平方质量 $5,13$，中间场平方质量 $1,9,17,25$。裸阈值中有 $1+5=3+3$。三个中点对连成路径 $17,9,1,25$，其中路径顶点按平方质量标记。若所有边模长为一且 $|P_{ii}|\le2$，则最大行绝对值和至多六，故 $X=k/10000$（$1\le k\le7$）时各平方质量移动至多 $6X$，仍为正且互异。

**单背景辨识。** 若只需恢复相位格拉姆矩阵，任取一个充分小的正背景即可。小背景的范围只依赖固定的裸质量、对角斜率和边模长。将 $W_{ij}/X^2$ 作为非中点场对的读数。对于中点森林，仍用同一个背景下的特征多项式。记 $z_k=d_k+XP_{kk}$，以 $\chi_{\rm fixed}$ 表示行列式展开中由对角因子与换位组成的固定部分。每个含相位的置换只能经过两个枢纽各一次，且剩余中间场只贡献对角因子。因此有精确恒等式
$$
\frac{\det(zI-M)-\chi_{\rm fixed}(z)}{-2X^4\prod_k(z-z_k)}
=\sum_{i<j}\frac{g_{ij}}{(z-z_i)(z-z_j)}.
$$
取这条有理函数在中点森林每个非根顶点的留数，每个分支任取一个根。把全部非中点读数与这些留数组合起来。在 $X=0$ 的极限，读数是格拉姆非对角元的仿射函数。非中点行的系数为 $2B_aB_b\ne0$，扣去这些变量对留数的贡献后，中点行由逐叶消元可逆，每片树恰有一条留数行对应每条待求边。六场算例取 $25$ 为根时，极限线性部分的行列式绝对值为 $1/3110400$。

仅凭逐点极限无法排除两组很接近的相位。为控制所有相位，先把格拉姆非对角元当作盒子 $|g_{ij}|\le |w_i w_j|$ 中的独立变量。混合矩 $T_{rs}$ 可写成这些变量的多项式。把 $P_{ai}$ 重定相为正数后，每条闭步道所含的 $w_i$ 与 $\bar w_j$ 数目相等。配对后取实部，偶数个虚部因子可两两化为 $p_{ij}p_{kl}=g_{ik}g_{jl}-g_{il}g_{jk}$，其中 $p_{ij}=\operatorname{Im}(w_i\bar w_j)$。特征多项式也按上式延拓到此盒子，其在 $X=0$ 的根始终是互异的 $d_i$。因此对整个盒子，充分小的 $X$ 下各根都实解析。谱投影 $\Pi_i=\prod_{k\ne i}(M-\lambda_k I)/(\lambda_i-\lambda_k)$ 给出 $W_{ij}=\operatorname{tr}(\Pi_iP\Pi_jP)$，可由这些根和混合矩延拓。对非中点场对，在延拓的 $W_{ij}$ 中减去零处至二阶的泰勒式后除以 $X^2$，再加回已知的二阶仿射系数。所得函数与真实格拉姆矩阵上的 $W_{ij}/X^2$ 一致，并在 $X=0$ 解析。

用极限仿射映射的逆变换处理整组读数，得到映射 $g\mapsto g+R_X(g)$。解析性与盒子的紧致性给出 $\sup_g\|D R_X(g)\|\to0$。取上界小于 $1/2$，沿盒内线段积分可知，任意两组格拉姆项的距离至多为变换后读数距离的两倍。于是单个背景即可全局辨识，包含中点退化与阈值重合。在零背景，质量谱和全部阈值权重只给出固定的裸质量、斜率的平方与边模长，至少两个中间场的相对相位仍可变化。因此一个是所需正背景数的最小值。此误差界针对由质量和阈值提取并归一化后的读数。原始信号中，非中点权重的辨识使用 $X^2$ 尺度，特征多项式留数使用 $X^4$ 尺度。

**同质量、异斜率的中间场。** 允许多个中间场具有相同裸平方质量，假定每组同质量场的对角斜率 $s_i=P_{ii}$ 两两不同。两个枢纽的裸平方质量仍各异，且都异于中间场。若每对中间场都满足 $d_i+d_j\ne2d_a,2d_b$，任取一个充分小的正背景，质量谱和阈值权重仍能确定全部相位格拉姆项。

对裸平方质量为 $d$ 的一组中间场，设重数为 $r$。在特征多项式中代入 $z=d+Xt$ 并除以 $X^r$。行列式展开表明这是解析函数。在 $X=0$，它等于非零常数乘以 $\prod_{d_i=d}(t-s_i)$。含换位的项至少多一个 $X$，含相位的四环项至少多两个 $X$，所以该式在独立格拉姆变量的整个盒子上成立。由 $s_i$ 为单根及盒子的紧致性，质量分支在统一的小区间内解析，并有 $\lambda_i=d_i+Xs_i+O(X^2)$。正背景处各分支单重，阈值权重仍可逐组求出。

对同质量的一对 $i,j$，令 $C_{ij}=\sum_{h=a,b}P_{ih}P_{hj}/(d_i-d_h)$。从 $M(X)$ 的本征方程可见，本征向量在组外的首阶分量由裸质量差决定。组内先消去组外分量，再除以 $X$，所得首阶矩阵为 $\operatorname{diag}(s_i)+XC+O(X^2)$。于是本征向量 $u_i$ 在同组 $j$ 处的一阶系数为 $C_{ji}/(s_i-s_j)$。在 $\langle u_i,P u_j\rangle$ 中，组外分量贡献 $2XC_{ij}$，组内旋转贡献 $-XC_{ij}$。因此同质量场对在 $X$ 的一阶系数为 $C_{ij}$。异质量场对的一阶系数仍为 $\sum_h B_hP_{ih}P_{hj}$。在同质量场对中取 $B_h=1/(d_i-d_h)$，则两种情形的 $W_{ij}/X^2$ 极限均为已知平方项加 $2B_aB_bg_{ij}$。按照假设，每个乘子均非零。

谱投影公式中的根差分母现在可能在 $X=0$ 消失。但同组根差除以 $X$ 后趋于非零的斜率差，所以每个 $W_{ij}$ 都有表示 $N_{ij}(X,g)/X^k$，分子在格拉姆盒子上解析。这里 $k$ 可取 $i,j$ 各自所在组的重数之和减二。对真实格拉姆矩阵，$N_{ij}$ 在 $k+2$ 阶之前的泰勒系数皆为零，$k+2$ 阶是上面算出的仿射项。从分子减去到该阶的泰勒式，除以 $X^{k+2}$，再加回仿射项，即得归一化权重的解析延拓。其极限线性部分是可逆对角矩阵。与单背景辨识相同，在盒子上控制余项导数即可推出全局唯一性。

例如取枢纽平方质量 $2,11$、中间场平方质量 $5,5,8$，前两个中间场的斜率取 $-1,2$。边模长均为一，取 $w=(1,\mathrm i,(3+4\mathrm i)/5)$。三个归一化权重的极限依次为 $5/36,1/5,1/10$。两条裸质量为 $5$ 的分支虽然在零处重合，异斜率仍使它们在正背景可区分。

**同质量、同斜率的整组。** 若全部 $n\ge2$ 个中间场共用裸平方质量 $d$ 和斜率 $s$，固定边模长后，所有常背景质量谱和两粒子谱密度只保留一个相位量 $|\sum_i w_i|$。记 $L$ 为枢纽到中间场的 $2\times n$ 耦合块，$A=\sum_i|P_{ai}|^2$，$B=\sum_i|P_{bi}|^2$，$C=\sum_i w_i$。令 $z_0=z-d-Xs$、$z_h=z-d_h-XP_{hh}$。对中间块取舒尔补，得到
$$
\det(zI-M)=z_0^{n-2}
\left[(z_0z_a-X^2A)(z_0z_b-X^2B)-X^4|C|^2\right].
$$
任一非零背景的质量谱即可读出 $|C|^2$。若两个候选有相同的 $|C|$，先对枢纽重定相，使两个耦合块的行格拉姆矩阵 $LL^\ast$ 一致。把一个耦合块的两条行向量送到另一个块对应行向量的等距映射，可从行张成空间延拓到整个中间场空间。该酉变换保持共享的质量与斜率，连同枢纽重定相同时共轭 $M(X)$ 与 $P$。因此两粒子谱密度在所有正定背景上相同。这也覆盖了简并本征值，因为在固定质量对上求和的权重是谱投影迹。

例如四个中间场的边模长均取一，两组相位取 $(1,-1,\mathrm i,-\mathrm i)$ 和 $(1,-1,(3+4\mathrm i)/5,-(3+4\mathrm i)/5)$。两者的 $C$ 均为零，所以质量谱和阈值谱完全重合。第一组的四个跨对格拉姆项为零，第二组的相应项为 $\pm3/5$，两组格拉姆矩阵即使重排场也无法重合。

**多组中间场的质量谱辨识。** 将 $n$ 个中间场按相同的裸平方质量与斜率分成 $k$ 组。第 $i$ 组的重数为 $m_i$，记 $q_i=z-d_i-Xs_i$，$C_i=\sum_{j\in i}w_j$。假定齐次化的 $k$ 条直线 $z-s_iX-d_i t=0$ 无三条共点。则在任意 $\max(1,k-1)$ 个不同、非零且组对角值互异的背景处，单凭质量谱即可确定组相干量的实格拉姆矩阵 $G_{ij}=\Re(C_i\bar C_j)$。

第 $i$ 组的枢纽耦合块记为 $L_i$，其行格拉姆矩阵的对角元 $A_i,B_i$ 由边模长给出，非对角元是 $C_i$。对所有中间块取舒尔补，得到
$$
\frac{\det(zI-M)}{\prod_i q_i^{m_i}}
=\left(z_a-X^2\sum_i\frac{A_i}{q_i}\right)
 \left(z_b-X^2\sum_i\frac{B_i}{q_i}\right)
 -X^4\left(\sum_i\frac{C_i}{q_i}\right)\left(\sum_i\frac{\bar C_i}{q_i}\right).
$$
因此在任一样本背景，用固定部分减去归一化特征多项式，再除以 $X^4$。所得二阶极点的系数为 $G_{ii}$。再去掉这些二阶极点，并乘以 $\prod_iq_i$，得到
$$
F(z,X)=2\sum_{i<j}G_{ij}\prod_{\ell\ne i,j}q_\ell .
$$
这个二元多项式的总次数至多 $k-2$，故 $k\ge2$ 时，$k-1$ 个背景截面可逐个系数插值恢复 $F$。将 $F$ 齐次化至 $k-2$ 次并在第 $i,j$ 条齐次直线的交点取值。其他项都有一个零因子，剩余项的乘积非零，于是求得 $G_{ij}$。齐次交点也允许一对平行线，前提是第三条线未通过同一点。

同一实格拉姆矩阵给出的组相干量只差共同相位或整体复共轭。用枢纽相位和复共轭处理这两种自由度后，各组的行格拉姆矩阵一致。逐组用保持裸质量与斜率的酉矩阵，可同时匹配 $P$ 与 $M(X)$。所以这些质量谱也确定全部正定背景的两粒子谱密度。组内的标号格拉姆项仍可能有上一例所示的简并。

**谱直线共点时的线性核。** 当三条以上谱直线共点，上述质量谱映射对实对称非对角元的线性核可以逐个交点计算。若一个交点有 $r$ 条线通过，它贡献 $\binom{r-1}{2}$ 维。这个维数描述线性读数约束，物理相位还须满足格拉姆矩阵的半正定性及秩至多二。

选取仿射图，使所有交点有限，并让各谱直线具有互异的斜率 $\rho_i$。这可以通过避开有限个交点作为无穷远线，再避开有限个方向来实现。此时写齐次线性因子在该图中的表达式为 $a_i(u-\rho_i v-\eta_i)$。检验齐次多项式差 $\Delta F$ 是否为零，只需看它在每条谱直线的限制。如果全部限制为零，每个线性因子都整除 $\Delta F$，它们的乘积次数大于 $\deg \Delta F$。在第 $i$ 条线上，约去其余线性因子后，限制是关于 $v$ 的真分式，其极点对应本线上的交点。在任一交点 $p$，留数消失当且仅当
$$
\sum_{\substack{j\ne i\\p\in \ell_j}}
     \frac{\Delta G_{ij}}{a_i a_j(\rho_i-\rho_j)}=0 .
$$
商在交换 $i,j$ 时变号。每对直线只在一个交点出现，因而各交点给出独立的约束系统。在一个 $r$ 线交点，这些方程要求完整图上的反对称边流在每个顶点的净流量为零。固定生成树以外的各边后，树边可由逐叶平衡唯一补齐，最后一个顶点方程由总流量为零给出。自由度为 $\binom r2-(r-1)=\binom{r-1}{2}$。

取三个单位边模长的中间场，裸平方质量相同，斜率为 $0,1,2$。相位 $(1,\mathrm i,-1)$ 和 $(1,-1,1)$ 给出同一对角线及非对角差 $\Delta G_{12},\Delta G_{13},\Delta G_{23}=(-1,2,-1)$。因为 $-q_3+2q_2-q_1=0$，二者在全部背景上质量谱相同。若枢纽平方质量各异且不同于中间场质量，则同质量异斜率的结果仍可用单背景阈值权重区分这两组相位。

**由普通交点恢复秩二相位。** 谱直线存在共点时，质量谱仍可能确定物理格拉姆矩阵。删去 $G_{ii}=0$ 的组，其整行均为零。对剩余组建图，若第 $i,j$ 条线的交点只在这两条谱直线上，就连边 $ij$。多项式在该点直接给出 $G_{ij}$。若此图至少有三个顶点且是二顶点连通的，则对几乎所有相位，这些边和已知对角元已确定整个实格拉姆矩阵。

写 $C_i=|C_i|e^{\mathrm i\theta_i}$。一条已知边的归一读数是 $\cos(\theta_j-\theta_i)$。任何同读数的候选 $\phi$ 在每条有向边满足 $\phi_j-\phi_i\equiv\sigma_{ij}(\theta_j-\theta_i)\pmod{2\pi}$，其中 $\sigma_{ij}=\pm1$，反向边取同一符号。沿任一简单环求和。若环上符号不全相同，所得关系就是相位之间的非平凡整数线性同余，因为每个顶点的系数等于入边符号减去出边符号。有限图只有有限个这样的环与符号模式，可排除的相位集合测度为零。对其余相位，每个环的符号相同。二顶点连通图中任意两条边都同处一个简单环。可在两条边上各插入一个点，再用两条内部顶点不交的路径构造经过两个插入点的环。于是符号全局相同，连通性给出 $\phi_i\equiv\theta_i+\gamma$ 或 $\phi_i\equiv-\theta_i+\gamma$，两种情形的实格拉姆矩阵都相同。

例如五条谱直线恰有一处三线共点，其他交点均为普通交点。图含共点三线的每一条到两条外线的全部六条边，也含两条外线之间的边。其二顶点连通性保证对几乎所有相位，质量谱虽有一维线性核，仍能确定物理格拉姆矩阵。

**普通交点读数的误差界。** 在上述二顶点连通图上，设 $s=\min_{ij}|\sin(\theta_j-\theta_i)|>0$，$L$ 为最长简单环的边数。对每个简单环与每种非恒定符号，取有符号相位差之和到 $2\pi\mathbb Z$ 的距离，记这些距离的最小值为 $\gamma>0$。若候选相位的归一化边读数与真实读数相差至多 $\varepsilon\le\min(s^2/4,\gamma s/(4L))$，则任意场对的归一化格拉姆元之差至多为 $2(k-1)\varepsilon/s$，其中 $k$ 是删去零相干量后留下的组数。

在每条边的两个余弦值之间，反余弦导数的分母至少为 $s/\sqrt{2}$，因为 $1-u^2\ge s^2-2\varepsilon$。因此可选一个符号，使候选相位差与相应的有符号真实相位差模 $2\pi$ 相差至多 $2\varepsilon/s$。沿环累积的误差至多为 $2L\varepsilon/s\le\gamma/2$，所以每个环的符号仍须一致。由二顶点连通性，全图只能采用同一符号。任意两顶点之间取一条至多 $k-1$ 边的简单路径，相位误差沿路径相加，再用余弦的 Lipschitz 常数一，即得格拉姆误差界。这里的 $\varepsilon$ 是从谱多项式提取并归一化后的边读数误差。

**用秩约束减少背景数。** 谱直线无三线共点时，$G$ 的非对角项到 $F$ 的线性映射可逆。交点取值给单射，两个空间维数同为 $\binom{k}{2}$。若取 $k-2$ 个合格背景 $X_\nu$，且 $k\ge3$，则在这些背景上读数相同的两个候选具有相同的格拉姆对角元。它们的多项式差 $\Delta F$ 被 $J(X)=\prod_\nu(X-X_\nu)$ 整除。因为两者总次数至多 $k-2$，$\Delta F$ 只可能是 $J$ 的常数倍。设实对称零对角矩阵 $H$ 是 $J$ 的逆像。如果 $H$ 有至少三个正特征值或至少三个负特征值，所有物理场相位的格拉姆矩阵都可从这些背景唯一恢复。事实上，两个半正定秩至多二的矩阵之差，正负惯性指数各至多二。以正指数为例，差矩阵的任一正定子空间与被减前的矩阵核只能在零向量处相交，故维数不超过该矩阵的秩。

例如 $k=5$，取 $s_i=i$、$d_i=i^2$（$i=1,\ldots,5$），在背景 $X=1,2,3$ 读取质量谱。第 $i,j$ 条谱直线交于 $(z,X)=(-ij,-i-j)$，其余线性因子均非零。以 $J=(X-1)(X-2)(X-3)$ 在这些交点取值，无需观测相位即可求得 $\det H=115/1728$。所以 $H$ 满秩，五个组的格拉姆矩阵用三个质量谱即可确定。

这项惯性判据对所有可能的共同对角元是锐的。若某个非零读数核矩阵 $H$ 的正负惯性指数均至多二，取其谱分解的正负部分 $H=H_+-H_-$。二者半正定且各秩至多二。由于 $H$ 的对角元为零，两部分的对角元相同，却给出不同的实格拉姆矩阵和相同的采样质量谱。核矩阵的一行非零时，该行对应的共同对角元严格为正，因为半正定矩阵的零对角元会使整行消失。在每行均非零的例子中，每组只取一个中间场即可实现两候选，先令其中一个枢纽的边模长为一，再由共同对角元固定另一枢纽的边模长。例如取三组 $s_i=i$、$d_i=i^2$，只在 $X=1$ 采样。按场对 $12,13,23$ 排列，$J=X-1$ 的逆像为 $(1,-5/2,3/2)$。其行列式为 $-15/2$，迹为零，正负惯性指数为 $2,1$，所以该背景上的质量谱确有两组相位解。

**一般位置的背景数。** 当 $k\ge5$ 时，除去由非零多项式等式定义的例外，$k-2$ 个不同的正背景足以确定所有秩至多二的物理格拉姆矩阵。这里的一般位置指裸平方质量、斜率和采样背景联合变化。一个五阶子式非零就足以使歧义矩阵 $H$ 的秩大于四，从而满足惯性判据。

取抛物线布置 $d_i=s_i^2$，各 $s_i$ 互异且非零，记 $p(t)=\prod_\ell(t-s_\ell)$。直线 $i,j$ 交于 $(z,X)=(-s_is_j,-s_i-s_j)$。在此处每个其余因子等于 $-(s_\ell-s_i)(s_\ell-s_j)$，因此
$$
p'(s_i)H_{ij}p'(s_j)=\frac{(-1)^{k-1}}2(s_i-s_j)^2J(-s_i-s_j).
$$
这个对角合同也适用于零对角元。五组时，上面的五阶行列式已给出非零例子。对 $k\ge6$，让三个不同的正样本趋近零，其余样本趋向正无穷。将 $J$ 除以这些远样本的负值之积，逐系数趋于 $X^3$。忽略非零公因子后，在任意六个斜率上的极限矩阵由二元多项式 $(s-t)^2(s+t)^3$ 给出。按 $1,s,\ldots,s^5$ 展开，其反对角系数为 $1,1,-2,-2,1,1$。两侧的六阶范德蒙德矩阵可逆，所以该六阶子式在极限非零，有限且互异的背景也能使它非零。

对抛物线布置和 $k\ge6$，这个结论对任意 $k-2$ 个合格背景都成立。记 $E(s,t)=(s-t)^2J(-s-t)$。将 $E$ 在两个变量中分别对 $p$ 取余，得到次数各小于 $k$ 的多项式，取值矩阵保持不变。其系数矩阵与取值矩阵通过两侧的可逆范德蒙德矩阵相连。取余只会改动含 $s^k$ 或 $t^k$ 的纯幂项，因此两指数均在 $1,\ldots,k-1$ 时，系数在指数和大于 $k$ 处为零，在指数和等于 $k$ 处由最高齐次项决定。略去共同符号，$s^jt^{k-j}$ 的系数为
$$
\binom{k-2}{j}-2\binom{k-2}{j-1}+\binom{k-2}{j-2}
=\binom{k}{j}\frac{(k-2j)^2-k}{k(k-1)}.
$$
选取反对角系数非零的行与对应的列，按反序排这些列便得到对角元非零的三角矩阵。若 $k$ 不是平方数，子式阶数为 $k-1$。若 $k\ge6$ 是平方数，则 $k\ge9$，至多删去两个指标，阶数至少为 $k-3$。两种情形都使 $H$ 的秩大于四，且这个秩下界只用到了 $J$ 的首项。

**抛物线布置的六背景上界。** 同一布置中，只要 $k\ge8$，任意六个合格背景即可确定全部秩至多二的格拉姆矩阵。设有非零读数差 $\Delta F=J(X)R(z,X)$，其中 $J$ 为六次采样多项式，$R$ 的总次数至多 $d=k-8$。上式的交点合同仍成立，只需将 $J(-s-t)$ 换成 $J(-s-t)R(-st,-s-t)$。

给 $z$ 权重二、$X$ 权重一。设 $w$ 是 $R$ 的最高加权次数，$R_w$ 是相应齐次部分。合同取值多项式的最高齐次部分，略去常数，为
$$
(s-t)^2(s+t)^6R_w(-st,-s-t).
$$
它的总次数为 $D=8+w$。代入后非零，因为 $(st,s+t)$ 的取值包含开集。如果 $w\ge d$，$R_w$ 的每个单项式都被 $z^{w-d}$ 整除，因为 $2a+b=w$、$a+b\le d$ 蕴含 $a\ge w-d$。因此最高齐次部分中两个变量的指数都至少为 $D-k=w-d$，也都至多为 $k$。如果 $w<d$，则 $D<k$。

将该齐次部分中的 $t$ 置为一，所得非零多项式在 $s=-1$ 有至少六重根，因此至少有七个非零系数。这可直接应用笛卡尔符号法则于 $s\mapsto-s$ 后的多项式。对两个变量分别模 $p$ 取余时，指数等于 $k$ 的项降到更低总次数。在总次数 $D$ 上至多失去两项，即一个指数等于 $k$ 的两端项。因此系数矩阵在最高反对角线上留下至少五个非零项。保留对应的行与列，按反序排列列，得到非零三角子式。取值矩阵和 $H$ 因而都有至少五阶的秩，排除两组物理格拉姆矩阵之间的歧义。

**五个背景也足够。** 对 $k\ge7$ 可把上界降至任意五个合格背景。沿用上面的最高齐次部分，将采样因子改为 $(s+t)^5$，并取 $d=k-7$、$D=7+w$。只需证明最高齐次部分至少有七个非零系数。

令 $f(u)$ 为该部分在 $t=1$ 的取值。由于原二元式对称，$g(u)=f(-u)$ 满足 $g(u)=(-1)^Du^Dg(1/u)$。函数 $e^{-Dx}g(e^{2x})$ 在 $D$ 为偶数时是偶函数，故 $g$ 在 $1$ 的根重数至少为六，给出七个非零系数。若 $D$ 为奇数，非零系数成对出现。笛卡尔符号法则给出至少六项。假定恰为六项，记三对指数与中心的双倍距离为 $0<a<b<c$，它们均为奇数。取较大指数的三个系数为 $U,-V,W$，整体缩放可使 $U,V,W>0$。这是因为在 $x=0$ 的一、三阶项均消失，系数向量与 $(bc(c^2-b^2),-ac(c^2-a^2),ab(b^2-a^2))$ 成比例。

$(s-t)^2$ 给出 $g(-1)=0$。每对指数之和为奇数，系数互为相反数，因此该等式要求 $U,V,W$ 中有一个等于另外两个之和。由上述比值可得 $V>W$，且 $U+W-V=((b-a)U-(c-b)W)/b>0$，因为 $(b-a)U/((c-b)W)=c(c+b)/(a(a+b))>1$。唯一剩余可能是 $U=V+W$，代入比值得到 $c(c-b)=a(a+b)$，即 $c=a+b$，与三个距离均为奇数矛盾。故奇数情形至少有八项。两种情形在取余后都留下至少五个最高反对角系数，仍可用同一惯性判据。

恰有七组时，任意四个合格背景便足够。此时 $\Delta F/J$ 至多一次，因此非零的最高加权部分必与 $1$、$X$、$z$ 三者之一成比例。忽略共同常数，取值多项式的最高齐次部分相应为 $(s-t)^2(s+t)^4$、$(s-t)^2(s+t)^5$ 或 $st(s-t)^2(s+t)^4$。第一式的七个系数为 $1,2,-1,-4,-1,2,1$，第二式的八个系数为 $1,3,1,-5,-5,1,3,1$。前者总次数为六，取余后保留全部七项。第二式在取余时失去两个端点，保留六项。第三式是第一式的指数平移，取余也只失去两个端点，仍保留五项。因此每种情况下都存在至少五阶的非零子式。

任意一般位置的谱直线，其交点公式使 $H$ 的子式成为参数的有理函数。上述例子证明至少一个所需子式的分子是非零多项式。它的零集没有内点且测度为零。对抛物线布置的 $k\ge6$，该论证对任意固定的互异非零斜率都成立。因此样本也可从任意小的正区间选取，只需该区间内质量谱为正，并避开组对角值的交点。

**六组时的一般三背景设计。** 对六组，三个背景在联合参数的一般位置已经足够。要验证一般位置，只需找一个设计，其线性核中的每个非零复矩阵的秩都至少为五。因为读数差是三次采样多项式 $J$ 与一次齐次式的乘积，秩下降条件由该三维核的齐次五阶子式给出。对允许的设计参数，这些方程在射影系数空间中的公共零点构成闭代数条件。射影投影保持闭性，因此一个无解的设计便证明例外集是适当的闭代数子集。

取 $s_i=i$、$d_i=i^2$（$1\le i\le6$），取样背景 $1,2,3$。若余项所含 $z$ 的系数为零，其最高加权部分与 $1$ 或 $X$ 成比例。前一种在取余后保留 $(s-t)^2(s+t)^3$ 的六个反对角项。后一种保留 $(s-t)^2(s+t)^4$ 的五个内部反对角项。若 $z$ 的系数非零，可归一化并改写两个自由参数为 $b,c$。合同后的核矩阵为
$$
H'_{ij}=(i-j)^2\prod_{\nu=1}^{3}(i+j+\nu)\bigl(ij+b(i+j)+c\bigr).
$$
对称性把五阶子式化为二十一项，即按各自删去的行 $i$ 和列 $j$ 取 $i\le j$。在 $\mathbb{Q}[b,c]$ 中，这二十一项生成的理想的约化 Gröbner 基是 $\{1\}$。因此没有共同复零点，三个背景在这个设计上给出秩至少五，继而在一般位置也如此。

上面的抛物线见证也把一般位置的背景数降为常数。对 $k=7$ 取四个合格背景，对 $k\ge8$ 取五个。若线性核含非零秩至多四的复矩阵，$\Delta F=JR$ 的余项系数便在射影空间中成为全部五阶子式的公共零点。像六组情形一样，射影投影给出闭代数例外集。为了把抛物线论证用于复系数，可用导数代替符号法则。有 $N$ 个非零单项式的多项式在非零点的根重数小于 $N$，因为前 $N$ 项导数对系数给出可逆的降阶幂范德蒙德系统。奇次六项情形的一、三阶方程的复零空间仍由同一个实向量张成，可以缩放到实系数。其余秩论证保持有效。它们分别排除公共零点，因此这些背景数对裸平方质量、斜率和背景联合处于一般位置的模型成立。

**五组时两个背景的普适障碍。** 五条谱直线无三线共点时，任取两个合格背景，均有两组不同的秩至多二格拉姆矩阵在这两个背景给出相同质量谱。两候选可共用严格为正的格拉姆对角元，每个质量组只需一个中间场。这里的障碍针对要求覆盖所有边模长的保证。

将多项式齐次化。两个背景留下的核恰由 $\Delta F=(X-X_1t)(X-X_2t)L(z,X,t)$ 给出，其中 $L$ 是任意齐次一次式。若对应核矩阵 $H$ 的第 $i$ 行为零，则交点求值要求 $L$ 在谱直线 $i$ 上的四个交点均为零。两个采样因子在这些交点均非零。对有限交点，这是样本互异组对角值的条件。对无穷远处的交点，$X\ne0$，因为在 $X=t=0$ 时谱线方程还要求 $z=0$。故第 $i$ 行为零当且仅当 $L$ 与该谱线因子成比例。

在三维核的单位球面上，去掉这些一维子空间切出的有限个点。其余部分仍路径连通，且没有零行。任取一点 $H_0$，沿此球面从 $H_0$ 连续走到 $-H_0$。若路径上每个矩阵都至少有三个正或至少三个负特征值，这两个互斥的开条件就会把路径分成两个非空开集。这里互斥性来自矩阵只有五阶，非空性来自两端互为负号。因此路径上存在正负惯性指数均至多二的非零矩阵。用它的谱正负部分构造两候选，五个共同对角元全为正。结合一般位置的三背景充分性，五组时要求对所有边模长都有效的最少背景数为三。

## 近极小截止测度的四点证书 {#sec-ou-appa-cutoff-contact}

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

## 秩一 CKM 端点的共同酉对齐 {#sec-ou-appa-ckm-common-alignment}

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

## A.3.1 维数十八的单右味圆权分解 {#sec-ou-appa-ch09-flavor-weights}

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

## A.3.2 四阶接触读数的相位矩证书 {#sec-ou-appa-baryon-moment-certificate}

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

若只关心必须跨过的最长弦，一个质量再小的原子也能决定答案。令 $W_\infty$ 为所有耦合中弦长本质上确界的最小值，记 $z_\pm=e^{\pm i\theta}$、$R=\sqrt{2+2c}$。在每个指定的正缺额 $0<\Delta\le L=c^2+c-1+3/64$ 处，$W_\infty(\mu,\mu_0)$ 的最大值都是 $R$。零缺额处只有端点律，距离为零。

以两根为中心的闭弦球取半径 $R$。两球各自遗漏的开弧分别为 $(\pi,\pi+2\theta)$ 与 $(\pi-2\theta,\pi)$，故每个相位至少能到达一根。要给每根恰送去一半质量，还须控制两段开弧各自的质量。令 $a=\operatorname{Re}U$，取
$$
g=1-a-(1-\operatorname{Re}(U^4))/16
  =(1-a)^2((a+1)^2+1)/2.
$$
处处有 $g\ge0$，而在两段开弧上 $a<-\cos(2\theta)$，故 $g>2c^2-1/8$。若任一弧的质量超过一半，就有 $E[g]>c^2-1/16$。由四阶矩算得 $E[g]=1-c+\Delta-7/64$，这将推出 $\Delta>L$。因此在给定范围内，可将每段开弧的质量送到唯一可达的根，再按两根的剩余容量分配交集中的质量，即使交集中只有一个原子也可拆分。

要在指定缺额处达到这个半径，取 $\nu$ 在 $-1$ 处的质量为 $1/8$，在 $e^{\pm3\pi i/4}$ 处各为 $7/16$。其四阶矩为 $1/8-7/8=-3/4$，缺额为 $D=c+(2+7\sqrt2)/16>L$。将 $\nu$ 按权重 $\Delta/D$ 混入端点律，便精确得到缺额 $\Delta$。每个耦合都须把 $-1$ 处的正质量沿长度为 $R$ 的弦送走。[极值计算](https://github.com/the-omega-institute/trureturing-books/issues/3346#issuecomment-7258678362)

若把质量集中在开弧内的一个相位上，何时会挤满唯一可达的根？固定 $u_*=e^{3\pi i/4}$。当这里的质量至少为一半时，取走一半总质量，余下部分归一化为 $V$，便有 $E[V^4]=-1/2$。由前面的半角界，$\operatorname{Re}E[V]\le\sqrt3/2$。等号要求 $V$ 只取 $e^{\pm i\pi/6}$，而四阶矩的虚部为零又要求两者等重。因此最小缺额为 $D_*=c-(\sqrt3-\sqrt2)/4$，唯一取到它的分布 $\mu_*$ 在 $u_*$ 处有一半质量，在另外两点各有四分之一。将 $u_*$ 送到 $z_+$，另外两点送到 $z_-$，三条弦都短于 $R$。

只需把极少的额外质量压到 $u_*$，瓶颈就会跳变。取 $\eta$ 在 $u_*$ 处的质量为 $3/4$，在 $e^{\pm i\pi/8}$ 处各为 $1/8$。后两点的四次幂为 $\pm i$，故 $\eta$ 的四阶矩仍为 $-3/4$。混合律 $(1-t)\mu_*+t\eta$ 在 $0<t\le1$ 时至少须从 $u_*$ 向 $z_-$ 送去 $t/4$ 的质量。该弦所对的圆心角为 $3\pi/4+\theta$，介于 $\pi-\theta$ 与 $\pi$ 之间，弦长超过 $R$。当 $t$ 趋于零时，缺额从上方趋于 $D_*$。因此 $D_*$ 是固定相位占严格多数时取不到的下确界；每个大于 $D_*$ 的缺额预算都允许半径失效。[固定相位的极值与输运方案](https://github.com/the-omega-institute/trureturing-books/issues/3346#issuecomment-7259316285)

移动多数相位可以进一步降低缺额。取 $a=(-3+4i)/5$，在此放置质量 $p=51/100$。其余质量的归一化四阶矩必须为

$$
w=u+iv=\frac{-3/4-pa^4}{1-p}=\frac{-19998-17136i}{30625},
\qquad |w|^2=\frac{44388}{60025}<1.
$$

令 $\phi=\arccos(u)/4$，把余量按比例 $(1\pm v/\sin(4\phi))/2$ 分到 $e^{\pm i\phi}$。两权重均为正，两个四次幂的加权平均恰为 $w$。由于 $u>8(5/6)^4-8(5/6)^2+1$，且 $8x^4-8x^2+1$ 在 $[1/\sqrt2,1]$ 上严格递增，故 $\cos\phi>5/6$。三原子的实部均值超过 $-3p/5+(1-p)5/6=307/3000>(\sqrt3-\sqrt2)/4$。

记 $z_\pm=e^{\pm i\theta}$、$c=\cos\theta$、$s=\sin\theta$、$R=\sqrt{2+2c}$。由于 $z_+$ 的容量只有 $1/2$，任何耦合都必须把 $a$ 处至少 $1/100$ 的质量送到 $z_-$。把 $a$ 处的一半总质量送到 $z_+$，其余全部送到 $z_-$。由 $\theta>\pi/6$ 得 $2s>c$，故该方案给出

$$
W_\infty^2=|a-z_-|^2=2+\frac{6c+8s}{5}>2+2c=R^2.
$$

另外两个余量原子到 $z_-$ 的弦长都小于 $\sqrt2$，所以这正是所示耦合的精确瓶颈。它的缺额 $\Delta_m$ 满足

$$
\Delta_m<c-\frac{307}{3000}<D_*.
$$

令 $F$ 为所有满足 $\mathbb E[U^4]=-3/4$ 且使半径失效的余量分布之缺额下确界。半径失效等价于两个排除开弧之一的质量大于一半。在任一开弧的闭包上令 $x=\operatorname{Re}U$。多项式

$$
g=1-x-\frac{1-\operatorname{Re}(U^4)}{16}
  =1-x+\frac{x^4-x^2}{2}
$$

在 $[-1,-\cos(2\theta)]$ 上递减，故其最小值为

$$
g_{\min}=2c^2-\frac{7}{128},
$$

因为端点处 $\operatorname{Re}(U^4)=\cos(8\theta)=1/8$。由于处处 $g\ge0$，且

$$
\mathbb E[g]=1-c+\Delta-\frac{7}{64},
$$

每个失效分布都满足

$$
\Delta>L+\frac{9}{256},
\qquad
L=c^2+c-1+\frac{3}{64}.
$$

若某个失效分布在排除开弧上的质量为 $m>1/2$，将它与缺额为零的端点分布混合。只要失效分量的权重从 $1/(2m)$ 的上方趋近，混合分布仍然失效，而缺额趋近于 $\Delta/(2m)<\Delta$。因此下确界 $F$ 本身是安全预算。对前述三点分布作此稀释，可得 $F\le(50/51)\Delta_m$。

固定 $a=(-3+4i)/5$ 后，怎样在保持四阶矩的同时提高实部均值？记 $m_4=-3/4$，从 $a$ 处移去质量 $p\ge1/2$，余下分布归一化后的四阶矩为 $w=u+iv=(m_4-pa^4)/(1-p)$。由 $a^4=(-527+336i)/625$，展开 $|m_4-pa^4|^2\le(1-p)^2$ 并消去二次项，得到 $p\le P=4375/7352$。令 $f(t)=\cos(\arccos(t)/4)$。上述半角界给出实部均值的最大值

$$
M(p)=-3p/5+(1-p)f(u).
$$

事实上，$f$ 严格凹。等号要求余下相位的四次幂实部恒为 $u$，且相位取实部最大的根 $e^{\pm i\phi}$，其中 $\phi=\arccos(u)/4$。虚部条件唯一确定两根的权重比例为 $(1\pm v/\sqrt{1-u^2})/2$。在 $1/2\le p\le P$ 上有 $v<0$ 且 $|w|\le1$，故这些权重总有定义且非负，在 $P$ 处正角根的权重恰为零。这也证明整个区间可行。把 $a$ 处的部分质量移至 $-ia$，四阶矩不变，每移动单位质量，实部均值增加 $7/5$，故 $M$ 严格递减。

于是，$a$ 处质量严格过半时缺额的下确界为 $D_a=c+3/10-f(-821/1250)/2$，仅在质量降至一半的极限达到。此时可将 $a$ 送往 $z_+$、余下两点送往 $z_-$，三条弦均短于 $R$。稀释后的三点见证含有目标相位，其四次幂实部为 $-3/4\ne-821/1250$，故由唯一性得 $D_a<(50/51)\Delta_m$。

改变多数相位还可严格改进此界。取 $b=x+iy=(-1121+1560i)/1921$，质量取 $p=501/1000$。在余矩公式中以 $b$ 代 $a$，直接代入得 $|w|<1$。记 $T(t)=8t^4-8t^2+1$，则 $T(832/1000)<u$ 且 $T(841/1000)>-821/1250$。由 $T$ 在主根区间的单调性，新分布的实部均值超过 $121/1000$，而 $M(1/2)$ 低于此值。又因 $(1+x)/y<1/\sqrt3<\tan\theta$，从 $b$ 到 $z_-$ 的弦长超过 $R$，且至少有 $1/1000$ 的质量必须走这条弦。因此有

$$
L+\frac{9}{256}\le F<D_a<\frac{50}{51}\Delta_m
<\Delta_m<c-\frac{307}{3000}<D_*.
$$

$F$ 的精确值、逼近它的分布、联合输运以及物理电流匹配仍是开放问题。[计算与输运方案](https://github.com/the-omega-institute/trureturing-books/issues/3346#issuecomment-7262784520)

## 双层泡预选四点的代价下界 {#sec-ou-appa-bubble-four-point}

沿用第 6.1 节的双层泡读数。对于每个见证质量 $a$，令 $q=z(1-z)$，三核 $L,M,H$ 的通式是 $K(P)=\int_0^1\log(m+kz+Pq)\,dz$，$(m,k)$ 依次为 $(a,0),(a,2-2a),(2-a,0)$。动量无关的核常数并入共同偏置。归一化交错余子式权 $w$ 消去 $1,L,M$，其符号为 $s=(-1,1,-1,1)$，且 $\|w\|_1=w\cdot s=1$。于是等幅插值方程 $E=H-c_0-c_1L-c_2M=sd$ 的幅度为 $d=d_Q=wH$。$M'/L'$ 严格递增，三点干扰列可逆。任意这样的残差导数在正动量平方上至多有两个不同零点，故 $wH$ 不为零，且在有序节点域内与下表的正参考幅度同号。三个以下或恰三个互异点可用干扰列插值重列，重层模方不可单独识别。 四点上的锐放大率是 $1/d$。线性估计 $wY/d$ 达到上界，沿残差所定的系数方向对严格正模方组取两侧微扰，在充分小的逐点噪声下可使两组回复相同，得到同一下界。两内点之间及其两侧的三段各有一点的残差斜率依次为正、负、正。这用尽两个导数零点，故外点移到窗端时，相应的带号残差值只增不减。在新四点用新交错权对同一残差取平均，得到新幅度至少为旧幅度。这个移动可同时用于两个见证质量。 [第 6.1 节的读数模型](ch06-higgs-portals-and-electroweak-scale.md#sec-ou-ch06-s01) · [谱比较与零点界](https://github.com/the-omega-institute/trureturing-books/issues/2649#issuecomment-7244637549)

质量在第四条回复后才披露时，令 $K_m$ 为两条内线的平方质量均为 $m$ 的泡核，并以 $X=K_1(P)$ 为坐标。对 $m>n$，同层谱密度 $G_m=\sqrt{1-4m/s}$（阈下为零）的比 $G_m/G_n$ 在重阈以上严格增加。对 $K_m'/K_n'$ 求导，得到密度比与 $-2/(s+P)$ 的正协方差。于是轻列关于 $X$ 严格凹，重列严格凸。若前三次查询有重复，先补足三个互异点。在三点取两级差商，记各列差商为 $A_i,D_i$。拟合 $X$ 须解 $\sum_i x_i A_i=1$、$\sum_i x_iD_i=0$。取 $x_M=0$ 时，$x_L=D_H/(A_LD_H-A_HD_L)>0$、$x_H=-D_L/(A_LD_H-A_HD_L)>0$。中值定理给出固定质量下与点距无关的正下界，因此可以加入统一的小正 $x_M$，截距由第一点恢复。对四点等幅残差，可在其三个内零点以 $1,L,M$ 插值 $H$。取 $Z=L(P)$，则 $M_Z''=(M'/L')'/L'$。令 $r=1-a$、$u=1/s$，在混合谱阈值以上，混轻密度比平方为 $(1-4u+4r^2u^2)/(1-4au)$，对 $u$ 求导所得分子为 $-4r(1-2ru+4aru^2)<0$，因为 $u\le1/2$。阈下该比为零，故上述协方差严格为正。在固定质量的闭窗上，$M_Z''$ 有正下界。二阶差商统一控制 $M$ 的拟合系数，再以一阶差商及点值控制另两项。重复节点可补足三点采用同一插值界。残差斜率的一致界使 $d_Q$ 关于节点连续。由排序点表的紧性，任何低于预选极小极大值的因子都可在有限个见证质量上排除。先用同一个足够大的 $T>0$，在各查询点回复无噪声值 $TK_1(P_i)$，以确定第四点，再选见证质量拟合前三条，给出中心模型及第四条回复。沿该质量的四点残差方向作双侧扰动，使两个模型共享四条回复和同一质量。若相对下界取 $A$，沿残差方向取步长 $A\sigma/d_*(a)$。该质量满足 $A d_Q<d_*(a)$，逐点误差小于 $\sigma$，事先放大的中心保证模方仍为正。这一步使用模方无上界，适用于任意 $\sigma>0$。 [端点差的上链运算](https://github.com/the-omega-institute/trureturing-books/blob/4870ef54f5e9b119ef1a67305bfe3ee7278b3cba/books/omega-math/zh/ch09-telescoping-stokes-and-arc-manifold.md#thm-ch09-chain-telescope-and-nilpotency)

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

### 未知共同动量尺度的两个检验读数 {#sec-ou-appa-bubble-gain-six}

沿用第 6.1 节零背景、精确平方质量 $(1-r,1+r)$、固定局部减除和共同加性偏置的模型。实际动量平方为 $e^hP$。将积分 $\int_0^1\log(1+Pz(1-z)/m)\,dz$ 对 $m=1-r,1+r(2z-1),1+r$ 的取值记为 $L,M,H$。令 $t=r^2$、$B=(L-H)/(2r)$、$T=(L+H-2M)/t$。对反射 $z\mapsto1-z$ 配对后，$M,B,T$ 关于 $t,h$ 在零点附近解析。四个拟合点为 $(1.1,1.4,2.4,2.9)$，两个检验点依次为 $(2,2.7)$。记四列 $(1,M,B,T)$ 的矩阵为 $A(t,h)$，坐标为 $\theta=(\beta,S,b,tV)$，其中 $S=x_L+x_M+x_H$、$b=r(x_L-x_H)$、$V=(x_L+x_H)/2$，故 $x_H=V-b/(2r)$。令 $\ell_{t,h}$ 从两条检验读数中减去用前四行得到的插值预测。

记 $q=z(1-z)$、$E=P\partial_P$、$I=\int_0^1(1+Pq)^{-1}dz$、$J_j=\int_0^1(1+Pq)^{-j}dz$。下标 $0,1$ 表示 $t$ 的常数项与一次项。展开减除对数得 $EM_0=B_0=1-I$、$B_1=(1-J_3)/3$、$T_0=4I'+2/3$、$M_1=(I-1)/P+1/6$。最后一式用 $\partial_\tau[\tau/(1+Pq)]$ 在 $\tau=2z-1\in[0,1]$ 上积分化简。写 $W_0=EB_0=-PI'$、$D_0=EM_1-B_1$、$Z_0=ET_0=4PI''$。令 $\xi=P/(P+4)$、$F=\sum_{n\ge0}\xi^n/(2n+1)$、$c=1+P/4$。换元与分部积分给出 $I=(1-\xi)F$、$M_0=2(F-1)$。同样在 $\tau\in[0,1]$ 上积分 $\partial_\tau[\tau/(1+Pq)^j]$，得到 $J_2=(1+I)/(2c)$、$J_3=(1+3J_2)/(4c)$。从级数求导得 $PI'(P+4)=2-(P+2)I$、$PI''(P+4)=-I-(3P+6)I'$。代入便有 $6D_0+Z_0=-4B_0+3T_0-4W_0$。

令 $W,D,Z$ 为 $\ell_{0,0}$ 分别作用于 $W_0,D_0,Z_0$ 的两维向量。它们满足 $6D+Z=-4W$。有理证书给出四行拟合矩阵行列式在 $(-2.99062,-2.99060)\times10^{-7}$ 内，且 $d=\det(W,D)\in(1.76840,1.76843)\times10^{-14}$。在每个点取 $F$ 的头四十项作下界，加 $\xi^{40}/[81(1-\xi)]$ 作上界。每行对自己的 $F$ 仿射。枚举 $(1,M_0,B_0,T_0)$ 的四行角点夹定分母，枚举加上 $W_0,D_0$ 两列的六行角点夹定分子，二者相除即得 $d$。将各读数行减去同一参考行也可直接消去偏置，误差仍在原读数上度量。

比较两套数据 $Y=A(t,h)\theta$ 与 $Y'=A(t,h')\theta'$，设 $s=h'-h$、$\epsilon=\|Y-Y'\|_\infty$。四行矩阵的可逆性延拓到原点附近，故 $\ell_{t,h'}$ 有界。设 $R=\ell_{t,h'}(Y-Y')$。对 $s\ne0$ 在 $h'$ 展开两套比例的差商，利用 $\ell_{t,h'}A(t,h')=0$ 及 $EM-B=tD_0+O(t^2)$。若两比例均为 $O(t)$，一阶导数组合在 $M,B,T$ 三列依次给出 $tD+O(t^2),W+O(t),Z+O(t)$，二阶的 $M$ 列给出 $W+O(t)$。常数列导数为零。因 $|b|\le rS$、$0\le V\le S/2$，有

$$
\begin{aligned}
 R/s&=-bW-t(SD+VZ)+sSW/2+O(t^{3/2}S),\\
 \det(W,R)/s&=-t(S-6V)d+O(t^{3/2}S).
\end{aligned}
$$

当 $|S-6V|\ge\gamma S>0$ 且 $r$ 充分小时，左式的行列式除以 $|s|$ 的绝对值至少为 $\gamma dtS/2$，而 $|\det(W,R)|=O(\epsilon)$。故 $|s|=O(\epsilon/(Sr^2))$。用 $h'$ 对 $Y$ 的头四点重拟合时，坐标位移为 $-sS e_b+O(|s|rS)$，其中 $e_b$ 是 $b$ 坐标的单位向量。这同样来自 $EM=B+O(t)$。改用 $Y'$ 再给坐标增加 $O(\epsilon)$，还原 $x_H$ 后误差为 $O(|s|S/r+\epsilon/r^2)=O(\epsilon/r^3)$。精确读数使 $s=0$，四点矩阵随即恢复所有坐标。

取 $h=0$ 和 $(x_L,x_M,x_H)=(2,2,2)$ 作基线。首个残差的 $R_1/s$ 解析延拓为 $-t(6D_1+2Z_1)+3sW_1+O((t+|s|)^2)$。在四行分母上增加 $P=2$ 行、末列分别加 $W_0,D_0,Z_0$，用同一有理尾界算出 $W_1\in(1.42058,1.42060)\times10^{-7}$，比例系数 $\kappa=(6D_1+2Z_1)/(3W_1)\in(-80.5300,-80.5298)$。隐函数定理给出五点相同的第二支 $s=\kappa t+O(t^2)$。此时 $b=0$ 的参考组使四行坐标位移的余项降为 $O(t|s|)$，两组解的重层模方之差为 $3\kappa r+O(r^2)$，所有模方趋于二。由行列式式子与 $R_1=0$ 得 $R_2/r^4\to6\kappa d/W_1\in(-6.015,-6.014)\times10^{-5}$。因此六点读数的差为 $r^4$ 级，比例差和重层模方之差分别为 $r^2$ 级与 $r$ 级，例如在固定尺度窗 $|h|,|h^\prime|\le81r^2$ 中，两个逆误差阶均为尖锐的。在 $S=6V>0$ 时行列式首项消失，更高阶的识别仍待确定。若 $S=V=0$，三个非负模方均为零，常数读数与动量尺度无关。

## 有限动量读数的共同重质量证书 {#sec-ou-appa-common-heavy-masses}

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

**固定两个接触项时的五点锐界（手工推导）。** 轻极点、留数、裸归一化与两项接触均已固定时，四档响应确定 $\nu=\Sigma/D$ 的零至四次矩矩阵。四个 $D(t)/(t+x)$ 张成三次以下多项式，首一的 $D$ 补足四次项。写 $u=t-8$。对 $u\,d\nu$ 的内积，将乘法 $u$ 的二次型压缩到两分量一次以下多项式的商空间，记所得算子为 $T$，$E$ 把源向量送到常值多项式。该空间至多四维，非零时 $T$ 正定。由 $TEz=uz$，$E^*T^kE$ 保住 $d\nu$ 的一至四次矩（$0\le k\le3$）。在每个特征值 $u_j>0$ 置权 $E^*\Pi_jE/u_j$，再在阈值 $u=0$ 补足零次矩。余权 $M_0-E^*T^{-1}E$ 半正定，因为对任意一次以下向量多项式 $p$ 有 $\int(z-up)^*d\nu(z-up)\ge0$，对 $p$ 取最优即得。商空间为零时，仅需阈值一点。

五点见证取 $u=1,\ldots,5$ 和向量 $v=(1,u^2)^{\mathsf T}$，在每点放等比例的秩一权 $vv^*$。任一拟合的二次向量多项式 $(-u^2,1)^{\mathsf T}$ 具有零积分平方范数，故拟合测度也写成 $vv^*d\mu$。三个矩阵元依次确定标量矩的零至四、二至六和四至八阶。单位标量权的五阶 Hankel 行列式等于 Vandermonde 行列式的平方 $82944$，因此至少需要五个节点。把重权整体缩小，再把裸归一化的正定余量分给两个固定轻极点，即得归一化见证。 [压缩、阈值余权与五点有理见证](https://github.com/the-omega-institute/trureturing-books/issues/3102#issuecomment-7252679033)

四档读数有误差时，也可排除四个共同重质量。仍固定轻谱、两接触和完整裸归一化。取 $P=(e_1,ue_1,u^2e_1,ue_2,u^2e_2)$、$q=(-u^2,1)^{\mathsf T}$，由零至四次矩计算 $G=\int P^*d\nu\,P$ 与 $S=\int q^*d\nu\,q$。若只有四个或更少的节点，存在单位 $z$ 在每个节点满足 $(1,u^2)Pz=0$，于是 $Pz$ 与 $q$ 共线。由 $\|P\|^2\le(3/2)\|q\|^2$ 得 $\lambda_{\min}(G)\le3S/2$，允许每点的矩阵权满秩。对实测四档完整厄米读数同样线性反演 $G,S$。在 $x=0,1,2,4$ 与 $u=t-8$ 的本节单位下，任一四节点模型的最大单档算子范数误差至少为 $\max(0,\lambda_{\min}(G)-3S/2)/(11\cdot6063)$（手工推导）。五点有理见证给出的这一误差下界严格为正。 [逆矩系数与有理误差下界](https://github.com/the-omega-institute/trureturing-books/issues/3102#issuecomment-7253002488)

上面的五点见证是两源四档的特例。固定所有接触、轻谱及完整裸归一化，在互不相同的非负动量处读取完整厄米响应，允许 $t\ge a>0$ 上任意有限半正定重谱。设已知重裸余量 $R$ 的秩为 $r>0$。固定 $R$ 后，$2k$ 档数据最坏恰需 $kr+1$ 个不同的有限重质量平方，$2k-1$ 档恰需 $\min(kr,(k-1)r+2)$ 个（手工推导）。若 $R=0$，没有重谱。每个重权均消去 $\ker R$，所以只需在 $\operatorname{ran}R$ 上求积。偶数档用阈值和内部谱点，奇数档可再用一个有限端点。偶数档和秩一的奇数档以幂向量的格拉姆秩给出下界。多源奇数档先由若干对角测度锁定一组节点，再用格拉姆估计迫使最后一源在这组节点之外贡献其余节点。 [偶数档证明](https://github.com/the-omega-institute/trureturing-books/issues/3102#issuecomment-7252897365) · [奇数档证明](https://github.com/the-omega-institute/trureturing-books/issues/3102#issuecomment-7252785986)

如何在有限精度下排除至多 $kr$ 个共同节点？沿用上述固定的轻谱、接触和重裸余量 $R$，在 $\operatorname{ran}R$ 中选正交归一基。设 $k\ge1$，以同一质量平方单位表示质量平方 $t$ 与动量平方 $x$。令 $u=t-a$、$D(t)=\prod_x(t+x)$、$d\nu=d\Sigma/D(t)$，从 $2k$ 个读数各自扣除已知轻谱与接触，得到重响应 $F_x$。部分分式给出

$$
M_j=\int u^j d\nu=\mathbf1_{j=2k}R+\sum_x\frac{(-x-a)^j}{D'(-x)}F_x,\qquad 0\le j\le 2k.
$$

令 $L=\max_{0\le j\le 2k}\sum_x|(-x-a)^j/D'(-x)|$。若每档厄米读数的算子范数误差至多为 $\delta$，则每个反演矩的误差至多为 $L\delta$。

取 $n=kr+1$。矩阵 $P$ 的列依次为 $u^d e_i$（先按 $0\le i<r$，再按 $0\le d<k$ 排序）及 $u^ke_{r-1}$。令 $q_i=e_{i+1}-u^ke_i$，由上述矩构造 $G=\int P^*d\nu\,P$ 与 $S=\sum_{i=0}^{r-2}\int q_i^*d\nu\,q_i$。当 $r\ge2$，至多 $kr$ 个节点的任何半正定谱满足 $\lambda_{\min}(G)\le CS$，其中 $C=(k+1)/(2[1-\cos(\pi/r)])$。每个节点给次数至多为 $kr$ 的多项式施加一个零点条件。由此可取一个共同的单位系数向量 $z$，使 $Pz$ 在每个节点都可用 $q_i$ 展开，且展开系数的平方和至多为 $C$。对各节点的半正定权求和即得该式。秩一时取 $C=S=0$，结论由标量格拉姆秩给出。

将实测数据直接代入线性反演，保留可能出现的负特征值。逐矩误差给出 $\|\Delta G\|\le nL\delta$ 与 $|\Delta S|\le4(r-1)L\delta$。因此任一至多 $kr$ 节点模型与观测的最大单档算子范数距离至少为

$$
\frac{\max(0,\lambda_{\min}(G_{\rm obs})-CS_{\rm obs})}{[n+4C(r-1)]L}.
$$

若 $r=0$，直接与零重响应比较。多源情形也可从头采用有理上界 $C_0=(k+1)r^2/4$。在 $u=1,\ldots,n$ 取秩一权 $vv^*$，其中 $v=(1,u^k,\ldots,u^{k(r-1)})^{\mathsf T}$，可使 $S=0$ 且 $G$ 正定，给出严格正的误差下界。这里的权指 $\nu$ 的权。链接中的手工推导给出了奇异值估计，以及将这个见证归一化到指定 $R$ 后的误差换算。 [误差界的证明与有理见证](https://github.com/the-omega-institute/trureturing-books/issues/3102#issuecomment-7266195742)

若各档的误差方向已经标定，还可以算出这项证书保持严格正性的精确半径。设各档误差独立满足 $-sU_x\preceq E_x\preceq sU_x$，其中 $U_x\succeq0$ 可奇异。设 $H=G_{\rm obs}-CS_{\rm obs}I_n\succ0$，令 $y=-x-a$，对单位向量 $z$ 记 $p_x=P(y)z$，$Q_x$ 的列为 $q_i(y)$。在方向 $z$ 上，误差使二次型下移的最大值恰为 $s b(z)$，其中

$$
b(z)=\sum_x\frac{\|U_x^{1/2}(p_xp_x^*-C Q_xQ_x^*)U_x^{1/2}\|_1}{|D'(-x)|}.
$$

这里用迹范数。每一档都可选取压缩后厄米系数的矩阵符号达到下界。若 $b$ 不恒为零，全部允许读数均保持严格证书当且仅当 $s<(\max_{\|z\|=1} b(z)/(z^*Hz))^{-1}$。在临界值上至少一组允许读数使证书的最小特征值为零，其物理可实现性仍须另判。若 $b$ 恒零，任意有限 $s$ 均可。取两源两档 $a=1$、$x=0,1$，在 $u=1,2,3$ 上各取 $\nu$ 权 $(1,u)^{\mathsf T}(1,u)$，固定它们给出的裸重权。仅 $x=0$ 的第一源对角读数允许误差 $|e|\le s$ 时，格拉姆判据矩阵恰变为 $G-e\,\operatorname{diag}(0,1,1)$。消去第一行列后，临界半径为 $(52-2\sqrt{673})/3\approx0.0385043$（手工推导）。 [方向误差的推导与精确算例](https://github.com/the-omega-institute/trureturing-books/issues/3102#issuecomment-7266568132)

两源两档时，可以直接求出一个误差方向上哪些读数具有物理实现。取 $u=t-1\ge0$，在动量平方 $x=0,1$ 读取完整重响应。以 $d\nu=d\Sigma/[t(t+1)]$ 表示矩测度，基准在 $u=1,2,3$ 各有权 $(1,u)^{\mathsf T}(1,u)$。固定其完整裸重权、轻谱、接触及其余读数，只把零动量响应的第一源对角元增加 $e\in\mathbb R$。有限半正定重谱恰可实现 $0\le e<5/9$，其中每组读数都恰需三个不同的有限重质量平方（手工推导）。

写 $M_j=\int u^j d\nu$。向量多项式 $q=(-u,1)^{\mathsf T}$ 给出 $\int q^*d\nu\,q=e$。正半轴上还须 $M_1\succeq0$，而 $\det M_1=20-36e$。上端点处 $M_1$ 有核，$M_2$ 却正定；各正节点的权均须消去 $\ker M_1$，故该端点无法实现。区间内可用 $M_1^{-1/2}M_2M_1^{-1/2}$ 的特征值作为正节点，再在阈值 $u=0$ 放置半正定余权 $M_0-M_1M_2^{-1}M_1$。若两个节点便已足够，消去它们的首一二次式 $u^2-hu+p$ 必给出 $M_2-hM_1+pM_0=0$。非对角元与第二个对角元迫使 $h=21/5,p=19/5$，但第一个对角元为 $1/5+9e>0$。 [三矩、节点权与端点渐近](https://github.com/the-omega-institute/trureturing-books/issues/3102#issuecomment-7266548389)

若还要求 $u\le B$，则 $BM_1-M_2=\int u(B-u)\,d\nu\succeq0$。上面的三节点构造在该条件下满足这个上限，因为最大正节点就是 $M_1^{-1/2}M_2M_1^{-1/2}$ 的最大特征值。设 $B_0=(21+\sqrt{61})/10$。当 $0\le B<B_0$，没有可行偏移。当 $B\ge B_0$，由二阶矩阵的舒尔补得到精确区间 $0\le e\le(20B^2-84B+76)/[(B+1)(36B-98)]$。例如 $B=3$ 或 $4$ 时，最大允许偏移分别为 $1/10$ 或 $6/23$。当 $e\uparrow5/9$，所有实现中最小可能的最大 $u$ 与 $223/[162(5/9-e)]$ 之比趋于一（手工推导）。 [有限重质量上限的推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/3102#issuecomment-7266718138)

若同时指定质量平方的下限与上限，令 $0\le L<B$ 并要求 $L\le u=t-1\le B$。设 $s=L+B,p=LB$，写 $a=6s-3p-14$、$b=14s-6p-36$、$c=36s-14p-98$。当且仅当 $c>0$、$ac\ge b^2$ 且 $0\le e\le(ac-b^2)/[(1+L)(1+B)c]$ 时可实现该读数，仍恰需三个节点。必要的矩阵不等式是 $-M_2+sM_1-pM_0\succeq0$，它来自整个区间上 $(u-L)(B-u)\ge0$。把前述阈值构造平移到 $L$ 后，同一不等式还使全部节点至多为 $B$。例如闭带 $[1,3]$ 只允许 $e=0$，而 $[1,4]$ 恰允许 $0\le e\le1/65$（手工推导）。 [闭带构造、临界质量与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/3102#issuecomment-7266976087)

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

六极点合成中心的固定周期读数至少需要七个转移能级。若恰有七个能级，使用同一转移矩阵和源，将周期加倍后可恢复六条谱线的跃迁端点。热迹公式、最少读数及噪声界见[有限温转移谱的辨识与误差](appendix-a-transfer-spectrum.md#sec-ou-appa-transfer-spectrum)。

## 坐标端口的二值对角探针 {#sec-ou-appa-binary-diagonal-probes}

**二值对角探针的有限精度。** 在坐标端口模型中，设正定高斯核 $mI\preceq K\preceq MI$。取连接端口 $s,t$ 的一条最短非零跳跃路径 $P$，其边数为 $d$，跳跃模长乘积为 $p$。路径外坐标集 $Q$ 的大小为 $k=n-d-1$。每个非端口坐标允许取对角偏移 $0$ 或 $\lambda>0$。对 $T\subseteq Q$，记 $A_T=K+\lambda\sum_{j\in T}E_{jj}$。则

$$
\max_{T\subseteq Q}|(A_T^{-1})_{st}|
\ge\frac{p}{M^{d+1}}\left(\frac{\lambda}{2M+\lambda}\right)^k .
$$

余子式 $\det(A_T)(A_T^{-1})_{st}$ 是各偏移的多重仿射式。在 $Q$ 上取混合差，路径外顶点由对角项固定，标记行列式的其余路径为无弦的最短路径，故混合差的模恰为 $\lambda^k p$。对每个设置，Hadamard 界给 $\det(A_T)\le M^{n-|T|}(M+\lambda)^{|T|}$，对子集求和即得上式。两端口分属不同连通分量时，全立方读数严格为零。全立方含有这些设置，即使路径未知，只要每项绝对误差小于已知信号下界的一半，取最大模即可一致判别。

路径已知时可只偏移 $Q$。写 $A=K_{PP}$、$B=K_{PQ}$、$C=K_{QQ}-B^*A^{-1}B$，其中 $C\succeq mI$。端口块的逆相对于孤立链的校正为 $E=A^{-1}B(C+\lambda I)^{-1}B^*A^{-1}\succeq0$，孤立链的端口信号为 $p/\det A$。半正定校正的非对角元至多为 $\|E\|/2$，所以这一次读数的模至少为 $p/\det A-\|A^{-1}B\|^2/[2(m+\lambda)]$。这些界依赖高斯核和允许独立对角控制，从完整作用量推出核与控制仍开放。

**长路径的精确探针次数。** 设 $n\ge4$，坐标端口连通时的图距离至少为 $n-2$。固定移位量 $\lambda>0$，在正定核上，确定性判别（允许自适应）的最坏查询次数为 $1+\lceil\log_2(n-1)\rceil$。先读零移位，再给非端口各配一个互异的非零二进制标签，逐位移动该位为一的坐标。距离为 $n-2$ 时，余子式关于移位位元是仿射的。最短路径恰好遗漏一个顶点，删除它后的路径无弦，故对应系数等于单条路径的跳跃乘积乘以 $\lambda$，允许一个符号。相对于任一固定最短路径，唯一在路径外的顶点只能替换同一距离层的顶点。因此至多两个系数非零，必有一个测试位隔离一个系数。距离为 $n-1$ 时，零移位余子式已经给出全路径乘积。若所有非零跳跃的模至少为 $\kappa$，记单次位测试至多移位 $h$ 个坐标。真实读数最大模至少为

$$
L=\min\left\{\frac{\lambda\kappa^{n-2}}{M^n+M^{n-h}(M+\lambda)^h},
\frac{\kappa^{n-1}}{M^n}\right\}.
$$

用对角元乘积控制系数差中的两个行列式即得此界。每次读数绝对误差小于 $L/2$ 时，以 $L/2$ 为阈值比较观测最大模即可判别连通性。

为证下界，考察所有读数均为零的记录。每个非端口的位串必须非常值，而且不同位串不能相同或互补。构造如下。令 $s$ 经两个中间点 $i,j$ 通到 $z$，再以单位跳跃串起其余顶点直到 $t$，当 $n=4$ 时取 $z=t$。对角统一取 $D=20+4\lambda$，以 $U=(U_i,U_j)$ 和 $V=(V_i,V_j)$ 记连向 $s$ 与 $z$ 的两组跳跃，以 $e$ 记 $i,j$ 间跳跃。消去 $i,j$ 后，有效的 $s,z$ 项为零等价于

$$
U_i V_i(D+\lambda x_j)+U_j V_j(D+\lambda x_i)
-e(U_i V_j+U_j V_i)=0.
$$

相同位串可取 $U=(1,-1)$、$V=(1,1)$、$e=0$，互补位串可取 $U=(1,2)$、$V=(1,1/2)$、$e=(2D+\lambda)/(5/2)$，恒定位串 $x_j=c$ 可取 $U=(1,2)$、$V=(1,0)$、$e=(D+\lambda c)/2$。三种构造都由各行非对角绝对值和给出 $I\preceq K\preceq2DI$，都含长度为 $n-2$ 的最短路径，而且与 $DI$ 产生相同的全零记录。因此 $q$ 次读数至多容纳 $2^{q-1}-1$ 个可用位串。结论适用于对角移位可独立控制的坐标端口模型。

**最短路径遗漏至多 $r$ 个顶点时的探针。** 固定正整数 $r$，假设端口连通时的距离为 $d\ge n-1-r$，并记 $k=n-1-d$。余子式 $F(x)=\det A(x)(A(x)^{-1})_{st}$ 至多依赖 $2k$ 个移位位元。固定一条最短路径。每条简单路径都经过从零到 $d$ 的每一距离层，因此单点层的顶点必在所有路径上。余子式所用位元只能来自固定路径外的 $k$ 个顶点和路径上至多 $k$ 个同层另有顶点的位置。最短路径的遗漏集为 $Q$ 时，它对应 $\prod_{i\in Q}x_i$ 的唯一系数。路径无弦给出该系数的模至少为 $\lambda^k\kappa^d$。

选用强度 $q=\min(2r,n-2)$ 的二值覆盖数组，即对任意 $q$ 列，所选各行覆盖全部位元图样。共有 $A=2^q\binom{n-2}{q}$ 项要求，每项由一条均匀随机行覆盖的概率为 $2^{-q}$。由并集界得行数至多 $1+\lfloor\log(A)/[-\log(1-2^{-q})]\rfloor$。逐位最大化条件期望覆盖数，也能在固定 $r$ 时以多项式时间构造该数组。至多 $2k$ 个相关列上的行图样实现对 $Q$ 的混合差，其余相关位元置零。其他列可随行改变，混合差仍精确提取该系数。由行列式上界 $(M+\lambda)^n$，连通时的读数模下界为

$$
\min_{0\le k\le\min(r,n-2)}
\frac{\lambda^k\kappa^{n-1-k}}{2^k(M+\lambda)^n}.
$$

同样可用此信号下界的一半作为阈值并控制读数误差。固定 $r$ 时设置数为 $O_r(\log n)$，前述长路径例子在确定性自适应精确读数下也要求对数阶。

允许只覆盖部分图样可改善对 $r$ 的依赖。在最短路径遗漏集 $Q$ 之外固定任意相关位元，沿 $Q$ 的混合差给出同一个最高次系数。因此每个纤维中至少有一个读数达到相同信号下界。在 $q$ 列上至少有 $H=2^{q-r}$ 个图样具有足够信号。每组 $q$ 列遗漏少于 $H$ 个图样即足够。均匀的一行命中该组任意固定的 $H$ 个图样的概率为 $2^{-r}$。由并集界与条件期望，预选设置数可取

$$
1+\left\lfloor\frac{\log\binom{n-2}{q}+\log\binom{2^q}{H}}{-\log(1-2^{-r})}\right\rfloor .
$$

另设 $n\ge3r+1$，可把任意 $r$ 对互不相交的非端口排成菱形链。各对的左跳跃符号相反，右跳跃取一，对角统一取六。端口距离为 $n-1-r$ 且 $2I\preceq K\preceq10I$。消去各对后，每段链的有效跳跃与该对两份移位对角倒数之差成比例。一次读数非零恰当这一行对匹配中的每一对都给出不同位元。

在全零记录中，从 $N=n-2$ 个非端口均匀选一个由 $r-1$ 对组成的匹配。任一固定行分开全部这些对的概率至多为 $2^{1-r}\exp((r-1)/(N-2r+3))$。分别数两个位元类中的有序端点，再由等分时乘积最大可得该界。因此存在一个匹配，能分开其所有对的行占比至多为此数。只在这些行上，余下 $N-2r+2$ 个标签必须各有不同历史，否则同历史的两点可加作最后一对并使全部读数为零。由此得到自适应查询次数下界 $2^{r-1}\exp(-(r-1)/(N-2r+3))\lceil\log_2(N-2r+2)\rceil$。

**已知允许边的模板。** 设坐标核的允许边由已知简单图给出，实际非零边未知。若端口所在模板分量的环秩为 $r=|E|-|V|+1$，至多用 $4^r$ 个预定二值设置即可判别实际端口连通性。对每条模板端口路径 $P$，把它延伸到一棵生成树。对树外每条有端点落在 $P$ 之外的边，选一个这样的端点，再查询所选顶点的所有子集。模板路径与固定路径的边集对称差给出到二元环空间的单射，所以至多有 $2^r$ 条路径，每条路径至多用 $2^r$ 个设置。在连通实例中取实际最短路径 $P$，两端都在 $P$ 上的树外边若非零就会缩短它。删除选定顶点后，只剩 $P$ 一条实际端口路径。

若模板的块割树端口路线只含桥与 $k$ 个简单环块，$2^k$ 个设置足够。每个沿路线的环在入口到出口的一条弧上标记一个内部顶点，查询标记的所有子集。在连通实例中，只删除两条弧均非零的环所对应的标记。删除后恰余一条实际端口路径。路线外的环无需增加设置。上述任一构造中，设删除集大小为 $q$，保留路径边数为 $d$。余子式的混合差等于路径带符号的跳跃乘积、$\lambda^q$ 以及路径与删除集之外的主子行列式三者相乘。若 $0<mI\preceq K\preceq MI$，且非零边幅度至少为 $\kappa$，所查逆元读数的最大模长至少为
$$
\frac{\lambda^q\kappa^d m^{n-q-d-1}}{M^{n-q}(2M+\lambda)^q}.
$$
取所有可能 $(q,d)$ 所给下界的最小值的一半，即可作判别阈值。

对由 $k$ 个三角形串联的已知模板，即使允许精确的确定性自适应读数，$2^k$ 也为锐界。未移位的对角元取六，第 $i$ 个三角形经私有顶点的两条跳跃取一，直边取 $1/(6+\lambda b_i)$，其中 $b_i\in\{0,1\}$。这些例子满足 $3I\preceq K\preceq9I$，可取 $\kappa=1/(6+\lambda)$。把移位位元为 $x_i$ 的私有顶点消去，得到有效跳跃 $1/(6+\lambda b_i)-1/(6+\lambda x_i)$。三对角端点余子式非零当且仅当每个 $x_i$ 均与 $b_i$ 相异。未知向量 $b$ 可使任一位元图样成为唯一成功图样，所以全零记录迫使测试全部 $2^k$ 个图样。约化链满足 OmegaMath 三对角端点判据的假设。 [钉版 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/ec34dca18974c7ccc035a1a2d59d6051dbe6948b/D5/S3/Quantum/Matrix/JacobiEndpointResolvent.lean#L296)

环秩二的简单二连通模板块有两个极点和三条内部互不相交的支路。块内任取两个端口，至多需要三个设置，分别为基线和两个单顶点移位。两端口同在一条支路且至少一个在内部时，标记一个非端口极点和另外两条支路中可选的一个内部顶点。若端口间的直接段连通，删去该极点即只余这条路径。若直接段断开，最多有两条绕行路径，两条都连通时删去第二个标记可留下唯一一条。若端口分别在不同支路内部，则标记两个极点。存在仅经一个极点的实际路径时，删去另一极点即只余这条路径。若这样的路径都不存在，两条都经过两个极点的路径不可能同时连通，因为两条的并集会使两条单极点路径都连通。这些删除均可用上文单坐标余子式差检验。

若端口就是两个极点，则在两条不同的支路上各标记一个内部顶点。消去各支路内部后，两端口 Schur 补的非对角元为三条支路的贡献之和。断开的支路贡献零。完整的标记支路贡献为固定的带符号非零跳跃乘积除以正的内部行列式，移位严格增大该行列式，故有效跳跃必改变。若两条标记支路均断开，连通性保证未标记的支路单独提供路径。

即使允许自适应精确读数，三个设置也是锐界。取四顶点模板，边为 $st,sa,at,sb,bt$，对角取六，$K_{sa}=K_{sb}=1$。对 $a,b$ 上任意两个不同位元设置 $(x_0,y_0),(x_1,y_1)$，置 $p=K_{at}=y_1-y_0$、$q=K_{bt}=x_0-x_1$ 与 $K_{st}=p/(6+\lambda x_0)+q/(6+\lambda y_0)$。此核连通且满足 $3I\preceq K\preceq9I$，在 $(x,y)$ 的有效跳跃为
$$
\frac{\lambda}{6(6+\lambda)}\bigl[p(x-x_0)+q(y-y_0)\bigr]
$$
两个查询读数均为零。在全零记录上，两次查询的策略无法将该核与 $6I$ 区分。

**二值探针的作用量条件。** 设固定背景下的欧氏源积分有一个有限维复高斯辅助扇区，保留场 $x$ 与待消去场 $y$ 的正定联合二次核为
$$
\begin{pmatrix}A+\operatorname{diag}u&B\\ B^*&C\end{pmatrix}.
$$
源项取 $-2\operatorname{Re}(x^*j)$，其中 $j=j_s e_s+j_t e_t$。先积分其余场，并把所得二次修正计入这些矩阵块。设剩下的乘因子有限、非零，且与 $x,y,j$ 无关。非端口的固定坐标必须允许各自平方范数的独立形变，覆盖全部 $u_i\in\{0,\lambda\}$ 设置，并保持 $u_s=u_t=0$。先配 $y$ 的平方得 $K=A-BC^{-1}B^*\succ0$，再配 $x$ 的平方得 $\log[Z_u(j)/Z_u(0)]=j^*(K+\operatorname{diag}u)^{-1}j$。若另有直接混合接触项，扣除后混合源系数就是所需二值移位的逆元。Schur 极小值和有限维高斯积分分别已有形式核验。 [Schur 极小值](https://github.com/the-omega-institute/trureturing/blob/ec34dca18974c7ccc035a1a2d59d6051dbe6948b/D5/S3/Quantum/Matrix/SchurMinimum.lean#L44) · [高斯积分](https://github.com/the-omega-institute/trureturing/blob/ec34dca18974c7ccc035a1a2d59d6051dbe6948b/D5/S3/Fourier/MatrixGaussian.lean#L117)

共享控制会使完整的两端口生成函数也无法区分连通性。在坐标顺序 $(s,t,a,b)$ 下，取 $K_H=\left(\begin{smallmatrix}10I&H\\H^\mathsf T&10I\end{smallmatrix}\right)$。当 $H=\left(\begin{smallmatrix}3&4\\4&-3\end{smallmatrix}\right)$ 时端口连通，当 $H=5I$ 时端口分离。两者均有 $HH^\mathsf T=25I$ 和谱 $(5,5,15,15)$。给坐标 $a,b$ 同加 $v\ge0$，两种核具有相同的两端口 Schur 精度 $(10-25/(10+v))I$ 和相同的全行列式。仅给 $a$ 加 $\lambda>0$ 时，连通例的 Schur 非对角元为非零的 $12\lambda/[10(10+\lambda)]$。因此独立二次控制是可辨识性的实质假设。目标相互作用的作用量能否提供这些控制仍待证明。

## 十九站高斯壳的壁点源 {#sec-ou-appa-gaussian-wall-source}

本节的[壁点源计算](appendix-a-gaussian-wall-source.md)给出谱线的可见性、格点势的扰动和简并阈值。

## 双真空读数的质量上界 {#sec-ou-appa-vacuum-mass-bound}

沿用 [§11.3.1](ch11-induced-gravity-and-dark-energy.md#sec-ch11-four-layer-hits) 的零裸真空项和固定外部 $M_P$，记 $B_w(z)=\int_w^\infty t^{-3}e^{-zt}\,dt$、$z=m^2/M_P^2$。参考的 $N\ge2$ 个等权正单位态都在 $s>0$，对照的 $N$ 个态取任意有限非负平方质量。比较 $u>0$ 与 $v=u+h$ 处的逐态平均读数，两个偏差分别记为 $e_1,e_2$。令 $f=B_u$、$g=B_v$、$p=(N-1)/N$、$C_h=(f+g)/2$。可将一态移到任意大的有限质量，恰从 $\max(|e_1|,|e_2|)$ 的允许值达到下述阈值开始。对于参考单层，$W_1=N^{-1}\sum_i|z_i-s|$，故质量上界和输运上界同时失效。

为计算阈值，先在紧化区间 $[0,\infty]$ 上取 $f(\infty)=g(\infty)=0$。令 $A_w(z)=\int_w^\infty t^{-2}e^{-zt}\,dt$。$g\circ f^{-1}$ 的斜率为 $A_v/A_u$。因为 $A_v$ 的条件积分均值严格大于短段 $A_u-A_v$ 的均值，$A_v/(A_u-A_v)$ 对 $z>0$ 的对数导数严格为负。故 $A_v/A_u$ 随 $f(z)$ 严格上升，$g\circ f^{-1}$ 严格凸。$g\circ C_h^{-1}$ 的斜率为 $2(A_v/A_u)/(1+A_v/A_u)$，也严格上升。连续性将严格凸性延至闭区间。

若一态在无穷端，其余 $f$ 坐标的均值为 $x$，则 $e_1=px-f(s)$，$e_2\ge p(g\circ f^{-1})(x)-g(s)$。若 $C_h(s)\le pC_h(0)$，取 $t_h$ 使 $pC_h(t_h)=C_h(s)$。在边界谱 $(\infty,t_h,\ldots,t_h)$，Jensen 不等式作用于 $g\circ C_h^{-1}$，给出 $e_2=-e_1>0$。若 $x\le f(t_h)$，首项负误差至少为 $\varepsilon_*=f(s)-pf(t_h)$。若 $x\ge f(t_h)$，第二项正误差至少为 $\varepsilon_*$。若 $C_h(s)>pC_h(0)$，因为短段上 $e^{-st}$ 的 $t^{-3}$ 加权均值严格大于全区间均值，后者又严格大于尾段均值，所以 $C_h(s)/C_h(0)<f(s)/f(0)$。每个边界谱都满足 $e_1\le pf(0)-f(s)<0$。令其余态都取零质量，第二误差严格大于第一误差，因为 $(f(s)-g(s))/(f(0)-g(0))>f(s)/f(0)>p$，且两误差之和仍为负。故此时 $\varepsilon_*=f(s)-pf(0)$。

低于边界最小误差，紧性给出有限质量上界。若有中心根，在任意大的有限 $X$ 放一态，令其余态在 $t(X)$，由 $C_h(t(X))=C_h(t_h)-C_h(X)/(N-1)$ 配平平均。新坐标是旧边界坐标向常坐标 $C_h(s)$ 的严格凸组合。由 $g\circ C_h^{-1}$ 的严格凸性，$0<e_2=-e_1<\varepsilon_*$。若没有中心根，把边界谱的无穷态改为充分大的有限质量，两项误差也进入预算。固定态数保证每个远离参考的态都带 $1/N$ 的权重。对无质量上限的任意正实权谱，任意正误差预算都可在远端加入一份足够小的权重，故没有正的阈值。

[《OMEGA 数学》§7.3 的有限割线](https://github.com/the-omega-institute/trureturing-books/blob/1a5a9ce005a7c851b4b88e5fdd11c872680b2820/books/omega-math/zh/ch07-second-order-jet-calculus.md#sec-ch07-fidelity-derivation) 对应这里以 $u$ 为基点、对实函数 $w\mapsto-B_w(z)$ 取步长 $h$。其割线 $G_h=(f-g)/h$ 是 $w^{-3}e^{-wz}$ 在短段的平均，导数界 $(3+e^{-1})u^{-4}$ 来自 $ze^{-wz}\le 1/(ew)$，故 $G_h$ 在整个质量半轴一致趋于 $e^{-uz}/u^3$，误差至多 $h(3+e^{-1})/(2u^4)$。若 $f(s)\le pf(0)$，以 $pf(t_0)=f(s)$ 定义 $t_0$，则 $\varepsilon_*(h)/h\to\lambda_*=(e^{-us}-p e^{-ut_0})/(2u^3)>0$。这里严格正号来自 $e^{-uz}$ 作为 $f(z)$ 的函数严格凹，其斜率 $u/\int_u^\infty t^{-2}e^{-(t-u)z}dt$ 随 $z$ 严格上升。

沿 $h\downarrow0$、$\varepsilon_h\to0$ 且 $\varepsilon_h/h\to\lambda$ 的路径，若 $\lambda<\lambda_*$ 而质量无界，则紧化极限至少有一个无穷态。第一读数固定其余态的平均 $f$ 值为 $f(t_0)$，Jensen 不等式使热读数亏差至少为 $2u^3\lambda_*$，与原误差预算矛盾。若 $\lambda\ge\lambda_*$，对每个固定且足够大的 $X$，上述有限态构造的极限坐标严格收缩边界谱，故两项原误差的模除以 $h$ 后趋于严格小于 $\lambda_*$ 的值。每个这样的 $X$ 最终可行。若 $f(s)>pf(0)$，任何单态都有 $f(z_i)\ge N(f(s)-\varepsilon_h)-(N-1)f(0)$，误差趋零时始终给出统一质量上界。

若保留质量带 $[0,Z]$ 并固定 $N$，§11.3.1 的弱极限条件还须加上 $\nu=N^{-1}\sum_{i=1}^N\delta_{z_i}$。沿 $h\downarrow0$、$\varepsilon_h\to0$、$\varepsilon_h/h\to\lambda\in[0,\infty]$，这些条件对等权谱也充分。必要性用 $[0,Z]^N$ 的紧性和核的一致收敛。$\lambda=0$ 只剩参考谱。$\lambda>0$ 时将目标的 $f(z_i)$ 坐标略向共同均值 $f(s)$ 收缩，得到内点和严格的差读数余量，再把每一坐标加上 $C_h(s)-f(s)$ 并用 $C_h^{-1}$ 还原质量。平均读数精确匹配，原误差之模除以 $h$ 后收敛到收缩后热读数亏差的一半（热核取 $e^{-uz}/u^3$）。令收缩量随 $h$ 分阶段趋零，便逼近目标。$\lambda=\infty$ 时略去亏差上界。

取 $u=s=1$、$N=3$，二分求解 $pC_h(t_h)=C_h(s)$。可直接在 $x=1/t$ 下求积 $B_w(z)=\int_0^{1/w}x e^{-z/x}\,dx$，也可用 $B_w(z)=((1-wz)e^{-wz}+(wz)^2 E_1(wz))/(2w^2)$，其中 $E_1(x)=-\gamma-\log x-\sum_{k\ge1}(-x)^k/(k\,k!)$。在 $h=0.1$，$t_h\approx0.716734597894$，$\varepsilon_*\approx0.00157116417526$。令 $X=8$，得 $t(X)\approx0.716785172747$，两原始误差约为 $\pm0.00156848431075$，均在门槛之内。以 $h=0$ 的单核方程计算，$t_0\approx0.706516852279$，$\lambda_*\approx0.019486503024$。本推导适用于正等权的一圈模型。
