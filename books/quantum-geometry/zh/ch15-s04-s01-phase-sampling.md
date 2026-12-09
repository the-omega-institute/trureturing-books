# K.1 实际计数分布与相位采样 {#sec-ch15-s04-s01-phase-sampling}

::: {.corollary #cor-finite-poisson-period title="ZMod m 子群与零化子上的有限泊松求和推论" lean="D5/S3/Fourier/FinitePoisson.finite_poisson_summation"}
设正整数 $m > 0$，$H \le \mathbb{Z}/m\mathbb{Z}$ 为加法子群，$f : \mathbb{Z}/m\mathbb{Z} \to \mathbb{C}$ 为任意复值函数。则 $f$ 在子群 $H$ 上的和恒等于其未归一化离散傅里叶变换 $\widehat{f}$ 在零化子 $H^\perp = \mathrm{annihilator}(H)$ 上的缩放和：

$$
\sum_{h \in H} f(h) = \frac{|H|}{m} \cdot \sum_{k \in H^\perp} \widehat{f}(k).
$$
:::

::: proof
按离散傅里叶变换的定义展开右端并交换对 $k \in H^\perp$ 与 $x \in \mathbb{Z}/m\mathbb{Z}$ 的有限求和，得到 $\sum_{x} f(x)\sum_{k \in H^\perp}\chi_{-k}(x)$。因为取负 $k \mapsto -k$ 是子群 $H^\perp$ 上的双射，[@prop-finite-character-cancellation] 将内层和式化为 $x \in H$ 时的 $|H^\perp|$ 与 $x \notin H$ 时的 $0$。最后两边同乘 $|H|/m$ 并利用有限循环群的基数恒等式 $|H|\cdot|H^\perp|=m$ 消去系数，即得 $\sum_{h \in H} f(h)$。完整证明由 Lean 内核检查。
:::


在 $m = 32$、周期 $r = 8$ 的例子里，位置梳子 $H = \{0, 8, 16, 24\}$ 只有 $4$ 格，零化子 $H^\perp = \{0, 4, 8, \dots, 28\}$ 却有 $8$ 个频率，间距是 $m/r = 4$。

::: {.remark #rem-shor-divisibility-boundary-literature title="有限泊松求和、条件候选与完整 Shor 算法的边界"}
**范围说明。** 在将 [@cor-finite-poisson-period] 与 Shor 大数分解算法对接时，先分清两条边界，再从实际输入推导非整除情形的计数寄存器分布。下面紧随冻结声明给出精确边缘分布；后面的推导解释这些陈述，完整算法的结论仍见 [@rem-grover-qft-shor-literature]。

1. **有限泊松恒等式不等于完整 Shor 算法的成功概率或多项式复杂度定理**：[@cor-finite-poisson-period] 是 $\mathrm{ZMod}\,m$ 上的精确调和分析恒等式，它本身并不包含模幂电路构造、连分数有理逼近恢复定理、欧拉函数互素概率下界或大数分解的多项式门复杂度（其中条件候选成员资格另见 [@thm-shor-nearest-candidate] 与 [@thm-shor-coprime-candidate]；下文将它们与实际边缘分布结合，在 $N^2\le Q$ 下推导单次候选列表包含真阶的事件下界；完整算法边界见 [@rem-grover-qft-shor-literature]）。
2. **整除情形（$r \mid Q$）与一般非整除情形（$r \nmid Q$）的本质区别**：当 $r \mid Q$ 时，完整的周期梳子是 $\mathrm{ZMod}\,Q$ 中子群的陪集，非共振频点按 [@prop-finite-character-cancellation] **精确为零**。当 $r \nmid Q$ 时，截在寄存器边界上的梳子不能这样套用子群恒等式。此时要计算有限几何和；得到某个峰附近的概率下界之后，从频率逼近得到候选仍是另一项数论任务；下面的条件候选定理完成其中的成员资格部分，再与实际相位混合组合，得到候选列表包含真阶的单次事件下界。这不改变条件梳子自身集中性质的文献边界。

:::

::: {.theorem #thm-shor-qpe-probability-mixture title="实际输入的 Shor 计数寄存器边缘分布" lean="D5/S3/Quantum/ShorCountingMarginal.shor_qpe_probability_mixture"}
对每个参数记录 $c$（其模数至少为 $2$、底数为与模数互素的自然数、目标宽度给出包含模数的维数 $D=2^{\mathrm{width}}$，且周期 $r=\operatorname{orderOf}(a:\mathrm{ZMod}\,N)>0$），每个控制宽度 $n\in\mathbb N$，以及每个 $y\in\mathrm{Fin}(2^n)$，都有

$$
\operatorname{normSquared}\!\left(\operatorname{runQPE}\,c.\operatorname{modularOperator}\,n\,c.\operatorname{input}\,y\right)
=\frac{1}{r}\sum_{s\in\mathrm{Fin}\,r}
\operatorname{probability}\!\left(2^n,\frac{s.\operatorname{val}}{r},y\right)。
$$

这里的 $\operatorname{normSquared}$ 对 $D$ 个物理工作坐标的平方模全部求和；输入是记录中坐标 $1$ 的计算基向量，等式给出对整个工作寄存器求和后，指定计数结果的边缘概率。
:::

::: proof
冻结声明把实际基态输入展开为模乘轨道的正交傅里叶本征态，施加受控幂与逆傅里叶变换，再用正交性消去交叉项。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-shor-distribution-normalized title="实际 Shor 计数边缘分布的归一化" lean="D5/S3/Quantum/ShorCountingMarginal.shor_distribution_normalized"}
对每个参数记录 $c$，记 $r=c.\operatorname{period}$，以及每个 $n\in\mathbb N$，都有

$$
\sum_{y\in\mathrm{Fin}(2^n)}
\operatorname{normSquared}\!\left(\operatorname{runQPE}\,c.\operatorname{modularOperator}\,n\,c.\operatorname{input}\,y\right)=1。
$$

这包括边界情形 $n=0$：此时控制寄存器只有 $y=0$ 一个结果。
:::

::: proof
对实际输入的混合式在所有计数结果上求和，使用任意相位核的归一化；周期为正，因而混合权重恰好相消。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-shor-mixture-peak-lower-bound title="实际边缘分布的逐点最近格点下界" lean="D5/S3/Quantum/ShorCountingMarginal.shor_mixture_peak_lower_bound"}
对每个参数记录 $c$，记 $r=c.\operatorname{period}$，以及每个 $n\in\mathbb N$、每个 $s\in\mathrm{Fin}\,r$ 与 $b\in\mathrm{Fin}(2^n)$，假设

$$
\operatorname{Nearest}\!\left(2^n,\frac{s.\operatorname{val}}{r},b\right)。
$$

按定义，这个假设的含义是

$$
\exists z\in\mathbb Z,\ \left|\frac{s.\operatorname{val}}{r}-\frac{b.\operatorname{val}}{2^n}-z\right|\le\frac{1}{2\cdot2^n},
$$

则

$$
\frac{1}{r}\,\frac{4}{\pi^2}
\le
\operatorname{normSquared}\!\left(\operatorname{runQPE}\,c.\operatorname{modularOperator}\,n\,c.\operatorname{input}\,b\right)。
$$

这是所选相位与格点标签的逐点结论；不同相位可能选中同一标签，所以它不是总事件成功概率。
:::

::: proof
任意相位下界给出所选本征相位的 $4/\pi^2$；实际混合中该分量的权重是 $1/r$，其余平方范数均非负。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-qpe-arbitrary-phase-lower-bound title="单个相位的圆周最近格点下界" lean="D5/S3/Quantum/ShorCountingMarginal.qpe_arbitrary_phase_lower_bound"}
对每个满足 $0<N$ 的 $N\in\mathbb N$、每个实相位 $\theta$ 与 $b\in\mathrm{Fin}\,N$，假设

