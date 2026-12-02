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

::: {.problem #prob-ou-native-two-label-sixth-moment title="一次双侧制备的最少新增标签"}
从 $1$ 出发，保留原八枚标签，两侧加入相同的有理单位旋子，且 $p(a,b)=p(b,a)$。恰加两枚能否精确实现完整 Haar 六次矩？若不能，三枚是否足够？
:::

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

## 二项式矩与等权制备次数 {#haar-count-padic-binomial}

`ARGUED` 设 $N$ 项等权表精确积分旋转矩阵元中次数至多 $B$ 的多项式。有理闭路的矩阵元属于 $\mathbb Z[1/5]$，取奇素数 $p\ne5$。固定 $m=2$ 的圆角闭路取 $K=F'=\mathbb Q(\sqrt{3},\sqrt{14},\sqrt{1+s^2})$，其中 $s$ 为该圆角的正弦参数。其矩阵元属于 $\mathcal O_K[1/D]$，$D=5^4\cdot2251879892501^8$。取在此八次多二次域中完全分裂且 $p\nmid 2D$ 的素数，通过嵌入 $K\hookrightarrow\mathbb Q_p$ 计算。两种情形下，$x=(1+R_{33})/2$ 在每个节点都属于 $\mathbb Z_p$，而在 Haar 测度下均匀分布于 $[0,1]$。[固定圆角的参数与分母](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-rounded-gyroscope-words)

二项式多项式 $\binom{x}{k}$ 在非负整数上取整数值，由稠密性与连续性，它把 $\mathbb Z_p$ 映入 $\mathbb Z_p$。设 $c_k=\int_0^1\binom{x}{k}\,dx$。将 $(1+t)^x$ 逐项积分得

$$
\sum_{k\ge0}c_kt^k=\frac{t}{\log(1+t)}
=\left(1+\sum_{j\ge1}\frac{(-1)^j}{j+1}t^j\right)^{-1}.
$$

对 $j\ge1$，有 $v_p(j+1)\le j/(p-1)$，等号仅在 $j=p-1$ 时成立。事实上，若 $a=v_p(j+1)>0$，则 $j\ge p^a-1\ge a(p-1)$，后一不等式在 $a>1$ 时严格。展开倒数，次数为 $k$ 的每个乘积项的赋值都至少是 $-k/(p-1)$。当 $k=b(p-1)$ 时，只有取 $b$ 个次数 $p-1$ 的因子达到此值，故 $v_p(c_{b(p-1)})=-b$。取 $b=\lfloor B/(p-1)\rfloor$。精确性使 $Nc_{b(p-1)}$ 等于节点上 $p$-进整数值之和，因而

$$
v_p(N)\ge\left\lfloor\frac{B}{p-1}\right\rfloor .
$$

这是该坐标中次数至多 $B$ 的整值多项式能检出的最大分母指数。将有理矩泛函按 $\mathbb Q_p$ 线性延拓。若 $f\in\mathbb Q_p[x]$ 在 $\mathbb Z_p$ 上取整，则其 Newton 展开中 $\binom{x}{k}$ 的系数为前向差分 $(\Delta^k f)(0)\in\mathbb Z_p$。对 $k\le B$，$v_p(c_k)\ge-b$，而上面的单个二项式达到等号。

将各素数的指数乘以 $\log p$ 后求和。舍去下取整至多损失 $\sum_{p\le B+1}\log p=O(B)$。有理情形去掉 $2,5$ 后，$\sum_{p\le B+1}\log p/(p-1)=\log B+O(1)$ 仍成立。圆角情形的三个独立二次特征同时取值 $1$ 的剩余类，占固定导子模数下既约剩余类的 $1/8$。对这些类用算术级数素数定理并作分部求和，略去 $p\mid 2D$ 后，同一加权和为 $\tfrac{1}{8}\log B+O_{K,D}(1)$。因此两种制备次数分别满足

$$
\begin{aligned}
\log N &\ge B\log B-O(B) && \text{（有理闭路）},\\
\log N &\ge \tfrac{1}{8} B\log B-O_{K,D}(B) && \text{（固定圆角闭路）}.
\end{aligned}
$$

这些算术下界无须假设 RH。对上述同钟比较，整数带宽 $L\ge2$ 时取 $B=2L$，因为次数至多 $B$ 的矩阵元多项式属于 $V_B$。[能量精确性与前缀矩](appendix-a-rational-orthogonal-gates.md#ou-s3-native-exact-energy-moments) · [经典素数计数估计](https://dlmf.nist.gov/27.12)

## 固定字长制备的同余障碍 {#haar-count-fixed-depth}

`ARGUED` 在有理闭路对的共同底点标架中，设 $g,h$ 为其旋转矩阵。取 $P=\begin{pmatrix}0&1&0\\0&0&1\\1&0&0\end{pmatrix}$。在 $\mathbb Z[1/5]$ 中代入两条闭路的四元数即可得到

$$
g\equiv\begin{pmatrix}0&3&0\\0&0&3\\1&0&0\end{pmatrix},\quad
h\equiv\begin{pmatrix}0&1&0\\0&0&3\\3&0&0\end{pmatrix}\pmod4,
\qquad g\equiv h\equiv P\pmod3.
$$

因此对任一长度恰为 $n$ 的正向词，其旋转 $X$ 满足 $Y=XP^{-n}$ 模 $4$ 为对角符号矩阵，且 $Y\equiv I\pmod3$。设由这类词组成的等权列表有 $N$ 项，可含重复，并精确积分 $V_{2J}$，其中 $J\ge1$。

右乘 $P^{-n}$ 保持 Haar 测度及 $V_{2J}$，故可直接检验 $Y$ 的矩。其非对角元均为 $4$ 的倍数，对角元为奇数。两列的正交关系给出 $Y_{12}+Y_{21}\equiv0\pmod8$，且 $2Y_{21}\equiv0\pmod8$，故 $T=(Y_{12}-Y_{21})/8$ 在节点上属于 $\mathbb Z_2$。Haar 测度下，$Y_{12}-Y_{21}=\pm4wz$，其中 $(w,x,y,z)$ 为 $S^3$ 上的均匀单位四元数。$T$ 的奇次矩为零，对偶数 $k$，球面矩公式给出

$$
M_k=\int T^k\,d\mu=\frac{((k-1)!!)^2}{2^{2k}(k+1)!},
\qquad v_2(M_k)=s_2(k)-3k .
$$

这里 $s_2(k)$ 为二进制数位和，$v_2(k!)=k-s_2(k)$，且偶数 $k$ 的 $k+1$ 为奇数。每加一，数位和至多增加一，因此非零矩的赋值随偶数次数严格递减。降阶乘 $(2J)!\binom{T}{2J}$ 首一且系数为整数，积分后仅最高次项达到最低赋值。除以 $(2J)!$，再用 $s_2(2J)=s_2(J)$，得到

$$
v_2\left(\int\binom{T}{2J}\,d\mu\right)=-8J+2s_2(J),
\qquad v_2(N)\ge8J-2s_2(J).
$$

在素数 $3$ 处，第三列的单位长度给出 $(Y_{33}-1)(Y_{33}+1)=-Y_{13}^2-Y_{23}^2$。因 $Y\equiv I\pmod3$，右端是 $9$ 的倍数，而 $Y_{33}+1$ 是单位。因此 $U=(Y_{33}-1)/9$ 在节点上属于 $\mathbb Z_3$。Haar 测度下 $U$ 均匀分布在 $[a,0]$ 上，其中 $a=-2/9$，其 $j$ 次矩为 $a^j/(j+1)$。

为比较 $k!\binom{U}{k}$ 各项积分的赋值，令 $E_d(k)$ 为 $0,\ldots,k-1$ 的 $d$ 次初等对称和。由 $E_0=1$ 和 $E_d(k+1)-E_d(k)=kE_{d-1}(k)$ 归纳可知，$E_d$ 是次数至多 $2d$ 的多项式。它在非负整数上取整数值，Newton 展开系数均为整数，故 $(2d)!E_d(X)\in\mathbb Z[X]$。当 $d\ge1$ 时，$E_d(d-1)=0$，所以此整系数多项式含因子 $X-d+1$。代入 $X=k$ 即可控制每个低次项的分母。对 $1\le d\le k$，

$$
\begin{aligned}
v_3\left(E_d(k)\frac{a^{k-d}}{k-d+1}\right)
 &\ge -2(k-d)-v_3((2d)!)\\
 &> -2k \ge v_3\left(\frac{a^k}{k+1}\right),
\end{aligned}
$$

其中 $v_3((2d)!)=\sum_{i\ge1}\lfloor 2d/3^i\rfloor\le d<2d$。因此只有最高次项达到最低赋值。除以 $k!$ 后，二项式矩的赋值恰为 $-2k-v_3((k+1)!)$。取 $k=2J$，节点处整值给出

$$
v_3(N)\ge4J+v_3((2J+1)!).
$$

在次数至多 $2J$ 的范围内，这两个指数分别对 $T$ 和 $U$ 的一元整值测试最优。对 $T$，任一较低次数降阶乘的非零幂矩赋值均高于 $v_2(M_{2J})$，所除阶乘的赋值至多为 $v_2((2J)!)$。对 $U$，二项式矩的分母指数随次数严格递增。两处均可用 Newton 展开推广到所有相应的一元整值多项式。对同一份有理前缀表，两个指数可与所有 $p\notin\{2,3,5\}$ 的二项式矩整除界同时使用。若比较能量在整数带宽 $L\ge2$ 满足前述精确性条件，则取 $J=L$。[二项式矩与等权制备次数](#haar-count-padic-binomial)

由临界线定理与纵坐标等分布，高度 $T$ 的门字律与深度 $n$ 的公平选路律的总变差至多为 $C_{\mathrm{RH}}(2^n+1)/\log T$。在门字律适用范围内，若该误差小于 $2^{-n}$，则每个指定的深度 $n$ 词都有零点纵坐标代表。上述整除条件仍适用于从这些词中组成的精确等权列表。[有限高度门字律](ch03-s04-poisson-preparations-and-clock-readouts.md)

返回[原生门制备](appendix-a-rational-orthogonal-gates.md#ou-s3-native-haar-moment-denominators)。
