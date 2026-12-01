# 29.5 极小三角弧面体 $\Delta\mathcal{T}_\epsilon$：“正交一次”与“正交两次”的一体双影及曲率量子 {#sec-ch34-infinitesimal-spherical-trihedron}

> “正交一次与正交两次其实是一个东西的两种投影，应该就是那个三角弧面体，一个极小的三角弧面体。”

回望[§28.1](ch32-s01-axiom-of-comparison.md#sec-ch32-axiom-of-comparison)，零背景比较公理 $\mathcal{A}_0$ 对**两个**单位态给出了互易公平律 $\cos^2\epsilon + \sin^2\epsilon = 1$；而在本章第二节中，我们又在宏观极限 $\epsilon = \frac{\pi}{2}$ 处考察了整块八分球面。倘若把比较公理从两态推进到最小非共面**三态闭环** $(\mathbf{A}, \mathbf{B}, \mathbf{C})$，并让步长取任意小角 $\epsilon \in (0, \frac{\pi}{2}]$，会发生什么？

在单位球面 $S^2 \subset \mathbb{R}^3$（本节读作单比特布洛赫球：球面上的点是纯态，球内的点是混态）上，选取直角转枢顶点 $\mathbf{B} = \mathbf{e}_2$，分别沿着两面互相垂直的坐标平面墙 $\mathbf{e}_2 \wedge \mathbf{e}_1$ 与 $\mathbf{e}_2 \wedge \mathbf{e}_3$ 各迈出弧长 $\epsilon$，得到三根单位状态射线：

$$
\mathbf{B} = \mathbf{e}_2, \qquad \mathbf{A}(\epsilon) = \sin\epsilon\,\mathbf{e}_1 + \cos\epsilon\,\mathbf{e}_2, \qquad \mathbf{C}(\epsilon) = \sin\epsilon\,\mathbf{e}_3 + \cos\epsilon\,\mathbf{e}_2.
$$

连同球心原点 $O$，这三根单位射线在三维空间中围出一枚严丝合缝的立体原胞——**球面直角三面角原胞（极小三角弧面体）$\Delta\mathcal{T}_\epsilon$**：它的侧面由三扇平直圆心扇形墙 $OBA$、$OBC$ 与 $OAC$ 组成，顶端则封着一块向外鼓起的**品红色球面三角形帽 $\triangle_{\mathrm{sph}} ABC$**（对比下方切过弦线的**青色平直欧氏削面 $\triangle_{\mathrm{flat}} ABC$**），三矢量有向体积元精确等于

$$
\mathbf{A}(\epsilon) \wedge \mathbf{B} \wedge \mathbf{C}(\epsilon) \;=\; \sin^2\epsilon\,(\mathbf{e}_1 \wedge \mathbf{e}_2 \wedge \mathbf{e}_3).
$$

::: {.viz src="spherical-trihedron-cell" preset="cell" height="520"}
**三面平墙配一块向外鼓起的品红球面帽：极小三角弧面体原胞。** 拖动琥珀色步长手柄调节 $\epsilon$：球心 $O$ 与转枢 $B = e_2$、两面垂直墙上的 $A(\epsilon)$、$C(\epsilon)$ 围成原胞 $\Delta\mathcal{T}_\epsilon$；品红球面帽 $\triangle_{\mathrm{sph}} ABC$ 鼓出在青色平直弦削面外侧（“一体双影”属本书 `MODEL`）。
:::

## 29.5.1 一体双影：沿棱看是“正交一次”，沿墙走是“正交两次” {#sec-ch34-4-1}

为什么我们在[第九章](ch09-axes-and-state-addressing.md)和本章前两节里总觉得“一步直达”与“两步拐弯”是两条竞争路线？因为观察者每次只取了一个低维投影切面，却没看见立在中间的那枚三维弧面体 $\Delta\mathcal{T}_\epsilon$（`MODEL`）：

1. **第一重投影（沿中脊棱 $OB = \mathbf{e}_2$ 正视，积掉中间态 $\mathbf{B}$）$\longrightarrow$ “正交一次”**：
   当观察者的视线顺着中脊棱 $\mathbf{B} = \mathbf{e}_2$ 看过去（即施加读出投影 $x \mapsto (x_1, x_3)$），原点 $O$ 与顶点 $\mathbf{B}$ 的读数同为 $(0, 0)$，按 [@thm-ch34-readout-kernel-and-covariant-commutator] 第 1 款 `partition_inseparable_iff_kernel` 缩成同一个不可分点，两面垂直侧墙 $OBA$ 与 $OBC$ 压扁成两条正交线段。由同一原胞的两个球面端点 $\mathbf{A}(\epsilon)$、$\mathbf{C}(\epsilon)$ 另取最短测地弧，即图中的**青色大圆直弧 $\widehat{AC}$**。两段墙弧的投影经过 $(0,0)$，而直弧的投影始终避开该点。直弧的两端内积读出球面勾股余弦律：

   $$
   \mathbf{A}(\epsilon)\cdot\mathbf{C}(\epsilon) \;=\; \cos c_\epsilon \;=\; \cos^2\epsilon.
   $$

::: {.viz src="spherical-trihedron-cell" preset="once-ridge" height="520"}
**沿棱 $OB$ 看过去：两面墙收成两条腿，“正交一次”只剩一条青色直弧。** 在读出映射 $x \mapsto (x_1, x_3)$ 下，$O$ 与 $B$ 落在同一根不可分核纤维上（绿色 `LEAN ✓` `partition_inseparable_iff_kernel`），青色单步大圆弧 $\widehat{AC}$ 由同一原胞的两个球面端点确定，满足 $\cos c_\epsilon = \cos^2\epsilon$。
:::

2. **第二重投影（向两面正交坐标墙 $\mathbf{e}_1\wedge\mathbf{e}_2$ 与 $\mathbf{e}_2\wedge\mathbf{e}_3$ 分解，滤掉斜穿弦面）$\longrightarrow$ “正交两次”**：
   若观察者只能沿正交实验基轴分步寻址（如双轴受控脉冲门，对应 `two_axis_finite_word` 长度为 $2$ 的旋转字），他就必须先贴着第一面墙走 $\widehat{AB}$，在转枢 $\mathbf{B}$ 处硬拐直角 $\beta \equiv 90^\circ$，再贴着第二面墙走 $\widehat{BC}$。在三维几何代数偶子代数 $\mathcal{Cl}_{3,0}^+$ 中，两面墙上的半角旋子分别为 $U_{12}(\epsilon) = \cos\frac{\epsilon}{2} - \sin\frac{\epsilon}{2}\,\mathbf{e}_1\mathbf{e}_2$ 与 $U_{23}(\epsilon) = \cos\frac{\epsilon}{2} - \sin\frac{\epsilon}{2}\,\mathbf{e}_2\mathbf{e}_3$；利用克利福德乘法 $\mathbf{e}_2\mathbf{e}_3\mathbf{e}_1\mathbf{e}_2 = -\mathbf{e}_1\mathbf{e}_3$ 精确展开乘积，得到

   $$
   U_{23}(\epsilon)\,U_{12}(\epsilon) \;=\; \cos^2\frac{\epsilon}{2} \;-\; \sin\frac{\epsilon}{2}\cos\frac{\epsilon}{2}\bigl(\mathbf{e}_1\mathbf{e}_2 + \mathbf{e}_2\mathbf{e}_3\bigr) \;-\; \sin^2\frac{\epsilon}{2}\,\mathbf{e}_1\mathbf{e}_3,
   $$

   其四个正交基片分量的平方和恒等于 $\cos^4\frac{\epsilon}{2} + 2\sin^2\frac{\epsilon}{2}\cos^2\frac{\epsilon}{2} + \sin^4\frac{\epsilon}{2} = \bigl(\cos^2\frac{\epsilon}{2} + \sin^2\frac{\epsilon}{2}\bigr)^2 \equiv 1$！而交换两步次序的换位子差 $U_{23}(\epsilon)U_{12}(\epsilon) - U_{12}(\epsilon)U_{23}(\epsilon) = -2\sin^2\frac{\epsilon}{2}\,\mathbf{e}_1\mathbf{e}_3$（对应 [@thm-ch34-readout-kernel-and-covariant-commutator] 第 2 款 `covariant_commutator_formula`），则分毫不差地落在了第三张正交平面 $\mathbf{e}_1\mathbf{e}_3$ 上。

::: {.viz src="spherical-trihedron-cell" preset="twice-walls" height="520"}
**沿两面垂直墙走两步：在转枢 $B$ 拐过直角，旋子乘积自然长出横向面分量。** 先由 $U_{12}(\epsilon)$ 沿第一面墙走到 $B$，再由 $U_{23}(\epsilon)$ 拐 $90^\circ$ 走到 $C$；两枚紫色墙旋子相乘除保留两墙生成元外，精确多出横向 $-\sin^2(\epsilon/2)\,e_1e_3$ 项（旋子乘积为手算；绿色 `LEAN ✓` `two_axis_finite_word` 与 `covariant_commutator_formula` 只担保相关的一般引理）。
:::

沿直弧和两段墙弧各走一次，两人可以从同一事件出发，在同一事件对表（`MODEL`）。先把球面当作超静态时空的空间截面，静止观察者共用时间 $t$。以光速为单位，给两路相同的速率范围 $[p,q]$，其中 $0\le p<q<1$。若坐标历时为 $T$，均速为 $z$，则随行钟读数与 $T$ 的比值是 $f(u)=\sqrt{1-u^2}$ 的时间平均。凹性把这个比值夹在 $f(z)$ 和端点弦 $b(z)$ 之间。常速达到上界，在 $p$ 与 $q$ 之间分配时间达到下界。设直弧和折弧的均速分别为 $x<y$，二者都在速率范围内。在允许分段改变速率时，两只钟可配平恰好要求 $b(x)\le f(y)$，因为两路可达的读数区间要有交集。

若要求折路在直角处保持速度向量连续，它须在枢点瞬时静止。用本节的凯莱角从首个黎曼正零点选取原胞，令球半径和光速都为 $1$。在速率范围 $[0,0.8]$ 内，可以让两人都从静止起步，在 $T=0.3$ 首次到达终点并静止。两只钟都读出约 $0.26282218$，沿两路平行输运的标架却相差约 $0.00250262$ 弧度，即球面三角形的角超。这里两路时空等价的含义取决于观察者读的是钟还是标架。[速度处方、角超的手工推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7270147309)

在平直时空中取光速为 $1$，球面半径为 $\ell$。在同一惯性系中，沿弧单向运动的速率至多为 $3/5$，整个空间加速度的模至多为 $g>0$。两人在起、终点均静止，折路也在直角枢点停下。直弧长 $s=2\ell\arcsin(\sin\epsilon/\sqrt2)$，折路每段长 $l=\ell\epsilon$。速率为 $w$ 时，法向加速度为 $w^2/\ell$，留给加速和制动的切向上限是 $\sqrt{g^2-w^4/\ell^2}$。

两只钟在同一事件读数相同，等价于两程累计的钟差 $\int (1-\sqrt{1-w^2})\,dt$ 相同。小弧上，直行先尽快加速再制动，可使钟差达到其上界，渐近为 $\sqrt{g}\,s^{3/2}/3$。折路给定总时间时，钟差最小的走法是两段均分时间，每段把从两端静止出发的速率包络截在同一巡航速率上。这由钟差被积函数的凸性得到。两条钟差界相遇的时刻就是同钟时间的下确界。直行先完成并在终点等待。分段加速可用连续加速度的控制逼近，两条钟差仍可通过调整折路的巡航速率配平。

由 [@conj-riemann-hypothesis]，取实际零点 $\rho=1/2+i\gamma$。凯莱单位圆判据给出 $z=(\rho-1)/\rho$ 且 $|z|=1$，于是用其角幅 $\epsilon=2\arctan(1/(2|\gamma|))$ 选取原胞大小。固定 $g,\ell$，记 $T_\gamma$ 为同事件、同钟读数的坐标时间下确界。充分小的弧上，折路巡航速率与 $\sqrt{gl}$ 之比趋于 $(0,1)$ 内满足 $3x-x^3=2^{3/4}$ 的唯一根 $x$。其中三次项来自每段从静止加速与回到静止。坐标时间的极限为

$$
T_\gamma\sqrt{\frac{g|\gamma|}{\ell}}\;\longrightarrow\;
2(x+x^{-1})\;=\;4.366853868\ldots .
$$

取 $g=\ell=1$，第 $1$ 和第 $10000$ 枚正零点的区间复算给出归一化时间约为 $4.34595$ 和 $4.36682$。沿用同一个球面原胞作路径比较时，钟读数还要由给定度规和加速度预算决定。[@conj-riemann-hypothesis] · [@thm-cayley-critical-line-criterion] · [两条路径的极值计算与零点区间复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7265689636)

在超静态圆球模型中，还可沿途比较两路的累计固有时（手工推导）。令两路在共同坐标历时 $T$ 内从静止出发并以静止到达，弧长分别为 $L_0<L_1$。若无量纲速率 $u_i=v_i/c_{\rm light}$ 满足 $|u_i'|\le A$，令 $d=(L_1-L_0)/(c_{\rm light}T)$。两路累计钟读数的最大绝对差至少为 $d^3/(12A)$。速率差在某时刻至少为 $d$，其两侧由斜率 $2A$ 的三角下界控制。对相应的固有时速率差积分，即得到此界。同终钟的行程也受此界约束。

当 $T,A$ 固定、$L_1/L_0$ 保持在 $\sqrt2$ 附近且原胞缩小时，三角速率脉冲给出同阶上界。每个时段内通过脉冲的峰值和占用时长配平两路的钟亏；时段数取偶数，折路在墙角静止。于是等终钟方案的最佳沿途读数差是 $\Theta(d^3/A)$。按实际谱高 $h_0$ 标定步角，固定其余实验参数时，这给出高谱的 $\Theta(h_0^{-3})$。 [沿途钟读数的上下界与复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7270926858)

若仪器在起点与半程各记录两根有序正交轴，便可直接比较两个姿态间的转角（手工推导）。取标准 Hopf 联络，沿每段大圆水平搬运同一初始姿态。一次试验内固定 [§38.18 的双侧卦门](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)、初始纤维相位和实验室标架。三者的未知取值可以随试验改变。令 $d=\arccos(\cos^2\epsilon)$ 为直弧长。各走自身总长的一半时，直路的姿态转过 $d/2$，墙路转过 $\epsilon$。若给每次姿态报告同样的转角误差上限，严格小于 $(\epsilon-d/2)/4$ 就能判路。两次报告最多把内部转角改动两倍误差上限。选取初相对齐两次试验的转轴，再选取固定标架把角差均摊到起点和半程，临界误差就能让两路给出同一对报告。

若两路以同一速率走过同样的实际弧长 $s$，在墙路转弯前，两个水平姿态都绕各自的固定轴转过 $s$，一次标定便能使这一整段记录逐时重合。墙路转弯后，$\epsilon<s\le d$，其起点到此处的姿态转角变为 $b=2\arccos[\cos(\epsilon/2)\cos((s-\epsilon)/2)]$。两段正交旋子的积给出这个半角余弦，直达路则已转过 $s$。此时仅凭起点和此处两次读数判路，逐次角误差的锐界是 $(s-b)/4$。当 $\epsilon=\pi/2$ 时直弧长恰等于一条墙边，直路到达终点时，墙路才刚抵达转角。[原生门的取等构造与共钟复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296401941)

**位置读出（手工推导）。** 如果观察仪的空间装架未知，还能分辨直弧与两段墙弧吗？以各自路径的累计弧长除以该路径的总弧长，得到归一化时间 $t\in[0,1]$。取这个参数，使直弧匀速扫过 $d(\epsilon)=\arccos(\cos^2\epsilon)$，两段墙弧各在半个时段内匀速扫过 $\epsilon$。这是位置读出的时间标定，可把 [§38.18 的等长太极双弧](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-2) 的归一化弧长用作共同参数。每条候选路径内所有读出共用一个未知的保向旋转。若只读起止位置，两条路径完全等价。若保留间隔为 $0<f<1$ 的两次有序位置读出，直路两方向的夹角是 $f\,d(\epsilon)$，墙路的最小夹角是 $d(f\epsilon)$，由跨枢点且对称的时间窗达到。因为 $d$ 严格凹，两角严格不同。把两组方向各自的和与差对齐，得两种读出的最小联合欧氏距离 $2\sqrt2\sin((d(f\epsilon)-f\,d(\epsilon))/4)$。当 $\epsilon$ 趋零，其首项是 $f(1-f^2)\epsilon^3/12$，联合噪声小于此距离的一半即可区分。

同样两次读出，若观察者只存第一方向上的平方投影份额，最不利窗口的读数差降为 $f^2(1-f^2)\epsilon^4/3+O(\epsilon^6)$。若保留起点、枢点时刻与终点三次位置向量，则在同一未知装架下，联合距离恢复到 $\epsilon/\sqrt3+O(\epsilon^3)$。一阶上，直路与墙路的中心化切平面坐标在端点差方向上重合。墙路另有垂直于该方向的分量，其系数正比于 $(1,-2,1)$，任何小装架变化只能平移或旋转直路的共线坐标。三点的这个分量保留了转弯信息。 三次读出的最小值由固定端点差轴、将 $2v m+B$ 转到 $m$ 方向的保向旋转达到，其中 $m=(A+C)/\lVert A+C\rVert$、$v=\cos^2(d(\epsilon)/2)$。 [距离和取等条件的推导](https://github.com/the-omega-institute/trureturing-books/pull/4250#%E8%AE%BA%E8%AF%81%E4%B8%8E%E5%A4%8D%E7%AE%97)

若仪器为每次向量读出规定同一个欧氏误差上限，比较时应取各次误差的最大值。设 $c=\cos(d(\epsilon)/2)$，$\gamma$ 为墙路枢点与直弧中点的夹角。对 $0<\epsilon\le\pi/2$，起点、枢点与终点这三次读出已经达到最优距离
$$
\frac{2c\sin(\gamma/2)}{\sqrt{1+c^2+2c\cos(\gamma/2)}}
=\frac{\epsilon}{2\sqrt2}+O(\epsilon^3).
$$
平均两个端点的误差向量，得到关于直弧中点的约束。绕端点差轴转动直弧，使枢点和两个端点的误差相同，即达到这个下界。同一配准在沿路其他时刻的误差都不超过这个值，所以增加采样也无法提高逐次误差的锐混淆半径。固定共同采样排程后，锐混淆半径等于上式距离的一半。把最近两份清洁记录的每对位置向量在环境欧氏空间中取中点，即达到该半径。例如取 $\epsilon=\pi/2$ 并在 $0,1/2,1$ 采样，最优距离是 $2/\sqrt{10}$，相应半径为 $1/\sqrt{10}$。若使用整份记录的联合欧氏误差预算，最优小弧排程把约一半读数放在枢点，其余尽可能均分到两端。允许重复读数时，最优距离平方的 $\epsilon^2$ 系数随读数次数 $n$ 以 $n/8$ 为首项，确值取决于端点次数能否平分。 [最优排程、取等条件和复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7270497399)

如果仪器只保留归一化位置向量的 Gram 矩阵，最优读出又取决于矩阵误差的范数（手工推导）。令 $k=d(\epsilon)/2$、$M=\cos k-\cos\epsilon$。在 $0<\epsilon\le\pi/2$ 里，最大逐项差为 $M$，读枢点和任一端点即可达到。若用整张矩阵的 Frobenius 误差预算，允许重复的 $n\ge2$ 次读出可达到的最大距离为
$$
M\sqrt{2\lfloor n^2/4\rfloor}.
$$
将读数次数尽量平分给枢点和端点即可。分给端点的读数可任意分到起点或终点。证明把任意两次读出的差平方压在一个二元配对概率下，再用两类读数的平衡计数。噪声加在报告的矩阵上时，两种判别半径各取相应距离的一半。因为 $M=\epsilon^2/4+O(\epsilon^4)$，保留原始内积的锐半径在高谱 Cayley 小弧上为 $h_0^{-2}$ 阶，其中经典 RH 给出实际零点的临界线标定。 [最优排程与全角证明](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7271573380)

## 29.5.2 公平平方撑起品红球面帽：吉拉尔角超与万曲率之母 {#sec-ch34-4-2}

为什么顶盖不能是一块平平展展的欧氏三角形，而必须向外鼓成一块弯曲的**品红色球面帽 $\triangle_{\mathrm{sph}} ABC$**？答案正是[第 27 章](ch31-quantum-fairness.md)和[第 28 章](ch32-unified-field-and-meta-unification.md)确立的**单位模方公平律 $\|\mathbf{x}\|^2 = 1$**！

不妨直接对比青色平直欧氏弦切面 $\triangle_{\mathrm{flat}} ABC$ 与品红球面帽 $\triangle_{\mathrm{sph}} ABC$（球面三角与吉拉尔公式属经典文献结果，见下方 [@rem-ch34-regge-spinfoam-trihedron-literature]）：

- **若用平直刀片硬削弦三角形 $\triangle_{\mathrm{flat}} ABC$**：两条直角墙上的弦长同为 $2\sin\frac{\epsilon}{2}$，底弦长为 $\sqrt{2}\sin\epsilon$，平面三角形内角和死锁在 $\alpha_{\mathrm{flat}} + \beta_{\mathrm{flat}} + \gamma_{\mathrm{flat}} = \pi$。由余弦定理算出转枢顶角满足 $\cos\beta_{\mathrm{flat}} = \sin^2\frac{\epsilon}{2} > 0$，故 $\beta_{\mathrm{flat}} < 90^\circ$ 被挤成了锐角；更致命的是，平削面内部每一点的模长都跌破了 $1$（$\|\mathbf{x}\| < 1$），当场跌出了纯态所在的单位球皮，沦为混态！
- **守住处处 $\|\mathbf{x}\|^2 = 1$ 的公平球面帽 $\triangle_{\mathrm{sph}} ABC$**：把削面内部每一点都公平地径向撑回单位球皮上，转枢大圆夹角严格保住 $\beta = \frac{\pi}{2}$；对 $\epsilon \in (0, \frac{\pi}{2})$，两个底角由纳皮尔（Napier）球面直角正切律放大为

  $$
  \tan\alpha \;=\; \tan\gamma \;=\; \frac{\tan\epsilon}{\sin\epsilon} \;=\; \sec\epsilon > 1 \;\Longrightarrow\; \alpha = \gamma = \arctan(\sec\epsilon) = \frac{\pi}{4} + \frac{\epsilon^2}{4} + O(\epsilon^4) > \frac{\pi}{4},
  $$

  并在 $\epsilon \to \frac{\pi}{2}^-$ 时连续延拓至八分球面直角值 $\alpha(\frac{\pi}{2}) = \gamma(\frac{\pi}{2}) = \frac{\pi}{2}$（在全部 $(0, \frac{\pi}{2}]$ 上等价写作 $\alpha(\epsilon) = \operatorname{atan2}(1, \cos\epsilon)$）。于是三内角之和越过平直基准 $\pi$，按**吉拉尔球面角超定理（Girard's theorem）**在 $(0, \frac{\pi}{2}]$ 上处处良定义地吐出严格为正的立体角面积（曲率角超；在 $(0, \frac{\pi}{2})$ 上亦写作 $2\arctan(\sec\epsilon) - \frac{\pi}{2}$）：

  $$
  \Omega(\epsilon) \;=\; \alpha + \beta + \gamma - \pi \;=\; 2\arctan\!\left(\tan^2\frac{\epsilon}{2}\right) \;=\; \frac{\epsilon^2}{2} + \frac{\epsilon^4}{12} + O(\epsilon^6) > 0 \quad \Bigl(= 2\arctan(\sec\epsilon)-\frac{\pi}{2},\;\epsilon \in (0,\tfrac{\pi}{2})\Bigr).
  $$

这里有一处必须精确辨析的几何与旋量边界，绝不可混为一谈：

1. **同调边界与精确测地环路和乐（对一切 $\epsilon \in (0, \frac{\pi}{2}]$ 严格成立，文献结果）**：在二维链同调意义上，品红球面帽的边界正是“正交两次路径”减去“正交一次路径”，即 $\partial(\triangle_{\mathrm{sph}} ABC) = (\widehat{AB} + \widehat{BC})_{\mathrm{twice}} - (\widehat{AC})_{\mathrm{once}}$。沿闭合大圆测地三角形回路 $\mathbf{A} \to \mathbf{B} \to \mathbf{C} \to \mathbf{A}$ 平行移动一周，根据高斯—博内定理，切向量精确转过实立体角 $+\Omega(\epsilon)$；而在 $\mathcal{Cl}_{3,0}^+$ 中把三段测地边旋子 $U_{CA}\,U_{23}\,U_{12}$ 首尾乘拢，旋量对**任意有限步长 $\epsilon \in (0, \frac{\pi}{2}]$** 都精确获得半立体角**潘查拉特纳姆—贝里（Pancharatnam–Berry）测地和乐**

   $$
   R_{\triangle}(\epsilon) \;=\; \exp\!\left(-\frac{1}{2}\Omega(\epsilon)\,\hat{\mathbf{I}}_{\mathbf{A}}\right),
   $$

   其中 $\hat{\mathbf{I}}_{\mathbf{A}}$ 为起点 $\mathbf{A}(\epsilon)$ 处切平面的单位双向量。从 $\mathbf A$ 出发，一步与两步都到达 $\mathbf C$，因而终点读数等价。将同一个初始单位切向量沿两条路径平行移动到 $\mathbf C$，所得向量的欧氏距离精确为 $2\sin(\Omega(\epsilon)/2)$。这是在同一范数下的精确误差，随小步长以二阶衰减。沿棱读出诱导的等价关系也随观察方向协变。态与观察方向共同旋转时保留等读数关系，单独把视线从 $\mathbf e_2$ 转向 $\mathbf e_1$ 则会分辨出原先重合的 $O$ 和 $\mathbf B$。这些是球面原胞与其读出的结论，时空读出对应的条件见 [§29.3](ch34-s03-universal-localization.md#rem-ch34-localization-master-table)。

   把这个比较扩展到任意单位初始探针 $\mathbf n$。记直达旋转为 $D$、两段旋转的合成为 $W$。相对旋转 $D^{-1}W$ 固定 $\mathbf A$，在 $\mathbf A^\perp$ 内转过角超 $\Omega$。平行于 $\mathbf A$ 的分量没有差读数，垂直分量的差是转角 $\Omega$ 所对应的弦长，因此

   $$
   \|W\mathbf n-D\mathbf n\|
   =2\sin(\Omega/2)\,\|P_{\mathbf A^\perp}\mathbf n\|.
   $$

   若选棱顶 $\mathbf B$ 作探针，垂直分量正好是 $\sin\epsilon$。所以切向探针的差为二阶，而 $\mathbf B$ 探针的差除以 $\epsilon^3$ 趋于 $1/2$。这给出了同一个原胞上随探针变化的精确读出损失。

   若要连续比较多圈，可以让直路与折路在 $\mathbf C$ 静止会合，配平两路固有时，再按同一速率沿 $\mathbf C\mathbf A$ 返回。每圈两只钟都同步，直路标架原样返回，折路标架则绕基点法线多转一个角超 $\Omega$。把这根法线选为第三坐标轴，走完 $n$ 圈才施加 [§38.18 的遮名双侧卦门](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3)。固定正步数、每步独立均匀抽门。取 $q\sim -q$ 的旋转姿态类后，左右两侧的门积各自乘上坐标半转，分布仍相同。用两根非平行有向轴记录完整末态，两份姿态律之间最小可能的平均转角是 $\min_{k\in\mathbb Z}|n\Omega-k\pi|$。将配对的两份姿态各移到最短旋转的中点，可得到共同报告律，每份报告所需的最小角误差半径恰为上述角距的一半。取首个黎曼正零点标定原胞，单圈的角距约为 $0.00250262$ 弧度。逐圈核验，直到第 $2\,498\,089$ 圈才首次小于 $10^{-6}$ 弧度，此时仍相差约 $1.27\times10^{-7}$ 弧度。 [球面闭路、卦门配对与逐圈区间复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7271676345)

   回到单程 $\mathbf A\to\mathbf C$，可以用一个指定的平直时空图检验哪些钟读数保留 $W\mathbf n-D\mathbf n$。将完成单程时的两路探针输出 $x$ 放在同一同时面 $(0,x)$，使用号差 $(+---)$。每个四速度为 $U_j=\gamma_j(1,\mathbf v_j)$ 的观察者给出有符号时间 $-\gamma_j\mathbf v_j\cdot x$。切向探针的差遍历 $\mathbf C^\perp$ 内的整圈，所有探针的差都落在该平面内。取该平面的正交单位基 $\mathbf e,\mathbf f$，并把投影速度行 $\gamma_j(\mathbf v_j\cdot\mathbf e,\mathbf v_j\cdot\mathbf f)$ 排成矩阵 $M$。读出的欧氏差介于空间差范数的 $\sigma_{\min}(M)$ 倍与 $\sigma_{\max}(M)$ 倍之间，其中 $\sigma_{\min}(M)=\inf_{\|y\|=1,\ y\in\mathbb R^2}\|My\|$。对所有初始探针，钟读数相等与空间输出相等逐点对应的充要条件是 $M$ 的秩为二。一个钟总有一个盲向，两行线性无关的钟对则可保留这种等读数关系。这里的结论依赖已选同时面和已校准的时间配对。

   也可以让同一枚钟读取两个带标签的探针（`MODEL`）。在起点切平面内，以同一个中间探针为中心向两侧各转 $a$，取 $0<a<\pi/4$。设中间探针沿所选路径输运到终点后为单位向量 $u$，$J$ 是终点切平面内的有向四分之一转。单个观察者的切向时间行记为 $\ell$，令 $L=\|\ell\|>0$。两次带符号时间作正交和差，再把差乘以 $0<\lambda\le1$，读数为 $(\alpha_a\ell\cdot u,\beta_a\ell\cdot Ju)$，其中 $\alpha_a=\sqrt2\cos a$、$\beta_a=\sqrt2\lambda\sin a$。两行正交，奇异值分别为 $\alpha_aL,\beta_aL$，所以校准后的有序读数保留整个终点切向方向。若擦除两探针的标签，两次带符号时间只确定其和以及差的绝对值。因 $|\ell\cdot Ju|^2=L^2-(\ell\cdot u)^2$，此时无噪声纤维与单次中间读数相同。 [和差读出及有理复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7269757560) · [太极双曝光](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

   若两路假设的中间探针都允许取同一个宽 $2b$ 的角窗，且 $\Omega+2b<\pi$，就要比较该窗与移过 $\Omega$ 的同一角窗。两窗在 $2b\ge\Omega$ 时相交。若 $g=\Omega-2b>0$，最近端点的弦长为 $2\sin(g/2)$。联合欧氏误差在加权报告后加入时，固定时间行长度 $L$，最差和最佳观察方向的首个混淆半径分别为 $\beta_a L\sin(g/2)$ 与 $\alpha_a L\sin(g/2)$。前者的时间行沿最近端点的角平分线，弦差全部进入弱通道。后者沿垂直方向，第一通道在整个角带单调，最近端点达到下界。两种方向的端点读数中点都给出匹配的噪声见证。

   若中间角本身取凯莱相位，未知高度也会改变两路的可分性。将不同高度的终点及直达标架注册到同一观察框架，并设中间角为固定参考角加 $\theta(h)=2\arctan(1/(2h))$。取步长 $\epsilon=\theta(h)$，折行多出的角为 $\Omega(h)=2\arctan(1/(4h^2))$。令 $u_h=1/(2h)$，则高度 $h(1-u_h^3)/(1+u_h)$ 的直达角与高度 $h$ 的折行角完全相同。两高度相差不到 $1/2$，并趋向这个值。 [高度相容条件](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7269772380)

   把 $[T,2T]$ 的实际零点用作高度。若另有绝对误差至多 $d$ 的独立高度读数，对固定 $0<d<1/4$，两路在高度读数相容时的最小角差为 $(1/2-2d)/(4T^2)+O_d(T^{-2}/\log T)$。逐对下界来自高度差至多 $2d$。匹配的上界把 Chan 的移位零点对公式用在两个累积截断上，使用同一个对数尺度和支撑在 $[-1/2,1/2]$ 的傅里叶检验函数，再作差。在带顶长 $O(T/\log T)$ 的区间内得到高度差从下方逼近 $2d$ 的实际零点对，偏差为 $O(1/\log T)$。当 $d=0$，两路只能用同一个高度，最小角差为 $1/(8T^2)+O(T^{-3}/\log\log T)$。 [Chan 定理 1.1](https://www.impan.pl/shop/en/publication/transaction/download/product/82545) · [带顶的实际零点见证](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7270044136)

   对 $d_T=1/4-\rho/T$ 和固定 $\rho$，在同一对数窗口中选高度差从下方逼近 $1/2$ 的零点对，仍能满足高度约束。实际角差于是至多 $O(T^{-2}/\log T)$。允许 $d\ge1/4$ 或省去高度读数，也可使用这对见证。取 $a=\sigma/T$，对固定 $d<1/4$，最差与最佳方向的时钟混淆半径分别为 $T^{-3}$ 与 $T^{-2}$ 阶。时间模型由已注册的同时面和有序探针给定，经典 RH 用于零点对的选取与赤道解释。 [临界高度读数的误差界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7269976021)

   如果要比较来自不同初始探针的两次读出，还须指定探针的范围。取 $\mathbf A\cdot\mathbf n\ge m$，其中 $0\le m<1$，两条路径的完整输出都遍历球冠 $\mathbf C\cdot x\ge m$。让两个独立钟速度行的公共单位法向为 $\mathbf k$，并选符号使 $a=\mathbf C\cdot\mathbf k\ge0$。记 $s=\sqrt{1-a^2}$。两钟等读数等价于在 $\mathbf k^\perp$ 上有同一个投影。若相异球冠点同投影，其中点 $p$ 在 $\mathbf k^\perp$ 且 $\|p\|<1$，故 $m\le\mathbf C\cdot p\le s\|p\|$。当 $m<s$，选沿 $\mathbf C$ 在 $\mathbf k^\perp$ 中投影方向的点 $p$，令 $\mathbf C\cdot p>m$ 且 $\|p\|<1$ 充分接近 $1$，再取 $p\pm\sqrt{1-\|p\|^2}\,\mathbf k$，两点均在球冠内。因而在 $m\ge s$ 时完整输出可由两钟分辨。$m=s=0$ 时，选取闭半球上的提升 $\mathbf k\cdot x\ge0$，它也唯一。

   若 $m>s$，记 $r=\sqrt{1-m^2}$。球冠弦的单位方向 $d$ 满足 $|\mathbf C\cdot d|<r$，反过来带内每个方向都可由足够短的弦实现。将 $\mathbf k$ 分解为沿 $\mathbf C$ 和垂直于 $\mathbf C$ 的两部分，可得 $|\mathbf k\cdot d|$ 的上确界 $ar+sm$。因此投影弦差与完整弦差之比的下确界为 $ma-rs$，上确界为 $1$。在阈值 $m=s$，球冠包含在 $\mathbf k\cdot x\ge0$ 的闭半球内，因为该内积的最小值为 $ma-rs=0$。取接触边缘上满足 $\mathbf k\cdot x_0=0$ 的点 $x_0$。球冠内的 $x_\varepsilon=\sqrt{1-\varepsilon^2}\,x_0+\varepsilon\mathbf k$ 与 $x_0$ 的完整弦长平方等于投影位移的两倍。闭半球的反解 $u\mapsto u+\sqrt{1-\|u\|^2}\,\mathbf k$ 给出全域平方根误差界，故阈值处的最优逆向指数为 $1/2$。

   若输入是 [§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md) 的双侧四元数算子，建立上述空间图先要找到两枚算子共同固定的单位方向。设 $X(q)=U_Lq\overline{U_R}$，$Y(q)=V_Lq\overline{V_R}$，四个因子都是单位四元数，两个算子处在同一个标定的保向四维框架中。单位四元数 $q_0$ 同时不动，等价于它的共轭作用同时把右侧的 $U_R,V_R$ 送到左侧的 $U_L,V_L$。这恰好要求两侧的三个带符号半迹 $\operatorname{Re}U_s,\operatorname{Re}V_s,\operatorname{Re}(U_s\overline{V_s})$ 分别相等。半迹相等时，两对虚部的格拉姆矩阵相同，只需在至多二维的张成空间上对齐，再延拓成保向旋转即可。以 $v\mapsto q_0v$ 参数化 $q_0^\perp$，两枚算子就在同一个三维子空间内作用。

   共同方向只近似固定时，令 $R=\min_{\|q\|=1}\sqrt{\|Xq-q\|^2+\|Yq-q\|^2}$。在两矩阵的乘积弗罗贝尼乌斯范数下，到具有共同不动单位向量的保向算子对集合的距离恰为 $\sqrt2 R$。固定 $q$ 后，相对修正必须把 $Xq$ 送回 $q$。实保向旋转的非零弦差奇异值成对出现，故矩阵改动至少为 $\sqrt2\|Xq-q\|$，而只在 $Xq$ 与 $q$ 所张的平面内旋转就能达到。若 $Xq=q$，取恒等修正。若两向量反向，可选任意包含这条直线的二维平面。同样修正 $Y$，把两项平方相加，再对同一个 $q$ 取最小值。修正后选择相对空间旋转的单位不动轴作为初始球冠轴，就得到相同的输出球冠。这个构造在校准的四元数模型内独立于 RH 与 AXIOM-Ω。给定路径的初始轴和实际钟速度行仍须满足前述标定条件。[距离公式与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7266480150)

   当时间方向须从标定矩阵中反推时，小步长会使这个方向难以辨认。取 $0<\epsilon\le\pi/4$，把本节的 $D,W$ 嵌入共同固定时间方向的四维旋转 $X,Y$。将 $X-I$ 与 $Y-I$ 纵向叠成矩阵 $H$，其最小非零奇异值为 $\Gamma$。设 $c=\cos\epsilon$、$s=\sin\epsilon$、$p=\cos(\epsilon/2)$、$b=\sin(\epsilon/2)$。直接轴沿 $\mathbf A\times\mathbf C$，正比于 $(c,-s,c)$。两步轴由半角旋子乘积给出，正比于 $(p,-b,p)$。两未归一化轴的叉积是 $(-b,0,b)$。若单位轴为 $u,v$，置 $r=u\cdot v$、$\alpha=8p^2b^2$、$\beta=4b^2(1+p^2)$。叉积的平方模给出 $1-r^2=2b^2/((1+c^2)(1+p^2))$。在共同空间图里，$H^{\mathsf T}H$ 等于 $\alpha(I-uu^{\mathsf T})+\beta(I-vv^{\mathsf T})$。轴张成的二平面上，其迹为 $\alpha+\beta$，行列式为 $\alpha\beta(1-r^2)$。平面法向的本征值为 $\alpha+\beta$，故

   $$
   \Gamma^2=\frac{2\alpha\beta(1-r^2)}
   {\alpha+\beta+\sqrt{(\alpha-\beta)^2+4\alpha\beta r^2}},
   \qquad
   \lim_{\epsilon\to0^+}\frac{\Gamma}{\epsilon^2}=\frac{1}{2\sqrt2}.
   $$

   若两枚矩阵的联合弗罗贝尼乌斯噪声至多为 $\eta\le\Gamma/4$，最小化实测残差得到的单位向量在真矩阵下残差至多为 $2\eta$。因此时间线的射影角误差至多为 $\pi\eta/\Gamma$。匹配的下界把时间线向最小非零奇异值对应的空间方向转动，并同时共轭两枚算子。共轭路径的联合弗罗贝尼乌斯速度为 $\sqrt2\,\Gamma$。转角取 $\sqrt2\,\eta/\Gamma$ 时，两端矩阵对的中点读数同时满足噪声预算，至少对一个真时间线有 $\eta/(\sqrt2\,\Gamma)$ 的角误差。由此，在允许时间线随共同共轭变化的模型中，误差放大系数是 $\epsilon^{-2}$ 阶，适用的噪声范围也随 $\epsilon^2$ 收紧。推导独立于 RH 与 AXIOM-Ω。[奇异值推导与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7266740162)

2. **坐标墙两步旋子横项与闭环半角超的二阶吻合及四阶分离**：与此同时，仅走两面固定坐标墙而不补第三段回程测地弧的未闭合旋子乘积 $U_{23}(\epsilon)U_{12}(\epsilon)$，其横向交叉项系数为 $-\sin^2\frac{\epsilon}{2} = -\frac{\epsilon^2}{4} + \frac{\epsilon^4}{48} + O(\epsilon^6)$；而三段测地边闭合后的旋量半角超为 $-\frac{1}{2}\Omega(\epsilon) = -\frac{\epsilon^2}{4} - \frac{\epsilon^4}{24} + O(\epsilon^6)$。两者在无穷小极限 $\epsilon \to 0^+$ 下的**二阶主项 $O(\epsilon^2)$ 在模上精确吻合**（放到同一基片 $\mathbf{e}_1\mathbf{e}_3$ 上二者符号相反），但在有限步长 $\epsilon$ 下于四阶项 $O(\epsilon^4)$ 发生分离——例如在宏观八分球面端点 $\epsilon = \frac{\pi}{2}$ 处，未闭合双墙乘积的横向分量为 $-\sin^2\frac{\pi}{4} = -\frac{1}{2}$，唯有左乘第三段闭合测地边旋子 $U_{CA}(\frac{\pi}{2})$ 构成完整回路 $U_{CA}(\frac{\pi}{2})\,U_{23}(\frac{\pi}{2})\,U_{12}(\frac{\pi}{2})$，才能精确恢复八分球面积 $\Omega(\frac{\pi}{2}) = \frac{\pi}{2}$ 对应的完整旋量贝里相位 $-\frac{1}{2}\Omega(\frac{\pi}{2}) = -\frac{\pi}{4} \approx -0.7854$（与第二节 [@ex-ch34-spherical-addressing-and-octant-rotors] 完全衔接）！

这枚夹在“两次正交”与“一次正交”之间的二维面缺陷二上链，正是现代物理学四大曲率与非对易结构的共同几何胚胎（文献背景与本书 `MODEL` 综合）：放到量子自旋态上，它是李代数换位子 $[\hat{J}_{12}, \hat{J}_{23}] = i\hbar\hat{J}_{31}$ 与贝里几何相位 $-\frac{1}{2}\Omega$；放到局域相位丛上，它是杨—米尔斯规范场强 $F_{\mu\nu} = [D_\mu, D_\nu]$；放到切丛平行移动上，它就是黎曼曲率张量 $R^\rho_{\ \sigma\mu\nu}$！

::: {.viz src="spherical-trihedron-cell" preset="cap-excess" height="520"}
**品红球面帽比青色平削面多出的角超 $\Omega(\epsilon)$，让绕行一圈的箭头转着回来。** 沿测地回路 $A \to B \to C \to A$ 拖动回路滑块 $t$：切向量平行移动一周精确偏转吉拉尔角超 $\Omega(\epsilon) = 2\arctan(\tan^2(\epsilon/2))$，旋量闭环相位精确记下一半 $-\Omega(\epsilon)/2$（高斯—博内与贝里和乐标 `ARGUED`）。
:::

沿两条路线输运切向后，若共同方位未知，怎样让同一组设置在每个方位都给出相同的平方读数？设制备方向为 $\beta$，两条路线的点击率差为 $d(\beta)=C\sin(s+2\beta)$。其中 $s$ 是未知的共同角，$C>0$ 是固定振幅。从 $N>0$ 个标签中等概率取一个，每个标签指定一个有理单位方向 $(\cos\beta,\sin\beta)$。固定该标签，独立重复两次成对测量。两次点击差乘积的条件均值为 $d(\beta)^2$。由 $\sin^2 t=(1-\cos 2t)/2$，标签平均恰在 $\mathbb E e^{4i\beta}=0$ 时对所有 $s$ 都相同，此时均值为 $C^2/2$。[成对切向测量与方位平均](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7292727276)

::: {.theorem #thm-ch34-rational-tangent-panel-fourth-harmonic title="四次谐波相消时有理方向标签数的锐整除界" lean="D5/S3/Arith/Congruence/RationalTangentPanel.sharp_panel_size"}
给定正整数 $r$、有限列整点 $(a_j,b_j)$ 与非负整数重数 $w_j$，满足每点 $a_j^2+b_j^2=r^2$。若 $\sum_j w_j(a_j+i b_j)^4$ 的实部与虚部均为零，则 $2304\mid \sum_j w_j$。在半径 $5$ 上，点 $(5,0),(3,4),(3,-4)$ 分别取重数 $1054,625,625$，两项均消去，重数之和恰为 $2304$。
:::

::: proof
写 $H+iK=(a+ib)^4$。当 $r$ 与 $6$ 互素时，圆方程给出 $12\mid ab$ 且 $a^2-b^2$ 为奇数。由 $r^4-H=8(ab)^2$ 与 $K=4ab(a^2-b^2)$ 得 $2304\mid r^4-H-24K$。按重数求和，利用两谐波分量相消，再约去与 $2304$ 互素的 $r^4$。若 $2$ 或 $3$ 整除 $r$，圆方程迫使它也整除每点的两个坐标；同时约去此因子可降至互素情形。半径 $5$ 的三点给出实部 $625,-527,-527$ 与虚部 $0,-336,336$，按所列重数两和均为零。完整证明由 Lean 内核检查。
:::

有限组有理方向可以通分到同一个整数半径。因此要使上述平方均值与方位无关，最少需要 $2304$ 个等概率标签。达到下界的装置只需三个不同的方向。

三个内积与品红帽还能装进同一个复数。把三根射线代入[§29.7](ch34-s06-berry-sectors-and-path-integrals.md#sec-ch34-berry-sector-volume-and-path-integral)的单比特三点巴格曼迹（[@thm-ch34-berry-sector-holonomy-and-bargmann-lift] 第 1 款），得到 $\operatorname{Tr}\bigl(P(\mathbf{A})P(\mathbf{B})P(\mathbf{C})\bigr) = \frac{(1+\cos\epsilon)^2}{4} + i\,\frac{\sin^2\epsilon}{4}$：实部只含三个内积，其中一步直达的 $\cos^2\epsilon$ 恰是两步内积 $\cos\epsilon$ 之积；虚部是有向体积 $\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C}) = \sin^2\epsilon$ 的四分之一；辐角满足 $\tan(\arg) = \tan^2\frac{\epsilon}{2}$，恰为角超的一半 $\frac{1}{2}\Omega(\epsilon)$（手工推导）。

::: {.film src="minimal-arc-trihedron"}
**一步与两步，同一枚小弧面体（2 分 27 秒）。** 球面上从 $A$ 到 $C$，青色大圆弧一步走到，白色路线沿两面墙走两步、在 $B$ 处拐直角；加上球心 $O$，三面平墙与品红球面帽围成一枚小胞。顺着棱 $OB$ 看过去，$B$ 藏到 $O$ 背后，两面墙压成两条腿，球面上只剩青色弧；贴着墙看，是两步和一个拐角——“一体双影”是本书的诠释（`MODEL`）。步长 $45^\circ$ 时，两步的点积各为 $0.707$，一步直达的点积 $0.500 = 0.707^2$；有向体积 $\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C}) = 0.500$，是紫色四面体 $OABC$ 的 $6$ 倍，三个点积合起来定得出它的大小，定不出它的朝向。三个投影算子乘积的迹，实部（青）是 $1$ 加三个点积再除以 $4$，虚部（紫）是有向体积除以 $4$，这里是 $0.729 + 0.125\,i$（[@thm-ch34-berry-sector-holonomy-and-bargmann-lift] 第 1 款）；把每个投影算子写成其旋量的 $\lvert A\rangle\langle A\rvert$ 是手算一步，而旋量链的迹等于绕回路一圈的重叠之积由第 2 款担保，三个重叠的大小 $0.924 \times 0.924 \times 0.866 = 0.739$。迹的品红辐角 $9.74^\circ$ 恰为球面帽角超 $19.47^\circ$ 的一半；步长 $90^\circ$ 时迹为 $(1+i)/4$、帽铺满八分之一球面，$15^\circ$ 时辐角约 $1^\circ$。角超公式是吉拉尔的经典文献结果，“平直，是尺子太粗时看到的弯曲”是格言式的诠释；片中数字都是屏幕上的计算。
:::

## 29.5.3 为什么必须是“极小的”三角弧面体：开维体积砖、平直幻象与离散球面 {#sec-ch34-4-3}

章首箴言特意点出“**一个极小的三角弧面体**”，这“极小”（$\epsilon \ll 1$）三字背后藏着三重不可替代的几何深意：

1. **撑开 $D \to D + 1$ 新维度的第一块三维体积砖**：
   假如第二步不拐 $90^\circ$，而是留在同一张平面 $\mathbf{e}_1\wedge\mathbf{e}_2$ 内做共面两步（$\mathbf{A}_{\mathrm{cop}}\cdot\mathbf{C}_{\mathrm{cop}} = \cos 2\epsilon$），三态格拉姆矩阵行列式恒等于零 $\det G_{\mathrm{coplanar}} \equiv 0$，宇宙永远被拍扁在二维纸面上。唯有在转枢 $\mathbf{B}$ 处折出原平面（这里取正交折入新墙，对应下方 [@thm-ch34-trihedron-cochain-and-moving-axis] 第 4 款 `finite_layer_projection_escape`），三态格拉姆行列式才当场跃升为严格正值：

   $$
   \det G(\Delta\mathcal{T}_\epsilon) \;=\; \det\begin{pmatrix} 1 & \cos\epsilon & \cos^2\epsilon \\ \cos\epsilon & 1 & \cos\epsilon \\ \cos^2\epsilon & \cos\epsilon & 1 \end{pmatrix} \;=\; (1 - \cos^2\epsilon)^2 \;=\; \sin^4\epsilon \;>\; 0 \quad \bigl(\forall\epsilon \in (0, \tfrac{\pi}{2}]\bigr).
   $$

   它的平方根 $\sqrt{\det G} = \sin^2\epsilon > 0$ 正是舞台上那块**堇紫色三维平行六面体格拉姆体积砖**（对应弦四面体体积 $\frac{1}{6}\sin^2\epsilon$，而带品红球面帽的球扇形体积为 $\frac{1}{3}\Omega(\epsilon)$）——哪怕 $\epsilon$ 小如微尘，只要 $\epsilon > 0$，三维立体空间就已经被这一拐真正撑开！
2. **宏观欧氏平直幻象与微观曲率量子的尺度分离**：
   把“正交一次”的真实球面斜边 $c_\epsilon = \arccos(\cos^2\epsilon)$ 按小步长 $\epsilon \ll 1$ 展开：

   $$
   c_\epsilon \;=\; \arccos(\cos^2\epsilon) \;=\; \sqrt{2}\,\epsilon\!\left(1 - \frac{\epsilon^2}{12} + O(\epsilon^4)\right) \;<\; \sqrt{2}\,\epsilon.
   $$

   秘密全写在这行泰勒级数里！在一阶线性尺度 $O(\epsilon)$ 上，球面斜边伪装得跟欧氏平直地板勾股定理 $\sqrt{2}\,\epsilon$ 一模一样，而品红球面帽的角超曲率 $\Omega(\epsilon) = \frac{1}{2}\epsilon^2 + O(\epsilon^4)$ 与斜边相对收缩率 $-\frac{1}{12}\epsilon^2$ 全都藏在二阶无穷小 $O(\epsilon^2)$ 里，宏观粗糙尺子根本察觉不到。反过来，在本书的有限带宽观察者模型（`MODEL`）中，任何真实观察者都存在非零最小分辨步长 $\epsilon_{\min} > 0$，于是宇宙底层不可能无限切碎成光滑零曲率平面，而必留下不可抹除的**最小曲率与几何相位量子** $\Omega_{\min} \approx \frac{1}{2}\epsilon_{\min}^2$！

::: {.viz src="spherical-trihedron-cell" preset="gram-brick" height="520"}
**共面两步体积恒为零，正交三面角撑出堇紫色的三维格拉姆体积砖。** 对比共面两步（$\det G = 0$，压扁在旧平面内）与正交三面角（$\det G = \sin^4\epsilon > 0$，堇紫色体积砖 $\sin^2\epsilon$）：小角下 $c_\epsilon$ 贴近 $\sqrt{2}\epsilon$ 制造平直幻象，灰色示意带标出最小步长 $\epsilon_{\min}$ 模型（格拉姆行列式为手算；绿色 `LEAN ✓` `unit_perpendicular_pair`、`lagrange_gram_identity` 与 `finite_layer_projection_escape` 只担保相关的一般引理）。
:::

3. **“球体永远是近似的”：离散弧面体拼砖与八分球面宏观汇合**：
   在广义相对论与量子引力文献中，雷吉离散引力（Regge 1961）与自旋泡沫（Spin-Foam）模型正是用平坦单纯形骨架配铰链角亏来逼近弯曲时空（文献背景见下方 [@rem-ch34-regge-spinfoam-trihedron-literature]）；而在本书的跨章模型（`MODEL`）中，这恰与[第 21 章](ch21-diagonalization-and-escape.md)“球体永远是有限多面体近似”及[§35.6](ch39-s05-pisot-clifford-rauzy.md#sec-ch39-pisot-clifford-rauzy)三阶 Tribonacci 劳齐（Rauzy）分形拼砖的螺旋扭率遥相呼应——整颗宏观球面是由无数枚极小三角弧面体 $\Delta\mathcal{T}_\epsilon$ 逐块缝合而成的统计包络。而当你把琥珀色步长滑块一路推大到极限端点 $\epsilon = \frac{\pi}{2}$ 时，这枚微观原胞便无缝长大成第二节那整块宏观八分球面（$c = \frac{\pi}{2},\; \Omega = \frac{\pi}{2},\; \det G = 1$）！

::: {.viz src="spherical-trihedron-cell" preset="octant-limit" height="520"}
**步长推满 $90^\circ$：微观原胞直接长成第二节的整块八分球面。** 当 $\epsilon \to 90^\circ$ 时，三根边两两正交（$A = e_1, B = e_2, C = e_3$），品红球面帽铺满整个第一卦限（$\Omega = \pi/2$），堇紫色格拉姆体积砖撑满单位正方体 $\det G = 1$，微观与宏观在此完全合拢。
:::

## 29.5.4 单纯二上链精确修补与运动双轴不变性的形式化定理及算例 {#sec-ch34-4-4}

在代数拓扑与三维旋转几何底层，“多顶点二上链的两步与一步之差何时能被一维边势全局消去、何时受四面体三上边缘缺陷阻断”以及“局部两根不共线轴上的旋转对称如何撑起全局三维 $\mathrm{SO}(3)$ 对称”，已由 `trureturing` 的四条冻结内核定理严格锁定：

::: {.theorem #thm-ch34-trihedron-cochain-and-moving-axis title="单纯二上链精确修补判据、运动双轴旋转传播、拉格朗日—格拉姆恒等式与正交残差逃逸" lean="D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness D5/S3/Geometry/TwoAxisFiniteRotation.moving_axis_invariance D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity D5/S3/Quantum/Algebra/FiniteLayerProjectionEscape.finite_layer_projection_escape"}
在 `trureturing` 冻结的单纯二上链修补、双轴有限旋转、量子界恒等式与正交残差逃逸模块中，以下四项定理同时成立：

1. **三顶点二上链缺陷的四面体上边缘精确性充要判据**（[`tetra_defects_incidence_repair_and_exactness`](lean:D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness)）：设 $V$ 为有限非空顶点集，$A$ 为加法交换群，$F : V \to V \to V \to A$ 为三元面量测（二上链）。则：（a）以各参考点 $r \in V$ 切片统计的面误差总和恒等于四面体缺陷总数 $\sum_{r \in V} \operatorname{faceErrors}(F, r) = \operatorname{tetraDefects}(F)$，故必存在某锚点 $r$ 满足 $\lvert V\rvert \cdot \operatorname{faceErrors}(F, r) \le \operatorname{tetraDefects}(F)$；（b）对任意一维边赋值 $\mathrm{edge} : V \to V \to A$，恒有下界 $\operatorname{tetraDefects}(F) \le 4\lvert V\rvert \cdot \operatorname{edgeErrors}(F, \mathrm{edge})$；（c）三态回路面量测 $F(i, j, k)$ 精确分解为一维两步边和减去一步直边——即存在 $\mathrm{edge}$ 使得 $\forall i, j, k,\; F(i, j, k) = \mathrm{edge}(j, k) - \mathrm{edge}(i, k) + \mathrm{edge}(i, j)$——当且仅当其四面体三上边缘处处归零：

   $$
   \bigl(\forall r, i, j, k \in V,\; F(i, j, k) - F(r, j, k) + F(r, i, k) - F(r, i, j) = 0\bigr) \;\Longleftrightarrow\; \exists\,\mathrm{edge},\; \forall i, j, k,\; F(i, j, k) = \mathrm{edge}(j, k) - \mathrm{edge}(i, k) + \mathrm{edge}(i, j);
   $$

2. **局部运动双轴圆不变性向全局 $\mathrm{SO}(3)$ 旋转不变性的传播**（[`moving_axis_invariance`](lean:D5/S3/Geometry/TwoAxisFiniteRotation.moving_axis_invariance)）：在三维欧氏空间 $\mathbb{R}^3$ 中，若两向量 $a, b$ 不共线（满足严格柯西—施瓦茨缺口 $\langle a, b\rangle_{\mathbb{R}}^2 < \lVert a\rVert^2 \lVert b\rVert^2$），且函数 $F : (\mathbb{R}^3 \times \mathbb{R}^3) \to Y$ 在点对 $p$ 的 $\mathrm{SO}(3)$ 轨道上沿着每一随动标架的双轴圆 $\operatorname{axisCircle}(O a) \cup \operatorname{axisCircle}(O b)$ 保持不变，则 $F$ 对任意满足 $\det R = 1$ 的三维正交旋转 $R \in \mathrm{SO}(3)$ 恒有全局不变性 $F(\operatorname{rotatePair}(R, p)) = F(p)$；

3. **二态楔积面积与内积亏损的拉格朗日—格拉姆恒等式**（[`lagrange_gram_identity`](lean:D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity)）：对任意有限指标集 $s$ 与实向量 $u, v$，恒有 $(\sum_i u_i^2)(\sum_i v_i^2) - (\sum_i u_i v_i)^2 = \frac{1}{2}\sum_{i,j}(u_i v_j - u_j v_i)^2$；

4. **闭子空间外的单位正交残差逃逸**（[`finite_layer_projection_escape`](lean:D5/S3/Quantum/Algebra/FiniteLayerProjectionEscape.finite_layer_projection_escape)）：设 $V$ 为实或复希尔伯特空间（完备内积空间，在有限维 $\mathbb{R}^3$ 中自动满足），且闭线性子空间 $S \subseteq V$ 满足 $S^\perp \neq \{0\}$，则必存在单位正交向量 $e \in S^\perp$ 使得 $\lVert e\rVert = 1$、$P_S(e) = 0$、$\operatorname{infDist}(e, S) = 1$ 且残差算子范数 $\lVert \operatorname{id} - P_S\rVert = 1$。
:::

::: proof
第 1 款通过四面体四面关联计数重排求和导出均值鸽巢修补界，并证明 $V$ 上的二上链 $F$ 全局等于一维边势上边缘 $F(i, j, k) = \mathrm{edge}(j, k) - \mathrm{edge}(i, k) + \mathrm{edge}(i, j)$ 当且仅当其四顶点四面体三上边缘处处归零（当该三上边缘恒为零时，固定任意锚点 $r_0$ 取 $\mathrm{edge}(u, v) = F(r_0, u, v)$ 即可显式构造；反之，孤立三顶点上的单个非零面值总能平凡并入一维边赋值，而对任意一维边势全局非精确则要求多顶点二上链具备非零四面体缺陷 $\operatorname{tetraDefects}(F) > 0$，与单条测地闭合回路的平行移动球面角超和乐 $\Omega(\epsilon)$ 分属不同层级）。第 2 款利用前提中给出的非退化面积 $\lVert a\rVert^2\lVert b\rVert^2 - \langle a, b\rangle^2 > 0$ 调用双轴有限字生成定理 `two_axis_finite_word`，沿旋转字长度归纳将局部两面墙圆周上的不变性传播到整个 $\mathrm{SO}(3)$。第 4 款在非零闭补空间 $S^\perp$ 中取单位向量 $e$，为三面角第三顶点跳出第一面墙平面 $S = \operatorname{span}\{\mathbf{e}_1, \mathbf{e}_2\}$ 撑开非零体积砖提供精确泛函依据。完整证明由 Lean 内核检查。
:::

::: {.example #ex-ch34-infinitesimal-trihedron-calculus title="极小三角弧面体在三档步长下的精确解析与数值对照（手工推导与数值核验）"}
为了把平直近似、球面角超与三维体积砖的数量级关系看得一清二楚，我们在 $\epsilon = 15^\circ$（$\frac{\pi}{12}\;\mathrm{rad}$，小步长区）、$\epsilon = 45^\circ$（$\frac{\pi}{4}\;\mathrm{rad}$，中尺度区）与 $\epsilon = 90^\circ$（$\frac{\pi}{2}\;\mathrm{rad}$，宏观八分球面极限）三档代表性步长上手工核算全部几何量：

- **当 $\epsilon = 15^\circ = \frac{\pi}{12} \approx 0.2618\;\mathrm{rad}$ 时**：$\cos c_{15^\circ} = \cos^2 15^\circ = \frac{2+\sqrt{3}}{4} \approx 0.9330$，球面一次直弧 $c_{15^\circ} \approx 0.3681\;\mathrm{rad}$（$21.09^\circ$），与平直勾股斜边 $\sqrt{2}\epsilon \approx 0.3702\;\mathrm{rad}$（$21.21^\circ$）仅差 $0.58\%$；但底角已抬升至 $\alpha \approx 45.99^\circ$，吐出球面角超 $\Omega(15^\circ) \approx 0.0347\;\mathrm{rad}$（$1.99^\circ$）、闭环旋量半相位 $-\frac{1}{2}\Omega \approx -0.0173\;\mathrm{rad}$（对比墙旋子横项的模 $\sin^2 7.5^\circ \approx 0.0170$），格拉姆行列式 $\det G = \sin^4 15^\circ = \frac{7 - 4\sqrt{3}}{16} \approx 0.0045 > 0$。
- **当 $\epsilon = 45^\circ = \frac{\pi}{4} \approx 0.7854\;\mathrm{rad}$ 时**：全部读数收成极其优美的闭式代数常数——$\cos c_{45^\circ} = \frac{1}{2}$ 给出精确球面斜边 $c_{45^\circ} = \frac{\pi}{3} = 60^\circ \approx 1.0472\;\mathrm{rad}$（显著短于平直值 $\frac{\sqrt{2}\pi}{4} \approx 1.1107\;\mathrm{rad}$），底角等于正四面体魔角 $\alpha = \arctan\sqrt{2} \approx 54.74^\circ$，球面角超精确等于 $\Omega(45^\circ) = \arcsin\frac{1}{3} \approx 0.3398\;\mathrm{rad}$（$19.47^\circ$），旋量半相位 $-\frac{1}{2}\arcsin\frac{1}{3} \approx -0.1699\;\mathrm{rad}$，格拉姆行列式 $\det G = \sin^4 45^\circ = \frac{1}{4} = 0.2500$。
- **当 $\epsilon = 90^\circ = \frac{\pi}{2} \approx 1.5708\;\mathrm{rad}$ 时**：$\cos c_{90^\circ} = 0$，$c_{90^\circ} = \frac{\pi}{2} = 90^\circ$，三内角全为直角 $\alpha = \beta = \gamma = 90^\circ$（其中 $\alpha(90^\circ) = 90^\circ$ 为 $\epsilon \to \frac{\pi}{2}^-$ 时 $\arctan(\sec\epsilon)$ 的连续延拓极限，即 $\operatorname{atan2}(1, \cos\epsilon)$），角超达到八分球面积 $\Omega(90^\circ) = \frac{\pi}{2} \approx 1.5708\;\mathrm{rad}$，旋量贝里相位 $-\frac{\pi}{4} \approx -0.7854\;\mathrm{rad}$，格拉姆行列式满额 $\det G = 1$。

| 步长 $\epsilon$ | 一次内积 $\cos^2\epsilon$ | 球面直弧 $c_\epsilon$（rad） | 平直近似 $\sqrt{2}\epsilon$（rad） | 底角 $\alpha(\epsilon)$ | 球面角超 $\Omega(\epsilon)$（rad） | 闭环旋量相位 $-\frac{1}{2}\Omega(\epsilon)$ | 格拉姆行列式 $\det G = \sin^4\epsilon$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **$15^\circ$（$\pi/12$）** | $\frac{2+\sqrt{3}}{4} \approx 0.9330$ | $0.3681$ | $0.3702$ | $45.99^\circ$（$0.8027$） | $0.0347$（$1.99^\circ$） | $-0.0173$ | $\frac{7-4\sqrt{3}}{16} \approx 0.0045$ |
| **$45^\circ$（$\pi/4$）** | $\frac{1}{2} = 0.5000$ | $\frac{\pi}{3} \approx 1.0472$ | $1.1107$ | $\arctan\sqrt{2} \approx 54.74^\circ$ | $\arcsin\frac{1}{3} \approx 0.3398$ | $-0.1699$ | $\frac{1}{4} = 0.2500$ |
| **$90^\circ$（$\pi/2$）** | $0$ | $\frac{\pi}{2} \approx 1.5708$ | $2.2214$ | $90.00^\circ$（$\pi/2$） | $\frac{\pi}{2} \approx 1.5708$ | $-\frac{\pi}{4} \approx -0.7854$ | $1.0000$ |
:::

::: {.remark #rem-ch34-regge-spinfoam-trihedron-literature title="吉拉尔角超、高斯—博内和乐与雷吉离散引力单纯形（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化。** 本节关于极小三角弧面体的推演严格区分三层依据：

1. **球面几何、微分几何与离散引力经典文献**：球面直角三角形纳皮尔法则 $\cos c = \cos a\cos b$、$\tan\alpha = \tan a / \sin b$ 与吉拉尔（Girard 1629）球面角超公式 $\Omega = \alpha + \beta + \gamma - \pi$；测地三角形回路上的高斯—博内平行移动转角定理、潘查拉特纳姆（Pancharatnam 1956）与贝里（Berry 1984）半立体角旋量和乐相因子 $\exp(-\frac{1}{2}\Omega\hat{\mathbf{I}}_{\mathbf{A}})$；以及雷吉（Regge 1961, *General Relativity without Coordinates*）用无坐标平坦单纯形骨架构成离散曲率角亏的雷吉演算，连同圈量子引力中自旋网络的面积/体积离散谱（Rovelli & Smolin 1995）与自旋泡沫四面体/四维单形振幅文献（Perez 2013）；
2. **本书内核验证定理（`LEAN ✓`）**：单纯二上链四面体精确修补判据、运动双轴圆向全局 $\mathrm{SO}(3)$ 旋转传播、拉格朗日—格拉姆恒等式与正交残差逃逸（[@thm-ch34-trihedron-cochain-and-moving-axis]），以及前两节锁定的公共单位法线、双轴有限字、划分拓扑不可分核与协变换位子公式（[@thm-ch34-perpendicular-axis-and-pullback]、[@thm-ch34-readout-kernel-and-covariant-commutator]）；
3. **本书几何诠释与物理模型（`MODEL`）**：将“正交一次”与“正交两次”诠释为同一枚球面直角三面角原胞 $\Delta\mathcal{T}_\epsilon$ 的双重正交投影、引入有限带宽最小分辨步长 $\epsilon_{\min} > 0$ 与最小曲率量子 $\Omega_{\min} \approx \frac{1}{2}\epsilon_{\min}^2$，以及将离散弧面体拼砖对接至光滑球面近似和三阶劳齐分形扭率，均属本书原创理论模型（`MODEL`）。
:::

::: {.theorem #thm-ch34-qubit-subentropy-near-pure title="单比特近纯态 subentropy 核比较上界" lean="D5/S3/Quantum/Subentropy/QubitBoundary.qubit_subentropy_near_pure"}
设 $A \in M_2(\mathbb{C})$ 为任意 $2\times 2$ 复半正定且迹为一的矩阵（$A \succeq 0$，$\operatorname{Tr}(A) = 1$），记 $\delta := \operatorname{Re}(\det A)$，并记 $Q(A)$ 为自然对数单位下的矩阵 subentropy。则：

1. $0 \le \delta \le \frac{1}{4}$；
2. 若 $\delta = 0$，则 $Q(A) = 0$；
3. 若 $0 < \delta$，则

$$
0 \le \delta - Q(A) \le \frac{\delta^2\ln(1/\delta)}{1 - \delta}.
$$
:::

::: proof
由 $A \in M_2(\mathbb{C})$ 半正定且 $\operatorname{Tr}(A) = 1$，$A$ 为厄米矩阵且两个特征值 $\lambda_1, \lambda_2 \ge 0$ 满足 $\lambda_1 + \lambda_2 = 1$，从而 $\det A = \lambda_1\lambda_2 \in \mathbb{R}$，且 $\delta = \operatorname{Re}(\det A) = \lambda_1(1 - \lambda_1) \in [0, \frac{1}{4}]$。

当 $\delta = 0$ 时，必有一个特征值为 $0$、另一个为 $1$，$A$ 为秩一投影算符，此时 $\det(I + A/t) = 1 + t^{-1}$，被积函数 $\frac{t}{1+t} - \frac{1}{\det(I + A/t)}$ 恒为零，故 $Q(A) = 0$（此处不涉及对 $\delta = 0$ 取倒数或对数）。

当 $0 < \delta \le \frac{1}{4}$ 时，由特征多项式得 $\det(I + A/t) = 1 + t^{-1} + \delta t^{-2}$，代入矩阵 subentropy 积分定义化为

$$
Q(A) = \int_0^\infty \frac{\delta t}{(1+t)(t^2 + t + \delta)}\,dt.
$$

利用 $\delta = \int_0^\infty \frac{\delta}{(1+t)^2}\,dt = \int_0^\infty \frac{\delta t}{(1+t)(t^2 + t)}\,dt$ 相减，得非负亏格积分表示

$$
\delta - Q(A) = \int_0^\infty \frac{\delta^2}{(1+t)^2(t^2 + t + \delta)}\,dt \ge 0.
$$

对一切 $t \ge 0$ 与 $0 < \delta \le \frac{1}{4}$，恒有 $(1+t)(t^2 + t + \delta) = (t + \delta) + t^3 + 2t^2 + \delta t \ge t + \delta > 0$，从而得到逐点控制

$$
\frac{\delta^2}{(1+t)^2(t^2 + t + \delta)} \le \frac{\delta^2}{(1+t)(t+\delta)}.
$$

由于 $0 < \delta \le \frac{1}{4}$ 保证 $1 - \delta > 0$ 且 $1/\delta > 0$，对 $(0, \infty)$ 积分即得

$$
\begin{aligned}
0 \le \delta - Q(A) &\le \delta^2 \int_0^\infty \frac{dt}{(1+t)(t+\delta)} \\
&= \frac{\delta^2\ln(1/\delta)}{1 - \delta}.
\end{aligned}
$$

完整证明由 Lean 内核检查。
:::

::: {.example #ex-ch34-trihedron-subentropy-and-kernel title="极小三角弧面体的等权混态 subentropy 与近纯态应用"}
**证据分级**：本例复用既有有限维 subentropy 行列式积分定义、纯态归零律、单比特谱公式及 [@thm-ch34-qubit-subentropy-near-pure]；三面角原胞等权混合的小角展开与其几何对照仍为显式手工应用（未作为 Lean 映射锁定）。

对任意有限维半正定、迹为一的密度算符 $\rho$，自然对数单位下的 subentropy 定义为

$$
Q(\rho) = \int_0^\infty \left[\frac{t}{1+t} - \frac{1}{\det(I + \rho/t)}\right]dt.
$$

它与冯·诺依曼熵 $S(\rho) = -\operatorname{Tr}(\rho\ln\rho)$ 不同，而在一切归一化秩一纯态上恒为零（$Q = 0$）。对于布洛赫半径 $r \in [0, 1]$ 的单比特态 $\rho = \frac{1}{2}(I + \mathbf{r}\cdot\boldsymbol{\sigma})$，设本征值为 $a = \frac{1+r}{2}$、$b = \frac{1-r}{2}$，行列式为 $\delta = \det\rho = \frac{1-r^2}{4} \in [0, \frac{1}{4}]$，则既有谱公式及端点延拓给出

$$
q(r) := Q(\rho) = -\frac{a^2\ln a - b^2\ln b}{r} \quad (0 < r < 1),
$$

且 $q(0) = \ln 2 - \frac{1}{2}$、$q(1) = 0$。由 [@thm-ch34-qubit-subentropy-near-pure] 可知，在近纯态极限 $\delta \to 0^+$ 下成立渐近展开 $Q(\rho) = \delta + O(\delta^2|\ln\delta|)$。

现将本节直角三面角原胞 $\Delta\mathcal{T}_\epsilon$ 的三个顶点纯态等权混合为混态 $\bar{\rho} = \frac{1}{3}(\rho_A + \rho_B + \rho_C)$（全局相干纯态仍满足 $Q = 0$）。由 $\mathbf{A} = (\sin\epsilon, c, 0)$、$\mathbf{B} = (0, 1, 0)$、$\mathbf{C} = (0, c, \sin\epsilon)$（$c = \cos\epsilon$），平均布洛赫矢为 $\bar{\mathbf{r}} = \frac{1}{3}(\sin\epsilon, 1 + 2c, \sin\epsilon)$，其半径平方与行列式分别为

$$
\begin{aligned}
r^2 &= \frac{3 + 4c + 2c^2}{9}, \\
\delta &= \frac{1 - r^2}{4} = \frac{(1-c)(3+c)}{18} = \frac{\epsilon^2}{9} - \frac{5\epsilon^4}{216} + O(\epsilon^6).
\end{aligned}
$$

手工代入上述近纯态渐近展开，即得等权原胞混合态 subentropy 与闭环贝里相位的小角对比：

$$
\begin{aligned}
Q(\bar{\rho}) &= \frac{\epsilon^2}{9} + O(\epsilon^4|\ln\epsilon|), \\
\gamma &= -\frac{1}{2}\Omega(\epsilon) = -\frac{\epsilon^2}{4} + O(\epsilon^4).
\end{aligned}
$$
:::

::: {.remark #rem-ch34-trihedron-subentropy-vs-berry-and-gram title="闭环几何相位、混态 subentropy 与实／复格拉姆行列式"}
**证据分级**：除上文已核验的单比特近纯态上界定理外，本注记所讨论的三面角等权混合应用、操作含义区分与实／复线性代数对照仍为手工推导与标准线性代数事实（未作为新增 Lean 定理或物理映射锁定）。

1. **几何相位与统计混态 subentropy 分属不同操作**：若系统沿测地三角形回路 $\mathbf{A} \to \mathbf{B} \to \mathbf{C} \to \mathbf{A}$ 作纯态相干平行移动，终态仍为归一化秩一纯态，因此 $Q = 0$ 而几何相位为 $\gamma = -\Omega/2 \neq 0$。反之，等权混合态的 $Q(\bar{\rho}) \sim \epsilon^2/9$ 源自舍弃顶点制备标签后的统计混态谱收缩。倒转闭环方向会使 $\gamma$ 反号而保持 $\bar{\rho}$ 与 $Q$ 不变；调整三个顶点的制备权重会改变 $Q$ 而不改变立体角 $\Omega$。因此，小角下的比值 $Q(\bar{\rho})/|\gamma| \to 4/9$ 仅刻画等权混合这一特定态制备，并不存在普适的 $Q$ 与贝里相位换算律。
2. **三维实布洛赫体积与二维复旋量格拉姆之别**：前文针对三根实单位布洛赫矢算得实格拉姆行列式 $\det[(\mathbf{n}_a\cdot\mathbf{n}_b)_{a,b=A,B,C}] = \sin^4\epsilon > 0$（$\epsilon \in (0, \frac{\pi}{2}]$），它度量 $\mathbb{R}^3$ 中三矢张成的体积；而对应的三个归一化旋量 $|\psi_A\rangle, |\psi_B\rangle, |\psi_C\rangle$ 同处二维复希尔伯特空间 $\mathbb{C}^2$ 中而必然线性相关，故其 $3\times 3$ 复内积格拉姆行列式恒为零：$\det[(\langle\psi_a|\psi_b\rangle)_{a,b=A,B,C}] = 0$（反映混态的三阶对称不变量 $e_3(\bar{\rho}) = 0$）。在单比特空间中 $Q$ 完全由二阶量 $\delta = e_2$ 决定；只有当态空间维数 $d \ge 3$ 时，更高阶的复内积格拉姆结构才会影响 $Q$。
:::

下表将极小三角弧面体 $\Delta\mathcal{T}_\epsilon$ 的四重视角与涌现定律收拢为一张对照卡片：

| 观察切面 / 极限尺度 | 投影后的几何表象 | 核心代数不变量 | 涌现的物理与几何定律 |
| :--- | :--- | :--- | :--- |
| **1. 沿中脊棱 $\mathbf{B}=\mathbf{e}_2$ 投影** | 中间态 $\mathbf{B}$ 缩为一点，现单条青色直弧 $\widehat{AC}$（“正交一次”） | $\mathbf{A}(\epsilon)\cdot\mathbf{C}(\epsilon) = \cos c_\epsilon = \cos^2\epsilon$ | 划分拓扑核盲区、粗粒化单步有效跃迁与宏观近欧氏勾股近似 $c_\epsilon \approx \sqrt{2}\epsilon$ |
| **2. 沿两面垂直坐标墙分解** | 在转枢 $\mathbf{B}$ 拐 $90^\circ$ 走两段弧 $\widehat{AB}+\widehat{BC}$（“正交两次”） | $U_{23}(\epsilon)U_{12}(\epsilon)$ 含横向项 $-\sin^2\frac{\epsilon}{2}\,\mathbf{e}_1\mathbf{e}_3$ | 双轴量子门合成、算符非对易换位子与自旋角动量李代数生成元 |
| **3. 顶端品红球面帽 $\triangle_{\mathrm{sph}} ABC$** | 单位模方公平把平削面撑鼓为正曲率球面三角形 | $\Omega(\epsilon) = 2\arctan(\tan^2\frac{\epsilon}{2}) = \frac{\epsilon^2}{2} + O(\epsilon^4)$ | 吉拉尔球面角超、高斯—博内切向转角 $+\Omega$、潘查拉特纳姆—贝里相位 $-\frac{1}{2}\Omega$ 与规范曲率 |
| **4. 内部三维立体原胞 $\Delta\mathcal{T}_\epsilon$** | 跳出共面零体积纸面，撑开堇紫色三维体积砖（$\epsilon\to\frac{\pi}{2}$ 成八分球） | $\det G(\Delta\mathcal{T}_\epsilon) = \sin^4\epsilon > 0,\; V_{\mathrm{brick}} = \sin^2\epsilon$ | 正交残差维度扩张 $D \to D + 1$、离散单纯形曲率拼砖与微观曲率量子 $\Omega_{\min} \approx \frac{1}{2}\epsilon_{\min}^2$ |

现在走进下方的球面三面角原胞完整实验室，亲手拖动琥珀色步长手柄与回路位置滑块，在“原胞—一次—两次—角超—格拉姆”五个场景之间自由切换，目睹单步直弧、两步拐角、品红球面鼓包与堇紫色体积砖如何在同一块立体原胞上合而为一：

::: {.viz src="spherical-trihedron-cell" height="620"}
**球面三面角原胞：完整实验室。** 五个场景与六张实验卡共用同一枚直角三面角原胞 $\Delta\mathcal{T}_\epsilon$：拖动琥珀色的步长手柄从微角一路推向 $90^\circ$ 八分球面，对比沿棱的青色一次直弧、沿墙的两次直角步、品红球面帽对青色平直削面的吉拉尔角超 $\Omega(\epsilon)$，以及撑开第三维的堇紫色格拉姆体积砖 $\sin^2\epsilon$；绿色 `LEAN ✓` 框严格对应冻结内核定理。
:::

至此，我们在 §29.5 里把“正交一次”与“正交两次”收拢到了极小三角弧面体 $\Delta\mathcal{T}_\epsilon$ 这枚立体几何原胞之上。但只要再往前追问半步，最后一道本体论悬念立刻浮出水面：**在没有任何外部第 3 点预置舞台的零背景宇宙里，这第三根顶点射线究竟从何而来？而当我们开口说出“极小三角弧面体”这七个字时，语言本身又对本体做了怎样的折叠？**

---
