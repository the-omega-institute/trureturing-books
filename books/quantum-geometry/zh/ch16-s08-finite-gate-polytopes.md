# 16.3 有限门字与三维割圆多面体 {#sec-finite-gate-polytope}

在前两节和[第十五章](ch15-grover-qft-and-period-finding.md)里，我们一直在理想化的连续角度空间里自由取用任意旋转角 $\theta$ 或 $\phi_k$。然而，当你真正坐到一台容错量子计算机的控制台前（回想[第十四章](ch14-cloning-codes-and-braids.md)的稳定子纠错码），硬件为你提供的容错基本逻辑门并不是无穷无尽的连续旋钮，而仅仅是屈指可数的几个**离散生成元**——最典型的就是由 Hadamard 门 $H$ 与 $\pi/8$ 相位门 $T$ 组成的双门字母表 $\{H, T\}$！

这立刻把我们推向了一个直击几何本原的尖锐问题：**用两把固定角度的离散扳手 $H$ 和 $T$ 反复拧有限次 $L$，真能拧出整颗光滑的球面吗？**

为了把“连续两轴旋转的精确有限字分解”与“离散有限门集的多面体逼近”彻底辨析清楚，让我们先看源码模块 `D5/S3/Geometry/TwoAxisFiniteRotation.lean` 证明的连续两轴有限字命题。设三维实欧氏空间为 $\mathrm{Space} = \mathrm{EuclideanSpace}\,\mathbb{R}\,(\mathrm{Fin}\,3) \cong \mathbb{R}^3$，其上的线性等距等价群为 $\mathrm{Orthogonal} = \mathrm{Space} \simeq_{\mathrm{li}}[\mathbb{R}] \mathrm{Space}$，行列式映射为 $\mathrm{determinant}(R) = \mathrm{LinearMap.det}(R.\mathrm{toLinearMap})$。对任意向量 $a \in \mathrm{Space}$，绕轴 $a$ 的**完整连续轴圆**定义为

$$
\mathrm{axisCircle}(a) = \bigl\{R : \mathrm{Orthogonal} \;\big|\; \mathrm{determinant}(R) = 1 \land R(a) = a\bigr\}.
$$

若有限列表 $l : \mathrm{List}\,\mathrm{Orthogonal}$ 中的每一个元素都属于 $\mathrm{axisCircle}(a)$ 或 $\mathrm{axisCircle}(b)$，则称 $l$ 为两轴旋转字，记作 `IsAxisWord a b l`（其生成的子群 `wordGroup` 仅取有限字乘积 `l.prod`，**不取拓扑闭包**）。下面的命题证明：只要两根轴向量 $a, b \in \mathrm{Space}$ 不共线（即它们的格拉姆行列式严格为正 $\langle a, b\rangle_{\mathbb{R}}^2 < \norm{a}^2\norm{b}^2$；注意此处**不要求 $a, b$ 单位归一化**），$\mathrm{SO}(3)$ 中的任何旋转 $R$ 都可以精确写成有限个来自 $\mathrm{axisCircle}(a) \cup \mathrm{axisCircle}(b)$ 的连续轴旋转之积！

