# J.3.1 闭合帧的算术指数与有理代表 {#sec-klein64-arithmetic-index}

正维的实闭合帧族含有无穷多个点。要知道这些帧能用怎样的数表示，可以先问：哪些次数的数域中能找到该族的一个点？一个有理代数模型的**算术指数**是它的所有闭点的剩余域次数的最大公约数。一个二次域的点和一个三次域的点就能把指数定为一。有理代表的存在还须单独判断。

## 任意槽数的秩二指数

::: {.proposition #prop-klein64-rank-two-index title="秩二等对角投影的算术指数" status="written-proof" proof="pf-klein64-rank-two-index" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7381, comment 7425187888" request="https://github.com/the-omega-institute/trureturing-requests/issues/1489"}
设 $m\ge2$，$\mathcal P_{m,2}$ 是由有理方程 $P=P^{\mathsf T}=P^2$、$P_{ii}=2/m$ 定义的 $m$ 阶矩阵簇。若 $m$ 为奇数且其每个素因子都模四余一，则 $\operatorname{ind}\mathcal P_{m,2}=2$。其余情形指数均为一。
:::

::: {.proof #pf-klein64-rank-two-index}
$m$ 为偶数时取 $m/2$ 组平面标准正交基，把 Gram 矩阵乘 $2/m$ 就得到有理点。奇数 $m$ 时取一个正三角形的三个单位顶点，加 $(m-3)/2$ 组标准基，在 $\mathbb Q(\sqrt3)$ 上得到点。若有素数 $p\mid m$ 模四余三，取正 $p$ 边形并将每个顶点重复 $m/p$ 次，其 Gram 矩阵的元为 $\cos(2\pi(i-j)/p)$，都在次数为奇数 $(p-1)/2$ 的实圆分域中。这两种构造给出互素的次数。

现设 $m$ 为奇数且素因子均模四余一。若投影定义于数域 $F$，则把其像平面的点积乘以 $m/2$ 后，$Pe_i$ 都是单位向量。以第一个为基向量，二次型可写成二次代数 $F[\sqrt\delta]$ 的范数 $x^2-\delta y^2$。记这些向量为 $z_i=x_i+y_i\sqrt\delta$。标架算子是 $(m/2)I$，给出 $\sum x_i^2=m/2$、$\sum y_i^2=-m/(2\delta)$ 和 $\sum x_iy_i=0$，故 $\sum z_i^2=0$。在二次扩张分歧的有限处，范数一的 $z_i$ 是单位，共轭在剩余域上平凡，所以 $z_i^2\equiv1$，剩余特征必整除 $m$。于是四元数 $(\delta,-1)$ 在各有限处都分裂：在不分歧处单位 $-1$ 是范数，在分歧处剩余特征模四余一，$-1$ 已是平方。每个实处的像平面正定，$\delta<0$，不变量为 $1/2$。由互反律，实嵌入数为偶，故 $[F:\mathbb Q]$ 为偶。这与二次域构造确定了指数。[秩二通式的证明](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7425187888)
:::

## 半保留率的八个带标号槽

依照母节在实数上的分组，为每个带标号分支取相应的有理代数模型。表中“有理代表”指存在性。[实分支普查](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames)

| 分支类型 | 数目 | 算术指数 | 有理代表 |
|---|---:|---:|---|
| 已构造有理帧的分支（含全部孤点） | 49,905 | 1 | 有 |
| 五槽秩二 | 672 | 2 | 无 |
| 七槽秩二 | 16 | 1 | 无 |
| 七槽秩三 | 16 | 1 | 十六个分支同时有或同时无 |

共有 **672 个指数二分支、49,937 个指数一分支**。七槽秩二的指数由正七边形和二次域见证决定，有理障碍见秩二证明的原始推导。七槽秩三在二次域上有下面的四面体见证，在实三次域 $\mathbb Q(\zeta_7+\zeta_7^{-1})$ 上还有 Fourier 投影 $P_{ij}=(1+\zeta_7^{i-j}+\zeta_7^{j-i})/7$，即频率 $0,\pm1$ 的投影。二、三互素，因此指数为一。[七槽的傅里叶见证与闭点指数](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7425138574) · [秩二的有理障碍](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7424294380)

::: {.proposition #prop-klein64-half-retention-field title="半保留率的代表需要哪些数？" status="written-proof" proof="pf-klein64-half-retention-field" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7381, comment 7424594861" request="https://github.com/the-omega-institute/trureturing-requests/issues/1484"}
设 $c=1/2$，槽保留标号。全部 $50\,609$ 个实道路分支都含有 $\mathbb Q(\sqrt3)$ 上的帧，覆盖全部分支的公共数域的最小次数为二。有有理代表的分支数是 $49\,905$ 或 $49\,921$。后者成立恰当存在七阶有理对称幂等矩阵，其对角元均为 $3/7$。
:::

::: {.proof #pf-klein64-half-retention-field}
半保留率的谱比与特征值有理，只需求各等对角投影的代表。把单位紧标架的 Gram 矩阵乘 $k/m$ 即得投影。五槽和七槽秩二用正三角形与一组或两组正交基，六槽和八槽秩二用正交基的并。七槽秩三用三维标准基与正四面体的四个单位顶点 $(\pm1,\pm1,\pm1)/\sqrt3$（符号乘积为正）。八槽秩三用八阶 Walsh 矩阵任取三列的列空间投影。这覆盖所有正维类型。五槽秩二的有理障碍排除次数一。带标号计数中，$49\,791$ 个孤点和 $114$ 个正维分支已含有理帧，$688$ 个正维分支无有理帧。剩下 $16$ 个只差七个槽的支撑及第八槽取空或平谱，共用同一个七槽秩三存在性问题。[代表构造与带标号计数](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7424594861)
:::

## 七槽秩三的对称限制

::: {.proposition #prop-klein64-seven-slot-hasse title="七槽秩三的三循环固定层" status="written-proof" proof="pf-klein64-seven-slot-hasse" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7381, comment 7424813453" request="https://github.com/the-omega-institute/trureturing-requests/issues/1483"}
对特征零域 $K$，令 $X(K)=\{P\in M_7(K):P=P^{\mathsf T}=P^2,\ P_{ii}=3/7\}$。取 $g=(123)(456)$，以 $X^g(K)$ 表示其中与该置换矩阵交换的投影。$X^g(\mathbb R)$ 和每个素数 $p$ 处的 $X^g(\mathbb Q_p)$ 都非空，而 $X^g(\mathbb Q)$ 为空。
:::

::: {.proof #pf-klein64-seven-slot-hasse}
在实数上把 $(7/3)P$ 写成七个单位向量的 Gram 矩阵，标架算子为 $(7/3)I$，故任何一条直线上至多有两个向量。$g$ 在三维空间内必为非平凡三阶旋转，固定一个轴向量，其余两轨道各构成等边三角形。设两轨道高度为 $a,b$，三种跨轨道内积为 $g_0,g_1,g_2$。若 $P$ 有理，则这些量有理，且 $a^2+b^2=4/9$。三角形的角差给出 $(1-a^2)(1-b^2)=(g_0-ab)^2+(g_1-g_2)^2/3$，故左边是 $\mathbb Q(\sqrt{-3})$ 的范数。

令 $(a,b)=2(u,v)/(3w)$，其中 $u^2+v^2=w^2$ 为原始整数解。分子四因子 $3w\pm2u,3w\pm2v$ 都是正奇数。一条腿不被三整除，对应的一对有一项模三余二，含一个奇数次的惰性素数 $q\equiv2\bmod3$。原始性排除 $q$ 整除同对两项。跨对公因子将给出 $4u^2\equiv4v^2\equiv9w^2\bmod q$，从而 $q\mid14w^2$，也不可能。该奇赋值与范数的偶赋值矛盾。

在各完备化，只须取满足高度方程的 $a,b$，使 $A=1-a^2,B=1-b^2$ 非零且 $AB$ 是局部范数。取范数为 $B/A$ 的 $z$ 与三次单位根 $\omega$，在水平二次型 $A N(x)$ 上放置两组三角形 $(\omega^j,a),(z\omega^j,b)$ 并添轴向单位向量。两轨道的水平二阶矩之和是 $\frac32(A+B)I=\frac73 I$，轴向二阶矩也是 $7/3$，所得 Gram 的 $3/7$ 倍即为见证。实数及 $p\ne3,5$ 用 $(a,b)=(0,2/3)$，只需 $5$ 为范数。奇素数处由有限域范数满射及 Hensel 提升得到，$p=2$ 时用 $5=(\sqrt{-7})^2+3\cdot2^2$。$p=5$ 取 $(2/5,8/15)$，此时 $AB/(ab)^2$ 是模五为一的单位。$p=3$ 取 $(8/13,10/39)$，此时 $AB(13\cdot39)^2/3$ 是模三为一的单位。这两处 $AB$ 分别为平方及三倍平方。[各完备化的见证与有理障碍](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7424813453)
:::

在这个三循环固定层，四元数的局部不变量迫使每个闭点的次数为偶，$\mathbb Q(\sqrt5)$ 给出二次点。因此固定层指数为二。上表中无对称限制的空间指数为一，其有理点的存在性仍开放。[闭点次数与完备化的论证](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7425138574)

一个有理例若能避开三循环，能否靠重复某些槽或保留镜面对称来构造？带符号置换既可交换重合的槽直线，也可使像空间中的整组直线发生运动。这两种简化受到同一个算术约束。

::: {.proposition #prop-klein64-seven-slot-stabilizer title="七槽有理投影的重复直线与稳定子" status="written-proof" proof="pf-klein64-seven-slot-stabilizer" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7381, comment 7425876448" request="https://github.com/the-omega-institute/trureturing-requests/issues/1496"}
若 $P\in X(\mathbb Q)$，则 $Pe_i$ 张成的七条槽直线中至少六条互异。所有满足 $UPU^{\mathsf T}=P$ 的带符号置换矩阵组成的群同构于 $C_2$ 或 $C_2\times C_2$。有重复时，选取重复向量同向后，稳定子由共同换号与这对标签的交换生成。七线互异时，唯一可能的非恒等射影对称是半转，其轴上没有槽直线。
:::

::: {.proof #pf-klein64-seven-slot-stabilizer}
把像空间的内积乘 $7/3$，七个槽向量便是单位向量，帧算子为 $(7/3)I$。同一直线上三个槽的贡献已经超过 $7/3$。若有两对重复，换号后可设前两对分别相等。令 $R$ 为到满足这两对坐标相等的五维子空间的正交投影。$R-P$ 是有理秩二投影，两对槽的平方范数均为 $1/14$，其余三个均为 $4/7$。把平面内积乘十四，写成虚二次域的范数 $N$。两对中的代表 $u,v$ 与三个剩余向量的一半 $w_j$ 满足
$$
N(u)=N(v)=1,\qquad N(w_j)=2,\qquad u^2+v^2+2\sum_{j=1}^3w_j^2=0.
$$
末式给出平面两方向二阶矩相等、混合矩为零。奇分歧素数处有 $z^2\equiv N(z)$，故该素数必须整除 $14$。只剩 $\mathbb Q(\sqrt{-D})$ 的 $D=1,2,7,14$ 四种可能。当 $D=1,2,14$ 时，素数二分歧，分别由模八或模四排除。$D=7$ 时，两个二进嵌入给 $u,v$ 相反的赋值，给每个 $w_j$ 之赋值 $c_j$ 与 $1-c_j$。两式最低赋值处的奇单位平方模四均为一，抵消所需的奇偶条件彼此矛盾。[四种二进计算](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7425785342)

射影像的阶至多为二。事实上，排除奇阶后，稳定子在七个标签上必有固定槽。占用轴上的半转与该轴方向的紧帧二阶矩及有理平方和的局部条件矛盾。在固定槽的垂面内，任何非平凡旋转子群都会含有这样的半转，故平面行列式忠实区分射影像。[射影像与占用轴](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7424901893)

若唯一的双线又有非平凡射影对称，以镜面反射代表该半转。双线在镜面内，沿法向的总二阶矩为 $7/3$，故恰有两对镜像向量。令镜面内的三个槽为 $e,e,f$，两对写为 $w_i\pm h_i n$，其中 $n$ 为单位法向。记 $t=e\cdot f$、$s_i=\|w_i\|^2$。水平紧帧方程的行列式使 $(4-18t^2)/(1-t^2)$ 成为有理平方。它与沿 $e$、$f-te$ 的二阶矩迫使 $t$ 与 $U=6(s_1-s_2)$ 都是二进奇单位。令 $V=12 w_1\cdot w_2$、$W=12h_1h_2$。同一方程及 $s_i+h_i^2=1$ 给出
$$
U^2+V^2=9+72t^2,\qquad U^2+W^2=49.
$$
模八得 $4\mid V,W$，而 $W^2-V^2=8(5-9t^2)$ 的二进赋值恰为五。除以十六后，两个二进整数平方之差的赋值为一，与平方模四只取零、一矛盾。这样，有双线时只剩共同换号与同线标签的交换。七线互异时，射影核仅含共同换号，而半转在七个带方向代表上诱导二阶的带符号置换。这给出了两种群型。[镜面方程与二进估值](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7425876448)
:::
