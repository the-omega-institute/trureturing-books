# 附录 I 量子信息散度、逆测试可达性、子熵与近似恢复对偶 {#sec-appendix-i}

在正文各卷中，我们已经从几条相交的几何线索触及了不可逆量子过程的信息账本：[第 4 章](ch04-decoherence.md)将退相干与量子噪声看作把球面纯态拉入球内混合态弦的收缩与捏合；[第 8 章](ch08-erasure-and-time-arrows.md)追踪了状态可区分性在擦除与粗粒化下的单调耗散；[第 13 章](ch13-entanglement-and-chsh.md)用关联几何区分了可分凸包与量子纠缠；[第 14 章](ch14-cloning-codes-and-braids.md)及其[§14.3](ch14-s03-logical-recovery.md)则在正交综合征子空间内给出了等距逻辑恢复。一旦追问这些局部图像背后的定量变分边界——**两个非对易正规正泛函之间的凸散度能否由一个具体的经典逆测试达到？多组正定矩阵在几何平均意义下的运输重心如何检验唯一最优？经典—量子系综每次测量究竟能读出多少可提取信息、留下多少猜测误差？只在一个投影子空间上完备的恢复算子族如何补全为全空间上的迹保持量子通道？而当目标算子落在无纠缠可分锥之外时，又如何不靠试错搜索而直接给出严格分离的对偶残差证书？**——就需要把散度可达性、矩阵运输几何、子熵界、通道补全与凸锥残差对偶放在同一张审视台面上逐环核验。

为保持严格的认识论边界，本附录在展开之前先行声明范围契约：下文 I.1–I.5 依次建立**一般凸逆测试的扩展值最小代价可达性**、**正定矩阵 Bures–Wasserstein 重心的对偶平衡证书**、**经典—量子条件子熵与猜测误差界**、**投影支撑 Kraus 族的重置通道补全**以及**可分锥最近点的规范负残差见证**。这五节在概念上沿着“变分可达表示 $\to$ 正定矩阵运输几何 $\to$ 可读信息与猜测下界 $\to$ 子空间通道构造性补全 $\to$ 锥逼近不可达分离证书”的脉络递进；附录标题中的“近似恢复对偶”指明的是将**可实现通道构造**（I.4）与**凸锥逼近障碍的对偶见证**（I.5）并置对照的问题方向，**并不声称**本组冻结定理已经证明了任意量子通道的统一近似恢复主定理，也未证明 I.4 的重置补全与 I.5 的可分锥残差构成同一个恢复优化问题的原始—对偶配对。各节的定义域、载体维数与总函数边界将在 I.6 节集中审计。I.7 另收第 39 章三处手工推导的证明，独立于上述五项结果，也不属于标题所列的主题。I.8 证明第 39 章关于 $\mathbb{Q}^3$ 射线上概率的断言，I.9 证明其中关于 $\mathbb{Q}^n$（$n\ge4$）射线的断言，I.10 收第 38 章 §38.26 中两条探针界的证明，I.11 证明第 39 章 §39.18 关于存活概率所需能级数的断言，I.12 证明第 39 章 §39.3 关于奇数维中两两不相关设置个数的断言，I.13 证明第 39 章关于 $\mathbb{Q}(i)^n$ 射线的断言，I.14 给出第 39 章 §39.2 中现场势代价的常数，I.15 证明第 39 章 §39.13 关于完全捏合钟间隔的两个数，I.16 讨论第 38 章 §38.19 中两本对偶账本之和在实振幅下的最大值，I.17 证明第 38 章 §38.46 中部分积三角形压缩层数的判据，I.18 证明第 39 章 §39.19 关于 $\mathbb{Q}^3$ 上有一条射线概率为 $1$ 时权重形式的断言，I.19 把它推广到 $\mathbb{Q}(i)^3$，十二节同样独立于上述五项结果。

---

## I.1 一般凸逆测试的扩展值最小代价可达性 {#sec-appendix-i-1}

在有限维经典概率中，比较两个分布 $p, q$ 的 $f$-散度 $D_f(p \| q) = \sum_x q(x)\,f\bigl(p(x)/q(x)\bigr)$ 衡量了它们偏离成比例关系的凸曲率代价。进入量子理论乃至无限维算子代数后，将经典对数似然比提升到非对易算子的一条基本途径是**逆测试（reverse test）**：寻找一个经典可测空间 $(X, \mu)$、一对几乎处处非负的可积密度 $(p, q)$ 以及一个保正、保单位质量且输出序正规泛函的经典到量子制备映射 $\Gamma$，使得 $\Gamma(p) = \rho$ 且 $\Gamma(q) = \sigma$，再用输入侧的经典凸透视代价从上方逼近量子散度（所有逆测试代价的下确界是 K. Matsumoto 的极大 $f$-散度；取 $f(x) = x\ln x$ 时为 Belavkin–Staszewski 相对熵，$\rho, \sigma$ 不对易时一般严格大于 Umegaki 相对熵）。真正的分析难点在于：当候选可测空间 $(X, \mu)$ 遍历任意给定的宇宙层级、且凸函数 $f$ 只在开正半轴 $(0, \infty)$ 上定义良好的凸性时，所有可达逆测试代价的下确界究竟只是一个抽象逼近极限，还是必定能在标准后验区间 $[0, 1]$ 上由某个正则有限测度与连续正规正映射**精确达到**？

先在最透明的交换两点代数上亲手算一遍这一后验重参数化机制。取 $H = \mathbb{C}^2$ 上的对角交换冯·诺依曼代数 $M \cong \mathbb{C} \oplus \mathbb{C}$，两个正线性泛函由对角权给出：

$$
\rho = \left(\frac{1}{3},\, \frac{2}{3}\right), \qquad \sigma = \left(\frac{2}{3},\, \frac{1}{3}\right), \qquad \rho + \sigma = (1,\, 1).
$$

在总质量泛函 $\rho + \sigma$ 下，两个极小投影上的总质量各为 $1$（总和 $(\rho + \sigma)(1) = 2$），而 $\rho$ 相对于 $\rho + \sigma$ 的**后验坐标** $t = \frac{d\rho}{d(\rho + \sigma)} \in [0, 1]$ 分别落在 $t_1 = 1/3$ 与 $t_2 = 2/3$，互补密度 $1 - t$ 则落在 $2/3$ 与 $1/3$。于是区间 $[0, 1]$ 上的标量矩测度就是两个单位原子之和 $\nu = \delta_{1/3} + \delta_{2/3}$：对常数 $1$ 积分恢复总质量 $1 + 1 = 2$，对坐标函数 $t$ 与 $1 - t$ 加权制备则精确还原 $\rho$ 与 $\sigma$。现在取在 $(0, \infty)$ 上凸的相对熵生成函数 $f(x) = x \ln x$，其在基准点 $x = 1$ 处满足 $f(1) = 0$、右导数 $f'_+(1) = 1$，二阶导数对应的曲率测度为 $(0, \infty)$ 上的 $d\kappa_f(s) = s^{-1}\,ds$。为避免在 $p = 0$ 或 $q = 0$ 的奇异支撑处直接写出未定义的比值或对数，用 $x = 1$ 处的仿射切线加上双侧折页曲率余项来书写闭透视核：当 $p/q \le 1$ 时（如第一点 $p_1 = 1/3,\, q_1 = 2/3$），仅 $(0, 1]$ 侧折页非零，给出

$$
(p_1 - q_1) + \int_{p_1/q_1}^{1} \frac{s q_1 - p_1}{s}\,ds = (p_1 - q_1) + (q_1 - p_1) + p_1 \ln\frac{p_1}{q_1} = -\frac{1}{3}\ln 2;
$$

当 $p/q > 1$ 时（如第二点 $p_2 = 2/3,\, q_2 = 1/3$），仅 $(1, \infty)$ 侧折页非零，给出

$$
(p_2 - q_2) + \int_{1}^{p_2/q_2} \frac{p_2 - s q_2}{s}\,ds = (p_2 - q_2) + p_2 \ln\frac{p_2}{q_2} - (p_2 - q_2) = \frac{2}{3}\ln 2.
$$

两点相加得到总代价 $-\frac{1}{3}\ln 2 + \frac{2}{3}\ln 2 = \frac{1}{3}\ln 2$。任何其他能制备出同一对 $(\rho, \sigma)$ 的经典源经条件期望合并到后验坐标 $t \in [0, 1]$ 时，凸性都不会令闭透视代价增大，因此这枚集中于 $\{1/3, 2/3\}$ 的两原子矩族直接达到了扩展值下确界 $\frac{1}{3}\ln 2 > -\infty$。

将上述结构精确化为以下分析对象：