$$
\operatorname{Nearest}(N,\theta,b)。
$$

按定义，这个假设的含义是

$$
\exists z\in\mathbb Z,\ \left|\theta-\frac{b.\operatorname{val}}{N}-z\right|\le\frac{1}{2N},
$$

则

$$
\frac{4}{\pi^2}\le\operatorname{probability}(N,\theta,b)。
$$

整数移位使这个条件是圆周距离，包含 $0/1$ 接缝以及两种中点并列选择。
:::

::: proof
证明把相位按给定整数移位，计算有限几何和，在最近区间使用正弦不等式，再将 $2/\pi$ 的振幅估计平方。完整证明由 Lean 内核检查。
:::

最近格点下界只盯住一根柱子；若要控制一个窗口外所有柱子的总重量，就必须对尾部求和。沿用逆傅里叶规范，记

$$
\begin{aligned}
A_Q(\theta,j)&=\frac1Q\sum_{x=0}^{Q-1}e^{2\pi i x(\theta-j.\operatorname{val}/Q)},\\
p_Q(\theta,j)&=|A_Q(\theta,j)|^2=\operatorname{probability}(Q,\theta,j),\\
d_Q(\theta,j)&=\left\|\left(\theta-\frac{j.\operatorname{val}}Q:\mathbb R/\mathbb Z\right)\right\|.
\end{aligned}
$$

