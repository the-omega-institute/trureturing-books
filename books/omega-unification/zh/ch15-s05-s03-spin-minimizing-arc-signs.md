# Spin(n) 极小圆弧、Clifford 提升符号与尖锐探针标定

令 $n\ge2$，令 $R\in\mathrm{SO}(n)$ 为已知的相对端点，并从一个已知且相干的 $\mathrm{Spin}(n)$ 初始点提升一条 $I$ 到 $R$ 的最短弧。端点落在割点集时，需要多少个经过标定的向量探针，才能对所有极小弧统一恢复端点提升符号？

若 $V=\ker(R+I)$ 且 $\dim V=2m>0$，每个极小对数在 $V^\perp$ 上都是主值对数，在 $V$ 上都是 $\pi J$，其中 $J$ 是正交复结构。$\mathrm O(2m)/\mathrm U(m)$ 的两个连通分支给出两个提升符号。一个测量包中的所有探针列使用同一个中点分支；分支可在不同测量包之间被对手改变。若探针在 $V$ 上的投影张成 $W$，则两个符号对所有允许分支一致可观测，当且仅当 $\dim W\ge2m-1$。设 $B$ 是标定探针在 $V$ 上的投影矩阵，令 $BB^{\mathsf T}$ 在 $V$ 上最小的两个特征值为 $0\le\lambda _1\le\lambda _2$，则精确的半分离为

$$
\delta_{\mathrm F}(B)=\sqrt{\lambda _1+\lambda _2},
\qquad
\delta_{\mathrm{op}}(B)=\sqrt{\lambda _2}.
$$

这些是闭球阈值：对抗性的 Frobenius 误差半径（相应地，算子误差半径）必须严格小于所示半间隙；等号处闭球相交。两个公式都能取到。对于偶数坐标符号变化的坐标子群，统一识别所需的最少单位探针数在偶数 $n$ 时为 $n-1$，奇数 $n$ 时为 $n-2$；在此最少列数下，最优的最坏情形平方半间隙分别为 $1$ 与 $2/n$。因此 $n=3$ 恢复此前 Hopf 的 $\sqrt{2/3}$ 阈值。

