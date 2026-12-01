# E.8.1.7 $\mathrm{SU}(2)$ 弦图增益的重构界 {#sec-appe-chordal-su2-sharp-bounds}

把有向棱上的增益看作单位四元数，沿两条棱输运时必须按顺序相乘。若每个有序三角形的两棱输运与直接输运相差至多 $\delta$，能否给所有顶点选定局部标架，使每条棱上的重构误差都受同一个常数控制？任意有限连通弦图都可取系数 $\frac{434}{125}=3.472<\frac72<4$，改进了 [@thm-appe-chordal-uniform-gain-potential] 的通用群值上界。小缺陷和小团数还允许利用球面上的局部几何，给出更紧的界。

以下以 $U$ 记实四元数代数 $\mathbb H$ 中的单位四元数群，即 $\{q\in\mathbb H:\|q\|=1\}$，并将其视作 $\mathrm{SU}(2)$。其距离是单位球面上的圆度量 $d(q,r)=\arccos(\operatorname{Re}(q\bar r))$，值域为 $[0,\pi]$。左右乘单位四元数均保持此距离。

## E.8.1.7.1 增益、三角缺陷与势

::: {.definition #def-appe-chordal-su2-skew title="反对称增益" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.SU2Skew"}
设 $V$ 为任意类型，$G$ 为 $V$ 上的简单图，$g:V\times V\to U$。称 $g$ 在 $G$ 上反对称，若对任意相邻的有序点对 $(u,v)$，都有 $g(v,u)=g(u,v)^{-1}$。
:::

::: {.definition #def-appe-chordal-su2-triangle-bound title="三角缺陷界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.SU2TriangleBound"}
设 $V$ 为任意类型，$G$ 为 $V$ 上的简单图，$g:V\times V\to U$，$\delta\in\mathbb R$。称 $g$ 在 $G$ 上的三角缺陷至多为 $\delta$，若对任意 $u,v,w\in V$，只要 $uv,vw,uw$ 都是棱，就有 $d(g(u,v)g(v,w),g(u,w))\le\delta$。
:::

::: {.definition #def-appe-chordal-su2-fits title="势的拟合误差界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.SU2Fits"}
设 $V$ 为任意类型，$G$ 为 $V$ 上的简单图，$g:V\times V\to U$，$p:V\to U$，$r\in\mathbb R$。称 $p$ 在 $G$ 上以误差至多 $r$ 拟合 $g$，若对任意相邻的有序点对 $(u,v)$，都有 $d(g(u,v),p(u)^{-1}p(v))\le r$。
:::

## E.8.1.7.2 任意团数的重构

::: {.theorem #thm-appe-chordal-su2-global title="有限连通弦图上的统一重构界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.IsChordal.exists_su2_gain_potential_global_sharp"}
设 $V$ 为有限类型，$G$ 为 $V$ 上的连通简单弦图，$g:V\times V\to U$ 在 $G$ 上反对称。设 $\delta\in\mathbb R$ 且 $\delta\ge0$，并假设 $g$ 在 $G$ 上的三角缺陷至多为 $\delta$。则存在势 $p:V\to U$，在 $G$ 上以误差至多 $\frac{434}{125}\delta$ 拟合 $g$。
:::

::: {.proof #pf-appe-chordal-su2-global}
**从影团到球冠。** 以根顶点到各点的距离分层。取某层及其以上的一个连通分支，其在前一层的邻点称为它的影集，弦性保证影集成团。首层以根为锚，更高层的每个影团在再往前一层有一个共同相邻的锚点。对同一分支中的新顶点 $x$，从锚点 $a$ 经各个前驱 $i$ 得到候选值 $q_i=g(a,i)g(i,x)$，重合时用单位增益。以锚点为基准的前驱间增益为 $h_{ij}=g(a,i)g(i,j)g(a,j)^{-1}$。三角条件分别控制 $h_{ij}$、$q_i^{-1}h_{ij}q_j$ 和 $h_{ij}h_{jk}h_{ki}$ 到单位元的距离。

**从环量到半径。** 以凸组合权重 $w_i$ 构成四元数 Hermitian 矩阵 $M_{ij}=\sqrt{w_iw_j}\,h_{ij}$。将其视作实内积空间上的自伴算子，用特征值的一、二、三阶矩控制 Rayleigh 商，其中三阶矩由三角环量的实部控制。当 $0\le\delta<\arccos(9/16)$ 时，若原点在候选值的凸包内，Carathéodory 定理可将见证缩到至多 $5$ 个候选值。谱矩估计排除这个见证，故候选值同在一个开半球内。凸包中离原点最近的点非零，归一化后即为所用球冠的中心。对 $0\le\delta\le4/5$，候选值直径至多为 $2\delta$，球面 Jung 估计给出半径 $R=\arccos\sqrt{(3\cos^2\delta-1)/2}$。在较大的缺陷区间，最近点由至多 $4$ 个接触点的凸组合给出，谱估计给出最近点范数的余弦下界。所用闭式为

$$
H(t)=\frac{(1+2t)(1-3t-3t^2)}{\sqrt{1-2t-2t^2}}.
$$

当 $0\le t\le1/4$、$4t^2+4t-1\ge0$ 且 $1-6t^2-4t^3\le\cos\delta$ 时，可用经认证的 $0<s\le H(t)$ 取球冠半径 $R=\arccos s$。

**从球冠到棱。** 沿共同锚点传递标架，再用球冠中心赋予各顶点势值。跨层棱的两端通过一条共同的候选输运比较，误差至多为 $2R$。同层相邻点的前驱集因弦性而彼此包含，较小集合中的候选值经棱输运后与较大集合中的对应值相距至多 $\delta$，且两组对应候选使用同一个前驱间增益矩阵。令 $K=434/125$。第一区间 $0\le\delta\le4/5$ 以凸包投影比较同层中心。$\delta\le1/2$ 时直接使用三角函数估计，$[1/2,4/5]$ 上使用 $15$ 个有理子区间的证书，得到全棱误差至多 $3\delta$。第二区间 $4/5<\delta$ 且 $K\delta\le\pi$ 用 $22$ 个有理子区间的证书控制 $2R$。在同层，共同矩阵的三个 Rayleigh 商下界迫使三个单位列向量在同一条四元数特征线上都有足够大的投影。若中心间距超过 $K\delta$，对应列向量的配对将违反这些投影所允许的重叠界。两组证书都用有理端点与正弦、余弦的交错级数界核对不等式。最后，$K\delta>\pi$ 时，由球面的直径界可直接取常值势。反向棱由增益取逆及距离的双不变性得到同一界。完整证明由 Lean 内核检查。
:::

## E.8.1.7.3 小缺陷时的逐点扩展

在反向完美消去序中插入顶点 $a$ 时，已插入的邻点成团。每个邻点 $i$ 给出一个正好拟合棱 $ia$ 的候选值 $p(i)g(i,a)$。若旧棱误差至多为 $r$，则由两侧乘法的等距性和三角不等式，任意两个候选值相距至多 $\delta+r$。因此只要每次能找到半径 $r$ 的球冠，便可把其中心赋给 $a$ 并保留旧势值。没有旧邻点时可取单位元。反向棱也满足同一误差界。

::: {.theorem #thm-appe-chordal-su2-small-two title="缺陷至多为 $\pi/6$ 时的重构界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.IsChordal.exists_su2_gain_potential_small_defect_two"}
设 $V$ 为有限类型，$G$ 为 $V$ 上的简单弦图，$g:V\times V\to U$ 在 $G$ 上反对称。设 $\delta\in\mathbb R$ 且 $0\le\delta\le\pi/6$，并假设 $g$ 在 $G$ 上的三角缺陷至多为 $\delta$。则存在势 $p:V\to U$，在 $G$ 上以误差至多 $2\delta$ 拟合 $g$。
:::

::: {.proof #pf-appe-chordal-su2-small-two}
取 $r=2\delta$。候选值两两相距至多 $3\delta\le\pi/2$，故其内积非负，凸包避开原点。实维数为 $4$ 的球面 Jung 界给出中心与每个候选值的内积至少为 $\sqrt{(1+3\cos(3\delta))/4}$。倍角及三倍角公式将所需的平方差化为 $(1-c)(4c+1)(4c^2-3)/4$，其中 $c=\cos\delta\ge\sqrt3/2$。平方差非负，故该内积下界至少为 $\cos(2\delta)$，逐点扩展保持误差界。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-chordal-su2-small-eight-fifths title="缺陷至多为 $1/10$ 时的重构界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.IsChordal.exists_su2_gain_potential_small_defect_eight_fifths"}
设 $V$ 为有限类型，$G$ 为 $V$ 上的简单弦图，$g:V\times V\to U$ 在 $G$ 上反对称。设 $\delta\in\mathbb R$ 且 $0\le\delta\le1/10$，并假设 $g$ 在 $G$ 上的三角缺陷至多为 $\delta$。则存在势 $p:V\to U$，在 $G$ 上以误差至多 $\frac85\delta$ 拟合 $g$。
:::

::: {.proof #pf-appe-chordal-su2-small-eight-fifths}
取 $r=\frac85\delta$，则候选值直径至多为 $r+\delta=\frac{13}{5}\delta\le\pi/2$。倍角公式把球面 Jung 界所需的平方比较化为 $\frac32\sin^2(\frac{13}{10}\delta)\le\sin^2(\frac85\delta)$。用 $\sin x\le x$ 估计左边的正弦，用 $\sin x\ge x-x^3/6$ 估计右边的正弦。常数满足 $\sqrt{3/2}\cdot\frac{13}{10}\le\frac{637}{400}\le\frac{14936}{9375}$，且由 $\delta\le1/10$ 得 $\frac{14936}{9375}\delta\le\sin(\frac85\delta)$。这给出所需的球冠半径，且在 $\delta=0$ 时仍适用。完整证明由 Lean 内核检查。
:::

## E.8.1.7.4 小团数时的重构

若每个团至多有 $k$ 个顶点，插入点及其旧邻点组成的团使候选值至多有 $k-1$ 个。只要候选值至多有 $4$ 个，就总能找到闭半球容纳它们。取其所在仿射空间的一个单位法向量，选定符号使各候选值在此方向上共同的内积非负。加上三角缺陷条件，候选值较少时还能收紧这个半径。

::: {.theorem #thm-appe-chordal-su2-clique-three title="团大小至多为三的重构界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.IsChordal.exists_cliqueThree_su2_gain_potential_min"}
设 $V$ 为有限类型，$G$ 为 $V$ 上的简单弦图，$g:V\times V\to U$ 在 $G$ 上反对称。设 $\delta\in\mathbb R$ 且 $\delta\ge0$，并假设 $g$ 在 $G$ 上的三角缺陷至多为 $\delta$。若每个在 $G$ 中成团的有限顶点集至多有 $3$ 个元素，则存在势 $p:V\to U$，在 $G$ 上以误差至多 $\min(\delta,\pi/2)$ 拟合 $g$。
:::

::: {.proof #pf-appe-chordal-su2-clique-three}
若 $\delta<\pi/2$，取 $r=\delta$。至多 $2$ 个候选值相距至多 $2\delta<\pi$，取最短球面弧的中点即可使两个距离都至多为 $\delta$。单个候选值可直接取作势值。若 $\delta\ge\pi/2$，可用闭半球中心逐点扩展，等号处同样成立。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-chordal-su2-clique-four title="团大小至多为四的重构界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.IsChordal.exists_cliqueFour_su2_gain_potential_two"}
设 $V$ 为有限类型，$G$ 为 $V$ 上的简单弦图，$g:V\times V\to U$ 在 $G$ 上反对称。设 $\delta\in\mathbb R$ 且 $\delta\ge0$，并假设 $g$ 在 $G$ 上的三角缺陷至多为 $\delta$。若每个在 $G$ 中成团的有限顶点集至多有 $4$ 个元素，则存在势 $p:V\to U$，在 $G$ 上以误差至多 $2\delta$ 拟合 $g$。
:::

::: {.proof #pf-appe-chordal-su2-clique-four}
当 $\delta\le\pi/5$ 时，至多 $3$ 个候选值的球面 Jung 界给出半径 $2\delta$。当 $\pi/5<\delta<\pi/4$ 时，以候选凸包最近点的权重构成四元数 Hermitian 矩阵，候选值不足时用重复点补足。谱的一、二阶矩分别为 $1$ 和 $1$，三角环量给出三阶矩下界 $1-2(1-c)/9$，其中 $c=\cos\delta$。旧棱误差和三角缺陷给出两个 Rayleigh 商的下界。用 $\sqrt{2}/2\le c\le5/6$ 的统一端点估计比较这些矩与 Rayleigh 商，排除最近点范数小于 $\cos(2\delta)$，于是可把最近点归一化为所需的中心。到 $\delta=\pi/4$ 及以后，闭半球的半径 $\pi/2$ 已至多为 $2\delta$。完整证明由 Lean 内核检查。
:::

## 一般四点团弦图的严格改进 {#sec-appe-chordal-four-strict-gap}

**团大小至多为四时的严格改进。** 存在绝对常数 $\eta>0$，使得在每个团大小至多为四的有限连通弦图上，若圆度量 $\mathrm{SU}(2)$ 增益的三角缺陷至多为 $E\ge0$，则存在半径至多为 $(2-\eta)E$ 的拟合。冻结定理 [@thm-appe-chordal-su2-clique-four] 给出系数 $2$。下面的书面证明在 $E=\pi/4$ 附近对每个已拟合的三角形额外保留一项条件，由此得到严格改进。这里得到的 $\eta$ 为存在性常数。

按完美消去序的逆序插入顶点。新顶点 $a$ 的 $s\le3$ 个前驱构成团。由已选势 $x_i$ 定义 $c_i=x_i g_{ia}$、$h_{ij}=x_i g_{ij}x_j^{-1}$，其中 $h_{ji}=h_{ij}^{-1}$、$h_{ii}=1$。取新势 $z$ 时，新边余弦为 $c_i\cdot z$，新面余弦为 $\operatorname{Re}(\bar c_i h_{ij}c_j)$。若有三个前驱，则旧面的余弦为 $\operatorname{Re}(h_{12}h_{23}h_{31})$。最大的最小新边余弦等于原点到各 $c_i$ 的凸包的距离。若最近点 $p\ne0$，由 $(c_i-p)\cdot p\ge0$ 可取方向 $p/|p|$。若 $p=0$，取垂直于这些至多三个中心的单位向量即能达到零。

**小于 $\pi/4$ 时的插入。** 设 $0<E<\pi/4$。置 $k=\cos E$、$u=\cos(2E)=2k^2-1$，允许旧边余弦为任意至少 $u$ 的值。若只有一或两个前驱，用中点即有半径至多 $3E/2$，因为两个中心的距离至多为 $2E+E$。若有三个前驱，任取凸权重 $t_i$，令四元数 Hermite 矩阵 $H_{ij}=\sqrt{t_it_j}\,h_{ij}$。它的三个实特征值的一、二、三次幂之和依次为

$$
 1,\qquad 1,\qquad 1-6t_1t_2t_3(1-f),\qquad
 f=\operatorname{Re}(h_{12}h_{23}h_{31}).
$$

由四元数酉对角化，实迹等于相应的特征值幂和。在二次迹中，由 $h_{ij}h_{ji}=1$ 得 $\sum_{i,j}t_it_j=1$。在三次迹中，三个指标互异的六项均有实部因子 $f$，含重复指标的各项因子均为 $1$。Newton 恒等式给出特征多项式 $z^3-z^2+2t_1t_2t_3(1-f)$。将特征值记为 $L\ge b\ge-n$，其中 $n\ge0$。若常数项为正，由特征值的乘积和迹知恰有一个负特征值。若常数项为零，则特征值为 $1,0,0$。两种情形均有

$$
 n^2(1+n)=2t_1t_2t_3(1-f)\le 2(1-k)/27,\qquad
 L+b=1+n,\qquad L-b=\sqrt{1-2n-3n^2}\le1-n .
$$

取单位四元数列向量 $X_i=\sqrt{t_i}$、$Y_i=\sqrt{t_i}c_i$。由旧边和新面的余弦下界以及 $\sum t_i^2\ge1/3$，两者的 Rayleigh 商之和至少为 $(2+2u+2k)/3$。置 $w=|X^*Y|=|\sum_i t_i c_i|$。由两列的 Gram 矩阵知 $S=XX^*+YY^*$ 的特征值为 $1+w,1-w,0$。两个 Rayleigh 商之和等于 $HS$ 的实迹。取 $H,S$ 的标准正交特征基，将特征值 $\lambda_i,\mu_j$ 分别降序排列，则此实迹为 $\sum_{i,j}\lambda_i\mu_j|V_{ij}|^2$，其中 $V$ 是两组基之间的四元数酉矩阵。矩阵 $(|V_{ij}|^2)$ 为双随机矩阵，因而是置换矩阵的凸组合。由重排不等式，上式至多为 $(1+w)L+(1-w)b$。若 $w\le u$，上界进一步降为 $1+u+(1-u)n$。所需的下界减去这个上界等于

$$
 2(1-k)\left(\frac{k}{3}-(1+k)n\right).
$$

方程 $n^2(1+n)=2(1-k)/27$ 的非负根随 $k$ 递减，$k/[3(1+k)]$ 则递增。在 $k_0=1/\sqrt2$ 处二者都等于 $n_0=(\sqrt2-1)/3$。因此 $k_0<k<1$ 时上述差为正，迫使 $w>\cos(2E)$。若 $E$ 取遍 $(0,\pi/4)$ 的一个紧子区间，三个中心、三个独立的残差元素以及闭单纯形中的权重在边和面的闭约束下组成紧集。连续函数 $\arccos(w)/E$ 在该集合上的最大值严格小于 $2$。将此最大值与 $3/2$ 取较大者，即可处理所有前驱数，同时使旧边误差一直保持在 $2E$ 以内。

**临界缺陷 $E_0=\pi/4$ 处的三角形。** 设旧边余弦非负，各面角至多为 $E_0$。若三个中心的凸包含零点，取使 $w=0$ 的权重。在 $u=0$、$k=k_0$ 时上面的谱不等式仍成立，且两端相等。由 $\sum t_i^2\ge1/3$ 的等号得 $t_i=1/3$。两个 Rayleigh 商下界均取等，故对每一对指标都有 $\operatorname{Re}h_{ij}=0$、$\operatorname{Re}(\bar c_i h_{ij}c_j)=k_0$。因此 $\sum c_i=0$，三个中心在大圆上组成等边三角形。按循环次序标记它们，则存在单位纯虚四元数 $J$，使三个指标均有 $c_{i+1}c_i^{-1}=\exp(2\pi J/3)$，其中指标以三为模。置 $h_i=h_{i,i+1}$。由新面方程，这三个纯虚四元数均满足 $h_i\cdot J=-\sqrt{2/3}$。

在以 $h_i$ 为列的实矩阵中，沿 $J$ 的行为 $-\sqrt{2/3}(1,1,1)$，模长 $\sqrt2$。其余两行的模长平方之和为 $1$。Hadamard 不等式给出 $|\det[h_1,h_2,h_3]|\le\sqrt2/2$，而旧面余弦为 $-\det[h_1,h_2,h_3]\ge k_0$，所以必须取等。两条横向行向量都垂直于 $(1,1,1)$，彼此正交，模长平方均为 $1/2$。它们对列指标 Gram 矩阵的贡献为到 $(1,1,1)^\perp$ 的正交投影的一半。加上轴向贡献，得 $i\ne j$ 时 $h_i\cdot h_j=1/2$。

令 $\mathcal B\subset(S^3)^3$ 为所有由三个纯虚单位四元数组成且两两内积均为 $1/2$ 的三元组。对循环残差三元组 $T$，取乘积空间中的距离 $D(T)=\min_{B\in\mathcal B}\max_i|T_i-B_i|$，其中各坐标使用欧氏弦长。更换起点只会置换坐标，反向会倒转次序并对每项取逆。这两种操作都是等距变换且保持 $\mathcal B$，因为纯虚单位四元数取逆就变为其负。对所有势共同左乘会同时共轭三个残差，同样保持 $D$。因此，在不同插入次序和定向下，同一面的距离均由此 $D$ 给出。

**使所有新三角形远离 $\mathcal B$。** 先固定缺陷上界 $E_0$，允许任意非负的旧边余弦。对任意新势 $z$，前驱边 $ij$ 与新顶点构成的面具有循环残差三元组

$$
 T_{ij}(z)=(h_{ij},\,c_j\bar z,\,z\bar c_i).
$$

对有两个或三个前驱的容许输入 $(h,c)$，定义 $\Phi(h,c)=\max_{|z|=1,\ z\cdot c_i\ge0\ \forall i}\min_{i<j}D(T_{ij}(z))$。可行集紧且非空，因为垂直于所有中心的方向可行。下面证明存在 $d>0$ 使 $\inf_{h,c}\Phi(h,c)\ge2d$。否则可取 $\Phi\to0$ 的序列，取子列使前驱数固定且数据收敛。极限四元数数据仍满足相同的闭角度约束。若极限中心凸包不含零，取与每个中心内积都为正的方向，则各新面上两条新边的余弦均严格为正，所有新面距离也均严格为正。在子列上同一方向仍可行，且最小新面距离有正下界，矛盾。两个中心的距离至多为 $3\pi/4$，故剩余情形有三个中心。

此时极限中心组成等边三角形。因极限的两个差线性无关，第 $j$ 个输入中垂直于 $c_2-c_1,c_3-c_1$ 的平面 $K_j$ 收敛到极限正交补 $K$。在 $K_j$ 内，各中心的投影均相等，单位圆上共同投影非负的方向组成一个闭半圆。若共同投影恒为零，则整个圆都可行，从中任选一个闭半圆。将选定的半圆写成 $z\cdot p_j\ge0$，其中 $p_j$ 为 $K_j$ 内的单位向量。取子列使 $p_j\to p\in K$。对于极限的每条前驱边 $i\ell$，相应新面属于 $\mathcal B$ 要求 $h_{i\ell}\cdot(c_\ell\bar z)=1/2$。这一实齐次线性泛函在 $K$ 的单位圆上至多有两点取此值，若其限制恒为零，则无解。取相对内部 $z\cdot p>0$ 中一个避开所有这些有限点的单位向量 $z$。其在 $K_j$ 上的归一化投影 $z_j$ 收敛到 $z$，故对充分大的 $j$ 有 $z_j\cdot p_j>0$。所以 $z_j$ 可行且所有新面距离保持正下界，所求结论得证。

固定这个 $d$。若有三个前驱，对前驱三角形 $T$ 加上闭约束 $D(T)\ge d$。由临界情形的分类，中心凸包不含零。先取使各新面距离至少为 $2d$ 的新势，再朝与各中心内积均严格为正的方向稍作凸插值并归一化，便能同时满足 $z\cdot c_i>0$、$D(T_{ij}(z))>d$。因此存在 $\kappa,\varepsilon>0$，使所有面角至多为 $E_0+\kappa$、旧边余弦非负、且旧三角形（若有）距离至少为 $d$ 的输入，都有新势使新边余弦至少为 $\varepsilon$，新面距离至少为 $d$。否则，对 $\kappa=\varepsilon=1/j$ 取反例，再取收敛子列，其极限满足 $E_0$ 处的闭约束。该极限处的严格可行新势在充分靠后的输入上都满足 $z\cdot c_i>1/j$、$D(T_{ij}(z))>d$，矛盾。

归纳中每次插入后保持两项界。每条已拟合边的余弦至少为 $\varepsilon$，每个已拟合面均有 $D(T)\ge d$。在空图上两者都成立。没有前驱时任取新势，只有一个时精确拟合这条边。其余情况使用上述延拓，因为旧三角形一旦存在，就已经满足第二项界。所有旧势保持原值，每个新面都形如 $T_{ij}(z)$，所以两项界均以同一组常数延续，与图的大小无关。

令 $r_0=\arccos\varepsilon<\pi/2=2E_0$，取 $0<\xi<E_0-1/10$ 足够小，使 $r_0<2(E_0-\xi)$。当 $E_0-\xi\le E\le E_0+\kappa$ 时，上述构造给出系数上界 $r_0/(E_0-\xi)<2$。超过此区间时，每次插入使用闭半球，系数至多为 $(\pi/2)/(E_0+\kappa)<2$。在 $[1/10,E_0-\xi]$ 上，内部区间的谱估计给出一致小于 $2$ 的系数。对 $0\le E\le1/10$，使用已冻结的 $8/5$ 界 [@thm-appe-chordal-su2-small-eight-fifths]，其中包括 $E=0$ 时的精确拟合。取这四个系数的最大值，仍严格小于 $2$。

::: {.theorem #thm-appe-chordal-su2-clique-five title="团大小至多为五的闭半球重构界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.IsChordal.exists_cliqueFive_su2_gain_potential_half_pi"}
设 $V$ 为有限类型，$G$ 为 $V$ 上的简单弦图，$g:V\times V\to U$ 在 $G$ 上反对称。若每个在 $G$ 中成团的有限顶点集至多有 $5$ 个元素，则存在势 $p:V\to U$，在 $G$ 上以误差至多 $\pi/2$ 拟合 $g$。
:::

::: {.proof #pf-appe-chordal-su2-clique-five}
每次插入至多有 $4$ 个候选值，其仿射包的维数至多为 $3$，故可用上述闭半球的法向量作势值。逐点扩展只用团数限制和反向增益的取逆规则，全程无需约束三角缺陷。完整证明由 Lean 内核检查。
:::

## E.8.1.7.5 现有界与待形式化的估计

最优通用系数仍待确定。本节未确认的估计包括系数 $3.44569$ 的通用上界，以及路径四次幂 $P_{2000}^4$ 上的有限曲率系数下界 $1.241>\sqrt{3/2}$。团大小分别至多为 $5$ 和 $6$ 时的系数上界 $\pi/\arccos(1/3)$ 与 $2\arccos(-1/4)/\arccos(1/6)$，以及宽度 $4$ 路径幂族的切空间下界，见[附录 E.8.1.9](appendix-e-s08-s01-s09-hilbert-reversal-circle-su2.md#sec-appe-hilbert-reversal-circle-su2)。
