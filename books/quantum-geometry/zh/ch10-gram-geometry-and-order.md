# 第十章 “两两比较，永远一致，顺序无关”：消解非对易之惑与贝里相位 {#两两比较永远一致顺序无关消解非对易假象与贝里相位}

> *“我总感觉量子的本质就是, 两两比较, 永远一致, 顺序无关”*

初读章首这句格言，任何受过标准量子力学训练的人都会本能地跳起来反驳：**“怎么可能顺序无关？！量子力学和经典力学最大的区别，不就是算符不对易 $AB \neq BA$ 吗？在三维球面上，先绕 $X$ 轴转 $90^\circ$ 再绕 $Y$ 轴转 $90^\circ$，和先绕 $Y$ 轴转 $90^\circ$ 再绕 $X$ 轴转 $90^\circ$，明明停在完全不同的终点！沿着球面三角形走一圈回来，还会凭空多出一个与路径取向有关的贝里几何相位（Berry phase）！”**

这场看似针锋相对的冲突，其实戳破了量子基础中最容易被混为一谈的两件事：**在时间里依次改造状态的物理动作序列**，与**在固定时刻记录一族状态彼此内积关系的全局格拉姆（Gram）账本**。

本章将用四节篇幅把这两者的边界彻底厘清：

1. **球面上的主动旋转与投影快门确实不对易**（$R_x R_y \neq R_y R_x$，$P_0 P_+ \neq P_+ P_0$），而闭合回路的贝里立体角和乐与三点巴格曼不变量对照见 [@rem-berry-pancharatnam-holonomy-literature]；
2. **时序测量仪器一旦丢弃算符回作用、只看静态效应元，就会漏掉真实的先后顺序差异**（[@prop-static-sequential-separation] 给出一个零假设的 $2\times 2$ 精确反例，把“概率为 $0$”与“概率为 $1$”当场分开）；
3. **为什么局部球面坐标卡总显得依赖路径？** 二维基球面 $S^2$ 上的切丛/主圆丛拓扑障碍与三维旋转器球 $S^3$ 全局左不变标架的对比归纳于文献注记 [@rem-hopf-dirac-monopole-literature] 与 [@rem-gram-hairy-ball-literature]；
4. **什么才是真正的“两两比较，永远一致，顺序无关”？** 当我们保留带标签的**完整复格拉姆内积矩阵** $G_{ij} = \langle\psi_i, \psi_j\rangle$（连同复相位，而非仅仅模平方 $|G_{ij}|^2$）时，无论按什么下标顺序去读取或核对这张两两比较表，它都在差一个公共外围幺正变换 $U$ 的意义下唯一重构出整族量子态的全局几何配置（[@thm-gram-unitary-reconstruction] 与 [@lemma-unit-gram-equality]），而三点循环内积乘积 $\Delta = G_{01}G_{12}G_{20}$ 的复相位本身也直接保存在 $G$ 中（与贝里相位的对照见 [@rem-berry-pancharatnam-holonomy-literature]）！

::: {.figure src="ch10-overview"}
**图 10。** 本章地图：第 I 栏，从北极 $N$ 出发的两条琥珀色弧，先绕 $Y$ 再绕 $X$ 落到 $+X$，先绕 $X$ 再绕 $Y$ 落到 $-Y$，两个终点相隔 $90^\circ$；第 II 栏，左边球面上青色的小箭头在南北两极缩成零（紫色的圈，文献结果，未在本书形式化），右边虚线的小圆示意旋转器球 $S^3$，处处带着紫色的标架；第 III 栏，[@ex-octant-berry-gram] 中三个态的完整复格拉姆表，青色的格子是两两复内积（[@thm-gram-unitary-reconstruction]）。
:::

## 10.1 球面转序与贝里立体角 {#sec-spherical-order-and-berry}

让我们先正视非对易几何动作的客观存在，绝不用含糊的哲学辞令去抹杀它。

拿手边的书本或图 10 左栏的布洛赫球做一次右手主动旋转测试。设初态指向北极 $\vv{e}_3 = (0, 0, 1)$：

- 若**先绕 $Y$ 轴转 $+90^\circ$、再绕 $X$ 轴转 $+90^\circ$**，第一步 $R_y(\pi/2)\vv{e}_3 = \vv{e}_1$ 把北极拉到正东赤道极 $+X$，第二步绕 $+X$ 轴自转对已经在 $+X$ 轴上的向量不起作用，终点稳稳停在 $\vv{e}_1 = (1, 0, 0)$：

  $$
  R_x(\pi/2)\,R_y(\pi/2)\,\vv{e}_3 = \vv{e}_1.
  $$

- 反过来，若**先绕 $X$ 轴转 $+90^\circ$、再绕 $Y$ 轴转 $+90^\circ$**，第一步 $R_x(\pi/2)\vv{e}_3 = -\vv{e}_2$ 把北极拉到 $-\vv{e}_2$，第二步绕 $Y$ 轴旋转对已经在 $\pm\vv{e}_2$ 轴上的向量同样不起作用，终点却停在了 $-\vv{e}_2 = (0, -1, 0)$：

  $$
  R_y(\pi/2)\,R_x(\pi/2)\,\vv{e}_3 = -\vv{e}_2 \neq \vv{e}_1!
  $$

::: {.viz src="berry-loop" preset="order" height="500"}
**同样两次转动，换个次序就停在别处。** 从北极出发，先绕 $Y$ 再绕 $X$ 的琥珀色点停在 $+X$，先绕 $X$ 再绕 $Y$ 的停在 $-Y$，两者相隔 $90^\circ$。第二步里两个点都不动，贴在点上的琥珀色箭头却各转了 $90^\circ$。
:::

同样，取北极投影算子 $P_0 = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ 与正东赤道投影算子 $P_+ = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$，直接相乘得

$$
P_0 P_+ = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix} \neq \frac{1}{2}\begin{pmatrix} 1 & 0 \\ 1 & 0 \end{pmatrix} = P_+ P_0.
$$

::: {.figure src="ch10-shutter-order"}
**两道快门换个次序，箭头停在不同的线上。** 画的是态矢所在的实平面，青色的 $\lvert 0\rangle$ 与 $\lvert +\rangle$ 两条线相差 $45^\circ$（在布洛赫球上相差 $90^\circ$）。同一支灰色的 $v$，左栏先投到 $\lvert +\rangle$ 线、再投到 $\lvert 0\rangle$ 线，琥珀色的 $P_0P_+v$ 停在水平线上；右栏次序相反，琥珀色的 $P_+P_0v$ 停在斜线上，而且短得多。
:::

更进一步，闭合球面回路上的几何和乐与三顶点复内积不变量之间的经典对应关系汇总如下（[@rem-berry-pancharatnam-holonomy-literature]）。

