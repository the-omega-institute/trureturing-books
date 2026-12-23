# 15.2 相位反冲与 QFT 二进制齿轮 {#sec-qft-phase-gears}

如果说 Grover 搜索靠的是在实平面里一步旋转 $2\theta$，那么量子傅里叶变换（QFT）与相位估计靠的就是在复赤道圆周上拧转不同齿比的**相位齿轮**（见图 15 面板 II）。

::: {.viz src="phase-gears" preset="basis" height="500"}
**一排逐级减半转速的齿轮。** $Q = 8$、只有一格 $x = 5$：时间轴每走一格，三只紫色齿轮分别转 $\frac{1}{2}$、$\frac{1}{4}$、$\frac{1}{8}$ 圈，走到 $5$ 时停在 $\pi$、$\frac{\pi}{2}$、$\frac{5\pi}{4}$；频率 $k = 7$ 用上三只，链上唯一一支青色箭头指向它们的和 $\frac{3\pi}{4}$。谱是平的，每根柱子都是 $\frac{1}{8}$。实际电路的正指数作用见 [@thm-qft-circuit-action]；这里的齿轮动画是这一位序规范的教学演示。
:::

在代数底层，一切离散相位反冲（phase kickback）都源于有限循环群 $\mathbb{Z}_M$（$M \ge 1$）上平移算子与时钟算子的共轭对易律。记 $M$ 次本原单位根 $\omega_M = \exp(2\pi i / M)$，在 $M \times M$ 复矩阵上定义：

- **对角时钟矩阵** $Z = \operatorname{diag}(\omega_M^j)$；
- **循环移位矩阵** $X$，对列向量作用为向下循环移位 $(X\psi)_i = \psi_{i - 1}$；
- **Weyl 位移算子** $D(e, f) = X^e Z^f$（$e, f \in \mathbb{Z}_M$）。

用 $D(a, b)$ 去共轭 $D(c, d)$ 会吐出一枚由辛面积决定的相位反冲因子：

