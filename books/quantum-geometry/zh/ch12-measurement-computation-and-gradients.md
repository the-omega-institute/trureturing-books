# 第十二章 注意力即计算：基于测量的量子计算（MBQC）与球面自然梯度 {#注意力即计算基于测量的量子计算mbqc与球面自然梯度}

> *“把观察者内生放进来思考,何时粒子、何时波,似乎是观察者的注意力问题”*

在[第十一章](ch11-pulses-and-virtual-z.md)末尾，我们看到了一幕奇妙的硬件翻转：绕能量轴旋转的虚拟 $Z$ 门不需要给量子比特注入哪怕一纳秒的物理微波脉冲，只需要把观察者手里的参考系相位刻度拨动一下。现在，作为第三部“合拢·从面到球”的收官之章，让我们把“观察者内生注意力”这条线索推向它在量子信息与变分优化中的三座高峰：

1. **基于测量的单向量子计算（MBQC）**：如果预先制备好一张多比特纠缠簇态（cluster state），我们甚至不需要在计算过程中再施加任何幺正双比特门——仅仅通过一步步在球面赤道上选择不同的测量基角 $\alpha$（转移观察者的注意力焦点），并把前一步的测量结果通过经典前馈（feedforward）修正下一步的测量轴，就能在未测量的输出节点上驱动出任意量子逻辑门！
2. **泡利参数位移律（Parameter-Shift Rule）**：当观察者想要在参数化量子电路里顺着期望值曲面求导数 $\partial_\theta f(\theta)$ 时，他不需要像经典微积分那样取极小步长 $\delta\theta \to 0$ 去做容易放大散粒噪声的有限差分近似；因为在单次泡利旋转下球面截面天然是纯粹的一阶正余弦波，只需把参数精确拨到左右**正交 $90^\circ$** 的两个位移设置点 $\theta \pm \frac{\pi}{2}$ 分别求取（或通过重复采样估计）期望值 $f(\theta \pm \frac{\pi}{2})$，两者的差商就给出**零有限差分截断误差的精确解析导数恒等式**（尽管有限次采样估计期望值时仍保留常规统计散粒噪声）！

::: {.viz src="parameter-shift" preset="noise" height="500"}
**同样多的测量次数，两种算法的散布差十几倍。** $\theta = 60^\circ$，每个取值点只测 100 发：每次试验在量尺上落一个青色的点（左右各 $90^\circ$ 两值之差的一半）和一个品红的点（$\pm 6^\circ$ 的小步长差分）。青色的点挤在切线斜率的虚线旁，宽约 0.035；品红的点散开约 0.58。两种散布都来自散粒噪声，小步长把它放大了（[@rem-parameter-shift-rule-literature]）。
:::

3. **黎曼自然梯度与高维赤道集中**：在弯曲球面与射影流形上，沿着内蕴黎曼度量（如球面诱导度量或 Fubini–Study 度量）的负梯度流下滑，势能的减少量精确等于切速度模长平方的时间积分（[@thm-riemannian-gradient-dissipation]）；然而一旦维度随比特数 $n$ 指数暴涨到 $d = 2^n$，高维球面上几乎所有的测度都会死死挤压在垂直于任一固定测量轴的**赤道窄带**内，在满足特定随机电路设计假设时构成变分量子算法“贫瘠高原（barren plateau）”现象的几何背景；与此同时，作为一条独立于球面测度与电路梯度的纯谱分析工具，当非负可和本征值序列满足有限迹预算等式 $\sum_j \lambda_j = RW/\pi$ 时，其超过任意正阈值 $\tau > 0$ 的模式个数满足一个充分的有限计数上界（[@cor-finite-trace-mode-budget]）。

::: {.figure src="ch12-overview"}
**图 12。** 本章地图：第 I 栏是测量的角度变成另一个节点上的门，第 II 栏是左右各转 $90^\circ$ 取出精确斜率，第 III 栏是维数越高、分布越挤向赤道。第 I 栏琥珀色的指针是测量角 $\alpha$，虚线把经典比特 $s$ 送到输出节点；第 II 栏琥珀色的点在 $\theta = 60^\circ$，两个青色的点在左右各 $90^\circ$ 处，虚线是切线；第 III 栏是 $x_1$ 的精确密度，$d = 3$ 时是平线，$d = 300$ 时是赤道上青色的尖峰。MBQC、参数位移律与赤道集中是文献结果，未在本书形式化（[@rem-mbqc-gradients-literature]），所以三栏都不带绿色的框。
:::

## 12.1 簇态测量与经典前馈 {#sec-cluster-measurement-feedforward}

在传统的电路模型里，“计算”被想象成一排排幺正逻辑门像流水线工人一样推着量子态往前走，而“测量”只是剧终落幕时抄写答案的被动读数。单向量子计算（MBQC；文献背景见 [@rem-mbqc-gradients-literature]）颠覆了这一图景：**测量本身即可充当驱动演化的引擎！**

为了看清测量如何驱动状态演化，我们首先核实记录测量的最基础迹守恒律。设 $n, \kappa$ 为有限指标集，一族矩阵 $P : \kappa \to M_n(\mathbb{C})$ 称为**记录测量**，若每个 $P_k$ 自伴（$P_k^* = P_k$）、幂等（$P_k^2 = P_k$），两两正交（$k \neq l$ 时 $P_k P_l = 0$）且完备（$\sum_k P_k = I$）。对任意复方阵 $\rho \in M_n(\mathbb{C})$，结果 $k$ 的记录权重定义为 $w_k(P, \rho) = \Tr(\rho P_k)$。

