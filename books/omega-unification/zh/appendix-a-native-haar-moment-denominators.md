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

返回[原生门制备](appendix-a-rational-orthogonal-gates.md#ou-s3-native-haar-moment-denominators)。
