# M.5.1 二维锚误差的多边形证书 {#sec-appm-nyman-planar-certificates}

[M.5 的有理证书](appendix-m-nyman-gram-certificates.md)把锚点误差放进一个可计算的集合。各坐标若共用同一个对数区间，就应保留这条误差的方向：一条线段可以同时移动两个坐标。许多线段在平面中的和仍可能只有很少的边。下面先完整给出边界构造，再利用实际 Nyman 留数把任意锚截断压成四个方向。全节为**手工推导，未另经 Lean 核验**。

## M.5.1.1 从生成元符号到多边形边界 {#sec-appm-nyman-planar-walk}

设有有理生成元 $u_1,\ldots,u_r\in\mathbb Q^2$ 和有理对称正半定矩阵 $W$，记

$$
\mathcal Z=\left\{\sum_{j=1}^r t_ju_j:\ |t_j|\le1\right\},\qquad
H(W)=\max_{e\in\mathcal Z}e^{\top}We.
$$

这类线段和称为 zonotope。对参数盒逐坐标使用凸性，最大值可在生成元符号处取得，但参数符号不一定对应不同的几何顶点。要只走真正的边界，先删去零生成元，并把每条非零生成元的符号调整到半平面

$$
\mathcal H=\{(x,y):y>0\}\cup\{(x,0):x>0\}.
$$

改变生成元符号不改变它的线段。对半平面中的两条不同方向，按 $\det(g,h)>0$ 把 $g$ 排在 $h$ 前；行列式为零时，两者同向，合并为其向量和。由此得到按方向排列的非零向量 $g_1,\ldots,g_s$，其中 $s\le r$。比较只用有理行列式，不用反三角函数。

若 $s\ge1$，定义

$$
\begin{aligned}
w_0&=-\sum_{j=1}^s g_j,&
w_i&=w_0+2\sum_{j=1}^i g_j\quad(1\le i\le s),&
w_s&=-w_0,\\
\mathcal V&=\{w_0,\ldots,w_{s-1},-w_0,\ldots,-w_{s-1}\},\\
\mathcal Z&=\operatorname{conv}(\mathcal V),&
H(W)&=\max_{0\le i<s}w_i^{\top}Ww_i.
\end{aligned}
$$

为什么这条走法没有漏掉角？对任一非零法向量 $c$，支撑函数为 $\sum_j|c^{\top}g_j|$。让 $c$ 沿合适的半周转动时，使 $c^{\top}g_j$ 从负变正的方向依次出现；同向生成元已合并，所以每次只跨过一个方向。相邻两次跨越之间，唯一的支撑点就是一个前缀取正、其余取负的 $w_i$；跨越瞬间的支撑面是连接相邻两点、边向量为 $2g_i$ 的线段。另半周给出其中心反射。这枚举了全部支撑面，故凸包正是原集合。正半定二次型为凸函数，凸组合的值不超过所用顶点值的最大值；中心反射又保留能量，遂得最后一式。

若 $s=0$，集合只有原点，最大值为零；若 $s=1$，它是线段，只需检查一个端点。若 $s\ge2$，不同方向使其满二维，恰有 $2s$ 个顶点。排序与合并需 $O(r\log r)$ 次有理比较／算术运算，之后至多 $s$ 次能量计算；这是算术运算数，没有把有理数位长当作常数。正半定假设不可删：在线段 $[-1,1]\times\{0\}$ 上，$W=\operatorname{diag}(-1,0)$ 的最大值在原点取得，两个端点的值反而都是负数。

## M.5.1.2 实际留数只留下四个方向 {#sec-appm-nyman-planar-residues}

固定 $K=3$，沿用 M.5 的零尾部基和锚点 $q$。其阶梯值及坐标上界为

$$
v_j=\begin{pmatrix}(j\bmod2)/2\\(j\bmod3)/3\end{pmatrix},\qquad
\beta=\begin{pmatrix}1/2\\2/3\end{pmatrix}.
$$

取独立于 Gram 截断的整数锚截断 $J\ge2$。为每个 $1\le j<J$ 固定有理数 $m_j,h_j$，满足 $h_j\ge0$ 和 $|\log((j+1)/j)-m_j|\le h_j$。M.5 的正项级数提供这些区间。实际锚尾 $Q_J$ 满足 $0\le Q_J\le\beta/J$，所以

$$
\begin{aligned}
\widehat q&=\sum_{j=1}^{J-1}v_j\left(m_j-\frac1{j+1}\right)+\frac\beta{2J},\\
q-\widehat q&\in\mathcal Z
 =\sum_{j=1}^{J-1}[-h_jv_j,h_jv_j]
 +\left[-\frac1{4J},\frac1{4J}\right]\!\times\!
  \left[-\frac1{3J},\frac1{3J}\right].
\end{aligned}
$$

最后一项包住锚尾减去中点后的误差；同一个对数误差始终沿同一条 $v_j$ 传播。这里集合中的每一点未必能由实际对数与尾部同时实现。所有生成元非负，按 $j\bmod6$ 分组便得到完整方向表：

| $j\bmod6$ | $v_j^{\top}$ | 方向 |
| --- | --- | --- |
| $0$ | $(0,0)$ | 零生成元 |
| $1$ | $(1/2,1/3)$ | 斜率 $2/3$ |
| $2$ | $(0,2/3)$ | 纵轴 |
| $3$ | $(1/2,0)$ | 横轴 |
| $4$ | $(0,1/3)$ | 纵轴 |
| $5$ | $(1/2,2/3)$ | 斜率 $4/3$ |

