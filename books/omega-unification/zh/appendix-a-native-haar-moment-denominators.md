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
