# 15.1 Grover：两次反射的共同不变平面 {#sec-grover-invariant-plane}

想象在一座拥有 $l$ 个正交房间的巨大迷宫里寻找目标。经典搜寻者每次只能推开一扇门，平均要试 $O(l)$ 次；而量子搜索则从一开始就把单位 $\ell^2$ 范数均匀铺满所有房间（注意：量子态列向量的单位归一化始终是欧氏/希尔伯特 $\ell^2$ 范数 $\sum_i |\psi_i|^2 = 1$，而非函数空间上的上确界 $\sup$ 范数）。

为了将单目标 Grover 搜索与更一般的多列相干子空间放大统一收进同一座定理大厦，源码模块 `CoherentUniformAmplification` 采用了极为优美的块矩阵几何语言。设 $s$（源子空间指标）与 $l$（外部搜索空间指标）为有限可判等类型：

- $J \in M_{l \times s}(\mathbb{C})$ 为源子空间的等距嵌入矩阵（$J^* J = I_s$）；
- $C \in M_{l \times l}(\mathbb{C})$ 为幺正制备矩阵（$C^* C = I_l$），故制备后的源等距算子为 $U = C J \in M_{l \times s}(\mathbb{C})$（满足 $U^* U = J^* C^* C J = I_s$）；
- $P \in M_{l \times l}(\mathbb{C})$ 为标记目标子空间的自伴幂等正交投影矩阵（$P^* = P$，$P^2 = P$）。

何时源子空间中的每个单位叠加态经 $U$ 制备后，在目标投影 $P$ 下享有完全均匀的初始命中率 $p \in (0, 1]$？当且仅当成功投影块 $P U = P(CJ)$ 的格拉姆（Gram）矩阵等于标量矩阵 $p I_s$：

$$
\bigl(P(CJ)\bigr)^* \bigl(P(CJ)\bigr) = (p : \mathbb{C}) \bullet I_s \qquad (0 < p \le 1).
$$

在此均匀成功条件下，我们将 $U = CJ$ 沿着目标投影 $P$ 与失败补投影 $I_l - P$ 分解为归一化成功等距块 $W$ 与归一化失败等距块 $B$：

$$
W = \mathrm{success}(U, P, p) = (\sqrt{p})^{-1}\,P U, \qquad
B = \mathrm{failure}(U, P, p) = (\sqrt{1 - p})^{-1}\,(I_l - P) U,
$$

并定义由“关于目标的相位反射 $I_l - 2P$”与“关于制备态的扩散反射 $2 U U^* - I_l$”复合而成的单步 Grover 迭代算子

$$
\mathrm{iterate}(U, P) = (2 U U^* - I_l)(I_l - 2P),
$$

记初始成功倾角为 $\theta = \arcsin(\sqrt{p})$（故 $\sin\theta = \sqrt{p}$，$\cos\theta = \sqrt{1 - p}$）。下面的定理证明：无论迭代多少步 $n \in \mathbb{N}$，甚至无论外部再张量耦合任何参考系统 $R$，演化始终严丝合缝地锁在由 $W$ 与 $B$ 张成的二维块平面内，每次精确旋转 $2\theta$ 角！

::: {.figure src="ch15-two-reflections"}
**两面镜子合成一次转动。** 取 $N = 8$：墨色的箭头 $U$ 与失败方向 $B$ 成 $\theta$。第一面镜子是 $B$ 轴（$I - 2P$），把 $U$ 翻到下方的灰色虚线箭头；第二面镜子是 $U$ 所在的线（$2UU^* - I$），再把它翻上去，成为琥珀色的 $QU$。两次翻折之后，箭头净转过紫色的 $2\theta$，见 [@thm-grover-uniform-rotation]。
:::

