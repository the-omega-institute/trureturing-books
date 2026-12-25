# E.8.1.15 $\ell_p^d$ 凸包半径的改进与弦图重构的严格投影间隙 {#sec-appe-universal-lp-hull-proj-gap}

给定有限弦图上的反对称增益，若每个三角形的回路缺陷至多为 $1$，一个顶点势能把全部边的残差压到多小？把前驱给出的候选势看成点云，在其凸包内取中心，就能把半径界转化为重构界。对于实 $\ell_p^d$，这个方法给出低于绝对投影常数的重构上界，适用于 $d\ge23$、$1\le p\le2$，包括两个端点。

设 $V$ 为有限顶点集，$G$ 为其上的简单弦图，邻接记为 $x\sim_G y$。对实赋范空间 $E$，本节称 $g:V\times V\to E$ 为容许增益，如果对所有 $x,y\in V$ 都有 $g(y,x)=-g(x,y)$，且每个有序三角形都满足 $\|g(x,y)+g(y,z)-g(x,z)\|\le1$。这里的三角形条件是 $x\sim_G y$、$y\sim_G z$、$x\sim_G z$。对势 $u:V\to E$，记 $R_u(x,y)=g(x,y)+u(x)-u(y)$。以下 $d$ 为自然数，$p$ 为实数。实坐标空间 $\ell_p^d$ 取范数 $\|x\|_p=(\sum_i |x_i|^p)^{1/p}$。当 $d\ge1$、$1\le p\le2$ 时，记 $C_{d,p}=2(2d/(d+1))^{1/p}$。$\lambda(E)$ 表示实赋范空间 $E$ 的绝对投影常数，其定义见下文。

