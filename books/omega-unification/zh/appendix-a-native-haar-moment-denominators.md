# 等权原生门的 Haar 矩分母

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
