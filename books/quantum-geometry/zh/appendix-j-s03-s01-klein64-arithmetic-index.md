# J.3.1 闭合帧的算术指数与有理代表 {#sec-klein64-arithmetic-index}

正维的实闭合帧族含有无穷多个点。要知道这些帧能用怎样的数表示，可以先问：哪些次数的数域中能找到该族的一个点？一个有理代数模型的**算术指数**是它的所有闭点的剩余域次数的最大公约数。一个二次域的点和一个三次域的点就能把指数定为一。有理代表的存在还须单独判断。

## 任意槽数的秩二指数

::: {.proposition #prop-klein64-rank-two-index title="秩二等对角投影的算术指数" status="written-proof" proof="pf-klein64-rank-two-index" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.1, Arithmetic index of rank-two constant-diagonal projections" request="https://github.com/the-omega-institute/trureturing-requests/issues/1489"}
设 $m\ge2$，$\mathcal P_{m,2}$ 是由有理方程 $P=P^{\mathsf T}=P^2$、$P_{ii}=2/m$ 定义的 $m$ 阶矩阵簇。若 $m$ 为奇数且其每个素因子都模四余一，则 $\operatorname{ind}\mathcal P_{m,2}=2$。其余情形指数均为一。
:::

::: {.proof #pf-klein64-rank-two-index}
$m$ 为偶数时取 $m/2$ 组平面标准正交基，把 Gram 矩阵乘 $2/m$ 就得到有理点。奇数 $m$ 时取一个正三角形的三个单位顶点，加 $(m-3)/2$ 组标准基，在 $\mathbb Q(\sqrt3)$ 上得到点。若有素数 $p\mid m$ 模四余三，取正 $p$ 边形并将每个顶点重复 $m/p$ 次，其 Gram 矩阵的元为 $\cos(2\pi(i-j)/p)$，都在次数为奇数 $(p-1)/2$ 的实圆分域中。这两种构造给出互素的次数。

现设 $m$ 为奇数且素因子均模四余一。若投影定义于数域 $F$，则把其像平面的点积乘以 $m/2$ 后，$Pe_i$ 都是单位向量。以第一个为基向量，二次型可写成二次代数 $F[\sqrt\delta]$ 的范数 $x^2-\delta y^2$。记这些向量为 $z_i=x_i+y_i\sqrt\delta$。标架算子是 $(m/2)I$，给出 $\sum x_i^2=m/2$、$\sum y_i^2=-m/(2\delta)$ 和 $\sum x_iy_i=0$，故 $\sum z_i^2=0$。在二次扩张分歧的有限处，范数一的 $z_i$ 是单位，共轭在剩余域上平凡，所以 $z_i^2\equiv1$，剩余特征必整除 $m$。于是四元数 $(\delta,-1)$ 在各有限处都分裂：在不分歧处单位 $-1$ 是范数，在分歧处剩余特征模四余一，$-1$ 已是平方。每个实处的像平面正定，$\delta<0$，不变量为 $1/2$。由互反律，实嵌入数为偶，故 $[F:\mathbb Q]$ 为偶。这与二次域构造确定了指数。
:::

## 半保留率的八个带标号槽

依照母节在实数上的分组，为每个带标号分支取相应的有理代数模型。表中“有理代表”指存在性。[实分支普查](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames)

| 分支类型 | 数目 | 算术指数 | 有理代表 |
|---|---:|---:|---|
| 已构造有理帧的分支（含全部孤点） | 49,905 | 1 | 有 |
| 五槽秩二 | 672 | 2 | 无 |
| 七槽秩二 | 16 | 1 | 无 |
| 七槽秩三 | 16 | 1 | 十六个分支同时有或同时无 |

共有 **672 个指数二分支、49,937 个指数一分支**。七槽秩二的指数由正七边形和二次域见证决定，有理障碍见下面代表域证明中的二进计数。七槽秩三在二次域上有下面的四面体见证，在实三次域 $\mathbb Q(\zeta_7+\zeta_7^{-1})$ 上还有 Fourier 投影 $P_{ij}=(1+\zeta_7^{i-j}+\zeta_7^{j-i})/7$，即频率 $0,\pm1$ 的投影。二、三互素，因此指数为一。[带标号计数与指数的有限复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/octarcon-fixed-frame-census/check_index.py)

::: {.proposition #prop-klein64-half-retention-field title="半保留率的代表需要哪些数？" status="written-proof" proof="pf-klein64-half-retention-field" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.1, Fields of representatives at half retention" request="https://github.com/the-omega-institute/trureturing-requests/issues/1484"}
设 $c=1/2$，槽保留标号。全部 $50\,609$ 个实道路分支都含有 $\mathbb Q(\sqrt3)$ 上的帧，覆盖全部分支的公共数域的最小次数为二。有有理代表的分支数是 $49\,905$ 或 $49\,921$。后者成立恰当存在七阶有理对称幂等矩阵，其对角元均为 $3/7$。
:::

::: {.proof #pf-klein64-half-retention-field}
半保留率的谱比与特征值有理，只需求各等对角投影的代表。把单位紧标架的 Gram 矩阵乘 $k/m$ 即得投影。五槽和七槽秩二用正三角形与一组或两组正交基，六槽和八槽秩二用正交基的并。七槽秩三用三维标准基与正四面体的四个单位顶点 $(\pm1,\pm1,\pm1)/\sqrt3$（符号乘积为正）。八槽秩三用八阶 Walsh 矩阵任取三列的列空间投影。这覆盖所有正维类型。五槽秩二的指数为二，排除次数一。七槽秩二也没有有理投影。假若有，在上一证明中取 $F=\mathbb Q$、$\delta=-D<0$，七个范数一的 $z_i\in\mathbb Q(\sqrt{-D})$ 满足 $\sum z_i^2=0$，分歧处的剩余特征整除七，故 $D=7$。因 $-7\equiv1\pmod8$，二在该域分裂，$z_i$ 可嵌入 $\mathbb Q_2$，取共轭又得 $\sum z_i^{-2}=0$。提出最小赋值后模四，奇平方均余一，故达到最小赋值的 $z_i$ 的个数是四的正倍数。对倒数同样计数，达到最大赋值的个数也是四的正倍数。两赋值相异时总数至少为八，相同时七须为四的倍数，均矛盾。带标号计数中，$49\,791$ 个孤点和 $114$ 个正维分支已含有理帧，$688$ 个正维分支无有理帧。剩下 $16$ 个只差七个槽的支撑及第八槽取空或平谱，共用同一个七槽秩三存在性问题。
:::

## 哪些保留率允许有理相干固定帧？

半保留率普查中的最后十六个分支也控制着另一个动力学问题。让保留率 $c$ 连续变化，问哪些拍映射有矩阵元全有理、且至少一个非对角元非零的固定密度矩阵。

::: {.proposition #prop-klein64-rational-retention title="有理相干固定帧的保留率判据" status="written-proof" proof="pf-klein64-rational-retention" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.1, Retention criterion for coherent rational fixed frames" request="https://github.com/the-omega-institute/trureturing-requests/issues/1502"}
令 $0<c<1$，$q=(c^{-1}-1)^2$。当 $c>1/2$ 时，存在有理相干固定帧当且仅当 $q\in\mathbb Q$。当 $c<1/2$ 时，还须且只须有一组整数 $2\le m\le8$、$1\le k<m/2$，使 $p=k/m$ 为某个 $m$ 阶有理秩 $k$ 正交投影的常对角元，且 $1-4p(1-p)q$ 是有理平方（可为零）。特别地，$c=97/195$ 时存在这样的帧，当且仅当七槽秩三有理等对角投影存在。在 $\sqrt7/(4+\sqrt7)<c<1/2$ 内，有理相干固定帧存在的有理保留率与所有有理固定帧均对角的有理保留率各自稠密。
:::

::: {.proof #pf-klein64-rational-retention}
取一个含非零非对角元的连通块。[固定帧谱方程](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames) 使块内布居相同。把该块除以其迹得到 $(I+H)/m$，其中 $H$ 有理、对称、对角为零。令 $b=\operatorname{tr}(H^2)/m>0$。归一化后的固定条件为 $(I+cH)^2=(1+c^2b)(I+H)$，即 $H^2=aH+bI$。取任一 $H_{ij}\ne0$ 的非对角位置可得 $a=(H^2)_{ij}/H_{ij}\in\mathbb Q$，比较系数得 $q=1+a-b$。当 $0<q<1$ 且 $q$ 有理时，四平方定理给范数为 $1-q$ 的有理四元数。其左乘矩阵 $L$ 满足 $LL^{\mathsf T}=L^{\mathsf T}L=(1-q)I_4$。以 $L,L^{\mathsf T}$ 为两块非对角块、其余为零构成八阶 $H$，则 $(I+H)/8$ 正定，并由 $1+c^2(1-q)=2c$ 满足固定方程。

若 $q>1$，则 $a>b>0$。$H$ 迹为零，两特征值异号，较大者的重数 $k<m/2$。有理矩阵的共轭特征值重数相同，故此处两根均有理。写 $H=u(P-pI)$，其中 $u>0$ 为谱隙，$P$ 为常对角 $p$ 的有理上谱投影。于是
$$q=1+(1-2p)u-p(1-p)u^2.$$
关于 $u$ 的判别式恰为 $1-4p(1-p)q$。反之，若它是有理平方，两根都满足 $0<u<1/p$；$(I+u(P-pI))/m$ 正定且固定，将它补零到八阶即可。

取 $c=97/195$。十个可能的既约分数 $p$ 中，只有 $3/7$ 使 $(97m)^2-4k(m-k)98^2$ 为平方，其值是 $49$。这就把七槽存在性还原为该保留率下的一拍固定问题。在上述开区间，令 $y=c^{-1}-1$。有理秩一投影 $J_8/8$ 给 $p=1/8$，其判别式为平方正是 $x^2+7y^2/16=1$。过 $(1,0)$ 的有理斜率直线给出实弧上稠密的有理解。另一方面，取有理 $y\equiv24\pmod{281}$，分母与 $281$ 互素。十个既约类型的 $m^2-4k(m-k)y^2$ 模 $281$ 的 $140$ 次幂都为 $-1$，故全部非平方。这个同余类在每个实开区间均稠密。
:::

若要在指定实分支中找到有理帧，还须考察各块能否以有理质量拼在一起。沿用实分类，把布居相等的所有槽归入同一个最大组。同一布居上的相干图可以不连通。

::: {.proposition #prop-klein64-rational-fixed-components title="指定固定帧分支的有理代表" status="written-proof" proof="pf-klein64-rational-fixed-components" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.1, Rational representatives on specified fixed-frame components" request="https://github.com/the-omega-institute/trureturing-requests/issues/1504"}
若 $q$ 无理，含有有理帧的实分支只有非空支撑上的 $255$ 个均匀对角态。设 $q$ 有理。在每个非平谱组内沿用上式的 $p,u$。对 $p\ne1/2$，所给正谱隙 $u$ 须为有理数，且该组的投影分支须含有有理矩阵。对 $p=1/2$，须有 $d=1-q>0$。二槽要求 $d$ 为有理平方，四槽或六槽要求 $d$ 为两个有理平方之和，八槽允许任意正有理 $d$。平谱组总能取到有理代表。当 $c$ 有理时，逐组满足条件即充分。当 $c$ 无理时，还要求整个活跃支撑只有一个布居值。上述条件对每个带标号的实道路分支均为充要条件。
:::

::: {.proof #pf-klein64-rational-fixed-components}
非平衡组的判据来自两种特征值的重数不等。平衡组则满足 $H^2=dI_m$。二槽的两个符号给出非对角元 $\pm\sqrt d$。四槽时，若一行的三个非对角元 $a,b,h$ 均非零，以 $x,y,z$ 表示其余三条边，行正交给 $bx+hy=ax+hz=ay+bz=0$。系数行列式非零，故这三条边都为零，与其余行正交矛盾。因此一行的平方长 $d$ 至多为两平方和。六槽时 $H^{\mathsf T}H=dI_6$ 给出有理二次型 $I_6\simeq dI_6$。四元数乘法给 $I_4\simeq dI_4$，Witt 消去给 $I_2\simeq dI_2$，故 $d$ 是两平方和。反之若 $d=a^2+b^2$，在 $m=2r$、$r=2,3$ 时取分块矩阵 $\left(\begin{smallmatrix}aI&bI\\bI&-aI\end{smallmatrix}\right)$，以 $(e_i\pm f_{i+1})/\sqrt2$ 作正交基（下标循环）。所得矩阵有理、对角为零、平方为 $dI_m$。八槽已有四元数构造。四、六、八槽的平衡投影空间均道路连通。

当 $c$ 有理时，令归一块 $B$ 的质量与 $1/\operatorname{tr}(D_c(B)^2)$ 成正比。这样每个质量均有理，且一拍后恢复。若 $c$ 无理而 $q$ 有理，则 $c^2$ 无理。对于有理固定帧 $R$，把对角固定等式按 $1,c^2$ 分开，有 $(\sum_jR_{jj}^2)R_{ii}=R_{ii}^2$，故全部活跃槽布居相同。任何通过检验的单组均可按迹归一并补零。
:::

下表统计含有有理代表的实道路分支。除 $255$ 个对角态外，在 $c=3/4$ 时，四、六、八槽的平衡组分别贡献 $\binom84 2^4$、$\binom86 2^2$、$1$ 个分支。$c=5/8$ 时两槽也通过检验，两个符号另贡献 $2\binom82 2^6$。每个剩余槽可以为空，也可承载平谱布居。

| 保留率 $c$ | $4/5$ | $2/3$ | $3/4$ | $5/8$ | $8/13$ | $97/195$ |
|---|---:|---:|---:|---:|---:|---:|
| 含有理代表的实分支数 | 256 | 258 | 1,488 | 5,072 | 256 或 288 | 255 或 287 |

后两列同取较大数，当且仅当七槽秩三有理等对角投影存在。$8/13$ 有两个不同的高根重数比例 $3/7,4/7$；$97/195$ 则有 $3/7$ 的两个不同谱隙。两种情形均多出 $2\cdot8\cdot2=32$ 个分支。

### 哪些固定帧能给出有理的地址概率？

保留率 $c$ 可以是任意实数 $0<c<1$。对固定帧 $R$，记捏合后的矩阵为 $S=D_cR$，$\tau=\operatorname{tr}(S^2)$。读数是有序地址的概率 $Y_{ij}=S_{ij}^2/\tau$。例如四个活跃槽取秩一投影 $P=J_4/4$（$J_4$ 为全一矩阵），其余四槽为空。在 $c=11/(16+4\sqrt2)$ 时，下述谱隙取 $v=\sqrt2$。四个对角地址各占 $2/11$，十二个非对角地址各占 $1/44$，其余地址概率为零。这张表全为有理数，而 $(c^{-1}-1)^2$ 无理，前面的保留率判据排除了此强度的所有有理相干固定帧。

::: {.proposition #prop-klein64-rational-address-law title="带标号实固定分支上的有理地址律" status="written-proof" proof="pf-klein64-rational-address-law" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.1, Rational address laws on labeled real fixed-frame components" request="https://github.com/the-omega-institute/trureturing-requests/issues/1517"}
在每个最大非平谱等布居组上，写 $m$ 为槽数，$\delta>0$ 为各槽的布居，$P$ 为高谱投影，$p=\operatorname{rank}(P)/m$。以捏合后的谱隙 $v$ 为参数，则
$$S_{\rm group}/\delta=I+v(P-pI),\qquad 0<v<1/p,\qquad c=\frac{1+p(1-p)v^2}{2+(1-2p)v}.$$
一个带标号的实固定分支中存在 $64$ 项均为有理数的地址表，当且仅当每个这样的组都有 $v^2\in\mathbb Q$。
:::

::: {.proof #pf-klein64-rational-address-law}
置 $K=v(P-pI)$、$B=p(1-p)v^2$。因 $P$ 为等对角投影，有 $K_{ii}=0$、$K^2=(1-2p)vK+BI$。固定条件 $R=S^2/\tau$ 的对角项给出 $\tau=\delta(1+B)$，整块因而满足 $(I+K)^2=(1+B)(I+K/c)$。比较 $K$ 的系数即得参数式，且 $c-pv=(1-pv)^2/[2+(1-2p)v]>0$ 保证逆捏合后的块为正。若概率表有理，行和 $\sum_jY_{ij}=R_{ii}=\delta$ 与对角地址 $Y_{ii}=\delta^2/\tau$ 给出有理的 $\delta,\tau$。于是 $B=\tau/\delta-1$ 以及 $v^2$ 都有理。

反之，每个投影分支都可以使 $P_{ij}^2$ 全有理。秩一与余秩一时所有符号选择皆可。其余类型取下列单位紧标架的 Gram 矩阵乘以 $p$，并按需取补。平面偶数槽用重复标准基，奇数槽用一组正三角形再添若干组标准基，将第一个顶点置于第一坐标轴。七槽秩三用标准正交基和一个单位正四面体，其顶点的三个坐标均为 $\pm1/\sqrt3$。平衡型可用两组标准正交基，八槽秩三可选八阶 Walsh 矩阵中的三行构造投影。这些 Gram 元的平方全有理，所列高秩、非余秩一的投影空间各自道路连通。若 $v^2$ 有理，则每组按迹归一的块有捏合纯度 $(1+B)/m$，且其捏合矩阵的每个元素平方均为有理数。按各组捏合纯度的倒数分配质量并归一，所得 $\tau$ 与各地址概率均有理。平谱组在此取 $B=0$。
:::

半保留率的非零谱隙都是有理数，故 $50\,609$ 个实分支全都有有理读出。在 $c=97/195$ 时，逐一代入 $2\le m\le8$ 与 $1\le k<m$，只有 $(m,k)=(7,3)$ 通过平方谱隙检验，两个根为 $7/45$ 与 $7/52$。选择七槽支撑有八种方法，余槽可取空或平谱，于是恰有 $32$ 个相干分支和 $255$ 个对角分支有有理地址律。正交基与四面体之间的投影元绝对值为 $3/(7\sqrt3)$，已足以在这 $32$ 个分支上实现有理读出。分支中能否选到有理固定帧仍取决于七槽有理投影。

把正四面体相对正交基转动，可以得到许多不同的有理表。如果四个带标号的槽已有几个公布的读数，这个自由度还剩多少？取 $c=97/195$，按 $12,13,14,23,24,34$ 的顺序，指定的六个原值为 $Y_i=(3/4753)g_i^2$，其中

$$
g=\frac1{7884}(-492,5266,520,5514,1104,1584).
$$

::: {.corollary #cor-seven-slot-decomposable-readings title="正交三元组至多容许一条原读数" status="written-proof" proof="pf-seven-slot-decomposable-readings" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.1, An orthonormal triple allows at most one original reading" request="https://github.com/the-omega-institute/trureturing-requests/issues/1576"}
固定七个带标号的非平槽，其中包含四个指定槽。设七槽单位紧标架含正交三元组，且全部 $64$ 个地址概率为有理数。六个原值中，至多一个出现在自己的地址上。固定谱比例 $r=(3/4753)/k$，其中七槽非对角读数为 $kG_{ij}^2$，$G$ 是单位标架的 Gram 矩阵。在 $1,772/675,4/3,773/507$ 四种比例下，保留指定一条原读数的带标号表各有 $120$ 张，只有三格例外。$r=773/507$ 时，地址 $13$ 和 $23$ 各有零张。$r=4/3$ 时，地址 $13$ 有可数无穷张。
:::

::: {.proof #pf-seven-slot-decomposable-readings}
正交基之外四列的标架算子为 $4I/3$。其归一化 Gram 投影的一维核由绝对值相等的坐标张成，换列符号后可取四列为 $(\pm1,\pm1,\pm1)/\sqrt3$ 中符号乘积为正的四个顶点。七槽若分成两个均张成三维空间的紧子标架，大小必为三与四，故恰属这一族。

令 $\alpha_i=rg_i^2$。逐项代入可见，同一比例的六个目标互异，均避开 $0,1/9,1/3,2/3$，任意两个之和也异于 $2/3$。因此每条命中都跨越基槽和四面体槽。若某个基向量沿四面体坐标轴，其余两行构成二阶正交块。交叉平方只有 $1/3,\alpha,\beta$，其中 $\alpha+\beta=2/3$，故至多命中一条。每个 $0<\alpha_i<2/3$ 都可实现，取转角满足 $\sin(2\theta)=3\alpha_i-1$ 即可。指定边的基端有两种选法，另两个基槽从余下五槽选二，其中任取一个沿轴。指定基行在四个顶点上各取两次 $\alpha_i$ 与补值，可选其余三个顶点中的任一个与指定顶点同值。三个坐标轴恰好实现这三种二二分划，另一基行取互补分划。零边构成的三角形辨出基槽，交叉读数辨出轴行和分划，故恰有 $2\binom52\cdot2\cdot3=120$ 张表。只有末比例的 $13,23$ 两项超过 $2/3$。

若没有基行沿轴，四个交叉平方的和差给出每个基行 $u$ 的三个有理乘积 $u_i u_j$（$i<j$）。至少两行的三个坐标均非零，否则两行的零位不同就不能正交，零位相同则第三行沿轴。这两行的坐标比有理，叉积给出第三行的有理方向。若命中 $g_i$，吸收顶点坐标符号与行的整体符号后，$w=u/\sqrt{3r}$ 满足 $\sum_j w_j=g_i$。非零有理和固定了有理方向的尺度，故 $w$ 有理。由 $\lVert w\rVert^2=1/(3r)$ 得

$$
(w_1+w_2-2w_3)^2+3(w_1-w_2)^2=2(1/r-g_i^2).
$$

对 $p\equiv2\pmod3$ 的奇素数，左端非零时赋值必为偶数，因为 $-3$ 在模 $p$ 下是非平方。下表列出右端具有奇赋值的素数。唯一空格处可取有理单位行 $(446,1898,289)/1971$，其到同号顶点的平方正是目标。该行的正交平面内有无穷多条有理方向，任选一条并取叉积，再将两行归一化，所得交叉平方全有理。每张表只给 Gram 元有限种符号选择，因而得到无穷多张不同的表。有理表至多可数。

| $r$ | $12$ | $13$ | $14$ | $23$ | $24$ | $34$ |
|---|---:|---:|---:|---:|---:|---:|
| $1$ | 11 | 11 | 11 | 5 | 5 | 263 |
| $772/675$ | 53 | 21341 | 5 | 113 | 4583 | 30879083 |
| $4/3$ | 47 | $-$ | 107 | 23 | 97007 | 136139 |
| $773/507$ | 5 | 773 | 773 | 773 | 41 | 773 |
:::

把每对正交槽看作同一平面内的两根刻度线。七槽若有三对这样的刻度线，余下的单槽 $s$ 决定三个平面的相对位置，只有各对在自己平面内的转角可变。

::: {.proposition #prop-seven-slot-orthogonal-pairs title="三对正交槽的有理读数与分母" status="written-proof" proof="pf-seven-slot-orthogonal-pairs" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.1, Rational readings and denominators for three orthogonal pairs" request="https://github.com/the-omega-institute/trureturing-requests/issues/1579"}
在七槽三维实单位紧标架中指定三对互不相交的正交槽，固定各对的顺序和一个循环取向。平方 Gram 表全有理，当且仅当各对的一根线可用三个独立参数 $(u:v)\in\mathbf P^1(\mathbf Q)$ 按下式表示。配偶的参数为 $(-v:15u)$。设 $N(u,v)=v^2+15u^2$，一根线与单槽的内积平方为 $4v^2/(9N(u,v))$。循环相邻两对中参数为 $(u:v),(t:w)$ 的两根线之间，内积平方为

$$
\frac{(vw+15uw-15vt-45ut)^2}{36N(u,v)N(t,w)}.
$$

在全族的平方 Gram 元中，约分分母的素因子恰为 $3$ 及在 $\mathbf Q(\sqrt{-15})$ 中分裂的素数。$3$ 的分母指数最大为二，每个分裂素数的指数均无上界。每张带标号实表恰有 $64$ 个实 Gram 原像，构成一个列换号轨道。对有理表，令 $N_i=N(u_i,v_i)$，每个原像的矩阵元恰好生成 $\mathbf Q(\sqrt{15},\sqrt{N_1},\sqrt{N_2},\sqrt{N_3})$。在固定配对的实读数族中，次数 $2,4,8,16$ 各自稠密。四种谱比下，六个指定地址都无法保留各自的原读数。
:::

::: {.proof #pf-seven-slot-orthogonal-pairs}
令 $M$ 的三列为各对所在平面的单位法向 $n_j$。每对的投影之和为 $I-n_jn_j^t$，故紧性给出 $MM^t=2I/3+ss^t$。于是 $M^tM=2I/3+zz^t$，其中 $z$ 为单位向量。其对角元均为一，故 $z_j^2=1/3$。选定法向和 $s$ 的符号后，由 $Mz=\sqrt{5/3}\,s$ 得 $n_j\cdot s=\sqrt5/3$，各法向两两内积为 $1/3$。因此可写

$$
n_j=(\sqrt5\,s+2h_j)/3,\qquad e_j=(2s-\sqrt5\,h_j)/3,\qquad f_j=s\times h_j,
$$

其中 $h_j$ 是 $s^\perp$ 中互隔 $120^\circ$ 的单位向量。对平面内的单位向量 $U=c e_j+b f_j$，单槽读数给出 $4c^2/9$。到另一对两槽的平方之和为 $1-(U\cdot n_k)^2$，而 $U\cdot n_k=(\sqrt5 c\pm\sqrt3 b)/3$。平方表因此确定 $c^2,b^2,\sqrt{15}\,cb$。当这些数有理且 $c\ne0$ 时，$b/(\sqrt{15}c)$ 有理。因此在整体符号意义下 $(c,b)=(v,\sqrt{15}u)/\sqrt{N(u,v)}$，$c=0$ 对应 $(1:0)$。直接取内积即得上式，其中选择循环取向使 $f_j\cdot e_{j+1}=\sqrt{15}/6$。任意三个有理参数都给出有理平方表。

取互素整数坐标。对惰性素数 $p$，$-15$ 模 $p$ 为非平方，故 $N$ 为单位。在 $p=3,5$ 处，$N$ 的赋值为零或一，等于一恰当 $p\mid v$。若 $p\mid v$ 或 $p\mid w$，跨对分子中被平方的式子被 $p$ 整除，平方后抵消两项范数可能引入的分母。单槽公式中 $v^2$ 也足够抵消范数。$(0:1)$ 的单槽读数 $4/9$ 达到指数二。对任一分裂素数，取 $u=1$ 并让整数 $v$ 在 $\mathbf Q_p$ 中逼近 $\sqrt{-15}$，单槽读数的分母指数便任意大。这也包括 $p=2$，因为 $-15\equiv1\pmod8$。在 $73$ 处，$(-15)^{36}\equiv-1\pmod{73}$，而每个 $g_i$ 的分母恰含一次 $73$，各谱比 $r$ 均为单位。因此 $rg_i^2$ 的赋值为 $-2$，全部平方 Gram 元却在该处整。

同一实表保留指定的三对零边，故可用共同正交变换将每个原像置于上述标准三平面。单槽平方与另一对的平方和确定 $c^2,b^2$ 和带号的 $cb$，由此复原每条带标号直线的二阶投影。只剩列换号自由度。非零内积图连通，否则大小为 $m$ 的真分块在投影 $3G/7$ 中的秩等于迹 $3m/7$，与秩为整数矛盾。因此 $2^7/2=64$ 种换号给出不同 Gram 矩阵。

若某行 $cb\ne0$，它与配偶的两个单槽内积之积为 $\pm4cb/9$，是 $\sqrt{15}$ 的非零有理倍。否则各线为 $e_i,f_i$，跨平面内积可取 $\pm\sqrt{15}/6$。单槽内积 $\pm2v_i/(3\sqrt{N_i})$ 随后给出每个 $v_i\ne0$ 的 $\sqrt{N_i}$，而 $v_i=0$ 时已有 $\sqrt{N_i}=|u_i|\sqrt{15}$。全部内积都属于所列数域，因为配偶的范数是 $15N_i$。所以任一七槽有理秩三常对角投影的零边图中，匹配数至多为二。取 $u=1$ 和 $v=1,2,4,8$ 得到范数 $16,19,31,79$，其中 $15,19,31,79$ 的平方类独立。固定这些范数的任一平方类 $d$，圆锥 $v^2+15u^2=dz^2$ 具有有理点，过该点的有理直线给出稠密的实参数方向。三对独立选择，便使四种次数各自稠密。
:::

若几条零边共用同一槽，紧性限制了其余列能够承担的法向分量。四条零边相交时，只须在一个平面中恢复四条直线。

::: {.proposition #prop-seven-slot-four-orthogonal-neighbors title="四条正交邻线的平面平方类" status="written-proof" proof="pf-seven-slot-four-orthogonal-neighbors" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.1, Planar square classes for four perpendicular neighbors" request="https://github.com/the-omega-institute/trureturing-requests/issues/1581"}
在三维七槽实单位紧标架中，设带标号的单位列 $s$ 与四个指定槽正交。其平方 Gram 表有理，当且仅当四条邻线相对下述平面首轴的双角可由 $\mathbf Q(\sqrt{-D})$ 中四个范数一、和为 $-2/3$ 的元素表示，其中 $D\in\{2,5,14,35\}$。四个平方类均可达到。每张这样的带标号表恰有 $64$ 个实 Gram 原像，每个原像的全部条目生成的域均含 $\sqrt6$，全族中可能的次数恰为 $4,8,16,32$。

在平方长 $7884$ 的算例中，四种允许的谱比例都无法在此构型中保留六个原边读数中的任何一个。因此，若一张七槽全有理表保留其中至少两项，则活跃槽的零边图没有三角形，匹配数至多为二，最大度至多为三。
:::

::: {.proof #pf-seven-slot-four-orthogonal-neighbors}
写其余两列为 $as+v,bs+w$，其中 $v,w\perp s$。紧性给出 $a^2+b^2=4/3$ 和 $av+bw=0$，故 $a^2(1-a^2)=b^2(1-b^2)$，进而 $a^2=b^2=2/3$。调整符号后两列为 $\sqrt{2/3}\,s\pm e/\sqrt3$，由此确定平面首轴 $e$。四条邻线 $u_i=(c_i,d_i)$ 的标架算子为 $\operatorname{diag}(5/3,7/3)$。平面外的边给出 $c_i^2/3$，平面内的平方内积则确定每个 $c_id_ic_jd_j$。若平方表有理，由 $\sum c_i^2=5/3$ 知至少一个 $c_id_i$ 非零，因而所有 $c_id_i$ 都在同一个 $\sqrt D\,\mathbf Q$ 中，其中 $D$ 是唯一的正无平方因子整数。四个双角 $z_i=c_i^2-d_i^2+2\mathrm i c_id_i$ 的范数为一，和为 $-2/3$。

若 $3$ 在该虚二次域中不分裂，范数一元在 $3$ 上方的唯一素处均为单位，其和不能为 $-2/3$。故 $D\equiv2\pmod3$。每个奇素数 $p\mid D$ 分歧，剩余共轭为恒等，各 $z_i$ 约化为 $\pm1$。于是 $p\mid 2+3m$，其中 $m\in\{-4,-2,0,2,4\}$，奇素因子只有 $5,7$。合并条件得到所列四类。四类各有一组实现，写作 $z=x+y\sqrt{-D}$，可直接核对 $x^2+Dy^2=1$ 与总和 $-2/3$。$D=2$ 取 $(x,y)=(-\frac13,-\frac23)$ 两次，再取 $(\frac13,\frac23),(-\frac13,\frac23)$。$D=5$ 取 $(-1,0)$ 两次，再取 $(\frac23,\pm\frac13)$。$D=14$ 取 $(-\frac{13}{15},-\frac2{15})$ 两次，再取 $(1,0),(\frac1{15},\frac4{15})$。$D=35$ 将共轭对 $(-\frac16,\pm\frac16)$ 取两次。反之，取所给 $z_i$ 的半角便恢复平面内的直线，范数与和保证紧性。平面内的平方为 $(1+\operatorname{Re}(z_i\overline z_j))/2$，到平面外两列的平方为 $(1+\operatorname{Re}z_i)/6$。带标号表确定所有 $c_i^2$ 及 $c_id_i$ 的相对符号，故直线配置只差共同正交变换。由前一命题中的秩论证，非零内积连成的图是连通的，七列换号模去整体换号给出 $2^6$ 个 Gram 矩阵，每个都有绝对值为 $\sqrt{2/3}$ 的条目。

设 $K$ 为全部 Gram 条目生成的域。它由有理数的平方根生成。若 $K=\mathbf Q(\sqrt6)$，混合内积 $c_i/\sqrt3$ 的平方有理，故非零 $c_i^2$ 属 $2\mathbf Q^2$ 或 $3\mathbf Q^2$。这已排除 $d_i=0$，而 $c_i=0$ 给 $d_i^2=1,z_i=-1$。当 $D=5,35$，由和得四个 $z_i$ 模五全为 $-1$，故 $d_i^2$ 均为五进单位。任取非零 $c_i$，由 $c_i^2d_i^2\in D\mathbf Q^2$ 知 $v_5(c_i^2)$ 奇，与两种候选平方类均矛盾。当 $D=14$，四者模七全为 $1$，故 $c_i^2\equiv1\pmod7$。因 $3$ 模七非平方，只余 $c_i^2=2r_i^2,d_i^2=7s_i^2$。这两项的二进赋值奇偶不同且和为一，所以每个 $c_i^2$ 为二进偶数，与 $\sum c_i^2=5/3$ 矛盾。当 $D=2$，两种单位范数等式为 $3r^2+6s^2=1$ 及 $2r^2+s^2=1$。同样比较赋值，前者给 $c_i^2=3r^2\equiv3\pmod8$，后者给 $c_i^2=2r^2\equiv0\pmod8$，包含 $c_i=0$。若前者有 $k$ 项，则 $3k\equiv5/3\equiv7\pmod8$，与 $0\le k\le4$ 矛盾。这就排除了二次域。上述 $D=35$ 例的非零平方读数为 $1/36,1/9,5/36,2/3,1$，完整域恰为 $\mathbf Q(\sqrt5,\sqrt6)$。

为求上界，置 $u_i=(1+\operatorname{Re}z_i)/6$，以 $y_i$ 表示 $z_i$ 的 $\sqrt{-D}$ 系数。完整域由 $\sqrt6$、非零的 $\sqrt{u_i}$ 及在某个 $u_i=0$ 时额外的 $\sqrt{3D}$ 生成。确实，$u_i u_j\ne0$ 时有 $c_i c_j=\pm3\sqrt{u_i u_j}$、$d_i d_j=Dy_i y_j/(4c_i c_j)$。若 $u_i=0$，该邻线的平面内积恢复各 $|d_j|$，再取一个非零 $c_jd_j$ 即给出额外的根。独立平方根至多五个。在 $D=35$ 的例子中，将两对共轭双角交替排列，依次固定第 $1,2,3$ 槽，每一步都将其余三项经 $z\mapsto(S/\bar S)\bar z$ 反射，其中 $S=-2/3-z_i$ 是这三项的和。此变换保持范数与和，所得四个构型中五个生成元的平方类秩依次为 $2,3,4,5$。

两平面方向间的夹角给出 $y=\cos^2\theta$，其双角为范数一元之商，故 $y(1-y)\in D\mathbf Q^2$。非恒定平方读数为 $y$ 或 $y/3$，常数为 $0,1/9,2/3$。对四个谱比例 $r$ 与六个原内积 $g$，以 $y=rg^2,3rg^2$ 逐项代入，所有落在 $[0,1]$ 内的值都不能使 $y(1-y)/D$ 成为有理平方，且 $rg^2$ 不等于上述常数。再应用前两种正交构型的限制，便得零边图的三个界。
:::

现在允许一般的七槽紧标架。保持原谱比例与空第八槽，从平方长 $7884$ 的四锚中保留一个四环的四个平方读数。余下两个读数可以共同生成一个数域，补足三个方向后，整张表只再添一层域扩张。

::: {.proposition #prop-seven-slot-wreath-field title="四环读数的三层数域" status="written-proof" proof="pf-seven-slot-wreath-field" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.1, The field tower of a complete four-cycle table" request="https://github.com/the-omega-institute/trureturing-requests/issues/1543"}
取 $n=8$ 或 $9$。在保留率 $97/195$ 下，三个原四环各容许无穷多张实表，其中 $30$ 个有向地址的读数有理，$4$ 个各自生成同一 $n$ 次域 $K$，另 $30$ 个各自生成同一 $4n$ 次域 $L$。整张表生成的域恰为 $L$，它的全部子域为 $\mathbf Q,K,L$。$L$ 的正规闭包群是 $S_4^n\rtimes S_n$，其中 $S_n$ 置换 $n$ 个四点组。八次锚可使整表至少有八个实嵌入，九次锚可使整表恰有十二个实嵌入。

三个原四环各有一张显式三十二次表。当缺边 $1j$ 的 $j$ 依次为 $2,3,4$ 时，它们的实嵌入数为 $8,6,8$。当缺边为 $12,34$ 时，另有一张显式三十六次表。对这四个实例，单位 Gram 矩阵和固定态系数生成同一个 $L$ 上的双二次扩张 $F$，次数为 $16n$。固定态的六十四个系数中，三十个有理，四个为 $n$ 次，其余三十个各自生成三个 $8n$ 次域之一。$F$ 的七个子域为 $\mathbf Q,K,L$、这三个域和 $F$。令 $V=(\mathbf Z/2)^2$，$G_n=V^{4n}\rtimes(S_4^n\rtimes S_n)$。四个 $F$ 的正规闭包线性无交，合成的 Galois 群为 $G_8^3\times G_9$。若固定其中 $j=3,4$ 的八次锚，在锚域的每个奇次扩张中，完整概率表都无法取值。
:::

::: {.proof #pf-seven-slot-wreath-field}
在亏格九锚曲线上选一个可在原实锚附近实现的九次点，使锚域的正规闭包群为 $S_9$。缺边的两个坐标函数各为八次，九次点在两者上均取非有理值。由于 $S_8$ 在 $S_9$ 中极大，锚域 $K$ 没有真中间域，故两坐标的平方各自生成 $K$。 [九次锚与实逼近](appendix-j-s03-s02-ternary-integer-tight-frames.md#prop-seven-slot-genus-nine-quotients)

八次锚取下文的三个刚性八次锚，两次缺边平方测量各生成同一个八次域。每个八次锚恰有两个实嵌入，均满足 $|x|<1$。九次锚则可在有理参数的实邻域中取恰三个实嵌入，三个四环的九次纤维均由 Sturm 计数核验。在每个这样的实嵌入上，三阶锚子式和残差行列式为正，四锚帧算子的迹为四，故残差正定。 [实嵌入与残差正定：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/241402a3d31e993a71cb81beabd86e6f7a3c12b9/experiments/quantum-geometry/appendix-j-tight-frames/complete-four-cycle-field-tower.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/241402a3d31e993a71cb81beabd86e6f7a3c12b9/experiments/quantum-geometry/appendix-j-tight-frames/complete-four-cycle-field-tower.py)

在一般锚上，有序余线的曲线是射影三维空间中的光滑亏格一四次曲线。平面截它于四点。过两个不同点的平面构成射影直线丛，一般切平面给一个换位，故四点的几何单值群是 $S_4$。在 $K$ 的各个嵌入上独立选平面，对平面参数作 Weil 限制即得有理仿射空间。各组四点的正规覆盖取积给出 $(S_4)^n$，锚的 Galois 作用补齐 $S_n$。十五条涉及余线的边在一般方向曲线上各给非常值读数。每个函数的不同等值点对至多成一维族，所以一般平面能将其四个值分开。不同组的参数独立，可同时分开全部 $4n$ 个值。在每个可行实嵌入处，取曲线上三个一般实点，过它们的平面还截出第四个实点。Hilbert 不可约性与同时实逼近可保留所有这些横截实点并实现全群。

八个对角、空槽的十四个非对角地址和四条原环边的八个地址共给三十个有理值。两个缺边各计两次。其余十五条边各计两次，每个读数的全部 $4n$ 个共轭互异。轮积中一个点的稳定子有大小 $1,3,4(n-1)$ 的三个轨道。含该点的块大小整除 $4n$，故只能是单点、本组四点或全集。这就确定了整个子域链。

在九次锚函数上取 $k=-9\cdot10^{-63}$，以 $11/1000<x<12/1000$ 选择实锚。将第一条余线写作 $(t,s,1)$，取方向平面 $w=(1+x)t+(2+2x)s+3+y$ 及 $-7<t<-1$ 的交点。八阶表的第八行列为零，七个有效对角项均为 $675/4753$，其余项是相应单位内积平方的 $3/4753$ 倍。素数 $23,37,919$ 的分解型在九块上产生独立的 $S_4$。模 $163$ 的同一锚给两个方向点，十五个变动边各自的读数均能分开它们。以 $n_5,n_6,n_7$ 记三余线代表的平方长度，它们的积与 $D_1/g=(u/z)^2$ 相差一个平方。两个良剩余位置给非平方位 $(1,1,0)$ 与 $(1,0,1)$，故单位 Gram 域恰为 $L(\sqrt{n_5},\sqrt{n_6})$。三种非平凡平方类各给一个七十二次域。固定第一行符号后，模 $163$ 的三阶 Gram 方程恰容一个签名到逐列换号，故全部系数域相同。 [三十六次表：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/241402a3d31e993a71cb81beabd86e6f7a3c12b9/experiments/quantum-geometry/appendix-j-tight-frames/complete-four-cycle-field-tower.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/241402a3d31e993a71cb81beabd86e6f7a3c12b9/experiments/quantum-geometry/appendix-j-tight-frames/complete-four-cycle-field-tower.py)

同一个方向平面也能补全三个刚性八次锚。在四个边界上选取提升组成 $S$，把原锚 $P$ 与保留 $z$ 的对合像 $sP$ 之差加到 $p^*S$ 五次。在五十二个显式单项式函数张成的空间中，八个局部分支上的 Taylor 条件和边界极点条件确定唯一截面，其范数给出不可约八次式。各取较小实根，按 $j=2,3,4$ 分别取 $-3<t<-1$、$-5<t<-4$、$-16<t<-3$ 中的方向。两个实锚上的实方向依次有 $(4,4),(4,2),(4,4)$ 个。模 $43,31,103$ 的同锚方向对在每条余边上读数不同。在各四点组取得三循环和四循环后，一个只在单组上作用的换位给出全部组内置换。 [八次锚与实方向：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/241402a3d31e993a71cb81beabd86e6f7a3c12b9/experiments/quantum-geometry/appendix-j-tight-frames/complete-four-cycle-field-tower.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/241402a3d31e993a71cb81beabd86e6f7a3c12b9/experiments/quantum-geometry/appendix-j-tight-frames/complete-four-cycle-field-tower.py)

这三个显式锚的四项平方读数还足以恢复任一条余线。若其坐标为 $\ell$，则秩一矩阵 $T=Q\ell\ell^tQ/(\ell^tQ\ell)$ 的三个对角元、第四锚的读数和 $\operatorname{tr}(Q^{-1}T)=1$ 都已知。相应线性方程的核是一条由秩三矩阵生成的直线，而两个秩一矩阵之差的秩至多二。因此 $T$ 及其射影线在读数域中唯一确定。对 $j=3,4$，第一条余线的二次曲线分别在 $5$ 进、$31$ 进位置各向异性；奇次扩张保留此障碍。 [平方读数恢复与奇次扩张障碍：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/241402a3d31e993a71cb81beabd86e6f7a3c12b9/experiments/quantum-geometry/appendix-j-tight-frames/complete-four-cycle-field-tower.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/241402a3d31e993a71cb81beabd86e6f7a3c12b9/experiments/quantum-geometry/appendix-j-tight-frames/complete-four-cycle-field-tower.py)

为看出所有共轭表的符号可独立选取，在 $151,383$ 处分别将 Frobenius 升到 $45,21$ 次幂。它们固定三十六个表的标号，在每个标号给出 $V$ 中的一个符号向量。第一处证书经组内换位生成每个四点组中总和为零的符号，再经组间换位生成九组总和为零的组符号。两处的整体总和分别为 $10,11$，补足最后两维。故独立符号共有七十二维。一个置换块若包含不同表上的符号点，独立符号平移便迫使它包含所涉的整个四点符号纤维。在单个纤维中，块恰由 $V$ 的子群给出，这就列尽了七个子域。 [符号向量与子域格：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/241402a3d31e993a71cb81beabd86e6f7a3c12b9/experiments/quantum-geometry/appendix-j-tight-frames/complete-four-cycle-field-tower.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/241402a3d31e993a71cb81beabd86e6f7a3c12b9/experiments/quantum-geometry/appendix-j-tight-frames/complete-four-cycle-field-tower.py)

三个八次锚的符号向量都张成六十四维。每个正规闭包有四个独立二次特征，分别来自锚置换号、组内置换号的积及两个长度符号的总和。十六个好素数上的联合符号矩阵秩为十六。$G_n$ 的每个非平凡商都有二次商，因为除去其可解正规核后为 $S_n$ 的商，而 $G_n$ 的交换化是初等二群。因此每增加一个闭包，它与已有合成的非平凡交域必含一个公共二次域，满秩排除了这一可能。 [四个正规闭包的联合证书：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/241402a3d31e993a71cb81beabd86e6f7a3c12b9/experiments/quantum-geometry/appendix-j-tight-frames/complete-four-cycle-field-tower.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/241402a3d31e993a71cb81beabd86e6f7a3c12b9/experiments/quantum-geometry/appendix-j-tight-frames/complete-four-cycle-field-tower.py)
:::

再多保留一个读数。在六个原值中任选五个，逐个地方都能补全，而实表中无理概率的最小个数也可精确算出。

::: {.proposition #prop-klein64-partial-address-hasse title="五个地址读数的局部整体反例" status="written-proof" proof="pf-klein64-partial-address-hasse" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.1, A local–global obstruction from five address readings" request="https://github.com/the-omega-institute/trureturing-requests/issues/1533"}
按 $12,13,14,23,24,34$ 的顺序令
$$g=\frac1{7884}(-492,5266,520,5514,1104,1584).$$
在上述六个有序地址中任取五个，指定 $Y_{ij}=(3/4753)g_{ij}^2$，其余地址自由。存在实现这些读数的实密度固定态，且固定方程在每个 $\mathbf Q_p$ 中都有解。每个实现这五项的实固定态，在完整的 $64$ 项有向地址概率中都至少有二十个无理数。同一张表同时实现全部六项且恰有二十项无理，故六种选法的最小值各为二十。该表所有概率同属实二次域 $\mathbf Q(\sqrt{497238132889})$。
:::

::: {.proof #pf-klein64-partial-address-hasse}
取 $q=\operatorname{diag}(1,7,7)/7884$ 及四列 $(4,32,10),(24,-12,30),(25,14,29),(88,2,-4)$。它们的六个非对角单位内积是 $g$。在实数和每个 $\mathbf Q_p$ 上，均能将它们补成七列紧标架，但在有理数上不能补全。令 $G$ 为某个局部补全的 Gram 矩阵，$p=3/7$，$P=pG$，$v=7/45$。在七个槽上取 $S=(I+v(P-pI))/7,\ R=(I+(v/c)(P-pI))/7$，第八槽补零。上一命题的恒等式给出 $R=S^2/\operatorname{tr}(S^2)$ 和所需读数。实处的 $R$ 半正定且迹为一。[四列的逐处补全与模七十九的整体障碍：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/90332592f3cb6770c460ca5efef8f93e9aa35f96/experiments/quantum-geometry/appendix-j-tight-frames/fixed-four-column-completion.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/90332592f3cb6770c460ca5efef8f93e9aa35f96/experiments/quantum-geometry/appendix-j-tight-frames/fixed-four-column-completion.py)

五条正边将四根锚列连在同一非平谱组。两条完全已知的三角形使秩至少为三：若秩至多二，两个三阶 Gram 行列式都为零。置 $A=7884g$。对每个三角形以 $U$ 记三条边上 $A$ 值的平方和，以 $W$ 记其积，行列式化为 $1-Ux^2\pm2Wx^3$，其中 $x$ 为公用比例。两个三角形按标号字典序排列，第一式取正号，第二式依次取正、负。按 $12,13,14,23,24,34$ 的删边次序，两式关于 $x$ 的结式模 $17$ 为 $(7,8),(15,10),(1,14),(1,13),(11,15),(5,7)$，均非零。又因 $c<1/2$ 强制上谱分数 $p<1/2$，仅余七槽或八槽秩三。

七槽有 $p=3/7$ 和 $v\in\{7/45,7/52\}$。余槽取空或平谱时分别置 $e=0,1$。令 $B=p(1-p)v^2$、$\delta=1/(7+e(1+B))$，则块内读数为 $kG_{ij}^2$，其中 $k=\delta(pv)^2/(1+B)$。按先 $v$ 后 $e$ 排列，$r=(3/4753)/k$ 为 $1,772/675,4/3,773/507$。若漏边读数有理，四阶单位 Gram 行列式、$h^2=r$ 与漏边内积的平方联立，只留下原四锚或将漏边一端关于另两锚平面反射所得的四锚。在删 $12$ 时反射余量的行列式为负。[各删边的锚恢复：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/c38cba9b3c2aca0f9ab9fab2f86bd1d9e333d9a6/experiments/quantum-geometry/appendix-j-tight-frames/five-reading-completion-fields.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/c38cba9b3c2aca0f9ab9fab2f86bd1d9e333d9a6/experiments/quantum-geometry/appendix-j-tight-frames/five-reading-completion-fields.py)

对这些有理锚，余列方向在余量确定的一条锥曲线上。每条方向负责五条边的平方读数，即它到四锚的四条边与另两根余列间的一条边。将锥上任意两项读数映入平面得到四次曲线，非有理方向若给出两个有理读数，其像须为有理奇点。求出奇点并检验原像的正交性后，十五条可变无向边至多五条有理。若漏边读数无理，另一项消元以余列到任意两锚的内积为坐标，联立单位条件与余量锥的方程。每根余列至多对一根锚给出有理读数，故三根余列与锚之间至少九条边无理，四锚六条边与三条余列间边的内积平方和之差为 $2/3$，由紧标架算子在两个子集上的平方迹得到。因此三条余列间边至少一条也无理，连同漏边至少有十一条。[原锚的平方读数：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/c38cba9b3c2aca0f9ab9fab2f86bd1d9e333d9a6/experiments/quantum-geometry/appendix-j-tight-frames/fixed-anchor-irrational-counts.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/c38cba9b3c2aca0f9ab9fab2f86bd1d9e333d9a6/experiments/quantum-geometry/appendix-j-tight-frames/fixed-anchor-irrational-counts.py) · [反射锚的四次曲线与非有理漏边的消元：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/c38cba9b3c2aca0f9ab9fab2f86bd1d9e333d9a6/experiments/quantum-geometry/appendix-j-tight-frames/five-reading-irrational-minimum.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/c38cba9b3c2aca0f9ab9fab2f86bd1d9e333d9a6/experiments/quantum-geometry/appendix-j-tight-frames/five-reading-irrational-minimum.py)

八槽时 $p=3/8$，谱隙方程有两个在 $\mathbf Q(\sqrt{1621})$ 中互为共轭的正根。八个对角概率都等于无理数 $d=1/[8(1+p(1-p)v^2)]$。因行和为 $1/8$，若无理有向地址不足二十个，非对角无理边必须是完美匹配：五条边覆盖八顶点时，其关联和在 $\mathbb R/\mathbb Q$ 中不能全为同一非零值 $-[d]$。对每条匹配边，从其他三对中各取一根组成基，便可由已知有理读数的 Gram 元恢复该边的内积。此横截基存在，因为任意 $s$ 维子空间至多含 $8s/3$ 根标架列。整个 Gram 因而定义在由其余非负有理读数 $Y$ 的 $\sqrt{Y/k}$ 生成的全实域，其中 $k=(pv)^2/[8(1+p(1-p)v^2)]$ 在各嵌入下均为正。取小谱隙对应的嵌入，Gram 仍为正半定，迫各已知读数不超过 $k_-<9/131072$，但五项中必有 $13,23$ 中的至少一项超过此界。恰二十项时，按概率是否属于谱隙域细分，六条无理边必组成一个四环和两条匹配边，Gram 平方方程在所余四环上给出可逆的 Sylvester 方程，同一共轭矛盾排除这一情形。[八槽四环的排除：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/c38cba9b3c2aca0f9ab9fab2f86bd1d9e333d9a6/experiments/quantum-geometry/appendix-j-tight-frames/five-reading-irrational-minimum.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/c38cba9b3c2aca0f9ab9fab2f86bd1d9e333d9a6/experiments/quantum-geometry/appendix-j-tight-frames/five-reading-irrational-minimum.py)

对上界，以 $C$ 记原四列组成的矩阵。余下的标架算子分解为 $\frac73q^{-1}-CC^{\mathsf T}=LL^{\mathsf T}$，其中

$$
L=\begin{pmatrix}73&59&25\\-22&10&26\\-11&5&-25\end{pmatrix}.
$$

取 $K=3942(L^{\mathsf T}qL-I)$，其迹为零。方向 $e=(442,-140,525)$ 满足 $e^{\mathsf T}Ke=0$，且 $-e^{\mathsf T}\operatorname{adj}(K)e=497238132889$。正交平面上的两条零线因此在所述实二次域上互为共轭，将三条方向归一后左乘 $L$ 即得后三列。四锚与 $Le$ 是五条有理方向，它们到两条共轭线的平方内积两两共轭。对有理方向 $v$，置 $a=7884L^{\mathsf T}qv$ 与 $b=\lvert e\rvert^2a-(a\cdot e)e$。它到两条共轭线的读数相等，当且仅当 $b$ 是 $K$ 在正交平面上压缩的本征向量，也即 $\det(e,b,Kb)=0$。$v$ 依次取四锚与 $Le$，五个行列式模 $59$ 为 $8,56,21,22,44$。五对读数都相异，故恰有十条无向边的概率无理。两条共轭线之间的内积平方在交换下不变，属于 $\mathbf Q$。达到二十项当且仅当四锚是原组，或是漏去 $13$ 时的反射组，并且三条余列方向中有一条是有理射影线。另两条线互为共轭，故每张达到最小值的表都恰好生成一个实二次域。[取等号的判据：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/c38cba9b3c2aca0f9ab9fab2f86bd1d9e333d9a6/experiments/quantum-geometry/appendix-j-tight-frames/five-reading-irrational-minimum.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/c38cba9b3c2aca0f9ab9fab2f86bd1d9e333d9a6/experiments/quantum-geometry/appendix-j-tight-frames/five-reading-irrational-minimum.py) · [四列补全的实解及局部解](appendix-j-s03-s02-ternary-integer-tight-frames.md#prop-seven-slot-genus-four-completion)
:::

保留率也可以变化。在 $(28\sqrt3-48,1/2)$ 中有稠密的有理保留率，使任选五个读数并按相应分支系数缩放后仍有逐处解，且每张实现它们的实固定态表都含无理数。[谱隙的五个同余条件：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/c38cba9b3c2aca0f9ab9fab2f86bd1d9e333d9a6/experiments/quantum-geometry/appendix-j-tight-frames/five-reading-irrational-minimum.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/c38cba9b3c2aca0f9ab9fab2f86bd1d9e333d9a6/experiments/quantum-geometry/appendix-j-tight-frames/five-reading-irrational-minimum.py)

## 七槽秩三的对称限制

::: {.proposition #prop-klein64-seven-slot-hasse title="七槽秩三的三循环固定层" lean="D5/S3/Quantum/AURICOmega/SevenSlotThreeCycle/LocalGlobal.three_cycle_fixed_locus_local_global"}
对特征零域 $K$，令 $X(K)=\{P\in M_7(K):P=P^{\mathsf T}=P^2,\ P_{ii}=3/7\}$。取 $g=(123)(456)$，以 $X^g(K)$ 表示其中与该置换矩阵交换的投影。$X^g(\mathbb R)$ 和每个素数 $p$ 处的 $X^g(\mathbb Q_p)$ 都非空，而 $X^g(\mathbb Q)$ 为空。
:::

::: {.proof #pf-klein64-seven-slot-hasse}
两个三角形轨道与一个不动槽给出投影矩阵。在实数域和每个素数的 $p$ 进域中，可以选取高度，使两组水平长度的平方之积成为二次范数。若存在有理投影，同一范数等式也必须成立。相应的本原因式会在某个惰性素数处给出奇数赋值。

完整证明由 Lean 内核检查。
:::

在实数上把 $(7/3)P$ 写成七个单位向量的 Gram 矩阵，标架算子为 $(7/3)I$，故任何一条直线上至多有两个向量。$g$ 在三维空间内必为非平凡三阶旋转，固定一个轴向量，其余两轨道各构成等边三角形。设两轨道高度为 $a,b$，三种跨轨道内积为 $g_0,g_1,g_2$。若 $P$ 有理，则这些量有理，且 $a^2+b^2=4/9$。三角形的角差给出 $(1-a^2)(1-b^2)=(g_0-ab)^2+(g_1-g_2)^2/3$，故左边是 $\mathbb Q(\sqrt{-3})$ 的范数。

令 $(a,b)=2(u,v)/(3w)$，其中 $u^2+v^2=w^2$ 为原始整数解。分子四因子 $3w\pm2u,3w\pm2v$ 都是正奇数。一条腿不被三整除，对应的一对有一项模三余二，含一个奇数次的惰性素数 $q\equiv2\bmod3$。原始性排除 $q$ 整除同对两项。跨对公因子将给出 $4u^2\equiv4v^2\equiv9w^2\bmod q$，从而 $q\mid14w^2$，也不可能。该奇赋值与范数的偶赋值矛盾。

在各完备化，只须取满足高度方程的 $a,b$，使 $A=1-a^2,B=1-b^2$ 非零且 $AB$ 是局部范数。取范数为 $B/A$ 的 $z$ 与三次单位根 $\omega$，在水平二次型 $A N(x)$ 上放置两组三角形 $(\omega^j,a),(z\omega^j,b)$ 并添轴向单位向量。两轨道的水平二阶矩之和是 $\frac32(A+B)I=\frac73 I$，轴向二阶矩也是 $7/3$，所得 Gram 的 $3/7$ 倍即为见证。实数及 $p\ne3,5$ 用 $(a,b)=(0,2/3)$，只需 $5$ 为范数。奇素数处由有限域范数满射及 Hensel 提升得到，$p=2$ 时用 $5=(\sqrt{-7})^2+3\cdot2^2$。$p=5$ 取 $(2/5,8/15)$，此时 $AB/(ab)^2$ 是模五为一的单位。$p=3$ 取 $(8/13,10/39)$，此时 $AB(13\cdot39)^2/3$ 是模三为一的单位。这两处 $AB$ 分别为平方及三倍平方。[各完备化的见证与有理障碍](lean:D5/S3/Quantum/AURICOmega/SevenSlotThreeCycle/LocalGlobal.three_cycle_fixed_locus_local_global)

在这个三循环固定层，每个闭点的次数为偶，$\mathbb Q(\sqrt5)$ 给出二次点，因此固定层指数为二（手工推导）。先设数域 $F$ 的次数为奇且有 $F$-点。写 $A=1-a^2,B=1-b^2$，则 $A+B=14/9$。若 $A$ 或 $B$ 为零，则 $-5$ 在 $F$ 中为平方，次数为偶。故两者非零。$AB$ 是 $F(\sqrt{-3})$ 的范数，所以四元数类 $(-3,A)=(-3,B)$，记为 $\alpha$。逐处计算它的不变量。实处 $A,B>0$，$\alpha$ 平凡。三以外的有限处，$\sqrt{-3}$ 至多生成不分歧扩张，只须看 $A$ 或 $B$ 的赋值奇偶。高度 $a,b$ 之一有负赋值时，相应的 $1-a^2$ 或 $1-b^2$ 赋值为偶。两者均积分时分三种情形。$p\ne2,7$ 时 $A+B$ 为单位，$A,B$ 之一便是单位。$p=7$ 时 $-3$ 已是平方。$p=2$ 时记 $e=v(2)$，不妨设 $v(A)\le v(14/9)=e$。若 $v(A)>0$，则 $v(1-a)<e$，否则 $v(1+a)\ge e$，两项合计至少为 $2e$。于是 $v(1+a)=v(1-a)$，$v(A)$ 为偶。三上方的每一处 $w$，由 $a^2+b^2=4/9$ 知 $a,b$ 之一有负赋值，设为 $a$。$1-a^{-2}$ 是平方，故 $\alpha=(-3,-1)$。$-1$ 不是 $\mathbb Q_3(\sqrt{-3})$ 的范数，此处的不变量因而是 $[F_w:\mathbb Q_3]/2$。对全部 $w\mid3$ 求和得 $[F:\mathbb Q]/2$，互反律迫使它为整数，与次数为奇矛盾。反之取 $a=0,b=2/3$，令两个水平三角形同向且半径为 $1,\sqrt5/3$，便得到 $\mathbb Q(\sqrt5)$ 上的点。上表中无对称限制的空间指数为一，其有理点的存在性仍开放。

一个有理例若能避开三循环，其七条槽线在二进处会呈现什么形状？选取适当坐标后，每条线恰好落在 Fano 平面 $\mathbb P^2(\mathbb F_2)$ 的一个不同点上。

::: {.proposition #prop-klein64-seven-slot-stabilizer title="七槽线的 Fano 约化与射影稳定子" status="written-proof" proof="pf-klein64-seven-slot-stabilizer" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.1, Fano reduction and projective stabilizer of the seven slot lines" request="https://github.com/the-omega-institute/trureturing-requests/issues/1496"}
若 $P\in X(\mathbb Q_2)$，则 $Pe_i$ 张成七条不同的直线。经二进换基并单独缩放一个槽的列代表，它们约化为 $\mathbb F_2^3$ 的全部七个非零向量。七列的 $35$ 个三元组中至少 $34$ 个线性无关，此界在 $\mathbb Q_2$ 上可达到。若 $P$ 有理，这组实直线在 $\operatorname{PGL}_3(\mathbb R)$ 中的稳定子平凡，因此在 $\operatorname{PGL}_3(\mathbb Q)$ 中也平凡。带符号置换稳定子恰为 $\{I,-I\}$。
:::

::: {.proof #pf-klein64-seven-slot-stabilizer}
取 $d=3/7$。二进格的分解给出中心槽 $j$、$w=Pe_j$ 和其正交补的两个基向量 $u,v$。这两向量的 Gram 为 $2H$，其中 $H$ 是行列式平方类为三的偶幺模二元型。记 $s_i=(u_i,v_i)^{\mathsf T}$。有 $s_j=0$，而其余六个 $s_i$ 模二成三对，分别取 $10,01,11$。投影的对角等式为 $d=w_i^2/d+s_i^{\mathsf T}H^{-1}s_i/2$。后二元二次式模二在三个非零向量处均为一，故 $i\ne j$ 时 $a_i=w_i/d$ 为偶。[二进格与三个对子](appendix-j-s03-s02-ternary-integer-tight-frames.md#prop-seven-slot-adelic-shell)

令 $b_i=a_i/2$（$i\ne j$）。因 $w\cdot w=w_j=d$，有 $\sum_{i\ne j} b_i^2=1/3$。模四可知六个 $b_i$ 中恰有三个奇数。由 $w$ 与 $u,v$ 正交可得 $\sum b_i s_i=0$，所以三对内奇数的个数模二相同，合计为三，必每对一奇一偶。取三行坐标 $w/(2d),u,v$，将中心列乘二。中心约化为 $(1,0,0)$，其余六列在每个非零 $s_i$ 上各取第一坐标零和一。因而约化是完整的 Fano 七点，七条原线两两不同。

Fano 平面有七条线，故 $35$ 个三元组中有 $28$ 个行列式模二已经非零。含中心的三条 Fano 线各取同对的两根水平向量 $x,x'$。将 $x$ 补为整基 $x,y$，写 $x'=rx+ty$，其中 $r$ 奇、$t$ 偶。令 $f(x)=x^{\mathsf T}H^{-1}x/2$。由 $f(s_i)=d(1-a_i^2)$ 及对子内 $b_i$ 奇偶相异，得 $f(x')/f(x)\equiv5\pmod8$。极化交项在该基下为奇单位，模四展开迫 $4\mid t$；若 $8\mid t$，上式的比又会等于 $r^2\equiv1\pmod8$。故这三个行列式的二进赋值恰为二。

各对水平向量模四只差一个符号。整列换号后，每对有共同余类 $X_g$，并可选 $X_3=-X_1-X_2\pmod4$。由 $\sum b_i s_i=0$，每对两个 $b_i$ 的和模四等于同一奇数 $s$。记每对偶项为 $e_g\bmod4$，由 $\sum b_i^2=1/3\equiv3\pmod8$ 有 $\sum e_g\equiv0\pmod4$。另四条 Fano 线都从每对各取一列，行列式模四为一个奇单位乘所选三项 $b_i$ 之和。三种取两奇一偶的和均为 $2\pmod4$。唯一可能相关的是三项全偶的一组，即三个 $a_i\in4\mathbb Z_2$ 的槽。二进双三角形见证取轴向高度 $0,2/3$，高度零的三列共面，恰好达到这个界。[二进三角形见证](#prop-klein64-seven-slot-hasse)

先考察实射影等距，它们可取为三维旋转。七线互异，非零内积图又连通，故稳定子有限且忠实地置换七个标签。它没有奇素数阶元。这样的旋转只固定转轴一条线，五阶元在七条互异直线上却至少有两个不动点。三阶元的轮换型为两个三循环加一个不动点，七阶元为一个七循环。奇阶时可选列的符号，使投影与该置换矩阵交换。前者落入无有理点的三循环固定层，后者给出 $\mathbb Q[x]/(x^7-1)$ 的三维有理不变子空间，而其不可约因子的维数只有一和六。稳定子因而是二群，在奇数个标签上必有固定槽，记其单位列为 $e$。

绕占用轴 $e$ 的半转也不能出现。其余直线或在 $e$ 的垂面内，或成 $r\le3$ 对。每对写成 $h_ie\pm w_i$，沿 $e$ 的二阶矩给出 $\sum h_i^2=2/3$，各 $h_i$ 有理。右端的三进赋值为 $-1$，而至多两个有理平方之和若非零，其三进赋值为偶，故 $r=3$。写 $h_i=a_i/c$，其中整数 $a_1,a_2,a_3,c$ 无公因子，则 $3\sum a_i^2=2c^2$。若 $c$ 为偶数，模八便迫各 $a_i$ 全偶，故 $c$ 为奇数，$\sum a_i^2\equiv6\pmod8$。三个平方模八只能为 $1,1,4$，于是可排成 $h_1,h_2$ 为二进单位、$h_3$ 为二乘单位。投影的像中对半转反号的部分由三对上的反对称向量组成，对应 $\mathbb Q^3$ 的一个有理平面，设其法向为 $n$。比较对角元得 $n_i^2/\lvert n\rvert^2=(1+6h_i^2)/7$，三者都是二进单位，且第一项模八余一。但此时三个 $n_i$ 的二进赋值相同，每个比值模八应为 $1/3\equiv3$，矛盾。稳定子保持直线 $e$，在其垂面上忠实地作用。它的非平凡平面旋转的某个幂会是上述半转，故平面行列式忠实区分射影像。于是只须考察一个镜面反射，其法线上没有槽，因为绕该法线的半转与此反射是同一射影变换。法向二阶矩为 $7/3$，每对镜像槽贡献至多二。由此得到两种轨型。

若面内一槽、面外三对，沿面内单位槽取三对的坐标 $x_i$，沿另一个面内方向和法向的两行取本原有理方向 $y,v$。写 $d_i(y)=2y_i^2/\sum y_j^2$。紧性与单位长度给出 $\sum x_i^2=2/3$、$x\cdot y=0$ 及 $7(d_i(y)+d_i(v))=12(1-x_i^2)$。在二进处重排后 $x_1,x_2$ 为奇单位，$x_3$ 为二乘奇单位，故 $d(y)+d(v)\equiv(0,0,4)\pmod{32}$。枚举三个平方模 $64$ 的余数，其中至少一个为奇，得到 $d$ 的 $88$ 种模 $32$ 余数。唯一能与另一种相加得到目标的为 $(0,0,2)$。于是 $4\mid y_1,y_2$ 且 $y_3$ 为奇，推出 $x\cdot y\equiv2\pmod4$。[模 32 余数的有限复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/octarcon-fixed-frame-census/check_reflection.py)

若面内三槽、面外两对，将有理镜面写成 $E=\mathbb Q(\sqrt{-D})$ 的范数平面。三个单位槽记为 $z_1=1,z_2,z_3$，两对的面内分量记为 $w_1,w_2$。置 $C=\sum z_j^2$，令 $q$ 为 $w_1,w_2$ 在基 $1,\sqrt{-D}$ 下的坐标行列式。水平紧性给出 $C+2(w_1^2+w_2^2)=0$ 与 $25-9N(C)=144Dq^2$。奇分歧素数 $p$ 处有 $N(C)\equiv9\pmod p$，故 $p\mid56$。只剩 $D=1,2,7,14$。两对高度的比为互素整数 $v_1,v_2$ 之比，故 $N(w_i)=1-7v_i^2/[6(v_1^2+v_2^2)]$。在三进处至少一项有赋值 $-1$，排除惰性的 $D=1,7$。对 $D=2,14$，写 $z_j=a_j+b_j\sqrt{-D}$，单位范数模八迫 $a_j$ 奇、$b_j$ 偶。故 $C$ 的有理部分模十六余三，$\sqrt{-D}$ 的系数被四整除，给出 $N(C)\equiv9\pmod{32}$。行列式等式除八后，左端模四余一，右端为 $9(D/2)(2q)^2$ 且 $2q$ 是奇单位，排除 $D=14$。

最后，在 $D=2$ 的七进惰性处，七个面内分量都约化为 $\mathbb F_{49}$ 的范数一元素。其平方落在 $\{1,-1,i,-i\}$ 中且总和为零。因 $i\notin\mathbb F_7$，两对相反元素的个数之差都被七整除。七项数量为奇数，且 $z_1^2=1$，故七项平方全为一。各分量沿 $\sqrt{-2}$ 的坐标都被七整除，而水平紧性给这些坐标的平方和为 $7/6$，其七进赋值仅一。至此两种镜面都已排除。

还须考察一般的实射影换标。令 $v_i$ 为归一度量中的七个单位列，设 $T$ 排列其直线，则 $Tv_i/\|Tv_i\|$ 仍为紧框架。在最大右奇异子空间 $W$ 中取任一单位向量 $e$，比较沿 $e$ 与沿其像方向的二阶矩，记最大奇异值为 $s$，得到
$$\sum_i\frac{s^2|e^{\mathsf T}v_i|^2}{\|Tv_i\|^2}=\frac73=\sum_i|e^{\mathsf T}v_i|^2.$$
每个乘数 $s^2/\|Tv_i\|^2$ 至少为一，因此凡在 $W$ 上投影非零的列已属于 $W$。在 $W$ 上取紧性等式的迹，得其中有 $7\dim W/3$ 个槽，迫使 $W$ 的维数为三。所以 $T$ 是等距变换的标量倍数。前述镜面排除给出平凡射影稳定子；七线互异使带符号置换仅剩共同换号。

:::

### 从一张七槽地址表能恢复多少个固定帧？

逐槽换号会改变投影的非对角元，但地址表只记录其平方。在已知谱隙与布居的七槽组内，给出整张表等价于给出 $P$ 的逐项平方。不同的符号轨道何时也会产生同一张表？

::: {.proposition #prop-seven-slot-squared-readout title="七槽平方读出的正规化与例外纤维" status="written-proof" proof="pf-seven-slot-squared-readout" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.3.1, Normalization and exceptional fibers of the squared seven-slot readout" request="https://github.com/the-omega-institute/trureturing-requests/issues/1519"}
令 $Y$ 为 $X$ 在逐项平方下的像，$H=\{\pm1\}^7/\{\pm I\}$ 以对角换号共轭作用于 $X$。在 $\mathbb Q$ 上，$X/H$ 是 $Y$ 的正规化，一般几何纤维恰是一个 $64$ 点轨道。在 $c=97/195$ 的既定相干分支中，固定三个带标号的正交基槽，另四槽取同一正交变换作用下的正四面体。所得三维实读出族内，一张表的全部实固定帧原像可有 $64,128,384$ 个。有理表的每个原像生成同一个包含 $\sqrt3$ 的多二次域。其次数可取 $2,4,8$，每种次数的有理表都在这族中稠密。

一张有理平方表还决定射线及其正定度量所需的最小实定义域。取非零读数图的一棵生成树，以 $G$ 记单位 Gram；对每条非树边的基本回路 $C$ 取 $h_C=\sqrt{\prod_{ij\in C}G_{ij}^2}$，则此域为 $E=\mathbf Q(h_C)$。对七槽三维单位紧标架，任意零模式都有 $[E:\mathbf Q]\le2$。七个活跃槽全支撑时，换号轨道有 $64$ 点，每张这样的表至少有 $64[E:\mathbf Q]$ 个真实 Gram 提升，故一般单轨道上的有理表均有有理射影模型。七槽全正时也能有 $E=\mathbf Q(\sqrt{11})$，且恰有 $128$ 个提升。单个提升的带号 Gram 域 $K=\mathbf Q(G_{ij})$ 在 $E=\mathbf Q$ 时次数至多 $64$，在 $[E:\mathbf Q]=2$ 时至多 $32$。两界适用于所有零模式，均有全正表达到。
:::

::: {.proof #pf-seven-slot-squared-readout}
在代数闭包上，七个三维单位紧列的不可约簇通过归一化 Gram 映射满射到 $X$。在秩三投影的正交轨道上，对角线的微分关系对应与 $P$ 交换的对角矩阵。若该矩阵不是标量，$P$ 会分成真块，某块的秩就等于 $3m/7$，其中 $1\le m<7$。因此对角条件的微分秩为六，$X$ 光滑。相同的真块论证使非零相关图连通，$H$ 的作用自由。[紧框架簇的不可约性，定理 3.3](https://arxiv.org/abs/1812.10353)

沿回路相乘，每个单位代表的范数平方根都出现两次，故任何射影模型的定义域必须包含 $h_C$。反向构造时令树根 $n_i=1$，沿树边置 $n_j=n_iG_{ij}^2$。把 Gram 项乘以 $\sqrt{n_in_j}$ 后，树边成为有理数，其余非零边成为相应 $h_C$ 的有理倍。所得矩阵在 $E$ 上，除去其核便给出正定的射影模型。一般非零图有 $n$ 个顶点和 $c$ 个连通分量时，对每个分量各取一棵树和一个树根，有效换号轨道大小为 $2^{n-c}$。七槽带号 Gram 的数域全实且为多二次域，每个共轭保持 $G^2=(7/3)G$，因而仍给真实提升。$E$ 的不同嵌入改变某个回路乘积，只能落入不同换号轨道。

为何至多二次？每条边周围的五个三角积之和为 $G_{ij}^2/3$。按平方类上的两个二元线性泛函将五项分组，同时取零的组必非空，其余各组都不能恰有一项。沿星形树把六条边的取值选为零后，单个泛函由十五个边位确定。逐边检查留下 $2082$ 个非零三角位型，任取两个不同位型都违反最少一条边的分组条件。因此不存在两个独立泛函。若有零边，对长度至少四的无弦圈展开其 Gram 主行列式。秩至多三使行列式为零，除顺逆两个圈项外只剩有理的匹配项，故该圈乘积有理。于是射影域仍由非零三角积生成。对七点全部 $1044$ 种图，在连通且每边至少属于一个三角的 $218$ 种上检验实际三角，均排除两个独立泛函。[三角位型与七点图的穷举：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/04ed99a9596154de3b00c8bad54ab68f114ad03e/experiments/quantum-geometry/appendix-j-tight-frames/squared-readout-degrees.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/04ed99a9596154de3b00c8bad54ab68f114ad03e/experiments/quantum-geometry/appendix-j-tight-frames/squared-readout-degrees.py)

生成树有六边，所以 $E=\mathbf Q$ 时至多需要六个平方根。若 $E$ 为二次域，其共轭把三角积分成两组。各非零边上的三角积求和方程及零边的紧性方程，给出平方读数间的乘积等式。各素数的赋值满足这些整数线性关系，其模二秩即 $\log_2[K:\mathbf Q]$。按图的对称性归并，共有 $36$ 种候选。仅七种尚允许秩大于五，其共轭均可化为只翻转两对槽之间的内积。另三槽张成平面，两对槽投到平面上得到两条垂线。混合矩为零迫使每对槽正交或具有相等的水平分量绝对值。最后一个单零边候选要求三个有理实部均在 $(-1,1)$ 的单位复数之和为 $1/3$，且水平分量满足同一条秩零椭圆曲线的方程。该曲线的十二个有理点只允许内部实部 $-1/3,2/3$，三项无法相加为 $1/3$。由此至多剩五个独立平方类。一个严格正的极值例取两对槽的竖直分量平方分别为 $47/51,25/102$，水平三槽的余弦平方为 $25/26,1024/1105,49/170$，其中五项读数具有独立平方类。[两种最小射影域的锐界与有限验算：证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/04ed99a9596154de3b00c8bad54ab68f114ad03e/experiments/quantum-geometry/appendix-j-tight-frames/squared-readout-degrees.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/04ed99a9596154de3b00c8bad54ab68f114ad03e/experiments/quantum-geometry/appendix-j-tight-frames/squared-readout-degrees.py)

取北极和高度 $\sqrt2/3$ 的两个正三角形。让第二组三角形绕轴转过余弦为 $4/7$ 的角。七列轴向与水平方向的帧算子均为 $7/3$。中心内积为 $\sqrt2/3$，同组内积为 $-1/6$，三种跨组内积为 $2/3,\pm\sqrt{11}/6$。经过中心的三角形即可测出最小域 $\mathbf Q(\sqrt{11})$。换号使六条中心边为正后，中心行的紧性迫每个顶点处两条根号跨边异号，组内边均为负，对齐跨边为正。六条待定跨边构成六圈，恰有两种交错符号，各自给出 $64$ 个提升。

逐项平方是有限映射。若同一表的另一原像在 $(i,j)$ 处多出符号 $e_{ij}$，比较两式 $P^2=P$ 可知：对满足 $e_{ik}e_{kj}\ne e_{ij}$ 的中间槽 $k$，有 $\sum_kP_{ik}P_{kj}=0$。任一非空子集 $S$ 的这种子和都不恒为零，因为置换五个中间槽后取平均，得到 $(|S|/5)P_{ij}/7$。由不可约性，一般点同时避开所有这些零集及条目零集，此时 $e_{ij}=e_{1i}e_{1j}$，仅有逐槽换号。故 $X/H\to Y$ 有限且双有理；不变量环正规，给出所述正规化。

在实族中，基槽间的零项强制任一原像仍有这组三基。其余四槽的帧算子为 $4I/3$，相应四阶投影的核由等模长向量张成，故换号后四槽为正四面体。令 $A\in O_3(\mathbb R)$ 给出其方位。对每行 $(a,b,e)$，四个跨组平方的 Hadamard 反演给出 $ab,ae,be$。三个坐标非零时，这些乘积唯一确定行直线；没有坐标轴行时至少两行满足此条件，从而确定第三行。恰有一条轴行时，另两行形成二阶正交块，只能同时交换剩余两列；两绝对值相等时，交换已等价于行换号。若三行都是轴，存在六种轴分配。于是换号轨道数分别可能为一、二、六，每个轨道恰有 $64$ 个矩阵。该有限纤维也给出像的实维数三；多轨道纤维对应 $Y$ 的非正规点。

有理表决定每行的三个有理乘积。无轴行时，可写各行为 $r_i/\sqrt{d_i}$，其中 $r_i$ 有理且 $d_i=r_ir_i^{\mathsf T}$。此时所有原像的条目域均为 $K=\mathbb Q(\sqrt{3d_1},\sqrt{3d_2},\sqrt{3d_3})$，而 $d_1d_2d_3$ 是有理平方。轴行直接给出 $1/\sqrt3$；剩余二阶块至多再需两个有理数的平方根，由 $(a\pm b)^2=1\pm2ab$ 给出。三种次数的例子可取标准基、取行方向 $(1,1,0),(1,-1,0),(0,0,1)$，或取 $(1,2,0),(2,-1,1),(2,-1,-5)$，再各自归一。右乘稠密的有理正交矩阵使各组行方向保持有理且 $d_i$ 不变，在一般位置即实现相应次数的稠密读出。
:::