::: {.remark #rem-berry-pancharatnam-holonomy-literature title="八分球贝里几何相位与巴格曼辐角的立体角解读（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化。** 如果让自旋状态沿着球面八分球大圆三角形 $N(\vv{e}_3) \to +X(\vv{e}_1) \to +Y(\vv{e}_2) \to N(\vv{e}_3)$ 走完一圈闭合回路（立体角 $\Omega = \frac{\pi}{2}$，占整球立体角 $4\pi$ 的八分之一），虽然三维实方向向量 $\vv{r}$ 回到了北极原点 $N$，但悬挂在它头顶的二维复旋量却攒下了一个无法消去的几何和乐角——在自旋朝上本征支的标准约定下，**贝里几何相位**（Berry, 1984；Simon, 1983）等于有向立体角的负一半：

$$
\gamma_B = -\frac{\Omega}{2} = -\frac{\pi}{4}.
$$

这个相位并不只能靠沿连续路径积分微分方程来刻画：只要保留三颗顶点态矢 $\psi_0, \psi_1, \psi_2$ 两两之间的**复内积** $G_{ij} = \langle\psi_i, \psi_j\rangle$，三点循环巴格曼不变量（Bargmann, 1964；Pancharatnam, 1956）

$$
\Delta(\psi_0, \psi_1, \psi_2) = \langle\psi_0, \psi_1\rangle\langle\psi_1, \psi_2\rangle\langle\psi_2, \psi_0\rangle = G_{01} G_{12} G_{20}
$$

在每个顶点各自乘上任意局部相位 $\psi_k \mapsto e^{i\alpha_k}\psi_k$ 时严格保持不变（因为 $e^{-i\alpha_0}e^{i\alpha_1}\cdot e^{-i\alpha_1}e^{i\alpha_2}\cdot e^{-i\alpha_2}e^{i\alpha_0} = 1$），而它的复辐角按 $\gamma_B \equiv -\arg\Delta = -\frac{\Omega}{2} \pmod{2\pi}$ 直接编码了球面测地三角形的几何相位（更多微分拓扑文献细节见章末 [@rem-gram-hairy-ball-literature]）。

其中 $\Delta$ 本身——它的布洛赫形式，以及八分球回路上的值 $\frac{1+i}{4}$——已不是文献结果，见下文 [@thm-qubit-bargmann-bloch]；仍属文献结果的是辐角与立体角、贝里相位之间的对应。
:::

::: {.viz src="berry-loop" preset="octant" height="500"}
**八分之一球。** 青色的回路 $N \to +X \to +Y \to N$ 圈住品红的面积 $\Omega = \frac{\pi}{2}$。琥珀色的箭头沿回路搬运一圈，回到 $N$ 时比虚线的出发方向转了 $\frac{\pi}{2}$；右下角青色的指针是相邻内积连乘积 $\Delta = \frac{1+i}{4}$ 的相位 $\frac{\pi}{4}$，正是这块面积的一半。转角、相位与面积的一般对应是上面的文献结果，未在本书形式化；$\Delta$ 的值本身见下文 [@thm-qubit-bargmann-bloch]。
:::

**乘积的模与辐角各从哪里来。** 由第 3 章的 [@thm-rank-one-chain-trace]，三点巴格曼乘积就是三个投影算子按序相乘后的迹：$\Delta = \langle\psi_0, \psi_1\rangle\langle\psi_1, \psi_2\rangle\langle\psi_2, \psi_0\rangle = \Tr(P_0 P_1 P_2)$，其中 $P_k = \lvert\psi_k\rangle\langle\psi_k\rvert$。单比特的每个投影都写成 $P = \frac{1}{2}(I + \vv{r}\cdot\vv{\sigma})$，于是这个迹可以完全用三根布洛赫向量读出来。

::: {.theorem #thm-qubit-bargmann-bloch title="单比特三点巴格曼迹：标量部分加有向体积" lean="D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.triple_bargmann_bloch D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.explicit_qubit_orientation"}
对 $\vv{r} = (r_x, r_y, r_z) \in \mathbb{R}^3$，令

$$
P(\vv{r}) = \frac{1}{2}\begin{pmatrix} 1 + r_z & r_x - i\,r_y \\ r_x + i\,r_y & 1 - r_z \end{pmatrix} = \frac{1}{2}\bigl(I + \vv{r}\cdot\vv{\sigma}\bigr).
$$

1. 对任意 $\vv{a}, \vv{b}, \vv{c} \in \mathbb{R}^3$，

   $$
   \Tr\bigl(P(\vv{a})\,P(\vv{b})\,P(\vv{c})\bigr) = \frac{1 + \vv{a}\cdot\vv{b} + \vv{b}\cdot\vv{c} + \vv{c}\cdot\vv{a}}{4} + i\,\frac{\vv{a}\cdot(\vv{b}\times\vv{c})}{4}.
   $$

2. 特别地，$\Tr\bigl(P(\vv{e}_3)\,P(\vv{e}_1)\,P(\vv{e}_2)\bigr) = \frac{1+i}{4}$，$\Tr\bigl(P(\vv{e}_3)\,P(\vv{e}_1)\,P(-\vv{e}_2)\bigr) = \frac{1-i}{4}$。

结论 1 不要求 $\vv{a}, \vv{b}, \vv{c}$ 是单位向量；只有单位向量给出的 $P(\vv{r})$ 才是投影算子。
:::

::: proof
Lean 把三个 $2\times 2$ 矩阵逐项相乘、取迹，再用 $i^2 = -1$ 合并同类项。同一计算可以用泡利乘法表 $\sigma_j\sigma_k = \delta_{jk}I + i\sum_l \varepsilon_{jkl}\sigma_l$ 紧凑地写出（手工推导）：

$$
\begin{aligned}
(I + \vv{a}\cdot\vv{\sigma})(I + \vv{b}\cdot\vv{\sigma}) &= (1 + \vv{a}\cdot\vv{b})\,I + \bigl(\vv{a} + \vv{b} + i\,\vv{a}\times\vv{b}\bigr)\cdot\vv{\sigma}, \\
\Tr\bigl[(I + \vv{a}\cdot\vv{\sigma})(I + \vv{b}\cdot\vv{\sigma})(I + \vv{c}\cdot\vv{\sigma})\bigr] &= 2\bigl[1 + \vv{a}\cdot\vv{b} + (\vv{a} + \vv{b})\cdot\vv{c} + i\,(\vv{a}\times\vv{b})\cdot\vv{c}\bigr],
\end{aligned}
$$

第二行用到 $\Tr I = 2$、$\Tr\sigma_k = 0$ 与 $\Tr(\sigma_j\sigma_k) = 2\delta_{jk}$。乘以 $\frac{1}{8}$，再用 $(\vv{a}\times\vv{b})\cdot\vv{c} = \vv{a}\cdot(\vv{b}\times\vv{c})$，就是结论 1。结论 2 是结论 1 在 $\vv{e}_3, \vv{e}_1, \pm\vv{e}_2$ 处的取值：三个两两点积都是 $0$，混合积分别是 $\pm 1$。完整证明由 Lean 内核检查。
:::

**模记得三条边，辐角记得体积。** 两态重叠的模平方是玻恩权重 $\lvert\langle\psi_j, \psi_k\rangle\rvert^2 = \frac{1 + \vv{r}_j\cdot\vv{r}_k}{2}$（第 2 章 [@ex-bloch-half-angle] 的半角公式），所以记 $p = \vv{a}\cdot\vv{b}$、$q = \vv{b}\cdot\vv{c}$、$s = \vv{c}\cdot\vv{a}$，就有 $\lvert\Delta\rvert^2 = \frac{(1+p)(1+q)(1+s)}{8}$。[@thm-qubit-bargmann-bloch] 给出同一个模：对单位向量，混合积的平方是格拉姆行列式 $1 + 2pqs - p^2 - q^2 - s^2$，代入后得

$$
(1 + p + q + s)^2 + \bigl(\vv{a}\cdot(\vv{b}\times\vv{c})\bigr)^2 = 2\,(1+p)(1+q)(1+s)
$$

（手工推导，展开两边即可核对）。所以 $\Delta$ 的模只记得三条边各自的相融度；辐角

$$
\arg\Delta = \operatorname{atan2}\bigl(\vv{a}\cdot(\vv{b}\times\vv{c}),\; 1 + p + q + s\bigr)
$$

却多出三条边单独看不见的东西：三根布洛赫向量撑开的有向体积。反着走一圈相当于交换 $\vv{b}$ 与 $\vv{c}$，体积变号，$\Delta$ 变成它的共轭；后面“反着走，手性翻转”那张卡里三个模平方都不变、指针却反向，原因就在这里。把这个辐角读成测地三角形的立体角，$\arg\Delta = \frac{\Omega}{2}$，还要用 Van Oosterom 与 Strackee 的立体角公式 $\tan\frac{\Omega}{2} = \frac{\vv{a}\cdot(\vv{b}\times\vv{c})}{1 + p + q + s}$（文献结果，未在本书形式化，见 [@rem-berry-pancharatnam-holonomy-literature]）。

**从有向迹反求三条边。** 固定一圈的复数迹 $z=\Delta=x+iy$，再固定第一条边的重叠模平方 $u$。另外两条边还能怎样摆？把上一段的点积换成半角权重，三边的和由实部给定，积由模平方给定。于是给定 $u>0$ 后，余下两边只有一个二次方程要解。几何上的问题是，这些根能否拼成有指定手性的三角形。

::: {.theorem #thm-bargmann-labeled-overlap-inverse title="固定巴格曼迹的三边重叠与单边判据" lean="D5/S3/Quantum/Information/GroupInvariantPsi/BargmannFixedOverlap.labeled_edges_iff D5/S3/Quantum/Information/GroupInvariantPsi/BargmannFixedOverlap.first_overlap_iff"}
对有序单位布洛赫向量三元组，记 $u,v,t$ 为依次沿三条边取得的重叠模平方。给定 $z=x+iy$，令 $S=1+2x$、$w=x^2+y^2$。存在迹为 $z$、三边权重为 $(u,v,t)$ 的三元组，当且仅当

$$
u,v,t\in[0,1],\qquad u+v+t=S,\qquad uvt=w.
$$

只指定第一条边时，存在迹为 $z$ 且第一边权重为 $u$ 的三元组，当且仅当

$$
0\le u\le 1,\qquad u\le S,\qquad x\le 1,\qquad 4w\le u(S-u)^2.
$$

:::

::: {.proof #pf-bargmann-labeled-overlap-inverse}
[@thm-qubit-bargmann-bloch] 与上面的格拉姆恒等式给出和与积。反过来，令 $a=2u-1$、$b=2v-1$、$c=2t-1$、$d=4y$。和与积给出

$$
(b-ac)^2+d^2=(1-a^2)(1-c^2).
$$

取 $k=\sqrt{1-a^2}$。当 $k>0$ 时，把第一根向量放在北极，第二根放在同一条经线，三根向量的坐标可取为

$$
(0,0,1),\qquad(k,0,a),\qquad\left(\frac{b-ac}{k},\frac{d}{k},c\right).
$$

最后一根的长度由平方和等式保证。有向体积为 $d$，因此 $y$ 的符号也随坐标构造保留。若 $k=0$，等式迫使 $b=ac$、$d=0$，可取第三根为 $(\sqrt{1-c^2},0,c)$。

单边判据的必要性来自 $v,t\in[0,1]$ 和 $(v+t)^2\ge 4vt$。反过来，当 $u>0$ 时，$v,t$ 是 $X^2-(S-u)X+w/u=0$ 的两根，三次不等式正是判别式非负的条件。三次不等式还给出 $(1-u)((2x-u)^2-u)\le0$，于是 $u<1$ 时有 $S-u\le2$。在 $u=1$ 处，同一上界由 $x\le1$ 给出。两根的和与积均非负，所以 $v,t\ge0$。又因 $(1-v)(1-t)=((x-u)^2+y^2)/u$，且 $2-v-t\ge0$，两根也都不超过 $1$。任一标号次序都可实现。若 $u=0$，须有 $z=0$，余下两边可取 $(v,1-v)$。若 $u=1$，首对射线重合，迹实且介于 $0$ 与 $1$，这正是实部上界在该端点的作用。完整证明由 Lean 内核检查。
:::

Zhang 在式 (6.7) 给出固定 $u$ 的条件椭圆，随后改写为同一个三次式。对非零的内部迹值，定理 6.3 的密度证明用到三次方程中界定可行区间的两个根。这里的坐标构造给出了每一组可行标号及两个退化端点的布洛赫向量。 [Zhang，第 6.2 节](https://arxiv.org/html/2610.25196v1#S6.SS2)

::: {.theorem #thm-bargmann-overlap-interval title="固定巴格曼迹的重叠区间及等边边界" lean="D5/S3/Quantum/Information/GroupInvariantPsi/BargmannFixedOverlap.overlap_interval D5/S3/Quantum/Information/GroupInvariantPsi/BargmannFixedOverlap.equal_edges_at_threshold"}
沿用上面的记号，设 $g(u)=u(S-u)^2$。

1. 若 $z$ 可实现，则 $g(u)=4w$ 在 $[0,S/3]$ 上有唯一根 $\ell$，在 $[S/3,\min(1,S)]$ 上有唯一根 $h$。第一边权重的可行集恰为 $[\ell,h]$。
2. 若 $x\le1$ 且 $27w=S^3$，则三边权重 $(u,v,t)$ 可实现，当且仅当 $u=v=t=S/3$。
:::

::: {.proof #pf-bargmann-overlap-interval}
可行的三边权重之和至多为 $3$。若和为 $0$，三边权重全为零，于是 $w=0$，从而 $x=0$、$S=1$，矛盾。因此 $0<S\le3$。导数 $g'(u)=(S-u)(S-3u)$ 表明 $g$ 先严格上升，再严格下降，峰值为 $4S^3/27$，下降支可以退化为一个端点。任一可行边满足 $g(u)\ge4w$，因此 $4w$ 不超过峰值。又有 $g(0)=0$，而 $g(\min(1,S))$ 在 $S\le1$ 时为 $0$，在 $S\ge1$ 时为 $4x^2$，两种情形都不超过 $4w$。由连续性与单边判据得到两个端点及其间的整个区间。达到峰值 $27w=S^3$ 时，可行的 $g(u)$ 只能取最大值。分解

$$
4S^3-27g(u)=(S-3u)^2(4S-3u)
$$

迫使每条边的权重都等于 $S/3$。反过来，由 $S^3=27w\ge0$ 及 $x\le1$ 得到 $0\le S\le3$。这三个相同权重在 $[0,1]$ 内，且满足三边的和与积条件，所以三边构造也给出实际布洛赫向量。完整证明由 Lean 内核检查。
:::

$z=0$ 时两根为 $0$ 与 $1$，所以整个 $[0,1]$ 内的第一边权重都可以实现。对八分球回路，$z=(1+i)/4$ 给出 $S=3/2$、$w=1/8$，正落在等边边界。于是任何给出同一复数迹的三条边都须有重叠模平方 $1/2$。下面沿两条垂直经线张开三角形，看看离开这个特殊点时，迹的模和辐角怎样变化。

::: {.example #ex-bargmann-growing-triangles title="越张越大的测地三角形：Δ 的模在缩小，辐角跟着面积长"}
取 $\vv{a} = \vv{e}_3$、$\vv{b} = (\sin\theta, 0, \cos\theta)$、$\vv{c} = (0, \sin\theta, \cos\theta)$：三角形的一个顶点在北极，另两个顶点在两条相互垂直的经线上、离北极都是 $\theta$。这时 $p = s = \cos\theta$、$q = \cos^2\theta$、$\vv{a}\cdot(\vv{b}\times\vv{c}) = \sin^2\theta$，由 [@thm-qubit-bargmann-bloch]

$$
\Delta = \frac{(1 + \cos\theta)^2}{4} + i\,\frac{\sin^2\theta}{4}, \qquad \arg\Delta = \arctan\Bigl(\tan^2\frac{\theta}{2}\Bigr).
$$

下表最后一列用 L'Huilier 公式由三条边长独立算出球面角盈 $\Omega$，与 $\arg\Delta$ 无关；数值四舍五入到所示位数。

| $\theta$ | $\operatorname{Re}\Delta$ | $\operatorname{Im}\Delta$ | $\lvert\Delta\rvert^2$ | $\frac{(1+p)(1+q)(1+s)}{8}$ | $\arg\Delta$ | $\frac{\Omega}{2}$（L'Huilier） |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| $30^\circ$ | $0.8705$ | $0.0625$ | $0.76170$ | $0.76170$ | $4.11^\circ$ | $4.11^\circ$ |
| $60^\circ$ | $0.5625$ | $0.1875$ | $0.35156$ | $0.35156$ | $18.43^\circ$ | $18.43^\circ$ |
| $90^\circ$ | $0.2500$ | $0.2500$ | $0.12500$ | $0.12500$ | $45.00^\circ$ | $45.00^\circ$ |
| $120^\circ$ | $0.0625$ | $0.1875$ | $0.03906$ | $0.03906$ | $71.57^\circ$ | $71.57^\circ$ |
| $150^\circ$ | $0.0045$ | $0.0625$ | $0.00393$ | $0.00393$ | $85.89^\circ$ | $85.89^\circ$ |

$\theta = 90^\circ$ 一行就是八分球回路：$\Delta = \frac{1+i}{4}$，即结论 2。三角形越张越大，从北极出发的两条边越来越“不相融”，$\lvert\Delta\rvert$ 一路缩小；辐角却一路增大，始终是面积的一半。第五列与第四列逐行相同，是上面的手工推导；最后两列逐行相同，是 Van Oosterom–Strackee 公式在这五个三角形上的数值核对，不是证明。
:::

::: {.film src="two-angles-berry"}
**正交一次、正交两次：两角寻址与贝里相位（1 分 58 秒）。** 只绕一根轴转，琥珀色的点只画出一个圆；先绕 $\vv{e}_2$ 倾转 $\theta = 60^\circ$、再绕 $\vv{e}_3$ 拧转 $\varphi = 45^\circ$，它落在 $\bigl(\frac{\sqrt{6}}{4}, \frac{\sqrt{6}}{4}, \frac{1}{2}\bigr)$；两根只差 $30^\circ$ 的轴交替转四次也能到达目标（[@thm-two-axis-finite-word]）。随后两次 $90^\circ$ 转动换个次序，分别停在 $+X$ 与 $-Y$；沿八分球回路平行搬运，箭头回来时转过所圈面积 $\Omega = \frac{\pi}{2}$；最后由 [@cor-latitude-complex-overlap] 的 $\frac{1+i}{2}$ 连乘出 $\Delta = \frac{1+i}{4}$，它的相位 $\frac{\pi}{4}$ 在每个态改乘局部相位时纹丝不动（贝里相位与面积的对应见 [@rem-berry-pancharatnam-holonomy-literature]）。
:::

为了精确计算任意纬度圈上两个复旋量的两两内积，在 Lean 模块 `BargmannImaginaryMaximizers` 中，对高度参数 $t \in [0, 1]$ 与复数 $z \in \mathbb{C}$，定义二维复向量 `latitude t z` 为

$$
\operatorname{latitude}(t, z) = \bigl(\sqrt{1 - t},\; \sqrt{t}\,z\bigr) \in (\operatorname{Fin} 2 \to \mathbb{C}).
$$

::: {.corollary #cor-latitude-complex-overlap title="同纬度复参数化向量的共轭点积恒等式" lean="D5/S3/Quantum/Information/BargmannImaginaryMaximizers.Latitude.latitude_dot"}
设实数 $t \in \mathbb{R}$ 满足 $0 \le t \le 1$，$z, w \in \mathbb{C}$ 为任意复数。则共轭点积配对满足

$$
\operatorname{star}\bigl(\operatorname{latitude}(t, z)\bigr) \cdot_v \operatorname{latitude}(t, w)
= (1 - t) + t\,\bar{z}\,w.
$$
:::

::: proof
按 `Fin 2` 上的两部分量展开共轭点积：第一分量贡献 $\overline{\sqrt{1-t}}\sqrt{1-t} = (\sqrt{1-t})^2 = 1 - t$（因 $0 \le t \le 1$ 知 $1 - t \ge 0$），第二分量贡献 $\overline{\sqrt{t}\,z}\,(\sqrt{t}\,w) = (\sqrt{t})^2 \bar{z} w = t\bar{z}w$（因 $t \ge 0$）。两项相加即得 $(1 - t) + t\bar{z}w$。完整证明由 Lean 内核检查。
:::

请注意 [@cor-latitude-complex-overlap] 的精确合同：该代数恒等式对任意复数 $z, w \in \mathbb{C}$ 均成立（若要求 $\operatorname{latitude}(t, z)$ 归一化为单位态矢，则当 $t \neq 0$ 时需附加 $|z| = |w| = 1$）。它给出的是两态之间的精确复内积重叠公式，本身并不直接声明微分几何中的贝里平行移动和乐定理（后者见 [@rem-gram-hairy-ball-literature]）。但你看，在赤道 $t = \frac{1}{2}$ 处，取东极 $z = 1$ 与正北偏内极 $w = i$，[@cor-latitude-complex-overlap] 一行就算出两者的复内积为 $\frac{1}{2} + \frac{1}{2}\cdot 1\cdot i = \frac{1 + i}{2} = \frac{1}{\sqrt{2}}e^{i\pi/4}$——那枚八分球立体角的一半 $\frac{\pi}{4}$，从一开始就明明白白地写在两两复内积的相位角里！

::: {.viz src="berry-loop" preset="equator" height="500"}
**赤道一圈。** 四个顶点 $+X, +Y, -X, -Y$ 都在 $t = \frac{1}{2}$ 的纬度上，按 [@cor-latitude-complex-overlap]，相邻两点的内积都是 $\frac{1+i}{2}$，四个连乘得 $-\frac{1}{4}$，右下角青色的指针停在 $\pi$；品红的面积是整个北半球 $2\pi$。琥珀色的箭头回到 $+X$ 时与虚线重合，看上去没转，箭头旁品红的整圆表示它其实转满了一周。
:::

## 10.2 保留仪器与时间顺序 {#sec-instruments-preserve-order}

在进入全局格拉姆重构之前，我们必须立下一块醒目的警示牌：**“两两比较顺序无关”绝不意味着可以把不同时刻的物理测量仪器随意颠倒，或者只凭单次测量的静态概率分布（POVM 效应元）就抹去测量后的状态更新机制！**

在量子测量理论中，一个双结果测量仪器由一族克劳斯（Kraus）算符 $K_b \in M_2(\mathbb{C})$（$b \in \mathrm{Bool} = \{\mathrm{true}, \mathrm{false}\}$）描述：

1. **静态效应元（单次概率）**：只看第一次测量出结果 $b$ 的概率时，玻恩定则只关心正算符 $E_b = K_b^* K_b$（满足完备性 $\sum_b E_b = I$）；
2. **动态分支更新（序贯联合概率）**：一旦紧接着要做第二次测量（探测效应元 $F$），状态已经发生了依赖于具体仪器算符 $K_b$ 的分支演化 $\rho \mapsto K_b \rho K_b^*$，两步联合玻恩权重为 $\operatorname{bornProbability}(K_b \rho K_b^*, F) = \Tr(K_b \rho K_b^* F)$。

如果两台仪器拥有**完全相同**的静态效应元 $E_b = K_b^* K_b = L_b^* L_b$，它们在两步序贯测量中的联合概率分布会不会也必定相同？下面的冻结命题用一对极简的单比特仪器给出彻底否定的反例：静态效应完全相等，但两步联合权重一个是 $0$，另一个却是 $1$！

::: {.proposition #prop-static-sequential-separation title="相同静态效应元下两步序贯联合分布的严格分离" lean="D5/S3/Quantum/Measurement/StaticEffectSequentialSeparation.same_effects_different_two_step_joint_law"}
在单比特矩阵代数 $M_2(\mathbb{C})$ 中，记北极基态密度矩阵为 $P_0 = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$，泡利翻转矩阵为 $X = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$。定义两个以 $\mathrm{outcome} \in \{\mathrm{true}, \mathrm{false}\}$ 为指标的测量仪器：

$$
K(\mathrm{outcome}) = \begin{cases} I - P_0, & \mathrm{outcome} = \mathrm{true}, \\ P_0, & \mathrm{outcome} = \mathrm{false}, \end{cases}
\qquad
L(\mathrm{outcome}) = X \cdot K(\mathrm{outcome}),
$$

其效应映射为 $E(M, b) = M(b)^* M(b)$，分支更新为 $\mathcal{B}(M, b, \rho) = M(b)\rho M(b)^*$，第二步探测效应为 $F = I - P_0$。则同时成立：

1. 对一切 $b \in \{\mathrm{true}, \mathrm{false}\}$，$E(K, b) = E(L, b)$；
2. $\sum_b E(K, b) = I$ 且 $\sum_b E(L, b) = I$；
3. $\Tr\bigl(\mathcal{B}(K, \mathrm{false}, P_0)\,F\bigr) = 0$，而 $\Tr\bigl(\mathcal{B}(L, \mathrm{false}, P_0)\,F\bigr) = 1$。
:::

::: proof
由 $X^* = X$ 与 $X^2 = I$ 立得 $L_b^* L_b = K_b^* X^* X K_b = K_b^* K_b$，且两效应之和为 $(I - P_0) + P_0 = I$。从初态 $P_0$ 出发取第一步结果 $\mathrm{false}$：$K_{\mathrm{false}} = P_0$ 保持北极态不变，与 $F = I - P_0$ 正交得迹 $0$；$L_{\mathrm{false}} = X P_0$ 将其翻至南极态 $I - P_0$，与 $F$ 相乘得迹 $1$。完整证明由 Lean 内核检查。
:::

[@prop-static-sequential-separation] 是一剂清醒剂：在时间演化与序贯测量中，左乘幺正翻转 $X$ 虽然在静态效应 $K^* X^* X K = K^* K$ 中被共轭相消，却实实在在地把测量后的出口态从北极掀翻到了南极。因此，**任何声称“顺序无关”的定理，都绝不能把测量仪器压缩成静态效应元，更不能抹掉时间中的算符作用次序**。

::: {.figure src="ch10-same-effect-two-exits"}
**效应元相同，出口态不同。** 两行都从北极 $N$ 出发、都记下结果 $\mathrm{false}$，中间青色的框是同一个效应 $E = P_0$。上一行投影仪器 $K = P_0$ 让琥珀色的点留在北极，下一行翻转仪器 $L = XP_0$ 把它翻到南极；最右是第二道快门 $I - P_0$ 的读数，$0$ 与 $1$（[@prop-static-sequential-separation]）。
:::

如果第一步的测量轴已知，序贯记录能反推出多少静态效应的信息？固定第一步为沿 $Z$ 轴的二元 Lüders 测量，效应为 $E_b=(I+b\eta Z)/2$，其中 $b\in\{+1,-1\}$，$0\le\eta\le1$。两个分支随后经过同一个未知幺正算符 $U$，即 $K_b=U\sqrt{E_b}$。第二步固定使用秩一投影 $F$，把对应 $F$ 与 $I-F$ 的结果分别记为 $c=+1,-1$。

对校准制备 $+X$ 与 $+Y$，记条件均值为 $m_{b,j}=\mathbb E[c\mid b,j]$。令
$$
A_j=\frac{m_{+,j}+m_{-,j}}{2},\qquad
d_j=\frac{m_{+,j}-m_{-,j}}{2},\qquad r=\sqrt{A_X^2+A_Y^2}.
$$
每个制备的两条第一步分支各有概率 $1/2$，所以 $p(b,c\mid j)=(1+c\,m_{b,j})/4$。这四个均值编码了两张完整的联合概率表。几何上，平均项保留读出轴在赤道平面的投影，分支之差只保留该轴的竖直分量。测量会用两个不同的因子缩放这两部分。

::: {.theorem #thm-luders-equatorial-strength title="赤道序贯数据确定的 Lüders 测量强度" lean="D5/S3/Quantum/Measurement/Instruments/LudersEquatorialStrength.admissible_table_strengths"}
均值表可以由上述模型实现，当且仅当 $d_X=d_Y=d$ 且 $r+|d|\le1$。置 $s=|d|$ 和 $D=[1-(r+s)^2][1-(r-s)^2]$。可行表对应的全部测量强度为
$$
\left\{
\sqrt{\frac{1+s^2-r^2-\sqrt D}{2}},
\sqrt{\frac{1+s^2-r^2+\sqrt D}{2}}
\right\}.
$$
当 $r+s=1$ 时，只有一个强度 $\sqrt s$。可行表若满足 $r+s<1$，则恰有两个不同强度。
:::

::: {.proof #pf-luders-equatorial-strength}
对赤道输入 $\rho=(I+xX+yY)/2$，第一步的每个结果 $b$ 都有概率 $1/2$。施加 $U$ 以前，分支的归一化 Bloch 向量是 $(\sqrt{1-\eta^2}\,x,\sqrt{1-\eta^2}\,y,b\eta)$。将 $F$ 拉回成 $U^*FU=(I+\vv{n}\cdot\vv{\sigma})/2$，得到 $A_j=\sqrt{1-\eta^2}\,n_j$ 和 $d_X=d_Y=\eta n_z$。因此 $t=\eta^2$ 与 $w=n_z^2$ 满足 $tw=s^2$ 和 $(1-t)(1-w)=r^2$。两个单位向量 $(\sqrt t,\sqrt{1-t})$ 与 $(\sqrt w,\sqrt{1-w})$ 的内积给出 $r+s\le1$。反过来，交换 $t$ 与 $w$ 会保留这两个乘积。两数之和为 $1+s^2-r^2$，所以它们是同一个二次方程的两根。当 $r+s\le1$ 时，判别式 $D$ 非负，且两根都在 $[0,1]$ 内。任选一个根作 $t$，用另一个根确定 $n_z^2$，并按 $A$ 与 $d$ 恢复带符号的坐标。若 $\eta=0$，取轴的平面坐标为 $A$，并取 $n_z=\pm\sqrt{w}$。若 $\eta=1$，取 $n_z=d$，平面坐标取任意长度为 $\sqrt{1-d^2}$ 的向量。每个单位轴对应一个秩一投影。取一个将该投影共轭成 $F$ 的幺正算符，两个分支都使用它。完整证明由 Lean 内核检查。
:::

对校准表的一个实现，记 $U^*FU$ 的 Bloch 轴为 $\vv{n}$。将 $+X$ 与 $+Y$ 制备代入[拉回读出轴的联合概率律](lean:D5/S3/Quantum/Measurement/Instruments/LudersEquatorialStrength.equatorial_joint_law)，得到 $A_j=\sqrt{1-\eta^2}\,n_j$ 和 $d=d_X=d_Y=\eta n_z$。将这些系数代回联合概率律，对任意满足 $x^2+y^2\le1$ 的输入 $(I+xX+yY)/2$，得到
$$
p(b,c\mid x,y)=\frac{1+c(A_X x+A_Y y+b d)}4.
$$

::: {.theorem #thm-luders-equatorial-indistinguishability title="全部赤道制备的序贯概率" lean="D5/S3/Quantum/Measurement/Instruments/LudersEquatorialStrength.no_extra_equatorial_discrimination"}
考虑沿 $Z$ 轴的二元 Lüders 测量的两个实现，第二步使用同一个固定的秩一读出投影 $F$。两个实现的强度 $\eta,\xi\in[0,1]$ 和测量后的幺正算符 $U,V$ 可以不同，每个实现的两个分支共用该实现的幺正算符。若两个实现对校准制备 $+X$ 与 $+Y$ 的每个分支都给出相同的条件均值，则对每个满足 $x^2+y^2\le1$ 的输入 $(I+xX+yY)/2$ 和每对结果标签 $b,c\in\{+1,-1\}$，两个实现给出的联合概率相等。
:::

例如，四个均值全为零时，$\eta=0$ 与 $\eta=1$ 都使每个赤道输入的四项联合概率各为 $1/4$。换用 $+Z$ 制备，第一步的[正结果概率](lean:D5/S3/Quantum/Measurement/Instruments/LudersEquatorialStrength.positive_z_marginal)为 $(1+\eta)/2$，可以直接区分这两个强度。

### 由两个读出轴恢复测量强度 {#sec-luders-paired-readout}

保持原来的两种制备，分别使用两个已校准的秩一读出。两个读出设置和第一个测量的两个分支都使用同一个未知酉算符 $U$。记 $A_{ij}$ 为第 $i$ 个读出在 $+j$ 制备上的两个分支条件均值的平均，$j=X,Y$。设 $P_1,P_2$ 为已校准的投影，定义

$$
g=2\operatorname{Re}\Tr(P_1 P_2)-1,\qquad
G=\begin{pmatrix}1&g\\g&1\end{pmatrix}.
$$

其中 $g$ 是两个有向 Bloch 轴的内积。两轴不共线时，$|g|<1$。

::: {.theorem #thm-luders-paired-readout title="两个读出轴确定 Lüders 测量强度" lean="D5/S3/Quantum/Measurement/Instruments/LudersPairedReadout.maximum_readout_quotient"}
当 $0\le\eta\le1$ 且 $|g|<1$ 时，两个已校准读出的分支均值满足

$$
\max_{k\in\mathbb R^2\setminus\{0\}}
\frac{\|A^{\mathsf T}k\|^2}{k^{\mathsf T}Gk}=1-\eta^2.
$$

最大值可以取到。
:::

::: {.proof #pf-luders-paired-readout}
令 $[B\mid z]$ 的两行分别为 $U^*P_1U$ 和 $U^*P_2U$ 的 Bloch 轴，其中列向量 $z$ 收集两个纵向坐标。赤道联合分布给出 $A=\sqrt{1-\eta^2}\,B$。酉共轭保持两个投影的迹配对，所以 $G=BB^{\mathsf T}+zz^{\mathsf T}$。因此商等于 $(1-\eta^2)(1-(z^{\mathsf T}k)^2/(k^{\mathsf T}Gk))$。对非零 $k$，分母为正。若 $z\ne0$，取 $k=(-z_2,z_1)^{\mathsf T}$ 即达到上界。若 $z=0$，任意非零 $k$ 都达到上界。完整证明由 Lean 内核检查。
:::

用一减去这个最大值，再取非负平方根，就得到 $\eta$。例如，选实验室 $X,Y$ 方向的读出并令 $U=I$。两组读出的分支差都为零，但 $A=\sqrt{1-\eta^2}\,I_2$ 仍可恢复强度。重复使用同一个读出可能保留单轴测量的不确定性。把同一个读出复制两次，在 $\eta=0$ 时把它的轴共轭到 $Z$，在 $\eta=1$ 时共轭到 $X$。两个实验在这两种赤道制备下都给出全零的条件均值表。

## 10.3 毛球、霍普纤维与旋转器球 {#sec-hairy-ball-hopf-rotors}

既然球面上的局部坐标与连续移动处处受制于路径依赖与相位扭转，为什么我们不能干脆在布洛赫球面 $S^2$ 的每一个方向 $p \in S^2$ 上，都事先钉死一根平滑变化的“标准切向量尺子”和“标准零相位旋量代表元”，从而一劳永逸地消灭贝里相位与规范坐标卡切换？

答案藏在微分拓扑最著名的两道全局几何阻碍，以及三维球面 $S^3$ 与二维球面 $S^2$ 的戏剧性反差之中（图 10 中栏；以下三条微分拓扑结论均归入 [@rem-hopf-dirac-monopole-literature]）：

::: {.remark #rem-hopf-dirac-monopole-literature title="S² 毛球障碍、霍普夫主圆丛与 S³ 旋转器全局切标架（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化。** 基球面 $S^2$ 上的两道全局拓扑障碍与总空间 $S^3$ 的全局可平行化对照如下（出处详见 [@rem-gram-hairy-ball-literature]）：

1. **二维球面 $S^2$ 上的毛球定理（切丛障碍，$\chi(S^2) = 2$）**：如果你想在日常的二维球面 $S^2$ 上梳理出一场处处连续且处处非零的切向量场 $v : S^2 \to TS^2$（好比给每个纯态方向连续指定一根正交微扰轴），庞加莱—霍普夫（Poincaré–Hopf）指标定理会当场拦住你——因为 $S^2$ 的欧拉示性数等于 $\chi(S^2) = 2 \neq 0$，任何光滑（乃至连续）切向量场在 $S^2$ 上都**必然至少有一个零点**！例如，将竖直单位向量 $\vv{e}_3$ 投影到球面切平面上：

   $$
   v(p) = \vv{e}_3 - (p \cdot \vv{e}_3)\,p \qquad (p \in S^2).
   $$

   在赤道东极 $p = \vv{e}_1$ 处，$v(\vv{e}_1) = \vv{e}_3 \neq 0$；但在北极 $p = +\vv{e}_3$ 与南极 $p = -\vv{e}_3$ 两处，$v(\pm\vv{e}_3) = 0$，两个孤立零点的指标各为 $+1$，加起来恰好等于 $1 + 1 = 2 = \chi(S^2)$。
2. **霍普夫圆丛的无全局截面障碍（复线丛障碍，第一陈数 $|c_1| = 1$）**：与切丛 $TS^2$（欧拉数 $2$）既有联系又**绝不可混同**的另一道障碍，发生在从单位旋量球面 $S^3 = \{\psi \in \mathbb{C}^2 \mid \norm{\psi} = 1\}$ 投向布洛赫射线球面 $S^2 \cong \mathbb{CP}^1$ 的**霍普夫主圆丛（Hopf principal $S^1$-bundle）**

   $$
   S^1 \hookrightarrow S^3 \xrightarrow{\;\pi\;} S^2
   $$

   上。给球面每个方向 $p \in S^2$ 连续挑选一个确定相位的单位列向量 $\lvert\psi(p)\rangle \in S^3$，在几何上就等于为主圆丛 $\pi : S^3 \to S^2$ 构造一个**全局连续截面** $s : S^2 \to S^3$（满足 $\pi \circ s = \mathrm{id}_{S^2}$）。然而，主圆丛一旦拥有全局连续截面，整座丛就必然拓扑平凡（同胚于直积 $S^2 \times S^1$）；而 $S^3$ 绝不同胚于 $S^2 \times S^1$，该丛的第一陈数（first Chern number）模长为 $1$（而非 $0$）！这就从拓扑上彻底宣判：**不可能在整颗布洛赫球面 $S^2$ 上建立单一、连续、无奇点的全局相位规范**。北极规范势 $A_N = \frac{1}{2}(1 - \cos\theta)\,d\varphi$ 在南极 $\theta = \pi$ 处出现奇弦，南极规范势 $A_S = -\frac{1}{2}(1 + \cos\theta)\,d\varphi$ 在北极 $\theta = 0$ 处出现奇弦，两者在赤道重叠区相差绕数 $1$ 的规范变换 $A_N - A_S = d\varphi$，而曲率二形式 $F = dA_N = dA_S = \frac{1}{2}\sin\theta\,d\theta\wedge d\varphi$ 在整颗球面上的积分正好给出单极拓扑荷 $\frac{1}{2\pi}\int_{S^2} F = 1$。
3. **三维旋转器超球面 $S^3 \cong \mathrm{SU}(2) \subset \mathrm{Cl}^+_{3,0}$ 的全局可平行化（$\chi(S^3) = 0$）**：奇异的事情发生了！虽然二维基球面 $S^2$ 既不能梳平毛发、也不能选出全局相位截面，但一旦我们回到包裹着它的四维空间 $\mathbb{R}^4$ 中的三维单位超球面 $S^3$——即克利福德偶子代数 $\mathrm{Cl}^+_{3,0}$ 中模长为 $1$ 的**旋转器（rotor / 单位四元数）群** $S^3 \cong \mathrm{SU}(2)$——所有的局部切标架障碍瞬间烟消云散！在任意单位旋转器 $p \in S^3$ 处，直接用[第九章](ch09-axes-and-state-addressing.md)的三块单位双矢量 $I_x, I_y, I_z$ 右乘 $p$：

   $$
   \bigl(\, p I_x,\;\; p I_y,\;\; p I_z \,\bigr),
   $$

   由于 $\langle p, p I_j\rangle_{\mathbb{R}^4} = 0$ 且 $\langle p I_j, p I_k\rangle_{\mathbb{R}^4} = \delta_{jk}$，这三根切向量在整颗 $S^3$ 的每一点处都严格单位正交、处处光滑且**永远不为零**（呼应 $\chi(S^3) = 0$）！（注意：旋转器群 $S^3 \cong \mathrm{SU}(2)$ 到三维旋转群 $\mathrm{SO}(3) \cong \mathbb{RP}^3$ 是二对一双覆盖 $\pm p \mapsto R_p$ 而非同构；且总空间 $S^3$ 的全局可平行化是在 $S^3$ 自身切丛 $TS^3$ 上梳平毛发，并不能替投影映射 $S^3 \to S^2$ 提供横跨纤维的全局截面。）
:::

::: {.viz src="berry-loop" preset="comb" height="500"}
**梳不平的一点。** 青色的小箭头是 $v(p) = \vv{e}_3 - (p\cdot\vv{e}_3)p$，竖直方向在切平面上的影子。琥珀色的点从 $+X$ 沿经线向北走，箭头长度 $\sin\theta$ 越来越短，到北极缩成零；紫色圈出的南北两极是这一场仅有的两个零点，指标各为 $+1$（文献结果，未在本书形式化）。
:::

> 二维球面因降维投射而生出极点奇弦；三维旋转器球因保留完整相位纤维而处处平滑。

::: {.figure src="ch10-gauge-winding"}
**北极规范的相位绕南极转满一圈，南极上没有它的值。** 从上往下看南半球，南极在中心。两圈纬线上，每个表盘里青色的指针是北极规范代表元 $\psi_N = \bigl(\cos\frac{\theta}{2}, e^{i\varphi}\sin\frac{\theta}{2}\bigr)$ 的 $\langle 1\mid\psi_N\rangle$ 的相位：沿纬线走一圈，指针也转满一圈；内圈离南极更近，仍是一圈，所以紫色虚线圈处的南极取不到值。霍普夫丛没有全局截面是文献结果，未在本书形式化（[@rem-hopf-dirac-monopole-literature]）。
:::

## 10.4 完整复格拉姆矩阵重构 {#sec-complex-gram-reconstruction}

现在，让我们正面回答章首的核心命题：**既然局部坐标卡在 $S^2$ 上必有奇点、物理旋转操作又依赖于先后顺序，究竟在什么精确数学意义下，量子态满足“两两比较，永远一致，顺序无关”？**

答案是：不要去人为挑选某套外部坐标基 $C$，也不要强行在 $S^2$ 上硬割局部相位截面，而是直接把一族带标签的量子态列向量 $A = [\psi_1, \dots, \psi_n] \in \mathbb{C}^{m \times n}$ 之间所有的**两两复内积**汇总成一张 $n \times n$ 厄米矩阵——**复格拉姆矩阵（complex Gram matrix）**

$$
G = A^* A, \qquad G_{ij} = \langle \psi_i, \psi_j\rangle = \psi_i^* \psi_j \qquad (i, j \in n).
$$

请看这张格拉姆矩阵 $G$ 的性质：

- 在计算任意一项 $G_{ij} = \langle\psi_i, \psi_j\rangle$ 时，只是拿第 $i$ 个态与第 $j$ 个态做一次两两内积比量；你先算 $(1, 2)$ 还是先算 $(0, 2)$，或者把状态标签整体重排（对应 $G \mapsto P^* G P$），表里的每一条两两关系都丝毫不随读取顺序而变；
- 更关键的是，下面的冻结定理证明：**这张两两内积表 $A^* A$ 已经完备地锁死了整族态矢在希尔伯特空间中的全部刚体几何！** 任何另一组态矢 $B \in \mathbb{C}^{m \times n}$，只要它给出的两两复内积表与 $A$ 完全一致（$B^* B = A^* A$），就必然存在外围空间 $\mathbb{C}^m$ 上的**同一个公共幺正变换** $U \in U(m)$，把 $A$ 中的每一根态矢同时刚体旋转为 $B$ 中的对应态矢（$B = UA$）！

::: {.figure src="ch10-common-turn"}
**两两内积表相同，就只差一个公共的转动。** 灰色的三角形 $A$ 连着 $N, +X, +Y$（[@ex-octant-berry-gram] 的三个态），墨色的三角形 $B = UA$（$U = \operatorname{diag}(1, i)$）连着 $N, +Y, -X$；两支紫色的弧箭头是同一个绕竖轴 $90^\circ$ 的转动，它把整块三角形刚性地搬过去，两组态的复格拉姆矩阵逐项相等（[@thm-gram-unitary-reconstruction]）。
:::

::: {.theorem #thm-gram-unitary-reconstruction title="复格拉姆矩阵相等下的公共外围幺正重构定理" lean="D5/S3/Quantum/Algebra/GramUnitaryExtension.exists_unitary_mul_eq_of_conjTranspose_mul_eq"}
设 $m, n$ 为有限指标集。对任意两个复矩阵 $B, A \in M_{m \times n}(\mathbb{C})$，若它们的复格拉姆矩阵相等：

$$
B^* B = A^* A,
$$

则存在外围幺正矩阵 $U \in U(m)$，使得

$$
B = U A.
$$
:::

::: proof
由 $B^* B = A^* A$ 知对任意 $v \in \mathbb{C}^n$ 有 $\norm{Bv}^2 = \norm{Av}^2$，故 $Av \mapsto Bv$ 是从列空间 $\operatorname{range}(A)$ 到同维列空间 $\operatorname{range}(B)$ 的良定义线性等距同构；在有限维空间 $\mathbb{C}^m$ 中将它与正交补 $\operatorname{range}(A)^\perp \to \operatorname{range}(B)^\perp$ 上的等距同构直和拼合，即得幺正矩阵 $U \in U(m)$ 满足 $B = UA$。完整证明由 Lean 内核检查。
:::

细读 [@thm-gram-unitary-reconstruction] 的严密边界，每一条都极其重要：

1. **零多余前提**：定理对列向量族 $A, B$ **不要求归一化，不要求方阵或可逆，不要求列满秩或张成全空间，甚至不要求指标集非空**；
2. **存在性与唯一性边界**：定理断言存在公共外围幺正矩阵 $U$ 使 $B = UA$（当 $\operatorname{range}(A)$ 未张满 $\mathbb{C}^m$ 时，$U$ 在正交补子空间上的作用并非唯一；它是一个存在性定理而非数值分解算法）；
3. **必须保留完整复相位与标签对应**：定理的前提是复矩阵等式 $B^* B = A^* A$（含全部复相位 $G_{ij} = \langle\psi_i, \psi_j\rangle$ 且固定列指标 $j \in n$），绝不是仅仅只保留模平方概率 $|G_{ij}|^2$！

特别地，如果一族记录态矢 `record : Index → E` 均已归一化为单位向量（$\norm{\operatorname{record}(i)} = 1$），那么在这张格拉姆表里，何时两个指标 $i$ 与 $j$ 代表完全同一个态矢？下面的冻结引理给出最干净的充要判据：当且仅当它们的两两内积精确等于 $+1$（并且该关系自动构成等价关系）！

::: {.lemma #lemma-unit-gram-equality title="单位态矢两两内积等于 1 的同一性判据与等价关系" lean="D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization"}
设 $\mathbb{K} \in \{\mathbb{R}, \mathbb{C}\}$，$E$ 为 $\mathbb{K}$ 上的赋范内积空间，$\mathrm{Index}$ 为任意指标集，$\operatorname{record} : \mathrm{Index} \to E$ 满足归一化条件 $\forall i,\; \norm{\operatorname{record}(i)} = 1$。则同时成立：

1. 对任意 $i, j \in \mathrm{Index}$，$\langle \operatorname{record}(i),\, \operatorname{record}(j)\rangle_{\mathbb{K}} = 1 \;\Longleftrightarrow\; \operatorname{record}(i) = \operatorname{record}(j)$；
2. 关系 $(i, j) \mapsto \bigl(\langle \operatorname{record}(i),\, \operatorname{record}(j)\rangle_{\mathbb{K}} = 1\bigr)$ 是 $\mathrm{Index}$ 上的等价关系。
:::

::: proof
对单位向量 $u, v \in E$，由 $\norm{u - v}^2 = 2\bigl(1 - \operatorname{Re}\langle u, v\rangle_{\mathbb{K}}\bigr)$ 立知 $\langle u, v\rangle_{\mathbb{K}} = 1 \iff u = v$；该关系与记录相等一致，故自动为等价关系。完整证明由 Lean 内核检查。
:::

请注意 [@lemma-unit-gram-equality] 成立无需完备性或有限维假设，且判据是**内积本身等于 $1$**（$\langle u, v\rangle = 1$），而非模长等于 $1$（$|\langle u, v\rangle| = 1$ 只保证两向量在复数域上差一个相位因子、属于同一条射影射线）。

让我们把本章所有的线索汇聚到下面的综合手算实例中，亲眼看看八分球三角形、复格拉姆矩阵、贝里相位、顺序反例与毛球切向量场如何严丝合缝地扣在一起。

::: {.example #ex-octant-berry-gram title="八分球三角形、复格拉姆矩阵与顺序反例"}
（本例第 1 步中的自旋朝上贝里相位约定 $\gamma_B = -\Omega/2$ 与第 5 步中的庞加莱—霍普夫零点指标和均属**文献结果，未在本书形式化**；详见 [@rem-berry-pancharatnam-holonomy-literature]、[@rem-hopf-dirac-monopole-literature] 与 [@rem-gram-hairy-ball-literature]。）

1. **八分球三顶点与完整复格拉姆矩阵**：在 $\mathbb{C}^2$ 中取对应布洛赫球北极 $+\vv{e}_3$、正东 $+\vv{e}_1$、正北偏内 $+\vv{e}_2$ 的三根单位列向量

   $$
   \psi_0 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}, \qquad
   \psi_1 = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 \\ 1 \end{pmatrix}, \qquad
   \psi_2 = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 \\ i \end{pmatrix}.
   $$

   记 $a = \frac{1}{\sqrt{2}}$，由 [@cor-latitude-complex-overlap]（在 $t = \frac{1}{2}, z = 1, w = i$ 处给出 $\langle\psi_1, \psi_2\rangle = \frac{1+i}{2}$），三态构成的 $3\times 3$ 复格拉姆矩阵 $G = A^* A$（其中 $A = [\psi_0, \psi_1, \psi_2] \in \mathbb{C}^{2\times 3}$）为

   $$
   G = \begin{pmatrix}
   1 & a & a \\
   a & 1 & \frac{1+i}{2} \\
   a & \frac{1-i}{2} & 1
   \end{pmatrix}.
   $$

   计算三点循环巴格曼乘积：

   $$
   \Delta = G_{01} G_{12} G_{20} = \frac{1}{\sqrt{2}} \cdot \frac{1+i}{2} \cdot \frac{1}{\sqrt{2}} = \frac{1+i}{4} = \frac{\sqrt{2}}{4}\,e^{i\pi/4},
   $$

   其模长为 $\frac{\sqrt{2}}{4}$、复辐角为 $\arg\Delta = +\frac{\pi}{4}$。在布洛赫球面上，由 $+\vv{e}_3 \to +\vv{e}_1 \to +\vv{e}_2 \to +\vv{e}_3$ 围成的八分球测地三角形具有有向立体角 $\Omega = \frac{\pi}{2}$；按自旋朝上本征支的标准贝里约定，几何相位为 $\gamma_B = -\frac{\Omega}{2} = -\frac{\pi}{4}$（请明确区分循环内积辐角 $\arg\Delta = +\frac{\pi}{4}$ 与自旋朝上贝里相位约定 $\gamma_B = -\frac{\pi}{4}$ 的正负号对应）。
2. **共同外围幺正变换与标签置换**：取 $2\times 2$ 幺正矩阵 $U = \operatorname{diag}(1, i)$，令 $B = UA$，则 $B^* B = A^* U^* U A = A^* A = G$ 保持完全不变（反之由 [@thm-gram-unitary-reconstruction]，任何满足 $B^* B = G$ 的 $B$ 必由某个公共 $U \in U(2)$ 给出 $B = UA$）。注意：若用置换矩阵 $P$ 重排状态标签，格拉姆矩阵按 $G' = P^* G P$ 协变重排（而非在原下标下字面相等）；且必须保留完整复相位 $\frac{1\pm i}{2}$，单靠模平方 $|G_{ij}|^2$（全部非对角元均为 $\frac{1}{2}$）无法区分 $+\frac{\pi}{4}$ 与 $-\frac{\pi}{4}$ 的手性取向。
3. **主动旋转与投影快门的非对易性**：在 $\mathbb{R}^3$ 中，$R_x(\pi/2)R_y(\pi/2)\vv{e}_3 = \vv{e}_1$，而 $R_y(\pi/2)R_x(\pi/2)\vv{e}_3 = -\vv{e}_2$；在 $M_2(\mathbb{C})$ 中，$P_0 P_+ \neq P_+ P_0$。
4. **静态效应与序贯测量的分离**：按 [@prop-static-sequential-separation]，取 $K_0 = P_0$、$K_1 = I - P_0$ 及 $L_j = X K_j$。两者的静态效应元完全相同（$K_j^* K_j = L_j^* L_j = P_j$）；但从初态 $\rho = P_0$ 出发、第一步测得结果 $0$ 后再测 $P_1 = I - P_0$，未归一化联合玻恩权重对仪器 $K$ 为 $0$，对仪器 $L$ 却为 $1$。
5. **毛球零点指标与旋转器全局标架核对**：在 $S^2$ 上，切向量场 $v(p) = \vv{e}_3 - (p\cdot\vv{e}_3)p$ 在 $p = \vv{e}_1$ 处取 $v(\vv{e}_1) = \vv{e}_3$，仅在南北两极 $p = \pm\vv{e}_3$ 处为零，两个孤立零点指标各为 $+1$，总和为 $2 = \chi(S^2)$；而在单位四元数/旋转器球 $S^3$ 上，$(pI_x, pI_y, pI_z)$ 构成处处非零的全局正交切标架。
:::

::: {.viz src="berry-loop" preset="reverse" height="500"}
**反着走，手性翻转。** 同一个三角形改走 $N \to +Y \to +X \to N$：品红的面积一样大，琥珀色的箭头却往另一边转 $\frac{\pi}{2}$，右下角青色的指针停在 $-\frac{\pi}{4}$。三个相邻内积的模平方仍然都是 $\frac{1}{2}$：只看模平方，分不出这两种走法。
:::

四个态可以具有相同的三点乘积，却保留不同的四点相位。取带标签的单位向量 $\psi_1,\ldots,\psi_4$，满足 $\psi_1\perp\psi_3$ 和 $\psi_2\perp\psi_4$。定向相邻重叠 $12,23,34,41$ 的模长依次为正数 $a,b,c,d$，四点乘积记为 $abcdz$，其中 $z$ 为单位复数。调整各向量的相位，使沿环前三项重叠为正实数。按 $(1,3,2,4)$ 排列向量，所得标准格拉姆矩阵的两个对角块都是单位矩阵，右上块为
$$
B=\begin{pmatrix}a&d\overline z\\b&c\end{pmatrix}.
$$
设 $s=1-a^2-b^2$、$t=1-c^2-d^2$，并记 $T=(st-a^2d^2-b^2c^2)/(2abcd)$。

::: {.theorem #thm-four-state-gram-phase title="四点相位的可行域与最小实现维数" lean="D5/S3/Quantum/Information/GramGeometry/FourStateCycleGram.cycle_realization_iff D5/S3/Quantum/Information/GramGeometry/FourStateCycleGram.phase_exists_iff D5/S3/Quantum/Information/GramGeometry/FourStateCycleGram.rank_cases D5/S3/Quantum/Information/GramGeometry/FourStateCycleGram.rank_two_iff"}
设 $a,b,c,d$ 为正数，$z$ 为单位复相位。恰在 $s,t\ge0$ 且 $\Re z\le T$ 时，存在实现这些重叠与相位的向量。恰在 $s,t\ge0$ 且 $st\ge(ad-bc)^2$ 时，至少存在一个可行相位。

对可行相位，记 $D=st-|ad\overline z+bc|^2$。若 $D>0$，最小复维数为 $4$。若 $D=0$ 且 $s,t$ 至少一个为正，则为 $3$。若 $s=t=0$，则为 $2$。标准格拉姆矩阵的秩为 $2$ 当且仅当 $a=c,\ b=d,\ a^2+b^2=1,\ z=-1$。
:::

::: proof
前三项重叠的模长与四点乘积的模已经决定了最后一边的模长。由 $abc>0$ 即可消去公因子，得到 $d$。对标准格拉姆矩阵的二次型配方，得到舒尔补 $I-B^*B$。它的对角元为 $s,t$，非对角元的模平方为 $|ad\overline z+bc|^2$。半正定等价于两个对角元及行列式非负。展开行列式即得 $\Re z$ 的上界，而 $z=-1$ 使非对角元的模最小。

同一分块消元表明，原矩阵的秩等于 $2+\operatorname{rank}(I-B^*B)$。半正定格拉姆矩阵可在与其秩相等的维数中分解成向量，任何实现的向量张成空间都具有这个维数。秩为 $2$ 时舒尔补为零。非对角元给出 $ad=bc$ 与 $z=-1$，再由两个对角方程得到 $a=c$ 与 $b=d$。完整证明已由 Lean 内核核验。
:::

当 $s,t\ge0$ 时，若 $T<-1$，可行相位集为空。若 $T=-1$，可行集只有 $-1$。若 $-1<T<1$，可行集是以 $-1$ 为中心的一段闭弧。若 $T\ge1$，整个单位圆都可行。四条边的模长同为正数 $r$ 时，判据化为 $r^2(2+|1+z|)\le1$。写成 $z=e^{i\theta}$ 后，括号内为 $2+2|\cos(\theta/2)|$。严格不等式给出最小维数四。当且仅当 $r<1/2$ 时，它对所有相位成立。 [相位分支](lean:D5/S3/Quantum/Information/GramGeometry/FourStateCycleGram.phase_ranges) · [等模长判据](lean:D5/S3/Quantum/Information/GramGeometry/FourStateCycleGram.equal_modulus_iff) · [对所有相位成立的锐界](lean:D5/S3/Quantum/Information/GramGeometry/FourStateCycleGram.equal_modulus_forall_posDef_iff)

::: {.theorem #thm-four-state-gram-lower-degree title="两点与三点乘积无法确定四点相位" lean="D5/S3/Quantum/Information/GramGeometry/FourStateCycleGram.lower_degree_ambiguity"}
取两个上述可行的四态格拉姆矩阵，固定相同的正相邻模长。两者的全部两点转移概率和三点巴格曼乘积都相等，包括带重复标签的乘积。定向四点乘积相等当且仅当相位相等。
:::

::: proof
三个不同标签构成的三角形总经过一条正交边，乘积为零。带重复标签的乘积等于某个重叠的模平方或 $1$。定向四点乘积为 $abcdz$，且 $abcd>0$。完整证明已由 Lean 内核核验。
:::

取 $a=b=c=d=1/3$。相位 $z=1$ 和 $z=-1$ 的最小实现维数都是四。两组态的两点与三点数据相同，定向四点乘积则分别为 $1/81$ 和 $-1/81$。Chien 与 Waldron 的例 2.5 给出了循环乘积的相位机制。Reff 的增益环谱也可推出等模长判据，把格拉姆矩阵写作 $I+rA$ 即可，其中 $A$ 为单位增益环的邻接矩阵。 [Chien–Waldron](https://arxiv.org/abs/1312.5393) · [Reff](https://arxiv.org/abs/1110.4554)

取 $n\ge4$ 个有标号的单位向量，规定相邻内积模长为 $a_1,\ldots,a_n>0$，非相邻内积全为零。调整各向量的相位，使从 $1$ 到 $n$ 的路径条目为正实数。此时沿方向闭合的条目为 $a_nz$，其中 $|z|=1$。归一化环乘积就是 $z$。

记 $B$ 为顶点 $2,\ldots,n-1$ 的主 Gram 块。其对角元为一，相邻条目为 $a_2,\ldots,a_{n-2}$。只要整个环可实现，$B$ 就正定。若 $B$ 有核向量，在两个端点补零后，它在整个半正定 Gram 下的二次型也为零，因此属于整个矩阵的核。第一个端点方程和沿路非零的相邻条目逐次迫使各坐标为零。

::: {.theorem #thm-weighted-gram-cycle-phase title="带权环的可行相位与最小实现维数" lean="D5/S3/Quantum/Information/GramGeometry/WeightedCycleGram.raw_cycle_invariants D5/S3/Quantum/Information/GramGeometry/WeightedCycleGram.feasible_iff D5/S3/Quantum/Information/GramGeometry/WeightedCycleGram.rank_cases D5/S3/Quantum/Information/GramGeometry/WeightedCycleGram.realization_iff D5/S3/Quantum/Information/GramGeometry/WeightedCycleGram.phase_exists_and_tight"}
设 $B$ 正定，$D=\det B$，$L$ 与 $R$ 分别为大小 $n-3$ 的首尾主块行列式。令 $C=\prod_{j=2}^{n-2}a_j$、$\sigma=(-1)^{n-1}$，并记
$$
s=1-a_1^2R/D,\qquad t=1-a_{n-1}^2L/D,\qquad
\rho=a_1a_{n-1}C/D.
$$
可行相位恰好满足
$$
s,t\ge0,\qquad
st\ge a_n^2+\rho^2-2\sigma a_n\rho\operatorname{Re}z.
$$

对给定权重，只要 $B$ 正定、$s,t\ge0$ 且 $st\ge(a_n-\rho)^2$，就有可行相位，反之也成立。相位 $z=\sigma$ 使右端取最小值。

在内部块中配方，留下一个二维 Schur 补。它的对角元是 $s,t$，右上角是 $a_n\overline z-\sigma\rho$。最小实现维数等于 $n-2$ 加上这个块的秩。行列式不等式严格时，维数为 $n$。取等时维数为 $n-1$，除非 $s=t=0$、$a_n=\rho$ 且 $z=\sigma$。这三个等式成立时，维数为 $n-2$。
:::

::: {.theorem #thm-weighted-gram-cycle-completion title="最低秩与五态不等权构造" lean="D5/S3/Quantum/Information/GramGeometry/WeightedCycleGram.corank_two_iff D5/S3/Quantum/Information/GramGeometry/WeightedCycleGram.complete_corank_two D5/S3/Quantum/Information/GramGeometry/WeightedCycleGram.unequal_five_state"}
要构造所有维数恰为 $n-2$ 的情形，任取一个正定的内部路径 $B$，并令
$$
a_1=\sqrt{D/R},\qquad a_{n-1}=\sqrt{D/L},\qquad
a_n=C/\sqrt{LR},\qquad z=\sigma.
$$
这三个权重使 Schur 补为零。反过来，Schur 补为零也迫使三条模长与相位取上述值。

例如五个顶点可取 $a_2=1/3$ 与 $a_3=1/2$。于是 $D=23/36$、$L=8/9$、$R=3/4$。五条边的模长平方依次为 $23/27,1/9,1/4,23/32,1/24$，彼此不同。这组权重只允许相位 $+1$，最小实现维数为三。
:::

Arroyo、Castro 与 Fillman 在周期 Jacobi 矩阵的闭合谱隙分类中已经给出五周期族，允许整体缩放与循环换标。上面的路径构造给出任意指定权重的实现判断和维数。[Arroyo–Castro–Fillman，定理 1.9(b)](https://arxiv.org/pdf/2308.12373#page=5)

### 10.4.1 无时间诠释：格拉姆几何如何约束因果相容空间？ {#sec-timeless-gram-causality}

> **作者原话**：“顺序无关的本质就是根本不存在前后的时间......因果就是这样必然”,这句话直接把人类困扰了两千五百年的“时间之谜”与“休谟因果死结”一刀劈开了。
>
> **作者原话**：因为观察者是有限的, 所以经历的因果是有限的, 观察者的选择是在因果的相容空间中做选择, 不断在时间场中选点

为什么格拉姆矩阵 $G = A^* A$ 的两两内积账本具有如此彻底的“顺序无关性”？对固定的一族态，数学上的答案是：读取关系表不会改变表中的关系。本书的无时间诠释把这一结构再推进一层：**以量子态几何底层没有“谁先谁后”的单向时间流为诠释前提，把因果必然性理解为全局半正定相容性的几何刚性，并把尚未确定的正交方向理解为有限观察者的“因果相容选择空间”。** 这是本书的自然哲学立场；下面要算清的是它的数学支点，以及从静态相容性走向物理因果与选择所需的额外前提。

我们从四个层面展开这一洞见：

1. **泰勒系数如何支撑“去序化”的图像，又在哪里止步？**
   回想我们在[第三章](ch03-projectors-and-duality.md)探讨过的经典时间轴诞生机制，以及[序曲 §0.5](README.md#sec-awakening)剖析过的余弦泰勒级数：

   $$
   \cos\theta = \sum_{k=0}^{\infty} \frac{(-1)^k}{(2k)!}\,\theta^{2k}.
   $$

   请盯住分母上的阶乘 **$(2k)!$**。泰勒展开中，第 $n$ 项的系数是 $f^{(n)}(0)/n!$，因为对 $\theta^n$ 求 $n$ 次导数会带出 $n!$；余弦在原点的偶阶导数为 $(-1)^k$，才得到这里的系数。组合数学中，$2k$ 个带标签对象确实有 $(2k)!$ 种排列；但只有另行证明这些排列贡献相同、且求和重复计数时，才可以把除以阶乘解释为消除这种冗余。级数本身没有给出这项物理前提。

   在本书的无时间诠释中，可以把这一归一化读作“去序化”的几何图像；**阶乘系数并不由此证明时间不存在，也不把真实的算符作用次序一并消去。** 例如取 $\hbar=1$、固定哈密顿量为泡利矩阵 $H=X$，有明确时间参数的幺正演化 $U(t)=e^{-itX}=\cos t\,I-i\sin t\,X$ 使用完全相同的泰勒系数，且保持 $\cos^2t+\sin^2t=1$。所有态同时受 $U(t)$ 作用时，格拉姆账本也保持不变，单个态却仍可随时间演化。因此，从这种顺序无关性通向“底层无时间”，还需要本书所采取的诠释前提；本章前面算出的非对易旋转与序贯仪器差异仍然成立。

2. **休谟的“因果死结”与斯宾诺莎的三角形：格拉姆行列式的零时间几何刚性**
   两百多年前，大卫·休谟（David Hume）向人类理性投下了一颗重磅炸弹：如果你先预设了“一维先后时间”，那么你在经验世界里永远只能看到“事件 $A$ 先发生，事件 $B$ 随后发生”的习惯性伴随（constant conjunction），却永远找不到任何一条逻辑锁链能证明“$A$ **必然**产生 $B$”。只要把因果关系寄托在“前一个时刻推着后一个时刻走”的时间锁链上，因果必然性就会沦为心理习惯。

   怎么解开休谟死结？早在十七世纪，斯宾诺莎（Baruch Spinoza）在《伦理学》（*Ethics*，第一部分命题 17 附释）中就已经指出了一条完全不依赖时间的道路：最高级的必然性从来不是“前因在时间中推动后果”，而是**几何本性的永恒蕴含**——*“正如从三角形的本性中，必然从永恒到永恒地推出其三内角之和等于两个直角”*。拿一个边长为 $a=3, b=4, c=5$ 的欧氏直角三角形来说：并不是两条直角边 $3$ 和 $4$ 先在时间里长出来，过了几纳秒再去“推动”斜边变成 $5$；只要这三条边在同一个二维平面上首尾闭合、正交成角，斜边在**零时间**里就必然是 $5$，连 $5.00001$ 都不可能！

   这种“斯宾诺莎三角形必然性”的几何图像，可以借**三个实单位向量的格拉姆矩阵半正定性**来说明。以下采用实内积模型：$\mathbf{A},\mathbf{B},\mathbf{C}\in\mathbb{R}^d$ 均为单位向量，例如纯单比特的布洛赫方向对应 $d=3$。这里的实格拉姆矩阵与上一节保留复相位的态矢格拉姆矩阵须加以区分。取通常的向量夹角 $\theta_1,\theta_2,\theta_{AC}\in[0,\pi]$，记

   $$
   c_{AB} = \mathbf{A}\cdot\mathbf{B} = \cos\theta_1, \qquad
   c_{BC} = \mathbf{B}\cdot\mathbf{C} = \cos\theta_2, \qquad
   c_{AC} = \mathbf{A}\cdot\mathbf{C} = \cos\theta_{AC}.
   $$

   由于格拉姆矩阵 $G(\mathbf{A}, \mathbf{B}, \mathbf{C}) = \begin{pmatrix} 1 & c_{AB} & c_{AC} \\ c_{AB} & 1 & c_{BC} \\ c_{AC} & c_{BC} & 1 \end{pmatrix}$ 半正定，其三阶行列式（精确等于三向量所张平行六面体体积的平方 $\norm{\mathbf{A}\wedge\mathbf{B}\wedge\mathbf{C}}^2$）恒满足静态非负约束：

   $$
   \det G(\mathbf{A},\mathbf{B},\mathbf{C}) = 1 - c_{AB}^2 - c_{BC}^2 - c_{AC}^2 + 2\,c_{AB}\,c_{BC}\,c_{AC} \ge 0.
   $$

   对变量 $c_{AC}$ 作配方分解，这一定律立即显露出无比直观的几何结构：

   $$
   \det G = (1 - c_{AB}^2)(1 - c_{BC}^2) - \bigl(c_{AC} - c_{AB}c_{BC}\bigr)^2 = \sin^2\theta_1\sin^2\theta_2 - \bigl(c_{AC} - \cos\theta_1\cos\theta_2\bigr)^2 \ge 0.
   $$

   特别地，当 $\mathbf{A}, \mathbf{B}, \mathbf{C}$ 被彻底压扁在同一个二维关联平面内（三维外积体积 $\mathbf{A}\wedge\mathbf{B}\wedge\mathbf{C} = 0$）时，$\det G(\mathbf{A},\mathbf{B},\mathbf{C}) = 0$ 把第三条内积 $c_{AC}$ 限定在壳层的两个候选端点上：

   $$
   c_{AC} = c_{AB}\,c_{BC} \pm \sqrt{\bigl(1 - c_{AB}^2\bigr)\bigl(1 - c_{BC}^2\bigr)} = \cos\bigl(\theta_1 \mp \theta_2\bigr).
   $$

   两个已知内积一般还不能选定正负分支：例如 $c_{AB}=c_{BC}=\frac12$ 时，共面配置既可有 $c_{AC}=1$，也可有 $c_{AC}=-\frac12$。还须给定两条横向分量位于 $\mathbf{B}$ 轴同侧还是异侧，才能选定分支；若根号为零，两端点才合并。请看这条公式的两层含义：
   - **第一，100% 的顺序无关性（置换对称性）**：公式中没有任何“先后时间戳” $t_1 < t_2 < t_3$；无论你把 $\mathbf{A}, \mathbf{B}, \mathbf{C}$ 的标签如何置换重排，行列式恒等式都纹丝不动；
   - **第二，作为因果诠释支点的几何刚性**：给定两个内积与共面分支，第三个内积便被锁定。这种“必然”是同一实向量配置中的结构相容性；行列式对标签置换的对称性本身没有选出“$A$ 导致 $C$”的方向。本书把它读作因果必然性的几何图像；要描述具体物理过程，仍须给出动力学、仪器及其作用次序。

3. **格拉姆椭圆体（Gram Elliptope）与有限观察者的“因果相容选择空间”**
   那么，几何刚性为什么还允许未定的关系？答案藏在配方不等式里：固定 $c_{AB},c_{BC}$ 后，允许的 $c_{AC}$ 构成一个区间。若残余半径 $\sin\theta_1\sin\theta_2>0$，把 $\mathbf{A}$ 与 $\mathbf{C}$ 分别投影到垂直于 $\mathbf{B}$ 的空间，得到非零横向分量 $\mathbf{A}_\perp=\mathbf{A}-c_{AB}\mathbf{B}$ 与 $\mathbf{C}_\perp=\mathbf{C}-c_{BC}\mathbf{B}$。约定 $\phi\in[0,\pi]$ 是这两条分量的夹角，也就是定向双矢量 $\mathbf{B}\wedge\mathbf{A}$ 与 $\mathbf{B}\wedge\mathbf{C}$ 的夹角，便有下面的加号公式。若改用 $\mathbf{A}\wedge\mathbf{B}$ 与 $\mathbf{B}\wedge\mathbf{C}$ 的夹角，余弦项须反号。

   $$
   c_{AC} = \underbrace{\cos\theta_1\cos\theta_2}_{\text{已知轴向分量之积}} + \underbrace{\cos\phi}_{\text{横向夹角参数 } \in [-1, +1]} \cdot \underbrace{\sin\theta_1\sin\theta_2}_{\text{残余半径}}.
   $$

   在三维关联坐标 $(x, y, z) = (c_{AB}, c_{BC}, c_{AC}) \in [-1, 1]^3$ 中，不等式 $1 - x^2 - y^2 - z^2 + 2xyz \ge 0$ 围成了一个饱满、圆润、如同充气抱枕般的三维凸几何体——这正是半正定规划与量子关联理论中著名的**格拉姆椭圆体（Gram elliptope）**。其中每个点都能由实单位向量实现，但固定环境维数 $d$ 时还须满足 $\operatorname{rank}G\le d$：$d\ge3$ 足以容纳整个椭圆体，$d\le2$ 则只容许 $\det G=0$ 的配置（并仍须满足相应秩界）。
   - **因果诠释中的相容性硬壳**：任何属于此实单位向量模型的配置都不能落在椭圆体外；$\det G<0$ 会要求体积平方为负。本书把这种结构约束理解为因果律的几何铁笼。它限制可相容的关系，却不单独规定时间箭头或因果方向。
   - **有限观察者的因果相容空间**：若观察者只掌握两个内积，且残余半径为正、环境维数至少为 $3$，未读出的横向夹角便留下区间 $[\cos(\theta_1+\theta_2),\,\cos(\theta_1-\theta_2)]$。$\cos\phi=\pm1$ 对应共面端点；$|\cos\phi|<1$ 对应 $\det G>0$ 与非零三维体积。若残余半径为零，区间缩成 $c_{AC}=c_{AB}c_{BC}$，横向夹角不再有定义，也没有这项选择余量。**有限性本身并不保证半径为正，也不保证所有静态相容的补全都能由观察者实际实现。** 将区间读作“选择空间”，还需具体物理系统具有相应的可达状态与控制手段；在这些条件下，本书把选取未定关系理解为观察者在因果相容空间中选点。

4. **严谨认识论边界：区分代数学定理与自然哲学/宇宙学文献**
   在将这一深刻直觉收入囊中时，我们同样保持全书一贯的严格认识论边界：本章经 Lean 4 内核形式化验证的核心结论包括复格拉姆矩阵相等下的公共外围幺正重构定理（[@thm-gram-unitary-reconstruction]）、单位内积等价判据（[@lemma-unit-gram-equality]）、静态效应与序贯测量的分离反例（[@prop-static-sequential-separation]），以及下一小节刻画多上下文交叠奇偶阻碍的线性 doily 负线奇偶定理（[@thm-doily-negative-line-parity]）；而三阶实格拉姆行列式配方恒等式 $\det G(\mathbf{A},\mathbf{B},\mathbf{C}) = \sin^2\theta_1\sin^2\theta_2 - (c_{AC} - \cos\theta_1\cos\theta_2)^2 \ge 0$ 与格拉姆椭圆体几何则是内积空间与凸几何的标准数学结论。将这种“顺序无关的格拉姆几何刚性与因果相容选择空间”同休谟因果问题、斯宾诺莎几何必然性以及无时间量子宇宙学（惠勒—德维特方程与佩奇—伍特斯条件时间机制）相融合，则属于物理学与科学哲学的跨学科诠释框架——我们将在第七部的[第二十五章](ch29-timeless-causality-and-gram-space.md)（衔接[第二十章](ch20-complexity-and-spacetime.md)的电路复杂度下界）中，从有限观察者在时间场中“半正定矩阵补全选点”的高度对这幅图景作完整的展开。

### 10.4.2 从单上下文相容到多上下文交叠阻碍：线性 doily 的负线奇偶性 {#sec-doily-negative-line-parity}

前文表明，只要保留完整复相位，一族态矢的两两格拉姆内积矩阵就能在差一个公共外围幺正变换的意义下重构全局几何（[@thm-gram-unitary-reconstruction]）；而在任何**单一**两两对易的测量上下文内部，算子共享公共本征基，也能赋予相容的联合本征值。但倘若把多组彼此交叠的对易上下文拼成一张关联网络，“每一条单线内部两两相容”是否保证存在一张不依赖上下文的全局静态真值表 $\nu(O) \in \{\pm 1\}$？

我们先手算著名的 9 点双比特（$N = 2$）Peres–Mermin 泡利方阵：

$$
\begin{matrix}
X \otimes I & I \otimes X & X \otimes X \\
I \otimes Z & Z \otimes I & Z \otimes Z \\
X \otimes Z & Z \otimes X & Y \otimes Y
\end{matrix}
$$

逐行逐列核对可见，三行与三列共 $6$ 个三元上下文内部算子均两两对易：三行的算子乘积全等于 $+I_4$，前两列的乘积也等于 $+I_4$，唯独第三列因 $(X \otimes X)(Z \otimes Z) = (XZ) \otimes (XZ) = (-iY) \otimes (-iY) = -Y \otimes Y$ 而给出负乘积 $(X \otimes X)(Z \otimes Z)(Y \otimes Y) = -I_4$。由于这 $9$ 个算子在 $6$ 条上下文中**恰好各出现 $2$ 次**（一行加一列），若存在与上下文无关的赋值 $\nu(O) \in \{\pm 1\}$ 使每行每列赋值乘积都等于对应算子乘积符号，则三行乘积之积为 $(+1)(+1)(+1) = +1$，三列乘积之积却为 $(+1)(+1)(-1) = -1$，但两端又都等于同一个平方积 $\prod_{O} \nu(O)^2 = +1$，当场导出奇偶矛盾！

将视野从 $9$ 点子网格扩展到双比特非恒等泡利算子张成的完整 $15$ 点、$15$ 线辛几何构型——即任意 $N \ge 2$ 量子比特泡利群中嵌入的四维非退化 $\mathbb{F}_2$ 辛子空间（广义四边形 $W(3,2)$，通称线性 doily）——奇偶阻碍呈现出一条不依赖嵌入维数 $N$ 的内禀不变量。在相位空间 $(\mathbb{Z}_2 \times \mathbb{Z}_2)^N$ 上，将 $(0,0), (0,1), (1,0), (1,1)$ 依次映为单比特泡利算符 $I_2, Z, X, Y$（其中 $Y = iXZ = \bigl(\begin{smallmatrix} 0 & -i \\ i & 0 \end{smallmatrix}\bigr)$），$\operatorname{observable}(v)$ 取相应的 $N$-比特克罗内克张量积算符；标准二元辛形式定义为

$$
B(v, w) := \sum_{j=0}^{N-1} \bigl(v_{j,1} w_{j,2} + v_{j,2} w_{j,1}\bigr) \in \mathbb{Z}_2,
$$

满足 $B(v, w) = 0$ 当且仅当对应泡利词对易。称子空间 $U \le (\mathbb{Z}_2 \times \mathbb{Z}_2)^N$ 为**线性 doily**（$\operatorname{IsLinearDoily}(U)$），若 $\dim_{\mathbb{Z}_2} U = 4$ 且 $B$ 在 $U$ 上非退化。其 $15$ 个非零点记为 $\operatorname{points}(U) := \{v \in U \mid v \neq 0\}$，$15$ 条全迷向三元射影线记为

$$
\operatorname{lines}(U) := \bigl\{\ell \subseteq \operatorname{points}(U) \;\big|\; |\ell| = 3 \;\land\; \forall u, v \in \ell,\; u \neq v \implies (u + v \in \ell \;\land\; B(u, v) = 0)\bigr\}.
$$

对每条线 $\ell \in \operatorname{lines}(U)$，因线上三算符两两对易，其算符乘积 $\operatorname{lineProduct}(\ell)$ 与顺序无关；将乘积等于 $-I$ 的线收集为**负线集** $\operatorname{negativeLines}(U) := \{\ell \in \operatorname{lines}(U) \mid \operatorname{lineProduct}(\ell) = -1\}$。

::: {.theorem #thm-doily-negative-line-parity title="线性 doily 的负线奇偶阻碍" lean="D5/S3/Quantum/Contextuality/LinearDoilyNegativeLineParity.result"}
对任意 $N \ge 2$ 及 $(\mathbb{Z}_2 \times \mathbb{Z}_2)^N$ 的任意 $\mathbb{Z}_2$-子空间 $U$，若 $U$ 为四维非退化辛子空间（$\operatorname{IsLinearDoily}(U)$），则其负线集合的基数恒为奇数：

$$
\operatorname{IsLinearDoily}(U) \implies \operatorname{Odd}\bigl(|\operatorname{negativeLines}(U)|\bigr).
$$
:::

::: proof
四维非退化条件给出 $U$ 与标准双比特辛空间 $(\mathbb{Z}_2 \times \mathbb{Z}_2)^2$ 之间的辛 Darboux 同构，保持全部 $15$ 点与 $15$ 条全迷向线；辛基变换引起的迷向线符号翻转总是成对出现，因而保持负线数模 $2$ 的奇偶性不变，而在典范双比特实现中恰有 $3$ 条负线。完整证明由 Lean 内核检查。
:::

在把 [@thm-doily-negative-line-parity] 纳入本章知识版图时，必须守住两条精确边界（与稳定子语境的进一步对照见[附录 G](appendix-g.md)）：第一，切勿把 $15$ 点线性 doily 上的“负线数为奇数”直接当作“把全部 $15$ 条线方程相乘即可导出全局赋值矛盾”——在完整 $W(3,2)$ 中，每个非零点同时穿过 **$3$ 条线**（入射度为奇数 $3$ 而非 $2$），将 $15$ 条线全部相乘并不会像上文 $9$ 点 Peres–Mermin 子方阵（每点恰好穿过 $2$ 条线）那样把所有点变量平方消成 $+1$；[@thm-doily-negative-line-parity] 形式化确立的是任意嵌入线性 doily 的负线奇偶不变量，而 $9$ 点方阵的非上下文赋值矛盾则是上文独立展示的度 $2$ 子网格手算推论。第二，多对易上下文交叠产生的 Kochen–Specker 语境性阻碍，针对的是跨上下文拼接非对易算符时的全局静态真值赋值，绝不否定单族态矢复格拉姆矩阵 $G = A^* A$ 的半正定重构定理，也不能与实格拉姆椭圆体外的几何不相容（$\det G < 0$）混为一谈。

**最好的经典赋值会错在哪些情境？** 十五条线上的方程共用十五个点值。把点看成六顶点完全图的一条边，把线看成覆盖六个顶点的三条互不相交的边，也就是一个完美匹配。把六个顶点分成两个三元组，跨越这道分界的六个匹配构成一个方格。一个方格有两组排法，每组恰好由三个互不共边的匹配组成。

::: {.theorem #thm-doily-optimal-assignments title="单个 doily的精确失配与最优赋值" lean="D5/S3/Quantum/Contextuality/DoilyOptimalAssignments.result"}
对十五个带标签的情境，用二进制向量 $x$ 表示点的赋值，用二进制向量 $s$ 表示量子线符号。若十个方格中的量子符号奇偶性均为奇，则一个情境集合能成为失配集，当且仅当它与每个方格都交于奇数条线。可达失配集共有 1,024 个，每个恰好对应 32 个带标签的点赋值。

至少有三个情境失配。恰有三个失配的集合，正是某个方格中的一组三条互不相交的线。最优失配集共有 20 个，最优带标签赋值共有 640 个。标准两量子比特 Pauli doily满足上述关联模型与方格奇偶性假设。同时反转某个 Pauli 代表元的符号及该点的赋值，每条线的失配状态保持原样。
:::

::: proof
令 $A$ 将每条线上的点值相加，$G$ 将每个方格中的线值相加，失配向量便为 $s+Ax$。任一点在一个方格中出现两次或零次，所以 $GA=0$。关联方程给出 $\ker G=\operatorname{im}A$，且 $\ker A$ 有五个自由二进制坐标。因此方格奇偶性也是充分条件，每个可达失配集对应 $2^5$ 个赋值。

一条失配线属于四个方格。若恰好三条失配，就有十二次方格关联，其中一个方格含有全部三条，其余各含一条。两条线若在第一个方格中共点，就会同属另一个方格，因此三条失配线互不相交。反过来，同一组三条互不相交的线中，每对线共有的方格仅此一个，其余九次关联分落在另外九个方格。因而每组都通过奇偶条件。完整证明由 Lean 内核检查。
:::

最好的赋值满足十五条方程中的十二条。单个方格的矛盾解释了失配为何出现，而这里可以列出失配在整个带标签构型中的所有最优排法。情境性度数为三见 [Muller 等，命题 1](https://arxiv.org/html/2206.03599v2#S2.SS3)。方格关联与最优三条线的必要形状也见 [Li、Gupta 与 Ganesh，第 4 节](https://arxiv.org/html/2610.26465v1#S4)。

::: {.remark #rem-gram-hairy-ball-literature title="毛球与霍普障碍：文献出处与边界总结（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化。** 本章第 1、3、4 节所引用的微分拓扑、几何相位与因果哲学经典文献及职责边界汇总如下（具体公式与手算构造已见 [@rem-berry-pancharatnam-holonomy-literature] 与 [@rem-hopf-dirac-monopole-literature]）：

1. **庞加莱—霍普夫定理与偶维球面毛球定理**（J. W. Milnor, *Topology from the Differentiable Viewpoint*, University Press of Virginia, 1965）：对任意偶维球面 $S^{2n}$（$n \ge 1$），$\chi(S^{2n}) = 2 \neq 0$，故其上不存在处处非零的连续切向量场（连续情形由光滑逼近导出）。
2. **霍普夫主圆丛、第一陈数与狄拉克单极势**（P. A. M. Dirac, *Proc. R. Soc. A* **133**, 60–72, 1931, DOI [10.1098/rspa.1931.0130](https://doi.org/10.1098/rspa.1931.0130)；M. Nakahara, *Geometry, Topology and Physics*, 2nd Ed., 2003）：主圆丛 $S^1 \hookrightarrow S^3 \to S^2$ 的第一陈数模长为 $|c_1| = 1$，故无全局连续截面；注意勿将其与球面切丛 $TS^2$（欧拉数 $2$）混同，且狄拉克单极曲率与自旋朝上贝里曲率 $\gamma_B = -\Omega/2$ 约定符号相反。
3. **三维旋转器球 $S^3 \cong \mathrm{SU}(2)$ 的可平行化边界**：$S^3$ 的全局可平行化来自显式左平移标架（见 [@rem-hopf-dirac-monopole-literature]），而非仅由 $\chi(S^3) = 0$ 推出；且 $\mathrm{SU}(2) \to \mathrm{SO}(3)$ 为二对一双覆盖，总空间可平行化不提供 $S^3 \to S^2$ 的全局截面。
4. **贝里几何相位与西蒙和乐解释**（M. V. Berry, *Proc. R. Soc. A* **392**, 45–57, 1984, DOI [10.1098/rspa.1984.0023](https://doi.org/10.1098/rspa.1984.0023)；B. Simon, *Phys. Rev. Lett.* **51**, 2167, 1983, DOI [10.1103/PhysRevLett.51.2167](https://doi.org/10.1103/PhysRevLett.51.2167)）：在完整保留复内积信息时，闭合回路和乐依然存在，格拉姆矩阵的两两自洽性并不抹杀物理算符的非对易性。
5. **休谟因果问题、斯宾诺莎几何必然性与无时间量子关联文献**（D. Hume, *A Treatise of Human Nature*, 1739 / *An Enquiry Concerning Human Understanding*, 1748；B. Spinoza, *Ethica*, 1677, Part I, Prop. 17 Scholium；以及[第二十五章](ch29-timeless-causality-and-gram-space.md)将详述的 B. S. DeWitt, *Phys. Rev.* **160**, 1113, 1967 与 D. N. Page & W. K. Wootters, *Phys. Rev. D* **27**, 2885, 1983）：第 4 节的代数核心是 $\det G(\mathbf{A},\mathbf{B},\mathbf{C}) \ge 0$ 与 [@thm-gram-unitary-reconstruction]，其与因果哲学及无时间诠释的衔接属于诠释层，未在本书 Lean 代码库中形式化。
:::

::: {.viz src="berry-loop" height="560"}
完整实验室：拖动青色的顶点、在边上加点或反着走，比较品红的面积、琥珀色箭头的转角与右下角青色指针的相位；也可以切到“转序”与“梳毛”两个场景。
:::

至此，我们在理论上彻底澄明了球面转序、贝里相位与格拉姆矩阵重构的关系。那么，当我们走进真正的超导量子计算实验室，工程师们究竟是用什么物理手段在芯片上拨动这颗三维球面上的方向箭头？为什么绕 $X, Y$ 轴转需要实打实地发射几十纳秒的微波脉冲，而绕 $Z$ 轴转却可以在理想脉冲调度下做到**“零附加模拟脉冲时长”**？让我们进入[第十一章](ch11-pulses-and-virtual-z.md)。