::: {.theorem #thm-appe-lp-hull-chordal-projection-gap title="弦图重构的严格投影间隙" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/UniversalLpHullAndProjectionGap.lp_chordal_strictly_below_absProjConst"}
设 $d\ge23$，$1\le p\le2$，$V$ 为有限集，$G$ 为其上的简单弦图，$g$ 为取值于 $\ell_p^d$ 的容许增益。存在势 $u:V\to\ell_p^d$，使得对每条有向边都有 $\|R_u(x,y)\|_p\le C_{d,p}$，且 $C_{d,p}<\lambda(\ell_p^d)$，其中 $\lambda$ 为绝对投影常数。
:::

::: {.proof #pf-appe-lp-hull-chordal-projection-gap}
由 [@thm-appe-lp-hull-chordal-cap] 得到残差上界为 $C_{d,p}$ 的势。符号矩估计给出 $C_{d,p}<\lambda(\ell_p^d)$，覆盖 $1\le p\le2$ 的整个区间。[与投影常数的比较](#sec-appe-lp-hull-fourth-moment)
:::

## E.8.1.15.1 凸包中心如何控制边残差

::: {.theorem #thm-appe-lp-hull-chordal-transfer title="从凸包半径到弦图重构" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/UniversalLpHullAndProjectionGap.chordal_reconstruction_le_four_mul_hull_radius"}
设 $E$ 为实赋范空间，$V$ 为有限集，$G$ 为其上的简单弦图，$g$ 为取值于 $E$ 的容许增益。设 $r\in\mathbb R$ 且 $r\ge1/2$。假定每个非空有限集 $S\subset E$ 只要满足 $\|x-y\|\le2$（对所有 $x,y\in S$），就存在 $c\in\operatorname{conv}S$，使 $\|y-c\|\le2r$ 对所有 $y\in S$ 成立。则存在势 $u:V\to E$，使 $\|R_u(x,y)\|\le4r$ 对每条有向边成立。
:::

::: {.proof #pf-appe-lp-hull-chordal-transfer}
在每个连通分量内从根做广度优先分层。考察由第 $k$ 层及更外层诱导的子图的一个连通块。其在第 $k-1$ 层的邻居构成影子。若两个影子顶点不相邻，可分别取内部经过该块的最短路，和内部完全位于第 $k-2$ 层以内的最短路。后者可由两端到根的最短路得到一条候选路。两条路的内部至少相隔两层，故合起来形成长度至少为四的无弦环。因此影子是团。

对于同层相邻顶点，其前驱集均在同一块的影子中，且必有一方包含于另一方。否则两个独有前驱在影子团中相邻，加上原边就形成无弦四边形。当 $k\ge2$ 时，当前影子的顶点同属一个父块，且两两相邻。它们的非空前驱集按包含关系排成一列，故最小集合中的任一顶点 $a$ 都是在父块影子中的共同前驱。第一层用根作锚点。令 $A$ 为沿锚点链从根累积到 $a$ 的增益。对顶点 $x$ 的任一前驱 $q$，候选势为 $A+g(a,q)+g(q,x)$。同一顶点的两个候选势之差是两个三角缺陷之差，重合顶点的缺陷为零，故点云直径至多为 $2$。以其凸包中心作为该顶点的势，根的势取 $0$。

跨层边从根出发时，误差至多为 $2r$。对于其余跨层边，后一层点云中经该边得到的候选值，是前一层点云中以后一块锚点为前驱的候选值平移该边增益的结果。残差是两个中心误差之差，范数至多为 $4r$。对同层边，取较小前驱集的凸组合。每个候选值沿边平移后，与较大点云的对应候选值相差至多一个三角缺陷。因此凸组合的误差至多为 $1+2r\le4r$。反向边的残差互为相反数，各连通分量的势可直接合并。
:::

求半径时先处理至多 $d+1$ 个点。对这些点，若每组概率权重对应的重心都满足加权 $p$ 次距离和至多为 $B$，则有一个凸包中心到每个点的 $p$ 次距离都至多为 $B$。理由是，凸包上距离幂的逐坐标上界构成闭凸上集。若常向量 $(B,\ldots,B)$ 落在外面，分离泛函的系数因上闭性而非负，归一化后就是一组概率权重。在这组权重的重心处，加权界与严格分离矛盾。最后对各点以 $B$ 为距离幂上界的球与原凸包取交，用 Helly 定理。任意至多 $d+1$ 个这样的凸集都有共同点，即所选点的凸包中心，故全体凸集也有交点。

::: {.theorem #thm-appe-lp-hull-chordal-cap title="$1\le p\le2$ 的弦图重构界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/UniversalLpHullAndProjectionGap.lp_chordal_reconstruction_le"}
设 $d\ge1$，$1\le p\le2$，$V$ 为有限集，$G$ 为其上的简单弦图，$g$ 为取值于 $\ell_p^d$ 的容许增益。存在势 $u:V\to\ell_p^d$，使每条有向边都满足 $\|R_u(x,y)\|_p\le C_{d,p}$。
:::

::: {.proof #pf-appe-lp-hull-chordal-cap}
对 $1<p\le2$，令 $a=p-1$、$f(t)=\operatorname{sgn}(t)|t|^a$。同号时，$t^a$ 的次可加性给出 $|f(x)-f(y)|\le|x-y|^a$。异号时，对两个绝对值取中点并用凹性，得 $|f(x)-f(y)|\le2^{1-a}|x-y|^a$。若 $\sum_i w_i z_i=0$，以 $w_iw_k$ 为权重展开 $(z_i-z_k)(f(z_i)-f(z_k))$ 的两两求和，得到 $2\sum_i w_i|z_i|^p$。再用 $|f(x)-f(y)|$ 的上界，得 $\sum_{i,k}w_iw_k|z_i-z_k|^p\ge2^{p-1}\sum_i w_i|z_i|^p$。在 $p=1$ 时，写成 $z_i=\sum_k w_k(z_i-z_k)$ 并应用三角不等式，即得同一不等式。

将标量的加权两点估计逐坐标相加，得到 $2^{p-1}$ 倍的重心加权代价至多为加权两两距离幂和。若云的直径至多为 $D$，后者至多为 $(1-\sum_i w_i^2)D^p$，因为对角项为零。由柯西–施瓦茨不等式，至多 $d+1$ 个权重时有 $\sum_i w_i^2\ge1/(d+1)$。凸分离和 Helly 归约于是给出凸包内的半径幂上界 $2^{1-p}dD^p/(d+1)$。令 $D=2$ 并取 $p$ 次根，得到半径上界 $2r=(2d/(d+1))^{1/p}$。由 $d\ge1$ 得 $2r\ge1$，可用 [@thm-appe-lp-hull-chordal-transfer]，其残差界 $4r$ 即 $C_{d,p}$。
:::

## E.8.1.15.2 指数 $2$ 两侧的半径改进

对 $1<p<2$，若上面的重心代价逼近其上界，则权重接近均匀，各坐标的中心化绝对值也接近常数。这会逼出一个近乎正交的方形符号矩阵。对 $p>2$，最小点权重则进入对偶的两点估计，与权重偏离均匀时的损失共同决定改进量。

记 $m=d+1$，并令 $B_{d,p}=2^{1-p}(1-1/m-(p-1)(2-p)/(280m^2))$。

::: {.theorem #thm-appe-lp-hull-strict-chordal-cap title="次二次弦图重构的严格改进" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/UniversalLpHullAndProjectionGap.lp_chordal_reconstruction_strict_lt_two"}
设 $d+1\ge6$，$4\nmid d+1$，$1<p<2$，$V$ 为有限集，$G$ 为其上的简单弦图，$g$ 为取值于 $\ell_p^d$ 的容许增益。令 $r=B_{d,p}^{1/p}$。存在势 $u:V\to\ell_p^d$，使每条有向边都满足 $\|R_u(x,y)\|_p\le4r$，且 $4r<C_{d,p}$。
:::

::: {.proof #pf-appe-lp-hull-strict-chordal-cap}
先证半径界。设 $D$ 是非空有限点集 $S\subset\ell_p^d$ 的直径上界，则 $D\ge0$。若 $D=0$，唯一的点就是中心。若 $D>0$，缩放到直径至多为 $1$。由前一节的归约，只需处理至多 $m$ 个点，允许重复点以补到恰好 $m$ 个指标。设 $H$ 为任意概率权重 $w_i$ 下的重心代价，$P=\sum_{i,k}w_iw_k D_{ik}$ 为两两代价，其中 $D_{ik}=\|v_i-v_k\|_p^p$。

记 $h=(p-1)(2-p)$、$\tau=h/(280m^2)$。设 $A_j$ 是第 $j$ 个坐标的中心化绝对值的最大值。将该坐标的中心化数值除以 $A_j$ 得到 $x_{ij}$，令 $b_j=(2A_j)^p$。若 $A_j=0$，令 $x_{ij}=0$。于是 $|x_{ij}|\le1$，$\sum_i w_i x_{ij}=0$，并且 $b_j>0$ 时有某个 $|x_{ij}|=1$。记 $\mu_j=\sum_iw_i|x_{ij}|$、$v_j=\sum_i w_i(|x_{ij}|-\mu_j)^2$。有

$$
\begin{aligned}
D_{ik}&=\sum_j b_j(|x_{ij}-x_{kj}|/2)^p,\\
2^{p-1}H&=\tfrac12\sum_j b_j\sum_i w_i|x_{ij}|^p,\qquad
P-2^{p-1}H\ge\tfrac h4\sum_j b_jv_j.
\end{aligned}
$$

最后一步来自标量估计。对 $a=p-1$ 和 $x,y\in[-1,1]$，将前一节的带符号幂记为 $f$，则

$$
|x-y|^p-2^{a-1}(x-y)(f(x)-f(y))
\ge h\,2^{p-3}(|x|-|y|)^2.
$$

异号时，令 $s=|x|+|y|>0$、$t=(|x|-|y|)/s$。左侧等于 $s^p(1-((1+t)^a+(1-t)^a)/2)$。由 $u^{a-2}$ 的凸性，括号内函数在 $-1<t<1$ 的二阶导数至少为 $h$，在 $0$ 处的值和一阶导数均为零，故它至少为 $ht^2/2$，端点由连续性得到。再用 $s\le2$。同号时，幂函数的次可加性给出左侧至少为 $(1-2^{a-1})|x-y|^p$。由指数函数的凸性，$1-2^{a-1}\ge(1-a)/2\ge h2^{p-3}$，且此时 $|x-y|\le1$。两数均为零时等式成立。按权重求和时，中心化条件消去交叉项，且绝对值的加权两两平方差为 $2v_j$，从而得到所需的向量估计。

若 $H>B_{d,p}$，则 $1-1/m-2^{p-1}H<\tau$。将左侧写成三项非负量之和，分别是 $\sum_i(w_i-1/m)^2$、$\sum_{i\ne k}w_iw_k(1-D_{ik})$ 和 $P-2^{p-1}H$。因此每一项至多为 $\tau$，并且

$$
\begin{aligned}
w_i&\ge c/m,\qquad c=97/100,\\
\sum_j b_jv_j&\le V_0,\qquad V_0=4\tau/h=1/(70m^2),\\
\sum_j b_j\sum_i w_i|x_{ij}|^p&\le2.
\end{aligned}
$$

第一行用到 $h\le1/4$ 和 $\sqrt{\tau}\le(1-c)/m$。令 $\theta=67/100$，保留 $\mu_j\ge\theta$ 的坐标。由 Jensen 不等式，保留的 $b_j\mu_j^p$ 之和至多为 $2$，故保留的 $b_j$ 之和至多为 $2/\theta^2$。每个舍弃的正权坐标在某一行取到 $|x_{ij}|=1$，故 $v_j\ge(c/m)(1-\theta)^2$。舍弃的 $b_j$ 之和至多为 $mV_0/(c(1-\theta)^2)$。

取 $e_{ij}$ 为 $x_{ij}$ 的符号，零取正号。保留的列令 $T_{ij}=e_{ij}\sqrt{b_j\mu_j^p}/2$，舍弃的列令 $T_{ij}=0$。记 $\widehat D$ 为 $T$ 各行的平方距离矩阵，$J$ 为对角为零、其余为一的矩阵，$\|\cdot\|_F$ 为 Frobenius 范数。函数 $t^p$ 在 $[0,1]$ 上的 Lipschitz 常数至多为 $2$，所以在保留的坐标上，舍入 $x_{ij}$ 为 $e_{ij}\mu_j$ 带来的归一化距离幂误差至多为 $\bigl||x_{ij}|-\mu_j\bigr|+\bigl||x_{kj}|-\mu_j\bigr|$。记 $u_i$ 为保留坐标上 $b_j\bigl||x_{ij}|-\mu_j\bigr|$ 的和。柯西–施瓦茨不等式与 $w_i\ge c/m$ 给出 $\sum_i u_i^2\le(2/\theta^2)mV_0/c$。保留坐标的误差矩阵逐项受 $u_i+u_k$ 控制，舍弃坐标的距离贡献逐项受舍弃权重总和控制。而 $\|D-J\|_F$ 至多为非对角短差的不加权和，后者至多为 $m^2\tau/c^2$。合并得到

$$
\|\widehat D-J\|_F\le 2E_0
=\frac{2m}{c}\sqrt{\frac{2V_0}{\theta^2}}
 +\frac{m^2V_0}{c(1-\theta)^2}
 +\frac{m^2\tau}{c^2}.
$$

令 $\bar T$ 为 $T$ 的行均值，$Z=m\|\bar T\|_2^2$。在保留的列中，由 $\sum_i w_i x_{ij}=0$ 得 $|\sum_i w_i e_{ij}|\le\sqrt{v_j}/\mu_j$。把加权符号均值换成均匀均值时，柯西–施瓦茨给出的误差至多为 $\sqrt{m\tau}$。乘以各列的系数，再用欧氏三角不等式、$\mu_j^{p-2}\le1/\theta$ 和保留的 $b_j\mu_j^p$ 总和至多为 $2$，得到

$$
Z\le\frac m4\left(\sqrt{\frac{V_0}{\theta}}+\sqrt{2m\tau}\right)^2.
$$

对 $\widehat D$ 和 $J$ 同时作行与列中心化，并乘以 $-1/2$。展开平方距离后，前者是中心化矩阵 $T_c$ 的行 Gram 矩阵，后者是 $(I-\mathbf{1}\mathbf{1}^{\mathsf T}/m)/2$，其中 $\mathbf{1}$ 为全一列向量。正交投影不增大 Frobenius 范数，故这两个矩阵相差至多 $E_0$。在 $\mathbf{1}$ 的正交补内，$T_cT_c^{\mathsf T}$ 的特征值（含零）与 $T_c^{\mathsf T}T_c$ 相同，因此 $\|T_c^{\mathsf T}T_c-I/2\|_F\le E_0$。恢复行均值给列 Gram 矩阵加上范数为 $Z$ 的秩一项。再添加一列 $\mathbf{1}/\sqrt{2m}$，得到方阵 $M$。新列的平方范数为 $1/2$，新列与旧列的内积的平方和为 $Z/2$，在 Gram 矩阵中出现两次。于是

$$
\|M^{\mathsf T}M-I/2\|_F^2\le(E_0+Z)^2+Z<5/44.
$$

最后一个不等式由 $m\ge6$、$h\le1/4$ 和上述界得到 $E_0<329/1000$、$Z<27/10000$，再代入即可。

另一方面，$M$ 的每列都是缩放后的符号列。令 $\rho_{jk}$ 为未缩放符号列的内积除以 $m$，$S_0=\sum_{j\ne k}\rho_{jk}^2$。若 $m$ 为奇数，每个内积为奇数，故 $S_0\ge(m-1)/m\ge5/6$。若 $m\equiv2\pmod4$，按负号个数的奇偶性分组，同组列的 Hamming 距离为偶数，内积模 $4$ 余 $2$。至少有 $m(m-2)/2$ 个同组有序对，故 $S_0\ge 2(m-2)/m\ge5/6$。令 $t$ 为各列平方范数与 $1/2$ 的最小值。Gram 误差平方的对角部分至少为 $(1/2-t)^2$，非对角部分至少为 $t^2 S_0$，包括缩放为零的列。将两项之和配方，得到下界 $S_0/(4(1+S_0))\ge5/44$，与上界矛盾。

所以 $H\le B_{d,p}$ 对所有概率权重成立。凸分离和 Helly 定理给出归一化点云的凸包中心，恢复尺度后即有 $\|y-c\|_p^p\le B_{d,p}D^p$ 对所有 $y\in S$ 成立。

设 $b_0=1-1/m-(p-1)(2-p)/(280m^2)$。由 $m\ge6$ 和 $(p-1)(2-p)\le1/4$ 得 $b_0\ge1/2$，因而 $(2r)^p=2b_0\ge1$。在半径估计中取 $D=2$，再用 [@thm-appe-lp-hull-chordal-transfer]。由于 $(p-1)(2-p)>0$，有 $2b_0<2d/(d+1)$，取 $p$ 次根即得严格比较。
:::

对于 $p>2$ 和 $d\ge1$，用同一个 $m$，定义

$$
\begin{aligned}
A&=1-1/m,\qquad \delta=1/(md),\\
b&=(p-1)(1-2^{p/(p-1)-2})/m,\\
Q(y)&=\frac{A-\delta y^2}{2(1+b-by)}.
\end{aligned}
$$

若 $2\delta\le b(A-\delta)$，令 $y_*=1$。否则取下式。记 $R=Q(y_*)$。

$$
y_*=\frac{bA}{\delta(1+b)+\sqrt{\delta^2(1+b)^2-b^2 A\delta}}.
$$

设 $d\ge1$，$p>2$，$S\subset\ell_p^d$ 为非空有限集，$D\in\mathbb R$ 且 $\|x-y\|_p\le D$ 对所有 $x,y\in S$ 成立。存在 $c\in\operatorname{conv}S$，使 $\|y-c\|_p^p\le RD^p$ 对所有 $y\in S$ 成立。并且 $R<A/2$，若 $D>0$，则 $RD^p<(A/2)D^p$。

把小点云补到 $m$ 个指标并取概率权重，令 $\tau$ 为最小权重、$y=1-m\tau$。

先推导两两代价的对偶估计。令 $q=p/(p-1)$、$k=1-2^{q-2}$。对实数 $u_i$，以 $w_iw_j$ 为权重，$|u_i-u_j|^q$ 的加权和至多为 $|u_i+u_j|^q$ 的加权和。为此，将 $|s|^q$ 写成下列积分的正倍数。

$$
\int_0^\infty (1-\cos(ts))\,t^{-1-q}\,dt.
$$

余弦差在零点有二次上界，在无穷处有界，故积分收敛。由 $|s|=1$ 缩放得到表示式，$s=0$ 也直接成立。两组加权和相减时，余弦相减给出非负被积函数 $2(\sum_i w_i\sin(tu_i))^2t^{-1-q}$。

对 $x\ge z\ge0$，函数 $(x+z)^q+(x-z)^q-2x^q$ 随 $x$ 非增，因为 $x^{q-1}$ 是凹函数。在 $x=z$ 处，它等于 $(2^q-2)z^q$。将此估计用于两个绝对值，得到

$$
|u_i+u_j|^q+|u_i-u_j|^q
\le 2(|u_i|^q+|u_j|^q)-(4-2^q)\min(|u_i|,|u_j|)^q.
$$

取加权平均并使用余弦积分所得的不等式。被减去的和保留对角项即有下界 $\sum_i w_i^2|u_i|^q\ge\tau\sum_i w_i|u_i|^q$。因此加权差代价至多为 $2(1-k\tau)\sum_i w_i|u_i|^q$。

对中心化标量 $z_i$，取 $u_i=\operatorname{sgn}(z_i)|z_i|^{p-1}$。记 $H_0=\sum_i w_i|z_i|^p$、$P_0=\sum_{i,j}w_iw_j|z_i-z_j|^p$，则 $(z_i-z_j)(u_i-u_j)$ 的加权和为 $2H_0$。Hölder 不等式给出上界 $P_0^{1/p}(2(1-k\tau)H_0)^{1/q}$。若 $H_0>0$，整理后由凸函数 $(1-t)^{-(p-1)}$ 的切线下界得到

$$
P_0\ge 2H_0(1-k\tau)^{-(p-1)}\ge 2H_0(1+(p-1)k\tau).
$$

若 $H_0=0$，最后的界由非负性成立。对各坐标求和，就得到点云估计中的因子 $2(1+b-by)$。

固定一个最小权重后，对其余权重用柯西–施瓦茨不等式，得到 $\sum_i w_i^2\ge 1/m+\delta y^2$。去掉对角项后，两两距离幂和至多为 $(A-\delta y^2)D^p$，故代价至多为 $Q(y)D^p$。

$Q$ 的导数与 $bA-2\delta(1+b)y+b\delta y^2$ 同号。该多项式在 $[0,1]$ 严格递减，在 $0$ 处为正。若在 $1$ 处非负，最大值在 $1$ 处取得。否则较小的二次方程根是唯一的最大值点，将其分子有理化即得上式中的 $y_*$。由于 $b,\delta>0$ 且 $A\ge\delta$，在 $y<1$ 时分母大于 $2$，在 $y=1$ 时分子严格小于 $A$，故 $R<A/2$。凸分离和 Helly 归约给出所求中心。$D>0$ 时可乘以正数 $D^p$ 保持严格性，$D=0$ 时点云只有一点，两项乘积皆为 $0$。

## E.8.1.15.3 投影常数与符号平均

设 $X,Y$ 为实赋范空间。给定线性等距嵌入 $e:X\to Y$，到 $e(X)$ 的投影是有界线性算子 $P:Y\to Y$，满足 $P(e(x))=e(x)$ 且 $P(y)\in e(X)$。相对投影常数 $\lambda(e)$ 是这些算子范数的下确界。绝对投影常数 $\lambda(X)$ 取的是典范嵌入 $J_X:X\to\ell_\infty(B_{X^*})$ 的相对投影常数。其中 $B_{X^*}$ 为连续对偶的闭单位球，$(J_X x)(f)=f(x)$，$\ell_\infty(I)$ 为指标集 $I$ 上的有界实函数空间，取上确界范数。Hahn–Banach 定理保证 $J_X$ 等距。

设 $X,Y$ 为实赋范空间，$I$ 为任意指标集，$e:X\to Y$ 与 $i:X\to\ell_\infty(I)$ 为线性等距嵌入。若 $P:\ell_\infty(I)\to\ell_\infty(I)$ 是到 $i(X)$ 的投影，则存在到 $e(X)$ 的投影 $Q:Y\to Y$，满足 $\|Q\|\le\|P\|$。

在 $e(X)$ 上逐坐标用 Hahn–Banach 延拓 $i\circ e^{-1}$，各坐标泛函的范数至多为 $1$，因此合成收缩算子 $S:Y\to\ell_\infty(I)$，满足 $S\circ e=i$。令 $T=i^{-1}\circ P$，则 $T\circ i=\operatorname{id}_X$ 且 $\|T\|=\|P\|$。取 $Q=e\circ T\circ S$，其值域包含于 $e(X)$，在 $e(X)$ 上为恒等，范数界来自算子范数的次乘性。若指标集为空，坐标延拓同样成立。

设 $X$ 是有限维实赋范空间，$Y$ 是实赋范空间，$e:X\to Y$ 是线性等距嵌入。则 $\lambda(e)\le\lambda(X)$。

有限维子空间有有界投影，可将一组基的坐标泛函延拓到环境空间，再用基向量合成投影。因而两个投影范数集合都非空，且以 $0$ 为下界。将到 $J_X(X)$ 的每个投影转移到 $e(X)$，得到 $\lambda(e)$ 至多为该投影的范数，再取下确界。

令 $\Sigma_d=\{-1,1\}^d$，$\mathbb E$ 表示其上的均匀平均。对 $x\in\mathbb R^d$，记 $Z_x(\varepsilon)=\sum_i\varepsilon_i x_i$、$M_d(x)=\mathbb E|Z_x|$，并记 $\mathbf{1}$ 为全一向量。符号嵌入 $i_d:\ell_1^d\to\ell_\infty(\Sigma_d)$ 的值为 $(i_dx)(\varepsilon)=Z_x(\varepsilon)$。逐坐标选取与 $x_i$ 同号的 $\varepsilon_i$，即可达到 $\ell_1$ 范数。

对每个自然数 $d$，都有 $\lambda(i_d)=\lambda(\ell_1^d)$。

对 $J_{\ell_1^d}$ 与 $i_d$ 双向应用上述转移方法，两个下确界互为上下界。有限指标上的上确界范数积与同一指标集的有界函数空间线性等距，沿此等距共轭投影保持范数。论证也适用于 $d=0$ 的零空间。

接下来用迹估计把符号平均转化为投影常数下界。对于 $d>0$、$p\ge1$，设 $L>0$ 满足 $L\|x\|_p\le d^{1/p}M_d(x)$ 对所有 $x$ 成立。令 $X=\ell_p^d$，取范数至多为 $1$ 的符号泛函 $\xi_\varepsilon=d^{1/p-1}Z_{(\cdot)}(\varepsilon)$。其绝对值之和至少为 $c\|x\|_p$，其中 $c=2^d L/d$。于是对 $f\in B_{X^*}$，$cf$ 在符号评价映射的像上可视为 $\ell_1(\Sigma_d)$ 的收缩泛函。由 Hahn–Banach 延拓得到系数 $a_\varepsilon(f)$，满足 $|a_\varepsilon(f)|\le1$ 且 $cf(x)=\sum_\varepsilon a_\varepsilon(f)\xi_\varepsilon(x)$。

若 $P$ 是典范嵌入上的投影，取 $T=J_X^{-1}P$。对上式所表示的函数恒等式应用 $T$，得到 $c\operatorname{id}_X=\sum_\varepsilon T(a_\varepsilon)\xi_\varepsilon$，右边是秩一算子之和。取迹得 $cd\le2^d\|T\|=2^d\|P\|$，故 $L\le\lambda(X)$。

对每个自然数 $d>0$，符号平均给出精确常数。

$$
\lambda(\ell_1^d)=d\,2^{1-d}\binom{d-1}{\lfloor(d-1)/2\rfloor}.
$$

令 $A_d=M_d(\mathbf{1})$。坐标换号保持符号平均，故可先取 $|x_i|$。再对所有坐标排列取平均，由 $M_d$ 的凸性得 $M_d(x)\ge(A_d/d)\|x\|_1$。上面的迹估计给出下界 $A_d$。

反过来，定义 $Tf$ 的第 $i$ 个坐标为 $\mathbb E[\varepsilon_i f(\varepsilon)]$。符号协方差为单位阵，故 $Ti_d=\operatorname{id}$。对 $Tf$ 取所有符号评价的最大值，得 $\|Tf\|_1\le A_d\|f\|_\infty$。所以 $i_dT$ 是范数至多为 $A_d$ 的投影。由符号嵌入给出的常数等式，绝对常数恰等于 $A_d$。按正号数 $k$ 分组，$A_d=2^{-d}\sum_{k=0}^d\binom{d}{k}|2k-d|$。利用关于 $d/2$ 的对称性及 $(d-2k)\binom{d}{k}=d(\binom{d-1}{k}-\binom{d-1}{k-1})$，半边求和望远镜消去，即得公式。

## E.8.1.15.4 从四阶矩到严格间隙 {#sec-appe-lp-hull-fourth-moment}

设 $d>0$ 为自然数，$x\in\mathbb R^d$。则

$$
\frac{\sqrt{\sum_i x_i^2}}{\sqrt{3-2/d}}\le M_d(x).
$$

设 $S_2=\sum_i x_i^2$。展开并对符号取平均，所有带奇次符号的项消失，所以 $\mathbb E Z_x^2=S_2$，且 $\mathbb E Z_x^4=3S_2^2-2\sum_i x_i^4\le (3-2/d)S_2^2$。最后一步用 $\sum_i x_i^4\ge S_2^2/d$。两次柯西–施瓦茨给出 $S_2^2\le M_d(x)\mathbb E|Z_x|^3$ 及 $(\mathbb E|Z_x|^3)^2\le S_2\mathbb E Z_x^4$。若 $S_2>0$，合并并约去正因子即得结论。若 $S_2=0$，两边均为零。

设 $d\ge23$，$1\le p\le2$。则 $C_{d,p}<\lambda(\ell_p^d)$。

令 $a=2d/(d+1)$、$K=3-2/d$。符号平均的 $\ell_1$ 下界给出 $A_d\|x\|_1\le dM_d(x)$，而四阶矩估计给出 $(d/K)\|x\|_2^2\le dM_d(x)^2$。分别取 $2-p$ 和 $p-1$ 次幂相乘，结合 Hölder 不等式 $\|x\|_p^p\le\|x\|_1^{2-p}\|x\|_2^{2(p-1)}$，得 $L\|x\|_p\le d^{1/p}M_d(x)$，其中 $L=(A_d^{2-p}(d/K)^{p-1})^{1/p}$。端点直接用相应的原不等式。由迹估计得 $\lambda(\ell_p^d)\ge L$。

对 $23\le d\le24$，有 $2a\le96/25<A_{23}\le A_d$，而对 $d\ge25$，有 $2a<4\le A_{25}\le A_d$。两处数值比较来自二项式公式，$A_d$ 的单调性来自加一个独立符号后绝对值平均不会下降。又由 $K<3$ 及 $d+1\ge24$，得 $4a<d/K$。两端都严格，且插值指数 $2-p$ 和 $p-1$ 非负、和为 $1$，故 $L^p>(2a)^{2-p}(4a)^{p-1}=2^p a$，即 $L>C_{d,p}$。

::: {.remark #rem-appe-euclidean-endpoint-projection-gap title="从欧氏端点得到的低维投影间隙"}
在 $\ell_2^5$ 上取 $1$ 为三角缺陷预算。原来的凸包界给出 $C_{5,2}=2\sqrt{5/3}$，已超过绝对投影常数 $15/8$。能否利用五维几何，把整张弦图的重构界压到 $15/8$ 以下？记 $H_d=\lambda(\ell_2^d)$。Rutovitz 的实欧氏空间公式给出 $H_d=d\,\Gamma(d/2)/(\sqrt\pi\,\Gamma((d+1)/2))$（文献结果，未在本书形式化）。[Rutovitz，1965](https://doi.org/10.1112/jlms/s1-40.1.241) · [Defant 等，式 (5)](https://arxiv.org/abs/2405.12123)

**手工推导。** 沿 [@thm-appe-chordal-exact-hilbert-jung] 的逆完美消去序插入顶点 $v$。每个已插入的邻点 $i$ 给出候选势 $u(i)+g(i,v)$。若旧边残差至多为 $r$，则候选点云的直径至多为 $r+1$，因为任意两个这样的邻点相邻，候选值之差是旧边残差与一个三角缺陷之和，取向只影响符号。没有旧邻点时任取势。此处点云可以任意大，但在 $\mathbb R^d$ 内，直径 $L$ 的有限点云可被半径至多 $j_d L$ 的球覆盖，其中 $j_d=\sqrt{d/(2d+2)}$。事实上，最小包围球的球心 $c$ 位于接触点的凸包内，否则朝该凸包移动便可缩小半径。由 Carathéodory 定理，可用至多 $d+1$ 个接触点 $x_i$ 以权重 $w_i$ 表出 $c$。半径平方于是等于 $\tfrac12\sum_{i,k}w_iw_k\|x_i-x_k\|_2^2\le\tfrac12(1-\sum_iw_i^2)L^2\le j_d^2L^2$。取球心作新势，固定界 $R_d=j_d/(1-j_d)=1/(\sqrt{2+2/d}-1)$ 满足 $j_d(R_d+1)=R_d$，归纳即覆盖全部边。五维时 $R_5<15/8$。

对 $1\le p\le2$ 令 $D=d^{1/p-1/2}$。由 $\|x\|_2\le\|x\|_p\le D\|x\|_2$，欧氏三角缺陷也至多为 $1$，上述势的 $\ell_p^d$ 残差至多为 $DR_d$。相反方向的比较给出 $\lambda(\ell_p^d)\ge H_d/D$。用 $J_2,J_p$ 记两空间到各自典范 $\ell_\infty$ 空间的嵌入。把 $J_2x\mapsto J_px$ 和 $J_px\mapsto J_2x$ 逐坐标作 Hahn–Banach 延拓，得算子 $A,B$，其范数分别至多为 $D,1$。对任一到 $J_p(\ell_p^d)$ 的投影 $P$，$BPA$ 的像落在 $J_2(\ell_2^d)$ 上且固定该子空间，故 $H_d\le D\|P\|$。取下确界即得所需估计。

令 $T_d=H_d/R_d$。当 $d>1$ 且 $T_d>1$ 时，从这两条界得到严格间隙的确切条件为

$$
d^{2/p-1}<T_d
\quad\Longleftrightarrow\quad
p>p_d=\frac{2\log d}{\log(dT_d)}.
$$

对 $5\le d\le22$，共同区间恰为 $(p_5,2]$，其中 $p_5\approx1.964236$，因此包括整个 $[1.97,2]$。可用少量端点核对这个阈值。公式给出 $41/40<T_5=(15/8)(\sqrt{12/5}-1)<103/100$。对 $d=6$、$7\le d\le9$、$10\le d\le22$，$T_d$ 分别至少为 $H_6/R_6$、$H_7/R_9$、$H_{10}/(1+\sqrt2)$，三者均大于 $16/15$。这里 $R_d$ 随 $d$ 递增至 $1+\sqrt2$，而 $H_{d+2}/H_d=(d+2)/(d+1)$，代入 $H_6=32/(5\pi)$、$H_7=35/16$、$H_8=256/(35\pi)$、$H_{10}=512/(63\pi)$ 和 $H_{11}=693/256$ 即可比较。由 $(103/100)^{50}<5$ 和 $(16/15)^{50}>22$，$\log T_d/\log d$ 的最小值在 $d=5$ 取得；$(41/40)^{197}>5^3$ 又给出 $p_5<1.97$。直接代入得到 $H_d\le R_d$ 对 $1\le d\le4$ 都成立，故这一比较在这些维数的欧氏端点仍未给出严格间隙。对于 $d\ge23$，[@thm-appe-lp-hull-chordal-projection-gap] 已覆盖全部 $1\le p\le2$。
:::

::: {.remark #rem-appe-lp-radius-projection-gap title="直接用 $\ell_p^d$ 半径得到的投影间隙"}
把云放进 $\ell_p^d$ 自己的球，可以省去与欧氏范数比较的损失。设 $5\le d\le22$，下表的 $P_d$ 使间隙对所有 $P_d\le p\le2$ 成立。

| $d$ | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $P_d$ | 1.948 | 1.892 | 1.833 | 1.797 | 1.750 | 1.726 | 1.688 | 1.670 | 1.638 |

| $d$ | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $P_d$ | 1.624 | 1.597 | 1.586 | 1.513 | 1.425 | 1.253 | 1.223 | 1.090 | 1.085 |

**上界（`手工推导`）。** 设 $X$ 为有限维实赋范空间，$0\le J<1$，且 $X$ 中每个直径至多为 $L$ 的有限点云都落在半径为 $JL$ 的某个球内。沿逆完美消去序插入顶点。若旧边残差至多为 $R$，候选点云的直径至多为 $R+1$，新边残差可取至多 $J(R+1)$。因此 $R=J/(1-J)$ 对整张弦图成立。这一步没有用到内积。在 $\ell_p^d$ 中，[@thm-appe-lp-hull-chordal-cap] 的证明给出 $J=J_{d,p}=(2^{1-p}d/(d+1))^{1/p}$。于是重构系数可取 $\min\{4J_{d,p},\,J_{d,p}/(1-J_{d,p})\}$，其中第一项就是 $C_{d,p}$，第二项只在 $J_{d,p}<1$ 时使用。当 $J_{d,p}<3/4$ 时第二项更小。若存在 $d+1$ 阶 Hadamard 矩阵，则这个 $J_{d,p}$ 已是精确的 Jung 常数。把一列归一化为全 $1$ 后删去，所得各行两两恰在 $(d+1)/2$ 个坐标上不同，而每个坐标上正负号各半，由 $|t|^p$ 的凸性，原点就是最优中心。此类常数的一般结果见 [Ivanov 与 Pichugov，1990](https://doi.org/10.1007/BF01139599)。

**下界（`手工推导`）。** 令 $\theta=2/p-1$、$1/q=1-1/p=(1-\theta)/2$，$A_d=\lambda(\ell_1^d)$，$H_d=\lambda(\ell_2^d)$。前面的迹估计可推广到任何有限支撑的随机泛函 $\xi$，只需把每个取值归一化，并把其范数并入概率权重。若 $\mathbb E\|\xi\|_q\le1$，且 $d\,\mathbb E|\langle\xi,x\rangle|\ge L\|x\|_p$ 对所有 $x$ 成立，则 $\lambda(\ell_p^d)\ge L$。把单位球面分成直径至多为 $\eta$ 的有限多块，每块取一点代替 $\Theta$，则因 $q\ge2\ge p$，$\mathbb E\|\Theta\|_q$ 与 $\mathbb E|\langle\Theta,x\rangle|$（对 $\|x\|_p\le1$ 一致）的改变都至多为 $\eta$。令 $\eta\to0$，估计也适用于球面均匀分布 $\Theta$，这时 $d\,\mathbb E|\langle\Theta,x\rangle|=H_d\|x\|_2$。设 $4/3\le p\le2$。由 $2\le q\le4$、$\|\Theta\|_q^q\le(\sum_i\Theta_i^4)^{(q-2)/2}$、$\mathbb E\sum_i\Theta_i^4=3/(d+2)$ 与 Jensen 不等式，$\mathbb E\|\Theta\|_q\le N=(3/(d+2))^{\theta/2}$。以概率 $1-\theta$ 取 $\xi=\Theta/N$，以概率 $\theta$ 取 $\xi=d^{-1/q}\varepsilon$，其中 $\varepsilon$ 为均匀符号向量。加权算术几何平均不等式、$dM_d(x)\ge A_d\|x\|_1$ 与 $\|x\|_p\le\|x\|_1^\theta\|x\|_2^{1-\theta}$ 给出

$$
\lambda(\ell_p^d)\ge H_d^{1-\theta}A_d^{\theta}\left(\frac{d+2}{3d}\right)^{\theta(1-\theta)/2}
\qquad(4/3\le p\le2).
$$

只用符号向量，并引用 Szarek 的不等式 $M_d(x)\ge\|x\|_2/\sqrt2$（文献结果，未在本书形式化），又得

$$
\lambda(\ell_p^d)\ge A_d^{\theta}(d/2)^{(1-\theta)/2}
\qquad(1\le p\le2).
$$

[Szarek，1976](https://doi.org/10.4064/sm-58-2-197-208)

**比较（`手工推导`）。** 设 $17\le d\le22$。第二个下界与 $C_{d,p}$ 的对数都是 $\theta$ 的仿射函数。两者之差在 $\theta=0$ 处等于 $\tfrac12\log\frac{d+1}{16}>0$，所以间隙对下列每个 $\theta$ 成立。

$$
0\le\theta<\theta_d=\frac{\log\frac{d+1}{16}}{\log\frac{d^2}{(d+1)A_d^2}}.
$$

代入 $p=2/(1+\theta)$，即得表中 $d\ge17$ 的各值（向上舍入到千分位）。设 $5\le d\le16$。把第一个下界的对数记为 $\ell(\theta)$，它是 $\theta$ 的凸函数。$\log J_{d,p}$ 是 $\theta$ 的仿射函数，而 $\log\frac{J}{1-J}$ 是 $\log J$ 的凸函数。记 $\vartheta=2/P_d-1$。在 $[0,\vartheta]$ 上，$\ell$ 不低于它在 $\vartheta$ 处的切线，残差界的对数不高于两端点的连线。于是只需核对两个严格不等式，一个是 $\ell(\vartheta)>\log\frac{J}{1-J}$，其中 $J=J_{d,P_d}$，另一个是 $\log H_d-\frac{\vartheta^2}2\log\frac{3d}{d+2}>\log R_d$。

**整段核对（`NUM`）。** 三个独立编写的程序，两个用向外舍入的区间算术，一个用定向舍入的定点整数，都在整个闭区间 $[P_d,2]$ 上核对了表中每个 $d$ 的严格比较。在 $p=P_d-0.001$ 处，这组上下界已不能给出间隙，所以对这一方法，表值精确到千分位。

在 $p=1$ 处，这种半径方法对 $5\le d\le22$ 都不可能给出间隙，即使改用精确的 Jung 常数 $J(\ell_1^d)$ 也是如此。Hadamard 点云补零后给出 $d\ge3$、$d\ge7$、$d\ge15$ 时 $J(\ell_1^d)$ 分别至少为 $3/4$、$7/8$、$15/16$，所以两个候选界 $4J$ 与 $J/(1-J)$ 在这三段分别至少为 $3$、$7/2$、$15/4$，而 $A_d$ 在 $5\le d\le6$、$7\le d\le14$、$15\le d\le22$ 上分别至多为 $A_6=15/8$、$A_{14}<3$、$A_{22}<3.701$。这不说明间隙在那里不成立。

以上推导未形式化，不计入 Lean 验证。
:::

::: {.remark #rem-appe-l1-low-dimensional-no-gap title="一至四维的 $\ell_1$ 端点没有间隙"}
对有限维实赋范空间 $X$，记 $c(X)$ 为对所有有限弦图和所有 $X$ 值容许增益都成立的重构系数的下确界。间隙问题就是问 $c(X)<\lambda(X)$ 是否成立。

**上界与四个低维值（`手工推导`）。** 总有 $c(X)\le\lambda(X)$。把增益与每个 $f\in B_{X^*}$ 配对。由 [@thm-appe-chordal-exact-group-walk-factors]，弦图上长为 $\ell$ 的简单圈的增益和绝对值至多为 $\ell-2$，故有标量势使每条边的标量残差至多为 $1$，并且这些势在 $B_{X^*}$ 上一致有界。把它们看成 $\ell_\infty(B_{X^*})$ 中的势，再用到 $J_X(X)$ 的投影 $P$ 作用，增益不变，残差至多为 $\|P\|$。

当 $1\le d\le4$ 时，$c(\ell_1^d)=\lambda(\ell_1^d)$，两者依次为 $1,1,3/2,3/2$，所以间隙在 $p=1$ 处不成立。公式 $A_d$ 给出右边的值。反方向用 [@thm-appe-chordal-exact-doubled-radius]。对 $d=1,2$，取第一坐标为 $0$ 与 $1$、其余坐标为零的两点。加倍后两点的距离为 $2$，任意中心到其中一点的距离至少为 $1$。对 $d=3,4$，取前三个坐标为 $\frac14(1,1,1)$、$\frac14(1,-1,-1)$、$\frac14(-1,1,-1)$、$\frac14(-1,-1,1)$ 的四点，$d=4$ 时第四坐标补零。它们两两距离为 $1$。加倍后每个坐标上正负各两个，任意中心到四点的平均距离至少为 $3/2$。因此 $c(\ell_1^d)$ 分别至少为 $1$ 与 $3/2$。$d=1$ 时 $\ell_p^1=\mathbb R$，每个 $p$ 都没有间隙。

对每一张固定的有限弦图，标量残差界可改进为 $1-2/|V|$（$|V|\ge3$），因而系数仍严格小于 $\lambda(X)$。没有间隙指的是没有一个更小的常数同时适用于所有弦图。

以上推导未形式化，不计入 Lean 验证。
:::

::: {.remark #rem-appe-euclidean-gap-all-dimensions title="欧氏端点的间隙从二维开始"}
沿用上一条的记号 $c(X)$。对每个 $d\ge2$ 都有 $c(\ell_2^d)<\lambda(\ell_2^d)=H_d$。这补上了 $d=2,3,4$，三处的 $H_d$ 依次为 $4/\pi$、$3/2$、$16/(3\pi)$。证明用紧性，不给出间隙的大小。又由 $D=d^{1/p-1/2}$ 的范数比较，间隙在 $D^2<H_d/c(\ell_2^d)$ 时仍成立，所以每个 $d\ge2$ 都有 $\eta_d>0$，使间隙对 $2-\eta_d<p\le2$ 成立。

以下六步均为 `手工推导`。

**第一步，相交球。** 设 $x_i\in\mathbb R^d$ 为有限个点，$\rho_i>0$，且 $\|x_i-x_j\|_2\le\rho_i+\rho_j$。则有 $c$ 使 $\|x_i-c\|_2\le E\rho_i$，其中 $E=\sqrt{2d/(d+1)}$。取 $c$ 使 $R=\max_i\|x_i-c\|_2/\rho_i$ 最小，不妨设 $R\ge1$。由最优性与 Carathéodory 定理，可选至多 $d+1$ 个达到最大值的点和权重 $\gamma_i>0$，$\sum_i\gamma_i=1$，使 $y_i=(x_i-c)/\rho_i$ 满足 $\sum_i\gamma_iy_i=0$。展开距离条件得 $\langle y_i,y_j\rangle\ge\frac{R^2-1}2(\rho_i/\rho_j+\rho_j/\rho_i)-1\ge R^2-2$。于是 $0=\|\sum_i\gamma_iy_i\|_2^2\ge R^2-2+2\sum_i\gamma_i^2\ge R^2-2+2/(d+1)$，即 $R\le E$。并且 $E<H_d$，因为 $\sqrt{4/3}<4/\pi$，而 $d\ge3$ 时 $E<\sqrt2<3/2\le H_d$。

**第二步，对偶流。** 记 $\lambda=H_d$，$\Theta$ 在单位球面上均匀分布，则 $x=d\,\mathbb E\,\Theta\langle\Theta,x\rangle$，且每个单位向量 $s$ 满足 $d\,\mathbb E|\langle s,\Theta\rangle|=\lambda$。假设 $c(\ell_2^d)=\lambda$。则对任意 $\delta>0$，有弦图与容许增益，其最优残差 $c_0\ge\lambda-\delta$。由线性对偶，有反对称的 $\varphi_{xy}\in\mathbb R^d$，只在边上非零，在每个顶点散度为零，$\sum\|\varphi_e\|_2=1$，$\sum\langle\varphi_e,g_e\rangle=c_0$，两个和都对无向边取。把 $g$ 换成最优残差，可设 $\|g_e\|_2\le\lambda$，三角缺陷不变。对每个 $\theta$，令标量势 $u_\theta(y)$ 为所有终止于 $y$ 的游走上 $\sum(\langle\theta,g\rangle-1)$ 的最大值。上一条的圈长估计说明只需考虑简单路，所以它对 $\theta$ 连续，残差 $r_\theta(x,y)=\langle\theta,g(x,y)\rangle+u_\theta(x)-u_\theta(y)$ 落在 $[-1,1]$ 内。散度为零给出 $c_0=\sum_e d\,\mathbb E\langle\varphi_e,\Theta\rangle r_\Theta(e)$。以下只看 $\varphi_e\ne0$ 的边。记 $s_e=\varphi_e/\|\varphi_e\|_2$ 与 $\Delta_e=d\,\mathbb E|\langle s_e,\Theta\rangle|(1-\operatorname{sgn}\langle s_e,\Theta\rangle\,r_\Theta(e))\ge0$，则 $\sum_e\|\varphi_e\|_2\Delta_e\le\delta$。

**第三步，同一扇面内方向一致。** 设 $y,w,w'$ 为三角形，$yw$ 与 $yw'$ 上的 $\varphi$ 都不为零，$s,s'$ 是由 $y$ 指向 $w,w'$ 的两条边的方向，$C=g(y,w)+g(w,w')-g(y,w')$。在 $\langle s,\theta\rangle>0>\langle s',\theta\rangle$ 处，$\langle\theta,C\rangle\ge r_\theta(y,w)-r_\theta(y,w')-1$。所以

$$
\Delta_{yw}+\Delta_{yw'}\ge d\,\mathbb E\min\{\langle s,\Theta\rangle^+,\langle -s',\Theta\rangle^+\}(1-\langle\Theta,C\rangle).
$$

右边对 $(s,s',C)$ 连续。当 $s\ne s'$ 时它为正，因为 $\langle s,\theta\rangle>0>\langle s',\theta\rangle$ 在球面上给出含 $s-s'$ 方向的非空开集，而由 $\|C\|_2\le1$，$1-\langle\theta,C\rangle$ 至多在一点为零，$d\ge2$ 时单点的测度为零。由紧性，对每个 $\omega\in(0,1]$ 有 $\varrho(\omega)>0$，使 $\|s-s'\|_2\ge\omega$ 时左边至少为 $\varrho(\omega)$。取完美消去序，把每条边从先消去的端点指向后消去的端点。每个顶点 $y$ 的后邻点成团，因此满足 $\Delta_e<\varrho/2$ 的出边方向两两相差不到 $\omega$，其余边的总质量至多为 $2\delta/\varrho$。给每个 $y$ 选一条这样的出边方向作 $s_y$，没有时任取。令 $F_y$ 为出边的 $\varphi$ 之和，散度为零说明它也是入边的 $\varphi$ 之和。所以 $\sum_y\sum\|\varphi_e\|_2(1-\langle s_e,s_y\rangle)$ 对出边与入边取值相同，都等于 $1-\sum_y\langle F_y,s_y\rangle$，至多为 $\omega^2/2+4\delta/\varrho$。取 $\delta\le\varrho\omega^2/8$，由 $1-\langle s,s'\rangle=\|s-s'\|_2^2/2$ 与柯西–施瓦茨不等式，$\sum_y\sum\|\varphi_e\|_2\|s_e-s_y\|_2$ 对出边与入边合计至多为 $3\omega$。

**第四步，有限个标签。** 取 $\varepsilon>0$ 使 $(1+\varepsilon)E<\lambda$，取单纯多胞形 $Q$，原点在其内部，使单位球 $B$ 满足 $B\subset Q\subset(1+\varepsilon)B$，顶点集为 $\mathcal N$。每个 $\varphi$ 在它所在的面锥内唯一写成 $\sum_{s\in\mathcal N}a_s(\varphi)s$，$a_s\ge0$。映射 $a$ 正齐次且 Lipschitz，$\sum_sa_s(\varphi)\le\|\varphi\|_2$。对每个 $y$，把入边与出边的 $a(\varphi_e)$ 分别求和，得到 $\nu_y^{\mathrm{in}}$ 与 $\nu_y^{\mathrm{out}}$。两者的加权标签和都是 $F_y$。记 $m_y^{\mathrm{in}},m_y^{\mathrm{out}}$ 为入边与出边的 $\|\varphi_e\|_2$ 之和，把每个 $a(\varphi_e)$ 与 $\|\varphi_e\|_2a(s_y)$ 比较，并由两侧的 $\varphi$ 之和相同得到 $\lvert m_y^{\mathrm{in}}-m_y^{\mathrm{out}}\rvert\le\sum\|\varphi_e\|_2\|s_e-s_y\|_2$（对 $y$ 的入边与出边求和），上一步便给出 $\sum_y\|\nu_y^{\mathrm{in}}-\nu_y^{\mathrm{out}}\|_1\le K\omega$，其中 $K$ 只依赖 $Q$。$\mathcal N$ 的极小零和子集只有有限个，每个子集上归一化的正系数唯一，记所有这些系数的最小值为 $\alpha>0$。

**第五步，成组的路径。** 按消去序处理顶点。已处理顶点的每个连通块的后邻点，恰为块中最后处理的顶点 $y$ 的后邻点，因而成团，穿过这一割的 $\varphi$ 总和为零。把标签质量看成沿边前进的质点，并把同一割上的质点分成若干组，每组的标签与权重构成一个极小零和子集。处理 $y$ 时，入标签与出标签的公共部分继续前进，差额部分消失或新生。一组中的质点若分流到不同出边，就把该组按比例拆开，总权重不变。含有消失质点的组解散，剩余质点与新生质点的标签和为零，可重新分组。每单位消失的质量至多解散总权重 $1/\alpha$ 的组，所以新生组的总权重 $B$ 至多为 $2K\omega/\alpha$。处理 $y$ 时，把已到 $y$ 或在 $y$ 新生的质点的位置记为 $y$，把其余质点的位置记为所在边的后端点。同一连通块的这些位置都落在由 $y$ 与它的后邻点组成的团中，所以同一组的质点在该组形成时的位置两两相同或相邻，解散时也是如此。处理一个连通分量的最后一个顶点时没有出边，余下各组全部解散。

**第六步，矛盾。** 设一组的标签为 $s$，权重为 $\alpha_s$，$\sum_s\alpha_s=1$，$\sum_s\alpha_ss=0$，标签 $s$ 的质点走了 $n_s$ 步，位移为 $x_s=\sum g$。由 [@thm-appe-chordal-exact-group-walk-factors]，弦图上长为 $\ell$ 的闭游走的增益和范数至多为 $\ell$。把两条路径的端点用边连成闭游走，得到 $\|x_s-x_t\|_2\le n_s+n_t+2(1+\lambda)$。对半径 $n_s+1+\lambda$ 用第一步，取得中心 $c$，这一组的配对值为

$$
\sum_s\alpha_s\langle s,x_s\rangle=\sum_s\alpha_s\langle s,x_s-c\rangle\le(1+\varepsilon)E\sum_s\alpha_s(n_s+1+\lambda).
$$

对所有组求和。各组的加权步数总和是全部标签质量，至多为 $1$。所以 $\lambda-\delta\le c_0\le(1+\varepsilon)E(1+(1+\lambda)B)$。先固定 $\varepsilon$ 与 $Q$，再令 $\omega\to0$，同时取足够小的 $\delta$，右边趋于 $(1+\varepsilon)E<\lambda$，矛盾。

第三步用到欧氏球面没有平直部分。在 $\ell_1^d$ 中，一个三角缺陷可以同时容纳相差两个坐标的符号方向，这一步不再成立，因此上述论证不适用于 $p=1$。

以上推导未形式化，不计入 Lean 验证。
:::

::: {.problem #prob-appe-lp-hull-lower-dimensional-projection-gap title="较低维数的投影间隙"}
对 $5\le d\le22$，取 [@rem-appe-lp-radius-projection-gap] 表中的 $P_d$。在 $1\le p<P_d$ 处，$\ell_p^d$ 的最优重构系数是否严格小于 $\lambda(\ell_p^d)$？对 $d=2,3,4$，间隙在 $p=2$ 附近成立，在 $p=1$ 处不成立，它在 $1<p<2$ 的哪些指数处成立？
:::
