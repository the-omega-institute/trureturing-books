# 附录 I 自守 Theta 提升、Hecke 特征谱与 CM Weil 正性证书 {#sec-ou-appi}

本附录集中收录围绕[第三章 §3.1.1 Rallis 桥](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge)展开的自守谱与算术正性技术证书。与普通欧氏希尔伯特空间中的非负范数不同，自守 theta 提升通过 Petersson 与 Rallis 混合内积把复谱体积与有限素数处的整性结合起来，使体积比转化为算术高度；同时通过 Hecke 算子特征多项式与 CM（复乘）显式公式检验 Weil 正性的短窗边界。[第三章的凯莱实验与影片](ch03-riemann-zeros-fejer-and-landau.md)给出零点谱端的临界线判据。

在数学物理与已知物理体系中，本附录与**量子混沌谱迹公式（Selberg / Gutzwiller / Weil 素周期—零点对偶）、自守与模形式 Hecke–Ramanujan 谱隙（二维共形场论与三维纯引力配分函数的谱界核心工具）以及格拉姆／舒尔正定性反演方法**直接呼应，构成[附录 B.5](appendix-b-known-physics-atlas.md)第十条已知物理支柱的自守算术侧翼，并对接姊妹卷《OMEGA 数学》[第十二章](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-math/zh/ch12-algebraic-extensions-and-schur-positivity.md)与[第十五章](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-math/zh/ch15-rational-hecke-ramanujan-spectrum.md)。

## 已认证的基线与开放前沿：2026 年 11 月 29 日快照 {#sec-ou-appi-sota}

这组专题以 Levent Alpöge 证明的 [`grh-compact` 紧凑改写版](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/README.md)为比较基线。2026 年 11 月 25 日的固定快照含 $794$ 个 `src/` Lean 文件、$112{,}827$ 个物理行；排除空行与注释后为 $76{,}149$ 个代码行。这一口径只计项目源码，不包括 Mathlib 依赖。源码精简不能仅与最初的 $175{,}187$ 模块发行版比较；还须计入替代证明及其依赖，才能确认是否低于紧凑版基线。

认证的对象是定理陈述。[第三章的冻结定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)引用本书所钉 `trureturing@dev` 提交 [{commit}](trureturing:) 的 [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis)、[`LFunction_ne_zero_of_half_lt_re`](lean:D5/S3/Zeros/GRH.LFunction_ne_zero_of_half_lt_re) 与 [`LFunction_eq_zero_re`](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re)。它们给出经典 RH，以及任意模数、包括非本原特征在内的狄利克雷族：右半平面不消失排除主特征在 $s=1$ 的极点；临界线结论量化开带 $0<\operatorname{Re}s<1$ 内的零点。绿色 `LEAN ✓` 只覆盖这些冻结声明的精确结论。公理闭包为 `propext`、`Classical.choice` 与 `Quot.sound`，不属于零公理结果。

