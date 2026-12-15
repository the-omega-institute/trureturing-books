# 16.2 图上游走：相干叠加与适用边界 {#sec-quantum-walk-interference}

当量子态不再停留在单个二维旋转块内，而是携带一枚二能级“硬币（coin）”在图的顶点之间做相干转移时，我们就进入了**离散时间量子游走（Discrete-Time Quantum Walk）**的世界。

在源码模块 `D5/S3/Quantum/Walks/SymmetricCoinMaximalWalkEntanglement.lean` 中，游走舞台设为具有 $p$ 个顶点的有限循环圈图 $\mathrm{ZMod}\,p$（$p \in \mathbb{N}$，$1 \le p$），硬币空间为二元类型 $\mathrm{Fin}\,2$。单步 Hadamard 游走演化算子 `hadamardStep p` 作用在联合波函数 $\psi : \mathrm{Fin}\,2 \times \mathrm{ZMod}\,p \to \mathbb{C}$ 上，精确定义为

$$
\mathrm{hadamardStep}(p)(\psi)(j) = \begin{cases}
\dfrac{\psi(0, j.2 + 1) + \psi(1, j.2 + 1)}{\sqrt{2}} & \text{若 } j.1 = 0, \\[8pt]
\dfrac{\psi(0, j.2 - 1) - \psi(1, j.2 - 1)}{\sqrt{2}} & \text{若 } j.1 = 1.
\end{cases}
$$

对于初始局域在原点 $j.2 = 0$、硬币处于旋量 $c : \mathrm{Fin}\,2 \to \mathbb{C}$ 的初态，演化 $n \in \mathbb{N}$ 步后的游走波函数定义为

$$
\mathrm{walkState}(p, n, c) = \bigl(\mathrm{hadamardStep}(p)\bigr)^{[n]}\bigl(j \mapsto \text{if } j.2 = 0 \text{ then } c(j.1) \text{ else } 0\bigr),
$$

其中单位硬币旋量条件 `UnitSpinor c` 定义为 $\sum_{b \in \mathrm{Fin}\,2} \mathrm{Complex.normSq}(c_b) = |c_0|^2 + |c_1|^2 = 1$，而正交对称硬币旋量定义为

$$
\mathrm{cStar} = c_* = \begin{pmatrix} 1/\sqrt{2} \\ i/\sqrt{2} \end{pmatrix}.
$$

::: {.viz src="walk-spreading" preset="fifty" height="500"}
**同一个原点，两种走法；走 50 步，宽度差近四倍。** 从原点出发、硬币取 $c_*$，按上面的单步规则走 $50$ 步：上方青色的量子分布左右对称，两个尖峰已经跑到 $\pm 34$，全都落在虚线 $\pm 50$ 之内；下方灰色的经典随机游走只铺开到 $\pm 7$ 左右。量子宽度 $\sigma = 27.07$，经典 $\sigma = \sqrt{50} = 7.07$。
:::
为了衡量 $n$ 步游走波函数在全部位置与硬币模式 $\iota = \mathrm{Fin}\,2 \times \mathrm{ZMod}\,p$ 上展开的多模相干纠缠度，源码将归一化模式振幅 $\lambda : \iota \to \mathbb{C}$ 映射为全体模式上的单激发 W 态 $\mathrm{wState}(\lambda)$（在布尔占据配置 $s : \iota \to \mathrm{Bool}$ 上，当且仅当恰好仅有一个模式 $k \in \iota$ 为 `true` 时取振幅 $\lambda_k$，其余配置取 $0$），定义逐模式乘积态 $\mathrm{productState}(z)(s) = \prod_{k \in \iota} z_k(\text{if } s_k \text{ then } 1 \text{ else } 0)$（其中每个局部因子 $z_k$ 满足 `UnitSpinor (z k)`，记作 `unitFactors z`），并以模式振幅 $\lambda : \iota \to \mathbb{C}$ 为第一宗量、局部旋量族 $z : \iota \to \mathrm{Fin}\,2 \to \mathbb{C}$ 为第二宗量定义内积重叠辅助函数及最大重叠模平方：

