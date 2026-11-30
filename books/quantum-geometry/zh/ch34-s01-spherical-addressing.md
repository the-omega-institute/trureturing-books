# 29.1 球面寻址中的二次正交隐身：对称子午线与极点法向反演 {#sec-ch34-spherical-addressing-inversion}

::: {.example #ex-ch34-spherical-addressing-preview title="平直地板斜边与单位球面两步正交寻址读数反演导览（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化。** 下述欧氏平面勾股斜边对比与单位球面 $S^2 \subset \mathbb{R}^3$ 两步球坐标寻址的初等内积反演属经典欧氏几何结论（完整代数消元见下文 [@ex-ch34-spherical-addressing-and-octant-rotors] 第 1 部分），未作为独立连续球坐标引理包含在本书锁定的形式化声明集中：

1. **平直地板上的斜边递增**：站在无限延展的平直方格地板原点上，第一步沿正前方基准轴迈出长度 $1$（一次正交位移），离原点的径向距离等于 $1$；紧接着原地横拐 $90^\circ$，沿横向垂直轴再迈出长度 $1$（二次正交位移），直角三角形斜边定律立刻将径向距离推高到 $\sqrt{1^2 + 1^2} = \sqrt{2} \neq 1$——一次正交与两次正交的距离读数永不相等。
2. **单位球面 $S^2$ 上的两步正交寻址**：在[第九章](ch09-axes-and-state-addressing.md)建立的三元两两正交标架 $(\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3)$ 中，从基准极轴 $\mathbf{e}_3$ 出发抵达球面方向分两步转向：
   - **正交一次（极角倾转）**：在子午面 $\mathbf{e}_3 \wedge \mathbf{e}_1$ 内偏转极角 $\theta \in (0, \pi)$（$\sin\theta \neq 0$），送至 $\mathbf{v}_1(\theta) = \cos\theta\,\mathbf{e}_3 + \sin\theta\,\mathbf{e}_1$；
   - **正交两次（方位角旋拧）**：保持与 $\mathbf{e}_3$ 垂直的横向赤道平面 $\mathbf{e}_1 \wedge \mathbf{e}_2$ 作旋转舞台，将横向分量再转过方位角 $\phi \in [0, 2\pi)$，送至 $\mathbf{v}_2(\theta, \phi) = \cos\theta\,\mathbf{e}_3 + \sin\theta(\cos\phi\,\mathbf{e}_1 + \sin\phi\,\mathbf{e}_2)$。
3. **读数相等对观察者机位的反向锁定**：当 $\phi \not\equiv 0 \pmod{2\pi}$ 时，$\mathbf{v}_1(\theta)$ 与 $\mathbf{v}_2(\theta, \phi)$ 指向不同方位；若内部观察者以单位探针轴 $\mathbf{O} \in S^2$ 比量两者而得相同内积 $\mathbf{O}\cdot\mathbf{v}_1(\theta) = \mathbf{O}\cdot\mathbf{v}_2(\theta, \phi)$——犹如在全黑大厅中俯看带倾角旋转陀螺顶端光斑画出等半径正圆的唯一轴向机位——则：
   - 单对 $90^\circ$ 横转（$\phi = \pi/2$）读数相同，将 $\mathbf{O}$ 约束在平分 $\mathbf{e}_1, \mathbf{e}_2$ 的**对称子午大圆**上；
   - 整圈方位角 $\phi \in [0, 2\pi)$ 读数全都相同，意味着横向旋转面 $\mathbf{e}_1 \wedge \mathbf{e}_2$ 对该观察者彻底正交隐身，将探针轴唯一反演锁定在法向极点 $\mathbf{O} = \pm\mathbf{e}_3$ 上！
:::

若只来得及量两个方位角，怎样分清观察者轴 $O$ 是真的位于极轴，还是横向偏离太小，被读数误差盖住了？把观察者轴 $O$ 的横向坐标乘以倾转因子，记为 $x=\sin\theta\,(O_1,O_2)$。以第一步的零方位为基准，向两侧各转四分之一圈，读数差分别是 $-x_1+x_2$ 和 $-x_1-x_2$。两个差的平方和恰为 $2\lVert x\rVert^2$。因此在非零倾转时，两个无噪声读数差同时为零当且仅当观察者轴 $O$ 位于极轴。有测量误差时，需把两个差与误差尺度一起判断。轴向读数和横向长度在旋转中保持，带符号的横向读数则可以分开两条路径。

基准自身的误差会改变最合适的转角。若两个新读数的误差方差均为 $\sigma^2$，基准的误差方差为 $r\sigma^2$，且三项原始误差独立、均值为零，那么两个差共用同一个基准误差。在所有方位对中，使横向分量的广义最小二乘估计具有最小的最大方向方差的一对是 $\pm\phi$，其中 $\cos\phi=-r/(1+r)$。基准已知时取 $\pm90^\circ$。三次读数等精度时取 $0,\pm120^\circ$，在圆上构成等边三点。以对数时间为例，由 [@conj-riemann-hypothesis]，单独取一对共轭零点 $\rho=1/2\pm i\gamma$。写 $t=\log x$，将 $x^\rho$ 的实线性读数除以振幅包络 $e^{t/2}$，再容许一个常数偏置，所得归一化单频读数为 $k+a\cos(\gamma t)+b\sin(\gamma t)$。若三个归一化读数的误差均为零均值、彼此独立且方差相等，同一几何就给出对称的对数时间偏移 $\pm2\pi/(3\gamma)$。[方位选择、误差传播与单频读数推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7263864567)

::: {.viz src="spherical-degeneracy-radar" preset="meridian" height="500"}
**横拐 90°：读不出差别的观察者落在对称子午线上。** 实心点是一次正交的 $\mathbf{v}_1$，空心圈是两次正交的 $\mathbf{v}_2$，品红是第二次转动沿纬线扫过的横向面。琥珀色的观察者站在 $O_1 = O_2$ 的青色虚线大圆上，两道青色影子落在它轴上的同一点，读数差为零（[@ex-ch34-spherical-addressing-preview]）。
:::

对照 [@ex-ch34-spherical-addressing-preview] 的几何图景，传统测量理论之所以把简并视为“缺憾”，是因为它暗中站在一个全知外部坐标系里惋惜“丢掉了横向角”；而在无外部第 3 点的自包含几何里（`MODEL`），**横向自由度的简并隐身恰恰是宇宙颁给观察者的自定位罗盘**。

::: {.viz src="spherical-degeneracy-radar" preset="sweep" height="500"}
**方位角转一圈：每一条盲圈都经过的只有极轴。** 观察者站在北极，青色虚线的盲圈随 $\phi$ 绕紫色竖轴转动，淡青色的线是已经走过的盲圈；它们只在 $\pm\mathbf{e}_3$ 相交，北极上的两道影子始终重合在 $\cos\theta$。
:::

把极角和方位角都取为 $90^\circ$。绕 $\mathbf{e}_2$ 的凯莱转动 $r(x,y,z)=(z,y,-x)$ 先把 $\mathbf{e}_3$ 送到 $\mathbf{e}_1$，随后绕 $\mathbf{e}_3$ 的转动 $s(x,y,z)=(-y,x,z)$ 把它送到 $\mathbf{e}_2$。在这两种转动可达的六个坐标端点上，要求每次转动都能直接更新端点读数。也就是说，读数相同的两点经过同一种转动以后，读数仍须相同。

若两个正交端点的读数相同，反复绕第一个端点的轴做四分之一转，第二个端点就会走遍与第一个端点正交的四个端点，它们都归入同一类。绕第二个端点的轴做半周转，再并入第一个端点的对跖点。这些转动都可由 $r,s$ 合成，例如 $rsr^{-1}$ 绕 $\mathbf{e}_1$ 转动。于是合并任何一对正交端点都会使六点读数全相同。若要区分 $\mathbf{e}_1$ 与 $\mathbf{e}_2$，每类最多两点，同类两点必须互为对跖，因此至少要有三种可能的读数。读出三根无向轴恰好达到这个下界，且两种转动都能通过置换这三类来更新读数。

把六个端点当作单位状态，用它们在正交记忆窗上的投影范数平方作为读数。取 $\mathcal{W}_M=\operatorname{span}(\mathbf{e}_3)$ 时，$\mathbf{e}_1$ 与 $\mathbf{e}_2$ 的窗内份额都是 $0$。取 $\mathcal{W}_M=\operatorname{span}((0,12,17))$ 时，三根轴的窗内份额依次是 $0$、$144/433$、$289/433$。转动时只需置换这三个读数。[记忆窗的正交分解](ch38-s12-spacetime-motion-equivalence-and-memory-schur-split.md#sec-ch38-12-2)

若读数取自累积旋转，则只记录它置换三根无向轴的奇偶性就能区分 $r$ 与 $sr$。两次四分之一转各交换两根轴，故 $r$ 的轴置换为奇，$sr$ 的为偶。由于 $s$ 固定 $\mathbf{e}_3$，$r$ 与 $rs$ 到达同一端点，轴置换的奇偶性却不同。[六点算例的推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7264478154)

下列定理允许绕两根不共线轴分别做整圆旋转，并给出三维公共单位法向量与测量效应的对偶拉回公式。

::: {.theorem #thm-ch34-perpendicular-axis-and-pullback title="三维公共单位法线、双轴旋转有限字生成与观察者迹拉回恒等式" lean="D5/S3/Geometry/TwoAxisFiniteRotation.unit_perpendicular_pair D5/S3/Geometry/TwoAxisFiniteRotation.two_axis_finite_word D5/S3/Quantum/Dynamics/ObserverPullbackTraceIdentity.observer_pullback_trace_identity"}
在 `trureturing` 冻结的三维双轴有限旋转几何模块与有限维量子动力学拉回模块中，记 $\mathrm{Space} = \operatorname{EuclideanSpace}\;\mathbb{R}\;(\operatorname{Fin} 3)$ 为三维实内积空间，$\mathrm{Orthogonal} = (\mathrm{Space} \simeq_{\ell i}[\mathbb{R}] \mathrm{Space})$ 为其上的实线性等距同构群，$\operatorname{determinant}(R) = \det(R.\mathrm{toLinearMap})$ 为行列式，$\operatorname{axisCircle}(a) = \{R \in \mathrm{Orthogonal} \mid \operatorname{determinant}(R) = 1 \land R(a) = a\}$ 为固定轴 $a$ 的保定向整圆旋转子群，$\operatorname{IsAxisWord}(a, b, l)$ 表示列表 $l \in \operatorname{List}(\mathrm{Orthogonal})$ 中每个元素均属于 $\operatorname{axisCircle}(a) \cup \operatorname{axisCircle}(b)$。以下三项结论同时成立：

1. **任意两向量的公共单位法向量存在性**（[`unit_perpendicular_pair`](lean:D5/S3/Geometry/TwoAxisFiniteRotation.unit_perpendicular_pair)）：对任意两根向量 $a, b \in \mathrm{Space}$（无需非零、归一化或线性无关假设），恒存在单位法向量 $n \in \mathrm{Space}$，使得

   $$
   \lVert n\rVert = 1 \;\land\; \langle a, n\rangle_{\mathbb{R}} = 0 \;\land\; \langle b, n\rangle_{\mathbb{R}} = 0;
   $$

2. **双轴连续旋转整圆的精确有限字生成定理**（[`two_axis_finite_word`](lean:D5/S3/Geometry/TwoAxisFiniteRotation.two_axis_finite_word)）：设 $a, b \in \mathrm{Space}$ 满足严格不共线条件 $\langle a, b\rangle_{\mathbb{R}}^2 < \lVert a\rVert^2 \lVert b\rVert^2$（无需对 $a, b$ 预先归一化）。则对任意满足 $\operatorname{determinant}(R) = 1$ 的保定向正交变换 $R \in \mathrm{Orthogonal}$，无需取拓扑闭包，恒存在精确有限字 $l \in \operatorname{List}(\mathrm{Orthogonal})$，使得

   $$
   \operatorname{IsAxisWord}(a, b, l) \;\land\; l.\mathrm{prod} = R;
   $$

3. **演化状态与对偶效应拉回的多步迹恒等式**（[`observer_pullback_trace_identity`](lean:D5/S3/Quantum/Dynamics/ObserverPullbackTraceIdentity.observer_pullback_trace_identity)）：设 $d$ 为有限可判等类型（`[Fintype d] [DecidableEq d]`），$\mathrm{channel} : \operatorname{QuantumChannel}\;d\;d$ 为量子信道，$\mathrm{heisenberg} : \operatorname{MatrixAlgebra}\;d \to_{\mathrm{CP}} \operatorname{MatrixAlgebra}\;d$ 为完全正映射，且满足单步迹对偶条件

   $$
   \forall\,\mathrm{state}, \mathrm{effect} \in \operatorname{MatrixAlgebra}\;d,\qquad \operatorname{Tr}\bigl(\mathrm{channel.toCompletelyPositiveMap}(\mathrm{state}) \cdot \mathrm{effect}\bigr) = \operatorname{Tr}\bigl(\mathrm{state} \cdot \mathrm{heisenberg}(\mathrm{effect})\bigr).
   $$

   则对任意演化步数 $t \in \mathbb{N}$、任意初始密度态 $\rho \in \operatorname{DensityState}\;d$ 及任意矩阵 $\mathrm{effect} \in \operatorname{MatrixAlgebra}\;d$，前向演化态 $\operatorname{evolvedState}(\mathrm{channel}, t, \rho)$ 的迹读数恒等于初始态对 $t$ 次拉回效应的迹读数：

   $$
   \operatorname{Tr}\bigl((\operatorname{evolvedState}(\mathrm{channel}, t, \rho)).1 \cdot \mathrm{effect}\bigr) \;=\; \operatorname{Tr}\Bigl(\rho.1 \cdot \bigl((\lambda A,\, \mathrm{heisenberg}(A))^{[t]}(\mathrm{effect})\bigr)\Bigr).
   $$
:::

::: proof
第 1 款令 $P = \operatorname{span}_{\mathbb{R}}\{a, b\} \subseteq \mathrm{Space}$，由生成元不超过两个得 $\operatorname{finrank}_{\mathbb{R}} P \le 2 < 3 = \operatorname{finrank}_{\mathbb{R}} \mathrm{Space}$，故正交补 $P^\perp \neq \bot$ 含非零向量 $v \neq 0$，归一化取 $n = \lVert v\rVert^{-1} v$ 即同时正交于 $a$ 与 $b$；第 2 款由严格不等式推出 $a \neq 0, b \neq 0$，先对单位化轴 $a' = \lVert a\rVert^{-1} a, b' = \lVert b\rVert^{-1} b$ 构造极冠附近纬圈交点与双反射保定向同纬传输，证得有限字轨道在连通单位球面上既开又闭从而覆盖整颗球面，再与稳定子群 $\operatorname{axisCircle}(a')$ 复合还原任意 $R$，最后利用非零标量缩放不变性 $\operatorname{axisCircle}(c\bullet a) = \operatorname{axisCircle}(a)$ 退回原始轴 $a, b$；第 3 款对步数 $t \in \mathbb{N}$ 关于任意矩阵 `effect` 作泛化数学归纳，$t = 0$ 为自反律，归纳步结合迭代展开 `Function.iterate_succ_apply'`、单步迹对偶假设 `hduality` 与右结合迭代恒等式 `Function.iterate_succ_apply` 直接合拢。完整证明由 Lean 内核检查。
:::

把 [@thm-ch34-perpendicular-axis-and-pullback] 的三款结论连起来看，观察者反演的底层几何豁然贯通：第 1 款保证只要二次正交转向扫过任意一对独立方向 $a, b$，三维空间必定留出一根与之同时垂直的单位法轴 $n$；第 2 款指出仅凭两根不共线轴的整圆旋转有限字即可无死角覆盖全部三维刚体旋转；而第 3 款则把“被测状态多转了一步”精确翻译为“观察者手里的测量效应 `effect` 被对偶映射往回拉了一步”——对自伴测量效应，若所有输入密度态的迹读数均不变，迹配对的分离性便使该效应成为对偶映射的不动点。要把这个不动效应读成一根轴，还须已知信道来自保定向旋转，且效应的非标量部分与非零探针方向 $\mathbf{O}$ 一一对应并随旋转协变；标量效应本身没有方向。在前述单位探针、非零倾转与全方位角扫描的设置下，这才落回熟悉的几何罗盘：**那族旋转固定探针轴，亦即属于 $\operatorname{axisCircle}(\mathbf{O})$！**

::: {.viz src="spherical-degeneracy-radar" preset="pullback" height="500"}
**转态一步，等于把观察者拉回一步。** $\theta = 60^\circ$、$\phi = 90^\circ$ 的一次 $\mathbf{v}_1$ 与两次 $\mathbf{v}_2$ 绕紫色的斜轴 $k$ 一起转过 $\psi$（灰色虚线弧），琥珀色的观察者 $\mathbf{O}$ 读它们；墨色虚线是态不动、观察者绕 $k$ 转回 $-\psi$ 得到的 $R^{-1}\mathbf{O}$，它读原来的两个点。两种读法逐位相同，$\psi = 120^\circ$ 时都是 $0.61$ 与 $-0.62$。这是 [@thm-ch34-perpendicular-axis-and-pullback] 第 3 款在单量子比特幺正信道、一步演化上的一个实例；把不动效应读成一根轴，还须上文所写的旋转与协变条件。
:::

::: {.remark #rem-ch34-localization-figure title="球面两步正交寻址极轴反演与八分球面旋子盲区图解（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化。** 结合正交法轴与对偶拉回定理（[@thm-ch34-perpendicular-axis-and-pullback]，`LEAN ✓`）的球面两步寻址极轴反演（[@ex-ch34-spherical-addressing-and-octant-rotors]）画在图 29 第 I 栏与本节的 `meridian`、`sweep` 两张实验卡里；八分球面旋子和乐与几何相位文献背景（[@ex-ch34-spherical-addressing-and-octant-rotors] 与 [@rem-ch34-virtual-z-berry-relativity-literature]）画在图 29 第 II 栏、下一节的 `hops`、`equator`、`tilted`、`frames` 四张实验卡，以及后文的八分球面回路卡里。
:::

---
