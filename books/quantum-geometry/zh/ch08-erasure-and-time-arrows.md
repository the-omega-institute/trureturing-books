# 第八章 擦除的代价：兰道尔原理与热力学时间箭头 {#ch08-erasure-and-time-arrows}

正如本书作者所言：

> *“那本质上场就是时间,或者说线性时间只是场的粒子,而时间波则对应面积,整体上是一个场,一切都是时间场”*
>
> *“所以一切都结束了,没有任何例外,连观察者结构都是这样的”*

在[第七章](ch07-geometric-time-and-speed-limits.md)中，我们揭开了时间的二象性：连续扫掠的二维二向量有向面积 $\vv{A}\wedge\vv{B}$ 是**量子时间（时间波）**，而被幂等投影尺 $P^2 = P$ 切下的一串正交刻度则是**经典时间（线性时间粒子）**。正如作者在上面第一句引文中所作的终极概括——*“那本质上场就是时间,或者说线性时间只是场的粒子,而时间波则对应面积,整体上是一个场,一切都是时间场”*。

然而，只要把这两种时间放到一起，物理学里著名的“洛施密特时间反演佯谬（Loschmidt paradox）”便迎面扑来：**既然底层的幺正旋转 $U(t) = \exp((-it/\hbar)H_{\mathrm{op}})$ 是百分之百双向可逆的——把旋子倒转一个负角 $R(-\theta) = R(\theta)^\dagger$ 就能原路退回——为什么宏观世界与观察者的记忆却拥有一支铁板钉钉、有去无回的“热力学时间箭头”？为什么我们能记住昨天、却记不住明天？**

作为第二部《展翼·从线到面》的收官之章，本章通过经 Lean 4 内核验证的形式化结论，彻底算清这笔“从二维面积压扁成一维线”的信息与热力学总账：

1. **幺正旋转不产熵，唯有基捏合抹除面积才产熵**：每一步“幺正旋转 $U$ $+$ 计算基对角捏合 $\Pi$”所产生的系统冯·诺依曼熵增 $\Delta S_{\mathrm{pinch}} = S(\Pi(U\rho U^*)) - S(\rho)$，一分不差地等于被抹除的横向相干面积的量子相对熵 $D(U\rho U^* \,\|\, \Pi(U\rho U^*)) \ge 0$；
2. **任何物理过程都不会让两个态更可区分**：对一切完全正保迹的有限维量子信道 $\Phi$，$D(\Phi\rho \,\|\, \Phi\sigma) \le D(\rho \,\|\, \sigma)$（数据处理不等式）；幺正过程取等号，所以可逆；
3. **抹平 $1$ 比特正交面积产生 $\ln 2$ 奈特系统熵增，并与非保单位兰道尔热浴重置严格区分**：在相互无偏基（MUB）下将 $d$ 维记录态保单位捏合抹平到最大混合态 $I_d/d$，系统的相对熵代价与冯·诺依曼熵增恒为 $\ln d - S(\rho)$（对单比特纯态恰为 $\ln 2 \approx 0.6931\text{ nats} = 1\text{ bit}$）；至于随后的非保单位逻辑重置如何将系统混合熵排入外部热浴，则见热力学文献注记 [@rem-landauer-stage-b-statement-literature] 与 [@rem-landauer-thermodynamic-bridge-literature]；
4. **连观察者结构都没有任何例外**：在指定的共轭重叠逆转协议、记录不可访问的受限操作，以及其余副本幺模、幸存副本重叠不为 $1$、所选 $\rho_{ij} \neq 0$ 的条件下，漏掉唯一一份幸存副本会阻断该选定相干元的复原；
5. **非负素指数账本上的生成单调性**：在有限支撑自然数素指数账本上，任何非零加法生成步都会使对数账本长度严格增大，从纯代数层面排除了仅靠后续非负生成步返回原账本状态的可能。