最后一行是误差模整数后的圆周距离，取值在 $[0,1/2]$。半径写作 $\varepsilon$，以区别于下文反射标号的 $\rho$。

::: {.theorem #thm-qpe-circular-tail title="单相位 QPE 的圆周窗口尾界" lean="D5/S3/Quantum/QPECircularTail.qpe_circular_tail_le"}
对每个 $n\in\mathbb N$、每个实相位 $\theta\in\mathbb R$ 和每个实半径 $\varepsilon>0$，令 $Q=2^n$，则

$$
\sum_{\substack{j\in\mathrm{Fin}\,Q\\\varepsilon\le d_Q(\theta,j)}}p_Q(\theta,j)
\le\frac1{2Q\varepsilon}+\frac1{2(Q\varepsilon)^2}.
$$

坏事件包含距离恰等于 $\varepsilon$ 的标签；相位不必属于 $[0,1)$，不需要最近格点、阶或互素性假设。
:::

::: proof
把每个误差减去最近整数，使其绝对值不超过 $1/2$。几何和与正弦下界给出正距离处 $|A_Q(\theta,j)|\le1/(2Qd_Q(\theta,j))$。将标签提升为整数后，模 $Q$ 还原证明这些提升互异；平方并求和便归结为中心两侧的有限倒平方尾和。每侧保留首项，再用倒数差的望远镜和控制其余项，得到所述两个常数。完整证明由 Lean 内核检查。
:::

结合单相位核的[归一化](lean:D5/S3/Quantum/ShorCountingMarginal.qpe_probability_normalized)，把所有标签分成上述坏事件与严格好窗口，可得以下直接推论：

$$
\sum_{\substack{j\in\mathrm{Fin}\,Q\\d_Q(\theta,j)<\varepsilon}}p_Q(\theta,j)
\ge1-\frac1{2Q\varepsilon}-\frac1{2(Q\varepsilon)^2}.
$$

这是对所引尾界与归一化的应用，不另设冻结声明。注意好窗口的严格不等号：若距离等于半径，它属于坏事件。$Q=128$、$\varepsilon=1/16$ 时，$Q\varepsilon=8$，尾界为 $1/16+1/128=9/128$，严格好窗口的质量至少为 $119/128$，对所有实相位都成立。$n=0$、负相位、整数移位、$0/1$ 接缝与中点并列均在定理范围内；$\varepsilon>1/2$ 时坏事件为空。上界可能大于 $1$，这只表示估计在该尺度不尖锐。

尾界的供给证明来自 QudeLeap Team 的 [Lean-QuantumAlg 固定版本](https://github.com/QudeLeap/Lean-QuantumAlg/tree/971dc8be8a153a116b6d7cd748f984d545861b00)，保留来源与 Apache 2.0 许可；所用单次估计见 Lin Lin，*Lecture Notes on Quantum Algorithms for Scientific Computation*，[arXiv:2201.08309v1](https://arxiv.org/abs/2201.08309v1)，§3.5，式 (3.48)–(3.50)。这里仅对既有逆傅里叶单相位核求和；下文候选事件的下界另由实际混合、最近格点估计与数论恢复组合得到。这个尾界本身没有给出任意条件梳子的集中、重复采样规律或因子提取保证。若末端改用正指数 $\mathcal F_+$，须按下文的 $\rho(k)=(-k)\bmod Q$ 反射标号后再使用同一个相位。

::: {.remark #rem-shor-actual-input-marginal title="实际输入结构、符号反射与算例边界"}
上面的四条冻结定理已由 Lean 内核完整证明了实际输入 $|1\rangle$ 下的边缘分布、归一化与逐点最近格点下界；此处仅标明它们的物理设定、正负傅里叶符号反射与一个不整除小算例，其后的 [@thm-shor-nearest-candidate] 与 [@thm-shor-coprime-candidate] 再接续连分数候选恢复，完整算法边界仍见 [@rem-grover-qft-shor-literature]。

**实际输入与轨道分解。** 设模数 $N\ge 2$、底数 $a$ 满足 $\gcd(a,N)=1$，工作寄存器维数 $D=2^w\ge N$，计数寄存器容量 $Q=2^n$（$n\in\mathbb N$，含 $n=0$）。补齐模乘置换 $\pi_a(t)=at\bmod N$（$t<N$）与 $\pi_a(t)=t$（$N\le t<D$）诱导酉算子 $U_a|t\rangle=|\pi_a(t)\rangle$。电路实际从 $|1\rangle=|t_0\rangle$ 出发，并不要求预知阶 $r=\operatorname{orderOf}(a:\mathbb Z/N\mathbb Z)>0$ 或制备未知本征态；在长度 $r$ 的模乘轨道 $t_j=a^j\bmod N$ 上，归一化傅里叶向量

$$
|u_s\rangle=\frac{1}{\sqrt r}\sum_{j=0}^{r-1}e^{-2\pi i sj/r}|t_j\rangle\quad(0\le s<r),
\qquad
U_a|u_s\rangle=e^{+2\pi i s/r}|u_s\rangle,
\qquad
|1\rangle=\frac{1}{\sqrt r}\sum_{s=0}^{r-1}|u_s\rangle
$$

给出 $|1\rangle$ 的纯态相干分解（它们仅张成轨道子空间，并非整个 $D$ 维空间的本征基声明）。均匀制备与受控幂给出傅里叶变换前的联合态 $|\Psi_{\mathrm{pre}}\rangle = Q^{-1/2}\sum_{x=0}^{Q-1}|x\rangle|a^x\bmod N\rangle$；对末端逆傅里叶变换 $\mathcal F_-=\mathcal F_+^{-1}$（矩阵元 $Q^{-1/2}e^{-2\pi i kx/Q}$，与均匀制备合得振幅系数 $1/Q$），计数结果 $k$ 对应的工作向量与无条件边缘概率为

$$
v_-(k)=\frac{1}{\sqrt r}\sum_{s=0}^{r-1}A_Q(s/r,k)|u_s\rangle,
\qquad
P_-(k)=\sum_{t=0}^{D-1}|v_-(k)(t)|^2=\frac{1}{r}\sum_{s=0}^{r-1}p_Q(s/r,k).
$$

其中轨道外与补齐坐标振幅为零，均匀权重 $1/r$ 来自轨道本征态正交性，而非条件测得某个工作输出后的梳子分布；该展开与归一化 $\sum_k P_-(k)=1$ 均不要求 $r\mid Q$、$Q>r^2$ 或 $n>0$（含 $n=0$ 与 $r=1$ 的边界情形）。当 $b$ 满足相位 $s/r$ 的圆周最近格点条件 $|\frac{s}{r}-\frac{b}{Q}-z|\le\frac{1}{2Q}$ 时，有限几何和给出 $|A_Q(s/r,b)|\ge\frac{2}{\pi}$，从而逐点成立 $P_-(b)\ge\frac{4}{r\pi^2}$；由于不同 $s$ 可能命中同一 $b$（尤其在 $Q<r$ 时），这些逐点下界不能直接相加成互异事件的成功概率。

**本章正指数约定的输出要反射。** 记标号反射对合 $\rho(k)=(-k)\bmod Q$。按最小非负代表元将 $\mathrm{Fin}\,Q$ 识别为 $\mathbb Z/Q\mathbb Z$ 后，正指数 $\mathcal F_+$ 与负指数 $\mathcal F_-$ 满足

$$
(\mathcal F_+f)(\rho(k))=(\mathcal F_-f)(k),
\qquad
v_+(\rho(k))=v_-(k),
\qquad
P_+(\rho(k))=P_-(k).
$$

因此若末端沿用本章的 $\mathcal F_+$，逆变换中靠近 $sQ/r$ 的峰标号 $k$ 出现在反射后的标号 $\rho(k)$（并有 $P_+(\rho(b))\ge\frac{4}{r\pi^2}$），切换傅里叶符号时不能沿用未反射标号。

**一个不整除的小算例：$N=7,a=2,D=8,Q=4,r=3$。** 模乘轨道是 $1,2,4$，变换前的态为

$$
|\Psi_{\mathrm{pre}}\rangle
=\frac12\bigl(|0\rangle|1\rangle+|1\rangle|2\rangle
+|2\rangle|4\rangle+|3\rangle|1\rangle\bigr).
$$

在 $k=0$，$v_-(0)=(2|1\rangle+|2\rangle+|4\rangle)/4$，所以实际概率是 $(4+1+1)/16=3/8$。相位核也给出 $p_4(0,0)=1$、$p_4(1/3,0)=p_4(2/3,0)=1/16$，均匀混合为 $(1+1/16+1/16)/3=3/8$。但若在末端傅里叶变换前条件测得工作输出 $2$，计数态仅剩 $|1\rangle$，傅里叶变换后四个结果各占 $1/4$。逐个展开可见整个区别：

| 计数标号 $k$ | 实际 $P_-(k)$ | 条件概率 $P_-(k\mid t=2)$ |
| --- | --- | --- |
| $0$ | $3/8$ | $1/4$ |
| $1$ | $1/4$ | $1/4$ |
| $2$ | $1/8$ | $1/4$ |
| $3$ | $1/4$ | $1/4$ |

工作输出 $1,2,4$ 的概率依次为 $1/2,1/4,1/4$；把各自的条件分布按这些权重平均才得到实际边缘分布。这里 $3\nmid4$ 且 $Q<r^2$，仍满足上述公式；这个算例不承担连分数恢复或分解整数的结论。

如果计数寄存器只报告 $k$ 的奇偶性，工作读数 $1$ 对应的条件计数态是 $(|0\rangle+|3\rangle)/\sqrt{2}$。它经逆傅里叶变换后在 $k=0,1,2,3$ 的概率依次为 $1/2,1/4,0,1/4$。偶数两项相加为 $1/2$，奇数两项也是 $1/2$。工作读数 $2,4$ 各对应一个计数基态，四个傅里叶结果等概率，合并后也各有一半。因而在这个算例中，奇偶读数与工作读数独立。

仍用模 7 的底数 2，把计数空间扩大到 8 个位置，并只保留计数读数除以 4 的余数。余数为零时，原计数读数为 0 或 4。工作读数为 1 时，条件计数态在指数 0、3、6 上等幅叠加。在傅里叶位置 0，三个相位同号。在位置 4，三个相位的符号依次为正、负、正。相位和的模平方分别为 9 和 1，除以归一化因子 8×3 后，两项概率合计为 5/12。工作读数为 4 时，条件计数态只含指数 2、5。此时两个模平方为 4 和 0，除以 8×2 后合计为 1/4。余数为零这一事件在两个条件分布下的概率相差 1/6。

每个余数都将相隔 4 的两个傅里叶位置配对。指数差为奇数时，交叉项在两个位置的符号相反，求和时抵消。指数 2、5 只留下对角项，四个余数各得 1/4。指数 0、3、6 还留下 0 与 6 的交叉项，使四个余数的概率分别改变 1/6、0、−1/6、0。任意余数集合的事件概率差，就是所含各余数的概率差之和。只有余数 0 的差为正，因此仅观察是否为零便达到两种条件分布的总变差距离 1/6。

上述冻结声明的证明保留上游 Apache 2.0 许可与来源注记；周边算法讨论的文献依据是 R. Cleve、A. Ekert、C. Macchiavello 与 M. Mosca，*Quantum Algorithms Revisited*，[arXiv:quant-ph/9708016](https://arxiv.org/abs/quant-ph/9708016)，§§5–6，式 (5.2)–(5.4)、(6.1)–(6.4)。

上述结果给出实际输入的边缘分布、归一化和最近格点的逐点下界。下文增加 $N^2\le Q$，先处理条件候选成员资格，再通过各相位分量上的同一事件求和，得到单次列表成员概率下界，并在显式独立重置前提下推导恰好两次观察的全配对最小公倍数列表事件下界；逐次精确选阶认证、整数分解、任意相关重复与完整门复杂度仍保留 [@rem-grover-qft-shor-literature] 的边界。这里也没有给出任意非二幂 $Q$、每一条条件后验梳子或硬件实现的保证。
:::

## 圆周窗口的精确最坏相位

定义包含边界的尾部概率与折叠偏移量

$$
T_Q(\theta,\varepsilon)=\sum_{\varepsilon\le d_Q(\theta,j)}p_Q(\theta,j),
\qquad a=\operatorname{dist}(Q\theta,\mathbb Z)\in[0,1/2],
\qquad r=Q\varepsilon.
$$

半径 $r$ 以格点间距为单位。折叠偏移量 $a$ 忽略格点平移与反射。每个 $a\in[0,1/2]$ 都可以由相位 $\theta=a/Q$ 实现。[圆周核公式](lean:D5/S3/Quantum/QPECircularTailThreshold.probability_circular_kernel) 给出 $d_Q=0$ 时概率为 $1$，正距离时则为

$$
p_Q(\theta,j)=\left(\frac{\sin(\pi a)}{Q\sin(\pi d_Q(\theta,j))}\right)^2.
$$

::: {.theorem #thm-qpe-tail-full-mass title="尾部概率为一的精确阈值" lean="D5/S3/Quantum/QPECircularTailThreshold.circularTail_eq_one_iff"}
对任意 $Q=2^n$（$n\in\mathbb N$）及实数 $\theta,\varepsilon$，有

$$
T_Q(\theta,\varepsilon)=1\quad\Longleftrightarrow\quad r\le a.
$$
:::

::: proof
以格点间距为单位的最小圆周距离为 $a$。取 $Q\theta$ 的最近整数即可得到实现此距离的标签，其概率为正。若 $r\le a$，所有标签都进入尾部。若 $r>a$，该正概率标签被排除，由归一化知剩余总概率严格小于一。
:::

因此当 $0<r\le1/2$ 时，最大值为一，恰由 $a\ge r$ 的偏移量实现。$r\le0$ 时所有相位的尾部概率均为一。

对于偶数格点数 $Q=2M$，[折叠置换](lean:D5/S3/Quantum/QPECircularTailThreshold.evenGrid_fold) 将以格点间距为单位的距离排为

$$
a,\;1-a,\;1+a,\;2-a,\;2+a,\;\dots,\;(M-1)-a,\;(M-1)+a,\;M-a.
$$

当 $M=1$ 时列表只有 $a,1-a$。相邻序号在 $a=0$ 或 $a=1/2$ 处出现并列。记 $D_i(a)$ 为从零开始编号的第 $i$ 个距离，$F_N(a)$ 为相位 $a/Q$ 排除前 $N$ 个标签后的剩余概率。[序号求和公式](lean:D5/S3/Quantum/QPECircularTailThreshold.evenGridFixedTail_eq_kernel) 对 $i\ge N$ 的序号求和圆周核。[含边界的计数恒等式](lean:D5/S3/Quantum/QPECircularTailThreshold.circularTail_eq_evenGridFixedTail) 给出，当 $M=2^k$ 时

$$
T_Q(\theta,\varepsilon)=F_{N(a,r)}(a),\qquad
N(a,r)=\#\{i:D_i(a)<r\}.
$$

计数采用严格不等式，因此半径边界上的标签全部保留在尾部。

::: {.theorem #thm-qpe-fixed-count-monotonicity title="排除标签数固定时的严格单调性" lean="D5/S3/Quantum/QPEFixedTailMonotonicity.evenGridFixedTail_strictMonoOn_and_continuousOn"}
对于 $Q=2^{k+1}$ 与整数 $1\le N<Q$，$F_N$ 在 $[0,1/2]$ 上连续且严格递增。
:::

::: proof
概率的公共分子为 $\sin^2(\pi a)$。当 $N$ 为奇数时，保留距离配成 $j-a,j+a$，最后剩余单项 $M-a$。正弦平方倒数的凸性使每对分母的倒数权重之和随 $a$ 非减。当 $N$ 为偶数时，每对距离以半整数为中心。令 $b=\pi/Q$、$t=b(1/2-a)$，记 $G(t)$ 为一对正弦平方倒数权重之和，其角度均位于 $[b,\pi/2]$。由 $G'(0)=0$、$G''\le(2+6/b^2)G$ 与 $G$ 的单调性，得 $G'(t)\le(2+6/b^2)tG(t)$。结合 $2+6/b^2<2Q^2$ 与 $\tan(Qt)\ge Qt$，可知成对概率 $\cos^2(Qt)G(t)/Q^2$ 随 $t$ 严格递减。有限 Fourier 振幅和给出包含端点的连续性。
:::

现在取 $1/2<r<M$，写成 $r=m+s$，其中 $m\in\mathbb N$、$0\le s<1$。

::: {.theorem #thm-qpe-tail-midpoint title="中点最大值" lean="D5/S3/Quantum/QPECircularTailMaximum.circularTail_midpoint_maximum"}
在上述半径范围内，设 $Q=2^{k+1}$、$m<M$ 且 $0\le s\le1/2$。则

$$
T_Q(\theta,\varepsilon)\le F_{2m}(1/2),
$$

且等号恰在 $a=1/2$ 时成立。
:::

::: proof
正偏移量下，$a<s$ 时严格好事件的计数为 $2m+1$，$a\ge s$ 时为 $2m$。当 $a=0$ 时，全部概率集中于中心标签，而该半径范围排除了中心。排除更多标签不会增加剩余概率，故严格单调性将每个正偏移量的概率限制在中点值之下。中点处计数为 $2m$。
:::

::: {.theorem #thm-qpe-tail-boundary-maximum title="半径边界与中点候选" lean="D5/S3/Quantum/QPECircularTailMaximum.circularTail_boundary_or_midpoint_maximum"}
设 $Q=2^{k+1}$、$0\le m<M$ 且 $1/2<s<1$。令

$$
b=1-s,\qquad L=F_{2m+1}(b),\qquad U=F_{2m+2}(1/2).
$$

则 $T_Q(\theta,\varepsilon)\le\max(L,U)$，等号恰在下列条件之一成立时取得

$$
(a=b\ \text{且}\ U\le L)\quad\text{或}\quad
(a=1/2\ \text{且}\ L\le U).
$$
:::

::: proof
在 $0<a\le b$ 上，严格好事件计数为 $2m+1$。在 $b<a\le1/2$ 上，计数为 $2m+2$。第一个区间包含距离恰等于半径的点。两个区间内非空的剩余概率和严格递增，因此最大值在各自右端点取得。若 $2m+2=Q$，第二个概率和为零，而 $L>0$。中心处尾部概率为零。
:::

::: {.theorem #thm-qpe-tail-unique-switch title="候选之间的唯一切换点" lean="D5/S3/Quantum/QPECircularTailMaximum.evenGridFixedTail_unique_radius_switch"}
若 $Q=2^{k+1}$ 且 $2m+2<Q$，存在唯一的 $b\in(0,1/2)$ 满足

$$
F_{2m+1}(b)=F_{2m+2}(1/2).
$$
:::

::: proof
左侧严格递增且连续，从零开始，终值超过右侧的正数。两者在中点的差为序号 $2m+1$ 的概率，在中点该概率为正。介值定理给出唯一交点。
:::

半径小数部分 $s$ 增加时，$b=1-s$ 减小。穿过该交点之前，半径边界候选胜出，之后由中点胜出，等号处两个候选均为最大值。若中点的剩余概率和为空，整个区间均由边界候选胜出。

::: {.theorem #thm-qpe-tail-antipodal title="对跖半径及更大的半径" lean="D5/S3/Quantum/QPECircularTailMaximum.circularTail_large_radius"}
对于任意 $Q=2^n$ 与 $\varepsilon\ge1/2$，

$$
T_Q(\theta,\varepsilon)=
\begin{cases}
1 & Q=1,\ \varepsilon=1/2,\ a=1/2,\\
0 & \text{其他情形}.
\end{cases}
$$
:::

::: proof
圆周距离不能超过 $1/2$。在偶数格点情形，等号只可能来自格点中心相位的对跖标签，而此时全部概率集中在中心。单格点情形的唯一标签概率为一，其距离为 $a$。
:::

结合尾部概率为一的阈值，即可得到单格点对任意实数半径的完整分类。

对于两个标签，[精确尾部公式](lean:D5/S3/Quantum/QPECircularTailThreshold.circularTail_two) 在 $r\le a$ 时为 $1$，在 $a<r\le1-a$ 时为 $\sin^2(\pi a/2)$，其余情形为 $0$。特别地，当 $1/4<\varepsilon<1/2$ 时，[双标签最大值](lean:D5/S3/Quantum/QPECircularTailThreshold.circularTail_two_middle) 为 $\sin^2(\pi(1/2-\varepsilon))$，恰在 $a=1-2\varepsilon$ 时取得。取 $Q=2,\varepsilon=1/3$，相位 $\theta=1/3$ 的尾部概率为 $1/4$，而格点中点相位 $\theta=1/4$ 的尾部概率为零。这个算例的最坏相位由精确半径边界决定。
