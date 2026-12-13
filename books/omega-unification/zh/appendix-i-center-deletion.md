# I.7 中心删除与 Weil 素数矩阵的谱隔离 {#sec-ou-appi-center-deletion}

删去一个坐标，就能把算术矩阵可能出现的外部特征值与其内部谱分开。关键是精确抵消：移除中心点后，每个加权行少了一项 von Mangoldt 荷，而它足以支付整个对臂的贡献。由此得到首项系数为一的界，无需 RH、GRH、素数定理或极限谱模型。

下述整数／倒数网格构造与抵消论证来自 Weil 正性研究计划。这里给出完整的有限矩阵论证，证据等级是**手工推导（`ARGUED`），并非已由 Lean 编译或冻结的结果**。[紧凑证明基线与冻结狄利克雷 GRH 的边界](appendix-i.md#sec-ou-appi-sota)另行保留。特别是，这里没有把有限矩阵认定为以黎曼零点为谱的算子。

## 完整的素数幂矩阵

固定整数 $X\ge2$。记 $L=\log X$、$B=L+3$，并令

$$
V_X=\{0\}\cup\{+n,-n:2\le n\le X\},\qquad d=2X-1.
$$

其中 $+n$ 与 $-n$ 分别标记以 $+\log n$ 与 $-\log n$ 为中心的胞。对素数 $p$ 和 $k\ge1$ 定义 $\Lambda(p^k)=\log p$，其余整数上 $\Lambda(n)=0$，包括 $n=1$。令 $T_X$ 为实对称矩阵，对角线为零，非零项由下式给出：

$$
\begin{aligned}
T_{0,\pm n}&=\frac{\Lambda(n)}{\sqrt n},\\
T_{+n,+m}=T_{-n,-m}&=
 \frac{\Lambda(n/m)}{\sqrt{n/m}}
 &&(m\mid n,\ 2\le m<n\le X),\\
T_{+n,-m}&=\frac{\Lambda(nm)}{\sqrt{nm}}
 &&(2\le n,m\le X).
\end{aligned}
$$

对称位置取相同值，其他项均为零。对臂乘积范围一直保留到 $X^2$，包括 $+n\leftrightarrow-n$ 的边。因此素数平方边 $+2\leftrightarrow-2$ 也保留。令 $D_X$ 为仅删除顶点 $0$ 得到的主子矩阵。下面推导

$$
\|D_X\|\le B,\qquad
-B\le\lambda_j(T_X)\le B\quad(2\le j\le d-1),
$$

其中特征值按递减顺序排列，并计入重数。大于 $B$ 的至多一个，小于 $-B$ 的也至多一个。

## 缺失的根边支付整个对臂

采用严格正权 $w_{+n}=w_{-n}=n^{-1/2}$，定义

$$
H(u)=\sum_{2\le q\le u}\frac{\Lambda(q)}q,\qquad
C_X(n)=\sum_{m=2}^X\frac{\Lambda(nm)}m.
$$

在顶点 $+n$ 或 $-n$，向下的同臂邻点 $m=n/q\ge2$ 对 $(D_Xw)_n/w_n$ 恰好贡献 $\Lambda(q)$。由除数恒等式 $\sum_{q\mid n}\Lambda(q)=\log n$，向下总和为 $\log n-\Lambda(n)$。减去的项正是已删除的中心边。向上邻点 $nq\le X$ 贡献 $H(X/n)$；对臂邻点贡献 $C_X(n)$，所以

$$
\frac{(D_Xw)_{\pm n}}{w_{\pm n}}
=\log n-\Lambda(n)+H(X/n)+C_X(n).
$$

乘积 $nm$ 为素数幂，当且仅当两个因子都是同一素数的幂。因此

$$
\begin{aligned}
C_X(p^a)&=\log p\sum_{j=1}^{\lfloor\log X/\log p\rfloor}p^{-j}
 \le\frac{\log p}{p-1}\le\log p,\\
C_X(n)&=0\quad(\Lambda(n)=0).
\end{aligned}
$$

于是 $0\le C_X(n)\le\Lambda(n)$，并且

$$
\frac{(D_Xw)_{\pm n}}{w_{\pm n}}
\le\log n+H(X/n).
$$

这里没有丢弃任何素数幂。若单独估计对臂矩阵，就会掩盖它与缺失根边之间的抵消。

## 初等常数与加权 Schur 界

对每个实数 $u\ge1$，只需证明 $H(u)\le\log u+3$。令 $N=\lfloor u\rfloor\ge1$、$\psi(t)=\sum_{q\le t}\Lambda(q)$。将除数恒等式在不超过 $N$ 的整数上求和，得到

$$
\log(N!)=\sum_{q\le N}\Lambda(q)\lfloor N/q\rfloor,
\qquad NH(u)\le\log(N!)+\psi(N).
$$

[Mathlib 的 `Chebyshev.psi_le`][src-chebyshev]记录了经典切比雪夫估计

$$
\psi(t)\le(\log4)t+2\sqrt t\log t\qquad(t\ge1).
$$

在 $v=\sqrt t/\mathrm e$ 处应用 $\log v\le v-1$，可得 $\log t\le2\sqrt t/\mathrm e$。因此 $\psi(t)\le(\log4+4/\mathrm e)t<3t$。最后一个严格不等式可由 $\mathrm e>\sum_{k=0}^3 1/k!=8/3$，以及 $\exp(7/5)>\sum_{k=0}^5(7/5)^k/k!>4$ 所给出的 $\log4<7/5$ 得到。再用 $\log(N!)\le N\log N$ 即得所需界，包括 $N=1$ 的情形。

现在每个加权行都不超过 $\log n+\log(X/n)+3=B$。为说明这为何控制通常的欧氏算子范数，记 $D=D_X$。对任意复向量 $z$，加权算术—几何平均不等式与对称性给出

$$
\begin{aligned}
|z^*Dz|&\le\sum_{i,j}D_{ij}|z_i||z_j|\\
&\le\frac12\sum_{i,j}D_{ij}
 \left(\frac{w_j}{w_i}|z_i|^2+\frac{w_i}{w_j}|z_j|^2\right)\\
&=\sum_i\frac{(Dw)_i}{w_i}|z_i|^2
\le B\|z\|_2^2.
\end{aligned}
$$

由于 $D$ 自伴，这就证明 $\|D_X\|\le B$。这里用的是加权二次型论证，并未用无权行和估计来替代。上述除数恒等式也见于 [Mathlib 的 `ArithmeticFunction.vonMangoldt_sum`][src-mangoldt]。这些库内结果并不会使尚未编译的组合推导获得绿色徽章。

## 谱隔离不等于精确的正负配对

假设 $T_X$ 有两个正交单位特征向量，其特征值均大于 $B$。它们张成的空间中存在一个中心坐标为零的非零向量，其 Rayleigh 商必大于 $B$；但在该超平面上，这也是 $D_X$ 的 Rayleigh 商，不超过 $B$，矛盾。在 $-B$ 以下同理，即得全部 $2X-3$ 个内部特征值的界。因此，严格位于 $[-B,B]$ 外的特征值都是单的。这不意味着每个 $X$ 都存在外部特征值。

外部特征向量的中心坐标不能为零，否则会给出超过 $D_X$ 范数界的特征值。交换两臂与 $T_X$ 可交换，在一维实特征空间上的作用为 $+1$ 或 $-1$；后一种情形迫使中心坐标为零。因此每个外部特征向量都关于两臂对称。

两臂对称并不使正负极端特征值精确互为相反数。在 $X=2$ 时，按 $(0,+2,-2)$ 排列有

$$
\frac{T_2}{\log2}=
\begin{pmatrix}
0&1/\sqrt2&1/\sqrt2\\
1/\sqrt2&0&1/2\\
1/\sqrt2&1/2&0
\end{pmatrix},\qquad
\operatorname{spec}\left(\frac{T_2}{\log2}\right)
=\left\{-\frac12,\frac{1-\sqrt{17}}4,\frac{1+\sqrt{17}}4\right\}.
$$

该三角形的三次幂迹为 $3/2$，不为零，所以完整素数幂矩阵不是二部图矩阵。删除权为 $1/2$ 的边会改变原矩阵。

## 尚需接通的原生 Weil 接口

对拟议的原生测试网格，在 $0$ 与 $\pm\log n$ 周围取半径为 $0<\varepsilon\le1/(64X^2)$ 的不交胞。若 $f$ 支持于这些胞的并集，用 $F(t)$ 收集 $|t|<\varepsilon$ 时各胞平移后的独立剖面。由不交性，

$$
M(f)=\int_{\mathbb R}|f(x)|^2\,dx
=\int_{-\varepsilon}^{\varepsilon}\|F(t)\|_2^2\,dt.
$$

把矩阵估计转移到 Weil 型的实际素数部分 $P(f)$，还需要精确恒等式

$$
P(f)=\int_{-\varepsilon}^{\varepsilon}F(t)^*T_XF(t)\,dt.
$$

该任意剖面局部化须保留原卷积归一化、截断及边界约定，是另一个书面推导且尚未编译的输入，不能由上面的矩阵计算代替。**以该恒等式为条件**，若中心剖面 $F_0=0$ 几乎处处成立，就有

$$
|P(f)|\le(\log X+3)M(f).
$$

这个条件式上界容许每个胞内有独立的复剖面，无需共同鼓包。对完整表达式 $W(f)=\Pi(f)+G_{\mathrm{arch}}(f)-P(f)$，Gamma 项与极点项仍需分别估计。中心删除也没有建立 Fock 极限、精确极限常数或近极大化剖面的集中。一般 Dedekind／Hecke／Artin GRH、黎曼零点单性以及完整独立人类证明，仍是[证据账本](appendix-i.md#sec-ou-appi-sota)所列的开放前沿。

[src-chebyshev]: https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/NumberTheory/Chebyshev.lean#L441
[src-mangoldt]: https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/NumberTheory/ArithmeticFunction/VonMangoldt.lean#L103