::: {.lemma #lemma-measurement-branch-sum title="记录测量各分支权重的总迹守恒恒等式" lean="D5/S3/Observer/Conditioning.recordWeight_sum"}
设 $n, \kappa$ 为有限指标集，$P : \kappa \to M_n(\mathbb{C})$ 为记录测量。则对任意复方阵 $\rho \in M_n(\mathbb{C})$，

$$
\sum_{k \in \kappa} \Tr(\rho P_k) = \Tr(\rho).
$$
:::

::: proof
由迹的线性性与完备性 $\sum_k P_k = I$，得 $\sum_k \Tr(\rho P_k) = \Tr(\rho \sum_k P_k) = \Tr(\rho)$。完整证明由 Lean 内核检查。
:::

请注意 [@lemma-measurement-branch-sum] 的精确范围：它对任意复方阵 $\rho \in M_n(\mathbb{C})$ 均成立（未单独假定 $\rho$ 半正定或迹为 $1$，故一般情形下 $\operatorname{recordWeight}$ 为复数；当 $\rho$ 为迹一正态时，各分支概率之和即为 $1$），它给出的是正交完备测量分支的迹守恒，本身并不直接证明簇态制备或 MBQC 通用性。

现在，让我们在最基本的一维两比特链节上亲手算一遍**测量如何把注意力倾角 $\alpha$ 变成逻辑门**（图 12 左栏）：

1. **制备两比特链节**：将第 1 颗比特置为任意待处理输入纯态 $\lvert\psi\rangle = a\lvert 0\rangle + b\lvert 1\rangle$，将第 2 颗辅助比特置为赤道正东态 $\lvert +\rangle = \frac{1}{\sqrt{2}}(\lvert 0\rangle + \lvert 1\rangle)$，并对两比特施加受控相位门 $\mathrm{CZ} = \operatorname{diag}(1, 1, 1, -1)$，得到双比特态：

   $$
   \mathrm{CZ}\bigl(\lvert\psi\rangle \otimes \lvert +\rangle\bigr) = a\lvert 0\rangle \otimes \lvert +\rangle + b\lvert 1\rangle \otimes \lvert -\rangle.
   $$

2. **在赤道角 $\alpha$ 处投射测量视线**：观察者不去触碰第 2 颗比特，而是将第 1 颗比特投向赤道面上方位角为 $\alpha$ 的正交测量基

   $$
   \lvert \pm_\alpha\rangle = \frac{1}{\sqrt{2}}\bigl(\lvert 0\rangle \pm e^{i\alpha}\lvert 1\rangle\bigr),
   $$

   记测量结果为布尔分支 $s \in \{0, 1\}$（其中 $s = 0$ 对应 $\lvert +_\alpha\rangle$，$s = 1$ 对应 $\lvert -_\alpha\rangle$）。将第 1 颗比特向 $\langle \pm_\alpha\rvert$ 内积缩并，未归一化的第 2 颗比特分支态立即化为：

   $$
   \langle s_\alpha \mid \mathrm{CZ}\bigl(\lvert\psi\rangle \otimes \lvert +\rangle\bigr)
   = \frac{1}{\sqrt{2}}\bigl(a\lvert +\rangle + (-1)^s e^{-i\alpha} b\lvert -\rangle\bigr)
   = \frac{1}{\sqrt{2}}\,X^s H \operatorname{diag}(1, e^{-i\alpha})\lvert\psi\rangle!
   $$

3. **经典前馈与泡利副产物 $X^s$ 的处理**：当输入 $\lvert\psi\rangle$ 归一化时，上下两个测量分支出现的概率各为整整齐齐的 $\frac{1}{2}$（相加为 $1$，印证 [@lemma-measurement-branch-sum]）。由于 $\operatorname{diag}(1, e^{-i\alpha}) = e^{-i\alpha/2} R_z(-\alpha)$，差一个全局相位，第 2 颗比特上的输出态恰好是

   $$
   X^s H R_z(-\alpha)\lvert\psi\rangle.
   $$

   你看：观察者在第 1 颗比特上选定的赤道测量角 $\alpha$，已经越过纠缠桥，在第 2 颗比特上刻下了带泡利副产物的单比特旋转门 $H R_z(-\alpha)$！若当 $s = 1$ 时立即施加 $X$，便得到固定输出参考系中的 $H R_z(-\alpha)\lvert\psi\rangle$。也可把 $s$ 沿经典导线传给后续节点，将下一测量角自适应反号 $\alpha_{\mathrm{next}} \mapsto (-1)^s \alpha_{\mathrm{next}}$，并随每次测量更新已知的泡利参考系（Pauli frame）：这会把副产物传播到输出端，并不让它自动消失。若要交付固定参考系中的量子态，仍须在输出端施加相应泡利修正；若最终只取经典读数，则可将已知副产物吸收到读出测量基或结果重标记中。单次测量结果依然随机，确定的是经过这些修正或读出处理后所实现的逻辑计算。

::: {.figure src="ch12-feedforward"}
**测得哪一支都不要紧：$s = 1$ 那一支绕 $x$ 轴转半圈，就和 $s = 0$ 那一支重合。** 布洛赫球上是第 2 颗比特在两种结果下的态：琥珀色的点是 $s = 0$，灰色的点是 $s = 1$，各占一半；琥珀色的弯箭头绕紫色的 $x$ 轴转半圈，就是前馈的 $X$。这里取 $\alpha = 60^\circ$ 与一个一般的输入态；两支的概率各为 $\frac{1}{2}$，与 [@lemma-measurement-branch-sum] 的总和为 $1$ 相符。MBQC 是文献结果，未在本书形式化（[@rem-mbqc-gradients-literature]）。
:::

## 12.2 泡利转角与精确参数位移 {#sec-pauli-parameter-shift}

如果说 MBQC 把计算还原成了测量轴的角度选定，那么在现代变分量子算法（VQE、QAOA）与量子机器学习中，核心问题则是：**当电路里有一扇角度为 $t$（或 $\theta$）的旋转门时，如何通过实验测量精确求出目标期望值关于该角度的导数？**

让我们先回到[第七章](ch07-geometric-time-and-speed-limits.md)已证的连续时间投影概率流（[@prop-projection-probability-flow]），将其作为本章参数梯度分析的精确无穷小起点重申如下：设 $\rho \in M_n(\mathbb{C})$ 为有限维密度态，厄米哈密顿量 $H$ 生成幺正演化 $\rho_t = e^{-itH}\rho e^{itH}$，$P$ 为正交投影算子（$P^* = P = P^2$），记实投影概率为 $p(t) = \operatorname{Re}\Tr(\rho_t P)$。

::: {.proposition #prop-measurement-gradient-flow title="厄米生成元下投影测量概率的精确对易子导数与守恒律" lean="D5/S3/Quantum/Dynamics/ProjectionProbabilityFlow.projection_probability_flow"}
设 $n$ 为有限指标集，$\rho$ 为 $n \times n$ 复密度态，$H \in M_n(\mathbb{C})$ 为厄米矩阵，$P \in M_n(\mathbb{C})$ 为正交投影算子（$P^* = P = P^2$）。则对一切 $t \in \mathbb{R}$：

1. $p(t) = \Tr(\rho_t P)$ 恒为实数；
2. $p(t)$ 处处可导，其导数恰为纯实对易子期望
   $$
   \frac{dp}{dt}(t) = i\,\Tr\bigl(\rho_t\,(H P - P H)\bigr) \in \mathbb{R};
   $$
3. 若 $H P = P H$，则对一切 $t \in \mathbb{R}$ 恒有 $p(t) = p(0)$。
:::

::: proof
此即[第七章](ch07-geometric-time-and-speed-limits.md) [@prop-projection-probability-flow] 在参数梯度语境下的直接调用。完整证明由 Lean 内核检查。
:::

当电路中的参数仅出现在单扇对合泡利旋转门中时，[@prop-measurement-gradient-flow] 的无穷小导数与有限移位两采样公式之间的文献关系汇总如下（图 12 中栏；[@rem-parameter-shift-rule-literature]）。

::: {.viz src="parameter-shift" preset="shift" height="500"}
**左右各转 $90^\circ$，两值之差的一半就是斜率。** $f = \cos\theta$，琥珀色的点在 $\theta = 60^\circ$，两个青色的点在 $-30^\circ$ 与 $150^\circ$，高 $0.866$ 与 $-0.866$；两值之差的一半 $-0.866$ 正是虚线切线的斜率，而切线斜率是按 [@prop-measurement-gradient-flow] 的对易子公式算出的。圆里两支青色箭头与琥珀色的箭头垂直，它们在测量轴上的高度就是这两个值。
:::

::: {.remark #rem-parameter-shift-rule-literature title="单次对合泡利旋转的两采样参数位移律（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化。** 在**单次泡利旋转门** $R_P(\theta) = \exp(-i\theta P_{\mathrm{gen}}/2)$（其中生成元满足自伴对合条件 $P_{\mathrm{gen}}^* = P_{\mathrm{gen}}$ 且 $P_{\mathrm{gen}}^2 = I$，对应 $H = \frac{1}{2}P_{\mathrm{gen}}$）下，由于 $P_{\mathrm{gen}}^2 = I$，传播子精确展开为 $R_P(\theta) = \cos(\theta/2) I - i\sin(\theta/2) P_{\mathrm{gen}}$。因此，对任意固定初态与固定测量算符，期望值函数 $f(\theta)$ 作为 $\theta$ 的函数**只含有零频常数项与一倍角基频谐波**：

$$
f(\theta) = c + a\cos\theta + b\sin\theta.
$$

对这个纯正余弦一阶谐波求导，利用诱导公式 $\cos(\theta + \frac{\pi}{2}) - \cos(\theta - \frac{\pi}{2}) = -2\sin\theta$ 与 $\sin(\theta + \frac{\pi}{2}) - \sin(\theta - \frac{\pi}{2}) = 2\cos\theta$，导数化为左右各移位 $\pm\frac{\pi}{2}$（各偏离中心 $90^\circ$）的有限差商——即**参数位移律（parameter-shift rule）**（Schuld et al., 2019；出处详见 [@rem-mbqc-gradients-literature]）：

$$
\partial_\theta f(\theta) = -a\sin\theta + b\cos\theta = \frac{1}{2}\Bigl[f\Bigl(\theta + \frac{\pi}{2}\Bigr) - f\Bigl(\theta - \frac{\pi}{2}\Bigr)\Bigr].
$$

（职责边界：[@prop-measurement-gradient-flow] 经 Lean 内核验证的是无穷小对易子导数公式与纯实性；上述两采样点有限位移恒等式额外依赖“参数 $\theta$ 仅在单扇对合泡利门 $e^{-i\theta P_{\mathrm{gen}}/2}$ 中出现一次”的二能级频率结构，作为手算与文献结果列入 [@ex-cluster-shift-and-gradient] 与 [@rem-mbqc-gradients-literature]。）
:::

左右各转四分之一圈时，若执行机构给两个设定角都加上同一个未知偏移 $\delta$，两次读数仍相隔半圈。以想求导的角度为坐标原点，写 $f(x)=c+a\cos x+b\sin x$ 和 $g(x)=f(x+\delta)$。目标斜率为 $b=f'(0)$，半差 $y=(g(\pi/2)-g(-\pi/2))/2$ 读到的是执行中心的斜率 $f'(\delta)=-a\sin\delta+b\cos\delta$。在系数平面上，将第一个投影方向转过 $\delta$ 就得到第二个方向，转角按 $2\pi$ 取模。

::: {.theorem #thm-pauli-shared-offset-minimax title="共同角度偏移下的最优估计" lean="D5/S3/Quantum/Dynamics/PulseControl/PauliShiftCalibration.uniform_error_is_least D5/S3/Quantum/Dynamics/PulseControl/PauliShiftCalibration.calibrated_error_is_greatest"}
设 $a^2+b^2\le R^2$、$|\delta|\le\varepsilon$，其中 $R,\varepsilon\ge0$。在所有可读取完整响应 $g$ 的确定性估计量中，对 $b$ 的最小一致绝对误差为 $R\sin d$，其中 $d=\min(\varepsilon,\pi/2)$。只取上述两次读数，输出 $y\cos d$，就能达到这个界。
:::

取 $f(x)=R\cos(x-d)$ 和 $f(x)=R\cos(x+d)$，分别给它们加上偏移 $d$ 和 $-d$。两个完整响应都是 $R\cos x$，而目标斜率分别为 $\pm R\sin d$。这给出了误差下界。若把 $g$ 的余弦系数记作 $A$，则 $A^2+y^2=a^2+b^2$ 且 $b=A\sin\delta+y\cos\delta$。当 $\varepsilon\le\pi/2$ 时，误差系数的平方长度至多为 $\sin^2 d$。当 $\varepsilon\ge\pi/2$ 时，输出为零，误差至多为 $R$。

::: {.theorem #thm-pauli-shared-offset-slope-interval title="给定两次读数时的斜率区间" lean="D5/S3/Quantum/Dynamics/PulseControl/PauliShiftCalibration.compatible_slopes_nonempty_iff D5/S3/Quantum/Dynamics/PulseControl/PauliShiftCalibration.compatible_slopes_eq_Icc"}
在同样的半径与偏移约束下，给定半差 $y$ 有相容斜率当且仅当 $|y|\le R$。此时令 $e=\min(\varepsilon,\pi)$、$h=\sqrt{R^2-y^2}$。所有相容的 $b$ 恰为闭区间 $[-U(-y),U(y)]$，其中

$$
U(y)=
\begin{cases}
R,& y\ge R\cos e,\\
y\cos e+h\sin e,& y<R\cos e.
\end{cases}
$$
:::

例如 $R=1$、$\varepsilon=\pi/2$、$y=-1$ 时，相容区间为 $[-1,0]$。这里读数完全精确，区间宽度只来自共同偏移。图中的重复采样考察的则是每次测量的散粒噪声。

若两个取值点改为 $\theta\pm h$，其中 $0<h<\pi/2$，中心差分在斜率非零处会低估其幅度。对 $f=\cos\theta$，$\theta\pm h$ 两点连成的弦，斜率是切线斜率的 $\sin h/h$ 倍。取 $h=30^\circ$ 时，幅度短约 $4.5\%$。驻点处两个斜率同为零。减小 $h$ 会使相对偏差按 $h^2$ 缩小，也会用更小的 $2h$ 除散粒噪声，与章首的对照相同。

::: {.viz src="parameter-shift" preset="step" height="500"}
**小步长的差分总差一截。** 同一条 $f = \cos\theta$，琥珀色的点在 $\theta = 60^\circ$；$\pm 30^\circ$ 两点连成的品红的弦比虚线切线缓，量尺上品红的条比切线短 $4.5\%$（$\sin h / h = 0.955$），青色的条（左右各 $90^\circ$ 两值之差的一半）停在切线上。
:::

左右各转 $90^\circ$ 的两点公式没有这一截偏差，它对一倍角谐波是恒等式；换一个角度、换一条曲线也是如此。

::: {.viz src="parameter-shift" preset="anywhere" height="500"}
**换一个角度、换一条曲线，仍然精确。** 倾斜的态与测量轴给出抬高了常数 $c$、错开了相位的曲线 $f = c + a\cos\theta + b\sin\theta$。$\theta$ 扫过一整圈，量尺上青色的条始终停在切线的虚线上，品红的条（$\pm 30^\circ$ 的小步长差分）在导数非零处短一截，导数为零时两者同为零；常数 $c$ 在相减时消掉（[@rem-parameter-shift-rule-literature]）。
:::

曲线与采样两个场景合在下面的完整实验室里：$h$ 越小，截断偏差越小，散粒噪声的散布越宽。

::: {.viz src="parameter-shift" height="560"}
**参数位移：完整实验室。** 两个场景共用一条时间轴：曲线（拖动曲线或圆里的箭头改角度，换曲线、改小步长 $h$）与采样（改每个取值点的发数 $N$，看两种算法的散布怎样随 $N$ 与 $h$ 变化）。
:::

## 12.3 黎曼梯度与能量耗散 {#sec-riemannian-natural-gradient}

拿到了参数关于目标函数 $V$ 的导数之后，下一步就是顺着下坡方向更新量子态或电路参数。然而，在弯曲的球面 $S^2$ 或一般的黎曼流形 $M$ 上，“最陡的下坡方向”并不是欧氏坐标差，而是由流形自身的切空间内积度量通过里斯（Riesz）对偶诱导出的**内蕴黎曼梯度（Riemannian / natural gradient）**！

设 $M$ 为建模于有限维实内积空间 $E$ 上的豪斯多夫连通光滑流形，并在切丛上配备连续黎曼度量。对 $C^1$ 势函数 $V : M \to \mathbb{R}$ 与点 $p \in M$，其**里斯黎曼梯度** $\operatorname{grad} V(p) \in T_p M$ 由内积对偶关系 $\langle \operatorname{grad} V(p), v\rangle_{T_p M} = dV_p(v)$（$\forall v \in T_p M$）唯一确定。下面的冻结定理严格证明：只要定义在闭区间 $[0, T]$（$T > 0$）上的 $C^1$ 曲线 $x : \mathbb{R} \to M$ 在闭区间内的区间内切速度 $\dot{x}_{\mathrm{within}}(t)$ 处处满足负梯度流方程 $-\operatorname{grad} V(x(t))$，那么全流形切速度模长 $\norm{\dot{x}(t)}$ 及其平方均在 $[0, T]$ 上勒贝格可积，且势能总降落量精确等于速率平方的时间积分！

::: {.figure src="ch12-dissipation"}
**势能降了多少，就是速率平方曲线下的面积。** 单位球面上 $V(\vv{r}) = r_z$ 的负梯度流，从 $\vv{r} = (\frac{\sqrt{3}}{2}, 0, \frac{1}{2})$ 出发（琥珀色的点）：墨色的曲线是 $V$，品红的面积是 $\lvert\dot{\vv{r}}\rvert^2$ 曲线下 $[0, 2.5]$ 上的面积 $1.46$；右边品红的竖条是降落 $V(x(0)) - V(x(T))$，也是 $1.46$。这是 [@thm-riemannian-gradient-dissipation] 在 [@ex-cluster-shift-and-gradient] 第 3 步那条流上的数值核对。
:::

::: {.theorem #thm-riemannian-gradient-dissipation title="黎曼流形负梯度流的速度平方可积性与精确能量耗散恒等式" lean="D5/S3/Geometry/Riemannian/GradientDissipation.S2_dissipation"}
设 $M$ 为建模于有限维实内积空间 $E$ 上的豪斯多夫连通光滑流形并配备连续黎曼切丛度量，$T > 0$，$V : M \to \mathbb{R}$ 为 $C^1$ 势函数，$x : \mathbb{R} \to M$ 在闭区间 $[0, T]$ 上为 $C^1$ 曲线。若对一切 $t \in [0, T]$，闭区间内的流形切速度满足负梯度流方程

$$
\dot{x}_{\mathrm{within}}(t) = -\operatorname{grad} V\bigl(x(t)\bigr),
$$

则同时成立：

1. 全切速度范数 $t \mapsto \norm{\dot{x}(t)}$ 及其平方 $t \mapsto \norm{\dot{x}(t)}^2$ 在 $[0, T]$ 上均勒贝格区间可积；
2. 势函数在 $[0, T]$ 两端的精确耗散差满足
   $$
   V\bigl(x(0)\bigr) - V\bigl(x(T)\bigr) = \int_0^T \norm{\dot{x}(t)}^2\,dt.
   $$
:::

::: proof
由 $x$ 在紧闭区间 $[0, T]$ 上的区间内 $C^1$ 性与黎曼度量的连续性，区间内速率 $\norm{\dot{x}_{\mathrm{within}}(t)}$ 及其平方在 $[0, T]$ 上连续、因而区间可积；在开区间 $(0, T)$ 内，区间内导数与全流形导数 $\dot{x}(t)$ 逐点一致，而端点 $\{0, T\}$ 勒贝格测度为零，故全速率及其平方在 $[0, T]$ 上同样可积（结论 1）。在 $(0, T)$ 内由链式法则与里斯对偶得 $\frac{d}{dt}V(x(t)) = \langle \operatorname{grad} V(x(t)), \dot{x}(t)\rangle = -\norm{\dot{x}(t)}^2$，结合 $V \circ x$ 在 $[0, T]$ 上的连续性应用微积分基本定理即得结论 2。完整证明由 Lean 内核检查。
:::

请注意 [@thm-riemannian-gradient-dissipation] 的精确契约：定理假设闭区间内导数满足负里斯梯度方程（不要求曲线在 $[0, T]$ 外部的任意延拓在端点处具有双侧导数），并给出有限时间区间 $[0, T]$ 上的精确耗散积分等式；它**不单独断言**当 $T \to \infty$ 时收敛到全局极小值，也**不断言**负梯度流轨迹本身是测地线。

连续流服从上面的耗散恒等式。下面回到 [@ex-cluster-shift-and-gradient] 第 3 步的离散更新，问一次归一化切向步究竟能取多大。

::: {.theorem #thm-spherical-height-fixed-step title="球面高度的固定步长下降与二周期" lean="D5/S3/Geometry/Riemannian/SphericalHeightRetraction.universal_descent_iff D5/S3/Geometry/Riemannian/SphericalHeightRetraction.height_comparison D5/S3/Geometry/Riemannian/SphericalHeightRetraction.two_cycle_iff D5/S3/Geometry/Riemannian/SphericalHeightRetraction.critical_two_cycle D5/S3/Geometry/Riemannian/SphericalHeightRetraction.step_fixed_iff D5/S3/Geometry/Riemannian/SphericalHeightRetraction.step_geometry"}
在实内积空间取单位高度轴 $p$。对单位点 $x$，令 $t=\langle p,x\rangle$，把 $(1+\eta t)x-\eta p$ 归一化，得到一步 $F_\eta(x)$。
若存在与 $p$ 正交的单位方向，则在所有非极点都严格降低高度的正步长恰为 $0<\eta\le 2$。两极 $p,-p$ 固定。
若没有正交单位方向，单位球面只有两极，对非极点的陈述自动成立。

当 $\eta>2$ 时，令
$$
c=-\frac{1+\sqrt{1+2\eta^2}}{2\eta}.
$$
在非极点，若 $t<c$，一步会升高。若 $t>c$，一步会降低。高度恰在 $t=c$ 保持不变，这些点构成全部非平凡二周期。
对任一正交于 $p$ 的单位向量 $u$，$cp+\sqrt{1-c^2}\,u$ 与 $cp-\sqrt{1-c^2}\,u$ 相互交换。
:::

::: proof
设 $q=1-t^2$、$d=\sqrt{1+\eta^2q}$。切向增量正交于 $x$，所以未归一化的范数为 $d$，新高度为 $(t-\eta q)/d$。
高度降幅等于 $\eta q(d+1+\eta t)/(d(d+1))$。当 $0<\eta\le 2$ 且 $-1<t<1$ 时，$d+1+\eta t>0$。
当 $\eta>2$ 时，这一因子在负纬度上严格递增，并在 $c$ 处归零。在该纬度，归一化把垂直于 $p$ 的分量变号。
反过来，若两点互换，它们和对方的内积相等，因而两次归一化因子相同。代回两步的高度公式可知两点的高度相同，于是非平凡二周期只能位于 $c$。
完整证明由 Lean 内核检查。
:::

单步高度比较给出了升降方向。要确定整条轨道，记到南极的角距离为 $r=\arccos(-\langle p,x\rangle)$。在每条子午线上，一步朝南极转过 $A(r)=\arctan(\eta\sin r)$。若转角大于 $r$，这一步便越过南极，走到同一子午线的另一侧。Graldi、Orvieto 和 Koloskova 在命题 2.2 中给出归一化转角，在附录 D 中讨论小步长下球冠内的线性高度目标。 [Graldi、Orvieto 和 Koloskova，命题 2.2 与命题 D.1](https://arxiv.org/html/2611.29579v1)

::: {.theorem #thm-spherical-height-forward-basins title="球面高度迭代的吸引域" lean="D5/S3/Geometry/Riemannian/SphericalHeightBasin.step_meridian D5/S3/Geometry/Riemannian/SphericalHeightBasin.radialStep_lt_self D5/S3/Geometry/Riemannian/SphericalHeightBasin.tendsto_south D5/S3/Geometry/Riemannian/SphericalHeightBasin.outerStep_bijective D5/S3/Geometry/Riemannian/SphericalHeightBasin.arrivalRadius_increases D5/S3/Geometry/Riemannian/SphericalHeightBasin.first_inner_entry D5/S3/Geometry/Riemannian/SphericalHeightBasin.first_south_iff D5/S3/Geometry/Riemannian/SphericalHeightBasin.supercritical_basin"}
取单位高度轴 $p$、单位起点与步长 $\eta>0$。南北两极都固定。当 $0<\eta\le2$ 时，除北极 $p$ 以外，每个起点都收敛到南极 $-p$。

对任意 $\eta>1$，令 $r_*=\arccos(1/\eta)$，并在 $[r_*,\pi]$ 上取 $H(r)=r-A(r)$。这个分支严格递增，并双射到 $[0,\pi]$。由 $b_0=0$ 和 $b_{j+1}=H^{-1}(b_j)$ 得到一列递增至 $\pi$ 的角距离，且 $b_1=r_*$。非极点能在有限步到达南极，当且仅当其初始角距离为某个 $b_j$（$j\ge1$），首次到达恰在第 $j$ 步。

初始角距离在 $(b_j,b_{j+1})$ 时，轨道在第 $j$ 步进入 $(0,r_*)$，此后每一步都换到子午线的另一侧。若 $\eta>2$，取上面的临界高度 $c=\operatorname{criticalHeight}(\eta)$，设 $u$ 为起点的单位横向方向，则偶数步和奇数步分别收敛到
$$
cp+(-1)^j\sqrt{1-c^2}\,u,\qquad cp-(-1)^j\sqrt{1-c^2}\,u .
$$
:::

::: {.proof #pf-spherical-height-forward-basins}
在选定的子午线上，把一点写成 $-\cos r\,p+\sin r\,u$。切向增量长为 $\eta\sin r$，方向朝南极。沿径向归一化后，新角距离就是 $|r-A(r)|$。当 $\eta\le2$ 时，它在每个非极点都小于 $r$，所以角距离的极限只能是固定值零。若 $\eta>1$，恰在 $(0,r_*)$ 内有 $A(r)>r$，且 $A$ 在那里一直增到 $r_*$。映射 $A(r)-r$ 将这个区间送回自身。在区间之外，$H$ 严格递增，并使内点的角距离变小。沿这个分支逐次取零的原像，就得到有限步到达南极的纬线，以及具有相同进入时刻的开区间。

步长大于 2 时，记 $q=\arccos(-c)$。进入换侧区间后，高度比较给出 $A(r)-r$ 朝 $q$ 移动的方向。$A$ 的严格递增性还能控制越过 $q$ 的幅度，因为
$$
|A(r)-r-q|^2-|r-q|^2=(A(r)-2r)(A(r)-2q).
$$
除 $q$ 和南极外，两因子异号。若某一步的角距离 $r_N$ 落到 $(0,q)$，记 $d=q-r_N$。因为 $2q=A(q)<A(r_*)=r_*$，随后各步都留在紧区间 $[q-d,q+d]\subset(0,r_*)$。到 $q$ 的距离递减至某个极限。取一条角距离收敛到 $v$ 的子列。由连续性，这条子列的下一步收敛到 $A(v)-v$。两条子列到 $q$ 的距离有同一个极限，而离开 $q$ 时距离严格缩小，因此 $v=q$，整个距离序列的极限为零。若角距离一直在 $q$ 或其上方，它就递减到这一范围内唯一的固定角距离 $q$。进入换侧区间前，$H(r)>0$，所以第 $j$ 步的横向方向仍为 $u$。此后第 $m$ 步的符号为 $(-1)^{m-j}$。结合子午线坐标中的正弦、余弦连续性，便得到所述两个极限。
:::

对于收敛到南极的轨道，步长还决定了收敛速度。记第 $n$ 步到南极的距离为 $e_n=\|x_n+p\|$。

::: {.theorem #thm-spherical-height-convergence-rates title="趋向南极的精确收敛速度" lean="D5/S3/Geometry/Riemannian/SphericalHeightRates.south_convergence_rates"}
在实内积空间中，取单位高度轴 $p$、单位起点 $x_0\ne p$，并按上文的归一化更新使用固定步长 $0<\eta\le2$。若轨道在有限步到达 $-p$，此后误差始终为零。若轨道始终未到达 $-p$，
$$
\begin{aligned}
\lim_{n\to\infty}\frac{e_{n+1}}{e_n}&=|1-\eta|,
  &&0<\eta\le2,\\
\lim_{n\to\infty}\frac{e_{n+1}}{e_n^3}&=\frac12,
  &&\eta=1,\\
\lim_{n\to\infty}n e_n^2&=\frac16,
  &&\eta=2.
\end{aligned}
$$
:::

::: {.proof #pf-spherical-height-convergence-rates}
记 $h=1+\langle p,x\rangle=e^2/2$、$u=1-h$、$q=1-u^2$。归一化前的向量沿南极方向的分量为 $B=u+\eta q$，范数为 $D=\sqrt{1+\eta^2q}$。下一步的高度误差是 $h^+=1-B/D$。到达南极的轨道此后保持在固定点 $-p$。其余轨道满足 $h_n>0$，且 $D+B$ 趋于 $2$。因此步数充分大时，恒等式 $D^2-B^2=q(1-\eta u)^2$ 给出
$$
\frac{h^+}{h}=\frac{(2-h)(1-\eta+\eta h)^2}{D(D+B)}.
$$
吸引域定理给出 $h_n\to0$，分母趋于 $2$，取非负平方根就得到相邻范数误差之比的极限。若 $\eta=1$，分子的平方因子就是 $h^2$，所以 $h^+/h^3\to1$。代入 $e^2=2h$ 即得三次收敛的常数。

当 $\eta=2$ 时，由 $D-1=4h(2-h)/(D+1)$ 可将高度误差的下降量写成
$$
\frac{h-h^+}{h^2}
=\frac{2(2-h)}{D(D+1)}
 \left(2+\frac{4(2-h)}{D+1}\right)\longrightarrow12.
$$
又因 $h^+/h\to1$，相邻两步倒数之差 $1/h_{n+1}-1/h_n$ 趋于 $12$。把这些差相加并除以 $n$，得到 $1/(nh_n)\to12$，所以 $ne_n^2\to1/6$。
:::

当步长从下方趋近临界值 2 时，收敛率怎样改变？取 $T_n=n+N$，设第 $n$ 步为 $\eta_n=2-c/T_n$。参数 $c$ 控制接近 2 的速度。

::: {.theorem #thm-spherical-height-harmonic-rates title="调和步长下的三个南极收敛率" lean="D5/S3/Geometry/Riemannian/SphericalHeightHarmonicBasin.south_basin D5/S3/Geometry/Riemannian/SphericalHeightHarmonicRates.south_convergence_rates D5/S3/Geometry/Riemannian/SphericalHeightHarmonicRates.exists_small_coefficient"}
取单位高度轴 $p$ 和单位初值 $x_0$，令 $c\ge0$、$N>c$。用上述归一化更新逐步迭代 $x_{n+1}=F_{\eta_n}(x_n)$。轨道收敛到南极 $-p$，当且仅当 $x_0\ne p$。若某一步抵达南极，此后恒在南极。对从北极之外出发且从未抵达南极的轨道，记 $e_n=\lVert x_n+p\rVert$，则

$$
\begin{aligned}
T_n e_n^2&\longrightarrow (1-2c)/6 && (0\le c<1/2),\\
T_n\log(T_n)e_n^2&\longrightarrow 1/6 &&(c=1/2),\\
T_n^c e_n&\longrightarrow C>0 &&(c>1/2).
\end{aligned}
$$

在第三种情形，若存在垂直于 $p$ 的单位向量，则固定同一 $c,N$，可以选到从未抵达南极的初值，使正系数 $C$ 任意小。
:::

::: {.proof #pf-spherical-height-harmonic-rates}
由 [@thm-spherical-height-fixed-step]，每一步都固定北极。角距离按 $r_{n+1}=|r_n-\arctan(\eta_n\sin r_n)|$ 更新。每个非极点的角距离都下降。把极限代入步长为 2 的更新，区间 $[0,\pi)$ 内只有零角距离可以保持不变。初始角距离小于 $\pi$，极限也在该区间内。对从北极之外出发且从未抵达南极的轨道，化简精确高度关系可得

$$
y_{n+1}=(1-c/T_n)^{-2}y_n+\beta_n,\qquad y_n=e_n^{-2},\quad\beta_n\longrightarrow 6 .
$$

用乘积 $P_0=1$、$P_{n+1}=(1-c/T_n)^{-2}P_n$ 除去线性项。对数差的余项可求和，故极限 $K=\lim P_n/T_n^{2c}$ 存在且为正。$y_n/P_n$ 的增量满足 $\beta_n/P_{n+1}\sim (6/K)T_n^{-2c}$。累加后，若 $2c<1$，则 $y_n/P_n\sim 6T_n^{1-2c}/[K(1-2c)]$；若 $2c=1$，则 $y_n/P_n\sim (6/K)\log T_n$。若 $2c>1$，增量可求和且最终为正，故 $y_n/P_n$ 趋于有限的正数。乘回 $P_n$ 并用 $e_n=y_n^{-1/2}$，得到三个收敛率。

给定一个单位垂直方向，就能选取任意 $0<r_0<b_0$，其中 $b_n=\arccos(1/\eta_n)$。若 $0<r_n<b_n$，则 $\eta_n\cos r_n>1$，转动角 $\arctan(\eta_n\sin r_n)$ 大于 $r_n$，又小于 $\eta_n r_n$。因此 $0<r_{n+1}<(\eta_n-1)r_n\le r_n<b_n\le b_{n+1}$。轨道每步转到南极的另一侧，下一步继续满足同一条件。迭代可得 $e_n\le r_n\le r_0/\sqrt{P_n}$。在第三种情形中取极限，得到 $C\le r_0/\sqrt{K}$。完整证明由 Lean 内核检查。
:::

当 $c=0$，步长恒为 2，第一条极限给回 [@thm-spherical-height-convergence-rates] 的常数 $1/6$。恰在 $c=1/2$ 时，误差的衰减尺度多出因子 $(\log T_n)^{-1/2}$。

步长大于 2 时，趋近二周期的速度也随步长改变。在一个特殊步长下，角距离误差二次收敛，而固定奇偶子序列的范数误差四次收敛。

::: {.theorem #thm-spherical-height-two-cycle-rates title="球面高度二周期附近的精确收敛率" lean="D5/S3/Geometry/Riemannian/SphericalHeightTwoCycleRate.supercritical_orbit_rate"}
取单位高度轴 $p$、单位起点 $x_0\ne p$ 与固定步长 $\eta>2$。假设初始角距离落在吸引域分类的一个开区间 $(b_k,b_{k+1})$ 内。记 $r_n$ 为 $x_n$ 到南极的角距离，$e_n=r_n-q$ 为相对临界角距离 $q$ 的带符号误差。

若某一步满足 $r_N=q$，则 $x_{N+1}\ne x_N$、$x_{N+2}=x_N$，且此后各步的角距离均为 $q$。否则，令
$$
s=\frac{1+\sqrt{1+2\eta^2}}{2},\qquad m(\eta)=\frac{s}{(s-1)^2}-1.
$$
则 $e_{n+1}/e_n\to m(\eta)$。乘子随 $\eta>2$ 严格递减，取值在 $(-1,1)$ 内，唯一零点为步长 $\eta_*=\sqrt{4+2\sqrt5}$。记 $\varphi=(1+\sqrt5)/2$、$K=\sqrt\varphi\bigl(1+1/(2\varphi^2)\bigr)$。在 $\eta_*$ 处有更精确的极限 $e_{n+1}/e_n^2\to-K$。

对始终未到达 $q$ 的轨道，取 $j\in\{0,1\}$，令 $d_n$ 为 $x_{2n+j}$ 到二周期上对应极限点的范数距离。对任一固定奇偶性，若 $\eta\ne\eta_*$，则 $d_{n+1}/d_n\to m(\eta)^2$。若 $\eta=\eta_*$，则 $d_{n+1}/d_n^4\to K^3$。
:::

::: {.proof #pf-spherical-height-two-cycle-rates}
在 $q$ 邻域，径向更新为 $A(r)-r$，其中 $A(r)=\arctan(\eta\sin r)$。在 $q$ 处有 $\eta\cos q=s$、$\eta^2=2s(s-1)$ 和 $1+\eta^2\sin^2q=(s-1)^2$。更新映射的一阶导数就是 $m(\eta)$。当 $\eta$ 增大时，$s$ 从 $2$ 开始递增，而 $s/(s-1)^2$ 从 $2$ 递减到 $0$。它在 $s=\varphi^2$ 时等于 $1$，给出 $\eta_*$。此时的二阶泰勒系数 $A''(q)/2$ 等于 $-K$。

有限步到达 $q$ 后，迭代点进入精确的二周期。对其余轨道，角距离收敛到 $q$，代入泰勒展开便得到相邻误差的比值极限。连续应用两次展开，得到一阶的带符号系数 $m(\eta)^2$ 与四阶的带符号系数 $-K^3$。固定奇偶性后，子序列充分靠后的点具有同一子午线方向。该子午线上的弦长为 $2|\sin((r_{2n+j}-q)/2)|$，它与 $|r_{2n+j}-q|$ 之比趋于一，从而得到两条子序列的正范数系数。
:::

## 12.4 赤道集中与贫瘠高原的条件 {#sec-equator-concentration-limits}

既然在单颗三维球面 $S^2$ 上，无论是两角寻址、参数位移还是黎曼梯度下降都如此通畅，为什么当量子比特数 $n$ 增加到几十乃至上百时，随机初始化的深层变分量子电路却会突然撞上一片几乎处处平坦、梯度指数消失的沙漠——**贫瘠高原（barren plateau）**？

几何直觉藏在**高维球面的赤道测度集中现象（concentration of measure）**里（图 12 右栏；受限实振幅模型球面上的二阶矩上界汇总于 [@rem-sphere-equator-markov-literature]）。

::: {.viz src="equator-concentration" preset="three" height="500"}
**普通的三维球面上，点的高度均匀分布。** $d = 3$：圆上的点上下铺开，右边的精确密度是一条竖直的直线 $1/2$；$\varepsilon = 0.1$ 的赤道带占均匀测度的 10%；图中 1500 个样本里有 142 个青色点（约 9.47%），其余是品红的点。高度均匀是阿基米德的经典结果，未在本书形式化。
:::

从 $d = 3$ 往上升维数，同一条 $\varepsilon = 0.1$ 的赤道带装下的点越来越多。

::: {.viz src="equator-concentration" preset="width" height="500"}
**维数越高，点越挤向赤道。** 时间轴把维数从 $d = 2$ 升到 $d = 2^{10}$：圆上的点挤向垂直于测量轴的赤道，右边的鼓包变窄变高，两道短横线 $\pm 1/\sqrt{d}$ 一起收拢；到 $d = 1024$ 时带外只剩 0.13%，鼓包薄得看不清，右上角的放大镜把赤道附近放大 32 倍，鼓包在那里仍宽 $\pm 1/\sqrt{d}$。宽度 $1/\sqrt{d}$ 来自 $\mathbb{E}[x_1^2] = 1/d$（[@rem-sphere-equator-markov-literature]）。
:::

::: {.remark #rem-sphere-equator-markov-literature title="实单位球面二阶矩与赤道马尔可夫集中上界（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化。** 在受限的实振幅模型球面 $S^{d-1} \subset \mathbb{R}^d$（其中希尔伯特维数 $d = 2^n$）上，设 $x = (x_1, \dots, x_d) \in S^{d-1}$ 是从 $d$ 维单位球面上按旋转不变均匀测度随机抽取的一根单位实向量。由于总模长恒满足 $\sum_{j=1}^d x_j^2 = 1$，且各向同性保证每个坐标分量的平方期望完全相等（$\mathbb{E}[x_1^2] = \cdots = \mathbb{E}[x_d^2]$），故任意单根固定测量轴（如 $x_1$ 轴）上的投影平方期望等于维数的倒数：

$$
\mathbb{E}[x_1^2] = \frac{1}{d} = \frac{1}{2^n}.
$$

对任意给定的赤道带宽阈值 $\varepsilon > 0$，应用马尔可夫（Markov / Chebyshev）不等式，点 $x$ 偏离赤道超平面 $x_1 = 0$ 超过 $\varepsilon$ 的概率满足上界：

$$
\Pr\bigl(|x_1| \ge \varepsilon\bigr) = \Pr\bigl(x_1^2 \ge \varepsilon^2\bigr) \le \frac{\mathbb{E}[x_1^2]}{\varepsilon^2} = \frac{1}{d\,\varepsilon^2} = \frac{1}{2^n \varepsilon^2}.
$$

例如 $n = 20$ 颗量子比特（$d = 2^{20} = 1{,}048{,}576$）、带宽 $\varepsilon = 0.1$ 时，$\Pr(|x_1| \ge 0.1) \le \frac{100}{1048576} \approx 9.54 \times 10^{-5}$，即至少 $99.99046\%$ 的高维实球面测度集中在 $|x_1| < 0.1$ 的赤道窄带内，从固定单根测量轴看几乎正交于视线（与随机量子电路贫瘠高原定理的条件边界详见 [@rem-mbqc-gradients-literature]）。
:::

::: {.viz src="equator-concentration" preset="bound" height="500"}
**马尔可夫上界总在实际份额之上。** 带宽 $\varepsilon = 0.2$，横轴是 $n = \log_2 d$，纵轴取对数：品红实线是带外的精确份额，品红虚线是上界 $1/(d\varepsilon^2)$，虚线处处压在实线之上。琥珀色的线停在 $d = 2^7 = 128$：份额 0.023，上界 0.195，大了八倍多（[@rem-sphere-equator-markov-literature]）。
:::

维数升到 $d = 2^{20}$、带宽收窄到 $\varepsilon = 0.1$ 时，这条上界给出的就是上面注记里的 $9.54 \times 10^{-5}$。

::: {.viz src="equator-concentration" preset="twenty" height="500"}
**二十个量子比特：所有的点都在赤道窄带里。** $d = 2^{20}$、$\varepsilon = 0.1$：圆上的点全落在赤道上，密度缩成赤道上的一根细针；右上角的放大镜把赤道附近放大 1024 倍，针原来是一个宽 $\pm 1/\sqrt{d}$ 的鼓包，带边 $\pm\varepsilon$ 远在窗外。马尔可夫上界给出 $9.54 \times 10^{-5}$，页面用不完全贝塔函数算出的精确份额约为 $3 \times 10^{-2291}$。这是受限实振幅模型上的测度集中，不是电路梯度定律（[@rem-mbqc-gradients-literature]）。
:::

把均匀分布换成一个有限分布，二阶矩还能留下多少信息？在实单位球面上等概率取 $2d$ 个带符号的坐标轴方向 $\pm e_k$。每个坐标平均承担 $1/d$ 的平方长度，和均匀球面相同。沿第一坐标轴丈量时，投影绝对值却只有 $0$ 和 $1$，两者的概率分别为 $1-1/d$ 和 $1/d$。

四阶矩能分辨这两种情形。

::: {.theorem #thm-spherical-fourth-defect title="坐标轴与平分线的四阶矩差" lean="D5/S3/Topology/Measures/SphericalFourthDefect.fourth_moment_correction"}
设 $d\ge 2$，$X$ 在实单位球面上取值，其概率分布在坐标换位和逐坐标变号下不变。选取不同的坐标 $i,j$，记 $a=\mathbb{E}[X_i^4]$、$b=\mathbb{E}[X_i^2 X_j^2]$，并令 $\Delta=a-\mathbb{E}[((X_i+X_j)/\sqrt{2})^4]$。那么

$$
\begin{aligned}
a-\frac{3}{d(d+2)}&=\frac{2(d-1)}{d+2}\Delta,\\
b-\frac{1}{d(d+2)}&=-\frac{2}{d+2}\Delta.
\end{aligned}
$$
:::

::: proof
把单位长度恒等式乘以 $X_i^2$ 后取期望，得到 $a+(d-1)b=1/d$。展开旋转后的四次幂，变号对称性使含奇次幂的项相消，留下 $(a+3b)/2$，所以 $2\Delta=a-3b$。联立这两式便得到上面的系数。完整证明由 Lean 内核检查。
:::

均匀球面在这次 $45^\circ$ 旋转下保持分布，因而 $\Delta=0$。

对 $X_i^4$ 使用马尔可夫不等式，对任意 $\varepsilon>0$ 得 $\Pr(\lvert X_i\rvert\ge\varepsilon)\le a/\varepsilon^4$。对照前面的二阶矩界，当 $\varepsilon^2>da$ 时，四阶矩给出的上界更小。以三维为例，坐标轴分布的 $a=1/3$，而均匀球面的 $a=1/5$。若以概率 $2/5$ 取带符号的坐标轴方向、以概率 $3/5$ 取归一化立方体的顶点，两组方向内均匀取样，便又得到 $a=(2/5)(1/3)+(3/5)(1/9)=1/5$。这个有限分布在 $\lvert X_1\rvert=1$ 处有 $2/15$ 的概率质量。相同的四阶矩可以对应不同的带外概率。

球面条件还能给出比两个 Markov 估计更精确的答案。把每个坐标的能量记为 $y_i=X_i^2$。一次抽样里，这些能量的总和固定为一。因此，越过同一阈值的坐标数与四阶矩不能独立变化。

::: {.theorem #thm-spherical-fourth-tail title="给定四阶矩的球面坐标尾概率上界" lean="D5/S3/Topology/Measures/SphericalFourthTail.sharp_closed_tail"}
设 $d\ge1$，$X$ 取值于实单位球面，其概率律在坐标置换下不变。给定 $0<t\le1$ 和 $c=d\,\mathbb E X_i^4$。$c$ 的可行域为 $[1/d,1]$。在这个区间内，闭尾概率 $\Pr(X_i^2\ge t)$ 的最大值为 $F(c)/d$。

令 $K=\min(d,\lfloor 1/t\rfloor)$ 及 $U=(1-(K-1)t)^2+(K-1)t^2$。当 $t>1/d$ 时，记
$$
L_j=jt^2+\frac{(1-jt)^2}{d-j}\qquad(0\le j\le K).
$$
对每个 $j<K$，在 $[L_j,L_{j+1}]$ 上，$F(c)$ 由端点值 $j$ 和 $j+1$ 线性插值得出。令 $m=L_K$。当 $t\le1/d$ 时，取 $m=1/d$，前述递增段为空。两种情形都满足
$$
F(c)=
\begin{cases}
K, & m\le c\le U,\\
1+\dfrac{1-c}{2t-Kt^2}, & U\le c\le 1.
\end{cases}
$$
各段在共享端点处取值一致。至多混合两个有限的带符号置换轨道，就能达到每个最大值。
:::

令 $k$ 为一次抽样里满足 $y_i\ge t$ 的坐标数，$q=\sum_i y_i^2$。置换不变性给出 $\mathbb E k=d\,\Pr(X_i^2\ge t)$ 及 $\mathbb E q=c$。从 $k\ge1$ 个计入的坐标中各减去 $t$，把剩下的质量集中到一个坐标，就得到固定 $k$ 的最大 $q$。当 $t>1/d$ 时，把未计入坐标的质量均分，并令计入的坐标恰好等于 $t$，就得到最小 $q=L_k$。由这些端点得到对 $k$ 的分段仿射界。对相邻端点的实现向量取平方根，作带符号置换平均，再按所需的 $c$ 混合，界便可达到。 以下冻结子步骤把这些端点明确给出。

对单纯形构型，闭尾计数不超过同时满足 $K\le d$ 和 $Kt\le1$ 的最大整数 $K$，而能量属于 $[1/d,1]$。平方坐标恒等式和置换不变期望确定能量变量。[计数上限](lean:D5/S3/Topology/Measures/SphericalFourthTail.counted_card_le) · [维数上界](lean:D5/S3/Topology/Measures/SphericalFourthTail.maxCount_le) · [阈值约束](lean:D5/S3/Topology/Measures/SphericalFourthTail.maxCount_mul) · [最大计数](lean:D5/S3/Topology/Measures/SphericalFourthTail.le_maxCount) · [能量范围](lean:D5/S3/Topology/Measures/SphericalFourthTail.energy_range) · [平方构型恒等式](lean:D5/S3/Topology/Measures/SphericalFourthTail.fourthSum_eq) · [四阶和的期望](lean:D5/S3/Topology/Measures/SphericalFourthTail.integral_fourthSum)。

当 $t>1/d$ 时，计数上限严格小于 $d$。下方能量从 $1/d$ 起，相邻差值为正。每个构型的能量均不小于相应下方支撑；初始段的割线支撑所有下方节点。末段支撑的分母严格为正，上方节点满足末段端点恒等式。[上限小于维数](lean:D5/S3/Topology/Measures/SphericalFourthTail.maxCount_lt_iff) · [首节点](lean:D5/S3/Topology/Measures/SphericalFourthTail.lowerEnergy_zero) · [下方支撑](lean:D5/S3/Topology/Measures/SphericalFourthTail.lowerEnergy_le) · [节点差](lean:D5/S3/Topology/Measures/SphericalFourthTail.lowerEnergy_sub) · [正间距](lean:D5/S3/Topology/Measures/SphericalFourthTail.lowerEnergy_step_pos) · [初始仿射支撑](lean:D5/S3/Topology/Measures/SphericalFourthTail.initial_support) · [末段支撑](lean:D5/S3/Topology/Measures/SphericalFourthTail.final_support) · [正分母](lean:D5/S3/Topology/Measures/SphericalFourthTail.final_den_pos) · [末段端点](lean:D5/S3/Topology/Measures/SphericalFourthTail.final_endpoint)。

下方、均匀、上方及平台起点构型达到各自规定的能量和计数。对单纯形构型取平方根并作带符号置换平均，保留其闭尾计数；轨道混合具有规定的加权四阶矩。[下方构型](lean:D5/S3/Topology/Measures/SphericalFourthTail.lower_profile) · [均匀构型](lean:D5/S3/Topology/Measures/SphericalFourthTail.uniform_profile) · [上方构型](lean:D5/S3/Topology/Measures/SphericalFourthTail.upper_profile) · [平台起点](lean:D5/S3/Topology/Measures/SphericalFourthTail.plate_profile) · [轨道计数](lean:D5/S3/Topology/Measures/SphericalFourthTail.orbit_root_count) · [混合权重](lean:D5/S3/Topology/Measures/SphericalFourthTail.mix_parameters) · [轨道混合矩](lean:D5/S3/Topology/Measures/SphericalFourthTail.orbitMix_root_moment)。

以三维为例，取 $a=1/5$ 与 $t=1/2$，于是 $c=3/5$。以 $4/5$ 的概率选平方坐标为 $(1/2,1/2,0)$ 的轨道，以 $1/5$ 的概率选坐标轴轨道。第一种有两个坐标达到闭阈值，第二种有一个，因此尾概率为 $(\frac45\cdot2+\frac15\cdot1)/3=3/5$。二阶和四阶 Markov 界分别给出 $2/3$ 和 $4/5$。

单坐标尾概率描述某个指定坐标达标的机会。要计算两个不同坐标同时达标的概率，可先令 $N_t$ 为满足 $X_i^2\ge t$ 的坐标数。达标坐标组成 $N_t(N_t-1)$ 个有序对。坐标置换不变性使每个指定有序对的概率相同。

::: {.theorem #thm-spherical-fourth-pair-tail title="固定四阶矩下两个球面坐标同时达标的最优上界" lean="D5/S3/Topology/Measures/SphericalFourthPairTail.sharp_closed_pair_tail"}
设 $d\ge2$、$0<t\le1$，且 $c=d\,\mathbb E X_i^4\in[1/d,1]$。沿用单坐标定理中的闭尾计数上限 $K$ 以及节点 $L_j$、$m$ 和 $U$。记 $W_j=j(j-1)$。两个指定的不同坐标同时达标的最大概率为 $G(c)/(d(d-1))$。若 $K=1$，则处处有 $G(c)=0$。对 $K\ge2$，公式如下。

- 当 $t>1/d$ 时，令 $J=\min(K,\lfloor d/2\rfloor+1)$。$G$ 的递增段从 $(1/d,0)$ 直接连到 $(L_J,W_J)$，此后把相邻的 $(L_j,W_j)$ 和 $(L_{j+1},W_{j+1})$ 连起来，其中 $J\le j<K$。
- 当 $m\le c\le U$ 时，$G(c)=W_K$。若 $t\le1/d$，这一段就是起始段，且 $m=1/d$。
- 当 $U\le c\le1$ 时，$G(c)=K(1-c)/(2t-Kt^2)$。

当 $t>1/d$、$d$ 为偶数且 $K\ge d/2+1$ 时，计数为 $d/2$ 的下方节点也落在第一条弦上。在 $t>1/d$ 的情形，恰当 $K\ge\lfloor d/2\rfloor+2$ 时才有斜率不同的后续线段。若 $t=1/k$ 且 $2\le k\le d$，能量均分给 $k$ 个坐标的构型达到计数上限。这 $k$ 个坐标恰好等于阈值，平台缩为一个点。当 $c=1/d$ 时，$t\le1/d$ 给出最优值一，$t>1/d$ 给出最优值零。当 $c=1$ 时，最优值为零。

每个线段上的最优值都能达到。分别取两端构型的带符号置换轨道分布，再按所需的四阶矩混合即可。

:::

::: {.proof #pf-spherical-fourth-pair-tail}
第一条弦由均匀构型出发的斜率决定。令 $A=(dt-1)^2/d$，对 $1\le j\le K$，到第 $j$ 个下方节点的斜率为 $(j-1)(d-j)/A$，在允许的计数范围内于 $J$ 取最大值。对 $J\le j<K$，通过相邻两个下方节点的直线位于所有下方节点之上，在 $0\le k\le K$ 的节点 $k$ 处，差为 $(k-j)(k-j-1)(k+2j-d)/(d-k)\ge0$。这些直线的斜率为正，所以能量高于相应下方节点时，界仍成立。末段把单坐标的支撑不等式 $(N_t-1)(2t-Kt^2)\le1-\sum_i X_i^4$ 乘以 $N_t$，再用 $N_t\le K$。取期望即得到各段对有序对计数的界。

:::

取 $d=6$、$t=1/5$、$c=17/100$。以权重 $3/4$ 取均匀平方坐标构型，以权重 $1/4$ 取 $(1/5,1/5,1/5,1/5,1/10,1/10)$。第二个构型的四阶能量为 $9/50$，每次抽到它就有十二个达标有序对。混合后的平均有序对数为三，所以一个指定坐标对的最大达标概率为 $3/30=1/10$。

当闭尾最优分布在阈值上有正概率时，严格阈值可能改变答案。仍取上例的 $d=3$、$c=3/5$ 与 $t=1/2$。每次抽样至多有一个坐标平方严格大于 $1/2$。阈值取 $3/5$ 时，闭尾最优分布达到 $1/3$，而该闭事件包含于阈值为 $1/2$ 的严格事件。因此严格尾概率的最大值为 $1/3$。

::: {.theorem #thm-spherical-fourth-strict-tail title="固定四阶矩下严格坐标尾概率的最优上界与取等" lean="D5/S3/Topology/Measures/SphericalFourthStrictTail.isLUB_strict_tail D5/S3/Topology/Measures/SphericalFourthStrictTail.sharp_strict_tail D5/S3/Topology/Measures/SphericalFourthStrictTail.isGreatest_strict_tail_iff"}
沿用上面的球面分布与固定四阶矩假设。对 $0<t<1$，$\Pr(X_i^2>t)$ 的上确界等于闭尾最优值从右侧趋近阈值 $t$ 时的极限。$t=1$ 时严格事件为空。

对 $0<t<1$，取 $K$ 为满足 $jt<1$ 的最大整数 $0\le j\le d$。特别地，若 $t=1/k$ 且 $2\le k\le d$，则 $K=k-1$。将这个 $K$ 代入上面的 $U$ 公式。若 $t>1/d$，沿用节点 $L_j$，并取 $m=L_K$。若 $t\le1/d$，取 $m=1/d$。严格尾概率的上确界等于下列计数除以 $d$。

- 当 $c=1/d$ 且 $t<1/d$ 时，计数为 $d$。当 $c=1/d$ 且 $t\ge1/d$ 时，计数为零。
- 当 $c>1/d$ 且 $t>1/d$ 时，对每个 $0\le j<K$，在 $L_j<c\le L_{j+1}$ 上将计数从 $j$ 到 $j+1$ 作线性插值。
- 当 $m<c<U$ 时计数为 $K$。当 $U\le c\le1$ 时计数为 $1+(1-c)/(2t-Kt^2)$。

当 $0<t<1$ 时，存在取到上确界的分布，当且仅当 $c=1/d$、$c=1$ 或 $m<c<U$。$t=1$ 时，每个符合条件的分布都取到零。
:::

::: {.proof #pf-spherical-fourth-strict-tail}
固定一个符合条件的分布，让较高阈值递减到 $t$。相应的闭事件递增到严格事件。从下连续性表明，严格尾概率不超过闭尾最优值的极限。每个较高阈值的闭尾最优分布在 $t$ 处的严格尾概率至少等于它在较高阈值处的闭尾概率，由此得到反向不等式。在 $t$ 的充分小右邻域内，闭尾计数上限为 $K$。对各仿射段取极限就得到公式。$t=c=1/d$ 时，最小四阶矩迫使每个坐标平方都等于 $1/d$，所以严格计数为零。

均匀平方坐标和坐标轴上的分布分别在两个四阶矩端点取等。平台内部可取充分接近的较高阈值，使闭尾的最优计数仍为 $K$，相应分布就在严格尾概率中取等。在 $1/d$ 以上的递增段，只要严格计数为正，下方支撑不等式就是严格的。若一个分布实现正的最优平均计数，严格计数为正的构型必有正概率，因此积分后无法取等。在 $c<1$ 的末段，只要 $\sum_i X_i^4<1$，上方支撑不等式就是严格的。由于 $\mathbb{E}\sum_i X_i^4=c<1$，这些构型也有正概率。这排除了其余的取等情形。 对有限单纯形，能量等于 $1/d$ 或 $1$ 分别刻画这两种构型。[均匀能量等号](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.energy_eq_uniform_iff) · [坐标轴能量等号](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.energy_eq_one_iff)。
:::

固定四阶矩时，最小达标概率也取决于是否把恰好位于阈值的坐标计入。

::: {.theorem #thm-spherical-fourth-lower-tails title="固定四阶矩下球面坐标达标概率的尖锐下界" lean="D5/S3/Topology/Measures/SphericalFourthLowerTailExtrema.boundary_exists D5/S3/Topology/Measures/SphericalFourthLowerTailExtrema.sharp_lower_tails"}
沿用实单位球面上的坐标置换不变概率律，设 $0<t\le1$，且 $c=d\,\mathbb E X_i^4\in[1/d,1]$。记 $u=1/d$，设 $d\ge2$。令 $R_\ge$ 和 $R_>$ 分别为满足 $X_i^2\ge t$ 与 $X_i^2>t$ 的坐标计数期望的下确界。指定坐标概率的相应下确界为 $R_\ge/d$ 和 $R_>/d$。

- 若 $0<t<u$，取节点 $L_j=jt^2+(1-jt)^2/(d-j)$，$0\le j<d$。两个下界均在 $(L_j,d-j)$ 间作线性插值，在 $[L_{d-1},1]$ 上等于一。严格阈值的下界处处可达。闭阈值的下界当且仅当 $c=u$ 或 $c>L_{d-1}$ 时可达。
- 若 $t=u$，严格阈值的最小计数期望为 $(c-u)/(1-u)$。闭阈值在 $c=u$ 时为 $d$，在 $c>u$ 时为一。两者均可达。
- 若 $u<t<1$，沿用闭尾计数上限 $K=\lfloor1/t\rfloor$，记 $M=Kt^2+(1-Kt)^2$。两个计数下界均为 $\max(0,(c-M)/(1-M))$。严格阈值的下界处处可达。闭阈值的下界当且仅当 $c<M$ 或 $c=1$ 时可达。
- 若 $t=1$，严格阈值的最小计数期望为零。闭阈值在 $c<1$ 时为零，在 $c=1$ 时为一。两者均可达。若 $d=1$，唯一的平方坐标恒为一，因此闭计数恒为一，严格计数在 $t<1$ 时为一，在 $t=1$ 时为零。
:::

::: {.proof #pf-spherical-fourth-lower-tails}
阈值低于 $u$ 时，若有 $k\ge1$ 个达标坐标，其偏差 $y_i-t$ 之和至少为 $1-dt$。由柯西–施瓦茨不等式得 $\sum_i y_i^2\ge 2t-dt^2+(1-dt)^2/k=L_{d-k}$。通过相邻节点的直线给出计数的仿射下界，可以在指定的平均能量处取期望。对严格阈值，取 $d-k$ 个值为 $t$ 的坐标和 $k$ 个值为 $(1-(d-k)t)/k$ 的坐标，即可达到节点。对闭事件，把 $j$ 个原本等于 $t$ 的坐标改为 $s<t$，再把减少的质量均分给其余坐标。计数仍为 $d-j$，四阶能量为 $L_j(s)$。若 $L_j(t)<c\le L_{j+1}(t)$，取足够接近 $t$ 的 $s$，使 $L_j(s)<c\le L_{j+1}(s)$。混合两个扰动构型的轨道分布，给上端节点的权重为 $(c-L_j(s))/(L_{j+1}(s)-L_j(s))$。每次混合的四阶矩都精确等于 $c$，期望计数趋于所述下界。若 $c>L_{d-1}(t)$，混合能量低于 $c$ 的扰动计数一轨道与坐标轴轨道，即可达到最小值。在闭计数小于 $d$ 时，上述不等式为严格不等式。 低阈值部分的精确子步骤如下。[低能量支撑与严格性](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.low_energy) · [节点间距](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.knot_spacing) · [相邻仿射支撑](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.low_adjacent_support) · [严格构型](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.low_strict_profile) · [扰动闭构型](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.low_closed_profile)。

严格事件在相邻区间和末段均有精确带符号轨道见证。闭事件在 $L_j(t)<c\le L_{j+1}(t)$ 区间对任意正容差存在见证，使其尾概率与所述下界相差小于该容差；在 $c>L_{d-1}(t)$ 的末段存在精确见证。[严格相邻见证](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.low_adjacent_strict_orbits) · [严格末段见证](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.low_final_strict_orbits) · [闭相邻逼近](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.low_adjacent_closed_orbits) · [闭末段见证](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.low_final_closed_orbits)。

若 $u<t<1$，所有坐标不超过 $t$ 时的最大能量为 $M$。设有两个值严格介于零和 $t$，把较小的值转移给较大的值，直到较小者变为零或较大者达到 $t$。每次这样的转移都增加平方和。最终构型有 $K$ 个值为 $t$ 的坐标，余量为正时另加一个坐标。闭计数为零要求所有坐标严格小于 $t$，因此能量严格小于 $M$。对每次抽样均有 $\sum_i y_i^2\le M+(1-M)k$。混合均匀、上述极端或坐标轴构型，可以达到严格阈值下界。对闭阈值，用均匀构型和极端构型的凸组合逼近极端构型，再调整轨道分布的混合权重，使 $c$ 精确固定。排除构型上的严格不等式给出不能达到下界的区间。 截断能量界及严格截断须区分：紧密构型达到 $M$，严格低于阈值的单纯形可以从下方逼近其能量。[截断能量与严格性](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.capped_energy) · [紧密构型](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.packed_cap_profile) · [截断能量小于一](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.cap_energy_lt_one) · [严格截断逼近](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.strict_cap_approximation)。

高阈值严格下界由轨道混合达到；对闭事件，$c<M$ 时存在零见证，而 $M\le c\le1$ 时，对任意正容差，存在尾概率比所述下界高不到该容差的见证。[高阈值严格见证](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.high_strict_orbits) · [高阈值闭零见证](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.high_zero_closed_orbits) · [高阈值闭逼近](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.high_final_closed_orbits)。

均值阈值公式以及端点情形同样有显式轨道见证。[均值严格见证](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.mean_strict_orbits) · [均值闭见证](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.mean_closed_orbits) · [均匀严格见证](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.uniform_strict_orbit) · [均匀闭见证](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.uniform_closed_orbit) · [坐标轴闭见证](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.axis_closed_orbit) · [终端见证](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.terminal_orbits)。
:::

若 $t=u$，均匀构型的严格计数为零，坐标轴构型的严格计数为一。取 $d=3$、$c=2/3$，给这两种构型的轨道分布各 $1/2$ 的权重。严格事件概率达到 $1/6$，而闭事件的最小概率为 $1/3$。可见在相同的四阶矩下，两种阈值约定可能具有不同的概率下端点。

与上述均匀球面测度集中和随机电路梯度定律**完全独立**，在算子层析与时频集中分析中还有另一类常被对比的数学问题：**当一个非负实数列 $\lambda : \mathbb{N} \to \mathbb{R}$ 可和且满足有限迹恒等式 $\sum_{j=0}^\infty \lambda_j = \frac{R W}{\pi}$ 时，如何从上界控制它超过给定阈值 $\tau > 0$ 的模式个数？** 在 Lean 模块 `FiniteRankConcentrationModeBound` 中，下面的冻结推论给出了这一**充分计数上界**：任何超过正阈值 $\tau > 0$ 的超水平集 $S_\tau = \{j \in \mathbb{N} \mid \tau \le \lambda_j\}$ 必然是有限集，且其基数受显式上界 $\frac{R W}{\pi \tau}$ 控制。（请务必注意边界：该定理只是一个关于非负可和序列的**充分计数上界**，既不是超水平集有限的必要条件——例如不可和的调和序列 $\lambda_j = \frac{1}{j+1}$ 总和发散，但对每个正阈值 $\tau > 0$ 同样只有有限项满足 $\lambda_j \ge \tau$——也不提供逃离贫瘠高原或保证电路梯度非零的机制，因为有限维密度矩阵天然迹为 $1$，且有限迹预算丝毫不能阻止常数目标函数的梯度恒为零。）

::: {.corollary #cor-finite-trace-mode-budget title="有限迹集中数列的超阈值模式有限性与基数上界" lean="D5/S3/Observer/Tomography/FiniteRankConcentrationModeBound.finite_rank_concentration_mode_bound"}
设实数列 $\lambda : \mathbb{N} \to \mathbb{R}$ 与实数 $R, W, \tau$ 满足：对一切 $j \in \mathbb{N}$ 有 $\lambda_j \ge 0$，$\lambda$ 可和且 $\sum_{j=0}^\infty \lambda_j = \frac{R W}{\pi}$，以及 $\tau > 0$。则超阈值模式集合 $S_\tau = \{j \in \mathbb{N} \mid \tau \le \lambda_j\}$ 为有限集，且

$$
|S_\tau| \le \frac{R W}{\pi \tau}.
$$
:::

::: proof
由非负可和性知 $\lambda_j \to 0$，故对任意 $\tau > 0$ 仅有有限个下标满足 $\tau \le \lambda_j$；在 $S_\tau$ 上求和得 $|S_\tau|\,\tau \le \sum_{j \in S_\tau}\lambda_j \le \sum_{j=0}^\infty \lambda_j = \frac{RW}{\pi}$，除以 $\tau$ 即得上界。完整证明由 Lean 内核检查。
:::

::: {.viz src="eth-horizon-crossover" preset="geometric" height="500"}
**几何谱：过线三根，墙在 8。** 用 [@ex-cluster-shift-and-gradient] 第 5 步的几何谱 $\lambda_j = 2^{-(j+1)}$，总和就是迹预算 $RW/\pi = 1$。琥珀色的阈值 $\tau = \frac{1}{8}$ 下，过线的青色柱子是 $j = 0, 1, 2$ 三根，每根在高度 $\tau$ 处有一道琥珀色刻线，表示它至少付出 $\tau$；三道刻线加起来不超过总预算，所以过线的个数 $3$ 到不了品红的墙 $RW/(\pi\tau) = 8$，这就是 [@cor-finite-trace-mode-budget]。
:::

请严格区分 [@cor-finite-trace-mode-budget] 与随机电路贫瘠高原的边界：[@cor-finite-trace-mode-budget] 不单独假定 $R > 0$ 或 $W > 0$（由 $\lambda_j \ge 0$ 与 $\sum_j \lambda_j = RW/\pi$ 仅蕴含乘积非负 $R W \ge 0$，而不蕴含 $R \ge 0$ 与 $W \ge 0$ 各自非负，例如 $R = -\pi, W = -1$ 同样满足全部前提），它证明的是**给定非负可和序列迹等式 $\sum_j \lambda_j = RW/\pi$ 下的谱超水平集有限计数上界**，既不是可学习性的必要条件，也不是均匀球面测度集中或随机量子电路梯度方差定理本身。

下面的短片把本章的两条冻结结论串在一起：先用左右各转 $90^\circ$ 量出斜率，再看斜率背后投影概率的对易子导数，最后看有限迹预算下的超阈值模式计数。

::: {.film src="slope-from-two-turns"}
**转两下，量出斜率（2 分 30 秒）。** 琥珀色的箭头停在 $\theta = 60^\circ$，高度 $f = \cos\theta = 0.5$ 是重复测许多次的平均值；两支青色的虚线箭头往回、往前各转 $90^\circ$，读出 $0.866$ 与 $-0.866$，两值之差的一半 $-0.866$ 正是白色虚线切线的斜率，箭头转到哪里，差的一半都等于切线的斜率；$\pm 30^\circ$ 的品红弦则缓了 $4.5\%$。墙上的影子与前方四分之一圈的紫色虚线箭头是比方；一扇对合泡利门下的两点规则是文献结果（[@rem-parameter-shift-rule-literature]）。切线背后的一般规则是 [@prop-measurement-gradient-flow]：在 $H = Y/2$、$P = \rho = \lvert 0\rangle\langle 0\rvert$ 的表盘上，$t = \pi/3$（箭头转到 $60^\circ$）时概率的变化率是 $-\sqrt{3}/4 \approx -0.433$，它的两倍就是高度的斜率；生成元换成与投影对易的 $Z/2$，琥珀色的箭头绕紫色的测量轴转，概率始终停在 $0.75$。一块钱分给许多人、最多十人拿到一角是比方；几何谱 $\lambda_j = 2^{-(j+1)}$ 下琥珀色阈值降到 $\tau = \frac{1}{8}$ 时，过线的青色柱子有三根，品红的墙在 $8$（[@cor-finite-trace-mode-budget]）。随机电路的贫瘠高原是文献结果，模式计数拦不住斜率消失；片中数字都是屏幕上的计算。
:::

现在，让我们在下面的五步综合手算实例中，把一次簇态传态、两次正交参数移位、一次球面黎曼下降、$20$ 比特赤道集中概率与有限迹谱计数逐一算透。

::: {.example #ex-cluster-shift-and-gradient title="一次传态、两次移位与一次球面下降"}
1. **两比特簇态测量传态与前馈修正**：取输入态 $\lvert\psi\rangle = a\lvert 0\rangle + b\lvert 1\rangle$、辅助态 $\lvert +\rangle$，施加 $\mathrm{CZ}$ 后在第 1 颗比特上按赤道基 $\lvert\pm_\alpha\rangle = (\lvert 0\rangle \pm e^{i\alpha}\lvert 1\rangle)/\sqrt{2}$ 测量。结果 $s \in \{0, 1\}$ 下第 2 颗比特的未归一化分支态为 $\frac{1}{\sqrt{2}} X^s H \operatorname{diag}(1, e^{-i\alpha})\lvert\psi\rangle$（归一化输入下各分支概率均为 $\frac{1}{2}$）。差全局相位，经泡利前馈修正 $X^s$ 后的输出态为 $H R_z(-\alpha)\lvert\psi\rangle$。特别地，取输入 $\lvert\psi\rangle = \lvert 0\rangle$、$\alpha = \frac{\pi}{3}$，则 $\operatorname{diag}(1, e^{-i\pi/3})\lvert 0\rangle = \lvert 0\rangle$，两个分支经 $X^s$ 修正后均精确给出 $H\lvert 0\rangle = \lvert +\rangle$。在多步计算中，由于 $X R_z(-\beta) = e^{i\gamma} R_z(+\beta) X$，后续测量角必须根据前序测量结果 $s$ 自适应调整符号；一维簇链仅能实现单比特旋转传输，而适当的二维簇态（2D cluster state）才是通用量子计算资源。
2. **单次泡利旋转的精确参数位移手算**：对电路中仅出现一次的泡利旋转 $R_P(\theta) = e^{-i\theta P/2}$（$P = P^*, P^2 = I$），期望值形如 $f(\theta) = c + a\cos\theta + b\sin\theta$，满足精确位移恒等式 $\partial_\theta f(\theta) = \frac{1}{2}[f(\theta + \pi/2) - f(\theta - \pi/2)]$。取 $f(\theta) = \langle 0\rvert R_y(\theta)^* Z R_y(\theta)\lvert 0\rangle = \cos\theta$，在 $\theta = \frac{\pi}{3}$ 处：$f(\pi/3) = \frac{1}{2}$，正向移位 $f(\frac{5\pi}{6}) = -\frac{\sqrt{3}}{2}$，反向移位 $f(-\frac{\pi}{6}) = \frac{\sqrt{3}}{2}$，位移差商给出

   $$
   \partial_\theta f\Bigl(\frac{\pi}{3}\Bigr) = \frac{1}{2}\Bigl(-\frac{\sqrt{3}}{2} - \frac{\sqrt{3}}{2}\Bigr) = -\frac{\sqrt{3}}{2} \approx -0.8660254038,
   $$

   而北极投影概率 $p_0(\theta) = \frac{1 + f(\theta)}{2} = \cos^2(\theta/2)$ 的导数则为 $-\frac{\sqrt{3}}{4}$，其瞬时布洛赫球面速率为 $|\dot{\vv{r}}| = 1$、对应的 Fubini–Study 瞬时速率为 $ds_{\mathrm{FS}}/d\theta = \frac{1}{2}$。（注：若同一参数在多扇门中重复出现，须按链式法则对各偏导数求和；一般非对合生成元则需不同的移位角与权重。此外，本步与下一步手算旨在展示两项参数位移恒等式 [@rem-mbqc-gradients-literature] 与瞬时 Fubini–Study / 球面速率，而非要求纯态列向量满足水平规范正交条件 $\langle\psi(\theta)\mid\psi'(\theta)\rangle = 0$ 的纯态导数定理——虽然对称中心旋转器 $R_y(\theta)\lvert 0\rangle = \bigl(\cos\frac{\theta}{2}, \sin\frac{\theta}{2}\bigr)^\top$ 与 $R_z(\theta)\lvert +\rangle = \frac{1}{\sqrt{2}}\bigl(e^{-i\theta/2}, e^{i\theta/2}\bigr)^\top$ 本身满足 $\langle\psi(\theta)\mid\psi'(\theta)\rangle = 0$，但非对称赤道截面 $\lvert\psi_{\mathrm{eq}}(\theta)\rangle = \frac{1}{\sqrt{2}}\bigl(1, e^{-i\theta}\bigr)^\top$ 在未作全局相位规范对齐前有 $\langle\psi_{\mathrm{eq}}(\theta)\mid\psi'_{\mathrm{eq}}(\theta)\rangle = -\frac{i}{2} \neq 0$，而非对称相对相位参数化 $\lvert\psi_{\mathrm{rel}}(\theta)\rangle = \bigl(\cos\frac{\theta}{2}, e^{i\theta}\sin\frac{\theta}{2}\bigr)^\top$ 则给出 $\langle\psi_{\mathrm{rel}}(\theta)\mid\psi'_{\mathrm{rel}}(\theta)\rangle = i\sin^2\frac{\theta}{2}$（在 $\theta = \frac{\pi}{3}$ 处等于 $\frac{i}{4} \neq 0$）；相比之下，密度矩阵对易子导数 [@prop-measurement-gradient-flow] 天然对任意局部相位选取保持严格不变。）
3. **单位球面上的黎曼自然梯度与单步回缩**：在单位球面 $S^2$ 上取高度势函数 $V(\vv{r}) = r_z = \vv{e}_3 \cdot \vv{r}$，考察点 $\vv{r} = \bigl(\frac{\sqrt{3}}{2}, 0, \frac{1}{2}\bigr) \in S^2$（$V(\vv{r}) = 0.5$）。球面诱导度量下的切空间黎曼梯度为

   $$
   \operatorname{grad}_{S^2} V(\vv{r}) = \vv{e}_3 - r_z \vv{r} = \Bigl(-\frac{\sqrt{3}}{4},\; 0,\; \frac{3}{4}\Bigr), \qquad \norm{\operatorname{grad}_{S^2} V(\vv{r})}^2 = \frac{3}{16} + \frac{9}{16} = \frac{3}{4}.
   $$

   沿精确负梯度流 $\dot{\vv{r}} = -\operatorname{grad}_{S^2} V(\vv{r})$，瞬时能量耗散率为 $\frac{dV}{dt} = -\frac{3}{4}$（对应 [@thm-riemannian-gradient-dissipation] 的被积速率平方）。若做步长 $\eta = 0.1$ 的离散欧拉步并作球面范数回缩（retraction，作为离散数值示意而非 [@thm-riemannian-gradient-dissipation] 中的连续流），得 $\vv{r} - 0.1\operatorname{grad}_{S^2} V(\vv{r}) = \bigl(\frac{21\sqrt{3}}{40}, 0, \frac{17}{40}\bigr)$，模长为 $\frac{\sqrt{403}}{20}$，归一化后得

   $$
   \vv{r}' = \Bigl(\frac{21\sqrt{3}}{2\sqrt{403}},\; 0,\; \frac{17}{2\sqrt{403}}\Bigr) \approx (0.90593576,\; 0,\; 0.42341516),
   $$

   新势能 $V(\vv{r}') \approx 0.42341516 < 0.5$。同时注意，该切空间梯度场 $\operatorname{grad}_{S^2} V(\vv{r}) = \vv{e}_3 - r_z \vv{r}$ 在南北两极 $\vv{r} = \pm \vv{e}_3$（$r_z = \pm 1$）处精确归零，两极孤立驻点指标之和为 $1 + 1 = 2 = \chi(S^2)$——这正是[第十章](ch10-gram-geometry-and-order.md)**庞加莱—霍普夫与偶维球面毛球定理**（文献结果，未在本书形式化；见第十章 [@rem-gram-hairy-ball-literature]）在球面变分优化中的直接显影：由于偶维球面 $S^2$ 上不存在处处非零的光滑切向量场，任何光滑球面代价函数的负黎曼梯度下降流都必然包含梯度为零的驻点（全局极值、局部陷阱或鞍点奇点），无法在整个球面上构造处处无驻点的光滑下降场。
4. **受限实球面 $S^{2^n - 1}$ 上的二阶矩赤道集中算例**：对 $\mathbb{R}^d$（$d = 2^n$）中均匀分布的实单位向量，对称性给出 $\mathbb{E}[x_1^2] = \frac{1}{d}$，从而 $\Pr(|x_1| \ge \varepsilon) \le \frac{1}{d\varepsilon^2}$。取 $n = 20$（$d = 1{,}048{,}576$）、$\varepsilon = 0.1$，得

   $$
   \Pr\bigl(|x_1| \ge 0.1\bigr) \le \frac{100}{1{,}048{,}576} \approx 9.53674316 \times 10^{-5},
   $$

   即至少 $99.9904633\%$ 的测度集中在 $|x_1| < 0.1$ 的赤道带内（此为经典二阶矩/马尔可夫上界，而非已证电路梯度定律）。
5. **冻结有限迹谱预算界的显式实例化**：在 [@cor-finite-trace-mode-budget] 中取几何衰减谱 $\lambda_j = 2^{-(j+1)}$（$j \in \mathbb{N}$），区间半径 $R = \pi$，频率测度 $W = 1$，阈值 $\tau = \frac{1}{8}$。此时 $\sum_{j=0}^\infty \lambda_j = 1 = \frac{R W}{\pi}$，满足 $\lambda_j \ge \frac{1}{8}$ 的下标恰好为 $j \in \{0, 1, 2\}$ 共 $3$ 个模式（$\lambda_0 = \frac{1}{2}, \lambda_1 = \frac{1}{4}, \lambda_2 = \frac{1}{8}$），严格符合上界 $3 \le \frac{R W}{\pi \tau} = 8$。
:::

::: {.viz src="equator-concentration" height="560"}
**赤道集中：完整实验室。** 时间轴是维数 $d = 2^n$（$n$ 从 1 到 20），可以改带宽 $\varepsilon$、重新抽样；小图在对数坐标上画出宽度 $1/\sqrt{d}$、精确的带外份额与马尔可夫上界 $1/(d\varepsilon^2)$。
:::

::: {.remark #rem-mbqc-gradients-literature title="单向量子计算、参数位移、自然梯度与贫瘠高原（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化。** 本章涉及的四项量子计算与变分优化经典文献结论，其严格成立前提与本书形式化定理的职责边界如下：

1. **基于测量的量子计算（MBQC）**（R. Raussendorf & H. J. Briegel, *A one-way quantum computer*, Phys. Rev. Lett. **86**, 5188, 2001, DOI [10.1103/PhysRevLett.86.5188](https://doi.org/10.1103/PhysRevLett.86.5188)）：MBQC 的通用性依赖多体纠缠簇态资源（如二维簇态）、破坏性单比特投影测量、测量结果的固有随机性、泡利副产物修正以及自适应经典前馈。本章冻结引理 [@lemma-measurement-branch-sum] 仅证明记录测量分支权重的总迹守恒，不直接证明量子传态或 MBQC 通用性。
2. **参数位移律（Parameter-Shift Rule）**（M. Schuld, V. Bergholm, C. Gogolin, J. Izaac, & N. Killoran, *Evaluating analytic gradients on quantum hardware*, Phys. Rev. A **99**, 032331, 2019, DOI [10.1103/PhysRevA.99.032331](https://doi.org/10.1103/PhysRevA.99.032331)）：两采样点精确恒等式 $\partial_\theta f(\theta) = \frac{1}{2}[f(\theta + \pi/2) - f(\theta - \pi/2)]$ 要求参数 $\theta$ 仅在单扇门 $e^{-i\theta P/2}$ 中出现一次，且生成元满足厄米对合归一化条件 $P = P^*, P^2 = I$。本章冻结命题 [@prop-measurement-gradient-flow]（与第七章 [@prop-projection-probability-flow] 对应）证明的是无穷小对易子导数 $\operatorname{Re}(i\Tr(\rho_t[H, P]))$ 及其纯实性，而非有限移位两采样公式。
3. **量子自然梯度与 Fubini–Study 度量**（J. Stokes, J. Izaac, N. Killoran, & G. Carleo, *Quantum natural gradient*, Quantum **4**, 269, 2020, DOI [10.22331/q-2020-05-25-269](https://doi.org/10.22331/q-2020-05-25-269)）：在纯态射影流形上，量子自然梯度采用 Fubini–Study 度量（差约定常数因子）。对单比特旋量 $\lvert\psi(\theta, \varphi)\rangle = \cos(\theta/2)\lvert 0\rangle + e^{i\varphi}\sin(\theta/2)\lvert 1\rangle$，Fubini–Study 线元为 $ds_{\mathrm{FS}}^2 = \frac{1}{4}(d\theta^2 + \sin^2\theta\,d\varphi^2) = \frac{1}{4} ds_{S^2}^2$，故在该坐标下单位布洛赫球面梯度与 Fubini–Study 梯度相差因子 $4$；在一般参数化电路中，拉回度量张量可能奇异，需通过商空间或伪逆正则化处理。本章冻结定理 [@thm-riemannian-gradient-dissipation] 在给定负里斯梯度常微分方程的前提下证明有限时间能量耗散恒等式，不证明收敛性、全局极小性或梯度轨迹为测地线。
4. **高维测度集中与贫瘠高原（Barren Plateaus）**（J. R. McClean, S. Boixo, V. N. Smelyanskiy, R. Babbush, & H. Neven, *Barren plateaus in quantum neural network training landscapes*, Nat. Commun. **9**, 4812, 2018, DOI [10.1038/s41467-018-07090-4](https://doi.org/10.1038/s41467-018-07090-4)；以及 M. Cerezo, A. Sone, T. Volkoff, L. Cincio, & P. J. Coles, *Cost function dependent barren plateaus in shallow parametrized quantum circuits*, Nat. Commun. **12**, 1791, 2021, DOI [10.1038/s41467-021-21728-w](https://doi.org/10.1038/s41467-021-21728-w)）：变分量子电路梯度方差指数衰减定理依赖特定的随机电路分布、酉 $2$-设计（unitary $2$-design）近似假设、可观测量的全局/局域性以及电路深度条件。正文中讨论的实振幅单位球面 $S^{2^n - 1}$ 仅是受限状态模型（一般归一化 $n$ 比特复态矢位于实球面 $S^{2^{n+1}-1}$ 上，物理纯态射线则构成复射影空间 $\mathbb{CP}^{2^n - 1}$）。单纯的球面赤道集中或无关的有限迹谱模式计数界（[@cor-finite-trace-mode-budget]）本身均不单独证明随机电路梯度的指数衰减。
:::

---

### 12.4.1 第三部小结：单球已合拢，多球待交织 {#第三部小结单球已合拢多球待交织}

回望第三部《合拢·从面到球》（[第九章](ch09-axes-and-state-addressing.md)至第十二章），我们用经 Lean 4 内核验证的定理级结论，把单量子比特球面从局部坐标轴一路合拢到了硬件脉冲与注意力计算：

- **第九章**从三维空间任意两向量的公共单位法向量（[@lemma-three-axis-normal]）出发，阐明了北极两角寻址 $R_z(\varphi)R_y(\theta)N$，证明了任意两不共线轴生成 $\mathrm{SO}(3)$ 的有限旋转字存在性（[@thm-two-axis-finite-word]），用 Lie–Trotter 公式（[@thm-lie-trotter]）说明两轴极小转动交替进行的极限是生成元相加后的那一次转动，并用有理六轴构造（[@prop-rational-six-axis-cover]）与拓扑六色下界（[@cor-six-colors-necessary]）锁定了球面无正交对开覆盖的最小块数 $6$；
- **第十章**区分了物理操作的时间非对易性（[@prop-static-sequential-separation]）、二维球面毛球/霍普障碍与三维旋转器球 $S^3$ 的全局标架，证明了完整复格拉姆矩阵 $B^*B = A^*A$ 在差一个公共外围幺正变换 $U$ 下唯一重构整族状态（[@thm-gram-unitary-reconstruction]、[@lemma-unit-gram-equality]），用同纬度复内积公式（[@cor-latitude-complex-overlap]）将八分球贝里立体角直接写进了格拉姆矩阵元，并证明三点巴格曼迹等于标量部分加三根布洛赫向量的有向体积（[@thm-qubit-bargmann-bloch]）；
- **第十一章**证明了本征线指数演化（[@lemma-exponential-on-eigenline]）与能量本征态定态不变性（[@thm-hermitian-eigenstate-stationary]），对照旋转参考系与旋波近似下的微波脉冲面积模型（[第十一章](ch11-pulses-and-virtual-z.md) [@rem-rwa-pulse-area-literature]），给出了有序三脉冲积分核的二次迹误差界（[@prop-ordered-pulse-error]），并用信道—海森堡迹拉回恒等式（[@cor-frame-pullback-readout]）衔接了被动虚拟 $Z$ 相位参考更新（[第十一章](ch11-pulses-and-virtual-z.md) [@rem-virtual-z-scheduling-literature]）；
- **第十二章**从记录测量的分支迹守恒（[@lemma-measurement-branch-sum]）与投影概率的对易子导数流（[@prop-measurement-gradient-flow]）出发，解析了基于测量的量子计算（MBQC）与正交参数位移律，建立了黎曼流形负梯度流的精确能量耗散恒等式（[@thm-riemannian-gradient-dissipation]），并界定了高维赤道集中与有限迹谱模式计数界（[@cor-finite-trace-mode-budget]）。

在接下来的**第四部《交织·多球共振》**中，我们将正式跨出单颗布洛赫球的边界，看两颗、三颗乃至 $n$ 颗球如何通过张量积关联平面交织成贝尔纠缠、CHSH $45^\circ$ 余弦破缺、拓扑纠错码与量子算法大一统！
