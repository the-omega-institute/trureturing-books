# 有限零点表与卦门频矩

**有限零点表留下多大的单次可辨信号？** 沿用[两素数路径实验](appendix-g-octant-path-clock-readouts.md#ou-quantum-depth-queries)的底数 $2,3$ 八等分相位钟与字典序卦门。每一步从 Odlyzko 表的前 $10{,}000$ 个正虚部记录独立、有放回抽样，两侧共用该步的记录。按表值两侧各 $3\cdot10^{-9}$ 的闭区间标定门。深度一、深度二的先验各半，只给观察者一次普通信道调用，可以携带任意量子参考。

::: {.proposition #prop-ou-finite-zero-quantum-query title="有限零点样本的一次量子查询界" status="written-proof" proof="pf-ou-finite-zero-quantum-query" repository="https://github.com/the-omega-institute/trureturing-experiments" source="One quantum query with a finite zero table" request="https://github.com/the-omega-institute/trureturing-requests/issues/1634"}
在上述标定下，最优猜中率满足 $0.532092033<P_1<0.532092061$。把信号与四维参考制成最大纠缠态，猜中率严格小于 $0.53209126$。
:::

::: {.proof #pf-ou-finite-zero-quantum-query}
令 $p$ 为整数频数表归一化所得的门分布，$p*p$ 为同一群乘法下的两步分布。把信号指标排在前，取未归一化的 Choi 差矩阵 $C=\sum_g (p_g-(p*p)_g)\operatorname{vec}(U_g)\operatorname{vec}(U_g)^\dagger$。校验程序用 $128$ 位 Arb 区间逐一检查每条记录在两只钟上均落入唯一格，随后全部以有理数计算。矩阵 $G$ 确定纯探针，$K=I_4\otimes G$。对称矩阵 $-I<S<I$ 给出测量效应 $(I\pm S)/2$，从而给出下界 $1/2+\operatorname{tr}(SKCK^\top)/(4\operatorname{tr}(G^\top G))$。

上界证书满足 $Y\pm C>0$ 和 $\operatorname{tr}_{\rm signal}Y<uI$。对 $KCK^\dagger$ 的正、负谱子空间分别用这两个不等式，得到 $\|KCK^\dagger\|_1\le\operatorname{tr}(KYK^\dagger)\le u\operatorname{tr}(G^\dagger G)$。纯化和施密特分解表明，四维参考足以覆盖所有探针，故 $1/2+u/4$ 界住最优猜中率。对最大纠缠探针另用 $B\pm C>0$ 得上界 $1/2+\operatorname{tr}(B)/16$。原稿列出 $G,S,Y,u,B$ 的有理数证书，逐个顺序主子式验证正定，并以整数比较得出陈述中的三个严格界。[固定版本的表格约定与矩阵证书](https://github.com/the-omega-institute/trureturing-experiments/blob/448cc098bee4cd2d0d6b2b617d548f8f70d6e5c1/experiments/ch39-omega-research/replay/route-readout-certificates/query-notes/zero-query.md)
:::

::: {.proposition #prop-ou-trigram-query-moments title="一次和两次调用分别看见哪些频数误差" status="written-proof" proof="pf-ou-trigram-query-moments" repository="https://github.com/the-omega-institute/trureturing-experiments" source="Which gate-frequency errors can one or two uses see?" request="https://github.com/the-omega-institute/trureturing-requests/issues/1635"}
以 $s,t\in\{-1,1\}^3$ 表示门的两侧标签。记 $\chi_A$ 为掩码 $A$ 选中坐标的乘积，$c_{AB}=\mathbb E[\chi_A(s)\chi_B(t)]$。一次普通调用的全部信道统计恰好确定 $A,B\in\{0,\ldots,6\}$ 的 $49$ 个矩，包括恒为一的归一化项。在 $64$ 个权重上，测量映射的核维数为 $15$。若权重全正，则一步与任意指定的 $d\ge2$ 步给出相同的单次调用信道，当且仅当这 $49$ 项中的 $48$ 个非常数矩全部为零。两次并行调用若共用同一次抽出的门，完整信道统计能确定全部 $64$ 个矩。
:::

::: {.proof #pf-ou-trigram-query-moments}
取四元数坐标单位 $e_i$，令 $T_{ij}(x)=e_i x\bar e_j$。由 $\operatorname{tr}(x\mapsto a x\bar b)=4\operatorname{Re}(a)\operatorname{Re}(b)$，向量 $\operatorname{vec}(T_{ij})/2$ 构成正交归一基。以此基表示归一化 Choi 态，其 $(i,j),(k,l)$ 元为 $c_{m_i\oplus m_k,m_j\oplus m_l}/16$，其中 $(m_0,m_1,m_2,m_3)=(0,1,2,4)$，$\oplus$ 为逐位异或。单侧出现的掩码恰为 $0$ 至 $6$。双侧可独立取遍，且不同 Walsh 特征正交，因此线性秩为 $49$。

若全支撑的酉共轭平均在某个无迹矩阵上保持希尔伯特–施密特范数，则每个门的共轭结果相同。该矩阵于是与所有相对门乘积对易。两侧分别在固定的克莱因四元群陪集中变换标签，这些相对乘积包含全部 $16$ 个 $T_{ij}$ 的射影类。它们张满矩阵代数，其共同对易子仅有标量。在无迹矩阵单位球上由紧致性得到严格收缩。一步信道若等于它的第 $d$ 次幂，迭代即知所有无迹输入均映到零。这是完全去极化信道，在上述基中恰为 $48$ 个非常数矩消失。反向由幂等性成立。

两次调用各带一个最大纠缠参考。共用同一门时，输出是纯 Choi 投影张量平方的均值。两个单次掩码可异或得到任意掩码，包括 $7=1\oplus6$。由字符反演即可复原权重。这一结论使用多次重做实验所估计的信道统计。上述零点样本有 $46$ 个可见非常数矩及全部 $15$ 个隐藏矩非零，归一化 Choi 态到 $I_{16}/16$ 的 Frobenius 距离平方为 $65641/50000000$。[掩码计数与有限样本复算](https://github.com/the-omega-institute/trureturing-experiments/blob/0595cd756736088e8c73814e7850633e213a4541/experiments/ch39-omega-research/replay/route-readout-certificates/query-notes/trigram-query-moments.md)
:::
