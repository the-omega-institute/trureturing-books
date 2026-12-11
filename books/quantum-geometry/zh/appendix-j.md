# 附录 J 有限环境退相干历史实现与饱和障碍 {#sec-appendix-j}

在[第四章 4.2 节](ch04-s02-quantum-noise.md)中，我们用布洛赫球面的横向压扁与向北收缩，直观建立了相位阻尼、振幅阻尼与去极化信道的几何图像，并在[§4.2.1](ch04-s02-s01-phase-and-environment.md)中追踪了重复记录下相干项的逐拍衰减。当进一步追问“仅凭有限维环境寄存器，究竟能否无失真地记录任意多步历史？有限维环境在何时必然遭遇记录饱和与信息回流障碍？”时，涉及较为繁复的有限维等距扩张与历史记录实现构造。为保持[第四章](ch04-decoherence.md)从相位阻尼直入振幅阻尼与最大混合死点的流畅节奏，我们将这部分完整的技术展开收束于本附录。

- [J.1 有限环境的历史实现与饱和障碍](ch04-s02-s02-finite-environment-histories.md)
- [J.2 独立选胞的整条历史与副本预算](appendix-j-s02-klein64-path-sampling.md)
- [J.3 逐拍穿喉的闭合帧：分类、失稳与对称保护](appendix-j-s03-klein64-closed-frames.md)
- [J.4 混合的帧：重排之后是六十四个槽上的一拍](appendix-j-s04-klein64-mixed-frames.md)
- [J.5 接上双叶信道的一拍：两叶、二十四个顶点与一个分界](appendix-j-s05-klein64-two-sheet-beat.md)
- [J.6 独立退极化下的立方体翻面](appendix-j-s06-depolarized-cube-antipode.md)
- [J.7 在圆盘与椭圆中采样制备秩](appendix-j-s07-klein64-preparation-rank-sampling.md)
- [J.8 立方体对跖转换的精确成功率](appendix-j-s08-heralded-cube-conversions.md)

## 一个胞的复合、输运与读出 {#sec-klein64-finite-structure}

