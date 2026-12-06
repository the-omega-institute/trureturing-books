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

## 三旋转乘积区分相同的两两数据 {#ou-native-tangent-mask-triple-rotation}

对三个门，记 $P_i=V_iV_i^{\mathsf T}$、$R_i=2P_i-I\in\mathrm{SO}(3)$。$R_i$ 是绕无向门轴的半周旋转。记 $f_{ij}=\operatorname{tr}(P_iP_j)$，$B=\operatorname{tr}(P_1P_2P_3)$。将三个秩一投影相乘，得到实三阶 Bargmann 不变量
$$
 B=\langle V_1,V_2\rangle\langle V_2,V_3\rangle\langle V_3,V_1\rangle .
$$
Gram 矩阵的积和式为 $1+\sum_{i<j}f_{ij}+2B$。展开三个半周旋转的乘积，得到
$$
 \operatorname{tr}(R_1R_2R_3)=3-4\sum_{i<j}f_{ij}+8B .
$$
所以两两重叠与一个三旋转乘积的迹共同确定三副本成功概率的精确归一化。两个公式都由无向直线决定，并在共同正交标架变换下不变。[Bargmann 不变量及其测量](https://doi.org/10.1088/1367-2630/ad1a27)

为给出精确分离，取两个 Gram 矩阵，对角元均为一，$\rho_{12}=\rho_{13}=1/3$，且 $\rho_{23}=\pm1/3$。严格对角占优保证两者均正定，因此都能由实三维单位向量实现。两种实现均取切向 $T=V_1$。两两重叠均为 $1/9$，切向重叠平方均为 $(1,1/9,1/9)$。Bargmann 不变量分别为 $\pm1/27$，半周旋转乘积的迹分别为 $53/27$ 和 $37/27$。归一化后的三副本成功概率分别为 $1/19$ 和 $1/17$。

即便给出每对带标签射线的全部标架不变信息，包括含 $T$ 的各对，两个例子的三副本成功概率仍能区分它们。任意两对重叠平方相同的实射线可由保定向旋转关联。具体地，选择有符号内积相同的单位提升，将它们张成空间之间的等距映射扩展到整个空间，并选择正交补上的定向使扩展保定向。因此，只使用这些两两数据的确定性估计器，在两个例子上的最坏绝对误差至少为 $1/323$。由三角不等式，同一下界也适用于随机估计器的最坏平均绝对误差。三旋转乘积的迹与共同的两两数据则精确给出两个概率。这里的有序乘积是 Ternion Field Transformer 工作稿用作观测量的普通旋转矩阵乘积。本例取的是该乘积在半周旋转上的迹。[TFT 的有序三旋转乘积](https://github.com/the-omega-institute/ternion-field-transformer/blob/c20711f987e7904abe0862e169f5c8f3d7fc2b3f/paper/main.tex)

对八个标定门，同一个三元不变量还可重建完整的物理 Gram 矩阵，差别至多是各方向独立选取的符号。以门址 $30030$ 为基准，编号为 $1$。该方向与其余七个方向的重叠均非零。在极限法向坐标中，[四探针计算](appendix-g-native-relative-rotation.md#ou-native-four-short-tangent-probes)的逆 Gauss 拉回度量在共同极限处正比于 $S=I+(M-1)ww^{\mathsf T}$，其中 $w=(1,1,1)/\sqrt3$。基准列 $(5,-4,-1)$ 垂直于 $w$，故其与其余七列的 $S$ 配对等于普通整数点积，按门址顺序为 $31,27,-2,5,20,24,21$。物理归一化保留这些非零性，由连续性，对充分小的正 $\varepsilon$ 也如此。

选择使 $G_{1i}>0$ 的单位提升，其中 $i>1$。此时 $G_{1i}=\sqrt{f_{1i}}$，且对 $1<i<j$ 有 $G_{ij}=B_{1ij}/\sqrt{f_{1i}f_{1j}}$，其中 $B_{1ij}=\operatorname{tr}(P_1P_iP_j)$。因此七个基准重叠与二十一个含基准方向的 Bargmann 不变量精确确定物理 Gram 矩阵及其积和式。等价地，全部两两重叠与这二十一个三旋转乘积的迹也能确定它们。改变原单位提升只会以对角符号矩阵共轭 $G$，积和式的每个单项式都不变。给定八个切向重叠平方，两组读数中的任一组均可确定精确的八副本成功因子。

## 最优停止与最近门的失败指数 {#ou-native-tangent-mask-stopping}

对相同的一组门方向，仪器可在每份新切向副本到达后尝试认证空掩码。一个固定仪器在每个副本上限下都达到最优成功概率，因而也在每个空掩码输入上使认证所需的平均副本数最小。固定门方向和空掩码切向 $T$ 时，其失败概率的首项为 $\nu a^{2k}$，其中
$$
 d_i=|\langle V_i,T\rangle|^2,\qquad a=\max_i\sqrt{1-d_i},\qquad
 \nu=\#\{i:1-d_i=a^2\}.
$$
这是切向认证的失败概率。使用有上限的相位源时，$k$ 份副本内的联合成功概率为切向认证成功概率乘以相位最优值 $q_*(z)$。

### 一个仪器达到所有副本上限

记 $H=\mathbb C^3$、$H_i=V_i^\perp$，并在 $H^{\otimes k}$ 上定义
$$
 E_k=\operatorname{proj}_{\sum_i H_i^{\otimes k}},\qquad E_0=I.
$$
该和空间在置换下不变，其在对称空间上的投影为 $\sum_i\operatorname{Sym}^k H_i$。因此，在 $T^{\otimes k}$ 上，失败概率 $\|E_kT^{\otimes k}\|^2$ 等于上文最优成功概率的补数。因为 $\sum_i H_i^{\otimes(k+1)}\subseteq(\sum_i H_i^{\otimes k})\otimes H$，故 $E_{k+1}(E_k\otimes I)=E_{k+1}$。第 $k$ 步测量 $\{I-E_k,E_k\}$。出现第一种结果时停止并出具认证。出现第二种结果时保留未经归一化的投影态并请求下一份副本。由归纳，第 $k$ 步后继续等待的分支恰为 $E_kT^{\otimes k}$。

若某次运行始终未出具认证，则将该次所需副本数计为无穷。对每个副本上限，任一精确策略都受有限副本定理约束，包括采用随机停止规则的策略。将等待概率的下界相加，即得空掩码输入的最小平均副本数 $\sum_{k\ge0}\|E_kT^{\otimes k}\|^2$。另一方面，依次对各 $i$ 使用新副本测量到 $V_i$ 的投影，直到每个门各得到一次成功，所需的平均副本数为 $\sum_i d_i^{-1}$。对每个 $i$，由于 $H_i^{\otimes k}$ 包含于失败空间，$k$ 份副本之后的认证失败概率至少为 $(1-d_i)^k$。零份副本时的失败概率为一。故最优平均副本数介于 $\max_i d_i^{-1}$ 与 $\sum_i d_i^{-1}$ 之间。对于非空掩码，这一仪器在任何有限步骤都不会产生认证。

### 失败投影之和的一致下界

令 $K_{i,k}=\operatorname{Sym}^k H_i$，$P_{i,k}$ 为到该空间的正交投影，$D_k$ 为从 Hilbert 直和 $\bigoplus_i K_{i,k}$ 到 $\operatorname{Sym}^k H$ 的求和算子。对任意一组固定的不同门方向，存在 $c>0$，使得对所有充分大的 $k$，
$$
 \sum_i P_{i,k}=D_kD_k^\dagger\ \ge\ c\,E_k\big|_{\operatorname{Sym}^k H}.
$$
若仅有一个方向，取 $c=1$ 即可。若至少有两个方向，令 $L$ 遍历有限条交线 $H_i\cap H_j$，置 $I_L=\{i:L\subset H_i\}$。在每条 $L$ 上取实单位向量 $l$，并在 $H_i$ 中取垂直于 $l$ 的实单位向量 $u_{i,L}$。对每个 $i\in I_L$，令 $w_{i,L,n}$ 为含 $k-n$ 个 $l$ 和 $n$ 个 $u_{i,L}$ 因子的单位对称张量。$0\le n\le k$ 的这些向量构成 $K_{i,k}$ 的一组正交归一基。

如果 $H_i\cap H_j=L$，则 $w_{i,L,n}$ 与 $w_{j,L,r}$ 的内积在 $r\ne n$ 时为零，在 $r=n$ 时为 $\langle u_{i,L},u_{j,L}\rangle^n$。$n=0$ 时使用公共向量 $l^{\otimes k}$。将单位张量展开为横向因子各个位置排列的等权和，即可由每个 $u$ 与 $l$ 正交得到这些公式。记 $G_{L,n}$ 为固定 $n$ 时所有 $i\in I_L$ 对应的 Gram 矩阵。横向向量两两内积的绝对值均小于一，故 $n$ 变大时矩阵趋于恒等。因此，存在 $\kappa\in(0,1]$，一致下界所有 $L$ 和所有 $n\ge0$ 的正特征值，其中包括有限个低阶矩阵。

取 $x=(x_i)\perp\ker D_k$，用 $b_{L,n}$ 收集所有 $i\in I_L$ 的系数 $\langle w_{i,L,n},x_i\rangle$。若 $b$ 属于 $\ker G_{L,n}$，则在 $I_L$ 上分量为 $b_i w_{i,L,n}$、在其余指标上为零的直和向量属于 $\ker D_k$。故 $b_{L,n}\perp\ker G_{L,n}$。展开 $\|D_kx\|^2$ 时，每对不同指标只在它们唯一的公共交线上出现。$n\le R$ 的交叉项之和因此满足
$$
 \sum_L\sum_{n=0}^{R} b_{L,n}^\dagger(G_{L,n}-I)b_{L,n}
 \ \ge\ -(1-\kappa)\sum_L\sum_{n=0}^{R}\|b_{L,n}\|^2 .
$$
先固定 $R$，再令 $k$ 增大。对固定的 $i$，$H_i$ 内不同交线的截断基渐近互相正交。具体地，对两条交线的单位向量 $l,l'$，指标 $n,r\le R$ 的两个模态的内积绝对值至多为
$$
 \sqrt{\binom{k}{n}\binom{k}{r}}\,|\langle l,l'\rangle|^{\,k-n-r}.
$$
在位置排列展开式中，至少有 $k-n-r$ 个位置配对两个交线向量，其余因子的绝对值至多为一。固定 $R$ 时模态数有限，因此每个 $i$ 的 Gram 矩阵趋于恒等。上式中的系数平方和于是至多为 $(1+o(1))\sum_i\|x_i\|^2$。

令 $\rho<1$ 为在公共交线上两两横向内积绝对值的最大值。在每条公共交线的模态展开中使用 Cauchy–Schwarz 不等式，得到 $n>R$ 的交叉项之和的绝对值不超过 $(m-1)\rho^{R+1}\sum_i\|x_i\|^2$。取 $R$ 使该系数至多为 $\kappa/4$。对充分大的 $k$，将对角项 $\sum_i\|x_i\|^2$ 与两部分交叉项估计相加，得到 $\|D_kx\|^2\ge(\kappa/2)\sum_i\|x_i\|^2$。由于 $D_k^\dagger D_k$ 与 $D_kD_k^\dagger$ 的正特征值相同，所求下界在 $E_k$ 的像上成立。

### 固定空掩码切向的首项

令 $v=T^{\otimes k}$、$S_k=\sum_i P_{i,k}$。由上文，$S_k$ 在其像上的逆算子范数至多为 $1/c$。由 $S_k E_kv=S_kv$ 得
$$
 \|E_kv-S_kv\|\le c^{-1}\sum_{i\ne j}\|P_{j,k}P_{i,k}v\|.
$$
和式中每项等于 $\|\operatorname{proj}_{H_j}\operatorname{proj}_{H_i}T\|^k$。若 $m\ge2$，记范数的最大值为 $b$，则 $b<a$。若取等，第一次投影的范数必须为 $a$，且该投影已在第二个平面内。对空掩码，$T=\operatorname{proj}_{H_i}T+\langle V_i,T\rangle V_i$ 的第二项非零。投影到 $H_j$ 后得到两个正交分量，第一个的范数为 $a$，且由于门方向不同，第二个的范数严格为正。这与 $a$ 的定义矛盾。

展开 $\|S_kv\|^2$ 时，各交叉内积的绝对值也由相同的双投影范数乘以 $\max_i\|P_{i,k}v\|=a^k$ 所控制。结合上式中的范数差估计可得
$$
 \|E_kT^{\otimes k}\|^2=\sum_i(1-d_i)^k+O((ab)^k).
$$
如果 $b=0$，交叉项及范数差均为零。若 $m\ge2$，空掩码切向满足 $0<a<1$，故精确失败指数为 $-\log(1-\min_i d_i)$，首项系数为 $\nu$。对单个门，失败概率恰为 $(1-d_1)^k$，其中 $d_1=1$ 时第一份副本即认证成功。如果切向只趋近一个门平面，其他 $d_i$ 始终有正下界，则平均副本数的上下界给出最近门的成本 $d_i^{-1}+O(1)$。上述量均使用注册切空间度量下的实际离开方向。

### 各向同性的入切线

对于在单位球上均匀分布的实单位切向，最优切向认证失败概率满足
$$
 \mathbb E_T\|E_kT^{\otimes k}\|^2=\frac{m\sqrt{\pi}}{2\sqrt{k}}+O(k^{-1}).
$$
对每个门，坐标绝对值 $u=|\langle V_i,T\rangle|$ 在 $[0,1]$ 上均匀分布。因此单平面的贡献为 $\int_0^1(1-u^2)^k\,du=\frac12\operatorname{B}(1/2,k+1)=\frac{\sqrt\pi}{2\sqrt k}+O(k^{-3/2})$，由 beta 积分和 Stirling 公式得到。

由于正交投影均为压缩映射且 $\|S_k\|\le m$，上文对范数与交叉项的估计还给出一致误差上界，即常数乘以 $\sum_{i\ne j}\|P_{j,k}P_{i,k}T^{\otimes k}\|$。在 $H_i$ 和 $H_j$ 的公共交线 $L$ 处，记 $r=|\langle u_{i,L},u_{j,L}\rangle|<1$。由公共交线方向与横向方向的正交性，
$$
 \|\operatorname{proj}_{H_j}\operatorname{proj}_{H_i}T\|^2
 =|\langle l,T\rangle|^2+r^2|\langle u_{i,L},T\rangle|^2
 \le 1-(1-r^2)(1-|\langle l,T\rangle|^2).
$$
因为 $|\langle l,T\rangle|$ 也在 $[0,1]$ 上均匀分布，双投影范数的 $k$ 次幂的期望至多为 $\int_0^1 e^{-k(1-r^2)(1-u)/2}\,du=O(k^{-1})$。对固定门方向族求和即得所述渐近式。最优测试在各向同性输入下几乎必然给出认证，但对这些输入取平均后，期望副本数发散。