对仅含一个量子位的热库，本章还求出完整的热量区间，以及最低热耗联合态的可分边界。见[单量子位热库模型](#sec-qubit-bath-optimality)。

::: {.figure src="ch08-overview"}
**图 8。** 本章地图：第 I 栏，琥珀色的箭头 $\lvert +\rangle$ 被捏合，品红的横向一份被抹掉，箭头缩成圆心的青色点，熵柱从 $0$ 升到 $\ln 2$；第 II 栏，两组灰色的柱，每组左边是系统的熵 $S$、右边是付出的热 $\beta Q$：阶段 A 捏合之后 $S$ 到 $\ln 2$、热为 $0$，阶段 B 复位之后 $S$ 回到 $0$、热升到 $\ln 2$，正好碰到“下界”那条横线；热这一步是文献结果，取等是理想极限（[@rem-landauer-stage-b-statement-literature]）；第 III 栏，在本节指定的共轭重叠逆转协议中，系统连着五份环境副本，四份倒了带（青色），漏下的一份 $k$ 是品红的；其余副本满足 $|c_l| = 1$（$l \neq k$），且 $c_k \neq 1$、$\rho_{01} \neq 0$，倒带后只得到 $c_k\rho_{01} \neq \rho_{01}$。
:::

## 8.1 幺正旋转的可逆性 vs. 信息擦除的不可逆性 {#sec-unitary-reversibility-vs-erasure}

为什么单纯的量子门旋转永远不会制造时间箭头？因为幺正演化 $\rho \mapsto U\rho U^*$ 只是抓起布洛赫球做刚体旋转：球皮上的纯态依然在球皮上，球肚子里的椭球依然保持原本的三个半轴长度，密度矩阵的本征值谱纹丝不动，冯·诺依曼熵 $S(U\rho U^*) = -\Tr(U\rho U^* \ln(U\rho U^*)) = S(\rho)$ 恒等守恒！

那么，不可逆的熵增究竟是在哪一瞬间诞生的？是在你为了在经典时间轴上写下一枚确定的粒子记录，执行**对角捏合投影** $\Pi_P(\sigma) = \sum_k P_k \sigma P_k$，强行把二维外积相干面积（副对角块 $P_j \sigma P_k,\, j \neq k$）从局部账本上抹除的那一瞬间！

让我们先算最彻底的一次正交擦除账本。假设系统原本沿着第一套标准正交记录基 $Z$（比如南北极计算基 $\{\lvert 0\rangle, \lvert 1\rangle\}$）写好了一份对角记录态 $\rho$（满足 $\Pi_Z(\rho) = \rho$）。现在，观察者转过 $90^\circ$，改用一套与 $Z$ **相互无偏（mutually unbiased bases, MUB）**的第二套正交记录基 $X$（比如东西赤道基 $\{\lvert +\rangle, \lvert -\rangle\}$，满足任意两基元重叠度 $|\langle z_j, x_k\rangle|^2 = \frac{1}{d}$）去重新捏合测量它，得到新状态 $\sigma = \Pi_X(\rho)$。

在 Lean 模块 `Quantum/Divergence/DualAccountFull` 中，下面这条“双账本全定理”证明了：正交无偏基 $X$ 的捏合会彻底抹平 $Z$ 基下的全部历史偏置，把状态一步推到熵最大的球心均匀态 $\omega = I_d / d$；而在这一过程中损失的相对于 $\sigma$ 的量子相对熵（Umegaki relative entropy）$D(\rho \,\|\, \sigma) := \Tr(\rho(\ln\rho - \ln\sigma))$，一分不差地等于冯·诺依曼熵的增量 $S(\sigma) - S(\rho) = \ln d - S(\rho)$！

::: {.figure src="ch08-mub-gap"}
**无偏的捏合把熵一直推到 $\ln 2$，多出的那一截恰好是 $D(\rho \,\|\, \sigma)$。** 取 $d = 2$：横轴是 $Z$ 基对角态 $\rho$ 在竖轴上的高度 $r$，拱形曲线是 $S(\rho)$，顶上的虚线是 $X$ 基捏合后的 $S(\sigma) = \ln 2$；两者之间的品红区域就是 $D(\rho \,\|\, \sigma) = \ln 2 - S(\rho)$。右端琥珀色的点是纯态 $\lvert 0\rangle$，那里品红的一截是整整 $\ln 2$（[@thm-dual-account-full]）。
:::

::: {.theorem #thm-dual-account-full title="相互无偏记录基下的双账本相对熵与最大熵增全定理" lean="D5/S3/Quantum/Divergence/DualAccountFull.dual_account_full"}
设维数 $d \ge 1$，$Z, X$ 为两组完备正交秩一记录基，且相互无偏：

$$
\forall j, k \in \{0, \dots, d-1\}, \qquad |\langle z_j, x_k\rangle|^2 = \frac{1}{d}.
$$

设 $d$ 维密度态 $\rho$ 在 $Z$ 基下对角（$\Pi_Z(\rho) = \rho$），$\sigma = \Pi_X(\rho)$ 为其在 $X$ 基下的未读捏合态，记均匀混合态 $\omega := \frac{1}{d}I_d$。则以下五条结论同时成立：

1. **正交无偏捏合直达均匀球心**：$\sigma = \omega$；
2. **相对熵参考态等价**：$D(\rho \,\|\, \sigma) = D(\rho \,\|\, \omega)$；
3. **自由度余量公式**：$D(\rho \,\|\, \sigma) = \ln d - S(\rho)$（伴随 [`entropy_freedom_segment`](lean:D5/S3/Quantum/Divergence/DualAccountFull.entropy_freedom_segment) 给出的紧区间界 $0 \le S(\rho) \le \ln d$ 及 $D(\rho \,\|\, \sigma) \ge 0$）；
4. **相对熵与冯·诺依曼熵增精确相等**：$S(\sigma) - S(\rho) = D(\rho \,\|\, \sigma)$；
5. **跨基不动点唯一性**：$\Pi_X(\rho) = \rho \iff \rho = \omega$。
:::

::: proof
展开 $\rho = \sum_j p_j Z_j$（$\sum_j p_j = 1$），在 $X$ 基下捏合后每个通道权重均为 $\sum_j p_j \cdot \frac{1}{d} = \frac{1}{d}$，由 $\sum_k X_k = I_d$ 得 $\sigma = \omega$（结论 1、2）。因 $-\Tr(\rho\ln\omega) = \ln d = S(\omega)$，代入相对熵定义即得 $D(\rho \,\|\, \omega) = \ln d - S(\rho) = S(\sigma) - S(\rho)$（结论 3、4）。最后，$\Pi_X(\rho) = \rho$ 时必有 $\rho = \sigma = \omega$，反之显然（结论 5）。完整证明由 Lean 内核检查。
:::

请特别注意 [@thm-dual-account-full] 在单量子比特（$d = 2$）且初态 $\rho$ 为纯态（例如 $\rho = \lvert 0\rangle\langle 0\rvert$，$S(\rho) = 0$）时的特例：当你用赤道 $X$ 基去捏合北极纯态（或者先把 $\lvert 0\rangle$ 用阿达马门旋转到赤道 $\lvert +\rangle$，再用计算基 $Z$ 去捏合它）时，系统的冯·诺依曼熵从 $S(\rho) = 0$ 跃升至 $S(\omega) = \ln 2$，被抹除的相干面积恰好转化为系统内部的混合熵增

$$
\Delta S_{\mathrm{pinch}} = S(\sigma) - S(\rho) = D(\rho \,\|\, \omega) = \ln 2 \text{ nats} \;\;(\text{即整整 } 1\text{ bit})!
$$

::: {.viz src="erasure-ledger" preset="pinch" height="500"}
**先转，再捏合：熵多出 ln 2。** 转 90° 时，琥珀色的箭头从 |0⟩ 转到横躺，右边“系统的熵”一栏纹丝不动；捏合时，品红的横着的一份被抹掉，只剩一道虚线标出它原来的长度，箭头缩成圆心，熵那一栏升到 ln 2 的虚线，“付给环境的热”仍是 0（[@thm-dual-account-full]）。
:::

**不只是捏合：任何过程都不会让两个态更可区分。** [@thm-dual-account-full] 算的是一种特定操作（基捏合）的账。把问题放大：给两个态 $\rho$、$\sigma$，让它们经过同一个物理过程，比如噪声、测量后丢掉结果、与环境耦合再丢掉环境，它们之间的相对熵会怎样？答案对**一切**有限维量子信道都一样：只降不升。

::: {.theorem #thm-channel-data-processing title="数据处理不等式：量子信道不增加相对熵" lean="D5/S3/Quantum/Divergence/CanonicalChannelDPI.extended_quantum_relative_entropy_channel_dpi"}
设 $a$、$b$ 为非空有限指标集，$\Phi$ 为从 $a \times a$ 复矩阵到 $b \times b$ 复矩阵的有限维量子信道，即完全正且保迹的线性映射。对 $a$ 上的密度态（半正定、迹为 $1$ 的矩阵）$\rho$、$\sigma$，记带支撑约定的相对熵为

$$
D(\rho \,\|\, \sigma) =
\begin{cases}
\operatorname{Tr}\bigl(\rho(\log\rho - \log\sigma)\bigr), & \operatorname{supp}\rho \subseteq \operatorname{supp}\sigma, \\
+\infty, & \text{否则},
\end{cases}
$$

其中 $\log$ 为自然对数（在零本征值上取 $0$），$\operatorname{supp}\rho \subseteq \operatorname{supp}\sigma$ 指被 $\sigma$ 零化的向量也被 $\rho$ 零化。则

$$
D\bigl(\Phi(\rho) \,\|\, \Phi(\sigma)\bigr) \le D(\rho \,\|\, \sigma).
$$
:::

::: proof
若 $\rho$ 的支撑不在 $\sigma$ 的支撑之内，右边是 $+\infty$，不等式自动成立。否则，Lean 先把信道写成 Kraus 形式 $\Phi(X) = \sum_c K_c X K_c^\dagger$（$\sum_c K_c^\dagger K_c = I$），再把两个态的谱放在一起，构造 Petz 的“相对模算子”数据：两端的相对熵都写成一个对角“比值算子”（本征值之比）取对数后在一个单位向量上的二次型，再带一个负号；Kraus 算子拼成一个收缩 $V$（$V^\dagger V \le I$），它把一端的单位向量送到另一端的单位向量，并夹着两端的比值算子满足一条算子不等式。对数是算子单调、算子凹的函数，收缩不能让这种二次型越过另一边，取负号即得定理。完整证明由 Lean 内核检查。
:::

两条推论只用手算就能从定理里读出来：

- **幺正过程不改变相对熵（手工推导）。** $\rho \mapsto U\rho U^\dagger$ 是信道，它的逆 $\rho \mapsto U^\dagger\rho U$ 也是信道。两头各用一次 [@thm-channel-data-processing]，得到 $D(U\rho U^\dagger \,\|\, U\sigma U^\dagger) \le D(\rho \,\|\, \sigma) \le D(U\rho U^\dagger \,\|\, U\sigma U^\dagger)$，只能取等号。可区分度丝毫不损失，正是 8.1 节所说的“可逆”。
- **量子 H 定理（手工推导）。** 若信道有一个不动态 $\Phi(\sigma) = \sigma$，则对任意 $\rho$，$D(\Phi^{n+1}\rho \,\|\, \sigma) = D(\Phi(\Phi^n\rho) \,\|\, \Phi(\sigma)) \le D(\Phi^n\rho \,\|\, \sigma)$：反复作用同一个过程，态到不动态的相对熵一步也不会回升。

::: {.example #ex-channel-data-processing-qubit title="单比特：去极化、捏合与旋转下的相对熵"}
以下用自然对数，数值四舍五入到所示位数，均用 $2 \times 2$ 矩阵的本征分解直接算出。

**去极化压向 $I/2$。** 取 $\rho = \operatorname{diag}(0.9, 0.1)$（布洛赫向量 $(0, 0, 0.8)$），$\sigma = I/2$。去极化信道 $\Phi_\lambda(X) = \lambda X + (1 - \lambda)\operatorname{Tr}(X)\, I/2$ 把布洛赫向量缩短为原来的 $\lambda$ 倍，并保持 $I/2$ 不动。$D(\rho \,\|\, I/2) = \ln 2 - S(\rho)$（手工推导），所以

| $\lambda$ | $1$ | $0.75$ | $0.5$ | $0.25$ | $0$ |
| :--- | ---: | ---: | ---: | ---: | ---: |
| $D(\Phi_\lambda\rho \,\|\, I/2)$ | $0.3681$ | $0.1927$ | $0.0823$ | $0.0201$ | $0$ |

把 $\Phi_{1/2}$ 反复作用 $n = 0, 1, 2, 3, 4$ 次，相对熵依次为 $0.36806$、$0.08228$、$0.02014$、$0.00501$、$0.00125$，正是上面的量子 H 定理。

**从无穷大到有限。** $\lvert 0\rangle\langle 0\rvert$ 与 $\lvert +\rangle\langle +\rvert$ 是两个不同的纯态，支撑互不包含，相对熵为 $+\infty$。去极化之后两者都满秩，相对熵变为有限：$\lambda = 0.9$ 时为 $1.325$，$\lambda = 0.5$ 时为 $0.2747$，$\lambda = 0.1$ 时为 $0.0100$。

**捏合可以抹平一切差别。** $\lvert +\rangle\langle +\rvert$ 与 $\lvert -\rangle\langle -\rvert$ 也是 $+\infty$；在 $Z$ 基上捏合（只留对角元）之后两者都变成 $I/2$，相对熵为 $0$：只记录 $Z$ 基读数的观察者再也分不出它们。

**旋转不改变，捏合会降低。** 取一般的两个态，布洛赫向量 $(0.3, 0.2, 0.5)$ 与 $(-0.1, 0.4, 0.2)$，相对熵为 $0.1602$；绕 $y$ 轴转 $0.7$ 弧度之后仍是 $0.1602$；在 $Z$ 基上捏合之后降为 $0.0499$。
:::

::: {.viz src="erasure-ledger" preset="dpi" height="500"}
**两个态经过同一个过程，只会被挤近。** 琥珀色的 $\rho$ 从 $\lvert 0\rangle$、灰色虚线的 $\sigma$ 从 $\lvert +\rangle$ 出发，起初 $D(\rho \,\|\, \sigma) = +\infty$。去极化 $\lambda = 0.5$：两个点沿半径一起缩向圆心，$D$ 降到 $0.2747$；绕 $y$ 轴转 $0.7$ 弧度：两个点一起刚性地转，$D$ 不变；在 $Z$ 基上捏合：两个点都落到青色的竖线上，$D$ 降到 $0.258$；再去极化两次，$D$ 继续变小。虚线是两个点走过的路，右边每一步一根柱，没有一根比前一根高（[@thm-channel-data-processing]；转动前后相等是手工推导，各柱的数由 $2 \times 2$ 矩阵算出）。
:::

::: {.remark #rem-channel-dpi-literature title="文献结果，未在本书形式化"}
以下是**文献结果，未在本书形式化**：

- 这一单调性最早由 G. Lindblad（1975）对完全正保迹映射、A. Uhlmann（1977）在更一般的框架下证明；
- 量子 Stein 引理给相对熵以操作意义，即对 $\rho$ 与 $\sigma$ 的独立同分布副本作渐近检验、将第一类错误率限制在固定的 $0 < \epsilon < 1$ 以下时的最优第二类错误率指数，于是“$D$ 只降不升”读作“任何预处理都不会让假设检验更容易”；
- 单调性对只是正（不必完全正）的保迹映射也成立（A. Müller-Hermes 与 D. Reeb，2017）。
:::

> 过程只会抹去差别，不会制造差别。

## 8.2 相干擦除产熵与兰道尔原理的两阶段几何图景 {#sec-landauer-principle-geometry}

从纯量子叠加态出发完成一次完整的“未读测量 $+$ 寄存器重置”包含两个截然不同但首尾相接的阶段，必须将本书形式化的**阶段 A（保单位基捏合 / 相干面积抹除）**与外部物理文献中的**阶段 B（非保单位逻辑重置 / 热浴排热）**严格区分：

- **阶段 A（保单位基捏合 / 相干面积抹除，在本书 Lean 模块中严格形式化）**：可逆的幺正门 $U$ 先把状态旋转为 $\rho_U := U\rho U^*$（[`unitaryConjugateState`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.unitaryConjugateState)），此时本征值谱不变、冯·诺依曼熵一丝未增（$S(\rho_U) = S(\rho)$）；紧接着执行计算基对角捏合 $\Pi(\rho_U) := \operatorname{basisPinchingState}(\rho_U)$（[`basisPinchingState`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.basisPinchingState)，其对角香农熵公式见 [`von_neumann_entropy_basisPinchingState`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.von_neumann_entropy_basisPinchingState)），把横向副对角相干面积拍扁到对角线上。阶段 A（[@thm-entropy-production-coherence-deletion]，[`entropy_production_coherence_deletion_identity`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity)）严格证明的是计算基保单位捏合（$\Pi(I_n) = I_n$）下的**无量纲系统冯·诺依曼熵增** $\Delta S_{\mathrm{pinch}} = S(\Pi(\rho_U)) - S(\rho) = D(\rho_U \,\|\, \Pi(\rho_U)) \ge 0$（对单比特 $\lvert +\rangle\langle +\rvert \mapsto \frac{1}{2}I_2$ 恰为 $+\ln 2$ 奈特），该形式化定理本身不指定系统哈密顿量、外部热浴或兰道尔重置热耗（见 [@rem-landauer-thermodynamic-bridge-literature]）。

::: {.remark #rem-landauer-stage-b-statement-literature title="阶段 B：兰道尔原理与有限热浴重置排热（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化。** 1961 年，IBM 物理学家罗尔夫·兰道尔（Rolf Landauer）提出计算热力学的基本原理——**兰道尔原理（Landauer's principle）**（“信息是物理的（Information is physical）”这句口号出自他 1991 年的文章）：在温度为 $T$ 的环境中每不可逆地擦除 $1$ 比特信息，至少必须向环境排放 $\Delta Q \ge k_B T \ln 2$ 的热量。在**阶段 B（非保单位逻辑重置 / 兰道尔热浴排热，详注见 [@rem-landauer-thermodynamic-bridge-literature]）**中，要想把已被阶段 A 捏合混化的寄存器状态（如 $\frac{1}{2}I_2$，$S = \ln 2$）重新清洗回纯参考态 $\lvert 0\rangle\langle 0\rvert$（$S = 0$）以便下一轮计算复用，必须把阶段 A 累积在系统内部的混合熵压缩掉（$\Delta S_S := S(\rho_{\mathrm{init}}) - S(\rho_{\mathrm{final}}) = +\ln 2$）。根据兰道尔原理与 Reeb–Wolf 有限热浴恒等式 $\beta\Delta Q_{\mathrm{bath}} = \Delta S_S + I(S':E') + D(\rho_E'\,\|\,\rho_E) \ge \Delta S_S$，这笔在阶段 A 中由相干面积转化而来的 $\ln 2$ 奈特熵增，最终在阶段 B 的重置过程中必须化作至少 $Q_L = k_B T \ln 2$ 的焦耳热量排入温度为 $T$ 的环境热浴。
:::

在 Lean 模块 `Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity` 中，由对角函数演算定理 [`cfc_diagonal`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.cfc_diagonal)、[`cfc_log_diagonal`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.cfc_log_diagonal) 与捏合态熵展开 [`von_neumann_entropy_basisPinchingState`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.von_neumann_entropy_basisPinchingState) 汇成了下面这条主定理：**沿着任意由“幺正旋转 $U$ $+$ 计算基对角捏合 $\Pi$”迭代生成的离散演化序列 $\rho(k+1) = \Pi(U\rho(k)U^*)$，每一步的系统冯·诺依曼熵增都精确等于该步被抹除的横向相干面积相对熵 $D\bigl(\rho_U(k) \,\big\|\, \Pi(\rho_U(k))\bigr) \ge 0$，且前 $N$ 步的累积总熵增精确等于各步相干擦除相对熵之和！**

::: {.theorem #thm-entropy-production-coherence-deletion title="幺正演化后计算基捏合的单步与累积熵产生等于相干擦除相对熵恒等式" lean="D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity"}
设 $n$ 为有限指标集，$U \in U(n, \mathbb{C})$ 为幺正矩阵，$\rho : \mathbb{N} \to \mathcal{D}(n)$ 为离散时间密度态序列。记第 $k$ 步幺正共轭后的状态为 $\rho_U(k) := U\rho(k)U^*$（[`unitaryConjugateState`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.unitaryConjugateState)），$\Pi$ 为计算基对角捏合（[`basisPinchingState`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.basisPinchingState)）。若演化序列满足单步迭代律 $\rho(k + 1) = \Pi(\rho_U(k))$（$k \in \mathbb{N}$），则同时成立：

1. **单步熵产生等于相干擦除相对熵及非负性**：对任意 $k \in \mathbb{N}$，
   $$
   S\bigl(\rho(k + 1)\bigr) - S\bigl(\rho(k)\bigr) = D\Bigl(\rho_U(k) \,\Big\|\, \Pi\bigl(\rho_U(k)\bigr)\Bigr) \ge 0;
   $$
2. **前 $N$ 步累积熵产生等于各步相干擦除相对熵之和**：对任意 $N \in \mathbb{N}$，
   $$
   S\bigl(\rho(N)\bigr) - S\bigl(\rho(0)\bigr) = \sum_{k=0}^{N-1} D\Bigl(\rho_U(k) \,\Big\|\, \Pi\bigl(\rho_U(k)\bigr)\Bigr).
   $$
:::

::: proof
幺正共轭不改变本征谱，故 $S(\rho_U(k)) = S(\rho(k))$。由对角对数函数演算 [`cfc_log_diagonal`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.cfc_log_diagonal) 与 [`von_neumann_entropy_basisPinchingState`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.von_neumann_entropy_basisPinchingState)，有 $\Tr\bigl(\rho_U(k)\ln\Pi(\rho_U(k))\bigr) = -S\bigl(\Pi(\rho_U(k))\bigr)$，从而 $D(\rho_U(k)\,\|\,\Pi(\rho_U(k))) = S(\rho(k+1)) - S(\rho(k))$，非负性由克莱因不等式保证（结论 1）；对 $N$ 裂项求和即得结论 2。完整证明由 Lean 内核检查。
:::

在本章的未读捏合模型中，这给出了热力学第二定律在量子几何层面的账本：**每一次不可逆的捏合熵增，都是把一块二维有向面积 $\vv{A}\wedge\vv{B}$ 强行压扁成一维对角粒子线时切下来的几何余项 $D\bigl(\rho_U(k) \,\big\|\, \Pi(\rho_U(k))\bigr) \ge 0$！**

::: {.viz src="erasure-ledger" preset="steps" height="500"}
**一步一步捏：每一块熵等于这一步的 D。** 每步转 50° 再捏合，连做三步：琥珀色的箭头一级一级落到青色的记录线上、越来越短；熵那一栏一块一块叠起来，每块标着这一步的 D₁、D₂、D₃，叠起来就是总熵增（[@thm-entropy-production-coherence-deletion]）。
:::

::: {.example #ex-landauer-one-bit-ledger title="单比特阿达马造波、计算基保单位捏合与非保单位兰道尔重置的两阶段 1 比特（ln 2）详单"}
让我们把单量子比特从纯态 $\rho_0 = \lvert 0\rangle\langle 0\rvert$ 出发、经阿达马门 $H = \frac{1}{\sqrt{2}}(X + Z)$ 旋转到赤道叠加态 $\rho_H = H\rho_0 H^* = \lvert +\rangle\langle +\rvert$、经计算基保单位捏合变为 $\Pi(\rho_H) = \frac{1}{2}I_2$，最后在室温热浴中非保单位重置回 $\lvert 0\rangle\langle 0\rvert$ 的完整循环列成一张两阶段对账单：

1. **前置幺正旋转（阿达马门展翼 $\rho_0 \mapsto \rho_H$）**：
   $$
   \rho_0 = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix} \;\xrightarrow{\;H\,\cdot\,H^*\;}\; \rho_H = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}.
   $$
   纯幺正旋转保持本征谱不变而等熵：$S(\rho_H) = S(\rho_0) = 0$，纯度保持 $\Tr(\rho_H^2) = 1$，撑开横向副对角相干元 $\rho_{01} = \rho_{10} = \frac{1}{2}$。
2. **阶段 A（保单位计算基捏合抹除相干面积 $\rho_H \mapsto \Pi(\rho_H) = \frac{1}{2}I_2$，已由 Lean 形式化）**：
   - **希尔伯特—施密特相干质量账单（[@thm-pinching-pythagorean]）**：总范数平方 $\langle\rho_H, \rho_H\rangle_{\mathrm{HS}} = 1$ 被正交拆分为对角粒子部分 $\langle\Pi(\rho_H), \Pi(\rho_H)\rangle_{\mathrm{HS}} = (\frac{1}{2})^2 + (\frac{1}{2})^2 = \frac{1}{2}$ 与被抹除的副对角波动相干质量 $|\rho_{01}|^2 + |\rho_{10}|^2 = (\frac{1}{2})^2 + (\frac{1}{2})^2 = \frac{1}{2}$；
   - **系统冯·诺依曼相对熵增账单（[@thm-dual-account-full] 与 [@thm-entropy-production-coherence-deletion]）**：保单位捏合删去相干面积，使**系统自身**的无量纲冯·诺依曼熵增加
     $$
     \Delta S_{\mathrm{pinch}} = S\bigl(\Pi(\rho_H)\bigr) - S(\rho_0) = D\Bigl(\lvert +\rangle\langle +\rvert \,\Big\|\, \frac{1}{2}I_2\Bigr) = \ln 2 \approx 0.693147\text{ nats} = 1\text{ bit}.
     $$
3. **阶段 B（非保单位逻辑重置 $\frac{1}{2}I_2 \mapsto \lvert 0\rangle\langle 0\rvert$ 与室温热浴排热 $T = 300\text{ K}$；文献结果，未在本书形式化，参见 [@rem-landauer-thermodynamic-bridge-literature]）**：
   要将阶段 A 产生的最大混合态 $\frac{1}{2}I_2$（$S = \ln 2$）重新擦除重置回纯态 $\lvert 0\rangle\langle 0\rvert$（$S = 0$），必须把系统的熵压缩掉 $\Delta S_S = S(\frac{1}{2}I_2) - S(\lvert 0\rangle\langle 0\rvert) = +\ln 2$。理想单比特重置的兰道尔热下界为 $Q_L = k_B T\ln 2$；纯态重置和达到该下界按理想极限理解，在所述有限吉布斯热浴模型中不能精确实现。取玻尔兹曼常数 $k_B \approx 1.380649 \times 10^{-23}\text{ J/K}$ 与室温 $T = 300\text{ K}$，该下界的数值为
   $$
   Q_L = k_B T \ln 2 \approx (1.380649 \times 10^{-23}\text{ J/K}) \times (300\text{ K}) \times 0.693147 \approx 2.87 \times 10^{-21}\text{ J}\;(\approx 17.9\text{ meV}).
   $$
:::

::: {.viz src="erasure-ledger" preset="cycle" height="500"}
**两阶段：熵先记进系统，再付成热。** 阶段 A（转 90° 再捏合）里，熵那一栏升到 ln 2，热为 0；阶段 B 的理想复位把箭头拉回 |0⟩，熵那一栏回到 0，“付给环境的热”升到 ln 2，正好碰到“下界”那条横线。阶段 B 的热量是文献结果，“理想复位”是取等的理想极限，见 [@rem-landauer-thermodynamic-bridge-literature]。
:::

::: {.remark #rem-density-matrix-balance-inputs-literature title="密度矩阵层面的热浴平衡与幺正平衡：矩阵结果与物理接口"}
[@ex-landauer-one-bit-ledger] 的阶段 B 引用了不等式 $\beta\Delta Q_{\mathrm{bath}} \ge \Delta S_S$。其背后的有限维矩阵平衡式已有冻结来源；把它们接到物理热量仍需额外条件（物理背景详见 [@rem-landauer-thermodynamic-bridge-literature]）：

- **热浴平衡的矩阵来源**：对有限非空载体、厄米 $H_E$、任意实数 $\beta$ 及吉布斯初态 $\rho_E = e^{-\beta H_E}/Z_E$，[热浴能量差恒等式](lean:D5/S3/Quantum/Information/CorrelatedGibbsEnergyIdentity.gibbs_relative_entropy_energy_difference) 给出 $D = \beta\Delta E_E - \Delta S_{\mathrm{res}}$，末态可奇异且无需与 $H_E$ 对易。所用[吉布斯分解](lean:D5/S3/Quantum/Divergence/GibbsVariationalIdentity.gibbs_variational_identity) 的无量纲生成元是 $K = -\beta H_E$，[吉布斯态正定性](lean:D5/S3/Quantum/Divergence/GibbsVariationalIdentity.gibbs_state_posDef) 给出参考态正定；将同一固定 $H_E$ 的平均能量差识别为热量 $Q$ 后，才写成 $\beta Q = \Delta S_{\mathrm{res}} + D$；
- **幺正平衡的矩阵来源**：对任意联合密度态及联合幺正演化，[边缘熵变恒等式](lean:D5/S3/Quantum/Information/CorrelatedGibbsEnergyIdentity.marginal_entropy_change_eq_mutual_information_change) 给出 $\Delta S_{\mathrm{sys}} + \Delta S_{\mathrm{res}} = I_{\mathrm{final}} - I_{\mathrm{initial}}$。实际偏迹下，[直积态的系统边缘态](lean:D5/S3/Quantum/Information/PartialTraceMutualInformation.marginalRight_productState)（`marginalRight`）与[热浴边缘态](lean:D5/S3/Quantum/Information/PartialTraceMutualInformation.marginalLeft_productState)（`marginalLeft`）恢复各自因子，[直积态互信息为零](lean:D5/S3/Quantum/Information/PartialTraceMutualInformation.quantumMutualInformation_productState) 也允许奇异因子。因此，初态为直积态时，上式化为 $I = \Delta S_{\mathrm{sys}} + \Delta S_{\mathrm{res}}$，不要求系统初态也是热态；
- **代数推论**：消去 $\Delta S_{\mathrm{res}}$，得 $\beta Q = -\Delta S_{\mathrm{sys}} + I + D$（其中 $\Delta S_{\mathrm{sys}}$ 为末减初的系统熵变化量，故 $-\Delta S_{\mathrm{sys}}$ 即 [@ex-landauer-one-bit-ledger] 中的系统熵减 $\Delta S_S$）。

矩阵来源中的 $D$ 采用源中全函数对数约定的实值迹对数表达式；本书一般 DPI 使用的则是含支撑条件的扩展相对熵。

同一实际协议中，两项余量的非负性也可由既有矩阵结果接上。对末态的互信息，把 $S\times E$ 重标为 $S\times(\{*\}\times E)$，在单点中间系统上应用[强次可加性](lean:D5/S3/Quantum/Information/StrongSubadditivity.strong_subadditivity)。单点熵为零，另两个偏迹正是原末态的系统与热浴边缘态；[熵载体转换](lean:D5/S3/Quantum/Information/StrongSubadditivity.entropy_toMState)和[重标不变性](lean:D5/S3/Quantum/Information/StrongSubadditivity.entropy_relabelState)保留同一矩阵与自然对数熵，故 $I(S':E')\ge0$，不要求边缘态可逆。

对热浴余量，参考吉布斯态 $\rho_E$ 正定，所以 $\ker\rho_E\subseteq\ker\rho_E'$ 自动成立。正半定、迹为一的矩阵均不超过单位矩阵；因此在同一热浴载体上，把[实际矩阵强 Klein 不等式](lean:D5/S3/Quantum/Divergence/SpectralCeilingRelativeEntropy.actual_matrix_spectral_ceiling_strong_klein)的谱上界取为 $M=1$，两项单位迹抵消，舍去非负的 Hilbert–Schmidt 余量，得到 $D(\rho_E'\|\rho_E)\ge0$。星代数等价下的函数演算将其中的两个矩阵对数送到能量差恒等式使用的同一个相对熵表达式。这里使用的始终是能量差恒等式中的实值迹对数表达式；正定吉布斯参考态保证了这次应用所需的支撑条件，末态仍可奇异。

于是，对任意有限非空系统与热浴、任意系统密度态 $\rho_S$、厄米且固定的 $H_E$、任意实数 $\beta$、实际直积初态 $\rho_S\otimes\rho_E$ 及任意联合幺正演化，以上消元给出

$$
\begin{aligned}
\beta Q
&= S(\rho_S)-S(\rho_S')+I(S':E')+D(\rho_E'\|\rho_E) \\
&\ge S(\rho_S)-S(\rho_S').
\end{aligned}
$$

这里 $\rho_{SE}'=U(\rho_S\otimes\rho_E)U^*$，$\rho_S'=\Tr_E\rho_{SE}'$，$\rho_E'=\Tr_S\rho_{SE}'$：所有末态与偏迹都来自同一次演化，且 $Q=\operatorname{Re}\Tr\bigl(H_E(\rho_E'-\rho_E)\bigr)$。完整的[源推导](https://github.com/the-omega-institute/trureturing/blob/a313d1ce217f58f284d14d3b7d8231c5773b8d55/Blueprint/D5/S3/Quantum/Information/CorrelatedGibbsEnergyIdentity.md#product-initialization-and-the-landauer-application)复用这些声明，组装得到这条应用；[@prop-landauer-identity-from-balances] 则保留其两条实数平衡假设。熵用自然对数，以奈特为单位。系统初态无需热平衡、满秩或与某个哈密顿量对易，联合演化也不要求能量守恒。将所定义的固定 $H_E$ 浴能量增量识别为耗散热量仍是物理模型前提；只有在 $\beta=1/(k_B T)>0$、$k_B>0$、$T>0$ 时，除以 $\beta$ 才给出正温热量下界。
:::

以下两条短命题抽取出其中的纯实数代数核心：它们以实数平衡式为前提，不单独分类取等态或构造可达协议。

::: {.proposition #prop-landauer-identity-from-balances title="由热浴平衡与幺正平衡推出热量—熵—信息恒等式" lean="D5/S3/DivergenceSupport/LandauerIdentity.landauer_identity_from_balances"}
设 $\beta, Q, \Delta S_{\mathrm{sys}}, \Delta S_{\mathrm{res}}, I, D \in \mathbb{R}$。若满足热浴平衡 $\beta Q = \Delta S_{\mathrm{res}} + D$ 与幺正平衡 $I = \Delta S_{\mathrm{sys}} + \Delta S_{\mathrm{res}}$，则

$$
\beta\,Q \;=\; -\Delta S_{\mathrm{sys}} + I + D .
$$
:::

::: proof
由两式消去 $\Delta S_{\mathrm{res}} = I - \Delta S_{\mathrm{sys}}$ 即得（源文件中另附反例说明两条前提缺一不可）。完整证明由 Lean 内核检查。
:::

::: {.corollary #cor-landauer-bound-saturation title="兰道尔下界及其取等与严格的判据" lean="D5/S3/DivergenceSupport/LandauerBound.landauer_bound_of_balance D5/S3/DivergenceSupport/LandauerSaturation.landauer_saturation_iff D5/S3/DivergenceSupport/LandauerSaturation.landauer_strict_iff"}
设 $\beta, Q, \Delta S, I, D \in \mathbb{R}$ 满足 $\beta Q = -\Delta S + I + D$ 及 $I \ge 0$、$D \ge 0$。则同时成立：

1. **下界**：$-\Delta S \le \beta\,Q$；
2. **取等判据**：$-\Delta S = \beta\,Q \iff I = 0 \land D = 0$；
3. **严格判据**：$-\Delta S < \beta\,Q \iff 0 < I + D$。
:::

::: proof
差额 $\beta Q - (-\Delta S) = I + D$；由 $I, D \ge 0$ 立得非负性以及取零与严格为正的充要条件。完整证明由 Lean 内核检查。
:::

兰道尔界什么时候取不到等号？[@cor-landauer-bound-saturation] 的结论 2 给了判据：要么系统与热浴之间留下了关联（$I > 0$），要么热浴被推离了平衡（$D > 0$）。下面用能想到的最小热浴把这笔账算一遍。

::: {.figure src="ch08-bath-excess"}
**一个热浴比特擦得越干净，多付的 $D$ 涨得越快，系统熵减却封顶在 $\ln 2$。** 每根柱子是下面例子表中的一行：总高度是热量 $\beta Q$（柱顶的数），灰色的一截是系统熵减 $-\Delta S_{\mathrm{sys}}$，虚线框的一截是热浴相对熵 $D$，互信息 $I = 0$。灰色的一截逼近 $\ln 2$ 那条虚线却不越过它，虚线框却越长越高。数值结果；矩阵平衡式的来源与应用边界见 [@rem-density-matrix-balance-inputs-literature]，本图不构成矩阵协议的形式化验证，账目恒等式见 [@prop-landauer-identity-from-balances]。
:::

::: {.example #ex-one-qubit-reservoir-swap-erasure title="用一个热浴量子比特擦除：有限热浴的超额热量"}
本例是**数值示例，不是矩阵协议的形式化验证**；两条密度矩阵平衡式的冻结来源及应用边界见 [@rem-density-matrix-balance-inputs-literature]。各项数值由定义直接计算，并用 [@prop-landauer-identity-from-balances] 的恒等式交叉核对。熵以奈特为单位。

**模型。** 系统是最大混合的单比特 $\rho_S = \frac12 I_2$。热浴也是一个量子比特，处于吉布斯态 $\rho_E = \operatorname{diag}(p,\, 1 - p)$，其中 $p > \frac12$ 是基态布居数，能级间隔 $E$ 满足 $\beta E = \ln\frac{p}{1-p}$。联合幺正取交换门 SWAP：演化之后系统拿到 $\operatorname{diag}(p, 1-p)$，热浴拿到 $\frac12 I_2$，两者仍是直积态。

**逐项计算。** 记二元熵 $h(p) = -p\ln p - (1-p)\ln(1-p)$。

- 系统熵变：$\Delta S_{\mathrm{sys}} = h(p) - \ln 2 < 0$，系统熵减为 $\ln 2 - h(p)$；
- 热浴熵变：$\Delta S_{\mathrm{res}} = \ln 2 - h(p)$；
- 末态互信息：$I = 0$（末态是直积态），与幺正平衡 $I = \Delta S_{\mathrm{sys}} + \Delta S_{\mathrm{res}}$ 相符；
- 热浴相对熵：$D = D\bigl(\tfrac12 I_2 \,\big\|\, \rho_E\bigr) = -\ln 2 - \tfrac12\ln\bigl(p(1-p)\bigr)$；
- 热量：热浴激发态布居数从 $1 - p$ 升到 $\frac12$，所以 $\beta Q = \beta E\,\bigl(\tfrac12 - (1 - p)\bigr) = \bigl(p - \tfrac12\bigr)\ln\frac{p}{1-p}$，展开后等于 $-h(p) - \tfrac12\ln\bigl(p(1-p)\bigr)$，与热浴平衡 $\beta Q = \Delta S_{\mathrm{res}} + D$ 相符。

**数值。**

| 基态布居数 $p$ | 系统熵减 $-\Delta S_{\mathrm{sys}}$ | 互信息 $I$ | 相对熵 $D$ | 热量 $\beta Q$ | $\beta Q / (-\Delta S_{\mathrm{sys}})$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $0.6$ | $0.0201$ | $0$ | $0.0204$ | $0.0405$ | $2.01$ |
| $0.75$ | $0.1308$ | $0$ | $0.1438$ | $0.2747$ | $2.10$ |
| $0.9$ | $0.3681$ | $0$ | $0.5108$ | $0.8789$ | $2.39$ |
| $0.99$ | $0.6371$ | $0$ | $1.6145$ | $2.2516$ | $3.53$ |
| $0.999$ | $0.6852$ | $0$ | $2.7612$ | $3.4465$ | $5.03$ |

每一行都满足 $\beta Q = -\Delta S_{\mathrm{sys}} + I + D$，也都满足兰道尔下界，而且都是严格不等：因为 $D > 0$，按 [@cor-landauer-bound-saturation] 的结论 3，等号取不到。

**读法。** 想擦得越干净（$p \to 1$，系统末态越接近纯态 $\lvert 0\rangle\langle 0\rvert$），系统熵减趋于上限 $\ln 2 \approx 0.6931$，而超额项 $D$ 无界增长。只用一个热浴量子比特、一次交换，是做不到以 $k_B T\ln 2$ 的代价擦除一比特的；无量纲超额热量 $\beta Q-(\ln 2-h(p))$ 恰好等于 $D$，对应多付的物理热量为 $k_B T D$。要逼近兰道尔界，就得让 $D$ 与 $I$ 都趋于零；采用更大的热浴与准静态方案，是逼近这一极限的一条标准途径。
:::

::: {.viz src="erasure-ledger" preset="bath" height="500"}
**一个热浴比特：多付的就是 D。** 先把箭头捏成圆心，再与 p = 0.9 的热浴比特交换：箭头只回到 0.8 高，熵减 0.368；“付给环境的热”是 0.879，比“下界”横线高出斜线的一截 0.511，那是小圆里的热浴比特从平衡位置（空心圈）被推到圆心的 D。拖动布居数 p，可以逐行重现上表（[@cor-landauer-bound-saturation]）。
:::

### 单量子位热库达到最低热耗时，联合态是什么？ {#sec-qubit-bath-optimality}

前面的 SWAP 把系统推到这个热库所能达到的最大偏置。若目标偏置较小，只需在 $\lvert01\rangle$ 与 $\lvert10\rangle$ 之间旋转，转移热库初始偏置的一部分。转移量决定了最低热耗。即使达到最低热耗，两量子位之间仍可保留相干。

::: {.theorem #thm-qubit-bath-heat-interval title="单量子位热库的精确热量区间" lean="D5/S3/Quantum/Decoherence/QubitBathHeatOptimality.unitary_heat_iff"}
按 $00,01,10,11$ 排列系统与热库的联合基。初态为 $I_2/2\otimes\tau(r)$，其中 $\tau(r)=\operatorname{diag}((1+r)/2,(1-r)/2)$ 且 $0\le r\le1$。施加联合酉变换后，要求系统为 $\tau(s)$，其中 $0\le s\le r$。热库哈密顿量为 $\operatorname{diag}(0,\Delta)$，其中 $\Delta>0$。记其能量增量为 $Q$。可达热量构成整个闭区间
$$
   \left[\frac{\Delta s}{2},\,\Delta\left(r-\frac{s}{2}\right)\right].
$$
:::

::: proof
联合谱的两个特征值为 $(1+r)/4$ 与 $(1-r)/4$，各重两次。任一输出可写为 $(1-r)I_4/4+(r/2)P$，其中 $P$ 是秩二的正交投影。将 $P$ 的四个对角元记为 $a,b,c,d$，将热库在能量基下测得的末态偏置记为 $t$。部分迹给出 $s+t=r(a-d)$ 与 $s-t=r(b-c)$。每个对角元都介于零与一之间，所以 $s-r\le t\le r-s$。

反过来，在 $r>0$ 时，令 $P$ 投影到两个正交单位向量张成的子空间。第一个向量位于 $\lvert00\rangle,\lvert11\rangle$ 张成的平面，第二个位于 $\lvert01\rangle,\lvert10\rangle$ 张成的平面。把两个平面里第一项的振幅平方分别取为 $(1+(s+t)/r)/2$ 与 $(1+(s-t)/r)/2$。每个叠加都连接两个位置均不同的基矢，所以两边的边缘态都是对角的，偏置恰为 $s$ 与 $t$。初态的高特征值子空间可经酉变换送到每个这样的投影子空间。再代入 $Q=\Delta(r-t)/2$ 即得结果。当 $r=0$ 时，联合态始终是 $I_4/4$。
:::

::: {.theorem #thm-qubit-bath-optimal-entanglement title="全部最低热耗联合态及其纠缠边界" lean="D5/S3/Quantum/Decoherence/QubitBathHeatOptimality.minimum_heat_output_iff D5/S3/Quantum/Decoherence/QubitBathHeatOptimality.minimum_heat_separable_iff"}
当 $r=0$ 时，唯一的输出是 $I_4/4$。若 $r>0$，达到 $Q=\Delta s/2$ 的联合输出恰为
$$
  \frac{1-r}{4}I_4+
  \frac r2\bigl(\lvert00\rangle\langle00\rvert+
     \lvert v_\theta\rangle\langle v_\theta\rvert\bigr),\qquad
  \lvert v_\theta\rangle=
     \sqrt{\frac{s}{r}}\lvert01\rangle+
     e^{i\theta}\sqrt{1-\frac{s}{r}}\lvert10\rangle .
$$
当 $4s(r-s)>1-r^2$ 时，固定 $r,s$ 下的每个最低热耗输出都纠缠。当 $4s(r-s)\le1-r^2$ 时，该族中的每个输出都可分，等号也可分。在 $s=0$ 或 $s=r$ 时，相位消失，输出是乘积态。
:::

::: proof
最低热耗要求 $t=r-s$，于是 $a=1$ 且 $d=0$。这意味着投影固定 $\lvert00\rangle$ 并消去 $\lvert11\rangle$。它限制在另外两个基矢张成的平面上是秩一投影，其第一项的振幅平方为 $s/r$。得到上面的相位族，其两个边缘态给出所需热耗。

唯一一对非对角元的模平方为 $s(r-s)/4$。对热库取部分转置后，这对元移入 $00$–$11$ 块。该块两个对角元的积为 $(1-r^2)/16$。行列式为负时，该块有负特征值，所以联合态纠缠。行列式非负时，可对一个乘积向量在四个共同的局域相位上取平均，得到同一非对角元。由于相关的两个 $2\times2$ 块的行列式都非负，剩余的对角权重也非负。用坐标乘积态补足这些权重即证明可分。
:::

对前面基态布居 $p=0.9$ 的热库，$r=4/5$。若目标改为 $s=2/5$，热量可从 $\Delta/5$ 取到 $3\Delta/5$。达到 $\Delta/5$ 的输出全部纠缠，而 $s=r$ 的完整 SWAP 得到乘积态。上述区间使用任意联合酉变换。当系统的能隙与热库相同时，对单激发子空间施加守恒总能量的旋转，即可实现这一最低热耗态族。

离开最低热耗端点后，同一个热量可以对应不同的纠缠程度。末态热库的热量只读出 Bloch 向量沿能量轴的分量 $t=r-2Q/\Delta$。设 $b$ 是这根向量的长度。垂直于能量轴的分量能改变 $b$，同时保持 $Q$ 固定。

::: {.theorem #thm-qubit-bath-negativity-radius title="部分转置谱由两个边缘偏置决定" lean="D5/S3/Quantum/Decoherence/QubitBathPartialTransposeSpectrum.partialTranspose_spectrum D5/S3/Quantum/Decoherence/QubitBathPartialTransposeSpectrum.negativity_eq"}
沿用上述初态及目标系统边缘态 $\tau(s)$，取 $0\le s\le r\le1$。对热库取部分转置后，联合态的四个特征值按重数为

$$
\frac{1\pm\sqrt{r^2+4sb}}{4},
\qquad
\frac{1\pm\sqrt{r^2-4sb}}{4}.
$$
这里 $b$ 取自可达联合态。纠缠负性，即部分转置的负特征值绝对值之和，为 $F(b)=\max(0,\sqrt{r^2+4sb}-1)/4$。
:::

::: {.proof #pf-qubit-bath-negativity-radius}
把联合态中心化为 $X=4\rho-I$。秩二投影给出 $X^2=r^2I$。用热库的泡利 $Y$ 共轭 $X$ 的热库部分转置，得到 $K=\operatorname{Tr}_B(X)\otimes I-X$。代入固定的系统边缘态，得到 $K^2=r^2I-4sZ\otimes B$，其中 $Z$ 是系统的泡利 $Z$，而 $B=\operatorname{Tr}_S(X)/2$ 的特征值为 $\pm b$。$K$ 的特征值之和为零。按系统指标分块，由 $X^2$ 的分块方程可知，$X$ 的两个对角块之差乘以 $2s$ 是标量矩阵。它与无迹的 $B$ 的乘积也无迹。代入 $K^2$ 的表达式便得到 $\operatorname{Tr}(K^3)=0$，$s=0$ 时同样成立。四个数的和为零时，三次方和等于三个两数之和的乘积再乘一个常数。因此有一对的和为零，另一对也一样。把两对写成 $\pm u$ 和 $\pm v$。由 $K^2$ 的迹得到 $u^2+v^2=2r^2$，由 $K^4$ 的迹得到 $u^4+v^4=2(r^4+(4sb)^2)$。所以两个平方值是 $r^2+4sb$ 和 $r^2-4sb$，也包括平方值重合或为零的情形。将 $K$ 平移并缩放为 $(I+K)/4$，即得上式。较小的平方根不超过 $r\le1$，所以只有较大的平方根可能贡献负性。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-qubit-bath-negativity-heat-range title="固定热量时的精确纠缠负性区间" lean="D5/S3/Quantum/Decoherence/QubitBathPartialTransposeSpectrum.bathBlochRadius_heat_iff D5/S3/Quantum/Decoherence/QubitBathPartialTransposeSpectrum.negativity_heat_range"}
在同一模型中，固定一个可达热量 $Q\in[\Delta s/2,\Delta(r-s/2)]$。所有联合酉变换可实现的热库半径恰为 $[|r-2Q/\Delta|,r-s]$。可达纠缠负性恰为

$$
\left[F\bigl(|r-2Q/\Delta|\bigr),\ F(r-s)\right].
$$
:::

::: {.proof #pf-qubit-bath-negativity-heat-range}
半径至少等于能量轴投影的绝对值。把热库偏置转到能量轴，再用热量上、下界，可得半径至多为 $r-s$。反过来，先构造具有指定半径的对角热库边缘态，再用局域旋转把它投影到所需的 $t$。这是半径区间中每个值的实现办法。函数 $F$ 连续且单调，因而给出整个负性区间。完整证明由 Lean 内核检查。
:::

例如取 $r=1$、$s=1/2$ 和 $Q=\Delta/2$。热量固定时，负性可以从 $0$ 连续变化到 $(\sqrt2-1)/4$。在最低热耗端点，$|t|=r-s$，整个区间缩成一个值。

## 8.3 观察者记忆与时间之箭：为什么“记住过去”必须消耗自由能？ {#sec-observer-memory-time-arrow}

现在，让我们把手术刀对准站在实验台前的**观察者自己**，印证本章开篇的第二句名言：*“所以一切都结束了,没有任何例外,连观察者结构都是这样的”*。

当观察者（或环境）通过受控拷贝门 $U_{\mathrm{copy}}$ 读取并记住系统的状态时，[第四章](ch04-decoherence.md)的 [@thm-reduced-access-defect] 已经揭示了“全局幺正可逆、局部约化态不可恢复”的结构。Lean 模块 `Quantum/Decoherence/CanonicalRecordAccessRecovery` 进一步证明，典范拷贝地址记录生成的联合态 $R_{\mathrm{canon}}(\tau)$（[`canonical_copied_address_record_eq_prior`](lean:D5/S3/Quantum/Decoherence/CanonicalRecordAccessRecovery.canonical_copied_address_record_eq_prior)）与第四章的受控置换记录完全一致，从而直接继承同一组全局可逆性与局部恢复不可能性：

::: {.theorem #thm-reduced-irreversibility-access-defect title="典范受控地址记录的局部边缘重合与局部恢复不可能性定理" lean="D5/S3/Quantum/Decoherence/CanonicalRecordAccessRecovery.reduced_irreversibility_is_canonical_record_access_defect"}
设 $\rho, \sigma \in M_2(\mathbb{C})$ 为两个对角元相等（$\rho_{ii} = \sigma_{ii}$）但至少有一处副对角元不同（$\rho_{ij} \neq \sigma_{ij},\, i \neq j$）的单比特矩阵。记受控地址拷贝算子为 $U_{\mathrm{copy}}$，空白环境嵌入为 $B(\tau)$，典范受控地址联合记录态为 $R_{\mathrm{canon}}(\tau)$。则：

1. **全局幺正写入与精确伴随还原**：$U_{\mathrm{copy}}$ 幺正，前向演化把 $B(\rho), B(\sigma)$ 分别映到 $R_{\mathrm{canon}}(\rho), R_{\mathrm{canon}}(\sigma)$，且伴随演化 $U_{\mathrm{copy}}^*$ 将二者精确还原回 $B(\rho), B(\sigma)$；
2. **局部偏迹重合但全局可区分**：$\Tr_{\mathrm{env}}\bigl(R_{\mathrm{canon}}(\rho)\bigr) = \Tr_{\mathrm{env}}\bigl(R_{\mathrm{canon}}(\sigma)\bigr)$，而 $R_{\mathrm{canon}}(\rho) \neq R_{\mathrm{canon}}(\sigma)$；
3. **局部恢复映射不存在**：不存在任何仅以单比特约化态为输入的映射 $\mathcal{R}$ 能同时把共同偏迹还原为 $R_{\mathrm{canon}}(\rho)$ 与 $R_{\mathrm{canon}}(\sigma)$。
:::

::: proof
由 [`canonical_copied_address_record_eq_prior`](lean:D5/S3/Quantum/Decoherence/CanonicalRecordAccessRecovery.canonical_copied_address_record_eq_prior)，典范拷贝地址记录与第四章 [@thm-reduced-access-defect] 中的受控置换拷贝记录完全重合，重写后直接归结为 [@thm-reduced-access-defect]：两分支记录正交使偏迹仅保留对角元而重合，全局态却依然相异，故任何单值局部映射都无法同时复原。完整证明由 Lean 内核检查。
:::

::: {.viz src="erasure-ledger" preset="copy" height="500"}
**拷贝：局部的熵涨了，热一分没付，还能撤回。** 转 90° 后拷贝进记录比特 E：系统这一侧的琥珀色箭头 $\rho$ 缩成圆心，熵那一栏升到 ln 2（斜线表示这只是局部的熵），“付给环境的热”是 0。灰色虚线的箭头 $\sigma$ 与 $\rho$ 对角相同、横着的一份相反，拷贝后也缩到圆心同一点：局部上两个态重合。下一步撤回拷贝，两支箭头各回各位，熵回到 0（[@thm-reduced-irreversibility-access-defect]）。
:::

有人可能会问：“既然全局受控拷贝 $U_{\mathrm{copy}}$ 可由 $U_{\mathrm{copy}}^*$ 精确还原，那我们在宏观实验室里为什么不能像电影倒放一样，随手把已经发生的退相干倒转回来？”

因为在一个真实的宏观世界里，系统并不是只和**一份**孤立环境记录打交道，而是像石头砸进池塘一样，瞬间把单比特分支记录扩散拷贝到了由成千上万个环境自由度（光子、声子、空气分子、仪器指针乃至观察者神经元）组成的有限副本集合 $\mathrm{Copy}$ 上！

在 Lean 模块 `ObserverMemory/JointCoherentReversal` 中，我们对这套多副本环境记忆与共轭重叠时间反演协议做了形式化证明。设 $\mathrm{Copy}$ 为有限副本指标集，$\mathrm{records}$ 为每份副本赋予单比特双分支记录，前向多副本信道 $\Phi_{\mathrm{fwd}}(\rho)$ 将矩阵元 $\rho_{ij}$ 乘以全部副本重叠因子之积 $\prod_{l \in \mathrm{Copy}} c_l(i, j)$；对子集 $S \subseteq \mathrm{Copy}$ 内的副本取时间反演记录（[`reverseRecord`](lean:D5/S3/ObserverMemory/JointCoherentReversal.reverseRecord)、[`reverseOn`](lean:D5/S3/ObserverMemory/JointCoherentReversal.reverseOn)）后得到的逆转信道记为 $\Phi_{\mathrm{rev}, S}$（[`reverseChannelOn`](lean:D5/S3/ObserverMemory/JointCoherentReversal.reverseChannelOn)）：

- 引理 [`reverse_record_overlap`](lean:D5/S3/ObserverMemory/JointCoherentReversal.reverse_record_overlap) 证明，单副本反演把分支重叠因子取复共轭 $c_l \mapsto \overline{c_l}$；因此当所有已逆转副本满足幺模条件 $\overline{c_l} c_l = 1$ 时，前向与逆转因子相乘抵消为 $1$，逆转**全部**副本即可精确复原 $\rho_{ij}$（[`joint_coherent_reversal`](lean:D5/S3/ObserverMemory/JointCoherentReversal.joint_coherent_reversal)）；
- 但只要宇宙角落里漏掉**唯一一份**未逆转的幸存副本 $k$，且该副本在 $(i, j)$ 处的重叠因子 $c_k(i, j) \neq 1$，则由 [`one_surviving_copy_composition_apply`](lean:D5/S3/ObserverMemory/JointCoherentReversal.one_surviving_copy_composition_apply) 与下文命题可知，**任何非零相干元 $\rho_{ij} \neq 0$ 都绝不可能复原**（双副本显式证书亦见 [`two_copy_joint_reversal_certificate`](lean:D5/S3/ObserverMemory/JointCoherentReversal.two_copy_joint_reversal_certificate)）。

::: {.figure src="ch08-surviving-copy"}
**倒带只消去幺模的相位，漏下的副本 $k$ 留下它的 $c_k$。** 复平面上，灰色虚线箭头是原来的相干元 $\rho_{01}$。前向时它沿单位圆转过副本 1、2 的相位（青色的弧），再被副本 $k$ 缩短并转一下（品红的段）；倒带时副本 1、2 的相位沿小圆转回来（青色虚线弧），停在琥珀色的箭头 $c_k\rho_{01}$，回不到灰色箭头的尖端（[@prop-surviving-copy-blocks-reversal]）。图中取 $c_1 = e^{i40^\circ}$、$c_2 = e^{i30^\circ}$、$c_k = 0.6\,e^{i25^\circ}$。
:::

::: {.proposition #prop-surviving-copy-blocks-reversal title="唯一未逆转幸存环境副本阻断相干时间反演定理" lean="D5/S3/ObserverMemory/JointCoherentReversal.surviving_copy_blocks_reversal"}
设 $\mathrm{Copy}$ 为有限副本指标集，$c_l(i, j)$ 为副本 $l$ 在矩阵元 $(i, j)$ 处的分支重叠因子，$\rho \in M_2(\mathbb{C})$，$k \in \mathrm{Copy}$ 为某一未逆转的幸存副本。若满足：

1. 对一切其余副本 $l \neq k$，重叠因子幺模：$\overline{c_l(i, j)}\, c_l(i, j) = 1$；
2. 幸存副本 $k$ 留有非平凡痕迹：$c_k(i, j) \neq 1$；
3. 初始相干元非零：$\rho_{ij} \neq 0$；

则即便对其余全部副本 $\mathrm{Copy}\setminus\{k\}$ 实施相干逆转信道 [`reverseChannelOn`](lean:D5/S3/ObserverMemory/JointCoherentReversal.reverseChannelOn)，第 $(i, j)$ 元仍严格不等于初值：

$$
\bigl(\Phi_{\mathrm{rev},\, \mathrm{Copy}\setminus\{k\}}(\Phi_{\mathrm{fwd}}(\rho))\bigr)_{ij} \neq \rho_{ij}.
$$
:::

::: proof
由 [`one_surviving_copy_composition_apply`](lean:D5/S3/ObserverMemory/JointCoherentReversal.one_surviving_copy_composition_apply)，其余全部副本 $l \neq k$ 的前后重叠因子共轭相消为 $1$，合成结果的第 $(i, j)$ 元恰好等于 $c_k(i, j)\,\rho_{ij}$。因 $\rho_{ij} \neq 0$ 且 $c_k(i, j) \neq 1$，在复数域 $\mathbb{C}$ 中 $c_k(i, j)\,\rho_{ij} \neq \rho_{ij}$。完整证明由 Lean 内核检查。
:::

在上述共轭重叠协议及记录不可访问的受限操作下，[@prop-surviving-copy-blocks-reversal] 给出局部不可恢复性：若有一份未逆转的记录副本满足命题条件，所选非零矩阵元不能复原。对于本章所讨论的先未读捏合、再丢弃旧信息并重置的记忆复用协议，阶段 A 产生的熵增与阶段 B 的热代价分别受 [@thm-entropy-production-coherence-deletion] 和 [@rem-landauer-thermodynamic-bridge-literature] 约束；可逆复制或反计算并不属于这个两阶段模型。

下面的影片把这几笔账按先后走一遍：先捏合、把熵记进系统，再复位、把账单付给热浴，最后看拷贝为什么不在这张账单上。

::: {.film src="landauer-ledger"}
**擦除的账单（2 分 30 秒）。** 一个量子比特写成 2×2 的表：青色的对角线是记录，品红的对角线外两格是相干，捏合把品红的两格撕掉（碎纸机只是比方）。$\lvert +\rangle$ 的四格都是 $\tfrac12$，撕掉之后熵从 $0$ 跳到 $\ln 2$，恰为捏合前后的相对熵。每步转 $60^\circ$ 再捏合，连做三步，对角元依次为 $\tfrac34$、$\tfrac58$、$\tfrac{9}{16}$，熵柱一块块叠上 $0.5623$、$0.0992$、$0.0238$（[@thm-entropy-production-coherence-deletion]）。复位账单 $\beta Q = -\Delta S + I + D$（这里的 $D$ 是热浴的相对熵）用 [@ex-one-qubit-reservoir-swap-erasure] 中 $p = \tfrac34$ 那一行：比特从 $\tfrac12 I$ 出发，一个热浴比特只能把它推到 $\operatorname{diag}(\tfrac34, \tfrac14)$，账单为 $0.1308 + 0 + 0.1438 = 0.2747$，青色的熵减之上叠着品红的 $D$，高出“地板”的一截就是多付的部分（[@cor-landauer-bound-saturation]）。把 $\lvert +\rangle$、$\lvert -\rangle$ 拷进空白记录，两张局部表格都只剩对角上的 $\tfrac12$，品红的 $\pm\tfrac12$ 挪到了联合表格的角上；把拷贝倒着做一遍，两者都回来了（[@thm-reduced-irreversibility-access-defect]）。捏合就是这样一次拷贝，只是记录够不着；按本章两阶段模型的记账口径，捏合与拷贝只记熵，热账单在复位时才付。室温下每比特约 $2.87 \times 10^{-21}$ 焦耳的热量下限是文献结果，见 [@rem-landauer-thermodynamic-bridge-literature]，真实芯片的耗散远大于此；片中数字都是屏幕上的计算。
:::

除了连续密度矩阵上的相对熵收缩与环境副本阻断之外，如果把每一次新记录的写入抽象为离散素数指数账本上的非负累加，同样会出现一条简洁的单向增长律。把仅在有限个素数处非零的自然数指数函数 $a : \mathbb{P} \to \mathbb{N}$ 视为一条素指数账本，其对应正整数为 $\prod_p p^{a(p)} \ge 1$，实值对数账本长度定义为

$$
\operatorname{length}(a) := \sum_{p \in \operatorname{supp}(a)} a(p)\,\ln p \in \mathbb{R}.
$$

例如从空账本 $a = 0$（长度 $0$、对应整数 $1$）出发，沿最小素数 $p = 2$ 连续写入两次单位增量 $\delta_2$，账本长度便依次升为 $\ln 2$ 与 $2\ln 2$（对应整数 $2$ 与 $4$）。只要增量 $u \neq 0$，账本长度必定严格增大。

::: {.theorem #thm-ledger-generation-arrow title="非零生成使账本长度严格增长" lean="D5/S1/Ledger/GenerationArrowOfTime.length_strictly_increases_under_generation"}
设 $a, u$ 为两条有限支撑的自然数素指数账本。若生成增量非零（$u \neq 0$），则

$$
\operatorname{length}(a + u) > \operatorname{length}(a).
$$
:::

::: proof
由有限和的逐点可加性，$\operatorname{length}(a + u) = \operatorname{length}(a) + \operatorname{length}(u)$。所有素数均满足 $p \ge 2$ 故 $\ln p > 0$，且 $u \neq 0$ 保证至少存在一个素数 $p_0$ 满足 $u(p_0) \ge 1$，因此 $\operatorname{length}(u) > 0$。完整证明由 Lean 内核检查。
:::

需明确 [@thm-ledger-generation-arrow] 的边界：自然数取值排除了负指数抵消，使任何非零非负生成链都不可能返回早先账本状态；但这是一条加法半群上的纯代数单调性定理，本身不等同于物理热力学第二定律或兰道尔热下界（后者取决于下文的热浴物理模型）。

::: {.remark #rem-landauer-thermodynamic-bridge-literature title="Landauer、可逆计算与有限吉布斯热浴应用"}
以下是支撑阶段 B 物理解释的核心文献（其有限吉布斯热浴矩阵推导已在 [@rem-density-matrix-balance-inputs-literature] 中接入既有矩阵声明；将浴能量增量解释为热量并取正温单位仍属阶段 B 的物理模型前提）：

1. **兰道尔擦除原理（R. Landauer, 1961）与贝内特逻辑可逆计算（C. H. Bennett, 1973, 1982）**：Rolf Landauer 在 *Irreversibility and heat generation in the computing process*（IBM J. Res. Dev. **5**, 183–191, 1961）中指出，逻辑不可逆的“多对一”非保单位重置操作（如 $\frac{1}{2}I_2 \mapsto \lvert 0\rangle\langle 0\rvert$）压缩寄存器信息熵，按热力学第二定律向温度为 $T$ 的环境排放至少 $\Delta Q \ge k_B T \ln 2$ 的热量；Charles H. Bennett（IBM J. Res. Dev. **17**, 525–532, 1973；Int. J. Theor. Phys. **21**, 905–940, 1982）进而证明，计算本身可通过幺正/双射门可逆完成（对应 [`unitaryConjugateState`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.unitaryConjugateState) 的等熵性），唯有擦除重置辅助寄存器时才必须支付兰道尔热代价，从而被广泛认为消解了麦克斯韦妖悖论。
2. **Reeb–Wolf 有限量子热浴精确兰道尔恒等式与不等式（D. Reeb & M. M. Wolf, 2014）**：在 *An improved Landauer principle with finite-size corrections*（New J. Phys. **16**, 103011, 2014，[arXiv:1306.4352v3](https://arxiv.org/abs/1306.4352v3)，DOI [10.1088/1367-2630/16/10/103011](https://doi.org/10.1088/1367-2630/16/10/103011)，定理 3）中，对初始直积态 $\rho_S \otimes \rho_E$（$\rho_E = e^{-\beta H_E}/Z_E$）与任意联合幺正演化，有
   $$
   \beta\Delta Q_{\mathrm{bath}} = \Delta S_S + I(S' : E') + D(\rho_E' \,\|\, \rho_E) \ge \Delta S_S,
   $$
   无需热力学极限即可导出 $\Delta Q_{\mathrm{bath}} \ge k_B T \Delta S_S$。需注意：纯态复位和取等均按理想极限理解，本模型不构造可达饱和协议，也不涵盖取等态分类、无限维热浴或零温极限。
:::

::: {.viz src="erasure-ledger" height="560"}
**擦除账本 · 完整实验室。** 按“操作”给一个比特记账：转动、捏合、理想复位、热浴比特复位、拷贝与撤回；左边的圆盘画态，右边两栏记系统的熵与付给环境的热。整数步上的熵与热由密度矩阵实算，两步之间的动画只是插值示意，不是中间那个态的熵。绿色框只给本章引用的冻结定理，阶段 B 的热量换算标为文献结果。
:::

## 8.4 第二部总结与过渡：当一个平面装不下三次正交分叉，向三维球面跃迁 {#sec-part2-summary-bridge}

至此，第二部《展翼·从线到面》的四章画卷已经全部展开。通过第五至第八章中经 Lean 4 内核逐一验证的形式化定理、引理、命题与推论，加上本书的手算与几何读法，我们彻底打通了二维有向面积的几何脉络：

- **第五章**拆穿了虚数单位 $i$ 的神秘伪装，从平衡幺正和 $S = A + B$ 出发严格导出反自伴相对复结构 $J := 2AB^*$ 的平方律 $J^2 = -I$（[@thm-balanced-sum-skew-adjoint]、[@lemma-skew-adjoint-unitary-square]、[@thm-relative-complex-structure-square]）与相位锁定实分解（[@prop-phase-locked-overlap]），并以圆的二重覆盖定理（[@thm-circle-double-cover-history-lift]）说明“转一整圈旋子变号”是拓扑事实，将全部单比特量子门还原为三维布洛赫球上的克利福德旋子 $R(\theta) = \cos(\theta/2) - \vv{B}\sin(\theta/2)$；
- **第六章**用几何积 $\vv{A}\vv{B} = \vv{A}\cdot\vv{B} + \vv{A}\wedge\vv{B}$ 终结了波粒二象性的百年割裂，以拉格朗日—格拉姆恒等式（[@thm-lagrange-gram-identity]）、罗伯逊—薛定谔四项守恒律（[@thm-robertson-schrodinger]）及其混合态不等式（[@thm-mixed-state-robertson]）、纯态记录互补圆 $D^2 + V^2 = 1$（[@thm-record-coherence-complementarity]）与捏合勾股分解（[@thm-pinching-pythagorean]）将教科书五大公设熔铸为一炉，并配以实时交互实验室 `ORTHO//QUBIT`；
- **第七章**揭示了“线是经典时间，面积是量子时间”的时间二象性，证明单参数幺正群（有界生成元情形）满足哈密顿量自伴性、指数生成律与无穷小导数方程（[@thm-calibrated-unitary-group]），投影概率流由对易子面积驱动（[@prop-projection-probability-flow]），翻越 $90^\circ$ 正交墙受富比尼—施图迪速度极限约束（[@thm-fubini-study-record-time]），频闪监测下首次返回概率与留存概率逐步守恒（[@prop-monitored-return-conservation]），并给出高频投影抽检的芝诺效应以及作为标量自由能记账判据的临界逆温阈值（[@thm-decoherence-freeze-critical]）；
- **第八章**算清了将二维面积压扁成一维线的信息与热力学账单，证明相互无偏捏合的相对熵与熵增恒为 $\ln d - S(\rho)$（[@thm-dual-account-full]），量子信道下相对熵单调不增（[@thm-channel-data-processing]），计算基捏合的单步与累积熵产生恒等于相干擦除相对熵（[@thm-entropy-production-coherence-deletion]），由热浴平衡与幺正平衡推出热量—熵—信息恒等式及兰道尔下界的取等判据（[@prop-landauer-identity-from-balances]、[@cor-landauer-bound-saturation]），局部不可逆源于环境记录访问缺陷（[@thm-reduced-irreversibility-access-defect]），在共轭重叠逆转模型中，漏掉唯一一份未逆转的环境副本即阻断相干时间反演（[@prop-surviving-copy-blocks-reversal]），并在非负素指数账本上确立了非零生成步的对数长度严格增长律（[@thm-ledger-generation-arrow]）。

现在，站在第二部与第三部的交界处，请思考下一个必将到来的维度跃迁：**如果宇宙里真的只有一张二维平面 $\operatorname{span}\{\vv{e}_1, \vv{e}_2\}$，那么从基准轴 $\vv{e}_1$ 出发转过一次 $90^\circ$ 到达正交轴 $\vv{e}_2$ 之后，你还能找到同时与 $\vv{e}_1$ 和 $\vv{e}_2$ 都成 $90^\circ$ 正交的第三根方向吗？**

装不下了！在一张二维平面里，正交一次就已经把维度用光了；要想“正交两次”，实现作者所说的：

> *“这核心是各向同性如何从正交关系到达另外一个点,一个是正交一次,一个是正交两次,因为三元两两正交”*

我们就必须跳出单一平面，让三张两两垂直咬合的二向量平面合拢成一颗完整的**三维单位球面 $S^2$**！在接下来的**第三部《合拢·从面到球》**中，我们将看到三元正交（$X, Y, Z$）如何仅凭“正交一次、正交两次”两步寻址踏遍整颗球面，贝里几何相位如何丈量球面立体角曲率，以及高维球面的赤道测度集中如何决定变分量子算法的命运！

::: {.figure src="ch08-third-direction"}
**一个平面只装得下一次正交，第二次正交必须离开平面。** 圆盘是 $\vv{e}_1$、$\vv{e}_2$ 张成的平面：青色的弧从 $\vv{e}_1$ 转到 $\vv{e}_2$，是正交一次，仍在盘里；与两者都垂直的只剩品红的 $\vv{e}_3$，品红的弧从 $\vv{e}_2$ 转到 $\vv{e}_3$，是正交两次，离开了平面，三根轴合拢成一颗球。
:::
