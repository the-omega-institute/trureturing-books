# 附录 B 受控术语词典、六层证据总账与实时形式化统计

本附录为《OMEGA 统一》（`OMEGA//UNIFY`）全书五卷十五章提供五份核心速查总表：全书受控中英术语与数学符号词典（B.1）、六层认识论证据分层总账（B.2）、各章实验、影片与静态图索引（B.3）、基于所钉 `trureturing@dev` 提交 [{commit}](trureturing:) 在构建期实时生成的全书形式化验证统计（B.4），以及**全书重组章节与九篇附录对十大已知物理支柱的全景匹配与跨卷组合总图**（[B.5](appendix-b-known-physics-atlas.md)）。原附于本附录下的自守 Theta 提升、Hecke 特征谱与 CM Weil 正性证书现已独立归入 [附录 I](appendix-i.md)；上游复算仓库与脚本索引见 [附录 A](appendix-a.md)。[第十五章的影片与工作台](ch15-unified-verdict-and-open-roadmap.md#watch-four-question-ledger)中，影片梳理四问的条件与开放问题，工作台可复算球壳、绕数和记忆秩等例子。

## B.1 受控双语术语与核心符号词典 {#sec-ou-appb-glossary}

下表统一全书五卷的中英文核心术语，明确每项概念的精确定义与适用边界，避免将模型内有效参数误读为第一性原理常数：

| 中文术语与核心符号 | 英文对应术语 | 精确数学定义与物理边界 | 正文入口 |
| :--- | :--- | :--- | :--- |
| **十九点贝伦德球壳** $S_{19}$ | 19-Point Behrend Shell | 整球面 $x_1^2 + x_2^2 + x_3^2 = 867$ 上的 19 点反三项等差构型，取平方弦长 $d^2 \le 804$ 的 135 条原边与 22 个独立频率 | [第一章](ch01-behrend-shell-and-frequencies.md) |
| **四元数双时钟** $(U, V)$ | Dual Quaternion Clocks | 由正黎曼零点纵坐标 $\gamma$ 与原弧角差 $p = (\theta_{724}-\theta_{244})\gamma$、$q = (\theta_{804}-\theta_{244})\gamma$（辅以最短原弧 $v = \theta_{12}\gamma$）生成的单位四元数比较钟 | [第二章](ch02-quaternion-clocks-and-haar-zeros.md) |
| **黎曼零点候选窗** | Candidate Riemann Zero Window | 经费耶尔核碰撞界、兰道围道与算术舒尔枢轴筛出的实际正零点区间（如 #8236、#8359、#11431、#148341、#226358 与 #2,306,888,100,085） | [第三章](ch03-riemann-zeros-fejer-and-landau.md)、[第十三章](ch13-winding-ladder-and-joint-vacuum.md) |
| **磁球壳质量算子** $L_\gamma$ | Magnetic Shell Mass Operator | 挂接双钟带荷边相位的十九点图拉普拉斯算子及其两步局部扩展 $\kappa L(L - cI)$，决定重模阈值与轻模谱隙 | [第四章](ch04-gauge-crossings-and-monotone-barriers.md) |
| **规范动能谱迹** $S(u), M_1$ | Gauge Kinetic Spectral Trace | 由单一正热核权生成的动能矩 $S(u) = \sum_i e^{-u y_i}$ 与一阶尺度导数 $M_1 = \sum_i y_i e^{-y_i}$；单迹配平存在锐下界 $r = Q/M > 189$ 与 $3.9Q$ 微扰封顶 | [第五章](ch05-kinetic-trace-and-uv-ceilings.md) |
| **中性门户秩五界** $d \ge 5$ | Rank-Five Neutral Portal Floor | 自旋配平两圈交汇窗内同时满足希格斯质量与四次稳定性的最小平坦规范中性单态维数（$d \le 4$ 严格排除） | [第六章](ch06-higgs-portals-and-electroweak-scale.md) |
| **共同谱隙与站点方差分界** | Universal Spectral Gap & Site-Variance Cut | 全双钟环面五荷共用的三轻模谱隙 $(8.685, 9.6)$，及由全壳非平凡二分跨界边权平方和最小值给出的站点方差分界 $T = 9 + (1-\delta)^2$（原固定分界三窗零点之共同谱隙皆含 $[9, 10.19]$） | [第七章](ch07-chiral-three-generations.md) |
| **三代轮换破缺与 42 圈 CP 底线** | Cyclic Breaking & 42-Loop CP Floor | 壳坐标轮换 $P:(x,y,z)\mapsto(y,z,x)$ 强制 CKM 单项化；实测混合要求 $\|[T,X]\|_{\mathrm{HS}} > 0.0414$，几何三角闭路重现参考 CP 相位恰需 42 圈 | [第八章](ch08-flavor-hierarchy-and-ckm.md) |
| **六面味坐标** $c$ | Six-Face Flavor Coordinate | 十九点壳上标定味结构的有理角坐标；[2]+[4] 联立强制 $|c| > 0.9404240$，10 位二进制码 `1011` 即排除单调全局真空（9 位码 `505` 有反例） | [第八章](ch08-flavor-hierarchy-and-ckm.md)、[第十三章](ch13-winding-ladder-and-joint-vacuum.md) |
| **重子三重对称** $\mathbb{Z}_3$ | Baryon Triality | 残余离散对称 $X = h(2Y-B) + q(3B) \pmod 3$，要求局域算符满足 $\Delta B \in 3\mathbb{Z}$，将轻场重子破坏算符推高至维数 15（保 $B-L$ 为 18） | [第九章](ch09-proton-stability-and-baryon-triality.md) |
| **四维单纯形雷吉作用与铰链负载** | Simplicial Regge Action & Hinge Load | 等边四单形上的角亏和 $K = A(2\pi N_2 - 10\theta N_4)$ 与三角面铰链阶数 $q_h$；在 $g = I - J/5$ 上复现自旋二 Fierz–Pauli 动能并暴露共形模发散障碍 | [第十章](ch10-regge-gravity-and-spin2.md) |
| **四层热核真空配平** | Four-Layer Vacuum Stencil | 利用四层重谱热核系数抵消主导紫外真空能的千分之二曲率窗方案，仍伴随显著暗能量灵敏度与共同标尺外生性 | [第十一章](ch11-induced-gravity-and-dark-energy.md) |
| **共同算术钟** $F(j)$ | Shared Arithmetic Clock | 单一正半定算子 $K$ 与单位源 $s$ 的二次预解式读数 $F(j) = \langle s, (I + j^2 K)^{-1}s\rangle$；基准尺度上，六项精确输入使 $p(B)>99.931\%$，六项输入的 44 位格锁定第七项 35 位码 `32071996606` | [第十二章](ch12-shared-arithmetic-clock.md) |
| **529 面双钟作用与绕数阶梯** | 529-Triangle Action & Winding Ladder | 十九点壳 529 个三角面的加权双钟变分作用，其临界阶梯依次经 19、21、27、31、36 圈抵达 105 圈跨高度全局门槛，且单调权全阶受阻 $> 1/4$ | [第十三章](ch13-winding-ladder-and-joint-vacuum.md) |
| **624 内部通道与三分之一中转格** | 624 Internal Channels & Denominator-Three Shell | 由极点三条最近邻有向弦比较派生的 624 通道及允许九步回程与 17 拍局部反射的 76 点三分之一球面中转格 | [第十四章](ch14-624-channels-and-memory-rank.md) |
| **局部辅助记忆秩阶梯** | Auxiliary Memory Rank Staircase | 在原十九点上精确复现三时钟完整响应所需的最小辅助维数随平方弦距截止 $D$ 的单调阶梯：$38 \to 29\text{--}31 \to 26\text{--}27 \to 25\text{--}26 \to 24 \to 23 \to 21 \to 20 \to 19$（$C_3$ 对称截止 $D = 392$） | [第十四章](ch14-624-channels-and-memory-rank.md) |

为便于跨章对照公式，下表另列全书高频出现的数学符号速查：

| 符号 | 精确含义与量纲角色 | 首次或主要出处 |
| :--- | :--- | :--- |
| $\theta_j = \arccos(1 - j/1734)$ | 平方半径 $867$ 壳上平方弦长为 $j$ 的原弧圆心角（无量纲弧度） | [第一章](ch01-behrend-shell-and-frequencies.md)、[第二章](ch02-quaternion-clocks-and-haar-zeros.md) |
| $\gamma_n$ | 第 $n$ 枚正黎曼零点纵坐标（按重数计数） | [第三章](ch03-riemann-zeros-fejer-and-landau.md) |
| $r = Q/M,\;\tau = \log(Q/\mathrm{TeV})$ | 交汇尺度与重谱基频之比，及相对 $1\,\mathrm{TeV}$ 的对数跑动长度 | [第五章](ch05-kinetic-trace-and-uv-ceilings.md) |
| $W_L^{\log}, W_R^{\log},\;\alpha_G^{-1}$ | 左右重标量塔一圈对数暴露与交汇点处统一规范逆耦合 | [第五章](ch05-kinetic-trace-and-uv-ceilings.md) |
| $B \subset (0, \infty)$ | 共同算术钟浓缩 $>99.931\%$ 谱权的三段零点高度带并集 | [第十二章](ch12-shared-arithmetic-clock.md) |
| $T_j,\;F(j)$ | 黎曼 $\xi$ 函数参考算术时间与共同二次预解式第 $j$ 项读数 | [第十二章](ch12-shared-arithmetic-clock.md) |
| $k, d$ | 联合零点见证中的中心偶倍率（$k = 32$）与钟弦分母（$d = 724$） | [第十三章](ch13-winding-ladder-and-joint-vacuum.md) |
| $D$ | 旧十九点传播块允许局域修正的平方弦距截止（$56, 224, 296, 392, 544, 1152, 1376, 1568$） | [第十四章](ch14-624-channels-and-memory-rank.md) |

## B.2 六层认识论证据分层总账 {#sec-ou-appb-epistemic-ledger}

本书对每一条定理、数值区间、模型构造与开放目标均执行严格六层划界。各层之间实行**单向不可越级原则**：Arb 高精度区间认证、上游独立 `Init` 重放或外部 RH 形式化里程碑均不会自动把 `ARGUED`、`NUM`、`MODEL` 或 `OPEN` 条目抬升为本书所钉提交上的 `LEAN ✓` 冻结定理。

[第三章的 theta 提升](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge)需要另一种证据接口：复内积给出体积，有限素数处的整性把体积比变成算术高度。这里的高度不是非负范数。

指标 $\iota=(\ell,\iota_\ell)$ 遍历 `PrimePadicIso`：$\ell$ 为素数，$\iota_\ell:\mathbb C\simeq\overline{\mathbb Q}_\ell$ 为域同构。库中的 [`HeightLe(c,z)`](lean:D5/S3/Zeros/GRH/New/Heights/Heights.HeightLe) 表示存在 $H\ne0$、$\alpha\in\mathbb R$、$e:\mathbb N\to\mathbb R$，使

$$
\begin{aligned} |\sigma H|&\le e^\alpha&& (\sigma\in\operatorname{Aut}\mathbb C),\\ |\iota_\ell(H z_\iota)|_\ell&\le e^{e_\ell}&& (\text{每个 }\iota),\\ \alpha+\sum_{\substack{\ell<M\\\ell\ \mathrm{prime}}}e_\ell&\le c&& (M\text{ 充分大}). \end{aligned}
$$

$e_\ell$ 不要求非负。例如常值族 $z_\iota=2$ 可取 $H=1/2$、$\alpha=-\log2$、$e_\ell=0$，得到负的高度上界（手工代入，`ARGUED`）。乘积公式的非负性适用于下面的恒等族 $1$。

::: {.theorem #thm-ou-appb-volume-height title="一个行列式的高度界与乘积公式" lean="D5/S3/Zeros/GRH/New/Heights/OneDeterminant.one_determinant D5/S3/Zeros/GRH/New/Heights/Heights.HeightLe.nonneg"}
设 $W$ 为有限维复内积空间，$x:S\to W$ 为有限指标的基，$H_\vartheta$ 为复内积空间，$u_\vartheta:W\to H_\vartheta$ 为复线性映射，且 $u_o$ 单射。给定 $\theta:\operatorname{PrimePadicIso}\to\Theta$，记 $\nu_\vartheta=\operatorname{normDet}(u_\vartheta)$，采用库中的内积体积归一化。设 $\alpha,\delta,g\in\mathbb R$、$k\in\mathbb N$，满足：

1. 对每个 $\sigma\in\operatorname{Aut}\mathbb C$，$|\sigma\det\operatorname{Gram}(u_o\circ x)|\le e^\alpha$。
2. $\gamma_\iota\ne0$，且 $\operatorname{HeightLe}(g,(|\gamma_\iota|^{-2})_\iota)$，其中实数嵌入复数。存在 $e:\mathbb N\to\mathbb R$，对每个有限集 $U\subset\mathbb N$ 都有 $\sum_{\ell\in U}e_\ell\le\delta$。
3. 对每个 $\iota$ 与环同态 $j:\mathbb C\to\mathbb C_\ell$（$\mathbb C_\ell$ 为 $\overline{\mathbb Q}_\ell$ 的完备化），给定集合 $\Lambda_{\iota,j}\subset H_{\theta(\iota)}$。若 $a\in\Lambda_{\iota,j\circ\mathrm{conj}}$、$b\in\Lambda_{\iota,j}$，则 $|j\langle a,b\rangle|_\ell\le1$。
4. 对每个 $\iota,j$，存在复矩阵 $M_{\iota,j}\in\mathbb C^{S\times S}$，其每行给出的 $\sum_{s\in S}(M_{\iota,j})_{rs}u_{\theta(\iota)}x_s$ 都属于 $\Lambda_{\iota,j}$，且

   $$
   |j\det M_{\iota,j}|_\ell\ge e^{-e_\ell}|j\gamma_\iota|_\ell^k.
   $$

则

$$
\operatorname{HeightLe}\left(\alpha+2\delta+kg,\left(\frac{\nu_{\theta(\iota)}^2}{\nu_o^2}\right)_\iota\right).
$$

此外，对任意实数 $c$，$\operatorname{HeightLe}(c,1)\Rightarrow0\le c$。
:::

::: proof
以未扭曲 Gram 行列式作辅助数；基与单射性保证它非零。分别在 $j$ 与 $j\circ\mathrm{conj}$ 下重组向量，混合配对的整性给出重组后 Gram 行列式的局部范数至多为 $1$。两个重组矩阵的行列式下界产生 $2e_\ell$ 的代价，$\gamma$ 的归一化产生 $kg$；同一源基的体积因子在比值中抵消。最后一款把辅助数放进数域，对其范数应用有理数乘积公式。完整证明由 Lean 内核检查。
:::

**同一个辅助数从哪里来？** 以下接口来自紧凑版外部源码（`EXT-LEAN`）。[`depth_indicator_jet`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Rows/GluedFormTheta.lean#L33)先固定完整数据 $D$ 与各处阶数 $w_\sigma\le n_\sigma\le w_\sigma+x^{42}$（$w=D.\operatorname{nominalWeight}$），再选一个 $t\ne0$，满足每个复共轭的 $|\sigma t|\le\exp(fmb/k)$。这个 $t$ 同时适用于所有理想为 $(\overline\pi_G)$ 的允许模数、所有素数 $p$ 与局部嵌入：总能选到十二副本 jet 的系数，使 $|\iota_p(J/t)|_p\ge p^{-F(p)}$；$J$ 保留 $\kappa_0^{12}$ 与 $\prod_\sigma n_\sigma!$，$F(p)=D.\operatorname{forcedPart}(p)$ 是预测的强制整除量。系数可随局部选择变化，$t$ 则不能逐素数重选；它也不是导读中表示秩间距的整数参数 $t=5r$。

[`heightLe_inv_ratio`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Rows/HeckeValueHeight.lean#L154)把这个 $t$ 与有限多个整代数部分相乘、取根，得到另一个非零公共辅助数 $V_{\mathrm{aux}}$，其所有复共轭至多为 $e^{B_0}$（$B_0=D.B_0$）。整测试形式把 jet 的局部下界转成 $\operatorname{HeightLe}(6B_0-\mathcal U,(\rho_\iota^{-1})_\iota)$；这里 $\mathcal U=D.\operatorname{dirCost}$，$j\in D.\operatorname{LiftIndex}$，$q$ 满足 `IsRankOne j`，$\theta$ 满足 `IsFitFamily`，且 $\rho_\iota=q.\operatorname{ratio}((\theta_\iota)^j)$。这个转换仍支付类群平均因子与平方分母；对 $q=(\nu,z)$，[`denomBound`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Exchange/AlgebraicPartDefs.lean#L235)为 $g^{4fz}(gd)^{\sum_\tau(c_\tau-z)}$，$g=g_0g_1$。因此 $F(p)$、阶乘与分母控制是同一局部—整体估计的组成部分。

[`exists_comparison_forms`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Rows/ComparisonForms.lean#L200)另构造满射 $A$ 与比较映射 $G_\vartheta$；令 $u_\vartheta=\operatorname{goodLift}(\vartheta,j)$，则 $u_\vartheta^*G_\vartheta=\gamma_\vartheta A$、$\gamma_\vartheta\ne0$，且 $|\gamma_\vartheta/\gamma_1|^2=\Gamma(\vartheta)/\Gamma(1)$，$\Gamma$ 为 `heckeValueProd`。这里的 $\gamma$ 与 jet 的 $t$ 作用不同。未扭曲比较形式的全部复共轭大小界、与扭曲导子互素处的整性、测试条件及 `IsFitFamily` 的同余分母界，在 [`heightLe_liftVolume_ratio`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Rows/LiftVolumeHeight.lean#L103)中与逆 Hecke 值比汇合，给出 $\operatorname{HeightLe}(d_{\mathrm{row}}k(\log b\,B_0-\mathcal U),(\lambda_j(1)/\lambda_j(\theta_\iota))_\iota)$；$d_{\mathrm{row}}=D.\operatorname{rowDim}$，$\lambda_j=\operatorname{liftVolume}(\cdot,j)$，$j\in D.\operatorname{LiftIndex}$，$\theta$ 须满足完整 `IsFitFamily`。只恢复小素数分裂，尚未提供这些统一控制。

**Theorem C 如何使用这个接口？** 以下追踪固定版本的外部源码，最后的代数整理是手工推导（`ARGUED`）。在 [`New/Endgame/LongForms.lean`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Endgame/LongForms.lean) 中，在完整 `Data` 与尺度假设下，令 $D=\operatorname{rowDim}$、$h=\operatorname{mainHeight}$、$B=\operatorname{logB}\cdot\operatorname{budget}$。取 $n\ge(1-4/b^2)D$ 个独立行，要求 `IndexLe(y,δ)`，且未扭曲提升的平方余体积对所有复共轭均不超过 $e^V$。[`IndexLe` 的定义](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Endgame/ShortAndEnough.lean#L130)要求对每个素数、每个局部嵌入与每个模数和 $\ell$ 互素的允许扭曲，都有一个整矩阵把行组合的提升送入整形式，且其行列式范数至少为 $e^{-e_\ell}$；矩阵可随扭曲而变，只有复处的格子数据不够。

`heightLe_volume_rows` 用粗行补成基，再调用上述行列式界；`heightLe_volume_ratio_sq` 则汇总各次提升的高度界。对满足完整 `IsFitFamily` 条件的辅助扭曲，非零体积比 $Z_\iota=\mathfrak z(\theta_\iota)/\mathfrak z(1)$ 满足

$$
\begin{aligned} \operatorname{HeightLe}(V+2\delta+Db,Z),\qquad \operatorname{HeightLe}(2D(2B-h),Z^{-2}). \end{aligned}
$$

[高度在乘积中相加](lean:D5/S3/Zeros/GRH/New/Heights/Heights.HeightLe.mul)，[平方使上界加倍](lean:D5/S3/Zeros/GRH/New/Heights/Heights.HeightLe.pow)。由 $Z^2Z^{-2}=1$，乘积公式给出

$$
\begin{aligned} 0&\le2(V+2\delta+Db)+2D(2B-h),\qquad D(h-2B-b)\le V+2\delta,\qquad D(h-3B)\le V+2\delta\quad(b\le B). \end{aligned}
$$

最后一行就是 `integral_forms_long` 的“整形式必须长”。这两个高度输入与 Theorem C 的完整应用在此属于外部源码证据，不沿用上方定理盒的徽章。即使最终只取经典 $\zeta$，原证明仍构造带合适同余与分母界的辅助扭曲、控制单次提升的 Hecke 特殊值比，并支付补基与归一化代价；目标狄利克雷特征取平凡并不会自动删除它们。

转回零点谱，下面的例子把“计算正确”与“独立证明正性”分开：[第三章 §3.1](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1) 的凯莱判据可以用有限维负惯性指数精确读出，但矩阵本身仍由实际零点构造。

::: {.theorem #thm-ou-appb-mirror-gram-inertia title="有限镜像奇子空间的 Gram 惯性" lean="D5/S3/Midline/Cayley/FiniteMirrorKreinGramInertia.canonical_zeta_finite_mirror_gram_inertia"}
取库中无外部参数的典范表示 `zetaZeroData`，记其互异非平凡零点为 $\rho_n$、解析重数为 $m_n>0$。同高镜像指标置换 $\sigma$ 保持重数并满足 $\rho_{\sigma(n)}=1-\overline{\rho_n}$。对任意 $T\in\mathbb R$，定义

$$
\begin{aligned}
W_T&=\{n:|\rho_n-\tfrac12|\le T\},\\
R_T&=\{n\in W_T:n<\sigma(n)\},\\
\kappa_T&=\sum_{n\in R_T}m_n.
\end{aligned}
$$

在 $H=\ell^2(\{(n,k):k<m_n\};\mathbb C)$ 的标准基上，令 $J e_{n,k}=e_{\sigma(n),k}$、$[x,y]_J=\langle x,Jy\rangle$，并对 $n\in R_T$、$0\le k<m_n$ 取 $v_{n,k}=e_{n,k}-e_{\sigma(n),k}$。这些向量的实际 Gram 矩阵 $G_T=([v_{n,k},v_{r,l}]_J)$ 满足

$$
\begin{aligned}
G_T&=-2I,\\
n_-(G_T)&=\kappa_T,\\
n_-(G_T)>0
&\ \Longleftrightarrow\
\exists n\in W_T:\operatorname{Re}\rho_n\ne\tfrac12.
\end{aligned}
$$

这里 $n_-$ 按重数计负特征值，矩阵由 $\kappa_T$ 个镜像奇向量索引。窗口是谱半径窗 $|\rho-\tfrac12|\le T$，并非只限制 $|\operatorname{Im}\rho|$ 的高度窗。
:::

::: proof
每个非固定二元镜像轨道只取一个代表；不同代表及其镜像占据互不相交的标准基坐标，同一零点的不同重数副本也正交。因此这些向量的普通希尔伯特 Gram 矩阵为 $2I$，而 $Jv_{n,k}=-v_{n,k}$，故实际镜像 Gram 矩阵为 $-2I$。每个所选轨道贡献恰好 $m_n$ 个负特征值；镜像固定恰等价于零点在临界线上，且解析重数为正，得到最后的等价。完整证明由 Lean 内核检查。
:::

上面的冻结定理给出镜像 Gram 矩阵的精确惯性。由第三章的临界线定理 [@thm-ou-ch03-imported-rh]，每个非平凡零点都是镜像不动点。因此对每个 $T$ 都有 $\kappa_T=0$（本文推论，`ARGUED`）。

若通过有限个预解式方向观察一个厄米型，怎样保证负方向没有被遗漏？一个充分保证是这些方向张成整个待测空间。先看两点手算（`ARGUED`）：取支撑点 $x_0=0,x_1=1$、中心 $z=-1$，连续两阶倒数幂给出 $C=\begin{pmatrix}1&1\\1/2&1/4\end{pmatrix}$，且 $\det C=-1/4\ne0$。两个方向确实独立；一般情形由同一个 Vandermonde 机制控制。

::: {.theorem #thm-ou-appb-cauchy-jet-inverse title="互异支撑点的单中心 Cauchy 射流逆" lean="D5/S3/Analytic/GoldenTomography/CauchyFeatureRightInverse.cauchy_feature_right_inverse"}
设 $n\in\mathbb N$，复支撑点 $x_0,\ldots,x_{n-1}$ 两两互异，且 $z\in\mathbb C$ 满足每个 $x_a\ne z$。定义方阵

$$
C_{ak}=(x_a-z)^{-(k+1)},\qquad 0\le a,k<n,
$$

并令 $R$ 为库中 `cauchyJetFeatureRightInverse` 指定的矩阵逆。则

$$
CR=RC=I_n,
$$

且映射 $v\mapsto Cv$ 为单射。
:::

::: proof
令 $r_a=(x_a-z)^{-1}$，则 $C=\operatorname{diag}(r_a)V$，其中 $V_{ak}=r_a^k$。避开中心使每个 $r_a\ne0$，而平移后取倒数保持支撑点互异。因此对角因子与 Vandermonde 因子均可逆，矩阵逆同时给出左右逆和分析映射的单射性。完整证明由 Lean 内核检查。
:::

::: {.remark #rem-ou-appb-cauchy-source-rank title="射流分离谱值，源覆盖重数空间"}
以下算子解释与惯性推论是手工推导（`ARGUED`）。在上述条件下，对 $n$ 维单谱自伴算子 $K=\operatorname{diag}(x_a)$，设源向量 $s$ 的每个坐标 $s_a\ne0$。以 $(K-zI)^{-(k+1)}s$ 为列的矩阵为 $B=\operatorname{diag}(s_a)C$，故 $B^{-1}=R\operatorname{diag}(s_a^{-1})$。对任意厄米型 $Q$，二次型恒等式 $v^*B^*QBv=(Bv)^*Q(Bv)$ 与 $B$ 的双射性给出 $n_\pm(B^*QB)=n_\pm(Q)$：每个正定或负定子空间及其维数均可沿此双射来回传递。

有重谱值时，互异性只适用于不同谱值，不能把重数副本当成互异支撑点。精确地说，设有限维复内积空间上的自伴算子 $K$ 有 $q$ 个不同谱值，$P_\lambda$ 为对应谱投影，源为 $s_1,\ldots,s_p$，且 $z\notin\operatorname{spec}K$。则

$$
\begin{aligned}
\mathcal O&=\operatorname{span}\{(K-zI)^{-(k+1)}s_j:0\le k<q,\ 1\le j\le p\}\\
&=\bigoplus_{\lambda\in\operatorname{spec}K}
\operatorname{span}\{P_\lambda s_j:1\le j\le p\}.
\end{aligned}
$$

每个滤波向量都是右侧投影源的线性组合；反过来，对每个固定源用上述 $q\times q$ 射流矩阵的逆，可逐个取回 $P_\lambda s_j$。所以完整观测恰要求每个本征空间被投影源张成。单源在每个本征空间至多提供一个方向；增加射流阶数无法补出缺失的重数方向。

这里使用的是同一中心的连续倒数幂（即预解式对 $z$ 求导所得的归一化射流），不是任意采样列表，也不是仅给出 [第十二章](ch12-shared-arithmetic-clock.md#sec-ch12) 若干标量钟读数就已知这些向量或整个 Gram 矩阵。可逆性没有给出统一的误差放大界，更没有控制无限谱尾项。独立 RH 谱路线仍需从算术或几何构造正性并识别完整零点谱；有限个窗口的检查不能代替对所有 $T$ 的控制。
:::

即使观测覆盖全部方向，正性也要检验完整的二次型。若其中一块已知正定，可以先让这部分系数自由调整，只保留剩余端口的最小读数；这个读数由 Schur 补给出，而不是某个端口单独的对角读数。

::: {.theorem #thm-ou-appb-schur-attained-minimum title="正定内部块的 Schur 极小值" lean="D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least"}
设 $m,d\in\mathbb N$，$A\in\mathbb C^{m\times m}$ 为厄米矩阵，$B\in\mathbb C^{m\times d}$，$C\in\mathbb C^{d\times d}$ 为正定厄米矩阵。令

$$
H=\begin{pmatrix}A&B\\B^*&C\end{pmatrix},\qquad S=A-BC^{-1}B^*.
$$

对每个固定的 $x\in\mathbb C^m$，下列最小值实际达到：

$$
\min_{y\in\mathbb C^d}
\begin{pmatrix}x\\y\end{pmatrix}^{\!*}
H\begin{pmatrix}x\\y\end{pmatrix}=x^*Sx.
$$
:::

::: proof
正定性保证 $C$ 可逆，配方给出

$$
\begin{pmatrix}x\\y\end{pmatrix}^{\!*}H\begin{pmatrix}x\\y\end{pmatrix}
=x^*Sx+(y+C^{-1}B^*x)^*C(y+C^{-1}B^*x).
$$

第二项非负，取 $y=-C^{-1}B^*x$ 即为零，故 $x^*Sx$ 是值域中实际达到的最小元。完整证明由 Lean 内核检查。
:::

由此可作手工推导（ARGUED）：在 $C\succ0$ 的前提下，$H\succeq0$ 恰等价于 $S\succeq0$。一向由配方直接得出；另一向在每个固定 $x$ 的极小点检验 $H$。因此正定背景不会掩盖经过消元的负残差，但检验残差需要保留跨块读数 $B$。

有限维定理中的“最小值实际达到”在无限谱下需要单独证明。即使正则化后的 Schur 读数收敛，内部响应也可能逃出原希尔伯特空间。

::: {.example #ex-ou-appb-finite-schur-unattained title="有限 Schur 能量与未取得的下确界"}
以下是手工推导（`ARGUED`）。在实希尔伯特空间 $\mathcal H=\ell^2(\mathbb N_{\ge1};\mathbb R)$ 上，取标准基 $e_n$，令 $Ce_n=n^{-2}e_n$、$b=(n^{-2})_{n\ge1}$。算子 $C$ 有界、自伴且核为零；截断到前 $N$ 个坐标的有限秩算子 $C_N$ 满足 $\|C-C_N\|_{\mathrm{op}}=(N+1)^{-2}$，故 $C$ 紧。对 $a,x\in\mathbb R$、$y\in\mathcal H$ 与 $\varepsilon\ge0$，定义

$$
\begin{aligned}
q_\varepsilon(x,y)
&=ax^2+2x\langle b,y\rangle+\langle Cy,y\rangle
+\varepsilon\|y\|^2,\\
E&=\sum_{n=1}^\infty\frac1{n^2}<\infty.
\end{aligned}
$$

当 $\varepsilon>0$ 时，逐项配方给出实际极小点与残差

$$
\begin{aligned}
(y_\varepsilon)_n&=-\frac{x}{1+\varepsilon n^2},\\
s_\varepsilon&=a-\sum_{n=1}^\infty
\frac1{n^2(1+\varepsilon n^2)},\\
q_\varepsilon(x,y)&=x^2s_\varepsilon+
\langle(C+\varepsilon I)(y-y_\varepsilon),y-y_\varepsilon\rangle,\\
\min_{y\in\mathcal H}q_\varepsilon(x,y)&=x^2s_\varepsilon.
\end{aligned}
$$

这里 $y_\varepsilon\in\mathcal H$，因为其尾项的平方由 $x^2\varepsilon^{-2}n^{-4}$ 控制。和式逐项趋于 $n^{-2}$ 并被这一可求和序列控制，所以 $s_\varepsilon\to a-E$（$\varepsilon\to0^+$）。

然而，未正则化的配方是

$$
q_0(x,y)=(a-E)x^2+
\sum_{n=1}^\infty\frac{(y_n+x)^2}{n^2}.
$$

右侧和式有限，因为 $(y_n/n)_n$ 与 $(x/n)_n$ 均在 $\ell^2$。若 $x\ne0$，等号 $q_0(x,y)=(a-E)x^2$ 要求每个 $n$ 都满足 $y_n=-x$，这不是平方可和序列。对整数 $N\ge1$，取有限支撑向量 $y_n^{(N)}=-x$（$n\le N$）、$y_n^{(N)}=0$（$n>N$），则

$$
\begin{aligned}
\|y^{(N)}\|^2&=Nx^2,\\
q_0(x,y^{(N)})-(a-E)x^2
&=x^2\sum_{n>N}\frac1{n^2},\\
\frac{x^2}{N+1}
&\le q_0(x,y^{(N)})-(a-E)x^2\le\frac{x^2}{N}.
\end{aligned}
$$

最后一行由递减函数 $t^{-2}$ 的积分比较得到。因此每个固定 $x$ 都有 $\inf_y q_0(x,y)=(a-E)x^2$，但仅在 $x=0$ 时取得，且此时唯一极小点为 $y=0$。特别地，取 $a=E$，整个二次型在每个非零 $(x,y)$ 上严格为正，但固定 $x=1$ 的下确界仍是未取得的 $0$。

这恰好区分两种值域：$b=C^{1/2}(1/n)_n\in\operatorname{ran}C^{1/2}$，所以消元能量有限；若 $b=Cy$，则 $y_n=1$ 对每个 $n$ 成立，故 $b\notin\operatorname{ran}C$，无法实现极小点公式。正则化极小点也逐坐标趋于 $(-x)_n$，当 $x\ne0$ 时没有 $\mathcal H$ 中的范数极限。

约 $76\,000$ 行的 [`grh-compact`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/README.md) 给出的 RH 与 Dirichlet GRH 形式化证明，并不替代独立谱路线所需的算术构造与谱识别。本例只说明这种路线在无限维消元时必须区分能量收敛与极小点存在，不指定实际零点谱；一般 Dedekind、Hecke、Artin GRH 与零点单重性也不由上述 Dirichlet 结论解决。
:::

回到有限端口，联合调整可以把完整矩阵中的负方向压缩为一个残差读数。

::: {.example #ex-ou-appb-collective-schur-residual title="正定背景后的单个负残差"}
以下矩阵代入与显式见证是手工推导（ARGUED）。取整数 $n\ge3$、实数 $1/(n-1)<a<1/(n-2)$，记 $\mathbf1_k=(1,\ldots,1)^T$，并把一个端口与其余 $n-1$ 个端口分块：

$$
\begin{aligned}
H&=(1+a)I_n-a\mathbf1_n\mathbf1_n^*,\\
A&=1,\qquad B=-a\mathbf1_{n-1}^*,\\
C&=(1+a)I_{n-1}-a\mathbf1_{n-1}\mathbf1_{n-1}^*,\\
p&=1-(n-2)a>0.
\end{aligned}
$$

在 $\mathbf1_{n-1}$ 方向上，$C$ 的特征值为 $p$；在其正交补上为 $1+a>0$，故 $C\succ0$。于是 $C^{-1}\mathbf1_{n-1}=p^{-1}\mathbf1_{n-1}$，最后一个 Schur 残差为

$$
s=1-\frac{(n-1)a^2}{p}
=\frac{(1+a)(1-(n-1)a)}{p}<0.
$$

把保留端口的系数固定为 $x=1$，极小点及其完整读数为

$$
\begin{aligned}
y_{\min}&=\frac{a}{p}\mathbf1_{n-1},\qquad
w=\begin{pmatrix}1\\y_{\min}\end{pmatrix},\\
Hw&=\begin{pmatrix}s\\0\end{pmatrix},\qquad w^*Hw=s.
\end{aligned}
$$

等式 $Hw=(s,0)^T$ 还说明，在 $H$ 所定义的型下，这个残差方向与整个内部块正交。取 $n=3,a=3/4$，即得 $p=1/4$、$w=(1,3,3)^T$ 与 $w^*Hw=-7/2$。两个内部端口的块已正定，逐个端口的对角读数也都是 $1$，但经过联合调整的一个残差已足以否定整体正性。这需要完整的跨端口 Gram 读数，不能从若干标量算术钟读数直接推出；矩阵是代数模型，不指定实际零点，也不构造独立的 RH 正性证明。若 $C$ 只有正半定性，上述逆矩阵与极小值论证不再直接适用。
:::

::: {.remark #rem-ou-appb-schur-regularization title="正则化显露核方向的耦合"}
给奇异内部块加上小的正对角项，可以继续使用 [@thm-ou-appb-schur-attained-minimum]，但正则化的极小值未必有有限极限。以下精确分解与误差界是手工推导（`ARGUED`）。设 $m,d\in\mathbb N$，$A\in\mathbb C^{m\times m}$ 厄米，$B\in\mathbb C^{m\times d}$，$C\in\mathbb C^{d\times d}$ 半正定。令 $P_0$ 为到 $\ker C$ 的正交投影，$P_\lambda$ 为各个正谱值的谱投影，并定义

$$
\begin{aligned}
C^\dagger&=\sum_{\lambda>0}\lambda^{-1}P_\lambda,\\
S_\dagger&=A-BC^\dagger B^*,\\
S_\varepsilon&=A-B(C+\varepsilon I)^{-1}B^*,\qquad \varepsilon>0.
\end{aligned}
$$

所有求和仅遍历 $C$ 的有限个正谱值，下列极限均取 $\varepsilon\to0^+$。在每个谱子空间上取倒数，便得到

$$
\begin{aligned}
S_\varepsilon&=S_\dagger-\frac1\varepsilon BP_0B^*+E_\varepsilon,\\
E_\varepsilon&=B\left(\sum_{\lambda>0}
\frac{\varepsilon}{\lambda(\lambda+\varepsilon)}P_\lambda\right)B^*.
\end{aligned}
$$

取 $\gamma>0$ 使每个正谱值均不小于 $\gamma$；若 $C=0$，可任取 $\gamma>0$，此时和式为空且 $E_\varepsilon=0$。由于每个系数都在 $0$ 与 $\varepsilon/[\gamma(\gamma+\varepsilon)]$ 之间，

$$
\begin{aligned}
0&\preceq E_\varepsilon
\preceq\frac{\varepsilon}{\gamma(\gamma+\varepsilon)}B(I-P_0)B^*,\\
\|E_\varepsilon\|_{\mathrm{op}}
&\le\frac{\varepsilon}{\gamma(\gamma+\varepsilon)}
\|B(I-P_0)\|_{\mathrm{op}}^2.
\end{aligned}
$$

这里的范数均为欧氏算子范数。因此 $S_\varepsilon+\varepsilon^{-1}BP_0B^*$ 总在算子范数下趋于 $S_\dagger$，而未经补偿的 $S_\varepsilon$ 有有限矩阵极限恰当且仅当 $BP_0=0$，此时极限就是 $S_\dagger$，误差由上式控制。具体地，对每个固定保留向量 $x$，

$$
x^*S_\varepsilon x=x^*S_\dagger x
-\frac{\|P_0B^*x\|^2}{\varepsilon}+x^*E_\varepsilon x.
$$

若 $P_0B^*x\ne0$，该极小读数趋于 $-\infty$；否则趋于 $x^*S_\dagger x$。这也证明了矩阵极限的必要条件：$BP_0\ne0$ 时，其伴随 $P_0B^*$ 非零，必有前一种 $x$。对每个 $\varepsilon>0$，正则化的极小点是 $y_\varepsilon=-(C+\varepsilon I)^{-1}B^*x$，同一谱分解给出 $\varepsilon y_\varepsilon\to-P_0B^*x$，量出发散的内部响应。

一次固定尺度的正性检查只能认证 $H_\varepsilon=H+\operatorname{diag}(0,\varepsilon I)$。例如 $A=[1],B=[1],C=[0]$ 时，$S_\dagger=[1]$，但 $S_\varepsilon=[1-1/\varepsilon]$；$H_\varepsilon$ 在 $\varepsilon\ge1$ 时半正定，在 $0<\varepsilon<1$ 时不半正定。若能在趋零的一列 $\varepsilon$ 上证明 $H_\varepsilon\succeq0$，则逐个固定向量取极限才可推出 $H\succeq0$。这些有限维结论不给出跨谱窗口的统一正谱隙，也不识别实际零点谱；独立 RH 谱路线仍须另外控制完整观测、极限与谱尾项。
:::

::: {.example #ex-ou-appb-compact-schur-range title="没有核仍会发散的紧内部块"}
即使内部算子是单射，正谱值也可以无限趋近于零。设希尔伯特空间上的内部块 $C$ 有界且为正，取 $T=C^{1/2}$。固定保留系数 $x=1$ 后，能量的变动项是 $\|Ty\|^2+2\operatorname{Re}\langle b,y\rangle$。把 $-b$ 代入 Lean 判据可知，能量存在有限下界当且仅当 $b\in\operatorname{ran}C^{1/2}$，能取得下确界当且仅当 $b\in\operatorname{ran}C$。这里取算子的实际值域。下例对对角模型的正则化能量作手工计算（`ARGUED`）。 [值域判据的 Lean 证明](lean:D5/S3/HilbertOperators/SchurQuadraticRange.bounded_and_attained_iff)

在 $\mathcal H=\ell^2(\mathbb N_{\ge1};\mathbb C)$ 上，令 $e_n$ 为标准单位向量，取

$$
Ce_n=n^{-2}e_n,\qquad b=(n^{-1})_{n\ge1},\qquad
By=\langle b,y\rangle,\qquad B^*x=xb.
$$

内积对第二变量线性。由于 $\sum_{n\ge1}n^{-2}\le2$，$b\in\mathcal H$，故 $B:\mathcal H\to\mathbb C$ 有界。算子 $C$ 有界、自伴、正且单射。把它截断到前 $N$ 个坐标得到有限秩算子 $C_N$，并有 $\|C-C_N\|_{\mathrm{op}}=(N+1)^{-2}\to0$，所以 $C$ 紧。但 $\langle e_n,Ce_n\rangle=n^{-2}\to0$，不存在一致正下界。

取任意 $a\in\mathbb R$，令 $H=\begin{pmatrix}a&B\\B^*&C\end{pmatrix}$ 作用在 $\mathbb C\oplus\mathcal H$ 上，并记 $q(x,y)=\langle(x,y),H(x,y)\rangle$。对每个 $\varepsilon>0$，$C+\varepsilon I$ 有有界逆，配方给出

$$
\begin{aligned}
s_\varepsilon
&=\min_{y\in\mathcal H}\bigl(q(1,y)+\varepsilon\|y\|^2\bigr)\\
&=a-\langle b,(C+\varepsilon I)^{-1}b\rangle
=a-\sum_{n=1}^{\infty}\frac1{1+\varepsilon n^2}.
\end{aligned}
$$

极小点为 $y_\varepsilon=-(C+\varepsilon I)^{-1}b\in\mathcal H$；和式由 $\varepsilon^{-1}\sum n^{-2}$ 控制，因而每个固定正则化尺度的计算都合法。为量出趋零时的行为，取递减函数 $f_\varepsilon(t)=(1+\varepsilon t^2)^{-1}$。逐个单位区间比较面积，和式介于 $\int_1^\infty f_\varepsilon(t)\,dt$ 与 $\int_0^\infty f_\varepsilon(t)\,dt$ 之间；再用 $\int_0^1f_\varepsilon\le1$，得

$$
\begin{aligned}
\int_0^\infty f_\varepsilon(t)\,dt&=\frac{\pi}{2\sqrt\varepsilon},\\
\frac{\pi}{2\sqrt\varepsilon}-1
&\le\sum_{n=1}^{\infty}f_\varepsilon(n)
\le\frac{\pi}{2\sqrt\varepsilon},\\
a-\frac{\pi}{2\sqrt\varepsilon}
&\le s_\varepsilon\le a+1-\frac{\pi}{2\sqrt\varepsilon}.
\end{aligned}
$$

故 $s_\varepsilon\to-\infty$，且 $\sqrt\varepsilon\,s_\varepsilon\to-\pi/2$。这里 $\ker C=0$，没有核投影产生的 $\varepsilon^{-1}$ 极点；发散来自聚向零的正谱值。它也有有限支撑的直接见证：取 $y_n^{(N)}=-n$（$n\le N$），其余坐标为零，则

$$
q(1,y^{(N)})=a+2\operatorname{Re}\langle b,y^{(N)}\rangle
+\langle y^{(N)},Cy^{(N)}\rangle=a-2N+N=a-N.
$$

因此对任何固定 $a$，某个有限截断已出现负读数，且固定保留系数 $x=1$ 时下确界为 $-\infty$；这不是“每个有限截断均正而极限为负”的例子。

缺少的条件可在同一对角模型中精确写出。更一般地，若 $Ce_n=\lambda_ne_n$、$0<\lambda_n\le M<\infty$，且 $b\in\mathcal H$，则

$$
\lim_{\varepsilon\downarrow0}
\langle b,(C+\varepsilon I)^{-1}b\rangle
=\sum_{n=1}^{\infty}\frac{|b_n|^2}{\lambda_n}\in[0,+\infty].
$$

每项随 $\varepsilon\downarrow0$ 单调增加；任意有限部分和的极限给出下界，全部极限项的和给出上界，便证明了该等式，包括发散情形。右侧有限恰当且仅当 $(b_n/\sqrt{\lambda_n})_n\in\ell^2$，也就是 $b\in\operatorname{ran}C^{1/2}$。有限支撑向量均在此值域中，所以它的闭包是整个 $\mathcal H$；只要求属于闭包并无帮助。本例的商序列为 $(1,1,\ldots)\notin\ell^2$，故虽自动满足核兼容，仍不满足有限 Schur 极限所需的平方根值域条件。

这为 [§3.1](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1) 的独立谱路线划出一条具体边界：不能从有限维消元直接越过无限谱尾项。作为比较基线，[`lsernau/grh-lean` 的 `grh-compact`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/README.md) 以约 $7.6\times10^4$ 行代码覆盖经典 RH 与狄利克雷 GRH；它不提供这里所需的独立算子构造。本例也不指定实际零点谱，不证明或否定一般戴德金、Hecke 或 Artin GRH，不涉及零点单重性的解决。
:::

Schur 能量下确界有限时，内部响应仍可能无法取得它。给内部响应规定范数预算后，最优响应可以由正则化方程确定。在 Schur 算例中取 $T=C^{1/2}$，并以 $d=-b$ 为数据。

::: {.theorem #thm-ou-appb-schur-positive-budget title="每个正范数预算的唯一最优响应" lean="D5/S3/HilbertOperators/SchurTikhonovBudget.exists_unique_budget_pair"}
设 $T$ 是实或复希尔伯特空间之间的有界线性映射，$d$ 不在 $T^*T$ 的实际值域内。对每个 $R>0$，恰有一对 $(\varepsilon,y_\varepsilon)$ 满足 $\varepsilon>0$、$\|y_\varepsilon\|=R$ 且

$$
(T^*T+\varepsilon I)y_\varepsilon=d.
$$

闭球 $\|y\|\le R$ 内的任何其他点，其 $q(y)=\|Ty\|^2-2\operatorname{Re}\langle d,y\rangle$ 值都严格更大。
:::

::: proof
设 $0<\varepsilon<\eta$。把两个正则化方程相减，再用 $y_\varepsilon-y_\eta$ 配对。由 $T^*T$ 的正性得到

$$
\|y_\varepsilon-y_\eta\|^2\le\|y_\varepsilon\|^2-\|y_\eta\|^2.
$$

解的范数随参数增大而严格下降，并随参数连续变化。若在零端点仍有界，上式会使一列参数趋零的解满足柯西条件，极限便解出 $T^*Ty=d$。在另一端，$\varepsilon\|y_\varepsilon\|\le\|d\|$ 使范数趋于零。介值性与严格单调性共同给出每个正半径对应的唯一参数。在正则化的极小点处展开带惩罚项的二次型，即得球内每个其他点的正能量差。完整证明由 Lean 内核检查。
:::

无预算的能量下确界有限，当且仅当 $d\in\operatorname{ran}T^*$。下例对一个具体的谱计算趋近该下确界的速率。

::: {.example #ex-ou-appb-schur-norm-budget title="逼近 Schur 下确界的最优范数代价"}
下文手工推导趋近速率及其首项常数（`ARGUED`）。在实空间 $\mathcal H=\ell^2(\mathbb N_{\ge1};\mathbb R)$ 上仍取 $Ce_n=n^{-2}e_n$，但改取 $b_n=n^{-2}$。记 $E=\sum_{n\ge1}n^{-2}$。固定保留系数 $x=1$ 时，二次型 $q(1,y)=a+2\langle b,y\rangle+\langle Cy,y\rangle$（$a\in\mathbb R$）距下确界 $a-E$ 的能量差为

$$
D(y)=q(1,y)-(a-E)=\sum_{n=1}^\infty\frac{(y_n+1)^2}{n^2}.
$$

对每个 $y\in\mathcal H$ 此和式有限。它不能为零，因为那要求 $y_n=-1$ 对所有 $n$ 成立；截断该常数序列却可使它趋零。为求出范数预算下的最优逼近，令 $h>0$、$\varepsilon=h^2$，定义

$$
\begin{aligned}
(z_h)_n&=-\frac1{1+h^2n^2},\\
N(h)&=\|z_h\|^2=\sum_{n=1}^\infty\frac1{(1+h^2n^2)^2},\\
D(z_h)&=h^4\sum_{n=1}^\infty\frac{n^2}{(1+h^2n^2)^2}.
\end{aligned}
$$

向量 $z_h\in\mathcal H$，因为其坐标平方由 $h^{-4}n^{-4}$ 控制。逐坐标配方、再对收敛级数求和，得到

$$
\begin{aligned}
D(y)+h^2\|y\|^2
&=D(z_h)+h^2N(h)\\
&\quad+\sum_{n=1}^\infty(n^{-2}+h^2)(y_n-(z_h)_n)^2.
\end{aligned}
$$

这里 $d=-b$ 属于 $T^*$ 的值域，因为 $(-n^{-1})_{n\ge1}$ 是一个 $\ell^2$ 原像。它不属于 $T^*T$ 的值域，因为原像只能是常数序列 $-1$。由 [@thm-ou-appb-schur-positive-budget]，对每个 $R>0$，唯一满足 $N(h_R)=R^2$ 的 $h_R>0$ 给出极小点 $z_{h_R}$。

常数可由积分比较精确确定。取 $[0,\infty)$ 上的递减函数 $k(t)=(1+t^2)^{-1}$、$f(t)=(1+t^2)^{-2}$；代换 $t=\tan\theta$ 给出该区间上的积分分别为 $\pi/2$ 与 $\pi/4$。在长度为 $h$ 的区间上比较面积，利用 $k(0)=f(0)=1$，得

$$
\begin{aligned}
\frac\pi2-h&\le h\sum_{n\ge1}k(hn)\le\frac\pi2,\\
\frac\pi4-h&\le h\sum_{n\ge1}f(hn)\le\frac\pi4.
\end{aligned}
$$

由于 $hN(h)=h\sum f(hn)$、$D(z_h)/h=h\sum(k(hn)-f(hn))$，相减便得 $|D(z_h)/h-\pi/4|\le h$。因而当 $h\downarrow0$ 时，两者都趋于 $\pi/4$。特别地，正则化极小点 $y_\varepsilon=z_{\sqrt\varepsilon}$ 满足 $\sqrt\varepsilon\,\|y_\varepsilon\|^2\to\pi/4$。再记

$$
\begin{aligned}
M(R)&=\min_{\|y\|\le R}D(y)=D(z_{h_R}),\\
R^2M(R)&=\bigl(h_RN(h_R)\bigr)\frac{D(z_{h_R})}{h_R}
\longrightarrow\frac{\pi^2}{16}\qquad(R\to\infty).
\end{aligned}
$$

这里 $R\to\infty$ 强制 $h_R\downarrow0$。所以最优能量差为 $M(R)\sim\pi^2/(16R^2)$。直接取前 $N$ 个坐标为 $-1$、其余为零，只得到范数平方 $N$ 与误差 $\sum_{n>N}n^{-2}\sim1/N$；正则化把同阶误差的首项常数从 $1$ 降到 $\pi^2/16$，且上述配方证明它在全部可行向量中最优。

这量出了有限能量与可实现响应之间的差距：每个有限预算都能取得最优值，但任意趋近零能量差的向量列都须有范数趋于无穷。该算子模型没有识别实际零点谱；它提示独立 RH 谱路线必须给出所用响应的范数控制，不能只凭正则化能量收敛宣称取得极小值。
:::

谱尾项与响应预算之外，有限维可恢复性还留下一个观测问题：检出某个负方向，是否必须先准确重构指定的负方向？两点模型把这两种误差要求分开。

::: {.example #ex-ou-appb-optimal-negative-detection title="检测负方向与检验指定见证的精度分界"}
以下是完整的手工推导（`ARGUED`）。取精确节点 $1,u=1+h$，其中 $h>0$，固定读数尺度为

$$
\begin{aligned}
A_h&=\begin{pmatrix}1&u^{-1}\\1&u^{-2}\end{pmatrix},
&J_0&=\operatorname{diag}(1,-1),\\
K_h&=A_hJ_0A_h^*=\begin{pmatrix}a&b\\b&d\end{pmatrix},\\
a&=1-u^{-2},\quad b=1-u^{-3},\quad d=1-u^{-4}.
\end{aligned}
$$

三项 $a,b,d$ 均正。置 $\tau=a+d$、$\delta=h/u^2$，直接展开得 $\det K_h=-\delta^2$。解特征方程 $\lambda^2-\tau\lambda-\delta^2=0$，得唯一负特征值 $-\gamma_h$，其中

$$
\gamma_h=\frac{\sqrt{\tau^2+4\delta^2}-\tau}{2}>0.
$$

若 Hermitian 误差 $E$ 满足欧氏算子范数 $\|E\|_{2\to2}<\gamma_h$，取负特征值的单位特征向量 $v$，即有 $v^*(K_h+E)v\le-\gamma_h+\|E\|_{2\to2}<0$。在边界取 $E=\gamma_hvv^*$，则 $K_h+E$ 正半定，故这一范数下的严格阈值为 $\gamma_h$。

实际逐项认证 $|E_{ij}|\le\eta$ 时，也能求出整个矩阵保有负方向的锐阈值。对 $\eta\ge0$，置

$$
\begin{aligned}
D&=a+d+2b,\\
\eta_*&=\frac{\delta^2}{D}
=\frac{h}{(2u+1)(2u^2+u+1)},\\
t&=\frac{b+d}{D},\qquad w=(t,-(1-t)).
\end{aligned}
$$

因 $0<t<1$，有 $\|w\|_1=1$。二次型配方给出

$$
a s^2-2b s(1-s)+d(1-s)^2
=D(s-t)^2-\eta_*.
$$

因此 $w^*K_hw=-\eta_*$，而 $|w^*Ew|\le\eta\|w\|_1^2=\eta$；只要 $\eta<\eta_*$，每个允许的 Hermitian 扰动都仍有严格负方向。反过来，取

$$
E_*=\eta_*\begin{pmatrix}1&-1\\-1&1\end{pmatrix}.
$$

矩阵 $K_h+E_*$ 的对角元均正，且行列式为 $-\delta^2+\eta_*D=0$，所以它正半定。这个误差对每个 $\eta\ge\eta_*$ 都合法，证明上述严格阈值对整个负方向检测问题是锐的。

比较指定源方向的见证 $c_h=(u^2/h)(1,-1)$：它满足 $A_h^*c_h=(0,1)$ 与 $c_h^*K_hc_h=-1$。由 $|c_h^*Ec_h|\le\eta\|c_h\|_1^2$，其逐项误差保证的严格阈值为 $\eta_{\mathrm{fixed}}=h^2/(4u^4)$；取同形误差 $E=\eta_{\mathrm{fixed}}\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$ 即使该见证变为零。两种检测保证的差别在节点靠拢时尤为清楚：

$$
\begin{aligned}
\lim_{h\to0^+}\frac{\gamma_h}{h}&=\sqrt{10}-3,\\
\lim_{h\to0^+}\frac{\eta_*}{h}&=\frac1{12},\\
\lim_{h\to0^+}\frac{\eta_{\mathrm{fixed}}}{h^2}&=\frac14.
\end{aligned}
$$

由 $\tau/h=(u+1)(2u^2+1)/u^4\to6$、$\delta/h=1/u^2\to1$ 及显式阈值即得这些极限。检出某个负方向可容许线性尺度的误差，指定重构见证却只容许平方尺度；两种容差都随 $h\to0^+$ 消失。这些结论假定整个 Gram 读数的误差已获认证，不涵盖节点误差、无限谱尾项或仅有若干标量钟读数的情形。节点与矩阵是代数模型，不指定实际零点，也不提供独立的 RH 正性构造。
:::

带着有限维恢复、误差下检测与独立正性之间的这些区别，再读下表，各层证据各自承担的责任便清楚了。

| 证据层级与徽章 | 验证机制与数据来源 | 逻辑边界与公理责任 | 全书代表内容与交叉入口 |
| :--- | :--- | :--- | :--- |
| **第 1 层 · Lean 4 冻结内核锚点**（`LEAN ✓`） | `the-omega-institute/trureturing@dev` 所钉提交 [{commit}](trureturing:) 上的冻结声明（同时涵盖零公理 `OmegaInit`/`OmegaMath` 基座与经典 `Mathlib` 对照锚点） | 经 Lean 4 内核完整校验并写入 `Golden/Frozen/state/`；按所钉快照的公理元数据区分为零公理（`axioms: []`）、已记录标准公理侧与快照未记录公理闭包的冻结声明，实时计数见 [§B.4](#sec-ou-appb-live-stats) | 经典 RH 与狄利克雷 GRH（[@thm-ou-ch03-imported-rh]）、有理射影重叠与凯莱正交旋转、无 $\pi$ 哈尔矩与彼得—魏尔正交、有理拉格朗日—格拉姆与舒尔补极小、赫维茨 $F_3$ 伴随单射与模方 5 赫克谱界 |
| **第 2 层 · 原始证明的独立核验** | 2026 年 11 月 21 日 Lean FRO 与 Mathlib Initiative 联合确认的 [Alpöge 黎曼猜想形式化证明](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/) | 社区核验记录给出原始证明的来源。书中使用的移植版对应上一行的冻结声明。有限高度区间和物理模型各自另列证据 | [第三章](ch03-riemann-zeros-fejer-and-landau.md) 临界线零点谱底座与 [第十二章](ch12-shared-arithmetic-clock.md) 算术钟有限高度区间边界 |
| **第 3 层 · 书面证明与文献边界**（`ARGUED`） | 作者与评审逐行核验的代数、分析与组合证明（载于 `Ω复算说明.md` 与 9 份专题档案）及注明出处的文献定论 | 不佩戴 `LEAN ✓` 内核徽章；须满足前提透明、反例可核对，部分纯代数核心具备后续下沉 Lean 形式化的条件 | 单正谱迹 $r \le 189$ 凸性排除（[第五章](ch05-kinetic-trace-and-uv-ceilings.md)）、三代轮换 $\|[T,X]\|_{\mathrm{HS}} > 0.0414$ 与 42 圈 CP 下界（[第八章](ch08-flavor-hierarchy-and-ckm.md)）、Gauss–Radau 极值与伯恩斯坦证书框架（[第十二章](ch12-shared-arithmetic-clock.md)）及 PDG 实测输入边界 |
| **第 4 层 · 计算证书与数值实验诊断**（`NUM`） | 组织实验库 `trureturing-experiments`（`experiments/ch39-omega-research/replay/`）1,785 文件复算归档中的 `Fraction` / `python-flint`（Arb、`fmpq_mat`）断言脚本、`Init`-重放的 `ShellProjection.lean`（`rfl`），以及 `OMEGA//UNIFY` 交互实验室的浏览器实时数值诊断 | 精确有理、Arb 与 `rfl` 复算证书具零浮点舍入漂移保证，严格依赖所声明的输入区间与截断前提；实验室实时数值诊断（如有限相位网格上的双精度雅可比本征值计算）显式披露精度与抽样边界；上游独立 `ShellProjection.lean` 归此层，不并入 `trureturing@dev` 冻结统计 | 平方半径 17 九点壳压缩（[附录 A §A.2](appendix-a.md#sec-ou-appa-shell-projection)）、35 位第七时间码 `32071996606`（[第十二章](ch12-shared-arithmetic-clock.md)）、单调权 $> 1/4$ 排斥与 105 圈联合零点见证（[第十三章](ch13-winding-ladder-and-joint-vacuum.md)）、$38 \to 19$ 最小辅助记忆秩阶梯（[第十四章](ch14-624-channels-and-memory-rank.md)） |
| **第 5 层 · 模型内有效构造**（`MODEL`） | 明确写明全部额外表示、势函数、标尺与权重输入的有效构造（对应四问中 **4/4** 的模型内通过分支） | 严禁冒充无参数第一性原理推导；每条构造必须同页并列其外生自由度与灵敏度账单 | $r = 400$ 两圈规范交汇与秩五中性希格斯门户（[第 5–6 章](ch05-kinetic-trace-and-uv-ceilings.md)）、54 模矩阵希格斯味拟合与 $\mathrm{U}(1)_X$ 重子三重完备（[第 8–9 章](ch08-flavor-hierarchy-and-ckm.md)）、四层热核曲率窗（[第十一章](ch11-induced-gravity-and-dark-energy.md)）与 105 圈 100 维权族（[第十三章](ch13-winding-ladder-and-joint-vacuum.md)） |
| **第 6 层 · 第一性原理开放前沿**（`OPEN`） | 对应原书四问中 **0/4** 尚未从单一主联络无事后拟合导出的核心硬问题 | 严格保留未证状态，不附验证引用，为后续理论突破与形式化提供明确验收门槛 | 导出重阈值与电弱标度、从主联络选定站点方差分界并构造四维相互作用手征三代、导出共同味作用与动态质子选择定则、导出 $G_N$ 与暗能量以及建立自然非单调选权原理（汇总于 [第十五章](ch15-unified-verdict-and-open-roadmap.md) 与 [终章](coda.md)） |

### B.2.1 谱桥中的证据边界：镜像守恒与正定性 {#sec-ou-appb-mirror-unitarity}

[第三章的凯莱判据](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1)把临界线条件转成单位圆条件。函数方程还提供同高镜像 $\rho\mapsto1-\bar\rho$，但镜像守恒究竟保住了哪一种内积？这个问题让上表中的证据边界落到一个可以手算的谱模型上。

给定库中完整的 `ZeroData` $Z$，包括互异零点 $\rho_n$、精确解析重数 $m_n$、穷尽性、两种对称及局部有限性。令 $I_Z=\{(n,k)\in\mathbb N^2:k<m_n\}$，$H_Z=\ell^2(I_Z;\mathbb C)$。同高镜像保持重数，因而诱导坐标对合 $\sigma$ 与自伴对合等距算子 $(J_Z\psi)(v)=\psi(\sigma v)$。记 $[\psi,\phi]_Z=\langle\psi,J_Z\phi\rangle$，并令 $C_Z$ 为对角系数 $c_n=(\rho_n-1)/\rho_n$ 定义的有界凯莱算子。

::: {.theorem #thm-ou-appb-mirror-j-unitarity title="镜像凯莱守恒与严格负方向" lean="D5/S3/Midline/Cayley/CanonicalZetaCayleyJUnitary.zeroCayleyOperator_j_unitary D5/S3/Midline/Cayley/CanonicalZetaMirrorFundamentalSymmetry.mirror_odd_vector_strictly_negative"}
对任意上述 `ZeroData` $Z$，仅由零点的镜像对称即得

$$
C_Z^*J_ZC_Z=J_Z.
$$

若坐标 $v\in I_Z$ 满足 $\sigma v\ne v$，则其标准单位向量 $e_v$ 给出的镜像奇向量 $w_v=e_v-J_Ze_v$ 满足

$$
\operatorname{Re}[w_v,w_v]_Z<0.
$$
:::

::: proof
若 $c$ 为某坐标的系数，$c'$ 为其镜像系数，则 $c'=1/\bar c$，故 $\bar c c'=1$；逐坐标配对并求和即得算子恒等式。若 $\sigma v\ne v$，则 $w_v\ne0$ 且 $J_Zw_v=-w_v$，于是 $\operatorname{Re}[w_v,w_v]_Z=-\|w_v\|^2<0$。完整证明由 Lean 内核检查。
:::

::: {.example #ex-ou-appb-j-unitary-not-unitary title="不定内积守恒不保证普通酉性"}
以下为二维代数手算（`ARGUED`）。在 $\mathbb C^2$ 上取

$$
J=\begin{pmatrix}0&1\\1&0\end{pmatrix},\qquad
C=\begin{pmatrix}2&0\\0&1/2\end{pmatrix}.
$$

直接相乘得 $C^*JC=J$，而 $C^*C=\operatorname{diag}(4,1/4)\ne I$。向量 $w=(1,-1)$ 满足 $\langle w,Jw\rangle=-2$。这组矩阵只检验从 $J$-酉性推出普通酉性的逻辑，不声称来自实际的 $\zeta$ 零点。
:::

即使观测向量已经张成整个空间，检验哪些线性组合仍然重要。[@thm-ou-ch12-observation-inertia] 的右逆条件保证完整 Gram 矩阵保留惯性；只检验固定观测向量的两两主子矩阵，却可能遗漏必须联合所有端口才能看到的负方向。

::: {.example #ex-ou-appb-collective-gram-negativity title="所有真主子矩阵正定，整体仍可不定"}
以下为有限维手工推导（`ARGUED`）。先看三个端口：

$$
G_3=\begin{pmatrix}1&-3/4&-3/4\\-3/4&1&-3/4\\-3/4&-3/4&1\end{pmatrix}.
$$

每个二阶主子矩阵的特征值都是 $1/4,7/4$，严格为正。然而 $\mathbf1_3=(1,1,1)^T$ 满足 $G_3\mathbf1_3=-\mathbf1_3/2$，故 $\mathbf1_3^*G_3\mathbf1_3=-3/2<0$。三端口共同变化暴露了两两检验看不到的负方向。

这种现象可发生在任意端口数。设整数 $n\ge3$，记 $\mathbf1_n=(1,\ldots,1)^T$，取实数 $a$ 满足

$$
\frac1{n-1}<a<\frac1{n-2},\qquad
G_n=(1+a)I_n-a\mathbf1_n\mathbf1_n^*.
$$

对任意含 $m$ 个端口的非空主子矩阵，$1\le m\le n$，把向量分成 $\mathbf1_m$ 方向及其正交补，直接得到特征值

$$
1-(m-1)a\quad\text{（重数 }1\text{）},\qquad
1+a\quad\text{（重数 }m-1\text{）}.
$$

因此每个非空真主子矩阵都正定，而整体恰有一个负特征值 $1-(n-1)a$。上述开区间也恰好是这两个性质同时成立的参数范围：全体端口的共同方向要求左侧严格不等式，$n-1$ 个端口的共同方向要求右侧严格不等式。

它也能实现为一组张成整个空间的观测向量的实际不定 Gram 矩阵。令

$$
\begin{aligned}
P&=\frac{\mathbf1_n\mathbf1_n^*}{n},&J&=I_n-2P,\\
B&=\sqrt{1+a}\,(I_n-P)+\sqrt{(n-1)a-1}\,P.
\end{aligned}
$$

由 $P=P^*=P^2$，有 $J=J^*$、$J^2=I_n$，且 $B$ 在两个正交子空间上的系数均严格为正，故可逆。以 $b_j=Be_j$ 为观测向量，在形式 $[x,y]_J=x^*Jy$ 下相乘即得

$$
(b_i^*Jb_j)_{ij}=B^*JB
=(1+a)(I_n-P)-((n-1)a-1)P=G_n.
$$

所以缺失的并非源方向，而是联合端口的正性检验。这里的子矩阵只取固定观测向量的子列表，未检验它们的任意线性组合。对任意固定上限 $r\ge2$，取 $n=r+1$，便得到所有至多 $r$ 端口的主子矩阵正定而整体不定的例子；有限窗口的核正性须控制任意系数的完整二次型。这里的节点和矩阵取自代数模型；实际零点的位置见第三章的冻结定理 [@thm-ou-ch03-imported-rh]。
:::

完整 Gram 检验还须留意消元块的零方向。严格正定块可以直接求逆；奇异半正定块中的自配对为零方向，却仍可能与其余端口发生非零交叉配对。仅把逆换成伪逆，会漏掉这一障碍。

::: {.theorem #thm-ou-appb-singular-schur-refutation title="奇异角块的 Schur 反例" lean="D5/S3/Quantum/Completion/SingularSchurResidualRefutation.result"}
复厄米矩阵

$$
H=\begin{pmatrix}0&1\\1&1\end{pmatrix}
$$

不是半正定矩阵。
:::

::: proof
取 $w=(1,-1)^T$，直接计算得 $w^*Hw=-1<0$，与半正定性要求的每个二次型值非负矛盾。完整证明由 Lean 内核检查。
:::

把内部块放在前面，写成 $H=\begin{pmatrix}C&B^*\\B&A\end{pmatrix}$。此例有 $C=[0]$、$B=[1]$、$A=[1]$。以下残差计算为手工推导（`ARGUED`）：$C$ 的 Moore–Penrose 伪逆为 $C^\dagger=[0]$，所以 $A-BC^\dagger B^*=[1]$ 严格为正，但交叉块 $B$ 没有消去 $\ker C$。

::: {.remark #rem-ou-appb-singular-schur-range title="伪逆消元的核相容条件"}
以下一般判据及其证明为手工推导（`ARGUED`）。设 $p,q\in\mathbb N$，$C\in\mathbb C^{p\times p}$ 半正定，$A\in\mathbb C^{q\times q}$ 厄米，$B\in\mathbb C^{q\times p}$。令 $C^\dagger$ 在 $C$ 的正本征空间上取本征值的倒数，在 $\ker C$ 上取零，并置

$$
\begin{aligned}
H&=\begin{pmatrix}C&B^*\\B&A\end{pmatrix},\\
S&=A-BC^\dagger B^*.
\end{aligned}
$$

完整的有限维判据是

$$
H\succeq0
\quad\Longleftrightarrow\quad
\bigl(B(\ker C)=\{0\}\ \land\ S\succeq0\bigr).
$$

首先证明核条件不可省。若存在 $k\in\ker C$ 使 $u=Bk\ne0$，固定边界向量 $x=u$，取内部向量 $y=-tk$，其中 $t>0$，则

$$
\begin{pmatrix}y\\x\end{pmatrix}^*
H\begin{pmatrix}y\\x\end{pmatrix}
=u^*Au-2t\|u\|^2\longrightarrow-\infty.
$$

因此整体不半正定，且在这个固定 $x$ 上根本不存在有限的消元极小值。

反之，若 $B(\ker C)=\{0\}$，则 $\operatorname{Ran}B^*\subseteq(\ker C)^\perp=\operatorname{Ran}C$。谱分解给出 $CC^\dagger=C^\dagger C=P$，其中 $P$ 是到 $\operatorname{Ran}C$ 的正交投影，故 $CC^\dagger B^*x=B^*x$。展开平方即得，对任意 $x\in\mathbb C^q$、$y\in\mathbb C^p$，

$$
\begin{pmatrix}y\\x\end{pmatrix}^*
H\begin{pmatrix}y\\x\end{pmatrix}
=(y+C^\dagger B^*x)^*C(y+C^\dagger B^*x)+x^*Sx.
$$

第一项非负，且恰在 $y=-C^\dagger B^*x+k$、$k\in\ker C$ 时为零。因此对每个固定 $x$，极小值恰为 $x^*Sx$，所有极小向量也由此给出，判据两向均成立。这里的核条件等价于 $\operatorname{Ran}B^*\subseteq\operatorname{Ran}C$，也等价于 $B=BP$；它要求核方向与其余端口的交叉读数全部为零，不能靠删去零本征值代替。这些有限维代数结论不识别实际零点谱，也不提供独立的 RH 正性构造。
:::

识别负方向还涉及读数精度：即使有限观测代数上可逆，两个支撑点靠近时，逆映射也可能放大误差。下面的模型把“恢复全部方向”与“可靠认证一个负方向”分开；它使用完整的半双线性 Gram 读数，而非[第十二章](ch12-shared-arithmetic-clock.md)的若干标量钟读数。

::: {.example #ex-ou-appb-two-node-recovery-precision title="两点靠近时的恢复精度"}
以下全为手工推导（`ARGUED`），支撑点和矩阵均为代数模型，不指定实际零点。取 $h>0$、$u=1+h$，在中心 $0$ 对支撑点 $1,u$ 读取倒数一次与二次幂。固定节点与读数尺度，令未知复振幅 $x\in\mathbb C^2$ 的读数为 $y=A_hx$，其中

$$
\begin{aligned}
A_h&=\begin{pmatrix}1&u^{-1}\\1&u^{-2}\end{pmatrix},
&\det A_h&=-\frac{h}{u^2},\\
A_h^{-1}&=\frac1h\begin{pmatrix}-1&u\\u^2&-u^2\end{pmatrix},
&\|A_h^{-1}\|_{\infty\to\infty}&=\frac{2u^2}{h}.
\end{aligned}
$$

双侧相乘核对逆矩阵；其两行绝对值和分别为 $(1+u)/h$ 与 $2u^2/h$，后者因 $u>1$ 较大。若读数误差 $\|e\|_\infty\le\varepsilon$，其中 $\varepsilon\ge0$，则

$$
\|A_h^{-1}(y+e)-x\|_\infty\le\frac{2u^2}{h}\varepsilon.
$$

取 $e=(\varepsilon,-\varepsilon)$ 即达等号，所以在这一固定读数尺度下不存在与 $h$ 无关的统一误差放大界。

再取不定形式 $J_0=\operatorname{diag}(1,-1)$，记观测向量 $A_h^*e_1,A_h^*e_2$ 的 Gram 矩阵为 $K_h=A_hJ_0A_h^*$，其中 $e_1,e_2$ 为标准基。令

$$
\begin{aligned}
c_h&=(A_h^{-1})^*e_2=\frac{u^2}{h}(1,-1),\\
c_h^*K_hc_h&=-1.
\end{aligned}
$$

若已认证 Hermitian 读数 $\widehat K_h=K_h+E$ 的逐项误差满足 $|E_{ij}|\le\eta$，其中 $\eta\ge0$，则三角不等式给出

$$
\begin{aligned}
|c_h^*E c_h|&\le\eta\Bigl(\sum_i|(c_h)_i|\Bigr)^2
=\frac{4u^4}{h^2}\eta,\\
\eta<\frac{h^2}{4u^4}&\quad\Longrightarrow\quad c_h^*\widehat K_hc_h<0.
\end{aligned}
$$

误差 $E=\eta\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$ 达到该误差上界，并在阈值处使此见证的二次型恰为零。因此严格阈值对这个固定见证的逐项误差保证是锐的；它不声称是所有负方向检测方法的极限。精确可逆性适用于每个 $h>0$，而该认证所允许的 Gram 误差随 $h\to0$ 按平方尺度缩小；这里未控制节点误差或无限谱尾项。
:::

因此，函数方程给出的镜像守恒允许正、负方向相互配平；第三章单位圆条件要求的是每个凯莱系数自身的模长等于 $1$。把前者用于独立谱证明时，还须证明额外的正定性或相应的普通酉性条件。冻结定理给出了零点的位置。独立的希尔伯特—波利亚路线仍须构造满足上述正定性条件的算子。

### B.2.2 Theta 链：首步 Gram、整体体积与最弱方向 {#sec-ou-appb-theta-chain-volume}

**高斯标记包的绝对范数（`MODEL`）。** 取 $\mathbb Q(i)$ 上标准定号的 $U(1)$ 与 $U(3)$，将高斯格正包的混合坐标移到第二位，实处用 $L^2$ 单位化的 $t_2e^{-\pi\|t\|^2}$，有限处也取单位向量。固定紧子群补偿和商测度。参考作用在无穷处取权重一，在 $2$ 处取高斯单位剩余类特征的逆，奇素数处的极大紧子群固定真空。源特征抵消紧子群作用，Petersson 范数为一。有理点用计数测度，记 $V=\operatorname{vol}([U(3)])\operatorname{vol}(K)$，其中 $K$ 是源群各处极大紧子群之积。源紧商的体积为 $\operatorname{vol}(K)/4$。求标记向量的紧周期并取矩阵系数平均，得范数平方 $N$ 的区间 $0.848243130873<N/V<0.848243130874$（`NUM`）。[高斯格的归一化读数](appendix-b-hecke-frontier.md#ou-aux-theta-mixed-gram)

固定这份紧子群补偿。假设相对于参考伸缩的分裂处标量取自高斯范数一环面的自守酉特征，且它在无穷处、奇素数处的极大紧子群和模 $64$ 同余于 $1$ 的二进范数一单位上均平凡。二进范数一单位模 $64$ 后再商去高斯单位，得到由 $g=(-3+4i)/5$ 生成的 $16$ 阶循环群。对每个分裂素数 $p=a^2+b^2$（$a$ 奇、$b$ 偶），以 $q_p=(a+ib)/(a-ib)$ 定向分裂赋值，记 $q_p\equiv g^{\ell_p}\pmod{64}$。由特征在有理点上平凡，分裂标量只能取 $\nu_p=e^{-2\pi i j\ell_p/16}$，所有 $p$ 共用一个 $j\in\{0,\ldots,15\}$（`ARGUED`）。

令 $r_p=p^{-3/2}$。分裂处的真空配对在赋值 $k$ 上为 $r_p^{|k|}$，对各赋值求和得到因子 $(1-r_p^2)/|1-r_pq_p\nu_p|^2$。对不超过 $65537$ 的 $3258$ 个分裂素数作向外舍入的有理区间乘积，再计入整个尾积的界 $[374/375,375/374]$。十六个候选归一化范数平方与紧周期区间的距离全都超过 $9/10000$，最接近的候选落在 $(0.849967,0.854520)$（`NUM`）。若要用 Rallis 公式识别两边，须给出相容的整体 Weil 数据与自守分裂特征，沿用同一测度及局部配对，并核对 $2\cdot1<3$、`IsClean` 与源形式快速衰减。区间差排除了在这些识别条件下采用该类特征。若变动紧子群作用，则须重新计算源特征的补偿。[@thm-ou-ch03-rallis-bridge] · [紧周期、剩余类与有理区间证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7272125824)

在标量 Gram 模型中，若两项测量具有共同的绝对校准，互补投影的质量为 $N(1+Z)/2$ 与 $N(1-Z)/2$，相加即得与方位无关的 $N$。若每种模型的总质量报告的绝对误差小于 $9V/20000$，紧周期的报告区间与十六种乘积各自的报告区间都分开。区间乘积的舍入与无限尾项已计入范数差界。

单次提升的 Gram 配对可以因局部对称性而消失。以二进高斯格 $L=\mathbb Z_2[i]^3$ 为例，令 $K_j$ 为模 $(1+i)^j$ 的主同余子群，并在 $K_2/K_3$ 上记 $A=(g-I)/2\bmod(1+i)$。在前两个坐标上取酉变换 $(z_1,z_2)\mapsto((1-2i)z_1-2z_2,\,2z_1+(1+2i)z_2)/3$，固定第三个坐标。它属于 $K_2$，所得 $A$ 仅在 $A_{12}=A_{21}=1$ 处非零。在格模型的回拉作用下，八条 $K_3$ 不变陪集线均受它以 $+1$ 作用。特征 $\chi(g)=(-1)^{A_{11}+A_{12}}$ 在此取 $-1$。因此，若 theta 提升为 $K_3$ 不变并与这一局部 Weil 作用相容，其 $\chi$ 投影的 Petersson 范数为零。在 Rallis 公式的假设下，将投影提升与原提升的配对代入该公式便可计算这个范数平方。紧凑证明把提升与回落排成三角形，加权方块交换律让长链的 Gram 计算递归到各行首步，归一化代价则由同一个分级谓词记录。 [第三章 §3.1.1 的 Rallis 公式](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge) · [二进高斯格算例的手工推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7265063481)

::: {.theorem #thm-ou-appb-theta-chain-gram title="加权三角链的首步 Gram 因子化" lean="D5/S3/Zeros/GRH/New/Exchange/TriangleNorms.IsTriangle.inner_weightedChain_eq D5/S3/Zeros/GRH/New/Exchange/TriangleNorms.IsTriangle.eq_zero_of_weightedChain"}
以下取所引声明的 $U=V$、$s=\operatorname{id}$ 特例。设 $V$ 为有限维复内积空间，$F_{i,r}$ 为复内积空间，$j_i:V\to F_{i,0}$ 为线性等距嵌入，$t\in I$ 为参数，$m\in\mathbb N$。给定线性箭头

$$
\begin{aligned}
a_{t,i,r}&:F_{i,r}\longrightarrow F_{i,r+1},\\
b_{t,i,r}&:F_{i,r+1}\longrightarrow F_{i+1,r},
\end{aligned}
$$

非零自然数权重 $w_{t,r}$、命题 $G$ 与谓词 $M(N,c)$（$c:I\to\mathbb C$）。假设完整的 `IsTriangle m w M a b j G` 成立，且 $G$ 成立。这里的结构要求加权方块交换律、首步伴随与回落非退化律、$G$ 下的相容伴随律，以及 $M(0,1)$ 和代价的乘积封闭律；不能只保留箭头的单射性。记

$$
A_{t,i,n}=(w_{t,n-1}a_{t,i,n-1})\circ\cdots\circ
(w_{t,0}a_{t,i,0})\circ j_i,\qquad A_{t,i,0}=j_i.
$$

设 $S_{t,k}\in\operatorname{End}_{\mathbb C}V$ 对所有 $k<m$、$t\in I$ 与 $x,y\in V$ 满足首步公式

$$
w_{t,0}\langle a_{t,k,0}j_kx,a_{t,k,0}j_ky\rangle
=\langle x,S_{t,k}y\rangle.
$$

则 $i+n\le m$ 时 $A_{t,i,n}$ 单射。若 $i+n=m$，存在函数 $\kappa:I\to\mathbb C$ 满足 $M(n^2,\kappa)$，且对每个 $t$ 存在 $T_{t,i,n}\in\operatorname{End}_{\mathbb C}V$，使对所有 $x,y\in V$ 有

$$
\begin{aligned}
\det T_{t,i,n}&=\prod_{k=i}^{m-1}\det S_{t,k},\\
\langle A_{t,i,n}x,A_{t,i,n}y\rangle
&=\alpha_{t,i,n}\langle x,T_{t,i,n}y\rangle,\\
\alpha_{t,i,n}&=\kappa(t)\frac{w_{t,0}w_{t,1}^{\,n}}{w_{t,n}}.
\end{aligned}
$$

内积对第一变量共轭线性；$M(n^2,\kappa)$ 只记录所给谓词，未自行指定任何数值上界。
:::

::: proof
链长为零时用等距嵌入与恒等算子。递归步骤用加权方块交换律将回落箭头移过链，再用相容伴随律把两端内积化为短一层的公式。首步回落的非退化性逐层给出单射性；行列式的乘法性给出首步因子乘积，代价封闭律累计为 $n^2$。完整证明由 Lean 内核检查。
:::

下面的体积与稳定性比较是手工推导（`ARGUED`）。固定 $t,i,n$ 且 $i+n=m$，令 $d=\dim_{\mathbb C}V\ge1$、$A=A_{t,i,n}$、$\alpha=\alpha_{t,i,n}$，按递增顺序记奇异值为 $0<\sigma_1\le\cdots\le\sigma_d$。内积恒等式给出 $A^*A=\alpha T_{t,i,n}$，从而

$$
\begin{aligned}
\Delta:=\det(A^*A)
&=\alpha^d\prod_{k=i}^{m-1}\det S_{t,k}>0,\\
\Delta&=|\alpha|^d\prod_{k=i}^{m-1}|\det S_{t,k}|
=\prod_{r=1}^d\sigma_r^2.
\end{aligned}
$$

第一行右侧虽写成复数乘积，却由左侧保证是正实数；不应擅自把 $\kappa$ 当作正实数。$\sqrt\Delta$ 是 Hermitian 体积伸缩因子；转为算术格的余体积还须采用该格的实维数与测度约定。

这正是紧凑证明的实际接口：[`Data.volume_iota_eq_prod_liftVolume`](lean:D5/S3/Zeros/GRH/New/Rows/RowVolume.Data.volume_iota_eq_prod_liftVolume) 调用三角链公式，并结合 Hecke 限制、维数比较与层级归一化，把行空间上整条提升的 Gram 行列式分解为单次提升的体积因子和归一化代价。[紧凑证明源码](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Rows/RowVolume.lean#L37)保留了该分解调用三角链公式的上下文。余体积进入算术行列式论证，并不要求它已经控制每个方向的响应。

最弱方向需要额外的上界。若已分别证明 $\Delta\ge\delta>0$ 与 $\|A\|_{\mathrm{op}}\le L$（$L>0$），则

$$
\begin{aligned}
\delta\le\prod_{r=1}^d\sigma_r^2
&\le\sigma_1^2L^{2(d-1)},\\
\|Ax\|&\ge\frac{\sqrt\delta}{L^{d-1}}\|x\|.
\end{aligned}
$$

这个转换是锐的：在 $0<\delta\le L^{2d}$ 时，$\operatorname{diag}(\sqrt\delta/L^{d-1},L,\ldots,L)$ 取等号。若只固定行列式，二维模型 $A_\varepsilon=\operatorname{diag}(\varepsilon,\varepsilon^{-1})$（$0<\varepsilon\le1$）始终有 $\Delta=1$，但 $\sigma_1=\varepsilon\to0$。因此跨算术参数的一致恢复界还需同时控制 $\delta,L,d$。这个手算模型没有指定实际 theta 提升或黎曼零点；它说明把算术体积公式转成独立谱构造中的强制正性时，还必须提供哪一类定量输入。

### B.2.3 辅助二次扭曲：让素数余项看见零点 {#sec-ou-appb-twist-noncancellation}

[第三章的 theta 提升](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge)最终服务于素数余项的单侧上界。为什么以经典 $\zeta$ 为目标时仍保留二次域？关键在于余项变换所记录的是两组零点重数之差；若两组在同一点相消，单靠变换便看不见那个零点。约 $76\,000$ 行的[紧凑版证明](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/GUIDE.md)用辅助扭曲的零密度估计解除这种抵消，未把 RH 作为输入。

记 $\widetilde L_\xi=\operatorname{entireL}(\xi)$：非主特征时为 $L(s,\xi)$，主特征时为 $(s-1)L(s,\xi)$ 的整延拓。令 $m_\xi(s)=\operatorname{ord}_s\widetilde L_\xi\in\mathbb N$。对素数 $d$，写 $\chi_d(n)=(n/d)$，$\xi\chi_d$ 表示库中的 `quadTwist`，其模数为原模数乘 $d$。对 $M\ge1$，令 $R_{d,M}(x)=\operatorname{primeError}(d,M,x)$；它将权重 $\Lambda(n)(1-\chi_d(n))$ 在 $n\equiv1\pmod M$ 上的平滑素数和减去对数主项及 `logDerivMean` 给出的常数。下面三条接口分别控制极点、选择扭曲和排除极点。

::: {.theorem #thm-ou-appb-twist-polar-bridge title="素数余项的极点、无零扭曲与单侧 Landau 引理" lean="D5/S3/Zeros/GRH/New/Endgame/PrimeError.isPolar_primeError D5/S3/Zeros/GRH/Lib/Analytic/QuadraticTwist/ZeroFreeTwist.zero_density_quadTwist D5/S3/Zeros/GRH/Lib/Analytic/QuadraticTwist/ZeroFreeTwist.exists_entireL_quadTwist_ne_zero D5/S3/Zeros/GRH/Lib/Analytic/Landau/PolarLandau.IsPolar.landau"}
1. 设 $d$ 为素数，$d\equiv7\pmod8$，$M\ge1$ 且 $(M,d)=1$。则 $E(v)=R_{d,M}(e^v)$ 满足 `IsPolar`，其在 $\operatorname{Re}s>2$ 上的变换

   $$
   \Phi_{d,M}(s)=\int_0^\infty R_{d,M}(e^v)e^{(1-s)v}\,dv
   $$

   有亚纯延拓，在 $\operatorname{Re}s>0$ 内至多有简单极点，留数函数为

   $$
   r_{d,M}(s)=\frac{\sum_{\xi\bmod M}\bigl(m_\xi(s)-m_{\xi\chi_d}(s)\bigr)}{\varphi(M)s(1-s)}.
   $$

   减法在 $\mathbb C$ 中进行。`IsPolar` 还包含 $E$ 可测、$|E(v)|\le Ce^v$（$v\ge0$）与 $(s-1)\Phi_{d,M}(s)$ 在 $\operatorname{Re}s\ge1$ 附近解析；在 $s=1$ 该乘积取值为 $0$，故此处无极点，显示公式按库中除以零得 $0$ 的约定解释。

2. 设 $N\ge1$、$\eta>0$、$y\in\mathbb R$，$\xi$ 为模 $N$ 的复特征。令 $B_{\xi,\eta,y}(x)$ 计数不超过自然数 $x$、满足 $d\equiv7\pmod8$ 与 $(N,d)=1$ 的素数 $d$，其中存在 $s\in\mathbb C$ 使 $\operatorname{Re}s\ge1/2+9\eta$、$|\operatorname{Im}s|\le y$ 且 $\widetilde L_{\xi\chi_d}(s)=0$。则

   $$
   B_{\xi,\eta,y}(x)=O_{N,\xi,\eta,y}\bigl(x^{1-\eta/2}\bigr)
   \qquad(x\to\infty,\ x\in\mathbb N).
   $$

   再取 $\beta>1/2$ 与单位类 $a\in(\mathbb Z/N\mathbb Z)^\times$。假设每个满足 $d\equiv a\pmod N$ 的素数 $d$ 都有 $d\equiv7\pmod8$ 与 $(N,d)=1$。则存在这样的素数 $d$，使对**所有**模 $N$ 的特征 $\xi$ 及所有 $s\in\mathbb C$，都有

   $$
   \operatorname{Re}s\ge\beta,\quad |\operatorname{Im}s|\le y
   \quad\Longrightarrow\quad \widetilde L_{\xi\chi_d}(s)\ne0.
   $$

3. 设实函数 $E$ 与留数函数 $r$ 满足 `IsPolar`，$b>0$。若每个实数 $x>b$ 都满足 $\operatorname{Re}r(x)\ge0$，且对所有充分大的 $v$ 有 $E(v)\le e^{(b-1)v}$，则 $\operatorname{Re}\rho>b$ 时 $r(\rho)=0$。
:::

::: proof
第一款用特征正交性将素数和的变换写为对数导数之差；对数导数在零点的留数就是解析重数。第二款先由三线论证与二次特征均方估计得到坏素数的零密度界，再与单位同余类中的素数相比较；有限多个特征可以同时处理。第三款将单侧上界转为正测度的 Laplace 变换，利用其实轴收敛边界的奇点性质排除右侧极点。完整证明由 Lean 内核检查。
:::

**为什么总能选到辅助素数？（手工推导，`ARGUED`）** 固定第二款的 $N,\beta,y$，其中 $y\ge0$，选取

$$
0<9\eta<\min\{1,\beta-1/2\},\qquad \delta=\eta/2>0.
$$

令 $\mathcal B_{\beta,y}$ 为某个模 $N$ 特征的二次扭曲在目标半条带有零点的合条件素数集。因为 $1/2+9\eta<\beta$，每枚坏素数都被某个 $B_{\xi,\eta,y}$ 计入。模 $N$ 只有 $\varphi(N)$ 个复特征，故有限并集界给出

$$
\#\{d\le x:d\in\mathcal B_{\beta,y}\}
\le\sum_{\xi\bmod N}B_{\xi,\eta,y}(x)
\le Cx^{1-\delta}\qquad(x\ge x_0).
$$

常数 $C,x_0$ 允许依赖 $N,\eta,y$。仅说坏素数在整数中密度为零，还不足以同稀疏的素数比较；这里严格的幂次节省给出更强的可求和性。对充分大的整数 $k$，

$$
\sum_{\substack{2^k<d\le2^{k+1}\\d\in\mathcal B_{\beta,y}}}
\frac{\log d}{d}
\le C\,2^{1-\delta}(k+1)\log2\;2^{-k\delta}.
$$

右侧对 $k$ 可求和，有限低端项也有限。[选择定理的证明](lean:D5/S3/Zeros/GRH/Lib/Analytic/QuadraticTwist/ZeroFreeTwist.exists_entireL_quadTwist_ne_zero)调用 Mathlib 的 `not_summable_residueClass_prime_div`：对单位类 $a$，$\sum_{d\equiv a\pmod N,\ d\ \mathrm{prime}}(\log d)/d$ 发散。该类的每枚素数都满足第二款的同余与互素条件，因此扣去坏素数后仍发散。合格辅助素数遂有无穷多枚，可避开任何预先指定的有限集合；这是上述计数界与发散性之间的手工推论。

量词次序是先固定 $N,\beta,y$，再选择 $d$，同一个 $d$ 同时处理全部模 $N$ 特征。该估计没有给出同一个 $d$ 对所有高度与所有 $\beta>1/2$ 的统一选择，也没有给出有效的最小 $d$ 界：$\beta\downarrow1/2$ 时所选 $\eta$ 必须趋于 $0$，而高度 $y$ 进入三线论证中紧区域上的 Mellin 因子下界及起始门槛。固定有限高度的存在性正好足以检测一枚给定的假想偏轴零点。

**经典 $\zeta$ 的标量检测器（手工推导，`ARGUED`）。** 第一款可以取 $M=1$，此时只有一个特征，$\widetilde L_1(s)=(s-1)\zeta(s)$。但不能把第二款的选择模数也直接设成 $N=1$：模 $1$ 的唯一同余类包含所有素数，并不强制 $d\equiv7\pmod8$。取 $N=8,a=7$，则假设成立。给定 $\beta>1/2$ 与 $y\ge0$，第二款选出一个 $d$，使模 $8$ 主特征 $\xi_0$ 的扭曲在指定半条带上无零点。

从绝对收敛的 Euler 乘积并经解析延拓，得到

$$
L(s,\xi_0\chi_d)=(1-2^{-s})L(s,\chi_d).
$$

这里 $d\equiv7\pmod8$ 给出 $\chi_d(2)=1$；扭曲非主，故这里的 $L$ 就是相应的 $\widetilde L$。当 $\operatorname{Re}s>0$ 时，$|2^{-s}|<1$，Euler 因子不为零。因此所选 $d$ 也使模 $d$ 的 $L(s,\chi_d)$ 在同一半条带无零点。这个 Euler 因子比较是上述接口之间的手工推导，并非第二款另行陈述的结论。

**同一辅助素数兼顾分裂与不抵消（手工推导，`ARGUED`）。** 为使这一检测器与[第 3 章](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge)的候选几何模数 $N_0=1680$ 相容，固定 $\beta>1/2,y\ge0$，取选择模数 $S=18480$。同余类 $a=9239$ 是模 $S$ 的单位：$S=16\cdot3\cdot5\cdot7\cdot11$，$a\equiv7\pmod{16}$，且模每个奇素因子均为 $-1$。该类每枚素数都有 $d\equiv7\pmod8$ 与 $(S,d)=1$，因此第二款能选出一枚 $d$，使全部模 $S$ 特征的扭曲在指定半条带上同时无零点。

写 $d=9239+18480k$，其中 $k\in\mathbb N$，则 $d+1=840(11+22k)$，故

$$
d\equiv839\pmod{1680},\qquad d\equiv-1\pmod{11},\qquad
1680\mid2(d+1),\quad1680\nmid d+1.
$$

对 $K=\mathbb Q(\sqrt{-d})$，补充律给出 $\chi_d(2)=1$。在 $p=3,5,7,11$ 处，二次互反律给出 $\chi_d(p)=(-d/p)=(1/p)=1$。于是所有小于 $13$ 的素数均分裂，包含从 $N_0$ 中删去的 $11$。而 $N_1=N_0\,3^{\lfloor\log_3 r\rfloor+5}2^r$（$r\in\mathbb N$）的素因子仍只可能是 $2,3,5,7$。

在 $S$ 上的选择也控制 $N_0$ 所需的扭曲。对模 $N_0$ 特征 $\xi$，记其升到模 $S$ 的特征为 $\xi^\uparrow$。由 Euler 乘积及解析延拓，

$$
L(s,\xi^\uparrow\chi_d)
=\bigl(1-\xi(11)11^{-s}\bigr)L(s,\xi\chi_d).
$$

因 $d\nmid S$，两侧扭曲均非主特征；其中已使用 $\chi_d(11)=1$。当 $\operatorname{Re}s>0$ 时，$|\xi(11)11^{-s}|\le11^{-\operatorname{Re}s}<1$，故两者在此区域的零点一致。每个 $\xi^\uparrow$ 都在选择范围内，因此同一枚 $d$ 使所有模 $1680$ 特征的扭曲无零点。对标量余项 $M=1$，所选模 $S$ 主特征给出

$$
L(s,\xi_{0,S}\chi_d)
=\prod_{p\in\{2,3,5,7,11\}}(1-p^{-s})L(s,\chi_d).
$$

这些因子在同一右半平面也都不为零。

这不以 RH 为前提，将局部分裂修补与解析选择接在同一枚素数上。它没有给出 $N_0=1680$ 下其余 theta 构造，也没有给出 $R_{d,M}$ 的算术上界。若沿用原判据的量词次序，只需先在所需余项模数 $M$ 上，对细化同余类中的每枚 $d$ 证明该上界，再调用选择；起始门槛可以依赖 $d$。所引紧凑版判据使用同一个公共模数；把选择模数改为 $S$，不会自动把 $R_{d,S}$ 的界转为 $R_{d,1680}$ 或 $R_{d,1}$ 的界。这里的同余与 Euler 因子组合是手工推导，不是已经验证的替代证明，也未给出紧凑版源码的实测缩减。

**分裂条件保护的几何估计。** 回到原来的完整 `Parameters`（仍要求 $18480\mid N_0$），[`thetaProducts_normal_form`](lean:D5/S3/Zeros/GRH/New/Curve/ThetaProducts.thetaProducts_normal_form)在非分裂素数处取 $|\varpi|_p=p^{-\rho_p}$；惰性情形 $\chi_d(p)=-1$、尺度 $r=1$ 时，给出形式幂级数恒等式 $\Theta(\varpi Z)=\exp(\kappa\Psi(Z))V(Z)$，其中 $\Psi,V$ 整、$\Psi(0)=0$、$|\kappa|_p=p^{1-1/(p-1)}$，且 $\Psi$ 的模极大理想导数精确记录奇数次 Frobenius 配对。这里 $\rho_p=1/(p^2-1)$（惰性）或 $1/(2(p-1))$（分歧）。正规形的证明把 $p\ge13$ 传给形式参数的系数估计；它不只是要求指数参数 $|\kappa|_p>1$。

::: {.theorem #thm-ou-appb-frobenius-depth title="Frobenius 配对给出的六份系数下界" lean="D5/S3/Zeros/GRH/New/Curve/DepthPairs.exists_hasLargeSplit_of_pairs"}
设 $P$ 满足原库的完整参数条件，固定层 $s$、素数 $p$ 及到 $\mathbb C_p$ 的局部嵌入，且 $\chi_d(p)\ne1$。指标为 $X=\Phi_s\times\{*\}$；$|\alpha|=\sum_x\alpha_x$。取 $\Theta\in P.\operatorname{thetaProducts}(s,1,1,\{*\})$ 且 $\Theta(0)=1$，非负函数 $N$ 定义在 $X$ 上的多重指标上。假设 `IsCarriedBy(N,1,Θ)` 与 `IsCarriedBy(N,5,Θ⁻¹)`：对 $H=\Theta$ 或 $\Theta^{-1}$ 的每个系数 $H_\alpha$，可将 $\alpha$ 分成相应的 $1$ 或 $5$ 份，使各份 $N$ 值之积至少为 $|H_\alpha|_p$。给定多重指标 $n$ 与 $i,y:\Phi_s\to\mathbb N$，假设库中的完整 `IsFrobPacking(p,n,i,y)` 条件成立（将 $n_\sigma=n_{(\sigma,*)}$ 识别）。则存在 $b,\tau\le n$ 及六个多重指标 $\alpha_1,\ldots,\alpha_6$，满足

$$
\begin{aligned} |b|&=\sum_\sigma y_\sigma(p^{i_\sigma}+1),\qquad |\tau|=\sum_\sigma y_\sigma,\qquad\sum_{j=1}^6\alpha_j=b,\qquad \prod_{j=1}^6N(\alpha_j)\ge p^{(1-1/(p-1))|\tau|+\rho_p|b|+\sum_{x\in X}v_p(\tau_x!)}. \end{aligned}
$$
:::

::: proof
正规形中的单位导数系数允许沿选定配对逐次取射流；配对的排斥条件避免更早的奇数次 Frobenius 项抵消最低项，容量条件保证所需多重指标不超过 $n$。指数因子每次贡献 $p^{1-1/(p-1)}$，撤销变量缩放贡献 $p^{\rho_p|b|}$，普通导数与 Taylor 系数之间的阶乘给出最后一项。将所得系数与 $\Theta^{-1}$ 相乘，非阿基米德三角不等式选出一个乘积项；$1+5$ 份承载假设给出六份分解。完整证明由 Lean 内核检查。
:::

配对并非任意选择。记 $w_\sigma=\operatorname{nominalWeight}(\sigma)$、$F(p)=\operatorname{forcedPart}(p)$；[`Data.exists_isFrobPacking`](lean:D5/S3/Zeros/GRH/New/Curve/DepthPairs.exists_isFrobPacking)在完整 `Data` 与 $w_\sigma\le n_\sigma\le w_\sigma+x^{42}$ 下构造它，并将损失控制在 $F(p)+\sum_\sigma v_p(\operatorname{depthLossInt}(n_\sigma))$；第一种备选还要求 $\chi_d(p)=-1$ 与每个 $i_\sigma=1$；两种界分别比较 $\sum_\sigma(v_p(n_\sigma!)-y_\sigma)$ 或 $\sum_\sigma((1/(p-1)-\rho_p)n_\sigma+4b_2-y_\sigma)$。这一步也使用 $p\ge13$。上述定理允许分歧素数，但此时非零 $y_\sigma$ 不被允许，不能把惰性正规形直接套到分歧情形。

外部紧凑源码的 [`Data.depth_indicator_jet`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Rows/GluedFormTheta.lean#L33)把六份界补成十二份射流，并吸收 `depthLossInt` 等损失：在其完整假设下，同一个 $t\ne0$ 的所有复共轭满足 $|\sigma(t)|\le e^{fm_0b/k}$（$m_0=\operatorname{Data.m}$），且对每个素数、局部嵌入与允许模数，存在原文规定的缩放后 Taylor 系数 $a_\alpha$，在每个 $\sigma$ 处总阶恰为 $m_\sigma$，使 $|\iota_p(\kappa_0^{12}(\prod_\sigma m_\sigma!)a_\alpha/t)|_p\ge p^{-F(p)}$，其中 $\kappa_0=\operatorname{vacuumScale}$、$F=\operatorname{forcedPart}$。这是外部源码接口（`EXT-LEAN`），不借用上方定理的徽章。模数 $1680$ 的重参数化须保留或重新证明这些带常数、阶乘与统一 $t$ 的界；补回小素数分裂只恢复了它们的一项输入，尚不能实例化仍含 $18480\mid N_0$ 的原参数结构。

现在假设 $\rho$ 是 $\zeta$ 的一个零点，$1/2<\beta<\operatorname{Re}\rho<1$；取 $y=|\operatorname{Im}\rho|$，再选择 $d$。设其解析重数为 $m\ge1$，则

$$
r_{d,1}(\rho)=\frac{m}{\rho(1-\rho)}\ne0.
$$

对实数 $\beta<x<1$，同一个无零扭曲使 $r_{d,1}(x)=m_1(x)/(x(1-x))\ge0$；对 $x\ge1$，Dirichlet $L$ 函数在该半平面的经典非零性及 $s=1$ 的正则化给出留数为 $0$。若还能证明所选 $d$ 满足 $R_{d,1}(X)\le X^{\beta-1}$（所有充分大的 $X$），第三款便迫使 $r_{d,1}(\rho)=0$，产生矛盾。这里要求的是单侧上界，无须绝对值界；其起始门槛允许依赖 $d$。

这个组合明确了算术估计要完成的任务；它本身没有补出新的 $M=1$ 算术上界。紧凑版的 [`entireL_ne_zero_of_primeError_le`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Endgame/OneSidedCriterion.lean#L28)实际在相容的共同模数下处理全部特征：无零扭曲消掉留数和中的全部负项，而任一目标零点贡献正整数重数。Brox 的固定模数余项衰减作用于估计端，并不代替这一步非抵消选择。简单的是变换的极点，$m$ 仍可大于 $1$；因此这不证明零点单重性，也不把 Dirichlet 论证扩展为一般 Dedekind、Hecke 或 Artin GRH，更不构成独立于原算术证明的人类证明。

## B.3 各章实验、影片与静态图 {#sec-ou-appb-media-map}

从本章实验卡可打开完整工作台。各章影片提供双语镜头菜单，可按主题选看。

| 实验室代号与实验卡 ID | 核心实验对象与实时读数 | 正文嵌入章 | 综合工作台入口 |
| :--- | :--- | :---: | :---: |
| **`OMEGA//PHASE`** | 虚轴夹角、临界线、凯莱旋转与三重对称 | [2](ch02-quaternion-clocks-and-haar-zeros.md), [3](ch03-riemann-zeros-fejer-and-landau.md), [8](ch08-flavor-hierarchy-and-ckm.md), [9](ch09-proton-stability-and-baryon-triality.md) | 点卡下方的全屏链接 |
| **`OMEGA//BALANCE`** | 阈值投影、左右迹权与等深真空 | [4](ch04-gauge-crossings-and-monotone-barriers.md), [5](ch05-kinetic-trace-and-uv-ceilings.md), [6](ch06-higgs-portals-and-electroweak-scale.md) | 点卡下方的全屏链接 |
| **`OMEGA//CURVATURE`** | 铰链角亏与四层真空抵消 | [10](ch10-regge-gravity-and-spin2.md), [11](ch11-induced-gravity-and-dark-energy.md) | 点卡下方的全屏链接 |
| **`OMEGA//UNIFY`** · `shell-clocks` · `closest-pair` | 十九点贝伦德球壳（$r^2 = 867$，底层 135 原边）的弦类与双钟相位。最近点对卡比较三颗完整对角壳的最短平方弦长 | [第一章](ch01-behrend-shell-and-frequencies.md) | [第十五章](ch15-unified-verdict-and-open-roadmap.md) |
| **`OMEGA//UNIFY`** · `three-gen-gap` | 五种荷质量谱随双钟角滑动，实时对比站点方差分界 $T$、固定分界 $9$ 与全环面三轻模共同谱隙 $(8.685, 9.6)$ | [第七章](ch07-chiral-three-generations.md) | [第十五章](ch15-unified-verdict-and-open-roadmap.md) |
| **`OMEGA//UNIFY`** · `clock-bands` | 共同算术钟前六项约束下的三高度带 $B$ 谱权浓缩（$>99.931\%$）与第七项 35 位码分离 | [第十二章](ch12-shared-arithmetic-clock.md) | [第十五章](ch15-unified-verdict-and-open-roadmap.md) |
| **`OMEGA//UNIFY`** · `winding-ladder` | 529 面双钟作用的 $19 \to 21 \to 27 \to 31 \to 36 \to 105$ 绕数阶梯与单调权 $> 1/4$ 能隙 | [第十三章](ch13-winding-ladder-and-joint-vacuum.md) | [第十五章](ch15-unified-verdict-and-open-roadmap.md) |
| **`OMEGA//UNIFY`** · `memory-rank` | 旧壳修正弦距截止 $D$ 滑动下的 $38 \to 19$ 三时钟最小辅助记忆秩阶梯与 $D = 392$ 对称槛 | [第十四章](ch14-624-channels-and-memory-rank.md) | [第十五章](ch15-unified-verdict-and-open-roadmap.md) |
| **`OMEGA//UNIFY-BRIDGE`** · `nyquist-projection-bridge` | 三维三元球平滑素旋子螺线（`1×` 零误差）对比平直切轴 $1 + x^2 = 1/\kappa$ 误差放大与 $\operatorname{Re}(\rho) = 1/2$ 投影桥 | [§15.5](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md) | [§15.5](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md) |
| **`OMEGA//UNIFY-BRIDGE`** · `four-step-gram-adelic-seesaw` | 正定格拉姆协体积、阿代尔乘积下界与尺度 $X = 64$ 处 $E_{64}(m) = 64/m + m$ 的 $m_* = 8$ 平方根拉锯锁定 | [§15.5](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md) | [§15.5](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md) |
| **`OMEGA//UNIFY-BRIDGE`** · `heap-equivalence-double-orthogonality` | 极小圆弧无源流群等价 $(a,b)\sim_\Omega(c,d)$、一次正交空间展开（$\kappa=1/2$）与两次正交时间闭合（$\kappa=0$） | [§15.5](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md) | [§15.5](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md) |
| **`OMEGA//UNIFY-BRIDGE`** · `taiji-clifford-hopf-s-arc` | 三维真太极 $\kappa_+ = \kappa_- = 1/2$ 克利福德环面、$\mathrm{Lk} = +1$ 霍普夫互锁与零 $\pi$ 太极 S 弧 $\frac{1}{2}+\frac{1}{2}\equiv 1$ | [§15.5](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md) | [§15.5](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md) |
| **`OMEGA//UNIFY-BRIDGE`** · `hexagram-mod4-gates-and-red-lines` | 64 卦双侧 $\Omega\text{-FRACTRAN}$ 模 4 门 `8 + 24 + 32 = 64` 分裂、$M_6 = 30{,}030$ 罗宾裕度与三大 `OPEN` 红线 | [§15.5](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md) | [§15.5](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md) |

下表逐一索引全书全部 **9 幅双语定制语义静态图**：

| 序号 | 静态图脚本标识 | 所属章节 | 图景主题与关键数学边界 |
| :---: | :--- | :---: | :--- |
| 1 | `ou-five-volumes` | [前言](README.md) | 五卷全景路线图：从十九点贝伦德球壳与黎曼零点入口经五卷直抵 `4/4` 模型见证与 `0/4` 零拟合总账 |
| 2 | `ch01-behrend-shell` | [第一章](ch01-behrend-shell-and-frequencies.md) | 十九点贝伦德球壳单位球投影、极点 $(17, 17, 17)$、六条三点循环轨道与最短弦 $12$ 及双钟弦 $724, 804$ |
| 3 | `ch03-zero-window-landscape` | [第三章](ch03-riemann-zeros-fejer-and-landau.md) | 第 `#11431` 枚零点相对 `#11628` 的中点隔离、Fejér 四阶矩占比与三条谐波相位亏额对数时间窗 |
| 4 | `ch05-gauge-threshold-boundaries` | [第五章](ch05-kinetic-trace-and-uv-ceilings.md) | 标量阈值族 $r \le 189$ 排除、$r = 400$ 与自旋配平 $r \approx 8.53$ 交汇及 $3.9Q / 14Q / 20Q / 30Q$ 微扰紫外上界 |
| 5 | `ch07-three-generation-gap` | [第七章](ch07-chiral-three-generations.md) | 五荷单步磁拉普拉斯全环面三轻模共同谱隙 $(8.685, 9.6)$、公共截断 $9$ 与 $(1, \omega, \omega^2)$ 循环特征标 |
| 6 | `ch11-vacuum-balance-sensitivity` | [第十一章](ch11-induced-gravity-and-dark-energy.md) | 从普朗克标度至 $10^{-122}$ 暗能量的对数曲率阶梯、紫外截止变号门槛与四层 $(-1, 3, -3, 1)$ 矩抵消模板 |
| 7 | `ch12-arithmetic-clock-bands` | [第十二章](ch12-shared-arithmetic-clock.md) | 六项时间强迫的三高度带浓缩（$>99.931\%$）与第七拍 $35$ 位预测码 `32071996606` vs. 参考码 `32071992476` |
| 8 | `ch13-winding-threshold-ladder` | [第十三章](ch13-winding-ladder-and-joint-vacuum.md) | 529 面双钟绕数阶梯（$\le 18, 19, 21, 27, 31, 36, 105$）、非增权 $> 1/4$ 能差与联合零点见证 `#2,306,888,100,085` |
| 9 | `ch14-memory-rank-staircase` | [第十四章](ch14-624-channels-and-memory-rank.md) | 平方弦距截止 $D$ 下的三时钟最小辅助记忆秩阶梯（$38 \to 19$）、$D = 392$ 循环对称门槛与 $D = 512$ 时钟跳变 |

## B.4 全书实时形式化统计 {#sec-ou-appb-live-stats}

遵循本仓库“源文件唯一真理、统计产物编译期自动生成”的契约，本节不手工抄录任何定理或环境总数，而是直接嵌入构建工具依据 `trureturing.lock.json`（所钉 `trureturing@dev` 提交 [{commit}](trureturing:)）实时编译的全书形式化证据摘要表：

::: {.stats src="summary"}
:::

覆盖本书全部正文与媒体引用的冻结声明完整索引（附所钉提交上的源码逐行链接）由构建流水线按需独立生成；条目被纳入统计索引并不改变其所属的认识论层级。

::: {.stats src="declarations" display="link" format="html"}
查看编译生成的完整声明索引
:::

查阅上方动态统计与声明索引时，请始终严守编译统计与数学证明责任之间的清晰边界：

::: {.remark #rem-ou-appb-epistemic-boundary title="动态统计与证据责任的边界"}
上方的实时汇总与声明索引精确记录本书在所钉 `trureturing@dev` 提交上引用的机器核验声明、公理分布与环境频次；但索引收录、统计汇总或三维交互演示本身从不替代数学证明，也不将 `ARGUED`、`NUM`、`MODEL` 或 `OPEN` 结论升级为 `LEAN ✓`。同样，[附录 A](appendix-a.md) 中的上游 Python / Arb 证书与独立 `Init`-重放文件 `ShellProjection.lean` 属于第 4 层计算证据（`NUM`），与 `trureturing@dev` 冻结声明分账管理；核查任一命题时，请始终回到对应章节的完整前提与边界条件。
:::