$$
\begin{aligned}
\mathrm{overlap}(\lambda, z) &= \sum_{s : \iota \to \mathrm{Bool}} \overline{\mathrm{productState}(z, s)}\,\mathrm{wState}(\lambda, s), \\
\mathrm{gMax}(\lambda) &= \sup\Bigl\{\,\mathrm{Complex.normSq}\bigl(\mathrm{overlap}(\lambda, z)\bigr) \;\Big|\; \mathrm{unitFactors}(z)\,\Bigr\}, \qquad
\mathrm{geometricEntanglement}(\lambda) = 1 - \mathrm{gMax}(\lambda).
\end{aligned}
$$

下面的引理（在源码中声明头写为 `theorem result : claim`）证明：对一切圈长 $p \ge 1$、一切演化步数 $n \in \mathbb{N}$ 以及一切单位硬币初态 $c$，对称硬币 $\mathrm{cStar} = (1, i)/\sqrt{2}$ 恒使游走态的多模单激发几何纠缠达到最大值！

::: {.viz src="walk-spreading" preset="ring" height="500"}
**绕回来，镜像还在。** 圈上只有 $p = 9$ 个点，硬币取 $c_*$，走 $20$ 步：游走早已绕回来，青色的柱和灰色的柱一样摊满整圈，不再有往外跑的前沿；但青色的柱仍然左右成镜像，没有品红。[@lemma-symmetric-coin-walk] 对一切圈长 $p \ge 1$ 与一切步数 $n$ 成立。
:::


