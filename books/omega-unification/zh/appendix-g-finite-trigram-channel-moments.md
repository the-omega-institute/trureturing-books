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

## 连续反转调用的奇偶位恢复 {#ou-native-three-call-parity-recovery}

`MODEL / ARGUED` 使用一个隐藏奇偶双位，在对应十六门块内均匀选取初始门，并在每相邻两次普通信道调用之间独立进行一次原生反转重置 $P$。[两次调用最优值](appendix-g-tft-phase-information-cost.md#ou-native-reversal-two-query-risk)在双位目标下为 $2/5$。记 $J_n$ 为允许任意相干记忆及自适应控制时，$n$ 次调用同时猜对两位的等先验最大概率。则

$$
J_n\le\min\left\{1,\frac14\left(\frac85\right)^{n-1}\right\}.
$$

事实上，在每个块上，转移概率满足 $P_{gh}\le(8/5)D_{gh}$，其中 $D_{gh}=1/16$。对任意固定策略及真块，将给定完整门历史的非负正确判决概率求平均。上述逐项界给出相对于独立重抽实验至多 $(8/5)^{n-1}$ 的因子。独立重抽实验中各次调用对所有块均平均为同一个退极化信道，且抽取独立。因此其完整输出律与隐藏双位无关，等先验正确率为 $1/4$。由此得到覆盖上述全部策略的上界。

### 三次调用共用块基测量

每一侧独立公平选取一个参考符号积，该侧四个参考旋子构成正交归一基。三个调用分别使用自己的最大纠缠标签输入，利用[固定双侧等距映射](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-parity-hidden-in-one-query)将两个输出因子分别在其参考基上测量。若某侧的参考符号恰等于未知真实符号，则称该侧匹配。匹配侧报告实际门标签。不匹配侧报告独立均匀的基结果，因为它与四个参考旋子的内积绝对值均为 $1/2$。即使给定全部真实门历史，后者的报告也均匀。

对每个相邻调用对，分别记录左右测量标签是否相同的二元指示量。取结果顺序为 $(1,1),(1,0),(0,1),(0,0)$。四种可能的匹配情形下，这些结果的概率为

| 匹配情形 | $(1,1)$ | $(1,0)$ | $(0,1)$ | $(0,0)$ |
|---|---:|---:|---:|---:|
| 两侧 | $1/10$ | $0$ | $0$ | $9/10$ |
| 仅左侧 | $1/40$ | $3/40$ | $9/40$ | $27/40$ |
| 仅右侧 | $1/40$ | $9/40$ | $3/40$ | $27/40$ |
| 两侧均无 | $1/16$ | $3/16$ | $3/16$ | $9/16$ |

由重置律，匹配侧标签不变的概率为 $1/10$。当两侧匹配时，两个标签相同指示量一致。不匹配侧两个相继均匀报告相同的概率为 $1/4$，且与另一侧独立。给定上一测量标签及全部更早结果，表中的分类概率仍相同。因为真实转移分类的概率与当前实际门标签无关，新抽出的均匀不匹配报告也独立于真实门转移。故两个间隔的相同指示量对在给定匹配情形后独立。同一论证表明，无论有多少间隔，其初始报告标签均匀，且每个新报告标签在所属相同与否的类别中均匀。

在三次调用的两个间隔中，记表中四行概率为 $p_h$。等先验匹配情形的最大似然正确率为

$$
\frac14\sum_{e,f\in\{(1,1),(1,0),(0,1),(0,0)\}}\max_h p_h(e)p_h(f)=\frac{5843}{12800}.
$$

为核验，按上述顺序，十六个最大值构成如下对称矩阵

$$
\begin{pmatrix}
1/100&3/256&3/256&9/100\\
3/256&81/1600&9/256&243/1600\\
3/256&9/256&81/1600&243/1600\\
9/100&243/1600&243/1600&81/100
\end{pmatrix}.
$$

参考双位均匀选取，因而每个真块在该实验中均诱导相同的均匀匹配情形先验。将最大似然匹配情形与参考符号组合起来得到真实双位的猜测。因此每个真块的正确率相同。特别地，完整三次调用的 Bayes 最优值及最坏块最优值均至少为 $5843/12800$，严格超过两次调用的最优值 $2/5$。上述统一上界给出 $J_3\le16/25$。

## 不相交载荷对上的重复奇偶位判决 {#ou-native-disjoint-pair-recovery}

`MODEL / ARGUED` 固定一个均匀抽取的隐藏奇偶双位，初始门在对应原生块内均匀选取。如[两次查询风险定理](appendix-g-tft-phase-information-cost.md#ou-native-reversal-two-query-risk)，每两次相邻调用之间施加一次独立的原生反转重置 $P=(I+K\otimes K)/10$。使用 $2m$ 次调用，将 $(1,2),(3,4),\ldots,(2m-1,2m)$ 组成不相交的载荷对。对每对使用该定理中的实双载荷输入 $\operatorname{vec}(K_{i,i})/2$ 与十六坐标射线测量。给定奇偶块，输出在十个射线对上均匀。给定过去记录，下一对的条件输出律也相同，因为重置后的位移射线分布与块内初始门标签无关。因此给定隐藏双位，$m$ 个输出相互独立。

记双位 $s,t$ 对应的两个目标射线为 $a_s,b_t$，取 $j$ 为 $+1$、$k$ 为 $-1$。十点支撑 $A_{st}$ 由 $(a_s,b_t)$ 及两坐标均不同于各自目标的九个射线对组成。任意两个不同支撑有六个交点。若仅一位不同，则相同侧有三个非目标值，相异侧有两个避开两种目标的射线。若两位均不同，则两点分别使用各自的目标对，另四点在两侧均避开两种目标。任意三个支撑有四个交点，恰为 $\{1,i\}^2$ 中的射线对，它们也构成四重交集。事实上，三个奇偶块中一个左位出现两次，而相应右位不同。若左射线是重复左位的目标，则需要两个不同的右目标。若左射线是另一左位的目标，则需在自己的块中取一个右目标，却需在另两个块中避开两种右目标。两者均不可能。左射线为中性射线时，右射线也须为中性射线。

对这组规定的测量，每个相容假设具有相同的似然 $10^{-m}$，Bayes 最优规则可选择任一相容块。由四个乘积支撑 $A_{st}^m$ 的容斥公式，最优正确率为

$$
S_m=1-\frac32\left(\frac35\right)^m+\frac34\left(\frac25\right)^m.
$$

由于目标重标号对称性，遇到并列时均匀选择即在每个块中达到相同正确率，故对这些规定观测也达到最坏块最优值。这给出任意 $2m$ 次调用策略的一个趋于一的下界。例如四次调用可达到 $29/50$。同理，采用另一侧作为不变或变化标记的固定双载荷构造，可进行指定一位的实验。两个位值下十点支撑的交集有六点，因为不变分支能确定该位，变化分支的每个非单位标记允许两个共同的中性左射线。重复 $m$ 对之后最优正确率为 $1-\tfrac12(3/5)^m$。两种配对策略的错误概率均为 $(3/5)^m$ 的量级。
