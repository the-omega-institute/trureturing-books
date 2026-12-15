# 第十一章 硬件里的量子门：微波脉冲面积与零耗时的“虚拟 Z 门” {#硬件里的量子门微波脉冲面积与零耗时的虚拟-z-门}

> *“量子态是方向,量子门是让量子态转向的,那么可以理解为一种有面积的几何结构”*

在前十章里，我们把量子门还原成了三维单位球面 $S^2$ 上的刚体旋转——或者更准确地说，还原成了克利福德偶子代数 $\mathrm{Cl}^+_{3,0}$ 中由有向双矢量面积驱动的旋转器 $U(\theta) = \cos(\theta/2) - \hat{I}\sin(\theta/2)$。然而，当一位习惯了纸面符号的理论家第一次走进超导量子计算（transmon）或核磁共振实验室时，他往低温稀释制冷机和室温控制机柜里看去，却找不到任何一块写着“矩阵乘法器”的芯片：机柜里只有一台台任意波形发生器（AWG）、本地振荡器（LO）与正交混频器（IQ mixer），正源源不断地向谐振腔发射持续几十纳秒的微波电压包络 $\Omega(t)\cos(\omega_d t + \varphi)$。

**一句纸面上的“量子门是让量子态转向的有面积几何结构”，到了真实的物理硬件里，竟然变成了一语双关的工程现实：**

1. 要让量子态绕水平赤道轴（$X$ 轴或 $Y$ 轴）转向，工程师向芯片注入与量子比特能级共振的微波脉冲；在旋转参考系与旋波近似的物理建模下，球面转角由**微波包络曲线下方的脉冲面积**决定（详见下文 [@rem-rwa-pulse-area-literature] 与 [@rem-pulses-literature]）！
2. 反过来，如果要绕竖直能量主轴（$Z$ 轴）转向，在理想脉冲调度下需要施加多长时间的额外模拟微波脉冲？答案令人拍案叫绝：**零纳秒！** 能级劈裂选定了 $Z$ 轴与自由进动频率，赤道零方位则由驱动的相位参考选定；软件只需更新被动参考系相位寄存器并相应偏置后续赤道脉冲的驱动相位——即超导量子硬件中的**虚拟 $Z$ 门**调度（详见下文 [@rem-virtual-z-scheduling-literature] 与 [@rem-pulses-literature]）！

本章将从矩阵指数在本征线上的精确相位演化与能量本征态定态不变性出发，逐步推演旋转参考系消去载频、共振脉冲面积积分、有序三脉冲核的迹误差界，以及薛定谔状态演化与海森堡效应拉回之间的迹对偶恒等式。

::: {.figure src="ch11-overview"}
**图 11。** 本章地图：第 I 栏是跟着载频一起转的旋转系，第 II 栏是包络下的面积等于球上的转角，第 III 栏是虚拟 $Z$ 不发脉冲、只改后面脉冲的相位。第 I 栏从北极往下看赤道面，灰色的 $x'$ 轴以 $\omega_0 t$ 绕 $z$ 转（紫色的弯箭头），琥珀色的态沿着它，在旋转系里不动；第 II 栏品红的包络面积与品红的扇形都是 $\pi/2$；第 III 栏紫色虚线是电路写的 $X$，紫色实线是实际发出的 $-Y$，琥珀色的弯箭头是相位的改动 $-\lambda$，耗时 $0\,\mathrm{ns}$。面积律与虚拟 $Z$ 调度是文献结果，未在本书形式化（[@rem-rwa-pulse-area-literature]、[@rem-virtual-z-scheduling-literature]）。
:::

## 11.1 旋转坐标系与载频约分 {#sec-rotating-frame-calibration}

在超导量子芯片中，一颗单量子比特首先拥有由约瑟夫森结电感与电容决定的固有能级劈裂哈密顿量（取自然单位制 $\hbar = 1$）：

$$
H_0 = \frac{1}{2}\omega_0 Z = \frac{1}{2}\omega_0 \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix},
$$

其中典型跃迁频率为 $\omega_0 / (2\pi) \approx 5\,\mathrm{GHz}$。在没有外加微波驱动的理想自由演化下，这颗量子比特在干什么？在实验室坐标系（lab frame）里，只要布洛赫向量具有非零横向分量，它就绕着竖直 $Z$ 轴以每秒五十亿圈（周期仅 $T_0 = 0.2\,\mathrm{ns}$）的惊人速度进动；若向量落在 $Z$ 轴上（包括两极能量本征态与球心），它便保持不动。

要想在如此高速旋转的靶子上精准雕刻量子门，第一步就是弄清楚算符矩阵指数 $\exp(A)$ 作用在特征向量 $v$（满足 $Av = \mu v$）上时究竟会发生什么。在 Lean 模块 `EnergyEigenstateStationarity` 中，下面的引理在不附加任何厄米性或归一化前提的普遍条件下，直接给出矩阵指数在本征方向上的精确标量指数化。

