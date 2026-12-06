# 指定门址准入掩码的带旗精确读取 {#ou-native-tangent-mask-permanent}

在固定末点考虑非空有限的已知候选单位离开向量，以及满足 $q_*(z)>0$ 的出现项。将平行或反平行的向量合并，因为同类原门址的准入位相同。记 $m$ 个不同的无向方向为 $V_1,\ldots,V_m$。承诺涵盖每个单位入切向 $T$，输出是各等价类的直角准入掩码
$$
 S(T)=\{i:\langle V_i,T\rangle=0\}.
$$
将每个等价类的准入位复制到其成员门址，即可恢复原门址掩码。在共同正交归一标架中供应实入切向 ket 的至多 $k$ 个副本。在每个实际出现项与所选地址上，新供应的相位态与 $T$ 无关，并与切向及消费端记忆以张量积供应。纯相位最优值 $q_*(z)$ 使用与联合策略相同的接受对上限和经典地址规则，并要求在每个实际出现项上精确。一个联合策略必须在乘积承诺中的每个 $(z,T)$ 上精确。

任一精确联合仪器在所有非空掩码上的成功概率均为零。空掩码在 $k<m$ 时成功概率为零，在 $k=m$ 时首次可取得正成功概率。在此副本上限下，任一空掩码切向的最优概率为
$$
 q_*(z)\,\frac{m!}{\operatorname{per}(G)}
 \prod_{i=1}^m|\langle V_i,T\rangle|^2,\qquad G_{ij}=\langle V_i,V_j\rangle.
$$
当 $k>m$，其最优概率为 $q_*(z)\|\Pi_k T^{\otimes k}\|^2$，其中 $\Pi_k$ 是 $\operatorname{Sym}^k(\mathbb C^3)$ 中到下列空间的正交投影。
$$
 \left(\sum_{i=1}^m\operatorname{Sym}^k(V_i^\perp)\right)^\perp .
$$
纯相位最优值可达到时，上述概率均可实现，否则给出上确界。其余概率对应无结论的输出。

[单门址与共同相位源](appendix-g-native-invariant-profile-costs.md#ou-native-tag-universal-right-guard) · [虚拟标签上界](appendix-g-native-invariant-profile-costs.md#ou-native-tag-gram-resource-profile)

空掩码的入切向经正实缩放形成非空实开锥。它们的 $k$ 次张量幂张成整个对称空间，故宣告任一固定非空掩码的映射恒为零。对于部分分支用量较少的策略，以未使用的副本补满上限。各掩码对应的合计完全正映射于是都作用于同一对称输入空间。宣告空掩码的映射必须消去每个超平面 $V_i^\perp$ 上的全部张量幂。这些实张量幂张成该超平面的复对称幂。因此，此类映射只作用于 $\Pi_k$ 的像。对每个出现项，使用新供应的相位态并对允许的经典历史求和，将空掩码分支视为从切向标签到相位输出的映射。由 Kraus 算子的线性，输出落在精确相位目标直线上的要求从实切向张量幂推广到整个对称空间。因此，使用该空间中任一固定单位标签运行此分支，就得到在每个出现项上均精确的纯相位策略。对欲估计的出现项和切向，若 $T^{\otimes k}$ 的投影非零，就取归一化的投影作为该固定标签。此策略的成功概率至多为 $q_*(z)$。乘回投影范数的平方，即得实际标签的上界。先投影到 $\Pi_k$ 的像，再进行相位恢复，即实现该上界并认证空掩码，因为每个非空掩码均落在投影的核内。

将对称张量 $A$ 与实坐标上的齐次多项式 $T\mapsto\langle A,T^{\otimes k}\rangle$ 对应。它消去第 $i$ 个超平面，当且仅当其多项式可被 $\langle V_i,T\rangle$ 整除。证明时将该线性型作为首坐标并令其为零。由于限制恒等式在整个实超平面成立，它也是复多项式恒等式。$m$ 个线性型两两不相伴且不可约，故分别整除等价于其乘积整除。因此 $k<m$ 时投影的秩为零，$k=m$ 时其像为对称化张量 $A=\operatorname{Sym}(V_1\otimes\cdots\otimes V_m)$ 张成的直线，其中 $\operatorname{Sym}$ 为置换平均。乘积多项式在任一空掩码切向上非零。若 $k>m$，可再乘以一个在该切向非零的线性型的 $k-m$ 次幂，故每个空掩码切向的投影均非零。

为计算 $A$ 的范数，将对称投影写成 $m!$ 个置换算子的平均。其输出与 $V_1\otimes\cdots\otimes V_m$ 配对得到
$$
 \|A\|^2=\frac1{m!}\sum_{\pi\in S_m}\prod_i\langle V_i,V_{\pi(i)}\rangle
 =\frac{\operatorname{per}(G)}{m!}>0 .
$$
与 $T^{\otimes m}$ 配对则得到 $m$ 个方向余弦之积。据此得到所列尖锐概率，即便 Gram 矩阵的秩小于 $m$ 也成立。

对三个单位离开方向，记 $\rho_{ij}=\langle V_i,V_j\rangle$，则分母为 $1+\rho_{12}^2+\rho_{13}^2+\rho_{23}^2+2\rho_{12}\rho_{13}\rho_{23}$。三副本标签的振幅为 $\sqrt{6/\operatorname{per}(G)}\prod_{i=1}^3\langle V_i,T\rangle$，即归一化对称三线性缩并在 $T,T,T$ 上的值。

## 八个标定原生门址

采用第二个有理标定，取充分小的正有理数 $\varepsilon$。令 $N$ 为正则带上的 Gauss 映射，$P_\varepsilon=N^{-1}(Q_\varepsilon)$。门址 $g$ 的双侧法向作用给出 $P_{g,\varepsilon}=N^{-1}(gQ_\varepsilon)$。在共同注册的正交归一标架中，物理单位离开方向 $V_g(\varepsilon)$ 由归一化测地对数 $\exp_{P_\varepsilon}^{-1}(P_{g,\varepsilon})$ 给出。八个门址为 $30030,1155,546,21,1430,55,26,1$。其极限法向列向量的三列行列式绝对值最小为四。极限点处逆 Gauss 微分可逆，缩放后的离开测地对数趋于这些列向量在该微分下的像。故充分小的正 $\varepsilon$ 下，实际归一化方向的三列行列式均非零。

记 $G(\varepsilon)_{gh}=\langle V_g(\varepsilon),V_h(\varepsilon)\rangle$。八个超平面互不相同。任一空掩码切向均在八个切向副本时首次取得正的精确联合成功概率，其值为 $q_*(z)8!\prod_g|\langle V_g(\varepsilon),T\rangle|^2/\operatorname{per}(G(\varepsilon))$。几何构造中的六位寄存器可编码已知的任一个掩码，共有 37 种可能。[八个原生门方向与寄存器](appendix-g-native-relative-rotation.md#ou-native-eight-short-guard-patterns)