::: {.theorem #thm-grover-uniform-rotation title="相干均匀振幅放大的不变平面算子旋转定理" lean="D5/S3/Quantum/Recovery/CoherentUniformAmplification.uniform_operator_rotation"}
设 $s, l$ 为有限可判等指标类型，$J \in M_{l \times s}(\mathbb{C})$、$C, P \in M_{l \times l}(\mathbb{C})$、$p \in \mathbb{R}$，满足

$$
J^* J = 1, \quad C^* C = 1, \quad P^* = P, \quad P^2 = P, \quad
\bigl(P(CJ)\bigr)^* \bigl(P(CJ)\bigr) = (p : \mathbb{C}) \bullet (1 : M_s(\mathbb{C})), \quad 0 < p \le 1.
$$

令

$$
U := C J, \qquad W := \mathrm{success}(U, P, p), \qquad B := \mathrm{failure}(U, P, p), \qquad \theta := \arcsin(\sqrt{p}).
$$

若 $p = 1$，则 $U = W$；否则（当 $0 < p < 1$ 时），以下结论同时成立：

1. **成功块与失败块的正交等距性**：

   $$
   W^* W = 1, \qquad B^* B = 1, \qquad W^* B = 0;
   $$

2. **$n$ 步迭代的精确正弦—余弦旋转公式及克罗内克伴随不变性**：对一切自然数 $n \in \mathbb{N}$，

   $$
   \mathrm{iterate}(U, P)^n \cdot U = \bigl(\sin((2n + 1)\theta) : \mathbb{C}\bigr) \bullet W + \bigl(\cos((2n + 1)\theta) : \mathbb{C}\bigr) \bullet B,
   $$

   且对任意类型 $z$ 及任意复方阵 $R \in M_z(\mathbb{C})$，

   $$
   \bigl(\mathrm{iterate}(U, P)^n \cdot U\bigr) \otimes_{\mathrm{K}} R = \bigl(\sin((2n + 1)\theta) : \mathbb{C}\bigr) \bullet (W \otimes_{\mathrm{K}} R) + \bigl(\cos((2n + 1)\theta) : \mathbb{C}\bigr) \bullet (B \otimes_{\mathrm{K}} R).
   $$
:::

::: proof
当 $p = 1$ 时，$W = 1^{-1} P U = P U$，且失败块 $(I_l - P)U$ 的格拉姆矩阵为 $U^*(I_l - P)U = I_s - I_s = 0$，故 $(I_l - P)U = 0$，从而 $U = P U = W$。

当 $0 < p < 1$ 时，$\sqrt{p} > 0$ 且 $\sqrt{1 - p} > 0$。由 $(PU)^*(PU) = p I_s$ 立得 $W^* W = p^{-1}(PU)^*(PU) = I_s$；由 $U^* U = I_s$ 与 $P^* = P = P^2$ 得 $((I_l - P)U)^*((I_l - P)U) = U^* U - U^* P U = (1 - p)I_s$，除以 $1 - p$ 即得 $B^* B = I_s$；而 $P(I_l - P) = 0$ 直接给出 $W^* B = 0$（结论 1）。

注意到初始分解为 $U = P U + (I_l - P)U = \sin\theta\,W + \cos\theta\,B$（这对应 $n = 0$ 时 $(2n + 1)\theta = \theta$ 的基底情形）。因为 $P W = W$ 且 $P B = 0$，第一次反射 $(I_l - 2P)$ 将 $W$ 反号为 $-W$、保持 $B$ 不变；接着计算 $U^* W = \sin\theta\,I_s$ 与 $U^* B = \cos\theta\,I_s$，第二次反射 $(2U U^* - I_l)$ 将 $W$ 与 $B$ 变换为二倍角三角组合，合起来使单步算子 $Q = \mathrm{iterate}(U, P)$ 在 $\{W, B\}$ 上精确执行角度为 $2\theta$ 的平面旋转：

$$
Q W = \cos(2\theta)\,W - \sin(2\theta)\,B, \qquad Q B = \sin(2\theta)\,W + \cos(2\theta)\,B.
$$

对 $n \in \mathbb{N}$ 归纳并应用和角公式 $\sin((2n+1)\theta)\cos(2\theta) + \cos((2n+1)\theta)\sin(2\theta) = \sin((2n+3)\theta)$ 及余弦和角公式，即得 $Q^n U = \sin((2n+1)\theta)W + \cos((2n+1)\theta)B$。最后对等式两端右作 $\otimes_{\mathrm{K}} R$，由克罗内克积的线性分配律立即得出带参考矩阵 $R$ 的扩展恒等式（结论 2）。完整证明由 Lean 内核检查。
:::

请结合图 15 面板 I 体会 [@thm-grover-uniform-rotation] 的三条关键边界：

1. **必须保留 $p = 1$ 的独立分支**：当初始状态已经百分之百落在目标子空间内（$p = 1$）时，失败分母 $\sqrt{1 - p} = 0$，此时无须定义失败基向量 $B$，定理直接给出 $U = W$；而当 $0 < p < 1$ 时，$n = 0$ 自动还原初始正交分解 $U = \sin\theta\,W + \cos\theta\,B$。
2. **多源列时的块平面几何**：当源空间只有一列（$|s| = 1$，标准单初态 Grover 搜索）时，$W$ 与 $B$ 是两根正交单位列向量，张成一个二维平面；当 $|s| > 1$ 时，$W, B \in M_{l \times s}(\mathbb{C})$ 各自包含 $|s|$ 根正交列向量，第 $j$ 列的成功分量 $W_{\cdot, j}$ 与失败分量 $B_{\cdot, j}$ 张成属于该列的二维不变平面，全部 $|s|$ 个二维平面在 $\mathrm{iterate}(U, P)$ 下以完全相同的角速度 $2\theta$ 同步旋转（绝非把整个多列算子压进单一的二维希尔伯特空间）。
3. **整数步数 $n \in \mathbb{N}$ 的离散过冲（overshoot）**：因为步数 $n$ 只能取自然数，转角 $(2n + 1)\theta$ 是离散跳变的。当 $p = 1/N \ll 1$ 时，$\theta = \arcsin(1/\sqrt{N}) \approx 1/\sqrt{N}$，令 $(2n + 1)\theta \approx \pi/2$ 给出著名的 $n \approx \frac{\pi}{4}\sqrt{N}$ 步复杂度；但当 $p = 1/N$ 且整数 $N \ge 2$ 时，只有 $N = 4$（$\theta = \pi/6$，首次在 $n = 1$）能精确命中 $\sin^2((2n+1)\theta) = 1$；一般地，对满足 $0 \le p < 1$ 的有理数 $p$，例如 $N$ 项中有 $M < N$ 项被标记时的 $p = M/N$，第 $n$ 步精确命中当且仅当 $p = 1/4$ 且 $n$ 除以 $3$ 余 $1$（[`grover_amplitude_denominators`](lean:D5/S3/Quantum/Dynamics/GroverBand/GroverAmplitudeDenominators.grover_amplitude_denominators)，`LEAN ✓`；条件 $p = 1/4$ 即 Z. Diao, *Phys. Rev. A* **82**, 044301, 2010, [10.1103/PhysRevA.82.044301](https://doi.org/10.1103/PhysRevA.82.044301)，主定理 1）。对 $N \ge 3$，首峰在第 $\lfloor\pi/(4\theta)\rfloor$ 步，$N \ne 4$ 时它离必中总差一点。由 $\sin\theta < \theta < \tan\theta$ 得 $\frac{\pi}{4}\sqrt{N-1} < \frac{\pi}{4\theta} < \frac{\pi}{4}\sqrt{N}$，两端相差不到 $1$，所以常用的 $\lfloor\frac{\pi}{4}\sqrt{N}\rfloor$ 或与它相等，或恰好多走一步；多走一步的最小例子是 $N = 26$，首峰在第 $3$ 步，估算却给出 $4$（`手工推导`）。

::: {.viz src="grover-reflections" preset="sqrt" height="500"}
**$\frac{\pi}{4}\sqrt{N}$ 步爬到顶。** $N = 256$ 时每一步只转 $2\theta \approx 7.17^\circ$，十二段紫色的小弧把琥珀色的箭头从 $3.6^\circ$ 送到 $89.6^\circ$，成功概率 $0.99995$；十二正是 $\frac{\pi}{4}\sqrt{256} \approx 12.57$ 附近第一个峰的步数。
:::

整数步只能逼近 $\pi/2$：走过了最佳步数，箭头就会转过头。

::: {.viz src="grover-reflections" preset="over" height="500"}
**整数步会转过头。** $N = 8$ 再走第 $3$ 步：箭头转到 $7\theta \approx 144.9^\circ$，青色的影子缩回 $0.575$，成功概率从 $0.945$ 掉到 $0.330$；右边的柱子先升后降，第 $2$ 根最高。
:::

如何在已知 $p$ 时借辅助硬币旋转彻底消除这一过冲残差，将在[第十六章](ch16-qsvt-walks-and-compilation.md) [@cor-exact-source-query-count] 中严格解决。

::: {.film src="grover-two-mirrors"}
**两面镜子，一次转动（2 分 22 秒）。** 青色的两条镜线夹角 $30^\circ$，白色的图形先后各照一次，成为琥珀色的像，净转过紫色的 $60^\circ$——两次翻折合成一次转动，转角是夹角的两倍。四个盒子藏一个奖品：起点每格振幅都是 $\tfrac12$，偏离失败方向 $B$ 正好 $\theta = 30^\circ$；第一面镜子 $I - 2P$ 把品红的奖品柱变号，第二面镜子 $2UU^* - I$ 让各柱绕平均值 $\tfrac14$ 翻折，$(\tfrac12, \tfrac12, \tfrac12, \tfrac12) \to (-\tfrac12, \tfrac12, \tfrac12, \tfrac12) \to (1, 0, 0, 0)$，琥珀色的箭头从 $30^\circ$ 转到 $90^\circ$。一般规律是 [@thm-grover-uniform-rotation]：$p < 1$ 时 $n$ 步之后态恰在 $(2n+1)\theta$，$p = 1$ 时起点就是成功块。继续转，四个盒子的命中率依次是 $\tfrac14, 1, \tfrac14, \tfrac14, 1$：过了顶，下一步就往回走，要转回来才再到顶。$N = 100$ 时第一个峰的最佳整数步是 $n = 7$，$15\theta \approx 86.1^\circ$，命中率约 $0.995$，而 $\frac{\pi}{4}\sqrt{N}$ 只是在定理之上的估算；一个奖品藏在 $N > 1$ 个盒子里时，除 $N = 4$ 外整数步都不能正好命中，这据 Niven 定理（文献结果）。定理那一场左边的轨道按示意角 $\theta = 11^\circ$ 画。无结构搜索至少要 $\Omega(\sqrt{N})$ 次预言机查询，这是文献结果，本书没有形式化；“搜索是转动”是标为 ARGUED 的诠释。片中数字都是屏幕上的计算。
:::

想一面一面地亲手照这两面镜子，可以打开下面的完整实验室：

::: {.viz src="grover-reflections" height="560"}
Grover 两次反射的完整实验室：拖动镜 2 上的初始态改 $\theta$，换 $N$，用 ← → 一面一面地照镜子；右边的柱子是每一步之后的成功概率 $\sin^2((2n+1)\theta)$（[@thm-grover-uniform-rotation]）。查询下界 $\Omega(\sqrt{N})$ 是文献结果，未在本书形式化。
:::

有一个标记项时，可以用有理数重跑这些迭代。把实际的标记项和每个非标记项的振幅分别写为 $a/\sqrt N$ 和 $b/\sqrt N$。初始 $(a,b)=(1,1)$。先翻转标记项的符号，再绕平均值反射，得到

$$
(a,b)\longmapsto
\left(\frac{(N-2)a+2(N-1)b}{N},\;
      \frac{-2a+(N-2)b}{N}\right).
$$

成功概率是 $p_j=a_j^2/N$。用这个递推作精确比较，$N=64$ 时，第 $0$ 至 $6$ 步均满足 $a_j^2+63b_j^2=64$。第 $6$ 步有 $p_6>996/1000$，且 $p_5,p_7,p_{18}<p_6<p_{31}$。$N=4096$ 时，$p_{12}<15/100$。

先升后降对每个 $N\ge3$ 都成立。记 $\theta=\arcsin(1/\sqrt N)$、$j^*=\lfloor\pi/(4\theta)\rfloor$，则 $p_0<p_1<\cdots<p_{j^*}$，$p_{j^*+1}<p_{j^*}$，且 $p_{j^*}>1-\frac1N$（`手工推导`）。不严格的界 $p_{j^*}\ge1-\frac1N$ 见 M. Boyer, G. Brassard, P. Høyer, and A. Tapp, *Fortschr. Phys.* **46**, 493–505, 1998, [arXiv:quant-ph/9605034](https://arxiv.org/abs/quant-ph/9605034)，式（3）之后（`文献结果，未在本书形式化`）。$N=64$ 与 $N=4096$ 的首峰分别在第 $6$ 步和第 $50$ 步。

理由如下。由 $p_j=\sin^2((2j+1)\theta)$ 得 $p_{j+1}-p_j=\sin(2\theta)\sin(4(j+1)\theta)$。它在 $4(j+1)\theta<\pi$ 时为正，在 $\pi<4(j+1)\theta<2\pi$ 时为负，而 $4(j^*+1)\theta$ 落在后一段。只剩 $4(j+1)\theta=\pi$ 这一种并列要排除。记 $D=N/\gcd(N,4)$、$r=4/\gcd(N,4)$，则 $q_j=D^ja_j$ 满足 $q_0=1$、$q_1=3D-r$、$q_{j+1}=(2D-r)q_j-D^2q_{j-1}$，都是整数。对 $D$ 的每个素因子取模，$q_j\equiv(-r)^j\not\equiv0$，所以 $a_j$ 的既约分母恰为 $D^j$。$N\ge3$ 且 $N\ne4$ 时 $D>1$，任意两步的 $\lvert a_j\rvert$ 都不同，成功概率也就两两不等，没有并列。$N=4$ 时 $4(j+1)\theta=\frac{2\pi}{3}(j+1)$，也不等于 $\pi$。最后，没有并列说明 $\pi/(4\theta)$ 不是整数，于是 $(2j^*+1)\theta$ 与 $\pi/2$ 相差小于 $\theta$，失败概率小于 $\sin^2\theta=\frac1N$。

## 角度不确定时，如何固定 Grover 迭代次数 {#sec-grover-angle-band}

如果必须在知道精确初始角之前选定迭代次数，初始角区间 $[\theta_0-h,\theta_0+h]$ 经 $n$ 次普通 Grover 迭代后，会变成半宽为 $(2n+1)h$ 的角度区间。某个次数虽然把名义角送到成功率的峰顶，放大的角度偏差却可能使更少的迭代更稳妥。

::: {.theorem #thm-grover-band-minimum title="固定 Grover 迭代次数的最坏情形成功率" lean="D5/S3/Quantum/Dynamics/GroverBandMinimax.attained_band_minimum"}
设 $h\ge0$。对 $n$ 次普通 Grover 迭代，乘子 $d=2n+1$，角为 $\theta$ 时的成功概率是 $\sin^2(d\theta)$。记 $\delta_d$ 为 $d\theta_0$ 到最近成功峰 $\pi/2+k\pi$（$k\in\mathbb Z$）的距离。允许角度区间上的最小成功概率为

$$
\cos^2\!\left(\min\{\pi/2,\delta_d+dh\}\right).
$$

这个最小值可以取到。
:::

::: proof
如果展宽后的区间仍位于最近成功峰所在的一瓣内，离峰更远的端点给出最小值。如果区间到达这一瓣的边界，就包含一个成功振幅为零的角。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-grover-band-critical-width title="名义精确 Grover 方案的临界角宽" lean="D5/S3/Quantum/Dynamics/GroverBandMinimax.rational_deviation D5/S3/Quantum/Dynamics/GroverBandMinimax.optimal_iff_affine_minimizer D5/S3/Quantum/Dynamics/GroverBandMinimax.critical_denominator D5/S3/Quantum/Dynamics/GroverBandMinimax.critical_schedule"}
设 $h>0$，且整个角度区间包含于 $(0,\pi/2)$。令 $\theta_0=p\pi/(2q)$，其中 $p<q$ 为互素的正奇数。记 $M=(q-1)/2$，并令 $b\in\{1,\ldots,M\}$ 为满足 $pb\equiv\pm1\pmod q$ 的唯一整数。

令 $R_m=\min\{mp\bmod q,\;q-(mp\bmod q)\}$，即 $mp$ 到最近 $q$ 的倍数的距离。全部最优乘子恰为 $d=q-2m$，其中 $m$ 在 $0,\ldots,M$ 中使下式最小

$$
R_m-\frac{2qhm}{\pi}.
$$

名义上精确命中的乘子 $q$ 在半宽小于

$$
h_*=\frac{\pi}{2qb}
=\frac{\pi}{2}\min_{\substack{1\le m\le M\\ k\in\mathbb Z}}
\left|\frac pq-\frac km\right|
$$

时唯一最优。如果 $h=h_*$ 仍在允许范围内，全部最优乘子恰为 $q-2jb$，其中 $0\le j\le\lfloor M/b\rfloor$。当 $h>h_*$ 时，$q$ 失去最优性。若 $p=1$，临界宽度等于允许半宽的上边界。
:::

::: proof
乘子 $q$ 使展宽后的区间中心落在峰顶。如果 $qh<\pi/2$，每个更大的乘子都因展宽量更大而严格落后于 $q$。若 $qh\ge\pi/2$，它们的最坏成功率已经为零，而乘子 $1$ 的最坏成功率仍为正。

对剩余的乘子 $d=q-2m$，名义偏差为 $\pi R_m/q$，截断前的角半径是 $qh+(\pi/q)(R_m-2qhm/\pi)$。乘子 $1$ 有正的保证，因此最小半径小于 $\pi/2$，所有最优方案都由上式确定。由 $bp\equiv\pm1\pmod q$ 可知 $m\equiv\pm bR_m\pmod q$。因为 $m\le M$，取最小绝对余数给出 $m\le bR_m$。等号要求 $m$ 是 $b$ 的倍数。反过来，若 $m=jb\le M$，则 $mp\equiv\pm j\pmod q$ 且 $j\le M$，所以 $R_m=j$。把这个等号条件代入比较式，得到临界宽度和全部并列方案。
:::

取 $\theta_0=3\pi/10$，记 $x=10h/\pi$。三个候选乘子 $5,3,1$ 的比较值分别是 $0,2-x,1-2x$。允许的半宽满足 $h<\pi/5$，所以 $x<2$，乘子 $3$ 从不取到最小值。另外两项在 $x=1/2$ 相交，即 $h=\pi/20$。半宽小于它时，迭代两次最优。超过它时，直接测量初态最优。临界点处两种方案的保证相同。

## 对称角度区间上的随机迭代次数 {#sec-grover-randomized-band}

在单次运行开始前，可以按给定的概率分布抽取迭代次数，抽取独立于初始角度。我们先对迭代次数求平均成功率，再在允许的角度里取最小值。角度区间以 $\pi/4$ 为中心时，变量 $x=\cos(2\theta)$ 恰好遍历 $[-a,a]$，其中 $a=\sin(2h)$。

::: {.theorem #thm-grover-randomized-band title="唯一最优的 Grover 迭代次数分布" lean="D5/S3/Quantum/Dynamics/GroverBand/GroverRandomizedBand.minimax"}
设 $0<h<\pi/4$，$\theta\in[\pi/4-h,\pi/4+h]$，允许的迭代次数为 $j=0,\ldots,N$。记 $d=2N+1$、$a=\sin(2h)$，用 $T_k(\cos t)=\cos(kt)$ 表示切比雪夫多项式。唯一最优的分布取下式在 $T_{2j+1}(x)$ 上的系数为抽到 $j$ 次的概率。

$$
\frac{T_d(x/a)}{T_d(1/a)}.
$$

它的平均成功率能达到的最小值为 $\bigl(1-1/T_d(1/a)\bigr)/2$。若 $N=0$，只抽到零次，最小值为 $(1-a)/2$。
:::

::: {.proof #pf-grover-randomized-band}
设各次数的权重为 $w_j$。倍角公式给出平均成功率 $(1-q(x))/2$，其中 $q(x)=\sum_j w_jT_{2j+1}(x)$ 且 $q(1)=1$。因为 $q$ 是奇多项式，它在 $[-a,a]$ 上的最大值也是它的绝对值的最大值。

取 $d+1$ 个插值点 $x_i=a\cos(i\pi/d)$。在区间外的点 $1$ 求值时，拉格朗日权重的符号依次为 $(-1)^i$。由 $T_d(x_i/a)=(-1)^i$ 得到这些权重的绝对值之和为 $T_d(1/a)$。因此 $q(1)=1$ 迫使 $q$ 的绝对值的最大值至少为 $1/T_d(1/a)$。等号要求每个节点都满足 $q(x_i)=(-1)^i/T_d(1/a)$，这些值唯一确定 $q$。

还要验证这些系数确实是概率。求导和乘以 $x$ 都保持切比雪夫系数非负。前者由 $T'_k=kU_{k-1}$ 及 $U_{m+2}=U_m+2T_{m+2}$ 得到，其中 $U_m$ 是第二类切比雪夫多项式。后者来自 $2xT_k=T_{k+1}+T_{k-1}$（$k\ge1$）和 $xT_0=T_1$。令 $t=1/a-1>0$，把 $T_d((1+t)x)$ 展开成 $x^r T_d^{(r)}(x)$ 的非负线性组合。只有不超过 $d$ 的奇数阶有系数。除以正的区间外函数值后，系数仍然非负，代入 $x=1$ 得到它们的和为一。完整证明由 Lean 内核检查。
:::

例如，取 $a=3/5$、$N=1$。由 $T_3(x)=4x^3-3x$ 可算出零次和一次的权重分别为 $48/73$ 和 $25/73$。最坏情况下的平均成功率为 $169/365$。

## 非对称区间上的精确截断阈值 {#sec-grover-asymmetric-cutoff}

沿用 [@thm-grover-randomized-band] 的坐标 $x=\cos(2\theta)$。固定右端 $a$，把对称区间 $[-a,a]$ 的左端移到 $-b$。最优迭代分布会在什么时候改变？

::: {.theorem #thm-grover-asymmetric-cutoff title="对称最优分布的精确截断阈值" lean="D5/S3/Quantum/Dynamics/GroverBand/GroverAsymmetricCutoff.clipping_threshold"}
设 $0<a<1$、$0\le b\le a$，迭代次数取 $0,\ldots,N$，其中 $N$ 是正整数。令 $d=2N+1$。对称区间的最优分布在 $[-b,a]$ 上的最低成功率仍是 $\bigl(1-1/T_d(1/a)\bigr)/2$，并在 $x=a$ 取到。若 $b\ge a\cos(\pi/d)$，它是唯一达到这一保证的分布。若 $b<a\cos(\pi/d)$，存在一个分布能严格提高整个区间上的最低成功率。
:::

::: {.proof #pf-grover-asymmetric-cutoff}
记 $y_i=a\cos(i\pi/d)$，$s_i=(-1)^iy_i$，其中 $0\le i\le N$。对称最优多项式 $T_d(x/a)/T_d(1/a)$ 的最大值在这些 $s_i$ 处取到。最靠左的是 $s_1$，而 $s_0=a$ 总在区间内，所以截断后该分布的保证值仍在 $a$ 处取到。

任意候选多项式 $q$ 都是奇函数，可写为 $q(x)=xR(x^2)$。在 $y_i^2$ 上对 $R$ 作 Lagrange 插值，可把 $q(1)$ 写成 $q(s_i)$ 的加权和。分母中恰有 $i$ 个负因子，与 $s_i$ 的符号抵消，因此各权重都严格为正。只要所有 $s_i$ 都保留，归一化 $q(1)=1$ 就迫使达到同一保证的候选在每个 $s_i$ 处与对称多项式相等。插值决定整个多项式，因而也决定分布。

如果 $s_1$ 已被截掉，就在每个其余插值点指定扰动值 $-1$，再选取 $s_1$ 处的扰动值，使加权和为零。这个奇多项式扰动保留 $q(1)=1$，并降低区间内的所有原最大值。连续性和区间的紧致性保证充分小的正步长能严格降低整个区间的最大值。对称分布的各项权重严格为正，这来自伸缩的泰勒展开中一阶项的恒等式 $xU_{2N}=T_d+2\sum_{j=0}^{N-1}T_{2j+1}$。因此可取足够小的步长让扰动后的权重仍构成概率分布。完整证明由 Lean 内核检查。
:::

当 $N=1$、$a=3/5$ 时，阈值为 $3/10$。若截到 $b=1/5$，取零步的概率为 $13/20$，一步为 $7/20$，最低成功率为 $291/625$，高于对称最优分布的 $169/365$。
