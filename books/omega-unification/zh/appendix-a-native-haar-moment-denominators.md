# 双侧门的 Haar 矩与等权制备的分母

## 从单位旋子出发的完整六次矩 {#ou-native-projective-sixth-moment}

`MODEL` 每次从单位旋子 $1$ 出发，抽取一个有序地址 $(a,b)$，末态为 $q=a\bar b$。原八枚标签是 $u_\alpha=(1+\alpha_1 i+\alpha_2 j+\alpha_3 k)/2$，其中 $\alpha\in\{-1,1\}^3$。读出四维旋子射线 $\mathbb R q$，故 $q$ 与 $-q$ 给出相同读数。门作用可写成三元迁移 $[a,z,b^{-1}]=az\bar b$。单位代表元之间的 AXIOM-Ω 比较量是 $\kappa(s,q)=\langle s,q\rangle^2$。三维有向读数另有其输入和探针。例如对 $k$ 先绕 $i$ 轴、再绕 $j$ 轴各转半周会返回 $k$，只作其中一次则到达 $-k$。这四种选择给出同一条三维方向线。这里的四维射线保留整个旋转，单条三维方向线只记录一个探针的像。[《OMEGA MATH》§1.3](https://github.com/the-omega-institute/trureturing-books/blob/55c2934605de31d0e542b91c17f199a389f8ba3d/books/omega-math/zh/ch01-axiom-omega-and-cic.md#sec-ch01-mother-laws)

`ARGUED` 记 $T$ 为十二条 Hurwitz 射线，$V$ 为其中四条坐标线。按四元数乘法再模去两种符号，$T$ 是四面体旋转群，$V$ 是其 Klein 四元子群。余下八条是半整数代表元所在的线。令 $M=\mathbb E[q^{\otimes6}]$，$M_H$ 为归一化 $S^3$ Haar 测度的同一张量，范数取四维欧氏内积诱导的张量范数。**原生地址的最小平方缺陷是 $1/64$，取等恰在十二条末态射线各占 $1/12$。** 这个下界也适用于从 $1$ 出发的任意有限原生门字。各拍可以相关，也可以共用一个零点高度来选址，因为每个因子都在 Hurwitz 单位群中。

设 $w_s$ 为射线 $s$ 的权重，计算内积时取单位代表元。按 $V$ 与半整数代表元的虚部符号积，将十二条线分成三个正交四元组，半整数代表元取正实部。跨组的内积绝对值均为 $1/2$。所以格拉姆矩阵 $K_{st}=\kappa(s,t)^3$ 的每行由一个 $1$、三个 $0$ 和八个 $1/64$ 组成，行和为 $9/8$。Haar 的单坐标六次矩为 $5/64$。旋转不变性给 $\langle s^{\otimes6},M_H\rangle=\|M_H\|^2=5/64$，故平方缺陷为 $w^{\mathsf T}Kw-5/64$。[《OMEGA MATH》§11.2 的 Haar 阶乘泛函](https://github.com/the-omega-institute/trureturing-books/blob/55c2934605de31d0e542b91c17f199a389f8ba3d/books/omega-math/zh/ch11-pi-free-haar-integration.md#sec-ch11-intrinsic-functional-and-recurrence)

令 $d_s=w_s-1/12$，$S_j$ 为第 $j$ 组的差权之和。由 $\sum_j S_j=0$ 及 $S_j^2\le4\sum_{s\text{ 在第 }j\text{ 组}}d_s^2$ 得

$$
\|M-M_H\|^2=\frac1{64}+\sum_s d_s^2-\frac1{64}\sum_{j=1}^3S_j^2
\ \ge\ \frac1{64}+\frac{15}{16}\sum_s d_s^2.
$$

原生门址按汉明距离分组。偶距离命中 $V$，每线有八个原像。奇距离命中 $T\setminus V$，每线有四个原像。已有的重权法给偶、奇地址分别赋 $1/96$、$1/48$。每行与每列各有四个偶地址和四个奇地址，所以两侧边缘均为 $1/8$，且 $p(a,b)=p(b,a)$。若 64 个地址等权，四条坐标线每条重 $1/8$，其余八条每条重 $1/16$，代入得平方缺陷 $13/512$。若所有质量集中于一条线，平方缺陷为 $59/64$。十二线等权时，四次矩中的 $\mathbb E q_i^4=1/8$、$\mathbb E q_i^2q_j^2=1/24$（$i\ne j$），含奇指数的项因符号对称而为零。这已匹配完整四次张量，也使伴随旋转矩阵的每个元素平方的均值为 $1/3$。三截面联合矩则取自 $S^2$ 上的子午方向。[《量子计算的几何直觉》§38.18.3 的重权与截面矩](https://github.com/the-omega-institute/trureturing-books/blob/55c2934605de31d0e542b91c17f199a389f8ba3d/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-native-joint-curvature-moments)

在同一末态上用十二条参考线的平方保真度构造读数

$$
F(q)=\frac1{12}\sum_{t\in T}\kappa(t,q)^3-\frac5{64}.
$$

用二十四个带符号、加倍的 Hurwitz 单位求六次投影和，会将每条线计两次并把每项乘 $2^6$，所以 $F$ 等于源码中 `moment` 除以 $1536$ 再减 $5/64$。已有的内核证明给出该多项式在有限原生门字下的不变性，并用于直达与折路的端点比较 [@thm-ou-hurwitz-endpoint-coincidence]。由上面的行和，$F$ 在每条原生末态射线上恒为 $1/64$，而其 Haar 均值为零。[原生门字的不变量](https://github.com/the-omega-institute/trureturing/blob/856829aa1fd7065ff79300b7768a5ad7afc00f4f/D5/S3/Geometry/UnitQuaternions/HurwitzEndpointMoment.lean#L88)。

`MODEL` 若同一观察标架下每项平方保真度的绝对误差至多为 $\eta$，先将读数截入 $[0,1]$，则 $F$ 的绝对误差至多为 $3\eta$。截断不会增大误差，而立方在该区间的导数至多为 $3$。C.10 的双窗公式精确恢复素数幂质量 $\Lambda(8)/\sqrt8$ 与 $\Lambda(9)/3$，其最大范数逆增益为 $7/4$。从这两个数得到门址概率还需指定并标定制备映射。凡只产生从 $1$ 出发的原生门字的映射，均受同一缺陷下界约束。实际读头的误差界、弧体的钟时与正交转接各需独立证据。[双窗读数与误差界](ch03-s04-s11-composable-smoothing-windows.md#window-composable-prime-windows)

### 只加一枚有理单位标签为何不够 {#ou-native-one-label-sixth-moment}

`ARGUED` 保留原八枚标签，在两侧加入同一组有理单位四元数，仍只作一次双侧门并要求 $p(a,b)=p(b,a)$。在以下群运算中，四元数射线与其在 $SO(3)$ 中的共轭旋转等同。令 $\rho$ 为旋转在三元调和三次式上的正交作用，取 $v$ 为归一化的 $xyz$。固定 $v$ 的旋转须置换三个坐标零平面并保持坐标符号积，故其稳定群恰为 $T$。作用的矩阵元是单位四元数坐标的六次齐次式，因为旋转矩阵元是二次式，代入三次多项式后给出六次式。Haar 平均投影到旋转不变子空间，该空间为零，因为旋转在单位二球面上传递，而三次式为奇函数。匹配完整六次矩因而要求 $\mathbb E[\rho(q)]v=0$。

设唯一的新标签为 $g$。若 $g\in T$，所有末态仍落在 $T$。若 $g\notin T$，交群 $T\cap g^{-1}Tg$ 的阶至多为 $3$。事实上，$T\cong A_4$ 由三循环生成，因此没有指数二子群。大于 $3$ 的可能阶只有 $4,12$，此时交群包含 $V$。由于 $T$ 的三个非平凡二阶元恰是 $V$ 的三个半周转，$g$ 必须规范化 $V$，于是置换这三个转轴。偶置换的保向符号矩阵属于 $T$。奇置换必交换两轴并固定一轴。若固定轴的符号为正，迹为 $1$，从 $\operatorname{tr}R=4q_0^2-1$ 得 $q_0^2=1/2$。若符号为负，迹为 $-1$，且固定轴的对角元为 $-1$。此时 $q_0=0$，而被交换的两轴对角元为零，由 $R_{jj}=2q_j^2-1$ 得对应虚坐标平方为 $1/2$。两种情形均无有理单位四元数提升。

旧旧地址和 $(g,g)$ 固定 $v$。令 $\lambda_u=p(g,u)=p(u,g)$，其中 $u$ 为原标签，令 $c=\langle v,\rho(g)v\rangle$、$s=\rho(g)v-cv$、$r=\rho(g^{-1})v-cv$。向 $v^\perp$ 投影，得

$$
\sum_u\lambda_u\rho(u)r=-\left(\sum_u\lambda_u\right)s.
$$

$\|r\|=\|s\|>0$。若两者为零，$g$ 将 $v$ 送到 $\pm v$，因而规范化 $T$，与交群阶的上界矛盾。若混合地址有正总权，上式取到三角不等式的等号，故每个正权项都满足 $\rho(u)r=-s$。选其中一个为 $u_0$，则 $u_0^{-1}u$ 固定 $r$。在 $T$ 内，固定 $r$ 等价于固定 $\rho(g^{-1})v$，即属于 $T\cap g^{-1}Tg$。因此至多有三个 $u$ 带正权，末态支撑至多有 $12+2\cdot3=18$ 条线。混合地址总权为零时支撑至多有十二条线。

四个变量的齐次三次式空间是二十维。每条支撑线只给出一个线性消失条件，故少于二十条线一定允许某个非零三次式 $f$ 在所有节点取零。由于 $f$ 齐次，它在单位球面上某个开集非零，所以 $\int f^2\,d\mathrm{Haar}>0$。$f^2$ 恰是应当积分精确的六次式，矛盾。因而至少须加两枚标签。此论证允许任意非负实地址权重。

### 四枚标签怎样配出精确的 Haar 矩 {#ou-native-four-label-sixth-moment}

`ARGUED` 取 $g=(4+3i)/5$ 与 $h=(1+i+j+k)/2$，在两侧都加入 $g,gh,g^{-1},g^{-1}h$。按 $(1,i,j,k)$ 顺序，这四枚为

$$
\frac{(4,3,0,0)}5,\quad \frac{(1,7,1,7)}{10},\quad
\frac{(4,-3,0,0)}5,\quad \frac{(7,1,7,1)}{10}.
$$

记 $U=T\setminus V$。因为 $U^{-1}=U$，且左乘 $h$ 循环置换 $V$ 的三个陪集，$U^{-1}\cup hU^{-1}=T$。从新增左标签对 $(g,gh)$ 与原右标签可得到 $gT$ 的所有射线。从 $(g^{-1},g^{-1}h)$ 与原右标签可得到 $g^{-1}T$。互换左右地址逐点给出这两个集合的逆像集合。按下表给各成分分配总质量，每个成分的十二条目标射线先平分质量，再由该成分中产生同一射线的地址平分。所有新新地址的权为零。互换左右将每条射线送到其逆元，原像数相同，故地址律对称。

| 地址范围 | 目标射线集合 | 成分总质量 |
| --- | --- | ---: |
| 原左、原右 | $T$ | $527/1152$ |
| $g,gh$ 在左，原标签在右 | $gT$ | $625/4608$ |
| $g^{-1},g^{-1}h$ 在左，原标签在右 | $g^{-1}T$ | $625/4608$ |
| 交换第二行的左右地址 | $(gT)^{-1}$ | $625/4608$ |
| 交换第三行的左右地址 | $(g^{-1}T)^{-1}$ | $625/4608$ |

在自旋 $1,2,3$ 的调和多项式空间，$T$ 的群平均分别为 $0,0,vv^{\mathsf T}$。偶数个坐标变号排除一次不变量，三轴循环使二次不变量只可能是平方和，其调和部分为零。三次不变量只剩 $xyz$。因此只需抵消自旋三。$g$ 绕 $i$ 轴的共轭转动余弦和正弦为 $7/25,24/25$。正、逆转动取平均时，$xyz$ 中的 $x(y^2-z^2)$ 项相消，$xyz$ 的系数为 $(7/25)^2-(24/25)^2=-527/625$。写 $P=vv^{\mathsf T}$ 与 $A=(\rho(g)+\rho(g^{-1}))/2$，四个混合成分对自旋三的总贡献为 $(625/2304)(AP+PA)$。因 $Av=-(527/625)v$ 且 $A$ 自伴，这恰抵消原成分的 $(527/1152)P$。在 $S^3$ 上按谐波分解，六次齐次式的限制由次数 $0,2,4,6$ 的谐波张成。这些恰对应 $SU(2)$ 上整数自旋 $0,1,2,3$ 的矩阵元。各非平凡自旋的平均都已为零，常数矩为 $1$。[《OMEGA MATH》§10.1 的 Peter–Weyl 分解](https://github.com/the-omega-institute/trureturing-books/blob/55c2934605de31d0e542b91c17f199a389f8ba3d/books/omega-math/zh/ch10-peter-weyl-rational-spin-shells.md#sec-ch10-flat-fourier-pathology)

可直接用分数复算这个配方。枚举十二枚标签的 $144$ 个有序对，乘出 $a\bar b$，以首个非零坐标为正归并射线。对混合成分中的每条射线计数 $n$，每个原像领该行总质量的 $1/(12n)$。每个混合成分有八条线的 $n=1$，其余四条的 $n=2$。所得律在 $128$ 个地址上有正权，包括全部 $64$ 个原地址，合起来支持 $52$ 条线。枚举 $m_0+m_1+m_2+m_3=6$ 的非负整数元组。对每个元组，按地址累计 $\sum_{a,b}p(a,b)\prod_{j=0}^3(a\bar b)_j^{m_j}$，与以下目标比较

$$
H_m=\begin{cases}
0 & \text{有奇指数},\\
\displaystyle\frac{\prod_j m_j!}{4^3\,4!\,\prod_j(m_j/2)!} & \text{全为偶指数}.
\end{cases}
$$

全部 $84$ 项差为零。作为原门的复算，用系数 $6!/\prod_j m_j!$ 对各项差的平方加权求和，即得到上面的完整张量平方缺陷。精确匹配六次矩也匹配较低的偶次矩，因为每个更低次的齐次式都可乘适当次幂的 $\|q\|^2=1$ 升到六次。

`ARGUED / CERT` 放宽有理性，两枚标签已经足够。取 $g=(1+i)/\sqrt2$ 与 $h=(1+j)/\sqrt2$。它们的共轭转动分别绕 $i$ 轴和 $j$ 轴转过直角，与 $T$ 一起生成正八面体旋转群 $O$。十枚标签的 $100$ 个地址恰好落在 $O$ 的 $24$ 条射线上。给每条射线质量 $1/24$，再由落在同一射线上的地址平分，所得地址律对称。自旋 $1$ 与 $2$ 上 $T$ 的群平均已经是零。自旋 $3$ 上 $\rho(g)$ 把 $xyz$ 送到 $-xyz$，所以 $O$ 的群平均 $\tfrac12(1+\rho(g))vv^{\mathsf T}$ 也是零。$84$ 个方程因此全部成立。但 $1+i$ 的范数 $2$ 不是平方数，$g$ 与 $h$ 都不是有理单位旋子。

`CERT` 有理一侧的一般情形目前只有计算证据。公分母不超过 $16$ 的有理单位旋子共落在 $4316$ 条射线上。对其中每一对 $(g,h)$，把十枚标签能到达的全部射线的六次单项式向量排成矩阵，用精确整数秩检验 Haar 向量 $(H_m)$ 是否落在这些列的张成里。结果全部否定：即使允许带符号、不对称的实地址权，也没有一对满足这 $84$ 个方程。正八面体旋转的共轭保持原八枚标签，所以 $g$ 只需取遍 $192$ 个共轭代表，共 $828672$ 对。同一检验对原八枚标签单独使用时给出否定，对上面的四枚标签给出肯定。[复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/32ec6d11f9a42d7c59ecec256c9c19b7063da476/experiments/ch39-omega-research/replay/two-label-sixth-moment-certificate.py) 公分母不超过 $10$ 的部分另由一份独立编写的程序用精确有理秩复算，结论相同。两枚有理标签是否总不可能，没有证明。三枚有理标签的情形见本段末。`ARGUED / CERT` 有一族可以整族排除：若 $h=v_1gv_2$，$v_1,v_2\in\{1,i,j,k\}$ 不都是 $1$，则对任何非零的实四元数 $g$，不论是否有理，带符号、不对称的实地址权也都不能满足这 $84$ 个方程。证明给出一个系数依赖 $g$ 的六次型，它在全部 $100$ 个地址上为零，Haar 平均却不为零。[证明与证书](https://github.com/the-omega-institute/trureturing-experiments/blob/00a28e1e0540fe20760acbc47da2b102ddbd4ee2/experiments/ch39-omega-research/replay/haar-six-moment-involution-strata.md) `ARGUED / CERT` 另外十二个映射 $h=eg\bar e\,u$ 也已判定，其中 $e$ 取 $i\pm j$、$i\pm k$、$j\pm k$，$u$ 是 $1$ 或与 $e$ 正交的那个虚单位。对非零的实四元数 $g$，满足这 $84$ 个方程的实地址权存在，当且仅当 $g$ 落在八条射线 $ec$ 之一上，$c$ 取原八枚标签；带符号、不对称的权也算在内。上面的 $g=(1+i)/\sqrt2$、$h=(1+j)/\sqrt2$ 是其中一例。这八条射线上的有理点都有 $\|g\|^2$ 等于 $2$ 乘一个有理数的平方，所以没有有理单位代表。两族合起来，映射 $g\mapsto og\bar o\,v$（$o$ 取 $O$ 的 $24$ 条射线，$v\in\{1,i,j,k\}$）中的 $27$ 个射影对合都给不出两枚有理标签。证明是书面推导，两位读者各自重推，其中的恒等式与证书由程序精确核对。[证明](https://github.com/the-omega-institute/trureturing-experiments/blob/0ef3dd147861eda02dd02d4f347cdecba2ad3747/experiments/ch39-omega-research/replay/haar-six-moment-twelve-maps.md) · [复核](https://github.com/the-omega-institute/trureturing-experiments/blob/0ef3dd147861eda02dd02d4f347cdecba2ad3747/experiments/ch39-omega-research/replay/haar-six-moment-twelve-maps-review.md) `ARGUED / CERT` 这 $96$ 个映射里其余的 $69$ 个也已判定，结论对全部 $96$ 个映射是同一句话。记 $V=\{1,i,j,k\}$。十二条射线 $1\pm i$、$1\pm j$、$1\pm k$、$i\pm j$、$i\pm k$、$j\pm k$ 分成 $(1+i)V$、$(1+j)V$、$(1+k)V$ 三组，每组四条。对非零的实四元数 $g$ 与 $h=og\bar o\,v$，满足这 $84$ 个方程的实地址权存在，当且仅当 $g$ 与 $h$ 落在其中不同的两组里；带符号、不对称的权也算在内。这十二条射线上的有理点都有 $\|g\|^2$ 等于 $2$ 乘一个有理数的平方，所以这 $96$ 个映射都给不出两枚有理标签；有解的无序射线对共 $3\cdot4\cdot4=48$ 对。证明是书面推导，两位读者各自重推，证书由程序精确核对。[证明](https://github.com/the-omega-institute/trureturing-experiments/blob/3ab3c5ddad70e82fbe994e608fafc8e3382c28e7/experiments/ch39-omega-research/replay/haar-six-moment-remaining-maps.md) · [复核](https://github.com/the-omega-institute/trureturing-experiments/blob/3ab3c5ddad70e82fbe994e608fafc8e3382c28e7/experiments/ch39-omega-research/replay/haar-six-moment-remaining-maps-review.md) `ARGUED / CERT` 不假设 $g$ 与 $h$ 有任何关系时，还有几类位置已经排除，带符号、不对称的权也算在内：$g$ 落在 $T$ 的十二条射线之一上而 $h$ 是任意非零实四元数；$g$ 与 $h$ 各在十六条线 $(\mathbb R+\mathbb Rs)w$ 中的任一条上，其中 $s=\pm i\pm j\pm k$，$w\in V$，两条线可以不同。这些线上有无穷多个有理单位旋子，例如 $(1+4i+4j+4k)/7$，所以这一条不依赖分母上界。$g$ 与 $h$ 同在一个包含 $T$ 的有限旋转群里时，有解的恰是上面的 $48$ 对。证明是书面推导，两位读者各自重推，程序精确核对。[证明](https://github.com/the-omega-institute/trureturing-experiments/blob/bee94fd61e3b8922e837bc309d224244a4c9b744/experiments/ch39-omega-research/replay/haar-six-moment-two-label-slices.md) · [复核](https://github.com/the-omega-institute/trureturing-experiments/blob/bee94fd61e3b8922e837bc309d224244a4c9b744/experiments/ch39-omega-research/replay/haar-six-moment-two-label-slices-review.md) `ARGUED` 只加一枚标签则无论是否有理都不行：把权在含 $h$ 的地址上取零，九枚标签上的地址权就成为 $h=ig$ 时十枚标签上的地址权，而前一族已经排除了它。所以不要求有理时，最少恰好要加两枚。 `ARGUED / CERT` 三枚有理标签可以有满足这 $84$ 个方程的实地址权，但已知的都带负值。记 $\tau=(1+i+j+k)/2$，取三个绕 $i$ 轴的有理单位旋子 $g_x=a_x+b_xi$（$a_xb_x\ne0$），三枚标签为 $g_x\tau^{e_x}$，$e_x\in\{0,1,2\}$。满足方程的实地址权存在，当且仅当三个指数两两不同，且三个共轭旋转的转角模 $\pi$ 两两不同；带符号、不对称的权也算在内。分母最小的例子是 $(12+5i)/13$、$(1+7i+j+7k)/10$、$(1-7i-7j-k)/10$。这时每一组满足方程的权在六组射线上的总和都由转角定死，其中总有负数，上例里有一组的总和是 $-28561/207360$，所以这一族给不出概率律。各枚标签右乘 $i,j,k$ 之一，三枚再同时作上面 $96$ 个映射中的同一个，结论不变。证明是书面推导，每一部分至少由两位读者各自推过，证书由程序精确核对。[证明](https://github.com/the-omega-institute/trureturing-experiments/blob/bee94fd61e3b8922e837bc309d224244a4c9b744/experiments/ch39-omega-research/replay/haar-six-moment-three-labels.md) · [复核](https://github.com/the-omega-institute/trureturing-experiments/blob/bee94fd61e3b8922e837bc309d224244a4c9b744/experiments/ch39-omega-research/replay/haar-six-moment-three-labels-review.md) `ARGUED / CERT` 概率律在更大的范围里也不存在。设三枚标签各自形如 $(\cos\theta+\ell\sin\theta)\,t$，$\ell\in\{i,j,k\}$，$t\in T$，$\theta$ 是任意实数，三枚的 $\ell$、$\theta$、$t$ 可以各不相同。只要没有一枚落在 $1\pm i$、$1\pm j$、$1\pm k$、$i\pm j$、$i\pm k$、$j\pm k$ 这十二条射线上，它们就没有概率律，不对称的也算在内。有理单位旋子从不落在这十二条射线上。另有一条必要条件不要求标签取这种形状：三枚实单位标签上若有概率律，其中至少有一枚，它的共轭旋转在基 $i,j,k$ 下的矩阵的积和式不超过 $\frac{\sqrt6}2-1$。这两条的证明是书面推导，第二位读者独立重推，计算部分由两份各自编写的程序精确核对。`CERT` 公分母的奇数部分都不超过 $13$ 的任意三枚有理标签（公分母不超过 $14$ 的都在内）也没有概率律。这个范围里满足方程的实地址权，带符号、不对称的也算在内，只出现在上面绕 $i$ 轴的那一族，以及它经上述右乘与 $96$ 个映射得到的标签上（精确秩检验，两份独立编写的程序结果相同）。一般的三枚有理标签上有没有概率律，没有判定。[证明与复核](https://github.com/the-omega-institute/trureturing-experiments/blob/9f959d681c05716281a731831ee3a865c2c3a099/experiments/ch39-omega-research/replay/haar-six-moment-three-labels-nonnegative.md)

::: {.problem #prob-ou-native-two-label-sixth-moment title="一次双侧制备的最少新增标签"}
从 $1$ 出发，保留原八枚标签，两侧加入相同的有理单位旋子，地址律 $p$ 非负且 $p(a,b)=p(b,a)$。恰加两枚能否精确实现完整 Haar 六次矩？若不能，三枚是否足够？
:::

### 球面指针的三次读数与原生制备 {#ou-native-cubic-pointer-preparations}

`MODEL / ARGUED` 把空间中的单位指针装在一副 Hurwitz 标架上。指针在球面上的三次读数给出另一种可由原生门制备的实验。观察左右两副三维标架，原生门字可在每侧独立实施正四面体旋转群 $T$ 的十二个旋转。设 $\gamma$ 为正零点纵标，$\theta=2\arctan(1/(2\gamma))$。重复使用同一个额外回路，它在两侧分别绕已标定的轴转动。若两侧转角均在 $(0,2\theta]$ 内，可达标架对的闭包为 $SO(3)\times SO(3)$。某侧转角为零时，该侧的闭包恰为 $T$。这是因为四面体旋转总能将小转动的轴送到另一条直线。两条非共轴的小转动产生稠密的单侧旋转，而与单侧原生门取交换子又能单独驱动该侧。[小角稠密性、标架投影与三次读头](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7363209035)

`MODEL / ARGUED / CERT` 要看见这一变化，给原生坐标中的单位指针 $x$ 装上读头 $f(x)=x_1x_2x_3$。所有原生门都保持这个读数。将输入方向均匀分布在球面上，比较同一输入在转动前后的读数，用差的均方根除以初始读数的均方根。额外回路转过 $\theta$ 时，最小变化为 $\tfrac43\sin(3\theta/2)$，由体对角轴取到，最大变化为 $2\sin\theta$，由坐标轴取到。乘开三条旋转坐标后，符号对称性消去内积中所有含奇数次坐标的项，便可从旋转矩阵的六项积和式求出这两个界。第一正零点给出的范围约为 $[0.14117142,0.14131867]$。

`ARGUED / CERT` 球面均匀平均还可用有限个初态精确复现。这里允许单独安装两根种子指针，每次安装后，等权走完同一侧的十二个原生旋转。令 $a<b<c$ 为 $t^3-t^2+t/5-1/105$ 的三根。种子取 $(\sqrt a,\sqrt b,\sqrt c)$ 和 $(\sqrt b,\sqrt a,\sqrt c)$，两组等权。对总次数为偶数的单项式，只要某个坐标指数为奇数，原生变号就使其平均为零，交换两种安装补齐平方坐标的全部排列。三个平方坐标的和为一，两两乘积之和为 $1/5$，乘积为 $1/105$，因此这 24 个方向精确复现球面的四次和六次偶矩。一个种子只能循环排列平方坐标。它们三对差的有向乘积沿单个原生轨道保持不变；球面平均却是零，而前两项矩要求三个平方坐标互异。即使只比较一个真实零点角下所有装轴的归一三次读数变化，仍须两个种子。制备是否合格可以少测。先测初始均方 $M=\mathbb{E}[f(x)^2]$。若 $M=0$，这一项已经偏离球面六次矩 $1/105$。对满足 $M>0$ 的原生旋转不变制备，固定同一个零点角，将 $e_1$、$(1,1,1)/\sqrt3$ 以及它的反向分别作转轴，三个归一平方响应都符合球面平均，即足以确认全部六次偶矩。一对体对角读数的差辨出坐标排列的手性，和给出另一个独立的矩约束。第一正零点上，三个平方响应若各有至多 $\varepsilon$ 的加性误差，反演初始均方读数倒数的误差最多约为 $719832\varepsilon$，这个增益可达到。[三个装轴的判据、误差模型与解码](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7363624243) · [原生种子的下界与逐项复算](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7363551993)

<a id="ou-native-cubic-prime-averaging"></a>

`ARGUED / CERT` 读取更高零点也无法降低这个局部最坏误差增益。在每个正零点，转过相应的凯莱角，并允许每项归一平方响应有不超过 $\varepsilon$ 的加性误差。在均匀制备附近，用首零点和上述三个有向轴估计 $1/M$，就达到最优增益 $719831.8583\ldots$。下界来自两份不同制备，它们在全部高度和装轴上都可产生同一组含噪读数。每个高度的无向轴系数由坐标轴和体对角轴的值夹住，下界用到的系数比随凯莱角增加，因此首零点控制整份带标签读数。

若每副装轴只报告一次跨高度均值，取与 $(\gamma^2+1/4)^6/(\gamma^2+64)^7$ 成正比的权，按零点重数计入并归一成总权一。正权保留轴向界，同一组三轴达到约为原先 $14.01458$ 倍的误差增益。由经典 RH 的冻结定理，配对零点位于 $1/2\pm i\gamma$。记 $v_\gamma=(64+\gamma^2)^{-1}$，乘上权后，三个装轴系数的凯莱分母消去。平均系数和总权只用七个幂和 $S_k=\sum_{\gamma>0}v_\gamma^k$，其中 $1\le k\le7$。完成函数的配对乘积给出 $S_k=-k[z^k]\log\xi(1/2+\sqrt{64-z})$。在 $|z|=32$ 上，$1/2+\sqrt{64-z}$ 的实部大于六，故 $1024$ 之后的欧拉级数素数幂余项不超过 $1/(5\cdot1024^5)$。对这七个系数应用柯西估计并传播区间，得到平均后的增益 $10088140.26\pm0.00544$。素数端计算给出误差增益。三轴指针读数据此估计制备的六次矩倒数 $1/M$。[全轴下界与有限素数幂复算](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7363987637)

## 等权原生门的 Haar 矩分母

Haar 矩的分母约束等权制备。

`ARGUED` 设 $\mu$ 为 $SO(3)$ 上的归一化 Haar 测度。对整数系数、旋转矩阵元次数至多为 $B\ge1$ 的多项式，其 Haar 积分的最小公分母为

$$
H_B=\frac{\operatorname{lcm}(1,2,\ldots,B+1)}{2}.
$$

常数情形为 $H_0=1$。

旋转矩阵元可写成单位四元数坐标的整数系数二次多项式。球面积分消去含奇次幂的项。若 $m=\sum_{i=0}^3 a_i\le B$，余下的四元数矩为

$$
\int_{S^3}\prod_{i=0}^3 q_i^{2a_i}\,d\sigma(q)
=\frac{\prod_{i=0}^3(2a_i-1)!!}{2^m(m+1)!},
$$

其中 $\sigma$ 为归一化球面测度，$(-1)!!=1$。对奇素数幂 $q=p^r$，写 $r_i=a_i\bmod q$。将双阶乘改写为 $(2a_i)!/(2^{a_i}a_i!)$，Legendre 公式给出该 $q$ 对分母估值的贡献

$$
\left\lfloor\frac{1+\sum_i r_i}{q}\right\rfloor
-\#\{i:r_i\ge(q+1)/2\}.
$$

若有 $t$ 个余数达到阈值，则 $1+\sum_i r_i\le1+(4+t)(q-1)/2<(t+2)q$，故该贡献至多为一。若 $q>m+1$，原分母阶乘没有该项，因此贡献至多为零。于是奇素数 $p$ 的分母指数至多为 $\lfloor\log_p(B+1)\rfloor$。另一方面，$R_{33}$ 在 Haar 下均匀分布于 $[-1,1]$，故 $\int R_{33}^{2j}\,d\mu=1/(2j+1)$。令 $2j+1=p^r\le B+1$，即达到每个所需的奇素数幂。

对素数二，取 $\omega^2+\omega+1=0$，令 $W$ 的列为 $(1,\omega,\omega^2)^{\mathsf T}$、$(1,\omega^2,\omega)^{\mathsf T}$、$(1,1,1)^{\mathsf T}$。有 $W^{\mathsf T}W=3J$，其中 $J$ 交换前两个坐标，故 $W,W^{-1}$ 的矩阵元在 $\mathbb Z[\omega,1/3]$ 中。将 $W$ 除以 $\sqrt3$ 后，它与标准权基 $(e_1+i e_2)/\sqrt2,(e_1-i e_2)/\sqrt2,e_3$ 具有相同的复双线性 Gram 矩阵，由一个复正交变换相连。必要时将该变换整体换号，即可使行列式为一，且共轭作用相同。Haar 多项式积分的共轭不变性由实旋转群的 Zariski 稠密性延伸至该变换。因此可用标准权基计算 $W^{-1}RW$ 的矩，再以在二处整的系数换回原矩阵元。

在标准权基中，Euler 中间旋转的矩阵为

$$
\begin{pmatrix}
x&x-1&s\\
x-1&x&s\\
-s&-s&2x-1
\end{pmatrix},
\qquad x=(1+\cos\theta)/2,\qquad s=\sqrt{2x(1-x)}.
$$

两个外角的平均只保留行权重之和与列权重之和都为零的单项式。这些单项式中 $s$ 的次数必为偶数，因为行和列中非零权重的个数分别都是偶数。含有 $s$ 的保留项因此带因子 $2$。若没有 $s$，两道权重约束使 $x$ 与 $x-1$ 各自的次数为偶数，且 $2x-1\equiv1\pmod2$。故平均后得到次数至多为 $B$ 的整数多项式，其奇次项系数都是偶数。对均匀的 $x\in[0,1]$ 积分，每个偶分母至少约去一个因子 $2$。换回原矩阵元后，分母的二进指数至多为 $\max(0,\lfloor\log_2(B+1)\rfloor-1)$。

若 $r=\lfloor\log_2(B+1)\rfloor\ge2$，取 $k=2^r-1$、$a=(k-1)/2$。两个非零权重的对角元各取 $a$ 次，零权重的对角元取一次，其 Haar 矩为

$$
\int_0^1x^{2a}(2x-1)\,dx=\frac{k-1}{k(k+1)}.
$$

此矩的约分分母中 $2$ 的幂恰为 $2^{r-1}$。因它是原矩阵元单项式的矩以在二处整的系数作线性组合，至少有一个原单项式达到该指数。

若一个 $N$ 项等权表精确积分这些多项式，且节点的矩阵元属于固定数域 $K$ 的 $\mathcal O_K[1/D]$，则每个 Haar 矩乘 $N$ 都属于 $\mathcal O_K[1/D]\cap\mathbb Q=\mathbb Z[1/D]$，因为消去 $D$ 的幂后，有理代数整数必为整数。因此 $\prod_{p\nmid D}p^{v_p(H_B)}$ 整除 $N$。这里 $N$ 按重复次数计数。未圆滑的有理原生闭路取 $D=5$。

这个公分母约束等权表的长度。下面先构造同一钟时的正权求积，再用有理权重构造等权表。

## 同一原生钟时的有理求积 {#ou-native-haar-clock-cubature}

这里的前缀、闭路时钟和标架分布沿用[同钟原生前缀标定](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-native-prefix-calibration)。 [两步混合](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-native-holonomy-mixing)给出有理闭路对 $g,h$、平均算子 $P$、两步范数 $q$ 与覆盖指数 $\beta$。[有限标架检验](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-native-finite-common-frame)给出带限空间的矩条件。

`ARGUED` 当 $L\ge1$ 时，前缀覆盖足够密便可重选权重，使字长恰为 $n$ 的原生标架精确积分 $V_{2L}$。这里 $V_{2L}$ 是自旋至多 $2L$ 的实带限空间，维数为 $d=d_{2L}=\sum_{\ell=0}^{2L}(2\ell+1)^2$。先用带宽 $2L$ 的 Euler 角求积精确积分这个空间中的读数平方。记节点与正归一权重为 $X_i,p_i$。把每个节点换为距离至多 $r$ 的可达标架 $X_i'$。沿用导数的带权误差界，有

$$
\left(\sum_i p_i|G(X_i')-G(X_i)|^2\right)^{1/2}
\le\kappa\|G\|_2,\qquad
\kappa=e^{r\sqrt{(2L)(2L+1)}}-1 .
$$

对任一非零零均值读数 $G\in V_{2L}$，逐点取值的范数为 $\sqrt{d-1}$。事实上，零均值空间的正交归一基的平方和由平移不变性为常数，其 Haar 平均为 $d-1$。若所有 $G(X_i')\ge0$，则 $G(X_i')^2\le \sqrt{d-1}\|G\|_2G(X_i')$。另一方面，原节点的带权均方根恰为 $\|G\|_2$，原节点的加权均值为零。由移动误差界，

$$
\frac{(1-\kappa)^2}{\sqrt{d-1}}\|G\|_2
\le \sum_i p_iG(X_i')
\le\kappa\|G\|_2 .
$$

当 $\kappa\le1/(4\sqrt{d-1})$ 时，$\kappa\le1/4$ 且 $(1-\kappa)^2\ge9/16>1/4$，两界矛盾。对 $-G$ 使用同样的论证，便知每个非零零均值读数都在移动后的节点上取到正值和负值。

选取含常数 $1$ 的矩阵元单项式基，把每个可达标架映到其余基函数的取值向量。若 Haar 矩向量位于这些向量凸包的边界或外部，则可用经过该矩向量的超平面把所有节点置于一个闭半空间。该超平面的仿射函数对应一个非零零均值带限读数，与正负号结论矛盾。因此 Haar 矩向量位于凸包内部。Carathéodory 定理给出至多 $d$ 个节点，取其凸包仍包含 Haar 矩向量的最小子集，即得到仿射独立节点与严格为正的重心权重。以参考标架为坐标原点，若原生旋转矩阵元为有理数，则权重也可取有理数，因为 Haar 矩有理，且重心方程唯一可解。固定物理圆滑闭路的权重同理可取在其旋转矩阵元所在的实代数数域中。

可取的半径阈值为

$$
r_*=\frac{\log(1+1/(4\sqrt{d-1}))}{\sqrt{(2L)(2L+1)}}\asymp L^{-5/2}.
$$

因此，取深度 $n=(15/(2\beta))\log L+O(1)$，可使原生前缀达到所需覆盖。对零点选出的前缀，取 $\log T$ 至少为 $L^{(15/2)(1+\log 2/\beta)}$ 的充分大常数倍，也能达到上述半径。每个标架的三个后缀都使用该标架的同一前缀。对读数 $F\in V_L$，两个词对差的平方属于 $V_{2L}$，用重选的权重即可精确求其 Haar 均方根。

若只能用同钟有理闭路制备标架，也可在同一深度挑出精确求积所需的节点。设 $L\ge1$，记 $D=d_{2L}-1$、$E=d_{4L}-1$，并沿用两步混合的 $s_n=q^{\lfloor n/2\rfloor}$。取 $S$ 为全部 $n$ 步词的标架，或取 $S$ 为高度 $T$ 以内的零点词实际给出的标架。前者取 $\varepsilon=0$，后者用临界线定理 [@thm-ou-ch03-imported-rh] 导出的词分布总变差界 $\varepsilon=\varepsilon_{n,T}$。若
$$
\bigl(D+\sqrt{E(D-1)}\bigr)s_n+2D\varepsilon<1,
$$
则至多 $d_{2L}$ 个来自 $S$ 的标架配以正有理权重即可精确积分。同一深度保证被选的制备路径有共同终点和相同总钟。$L=0$ 时任一个可用标架即足够。

为检验 Haar 矩向量是否落在这些标架的凸包内部，取任一零均值、单位 $L^2$ 范数的实读数 $f\in V_{2L}$。在带限空间的零均值部分取一组正交归一基，其基函数平方和在左平移下不变，积分为 $D$。故 $|f|\le\sqrt D$。同理，$V_{4L}$ 的零均值部分的点值算子范数为 $\sqrt E$。写 $\nu_n$ 为公平 $n$ 步词的标架分布。对其中任一零均值函数 $H$，$\int H\,d\nu_n=(P^nH)(I)$，其中 $P$ 是前述公平右平均。于是谱隙给出 $\left|\int f\,d\nu_n\right|\le\sqrt D\,s_n$。同时 $f^2-1\in V_{4L}$ 的零均值部分，且 $\|f^2-1\|_2^2=\int f^4\,d\mu-1\le D-1$，故
$$
\int(f^2-\sqrt D\,f)\,d\nu_n\ge 1-\bigl(D+\sqrt{E(D-1)}\bigr)s_n.
$$
若 $f$ 在 $S$ 上处处非负，则 $f^2-\sqrt D\,f$ 在 $S$ 上至多为零，在整个群上至多为 $2D$。由于 $\nu_n(S^c)\le\varepsilon$，上式左端至多为 $2D\varepsilon$，与所给阈值矛盾。对 $-f$ 也如此，因而任一非零方向在 $S$ 中都有正、负两种读数。分离超平面定理给出所需的凸包内部性。沿用上面的有理矩方程，即可取得至多 $d_{2L}$ 个节点和正有理权重。全词情形只需增大 $n$。在固定的足够大深度下，RH 词频误差随 $T$ 增大而趋于零。

因 $D,E$ 随 $L$ 三次增长，取偶数深度 $n=(3/\beta)\log L+O(1)$ 并选足够大的加性常数，可使谱隙项至多为 $1/2$。随后控制 $\varepsilon<1/(4D)$ 即可。由上述零点词估计，$\log T$ 取 $L^{3(1+\log 2/\beta)}$ 的充分大常数倍即可达到该界。

计算深度界时，只需控制自旋 $1,\ldots,4L$ 上的两步算子。以 $\rho_\ell$ 表示自旋 $\ell$ 的矩阵表示，令 $A_\ell=((\rho_\ell(g)+\rho_\ell(h))/2)^2$。用单位四元数的二维复矩阵作用在 $2\ell$ 次对称幂上，单项式基的 Gram 矩阵为 $G_\ell=\operatorname{diag}_{0\le j\le2\ell}\binom{2\ell}{j}^{-1}$。矩阵元属于 $\mathbb Q(i)$，所以可用精确主子式检验 $q_*^2G_\ell-A_\ell^*G_\ell A_\ell$ 的正定性。一旦所有检验通过，条件中的 $s_n$ 就可取 $q_*^{\lfloor n/2\rfloor}$。

`CERT` 对[两步混合给出的有理闭路对](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-native-holonomy-mixing)取 $L=1$。按 $\ell=1,2,3,4$ 将上述 Hermite 矩阵实化，所得有理对称矩阵的阶数依次为 $6,10,14,18$。在上述单项式次序下逐次消元，所有主元均为正。有理闭路在四个自旋上均通过 $q_*=97/100$ 的检验。此时 $D=34$、$E=164$，深度 $n=354$ 给出 $(D+\sqrt{E(D-1)})(97/100)^{177}<1/2$。故在这个深度，全部词可供精确求积，在 RH 抽样情形中 $\varepsilon<1/136$ 已足够。

### 同一原生钟时的精确等权求积 {#ou-native-haar-equal-weight-clock-cubature}

`ARGUED` 对未圆滑的有理闭路对和固定的代数圆滑闭路对，令 $B=2L$，其中 $L\ge1$。已有正有理权求积在单一前缀深度 $n=O(\log(L+1))$ 精确积分 $V_B$。有理闭路在 $\mathbb Q$ 上直接构造。固定圆滑闭路的构造在八个实嵌入上同时取得正权解。对固定 $\mathbb Q(\sqrt{42})$ 的四元子群求平均，所得权重属于该二次子域。最后与剩余共轭作对称化卷积，得到有理权重。以下 $n$ 均指构造完成后的前缀深度。设 $K$ 为相应数域，取固定正整数 $D$，使两旋转矩阵乘 $D$ 后的矩阵元都是代数整数。

取包含常数 $1$ 的旋转矩阵元单项式基。在 $K$ 的固定整基中展开非常数单项式的取值，将矩条件写成有理线性方程，并保留全为一的归一化行。沿有理仿射依赖移动权重，每次去掉一个权重降至零的节点，直至支撑仿射独立。其节点数满足 $s\le 1+k(d_B-1)$，其中 $k=[K:\mathbb Q]$，而 $d_B=\dim V_B$。因此 $s=O(L^3)$。选出含归一化行的 $s$ 个独立行。对其中次数为 $b_i\ge1$ 的非常数行乘以 $D^{nb_i}$，得到整数矩阵 $A$。每个原生字在所有嵌入下都是旋转，故该行的整数坐标绝对值至多为 $C_K D^{nb_i}$，其中 $C_K$ 只取决于固定整基和嵌入矩阵。

次数至多 $j\ge1$ 的整数系数矩阵元多项式的 Haar 矩公分母为 $H_j=\operatorname{lcm}(1,\ldots,j+1)/2$。令 $H_B^{(D)}=\prod_{p\nmid D}p^{v_p(H_B)}$。有理 Haar 矩在整基中的坐标等于该有理数乘以 $1$ 的整数坐标。由于 $v_p(H_{b_i})\le\lfloor\log_p(b_i+1)\rfloor\le b_i$，对每个 $p\mid D$，当 $n\ge1$ 时，因子 $D^{nb_i}$ 已清去这一部分的分母。其余素数的分母整除 $H_B^{(D)}$，归一化行的右端为 $1$。由 Cramer 法则，取 $N=H_B^{(D)}|\det A|$，每个正权重乘 $N$ 都是正整数。按这些整数重复各节点，恰得 $N$ 项。Hadamard 不等式给出

$$
N\le H_B^{(D)}s^{s/2}C_K^{s-1}D^{n\sum_{i=1}^{s-1}b_i}.
$$

由此，两种闭路都能在同一钟时以 $\log N=O(L^4\log(L+1))$ 的等权表精确积分 $V_{2L}$。局部化的公分母 $H_{2L}^{(D)}$ 必须整除 $N$。对这两个指定模型，整值二项式给出更高的渐近下界，有理闭路为 $2L\log L-O(L)$，固定圆角闭路为 $\tfrac{1}{4} L\log L-O_{K,D}(L)$。这里数的是含重复项的前缀总数。[同一份前缀表的分母检验](appendix-a-rational-orthogonal-gates.md#ou-s3-native-padic-binomial)

等权表中的每条完整路线都可用零点纵坐标选出。设 $w$ 是表中长度为 $n$ 的前缀。在两对闭路各自的同钟构造中，$wgg,wgh,whg$ 共用此前缀，完整字长均为 $d=n+2$。对任一这样的二元词，$\log T\ge C2^{n+2}$ 即足以在高度 $T$ 内选到代表纵坐标。用整词总变差控制单词质量给出的充分门槛是 $\log T\ge C_0 4^{n+2}$。改进来自首个素数的二元选择，闭路的等时性仍由各自的几何构造给出。[单条门词的零点高度门槛](appendix-a-rational-orthogonal-gates.md#ou-s3-native-single-word-zero-height) · [圆角闭路的正有理权求积](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-rounded-positive-rational-cubature)

返回[原生门制备](appendix-a-rational-orthogonal-gates.md#ou-s3-native-haar-moment-denominators)。

返回 [G.7 的同钟求积概述](appendix-a-native-gate-calibration-and-clocks.md#ou-app-exact-native-prefix-cubature)。

## 坐标参照轴的精确两调用风险 {#ou-native-coordinate-reference-exact-risk}

`MODEL / ARGUED` 四面体与 Haar 的完整矩不同，但同一判别实验仍可有相同最优值。本节证明[原生坐标参照轴下的两调用风险](appendix-a-endpoint-axis-and-trace-noise.md#ou-body-native-coordinate-reference-risk)中的精确等式。固定 $u=-e_z$、单位轴 $v=(X,Y,Z)$、$\kappa=-Z$，以及 $w,a\ge0$、$w^2+a^2=1$。路线为 $U=wI+\mathrm ia\sigma_u$、$V=wI+\mathrm ia\sigma_v$；隐藏共同标架精确均匀于十二元四面体旋转群 $T$，独立于假设和入块记忆，且无标架相关旁信息。每个等先验假设下恰有一次参照和一次待测普通调用，顺序预选；允许任意辅助系统、量子记忆及与假设无关、保留全部结果的中间 CPTP 处理，不允许受控路线、逆路线或相干调用顺序。

下标 $H$ 表示同一模型中的归一化 Haar 标架。记最优输出半迹距为 $D_T^*$，风险为 $R_T^*=(1-D_T^*)/2$，并令 $p=1-(w^2+a^2\kappa)^2$。若

$$
\sqrt3\,a|XY|\le w(1-\kappa)=w(1+Z),
$$

则任一种预选顺序均有

$$
D_T^*=D_H^*=p,\qquad R_T^*=R_H^*=\frac{(w^2-a^2Z)^2}{2}.
$$

这也在 $wa=0$ 时成立。充分条件包含其等号边界，并对所有单位 $v$ 在 $0\le a\le1/2$ 成立。以下是有限维书面推导；路线与读出能力属于 `MODEL`，数学结论属于 `ARGUED`。

**Choi 差及其四维块。** 按 $(B_2,A_2,B_1,A_1)$ 排列两次调用的输出、输入腿。对矩阵 $M$ 采用未归一化向量 $\lvert M\rangle\!\rangle=\sum_{b,a}M_{ba}\lvert b,a\rangle$ 与 $J(M)=\lvert M\rangle\!\rangle\langle\!\langle M\rvert$。置 $\sigma_0=I$、$(\sigma_1,\sigma_2,\sigma_3)=(\sigma_x,\sigma_y,\sigma_z)$，用正交归一基

$$
\lvert ij\rangle=\frac{\lvert\sigma_i\rangle\!\rangle_{B_2A_2}\otimes
\lvert\sigma_j\rangle\!\rangle_{B_1A_1}}2,
\qquad 0\le i,j\le3.
$$

对单对 Choi 腿，缩写 $\lvert i\rangle=\lvert\sigma_i\rangle\!\rangle/\sqrt2$。先调用参照时，令 $r=Ru,t=Rv$、$U_r=wI+\mathrm ia\sigma_r$、$V_t=wI+\mathrm ia\sigma_t$。两个过程的 Choi 矩阵是 $J_0=\mathbb E_T[J(U_r)\otimes J(U_r)]$、$J_1=\mathbb E_T[J(V_t)\otimes J(U_r)]$。定义

$$
\begin{aligned}
\lambda&=\frac{4w^2a^2(1-\kappa)}3,&
\mu_x&=\frac{4a^4X^2}3,&\mu_y&=\frac{4a^4Y^2}3,\\
\mu&=\mu_x+\mu_y,&\nu&=\frac{4wa^3XY}3,&
p&=\frac{3\lambda}2+\frac{3\mu}4.
\end{aligned}
$$

最后一个等式用 $X^2+Y^2=1-\kappa^2$ 与 $w^2+a^2=1$，即 $p=2w^2a^2(1-\kappa)+a^4(1-\kappa^2)$。以下所有循环和均取 $(i,j,k)=(1,2,3),(2,3,1),(3,1,2)$。差 $\Delta J=J_1-J_0$ 的全部可能非零矩阵元为

$$
\begin{aligned}
(\Delta J)_{00,ii}&=(\Delta J)_{ii,00}=\lambda,\\
(\Delta J)_{i0,0i}&=(\Delta J)_{0i,i0}=-\lambda,\\
(\Delta J)_{ii,ii}&=-\mu,\\
(\Delta J)_{ji,ji}&=\mu_x,\qquad (\Delta J)_{ki,ki}=\mu_y,\\
(\Delta J)_{i0,jk}&=(\Delta J)_{i0,kj}=\mathrm i\nu,\\
(\Delta J)_{jk,i0}&=(\Delta J)_{kj,i0}=-\mathrm i\nu.
\end{aligned}
$$

这些条目可直接由源节的条件矩复算：$r=\epsilon e_i$ 各重 $1/6$；给定它，$t_i=\kappa\epsilon$，两横向均值为零，$t_j^2=X^2,t_k^2=Y^2,t_jt_k=-\epsilon XY$。把 $\lvert U_r\rangle\!\rangle=\sqrt2(w\lvert0\rangle+\mathrm ia\sum_i r_i\lvert i\rangle)$ 及 $V_t$ 的同式代入两个乘积 Choi 矩阵并平均，即得上列系数。矩阵分成 $\{00,11,22,33\}$ 与三个 $\{i0,0i,jk,kj\}$ 块，每块四维。

**两份半正定分解。** 先设 $\lambda>0$。定义向量和投影

$$
\begin{aligned}
\lvert d\rangle&=\sum_i\lvert ii\rangle,&
\lvert D_i\rangle&=\lvert jk\rangle+\lvert kj\rangle,&
\lvert q_i^\pm\rangle&=\lvert i0\rangle\pm\lvert0i\rangle,\\
P_d&=\sum_i\lvert ii\rangle\langle ii\rvert-\frac{\lvert d\rangle\langle d\rvert}3,&
P_s&=\frac12\sum_i\lvert D_i\rangle\langle D_i\rvert,&
h&=\frac{2\nu^2}{\lambda}.
\end{aligned}
$$

$Z_0$ 为对角矩阵，其全部可能非零条目为

$$
\begin{aligned}
(Z_0)_{00,00}&=3\lambda,&(Z_0)_{ii,ii}&=\lambda+\mu,\\
(Z_0)_{i0,i0}&=(Z_0)_{0i,0i}=\lambda,\\
(Z_0)_{ji,ji}&=\mu_x,&(Z_0)_{ki,ki}&=\mu_y.
\end{aligned}
$$

置

$$
\begin{aligned}
Z_c&=-\mathrm i\nu\sum_i\lvert0i\rangle\langle D_i\rvert
+\mathrm i\nu\sum_i\lvert D_i\rangle\langle0i\rvert,\\
Z_{\mathrm{dual}}&=Z_0-\lambda P_d+hP_s+Z_c.
\end{aligned}
$$

这里物理坐标 $Z=v_z$ 是实数；$Z_0,Z_c,Z_{\mathrm{dual}}$ 均为证书算子。以 $\lvert x\rangle\langle x\rvert$ 表示未必归一化向量的外积，直接展开得到

$$
\begin{aligned}
Z_{\mathrm{dual}}-\Delta J
={}&\frac\lambda3(3\lvert00\rangle-\lvert d\rangle)(3\langle00\rvert-\langle d\rvert)
+2\mu\sum_i\lvert ii\rangle\langle ii\rvert\\
&+\lambda\sum_i\left(\lvert q_i^+\rangle+\frac{\mathrm i\nu}{\lambda}\lvert D_i\rangle\right)
\left(\langle q_i^+\rvert-\frac{\mathrm i\nu}{\lambda}\langle D_i\rvert\right),\\
Z_{\mathrm{dual}}+\Delta J
={}&\frac\lambda3(3\lvert00\rangle+\lvert d\rangle)(3\langle00\rvert+\langle d\rvert)\\
&+2\sum_{\mathrm{cyc}}\left(\mu_x\lvert ji\rangle\langle ji\rvert+\mu_y\lvert ki\rangle\langle ki\rvert\right)\\
&+\lambda\sum_i\left(\lvert q_i^-\rangle-\frac{\mathrm i\nu}{\lambda}\lvert D_i\rangle\right)
\left(\langle q_i^-\rvert+\frac{\mathrm i\nu}{\lambda}\langle D_i\rvert\right).
\end{aligned}
$$

所有外积的系数非负，故 $Z_{\mathrm{dual}}\ge\pm\Delta J$；这一步尚不需要小角条件。

**部分迹的逐组核对。** 在两个输入腿施加 Pauli-$y$ 变基，令 $\mathsf Y=I_{B_2}\otimes(\sigma_y)_{A_2}\otimes I_{B_1}\otimes(\sigma_y)_{A_1}$，并用波浪号表示由 $\mathsf Y$ 共轭后的矩阵。在剩余次序 $(A_2,B_1,A_1)$ 上定义

$$
\begin{aligned}
A&=\sum_i\sigma_i\otimes\sigma_i\otimes I,\\
B&=\sum_i\sigma_i\otimes I\otimes\sigma_i,\\
D&=\sum_i I\otimes\sigma_i\otimes\sigma_i.
\end{aligned}
$$

由 $\sigma_y\sigma_i^{\mathsf T}\sigma_y=-\sigma_i$（$i=1,2,3$），以及

$$
\operatorname{Tr}_{B}\!\left(\frac{\lvert\sigma_i\rangle\!\rangle
\langle\!\langle\sigma_j\rvert}{2}\right)
=\frac{(\sigma_j\sigma_i)^{\mathsf T}}2,
$$

可逐项乘 Pauli 矩阵来检查下表。每行列出对 $\operatorname{Tr}_{B_2}\widetilde Z_{\mathrm{dual}}$ 的系数贡献，恒等算子 $I$ 为八维。

| 证书部分 | $I$ | $A$ | $B$ | $D$ |
| --- | ---: | ---: | ---: | ---: |
| $Z_0$ | $p$ | $0$ | $0$ | $\mu/4-\lambda/2$ |
| $-\lambda P_d$ | $-\lambda/4$ | $-\lambda/12$ | $-\lambda/12$ | $-\lambda/12$ |
| $hP_s$ | $3h/8$ | $h/8$ | $h/8$ | $h/8$ |
| $Z_c$ | $0$ | $0$ | $0$ | $0$ |

先在每个外积的第一对 Choi 腿用上式取迹，再在两个输入腿用 Pauli-$y$ 变基，即可得到每行。交换两对 Choi 腿的酉记为 $S$；先调用待测时用 $S\Delta J S^\dagger$ 与 $SZ_{\mathrm{dual}}S^\dagger$。对交换后的四个部分逐组作同一运算，得到完全相同的表。因此两种顺序的部分迹都精确为

$$
\begin{aligned}
N&=pI+\left(\frac\mu4-\frac\lambda2\right)D+e(3I+A+B+D),\\
e&=-\frac\lambda{12}+\frac{\nu^2}{4\lambda}.
\end{aligned}
$$

算子 $3I+A+B+D$ 为正。具体地，Pauli 乘法给出 $A^2=3I-2A$，$B,D$ 同理，且 $AB+BA=2D$、$AD+DA=2B$、$BD+DB=2A$。故 $H=A+B+D$ 满足 $H^2=9I$，于是 $P=(3I+H)/6$ 自伴且 $P^2=P$。它就是三个自旋 $1/2$ 的总自旋 $3/2$ 全对称投影：$\mathbf S_{\mathrm{tot}}^2=9I/4+H/2$ 在其像上为 $15/4$，在正交补上为 $3/4$。特别地，$3I+H=6P\ge0$。

**由物理策略推导归一化与上界。** 将初态纯化为 $\psi_{a_1,m}$，并保留中间 Stinespring 等距映射 $V_{a_2,n;b_1,m}$ 的全部输出；$m$ 是第一次调用前的记忆，$n$ 包含中间环境与所有记录。定义从十六维 Choi 空间到最终联合输出的线性映射

$$
L\lvert b_2,a_2,b_1,a_1\rangle
=\lvert b_2\rangle\otimes\sum_{m,n}
V_{a_2,n;b_1,m}\psi_{a_1,m}\lvert n\rangle.
$$

对任意乘积 Choi 向量 $\lvert U_2\rangle\!\rangle\otimes\lvert U_1\rangle\!\rangle$，$L$ 的像恰是顺次施加 $U_1,V,U_2$ 的联合纯态。因此平均后的假设差为 $L\Delta J L^\dagger$。令 $W=L^\dagger L$，由 $b_2$ 输出的正交性与 $V$ 的等距性，

$$
\begin{aligned}
W&=I_{B_2}\otimes\Xi,\qquad \Xi\ge0,\\
\operatorname{Tr}_{A_2}\Xi&=I_{B_1}\otimes\rho_{A_1}^{\mathsf T},
\qquad \operatorname{Tr}\rho_{A_1}=1.
\end{aligned}
$$

这里 $\rho_{a,a'}=\sum_m\psi_{a,m}\overline{\psi_{a',m}}$。例如对 $\Xi$ 的矩阵元求 $A_2$ 迹时，恒等式 $\sum_{a_2,n}\overline{V_{a_2,n;b_1,m}}V_{a_2,n;b'_1,m'}=\delta_{b_1b'_1}\delta_{mm'}$ 正给出上述转置。Pauli-$y$ 输入变基将 $L$ 换成 $L\mathsf Y^\dagger$，不改变输出；它将约束右端的密度矩阵共轭为 $\sigma_y\rho^{\mathsf T}\sigma_y$，仍保留同一归一化形式。以下用变基后的 $L,W,\Xi$。于是

$$
\operatorname{Tr}\Xi=2,\qquad
\operatorname{Tr}(\Xi D)=0.
$$

第二式只需将 $A_2$ 取迹，再用每个 $\sigma_i$ 的迹为零。若 $\nu^2\le\lambda^2/3$，则 $e\le0$，由 $\Xi\ge0$ 和 $3I+A+B+D\ge0$ 得

$$
\operatorname{Tr}(W\widetilde Z_{\mathrm{dual}})
=\operatorname{Tr}(\Xi N)\le2p.
$$

半正定分解又给出 $L\widetilde Z_{\mathrm{dual}}L^\dagger\ge\pm L\widetilde{\Delta J}L^\dagger$。一般地，若 $K\ge\pm H$ 且 $H$ 自伴，则在 $H$ 的正、负谱投影上分别取迹，得到 $\|H\|_1\le\operatorname{Tr}K$；$K\ge0$ 保证剩余零空间不减小右端。因此

$$
\frac12\|L\widetilde{\Delta J}L^\dagger\|_1
\le\frac12\operatorname{Tr}(W\widetilde Z_{\mathrm{dual}})\le p.
$$

丢弃中间环境或记忆只会收缩迹距。任意中间仪器及反馈可先保留记录再作这样的纯化，故此界覆盖全部允许策略；交换两对 Choi 腿并用同一部分迹表，便覆盖另一顺序。

**达到、边界与源分支。** [普通两调用的单态比较](appendix-a-endpoint-axis-and-trace-noise.md#ou-body-shared-frame-ordinary-pair)在每个标架下均有 $\langle\Psi^-\rvert(U_r\otimes V_t)\lvert\Psi^-\rangle=w^2+a^2\kappa$。两调用均为 $U_r$ 时非单态概率为零，待测为 $V_t$ 时为 $p$。这个二元测量已给出半迹距至少 $p$，并能按任一种顺序执行；结合上界即得原生精确值；Haar 值由所引普通两调用证明给出。

在 $\lambda>0$ 时，$\nu/\lambda=aXY/[w(1-\kappa)]$，约去正因子可见 $\nu^2\le\lambda^2/3$ 恰等价于开头的充分条件，等号时 $e=0$，证明仍成立。若 $\lambda=0$，则 $a=0$、$w=0$ 或 $\kappa=1$；最后一种情形有 $X=Y=0$。源节不带对偶条件的区间 $p\le D_T^*\le p+2wa^3|XY|$ 在这些情形直接给出等式，不使用含 $1/\lambda$ 的证书。又因

$$
2|XY|\le X^2+Y^2=1-\kappa^2,
\qquad 1+\kappa\le2,
$$

当 $\sqrt3\,a\le w$，即 $a\le1/2$ 时，有 $\sqrt3\,a|XY|\le w(1-\kappa)$；$\kappa=1$ 已直接处理。此范围允许横向三次项非零。一般更大角度下，该条件是充分条件，未给出条件之外最优值的完整分类。

对[经典 RH 与 Cayley 标定的实际同报腰部分支](appendix-a-waist-equal-time-designs.md#ou-body-waist-double-null-relative)，采用[固定源安装的轴计算](appendix-a-endpoint-axis-and-trace-noise.md#ou-body-native-equivalent-marginals)：$u=-e_z$ 精确成立，$g=\gamma^{-2}$、$a=(\sqrt2/384)g^2+O(g^3)$、$X/g\to-\sqrt2/24$、$Y\to1$、$Z=O(g)$。所以所有充分大的源零点高度均有 $a\le1/2$，从而

$$
R_T^*(\gamma)=R_H^*(\gamma)
=\frac12-\frac{\gamma^{-8}}{73728}+O(\gamma^{-10}).
$$

首项由 $p=2a^2(1-\kappa)+O(a^4)$ 与 $\kappa=O(g)$ 得到。源节的 $O(\gamma^{-14})$ 风险区间不依赖对偶条件，仍可使用；在此充分大高度范围内，它被精确零风险差取代。现有渐近余项没有给出显式数值高度阈值；经典 RH 冻结输入和路线的物理标定保持其各自证据身份。

## 相干卦门程序与带符号的输入

<a id="mirror-hexagram-coherent-path-sum"></a>

**若把[六十四卦门的标号](appendix-a-complementary-calibration-design.md#mirror-pole-marking-hexagram-hours)保持相干，到末端再擦除，一拍和两拍会给出怎样的端点？** `MODEL` 用十二个赫维茨旋子射影类作正交程序基底，组成四面体群 $A_4$。从单位类出发。每一拍令新控制寄存器在左、右卦的六十四个标号上等幅叠加，受控施行 $q\mapsto lqr^{-1}$，随后将该寄存器投影回初始等幅态。只在每次投影都成功的子样本上读取程序。单拍未归一化算子为 $K=(1/64)\sum_{l,r}U_{l,r}$。

`ARGUED` 设 $H$ 为 $A_4$ 的四元克莱因子群。八枚卦旋子的射影类均匀填充 $A_4/H$ 的两个非单位陪集。对 $m\ge1$，设 $t=4^{-m}$。三陪集的振幅之和分别为 $\pi_0=(1+2t)/3$、$\pi_1=\pi_2=(1-t)/3$。这是因为振幅按有序门词直接求和，每拍的商群增量在两个非平凡特征标上的均值都是 $1/4$，且每个陪集内四个程序标签等权。每个实际标签的振幅是 $\pi_j/4$。故全部控制擦除成功的概率为
$$
S_m=\frac14\sum_j\pi_j^2=\frac{1+2\cdot16^{-m}}{12}.
$$
在成功的子样本上，三条霍普夫坐标轴线的概率是 $\pi_j^2/\sum_k\pi_k^2$。一拍时 $S_1=3/32$，三线概率为 $(2/3,1/6,1/6)$；两拍时 $S_2=43/512$，三线概率为 $(18/43,25/86,25/86)$。若直接舍去门标号而不作相干投影，则各拍的标号组合按概率混合，线概率为 $\pi_j$。此处的有限路径和由明确的门权和控制读出定义。

<a id="mirror-hexagram-one-two-same-program-ray"></a>

**在[六十四门的有限路径和](#mirror-hexagram-coherent-path-sum)中，能否让一次更新与两次更新给出完全相同的程序射线？** `MODEL` 在受控门标号上施加一个已标定相位。若左、右卦在 $A_4/H$ 中相同，施加负号；若不同，施加正号。每次仍从均匀标号制备并投影回该态。从单位程序出发，一拍的三陪集带符号振幅之和为 $(-1/2,1/4,1/4)$。

`ARGUED` 这一卷积核的常量本征值是零，两个非平凡特征标上的本征值都是 $-3/4$。所以 $m\ge1$ 时，三陪集的振幅之和构成向量
$$
\frac{(-3/4)^m}{3}(2,-1,-1).
$$
每个陪集内的四个程序标签再均分该振幅。每一拍都选中均匀控制读出的概率为 $S_m=(9/16)^m/6$。在这组成功记录中，整个归一化程序仅随拍数改变一个总符号，三条线的概率恒为 $(2/3,1/6,1/6)$。于是只读成功子样本中的程序时，一拍与两拍完全等价；登记全部试次的成功旗标时，则能读到 $S_2/S_1=9/16$。若再相干比较两种拍数，并对齐各自的参考支路、计时和其他相位，还能测出额外一拍引入的相对负号。

<a id="mirror-hexagram-signed-lift-parity"></a>

**若把旋子 $q$ 与 $-q$ 存入两个可相干比较的标签，[一拍与两拍的重合](#mirror-hexagram-one-two-same-program-ray)还留下什么？** `MODEL` 取二十四个赫维茨单位旋子为正交程序基底，从 $|+1\rangle$ 出发。每拍仍用六十四个双侧门，商群增量零给负号，其余给正号，各控制投影回均匀态。可读出中心翻转 $J|q\rangle=|-q\rangle$ 的奇偶性。

`ARGUED` 读者可直接用四元数乘法复算。记八枚卦为 $T$，门号的符号为 $\epsilon_{lr}$。一拍对任意振幅表的作用是 $(Kf)(q)=\sum_{l,r\in T}\epsilon_{lr} f(l^{-1}qr)/64$。令 $f=K|+1\rangle$，将它分成 $e=(f+Jf)/2$ 与 $o=(f-Jf)/2$。依 $\operatorname{Re}q=-1,-1/2,0,1/2,1$ 的顺序，每个标签的 $64e$ 读作 $(-4,2,-4,2,-4)$，$64o$ 读作 $(4,-1,0,1,-4)$。再对这两行代入同一求和式，得 $Ke=-3e/4$、$Ko=-3o/16$。故第 $m\ge1$ 拍的成功率与成功后测到奇分量的概率分别为
$$
S_m=\frac{(9/16)^m}{12}(1+4\,16^{-m}),\qquad
P_m(J=-1\mid\text{成功})=\frac{4\,16^{-m}}{1+4\,16^{-m}}.
$$
奇分量读数从一拍的 $1/5$ 降到两拍的 $1/65$。初态若改为 $(|+1\rangle+|-1\rangle)/\sqrt2$，程序全程在偶子空间，复现原有十二标签程序。一开始保留哪种符号信息，因而足以改变可观测的拍数差异。

<a id="mirror-hexagram-input-odd-weight-optimum"></a>

**怎样制备起点的两个符号，使[一拍与两拍](#mirror-hexagram-signed-lift-parity)最容易分辨？** `MODEL` 用商群零增量给负号的设置。将起点的两个标签制备成偶态 $(|+1\rangle+|-1\rangle)/\sqrt2$ 与奇态 $(|+1\rangle-|-1\rangle)/\sqrt2$ 的相干叠加，偶态概率为 $E$。两种拍数共用制备相位，仅在各自成功的程序上比较读数。

`ARGUED` 一拍滤波在偶、奇两部分保留的非零本征值分别是 $-3/4,-3/16$。由[两行有理振幅](#mirror-hexagram-signed-lift-parity)，两种纯宇称输入投到各自非零本征空间的概率为 $1/6,2/3$。置 $\rho=4(1-E)/E$。走 $m$ 拍成功后，奇态与偶态的概率比为 $\rho/16^m$。两部分内的射线固定，故一拍与两拍的纯态迹距离为
$$
D=\frac{12\sqrt{\rho}}{\sqrt{(\rho+16)(\rho+256)}}.
$$
对 $D^2$ 求导可得最大值在 $\rho=64$，即 $E=1/17$。这时两种拍数成功后的奇态概率分别为 $4/5$ 与 $1/5$。只测宇称便达到最大的区分度 $D=3/5$。若只制备一个宇称，两种拍数各自成功后的射线重合。比较的是成功样本中的分辨能力，所需试次数仍随擦除成功率改变。

<a id="mirror-hexagram-one-two-rh-swap-prime"></a>

**在[一拍与两拍程序射线重合](#mirror-hexagram-one-two-same-program-ray)的设置上，若零点钟给负号引入相位差，怎样读出偏离？** `MODEL` 两个各自从单位标签出发的程序，一边走一拍，另一边走两拍。每拍对商群增量零施加 $-e^{i\delta}$，另两个增量取正号。两边的控制寄存器独立制备，整对试次共享同一个 $\delta$。所有控制擦除都成功后，测两程序的交换算子。记 $Q$ 为每对尝试中同时擦除成功并读到反对称结果的概率。

`ARGUED` 三个傅里叶系数依次为 $x=(1-e^{i\delta})/2$ 和重复两次的 $y=-(1+2e^{i\delta})/4$。令 $a=|x|^2=\sin^2(\delta/2)$、$b=|y|^2=(9-8a)/16$。每个陪集的四个标签等振幅，将逆傅里叶变换及这四个标签的归一化计入后，一拍和两拍的成功率为 $(a+2b)/12$ 与 $(a^2+2b^2)/12$。两路未归一化态的格拉姆行列式等于 $2ab|x-y|^2/12^2$。反对称投影取其一半；由 $x-y=3/4$ 得
$$
Q(\delta)=\frac{ab}{256}=\frac{3-\cos\delta-2\cos(2\delta)}{8192}.
$$
精确负号对应 $\delta=0$，此时成功程序给出零反对称事件。按书中[经典 RH 零点钟与显式公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)的归一泊松权抽取一个带符号纵坐标 $\gamma$，令 $\delta=g\gamma$。全部试次的平均读数为 $[3-F_\eta(g)-2F_\eta(2g)]/8192$。首个正素数折点在 $g=(\log2)/2$，只有倍频项在此遇到素数二；读数右导数减左导数为 $-\eta\log2/(2048Z\sqrt2)$。这一折点属于全谱曲线；有限张零点表给出光滑的余弦和。

<a id="mirror-hexagram-all-equal-one-two-phase-masks"></a>

**给[六十四门的均匀控制](#mirror-hexagram-one-two-same-program-ray)加相位，哪些设置能让走一拍和两拍的程序态相同？** `MODEL` 从单位标签出发，仍只读所有控制擦除都成功的程序。相位只依赖门在三元循环商群中产生的增量 $r=0,1,2$，每一拍使用同一设置。令 $a_r$ 为三个增量的复振幅，其模按顺序为 $1/2,1/4,1/4$。这里比较十二个射影程序标签上的整条射线。

`ARGUED` 令 $\omega=e^{2\pi i/3}$，定义 $\lambda_k=\sum_{r=0}^2 a_r\omega^{-kr}$。各陪集内部均匀，因此一拍和两拍的射线相同，当且仅当有同一个非零 $c$ 使每个 $\lambda_k^2=c\lambda_k$。每个非零频率系数于是都等于 $c$。若只有一个系数非零，傅里叶反演给出三个等模振幅；若三个都非零，反演给出 $a_1=a_2=0$。两种情形都与门权矛盾。故恰有一个系数消失。记其下标为 $j$，反演即得
$$
a_0=2c/3,\qquad a_r=-c\omega^{jr}/3\quad(r=1,2),\qquad |c|=3/4.
$$
反过来，每个 $j=0,1,2$ 都给出所需的射线。除去共同相位，恰有这三种设置。在每种设置下，追加一拍都把成功分支的振幅乘以 $c$，所以两拍与一拍的成功概率之比都是 $9/16$。若逐次保留成败记录，便能分辨拍数。

<a id="mirror-hexagram-signed-phase-fidelity-bound"></a>

**在[二十四标签程序](#mirror-hexagram-signed-lift-parity)里，能否重新调整三类门相位，把一拍与两拍的差异消掉？** `MODEL` 初态取 $|+1\rangle$，门相位可以任取，但只依赖三元商群增量，且各拍使用相同设置。令 $F_{\rm s},F_{\rm p}$ 分别是双方都成功时，带符号程序与十二标签射影程序各自的一拍、两拍纯态保真度，取归一化内积的模平方。

`ARGUED` 八枚卦分属两个四元素共轭类。其类平均在商群特征标 $\chi_j$ 上分别为 $\omega^{\pm j}$，在自然二维旋子表示及其扭曲 $\rho\otimes\chi_j$ 上分别为 $\omega^{\pm j}/2$。因每枚卦的实部为 $1/2$，二维迹为一；在三维旋转表示中的迹为零。这三个一维、三个二维、一个三维表示给出二元四面体群的全部不可约表示，其维数平方和为二十四。每步含左类平均与右逆类平均各一个，因此若一维步长系数为 $\lambda_j$，对应的二维系数恰为 $\lambda_j/4$，三维系数为零。

从单位标签出发，每个表示对范数的权重为维数平方除以群阶。故相对于射影程序，第 $m$ 拍未归一化的范数平方多出因子 $(1+4/16^m)/2$；一拍与两拍的未归一化内积多出因子 $(1+4/64)/2$。两态归一化后，
$$
F_{\rm s}=\frac{289}{325}\,F_{\rm p}\ \le\ \frac{289}{325}.
$$
[三种射影相位设置](#mirror-hexagram-all-equal-one-two-phase-masks)各自达到上界。即便采用最优设置，保留旋子符号的两个纯态之间仍有 $6/\sqrt{325}$ 的迹距离。这是在规定的门权、初态和成功读出下，对所有三类相位的锐界。

## 用端点矩检验旋子平均

<a id="mirror-hexagram-discrete-haar-endpoint-test"></a>

**重复[六十四门的路径求和](#mirror-hexagram-coherent-path-sum)，怎样检验端点能否替代连续旋子平均？** `MODEL` 从 $+1$ 出发，写单位四元数 $q=(q_0,q_1,q_2,q_3)$。指定连续对照为圆球 $S^3$ 上归一化的 Haar 测度。每次先读程序端点的标签，再计算同一个函数
$$
A(q)=q_2^2(q_0^2-q_1^2)^2.
$$
双侧门对赫维茨单位群封闭。它的二十四个点是八个带符号的坐标轴端点和十六个各坐标为 $\pm1/2$ 的点。前一类要么 $q_2=0$，要么 $q_0=q_1=0$；后一类有 $q_0^2=q_1^2$。所以每个端点的读数都是零，无论走几拍、怎样加权或如何在门标号上后选择。读数在 $q\mapsto-q$ 下不变，射影标签也能完成这个实验。

`ARGUED` 对圆球均匀测度，不同坐标的矩满足 $\mathbb E(q_0^4q_2^2)=3/192$ 与 $\mathbb E(q_0^2q_1^2q_2^2)=1/192$，展开得 $\mathbb E A=1/48$。六次是一个端点多项式能在全部二十四个赫维茨端点上消失、而连续平均非零的最低次数。这里给全部二十四个赫维茨端点各赋概率 $1/24$。该测度在坐标变号下对称，任一含奇数次坐标的单项式平均都为零；二次与四次只须核对 $\mathbb E q_i^2=1/4$、$\mathbb E q_i^4=1/8$、$\mathbb E q_i^2q_j^2=1/24$（$i\ne j$），都与圆球相同。这项比较给出了所指定连续端点测度的可检验差别。整条路径的积分还需指定路径权重与读出。

<a id="mirror-hexagram-two-rotor-cuts-seventh-moments"></a>

**把同一组端点从两个方位读取，能把[连续平均的六次偏差](#mirror-hexagram-discrete-haar-endpoint-test)消掉吗？** `MODEL` 在二十四个赫维茨端点 $G$ 上均匀制备 $q$。增加一个已标定的参考旋转 $h=(1+i)/\sqrt2$。以各半概率读取 $q$ 或 $hq$，并在同一坐标系中求平均。这里的等权制备和额外参考旋转均为实验设置。左乘 $h$ 将 $G$ 变为二十四个恰有两个非零坐标、且各为 $\pm1/\sqrt2$ 的点。

`ARGUED` 两组分别对坐标置换与变号对称，且二、四次矩都与圆球相同。对不同下标 $i,j,k$，六次矩可逐点求和：

| 端点读数 | $G$ | $hG$ | 各半平均 | 圆球 Haar 平均 |
| --- | ---: | ---: | ---: | ---: |
| $q_i^6$ | $3/32$ | $1/16$ | $5/64$ | $5/64$ |
| $q_i^4q_j^2$ | $1/96$ | $1/48$ | $1/64$ | $1/64$ |
| $q_i^2q_j^2q_k^2$ | $1/96$ | $0$ | $1/192$ | $1/192$ |

故到七次为止，每个多项式端点平均都精确复现；第一行还说明，要得到圆球的六次矩，两种设置的权重必须各半。八次读数 $q_i^8$ 在合并样本中为 $15/256$，圆球则给出 $7/128$，仍相差 $1/256$。两个全等集合的观测方位足以消去一个确定阶数的偏差，下一阶可以用同一坐标直接检出。

## 均匀门端点的制备与切面误差

<a id="mirror-hexagram-uniform-two-step-source"></a>

**[比较两个方位的端点平均](#mirror-hexagram-two-rotor-cuts-seventh-moments)需要均匀制备旋子，实际要走几次六十四门？** `MODEL` 从 $+1$ 出发，每一拍独立、等概率抽取一对左右卦，按 $q\mapsto lqr^{-1}$ 更新，并记录有序门地址。允许按整段地址记录接受或舍弃一次尝试。目标是让接受样本均匀覆盖所有二十四个带符号的端点。

`ARGUED` 令 $N_0(+1)=1$，其余为零，逐拍计数 $N_{m+1}(q)=\sum_{l,r} N_m(l^{-1}qr)$。同一行各数都是**每个端点**的门词数。

| $\operatorname{Re}q$ | $-1$ | $-1/2$ | $0$ | $1/2$ | $1$ |
| --- | ---: | ---: | ---: | ---: | ---: |
| 端点个数 | 1 | 8 | 6 | 8 | 1 |
| 一拍 $N_1(q)$ | 0 | 1 | 4 | 3 | 8 |
| 两拍 $N_2(q)$ | 144 | 140 | 192 | 180 | 240 |

一拍不能达到 $-1$。两拍共有 $4096$ 个等概率门词，各端点至少有 $140$ 个。按事先约定的地址顺序为每个端点保留最先的 $140$ 个门词，接受率为 $24\cdot140/4096=105/128$；独立重试即可得到均匀样本。任一只筛选门词、保持输出端点的两拍方案，要使各端点的接受质量相同，每个端点至多接受 $140$ 个等权门词的质量，故该接受率最优。若观测只记射影标签，一拍已足够：把 $q,-q$ 的计数相加，每个标签至少有四个地址，保留各四个，接受率为 $3/4$。

<a id="mirror-hexagram-rational-cut-signed-error"></a>

**若只能用有理单位旋子逼近[第二个观测方位](#mirror-hexagram-two-rotor-cuts-seventh-moments)，同一偏角在测量中有多大？** `MODEL` 两个设置仍各占一半，但第二个左旋子换成 $h=(c,s,0,0)$，其中 $c=\cos\theta,\ s=\sin\theta$。记读出的前两个坐标为 $x,y$。以圆球平均为参考，测轴向偏差 $B=\mathbb E x^6-5/64$ 和有方向的混合矩 $M=\mathbb E(x^5y)$。两个读数在旋子总变号时都不变。

`ARGUED` 在转过的那一半，前两坐标变为 $cx-sy,sx+cy$。用原端点的矩 $\mathbb E x^6=3/32$、$\mathbb E(x^4y^2)=1/96$ 展开，得 $B=(c^2-s^2)^2/64$。对 $\theta$ 求导，因第一组的混合矩为零，有 $B'=-6M$，所以
$$
M=\frac{cs(c^2-s^2)}{48},\qquad 144M^2=B(1-64B).
$$
设实际方位为 $\theta=\pi/4+\epsilon$。轴向偏差从 $\epsilon^2/16$ 起步，混合矩却从 $-\epsilon/48$ 起步，微小偏转的方向可以直接由后者读出。取有理 $r\in[0,1]$，以 $c=(1-r^2)/(1+r^2)$、$s=2r/(1+r^2)$ 代入，两项均能精确用分数核算。令 $r$ 逼近 $\sqrt2-1$ 可使偏差任意小。指数二与指数一来自同一批端点的不同读法；几何校准的有理射影方向 $[1:1:0:0]$ 则本来就能精确写下。

<a id="mirror-hexagram-rotor-readout-paired-zero-corners"></a>

**若切面的微小转动来自零点钟，怎样从[轴向偏差与混合矩](#mirror-hexagram-rational-cut-signed-error)读出参考方位？** `MODEL` 依[显式公式中的泊松权](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)抽取同一带符号零点纵坐标 $\gamma$。将第二个读出方位设为 $\theta=\pi/4+e+g\gamma$，其中 $e$ 为固定偏角，$g$ 为增益。对给定 $\gamma$，仍按各半概率读取均匀端点或其左转像。以 $\overline B,\overline M$ 表示连同零点一起平均的两项读数。

`ARGUED` 由 $B=\cos^2(2\theta)/64$、$M=\sin(4\theta)/192$ 以及正负零点配对，有
$$
1-128\overline B-i\,192\overline M=e^{4ie}F_\eta(4g).
$$
在 $g=0$，两个实读数合起来能把固定偏角定到模 $\pi/2$。取已对准的 $e=0$，平均混合矩在所有增益上都为零。要读它的波动，可在同一个 $\gamma$ 下独立制备两个端点、各自独立选择读取方位，将两次实测的 $x^5y$ 相乘。条件独立使平均乘积等于 $\mathbb E_\gamma[M(\gamma)^2]$，于是
$$
\overline B=\frac{1-F_\eta(4g)}{128},\qquad
\mathbb E_\gamma[M(\gamma)^2]=\frac{1-F_\eta(8g)}{73728}.
$$
全谱显式公式把两项读数的首个正素数折点分别放在 $(\log2)/4$ 与 $(\log2)/8$。如果让两次制备各抽独立的零点，乘积的期望只有 $\overline M^2=0$。能否读到第二个折点，因而取决于两次观测是否共享同一只钟。

<a id="mirror-hexagram-heat-endpoint-positive-time"></a>

**从相同的单位旋子出发，要等多久才能分辨[有限门路径和](#mirror-hexagram-discrete-haar-endpoint-test)与连续扩散？** `MODEL` 连续实验取单位 $S^3$ 上从 $q=(1,0,0,0)$ 出发的布朗路径，生成元为 $\Delta_{S^3}/2$，在给定热时间 $t$ 读取自由终点。这给出了一个有明确定义的欧氏时间路径测度。离散实验也在终点读取 $A(q)=q_2^2(q_0^2-q_1^2)^2$，每条容许门路径都给出零。

`ARGUED` 记 $L$ 为四维环境空间的欧氏拉普拉斯算子。对 $d$ 次齐次多项式 $P$，在单位球面上有 $\Delta_{S^3}P=LP-d(d+2)P$。直接微分得到 $LA=2(q_0^2-q_1^2)^2+8q_2^2(q_0^2+q_1^2)$、$L^2A=32(q_0^2+q_1^2+q_2^2)$、$L^3A=192$。写 $b_j(t)=\mathbb E[(L^j A)(q_t)]$。初值为 $(0,2,32,192)$。按次数从零升到六解热方程，得到 $b_1=1+\tfrac12e^{-4t}+\tfrac12e^{-12t}$，以及
$$
b_0(t)=\frac1{48}+\frac{e^{-4t}}{80}+\frac{e^{-12t}}{48}-\frac{13e^{-24t}}{240}.
$$
因 $b_0'+24b_0=b_1/2>0$ 且 $b_0(0)=0$，积分因子给出每个 $t>0$ 都有 $b_0(t)>0$。它从斜率一开始上升，长期趋于均匀端点的 $1/48$。因此在同一组端点坐标下，任意加长门词、改变门概率或按门史筛选，所得分布都不能弱收敛到任一固定正时间的上述热核分布：有界连续读数 $A$ 已经将两者分开。

## 首次到达读数和寄存器间的钟共享

<a id="mirror-hexagram-first-hit-pulse-reads-order"></a>

**经过 $i,j$ 和经过 $j,i$ 的两条路线具有同一个平分点。一次沿途操作能否辨认先后？** `MODEL` 两路从 $p=1$ 到 $-p$，都以 $3/5$ 走三段四分之一大圆，坐标时长为 $5\pi/2$、固有时为 $2\pi$。它们的末端指针、自旋及只读总固有时的零点钟分别一致。设置一个首次到达赤道即触发的理想脉冲，对指针沿 $p$ 的分量翻转相位，作用为 $I-2pp^\mathsf T$。在赤道的每一点，$p$ 都是单位切向量，这个操作无须先知道触发点是 $i$ 还是 $j$。

`ARGUED` 设 $u$ 为第一个接点，$P_u$ 为北极到 $u$ 的平行输运。首段使 $P_uu=-p$，故把脉冲拉回输入参考系得到 $P_u^{-1}(I-2pp^\mathsf T)P_u=I-2uu^\mathsf T$。在末端除去两路共有的已知输运 $H_w$，剩下的正是这一操作。取初态 $x=(i+k)/\sqrt2$：若先到 $i$，得到 $(-i+k)/\sqrt2$；若先到 $j$，得到 $(i+k)/\sqrt2$。两态正交，故一次理想读出便足以区分这对次序。这里新加入的可观测量来自在首次穿越点实施的脉冲。 这个脉冲在实切空间中的行列式为负一。若改用绕极方向的空间半转，算子相差一个总负号，两种末态射线仍正交。

<a id="mirror-hexagram-first-hit-rh-order-clock"></a>

**两路总固有时完全相同，把[首次赤道脉冲](#mirror-hexagram-first-hit-pulse-reads-order)接到零点钟上还能辨认接点的次序吗？** `MODEL` 比较先 $i$ 后 $j$ 与先 $j$ 后 $i$ 两条路。取 $\delta=g\gamma$，依[采用冻结经典 RH 的零点钟](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)抽取带符号纵坐标，其归一特征函数为 $F_\eta$。在首次穿越赤道时，把沿极方向的指针分量乘以 $e^{i\delta}$。两路长度、行速、总固有时及末端校准均相同。输入取 $x=(i+k)/\sqrt2$，在校准输出中探测 $y=(-i+k)/\sqrt2$。

`ARGUED` 若先到 $i$，校准后的输出为 $(e^{i\delta}i+k)/\sqrt2$；若先到 $j$，输出恒为 $x$。配对谱使 $F_\eta(g)$ 为实数。对隐藏的 $\gamma$ 平均，前一条路的密度矩阵在 $x,y$ 基底上有权重 $(1+F_\eta(g))/2,(1-F_\eta(g))/2$。因此 $y$ 端口从不将先 $j$ 误报为先 $i$，在先 $i$ 时以 $[1-F_\eta(g)]/2$ 检出。这也是该输入下的最佳零误报检出率，因为任何零误报效应都须消去 $x$。若两种次序等概率并要求每次给出猜测，最优正确率为 $(3-F_\eta(g))/4$。在全谱读出的第一个正素数折点 $g=\log2$，$y$ 端口概率右导数减左导数为 $-\eta\log2/(2Z\sqrt2)$。产生差异的是脉冲作用的位置，原路径之间的总钟差为零。

<a id="mirror-hexagram-first-hit-all-ordered-classes"></a>

**[首次穿越时的相位脉冲](#mirror-hexagram-first-hit-pulse-reads-order)能把全部二十四种有序接点分到多细？** `MODEL` 每次首次命中时将极方向分量乘以同一个已知 $z=e^{i\delta}$。对同一条未知路线反复制备，测定完整的三维指针过程到总相位。以 $i,j$ 平面为例，记两个有向接点的坐标符号之积为 $s=\pm1$，第三轴 $k$ 固定不动。

`ARGUED` 末端算子为 $H_w[I+(z-1)uu^\mathsf T]$，其中 $u$ 是第一个接点。以 $k$ 分量归一化总相位，在 $i,j$ 平面中先走 $i$ 轴与先走 $j$ 轴分别给出
$$
-s\begin{pmatrix}0&1\\z&0\end{pmatrix},\qquad
-s\begin{pmatrix}0&z\\1&0\end{pmatrix}.
$$
唯一非零的对角元位于旁观轴，故三个坐标平面可直接分开。在每个平面上，$z\ne\pm1$ 时两处非对角元唯一决定 $s$ 和先经过哪条轴，三平面合计十二种不同过程，每种只剩接点同时反向的二重简并。若 $z=1$，每平面只剩符号积可见；若 $z=-1$，翻转符号积并交换先后会使矩阵相同。两者都只给六种过程。单独区分一对已知顺序时最鲜明的半周相位，在全目录辨认中反而重新合并了不同路线。

<a id="mirror-hexagram-two-hit-echo-clock-sharing"></a>

**若把[零点脉冲](#mirror-hexagram-first-hit-rh-order-clock)施加两次，一次在进入赤道时，一次在离开时，第二次会加强还是擦除次序读数？** `MODEL` 在 $u$ 首次到达赤道，在 $v$ 开始离开赤道。两个事件都对沿极方向 $p$ 的分量加相位。沿 $u$ 到 $v$ 的整段，$p$ 是同一个平行切向量。因此把两次脉冲拉回初始参考系，都作用在 $u$ 上，只需将相位相加。仍读取先 $i$ 路线的 $y$ 端口，先 $j$ 的该端口恒暗。

`ARGUED` 若共用同一 $\gamma$ 且两次增益同号，端口概率为 $[1-F_\eta(2g)]/2$；若使用相反增益，全部相位逐试次抵消。若各自独立抽取零点，无论增益是否同号，概率均为 $[1-F_\eta(g)^2]/2$。令 $\alpha$ 为共钟同号的试次份额，$\beta$ 为共钟反号的份额，剩余份额 $q=1-\alpha-\beta$ 独立抽样，便有
$$
P(g)=\frac{1-\alpha F_\eta(2g)-\beta-qF_\eta(g)^2}{2}.
$$
全谱曲线在 $g=(\log2)/2$ 处的右导数减左导数为 $-\alpha\eta\log2/(Z\sqrt2)$，因为独立项在此光滑。用此跃量定出 $\alpha$，再选一个 $F_\eta(g)^2\ne1$ 的增益，将测得的 $2P(g)-\alpha[1-F_\eta(2g)]$ 除以 $1-F_\eta(g)^2$ 就得到 $q$。从而三种份额都可辨认。这个比较需要确知是同一条先 $i$ 路线，并在两处按规定施加相位。

<a id="mirror-hexagram-first-hit-quarter-phase-catalogue"></a>

**在[十二类有序路线](#mirror-hexagram-first-hit-all-ordered-classes)之间辨认，一次穿越时给指针加多少相位最好？** `MODEL` 十二类先验相等。把指针与三维参考制成最大纠缠态，首次到达赤道时加 $z=e^{i\delta}$。输出中的三个坐标平面有互不相交的矩阵元支撑，可以准确读出平面。每个平面的四个归一化过程向量可写为 $(1,-s,-sz)/\sqrt3$ 和 $(1,-sz,-s)/\sqrt3$，其中 $s=\pm1$。

`ARGUED` 置 $c=\cos\delta$。同一平面内，任意两个不同过程输出的内积绝对值只可能是 $1/3,|1+2c|/3,|1-2c|/3$。选 $c=0$ 使最大重叠最小，此时每对同平面过程态的迹距离为 $2\sqrt2/3$。四个态的框架算子，也就是四个秩一态投影之和，其三个本征值为 $4/3,4(1+c)/3,4(1-c)/3$。交换两个非对角坐标、或同时翻转它们的符号，都会置换输入。因此[对称平方根测量](appendix-a-complementary-calibration-design.md#mirror-hexagram-k-successful-bisector-memories)达到最佳猜测概率
$$
P(\delta)=\frac{\bigl(1+\sqrt{1+c}+\sqrt{1-c}\bigr)^2}{12}.
$$
四分之一周相位 $z=\pm i$ 给出 $P=3/4$。每个平面的四个过程态在三维子空间内形成等角紧框架。同一个赤道切口用不同相位照明，读出的次序信息会随之改变。 在 $z=1$ 或 $z=-1$ 时，十二个等概率路线标号只对应六个不同的过程，式中的正确率也计入同一过程代表两个标号所带来的歧义。

<a id="mirror-hexagram-all-inputs-first-hit-bound"></a>

**[四分之一周脉冲](#mirror-hexagram-first-hit-quarter-phase-catalogue)配合最大纠缠输入时正确率为 $3/4$。改用任意参考系统，一次穿越能否做得更好？** `MODEL` 仍以首次赤道相遇为唯一触发点，对沿极点方向的分量施加一个预设相位。十二种路线类等概率，观察者须猜出一个完整的类标号。允许事先制备任意指针与参考的联合态。

`ARGUED` 即使额外告诉观察者目标属于哪个坐标平面，这个平面的四个完整过程矩阵也都在同一个三维算子空间内：一个基元是旁观轴的对角项，另外两个是平面内的正向与反向矩阵元。把四个矩阵作用在任意一个纯化输入上，只能产生至多三维的输出线性空间。四个标签的平均正确率至多为四个测量效应在该空间上的迹之和除以四，即至多 $3/4$。辅助系统的维数不会改变这个上界。[已构造的读头](#mirror-hexagram-first-hit-quarter-phase-catalogue)在每个类别上都达到 $3/4$，也就同时解决了最佳平均与最佳最坏情形的辨认问题。接点共同反向的两条轨迹仍共享一个过程标签。

## 两程读数、输入相关与共同反转

<a id="mirror-hexagram-two-traversals-exact-order-class"></a>

**若允许同一条未知路线走两遍，能否突破[单次辨认的 $3/4$ 上界](#mirror-hexagram-all-inputs-first-hit-bound)，把十二类全部精确认出？** `MODEL` 各让一根三维指针在首次到赤道时受控相移，第一遍用 $+i$，第二遍用 $-i$。为避免与坐标轴混淆，这里的 $i$ 表示复数虚单位。联合输入与参考制备为 $\sum_{a,b}\sqrt{W_{ab}}\,|a,b\rangle|a,b\rangle_R$，其中 $a,b$ 遍历三条坐标轴。每个对角权重 $W_{aa}=1/12$，六个非对角权重均为 $1/8$，总和为一。保持参考直到末端合读。

`ARGUED` 固定一个坐标平面，给两条平面轴赋值 $e=1,-1$，给旁观轴赋值零。对照[两种次序的矩阵](#mirror-hexagram-first-hit-all-ordered-classes)，四个类别相对于同平面一个基准类的输入相位可依次写成 $\mathrm i^{m e(a)}$，其中 $m=0,1,2,3$。第二遍脉冲共轭，两遍合起来的相位为 $\mathrm i^{m(e(a)-e(b))}$。差值模四均匀分布：三个对角格合计给余数零以 $1/4$，两条平面轴之间的两个有序格合计给余数二以 $1/4$，另外四格将余数一与三各分到 $1/4$。四个特征标的正交性使同平面的四个联合输出两两正交。

若两类的坐标平面不同，它们执行不同的轴交换，在每个同名输入基向量上的输出标签都不相同；保留参考便使两类联合态也正交。因此在承诺两次使用同一未知类别、相位和参考均已校准的实验中，一次末端投影测量能精确读出十二类。两接点同时反向仍代表同一类。

<a id="mirror-hexagram-two-cut-required-input-correlations"></a>

**[两遍精确辨向](#mirror-hexagram-two-traversals-exact-order-class)使用了相关的输入权重。这种相关性是否为实验所必需？** `MODEL` 保持首次赤道相遇的两次共轭四分之一周脉冲，使用一般的并行输入。将它与参考一起纯化，记两根指针在坐标基底上的联合概率为 $W_{ab}$。要对十二类无误判读，同一平面的四个联合输出必须正交。

`ARGUED` 这一平面的相对过程在输入基底上是对角的，故正交条件只约束 $W$。四个特征标内积为零，等价于 $e(a)-e(b)$ 在模四意义下均匀。对平面轴 $i,j$ 与旁观轴 $k$，余数零给 $\sum_aW_{aa}=1/4$，余数二给 $W_{ij}+W_{ji}=1/4$，余数一给 $W_{ik}+W_{kj}=1/4$。三个平面都须满足这些等式。若令 $D_{ab}=W_{ab}-1/8$（$a\ne b$），前两类条件给出 $D_{ab}=-D_{ba}$。其余等式要求 $D_{ik}=D_{jk}$、$D_{ij}=-D_{jk}$ 及 $D_{ij}=D_{ik}$，所以所有非对角格都恰为 $1/8$。三个对角格只须非负且合计 $1/4$；为每个输入对保留正交参考标签时，这些权重也足够。

若两遍独立制备，则 $W_{ab}=p_aq_b$。每个非对角格相等且为正，迫使两个边缘都均匀，格权重变为 $1/9$，与所需的 $1/8$ 矛盾。这给出此并行读法所需的跨遍关联约束。

<a id="mirror-hexagram-controlled-spin-lifts-common-reversal"></a>

**[两遍指针测量](#mirror-hexagram-two-traversals-exact-order-class)已经识别十二类，如何进一步辨认两个接点同时反向的两条路线？** `MODEL` 共同反向保持脉冲指针输运，却使有向平分点从 $w$ 变为 $-w$。在固定的自旋参考系里，两条路的自旋算子 $S_w=-w$ 和 $S_{-w}=-S_w$ 相差一个总负号。若只调用端点的量子通道，任意固定次数的调用与辅助系统都给出相同统计，因为通道对算子总相位不敏感。

`ARGUED` 在第一遍加一个校准过的自旋旁路。控制为零时自旋经单位参考支路，为一时自旋随未知路线输运；两种情况下指针都照常走指定路线并接受脉冲。将控制制备成等幅叠加并对齐支路时钟与所有附带记录。对于任意自旋输入 $\psi$，末端多保留的态为 $(|0\rangle\psi+|1\rangle S_w\psi)/\sqrt2$，与两遍指针读数可分别保存。解出十二类后，在其中选定一个约定方向 $w_0$，在控制为一的支路施以 $S_{w_0}^\dagger$。若路线采用该方向，控制读为正叠加；若路线共同反向，则读为负叠加。两者正交，故同样两遍即可在此参考设置下分出二十四条有向路线。若旁路另有未知固定相位，改动该相位 $\pi$ 和共同反向会给出同一记录，因而校准属于这项结论的条件。

## 拒绝率与固定或移动的零点截断

<a id="mirror-hexagram-two-quarter-pulse-rh-noise"></a>

**在[两遍精确读出](#mirror-hexagram-two-traversals-exact-order-class)中，两次脉冲若受同一个零点钟扰动，会把目标错认成什么？** `MODEL` 保持理想的权重与末端投影，改用一对共轭脉冲 $\mathrm i e^{i\delta}$ 与 $-\mathrm i e^{-i\delta}$，$\delta=g\gamma$。以[全谱泊松权](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)抽取一个带符号零点。相位不改变各平面的支撑，平面间始终无串扰。

`ARGUED` 以先过 $i$ 轴为例。把九个输入格按 $e(a)-e(b)$ 模四分组，各组带噪振幅之和为
$$
\frac14,\qquad \frac{1+e^{i\delta}}8,\qquad \frac{\cos\delta}4,\qquad \frac{1+e^{-i\delta}}8 .
$$
同平面四个读出振幅是这四项的离散傅里叶变换。距离原标号两个位置的项逐次为零，因为偶数组与奇数组的和相等。正负零点配对使另外两个邻类等概率。记 $F_1=F_\eta(g),F_2=F_\eta(2g)$，则每次尝试的四类标号与拒收端口齐为
$$
P_{\text{正确}}=(3+4F_1+F_2)/8,\quad
P_{\text{两个邻类各自}}=(1-F_1)/8,\quad
P_{\text{对类}}=0,\quad P_{\text{拒收}}=(3-2F_1-F_2)/8 .
$$
这些概率总和为一。正确与拒收概率的首个正素数折点均在 $g=(\log2)/2$，导数跃量分别为 $+\eta\log2/(4Z\sqrt2)$ 与其相反数。邻类概率的第一个正折点则在 $\log2$。这些增益位置来自全谱显式公式；有限零点表只能给出平滑读数。

<a id="mirror-hexagram-neighbor-rejection-region"></a>

**在[两次共轭脉冲](#mirror-hexagram-two-quarter-pulse-rh-noise)的实验中，只测一个增益就能核对哪些噪声模型？** `MODEL` 容许任意对称校准相位 $\delta$。记 $N$ 为两个邻类的总概率，$R$ 为拒收概率，另置 $X=1-\cos\delta\in[0,2]$。由端口公式，
$$
\mathbb E X=4N,\qquad \mathbb E X^2=4(3N-R).
$$

`ARGUED` 由 $(\mathbb EX)^2\le\mathbb EX^2\le2\mathbb EX$ 得全部可行读数落在
$$
0\le N\le\tfrac12,\qquad N\le R\le3N-4N^2 .
$$
每个边界都可实现。下界令相位只取零和 $\pi$，取 $\pi$ 的概率为 $2N$。上界令余弦固定为 $1-4N$，相位对称取相反两值。以同一个 $N$ 混合这两个分布可填满上下界之间的每一点。故端口直接读出余弦亏量的方差 $4(3N-R-4N^2)$，而同一对内部概率允许多个不同的相位分布。配对零点钟在每个增益都须满足这项可行性检验。

<a id="mirror-hexagram-only-rejection-recovers-zero-clock"></a>

**[两遍读头](#mirror-hexagram-two-quarter-pulse-rh-noise)若只登记“拒收”，还能查出零点钟的谱吗？** `MODEL` 各增益沿用相同的对称相位频率分布。记 $D(g)=1-F(g)$。拒收概率 $R(g)=[2D(g)+D(2g)]/8$ 对十二个真实路线标号相同，不需要登记哪一个邻类被误报。

`ARGUED` 解出 $D(g)=4R(g)-D(2g)/2$ 并迭代，得
$$
D(g)=4\sum_{j=0}^{m-1}(-1/2)^j R(2^jg)+(-1/2)^m D(2^m g).
$$
最后一项绝对值至多 $2^{1-m}$。若每个拒收率测得的绝对误差至多 $\epsilon$，略去末项所得估计误差不超过 $8(1-2^{-m})\epsilon+2^{1-m}$，所需增益最高为 $2^{m-1}g$。精确知道所有正增益的拒收概率，便可还原 $F$；对称概率分布由其特征函数唯一确定。

对书中[全谱泊松零点钟](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)，取整数 $n\ge2$。在 $g=\log n$ 处，基频与倍频分别读取 $n$ 与 $n^2$。拒收曲线右导数减左导数为 $-\eta[\Lambda(n)/\sqrt n+\Lambda(n^2)/n]/(4Z)$。两项均可由同一个算术函数核对；若 $n$ 不是素数幂，此处导数连续。

<a id="mirror-hexagram-rejected-fraction-small-gain"></a>

**[双遍端点读头](#mirror-hexagram-two-quarter-pulse-rh-noise)在小增益下很少出错。只看出错的尝试，全谱零点钟和有限零点表给出的拒收比例相同吗？** `MODEL` 令 $N$ 为报出任一邻类的概率，$R$ 为拒收概率，记 $D(g)=1-F(g)$。由四个读出口的概率有 $N=D(g)/4$ 和 $R=[2D(g)+D(2g)]/8$。在 $D(g)>0$ 时，出错样本中被拒收的份额为
$$
\frac{R}{R+N}=\frac{2+r}{4+r},\qquad r=\frac{D(2g)}{D(g)} .
$$

`ARGUED` 对任何对称的相位抽样，$1-\cos(2x)=2(1-\cos x)(1+\cos x)$ 给出 $0\le r<4$。严格上界来自 $D(g)>0$：在有正贡献的样本上 $\cos x<1$。对于固定的有限零点表，二阶矩 $V>0$，故 $D(g)=Vg^2/2+O(g^4)$，增益趋零时拒收份额趋于 $3/4$。对于完整泊松配对谱，小增益尖点给出 $D(g)\sim c_\eta |g|\log(1/|g|)$，故 $r\to2$，同一拒收份额趋于 $2/3$。两类钟的总错误率都趋于零，但从错误样本内部仍可读出截断与全谱的差别。

<a id="mirror-hexagram-moving-zero-cutoff-crossover"></a>

**[有限表和全谱的拒收比例](#mirror-hexagram-rejected-fraction-small-gain)之间，若逐步增高零点表，能否得到一个可计算的过渡？** `MODEL` 正负纵坐标保留到高度 $H$ 并以总质量 $Z_H$ 归一化，固定泊松宽度 $\eta>0$。令 $g\downarrow0$，同时 $gH\to a$，其中 $0<a<\infty$。比较 $g$ 与 $2g$ 时使用同一张表。定义
$$
J(a)=\int_0^a\frac{1-\cos u}{u^2}\,du .
$$

`ARGUED` 配对后，$D_H(g)=1-F_{\eta,H}(g)$ 为 $2\eta/Z_H$ 乘上正纵坐标的和 $\sum_{\gamma\le H}(1-\cos(g\gamma))/(\eta^2+\gamma^2)$。黎曼–冯·曼戈尔特计数的主项是 $T\log T/(2\pi)$。把 $u=g\gamma$ 限在 $[\epsilon,a]$ 内，缩放后的计数测度 $g\,dN(u/g)/\log(1/g)$ 弱趋于 $du/(2\pi)$。靠近原点的剩余项由 $1-\cos(g\gamma)\le g^2\gamma^2/2$ 控制，对 $g\log(1/g)$ 归一后其上极限为 $O(\epsilon)$。先令 $g$ 趋零，再令 $\epsilon$ 趋零，并用 $Z_H\to Z$，得
$$
\frac{D_H(g)}{g\log(1/g)}\ \longrightarrow\ \frac{\eta}{\pi Z}J(a),\qquad
\frac{D_H(2g)}{D_H(g)}\ \longrightarrow\ r(a)=\frac{2J(2a)}{J(a)} .
$$
于是错读中被拒收的份额趋于 $(2+r(a))/(4+r(a))$。当 $a\downarrow0$，有 $J(a)\sim a/2$，份额趋于 $3/4$；当 $a\to\infty$，因 $J(\infty)=\pi/2$，份额趋于 $2/3$。每个有限 $a>0$ 都给出严格介于两者之间的份额。

## 原生双侧轨道的完整多项式不变量 {#ou-hurwitz-native-orbit-invariants}

记 $H$ 为 24 个 Hurwitz 单位。$a,b\in H$ 通过 $q\mapsto aq\bar b$ 作用，两个因子同时取负给出相同作用。所得群 $\Gamma$ 的阶为 $288$。对 $d=2,6,8,12$ 定义 $P_d(q)=\sum_{h\in H}\langle h,q\rangle^d$，并取两个十二次多项式。

$$
\Delta_S=wxyz\prod_{\epsilon\in\{\pm1\}^3}(w+\epsilon_1 x+\epsilon_2y+\epsilon_3z)/2^8,\qquad
\Delta_L=\prod_{0\le i<j\le3}(q_i^2-q_j^2).
$$

两个旋子处于同一原生轨道，当且仅当六个量的读数全部相同。由于 $-I\in\Gamma$，归一化射线也适用同一判据。$P_6$ 保留了上文使用的六阶矩读数。

短根 $H$ 和长根 $\{\pm e_i\pm e_j:i<j\}$ 构成 $F_4$ 根系。每个反射使同类根的判别量变号，并保持另一类判别量。可在其反射面上选一点，避开其余反射面，跨过该面即可看出符号变化。两个符号联合满射到 $\{\pm1\}^2$，所以 Weyl 群中联合特征的核有 $1152/4=288$ 个元素。

为识别这个核，注意短根 $h$ 与 $1$ 的两个反射合成双侧作用 $(h,h^{-1})$。将这些对相乘后与乘积对应的对比较，可在任一因子得到交换子。Hurwitz 群的交换子群为八个坐标单位 $Q_8$。商群 $H/Q_8$ 是三阶循环群，$u=(1+i+j+k)/2$ 的共轭循环置换 $i,j,k$，所得交换子生成 $Q_8$。故短反射对生成 $Q_8\times Q_8$ 以及 $(H/Q_8)^2$ 中的反对角。以 $(1+i)/\sqrt2$ 和 $(1+j)/\sqrt2$ 为归一化轴的两个长根反射给出 $((1+i-j-k)/2,(1-i+j-k)/2)$。两个因子均为 $u$ 的共轭，故在 $(H/Q_8)^2$ 中给出对角。两类反射对合起来在核内生成所有原生作用，由阶数相同得到相等。

Weyl 群置换 $H$，因此四个 $P_d$ 都是 Weyl 不变量。它们在 $(1,2,3,5)$ 的 Jacobian 行列式为 $329986597248000000$，故代数独立。它们的次数与 $F_4$ 的基本不变量次数一致。由反射群的多项式不变量定理及分次维数相同，这四个量生成 Weyl 不变量环 $A=\mathbb R[P_2,P_6,P_8,P_{12}]$。[精确 Jacobian、反射符号和 Hilbert 级数重放](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/hurwitz-native-orbit-invariants.py)

将 $\Gamma$ 不变多项式按商群的四个特征分解。按短根符号变换的多项式在每个短根反射面上消失，故被每个不同的线性因子整除。除以 $\Delta_S$ 后得到 Weyl 不变量。对长根符号及两者乘积作同样的推导，得到

$$
\mathbb R[q]^\Gamma=A\oplus A\Delta_S\oplus A\Delta_L\oplus A\Delta_S\Delta_L.
$$

这给出六生成元的不变量环。有限群的多项式不变量区分轨道，因此 $P_d$ 的读数确定 Weyl 轨道。若 $gq=q'$ 且两个判别量分别相等，每个非零判别量都迫使 $g$ 的相应符号为正。每个零判别量对应一种固定 $q$ 的反射，可以从右侧修正对应符号。修正后的作用属于 $\Gamma$。所以一个 Weyl 轨道在两类反射面之外分裂为四个原生轨道，在恰有一个判别量为零时分裂为两个，而在两个判别量都为零时为一个原生轨道。

四个 $P_d$ 的 Jacobian 行列式等于 $-55987200\,\Delta_S\Delta_L$。行列式的次数是 $24$，每个根反射都使它变号，因此被 24 个反射线性因子的乘积整除。仍在 $(1,2,3,5)$ 求值可得常数。仅落在一个反射面上的点使行列式出现一阶零点，故 Jacobian 的秩为三。若秩至多为二，行列式的一阶导数就会消失。由反射对称，其核为法线。消失的判别量沿此法线的微分非零。因此六个不变量坐标在反射面之外及仅落在一个反射面上时都具有满微分秩。

区分原生轨道所需的最小多项式次数上界也是十二。低于十二次的不变量均在 $A$ 中，在整条 Weyl 轨道上取常值，而离开反射面时一个 Weyl 轨道有四个原生轨道。对反射面的秩二交点，两类反射符号确定法平面上的等价。Weyl 稳定子由经过该点的反射生成。异类正交反射面的稳定子是 $A_1\times A_1$，其原生核平凡。$A_2$ 子系的三面同类，原生稳定子在法平面上是三阶旋转群。$B_2$ 子系的四面交替两类，原生稳定子为二阶旋转群。两个非平凡情形可分别用复法坐标的 $z^3$、$z^2$ 区分法平面旋转轨道。

六个读数在 $q$ 的微分秩等于原生稳定子的固定空间维数。不变量在该点的梯度都固定。反过来，取一个固定余向量 $\ell$，把 $\ell(x-q)$ 乘以 $\prod_{y\ne q}\|x-y\|^2/\|q-y\|^2$，乘积取遍原生轨道中其余点。这个多项式在 $q$ 的梯度为 $\ell$，在其余轨道点梯度为零。对原生群平均后得到不变量，且在 $q$ 的梯度为 $\ell$ 的正倍数。由于六个读数生成不变量环，其微分张成固定余空间。故异类正交情形满秩，$A_2$ 与 $B_2$ 在线性阶丢失两个法方向。

### 四个空间平方读数判定原生等价

记 $R_q$ 为单位旋子的空间标架，$B_{ij}=(R_q)_{ij}^2$。原生空间旋转由坐标的循环置换和偶数个坐标变号组成。因此等价旋子的平方矩阵仅相差行循环和列循环。逆命题也成立，并允许矩阵含零。

先作循环置换，再取对应元素模相同的两个正旋转 $R,S$。在其行列支撑二分图的每个非零边上记符号 $S_{ij}/R_{ij}$。由正交性，两行共有非零列只能有零、二或三个。若为两个，两项乘积的符号相反。若为三个，最大正模值等于其余两项之和，所以乘积的符号模式仅差一个共同符号。因此支撑图每个四环的符号积为一。无弦六环会使两行仅有一个共同非零列，违背正交性。边符号遂可分解成两个顶点符号，得到 $S=\operatorname{diag}(r)R\operatorname{diag}(c)$。两标架均为正旋转，故两个符号矩阵的行列式相同。若均为负，将两符号向量同时取负后，两个矩阵均为正。这是原生偶变号，其旋子提升至多剩一个中心符号，仍属原生作用。

$B$ 的左上 $2\times2$ 块借行、列和确定其余元素。在固定位置的平方测量中，四是最少数目。对任意行列置换及转置取商，三个位置只有四种形状。下标从一开始。四元数 $(2,2,2,2)$ 与 $(2,1,2,1)$ 在 $(11,12,13)$ 和 $(11,12,23)$ 分别读数相等。$(2,2,0,0)$ 与 $(2,1,0,0)$ 在 $(11,12,21)$ 相等。$(2,2,2,1)$ 与 $(2,2,2,-1)$ 在 $(11,22,33)$ 相等。各四元数单独归一化，各对的行列循环签名均不同。任意下标置换正规化循环群，可用不改变平方读数的变号保持标架为正旋转。[覆盖全部 84 种选位的精确重放](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/hurwitz-native-squared-frame-equivalence.py)

单位四元数的每个 $q_iq_j$ 都是 $R_q$ 带符号元素的仿射式。将因子两两配对，可把单位球面上五个非径向不变量写成空间带符号元素上至多六次的多项式。六是多项式不变量区分轨道的最小次数上界，因为至多五次的空间多项式拉回四元数坐标后至多十次。

### 平方读数的最优稳定指数

记 $\delta$ 为行、列循环后平方矩阵的最小逐项最大差，$d$ 为原生双侧作用后标架的最小 Frobenius 距离。存在绝对常数 $C$ 使 $d\le C\delta^{1/3}$。从四个固定位置重构其余元素时，行列和对误差的放大有固定上界，故同一指数适用。

只需在每个共同极限标架附近证明局部界。若全局界不成立，由紧性可取平方矩阵极限相同的两列标架。精确符号分解允许用固定的原生符号矩阵对齐极限。支撑图连通时，矩阵至多有一个零元素。同一行或列的两个零会分出单独坐标。不同行列的两个零由正交性迫使出现更多零。平方逐项映射的微分核只能支撑在至多一个元素上，而秩一变分乘标架转置后无法成为非零反对称矩阵，故局部逆为 Lipschitz。

若极限由非平凡 $2\times2$ 块和单独坐标组成，更换共同坐标轴后，极限四元数可取 $(w,0,0,z)$，其中 $wz\ne0$ 且标架对角元素非零。固定对角符号后，附近的平方对角元素把四个旋子分量平方确定到 $O(\delta)$。特别地，$w,z$ 确定到 $O(\delta)$。再由 $R_{13}^2=4(xz+wy)^2$ 把 $xy$ 确定到 $O(\delta)$。由此 $(x,y)$ 的秩一张量误差为 $O(\delta)$。利用 $\|uu^{\mathsf T}-vv^{\mathsf T}\|_F^2=(\|u\|^2-\|v\|^2)^2+2(\|u\|^2\|v\|^2-(u\cdot v)^2)$，可在共同符号下恢复到 $O(\delta^{1/2})$。这次共同变号是原生作用。

若极限为带符号的置换标架，更换共同坐标轴把它化为恒等，并取 $w>0$ 的提升。平方对角仍把分量平方确定到 $O(\delta)$。由 $R_{21}^2-R_{12}^2=16wxyz$，乘积 $xyz$ 确定到 $O(\delta)$。若两态的三个虚部绝对值均超过足够大的 $\delta^{1/3}$ 倍数，则乘积符号相同，偶变号可对齐三项。否则至少一项在两态均为 $O(\delta^{1/3})$，用偶变号对齐其余两项即可。三个局部情形经紧性给出统一界。

为证最优，取绕 $(1,2,3)/\sqrt{14}$ 转过相反小角 $t$ 的两个标架。二次项相同，故平方读数之差为 $O(t^3)$。能在极限把二者拉近的原生双侧作用必须固定恒等标架，于是对旋转轴作四面体共轭。轴的三个绝对分量互异，反转它需要在无置换时同时改变三个符号，故无此四面体旋转。由作用的有限性，$d\gg t$。任何大于 $1/3$ 的指数都在这一族上失效。

### 锐角门实现完整原生等价关系 {#ou-hurwitz-acute-orbit}

对每个已校准的单位旋子 $q$，其原生轨道上的任一点均可用 64 个原生门中的至多三个锐角门到达，重叠属于 $(0,1)$。进一步要求 $c\ge1/4$ 时，最优统一门数为四。使用共同门时钟 $-K\log c$，此时总时长至多为 $4K\log4$。

记门对为 $(L,R)$，其中 $L=(1+\sqrt3\,l)/2$、$R=(1+\sqrt3\,r)/2$，$l,r$ 是单位立方体对角方向。该门在 $q$ 上的重叠为 $1/4+(3/4)l\cdot R_q r$。在根状态保留点积处于 $[0,1)$ 的原生门，其逆仍满足同一条件。已执行前缀的作用为 $F$ 时，用原生共轭 $FHF^{-1}$ 实现根门 $H$。Hurwitz 单位的共轭保持两个因子的实部，门在 $Fq$ 的重叠等于 $H$ 在 $q$ 的重叠。新作用为 $FH$。

固定右因子，从每个对跖对中选取点积非负的左方向。若 $R_qr$ 本身是对角方向，弃去它所属的对跖对。其余三个选择的点积为 $1/3$，且在同一奇偶四面体中。否则四个对跖对均有选择，且点积均小于一。三个同奇偶的左因子给出两条不同坐标轴上的商，因为同奇偶的商属于 $Q_8$，而原因子的实部均为 $1/2$。若恰选四个中每类两个，则四个选择构成立方体一面。在第一坐标为正的面上，两组同奇偶对的商是 $k$ 和 $-j$。正的带符号循环对称将计算搬到任一面。[有限选位的精确重放](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/hurwitz-acute-orbit-equivalence.py)

共享右因子的商需两个原生门。位于两条不同坐标轴上的商及其逆，至多用两次商运算即可生成任一 $Q_8$ 元素。固定左因子同理可得右坐标单位。因此任一坐标单位对至多需八个原生门。

若存在 $R_qr$ 超出立方体对角集合，两个奇偶四面体各有与它点积严格为正的顶点，因为其顶点张成空间且和为零。固定同一右因子的这两个门在 $(H/Q_8)^2$ 给出独立剩余。任一剩余对可用至多两个门得到，再用至多八门修正坐标单位因子。若所有对角方向仍在集合内，$R_q$ 为正的带符号坐标置换。记保持奇偶时 $\epsilon=1$，交换奇偶时 $\epsilon=-1$。允许的根门剩余位于直线 $a=-\epsilon b$。固定 $q$ 的门对 $(qb\bar q,b)$ 给出互补直线 $a=\epsilon b$。从右侧乘一个固定 $q$ 的作用，可将目标的剩余移到允许直线。一个门给出非零剩余，再用至多八个门修正坐标单位。这些门字使每个原生轨道都锐角可达。

为得到最优界，两侧各取同一奇偶四面体的四条对角方向，排列出 $4\times4$ 点积表。每行每列和均为零，而且四面体顶点张成空间，故每行每列均同时有正负项。零项可任选符号。每个位置选出一对互逆原生门。正项选择两侧同奇偶的门，负项选择两侧异奇偶的门。若两条对角线对齐，点积为 $\pm1$，对应位置须剔除。同行同列其余项均为相反符号。若有两处对齐，存在正的带符号坐标置换，在这两条非平行对角方向上与 $R_q$ 一致。此类置换在具有指定非平行点积的有序立方体顶点对上传递。两条方向确定旋转，故此时所有对角线均对齐。

有限重放遍历 $22874$ 个各行各列均有两种符号的表，以及 $8480$ 个从该类表去掉一个可能对齐位置的情形。每个情形的两步群球至少有 $164$ 个作用，总群有 $288$ 个。由于 $164>144$，两步球与其逆的每个平移均相交，故任意作用都可用至多四个所选门得到。全对齐标架有两个原生轨道，代表为 $1$ 和 $(1+i)/\sqrt2$，在同一重叠门槛下半径均为三。最后，代表为 $(3,3,2,2)$ 与 $(-3,-2,-2,-3)$ 的两个归一化态处于同一原生轨道，从前者到后者在此门槛下的距离为四。重放在固定根状态的作用图上用广度优先搜索核验所有更短门字。[符号表与距离的精确重放](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/hurwitz-acute-diameter-screen.py)

若只要求严格锐角，点积的模小于 $1/3$ 便可加入另一对互逆门。先考虑无对齐的标架。若某行或列有一个符号与其余三个相反，则后三项中至少一项的模小于 $1/3$。否则由和为零，少数项的模至少为一。重放遍历覆盖所有这类行列的最小附加门对选择，逐例在三步内覆盖全群。

各行各列符号均为二比二时，也有模小于 $1/3$ 的项。记点积矩阵为 $D$，全一矩阵为 $J$。由四面体的内积，$(3D+J)/4$ 是行和为一的正交矩阵。若各点积模均至少为 $1/3$，则每行有两项至少为 $1/2$，另两项非正。正项支集相同的两行内积严格为正。正项支集不交的两行若正交，则两行的非正项均为零。由行和，正项都为 $1/2$，违背行范数为一。四个不同的二元支集从四个下标取值，无法两两相交。因此必有额外的门对。对 $90$ 个平衡符号表，重放核验任意增加一对都可三步覆盖。

恰有一条对角线对齐时，两侧作带符号坐标置换，把对齐方向送到同一固定有向对角。这些作用的共轭保持门集。绕该轴的旋转在其余三个方向上给出 $3\times3$ 循环点积表，只有三个符号待定。旋子与绕同一轴的三阶空间旋转交换，故对应的对角双侧作用固定旋子。重放遍历八个符号情形，在三步内覆盖此稳定子子群的全部右陪集。全对齐情形已有三门界。两个锐角边无法连接对跖旋子，因为在共同顶点的两重叠必异号。因此三门是严格锐角情形的最优统一界。

三门界的最坏时钟代价无上界。取 $t>0$ 充分小，将 $q_t=(5+t,0,3,2)$ 归一化，并令 $g$ 为根门地址 $(1,390,3)$ 的乘积。$q_t$ 恰落在一个 $F_4$ 反射面上，因此由两类反射特征可知，其原生稳定子平凡。在 $t=0$，以重叠 $c>0$ 为门槛的根门三步球，即使纳入 $c=1$ 的门，也遗漏作用 $g$。故到达 $gq_t$ 的至多三门锐角路径必有一条边，其极限重叠为零。由二次重叠公式，这条边的重叠为 $O(t)$。另一方面，上述根门字的实际归一化重叠是

$$
\frac{t^2+10t+31}{t^2+10t+38},\qquad
\frac{3t+19}{t^2+10t+38},\qquad
\frac{t(t+6)}{2(t^2+10t+38)}.
$$

对固定 $K$，这条路径总用时为 $K\log(1/t)+O(1)$。结合下界，这就是三门上限下的最短用时渐近式。而四门的统一时钟界在这一族上仍有限。

### 同一原生轨道上的精确共同时间

在同一原生轨道内给定有限组起点和终点，可用具有共同总时长的原生路径分别连接。固定一个根代表 $q$，用同一根共轭规则编译各起点的路径。每条初始路径至多四门，重叠至少为 $1/4$。

每个原生门 $H$ 在带符号旋子上满足 $H^3=1$，因为两侧单位因子的三次方均为 $-1$。将一条路径中的每个门替换为两个逆门。其根作用保持，且逆门在 $q$ 的重叠相同，所以时长加倍。该路径到达端点后，对所有其他原路径中每次出现的根门，各追加该门及其逆组成的回返。回返保持端点，补入其他原路径的双倍时长。所有路径因此都用原时长之和的两倍。对两条路径，每条至多十六门，总时长至多 $16K\log4$，且各自的带符号端点均保持。[两路径精确重放](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/hurwitz-native-optimal-equal-clock.py)

用较短的大圆弧连接相继的单位旋子，再投影为空间标架 $SO(3)$。闭合空间路径的绕行符号由提升终点是 $q$ 还是 $-q$ 决定。替换门和追加回返都保持提升端点。由于这两个带符号端点在同一原生轨道，两条闭合空间路径可取各自指定的绕行符号，并保持共同时间。

### 正交旋子对的最短共同时间

[分割脉冲日程](appendix-g-zero-pis-signed-pointer.md#ou-zero-pis-registered-native-steering-obstruction)第三阶段的两个旋子有整数代表 $q=(2,5,3,16)$ 与 $q'=(-11,8,10,-3)$。从 $q$ 出发，门字 $(385,22,22,7,22)$ 返回 $q$，门字 $(385,22,35,30030,429)$ 到达 $q'$。两条路径含相同的重叠多重集，含两次 $128/147$、两次 $41/42$ 和一次 $85/98$。共同用时为

$$
K\log\!\left(\frac{466948881}{292628480}\right).
$$

这是从这个准备态出发，使用严格锐角原生门字的最短共同时间。在 $288$ 个作用的根状态图中，为每个允许门赋予它在 $q$ 上的精确有理重叠。按重叠乘积由大到小确认前缀。由于因子均在 $(0,1)$ 中，尚未确认的前缀再接边也不能改进已确认的前缀。最先确认且将 $q$ 送到 $q'$ 的作用，其乘积为 $292628480/466948881$。返回门字达到同一乘积，故这对路径最优。[最优时钟精确重放](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/hurwitz-native-optimal-equal-clock.py)

## 对跖绕行的暗端口与观察者记忆

<a id="mirror-arc-antipodal-winding-dark-readout"></a>

**从圆的一端走到对径点，两种方向在什么相位下会完全相消？** `MODEL` 在单位圆上，以整数 $k$ 标记从 $0$ 到 $\pi$ 的提升，终点坐标为 $(2k+1)\pi$。取热时间 $s>0$，给正交绕数标签分配权重 $h_k=(4\pi s)^{-1/2}\exp[-\pi^2(2k+1)^2/(4s)]$。制备振幅为 $\sqrt{h_k/\sum_l h_l}$ 的归一化叠加，施加相位 $e^{i\alpha(k+1/2)}$，再投回同一制备。相邻绕数的相对相位为 $e^{i\alpha}$。这里的热权重规定了制备。[紧致圆上的路径权重与作用相位](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-compact-rational-path-integral)

`ARGUED` 记 $q=e^{-\pi^2/s}$。投回振幅与概率分别为

$$
A_s(\alpha)=\frac{\sum_{k\in\mathbb Z}q^{(k+1/2)^2}e^{i\alpha(k+1/2)}}{\sum_{k\in\mathbb Z}q^{(k+1/2)^2}}
=\frac{\vartheta_2(\alpha/2,q)}{\vartheta_2(0,q)},\qquad P_s=|A_s|^2 .
$$

在 $\alpha=\pi$ 时，$k$ 与 $-k-1$ 的权重相同、相位相反，每对均相消。这一步对任意可归一化的非负对称权重都成立。对这里选取的热权重，雅可比乘积中除 $\cos(\alpha/2)$ 外的各因子在实轴上严格为正，乘积收敛到非零值。因此全部暗点恰是 $\alpha=\pi\bmod 2\pi$，振幅在各暗点均为一阶零点。增加一圈相位周期 $2\pi$ 会改变振幅的符号，投回概率保持原值。给定共同终点后，实验仍须指明绕数如何制备、获得何种相对相位，以及最后投到哪个态上。[NIST，雅可比第二 theta 函数乘积式](https://dlmf.nist.gov/20.5.E2)

<a id="mirror-arc-antipodal-winding-observer-memory"></a>

**观察者只记住绕数除以 $d$ 的余数，[对径绕行实验](#mirror-arc-antipodal-winding-dark-readout)的半通量暗点还能保留多少？** `MODEL` 写 $p_k=h_k/\sum_l h_l$。把 $k\bmod d$ 可逆地写入 $d$ 个正交记忆态，施加 $\alpha=\pi$ 的相位，把绕数寄存器投回初态，最后忽略记忆。此时各余数类内的振幅相加，不同余数类的概率相加。

`ARGUED` 对每个余数类求和，再用有限傅里叶正交性，得到投回概率

$$
P_d=\sum_{r=0}^{d-1}\left|\sum_{k\equiv r\bmod d}p_k e^{i\pi(k+1/2)}\right|^2
=\frac1d\sum_{j=0}^{d-1}|A_s(\pi+2\pi j/d)|^2 .
$$

所以 $P_1=0$，而只记录奇偶性时，在任意热时间 $s$ 都有 $P_2=1/2$。对任何偶数 $d$，和式含有一个模 $2\pi$ 为零的角，其模方为一，故 $P_d\ge1/d$。当 $s\downarrow0$ 时，两个最短提升 $k=0,-1$ 各占一半，任意 $d\ge2$ 的投回概率均趋于 $1/2$。

当 $s\to\infty$，偶数 $d$ 的极限为 $1/d$，对固定奇数 $d\ge3$ 则有 $P_d\sim(2/d)e^{-s/(2d^2)}$。这是因为高斯泊松求和给出

$$
A_s(\alpha)=
\frac{\sum_{n\in\mathbb Z}(-1)^n e^{-s(\alpha-2\pi n)^2/(4\pi^2)}}
{\sum_{n\in\mathbb Z}(-1)^n e^{-sn^2}} .
$$

奇数 $d\ge3$ 的采样角中恰有两个距最近的 $2\pi$ 倍数为 $\pi/d$，其余距之更远。这里的“观察者记忆”就是与绕数纠缠的正交寄存器，各概率都对应同一个明确指定的最终投影。

### 两种原生不变标架读数的素数幂修正 {#ou-native-frame-prime-order}

固定三个互异素数 $p_1,p_2,p_3$。对每个实际正纵坐标 $\gamma\le T$，取 $a=\gamma\log p_1$、$b=\gamma\log p_2$、$c=\gamma\log p_3$。比较两个空间旋转乘积。

$$
R_{XYZ}=R_i(a)R_j(b)R_k(c),\qquad
R_{XYX}=R_i(a)R_j(b)R_i(c).
$$

两者使用同样的三个已配准角。四次读数 $J_4(R)=\sum_{r,s}R_{rs}^4$ 在原生双侧作用下不变，因为每个因子只置换坐标并变号。对三个独立均匀的角，两个平均读数都是 $243/128$。$SO(3)$ 的 Haar 平均为 $9/5$，因为九个元素各自的四阶矩为 $1/5$。

两种日程在原生轨道上的整个极限分布相同。$XYZ$ 的水平坐标为 $R_{13}=\sin b$，$XYX$ 为 $R_{11}=\cos b$。在每个正则水平面上，左侧绕 $i$ 的旋转把所选列送到具有同一投影的任意列。右侧绕所选列轴的旋转补齐所有具有该列的标架。因此均匀的 $a,c$ 给出各水平面上的 Haar 条件分布。水平坐标在 Haar 下于 $(-1,1)$ 上的密度为 $1/2$，在均匀 $b$ 下为 $1/(\pi\sqrt{1-t^2})$。故相对于 Haar，两种标架密度分别为 $2/(\pi\sqrt{1-R_{13}^2})$ 和 $2/(\pi\sqrt{1-R_{11}^2})$。原生双侧循环在九个位置上传递。对任一密度取循环平均，得到同一不变密度 $\frac{2}{9\pi}\sum_{i,j}(1-R_{ij}^2)^{-1/2}$。

含重数的实际零点平均满足

$$
\frac{1}{N(T)}\sum_{0<\gamma\le T}
\bigl(J_4(R_{XYZ})-J_4(R_{XYX})\bigr)
=\frac{7\log p_2}{16p_2}\frac{T}{2\pi N(T)}
 +o((\log T)^{-1}).
$$

展开标架元素并对两个角积分，可留下第三个角的纯傅里叶模式。对任一外侧角 $\theta$，两种日程均给出 $243/128+(21/128)\cos(4\theta)$。中间角则分别给出 $243/128\mp(7/32)\cos(2b)+(49/128)\cos(4b)$。这些是精确的圆周矩恒等式。[傅里叶系数重放](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/native-frame-prime-order-correction.py)

每项频率均为固定的 $u=\sum_j k_j\log p_j$。引入 RH 的尖锐 Landau 公式在 $u>0$ 时给出归一化平均 $-\Lambda(e^u)e^{-u/2}T/(2\pi N(T))+o((\log T)^{-1})$，在 $u<0$ 时取共轭。由素数分解，混合频率的主项均为零。取两种日程之差，常数和外侧纯模式抵消，中间纯模式之差为 $-(7/16)\cos(2b)$。$p_2^2$ 处的 Landau 项即给出上式的修正。[尖锐 Landau 公式](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff)

在 $(\log T)^{-1}$ 阶区分这两个平均值时，原生不变标架多项式读数所需的最小次数为四。至三次的标架多项式拉回单位旋子后，由原生不变量环可知，只剩常数和六次旋子不变量。对正旋转标架，$R$ 的积和式给出六次不变量的非径向部分。重放核验两种日程的积和式在三个单角上的投影都消失。用同一固定频率 Landau 估计，其实际零点平均为 $o((\log T)^{-1})$。

### 原生轨道附近的实际素数相位 {#ou-native-prime-orbit-small-balls}

固定互异素数 $p_1,\ldots,p_d$。引入 RH 后，记 $\mu_T$ 为 $(0,T]$ 上角相位 $\gamma\log p_j\bmod 2\pi$ 的含重数经验分布，$m$ 为环面均匀测度，$a_T=T/(2\pi N(T))$。解析的一阶修正密度为

$$
f(\theta)=\sum_j\log p_j\bigl(1-P_{p_j^{-1/2}}(\theta_j)\bigr),\qquad
P_r(t)=\frac{1-r^2}{1-2r\cos t+r^2}.
$$

对固定 $s>d/2$，角坐标上的 Sobolev 界为

$$
\|\mu_T-(1+a_T f)m\|_{H^{-s}}
\ll T^{-3/4}+(\log T)^{d/2-s}.
$$

记 $L=\log T$，取 $M=\lfloor L/(8\sum_j\log p_j)\rfloor$，考虑 $0<|k|_\infty\le M$ 的模式。正频率取指数为有理数 $x=A/B>1$，分子和分母均至多为 $H=T^{1/8}$。于是 $\log x\ge1/(2H)$，对保留的不同素数幂 $q\ne x$ 有 $|\log(x/q)|\ge1/(2H^2)$。归一化尖锐 Landau 余项与非共振 sinc 项因此在整个低频盒上为 $O(T^{-3/4})$。精确共振仅出现在纯轴模式，给出 $a_Tf$ 的对应傅里叶项。盒外有界傅里叶系数在负 Sobolev 范数中耗费 $O(M^{d/2-s})$。在临界指数 $s=d/2+1$，固定测试函数的高频 Sobolev 尾范数趋零，配对误差也为 $o(1/L)$。[尖锐 Landau 公式](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff)

对上述任一三素数标架日程，固定空间标架 $R_0$，其原生轨道有 $m_0$ 个互异点，且 $R_0$ 有 $s_0$ 个模为一的元素。令 $D(R)=\frac{2}{9\pi}\sum_{ij}(1-R_{ij}^2)^{-1/2}$ 为共同轨道密度。在旋转角度量下，实际标架距该轨道小于 $r$ 的比例满足

$$
\begin{cases}
m_0s_0r^2/(36\pi),&s_0>0,\\
m_0D(R_0)r^3/(6\pi),&s_0=0
\end{cases}
\qquad (r\to0,\ r\log T\to\infty)
$$

的渐近式。

为算均匀相位的局部质量，写附近标架为 $R_0\exp([v]_\times)$，$|v|<r$。归一化 Haar 在此坐标的密度为 $(1+O(|v|^2))/(8\pi^2)$。若某元素的模为一，由 Rodrigues 公式得 $1-R_{ij}^2=|v_\perp|^2(1+O(r^2))$，其中 $v_\perp$ 垂直于对应列轴。$1/|v_\perp|$ 在球内的积分为 $\pi^2r^2$，故每个奇异元素贡献 $r^2/(36\pi)$。正则项的密度光滑，贡献为 $r^3$ 阶。充分小的 $r$ 下，互异轨道点的球互不重叠，并在不变密度下有相同质量。恒等标架轨道有 $m_0=12$、$s_0=3$，二次项系数为 $1/\pi$。

转移至实际相位时，正则标架球的相位原像局部由两块以椭球为首项的区域组成。所选元素关于中间角的导数非零，两个外侧圆周作用在该水平面上自由。对于所选列与第一轴平行的目标，记 $b_0$ 为极值所对应的中间角，$\sigma$ 为对齐符号。观测球只依赖两个角变量 $u=b-b_0$ 与 $v=\sigma a+c-c_0$。共轭对齐轴并乘两个垂直旋转后，相对标架角等于 $2\arccos|\cos(u/2)\cos(v/2)|$。因此相位原像首项为 $(u,v)$ 中的圆盘，余下圆周自由。

在固定相对网格下，用盒从内外夹住缩放后的圆盘或椭球。长度为 $O(r)$ 的区间在次数 $M$ 下有积分差 $O(1/M)$ 的 Vaaler 上下界。将上界相乘得到盒上界，再减去每个单项差与其余上界的乘积之和得到下界。因 $Mr\to\infty$，在 $j=2$ 或 $3$ 维时积分差为 $o(r^j)$，两个多项式的 $L^1$ 范数均为 $O(r^j)$。代入这些角坐标后，频率仍在相位盒的固定倍数内，将 $M$ 的固定系数缩小即可。低频误差为 $O(T^{-3/4}M^3r^j)$，解析修正为 $O(a_Tr^j)$。在高度极限后令相对网格趋零，即得上述局部概率。[第三章的 Vaaler 界](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-4-3)

## 正交平均的两个矩与逆向增益

沿用[逐起点等均值判据](appendix-a-native-transverse-probe-resolution.md#mirror-arc-all-starts-even-readout)，以下检验二阶矩和反演稳定性。

<a id="mirror-arc-two-moments-all-starts"></a>

**若同一只表既记平均值也记波动，一次和两次正交还会处处等价吗？** `MODEL` 在[各起点共用同一读数的实验](appendix-a-native-transverse-probe-resolution.md#mirror-arc-all-starts-even-readout)中，用同一个连续实值仪表 $f$ 测终点，重复制备以估计均值和方差。固定起点后分别做一步与两步实验。若在每个起点两项统计都相同，$f$ 必为常数。因此任一非常数连续读数，在某个起点可以通过均值或方差揭示多走的一步。

`ARGUED` 设两个均值处处相同。由一步、两步赤道平均的奇偶判据，$f=c+h$，其中 $h(-x)=-h(x)$。方差也处处相同时，二阶原点矩处处相同，所以同一判据还要求 $f^2$ 的偶部为常数。直接计算，该偶部是 $c^2+h(x)^2$。若 $h$ 在某点非零，沿一条连接该点与对径点的弧，连续性迫使 $h$ 过零；这与 $h^2$ 为正的常数矛盾。故 $h$ 恒为零。这个论证只用两个矩，也就适用于要求整个读数分布相同的实验。

若观察者只保留一个不连续的方向比特，结果会变。按照固定坐标顺序，取单位四元数第一个非零坐标的正负号 $\sigma(x)$，则 $\sigma(-x)=-\sigma(x)$ 处处成立。一步与两步的终点分布各自对径对称，故在每个起点，两种路线的读数都在 $+1,-1$ 各占一半。这个符号切片给出全分布等价的非常数仪表，也指出上述连续性条件的作用。

<a id="mirror-arc-exact-triad-prime-fourth-gap"></a>

**三个正交窗都已安装，哪一条隐藏轴最难与均匀球面区分？** `ARGUED` 在[三窗实验](appendix-a-native-transverse-probe-resolution.md#measurement-arc-three-windows-test-hidden-prime-axis)中，用 $w_i$ 表示隐藏单位轴沿第 $i$ 个窗的坐标平方，$p(w)=(-3+30w-35w^2)/10$ 表示该窗的四次矩偏差。观察者记录三窗中最大的绝对差。令

$$
u=\frac{11-2\sqrt{11}}{35},\qquad v=1-2u,\qquad e_*=p(u)\simeq0.01981144 .
$$

方程 $p(u)+p(1-2u)=0$ 化为 $175u^2-110u+11=0$，取较小根可得 $p(v)=-e_*$。任何满足 $|p(w)|<e_*$ 的坐标都必须满足 $w<u$ 或 $1/2<w<v$。这是因为 $p$ 在 $[u,1/2]$ 上为凹函数，且 $p(1/2)>p(u)$；在 $[v,1]$ 上它从 $-e_*$ 严格下降。三坐标之和为一，所以至多一个大于 $1/2$。若三个偏差的绝对值都严格小于 $e_*$，坐标和就严格小于 $2u+v=1$，矛盾。取隐藏轴 $(\sqrt u,\sqrt u,\sqrt v)$ 则三个偏差恰为 $(e_*,e_*,-e_*)$。

所以 $e_*$ 就是最坏朝向的精确四次矩间距。若每窗实测误差的绝对值至多为 $\eta$，两种模型的可能读数在所有轴向上都分离的充要条件是 $2\eta<e_*$。达到等号时，最坏朝向与均匀模型的两组三窗读数的逐坐标中点可由双方同时产生。

<a id="mirror-arc-one-two-orthogonal-inverse-gain"></a>

**正交平均在哪个方向压低误差，反过来重建时又会把误差放大多少？** `MODEL` 在[一步与两步端点平均](appendix-a-native-transverse-probe-resolution.md#mirror-arc-all-starts-even-readout)中，将各起点上的平均差记为 $D=(P-P^2)f$。用归一化球面测度的 $L^2$ 范数度量覆盖全部起点的观测误差。求解对象是无常数项的偶读数，球谐最高次数为给定偶数 $N\ge2$。这样可以逐阶由 $D$ 恢复 $f$。

`ARGUED` 在正偶数阶 $n$ 上，写 $\lambda_n=(-1)^{n/2}/(n+1)$，则平均差的幅度乘数为 $a_n=|\lambda_n(1-\lambda_n)|$。正向计算的最坏放大系数是 $4/9$，由二阶谐波达到。反向计算的精确误差放大系数是 $1/\min_{2\le n\le N,\ n\ {\rm even}} a_n$。当 $N=2$ 时为 $9/4$。当 $N=4j$ 或 $4j+2$ 且 $j\ge1$ 时为 $(4j+1)^2/(4j)$。所以把分辨率从四阶提高到六阶，最坏逆误差系数仍为 $25/4$；提高到八阶才增为 $81/8$。

具体地，对 $n=4j>0$ 有 $a_n=n/(n+1)^2$，而 $a_{n+2}=(n+4)/(n+3)^2$。后者减前者的分子在通分后恰为 $4$。各组首项 $n/(n+1)^2$ 随 $n\ge4$ 严格下降；二阶项单独为 $4/9$，所有更高项均较小。不同阶在 $L^2$ 中正交，故单独取达到极值的那一阶就是锋利例子。这里线性平均压低输入扰动。要求从平均差复原更细的空间变化，才产生随带宽增长的逆误差。

<a id="mirror-arc-quarter-turn-detector-resolution"></a>

**一次和两次正交的平均读数只差一点，观察切面可以有多大的方向差异？** `MODEL` 在[全起点赤道采样实验](appendix-a-native-transverse-probe-resolution.md#mirror-arc-all-starts-even-readout)中，每个起点 $p\in S^3$ 都产生两个平均数。令 $g$ 为同一端点读数的偶部减去球面均值，令 $Dg=(P-P^2)g$ 为两次实验的均值之差。以下的误差取所有起点上的归一化均方根。以 $g_d$ 表示 $g$ 的 $d$ 次球谐分量，记 $\|g\|_{H^{-1}}^2=\sum_{d\ge2}\|g_d\|_2^2/(d+1)^2$。这是单位三维球面上由 $1-\Delta$ 定出的标准范数。

`ARGUED` 均值差恰好控制一个负阶导数范数，最佳上下界为

$$
\frac45\|g\|_{H^{-1}}\ \le\ \|Dg\|_2\ \le\ \frac43\|g\|_{H^{-1}}.
$$

事实上，在 $d=2r$ 阶，令 $n=d+1$，一步采样的乘子是 $\lambda=(-1)^r/n$，故 $D$ 的乘子绝对值为 $(1-\lambda)/n$。在所有正偶阶，$1-\lambda$ 的最小值为 $4/5$，最大值为 $4/3$，分别在四阶和二阶取到。对正交分量平方求和即得双界。若只限制 $\|g\|_2=1$，可逐次选取越来越高阶的单个偶球谐，使 $\|Dg\|_2$ 趋零。

若仪器限定最高偶阶，[有限带宽的反演界](#mirror-arc-one-two-orthogonal-inverse-gain)给出该频带内从均值差恢复偶部的最佳误差放大系数。

## 两拍门的返回协议与相干端口

<a id="mirror-arc-prime-clocks-reused-trigram-returns"></a>

**同一个黎曼零点驱动两拍六十四门时，交换左右卦能使什么返回原位？** `MODEL` 取书中[冻结的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)，对正纵坐标 $\gamma$ 和最小的十二个素数 $p=2,3,\ldots,37$ 记录符号 $2(\lfloor\gamma\log(p)/\pi\rfloor\bmod2)-1$。从小到大每三个素数一组，依次给出四个三爻旋子 $L,R,U,V$；每组三个符号 $(a,b,c)$ 编为 $(1+ai+bj+ck)/2$。从 $q=1$ 起，两拍各作一次[原生双侧门](appendix-a-complementary-calibration-design.md#mirror-arc-native-fractional-clock-gate-law) $q\mapsto lqr^{-1}$。第一拍地址为 $(L,R)$。观察三个返回条件，即射影标签落回单位元所在的四元陪集 $H$，射影标签为 $[1]$，以及带符号旋子恰为 $+1$。两个门拍各占一个程序时钟节拍。

| 第二拍地址 | 等权地址中三个返回频数（分母 4096） | 前 128 个正纵标中的三个返回频数 |
| --- | --- | --- |
| $(U,V)$ | $1536,\ 384,\ 240$ | $48,\ 11,\ 6$ |
| $(L,V)$ | $1024,\ 256,\ 64$ | $35,\ 10,\ 1$ |
| $(L,R)$ | $2048,\ 512,\ 512$ | $62,\ 11,\ 11$ |
| $(R,L)$ | $4096,\ 1024,\ 1024$ | $128,\ 24,\ 24$ |

`ARGUED` 第一列计数遍历全部 $8^4$ 个四元组，未用到的旋子也照常遍历。若第二拍为 $(A,B)$，用整数四元数乘出 $W=(2A)(2L)\overline{(2R)}\,\overline{(2B)}$，实际旋子为 $W/16$。三个条件分别是 $W$ 恰有一个非零坐标、三个虚坐标全零、$W=(16,0,0,0)$。第二列只将循环输入改为按纵标递增、按解析重数计的前 128 个零点。用 128 位区间算术调用 `acb.zeta_zeros(1, 129)`，第 128、129 个纵标分居 284 两侧，逐个验证上式全部整数部唯一。在[素数钟联合等分布](appendix-g-finite-clock-calibration.md#mirror-arc-proper-time-prime-snapshot-probability)中，地址由十二维环面的半开半周期盒给出，边界为零测集。因此除以 4096 的计数也是沿正零点的极限频率。[零点区间函数](https://python-flint.readthedocs.io/en/latest/acb.html#flint.acb.zeta_zeros)

交换地址的两拍输出为交换子 $RLR^{-1}L^{-1}$。三个陪集组成交换群 $A_4/H$，故陪集必返回。精确旋子等于 $+1$ 需要两个三爻旋子可交换，即其虚部向量平行。对每个 $L$，八种 $R$ 中恰有两种满足这一条件。要得到 $-1$ 则须反交换；两旋子的实部均为 $1/2$，反交换会要求两个虚部互为相反数，这时乘积恰为 $1$。所以在交换地址协议中，射影恒等与带符号恒等同时发生。粗测陪集时每次都闭合，精测旋子时等权地址中只有四分之一闭合。

在实验仓库根目录运行 `python3 experiments/ch39-omega-research/replay/trigram-prime-clock-returns.py`，即可用整数重算四种两拍地址的三列返回计数、共轭端点的全部差向量，以及最优单轴探针的最小间距。安装 `python-flint==0.8.*` 后，在同一命令末尾加上 `--zeros`，即可用 128 位区间运算逐行重算前 128 个正零点的返回计数，并给出两种平滑抽样方案的平均返回概率区间。[复算源码](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/trigram-prime-clock-returns.py)

<a id="mirror-arc-swapped-gates-dark-port"></a>

**每条路径都走两拍时，64 种门地址能在同一个探测端口完全相消吗？** `MODEL` 取[交换两拍地址](#mirror-arc-prime-clocks-reused-trigram-returns)得到的旋子 $C(L,R)=RLR^{-1}L^{-1}$。给每一行独立的正交地址标签 $|j\rangle$；给七种实际末态 $1,\pm i,\pm j,\pm k$ 配置正交的计算寄存器标签 $|C_j\rangle$。从 $N$ 行等幅叠加出发，规定路径相位 $w_j=\pm1$，末态为 $N^{-1/2}\sum_j w_j|j\rangle|C_j\rangle$。现在对地址寄存器投影到等幅态 $N^{-1/2}\sum_j|j\rangle$，将投影成功记作一次探测。64 个等权地址取 $N=64$；用零点驱动时，每个正纵标保留自己的行号，包括地址相同的行。

`ARGUED` 设 $n_q$ 为终止在 $q$ 的行数，$b_q=\sum_{j:C_j=q} w_j$。未归一化的成功振幅为 $\sum_q (b_q/N)|q\rangle$，探测概率为 $\sum_q b_q^2/N^2$。绕过地址投影、只测末端寄存器时，读到 $q$ 的概率为 $n_q/N$。各条路径的门拍数相同时，这两套读数仍依赖记录和相位协议。

固定标签顺序 $(1,+i,-i,+j,-j,+k,-k)$。对 64 个地址逐一做四元数乘法，计数 $n_q=(16,8,8,8,8,8,8)$。全部相位取正时，地址投影成功率为 $5/32$；成功子样本中末态为 $1$ 的概率为 $2/5$。改取左右三爻的六个虚部符号之积为 $w_j$，七个 $b_q$ 全部为零，投影端口完全变暗。可用同一循环核对，把每对三爻的符号积累加到其交换子的标签即可。

改用前 128 个正纵标经前六个素数编出的地址，$n_q=(24,16,25,21,18,9,15)$。各符号相乘时得到 $b_q=(-2,6,-1,-1,2,1,-9)$，投影成功概率为 $1/128$。全部相位取正则为 $79/512$。这是一项明确指定等幅制备、相位及投影的有限路径求和；把相同的读数对应到实际时空探测器，需要给出实施这些操作的物理过程。