1. **序正规泛函与冯·诺依曼代数载体**：设 $H$ 为完备复希尔伯特空间，$M$ 为 $H$ 上的具体冯·诺依曼代数（视为含幺 $C^*$-子代数），记 $M^*$ 为其连续线性对偶空间。连续线性泛函 $\varphi \in M^*$ 称为**序正规**，若对 $M$ 中任意非空、向上有向的正元子集 $s$（满足 $\forall x \in s,\; 0 \le x$）及其最小上界 $a$，以及任意 $\varepsilon > 0$，总存在 $b \in s$ 使得一切满足 $b \le x$ 的 $x \in s$ 均有 $\|\varphi(a - x)\| < \varepsilon$。定理假设 $\rho, \sigma \in M^*$ 均为正泛函（对一切 $a \ge 0$ 有 $\rho(a) \ge 0$ 且 $\sigma(a) \ge 0$），且和泛函 $\rho + \sigma$ 为序正规泛函。
2. **正半轴凸生成元与闭透视扩展值代价**：设函数 $f : \mathbb{R} \to \mathbb{R}$ 在开正半轴 $(0, \infty)$ 上实凸（$f$ 在 $(-\infty, 0]$ 上的取值完全不进入后续构造）。其右导数 $f'_+(x)$ 在 $(0, \infty)$ 上单调且右连续，从而诱导出 $(0, \infty)$ 上的 Borel 曲率测度 $\kappa_f$。对任意 $u, v \in \mathbb{R}$，定义双侧折页曲率余项（取值于 $[0, +\infty]$）：

   $$
   R_f(u, v) := \int_{(0, 1]} (t v - u)_+\,d\kappa_f(t) + \int_{(1, \infty)} (u - t v)_+\,d\kappa_f(t),
   $$

   其中 $(r)_+ := \max(r, 0)$ 将非正实数截断为 $0$。对可测空间 $\alpha$ 上的测度 $\nu$ 与实函数 $p, q : \alpha \to \mathbb{R}$，定义取值于扩展实数系 $[-\infty, +\infty]$ 的**闭透视代价**：

   $$
   C_f(\nu; p, q) := \int_\alpha \bigl(f(1)\,q(x) + f'_+(1)\,(p(x) - q(x))\bigr)\,d\nu(x) + \int_\alpha R_f(p(x), q(x))\,d\nu(x).
   $$

   两项分别由实 Bochner 积分与非负扩展实数 Lebesgue 积分给出，无需在零点处计算未定义的商或对数；当曲率余项积分发散时，代价合法地取 $+\infty$。
3. **后验矩相容族与正规 $L^1$ 逆测试**：记紧区间 $I := [0, 1]$，后验坐标函数为 $\operatorname{id}(t) = t$。一个后验矩相容族 $F \in \mathcal{F}(\rho, \sigma)$ 是 $\mathbb{C}$-线性映射 $F : C([0, 1], \mathbb{C}) \to M^*$，将逐点非负连续函数映为正泛函，并满足两条边界矩等式 $F(1) = \rho + \sigma$ 与 $F(\operatorname{id}) = \rho$（由线性性自动推出 $F(1 - \operatorname{id}) = \sigma$）。对紧支实连续函数 $u \mapsto \operatorname{Re}\bigl(F(u)(1)\bigr)$ 应用 Riesz–Markov–Kakutani 表示定理，即得 $[0, 1]$ 上的标量 Borel 测度 $\nu_F$，其族代价定义为

   $$
   C_f(F) := C_f\bigl(\nu_F;\, t \mapsto t,\, t \mapsto 1 - t\bigr).
   $$

   另一方面，给定可测空间 $(X, \mu)$，一个**正规 $L^1$ 制备**是 $\mathbb{C}$-线性映射 $\Gamma_0 : L^1(\mu; \mathbb{C}) \to M^*$，它将 $\mu$-几乎处处非负函数映为正泛函、满足质量恒等式 $\Gamma_0(h)(1) = \int_X h\,d\mu$，且每个输出 $\Gamma_0(h)$ 均为序正规泛函。一个**正规 $L^1$ 逆测试**则由一个正规 $L^1$ 制备配上一对可测、$\mu$-可积、$\mu$-几乎处处非负的实函数 $p, q : X \to \mathbb{R}$ 组成，使得 $\Gamma_0(p) = \rho$ 且 $\Gamma_0(q) = \sigma$。在固定集合论宇宙层级内遍历一切可测空间 $(X, \mu)$（$\mu$ 为 $\sigma$-有限测度）、正规 $L^1$ 制备及制备 $(\rho, \sigma)$ 的非负密度对 $(p, q)$，所得闭透视代价集合记为 $\mathcal{A}_f(\rho, \sigma) \subseteq [-\infty, +\infty]$。

::: {.theorem #thm-appi-reverse-test-attainment lean="D5/S3/Quantum/Divergence/GeneralConvexReverseTestAttainment.original_reverse_test_extended_attainment" title="一般凸逆测试的扩展值最小代价可达性"}
设 $H$ 为完备复希尔伯特空间，$M$ 为 $H$ 上的具体冯·诺依曼代数，$\rho, \sigma \in M^*$ 为正泛函且 $\rho + \sigma$ 为序正规泛函。则对任意在开正半轴 $(0, \infty)$ 上凸的实函数 $f : \mathbb{R} \to \mathbb{R}$，存在后验矩相容族 $F \in \mathcal{F}(\rho, \sigma)$，同时满足以下性质：

1. **族代价达到扩展值下确界**：

   $$
   C_f(F) = \inf \mathcal{A}_f(\rho, \sigma);
   $$

2. **下界非退化与零态归零**：$\inf \mathcal{A}_f(\rho, \sigma) > -\infty$，且若 $\rho = 0$ 与 $\sigma = 0$ 同时成立，则 $\inf \mathcal{A}_f(\rho, \sigma) = 0$；
3. **测度正则性与有限性**：标量矩测度 $\nu_F$ 为 $[0, 1]$ 上的正则有限 Borel 测度（将其提升至候选逆测试所在宇宙层级后仍为有限测度 $\mu_F$）；
4. **达到下确界的正规 $L^1$ 逆测试实现**：在测度空间 $([0, 1], \mu_F)$ 上存在以 $p(t) = t$ 与 $q(t) = 1 - t$ 为密度函数的正规 $L^1$ 逆测试，制备 $(\rho, \sigma)$ 且满足

   $$
   C_f(\mu_F; p, q) = \inf \mathcal{A}_f(\rho, \sigma);
   $$

5. **区间 $L^1$ 上的压缩正规正算子延拓**：存在有界复线性算子

   $$
   \Gamma : L^1\bigl([0, 1], \nu_F; \mathbb{C}\bigr) \longrightarrow M^*,
   $$

   使得对所有 $g \in C([0, 1], \mathbb{C})$ 有 $\Gamma([g]_{L^1}) = F(g)$；对所有 $h \in L^1(\nu_F; \mathbb{C})$，输出 $\Gamma(h)$ 序正规且满足质量恒等式 $(\Gamma h)(1) = \int_0^1 h(t)\,d\nu_F(t)$；若 $h$ 关于 $\nu_F$ 几乎处处非负，则 $\Gamma(h)$ 为正泛函；算子范数满足 $\|\Gamma\| \le 1$；且在后验坐标函数上精确制备目标泛函：

   $$
   \Gamma([\operatorname{id}]_{L^1}) = \rho, \qquad \Gamma([1 - \operatorname{id}]_{L^1}) = \sigma.
   $$

:::

::: proof
证明分为下界归约与正规实现两步。首先，对任意候选 $\sigma$-有限可测空间 $(X, \mu)$ 上的正规 $L^1$ 制备及非负密度 $(p, q)$，利用源总质量 $m(x) = p(x)_+ + q(x)_+$ 对测度作正规化，并沿后验比值映射 $p/(p+q) \in [0, 1]$ 将源测度推前到紧区间 $[0, 1]$；由 $f$ 在 $(0, \infty)$ 上的曲率折页表示与凸函数 Jensen 单调性，后验归并所得的矩族代价不超过原始候选逆测试的闭透视代价，而可积仿射基线与非负曲率余项积分保证下确界不可能落到 $-\infty$（当 $\rho = \sigma = 0$ 时零测度直接给出代价 $0$）。其次，在具体冯·诺依曼代数 $M$ 上，利用 $\rho + \sigma$ 的序正规性与曲棍球棒（hockey-stick）谱分解族构造相容的后验矩族 $F \in \mathcal{F}(\rho, \sigma)$，由紧区间上正线性泛函的 Riesz 表示提取正则有限测度 $\nu_F$。因连续函数在 $L^1(\nu_F)$ 中稠密，且正分解下泛函范数受 $L^1$ 范数压缩控制（$\|F(g)\| \le \|g\|_{L^1(\nu_F)}$），可将 $F$ 唯一连续延拓为满足 $\|\Gamma\| \le 1$、保正、保积分质量且保持序正规性的有界线性算子 $\Gamma$，其在 $\operatorname{id}$ 与 $1 - \operatorname{id}$ 的 $L^1$ 类上分别还原 $\rho$ 与 $\sigma$。最后将 $[0, 1]$ 上的测度无损嵌入候选逆测试所在宇宙层级，即得精确达到扩展值下确界的正规 $L^1$ 逆测试。完整证明由 Lean 内核检查。
:::

审读 [@thm-appi-reverse-test-attainment] 时必须守住三条边界：第一，“扩展值可达”是指某个具体逆测试的代价等于 $[-\infty, +\infty]$ 中的下确界并排除了 $-\infty$，**绝不蕴涵**该最小代价必然有限——当 $\rho$ 不受 $\sigma$ 适当控制时，下确界与最小族代价可以同时等于 $+\infty$；第二，最优标量测度 $\nu_F$ 是 $[0, 1]$ 上的正则有限 Borel 测度，定理**不声称**它在一般无限维代数上必为有限个离散原子之和；第三，存在性依赖非构造分析延拓，不提供计算最优逆测试的数值算法。

---

## I.2 Bures–Wasserstein 重心的对偶证书 {#sec-appendix-i-2}

如果说 I.1 处理的是算子代数上两个正泛函沿标量后验比值的纵向凸比较，那么在有限维正定矩阵锥内部横向融合多组量子协方差或忠实正定态时，自然浮现的黎曼运输度规便是 **Bures–Wasserstein 距离**。给定有限个严格正定矩阵 $A_1, \dots, A_n$ 与严格正概率权重 $w_1, \dots, w_n$，算术平均 $\sum_j w_j A_j$ 会无视非对易谱方向的旋转耦合而高估体积；真正的运输重心应当最小化加权平方 Bures–Wasserstein 距离 $\sum_j w_j\,d_{\mathrm{BW}}(X, A_j)^2$。然而，重心的矩阵方程高度非线性——一旦有人递来一个候选正定矩阵 $W$ 与一组正定运输算子 $T_j$，我们需要一张纯代数的**对偶平衡证书**，一步判定 $W$ 就是正定锥内唯一全局最优点。

先在 $1 \times 1$ 正定标量矩阵（$m = 1,\, n = 2$）上手算这一证书的几何威力。取两个正数矩阵 $A_1 = [1]$、$A_2 = [9]$ 与等权 $w_1 = w_2 = 1/2$。在一维正实轴 $x, a > 0$ 上，矩阵半幂就是算术平方根 $\sqrt{x}$，Bures–Wasserstein 距离退化为平方根欧氏距离

$$
d_{\mathrm{BW}}(x, a) = \sqrt{x + a - 2\sqrt{x a}} = \lvert\sqrt{x} - \sqrt{a}\rvert.
$$

考察候选重心 $W = [4] > 0$ 以及两个正定运输因子 $T_1 = [1/2] > 0$、$T_2 = [3/2] > 0$。逐项核验两条证书恒等式：

$$
T_1 W T_1 = \frac{1}{2}\cdot 4 \cdot \frac{1}{2} = 1 = A_1, \qquad T_2 W T_2 = \frac{3}{2}\cdot 4 \cdot \frac{3}{2} = 9 = A_2, \qquad w_1 T_1 + w_2 T_2 = \frac{1}{2}\cdot\frac{1}{2} + \frac{1}{2}\cdot\frac{3}{2} = 1.
$$

现在对任意竞争正数 $x > 0$ 展开加权平方距离目标：

$$
\frac{1}{2}\bigl(\sqrt{x} - 1\bigr)^2 + \frac{1}{2}\bigl(\sqrt{x} - 3\bigr)^2 = \bigl(\sqrt{x} - 2\bigr)^2 + 1 \ge 1,
$$

当且仅当 $\sqrt{x} = 2$（即 $x = 4 = W$）时取到严格唯一最小值 $1$！注意若误用朴素算术平均 $X_{\mathrm{arith}} = \frac{1 + 9}{2} = 5$，目标值变为 $(\sqrt{5} - 2)^2 + 1 = 10 - 4\sqrt{5} \approx 1.0557 > 1$；对偶平衡条件 $\sum_j w_j T_j = 1$ 恰恰在平方根切空间上抵消了一阶变分项，把非线性最小化直接锁死在 $W = 4$ 处。

在任意阶数 $m \in \mathbb{N}$ 的复矩阵空间 $M_m(\mathbb{C})$ 上，相关对象精确定义如下：

1. **连续函数演算幂与 Bures–Wasserstein 距离**：对矩阵 $X \in M_m(\mathbb{C})$ 与实指数 $p \in \mathbb{R}$，谱幂 $X^p$ 由连续函数演算给出（对 $p = 1/2$ 即矩阵平方根 $X^{1/2}$）。两矩阵 $A, B \in M_m(\mathbb{C})$ 的 **Bures–Wasserstein 距离**定义为

   $$
   d_{\mathrm{BW}}(A, B) := \sqrt{\operatorname{Re}\operatorname{Tr}(A + B) - 2\,\operatorname{Re}\operatorname{Tr}\!\left(\bigl(A^{1/2} B A^{1/2}\bigr)^{1/2}\right)},
   $$

   其中实平方根在正定输入上取非负算术平方根（对负实数取 $0$ 的总函数延拓在正定锥内部恒不触发）。
2. **形式重心选择算子**：给定权重 $w_1, \dots, w_n \in \mathbb{R}$ 与矩阵族 $A_1, \dots, A_n \in M_m(\mathbb{C})$，重心选择算子 $\operatorname{Bary}_{\mathrm{BW}}(w, A)$ 在正定锥内选取一个严格正定矩阵 $X \succ 0$，使其对一切严格正定矩阵 $Y \succ 0$ 均满足

   $$
   \sum_{j=1}^{n} w_j\,d_{\mathrm{BW}}(X, A_j)^2 \le \sum_{j=1}^{n} w_j\,d_{\mathrm{BW}}(Y, A_j)^2.
   $$

   在确立正定锥内存在唯一最小点之后，这一由 Hilbert 选择给出的总函数便精确收束为唯一重心。

::: {.theorem #thm-appi-bures-dual-barycenter lean="D5/S3/Quantum/Matrix/BuresWassersteinTransport.finite_barycenter_of_dual" title="Bures–Wasserstein 重心的对偶证书"}
设 $m, n \in \mathbb{N}$，权重 $w_1, \dots, w_n \in \mathbb{R}$ 满足对一切 $j$ 有 $w_j > 0$ 且 $\sum_{j=1}^n w_j = 1$（该归一等式蕴涵 $n \ge 1$）。设复矩阵 $A_1, \dots, A_n, T_1, \dots, T_n, W \in M_m(\mathbb{C})$ 满足以下严格正定性与对偶运输平衡条件：

1. 对每个 $j = 1, \dots, n$，$A_j \succ 0$ 且 $T_j \succ 0$，并且 $W \succ 0$；
2. **运输配对恒等式**：对每个 $j = 1, \dots, n$，有 $T_j W T_j = A_j$；
3. **加权平衡恒等式**：$\sum_{j=1}^n w_j T_j = I_m$。

则以下三条结论同时成立：

1. **正定锥内的全局最优性**：对任意严格正定矩阵 $X \succ 0$，

   $$
   \sum_{j=1}^n w_j\,d_{\mathrm{BW}}(W, A_j)^2 \le \sum_{j=1}^n w_j\,d_{\mathrm{BW}}(X, A_j)^2;
   $$

2. **正定锥内的严格唯一性**：对任意严格正定矩阵 $X \succ 0$，

   $$
   \sum_{j=1}^n w_j\,d_{\mathrm{BW}}(X, A_j)^2 \le \sum_{j=1}^n w_j\,d_{\mathrm{BW}}(W, A_j)^2 \iff X = W;
   $$

3. **重心选择算子定值**：$\operatorname{Bary}_{\mathrm{BW}}(w, A) = W$。
:::

::: proof
在严格正定假设下，对每个指标 $j$，将 $A_j = T_j W T_j$ 代入 $W$ 处的保真交叉项 $\bigl(W^{1/2} A_j W^{1/2}\bigr)^{1/2} = \bigl((W^{1/2} T_j W^{1/2})^2\bigr)^{1/2} = W^{1/2} T_j W^{1/2}$，两边取迹实部得 $\operatorname{Re}\operatorname{Tr}\bigl((W^{1/2} A_j W^{1/2})^{1/2}\bigr) = \operatorname{Re}\operatorname{Tr}(W T_j)$。对任意正定竞争矩阵 $X \succ 0$，以正定算子 $T_j$ 为对偶标尺应用矩阵保真运输不等式与算子 Young 等号刚性，得交叉迹上界 $2\,\operatorname{Re}\operatorname{Tr}\bigl((X^{1/2} A_j X^{1/2})^{1/2}\bigr) \le \operatorname{Re}\operatorname{Tr}(X T_j + T_j^{-1} A_j) = \operatorname{Re}\operatorname{Tr}(X T_j + W T_j)$，且等号成立具有严格刚性。用严格正权重 $w_j > 0$ 对 $j$ 求和，并代入平衡条件 $\sum_j w_j T_j = I_m$ 与归一条件 $\sum_j w_j = 1$，线性项 $\sum_j w_j\,\operatorname{Re}\operatorname{Tr}(X T_j) = \operatorname{Re}\operatorname{Tr}(X)$ 与目标函数中的 $\operatorname{Re}\operatorname{Tr}(X)$ 精确相消，直接推出 $\sum_j w_j\,d_{\mathrm{BW}}(W, A_j)^2 \le \sum_j w_j\,d_{\mathrm{BW}}(X, A_j)^2$；一旦反向不等式成立，由于每个 $w_j > 0$，每一项运输不等式都必须取等，算子 Young 刚性迫使 $X = W$。最后，$W$ 自身严格正定且是正定锥内的唯一极小元，故重心选择算子 $\operatorname{Bary}_{\mathrm{BW}}(w, A)$ 必等于 $W$。完整证明由 Lean 内核检查。
:::

注意 [@thm-appi-bures-dual-barycenter] 的精确管辖范围：它是一条**有证书充分性与唯一性定理**——给定正定元组 $(W, T)$ 满足 $T_j W T_j = A_j$ 与 $\sum_j w_j T_j = I_m$ 时，保证正定域内的唯一极小化。它并未从零构造该对偶证书的求解算法，也不将无条件唯一性外推到含零特征值的奇异半正定矩阵边界。

---

## I.3 条件子熵与猜测概率的界 {#sec-appendix-i-3}

前两节刻画了量子态之间的比较散度与正定运输中心；但当观察者面对一个有限经典标签 $x \in X$ 制备的量子态系综 $\{p(x), \rho_x\}$，且只被允许在接收端 $B$ 执行一次正算子值测量（POVM）去猜测隐含标签 $x$ 时，什么信息量直接约束了最优猜测成功率 $p_{\mathrm{guess}}$？冯·诺依曼熵给出的是渐近多拷贝编码极限（Holevo 界方向），而在单拷贝紧致下界方向上，Jozsa–Robb–Wootters **子熵（subentropy）** $Q(\rho)$ 则刻画了沿随机正交测量方向平均可提取的互信息下界。本节展示：经典—量子联合记录态相对于边缘混合态的**条件子熵**，从下方精确夹住了单次猜测错误率 $1 - p_{\mathrm{guess}}$ 与负对数猜测界 $-\ln p_{\mathrm{guess}}$。

先在双标签单量子比特系综（$X = \{0, 1\},\, p(0) = p(1) = 1/2,\, |B| = 2$）上亲手推演两个极端情形，同时看清为什么子熵必须用行列式积分定义而不能草率套用朴素谱差公式。对矩阵 $A$，子熵核为 $k_A(t) = \frac{t}{1+t} - \frac{1}{\operatorname{Re}\det(I + t^{-1} A)}$（$t > 0$），矩阵子熵为 $Q(A) = \int_0^\infty k_A(t)\,dt$：

- 对任意秩一纯态（如 $|0\rangle\langle 0| = \operatorname{diag}(1, 0)$），$\det(I + t^{-1}\operatorname{diag}(1, 0)) = 1 + t^{-1} = \frac{1+t}{t}$，倒数恰好等于 $\frac{t}{1+t}$，核函数恒为 $0$，故 $Q(|0\rangle\langle 0|) = 0$。
- 对等权二重简并谱（如最大混合态 $\operatorname{diag}(1/2, 1/2)$），两个特征值相等 $\lambda_1 = \lambda_2 = 1/2$：教科书中常见的互异特征值分式和 $-\sum_i \bigl(\prod_{j \neq i}\frac{\lambda_i}{\lambda_i - \lambda_j}\bigr)\lambda_i\ln\lambda_i$ 在此处会出现分母为零的奇点，但行列式积分核完全光滑：

  $$
  k_{\operatorname{diag}(1/2, 1/2)}(t) = \frac{t}{1 + t} - \frac{1}{(1 + \frac{1}{2t})^2} = \frac{t}{1 + t} - \frac{4 t^2}{(2t + 1)^2}.
  $$

  直接求原函数可得 $\frac{d}{dt}\!\left[\ln\frac{2t + 1}{t + 1} + \frac{1}{2(2t + 1)}\right] = \frac{2}{2t + 1} - \frac{1}{t + 1} - \frac{1}{(2t + 1)^2} = \frac{t}{1 + t} - \frac{4 t^2}{(2t + 1)^2}$，因此从 $t \to 0^+$ 到 $t \to +\infty$ 积分给出精确闭式值

  $$
  Q\bigl(\operatorname{diag}(1/2, 1/2)\bigr) = \left[\ln\frac{2t + 1}{t + 1} + \frac{1}{2(2t + 1)}\right]_{0}^{\infty} = \ln 2 - \frac{1}{2} \approx 0.1931.
  $$

有了这两个基准数值，两个极端系综一目了然：

1. **等权正交纯态系综** $\rho_0 = |0\rangle\langle 0|$，$\rho_1 = |1\rangle\langle 1|$：经典—量子联合记录态 $\rho_{XB} = \frac{1}{2}|0\rangle\langle 0|\otimes |0\rangle\langle 0| + \frac{1}{2}|1\rangle\langle 1|\otimes |1\rangle\langle 1|$ 的非零特征值为 $(1/2, 1/2)$（零特征值对 $\det(I + t^{-1}A)$ 仅贡献因子 $1$），故 $Q(\rho_{XB}) = \ln 2 - \frac{1}{2}$；而接收端边缘混合态 $\bar{\rho}_B = \frac{1}{2}|0\rangle\langle 0| + \frac{1}{2}|1\rangle\langle 1| = \operatorname{diag}(1/2, 1/2)$ 同样有 $Q(\bar{\rho}_B) = \ln 2 - \frac{1}{2}$。两者相减得条件子熵 $Q(X \mid B)_{\mathrm{sub}} = 0$。与此同时，正交投影测量 $M_0 = |0\rangle\langle 0|,\, M_1 = |1\rangle\langle 1|$ 百发百中，$p_{\mathrm{guess}} = 1$，不等式链收紧为 $0 \le 0 \le 0$。
2. **等权全同纯态系综** $\rho_0 = \rho_1 = |0\rangle\langle 0|$：联合记录态 $\rho_{XB} = \operatorname{diag}(1/2, 1/2) \otimes |0\rangle\langle 0|$ 的非零谱仍为 $(1/2, 1/2)$，故 $Q(\rho_{XB}) = \ln 2 - \frac{1}{2}$；但边缘混合态 $\bar{\rho}_B = |0\rangle\langle 0|$ 是纯态，$Q(\bar{\rho}_B) = 0$，于是条件子熵跃升为 $Q(X \mid B)_{\mathrm{sub}} = \ln 2 - \frac{1}{2} \approx 0.1931$。此时任何完备 POVM 满足 $M_0 + M_1 = I_2$，猜测成功率恒为 $\frac{1}{2}\operatorname{Re}\operatorname{Tr}((M_0 + M_1)|0\rangle\langle 0|) = \frac{1}{2}$，即 $p_{\mathrm{guess}} = 1/2$，不等式链精确呈现为

   $$
   \ln 2 - \frac{1}{2} \approx 0.1931 \;\le\; 1 - \frac{1}{2} = \frac{1}{2} \;\le\; -\ln\frac{1}{2} = \ln 2 \approx 0.6931.
   $$

现列出以下精确定义（其中 $X, B$ 为有限指标集）：

1. **有限维密度态与经典—量子记录态**：在有限维矩阵 $C^*$-代数 $M_B(\mathbb{C})$ 上，密度态集合记为 $\mathcal{D}(B) := \{\rho \in M_B(\mathbb{C}) \mid \rho \succeq 0 \land \operatorname{Tr}(\rho) = 1\}$。给定非负归一概率分布 $p : X \to \mathbb{R}$（$\forall x,\; p(x) \ge 0$ 且 $\sum_{x \in X} p(x) = 1$，后者自动蕴涵 $X$ 非空）与条件态族 $\rho : X \to \mathcal{D}(B)$（迹为 $1$ 自动蕴涵 $B$ 非空），边缘混合态为 $\bar{\rho}_B := \sum_{x \in X} p(x)\,\rho_x \in \mathcal{D}(B)$；以正交基指针态 $|x\rangle\langle x|$ 与张量积构成的经典—量子记录态为

   $$
   \rho_{XB} := \sum_{x \in X} p(x)\,\bigl(|x\rangle\langle x| \otimes \rho_x\bigr) \in \mathcal{D}(X \times B).
   $$

2. **矩阵子熵与条件子熵**：对有限阶复矩阵 $A$，定义子熵核与正半轴积分：

   $$
   k_A(t) := \frac{t}{1 + t} - \Bigl(\operatorname{Re}\det\bigl(I + t^{-1} A\bigr)\Bigr)^{-1}, \qquad Q(A) := \int_{0}^{\infty} k_A(t)\,dt,
   $$

   并定义经典—量子**条件子熵**为

   $$
   Q(X \mid B)_{\mathrm{sub}} := Q(\rho_{XB}) - Q(\bar{\rho}_B).
   $$

3. **POVM 猜测成功率与最优猜测概率**：对算子族 $M = \{M_x\}_{x \in X} \subseteq M_B(\mathbb{C})$，定义成功概率泛函

   $$
   P_{\mathrm{succ}}(p, \rho; M) := \sum_{x \in X} p(x)\,\operatorname{Re}\operatorname{Tr}(M_x \rho_x).
   $$

   遍历全体合法 POVM（满足对一切 $x$ 有 $M_x \succeq 0$ 且 $\sum_{x \in X} M_x = I_B$），最优**猜测概率**定义为条件上确界 $p_{\mathrm{guess}}(p, \rho) := \sup_M P_{\mathrm{succ}}(p, \rho; M)$。由于可取把单位算子集中于某一正权标签 $x_0$（$p(x_0) > 0$）的平凡 POVM，且对一切合法 POVM 成功率均不超过 $\sum_x p(x) = 1$，该集合非空、有上界且满足 $0 < p_{\mathrm{guess}}(p, \rho) \le 1$；因此下方结论中的 $\ln p_{\mathrm{guess}}(p, \rho)$ 严格落在正实轴标准自然对数域内，不触发实对数在非正输入上的总函数延拓。

::: {.theorem #thm-appi-subentropy-guessing lean="D5/S3/Quantum/Subentropy/POVMGram.cq_conditional_subentropy_guessing" title="条件子熵与猜测概率的界"}
设 $X, B$ 为有限指标集，$p : X \to \mathbb{R}$ 满足对一切 $x \in X$ 有 $p(x) \ge 0$ 且 $\sum_{x \in X} p(x) = 1$，$\rho : X \to \mathcal{D}(B)$ 为有限密度态系综。则经典—量子条件子熵与最优猜测概率满足双层不等式：

$$
Q(X \mid B)_{\mathrm{sub}} \;\le\; 1 - p_{\mathrm{guess}}(p, \rho) \;\le\; -\ln p_{\mathrm{guess}}(p, \rho).
$$

:::

::: proof
任取一族满足 $M_x \succeq 0$ 且 $\sum_{x \in X} M_x = I_B$ 的接收端 POVM $M$。借助经典—量子联合算子的 Naimark–Gram 表示与对角捏合间隙估计，将联合记录态 $\rho_{XB}$ 与边缘混合态 $\bar{\rho}_B$ 的子熵差展开为正半轴 $t \in (0, \infty)$ 上行列式核的积分差，并按所选 POVM 将成功识别对角块与误差余项分离，可证对每一个合法 POVM $M$ 均有 $Q(X \mid B)_{\mathrm{sub}} \le 1 - P_{\mathrm{succ}}(p, \rho; M)$。因合法 POVM 的成功率集合非空（由归一条件 $\sum_x p(x) = 1$ 保证 $X$ 非空，把 $I_B$ 赋给某个正权指标、其余赋 $0$ 即给出正成功率下界）且以 $1$ 为上界，对 $M$ 取上确界即得第一条不等式 $Q(X \mid B)_{\mathrm{sub}} \le 1 - p_{\mathrm{guess}}(p, \rho)$，同时确立 $0 < p_{\mathrm{guess}}(p, \rho) \le 1$。再对严格正实数 $u = p_{\mathrm{guess}}(p, \rho) > 0$ 应用基本对数切线不等式 $\ln u \le u - 1$（等价于 $1 - u \le -\ln u$），即得第二条不等式。完整证明由 Lean 内核检查。
:::

读者在引用 [@thm-appi-subentropy-guessing] 时应注意：这里出现的是通过行列式积分定义的**条件子熵**，绝不能将它直接替换成冯·诺依曼条件熵 $S(X \mid B)$（在正交纯态例中二者虽同为 $0$，但在全同纯态例中冯·诺依曼条件熵为 $\ln 2 \approx 0.6931$，严格大于条件子熵 $\ln 2 - 1/2 \approx 0.1931$），也不能据此宣称子熵满足一般多体强次可加性。

---

## I.4 投影支撑 Kraus 族的量子通道补全 {#sec-appendix-i-4}

回到[第 14 章 §14.3](ch14-s03-logical-recovery.md)的纠错恢复图景：当我们针对一组两两正交的可纠错误子空间设计恢复算子 $K_i$ 时，它们在受保护支撑投影 $P = \sum_i K_i^\dagger K_i$（满足 $P^\dagger = P$ 与 $P^2 = P$）上表现得像精确的等距逆映射；但如果 $P \neq I$，映射 $X \mapsto \sum_i K_i X K_i^\dagger$ 在整个输入希尔伯特空间上只是**迹不增（trace-nonincreasing）**的完全正子通道，一旦输入态含有落在正交补投影 $I - P$ 上的泄漏分量，输出迹就会亏损。要把这类子空间恢复族嵌入完整的量子电路或通道复合链中，必须先将它补全为全空间上严格保迹的量子通道（CPTP 映射）。最干净的构造方式是选定输出端的一个基准标签 $v \in b$，把正交补 $(I - P)$ 上测得的全部剩余迹质量一次性重置到固定纯态 $|v\rangle\langle v|$ 上。

在二维矩阵空间 $M_2(\mathbb{C})$（指标集 $a = b = \{0, 1\}$）上手算这一重置补全：取秩一投影 $P = \operatorname{diag}(1, 0) = |0\rangle\langle 0|$，单元素 Kraus 族 $K_0 = P$（满足 $K_0^\dagger K_0 = P^2 = P$），并指定重置目标指标 $v = 0$（对应矩阵基元 $E_{0,0} = |0\rangle\langle 0| = \operatorname{diag}(1, 0)$）。对任意 $2 \times 2$ 复矩阵 $X = \begin{pmatrix} x_{00} & x_{01} \\ x_{10} & x_{11} \end{pmatrix}$，子空间 Kraus 分支保留左上角元 $P X P = \operatorname{diag}(x_{00}, 0)$，而正交补乘积 $(I_2 - P) X = \begin{pmatrix} 0 & 0 \\ x_{10} & x_{11} \end{pmatrix}$ 的复矩阵迹恰好拾取右下角元 $\operatorname{Tr}\bigl((I_2 - P) X\bigr) = x_{11}$。两项相加得到补全映射

$$
\Phi(X) = P X P + \operatorname{Tr}\bigl((I_2 - P) X\bigr)\,E_{0,0} = \begin{pmatrix} x_{00} + x_{11} & 0 \\ 0 & 0 \end{pmatrix} = (\operatorname{Tr} X)\,|0\rangle\langle 0|,
$$

对任意复矩阵 $X$ 都精确满足 $\operatorname{Tr}(\Phi(X)) = x_{00} + x_{11} = \operatorname{Tr}(X)$。特别地，若输入对角密度矩阵 $X = \operatorname{diag}(1/3, 2/3)$，子空间分支输出 $\operatorname{diag}(1/3, 0)$，漏入正交补的质量 $2/3$ 被全部重置回 $|0\rangle\langle 0|$，最终输出合法密度态 $\operatorname{diag}(1, 0)$。

对有限指标集 $a, b$，有限维**量子通道** $\Phi : M_a(\mathbb{C}) \to M_b(\mathbb{C})$ 是同时满足完全正性与全矩阵代数上严格复迹保持性（$\forall X \in M_a(\mathbb{C}),\; \operatorname{Tr}(\Phi(X)) = \operatorname{Tr}(X)$）的线性映射。

::: {.theorem #thm-appi-kraus-channel-completion lean="D5/S3/Quantum/Recovery/KrausCompletion.complete_quantum_channel" title="投影支撑 Kraus 族的量子通道补全"}
设 $a, b, s$ 为有限指标集。给定算子族 $\{K_i\}_{i \in s} \subseteq M_{b \times a}(\mathbb{C})$、投影矩阵 $P \in M_a(\mathbb{C})$ 以及显式指定的输出指标 $v \in b$，若满足自伴幂等条件 $P^\dagger = P$、$P^2 = P$ 以及支撑完备等式

$$
\sum_{i \in s} K_i^\dagger K_i = P,
$$

则存在完全正保迹量子通道 $\Phi : M_a(\mathbb{C}) \to M_b(\mathbb{C})$，使得对一切复矩阵 $X \in M_a(\mathbb{C})$ 均有

$$
\Phi(X) = \sum_{i \in s} K_i X K_i^\dagger + \operatorname{Tr}\bigl((I - P) X\bigr)\,E_{v,v},
$$

其中 $E_{v,v} = |v\rangle\langle v| \in M_b(\mathbb{C})$ 为 $(v, v)$ 处的秩一矩阵基元。

:::

::: proof
因 $P^\dagger = P$ 且 $P^2 = P$，互补矩阵 $Q := I - P$ 同样满足 $Q^\dagger = Q$ 与 $Q^2 = Q$。固定输出指标 $v \in b$，对每个输入基指标 $u \in a$ 构造秩一重置算子 $L_u := E_{v, u} Q \in M_{b \times a}(\mathbb{C})$，并将原指标集 $s$ 扩充为不交并 $s \sqcup a$（左分支取 $K_i$，右分支取 $L_u$）。一方面，计算重置分支的 Kraus 求和：对任意矩阵 $X \in M_a(\mathbb{C})$，$\sum_{u \in a} L_u X L_u^\dagger = \sum_{u \in a} E_{v,u} (Q X Q^\dagger) E_{u,v} = \operatorname{Tr}(Q X Q^\dagger)\,E_{v,v}$；由迹的循环性与 $Q^\dagger Q = Q^2 = Q = I - P$，得 $\operatorname{Tr}(Q X Q^\dagger) = \operatorname{Tr}((I - P) X)$，与目标公式完全一致。另一方面，核验扩充 Kraus 族的完备性：

$$
\sum_{i \in s} K_i^\dagger K_i + \sum_{u \in a} L_u^\dagger L_u = P + \sum_{u \in a} Q^\dagger E_{u,v} E_{v,u} Q = P + Q^\dagger I_a Q = P + Q^2 = P + (I - P) = I_a.
$$

由有限维 Kraus 完全正保迹通道构造定理，该扩充 Kraus 族直接生成满足完全正性与全空间迹保持性的量子通道 $\Phi$。完整证明由 Lean 内核检查。
:::

这里有两处细节值得留意：其一，公式中的系数 $\operatorname{Tr}((I - P) X)$ 对一般复矩阵 $X$ 是复标量，等式在全部复矩阵上逐点成立；只有当 $X$ 是半正定密度态时，$\operatorname{Tr}((I - P)X) \in [0, 1]$ 才具有“落在支撑子空间之外的泄漏概率质量”这一统计解释，且显式参数 $v \in b$ 保证了输出空间 $b$ 非空。其二，重置项把整个 $(I - P)$ 子空间压到同一个固定输出 $|v\rangle\langle v|$ 上——它解决的是**迹亏损子通道的物理合法化（CPTP 补全）**，绝不意味着该补全通道逆转了 $(I - P)$ 上的噪声或保留了原始相位信息。

---

## I.5 可分锥最近点的规范残差见证 {#sec-appendix-i-5}

在 I.4 中，我们在投影支撑子空间上正面搭出了一条完全正保迹通道；反过来，当我们追问某个复合量子算子能否由局域正半定乘积资源无误差生成（例如一个双体正半定算子 $R$ 是否落在**未归一化可分锥**内，或它的最佳无纠缠逼近究竟差了多远）时，几何学给出的回答是希尔伯特空间闭凸锥上的 **Moreau 正交残差分解**：把 $R$ 向闭可分锥作最近点投影得到 $P$，则残差 $r = R - P$ 与最近锥点正交（$\langle P, r\rangle = 0$），而取反残差 $W = P - R = -r$ 就自动成为一张**厄米块正（block-positive）纠缠见证算子**——它对全锥一切可分算子配对非负，却在 $R$ 自身上精确读出负的平方逼近误差 $-\|R - P\|_{\mathrm{HS}}^2$！

先在双量子比特最大纠缠投影（$m = n = 2$）上把这一锥投影与残差见证算得清清楚楚，尤其看清一条极易被忽略的几何事实：**即使输入 $R$ 是迹为 $1$ 的纯态密度矩阵，它在未归一化可分锥中的 Hilbert–Schmidt 最近点 $P$ 的迹也不必等于 $1$！** 取贝尔态 $|\Phi^+\rangle = \frac{1}{\sqrt{2}}(|00\rangle + |11\rangle)$ 的秩一投影 $R = |\Phi^+\rangle\langle\Phi^+|$（满足 $\operatorname{Tr}(R) = 1$，$R^2 = R$）。写出候选最近锥点、残差与对偶见证：

$$
P = \frac{1}{2} R + \frac{1}{4} I_4, \qquad r = R - P = \frac{1}{2} R - \frac{1}{4} I_4, \qquad W = P - R = -r = \frac{1}{4} I_4 - \frac{1}{2} R.
$$

逐条核对以下四项代数性质（此教学核算用于直观理解下方定理的各个结论项，本身不另计为冻结声明）：

1. **$P$ 属于可分锥（且 $\operatorname{Tr}(P) = 3/2 \neq 1$）**：用双比特泡利张量展开 $R = \frac{1}{4}(I \otimes I + X \otimes X - Y \otimes Y + Z \otimes Z)$，可得 $P = \frac{3}{8} I \otimes I + \frac{1}{8}(X \otimes X - Y \otimes Y + Z \otimes Z)$。考察沿 $X, Z$ 轴同号配对、沿 $Y$ 轴异号配对的六个乘积纯态投影之和：

   $$
   \bigl(|++\rangle\langle ++| + |--\rangle\langle --|\bigr) + \bigl(|00\rangle\langle 00| + |11\rangle\langle 11|\bigr) + \bigl(|+i,-i\rangle\langle +i,-i| + |-i,+i\rangle\langle -i,+i|\bigr) = \frac{3}{2} I \otimes I + \frac{1}{2}(X \otimes X - Y \otimes Y + Z \otimes Z) = 4 P.
   $$

   两边同除以 $4$，即把 $P$ 显式表为六个半正定张量积之和的 $1/4$，故 $P$ 属于可分锥！而它的迹是 $\operatorname{Tr}(P) = \frac{1}{2}\cdot 1 + \frac{1}{4}\cdot 4 = \frac{3}{2} > 1$——放宽迹归一约束正是可分**锥**最近点与归一可分**态**最近点之间的关键分水岭。
2. **残差正交性 $\operatorname{Tr}(P r) = 0$**：利用 $R^2 = R$ 与 $\operatorname{Tr}(R) = 1$，有 $P r = \bigl(\frac{1}{2}R + \frac{1}{4}I_4\bigr)\bigl(\frac{1}{2}R - \frac{1}{4}I_4\bigr) = \frac{1}{4}R - \frac{1}{16}I_4$，两边取迹得 $\frac{1}{4}\cdot 1 - \frac{1}{16}\cdot 4 = 0$。
3. **见证算子 $W$ 的块正性**：对任意乘积向量 $a \otimes b \in \mathbb{C}^2 \otimes \mathbb{C}^2$，由 Cauchy–Schwarz 不等式有 $\lvert\langle \Phi^+ \mid a \otimes b\rangle\rvert^2 = \frac{1}{2}\lvert a_0 b_0 + a_1 b_1\rvert^2 \le \frac{1}{2}\|a\|^2\|b\|^2$，于是

   $$
   \langle a \otimes b \mid W \mid a \otimes b\rangle = \frac{1}{4}\|a\|^2\|b\|^2 - \frac{1}{2}\lvert\langle \Phi^+ \mid a \otimes b\rangle\rvert^2 \ge 0,
   $$

   从而对可分锥中一切算子 $S = \sum_i A_i \otimes B_i$ 均有 $\operatorname{Re}\operatorname{Tr}(S^\dagger W) \ge 0$（等价于 $\operatorname{Re}\operatorname{Tr}(S^\dagger r) \le 0$）。
4. **最近点变分最优性与严格负残差读数**：对任意可分锥元 $Q$，展开 $\|R - Q\|_{\mathrm{HS}}^2 = \|r + (P - Q)\|_{\mathrm{HS}}^2 = \|r\|_{\mathrm{HS}}^2 + \|P - Q\|_{\mathrm{HS}}^2 - 2\,\operatorname{Re}\operatorname{Tr}(Q^\dagger r) \ge \|r\|_{\mathrm{HS}}^2$，确证 $P$ 为唯一最近可分锥点；同时 $\|r\|_{\mathrm{HS}}^2 = \operatorname{Tr}\bigl(\frac{1}{4}R - \frac{1}{4}R + \frac{1}{16}I_4\bigr) = \frac{1}{4}$，见证配对值为

   $$
   \operatorname{Tr}(R W) = \operatorname{Tr}\!\left(R\Bigl(\frac{1}{4}I_4 - \frac{1}{2}R\Bigr)\right) = \frac{1}{4} - \frac{1}{2} = -\frac{1}{4} = -\|r\|_{\mathrm{HS}}^2 < 0,
   $$

   一张负读数同时给出了纠缠不可分证书与精确的 Hilbert–Schmidt 距离平方 $1/4$！

对任意自然数维 $m, n \in \mathbb{N}$（允许 $m = 0$ 或 $n = 0$ 的零维退化边界），相关对象精确定义如下：

1. **复合矩阵空间与实 Hilbert–Schmidt 内积**：记双体复合复矩阵空间为 $M_{m,n}(\mathbb{C}) := M_m(\mathbb{C}) \otimes M_n(\mathbb{C}) \cong M_{mn}(\mathbb{C})$。两矩阵 $S, W \in M_{m,n}(\mathbb{C})$ 的实内积配对与平方距离定义为

   $$
   \langle S, W\rangle_{\mathrm{HS}} := \operatorname{Re}\operatorname{Tr}(S^\dagger W), \qquad \|R - P\|_{\mathrm{HS}}^2 := \langle R - P, R - P\rangle_{\mathrm{HS}} = \sum_{i,j} \lvert (R - P)_{ij}\rvert^2.
   $$

   注意此处所用的是按全部矩阵元展开的实 Hilbert–Schmidt 坐标范数平方，而非算子谱范数。
2. **未归一化可分锥、块正性与最近点投影**：矩阵 $W \in M_{m,n}(\mathbb{C})$ 属于**未归一化可分锥** $\mathcal{S}_{m,n}$，若存在 $k \in \mathbb{N}$（允许 $k = 0$ 表示零矩阵）及半正定矩阵族 $A_1, \dots, A_k \in M_m(\mathbb{C})$、$B_1, \dots, B_k \in M_n(\mathbb{C})$ 使得 $W = \sum_{i=1}^{k} A_i \otimes B_i$（不要求迹等于 $1$）。矩阵 $W$ 称为**块正**，若对一切向量 $a \in \mathbb{C}^m$ 与 $b \in \mathbb{C}^n$ 均有

   $$
   0 \le \operatorname{Re}\bigl\langle a \otimes b,\, W(a \otimes b)\bigr\rangle.
   $$

   由于 $\mathcal{S}_{m,n}$ 在实 Hilbert–Schmidt 内积空间中构成闭凸锥，对每个 $R \in M_{m,n}(\mathbb{C})$，最小化 $\|R - Q\|_{\mathrm{HS}}^2$（$Q \in \mathcal{S}_{m,n}$）的锥点存在且唯一，记为 $\Pi_{\mathcal{S}}(R)$。

::: {.theorem #thm-appi-separable-residual-witness lean="D5/S3/Resource/SeparableConeResidualWitness.separable_cone_residual_witness" title="可分锥最近点的规范残差见证"}
设 $m, n \in \mathbb{N}$，$R \in M_{m,n}(\mathbb{C})$ 为半正定复合复矩阵（$R \succeq 0$）。记最近可分锥点为 $P := \Pi_{\mathcal{S}}(R)$，逼近残差为 $r := R - P$，规范反残差见证为 $W := P - R$。则以下性质同时成立：

1. **可分分解与厄米块正性**：$P \in \mathcal{S}_{m,n}$，$R = P + r$，$W$ 为厄米矩阵（$W^\dagger = W$），且 $W$ 为块正算子；
2. **锥投影正交性与极锥不等式**：$\langle P, r\rangle_{\mathrm{HS}} = 0$，且对任意 $S \in \mathcal{S}_{m,n}$，均有

   $$
   \langle S, r\rangle_{\mathrm{HS}} \le 0 \quad \text{且} \quad 0 \le \langle S, W\rangle_{\mathrm{HS}};
   $$

3. **残差范数对偶等式**：

   $$
   \langle R, W\rangle_{\mathrm{HS}} = -\langle r, r\rangle_{\mathrm{HS}} = -\|r\|_{\mathrm{HS}}^2;
   $$

4. **非可分算子的严格负分离证书**：若 $R \notin \mathcal{S}_{m,n}$，则 $\langle R, W\rangle_{\mathrm{HS}} < 0$。
:::

::: proof
将复合矩阵空间 $M_{m,n}(\mathbb{C})$ 配以实内积 $\langle S, W\rangle_{\mathrm{HS}} = \operatorname{Re}\operatorname{Tr}(S^\dagger W)$ 视为有限维实欧氏内积空间，未归一化可分锥 $\mathcal{S}_{m,n}$ 在其中构成闭凸锥（闭性由 Carathéodory 维数界与紧单位迹截面的闭锥提升给出）。对其应用实内积空间的 Moreau 锥正交分解与残差见证定理，唯一最近点 $P = \Pi_{\mathcal{S}}(R)$ 满足分解 $R = P + r$、锥上正交条件 $\langle P, r\rangle_{\mathrm{HS}} = 0$，以及极锥变分不等式：对一切 $S \in \mathcal{S}_{m,n}$ 有 $\langle S, r\rangle_{\mathrm{HS}} \le 0$，代入 $W = P - R = -r$ 即得 $\langle S, W\rangle_{\mathrm{HS}} \ge 0$。取秩一半正定乘积生成元 $S = |a\rangle\langle a| \otimes |b\rangle\langle b| \in \mathcal{S}_{m,n}$，该非负配对直接化为双线性型实部非负，确立 $W$ 的块正性。又因输入 $R$ 半正定故厄米（$R^\dagger = R$），而共轭转置保持可分锥与 Hilbert–Schmidt 距离不变，唯一性迫使最近点 $P$ 亦为厄米矩阵，故 $W = P - R$ 厄米。将 $R = P + r$ 与 $W = -r$ 代入 $\langle R, W\rangle_{\mathrm{HS}}$ 并用 $\langle P, r\rangle_{\mathrm{HS}} = 0$，即得 $\langle R, W\rangle_{\mathrm{HS}} = -\langle r, r\rangle_{\mathrm{HS}} = -\|r\|_{\mathrm{HS}}^2$。最后，若 $R \notin \mathcal{S}_{m,n}$，因 $P \in \mathcal{S}_{m,n}$，必有 $r = R - P \neq 0$，故 $\|r\|_{\mathrm{HS}}^2 > 0$，从而 $\langle R, W\rangle_{\mathrm{HS}} < 0$。完整证明由 Lean 内核检查。
:::

将 [@thm-appi-kraus-channel-completion] 与 [@thm-appi-separable-residual-witness] 对照阅读时，必须保持清醒的逻辑分界：前者在投影支撑子空间上给出了迹保持量子通道的**构造性重置补全**，后者在复合矩阵空间上利用 Hilbert–Schmidt 最近锥投影给出了偏离可分锥的**规范负残差对偶证书**。两者在“何时能构造合法实现、何时存在不可逾越的锥逼近残差”这一认识论主题上遥相呼应，但定理本身既未把最近点投影 $\Pi_{\mathcal{S}}$ 变成有效数值求解算法（一般高维可分性判定具有熟知的计算复杂性障碍），也未把可分锥分离证书推广为任意量子噪声通道的统一近似恢复不等式。

---

## I.6 五项结果的假设域、对象类型与认识论边界总表 {#sec-appendix-i-6}

为便于读者与审阅者跨节核对每一条定理的精确定义域、总函数保护条件与不可越界推论，下表对 I.1–I.5 作逐项汇总审计：

| 节次与定理锚点 | 代数载体与维数范围 | 核心前提与总函数/归一化护栏 | 内核已验证结论 | 严禁越界外推的认识论边界 |
| :--- | :--- | :--- | :--- | :--- |
| **I.1** [@thm-appi-reverse-test-attainment] | 完备复希尔伯特空间 $H$ 上的具体冯·诺依曼代数 $M$（允许无限维）与候选测度空间 | $\rho, \sigma \ge 0$，$\rho + \sigma$ 序正规，$f$ 在 $(0, \infty)$ 上凸；用折页曲率积分在 $[-\infty, +\infty]$ 中定义闭透视代价，避开非正对数与除零 | 存在后验矩族 $F$、$[0,1]$ 上正则有限标量测度、压缩序正规正延拓 $\Gamma$ 与正规 $L^1$ 逆测试达到 $\inf \mathcal{A}_f(\rho, \sigma) > -\infty$ | 下确界可为 $+\infty$（排除的仅是 $-\infty$）；一般无限维下不保证有限原子测度，也不提供数值求解算法 |
| **I.2** [@thm-appi-bures-dual-barycenter] | 有限阶复矩阵 $M_m(\mathbb{C})$，$m, n \in \mathbb{N}$（$\sum_j w_j = 1$ 蕴涵 $n \ge 1$） | $\forall j,\; w_j > 0$，$\sum_j w_j = 1$；$A_j, T_j, W$ 与竞争元 $X$ 全为严格正定；给定对偶证书 $T_j W T_j = A_j$ 与 $\sum_j w_j T_j = I_m$ | $W$ 在全体正定矩阵上唯一极小化加权 $d_{\mathrm{BW}}^2$，并将形式重心选择算子锁定为 $W$ | 不从零证明无证书情形的存在求解算法；不将无条件唯一性外推到含零特征值的半正定奇异边界 |
| **I.3** [@thm-appi-subentropy-guessing] | 有限指标集 $X, B$ 上的有限维密度态（归一条件保证 $X, B$ 非空） | $p \ge 0$，$\sum_x p(x) = 1$，$\rho_x \in \mathcal{D}(B)$；子熵由 $(0,\infty)$ 行列式积分定义以兼容重根；$0 < p_{\mathrm{guess}} \le 1$ 保证自然对数域合法 | $Q(X \mid B)_{\mathrm{sub}} \le 1 - p_{\mathrm{guess}} \le -\ln p_{\mathrm{guess}}$ | 不可把条件子熵偷换为冯·诺依曼条件熵，也不可宣称子熵满足一般三体强次可加性 |
| **I.4** [@thm-appi-kraus-channel-completion] | 有限指标集 $a, b, s$ 上的复矩阵空间 $M_a(\mathbb{C}) \to M_b(\mathbb{C})$ | $P^\dagger = P$，$P^2 = P$，$\sum_{i \in s} K_i^\dagger K_i = P$，显式给定重置指标 $v \in b$；$\operatorname{Tr}((I-P)X)$ 对一般矩阵为复数、对密度态方为概率质量 | 将 $(I-P)$ 上的剩余复迹重置到 $E_{v,v}$ 可构造全空间严格保迹完全正量子通道 | 重置补全仅恢复 CPTP 合法性，绝不逆转 $(I-P)$ 上的噪声，也不保留正交补子空间内的输入信息 |
| **I.5** [@thm-appi-separable-residual-witness] | 有限复合复矩阵 $M_{m,n}(\mathbb{C})$，$m, n \in \mathbb{N}$（允许零维） | $R \succeq 0$；距离为实 Hilbert–Schmidt 坐标范数，配对为 $\operatorname{Re}\operatorname{Tr}(S^\dagger W)$；可分锥 $\mathcal{S}_{m,n}$ 允许 $k = 0$ 且**不要求迹为 $1$** | 最近可分锥点 $P$ 给出厄米块正反残差 $W = P - R$，对一切可分 $S$ 配对非负，且 $\langle R, W\rangle_{\mathrm{HS}} = -\|R - P\|_{\mathrm{HS}}^2$（非可分时严格 $< 0$） | $P$ 是未归一化可分锥最近点而非归一可分态最近点；最近点投影非数值算法；不构成任意量子通道的近似恢复定理或 I.4 的严格优化对偶 |

## I.7 三处构造的证明：给定熵曲线的纯初态、趋圆的扩张次序与门网络 {#sec-appendix-i-7}

本节补全第 39 章三处手工推导所用的构造，它们没有冻结的 Lean 声明，不属于 I.6 审计的五项结果。

### I.7.1 给定熵曲线的纯初态（`手工推导`） {#sec-appendix-i-7-1}

在[§39.18.3](ch39-s48-stationary-42-horn-torus-eversion-time-blackhole-decay-dynamics.md#sec-ch39-48-3)模态 B 的逐位提升中，第 `42` 位空置，其余 `63` 枚量子比特取整体纯态，每轮射出三枚，$S_k$ 是第 $k$ 轮后外部的冯·诺依曼熵（以比特计）。凡满足 $S_0=S_{21}=0$、$S_k\ge 0$ 且 $\lvert S_k-S_{k-1}\rvert\le 3$ 的实数序列，都由某个纯初态实现。证明如下。

在每一轮内部线性插值，只需处理逐枚射出、相邻两值至多相差 $1$ 的序列 $s_0=0,s_1,\dots,s_{63}=0$。记 $\sigma_\lambda=\operatorname{diag}(1-\tfrac{\lambda}{2},\tfrac{\lambda}{2})$，其熵随 $\lambda\in[0,1]$ 由 $0$ 严格增至 $1$；对 $s=n+f$（$n$ 为整数，$0\le f<1$），令 $p(s)$ 为 $n$ 份均匀两点分布与熵为 $f$ 的 $\sigma_\lambda$ 之积。先证：$\lvert s-t\rvert\le 1$ 时，存在三体纯态 $E'BR'$，$B$ 为一枚量子比特，$E'$、$R'$ 的非零谱分别为 $p(s)$、$p(t)$。由对称性设 $s\le t$，并让 $E'$、$R'$ 另共享 $n$ 对贝尔对，便化为 $0\le s<1$；记 $\sigma_\lambda$ 的熵为 $s$。若 $t\le 1$，取熵为 $t$ 的 $\sigma_{\lambda'}$，$1-\lambda'=(1-\mu)(1-\lambda)$，在 $B$ 上置 $\sqrt{1-\mu/2}\,\lvert0\rangle+\sqrt{\mu/2}\,\lvert1\rangle$，在 $R'$ 上置 $\sigma_\lambda$，以 $B$ 为控制位对 $R'$ 作受控非门，再以 $E'$ 纯化：$BR'$ 的谱不变，$R'$ 的约化态为 $(1-\tfrac{\mu}{2})\sigma_\lambda+\tfrac{\mu}{2}X\sigma_\lambda X=\sigma_{\lambda'}$。若 $t=1+g$，则 $0\le g\le s$，取熵为 $g$ 的 $\sigma_{\lambda'}$，对 $E'B$ 的态 $\sigma_{\lambda'}\otimes\tfrac12 I$ 作 $\cos\theta+i\sin\theta\,\mathrm{SWAP}$，再以 $R'$ 纯化：$R'$ 的谱为 $p(t)$，$E'$ 的约化态为 $\cos^2\theta\,\sigma_{\lambda'}+\sin^2\theta\,\tfrac12 I$，选适当的 $\theta$ 即为 $\sigma_\lambda$。最后逐枚拼接：已有纯态在前 $j$ 枚与辅助空间之间的施密特谱为 $p(s_j)$，用等距映射把辅助空间的各施密特向量送到上述三体态中 $BR'$ 一侧的对应向量，前面各切口不变，新切口的谱为 $p(s_{j+1})$；因 $s_{63}=0$，末尾的辅助空间处于纯态，可以略去。

若先对这 `63` 枚量子比特的纯态施加哈尔随机幺正变换，记 $a=2^{\min(3k,63-3k)}$、$b=2^{63}/a$。两份相同的哈尔随机纯态的平均态是对称子空间上的归一投影 $(I+\mathrm{SWAP})/(ab(ab+1))$（它与一切 $U\otimes U$ 对易，而对称子空间不可约），与只交换两份外部的算子配对取迹，得外部约化态纯度的均值 $(ab^2+a^2b)/(ab(ab+1))=(a+b)/(ab+1)<(1+a/b)/a$，于是由熵不小于纯度的负对数及 $-\log_2$ 的凸性，平均熵与上界 $\min(3k,63-3k)$ 之差小于 $\log_2(1+a/b)\le\log_2\tfrac98<0.17$ 比特（`手工推导`）。平均熵的精确公式由 D. N. Page（*Phys. Rev. Lett.* 71, 1291, 1993）猜想，S. K. Foong 与 S. Kanno（*Phys. Rev. Lett.* 72, 1148, 1994）证明；逐枚交换黑洞与辐射量子比特、并假定初态充分打乱的蒸发模型见 K. Osuga 与 D. N. Page（*Phys. Rev. D* 97, 066023, 2018）（`文献结果，未在本书形式化`）。

### I.7.2 趋于球的扩张次序（`手工推导`） {#sec-appendix-i-7-2}

在 $\mathbb{Z}^3$ 上从一格出发，对有理旋转 $R$ 取公分母 $q$（使 $qR$ 为整数矩阵），一步是占据集加上 $\{0,\pm qRe_1,\pm qRe_2,\pm qRe_3\}$，历时 $q$ 拍。存在一个这样的步的次序，使占据集的凸包除以总拍数后趋于半径 $\rho=3\sqrt2\arccos(1/3)/(2\pi)$ 的球；[§39.16.4](ch39-s46-discrete-infinitely-nested-unit-cell-universe-gr-qm-selfref-synthesis.md#sec-ch39-46-4)用到这一点。证明如下。

记 $O=\operatorname{conv}\{\pm e_i\}$，$h_{RO}(v)=\max_i\lvert(R^{-1}v)_i\rvert$，它在 $R\in\mathrm{SO}(3)$ 上的平均是 $\rho\lvert v\rvert$，$\rho=3\sqrt2\arccos(1/3)/(2\pi)$（立方体每个面对应的球面区域给出 $\int u_3\,d\Omega=\sqrt2\arccos(1/3)$，六面相加再除以 $4\pi$）。$\mathrm{SO}(3,\mathbb{Q})$ 稠密，故对每个 $\sigma\ge1$ 有有限集 $F_\sigma\subset\mathrm{SO}(3,\mathbb{Q})$，使 $h_{RO}$ 在 $F_\sigma$ 上的平均与 $\rho$ 在单位球面上处处相差不到 $1/\sigma$。取 $Q_\sigma$ 为 $F_\sigma$ 中各分母的公倍数，一轮让每个 $R\in F_\sigma$ 各走 $Q_\sigma$ 拍，共 $c_\sigma=\lvert F_\sigma\rvert Q_\sigma$ 拍；第 $\sigma$ 阶段重复这一轮，直到总拍数不少于 $(\sigma+1)c_{\sigma+1}$。任一时刻未走完的一轮所占比例趋于 $0$，走完的各轮误差的加权平均也趋于 $0$，所以凸包的支撑函数除以拍数一致趋于 $\rho$。

### I.7.3 环面与平面上的门网络（`手工推导`） {#sec-appendix-i-7-3}

[§39.19.3](ch39-s49-pure-binary-three-focal-lengths-gr-qm-and-self-referential-universe-in-12-bits.md#sec-ch39-49-3)取的例子是：盒子 $(c,j)$ 每轴的门以左邻 $(c-1,j)$ 与上邻 $(c,j-1)$ 同轴的当前位为 $a$、$b$，输出写回自己的当前位，其余位不动，全体同步更新。下面证明那里关于它的三条断言。

只用 $x$ 轴。令 $h$ 的第 `4`、`5` 位，外层三个过去位，以及 $y$、$z$ 两轴的当前位全为 $0$。$y$、$z$ 两轴的门总在 $a=b=0$ 处取值，读到的第 `4` 位与外层 $p_y$ 都是 $0$，所以这两轴的当前位恒为 $0$；$x$ 轴当前位按永不改写的门字 $g_{x,4}$ 单独演化。门字 $10$ 把左邻的信号右移一格，$12$ 把上邻的信号下移一格，不用的盒子取门字 $0$。让 $m$ 路信号中的第 $k$ 路（$0\le k<m$）从 $(3k,-3k)$ 出发，一步操作历时六拍，把每路都平移 $(3,3)$，并对第 $k,k+1$ 两路（值 $a$、$b$）做下列两事之一，其余各路依次走下、下、下、右、右、右；以下坐标相对于 $(3k,-3k)$。交换：$a$ 两拍右移到 $(2,0)$，$b$ 两拍下移到 $(3,-1)$；第三拍 $(2,1),(3,0),(4,-1)$ 用门字 $12,6,10$ 得 $a,\,a\oplus b,\,b$；第四拍 $(3,1),(4,0)$ 都用门字 $6$，得 $b,\,a$；再各走两拍，$b$ 到 $(3,3)$，$a$ 到 $(6,0)$。作门：$a$ 走下、下、下、右、右、右到 $(3,3)$，另一份右移到 $(2,0)$，$b$ 下移到 $(3,-1)$；第三拍 $(3,0)$ 用任意门字 $g$ 得 $\gamma_4(g,a,b)$，再右移到 $(6,0)$。逐格核对，各路所经的盒子互不重复。

有限环面。复制（$10$）、常数（$0,15$）、与非（$7$）和相邻交换合成任意布尔电路，所以电路给出的映射 $F:\mathbb{B}^m\to\mathbb{B}^m$（工作位已计入 $m$，且先用常数覆盖再使用）可写成 $R$ 步操作，$R$ 对电路大小为多项式；补上不改变值的步，使 $R\ge 2m$，把第 $r$ 步平移 $(3r,3r)$，放在边长 $N=3R$ 的环面上。所用盒子满足 $-3\le c-j\le 6m-6$，宽度小于 $N$，所以绕环面一周后除首尾相接外没有重叠，得到一条 $2N$ 层的闭合带，每层只读前一层。把输入 $u$ 沿带逐层算出的内容装入各层，其余当前位取 $0$，记这个状态为 $X(u)$。$2N$ 拍后它变成 $X(F(u))$；于是 $X(u)$ 到达不动点当且仅当 $u$ 在 $F$ 的迭代下到达不动点，而内层字与过去位如上给定时，网络有不动点当且仅当 $F$ 有不动点（$x$ 轴像素从不读 $y$、$z$ 两轴，未用盒子的 $x$ 位只能是 $0$）。对给定的多项式空间确定机器，令 $F$ 在接受格局上不动，在其余格局上走一步（停机而不接受时停在原处）并翻转一个附加位，则从初始格局出发到达不动点当且仅当机器接受；反向，状态总位数为多项式，逐拍模拟并计数即可判定，故第一问是 $\mathrm{PSPACE}$ 完全的。对布尔电路 $\varphi$，令 $F(y,s)=(y,\,s\oplus\neg\varphi(y))$，则 $F$ 有不动点当且仅当 $\varphi$ 可满足；反向，猜出当前位再核对，故第二问是 $\mathrm{NP}$ 完全的。不动点就是每枚盒子单独更新都不改变的状态，因此与更新次序无关。

无穷平面。取 $m\ge3$，让上述布局按 $(3m,-3m)$ 与 $(3R,3R)$ 双周期重复，每 $m$ 路为一块，相邻交换也可以跨块；各路仍互不重复。每块存一维元胞自动机的一格：把格的状态复制成两份，一份逐位向右与同块长度内其余 $m-1$ 路各交换一次，每一位右移 $m-1$ 个位置而其余各路各左移一个位置，相对其余各路恰好右移一块；另一份同样左移一块，两份位数相同，这些单个位置的移动正好抵消；于是块内可用门算出半径为一的任意局部规则，再清零工作位、复原各路次序。每 $6R$ 拍自动机走一步，全部信号平移 $(3R,3R)$。设静止态编码为全 $0$，由全静止格形沿带算出的双周期状态 $X_0$ 是不动点。只把反对角线 $c+j=0$ 上的内容换成某个有限格形，就得到 $X_0$ 的有限改动；第 $d$ 条反对角线的新值只取决于第 $d-1$ 条，所以这份改动每拍前移一条，沿途就是自动机的演化，其余各条始终与 $X_0$ 相同。格形若有朝一日全部静止，状态便回到 $X_0$；若永不全部静止，则在任意晚的时刻仍有盒子变化，永远不到不动点。取自动机模拟一台通用图灵机，并让它停机后擦净用过的带、读写头随之消失，则判定能否到达不动点就等于判定停机，故没有算法。

有限布尔网络的可达性为 $\mathrm{PSPACE}$ 完全、不动点存在性为 $\mathrm{NP}$ 完全，是已知类型的结论：前者见 C. L. Barrett、H. B. Hunt III、M. V. Marathe、S. S. Ravi、D. J. Rosenkrantz 与 R. E. Stearns（*J. Comput. System Sci.* 72, 1317–1345, 2006），两者又见 T. Chatain、S. Haar、J. Kolčák 与 L. Paulevé（arXiv:1808.10240v2，命题 6 与命题 7）；完备格上单调映射有最小不动点是 A. Tarski 的定理（*Pacific J. Math.* 5, 285–309, 1955，定理 1）（`文献结果，未在本书形式化`）。这里补上的只是：本页的门字与位序足以实现所需的电路。

## I.8 有理射线上不取玻恩形式的概率 {#sec-appendix-i-8}

本节证明[§39.19](ch39-s49-pure-binary-three-focal-lengths-gr-qm-and-self-referential-universe-in-12-bits.md)关于 $\mathbb{Q}^3$ 的断言（`手工推导`）。标架指三条两两正交的有理射线；在每个标架上和都相同的实函数称为标架函数。

设素数 $q\equiv3\pmod 4$，$\lVert v\rVert^2=q^km$（$q\nmid m$）。$k$ 为偶数时令 $h_q(v)=0$，$k$ 为奇数时令 $h_q(v)$ 为勒让德符号 $(m/q)$；$v$ 乘以有理数只使 $\lVert v\rVert^2$ 乘以平方数，故 $h_q$ 是射线的函数。它在每个标架上和为 $0$：三个模方之积是行列式的平方，所以 $k$ 为奇数的恰有零个或两个；若为两个，相应的单位部分为 $a,b$，第三个为 $c$，则 $x^2+y^2+z^2$ 在 $q$ 进数域上等价于 $q(aX^2+bY^2)+cZ^2$。假如 $(a/q)=(b/q)$，因 $-1$ 模 $q$ 不是平方，$aX^2+bY^2$ 模 $q$ 只有平凡零点，于是本原零点须满足 $q\mid Z$，继而 $q\mid X,Y$，矛盾；而 $x^2+y^2+z^2$ 在奇素数 $q$ 处确有非零零点。故 $(a/q)=-(b/q)$。取 $q=3$，$f=(1+h_3)/3$ 就是正文的例子。

射线的远近按夹角衡量。标架函数 $f$ 若在一条射线 $p$ 处连续，就必为 $v^{\mathsf T}\rho v/\lVert v\rVert^2$，$\rho$ 是实对称矩阵；所以不取这种形式的标架函数处处不连续。设 $p$ 为任一实方向，$f$ 在 $p$ 的某邻域内的有理射线上振幅不超过 $\varepsilon$，实方向 $x\perp p$。在 $p$ 近旁取定两条有理射线 $p_1,p_2$，使 $x,p_1,p_2$ 线性无关。对充分靠近 $x$ 的有理射线 $x',x''$，过 $x',p_1$ 与过 $x'',p_2$ 各作一张平面，两者都是有理的，交于一条有理射线 $y$；$x',x''\to x$ 时，两平面趋于只交于 $x$ 的两张平面，所以 $y$ 也在 $x$ 附近。在第一张平面内，$x'$ 与 $y$ 各有一条垂直的有理射线 $u',u$，都在 $p$ 附近，两对射线都由该平面的法线补成标架，故 $f(x')+f(u')=f(y)+f(u)$，从而 $\lvert f(x')-f(y)\rvert\le\varepsilon$；对 $x''$ 同理，所以 $f$ 在 $x$ 附近振幅不超过 $2\varepsilon$。任一方向都与 $p^\perp$ 中某个方向垂直，故 $f$ 在每个方向附近振幅不超过 $4\varepsilon$。令 $\varepsilon\to0$，$f$ 连续延拓到实射线；有理旋转在 $\mathrm{SO}(3)$ 中稠密，延拓后仍是标架函数，而实三维空间上的连续标架函数都是二次型（A. M. Gleason，*J. Math. Mech.* 6, 885–893, 1957，定理 2.3，其中不要求非负；上面对振幅的估计是该文引理 2.6 与 2.7 在有理射线上的改写；`文献结果，未在本书形式化`）。

## I.9 $\mathbb{Q}^n$ 射线上的可加指派（`手工推导`） {#sec-appendix-i-9}

$\mathbb{Q}^n$ 取标准内积，$N(v)=v\cdot v$ 称为 $v$ 的范数（即模方），射线的范数指它的本原整向量的范数；射线指 $\mathbb{Q}v$（$v\ne0$），标架指 $n$ 条两两正交的射线。设实值函数 $f$ 在每个标架上的和都等于同一个数 $w$；不假设 $f$ 非负、有界或连续。结论：$n\ge4$ 时，存在唯一的实对称矩阵 $A$，使 $f(\mathbb{Q}v)=v^{\mathsf T}Av/v^{\mathsf T}v$，且 $\operatorname{Tr}A=w$。记 $F(v)=N(v)f(\mathbb{Q}v)$，$F(0)=0$，则 $F(\lambda v)=\lambda^2F(v)$（$\lambda\in\mathbb{Q}$），要证 $F$ 是二次型。$f$ 与相似变换复合后仍满足同一假设。

**第一步：一条有限恒等式（$n=4$）。** 下列 `31` 个标架各配系数 $y$，系数之和为 $0$。

- $y=3/2$: $(0,0,0,1)\;(0,1,-1,0)\;(1,1,1,0)\;(2,-1,-1,0)$.
- $y=1$: $(0,0,0,1)\;(1,-1,0,0)\;(1,1,-2,0)\;(1,1,1,0)$; $(0,0,1,-1)\;(1,-1,0,0)\;(1,1,-1,-1)\;(1,1,1,1)$; $(0,1,-1,-2)\;(1,1,1,0)\;(2,-2,0,-1)\;(2,1,-3,2)$; $(0,1,-1,-1)\;(1,-1,0,-1)\;(1,0,-1,1)\;(1,1,1,0)$; $(0,2,-1,-1)\;(1,2,6,-2)\;(2,1,0,2)\;(4,-2,-1,-3)$; $(1,-3,-3,-1)\;(1,-1,2,-2)\;(2,2,-1,-1)\;(3,-1,1,3)$; $(1,-1,-3,-2)\;(1,2,-3,4)\;(3,-2,1,1)\;(3,4,1,-2)$.
- $y=1/2$: $(0,0,1,0)\;(0,1,0,-3)\;(0,3,0,1)\;(1,0,0,0)$; $(0,1,-2,-2)\;(2,-4,-3,1)\;(2,0,1,-1)\;(3,4,-2,4)$; $(0,1,-1,-6)\;(0,3,-3,1)\;(1,1,1,0)\;(2,-1,-1,0)$; $(0,2,-2,-1)\;(1,-1,0,-2)\;(1,1,1,0)\;(3,-1,-2,2)$; $(0,2,-1,-2)\;(1,-3,2,-4)\;(1,-1,-2,0)\;(6,2,2,1)$; $(1,-1,-6,0)\;(1,1,0,-2)\;(1,1,0,1)\;(3,-3,1,0)$; $(1,-1,0,-1)\;(1,1,-1,0)\;(2,-3,-1,5)\;(3,2,5,1)$.
- $y=-1/2$: $(0,0,0,1)\;(1,-1,-6,0)\;(1,1,0,0)\;(3,-3,1,0)$; $(0,0,1,0)\;(1,-1,0,-2)\;(1,-1,0,1)\;(1,1,0,0)$; $(0,1,-2,-2)\;(1,-2,-1,0)\;(1,2,-3,4)\;(6,2,2,-1)$; $(0,1,-1,-6)\;(0,1,1,0)\;(0,3,-3,1)\;(1,0,0,0)$; $(0,1,-1,0)\;(0,1,1,0)\;(1,0,0,-3)\;(3,0,0,1)$; $(0,2,-2,-1)\;(2,-1,-1,0)\;(2,1,3,-4)\;(3,4,2,4)$; $(0,2,-1,-2)\;(1,-1,-2,0)\;(1,1,0,1)\;(3,-1,2,-2)$; $(0,2,-1,-1)\;(1,1,1,1)\;(3,-1,-3,1)\;(3,-1,2,-4)$; $(0,2,-1,-1)\;(2,-3,-1,-5)\;(2,0,-1,1)\;(3,2,5,-1)$; $(1,-3,-3,-1)\;(1,1,-1,1)\;(1,1,0,-2)\;(4,-2,3,1)$.
- $y=-1$: $(0,0,1,-1)\;(0,1,-1,-1)\;(2,2,1,1)\;(3,-2,-1,-1)$; $(0,1,-1,-2)\;(1,2,6,-2)\;(2,-2,0,-1)\;(4,3,-1,2)$; $(0,1,-1,-1)\;(1,2,0,2)\;(2,-1,-1,0)\;(2,1,3,-2)$; $(1,-3,-1,-3)\;(1,1,-2,0)\;(1,1,1,-1)\;(4,-2,1,3)$; $(1,-1,-3,-2)\;(1,-1,0,1)\;(1,-1,2,-2)\;(1,1,0,0)$.
- $y=-2$: $(0,0,0,1)\;(0,0,1,0)\;(1,-1,0,0)\;(1,1,0,0)$.

把加权和对 $x_1\leftrightarrow x_2$、$x_3\to-x_3$、$x_4\to-x_4$ 生成的 `8` 个对称取平均，其余射线全部消去，只剩

$$
3f(1,1,1,0)+3f(1,1,-1,0)-4f(1,1,0,0)-2f(0,0,1,0)=0,
$$

即 $F(a+b)+F(a-b)=2F(a)+2F(b)$ 在 $a=(1,1,0,0)$、$b=(0,0,1,0)$ 处成立；与带符号置换复合，得到它的各个像。

**第二步：范数不超过 $6$ 的射线。** 设 $T$ 为本原整向量范数是 $1,2$ 的 `16` 条射线，$S$ 为范数是 $1,2,3,4,6$ 的 `88` 条射线。标架 $e_i+e_j,e_i-e_j,e_k,e_l$ 与坐标标架给出 $F(e_i+e_j)+F(e_i-e_j)=2F(e_i)+2F(e_j)$，所以有唯一的二次型在 $T$ 上等于 $F$，其迹为 $w$。减去它，可设 $F$ 在 $T$ 上为 $0$ 且 $w=0$。范数 $3$：第一步说明 $(\pm1,\pm1,\pm1,0)$ 每改变一个坐标的符号，$F$ 就变号；三个坐标全变号是同一条射线，$F$ 却变号三次，故 $F=0$。范数 $4$：标架 $(1,1,1,1),(1,1,-1,-1),(1,-1,0,0),(0,0,1,-1)$ 及其像说明，同时改变两个坐标的符号，$F$ 就变号；先改第 $3,4$ 个再改第 $2,3$ 个，等于只改第 $2,4$ 个，故 $F=0$。范数 $6$：用标架 $(2,1,1,0),(0,1,-1,0),(1,-1,-1,0),e_4$ 及其像。于是 $F$ 在 $S$ 上等于一个二次型，它由 $T$ 上的值唯一确定。

**第三步：平移。** 把 $\mathbb{Q}^4$ 看作有理四元数代数 $H$，$N(x)=x\bar x$；$L_a x=ax$、$R_a x=xa$ 是相似变换，设 $\Gamma$ 是它们生成的群。对 $g\in\Gamma$，把第二步用于 $f\circ g$，得到唯一的二次型 $Q_g$，在射线 $gS$ 上等于 $F$。令 $K=\{k\in\Gamma: Q_{gk}=Q_g\ \text{对一切}\ g\in\Gamma\}$，它是群。若 $kT\subset S$，则 $k\in K$，因为 $Q_{gk}$ 与 $Q_g$ 在 $gkT$ 上都等于 $F$。设 $\mathcal{O}$ 为赫尔维茨整四元数环。`24` 个单位 $u$ 满足 $uT\subset S$：$ut$ 范数为 $1$ 或 $2$，$\mathcal{O}$ 中范数 $1$ 的元素所在射线的本原范数是 $1$ 或 $4$，范数 $2$ 的元素坐标都是整数。坐标为整数、范数为 $3$ 的 $u$ 也满足，因为 $ut$ 是范数 $3$ 或 $6$ 的整向量。$\mathcal{O}$ 中范数 $3$ 的元素都是单位乘以这样的 $u$（坐标为半奇数的 $x$ 可写成 $2y+\omega$，$y$ 为整向量，$\omega$ 为单位，则 $\bar\omega x=1+2\bar\omega y$ 的坐标是整数）；$\mathcal{O}$ 是主理想环，范数为 $3^m$ 的元素是 $m$ 个范数 $3$ 元素之积。记 $R=\mathcal{O}[1/3]$，于是对一切可逆元 $u\in R^\times$ 有 $L_u\in K$；由 $u=L_u1$ 得

$$
F(gu)=Q_g(gu)\qquad(g\in\Gamma,\ u\in R^\times).
$$

**第四步：$N(c)=1$ 时 $L_c\in K$。** $c=-1$ 不改变射线，显然。否则取 $d$ 为 $1+c$ 的正整数倍，使 $d\in\mathcal{O}$；由 $c(1+\bar c)=1+c$ 得 $c=d\bar d^{-1}$。令 $m=N(d)$，$k(x)=\bar dx\bar d$，$k_0(x)=dx\bar d$，则 $L_c=k_0k^{-1}$，只需证 $k,k_0\in K$。设 $h$ 为其中之一，$R^1$ 为 $R$ 中范数 $1$ 的元素之群，$X=\{x\in R^1: h(x)/m\in R\}$；$h(x)/m$ 的范数总是 $1$。对 $x\in X$，把上式分别用于 $(g,h(x)/m)$ 与 $(gh,x)$，得 $Q_g(gh(x))=F(gh(x))=Q_{gh}(gh(x))$。所以二次型 $q=(Q_{gh}-Q_g)\circ gh$ 在 $X$ 上为零，要证 $q=0$。

$H$ 在 $3$ 处分裂，所以范数 $1$ 的群在 $3$ 处不紧，可对位集 $\{\infty,3\}$ 用强逼近定理：$R^1$ 在 $\prod_{p\ne3}\mathcal{O}_p^1$ 中稠密（$H$ 在实数处是紧的，只取 $\{\infty\}$ 时该定理不成立）。对 $p\ne3$ 令 $X_p=\{x\in\mathcal{O}_p^1: h(x)/m\in\mathcal{O}_p\}$，它是开集，$p\nmid m$ 时就是 $\mathcal{O}_p^1$。每个 $X_p$ 都非空：对 $k_0$，$k_0(x)/m=dxd^{-1}$，取 $x=1$；对 $k$ 与 $p=2$，$\mathcal{O}_2$ 含可除代数 $H_2$ 中一切范数 $1$ 的元素；对 $k$ 与 $p\ge5$，$\mathcal{O}_p\cong M_2(\mathbb{Z}_p)$，范数是行列式，写 $\bar d=k_1\operatorname{diag}(p^r,p^s)k_2$（$k_i\in\mathrm{GL}_2(\mathbb{Z}_p)$），取 $x=k_2^{-1}zk_1^{-1}$，$z$ 为反对角矩阵，元素是 $p$ 进单位且使 $\det x=1$，则 $\bar dx\bar d=p^{r+s}k_1zk_2$，而 $m$ 是 $p^{r+s}$ 乘以单位。因此 $X$ 在非空开集 $\prod_{p\ne3}X_p$ 中稠密；取素数 $p\nmid6m$，$X$ 在 $\mathrm{SL}_2(\mathbb{Z}_p)$ 中稠密。若在 $X$ 上为零的实二次型不全为 $0$，则因 $X$ 的坐标是有理数，也有非零的有理系数二次型 $q'$ 在 $X$ 上为零，从而在 $\mathrm{SL}_2(\mathbb{Z}_p)$ 上为零。$\det y\in1+p\mathbb{Z}_p$ 时 $\det y=s^2$，$q'(y)=s^2q'(y/s)=0$；这样的 $y$ 组成 $\mathbb{Q}_p^4$ 的非空开集，故 $q'=0$，矛盾。所以 $q=0$，$h\in K$。

**第五步：合成一个二次型。** $F(v)=Q_{L_v}(v)$。若 $N(v')=N(v)$，则 $v'=cv$，$N(c)=1$，$L_{v'}=L_vL_{v^{-1}cv}$，由第四步 $Q_{L_{v'}}=Q_{L_v}$。所以对每个范数 $b$ 有二次型 $P_b$，使 $F=P_b$ 在范数为 $b$ 的向量上成立；标架 $v,iv,jv,kv$ 的四个范数相同，给出 $\operatorname{Tr}P_b=w$。$n=3$ 时结论不成立（反例见[附录 I.8](#sec-appendix-i-8)），那里的反例不能搬到四维，原因也在于此：四维中每条射线都在一个等范数的标架里，只依赖范数的 $f$ 必为常数 $w/4$；三维中等范数的标架要求范数是平方数。设同一标架 $v_1,\dots,v_4$ 的范数为 $b_1,\dots,b_4$。$\mathrm{SO}_4(\mathbb{Q})$ 在 $\mathrm{SO}_4(\mathbb{R})$ 中稠密，所以 $\sum_iP_{b_i}(u_i)=w$ 对一切与它同向的实标准正交基成立。比较 $(u_1,u_2,u_3,u_4)$ 与 $(u_2,-u_1,u_3,u_4)$，知 $E=P_{b_1}-P_{b_2}$ 在任意两个正交单位向量上取值相同，故在单位球面上为常数；迹为零，所以 $E=0$。任给 $b>0$，由四平方和定理取 $N(x,y,z,t)=b$，可设 $(x,y)\ne0$；它与 $(-y,x,0,0)$ 正交，$(x,y,0,0)$ 又与 $e_3$ 正交，故 $P_b=P_{x^2+y^2}=P_1$。于是 $F=P_1$，$n=4$ 得证。

**第六步：$n\ge5$。** 设 $n-1$ 维已证。$N(u)=1$ 时，由维特定理 $u^\perp$ 与 $\mathbb{Q}^{n-1}$ 等距，$f$ 在 $u^\perp$ 上满足假设，所以 $F|_{u^\perp}$ 是二次型。各 $e_k^\perp$ 上的二次型在交上一致，$x_ix_j$ 的系数可在任一 $k\ne i,j$ 处读出，因而有 $\mathbb{Q}^n$ 上的二次型 $Q$，在每个 $e_k^\perp$ 上等于 $F$。若 $N(u)=1$、$u\ne\pm e_k$，则 $(F-Q)|_{u^\perp}$ 在 $u^\perp\cap e_k^\perp$（$k=1,\dots,n$）上为零；其中至多两个重合（仅当 $u$ 在某两个坐标轴张成的平面内），至少有四个不同的超平面，而非零二次型至多在两个超平面上为零，所以 $F=Q$ 在 $u^\perp$ 上成立。任给 $v\ne0$，$v^\perp$ 正定且维数不小于 $4$，在每个 $\mathbb{Q}_p$ 与 $\mathbb{R}$ 上都表示 $1$，由哈塞—闵可夫斯基定理在 $\mathbb{Q}$ 上也表示 $1$，即有 $u\perp v$，$N(u)=1$。故 $F(v)=Q(v)$。证毕。

若 $f$ 还取值于 $[0,1]$ 且 $w=1$，则由有理方向稠密，$A$ 半正定、迹为 $1$；若又有 $f(\mathbb{Q}\psi)=1$，则 $A$ 是到 $\psi$ 的正交投影，$f(\mathbb{Q}v)=(v\cdot\psi)^2/(N(v)N(\psi))$。

所用的已知定理：四元数代数的强逼近定理见 J. Voight, *Quaternion Algebras*, Graduate Texts in Mathematics 288, Springer, 2021，定理 28.5.3；维特消去定理（定理 4）、非退化的四元及四元以上 $p$ 进二次型表示一切非零数（定理 6 的推论）以及哈塞—闵可夫斯基定理（定理 8 及推论 1）见 J.-P. Serre, *A Course in Arithmetic*, Graduate Texts in Mathematics 7, Springer, 1973，第四章（`文献结果，未在本书形式化`）。

## I.10 §38.26 中两条探针界的证明 {#sec-appendix-i-10}

本节证明[§38.26.4](ch38-s26-hitchhikers-guide-to-klein64-and-dont-panic.md#sec-ch38-26-4)开放问题框前一段的两条手工推导。记号同那里：未知除数为正整数 $d$，探针 $a$ 是自选的自然数，读数是 $a \bmod d$。I.10.1 的下界已有冻结的 Lean 声明，在该处引用；其余部分没有。

### I.10.1 事先定好的探针（`手工推导`） {#sec-appendix-i-10-1}

称探针 $a_1,\dots,a_k$ 分辨全部 $d \le N$，是指 $d \mapsto (a_1 \bmod d,\dots,a_k \bmod d)$ 在 $\{1,\dots,N\}$ 上是单射。先记两个事实。写 $a = qd + s$（$0 \le s < d$），则 $a \bmod 2d$ 在 $q$ 为偶数时是 $s$、为奇数时是 $s+d$，所以 $a \bmod d = a \bmod 2d$ 当且仅当 $\lfloor a/d \rfloor$ 是偶数。对 $d < e$，记 $g = \gcd(d,e)$、$d = gu$、$e = gv$，写 $a = te + s$（$0 \le s < e$），则 $a \bmod d = a \bmod e$ 当且仅当 $s < d$ 且 $u \mid t$；特别地，$[d,e)$ 中的探针总能分辨 $d$ 与 $e$。

下界：设 $k \ge 0$、$N \ge 27^{2^{k+1}}$，则对任意 $k$ 个不超过 $N$ 的探针，总有满足 $2d \le N$ 的正整数 $d$，使 $d$ 与 $2d$ 的读数全部相同，所以它们不能分辨全部 $d \le N$；换言之，能分辨全部 $d \le N$ 的 $k$ 个探针必满足 $N < 27^{2^{k+1}}$，$N \ge 2$ 时即 $k > \log_2 \log_{27} N - 1$（[`fixed_probe_collision`](lean:D5/S3/Arith/DiophantineApproximation/FixedProbeCollision.fixed_probe_collision)）。$k = 0$ 时没有探针，取 $d = 1$ 即可；以下设 $k \ge 1$。令 $\theta_i = a_i/N \in [0,1]$，排成 $\theta_1 \ge \dots \ge \theta_k$，并记 $\theta_{k+1} = 0$。取 $s$ 为使 $\theta_{j+1} \le \theta_1 \cdots \theta_j/(3 \cdot 9^j)$ 的最小 $j \in \{0,\dots,k\}$（空积为 $1$；$j = k$ 总满足），则 $\theta_1,\dots,\theta_s > 0$。对 $0 \le j \le s$ 记 $R_j = 9^j/(\theta_1 \cdots \theta_j)$，则 $R_0 = 1$，且由 $s$ 的取法，$j < s$ 时 $\theta_{j+1} > 1/(3R_j)$，即 $R_{j+1} = 9R_j/\theta_{j+1} < 27R_j^2$，归纳得 $R_j \le 27^{2^j-1}$。若 $s = 0$，各 $\theta_i \le \tfrac13$，取 $z = 1$。否则对 $i \le s$ 令 $M_i = \lceil 8/\theta_i \rceil \le 9/\theta_i$，把 $[0,1)^s$ 分成 $Q = M_1 \cdots M_s \le R_s$ 个小盒，第 $i$ 个坐标方向的边长为 $1/M_i$。$q = 0,1,\dots,Q$ 给出的 $Q+1$ 个点（第 $i$ 个坐标是 $q\theta_i$ 的小数部分）中有两个落在同一小盒，取它们的 $q$ 之差，可得 $1 \le q \le Q$ 使每个 $q\theta_i$（$i \le s$）与最近整数之差不超过 $1/M_i \le \theta_i/8$；取 $z = q + \tfrac14$。对 $i \le s$，$\theta_i z$ 减去某整数后落在 $[\theta_i/8, 3\theta_i/8]$ 内。对 $i > s$，由 $\theta_i \le \theta_{s+1} \le 1/(3R_s)$ 与 $R_s \ge 9$ 得 $0 \le \theta_i z \le (R_s + \tfrac14)/(3R_s) \le \tfrac13 + \tfrac{1}{108} < \tfrac38$。所以每个 $\theta_i z$ 的小数部分都不超过 $\tfrac38$，且 $1 \le z \le Z := 27^{2^k-1} + \tfrac14$，而 $32Z^2 < 33 \cdot 27^{2^{k+1}-2} < 27^{2^{k+1}} \le N$。令 $d = \lfloor N/(2z) \rfloor \ge 1$、$z' = N/(2d)$，则 $z \le z' < z/(1 - 2z/N) \le z + 4z^2/N$，于是 $\theta_i z'$ 比 $\theta_i z$ 至多大 $4Z^2/N < \tfrac18$，它的小数部分因此仍小于 $\tfrac12$。而 $a_i/d = 2\theta_i z'$，故每个 $\lfloor a_i/d \rfloor$ 都是偶数，$d$ 与 $2d \le N$ 的读数相同。由此，对一切 $N \ge 2$，探针不超过 $N$ 时所需个数大于 $\log_2 \ln N - 3$（这个较弱的推论不在上述声明中，`手工推导`）：$N < 27^4$ 时 $\ln N < 16$，右端小于 $1$；$N \ge 27^4$ 时取使 $27^{2^{k+1}} \le N$ 的最大 $k$，则 $N < 27^{2^{k+2}}$，所需个数至少是 $k+1 > \log_2 \ln N - 1 - \log_2 \ln 27$，而 $\log_2 \ln 27 < 1.73$。

上界：设 $N \ge 496$、$B \ge N-1$、$\rho = 32/31$，则 $N-1$、$\lfloor N\rho^{-j} \rfloor$（$j = 1,\dots,90$）再加 $\lceil 5.61\ln N \rceil$ 个适当选取的 $[\lceil N/2 \rceil, N-1]$ 中的探针能分辨全部 $d \le N$，共至多 $5.61\ln N + 92$ 个。先看 $d > N/16$ 的对 $d < e$。若 $u \ge 16$：$e = N$ 时 $N-1 \in [d,e)$；否则 $t = \lfloor (N-1)/e \rfloor$ 介于 $1$ 与 $15$ 之间，不被 $u$ 整除，探针 $N-1$ 即分辨二者。若 $u \le 15$：$e/d \ge 16/15 > \rho^2$，区间 $[d\rho, d\rho^2)$ 恰含一个 $N\rho^{-j}$；由 $d\rho^2 \le \tfrac{15}{16}\rho^2 N < N$ 与 $d\rho > N\rho/16$ 得 $1 \le j \le 86$，又 $d \ge 32$ 使 $d\rho - 1 \ge d$，所以 $\lfloor N\rho^{-j} \rfloor$ 落在 $[d,e)$ 中。再看 $d \le N/16$ 的对。在 $[\lceil N/2 \rceil, N-1]$ 中均匀随机取 $a$，满足 $s < d$ 且 $u \mid t$ 的 $a$ 至多有 $d\bigl((N/2 + d)/(ue) + 1\bigr) = (N/2 + d)/v + d \le \tfrac{11N}{32}$ 个（$v \ge 2$），而这个区间至少含 $(N-1)/2$ 个整数，所以一次碰撞的概率至多 $\tfrac{11N}{16(N-1)} < 0.7$。这样的对少于 $N^2/16$ 个，独立取 $k$ 个这样的探针后仍未分辨的对，其个数的期望小于 $\tfrac{N^2}{16} 0.7^k$；$k \ge 5.61\ln N$ 时它小于 $1$，故必有一种取法分辨全部这样的对。

### I.10.2 位数代价的常数（`手工推导`） {#sec-appendix-i-10-2}

设 $d$ 没有先验上界，后一问可依前面的答案选定，问法在 $d$ 上的代价 $C(d)$ 是认出 $d$ 之前所问全部探针的二进制位数之和。下面证明：对任何问法，$\limsup_{d \to \infty} C(d)/\log_2 d \ge 5$；而有问法使这一上极限等于 $3 + 2\sqrt{2}$。

上界：取 $\rho = 1 + 1/\sqrt{2}$、$\ell_j = \lceil \rho^j \rceil$（它严格递增）与 $A_j = 2^{\ell_j} - 1$，依次问 $A_1, A_2, \dots$，到读数 $r$ 首次小于 $A_k$ 时，$A_k - r$ 是 $d$ 的正倍数，再问 $A_k - r - 1$ 得 $d - 1$。此时 $d > A_{k-1}$，故 $\log_2 d \ge \ell_{k-1}$，而代价至多 $\ell_1 + \dots + \ell_k + \ell_k$。二者之比在 $k \to \infty$ 时趋于 $\rho^2/(\rho - 1) + \rho$，这是该式在 $\rho > 1$ 上的最小值（在 $2\rho^2 - 4\rho + 1 = 0$ 处取得），等于 $3 + 2\sqrt{2}$。这个值确实达到：$k \ge 3$ 时取 $d = 2^{\ell_{k-1}}$，读数到第 $k$ 问才首次小于探针，末问 $2^{\ell_k} - d - 1$ 恰有 $\ell_k$ 位，所以代价恰为 $\ell_1 + \dots + \ell_k + \ell_k$，而 $\log_2 d = \ell_{k-1}$。

下界：设某问法有 $c < 5$ 使充分大的 $d$ 都满足 $C(d) < c\log_2 d$。看读数一直等于探针的那条路径（$d$ 大于已问的全部探针时就走这条路），记其上依次刷新最大值的探针为 $m_1 < m_2 < \cdots$。这一列是无穷的，否则比它们都大的无穷多个 $d$ 读数相同。记 $m_i$ 的位数为 $b_i$，$S_i = b_1 + \dots + b_i$。取 $d = m_i + 1$，则 $\log_2 d \le b_i$，且 $M = m_{i+1}$ 之前所问的探针都不超过 $m_i$，读数等于探针本身，所以 $d$ 沿这条路径一直问到 $M$，$C(d) \ge S_{i+1}$。若 $M \ge 2d$，令 $n = M - (M \bmod d)$，它是 $d$ 的倍数且 $n \ge 2d$；对不超过 $m_i$ 的探针，$n$ 与 $d$ 都读出探针本身，又 $n \le M < 2n$ 使 $M \bmod n = M - n = M \bmod d$，所以到 $M$ 为止二者的全部读数相同；此后小于 $d$ 的探针仍分不开它们，必须再问一个不小于 $d$ 的探针，所以 $C(d) \ge S_{i+1} + b_i$。若 $M < 2d$，则 $M \le 2m_i + 1$，$b_{i+1} \le b_i + 1$。于是对充分大的 $i$ 总有 $S_{i+1} \le c(S_i - S_{i-1})$；前一情形还有 $S_{i+1} \le (c-1)(S_i - S_{i-1})$，后一情形有 $S_{i+1} - S_i \le S_i - S_{i-1} + 1$。令 $x_i = S_i/S_{i-1}$，由第一式与 $x_{i+1} > 1$ 得 $x_i > c/(c-1)$，所以 $S_i$ 至少按公比 $c/(c-1)$ 增长，$\sum_i 1/S_i < \infty$。前一情形 $x_{i+1} \le (c-1)(1 - 1/x_i) \le x_i - \delta$，其中 $\delta = 2\sqrt{c-1} - (c-1) > 0$ 是因为 $c - 1 < 4$；后一情形 $x_{i+1} \le 2 - 1/x_i + 1/S_i \le x_i + 1/S_i$。前一情形若出现无穷多次，后一情形的增量之和有限，$x_i$ 终将小于 $1$。若只出现有限次，则 $y_i = x_i - 1$ 此后有界，满足 $y_i > 1/(c-1)$ 与 $y_{i+1} \le y_i/(1 + y_i) + 1/S_i \le y_i - \eta + 1/S_i$，其中 $\eta > 0$ 是固定常数，$y_i$ 也终将为负。两者都与 $x_i > 1$ 矛盾，所以上极限至少是 $5$。

## I.11 按固定比例衰减的存活概率需要多少能级（`手工推导`） {#sec-appendix-i-11}

本节证明[§39.18.3](ch39-s48-stationary-42-horn-torus-eversion-time-blackhole-decay-dynamics.md#sec-ch39-48-3)模态 C 中只要求概率的各条断言。设 $0<x<1$，$r=\sqrt{x}$。$n$ 个能级“守到第 $T$ 拍”，指 $\mathbb{C}^n$ 上有幺正 $U$ 与单位向量 $\psi$，使 $a_t=\langle\psi,U^t\psi\rangle$ 对 $t=1,\dots,T$ 满足 $\lvert a_t\rvert^2=x^t$；$x$ 就是正文的 $\lvert c\rvert^2$。下文带 Lean 链接的各句已有冻结的 Lean 声明，其余结论没有。记 $\psi$ 在 $U$ 的各特征方向上的权重为 $p_1,\dots,p_n$（和为 $1$，可以为零），特征值为 $e^{i\theta_1},\dots,e^{i\theta_n}$，则 $a_t=\sum_kp_ke^{it\theta_k}$。

**何时 $T$ 个能级就够。** 记 $M_T$ 为 $T+1$ 阶矩阵，对角元为 $1$，其余元素为 $-r^{\lvert i-j\rvert}$。$T$ 个能级能守到第 $T$ 拍，当且仅当 $M_T$ 不是正定的。若 $M_T$ 正定，则 $\psi,U\psi,\dots,U^T\psi$ 的格拉姆矩阵 $A$ 对任何 $v\ne0$ 满足 $v^*Av\ge\lvert v\rvert^{\mathsf T}M_T\lvert v\rvert>0$（$\lvert v\rvert$ 指逐个分量取模），这 $T+1$ 个向量线性无关，所以至少要 $T+1$ 个能级（[`levels_of_comparisonMatrix_posDef`](lean:D5/S3/Quantum/Decoherence/GeometricSurvivalLevels.levels_of_comparisonMatrix_posDef)）。若 $M_T$ 不正定，取 $a_t=r^te^{i\pi\tau}$（$1\le t\le T$），让 $\tau$ 从 $0$ 走到 $1$：相应的托普利茨矩阵从正定的 $(r^{\lvert i-j\rvert})$ 走到 $M_T$，途中第一次变为奇异时仍半正定，因而是某 $T+1$ 个向量的格拉姆矩阵，这些向量张成的空间至多 $T$ 维；把第 $i$ 个向量移到第 $i+1$ 个是保内积的，可以扩充为这个空间上的幺正变换。$r\le\frac13$ 时 $M_T$ 每行非对角元的绝对值之和小于 $\frac{2r}{1-r}\le1$，所以 $M_T$ 对每个 $T$ 都正定，必须用 $T+1$ 个能级；$r>\frac13$ 时 $M_T$ 全部元素之和除以 $T+1$ 趋于 $1-\frac{2r}{1-r}<0$，所以 $T$ 充分大时 $T$ 个能级就够。因此 $M_T$ 对每个 $T$ 都正定，当且仅当 $x\le\frac19$（[`comparisonMatrix_posDef_iff`](lean:D5/S3/Quantum/Decoherence/GeometricSurvivalLevels.comparisonMatrix_posDef_iff)）。又因非对角部分的最大特征值随 $r$ 严格上升，$M_T$ 的正定性只在 $\det M_T=0$ 的最小正根处丧失一次，所以 $T=2,3,4$ 时 $T$ 个能级就够分别当且仅当 $x\ge\frac13$、$9x^3+5x^2+3x\ge1$、$x\ge\frac{\sqrt{13}-2}{9}$。

**$n$ 个能级能守多久。** 必有 $\bigl(\sum_kp_k^2\bigr)\bigl(1+T\frac{1-x}{1+x}\bigr)\le1$，从而 $T\le(n-1)\frac{1+x}{1-x}$（[`horizon_bound`](lean:D5/S3/Quantum/Decoherence/GeometricSurvivalLevels.horizon_bound)）。矩阵 $K=(x^{\lvert i-j\rvert})_{0\le i,j\le T}$ 的元素是 $\lvert a_{j-i}\rvert^2=\sum_{k,l}p_kp_le^{i(j-i)(\theta_k-\theta_l)}$，其中 $k=l$ 的各项合成 $s\mathbf{1}\mathbf{1}^{\mathsf T}$，$s=\sum_kp_k^2\ge\frac1n$，其余各项之和半正定。所以 $K-s\mathbf{1}\mathbf{1}^{\mathsf T}$ 半正定，$s\,\mathbf{1}^{\mathsf T}K^{-1}\mathbf{1}\le1$；而 $K^{-1}\mathbf{1}$ 的首末两个分量是 $\frac1{1+x}$，其余是 $\frac{1-x}{1+x}$，故 $n\ge\frac1s\ge\mathbf{1}^{\mathsf T}K^{-1}\mathbf{1}=1+T\frac{1-x}{1+x}$。

**两个能级守不到第 `3` 拍。** 记相位差为 $\theta$，前两拍给出 $4\cos^2\frac\theta2=1+x$，第 `3` 拍则要求 $(4\cos^2\frac\theta2-1)^2=1+x+x^2$，即 $x^2=1+x+x^2$，不可能（[`horizon_of_few_levels`](lean:D5/S3/Quantum/Decoherence/GeometricSurvivalLevels.horizon_of_few_levels)）。

**三个能级的方程。** 设 $\{i,j,k\}=\{1,2,3\}$，$y_k=\cos(\theta_i-\theta_j)$，$q_k=\frac{4p_ip_j}{1-x}\sin^2\frac{\theta_i-\theta_j}{2}$。由 $1-\lvert a_t\rvert^2=\sum_{i<j}4p_ip_j\sin^2\frac{t(\theta_i-\theta_j)}{2}$ 对 $t$ 取二阶差分，守到第 $T$ 拍等价于 $q_1+q_2+q_3=1$ 且 $\sum_kq_k\cos\bigl(t(\theta_i-\theta_j)\bigr)=-\frac{(1-x)x^{t-1}}{2}$（$1\le t\le T-1$），即矩 $m_t=\sum_kq_ky_k^t$ 在 $t\le T-1$ 时取定值

$$
m_1=\frac{x-1}{2},\quad m_2=\frac{x^2-x+2}{4},\quad m_3=\frac{x^3-x^2+3x-3}{8},\quad m_4=\frac{x^4-x^3+4x^2-4x+6}{16}.
$$

记 $e=y_1+y_2+y_3$，$e_2=y_1y_2+y_2y_3+y_3y_1$，$e_3=y_1y_2y_3$。三个相位差之和为零，即 $1-e^2+2e_2+2e_3=0$；$T\ge4$ 时又有 $m_3-em_2+e_2m_1-e_3=0$。两式解得

$$
e_3=\frac{2(x-1)e^2-2(x^2-x+2)e+x^3-x^2+x-1}{4(1+x)},\qquad e_2=\frac{e^2-1}{2}-e_3.
$$

**三个能级守不到第 `5` 拍。** 这时还有 $m_4-em_3+e_2m_2-e_3m_1=0$，代入上式后化为 $4e^2+(6-2x)e+x^2-x+2=0$，其判别式为 $4(1+x)(1-3x)$，所以 $x\le\frac13$；而前面的界在 $n=3$、$T=5$ 时给出 $x\ge\frac37$。两者矛盾（[`horizon_of_few_levels`](lean:D5/S3/Quantum/Decoherence/GeometricSurvivalLevels.horizon_of_few_levels)）。

**三个能级守到第 `4` 拍，当且仅当 $x\ge\frac12$。** 两个能级守不到第 `3` 拍，所以三个权重都大于零，三个特征值互不相同，$y_k<1$。若 $y_1=y_2=u$，则 $y_3=2u^2-1$，$(y-u)(y-y_3)$ 及其 $y$ 倍对矩取值为零，给出两个关于 $u$ 的方程，其结式为 $\frac{x^2(1+x)^4}{64}\ne0$，所以 $y_1,y_2,y_3$ 互不相同，$q_k=\dfrac{m_2-(y_i+y_j)m_1+y_iy_j}{(y_k-y_i)(y_k-y_j)}$。令 $A_k=4p_ip_j=\frac{2(1-x)q_k}{1-y_k}$，则 $p_1+p_2+p_3=1$ 等价于 $(A_1A_2+A_2A_3+A_3A_1)^2=4A_1A_2A_3$。它对 $y_1,y_2,y_3$ 对称，代入 $e_2,e_3$ 并约去不为零的因子后成为 $F(e,x)=0$，$F$ 对 $e$ 为六次，首项系数 $64x(x^3-2x^2+2)$ 在 $(0,1)$ 内为正。反过来，若 $F$ 的一个实根给出互异的 $y_k\in[-1,1)$ 与全为正的 $q_k$，则相位差之和为零的条件给出三个相位，取 $p_k=\frac12\sqrt{A_iA_j/A_k}$，便得到守到第 `4` 拍的三个能级。以下用计算机代数作精确消元与实根隔离。记 $D$ 为以 $y_1,y_2,y_3$ 为根的三次式的判别式。$F$ 与 $D$ 对 $e$ 的结式在 $0<x<1$ 时没有零点，所以沿 $F$ 的实根 $D$ 不变号；$F$ 对 $e$ 的判别式在 $(0,1)$ 内只有三个零点，约为 $0.27269$、$0.46565$ 与恰好 $\frac12$。在 $x=\frac1{10},\frac3{10},\frac{12}{25}$ 处 $F$ 分别有 `6`、`4`、`2` 个实根，在前两个零点处各有一个二重实根，这些根处都有 $D<0$；其余实根都能沿 $x$ 延续到这三个取样点之一。所以 $x<\frac12$ 时 $y_1,y_2,y_3$ 不能全为实数，三个能级不够。

$x=\frac12$ 时 $F$ 有二重根 $e=-\frac14$，此时 $y_1,y_2,y_3$ 是 $32y^3+8y^2-16y-1=0$ 的三个根，权重约为 $0.3817,0.4742,0.1441$，确能守到第 `4` 拍。$x=\frac35$ 时 $F$ 的单根 $e\approx-0.62871$ 给出互异的 $y_k\in(-1,1)$ 与全为正的 $q_k$。$x$ 在 $(\frac12,1)$ 内变动时这个根一直延续：$y_k$ 因 $D>0$ 保持互异的实数；若某个 $y_k$ 先到达 $1$，由相位差之和为零知另两个相等，矛盾；互异的 $y_k$ 至多有一个等于 $-1$，此时另两个满足 $\lvert y_i\rvert,\lvert y_j\rvert<1$，由 $(1-y_i^2)(1-y_k^2)=(y_j-y_iy_k)^2$ 知第三个不越过 $-1$；若某个 $q_k$ 先到达 $0$，由 $A_k$ 的关系知另有一个 $q$ 也为 $0$，于是 $m_2=m_1^2$，即 $1+x=0$，不可能。所以 $x\ge\frac12$ 时三个能级都够。证毕。

**省下的能级数有界。** 设恰好需要 $n\le T$ 个能级，记 $k=T+1-n$ 为比 $T+1$ 省下的个数，$f(\theta)=\sum_{\lvert t\rvert\le T}a_te^{-it\theta}=1+2\operatorname{Re}\sum_{t=1}^Ta_te^{-it\theta}$（$a_{-t}=\overline{a_t}$）。那么 $f$ 在圆周上至少变号 $2k$ 次。这一步是斯图姆—胡尔维茨定理的正交性论证（定理陈述见 G. Katriel, [arXiv:math/0308159](https://arxiv.org/abs/math/0308159)，2003，定理 1，那里计的是零点数）：取 $Q(z)=\prod_{j=1}^n(z-e^{i\theta_j})$。对次数不超过 $k-1$ 的三角多项式 $g$，$\lvert Q\rvert^2g$ 的次数不超过 $T$，而 $f\frac{d\theta}{2\pi}$ 与 $\psi$ 的谱测度的矩在这些次数上相同，所以 $\int\lvert Q\rvert^2gf\,\frac{d\theta}{2\pi}=\sum_jp_j\lvert Q(e^{i\theta_j})\rvert^2g(\theta_j)=0$。圆周上的变号次数是偶数；若 $f$ 只变号 $2m\le2k-2$ 次，变号点为 $s_1,\dots,s_{2m}$，取 $g=\prod_i\sin\frac{\theta-s_i}2$（$m=0$ 时取 $g=1$），它是 $m$ 次三角多项式，且 $gf$ 不变号又不恒为零，上面的积分便不为零，矛盾。另一方面，$f$ 的零点数有与 $T$ 无关的上界。记 $s=x^{1/4}$，$L=\frac14\log\frac1x$，在带形 $\lvert\operatorname{Im}\theta\rvert\le L$ 内 $\lvert f\rvert\le\frac{1+s}{1-s}$；$f$ 的平均值为 $1$，故有实数 $\theta_0$ 使 $f(\theta_0)\ge1$。$\tanh\frac{\pi(\theta-\theta_0)}{4L}$ 把带形映为单位圆盘，$\theta_0$ 映为圆心，与 $\theta_0$ 相距不超过 $\pi$ 的实零点映到模不超过 $\tanh\frac{\pi^2}{4L}$ 处。除去这些零点对应的布拉施克因子后用最大模原理，若一周内零点有 $Z$ 个，则 $1\le\frac{1+s}{1-s}\bigl(\tanh\frac{\pi^2}{4L}\bigr)^Z$。由 $\log\coth u\ge2e^{-2u}$ 得

$$
k\le\frac Z2\le\frac14e^{2\pi^2/\log(1/x)}\log\frac{1+x^{1/4}}{1-x^{1/4}}.
$$

所以 $x$ 固定而 $T$ 增大时，所需能级数与 $T$ 之差有界，其比趋于 $1$；上面的线性下界只给出比值至少 $\frac{1-x}{1+x}$。

**$x\le\frac18$ 时的精确值。** 这时对每个 $T$，$M_T$ 正定就需要 $T+1$ 个能级，否则恰需 $T$ 个。由上述对 $r$ 的单调性，$T\le10$ 时只须查 $x=\frac18$；把 $M_T$ 的第 $i$ 行与第 $i$ 列各乘 $r^i$（$0\le i\le T$）后元素都是有理数，精确消元可知 $T\le10$ 时总是前一种情形，而 $x=\frac18$ 时从 $T=11$ 起是后一种。由上一段与“何时 $T$ 个能级就够”一段，只须证明 $f$ 至多变号两次，从而至多省一个。下面以 $r^t$ 为系数的各个上界都随 $r$ 增大，也随 $T$ 增大，所以只须对 $r=\frac1{2\sqrt2}$ 与全体 $t\ge1$ 估计。若 $f$ 变号四次以上，则有 $\alpha<\gamma<\beta$，$w=\beta-\alpha\le\pi$，使 $f(\alpha)<0$、$f(\gamma)>0$、$f(\beta)<0$（两个负值点取较短的弧）。若 $w\ge0.56$，记 $\delta=\frac w2$，则 $f(\alpha)+f(\beta)\ge2-4\sum_tr^t\lvert\cos t\delta\rvert$。$\delta$ 在 $0.28$ 与 $\frac\pi6$ 之间时，和式不超过 $r\cos\delta+r^2\cos2\delta+r^3\cos3\delta+\frac{r^4}{1-r}$，它递减，在 $0.28$ 处小于 $0.4994$；$\delta\ge\frac\pi6$ 时，和式不超过 $\frac{\sqrt3}2r+r^2+r^3+\frac{r^4}{1-r}<0.4996$。两种情形都得 $f(\alpha)+f(\beta)>0$，矛盾。若 $w\le0.56$，记 $a=\gamma-\alpha$，$b=\beta-\gamma$，考虑

$$
\Lambda=\frac{2\bigl(bf(\alpha)+af(\beta)\bigr)}{abw}-\left(\frac2{ab}-9\right)f(\gamma).
$$

因 $ab\le\frac{w^2}4$，括号为正，所以 $\Lambda<0$。但二阶差商等于二阶导数的加权平均，因此 $\Lambda\ge9-2\sum_tr^t\lvert9-t^2E_t\rvert$，其中 $E_t$ 是 $e^{it\xi}$ 的平均值，$\xi$ 按顶点在 $0$ 的三角形密度分布于 $[-a,b]$。这个分布满足 $\lvert\mathbb E\xi\rvert\le\mathbb E\lvert\xi\rvert\le\frac w3$、$\mathbb E\xi^2\le\frac{w^2}6$。对 $t=1,2$ 分别估计实部与虚部，得 $\lvert9-E_1\rvert\le\sqrt{(8+\frac{w^2}{12})^2+(\frac w3)^2}$ 与 $\lvert9-4E_2\rvert\le\sqrt{(5+\frac{4w^2}3)^2+(\frac{8w}3)^2}$，对 $t=3$ 用 $9\lvert1-E_3\rvert\le27\cdot\frac w3$，对 $t\ge4$ 用 $\lvert9-t^2E_t\rvert\le t^2-9+9t\cdot\frac w3$，得 $\sum_tr^t\lvert9-t^2E_t\rvert<2.839+0.703+0.223+0.488<\frac92$，于是 $\Lambda>0$，矛盾。

**省下的个数没有对一切 $x$ 通用的上界。** 对每个 $k\ge1$，只要 $x$ 充分接近 $1$，$k+1$ 个能级就能守到第 $2k$ 拍，至少省下 $k$ 个。记 $\varepsilon=1-x$，让一个能级的相位为 $0$、权重为 $1-\varepsilon\sum_j\delta_j$，其余 $k$ 个的相位为 $\theta_j$、权重为 $\varepsilon\delta_j$。把 $\frac{1-\lvert a_t\rvert^2}\varepsilon=\frac{1-x^t}\varepsilon$ 延拓到 $\varepsilon=0$，成为 $\sum_j2\delta_j(1-\cos t\theta_j)=t$（$1\le t\le2k$），它有解 $\theta_j=\frac{(2j-1)\pi}{2k}$、$2\delta_j(1-\cos\theta_j)=\frac1k$，这由 $\frac{1-\cos t\theta}{1-\cos\theta}=t+2\sum_{s<t}(t-s)\cos s\theta$ 与 $\sum_j\cos s\theta_j=0$（$1\le s<2k$）得出。该处对 $\delta_j,\theta_j$ 的雅可比矩阵可逆：若 $b_1,\dots,b_{2k}$ 是它的左零向量，则次数不超过 $2k$ 的三角多项式 $\sum_tb_t(1-\cos t\theta)$ 在 $0$ 与 $\pm\theta_j$ 处各有二重零点，共 $4k+2$ 个，所以恒为零。由隐函数定理，$\varepsilon$ 充分小时仍有权重为正的解。

$x>\frac18$ 时，第 `4` 拍以后没有像三个能级那样整齐的结论（`NUM`，双精度区间计算）：四个能级能守到第 `5` 拍，当且仅当 $x$ 不小于一个约为 $0.35953$ 的数；在 $x=\frac12$ 与 $x=\frac35$ 处四个能级能守到第 `6` 拍，在 $x=0.55$ 处却不能，所以衰减得更慢时所需的能级反而可能更多。守到第 `6` 拍的最少能级数，在 $x$ 小于约 $0.14537$（$\det M_6=0$ 的最小正根）时按上面的判据是 `7`；从该处到约 $0.30427$ 是 `6`；再往上是 `5`，只有在约 $0.46876$ 到 $0.53653$ 之间以及约 $0.58940$ 以上是 `4`（`NUM`，双精度随机初值搜索并沿 $x$ 延续，未作区间验证）。$x>\frac18$ 时一般的 $T$ 所需的最少能级数，本书没有确定。在 $x=\frac{31}{100},\frac14,\frac{23}{100}$ 处已能省下两个：分别有 $5,7,9$ 个能级守到第 `6`、`8`、`10` 拍（计算机辅助的证明，用区间算术验证解存在）。所以对某个 $T$ 能省下两个的那些 $x$，其下确界在 $\frac18$ 与 $\frac{23}{100}$ 之间。

## I.12 奇数维中两两不相关的可重复设置（`手工推导`） {#sec-appendix-i-12}

本节证明[§39.3](ch39-s26-axiom-omega-quantum-mechanics-five-postulates.md)中关于 $H=I$ 的断言。I.12.1 中各 $A_i$ 的线性无关、设置个数的计数不等式、奇数维的一般上界，以及恰有 $d^2-1$ 个设置的情形，有冻结的 Lean 声明，其余没有。复维数为 $d$ 时，一个设置由厄米矩阵 $A$（$-I\le A\le I$，效应为 $(I\pm A)/2$）与得到结果 $\pm$ 之后的态 $\sigma^\pm$ 组成，立即重复确定就是 $\operatorname{Tr}(\sigma^\pm A)=\pm1$。$H=I$ 指任意两个不同的设置 $i,j$ 都满足 $\operatorname{Tr}(\sigma_i^\pm A_j)=0$。$r(d)$ 是这样一组设置的最大个数。反过来，这样一组设置总能由测量后重新制备 $\sigma_i^\pm$ 的仪器实现，初态取 $(\sigma_1^++\sigma_1^-)/2$ 时各设置的首测都无偏。

记 $T_i=\sigma_i^++\sigma_i^-$，$D_i=(\sigma_i^+-\sigma_i^-)/2$，$S$ 为全体 $T_i$ 的实线性张成，$m=\dim S$，$n$ 为设置个数。下面的正交都按内积 $\operatorname{Tr}(XY)$ 理解。

### I.12.1 计数、三维与奇数维的上界 {#sec-appendix-i-12-1}

**基本关系。** $\sigma_i^\pm$ 支撑在 $A_i$ 的 $\pm1$ 特征空间上，所以 $A_i$ 与 $T_i$ 对易，在 $T_i$ 的支撑上 $A_i^2=I$，$D_i=\frac12T_iA_i$，而 $T_i$ 的非零特征值分成和各为 $1$ 的两组。由 $\operatorname{Tr}(D_iA_j)=\delta_{ij}$ 与 $\operatorname{Tr}(T_iA_j)=0$ 得：

1. 各 $A_i$ 线性无关，都落在 $S^\perp$ 中，故 $n\le d^2-m$；取等号时它们是 $S^\perp$ 的基。
2. 若在 $T_i$ 的支撑上 $A_j=\pm A_i$，则 $i=j$。$T_i=T_j=T$ 而 $i\ne j$ 时，$\operatorname{Tr}(TA_iA_j)=0$。
3. 设 $d\ge3$，$m=2$。各 $T_i$ 的迹都是 $2$，所以落在一条直线 $T(s)=T_0+sK$ 上，$\operatorname{Tr}K=0$，$K\ne0$，且 $\operatorname{Tr}(A_iK)=0$。若 $T_i=T(s_i)$ 可逆且以 $1$ 为特征值，则这个特征值是单重的，独自成为一组；以 $u$ 记其单位特征向量，$A_i=\pm(2uu^\dagger-I)$，于是 $\langle u,Ku\rangle=0$，即经过 $1$ 的那支特征值在 $s_i$ 处导数为零。
4. 若半正定的 $T(s),T(s')$ 之间有一个奇异的 $T(s'')$，则 $T(s'')$ 的核向量 $e$ 同时被 $T(s)$ 与 $T(s')$ 消去，从而对一切 $s$ 都有 $T(s)e=0$。把 $T$ 换成 $I-T$ 同样成立。

**奇数维的一般上界。** 设 $d\ge3$ 为奇数，则 $r(d)\le d^2-2$。$m\ge2$ 时这就是第 1 条。$m=1$ 时各 $T_i$ 等于同一个 $T$。$T$ 不能是 $\frac2dI$，因为一组特征值之和 $1$ 要求 $d/2$ 为整数。所以 $T$ 至少有两个不同特征值，与它对易的厄米矩阵构成至多 $(d-1)^2+1$ 维的空间，再与 $T$ 正交，得 $n\le(d-1)^2\le d^2-2$。这一上界以及第 1 条中的线性无关与 $n\le d^2-m$ 都由 Lean 内核验证（[`uncorrelated_settings_card`](lean:D5/S3/Quantum/Instruments/UncorrelatedRepeatableSettings.uncorrelated_settings_card)，`LEAN ✓`；声明中用的是各 $T_i$ 的复线性张成，因 $T_i$ 都是厄米矩阵，其复维数就是 $m$）。同一声明还说明 $d^2-1$ 个设置在任意维数中意味着什么：非空的一组若恰有 $d^2-1$ 个设置，则 $d$ 为偶数，且每个 $i$ 都有 $\sigma_i^\pm=(I\pm A_i)/d$ 与 $A_i^2=I$。

**三维：$r(3)=6$。** 对每个 $d$，取 $k<l$ 与 $\zeta\in\{1,i\}$，令 $A=\zeta E_{kl}+\bar\zeta E_{lk}$、$\sigma^\pm=(E_{kk}+E_{ll}\pm A)/2$，就得到 $d^2-d$ 个两两不相关的设置，三维时为六个。以下证明六是上界。$m\ge3$ 时第 1 条给出 $n\le6$，设 $m\le2$。三个特征值分成和为 $1$ 的两组，必有一个等于 $1$，所以 $T_i$ 的谱是 $(1,1,0)$ 或 $(1,x,1-x)$，$0<x<1$。取前一种 $T$ 的设置至多三个，因为 $A_i$ 限制在支撑平面上是两两正交的无迹矩阵；取后一种 $T$ 时，单重的特征值 $1$ 独自成组，$A$ 除符号外唯一，由第 2 条只有一个设置。于是 $m=1$ 时 $n\le3$。$m=2$ 时至少有两个不同的点 $s_i$，三次多项式 $\det(T(s)-I)$ 在每个这样的点上都至少有二重零点：谱为 $(1,1,0)$ 时 $T-I$ 的核是二维的，另一种情形用第 3 条。所以它恒为零。各 $T_i\le I$，由第 4 条有单位向量 $u$ 使 $T(s)=uu^\dagger+\tau(s)$，$\tau(s)$ 作用在 $u^\perp$ 上，迹为 $1$。谱为 $(1,x,1-x)$ 的设置有 $A=\pm(2uu^\dagger-I)$。谱为 $(1,1,0)$ 的设置有 $\tau=vv^\dagger$；取单位向量 $w\perp u,v$，则 $A=x(uu^\dagger-vv^\dagger)+(y\,uv^\dagger+\bar y\,vu^\dagger)+z\,ww^\dagger$。另取一点 $T_j=uu^\dagger+\tau_j$，$t=\langle v,\tau_jv\rangle<1$，由 $\operatorname{Tr}(T_jA)=0$ 得 $(x+z)(1-t)=0$，故 $z=-x$，$A=x(2uu^\dagger-I)+(y\,uv^\dagger+\bar y\,vu^\dagger)$。所以全部 $A_i$ 落在由 $2uu^\dagger-I$ 与各 $uv^\dagger+vu^\dagger$（$v\perp u$）张成的五维空间中，$n\le5$。

### I.12.2 每个奇数 $d\ge3$ 有 $d^2-\frac{d+3}2$ 个设置 {#sec-appendix-i-12-2}

对每个奇数 $d\ge3$ 有 $r(d)\ge d^2-\frac{d+3}2$；$d=3,5,7,9,11$ 时右边依次为 $6,21,44,75,114$。$d=3$ 就是上一小节的六个设置。以下设 $d=2q+1$，$q\ge2$，标准基的下标取为 $0,\pm1,\dots,\pm q$。给每一对下标取定一个次序 $(k,l)$，对 $\lvert\zeta\rvert=1$ 记 $L_{kl}(\zeta)=\zeta E_{kl}+\bar\zeta E_{lk}$。下面每个 $T$ 都是对角的，对角元记为 $T_k$，并满足条件 $(\ast)$：差 $T_j-T_{-j}$ 对 $j=1,\dots,q$ 都相同。

**对角的 $q-1$ 个设置。** 设 $X=\{x\in\mathbb R^q:\sum_kx_k=0\}$，取最大范数。在它的单位球中取 $x^{(1)},\dots,x^{(q-1)}$，使它们在 $X$ 中的行列式绝对值最大。$X$ 上的线性泛函 $\varphi_i$ 由 $\varphi_i(x^{(j)})=\delta_{ij}$ 决定；用单位球中任一 $x$ 换掉 $x^{(i)}$，行列式乘以 $\varphi_i(x)$，所以 $\lvert\varphi_i(x)\rvert\le1$，$\varphi_i$ 的范数为 $1$（奥尔巴赫引理的论证）。由哈恩—巴拿赫定理把它保范延拓到 $\mathbb R^q$，即 $\varphi_i(x)=\sum_k\varepsilon_k\tau_kx_k$，$\varepsilon_k=\pm1$，$\tau_k\ge0$，$\sum_k\tau_k=1$。由 $\varphi_i(x^{(i)})=1$，凡 $\tau_k>0$ 处都有 $x^{(i)}_k=\varepsilon_k$。所以

$$
A=\sum_{k=1}^qx^{(i)}_k(E_{kk}-E_{-k,-k}),\qquad T=\sum_{k=1}^q\tau_k(E_{kk}+E_{-k,-k})
$$

给出一个设置，$\sigma^\pm=T(I\pm A)/2$。对其中不同的两个，$\operatorname{Tr}(T_iA_j)=0$，$\operatorname{Tr}(T_iA_iA_j)=2\varphi_i(x^{(j)})=0$。对任何满足 $(\ast)$ 的对角矩阵 $T$，$\operatorname{Tr}(TA)=\sum_k(T_k-T_{-k})x^{(i)}_k=0$，因为 $\sum_kx^{(i)}_k=0$。

**对角元为零的设置。** 取若干两两不相交的下标对 $e$，各配相位 $\zeta_e$ 与权重 $t_e>0$，$\sum_et_e=1$。令 $A=\sum_eL_e(\zeta_e)$，$T$ 在 $e$ 的两个下标处都取 $t_e$，在其余下标处为零。$A^2$ 是 $T$ 的支撑上的投影，$A$ 与 $T$ 对易，$\operatorname{Tr}T=2$，$\operatorname{Tr}(TA)=0$，所以取 $\sigma^\pm=T(I\pm A)/2$ 就得到一个设置。$T$ 满足 $(\ast)$ 时，它与上面的对角设置不相关：两个 $\operatorname{Tr}(T_iA_j)$ 都为零，而对角矩阵与对角元为零的矩阵之积的迹也为零。两个对角元为零的设置不相关，当且仅当对其中每一个的权重 $t_e$ 都有

$$
\sum_et_e\operatorname{Re}(\zeta_e\bar\zeta'_e)=0,
$$

求和遍及两者共有的下标对。没有共有的下标对时条件自动成立。以下构造 $d(d-1)$ 个这样的设置，两两不相关，且都满足 $(\ast)$。其中反复用到两种块。单块 $\{e\}$：$t_e=1$，相位 $1,i$，两个设置。双块 $\{e,e'\}$，$e\cap e'=\varnothing$：两个权重都是 $\frac12$，相位为 $(\zeta,\pm\zeta)$，$\zeta\in\{1,i\}$，四个设置。块内各设置两两不相关。

**$q=2$。** 对 $\{1,-1\},\{2,-2\},\{1,2\},\{-1,-2\}$ 各取单块，共 $8$ 个。再取下标 $x$、下标对 $p$ 与相位 $\eta$ 的四种组合 $(1,\{-1,2\},1)$、$(-2,\{-1,2\},i)$、$(-1,\{1,-2\},1)$、$(2,\{1,-2\},i)$；对每种组合与每个三次单位根 $\zeta$，在 $\{0,x\}$ 上取权重 $\frac23$ 与相位 $\zeta$，在 $p$ 上取权重 $\frac13$ 与相位 $\eta$，共 $12$ 个。组合相同而 $\zeta$ 不同时，上式为 $\frac23\cdot(-\frac12)+\frac13=0$；组合不同而 $p$ 相同时，相位为 $1$ 与 $i$。各 $T_j-T_{-j}$ 依次为 $\frac13,-\frac13,-\frac13,\frac13$，对 $j=1,2$ 相同。总数 $20=d(d-1)$。

**$q\ge3$ 为奇数。** 令 $h=\frac{q+1}2$。对 $c$ 模 $q$，在 $\{0,1,\dots,q\}$ 上把 $a\ne b$、$a+b\equiv c\pmod q$ 的 $a,b\ge1$ 配成对，并把满足 $2a\equiv c$ 的那个 $a\ge1$ 与 $0$ 配对。这给出 $q$ 个完美匹配，各含 $h$ 对，每一对下标恰属于一个匹配。

- 对每个匹配 $\{e_1,\dots,e_h\}$，每对取权重 $\frac1h$，$e_l$ 取相位 $c'e^{2\pi irl/h}$，$r=0,\dots,h-1$，$c'\in\{1,i\}$。这 $2h$ 个设置中，$r$ 不同时和为零，$r$ 相同而 $c'$ 不同时相位相差因子 $\pm i$，所以两两不相关。把所有下标 $j$ 换成 $-j$，再作一遍。$T_j-T_{-j}$ 分别为 $\frac1h$ 与 $-\frac1h$。共 $2q(q+1)$ 个。
- 对 $1\le j<k\le q$ 取双块 $\{\{-j,k\},\{j,-k\}\}$，共 $2q(q-1)$ 个；对每个 $j$ 取单块 $\{j,-j\}$，共 $2q$ 个。它们都有 $T_j=T_{-j}$。

不同的各组没有共有的下标对。总数 $4q^2+2q=d(d-1)$。

**$q\ge4$ 为偶数。** 令 $h=\frac q2$，$N=h+2$，$t=\frac1N$，$\omega=e^{2\pi i/N}$。先对每个 $j\in\{1,\dots,q\}$ 选一个 $k(j)\ne j$ 与其余 $q-2$ 个下标的一个完美匹配 $M_j$，使各 $M_j$ 两两没有公共的对，且 $q$ 个对 $\{j,k(j)\}$ 互不相同。选法如下，下标模 $q$ 计算，$i=0,\dots,h-1$：$j=i$ 时 $k(j)=i+h$，$M_j$ 由和为 $2i$ 的全部对组成；$j=i+h$ 时 $k(j)=i+h+1$，$M_j$ 由和为 $2i+1$ 的全部对去掉 $\{j,k(j)\}$ 组成。和为 $2i$ 的对恰好不含 $i$ 与 $i+h$，和为奇数的对恰好盖住全部下标，各个和互不相同，而 $\{j,k(j)\}$ 的差为 $h$ 或 $1$，$h\ge2$，所以要求都满足。对 $s=\pm1$ 令

$$
P_j^s=\bigl\{\{-sj,\,s\,k(j)\}\bigr\}\cup\bigl\{\{sl,sl'\}:\{l,l'\}\in M_j\bigr\}.
$$

$P_j^s$ 含 $h$ 个互不相交的对，盖住 $-sj$ 与 $l\ne j$ 的全部 $sl$；$P_j^+\cup P_j^-$ 恰好盖住每个 $\pm l$ 一次。用 $\mathbb Z_N\setminus\{1,-1\}$ 的 $h$ 个元素 $f$ 给 $P_j^+$ 与 $P_j^-$ 中的对各编一次号。

- 对每个 $j$、$s$ 与 $r\in\mathbb Z_N$，在 $\{0,sj\}$ 上取权重 $2t$ 与相位 $\omega^r$，在 $P_j^s$ 的 $f$ 号对上取权重 $t$ 与相位 $\omega^{fr}$。权重之和为 $2t+ht=1$，每个 $T_l-T_{-l}$ 都等于 $st$。$r\ne r'$ 时和为 $2t\operatorname{Re}\omega^{r-r'}+t\sum_f\operatorname{Re}\omega^{f(r-r')}=t\operatorname{Re}\sum_{f\in\mathbb Z_N}\omega^{f(r-r')}=0$。每个 $j$ 有 $2N$ 个。
- 对每个 $j$，在 $P_j^+\cup P_j^-$ 的 $2h$ 个对上都取权重 $\frac1{2h}$，于是 $T_l=T_{-l}$。$f$ 号对的相位在 $P_j^+$ 上为 $iw_f$，在 $P_j^-$ 上为 $iw'_f$，要求 $w_{-f}=\bar w_f$，$w'_{-f}=\bar w'_f$，模都为 $1$。此时 $\sum_f\omega^{fr}\bar w_f$ 与它的共轭相等，是实数，所以 $\operatorname{Re}\sum_f\omega^{fr}\overline{iw_f}=0$，$w'$ 同理，它们与上一条的设置不相关。取 $2h$ 组这样的 $(w,w')$ 如下。令 $\Gamma$ 在 $h$ 为奇数时是 $\mathbb Z_{2h}$，在 $h$ 为偶数时是 $\mathbb Z_2\times\mathbb Z_h$。两侧合计，满足 $f=-f$ 的编号在 $h$ 为奇数时有 $2$ 个，为偶数时有 $4$ 个，正好等于 $\Gamma$ 的实特征的个数；其余编号配成的 $\{f,-f\}$ 与 $\Gamma$ 的非实特征的共轭对 $\{\chi,\bar\chi\}$ 一样多。因此可以把 $\Gamma$ 的 $2h$ 个特征一一分配给两侧的 $2h$ 个编号，使 $-f$ 处的特征是 $f$ 处的共轭。对 $\gamma\in\Gamma$ 令 $w_f,w'_f$ 为所分配的特征在 $\gamma$ 处的值。$\gamma\ne\gamma'$ 时和为 $\frac1{2h}\sum_\chi\chi(\gamma-\gamma')=0$。每个 $j$ 有 $2h$ 个。
- 前两条对每个 $j$ 用去 $\{0,\pm j\}$ 与 $P_j^\pm$ 共 $2h+2$ 个对，得到 $2N+2h=2(2h+2)$ 个设置，不同的 $j$ 所用的对不同。其余不含 $0$、也不是 $\{l,-l\}$ 的对在 $l\mapsto-l$ 下两两成组，对每组 $\{e,-e\}$ 取双块；对每个 $l$ 取单块 $\{l,-l\}$。它们都有 $T_l=T_{-l}$。

每个对平均对应两个设置，总数仍为 $d(d-1)$。

**总数。** 三种情形都得到 $d(d-1)+(q-1)=d^2-\frac{d+3}2$ 个两两不相关的设置。各 $T_i$ 张成满足 $(\ast)$ 的全体对角矩阵，维数为 $q+2$：单块 $\{j,-j\}$ 给出 $E_{jj}+E_{-j,-j}$，差为正与差为负的两个设置之和再给出 $E_{00}$，最后得到 $\sum_j(E_{jj}-E_{-j,-j})$。所以由第 1 条，这组设置已达到 $d^2-m$，不能再添加任何设置；设置更多的一组必须有 $m<q+2$。证毕。

### I.12.3 五维至多二十二个 {#sec-appendix-i-12-3}

上一小节给出 $r(5)\ge21$。设 $d=5$ 而有 $n=23$ 个设置，由第 1 条 $m\le2$。以下推出矛盾。

**同一个 $T$ 上的设置。** 把 $T$ 的五个特征值（含零）按重数编号。$\kappa$ 是和为 $1$ 的下标对的个数，$e$ 是任取一个这样的下标对时，它与另外三个下标之间特征值相等的对数，$N$ 是取这个 $T$ 的设置个数的上界。

| 类型 | 谱 | $\kappa$ | $e$ | $N$ |
| :--- | :--- | :--- | :--- | :--- |
| A | $(\frac12,\frac12,\frac12,\frac12,0)$ | $6$ | $4$ | $15$ |
| B | $(a,a,b,b,0)$，$a+b=1$，$a\ne b$，$a,b>0$ | $4$ | $2$ | $6$ |
| C | $(1,1,0,0,0)$ | $6$ | $3$ | $3$ |
| D | $(a,b,b,g,h)$，$a+b=1$，$0<a<\frac12<b$，$g+h=a$，$g,h>0$ | $2$ | $1$ | $4$ |
| E | $(\frac12,\frac12,\frac12,g,h)$，$g+h=\frac12$，$g,h>0$ | $3$ | $2$ | $3$ |
| F | 其余 | 不定 | 不定 | $1$ |

理由如下。特征值 $1$ 出现两次即 C 类，$A$ 在支撑平面上是两两正交的无迹矩阵，至多三个。$1$ 恰出现一次时它独自成组，$A$ 在支撑上除符号外唯一，由第 2 条只有一个。没有特征值 $1$ 时，每组至少有两个非零特征值。秩为四时两组各两个：四个都是 $\frac12$ 即 A 类，$A$ 限制在 $\mathbb C^4$ 上是两两正交的无迹矩阵，至多 $15$ 个；谱为 B 类时每组含一个 $a$ 与一个 $b$，$A$ 在两个二维特征空间上各自无迹，至多 $3+3$ 个；其余情形分组唯一，$A$ 除符号外唯一。秩为五时，一组是和为 $1$ 的一对 $\{a,b\}$，另外三个特征值都为正，和为 $1$。和为 $1$ 的另一个下标对不能与这一对不相交，否则第五个特征值为零，所以它重复 $a$ 或 $b$；两者也不能都重复，理由相同。若没有重复，$A$ 除符号外唯一。若 $a=b=\frac12$ 且有重复，即 E 类，除整体符号外，$A$ 在三维特征空间上是 $I-2Q$，在其余空间上是 $-I$，$Q$ 是秩一投影，两个设置的 $\frac12\operatorname{Tr}(TAA')=\pm\operatorname{Tr}(QQ')$，为零当且仅当 $Q\perp Q'$，至多三个。若 $a\ne b$ 而 $b$ 的重数为 $1+k$，$k\ge1$，则除整体符号外，$A$ 在 $a$ 的特征向量上是 $1$，在 $b$ 的特征空间上是 $2P-I$，在其余空间上是 $-I$，$P$ 是秩一投影，$\frac12\operatorname{Tr}(TAA')=\pm\bigl(1-2b(1-\operatorname{Tr}PP')\bigr)$。它为零要求 $b\ge\frac12$，而另外三个正数含 $k$ 个 $b$，和为 $1$，所以 $k=1$ 且 $b>\frac12$，即 D 类；此时各 $P$ 的布洛赫向量两两内积都是 $-\frac ab<0$，$\mathbb R^3$ 中这样的向量至多四个。

此外，D 类点上若有四个设置，四个布洛赫向量 $\mathbf m_i$ 的内积全相等且为负，所以 $\sum_i\mathbf m_i=0$，且它们张成 $\mathbb R^3$。设 $m=2$，记 $K$ 在 $a$ 的特征向量、$b$ 的特征空间与其余空间上的对角块为 $K_a,K_b,K_c$，$\operatorname{Tr}(A_iK)=0$ 即 $K_a+\operatorname{Tr}\bigl((\mathbf m_i\cdot\boldsymbol\sigma)K_b\bigr)-\operatorname{Tr}K_c=0$。对 $i$ 求和得 $K_a=\operatorname{Tr}K_c$，所以各 $\operatorname{Tr}\bigl((\mathbf m_i\cdot\boldsymbol\sigma)K_b\bigr)=0$，$K_b$ 是数量矩阵：取值 $b$ 的两支特征值在该点的一阶导数相等。

**奇异点。** $m=1$ 时表给出 $n\le15$，以下设 $m=2$，$n=23$，各 $A_i$ 是 $S^\perp$ 的基。沿直线把 $T(s)$ 的五支特征值取为实解析函数 $\lambda_1,\dots,\lambda_5$。若点 $T_i$ 中有三个奇异，或某两个 $T_i$ 之间严格有奇异点，由第 4 条全部 $T(s)$ 有公共核向量，各 $D_i$ 成为 $\mathbb C^4$ 上的无迹矩阵，$n\le15$。所以奇异的点 $T_i$ 至多两个，没有一支特征值恒为零。若某个 A 类点上有 $15$ 个设置，它们的 $D_i$ 张成支撑 $\mathbb C^4$ 上的全部无迹厄米矩阵，其余每个 $A_j$ 压缩到 $\mathbb C^4$ 上便是数量矩阵，又与 $T$ 正交，故压缩为零；这样的 $A_j$ 秩至多为二，又以 $\pm1$ 为特征值，所以 $T_j$ 属 C 类。于是只剩一个别的奇异点，$n\le15+3$。因此可设每个 A 类点至多 $14$ 个设置。

**没有可逆的 $T_i$ 以 $1$ 为特征值。** 假若有，由第 3 条，凸函数 $\lambda_{\max}(T(s))$ 在该点取值 $1$ 且导数为零，所以处处不小于 $1$；各 $T_i\le I$，故每个 $T_i$ 都以 $1$ 为特征值。奇异的点至多两个，各至多三个设置。可逆的点各一个设置；若有两个，它们之间 $\lambda_{\max}\le1$，因而等于 $1$，由第 4 条有公共的特征向量 $u$，两个设置都是 $\pm(2uu^\dagger-I)$，与第 2 条矛盾。所以 $n\le7$，矛盾。由此每个 $T_i$ 都有 $\kappa\ge1$。

**有两支特征值之和恒为 $1$。** 令 $G(s)=\prod_{i<j}(\lambda_i+\lambda_j-1)$，它是次数至多为 $10$ 的多项式。若 $G\not\equiv0$，它在 $s_i$ 处的零点阶数不小于该点的 $\kappa$，所以各点 $\kappa$ 之和至多为 $10$。表中除 A 类外 $N\le2\kappa$，A 类的 $14$ 等于 $2\kappa+2$，且至多出现一次，所以 $n\le22$，矛盾。故 $G\equiv0$，可设 $\lambda_1+\lambda_2\equiv1$，从而 $\lambda_3+\lambda_4+\lambda_5\equiv1$。不相交的两对不能同时如此，否则第五支恒为零。所以和为 $1$ 的一对根作为集合是唯一的，在特征多项式的伽罗瓦群下不变，$f(\lambda)=(\lambda-\lambda_1)(\lambda-\lambda_2)$ 与 $g(\lambda)=(\lambda-\lambda_3)(\lambda-\lambda_4)(\lambda-\lambda_5)$ 的系数都是 $s$ 的实多项式。令 $R(s)=\prod_{i\le2<j}(\lambda_i-\lambda_j)$，次数至多为 $6$。

**情形一：$R\not\equiv0$。** 设 $R$ 的实零点按重数共 $\rho\le6$ 个，在 $s_i$ 处的阶数为 $\rho_i$。在 $s_i$ 处 $\{1,2\}$ 是一个和为 $1$ 的下标对，所以 $\rho_i\ge e$；D 类点有四个设置时，两支取值 $b$ 的特征值一支在这一对之内、一支在外，且一阶导数相等，故 $\rho_i\ge2$。先看可逆、属 F 类且只有一个和为 $1$ 的下标对的点。那里 $\rho_i=0$，只有一个设置，$A_i=\pm(2P(s_i)-I)$，$P(s)$ 是前两支特征值的谱投影。取多项式 $\alpha,\beta$ 使 $\alpha f+\beta g=R$，则 $P(s)=\beta(T(s))g(T(s))/R(s)$ 是有理的，在实轴上有界，所以约分后分母 $\delta$ 只含 $R$ 的非实零点，次数至多 $6-\rho$，分子次数不超过分母。于是各 $\delta(s)(2P(s)-I)$ 落在至多 $7-\rho$ 维的空间中，由线性无关，这种设置至多 $7-\rho$ 个。以 $n_i$ 记点 $s_i$ 上的设置数，对其余的点求和，$n\le7+\sum_i(n_i-\rho_i)$，且 $\sum_i\rho_i\le6$。逐类比较：A 类 $n_i-\rho_i\le10$，$\rho_i\ge4$；奇异的 F 类 $n_i-\rho_i\le1$；其余各类 $n_i-\rho_i\le2\rho_i$（B 类为 $4$ 与 $2$，C 类为 $0$ 与 $3$，E 类为 $1$ 与 $2$，D 类为 $2$ 与 $1$ 或 $2$ 与 $2$；可逆的 F 类若有至少两个和为 $1$ 的下标对，则 $\rho_i\ge1$，差不超过 $0$）。A 类至多一次，奇异点至多两个。有 A 类点时 $\sum_i(n_i-\rho_i)\le10+2\cdot2+1=15$，没有时至多 $2\cdot6+2=14$。所以 $n\le22$，矛盾。

**情形二：$R\equiv0$。** 可设 $\lambda_1\equiv\lambda_3=:\ell$，则 $\lambda_2\equiv1-\ell$，$\lambda_4+\lambda_5\equiv1-\ell$。$\lambda_4,\lambda_5$ 都不恒等于 $\lambda_2$，否则另一支恒为零。若 $\ell$ 不是 $s$ 的有理函数，与它共轭的 $\lambda_2\ne\ell$ 也是 $g$ 的根，同样不可能。所以 $\ell$ 是次数至多为 $1$ 的实多项式，$M(s)=T(s)-\ell(s)I$ 是奇异的厄米矩阵束。用厄米矩阵束的克罗内克标准形（F. De Terán, A. Dmytryshyn & F. M. Dopico, *SIAM J. Matrix Anal. Appl.* **45**(1), 260–283, 2024, DOI [10.1137/22M1523297](https://doi.org/10.1137/22M1523297)，定理 2.1，文献结果）：$M$ 在常可逆矩阵的合同变换下成为直和，其中有 $c$ 个阶数为 $2\epsilon+1$ 的奇异块，$\epsilon$ 是最小指标，$c$ 是 $M(s)$ 对一般 $s$ 的零度，其余为正则部分，阶数是 $5-c-2\sum\epsilon$。奇异块在每个 $s$ 处秩都是 $2\epsilon$，所以 $M(s)$ 在各有限点的秩亏损之和不超过正则部分的阶数。最小指标为零的块给出常值的核向量，指标为 $1$ 的块给出形如 $w_0+sw_1$ 的核向量。若常值子空间 $V$ 对一切 $s$ 约化 $T(s)$，则 $V$ 与 $V^\perp$ 之间的耦合块全体与每个 $T(s)$ 正交，含于 $S^\perp$，因此各 $A_i$ 的耦合块必须张成全部耦合空间，其实维数为 $2\dim V\dim V^\perp$；而 $A_i$ 与 $T_i$ 对易，只耦合 $T_i$ 的相等特征值。

- **$\ell\not\equiv\frac12$，且 $\ell\not\equiv\lambda_4,\lambda_5$。** 此时 $c=2$，$\sum\epsilon\le1$。若两个指标都为零，$V=\ker M$ 是常值的二维空间，耦合空间 $12$ 维，耦合只出现在秩亏损的点，总亏损至多为 $3$。在这种点上 $\ell$ 的重数至少为三，所以该点是 A 类（亏损 $2$，耦合至多 $2\cdot2\cdot2=8$ 维），或属 C、E、F 类（亏损至少 $1$，至多三个设置），总共至多 $8+3=11$ 维。若指标为 $0$ 与 $1$，正则部分为一阶；取 $V=\mathbb Ce$，$e$ 是常值核向量，$w_0,w_1\in V^\perp$，耦合空间 $8$ 维。$A_ie$ 落在 $\ker M(s_i)$ 中，而除去至多一个点外 $\ker M(s)$ 由 $e$ 与 $w_0+sw_1$ 张成，例外的点至多添一个向量，所以 $A_ie$ 在 $V^\perp$ 中的分量落在至多三个复维的子空间，达不到四维的 $V^\perp$。
- **$\ell\not\equiv\frac12$，而 $\ell\equiv\lambda_4$（或 $\lambda_5$）。** 谱为 $(\ell,\ell,\ell,1-\ell,1-2\ell)$。$\ell$ 不是常数，否则谱不变，而 $\lVert T(s)\rVert\to\infty$。所以 $c=3$，$M$ 恰在 $\ell=\frac12$ 与 $\ell=\frac13$ 两点亏损，正则部分阶数 $2-2\sum\epsilon\ge2$，指标全为零，$V=\ker M$ 是常值的三维空间，耦合空间 $12$ 维。$\ell=\frac12$ 处的点是 A 类，耦合至多 $6$ 维；$\ell=\frac13$ 处谱为 $(\frac13,\frac13,\frac13,\frac13,\frac23)$，至多一个设置。总共至多 $7$ 维。
- **$\ell\equiv\frac12$。** 谱为 $(\frac12,\frac12,\frac12,\lambda_4,\lambda_5)$，$\lambda_4+\lambda_5\equiv\frac12$，$c=3$，$\sum\epsilon\le1$，每个 $T_i$ 都属 A 类或 E 类。若指标为 $0,0,1$，正则部分为零阶，$\ker M(s)$ 总由两个常值向量与 $w_0+sw_1$ 张成；取 $V$ 为这两个常值向量张成的平面，$w_0,w_1\in V^\perp$，耦合空间 $12$ 维，只能达到 $V$ 与 $w_0,w_1$ 之间的至多 $8$ 维。若指标全为零，$V=\ker M$ 是常值的三维空间，$T(s)=\frac12I_V\oplus\tau(s)$，$\operatorname{Tr}\tau=\frac12$，耦合空间仍为 $12$ 维。耦合只出现在 A 类点，每点至多 $6$ 维，所以两个奇异点都是 A 类，$\tau=\frac12w_1w_1^\dagger$ 与 $\frac12w_2w_2^\dagger$，单位向量 $w_1,w_2$ 不共线。对第一点上的设置，$A$ 在 $V^\perp$ 上的块为 $h\,w_1w_1^\dagger+z\,v_1v_1^\dagger$，$v_1\perp w_1$，在 $V$ 上的块记为 $A_V$。与第一点的 $T$ 正交给出 $\operatorname{Tr}A_V+h=0$，与第二点的 $T$ 正交给出 $\operatorname{Tr}A_V+hc+z(1-c)=0$，$c=\lvert\langle w_1,w_2\rangle\rvert^2<1$，故 $z=h$。第二点同理。E 类点上 $A$ 在 $V^\perp$ 上本来就是数量矩阵 $hI$，没有耦合，与 $T$ 正交同样给出 $\operatorname{Tr}A_V=-h$。所以全部 $A_i$ 落在耦合空间与 $\{B\oplus(-\operatorname{Tr}B)I_{V^\perp}\}$ 之和中，维数至多 $12+9=21<23$。

每种情形都有矛盾，所以 $r(5)\le22$。证毕。$22$ 个设置能否实现，以上论证没有判定。

## I.13 $\mathbb{Q}(i)^n$ 射线上的可加指派（`手工推导`） {#sec-appendix-i-13}

记 $K=\mathbb{Q}(i)$，$\langle u,v\rangle=\sum_k\bar u_kv_k$，$N(v)=\langle v,v\rangle$（$v$ 的范数，即模方），对 $z\in K$ 也写 $N(z)=\lvert z\rvert^2$。射线指 $Kv$（$v\in K^n$，$v\ne0$），标架指 $n$ 条两两正交的射线。设实值函数 $f$ 在每个标架上的和都等于 $w$；不假设 $f$ 非负、有界或连续。结论：$n\ge4$ 时存在唯一的复厄米矩阵 $A$，使 $f(Kv)=v^*Av/v^*v$，且 $\operatorname{Tr}A=w$（$A$ 的元素一般是复数；它们都在 $K$ 中，当且仅当 $f$ 只取有理值）；$n=1$ 时只有一条射线，结论也成立，$A=(w)$；$n=2,3$ 时有不取这种形式的 $f$。$n=2$ 时每条射线只属于一个标架，在各标架内只要和为 $w$ 就可任意指派；例如令 $f(1,0)=1$，$f(0,1)=0$，$f$ 在其余射线上都取 $1/2$，写成 $v^*Av/v^*v$ 时由 $(1,0),(0,1),(1,1),(1,i)$ 上的值得 $A=\operatorname{diag}(1,0)$，它在 $(1,2)$ 上却取 $1/5$。以下先给 $n=3$ 的例子，再证 $n\ge4$。

**$n=3$ 的例子。** 每条射线取代表 $v\in\mathbb{Z}[i]^3$，坐标不全被 $3$ 整除。$3$ 在 $\mathbb{Z}[i]$ 中是素数，$\mathbb{Z}[i]/3$ 是九元域。记 $e=(1,1,1)$。若 $v\equiv\lambda e\pmod3$，则 $3\mid N(v)$；按 $N(v)/3\equiv\lvert\lambda\rvert^2$、$-\lvert\lambda\rvert^2$ 或 $0\pmod3$，令 $f(v)=2/3$、$0$ 或 $1/3$；若 $v$ 模 $3$ 不与 $e$ 成比例，令 $f(v)=1/3$。以与 $3$ 互素的高斯整数 $\mu$ 乘 $v$，$\lambda$ 变为 $\mu\lambda$，$N(v)/3$ 与 $\lvert\lambda\rvert^2$ 都乘以 $\lvert\mu\rvert^2$，所以 $f$ 是射线的函数。取 $\mu\lambda\equiv1\pmod3$，规则便化为（`手工推导`）：若 $v$ 有一个非零倍 $w$（乘数在 $K$ 中），坐标都是模 $3$ 余 $1$ 的高斯整数，则按 $N(w)\equiv3$ 或 $6\pmod9$ 取 $2/3$ 或 $0$，其余情形取 $1/3$。对这样写出的 $f$，Lean 内核验证了它只取 $0,1/3,2/3$、是射线的函数、在每个标架上和为 $1$，并且没有三阶复矩阵 $A$ 能在坐标为 $0$ 或 $1$ 的七个非零向量上都给出 $f(v)=v^*Av/v^*v$（[`rayWeight_frame_function_not_quadratic`](lean:D5/S3/QuantumContext/GaussianRationalFrameFunction.rayWeight_frame_function_not_quadratic)，`LEAN ✓`）。下面两段给出和为 $1$ 与不取矩阵形式的理由。

它在每个标架 $v_1,v_2,v_3$ 上和为 $1$。三个值都是 $1/3$ 时显然；否则设 $f(v_1)\ne1/3$，把 $v_1$ 乘以适当的高斯整数，可设 $v_1\equiv e\pmod3$，$N(v_1)=3\nu$，$3\nmid\nu$。模 $3$ 看，$v_2,v_3$ 落在 $e$ 的正交补中，这是九元域上含 $e$ 的二维空间，厄米形式在其上的秩为 $1$，核由 $e$ 张成；$v_2$ 与 $v_3$ 正交，所以至少有一个模 $3$ 与 $e$ 成比例。设 $v_j$（$j=2$ 或 $3$）是这样的一个，乘以高斯整数后可设 $v_j=v_1+3y$，$y\in\mathbb{Z}[i]^3$。由 $\langle v_1,v_j\rangle=0$ 得 $\langle v_1,y\rangle=-\nu$，于是 $N(v_j)=3\nu+6\operatorname{Re}\langle v_1,y\rangle+9N(y)\equiv-3\nu\pmod9$，即 $f(v_1)$ 与 $f(v_j)$ 一为 $2/3$、一为 $0$。若 $v_2$ 与 $v_3$ 都与 $e$ 成比例，把同一计算用于 $v_2,v_3$ 这一对，余数 $\nu,-\nu,-\nu$ 中后两个也应互为相反数，不可能；所以余下的一条射线取值 $1/3$，和为 $1$。例如 $(1,1,1),(1,1,-2),(1,-1,0)$ 得 $2/3,0,1/3$。

这个 $f$ 在 $e_j$、$e_j+e_k$、$e_j+ie_k$ 上都取 $1/3$，写成 $v^*Av/v^*v$ 就迫使 $A=I/3$，与 $f(1,1,1)=2/3$ 矛盾。它在每条射线处都不连续：$f(v)$ 只依赖 $v$ 模 $9$，任给非零的 $x\in\mathbb{Z}[i]^3$，$M\to\infty$ 时 $(1,1,1)+9Mx$、$(1,1,-2)+9Mx$、$(1,0,0)+9Mx$ 的射线都趋于 $x$ 的射线，$f$ 却恒为 $2/3$、$0$、$1/3$。正文在 $\mathbb{Q}^3$ 上只看范数的规则不能照搬到这里：以 $1+i$ 乘 $v$ 使范数加倍，按那条规则 $2/3$ 与 $0$ 便互换，所得不是射线的函数；即使一律取坐标互素的代表，和也不必为 $1$：$(1,i,2i),(1,2+i,-1-i),(4+i,-1-2i,1-i)$ 两两正交，范数为 $6,8,24$，按那条规则得 $0,1/3,0$，和不为 $1$，所以这里要与 $\lvert\lambda\rvert^2$ 比较。$f$ 不取 $1$，因此它不涉及 $n=3$ 时再要求某个 $\psi$ 的概率为 $1$ 的情形；那种情形见 [I.19](#sec-appendix-i-19)。

更一般地，设素数 $q\equiv3\pmod4$，$p\in\mathbb{Z}[i]^3$ 不被 $q$ 整除而 $q\mid N(p)$，$g$ 是模 $q$ 剩余类上不恒为零的实值奇函数。取坐标不全被 $q$ 整除的代表 $v$，$v\equiv\lambda p\pmod q$ 时令 $f(v)=\frac{1}{3}+g\bigl(\lvert\lambda\rvert^{-2}N(v)/q\bigr)$，否则令 $f(v)=\frac{1}{3}$。同样的论证（以 $q$ 代替 $3$）说明 $f$ 在每个标架上和为 $1$；它不取上述形式，因为 $f$ 在范数为 $1$ 或 $2$ 的向量上都是 $1/3$，而 $N(p+qy)/q\equiv N(p)/q+2\operatorname{Re}\langle p,y\rangle\pmod q$ 取遍模 $q$ 的一切余数。

**$n\ge4$。第一步：实平面。** 令 $F(v)=N(v)f(Kv)$，$F(0)=0$，则 $F(\lambda v)=\lvert\lambda\rvert^2F(v)$（$\lambda\in K$）。记 $\mathcal{S}$ 为 $\mathbb{Q}_2$ 中非零平方数的集合，即 $4^k(1+8\mathbb{Z}_2)$（$k\in\mathbb{Z}$）诸集之并；极限与“充分接近”凡涉及 $\mathcal{S}$ 者都指 $2$ 进意义，$\mathcal{S}$ 与它在 $\mathbb{Q}_2^\times$ 中的补集都是开集。设 $v_1,v_2\in K^n$ 在 $K$ 上线性无关，$\langle v_1,v_2\rangle\in\mathbb{Q}$，称 $P=\mathbb{Q}v_1+\mathbb{Q}v_2$ 为实平面（其中任意两向量的内积都是有理数），$d(P)=N(v_1)N(v_2)-\langle v_1,v_2\rangle^2>0$；换基只使 $d(P)$ 乘以有理平方数。断言：若 $-d(P)\notin\mathcal{S}$，则 $F|_P$ 是二次型。取 $P$ 的正交基 $u_1,u_2$，范数为 $\alpha,\beta$。由四平方和定理，有有理四元数 $w_1$ 使 $N(w_1)=\alpha$；因 $-d(P)$ 与 $-\alpha\beta$ 只差有理平方因子，$-\alpha\beta\notin\mathcal{S}$，故 $\alpha\beta$ 是三个有理数的平方和，$\beta/\alpha=\alpha\beta/\alpha^2$ 也是，于是有纯虚的有理四元数 $y$ 使 $N(y)=\beta/\alpha$，而 $w_2=w_1y$ 的范数为 $\beta$，且因 $\bar w_1w_2=\alpha y$ 的实部为零而与 $w_1$ 正交。于是 $w_1,w_2\in\mathbb{Q}^4\subseteq\mathbb{Q}^n\subset K^n$。$u,v\in K^n$ 满足 $N(u)=N(v)$、$u\ne v$ 时，令 $r=u-v$，则由柯西—施瓦茨不等式 $\langle r,u\rangle\ne0$，且 $x\mapsto x-r\langle r,x\rangle/\langle r,u\rangle$ 是把 $u$ 变为 $v$ 的幺正变换，固定与 $r$ 正交的向量；先用它把 $u_1$ 变为 $w_1$，再把 $u_2$ 的像变为 $w_2$（这两个向量都与 $w_1$ 正交，所以 $w_1$ 不动；相等的一步略去），得幺正变换 $g$，使 $gu_1=w_1$、$gu_2=w_2$。$\mathbb{Q}^n$ 的标架也是 $K^n$ 的标架，所以由 I.9，$F\circ g^{-1}$ 在 $\mathbb{Q}^n$ 上是二次型，$F$ 在 $P\subset g^{-1}\mathbb{Q}^n$ 上也就是二次型。

**第二步：复平面内的可加性。** 设 $\Pi\subset K^n$ 是 $K$ 上的二维子空间，$e_1,e_2$ 是它的正交基，范数为 $a,b$。令 $U=\{z\in K^\times:-abN(z)\notin\mathcal{S}\}$，

$$
c(z)=F(e_1+ze_2)-F(e_1)-N(z)F(e_2).
$$

$U$ 乘以非零有理数不变；$-ab$ 与 $-2ab$ 不都属于 $\mathcal{S}$，所以 $1$ 与 $1+i$ 中至少有一个属于 $U$。对 $z\in U$，实平面 $\mathbb{Q}e_1+\mathbb{Q}ze_2$ 满足第一步的条件，故 $c(yz)=yc(z)$（$y\in\mathbb{Q}$）。

设 $z,t\in U$，$s\in K$，$T=s+2^{-4j}t$，$Z=z+T$。断言：$j$ 充分大时 $T,Z\in U$，且 $c(Z)=c(z)+c(T)$。$j\to\infty$ 时 $N(T)/N(2^{-4j}t)$ 与 $N(Z)/N(T)$ 都趋于 $1$，所以 $T,Z\in U$。若 $T\in\mathbb{Q}z$，等式由上一段得出。否则 $\operatorname{Im}(\bar zT)\ne0$；令 $y=2^{5j}$，

$$
x=\frac{a-by^2N(Z)}{by\,(N(T)-N(z))},\qquad u_1=e_1+xze_2,\quad u_2=e_1-xTe_2,\quad u_3=e_1+yZe_2.
$$

$N(T)$ 的 $2$ 进赋值为 $-8j$ 加常数，所以 $y^2N(Z)$ 的赋值为 $2j$ 加常数，$x$ 的赋值为 $3j$ 加常数，$x$ 有定义且不为零，$N(x^2\bar zT)$ 的赋值为 $4j$ 加常数。直接展开得

$$
\operatorname{Im}\bigl(\langle u_1,u_2\rangle\langle u_2,u_3\rangle\langle u_3,u_1\rangle\bigr)=ab\,x^2\operatorname{Im}(\bar zT)\bigl(bxy(N(T)-N(z))-a+by^2N(Z)\bigr)=0,
$$

而三个内积的虚部是 $\operatorname{Im}(\bar zT)$ 的非零倍数，所以都不为零。因此 $u_1$、$u_2'=u_2/\langle u_1,u_2\rangle$、$u_3'=u_3/\langle u_1,u_3\rangle$ 两两的内积都是有理数；$u_1,u_2'$ 在 $K$ 上线性无关，$u_3'$ 用它们表示的系数由有理线性方程组定出，所以三者同在实平面 $P=\mathbb{Q}u_1+\mathbb{Q}u_2'$ 中。$d(P)=abx^2N(Z)/N(a-bx^2\bar zT)$，其中 $N(1-\frac{b}{a}x^2\bar zT)\to1$，$N(Z)$ 与 $N(t)$ 最终只差 $\mathcal{S}$ 中的因子，故 $-d(P)\notin\mathcal{S}$，$F|_P$ 是二次型。$z$ 与 $T$ 在 $\mathbb{Q}$ 上线性无关，取 $\mathbb{Q}$ 线性函数 $\ell:K\to\mathbb{R}$ 使 $\ell(z)=c(z)$、$\ell(T)=c(T)$；它形如 $\ell(\zeta)=\operatorname{Re}(\gamma\zeta)$（$\gamma\in\mathbb{C}$），所以

$$
H(\xi e_1+\eta e_2)=\lvert\xi\rvert^2F(e_1)+\lvert\eta\rvert^2F(e_2)+\operatorname{Re}(\gamma\bar\xi\eta)
$$

是 $\Pi$ 上的厄米形式，且 $H(e_1+\zeta e_2)=F(e_1+\zeta e_2)$ 对 $\zeta\in\mathbb{Q}z\cup\mathbb{Q}T$ 成立。$P$ 中与 $u_1$ 垂直的直线是 $e_1-\frac{a}{bxN(z)}ze_2$ 的倍数，它与 $u_1$、$u_2'$ 是 $P$ 中三条不同的直线（$\langle u_1,u_2\rangle\ne0$），二次型 $(F-H)|_P$ 在其上都为零，所以恒为零。于是 $c(yZ)=\ell(yZ)$，除以 $y$ 即得断言。

由此，$z,z',z+z'\in U$ 时 $c(z+z')=c(z)+c(z')$：取 $T=2^{-4j}t$，$j$ 充分大，用两种方式得 $c(z+z')+c(T)=c(z+z'+T)=c(z)+c(z'+T)=c(z)+c(z')+c(T)$。取 $t\in U$，则 $t'=(1+8i)t\in U$（$N(1+8i)=65\in\mathcal{S}$），$t,t'$ 在 $\mathbb{Q}$ 上线性无关；任意 $z\in U$ 写成 $\alpha t+\beta t'$（$\alpha,\beta\in\mathbb{Q}$），便有 $c(z)=\alpha c(t)+\beta c(t')$。所以 $\Pi$ 上有厄米形式 $H$，在 $e_1$、$e_2$ 与一切 $e_1+ze_2$（$z\in U$）上等于 $F$。

**第三步：换基。** 上述 $H$ 由射线 $Ke_1$ 决定，记为 $H_{e_1}$：把它与另一个这样的形式相减，差在 $e_1+2^kte_2$（$t\in U$，$k\in\mathbb{Z}$）上为零，展开成 $2^k$ 的多项式便知为零；交换 $e_1$ 与 $e_2$ 不改变条件，故 $H_{e_1}=H_{e_2}$。对不正交的两向量 $e,u\in\Pi$ 令

$$
\kappa(e,u)=1-\frac{N(e)N(u)}{\lvert\langle e,u\rangle\rvert^2}\le0,
$$

它只依赖两条射线，关于两者对称，仅当两射线相同时为零；$\kappa(e_1,e_1+ze_2)=-bN(z)/a$，所以 $\kappa(e,u)\notin\mathcal{S}$ 时 $F(u)=H_e(u)$。此时还有 $H_e=H_u$：取 $e_1=e$，不妨设两条射线不同，对 $t\in U$ 令 $x_k=e_1+2^kte_2$，则 $F(x_k)=H_e(x_k)$；$k\to\infty$ 时 $\kappa(u,x_k)\to\kappa(u,e)$，后者不属于 $\mathcal{S}$ 且不为零，故 $k$ 充分大时也有 $F(x_k)=H_u(x_k)$；如前，$H_e-H_u$ 作为 $2^k$ 的多项式为零，而 $U$ 含有 $\mathbb{Q}$ 上线性无关的两个 $t$，所以 $H_e=H_u$。

要证 $H_e=H_u$ 对 $\Pi$ 中任意两条射线成立。设 $e=e_1$，$u=e_1+ze_2$（$z\ne0$），$\kappa=\kappa(e,u)=-bN(z)/a\in\mathcal{S}$。令

$$
s=\frac{4\kappa-(1-\kappa)(1+i)}{4\kappa},\qquad x=e_1+zse_2 .
$$

$\kappa<0$，故 $1-\kappa\bar s=(1-\kappa)(5-i)/4\ne0$，$\langle u,x\rangle=a(1-\kappa s)\ne0$。直接计算得

$$
\kappa(u,x)=\frac{1}{13\kappa}\notin\mathcal{S},\qquad \kappa(e,x)=\frac{13\kappa^2-6\kappa+1}{8\kappa},
$$

所以 $H_u=H_x$，可以用 $x$ 代替 $u$。$\kappa\in\mathcal{S}$ 的赋值为偶数。赋值不为零时，$\kappa(e,x)$ 与 $2$ 或 $26$ 相差 $\mathcal{S}$ 中的因子（依赋值为正或负），不属于 $\mathcal{S}$，故 $H_x=H_e$。赋值为零时，$\kappa=1-\delta$，$\delta$ 的赋值 $m\ge3$，且

$$
1-\kappa(e,x)=\frac{12\delta-13\delta^2}{8\kappa}
$$

的赋值为 $m-1$。若 $m=3$，$\kappa(e,x)\equiv5\pmod8$，不属于 $\mathcal{S}$；若 $m>3$，以 $x$ 代替 $u$ 重复，$m-3$ 次后化为 $m=3$。所以 $H_e=H_u$；$u$ 与 $e$ 正交的情形上文已证。于是 $F(u)=H_u(u)=H_e(u)$ 对一切 $u\in\Pi$ 成立，$F|_\Pi$ 是厄米形式。

**第四步：合成。** $K^n$ 中任意两个向量 $u,v$ 都在某个二维子空间 $\Pi$ 中，$F$ 在其上是厄米形式，因此 $F(u+v)+F(u-v)=2F(u)+2F(v)$ 处处成立，$B(u,v)=\frac{1}{4}\bigl(F(u+v)-F(u-v)\bigr)$ 是对称的 $\mathbb{Q}$ 双线性函数，$B(v,v)=F(v)$。$F(iv)=F(v)$ 给出 $B(iu,iv)=B(u,v)$，所以 $h(u,v)=B(u,v)-iB(u,iv)$ 是厄米形式，且 $h(v,v)=F(v)$。取 $A$ 为 $h$ 在标准基下的矩阵，$F(v)=v^*Av$；坐标标架给出 $\operatorname{Tr}A=w$，$A$ 由 $F$ 在 $e_j$、$e_j+e_k$、$e_j+ie_k$ 上的值唯一确定。这些值都是有理数时，$A$ 的元素在 $K$ 中；$A$ 的元素在 $K$ 中时，$v^*Av\in K\cap\mathbb{R}=\mathbb{Q}$，$f$ 只取有理值。反过来，每个复厄米矩阵 $A$ 都给出这样的 $f$，各标架上的和为 $\operatorname{Tr}A$。证毕。

若 $f$ 还取值于 $[0,1]$ 且 $w=1$，由 $K^n$ 的射线在复射线中稠密，$A$ 半正定、迹为 $1$；若又有 $f(K\psi)=1$，则 $A$ 是到 $\psi$ 的正交投影，$f(Kv)=\lvert\langle\psi,v\rangle\rvert^2/(N(v)N(\psi))$。证明中只有第一步用到 $n\ge4$：$n=3$ 时 $\mathbb{Q}^3$ 上的相应结论不成立。

所用的事实：正有理数 $m$ 是三个有理数的平方和，当且仅当 $-m$ 在 $\mathbb{Q}_2$ 中不是平方数，见 J.-P. Serre, *A Course in Arithmetic*, Graduate Texts in Mathematics 7, Springer, 1973，第四章附录引理 A；四平方和定理是同一附录的推论 1（`文献结果，未在本书形式化`）。

## I.14 §39.2 中现场势代价的常数（`手工推导`） {#sec-appendix-i-14}

[§39.2](ch39-s25-axiom-omega-five-tier-deduction-cascade.md) 说，固定 $B$–$C$ 磁边幅度、只在 $[-t,t]$ 内作对称时间平均时，最优现场势峰值渐近于 $C/t^2$。本节给出 $C$ 的公式并证明误差为 $O(1)$。

沿用该节的记号，时间以跳跃幅度的倒数为单位。$H$ 是九点壳上的磁跳跃矩阵，$P_1,\dots,P_6$ 是它的能级投影，$X_{BC}$ 是 $H$ 中 $B$–$C$ 磁边的部分。等距 $E:\mathbb C^4\to\mathbb C^9$ 把前三个基向量送到源点 $A,B,C$ 的单位基矢（可带相位），把第四个送到支撑与源点不交的单位暗向量 $d$。一个标架指 $\mathbb C^4$ 中四个两两正交的秩一投影 $\Pi_1,\dots,\Pi_4$，这里取定不动。对 $[-t,t]$ 上的对称概率测度 $\mu$，记 $\mathcal A_\mu(X)=\int e^{iuH}Xe^{-iuH}\,d\mu(u)$，$m_2=\int u^2\,d\mu(u)$。所求代价 $V(t)$ 是 $\max_j\lvert v_j\rvert$ 的下确界，对 $\mu$、现场势 $v\in\mathbb R^9$ 与六个实的能级平移 $\lambda_a$ 取，要求 $E^*\bigl(\mathcal A_\mu(\operatorname{diag}v+X_{BC})+\sum_a\lambda_aP_a\bigr)E=\sum_k\kappa_k\Pi_k$，且四个 $\kappa_k$ 互异，从而正谱读出可以任意指定。

记 $\mathcal L=\operatorname{span}_{\mathbb R}\{E^*P_aE,\Pi_k\}$，$\mathcal D$ 为四阶实对角阵的空间，$T_1w=\frac12E^*[H,[H,\operatorname{diag}w]]E$，$W_0$ 为满足 $w_A=w_B=w_C=\sum_j\lvert d_j\rvert^2w_j$ 的 $w\in\mathbb R^9$ 的空间（前三个下标指源点）。

**结论。** 设 (a) $E^*X_{BC}E\notin\mathcal L+\mathcal D$；(b) $\mathcal L+\mathcal D+T_1(W_0)$ 是全部四阶厄米矩阵；(c) $\mathcal L\cap\mathcal D=\mathbb RI$，且 $\mathcal L$ 是九维的。令

$$
C=\min\bigl\{\max_j\lvert w_j\rvert:\ w\in W_0,\ E^*X_{BC}E-T_1w\in\mathcal L+\mathcal D\bigr\}.
$$

则 $C>0$。对可行的 $w$，把 $E^*X_{BC}E-T_1w$ 写成 $\mathcal L$ 与 $\mathcal D$ 中各一个元素之和，前者在四个 $\Pi_k$ 上的系数除公共平移外由 $w$ 唯一确定，称为极限谱值。若某个最优的 $w$ 给出互异的极限谱值，则 $t\to0$ 时 $V(t)=C/t^2+O(1)$，在 $\pm t$ 等权即达到这一精度。

**下界。** 由 $\lvert\cos s-1+s^2/2\rvert\le s^4/24$ 与 $\int u^4\,d\mu\le t^2m_2$，

$$
\mathcal A_\mu(X)=X-\tfrac{m_2}{2}[H,[H,X]]+O(t^2m_2)\lVert X\rVert.
$$

由 (b)，线性规划的可行集 $\mathcal F$ 是非空的仿射子空间，故最小值可达；由 (a)，$0\notin\mathcal F$，故 $C>0$。$E^*\operatorname{diag}(w)E$ 总是实对角阵，对角元为 $w_A,w_B,w_C,\sum_j\lvert d_j\rvert^2w_j$，由 (c)，它属于 $\mathcal L$ 当且仅当 $w\in W_0$。若 $m_2=0$，匹配要求 $E^*X_{BC}E\in\mathcal L+\mathcal D$，与 (a) 矛盾。设 $m_2>0$，$v$ 可行，$w=m_2v$。匹配条件乘以 $m_2$，模 $\mathcal L$ 得

$$
E^*\operatorname{diag}(w)E+m_2\bigl(E^*X_{BC}E-T_1w\bigr)=O(t^2m_2)(1+\lVert w\rVert).
$$

所以首项模 $\mathcal L$ 为 $O(m_2)(1+\lVert w\rVert)$，$w=w_0+O(m_2)(1+\lVert w\rVert)$，其中 $w_0\in W_0$。再模 $\mathcal L+\mathcal D$ 并除以 $m_2$，得 $E^*X_{BC}E-T_1w_0=O(t^2)(1+\lVert w\rVert)$。由 (b)，$T_1$ 把 $W_0$ 映满商空间，所以 $w$ 到 $\mathcal F$ 的距离为 $O(t^2)(1+\lVert w\rVert)$，从而 $\max_j\lvert w_j\rvert\ge C-O(t^2)$，常数与 $\mu$ 无关。于是 $\max_j\lvert v_j\rvert\ge(C-O(t^2))/m_2\ge C/t^2-O(1)$，因为 $m_2\le t^2$，等号只在 $\pm t$ 等权时成立。

**上界。** 取 $\pm t$ 等权，$m_2=t^2$。设 $w^*$ 为所说的最优解，令 $w=w^*+w'+t^2r$，$w'\in W_0$，$r\in\mathbb R^9$。上式除以 $t^2$ 后，是关于 $(w',r)$ 的线性方程，系数是映射 $(w',r)\mapsto E^*\operatorname{diag}(r)E-T_1w'$ 的 $O(t^2)$ 扰动。由 (b)，这个映射映满厄米矩阵模 $\mathcal L$ 的商空间，所以小 $t$ 时有解，$w'=O(t^2)$，$r$ 有界，峰值为 $C/t^2+O(1)$。$\mathcal L$ 为九维时，$E^*P_aE$ 与 $\Pi_k$ 之间只有 $\sum_aE^*P_aE=\sum_k\Pi_k$ 一个线性关系，所以 $\kappa_k$ 除公共平移外唯一，并随 $t$ 连续地趋于极限谱值，小 $t$ 时仍互异。证毕。

**数值（`NUM`）。** §39.2 的八个标架都满足 (a)–(c)，极限谱值的最小间隔在 $4.4\times10^{-6}$ 与 $2.6\times10^{-5}$ 之间。其中一个标架 $C\approx1.1778$，其余七个的 $C$ 在 $0.9053$ 与 $0.9641$ 之间。$C$ 属于所取的标架，不由零点与能标决定：对第 $242$ 个零点与 $100\,\mathrm{TeV}$ 的中心值，八个标架之一给出 $1.1778$，另一组同样精确匹配该中心值的正定扩张给出 $0.9076$。首项只在很短的时间内够用：$t=0.1$ 时，$\pm t$ 采样的最优峰值乘以 $t^2$ 仍在 $2.7$ 与 $2.9$ 之间；$t=0.005$ 时，它在七个标架中与 $C$ 相差不到 $1\%$，在 $C\approx1.1778$ 的标架中还差约 $10\%$。

## I.15 体积钟完全捏合的间隔（计算机辅助的证明） {#sec-appendix-i-15}

本节证明第 39 章 [§39.13](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md#sec-ch39-43-2) 关于完全捏合的两个数。八个辐射能级的平方根是 $r\in\{120,348,664,705,740,777,961,1015\}$，形状能量 $e\in(0,1)$，间隔 $t=s/\sqrt b>0$，能级 $r$ 的相位是 $t\sqrt{r^2+e}$。归一波包给出 $(0,1)$ 上绝对连续的概率律 $\nu$，迹去形状后，每个非对角元乘上相对相位因子对 $\nu$ 的平均。完全捏合指 $28$ 个平均全为零。结论：

1. $0<t\le414\,000$ 时，任何 $\nu$ 都不能完全捏合；后六个能级之间的 $15$ 个相干已经不能同时归零。
2. 每个 $t\ge415\,000$ 都有光滑归一波包实现完全捏合，至多用 $57$ 个支撑彼此分离的子波包。
3. 可实现的 $t$ 构成开集。所以最短间隔不存在，下确界严格落在 $414\,000$ 与 $415\,000$ 之间，且本身不可实现。

**换元。** 令 $x=te\in(0,t)$，$u=1/t$，$\varphi_r(x,u)=x/(r+\sqrt{r^2+xu})$，则 $t\sqrt{r^2+e}=tr+\varphi_r$。常数 $tr$ 只把各平均乘以模为一的数，不影响它们是否为零。对 $r<R$ 记 $\theta_{rR}=\varphi_r-\varphi_R$。直接求导，$\varphi_r$ 的下列各偏导数符号固定，模随 $r$ 递减，故

$$
\lvert\partial_x\theta_{rR}\rvert\le\tfrac12\Bigl(\tfrac1r-\tfrac1R\Bigr),\quad \lvert\partial_x^2\theta_{rR}\rvert\le\frac{u}{4r^3},\quad \lvert\partial_u\theta_{rR}\rvert\le\frac{x^2}{8r^3},\quad \lvert\partial_u^2\theta_{rR}\rvert\le\frac{x^3}{8r^5}.
$$

**不可实现的一侧。** 取 $T=414\,000$，

$$
P(x,u)=10^{-6}\sum_{r<R}\bigl(a_{rR}\cos\theta_{rR}+b_{rR}\sin\theta_{rR}\bigr),
$$

系数如下，未列出的为零。

| $(r,R)$ | $a$ | $b$ | $(r,R)$ | $a$ | $b$ |
| :--- | ---: | ---: | :--- | ---: | ---: |
| $(664,705)$ | $70540$ | $-26537$ | $(705,1015)$ | $525$ | $599$ |
| $(664,740)$ | $8361$ | $2589$ | $(740,777)$ | $-1000000$ | $-396294$ |
| $(664,777)$ | $-2752$ | $-2210$ | $(740,961)$ | $-6827$ | $-6324$ |
| $(664,961)$ | $239$ | $407$ | $(740,1015)$ | $4790$ | $939$ |
| $(664,1015)$ | $-95$ | $-50$ | $(777,961)$ | $-3307$ | $-1285$ |
| $(705,740)$ | $776291$ | $603320$ | $(777,1015)$ | $9295$ | $-1723$ |
| $(705,777)$ | $8330$ | $14103$ | $(961,1015)$ | $135379$ | $-83533$ |
| $(705,961)$ | $-682$ | $-4130$ |  |  |  |

把 $[0,T]$ 等分为一万段，在每段中点用区间算术算出 $P$ 与 $\partial_xP$ 并作一阶展开。二阶余项用 $\lvert\partial_x^2P\rvert\le10^{-6}\sum_{r<R}\sqrt{a_{rR}^2+b_{rR}^2}\,\bigl(\tfrac14(\tfrac1r-\tfrac1R)^2+\tfrac1{4Tr^3}\bigr)<3.6\times10^{-9}$ 控制，得到 $P(x,1/T)\ge8.30\times10^{-5}$ 对全部 $0\le x\le T$ 成立。对 $0<t\le T$ 与 $0<x<t$，由 $\partial_u\theta_{rR}$ 的界，

$$
\lvert P(x,1/t)-P(x,1/T)\rvert\le C\,\frac{t(T-t)}{T}\le\frac{CT}{4}<7.85\times10^{-5},\qquad C=10^{-6}\sum_{r<R}\frac{\sqrt{a_{rR}^2+b_{rR}^2}}{8r^3}.
$$

所以 $P(x,1/t)>0$ 对全部 $0<x<t$ 成立，它对任何 $\nu$ 的平均为正。$P$ 没有常数项，完全捏合却要求这个平均为零，矛盾。

**可实现的一侧。** 取 $T=415\,000$ 与 $57$ 个点 $x_n=1000k_n$，其中 $k_n$ 依次为

$$
\begin{gathered}
0.1,\ 57,\ 58,\ 81,\ 82,\ 106,\ 107,\ 108,\ 130,\ 131,\ 132,\ 133,\ 136,\ 138,\ 147,\\
148,\ 151,\ 152,\ 154,\ 174,\ 179,\ 180,\ 183,\ 185,\ 192,\ 196,\ 197,\ 199,\ 204,\ 210,\\
213,\ 218,\ 219,\ 222,\ 223,\ 234,\ 236,\ 243,\ 261,\ 262,\ 263,\ 266,\ 269,\ 277,\ 283,\\
284,\ 285,\ 307,\ 308,\ 309,\ 310,\ 332,\ 333,\ 334,\ 357,\ 358,\ 414.9.
\end{gathered}
$$

对 $0\le u\le1/T$，以各点处的 $28$ 个 $\cos\theta_{rR}$、$28$ 个 $\sin\theta_{rR}$ 与常数 $1$ 为列，组成 $57\times57$ 矩阵 $M(u)$，解 $M(u)w=(0,\ldots,0,1)^\top$。把 $uT\in[0,1]$ 等分为 $100$ 段，在每段中点 $u_c$ 用区间算术算出 $M(u_c)$ 与 $M^{\prime}(u_c)$，取 $M(u_c)$ 的近似逆 $B$，并对 $w$ 作一阶展开。令 $\delta=1/(200T)$，则 $M(u)$ 的一阶展开在点 $x$、能级对 $(r,R)$ 处的余项不超过 $\tfrac{\delta^2}2\bigl(\tfrac{x^4}{64r^6}+\tfrac{x^3}{8r^5}\bigr)$。各段上 $I-BM(u)$ 每行绝对值之和都小于 $0.01$，所以 $M(u)$ 可逆，$w$ 的误差也由残差 $(0,\ldots,0,1)^\top-M(u)\tilde w$ 控制，其中 $\tilde w$ 是一阶近似。由此每个权重都大于 $0.0023$。对任一 $t\ge T$ 取 $u=1/t$，能量 $e_n=x_n/t$ 都在 $(0,1)$ 内，零相干便在这 $57$ 个相位向量所张单纯形的内部。再把每个点换成支撑足够窄、彼此分离的光滑归一子波包，平均后的向量可任意接近原向量，零仍在新单纯形的内部。它的重心坐标就是各子波包的权重。

**开集与下确界（`手工推导`）。** 记 $z_j=\exp(it\sqrt{r_j^2+e})$。先证各 $z_i/z_j$（$i\ne j$）与常数 $1$ 线性无关。设 $\sum_{i\ne j}a_{ij}z_i/z_j$ 为常数，并沿 $e$ 作解析延拓。绕 $-r_j^2$ 一圈把 $z_j$ 变为 $z_j^{-1}$，不动其余各项。对 $i,j$ 两个支点各作一次差分，只剩这一对，得 $a_{ij}=-a_{ji}$。再只对 $i$ 作一次差分，得 $\sum_{j\ne i}a_{ij}\cos(t\sqrt{r_j^2+e})=0$。令 $e\to-\infty$，提出公因子 $\tfrac12\exp(t\sqrt{\lvert e\rvert})$ 并按 $\lvert e\rvert^{-1/2}$ 展开。第 $k$ 阶系数是 $r_j^2$ 的 $k$ 次多项式，故逐阶得 $\sum_{j\ne i}a_{ij}r_j^{2k}=0$（$k\ge0$）。这是范德蒙德方程组，故 $a_{ij}=0$。现设 $\nu$ 在间隔 $t$ 实现完全捏合。若零不在相位曲线凸包的内部，就有非零实线性泛函在曲线上不取正值，而它对 $\nu$ 的平均为零，于是它在一个正测度集上为零。它对 $e$ 实解析，因而恒为零，与线性无关矛盾。所以曲线上有限个点的凸包内部已含零。$t$ 稍变时这一点保持，邻近的 $t$ 也可实现。$P$ 在 $T=414\,000$ 处的下界严格为正，由连续性，稍大于 $414\,000$ 的 $t$ 也不可实现，故下确界严格大于 $414\,000$。可实现集在 $415\,000$ 附近开，故下确界严格小于 $415\,000$。

两侧的有限核算都依赖程序正确实现区间算术，不是形式验证；两侧各用两种不同的余项估计核算过，结论一致。同一方法配上位数更多的系数与更多的点集（此处未列）可把两数推进到 $414\,763.88$ 与 $414\,763.89$（计算机辅助的证明）。下确界的精确值，以及下确界以上的间隔是否全部可实现，仍未知。

## I.16 实振幅下两本对偶账本之和的最大值 {#sec-appendix-i-16}

本节讨论第 38 章 [§38.19](ch38-s19-observer-relative-time-rational-entropy-and-dual-relativity.md#sec-ch38-19-3) 中两本账之和在实振幅下的最大值。设 $d = 2^n$，坐标以 $\mathbb{F}_2^n$ 编号，$H$ 是归一化的沃尔什矩阵，矩阵元为 $2^{-n/2}(-1)^{i\cdot j}$。对 $x \in \mathbb{R}^d$ 记 $s = \sum_i x_i^2$，$F = \sum_i x_i^4 + \sum_j (Hx)_j^4$。取实单位向量 $x$ 与 $\eta = 1$，两人的读数是 $S_1 = 1 - \sum_i x_i^4$ 与 $S_2 = 1 - \sum_j (Hx)_j^4$，所以 $S_1 + S_2 = 2 - F$。把 $\mathbb{F}_2^n$ 中满足 $i + j + k + l = 0$ 的四个不同的点称为一个平面，$E$ 是各平面上四个坐标之积的总和。展开 $\sum_j (Hx)_j^4$ 得 $dF = 3s^2 + (d - 2)\sum_i x_i^4 + 24E$。

**三比特的最大值（`手工推导`）。** 取 $n = 3$。每个点 $i$ 在七个平面上，$L_i$ 是这七个平面上其余三个坐标之积的和。对 $a \ne 0$，$M_{i,a}$ 是其中同时过 $i + a$ 的三个平面的贡献。令

$$
T_i = \alpha x_i^3 + \beta x_i \sum_{a \ne 0} x_{i+a}^2 + L_i, \qquad U_{i,a} = x_i x_{i+a}^2 + (\sqrt{2} - 1) M_{i,a}, \qquad \alpha = \frac{9 + 4\sqrt{2}}{14}, \quad \beta = \frac{4\sqrt{2} - 5}{14}.
$$

再记 $\bar U_i = \frac{1}{7}\sum_{a \ne 0} U_{i,a}$。则有多项式恒等式

$$
s\left(8F - \frac{36 - 12\sqrt{2}}{7}\, s^2\right) = \frac{108 - 48\sqrt{2}}{7} \sum_i T_i^2 + (8\sqrt{2} - 4) \sum_i \sum_{a \ne 0} (U_{i,a} - \bar U_i)^2 .
$$

核对只需比较五个系数。把下标作可逆仿射变换，或把 $x_i$ 换成 $(-1)^{u\cdot i}x_i$，两端都不变，所以只出现下标之和为零的单项式。$\mathbb{F}_2^3$ 的八个点之和为零，两个不同的点之和不为零，所以六个不同的点之和也不为零。三元点组、带一个标记点的平面、带一个平面外点的平面在仿射变换下各自可以互相变到，于是单项式只有下表五类，其中 $\{i,j,k,l\}$ 是平面，$m$ 在平面之外，不同字母表示不同的点。

| 单项式 | 左端 | $\sum_i T_i^2$ | $\sum_i\sum_{a \ne 0}(U_{i,a} - \bar U_i)^2$ |
| --- | --- | --- | --- |
| $x_i^6$ | $\frac{27 + 12\sqrt{2}}{7}$ | $\alpha^2$ | $0$ |
| $x_i^4x_j^2$ | $\frac{36\sqrt{2} - 3}{7}$ | $2\alpha\beta + \beta^2$ | $\frac{6}{7}$ |
| $x_i^2x_j^2x_k^2$ | $\frac{72\sqrt{2} - 90}{7}$ | $1 + 6\beta^2$ | $\frac{30 - 24\sqrt{2}}{7}$ |
| $x_i^3x_jx_kx_l$ | $24$ | $2\alpha + 6\beta$ | $\frac{24\sqrt{2} - 24}{7}$ |
| $x_m^2x_ix_jx_kx_l$ | $24$ | $6 + 8\beta$ | $-\frac{12}{7}$ |

逐行代入即得恒等式。右端两个系数为正，故单位向量满足 $F \ge \frac{9 - 3\sqrt{2}}{14}$，即 $S_1 + S_2 \le \frac{19 + 3\sqrt{2}}{14}$。向量 $\psi = (1 - 2\sqrt{2}, 1, \dots, 1)$ 满足 $H\psi = -\psi$，直接计算得 $8F(\psi) = \frac{36 - 12\sqrt{2}}{7}\lVert\psi\rVert^4$，归一化后取等。

**五比特的一族态（`手工推导`）。** 取 $n = 5$，坐标记作 $(a, b, j, k, l) \in \mathbb{F}_2^5$，$t$ 为任意实数，令

$$
x = \begin{cases}
(-1)^{bj}, & a = 0,\\
\sqrt{2}\,(-1)^{kj + l}, & a = 1,\ b = 0,\\
\sqrt{2}\,(-1)^{k}\cos t, & a = b = 1,\ j = 0,\\
\sqrt{2}\,(-1)^{k}\sin t, & a = b = 1,\ j = 1.
\end{cases}
$$

则 $\lVert x \rVert^2 = 16 + 16 + 8 = 40$，$\sum_i x_i^4 = 64 - 32\cos^2 t\sin^2 t$。未归一化的沃尔什和 $\sqrt{32}\,Hx$ 分三组：$8$ 个是 $\pm 8$，$16$ 个是 $\pm 4\sqrt{2}$，另外 $8$ 个中 $\pm 4\sqrt{2}(\cos t + \sin t)$ 与 $\pm 4\sqrt{2}(\cos t - \sin t)$ 各四个。所以 $\sum_j (Hx)_j^4 = 56 + 32\cos^2 t\sin^2 t$。两和相加恒为 $120$，归一化后 $F = \frac{120}{1600} = \frac{3}{40}$，故 $S_1 + S_2 = \frac{77}{40}$，与 $t$ 无关。

**五比特的上界（`NUM`）。** 任意实单位向量满足 $S_1 + S_2 < 1.9250625$。依据是一份平方和证书：记 $G = 32F - 2.398\,s^2$，$\sigma$ 是若干五次型的平方和。把 $\sigma G$ 对全体可逆仿射下标变换取平均，结果等于若干七次型平方和的平均，加上 $s^7$ 的一个正倍数，再加上一个绝对值小于该倍数的余项，而 $G$ 本身在这些变换下不变，因而 $G > 0$。各系数以精确整数核算过，用两个独立写成的程序得到相同的结果。证书含数十万个整数，此处未列，所以本条不作为书中给出的证明。最大值是否恰为 $\frac{77}{40}$ 仍未知。

**奇数 $n$ 的一般情形。** 记 $D_n$ 为 $2^nF$ 在实单位向量上的最小值，它等于 $2^n$ 乘以 $2$ 与最大读数和之差。

1. $n$ 为奇数时 $D_n > 2$，即读数和达不到 $2 - \frac{2}{2^n}$（`手工推导`）。柯西—施瓦茨不等式给出 $2^n\sum_i x_i^4 \ge 1$ 与 $2^n\sum_j (Hx)_j^4 \ge 1$。单位球面紧，最小值取得到。若 $D_n = 2$，则取最小值的向量在两组基下都等权，于是 $2^n$ 个 $\pm 1$ 之和的平方等于 $2^n$，而 $n$ 为奇数时 $2^n$ 不是平方数，矛盾。
2. $D_{n+2} \le D_n$（`手工推导`）。把取到 $D_n$ 的向量与 $\frac{1}{2}(1, 1, 1, -1)$ 作张量积。后者在两组基下都等权，所以 $2^n\sum_i x_i^4$ 与 $2^n\sum_j (Hx)_j^4$ 的值都保持不变。
3. $n$ 沿奇数趋于无穷时 $D_n \to 2$（`手工推导`，用到下述文献结果）。对 $f : \mathbb{F}_2^n \to \{\pm 1\}$ 取 $x = 2^{-n/2}f$，记 $\hat f = Hf$，则 $\hat f_j^2$ 的平均值为 $1$，故 $2^nF = 1 + 2^{-n}\sum_j \hat f_j^4 \le 1 + \max_j \hat f_j^2$。Schmidt 证明了 $\min_f \max_j \lvert \hat f_j \rvert \to 1$（[Schmidt 2019，定理 1](https://doi.org/10.1016/j.jcta.2018.12.005)，*Asymptotically optimal Boolean functions*，*J. Combin. Theory Ser. A* 164, 50–59，文献结果，未在本书形式化），所以 $D_n \to 2$。

由第 2 款与五比特的态，$n \ge 5$ 为奇数时最大读数和至少是 $2 - \frac{12}{5\cdot 2^n}$（`手工推导`）。$n = 7$ 时这个下界是 $1.98125$，数值搜索找到的实向量超过 $1.98257$（`NUM`），所以张量积构造不是最优的。$n \ge 7$ 为奇数时的精确最大值仍未知。

## I.17 部分积三角形按位压缩的最少层数（`手工推导`） {#sec-appendix-i-17}

本节证明[§38.46.3](ch38-s46-oqr0-pure-evaluation-zero-axiom-nand-microkernel.md#sec-ch38-46-3)给出的按位压缩层数。$n \times n$ 乘法器的部分积在各列依次有 $1, 2, \ldots, n, \ldots, 2, 1$ 位。一层对层初已有的位施行全加器（同列三位变成本列一位与下一列一位）和半加器（同列两位变成本列一位与下一列一位）。各加法器取用的位互不相交，一列可以用多个加法器，也可以兼用两种，其余位原样下传。最后每列至多两位。设 $d_0 = 2$、$d_{j+1} = \lfloor 3d_j/2 \rfloor$，

$$
M_T = \max_{0 \le k \le T}\ \sum_{j=T-k}^{T-1} \sigma_j, \qquad \sigma_j = \begin{cases} 1, & d_j \text{ 为奇数},\\ -1, & d_j \text{ 为偶数}, \end{cases}
$$

其中 $k = 0$ 时和为 $0$。结论：$T$ 层能压到每列至多两位，当且仅当 $n \le d_T + \lfloor M_T/2 \rfloor$。

**列引理。** 设一列原有 $h$ 位，第 $t$ 层之后收到 $I_t$ 个进位（$1 \le t \le T$），$R = h + \sum_t I_t - 2$。它在第 $t$ 层用 $o_t$ 个加法器，也就向下一列送出 $o_t$ 个进位。$R \le 0$ 时什么也不做。$R > 0$ 时按 $R$ 的奇偶补入 $A_0 \in \{0, 1\}$ 个恒为 $0$ 的位，使 $R + A_0$ 为偶数，再在每层用尽可能多的全加器；用到零位的全加器就是半加器。只要这一列有可行做法，上述做法就可行，并且对每个 $t$ 同时使 $o_t + \cdots + o_T$ 在一切可行做法中最小。

证明。$R \le 0$ 时显然。设 $R > 0$，某个可行做法用了 $F$ 个全加器、$A$ 个半加器，则去掉的位数 $2F + A \ge R$。写 $F + A = \lceil R/2 \rceil + \delta$，就有 $\delta \ge 0$ 且 $A \le A_0 + 2\delta$。给每个半加器配一个零位，它便成为从 $h + A$ 位出发、只用全加器的做法。从 $y$ 位出发只用全加器时，前 $t$ 层累计用 $N_t$ 个，第 $t$ 层开始时有 $y + I_1 + \cdots + I_{t-1} - 2N_{t-1}$ 位，所以

$$
N_t \le \left\lfloor \frac{y + I_1 + \cdots + I_{t-1} + N_{t-1}}{3} \right\rfloor .
$$

每层尽量多用时取等号，此时的累计个数记为 $G_t(y)$。对 $t$ 归纳得 $N_t \le G_t(y)$，$G_t$ 随 $y$ 不减，且 $G_t(y + 2\delta) \le G_t(y) + \delta$，因为分子至多增加 $3\delta$。于是上面的可行做法满足 $N_t \le G_t(h + A_0) + \delta$。从 $h + A_0$ 位出发尽量多用时，最后剩 $2\lceil R/2 \rceil + 2 - 2G_T(h + A_0)$ 位。这是偶数，而用过全加器的列至少留一位，所以它不小于 $2$，即 $G_T(h + A_0) \le \lceil R/2 \rceil$。取 $t = T$，由 $\lceil R/2 \rceil + \delta = N_T \le G_T(h + A_0) + \delta$ 得等号成立，最后恰剩 $2$ 位，做法可行。又 $o_t + \cdots + o_T = \lceil R/2 \rceil + \delta - N_{t-1} \ge \lceil R/2 \rceil - G_{t-1}(h + A_0)$，右边正是这个做法的值。证毕。

**逐列判定。** 若某一列收到的进位由 $(I_t)$ 换成 $(I_t')$，且每个 $t$ 都有 $I_t' + \cdots + I_T' \le I_t + \cdots + I_T$，那么把两组进位各按到达的先后从最晚的数起逐个配对，新的一位总不晚于与它配对的旧位，缺的位看作 $0$。早到的位可以等。少了一位的全加器改用半加器，只剩不到两位的加法器撤去，也就少送一个进位。所以旧进位下的可行做法仍给出可行做法，送出的各个尾和都不增大。从低位列到高位列归纳：在每列采用列引理的做法，各列送出进位的尾和都不超过任何可行方案的相应尾和；它在某列压不下来时，一切方案都压不下来。全部方案都在这个比较之内，不限于逐列贪心的方案。

**化成整数递推。** $n \le d_T$ 时按行压缩已经够用。设 $n = d_T + e$，$e \ge 1$。从低位列往高位列看，直到第一个压不下来的列。压得下来且 $R > 0$ 的列共送出 $\lceil R/2 \rceil$ 个进位，由此逐列算出：上升一侧高 $k \ge 2$ 的列送出 $k - 2$ 个，$k \ge 3$ 时 $R = 2k - 5$；最高列之后的第一列送出 $n - 2$ 个，$R = 2n - 5$；再往后高 $k$ 的列送出 $k - 1$ 个，$R = 2k - 2$。前两类的 $R$ 是奇数，要补一个零位，第三类是偶数。于是只需考察从高度 $1, 2, 4, 5, \ldots, n + 1, n, n - 2, n - 3, \ldots, 1$ 出发、每层尽量多用全加器的过程：三角形压得下来，当且仅当这个过程最后每列至多 $2$ 位。

高 $1$ 的列始终不动。其余各列在还剩 $j$ 层时的高度写成 $d_j - g_z$，$g_z = 2K_z - K_{z-1} - 1$，起始 $j = T$。上升一侧原高 $k \ge 2$ 的列取 $K = d_T + 1 - k$，其后各列依次取 $1 - e, 2 - e, \ldots, d_T - 1$；高 $2$ 的列左边补上同一个值 $d_T - 1$。直接代入即得上述起始高度。设 $p \in \{0, 1\}$ 为 $d_j$ 的奇偶，$d_j = 2m + p$，则 $d_{j+1} = 3m + p$。从还剩 $j + 1$ 层到还剩 $j$ 层，第 $z$ 列用 $c_z = \lfloor (3m + p - g_z)/3 \rfloor = m - \lceil (g_z - p)/3 \rceil$ 个全加器，高度减去 $2c_z$、加上 $c_{z-1}$，恰好仍是同一形式，其中 $K_z$ 换成

$$
K_z' = K_z - \left\lceil \frac{g_z - p}{3} \right\rceil = \left\lfloor \frac{K_z + K_{z-1} + 1 + p}{3} \right\rfloor .
$$

高 $2$ 的列既不收也不送进位，它的 $K$ 总等于 $d_j - 1$，而 $\lfloor (2(d_{j+1} - 1) + 1 + p)/3 \rfloor = d_j - 1$，与左边补上同样的常数时的递推一致。由递推归纳得三件事：相邻两列的 $K$ 至多差 $1$；$K$ 沿各列先不增、后不减；$K \le d_j - 1$。

**奇数项缩短，偶数项加长。** 满足 $K_z \le 0$ 的列连成一段，起初有 $2e$ 列。相邻两列至多差 $1$，所以这一段两端的列取值 $0$，紧邻它的列取值 $1$。条件 $K_z' \le 0$ 就是 $K_z + K_{z-1} \le 1 - p$。$p = 0$ 时左端不动、右端右移一列；$p = 1$ 时左端右移一列、右端不动。于是每遇一个偶数 $d_j$ 段长加 $1$，每遇一个奇数 $d_j$ 段长减 $1$；减到 $0$ 后各列 $K \ge 1$，递推保持这一点，这一段不再出现。右端起初距最高位一列 $d_T - 1$ 列，至多右移 $T \le d_T - 2$ 列（$d_0 = 2$，此后每项至少增 $1$），所以整段始终在三角形之内。$d_j$ 依 $j = T - 1, T - 2, \ldots, 0$ 的次序出现，因此段长在 $T$ 层之内减到 $0$，当且仅当 $M_T \ge 2e$，即 $n \le d_T + \lfloor M_T/2 \rfloor$。

若减到了 $0$，最后各列 $1 \le K \le d_0 - 1 = 1$，每列高度都是 $2$（含补入的零位），最高位一列有 $R = 0$，不再送出进位，三角形压好了。若没有减到 $0$，看最后段的左端那一列：它有 $K_z = 0$、$K_{z-1} = 1$，高度为 $2 - (0 - 1 - 1) = 4$，压不下来。证毕。

**推论。** 数列满足 $T \le d_T$，故 $\lfloor M_T/2 \rfloor \le \lfloor d_T/2 \rfloor$，即 $d_T + \lfloor M_T/2 \rfloor \le d_{T+1}$。所以按位压缩比按行压缩至多少一层，而 $n = d_j + 1$ 少一层当且仅当 $M_j \ge 2$。由 $M_{T+1} = \max(0, M_T + \sigma_T)$ 逐项计算，$3 \le n \le 2000$ 时少一层的只有 $n = 20, 29, 43, 95, 212, 317, 475, 1067$，都等于某个 $d_j + 1$。一般并非如此：$M_T \ge 4$ 首次出现在 $T = 32$，此时 $M_{32} = 4$、$d_{32} = 699\,913$，所以 $n = 699\,914$ 与 $699\,915$ 都只要 $32$ 层，按行则要 $33$ 层。后者是最小的不为 $d_j + 1$ 的例子。

少一层的 $n$ 有无穷多个，当且仅当 $d_j \equiv 1 \pmod 4$ 出现无穷多次。先看模 $4$：$d_j = 4q + 1$ 时 $d_{j+1} = 6q + 1$ 是奇数，$d_j = 4q + 3$ 时 $d_{j+1} = 6q + 4$ 是偶数，所以这个条件就是相邻两项都是奇数。每出现一次，就有一个 $M_T \ge 2$。反过来，设从某项起不再有相邻的奇数。那么相邻的偶数出现无穷多次：否则奇偶最终交替，会有 $d_i < d_{i+2}$ 此后的奇偶完全相同；而前 $k$ 项的奇偶决定首项模 $2^k$ 的值（$d_j = 2m + p$ 时 $d_{j+1} = 3m + p$，由 $d_{j+1}$ 模 $2^{k-1}$ 的值与 $p$ 可定出 $m$ 模 $2^{k-1}$ 的值，对 $k$ 归纳即得），两者便对 $2$ 的一切幂同余，矛盾。奇数项之后必接偶数项，每多一个偶数项又使 $M_T$ 再降 $1$（已为 $0$ 时不变），于是 $M_T$ 终会降到 $0$，此后不超过 $1$。同一论证还说明奇偶序列不会最终是周期的（`手工推导`）：若从 $d_i$ 起以 $P$ 为周期，$d_i$ 与 $d_{i+P}$ 此后的奇偶完全相同，便对 $2$ 的一切幂同余，与 $d_i < d_{i+P}$ 矛盾。所以条件不成立时，奇偶序列从某项起不含相邻的奇数，而又不是最终周期的。数列 $2, 3, 4, 6, 9, \ldots$ 是否满足这个条件，这里仍未判定。两个不共用代码的程序用精确整数运算逐项计算，都得到：$0 \le j \le 300\,000$ 中满足 $d_j \equiv 1 \pmod 4$ 的 $j$ 恰有 $74\,975$ 个，其中前后相继的两个至多相差 $56$；这只是有限范围内的计算。

## I.18 $\mathbb{Q}^3$ 上一条概率为 $1$ 的射线迫使权重取模方形式（计算机辅助的证明） {#sec-appendix-i-18}

本节证明[§39.19](ch39-s49-pure-binary-three-focal-lengths-gr-qm-and-self-referential-universe-in-12-bits.md)关于概率为 $1$ 的射线的断言。射线、标架、标架函数同 [I.8](#sec-appendix-i-8)，$N(v)=v\cdot v$。结论：设 $f\ge0$ 是 $\mathbb{Q}^3$ 射线上的函数，在每个标架上和为 $1$，且对某条射线 $\psi$ 有 $f(\psi)=1$，则对每条射线 $v$，$f(v)=(v\cdot\psi)^2/(N(v)N(\psi))$。不假设连续。除这里写出的论证外，证明用到一条由程序以精确有理数核对、未经形式验证的有限恒等式（第一步）、一条关于 Châtelet 曲面的定理（第七步），以及节末列出的教科书定理。

**记号。** 旋转指 $\mathrm{SO}_3(\mathbb{Q})$ 的元素。设 $H=\mathbb{Q}+\mathbb{Q}\mathbf i+\mathbb{Q}\mathbf j+\mathbb{Q}\mathbf k$ 为哈密顿四元数，把 $\mathbb{Q}^3$ 看作纯四元数，标准基 $e_1,e_2,e_3$ 看作 $\mathbf i,\mathbf j,\mathbf k$，非零的 $\alpha\in H$ 以旋转 $x\mapsto\alpha x\alpha^{-1}$ 作用。范数为 $1$ 的四元数全体记作 $H^1$。设 $d\in\{1,2\}$。射线的 $N$ 等于 $d$ 乘平方数时，称它属第 $d$ 类；$\mathcal N_d$ 表示满足 $N(u)=x^2+dy^2$（$x,y$ 有理）的非零 $u\in\mathbb{Q}^3$ 的集合；非零的数 $x^2+dy^2$ 在乘法下构成群，$d$ 也在其中。平面 $u^\perp$ 含第 $d$ 类射线，当且仅当 $u\in\mathcal N_d$。这是因为 $e_3^\perp$ 表示的数是 $x^2+y^2$，而由 $e_1-e_2$ 与 $e_3$ 张成的 $(e_1+e_2)^\perp$ 表示的数是 $x^2+2y^2$；由维特定理，满足 $N(y)=d$ 的任一向量 $y$ 都可旋转到 $e_3$ 或 $e_1+e_2$，范数相同的任意两个向量也可互相旋转。在 $\mathbb{Z}$ 中添上 $3$ 与全部素数 $\ell\equiv1\pmod4$ 的倒数，所得的环记作 $R_1$；添上 $3$ 与全部素数 $\ell\equiv1\pmod8$ 的倒数，所得的环记作 $R_2$。令 $U_d=\{y\in R_d^3:N(y)=d\}$。

**素数 $2$ 给出的三个标架函数。** 对本原整向量 $v$ 与 $k\in\{1,2,3\}$，当 $v_k$ 为偶数而另两个坐标 $v_i,v_j$ 为奇数时，令 $h_k(v)=\pm1$ 且 $h_k(v)\equiv v_iv_j\pmod4$，否则令 $h_k(v)=0$；$h_k$ 是射线的函数。它在每个标架上和为 $0$。标架的三个本原范数之积是平方数，且都不被 $4$ 整除，所以三个成员 $v,v',v''$ 中范数为偶数的恰有零个或两个。若为两个，设为 $v,v'$；它们各有恰好一个偶数坐标，而 $v\cdot v'\equiv0\pmod2$ 表明两者位置相同，设为第 $k$ 个。于是 $v_iv_i'+v_jv_j'\equiv0\pmod4$，故 $v_iv_j\equiv-v_i'v_j'\pmod4$。更一般地，$\{x\in\mathbb{Q}_2^3:N(x)\in\mathbb{Z}_2\}=\mathbb{Z}_2^3$，因为 $\mathbb{Z}_2^3$ 中本原向量的 $N$ 不被 $4$ 整除。所以每个旋转都保持 $\mathbb{Z}_2^3$，模 $2$ 则置换坐标，因为 $\mathbb{F}_2$ 上行向量标准正交的三阶矩阵是置换矩阵。对范数模 $4$ 余 $2$、偶数坐标位置相同的本原向量 $x,y$，$x\cdot y\equiv x_iy_i+x_jy_j$ 模 $4$ 余 $2$ 或 $0$，分别对应 $h_k(x)h_k(y)$ 为 $1$ 或 $-1$；故旋转置换 $\pm h_1,\pm h_2,\pm h_3$。令 $V$ 为函数 $v^{\mathsf T}Av/N(v)+\sum_kc_kh_k(v)$（$A$ 实对称）的空间，$V_0\subset V$ 为其中标架和为 $0$，即 $\operatorname{Tr}A=0$ 的子空间。两者在旋转下都不变。在第 $1$ 类射线上，本原范数是奇数，故各 $h_k$ 都为零。

**第一步：一条有限恒等式。** 设 $S_0$ 为本原范数是 $1,2,9,18$ 或 $50$ 的 $69$ 条射线的集合。每个和为 $0$ 的标架函数，不论是否非负，在 $S_0$ 上恰与 $V_0$ 的一个元素相同。设 $W$ 为全部和为 $0$ 的标架函数在 $S_0$ 上的限制所成的空间。它包含 $V_0|_{S_0}$，后者的维数是 $8=\dim V_0$；立方体的 $24$ 个旋转组成的群 $O$ 作用在 $W/V_0|_{S_0}$ 上。若此商空间不为零，它就含有 $O$ 的五个不可约表示之一；符号表示有被子群 $A_4$ 固定的非零向量，旋转矩阵表示乘以符号后有被保持一条体对角线的旋转群 $S_3$ 固定的非零向量，其余三个都有被绕坐标轴的旋转群 $C_4$ 固定的非零向量。所以对这三个子群之一 $G$，会有一个在 $G$ 下不变的标架函数，它在 $S_0$ 上的限制不属于 $V_0|_{S_0}$。线性关系排除了这一点。$G$ 不变的标架函数在一个标架上的和，是它在各 $G$ 轨道上的值的线性式；计算给出若干标架的有理线性组合，其中 $S_0$ 以外的轨道全部消去：对 $C_4$ 有 $19$ 条关系，由 $4504$ 个带权标架组成；对 $S_3$ 有 $13$ 条，由 $1912$ 个组成；对 $A_4$ 有 $8$ 条，由 $464$ 个组成。所有标架都由本原范数不超过 $3150$ 的射线构成。$S_0$ 的轨道数依次是 $20$、$15$、$8$，各组关系线性无关，$V_0|_{S_0}$ 的 $G$ 不变部分的维数依次是 $1$、$2$、$0$。由 $19+1=20$、$13+2=15$、$8+0=8$，再没有别的不变函数的余地。同样的精确算术表明，$S_0$ 与它在旋转 $1+\mathbf i+\mathbf j$ 下的像有 $33$ 条公共射线，$V_0$ 在其上的维数仍是 $8$。

**第二步：全部整方向。** 设 $f$ 为和为 $s$ 的标架函数。恰有一个实对称的 $Q$，$\operatorname{Tr}Q=s$，使一切 $y\in U_1$ 满足 $f(y)=Q(y):=y^{\mathsf T}Qy$；并有唯一的 $c_1,c_2,c_3$，使一切 $y\in U_2$ 满足 $f(y)=Q(y)/2+\sum_kc_kh_k(y)$。

(a) 对 $f\circ g-s/3$ 用第一步，可知对每个旋转 $g$，恰有一个标架和为 $s$ 的 $v_g\in V$ 在 $S_0$ 上与 $f\circ g$ 相同。对一切 $g$ 都满足 $v_{gb}=v_g\circ b$ 的旋转 $b$ 构成群。它含有保持 $S_0$ 的 $O$。它也含有 $b=1+\mathbf i+\mathbf j$，因为 $v_{gb}\circ b^{-1}$ 与 $v_g$ 在 $S_0\cap bS_0$ 上都等于 $f\circ g$，而 $V_0$ 的元素由这里的值决定。这些元素生成 $\Lambda=\mathrm{SO}_3(\mathbb{Z}[1/3])$：$\mathbb{Q}_3^3$ 中的幺模格是一棵树的顶点，每个顶点有四个邻点，$O$ 是 $\mathbb{Z}_3^3$ 在 $\Lambda$ 中的稳定子，传递地置换它的邻点（对应四条体对角线），而 $b$ 把 $\mathbb{Z}_3^3$ 移到一个邻点。故在 $\Lambda S_0$ 上 $f=v_1$。设 $y\in\mathbb{Z}[1/3]^3$，$N(y)=d$。由 $\mathbb{Q}_3$ 上的维特定理，$y$ 落在 $\mathbb{Q}_3^3$ 的某个幺模格中；$\Lambda$ 在树上传递，故 $y\in g\mathbb{Z}^3$，$g\in\Lambda$。于是 $g^{-1}y$ 是范数为 $1$ 或 $2$ 的整向量，$y\in\Lambda S_0$。这对 $y\in\mathbb{Z}[1/3]^3$ 证明了结论。

(b) 设素数 $\ell\equiv1\pmod4$，$\ell=p^2+q^2$，$\gamma=p+q\mathbf i$，它是固定 $e_1$ 的旋转。对 $f\circ g$ 与 $f\circ g\gamma$ 用 (a)，所得的二次型记作 $Q_g,Q_{g\gamma}$。对 $\theta\in\Lambda\cap\gamma\Lambda\gamma^{-1}$，向量 $\theta e_1=\gamma(\gamma^{-1}\theta\gamma)e_1$ 既属于 $\Lambda e_1$，也属于 $\gamma\Lambda e_1$，故 $Q_g$ 与 $Q_{g\gamma}\circ\gamma^{-1}$ 在其上相同。群 $\Lambda\cap\gamma\Lambda\gamma^{-1}$ 在 $\Lambda$ 中指数有限，因而在 $\mathrm{SO}_3(\mathbb{R})$ 中稠密（见节末关于实方向的说明），所以 $Q_{g\gamma}=Q_g\circ\gamma$。由强逼近，$\Lambda$ 传递地置换 $\mathbb{Z}_\ell^3$ 的 $\ell+1$ 个邻点，而 $\gamma$ 把 $\mathbb{Z}_\ell^3$ 移到其中之一。所以 $\Lambda$ 与这些 $\gamma$ 生成 $\mathrm{SO}_3(R_1)$，对此群的每个 $b$ 都有 $Q_{gb}=Q_g\circ b$。同 (a)，每个 $y\in U_1$ 都形如 $by'$，$b\in\mathrm{SO}_3(R_1)$，$y'\in\mathbb{Z}[1/3]^3$，故 $f(y)=Q_b(y')=Q_1(y)$。对 $U_2$，使用素数 $\ell\equiv1\pmod8$，$\ell=p^2+2q^2$，以及固定 $e_1+e_2$ 的 $\gamma=p+q(\mathbf i+\mathbf j)$。此时 $v_g$ 与 $v_{g\gamma}\circ\gamma^{-1}$ 在向量 $\theta(e_1+e_2)$ 上相同。由强逼近，来自 $H^1$ 的 $\theta$ 在 $H^1(\mathbb{R})$ 与 $H^1(\mathbb{Q}_2)$ 的像之积中稠密，而 $H^1(\mathbb{Q}_2)$ 含有循环置换坐标的 $(1+\mathbf i+\mathbf j+\mathbf k)/2$。所以对每个 $k$ 和某个适当的符号，第 $k$ 个坐标为偶数、$h_k$ 取此符号的那些 $\theta(e_1+e_2)$ 方向稠密。在它们上面，两个函数之差是一个二次型加一个常数；故此二次型在单位球面上为常数，又因迹为 $0$ 而为零，于是那个常数也为零。所以 $v_{g\gamma}=v_g\circ\gamma$，结论同前得出。

(c) 设 $u\ne0$ 为有理向量，$u^\perp\cap U_d\ne\varnothing$。则 $u^\perp\cap U_d$ 的方向在 $u^\perp$ 的方向圆周上稠密；更确切地说，有一个绕 $u$ 的无限阶旋转 $\rho$ 把 $u^\perp\cap U_d$ 映到自身。取 $u$ 本原，$m=N(u)$，素数 $\ell\equiv1\pmod{8m}$；则 $-m$ 模 $\ell$ 是平方。$\mathbb{Z}[\sqrt{-m}]$ 的类群有限，故此环含有 $N(\alpha)=\ell^s$（$s\ge1$）的 $\alpha$，它生成 $\ell$ 上方两个素理想之一的幂。在 $u^\perp$ 上，映射 $x\mapsto u\times x$ 的平方是 $-m$，且保持 $u^\perp\cap R_d^3$；所以 $u^\perp$ 是 $\mathbb{Q}(\sqrt{-m})$ 上的一维空间，乘以 $\alpha/\bar\alpha=\alpha^2/\ell^s$ 是保持 $u^\perp\cap R_d^3$ 的旋转 $\rho$。因 $\alpha/\bar\alpha$ 在 $\ell$ 处不是单位，$\rho$ 的阶无限。

**第三步：位置。** 位置 $\sigma$ 指格 $gR_1^3$，$g$ 为旋转。对 $f\circ g$ 用第二步，得到迹为 $s$ 的二次型 $Q_\sigma$，在 $\sigma$ 的单位向量上 $f=Q_\sigma$；它只依赖 $\sigma$，因为 $\sigma$ 的单位向量在球面上稠密。由维特定理，每个有理单位向量都属于某个 $g\mathbb{Z}^3$（$g$ 为旋转），因而属于某个位置；同样，每个满足 $N(y)=2$ 的有理向量 $y$ 都是 $gy'$，$y'\in\mathbb{Z}^3$，$N(y')=2$。位置在素数 $2$ 处的完备化总是 $\mathbb{Z}_2^3$。从这里起 $f\ge0$，$s=1$，$f(\psi)=1$，故在 $\psi^\perp$ 上 $f=0$。下文反复使用两个推论。若 $x,x'$ 是过 $\psi$ 的平面内两条正交的射线，标架 $(\psi\times x,x,x')$ 给出 $f(x)+f(x')=1$。若 $y$ 属第 $1$ 类或第 $2$ 类且与 $x$ 正交，标架 $(y,x,y\times x)$ 给出 $f(y\times x)=1-f(y)-f(x)$；从 $x$ 换到 $y\times x$ 称为用 $y$ 翻转 $x$。

**第四步：$Q_\sigma$ 的形式。** 要证 $Q_\sigma=\lambda_\sigma I+(1-3\lambda_\sigma)P_\psi$，其中 $P_\psi$ 是到 $\psi$ 的正交投影，$0\le\lambda_\sigma\le1/3$。在射线上把 $x^{\mathsf T}Q_\sigma x/N(x)$ 记作 $Q_\sigma(x)$，令 $e=f-Q_\sigma$，它是和为 $0$ 的标架函数，在 $\sigma$ 的单位向量上为零。所以用这样的向量翻转会使 $e$ 变号。设 $y$ 是 $\sigma$ 中不与 $\psi$ 平行的单位向量，$t=\psi\times y$；则 $f(t)=0$，$e(t)=-Q_\sigma(t)$。用 $\sigma$ 在 $t^\perp$ 中的一个单位向量 $y'$ 翻转 $t$（这种向量存在，如 $y$），再用 $\sigma$ 在 $t'^\perp$ 中的一个单位向量 $y''$ 翻转所得的 $t'$（这种向量存在，如 $y'$）。对最后的射线 $t''$ 有 $e(t'')=-Q_\sigma(t)$，故 $0\le f(t'')=Q_\sigma(t'')-Q_\sigma(t)$。由第二步 (c)，$t'$ 在圆周 $t^\perp$ 上稠密，而对给定的 $t'$，$t''$ 在圆周 $t'^\perp$ 上稠密，所以这些 $t''$ 在球面上稠密。于是对每个实单位向量 $u$ 有 $Q_\sigma(u)\ge Q_\sigma(t)$。这些 $t$ 在 $\psi^\perp$ 中稠密，故 $Q_\sigma$ 在整个 $\psi^\perp$ 上取最小值，即最小本征值 $\lambda_\sigma$。所以 $\psi^\perp$ 由本征向量组成，又因迹为 $1$，就得到所说的形式；$Q_\sigma=f\ge0$ 在一个稠密集上成立，故 $\lambda_\sigma\ge0$，而 $\lambda_\sigma$ 是最小本征值，故 $\lambda_\sigma\le1/3$。特别地，对每条射线 $z\in\psi^\perp$ 有 $e(z)=-\lambda_\sigma$。

**第五步：$\lambda_\sigma$ 与 $\sigma$ 无关。** 两个位置除有限个素数外完备化相同，而且只能在素数 $p\equiv3\pmod4$（$p\ne3$）处不同。在有限个这样的素数处任意指定幺模格，都有位置与之对应，因为秩为 $3$ 的正定幺模整格都同构于 $\mathbb{Z}^3$。所以任意两个位置可用一串位置相连，相邻两个只在一个素数 $p$ 处不同，且在该处的完备化 $L,L'$ 是树上的邻点。对这样的一对 $\sigma,\sigma'$ 证明 $\lambda_\sigma\le\lambda_{\sigma'}$，交换两者即得相等。以 $f\circ g$ 代 $f$，可设 $\sigma=R_1^3$，并把 $\psi$ 取成在 $p$ 处本原；记 $n=N(\psi)$。邻点 $L'$ 对应 $\mathbb{F}_p^3$ 中一条满足 $\xi\cdot\xi=0$ 的直线 $\langle\xi\rangle$。注意 $p\ge7$。

(a) *指定单位向量。* 设 $u\in\mathbb{Q}^3$ 在 $p$ 处本原，$p\nmid m=N(u)$，$u^\perp\cap U_1$ 含有向量 $y$，$K=\mathbb{Q}(\sqrt{-m})$。则 $u^\perp\cap U_1$ 模 $p$ 取遍 $u^\perp$ 的单位向量，且各自的方向在圆周上稠密。$u^\perp$ 模 $p$ 的两个单位向量相差 $K$ 的整数环模 $p$ 中一个范数为 $1$ 的因子，由希尔伯特定理 90，这样的因子都是 $\alpha/\bar\alpha$。由射线类域的 Chebotarev 定理，可取 $\alpha$ 为 $K$ 的整数，它生成一个一次素理想，模 $p$ 取指定的剩余，并且模 $4$、模 $u$ 所在射线的本原整向量之范数的其他各奇素因子的高次幂都同余于 $1$。它的范数是 $\equiv1\pmod4$ 的素数，所以 $\alpha/\bar\alpha$ 保持 $u^\perp$ 中在 $R_1$ 未添倒数的各素数处为整的向量：设 $u_0$ 为该射线的本原整向量，在 $q\nmid N(u_0)$ 的奇素数 $q$ 处，算子 $u_0\times$ 生成极大序；在其他奇素数处，$\alpha$ 是 $u_0\times$ 所生成的序的单位；在 $2$ 处，每个旋转都保持 $\mathbb{Z}_2^3$。故 $\alpha y/\bar\alpha\in U_1$。再复合 $\rho^r$ 的幂即得稠密性，其中 $\rho$ 是第二步 (c) 的旋转，$r$ 取得使 $\rho^r$ 模 $p$ 平凡。

还要指定 $y_1\in U_1$ 本身。由避开素数 $5$（$H$ 在该处分裂）的强逼近，$H^1(\mathbb{Q})$ 中有在 $3,5$ 以外的素数处都为整的元素，同时逼近 $H^1(\mathbb{R})$、$H^1(\mathbb{Q}_3)$、$H^1(\mathbb{Q}_p)$ 中给定的元素。把它们作用于 $e_1$。$H^1(\mathbb{R})$ 在实单位向量上传递。模 $p$，$H^1$ 的像在单位向量上传递，因为 $\mathrm{SO}_3(\mathbb{F}_p)$ 如此，而绕一个固定单位向量的旋转取到两种旋量范数。又因 $H^1(\mathbb{Q}_3)$ 非紧且作用不可约，$\psi\cdot y_1$ 的分母可含 $3$ 的任意高次幂。所以可以同时指定 $y_1$ 模 $p$ 的值、近似指定它的实方向，并使 $-m$ 在 $\mathbb{Q}_3$ 中是平方，其中 $m=n-(\psi\cdot y_1)^2$；这是因为 $-m=(\psi\cdot y_1)^2\bigl(1-n/(\psi\cdot y_1)^2\bigr)$。

(b) *一条合适的射线。* 对这样的 $y_1$ 令 $t=\psi\times y_1$，则 $N(t)=m$。要找一个由 $t$ 经 $U_1$ 的元素翻转奇数次得到的向量 $u$，满足 $u\cdot\xi\equiv0$、$N(u)\not\equiv0\pmod p$，并且 $\kappa=(u\cdot\psi)^2/(N(u)n)<2/3$。用单位向量翻转不改变范数，故 $N(u)=m$。

*若 $\xi$ 模 $p$ 不与 $\psi$ 平行*，翻转一次即可。用 $y_1$ 翻转 $t$，得 $u=y_1\times(\psi\times y_1)=\psi-ay_1$，$a=\psi\cdot y_1$，$\kappa=1-a^2/n$，故实条件是 $a^2>n/3$。若 $\psi\cdot\xi\equiv0$，则 $p\nmid n$，因为平面 $\xi^\perp$ 模 $p$ 中范数为 $0$ 的向量只有 $\xi$ 的倍数；令 $y_1$ 模 $p$ 为与 $\psi$ 正交的单位向量，则 $u\equiv\psi$。若 $\psi\cdot\xi\not\equiv0$，取模 $p$ 的基 $\xi,\xi',\eta$，使 $\xi'\cdot\xi'=0$，$\xi\cdot\xi'=1$，$\eta\perp\xi,\xi'$，$N(\eta)=-1$，写 $\psi=a_1\xi+a_2\xi'+a_3\eta$，$y_1=x_1\xi+x_2\xi'+x_3\eta$。这里 $a_2=\psi\cdot\xi\ne0$，$n\equiv2a_1a_2-a_3^2$。条件 $u\cdot\xi=0$ 即 $a_2=ax_2$；故 $x_2\ne0$，再用 $N(y_1)=1$，即 $2x_1x_2=1+x_3^2$，它化为

$$
a_1x_2^2-a_3x_2x_3+\tfrac12a_2x_3^2=\tfrac12a_2 .
$$

反之，每个 $x_2\ne0$ 的解 $(x_2,x_3)$ 都给出一个单位向量 $y_1$，而 $m\ne0$ 即 $(a_2/x_2)^2\ne n$。左边的判别式是 $a_3^2-2a_1a_2\equiv-n$。若 $n$ 模 $p$ 不是平方，则 $-n$ 是非零平方，此圆锥曲线有 $p-1$ 个点，其中 $x_2=0$ 的至多 $2$ 个，最后一个条件自动成立。若 $n$ 是非零平方，它有 $p+1$ 个点，$x_2=0$ 的至多 $2$ 个，$(a_2/x_2)^2=n$ 的至多 $4$ 个。因 $p\ge7$，总有点剩下。若 $p\mid n$，左边是 $\frac{a_2}2\bigl(x_3-\frac{a_3}{a_2}x_2\bigr)^2$，故对每个 $x_2\ne0$ 都有解，且 $m\equiv-(a_2/x_2)^2\ne0$。

*若 $\xi$ 模 $p$ 与 $\psi$ 平行*，则 $p\mid n$，翻转三次即可。取 $y_1$ 使 $a=\psi\cdot y_1\not\equiv0$；则 $m\equiv-a^2\not\equiv0$。用 $y_1$ 翻转 $t$，得 $t'=y_1\times t$。平面 $t'^\perp$ 由 $y_1$ 与 $t$ 张成。由 (a)，有 $y_2\in U_1\cap t'^\perp$，$y_2\equiv\gamma y_1+\delta t$，$\gamma^2+m\delta^2\equiv1$，$\delta\not\equiv0$，因为这条圆锥曲线有 $p-1$ 个点，其中 $\delta=0$ 的只有两个。用 $y_2$ 翻转 $t'$，得 $w=y_2\times t'\equiv\delta my_1-\gamma t$，且 $w\cdot\xi\not\equiv0$，因为 $t\cdot\psi=0$ 而 $y_1\cdot\psi\not\equiv0$。模 $p$ 有 $N(w\times\xi)=-(w\cdot\xi)^2$，而 $w\times(w\times\xi)$ 的范数是 $-N(w)(w\cdot\xi)^2\equiv a^2(w\cdot\xi)^2$，为非零平方。所以 $w\times(w\times\xi)$ 的某个倍数是 $w^\perp$ 模 $p$ 的单位向量，由 (a) 可用 $y_3\in U_1\cap w^\perp$ 表示。于是 $u=y_3\times w$ 模 $p$ 与 $w\times\xi$ 平行，故 $u\cdot\xi\equiv0$，$N(u)=m\not\equiv0$；并且可选 $y_3$ 使 $u$ 任意靠近实直线 $w^\perp\cap\psi^\perp$，从而 $\kappa<2/3$。

(c) *换位置。* 平面 $u^\perp$ 模 $p$ 非退化且含 $\xi$，故 $-m$ 模 $p$ 是非零平方。于是 $p=\mathfrak p\bar{\mathfrak p}$ 在 $K=\mathbb{Q}(\sqrt{-m})$ 中分裂，由 $y_1$ 的取法，$3=\mathfrak q\bar{\mathfrak q}$ 也分裂；又 $\sqrt{-1}\notin K$，否则 $m$ 是平方数，$-1$ 就会是模 $p$ 的平方。设 $c$ 为 $u$ 所在射线的本原整向量 $u_0$ 的范数中除 $2,3,p$ 外各素因子的高次幂之积，考虑导子为 $c$ 的环类群。由 Chebotarev 定理，范数 $\equiv1\pmod4$ 的一次素理想所在的类构成指数至多为 $2$ 的子群。若指数为 $2$，相应的二次扩张就是 $K(\sqrt{-1})$，而 $\mathfrak q$ 的范数是 $3$，在 $K(\sqrt{-1})$ 中惯性，故 $\mathfrak q$ 不在此子群中。所以无论哪种情形，都有 $\alpha\in K$，其除子是 $\mathfrak p$ 加上 $3$ 上方的素理想和范数 $\equiv1\pmod4$ 的一次素理想，并且在整除 $c$ 的每个素数处，$\alpha$ 是 $u_0\times$ 所生成的序的单位。设 $\beta$ 为绕 $u$ 的旋转，在 $u^\perp$ 上乘以 $\alpha/\bar\alpha$。在 $p$ 处，它把 $u^\perp$ 中两条范数为零的直线之一乘以 $p$，另一条乘以 $p^{-1}$（至多差单位），故把 $L$ 变为一个邻点；适当选择 $\mathfrak p$ 或 $\bar{\mathfrak p}$，这个邻点就是 $L'$。在 $R_1$ 未添倒数的其余各素数处，它同 (a) 一样保持 $u^\perp$ 的整向量。最后一次翻转所用的 $y\in U_1$ 在 $u^\perp$ 中，故 $\beta y$ 是 $u^\perp$ 中属于 $\sigma'$ 的单位向量。

(d) *不等式。* 令 $e=f-Q_\sigma$。由第四步，$e(t)=-\lambda_\sigma$，每次翻转使 $e$ 变号；故 $e(u)=\lambda_\sigma$，$f(u)=2\lambda_\sigma+(1-3\lambda_\sigma)\kappa$。第四步对 $\sigma'$ 同样成立。因 $u^\perp$ 含有 $\sigma'$ 的单位向量，由第二步 (c)，$\sigma'$ 的单位向量 $y'$ 在圆周 $u^\perp$ 上稠密；取它们使 $y'\times u$ 趋于 $\psi^\perp$。用 $y'$ 翻转 $u$ 使 $f-Q_{\sigma'}$ 变号，所以 $f(y'\times u)$ 的值趋于

$$
\lambda_{\sigma'}-\bigl(f(u)-Q_{\sigma'}(u)\bigr)=(\lambda_{\sigma'}-\lambda_\sigma)(2-3\kappa) .
$$

这些值非负，而 $2-3\kappa>0$，故 $\lambda_\sigma\le\lambda_{\sigma'}$。

以下 $\lambda$ 表示这个共同的值，$Q=\lambda I+(1-3\lambda)P_\psi$，$e=f-Q$。在第 $1$ 类的每条射线上 $e=0$，在每条射线 $z\in\psi^\perp$ 上 $e(z)=-\lambda$。过 $\psi$ 的平面内两条正交的射线 $x,x'$ 满足 $e(x)+e(x')=\lambda$，因为 $e(\psi\times x)=-\lambda$。

**第六步：范数模 $8$ 余 $3$ 的情形。** 设 $\psi$ 为本原整向量，$n=N(\psi)\equiv3\pmod8$；其坐标全为奇数。此时第 $2$ 类的每条射线上 $e=0$。由第三步，这样的射线含有向量 $gy'$，$y'\in U_2$；$\psi$ 的这一性质在旋转下不变，故以 $f\circ g$ 代 $f$ 后，只须证明第二步的系数 $c_k$ 都为零。在 $U_2$ 上 $e=\sum_kc_kh_k$。若 $y\in\mathbb{Z}_2^3$，$N(y)=2$，则它有两个坐标为奇数，第三个（在位置 $k$）被 $4$ 整除。若 $y$ 还与一个坐标都是奇数的 $2$ 进向量 $r$ 正交，则 $r_iy_i+r_jy_j\equiv0\pmod4$，故 $h_k(y)\equiv-r_ir_j\pmod4$；把此符号记作 $\pi_k(r)$，并令 $s_k=\pi_k(\psi)$。

设 $x\in U_2$ 的偶数坐标在位置 $k$，令 $b=\psi\cdot x$，它是 $2$ 进偶整数，再令 $x'=\psi-\frac b2x$，它与 $x$ 正交，且在 $\psi$ 与 $x$ 的平面内。于是 $e(x)=c_kh_k(x)$，$e(x')=\lambda-c_kh_k(x)$。用 $y\in U_2\cap x'^\perp$（此集合含 $x$）翻转 $x'$，设 $y$ 的偶数坐标在位置 $i$。所得射线的 $e$ 值是 $-\lambda+c_kh_k(x)-c_ih_i(y)$。当 $y$ 的实方向趋于 $x$ 的方向时，所得射线趋于 $\psi\times x\in\psi^\perp$，在那里 $Q$ 趋于 $\lambda$；由 $f=Q+e\ge0$，

$$
c_ih_i(y)\le c_kh_k(x)
$$

对方向任意靠近 $x$ 的 $y\in U_2\cap x'^\perp$ 所出现的每一组 $i$ 与 $h_i(y)$ 成立。为找到这样的 $y$，把 $x$ 绕 $x'$ 旋转 $\alpha/\bar\alpha$，$\alpha\in\mathbb{Q}(\sqrt{-N(x')})$。同第五步 (a)，若 $\alpha$ 的除子由 $2$ 上方的素理想与范数 $\equiv1\pmod8$ 的一次素理想组成，且在 $x'$ 所在射线的本原向量之范数的奇素因子处 $\alpha$ 接近 $1$，则旋转后的向量仍在 $U_2$ 中。由射线类域的 Chebotarev 定理，这样的 $\alpha$ 还可取得接近 $\mathbb{Q}_2(\sqrt{-N(x')})$ 中给定的非零元 $\alpha_2$，只要 $N(\alpha_2)$ 是 $2$ 的幂乘以 $\equiv1\pmod8$ 的数。设 $\rho$ 为第二步 (c) 中取 $u=x'$ 所得的旋转，$\rho^r$ 在 $2$ 处接近 $1$；再复合 $\rho^r$ 的某个幂，就使实方向靠近 $x$ 的方向，而不改变偶数坐标的位置和 $h$ 的值。

若 $4\mid b$，则 $x'$ 的坐标都是奇数，$N(x')=n-\frac{b^2}2\equiv3\pmod8$，故 $\mathbb{Q}_2(\sqrt{-N(x')})$ 含三次本原单位根 $\omega$。取 $\alpha_2=\omega$；则 $\alpha_2/\bar\alpha_2=\omega^2$ 是三阶旋转，它循环置换三个位置，因为模 $2$ 约化的核没有三阶元。所以 $y$ 的偶数坐标可在任一位置 $i$，且 $h_i(y)=\pi_i(x')$。若 $b\equiv2\pmod4$，则 $x'$ 在位置 $k$ 的坐标是奇数，另两个是偶数，$N(x')\equiv1\pmod8$，$\mathbb{Q}_2(\sqrt{-N(x')})$ 含 $-1$ 的平方根 $\iota$。取 $\alpha_2=1+\iota$，$N(\alpha_2)=2$；则 $\alpha_2/\bar\alpha_2=\iota$ 是直角旋转。与 $x'$ 正交的向量第 $k$ 个坐标是偶数，故旋转后的 $y$ 位置仍是 $k$；它与 $x$ 正交，故 $h_k(y)=-h_k(x)$。

- 若 $b\equiv2\pmod4$，则 $\psi_ix_i\equiv\psi_jx_j\pmod4$，故 $h_k(x)=-s_k$；而 $h_k(y)$ 两种符号都取到。所以 $\lvert c_k\rvert\le-c_ks_k$，从而 $c_ks_k\le0$。
- 若 $8\mid b$，则 $h_k(x)=s_k$，$x'\equiv\psi\pmod4$，故对一切 $i$ 有 $c_is_i\le c_ks_k$。让 $k$ 变动，可见 $c_1s_1,c_2s_2,c_3s_3$ 等于同一个数 $C$，且 $C\le0$。
- 若 $b\equiv4\pmod8$，则 $h_k(x)=s_k$，$x'\equiv\psi-2x\pmod4$，故 $i\ne k$ 时 $\pi_i(x')=-s_i$；于是 $-C\le C$。

所以 $C=0$，各 $c_k$ 都为零。还须说明对每个 $k$ 三种情形都会出现。考虑 $x_i=1$、$x_j=\pm1$、$x_k=0$ 的向量 $x$，此时 $b=\psi_i\pm\psi_j$。两个 $b$ 值相差 $2\psi_j$，故一个 $\equiv2\pmod4$，另一个（记作 $b_0$）被 $4$ 整除。取给出 $b_0$ 的那个符号，$x_i=\frac13$、$x_j=\pm\frac13$、$x_k=\frac43$ 的向量也在 $U_2$ 中，它的 $b=\frac13(b_0+4\psi_k)\equiv b_0+4\pmod8$。所以最后这两个向量中，一个满足 $8\mid b$，另一个满足 $b\equiv4\pmod8$。

**第七步：$\lambda=0$。** 设 $\psi$ 为本原整向量，$n=N(\psi)$。$n\equiv3\pmod8$ 时取 $d=2$，否则取 $d=1$；由第六步或第五步，第 $d$ 类上 $e=0$。用第 $d$ 类射线翻转使 $e$ 变号。设 $x\in\mathcal N_d$。平面 $x^\perp$ 含第 $d$ 类射线，在适当的位置上用第二步 (c)，可知它们在其中稠密；所以把 $x$ 翻转一次，得到任意靠近 $\psi^\perp$ 而 $e$ 值为 $-e(x)$ 的射线，翻转两次，得到这样的射线而 $e$ 值为 $e(x)$。在 $\psi^\perp$ 附近 $Q$ 接近 $\lambda$，而 $f\ge0$，故 $\lvert e(x)\rvert\le\lambda$。若 $\psi\in\mathcal N_d$，对 $x=\psi$ 用此式：$e(\psi)=1-(1-2\lambda)=2\lambda$，故 $\lambda=0$。

再设 $\psi\notin\mathcal N_d$。取有理向量 $y$，$N(y)=d$，令 $a=\psi\cdot y$，$z=\psi\times y$，$m=N(z)=dn-a^2$。因 $\psi\notin\mathcal N_d$，$y$ 不与 $\psi$ 平行，故 $m>0$；因 $z\perp y$，$z\in\mathcal N_d$；又 $a\ne0$，因为 $a=0$ 会给出 $dn=m$；并且 $e(z)=-\lambda$。设有理数 $\gamma,\delta$ 满足 $\gamma^2+\frac md\delta^2=1$。用 $y$ 翻转 $z$，所得的 $y\times z$ 与 $y'=\gamma y+\delta z$ 正交，$N(y')=d$。再用 $y'$ 翻转，得到 $w=\delta my-d\gamma z$，$e(w)=-\lambda$。这里 $N(w)=d^2m$，$\psi\cdot w=\delta ma$，故

$$
N(\psi\times w)=nN(w)-(\psi\cdot w)^2=d^2mn-dm(1-\gamma^2)a^2=dm(m+a^2\gamma^2) .
$$

假设 $m+a^2\gamma^2=X^2+dY^2$，$X,Y$ 有理。则 $w$、$\psi\times w$ 与 $w'=w\times(\psi\times w)$ 都在 $\mathcal N_d$ 中，因为 $N(w')=N(w)N(\psi\times w)$。射线 $w,w'$ 正交，且在过 $\psi$ 的一张平面内，故 $e(w')=\lambda-e(w)=2\lambda$。但 $\lvert e(w')\rvert\le\lambda$，所以 $\lambda=0$。

剩下的是找出 $\gamma$。令 $\mu=m/d$，$\gamma=(1-\mu\tau^2)/(1+\mu\tau^2)$，$\delta=2\tau/(1+\mu\tau^2)$，$\tau$ 有理。把 $m+a^2\gamma^2$ 乘以平方数 $(1+\mu\tau^2)^2$，并用 $m+a^2=dn$，所需的是下列曲面上 $\tau$ 有限的一个有理点：

$$
X^2+dY^2=F(\tau),\qquad F(\tau)=m(1+\mu\tau^2)^2+a^2(1-\mu\tau^2)^2=dn+2\mu(m-a^2)\tau^2+dn\mu^2\tau^4 .
$$

多项式 $F$ 不可约。它的根是四个数 $\pm(a\pm\sqrt{-m})/\sqrt{nm}$，而 $-m$、$-n$、$nm$ 都不是平方数；最后一个是因为 $m$ 形如 $x^2+dy^2$ 而 $n$ 不是。所以 $\mathbb{Q}(\sqrt{-m},\sqrt{nm})$ 的次数是 $4$，又因 $a\ne0$，它的四个自同构给出四个不同的根。$F$ 为四次不可约多项式时，曲面 $X^2+dY^2=F(\tau)$ 满足哈塞原理：它的光滑射影模型只要在 $\mathbb{R}$ 和每个 $\mathbb{Q}_p$ 上有点，就有有理点（J.-L. Colliot-Thélène、J.-J. Sansuc、P. Swinnerton-Dyer，*J. Reine Angew. Math.* 374, 72–168, 1987；此形式的陈述引自 J. Berg，arXiv:1710.07969，2017，定理 5.1；`文献结果，未在本书形式化`）。模型的有理点不会在 $\tau=\infty$ 之上，那里的纤维是圆锥曲线 $X^2+dY^2=dn\mu^2Z^2$，因 $n$ 不是 $x^2+dy^2$ 的形式而没有有理点；也不会在 $F$ 的根之上，因为这些根是无理数；而在有限的有理 $\tau$ 处，圆锥曲线 $X^2+dY^2=F(\tau)Z^2$ 没有 $Z=0$ 的有理点。所以只须对 $\mathbb{Q}$ 的每个完备化，在其中找一个 $\tau$，使 $F(\tau)$ 形如 $X^2+dY^2$。

- 在 $\mathbb{R}$ 上，因 $F>0$ 而成立。
- 设 $p$ 为奇素数。若 $-d$ 在 $\mathbb{Q}_p$ 中是平方，每个数都有此形式。否则 $\mathbb{Q}_p(\sqrt{-d})$ 非分歧，有此形式的恰是赋值为偶数的数；特别地，$v_p(m)$ 是偶数。若 $v_p(n)$ 为偶数，取 $\tau=0$，此时 $F=dn$。若 $v_p(n)$ 为奇数，$dn=a^2+m$ 迫使 $v_p(a^2)=v_p(m)=2g<v_p(n)$，且 $m-a^2=2m-dn$ 的赋值为 $2g$。取 $v_p(\tau)=-g$，$F$ 的中间一项赋值为 $2g$，另两项的赋值都是较大的 $v_p(n)$，故 $v_p(F(\tau))=2g$。
- 设 $p=2$，$d=2$。则 $F(0)=2n\equiv6\pmod{16}$，它等于 $6=2^2+2\cdot1^2$ 乘一个 $2$ 进平方。
- 设 $p=2$，$d=1$。若 $n$ 在 $\mathbb{Q}_2$ 中是两平方之和，取 $\tau=0$。否则 $n\equiv6\pmod8$：$n$ 不被 $4$ 整除，三平方之和不会 $\equiv7\pmod8$，$n\equiv3\pmod8$ 的情形已排除，而模 $8$ 余 $1,5$ 的数及其两倍都是两平方之和。此时 $\psi$ 有两个坐标为奇数，本步一开始就把 $y$ 取为 $e_1,e_2,e_3$ 中使 $a$ 为奇数的一个，上文所述对每个 $y$ 都成立；于是 $m=n-a^2\equiv5\pmod8$。取 $\gamma=2$。$(1-\gamma^2)/m=-3/m\equiv1\pmod8$ 是某个 $\delta\in\mathbb{Q}_2$ 的平方，$\tau=\delta/(1+\gamma)$ 就给出这个 $\gamma$；并且 $m+a^2\gamma^2\equiv5+4\equiv1\pmod8$ 在 $\mathbb{Q}_2$ 中是平方。

**第八步：全部射线。** 现在 $Q=P_\psi$，$e=f-P_\psi$ 在第 $1$ 类上为零。取 $d=1$，第七步开头的论证给出在 $\mathcal N_1$ 上 $\lvert e\rvert\le\lambda=0$。设 $r$ 为任一射线。以 $t\in r^\perp$ 与 $X,Y$ 为变量的二次型 $N(t)-X^2-Y^2$ 有四个变量，判别式至多差平方因子等于 $N(r)$；由哈塞—闵可夫斯基定理，它有非平凡的有理零点：在 $\mathbb{R}$ 上它不定；在 $\mathbb{Q}_p$ 上，若 $N(r)$ 是平方，由维特定理 $r^\perp$ 与 $X^2+Y^2$ 等距，若 $N(r)$ 不是平方，判别式如此的四元二次型都有非平凡零点。这样的零点中 $t\ne0$，故 $t\in\mathcal N_1$；有有理点的二次曲面，其有理点在实点中稠密，所以 $\mathcal N_1$ 在 $r^\perp$ 中的射线在 $r^\perp$ 里稠密。对这样的 $t$ 令 $r'=r\times t$。由 $e(t)=0$ 得 $e(r)=-e(r')=Q(r')-f(r')\le Q(r')$。这里 $r'$ 可任意靠近 $r^\perp\cap\psi^\perp$ 的一条射线，在那里 $Q=0$；故 $e(r)\le0$。这对每条射线成立，特别对 $r'$ 成立，所以 $e(r)=-e(r')\ge0$。于是处处 $e=0$，$f=P_\psi$。$\square$

**条件的作用。** 条件 $f(\psi)=1$ 不能去掉，[I.8](#sec-appendix-i-8) 的例子 $(1+h_3)/3$（其中 $h_3$ 是该节属于素数 $q=3$ 的函数）就说明了这一点。例外也不只来自素数 $q\equiv3\pmod4$。对 $0<\lvert c\rvert\le1$ 和本节三个函数 $h_k$ 中的每一个，$f=(1+ch_k)/3$ 是和为 $1$、取值在 $[0,2/3]$ 内的标架函数，却不是 $v^{\mathsf T}\rho v/N(v)$ 的形式：它在第 $1$ 类的射线上都等于 $1/3$，这些射线稠密，而它不是常数。$\mathbb{Q}^3$ 上标架函数的完整分类这里尚不知道（`OPEN`）。一条概率为 $1$ 的射线在 $\mathbb{Q}(i)^3$ 上同样迫使权重取模方形式，见 [I.19](#sec-appendix-i-19)。

所用的已知定理：四元数代数的强逼近定理见 J. Voight, *Quaternion Algebras*, Graduate Texts in Mathematics 288, Springer, 2021，定理 28.5.3；实方向可与有限个素数处的条件同时指定，是它的推论，因为对奇素数 $\ell$，$H^1(\mathbb{Z}[1/\ell])$ 的有限指数子群是无限群，它在紧群 $H^1(\mathbb{R})$ 中的闭包的李代数不为零；以 $H^1(\mathbb{Q})$ 的元素作共轭得到与它可公度的子群，故此李代数在稠密子群 $H^1(\mathbb{Q})$ 下不变，只能是整个李代数，该子群因而在 $H^1(\mathbb{R})$ 中稠密。维特定理、四元 $p$ 进二次型的零点与哈塞—闵可夫斯基定理见 J.-P. Serre, *A Course in Arithmetic*, Graduate Texts in Mathematics 7, Springer, 1973，第四章；射线类域、环类域与 Chebotarev 定理见 J. Neukirch, *Algebraic Number Theory*, Grundlehren der mathematischen Wissenschaften 322, Springer, 1999，第六、七章（`文献结果，未在本书形式化`）。

## I.19 $\mathbb{Q}(i)^3$ 上的同一结论（计算机辅助的证明，依赖 I.18） {#sec-appendix-i-19}

设 $K=\mathbb{Q}(\sqrt{-d})$，$d\ge1$ 无平方因子；$d=1$ 就是 $\mathbb{Q}(i)$。记 $\langle u,v\rangle=\sum_k\bar u_kv_k$，$N(v)=\langle v,v\rangle$，$K^3$ 的标架同 [I.13](#sec-appendix-i-13)，并记 $q(v)=\lvert\langle\psi,v\rangle\rvert^2/(N(v)N(\psi))$。断言：设 $f\ge0$ 是 $K^3$ 的射线上的函数，在每个标架上和为 $1$，且有一条射线 $\psi$ 使 $f(\psi)=1$，则 $f=q$。不假设连续。想法是：$K^3$ 中有许多经过 $\psi$ 的 $\mathbb{Q}^3$ 的副本，在每个副本上都可用 [I.18](#sec-appendix-i-18)；它们不能直接到达每条射线，但每条射线都与足够多可以到达的射线正交。因此证明继承 I.18 中由程序核对、未经形式验证的有限恒等式和关于 Châtelet 曲面的定理。其余论证是 `手工推导`，只用到关于希尔伯特符号 $(a,b)_p$ 与二次型的教科书定理；这里 $p$ 取遍素数与 $\infty$，$\mathbb{Q}_\infty=\mathbb{R}$。令 $n=N(\psi)$；对 $0<q(r)<1$ 的射线 $r$，令 $D(r)=1/q(r)-1$，它是正有理数。

**第一步：经过 $\psi$ 与 $r$ 的 $\mathbb{Q}^3$ 副本。** 称 $r$ 为好的，若 (A) $-D$ 在 $\mathbb{Q}_2$ 中不是平方，且 (B) 对每个 $p\in S$，$dD$ 在 $\mathbb{Q}_p$ 中不是平方；这里 $D=D(r)$，$S$ 是满足 $(-n,-d)_p\ne(-1,-1)_p$ 的素数 $p$ 组成的有限集，只依赖于 $\psi$。若 $r$ 是好的，则 $f(r)=q(r)$。为此把 $r$ 伸缩到 $\langle\psi,r\rangle=1$，设 $u$ 的各坐标是 $\psi\times r$ 相应坐标的复共轭。它与 $\psi$、$r$ 正交，且 $N(u)=nN(r)-1=D$。对 $\gamma\in K^\times$，记 $c=\lvert\gamma\rvert^2$，则 $W=\mathbb{Q}\gamma\psi+\mathbb{Q}\gamma r+\mathbb{Q}u$ 中的内积都是有理数，$\gamma\psi$、$\gamma(r-\psi/n)$、$u$ 是 $W$ 的正交基，模方依次为 $cn$、$cD/n$、$D$。所以 $N$ 在 $W$ 上是二次型 $\langle a,b,ab\rangle$，其中 $a=cn$，$b=cnD$。它的行列式是平方，在 $p$ 处的哈塞不变量为 $(a,b)_p(a,ab)_p(b,ab)_p=(-a,-b)_p(-1,-1)_p$；故它与 $x^2+y^2+z^2$ 等距，当且仅当对所有 $p$ 有 $(-a,-b)_p=(-1,-1)_p$。由 $(-cn,cn)_p=1$ 得 $(-a,-b)_p=(-cn,-D)_p$。于是需要有理数 $c$ 满足

$$
(c,-d)_p=1,\qquad (c,-D)_p=(-n,-D)_p\,(-1,-1)_p\qquad\text{（对所有 }p\text{）；}
$$

由哈塞—闵可夫斯基定理，第一个条件就是说 $c$ 是 $K$ 的范数 $\lvert\gamma\rvert^2$。只要指定的符号仅在有限个 $p$ 处不为 $1$、两族符号各自对所有 $p$ 的乘积为 $1$、并且在每个 $\mathbb{Q}_p$ 中有解，这样的 $c$ 就存在。前两项由乘积公式成立。对第三项，注意该符号是平方类上的非退化配对。若 $-d$、$-D$、$dD$ 在 $\mathbb{Q}_p$ 中都不是平方，两个符号可任意指定；若其中只有 $-d$ 是平方，第二个符号可任意指定。若 $-D$ 是平方，则 $p\ne\infty$，又由 (A) 有 $p\ne2$，所以第二个符号为 $(-1,-1)_p=1$，取 $c=1$ 即可。若 $-D$ 不是平方而 $dD$ 是平方，第二个符号为 $(-n,-d)_p(-1,-1)_p$，在 $p=\infty$ 处为 $1$，在素数处由 (B) 为 $1$，仍取 $c=1$。因此对适当的 $\gamma$，有从 $\mathbb{Q}^3$ 到 $W$ 的等距同构。它把标架变为 $K^3$ 的标架，而 $W$ 含 $\gamma\psi$，它所在的射线上 $f=1$。由 I.18，$f(r)$ 等于有理内积 $\langle\gamma\psi,\gamma r\rangle$ 的平方除以 $N(\gamma\psi)N(\gamma r)$，即 $q(r)$。

**第二步：$v^\perp$ 中的好射线。** 设射线 $v$ 满足 $0<q(v)<1$。取 $v'\ne0$ 在 $\psi$ 与 $v$ 张成的平面内且与 $v$ 正交，取 $w\ne0$ 与 $\psi$、$v$ 都正交。则 $q(w)=0$，$q(v')=1-q(v)$。对 $\eta\in K$ 令 $r_\eta=v'+\eta w$，并令 $s_\eta$ 为与 $v$、$r_\eta$ 都正交的射线。由 $q(r_\eta)=q(v')N(v')/(N(v')+\lvert\eta\rvert^2N(w))$ 得 $D(r_\eta)=D(v')+\kappa\lvert\eta\rvert^2$，其中 $\kappa=N(w)/(q(v')N(v'))>0$。设 $p\in S\cup\{2\}$；对 $\eta\in K\otimes\mathbb{Q}_p$ 也记 $\lvert\eta\rvert^2=\bar\eta\eta$ 与 $D(r_\eta)=D(v')+\kappa\lvert\eta\rvert^2$。把 $\eta$ 换成 $p^{-k}\eta$，不改变 $\lvert\eta\rvert^2\ne0$ 的平方类，而使这个范数在 $p$ 进意义下任意大，这时 $D(r_\eta)$ 与 $\kappa\lvert\eta\rvert^2$ 同平方类。$K\otimes\mathbb{Q}_p$ 的非零范数构成 $\mathbb{Q}_p^\times$ 中指数至多为 $2$ 且包含全部平方的子群，所以 $\kappa\lvert\eta\rvert^2$ 取到的平方类在 $p$ 为奇数时至少有 $2$ 个，在 $p=2$ 时至少有 $4$ 个；条件 (A)、(B) 在奇数 $p$ 处至多排除 $1$ 个，在 $p=2$ 处至多排除 $2$ 个。故有 $\eta_p$ 使 $D(r_{\eta_p})$ 满足 $p$ 处的条件，并且因为平方类是开集，对接近 $\eta_p$ 的一切 $\eta$ 仍然满足。对 $K$ 在 $\mathbb{Q}$ 上的两个坐标用弱逼近，有 $\eta\in K$ 对所有 $p\in S\cup\{2\}$ 接近 $\eta_p$，同时在 $\mathbb{C}$ 中任意接近 $0$。这样的 $r_\eta$ 是好的。**第三步：结论。** 对这样的 $\eta$，由标架 $(v,r_\eta,s_\eta)$、第一步和 $f(s_\eta)\ge0$ 得 $f(v)=1-q(r_\eta)-f(s_\eta)\le1-q(r_\eta)$。令 $\eta$ 在 $\mathbb{C}$ 中趋于 $0$，得 $f(v)\le1-q(v')=q(v)$。若 $q(v)=0$，则 $v$ 与 $\psi$ 同在一个标架中，$f(v)=0$；又 $f(\psi)=1=q(\psi)$。所以在全部射线上 $f\le q$。$f$ 与 $q$ 在每个标架上的和都是 $1$，故 $f=q$。$\square$

**条件的作用。** 取 $d=1$。去掉 $f(\psi)=1$，I.13 中只取 $0,1/3,2/3$ 的例子就是例外；$K^3$ 上标架函数的完整分类这里尚不知道（`OPEN`）。去掉 $f\ge0$，结论对 $\psi=(1,0,0)$ 不成立：给 $q$ 加上该例的函数减去 $1/3$，所加的函数在每个标架上和为 $0$，在 $\psi$ 处为零。$f$ 定义在全部射线上也是必要的：只看含单位向量的射线时，[§38.58](ch38-s58-closed-4096-transformation-monoid-and-data-operation-homoiconicity.md) 中的权重 $(1+2f)/3$（$f$ 为该处给出的函数）非负，在每组标准正交基上和为 $1$，在 $(0,0,1)$ 处为 $1$，却不是模方形式。具有指定希尔伯特符号的有理数的存在性与 $\mathbb{Q}$ 上二次型的分类见 J.-P. Serre, *A Course in Arithmetic*, Graduate Texts in Mathematics 7, Springer, 1973，第三章定理 4 与第四章（`文献结果，未在本书形式化`）。