把八块单位球面八分片按 §39.11 的边配对粘成克莱因瓶，得到四个顶点、十二条边和八个面。面内曲率积分为 $4\pi$，四个锥点的锥角都是 $3\pi$，各贡献 $-\pi$。总曲率为零。每个面三级细分为 $4^3=64$ 个小面，整张曲面有 $512$ 个。给一个面内的 $64$ 个小面选择编号，以八个对象 $A=\{+,-\}\times\{1,2,3,4\}$ 之间的有向箭头作地址。符号区分两个四面体，相同序号配成对跖点。这个编号是模型的输入。[锥面与地址输运](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#thm-klein64-cone-address-extension)

箭头 $b\to a$ 对应矩阵单位 $E_{ab}$。复合满足 $E_{ab}E_{cd}=\delta_{bc}E_{ad}$，恒等元是 $\sum_a E_{aa}$，箭头反向对应转置。由此得到局部代数 $M_8(\mathbb Q)$。左右乘法共同生成 $M_{64}(\mathbb Q)$，因为算子 $X\mapsto E_{ab}XE_{cd}$ 把 $E_{bc}$ 送到 $E_{ad}$，其余基元都送到零。绕路输运时，单值群 $S_4$ 同时置换两个四面体的角标，通过共轭搬运矩阵单位；曲面定向是否翻转则由该路的定向特征决定。一个锥点的子午环固定 $M_4(\mathbb Q)^2$（维数 $32$），可跨越全部锥点的最大平坦子系统的纤维是 $M_2(\mathbb Q)^4$（维数 $16$），全局平行算子组成 $M_2(\mathbb Q)^2$（维数 $8$）。在四个锥点都简单分歧的二重覆盖上，完整局部代数可以延拓。[三种交换子的 Lean 坐标](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md#thm-klein64-commutant-coordinates) · [延拓与曲率代价](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md#thm-klein64-flat-curvature)

::: {.theorem #thm-klein64-global-slot-masses title="平行算子的乘法与六类选胞概率" lean="D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/ParallelOperatorProducts.orbit_basis_with_multiplication D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SixCellReadout.address_masses_frame_invariant D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SixCellReadout.six_masses_affine_span"}
令 $J_4$ 为全一矩阵，$K=J_4-I_4$。八个全局轨道和 $E_{st}\otimes I_4,E_{st}\otimes K$（$s,t\in\{+,-\}$）构成平行代数的一组基，且 $K^2=3I_4+2K$。选定正交归一的地址基，对密度矩阵 $\rho$ 取 $p_{ab}=|\rho_{ab}|^2/\operatorname{tr}(\rho^2)$。两端同在正四面体、同在负四面体、或分属两者，各按角标相同或不同分成两类。跨四面体时计入两个方向。这六类的概率与输运标架无关。即使只取有理正定态，它们的仿射包也恰为归一化超平面，维数为五。
:::

::: {.proof #pf-klein64-global-slot-masses}
固定 $s,t$ 后，共同置换在相等角标对上可迁，在不等角标对上也可迁。交换算子在每个轨道上取常值。连续换角两次，若回到原角，中间角有三种，若到达另一角，中间角有两种，故得 $K$ 的乘法式。投影 $(I_4+K)/4$ 和 $(3I_4-K)/4$ 给出两个矩阵代数直和项。输运仅重排 $p_{ab}$，而厄米性给出 $p_{ab}=p_{ba}$。若六类质量满足 $\sum_C t_C p(C)=c$，用有理正定态趋近每个基向量的投影，两种对角类的系数必为 $c$。对其余每类取代表 $a\ne b$，令 $\rho=I_8/8+z(E_{ab}+E_{ba})$，其中 $z$ 为有理数且 $0<|z|<1/8$。相对于 $I_8/8$，加权平方和增加 $2t_Cz^2$，纯度增加 $2z^2$，故 $t_C=c$。归一化遂给出全部仿射等式。 [六类质量的输运不变性](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SixCellReadout.combine_transport) · [有理正定态读出的仿射包](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SixCellReadout.six_masses_affine_span)

[轨道和基与乘积坐标](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/ParallelOperatorProducts.orbit_basis_with_multiplication) · [六类读出的标架不变性](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SixCellReadout.address_masses_frame_invariant)
:::

::: {.theorem #thm-klein64-support-rank-covers title="用选胞概率的支撑判定密度秩" status="written-proof" proof="pf-klein64-support-rank-covers" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7439862778" request="https://github.com/the-omega-institute/trureturing-requests/issues/1551"}
在正交地址基中只记录哪些无序端点类的质量为正。对只在四个锥点处分歧的连通覆盖，能够由这种记录推出密度秩至少为 $r$ 的最小覆盖次数，当 $r=1,2,\ldots,8$ 时依次为 $1,1,3,4,6,12,24,24$。给定一种可行记录，从其最小秩到正对角类所含的地址总数之间的每个整数秩都能实现。

所需的每叶最小负锥曲率质量，在 $r=1,\ldots,4$ 时为 $4\pi$，在 $r=5,6$ 时为 $20\pi/3$，在 $r=7,8$ 时为 $8\pi$。固定叶数时，按[覆盖的单值群表](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md#thm-klein64-global-holonomy-spectrum)的顺序，各群可迫使的最大秩下界为 $8,6,6,4,3,4,5,4,3,2,2$；只取指数整除叶数且能达到目标秩的行即可。例如秩四在四叶时需要每叶 $8\pi$，六叶时只需 $4\pi$。
:::

::: {.proof #pf-klein64-support-rank-covers}
把态写成八列的归一化 Gram 矩阵。秩一时所有非零列的内积均非零。秩至多二时，一条复直线只有一条正交线。因此非零列的正交图由孤立点和互不相交的完全二部图组成。反向给每个分支取一对新的有理正交直线，避开先前用过的方向及其正交线，孤立点再用一条新的直线，即可实现该图。对每个非空地址子集，按最小剩余地址递归枚举它孤立或属于哪一个二部图，删去正交边，再将正质量端点对投影到输运轨道。没有秩限制时，先选非空对角类，在其地址上对正定对角矩阵作小的对称扰动，便可独立选取连接这些地址的非对角类。

原曲面和二叶覆盖共有六类读数，$20$ 种可行支撑中有 $12$ 种能由纯态实现，全部能由秩至多二的态实现。三叶正方形群覆盖的 $136$ 种可行支撑中，$37$ 种能由纯态实现，$122$ 种能由秩至多二的态实现。其余 $14$ 种分别有显式三维整数 Gram 向量。例如要求每侧的相邻和对角顶点对都有正质量，跨侧只有相同角标有正质量。每侧至少占用三个角标。取一对内积非零的同角列。在二维中，两侧其余列必须分别位于对方该列的正交线上。这两条线不正交，必有一对异角跨侧内积非零。三维构造可在两侧同样三个连续顶点分别放置 Gram 矩阵为 $I+J$ 的基和它的对偶基，其中 $J$ 为全一矩阵。

次数至多三时，剩余单值群只可能是 $S_4,A_4,D_8$。四叶顶点稳定子有四个对角类，要求它们都为正且所有非对角类为零即迫使秩至少为四。若某个非对角类为正，在活动地址上取所需边的非零对称邻接矩阵，从对角减去其最小特征值，就得到奇异半正定矩阵，归一化后秩至多七。只有对角类时最小秩等于正对角轨道数，八个这样的轨道要求平凡单值群，其最小叶数为二十四。给允许地址中处于当前值域外的坐标向量添加正的坐标投影，每次秩增一且类支撑不变。

直和可实现两种支撑的并集。给第二个 Gram 矩阵乘以正有理数，避开会使所需非零项抵消的有限个值即可。对 $S_3,C_3,C_4$ 及正则 $V_4$，两个秩至多二的支撑取并，分别覆盖全部 $712,1368,264,1040$ 种可行支撑。对非传递 $V_4$，这样覆盖 $4680$ 种中的 $4616$ 种，再允许一个秩一的直和项便可覆盖全部。这些数可由上述秩二、秩一列表的逐位并集算出。小于十二的子群指数只有 $1,2,3,4,6,8$。

在六叶非传递四元群覆盖上，把两侧的角 $0,1$ 分别记作 $A,B$，两侧的角 $2,3$ 分别记作 $C,D$。要求 $B,C$ 内部的角对各有正质量；$A,B$ 之间及 $C,D$ 之间的匹配质量为正、错配质量为零；$A,C$、$B,C$、$B,D$ 三组间质量为零，而 $A,D$ 间有正质量。$B,C$ 各有两个非零列，且有跨侧列通过正交性区分这两列，所以各张成一个平面。两个平面互相正交。在四维中，$A$ 必落在 $B$ 平面，$D$ 必落在 $C$ 平面，与 $A,D$ 间的正质量矛盾。五维时可在两个正交平面各取一对互不正交的基向量，给 $A,D$ 取相应对偶基，再给全部对偶列加同一个第五基向量。在十二叶单换位覆盖上，六个正对角轨道且无非对角质量的记录迫使秩至少为六。

非平凡单值群下，每个支撑都可由秩至多六的态实现。在群中选一个素数阶置换，先取所选轨道的全部地址和边。若活动地址至多七个且有非对角边，上述奇异邻接构造即可；纯对角支撑每个正对角轨道只需一个地址。若八个地址全活动，对三循环可在两侧各删去一个被移动的顶点，每个端点对轨道都还留有代表。对对合，若某对互换地址之间的边不在支撑中，就可删除其中一个地址，归结为七地址情形。否则，每个互换对的内部边都须保留。在实对称不变邻接矩阵中，把每对互换地址分解为对称与反对称坐标。两块对应的对角元 $p_i,m_i$ 可独立调整，原对角元和内部边分别是 $(p_i+m_i)/2$、$(p_i-m_i)/2$。选两个不同互换对 $i,j$，正块除 $p_i$ 外的对角取 $L+1$，负块除 $m_j$ 外的对角取 $L$。在每一块，令例外对角元为 $b^TM^{-1}b$，其中 $b$ 是与其余坐标的耦合向量，$M$ 是余下主子矩阵。取足够大的 $L$，两块都半正定且奇异，两例外值均为 $O(1/L)$，所有 $p_k\ne m_k$，故支撑保持且零空间至少二维。平凡单值群可用对角态分别实现最小秩七和八。

在 $C_4$ 上，取一个纯态支撑与一个秩至多二的支撑的并，已覆盖全部 $264$ 种记录。$C_3,S_3$ 各有四个对角轨道。对正则 $V_4$，要求两侧分别恰有两种非零角差，跨侧质量全为零。四元群的角标子集只能给出零种、一种或三种非零差，因此两侧各需至少二维，且互相正交。对单个双换位，把四个同步互换对记作 $A,B,C,D$。要求 $B,C,D$ 各有正内部边且三组互相正交，$A$ 与各组之间只有匹配边为正。这就迫使三个互相正交的平面；在三平面各取不正交的基，再把三组对偶基的对应向量相加作为 $A$ 的两列，即可实现。代入各群的曲率代价和覆盖塔定理得到上述最小值。 [证明与计数](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7439862778) · [整数见证与复算程序](https://github.com/the-omega-institute/trureturing-experiments/tree/5f9ab447786fe59cb6fc8ca27809ddeb4ee361ed/experiments/klein64-address-supports)
:::

::: {.theorem #thm-klein64-six-mass-purity title="六类读数的粗投影与纯态检验" lean="D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/CoarseMassRegion.coarse_region_iff D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SixMassPureCorners.pure_concentrated_readings_iff"}
将六类概率合并为两端同在正侧、同在负侧、分居两侧的质量 $x,y,z$，跨侧包含两个方向。它们的可达域恰为 $x,y,z\ge0$、$x+y+z=1$、$z^2\le4xy$。设 $x,y,z>0$，在这三类内分别记角标相等的份额为 $\alpha,\beta,\gamma$。若 $\alpha=1$，则六个质量能由纯态产生，当且仅当 $z=2\sqrt{xy}$ 且
$$
\gamma^2+(1-\gamma)^2/3\le\beta\le\gamma^2+(1-\gamma)^2.
$$
:::

::: {.proof #pf-klein64-six-mass-purity}
六个归一化质量之和为一，两侧同时施加同一个角标置换时，各项质量保持不变。 [Lean 归一化证明](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SixCellReadout.address_masses_normalize) · [Lean 标架不变性证明](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SixCellReadout.address_masses_frame_invariant)

把密度矩阵写成 $[S,T]$ 的列的 Gram 矩阵，每侧四列。归一化前，三块质量是 $\|SS^*\|_F^2,\|TT^*\|_F^2,2\operatorname{tr}(SS^*TT^*)$。Hilbert–Schmidt 柯西不等式给出上界。反过来，每侧只取一个角标，令二阶矩阵的对角元为 $\sqrt x,\sqrt y$，非对角元为 $\sqrt{z/2}$。给定不等式保证它半正定，除以迹后得到所需密度矩阵。 [粗投影可达域的 Lean 验证](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/CoarseMassRegion.coarse_region_iff)

纯态恰要求 $z=2\sqrt{xy}$ 并存在四维概率向量 $p,q$，使 $\alpha=\sum p_i^2$、$\beta=\sum q_i^2$、$\gamma=\sum p_iq_i$。这是两侧的条件布居；反向取实振幅 $x^{1/4}\sqrt{p_i},y^{1/4}\sqrt{q_i}$ 即可。减去均匀布居再用柯西不等式，得 $(\gamma-1/4)^2\le(\alpha-1/4)(\beta-1/4)$。两组布居沿均匀点到同一顶点的射线可达到 $\gamma$ 的上端。$\alpha=1$ 时 $p$ 集中在一角，$q$ 在对应角的分量就是 $\gamma$。另三个分量总和为 $1-\gamma$，其平方和在均分与集中之间连续取遍，给出所述充要区间。若只有一侧有质量，纯态在该侧的同角份额可取 $[1/4,1]$。

取每侧两个成对角标，在这四维上令 $\rho=\tfrac14\begin{pmatrix}I&U\\ U^T&I\end{pmatrix}$，其余方向为零。取实旋转 $U$ 的余弦、正弦为 $3/5,4/5$。此态秩二，两个非零特征值均为 $1/2$。依次按正侧同角、异角，负侧同角、异角，跨侧同角、异角排列，六个概率为 $(1/4,0,1/4,0,9/50,8/25)$。所以 $\alpha=\beta=1$ 而 $\gamma=9/25$，上式排除纯态，实现这些读数的最小秩恰为二。[可达域与有理见证的证明](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7436993940)

[三类合并质量的可达区域](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/CoarseMassRegion.coarse_region_iff) · [单角集中的纯态充要条件](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SixMassPureCorners.pure_concentrated_readings_iff)
:::

::: {.theorem #thm-klein64-interior-boundaries title="六类地址读数的混态可达边界" status="written-proof" proof="pf-klein64-interior-boundaries" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7439387361" request="https://github.com/the-omega-institute/trureturing-requests/issues/1536"}
设 $x,y,z>0$，记 $c=z/(2\sqrt{xy})$。两个同侧类和跨侧类的同角份额分别记作 $\alpha,\beta,\gamma$。

1. 若 $\alpha=1/4$，必有 $\gamma=1/4$。所有 $\beta\in[1/4,1]$ 与 $0<c\le1$ 均可实现。$c=1$ 时最小秩为一，其余为二。
2. 若 $\alpha=\beta=1$，所有 $0<c\le1$ 与 $\gamma\in[0,1]$ 均可实现。$c=1$ 且 $\gamma\in\{0,1\}$ 时最小秩为一，其余为二。
3. 若 $\alpha=\gamma=1$，可实现的充要条件为 $0<c\le M(\beta)$。当 $\beta=1/4$ 时 $M=0$。当 $7/15\le\beta\le1$ 时 $M=\sqrt{(3\beta-1)/2}$。当 $1/4<\beta<7/15$ 时，置 $k=(1-\beta)/6$，取方程
$$
\beta=3u+\frac{9u^3}{(u+k)^2}
$$
的唯一正根，则 $M=\sqrt{\beta-3u}+\sqrt u-k/\sqrt u$。除 $c=\beta=1$ 时最小秩为一，其余可实现点最小秩均为二。例如 $\beta=1/2$ 时恰有 $0<c\le1/2$。

更一般地，若 $\alpha,\beta\ge1/2$，令 $U=1/4+\sqrt{(\alpha-1/4)(\beta-1/4)}$。当 $0<c<1$ 时，$[0,U]$ 中每个 $\gamma$ 都能以最小秩二实现。有些读数还能超过 $U$。例如在两个角标上取主块 $I+r\sigma_x,\ I-r\sigma_x$，跨块 $\sqrt{1-r^2}\,I$，整体除以四。舒尔补为零。取 $r=1/2$，这个秩二态给出 $\alpha=\beta=4/5$、$c=3/5$、$\gamma=1>U=4/5$。
:::

::: {.proof #pf-klein64-interior-boundaries}
对密度矩阵的两侧分别作正标量合同缩放，将主块 $A,B$ 的弗罗贝尼乌斯范数都调到一，记跨块为 $C$。于是 $\|\operatorname{diag}A\|_2^2=\alpha$，$\|\operatorname{diag}B\|_2^2=\beta$，$\|C\|_F^2=c$，$\|\operatorname{diag}C\|_2^2=c\gamma$。恢复主块范数比后再将迹归一即可恢复给定的三组质量，秩保持不变。纯态必有 $c=1$。

若 $\alpha=1/4$，由 $1/4=\sum A_{ii}^2\ge(\operatorname{tr}A)^2/4\ge1/4$，可知 $A$ 为秩一且首特征向量各分量等模。$C$ 的每列都在 $A$ 的像中，所以 $\gamma=1/4$。反之，取高侧四列均为 $e/2$，低侧列为 $\sqrt{q_i} f$，其中 $e,f$ 是单位向量，$|\langle e,f\rangle|^2=c$。沿均匀布居到顶点的线段可取到 $\sum q_i^2=\beta$。这些列在 $c=1$ 时张成一维，其余情形张成二维。

若 $\alpha=\beta=1$，每侧在同样两个角标上各取两列正交向量，平方范数依次为 $\lambda,\mu\ge0$，$\lambda^2+\mu^2=1$。两组正交基之间取实旋转，对角元的平方为 $t=c\gamma$。同角跨侧贡献为 $t$，异角贡献为 $(1-t)2\lambda\mu$。$t<1$ 时取 $2\lambda\mu=c(1-\gamma)/(1-t)\in[0,1]$。$t=1$ 时两侧各占同一角即可。若态纯且两主块均对角，每侧只能占一角，两侧角标相同或不同分别给出 $\gamma=1$ 或 $0$。

为证 $\alpha,\beta\ge1/2$ 的秩二区域，置 $a=(1+\sqrt{2\alpha-1})/2$、$b=(1+\sqrt{2\beta-1})/2$。当下文的纯态布居区间包含 $\gamma$ 时，取平方和为 $\alpha,\beta$、内积为 $\gamma$ 的两组布居 $p,q$。两侧列取 $\sqrt{p_i}e$ 和 $\sqrt{q_i}f$，其中 $|\langle e,f\rangle|^2=c$。其余位于 $[0,U]$ 的值均小于 $ab$。将上段高侧两列各拆到一对独立角标上，平方范数比例为 $a,1-a$。低侧同样按 $b,1-b$ 拆分。两个帧算子保持不变，两同侧份额为 $\alpha,\beta$，匹配贡献成为 $ht$，其中 $h=ab+(1-a)(1-b)\ge ab$。取 $t=c\gamma/h$ 与 $2\lambda\mu=(c-t)/(1-t)$ 即实现所需读数。$c<1$ 排除了秩一。

在第三种情形中，$A=\operatorname{diag}(a_i)$ 与 $C$ 都是对角阵。若 $a_i=0$，正性迫使 $C_{ii}=0$。令 $d_i=|C_{ii}|^2/a_i$，分母为零时取零。对 $A$ 的支撑取舒尔补，得 $B=\operatorname{diag}(d_i)+E$、$E\succeq0$，故 $c=\sum a_i d_i\le\|d\|_2$。取 $v=\min E_{ii}$，其余三个对角元的均方根记作 $w$。由 $|E_{ij}|^2\le E_{ii}E_{jj}$ 得 $1-\beta\le6w(w+v)$。展开主块 $B$ 对角线的平方和，并用 $\sum d_i\ge c$，得到 $\beta\ge(c+v)^2+3w^2$。当 $\beta<1$ 时将 $v,w$ 同比缩小至 $6w(w+v)=1-\beta$，则
$$
c\le f(w)=\sqrt{\beta-3w^2}+w-k/w,\qquad
\sqrt{k/2}\le w\le\min(\sqrt{k},\sqrt{\beta/3}).
$$
在 $\beta=1/4$ 时最大值为零。对 $1/4<\beta<1$，函数严格凹，导数 $1+k/w^2-3w/\sqrt{\beta-3w^2}$ 在左端为正，在右端非负恰当 $\beta\ge7/15$。这给出上面后一段的显式平方根公式；其余情形有唯一内点极大值且 $u=w^2$ 满足所列方程。$\beta=1$ 时粗界给出 $c\le1$。

取最大值处的 $w$，令 $A=e_1e_1^*$、$C=\sqrt M e_1e_1^*$，并取 $B=M e_1e_1^*+ss^*$，其中 $|s_i|^2=(v,w,w,w)$。舒尔补为 $ss^*$，$B$ 的对角平方和为 $\beta$，非对角平方和为 $1-\beta$。当 $\beta<1$ 且 $0<c<M$ 时，记 $q=s/\|s\|$，改取 $C=\sqrt c e_1e_1^*$、$B=c e_1e_1^*+hqq^*$，$h$ 为 $c^2+2ch|q_1|^2+h^2=1$ 的正根。减小 $c$ 会增大 $h$，故对角平方和 $1-h^2(1-\sum|q_i|^4)$ 至多为原来的 $\beta$。将 $q$ 连续变到 $e_1$，同时按此式选取 $h$，终点对角平方和为一，中途必取到 $\beta$。舒尔补始终秩一，整体秩为二。$\beta=1$ 已由第二种情形覆盖。若纯态使 $A$ 对角且跨侧完全同角，则低侧也只占一角，故所述秩均最小。 [完整证明](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7439387361)
:::

::: {.theorem #thm-klein64-all-matching-radius title="近均匀布居下全部跨侧同角份额的共同可达半径" status="written-proof" proof="pf-klein64-all-matching-radius" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7439512963" request="https://github.com/the-omega-institute/trureturing-requests/issues/1536"}
记 $\alpha=1/4+e_A$、$\beta=1/4+e_B$。令 $R$ 为使所有 $0<c\le r$ 与所有同角份额 $\gamma\in[0,1]$ 都能在给定的两侧份额下实现的最大 $r$。当正数 $e_A,e_B$ 以任意相对速率趋于零时，
$$
R=(64/9+o(1))e_Ae_B .
$$
只要求 $\gamma=1$ 时，最大粗粒余弦也有相同的首项。
:::

::: {.proof #pf-klein64-all-matching-radius}
将主块 $A,B$ 的弗罗贝尼乌斯范数归一，跨块记作 $C$。置 $u=(1,1,1,1)^T/2$、$P=I-uu^*$。对任意复对角阵 $D$，记 $M=PDP$、$S=\sum|D_{ii}|^2$、$T=\sum_{i<j}|D_{ii}D_{jj}|$。有 $\|M\|_F^2=S/2+|\operatorname{tr}D|^2/16$。在 $P$ 的三维像空间上，霍奇对偶将 $Pe_i\wedge Pe_j$ 送到 $\pm(e_k-e_l)/2$，其中 $k,l$ 为补对。故二阶外幂 $\bigwedge^2M$ 经此对应后，在原四坐标表示的 $(k,l)$ 项为 $-D_{ii}D_{jj}/4$。将所有非对角项的平方相加，得 $\|\bigwedge^2 M\|_F\ge(\sum_{i<j}|D_{ii}D_{jj}|^2/8)^{1/2}\ge T/\sqrt{48}$。核范数 $\|\cdot\|_*$ 是奇异值之和，满足 $\|M\|_*^2=\|M\|_F^2+2\|\bigwedge^2M\|_*$。再用 $|\operatorname{tr}D|^2\ge S-2T$，得到 $\|PDP\|_*\ge3\|D\|_F/4$，只有一个非零对角元时取等。

若 $\gamma=1$，$C$ 为对角阵。$A$ 的迹至多为 $\sqrt{1+4e_A}$，最大特征值至少为 $1/\operatorname{tr}A$。故尾部特征值之和为 $O(e_A)$，再由弗罗贝尼乌斯范数归一得到最大特征值为 $1-O(e_A^2)$。于是尾迹至多为 $2e_A+O(e_A^2)$。四个对角元离开均值的平方和至多为 $e_A$，故首特征向量每一项的模都是 $1/2+O(\sqrt{e_A})$。两侧可独立改变坐标相位，使首特征向量均接近 $u$ 且 $C$ 仍对角。记 $P_A,P_B$ 为投到两首特征向量正交补的投影。上段估计给出 $\|P_A C P_B\|_*\ge(3/4-o(1))\sqrt c$。由正性可写 $C=A^{1/2}KB^{1/2}$，其中 $K$ 为压缩算子。Schatten 范数的乘积不等式给出同一核范数至多为 $\sqrt{\operatorname{tr}(P_A A)\operatorname{tr}(P_B B)}$，即得所需上界。

给定 $\gamma$，置 $x=e_1$、$y=(\sqrt\gamma,\sqrt{(1-\gamma)/3},\sqrt{(1-\gamma)/3},\sqrt{(1-\gamma)/3})^T$。对 $l=x,y$ 均有 $\|Pl\|^2\le3/4$。取沿 $Pl$ 的单位向量 $z$，若 $Pl=0$ 则取 $u^\perp$ 中任一单位向量。使用主块 $A_l=(uu^*+hzz^*)/\sqrt{1+h^2}$。其对角平方和为 $(1/4+h/2+h^2\sum|z_i|^4)/(1+h^2)$，故可取 $h=2e+O(e^2)$ 达到给定超额 $e$，误差对所有 $z$ 一致。以所得主块作 $A,B$，令 $C=txy^*$，取 $t^2=1/[(x^*A^+x)(y^*B^+y)]$，其中 $+$ 表示摩尔–彭若斯广义逆。整体分块矩阵为半正定。每个广义逆因子至多为 $(3/4+O(h))/h$，故 $c=t^2\ge(64/9-o(1))e_Ae_B$，对所有 $\gamma$ 一致。实际同角份额恰为 $\gamma$，缩小 $t$ 即可得到每个更小的正 $c$。[完整推导与锐常数](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7439512963)
:::

::: {.corollary #cor-klein64-near-uniform-matching-window title="给定跨侧同角份额时的最大粗粒余弦" status="written-proof" proof="pf-klein64-near-uniform-matching-window" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7439512963" request="https://github.com/the-omega-institute/trureturing-requests/issues/1536"}
设 $\alpha=1/4+e_A,\ \beta=1/4+e_B$，两侧超额均为充分小的正数。固定同角份额 $\gamma$ 时，可实现的正粗粒余弦组成区间 $(0,c_{\max}]$。下表的比较常数对两侧超额以及 $\gamma$ 一致。

| 跨侧同角份额 | 最大粗粒余弦 |
|---|---|
| $\gamma=1/4$ | $c_{\max}=1$ |
| $0\le\gamma\le1/2,\ \delta=\lvert\gamma-1/4\rvert>0$ | $c_{\max}\asymp\min\{1,\sqrt{e_Ae_B}/\delta,\min(e_A,e_B)/\delta^2\}$ |
| $1/2\le\gamma\le1,\ g=\gamma-1/2$ | $c_{\max}\asymp e_Ae_B/(e_A+e_B+g^2)$ |

例如，当 $e_A=e_B=e$ 且 $\gamma=1/2+g$ 时，若 $g=O(\sqrt e)$，最大余弦与 $e$ 同阶；若 $g/\sqrt e$ 趋于无穷，则与 $e^2/g^2$ 同阶。
:::

::: {.proof #pf-klein64-near-uniform-matching-window}
用 $\Delta C$ 表示跨块的对角线，沿用上段证明的 $u,P,P_A,P_B$。$A$ 的首单位特征向量 $a$ 各项模方均为 $1/4+O(\sqrt{e_A})$。由收缩分解，$P_A C$ 的弗罗贝尼乌斯范数为 $O(\sqrt{e_A})$。将 $C$ 拆成 $aa^* C+P_A C$，比较对角平方和与整体平方和的四分之一，得 $|\gamma-1/4|\sqrt c=O(\sqrt{e_A})$，另一侧同理。再在格拉姆表示中将两组四个列外积分别中心化，柯西不等式给出 $c|\gamma-1/4|\le\sqrt{e_Ae_B}$。

当 $\gamma\ge1/2$ 时，两侧分别给出 $c=O(\min(e_A,e_B))$。在弗罗贝尼乌斯内积下，取对角线的映射限制到 $P Z P=0$ 上的算子范数为 $1/\sqrt2$。该映射乘其伴随在四个对角坐标上的矩阵为 $I/2-J/16$，其中 $J$ 为全一矩阵。两侧独立调整相位后，$P_A,P_B$ 与 $P$ 的差分别为 $O(\sqrt{e_A}),O(\sqrt{e_B})$。由上一证明，两侧尾投影夹出的块范数为 $O(\sqrt{e_Ae_B})$，故 $(\sqrt\gamma-1/\sqrt2)\sqrt c=O(\sqrt{e_Ae_B}+(\sqrt{e_A}+\sqrt{e_B})\sqrt c)$。用单侧界吸收末项，即得 $g>0$ 时的上界。

为实现相应数量级，置 $Q=uu^*$，使用主块 $(Q+h_jP)/\sqrt{1+3h_j^2}$，取 $h_j=2e_j/3+O(e_j^2)$ 达到给定份额。对弗罗贝尼乌斯范数为一的 $Z$，令 $C=Z/\|A^{-1/2}ZB^{-1/2}\|_{\rm op}$ 即使整体半正定。在上半区，令 $D=\operatorname{diag}(3,-1,-1,-1)/\sqrt{12}$、$T=\sqrt2(D-PDP)$、$S=\sqrt2PDP$。$T,S$ 相互正交、范数为一且对角线相同。取 $Z=(T+vS)/\sqrt{1+v^2}$，其中 $0\le v\le1$ 且 $v/(1+v^2)=g$。它的对角平方和恰为 $\gamma$，分母逆缩放算子的范数为 $O(h_A^{-1/2}+h_B^{-1/2}+v/\sqrt{h_Ah_B})$，且 $v\le2g$。

在下半区，取实单位向量 $l\perp u$，用 $Z=tQ+xlu^*\pm yul^*$，其中 $t^2+x^2+y^2=1,\ xy=2\delta$。对角平方和恰为 $1/4\pm\delta$。可设 $h_A\le h_B$，并记 $r=\sqrt{h_A/h_B}$。若 $2\delta(r+1/r)\le1$，取 $x^2=2\delta r,\ y^2=2\delta/r$。否则取 $t=0,\ x\le y$，则 $x^2\le8\delta^2,\ r\le4\delta$。这两种情形的分母算子范数平方均为 $O(1+x^2/h_A+y^2/h_B)$。当 $\gamma=1/4$ 时，在均匀布居上分别加 $\sqrt{e_A}l_1,\sqrt{e_B}l_2$，其中 $l_1,l_2$ 是两个分量和为零的正交实单位向量。这两组布居可由纯态实现，内积为 $1/4$。按比例缩小跨块可保持 $\gamma$ 并实现每个更小的正余弦，紧致性给出最大值。[全区一致的上下界](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7439512963)
:::

::: {.theorem #thm-klein64-pure-corner-overlap title="六类地址质量的完整纯态判据" status="written-proof" proof="pf-klein64-pure-corner-overlap" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7438182847" request="https://github.com/the-omega-institute/trureturing-requests/issues/1536"}
对上一定理中均为正的三组质量 $x,y,z$，纯态能实现六类质量，当且仅当 $z=2\sqrt{xy}$ 且跨侧事件中角标相同的比例 $\gamma$ 落入下表。两侧各自四个条件角标概率的平方和为 $\alpha,\beta$，可交换两侧使 $1/4\le\alpha\le\beta\le1$。令 $r=\sqrt{\alpha-1/4}$、$s=\sqrt{\beta-1/4}$、$L=1/4-rs$、$U=1/4+rs$，并对 $t\ge1/2$ 记 $m(t)=(1+\sqrt{2t-1})/2$。

| 两侧角标概率的平方和 | $\gamma$ 的全部可达值 |
| --- | --- |
| $r=0$ | $\{1/4\}$ |
| $\beta\le1/2$ | $[L,U]$ |
| $\alpha<1/2<\beta$，$r>0$，$b=m(\beta)\le h=(1+s/r)/4$ | $[L,U]$ |
| $\alpha<1/2<\beta$，$r>0$，$b>h$ | $[(1-b)(1-\sqrt{6\alpha-2})/3,U]$ |
| $\alpha\ge1/2$，$a=m(\alpha)$，$b=m(\beta)$ | $[0,a+b-2ab]\,\cup\,[ab,U]$ |

末行在 $3ab>a+b$ 时且仅在此时有空隙。例如 $\alpha=\beta=5/8$ 时可以取得 $[0,3/8]\cup[9/16,5/8]$，而 $\gamma=1/2$ 不可取。取 $\alpha=3/8$、$\beta=5/8$，最小重合率为 $1/24$，由 $(0,1/6,5/12,5/12)$ 与 $(3/4,1/4,0,0)$ 达到。空隙中的每个读数都有最小秩恰为二的实现。若一侧的同侧质量为零，纯态必有 $z=0$，另一侧的概率平方和可取 $[1/4,1]$ 中的任意值。
:::

::: {.proof #pf-klein64-pure-corner-overlap}
记 $u=(1,1,1,1)/4$。四角概率向量 $p,q$ 位于坐标和为一的超平面内、以 $u$ 为心且半径分别为 $r,s$ 的球面上，其内积为 $\gamma$。当概率平方和不超过 $1/2$，单纯形内的球面部分道路连通。同时有两个坐标为负将使另两个坐标之和大于一、平方和大于 $1/2$，故负坐标对应的开球冠互不相交。沿大圆弧行进，遇到被截去的球冠就沿其边界绕过。在 $1/4$ 处球面缩为一点。当概率平方和 $t\ge1/2$，指定最大坐标的区域也道路连通。任取其余三个角的条件分布 $v$，方程 $w^2+(1-w)^2\|v\|^2=t$ 在 $[1/2,1]$ 有唯一且连续依赖 $v$ 的解；该概率向量按此顺序写为 $(w,(1-w)v)$。每对连通区域的内积像都是区间。仅一侧指定最大角时，其选择可由同时置换消去；两侧都指定时只需区分最大角是否相同。

对居中后的向量用柯西–施瓦茨不等式，得界 $L,U$。选一个大坐标、三个相等的小坐标，两侧沿同一射线即可达到 $U$。当 $\beta\le1/2$，沿 $(1,1,-1,-1)/2$ 取相反方向便达到 $L$。当 $\beta>1/2$，$q$ 的最大坐标 $w$ 满足 $w\ge\beta$ 且 $\beta\le w^2+(1-w)^2$，故 $w\ge b$。取 $q=(b,1-b,0,0)$，当且仅当 $b\le h$ 可取反向共线的 $p=u-(r/s)(q-u)$。

若 $b>h$，任取 $q$ 都无法实现上述反向共线。非恒定线性函数在球面内部的极小值只能取在反向点，故极小处的 $p$ 必有零坐标。$\alpha\le1/3$ 时整个球面都在单纯形内，因此此处 $\alpha>1/3$。将两个向量反序排列，可取 $p_1=0$、$q_1=w\ge b$。居中其余三个坐标给出
$$
p\cdot q\ \ge\ (1-w)/3-\sqrt{\alpha-1/3}\sqrt{\beta-w^2-(1-w)^2/3}.
$$
在根号内为正的区间，右端导数与 $(4w-1)\sqrt{\alpha-1/3}-\sqrt{\beta-w^2-(1-w)^2/3}$ 同号，$w>h$ 时为正。端点由连续性覆盖。取上述 $q$，令 $c=(1-\sqrt{6\alpha-2})/3$ 并取 $p=(0,c,(1-c)/2,(1-c)/2)$，即达到 $w=b$ 处的下界。

末行若两侧最大角相同，它们对内积的贡献至少为 $ab$；将两侧余量分别放在不同的角即可取等。若最大角不同，两组互不相交的两点支撑给出零。记两侧最大坐标为 $w,v$，另外两个角的质量总和分别为 $P,Q$。则 $p\cdot q\le w(1-v-Q)+v(1-w-P)+PQ\le w+v-2wv\le a+b-2ab$。在同一对角上分别取 $(a,1-a)$、$(1-b,b)$，即可达到此上端。由前述连通性得到表中的并集，也包括在 $1/2$ 处出现并列最大坐标的情形。

空隙内每一点都有最小秩恰为二的实现。取等距映射 $F_t:\mathbb C^2\to\mathbb C^4$，使两列分别支撑于两对互不相交的角，且每列的布居均为 $(t,1-t)$。取二维旋转 $W$，使两个对角元的模方均为 $d$。将 $x^{1/4}F_a$ 叠在 $y^{1/4}F_bW^*$ 上方得到 $M$，把 $MM^*$ 归一化到迹一。所得两侧同侧份额分别为 $a^2+(1-a)^2$、$b^2+(1-b)^2$，跨侧同角标份额为 $d[ab+(1-a)(1-b)]$。令 $d$ 从零变到一，就覆盖了低于 $ab$ 的整个空隙。表中已排除秩一，故所得秩二最小。

对 $z=2\sqrt{xy}$ 上的混态，取分两侧的 Gram 行向量。粗质量的 Hilbert–Schmidt 界取等，故两侧的行外积之和成比例。将两族分别缩放为正半定矩阵 $S_i,T_i$，使它们都以 $H$ 为和且 $\operatorname{tr}(H^2)=1$。三个份额依次是 $\sum_i\operatorname{tr}(S_i^2)$、$\sum_i\operatorname{tr}(T_i^2)$ 和 $\sum_i\operatorname{tr}(S_iT_i)$。两组四元组都减去 $H/4$，即得 $|\gamma-1/4|\le rs$；正性还给出 $\gamma\ge0$。因此当纯态区间达到 $L$ 时，它已经给出了这条粗质量边界上全部混态的可达区间。两侧概率平方和都不小于 $1/2$ 时，秩二构造补足所有空隙，混态的可达区间恰为 $[0,U]$。[完整推导](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7438182847)
:::

::: {.theorem #thm-klein64-mixed-overlap-band title="给定粗余弦的跨侧重叠区间" status="written-proof" proof="pf-klein64-mixed-overlap-band" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7439457581" request="https://github.com/the-omega-institute/trureturing-requests/issues/1536"}
设三组质量均为正，粗余弦为 $c=z/(2\sqrt{xy})$。已知两侧的同角份额 $\alpha,\beta\in[1/4,1/2]$，令 $r=\sqrt{1/(2\alpha)-1}$、$s=\sqrt{1/(2\beta)-1}$。若 $|c\sqrt{(1+r^2)(1+s^2)}-1|\le rs$，则跨侧同角份额 $\gamma$ 的全部可达值为
$$
\left|\gamma-\tfrac14\right|\le\frac{\sqrt{(\alpha-1/4)(\beta-1/4)}}{c}.
$$
区间中每一点的最小密度秩在 $c<1$ 时为二，在 $c=1$ 时为一。例如 $\alpha=\beta=1/3$、$c=1/2$ 给出 $[1/12,5/12]$。

若 $\alpha=\beta=a$，则对所有 $a\in[1/4,1]$、$0<c\le1$，下端点均为 $\max\{0,1/4-(a-1/4)/c\}$。此点的最小秩同上。
:::

::: {.proof #pf-klein64-mixed-overlap-band}
将八个 Gram 列分为两侧，把每侧四个列外积分成一组并缩放，使各组之和 $A,B$ 的 Frobenius 范数均为一。两组分别减去均值 $A/4,B/4$ 后的内积是 $c(\gamma-1/4)$，范数平方为 $\alpha-1/4,\beta-1/4$。柯西不等式给出必要界。

反过来，选取长度为 $r,s$ 的布洛赫向量 $n,m$，使 $1+n\cdot m=c\sqrt{(1+r^2)(1+s^2)}$。假设正好保证它们存在。选单位向量 $u$ 同时垂直于二者，再选单位向量 $v\perp m$，使 $u\cdot v$ 取 $[-1,1]$ 中任意指定的值。在两侧各取四个纯量子比特投影，依次使用符号 $+,+,-,-$，其布洛赫向量分别为 $n\pm\sqrt{1-r^2}\,u$ 与 $m\pm\sqrt{1-s^2}\,v$。两投影的内积是 $(1+w\cdot w')/2$。故两侧帧的内积为 $8(1+n\cdot m)$，四个同角配对的内积和为 $2[1+n\cdot m+\sqrt{(1-r^2)(1-s^2)}\,u\cdot v]$。相除便取遍所述区间。分别缩放两侧列可匹配 $x/y$。所得密度秩至多为二。纯态强制 $c=1$，而 $c=1$ 时条件强制 $r=s$，前面的纯态判据实现整个区间。

对称时上式覆盖 $a\le1/2$、$c\ge4a-1$。若 $a\le1/2$、$c\le4a-1$，取四个权重 $(p,p,q,q)$，其和为一、平方和为 $a/(1+c)\in[1/4,1/2]$。将每对等权重分给布洛赫向量 $(h,\pm\sqrt{1-h^2},0)$ 的两个投影，取 $h^2=(1-c)/(1+c)$。另一侧逐项用同权重的对跖投影。同角配对都正交，两侧的加权平均向量互为相反数，长度为 $h$，故粗余弦为 $c$，每侧同角份额为 $2(2p^2+2q^2)/(1+h^2)=a$。若 $a\ge1/2$，两侧分别占用不交的两个角标，各侧布居的平方和取 $a$，侧内列平行，两个方向的重叠模平方取 $c$。这也实现 $\gamma=0$。[重叠区间与端点构造](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7439457581)
:::

例如 $I_8/8$ 在两个对角类上各给出 $1/2$。上述读出选用正交地址基；十二副本相干编码的物理伴随由其 Gram 矩阵决定。若实验目标是报出具体有序胞，让两个端点各提供七个同受未知旋转的信号。在零误报且每个胞成功率均为正的条件下，$14,15,16$ 个参考量子比特分别至少需要 $36,8,1$ 种接收方可见、独立于输入的制备标签，且都可达到。[完整地址的读出与证明](appendix-j-s08-heralded-cube-conversions.md#sec-klein64-full-ordered-readout)

::: {.corollary #cor-klein64-overlap-endpoint-ranks title="六类概率在重合度端点确定哪些秩" status="written-proof" proof="pf-klein64-overlap-endpoint-ranks" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7438353650" request="https://github.com/the-omega-institute/trureturing-requests/issues/1536"}
设 $x,y>0$ 且 $z=2\sqrt{xy}$。用 $\alpha,\beta,\gamma$ 表示三类质量中角标相等的份额，令 $r=\sqrt{\alpha-1/4}$、$s=\sqrt{\beta-1/4}$。若可实现的读数满足 $|\gamma-1/4|=rs$，则整体密度矩阵的秩如下。

| 读数 | 可实现的全部秩 |
|---|---|
| $\min(\alpha,\beta)=1/4$ 或 $\alpha\ne\beta$ | $1$ |
| $\alpha=\beta=a>1/4$ 且 $\gamma=a$ | $1,2,3,4$ |
| $\alpha=\beta=a>1/4$ 且 $\gamma=1/2-a$ | $1,2$ |

例如 $x=y=1/4$、$z=1/2$ 以及 $(\alpha,\beta,\gamma)=(1/3,7/12,5/12)$ 强制整体为纯态。两侧取条件布居 $(1/2,1/6,1/6,1/6)$ 与 $(3/4,1/12,1/12,1/12)$，用实振幅即可实现。
:::

::: {.proof #pf-klein64-overlap-endpoint-ranks}
把密度矩阵写成 Gram 矩阵。粗界取等使两侧的四个列外积可以分别缩放为 $\sum_i S_i=\sum_i T_i=H$，取 $\operatorname{tr}(H^2)=1$。各项秩至多一，$H$ 的像空间由两侧的列共同张成，故其秩就是整体密度秩，至多为四。三份额分别是 $\sum_i\operatorname{tr}(S_i^2)$、$\sum_i\operatorname{tr}(T_i^2)$、$\sum_i\operatorname{tr}(S_iT_i)$。两组四元组各减去 $H/4$ 后用 Hilbert–Schmidt 柯西不等式，得到所述两端。若 $r=0$，则每个 $S_i=H/4$，故秩为一；$s=0$ 同理。余下取等要求 $T_i=(1-\lambda)H/4+\lambda S_i$，其中 $\lambda=\pm s/r$。正系数且 $\lambda\ne1$ 时，必要时互换两侧可得 $0<\lambda<1$，从而 $T_i$ 控制 $H$ 的正倍数，迫使 $H$ 秩一。负系数时 $H$ 的正倍数分解成两个秩至多一的正项，故秩至多二。在秩二支撑上，用 $H^{-1/2}$ 双侧乘得到 $E_i,F_i$。由 $F_i=(1-\lambda)I/4+\lambda E_i$ 的秩至多一，每个 $E_i$ 的非零特征值都等于 $(1-\lambda)/(-4\lambda)$。四项的迹之和等于二，给出 $\lambda=-1$。

上端 $\gamma=a$ 取 $T_i=S_i$。布居平方和为 $a$ 的任意四元分布给出秩一。对 $d=2,3,4$，选秩 $d$、迹一的正对角 $H$，使 $P=\operatorname{tr}(H^2)>1/(4a)$。将 $\sqrt H$ 用零列补成四列。在右侧乘归一化四阶实 Hadamard 矩阵，各列的平方范数均成为 $1/4$。调整一列符号以取行列式一，再用旋转连续连接到单位阵。各列平方范数的平方和除以 $P$，从 $1/(4P)$ 连续达到 $1$，故可取 $a$。下端要求 $a\le1/2$。秩一时取两种布居，各有两个 $1/4+u$ 与两个 $1/4-u$，两侧互换这两对，$u=\sqrt{a-1/4}/2$。秩二时选迹一的 $H$ 使 $P=1/(4a)$，在其特征基中取沿 $(1,1)$、$(1,-1)$ 的正交投影各两次，记为 $P_i$。令 $S_i=\sqrt H P_i\sqrt H/2$、$T_i=\sqrt H(I-P_i)\sqrt H/2$。各项的迹均为 $1/4$，且 $S_i+T_i=H/2$。按 $P$ 归一化得到 $\alpha=\beta=a$、$\gamma=1/2-a$。这些外积分解给出实际 Gram 态，两侧分别缩放即可取得指定的粗质量比。[端点分类与构造](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7438353650)
:::

::: {.theorem #thm-klein64-six-mass-stability title="由有误差的六个地址读数估计最大本征值" status="written-proof" proof="pf-klein64-six-mass-stability" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7438486537" request="https://github.com/the-omega-institute/trureturing-requests/issues/1536"}
设三组质量 $x,y,z$ 均为正，各组角标相同的份额为 $\alpha,\beta,\gamma$。记 $c=z/(2\sqrt{xy})$、$d=\sqrt{2(1-c)}$。任取 $0<t<1$，令
$$
D=\beta-1/4+t^2(\alpha-1/4)-2tc(\gamma-1/4),\qquad
e=(\sqrt x+\sqrt y)\frac{2\sqrt D+d}{1-t}+\sqrt y\,d .
$$
对实现这六个读数的任意密度矩阵，均有 $D\ge0$。若 $e<1$，则其最大本征值至少为 $\sqrt{1-e^2}/(\sqrt{1-e^2}+\sqrt7\,e)$。两侧可交换。取 $t=1/2$，若读数满足 $c\ge1-10^{-6}$ 且 $D\le10^{-6}$，则最大本征值超过 $0.97$。在六读数 $m_0=(7/48,5/48,1/12,1/6,5/24,7/24)$ 附近，若 $\delta=\|m-m_0\|_\infty$，则到最近纯态的迹距离为 $O(\sqrt\delta)$。指数 $1/2$ 为最优。
:::

::: {.proof #pf-klein64-six-mass-stability}
取 Gram 分解中两侧各四个行向量的外积，分别缩放每一组，使两组的和 $A=\sum S_i$、$B=\sum T_i$ 具有单位 Hilbert–Schmidt 范数。由此 $\operatorname{tr}(AB)=c$、$\|A-B\|_F=d$。两族在居中前的内积为 $c\gamma$，故四元组 $(T_i-B/4)-t(S_i-A/4)$ 的范数平方为 $D$。其中至少一项范数不超过 $\sqrt D/2$。对该指标，秩至多一的 $T_i$ 到 $tS_i+(1-t)A/4$ 的距离至多为 $\sqrt D/2+d/4$，而后者在算子序下大于等于 $(1-t)A/4$。利用本征值的单调性和 Frobenius 范数下的最佳秩一逼近，$A$ 除最大本征值外的谱尾范数至多为 $(2\sqrt D+d)/(1-t)$。物理谱来自 $H=\sqrt x A+\sqrt y B$ 的迹归一化。$H$ 的 Frobenius 范数为一，到 $(\sqrt x+\sqrt y)A$ 的距离至多为 $\sqrt y\,d$。故其谱尾范数至多为 $e$，维数至多为八使谱尾之和至多为 $\sqrt7\,e$；最大本征值至少为 $\sqrt{1-e^2}$。迹归一化即得所述界。密度矩阵到首本征向量投影的迹距离为 $1-\lambda_{\max}$，对任一候选纯态测量其投影可知这是最小值。数值例中有 $e\le(4+5\sqrt2)/1000$。 [六项读数的谱界](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SixMassSpectralStability.largest_eigenvalue_from_six_readings) · [交换两侧后的界](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SixMassSpectralStability.largest_eigenvalue_from_six_readings_swapped) · [参数取二分之一时的数值证书](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SixMassSpectralStability.half_parameter_certificate) · [最近纯态的投影](lean:D5/S3/Quantum/PureState/TraceDistance.top_projection_minimizes_trace_distance) · [局部迹距离界](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SixMassLocalStability.local_trace_distance_bound)

六项依次为第一侧、第二侧、跨侧的角标相同和不同质量。在 $m_0$，取 $t=1/2$ 有 $1-c=D=0$。三组质量为正时各函数光滑，故附近 $1-c,D=O(\delta)$。为证明最优性，取 $u=(0,1,-1,0)/\sqrt2$。令 $p_1=3/4-\varepsilon/8$、$q_1=1/2-\varepsilon/16$，并把两侧各自的余量均分到另外三个角。八个二维 Gram 向量分别为 $(\sqrt{p_i},\sqrt\varepsilon\,u_i)$ 与 $(\sqrt{q_i},\sqrt{\varepsilon/8}\,u_i)$。两侧外积之和分别为 $\operatorname{diag}(1,\varepsilon)$、$\operatorname{diag}(1,\varepsilon/8)$，故迹归一化密度矩阵的第二本征值为 $9\varepsilon/(16+9\varepsilon)$。三组质量的分子是 $1+\varepsilon^2$、$1+\varepsilon^2/64$、$2+\varepsilon^2/4$，公分母为 $4+(9\varepsilon/8)^2$。三组同角标质量的分子依次为 $\sum(p_i+\varepsilon u_i^2)^2$、$\sum(q_i+\varepsilon u_i^2/8)^2$、$2\sum(\sqrt{p_iq_i}+\varepsilon u_i^2/\sqrt8)^2$。六个读数的一次项都消失，二次项系数依次为 $(1289,811,-268,-656,-202,-974)/12288$。因此 $\delta=\Theta(\varepsilon^2)$，到最近纯态的迹距离则为 $\Theta(\varepsilon)$。[稳定性界与六读数见证](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7438486537)
:::

::: {.corollary #cor-klein64-six-mass-testing title="检验六质量见证的观测数与副本数" lean="D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SixMassCategoricalTesting.six_readings_categorical_upper D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SixMassCategoricalTesting.six_readings_categorical_lower D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SixMassCopyTesting.six_readings_copy_upper D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SixMassCopyTesting.six_readings_collective_copy_lower"}
区分 $m=m_0$ 与 $1-\lambda_{\max}(\rho)\ge\eta$，要求两种错误的概率各不超过 $0<\xi\le1/4$，其中 $\eta>0$ 充分小。若每次独立按归一化的六个概率返回一个类别，最优样本数为 $\Theta(\eta^{-4}\log(1/\xi))$。若可对独立制备的量子副本做联合测量，最优副本数为 $\Theta(\eta^{-1}\log(1/\xi))$。
:::

::: {.proof #pf-klein64-six-mass-testing}
由稳定性界，每个备择态的六概率与 $m_0$ 的最大坐标差均至少为常数乘 $\eta^2$，固定邻域外的备择态也满足此界。以该间距的一半为阈值检验六个经验频率，由 Hoeffding 不等式得到样本上界。在上文的两列见证中取 $\varepsilon=16\eta/[9(1-\eta)]$。因 $m_0$ 各项严格为正，单次观测的相对熵至多为 $\sum_i(m_i-m_{0i})^2/m_{0i}=O(\eta^4)$。独立样本的相对熵相加，而压缩到二元判决仍至少为 $(1-2\xi)\log((1-\xi)/\xi)$，故得下界。

在两个物理副本上，每个类别都包含端点交换后的地址，故六个类别的投影 $P_j$ 与交换算子 $F$ 对易。测量 $P_j(I\pm F)/2$ 同时返回类别和符号。每类中正负两种概率之差给出该类未经归一化的矩阵元模方权重，除以六个差的总和即得 $m_j$。检验时第一次出现负号就拒绝。在纯态原假设下其概率为零；在备择态下，由 $\operatorname{tr}(\rho^2)\le\lambda_{\max}$，每对独立副本出现负号的概率至少为 $\eta/2$。反过来，任选一个原假设纯态 $\psi$，以权重 $\eta$ 混入与之正交的纯态。在 $n$ 个副本中，全为 $\psi$ 的分量权重是 $(1-\eta)^n$，任何测量接受这个备择态的概率都至少为 $(1-\eta)^n(1-\xi)$。由此得到也适用于集体测量的副本数下界。[两种观测模型与证明](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7438535632)

[六读数的分离界](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SixMassCategoricalTesting.reading_separation) · [单次观测的相对熵上界](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SixMassCategoricalTesting.kl_le_quartic) · [由交换测量恢复物理读数](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SixMassCopyTesting.signed_class_recovers_readout) · [交换测量的拒绝概率](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SixMassCopyTesting.reject_probability)
:::

::: {.corollary #cor-klein64-six-mass-boundary-stability title="精确粗质量边界上的线性稳定性" status="written-proof" proof="pf-klein64-six-mass-boundary-stability" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7438747589" request="https://github.com/the-omega-institute/trureturing-requests/issues/1536"}
若制备精确满足 $z=2\sqrt{xy}$，则在 $m_0$ 附近最优稳定性界改善为 $O(\delta)$，类别抽样的最优样本数为 $\Theta(\eta^{-2}\log(1/\xi))$。
:::

::: {.proof #pf-klein64-six-mass-boundary-stability}
 $A=B=H$。取 $H$ 的首单位本征向量与相应本征值 $h\ge1/2$，记 $k=(1-t)/4$。当 $\sqrt D\le kh/2$，逐项取残差 $T_i-tS_i-kH$ 的首方向对角元，可知第二侧各 Gram 向量的首分量模方至少为第一侧相应值的 $t$ 倍加 $kh/2$。以这些第二侧首分量除残差中连接首方向与正交补的块，对各项取直和范数，共同的谱尾之和 $L$ 满足 $\sqrt L\le\sqrt t\sqrt L+\sqrt{2D/(kh)}$。故 $1-\lambda_{\max}=L/(h+L)=O(D)=O(\delta)$。为达此阶，在上文的两列构造中把布居固定为 $\varepsilon=0$ 时的值，并让两侧第二列都取 $\sqrt\varepsilon\,u$。两侧外积和均为 $\operatorname{diag}(1,\varepsilon)$，六个质量的改变量均为 $O(\varepsilon)$，而第二本征值为 $\varepsilon/(1+\varepsilon)$。沿用经验频率检验与相对熵下界即得所述的样本数阶。[精确边界条件与证明](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7438747589)
:::

::: {.theorem #thm-klein64-critical-coarse-tolerance title="粗边界容差的精确取样转折点" status="written-proof" proof="pf-klein64-critical-coarse-tolerance" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J, Critical coarse tolerance in six-outcome purity testing" request="https://github.com/the-omega-institute/trureturing-requests/issues/1536"}
取六类概率的原假设 $m_0=(7/48,5/48,1/12,1/6,5/24,7/24)$，备择状态到所有纯态的迹距离至少为 $\eta$。令 $c=z/(2\sqrt{xy})$，两类假设都满足 $1-c\le\kappa\eta^2$。给定固定 $\kappa\ge0$、两类错误概率上限 $0<\xi\le1/4$，当 $\eta\to0$ 时，独立观测六类标签的最优次数如下。

| 粗边界容差 | 六类标签观测次数 |
|---|---|
| $\kappa<\kappa_*$ | $\Theta(\eta^{-2}\log(1/\xi))$ |
| $\kappa\ge\kappa_*$ | $\Theta(\eta^{-4}\log(1/\xi))$ |

设 $b=(4-\sqrt6)/12$、$a=1-2b$、$d(w)=2w/(1+4w)$、$R(v)=(1+v)/(1-v)$，则
$$
\kappa_* = \frac{2}{1+R(d(b))^2+R(2b\,d(a)+a\,d(b))^2}=0.365811874584274\ldots .
$$
若可直接测量独立量子副本，则每个固定 $\kappa$ 的副本数都为 $\Theta(\eta^{-1}\log(1/\xi))$。

在原假设处，粗读数为 $x=y=1/4$、$z=1/2$，所以 $c=1$。系数也可随 $\eta$ 变化。令 $g=\max(0,\kappa_*-\kappa)$。所有备择中，六个读数与 $m_0$ 的最小最大范数距离为 $\Theta(\eta^2+\eta g^2)$，其中常数可对所有 $\kappa\ge0$ 统一选取。因此所需独立观测次数为
$$
\Theta\!\left(\frac{\log(1/\xi)}{\eta^2(\eta+g^2)^2}\right).
$$
过渡窗口在系数 $\kappa$ 上宽 $\sqrt{\eta}$。例如 $\kappa=\kappa_*-\eta^{1/4}$ 时，所需次数为 $\Theta(\eta^{-3}\log(1/\xi))$。
:::

::: {.proof #pf-klein64-critical-coarse-tolerance}
令 $\delta=\|m-m_0\|_\infty$、$\theta=1-\lambda_{\max}(\rho)$，取 $t=1/2$。把两侧的列外积和 $A,B$ 按 Frobenius 范数归一化，得 $d_0=\|A-B\|_F=\sqrt{2(1-c)}$。设 $D=\beta-1/4+t^2(\alpha-1/4)-2tc(\gamma-1/4)$。它是两侧四元组减去各自平均值后的平方误差，在 $m_0$ 附近为 $O(\delta)$。以 $A$ 的顶本征向量区分首行和余行，顶本征值 $h\ge1/2$。记两侧在正交补上的迹为 $L_A,L_B$。残差给出 $\sqrt{L_B}\le\sqrt t\sqrt{L_A}+O(\sqrt D+d_0)$：各列低侧首分量的模平方至少为高侧相应值的 $t$ 倍再加 $(1-t)h/8$，故可除以低侧首分量估计余行。又 $|L_A-L_B|\le\sqrt7 d_0$。真实状态的尾质量至多为两个尾迹的较大者，故 $\theta=O(D+d_0)$。

若某个备择序列的 $\delta=o(\eta)$、$1-c=O(\eta^2)$，则 $\eta\le\theta=O(\eta)$。取子列并调整列相位，高低两侧首行的平方模收敛到概率向量 $p,q$，其中 $\sum p_i^2=7/12$、$q_i=p_i/2+1/8$。高侧余行除以 $\sqrt\theta$ 后有极限 $W$，且 $W\sqrt p=0$。因 $D=o(\theta)$，低侧余行的极限为 $W\operatorname{diag}(\sqrt{p_i}/(2\sqrt{q_i}))$。记 $B_0$ 为 $\operatorname{diag}(p_i/(4q_i))$ 在 $(\sqrt p)^\perp$ 上的压缩，$X=WW^*$、$Y=WB_0W^*$。物理首行与余行间的块为 $O(\theta)$，用 Schur 补可知它对顶本征值的改变量为 $O(\theta^2)$，故 $\operatorname{tr}(X+Y)=2$。由两个余块之差及 Hilbert–Schmidt 柯西不等式，
$$
\liminf\frac{1-c}{\theta^2}\ \ge\ \frac{2\operatorname{tr}[(X-Y)^2]}{[\operatorname{tr}(X+Y)]^2}\ \ge\ \frac{2}{\operatorname{tr}[R(B_0)^2]}.
$$
末式把 $Z=(I-B_0)^{1/2}W^*W(I-B_0)^{1/2}$ 与 $R(B_0)$ 配对，两者成比例即取等。

下面的三维优化决定常数。在 $\sum p_i=1$、$\sum p_i^2=7/12$ 上，$\operatorname{tr}[R(B_0)^2]$ 只在 $(a,b,b,0)$ 的排列上最大。用 $e_3,e_4$ 表示四个布居的第三、第四基本对称多项式。压缩矩阵的特征多项式与 $\sum_i p_i(1+4p_i)\prod_{j\ne i}[s+(4s-2)p_j]$ 成比例。在 $s=1$ 处取对数导数，算出的目标严格随 $e_3$ 增、随 $e_4$ 减。四个分量正且互异时，这两个量是局部坐标。边界上有零坐标或重根。有零坐标时，最大化其余三项乘积即得 $a,b,b$。若两项均为 $r$，其余两项乘积为 $5/24-2r+3r^2$，故 $0\le r\le b$。在 $r\le1/40$ 时 $e_3\le1/96<ab^2$；在 $[1/40,b]$ 上目标导数的符号与 $12r-1$ 相同。源证明给出完整有理多项式及各项符号界。在最大点 $B_0$ 的三个本征值为 $0,d(b),2b\,d(a)+a\,d(b)$。

为在临界值实现最难区分的备择，取这个 $p$ 及取等的 $W$。两侧首行取 $\sqrt p,\sqrt q$，余行分别取 $\sqrt\varepsilon W$ 与 $\sqrt\varepsilon W\operatorname{diag}(\sqrt{p_i}/(2\sqrt{q_i}))$。在各侧两个不等的正坐标间转移 $O(\varepsilon)$ 布居，重新把 $W$ 投影到 $(\sqrt p)^\perp$。由隐函数定理可使 $\alpha,\beta$ 保持原值，两个转移量在零点的雅可比对角且可逆。首行与余行正交，居中误差的一阶振幅相消，所以 $D=O(\varepsilon^2)$、$1-c=O(\varepsilon^2)$、$\delta=O(\varepsilon^2)$，而 $\theta$ 与 $\varepsilon$ 同阶。再将低侧余行乘 $1+s\varepsilon$。第一项比值由 $F(v)=2\operatorname{tr}[(X-vY)^2]/[\operatorname{tr}(X+vY)]^2$ 给出，$v=(1+s\varepsilon)^2$，且 $F'(1)<0$。比值对 $\varepsilon,v$ 解析，故足够大的固定 $s$ 使它从小于 $\kappa_*$ 的一侧逼近。反解 $\theta=\eta$ 得到包含等号的构造。

因此低于临界值时所有备择的 $\delta$ 至少为 $\eta$ 的一个固定正倍数，精确粗边界上的秩二族达到同阶。达到或超过临界值时，最小分离为 $\Theta(\eta^2)$。对六种标签用经验频率检验给出上界。因 $m_0$ 每项均为正，所构造备择的单次相对熵为 $O(\delta^2)$，二元检验给出匹配下界。原始量子副本可用两副本交换测量，精确粗边界上的混合态含权重 $1-\eta$ 的原假设纯态，给出副本下界。[临界容差的完整证明](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7439187029)

为使估计对移动的 $\kappa$ 一致，沿物理态的首特征向量取正交补。物理尾迹恰为 $\theta\operatorname{tr}H$，两组归一化帧的尾迹均为 $O(\theta)$。将高侧尾列除以 $\sqrt\theta$ 再向 $(\sqrt p)^\perp$ 投影，上述两组极限矩阵的有限误差为 $O(e)$，其中 $e=\sqrt{\delta/\theta}+\theta$。这是因为首行与尾行之间的残差范数为 $O(\sqrt\delta)$，而低侧各列首分量有统一正下界。此时 $\sum p_i^2=7/12+O(\delta+\theta)$。最大布居与次大布居有一致的正间距，两者也都远离零，故可在两者间移动 $O(\delta+\theta)$ 的质量恢复精确平方和。压缩矩阵及其目标函数的改变量同阶。代回矩阵柯西不等式，得到 $(1-c)/\theta^2\ge\kappa_*-O(e)$。结合 $\delta\ge c_0\theta^2$ 和容差条件，推出 $\delta\ge c_1\eta g^2$。

反向在四维构造中将低侧尾行乘以 $\sqrt v$。因 $F'(1)<0$，隐函数定理可同时实现 $\theta=\eta$ 和 $(1-c)/\theta^2=\kappa_*-g$，且 $\varepsilon=O(\eta)$、$v-1=O(\eta+g)$，对零附近的 $g\ge0$ 一致。首行与尾行之间的残差为 $O(\sqrt\varepsilon(|v-1|+\varepsilon))$，其余块为 $O(\varepsilon)$，故六个质量的偏差至多为 $O(\eta^2+\eta g^2)$。对远离零的 $g$ 可用精确粗边界上的秩二族。对 $\kappa\ge\kappa_*$ 可直接使用临界态。[过渡窗口的完整证明](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7439298781)
:::

::: {.theorem #thm-klein64-rank-leakage title="六叶与十二叶覆盖上低秩态的最小禁类质量" status="written-proof" proof="pf-klein64-rank-leakage" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7440183380" request="https://github.com/the-omega-institute/trureturing-requests/issues/1551"}
使用正交地址基。每条无序非对角边的质量包括端点的两种次序。取两侧相对的双地址组 $A,B$ 和另一对 $C,D$。六叶非传递四元群同时交换 $A,B$ 的两个成员，并可独立交换 $C,D$ 的两个成员。要求 $B,C$ 各自的内部边、$A$–$B$ 与 $C$–$D$ 的匹配类以及 $A$–$D$ 类各有至少 $t$ 的质量。把两组错配及所有 $A$–$C,B$–$C,B$–$D$ 类的质量之和记为 $\varepsilon$。

在十二叶双换位覆盖上，四个双组同步互换。要求 $B,C,D$ 各自的内部边及各组与 $A$ 的匹配类分别至少为 $t$。此时 $\varepsilon$ 是它们与 $A$ 的错配质量以及 $B,C,D$ 中各组之间的质量之和。给定上述信号下限，两种覆盖的结果如下。最后一列是从独立的类标签检验 $\varepsilon=0$ 对表中低秩备择时的最优观测次数，两个假设的误判概率均至多为 $0<\xi\le1/4$。

| 覆盖 | 备择秩上界 | 最小 $\varepsilon$，$t\downarrow0$ | 所需独立观测次数 |
|---|---:|---|---|
| 六叶 | $4$ | $\Theta(t^5)$ | $\Theta(t^{-5}\log(1/\xi))$ |
| 十二叶 | $5$ | $\Theta(t^4)$ | $\Theta(t^{-4}\log(1/\xi))$ |

若可联合测量独立量子副本，六叶与十二叶所需的最优副本数分别为 $\Theta(t^{-5/2}\log(1/\xi))$ 和 $\Theta(t^{-2}\log(1/\xi))$。
:::

::: {.proof #pf-klein64-rank-leakage}
将 $G=\rho/\|\rho\|_F$ 写成列的 Gram 矩阵，所有列范数至多为一。令 $q=\sqrt{t/8}$、$h=\sqrt{\varepsilon}$。正类中至少有一个内积的模达到 $q$，禁类中各项至多为 $h$。若 $h\le q^2/2$，$B$ 的两列范数均至少为 $q$。选一个模至少为 $q$ 的匹配内积，匹配列在另一列方向的投影至多贡献 $h/q$，所以其垂直分量的范数至少为 $q/2$。两奇异值之积至少为 $q^2/2$，故最小奇异值至少为 $q^2/3$。对 $C$ 也成立。

六叶情形在四维内记 $P_B,P_C$ 为两组列张成平面的投影。由 $\|B^*C\|\le2h$ 得 $\|P_BP_C\|\le18h/q^4$。同理对任意 $a\in A,d\in D$ 的列有 $\|P_Ca\|,\|P_Bd\|\le5h/q^2$。两平面均为二维，主角公式给出 $\|I-P_B-P_C\|=\|P_BP_C\|$。因此正的 $A$–$D$ 内积须满足 $q\le28h/q^4$，推出五次下界。十二叶情形中 $B,C,D$ 的六列 Gram 主子矩阵与三个对角块的直和相差至多 $h$（Frobenius 范数），每块最小特征值至少为 $q^4/9$。若总秩至多五，必有 $h\ge q^4/9$。两种情形下，$h>q^2/2$ 已满足所需下界。

六叶上界取四个单位向量 $e_0,f_0,e_1,f_1$，相互之间只有 $\langle e_1,f_1\rangle=s$ 非零。令 $B=(e_0,s e_0+s^2 e_1)$、$C=(f_0,s f_0+s^2 f_1)$。取 $a_0=s(1-s^2)e_0-e_1+s f_1$、$d_0=s(1-s^2)f_0-f_1+s e_1$，另两列为零。所需内积均为 $s$ 的同阶量，唯一非零禁边内积为 $s^5$。十二叶取正交基 $e_1,e_2,e_3,f$，三组分别取 $(e_j,\sqrt{s}\,e_j+s f)$，$A$ 的两列取 $\sqrt{s}\sum_j e_j-f$ 与零。所需内积为 $\sqrt{s}$，三个弱列两两内积为 $s^2$。两构造的 Gram 范数在零附近均有正下界，分别选 $s$ 为 $\sqrt{t}$ 与 $t$ 的适当常数倍。

遇到一次禁类即拒绝零泄漏，给出观测次数上界。为匹配下界，对构造中的每条禁边 $(i,j)$，令其正内积为 $w$，向地址 Gram 矩阵加正矩阵 $w(e_i-e_j)(e_i-e_j)^*$。该禁边归零，所需正内积保持原值，预留常数余量可使归一化后的质量均达到 $t$。归一化后两组完整概率的逐项平方根相距 $O(w)$，且零泄漏态与低秩态的概率比在后者的支撑上一致有界，因为对角改变量至多为 $2w$，而原对应对角为六叶的 $\Theta(s^2)$、十二叶的 $\Theta(s)$。由平方差分解，单次相对熵至多为 $O(w^2)$，合并标签后此上界仍成立。独立样本的相对熵相加，二元检验给出表中的下界。 [六叶证明及样本数](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7440183380) · [十二叶谱界](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7440168451)

设指数 $p$ 为 $5$ 或 $4$，秩上界 $r$ 为 $4$ 或 $5$。将零泄漏态截断到最大的 $r$ 个特征方向并归一化，所得态的迹距等于删去的特征值之和 $d$。若 $d$ 至多为 $t$ 的一个足够小的常数倍，则两组 Frobenius 归一化密度的差为 $O(d)$，截断态的正类质量仍至少为 $t/2$，禁类总质量至多为 $O(d^2)$。由泄漏下界得 $d=\Omega(t^{p/2})$；更大的 $d$ 也满足此下界。固定 $r$ 的单侧谱秩检验和独立重复给出副本数上界。反向，相应补正的零泄漏态是含权重 $1-O(t^{p/2})$ 的低秩态的混合。取 $n$ 个副本，其中纯由低秩态组成的分量权重为该系数的 $n$ 次幂，给出下界。[谱秩检验，定理 1.11](https://arxiv.org/abs/1501.05028) · [副本数完整证明](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7440222001)
:::

### 逐级角标的可逆乘法

::: {.theorem #thm-klein64-graded-word-quaternions title="角点三旋确定可逆字乘法的有理代数" status="written-proof" proof="pf-klein64-graded-word-quaternions" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7437167785" request="https://github.com/the-omega-institute/trureturing-requests/issues/1612"}
每级细分以 $\mathbb F_2^2$ 的零元标中心，其余三元标三个角。深度 $L\ge1$ 的字空间是 $V=(\mathbb F_2^2)^L$，角点三旋 $T$ 逐位作用。考虑有理含幺结合代数 $A=\bigoplus_{x\in V}\mathbb Q u_x$，其中 $A_0=\mathbb Q1$，各 $u_x$ 可逆，$A_xA_y=A_{x+y}$，中心为 $\mathbb Q$。若某个代数自同构把每条 $A_x$ 送至 $A_{Tx}$，则 $A\cong\mathbb H_{\mathbb Q}^{\otimes L}$，其中 $\mathbb H_{\mathbb Q}=(-1,-1)_{\mathbb Q}$。矩阵单位的箭头乘法保留首尾匹配规则，这里的字乘法使每两条基线的乘积均非零。深度三给出 $M_4(\mathbb H_{\mathbb Q})$，最小非零有理模维数为 $16$，扩到 $\mathbb Q(i)$ 后分裂成八阶全矩阵代数。
:::

::: {.proof #pf-klein64-graded-word-quaternions}
每个 $u_x^2$ 都是非零标量，故互换两基元的因子为符号 $(-1)^{b(x,y)}$。结合律使 $b$ 成为交替双线性型；其根空间中的齐次元为中心元，所以 $b$ 非退化。平方的有理平方类在 $T$ 轨道上相同。又 $x+Tx=T^2x$，故乘积平方公式给出 $[u_x^2]=[(-1)^{b(x,Tx)}]$。令 $q(x)=b(x,Tx)$。由于 $T$ 保 $b$ 且 $T+T^{-1}=I$，[$q$ 的极化为 $b$](lean:D5/S3/QuadraticForms/CornerCyclicPlane.refinement_add)。每个非零、非退化、$T$ 稳定的空间都含 $q(x)=1$ 的向量。于是 $\langle x,Tx\rangle$ 非退化，其三个非零字都可用有理数缩放到平方为 $-1$。两生成元反交换，给出 Hamilton 四元数因子。[正交补 $T$ 稳定](lean:D5/S3/QuadraticForms/CornerCyclicPlane.split_plane)，与之对应的齐次元和此因子对易。两子代数的张量基逐一乘到不同字线上，因此乘法给出同构，递归即得结论。

在模型的一位取 $1,i,j,k$。置换三虚单位时，对奇置换再同时乘 $-1$，就得到提升整个角点 $S_3$ 的代数自同构。张量字含偶数个虚单位时平方为正；三级有 $28$ 条正平方线（含单位）及 $36$ 条负平方线。四元数范数在 $\mathbb Q$ 上各向异性，且 $\mathbb H\otimes\mathbb H^{\mathrm{op}}\cong\operatorname{End}_{\mathbb Q}(\mathbb H)$，四元数共轭识别相反代数。故三重张量是 $M_4(\mathbb H)$。在 $\mathbb Q(i)$ 上，用 $\operatorname{diag}(i,-i)$ 和 $\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)$ 即可分裂一个四元数因子。[有理分类证明](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7437167785)
:::

::: {.corollary #cor-klein64-graded-word-holonomy title="无向坐标轴输运的平行字算子" status="written-proof" proof="pf-klein64-graded-word-holonomy" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7437211297" request="https://github.com/the-omega-institute/trureturing-requests/issues/1612"}
在三级模型中，将展开输运投到三根无向坐标轴的置换，再在各四元数因子上采用上述带符号提升。所得 $64$ 维平坦系统延拓越过原曲面的四个锥点，其全局平行算子代数为 $\mathbb Q(\sqrt{-2})\oplus M_3(\mathbb Q)$，有理维数 $11$。
:::

::: {.proof #pf-klein64-graded-word-holonomy}
轴置换 $S_4\to S_3$ 的核为偶数次坐标换号组成的 Klein 四元群，包含所有锥点子午环的输运。取 $r=-(1+i+j+k)/2$、$t=j-k$，其共轭给出三旋与带符号换位；令 $R=r^{\otimes3}$、$S=t^{\otimes3}/2$，则 $R^3=1$、$S^2=-2$、$SRS^{-1}=R^{-1}$。在复分裂的八维表示中，$R$ 的 $1,\omega,\omega^2$ 重数为 $2,3,3$，其中 $\omega$ 是本原三次单位根。幂等元 $p=(1+R+R^2)/3$ 与 $1-p$ 的角代数分别为 $\mathbb H$、$M_3(\mathbb H)$。与 $R$ 对易使算子按这两块分解。第一块中 $pS$ 的中心化子为 $\mathbb Q(\sqrt{-2})$。第二块中 $R^2+R+1=0$；$R,S$ 的关系至多张成四维，而 $r,t$ 在 $\mathbb H$ 中实现同一关系并生成该除代数。因此第二块生成的代数为 $\mathbb H$，它在 $M_3(\mathbb H)$ 中的中心化子为 $M_3(\mathbb Q)$。[固定代数与延拓证明](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7437211297)
:::

::: {.theorem #thm-klein64-word-sign-lifts title="同一角点置换的八种有理符号提升" status="written-proof" proof="pf-klein64-word-sign-lifts" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7437383445" request="https://github.com/the-omega-institute/trureturing-requests/issues/1612"}
保持三级字的六十四条有理直线及几何群 $S_4=K\rtimes S_3$ 对它们的置换，$K\cong V_4$ 是偶数次坐标换号群。按逐条固定字线的代数自同构共轭，作用提升到 $A=\mathbb H_{\mathbb Q}^{\otimes3}$ 的群同态恰有八种，对应三个有标号位置的子集。允许交换位置时由子集大小 $k$ 分类。记 $\mathbb H=\mathbb H_{\mathbb Q}$，三种固定代数如下。

| $k$ | 一个子午环固定的代数 | 越过全部锥点的最大平坦纤维 | 全局平行代数 |
|---:|---|---|---|
| $0$ | $M_4(\mathbb H)$ | $M_4(\mathbb H)$ | $\mathbb Q(\sqrt{-2})\oplus M_3(\mathbb Q)$ |
| $1$ | $M_4(\mathbb Q(i))$ | $M_4(\mathbb Q)$ | $\mathbb Q^3$ |
| $2$ | $M_2(\mathbb H)^2$ | $\mathbb H^4$ | $\mathbb Q\oplus\mathbb Q(\sqrt{-2})$ |
| $3$ | $M_4(\mathbb Q(i))$ | $M_4(\mathbb Q)$ | $M_2(\mathbb Q)\oplus\mathbb Q$ |
:::

::: {.proof #pf-klein64-word-sign-lifts}
逐条固定字线的自同构恰为 $V=(\mathbb F_2^2)^3$ 的符号特征，故两提升之差是取值于 $V^*$ 的一阶余循环。因 $T-1$ 可逆，可通过特征共轭将三旋 $T$ 上的值调零。镜面反演 $T$，其余循环值必被 $T$ 固定，因而也为零。剩余自由度是 $S_3$ 等变的 $K\to V^*$。$K$ 与三个字位的对偶都是二元域上的自然二维模，其等变自同态只有零和恒等。每一位可选择让 $K$ 通过 $i,j,k$ 的内共轭作用，或让它平凡作用，给出三个独立选择。

子午环的共轭生成 $K$。若 $k$ 为奇数，一条子午环由所选位上同一虚单位的乘积实施，其平方为 $-1$，生成使 $A$ 分裂的子域 $\mathbb Q(i)$，其中心化子为 $M_4(\mathbb Q(i))$。三个等轴元一起生成 $\mathbb H$，中心化子为 $M_4(\mathbb Q)$。若 $k=2$，一个等轴乘积是迹零对合，其两个特征空间给出等秩角代数。两个不同等轴乘积对易，其四个联合投影给出四个四元数角。由此得到前两列。

$k=0$ 的全局代数已在上文求出。$k=1$ 时其余两个因子为 $\operatorname{End}_{\mathbb Q}(\mathbb H)$，作为 $S_3$ 模的 $\mathbb H$ 分为平凡线、符号线和标准二维模，故得 $\mathbb Q^3$。$k=2$ 时四个投影分为大小 $1,3$ 的轨道，其稳定子在剩余四元数中的固定域分别为 $\mathbb Q,\mathbb Q(\sqrt{-2})$。当 $k=3$，置 $I=i^{\otimes3},J=j^{\otimes3},K'=k^{\otimes3}$，它们生成内部四元数。在其中以上文 $r,t$ 的公式取 $r',t'$。$(r')^{-1}R,(t')^{-1}S$ 在四维有理重数模上满足 $S_3$ 的关系。约化迹的乘法给出三旋迹 $1$。在此模的自同态代数上，镜面仅固定位于零或保留轴上、且保留轴出现偶数次的四个可延拓字，符号全正。因此模上的镜面迹绝对值为 $2$；该模分解为两个相同的一维特征与一个标准二维模。这给出表的最后一项。[提升分类和固定代数原证](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7437383445)
:::

经标定的子午环在选中的各位置作用同一未知 Pauli 轴。三轴都可能时，要用一程确切辨认子集，闲置辅助系统的最小维数是八。任一非恒等三位 Pauli 字都是两个不同候选子集在两候选轴下的相对算子：取字中出现的轴和另一个轴，用两子集的局部隶属情形表示恒等、第一轴、第二轴或第三轴。正交性迫使探针约化态的 $63$ 个非平凡 Pauli 期望全为零，故它等于 $I_8/8$，纯探针的 Schmidt 秩为八。三个 Bell 对达到此界。无辅助系统时，对同一个固定子午环用新的 $Z$、$X$ 基乘积探针分别走一程，取两次翻转位置的并就能确定子集。[探针成本证明](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7437426631)

::: {.theorem #thm-klein64-global-hamilton-frames title="四元数因子标架的全局输运" status="written-proof" proof="pf-klein64-global-hamilton-frames" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comments 7437770832 and 7438640053" request="https://github.com/the-omega-institute/trureturing-requests/issues/1612"}
在三个位置各取 $1,i,j,k$ 且角标置换同时作用于三处的上述模型中，把三级字空间分成三个两两正交、非退化、在角点三旋下稳定的二元平面，每个平面给出一个带分次的 Hamilton 因子。无序分解恰有四种。允许所有保三旋、保交换型的线性换字，四种分解上的像是 $A_4$。沿曲面的角标输运，其中两种无序分解在每条闭路后都保持原样，且只有坐标分解中的三个因子都能逐个保持。在角标置换的符号二重覆盖上，四种分解的每个因子都能逐个保持；该覆盖在锥点也无分歧。八种符号提升给出同一标架置换。
:::

::: {.proof #pf-klein64-global-hamilton-frames}
写 $\mathbb F_4=\mathbb F_2[\omega]$，令 $\omega x=Tx$，其中 $T$ 是三旋。交换型 $b$ 给出 Hermitian 型 $h(x,y)=b(x,Ty)+\omega b(x,y)$。其域迹为 $b$，且 $h(x,x)=b(x,Tx)$。在三个字位置组成的正交单位基中，向量的范数为非零坐标数的奇偶性。首个单位向量有 $9+27=36$ 种选法，正交补中的第二个有 $6$ 种，第三个有 $3$ 种。因此酉群阶为 $648$。每个无序标架有 $3!\,3^3=162$ 个有序单位基，故共有四个标架。[Hermitian 型及计数](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7437770832)

记坐标标架为 $\infty$。其余单位直线各有唯一代表 $(1,\omega^a,\omega^b)$。对 $s=0,1,2$，满足 $a+b=s\pmod3$ 的三线两两正交，构成标架 $s$。固定 $\infty$ 的酉矩阵是单项矩阵。置换坐标保持总指数，对角相位的指数 $u,v,w$ 使 $s$ 增加 $u+v+w$；重新归一化首坐标只从总指数减去三的倍数。故稳定子在其余三个标架上恰给出三次循环群。酉群在四个标架上传递，置换像阶为 $12$，从而为 $A_4$；核由三个相位乘积为一的单项矩阵组成，阶为 $54$。

几何输运经 $S_4\to S_3$ 同时置换三个位置的无向轴。轴三旋是公共标量，在所有直线上均平凡。轴换位是域共轭乘公共标量，交换标架 $1,2$ 并固定 $\infty,0$。在标架 $0$ 内，它固定 $(1,1,1)$ 所在直线，交换指数对为 $(1,2)$、$(2,1)$ 的两线。角标置换的符号核固定全部十二条直线，锥点子午环落在 $S_4\to S_3$ 的核中，故对应的二重覆盖可无分歧地延拓。字生成元上的符号保留各条齐次线。[全局作用与覆盖证明](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7438640053)
:::
