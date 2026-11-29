# E.8.1.13 正八边形的精确重构常数、投影常数与有限图严格间隙 {#sec-appe-exact-octagon-constant}

把每条边的增益取在以正八边形为单位球的平面中。若每个三角形的环量范数至多为 $1$，一个顶点势能把所有边的残差同时压到多小？跨所有有限弦图的锐上界是 $\lambda=(1+\sqrt2)/2$，恰等于下文四个面泛函所给嵌入的最小左逆范数。固定一个有限弦图后，还能用一个只依赖顶点数的正间隙改进这个上界。这与前节按团树高度约束任意实 Banach 目标的结果相衔接。见[附录 E.8.1.12](appendix-e-s08-s01-s12-banach-finite-height-sub4.md#sec-appe-banach-finite-height-sub4)。

## E.8.1.13.1 四个面泛函与重构上界

令 $q=\sqrt2/2$，取 $n_0=(1,0)$、$n_1=(q,q)$、$n_2=(0,1)$、$n_3=(-q,q)$。这四个欧氏单位法向及其反向给出正八边形的八个面。以 $J=\{0,1,2,3\}$ 为指标集，令 $a_j(v)=n_j\cdot v$。正八边形平面 $X=\mathbb R^2$ 的范数是 $\|v\|_X=\max_{j\in J}|a_j(v)|$。例如 $(1,1)$ 的两个轴向读数均为 $1$，而 $a_1(1,1)=\sqrt2$，故其范数为 $\sqrt2$。

给定顶点类型 $V$ 上的简单图 $G$，弦性指每个长度至少为 $4$ 的简单环都有一条弦。增益 $g:V\times V\to X$ 的斜对称条件是对所有 $x,y\in V$ 有 $g(y,x)=-g(x,y)$。有序三角形 $(x,y,z)$ 要求 $xy,yz,xz$ 都是边，其环量为 $\Omega_g(x,y,z)=g(x,y)+g(y,z)-g(x,z)$。势 $u:V\to X$ 给出的残差是 $R_u(x,y)=g(x,y)+u(x)-u(y)$。

::: {.theorem #thm-appe-octagon-upper title="正八边形的通用残差上界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ExactOctagonReconstructionConstant.octagon_chordal_reconstruction_le_lambda"}
设 $V$ 为有限类型，$G$ 为 $V$ 上的简单弦图，$g:V\times V\to X$ 为斜对称增益。若每个有序三角形 $(x,y,z)$ 满足 $\|\Omega_g(x,y,z)\|_X\le1$，则存在势 $u:V\to X$，使每条有向边 $xy$ 都满足 $\|R_u(x,y)\|_X\le\lambda$。
:::

::: {.proof #pf-appe-octagon-upper}
对每个 $j\in J$，线性泛函 $a_j$ 把三角环量送到绝对值至多为 $1$ 的标量。标量弦图重构给出势 $f_j:V\to\mathbb R$，使得每条边上的 $r_j=a_j(g(x,y))+f_j(x)-f_j(y)$ 满足 $|r_j|\le1$。这一步用到弦性。沿弦递归分割简单环，可以把长度为 $\ell$ 的环量写成 $\ell-2$ 个有向三角环量之和。因此标量差分约束 $f_j(y)\le f_j(x)+a_j(g(x,y))+1$ 的有向简单环权重非负。往返一条边时，增益相消，权重和为 $2$。加入零权源点后取最短路距离即可满足这些约束，反向边给出另一侧不等式。

定义合成映射 $B(r)=\tfrac12\sum_{j\in J}r_j n_j$，并取 $u(x)=B((f_j(x))_{j\in J})$。直接相加得 $\sum_{j\in J} n_j n_j^{\mathsf T}=2I$，故 $B((a_j(v))_{j\in J})=v$，且每条边的残差等于 $B(r)$。格拉姆矩阵的每行绝对值之和为 $1+2q$，因此 $\|B(r)\|_X\le(1+2q)/2=\lambda$。完整证明由 Lean 内核检查。
:::

## E.8.1.13.2 有限阻碍与精确重构系数

对实数 $\theta$，记 $\mathcal O(\theta)$ 为如下命题。存在带有限枚举的顶点类型 $V$、其上的简单弦图 $G$ 和斜对称增益 $g:V\times V\to X$，使每个有序三角形满足 $\|\Omega_g(x,y,z)\|_X\le1$，并且对每个势 $u:V\to X$，都有某条有向边 $xy$ 满足 $\theta<\|R_u(x,y)\|_X$。见证的图和增益先选定，超出阈值的边可以随势而变。

::: {.theorem #thm-appe-octagon-witness title="低于通用上界的严格有限见证" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ExactOctagonReconstructionConstant.octagon_chordal_reconstruction_gt_sub_eps"}
对每个实数 $\varepsilon>0$，命题 $\mathcal O(\lambda-\varepsilon)$ 成立。
:::

::: {.proof #pf-appe-octagon-witness}
取 $R=\max(0,\lambda-\varepsilon)<\lambda$。满二叉树模板把叶子作为旧顶点并补成团，新顶点与其父顶点及后代叶子相邻。按新顶点加入顺序的逆序消去时，留下的邻点构成团，故模板是弦图。旧团内的增益由叶子字的第一个分叉决定。增益构造把三角环量化为有限组读数，高度超过 $3$ 时读数是 $1-\sqrt2$ 的幂的仿射函数，可用高度 $4$ 和 $5$ 的端点界控制，从而得到单位三角环量界。

对偶流在每个新顶点把入流法向分成转过 $90^\circ$ 与 $-45^\circ$ 的两个法向，权重分别为 $1$ 与 $\sqrt2$。这两个加权法向之和就是原法向，故新顶点处的散度为零。除根的入边外，每条承载流的边对配对的贡献都等于其质量的 $\lambda$ 倍。总质量 $M$ 随深度增长，而配对 $N$ 的亏损 $\lambda M-N$ 至多为 $\lambda+2$，故可选深度使 $N/M>R$。

设旧团有 $Q$ 个顶点。以长度 $L$ 的旧顶点字为新团，在逐一改变单个坐标得到的每条坐标线上装一份模板。各份模板各自沿团拼接，规范化的增益保持单位三角环量界，团内增益范数至多为 $1$。若某势处处满足残差上界 $R$，它在团内任意两点的势差范数至多为 $R+1$。对坐标线的流配对取平均，新顶点的势项消失。旧团的散度总和为零，因此可以先减去同一个基准势，再用中心化字矩估计把剩余项的绝对值控制在 $(R+1)M\sqrt{(Q-1)/L}$ 以内。于是必有 $N\le RM+(R+1)M\sqrt{(Q-1)/L}$。固定模板后取足够大的有限 $L$，右端便小于 $N$。所以任意势都有一条残差严格超过 $R$ 的边，且 $R\ge\lambda-\varepsilon$。完整证明由 Lean 内核检查。
:::

定义正八边形重构系数 $C_X=\sup(\{0\}\cup\{\theta\in\mathbb R:\mathcal O(\theta)\})$。

::: {.theorem #thm-appe-octagon-coefficient title="正八边形的精确通用重构系数" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ExactOctagonReconstructionConstant.octagon_chordal_reconstruction_sup_eq_lambda"}
正八边形重构系数满足 $C_X=\lambda$。
:::

::: {.proof #pf-appe-octagon-coefficient}
上确界的集合含 $0$。对任一阻碍见证，代入 [@thm-appe-octagon-upper] 的势，见证边给出 $\theta<\lambda$。又有 $0<\lambda$，故 $C_X\le\lambda$。若 $C_X<\lambda$，取 $\varepsilon=(\lambda-C_X)/2>0$。由 [@thm-appe-octagon-witness]，$\lambda-\varepsilon$ 属于取上确界的集合，却严格大于 $C_X$。完整证明由 Lean 内核检查。
:::

## E.8.1.13.3 钉住团的流界与固定图的严格间隙

在带有限枚举的 $V$ 上，取以 $X^*$ 为值域的流 $\phi:V\times V\to X^*$，其中 $X^*$ 由连续实线性泛函组成，范数取算子范数。支撑在 $G$ 上指 $\phi(x,y)=0$ 对所有非邻接对成立。散度为 $\operatorname{div}\phi(x)=\sum_{y\in V}\phi(x,y)$。质量与增益配对对所有有序对求和后折半。

$$
\begin{aligned}
M(\phi)&=\tfrac12\sum_{x,y\in V}\|\phi(x,y)\|_{X^*},\\
N(\phi,g)&=\tfrac12\sum_{x,y\in V}\phi(x,y)(g(x,y)).
\end{aligned}
$$

给定 $m\in\mathbb N$，定义关联矩阵间隙 $\delta(m)>0$。

$$
\delta(m)=\frac{\sqrt2-1}{4(m+1)^2\,4^m}.
$$

::: {.theorem #thm-appe-octagon-pinned-flow-gap title="钉住流配对比的定量间隙" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ExactOctagonReconstructionConstant.octagon_pinned_flow_ratio_le_sub_gap"}
设 $V$ 为带有限枚举的类型，$G$ 为 $V$ 上的简单弦图，$S$ 为 $V$ 的有限子集且在 $G$ 中构成团。设 $g:V\times V\to X$ 斜对称，每个有序三角形满足 $\|\Omega_g(x,y,z)\|_X\le1$，且 $S$ 内每条有向边 $xy$ 满足 $\|g(x,y)\|_X\le1$。设 $\phi:V\times V\to X^*$ 斜对称、支撑在 $G$ 上，并满足对所有 $x\notin S$ 有 $\operatorname{div}\phi(x)=0$，且 $M(\phi)>0$。则

$$
\frac{N(\phi,g)}{M(\phi)}\le\lambda-\delta(2(|V|-|S|)).
$$

间隙的参数用自然数运算。
:::

::: {.proof #pf-appe-octagon-pinned-flow-gap}
把每条有向边上的泛函分解为八个带符号面泛函的非负组合，系数和等于泛函的范数。将对角法向乘以 $\sqrt2$，相应系数除以 $\sqrt2$，就能用整数关联矩阵表达 $S$ 外的流平衡。它有 $m=2(|V|-|S|)$ 行，每列的欧氏范数至多为 $2$。

分别沿轴向与对角方向做标量拟合。钉住团内部的增益界提供固定的边界条件，使四个标量势都可在 $S$ 上取零。平衡条件使这些势差对配对的总贡献为零。对非负平衡权重，记整数法向的轴向与对角系数和为 $A,D$，质量为 $W=A+\sqrt2 D$。轴向与对角拟合分别给出配对上界 $A+2D$ 和 $\sqrt2(A+D)$，因而亏损至少为 $(\sqrt2-1)|A-\sqrt2D|/2$。

将非负平衡权重分解为最小支撑的非负核向量。每个非零分量可缩放为由子式给出的整数向量，阿达马不等式给出 $A+D\le(m+1)2^m$。在此代表上，$A^2-2D^2$ 是非零整数，故 $|A-\sqrt2D|W\ge1$。再用 $W\le\sqrt2(m+1)2^m$，亏损至少为 $\delta(m)W$。对各分量求和，按有向边计数折半，再除以正质量，得到所列比值界。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-octagon-finite-graph-gap title="有限弦图上严格低于通用常数的残差界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ExactOctagonReconstructionConstant.octagon_finite_chordal_strict_lt_lambda"}
设 $V$ 为带有限枚举的类型，$G$ 为 $V$ 上的简单弦图。令 $\eta=\lambda-\delta(2|V|)/2$。则 $\eta<\lambda$，且对每个斜对称增益 $g:V\times V\to X$，若每个有序三角形满足 $\|\Omega_g(x,y,z)\|_X\le1$，就存在势 $u:V\to X$，使每条有向边 $xy$ 都满足 $\|R_u(x,y)\|_X\le\eta$。
:::

::: {.proof #pf-appe-octagon-finite-graph-gap}
取钉住团 $S=\varnothing$，令 $m=2|V|$。把每条有向边的残差约束写成八个带符号的整数法向不等式。对任一归一化的非负平衡权重，上一证明的关联矩阵估计将加权配对压到 $(\lambda-\delta(m))$ 乘以其质量。归一化保证质量为正，因此从加权配对减去 $\eta$ 乘以质量，所得严格为负。有限维严格线性不等式的分离定理表明，若不存在同时满足所有面约束的势，便有一组这样的平衡权重，其加权约束非负，与上述严格负性矛盾。若没有边，势恒取 $0$ 即可。由 $\delta(m)>0$ 得 $\eta<\lambda$。完整证明由 Lean 内核检查。
:::

因此，若在顶点数有界的一族图中寻找趋近 $\lambda$ 的见证，间隙公式会给这族图一个统一的正亏损。上确界的逼近需要顶点数无界。

## E.8.1.13.4 四面嵌入的最小左逆范数

四个读数组成等距嵌入 $F:X\to\mathbb R^J$，$F(v)=(a_j(v))_{j\in J}$，其中 $\mathbb R^J$ 取上确界范数。重构上界所用的合成映射 $B$ 满足 $BF=I_X$。在四维空间中，$FB$ 是到 $F(X)$ 的投影，且因 $F$ 等距，$\|FB\|=\|B\|$。

::: {.theorem #thm-appe-octagon-projection title="正八边形四面嵌入的投影常数" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/Octagon/Projection.octagon_projection_constant"}
在所有满足对每个 $v\in X$ 都有 $P(F(v))=v$ 的连续实线性映射 $P:\mathbb R^J\to X$ 中，算子范数 $\|P\|$ 的最小值为 $\lambda$，并且达到该最小值。
:::

::: {.proof #pf-appe-octagon-projection}
由 [@thm-appe-octagon-upper] 证明中的合成映射及其单位球估计，$B$ 是范数至多为 $\lambda$ 的左逆。对任意左逆 $P$，记 $p_i=P(e_i)$，其中 $e_i$ 是标准坐标向量。对恒等式 $PF=I_X$ 取迹得到 $\sum_{i\in J}a_i(p_i)=2$。

令 $s_{ji}=\operatorname{sgn}(n_j\cdot n_i)$，其中 $\operatorname{sgn}(0)=0$，并以 $s_j=(s_{ji})_{i\in J}$ 表示第 $j$ 行。由四个法向的坐标直接得 $\sum_{j\in J}s_{ji}n_j=(1+\sqrt2)n_i$。交换求和次序，再代入迹恒等式，得

$$
\sum_{j\in J}a_j(P(s_j))=(1+\sqrt2)\sum_{i\in J}a_i(p_i)=2(1+\sqrt2).
$$

每个 $s_j$ 的上确界范数至多为 $1$，每项 $a_j(P(s_j))$ 因而至多为 $\|P\|$。四项之和给出 $2(1+\sqrt2)\le4\|P\|$，故 $\|P\|\ge\lambda$。取 $P=B$ 即达到下界。完整证明由 Lean 内核检查。
:::

这里处理的是正八边形。正多边形 $P_{10},P_{12},P_{28},P_{32},P_{36}$ 的对应系数及有限图间隙属于各自的极值问题。