::: {.lemma #lemma-phase-kickback-weyl title="有限 Weyl 位移算子的共轭相位反冲引理" lean="D5/S3/Quantum/Algebra/WeylDisplacementConjugation.displacement_conjugation"}
设 $M \ge 1$。对任意 $a, b, c, d \in \mathbb{Z}_M$，恒有

$$
D(a, b)\,D(c, d)\,D(a, b)^* = \omega_M^{b c - a d}\,D(c, d),
$$

其中指数 $bc - ad$ 先在 $\mathbb{Z}_M$ 中运算再取 $\{0, \dots, M-1\}$ 代表元。
:::

::: proof
$X, Z$ 幺正，故 $D(a, b) D(a, b)^* = I_M$。利用交换关系 $Z^b X^c = \omega_M^{bc} X^c Z^b$ 与 $X^a Z^d = \omega_M^{-ad} Z^d X^a$ 将 $D(c, d)$ 移至最右侧，即收集出净相位 $\omega_M^{bc - ad}$ 并消去 $D(a, b)D(a, b)^*$。完整证明由 Lean 内核检查。
:::


::: {.figure src="ch15-weyl-area"}
**共轭只留下一个相位，由两次位移张成的面积决定。** 取 $M = 8$。左边是 $\mathrm{ZMod}\,8 \times \mathrm{ZMod}\,8$ 的格点，横轴是平移次数 $a$，纵轴是时钟次数 $b$；两支青色箭头 $(a, b) = (2, 1)$ 与 $(c, d) = (1, 3)$ 张出品红的平行四边形，有向面积 $ad - bc = 5$。右边是 $8$ 格的相位钟，琥珀色的指针停在 $\omega_8^{3}$，因为 $bc - ad = -5 \equiv 3 \pmod 8$（[@lemma-phase-kickback-weyl]）。把指数读成有向面积的相反数，只是对 $bc - ad$ 这个行列式的几何读法；指针的位置由 $8 \times 8$ 矩阵直接核对。
:::
在使用 [@lemma-phase-kickback-weyl] 时，请留意三处边界：指数 $bc - ad$ 先在 $\mathbb{Z}_M$ 中运算再取 $\{0, \dots, M-1\}$ 代表元；正号约定对应 $\omega_M = \exp(+2\pi i / M)$、向下移位 $(X\psi)_i = \psi_{i-1}$ 与次序 $X^e Z^f$；该引理仅给出有限 Weyl 共轭相位反冲，实际多比特 QFT 电路的作用与原生门计数由下文两定理单独证明。

把齿轮图变成电路等式，必须同时固定门的次序与二进制标号。这里考察标准递归 QFT 电路：每层先作首位 Hadamard，再作按间距排列的受控相位门与尾部递归，最后作互不相交的位反转 SWAP，并按大端二进制标号（最高有效位在前）对应到整数 $0, \dots, 2^q - 1$。

::: {.theorem #thm-qft-circuit-action title="实际 QFT 电路对任意复向量的精确作用" lean="D5/S3/Quantum/FourierCircuit/Correctness.circuit_action"}
对任意量子比特宽度 $q \in \mathbb{N}$ 与任意复向量 $v \in \mathbb{C}^{2^q}$（在任意附加黑盒解释下），上述递归 QFT 电路的大端执行矩阵 $U$ 满足精确等式（含整体相位，不要求 $v$ 归一化或 $q > 0$）：

$$
(U v)(k) = (\mathcal F_+(v))(k) = \frac{1}{\sqrt{2^q}} \sum_{x=0}^{2^q-1} e^{+2\pi i k x / 2^q}\, v(x) \qquad (0 \le k < 2^q).
$$
:::

::: proof
按宽度归纳计算未作末端交换的电路矩阵元（输出标号带位反转），末端 SWAP 网络恰好消去该反转，所得矩阵元正是正指数傅里叶核乘 $1/\sqrt{2^q}$。完整证明由 Lean 内核检查。
:::

执行与资源计数观察的是同一个具体电路；记 $\delta(g, e) = 1$（若事件 $e$ 为原生门 $g$），否则为 $0$。

::: {.theorem #thm-qft-native-event-count title="同一 QFT 电路的全部原生事件计数" lean="D5/S3/Quantum/FourierCircuit/Primitives/QFT/Source/Resources.qftSource_circuit_event_count"}
对任意宽度 $q \in \mathbb{N}$ 与任意原生事件 $e$，同一 $q$ 比特递归 QFT 电路的原生门出现次数满足

$$
\operatorname{count}(e) = q\,\delta(H, e) + \binom{q}{2}\delta(\operatorname{controlledPhase}, e) + \lfloor q/2\rfloor\,\delta(\operatorname{SWAP}, e).
$$

即恰含 $q$ 个 Hadamard、$\binom{q}{2}$ 个受控相位门与 $\lfloor q/2\rfloor$ 个 SWAP，其余一切事件（含 oracle 事件）计数为零；$q = 0$ 时全为零。
:::

::: proof
每层贡献一个 Hadamard 与前缀受控相位门，按宽度归纳累计出 $q$ 与 $\binom{q}{2}$，末端位反转贡献 $\lfloor q/2\rfloor$ 个 SWAP。完整证明由 Lean 内核检查。
:::

例如 $q = 3$ 时共 $3 + 3 + 1 = 7$ 个理想原生门；$q = 0$ 为零门恒等变换。这些计数不包含输入装载、全部系数读出、离散门集综合或硬件成本；后文三比特张量乘积式用于手算解释这一大端正指数规范。上述递归电路正确性与事件计数移植自 QudeLeap Team 的 [Lean-QuantumAlg](https://github.com/QudeLeap/Lean-QuantumAlg/tree/971dc8be8a153a116b6d7cd748f984d545861b00)（Apache 2.0 许可）。
