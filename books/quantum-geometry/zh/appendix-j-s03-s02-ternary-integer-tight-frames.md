# J.3.2 三维整数紧标架与七槽有理投影 {#sec-ternary-integer-tight-frames}

在七个槽的三维像空间里，每个向量的测量权重都应为 $3/7$。一旦投影矩阵的元素都是有理数，像空间便有有理基，而这组基的 Gram 矩阵决定怎样计算长度。先看标准点积下整数列的长度和夹角能同时满足什么条件，再用七槽等权条件确定需要尝试的其他度量。[七槽问题的由来](appendix-j-s03-s01-klein64-arithmetic-index.md#sec-klein64-arithmetic-index)

## 标准点积容许哪些槽数？

把 $m$ 个整数列 $u_j$ 并成矩阵 $U$。若每列的平方长度都是 $n>0$，各方向接收相同的平方投影总量就意味着 $UU^{\mathsf T}=(mn/3)I_3$。于是三个行向量两两正交且等长。例如四面体的四列 $(\pm1,\pm1,\pm1)$ 取符号乘积为正的四种选择，二阶矩正好是 $4I_3$。加到七列时，障碍已能在模八的行平方和中看见。

::: {.theorem #thm-ternary-integer-frame-cardinalities title="三维标准整数紧标架的槽数" status="written-proof" proof="pf-ternary-integer-frame-cardinalities" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7381, comment 7426221522" request="https://github.com/the-omega-institute/trureturing-requests/issues/1499"}
对 $m\ge3$，标准欧氏三维空间存在 $m$ 个等长非零整数列组成的紧标架，当且仅当 $m\notin\{5,7,10,13\}$。允许重复列。
:::

::: {.proof #pf-ternary-integer-frame-cardinalities}
共同除尽所有坐标的因子二。若 $4\mid n$，三个平方的和模四为零会迫使每个坐标都为偶数，故只需考虑三种余类。

若 $n\equiv1\pmod4$，每列恰有一个奇坐标。令 $G_i$ 为奇坐标落在第 $i$ 行的列集，$K_i=|G_i|$，$k=(n-1)/4\bmod2$。对 $i\ne j$ 令 $e_{ij}=\sum_{a\in G_j}u_{ia}/2\bmod2$。第 $i,j$ 行点积除二再模二，给出 $e_{ij}=e_{ji}$。一列中奇数的平方为一模八，故两偶坐标除二后的和模二为 $k$。于是在第 $i$ 组中累加得到 $\sum_{j\ne i}e_{ji}=kK_i\bmod2$。第 $i$ 行的平方和模八为 $K_i+4\sum_{j\ne i}e_{ij}\equiv nK_i$。由紧性及 $n$ 为奇数，得 $K_i\equiv3m\pmod8$。当 $m=5,7,10,13$ 时，三个 $K_i$ 的和至少分别为 $21,15,18,21$，均超过 $m$。

若 $n\equiv2\pmod4$，每列恰有一个偶坐标。以 $N_i$ 计它落在第 $i$ 行的列数。其余两行的正交性给出 $N_i$ 为偶数，故 $m$ 必为偶数。对 $m=10$，每列的偶坐标平方由 $n$ 决定，模八均为零或均为四。第 $i$ 行的平方和于是满足 $10-N_i\equiv10n/3\equiv4\pmod8$。三个 $N_i$ 各至少为六，超过十列。若 $n\equiv3\pmod4$，每列的 $x,y,z$ 全奇，故 $xy+xz+yz\equiv3\pmod4$。三个行点积之和为零，迫使 $4\mid m$，再次排除上述四种槽数。

其余槽数可直接构造。三的倍数取重复的标准正交基，四与八取一组或两组四面体。十一槽的列及其重数如下。

| 列 | $(3,0,0)$ | $(1,2,-2)$ | $(1,-2,2)$ | $(1,-2,-2)$ | $(2,1,2)$ | $(2,2,1)$ |
|---|---:|---:|---:|---:|---:|---:|
| 重数 | 2 | 2 | 2 | 3 | 1 | 1 |

逐项相乘得 $n=9$ 和 $UU^{\mathsf T}=33I_3$。十六槽取 $(1,\pm2,\pm2)$ 的四种选择各三次，再取四列 $(3,0,0)$，得 $n=9$ 与 $UU^{\mathsf T}=48I_3$。两例后都可添任意组 $3e_1,3e_2,3e_3$，覆盖 $11+3r$ 和 $16+3r$ 的全部槽数（$r\ge0$）。[完整证明](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7426221522)
:::

Casazza、Lynch、Tremain 与 Woodland 已在《Integer Frames》推论 4.13 排除五列。他们在问题 4.14 中进一步询问七列、十列、十一列等槽数的存在性，也单独问了任意三列均线性无关的条件。上面的分类回答第一个问题。[原文第 10 页](https://arxiv.org/pdf/1307.4328#page=10)

## 七槽留下哪一个有理度量？

::: {.proposition #prop-seven-slot-ternary-metric title="一般七槽投影的整数度量" status="written-proof" proof="pf-seven-slot-ternary-metric" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7381, comment 7426116584" request="https://github.com/the-omega-institute/trureturing-requests/issues/1500"}
令 $Q=\operatorname{diag}(1,7,7)$。存在对角元恒为 $3/7$ 的七阶有理正交投影，当且仅当存在正整数 $n$ 和七个整数列组成的矩阵 $U$，满足
$$u_j^{\mathsf T}Qu_j=n,\qquad UU^{\mathsf T}=\frac{7n}{3}Q^{-1}.$$
此时 $P=3U^{\mathsf T}QU/(7n)$ 给出该投影的一个解。
:::

::: {.proof #pf-seven-slot-ternary-metric}
若给出投影 $P$，其秩等于迹三。在有理像空间中把点积乘以 $7/3$，得正定三元型 $q$。七列 $Pe_j$ 对此型的长度均为一。在任一有理基中记它们的坐标矩阵为 $V$、度量矩阵为 $G$。由 $P^2=P=P^{\mathsf T}$，这些列在原点积下的标架算子是像上的恒等映射，故 $VV^{\mathsf T}=(7/3)G^{-1}$。

若 $q$ 在奇素数 $p$ 处各向异性，局部对角化后可把形式写成单位块与 $p$ 乘单位块的正交直和。每个非空块的约化都各向异性，否则其非零零点由 Hensel 引理提升。三维非退化剩余型总有非零零点，故 $p$ 倍块必非空。每块取值的赋值在单位块为该块坐标最小赋值的两倍，在 $p$ 倍块则再加一。奇偶相异，故单位列的所有坐标都属于 $\mathbb Z_p$。对系数为 $p\epsilon$ 的坐标取行平方和，紧性给出 $7/(3p\epsilon)$，仅当 $p=7$ 才是整数。

三元型的相似类由偶 Clifford 四元数代数确定，其分歧处正是型各向异性的地方。由实正定性及分歧处有偶数个，只剩 $\{\infty,2\}$ 或 $\{\infty,7\}$。对应的四元数代数分别为 $(-1,-1)$ 和 $(-1,-7)$，纯四元数范数分别为 $I_3$ 和 $Q$。有理相似换基并清所有列的共同分母，把尺度吸收到平方长 $n$ 中。前面的定理排除了标准度量的七列情形。反过来，直接代入所列 $P$ 得 $P^{\mathsf T}=P$、$P^2=P$，且每个对角元为 $3/7$。[三元型与四元数](https://doi.org/10.1007/978-3-030-56694-4_5) · [分歧分类](https://doi.org/10.1007/978-3-030-56694-4_14) · [归约证明](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7426116584)
:::

### 固定一个平方长度能实现哪些槽数？

把七列推广为 $m$ 列，紧性等式便成为 $3UU^{\mathsf T}=mnQ^{-1}$。度量中出现的系数七同时约束整个标架的槽数。

::: {.proposition #prop-twisted-ternary-frame-cardinalities title="扭转度量的槽数与平方长 4032" status="written-proof" proof="pf-twisted-ternary-frame-cardinalities" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7381, comment 7426771064" request="https://github.com/the-omega-institute/trureturing-requests/issues/1506"}
对 $m\ge1$ 和 $Q=\operatorname{diag}(1,7,7)$，若 $m$ 个整数列组成紧标架且具有共同的正平方长度，则 $7\mid m$。取共同平方长度 $n=4032$ 时，这样的标架存在当且仅当 $7\mid m$ 且 $m\ge14$。
:::

::: {.proof #pf-twisted-ternary-frame-cardinalities}
先将所有列共同除尽坐标公因子。若 $49\mid n$，由 $x^2+7(y^2+z^2)=n$ 先得 $7\mid x$，再由 $-1$ 模七非平方得 $7\mid y,z$，矛盾。若 $7\nmid n$，从 $21\sum y_j^2=mn$ 得 $7\mid m$。若 $v_7(n)=1$，每个 $x_j$ 都被七整除，从 $3\sum x_j^2=mn$ 同样得 $7\mid m$。

下表以 $(t,y,z)$ 简记列 $(7t,y,z)$。每组坐标取所有独立换号，整体相反的两列只取其一。重数作用于整组。十四槽行的列最后都乘四。

| 槽数 | 生成列的 $(t,y,z)$ 与重数 | $UU^{\mathsf T}$ 对角元 |
|---|---|---|
| $14$ | $(0,6,0),(0,0,6),(2,2,2),(1,5,2),(1,2,5)$ | $(18816,2688,2688)$ |
| $21$ | $2\times(9,0,3),(6,0,18),(5,20,1),(4,20,8),(2,8,22),(0,24,0),2\times(0,0,24)$ | $(28224,4032,4032)$ |

有 $e$ 个非零坐标的生成列贡献 $2^{e-1}$ 列，交叉项成对抵消。两行各自的 $7t^2+y^2+z^2$ 分别为 $36$ 和 $576$，经上述缩放均给出 $n=4032$。因此可直接拼接这两组见证。每个整数 $r\ge2$ 都有 $r=2a+3b$，其中 $a,b$ 为非负整数，故 $m=7r$ 均可实现。

还须排除同一平方长度的七槽。因 $v_7(4032)=1$，所有 $x_j$ 都被七整除，各 $y_j^2+z_j^2$ 模七都是同一非零值。在 $\mathbb F_{49}=\mathbb F_7[i]$（$i^2=-1$）中将 $y_j+iz_j$ 除以第一项，得到七个范数一元素。两平面行正交且等长，故七个平方的和为零。这些平方均属 $\{1,-1,i,-i\}$。实部和虚部的正负项数差都被七整除，两差若都为零则总项数为偶数。因此七项全相同，第一项使它们都等于一。所有 $(y_j,z_j)$ 模七遂共线，$s_j=-z_1y_j+y_1z_j$ 都被七整除。但 $\sum s_j^2=(n/3)(y_1^2+z_1^2)$ 的七进赋值为一，矛盾。[固定范数壳的证明](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7426771064)
:::

允许平方长度变化时，唯一仍待判定的槽数是七。该情形的有理解决定半保留率实分支中拥有有理代表的个数。[实分支与有理代表的计数](appendix-j-s03-s01-klein64-arithmetic-index.md#prop-klein64-half-retention-field)
