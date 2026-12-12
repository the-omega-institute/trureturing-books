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

## I.0 专题目录与证据边界 {#sec-ou-appi-index}

专题沿“**局部素数系数界与公共前因子（I.1、I.1.1） $\to$ Hecke 特殊值、中心特征与 GRH 范数下降边界（I.2–I.2.3） $\to$ CM 显式公式、Weil 局部化与多层舒尔证书（I.3–I.6）**”递进组织：

| 分节 | 专题入口 | 核心内容 | 对应的数学物理与算术谱角色 |
| :---: | :--- | :--- | :--- |
| **I.1** | [惯性素数处的局部系数界](appendix-b-inert-theta-coefficients.md) | 惯性素数上 theta 提升局部系数的整性与幅度界 | 局部非阿基米德因子对自守谱体积比的整性约束 |
| **I.1.1** | [Theta 链的公共前因子与绝对尺度](appendix-i-common-prefactor-composites.md#sec-ou-common-prefactor) | 原 seesaw 公共因子、清分母、绝对尺度与同一行的提升复合 | 在原 Good、自由等级与有效输入条件下连接局部系数和同一族的体积界 |
| **I.2** | [Hecke 特殊值、范数下降与 GRH 边界](appendix-b-hecke-frontier.md) | 伴随 theta 提升的混合 Rallis 公式、分裂处 Hecke 多项式正交分离、凯莱零点相位增益与有限阶角色范数下降到 Dirichlet GRH 的精确边界 | 自守 Hecke 算子谱分离、Rallis 内积与既有 GRH 覆盖边界 |
| **I.2.1** | [所选级别的中心特征与 Hecke 投影](appendix-b-hecke-central-characters.md) | 选定主等级上的中心特征标分解与 Hecke 本征子空间投影 | 中心对称扇区约化与 Hecke 谱投影算符 |
| **I.2.3** | [循环类域与有限阶 Hecke 的零点边界](appendix-i-cyclic-hecke-cutouts.md) | 完整局部因子、循环切出、非负零点阶数、$\mathbb Q$ 上的阿贝尔情形与 $A_5$ 三函数约化 | Hecke／Dedekind 前沿的耦合与 Artin 离线零极点排除；线上极点仍是独立缺口 |
| **I.3** | [CM 素数误差、显式公式与 Weil 正性](appendix-b-cm-arithmetic-tests.md) | 复乘（CM）$L$ 函数的素数误差项、显式公式数值核验与 Weil 二次型正性检验 | 素数—零点显式公式与谱正性准则（量子混沌迹公式对偶） |
| **I.4** | [CM Weil 局部化与短窗障碍](appendix-b-cm-localization.md) | 短频谱窗口内 CM Weil 局部化的符号障碍与分辨率下界 | 有限带限测试函数在谱正性检验中的局部化障碍 |
| **I.5** | [CM 格 Schur 证书与逆界](appendix-b-cm-schur-inverses.md) | CM 格点 Gram 矩阵的 Schur 补正定性证书与严格逆算子范数界 | 格拉姆—舒尔正定性矩阵证书与线性反演条件数控制 |
| **I.6** | [CM 多层消元与带符号 Gamma 比较](appendix-b-cm-multilevel-schur.md) | 多层块舒尔消元及带符号 Gamma 因子比较界 | 多尺度块消元与阿基米德 Gamma 因子权重校准 |

从 I.1 的局部整性进入 [I.1.1](appendix-i-common-prefactor-composites.md#sec-ou-common-prefactor)，可看清同一归一化怎样服务全部扭曲，以及为何真空、喷射和限制尺度仍须保留；该页给出有条件手工推导，并明确原始程序、同一族证书与物理对应的未完成边界。

读者若需查阅上述自守证书在全书六层认识论框架下的冻结统计与入口接口，请回看 [第三章 §3.1.1](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge) 与 [附录 B](appendix-b.md)；若关注无自守提升的直接黎曼零点窗口计数与素数平滑误差，请转入 [附录 C](appendix-c.md)。
