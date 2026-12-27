# J.3.2 三维整数紧标架与七槽有理投影 {#sec-ternary-integer-tight-frames}

在七个槽的三维像空间里，每个向量的测量权重都应为 $3/7$。一旦投影矩阵的元素都是有理数，像空间便有有理基，而这组基的 Gram 矩阵决定怎样计算长度。先看标准点积下整数列的长度和夹角能同时满足什么条件，再用七槽等权条件确定需要尝试的其他度量。[七槽问题的由来](appendix-j-s03-s01-klein64-arithmetic-index.md#sec-klein64-arithmetic-index)

## 标准点积容许哪些槽数？

把 $m$ 个整数列 $u_j$ 并成矩阵 $U$。若每列的平方长度都是 $n>0$，各方向接收相同的平方投影总量就意味着 $UU^{\mathsf T}=(mn/3)I_3$。于是三个行向量两两正交且等长。例如四面体的四列 $(\pm1,\pm1,\pm1)$ 取符号乘积为正的四种选择，二阶矩正好是 $4I_3$。加到七列时，障碍已能在模八的行平方和中看见。

::: {.theorem #thm-ternary-integer-frame-cardinalities title="三维标准整数紧标架的槽数" lean="D5/S3/QuantumBounds/Designs/TernaryIntegralFrameLengths.result"}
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

逐项相乘得 $n=9$ 和 $UU^{\mathsf T}=33I_3$。十六槽取 $(1,\pm2,\pm2)$ 的四种选择各三次，再取四列 $(3,0,0)$，得 $n=9$ 与 $UU^{\mathsf T}=48I_3$。两例后都可添任意组 $3e_1,3e_2,3e_3$，覆盖 $11+3r$ 和 $16+3r$ 的全部槽数（$r\ge0$）。
:::

Casazza、Lynch、Tremain 与 Woodland 已在《Integer Frames》推论 4.13 排除五列。他们在问题 4.14 中进一步询问七列、十列、十一列等槽数的存在性，也单独问了任意三列均线性无关的条件。上面的分类回答第一个问题。[原文第 10 页](https://arxiv.org/pdf/1307.4328#page=10)

## 七槽留下哪一个有理度量？

::: {.proposition #prop-seven-slot-ternary-metric title="一般七槽投影的整数度量" status="written-proof" proof="pf-seven-slot-ternary-metric" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.2, An integer metric for unrestricted seven-slot projections" request="https://github.com/the-omega-institute/trureturing-requests/issues/1500"}
令 $Q=\operatorname{diag}(1,7,7)$。存在对角元恒为 $3/7$ 的七阶有理正交投影，当且仅当存在正整数 $n$ 和七个整数列组成的矩阵 $U$，满足
$$u_j^{\mathsf T}Qu_j=n,\qquad UU^{\mathsf T}=\frac{7n}{3}Q^{-1}.$$
此时 $P=3U^{\mathsf T}QU/(7n)$ 给出该投影的一个解。
:::

::: {.proof #pf-seven-slot-ternary-metric}
若给出投影 $P$，其秩等于迹三。在有理像空间中把点积乘以 $7/3$，得正定三元型 $q$。七列 $Pe_j$ 对此型的长度均为一。在任一有理基中记它们的坐标矩阵为 $V$、度量矩阵为 $G$。由 $P^2=P=P^{\mathsf T}$，这些列在原点积下的标架算子是像上的恒等映射，故 $VV^{\mathsf T}=(7/3)G^{-1}$。

若 $q$ 在奇素数 $p$ 处各向异性，局部对角化后可把形式写成单位块与 $p$ 乘单位块的正交直和。每个非空块的约化都各向异性，否则其非零零点由 Hensel 引理提升。三维非退化剩余型总有非零零点，故 $p$ 倍块必非空。每块取值的赋值在单位块为该块坐标最小赋值的两倍，在 $p$ 倍块则再加一。奇偶相异，故单位列的所有坐标都属于 $\mathbb Z_p$。对系数为 $p\epsilon$ 的坐标取行平方和，紧性给出 $7/(3p\epsilon)$，仅当 $p=7$ 才是整数。

三元型的相似类由偶 Clifford 四元数代数确定，其分歧处正是型各向异性的地方。由实正定性及分歧处有偶数个，只剩 $\{\infty,2\}$ 或 $\{\infty,7\}$。对应的四元数代数分别为 $(-1,-1)$ 和 $(-1,-7)$，纯四元数范数分别为 $I_3$ 和 $Q$。有理相似换基并清所有列的共同分母，把尺度吸收到平方长 $n$ 中。前面的定理排除了标准度量的七列情形。反过来，直接代入所列 $P$ 得 $P^{\mathsf T}=P$、$P^2=P$，且每个对角元为 $3/7$。[三元型与四元数](https://doi.org/10.1007/978-3-030-56694-4_5) · [分歧分类](https://doi.org/10.1007/978-3-030-56694-4_14)
:::

### 固定一个平方长度能实现哪些槽数？

把七列推广为 $m$ 列，紧性等式便成为 $3UU^{\mathsf T}=mnQ^{-1}$。度量中出现的系数七同时约束整个标架的槽数。

::: {.proposition #prop-twisted-ternary-frame-cardinalities title="扭转度量的槽数与平方长 4032" status="written-proof" proof="pf-twisted-ternary-frame-cardinalities" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.2, Frame sizes for the twisted metric at squared norm 4032" request="https://github.com/the-omega-institute/trureturing-requests/issues/1506"}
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

还须排除同一平方长度的七槽。因 $v_7(4032)=1$，所有 $x_j$ 都被七整除，各 $y_j^2+z_j^2$ 模七都是同一非零值。在 $\mathbb F_{49}=\mathbb F_7[i]$（$i^2=-1$）中将 $y_j+iz_j$ 除以第一项，得到七个范数一元素。两平面行正交且等长，故七个平方的和为零。这些平方均属 $\{1,-1,i,-i\}$。实部和虚部的正负项数差都被七整除，两差若都为零则总项数为偶数。因此七项全相同，第一项使它们都等于一。所有 $(y_j,z_j)$ 模七遂共线，$s_j=-z_1y_j+y_1z_j$ 都被七整除。但 $\sum s_j^2=(n/3)(y_1^2+z_1^2)$ 的七进赋值为一，矛盾。
:::

### 哪些平方长允许七槽框架在每个完备化上存在？

平方长 $4032$ 的七列已经在七进处受阻。固定度量 $Q=\operatorname{diag}(1,7,7)$ 后，可行平方长由两个有限素处与实处符号决定。记 $V_n$ 为七列 $U=(u_1,\ldots,u_7)$ 满足 $u_i^{\mathsf T}Q u_i=n$ 及 $UU^{\mathsf T}=(7n/3)Q^{-1}$ 所成的空间。

::: {.proposition #prop-seven-slot-adelic-shell title="七槽范数壳的局部平方类" status="written-proof" proof="pf-seven-slot-adelic-shell" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.2, Local square classes for a seven-slot norm shell" request="https://github.com/the-omega-institute/trureturing-requests/issues/1509"}
对于 $n\in\mathbb Q^\times$，$V_n$ 有阿代尔点当且仅当 $n>0$、$n/3$ 在 $\mathbb Q_2$ 中为平方且 $n$ 在 $\mathbb Q_7$ 中为平方。每个其他素数 $p$ 处的非零 $p$ 进范数全都可实现。满足这些有理局部条件的最小正整数为 $11$，最小的三的正倍数为 $51$。
:::

::: {.proof #pf-seven-slot-adelic-shell}
对 $p\ge17$，模 $p$ 的非退化三元型各向同性，其零圆锥可取射影参数 $(1,t,t^2)$。选七个不同的 $t_i$，令 $F(T)=\prod_i(T-t_i)$。若某个 $s$ 使七个 $(s-t_i)/F'(t_i)$ 同属一个非零平方类，可将它们同乘一个标量而写成 $h_i^2$。拉格朗日插值给 $\sum_i t_i^j/F'(t_i)=0$（$0\le j\le5$），因此 $\sum_i h_i^2t_i^j=0$（$0\le j\le4$）。于是七列 $h_i(1,t_i,t_i^2)$ 的范数与六个行内积全为零。对 $p>110000$ 取 $t_i=0,\ldots,6$；Weil 特征和界给所需 $s$ 的个数至少 $(p-321\sqrt p-896)/128>0$。其余素数由有限的二次剩余检验覆盖。[特征和界](https://doi.org/10.1016/j.jnt.2017.11.012) · [有限素数证书：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/90332592f3cb6770c460ca5efef8f93e9aa35f96/experiments/quantum-geometry/appendix-j-tight-frames/shell-local-conditions.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/90332592f3cb6770c460ca5efef8f93e9aa35f96/experiments/quantum-geometry/appendix-j-tight-frames/shell-local-conditions.py)

该零范数解是光滑初值。列长及行 Gram 方程间的微分关系可写成 $(B+c_iQ)u_i=0$，其中 $B$ 对称。因此 $Q^{-1}B$ 的特征线包含七个圆锥点。任三点的代表构成一组基，第四个代表在该基下各坐标非零，故 $Q^{-1}B$ 为标量。唯一关系来自取迹，删去一个冗余方程后雅可比秩为十二。对指定 $n$，取 $k\ge0$ 使 $n'=p^{2k}n\in p\mathbb Z_p$，以同一初值用多元 Hensel 引理提升到 $V_{n'}(\mathbb Z_p)$，将各列除以 $p^k$ 即可。

对 $p=3,11$，可直接在特征零的局部域取六个互异的圆锥参数，使五个权 $c/F'(t_i)$ 为平方，第六个是两项非零平方之和，故总共得到七列。对 $p=5,13$，取三条不同零线上的代表 $v_j$，每条放入 $v_j,\sqrt{-1}\,v_j$ 两列使行 Gram 为零。自伴算子若保持这三条线，由于任两条的内积非零，它在三条上的特征值相等。六列的约束因此只有迹关系。另取范数为 $n$ 的第七列，将其缩到充分小，用局部反函数定理调节前六列的范数与行 Gram，再撤销缩放。这便覆盖了七以外的所有奇素数。[四个小奇素数的节点与权](https://github.com/the-omega-institute/trureturing-experiments/blob/90332592f3cb6770c460ca5efef8f93e9aa35f96/experiments/quantum-geometry/appendix-j-tight-frames/shell-local-conditions.md)

七进处整体缩放至整且本原。若 $v_7(n)=1$，前述七槽在 $\mathbb F_{49}$ 内的计数与行二阶矩矛盾。若 $7\mid x_i$ 且 $49\mid n$，由 $-1$ 模七非平方得每列也有 $7\mid y_i,z_i$。故本原解的范数为单位，由 $n\equiv x_i^2\pmod7$ 得它是七进平方。反过来，平方长一的光滑解可缩放到任意非零平方。[七进单位解](https://github.com/the-omega-institute/trureturing-experiments/blob/90332592f3cb6770c460ca5efef8f93e9aa35f96/experiments/quantum-geometry/appendix-j-tight-frames/shell-local-conditions.md)

二进处令 $P$ 为七槽投影，$d=3/7$。在其像空间取饱和行格 $L$。该格的 Smith 因子给 $2P$ 整，且 $P$ 的分母恰为二。若 $P$ 整，$E=I-P$ 模二的每行重量必为四。其补图邻接矩阵 $J+I+E\bmod2$ 二正则且幂等，因而每个圈只能是三角形，与七个顶点矛盾。模二的 $2P$ 的各行则生成二维二元线性码，三个非零码字各有四个非零坐标；任取两基字，$10,01,11$ 各出现两次，$00$ 恰有一次。[Smith 因子与分母上界](https://github.com/the-omega-institute/trureturing-experiments/blob/90332592f3cb6770c460ca5efef8f93e9aa35f96/experiments/quantum-geometry/appendix-j-tight-frames/shell-local-conditions.md)

令 $j$ 为 $00$ 所在的槽。$w=Pe_j$ 整、$w\cdot w=d$，故 $L=\mathbb Z_2w\perp N$，而 $N$ 中的向量第 $j$ 坐标为零。$N$ 的 Gram 为 $2H$，其中 $H$ 是偶幺模二元型。把 $L$ 上的点积乘 $1/d$ 得到 $Q/n$，故 $n$ 的平方类为 $\det H$，其模八为三或七。若为七，$H$ 分裂，于是 $N$ 有各向同性整基 $u,v$，且 $u\cdot v=2b$、$b$ 为单位。投影的对角等式给 $u_i v_i=bd(1-(w_i/d)^2)$。每个 $i\ne j$ 若 $u_i$ 偶，则 $v_i$ 奇，由此式得 $w_i/d$ 奇，再得 $8\mid u_i$。由于 $u_j=0$ 而 $u$ 有四个奇坐标，$u\cdot u\equiv4\pmod8$，矛盾。故只许三的平方类。范数三的二进解由两组三角形给出，其单位度量 $\langle1,1,3\rangle$ 与 $Q/3$ 都各向同性且行列式平方类相同。实处正定性迫 $n>0$，这时三个正交基向量与四个正四面体顶点给出实解。[二进平方类的证明](https://github.com/the-omega-institute/trureturing-experiments/blob/90332592f3cb6770c460ca5efef8f93e9aa35f96/experiments/quantum-geometry/appendix-j-tight-frames/shell-local-conditions.md) · [局部三角形](appendix-j-s03-s01-klein64-arithmetic-index.md#prop-klein64-seven-slot-hasse)

要在几乎所有素处取得整点，引入齐次坐标 $h$，将固定右端都乘 $h^2$。在 $\mathbb P^{21}$ 内，上述 $h=0$ 的光滑有理点确定唯一一个定义在 $\mathbb F_p$ 上的九维几何不可约分支。十二个方程在此处对 $h$ 的导数都为零，因而存在 $dh\ne0$ 的切向量，此分支伸入 $h\ne0$ 处。删去 $h=0$ 与一个在初值非零的十二阶雅可比子式的零集，只去掉有界次数、至多八维的集合。Lang–Weil 估计给整支 $p^9+O(p^{17/2})$ 个点，删去的点为 $O(p^8)$，常数与 $p$ 无关。于是充分大的 $p$ 都在 $h=1$ 图上留下光滑点，再提升即得整点。[Lang–Weil 定理](https://doi.org/10.2307/2372655)
:::

在正整数中，允许的二进平方类密度为 $1/6$，七进平方类密度为 $7/16$。中国剩余定理给出两条件同时成立的密度 $7/96$。平方长 $11,51,4827$ 均通过判据。这些壳上的有理点与 Brauer–Manin 障碍仍待判定。允许平方长度变化时，唯一仍待判定的槽数是七。该情形的有理解决定半保留率实分支中拥有有理代表的个数。[实分支与有理代表的计数](appendix-j-s03-s01-klein64-arithmetic-index.md#prop-klein64-half-retention-field)

### 已定四列，还能怎样补齐最后三列？

前面的局部检验只依赖平方长度。若已选定四个有理方向，还可以保留它们的几何信息。取 $q=\operatorname{diag}(1,7,7)/n$，令 $v_1,\ldots,v_4$ 为四个有理 $q$-单位列。三个待补列的二阶矩算子必须等于
$$T=\tfrac73I-\sum_{i=1}^4 v_iv_i^{\mathsf T}q.$$
此算子对 $q$ 自伴且迹为三。写 $S=\operatorname{tr}((T-I)^2)/2$，$C=\det(T-I)/2$。

::: {.proposition #prop-seven-slot-genus-four-completion title="固定四列后的有理补全" status="written-proof" proof="pf-seven-slot-genus-four-completion" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.2, Rational completions of four fixed columns" request="https://github.com/the-omega-institute/trureturing-requests/issues/1520"}
若 $T$ 正定、谱简单且 $C\ne0$，这四列只有有限多个有理有序三列补全。每个补全的三个带符号内积 $(x,y,z)$ 落在光滑亏格四曲线
$$x^2+y^2+z^2=S,\qquad xyz=C$$
的仿射部分。其 Jacobian 在 $\mathbb Q$ 上同源于 $E_0\times E_1^3$，其中
$$E_0:\ V^2=(Su-1)^2-4C^2u^3,\qquad E_1:\ V^2=Su^2-1-2Cu^3.$$
该仿射曲线是否在实数和每个 $\mathbb Q_p$ 上有点，可通过有限次赋值与同余检验判定。每个仿射有理点给出的 Gram 矩阵都可用一次三次可分代数中的平方检验判定能否补全。任意七槽有理解都可重排成满足上述假设的切片。
:::

::: {.proof #pf-seven-slot-genus-four-completion}
令 $X$ 为待补列组成的方阵，$B=X^{\mathsf T}qX$。由 $XX^{\mathsf T}q=T$ 得 $X$ 可逆且 $TX=XB$。$B$ 的对角为一，三个非对角元 $x,y,z$ 给出 $B-I$ 的特征多项式 $t^3-(x^2+y^2+z^2)t-2xyz$。与 $T-I$ 比较系数即得曲线方程。

在射影坐标 $[x:y:z:w]$ 中，两曲面由 $x^2+y^2+z^2=Sw^2$ 与 $xyz=Cw^3$ 给出。简单谱保证 $S^3-27C^2\ne0$。在仿射图中，若两梯度相关，则 $x^2=y^2=z^2$，与判别式矛盾。在无穷远处的六个几何点中，$x,y,z$ 恰有一个为零，两个梯度线性无关。这个光滑 $(2,3)$ 完全交在代数闭包上连通，因而几何整。伴随公式给出典范线丛 $\mathcal O(1)$，次数六，故亏格为四。Faltings 定理给出有理点有限。它本身不给枚举这些点的高度界。[Faltings 定理](https://doi.org/10.1007/BF01388432)

寻找有理内积之前，可以先查曲线在各处是否有仿射点。实处的条件是 $S>0$ 且 $S^3>27C^2$，令 $x=y>0$、$z=C/x^2$ 即得充分性。当 $p\equiv1\pmod4$，光滑无穷远点 $(1:\sqrt{-1}:0:0)$ 附近已有仿射点。其余只须检验 $2$、小于 $67$ 且模四余三的素数，以及 $S,C$ 的既约分子或分母中的惰性素数 $p\equiv3\pmod4$。在这份清单外，模 $p$ 的光滑曲线由亏格四的 Hasse–Weil 界得到仿射点。若模 $p$ 后曲线奇异，缩放可得 $(S,C)=(3,1)$，由 $v^2+w^2=-2$ 的 $p+1$ 个解仍能构造光滑点。两种情形都可提升。清单内的素数由赋值和有限剩余类判定。例如 $S,C$ 若都是二进单位，曲线有二进点当且仅当 $v_2(S^3-27C^2)$ 是至少六的偶数。[逐素充要条件与有限证书：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/90332592f3cb6770c460ca5efef8f93e9aa35f96/experiments/quantum-geometry/appendix-j-tight-frames/fixed-four-column-completion.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/90332592f3cb6770c460ca5efef8f93e9aa35f96/experiments/quantum-geometry/appendix-j-tight-frames/fixed-four-column-completion.py)

平方长 $n=204=4\cdot51$ 通过七槽壳的局部检验。取四列 $(1,-5,-2),(8,-4,2),(8,2,4),(13,1,2)$，各列都是 $q$-单位列。$Tq^{-1}$ 正定，行列式为 $168^2$，且 $T$ 的迹为三，故能在实数上补全。令 $(X,Y,Z)=102(x,y,z)$，计算得 $X^2+Y^2+Z^2=12067$、$XYZ=171249$。三进处若最小赋值为负，一项或两项最低平方在模三不能抵消，三项同取负赋值又与乘积整矛盾。因此三数都整。乘积的三进赋值恰为一，迫使两项为单位，平方和应模三余二，而 $12067\equiv1\pmod3$。选定这四列后，三进障碍已排除有理补全。[四列的计算与实补全](https://github.com/the-omega-institute/trureturing-experiments/blob/90332592f3cb6770c460ca5efef8f93e9aa35f96/experiments/quantum-geometry/appendix-j-tight-frames/fixed-four-column-completion.md)

平方长 $396$ 的四列 $(5,7,2),(9,-3,-6),(9,-3,6),(12,0,6)$ 给出更细的区分。将内积乘 $-66$ 后，参数为 $(3142,11250)$。相关系数曲线处处有仿射点，但椭圆商 $E_0$ 的三个有理点都在仿射像外。原度量下，三根单位列在二进和七进处可以补出，三进处则受本征线范数平方类阻碍。[相关曲线与三进本征线](https://github.com/the-omega-institute/trureturing-experiments/blob/90332592f3cb6770c460ca5efef8f93e9aa35f96/experiments/quantum-geometry/appendix-j-tight-frames/fixed-four-column-completion.md) · [二进与七进的补全](https://github.com/the-omega-institute/trureturing-experiments/blob/90332592f3cb6770c460ca5efef8f93e9aa35f96/experiments/quantum-geometry/appendix-j-tight-frames/fixed-four-column-completion.md)

即使每一处都能补出真正的三根列，整体仍可失败。取平方长 $7884$ 及四列 $(4,32,10),(24,-12,30),(25,14,29),(88,2,-4)$。对两种行列式符号，实数和每个 $p$ 进域中都有补全。有限个素数由正交矩阵的光滑提升覆盖，其余素数由[亏格十三定向覆盖](#prop-seven-slot-oriented-quartic-cover)的 Hasse–Weil 界覆盖。整体障碍可在模 $79$ 看见。相关曲线的每个点给出 $E_1$ 上的三个循环点，而模 $79$ 的全部 $72$ 个有序三元组都使三点在 $E_1(\mathbb F_{79})/2E_1(\mathbb F_{79})$ 中张成二维。全局二 Selmer 群只有一维，故这些局部类无法同时来自有理数。由此，相关曲线及两条定向补全曲线都有阿代尔点，Brauer–Manin 集均为空。[四列与局部证书](https://github.com/the-omega-institute/trureturing-experiments/blob/90332592f3cb6770c460ca5efef8f93e9aa35f96/experiments/quantum-geometry/appendix-j-tight-frames/fixed-four-column-completion.md) · [二下降及 Brauer–Manin 证明](https://github.com/the-omega-institute/trureturing-experiments/blob/90332592f3cb6770c460ca5efef8f93e9aa35f96/experiments/quantum-geometry/appendix-j-tight-frames/fixed-four-column-completion.md)

两个椭圆模型的三次式判别式分别为 $16C^2(S^3-27C^2)$ 与 $4(S^3-27C^2)$，各有一个有理无穷点。取 $u=1/x$，则 $(u,(y-z)/x)$ 与 $(-u,(y+z)/x)$ 均落在 $E_1$。反过来，若 $(u,v),(-u,h)\in E_1$ 且 $u\ne0$，则 $x=1/u$、$y=(h+v)/(2u)$、$z=(h-v)/(2u)$。循环置换三坐标得到三个到 $E_1$ 的映射；$(1/x^2,(y^2-z^2)/x^2)$ 给出到 $E_0$ 的映射。这些映射在光滑射影曲线上延拓。置 $\omega=dx/[2x(y^2-z^2)]$。微分两条曲线方程可知 $\omega$ 在坐标循环下不变。从 $E_0$ 与三个 $E_1$ 拉回 $du/V$，依次得 $-4\omega$、$-2(y+z)\omega$、$-2(z+x)\omega$、$-2(x+y)\omega$。系数是 $1,x,y,z$ 的可逆线性组合，且完全交不含于任何平面，故这四条正则微分线性无关。诱导的 Jacobian 同态在微分上同构，从而给出所述同源。

对候选内积构造 $B$ 后，同一简单特征多项式给出有理可逆矩阵 $L$ 满足 $TL=LB$。$T$ 的自伴性使 $L^{\mathsf T}qL$ 与 $B$ 交换。$B$ 的中心化子为三次可分代数 $\mathbb Q[B]$，其中的矩阵都是对称的。因此全部补全恰为 $X=LF$，其中 $F\in\mathbb Q[B]$ 且 $F^2=(L^{\mathsf T}qL)^{-1}B$。这些等式同时给出 $X^{\mathsf T}qX=B$ 和 $XX^{\mathsf T}q=T$。有限个数域的直积中可逆元素至多有八个平方根。

最后，对假设的七槽解，可把二进中心槽与来自两个不同水平余类的各一槽留作最后三列。这三列独立。由七槽范数壳的局部条件，平方长在 $\mathbb Q_7$ 中为平方，故可把各列同乘一个七进标量使范数为一。由于 $-1$ 模七非平方，此时 $x^2+7(y^2+z^2)=1$ 迫使首坐标为单位、其余坐标为整，任两列的内积模七等于两首坐标之积。故三个内积在七进处均非零，在二进处与中心的两项为偶数，另一项的赋值为 $-1$。于是 $C\ne0$，且内积绝对值不全相等。算术几何平均不等式严格给出 $S^3>27C^2$，故 $T$ 正定且谱简单。有理补全的有限性针对固定的四列，所有四列取值上的有理解存在性仍开放。[三列的二进独立性](appendix-j-s03-s01-klein64-arithmetic-index.md#prop-klein64-seven-slot-stabilizer)
:::

现在让余列的单位代表取实数，只要求最后的地址概率有理。四锚不动时，可能出现多少张不同的表？

::: {.proposition #prop-seven-slot-direction-table-count title="固定四锚的有理读数表数" status="written-proof" proof="pf-seven-slot-direction-table-count" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.2, Counts of rational tables with four fixed anchors" request="https://github.com/the-omega-institute/trureturing-requests/issues/1585"}
在 $c=97/195$ 固定七个带标号的非平槽与其谱比例。四条锚线在一个正定有理三元度量中有有理代表。设任三锚独立，将四锚分成两对所得的三个交叉 Gram 子式均非零，按单位代表计算的余算子 $T$ 正定且有单谱，$C=\det(T-I)/2\ne0$。带标号的全有理表数只能为零、六、十二或可数无穷。若有一张，则其数目等于下列椭圆曲线的有理点数，其中 $S=\operatorname{tr}((T-I)^2)/2$。

$$
J:\quad Y^2=X^3+(SX+4C^2)^2 .
$$

正秩时，有理表在同一组锚的全部实表中稠密。六和十二均可在七槽内部每项概率为正的例子中达到。

已有一张有理表时，三根补线还可以作为一个整体有理，而共轭作用循环置换三根线。设 $U=(0,4C^2)$，$\phi:J\to J'=J/\langle U\rangle$，$d=\dim_{\mathbf F_3}J'(\mathbf Q)/\phi J(\mathbf Q)$。这些循环三元组出现的不同三次分裂域恰有 $(3^d-1)/2$ 个，合成域的伽罗瓦群为 $(\mathbf Z/3)^d$。若表数为六或十二，$C$ 为有理立方时恰有一个三次域，其余情形所有有理循环三元组都能在有理数上标号。

将度量 $q$ 缩放到一根有理锚代表的范数为一。令 $A$ 为锚范数的平方类生成的群，$D=Tq^{-1}$，$\delta=[\det D]$，$F=\mathbf Q(\sqrt A,\sqrt\delta)$。每张表的带号单位 Gram 域 $L$ 都包含 $F$，且 $[L:F]\le4$。在无穷纤维上，除有限张外 $[L:F]=4$。对任意固定数域 $E$，除有限张外 $L\cap E=F\cap E$。可以固定四锚，使无穷多张全正表的带号 Gram 域达到绝对次数上界 $64$。
:::

::: {.proof #pf-seven-slot-direction-table-count}
余列的正交度量记为 $H$，令 $K=q-H$。第一条余线满足 $K=0$。在其 $H$-正交平面中，限制型的 $H$-迹为零，且限制型非零，否则 $K$ 的秩至多二，与 $C\ne0$ 矛盾。因此平面上恰有两条不同的实零线，相互正交。第一条线及其余两线的次序构成光滑的方向曲线 $W$，它是 $J$ 的倍二覆盖。[方向曲线及其 Jacobian：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/90332592f3cb6770c460ca5efef8f93e9aa35f96/experiments/quantum-geometry/appendix-j-tight-frames/fixed-anchor-table-count.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/90332592f3cb6770c460ca5efef8f93e9aa35f96/experiments/quantum-geometry/appendix-j-tight-frames/fixed-anchor-table-count.py)

若两个单位代表有相同的四个锚平方读数，它们的和与差分别垂直于两组锚，且和与差相互正交。一组含三个锚就确定了射影线；两组各含两个锚时，两个法向若正交则相应的交叉子式为零。故射影线唯一。有理读数给代数坐标，唯一的射影线在共轭下不变，因而有有理代表。反之，有理方向归一化后给出有理平方律。于是所求表与 $W(\mathbf Q)$ 一一对应。有一有理点即可用它作原点，把 $W$ 识别为 $J$。重排三条相互正交的余线给出六种不同的带标号表。秩零时有理挠群的阶因而被六整除，Mazur 的分类只留下六或十二。[有理挠群分类，定理 8](https://www.numdam.org/item/PMIHES_1977__47__33_0/)

三循环在实椭圆曲线上按非零三挠点平移，因为保原点的实自同构只有正负恒等。一个换位共轭此平移为逆平移，故作 $P\mapsto s-P$，其中 $s$ 有理。它在实有序方向上没有不动点，所以 $s$ 在 $2J(\mathbf R)$ 之外。若秩为正，任一非挠有理点的偶倍生成的子群在实单位圆分量上稠密，平移 $s$ 达到另一分量。

若三根余线的范数类为 $a,b,c$，将它们的单位投影相加后取行列式，得 $abc=\delta$。锚的非正交图连通，每条余线又与某个锚非正交，沿边的带号 Gram 元可以依次恢复所有范数平方根，故 $L=F(\sqrt a,\sqrt b)$。有理换基只使 $\det D$ 乘以平方，更换单位锚只使范数类与 $\delta$ 同乘 $A$ 中的元素。要把一条余线的范数类指定为 $s$，在 $W$ 上加入 $q(v)=s z^2$。在代数闭包上取 $H=I$，使 $K$ 对角化，三个互异特征值和为零。锥 $K(v)=0$ 与 $q(v)=H(v)=0$ 横截于四点。在这些点，$W$ 的分歧二次式非零，因为三个特征值的 Vandermonde 行列式非零。四点各有两个原像，所以二覆盖有八个简单分歧点，几何连通且亏格五。Faltings 定理使每个固定 $s$ 只对应有限张表。若次数下降，或与 $E$ 的交扩大，$a,b,c$ 之一便落入由锚、$\delta$ 和 $E$ 的有限多个二次子域确定的有限平方类集。在三对正交槽的参数化中取 $(1:2),(1:4),(1:8)$，固定中心与每对的首线。此时 $F=\mathbf Q(\sqrt{15},\sqrt{19},\sqrt{31},\sqrt{79})$ 为十六次。该纤维有一张有理表，Jacobian 有无限阶点。与某个锚正交在第一余线锥上至多给两点，故删去含零读数的有限张后，仍有无穷多张达到次数 $64$。[分歧计算与全正六十四次的整数射线证书](https://github.com/the-omega-institute/trureturing-experiments/blob/90332592f3cb6770c460ca5efef8f93e9aa35f96/experiments/quantum-geometry/appendix-j-tight-frames/fixed-anchor-table-count.md)

取一张有理表作原点。[三根线的循环置换](#prop-seven-slot-four-cycle-rational-table)是沿 $U$ 或 $-U$ 平移，故忘去第一根线的选择就是 $\phi$。点 $P'\in J'(\mathbf Q)$ 的任一原像 $P$ 给出特征 $\sigma\mapsto\sigma P-P\in\langle U\rangle$。更换原像保持特征，恰有有理原像时特征为零。给循环三元组指定第一根线即可恢复标号，故特征核的不动域分裂三根线。两个非零特征同核恰当它们互为非零倍数。由此得到三次域的个数，各特征共同给出的伽罗瓦群是这个 $d$ 维空间的对偶。

令 $y=Y-SX-4C^2$，$a=2S$，$b=8C^2$，则 $J$ 的方程为 $y(y+aX+b)=X^3$。光滑三次 $m^3-t^3-a m t e-b e^3=0$ 以 $[m:t:e]=[1:1:0]$ 为原点。在 $e=1$ 上，$(m,t)\mapsto (mt,t^3)$ 是到 $J$ 的三同源，其在 $U$ 与无穷远点上的纤维之差为 $t/e$ 的除子。因此其对偶核为 $\langle U\rangle$，该映射就是 $\psi:J'\to J$。它的三个无穷远原像中只有一个有理，故 $J'(\mathbf Q)/\phi J(\mathbf Q)\simeq\psi J'(\mathbf Q)/3J(\mathbf Q)$。当表数为六或十二时，$J(\mathbf Q)/3J(\mathbf Q)$ 由 $U$ 生成且阶为三。$U$ 的原像满足 $t=0,\ m^3=b$，所以 $d=1$ 恰当 $C$ 为立方，其余情形 $d=0$。

取 $v=(2,1,-1)^t$ 与中心线 $(1,1,1)^t$。另六列分别为 $v$ 和 $w$ 的三个循环坐标置换，各自归一化。当 $w=(-2,17,-1)^t/7$，依序将中心、$v$ 和 $v$ 的第一次循环置换留作余列，所得 $J$ 的极小模型系数为 $[1,0,0,-1196,15760]$。当 $w=(-2,7,1)^t/3$，将中心、$v$ 和 $w$ 的第一次循环置换留作余列，系数为 $[1,0,0,-4393456,-140558080]$。这里的置换是 $(x,y,z)\mapsto(z,x,y)$。两例的秩均为零，挠群分别为六阶循环群、六阶循环群与二阶群之积。第二例沿余算子的有理本征线作轴对称给出两组不同的无序补全，各自六种排序都有正读数。证明笔记的程序逐项核对紧性、锚子式、非零读数与挠群；两条曲线的秩零由二下降给出。[尖锐性实例与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/90332592f3cb6770c460ca5efef8f93e9aa35f96/experiments/quantum-geometry/appendix-j-tight-frames/fixed-anchor-table-count.md)

六表例中 $C=-1/27$，其方向三次式 $8x^3-618x^2+307x-34$ 模三不可约，判别式为 $62426^2$，根域判别式为 $91^2$。它给出唯一的非平凡分裂域。十二表例中 $C=-7/81$，故每个有理循环三元组都有有理标号。
:::

固定四列时，概率表可以在二次域上出现。若只固定其中三列，以及第四列到一个中心列的内积，第四列就可沿圆移动。对整个圆给出一个补全公式需要多大的函数域扩张？

::: {.proposition #prop-seven-slot-leaf-family title="第四列沿圆变化时的泛型补全" status="written-proof" proof="pf-seven-slot-leaf-family" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.2, Generic completions of a fourth column moving on a circle" request="https://github.com/the-omega-institute/trureturing-requests/issues/1549"}
在上述平方长 $7884$ 的四列中，任选一根为活动列，再从其余三根中任选一根为中心，保留原有符号的三角形内积与活动列到中心的内积。以 $t$ 有理参数化所得圆。反转三角形的内积乘积符号后，带有理点的叶圆仅余活动列与中心标号为 $(1,2),(3,4),(4,3)$ 的三种。对原号十二条圆和这三条反号圆，最后三条有序射影方向的泛型补全曲线 $W/\mathbf Q(t)$ 都有周期二、指数四。能在函数域上给出补全的最小扩张次数为四。扩张常数域至 $k=\overline{\mathbf Q}$ 后，Jacobian 的截面群仍为 $\operatorname{Jac}(W)(k(t))\simeq\mathbf Z/3$，其椭圆曲面的几何 Picard 数为 $32$。 对有理参数，若特化的补全曲线与第一余线锥均光滑，且在每个完备化上都有有序补全，则该纤维的指数为一或二。

反号 $(1,2)$ 和 $(3,4)$ 在整条圆上都没有全有理概率表。若反号 $(4,3)$ 有这样的表，其带号 Gram 系数域在二处含有 $\mathbf Q_2(\sqrt2,\sqrt5)$，故全局次数至少为四。 四根锚的六条边中任选四条，若两条缺边相交，所得十二种图都是三角形加一条悬边。无论参数高度与三角符号如何，任何全有理概率表的七个活跃槽都有 $49$ 个严格正的有向读数。两条缺边不相交的三种图见[四环判据](#prop-seven-slot-four-cycle-rational-table)。

给定圆上的既约参数 $t=a/b$（$b>0$），记 $H(t)=\max(|a|,b)$，并令 $H(\infty)=1$。对每条圆，$H(t)\le B$ 且三条余线在所有完备化中可补全的有理参数至多有 $O((1+\log B)^M)$ 个，其中 $M$ 只依赖该圆。对原号活动列 $3$、中心 $4$，可取 $M=1$。在任意高度，该圆的行列式至多剩八个候选扭转。在十五条圆各自固定的坐标中，$H(t)\le2000$ 时没有全有理概率表。在这一高度范围内，除原锚外，唯一处处局部可补全的参数是原号圆 $(4,3)$ 上的 $t=57/1762$。固定这四根锚，全部 $64$ 个有向读数中最少恰有 $20$ 个无理数，此界可在实二次域上达到，最小定义域次数为二。
:::

::: {.proof #pf-seven-slot-leaf-family}
设中心为 $u$、活动列原值为 $w$，令 $d=u^{\mathsf T}qw$、$e=w-du$、$h=7q^{-1}(u\times w)/(6\cdot7884)$。以 $v(t)=du+((1-219t^2)e+2th)/(1+219t^2)$ 替换 $w$，得四列矩阵 $V_t$。写 $D=7q^{-1}/3-V_tV_t^{\mathsf T}$、$H=D^{-1}$、$K=q-H$。后三条射影线须两两 $H$-正交，且 $K$ 在各线上为零。给定第一条 $[\ell]$，其正交平面含第二条零线的条件给出两二次曲面
$$\ell^{\mathsf T}K\ell=0,\qquad y^2=-\ell^{\mathsf T}H\operatorname{adj}(K)H\ell.$$
这条光滑交线有四次超平面除子。在每个原号圆上都有光滑特化纤维，对其 Jacobian 作二下降计算可知，每个有理二次除子类的线性系均为非分裂锥。因而这些纤维的指数为四。除子的次数在特化时保持，得到泛型指数四，并由超平面截得四次点。交线到第一条射影线所在锥的二重覆盖给有理的二次除子类，故周期为二。[周期与指数：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/de2a1164c9eb31d594414968e319223dec69e886/experiments/quantum-geometry/appendix-j-tight-frames/leaf-family-index.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/de2a1164c9eb31d594414968e319223dec69e886/experiments/quantum-geometry/appendix-j-tight-frames/leaf-family-index.gp) 对处处局部可补全的光滑有理特化，第一余线锥处处有点，由 Hasse–Minkowski 定理同构于 $\mathbf P^1$。任一有理首线的逆像都是次数二的有理除子，故指数整除二。

置 $T=Dq-I$、$z=1+219t^2$、$s=z^2\mathrm{tr}(T^2)/2$、$a=z^2\det(T)/2$。取以上二次曲面束的行列式，就得到 Jacobian 的模型
$$Y^2+2sXY+8a^2z^2Y=X^3.$$
$s,a$ 都是四次多项式。$az$ 的六个单根给 $I_6$ 纤维，$J=s^3-27a^2z^2$ 的十二个单根给 $I_1$ 纤维，无穷远良约化。此时 $h^{1,1}=40$。零截面、一般纤维和可约纤维分量生成秩 $2+6\cdot5=32$ 的平凡格，所以几何截面秩至多八。高度公式要求每个非零挠截面在六个 $I_6$ 分量上的贡献之和至少为八。二阶截面每处贡献零或 $3/2$，达不到允许的高度值。三阶截面必须在六处各贡献 $4/3$。挠群嵌入分量群直积，因而恰由 $(0,0)$ 生成。[椭圆曲面：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/de2a1164c9eb31d594414968e319223dec69e886/experiments/quantum-geometry/appendix-j-tight-frames/leaf-elliptic-surface.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/de2a1164c9eb31d594414968e319223dec69e886/experiments/quantum-geometry/appendix-j-tight-frames/leaf-elliptic-surface.py) · [截面高度](https://doi.org/10.14992/00009994)

在每一族，$J$ 不可约，且在一个良素数处有十一次因子。十一循环的非平凡有理线性表示至少需要十维，因此其适当幂固定全部截面，同时仍循环十一个根。对偶三同源下降仅在 $J$ 的十二根有支撑。对上述循环取共轭后，十二个赋值指数必须相同，对偶像便由对偶核生成。因此模三的几何截面群嵌入第一下降的六个赋值，即 $az$ 各根处的指数。所有截面都降到这六根的分裂域：该域上的 Galois 作用模三恒等，而自由格的模三主同余子群无挠，三阶挠点也由其模三类区分。

六根的 Galois 群为 $S_4\times C_2$。在每族的一个完全分裂素数处，比较 $J$ 的两个不同剩余根的下降值，可消去未知的常数因子。所得三次剩余关系区分四次因子中的一对根，也区分二次因子的两根。对换分别作用于这两组根，迫前四个指数相等，后两个相等。六指数和为零模三，故它们全相等，第一下降像由既有三挠占满。几何秩为零，Shioda–Tate 公式给 Picard 数 $32$。[三同源下降与几何秩零：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/de2a1164c9eb31d594414968e319223dec69e886/experiments/quantum-geometry/appendix-j-tight-frames/leaf-elliptic-surface.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/de2a1164c9eb31d594414968e319223dec69e886/experiments/quantum-geometry/appendix-j-tight-frames/leaf-elliptic-surface.py)

对于反号圆，令 $Q$ 为按中心排首的三锚 Gram。给定中心内积 $d$，叶为有理单位列的条件是中心正交平面的二元型表示 $1-d^2$；十二种选择中九种有有限处障碍，另三种有有理点。以这些点参数化圆，上述行列式模型与水平下降仍然成立。每条反号圆也有第一余线锥不分裂的特化。次数二类的线性系就是该锥，而所有 Jacobian 有理点都可二除，故其他有理二次类的线性系与它同构。由超平面截面得到指数四。[反号圆的有理点与指数：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/de2a1164c9eb31d594414968e319223dec69e886/experiments/quantum-geometry/appendix-j-tight-frames/leaf-family-index.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/de2a1164c9eb31d594414968e319223dec69e886/experiments/quantum-geometry/appendix-j-tight-frames/leaf-family-index.gp)

三锚的度量已经区分这三条反号圆。依次取 $(1,2),(3,4),(4,3)$，三元型的偶 Clifford 代数各有一个有限分歧素数，分别为 $181,19,2$。在前两处写各向异性度量为 $U\perp pV$。对紧标架恒等式的 $V$ 块乘 $pV$ 并取迹模 $p$，得 $3e\equiv7\dim V\pmod p$，其中 $e$ 是范数赋值为奇的射线数。四个单位锚使 $e\le3$，而 $\dim V$ 为一或二，两处同余均无解。最后一型与标准三平方相似。对本原方向 $v$，矩阵 $2vv^{\mathsf T}/(v^{\mathsf T}v)$ 在二处为整。模 $16$ 将三条余线的矩阵和与锚的剩余量比较，所得余线范数平方类相对于单位锚只可能是 $\{1,5,2\}$ 或 $\{1,5,10\}$。每条余线与某个锚内积非零，故带号读数可恢复相应范数的平方根。 [反号叶圆的有限分歧与模十六检验：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/5c0495f74afc62a8405af1b667334cf12b680978/experiments/quantum-geometry/appendix-j-tight-frames/reversed-leaf-circles.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/5c0495f74afc62a8405af1b667334cf12b680978/experiments/quantum-geometry/appendix-j-tight-frames/reversed-leaf-circles.py)

把活动列的分母写为 $z=1+kt^2$。原号取上述 $k=219$，反号取来源中各自固定的有理基点与参数。令 $f$ 为 $z^2\det(Dq)$ 的本原整多项式部分（反号用 $Q$ 代替 $q$）。十五个 $f$ 都是无重根四次，其零点与 $z$ 的零点、$Dq$ 的特征值碰撞点均相离。在有限个坏素数以外，若 $p\mid b^4f(a/b)$，则 $D$ 约化为秩二且 $Dq$ 谱单。若行列式赋值为奇，三条本原余线将约化为非退化二平面内三条非零范数的两两正交直线，所以赋值必偶。于是 $f(t)$ 只落在有限多个有理平方类 $d$ 中。扭转 $d y^2=f(t)$ 有亏格一，有有理点时其 Mordell–Weil 格中的典范高度随格点距离的平方增长。由二次映射 $t$ 的高度比较，秩为 $r$ 的扭转至多贡献 $O((1+\log B)^{r/2})$ 个参数。相加即得上界。[有限个平方类与对数计数：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/de2a1164c9eb31d594414968e319223dec69e886/experiments/quantum-geometry/appendix-j-tight-frames/leaf-determinant-twists.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/de2a1164c9eb31d594414968e319223dec69e886/experiments/quantum-geometry/appendix-j-tight-frames/leaf-height-sieve.py)

零读数意味着两列正交。四锚之间的内积分子在有理射影参数处均不为零。两根余线正交则三根余线的单位 Gram 减 $I$ 后行列式为零，但 $z^2\det(Dq-I)$ 是不可约四次式。对于锚 $a$ 与余线，置 $M=Dq$、$g=\det M$，在 $a^{\perp_q}$ 上限制二元型 $q-D^{-1}$。其负行列式要为平方，故 $d=[g]$ 的正平方自由代表必须使 $dz^2g$ 和 $-dz^2\det(q)\,a^{\mathsf T}q(M^2-2M+gI)a$ 在同一参数处都为平方。秩二约化与两四次式的结式将 $d$ 限于有限集。对十五条叶圆的四个锚逐一检验两个射影坐标图，只有原号活动列 $2$、中心 $4$ 的中心锚余下十六类。模 $137^2$ 和 $1319^2$ 的平方条件各排除八类，故七槽内每项都严格为正。[零读数：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/de2a1164c9eb31d594414968e319223dec69e886/experiments/quantum-geometry/appendix-j-tight-frames/leaf-zero-readings.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/de2a1164c9eb31d594414968e319223dec69e886/experiments/quantum-geometry/appendix-j-tight-frames/leaf-zero-readings.gp) · [局部检验程序](https://github.com/the-omega-institute/trureturing-experiments/blob/de2a1164c9eb31d594414968e319223dec69e886/experiments/quantum-geometry/appendix-j-tight-frames/leaf-zero-readings.py)

对原号 $(3,4)$，取本原整四次式 $f$ 的符号使 $\det(Dq)$ 的平方类为 $219f(t)$。秩二约化和结式把正平方自由代表的素因子限制在十六个素数内。在 $2,3,7,11,23,73,331$ 检验扭转的局部点和首条余线锥，$2^{16}$ 个正因子中只留下十六个。相应 Jacobian 的有理扭群均平凡。PARI/GP 2.15.4 带 Cassels–Tate 配对的二下降给出十二条扭转的秩上界为一，另两条的秩上界为二，最后两条的秩为零。秩零的两条若有有理点，双覆盖对合将给出第二个有理点，因为四次式不可约、有理分歧点不存在。这与平凡的有理 Jacobian 群矛盾。十六条行列式曲线在实处及每个素处均有点，故这两条各给出一个非平凡的二挠 Tate–Shafarevich 类。对各自的 Jacobian $J_d$，二 Selmer 群与 Cassels 配对的秩均为二。有理点群平凡，故 $\operatorname{Sha}(J_d)[2]$ 的维数为二，且其中没有可被二除的非零类。因此 $\operatorname{Sha}(J_d)[2^\infty]\simeq(\mathbf Z/2)^2$。另六条扭转的 Jacobian 秩上界为一。用四次协变量把扭转曲线映到其 Jacobian，曲线上任一有理点的二下降像都是同一个类 $\xi_d$，而有理点的下降像落在 Cassels–Tate 配对的核中。同一计算给出这个一维的核；对每条扭转，都有一个模平方的剩余特征在核上平凡而在 $\xi_d$ 上取 $-1$，因此这六条也没有有理点。这一段的秩上界、二 Selmer 群与配对都是 PARI/GP 的计算结果，未经独立方法复核。余下至多八条的秩上界均至多二，代入格点计数便得 $O(1+\log B)$。其中能否补出三条有理方向仍须判定。[行列式扭转：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/de2a1164c9eb31d594414968e319223dec69e886/experiments/quantum-geometry/appendix-j-tight-frames/leaf-determinant-twists.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/de2a1164c9eb31d594414968e319223dec69e886/experiments/quantum-geometry/appendix-j-tight-frames/leaf-determinant-twists.gp) · [Cassels–Tate 核的复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/de2a1164c9eb31d594414968e319223dec69e886/experiments/quantum-geometry/appendix-j-tight-frames/leaf-determinant-twists-cassels.sh)

在 $H(t)\le2000$ 的 $72\,995\,280$ 个带标号参数中，对行列式齐次四次值除尽坏素因子后，余数须为平方。除十二条原号圆共有的原锚外，仅三个有限参数通过此筛。$(2,3,1/106)$ 的第一余线锥在 $13$ 处无点，$(4,2,-14/25)$ 的方向四次在 $5$ 处无点，所有无穷参数也各有局部障碍。原锚已有全局障碍。剩下的 $(4,3,57/1762)$ 在每个完备化都有补全。其补全曲线同构于 $y^2=\phi(x)$，且 $\phi=mL^2+\mathcal H\mathcal G$，其中 $m<0$ 为整数，$L$ 为一次式，$\mathcal H,\mathcal G$ 为二次式。在有理点处 $\mathcal H(x)\mathcal G(x)$ 是 $\mathbf Q(\sqrt m)$ 的范数，故各处 Hilbert 符号满足 $(m,\mathcal H(x))_v=(m,\mathcal G(x))_v$。该符号在 $257$ 处为 $-1$，在其他各处为 $+1$，与乘积公式矛盾，所以补全曲线在有理数上无点。固定有理首线后，其余两线可在实二次域上共轭，五条已定线各自到这对共轭线给出两条无理边，合计二十个有向读数。没有有理首线时，三组平方读数的消元给出至少二十四个。[高度筛与端点：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/de2a1164c9eb31d594414968e319223dec69e886/experiments/quantum-geometry/appendix-j-tight-frames/leaf-height-sieve.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/de2a1164c9eb31d594414968e319223dec69e886/experiments/quantum-geometry/appendix-j-tight-frames/leaf-height-sieve.py) · [端点复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/de2a1164c9eb31d594414968e319223dec69e886/experiments/quantum-geometry/appendix-j-tight-frames/leaf-height-endpoint.gp) · [原锚的障碍：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/90332592f3cb6770c460ca5efef8f93e9aa35f96/experiments/quantum-geometry/appendix-j-tight-frames/direction-quartic-reciprocity.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/90332592f3cb6770c460ca5efef8f93e9aa35f96/experiments/quantum-geometry/appendix-j-tight-frames/direction-quartic-reciprocity.py)
:::

在同一条叶圆上，第一条余线有时能通过一个素数处的检验，另两条却无法同时补进。把参数按高度排列，可以数出这种情形通常会遇到多少个素数。

::: {.proposition #prop-seven-slot-leaf-local-primes title="一条余线与三条余线的素数障碍" status="written-proof" proof="pf-seven-slot-leaf-local-primes" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.2, Obstructing primes for one ray and for three" request="https://github.com/the-omega-institute/trureturing-requests/issues/1549"}
在平方长 $7884$ 的十五条有理叶圆中固定一条。从其高度至多 $B$ 的正则有理参数中均匀取 $t$。以 $\omega_1(t)$ 计第一条余线在 $\mathbb Q_p$ 上不存在的素数，以 $\omega_3(t)$ 计三条有序余线在 $\mathbb Q_p$ 上无法同时补全的素数。令 $\Delta_1=1,\ \Delta_3=3/2$。当 $B\to\infty$ 时，对 $i=1,3$ 各有
$$\frac{\omega_i(t)-\Delta_i\log\log B}{\sqrt{\Delta_i\log\log B}}\ \Longrightarrow\ N(0,1).$$
因此，允许第一条余线而阻碍整组三线的素数个数，除以 $\log\log B$ 后依概率趋于 $1/2$。

对每条圆，还存在一个有限素数集，使其外每个 $p$ 都有逐参数判据。令 $f,c$ 为 $\det(DQ),\det(DQ-I)$ 的本原整四次分子。对正则参数 $t=(a:b)\in\mathbf P^1(\mathbf Q_p)$ 取本原整代表，令 $F(a,b)$ 为 $f$ 的四次齐次化。三条方向可同时补全，当且仅当 $v_p(F(a,b))$ 为偶数，且当 $t$ 约化到 $c$ 的一个根时，该处第一锥的两条直线在剩余域分裂。
:::

::: {.proof #pf-seven-slot-leaf-local-primes}
记 $Q$ 为三锚度量，$D$ 为残差，$H=D^{-1}$，$K=Q-H$。第一余线落在锥 $\ell^{\mathsf T}K\ell=0$ 上，三条有序余线再要求 $-\ell^{\mathsf T}H\operatorname{adj}(K)H\ell$ 为平方。Loughran–Sofos 的局部可解性定理把正态分布的常数写成各闭点的贡献之和。每处贡献等于剩余 Galois 群中未固定任何重数一几何分支的元素比例。[Loughran–Sofos 定理 1.2](https://doi.org/10.1007/s00029-021-00645-2)

设 $f,c$ 分别为 $\det(DQ),\det(DQ-I)$ 的四次分子。十五组中它们都是相异的不可约四次式。第一锥的四元数类恰在这两个闭点有非平凡留数，两个二次分裂域各给贡献 $1/2$。完整三线在 $f$ 处只允许偶分歧指数，贡献为一。在 $c$ 处，锥分成两条共轭线，方向方程的平方根也在同一二次域分裂。交换两线的元素无法固定重数一分支，因为锥节点的局部方程 $xy=\pi$ 迫以节点为中心的分支重数至少为二。故此处仍贡献 $1/2$。在叶参数分母的零点，剩余矩阵 $-H\operatorname{adj}(K)H$ 给出剩余域上一个一次式的平方，两个分支均已定义。其余纤维有 Galois 保持的重数一分支。将两个常数代入分布定理，再将两个计数除以 $\log\log B$ 取差，即得结论。[十五组留数与纤维：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/10340af5253dc223958e3c54feaff2d01b21b730/experiments/quantum-geometry/appendix-j-tight-frames/leaf-circle-residues.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/10340af5253dc223958e3c54feaff2d01b21b730/experiments/quantum-geometry/appendix-j-tight-frames/leaf-circle-residues.py)

在 $f$ 的根圆盘，秩二约化引理排除奇赋值。反过来，若 $v_p(F(a,b))=2m>0$，整可逆变换把 $D$ 写成 $D_2\oplus p^{2m}u$，其中 $D_2$ 酉模、$u$ 为单位。把余线的第三个坐标按 $p^m$ 缩放后，$H$ 合同于酉模型，新的 $H^{-1}K$ 与 $DQ-I$ 相似。它的三个剩余本征值互异、非零且和为零，故平方也互异，两个二次式的约化是光滑的亏格一曲线。这条曲线在剩余域上有点，可以提升；第二式只差一个平方因子。齐次式 $F$ 在 $b=0$ 也有定义，排除首系数的素因子后，无穷远属于良圆盘。

在 $c$ 的根圆盘，若两线不分裂，第一锥的剩余点只能在 $K$ 的核上，而第二式在核上取非平方值。若两线分裂，则有同时满足两式的光滑剩余点。活动列的分母为零处有分裂的锥分量，$I_1$ 纤维有光滑点，其余良纤维由有限域上的亏格一曲线给点。排除有限多个使这些约化改变的素数，光滑提升即得判据。[秩二约化引理与逐素数判据](https://github.com/the-omega-institute/trureturing-experiments/blob/10340af5253dc223958e3c54feaff2d01b21b730/experiments/quantum-geometry/appendix-j-tight-frames/leaf-circle-residues.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/10340af5253dc223958e3c54feaff2d01b21b730/experiments/quantum-geometry/appendix-j-tight-frames/leaf-circle-residues.py)
:::

对给定的叶参数，还可以直接判断第一条余线能否取为有理方向。所需的两个变量只是残差在谱值零与一处的行列式。

::: {.proposition #prop-seven-slot-leaf-norm title="叶圆上第一条有理余线的范数判据" status="written-proof" proof="pf-seven-slot-leaf-norm" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.2, A norm test for the first rational ray on a leaf circle" request="https://github.com/the-omega-institute/trureturing-requests/issues/1549"}
对上述十五条叶圆中的任一条，写 $G=\det(DQ),\ U=\det(DQ-I)$，以 $A$ 表示三个固定锚的帧算子。置
$$d_*=-\det Q\det((4/3)I-A),\qquad e_*=\det Q\det((7/3)I-A).$$
存在常数四元数类 $B_0$，使第一余线锥的 Brauer 类为 $B_0+(G/d_*,U/e_*)$。椭圆扭转 $w^2=G/d$ 恰在 $d=d_*$（模有理平方）时消去第一锥的所有留数。十五条这样选出的椭圆曲线分别在一个奇素数处无点。
:::

::: {.proof #pf-seven-slot-leaf-norm}
令 $D_0=((7/3)I-A)Q^{-1}$，$K_0=Q-D_0^{-1}$。加入叶列 $v$ 后，$D=D_0-vv^{\mathsf T}$。置 $u=D_0^{-1}v$，$l=G/\det(D_0Q)$。对角块为 $K_0,l$、非对角块为 $u$ 的同一个四元型，分别按两种顺序取 Schur 补，得到 $K\perp\langle l\rangle\simeq K_0\perp\langle m\rangle$，其中 $m=U/\det(D_0Q-I)$。写 $\delta=\det K_0$，比较两边的 Hasse 不变量可得两锥的偶 Clifford 类相差 $(-\delta l,\delta m)=(G/d_*,U/e_*)$，这给出 $B_0=[C(K_0)]$。在 $U=0$ 处，该符号的留数是 $G/d_*$ 的非平凡平方类。每个 $U$ 的四次分子都有伽罗瓦群 $S_4$，其一个根生成的域不含二次子域。因此 $w^2=G/d$ 在 $U=0$ 处消去留数迫 $d/d_*$ 在有理数中已是平方。在 $G=0$ 处的二重分歧自动消去留数。原号叶 $1,2,3,4$ 对应的特殊扭转分别由素数 $43,23,23,5$ 排除。三条反号叶圆依 $(1,2),(3,4),(4,3)$ 分别由 $181,19,241$ 排除，检验覆盖四次齐次式的两个局部坐标图。[留数、唯一扭转与局部证书：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/10340af5253dc223958e3c54feaff2d01b21b730/experiments/quantum-geometry/appendix-j-tight-frames/leaf-circle-residues.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/10340af5253dc223958e3c54feaff2d01b21b730/experiments/quantum-geometry/appendix-j-tight-frames/leaf-circle-residues.py)
:::

具体地，在一个正则有理参数处取 $d$ 为 $G$ 的平方类。若 $B_0$ 的某个分歧处在 $F=\mathbb Q(\sqrt{d/d_*})$ 中分裂，第一条有理余线就已被排除。若每个分歧处在 $F$ 中均不分裂，可写 $B_0=(d/d_*,b_0)$，第一余线有理恰好要求 $U/(e_*b_0)$ 是 $F$ 到 $\mathbb Q$ 的范数。

## 四面体顶点上的四个根

把 $(x,y,z)$ 分别与立方体的四个角 $(1,1,1),(1,-1,-1),(-1,1,-1),(-1,-1,1)$ 作内积，所得四个数记为 $r_1,r_2,r_3,r_4$。这四个角组成一个正四面体，重排顶点给出前述八槽四点作用的同一个置换群。四个根也保留了内积的符号，例如 $x=(r_1+r_2)/2$。[八槽中的四点作用](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#thm-klein64-octant-holonomy)

::: {.proposition #prop-seven-slot-quartic-cover title="四次分裂覆盖与完整实自同构群" status="written-proof" proof="pf-seven-slot-quartic-cover" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.2, The quartic splitting cover and its full real automorphism group" request="https://github.com/the-omega-institute/trureturing-requests/issues/1528"}
在 $S>0,\ C\ne0,\ S^3>27C^2$ 时，令 $L=x^2y^2+y^2z^2+z^2x^2$。相关系数曲线到 $L$ 直线的覆盖是下列四次式的 $S_4$ 分裂覆盖，其次数为 $24$。
$$s^4-2Ss^2-8Cs+S^2-4L.$$
顶点置换给出的这 $24$ 个变换也是光滑射影曲线的全部实代数自同构。
:::

::: {.proof #pf-seven-slot-quartic-cover}
展开 $\prod_i(s-r_i)$ 即得四次式。反向用 $r_1$ 分别与其余三根作半和，就能恢复 $x,y,z$。函数域是分裂域，而坐标置换与偶数个符号翻转已经给出 $24$ 种根置换。三个有限临界点是 $s^3-Ss-2C$ 的三个单根。两个临界值若相同，该四次式会有两个二重根；其三次项为零便迫它为 $(s^2-a^2)^2$，与 $C\ne0$ 矛盾。故三个有限分支处各交换两根，无穷处四根作四循环。

由伴随公式，上述射影嵌入是正则嵌入，其唯一二次曲面为 $Q=x^2+y^2+z^2-Sw^2$ 的零集。曲线的有限实自同构群保持此 Lorentz 型，因而作用于 $Q=-1,\ w>0$ 的双曲面。任取一点，把它的群轨道求和并归一化，便得到共同固定点。偶换号群的共同固定点只能在 $w$ 轴上，所以每个自同构均可写成 $(v,w)\mapsto(Av,w)$，其中 $A\in O(3)$。令 $p(v)=v_1v_2v_3$。由完全交的理想，
$$p(Av)-Cw^3=\lambda\bigl(p(v)-Cw^3\bigr)+(b\cdot v+d w)Q.$$
比较含 $w^2v_i,\ wv_i^2,\ w^3$ 的系数，得 $b=d=0,\lambda=1$。故 $A$ 保持三个坐标平面的并集，必须是符号乘积为正的带符号置换矩阵。
:::

四个根只记内积。若还要恢复三列本身，就要为剩余算子 $T$ 的三个本征方向选择符号。固定三列的行列式以后，可同时翻转其中任意两个方向。

::: {.proposition #prop-seven-slot-oriented-quartic-cover title="定向补全的九十六重覆盖" status="written-proof" proof="pf-seven-slot-oriented-quartic-cover" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.2, The degree-96 cover of oriented completions" request="https://github.com/the-omega-institute/trureturing-requests/issues/1528"}
设 $T$ 可逆、自伴且有简单谱，$C\ne0$。在特征零代数闭域上，固定行列式的三列补全曲线 $Y$ 是亏格十三曲线。其到相关系数曲线的映射是无分歧的四重覆盖，到 $L$ 直线的几何甲板群为 $V_4\times S_4$，覆盖次数为 $96$。

对平方长 $7884$ 的原锚，曲线的全部几何自同构正好是这 $96$ 个，有理自同构群为列上的 $S_4$。其 Jacobian 的几何自同态代数为 $\mathbf Q\times M_3(\mathbf Q)^4$，有理自同态代数为 $\mathbf Q\times M_3(\mathbf Q)^2$。使全部几何自同构或全部几何自同态有定义的最小域，均为残差算子的三次特征多项式的分裂域。
:::

::: {.proof #pf-seven-slot-oriented-quartic-cover}
令 $a,b,c$ 为 $f(s)=s^3-Ss-2C$ 的根。以 $x$ 为底坐标，内积曲线开出 $y\pm z$，即 $g_\pm=S-x^2\pm2C/x$ 的平方根。在 $T$ 的本征坐标中，Gram 矩阵减去单位矩阵所得 $B$ 满足 $B_{23}=x$。伴随矩阵表明，$a$ 的谱投影在首个对角位置为 $(a^2-x^2)/f'(a)$。选择该平方根即可从谱投影的第一列恢复单位本征向量；对 $b$ 重复，第三根由定向确定。于是定向补全再开出 $a^2-x^2,b^2-x^2$ 的平方根。

四个平方类的奇赋值支撑依次为 $\{0,a,b,c\},\{0,-a,-b,-c\}$（前两项可互换）、$\{\pm a\},\{\pm b\}$；这些向量线性无关。所得十六重覆盖有七个二阶分歧点，Riemann–Hurwitz 给出 $2g(Y)-2=16(-2+7/2)=24$。底曲线在这七处已经分歧，故相对四重覆盖无分歧。左乘与 $T$ 交换的保定向正交矩阵给出本征方向上的偶换号群 $V_4$。右乘保定向的带符号置换矩阵给出 $S_4$，在内积上忠实置换上述四根。两种作用交换，交集平凡，阶数 $4\cdot24$ 等于覆盖次数。

在原锚上，忘去归一列的符号给出另一张四重覆盖，底是亏格一的有序射影方向曲线 $W$。其三个非平凡惯性群分别同时翻转一对列，各有四个分支点。把第一方向 $l$ 的圆锥参数化为 $\mathbf P^1$，记 $N$ 为它的平方长，$B$ 为区分另两根线的判别式，略去平方因子。这两个四次式各有四个单根，零点互不相交。令 $E_B,E_N,A$ 分别表示 $z^2=B,N,BN$ 的 Jacobian。每个字符的中间曲线从 $W$ 开出相应列的范数平方根；在该列的圆锥上，这就是双二次覆盖。由三个字符的微分空间可得 $J(Y)\sim_{\mathbf Q}E_B\times E_N^3\times A^3$。残差特征线的三个偶换号在其分裂域上又将 $A$ 分为三条椭圆曲线，由特征根的 $S_3$ 置换。在 $181,457$ 两处的普通约化中，五种椭圆因子各给五个不同的虚二次自同态域，两处的域集也没有交点。这既区别了五种几何同源类型，又排除了复乘。

只有 $E_B$ 在分解中重数为一。因此 $\operatorname{Hom}(J(Y),J(W))$ 秩为一，任一自同构作用于此格都只差一个符号，它下降为 $W$ 的一个自同构，允许平移。保持十二个分支点的平移群阶数至多十二，定原点的部分至多二，再乘四重覆盖的甲板群得到上界 $96$。列的定向带号置换在有理数上定义，特征线的三个非平凡偶换号则由 $S_3$ 置换。由此也可读出这两种自同构群的定义域。[两个四重商、约化与自同构：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/10340af5253dc223958e3c54feaff2d01b21b730/experiments/quantum-geometry/appendix-j-tight-frames/oriented-quartic-cover.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/10340af5253dc223958e3c54feaff2d01b21b730/experiments/quantum-geometry/appendix-j-tight-frames/oriented-quartic-cover.py)
:::

平方长 $7884$ 的四根锚列共有六条边。去掉两条没有公共端点的边，剩下的四个读数构成一个环。此时锚列本身也能移动。要应用上面的亏格十三纤维，须先确定两条缺边能取多少种锚 Gram 矩阵。

::: {.proposition #prop-seven-slot-four-cycle-finiteness title="四环读数与亏格五的行列式曲线" status="written-proof" proof="pf-seven-slot-four-cycle-finiteness" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.2, Four-cycle readings and the genus-five determinant curve" request="https://github.com/the-omega-institute/trureturing-requests/issues/1543"}
在保留率 $97/195$ 下，保留原例三个四环中的任意一个。对每个固定嵌入 $\mathbf R$ 的奇次数域，满足这四个读数的密度固定态只有有限多个。原例附近却有一段实弧，其上可实补全的有理有符号锚 Gram 矩阵稠密。预先指定任意有限组素数后，弧上还有无穷多组有理六边读数，精确保留该四环，在实数及所选各素处都有固定态，而在所有实嵌入的奇次数域中均无固定态。
:::

::: {.proof #pf-seven-slot-four-cycle-finiteness}
奇次域中的固定态从行和与对角恢复谱隙。谱隙在 $\mathbf Q$ 上至多二次，故为有理数，已知边的平方根又选出原七槽秩三分支。将缺边记为 $12,34$，有符号内积为 $x,y$。设从前两锚到后两锚的已知块为 $\left(\begin{smallmatrix}a&b\\c&d\end{smallmatrix}\right)$。四锚 Gram 行列式为零，其关于 $y$ 的判别式为 $4D_1D_2$，其中 $D_1=1-x^2-a^2-c^2+2acx$，$D_2=1-x^2-b^2-d^2+2bdx$。三种删边各有两种独立符号选择，六组的 $D_1D_2$ 均无重根，故锚的参数曲线 $E:w^2=D_1D_2$ 的亏格为一。[分支与锚曲线：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/6fbf903710c16a0f15930f56ab65d291afaf4b18/experiments/quantum-geometry/appendix-j-tight-frames/four-cycle-determinant-curve.md#1-setting) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/6fbf903710c16a0f15930f56ab65d291afaf4b18/experiments/quantum-geometry/appendix-j-tight-frames/four-cycle-determinant-curve.py)

取四锚帧算子 $T_A$，令 $h(z)=\det(zI-T_A)$。首三锚基的度量行列式是 $D_1$，余三列的帧算子为 $(7/3)I-T_A$。所以余列坐标阵 $Z$ 满足 $D_1h(7/3)=(D_1\det Z)^2$。在 $E$ 上，$D_1$ 的各处阶数皆偶，$h(7/3)$ 在四个无穷点有二重极，另有八个单零点。开平方所得二重覆盖的亏格为五。消去 $y$ 后，$h(7/3),h(4/3),\operatorname{disc}(h)$ 的三个结式分别不可约、次数为 $8,8,24$，故在奇次域中余算子可逆、有简单谱，且减去单位阵后仍可逆。Faltings 定理先给出有限多个锚，再对每个锚的两条定向亏格十三曲线给出有限多个补全。[行列式覆盖与三个结式](https://github.com/the-omega-institute/trureturing-experiments/blob/6fbf903710c16a0f15930f56ab65d291afaf4b18/experiments/quantum-geometry/appendix-j-tight-frames/four-cycle-determinant-curve.md#2-the-determinant-cover-and-the-three-resultants)

原符号下 $E$ 的有理扭群阶为二，而两无穷点与原锚给出三个有理点。无穷阶点的适当倍数可同时任意逼近原锚于所选有限素处，并在其实分量中稠密。原来的局部补全可随锚移动。方阵映射 $Z\mapsto ZZ^\mathsf T$ 在可逆 $Z$ 处满秩，正交旋转对三个范数平方的导数又张满和为零的平面，因为原余列的三个非对角内积均非零。因此局部隐函数定理在各指定处都适用。对于这些有理有符号锚，六边读数若有奇次域补全，其有理行列式乘积在该域为平方，便已是有理平方。删去亏格五曲线有限多个有理点在各符号下给出的六边读数，即得所述无穷族。仅给四环时是否存在有理固定态仍待判定。[秩、逼近与局部延拓](https://github.com/the-omega-institute/trureturing-experiments/blob/6fbf903710c16a0f15930f56ab65d291afaf4b18/experiments/quantum-geometry/appendix-j-tight-frames/four-cycle-determinant-curve.md#3-approximation-and-local-extension)
:::

若只要求四环延拓成全有理概率表，单位列可以含有无理数。两条缺边仍给出有理锚参数，余下需要恢复的是三条有序射影直线。

::: {.proposition #prop-seven-slot-four-cycle-rational-table title="四环能延拓为有理概率表的判据" status="written-proof" proof="pf-seven-slot-four-cycle-rational-table" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.2, Criterion for extending a four-cycle to a rational probability table" request="https://github.com/the-omega-institute/trureturing-requests/issues/1543"}
固定这三个四环中任一环的谱比例、符号和实锚，记两条缺边的带号内积为 $x,y$。任取两条补线，各读出它与四个锚的内积平方。这八个数在 $\mathbf Q(x,y)$ 上生成整张概率表的系数域；三条有序补线在缩放锚基中的射影坐标也生成同一个域。若可以选择补线和锚，至多五个这样的读数就生成该域。在每条带号锚曲线的通用点上，两个固定地址就足够。缺边为 $1j$ 及其对边时，取锚 $1$ 对补线 $5$ 和锚 $j$ 对补线 $6$ 的读数。每个读数单独给出八次映射，两者一起将亏格一补全曲线双有理地映到双次数 $(8,8)$ 的像。该像在无穷角有一个普通四重点，在两个读数均有限且非零处恰有 $42$ 个普通双点。对 $7884$ 的原四锚，四锚与三余线之间的有理读数全落在同一锚行或同一余线列。单个读数的正规闭包群为 $C_2^4\rtimes S_4$，唯一真中间域为第一测量方向的圆锥函数域。若所有 $64$ 个读数有理，缺边的有符号 Gram 元 $x,y$ 均有理。七槽之间的二十一对内积均非零，因此七乘七子表的 $49$ 个读数全部严格为正。固定七槽标号与谱比例后，每张这样的全有理表唯一确定七条实射影线，允许空间整体正交变换。其 $64$ 个单位 Gram 原像只相差列换号，共享一个至多由四个平方根生成的数域。三个四环的二十四种比例与符号选择中，两种没有实可行锚，九种虽有实可行弧却没有有理锚落在弧上。十种在实可行弧上有稠密的有理锚，其余三种在弧上有有理锚当且仅当各自的椭圆基曲线秩为四。一个满足正定条件的有理锚产生全有理概率表，当且仅当其射影方向的亏格一纤维有有理点。在每个正则方向纤维上，把三根补线只记到循环置换所得的曲线，与有序方向曲线在任一扩域上同时有点，周期和指数分别相等。若第一方向锥有有理点，循环商可由一束三次式的判别式四次方程给出。只有有限多个有理锚在每个完备化都容许三条所需的射影方向，因此也只有有限多个可以延拓为全有理表。在原比例、原符号的三条基上，通用方向扭子的周期为二、指数为四，得到一个方向点的最小函数域扩张次数恰为四。在原比例和原符号下，令 $v_x,v_y$ 分别为缺边 $1j$ 与对边带号内积的最简正分母。按 $j=2,3,4$，全有理表要求 $(v_x,v_y)$ 的两项分别严格大于 $(10^{891},10^{890})$、$(10^{1000},10^{999})$、$(10^{714},10^{713})$。
:::

::: {.proof #pf-seven-slot-four-cycle-rational-table}
已知交叉块是 $\sqrt r\left(\begin{smallmatrix}a&b\\c&d\end{smallmatrix}\right)$，其中 $r$ 取 $1,772/675,4/3,773/507$。Gram 行列式给出一条与上面同型的椭圆曲线。由 $x^2,y^2\in\mathbf Q$，比较行列式中的 $1,x,y,xy$ 四项，再施加 $|x|,|y|\le1$，只留下八个可能含无理缺边的例外。在每一例的一个完全分裂素处，两组共轭锚锥的平方读数像没有交点，均不可能出现有理整表。[二次根的消元与八个有限域证书：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/5c0495f74afc62a8405af1b667334cf12b680978/experiments/quantum-geometry/appendix-j-tight-frames/rational-four-cycle-tables.md#2-the-missing-entries-are-rational) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/5c0495f74afc62a8405af1b667334cf12b680978/experiments/quantum-geometry/appendix-j-tight-frames/rational-four-cycle-tables.py)

有理锚还须落在正确的实分量。沿缺边 $x$ 投影，椭圆基为 $w^2=D_1(x)D_2(x)$，其中 $D_1,D_2$ 是含该缺边的两个三阶主子式。两者同正的区间对应有界卵形。它若有一个有理点，无穷阶点的偶倍平移便在卵形上稠密，从而进入残差正定的开弧。对二十四种选择作二下降并检验 Cassels–Tate 配对核的实符号，九种有实可行弧的基曲线只有单位分量含有有理点。另三种各有四个独立的有理模二类，都在单位分量，而四 Selmer 群在二 Selmer 群中的像为五维且遇到卵形，故恰在秩四时有理解落在弧上。[实分量与有理锚：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/45f87c00b4254e5f27181d65e8820a2f6090d9a1/experiments/quantum-geometry/appendix-j-tight-frames/four-cycle-real-components.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/45f87c00b4254e5f27181d65e8820a2f6090d9a1/experiments/quantum-geometry/appendix-j-tight-frames/four-cycle-real-components.gp) · [Cassels–Tate 核的实符号](https://github.com/the-omega-institute/trureturing-experiments/blob/45f87c00b4254e5f27181d65e8820a2f6090d9a1/experiments/quantum-geometry/appendix-j-tight-frames/four-cycle-cassels-signs.sh)

把后一对锚除以 $\sqrt r$ 后，取三个独立锚作基，度量 $q$ 与第四锚 $v$ 均在 $\mathbf Q(x,y)$ 上有定义。七槽内积平方表的行和恒为 $7/3$。给定八个读数，前四行分别补出第三条补线与各锚的平方，后三行给出三对补线内积平方的两两之和，故整表可线性恢复。为恢复一条补线 $[u]$，令 $T=quu^\mathsf Tq/(u^\mathsf Tqu)$。它对四锚的读数给出 $T$ 的对角元和 $v^\mathsf TTv$，另有 $\operatorname{tr}(q^{-1}T)=1$。若这五条方程的核由满秩矩阵张成，因两秩一矩阵之差的秩至多为二，秩一解唯一，并由一条三次特征多项式的重根在读数域内恢复。在其余情形，对原整数矩阵消元可知残差 $D$ 可逆，方程 $\operatorname{tr}(q^{-1}D^{-1}q^{-1}T)=1$ 使线性系统满秩。取 $q^{-1}T$ 的任一非零列即可。[覆盖四种比例与全部锚排列的结果式证书：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/5c0495f74afc62a8405af1b667334cf12b680978/experiments/quantum-geometry/appendix-j-tight-frames/rational-four-cycle-tables.md#3-recovering-a-line-from-four-readings) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/5c0495f74afc62a8405af1b667334cf12b680978/experiments/quantum-geometry/appendix-j-tight-frames/rational-four-cycle-tables.py)

三条补线若两两正交，四个单位锚便构成紧框架，四锚 Gram 矩阵乘以 $3/4$ 的补投影秩一且对角恒为 $1/4$。这迫使每条锚边的内积绝对值都是 $1/3$，与给定四边矛盾。留一对不正交的单位补线 $u,v$ 到最后。第一条补线的四个读数确定其单位投影，故也确定余下的投影和 $S=P_u+P_v$。若两线重合，$S$ 的像给出它们。否则 $u+v,u-v$ 是两个不同非零特征值的正交特征向量，平方长度各为相应特征值的两倍。由此唯一确定无序线对，至多再读一个能区分两线的锚就能定出标号。

记上述两个读数为 $f,g$。固定 $f$ 时，第一条方向是两条平面二次曲线的交点，至多四个，每个至多给两条第二方向。在各分支的一个良剩余锚上，确有八个交重数为一的有序点，且 $g$ 在八点上两两不同。各点沿锚和读数参数提升，读数差仍为单位，故 $g$ 生成 $f$ 上的八次扩张。对换标记同理得到 $g$ 的次数。[八点纤维与函数域：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/5c0495f74afc62a8405af1b667334cf12b680978/experiments/quantum-geometry/appendix-j-tight-frames/two-address-fibres.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/5c0495f74afc62a8405af1b667334cf12b680978/experiments/quantum-geometry/appendix-j-tight-frames/two-address-fibres.py)

为辨认两个读数何时给出不同的补全，用参数 $t,s$ 表示方向圆锥上的两条余线，将它们的正交条件与两条平方读数方程联立消元。无穷角的最低次项是有四条不同切线的四次式，贡献 $\delta=6$。每条无穷边另有四个横截点，每条零边在四个光滑点各有二阶接触。在每支的良约化上，有限奇点均为普通双点。吹起无穷角后，光滑或普通双点的条件对一般纤维保持成立。像的算术亏格为 $49$，正规化亏格为一，扣去四重点就留下 $42$ 个双点。对原四锚的任一锚对，双点的横坐标分成次数 $6,6,30$ 的三个有理 Galois 轨道。有限有理读数对若落在像中，就唯一提升到有理方向点，而原锚的方向曲线没有有理点。于是两条有理混合边必须共用一个端点。例如锚对 $12$ 有 $18$ 个双点各给两组实补全，另有两个孤立实双点，其原像为一对非实共轭点。 [两个读数之像的奇点：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/45f87c00b4254e5f27181d65e8820a2f6090d9a1/experiments/quantum-geometry/appendix-j-tight-frames/two-reading-nodes.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/45f87c00b4254e5f27181d65e8820a2f6090d9a1/experiments/quantum-geometry/appendix-j-tight-frames/two-reading-nodes.gp)

在方向圆锥上，首个读数是二次式的平方与四次式的比。在零值上有两个简单折点，另四个临界值各有一个。后四个换位生成传递群 $S_4$。二重覆盖的四个分支分别落在四个新的值，每处在一个二点组内给出换位，共轭给出四个独立交换。保留二点组的群已取满。一个块若遇到两组，组内独立换位迫使它由整组组成，故只可能是全集。九个分支值均有二阶惯性，正规闭包曲线的亏格为 $481$。[单读数的正规闭包：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/201607c7f5d007176d893e89241d612267f2e0ab/experiments/quantum-geometry/appendix-j-tight-frames/single-reading-galois-closure.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/201607c7f5d007176d893e89241d612267f2e0ab/experiments/quantum-geometry/appendix-j-tight-frames/single-reading-galois-closure.py)

现在考虑有理 $x,y$ 的方向纤维。把后一对锚除以 $\sqrt r$。此时用有理坐标表示四锚 $a_i$，其度量为 $q$，平方长为 $n_i=1,1,1/r,1/r$。保留 $q$ 及 $D=(7/3)q^{-1}-\sum_i a_i a_i^\mathsf T/n_i$ 均正定的实锚，置 $H=D^{-1}$，$K=q-H$。四锚的平方读数恢复各条射影方向。反之，第一条方向 $\ell$ 的 $H$-正交平面上还有两条 $K$-零线可在有理数上取到，恰当判别式为平方。因此所求纤维在 $\mathbf P^3$ 中为
$$\ell^\mathsf TK\ell=0,\qquad h^2=-\ell^\mathsf TH\operatorname{adj}(K)H\ell.$$
这些有理锚的正则性检验保证两二次曲面的交光滑。其有理点给出三条有理方向，按实范数归一便得到全部平方读数有理的补全。到平方内积椭圆商的映射是倍二映射的扭转，故通用周期整除二。原比例、原符号下若有有理截面，真性会使它在已知无有理方向的光滑原纤维处延拓，故周期恰为二。[纤维、Jacobian 与通用周期：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/90332592f3cb6770c460ca5efef8f93e9aa35f96/experiments/quantum-geometry/appendix-j-tight-frames/fixed-anchor-table-count.md) · [原锚方向曲线无有理点](https://github.com/the-omega-institute/trureturing-experiments/blob/90332592f3cb6770c460ca5efef8f93e9aa35f96/experiments/quantum-geometry/appendix-j-tight-frames/direction-quartic-reciprocity.md)

给三根线依循环次序排好，只遗忘从哪一根开始。记有序曲线为 $W$，这样的循环商为 $Z$，第一方向锥为 $L$。在锥上取二次参数 $\ell(t)$，令 $h(t,s)=\ell(t)^\mathsf T H\ell(s)$。前两根线给出的 $(2,2)$ 曲线 $h(t,s)=0$ 与 $W$ 双有理，算术亏格同为一，故光滑。三根若重合，$h(t,s)$ 在对角线上同时对两个变量的一阶导数为零，与光滑性矛盾。因此 $W\to Z$ 是三次无分歧覆盖。这个论证可在代数闭包上取参数。

反过来，从 $W\to L$ 拉回锥的几何次数一类，得到定义在基域上的次数二 Picard 类 $D_2$。将循环三点的和减去 $D_2$，便得到 $\operatorname{Pic}^1(W)=W$ 上的一点。这给出 $Z\to W$，与正向映射复合等于倍三加平移，因而反向映射也是三次。两个映射在每个扩域上都推前闭点的除子及 Galois 不变除子类，故两曲线的指数与周期分别相同。在实正定锚上，一个有理循环三元组由此给出一组可用来填表的有理方向。新三元组可以有不同的无序底集。

若 $L$ 有有理点，就能在基域上取参数。$(s-t)h(t,s)$ 的三个根给出一组无序补线。系数是 $t$ 的齐次三次式且无公共零点，因为 $H$ 可逆，锥张成整个平面。一组一般的根有三种第一方向可选，所以系数映射的像是直线。将这束三次式写为 $F_u(s)=p(s)-u r(s)$，带符号的 Vandermonde 积乘以首项系数的平方给出循环次序，故 $Z$ 是 $\delta^2=\operatorname{disc}_s F_u$ 的光滑射影模型。反向取点也能只用基域运算。置 $B(t)=\operatorname{disc}_s h(t,s)$、$a(t)=[s^2]h(t,s)$，记 $b$ 为 $F_u$ 的首项系数。在模 $F_u$ 的三次代数内，用次数至多二的 $V(s)$ 表示 $a(s)/(b F'_u(s))$。在三个一般根 $s_i$ 上，$\delta V(s_i)$ 依循环次序等于 $a(s_i)(s_j-s_k)$。因此 $B(s)-\delta^2 V(s)^2$ 除以 $F_u$ 后的一次因子给出第四根 $s_*$，而 $(s_*,\delta V(s_*))$ 是 $W$ 上的有理点。特殊图中用光滑射影延拓取值。

还能从原谱看出这个三次商如何改变纤维。令 $S=n-2/3$、$C=h_3(4/3)/2$、$J=S^3/C^2$。三种平方配对满足 $a+b+c=S$、$abc=C^2$。射影三次的三个无穷远点在原 Jacobian 上对应 $O,(0,\pm4C^2)$，被循环置换。到平方配对的映射在 Jacobian 上诱导倍二后接同构，故它识别两侧的三阶循环子群。循环商的 Jacobian 遂由 $p=ab+bc+ca$、$e=(a-b)(b-c)(c-a)$ 给出，其方程为 $e^2=\operatorname{disc}_s(s^3-Ss^2+ps-C^2)$。置 $X=-4p,Y=4e$，算得 $c'_4=16S(S^3+216C^2)$、$\Delta'=4096C^2(S^3-27C^2)^3$，于是 $j'=J(J+216)^3/(J-27)^3$。在每一条锚基上，$C$ 的八个有限简单零和四个无穷远点给出十二个 $I_2$ 纤维，$S^3-27C^2$ 的二十四个简单零给出二十四个 $I_3$ 纤维。无穷远点处 $S,C$ 均有二阶极点，整化后 $c'_4,\Delta'$ 的赋值分别为零和二。

零读数会继续限制方向。用物理单位列 $u_i$ 表示四锚，令 $T=7I/3-\sum u_i u_i^\mathsf T$。三根单位余列组成 $Z$ 时有 $T=ZZ^\mathsf T$。在二十四个四环分支上，将基曲线方程分别与 $x=0,y=0,\det T=0,\det(T-I)=0$ 消元，所得一元整式各有一枚素数使其首项非零而无剩余根。因此原锚任意两根均不正交，三根余列之间也没有正交对，因为 $\det(Z^\mathsf TZ-I)$ 是三个非对角内积之积的两倍。

若某根锚与一根余列正交，其余线须落入固定平面。把 $K$ 的零锥限制在该平面，方向双覆盖在四个方向判别零点与 $g=\det T$ 的八个单零点处分歧，故亏格为七。正定性进一步给出两个正平方类 $b=[D_1]=[D_2]$ 与 $d=[g]$。以该锚的方向判别式分子记为 $L$，则 $bD_1,bD_2,bdL,dg$ 均须为平方。两个三阶主子式 $D_1,D_2$ 的结式限制 $b$ 的素因子。对 $d$，混合方向的判别式与三根余列在剩余平面中的正交条件分别限制其素因子，取两者的交集便得到有限名单。 [零读数与亏格七方向曲线：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/5c0495f74afc62a8405af1b667334cf12b680978/experiments/quantum-geometry/appendix-j-tight-frames/rational-four-cycle-tables.md#4-zero-readings) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/5c0495f74afc62a8405af1b667334cf12b680978/experiments/quantum-geometry/appendix-j-tight-frames/rational-four-cycle-tables.py) · [两个平方类及其素支撑：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/45f87c00b4254e5f27181d65e8820a2f6090d9a1/experiments/quantum-geometry/appendix-j-tight-frames/anchor-completion-orthogonality.md#2-two-square-classes)

二十四个分支各有四种锚标记。实分量条件留下五十二种，其中保留了秩尚未确定的全部三个分支。对每种标记，在 $z^2=bD_j$ 上参数化，检验 $bdL$ 为平方所得的二元四次式在各素处的可解性，只剩十四组标记与平方类。在 $(x,y)$ 的四个射影图中，逐次检验上述四个平方条件，排除其中十三组。对最后一组交换两条缺边的坐标，余下的八个平方类分别在模 $4$ 或模 $3^8$ 排除。故完整有理表中没有锚与余列正交；保留指定四环的全正有理表是否存在仍开放。 [九十六个标记的局部与 $p$ 进证书：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/45f87c00b4254e5f27181d65e8820a2f6090d9a1/experiments/quantum-geometry/appendix-j-tight-frames/anchor-completion-orthogonality.md) · [生成程序](https://github.com/the-omega-institute/trureturing-experiments/blob/45f87c00b4254e5f27181d65e8820a2f6090d9a1/experiments/quantum-geometry/appendix-j-tight-frames/anchor-completion-orthogonality.gp) · [核对程序](https://github.com/the-omega-institute/trureturing-experiments/blob/45f87c00b4254e5f27181d65e8820a2f6090d9a1/experiments/quantum-geometry/appendix-j-tight-frames/anchor-completion-orthogonality.py)

平方读数怎样确定带标号的线？先选列的符号，把环上一棵生成树的三条边定号。对余下环边与缺边的符号逐一比较 Gram 行列式，有理根检验只留一个锚轨道。任取三锚均成基，任意二二分组的交叉 Gram 行列式均非零。若两个单位向量 $u,v$ 对四锚有相同平方读数，则 $u-v$、$u+v$ 分别垂直于内积同号、反号的锚组。三锚同组即得 $u=\pm v$。在二二分组中，两个非零组法向若垂直，会使交叉行列式为零。故每条余线也唯一。非零内积图连通，只有同时反转全部七列保持 Gram 矩阵不变，故有 $2^7/2=64$ 个原像。以有理代表 $v_j$ 取 $d_j=v_j^{\mathsf T}qv_j$（$j=5,6,7$）。归一化给出共同域 $\mathbf Q(\sqrt r,\sqrt{d_5},\sqrt{d_6},\sqrt{d_7})$。已知交叉边恢复 $\sqrt r$，每条余线与前两锚之一的非零内积恢复 $\sqrt{d_j}$。当 $r=1$ 时次数至多八，其余比例至多十六。 [符号恢复与共同数域：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/5c0495f74afc62a8405af1b667334cf12b680978/experiments/quantum-geometry/appendix-j-tight-frames/rational-four-cycle-tables.md#5-one-sign-orbit-and-the-common-field) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/5c0495f74afc62a8405af1b667334cf12b680978/experiments/quantum-geometry/appendix-j-tight-frames/rational-four-cycle-tables.py)

为约束锚，置 $g=\det(Dq)$。在每条椭圆基上它有八个单零点和四个二重极点。除去有限组素数 $S$，这些点保持相离，且在零点附近 $q$ 整而酉模，$D$ 整，$Dq$ 的剩余谱简单、剩余秩为二。若 $v_p(g)$ 为正奇数，可整合同分解 $D=D_2\perp[d]$，其中 $D_2$ 酉模，$v_p(d)=2m+1$。在本原方向 $(u,z)$ 上，$q=H$ 迫 $v_p(z)\ge m+1$。三条方向因而约化为平面中三个非零且两两 $D_2^{-1}$-正交的向量。若其中一个各向同性，它也使二元剩余度量 $q_2$ 为零，两种型的协向量都湮灭同一条线，故它是 $D_2 q_2$ 的各向同性本征线，与简单自伴谱矛盾。三个非各向同性的正交向量又不能存在于一个平面中。故每个 $p\notin S$ 的赋值均为偶数，包括二重极点附近的赋值。对有局部解的有理锚，$g$ 只有有限多种平方类 $d$ 可取。相应双覆盖 $z^2=g/d$ 各在八点分歧，亏格为五。Faltings 定理给出有限性。[局部归约与有限性：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/5c0495f74afc62a8405af1b667334cf12b680978/experiments/quantum-geometry/appendix-j-tight-frames/rational-four-cycle-tables.md#6-finitely-many-anchors) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/5c0495f74afc62a8405af1b667334cf12b680978/experiments/quantum-geometry/appendix-j-tight-frames/rational-four-cycle-tables.py)

在原比例、原符号的三支上，四个独立点生成的格在有理 Mordell–Weil 群模挠中的指数为一。指数为一还用到椭圆基的秩为四：下界四来自这四个独立点，上界四来自带 Cassels–Tate 配对的机器二次下降，未经独立核验。用 PARI 的高度配对和分量群阶界定待检素数，再以 `ellsaturation` 检查到 $21510,8300,6500$。两种挠类中，逐一检验四个系数绝对值至多 $24$ 的点，共 $6\cdot49^4=34\,588\,806$ 组。模筛后每支余八组，代回有理坐标只留下原四锚可行，而其方向纤维没有有理点。潜在全表因而至少有一系数绝对值达到 $25$。记高度配对矩阵为 $S$，则 $k_i^2\le (S^{-1})_{ii}\hat h(P)$，给出三支的规范高度下界 $4199,4689,3377$。两条缺边分别与椭圆曲线横坐标满足双次数 $(2,2)$ 的方程。清分母，再用倍点公式比较规范高度与横坐标高度，即得命题中的两项分母界。超过这些界后的有理延拓仍是开放问题。[生成格、系数筛与缺边分母的证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/3da855b15e88ee07fed962d399d471bddb5a0418/experiments/quantum-geometry/appendix-j-tight-frames/four-cycle-coefficient-box.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/3da855b15e88ee07fed962d399d471bddb5a0418/experiments/quantum-geometry/appendix-j-tight-frames/four-cycle-coefficient-box.py) · [分母界检验](https://github.com/the-omega-institute/trureturing-experiments/blob/3da855b15e88ee07fed962d399d471bddb5a0418/experiments/quantum-geometry/appendix-j-tight-frames/four-cycle-denominator-bounds.gp)

每个原四环的基曲线上还有第二个有理点：把锚 $4$ 沿除它和其缺边另一端以外两锚张成的平面反射，只改变锚 $4$ 所在缺边的读数。该点上的纤维光滑，其首条方向的锥在 $\mathbf Q_{19}$ 无点。忘掉其余两线的顺序给出次数二的除子类，其完整线性系是这个锥。其余有理次数二类与它相差一个有理 Jacobian 点。三处反射的下降计算均给出这些点在 $\mathbf Q_{19}$ 上可二除，按局部的一半平移就将两个线性系同构。因此没有一个有理次数二类有有理有效代表。超平面截面的次数为四，故反射纤维的指数为四。闭点在光滑纤维上保次数特化，迫通用指数也为四；每个通用超平面截面于是都是一个四次闭点。[反射纤维与通用指数：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/45f87c00b4254e5f27181d65e8820a2f6090d9a1/experiments/quantum-geometry/appendix-j-tight-frames/reflected-fibre-index.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/45f87c00b4254e5f27181d65e8820a2f6090d9a1/experiments/quantum-geometry/appendix-j-tight-frames/reflected-fibre-index.gp)
:::

实可行弧上的有理锚可以很稠密。要求三条余线同时给出有理读数，还会限制承载七条线的度量，甚至排除整条弧。

::: {.proposition #prop-seven-slot-four-cycle-metric title="四环有理表的唯一度量、原比例与十九条候选覆盖" status="written-proof" proof="pf-seven-slot-four-cycle-metric" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.2, The unique metric, original scale and nineteen candidate covers for rational four-cycle tables" request="https://github.com/the-omega-institute/trureturing-requests/issues/1543"}
在上述 $7884$ 四环和保留率 $97/195$ 下，若全表有理，七条射影线的共同有理度量相似于 $\langle1,7,7\rangle$。设 $1j$ 及其对边是两条缺边。按标号排列交叉块并取前三项的原号，则第四项也必为原号。二十四个比例与符号分支中，锚度量与剩余平面先留下以下四个分支。
$$
(j,r)=(2,1),\ (3,1),\ (4,1),\ (3,773/507).
$$
前三支在可行实弧上都有稠密的有理锚。第四支有可行有理锚当且仅当其椭圆基的秩为四。按上式顺序，所有候选锚均来自 $z^2=g/d$ 的有理点，其中 $g$ 是残差行列式，平方类筛给出的四组清单依次含有 $128,2,4,40$ 条亏格五曲线。其中恰有 $96,2,4,36$ 条在实数域和每个 $p$ 进域均有点。再令锚主子式 $D_1$ 取规定的平方类 $b$。在同一锚上联立 $u^2=D_1/b$ 与 $z^2=g/d$，得到亏格九覆盖。在这 $138$ 条行列式曲线上，带标号的 $(b,d)$ 覆盖中恰有 $55$ 条处处局部可解。在第一支施加全局二同源条件，再在第四支施加 Cassels–Tate 配对条件，所有完整有理表只能来自前三个原比例分支的 $24,2,2$ 条覆盖。第四支的三条处处局部可解的亏格九曲线均无有理点。在五十五条处处局部可解的锚覆盖中，恰有五十四条在每个完备化都可选一个锚并同时补出三条方向，其中包括余下全部二十八条原比例覆盖。这二十八条中，每条还可指定锚椭圆曲线 $E$ 上的一个有理点 $Q_d$，使 $z^2=g(Q_d+2R)/d$ 的亏格十七曲线在每个完备化都有点。要求各处的三条余线也出现在同一个有理模二陪集的锚上，第一支还须满足 $17\nmid d$ 或 $31\nmid d$。恰有 $20,2,2$ 条通过这个联合检验，在第一支令 $p=304672296151241$、$q=67948812117168899730865225963$。全表有理还要求 $13pq\nmid d$，把该支从二十项减为十七项。在这十七项中，$d=73pq$ 与 $d=13\cdot31\cdot73q$ 分别违反模六与三进形式群条件。因而三个分支中至多 $15,2,2$ 条覆盖能给出完整有理表。这十九项也恰是原二十八项中通过模六联合地方检验的候选。每项各有一个有理点 $Q_d$，在每个完备化都可取 $P=Q_d+6R$，使两个锚平方类同时成立，且 $P$ 上有三条余线。是否有同一有理锚及其有理补全仍开放。

固定其中一条覆盖上的可行有理锚。若完整有理表有限且非空，该锚必提升到谱三次方程的根曲线。此曲线在三个原四环的椭圆基、行列式覆盖与标记覆盖上分别具有亏格 $13,37,73$。对 $(j,d)=(3,219)$，每个这样的锚有零张或可数无穷张完整有理表。在 $j=2$ 的全部十五项中，每个固定锚有零张、六张或可数无穷张。
:::

::: {.proof #pf-seven-slot-four-cycle-metric}
在奇素处，若度量各向异性，将它写为 $U\perp pV$，两块约化后均各向异性。设 $k=\dim V$，七条线中有 $e$ 条的范数具有奇赋值。紧标架恒等式在两块上的整性排除 $p=3$，对第二块取迹得 $3e\equiv7k\pmod p$。若 $p$ 不整除比例的平方自由代表，四锚范数的赋值均偶，故 $e\le3$。结合 $k=1,2$，其余可能的奇分歧素处为 $5,7,11$。在 $5,11$ 处余下的可能都要求 $U$ 为一维，于是四条已知边的归一内积平方都应约化为一。每个四环均有两项的比值违反这一条件。由此和四元数互反律，偶 Clifford 代数唯一的有限分歧素数只能是二或七。[局部迹与三元度量的分类：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/5c0495f74afc62a8405af1b667334cf12b680978/experiments/quantum-geometry/appendix-j-tight-frames/odd-prime-metric-obstructions.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/5c0495f74afc62a8405af1b667334cf12b680978/experiments/quantum-geometry/appendix-j-tight-frames/odd-prime-metric-obstructions.py)

记 $b$ 为沿缺边 $1j$ 的两项三阶主子式 $D_1,D_2$ 的共同正平方类。对任一已知交叉项 $v$，缩放锚的二阶子式为 $1/r-v^2$，度量的行列式类为 $b/r$，故 $C_0(q)=(v^2-1/r,-b/r)$。两个主子式的结式约束 $b$ 的素支撑，各自配方又给出一个二元范数条件。对余下的 $b$，四个已知交叉项的 Hilbert 符号排除了只在二和实处分歧的类。唯一余下的度量相似于 $\langle1,7,7\rangle$。在七处将四锚约到单位块，再用实处的行和上界排除 $(2,773/507)$，因为此时第三锚所在行中，自身的 $1$ 与两个已知读数的平方之和已超过 $7/3$。剩下三个原比例正号分支和 $(2,772/675),(3,773/507)$ 两个非原比例正号分支。特别地，$r=1$ 时四条已知边在模七都是 $\pm1$，单位锚的和或差为零范数，只能约化为同一条线，故三个翻号分支全部排除。[四边的 Hilbert 符号与二十四支分类：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/5c0495f74afc62a8405af1b667334cf12b680978/experiments/quantum-geometry/appendix-j-tight-frames/four-cycle-branch-classification.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/5c0495f74afc62a8405af1b667334cf12b680978/experiments/quantum-geometry/appendix-j-tight-frames/four-cycle-branch-classification.py)

要补三条余线，还须使余度量 $H=qT^{-1}$ 有一组正交基，每根基向量在 $H$ 和 $q$ 下等长，这里 $T$ 为残余算子。在 $(2,772/675)$ 上，上段分类列出的两种候选 $b$ 在 $p=4553453$ 处的赋值都奇。四个三阶子式模 $p$ 同时为零，将缺边定为 $(x,y)=(4513475,2177825)$。首对锚张成幺模平面，故可写 $q=Q_2\perp pu$，其中 $u$ 为单位。$T$ 整且可逆，在剩余垂直线上作用为 $7/3$。于是 $H$ 的垂直系数为 $(3/7)pu\bmod p^2$。$H$ 的水平块约化后各向异性，因为首对残余子式 $L=939797$ 满足 $(-L/p)=-1$。$H$ 的行列式赋值奇，正交基中至少有一根范数赋值奇的线。取其本原代表，水平坐标必被 $p$ 整除，垂直坐标 $z$ 为单位。两范数除以 $p$ 后分别约化为 $uz^2$ 和 $(3/7)uz^2$，故整支无法补全。在 $(3,773/507)$ 上，$b=39201,10100791$ 于 $p=179$ 给出同一障碍，此时 $L=45$。上段分类在这一支列出的候选为 $39,10049,39201,10100791$，唯一的非原比例因而只余 $b=39,10049$。[两个素数处的奇赋值范数线：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/5c0495f74afc62a8405af1b667334cf12b680978/experiments/quantum-geometry/appendix-j-tight-frames/odd-prime-metric-obstructions.md#2-an-odd-valuation-norm-line) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/5c0495f74afc62a8405af1b667334cf12b680978/experiments/quantum-geometry/appendix-j-tight-frames/odd-prime-metric-obstructions.py)

原比例中还可明确写出一支所需的亏格五曲线。取缺边 $13,24$，记 $g$ 为残差行列式。两轴的主子式和七处的单位块迫 $b=219$，且 $[g]$ 只余 $219$ 或 $219\cdot175146367001$。具体地，Clifford 符号先给 $b=219,80439$。二者的七进赋值均偶，单位块因而是一维。七条线的范数全是七进平方，故 $[g]=[b]$ 于 $\mathbf Q_7$。再用主子式结果式与局部平方条件，第二个 $b=3\cdot26813$ 在素数 $26813$ 处被排除：该处四个主子式都有奇赋值，缺边参数只能约化到它们的公共零点，而在这些点上没有一个行列式类满足残差的平方条件。第一个只余上述两个行列式类。于是所有可能的锚都投影自 $z^2=g/219$ 或 $z^2=g/(219\cdot175146367001)$ 的有理点。[亏格五行列式覆盖：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/1e8ee9e14c02db26808116f5b37dd3e269cfe08e/experiments/quantum-geometry/appendix-j-tight-frames/four-cycle-determinant-covers.md) · [支撑与见证程序](https://github.com/the-omega-institute/trureturing-experiments/blob/1e8ee9e14c02db26808116f5b37dd3e269cfe08e/experiments/quantum-geometry/appendix-j-tight-frames/four-cycle-determinant-covers.gp) · [清单程序](https://github.com/the-omega-institute/trureturing-experiments/blob/1e8ee9e14c02db26808116f5b37dd3e269cfe08e/experiments/quantum-geometry/appendix-j-tight-frames/four-cycle-determinant-covers.py)

在其余三支，同样用残差行列式的奇赋值条件限制 $d$ 的素支撑，再同步检验 $dg$ 和四个锚主子式的局部平方类。两个原比例分支分别留下至多 $128$ 和 $4$ 个扭转。非原比例的两个 $b$ 各余 $16,28$ 个 $d$，其中四个重合，故并集至多四十个。每个二覆盖在椭圆基上恰有八个简单分歧点，Riemann–Hurwitz 公式给亏格五。[四支的扭转清单：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/1e8ee9e14c02db26808116f5b37dd3e269cfe08e/experiments/quantum-geometry/appendix-j-tight-frames/four-cycle-determinant-covers.md#4-local-lifting-and-the-lists) · [清单程序](https://github.com/the-omega-institute/trureturing-experiments/blob/1e8ee9e14c02db26808116f5b37dd3e269cfe08e/experiments/quantum-geometry/appendix-j-tight-frames/four-cycle-determinant-covers.py)

怎样判断清单中的曲线能否在每个完备化上取点？第一支有三十二条曲线的 $d$ 与 $17$ 同属一个十七进平方类，第四支有四条的 $d$ 与 $6$ 同属一个二进平方类。在两条缺边的四个射影坐标图上同步检验锚方程与 $dg$ 为平方，前者在模 $17^3$ 时全部消失，后者在模 $2^{11}$ 时全部消失。其余曲线在每个完备化都有点。对充分大的素数，用 $g$ 沿缺边投影的范数多项式排除几何函数域中的平方，将二覆盖正规化为亏格至多五的曲线。Hasse–Weil 界给出避开零点和极点的光滑剩余点，可提升到 $\mathbf Q_p$。其余素数及 $d$ 的素因子则逐个平方类给出可提升的点。[两处障碍与其余各处的局部见证：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/1e8ee9e14c02db26808116f5b37dd3e269cfe08e/experiments/quantum-geometry/appendix-j-tight-frames/four-cycle-determinant-covers.md#6-local-solubility) · [见证程序](https://github.com/the-omega-institute/trureturing-experiments/blob/1e8ee9e14c02db26808116f5b37dd3e269cfe08e/experiments/quantum-geometry/appendix-j-tight-frames/four-cycle-determinant-covers.gp)

在椭圆基 $w^2=D_1D_2$ 上，两个二次式可分且互素，$D_1$ 的零极点均为偶阶。$D_1$ 在几何函数域中仍非平方，故加入 $u$ 得连通的无分歧二覆盖。$g$ 的八个单零点在其上有十六个原像，再加入 $z$，Riemann–Hurwitz 公式给亏格九。实处在可行弧上有 $D_1>0$ 与 $g>0$。对 $p\ge461$ 且不在一组固定例外素数中、也不整除 $bd$ 的素数，几何整性与 Hasse–Weil 界给出避开零极点的光滑点，可提升到 $\mathbf Q_p$。其余有限个素数逐个局部平方类判定：有点的一侧由 $g$ 的简单零点、有理横坐标的点或 $p$ 进剩余球给出，无点的一侧在缺边参数的剩余球上逐层排尽。按四个分支计数，恰有 $48,2,2,3$ 条覆盖处处有点，末支的 $b=39,10049$ 分别占两条和一条。第一支的四十八条恰是 $73\mid d$ 的类。[亏格九锚覆盖的局部可解性：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/e1d01de92a73f9843f77ad8b81a736c919f55b5a/experiments/quantum-geometry/appendix-j-tight-frames/anchor-cover-local-solubility.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/e1d01de92a73f9843f77ad8b81a736c919f55b5a/experiments/quantum-geometry/appendix-j-tight-frames/anchor-cover-local-solubility.gp)

第一支的 $48$ 个 $d$ 中恰有一半被 $p=990923$ 整除。锚条件 $[D_1]=219$ 在椭圆基上给出二同源 Kummer 值 $-219$。椭圆基的秩为四：二挠点 $T$ 与四个有理点 $P_1,\dots,P_4$ 在四个好素数处的约化表明它们模 $2E(\mathbf Q)$ 独立；上界四则来自带 Cassels–Tate 配对的机器二次下降，未经独立核验。于是这五点生成 $E(\mathbf Q)/4E(\mathbf Q)$。在这些生成元上计算，所有取此 Kummer 值的有理锚模 $p$ 约化后乘 $247440$ 都是同一个非零二挠点。若 $p\mid d$，残差的奇赋值要求 $F=g=0\bmod p$。两个公共零点中只有 $(177649,435998)$ 满足三条补线的剩余谱条件，而它乘 $247440$ 为零。故全局条件排除这二十四个 $d$。[第一支的二同源筛：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/e1d01de92a73f9843f77ad8b81a736c919f55b5a/experiments/quantum-geometry/appendix-j-tight-frames/first-branch-two-isogeny-sieve.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/e1d01de92a73f9843f77ad8b81a736c919f55b5a/experiments/quantum-geometry/appendix-j-tight-frames/first-branch-two-isogeny-sieve.gp)

第四支的 $b=39,10049$ 均有奇十三进赋值。写椭圆基为 $w^2=D_1D_2$，取有理二挠点的横坐标 $e$。将 $w^2$ 化为 Weierstrass 型后，锚点的二同源平方类 $[x(P)-e]$ 等于 $[-D_1]=-b$。这一平方类是完全二次下降中有理因子的分量。二 Selmer 群为七维，其上 Cassels–Tate 配对的秩为二，五维的核包含全部有理点的像。核的一组基的有理分量都是十三进单位，而 Selmer 群中有有理分量十三进赋值为奇的元。故每个有理点的 $[x(P)-e]$ 都有偶十三进赋值，两个 $b$ 的无分歧二覆盖均无有理点，投影到它们的三条亏格九曲线都违反 Hasse 原理。这一结论依赖机器计算的配对及其核，未经独立核验。[第四支的 Cassels–Tate 核：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/e1d01de92a73f9843f77ad8b81a736c919f55b5a/experiments/quantum-geometry/appendix-j-tight-frames/fourth-branch-cassels-tate.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/e1d01de92a73f9843f77ad8b81a736c919f55b5a/experiments/quantum-geometry/appendix-j-tight-frames/fourth-branch-cassels-tate.sh)

指定 $Q_d$ 后，各处的锚都形如 $Q_d+2R$，其中 $R$ 可随处所而变。对应的二同源平方类在整个陪集上等于 $-219$。行列式 $g$ 的八个简单零点在无分歧四重映射 $R\mapsto Q_d+2R$ 下各有四个原像，四个二重极点不分歧，故二覆盖的亏格为 $17$。实卵形含有 $g>0$ 的可行弧。在 $p>1600$ 的好素数处，Hasse–Weil 界在双覆盖上给出避开零极点的剩余点，可用光滑提升得到局部锚。在其余素数处，先取有理陪集代表，再用有限域上的减半检验或直接构造 $p$ 进点核对陪集条件。[有理陪集与逐素见证：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/30baeb99c0d0ade5ded2b68d70c665e7feeabb9a/experiments/quantum-geometry/appendix-j-tight-frames/four-cycle-local-completions.md#6-the-remaining-places) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/30baeb99c0d0ade5ded2b68d70c665e7feeabb9a/experiments/quantum-geometry/appendix-j-tight-frames/four-cycle-local-completions.gp)

要在同一锚上同时补出三线，取正则锚的度量 $Q$ 和残差算子 $T$，置 $H=gQT^{-1}$、$C=gQ-H$。第一条方向 $v$ 须满足 $v^{\mathsf T}Cv=0$ 且 $v^{\mathsf T}Hv\ne0$。其余两条在 $v$ 的 $H$-正交平面内，分裂条件是 $-v^{\mathsf T}H\operatorname{adj}(C)Hv$ 为非零平方。对充分大的好素数，Hasse–Weil 界先给出避开退化点的局部锚。方向双覆盖是光滑亏格一曲线，有限域点可提升。在其余地方，对同一锚逐项验证这些条件。对第一支的四十八条覆盖逐一检验，包括 $990923\mid d$ 的二十四条，可知三个原比例分支处处容许三方向的数目为 $48,2,2$。非原比例 $b=39$ 的两条曲线也处处可补三线，$(b,d)=(10049,78)$ 则在二进域已无法同时补全。[三线判据、地方见证与二进障碍：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/30baeb99c0d0ade5ded2b68d70c665e7feeabb9a/experiments/quantum-geometry/appendix-j-tight-frames/four-cycle-local-completions.md#2-the-three-line-criterion) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/30baeb99c0d0ade5ded2b68d70c665e7feeabb9a/experiments/quantum-geometry/appendix-j-tight-frames/four-cycle-local-completions.gp)

若 $17$ 和 $31$ 都整除第一支的 $d$，奇赋值谱条件分别迫使锚约化到 Weierstrass 模型上的点 $(10,3)$ 和 $(25,28)$。在 $17$ 的 $I_1$ 纤维的光滑群和 $31$ 的好约化群中，将这两个点减去各个有理代表，检验所得点是否可以减半。在同一组生成元 $T,P_1,\dots,P_4$ 上，两处恰要求 $P_2$ 的系数分别为偶数和奇数，排除了同时被两个素数整除的四项。[两个素数的群律检验：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/e1d01de92a73f9843f77ad8b81a736c919f55b5a/experiments/quantum-geometry/appendix-j-tight-frames/first-branch-two-isogeny-sieve.md#5-the-primes-17-and-31) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/e1d01de92a73f9843f77ad8b81a736c919f55b5a/experiments/quantum-geometry/appendix-j-tight-frames/first-branch-two-isogeny-sieve.gp)

对于留下的二十四项，可在上述亏格十七曲线上避开退化方向纤维。在 $p>4096$ 的好素数处至多删去 $432$ 个几何点，Hasse–Weil 界仍给出可提升的锚及其光滑亏格一方向纤维。有限多个例外素数由同一陪集上的锚与三线直接核验。[二十四项的联合地方见证：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/30baeb99c0d0ade5ded2b68d70c665e7feeabb9a/experiments/quantum-geometry/appendix-j-tight-frames/four-cycle-local-completions.md#5-large-primes) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/30baeb99c0d0ade5ded2b68d70c665e7feeabb9a/experiments/quantum-geometry/appendix-j-tight-frames/four-cycle-local-completions.gp)

在第一支的四个自由生成元上，把有理锚的系数模三记为 $A,B,C,D$。在 $13,37,41,137$ 处约化可验这四点模三独立，结合秩四即得它们生成 $E(\mathbf Q)/3E(\mathbf Q)$；秩的上界仍来自上述机器二次下降。若 $13pq\mid d$，在 $13,q$ 的强制锚分别给出 $B+C+D=0$ 与 $B+2C+D=2$，故 $C=2$。若 $17\mid d$，在 $17,p$ 又分别有 $A+C=0$ 与 $A+2C=1$，故 $C=1$。另外两项的 $d$ 都是十一进平方。由 $p,q$ 的约化还得 $A=D=0$，而模 $121$ 检查锚主子式与行列式的平方条件，要求锚与 $P_1$ 落在 $11$ 处 $I_3$ 纤维的同一分量，即 $A+C+D=1$。三项遂尽排。遍历 $\mathbf F_3^4$ 给其余十七项各提供一个满足所列同余的系数向量。[模三系数、强制约化与十一进分量：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/9f47178312a68c1edc075440f252f45a21a1f789/experiments/quantum-geometry/appendix-j-tight-frames/first-branch-mod-six-sieve.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/9f47178312a68c1edc075440f252f45a21a1f789/experiments/quantum-geometry/appendix-j-tight-frames/first-branch-mod-six-sieve.gp)

最后两个排除都用到 $19$ 处的同一个锚。两项的 $d$ 都是十九进非平方单位，锚方程和三个平方条件模 $19^2$ 唯一留下 $(x,y)=(245,259)$。在 $d=73pq$ 时，把这个条件同二同源条件及 $p,q$ 的有限群约化合用，四个有理系数模六只余 $(5,2,4,1)$ 与 $(5,5,1,4)$。它们在 $13$ 处只给出行列式 $11$ 或 $8$，均与 $d\equiv9$ 的平方类相悖。在 $d=13\cdot31\cdot73q$ 时，$13,q,19$ 将系数模三定为 $(1,0,2,1)$。在 $3$ 处，锚曲线有分裂 $I_{14}$ 型约化，此系数迫 $28P$ 落在第二形式群 $E_2$。在缺边参数的两个射影坐标图上逐位检查，满足三个平方条件的锚却均有 $28P\notin E_2$。最后一层的 $93$ 个剩余圆盘到此全部排尽。两步同样依赖上述秩四。[模六交、十九进锚与三进形式群：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/9f47178312a68c1edc075440f252f45a21a1f789/experiments/quantum-geometry/appendix-j-tight-frames/first-branch-mod-six-sieve.md#6-the-class-d73pq) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/9f47178312a68c1edc075440f252f45a21a1f789/experiments/quantum-geometry/appendix-j-tight-frames/first-branch-mod-six-sieve.gp)

为验证十九项都达到这个局部界，沿 $R\mapsto Q_d+6R$ 拉回行列式二覆盖。$g$ 的八个简单零点各有三十六个原像，故新曲线亏格为 $145$。在好素数 $p>100000$ 处，Hasse–Weil 界容许删去至多 $72\cdot54=3888$ 个几何点，仍留下一个方向纤维光滑的锚。各有限例外处可在指定陪集上直接取锚并检验其三线。三个 $d=219$ 的情形共用原四锚，其余十六项各有明确的有理陪集代表。[模六代表与全地方三线见证：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/30baeb99c0d0ade5ded2b68d70c665e7feeabb9a/experiments/quantum-geometry/appendix-j-tight-frames/four-cycle-local-completions.md#8-counts) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/30baeb99c0d0ade5ded2b68d70c665e7feeabb9a/experiments/quantum-geometry/appendix-j-tight-frames/four-cycle-local-completions.gp)

以缺边 $12,34$、原比例、交叉块右下项翻号为例。这支本有稠密的可行有理锚（见前文分支表证书）。直接用残差行列式和两个缺边方向的三阶主子式作平方类下降，至多得到 $112$ 组三元组。素数 $2,3,13,19$ 上的射影同余依次排除 $74,32,3,3$ 组，独立地排除了整条弧上的全有理补全。[四张射影图上的同余证书：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/5c0495f74afc62a8405af1b667334cf12b680978/experiments/quantum-geometry/appendix-j-tight-frames/reversed-square-class-cover.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/5c0495f74afc62a8405af1b667334cf12b680978/experiments/quantum-geometry/appendix-j-tight-frames/reversed-square-class-cover.py)

怎样判断一个锚会不会恰好给出六张或十二张表？一旦选到一张有理表，其余表对应于方向 Jacobian $J$ 的有理点。若总数有限，重排三条互异余线的每个轨道大小为六，故 $J$ 有有理二挠点。写 $S=n-2/3$、$C=-10/27+n/3-t$，则 $J$ 的模型为 $Y^2=X^3+(SX+4C^2)^2$。谱根 $v^3-Sv-2C=0$ 通过 $w=-2C/v$、$X=-w^2$ 给出二挠点，逆式为 $w=(SX+4C^2)/X$、$v=-2C/w$。正规锚上 $C\ne0$。

在原四锚特化，谱多项式 $v^3-35851v/106434+117979363/1701560358$ 不可约且判别式非平方，故算术群为 $S_3$。将 $S^3-27C^2$ 沿 $F=0$ 对 $y$ 取结式，每个原四环都得到次数二十四的无重根多项式，与 $\operatorname{Res}_y(F,g)(x^2-1)D_1D_2$ 互素。每个零给一个单换位。在四个无穷点用局部参数 $u$ 将谱根换成 $uv$，三次式约化为有三个互异根的 $z^3-(u^2S)z$。几何群是含换位的正规子群，故也是 $S_3$。行列式与标记覆盖合成的二幂扩张在这二十四个分歧点都不分歧，因而与谱分裂域的唯一二次子域线性无交。拉回后的谱曲线仍几何连通。在次数 $m=1,2,4$ 的锚覆盖上分别有 $24m$ 个简单分歧，Hurwitz 公式给出三个亏格。

将两缺边分别写成 $X/Z,Y/T$，在 $\mathbf P^1(\mathbf F_p)^2$ 上检验齐次行列式 $F=0$、四个三阶主子式乘 $219$ 为平方或零、$dg$ 为平方或零。取 $(j,d,p)=(3,219,17)$，只剩 $(x,y)=(0,16),(1,13)$。相应 $(S,C)$ 为 $(13,2),(12,16)$，代入 $J$ 的方程，两处均好约化，群阶分别为 $21,15$。有理二挠点在好约化的奇素处保持阶，故一个有理补全已迫出正秩。取 $j=2,p=23$、$d$ 为非零平方，同一检验只留下横坐标依次为 $4,8,9,11,11,19,20$ 的七个锚，纵坐标依次为 $6,5,12,6,19,4,16$。七个好纤维的群阶依次为 $18,18,30,33,27,27,15$，均不能容纳十二阶子群。这涵盖十五项中的十二项。

余下三项都被 $17$ 整除，且在 $61$ 为非平方单位。模 $61$ 的十七个可能锚均给好约化。只有 $(9,5),(19,28),(22,34)$ 的方向群阶被十二整除，依次为 $60,72,72$。在锚基群中令 $U=(50,32)$，三个锚的 $24$ 倍依次为 $O,-U,-U$，四个自由生成元的 $24$ 倍依次为 $O,O,O,U$，其中 $U$ 的阶为三。故第四个锚系数 $D$ 模三只能为零或二。但上面的 $17$ 处条件给 $A+C=0$。前两项在 $11$ 为平方，给 $A+C+D=1$。末项被 $q$ 整除，给 $A+C+2D=2$。两者都要求 $D=1$，排除了其余三项的十二张情形。结合[固定锚的计数](#prop-seven-slot-direction-table-count)即得结论。
:::

哪些较低亏格的曲线能够承接这些候选的有理点？只记 $u$、只记 $z$，或只记乘积 $uz$，给出三种遗忘部分坐标的方式。所有通向较低正亏格曲线的映射都来自这三种方式。

::: {.proposition #prop-seven-slot-genus-nine-quotients title="亏格九锚覆盖的商曲线与整数自同态环" status="written-proof" proof="pf-seven-slot-genus-nine-quotients" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.2, Quotients and integral endomorphisms of the genus-nine anchor covers" request="https://github.com/the-omega-institute/trureturing-requests/issues/1543"}
在三个原比例、原符号四环中，令 $B$ 为联立 $u^2=D_1/b$ 与 $z^2=g/d$ 的光滑射影覆盖，$b,d\in\mathbf Q^\times$。在代数闭包上，$B$ 的自同构群由 $u,z$ 的独立换号生成，同构于 $C_2\times C_2$。到亏格一曲线的非常值映射都经只记 $u$ 的商，亏格介于二与八之间的商恰有只记 $z$ 和只记 $uz$ 的两条，均为亏格五，计至目标同构。从 $B$ 到射影直线的非常值映射最低为四次。固定一个数域后，次数小于八的闭点除有限个外都是椭圆商上某个闭点的完整二次纤维。特别地，次数为一、三、五或七的闭点合起来只有有限多个。到射影直线且不经椭圆商的映射，几何最低次数恰为八。

Jacobian 在同源意义下分成维数为 $1,4,4$ 的三个因子。它们绝对单且彼此不同源。按这三个因子取坐标，几何自同态环为
$$\{(m,n,k)\in\mathbf Z^3:m\equiv n\equiv k\pmod 2\}.$$

对每个有理扭转，全 Jacobian、两个亏格五商的 Jacobian 以及三个分歧二覆盖的 Prym，其有理挠子群均为 $\mathbf Z/2$。覆盖上的一个有理锚在每个四维因子上各给一个无穷阶点。因此有有理锚时，Jacobian 的有理秩至少为六，且含一个 Zariski 稠密的有理循环子群。固定 $b=219$ 时，无穷多个正平方类 $d$ 有这样的锚。

这枚有理二挠点给出标记覆盖 $B\to C_d$。在 $b=219$ 的 $15+2+2$ 个候选中，行列式商 $C_d$ 的每个正定可行有理锚都恰有两个有理提升。因此可在亏格五曲线上寻找锚，再检验该锚能否同时补出三条射线。其中十六个候选的全部有理点都能提升。在 $j=3,4$ 各自的非原扭转上，按标记取商的对偶二同源还具有平凡 Selmer 群。

每个四维 Prym $P$ 的有理二幂同源类恰有三个有理同构类型。若 $T$ 是椭圆基 $E$ 的非零有理二挠点，$\pi$ 是亏格五商到 $E$ 的映射，则三者依次为 $P$、主极化的 $R=P/\langle\pi^*T\rangle$ 以及 $P^\vee=P/\pi^*E[2]$。两次商映射的次数都是二，三个顶点的有理挠子群依次为 $\mathbf Z/2,\mathbf Z/2,0$。

椭圆二覆盖上的十六个分歧点按八对排列。它们的 Galois 群为 $W(D_8)=(\mathbf Z/2)^7\rtimes S_8$，允许任意置换八对并在偶数对内换位。取含原锚的扭转 $b=d=219$，九是出现无穷多个闭点的最小奇数次数。在每个原四环上都可取无穷多个九次正定实锚，其数域的正规闭包具有群 $S_9$。

若要求八次函数经行列式商 $C_d$ 拉回，就要在该商上找一个不经椭圆基的四次函数。在全局二余类与地方三余线筛留下的 $20+2+2$ 个扭转中，恰有 $8+2+1$ 个在每个完备化都有这种四次函数，各处可取不同函数。
:::

::: {.proof #pf-seven-slot-genus-nine-quotients}
换号群的特征标给出椭圆因子和两个四维因子。后两者分别是两条亏格五商到椭圆锚基的范数映射之核的单位分量。在三个四环上分别取素数对 $(23,31),(17,23),(19,29)$。在每个素数的一至四次剩余域扩张上，计算 $g$ 和 $gD_1$ 的二次特征和就得到两个四维因子的 Frobenius 多项式。两者皆不可约，异根之比及跨因子根之比均非单位根。在任意有限扩张上，它们仍给出两个不同的不可约多项式。Tate 定理与良约化特化将每个因子的几何自同态代数嵌入对应的两个 Frobenius 域。程序逐一求出子域，两个域唯一的非平凡真子域均为四次且判别式不同。椭圆因子的两个常态约化也有不同的虚二次域。因此三个因子的几何自同态代数均为 $\mathbf Q$。[逐点计数、子域与结果式证书：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/be7a467326d3e896fe7d0e026365d83fbdc1b4e4/experiments/quantum-geometry/appendix-j-tight-frames/genus-nine-anchor-covers.md#2-frobenius-polynomials-and-geometric-endomorphisms) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/be7a467326d3e896fe7d0e026365d83fbdc1b4e4/experiments/quantum-geometry/appendix-j-tight-frames/genus-nine-frobenius.gp)

这两个四维因子的扭转类分别是 $d$ 和 $bd$。设 $f$ 是未扭转因子良约化的 Frobenius 多项式。不分歧时，有理挠子群的阶整除 $f(1)$ 或 $f(-1)$。分歧时，在局部二次扩张上约化仍对挠点单射，惯性按负号作用而固定剩余域，故挠点约化到有理二挠。三支分别在 $\{23,59\},\{31,59\},\{19,29,41\}$ 取 $\mathrm{lcm}(f(1),f(-1))$ 的最大公因数，两因子均得二。椭圆基的有理二挠点拉回给出等号。设 $Q_i$ 为锚在第 $i$ 个亏格五商的像，$\sigma_i$ 为该商到椭圆基的对合。分歧点次数为八，故 $Q_i\ne\sigma_iQ_i$。若 $[Q_i-\sigma_iQ_i]$ 是挠点，则 $2Q_i\sim2\sigma_iQ_i$ 给出二次函数，与亏格五的椭圆二覆盖的 Castelnuovo–Severi 界矛盾。椭圆因子秩四，两个无穷阶类又分属不同源的绝对单因子，故秩至少六。在三个因子上各取一个无穷阶点，其生成的循环群在积中稠密。固定 $b=219$，椭圆二覆盖上有无穷多个有理点趋近原锚，此处 $g>0$。每个固定的 $d$ 由 Faltings 定理只贡献有限个锚，故出现无穷多个正平方类。 [统一挠界与无穷阶除子：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/be7a467326d3e896fe7d0e026365d83fbdc1b4e4/experiments/quantum-geometry/appendix-j-tight-frames/genus-nine-anchor-covers.md#3-torsion-of-the-fourfolds-and-divisors-of-infinite-order) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/be7a467326d3e896fe7d0e026365d83fbdc1b4e4/experiments/quantum-geometry/appendix-j-tight-frames/genus-nine-frobenius.gp)

要把挠界传到全 Jacobian，先对椭圆商的群阶取最大公因数，两条二同源椭圆曲线的有理挠子群均为二阶。全 Jacobian 的有理挠点向两个亏格五商取范数，像属于各自的四维 Prym。无分歧拉回杀去这两个像，故原挠点被换 $z$ 号的对合固定。对其线丛取线性化，十六个分歧点上的符号由 Galois 保持到整体改号。偶数对内换位先迫使每对同号，八对的置换再迫使各对同号。因此线丛从椭圆商下降，其唯一非零有理挠点拉回给出全 Jacobian 的唯一非零有理挠点。它也在八维范数核中。亏格五商的挠点拉回后落在这个椭圆因子内，而无分歧拉回的核也来自椭圆基，故两个亏格五商的有理挠点各自均从椭圆基拉回。 [全图的范数、拉回与分歧点符号：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/be7a467326d3e896fe7d0e026365d83fbdc1b4e4/experiments/quantum-geometry/appendix-j-tight-frames/genus-nine-anchor-covers.md#4-torsion-of-the-full-diagram) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/be7a467326d3e896fe7d0e026365d83fbdc1b4e4/experiments/quantum-geometry/appendix-j-tight-frames/genus-nine-kummer.gp)

设 $T$ 是椭圆基的非零有理二挠点，$\pi:C_d\to E$，$J=\operatorname{Jac}(C_d)$。对 $J\to J/\langle\pi^*T\rangle$ 的对偶二同源，连接同态的自然性给出 $\delta(D)=\kappa_E(\pi_*D)$，其中椭圆 Kummer 同态在正则点上取平方类 $[-D_1]$。两个非原扭转的实点都映入 $\kappa_E<0$ 的分量，各支相应的有理像只有两类。在 $j=3,4$ 分别取 $p=41,2461741027$。若一个局部闭点的 $D_1$ 有奇赋值，则 $x$ 整，且由 $D_1D_2$ 为平方知两主子式约化为零。各支在给定素数下都只有一个公共零点。在此点，$g/d$ 分别约化为非平方单位 $29,992230875$，故闭点剩余次数为偶数。于是 $-D_1$ 在任一闭点的范数都有偶赋值。每支负的有理像中都只有 $-219$ 满足此条件，恰给出两个有理提升。 [公共零点与闭点范数：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/be7a467326d3e896fe7d0e026365d83fbdc1b4e4/experiments/quantum-geometry/appendix-j-tight-frames/genus-nine-anchor-covers.md#5-markings-two-common-zeros-and-two-rational-lifts) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/be7a467326d3e896fe7d0e026365d83fbdc1b4e4/experiments/quantum-geometry/appendix-j-tight-frames/genus-nine-kummer.gp)

同一赋值条件也约束零次除子的范数。结合实处和椭圆二同源下降，$j=4$ 的 Selmer 群已经为零。对 $j=3$ 再取 $p=175146367001$，此处 $v_p(d)=1$。行列式的八个简单零点约化成一次和七次两个因子，两者上 $-D_1$ 的剩余范数都是平方。若闭点分歧指数为偶数，其范数约化自带偶重数，若为奇数，则闭点必约化到这两个因子之一。这就排除了 $j=3$ 剩下的非平凡类，得到同样的消失结论。 [实分量、分歧因子与二同源计算：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/be7a467326d3e896fe7d0e026365d83fbdc1b4e4/experiments/quantum-geometry/appendix-j-tight-frames/genus-nine-anchor-covers.md#6-the-mordellweil-group-the-kummer-image-and-the-selmer-groups) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/be7a467326d3e896fe7d0e026365d83fbdc1b4e4/experiments/quantum-geometry/appendix-j-tight-frames/genus-nine-kummer.gp)

把同一 Kummer 判据用到其余候选即可回到概率表问题。标记类 $u$ 要求 $-uD_1,-uD_2,dg$ 同时为平方。对[候选表](#prop-seven-slot-four-cycle-metric)中 $j=2$ 的十五个 $d$，在两个射影坐标的四张图上细分素数 $2,3,13,19,31,47$ 的剩余圆盘，逐项排除四十二个备选类。在 $j=3,4$ 的原扭转上，三进圆盘排除各自另一负类。余下三处可能的额外标记均为正类 $25964038218149$，而正定锚的 $D_1>0$。 [十九个候选的整数圆盘证书：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/be7a467326d3e896fe7d0e026365d83fbdc1b4e4/experiments/quantum-geometry/appendix-j-tight-frames/genus-nine-anchor-covers.md#7-residue-disk-certificates-on-the-nineteen-candidates) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/be7a467326d3e896fe7d0e026365d83fbdc1b4e4/experiments/quantum-geometry/appendix-j-tight-frames/genus-nine-residue-disks.py)

为看清三个同源顶点，记 $K=\pi^*E[2]$。$P[2]/K$ 是八个分歧点的偶子集模取补，作为 $S_8$ 模简单。任何 $P[2]$ 上的不变非零泛函必须在 $K$ 上非零，其核与 $K$ 交于 $\langle\pi^*T\rangle$。对两个分歧点的和取一半，此泛函便在 $E/\langle T\rangle\to E$ 上选定该和的一个提升。但八对分歧点的 Galois 群允许交换其中一个标号下的两点，同时在这两个标号以外再交换一对。这会改换所选提升。故对偶 Prym 没有有理二挠。极化之核 $K$ 给出至主极化商 $R$ 的第一次同源。由偶子集模的简单性和主极化的正交补，$P[2],R[2],P^\vee[2]$ 的非零真子模分别只在维数 $1,2$，$1,7$，$6,7$ 各出现一次。将倍二映射通过相应商分解，再逐层对二幂核的二挠取商，就穷尽了三个顶点。 [分歧对的提升与全部同源核：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/be7a467326d3e896fe7d0e026365d83fbdc1b4e4/experiments/quantum-geometry/appendix-j-tight-frames/genus-nine-anchor-covers.md#8-the-two-power-isogeny-class-of-a-prym)

换号已生成三个整坐标同奇偶的子环。更大的整数环会含有一个各坐标为零或一的非平凡幂等元。正 Rosati 对合逐一固定三个因子，该幂等元便会把 Jacobian 的主极化分成直积，与 theta 除子不可约矛盾。只给 $z$ 换号有十六个不动点，故 $B$ 不能超椭圆，否则此对合在超椭圆直线上至多固定两点，其上至多有四点。环的八个符号单位中，已知换号占四个。再多一个便会给出在全部微分上作用为负的对合，其商应为亏格零，故已知换号穷尽自同构。椭圆二覆盖有分歧，范数核连通，因而所有椭圆商都经它。其余较低亏格商的 Jacobian 维数只能为四、五或八，Riemann–Hurwitz 排除八，余下只能是对合商。合成椭圆商与二次函数给四次到直线的映射，而三次函数与椭圆二覆盖会由 Castelnuovo–Severi 不等式迫亏格至多为四。

设次数 $m<8$ 的闭点除子 $D$ 不含椭圆二覆盖 $\pi$ 的完整几何纤维。其截面在 $\pi_*\mathcal O_B(D)$ 中无处为零，商线丛的次数由 Euler 特征算得 $m-8<0$。故 $D$ 是其类的唯一有效代表，以椭圆基的任意非平凡零次线丛扭转后均无截面。由 Mordell–Lang，$W_m$ 的有理类落在有限个阿贝尔子簇平移上。Debarre–Fahlaoui 的界将这些子簇的维数限制到 $m/2<4$，唯一可能的正维子簇便是椭圆因子。上述消失结论只留下有限多个孤立类。若 $D$ 含一个完整纤维，取其所有共轭便得到整个 $D$。最后，Castelnuovo–Severi 给独立映射次数下界八。在只记 $z$ 的亏格五商上，$z^2=g/d$ 配方给光滑二次曲面。锚四次方程在其上截出 $(4,4)$ 曲线，换 $z$ 的号交换两族直线。任一族给出的四次映射拉回至 $B$ 即达到八次。 [低次闭点与八次构造：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/be7a467326d3e896fe7d0e026365d83fbdc1b4e4/experiments/quantum-geometry/appendix-j-tight-frames/genus-nine-anchor-covers.md#9-low-degree-points-and-the-degree-eight-construction)

八个基分歧点的群为 $S_8$。各点的两个提升相差 $u$ 的符号，而八个 $D_1/b$ 的积为非零有理平方，故换号总数为偶。三个分支分别在素数 $103,59,41$ 有循环型 $[1,2,5]$，其二次因子上 $D_1/219$ 的范数均非平方。Frobenius 的十次幂只在该二循环的两个标号上换号，所有共轭生成整个偶换号群。改变 $b$ 所引入的常数平方根也被十次幂固定。[分歧域与二挠的计算：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/be7a467326d3e896fe7d0e026365d83fbdc1b4e4/experiments/quantum-geometry/appendix-j-tight-frames/genus-nine-anchor-covers.md#10-the-sixteen-branch-points) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/be7a467326d3e896fe7d0e026365d83fbdc1b4e4/experiments/quantum-geometry/appendix-j-tight-frames/genus-nine-branch-points.gp)

原锚有有理提升。在椭圆二覆盖上记 $v^2=D_2/219$，以 $1,x,y,xy,u,v,uy,vy$ 的线性组合 $s$ 拟合 $z$ 在该点的前七项 Taylor 系数，以 $h$ 表示同一齐次方程的核向量。函数 $(z-s)/h$ 的两个截面共用的极点除子次数至多十六，又有七阶基点。模 $101$ 的纤维有九个不同几何原像，故度数恰为九。剩余纤维中的八循环与换位给出算术群 $S_9$，同一素数处出现的两种判别式符号给出相同的几何群。Hilbert 不可约性与实逼近给出原正定锚附近的九次锚。[九次函数与可分纤维：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/be7a467326d3e896fe7d0e026365d83fbdc1b4e4/experiments/quantum-geometry/appendix-j-tight-frames/genus-nine-anchor-covers.md#11-a-function-of-degree-nine) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/be7a467326d3e896fe7d0e026365d83fbdc1b4e4/experiments/quantum-geometry/appendix-j-tight-frames/genus-nine-branch-points.gp)

在 $C_d$ 的典范模型中，加上坐标 $w=xy$ 得到三个二次方程。秩四二次曲面的一族平面切出四次函数，其两族平面的定义域由四元判别式决定。三个方程的线性组合给一个矩阵网；略去经椭圆基的部分，剩下的秩降轨迹是光滑平面四次曲线。两族平面在这条曲线上给出亏格七的二覆盖，于四个无穷点分歧。在正的局部见证处，曲线的局部锚点还保证对应的二次曲面分裂。逐球检查三个射影坐标图，并对其余大素数使用 Hasse–Weil 界，第一支的十二条和第三支的一条在某一处没有这样的四次函数。 [亏格七参数曲线与逐处证书：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/be7a467326d3e896fe7d0e026365d83fbdc1b4e4/experiments/quantum-geometry/appendix-j-tight-frames/genus-nine-anchor-covers.md#12-local-degree-four-maps-on-the-determinant-quotient) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/be7a467326d3e896fe7d0e026365d83fbdc1b4e4/experiments/quantum-geometry/appendix-j-tight-frames/genus-nine-quartic-pencils.gp)

:::

次数八是椭圆整纤维之外的第一个临界值。一个闭点能否在曲线上连续移动，由其除子类的截面数决定。称 $h^0(\mathcal O(D))=1$ 的闭点为刚性闭点，它是其线性等价类中唯一的有效除子。

::: {.proposition #prop-seven-slot-degree-eight-prym title="八次铅笔与刚性锚的剩余域" status="written-proof" proof="pf-seven-slot-degree-eight-prym" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.2, Degree-eight pencils and the residue fields of rigid anchors" request="https://github.com/the-omega-institute/trureturing-requests/issues/1543"}
在上述亏格九曲线 $B$ 上固定一个数域。将相差目标坐标变换的映射视为同一支，不经椭圆二覆盖 $p:B\to E'$ 的八次铅笔只有有限多支。除有限例外，八次闭点或者是 $p$ 的整纤维，或者是这些铅笔的纤维，或者是刚性闭点，其类落在某个无分歧商 $q_i:B\to C_i$ 的典范范数纤维的奇分量，即范数为 $K_{C_i}$、截面数为奇数的分量。

若 $B$ 有有理锚，则保留 $z$ 的商 $q_1$ 的奇分量上有无穷多个刚性八次闭点。可选取一列，使两个缺边平方 $x^2,y^2$ 各自生成该点的八次剩余域，且每个剩余域的正规闭包都是与先前所有正规闭包的合成域线性无交的 $S_8$ 扩张。三个原扭转 $b=d=219$ 都满足有理锚条件。
:::

::: {.proof #pf-seven-slot-degree-eight-prym}
独立铅笔的两个截面在 $p$ 的一般二点纤维上独立。其推前秩二、次数零，故两截面的楔积处处非零，推前为 $\mathcal O^2$。于是截面数为二，线丛的范数固定。由 Mordell–Lang，无穷多个独立铅笔会在该范数纤维的 $W^1_8$ 中产生正维阿贝尔平移。它落在 $\operatorname{Nm}_p$ 的核中，核的单位分量同源于两个绝对单四维因子之积，故其维数 $a$ 至少为四，而 Debarre–Fahlaoui 的界给 $2a+2\le8$。若八次闭点 $D$ 有 $h^0(D)\ge2$，其完整线性系的基除子在 Galois 作用下不变，只能为空，故一般两截面给出以 $D$ 为纤维的八次铅笔；该铅笔若经 $p$，则 $D$ 是 $p$ 的整纤维。对不含完整二纤维的刚性除子，推前有子丛 $\mathcal O$ 和次数零商线丛，一般椭圆扭转无截面，故 $\mathcal O(D)+p^*J_{E'}$ 不包含于 $W_8$。Mordell–Lang 给出的阿贝尔平移因而不含椭圆因子，而 Debarre–Fahlaoui 的界给维数至多四，于是 $W_8$ 中只能留下零维或四维平移。后者在 theta 除子的维数界上取等，分类定理给出亏格四的二次商或无分歧二覆盖的奇分量。已知 Klein 四元群的三个商亏格为 $1,5,5$，故只余两个奇分量。[Debarre–Fahlaoui 的维数界](https://www.numdam.org/item/CM_1993__88_3_235_0/) · [Ciliberto–Mendes Lopes–Pardini，定理 3.1](https://arxiv.org/abs/1307.4771)

令 $H$ 为 $g$ 的四个极点之和，每点计一次，则 $K_{C_1}=r_1^*H$。这四点在 $E'$ 上都由 $\mathbf Q(\sqrt{-1/b})$ 分裂，因为在 $x$ 的极点 $D_1/x^2\to-1$，在 $x=\pm1$ 处 $D_1=-(a\mp c)^2\ne0$。各选一个提升，其和在共轭下改变四次同一二挠点，故给有理类 $S$，它在 $q_1$ 下的范数为 $r_1^*H=K_{C_1}$。由 $p_*\mathcal O_B=\mathcal O\oplus N^{-1}$ 且 $\deg N=8$，$p^*S$ 有四个截面，位于偶分量。若 $P$ 为有理锚，$s$ 为 $q_1$ 的对合，平移 $[P-sP]$ 切换到奇分量，否则有一次线丛沿无分歧二覆盖下沉，次数矛盾。奇分量是正秩绝对单 Prym 的平移，故有理点稠密。$\operatorname{Sym}^8B\to\operatorname{Sym}^8C_1$ 有限，典范线系维数为四，奇分量也四维且每类都有效。因此一般类仅有一个有效除子，其范数遍及一般典范截面。

在一般典范超平面的八个交点上各选一个提升。单相切的超平面交换两对标号，十六标号的点关联簇不可约。沿生成树定号后，普通换位生成 $S_8$，传递性又迫使出现一次带号换位。它与同顶点的普通换位相乘给出两对同时换号，其共轭给出全部偶数对内换号，故总单值群为 $(\mathbf Z/2)^7\rtimes S_8$。改变单个提升相当于用 $[P-sP]$ 平移，故两个轨道分属两个分量。奇选择的稳定子在八点上是 $S_8$。可选相容的奇提升，使一个相切惯性仍作换位；换位的共轭生成全群，故奇分量上的正规覆盖没有非平凡无分歧子覆盖。在任何先前所得的合成域上，对同一稠密有理子群应用阿贝尔簇的整纤维定理，便得到下一项线性无交的正规闭包。曲线 $C_1$ 典范嵌入，具有相同 $x^2$ 或 $y^2$ 的点对只成一维族，通过每对的超平面余维二。因此可令两个平方的八个共轭值各自互异。[Corvaja 等，定理 1.4](https://doi.org/10.1112/S0010437X22007746)
:::

平方读数抹去了单位列的符号。对平方长 $7884$ 的四根已知列，这会改变补全所需的数域。取保留率 $97/195$，指定这四列的六个非对角平方读数中的任意五个。数域次数均相对于 $\mathbf Q$，槽位保留标号。[五地址的恢复条件](appendix-j-s03-s01-klein64-arithmetic-index.md#prop-klein64-partial-address-hasse)

::: {.proposition #prop-seven-slot-completion-fields title="五个读数决定的补全数域次数" status="written-proof" proof="pf-seven-slot-completion-fields" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.2, Fields of completion from five readings" request="https://github.com/the-omega-institute/trureturing-requests/issues/1537"}
整张概率表的最小定义域次数为二。有一张达到此界的表，$64$ 个有向地址中恰有 $20$ 个无理，实现它的固定态系数生成八阶二面体扩张。固定原来的四列及行列式符号，次数至多二的补全总共只有有限个，而次数至多八的全实域上的补全在每个实连通分量中稠密，故使补全稠密的最小次数上界介于四与八之间。记证明中的两条椭圆曲线为 $E_1,E_0$。若 $\operatorname{Sha}(E_1)$ 的 $2$-准素部分有限，全实循环四次域上的补全在每个实连通分量中稠密，该上界恰为四。若 $\operatorname{Sha}(E_0)$ 的 $2$-准素部分有限，固定一个显式实二次域，也能在这四列的整个实概率表族中稠密地取表，并同时使全部十五条可变边无理、对应的固定态系数生成八次数域。

固定这四根原锚及其带号 Gram 配置，保持原实谱，令 $L=\mathbf Q(Y_{ij}:1\le i,j\le 8)$。所有代数概率表的 $[L:\mathbf Q]$ 恰为全部正偶数。对每个这样的 $n\ge4$，以及 $E_0(\mathbf Q)$ 无限时（特别是 $\operatorname{Sha}(E_0)$ 的 $2$-准素部分有限时）的 $n=2$，可使 $L$ 为全实 $n$ 次域、正规闭包群为 $S_n$，并使 $34$ 个有向地址有理，其余 $30$ 个地址各自生成 $L$。同一族可使带号单位 Gram 与固定态系数生成全实 $4n$ 次域 $F$。它是 $L$ 上的双二次扩张，正规闭包群为 $((\mathbf Z/2)^2)^n\rtimes S_n$。三十个可变系数按每组十项各生成一个 $2n$ 次域。这三个域与 $\mathbf Q,L,F$ 列尽 $F$ 的子域。

若三根补线作为无序集合在有理数上定义，则其三次式只有两种分解型。一次乘不可约二次时，$44$ 个有向地址有理，另 $20$ 个生成同一实二次域。不可约三次时，$34$ 个地址有理，另 $30$ 个按每组十项生成三个共轭三次域，合成整表的全实 $S_3$ 六次域。后一情形的带号单位 Gram 域除有限多个参数外都是全实 $S_4$ 二十四次域。这两种例外对应的亏格三曲线有一对互为对偶的八次同源，作用在它们的 Jacobian 上。两边的有理挠群均为四阶循环群。任一例外曲线有有理点便要求共同的有理秩为正。
:::

::: {.proof #pf-seven-slot-completion-fields}
奇次实扩域中的表可由行和与对角恢复谱隙，这些至多二次的数必为有理数。五个读数的分支消元只需排除没有有理根的二次式和四次式，它们没有奇次不可约因子。余下的实分支带有非平凡的二挠扭子类或锥曲线类。限制再取核范数等于乘扩张次数，故这些类在奇次扩域中仍非零。[五读数补全数域：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/201607c7f5d007176d893e89241d612267f2e0ab/experiments/quantum-geometry/appendix-j-tight-frames/five-reading-completion-fields.md#1-odd-degree-fields) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/201607c7f5d007176d893e89241d612267f2e0ab/experiments/quantum-geometry/appendix-j-tight-frames/five-reading-completion-fields.py)

在该四列的正交补全坐标中，无迹对称矩阵 $K$ 的对角为 $(840,-1764,924)$，上三角非对角元为 $(1191,-127,1210)$。取它的一根零向量 $u=(442,-140,525)$。令 $A=u^\mathsf Tu=490589$，$d=-u^\mathsf T\operatorname{adj}(K)u=497238132889$。$u^\perp$ 中两条零线正交，在 $F=\mathbf Q(\sqrt d)$ 上共轭。把 $u$ 和两线依次放入第五、六、七槽，共轭恰交换末两线。前五槽各自到这两线的平方内积之差依次有符号 $+,-,+,-,-$，故恰有十条无向边、二十个有向读数无理。取一条线的 $F$ 上生成元 $v$，记 $B=v^\mathsf Tv$。两共轭向量的叉积给出 $N_{F/\mathbf Q}(B)=Ad$ 乘有理平方。$A,d$ 互素且平方自由，故 $M=F(\sqrt A,\sqrt B)$ 次数为八。单位化的列落在 $M$，而它们与张满空间的有理锚列的内积又恢复两平方根。共轭将 $\sqrt B$ 送到 $\sqrt{Ad}/\sqrt B$ 的有理倍数，与仅翻转 $\sqrt A$ 的自同构不交换，故群为八阶二面体群。[五读数补全数域：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/201607c7f5d007176d893e89241d612267f2e0ab/experiments/quantum-geometry/appendix-j-tight-frames/five-reading-completion-fields.md#2-the-quadratic-table) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/201607c7f5d007176d893e89241d612267f2e0ab/experiments/quantum-geometry/appendix-j-tight-frames/five-reading-completion-fields.py)

先给出不依赖秩的稠密性。$d(\ell)=-\ell^\mathsf T\operatorname{adj}(K)\ell$ 在整个实锥上为正，故每个有理第一方向 $\ell$ 上另两线实且定义在 $\mathbf Q(\sqrt{d(\ell)})$ 上。取其中一线的生成元 $v$，记 $B=v^\mathsf Tv$，则三根单位列 $\ell/\sqrt{\ell^\mathsf T\ell}$、$v/\sqrt B$、$(\ell\times v)/\sqrt{(\ell^\mathsf T\ell)B}$ 落在全实域 $\mathbf Q(\sqrt{\ell^\mathsf T\ell},\sqrt{d(\ell)},\sqrt B)$ 中，次数至多八。有理点在实锥中稠密，而补全的实点到第一方向是无分支的有限覆盖，故这些补全在每个实分量中稠密。

有理单位列由亏格一曲线 $U:\ u^\mathsf TKu=0,\ u^\mathsf Tu=w^2$ 描述。它二重盖住具有有理点的锥曲线，又由各处的补全得到局部点。其雅可比簇是 $E_1:\ Y^2=X^3+SX^2-4C^2$，其中 $S=\tfrac12\operatorname{tr}K^2=5234246$，$C=\tfrac12\det K=-2123628534$。$E_1$ 的二次下降给出二 Selmer 维数一且无有理二挠，故 $\operatorname{rank}E_1(\mathbf Q)+\dim\operatorname{Sha}(E_1)[2]=1$。若 $\operatorname{Sha}(E_1)$ 的 $2$-准素部分有限，Cassels–Tate 配对交错且非退化，$\dim\operatorname{Sha}(E_1)[2]$ 为偶数，于是秩为一且 $\operatorname{Sha}(E_1)[2]=0$，处处局部平凡的挠子 $U$ 有有理点。这时有理单位列在实单位分量中稠密，换号又交换两个分量。此时 $A=1$，射影方向的障碍保证 $d$ 非平方。写 $N(B)=db^2$，则 $\sqrt B\mapsto b\sqrt d/\sqrt B$ 提升共轭，其平方将 $\sqrt B$ 变号，所以 $F(\sqrt B)$ 为全实循环四次域。每一实单位列在固定定向下局部有四种连续补全，故稠密性提升到每个实分量。[五读数补全数域：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/201607c7f5d007176d893e89241d612267f2e0ab/experiments/quantum-geometry/appendix-j-tight-frames/five-reading-completion-fields.md#3-rational-unit-columns) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/201607c7f5d007176d893e89241d612267f2e0ab/experiments/quantum-geometry/appendix-j-tight-frames/five-reading-completion-fields.py)

上述十六重覆盖的七个惯性元素互异，每个非平凡甲板变换至多固定八点。若亏格十三曲线有亏格零或一的二重商，其对合由 Castelnuovo–Severi 界唯一，且由 Riemann–Hurwitz 有 $28$ 或 $24$ 个不动点。因此它与甲板群交换且不属于甲板群，$(C_2)^4$ 必忠实作用在商上。亏格零与一的几何自同构群所容纳的初等阿贝尔二群秩分别至多二与三。故曲线既非超椭圆也非双椭圆，Harris–Silverman 的定理给出全部次数至多二的点有限。此例是否有个别二次补全仍开放。[Harris–Silverman，推论 3](https://doi.org/10.1090/S0002-9939-1991-1055774-0)

最后固定 $F=\mathbf Q(\sqrt{497238132889})$。有序射影方向组成亏格一曲线 $W$，上面的二次表示例给出一点 $P\in W(F)$。其雅可比簇 $E_0$ 的有理挠群为 $\mathbf Z/3$。$E_0$ 的二次下降给出二 Selmer 维数三，Cassels–Tate 配对的二部分给出 $\operatorname{Sha}(E_0)[2]/2\operatorname{Sha}(E_0)[4]$ 维数二，故秩至多一；若 $\operatorname{Sha}(E_0)$ 的 $2$-准素部分有限，秩恰为一。此时 $P+E_0(\mathbf Q)$ 在 $P$ 所在的实圆上稠密。由于 $d(\ell)>0$，$W$ 到第一方向的二覆盖在实锥上无分支，$W(\mathbf R)$ 的两个实圆被交换末两线的甲板对合互换，故该轨道与它在此对合下的像在两个实圆上分别稠密。十五个可变边函数均为八次映射，$E_0(F)$ 又无非零二挠，故非零平移 $\sigma P-P$ 不能保持任何一个函数，其中 $\sigma$ 为 $F$ 的共轭。每条轨道仅有有限多个点使某一边有理。单位化至多需开出两根向量长度的平方根，若所得扩张对 $F$ 次数至多二，便给出 $Y$ 在 $F$ 上的低次点，前段定理保证这类点总共有限。其余概率表有三十个无理有向读数，固定态由锚列恢复，系数域对 $\mathbf Q$ 次数为八。[五读数补全数域：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/201607c7f5d007176d893e89241d612267f2e0ab/experiments/quantum-geometry/appendix-j-tight-frames/five-reading-completion-fields.md#4-density-over-a-fixed-quadratic-field) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/201607c7f5d007176d893e89241d612267f2e0ab/experiments/quantum-geometry/appendix-j-tight-frames/five-reading-completion-fields.py)

若只指定无序的三根补线，整张表的数域由[三次笔](#prop-seven-slot-four-cycle-rational-table)中一条三次式的根生成。正定度量 $H$ 下，每个实根的正交平面上，$K=q-H$ 限制为非零的无迹二次型，故有两个相异实伴根。循环商与有序曲线在有理数上均无点，排除了判别式为平方的纤维。于是一个有理根留下两个二次共轭根，三个不可约根则生成全实 $S_3$ 域。

每根 $\ell$ 对应五对读数，包括它对四根锚的平方读数以及另外两根补线之间的平方读数。令 $N=\ell^t q\ell$，后一项为 $1+S-\ell^t qDq\ell/N$，因为 $D$ 是三根归一化补线的外积和，$S$ 是三对平方相关之和。把五个函数分别写成 $A(t)/N(t)$ 并约分，对三次笔 $F_u(t)$ 消去 $t$。所得三次取值多项式的判别式，除常数外，等于笔的不可约四次判别式乘一个不可约六次式的平方；笔的无穷处也有三个不同的取值。因此每个地址恰生成该根的域。每根有十个有向地址，余下三十四个取固定有理值。两种次数分布随之确定。

首根 $t$ 有理时，两项平方类还能决定二次表域如何提升为带号域。令 $B=\operatorname{disc}_s h(t,s)$、$N=\ell(t)^tq\ell(t)$。固定第一根线的群是阶八二面体群，它的两个独立二次特征分别记录互换伴根及反转第一单位列，特化为 $B,N$ 的平方类。若 $N,BN$ 均非平方，两特征独立，带号域的群即为整个阶八二面体群。若 $N$ 为平方，互换伴根的提升固定有向首列，绕它旋转四分之一周，故得循环四次域。若 $BN$ 为平方，两个特征相同，带号域为 $\mathbf Q(\sqrt B,\sqrt{n_2})$，其中 $n_2$ 是在 $\mathbf Q(\sqrt B)$ 上取的伴根代表的平方长。所得为二次域或双二次域。最后一种情形落在亏格三曲线 $v^2=B(t)N(t)$ 上，因为两四次式的简单零点互不相交。

给三根单位列加上符号并固定行列式定向，覆盖群便成为保持定向的带号置换群 $S_4$。三个不可约根的特化群满射到 $S_3$。偶换号群 $V_4$ 的三个非零元被这个 $S_3$ 传递置换，故特化群要么为 $S_4$，要么稳定四条体对角线 $[\pm v_1\pm v_2\pm v_3]$ 中的一条，此时带号域仍为六次。选择一条体对角线得到四重覆盖。笔的四个分支值处各有两根重合且各向同性，方向排序与单位列换号各分歧两次，总惯性阶为四。这四处分歧已经覆盖定向曲线的十二个换号分歧点。Riemann–Hurwitz 给四重商的亏格为三，故它只有有限多个有理点。

把四条体对角线视为四面体的顶点。顶点曲线记为 $X$。在六条无向棱中选一条，其稳定子交换该棱的两端，也可交换另外两个顶点，正是上面两个二次特征相等的子群。因此棱曲线为 $H:y^2=BN$。每个顶点对应三条相邻棱，每条棱又对应两个端点。往返一次，原顶点出现三次，别的顶点各出现一次。整层纤维在 Jacobian 上作用为零，故往返对应等于倍二。两边都是三维，入射与转置互为对偶，所以各有次数八。在笔的四个分支值上，棱曲线各有两个 Weierstrass 点，同在顶点曲线的唯一分歧点上取两倍。四个配对点差只有总和为零这一个关系，给出棱到顶点同源的全部核。该核作为 Galois 模等于 $\mathbf F_2^4/\langle(1,1,1,1)\rangle$，由 $S_4$ 置换四个分支值，其有理不变量为零。

在欧氏补全坐标中取前述无迹矩阵 $K$，置 $N=\ell^t\ell$、$B=-\ell^t\operatorname{adj}(K)\ell$。记超椭圆纤维类为 $F$，$D_N$ 为 $N$ 的四个分歧点之和。两组四根各承载同一个 $S_4$ 作用。偶子集模互补描述二挠，而换位有不动点，因此 $T=[D_N-2F]$ 是唯一的非零有理二挠点。对任一特征值 $\lambda$，矩阵 $-\operatorname{adj}(K)-\lambda^2 I-\lambda K$ 在另两个特征空间上消失，秩为一。于是锥上 $B-\lambda^2 N$ 是平方乘常数，截面 $y=\lambda N$ 的除子为 $D_N+2D_\lambda\sim4F$。三个共轭的 $[D_\lambda-F]$ 相加给出一个有理四阶点。在 $5,11,151$ 的良约化群阶依次为 $144,1312,3441224$。模 $151$ 两个四次式都分为一次乘三次，给出二维二挠和指数四的二部，故棱曲线的有理挠群为 $C_4$。该群单射到顶点 Jacobian。反向核的有理二挠由四个字母上全一的偶向量生成，而模 $41$ 顶点 Jacobian 的群为 $C_4\times C_{22516}$，故顶点侧的有理挠群也为 $C_4$。

在 $X(\mathbf F_{41})$ 的全部五十二点上，$4[4P-K_X]$ 均非零，故有理顶点给出无限阶类。在棱侧，有理点必避开两个四次分歧轨道。若 $[2P-F]$ 为挠点，则 $8P\sim4F$。线系由 $1,t,t^2,t^3,t^4,y$ 张成，这要求 $y=\sqrt{BN}$ 与一个四次多项式在 $P$ 有八阶接触。第五导数清分母后的三十次式无重根，在无穷图原点亦非零，排除了所需的三重零。因此有理棱点同样给出无限阶类。

整表域若为奇次数，任选两条使用不同锚与不同余线的混合边，它们的读数生成的域也为奇次数。这时两读数在像曲线上唯一提升，而原方向曲线的非零周期二挠子类在奇次扩张上仍非零。因此整表的有限次数必须为偶数。[双读数的奇次障碍](#prop-seven-slot-four-cycle-rational-table)

反过来，第一条余线给出到有理圆锥的二覆盖 $\pi:W\to\mathbf P^1$。对 $n=2d\ge4$，用次数 $n$ 的线丛 $\pi^*\mathcal O(d)$ 将曲线嵌入射影空间。从一个实可行开区间取 $d$ 个不同的二点纤维就给全实横截超平面。过两个相异点的超平面构成射影空间丛，单值群二重传递。一般切超平面只有一个简单切点，给出换位，故群为 $S_n$。十五个变动边函数都非常值，每个函数的相异等值点对至多成一维族，一般超平面可同时避开它们。Hilbert 不可约性与实逼近给全实 $n$ 次点，每条变动边的 $n$ 个共轭值互异。若 $n=2$ 且 $E_0(\mathbf Q)$ 无限，用 $E_0$ 的有理点平移共轭二覆盖对合，使其避开保持任一读数的有限个自同构，再作同样的实特化。这一条件不能直接去掉：若 $E_0(\mathbf Q)$ 只有三个挠点，每个有理二次除子类都是到三根补线之一的投影纤维，每张二次表便有一根有理补线，只有 $20$ 个无理有向读数。八个对角、空槽的十四个非对角地址和原锚之间的十二个地址合计 $34$ 项，每条变动边贡献两个方向。[五读数补全数域：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/201607c7f5d007176d893e89241d612267f2e0ab/experiments/quantum-geometry/appendix-j-tight-frames/five-reading-completion-fields.md#5-tables-of-every-even-degree) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/201607c7f5d007176d893e89241d612267f2e0ab/experiments/quantum-geometry/appendix-j-tight-frames/five-reading-completion-fields.py)

写 $Q$ 为锚度量，$H$ 为残差的逆，$U=Q-H$。第五、第六根有序余线 $(\ell,m)$ 在锥 $U=0$ 上且彼此 $H$-正交。若 $h$ 为 $H=U=0$ 的一个横截交点，直线 $H(h,\cdot)=0$ 与锥交于 $h$ 和另一点 $k$。$H(k)\ne0$，否则它们张成三维非退化二次空间内的二维全迷向空间。因此 $(h,k)$ 处只有第五根的平方长度单零，$(k,h)$ 处只有第六根的平方长度单零。一般超平面仅通过其中一个标记分歧点，相应惯性就只改变一个标号上的一个长度符号。共轭给出全部 $2n$ 个独立符号位。$E_0(\mathbf Q)$ 无限时，二次线系可通过平移避免任何两个分歧点落在同一纤维。三根余线的长度平方之积与 $\det H=(11/169)^2$ 相差平方，故仅需开两个独立平方根。每个非平凡长度类对应四条锚边和另外两根余线之间的一条边。单个表上四种符号形成 Klein 群的正则作用，不同表的符号可独立平移，而 $S_n$ 在表上原始，这就给出所列六个子域。[五读数补全数域：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/201607c7f5d007176d893e89241d612267f2e0ab/experiments/quantum-geometry/appendix-j-tight-frames/five-reading-completion-fields.md#5-tables-of-every-even-degree) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/201607c7f5d007176d893e89241d612267f2e0ab/experiments/quantum-geometry/appendix-j-tight-frames/five-reading-completion-fields.py)
:::

回到谱隙 $7/45$ 的七槽分支，固定原四列与第八个空槽。十五条可变边分成三组。每条待补方向负责它到四锚的四条边，以及另外两条待补方向之间的一条边。

::: {.proposition #prop-seven-slot-irrational-counts title="固定四列时无理读数的全部可能个数" status="written-proof" proof="pf-seven-slot-irrational-counts" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.2, Possible counts of irrational readings for four fixed columns" request="https://github.com/the-omega-institute/trureturing-requests/issues/1537"}
整张表的无理有向读数个数只能是 $20,24,26,28,30$ 之一，其中 $20,26,28,30$ 都能取到。恰有 $20$ 个当且仅当某条待补射影直线有理。$28$ 个的表在实表族中稠密。记 $E_0$ 为有序方向曲线的雅可比簇。三根待补线之间三个平方内积全为有理数的实表存在，当且仅当 $E_0(\mathbf Q)$ 与 $E_0(\mathbf R)$ 中不含原点的分量相交；此时 $24$ 个的表也在实表族中稠密，五个数值全部取到。$E_0(\mathbf Q)$ 是否与该分量相交尚未解决。

固定锚 $i$ 对第五列的平方读数 $r$，表的个数只在两个正临界值 $a<b$ 及零值处改变。表中 $A,B$ 表示 $10^5a,10^5b$ 的整数部分。

| 锚 $i$ | $A$ | $B$ | $r=0$ | $0<r<a$ | $r=a$ | $a<r<b$ | $r=b$ | $r>b$ |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 28543 | 85930 | 4 | 8 | 6 | 4 | 2 | 0 |
| 2 | 20598 | 80883 | 4 | 8 | 6 | 4 | 2 | 0 |
| 3 | 4022 | 23431 | 0 | 0 | 2 | 4 | 2 | 0 |
| 4 | 57854 | 99983 | 4 | 8 | 6 | 4 | 2 | 0 |

若取第一锚和第五列的单位内积平方为 $1/8$，恰有八张共轭实表。每张的 $64$ 个有向读数按次数 $1,4,8$ 分别有 $36,8,20$ 个。相应固定态的系数按次数 $1,2,8,16$ 分别有 $34,2,8,20$ 个，共同生成全实三十二次域。其十二个子域中，唯一二次域为 $\mathbf Q(\sqrt2)$。
:::

::: {.proof #pf-seven-slot-irrational-counts}
一条有理直线使其所属组的五条边有理。原锚的方向曲线没有有理点，故另两线不同为有理，而在一个二次域上共轭；模 $59$ 的锥上检验保证其余十条边悉为无理。若三线都非有理，取锥的有理参数，同组五个读数都是四次有理函数。两个函数在不同共轭参数处相等，迫参数满足去掉对角因子的结式。十对函数的结式仅留下三类实二次例外，各使同一组中两条边有理，正交的其余两线各有次数四且其十条边全无理，给出 $26$ 个无理有向读数。其余情形每组至多一条有理边，至少有 $24$ 个无理有向读数。[有理线、十个结式与三类例外：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/6fbf903710c16a0f15930f56ab65d291afaf4b18/experiments/quantum-geometry/appendix-j-tight-frames/fixed-anchor-irrational-counts.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/6fbf903710c16a0f15930f56ab65d291afaf4b18/experiments/quantum-geometry/appendix-j-tight-frames/fixed-anchor-irrational-counts.py)

三根待补单位列两两的带号内积 $(x,y,z)$ 落在[相关曲线](#prop-seven-slot-genus-four-completion) $x^2+y^2+z^2=S$、$xyz=C$ 上，故三个平方内积 $a,b,c$ 满足 $a+b+c=S$、$abc=C^2$。这条平面三次曲线 $\Gamma$ 的三个无穷远点对应 $E_0$ 的原点与两个三阶有理点，故 $\Gamma\cong E_0$，而 $W\to\Gamma$ 是四次的倍二覆盖，在实点上是覆盖映射。实表的 $a,b,c$ 是非零实数的平方，都为正，所以 $W(\mathbf R)$ 映满 $\Gamma(\mathbf R)$ 在正卦限内的有界卵形；它不含无穷远点，是不含原点的实分量。于是三个平方内积全为有理数的实表存在，当且仅当有三个正有理数之和为 $S$、积为 $C^2$，即 $E_0(\mathbf Q)$ 与该分量相交。设 $G$ 为卵形上的有理点。$E_0$ 的有理挠群 $\mathbf Z/3$ 由无穷远点组成，故 $G$ 为无穷阶，$G+\mathbf Z\cdot2G$ 在卵形上稠密，其提升在 $W(\mathbf R)$ 中稠密。提升点若有一根有理补线，另两线在二次域上共轭，该线到它们的两个平方内积必须相等，这在 $W$ 上只有有限个点。其余提升点没有有理补线，由上段每组至多一条有理边，而连接另两线的边已有理，故恰有 $24$ 个无理有向读数。$E_0(\mathbf Q)$ 是否与卵形相交尚未解决。要实现 $28$，取一条锚边的八次函数 $f$。其余函数均不属于 $\mathbf Q(f)$。同组由上述结式排除，异组若仅差分式线性换元，则两组的换线对合之积为保 $f$ 的三循环，与次数八矛盾。Hilbert 不可约定理与实弱逼近给出稠密的有理 $f$ 值，其纤维为单个八次闭点。避开有限个例外后，其余每个函数在该纤维上的值不全相同，由共轭传递性均无有理值。[全部偶次整表的构造](#prop-seven-slot-completion-fields)取 $n=4$ 即实现 $30$。[$E_0$ 的挠群与模型：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/201607c7f5d007176d893e89241d612267f2e0ab/experiments/quantum-geometry/appendix-j-tight-frames/five-reading-completion-fields.md#4-density-over-a-fixed-quadratic-field) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/201607c7f5d007176d893e89241d612267f2e0ab/experiments/quantum-geometry/appendix-j-tight-frames/five-reading-completion-fields.py)

第一补线的圆锥可用有理参数表示。令第一锚的平方读数为 $1/8$，便得到一个有四个单实根的四次式；在每个根上，另两线的判别式都为正。模 $7,11$ 的分解型为 $1+3,4$，模 $397$ 有四个一次根且只有一个判别式为非平方，故有序方向的正规闭包群为 $C_2^4\rtimes S_4$。归一化时，第一列的范数平方类为 $2$，三列的行列式可固定为 $169/11$。另两列范数之积等于 $2\Delta$ 乘第一方向四次域中的一个平方，其中 $\Delta$ 为另两线排序的判别式。于是每个带号单位内积，从而每个固定态系数，都落在有序方向的八次域添加 $\sqrt2$ 与另一列范数的平方根所得的域中；这个域的次数至多为 $32$。第一锚与第五列之间的系数是 $\sqrt2$ 的有理倍数。第一锚与第六列之间的系数次数为十六，且它生成的域不含 $\sqrt2$。故全部系数恰好生成三十二次域，其定义多项式的 $32$ 个根全为实数。用计算机代数枚举其子域，共十二个，次数为 $1,2,4,8,8,8,16,16,16,16,16,32$，唯一的二次子域是 $\mathbf Q(\sqrt2)$。各内积平方属于八次域，由其极小多项式得到逐条地址的次数。[三十二次域及其子域：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/be7a467326d3e896fe7d0e026365d83fbdc1b4e4/experiments/quantum-geometry/appendix-j-tight-frames/fixed-reading-degree-32-field.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/be7a467326d3e896fe7d0e026365d83fbdc1b4e4/experiments/quantum-geometry/appendix-j-tight-frames/fixed-reading-degree-32-field.gp)

对原四锚，方向判别式在整个实圆锥上严格为正，故每个第一方向都给两种实排序。将锥有理参数化后，单个读数写成 $L(t)^2/N(t)$，其中 $L$ 为二次式，范数 $N$ 为正四次式。将 $2L'N-LN'$ 与 $L^2-rN$ 消去 $t$，所得四次式只有上表列出的两个单实根。Sturm 计数给出各开区间的表数。正临界值处只有一个简单折点，表数取两侧的平均。零值处直接数 $L$ 的实根。[临界值的有理隔离与各区间的实纤维：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/5c0495f74afc62a8405af1b667334cf12b680978/experiments/quantum-geometry/appendix-j-tight-frames/single-reading-real-fibres.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/5c0495f74afc62a8405af1b667334cf12b680978/experiments/quantum-geometry/appendix-j-tight-frames/single-reading-real-fibres.py)
:::

若要用一个参数同时描述各条曲线，把 $x,y,z$ 乘以 $S/C$，两条方程右端便都成为 $t=S^3/C^2$。下面的次数指相对于函数域 $\mathbf Q(t)$ 的扩张次数。

::: {.proposition #prop-seven-slot-generic-quartic-degree title="泛型仿射点的最小次数" status="written-proof" proof="pf-seven-slot-generic-quartic-degree" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.2, Least degree of a generic affine point" request="https://github.com/the-omega-institute/trureturing-requests/issues/1528"}
设 $t$ 为不定元。曲线 $x^2+y^2+z^2=xyz=t$ 的射影模型指标为二，仿射点所需的最小扩张次数为四。
:::

::: {.proof #pf-seven-slot-generic-quartic-degree}
取 $t<0$ 的序，奇数次扩张仍可嵌入该序的实闭包。仿射方程在此无解，无穷点则需要 $\sqrt{-1}$，二次常数扩张已经给出无穷点。因此全部闭点次数的最大公因数为二。

写 $k=\mathbf Q(t)$。椭圆因子 $E_1:Y^2=X^3+tX^2-4t^2$ 满足 $E_1(k)=0$。确实，$c_4=16t^2,\ \Delta=256t^4(t-27)$；在 $0,27,\infty$ 处的极小纤维分别为 $\mathrm{IV},\mathrm I_1,\mathrm I_1^*$。这是几何 Picard 数为十的有理椭圆曲面，故 Shioda–Tate 公式给出 $\overline{\mathbf Q}(t)$ 上的秩 $10-2-2-5=1$。两个加性纤维的分量群阶分别为三和四，扭子注入两者，故为零。复共轭将非零截面 $(0,2it)$ 变为其负，因而秩一群上没有非零不变点。[椭圆曲面的纤维与秩公式](https://arxiv.org/abs/0907.0298)

在二次扩张中，一个仿射点的三个循环椭圆像与各自的共轭相加均为零，所以横坐标 $-2t/x,-2t/y,-2t/z$ 全在 $k$ 中。这将给出已被排除的 $k$ 上仿射点。四次扩张的见证取 $z=1$，则 $(x+y)^2=3t-1,\ (x-y)^2=-t-1$。两个平方类有不同的简单零点，因此它们生成的双二次扩张次数恰为四。
:::