::: {.proposition #prop-two-axis-finite-word title="三维空间中任意两个不共线连续旋转轴圆的有限字精确生成命题" lean="D5/S3/Geometry/TwoAxisFiniteRotation.two_axis_finite_word"}
设 $a, b \in \mathrm{Space}$ 为三维欧氏空间中的两个向量，满足严格柯西—施瓦茨不等式

$$
\langle a, b\rangle_{\mathbb{R}}^2 < \norm{a}^2 \cdot \norm{b}^2.
$$

则对任意满足 $\mathrm{determinant}(R) = 1$ 的正交等距变换 $R : \mathrm{Orthogonal}$，必存在有限列表 $l : \mathrm{List}\,\mathrm{Orthogonal}$，使得

$$
\mathrm{IsAxisWord}(a, b, l) \;\land\; l.\mathrm{prod} = R.
$$
:::

::: proof
条件 $\langle a, b\rangle_{\mathbb{R}}^2 < \norm{a}^2 \norm{b}^2$ 保证 $a, b$ 线性无关，张成 $\mathbb{R}^3$ 的一个二维平面且两单位轴方向夹角 $\alpha \in (0, \pi)$ 满足 $\sin\alpha > 0$。在源码中，首先利用绕轴 $a$ 与绕轴 $b$ 的连续旋转可以调整向量在轴向上的投影高度（广义欧拉角分解）：因为每一步允许从完整连续圆群 $\mathrm{axisCircle}(a)$ 或 $\mathrm{axisCircle}(b)$ 中选取**任意连续实角度**，通过交替绕 $a$ 与 $b$ 的有限次旋转即可将轴 $a$ 搬运到球面上任意目标方向 $R(a)$，最后再补乘一个属于 $\mathrm{axisCircle}(a)$ 的轴向旋转对齐垂直平面方向，从而以有限字乘积 $l.\mathrm{prod}$ 精确拼出任意满足 $\mathrm{determinant}(R) = 1$ 的三维旋转 $R$。完整证明由 Lean 内核检查。
:::

在连续角度的分解中，还可以数清第二个转动圆需要用几次。设 $a,b$ 是不共线的单位轴，$A,B$ 是对应的转动圆，并记
\[
\delta=\arccos|\langle a,b\rangle|,\qquad \beta=\arccos\langle a,Ra\rangle .
\]
每个因子都按选用的转动圆标记，恒等因子也一样。

::: {.theorem #thm-two-axis-exact-aba title="一次第二轴转动的精确判据" lean="D5/S3/Geometry/Rotations/TwoAxisPaidRotation.aba_iff"}
设 $R$ 保向。存在 $T,U\in A$ 和 $S\in B$ 使 $R=TSU$，当且仅当
\[
\langle a,Ra\rangle\ge 2\langle a,b\rangle^2-1,
\]
也就是 $\beta\le 2\delta$。
:::

::: {.proof #pf-two-axis-exact-aba}
选取 $b$ 的方向使 $c=\langle a,b\rangle\ge0$，这保留同一个转动圆 $B$。写 $a=cb+v$，其中 $v\perp b$。若 $S$ 将 $b^\perp$ 转过 $\theta$，内积 $\langle a,Sa\rangle=c^2+(1-c^2)\cos\theta$ 可取从 $2c^2-1$ 到 $1$ 的任意值。$A$ 可在关于 $a$ 的每条纬线上将任一点移到另一点。若 $Ra$ 在上述球冠内，依次选 $S$ 和 $T\in A$ 使 $TSa=Ra$，于是 $U=(TS)^{-1}R$ 固定 $a$。反过来，$U$ 固定 $a$，$T$ 保持该纬度，所以 $R=TSU$ 时内积仍在同一范围。
:::

::: {.theorem #thm-two-axis-second-axis-minimum title="第二轴字母的最少次数" lean="D5/S3/Geometry/Rotations/TwoAxisPaidRotation.second_axis_count"}
分解 $R$ 所需的最少 $B$ 标签数为
\[
n=\left\lceil \frac{\beta}{2\delta}\right\rceil .
\]
达到下界的分解有 $n$ 个 $B$ 标签和 $n+1$ 个 $A$ 标签位置，其中允许恒等因子。
:::

::: {.proof #pf-two-axis-second-axis-minimum}
一个 $B$ 字母使到 $a$ 的角距离至多改变 $2\delta$。固定 $b$ 的转动使 $a$ 自身移动至多 $2\delta$，这由经过 $b$ 的球面三角不等式得到。一个 $A$ 字母保持到 $a$ 的角距离。跟随初始方向 $a$ 到终点 $Ra$，可得 $\beta\le 2n\delta$。构造等号时，沿子午线走 $n$ 步，每步角长度至多 $2\delta$，并对每步的子午线转动使用上面的分解。相邻的 $A$ 因子可以合并，剩余的固定 $a$ 的转动并入最后一个 $A$ 位置。若 $\beta=0$，$R$ 本身就在 $A$ 中。
:::

如果两个转动圆每用一次都计一，最短字可以取成两轴交替的形式，因为同轴的相邻两个因子可以合并。给单位轴选取方向，使它们的夹角为 $\delta\in(0,\pi/2]$。按实际作用次序排列交替轴，设首轴为 $x$，末轴为 $y$，长度为 $\ell$。

::: {.theorem #thm-two-axis-alternating-length title="指定交替轴序列的判据" lean="D5/S3/Geometry/Rotations/TwoAxisUniformRotation.alternating_schedule_iff"}
当 $\ell\ge3$ 时，保向转动 $R$ 可以按给定轴序列分解，当且仅当
\[
\angle(y,Rx)\le(\ell-1)\delta.
\]
两个位置的判据是 $\angle(y,Rx)=\delta$。一个位置要求 $Rx=x$，空字表示恒等转动。
:::

::: {.proof #pf-two-axis-alternating-length}
从 $x$ 出发，跟踪运动点与当前转轴的夹角。第一次转动固定 $x$，每换一次轴就给[指定轴序列的纬度带](lean:D5/S3/Geometry/Rotations/AxisWordLatitude.prescribed_axis_word)添一条长度为 $\delta$ 的边。若 $\ell\ge3$，边长表 $0,\delta,\ldots,\delta$ 恰好给出关于 $y$ 的全部夹角，从 $0$ 到 $\min\{\pi,(\ell-1)\delta\}$。两个位置只给出夹角 $\delta$。若按给定序列组成的 $S$ 把 $x$ 送到 $Rx$，则 $S^{-1}R$ 固定 $x$。把这个剩余转动并入最先作用的因子，原轴序列就能给出 $R$。
:::

对每个奇数长度，只需比较两个同轴首尾角。对每个偶数长度，只需比较两个异轴首尾角。再单独检查短字，便能确定给定转动的最短字长。

::: {.theorem #thm-two-axis-uniform-length title="Lowenthal 的最优统一字长" lean="D5/S3/Geometry/Rotations/TwoAxisUniformRotation.uniform_word_length"}
令 $n=\lceil\pi/\delta\rceil$。每个保向转动都能用至多 $n+1$ 个字母写出，并且有转动恰需 $n+1$ 个字母。
:::

::: {.proof #pf-two-axis-uniform-length}
因为 $n\delta\ge\pi$，$n+1$ 个交替位置可以到达每条纬线。要证明上界可取到，若 $n$ 为奇数，就取绕 $a,b$ 所在平面法线的半转，使两轴都变为各自的反向。若 $n$ 为偶数，就取绕 $a-b$ 的半转，把 $a,b$ 分别送到 $-b,-a$。这两种情形下，若正长度 $\ell\le n$ 与 $n$ 同奇偶，所需首尾角为 $\pi$。若奇偶相反，所需首尾角为 $\pi-\delta$，同时 $\ell\le n-1$。由 $(n-1)\delta<\pi$，两种长度都无法满足夹角上界。半转也无法由空字给出。
:::

Lowenthal 在 1971 年证明了统一字长公式。Hamada 在引理 6 的式 (48)–(49) 给出指定首尾轴的最短长度，并在定理 1 和附录 F 给出统一界。
[Lowenthal，《Uniform Finite Generation of the Rotation Group》](https://doi.org/10.1216/RMJ-1971-1-4-575) · [Hamada，《The Minimum Number of Rotations About Two Axes for Constructing an Arbitrarily Fixed Rotation》](https://arxiv.org/pdf/1401.0153v2)

上面的长度界适用于任意连续角度。现在固定门字母表 $\{H,T\}$，考察给定初态的**有限字长 $L$ 下的离散轨道与刘徽三维割圆术几何**（见图 16 面板 II）：

1. **门算子群 $\mathrm{SU}(2)/\mathrm{PU}(2)$ 与单比特状态球面 $S^2$ 的拓扑区分**：单比特 Hadamard 门与 $T$ 门定义为

   $$
   H = \frac{X + Z}{\sqrt{2}}, \qquad T = \operatorname{diag}\bigl(1,\, e^{i\pi/4}\bigr).
   $$

   忽略全局相位后，射影等价类 $[H], [T] \in \mathrm{PU}(2) \cong \mathrm{SO}(3)$；若在幺模特殊酉群 $\mathrm{SU}(2)$ 中工作，则需取行列式为 $1$ 的幺模提升（unimodular lifts）$\tilde{H} = i H$ 与 $\tilde{T} = e^{-i\pi/8} T$（满足 $\det\tilde{H} = \det\tilde{T} = 1$）。请务必分清底层流形：**$\mathrm{SU}(2) \to \mathrm{SO}(3)$ 是二对一的二重覆盖映射，其中 $\mathrm{SU}(2) \cong S^3$（三维球面），$\mathrm{SO}(3) \cong \mathbb{R}\mathrm{P}^3$（三维实射影空间）——这两座三维群流形都不等于二维单比特布洛赫球面 $S^2$！**
2. **固定初态的有限字可达轨道 $\mathcal{S}_L \subset S^2$**：固定一根初始布洛赫单位向量 $\vv{r}_0 \in S^2$（例如北极 $\vv{r}_0 = \vv{e}_z$）。对任意给定的有限门数预算 $L \in \mathbb{N}$，定义长度不超过 $L$（包含空字 $\epsilon$）的离散门字集合为

   $$
   \mathcal{W}_L = \bigl\{w \in \{H, T\}^* \;\big|\; |w| \le L\bigr\},
   $$

   并定义这些门字作用在固定初态 $\vv{r}_0$ 上在球面 $S^2$ 上留下的可达点集为

   $$
   \mathcal{S}_L = \bigl\{R_w \vv{r}_0 \;\big|\; w \in \mathcal{W}_L\bigr\} \subset S^2.
   $$

   注意两点：(i) $\mathcal{S}_L$ 只是**固定初态 $\vv{r}_0$ 的单态可达轨迹点集**，而不是三参数门算子全空间；(ii) 采用 $|w| \le L$（而非 $|w| = L$）才保证单调嵌套 $\mathcal{S}_L \subseteq \mathcal{S}_{L+1}$，且点数满足上界 $|\mathcal{S}_L| \le \sum_{j=0}^L 2^j = 2^{L+1} - 1$（代数关系如 $H^2 = I$ 及稳定子不动点可产生碰撞重复，使实际点数小于该上界）。

::: {.viz src="gate-word-polytope" preset="one" height="500"}
**门长 1：一条线段。** 北极是 $T$ 的不动点，只有 $H$ 把它送到 $\vv{e}_x$：两个青色的点只连成一条线段，还谈不上多面体。琥珀色的目标落在 $\vv{e}_x$ 上，门字 $H$ 精确命中，没有品红的缺口；紫色是 $H$ 与 $T$ 的转轴。
:::

3. **欧氏凸多面体 $P_L = \operatorname{conv}(\mathcal{S}_L)$ 与测地多面体网格**：取有限点集 $\mathcal{S}_L$ 在 $\mathbb{R}^3$ 中的欧氏凸包

   $$
   P_L = \operatorname{conv}(\mathcal{S}_L) \subset \mathbb{R}^3.
   $$

   这是一座内接于单位球体的有限顶点凸多面体。以北极 $\vv{r}_0 = \vv{e}_z$ 为初态时，$L = 0, 1, 2$ 下的 $P_L$ 分别为单点、线段和平面多边形（绝不能声称对每一个 $L$，$P_L$ 都已经是满三维多面体！）。当 $P_L$ 达到满三维时，它的每一个二维面（facet）都是削过球体内部的**平直欧氏弦面（flat chordal polygon）**——绝不能把这些欧氏平面多边形称作“球面 $S^2$ 上本身平坦的面”。当 $L$ 足够大使得球心落入多面体内部（$0 \in \operatorname{int} P_L$）时，将 $P_L$ 的棱与面沿径向投影（radial projection）回球皮 $S^2$，平直棱投影为大圆劣弧，便在 $S^2$ 上切出一张球面三角/多边形网格，通常称为“**测地多面体（geodesic polytope）**”（注意该术语仅指径向投影到球面上的大圆弧网格，而 $\operatorname{conv}(\mathcal{S}_L)$ 本身始终是欧氏平直多面体）。

::: {.viz src="gate-word-polytope" preset="six" height="500"}
**门长 6：包住球心，投回球皮。** $19$ 个可达点的凸包已经包住球心，把它的棱沿半径投到球皮上，就成了一张青色的大圆弧网格（测地多面体）。网格里最大的洞是品红虚线圈住的空球冠，半径 $\varepsilon_6 = 47.27^\circ$，琥珀色的箭头指着它的中心。这里画的是有限门字在球面上的落点，不是 [第二十一章](ch21-diagonalization-and-escape.md) 平面割圆里的多边形。
:::

4. **有限门长下的正逼近残差 $\varepsilon_L > 0$ 与曲率失配**：对于任何有限门长 $L < \infty$，由于 $S^2$ 是紧致二维连续统而 $\mathcal{S}_L$ 是有限点集，球面上最坏方向离最近可达顶点的测地角距离（覆盖半径）

   $$
   \varepsilon_L = \max_{\vv{r} \in S^2}\, \min_{\vv{s} \in \mathcal{S}_L} \arccos(\vv{r} \cdot \vv{s}) > 0
   $$

   **严格大于零**（且随 $L$ 增大单调不增 $\varepsilon_{L+1} \le \varepsilon_L$；至于离散通用门集在渐近编译层面的文献条件见章末 [@rem-solovay-kitaev-literature]，不能从连续轴圆定理 [@prop-two-axis-finite-word] 直接推出）。
   对于任意不落在有限点集 $\mathcal{S}_L$ 中的单位外法向 $\vv{n} \in S^2$，平直弦面的欧氏支持高度 $h = \max_{\vv{s} \in \mathcal{S}_L} (\vv{n} \cdot \vv{s}) < 1$ 与球面支持高度 $1$ 之间恒隔着一道严格为正的**径向支撑间隙** $1 - h > 0$（尽管落在 $\mathcal{S}_L$ 上的顶点本身在球面上并可被相应门字精确命中；关于圆球面曲率与多面体离散角亏的经典微分几何与拓扑文献对照，详见[第二十一章](ch21-diagonalization-and-escape.md) [@rem-hairy-ball-adams-literature]）。

::: {.viz src="gate-word-polytope" preset="nearest" height="500"}
**离目标最近的点与它的门字。** 门长 $L \le 10$ 时有 $64$ 个可达点。琥珀色的目标在 $\theta = 110^\circ$、$\varphi = 200^\circ$：离它最近的可达点由门字 $HTHTTTTTH$ 到达，相隔 $17.04^\circ$（品红的弧）；平直多面体在这个方向的支持高度 $h = 0.956$，与球皮之间的径向间隙 $1 - h = 0.044$（品红的半径段）。
:::

**小门长预算下的精确覆盖几何。** 取北极初态 $Z=(0,0,1)$，记 $X=(1,0,0)$、$Y=(0,1,0)$，并令 $d=\sqrt2$、$a=1/d$、$b=d-1$。Bloch 向量上的作用为

$$
H(x,y,z)=(z,-y,x),\qquad T(x,y,z)=(a(x-y),a(x+y),z).
$$

在词尾追加字母即最后施加该旋转。[有限轨道成员定理](lean:D5/S3/Geometry/FiniteGateOrbit/Covering.mem_orbit_iff) 将递推 $S_{L+1}=S_L\cup HS_L\cup TS_L$ 与长度至多为 $L$ 的门字终点精确等同，包含空字。记

$$
h_L(u)=\max_{s\in S_L}u\cdot s,\qquad m_L=\min_{\|u\|=1}h_L(u).
$$

原点位于凸包外部时，带符号的支撑余量 $m_L$ 可以为负。

::: {.theorem #thm-gate-orbit-covering-support title="覆盖半径与中心球判据" lean="D5/S3/Geometry/FiniteGateOrbit/Covering.coveringRadius_eq D5/S3/Geometry/FiniteGateOrbit/Covering.closedBall_subset_hull"}
对于每个门长预算 $L\in\mathbb N$，

$$
\varepsilon_L=\arccos(m_L),\qquad
\overline B(0,r)\subseteq P_L\iff r\le m_L\quad(r\ge0).
$$
:::

::: proof
在每个单位方向 $u$ 上，最小化到有限个单位状态的角距离等价于最大化内积。反余弦在 $[-1,1]$ 上递减，故在紧致球面上取最大角距离得到 $\arccos(m_L)$。凸包是紧致凸集，各单位方向上的支撑半空间边界由 $h_L(u)$ 给出，而中心球在每个单位方向的支撑高度均为 $r$。由支撑半空间分离得到包含关系的等价式。
:::

::: {.theorem #thm-gate-orbit-exact-margins title="六步以内的精确支撑余量" lean="D5/S3/Geometry/FiniteGateOrbit/Covering.exact_margins"}
对于 $L=0,1,\ldots,6$，带符号的精确支撑余量依次为

$$
-1,\quad -\frac1{\sqrt2},\quad -\frac1{\sqrt{5-2d}},\quad
-\frac1{\sqrt{5+2d}},\quad 0,\quad
\frac1{\sqrt7},\quad\frac1{\sqrt{5-2d}}.
$$
:::

::: proof
有限证书使用首次到达集合 $F_L=S_L\setminus S_{L-1}$，其中 $F_0=\{Z\}$，$S_{-1}=\varnothing$。最短门字的前缀不能由更短的门字到达同一中间状态，否则原门字也可缩短。因此 $F_{L+1}=(HF_L\cup TF_L)\setminus S_L$。应用两种精确坐标变换，得到下列各层新增状态。

| $L$ | 新增状态 |
| ---: | --- |
| 0 | $Z$ |
| 1 | $X$ |
| 2 | $(a,a,0)$ |
| 3 | $Y$、$(0,-a,a)$ |
| 4 | $(-a,a,0)$、$-Y$、$(1/2,-1/2,a)$ |
| 5 | $-X$、$(0,-a,-a)$、$(a,-a,0)$、$(a,0,a)$、$(a,1/2,1/2)$ |
| 6 | $-Z$、$(-a,-a,0)$、$(1/2,-1/2,-a)$、$(0,a,a)$、$(1/2,1/2,a)$、$((1-a)/2,(1+a)/2,1/2)$ |

当 $L=0,1,2,3$ 时，分别取 $v=Z,(1,0,1),(1,b,1),(1,1,1+d)$。对于每个状态都有 $v\cdot s\ge1$，且 $v/\|v\|^2\in P_L$。后一个事实来自满足 $v\cdot s=1$ 的状态的正系数组合。因此每个单位方向均满足 $h_L(u)\ge-1/\|v\|$，在 $-v/\|v\|$ 处取得等号。当 $L=4$ 时，$Y,-Y$ 使原点位于凸包中，而所有 $z$ 坐标非负。方向 $-Z$ 的支撑高度为零。

当 $L=5$ 时，凸包包含原点的一个邻域。它包含 $\pm X,\pm Y,Z$，以及连接 $(0,-a,-a)$ 与 $Y$ 的线段上的负 $Z$ 方向一点。考虑极集 $Q_L=\{v: s\cdot v\le1\text{ 对所有 }s\in S_L\}$。$Q_L$ 中最大范数的倒数为 $m_L$。在 $L=5$ 时，上表状态给出 $|x|,|y|\le1$、$-d-y\le z\le1$ 和 $|x|\le d-y$。$y\le0$ 时平方范数至多为 $4$。$0\le y\le b$ 时至多为 $1+b^2+(d+b)^2=13-6d<7$。$b\le y\le1$ 时至多为 $(d-y)^2+y^2+(d+y)^2=4+3y^2\le7$。向量 $(b,1,-1-d)$ 满足全部极集约束，平方范数为 $7$。

当 $L=6$ 时，两个极点与赤道八边形给出 $|z|\le1$、$|x|,|y|\le1$ 和 $|x|+|y|\le d$。在相应区间端点上最大化凸二次式，可得 $x^2+y^2\le1+b^2$。平方范数至多为 $5-2d$。向量 $(-1,b,-1)$ 满足全部极集约束并达到该界。这就证明了各个精确值。
:::

由首次到达的各层可得累积状态数 $1,2,3,5,8,13,19$。六步时的精确空球冠半径为 $\arccos(1/\sqrt{5-2\sqrt2})\approx47.27^\circ$，最坏方向之一与 $(-1,\sqrt2-1,-1)$ 平行。五步时半径为 $\arccos(1/\sqrt7)$。六步时的两极与赤道八边形已能证明与完整十九点轨道相同的覆盖半径。

::: {.theorem #thm-gate-orbit-wrapping-thresholds title="原点进入凸包的最小门长" lean="D5/S3/Geometry/FiniteGateOrbit/Covering.wrapping_thresholds"}
对于每个 $L\in\mathbb N$，

$$
0\in P_L\iff L\ge4,\qquad
0\in\operatorname{int}P_L\iff L\ge5.
$$
:::

::: proof
零至三步的带符号支撑余量为负，四步时为零，五步时为正。随着门长预算增加，凸包相互嵌套，因此原点进入凸包或者其内部后，该性质持续成立。
:::

::: {.theorem #thm-gate-orbit-plateau-directions title="六、七、八字母预算下的全部最坏方向" lean="D5/S3/Geometry/FiniteGateOrbit/Covering.plateau_minimizers"}
记 $R=\sqrt{5-2d}$。下表中，在每个预算 $L$ 下，满足 $h_L(u)=1/R$ 的单位方向恰是缩放坐标 $Ru$ 出现在该行的方向。这三个预算的最小支撑高度都是 $1/R$。

| 预算 $L$ | 全部最坏方向的缩放坐标 $Ru$ |
| --- | --- |
| 6 | $(-1,\pm b,\pm1)$、$(1,b,-1)$、$(\pm b,1,-1)$ |
| 7 | $(-1,-b,1)$、$(-1,b,-1)$、$(-1,-b,-1)$ |
| 8 | $(-1,-b,-1)$ |

$(-1,\pm b,\pm1)$ 中的两个符号独立取值。
:::

::: {.proof #pf-gate-orbit-plateau-directions}
置 $q=Ru$。支撑裕量单调不减，且 $m_6=1/R$，所以高度等于 $1/R$ 当且仅当对每个 $s\in S_L$ 都有 $q\cdot s\le1$。两极和赤道八边形要求 $|q_z|\le1$、$|q_x|,|q_y|\le1$ 和 $|q_x|+|q_y|\le d$。当 $\|q\|=R$ 时，等号要求 $|q_z|=1$，横向坐标的绝对值必须是 $1,b$，顺序任意。将十六个候选代入 $S_6$ 另外九个点给出的不等式，留下七个。每增加一个字母，候选向量及其两个转置像都必须满足上一预算的不等式。这来自 $q\cdot Gs=(G^{\mathsf T}q)\cdot s$，而两个转置都保持 $\|q\|$。筛选两次后，七字母预算下剩三个方向，八字母预算下剩一个。
:::

::: {.theorem #thm-gate-orbit-first-improvement title="六字母之后的首次严格改善" lean="D5/S3/Geometry/FiniteGateOrbit/Covering.margin_plateau D5/S3/Geometry/FiniteGateOrbit/Covering.margin_strict"}
当 $6\le L\le8$ 时，最小支撑高度为 $1/R$。所有 $L\ge9$ 的最小支撑高度都严格大于 $1/R$。六字母之后，覆盖半径在九字母预算时首次变小。
:::

::: {.proof #pf-gate-orbit-first-improvement}
前三个预算都存在达到下界 $1/R$ 的方向。到九字母预算时，八字母预算唯一留下的缩放向量 $q=(-1,-b,-1)$ 无法通过转置条件，因为 $H^{\mathsf T}q=(-1,b,-1)$ 不在八字母的候选行中。紧致球面上必定取得最小值，因此 $m_9>1/R$。轨道随预算扩大，所以更大的预算也满足这个严格界。$\arccos$ 在 $[-1,1]$ 上严格递减，支撑裕量增大使覆盖半径缩小。
:::

5. **刘徽“三维割圆术”的教学类比与单态/全门误差区分**：公元三世纪中国数学家刘徽在《九章算术注》中创立“割圆术”，用内接正多边形的平直弦段逼近圆周（“割之弥细，所失弥少，割之又割，以至于不可割”）。在三维量子门编译中，随着门字预算 $L$ 递增，有限顶点层 $\mathcal{S}_L$、内接平直弦面层 $P_L$ 与外包光滑球面层 $S^2$ 构成了鲜明的**三维割圆术**图像（注：这纯粹是“用越来越细的离散弦面逼近光滑曲面”的几何教学类比，绝非声称古代割圆术已证明现代量子编译或给出 Solovay–Kitaev 误差指数）。最后务必牢记：单态球面覆盖误差 $\varepsilon_L$ 会放过绕初态 $\vv{r}_0$ 旋转的稳定子相位，因此不能直接代替整个门算子在 $\mathrm{PU}(2)/\mathrm{SU}(2)$ 上的算子范数编译误差 $\delta(U, V) = \min_{\varphi \in \mathbb{R}}\norm{U - e^{i\varphi}V}_{\mathrm{op}}$。

::: {.viz src="sphere-escape" preset="zu" height="500"}
**割到 $24576$ 边，缝还在。** 祖冲之把割圆推到 $24576$ 边：青色的内接多边形与圆已经分不开，品红的缝 $1 - \cos\frac{\pi}{n}$ 只剩 $8.17\times10^{-9}$；放大镜纵向放大约 $7.5\times10^{7}$ 倍之后，它和第一步时一样清楚。这是平面里的割圆；拿它比照弦面逼近球面，只是上面第 5 条的教学类比（割圆数值表见[第二十一章](ch21-diagonalization-and-escape.md) [@ex-liu-hui-polygon-sagitta]）。
:::