以下为书面证明。正交群的极小测地线与主值斜对数分类见 Dolcetti–Pertici 的 Theorem 4.11 与 Theorem 3.3（DOI [10.1515/advgeom-2018-0012](https://doi.org/10.1515/advgeom-2018-0012)，开放文本 [arXiv:1611.00588](https://arxiv.org/abs/1611.00588)）。该文使用迹/Frobenius 度量；本章度量的平方长度为其一半，故极小元相同。Holmes–Paulsen 的 Proposition 2.1（DOI [10.1016/j.laa.2003.07.012](https://doi.org/10.1016/j.laa.2003.07.012)）提供 Parseval 框架的一擦除背景。下文对任意单位列直接证明半间隙上界，再用熟知的正交列和等行能量构造取等。

上面的符号阈值针对中点测量。周期历史的期望 Gram 矩阵有另一条界线：最短提升下，两条正交 Hopf 轴可以与带符号读数相等，三轴相等则强制常量。末节给出两轴情形的精确滞后分类。

## 设定与中点分支 {#ou-spin-setting}

写 $\mathfrak{so}(n)$ 为实斜对称矩阵，并采用

$$
\langle X,Y\rangle=-\tfrac12\operatorname{tr}(XY),
\qquad
\|X\|_{\mathrm F}^2=\operatorname{tr}(X^{\mathsf T}X)=-\operatorname{tr}(X^2).
$$

将此内积平移为 $\mathrm{SO}(n)$ 上的双不变度量。从 $I$ 出发的测地线是 $\gamma_A(t)=\exp(tA)$；在 $0\le t\le1$ 上其长度为 $\|A\|_{\mathrm F}/\sqrt2$。因此最短弧恰对应于范数最小的斜对数。极小路径按常速参数化，其中点是 $M_A=\exp(A/2)$；等价地可取半弧长中点。已知初始标架可放在该表达式左侧或右侧；用这个已知正交标架输运全部标定向量，不改变秩和任一报告范数。以下在共同标架中工作。

测量包模型是结论的一部分。置 $P=(x_1,\ldots,x_r)$，其中各列是经过标定的单位向量。一个包通过同一个极小中点分支，理想报告为 $Y_A=M_AP$；若有模拟误差，则观测为 $Y_A+N$，其中 $\|N\|_{\mathrm F}\le\eta$ 或 $\|N\|_{\mathrm{op}}\le\eta$。记 $P_V$ 为到 $V$ 的正交投影，$B=P_VP$ 为投影探针矩阵。分支在一个测量包内固定，可在不同允许测量包之间对抗性改变。完整向量包即使包含多列同时观测，也计作一次数字奇偶查询；每列分别选择分支的模型不在本结论范围内。

当负块为空，即 $V=0$（等价于 $m=0$，也是符号总账中的 $E=0$ 情形）时，极小元唯一，只有一个相干提升符号。此类查询没有隐藏符号，应当与隐藏端点符号无关地统一排除。第一个非平凡情形是 $m=1$。

## 极小对数的精确分类 {#ou-spin-minimal-logarithms}

::: {.remark #rem-ou-spin-minimal-logarithms title="割点处的精确极小对数"}
**定理。** 令 $R\in\mathrm{SO}(n)$，令 $V=\ker(R+I)$ 且 $\dim V=2m$。满足 $\exp A=R$ 的每个最短对数 $A\in\mathfrak{so}(n)$ 都与 $R$ 对易。在 $V^\perp$ 上，它是唯一主值斜对数，旋转角属于 $(-\pi,\pi)$。在 $V$ 上恰有

$$
A|_V=\pi J,
\qquad J^{\mathsf T}=-J,
\qquad J^2=-I_V.
$$

若 $m=0$，对数唯一。若 $m>0$，极小对数集合是 $V$ 上正交复结构的紧空间，按复标架的两种取向分成两个连通分支；每个极小值都能取到。
:::

把 $\mathbb R^n$ 正交分解为 $V_+=\ker(R-I)$、$V$ 和按不同角度 $0<\theta<\pi$ 分组的实谱子空间

$$
V_\theta=\ker(R^2-2\cos\theta\,R+I).
$$

因为 $A$ 与 $\exp A=R$ 对易，所以它保持这些多项式的核。重复角的整个 $V_\theta$ 被保持；其中任意预选的二维旋转平面则未必被保持。在 $V_\theta$ 上定义

$$
K=\frac{R-\cos\theta\,I}{\sin\theta}.
$$

由 $R^{\mathsf T}=R^{-1}$ 及该子空间的谱关系，$K^{\mathsf T}=-K$ 且 $K^2=-I$，所以 $K$ 是正交复结构。$A$ 与 $K$ 对易，故可视为复内积空间 $(V_\theta,K)$ 上的斜 Hermitian 算子。其指数是复标量 $e^{i\theta}I$；复谱定理给出特征值 $i(\theta+2\pi\ell_j)$，其中 $\ell_j\in\mathbb Z$。每个特征值对实 Frobenius 范数平方的贡献是 $2(\theta+2\pi\ell_j)^2$。由于 $0<\theta<\pi$，最小值只在全部 $\ell_j=0$ 时达到；此时 $A|_{V_\theta}=\theta K$。

在 $V_+$ 上，实斜矩阵的旋转频率属于 $2\pi\mathbb Z$，最小值要求全部为零。在 $V$ 上，旋转频率属于 $(2\mathbb Z+1)\pi$，最小值要求绝对值全部为 $\pi$。由于 $\det R=1$，$\dim V=2m$ 为偶数；等号条件恰是 $A|_V=\pi J$ 且 $J^{\mathsf T}=-J$、$J^2=-I_V$。反过来，任意这样的 $J$ 与其他谱子空间上的主值对数合在一起，都指数为 $R$ 并达到各项范数下界。由上述测地线长度公式，这恰好给出所有最短弧。

当 $m>0$ 时，$J$ 的空间为紧齐性空间 $\mathrm O(2m)/\mathrm U(m)$。稳定子 $\mathrm U(m)$ 连通且包含于 $\mathrm{SO}(2m)$，所以恰有两个连通分支，对应复标架的两种实取向。中点在 $V$ 上满足 $\exp(\pi J/2)=J$，在 $V^\perp$ 上固定；因此理想报告的可变部分恰是 $JB$。

## Clifford 提升与两个符号 {#ou-spin-clifford-lifts}

在实 Clifford 代数 $\mathrm{Cl}_{0,n}$ 中固定 $e_i^2=-1$。对带正交定向基 $(u,v)$ 的平面，正向 $\pi$ 块的提升为

$$
\exp\!\left(\frac\pi2uv\right)=uv,
$$

因为通过 $\exp(\theta uv/2)$ 共轭，$u$ 按正角 $\theta$ 朝向 $v$。在 $V$ 上选定一个定向参考体积。若把 $J$ 写成 $m$ 个定向的 $\pi$ 平面，所有双向量的乘积就是 $V$ 的 Clifford 体积元，再乘上 $V^\perp$ 上固定的提升。翻转复取向会翻转该乘积，从而使端点提升乘以中心元 $-1$。无论隐藏的是哪一个符号，只要端点和相干初始提升已登记，两个分支都允许；不引入算术或可用性条件。

对坐标子群，令 $D_A$ 是在偶子集 $A\subset\{1,\ldots,n\}$ 上取 $-1$、其余坐标取 $+1$ 的对角矩阵。该子群在 $\mathrm{Spin}(n)$ 中的原像由带符号的偶 Clifford 单项式 $\pm e_A$ 组成，其中 $e_A=\prod_{i\in A}e_i$，乘积按坐标递增顺序取。商去覆盖核 $\{1,-1\}$ 后有 $2^{n-1}$ 个颜色，由偶子集标记。对偶数大小的 $A,B$，提升满足中心对易子关系

$$
 e_Ae_B=(-1)^{|A\cap B|}e_Be_A.
$$

这就是下文的坐标符号总账。$n=3$ 时该子群是四元数群 $Q_8$，是四个对角旋转的原像；相同的中心符号就是四元数提升符号。

## 提升符号的统一可观测性 {#ou-spin-observability}

::: {.remark #rem-ou-spin-observability title="尖锐秩阈值"}
**定理。** 令 $m>0$，令 $W\subseteq V$ 为标定探针投影的张成空间。对所有允许的极小弧分支，两个中点复取向给出不同的向量报告，当且仅当

$$
\dim W\ge 2m-1.
$$

这是逐包陈述：一个包中的所有列使用一个分支。若对手能够为每列重新选择分支，则本结论不声称可观测性。
:::

先证充分性。设 $J,J'$ 是相反取向的复结构，并且在 $W$ 上相同。对每个 $w\in W$，

$$
J'Jw=J'^2w=-w=J^2w.
$$

所以它们在 $JW$ 上也相同，进而在 $U=W+JW$ 上相同；$U$ 对两者都不变。若 $\dim W\ge2m-1$，则 $U$ 不可能是适当的复子空间：适当的 $J$-不变子空间的余维至少为二且为偶数。因此 $U=V$，从而 $J=J'$，与取向相反矛盾。

再证必要性。若 $\dim W\le2m-2$，先选一个包含 $W$ 的实子空间 $U$，使 $\dim U=2m-2$。在 $U$ 和二维正交补 $E=U^\perp\cap V$ 上分别选正交复结构 $J_U,J_E$，再置 $J=J_U\oplus J_E$、$J'=J_U\oplus(-J_E)$。当 $m=1$ 时取 $U=0$。这两个复结构只在 $E$ 上相反，因而复取向相反，却在每个探针上相同，于是两个提升符号给出同一个测量包。若事先固定两个特定分支，较少探针也可能分辨它们。

## Frobenius 与算子间隙的精确式 {#ou-spin-norm-gap}

::: {.remark #rem-ou-spin-norm-gap title="任意标定下的尖锐范数间隙"}
**定理。** 令 $J,J'$ 是 $V$ 上取向相反的正交复结构。令 $B$ 为探针在 $V$ 上的标定投影矩阵，置

$$
C=BB^{\mathsf T},
\qquad 0\le\lambda _1\le\lambda _2
$$

为 $C$ 在 $V$ 上最小的两个特征值。则所有相反取向分支之间的堆叠向量报告最小分离为

$$
\min\|(J-J')B\|_{\mathrm F}=2\sqrt{\lambda _1+\lambda _2},
\qquad
\min\|(J-J')B\|_{\mathrm{op}}=2\sqrt{\lambda _2}.
$$

取最小两个协方差特征方向张成的二维平面，选择保持该平面的 $J$ 并只在那里翻转，即可同时取到两个极小值。在全体 $V$ 上使用正交探针时，Frobenius 间隙为 $2\sqrt2$、算子间隙为 $2$；在正交余维一探针空间上，两个间隙都是 $2$。
:::

先说明相反取向必使 $J+J'$ 奇异。假设 $J+J'$ 可逆，考虑斜矩阵

$$
H_t=(1-t)J+tJ',\qquad 0\le t\le1,
$$

端点 $H_0=J$、$H_1=J'$ 可逆。若 $0<t<1$ 且 $H_tv=0$、$v\ne0$，则

$$
(1-t)\|Jv\|=t\|J'v\|.
$$

正交性给出 $\|Jv\|=\|J'v\|=\|v\|$，故 $t=1/2$；但此时 $(J+J')v=0$，矛盾。因此整条路径可逆，$-H_t^2=H_t^{\mathsf T}H_t$ 正定。其正定平方根连续地依赖 $t$ 并与 $H_t$ 对易，所以极分解因子 $S_t=H_t(-H_t^2)^{-1/2}$ 连续，满足 $S_t^{\mathsf T}=-S_t$、$S_t^2=-I$，从而 $S_t^{\mathsf T}S_t=I$。它连接 $J$ 与 $J'$，使两端有相同复取向，矛盾。

于是可取 $0\ne v$ 使 $J'v=-Jv$。$v,Jv$ 正交，故 $E=\operatorname{span}\{v,Jv\}$ 是二维的；$J'Jv=v$，所以 $E$ 对两种结构都不变。由斜对称性，$E^\perp\cap V$ 也对两者不变，且 $(J-J')|_E=2J|_E$。因此 $P_E(J-J')B=2JP_EB$，正交补的贡献不能抵消此分量。

对这样的 $E$，有

$$
\|(J-J')B\|_{\mathrm F}^2\ge4\operatorname{tr}(P_EC),
\qquad
\|(J-J')B\|_{\mathrm{op}}\ge2\|P_EB\|_{\mathrm{op}}.
$$

二维迹的极小极大原理给出 $\operatorname{tr}(P_EC)\ge\lambda _1+\lambda _2$，算子极小极大原理给出 $\|P_EB\|_{\mathrm{op}}\ge\sqrt{\lambda _2}$。为取等，令 $E$ 为最小两个协方差特征方向张成的平面，在 $E$ 和 $E^\perp\cap V$ 上分别选择正交复结构。只翻转 $E$ 上的结构，便有 $(J-J')B=2JP_EB$，两个不等式同时取等。

半径为 $\eta$ 的闭合对抗误差球能够精确分类两个理想报告集，当且仅当 $2\eta$ 严格小于它们的分离。等号处两个闭球在其中点相交，更大半径也破坏统一保证。因此 Frobenius 报告的精确半间隙是 $\sqrt{\lambda _1+\lambda _2}$，算子报告的精确半间隙是 $\sqrt{\lambda _2}$。对非正交标定，这些式子就是完整答案；正交控制只是后面的优化选择。

## 坐标标定与全局尖锐半径 {#ou-spin-coordinate-calibration}

取 $R$ 属于偶坐标对角符号子群。此时 $V$ 是 $R$ 取 $-1$ 的坐标子空间，维数为偶数 $2m$。坐标颜色是 $2^{n-1}$ 个偶符号模式。已知的带符号对角作用只对探针行作符号变化，故每个坐标投影的秩与协方差特征值不变。

统一标定要求每个非零坐标负空间都满足 $\operatorname{rank}(P_VP)\ge\dim V-1$；较小子空间上的投影也可以满秩。最大负空间在偶数 $n$ 时维数为 $n$，奇数 $n$ 时维数为 $n-1$。由于 $\operatorname{rank}(P_VP)\le r$，必要的列数分别为 $r\ge n-1$ 和 $r\ge n-2$。以下在此最少列数下优化最坏情形半间隙。

### 偶数 $n$

取 $r=n-1$ 个单位探针列。对最大坐标平面 $V=\mathbb R^n$，协方差 $C=BB^{\mathsf T}$ 的迹为 $n-1$，秩至多为 $n-1$。其第二小特征值至多为 $1$：若秩更小则显然；若秩为 $n-1$，正特征值平均为 $1$。Frobenius 半间隙平方为 $\lambda _1+\lambda _2=\lambda _2\le1$，算子半间隙平方也至多为 $1$。正交列达到等号。此时协方差是谱为 $0,1,\ldots,1$ 的正交投影；主子矩阵交错说明每个更小的偶坐标平面的第二小协方差特征值至少为 $1$。所以尖锐的最坏情形平方半间隙是

$$
\boxed{\eta_{\mathrm F,*}^2=\eta_{\mathrm{op},*}^2=1,
\qquad r_*=n-1\quad(n\text{ 为偶数}).}
$$

全平面的迹界取等迫使 $n-1$ 个正协方差特征值全为 $1$，因而 $B^{\mathsf T}B=I_{n-1}$，刻画了此处的 Parseval 等号情形。

$n=2$ 时，唯一非平凡坐标端点有 $V=\mathbb R^2$。一个单位探针的秩为一，正好达到 $2m-1=1$ 的阈值；两种范数的间隙为 $2$，半间隙为 $1$。这是只有一个坐标平面和一个探针的退化偶数情形。

### 奇数 $n$

此时最大的偶坐标平面维数为 $n-1$。置 $r=n-2$，令 $P$ 为任意列均为单位向量的 $n\times r$ 矩阵。记第 $i$ 行为 $p_i$、$G=P^{\mathsf T}P$，则 $\operatorname{tr}G=r$。删去第 $i$ 行得到一个最大负平面，其协方差的最小特征值为零，第二小特征值是

$$
\lambda_{\min}(G-p_i^{\mathsf T}p_i).
$$

令 $t$ 为这些数的最小值，即最大负平面上的最坏情形平方半间隙。若 $t=0$，所需上界已经成立。若 $t>0$，则 $H=G-tI$ 正定。事实上，$G-p_i^{\mathsf T}p_i\succeq tI$ 给出 $H\succeq p_i^{\mathsf T}p_i\succeq0$。若存在 $w\ne0$ 使 $Hw=0$，这些不等式迫使所有 $p_iw=0$，从而 $Gw=0$，与 $Gw=tw$ 矛盾。同一不等式经 $H^{-1/2}$ 合同变换给出

$$
 p_iH^{-1}p_i^{\mathsf T}\le1.
$$

对 $i$ 求和得到

$$
 n\ge\operatorname{tr}(H^{-1}G)
 =\sum_{j=1}^{r}\frac{g_j}{g_j-t}
 \ge\frac{r}{1-t},
$$

其中 $g_j>t$ 是 $G$ 的特征值，且平均值为 $1$，故 $t<1$；最后一步用 $g\mapsto g/(g-t)$ 在 $g>t$ 上的凸性。因此 $t\le1-r/n=2/n$。这是任意单位列标定所能达到的最坏情形平方半间隙的上界。

为取等，取 $P$ 的正交列张成下列两列的正交补：

$$
 c_i=\sqrt{\frac2n}\cos\frac{2\pi i}{n},
 \qquad
 s_i=\sqrt{\frac2n}\sin\frac{2\pi i}{n},
 \qquad 0\le i<n.
$$

这两列正交归一，$P$ 的每一行平方范数为 $r/n$，并且 $G-p_i^{\mathsf T}p_i$ 的最小特征值为 $1-r/n=2/n$。凸性步骤取等迫使所有正的 $g_j$ 都等于 $1$；行界取等迫使行范数相等。因此等号族在自然的探针坐标正交变换下是等行能量的 Parseval 标定。

所以奇数维的精确标定为

$$
\boxed{\eta_{\mathrm F,*}^2=\eta_{\mathrm{op},*}^2=\frac2n,
\qquad r_*=n-2\quad(n\text{ 为奇数}).}
$$

更小的偶坐标平面包含在某个最大平面中。主子矩阵交错只能增大其两个最小协方差特征值，所以最大平面控制最坏情形。无噪声的统一符号识别同时满足且仅满足 $\operatorname{rank}(P_VP)\ge\dim V-1$。

## 两次同址半步保留什么 {#ou-spin-factor-halving}

前面排除了没有隐藏符号的查询。这时极小中点唯一，恰好可以分清两个问题。把算子沿群弧走一半，作用在探针上，会把探针送到球面短弧的中点吗？

以四维原生门为例。这里用 $A$ 表示门本身，$\alpha,\beta$ 是两个纯虚符号三元组。把 64 个门址的左右因子角从 $\pi/3$ 各减半到 $\pi/6$，提议的 `MODEL` 改为

$$
\begin{aligned}
Aq&=\frac{(1+\alpha)q(1-\beta)}4,\\
Mq&=\frac{(3+\alpha)q(3-\beta)}{12}.
\end{aligned}
$$

**手工推导 `ARGUED`。** $A$ 固定一个二维平面，在正交补上转 $2\pi/3$，故没有负单位特征值。由[极小对数分类](#ou-spin-minimal-logarithms)，$M$ 就是唯一群中点，$M^2q=Aq$ 连符号都保留。取 $q=1$，$\alpha=i+j+k$，$\beta=-i+j+k$。第一步给出 $(5+3i+j-k)/6$，圆球中点却是 $(3+i+j-k)/\sqrt{12}$。两步用时 $2\log(6/5)$，原步用时 $\log2$。

对每条合法原边，若在两条路径各自的时间中点观察探针，就会得到两个不同的有符号状态。令 $x$ 为单位探针在转动平面上的投影长度平方。原重叠 $c=1-3x/2$，两段各有重叠 $s=1-x/2$。严格守卫 $0<c<1$ 等价于 $0<x<2/3$。此时 $2s^2-1<c$，而 $s^2>c$，故

$$
\begin{aligned}
2\arccos s&>\arccos c,\\
-2\log s&<-\log c.
\end{aligned}
$$

固定分量使弧偏离大圆，重叠相乘又使较长的折线耗时更短。[三种中点的比较](appendix-a-native-factor-halving.md#ou-factor-half-midpoints)解释这两个不同的状态何时会在弧体上读作同一个尖端。[有理边界与时钟](appendix-a-native-factor-halving.md#ou-factor-half-clock)还说明 $2/3\le x\le1$ 时两个半步仍合法，原门已禁用。

若在每一步用独立随机数按当前状态抽取门址，第二步就可能抽到逆门址而返回。此时半步门把有符号有理单位球上的有限轨道扩成稠密的可数无穷类。[总度判据](appendix-a-native-factor-halving.md#ou-factor-half-degree)排除了常权平稳概率，[分母构造](appendix-a-native-factor-halving.md#ou-factor-half-height)却能在一个指定倾斜量上恢复原逐点高度律 $\mu$。

**按指令次数看，和按用时看，能保住同一份高度律吗？** 从完整零点律 $p$ 只抽一次带符号、计重数的标记，固定有限正增益，各标记共用一个重叠权。在指令历元，[独立乘积不可能平稳](appendix-a-native-factor-halving.md#ou-factor-half-product)，但对每种允许的零点准备和增益，都可以选权，使[相关准备保住两个边缘](appendix-a-native-factor-halving.md#ou-factor-half-margins) $\mu,p$。

在[普通时间](appendix-a-native-factor-halving.md#ou-factor-half-suspension)，每条合法半步边在 $[0,-\log s)$ 内一直显示起点 $q$。任取允许的权和历元边缘为 $\mu,p$ 的平稳联合律，把所有路径按时长一起归一化，起点边缘就必然改变。因为每个起点的质量都要乘上从该点出发的平均用时 $d(q)$，再除以同一个全局平均用时，保住 $\mu$ 就要求各点的 $d(q)$ 相同。

从 $1$ 出发，用时较短的指令都通向高度至少为三的点。平稳时，每个这样的终点能接收的概率至多是 $\mu(1)$ 的 $1/729$，所以平均用时接近 $\log2$。走一步到 $q_*=(2+i+2j)/3$，最长用时却只有 $\log(27/14)$。[逐门址计算](appendix-a-native-factor-halving.md#ou-factor-half-global-clock)给出 $d(q_*)\le\log(27/14)<d(1)$。仅起点这一项就排除了两个边缘同时保持。

**若探针只报告零点的绝对高度呢？** 在同一全局钟下，对上述每种历元联合律，读到 $|\gamma_\ell|\ge y/\kappa$ 的概率在每个充分高的有限门槛 $y$ 上都严格小于历元概率。这里 $\kappa$ 是固定的正增益，门槛可随共用权而变。[这个标记读数](appendix-a-native-factor-halving.md#ou-factor-half-mark-clock)把尾内所有符号和重数合计。[证明](appendix-h-native-mark-tails.md#ou-mark-tail-law)直接比较尾部与全局的平均用时，无须读出起点。

**怎样单独读出一个出现项的历元概率？** 额外假设读数能区分正负号和重数位置，并给出当前指令的完整时长 $r$。预先指定一个出现项，命中时记 $I=1$，否则记 $I=0$。在普通时间取期望，$\mathbb E(I/r)/\mathbb E(1/r)$ 就[精确恢复该项的历元概率](appendix-h-native-mark-tails.md#ou-mark-duration-recovery)。从同一平稳悬挂取 $N\ge1$ 个独立副本各读一次，用两个样本均值代替两个期望，[均方误差](appendix-h-native-mark-tails.md#ou-mark-duration-risk)至多为 $45(\log 2)/N$。沿一条路径多读几次仍只会遇到同一个标记。

**若只能分辨时长落在哪一格呢？** 先定格宽 $0<\epsilon\le\log 2$，只读出现项 $\ell$ 和向上取整的完整时长 $u=\epsilon\lceil r/\epsilon\rceil$。仍以刚才指定的出现项为目标，记其历元概率为 $p_*$。用 $1/u$ 加权，因单个出现项本身就是一个事件，[总体误差](appendix-h-native-mark-tails.md#ou-mark-rounded-loss)满足

$$
\left|\frac{\mathbb E(I/u)}{\mathbb E(1/u)}-p_*\right|
<\frac{45\epsilon}{4+45\epsilon}.
$$

从同一平稳悬挂的独立副本各读一次，用 $\sum_i I_i/u_i$ 除以 $\sum_i 1/u_i$，[均方误差](appendix-h-native-mark-tails.md#ou-mark-rounded-risk)至多为 $45(\log 2)/N+4(45\epsilon/(4+45\epsilon))^2$。若只分一格，所得就是普通时间的命中频率。要逼近按次数抽样的概率，可让格宽趋零、独立副本数趋于无穷，[两者的相对速度任意](appendix-h-native-mark-tails.md#ou-mark-rounded-limits)。

回到探针标定，三维情形还有一个直接的 Hopf 读数。

## Spin(3)、Hopf 中点与 TFT 边界 {#ou-spin-hopf-tft}

当 $n=3$ 时，最大负平面为二维，故 $m=1$，一个单位探针即足够。等行能量构造是单列 $(1,1,1)/\sqrt3$，两种精确半间隙均为 $\sqrt{2/3}$。若 $R_t$ 在四元数共轭下是角度 $2t$ 的旋转，则其常速半弧长中点把标定向量送到[前面中点分析](ch15-s05-s01-one-zero-gate-and-seed.md#ou-one-zero-axis-midpoint-budgets)中使用的同一个 Hopf 中点向量。[前面的有序目标小节](ch15-s05-s01-one-zero-gate-and-seed.md#ou-one-zero-axis-midpoint-targets)给出有序目标计数。$\mathrm{SO}(3)$ 角度与单位球面 $\mathrm{Spin}(3)$ 长度之间的二倍尺度只改变长度，不改变中点向量或阈值。

Clifford 机制也使 TFT 比较变得精确。当 $n\ge3$ 时，在 $\mathrm{Cl}_{0,n}$ 中取下列元素。

$$
 a=e_1e_2,\qquad b=e_2e_3,\qquad c=e_1e_3.
$$

则 $ab=-c$、$ba=c$、$c^2=-1$，所以 $abc=1$ 而 $bac=-1$。坐标旋转在 $\mathrm{SO}(n)$ 中对易，但选定的 Clifford 提升仍保留中心出现符号。对原生三元词 $XY^{-1}Z$，逆元符号仍为二阶，所以中心符号与 $XYZ$ 有相同的出现次数模二行。这只是次序计算，不断言每一种高维原生动力学都会实现极小弧模型。

数字目标转移使用前章的前缀势设置、一个共同标定族，以及目标所用每个终端割的合法单点见证。对每个非零的被查询坐标负空间，要求 $\operatorname{rank}(P_VP)\ge\dim V-1$；若有模拟噪声，还要求每个包的闭球误差半径严格小于相应的 $\delta_{\mathrm F}(P_VP)$ 或 $\delta_{\mathrm{op}}(P_VP)$。如此才能先正确分类提升符号，再把包读为数字奇偶查询。在这些条件下，完全多部可见性与合法见证给出目标专属预算

$$
q\,\max(s,\text{最大的终端颜色类大小}),
$$

其中 $e,f$ 是前章数字模型允许的错误包数与擦除包数，$q=2e+f+1$。没有合法单点见证就不能转移下界。该转移只涉及目标匹配预算；四颜色噪声完全恢复、高维原生零点支撑及物理实现各需自身的证明。冻结的原生 RH 结论仅在其假设适用时提供此前建立的支撑条件。

## 最短提升与 Hopf 读数的共同相关 {#ou-shortest-lift-hopf-correlations}

固定起点的带符号四元数 $x$ 和下一时刻在 $\mathrm{SO}(3)$ 中的转动。两个代表 $y,-y$ 到 $x$ 的球面距离分别为 $\arccos c$ 与 $\arccos(-c)$，其中 $c=\langle x,y\rangle$。当且仅当 $c\ge0$ 时，所取的代表是最短的。半转对应 $c=0$，两个代表等长。这里逐对比较的是同一投影终点的两个提升。

写 $\bar x y=c+w$，其中 $w$ 为纯虚部。沿单位轴 $a$ 的四元数共轭读数的相关是 $2c^2-1+2(w\cdot a)^2$。若 $a,b$ 正交，法向为 $n$，则两轴 Hopf 缺差的均值减去带符号缺差等于 $c(1-c)+(w\cdot n)^2$。在最短提升下它非负。等号情形为 $x=y$，或虚轴在 $\operatorname{span}(a,b)$ 内的半转。三条正交轴上的平均缺差为 $\frac43(1-c^2)\ge\frac43(1-c)$，所以三轴与带符号缺差相等时，必有 $x=y$ 几乎处处成立。这个结论只比较相邻样本就已成立。 [两轴构造与三轴比较](https://github.com/the-omega-institute/trureturing-experiments/blob/8deab2a3a865aa1c5cd42f45764c31c914072ae5/experiments/omega-native-shortest-lift-hopf/shortest-lifts.md)

::: {.theorem #thm-ou-shortest-hopf-binary title="逐对最短提升下的精确二元滞后集合" status="written-proof" proof="pf-ou-shortest-hopf-binary" repository="https://github.com/the-omega-institute/trureturing-experiments" source="The exact lag set for two-axis matching with pairwise shortest lifts" request="https://github.com/the-omega-institute/trureturing-requests/issues/4576"}
设 $\mathbb P$ 是沿用原生有序门整性判定的同一张原生表之周期历史上的平稳概率律，带标记周期至多为 $41$。平稳指在整数时间平移下不变；等价地，混合周期轨道，并在每条轨道上选取均匀初相。以 $X_t$、$t\in\mathbb Z$ 表示归一化的带符号四元数值。带符号读数与两个 Hopf 映射 $H_i(x)=xi\bar x$、$H_j(x)=xj\bar x$ 共用这个概率律。定义不依赖时间原点 $t$ 的期望滞后缺差
$$
\begin{aligned}
d_\ell&=\mathbb E_{\mathbb P}[1-\langle X_t,X_{t+\ell}\rangle],\\
d_\ell^a&=\mathbb E_{\mathbb P}[1-\langle H_a(X_t),H_a(X_{t+\ell})\rangle],\qquad a\in\{i,j\}.
\end{aligned}
$$
另行要求逐对最短代表：$\langle X_t,X_{t+\ell}\rangle\ge0$ 对每个 $t\in\mathbb Z$ 及 $1\le\ell\le23$ 均几乎处处成立，覆盖均匀间距 $24$ 站窗口的每个相位。在这些滞后上满足 $d_\ell=d_\ell^i=d_\ell^j$ 的此类概率律，其共同向量 $(d_1,\ldots,d_{23})$ 的精确集合是周期二元词失配列的凸包
$$
\begin{gathered}
m_\ell(w)=p^{-1}\#\{t\in\{0,\ldots,p-1\}:w_t\ne w_{(t+\ell)\bmod p}\},\qquad 1\le\ell\le23,\\
w=(w_0,\ldots,w_{p-1})\in\{0,1\}^p,\qquad 1\le p\le41 .
\end{gathered}
$$
这里 $p$ 是词长，不必是其二元位序列的最小周期。该凸包涵盖所有此类原生表及其平稳律。
对站距为 $T/41$ 的冻结 Gram 目标，即 $d_\ell(T)=1-K(\ell T/41)/K(0)$，首次共同匹配的正跨度可以达到。它严格介于 $\tau_{24}+10^{-9}$ 与 $0.059999999$ 之间，其中 $\tau_{24}$ 是完整傅里叶松弛的首次匹配跨度，位于 $(0.006212,0.006214)$。
:::

::: {.proof #pf-ou-shortest-hopf-binary}
平稳性允许在每条支撑的周期轨道上均匀平均初相。由两轴缺差之差的非负性，在几乎每条历史的每个受检相位和滞后都取等号。任意两个相位的较短循环间隔至多为 $20$。所以，任何两个相异的带符号值，其相对四元数都是位于两轴平面内的纯虚单位。

若同一条历史中出现三个相异值 $x,y,z$，令 $u=\bar x y$ 及 $v=\bar x z$。两者都在这个平面内。由于 $\bar y z=u\cdot v-u\times v$ 也须为平面内的纯虚单位，便有 $u\cdot v=0$，于是 $u\times v$ 是单位法向量，矛盾。因此每条历史给出一个二元失配列或零列。

反过来，以常量轨道实现零列。把每个非常量二元词分别用端点对 $(j,k)$ 和 $(k,i)$ 实现，两个副本等权。符号位变化时，两种相对转动平均为 $\operatorname{diag}(0,0,-1)$，故 $i,j$ 两轴与带符号缺差都等于失配频率。符号位不变时取恒等门，变化的两个方向都由原字母表实现。为每个相位赋不同的奇素数 $q_t$，取平方范数为 $4$ 的整数载荷 $v_t$，完整带标记状态为 $q_tv_t$。原生门连同缩放 $q_{t+1}/q_t$ 把此状态送到 $q_{t+1}v_{t+1}$，所以其指定行通过整性判定。其他行的分母素数不整除分子中的两个标签，也不可能整除两倍门像的全部坐标，因为该门像的平方范数是 $16$。对无标记状态 $1$，两倍门像的平方范数是 $4$，故同一个奇素数判定使所有带地址行都失败。末尾的恒等门给出常量轨道。不同标签保证指定的首次回返，也使这些均匀初相周期的任意有限混合可以由同一原生表实现。

为得到区间，记 $b_j(T)=(K(0)-K(jT/41))/(T/41)$。傅里叶首个边界面上的 $11$ 阶频率 $5/11$ 只能来自周期 $11,22,33$。按模 $11$ 的余类统计二元词中 $1$ 的个数。重编指标使所选频率成为 $\pm1$，减去最小计数，再把所得零项移到第零坐标。这些操作保持所比较的功率不变。其余十个计数在 $0$ 到 $3$ 之间。记计数为 $n_t$，傅里叶和为 $A_h=\sum_{t=0}^{10}n_t e^{2\pi i ht/11}$，则所选频率对的功率为 $2|A_1|^2$，非常量本原频带的总功率为 $11\sum_t n_t^2-(\sum_t n_t)^2$。[整数穷举与向外余弦界](https://github.com/the-omega-institute/trureturing-experiments/blob/8deab2a3a865aa1c5cd42f45764c31c914072ae5/experiments/omega-native-shortest-lift-hopf/README.md#an-order-11-leakage-bound-for-the-binary-hull) 在全部 $4^{10}-1$ 个非零计数向量上，将所选功率界定为总功率的 $50/51$ 以下。带符号二元历史的每个非零傅里叶系数，都是二元位系数乘以同一个端点差向量，故功率比不变。设 $s$ 为所选频率对的谱质量，$e$ 为面外谱质量，便有 $e\ge s/50$；常量余类计数满足 $s=0$，且混合保持此不等式。所钉傅里叶法向 $C$ 和选频泛函 $L$ 对原生缺差 $U$ 满足 $C\cdot U\ge e/250$ 与 $L(U)\le s+2\|L\|_1e$。故 $C-L/[250(50+2\|L\|_1)]$ 在该凸包上非负。区间重放利用 $L(b(T))>1/100$，以及 $H=C\cdot b$ 的导数上界 $H'(T)<100$，使目标配对直到 $\tau_{24}+10^{-9}$ 仍为严格负值。更小的正跨度由原傅里叶法向排除。右端严格为负，故排除由连续性延伸到其右侧邻域。

[1,421 行构造](https://github.com/the-omega-institute/trureturing-experiments/blob/8deab2a3a865aa1c5cd42f45764c31c914072ae5/experiments/omega-native-shortest-lift-hopf/shortest-lifts.md#an-exact-two-axis-witness) 使用 $23$ 个周期词，在整个 $[0.059999999,0.060000001]$ 上权重均为正。各周期之和为 $710$，故两个副本加上保持行共有 $2\cdot710+1=1421$ 行。原七端点对的缺差列为二元缺差列的 $6/5$ 倍。把每个周期词的概率乘以 $6/5$，再均分给两个副本。原总质量小于 $3/4$，故新总质量小于 $9/10$。正权重与常量轨道的正剩余质量，在左端点的左侧邻域仍成立。有限凸包紧致，算术目标在所得的正跨度区间上连续，因此下确界在上述严格界内达到。
:::

允许较长提升时，单步代价也可精确求得。对一个非恒等原生门 $x\mapsto ax\bar b$，写 $a=1/2+\sqrt3\,u/2$、$b=1/2+\sqrt3\,v/2$，其中 $u,v$ 为虚单位。$u$ 左乘与 $v$ 右乘给出相互交换的斜自伴矩阵 $U,V$，其平方为 $-I$。该门的对称部分是 $I/4-3UV/4$。由于 $UV$ 为自伴对合，每个相邻带符号内积满足 $-1/2\le c\le1$。恒等门的内积为一。令 $h=1-c$，则 $h^2-h\le(3/4)\mathbf1_{\{c<0\}}$。所以，对期望带符号缺差 $d$、三轴 Hopf 平均缺差 $d_H$ 和负内积步的概率 $p_-$，
$$
d_H=\tfrac43(2d-\mathbb E h^2)\ge\tfrac43d-p_-.
$$
若三轴 Hopf 读数均与带符号读数匹配，则 $p_-\ge d/3$。七端点对的概率律在二元位变化时以概率 $3/5,2/5$ 分别取 $c=0$、$c=-1/2$，其余情形取 $c=1$。它在同一个算术区间达到此界，因而该区间内负内积步的最小概率为 $(1-K(T/41)/K(0))/3$。此代价使用相邻原生门。 [尖锐代价与精确重放](https://github.com/the-omega-institute/trureturing-experiments/blob/8deab2a3a865aa1c5cd42f45764c31c914072ae5/experiments/omega-native-shortest-lift-hopf/shortest-lifts.md#sharp-probability-of-a-negative-step-in-the-original-alphabet)

逐对条件不能省去。一个四周期的原生例子在每个相邻步都取最短代表，却在滞后两步处有一对对跖点。前四个滞后的共同缺差为 $(1,1,1,0)$。二元词的混合不能同时满足 $m_1=m_2=1$，因为 $m_1=1$ 强制交替，从而 $m_2=0$。 [四周期对照与重放](https://github.com/the-omega-institute/trureturing-experiments/blob/8deab2a3a865aa1c5cd42f45764c31c914072ae5/experiments/omega-native-shortest-lift-hopf/README.md#adjacent-and-pairwise-shortest-lifts)
