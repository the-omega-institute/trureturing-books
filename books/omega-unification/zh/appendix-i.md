# 附录 I 自守 Theta 提升、Hecke 特征谱与 CM Weil 正性证书 {#sec-ou-appi}

本附录集中收录围绕[第三章 §3.1.1 Rallis 桥](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge)展开的自守谱与算术正性技术证书。与普通欧氏希尔伯特空间中的非负范数不同，自守 theta 提升通过 Petersson 与 Rallis 混合内积把复谱体积与有限素数处的整性结合起来，使体积比转化为算术高度；同时通过 Hecke 算子特征多项式与 CM（复乘）显式公式检验 Weil 正性的短窗边界。[第三章的凯莱实验与影片](ch03-riemann-zeros-fejer-and-landau.md)给出零点谱端的临界线判据。

在数学物理与已知物理体系中，本附录与**量子混沌谱迹公式（Selberg / Gutzwiller / Weil 素周期—零点对偶）、自守与模形式 Hecke–Ramanujan 谱隙（二维共形场论与三维纯引力配分函数的谱界核心工具）以及格拉姆／舒尔正定性反演方法**直接呼应，构成[附录 B.5](appendix-b-known-physics-atlas.md)第十条已知物理支柱的自守算术侧翼，并对接姊妹卷《OMEGA 数学》[第十二章](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-math/zh/ch12-algebraic-extensions-and-schur-positivity.md)与[第十五章](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-math/zh/ch15-rational-hecke-ramanujan-spectrum.md)。

## I.0 专题目录与证据边界 {#sec-ou-appi-index}

专题沿“**局部素数系数界与公共前因子（I.1、I.1.1） $\to$ Hecke 特殊值、中心特征与 GRH 范数下降边界（I.2、I.2.1） $\to$ CM 显式公式、Weil 局部化与多层舒尔证书（I.3–I.6）**”递进组织：

| 分节 | 专题入口 | 核心内容 | 对应的数学物理与算术谱角色 |
| :---: | :--- | :--- | :--- |
| **I.1** | [惯性素数处的局部系数界](appendix-b-inert-theta-coefficients.md) | 惯性素数上 theta 提升局部系数的整性与幅度界 | 局部非阿基米德因子对自守谱体积比的整性约束 |
| **I.1.1** | [Theta 链的公共前因子与绝对尺度](appendix-i-common-prefactor-composites.md#sec-ou-common-prefactor) | 原 seesaw 公共因子、清分母、绝对尺度与同一行的提升复合 | 在原 Good、自由等级与有效输入条件下连接局部系数和同一族的体积界 |
| **I.2** | [Hecke 特殊值、范数下降与 GRH 边界](appendix-b-hecke-frontier.md) | 伴随 theta 提升的混合 Rallis 公式、分裂处 Hecke 多项式正交分离、凯莱零点相位增益与有限阶角色范数下降到 Dirichlet GRH 的精确边界 | 自守 Hecke 算子谱分离、Rallis 内积与既有 GRH 覆盖边界 |
| **I.2.1** | [所选级别的中心特征与 Hecke 投影](appendix-b-hecke-central-characters.md) | 选定主等级上的中心特征标分解与 Hecke 本征子空间投影 | 中心对称扇区约化与 Hecke 谱投影算符 |
| **I.3** | [CM 素数误差、显式公式与 Weil 正性](appendix-b-cm-arithmetic-tests.md) | 复乘（CM）$L$ 函数的素数误差项、显式公式数值核验与 Weil 二次型正性检验 | 素数—零点显式公式与谱正性准则（量子混沌迹公式对偶） |
| **I.4** | [CM Weil 局部化与短窗障碍](appendix-b-cm-localization.md) | 短频谱窗口内 CM Weil 局部化的符号障碍与分辨率下界 | 有限带限测试函数在谱正性检验中的局部化障碍 |
| **I.5** | [CM 格 Schur 证书与逆界](appendix-b-cm-schur-inverses.md) | CM 格点 Gram 矩阵的 Schur 补正定性证书与严格逆算子范数界 | 格拉姆—舒尔正定性矩阵证书与线性反演条件数控制 |
| **I.6** | [CM 多层消元与带符号 Gamma 比较](appendix-b-cm-multilevel-schur.md) | 多层块舒尔消元及带符号 Gamma 因子比较界 | 多尺度块消元与阿基米德 Gamma 因子权重校准 |

从 I.1 的局部整性进入 [I.1.1](appendix-i-common-prefactor-composites.md#sec-ou-common-prefactor)，可看清同一归一化怎样服务全部扭曲，以及为何真空、喷射和限制尺度仍须保留；该页给出有条件手工推导，并明确原始程序、同一族证书与物理对应的未完成边界。

读者若需查阅上述自守证书在全书六层认识论框架下的冻结统计与入口接口，请回看 [第三章 §3.1.1](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge) 与 [附录 B](appendix-b.md)；若关注无自守提升的直接黎曼零点窗口计数与素数平滑误差，请转入 [附录 C](appendix-c.md)。