具体地，令 $H_a=\sum_{1\le j<J,\ j\equiv a\ (\mathrm{mod}\ 6)}h_j$，并置

$$
\begin{aligned}
g_1&=\begin{pmatrix}1/(4J)+H_3/2\\0\end{pmatrix},&
g_2&=H_1\begin{pmatrix}1/2\\1/3\end{pmatrix},\\
g_3&=H_5\begin{pmatrix}1/2\\2/3\end{pmatrix},&
g_4&=\begin{pmatrix}0\\1/(3J)+2H_2/3+H_4/3\end{pmatrix}.
\end{aligned}
$$

这四条向量已按方向排好；同向线段之和精确等于向量和所生成的线段，故它们生成的仍是同一个 $\mathcal Z$。删去可能为零的两条斜向量，将剩余向量顺次重新编号，再应用上面的边界公式即可。两条坐标轴始终非零，所以 $2\le s\le4$。于是**任意锚截断只需至多八个几何顶点、至多四次能量计算**。若两条斜向量都非零，八个顶点确实全部出现；若有斜向量消失，则自然退化为六边形或矩形。一次 $O(J)$ 的有理求和就完成方向归并，实际留数无须排序。

## M.5.1.3 固定多边形与递减证书 {#sec-appm-nyman-planar-energy}

取 M.5 的实际 Gram 逆矩阵 $\mathsf J_M=A_M^{-1}$，其中 $M\ge3$，并固定上述中点、区间与多边形。由前面的顶点构造定义

$$
\begin{aligned}
\mathcal E_M^{\mathrm{poly}}
 &=\max_{0\le i<s}w_i^{\top}\mathsf J_Mw_i
  =\max_{e\in\mathcal Z}e^{\top}\mathsf J_Me,\\
\varepsilon&=\sum_{j=1}^s|g_j|,&
\mathcal E_M^{\mathrm{poly}}
 &\le\max_{|e|\le\varepsilon}e^{\top}\mathsf J_Me,\\
\mathcal E_{M+1}^{\mathrm{poly}}&\le\mathcal E_M^{\mathrm{poly}},&
\mathcal E_M^{\mathrm{poly}}&\downarrow
 \mathcal E_\infty^{\mathrm{poly}}:=\max_{e\in\mathcal Z}e^{\top}A^{-1}e.
\end{aligned}
$$

集合包含给出坐标盒比较，$\mathsf J_{M+1}\preceq\mathsf J_M$ 给出每个固定顶点值的单调性；有限个顶点与 $\mathsf J_M\to A^{-1}$ 给出极限。顶点预处理后可在全部 Gram 更新中复用；换锚区间时必须重新构造集合。

这直接进入 M.5 的能量分裂证书。沿用其 $g,B,T,r_M,w_*$，并令

$$
\begin{aligned}
u_M&=\min\{g^{-1},\operatorname{tr}\mathsf J_M\},&
\mathcal F_M&=\widehat q^{\top}\mathsf J_M\widehat q,\\
\|Tr_M-w_*\|_2^2&\le\mathcal S_M^{\mathrm{poly}}
 :=\mathcal E_M^{\mathrm{poly}}+\frac{Bu_M\mathcal F_M}{M}.
\end{aligned}
$$

确实，锚误差的逆能量由多边形最大值控制，遗漏 Gram 能量由第二项控制。两项均非负且递减，第二项趋零，故证书递减至 $\mathcal E_\infty^{\mathrm{poly}}$。对任一已计算的 $M_0\ge3$ 和有理容差 $\eta>0$，有显式停止预算

$$
\begin{aligned}
\Delta_0&=\eta^2-\mathcal E_{M_0}^{\mathrm{poly}}>0,\\
M\ge M_0,\qquad M&\ge\frac{Bu_{M_0}\mathcal F_{M_0}}{\Delta_0}
\quad\Longrightarrow\quad\mathcal S_M^{\mathrm{poly}}\le\eta^2.
\end{aligned}
$$

这是因为尾项至多 $Bu_{M_0}\mathcal F_{M_0}/M$。只要 $\eta^2>\mathcal E_\infty^{\mathrm{poly}}$，有限步就会出现这样的严格余量。这里控制的是认证集合上的最坏能量；没有把它当作实际锚误差的下界，也没有给出随维数一致的谱隙或达到锐常数的原始试探序列。

::: {.example #ex-appm-nyman-planar-six-vertices title="实际 Nyman 六边形的三次能量比较（手工推导）"}
取 $J=2$。区间 $2/3\le\log2\le25/36$ 给出 $m_1=49/72$、$h_1=1/72$，于是

$$
\widehat q=\begin{pmatrix}31/144\\49/216\end{pmatrix},\qquad
\mathsf J_4=\frac1{31}\begin{pmatrix}336&-216\\-216&378\end{pmatrix}.
$$

非零生成元依次是横轴、斜率 $2/3$、纵轴。只需比较下表三点；其相反点给出全部另外三个顶点。

| 点 | 坐标 | 逆能量 |
| --- | --- | --- |
| $w_0$ | $(-19/144,-37/216)$ | $689/2976$ |
| $w_1$ | $(17/144,-37/216)$ | $2353/2976$ |
| $w_2$ | $(19/144,-35/216)$ | $2401/2976$ |

故 $\mathcal E_4^{\mathrm{poly}}=2401/2976$。同中点、同坐标宽度的盒最大值为 $7691/8928$，大出 $61/1116$。这三次有理比较精确计算整个相关误差六边形的最大值；矩阵来自实际 Nyman 基，结论仍是**手工推导，未另经 Lean 核验**。
:::