[紧凑版导读](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/GUIDE.md#2-folders-and-reading-order)按三项输入组织证明：短形式、足够多的形式，以及整形式必须长。Brox 的固定模数素数定理路线（11 月 26 日）简化解析终局；Rubinstein 的 v1.5 纲要（11 月 27 日，§6）报告把 $18480$ 换为 $1680$ 的重编译。[第三章的接口比较](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge)区分这两项工作，并保留 $d=839,p=11$ 对直接替换的障碍。纲要与外部重编译报告提供来源，不会自动改变本书钉版的参数、冻结签名或公理审计。

**引用卡片。** 公共 SOTA 基线是 11 月 25 日的 `grh-compact` 快照：它是需要超越的紧凑源码，而不是更早的 175,187 模块发行版。三个绿色锚点是[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)、[狄利克雷右半平面不消失](lean:D5/S3/Zeros/GRH.LFunction_ne_zero_of_half_lt_re)与[狄利克雷临界线零点](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re)。每个链接都指向所钉 `trureturing@dev` 修订中的冻结定理 GID；`LEAN ✓` 只适用于该声明及其精确量词。Brox 的固定模数路线与 Rubinstein 的 $18480\to1680$ 报告是简化方向，不是替代性的冻结证明；$d=839,p=11$ 的分裂障碍仍待解决。一般 Dedekind／Hecke／Artin GRH、零点单重性与对关联、独立谱构造，以及独立完整的人类可读证明，仍为 `OPEN`。

| 对象 | 现有结论 | 仍需完成的义务 |
| --- | --- | --- |
| 经典 $\zeta$ 与全部狄利克雷 $L$ 函数 | 上述冻结 GID 的 RH 与 Dirichlet GRH，`LEAN ✓` | 使用时保留非平凡零点、开临界带与主特征极点的范围。 |
| 戴德金 $\zeta_K$ | [每个有限阿贝尔 $K/\mathbb Q$](appendix-i-cyclic-hecke-cutouts.md)由完整本原 Dirichlet 分解得到，属书面推论（`ARGUED`） | 一般数域 ERH 仍为 `OPEN`；任意基域上的循环扩张比 $\mathbb Q$ 上阿贝尔更广。 |
| 一般 Hecke、Artin 及高秩自守 $L$ 函数 | [I.2 的范数下降与三次预解式例子](appendix-b-hecke-frontier.md#sec-ou-appb-cubic-hecke)明确哪些因子尚未归约 | 对不可约二面体因子以及更一般的非阿贝尔、高秩族建立新的零点控制，`OPEN`。 |
| ζ 零点单重性、完整对关联与独立谱构造 | 临界线定理允许正的解析重数 | 证明 $m(\rho)=1$、完整对关联，或不预设零点位置的算术算子及其谱识别，分别为 `OPEN`。 |
| 独立完整的人类可读证明 | 已有导读与 A/B/C 至终局的纲要 | 独立给出并核验全部 A/B/C 算术输入；纲要与 Lean 内核验收承担不同义务，`OPEN`。 |

单重性的区别可直接手算（`ARGUED`）。局部写 $f(s)=(s-\rho)^m g(s)$，其中 $m\ge1$ 且 $g$ 全纯、$g(\rho)\ne0$，便有 $f'/f=m/(s-\rho)+g'/g$。对每个 $m$，对数导数的极点都是简单极点；重数由留数记录。因此，排除偏离中线的极点并不强迫中线零点单重。同样，[I.3–I.6 的 CM 有限支撑证书](#sec-ou-appi-index)只覆盖所列测试域；任意支撑的 Weil 正性仍须补证，不能借用 Dirichlet GRH 的绿色徽章。

## 共用真空的有限 Wick 配对：重复模式如何计数 {#sec-ou-appi-finite-wick}

`ARGUED` **手工推导，未在 Lean 中编译。** 要把素数网格与玻色谱模型相连，先要回答一个有限问题：同一模式可以同时出现两次时，平方根占据因子究竟计算了什么？以下计算不使用 RH、GRH 或素数定理；它只比较两个明确的有限矩阵。

取非空有限模式集 $i=1,\ldots,q$，能量 $0<t_i\le1$、质量 $a_i>0$，并置

$$
\nu=\sum_{i=1}^q a_i\delta_{t_i},\qquad
M=\sum_{i=1}^q a_i,\qquad d=\max_{1\le i\le q}a_i.
$$

每条臂的顶点是非零占据向量 $\mathbf n\in\mathbb N^q$，满足 $\sum_i n_it_i\le1$；两条臂共用唯一真空 $\Omega$。两臂之间仅能经过真空。对允许的加粒子边，实对称矩阵 $B$ 的权重为

$$
B_{\mathbf n,\mathbf n+\mathbf e_i}
=\sqrt{a_i(n_i+1)}.
$$

真空边使用同一公式的 $\mathbf n=0$，每条臂各有一份；矩阵对角线为零。因最小能量为正，顶点集有限。将每个 $n_i$ 限为 $0$ 或 $1$，得到主子矩阵 $H$，称为硬核模型。定义根处的矩

$$
\beta_k=\langle\Omega,B^k\Omega\rangle,\qquad
\eta_k=\langle\Omega,H^k\Omega\rangle.
$$

### 配对、能量与每次游程的臂选择 {#sec-ou-appi-wick-pairings}

给定 $\{1,\ldots,2m\}$ 的完全配对 $\pi$，把每对 $j=(u_j,v_j)$ 定向为 $u_j<v_j$：前者创造粒子，后者湮灭粒子。记

$$
\begin{aligned}
O_r(\pi)&=\{j:u_j\le r<v_j\},\qquad 0\le r\le2m,\\
P_\pi&=\left\{\mathbf t\in[0,1]^m:
\sum_{j\in O_r(\pi)}t_j\le1\text{ for every }r\right\}.
\end{aligned}
$$

$e(\pi)$ 是 $|O_r(\pi)|$ 离开零后首次回到零的游程数。精确公式为

$$
\beta_{2m}=\sum_{\pi}2^{e(\pi)}
\int_{[0,1]^m}\mathbf1_{P_\pi}(\mathbf t)
\,d\nu(t_1)\cdots d\nu(t_m),\qquad m\ge1.
$$

为核对重复模式的重数，展开从真空返回真空的占据路径。对固定模式 $i$，每一占据层被向上、向下穿越的次数相等。因此所有创造因子与湮灭因子的乘积，等于每次湮灭前该模式占据数的乘积，再乘 $a_i$ 的创造次数次幂。占据数恰好是在当时仍活跃的同模式粒子中选择湮灭对象的方式数。给粒子的创造时刻作标记，再把每次湮灭与所选标记配对，便逐项得到上式；重复模式已经计入，不另乘或除阶乘。

每个非空游程只能留在一条臂内，回到真空后才可重新选臂，所以恰有 $2^{e(\pi)}$ 种选择。每步的总能量是活跃粒子的能量之和，所有截断条件恰为 $P_\pi$。这里臂的二选一属于整个游程，不属于每条边。

### 硬核约束只排除同时活跃的重复标签 {#sec-ou-appi-wick-collisions}

把积分展开为模式标签 $i_1,\ldots,i_m$ 的有限和后，$\eta_{2m}$ 使用同一公式，但要求

$$
i_j\ne i_k\quad\text{whenever }j\ne k
\text{ and }[u_j,v_j)\cap[u_k,v_k)\ne\varnothing.
$$

硬核路径每次湮灭时，只有唯一活跃的同模式创造标记可与之配对。寿命不交叠的粒子仍可复用同一模式；要求所有配对标签全局互异会误删合法路径。两矩阵按粒子数奇偶分为二部，故奇数阶根矩均为零，且 $\beta_0=\eta_0=1$、$\beta_2=\eta_2=2M$。

对 $m\ge2$，所有差异均落在至少一对标签相等的对角线上。固定两标签后，去掉能量约束所给的上界为

$$
\sum_i a_i^2 M^{m-2}\le dM^{m-1}.
$$

共有 $(2m-1)!!$ 个完全配对、至多 $\binom m2$ 对标签，且 $2^{e(\pi)}\le2^m$。所有项非负，故并集上界给出

$$
0\le\beta_{2m}-\eta_{2m}
\le2^m(2m-1)!!\binom m2\,dM^{m-1}.
$$

这包括同模式出现四次、六次及更多次的全部路径。四阶时还能直接得到更精确的等式：

$$
\begin{aligned}
\beta_4&=4M^2+4\sum_{i,j}a_ia_j\mathbf1_{\{t_i+t_j\le1\}},\\
\beta_4-\eta_4&=4\sum_i a_i^2\mathbf1_{\{2t_i\le1\}}.
\end{aligned}
$$

三个配对中，$(12)(34)$ 有两次游程，贡献 $4M^2$；$(13)(24)$ 与 $(14)(23)$ 各有一次游程，并要求两粒子同时容纳。单模式、质量 $a$ 时，硬核四阶矩总是 $4a^2$；玻色四阶矩在 $t\le1/2$ 时为 $8a^2$，在 $t>1/2$ 时为 $4a^2$。能量边界取等号时仍保留双占据路径。

### 这一有限计算在素数网格中提供哪一步？ {#sec-ou-appi-wick-native-boundary}

令 $X\ge2$、$L=\log X$，用全部素数 $p\le X$ 作模式，并取

$$
t_p=\frac{\log p}{L},\qquad
a_p=\frac{(\log p)^2}{pL^2}.
$$

硬核占据恰是乘积不超过 $X$ 的无平方因子素数集。因此 $H$ 正好是共用根的两臂无平方因子图：边 $n\leftrightarrow np$ 满足 $p\nmid n$、$np\le X$，权重为 $\log p/(\sqrt p\,L)$。模式的最大质量满足

$$
d_L\le\frac{4}{\exp(2)L^2},
$$

因为 $v^2\exp(-v)$ 在 $v\ge0$ 上的最大值为 $4/\exp(2)$。在另行给出 $M_L$ 一致有界的算术估计后，上述碰撞界使每个固定阶根矩的差趋于零。它本身不给出无限维算子范数收敛，也没有识别全部谱。

从这里走向完整 Weil 形式，仍须逐项提供原生光滑检验函数的精确局部化、全部素数幂与对臂边的算术控制、连续场的谱与算子范数比较，以及同一检验域上的 Gamma／极点项估计。这些是独立接口；本节没有把它们编译为 Lean 定理。有限配对不构成独立 RH 证明，不延伸到一般 Dedekind／Hecke／Artin GRH，也不推出零点单重性。它解释的是直接算术谱路线中一项可核查的组合机制，与上面的既有冻结基线各有明确范围。

## I.0 专题目录与证据边界 {#sec-ou-appi-index}

专题沿“**局部素数系数界与公共前因子（I.1、I.1.1） $\to$ Hecke 特殊值、中心特征与 GRH 范数下降边界（I.2–I.2.5） $\to$ CM 显式公式、Weil 局部化与多层舒尔证书（I.3–I.6）**”递进组织：

| 分节 | 专题入口 | 核心内容 | 对应的数学物理与算术谱角色 |
| :---: | :--- | :--- | :--- |
| **I.1** | [惯性素数处的局部系数界](appendix-b-inert-theta-coefficients.md) | 惯性素数上 theta 提升局部系数的整性与幅度界 | 局部非阿基米德因子对自守谱体积比的整性约束 |
| **I.1.1** | [Theta 链的公共前因子与绝对尺度](appendix-i-common-prefactor-composites.md#sec-ou-common-prefactor) | 原 seesaw 公共因子、清分母、绝对尺度与同一行的提升复合 | 在原 Good、自由等级与有效输入条件下连接局部系数和同一族的体积界 |
| **I.2** | [Hecke 特殊值、范数下降与 GRH 边界](appendix-b-hecke-frontier.md) | 伴随 theta 提升的混合 Rallis 公式、分裂处 Hecke 多项式正交分离、凯莱零点相位增益与有限阶角色范数下降到 Dirichlet GRH 的精确边界 | 自守 Hecke 算子谱分离、Rallis 内积与既有 GRH 覆盖边界 |
| **I.2.1** | [所选级别的中心特征与 Hecke 投影](appendix-b-hecke-central-characters.md) | 选定主等级上的中心特征标分解与 Hecke 本征子空间投影 | 中心对称扇区约化与 Hecke 谱投影算符 |
| **I.2.3** | [循环类域与有限阶 Hecke 的零点边界](appendix-i-cyclic-hecke-cutouts.md) | 完整局部因子、循环切出、非负零点阶数、$\mathbb Q$ 上的阿贝尔情形与 $A_5$ 三函数约化 | Hecke／Dedekind 前沿的耦合与 Artin 离线零极点排除；线上极点仍是独立缺口 |
| **I.2.4** | [二十次子域与 A5 扩张的正 Hecke 因子](appendix-i-a5-positive-factors.md) | 单输入零点位置归约及导子与 Gamma 因子比较 | Hecke 输入的算术量与解析尺度 |
| **I.2.5** | [A5 Artin 阶数与精确 Pick 和 Schur 检验](appendix-i-a5-orders-and-pick-tests.md) | Artin 局部阶数界、精确极点检验与有限精度障碍 | 所选 Hecke 输入与采样核能够验证的结论 |
| **I.3** | [CM 素数误差、显式公式与 Weil 正性](appendix-b-cm-arithmetic-tests.md) | 复乘（CM）$L$ 函数的素数误差项、显式公式数值核验与 Weil 二次型正性检验 | 素数—零点显式公式与谱正性准则（量子混沌迹公式对偶） |
| **I.4** | [CM Weil 局部化与短窗障碍](appendix-b-cm-localization.md) | 短频谱窗口内 CM Weil 局部化的符号障碍与分辨率下界 | 有限带限测试函数在谱正性检验中的局部化障碍 |
| **I.5** | [CM 格 Schur 证书与逆界](appendix-b-cm-schur-inverses.md) | CM 格点 Gram 矩阵的 Schur 补正定性证书与严格逆算子范数界 | 格拉姆—舒尔正定性矩阵证书与线性反演条件数控制 |
| **I.6** | [CM 多层消元与带符号 Gamma 比较](appendix-b-cm-multilevel-schur.md) | 多层块舒尔消元及带符号 Gamma 因子比较界 | 多尺度块消元与阿基米德 Gamma 因子权重校准 |

从 I.1 的局部整性进入 [I.1.1](appendix-i-common-prefactor-composites.md#sec-ou-common-prefactor)，可看清同一归一化怎样服务全部扭曲，以及为何真空、喷射和限制尺度仍须保留；该页给出有条件手工推导，并明确原始程序、同一族证书与物理对应的未完成边界。

读者若需查阅上述自守证书在全书六层认识论框架下的冻结统计与入口接口，请回看 [第三章 §3.1.1](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge) 与 [附录 B](appendix-b.md)；若关注无自守提升的直接黎曼零点窗口计数与素数平滑误差，请转入 [附录 C](appendix-c.md)。