::: {.lemma #lemma-symmetric-coin-walk title="循环图 Hadamard 量子游走中对称硬币最大化多模几何纠缠引理" lean="D5/S3/Quantum/Walks/SymmetricCoinMaximalWalkEntanglement.result"}
对任意圈长 $p \ge 1$、任意步数 $n \in \mathbb{N}$ 以及任意单位硬币旋量 $c \in \mathbb{C}^2$（$|c_0|^2 + |c_1|^2 = 1$），圆偏振对称硬币 $c_* = (1/\sqrt{2},\, i/\sqrt{2})$ 恒最大化单激发多模几何纠缠：

$$
\mathrm{geometricEntanglement}\bigl(\mathrm{walkState}(p, n, c)\bigr) \le \mathrm{geometricEntanglement}\bigl(\mathrm{walkState}(p, n, c_*)\bigr).
$$
:::

::: proof
由游走的线性性与实反射对称性，对每个位置 $x \in \mathbb{Z}_p$ 及任意单位硬币 $c$，镜像模式对 $(0, x)$ 与 $(1, -x)$ 的占据概率之和保持不变，而圆偏振硬币 $c_*$ 恰好将每对镜像模式的概率严格均分。对所有镜像对应用固定和均衡不等式，即知 $c_*$ 最小化最大乘积态重叠 $\mathrm{gMax}$，从而最大化 $1 - \mathrm{gMax}$。完整证明由 Lean 内核检查。
:::

::: {.viz src="walk-spreading" preset="coin" height="500"}
**一半一半还不够，要那个 $i$。** 证明梗概里的那一对：每个位置 $x$ 一根柱，下段是模式 $(0, x)$ 的概率，上段是镜像模式 $(1, -x)$ 的概率，短横标出一半。换成同样一半一半的实硬币 $(1, 1)/\sqrt{2}$，走 $50$ 步：每一对的总高仍正好落在虚线上（虚线是硬币取 $c_*$ 时同一对的总高），两段却一高一低，品红是下段离一半的差，一对里两段最多差 $0.145$。硬币取 $c_*$ 时两段等高，品红消失。图里画的是概率，不是 [@lemma-symmetric-coin-walk] 所说的几何纠缠。
:::

**哪些硬币态也能取得相同的最大值？** 对位置 $x\in\mathbb Z/p\mathbb Z$，记 $a_x,b_x$ 为在指定步数 $n$ 下，以两个基硬币态 $(1,0)$、$(0,1)$ 出发时模式 $(0,x)$ 的实振幅。对单位硬币态 $c$，定义

$$
Z=|c_0|^2-|c_1|^2,\qquad X=2\operatorname{Re}(\overline{c_0}c_1),
\qquad v_x=(a_x^2-b_x^2,2a_xb_x).
$$

记 $E(c)=\mathrm{geometricEntanglement}(\mathrm{walkState}(p,n,c))$ 与 $\lambda_c=\mathrm{walkState}(p,n,c)$。

::: {.theorem #thm-walk-coin-entanglement-equality title="对称硬币界的精确等号条件" lean="D5/S3/Quantum/Walks/SymmetricCoinWalkEntanglementEquality.equality_iff"}
对任意 $p\ge1$、$n\in\mathbb N$ 与单位硬币态 $c$，

$$
\begin{aligned}
E(c)=E(c_*)&\iff \forall x,\quad |\lambda_c(0,x)|^2=|\lambda_c(1,-x)|^2\\
&\iff \forall x,\quad v_x\cdot(Z,X)=0 .
\end{aligned}
$$
:::

::: proof
实际镜像对的概率和为 $a_x^2+b_x^2$，概率差为 $(a_x^2-b_x^2)Z+2a_xb_xX$。对于平衡的参考分布，将振幅相位吸收到局部乘积因子，并取实坐标非负的最优乘积态。若某个真空坐标为零，只有相应的模式能够贡献重叠。其镜像模式具有相同的振幅模长。在该镜像对取两个局部坐标均为 $1/\sqrt2$，其余模式取真空因子，就能达到至少原来的重叠值。因此存在所有真空坐标严格为正的最优乘积态。

固定其余因子。两个活跃因子的双线性表达式对应矩阵 $\begin{pmatrix}r&b\\a&0\end{pmatrix}$，其中 $r$ 是非负的其余模式贡献，$a,b$ 是包含共同正因子的两个系数。最大奇异值的平方为

$$
\frac{r^2+a^2+b^2+\sqrt{(r^2+a^2+b^2)^2-4a^2b^2}}{2}.
$$

在 $a^2+b^2$ 固定时，减小 $a^2b^2$ 会使该值严格增加。因此只要一个镜像对从平衡变为不平衡，最大重叠平方就严格增加。其余镜像对应用非严格的成对比较即可。反过来，所有镜像对都平衡时，每个模式的概率与参考分布相同，由局部相位不变性得到等号。
:::

[秩二判据](lean:D5/S3/Quantum/Walks/SymmetricCoinWalkEntanglementEquality.response_rank_two_iff) 来自恒等式

$$
\det(v_x,v_y)=2(a_xb_y-b_xa_y)(a_xa_y+b_xb_y).
$$

因此只要两个实振幅行既不平行也不正交，就有独立的响应方程。范数守恒保证至少一个响应行非零。

::: {.theorem #thm-walk-coin-maximizer-rank title="响应矩阵的秩决定最大值对应的射线" lean="D5/S3/Quantum/Walks/SymmetricCoinWalkEntanglementEquality.equality_rank_one D5/S3/Quantum/Walks/SymmetricCoinWalkEntanglementEquality.equality_iff_circular_of_rank_two"}
若任意两个响应行的行列式均为零，则存在非零行 $v_x$，等号条件等价于单一方程 $v_x\cdot(Z,X)=0$。它与硬币 Bloch 球面的交集为一个大圆。若某两个响应行的行列式非零，则等号条件为 $c_1=ic_0$ 或 $c_1=-ic_0$。此时只有分别由 $(1,i)/\sqrt2$ 和 $(1,-i)/\sqrt2$ 表示的两条最大值射线。
:::

::: proof
秩为一时，所有响应行都是某个非零行的倍数。秩为二时，两个独立齐次方程强制 $Z=X=0$。对归一化双分量旋量，这意味着两个分量模长相等且相对相位为 $\pm\pi/2$。两种选择都满足全部响应方程。
:::

::: {.theorem #thm-walk-coin-all-times title="对所有步数同时最优的硬币态" lean="D5/S3/Quantum/Walks/SymmetricCoinWalkEntanglementEquality.all_times_iff_circular"}
对于每个 $p\ge1$ 与单位硬币态 $c$，在所有 $n\in\mathbb N$ 均有 $E(c)=E(c_*)$ 当且仅当 $c_1=\pm ic_0$。
:::

::: proof
[前两步的精确条件](lean:D5/S3/Quantum/Walks/SymmetricCoinWalkEntanglementEquality.equality_zero_one) 给出零步时 $Z=0$，一步时 $X=0$。两条件共同确定两条圆偏振射线。这两条射线的两个响应坐标均为零，因而在每个步数都取得最大值。
:::

秩为二也可在固定步数上实现。当 $p\ge5$ 时，位置 $-3,-1,1$ 的[三步精确振幅行](lean:D5/S3/Quantum/Walks/SymmetricCoinWalkEntanglementEquality.three_step_rows) 分别为 $(1,1),(2,0),(-1,1)$ 乘以 $1/(\sqrt2)^3$。前两个位置的响应行线性独立，因此三步时的[最优射线](lean:D5/S3/Quantum/Walks/SymmetricCoinWalkEntanglementEquality.equality_three_iff_circular) 恰为两条圆偏振射线。对于其他有限环长度与步数，实际响应方程包含循环绕回产生的所有碰撞与相消。

在 $\mathbb Z/p\mathbb Z$ 中记 $d=p/\gcd(p,2)$、$x_j=-n+2j$。走 $n>0$ 步后落在左移模式的路径若有 $j$ 次右移，就满足 $0\le j<n$，终点为 $x_j$。两个右移次数给出同一位置，当且仅当它们的差能被 $d$ 整除。记 $x_j$ 处的镜像概率差为 $\Delta_j=|\lambda_c(0,x_j)|^2-|\lambda_c(1,-x_j)|^2$。

::: {.theorem #thm-hadamard-cycle-edge-recovery title="从两个镜像概率差恢复硬币坐标" lean="D5/S3/Quantum/Walks/HadamardCycleEdgeReadouts.coinZX_from_edges_before_collision D5/S3/Quantum/Walks/HadamardCycleEdgeReadouts.coinZX_from_edges_at_collision D5/S3/Quantum/Walks/HadamardCycleEdgeReadouts.equality_before_collision D5/S3/Quantum/Walks/HadamardCycleEdgeReadouts.equality_at_collision"}
若 $3\le n\le d$，前两个镜像概率差先给出 $X$，再给出 $Z$。

$$
X=2^{n-1}\Delta_0,\qquad
Z=\frac{2^n\Delta_1-2(n-1)(n-3)X}{4(n-2)}.
$$

若 $n=d+1$ 且 $d\ge3$，令 $s=(-1)^{d-1}$。同样的两个差先给出 $Z$，再给出 $X$。

$$
Z=s\cdot 2^{n-2}\Delta_0,\qquad
X=\frac{2^n\Delta_1-4(d-1)Z}{2d(d-2)}.
$$

在这两个范围内，单位硬币态恰在两个概率差都为零时达到最大几何纠缠。取到最大值的恰是两条圆偏振射线。
:::

::: {.proof #pf-hadamard-cycle-edge-recovery}
若 $3\le n\le d$，落在 $x_0$ 左移模式的唯一一条路径全程向左。落在 $x_1$ 的路径恰有一次右移，可发生在前 $n-1$ 步中的任一步。对第二个初始硬币分量，只有第一步右移才会改变符号。因此两条实振幅行分别为 $2^{-n/2}(1,1)$ 和 $2^{-n/2}(n-1,n-3)$。代入 $v_x\cdot(Z,X)$ 就得到 $2^n\Delta_0=2X$ 和 $2^n\Delta_1=4(n-2)Z+2(n-1)(n-3)X$。

当 $n=d+1$ 时，另一种右移次数也能到达 $x_0$。对应的唯一路径先连续右移 $d$ 次，再向左一步。连续右移贡献符号 $s$，第一步向右使第二个硬币分量的符号再反转一次。此时两条振幅行分别为 $2^{-n/2}(1+s,1-s)$ 和 $2^{-n/2}(d,d-2)$，于是 $2^n\Delta_0=4sZ$，$2^n\Delta_1=4(d-1)Z+2d(d-2)X$。两组公式的分母在各自范围内均非零。两个差同时为零等价于 $Z=X=0$，再由全体位置上的等号判据得出两条圆偏振最优射线。

完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-hadamard-four-cycle-rank-one title="四点环首次碰撞时的秩一响应" lean="D5/S3/Quantum/Walks/HadamardCycleEdgeReadouts.four_cycle_three_step_failure D5/S3/Quantum/Walks/HadamardCycleEdgeReadouts.result"}
当 $p=4$、$n=3$ 时，镜像响应的秩为一。单位硬币态达到最大几何纠缠当且仅当 $Z=0$。因此存在两条圆偏振射线之外的最优射线。
:::

::: {.proof #pf-hadamard-four-cycle-rank-one}
此时 $d=2$、$s=-1$。同样的路径求和给出两个可达左移模式位置的概率差 $\Delta_0=-Z/2$、$\Delta_1=Z/2$。其余位置的响应行均为零。因此所有镜像方程都归结为 $Z=0$。

完整证明由 Lean 内核检查。
:::

单位实硬币态 $(1,1)/\sqrt2$ 的两个分量等模，所以 $Z=0$，且相对相位为零。它给出了圆偏振射线之外的一个最优例子。

在理解 [@lemma-symmetric-coin-walk] 时，必须严格划清两条概念边界：

1. **多模单激发 W 态几何纠缠 vs 硬币—位置二分约化熵**：定理中的 `geometricEntanglement` 是把全部 $2p$ 个（硬币 $\times$ 位置）模式视作单粒子占据模，计算单激发 W 态相对于 $2p$ 个模式逐模乘积态的几何纠缠 $1 - \mathrm{gMax}$，**绝不能将其篡改或简写为通常教材里的“硬币对位置求偏迹后的二分冯·诺依曼纠缠熵”**。
2. **量子游走不等于“无条件消除一切回头路或迷宫指数加速”**：[@lemma-symmetric-coin-walk] 刻画的是有限圈图 $\mathrm{ZMod}\,p$ 上硬币初态相位对模式分布对称性的影响，它**并不证明**量子游走在任意图或迷宫上都具有指数加速，也**不意味着**相消干涉能让任意图上的所有回头路振幅恒等于零，更不是黏合树（glued trees）黑盒分离定理本身。

::: {.viz src="walk-spreading" preset="width" height="500"}
**一条直线对一条 $\sqrt{n}$。** 宽度随步数：青色的量子宽度是一条直线（$\sigma / n$ 停在 $0.54$ 附近），灰色的经典宽度是 $\sqrt{n}$；走到 $60$ 步是 $32.5$ 对 $7.75$。在一条线上，两者之差是平方关系，不是指数；黏合树上特定黑盒穿行任务的指数分离及其适用边界见 [@rem-qsvt-walks-literature] 第 2 条（文献结果，未在本书形式化），图中曲线是页面的数值。
:::

::: {.remark #rem-qsvt-walks-literature title="完整 QSVT 可实现性与黏合树加速（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化。** 这里登记完整 QSVT 与图游走的文献结论。Theorem 3 在旋转约定下的充分性与同一补全的有符号圆分解、以及原始投影酉算子的复多项式提升，已在[附录 L](appendix-l.md) 的 [@thm-polynomial-phase-synthesis]、[@thm-signed-circle-phase-factorization]、[@thm-projected-unitary-polynomial-lifting] 与 [@thm-native-phase-projected-lifting] 中单独形式化；Haah 的完整 Laurent 环有序分解见下文 [@thm-haah-laurent-factorization]；以下完整充要刻画、实部电路与查询语义仍按文献边界陈述。

1. **量子奇异值变换（QSVT）的复幺正补全与实目标多项式提取定理**（A. Gilyén, Y. Su, G. H. Low, and N. Wiebe, *Quantum singular value transformation and beyond: exponential improvements for quantum matrix arithmetics*, Proc. 51st ACM STOC, 193–204, 2019, [10.1145/3313276.3316366](https://doi.org/10.1145/3313276.3316366)，Theorem 3 与 Theorem 17 / Corollary 18）：设矩阵 $A$ 通过块编码（block encoding）嵌入幺正算子 $U$ 的投影块 $\tilde{\Pi} U \Pi = A$（$\norm{A}_{\mathrm{op}} \le 1$）。文献严格区分两层可实现性定理：
   - **直接二维复多项式量子信号处理（QSP，Theorem 3）**：复多项式对 $(P_{\mathrm{c}}, Q_{\mathrm{c}}) \in \mathbb{C}[x]^2$ 能直接作为单一交替相位序列算子 $U_{\Phi}(x)$ 的二维矩阵元实现，当且仅当 $\deg(P_{\mathrm{c}}) \le d$、$\deg(Q_{\mathrm{c}}) \le d - 1$，$P_{\mathrm{c}}$ 具有确定奇偶性 $d \bmod 2$，$Q_{\mathrm{c}}$ 具有相反奇偶性 $(d-1) \bmod 2$，且在一切 $x \in [-1, 1]$ 上满足复模方幺正归一恒等式 $|P_{\mathrm{c}}(x)|^2 + (1 - x^2)|Q_{\mathrm{c}}(x)|^2 = 1$。
   - **一般有界实多项式 QSVT 的复补全与实部投影实现（Theorem 17 / Corollary 18）**：对于一般有界实目标多项式 $P_{\mathrm{target}} \in \mathbb{R}[x]$——满足 (i) $\deg(P_{\mathrm{target}}) \le d$；(ii) 具有确定奇偶性 $d \bmod 2$；(iii) 在区间 $[-1, 1]$ 上满足一致范数界 $|P_{\mathrm{target}}(x)| \le 1$（例如奇一次实多项式 $P_{\mathrm{target}}(x) = x/2$，其在端点 $x = 1$ 处 $P_{\mathrm{target}}(1)^2 = 1/4 < 1$，因此不可能直接用实多项式配成 $P_{\mathrm{target}}(x)^2 + (1 - x^2)Q(x)^2 = 1$）——由 Fejér–Riesz 因式分解定理，总存在满足上述 Theorem 3 条件的复多项式补全对 $(P_{\mathrm{c}}, Q_{\mathrm{c}}) \in \mathbb{C}[x]^2$ 使得 $\operatorname{Re} P_{\mathrm{c}}(x) = P_{\mathrm{target}}(x)$ 且 $|P_{\mathrm{c}}(x)|^2 + (1 - x^2)|Q_{\mathrm{c}}(x)|^2 = 1$。在电路上引入一颗额外的 $\lvert +\rangle$ 控制辅助比特，相干叠加相位序列 $U_{\Phi}$ 与相位取负的序列 $U_{-\Phi}$ 得到实部组合 $\frac{1}{2}(U_{\Phi} + U_{-\Phi})$，最后配合辅助比特向 $\langle +\rvert$ 的投影以及依奇偶性选取的块投影（$d$ 为奇时取 $\tilde{\Pi}(\cdot)\Pi$，$d$ 为偶时取 $\Pi(\cdot)\Pi$），即仅调用 $d$ 次 $U$ 与 $U^*$ 精确实现奇异值实多项式变换 $P_{\mathrm{target}}^{(\mathrm{SV})}(A)$。

2. **量子游走指数加速的图结构与黑盒边界**（A. M. Childs, R. Cleve, E. Deotto, E. Farhi, S. Gutmann, and D. A. Spielman, *Exponential algorithmic speedup by a quantum walk*, Proc. 35th ACM STOC, 59–68, 2003, [10.1145/780542.780552](https://doi.org/10.1145/780542.780552), [arXiv:quant-ph/0209131](https://arxiv.org/abs/quant-ph/0209131)）：在两棵深度为 $n$ 的二叉树在叶节点随机交错黏合而成的“黏合树（glued trees）”图族上，给定邻接表黑盒（oracle）访问，从入口根顶点出发的连续时间量子游走因在每一层等距列子空间上保持对称均匀叠加，把指数多顶点的图坍缩为长度为 $2n+2$ 的一维链，从而在 $\mathrm{poly}(n)$ 时间内以有界概率穿透到出口根顶点 `EXIT`；而 Childs 等人证明，任何最多执行 $2^{n/6}$ 次黑盒查询的经典算法找到 `EXIT` 顶点的概率至多为 $4\cdot 2^{-n/6}$（即要达到常数成功概率必须付出 $2^{\Omega(n)}$ 次经典黑盒查询）。这一指数优势严格依赖于图族的层对称约简、黑盒访问模型与特定穿行任务定义；对于缺乏此类对称结构的任意一般图或无结构迷宫，量子游走的干涉相消并不能自动把所有回头路径清零。

:::

**从整条 Laurent 环到有序因子。** 上述 QSP 序列还有一种直接以矩阵系数表述的分解层：J. Haah, *Product Decomposition of Periodic Functions in Quantum Signal Processing*, Quantum **3**, 190 (2019), [10.22331/q-2019-10-07-190](https://doi.org/10.22331/q-2019-10-07-190)，[arXiv:1806.10236v4，Definition 1 与 Theorem 2](https://arxiv.org/html/1806.10236v4#Thmlemma1)。下面给出该代数定理的 Lean 形式化，补全与实现所需的额外条件仍单独保留。

设 $n\in\mathbb{N}$。给定任意整数指标上的有限支撑系数族 $C:\mathbb{Z}\to M_2(\mathbb{C})$，写成形式 Laurent 多项式 $F(t)=\sum_{j\in\mathbb{Z}}C_jt^j$。Haah 的 $\mathcal{P}_n$ 要求 $C_j=0$（$|j|>n$），且对每个 $|\eta|=1$ 都有 $F(\eta)\in\mathrm{SU}(2)$，即 $F(\eta)^*F(\eta)=I$、$\det F(\eta)=1$；其中星号是求值后矩阵的共轭转置。子集 $\mathcal{E}_n$ 另要求支撑落在 $\{-n,-n+2,\ldots,n\}$，即非零项的指数与 $n$ 同奇偶。**实际次数为 $n$** 的条件是 $C_n\ne0$ **或** $C_{-n}\ne0$，不是只有次数上界。

对秩一正交投影 $P$（$P^*=P$、$P^2=P$、$\operatorname{rank}P=1$），定义原始因子

$$
E_P(t)=tP+t^{-1}(I-P).
$$

它在投影线及其正交补上分别乘以 $t$ 与 $t^{-1}$；例如 $P=\operatorname{diag}(1,0)$ 时就是 $\operatorname{diag}(t,t^{-1})$。在单位圆上，这两个特征值模长均为 $1$、乘积为 $1$，故 $E_P\in\mathcal{E}_1$。

::: {.theorem #thm-haah-laurent-factorization title="SU(2) Laurent 环的唯一有序分解" lean="D5/S3/ContinuousObservables/LaurentLoopFactorization.haah_factorization"}
对每个 $n\ge0$、每个实际次数为 $n$ 的 $F\in\mathcal{E}_n$，存在唯一的 $E_0\in\mathrm{SU}(2)$ 与**长度恰为 $n$ 的有序**秩一正交投影列表 $(P_1,\ldots,P_n)$，使

$$
F(t)=E_0\prod_{k=1}^{n}\bigl(tP_k+t^{-1}(I-P_k)\bigr).
$$

乘积按 $k=1,\ldots,n$ 从左到右排列，等式是逐系数的 Laurent 多项式恒等式。$n=0$ 时，$F=C_0$ 是任意的 $\mathrm{SU}(2)$ 常矩阵，$E_0=C_0$、投影列表为空；这里从不对 $t=0$ 求值。反方向，任意 $n$ 个原始因子的乘积都属于 $\mathcal{E}_n$，但实际次数可能小于 $n$。
:::

::: proof
记系数伴随 $F^\dagger(t) = \sum_j C_j^\dagger t^j$，在单位圆上有 $F(\eta)^* = F^\dagger(\eta^{-1})$。圆上无穷多点的 $\mathrm{SU}(2)$ 关系提升为逐系数 Laurent 恒等式；对 $n > 0$ 比较两端极值项得 $\det C_n = \det C_{-n} = 0$ 且 $C_{-n}^\dagger C_n = C_n C_{-n}^\dagger = 0$，故非零端点矩阵秩为一。据此可唯一选出秩一正交投影 $P$ 满足 $C_n(I - P) = 0$ 与 $C_{-n}P = 0$（在 $C_n \neq 0$ 时 $P = C_n^\dagger C_n / \Tr(C_n^\dagger C_n)$；在 $C_{-n} \neq 0$ 时由其行空间给出互补投影）。令 $G(t) = F(t) E_P(t)^{-1}$，其系数更新为 $G_j = C_{j+1}P + C_{j-1}(I - P)$；两条消去条件删去 $t^{\pm(n+1)}$ 项并保持单位圆 $\mathrm{SU}(2)$ 性质，使 $G \in \mathcal{E}_{n-1}$ 实际次数恰为 $n - 1$。对 $n$ 归纳即得存在性；又因任何恰长 $n$ 分解的末端投影都必满足同一端点消去条件而被唯一锁定，逐层剥离立得全列表与 $E_0$ 的唯一性。完整证明由 Lean 内核检查。
:::

例如直接展开并用 $P(I-P)=0$ 得 $E_P(t)E_{I-P}(t)=I$：人为补长的列表不具有上述唯一性。

**精确合成的边界。** Theorem 2 分解的是已经给定、在整个单位圆上取值于 $\mathrm{SU}(2)$ 且满足上述奇偶条件的完整矩阵环。把有界实目标多项式补全到这样的环、选定 $t$ 与信号变量的相位约定、以及在特定 QSP 约定下由反演对称性限制各 $P_k$ 到布洛赫赤道，仍需额外条件与论证（见 Haah §3.1 及本条前述 Gilyén 等人的补全结果）。再把二维信号作用提升为矩阵奇异值变换，还需块编码与投影桥梁。因此这里的有序投影唯一性不等于实角代表的唯一性，不覆盖补长列表，也不单独给出数值稳定性、效率或硬件实现保证。

关于经典黏合树随机补边中的静态有向森林、交替森林与无向整圈组合计数，以及从中央缺陷路径、区间平方和补全到有符号圆相位分解与原始投影酉算子提升的完整形式化证明链，统一收录于[附录 L](appendix-l.md)（[§L.1](appendix-l-s01-forest-cycle-counting.md)–[§L.6](ch16-s07-native-phase-witness.md)）。读者可先在下方完整游走实验室中自由调节步数、硬币权重与圈长，再进入[§16.3](ch16-s08-finite-gate-polytopes.md)考察有限门字的三维割圆多面体。

::: {.viz src="walk-spreading" height="560"}
**游走扩散实验室。** 拖时间轴改步数，改硬币的份额 $w$ 与相位 $\varphi$，或把圈变短：上方青色是量子游走，下方灰色是经典随机游走，品红是量子分布比它的镜像多出的部分。绿色框是 [@lemma-symmetric-coin-walk]；宽度与失衡都是页面的数值。
:::