::: {.lemma #lemma-exponential-on-eigenline title="矩阵指数在特征向量方向上的标量指数化" lean="D5/S3/Quantum/Dynamics/EnergyEigenstateStationarity.exp_mulVec_of_eigenvector"}
设 $A \in M_n(\mathbb{C})$ 为有限维复方阵，$v \in \mathbb{C}^n$，$\mu \in \mathbb{C}$。若 $A v = \mu v$，则 $\exp(A)\,v = e^\mu v$。
:::

::: proof
归纳得 $A^k v = \mu^k v$，将连续线性映射 $M \mapsto Mv$ 逐项穿过幂级数 $\exp(A) = \sum_{k=0}^\infty \frac{1}{k!}A^k$ 即得。完整证明由 Lean 内核检查。
:::

请注意 [@lemma-exponential-on-eigenline] 的普遍性：它允许 $v = 0$，也不要求 $A$ 厄米或幺正。现在将其应用到厄米哈密顿量 $H = H^*$ 的单位特征向量 $v$（$v^* v = 1$，$Hv = Ev$，$E, t \in \mathbb{R}$）与演化算符 $U(t) = \exp(-itH)$ 上：本征方向只获得纯相位因子 $e^{-itE}$，在纯态密度矩阵 $\rho = v v^*$（[`pureDensityState`](lean:D5/S3/Quantum/Dynamics/EnergyEigenstateStationarity.pureDensityState)）层面相位 $e^{-itE} e^{+itE} = 1$ 当场约掉，能量本征态在球面上纹丝不动！

::: {.theorem #thm-hermitian-eigenstate-stationary title="厄米哈密顿量下能量本征纯态的幺正演化与定态不变性" lean="D5/S3/Quantum/Dynamics/EnergyEigenstateStationarity.energy_eigenstate_stationary"}
设 $H \in M_n(\mathbb{C})$ 为有限维厄米矩阵，$v \in \mathbb{C}^n$ 为单位向量（$v^* v = 1$），$E, t \in \mathbb{R}$ 满足 $H v = E v$。记 $U = \exp(-itH)$，$\rho = v v^*$，则 $U$ 幺正且 $U \rho U^* = \rho$。
:::

::: proof
因 $(-it)H$ 斜厄米，故 $U = \exp(-itH)$ 幺正；由 [@lemma-exponential-on-eigenline] 得 $Uv = e^{-itE}v$，于是 $U\rho U^* = (Uv)(Uv)^* = |e^{-itE}|^2 v v^* = \rho$。完整证明由 Lean 内核检查。
:::

[@thm-hermitian-eigenstate-stationary] 为物理控制中引入**旋转坐标系（rotating frame）**提供了定态几何支点（图 11 左栏；连续时间旋转系有效哈密顿量的标准推导汇总于 [@rem-rotating-frame-carrier-literature]）。

::: {.remark #rem-rotating-frame-carrier-literature title="旋转参考系变换与背景载频抵消（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化。** 在连续时间薛定谔方程建模下（物理出处见 [@rem-pulses-literature]），由于北极 $\lvert 0\rangle$ 与南极 $\lvert 1\rangle$ 是 $H_0 = \frac{1}{2}\omega_0 Z$ 的本征态（本征值分别为 $\pm\omega_0/2$），它们在 $H_0$ 下仅以角速度 $\omega_0$ 累积相对相位。定义以角速度 $\omega_0$ 绕 $Z$ 轴同步旋转的参考系变换算符

$$
V(t) = e^{+i\omega_0 t Z / 2}, \qquad \lvert\psi_{\mathrm{rot}}(t)\rangle = V(t)\lvert\psi_{\mathrm{lab}}(t)\rangle,
$$

将含时薛定谔方程 $i\partial_t \lvert\psi_{\mathrm{lab}}\rangle = H_{\mathrm{lab}}(t)\lvert\psi_{\mathrm{lab}}\rangle$ 代入，得到旋转参考系下的有效哈密顿量：

$$
H_{\mathrm{rot}}(t) = V(t) H_{\mathrm{lab}}(t) V(t)^* + i\dot{V}(t) V(t)^* = V(t) H_{\mathrm{lab}}(t) V(t)^* - \frac{1}{2}\omega_0 Z.
$$

最后的牵连项 $-\frac{1}{2}\omega_0 Z = -H_0$ 将背景载频项 $H_0$ 精确抵消：在无外加驱动的旋转参考系中，布洛赫向量保持静止。
:::

::: {.viz src="pulse-area-virtual-z" preset="carrier" height="500"}
**实验室系里，赤道在飞转，两极不动。** 没有驱动时，琥珀色的态从 $\lvert +\rangle$ 出发，绕紫色的 $z$ 轴每 $0.2\,\mathrm{ns}$ 转一圈；北极与南极的两个白点纹丝不动，正是 [@thm-hermitian-eigenstate-stationary] 所说的能量本征态。左边的虚线是载频参考 $\cos\omega_0 t$，在 $0.4\,\mathrm{ns}$ 里也走了两个周期。
:::

## 11.2 共振微波与脉冲面积 {#sec-resonant-pulse-area}

消去背景载频后，共振横向微波驱动在旋波近似（RWA）下化为固定赤道轴脉冲面积积分的标准物理推导汇总如下（图 11 中栏；[@rem-rwa-pulse-area-literature]）。

::: {.remark #rem-rwa-pulse-area-literature title="共振微波驱动与旋波近似脉冲面积律（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化。** 在孤立二能级模型下（建模前提与文献出处详见 [@rem-pulses-literature]），施加与比特跃迁频率共振（$\omega_d = \omega_0$）、初相位为 $\varphi$、实包络幅度为 $\Omega(t)$ 的横向微波驱动场：

$$
H_{\mathrm{drive}}^{\mathrm{lab}}(t) = \Omega(t)\cos(\omega_0 t + \varphi)\,X.
$$

将其变换至旋转参考系 $V(t) X V(t)^* = \cos(\omega_0 t) X - \sin(\omega_0 t) Y$ 并用积化和差展开，驱动项分裂为二倍频 $2\omega_0 / (2\pi) \approx 10\,\mathrm{GHz}$ 的反向快变项与停留在赤道方位角 $\varphi$ 上的同向共振项。在理想二能级隔离与**旋波近似（rotating-wave approximation, RWA）**下略去二倍频快变项，旋转系有效哈密顿量简化为：

$$
H_{\mathrm{rot}}(t) = \frac{1}{2}\Omega(t)\bigl(\cos\varphi\, X + \sin\varphi\, Y\bigr).
$$

（若把同相与正交包络分量记作 $I(t) = \Omega(t)\cos\varphi$、$Q(t) = \Omega(t)\sin\varphi$，并允许残余失谐 $\Delta(t) = \omega_0 - \omega_d$，则生成元 $\frac{1}{2}\bigl(I\sigma_x + Q\sigma_y + \Delta\sigma_z\bigr)$ 在 $2\times 2$ 复矩阵环中展开即为 $\frac{1}{2}\begin{pmatrix} \Delta & I - iQ \\ I + iQ & -\Delta \end{pmatrix}$；严格共振 $\Delta = 0$ 时对角元归零，落在赤道平面内。）

只要在脉冲窗口 $t \in [0, T]$ 内**保持驱动相位 $\varphi$ 恒定不变**，无论包络 $\Omega(t)$ 取方波、高斯波还是升余弦波，不同时刻的生成元均沿同一固定赤道轴 $\vv{n}_\varphi = (\cos\varphi, \sin\varphi, 0)$ 彼此对易（$[H_{\mathrm{rot}}(t_1), H_{\mathrm{rot}}(t_2)] = 0$），无需戴森时间排序级数即可直接积分为

$$
U_{\mathrm{rot}}(T) = \exp\Bigl(-i\int_0^T H_{\mathrm{rot}}(t)\,dt\Bigr) = \exp\Bigl(-\frac{i}{2}\theta\bigl(\cos\varphi\, X + \sin\varphi\, Y\bigr)\Bigr) = R_\varphi(\theta), \qquad \theta = \int_0^T \Omega(t)\,dt,
$$

即在该理想固定轴 RWA 模型中，布洛赫球面转角 $\theta$ 由**拉比包络下方的脉冲面积**决定（例如面积 $\pi/2$ 对应四分之一转，面积 $\pi$ 对应半圈翻转）。
:::

::: {.figure src="ch11-lab-spiral"}
**同一个四分之一转，在实验室系里是螺旋，在旋转系里只是一段经线。** 左边：琥珀色的路径从北极出发，绕紫色的 $z$ 轴一圈圈盘旋，落到赤道上；右边：同一个脉冲里，琥珀色的态只沿经线从北极走到 $-y$，转轴是紫色的 $X$。示意：$25\,\mathrm{ns}$ 的脉冲里实际有 $125$ 个载频周期，图中只画 $6$ 圈。旋转系与面积律是文献结果，未在本书形式化（[@rem-rwa-pulse-area-literature]）。
:::

这一有效模型从硬件层面呼应了章首题记的几何直觉：量子态对应球面方向，而驱动其转向的控制脉冲在时域包络上表现为一个具有明确面积的几何结构（[@rem-rwa-pulse-area-literature]）。

::: {.viz src="pulse-area-virtual-z" preset="quarter" height="500"}
**面积 $\pi/2$，转四分之一圈。** $10\,\mathrm{MHz}$、$25\,\mathrm{ns}$ 的方波：左边品红的面积是 $\pi/2$；右边琥珀色的态从北极出发，绕紫色的 $X$ 轴转过同样大小的品红扇形，停在赤道上，$P(0) = 1/2$。面积律是文献结果（[@rem-rwa-pulse-area-literature]），未在本书形式化。
:::

### 11.2.1 快振项如何抵消：从实际路径到积分作用量 {#sec-rwa-integral-action}

面积律精确描述的是固定轴平均模型；要估计实际实验室路径与它的谱范数偏差，可采用 Burgarth、Facchi、Gramegna 与 Yuasa 的积分作用量方法（[arXiv:2111.08961v2](https://arxiv.org/abs/2111.08961v2)，Lemma 1 与 §3.3.1；以下针对严格共振、任意固定相位 $\varphi$ 写出文献应用，**不作为本书新增的 Lean 验证条目**）。

取 $\hbar = 1$、严格共振 $\omega = \omega_0 = \omega_d > 0$，以及在 $[0, T]$ 上连续可微的实包络 $\Omega$（满足 $|\Omega(s)| \le M$）。由[所钉源码库](trureturing:)的 `D5/S3/Quantum/Analysis/NonautonomousDysonPhillips.lean` 给出的非自治 Dyson–Phillips 构造，含时实验室生成元 $H_{\mathrm{lab}}(s) = \frac{\omega}{2}Z + \Omega(s)\cos(\omega s + \varphi)X$ 存在唯一的幺正温和演化路径 $U_{\mathrm{lab}}$；转到旋转系 $U_2(t) = e^{i\omega t Z/2} U_{\mathrm{lab}}(t)$ 后，其生成元分解为平均项与二倍频快振项之和 $H_2(s) = H_1(s) + \Delta(s)$，其中平均路径正是面积指数 $U_1(t) = \exp\bigl[-\frac{i}{2}\bigl(\int_0^t \Omega(s)\,ds\bigr)(\cos\varphi\,X + \sin\varphi\,Y)\bigr]$。

关键机制在于对快振差项的原函数 $P(t) := \int_0^t \Delta(s)\,ds$ 分部积分：虽然瞬时振幅 $\norm{\Delta(s)} = |\Omega(s)|/2$ 不随 $\omega$ 衰减，但积分原函数的谱范数受端点与包络总变化量控制为 $O(1/\omega)$：

$$
\norm{P(t)} = \frac{1}{2}\left|\int_0^t \Omega(s)e^{i(2\omega s + \varphi)}\,ds\right| \le \frac{2M + \int_0^T |\Omega'(s)|\,ds}{4\omega} =: K_T.
$$

结合可复用的积分作用量不等式 $\norm{U_2(t) - U_1(t)} \le \norm{P(t)} + \int_0^t \norm{P(s)}(\norm{H_1(s)} + \norm{H_2(s)})\,ds$ 及 $\norm{H_1(s)} + \norm{H_2(s)} \le \frac{3}{2}|\Omega(s)|$，对**每个** $t \in [0, T]$ 都有一致谱范数误差界（同样控制实验室距离 $\norm{U_{\mathrm{lab}}(t) - V(t)^* U_1(t)}$）：

$$
\norm{U_2(t) - U_1(t)} \le \frac{2M + \int_0^T |\Omega'(s)|\,ds}{4\omega}\left(1 + \frac{3}{2}\int_0^T |\Omega(s)|\,ds\right).
$$

**抵消发生在积分中**：固定包络与时长而提高载频 $\omega$ 时，平均模型的误差按 $O(1/\omega)$ 压低，但面积相等本身并不能决定实际实验室传播子。例如在无量纲时间单位下取 $T = 1$、$\Omega(s) = 1 + s$（$M = 2$、$\int_0^1 |\Omega'| = 1$、$\int_0^1 |\Omega| = 3/2$），对一切 $t \in [0, 1]$ 与固定 $\varphi$ 有上界 $\frac{5}{4\omega}(1 + \frac{9}{4}) = \frac{65}{16\omega}$（物理单位中须用角频率而非 Hz，界本身无量纲）。

边界提醒：本节限定于孤立、严格共振、$C^1$ 包络的二能级模型（含跳变的方波、相位调制、失谐与高能级泄漏不在此假设内）；其估计的是幺正传播子的谱范数距离，不同于下节 `pulse0` 在弗罗贝尼乌斯范数下的实部迹偏差，也不是实验门不保真度。

## 11.3 有序脉冲与误差界 {#sec-ordered-pulse-control}

在上一节的共振脉冲面积公式里，我们享受了一项至关重要的便利：单段脉冲内部相位 $\varphi$ 固定，生成元在时间上处处对易。然而，一旦我们在电路里**依次串接三个不同方向的脉冲生成元** $A, B, C$（比如为了合成多轴旋转或探测三阶非对易几何响应），指数生成元在有限步长 $t > 0$ 下的高阶非对易展开项就会浮现出来。

::: {.viz src="pulse-area-virtual-z" preset="order" height="500"}
**同样两个脉冲，次序一换，终点不同。** 两个面积 $\pi/2$ 的方波，先绕 $X$ 再绕 $Y$：北极走到 $-y$；白色虚线是先 $Y$ 后 $X$，走到 $+x$。这只是两个不对易转动的数值演示，不是下面 [@prop-ordered-pulse-error] 的积分核误差界。
:::

上图用北极作为初态。固定两次脉冲的面积后，还可以改变初态与第二条转轴。下面的定理给出两种次序的最大输出间距，以及实现这一间距的方向。

::: {.theorem #thm-two-pulse-order-geometry title="交换两次脉冲次序的布洛赫球最大间距" lean="D5/S3/Quantum/Dynamics/TwoPulseOrder.order_geometry"}
设 $\vv{u},\vv{v}$ 为单位转轴，$\alpha,\beta$ 为对应的转角。哈密顿四元数提升分别为 $A=\cos(\alpha/2)+\vv{u}\sin(\alpha/2)$ 和 $B=\cos(\beta/2)+\vv{v}\sin(\beta/2)$。令 $P=BA$、$Q=AB$、$C=\overline P Q$，取 $\vv{w}=\operatorname{Im}C$，并令
$$
t=\sin^2(\alpha/2)\sin^2(\beta/2)\bigl(1-(\vv{u}\cdot\vv{v})^2\bigr).
$$
对任一单位布洛赫初态 $\vv{x}$，两种次序的输出弦长平方为
$$
D(\vv{x})^2=4\bigl(\norm{\vv{w}}^2-(\vv{w}\cdot\vv{x})^2\bigr).
$$
最大值为 $16t(1-t)$，恰在 $\vv{w}\cdot\vv{x}=0$ 时取到。若 $\vv{w}\ne 0$，恰有沿 $\vv{w}$ 正反方向的两个单位初态使弦长为零。若 $t=0$ 或 $t=1$，每个初态都给出零弦长，相对提升分别为 $1$ 和 $-1$。
:::

::: proof
两种次序的输出分别为 $P\vv{x}\overline P$ 和 $Q\vv{x}\overline Q$。将输出之差左乘 $\overline P$、右乘 $Q$，长度保持不变，并得到 $C\vv{x}-\vv{x}C$。这个交换子是纯四元数 $2\vv{w}\times\vv{x}$。由于 $Q-P$ 的模平方为 $4t$，得到 $\operatorname{Re}C=1-2t$ 和 $\norm{\vv{w}}^2=4t(1-t)$。完整证明由 Lean 内核检查。
:::

在上图两次正交四分之一转中，$\vv{w}=(-\vv{e}_1+\vv{e}_2+\vv{e}_3)/2$。以北极为初态，两种输出相距 $\sqrt2$。初态 $(\vv{e}_1+\vv{e}_2)/\sqrt2$ 垂直于 $\vv{w}$，实现最大弦长 $\sqrt3$。绕两条正交轴各转半圈时，$C=-1$，所以两种次序在布洛赫球上给出同一旋转。Aslanbaş、Alkan 与 Karpat 分析量子开关的并发度时，在式 (19)–(28) 和附录 A 给出了相关的相位与初态依赖。 [Aslanbaş–Alkan–Karpat](https://arxiv.org/abs/2609.00168v1)

::: {.theorem #thm-two-pulse-fixed-area-optimum title="固定脉冲面积时的最优转轴和初态" lean="D5/S3/Quantum/Dynamics/TwoPulseOrder.fixed_area_optimum"}
固定 $\alpha,\beta$ 和第一条单位轴 $\vv{u}$。设 $\lambda=\sin^2(\alpha/2)\sin^2(\beta/2)$，$m=\min(\lambda,1/2)$。第二条单位轴变化时，$t$ 的取值恰为 $[0,\lambda]$。对第二条轴与单位初态联合取最大值，得到弦长平方 $16m(1-m)$。

若 $\lambda=0$，任意第二条轴和初态都达到最大值。若 $0<\lambda\le 1/2$，最优第二条轴垂直于 $\vv{u}$。若 $\lambda>1/2$，最优轴满足 $(\vv{u}\cdot\vv{v})^2=1-1/(2\lambda)$。在两个正值分支中，初态还须垂直于这对轴对应的相对向量 $\vv{w}$。
:::

::: proof
选一个垂直于 $\vv{u}$ 的单位向量，与 $\vv{u}$ 作适当的单位线性组合，即可实现 $[-1,1]$ 内任意点积。因此 $[0,\lambda]$ 内每个 $t$ 都可实现。由 [@thm-two-pulse-order-geometry]，对每对轴，初态给出的最大弦长平方为 $16t(1-t)$。该二次函数在 $t=1/2$ 前递增，之后递减，故最优参数为 $m$，并得到所述等号条件。完整证明由 Lean 内核检查。
:::

### 重复两种脉冲次序

将先 $A$ 后 $B$ 重复 $n$ 轮，再与先 $B$ 后 $A$ 重复同样轮数的输出比较。两种提升分别是 $P^n$ 与 $Q^n$。单轮提升有相同的实部
$$
a=\cos(\alpha/2)\cos(\beta/2)-(\vv{u}\cdot\vv{v})\sin(\alpha/2)\sin(\beta/2).
$$

::: {.theorem #thm-repeated-two-pulse-geometry title="任意重复轮数下的布洛赫球尖锐间距" lean="D5/S3/Quantum/Dynamics/PulseControl/RepeatedTwoPulseOrder.repeated_order_geometry D5/S3/Quantum/Dynamics/PulseControl/RepeatedTwoPulseOrder.repeated_order_phase"}
若 $a=\pm1$，则 $P=Q=a$，任意轮数的两种输出映射都相同。若 $-1<a<1$，记 $\theta=\arccos a$、$\gamma=t/(1-a^2)$。重复 $n$ 轮后，对单位初态取到的最大弦长平方为
$$
F_n=16\tau_n(1-\tau_n),\qquad \tau_n=\gamma\sin^2(n\theta),\qquad 0\le\gamma\le1.
$$
任一垂直于 $\overline{P^n}Q^n$ 虚部的单位初态都达到这个值。
:::

::: proof
$P$ 与 $Q$ 的虚部长度同为 $\sin\theta$，并且 $4t=\norm{Q-P}^2$。因此 $\gamma$ 是两个单位虚部方向之间半弦的长度平方。四元数幂公式将各自的虚部乘上 $\sin(n\theta)/\sin\theta$，所以 $\norm{Q^n-P^n}^2=4\tau_n$，相对提升的实部为 $1-2\tau_n$。由 [@thm-two-pulse-order-geometry] 的交换子计算得到尖锐弦长界。
:::

::: {.theorem #thm-repeated-two-pulse-horizons title="重复脉冲的重合轮数与取值范围" lean="D5/S3/Quantum/Dynamics/PulseControl/RepeatedTwoPulseOrder.phase_amplitude_eq_one_iff D5/S3/Quantum/Dynamics/PulseControl/RepeatedTwoPulseOrder.rational_agreement_horizons D5/S3/Quantum/Dynamics/PulseControl/RepeatedTwoPulseOrder.rational_maximal_chord_range D5/S3/Quantum/Dynamics/PulseControl/RepeatedTwoPulseOrder.irrational_agreement_iff D5/S3/Quantum/Dynamics/PulseControl/RepeatedTwoPulseOrder.irrational_maximal_chord_closure D5/S3/Quantum/Dynamics/PulseControl/RepeatedTwoPulseOrder.irrational_maximal_chord_attainment"}
第 $n$ 轮后，任意初态的两种输出都相同，当且仅当 $\tau_n\in\{0,1\}$。若 $\gamma=0$，任意轮数都满足，首次正轮数重合出现在第一轮。若 $0<\gamma<1$，条件是 $n\theta$ 为 $\pi$ 的整数倍。若 $\gamma=1$，条件变为 $n\theta$ 是 $\pi/2$ 的整数倍。振幅为一时，两个单轮提升的虚部方向相反。在脉冲模型中，这等价于两次脉冲都绕互不平行的轴转半圈。

若 $\theta/\pi=p/q$ 为最简分数，则令 $\tau_n$ 取遍 $\gamma\sin^2(j\pi/q)$，其中 $j=0,\ldots,q-1$，即可得到 $F_n$ 的全部取值。模 $q$ 乘以 $p$ 会置换这些剩余类。当 $\gamma>0$ 时，若 $\gamma<1$，首次在第 $q$ 轮后全体重合。若 $\gamma=1$，首次在第 $q/\gcd(q,2)$ 轮后全体重合。

若 $\theta/\pi$ 无理，则相位在模 $\pi$ 的圆周上稠密。由连续性，最大弦长平方随轮数变化的取值闭包为 $[0,16m(1-m)]$，其中 $m=\min(\gamma,1/2)$。当 $\gamma>0$ 时，每个正轮数的最大值都为正。若 $0<\gamma\le1/2$，达到上端点需要 $\sin^2(n\theta)=1$，这会使 $\theta/\pi$ 成为有理数。若 $1/2<\gamma<1$，达到上端点的充要条件是 $\sin^2(n\theta)=1/(2\gamma)$，且至多发生一次。若 $\gamma=1$，取等要求 $n\theta$ 是 $\pi/4$ 的奇数倍，所以也无法达到上端点。
:::

::: proof
半转条件来自提升的几何。两虚部之和是下式的两倍
$$
\cos(\beta/2)\sin(\alpha/2)\vv{u}+\cos(\alpha/2)\sin(\beta/2)\vv{v}.
$$
当 $\gamma=1$ 时，两个正弦因子非零，转轴线性无关，因此两个余弦因子都为零。

弦长公式在 $\tau_n=0$ 或 $1$ 时为零。振幅为正时，第一个根要求 $n\theta$ 是 $\pi$ 的整数倍。第二个根要求振幅为一，且 $n\theta$ 为 $\pi/2$ 的奇数倍。最简有理相位的轨道遍历分母对应的整张网格。无理相位的稠密轨道经连续函数 $\sin^2$ 映入 $[0,1]$，且像仍然稠密。二次式 $16\tau(1-\tau)$ 在 $[0,\gamma]$ 的唯一最大点是 $m$。正振幅下，两个不同轮数若都达到上端点，它们的和或差乘以 $\theta$ 必为 $\pi$ 的整数倍。
:::

本节的两次正交四分之一转满足 $a=1/2$、$\gamma=1/3$。从零轮起，最大弦长平方按 $0,3,3$ 循环。取 $\alpha=\beta=\pi$ 及 $\vv{u}\cdot\vv{v}=-1/\sqrt2$，则 $\theta=\pi/4$、$\gamma=1$。第一轮存在弦长平方为 $4$ 的初态。第二轮的两个提升互为相反数，每个初态的两种输出都重合。

轮数未知时，也可以在实验开始前选定初态。写 $P=a+\vv{p}$、$Q=a+\vv{q}$，其中 $\vv{p},\vv{q}$ 为两个提升的虚部。每个轮数的取等条件都是一个过原点的正交约束。把这些约束合在一起，就能判定同一个探针何时在每轮都最优。

::: {.theorem #thm-repeated-two-pulse-common-probe title="两轮判定共用最优探针" lean="D5/S3/Quantum/Dynamics/PulseControl/RepeatedTwoPulseCommonProbe.common_probe_iff D5/S3/Quantum/Dynamics/PulseControl/RepeatedTwoPulseCommonProbe.common_probe_classification"}
一个单位纯探针在每个轮数都达到该轮的最大弦长，当且仅当它在第 $1$ 和第 $2$ 轮都达到最大值。等价地，它同时垂直于 $a(\vv{q}-\vv{p})$ 和 $\vv{p}\times\vv{q}$。

若 $\vv{p}=\vv{q}$，或 $a=0$ 且 $\vv{p}=-\vv{q}$，所有单位探针都满足条件。其余情形中，若 $a=0$ 或 $\vv{p}\times\vv{q}=0$，满足条件的探针形成垂直于第一轮法向的大圆，只需第一轮。若 $a$ 和 $\vv{p}\times\vv{q}$ 都非零，满足条件的探针恰为 $\vv{p}+\vv{q}$ 方向上的两个对跖点，任一单独轮次都不足以判定。
:::

::: {.proof #pf-repeated-two-pulse-common-probe}
将两种提升的幂写成 $c_n+s_n\vv{p}$ 和 $c_n+s_n\vv{q}$。相对提升的虚部是 $c_ns_n(\vv{q}-\vv{p})-s_n^2(\vv{p}\times\vv{q})$。第二轮的法向减去第一轮法向的 $4a^2$ 倍，给出 $-2a(\vv{q}-\vv{p})$，再用第一轮即可恢复叉积约束。两虚部等长，所以其和同时垂直于差与叉积。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-repeated-two-pulse-universal-rounds title="唯一通用的两轮选择" lean="D5/S3/Quantum/Dynamics/PulseControl/RepeatedTwoPulseCommonProbe.universally_certifying_pair_iff"}
给定两个非负整数轮数 $m<n$。在第 $m$ 和第 $n$ 轮取等能推出每轮取等，这一蕴含对所有允许的脉冲和单位纯探针都成立，当且仅当 $m=1$ 且 $n=2$。
:::

::: {.proof #pf-repeated-two-pulse-universal-rounds}
当 $a$ 和 $\vv{p}\times\vv{q}$ 非零时，[两轮判据](lean:D5/S3/Quantum/Dynamics/PulseControl/RepeatedTwoPulseCommonProbe.pair_certifies_iff)表明，两轮法向恰在 $P^m$、$P^n$ 和 $P^{n-m}$ 的虚部都非零时恢复两个约束。对任意 $n\ge3$，可选用正交轴与相同的脉冲面积，使 $a=\cos(\pi/n)$，且两个约束仍独立。此时 $P^n=-1$，第 $n$ 轮的所有探针都取等。第零轮同样对所有探针取等。完整证明由 Lean 内核检查。
:::

本节的两次正交四分之一转因此有一对可以预先选定的共用探针，方向为 $\pm(\vv{e}_1+\vv{e}_2)/\sqrt{2}$。

为了在严格的数学分析层面刻画三段有序脉冲积分核与理想三矩阵乘积迹 $\Tr(ABC)$ 之间的定量偏差，Lean 模块 `OrderedThreePulseTrace` 针对有限指标集 $I$ 上的任意复方阵 $X \in M_I(\mathbb{C})$ 与实步长参数 $s \in \mathbb{R}$，定义了积分脉冲核 `pulse0`：

$$
\operatorname{pulse0}(X, s) = \int_0^1 \exp\bigl(s r i X\bigr)\,X\,dr.
$$

当 $s = 0$ 时，被积函数恒为 $X$，故 $\operatorname{pulse0}(X, 0) = X$；当 $s \neq 0$ 时，沿区间 $[0, 1]$ 对指数函数积分，恰好给出差商核 $(si)^{-1}(\exp(siX) - I)$。下面的冻结命题证明：对任意三个实对称方阵 $A, B, C \in M_I(\mathbb{R})$，只要它们的**弗罗贝尼乌斯范数（Frobenius norm）**受同一个非负实数 $L \ge 0$ 控制（$\norm{A}_F, \norm{B}_F, \norm{C}_F \le L$），那么在任意正步长 $t > 0$ 下，三段复化脉冲核有序乘积的迹实部与理想乘积迹 $\Tr(ABC)$ 之间的绝对偏差，都受到显式二次界 $\frac{5}{4} L^5 t^2$ 的严格约束！

::: {.proposition #prop-ordered-pulse-error title="有序三脉冲积分核的闭式表达与五次范数二次迹误差界" lean="D5/S3/Quantum/Dynamics/OrderedThreePulseTrace.ordered_three_pulse_real_trace_bound"}
设 $I$ 为有限指标集，$A, B, C \in M_I(\mathbb{R})$ 为实对称方阵且弗罗贝尼乌斯范数均满足 $\norm{A}_F, \norm{B}_F, \norm{C}_F \le L$（$L \ge 0$），$A_{\mathbb{C}}, B_{\mathbb{C}}, C_{\mathbb{C}} \in M_I(\mathbb{C})$ 为其复化矩阵。则对任意 $t > 0$，同时成立：

1. **零步长极限**：对任意 $X \in M_I(\mathbb{C})$，$\operatorname{pulse0}(X, 0) = X$；
2. **非零步长闭式公式**：对任意 $X \in M_I(\mathbb{C})$ 与 $s \neq 0$，$\operatorname{pulse0}(X, s) = (si)^{-1}(\exp(siX) - I)$；
3. **三脉冲迹实部误差界**：
   $$
   \Bigl|\operatorname{Re}\Tr\bigl(\operatorname{pulse0}(A_{\mathbb{C}}, t)\,\operatorname{pulse0}(B_{\mathbb{C}}, t)\,\operatorname{pulse0}(C_{\mathbb{C}}, t)\bigr) - \Tr(A B C)\Bigr|
   \le \frac{5}{4}\,L^5\,t^2.
   $$
:::

::: proof
结论 1、2 直接由 $[0,1]$ 上的定积分与微积分基本定理给出。对于结论 3，将每个 $\operatorname{pulse0}(X_{\mathbb{C}}, t)$ 展开至二阶 $X_{\mathbb{C}} + \frac{it}{2}X_{\mathbb{C}}^2 + R_2$：因 $A, B, C$ 实对称，一阶项 $i\frac{t}{2}(\Tr(A^2BC)+\Tr(AB^2C)+\Tr(ABC^2))$ 为纯虚数，在 $\operatorname{Re}\Tr(\cdots)$ 下严格抵消；剩余二阶及以上项由 $\norm{X}_{\mathrm{op}} \le \norm{X}_F \le L$ 控制在 $\frac{5}{4}L^5 t^2$ 内。完整证明由 Lean 内核检查。
:::

请留意 [@prop-ordered-pulse-error] 证明中那个极其精妙的几何机制：**为什么误差不是一阶的 $O(t)$，而是直接跳到了二阶的 $O(t^2)$？** 因为实对称矩阵 $A, B, C$ 的一阶修正项带有纯虚因子 $i t / 2$，而对称矩阵乘积的迹为实数，所以在取迹的实部 $\operatorname{Re}\Tr(\cdots)$ 时，一阶漂移被正交虚轴自动滤除！（同时遵守诚实契约：`pulse0` 是积分指数乘矩阵核而非幺正演化算符或硬件门保真度，其中 `NormedSpace.exp` 采用局部 $L^2$ 算子范数拓扑，而前提界 $L$ 显式施加在弗罗贝尼乌斯范数上。）

::: {.figure src="ch11-trace-order"}
**一阶漂移全在虚部，实部偏差从二阶才开始。** 双对数坐标：品红的线是三段脉冲核乘积的迹的虚部，小 $t$ 时按 $t$ 增长，斜率在 $t \to 0$ 时趋于 $1$；青色的线是迹的实部与 $\Tr(ABC)$ 的偏差，小 $t$ 时按 $t^2$ 增长，斜率在 $t \to 0$ 时趋于 $2$；绿色虚线是 [@prop-ordered-pulse-error] 的界 $\frac{5}{4}L^5 t^2$，青色的线始终在它下方。这里取了三个弗罗贝尼乌斯范数为 $1$ 的实对称 $2\times 2$ 矩阵（$L = 1$），两条曲线是数值结果。
:::

## 11.4 虚拟 Z 与相位参考更新 {#sec-virtual-z-phase-reference}

与需要非零模拟脉冲时长积累包络面积的赤道驱动门（[@rem-rwa-pulse-area-literature]）相对，超导硬件通过轴向共轭恒等式与软件参考系相位寄存器实现零附加模拟时长的**虚拟 $Z$ 门**调度（图 11 右栏；具体恒等式与符号约定汇总于 [@rem-virtual-z-scheduling-literature]）。

::: {.viz src="pulse-area-virtual-z" preset="vz" height="500"}
**虚拟 $Z$：$0\,\mathrm{ns}$，只改相位，读数不变。** 从 $\lvert +\rangle$ 出发，电路是先 $Z(90^\circ)$ 再 $X(\pi/2)$。左边紫色的竖线宽 $0\,\mathrm{ns}$，脉冲改以 $\varphi - \lambda = -90^\circ$（$-Y$）发出：实线绕 $-Y$ 转到北极；白色虚线照字面先绕竖轴转到 $+y$，再绕 $X$ 转到北极。两者都在北极，青色的影子相同，$P(0) = 1$（[@rem-virtual-z-scheduling-literature]，文献结果，未在本书形式化）。
:::

::: {.remark #rem-virtual-z-scheduling-literature title="单比特轴向共轭恒等式与被动虚拟 Z 相位寄存器调度（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化。** 对绕竖直能量轴旋转 $R_z(\lambda) = \exp\bigl(-\frac{i}{2}\lambda Z\bigr) = \operatorname{diag}(e^{-i\lambda/2}, e^{+i\lambda/2})$ 与赤道驱动门 $R_\varphi(\theta) = \exp\bigl[-\frac{i}{2}\theta(\cos\varphi\, X + \sin\varphi\, Y)\bigr]$，由 $R_z(\lambda) X R_z(-\lambda) = \cos\lambda\, X + \sin\lambda\, Y$ 与 $R_z(\lambda) Y R_z(-\lambda) = -\sin\lambda\, X + \cos\lambda\, Y$ 立得轴向共轭恒等式与右移交换恒等式（工程调度出处见 [@rem-pulses-literature]）：

$$
R_z(\lambda)\,R_\varphi(\theta)\,R_z(-\lambda) = R_{\varphi + \lambda}(\theta) \quad\Longleftrightarrow\quad R_\varphi(\theta)\,R_z(\lambda) = R_z(\lambda)\,R_{\varphi - \lambda}(\theta).
$$

在硬件软件栈实现中，被动参考系相位偏移与物理驱动脉冲相位替换的符号约定如下：

1. **共轭恒等式与被动参考系寄存器 $\phi_{\mathrm{frame}}$**：左边的共轭式 $R_z(\lambda) R_\varphi(\theta) R_z(-\lambda) = R_{\varphi + \lambda}(\theta)$ 表明，若把新参考系的水平基准轴相对原参考系主动旋转 $+\lambda$，则新参考系中方位角为 $\varphi$ 的旋转轴对应原参考系中的方位角 $\varphi + \lambda$（例如 $\lambda = \frac{\pi}{2}, \varphi = 0$ 时，共轭把 $X$ 轴映为 $+Y$ 轴）。编译器维护一个**被动参考系相位寄存器** $\phi_{\mathrm{frame}}$，每遇到一扇虚拟门 $R_z(\lambda)$ 就更新为
   $$
   \phi_{\mathrm{frame}} \longmapsto \phi_{\mathrm{frame}} + \lambda.
   $$
2. **向前推进 $R_z(\lambda)$ 时的物理驱动相位 $\varphi_{\mathrm{phys}} = \varphi - \phi_{\mathrm{frame}}$**：电路算符从右向左依次作用于初态。当先作用的 $R_z(\lambda)$ 被省去物理脉冲、朝左端最终 $Z$ 基读出侧穿过后续赤道门 $R_\varphi(\theta)$ 时，依据右移交换式 $R_\varphi(\theta)\,R_z(\lambda) = R_z(\lambda)\,R_{\varphi - \lambda}(\theta)$，在固定约定 $R_\varphi(\theta) = \exp\bigl[-\frac{i}{2}\theta(\cos\varphi\,X + \sin\varphi\,Y)\bigr]$ 下，软件累加 $\phi_{\mathrm{frame}} \mapsto \phi_{\mathrm{frame}} + \lambda$ 后下发给 AWG / IQ 混频器的**物理驱动脉冲相位角取反方向偏移**：
   $$
   \varphi_{\mathrm{phys}} = \varphi - \phi_{\mathrm{frame}} \qquad (\text{单步即 }\varphi \longmapsto \varphi - \lambda),
   $$
   同时后续赤道投影读出轴按同一相对关系旋转；推到电路最左端的残余算符 $R_z(\phi_{\mathrm{frame}})$ 在最终 $Z$ 基投影测量 $\lvert b\rangle\langle b\rvert$（$b \in \{0, 1\}$）上由对角对易（对照 [@thm-hermitian-eigenstate-stationary]）不改变测量概率，在理想脉冲调度下实现零附加模拟脉冲时长（$\Delta t_{\mathrm{analog}} = 0$）。
3. **可观测测量概率核对**：取初态 $\lvert +\rangle = \frac{1}{\sqrt{2}}(\lvert 0\rangle + \lvert 1\rangle)$，先作用 $R_z(\pi/2)$ 再作用 $R_x(\pi/2) = R_0(\pi/2)$ 并做 $Z$ 基读出，有
   $$
   R_x(\pi/2)\,R_z(\pi/2)\lvert +\rangle = R_z(\pi/2)\,R_{-\pi/2}(\pi/2)\lvert +\rangle = e^{-i\pi/4}\lvert 0\rangle,
   $$
   测得 $\lvert 0\rangle$ 概率为 $P(0) = 1$：省去前置 $R_z(\pi/2)$ 并将后续脉冲物理驱动角设为 $\varphi_{\mathrm{phys}} = 0 - \frac{\pi}{2} = -\frac{\pi}{2}$（$-Y$ 脉冲）同样将 $\lvert +\rangle$ 送至北极 $\lvert 0\rangle$（$P(0) = 1$），而误取 $+\frac{\pi}{2}$（$+Y$ 脉冲）则会将其送至南极 $\lvert 1\rangle$（$P(0) = 0$）。
:::

保持两次谐振脉冲的轴和角度，并在同一个 Bloch 坐标系中比较交换顺序前后的输出。每个候选位置只选一次理想轴向旋转 $Z$，随后对全部输入使用同一相位。最坏误差取单位 Bloch 输入上输出弦长平方的最大值。

::: {.theorem #thm-virtual-z-pulse-order title="交换两次脉冲后可由虚拟 Z 消去的误差" lean="D5/S3/Quantum/Dynamics/PulseControl/VirtualZCorrection.virtualZ_correction"}
设 $u,v$ 是单位赤道轴，$n$ 是北极单位轴，$A=c_a+s_a u$ 与 $B=c_b+s_b v$ 是两次脉冲的单位四元数，其中 $c_a,s_a$ 是第一个转角的半角余弦和正弦，$c_b,s_b$ 类似。目标词为 $P=BA$，反序词为 $Q=AB$。令
$$
a_\pm=c_a c_b\pm s_a s_b(u\cdot v),\qquad
z=-s_a s_b(u\times v)\cdot n.
$$
原来的最坏平方误差是 $16z^2(1-z^2)$。在 $ZAB$ 或 $ABZ$ 中优化轴向相位，最坏平方误差的最小值为 $16z^2(1-z^2-a_-^2)$。在 $AZB$ 中优化则为 $16z^2(1-z^2-a_+^2)$。

对任何固定的修正词 $R$，令 $D=P^*R$。单位输入 $x$ 的输出弦长平方是
$$
4\bigl(1-\operatorname{Re}(D)^2-(\operatorname{Im}(D)\cdot x)^2\bigr).
$$
最大值恰在 $x$ 垂直于 $\operatorname{Im}(D)$ 时达到。若该向量为零，每个输入都达到最大值。

两个相同的轴向旋转总能从两端修正反序词。若 $z^2=0$ 或 $1$，原有两个词已给出同一信道。若 $0<z^2<1$，且两次脉冲都是半转（模 $2\pi$），一个插入便足够。其余情形恰需两个插入。
:::

计算最优相位时，把目标词和插入词移到同一个相对四元数中。该四元数投影到由 $1$ 和 $n$ 张成的平面，所得长度给出最大的绝对标量重叠。最大化输入则用定理中的 $D=P^*R$，把方向换回共同输入坐标系。两端精确修正可以取同一个单位四元数 $W$。将 $a_-+zn$ 归一化得到 $W$，就有 $WQW=P$。若被归一化的量为零，直接取 $W=1$。

例如两次脉冲各转 $90^\circ$，轴夹角为 $60^\circ$。交换顺序本身给出 $39/16$ 的最坏平方误差。只加一个虚拟 $Z$ 时，放在任一端的最小值是 $9/4$，放在中间的最小值是 $3/4$。

::: {.viz src="pulse-area-virtual-z" preset="sign" height="500"}
**相位改错了符号，就到了对面的极点。** 同一个电路，脉冲却以 $\varphi + \lambda = +90^\circ$（$+Y$）发出：实线绕 $+Y$ 转到南极，$P(0) = 0$；白色虚线（电路本来的意思）仍停在北极。
:::

从更一般的算子代数视角看，“推动量子态向前演化（薛定谔图像）”与“保持初态不动、把测量效应算符向后拉回（海森堡图像）”给出相同读数，源于迹配对的步进拉回恒等式。前述相位参考更新只是其中的幺正共轭特例，任意信道的拉回未必能由相位寄存器实现。

::: {.figure src="ch11-two-pictures"}
**推态，或把读出方向倒着拉回，夹角一样，读数一样。** 左边：琥珀色的态绕紫色的轴转到新位置，读出方向（北极）不动；右边：琥珀色的态不动，灰色的读出方向倒着转同样的角度。两边青色的弧是同一个夹角 $\alpha$，所以读到 $\lvert 0\rangle$ 的概率相同。这是 [@cor-frame-pullback-readout] 在一次幺正转动下的特例。
:::

::: {.corollary #cor-frame-pullback-readout title="量子信道离散演化与海森堡拉回迭代的迹对偶恒等式" lean="D5/S3/Quantum/Dynamics/ObserverPullbackTraceIdentity.observer_pullback_trace_identity"}
设 $\Phi$ 为 $d$ 维有限量子信道（CPTP），$\Phi^*$ 为完全正映射，且对一切矩阵 $X, E \in M_d(\mathbb{C})$ 满足迹对偶

$$
\Tr\bigl(\Phi(X)\,E\bigr) = \Tr\bigl(X\,\Phi^*(E)\bigr).
$$

则对任意离散步数 $t \in \mathbb{N}$、任意密度态 $\rho$ 与任意效应矩阵 $E \in M_d(\mathbb{C})$，恒有

$$
\Tr\bigl(\Phi^{[t]}(\rho)\,E\bigr) = \Tr\bigl(\rho\,(\Phi^*)^{[t]}(E)\bigr).
$$
:::

::: proof
对步数 $t \in \mathbb{N}$ 数学归纳：$t = 0$ 平凡；归纳步用一次迹对偶把外层 $\Phi$ 移至效应侧的 $\Phi^*$ 再套用归纳假设即得。完整证明由 Lean 内核检查。
:::

请把握 [@cor-frame-pullback-readout] 的边界：这里的 $t \in \mathbb{N}$ 计数**离散信道步数**而非连续物理秒数，且定理仅担保显式迹对偶下的读出等价（幺正共轭 $\rho \mapsto U\rho U^*, E \mapsto U^* E U$ 是其特例），不对硬件脉冲时长、校准延迟或门错误率作形式化断言。

下面这部短片把本章从脉冲面积到推与拉的对偶一步步走一遍。

::: {.film src="virtual-z"}
**零耗时的门（2 分 30 秒）。** 往侧面转要打一个约 $25\,\mathrm{ns}$ 的品红脉冲，绕竖直轴转只要 $0\,\mathrm{ns}$。在旋转参考系里，琥珀色的态绕紫色的 $X$ 轴转过包络下品红的面积：$10\,\mathrm{MHz}$ 打 $25\,\mathrm{ns}$ 或 $20\,\mathrm{MHz}$ 打 $12.5\,\mathrm{ns}$，都是 $\pi/2$；面积律是文献结果（[@rem-rwa-pulse-area-literature]）。三个绕不同轴、弗罗贝尼乌斯范数为 $1$ 的实对称矩阵，两栏账列出 $t = 0.4, 0.2, 0.1$ 时三个脉冲核乘积之迹的虚部（大约逐次减半）与实部相对 $\Tr(ABC)$ 的偏差（大约逐次降到四分之一），都在绿色的界 $\frac{5}{4}L^5t^2$ 之下（[@prop-ordered-pulse-error]），这个迹与三者的次序无关。夹在两个 $X(\pi/2)$ 之间时，省掉 $60^\circ$ 的 $Z$ 转、让第二个脉冲以相位 $-60^\circ$ 发出，琥珀色的态与白色虚线（照字面）的终点同在青色纬线 $z = -1/2$ 上、相差 $60^\circ$，两种做法都是 $P(0) = 1/4$；相位规则 $\varphi_{\mathrm{phys}} = \varphi - \lambda$ 是文献结果（[@rem-virtual-z-scheduling-literature]）。把态每步推 $60^\circ$，或把读出方向每步往回拉 $60^\circ$，两边读数都是 $1, 0.75, 0.25, 0$，这是 [@cor-frame-pullback-readout] 在幺正一步下的特例。水龙头与壶、地图与登山者、拍照都是比方；推导出的数字都在屏幕上算出，$25\,\mathrm{ns}$、$10\,\mathrm{MHz}$ 是文献中的典型数值。
:::

让我们通过下面的完整数值与工程对照算例，把超导硬件中三种基本旋转的控制机制、$5\,\mathrm{GHz}$ 载频上的 $25\,\mathrm{ns}$ 四分之一转脉冲、虚拟 $Z$ 相位更新与三脉冲迹误差界逐一算清。

::: {.example #ex-five-ghz-pi-over-two title="5 GHz 载频上的 25 ns 四分之一转与虚拟 Z（含文献说明，未在本书形式化）"}
**文献结果，未在本书形式化。** 第 1–3 步的硬件对照、RWA 脉冲面积与虚拟 $Z$ 调度属工程文献（见 [@rem-pulses-literature]）；第 4 步验算经内核验证的无量纲界 [@prop-ordered-pulse-error]。

先对照三种基本单比特旋转的硬件机制：

- **$R_x(\theta)$ / $R_y(\theta)$**：固定相位 $\varphi = 0$（同相通道 $I$）或 $\varphi = \pi/2$（正交通道 $Q$，按本章约定超前四分之一个周期）的共振微波脉冲，转角 $\theta = \int_0^T \Omega(t)\,dt$，典型时长 $T \approx 10\text{–}40\,\mathrm{ns}$；
- **$R_z(\lambda)$（虚拟 $Z$ 门）**：仅在软件中更新参考系寄存器 $\phi_{\mathrm{frame}} \mapsto \phi_{\mathrm{frame}} + \lambda$ 并将后续赤道脉冲相位设为 $\varphi_{\mathrm{phys}} = \varphi - \phi_{\mathrm{frame}}$（[@rem-virtual-z-scheduling-literature]），理想调度下附加模拟时长为 **$0\,\mathrm{ns}$**。

逐项核对数值：

1. **消去 $5\,\mathrm{GHz}$ 载频**：$\omega_0 = 2\pi \times 5\,\mathrm{GHz}$（周期 $T_0 = 0.2\,\mathrm{ns}$），旋转系变换 $V(t) = e^{+i\omega_0 t Z/2}$ 精确抵消 $H_0 = \frac{1}{2}\omega_0 Z$。
2. **$25\,\mathrm{ns}$ 共振四分之一转**：取矩形包络 $\Omega = 2\pi \times 10\,\mathrm{MHz}$、$T = 25\,\mathrm{ns}$（包络内含 $25/0.2 = 125$ 个载频周期），脉冲面积恰为
   $$
   \theta = \Omega T = 2\pi \times 10^7 \times 25 \times 10^{-9} = \frac{\pi}{2}, \qquad P(1 \mid 0) = \sin^2\Bigl(\frac{\pi}{4}\Bigr) = \frac{1}{2}.
   $$
   在相同有效近似下，任何等面积平滑包络（如高斯脉冲）都实现同一固定轴四分之一转。
3. **虚拟 $Z$ 相位符号核对**：由 [@rem-virtual-z-scheduling-literature] 的右移交换式 $R_\varphi(\theta) R_z(\lambda) = R_z(\lambda) R_{\varphi - \lambda}(\theta)$，对初态 $\lvert +\rangle$ 先做 $R_z(\pi/2)$ 再做 $R_x(\pi/2)$ 等价于省去物理 $Z$ 脉冲而改发 $\varphi_{\mathrm{phys}} = -\pi/2$（$-Y$）脉冲，同样给 $P(0) = 1$（呼应 [@cor-frame-pullback-readout] 的效应拉回一致性）。
4. **无量纲 `pulse0` 三脉冲迹误差核对**：在 [@prop-ordered-pulse-error] 中取 $L = 1$、$t = 0.1$，得实部迹偏差上界
   $$
   \frac{5}{4} L^5 t^2 = 1.25 \times 1^5 \times (0.1)^2 = 0.0125,
   $$
   该界刻画三个 `pulse0` 积分核的实部迹偏差，不等同于硬件门不保真度。
:::

::: {.viz src="pulse-area-virtual-z" preset="gauss" height="500"}
**形状不同，面积相同，终点相同。** 高斯包络的面积同样是 $\pi/2$：中间高、两头低，琥珀色的态先慢、后快、再慢，白色虚线的方波匀速走；到 $25\,\mathrm{ns}$ 两者停在同一点（[@ex-five-ghz-pi-over-two] 第 2 步）。
:::

::: {.remark #rem-pulses-literature title="拉比脉冲面积与虚拟 Z 门（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化。** 本章硬件控制模型的文献出处与适用条件如下：

1. **虚拟 $Z$ 门调度**（D. C. McKay, C. J. Wood, S. Sheldon, J. M. Chow, & J. M. Gambetta, *Efficient Z gates for quantum computing*, Phys. Rev. A **96**, 022330, 2017, DOI [10.1103/PhysRevA.96.022330](https://doi.org/10.1103/PhysRevA.96.022330)；单比特旋转约定见 M. A. Nielsen & I. L. Chuang, 2010, §4.2）：零附加模拟脉冲时长是理想脉冲调度约定，不等于零经典数字延迟或绝对 $0\%$ 错误率（实际硬件仍受相位寄存器量化、混频器偏置与退相干限制）。
2. **共振脉冲面积公式的前提**：$\theta = \int_0^T \Omega(t)\,dt$ 依赖载频共振（$\omega_d = \omega_0$）、单脉冲内相位固定、孤立二能级模型（忽略向 $\lvert 2\rangle$ 泄漏及 DRAG 修正）与旋波近似（$\Omega \ll \omega_0$）。若存在相位调制 $\varphi(t)$ 或失谐 $\Delta(t) \neq 0$，生成元一般不再对易，须保留时间排序（相位固定且包络与失谐均恒定时虽仍沿固定倾斜轴对易，但不再满足共振赤道面积公式）。
:::

::: {.viz src="pulse-area-virtual-z" preset="detune" height="500"}
**失谐时，面积不再说了算。** 同一个面积 $\pi/2$ 的高斯包络，驱动频率偏了 $5\,\mathrm{MHz}$：紫色的转轴倾出赤道并随包络晃动：紫色虚线是轴端走过的路，在包络峰值处离赤道最近，倾出 $12^\circ$；脉冲结束时包络归零，淡色的转轴回到竖直。琥珀色的态没有停在白色虚线（不失谐）的终点上，两点之间的白色短弧标出差了约 $26^\circ$。页面把脉冲切成上千小段按时间次序相乘，这是数值演示。
:::

到这里，我们已经看到了一个意味深长的趋势：原本以为必须靠物理外力去硬推量子态的 $Z$ 门，其实只需要**移动观察者自己的参考系注意力（相位基准）**就能零耗时完成。如果沿着这个方向再往前推到极致——**我们能不能干脆连所有的单比特门和多比特门都不再去“硬推”量子态，而是先铺好一张静止的纠缠网络，仅仅靠观察者一步步移动测量视线（注意力方向），就把整场通用量子计算全部算完？** 让我们推开第三部收官之章——[第十二章](ch12-measurement-computation-and-gradients.md)的大门。

::: {.viz src="pulse-area-virtual-z" height="560"}
脉冲面积与虚拟 $Z$ 的完整实验室：拖包络的顶与右端改面积和时长，改驱动相位、失谐与虚拟 $Z$ 的角度，加第二个脉冲并换序，或在实验室系与旋转系之间切换。绿色框只引用本章用 Lean 验证的定理；面积律与虚拟 $Z$ 调度是文献结果，未在本书形式化。
:::
