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

在 $p=1$ 处，这种半径方法对 $5\le d\le22$ 都不可能给出间隙，即使改用精确的 Jung 常数 $J(\ell_1^d)$ 也是如此，见 [@rem-appe-lp-radius-insertion-projection-gap]；那里还从两侧定界了 $\ell_1^d$ 的最优重构系数。这不说明间隙在那里不成立。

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

::: {.remark #rem-appe-lp-radius-insertion-projection-gap title="直接在 $\ell_p^d$ 中插入：$p=1$ 处的障碍与 $\ell_1^d$ 重构常数的两侧界"}
[@rem-appe-euclidean-endpoint-projection-gap] 先在欧氏范数下插入顶点，再换回 $\ell_p$ 范数，重构一侧因此多出因子 $d^{1/p-1/2}$；[@rem-appe-lp-radius-projection-gap] 把同一个插入论证直接放在 $\ell_p^d$ 中进行，并用更强的投影常数下界给出阈值 $P_d$。本条备注先记下同一比较在两个便于逐段使用的下界下的结果，供下一条备注接续；再给出 $p=1$ 处半径方法的障碍，以及 $\ell_1^d$ 最优重构系数的两侧界。

**手工推导。** 设 $d\ge1$、$1\le p\le2$，令 $\rho_{d,p}=\bigl(2^{1-p}d/(d+1)\bigr)^{1/p}$，即 [@rem-appe-lp-radius-projection-gap] 中的 $J_{d,p}$，它小于 $1$。那里的上界论证给出每条有向边残差至多为

$$
Q_{d,p}=\frac{\rho_{d,p}}{1-\rho_{d,p}}
$$

的势。由 $C_{d,p}=4\rho_{d,p}$，当 $\rho_{d,p}<3/4$ 时 $Q_{d,p}<C_{d,p}$。

投影常数一侧有两个下界。一个是 [@rem-appe-euclidean-endpoint-projection-gap] 的 $\lambda(\ell_p^d)\ge H_d\,d^{1/2-1/p}$，它沿用那里的文献公式。另一个是[第四节](#sec-appe-lp-hull-fourth-moment)的插值，它对每个 $d>0$ 给出 $\lambda(\ell_p^d)\ge L_{d,p}=(A_d^{2-p}(d/K)^{p-1})^{1/p}$，其中 $K=3-2/d$。由 $\log\rho_{d,p}=\tfrac1p\log\tfrac{2d}{d+1}-\log2$，$Q_{d,p}$ 关于 $p$ 严格递减，而 $H_d\,d^{1/2-1/p}$ 关于 $p$ 递增。所以只要在某个 $p_0$ 处有 $Q_{d,p_0}<H_d\,d^{1/2-1/p_0}$，整个 $[p_0,2]$ 上就有 $Q_{d,p}<\lambda(\ell_p^d)$。$\log L_{d,p}$ 是 $1/p$ 的一次函数，也关于 $p$ 单调，所以用到 $L_{d,p}$ 的一段可以分成小区间逐段比较端点。

用 $200$ 位二进制精度的区间算术核对：对下表的每个 $d$ 和每个 $p\in[p_d',2]$，都有 $Q_{d,p}<\max(H_d\,d^{1/2-1/p},L_{d,p})\le\lambda(\ell_p^d)$。每个 $p_d'$ 都不小于 [@rem-appe-lp-radius-projection-gap] 的 $P_d$，所以这两个下界不改进那里的阈值；它们的用处在下一条备注。

| $d$ | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 |
|---|---|---|---|---|---|---|---|---|---|
| $p_d'$ | 1.963 | 1.919 | 1.883 | 1.854 | 1.829 | 1.808 | 1.790 | 1.774 | 1.759 |

| $d$ | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 |
|---|---|---|---|---|---|---|---|---|---|
| $p_d'$ | 1.746 | 1.734 | 1.724 | 1.714 | 1.704 | 1.691 | 1.669 | 1.634 | 1.617 |

对 $5\le d\le18$，只需在 $p_d'$ 一点比较 $Q_{d,p}$ 与 $H_d\,d^{1/2-1/p}$。对 $19\le d\le22$，从 $p_d'$ 起到 $1.70$ 以内的某一点为止用 $L_{d,p}$，其后用 $H_d\,d^{1/2-1/p}$。每个 $p_d'$ 减去 $0.001$ 之后，$Q_{d,p}$ 已不低于这两个下界中的任何一个，所以要再往左推进，需要别的估计。

**手工推导。** 凸包转移与逐点插入都只用到一条信息：直径为 $\delta$ 的点云能被半径 $\rho\delta$ 的球盖住。在 $p=1$ 处，无论常数 $\rho$ 怎样改进，这条信息都不够。取 $N$ 阶 Hadamard 矩阵，把第一列化为全 $1$ 后删去，$N$ 个行向量落在 $\mathbb R^{N-1}$ 中，补零后落在任何 $d\ge N-1$ 的 $\ell_p^d$ 中。任意两行恰在 $N/2$ 个坐标上不同，所以两两距离的 $p$ 次幂都等于 $\tfrac N2\,2^p$。每一列正负各半，而 $|1-c|^p+|1+c|^p\ge2$，所以任意一点到这 $N$ 个点的距离的 $p$ 次幂，平均值至少为 $N-1$。盖住这个点云的球，半径与直径之比因此至少为

$$
\rho_N=\Bigl(2^{1-p}\,\frac{N-1}{N}\Bigr)^{1/p}.
$$

于是凸包转移给出的界不低于 $4\rho_N$，逐点插入给出的界不低于 $\rho_N/(1-\rho_N)$。$p=1$ 时取 $N=4,8,16$，并用 $A_d$ 关于 $d$ 不减：

| $d$ | $N$ | $4\rho_N$ | $\rho_N/(1-\rho_N)$ | $\lambda(\ell_1^d)=A_d$ 的上界 |
|---|---|---|---|---|
| $5,6$ | $4$ | $3$ | $3$ | $A_6=15/8$ |
| $7$ 至 $14$ | $8$ | $7/2$ | $7$ | $A_{14}=3003/1024$ |
| $15$ 至 $22$ | $16$ | $15/4$ | $15$ | $A_{22}=969969/262144$ |

每一行里两种方法的界都大于 $\lambda(\ell_1^d)$。由 $\lambda(\ell_p^d)\le d^{1-1/p}A_d$ 和连续性，$p=1$ 右侧的一小段上也是如此。余下的参数因此需要一种不止于给单个点云找中心的重构估计。

**手工推导。** $p=1$ 处，间隙本身也可能不存在，因为重构常数可以从两侧直接定界。记 $\kappa_d$ 为满足下述条件的 $C$ 的下确界：每张有限弦图上、每个取值于 $\ell_1^d$ 的容许增益，都有每条有向边残差至多为 $C$ 的势。它就是 [@rem-appe-l1-low-dimensional-no-gap] 中的 $c(\ell_1^d)$。

先看上界。经符号嵌入 $i_d$，$\ell_1^d$ 值的容许增益成为 $\ell_\infty(\Sigma_d)$ 值的增益，它的每个坐标都是三角缺陷至多为 $1$ 的实值增益。[@rem-appe-euclidean-endpoint-projection-gap] 的插入论证在一维给出 $R_1=1$，所以每个坐标各有一个残差至多为 $1$ 的势，合起来是 $u_\infty:V\to\ell_\infty(\Sigma_d)$。取 $u=T\circ u_\infty$，其中 $T$ 是 E.8.1.15.3 中满足 $Ti_d=\operatorname{id}$ 与 $\|Tf\|_1\le A_d\|f\|_\infty$ 的平均算子。于是 $R_u(x,y)=T\bigl(i_dg(x,y)+u_\infty(x)-u_\infty(y)\bigr)$，范数至多为 $A_d$，即 $\kappa_d\le A_d=\lambda(\ell_1^d)$。

再看下界。设 $E$ 为实赋范空间，$k\ge2$。取 $c_0,\dots,c_{k-1}\in E$ 满足 $\sum_ac_a=0$ 且两两距离至多为 $1$，取 $\varphi_0,\dots,\varphi_{k-1}\in E^*$ 满足 $\|\varphi_a\|\le1$ 且 $\sum_a\varphi_a=0$，下标按模 $k$ 读。在 $P_n^k$ 上照 [@thm-appe-chordal-banach-limit-two] 的证明取增益：对 $i<j$，$j-i=k$ 时 $g(i,j)=2c_j$，$j-i<k$ 时 $g(i,j)=-\sum_{i<a<j}c_a$。那里的缺陷算式只用到 $\sum_ac_a=0$，所以升序三角形的缺陷仍是 $c_j$ 或 $c_j-c_\ell$；由 $\|c_j\|\le\tfrac1k\sum_b\|c_j-c_b\|$，两者的范数都至多为 $1$。对任意势，记最大的边残差范数为 $M$。当 $k\le v<n$ 时，长边残差减去 $k$ 条相邻边残差之和等于 $2c_v$。把 $\varphi_v$ 作用上去并对 $v$ 求和：完整窗口上 $\sum\varphi=0$，两端各剩 $k-1$ 个截断窗口，含 $m$ 个泛函的窗口范数至多为 $\min(m,k-m)$。当 $k$ 整除 $n$ 时得到

$$
2\,\frac{n-k}{k}\sum_{a}\varphi_a(c_a)\le\Bigl(n-k+\frac{k^2}{2}\Bigr)M .
$$

现在取上面的 $N$ 阶 Hadamard 行向量 $h_a$，令 $k=N$、$c_a=h_a/N$、$\varphi_a=h_a$。两两 $\ell_1$ 距离都是 $1$，每列之和为零，$\varphi_a$ 的 $\ell_\infty$ 范数为 $1$，且 $\varphi_a(c_a)=(N-1)/N$。令 $n\to\infty$，对 $d\ge N-1$ 得 $\kappa_d\ge2(N-1)/N$。$N=12$ 与 $N=20$ 时取 Paley 矩阵：$q=N-1$ 是模 $4$ 余 $3$ 的素数，$\chi$ 是模 $q$ 的 Legendre 符号，矩阵首行全为 $1$，首列其余各项为 $-1$，余下的 $q\times q$ 块对角线为 $1$、$(i,j)$ 项为 $\chi(j-i)$；$q=11,19$ 时各行两两正交可以直接验算。同一构造在 $N=4$、$n=104$ 时的下界 $75/53$ 已由 Lean 验证，见 [@thm-appe-chordal-exact-l1-path104]。

| $d$ | $N$ | $\kappa_d$ 的下界 | $\kappa_d$ 的上界 $A_d$ |
|---|---|---|---|
| $3,4$ | $4$ | $3/2$ | $A_3=A_4=3/2$ |
| $5,6$ | $4$ | $3/2$ | $A_5=A_6=15/8$ |
| $7$ 至 $10$ | $8$ | $7/4$ | $A_7=35/16$ 至 $A_{10}=315/128$ |
| $11$ 至 $14$ | $12$ | $11/6$ | $A_{11}=693/256$ 至 $A_{14}=3003/1024$ |
| $15$ 至 $18$ | $16$ | $15/8$ | $A_{15}=6435/2048$ 至 $A_{18}=109395/32768$ |
| $19$ 至 $22$ | $20$ | $19/10$ | $A_{19}=230945/65536$ 至 $A_{22}=969969/262144$ |

所以 $\kappa_3=\kappa_4=3/2=\lambda(\ell_1^d)$：这两个维数在 $p=1$ 处没有严格间隙。[@rem-appe-l1-low-dimensional-no-gap] 用加倍半径定理得到同一结论，并覆盖 $d=1,2$。对 $5\le d\le22$，$\kappa_d$ 落在表中的区间里；$d=5,6$ 的下界在本条备注末尾改进为 $35/23$ 与 $23/15$。$p=1$ 处的间隙是否存在，等价于 $\kappa_d<A_d$ 是否成立；$d=5$ 时成立，见 [@rem-appe-l1-five-dimensional-gap]；$d\ge7$ 为奇数时也成立，见 [@rem-appe-l1-odd-dimensional-gap]。

这个路径构造能给出的下界止于 Jung 常数的两倍。记 $J(E)$ 为 $E$ 中直径至多为 $1$ 的点云所需半径的上确界。一方面，对任意 $c\in E$，由 $\sum_a\varphi_a=0$ 得 $\sum_a\varphi_a(c_a)=\sum_a\varphi_a(c_a-c)\le k\max_a\|c_a-c\|$。让 $c$ 取遍 $E$，右端的下确界是 $k$ 乘以点云 $\{c_a\}$ 的半径，故 $\tfrac2k\sum_a\varphi_a(c_a)\le2J(E)$。另一方面，在 $\ell_1^d$ 中任取直径至多为 $1$、半径为 $R>0$ 的有限点云。[E.8.1.19.1](appendix-e-s08-s01-s19-l1-jung-exact-and-cube-gap.md#sec-appe-l1-jung-exact-cube-gap) 的接触证书给出仿射无关的符号向量 $s_i$、接触点 $y_i$ 与正权重 $\alpha_i$，满足 $\sum_i\alpha_i=1$、$\sum_i\alpha_is_i=0$ 及 $s_i\cdot y_i=R$。权重是有理系数线性方程组的唯一解，因而是有理数。设 $k$ 为它们的公分母，把标签 $i$ 重复 $k\alpha_i$ 次，对每个副本令 $\varphi_a=s_i$、$c_a=y_i-\sum_j\alpha_jy_j$。两组条件都满足，且 $\tfrac1k\sum_a\varphi_a(c_a)=\sum_i\alpha_is_i\cdot y_i=R$。于是

$$
\kappa_d\ge2J(\ell_1^d),
$$

而无论怎样选取 $c_a$ 与 $\varphi_a$，路径构造都不能给出更多。

表中的下界离这个极限多远，取决于 $J(\ell_1^d)$。E.8.1.19.1 的一般上界 $J(\ell_1^d)\le d/(d+1)$ 表明，$d=N-1$ 的各行，即 $d=3,7,11,15,19$，已到极限。$d=8,9$ 时 $J(\ell_1^d)=7/8$，见 [@thm-appe-l1-jung-bounded-eight] 与 [@thm-appe-l1-jung-bounded-nine]，极限仍是 $7/4$。$d=4,5,6$ 时 $J(\ell_1^d)=3/4$，极限是 $3/2$，论证如下。

设 $d\le6$，而某个直径至多为 $1$ 的有限点云半径 $R>3/4$。由 E.8.1.19.1，每个权重至多为 $1-R<1/4$，每个坐标的两个符号组权重各为 $1/2$，故各含至少三枚标签，$n\ge6$；同时 $n\le d+1$。$d=4$ 时这已矛盾。$d=5$ 时 $n=6$，每个坐标都把标签三三均分。$d=6$ 时或者同样，或者 $n=7$ 且每个坐标把标签分成三与四。对任一这样的符号型，若向量 $w_{ab}\in\mathbb R^d$ 满足 $w_{ab}=-w_{ba}$ 与 $\sum_bw_{ab}=\alpha_as_a$，则

$$
R=\sum_a\alpha_as_a\cdot y_a=\sum_{a<b}w_{ab}\cdot(y_a-y_b)\le\sum_{a<b}\|w_{ab}\|_\infty ,
$$

因为 $\|y_a-y_b\|_1\le1$。按标签置换归并，权重唯一且都小于 $1/4$ 的符号型在 $d=5$ 有 $2$ 类，在 $d=6$ 有六标签的 $5$ 类与七标签的 $9$ 类。每一类都有一组有理向量，使右端在 $d=5$ 为 $13/18$，在 $d=6$ 的六标签型为 $13/18$ 或 $3/4$，在七标签型至多为 $31/42$。这与 $R>3/4$ 矛盾，而四阶 Hadamard 点云补零后半径为 $3/4$。闭球的有限交性质和紧性把结论推广到有界点云。[复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/32ec6d11f9a42d7c59ecec256c9c19b7063da476/experiments/quantum-geometry/replay/l1-jung-five-six-certificate.py)枚举这些符号型，并用有理数核验每一组向量；在实验仓库根目录运行：

    python3 experiments/quantum-geometry/replay/l1-jung-five-six-certificate.py

$d=10$ 时 $J(\ell_1^{10})=7/8$（计算机辅助的证明，见 [E.8.1.19.5](appendix-e-s08-s01-s19-l1-jung-exact-and-cube-gap.md#e81195-十维的开放问题)），极限同样是 $7/4$。$12,16,20$ 阶 Hadamard 矩阵都存在，所以由 [E.8.1.19.6](appendix-e-s08-s01-s19-l1-jung-exact-and-cube-gap.md#sec-appe-l1-jung-twelve-thirteen)，$J(\ell_1^d)$ 在 $d=12,13$ 时为 $11/12$，在 $d=16,17$ 时为 $15/16$，在 $d=20,21$ 时为 $19/20$，极限依次是 $11/6$、$15/8$、$19/10$。所以在 $3\le d\le13$、$15\le d\le17$ 与 $19\le d\le21$，表中的下界就是路径构造所能给出的全部。要在 $d=5,6$ 把 $\kappa_d$ 的下界抬过 $3/2$，须换用别的弦图或增益。

**手工推导。** 让几条链以不同的速度前进，就能做到这一点。取点 $x_0,\dots,x_{m-1}\in\ell_1^d$、正整数 $r_a$ 与向量 $F_a\in\mathbb R^d$，满足 $\|x_a-x_b\|_1\le r_a+r_b$ 与 $\sum_aF_a=0$，并令 $u_{ab}=(x_b-x_a)/(r_a+r_b)$，于是 $\|u_{ab}\|_1\le1$。弦图分三步造出。先取 $m$ 个两两相连的起点，第 $a$ 个起点是第 $a$ 条链最初的末端。再重复 $T$ 个周期，每个周期按同一个次序走若干步，其中第 $a$ 条链恰好走 $r_a$ 步；第 $a$ 条链走一步，就是添一个新顶点 $w$，把它与当前全部 $m$ 个末端相连，再让 $w$ 取代这条链原来的末端。最后添一个终点 $z$，与 $m$ 个末端相连。当前的 $m$ 个末端始终两两相连，所以每个顶点的较早邻点组成团，添加顶点的次序是完美消去序。

增益这样取。起点之间取一组反对称的初值 $C^0_{ab}$。第 $a$ 条链走一步时，旧末端到 $w$ 的增益为 $0$，$w$ 到第 $b$ 条链末端的增益等于旧末端到它的增益加 $u_{ab}$。记第 $a$ 条链最后的末端为 $t_a$，终点处取 $g(t_a,z)=-Tx_a$。第 $a$ 条或第 $b$ 条链每走一步，这两条链末端之间的增益都增加 $u_{ab}$，一个周期合计增加 $x_b-x_a$。三角形的缺陷因此只有三种：含新顶点与它所在链旧末端的，缺陷为 $\pm u_{ab}$；含终点的，缺陷为 $\pm C^0_{ab}$；其余的，缺陷是三条链末端之间增益的循环和。每个周期的增量 $x_b-x_a$ 循环和为零，所以循环和逐周期重复。于是只需检查各 $\|C^0_{ab}\|_1\le1$，以及初值与第一个周期每一步之后循环和的范数不超过 $1$。

下界来自一个闭合的流。给每条有向边 $e=(x\to y)$ 配一个向量 $\varphi_e\in\mathbb R^d$，使每个顶点处流入之和等于流出之和。对任意势 $u$ 有 $\sum_e\langle\varphi_e,u(x)-u(y)\rangle=0$，所以

$$
\sum_e\langle\varphi_e,g(x,y)\rangle=\sum_e\langle\varphi_e,R_u(x,y)\rangle\le\Bigl(\sum_e\|\varphi_e\|_\infty\Bigr)\max_e\|R_u(x,y)\|_1 .
$$

记左端为 $N$，右端括号里的和为 $M$，则 $\kappa_d\ge N/M$。现在从第 $0$ 个起点到其余每个起点的边上放 $F_a$，第 $a$ 条链的每条边上放 $F_a$，$t_a$ 到 $z$ 的边上放 $F_a$；由 $\sum_aF_a=0$，这是闭合的流。链上的增益为零，故

$$
\begin{aligned}
N&=-T\sum_a\langle F_a,x_a\rangle+\sum_{a\ge1}\langle F_a,C^0_{0a}\rangle,\\
M&=T\sum_ar_a\|F_a\|_\infty+\sum_{a\ge1}\|F_a\|_\infty+\sum_a\|F_a\|_\infty .
\end{aligned}
$$

$d=5$ 时取六条链，$C^0=0$，每个周期十三步，次序为 $1,0,2,3,4,5,1,0,2,3,4,5,1$，其余数据如下。

| $a$ | $x_a$ | $r_a$ | $F_a$ |
|---|---|---|---|
| $0$ | $(0,0,0,0,0)$ | $2$ | $2(1,-1,1,-1,1)$ |
| $1$ | $(2,-1,1,0,1)$ | $3$ | $3(-1,1,-1,-1,-1)$ |
| $2$ | $(0,-1,1,-2,0)$ | $2$ | $(1,1,-1,1,1)$ |
| $3$ | $(0,0,1,-2,1)$ | $2$ | $(1,-1,-1,1,-1)$ |
| $4$ | $(0,-1,0,-2,1)$ | $2$ | $(1,1,1,1,-1)$ |
| $5$ | $(2,0,0,-2,0)$ | $2$ | $2(-1,-1,1,1,1)$ |

两两相交的条件与 $\sum_aF_a=0$ 可以直接验算，$-\sum_a\langle F_a,x_a\rangle=35$，$\sum_ar_a\|F_a\|_\infty=23$。第一个周期里循环和的范数都不超过 $1$，所以这是容许增益，并且 $N=35T$、$M=23T+18$，即 $\kappa_5\ge35T/(23T+18)$。$T=55$ 时这张图有 $722$ 个顶点，比值为 $1925/1283>3/2$；令 $T\to\infty$ 得

$$
\kappa_5\ge\frac{35}{23}.
$$

$d=6$ 时取七条链，$r=(3,4,5,4,4,4,3)$，每个周期二十七步，初值 $C^0$ 的各分量是 $1/24$ 的整数倍，得到 $N=115T+1$、$M=75T+35$；$T=22$ 时比值为 $2531/1685>3/2$，令 $T\to\infty$ 得 $\kappa_6\ge23/15$。这一组的点、流、次序与初值写在复算程序里。[证明](https://github.com/the-omega-institute/trureturing-experiments/blob/33cfb81fc8cb23c3e4560a0fbeeb2789fc537398/experiments/quantum-geometry/replay/chordal-strand-lower-bound.md)写出各类三角形的算式；[复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/33cfb81fc8cb23c3e4560a0fbeeb2789fc537398/experiments/quantum-geometry/replay/chordal-strand-lower-bound-certificate.py)用有理数逐个建图，直接从邻接关系枚举全部三角形并检查流，在实验仓库根目录运行：

    python3 experiments/quantum-geometry/replay/chordal-strand-lower-bound-certificate.py

半径相等、各链同速时，这个构造退回上面的路径幂。$\kappa_5$ 严格小于 $15/8$，见 [@rem-appe-l1-five-dimensional-gap]。$\kappa_6$ 的上界仍是 $15/8$，$\kappa_6<15/8$ 是否成立尚未确定；不同速度的链在 $d=6$ 时给不出大于 $23/15$ 的下界，见 [@rem-appe-l1-six-dimensional-strands]。

**手工推导。** $d=5$ 时，这个上界在任何一张有限弦图上都取不到：对每张有限弦图 $G$，存在 $C_G<15/8$，使 $G$ 上每个取值于 $\ell_1^5$ 的容许增益都有每条有向边残差至多为 $C_G$ 的势。这一步只处理固定的图，对所有图一致的界见 [@rem-appe-l1-five-dimensional-gap]。

固定 $G$，对容许增益 $g$ 记 $\kappa(g)=\min_u\max\|R_u(x,y)\|_1$，最大值取遍有向边。把 $g$ 换成它在最优势下的残差，$\kappa$ 与三角缺陷都不变，而各边的范数至多为 $15/8$。这样的增益组成有界闭集，$\kappa$ 连续，所以有容许增益 $g^*$ 使 $\kappa$ 最大，只需证 $\kappa(g^*)<15/8$。$\kappa(g^*)$ 是 $g^*$ 到势的差分所成子空间的距离，范数取各边 $\ell_1$ 范数的最大值。由有限维的 Hahn–Banach 定理，有一组 $\varphi(x,y)\in\mathbb R^5$，满足 $\varphi(y,x)=-\varphi(x,y)$，在每个顶点 $x$ 处 $\sum_y\varphi(x,y)=0$，$\sum\|\varphi(x,y)\|_\infty=1$，并且 $\sum\langle\varphi(x,y),g^*(x,y)\rangle=\kappa(g^*)$；两个和都对每条边取一个方向。顶点处的条件使后一个和在 $g^*$ 换成任何势的残差 $R_u$ 时不变。取上界论证中的 $u=T\circ u_\infty$，记 $r_\varepsilon(x,y)$ 为 $i_5g^*(x,y)+u_\infty(x)-u_\infty(y)$ 在 $\varepsilon$ 处的值，它落在 $[-1,1]$ 中。于是

$$
\langle\varphi(x,y),R_u(x,y)\rangle=\mathbb E\bigl[Z_{\varphi(x,y)}(\varepsilon)\,r_\varepsilon(x,y)\bigr]\le M_5(\varphi(x,y))\le\tfrac{15}{8}\|\varphi(x,y)\|_\infty .
$$

设 $\kappa(g^*)=15/8$，则每条 $\varphi(x,y)\ne0$ 的边上两处都取等号。$M_5$ 对每个坐标是凸的偶函数，因而随各坐标的绝对值不减；四个坐标为 $\pm1$、一个为 $t$ 时它等于 $(24+6|t|)/16$。所以第二处等号迫使 $\varphi(x,y)=m\,s$，其中 $m>0$、$s\in\Sigma_5$。这时 $Z_s$ 只取奇数值，第一处等号迫使 $r_\varepsilon(x,y)=\operatorname{sgn}Z_s(\varepsilon)$ 对每个 $\varepsilon$ 成立。

取一个完美消去序，其中每个顶点的后继邻点两两相邻，设 $v$ 是其中第一个带有非零 $\varphi$ 的顶点。这些边的另一端也带有非零的 $\varphi$，所以都在 $v$ 之后，记为 $x_1,\dots,x_k$，它们两两相邻。记 $\varphi(x_j,v)=m_js_j$，则 $\sum_jm_js_j=0$。对 $j\ne l$，设 $D$ 为 $g^*$ 沿三角形 $(x_j,x_l,v)$ 的循环和，$\|D\|_1\le1$。三条边上的 $r_\varepsilon$ 之和等于 $Z_D(\varepsilon)$，所以

$$
r_\varepsilon(x_j,x_l)=Z_D(\varepsilon)+\operatorname{sgn}Z_{s_j}(\varepsilon)-\operatorname{sgn}Z_{s_l}(\varepsilon)\in[-1,1].
$$

在 $Z_{s_j}(\varepsilon)>0>Z_{s_l}(\varepsilon)$ 的那些 $\varepsilon$ 上，这迫使 $Z_D(\varepsilon)=-1$，于是 $D\ne0$，且这些 $\varepsilon$ 在 $D$ 的每个非零坐标上都相同。但若 $s_j$ 与 $s_l$ 在 $h\ge3$ 个坐标上不同，这些 $\varepsilon$ 没有一个公共的坐标。不妨设 $s_j=\mathbf 1$，条件就是相异坐标上的符号和大于其余坐标上符号和的绝对值。相异坐标全取 $1$ 时，其余坐标可以任取；把一个相异坐标改为 $-1$ 后和为 $h-2$，其余坐标取成和为 $0$（$h=3$）或任取（$h=4$），条件仍然成立；$h=5$ 时没有其余坐标。所以 $s_j$ 与 $s_l$ 至多在两个坐标上不同，$\langle s_j,s_l\rangle\ge1$，从而 $\|\sum_jm_js_j\|_2^2\ge(\sum_jm_j)^2>0$，矛盾。

这个论证不给出与图无关的间隙，也不给出 $C_G$ 的显式值。[@rem-appe-l1-five-dimensional-gap] 把这里的取等条件改成定量估计，对任意长的弦图得到一致的间隙；$d=6$ 时是否有一致的间隙尚未确定，见 [@rem-appe-l1-six-dimensional-strands]。[证明全文](https://github.com/the-omega-institute/trureturing-experiments/blob/c75b68809e29e598d807f6d54c896f0895689e20/experiments/quantum-geometry/replay/l1-five-bound-not-attained.md)还给出同一三角形中进入同一顶点的两条边在方向相差 $h$ 个坐标时亏量之和的最优下界 $(0,0,0,\tfrac14,\tfrac14,\tfrac58)$；[复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/c75b68809e29e598d807f6d54c896f0895689e20/experiments/quantum-geometry/replay/l1-five-bound-not-attained-check.py)用有理数核对全部 $32\times32$ 对符号向量，在实验仓库根目录运行：

    python3 experiments/quantum-geometry/replay/l1-five-bound-not-attained-check.py
:::

::: {.remark #rem-appe-lp-sign-average-projection-gap title="符号平均的最优常数：$p$ 靠近 $1$ 时的投影常数与间隙"}
前一条备注的投影常数下界在 $p$ 靠近 $1$ 时偏弱，因为 $L_{d,p}$ 只是 $\ell_1$ 估计与四阶矩估计的插值。迹估计本身允许取最优常数。记 $\Lambda_{d,p}$ 在偶数 $d$ 时为 $A_d$，在奇数 $d$ 时为 $A_{d-1}(d/(d-1))^{1/p}$。前者在 $\mathbf 1$ 处取等号，后者在去掉一个坐标的 $\mathbf 1$ 处取等号。

**手工推导。** 记 $r(s)=\Gamma(\tfrac{s+1}2)/(\sqrt\pi\,\Gamma(\tfrac s2+1))$、$g(s)=s\,r(s)$。由 $|y|=\tfrac2\pi\int_0^\infty(1-\cos ty)t^{-2}dt$，有 $M_d(x)=\tfrac2\pi\int_0^\infty(1-\prod_i\cos tx_i)t^{-2}dt$。对支撑上和为 $1$ 的正权重 $w_i$，加权算术—几何平均给出 $\prod_i|\cos tx_i|\le\sum_iw_i|\cos tx_i|^{1/w_i}$，故

$$
M_d(x)\ge\sum_iw_i|x_i|\,g(1/w_i).
$$

这里 $g(s)=\tfrac2\pi\int_0^\infty(1-|\cos v|^s)v^{-2}dv$。用 $\sum_{k\in\mathbb Z}(v+k\pi)^{-2}=\sin^{-2}v$ 把积分折到 $[0,\pi/2]$，再分部积分，得 $g(s)=\tfrac{2s}\pi\int_0^{\pi/2}\cos^sv\,dv$，即上面的 Gamma 形式。偶数 $d$ 时 $g(d)=A_d$。

设 $\|x\|_p=1$，取 $w_i=u_i=|x_i|^p$，令 $\Phi(u)=u^{1+1/p}g(1/u)$、$\mu=\Lambda_{d,p}d^{-1/p}$、$U=\mu^p$。若某个 $|x_i|\ge\mu$，由条件期望得 $M_d(x)\ge|x_i|\ge\mu$。否则所有 $u_i<U$。偶数 $d$ 时，若 $\Phi$ 在 $1/d$ 处的切线 $\ell$ 满足 $\ell(0)<0$，且在 $(0,U]$ 上位于 $\Phi$ 之下，则 $M_d(x)\ge\sum_i\ell(u_i)=d\,\Phi(1/d)=\mu$。奇数 $d$ 时，把上式与 $M_d(x)\ge(A_d/d)\|x\|_1$ 以权 $\theta$ 和 $1-\theta$ 组合。取 $\theta$ 使 $H(s)=s^{1-1/p}(\theta r(s)+(1-\theta)A_d/d)$ 在 $s=d-1$ 处导数为零；若 $H\ge\mu$ 在 $[1/U,\infty)$ 上成立，则每个坐标贡献至少 $\mu u_i$。这些一维不等式在下表的 $p_1(d)$ 处用 $160$ 位区间算术核验：$\Phi$ 递增而 $r$ 递减，切点附近的凸性用 digamma 与 trigamma 之差的单调性逐段估计。$\log\|x\|_{1/t}$ 关于 $t$ 凸，目标常数的对数关于 $t$ 线性，$p=1$ 时目标不等式就是 $M_d(x)\ge(A_d/d)\|x\|_1$。因此对 $1\le p\le p_1(d)$ 都有 $\Lambda_{d,p}\|x\|_p\le d^{1/p}M_d(x)$，迹估计给出 $\lambda(\ell_p^d)\ge\Lambda_{d,p}$。偶数 $d$ 时这就是 $\lambda(\ell_p^d)\ge\lambda(\ell_1^d)$。

| $d$ | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 |
|---|---|---|---|---|---|---|---|---|---|
| $p_1(d)$ | 1.338 | 1.628 | 1.471 | 1.669 | 1.535 | 1.698 | 1.578 | 1.718 | 1.610 |

| $d$ | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 |
|---|---|---|---|---|---|---|---|---|---|
| $p_1(d)$ | 1.735 | 1.635 | 1.747 | 1.655 | 1.758 | 1.671 | 1.767 | 1.685 | 1.775 |

$\log C_{d,p}-\log\Lambda_{d,p}$ 是 $1/p$ 的一次函数，且系数为正。所以 $C_{d,p}<\Lambda_{d,p}$ 当且仅当 $p>p^C_d$，其中偶数 $d$ 时 $p^C_d=\log\frac{2d}{d+1}/\log\frac{A_d}2$，奇数 $d$ 时 $p^C_d=\log\frac{2(d-1)}{d+1}/\log\frac{A_{d-1}}2$。对 $d=16,18,20,21,22$，有 $p^C_d\approx1.40019$、$1.24731$、$1.13757$、$1.05544$、$1.05441$，且 $p_1(d)\ge p'_d$。连同前一条备注，对全部 $p^C_d<p\le2$，都有严格低于 $\lambda(\ell_p^d)$ 的重构界。对 $d=15,17,19$，凸包界在 $(p^C_d,p_1(d)]$ 上严格低于 $\lambda(\ell_p^d)$，其中 $p^C_d\approx1.46210$、$1.27366$、$1.14720$。对 $d=12,13,14$，直接插入界在 $[1.6187,1.718]$、$[1.5784,1.610]$、$[1.5615,1.735]$ 上严格低于 $\lambda(\ell_p^d)$。这些区间与 [@rem-appe-lp-radius-projection-gap] 的 $[P_d,2]$ 之间，只在 $d=13$ 处还有空隙 $(1.610,1.638)$，由 [@rem-appe-lp-certificate-interpolation-gap] 补上。验证在表中的 $p_1(d)$ 处通过，在 $p_1(d)+0.001$ 处不再通过：区间检验在 $u$ 接近 $U$ 处失败（$d=5$ 时在 $u\approx1/3$ 处），而 $U$ 在 $0.41$ 与 $0.47$ 之间，即一个坐标占去四成以上的 $\ell_p$ 质量。这是这一可分离估计的界限，不是关于 $\lambda(\ell_p^d)$ 的结论。完整证明见[说明](https://github.com/the-omega-institute/trureturing-experiments/blob/5d8c13cdd9a047837a0dc5022912f02a5fde9d2c/experiments/quantum-geometry/lp-sign-projection-gap.md)。[复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/5d8c13cdd9a047837a0dc5022912f02a5fde9d2c/experiments/quantum-geometry/replay/lp-sign-projection-gap-certificate.py)逐项核验上述区间；在实验仓库根目录运行：

    python3 experiments/quantum-geometry/replay/lp-sign-projection-gap-certificate.py
:::

::: {.remark #rem-appe-lp-certificate-interpolation-gap title="把两个下界接起来：十三维的空隙与更低维的阈值"}
在 $d=13$、$1.610<p<1.638$ 处，[@rem-appe-lp-radius-projection-gap] 与 [@rem-appe-lp-sign-average-projection-gap] 已核对的下界各自都够不到，但不必把符号平均的最优常数推过 $p_1(13)$。重构界比 $\Lambda_{13,p}$ 小百分之二以上，所以只要从 $p_1(13)$ 处的最优估计出发，向 $p=2$ 处一个较弱的估计插值，就已足够。沿用前面的记号：$Q_{d,p}=\rho_{d,p}/(1-\rho_{d,p})$ 是直接插入界，$\Lambda_{d,p}$ 是符号平均的最优常数，$p_1(d)$ 见 [@rem-appe-lp-sign-average-projection-gap] 的表。

**插值（`手工推导`）。** 设 $1\le p_0\le p_1(d)$，$p_0\le p\le2$，令 $a=\frac{1/p_0-1/p}{1/p_0-1/2}\in[0,1]$，则 $\frac1p=\frac{1-a}{p_0}+\frac a2$，且 $\|x\|_p\le\|x\|_{p_0}^{1-a}\|x\|_2^a$。[@rem-appe-lp-sign-average-projection-gap] 给出 $M_d(x)\ge\Lambda_{d,p_0}d^{-1/p_0}\|x\|_{p_0}$。若另有常数 $b>0$ 使 $M_d(x)\ge b\,\|x\|_2$ 对所有 $x$ 成立，把两式分别取 $1-a$ 与 $a$ 次幂相乘，得 $d^{1/p}M_d(x)\ge\Lambda_{d,p_0}^{1-a}(b\sqrt d)^a\|x\|_p$，迹估计便给出

$$
\lambda(\ell_p^d)\ge\Lambda_{d,p_0}^{1-a}\,(b\sqrt d)^{a}
\qquad(p_0\le p\le2).
$$

[第四节](#sec-appe-lp-hull-fourth-moment)的四阶矩估计允许取 $b=(3-2/d)^{-1/2}$，Szarek 的不等式允许取 $b=1/\sqrt2$（文献结果，未在本书形式化，出处见 [@rem-appe-lp-radius-projection-gap]）。$p_0>1$ 时，$p_0$ 处的估计来自符号平均备注在 $p_1(d)$ 处的区间算术核验，下面 $10\le d\le14$ 的结论都以它为前提。

**只需比较端点（`手工推导`）。** 令 $t=1/p$。上式右端的对数是 $t$ 的仿射函数。$\log\rho_{d,p}=t\log\frac{2d}{d+1}-\log2$ 也是仿射函数，而 $y\mapsto y-\log(1-e^y)$ 在 $y<0$ 时是凸函数，所以 $\log Q_{d,p}$ 是 $t$ 的凸函数。于是 $Q_{d,p}$ 若在一段参数的两端都严格小于右端，就在整段上严格小于右端。

**十三维（`手工推导`）。** 取 $p_0=1.610$。在这一端 $a=0$，$Q_{13,p_0}<2.766$，而 $\Lambda_{13,p_0}>2.844$。取 $b=(3-2/13)^{-1/2}$，在 $p=1.638$ 处右端大于 $2.77$，而 $Q_{13,p}<2.70$。所以间隙对 $1.610\le p\le1.638$ 成立，这里没有用到 Szarek 的不等式。连同 [@rem-appe-lp-sign-average-projection-gap] 的 $[1.5784,1.610]$ 与 [@rem-appe-lp-radius-projection-gap] 的 $[1.638,2]$，$d=13$ 时间隙对全部 $1.5784\le p\le2$ 成立。

**十、十二与十四维（`手工推导`）。** 取 $p_0=p_1(d)$、$b=1/\sqrt2$。在 $p=2$ 处右端是 $\sqrt{d/2}\ge\sqrt5$，而 $Q_{d,2}=R_d$，即 $R_{10}<2.07$、$R_{12}<2.12$、$R_{14}<2.16$，都更小。在 $p\le p_1(d)$ 处，偶数 $d$ 的 $\Lambda_{d,p}=A_d$ 与 $p$ 无关，而 $Q_{d,p}$ 关于 $p$ 严格递减，解 $Q_{d,p}=A_d$ 得

$$
p^Q_d=\frac{\log\frac{2d}{d+1}}{\log\frac{2A_d}{1+A_d}},
\qquad p^Q_{10}\approx1.69768,\quad p^Q_{12}\approx1.61868,\quad p^Q_{14}\approx1.56141 .
$$

三者都小于各自的 $p_1(d)$，其中 $p_1(10)=1.698$。所以对 $d=10,12,14$，间隙对全部 $p^Q_d<p\le2$ 成立。$d=12,14$ 时这重新得到前面已知的范围；$d=10$ 时它把 $P_{10}=1.726$ 推进到 $p^Q_{10}$（不含）。

**五至九维与十一维。** 这里再混入球面均匀分布 $\Theta$，并用它的精确矩（`手工推导`）。设 $1<p\le2$，$1/q=1-1/p$。由 Jensen 不等式，

$$
\mathbb E\|\Theta\|_q\le N_{d,q}=\bigl(d\,\mathbb E|\Theta_1|^q\bigr)^{1/q}
=\left(\frac{d\,\Gamma(\frac d2)\,\Gamma(\frac{q+1}2)}{\sqrt\pi\,\Gamma(\frac{d+q}2)}\right)^{1/q}.
$$

以概率 $a$ 取 $\xi=\Theta/N_{d,q}$，以概率 $1-a$ 取 $\xi=d^{-1/q}\varepsilon$，则 $\mathbb E\|\xi\|_q\le1$。对 $\ell_2$ 一项用 $d\,\mathbb E|\langle\Theta,x\rangle|=H_d\|x\|_2$，对符号一项用 $p_0$ 处的估计，再用加权算术几何平均不等式，得

$$
\lambda(\ell_p^d)\ge\left(\frac{H_d}{N_{d,q}}\right)^{a}\bigl(\Lambda_{d,p_0}\,d^{1/p-1/p_0}\bigr)^{1-a}
\qquad(p_0\le p\le2,\ p>1).
$$

取 $p_0=1$ 时 $a=1-\theta$，这就是 [@rem-appe-lp-radius-projection-gap] 的第一个下界，只是把那里的 $N$ 换成了 $N_{d,q}$；在那里要求的 $4/3\le p\le2$ 上，$N_{d,q}\le N$。在 $d=11$ 取 $p_0=p_1(11)=1.578$，在其余各维取 $p_0=1$，右端在整个 $[P'_d,2]$ 上严格大于 $Q_{d,p}$：

| $d$ | 5 | 6 | 7 | 8 | 9 | 11 |
|---|---|---|---|---|---|---|
| $P'_d$ | 1.943 | 1.883 | 1.819 | 1.783 | 1.734 | 1.653 |

这张表是计算机辅助的证明：两个互不共用代码的程序都核对了整个闭区间，一个用向外舍入的区间算术与带余项界的 Stirling 级数，另一个用定向舍入的定点整数与有限乘积，偶数维时另用 Gamma 函数之商的初等两侧界。它们也核对了上面 $d=10,12,13,14$ 的比较，但不重新核验 $p_1(d)$。对这四个维数取 $p_0=p_1(d)$，混合球面的下界同样在整个 $[p_1(d),2]$ 上严格大于 $Q_{d,p}$，所以上面的范围并不依赖 Szarek 的不等式。在 $P'_d-0.001$ 处，同样选取的 $p_0$ 已使右端小于 $Q_{d,p}$。这只说明这一组估计止于何处，不说明那里没有间隙。

以上推导均未形式化，不计入 Lean 验证。
:::

::: {.remark #rem-appe-l1-five-dimensional-gap title="五维的 $\ell_1$ 端点有间隙"}
沿用 [@rem-appe-lp-radius-insertion-projection-gap] 的 $\kappa_5$，记 $\lambda=\lambda(\ell_1^5)=15/8$。那里对每张图分别得到的严格不等式可以改成对所有弦图一致的界：

$$
\frac{35}{23}\le\kappa_5\le\frac{15}8-10^{-16}.
$$

所以 $p=1$ 处的间隙在一至四维不成立，在五维成立。由 $\|x\|_p\le\|x\|_1\le5^{1-1/p}\|x\|_p$，有 $c(\ell_p^5)\le5^{1-1/p}\kappa_5$ 与 $\lambda(\ell_p^5)\ge5^{1/p-1}\lambda$，因此间隙在 $p=1$ 右侧的一小段上也成立。上界是计算机辅助的证明。第二、五、六步用到有限的核对表，由两个独立编写的程序以精确有理数或整数算术验证；其余各步为 `手工推导`。

**第一步，几乎取等号的边。** 设某张有限弦图上的容许增益 $g$ 的最优残差为 $c_0\ge\lambda-\delta$，其中 $\delta=10^{-16}$。把 $g$ 换成最优残差，使每条边的范数至多为 $c_0$。照 [@rem-appe-lp-radius-insertion-projection-gap] 取对偶流 $\varphi$ 与标量残差 $r_\varepsilon$，并取 $r_{-\varepsilon}=-r_\varepsilon$。于是 $\sum_e\|\varphi_e\|_\infty=1$，$\varphi$ 在每个顶点流入等于流出，而且

$$
c_0=\sum_e\mathbb E\bigl[Z_{\varphi_e}(\varepsilon)\,r_\varepsilon(e)\bigr].
$$

边 $e$ 的质量记为 $m_e=\|\varphi_e\|_\infty$，以下只看 $m_e>0$ 的边，并记 $\hat\varphi_e=\varphi_e/m_e$。亏量 $\Delta_e=\lambda-\mathbb E[Z_{\hat\varphi_e}r_\varepsilon(e)]$ 非负，且 $\sum_em_e\Delta_e\le\delta$。若 $\Delta_e\le1/1000$，则由 $M_5(\hat\varphi)\le(24+6\min_i|\hat\varphi_i|)/16$，$\hat\varphi_e$ 的每个坐标与某个符号向量 $s\in\Sigma_5$ 至多相差 $\tfrac83\Delta_e$。再把 $\varepsilon$ 与 $-\varepsilon$ 两项合并，得 $|r_\varepsilon(e)-\operatorname{sgn}Z_s(\varepsilon)|\le17\Delta_e$。令 $\eta=5\cdot10^{-8}$。称 $\Delta_e\le\eta/17$ 的边为好边，$s$ 为它的标签；坏边的总质量 $\beta\le17\delta/\eta$。取完美消去序，把每条边从先消去的端点指向后消去的端点。每个顶点的后邻点两两相邻。

**第二步，有限核对。** 好边近乎钉死周围的全部几何。沿三角形相加，团内任意两点间的 $r_\varepsilon$ 等于若干个 $\operatorname{sgn}Z_s(\varepsilon)$ 的整系数组合，加上一个未知向量 $k$ 的线性式 $\langle\varepsilon,k\rangle$。约束只有 $|r_\varepsilon|\le1$ 与三角缺陷的 $\ell_1$ 范数至多为 $1$。所以给定标签以后，局部构形能否存在是一个有限的线性可行性问题。下面都设所涉的边为好边，出边指由同一顶点指向后邻点的边。

- (甲) 同一顶点的出边标签两两至多相差两个坐标。
- (乙) 设 $y$ 的两条出边通向 $w,w'$，标签 $s,s'$ 恰差一个坐标，$w$ 先于 $w'$ 消去。则 $w$ 的出边标签只能是 $s'$ 或 $-s$。
- (丙) 设 $c$ 为符号向量，$c^i$ 为 $c$ 反转第 $i$ 个坐标。设 $y$ 有一条标签为 $s=c^i$ 的出边 $y\to w$，另有通向后于 $w$ 消去的顶点的出边，标签取遍其余四个 $c^j$，称 $y\to w$ 为首类边。这时 $w$ 的出边标签只能是 $-s$。若只取遍其余四个中的三个，缺 $c^l$，称它为次类边。这时 $w$ 的出边标签只能是 $-s$，或把 $s$ 反转第 $l$ 个坐标所得的向量。
- (丁) 进入同一顶点的两条首类边，或一条首类边与一条次类边，标签相差的坐标数只能是 $0,1,4$。
- (戊) 不存在下述的三层分支。从某个顶点引出两条标签恰差两个坐标的出边。此后反复取已到达而尚未处理的顶点中最先消去的一个 $v$，设进入它的那条边标签为 $s$，从 $v$ 或者引出一条标签仍为 $s$ 的出边，或者引出两条标签恰差两个坐标的出边。处理三个顶点必定失败；无论怎样选取，至多能处理两个。

(乙) 至 (戊) 里到达的顶点可以重合，这时把它们看作 $r=0$ 的相邻顶点，约束不变。每个被排除的构形都附有一组非负有理乘子，把各约束相加便得矛盾。两个程序采用不同的未知量和不同的求解方法，对 (甲) 至 (丁) 的 $927$ 个线性问题给出相同的结论，其中 $857$ 个不可行。对 (戊)，两个程序都穷举了全部分支，处理两个顶点的分支存在，处理三个的没有。乘子之和归一后，矛盾的幅度都超过 $1/1000$。换成好边时，每条约束的误差至多为 $10\eta$，所以这些结论对好边仍然成立。

**第三步，质量不会增加。** 对顶点 $v$ 记 $M_v^{\mathrm{out}},M_v^{\mathrm{in}}$ 为出边与入边的质量之和，$F_v$ 为出边的 $\varphi$ 之和，也就是入边的 $\varphi$ 之和，并记 $x=\eta+\beta$。对任何 $\|f\|_1\le1$，每条边满足 $\langle\hat\varphi_e,f\rangle\le1$。若 $v$ 的好出边标签在某个坐标上全部相同，取 $f$ 为该坐标，可知 $M_v^{\mathrm{out}}-M_v^{\mathrm{in}}$ 至多为 $\eta M_v^{\mathrm{out}}$ 加上坏出边质量的两倍。否则由 (甲)，五个标签 $c^1,\dots,c^5$ 全部出现，称 $v$ 为星点。设其中质量最小的一个标签的质量为 $\mu_v$，上面的界须再加 $2\mu_v$。

星点的五个标签按各自最后一个终点的消去次序排列。第一个标签的边全是首类边，第二个标签的边是首类边或次类边，两者的质量都至少为 $\mu_v$。设 $w$ 是这种边的终点，进入它的首类边与次类边质量为 $a_w,b_w$。则除去误差 $\eta(M_w^{\mathrm{in}}+M_w^{\mathrm{out}})$ 与坏出边质量的两倍，

$$
M_w^{\mathrm{in}}-M_w^{\mathrm{out}}\ge2a_w+\tfrac25b_w .
$$

若 $w$ 有好出边，由 (甲) 与 (丙)，它们只有一个标签 $t$，首类边的标签是 $-t$，次类边的标签是 $-t$ 或与 $t$ 差一个坐标，取 $f=t/5$ 即得。若 $w$ 没有好出边，则 $F_w$ 只来自坏边，只需一个 $f$，它在每个首类标签上等于 $1$，在每个次类标签上至少为 $-3/5$。没有首类标签时取 $f=0$。只有一个首类标签 $s$ 时，由 (丁) 可取 $f=s/5$。三个两两不同的符号向量不能两两相差 $1$ 或 $4$ 个坐标：三个距离之和是偶数，且每个坐标至多贡献 $2$，所以和至多为 $10$，只可能是 $1,1,4$，而这违反三角不等式。因此由 (丁)，首类标签至多有两个；有两个时，次类标签只能等于其中之一，取 $f$ 为两者共同坐标上的平均即可。

对所有顶点求和，左端总和为零，得 $\tfrac25\sum_v\mu_v\le2x$。于是 $\sum_v|M_v^{\mathrm{in}}-M_v^{\mathrm{out}}|\le24x$。

**第四步，标签一致。** 设好边 $e$ 进入 $v$，标签为 $s$。若 $v$ 的好出边只有一个标签 $t\ne s$，或者没有好出边，称 $e$ 为第一级失效边。若除去第 $k$ 级失效边后 $v$ 的好出边是这种情形，称 $e$ 为第 $k+1$ 级失效边；各级逐级扩大。取 $f=t/5$，标签不是 $t$ 的每单位入边质量至少贡献 $2/5-\eta$。因此第 $k$ 级失效边的总质量 $L_k$ 满足

$$
L_{k+1}\le36.4\,x+5.2\,L_k,\qquad L_0=0,
$$

从而 $L_4\le6330x$。

去掉第四级失效边以后，每个顶点的好出边只剩一个标签。若不然，取两条标签不同的出边。它们不会恰差一个坐标，否则由 (乙) 与 (甲)，其中先消去的终点只有一个出边标签且不同于进入它的标签，进入它的边已在第一级失效。所以两者恰差两个坐标。每条未在第 $k+1$ 级失效的边，其终点除去第 $k$ 级失效边后仍有一条同标签的出边，或两条标签不同的出边，后者同理恰差两个坐标。这样就能处理三个顶点，与 (戊) 矛盾。记所剩的标签为 $s_v$，没有时任取。用同一个 $f$，标签不等于 $s_v$ 的好入边总质量至多为 $36.4x+5.2L_4\le33000x$。

**第五步，成组的路径。** 对 $\varphi\ne0$ 与 $[-1,1]$ 上均匀分布的 $\tau$，令 $s(\tau)$ 的第 $i$ 个坐标在 $\varphi_i>\tau\|\varphi\|_\infty$ 时为 $1$，否则为 $-1$。记 $a_s(\varphi)=\|\varphi\|_\infty\mathbb P(s(\tau)=s)$，则 $\varphi=\sum_sa_s(\varphi)s$ 且 $\sum_sa_s(\varphi)=\|\varphi\|_\infty$。标签为 $s$ 的好边上，$a(\varphi_e)$ 与 $s$ 处质量为 $m_e$ 的点质量之差的 $\ell_1$ 范数至多为 $2\eta m_e$。把每个顶点入边与出边的 $a(\varphi_e)$ 分别求和，由前两步，两者之差的 $\ell_1$ 范数对所有顶点求和至多为 $8\cdot10^4x$。

接着照 [@rem-appe-euclidean-gap-all-dimensions] 的第五步把标签质量分成路径组，每组的标签构成 $\Sigma_5$ 的一个极小零和子集。这样的子集至多含六个向量，把零和系数取成互素的正整数，两个程序的枚举表明它们之和至多为 $10$，所以归一化后每个系数至少为 $1/10$。于是所有组的总权重 $B\le8\cdot10^5x$。

**第六步，矛盾。** 设一组的标签为 $s$，归一化系数为 $\alpha_s$，标签 $s$ 的路径走了 $n_s$ 步，位移为 $x_s$，并令 $\rho_s=n_s+1+\lambda$。由弦图上闭游走的估计，$\|x_s-x_t\|_1\le\rho_s+\rho_t$。对每个极小零和子集，都有一组有理向量 $f_{st}=-f_{ts}$，满足 $\sum_tf_{st}=\alpha_ss$ 与 $\sum_t\|f_{st}\|_\infty\le\tfrac{35}{23}\alpha_s$，故

$$
\sum_s\alpha_s\langle s,x_s\rangle=\sum_{\{s,t\}}\langle f_{st},x_s-x_t\rangle\le\frac{35}{23}\sum_s\alpha_s\rho_s .
$$

含 $(1,1,1,1,1)$ 的极小零和子集共 $484$ 个，其余由变号得到；两个程序分别枚举它们，并精确验证了每一组 $f_{st}$。对所有组求和，各组的加权步数总和为 $1$，所以

$$
\frac{15}8-\delta\le c_0\le\frac{35}{23}\Bigl(1+\frac{23}8B\Bigr)\le\frac{35}{23}+3.5\cdot10^6x .
$$

由 $\delta=10^{-16}$ 与 $\eta=5\cdot10^{-8}$ 得 $x\le8.4\cdot10^{-8}$，右端小于 $1.82$，矛盾。

第六步的不等式还说明，[@rem-appe-lp-radius-insertion-projection-gap] 中不同速度的链在 $d=5$ 时已到尽头。把每个 $F_a$ 照第五步写成符号向量的组合，再把所得的零和质量拆成极小零和子集，就得到

$$
-\sum_a\langle F_a,x_a\rangle\le\frac{35}{23}\sum_ar_a\|F_a\|_\infty .
$$

所以无论怎样选取点、速度与流，$T\to\infty$ 时的比值都不超过 $35/23$。一般地，设 $S$ 为各顶点入边与出边的 $a(\varphi_e)$ 之和相差的 $\ell_1$ 范数总和。第五步的分组给出 $B\le5S$，所以对每个容许增益，

$$
c_0\le\frac{35}{23}\Bigl(1+\frac{23}8B\Bigr)\le\frac{35}{23}+\frac{175}8S .
$$

因此要使下界超过 $35/23$ 一个固定的量，沿途产生与消失的标签质量必须有与图的长度无关的正下界。常数 $10^{-16}$ 只求显式，没有优化；$\kappa_5$ 的确切值仍未知。$d=6$ 的情形见 [@rem-appe-l1-six-dimensional-strands]。

以上推导均未形式化，不计入 Lean 验证。
:::

::: {.remark #rem-appe-l1-six-dimensional-strands title="六维的 $\ell_1$ 端点：取等的方向与链构造的极限 $23/15$"}
沿用 [@rem-appe-lp-radius-insertion-projection-gap] 的 $\kappa_6$，记 $\lambda=\lambda(\ell_1^6)=A_6=15/8$。目前知道 $23/15\le\kappa_6\le15/8$，$\kappa_6<15/8$ 是否成立尚未确定。本条备注把 [@rem-appe-l1-five-dimensional-gap] 的论证中能够搬到六维的部分写出来：第一、二步给出取等的方向以及它们在同一顶点处的相容条件；第三步说明不同速度的链在 $d=6$ 时的极限恰为 $23/15$，并给出

$$
c_0\le\frac{23}{15}+\frac{1587}{40}S .
$$

这里 $c_0$ 是有限弦图上取值于 $\ell_1^6$ 的任一容许增益的最优残差，$S$ 照 [@rem-appe-l1-five-dimensional-gap] 末段定义，只是把 $\Sigma_5$ 换成 $\Sigma_6$。第一、二步是手工推导。第三步是计算机辅助的证明：它用到的有限核对表由两个不共用代码的程序以精确有理数验证，其余推理为手工推导。

**第一步，取等的方向。** 对 $h\in[-1,1]^6$，把 $|h_i|$ 从小到大排成 $\mu_1\le\dots\le\mu_6$，则

$$
M_6(h)\le\frac32+\frac38\mu_2 .
$$

$M_6$ 对每个坐标是凸的偶函数，因而随各坐标的绝对值不减，所以 $M_6(h)\le M_6(1,1,1,1,\mu_2,\mu_1)$。记 $S_4=\varepsilon_1+\dots+\varepsilon_4$，则 $\mathbb E|S_4|=\tfrac32$。$S_4\ne0$ 时 $|S_4|\ge2\ge\mu_1+\mu_2$，对 $\varepsilon_5,\varepsilon_6$ 平均得 $|S_4|$；$S_4=0$ 的概率为 $6/16$，此时平均为 $\max(\mu_1,\mu_2)=\mu_2$。这就是所写的界，并且四个坐标为 $\pm1$ 时取等。因此 $M_6(h)=15/8$ 当且仅当至少五个坐标为 $\pm1$，也就是 $h$ 落在立方体 $[-1,1]^6$ 的 $6\cdot2^5=192$ 条棱的并 $\mathcal S$ 上。定量地，$h$ 到 $\mathcal S$ 的 $\ell_\infty$ 距离至多为 $1-\mu_2\le\tfrac83\bigl(\tfrac{15}8-M_6(h)\bigr)$。$h$ 在棱的内部时，$Z_h$ 处处非零，符号等于五个固定坐标那部分和的符号。$h$ 是顶点，即 $h\in\Sigma_6$ 时，$Z_h$ 在 $64$ 个 $\varepsilon$ 中的 $20$ 个上为零。

**第二步，同一顶点处的取等方向。** 设 $v,x,x'$ 两两相邻，边 $v\to x$ 与 $v\to x'$ 的 $\varphi$ 都不为零，亏量 $\lambda-\mathbb E[Z_{\hat\varphi_e}r_\varepsilon(e)]$ 都为零，方向 $\hat\varphi_e$ 分别为 $h,h'$。由第一步，$h,h'\in\mathcal S$，并且在 $Z_h\ne0$ 处 $r_\varepsilon(v\to x)=\operatorname{sgn}Z_h(\varepsilon)$，$h'$ 亦然。沿三角形相加，$r_\varepsilon(x\to x')=r_\varepsilon(v\to x')-r_\varepsilon(v\to x)+Z_D(\varepsilon)$，其中 $\|D\|_1\le1$。记 $P$ 为满足 $Z_h(\varepsilon)>0>Z_{h'}(\varepsilon)$ 的 $\varepsilon$ 之集。在 $P$ 上必有 $Z_D(\varepsilon)=1$，所以 $P$ 或者为空，或者有一个坐标在 $P$ 上取常值。称这个条件为相容。

在 $h$ 与 $h'$ 都固定为 $\pm1$ 的坐标中，设有 $q$ 个异号。交换 $h,h'$ 使 $P$ 变成 $-P$，变号只是变换 $P$，所以可设 $h$ 的固定坐标都是 $1$，并且两者恰有一个是顶点时 $h$ 是顶点。记 $b$ 为 $\varepsilon$ 在这 $q$ 个坐标上的和，$a$ 为在其余共同固定坐标上的和。$h'$ 的自由坐标是 $j$ 而 $h_j=1$ 时，记 $u=\varepsilon_j$；$h$ 的自由坐标是 $i$ 而 $h'_i=\pm1$ 时，记 $w=h'_i\varepsilon_i$。$t,t'\in(-1,1)$ 表示 $h,h'$ 的自由坐标的值。

| 情形 | $P$ 的条件 | $\langle h,h'\rangle$ | 相容当且仅当 |
|---|---|---|---|
| 两者都是顶点 | $a+b>0>a-b$ | $6-2q$ | $q\le3$ |
| 自由坐标相同 | $a+b>0>a-b$ | $5-2q+tt'$ | $q\le2$ |
| 只有 $h$ 是顶点 | $u+a+b>0>a-b$ | $5-2q+t'$ | $q\le2$ |
| 自由坐标 $i\ne j$ | $u+a+b>0>w+a-b$ | $4-2q\pm t+t'$ | $q\le1$ |

先看 $q$ 不超过表中的数时。若 $q\ge1$ 且 $P$ 中有 $\varepsilon$ 使 $b\le q-2$，则：情形一有 $b=1$、$a=0$，但 $a+b$ 是偶数；情形二有 $b\le0$，与 $b>|a|$ 矛盾；情形三有 $a<b\le0$，且 $a+b$ 是奇数，故 $u+a+b\le2b\le0$；情形四有 $b=-1$，$a$ 是奇数且 $a>0$，故 $w+a-b>0$。都不可能，所以 $P$ 中异号坐标全为 $1$。$q=0$ 时前三种情形 $P$ 为空，情形四迫使 $a=0$、$u=1$、$w=-1$。

再看 $q$ 更大时。取 $b=q$ 与 $|a|\le1$，条件对 $u$、$w$ 的两个值都成立，所以 $u$、$w$、各同号坐标以及共同的自由坐标都取到两个值，异号坐标取到 $1$。再让任意一个异号坐标为 $-1$，即 $b=q-2$：情形一、二取 $|a|\le1$；情形三取 $u=1$，$q=3,4,5$ 时 $a$ 依次为 $0,1,0$；情形四取 $u=1$、$w=-1$，$q=2,3,4$ 时 $a$ 依次为 $0,-1,0$。条件都成立，所以没有坐标在 $P$ 上取常值。

于是相容的两个方向满足 $\langle h,h'\rangle\ge0$，等号只在 $h,h'\in\Sigma_6$ 恰有三个坐标异号时成立。由 $\|h\|_2^2\ge5$，在第一个带有非零 $\varphi$ 的顶点处，出边不能都取等，否则 $0=\|\sum_jm_jh_j\|_2^2\ge5\sum_jm_j^2>0$。对固定的有限弦图 $G$，[@rem-appe-l1-low-dimensional-no-gap] 的界 $\tfrac{15}8(1-2/|V|)$ 已经严格小于 $15/8$；这里得到的是与图的大小无关的局部条件。

**第三步，链构造的极限与一般不等式。** 对 $\Sigma_6$ 的极小零和子集 $Z$ 及其归一化系数 $\alpha_s$，记 $\tau(Z)$ 为满足下述条件的最小常数 $C$：有 $f_{st}=-f_{ts}\in\mathbb R^6$，使 $\sum_tf_{st}=\alpha_ss$ 且 $\sum_t\|f_{st}\|_\infty\le C\alpha_s$ 对每个 $s\in Z$ 成立。由线性规划对偶，$\tau(Z)$ 也是 $\sum_s\alpha_s\langle s,x_s\rangle$ 在 $\|x_s-x_t\|_1\le\rho_s+\rho_t$、$\rho_s\ge0$、$\sum_s\alpha_s\rho_s=1$ 下的最大值。在坐标置换与变号下，极小零和子集共有 $55$ 个轨道，含 $2,4,5,6,7$ 个向量的依次有 $1,3,2,12,37$ 个。零和系数取成互素正整数时，系数和至多为 $18$，所以归一化后每个系数至少为 $1/18$。$\tau(Z)$ 的最大值是 $23/15$，恰由两个轨道取到。两个不共用代码的程序分别枚举了全部轨道，并对每个轨道以有理数核验了一组 $f_{st}$ 和一组 $x_s,\rho_s$，两者给出同一个值，所以 $55$ 个常数都是精确值。

[@rem-appe-l1-five-dimensional-gap] 第五步的分层分解与分组、第六步的求和对 $\Sigma_6$ 同样成立，只需把 $35/23$ 换成 $23/15$，把系数和的上界 $10$ 换成 $18$。对不同速度的链得到

$$
-\sum_a\langle F_a,x_a\rangle\le\frac{23}{15}\sum_ar_a\|F_a\|_\infty .
$$

所以无论怎样选取点、速度与流，$T\to\infty$ 时的比值都不超过 $23/15$，而 [@rem-appe-lp-radius-insertion-projection-gap] 中七条链的极限恰好是这个值。

对一般的容许增益，沿途消失与产生的标签质量各为 $S/2$。每组最终都解散，每消失一单位质量至多解散总权重为 $18$ 的组，所以全部组的总权重 $B\le18\cdot\tfrac S2=9S$，从而

$$
c_0\le\frac{23}{15}\Bigl(1+\frac{23}8B\Bigr)\le\frac{23}{15}+\frac{1587}{40}S .
$$

因此，若 $\kappa_6=15/8$，则对最优残差趋于 $15/8$ 的任何一列容许增益，$S$ 的下极限至少为 $\tfrac{41}{4761}$；排除这种情形就证明了 $\kappa_6<15/8$。$d=5$ 时，[@rem-appe-l1-five-dimensional-gap] 的第二至四步用几乎取等的条件证明 $S$ 很小。这几步在 $d=6$ 时不能照搬，原因有两个。其一，标签可以相差三个坐标：$s=\mathbf 1$ 与反转前三个坐标所得的 $s'$ 正交，取 $D=e_1$，并在 $Z_s$ 或 $Z_{s'}$ 为零处令两条边的 $r_\varepsilon$ 相等，则 $|r_\varepsilon(x\to x')|\le1$ 处处成立，一个三角形的约束不排除这样一对标签。(甲) 至 (戊) 的核对表须在 $\Sigma_6$ 上连同棱内部的方向以及顶点处不受约束的零点值重做，这里没有做。其二，棱内部的方向 $h$ 在分层分解中按 $(1+t)/2$ 与 $(1-t)/2$ 分给两个端点，而 $r_\varepsilon=\operatorname{sgn}Z_h$ 时亏量对每个 $t$ 都是零，所以单看各边的亏量不能控制 $S$，还须用到顶点处的守恒。

以上推导均未形式化，不计入 Lean 验证。
:::

::: {.remark #rem-appe-l1-odd-dimensional-gap title="七维起的奇数维 $\ell_1$ 端点都有间隙"}
沿用 [@rem-appe-lp-radius-insertion-projection-gap] 的 $\kappa_d$ 与 $A_d=\lambda(\ell_1^d)$。对每个奇数 $d\ge7$，

$$
\kappa_d\le A_d-\frac1{300\,d^{\,d/2+3}} .
$$

特别地，

$$
\frac74\le\kappa_7\le\frac{35}{16}-10^{-8}.
$$

由 $c(\ell_p^d)\le d^{1-1/p}\kappa_d$ 与 $\lambda(\ell_p^d)\ge d^{1/p-1}A_d$，这些维数的间隙在 $p=1$ 右侧的一小段上也成立。证明沿用 [@rem-appe-l1-five-dimensional-gap] 的框架，但不需要有限核对表：从七维起，设一条几乎取等号的边从 $y$ 出发，而 $y$ 另有一条标签不同、几乎取等号的边通向更晚消去的顶点，那么前一条边的标签在下一步不能延续，质量立即损失。以下五步都是 `手工推导`。

**第一步，带标签的边。** 设 $d\ge7$ 为奇数，记 $\lambda=A_d$。设某张有限弦图上的容许增益 $g$ 的最优残差为 $c_0\ge\lambda-\delta$，并把 $g$ 换成最优残差，使每条边的范数至多为 $\lambda$。照 [@rem-appe-l1-five-dimensional-gap] 取对偶流 $\varphi$、标量残差 $r_\varepsilon=-r_{-\varepsilon}$ 与完美消去序，把每条边从先消去的端点指向后消去的端点。用那里第五步的公式把每条边的流分解成 $\varphi_e=\sum_sa_s(\varphi_e)s$，其中 $a_s\ge0$ 且 $\sum_sa_s(\varphi_e)=\|\varphi_e\|_\infty$。把 $a_s(\varphi_e)>0$ 的一对 $(e,s)$ 称为带标签 $s$ 的边，质量为 $a_s(\varphi_e)$；总质量为 $1$。对每个 $s\in\Sigma_d$ 有 $\mathbb E|Z_s|=\lambda$，所以

$$
\lambda-c_0=\sum_{e,s}a_s(\varphi_e)\,\Delta_{e,s},\qquad \Delta_{e,s}=\mathbb E\bigl[|Z_s(\varepsilon)|\bigl(1-\operatorname{sgn}Z_s(\varepsilon)\,r_\varepsilon(e)\bigr)\bigr]\ge0 .
$$

$d$ 为奇数，故 $|Z_s|\ge1$。把 $\varepsilon$ 与 $-\varepsilon$ 两项合并，得 $|r_\varepsilon(e)-\operatorname{sgn}Z_s(\varepsilon)|\le2^{d-1}\Delta_{e,s}$。取 $\eta=1/(4(d+2))$，称 $\Delta_{e,s}\le2^{1-d}\eta$ 的带标签的边为好边，其余为坏边。坏边的总质量 $\beta\le2^{d-1}\delta/\eta=2^{d+1}(d+2)\delta$。函数 $\operatorname{sgn}Z_s$ 决定 $s$，而 $2\eta<2$，所以同一条边上至多有一个好标签。

**第二步，标签怎样延续。** 先看一个简单事实。设 $\|D\|_1\le1$，在一组符号向量 $P$ 上 $Z_D\ge1-\zeta$，且没有一个坐标在 $P$ 上取常值。对每个 $i$ 取 $\varepsilon\in P$ 使 $D_i\varepsilon_i=-|D_i|$，得 $2|D_i|\le\zeta$，因此 $1-\zeta\le\|D\|_1\le d\zeta/2$，即 $\zeta\ge2/(d+2)$。

- (甲) 同一顶点的两条好出边，标签至多相差两个坐标。
- (乙) 设 $y$ 的两条好出边通向 $w,w'$，标签 $s\ne s'$，$w$ 先于 $w'$ 消去。则 $w$ 的每条好出边的标签是 $s'$ 或 $-s$。

记 $r(a,b)$ 为 $r_\varepsilon$ 在有向边 $a\to b$ 上的值。沿三角形相加，$r(w,w')=r(y,w')-r(y,w)+Z_D$，其中 $\|D\|_1\le1$。在 $Z_s>0>Z_{s'}$ 处，$|r(w,w')|\le1$ 给出 $Z_D\ge1-2\eta$。

证 (甲)。设 $s=\mathbf 1$，$s'$ 与它相差 $k\ge3$ 个坐标。$k$ 为奇数时取相差坐标之和为 $1$、其余坐标之和为 $0$ 的所有 $\varepsilon$；$k$ 为偶数时取相差坐标之和为 $2$、其余坐标之和为 $\pm1$ 的所有 $\varepsilon$。这些 $\varepsilon$ 满足 $Z_s>0>Z_{s'}$，而每个坐标在其中都取到两种符号，与 $2\eta<2/(d+2)$ 矛盾。

证 (乙)。由 (甲)，$s$ 与 $s'$ 相差一个或两个坐标。经坐标置换与变号，可设两者在其余 $n$ 个坐标上都是 $1$，而在相差的坐标上，$s$ 等于 $e_0=1$ 或 $e_0=(-1,1)$，$s'$ 等于 $-e_0$。于是 $n=d-1\ge6$ 为偶数，或 $n=d-2\ge5$ 为奇数。写 $\varepsilon=(e_0,\varepsilon')$，$\sigma=\sum_i\varepsilon'_i$，并称 $|\sigma|\le1$ 的 $\varepsilon'$ 为平衡的。平衡时 $Z_s>0>Z_{s'}$，所以 $Z_D(e_0,\varepsilon')\ge1-2\eta$。对 $\varepsilon'$ 与 $-\varepsilon'$ 取平均，可知 $D$ 在相差坐标上与 $e_0$ 的内积至少为 $1-2\eta$，其余分量的绝对值之和至多为 $2\eta$，因此对所有 $\varepsilon'$ 都有 $Z_D(e_0,\varepsilon')\ge1-4\eta$。不平衡时 $Z_s$ 与 $Z_{s'}$ 同号。综合起来，

$$
r_\varepsilon(w,w')\le-1+2\eta\ \text{（平衡）},\qquad r_\varepsilon(w,w')\ge1-6\eta\ \text{（不平衡）}.
$$

设 $w\to z$ 是标签为 $t$ 的好出边。$z$ 与 $w'$ 相邻或重合，所以 $r(z,w')=r(w,w')-r(w,z)+Z_{D'}$，$\|D'\|_1\le1$；重合时取 $D'=0$，左端为 $0$。记 $\tau$ 为 $t$ 在相差坐标上与 $e_0$ 的内积，$t'$ 为 $t$ 在其余坐标上的部分，$L(\varepsilon')=\langle t',\varepsilon'\rangle$，则 $Z_t(e_0,\varepsilon')=\tau+L(\varepsilon')$。平衡且 $Z_t>0$ 处须有 $Z_{D'}\ge1-3\eta$，不平衡且 $Z_t<0$ 处须有 $Z_{D'}\le-1+7\eta$。把后一种情形的 $\varepsilon$ 换成 $-\varepsilon$，便知 $Z_{D'}\ge1-7\eta$ 在

$$
P=\{(e_0,\varepsilon'):\varepsilon'\text{ 平衡},\,L(\varepsilon')>-\tau\}\cup\{(-e_0,\varepsilon'):\varepsilon'\text{ 不平衡},\,L(\varepsilon')>\tau\}
$$

上成立。因为 $7\eta<2/(d+2)$，必有某个坐标在 $P$ 上取常值。由 $|\tau|\le2$，满足 $L(\varepsilon')\ge3$ 的每个 $\varepsilon'$ 都在 $P$ 中出现。取 $\varepsilon'=t'$，再取 $t'$ 反转任意一个坐标，$L$ 的值为 $n$ 与 $n-2\ge3$，所以其余 $n$ 个坐标在 $P$ 上都不取常值。取常值的只能是相差的坐标，从而两个集合之一为空。第二个集合非空：若 $t'$ 不平衡，它含 $\varepsilon'=t'$；若 $t'$ 平衡，反转 $t'$ 中较少的那种符号的一个坐标（两种一样多时任取一个），便得到不平衡的 $\varepsilon'$，而 $L=n-2$。于是第一个集合为空。若 $t'$ 不是常值，取 $t'_i\ne t'_j$ 与满足 $\varepsilon'_i\ne\varepsilon'_j$ 的平衡的 $\varepsilon'$；交换这两个分量使 $L$ 改变 $4$，所以其中一个满足 $|L|\ge2$，必要时变号，得到 $L\ge2$ 的平衡向量。$n$ 为奇数时 $L$ 为奇数，故 $L\ge3$；$n$ 为偶数时 $\tau=\pm1$。两种情形都有 $L>-\tau$，第一个集合非空，矛盾。所以 $t'=\pm(1,\dots,1)$。平衡时 $L$ 取到 $1$（$n$ 为奇数）或恒为 $0$（$n$ 为偶数），第一个集合为空分别迫使 $\tau=-2$ 与 $\tau=-1$，即 $t$ 在相差坐标上等于 $-e_0$。这正是 $t=s'$ 或 $t=-s$。

$s'$ 与 $-s$ 至少相差 $d-2\ge5$ 个坐标，由 (甲) 不会同时出现。所以在 (乙) 的情形，$w$ 的好出边若存在，就只有一个标签，且不等于 $s$。

**第三步，质量的收支。** 记 $M_v^{\mathrm{out}},M_v^{\mathrm{in}}$ 为顶点 $v$ 的出边与入边的质量之和，$b_v$ 为坏出边的质量，$F_v$ 为出边的 $\varphi$ 之和，它也等于入边的 $\varphi$ 之和。对任何 $\|f\|_1\le1$，

$$
M_v^{\mathrm{in}}-M_v^{\mathrm{out}}=\sum_{\mathrm{in}}m\,(1-\langle s,f\rangle)-\sum_{\mathrm{out}}m\,(1-\langle s,f\rangle),
$$

其中 $m$ 与 $s$ 是带标签的边的质量与标签，每个括号都在 $0$ 与 $2$ 之间。

若 $v$ 有好出边，设 $t_v$ 为其中终点最后消去的一条的标签；没有时任取 $t_v$。把标签不等于 $t_v$ 的好出边称为分叉边，全图的分叉边总质量记为 $p$。设分叉边 $y\to w$ 的标签为 $s$。若 $y$ 通向比 $w$ 更晚消去的顶点的好出边上至少出现两种不同于 $s$ 的标签，由 (乙)，$w$ 的好出边标签只能是 $-s$；这种分叉边在全图的总质量记为 $q$，在 $y$ 处的质量记为 $q_y$。

设 $w$ 有分叉边进入。若 $w$ 有好出边，它们只有一个标签 $t\ne s$，取 $f=t/d$，每单位分叉边至少贡献 $2/d$，计入 $q$ 的每单位贡献 $2$。若没有好出边，取 $f=0$，每单位贡献 $1$。所以 $M_w^{\mathrm{in}}-M_w^{\mathrm{out}}$ 至少为进入 $w$ 的分叉边质量的 $2/d$ 倍，加上其中计入 $q$ 的部分的 $1-2/d$ 倍，再减去 $2b_w$。

对其余的顶点 $v$，若好出边的标签在某个坐标上全部相同，或者没有好出边，则 $M_v^{\mathrm{out}}-M_v^{\mathrm{in}}\le2b_v$。否则由 (甲)，它们两两至多相差两个坐标而没有公共坐标，这迫使某个 $c\in\Sigma_d$ 反转一个坐标所得的 $c^1,\dots,c^d$ 全部出现，此外至多再有 $c$。为看清这一点，把其中一个标签平移成空集，其余标签成为至多两个元素的集合，两两的对称差至多含两个元素，并集是全部坐标。没有二元集时，它们是全部单元集。有二元集时，二元集两两相交，且每个单元集含于每个二元集；二元集若不全含同一点，便构成一个三角形，只盖住三个坐标；所以它们是含某个固定点的全部二元集。设 $c^1,\dots,c^d$ 中质量最小的一个的质量为 $\mu_v$，取 $f$ 为相应坐标，得 $M_v^{\mathrm{out}}-M_v^{\mathrm{in}}\le2\mu_v+2b_v$。把这 $d$ 个标签按各自最后一个终点的消去次序排列，前 $d-2$ 个标签的边全都计入 $q_v$，所以 $q_v\ge(d-2)\mu_v$。

对所有顶点求和，左端总和为零，因此

$$
\frac2d\,p+\Bigl(1-\frac2d-\frac2{d-2}\Bigr)q\le2\beta .
$$

$d\ge7$ 时括号为正，故 $p\le d\beta$。

再对每个有好出边的 $v$ 取 $f=t_v/d$，对其余顶点取 $f=0$。分叉边在出边一侧每单位至多贡献 $4/d$，坏出边至多贡献 $2$。标签不等于 $t_v$ 的好入边在全图的总质量记为 $\ell$，其中 $v$ 没有好出边时全部好入边都计入，则每单位至少贡献 $2/d$。求和得 $\ell\le2p+d\beta\le3d\beta$。

**第四步，分组。** 设 $N$ 为各顶点上每个标签的出边质量超出入边质量的部分之和，也就是沿途产生的标签质量；它等于沿途消失的标签质量。在有好出边的顶点 $v$，这个量至多为标签不等于 $t_v$ 的出边质量，加上 $M_v^{\mathrm{out}}-M_v^{\mathrm{in}}$ 与标签不等于 $t_v$ 的入边质量之和的正部；没有好出边时至多为 $b_v$。代入上一步的估计，

$$
N\le\Bigl(1+\frac4d\Bigr)p+\Bigl(1-\frac2d\Bigr)\ell+4\beta\le(4d+2)\beta .
$$

照 [@rem-appe-euclidean-gap-all-dimensions] 的第五步把标签质量分成路径组，每组的标签构成 $\Sigma_d$ 的一个极小零和子集。设它有 $k$ 个向量，则 $j=k-1\le d$ 是它们的秩，零和关系在倍数意义下唯一。取 $j$ 个线性无关的坐标行，归一化系数 $\alpha_s$ 与各个 $j$ 阶子式的绝对值成正比。这些子式的元素为 $\pm1$，都不为零，是 $2^{j-1}$ 的倍数，由 Hadamard 不等式不超过 $j^{j/2}$。因此

$$
\frac1{\alpha_s}\le1+\frac{j^{\,j/2+1}}{2^{j-1}}\le a_d,\qquad a_d=1+\frac{d^{\,d/2+1}}{2^{d-1}} .
$$

第二个不等号是因为中间的式子随 $j$ 递增：$j\ge3$ 时其中分式的相邻两项之比大于 $\tfrac12\sqrt{j+1}\ge1$，而它的前三个值是 $1$、$2$ 与 $\tfrac94\sqrt3$。

每消失一单位质量，至多解散总权重为 $a_d$ 的组，剩下的质量与新产生的质量重新分组。所以全部组的总权重 $B\le a_dN$。

**第五步，矛盾。** 设一组的标签为 $s$，归一化系数为 $\alpha_s$，标签 $s$ 的路径走了 $n_s$ 步，位移为 $x_s$，$\rho_s=n_s+1+\lambda$。由弦图上闭游走的估计，$\|x_s-x_t\|_1\le\rho_s+\rho_t$。记 $W=\sum_s\alpha_s\rho_s$，$k$ 为标签的个数。由 $\sum_s\alpha_ss=0$，对组内每个 $t$，

$$
\sum_s\alpha_s\langle s,x_s\rangle=\sum_{s\ne t}\alpha_s\langle s,x_s-x_t\rangle\le\sum_{s\ne t}\alpha_s(\rho_s+\rho_t)=W+(1-2\alpha_t)\rho_t .
$$

若某个 $\alpha_t\ge1/2$，右端至多为 $W$。否则以正比于 $\alpha_t/(1-2\alpha_t)$ 的权对 $t$ 取平均，右端成为 $W\bigl(1+1/\sum_t\tfrac{\alpha_t}{1-2\alpha_t}\bigr)$。函数 $x/(1-2x)$ 在 $[0,1/2)$ 上凸，故分母中的和至少为 $k/(k-2)$。由 $k\le d+1$，

$$
\sum_s\alpha_s\langle s,x_s\rangle\le\Bigl(2-\frac2k\Bigr)W\le\frac{2d}{d+1}\,W .
$$

对所有组求和，各组的加权步数总和为 $1$，所以

$$
\lambda-\delta\le c_0\le\frac{2d}{d+1}\bigl(1+(1+\lambda)B\bigr),\qquad B\le(4d+2)\,a_d\,2^{d+1}(d+2)\,\delta .
$$

取 $\delta=1/(300\,d^{\,d/2+3})$。不等式 $2^{d+1}\le0.05\,d^{\,d/2+1}$ 在 $d=7$ 时成立，而 $d$ 每增加 $1$，右端增大的倍数都超过 $2$。因此 $a_d2^{d+1}=2^{d+1}+4d^{\,d/2+1}\le4.05\,d^{\,d/2+1}$，再由 $(4d+2)(d+2)\le\tfrac{270}{49}d^2$ 得 $B\le1/13$。记 $C=2d/(d+1)$。$d=7$ 时 $(\lambda-C)/(C(1+\lambda))=4/51$；$d=9$ 时它大于 $0.1$；$d\ge11$ 时由 $C<2$ 与 $\lambda\ge A_{11}=693/256$，它大于 $0.09$。所以 $C(1+\lambda)B\le\tfrac{51}{52}(\lambda-C)$。这些情形都有 $\lambda-C\ge\tfrac7{16}$，故 $\delta<\tfrac1{52}(\lambda-C)$，右端小于 $\lambda-\delta$，矛盾。这就证明了上界。$d=7$ 时 $300\cdot7^{13/2}<10^8$，于是得到所写的 $10^{-8}$；下界 $7/4$ 取自 [@rem-appe-lp-radius-insertion-projection-gap] 的表。

第五步的估计对每个维数 $d$ 都成立。把 [@rem-appe-lp-radius-insertion-projection-gap] 中的每个 $F_a$ 写成符号向量的组合，再把所得的零和质量拆成极小零和子集，就得到

$$
-\sum_a\langle F_a,x_a\rangle\le\frac{2d}{d+1}\sum_ar_a\|F_a\|_\infty .
$$

所以不同速度的链在 $T\to\infty$ 时给出的比值不超过 $2d/(d+1)$。$d=3,7,11,15,19$ 时，那里的 Hadamard 构造已达到这个值，链的构造不能再改进表中的下界。一般地，设奇数 $d\ge7$，容许增益的最优残差为 $c_0$，$N$ 由相应的对偶流算出，则 $c_0\le\tfrac{2d}{d+1}\bigl(1+(1+A_d)a_dN\bigr)$，因此要使 $\kappa_7$ 的下界超过 $7/4$ 一个固定的量，沿途产生的标签质量必须有与图的长度无关的正下界。

(乙) 在 $d=5$ 时不成立：相差两个坐标时 $n=3$，不平衡的 $\varepsilon'$ 只有 $\pm(1,1,1)$，$w$ 还可以有别的出边标签。例如 $s=(-1,1,1,1,1)$、$s'=(1,-1,1,1,1)$ 时，标签 $(-1,1,1,1,-1)$ 可以出现，两个三角缺陷都取 $(-\tfrac12,\tfrac12,0,0,0)$。所以 [@rem-appe-l1-five-dimensional-gap] 需要核对三层分支。偶数维时，$Z_s$ 有零点，第一步在那里不给出 $r_\varepsilon$ 的值，上面的论证不适用。这里的常数只求显式，没有优化；$\kappa_7$ 的确切值仍未知。

以上推导均未形式化，不计入 Lean 验证。
:::

::: {.remark #rem-appe-lp-low-dimensional-gap-all-exponents title="从二维起，每个 $1<p<\infty$ 处都有间隙"}
沿用 [@rem-appe-l1-low-dimensional-no-gap] 的记号 $c(X)$。对每个 $d\ge2$ 与每个 $1<p<\infty$，

$$
c(\ell_p^d)<\lambda(\ell_p^d).
$$

特别地，$d=2,3,4$ 时，间隙在 $p=1$ 处不成立，在整个 $1<p\le2$ 上成立。证明用紧性，不给出间隙的大小，所以前面各注记的显式界仍有各自的内容。以下各步沿用 [@rem-appe-euclidean-gap-all-dimensions] 的框架，把欧氏球面上的均匀测度换成 $\ell_p^d$ 的最优测度；为此还需证明这个测度没有原子（第二步）。各步均为 `手工推导`，第一步所用的极小极大定理是 `文献结果`（[Sion, 1958](https://doi.org/10.2140/pjm.1958.8.171)）。

记 $X=\ell_p^d$，$1/q=1-1/p$，$X^*=\ell_q^d$。对单位向量 $v$ 令 $v^*=(\operatorname{sgn}(v_i)|v_i|^{p-1})_i$。它是满足 $v^*(v)=1$ 的唯一单位泛函，$v$ 也是满足此式的唯一单位向量。映射 $v\mapsto v^*$ 连续。两个范数都严格凸，并且在 $0$ 以外可微。

**第一步，一对最优测度。** 让 $\sigma$ 与 $\pi$ 分别取遍 $X^*$ 与 $X$ 的单位球面上的博雷尔概率测度。核 $|s(v)|$ 连续，由极小极大定理，

$$
L=\max_\sigma\min_{\|v\|=1}d\int|s(v)|\,d\sigma(s)=\min_\pi\max_{\|s\|=1}d\int|s(v)|\,d\pi(v).
$$

紧球面上的概率测度构成弱紧凸集，所以两个极值都能取到。取 $\sigma$ 为均匀测度可知 $L>0$。取定最优的 $\sigma$ 与最优的 $\pi$，令 $w=d\,\pi$。带符号的坐标置换是 $X$ 与 $X^*$ 的等距，对它们取平均后可设 $w$ 在其下不变。记 $W(s)=\int|s(v)|\,dw(v)$，则 $W(s)\le L\|s\|$。[@rem-appe-lp-radius-projection-gap] 中关于随机泛函的迹估计适用于 $\sigma$，因为把球面分成小块就能用有限支撑的测度逼近 $\sigma$。由此 $L\le\lambda(X)$。算子 $x\mapsto\int v^*(x)\,v\,dw(v)$ 与所有带符号的置换交换，所以是恒等的数乘。它的迹为 $\int v^*(v)\,dw=d$。于是

$$
x=\int v^*(x)\,v\,dw(v)\qquad(x\in X).
$$

又有 $\int\!\int|s(v)|\,dw\,d\sigma=L$。因此 $\sigma$ 集中在紧集 $S=\{s:\|s\|=1,\ W(s)=L\}$ 上，并且对 $w$ 的支撑中的每个 $v$ 有 $\int|s(v)|\,d\sigma(s)=L/d$。

**第二步，$w$ 没有原子。** 设 $w(\{v_0\})=\kappa>0$。取 $s\in S$。若 $s(v_0)=0$，取 $t\in X^*$ 使 $t(v_0)=1$。对 $\epsilon>0$，由凸性 $W(s+\epsilon t)+W(s-\epsilon t)\ge2L+2\kappa\epsilon$；而 $X^*$ 的范数在 $s$ 处可微，左边至多为 $L(\|s+\epsilon t\|+\|s-\epsilon t\|)=2L+o(\epsilon)$。这不可能，所以对所有 $s\in S$ 有 $s(v_0)\ne0$，再由紧性，$|s(v_0)|$ 在 $S$ 上有正的下界。于是 $v_0$ 有一个凸邻域，每个 $s\in S$ 在其上不变号。在这个邻域上 $v\mapsto\int|s(v)|\,d\sigma(s)$ 是线性函数。它不小于 $\tfrac Ld\|v\|$，并在 $v_0$ 处等于 $\tfrac Ld$。取不与 $v_0$ 平行的 $z$ 和小的 $\epsilon>0$，则 $\|v_0+\epsilon z\|+\|v_0-\epsilon z\|\le2=\|(v_0+\epsilon z)+(v_0-\epsilon z)\|$，与严格凸矛盾。

**第三步，$L>1$ 与相交的球。** 设 $\|s\|=1$，$x$ 是满足 $s(x)=1$ 的单位向量。则 $1=\int v^*(x)s(v)\,dw\le W(s)\le L$。特别地 $W(s)>0$。若 $L=1$，则对几乎每个满足 $s(v)\ne0$ 的 $v$ 有 $|v^*(x)|=1$，即 $v=\pm x$。由第二步，这样的 $v$ 构成零测集，故 $W(s)=0$，矛盾。所以 $L>1$。

存在常数 $E<L$ 具有以下性质：若有限个点 $x_i\in X$ 与半径 $r_i>0$ 满足 $\|x_i-x_j\|\le r_i+r_j$，则有 $c\in X$ 使所有 $\|x_i-c\|\le Er_i$。取 $c$ 使 $R=\max_i\|x_i-c\|/r_i$ 最小，把它平移到 $0$，并设 $R>1$。由最优性和卡拉泰奥多里定理，有至多 $d+1$ 个取到最大值的指标、满足 $s_i(x_i)=Rr_i$ 的单位泛函 $s_i$ 和权 $\alpha_i>0$，使 $\sum_i\alpha_i=1$ 且 $\sum_i\alpha_is_i=0$。以下只看这些指标。令 $\beta(v)=\max_i(v^*(x_i)-r_i)$，它关于 $v$ 连续。因为 $|v^*(x_i-x_j)|\le r_i+r_j$，所以 $|v^*(x_i)-\beta(v)|\le r_i$。因此

$$
R\sum_i\alpha_ir_i=\sum_i\alpha_is_i(x_i)=\int\sum_i\alpha_i\bigl(v^*(x_i)-\beta(v)\bigr)s_i(v)\,dw\le\sum_i\alpha_ir_iW(s_i)\le L\sum_i\alpha_ir_i ,
$$

即 $R\le L$。假设有一列配置使 $R\to L$。由 $Rr_j=\|x_j\|\le\|x_i\|+r_i+r_j$ 得 $r_j\le\frac{R+1}{R-1}r_i$，所以把最大半径缩放为 $1$ 后，所有半径都留在 $(0,1]$ 的一个紧子集中，所有点也保持有界。有子列收敛到 $R=L$ 的配置，其中极限权为 $0$ 的指标略去。此时所有不等式都取等号。对几乎每个满足 $s_i(v)>0>s_j(v)$ 的 $v$，这给出 $v^*(x_i-x_j)=r_i+r_j\ge\|x_i-x_j\|$，所以 $v$ 是 $x_i-x_j$ 方向的单位向量。由第二步，这样的 $v$ 构成零测集。于是对几乎每个 $v$，各数 $s_i(v)$ 没有相反的符号，而 $\sum_i\alpha_is_i(v)=0$ 使它们全为零。从而 $W(s_i)=0$，矛盾。所以 $R$ 的上确界小于 $L$，并取 $E\ge1$。

**第四步，对偶流。** 设 $g$ 是有限弦图上的容许增益。同 [@rem-appe-euclidean-gap-all-dimensions] 的第二步，对每个 $v$ 有标量势 $u_v$，关于 $v$ 连续，并满足 $r_v(x,y)=v^*(g(x,y))+u_v(x)-u_v(y)\in[-1,1]$。势 $\int u_v\,v\,dw(v)$ 的残差为 $\int r_v(x,y)\,v\,dw(v)$，范数至多为 $\max_{\|s\|=1}W(s)\le L$，故 $c(X)\le L$。余下只需排除 $c(X)=L$。此时对每个 $\delta>0$ 有图与增益，其最优残差 $c_0\ge L-\delta$，并可设每条边上 $\|g(x,y)\|\le c_0\le L$。线性对偶给出反对称、每点散度为零的 $\varphi_e\in X^*$，使 $\sum_e\|\varphi_e\|=1$ 且 $\sum_e\varphi_e(g_e)=c_0$。对 $\varphi_e\ne0$ 记 $s_e=\varphi_e/\|\varphi_e\|$，以及

$$
\Delta_e=\bigl(L-W(s_e)\bigr)+\int|s_e(v)|\bigl(1-\operatorname{sgn}(s_e(v))\,r_v(e)\bigr)\,dw(v)\ge0 .
$$

由散度为零，$c_0=\sum_e\int\varphi_e(v)\,r_v(e)\,dw(v)$，即 $\sum_e\|\varphi_e\|\Delta_e=L-c_0\le\delta$。

**第五步，同一扇形中的方向一致。** 设 $y,z,z'$ 构成三角形，$\varphi$ 在 $yz$ 与 $yz'$ 上非零，$s,s'$ 是从 $y$ 到 $z,z'$ 的两条边的方向，并令 $C=g(y,z)+g(z,z')-g(y,z')$，故 $\|C\|\le1$。由 $r_v(z,z')\ge-1$ 得 $1-v^*(C)\le(1-r_v(y,z))+(1+r_v(y,z'))$。因此

$$
\Delta_{yz}+\Delta_{yz'}\ge\bigl(L-W(s)\bigr)+\bigl(L-W(s')\bigr)+\int\min\{s(v)^+,(-s'(v))^+\}\bigl(1-v^*(C)\bigr)\,dw(v).
$$

右边关于 $(s,s',C)$ 连续，并且当 $s\ne s'$ 时为正。事实上，若它为零，则 $s,s'\in S$，且对几乎每个满足 $s(v)>0>s'(v)$ 的 $v$ 有 $v^*(C)=1$。因为 $\|C\|\le1$，这样的 $v$ 至多一个，由第二步，集合 $\{s>0>s'\}$ 为零测集。测度 $w$ 是偶的，所以 $\{s<0<s'\}$ 也是零测集。于是 $L\|s+s'\|\ge W(s+s')=W(s)+W(s')=2L$，由严格凸得 $s=s'$。由紧性，对每个 $\omega\in(0,1]$ 有 $\varrho(\omega)>0$，使得只要 $\|s-s'\|\ge\omega$ 就有 $\Delta_{yz}+\Delta_{yz'}\ge\varrho(\omega)$。

取完美消去序，每条边从先消去的端点指向后消去的端点。$y$ 的后邻构成团，所以在 $y$ 处满足 $\Delta_e<\varrho/2$ 的出边方向两两相差小于 $\omega$，其余的边总质量至多为 $2\delta/\varrho$。对每个 $y$ 取一个这样的出边方向作为 $s_y$，没有时任取单位泛函，并令 $z_y$ 为满足 $s_y(z_y)=1$ 的单位向量。记 $F_y$ 为出边上 $\varphi$ 的和，它也是入边上的和。对出边与对入边的 $\sum_y\sum\|\varphi_e\|(1-s_e(z_y))$ 都等于 $1-\sum_yF_y(z_y)$，由出边的形式知这个数至多为 $\omega+4\delta/\varrho$。对 $\tau>0$，令 $\zeta(\tau)>0$ 为 $1-s(z)$ 在满足 $\|s-z^*\|\ge\tau$ 的单位 $s,z$ 上的最小值。它为正，因为 $z^*$ 是在 $z$ 处取值 $1$ 的唯一单位泛函。于是 $\sum_y\sum\|\varphi_e\|\,\|s_e-s_y\|$ 对出边与入边合计至多为

$$
\gamma=2\tau+\frac4{\zeta(\tau)}\Bigl(\omega+\frac{4\delta}\varrho\Bigr).
$$

依次选取 $\tau$、$\omega$、$\delta$，可使 $\gamma$ 任意小。

**第六步，矛盾。** 取 $\varepsilon>0$ 使 $(1+\varepsilon)E<L$，并取单纯多面体 $Q\subset X^*$ 使 $B_{X^*}\subset Q\subset(1+\varepsilon)B_{X^*}$。[@rem-appe-euclidean-gap-all-dimensions] 的第四、五步逐字适用，只把那里的界 $3\omega$ 换成 $\gamma$；它们只用到 $X^*$ 在 $Q$ 各面上的齐次利普希茨分解、散度为零和消去序。由此标签质量分成若干组。每组中粒子的标签 $s$ 与权 $\alpha_s$ 满足 $\sum_s\alpha_s=1$ 与 $\sum_s\alpha_ss=0$，所有组的总权 $B$ 至多为 $K\gamma$，$K$ 只依赖于 $Q$。若标签为 $s$ 的粒子走 $n_s$ 步，位移为 $x_s$，则 $\|x_s-x_t\|\le n_s+n_t+2(1+L)$，因为连接端点的每条边上增益的范数至多为 $L$。以半径 $n_s+1+L$ 用第三步得到中心 $c$。这一组贡献的配对为

$$
\sum_s\alpha_ss(x_s)=\sum_s\alpha_ss(x_s-c)\le(1+\varepsilon)E\sum_s\alpha_s(n_s+1+L).
$$

对所有组求和。加权步数合计至多为 $1$，故 $L-\delta\le c_0\le(1+\varepsilon)E\bigl(1+(1+L)K\gamma\bigr)$。固定 $Q$，令 $\gamma\to0$、$\delta\to0$，得 $L\le(1+\varepsilon)E<L$，矛盾。所以 $c(X)<L\le\lambda(X)$。

证明只用到范数严格凸且在 $0$ 以外可微、$d\ge2$，以及与 $X$ 的所有线性等距交换的线性算子都是数乘。$p=1$ 时范数不具备前两条性质，最优测度可以有原子。例如 $d=2$、$p=1$ 时，在四个点 $(\pm\tfrac12,\pm\tfrac12)$ 上各放质量 $\tfrac12$ 的测度就是最优的，此时 $L=1$。这里单位泛函 $(1,-1)$ 达到 $W(s)=L$，却在原子 $(\tfrac12,\tfrac12)$ 处为零；当 $X^*$ 的范数可微时，第二步排除了这种情形。

**间隙随 $p$ 的变化。** 设 $D$ 为 $X$ 与 $Y$ 的巴拿赫—马祖尔距离，则 $c(X)\le D\,c(Y)$，$\lambda(X)\le D\,\lambda(Y)$，所以 $c(\ell_p^d)$ 与 $\lambda(\ell_p^d)$ 关于 $p\in[1,\infty)$ 连续。因此在 $(1,\infty)$ 的每个紧区间上，差 $\lambda-c$ 有正的下界。$d=2,3,4$ 时，它在 $p\to1$ 时趋于 $0$，因为两项都趋于 $\lambda(\ell_1^d)$。

二维时两项还在一阶上相同。令 $a=2^{1/p}-1$，

$$
\frac{1+a}{1+a^2}\le\lambda(\ell_p^2)\le2^{1-1/p},\qquad
\lim_{p\to1^+}\frac{c(\ell_p^2)-1}{p-1}=\lim_{p\to1^+}\frac{\lambda(\ell_p^2)-1}{p-1}=\log2 .
$$

先看上界：$\ell_1^2$ 与 $\ell_\infty^2$ 等距，故 $\lambda(\ell_1^2)=1$，而 $2^{1/p-1}\|x\|_1\le\|x\|_p\le\|x\|_1$。再看下界：函数 $t\mapsto(1+t^p)^{1/p}$ 在 $[0,1]$ 上凸，并在两端与 $1+at$ 相等，所以 $a\|v\|_1+(1-a)\|v\|_\infty\ge\|v\|_p$。这里 $\|v\|_1$ 是各 $|e_i(v)|$ 之和，$\|v\|_\infty$ 是 $|v_1+v_2|$ 与 $|v_1-v_2|$ 之和的一半。因为 $\|(1,\pm1)\|_q=2/(1+a)$，这些泛函的总范数为 $2a+2(1-a)/(1+a)=2(1+a^2)/(1+a)$，迹估计给出所述的界。

由于 $c\le\lambda$，只差 $c$ 的下界。固定 $0<b<1$，令 $p=1+t$，取三点 $(\tfrac12,0)$、$(0,\tfrac12)$ 与 $-(\gamma_t,\gamma_t)$，其中 $\gamma_t=\tfrac14-\tfrac t{10}$。前两点的距离为 $D_t=2^{1/p-1}$。它们到第三点的距离的对数在 $t=0$ 处的导数为 $-\tfrac15-\tfrac34\log\tfrac43-\tfrac14\log4<-\log2$，所以对小的 $t>0$ 直径为 $D_t$。泛函 $(1,-b)$、$(-b,1)$ 与 $-(1-b)(1,1)$ 之和为零。若三点到某个中心的距离都不超过 $\rho$，把这三个泛函分别作用于三点，得

$$
1+(1-b)\Bigl(\frac12-\frac t5\Bigr)\le\rho\Bigl(2(1+b^q)^{1/q}+(1-b)2^{1/q}\Bigr).
$$

取最小的这种 $\rho$，并把三点缩放 $1/D_t$ 倍，使直径为 $1$。由 [@thm-appe-chordal-exact-doubled-radius]，$c(\ell_p^2)\ge2\rho/D_t$。因为 $b^q$ 是 $o(t)$，所得下界等于 $1+t\bigl(\log2-\tfrac{1-b}{3-b}(\tfrac25+\log2)\bigr)+o(t)$。再令 $b\to1$。

以上推导均未形式化，不计入 Lean 验证。
:::

::: {.problem #prob-appe-lp-hull-lower-dimensional-projection-gap title="较低维数的投影间隙"}
设 $d$ 为偶数，$6\le d\le22$。$\ell_1^d$ 的最优重构系数是否严格小于 $\lambda(\ell_1^d)$，即 $\kappa_d<A_d$ 是否成立（[@rem-appe-lp-radius-insertion-projection-gap]）？$d=6$ 时已知的条件见 [@rem-appe-l1-six-dimensional-strands]。$2\le d\le22$、$1\le p\le2$ 的其余参数已有结论：$p>1$ 时见 [@rem-appe-lp-low-dimensional-gap-all-exponents]，$p=1$ 时见 [@rem-appe-l1-low-dimensional-no-gap]、[@rem-appe-l1-five-dimensional-gap] 与 [@rem-appe-l1-odd-dimensional-gap]。当 $1<p<2$ 处的间隙只由紧性证明得到时，特别是 $d=2,3,4$ 时，$\lambda(\ell_p^d)-c(\ell_p^d)$ 有怎样的显式正下界？
:::
