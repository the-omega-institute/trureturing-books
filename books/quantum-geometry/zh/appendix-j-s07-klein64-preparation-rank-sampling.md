# J.7 在圆盘与椭圆中采样制备秩 {#sec-klein64-preparation-rank-sampling}

双叶信道每走一步，就把相干坐标乘以保留率，把两叶的权重差反号。在输入开圆盘中，等权选取最小公分母恰为 $D$ 的点并映到输出椭圆。当 $D$ 趋于无穷时，需要秩二输入的点占 $1/3$。下面的直接输出实验固定累计保留率为 $r^n=1/2$，在严格输出椭圆中对每个最小公分母恰为 $D$ 的点各取一次，得到三个分母窗口的极限 $1/12$、$19/36$ 与 $5/12$。二进网格提供另一项对照。其中两步的 $17/24$ 使用累计保留率 $1/4$，是另一种采样实验。[§39.11.3 的信道公式](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-3)

## 从径向余量读出制备秩 {#sec-klein64-rank-predicate}

用 $S(x,z)=\tfrac12\begin{pmatrix}1+z&x\\x&1-z\end{pmatrix}$ 表示两叶的边缘态。取有理保留率 $0<r\le1$ 和整数深度 $n\ge1$。均匀双叶信道丢掉门标签后，输入坐标 $(x,z)$ 给出输出 $(X,Z)=(r^n x,(-1)^n z)$，完整输出矩阵为 $S(X,Z)\otimes I_4/4$。制备秩指给出这个完整输出的实有理半正定迹一输入的最小矩阵秩。把 $S(x,z)$ 嵌入每叶各取同一个基坐标所张成的二维空间，就得到秩至多二的有理输入。秩一是否可行，由 $1-x^2-z^2$ 能否写成三个有理数平方之和决定。正保留率下，给定输出就唯一确定这项余量。[有理纯态可达性与完全退相干](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#prop-ch39-klein64-rational-pure-reachability)

**每叶需要几个有理坐标？** 保持双叶的归一化格拉姆读出，只把每叶的载荷坐标数从四改为正整数 $k$（下面的命题也列出退化的 $k=0$：没有坐标时读不出任何点）。对输入的载荷坐标取偏迹，得到双叶边缘态 $S(x,z)$，输出仍将坐标缩放为 $(X,Z)=(r^n x,(-1)^n z)$，再写成 $S(X,Z)\otimes I_k/k$。记径向余量为 $\Delta=1-x^2-z^2$。制备像在输入闭圆盘上比较，而旋转提升作用于输出矩阵的整个仿射平面，即同一有理正交矩阵须对平面中所有点实现给定旋转。

::: {.proposition #prop-ch39-klein64-payload-multiplicity title="每叶载荷坐标数与有理秩一像" lean="D5/S3/Quantum/AURICOmega/RationalPreparation/Klein64PayloadGramImage.pure_image_classification"}
设 $k\ge0$ 为每叶的有理载荷坐标数。对有理数 $x,z$，存在 $a,b\in\mathbb Q^k$，使 $L=\|a\|^2+\|b\|^2>0$，且格拉姆读出为 $x=2a\cdot b/L$、$z=(\|a\|^2-\|b\|^2)/L$，当且仅当下表的条件成立。这时称 $(x,z)$ 可用每叶 $k$ 个坐标秩一制备。

| 每叶坐标数 $k$ | 秩一制备条件 |
| --- | --- |
| $0$ | 不可制备 |
| $1$ | $\Delta=0$ |
| $2$ | $\Delta$ 是一个有理平方 |
| $3$ | $\Delta$ 是三个有理平方之和 |
| $4$ | $\Delta$ 是三个有理平方之和 |
| $k\ge5$ | $x^2+z^2\le1$ |
:::

::: {.proof #pf-ch39-klein64-payload-multiplicity}
有理秩一输入是非零有理列 $(a,b)$ 的归一化外积。取矩阵的任一非零列即可得到这条有理像线。对 $a,b\in\mathbb Q^k$，令 $L=\|a\|^2+\|b\|^2$。格拉姆读出给出 $x=2a\cdot b/L$、$z=(\|a\|^2-\|b\|^2)/L$，故
$$
\Delta=\frac{4}{L^2}\bigl(\|a\|^2\|b\|^2-(a\cdot b)^2\bigr).
$$
在 $k=1$ 时括号为零，在 $k=2$ 时它是二维行列式的平方。反过来，若 $z>-1$，分别取 $(a,b)=(1,x/(1+z))$，或取 $a=(1,0)$、$b=(x,s)/(1+z)$，其中 $s^2=\Delta$，代入即可。负极点 $(0,-1)$ 在每个 $k\ge1$ 都可取 $a=0$、$b=e_1$。

在 $k=3$ 时，$u=2(a\times b)/L$ 的三个坐标给出 $\Delta=\|u\|^2$。反过来，若 $z>-1$，给定这样的有理 $u$，取非零有理向量 $a\perp u$，令 $b=(xa+u\times a)/(1+z)$。于是 $a\cdot b=x\|a\|^2/(1+z)$，且 $\|b\|^2=(1-z)\|a\|^2/(1+z)$，恢复所求读数。比如在 $(x,z)=(1/2,0)$，取 $u=(1,1,1)/2$、$a=(1,-1,0)$，叉积公式给出 $b=(1,0,-1)$。余量 $3/4$ 是三个 $(1/2)^2$ 之和，却不是有理平方，因而把三、四坐标与一、二坐标区分开来。

在 $k=4$ 时，直接用上文引用的秩一可达性定理。取 $r=1$、深度二，输出坐标就是 $(x,z)$，定理恰给出三平方判据。对 $k\ge5$，由 Lagrange 四平方定理，若 $\Delta=p/q$（$p\ge0,q>0$），将整数 $pq$ 的四平方表示除以 $q^2$，便得 $\Delta=\sum_{j=1}^4 u_j^2$。若 $z>-1$，取 $a=e_1$、$b=(x,u_1,u_2,u_3,u_4,0,\ldots)/(1+z)$ 即可。在 $(x,z)=(0,1/4)$，余量 $15/16$ 是四个平方 $(3/4)^2+(1/2)^2+(1/4)^2+(1/4)^2$，但由下文的整数禁形判据，$15\equiv7\pmod 8$ 排除三个有理平方。由此 $k\ge5$ 的像严格更大。$k=0$ 时格拉姆矩阵为零，读不出点。完整证明由 Lean 内核检查。
:::

**整平面的旋转提升。** 冻结定理 [`liftsRotation_iff`](lean:D5/S3/Quantum/AURICOmega/OutputPlane/Klein64PayloadRotationLift.liftsRotation_iff) 给出：每叶 $k\ge1$ 个坐标时，坐标列上的有理线性变换 $(Z,X)\mapsto(cZ-sX,sZ+cX)$ 可由同一个有理正交矩阵在整个输出平面上实现，当且仅当 $c^2+s^2=1$，并且 $k$ 为偶数或 $2(1+c)$ 是有理平方。构造如下（手工推导，与 Lean 证明的路线不必相同）。记 $v=Z+iX$、$B(v)=\begin{pmatrix}Z&X\\X&-Z\end{pmatrix}$。给定有理旋转 $\rho=c+is$（$c^2+s^2=1$），令 $H$ 为复数乘法 $1+\rho$ 的有理矩阵，当 $\rho=-1$ 时改用乘法 $i$。于是 $H^TH=dI_2$，其中 $d=2(1+c)$ 或在 $\rho=-1$ 时为 $1$。直接代入可得 $HB(v)H^{-1}=B(\rho v)$。任何提升除去 $H\otimes I_k$ 后须同时与 $B(1)\otimes I_k$ 和 $B(i)\otimes I_k$ 交换。前者迫使两块之间的非对角块为零，后者迫使两个对角块相等。因此提升必为 $H\otimes C$，正交条件为 $C^TC=d^{-1}I_k$。偶数 $k$ 可用 $k/2$ 个 $H/d$ 作 $C$ 的对角块。奇数 $k$ 时，$(\det C)^2=d^{-k}$ 迫使 $d$ 是有理平方，此时标量矩阵 $C=I_k/\sqrt d$ 即可。四分之一转 $\rho=i$ 给出 $d=2$，故每个奇数 $k$ 都缺少这一整平面的旋转提升。

**为什么是四个坐标（手工推导）。** 偶数 $k$ 能提升每个有理旋转，奇数 $k$ 连四分之一转也不能。冻结定理 [`samePureImage_iff`](lean:D5/S3/Quantum/AURICOmega/RationalPreparation/Klein64PayloadGramImage.samePureImage_iff) 说，秩一像与四坐标的秩一像相同的重数恰为 $k=3$ 与 $k=4$。因此，秩一像与四坐标相同且每个有理旋转都可提升的唯一重数是 $k=4$。

圆周上的有理点余量为零，制备秩都是一。以下计数取开圆盘及其对应的开椭圆。完全退相干时 $r=0$，可达域缩为闭线段 $X=0, |Z|\le1$，连端点在内的每个有理输出都可由秩一制备。这时制备秩二的点集为空，椭圆上的采样定律只用于 $r>0$。

若 $(x,z)=(a/T,b/T)$，其中 $a,b$ 为整数、$T$ 为正整数，则开圆盘内的余量为 $C/T^2$，其中 $C=T^2-a^2-b^2>0$。制备秩为二恰在 $C=4^j(8m+7)$（$j,m\ge0$）时发生。对其他正整数 $C$，Legendre 三平方定理给出整数平方表示，除以 $T^2$ 即得所需的有理表示。反过来，若 $C/T^2$ 有有理表示，清分母得 $L^2 C$ 是三个整数平方之和，其中 $L$ 是正整数。乘以 $L^2$ 保持禁形，因为 $L=2^t u$ 且 $u$ 为奇数时，$u^2\equiv1\pmod 8$，而 $4^t$ 只改变四的幂次。若禁形是三个整数平方之和，模四迫使三项的底数在每次除以四时都为偶数。除尽四的幂后，三个平方的模八余数 $0,1,4$ 无法加出 $7$。因此这个判据适用于任意共同分母。[Steve Fan, *On Geometric Proofs of Theorems on Sums of Squares*, Theorem 5.1](https://stvfan.github.io/files/expositions/On%20Geometric%20Proofs%20of%20Theorems%20on%20Sums%20of%20Squares.pdf#page=6)

## 由两个输出确定保留率 {#sec-klein64-sharp-retention-identification}

给定两个精确的目标坐标对 $(X,Z)$，问哪个有效保留率 $m$ 允许两个目标各自用每叶两个有理坐标纯制备。

::: {.theorem #thm-klein64-sharp-retention-identification title="由两个输出确定保留率" status="written-proof" proof="pf-klein64-sharp-retention-identification" repository="https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/6dd4c8799bded2bd9069e6ad085e9e5aa62173bc" source="simultaneous-retention-effective.md, Two strict outputs suffice, and this number is minimal" request="https://github.com/the-omega-institute/trureturing-requests/issues/1627"}
对任意有理数 $0<m_*\le1$，令
$$
(X_1,Z_1)=\left(\frac{25m_*}{33},\frac{8}{33}\right),
\qquad
(X_2,Z_2)=\left(\frac{3m_*}{5},0\right).
$$
对有理数 $m\in(0,1]$，记 $\Delta_i(m)=1-(X_i/m)^2-Z_i^2$。两个目标分别允许各自的每叶两个坐标有理纯制备，且共用有理有效保留率 $m$，当且仅当 $m=m_*$。此时两个亏量均为正。若单个目标在某个有理保留率下有正亏量的此类制备，则它在无穷多个有理保留率下均有正亏量的此类制备。
:::

::: {.proof #pf-klein64-sharp-retention-identification}
置 $t=1/m$、$t_*=1/m_*$，并令 $s=t/t_*=m_*/m$。由[载荷坐标判据](#prop-ch39-klein64-payload-multiplicity)，两个制备条件等价于
$$
\frac{41}{25}-s^2
\quad\text{和}\quad
\frac{25}{9}-s^2
$$
都是有理平方，可以为零。在 $s=1$ 时，它们的正平方根分别为 $4/5$ 和 $4/3$，所以两亏量的正平方根分别为 $20/33$ 和 $4/5$。

反过来，令 $x=225s^2$。两个平方条件说明 $x$、$369-x$ 和 $625-x$ 都是有理数平方，因而其乘积的平方根给出曲线
$$
D:\qquad Y^2=x(x-369)(x-625)
$$
上的有理纵坐标 $Y$。固定源文的「Two strict outputs suffice, and this number is minimal」一节通过二次同源下降证明该曲线秩为零。作可逆换元 $x=4U+333$、$Y=8V+4U+4$，得到
$$
V^2+UV+V=U^3+U^2-6170U+54695.
$$
LMFDB 1230.f6 独立记录该方程的秩为零、挠群为 $\mathbb Z/2\mathbb Z\oplus\mathbb Z/4\mathbb Z$，故恰有八个有理点。在原坐标中逐点代入即可验证这八个点。
$$
D(\mathbb Q)=\{\infty,(0,0),(369,0),(625,0),(225,\pm3600),(1025,\pm16400)\}。
$$

物理范围 $m\in(0,1]$ 对应 $s\ge m_*>0$，因此 $x\ge225m_*^2>0$。取正平方根，逆式为 $m=15m_*/\sqrt{x}$。平方条件还给出 $x\le369$。整数 $369$ 介于 $19^2$ 和 $20^2$ 之间，故没有有理平方根。唯一留下的是 $x=225$，给出 $s=1$，即 $m=m_*$。

对一个 $X\ne0$ 的严格内部目标，令 $A=(1-Z^2)/X^2$，并令 $y^2=(1-(X/m)^2-Z^2)/X^2$。有理保留率对应于 $t=1/m\ge1$ 上的圆 $t^2+y^2=A$ 的有理点。严格内部的有理点满足 $y\ne0$，过该点作有理斜率直线，第二个交点给出圆上稠密的有理点。由于 $y\ne0$，附近有一段圆弧的 $t$ 大于原值。取这段弧上无穷多个不同的有理 $t$，便得到无穷多个严格可制备的保留率。若 $X=0$，亏量与 $m$ 无关，因而直接得到无穷多个有理保留率。

[固定书面源文](https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/6dd4c8799bded2bd9069e6ad085e9e5aa62173bc#file-simultaneous-retention-effective-md) · [LMFDB 独立记录](https://www.lmfdb.org/EllipticCurve/Q/1230/f/6)
:::

## 先选输入分母 {#sec-klein64-input-denominator}

::: {.proposition #prop-ch39-klein64-exact-denominator-rank title="任意精确输入分母的制备秩二比例" status="written-proof" proof="pf-ch39-klein64-exact-denominator-rank" repository="https://github.com/the-omega-institute/trureturing-books" source="§39.11.3, sampling preparation ranks across denominators" request="https://github.com/the-omega-institute/trureturing-requests/issues/1526"}
固定有理保留率 $0<r\le1$ 与整数深度 $n\ge1$。对每个整数 $D\ge2$，在开单位圆盘上将最小共同分母恰为 $D$ 的有理点各取一次，再将它们送入均匀双叶信道。输出中最小制备秩为二的比例为
$$
\frac13+O\!\left(\frac{\log^2(2D)}{D}\right).
$$
误差常数与 $D,r,n$ 无关。
:::

::: {.proof #pf-ch39-klein64-exact-denominator-rank}
记 $A(T)$ 为开圆盘 $a^2+b^2<T^2$ 的整数点数，$B(T)$ 为其中 $C=T^2-a^2-b^2$ 属于禁形的点数。两者暂时都允许坐标与分母有公因子。在任一固定模数 $d$ 的二元剩余类中，点数是 $\pi T^2/d^2+O_d(T)$。以该类格点为中心铺边长 $d$ 的方格，圆盘与盘内格点所对应方格的并集只在圆周的固定宽度邻域内有差异。该邻域面积为 $O_d(T)$。特别地，$A(T)=\pi T^2+O(T)$。

**奇半径。** 若 $T$ 为奇数，两坐标均奇时 $C\equiv7\pmod8$，贡献 $\pi T^2/4+O(T)$。两坐标均偶时 $C\equiv1$ 或 $5\pmod8$，没有贡献。固定偶数 $b$，考察奇数 $a$。当 $b\equiv2\pmod4$ 时 $C\equiv4\pmod8$，禁形只可能有 $j=1$。当 $4\mid b$ 时 $8\mid C$，禁形只可能有 $j\ge2$。对每个相应的 $j$，条件为
$$
a^2\equiv T^2-b^2-7\cdot4^j\pmod{8\cdot4^j}.
$$
右端模八为一。这在模 $2^s$（$s=3+2j$）下恰有四个根。奇单位的平方映射的核由 $u^2\equiv1$ 的解组成。$u-1$ 与 $u+1$ 中恰有一个只能被二整除一次，所以另一个须被 $2^{s-1}$ 整除，给出 $u\equiv\pm1\pmod{2^{s-1}}$ 的四个模 $2^s$ 解。平方映射的像于是有 $2^{s-3}$ 个元素，正好是所有模八余一的类。每个 $j$ 因而占该行所有整数位置的 $4/(8\cdot4^j)$，各个 $j$ 由 $C$ 的二进赋值区分。两类偶行所用的密度分别为 $1/8$ 和 $\sum_{j\ge2}4/(8\cdot4^j)=1/24$。

把行长 $L_T(b)=2\sqrt{T^2-b^2}$ 在圆盘外延为零。每个剩余类在开区间内的实际计数与行长除以模数相差 $O(1)$，包括端点恰为整数的情形。由于 $0<C\le T^2$，实际指数至多为 $J=\lfloor\log_4(T^2)\rfloor$，故每行只积累 $O(\log(2T))$ 的计数误差。把密度延到无限和至多增加 $O(L_T(b)\,4^{-J})=O(1/T)$。行长函数的总变差为 $4T$，所以在任一模四行类上的行长和是 $\frac14\int_{\mathbb R}L_T(y)\,dy+O(T)=\pi T^2/4+O(T)$。这是把每个采样行的值乘以步距四与相应区间的积分比较，每段误差至多为四倍的该段变差。于是 $a$ 奇、$b$ 偶的贡献为 $(1/8+1/24)\pi T^2/4+O(T\log(2T))$。交换坐标再加一次，混合奇偶总贡献为 $\pi T^2/12+O(T\log(2T))$。合计得 $B(T)=\pi T^2/3+O(T\log(2T))$。

**偶半径。** 两坐标均奇时，$C\equiv2$ 或 $6\pmod8$。恰有一个奇坐标时，$C$ 为奇数，只有偶坐标与 $T$ 同余模四才有 $C\equiv7\pmod8$。这共有四个模四二元剩余类，贡献 $\pi T^2/4+O(T)$。两坐标均偶的点除以二给出半径 $T/2$ 的格点，$C$ 除以四保持判据，所以这一部分恰是 $B(T/2)$。从 $B(T)=\pi T^2/4+B(T/2)+O(T)$ 减去 $\pi T^2/3$，只留下半径减半后的偏差与 $O(T)$。反复减半到 $T$ 的奇数部分，历次线性误差的和为 $O(T)$，加上奇数部分的误差得到同一统一估计。

**精确分母。** $(a/D,b/D)$ 的最小共同分母为 $D/\gcd(a,b,D)$；同时约去公因子就得到该分母，若再缩小，必有某个素因子还能同时约去。用恒等式 $\mathbf 1_{\gcd(a,b,D)=1}=\sum_{e\mid\gcd(a,b,D)}\mu(e)$ 逐点筛选，其中 $\mu$ 是 Möbius 函数。对每个 $e\mid D$，两坐标都被 $e$ 整除的点除以 $e$ 后落在半径 $D/e$ 的开圆盘，原余量分子乘上或除去 $e^2$ 均保持禁形。因此秩二计数为 $\sum_{e\mid D}\mu(e)B(D/e)$，总数为 $\sum_{e\mid D}\mu(e)A(D/e)$。主项使用
$$
J_2(D)=\sum_{e\mid D}\mu(e)(D/e)^2=D^2\prod_{\ell\mid D, \ell\ \mathrm{prime}}(1-\ell^{-2})\ge D^2/\zeta(2).
$$
由 $\sum_{e\mid D}1/e\le1+\log D$，两项误差分别为 $O(D\log^2(2D))$ 与 $O(D\log(2D))$。总数于是有二次量级。对每个 $D\ge2$，样本至少包含 $(1/D,0)$。将秩二计数除以总数即得结论。坐标映射是双射，逐点等权在映射后保持。

[任意分母的原始书面证明](https://github.com/the-omega-institute/trureturing-books/issues/7651#issuecomment-7428589379)
:::

下表为整数枚举。对 $2\le D\le65$，还用三个整数平方的可表示集合逐点核对了禁形判据。表中的两列计数之比给出相应的有限采样频率。

| 精确分母 $D$ | 秩二点数 | 总点数 |
| ---: | ---: | ---: |
| 63 | 3552 | 10856 |
| 64 | 3192 | 9644 |
| 65 | 4176 | 12652 |
| 315 | 86908 | 260580 |
| 1001 | 1013068 | 3040072 |
| 1024 | 823448 | 2470624 |

## 直接选输出分母 {#sec-klein64-output-denominator}

::: {.proposition #prop-ch39-klein64-exact-output-windows title="半保留率输出精确分母的三个极限" status="written-proof" proof="pf-ch39-klein64-exact-output-windows" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.7, direct output sampling" request="https://github.com/the-omega-institute/trureturing-requests/issues/1540"}
固定有理保留率 $0<r\le1$ 与正整数深度 $n$，满足 $r^n=1/2$。在严格输出椭圆 $4X^2+Z^2<1$ 内，将最小共同分母恰为 $D$ 的每个有理点各取一次。记完整八维输出中最小制备秩为二的点所占比例为 $Q_D$。当 $D$ 趋于无穷时，

$$
Q_D=
\begin{cases}
1/12,& D\text{ 为奇数},\\
19/36,& D\equiv2\pmod4,\\
5/12,& 4\mid D
\end{cases}
\quad+O\!\left(\frac{\log^2(2D)}{D}\right).
$$

误差常数对三类分母统一，且与 $r,n$ 无关。整个序列没有极限。
:::

::: {.proof #pf-ch39-klein64-exact-output-windows}
固定 $D$ 后，每个有理输出有唯一一对分子 $(a,b)=(DX,DZ)$。最小共同分母为 $D/\gcd(a,b,D)$，故样本恰好保留满足 $\gcd(a,b,D)=1$ 的点。严格椭圆条件是 $4a^2+b^2<D^2$。经 $r^n=1/2$ 拉回后，输入在共同分母 $D$ 上的两个分子为 $(2a,\pm b)$，所以物理阻碍量为

$$
C=D^2-4a^2-b^2>0
$$

对 $C/D^2$ 应用三平方判据可知，最小制备秩恰为二，当且仅当 $C=4^j(8m+7)$（$j,m$ 为非负整数）。

先作原始格点计数。记 $A_{\rm disk}(T)$、$B_{\rm disk}(T)$ 为严格整数圆盘 $u^2+v^2<T^2$ 的总点数和禁形余量点数，其中 $B_{\rm disk}$ 要求 $T^2-u^2-v^2$ 为上述禁形。记首坐标为偶数的切片为 $A_{\rm half}(T)$、$B_{\rm half}(T)$，写成 $(u,v)=(2a,b)$。于是 $A_{\rm half}(T)=\frac12\pi T^2+O(T)$，而 $B_{\rm half}$ 正是输出椭圆中的阻碍点数。

沿用输入分母证明中的估计 $B_{\rm disk}(T)=\pi T^2/3+O(T\log(2T))$。奇半径下，双奇点的余量模八为 $7$，这类点数 $B_{\rm oo}(T)=\pi T^2/4+O(T)$。双偶点的余量模八为 $1$ 或 $5$。两种奇偶混合的禁形点由交换坐标一一对应，因此

$$
B_{\rm disk}(T)=B_{\rm oo}(T)+2B_{\rm half}(T)
$$

从而

$$
B_{\rm half}(T)=\frac1{12}A_{\rm half}(T)+O(T\log(2T))\qquad(T\text{ 为奇数})
$$

半径为偶数时，双奇点的余量模四为 $2$，故禁形点至少有一个偶坐标。$B_{\rm disk}(2t)$ 的首偶切片与次偶切片的并是全集，交集除以二后正好是 $B_{\rm disk}(t)$，两切片由交换坐标而等势。因此

$$
2B_{\rm half}(2t)=B_{\rm disk}(2t)+B_{\rm disk}(t)
$$

代入圆盘计数估计得到

$$
B_{\rm half}(T)=\frac5{12}A_{\rm half}(T)+O(T\log(2T))\qquad(T\text{ 为偶数})
$$

记 $A_D^*$ 为精确分母 $D$ 的总点数，$B_D^*$ 为其中秩二点数，则 $Q_D=B_D^*/A_D^*$。保留格点的指示函数为

$$
\mathbf 1_{\gcd(a,b,D)=1}=\sum_{e\mid\gcd(a,b,D)}\mu(e)
$$

若 $e$ 同时整除两个分子与 $D$，约去 $e$ 后椭圆半径变为 $D/e$，余量分子除以平方因子 $e^2$，禁形条件不变。因此

$$
A_D^*=\sum_{e\mid D}\mu(e)A_{\rm half}(D/e),\qquad
B_D^*=\sum_{e\mid D}\mu(e)B_{\rm half}(D/e)
$$

总数为 $A_D^*=(\pi/2)J_2(D)+O(D\log(2D))$，其中

$$
J_2(D)=\sum_{e\mid D}\mu(e)(D/e)^2
=D^2\prod_{\ell\mid D,\ \ell\ \mathrm{prime}}(1-\ell^{-2})\ge D^2/\zeta(2)
$$

这里用到 $\sum_{e\mid D}1/e\le1+\log D$。同一上界把禁形计数的误差控制在 $O(D\log^2(2D))$，而 $A_D^*$ 有二次量级。

若 $D$ 为奇数，所有 $D/e$ 都为奇数，故 $Q_D=1/12+O(\log^2(2D)/D)$。若 $4\mid D$，每个平方自由除数 $e\mid D$ 都使 $D/e$ 仍为偶数，故 $Q_D=5/12+O(\log^2(2D)/D)$。最后令 $D=2M$ 且 $M$ 为奇数，在 Möbius 和中把奇除数 $d$ 与 $2d$ 配对，因为 $\mu(2d)=-\mu(d)$。分子与分母分别变成

$$
\sum_{d\mid M}\mu(d)\bigl(B_{\rm half}(2M/d)-B_{\rm half}(M/d)\bigr),
\quad
\sum_{d\mid M}\mu(d)\bigl(A_{\rm half}(2M/d)-A_{\rm half}(M/d)\bigr)
$$

由于 $A_{\rm half}(M/d)=\frac14A_{\rm half}(2M/d)+O(M/d)$，两个差值的二次主项之比为

$$
\frac{\frac5{12}-\frac14\frac1{12}}{1-\frac14}=\frac{19}{36}
$$

对每对差值，按这个比值消去二次主项。求和后的误差为 $O(D\log^2(2D))$，除以 $A_D^*$ 即得所示比例误差。子序列 $D=4N+1$ 和 $D=4N$ 分别趋于 $1/12$ 与 $5/12$，所以整个序列没有极限。

[书面源证明与精确整数核对](https://github.com/the-omega-institute/trureturing-books/issues/7667#issuecomment-7428967984)
:::

下面的精确计数展示三个窗口在取极限前的差异。它们使用上面的整数余量判据，并以三整数平方和的独立枚举再次核对秩分类。

| 精确输出分母 $D$ | 秩二点数 | 总点数 | 比例 |
| ---: | ---: | ---: | ---: |
| 511 | 33,292 | 401,712 | $8323/100428$ |
| 514 | 164,096 | 311,172 | $41024/77793$ |
| 516 | 116,080 | 278,644 | $29020/69661$ |

::: {.corollary #cor-ch39-klein64-closed-output title="加入椭圆边界时的秩二比例" status="written-proof" proof="pf-ch39-klein64-closed-output" repository="https://github.com/the-omega-institute/trureturing-requests" source="Issue 1540, closed output ellipse" request="https://github.com/the-omega-institute/trureturing-requests/issues/1540"}
固定正整数深度 $n$ 和有理保留率 $0<r\le1$，记累计保留率为 $r^n=p/q$，其中 $p,q$ 为正整数。在输出椭圆 $(qX/p)^2+Z^2\le1$ 中，对最小共同分母恰为 $D$ 的有理点各取一次。用 $F_D$ 和 $\bar F_D$ 分别表示开椭圆和闭椭圆中最小制备秩为二的点所占比例。当 $pD\ge2q$ 时，
$$
0\le F_D-\bar F_D\le\frac{384q^2}{p^2D}.
$$
因此，当 $D$ 趋于无穷时，每个开椭圆的子序列极限也适用于闭椭圆。累计保留率为 $1/2$ 时，奇分母、模四余二的分母和四的倍数分别给出 $1/12$、$19/36$ 和 $5/12$，整个序列没有极限。
:::

::: {.proof #pf-ch39-klein64-closed-output}
写 $(X,Z)=(a/D,b/D)$。边界上 $(qa)^2+(pb)^2=(pD)^2$，拉回输入的径向余量为零，三个有理补坐标可全取零，故最小制备秩为一。因为 $|a|\le D$，且每个 $a$ 至多对应两个 $b$，精确分母的边界点数 $E$ 满足 $E\le2(2D+1)$。

取 $N=\lfloor pD/(2q)\rfloor$。方块 $1\le a,b\le N$ 落在开椭圆内，因为归一化后的两坐标绝对值均至多为 $1/2$。其中不互素的数对至多有 $N^2\sum_{d=2}^\infty d^{-2}\le3N^2/4$ 个，末步用 $1/4+\int_2^\infty x^{-2}\,dx=3/4$。每对互素分子都给出精确分母 $D$，且 $N\ge pD/(4q)$，故内部点数 $A\ge N^2/4\ge(pD)^2/(64q^2)$。若其中有 $B$ 个秩二点，则两比例之差为 $B/A-B/(A+E)\le E/A$。代入 $E\le6D$ 即得误差界。[书面证明](https://github.com/the-omega-institute/trureturing-requests/issues/1540#issuecomment-7431262296)
:::

取 $p/q=1/2$、$D=10$。开椭圆里 $108$ 个点中有 $52$ 个需要秩二制备。边界再添四个秩一点，其分子为 $(\pm3,\pm8)$，两处符号独立。秩二比例从 $52/108$ 降到 $52/112$。

::: {.theorem #thm-ch39-klein64-retention-convergence title="精确输出分母的收敛判据" status="written-proof" proof="pf-ch39-klein64-retention-convergence" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.7, exact output-denominator sampling" request="https://github.com/the-omega-institute/trureturing-requests/issues/1553"}
固定正整数深度 $n$ 和有理保留率 $0<r\le1$，将累计保留率 $r^n=p/q$ 写成最简正分数。在输出椭圆 $(qX/p)^2+Z^2<1$ 中，每个最小共同分母恰为 $D$ 的有理点各计一次。设 $F_D$ 为其中完整输出的最低有理制备秩为二的比例。随 $D$ 取遍正整数趋于无穷，$F_D$ 收敛当且仅当 $q$ 为奇数。此时 $p$ 为奇数给出极限 $1/3$，而 $s=v_2(p)\ge1$ 给出极限 $1-7/(6\cdot2^s)$。将开椭圆改为闭椭圆，判据和极限值相同。
:::

::: {.proof #pf-ch39-klein64-retention-convergence}
写 $(X,Z)=(a/D,b/D)$，内部点的秩二判据是 $C=(pD)^2-(qa)^2-(pb)^2$ 形如 $4^j(8v+7)$。先设 $q$ 为奇数，暂时计入全部整数分子。$p$ 为奇数时，奇系数椭圆的逐行计数给出秩二比例的主项 $L_0=1/3$，点数误差为 $O_{p,q}(D\log(2D))$。每将分子 $p$ 加倍，偶数 $a$ 的部分约去 $C$ 中的因子四，恰恢复加倍前的计数，占新椭圆面积的一半。对奇数 $a$，第一次加倍时 $C\equiv7\bmod 8$ 恰当 $b$ 与 $D$ 同奇偶，否则余三。以后每次加倍都有 $C\equiv7\bmod 8$。固定奇偶类的格点数与其面积份额只差 $O_{p,q}(D)$。于是 $L_1=L_0/2+1/4=5/12$，而 $L_s=L_{s-1}/2+1/2$（$s\ge2$），解得所示公式。[奇系数计数](https://github.com/the-omega-institute/trureturing-books/issues/7667#issuecomment-7431475256) · [分子加倍的推导](https://github.com/the-omega-institute/trureturing-books/issues/7667#issuecomment-7431667329)

要只取精确分母，按 $\gcd(a,b,D)$ 作 Möbius 反演。约去公因子 $e$ 只使 $C$ 除以 $e^2$，禁形判据不变。主项 $L_s$ 对每个半径 $D/e$ 都相同，求和后的点数误差为 $O_{p,q}(D\log^2(2D))$。前一推论给出内部样本数的二次下界，故比例趋于 $L_s$。

若 $q$ 为偶数，则 $p$ 为奇数。在 $D=3^j$ 上，禁形数模十六只能余 $0,7,12,15$。若 $b$ 为偶数，$C\equiv1\bmod4$。若 $b$ 为奇数，则 $(qa)^2\equiv0$ 或 $4\bmod16$，故要落入禁形，必须有 $b^2\equiv D^2\bmod16$，即 $b\equiv\pm D\bmod8$。这两类至多占全部格点的渐近份额 $1/4$，精确分母点则占 $1-1/9$，因此 $\limsup_{j\to\infty}F_{3^j}\le9/32$。在 $D=2^{j+2}$ 上，$a$ 偶、$b$ 奇的点全都满足 $C\equiv7\bmod8$，它们占 $1/4$，精确分母点占 $3/4$。于是 $\liminf_{j\to\infty}F_{2^{j+2}}\ge1/3$。这里各份额都来自固定剩余类的椭圆格点计数。由于 $9/32<1/3$，两列无法有公共极限。前一推论的 $O_{p,q}(1/D)$ 边界误差把所有结论传到闭椭圆。[书面分类证明](https://github.com/the-omega-institute/trureturing-books/issues/7667#issuecomment-7430607508)
:::

例如，累计保留率依次取 $1/5$、$2/5$、$4/5$，精确输出分母的极限依次为 $1/3$、$5/12$、$17/24$。

::: {.theorem #thm-ch39-klein64-output-spectrum title="偶数保留率分母时的全部子序列极限" status="written-proof" proof="pf-ch39-klein64-output-spectrum" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.7, spectrum of exact output denominators" request="https://github.com/the-omega-institute/trureturing-requests/issues/1561"}
沿用前一定理的精确输出分母采样。设既约累计保留率 $r^n=p/q$ 的分母 $q$ 为偶数，记 $h=v_2(q)$。当 $D\to\infty$ 时，开、闭输出椭圆上的秩二比例与 $L_h(v_2(D))$ 之差都趋于零。

用下列递推计算这些数。对 $t\ge0$ 置 $F(0,t)=1/3$，另置 $F(1,0)=1/12$、$F(h,0)=1/24$（$h\ge2$）。对 $h,t\ge1$，
$$
F(h,t)=\tfrac12 F(h-1,t-1)+
\begin{cases}
1/4,&h=1,\\
0,&h\ge2,\ t=1,\\
1/2,&h\ge2,\ t\ge2.
\end{cases}
$$
令 $L_h(0)=F(h,0)$，并令 $L_h(t)=(4F(h,t)-F(h,t-1))/3$（$t\ge1$）。所有子序列极限组成集合 $\{L_h(0),\ldots,L_h(h+1)\}$。其中 $t\ge h+1$ 都给出同一个值 $1-7/(6\cdot2^h)$。当 $h=1,2$ 时集合各有三个元素，当 $h\ge3$ 时有 $h+2$ 个。
:::

::: {.proof #pf-ch39-klein64-output-spectrum}
先不筛除公因子。对 $C=(pD)^2-(qa)^2-(pb)^2>0$，$F(h,t)$ 是 $v_2(D)=t$ 时禁形 $4^j(8v+7)$ 的密度。固定二的幂模数时，奇系数可逆，每个剩余类都有相同的椭圆面积份额。$h=0$ 由前一定理的奇系数计数给出。$t=0$、$h\ge1$ 时，若 $qa\equiv2\bmod4$，可取的 $b$ 占 $1/8$（模 $32$ 有四个奇根）。若 $4\mid qa$，则其份额为 $\sum_{j\ge2}4/(8\cdot4^j)=1/24$。$h=1$ 时两类 $a$ 各占一半，$h\ge2$ 时全部属于后一类。若 $h,t\ge1$，偶数 $b$ 占一半，约去 $C$ 的因子四使 $(h,t)$ 变为 $(h-1,t-1)$。奇数 $b$ 时，看 $C$ 模八即可。$h=1$ 时恰一半的 $a$ 给出七；$h\ge2$ 时，$t=1$ 全余三，$t\ge2$ 全余七。这给出递推。[逐行计数与误差证明](https://github.com/the-omega-institute/trureturing-books/issues/7667#issuecomment-7428967984)

筛除 $D$ 的公有奇因子时，约去其平方保持禁形，也保持 $t$。相同的 Möbius 主因子在比例中约去。当 $t>0$，还要剔除两个分子都为偶数的四分之一，其密度为 $F(h,t-1)$，由此得到 $L_h(t)$。上述逐行估计经约数求和后给出对 $D$ 一致的趋零比例误差。前述边界推论把同一结论传到闭椭圆。

递推给出 $t\ge h$ 时 $F(h,t)=1-7/(6\cdot2^h)$，因此 $t\ge h+1$ 的 $L_h(t)$ 相同。每个列出的值都由 $D=2^t(2j+1)$ 实现，所以这就是全部聚点。$h=1,2$ 的个数直接代入可得。若 $h\ge3$，前两值是 $1/24,1/72$。对 $2\le t\le h-2$，展开递推得 $1-47/(36\cdot2^t)$，在该范围内严格递增。最后三类按 $t=h-1,h+1,h$ 的顺序递增，依次为 $1-5/(2\cdot2^h)$、$1-7/(6\cdot2^h)$、$1-5/(18\cdot2^h)$，都大于更早各类的值。[聚点与个数的推导](https://github.com/the-omega-institute/trureturing-books/issues/7667#issuecomment-7430607508)
:::

| 保留率的既约分母 $q$ | $v_2(D)=0$ | $v_2(D)=1$ | $v_2(D)=2$ | $v_2(D)=3$ | $v_2(D)\ge4$ |
| ---: | ---: | ---: | ---: | ---: | ---: |
| $4$ | $1/24$ | $1/24$ | $67/72$ | $17/24$ | $17/24$ |
| $8$ | $1/24$ | $1/72$ | $11/16$ | $139/144$ | $41/48$ |

::: {.theorem #thm-ch39-klein64-output-height title="累计输出高度下的秩二比例" status="written-proof" proof="pf-ch39-klein64-output-height" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.7, cumulative output height" request="https://github.com/the-omega-institute/trureturing-requests/issues/1565"}
固定正整数深度 $n$，将累计保留率 $0<r^n=p/q\le1$ 写成既约分数。在输出椭圆上取最小共同分母 $D\le H$ 的全部有理点，每个点计一次。设 $R(H)$ 为其中最小有理制备秩为二的比例。对开椭圆和闭椭圆都有

$$
\lim_{H\to\infty}R(H)=
\begin{cases}
1/3,&p,q\ \text{均奇},\\
1-7/(6\cdot2^{v_2(p)}),&p\ \text{偶},\\
7/36+1/(18\cdot4^{h-1}),&q\ \text{偶},\quad h=v_2(q).
\end{cases}
$$

在累计样本中，$v_2(D)=s$ 的点所占比例趋于 $w_0=4/7$（$s=0$）或 $w_s=3/(7\cdot2^s)$（$s\ge1$）。例如累计保留率 $1/2,1/4,1/8$ 分别给出 $1/4,5/24,19/96$。
:::

::: {.proof #pf-ch39-klein64-output-height}
记 $A=\pi p/q$。分母为 $d$ 的整张网格在椭圆内有 $Ad^2+O_{p,q}(d+1)$ 个点，误差来自边界附近的单位方格，对开、闭椭圆均成立。按两分子与 $D$ 的公因子作 Möbius 反演，最小共同分母恰为 $D$ 的点数为 $N_D=A J_2(D)+O_{p,q}(D\log(2D))$，其中 $J_2(D)=\sum_{e\mid D}\mu(e)(D/e)^2$。累加到 $H$ 的误差为 $O_{p,q}(H^2\log(2H))$。

对 $D=ed$ 求和，利用 $\sum_{d\le y}d^2=y^3/3+O(y^2)$ 及其奇数项之和 $y^3/6+O(y^2)$，得到 $\sum_{D\le H}J_2(D)\sim H^3/(3\zeta(3))$，只取奇数 $D$ 时则为 $4H^3/(21\zeta(3))$。两者之比为 $4/7$。写 $D=2^s v$，$v$ 为奇数；当 $s\ge1$，积性给出 $J_2(D)=3\cdot4^{s-1}J_2(v)$，而 $v\le H/2^s$，故该层权重为 $w_s=(4/7)\,3\cdot4^{s-1}/2^{3s}$。这些权重之和为一，因而可先对有限多个赋值层取极限，再令截断趋于无穷。

若 $q$ 为奇数，各精确分母层的秩二比例已有同一极限，有限多个初始分母的总权重趋于零。若 $q$ 为偶数，前一定理给出第 $s$ 层的秩二极限 $L_h(s)$。代入该定理的去公因子公式并平移绝对收敛的级数，得到 $M_h=\sum_{s\ge0}w_sL_h(s)=\sum_{s\ge0}2^{-s-1}F(h,s)$。递推给出 $M_1=1/4$，而 $h\ge2$ 时 $M_h=1/48+M_{h-1}/4+1/8$。其中首项来自 $s=0$，末项来自 $s\ge2$ 的加项 $1/2$。解得所示极限。[累计点数与权重的书面证明](https://github.com/the-omega-institute/trureturing-books/issues/7667#issuecomment-7432861207) · [级数计算](https://github.com/the-omega-institute/trureturing-books/issues/7667#issuecomment-7431064573)
:::

累计高度的秩分布给出了两种制备秩各自的权重。再记录点在椭圆中的位置，就能求出给定制备秩时的纯度分布。

::: {.theorem #thm-ch39-klein64-rank-purity-law title="制备秩与输出纯度的联合极限" status="written-proof" proof="pf-ch39-klein64-rank-purity-law" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.7, rank-conditioned output purity" request="https://github.com/the-omega-institute/trureturing-requests/issues/1570"}
固定正整数深度 $n$，令有效保留率为既约分数 $m=p/q\in(0,1]$，输出椭圆 $E_m$ 取 $(X/m)^2+Z^2<1$ 或其闭包。点 $(X,Z)=(a/D,b/D)$ 的高度为两坐标的最小共同分母 $D>0$，即 $\gcd(a,b,D)=1$ 时的分母。以 $\mathbb P_H$ 表示 $E_m$ 中高度 $D\le H$ 的有理点上的均匀概率，每个点只计一次。记 $R$ 为产生完整输出矩阵的最小有理输入矩阵秩，$\pi_i$ 为前一定理给出的累计高度极限下秩 $i$ 的概率，$i=1,2$。对任意 Jordan 可测的 $B\subset E_m$，有

$$
\lim_{H\to\infty}\mathbb P_H(R=i,\ (X,Z)\in B)=\pi_i\,\frac{\operatorname{area}(B)}{\pi m}.
$$

两种秩的极限概率都为正。给定任一秩，令 $P=\operatorname{Tr}(\rho^2)$ 为完整输出的纯度，$T=8P-1$。$T$ 的极限条件分布函数在 $0\le t\le1$ 上为

$$
G_m(t)=\frac{2}{\pi}\int_0^{\pi/2}\min\left(1,\frac{t}{m^2\cos^2\theta+\sin^2\theta}\right)\,d\theta.
$$

在 $t<0$ 时取零，在 $t>1$ 时取一。当 $m=1$ 时，在 $[0,1]$ 上有 $G_1(t)=t$。$P$ 的条件均值和方差满足

$$
\begin{aligned}
\lim_{H\to\infty}\mathbb E_H[P\mid R=i]&=\frac{5+m^2}{32},\\
\lim_{H\to\infty}\operatorname{Var}_H(P\mid R=i)&=\frac{3m^4-2m^2+3}{3072}.
\end{aligned}
$$

:::

::: {.proof #pf-ch39-klein64-rank-purity-law}
将 $B$ 上方的有理点写成本原整数三元组 $(a,b,D)$。这些三元组落在 $H K_B$ 中，其中 $K_B=\{(sX,sZ,s):(X,Z)\in B,\ 0<s\le1\}$ 是体积为 $\operatorname{area}(B)/3$ 的 Jordan 可测锥体。固定模数 $M=2^N$ 和一个至少有一个奇坐标的三元组剩余类 $c$。用 Möbius 反演去掉奇公因子。对每个奇数 $d$，除以 $d$ 后在 $(H/d)K_B$ 中数模 $M$ 的类 $d^{-1}c$。由 Riemann 和，该项计数除以 $H^3$ 后趋于 $\operatorname{area}(B)/(3M^3d^3)$。当 $d\le H$ 时，候选三元组数为 $O((H/d)^3)$，而 $d>H$ 时没有候选。由于 $\sum_d d^{-3}$ 收敛，可逐项取极限。于是类 $c$ 的本原点计数除以 $H^3$ 后趋于 $\operatorname{area}(B)\sum_{d\ \mathrm{odd}}\mu(d)d^{-3}/(3M^3)$。该系数为正，且与 $c$ 无关。

由[径向余量的逐点判据](#sec-klein64-rank-predicate)，椭圆内部的最小制备秩为二，当且仅当 $Q=(pD)^2-(qa)^2-(pb)^2$ 具有 $4^j(8v+7)$ 的形式。给定输出后，输入的双层边缘态由坐标 $(X/m,(-1)^n Z)$ 唯一确定，其径向余量为 $Q/(pD)^2$。模 $2^N$ 可判定所有 $v_2(Q)\le N-3$ 的情形，未判定的类都满足 $2^{N-2}\mid Q$。在 $\mathbb Z_2^3$ 中，这些整除集合递减到 $Q=0$ 的零点集。固定 $(a,b)$ 时，关于 $D$ 的方程至多有两个二进解，所以由 Fubini 定理该零点集的 Haar 测度为零。剩余类等权，故先令 $H\to\infty$，再令 $N\to\infty$，未判定部分在总样本中的比例趋于零。将判定为秩二的剩余类分别在 $B$ 和整个椭圆中计数，再以全椭圆样本总数归一化，就得到秩二联合概率的面积因子。对其补集即得秩一的结论。椭圆边界的锥体体积为零，因此闭椭圆给出相同的极限。

由 $\rho=S(X,Z)\otimes I_4/4$ 得 $T=X^2+Z^2$。将面积均匀的椭圆点写成 $(X,Z)=(mU,V)$，其中 $(U,V)$ 在单位圆盘上按面积均匀分布。极角均匀，且与在 $[0,1]$ 上均匀分布的半径平方独立。给定极角，$T$ 等于半径平方乘以 $m^2\cos^2\theta+\sin^2\theta$，对四个象限积分即得 $G_m$。阈值集合的边界面积为零，所以条件分布函数逐点收敛。极坐标积分给出 $\mathbb E[U^2]=\mathbb E[V^2]=1/4$、$\mathbb E[U^4]=\mathbb E[V^4]=1/8$ 和 $\mathbb E[U^2V^2]=1/24$。将这些值代入 $P=(1+m^2U^2+V^2)/8$，即得两个极限矩，因为纯度及其平方均为有界连续函数。 [书面证明及有限高度计数](https://github.com/the-omega-institute/trureturing-books/issues/7667#issuecomment-7433267099)
:::

当 $m=1/2$ 时，阈值 $P\le5/32$ 对应 $T\le1/4$。半径 $1/2$ 的圆盘占椭圆面积的一半，故两种秩下的极限条件概率均为 $1/2$，条件均值均趋于 $21/128$。在开椭圆中累计到 $H=192$ 时，两种秩的阈值比例分别为 $1163085/2328357$ 和 $387530/772586$。这些是累计样本的计数。若给定某个精确分母层，条件概率和矩须在该层单独计数。

### 固定一种输出纯度 {#sec-klein64-exact-output-purity}

给定制备秩的累计极限分布用椭圆内的面积计算纯度阈值。若固定一个纯度 $P$，就只在 $X^2+Z^2=8P-1$ 上取有理点。这条圆周的面积为零，累计极限中两种秩在这里的概率都为零。逐点判断时，要把横坐标除以保留率 $m$，再计算输入的径向余量。同一个输出半径可以对应不同的输入半径。

::: {.theorem #thm-ch39-klein64-exact-output-purity title="固定输出纯度时的最小制备秩" lean="D5/S3/Quantum/AURICOmega/RationalPreparation/Klein64ExactPurityRank.purity_determines_least_rank_iff"}
设 $r$ 为有理数，深度 $n\ge1$。若某个有理、半正定、迹一的输入矩阵经代数映射 $\operatorname{step}_r$ 迭代 $n$ 步恰好得到有理 $8\times8$ 矩阵 $\rho$，则称 $\rho$ 可达，并称这些输入的最小矩阵秩为 $\rho$ 的最小制备秩。在所有可达的 $\rho$ 上，纯度 $\operatorname{Tr}(\rho^2)$ 相等总推出最小制备秩相等，当且仅当 $r\in\{0,1,-1\}$。
:::

::: {.proof #pf-ch39-klein64-exact-output-purity}
记 $m=r^n$。由 [§39.11.3 的可达性与秩一可达性定理](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#prop-ch39-klein64-rational-pure-reachability)，$r\ne0$ 时（$r<0$ 时同样成立：各式只含 $m^2$，所引 Lean 模块的可达性引理对一切有理 $r$ 陈述）可达输出恰是满足 $(X/m)^2+Z^2\le1$ 的 $S(X,Z)\otimes I_4/4$，纯度为 $(1+X^2+Z^2)/8$；最小制备秩为一当且仅当拉回余量 $1-(X/m)^2-Z^2$ 是三个有理数的平方和，否则为二。$r=0$ 时可达输出都在线段 $X=0$ 上，都可秩一制备。$m^2=1$ 时拉回余量等于 $2-8P$，只依赖纯度 $P$。$m^2\ne1$ 时，冻结定理 [`opposite_axis_least_ranks`](lean:D5/S3/Quantum/AURICOmega/RationalPreparation/Klein64ExactPurityRank.opposite_axis_least_ranks) 取一个有理数 $\kappa>0$，使两轴上的点 $(\kappa,0)$ 与 $(0,\kappa)$ 都严格可达、纯度相同，而拉回余量 $1-\kappa^2/m^2$ 与 $1-\kappa^2$ 恰有一个是三个有理平方之和，两点的最小制备秩便一为一、一为二。完整证明由 Lean 内核检查。
:::

**纯度怎样读出秩（手工推导）。** 取物理范围 $0<m=r^n\le1$，记 $P$ 为完整输出矩阵的纯度。按前面的[逐点判据](#sec-klein64-rank-predicate)，当输入余量 $G=1-X^2/m^2-Z^2$ 非负时，最小制备秩为一当且仅当 $G$ 是三个有理数的平方和，否则为二。

1. 当 $m=1$ 时，$G=1-(X^2+Z^2)=2-8P$ 在整条可达等纯度圆周上恒定，边界上为零也满足秩一条件。所以同一纯度的可达输出最小制备秩相同（这一半是上面定理 $r\in\{1,-1\}$ 的方向）：$2-8P$ 是三个有理数的平方和时为一，否则为二。
2. 当 $m=1/2$ 时，$(1/4,0)$ 与 $(0,1/4)$ 离原点的距离都是 $1/4$，纯度同为 $(1+1/16)/8=17/128$。横轴点的输入余量为 $3/4=3(1/2)^2$，是三个有理数的平方和。纵轴点的输入余量为 $15/16$，而 $15=8+7$ 具有三平方判据中的禁形。两个余量均为正，故两点都严格可达，最小制备秩分别为一和二。
3. 当 $m=p/q<1$ 为既约正分数时，纯度 $P=(1+m^2)/8$ 对应圆周 $X^2+Z^2=m^2$，整条圆周位于闭输出椭圆中。代入 $X^2=m^2-Z^2$，得到
   $$
   G=(m^{-2}-1)Z^2=(q^2-p^2)(Z/p)^2.
   $$
   它在与椭圆边界相切的两点 $(\pm m,0)$ 为零，这两点的最小制备秩为一；在其余有理点为正，这些点都在开椭圆中。对 $Z\ne0$ 的有理点，三个平方的底数都乘以 $Z/p$ 或都除以 $Z/p$，即知 $G$ 是三个有理数的平方和当且仅当 $q^2-p^2$ 是。所以其余有理点的最小制备秩为二当且仅当 $q^2-p^2=4^e(8j+7)$，其中 $e,j$ 为非负整数，否则为一。

例如 $m=3/4$ 时，相切圆周的纯度为 $(1+9/16)/8=25/128$，而 $q^2-p^2=16-9=7$。这条圆周上位于开椭圆内的每个有理点都需要秩二。把椭圆边界计入后，这条圆周上恰好多出两个秩一的点 $(\pm3/4,0)$。例如 $(0,3/4)$ 就是同一纯度下的一个秩二点。

### 按密度矩阵条目的分母采样

若给定的是一个 $8\times8$ 输出密度矩阵，可以用正整数清除全部 64 个条目的分母。这些正整数的最小值就是矩阵条目高度。即使两个输出的坐标高度相同，分母中的因子也可能约去不同的次数。

::: {.theorem #thm-ch39-klein64-matrix-clearing title="有理输出矩阵的清分母判据" lean="D5/S3/Quantum/AURICOmega/RationalPreparation/Klein64MatrixEntryHeight.exact_height"}
把有理输出坐标写成 $(X,Z)=(a/D,b/D)$，其中 $D>0$ 且 $\gcd(a,b,D)=1$。记双叶输出密度矩阵为 $\rho$。清除其全部 64 个条目分母的最小正整数为

$$
M=\begin{cases}
4D,&D,b\ \text{为奇数且}\ a\ \text{为偶数},\\
8D,&\text{其余情形}.
\end{cases}
$$

对每个非负整数 $H$，$H\rho$ 的全部条目均为整数，当且仅当 $M$ 整除 $H$。这也包括 $H=0$。
:::

::: {.theorem #thm-ch39-klein64-coherence-resolution title="矩阵高度能分辨的水平相干" lean="D5/S3/Quantum/AURICOmega/RationalPreparation/Klein64CoherenceResolution.physical_output_resolution"}
固定有理参数 $r$ 和正整数深度 $d$，使有效保留率 $m=r^d>0$。双层通道作用于有理半正定、迹为一的输入。高度上限 $H$ 为正整数。设正整数 $M\le H$ 能清除输出矩阵 $\rho$ 的全部条目分母。若 $Hm\le8$，则输出具有坐标 $(X,Z)$，满足 $(X/m)^2+Z^2\le1$。当 $Hm<8$ 时，$X=0$。若 $X\ne0$，则 $Hm=8$，$(X,Z)=(\pm m,0)$ 且 $M=H$。此时 $8\mid H$，$H$ 是最小正清分母，对每个非负整数 $K$，$K\rho$ 的全部条目为整数当且仅当 $H\mid K$。
:::

::: {.proof #pf-ch39-klein64-coherence-resolution}
矩阵有一个条目为 $X/8$。若 $X\ne0$，则 $MX/8$ 是非零整数。可达椭圆给出 $|X|\le m$，故 $8\le M|X|\le Mm\le Hm$。当 $Hm\le8$ 时，各步取等迫使 $M=H$、$|X|=m$ 且 $Z=0$。端点的对角条目为 $1/8$，因此 $8\mid H$，而非零相干条目的绝对值为 $1/H$，故恰好是 $H$ 的倍数能清分母。完整证明由 Lean 内核检查。
:::

::: {.corollary #cor-ch39-klein64-coherence-sharp-tips title="阈值处可达的两个端点" lean="D5/S3/Quantum/AURICOmega/RationalPreparation/Klein64CoherenceResolution.physical_horizontal_tips_sharp"}
给定正整数 $H$，取保留率 $m=8/H$。对两个符号分别取 $X=\pm m$。输出 $(X,0)$ 能由有理半正定、迹为一的输入经一步达到，且最小正清分母恰为 $H$，当且仅当 $8\mid H$。
:::

::: {.proof #pf-ch39-klein64-coherence-sharp-tips}
取水平坐标为 $\pm1$、垂直坐标为零的有理半正定、迹一输入。一步后得到 $(\pm8/H,0)$。输出的非零条目为 $1/8$ 和带符号的 $1/H$，故最小正清分母是 $8$ 与 $H$ 的最小公倍数。它等于 $H$ 当且仅当 $8\mid H$。完整证明由 Lean 内核检查。
:::

例如 $m=1/3$ 时，高度上限 $H=12$ 只容许 $X=0$。上限提高到 $24$ 时，两个端点 $(\pm1/3,0)$ 都能达到，且最小正清分母均为 $24$。

矩阵条目的最小共同分母也给相干条目定了整数尺度。固定保留率后，可以问哪些相干整数能在某个矩阵高度上出现。

::: {.theorem #thm-ch39-klein64-coherence-numerator title="两坐标纯制备的相干整数" lean="D5/S3/Quantum/AURICOmega/RationalPreparation/Klein64CoherenceNumerator.coherence_numerator_iff"}
固定正整数深度 $n$ 和有理数 $r$，使有效保留率 $r^n=m=p/q\in(0,1]$，且 $p,q$ 互素。令 $B$ 为 $p$ 中素数 $2$ 及所有模 $4$ 余 $3$ 的素数的完整幂次之积，空积为 $1$。考虑两行有理制备坐标，其平方和为正，两行都支撑在同一对固定载荷轴上，在其余两轴上的坐标均为零。

选定开椭圆或闭椭圆。对每个整数 $a$ 和每个自然数 $H$，存在这样的纯制备，使输出 $(X,Z)$ 位于所选椭圆中，原 $8\times8$ 矩阵的最小正清分母 $M$ 满足 $M>H$ 且 $MX/8=a$，当且仅当 $-1$ 在模 $(p/\gcd(p,|a|))^2$ 下有平方根。这也等价于 $B\mid |a|$。
:::

::: {.proof #pf-ch39-klein64-coherence-numerator}
三个条目类型为 $(1+Z)/8$、$(1-Z)/8$ 和 $X/8$。乘以 $M$，前两项得非负整数 $s,t$，第三项的绝对值为 $k$。于是 $d=s+t=M/4$，$Z=(s-t)/d$，$|X|=2k/d$。由 [@prop-ch39-klein64-payload-multiplicity]，两坐标纯制备等价于 $1-(qX/p)^2-Z^2=w^2$，其中 $w$ 为有理数。令 $C=pdw/2$，代入即得

$$
(kq)^2+C^2=p^2st.
$$

$C^2$ 是整数，故 $C$ 也是整数。若奇素数 $\ell\equiv3\pmod 4$ 整除两平方之和，则因 $-1$ 模 $\ell$ 无平方根，$\ell$ 同时整除两个底数。若 $4$ 整除两平方之和，两个底数都为偶数。对 $B$ 中的每个素数反复除去其平方，得 $B\mid kq$，从而由 $\gcd(p,q)=1$ 得 $B\mid k$。

反过来，设 $B\mid k$，令 $P=p/B$。在 $P$ 的每个素因子处，该素数模 $4$ 余 $1$，故 $-1$ 有平方根。在根处导数 $2i$ 可逆，故根可提升到所有素数幂。由中国剩余定理可取 $i^2\equiv-1\pmod{P^2}$，$P=1$ 时此条件自动成立。再选正整数 $C$，使 $C\equiv0\pmod B$ 且 $C\equiv i kq\pmod{P^2}$。两模数互素，因此可同时满足，且 $p^2\mid (kq)^2+C^2$。取 $s=1$，$t=((kq)^2+C^2)/p^2$，$d=1+t$，$X=2k/d$，$Z=(1-t)/d$。此时 $w=2C/(pd)>0$，故输出在开椭圆内且可用两坐标纯制备。三个条目可由 $4d$ 清分母，其中第一项为 $1/(4d)$，所以 $M=4d$ 确为最小分母。所得相干整数正是 $k$。给 $C$ 加上 $BP^2$ 的正整数倍保留两条同余式，并能使 $M=4(1+t)$ 超过任意给定的下界。改变 $X$ 的符号就能实现负分子。[原证明](https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/2a252722ff677356e17167e3e37e23832239c72e#file-numerator-coherence-height-md)

完整证明由 Lean 内核检查。
:::

因此，相干整数的绝对值 $k=|MX|/8$ 恰好取 $B$ 的非负整数倍。零总能实现，最小的正值为 $B$。

例如，$m=30/31$ 时 $B=6$。取 $k=6$、$C=102$，有 $186^2+102^2=30^2\cdot 5\cdot 10$。取 $s=5,t=10$，得到 $(X,Z)=(4/5,-1/3)$，平方亏量为 $(34/75)^2$。三个条目为 $5/60,10/60,6/60$，因 $\gcd(5,10,6)=1$，最小分母确为 $60$。故 $6$ 在高度 $60$ 出现，而 $k=1$ 在任何高度都不能出现。

相干整数的判据遍历了所有高度。若固定一个高度，分子中的这类素因子仍可逐个去掉。

::: {.theorem #thm-ch39-klein64-numerator-matrix-height title="去掉保留率分子因子时保持精确矩阵高度" status="written-proof" proof="pf-ch39-klein64-numerator-matrix-height" repository="https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/4ea293cb64e95e1488cffada95ab3b104c3ef127" source="numerator-bad-factor-reduction.md, Removing inert and ramified numerator factors at every matrix height" request="https://github.com/the-omega-institute/trureturing-requests/issues/1621"}
设 $0<p/q\le1$ 已约分，且 $p=ba$，$\gcd(b,q)=1$。设 $b$ 的素因子只有 $2$ 与模 $4$ 余 $3$ 的惯性素数。对任意固定的正整数 $M$，映射 $(X',Z)\mapsto(bX',Z)$ 将保留率 $a/q$ 下最小偶载荷为二、最小矩阵条目分母恰为 $M$ 的有理输出，双射到保留率 $p/q$ 下的对应集合。开椭圆与闭椭圆分别成立。映射逐点固定纵轴，也固定闭椭圆所含的两极。
:::

::: {.proof #pf-ch39-klein64-numerator-matrix-height}
沿用上面的 $s,t,k,C$，取 $C\ge0$。最小性等价于 $\gcd(s,t,k)=1$，因为三个条目是以 $M=4(s+t)$ 为分母的分数。拉回坐标 $qX/p=qX'/a$ 保持相同，故平方亏量也相同。开椭圆对应 $C>0$，闭椭圆还包含 $C=0$。纵轴上矩阵本身相同。

从保留率 $p/q$ 出发，对每个 $\ell^e\mid b$，前述两平方整除论证由 $\ell^{2e}\mid(kq)^2+C^2$ 给出 $\ell^e\mid kq,C$。由 $\gcd(b,q)=1$ 得 $k=bj$、$C=bc$，于是 $(jq)^2+c^2=a^2st$ 且 $\gcd(s,t,j)=1$。保留 $X$ 的符号并令 $X'=X/b$，其高度仍为 $M$。

反过来，将保留率 $a/q$ 下的本原数组 $(s,t,j)$ 变为 $(s,t,bj)$，补全整数也乘以 $b$。若素数 $\ell$ 同时整除 $s,t,bj$，则由本原性知 $\ell\mid b$，且 $\ell^2\mid a^2st=(jq)^2+c^2$。同一整除论证迫使 $\ell\mid jq$，由互素性得 $\ell\mid j$，与本原性矛盾。故放大后的数组仍为本原数组，最小分母仍为 $M$。两个方向互逆，且保持补全整数为零或为正。[书面证明](https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/4ea293cb64e95e1488cffada95ab3b104c3ef127#file-numerator-bad-factor-reduction-md)
:::

分裂素数 $5$ 可使高度下降。保留率从 $1/6$ 变到 $5/6$ 时，$(X',Z)=(1/10,0)$ 映到 $(1/2,0)$。两点拉回后均为 $(3/5,0)$，平方亏量为 $(4/5)^2>0$，都在开椭圆内。矩阵条目类型由 $1/8,1/8,1/80$ 变为 $1/8,1/8,1/16$，故最小分母由 $80$ 降至 $16$。

::: {.theorem #thm-ch39-klein64-matrix-entry-height title="累积矩阵条目高度下的制备秩二比例" status="written-proof" proof="pf-ch39-klein64-matrix-entry-height" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.7, matrix-entry height" request="https://github.com/the-omega-institute/trureturing-requests/issues/1571"}
在均匀双叶信道中固定正整数深度，设约分后的累积保留率为 $m=p/q\in(0,1]$。

对开输出椭圆或闭输出椭圆，将所有 $M\le H$ 的有理输出各计一次。最小有理输入矩阵制备秩为二的比例在 $H\to\infty$ 时趋于

$$
\begin{cases}
1/4,&p,q\ \text{均为奇数},\\
1-2^{-v_2(p)},&p\ \text{为偶数},\\
5/36+1/(9\cdot4^{v_2(q)}),&q\ \text{为偶数}.
\end{cases}
$$
:::

::: {.proof #pf-ch39-klein64-matrix-entry-height}
由 $\rho=S(X,Z)\otimes I_4/4$，矩阵条目取值为零或 $(D+b)/(8D)$、$(D-b)/(8D)$、$a/(8D)$ 中的一项。这三个分数都出现在矩阵中，因此 $M=8D/\gcd(8D,D+b,D-b,a)$。若一个奇素数整除这个最大公因数，它也整除 $a,b,D$，与互素条件矛盾。若最大公因数为偶数，则 $a$ 为偶数，$D,b$ 同奇偶，而互素条件迫使 $D,b$ 均为奇数。此时 $D+b$ 与 $D-b$ 中恰有一个模四余二，故最大公因数为二。记这一奇偶类为 $S_0$。

沿用[秩与纯度联合分布证明](#pf-ch39-klein64-rank-purity-law)中的三元组剩余类计数。七种至少一项为奇数的奇偶类各占坐标高度样本的 $1/7$，每一类的累积点数都随截断值按三次方增长。矩阵高度给 $S_0$ 的坐标截断值为 $H/4$，给其余六类的截断值为 $H/8$。因此 $S_0$ 的点数主项是统一截断到 $H/8$ 时的八倍。设 $L$ 为按坐标高度采样的极限秩二比例，$c$ 为 $S_0$ 内的极限秩二比例。在统一截断样本的基础上加上七份 $S_0$，秩二数和总点数分别以原总数为单位增加 $c$ 和 $1$，得到新比例 $(L+c)/2$。两种截断下椭圆边界在累积样本中的占比均趋于零，因为边界在计数所用的锥体中体积为零。边界上的点也可直接数：有理边界输出来自本原有理圆点 $(\lambda/\gamma,\nu/\gamma)$，即 $(X,Z)=(m\lambda/\gamma,\nu/\gamma)$，冻结定理 [`exact_heights`](lean:D5/S3/Quantum/AURICOmega/RationalPreparation/Klein64BoundaryCircleHeight.exact_heights) 给出它的坐标高度 $q\gamma/\gcd(q,|\lambda|)$，矩阵高度在 $2^{v_2(q)+1}\mid\lambda$ 时是坐标高度的四倍，否则是八倍。两种高度都不小于 $\gamma$，而分母 $\gamma\le T$ 的有理圆点只有 $O(T)$ 个，所以两种截断下的边界点都只有 $O(H)$ 个（手工推导）。

在 $S_0$ 内按模二的各次幂等权取剩余类，得到彼此独立的两个奇数 $D,b$ 和一个偶数 $a$，可视为 $2$ 进整数。奇数的平方均匀分布于 $1+8\mathbb Z_2$，因为模 $2^k$（$k\ge3$）下每个模八余一的类都有四个奇数平方根。故 $D^2-b^2$ 均匀分布于 $8\mathbb Z_2$，且与 $a$ 独立。对椭圆内部，秩二判据是 $Q=p^2(D^2-b^2)-q^2a^2$ 的二进赋值为偶数，且除尽二的幂后的奇数部分模八余七。[联合分布证明](#pf-ch39-klein64-rank-purity-law)给出了从固定模数计数过渡到这个判据的极限论证。对均匀的 $U\in\mathbb Z_2$，$8U$ 满足判据的概率为 $1/12$，因为 $v_2(U)$ 为奇数的概率为 $1/3$，而奇数部分的四种模八余数等可能。

- 若 $q$ 为偶数，$(qa)^2$ 被十六整除，$p$ 为奇数。因此 $Q$ 均匀分布于 $8\mathbb Z_2$，有 $c=1/12$。
- 若 $p,q$ 均为奇数，$4\mid a$ 时仍得到 $1/12$。其余偶数 $a$ 给出均匀分布于 $4+8\mathbb Z_2$ 的 $Q$，其赋值为二，奇数部分模八余七的概率为 $1/4$。两种情形等权，故 $c=1/6$。
- 若 $p$ 为偶数，令 $h=v_2(p)$，并将 $Q$ 除以四。所得变量形如 $2^{2h+1}U-y^2$，其中 $y=qa/2$，$U,y$ 独立且在 $\mathbb Z_2$ 中均匀分布。当 $v_2(y)<h$ 时，赋值为偶数，奇数部分模八余七。当 $v_2(y)=h$ 时，去掉 $2^{2h}$ 后均匀分布于奇数，秩二概率为 $1/4$。当 $v_2(y)>h$ 时，所得变量均匀分布于 $2^{2h+1}\mathbb Z_2$，秩二概率为 $1/12$。三种情形的权重为 $1-2^{-h},2^{-h-1},2^{-h-1}$，故 $c=1-5/(6\cdot2^h)$。

将这些条件比例和坐标高度定理给出的 $L$ 代入 $(L+c)/2$，得到三种极限。[原书面证明](https://github.com/the-omega-institute/trureturing-books/issues/7667#issuecomment-7433420251)
:::

取 $m=1/2$。输出 $(0,1/3)$ 的非零条目为 $1/6$ 和 $1/12$，故矩阵高度为 $12$。输出 $(0,2/3)$ 的非零条目为 $5/24$ 和 $1/24$，故矩阵高度为 $24$。两点的坐标高度都是 $3$，但矩阵高度截断在 $12$ 时只计入第一点。设矩阵高度上限为 $H$，整个 $4D$ 类在样本中的占比趋于 $4/7$。其中因 $H/8<D\le H/4$ 而新增的点占最终样本的一半，其秩二比例趋于 $1/12$。另一半包含全部 $D\le H/8$ 的输出，其秩二比例趋于 $1/4$。两者取平均得到 $1/6$。

**最小偶数载荷维数的频率。** 在同一批八维输出上施加矩阵条目高度截断 $M\le H$。对每个输出反求输入盘坐标，记 $K$ 为比较族中用有理秩一输入实现该点所需的最小每叶偶数载荷维数。这样可以比较制备所需的坐标数，同时让抽样高度始终由原来的 $8\times8$ 矩阵给出。见 [@prop-ch39-klein64-payload-multiplicity]。

::: {.theorem #thm-ch39-klein64-payload-frequencies title="矩阵条目高度下的最小偶数载荷维数频率" status="written-proof" proof="pf-ch39-klein64-payload-frequencies" repository="https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/390ef82e95b78e378e4fb2cae5cc90683e4cce01" source="An exact height law for outputs that need only two payload coordinates" request="https://github.com/the-omega-institute/trureturing-requests/issues/1593"}
固定有理保留率 $m=p/q\in(0,1]$，在开或闭输出椭圆内将满足 $M\le H$ 的不同有理输出各计一次。按 $K=2,4,6$ 排列，极限比例为 $(0,1-P_2(m),P_2(m))$，其中 $P_2(m)$ 是同一截断下的原信道制备秩二极限比例。全保留时，三个比例为 $(0,3/4,1/4)$。

$K=2$ 的输出数随 $H$ 按 $\Theta_m(H^2)$ 增长。全保留时，开盘与闭盘的这一计数均为 $C_0 H^2/32+O(H\log(2H))$，其中 $C_0=3/(4G)$，$G=1-1/3^2+1/5^2-\cdots$ 是卡塔兰常数。
:::

::: {.proof #pf-ch39-klein64-payload-frequencies}
载荷分类把原信道制备秩二的输出恰好归入 $K=6$。其余输出中，反求的输入亏量为有理平方时 $K=2$（含零），否则 $K=4$。因此只需说明平方亏量的计数为二次量级。全体输出的计数为三次量级，秩二比例由前面的矩阵条目高度律给出。见 [@prop-ch39-klein64-payload-multiplicity]及 [@thm-ch39-klein64-matrix-entry-height]。

全保留时，写 $(X,Z)=(a/D,b/D)$，其中 $\gcd(a,b,D)=1$。平方亏量等价于能补上一个整数坐标 $c$，使 $a^2+b^2+c^2=D^2$。在球面方程下，$\gcd(a,b,D)=1$ 等价于三元组本原。模四可知偶数 $D$ 无解，奇数 $D$ 时恰有一个奇坐标。记 $\chi$ 为模四的非主特征，令 $f(D)=D\prod_{\ell\mid D}(1-\chi(\ell)/\ell)$，乘积取遍素因子。本原三平方公式给出 $6f(D)$ 个带符号有序三元组。记赤道 $c=0$ 上的点数为 $4h(D)$。本原二平方公式给出 $h(D)=2^{\omega(D)}$（所有素因子均为 $1\bmod 4$）或 $0$（其余情形），其中 $\omega(D)$ 数不同的素因子。 [Cooper 与 Hirschhorn，定理 1、2](https://doi.org/10.1007/s11139-006-0240-6)

由坐标置换，矩阵高度为 $4D$ 的那一类恰取奇坐标在 $b$ 的三元组，占全部三元组的三分之一、赤道点的一半。其余归入 $8D$。投影到 $(a,b)$ 将 $c$ 与 $-c$ 配对，赤道点各自计一次。因此闭盘两类分别有 $f(D)+h(D)$ 和 $2f(D)+h(D)$ 个输出，开盘则把两处的 $+h(D)$ 改为 $-h(D)$。例如 $D=5$ 的闭盘上，矩阵高度 $20$ 有六个输出，矩阵高度 $40$ 有十个。

展开 $f(D)=\sum_{j\mid D}\mu(j)\chi(j)D/j$，先对每个 $j$ 用 $\sum_{k\le T/j,\ k\text{ 奇}} k=(T/j)^2/4+O(T/j+1)$ 求和，再用 $1/G$ 的欧拉乘积，得 $\sum_{D\le T,\ D\text{ 奇}} f(D)=T^2/(4G)+O(T\log(2T))$。赤道校正的总量至多为 $\sum_{D\le T}\tau(D)=O(T\log(2T))$，其中 $\tau(D)$ 是因数个数。分别取 $T=H/4$ 和 $T=H/8$，主项系数即为 $\bigl(1/4^2+2/8^2\bigr)/(4G)=C_0/32$。

对一般固定保留率 $p/q$，衰减与逆映射分别给出 $D\le qD_{\rm in}$ 和 $D_{\rm in}\le pD$，其中 $D_{\rm in}$ 是输入坐标高度。因 $4D\le M\le8D$，矩阵高度截断下的平方亏量计数夹在两个全保留坐标高度计数之间，截断分别为 $H/(8q)$ 和 $pH/4$。两者均按 $H^2$ 增长，这由对 $f(D)$ 的同一求和式得到。除以三次量级的总输出数，$K=2$ 所占比例便趋于零。 [完整推导](https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/390ef82e95b78e378e4fb2cae5cc90683e4cce01)
:::

### 二进输出网格作为采样对照

::: {.proposition #prop-ch39-klein64-dyadic-output-rank title="精确二进输出网格的制备秩二比例" status="written-proof" proof="pf-ch39-klein64-dyadic-output-rank" repository="https://github.com/the-omega-institute/trureturing-books" source="§39.11.3, direct dyadic output grid" request="https://github.com/the-omega-institute/trureturing-requests/issues/1532"}
固定有理保留率 $0<r\le1$ 与整数深度 $n\ge1$，将累积保留率 $r^n=p/q$ 写成既约正分数。设 $h=|v_2(q)-v_2(p)|$，其中 $v_2$ 为二进赋值。在开输出椭圆 $(X/r^n)^2+Z^2<1$ 内，将最小共同分母恰为 $2^k$ 的有理点各取一次。随 $k\to\infty$，其中最小制备秩为二的比例趋于
$$
P(h)=
\begin{cases}
1/3,& h=0,\\
1-7/(6\cdot2^h),& h\ge1.
\end{cases}
$$
特别地，$r=1/2$ 时，一步的极限为 $5/12$，两步为 $17/24$。
:::

::: {.proof #pf-ch39-klein64-dyadic-output-rank}
写 $(X,Z)=(a/2^k,b/2^k)$，则 $a,b$ 至少一个奇。输入原像可写成分母为 $p2^k$、分子为 $qa$ 和 $(-1)^n pb$ 的点。去掉分子与分母共有的二的幂。任何公有奇因子在约去前后都保留两个非零分子各自的二进赋值。因为 $a,b$ 中至少一个为奇，约去的次数至多为 $\max(v_2(p),v_2(q))$；当 $k\ge h+2$ 时，剩余分母仍被四整除，且至少一个剩余分子为奇。余量严格为正，此时分母平方模八为零。两分子均奇时余量分子模八为 $6$；恰有一个奇时，另一个被四整除给出 $7$，另一个模四余二给出 $3$。故禁形恰在约分后一个分子为奇、另一个被四整除时出现。

在两分子非零的点上，令 $s=v_2(q)-v_2(p)$。秩二条件等价于 $|v_2(a)-v_2(b)+s|\ge2$，因为约去二的幂只将两个赋值同时减去同一个数。坐标轴上总共只有 $O(2^k)$ 个格点，可从极限计数中略去。

若 $h=0$，模四共有十二个至少一坐标为奇的剩余类，其中四个满足一奇一被四整除。若 $s=h>0$，秩一情形恰为 $a$ 为奇且 $v_2(b)$ 属于 $\{h-1,h,h+1\}$。确实，若 $a$ 为偶，则 $b$ 必为奇，赋值差至少为 $h+1\ge2$。若 $a$ 为奇，赋值差为 $h-v_2(b)$，绝对值至多为一恰好给出这三个值。取 $M=2^{h+2}$，满足条件的 $b$ 模 $M$ 正是 $2^{h-1},2\cdot2^{h-1},\dots,7\cdot2^{h-1}$。因此秩一有 $7M/2$ 个类，而至少一坐标为奇共有 $3M^2/4$ 个类。若 $s=-h$，交换 $a,b$ 在赋值条件中的角色，类数相同。

格点 $(a,b)$ 所在椭圆的半轴为 $(p/q)2^k$ 与 $2^k$。固定模数（$h=0$ 时取四，否则取 $M$），以同一剩余类的格点为中心铺方格。与圆盘情形一样，误差只来自椭圆边界的固定宽度邻域。由于椭圆是固定形状的同比放大，把圆盘线性伸缩的逆映射施于该邻域，它被包含在半径 $2^k$ 的圆周的固定宽度邻域里，故面积为 $O_{r,n,M}(2^k)$。每个剩余类都有相同的面积主项，轴上格点亦只改变同阶误差。于是秩二极限是 $4/12$ 或 $1-(7M/2)/(3M^2/4)$。在 $r=1/2$ 时，$h=n$，代入 $n=1,2$ 即得所述分数。

[输出网格的原始书面证明](https://github.com/the-omega-institute/trureturing-books/issues/7667#issuecomment-7428733679)
:::

同一个输出点的最小制备秩由它的输入原像决定。改变采样坐标，改变的是哪些点获得等权。例如 $r=1/2$、$n=1$ 时，直接在输出网格上选 $a$ 为偶、$b$ 为奇的点，就在输入分子中再给相干坐标添一个因子二，约分后的赋值差至少为二。若先按共同分母在输入圆盘取点，各点的权重随映射一起带到输出，极限仍为 $1/3$。

### 两坐标制备的输出纯度 {#sec-klein64-two-coordinate-purity}

在全保留率 $m=1$ 下，[载荷坐标判据](#prop-ch39-klein64-payload-multiplicity)给出两坐标有理纯制备的条件：$1-X^2-Z^2$ 是有理数的平方，允许为零。把缺少的坐标补成 $Y=\pm\sqrt{1-X^2-Z^2}$，就得到单位球面上的两个点。它们投影到同一个输出 $(X,Z)$，在赤道 $Y=0$ 上则合为一个点。纯度仍由原来八维输出矩阵 $\rho=S(X,Z)\otimes I_4/4$ 计算。

::: {.theorem #thm-ch39-klein64-two-coordinate-purity title="两坐标制备的极限输出纯度" status="written-proof" proof="pf-ch39-klein64-two-coordinate-purity" repository="https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/c241795945fdcb57370aa53e32b02b4442fd779d" source="square-purity.md, Direction and purity under either height cutoff" request="https://github.com/the-omega-institute/trureturing-requests/issues/1595"}
取全保留率 $m=1$。在上述两坐标可制备的输出中，等权抽取矩阵条目高度 $M\le H$ 的不同输出，其中 $M$ 是 $\rho$ 全部条目的最小公分母。无论是否计入圆周，$H\to\infty$ 时，$(X,Z)$ 的分布都弱收敛到单位球面归一化面积在该平面上的投影。对纯度 $P=\operatorname{tr}(\rho^2)=(1+X^2+Z^2)/8$，极限累积分布为
$$
\Pr(P\le u)=
\begin{cases}
0,& u<1/8,\\
1-\sqrt{2-8u},&1/8\le u\le1/4,\\
1,& u>1/4.
\end{cases}
$$
极限均值为 $5/24$，中位数为 $7/32$。
:::

::: {.proof #pf-ch39-klein64-two-coordinate-purity}
用互素高斯整数对 $(\alpha,\beta)$ 参数化有理球面，每个点恰有四个相差公共高斯单位的代表。令 $S_0=|\alpha|^2+|\beta|^2$，则
$$
(X+iY,Z)=\left(\frac{2\alpha\overline\beta}{S_0},\frac{|\alpha|^2-|\beta|^2}{S_0}\right).
$$
[高度参数化](https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/c241795945fdcb57370aa53e32b02b4442fd779d#file-scaled-square-height-md)给出约分因子 $\delta$，两范数均为奇数时为 $2$，其余为 $1$。投影的共同分母为 $D=S_0/\delta$，因为若素数整除两个投影分子及分母，球面方程迫使它也整除第三个分子。[矩阵高度公式](#thm-ch39-klein64-matrix-clearing)给出 $M=cD$，其中 $c=4$ 或 $8$。$\delta$ 和 $c$ 均由高斯整数对模 $4$ 的剩余类确定。因此每个容许的剩余类对应四维球 $S_0\le\delta H/c$。

在每个剩余类内按方向限制四维球，例如只取投影落入某矩形的方向。将球半径缩放为一后，所得半代数区域固定，半径为 $R$ 时的格点数等于体积主项加 $O(1+R^3)$ 的误差。用高斯理想的莫比乌斯反演筛出互素对。公共理想与 $4$ 互素，除以其生成元后，高斯整数对落入一个固定剩余类，保持球面方向，半径缩为 $R/\sqrt{N\mathfrak a}$，其中 $N\mathfrak a$ 是理想范数。范数至多 $v$ 的理想有 $O(v)$ 个，故误差之和为 $O(H^{3/2})$，补足主项级数的尾项为 $O(H)$。主项级数的欧拉乘积 $\prod_{\mathfrak p\nmid 4}(1-(N\mathfrak p)^{-2})$ 为正。各剩余类的主项带有同一个方向体积分数，故归一化后得到四维球的均匀方向。对均匀方向，复平面极坐标给出 $|\alpha|^2/S_0$ 在 $[0,1]$ 上均匀，辐角差独立且均匀。于是 $Z$ 在 $[-1,1]$ 上均匀，且与方位角独立，这正是球面面积分布。赤道面积为零，计数时赤道升点的比例趋于零。其余升点两两投到同一输出，故每个不同输出等权计数仍给出同一投影极限。

按球面对称性，$W=|Y|$ 在 $[0,1]$ 上均匀。对原矩阵求平方的迹得 $P=(2-W^2)/8$，故区间内的分布函数为 $\Pr(W\ge\sqrt{2-8u})$。积分得均值 $(2-1/3)/8=5/24$，取 $W=1/2$ 得中位数 $7/32$。

[原书面证明及局部方向估计](https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/c241795945fdcb57370aa53e32b02b4442fd779d#file-square-purity-md) · [固定枚举记录](https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/c241795945fdcb57370aa53e32b02b4442fd779d#file-direction-enumeration-txt)
:::

### 哪些精确矩阵高度有输出 {#sec-klein64-matrix-height-support}

累积采样汇集了高度至多为 $H$ 的点。若只取一个精确高度 $M$，连该层是否有点也要先判断。固定保留率 $m$ 后，双坐标制备的平方亏量判据变为 $1-(X/m)^2-Z^2$ 是有理数的平方。亏量为零的点位于椭圆边界。

::: {.theorem #thm-ch39-klein64-matrix-height-support title="双坐标有理纯制备的精确矩阵高度" status="written-proof" proof="pf-ch39-klein64-matrix-height-support" repository="https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/ff2ca8c1c399374f1a8bd9ecaa61137a35a599ba" source="Appendix J.7, exact height support" request="https://github.com/the-omega-institute/trureturing-requests/issues/1600"}
在均匀双叶信道中固定约分后的有效保留率 $m=p/q\in(0,1]$。记 $q=2^tq_0$、$M=2^jR$，其中 $q_0,R$ 为奇数，$M$ 是原 $8\times8$ 输出矩阵条目的最小共同分母。令 $Q_-$ 为 $q_0$ 中所有模四余三的素数幂因子之积（空积为 $1$），并令 $L_0=R/\gcd(R,Q_-)$。

若高度 $M$ 的闭椭圆上有可用每叶两个有理坐标纯制备的输出，则 $j$ 必须满足下表。存在依赖于 $p,q$ 的阈值 $M_0$，使得对每个 $M\ge M_0$，表中条件也足以保证开椭圆内有这样的输出。因此开、闭两种取样方式下，符合表格却为空的高度都只有有限多个。

| 保留率分母 | 奇数部分条件 | 容许的 $j$ |
| --- | --- | --- |
| $t=0$ | 任意 $R$ | $2,3$ |
| $t\ge1$ | $L_0\equiv1\pmod4$ | $2\le j\le\max(3,t+1)$，或 $j=t+3$ |
| $t\ge1$ | $L_0\equiv3\pmod4$ | $j=t+2,t+3$ |

两种取样方式下，有输出的高度在正整数中的自然密度相同。$q$ 为奇数时是 $3/16$，$q\equiv2\pmod4$ 时是 $5/32$，$4\mid q$ 时是 $1/8$。例如 $m=1/3$ 时，$M=12$ 符合表格，却连闭椭圆上也没有这样的输出。
:::

::: {.proof #pf-ch39-klein64-matrix-height-support}
把衰减前的球面升点写成既约整数坐标 $(a,y,b)/L$，其中 $a^2+y^2+b^2=L^2$、$L>0$。模四可知 $L$ 为奇数，且三个分子恰有一个为奇数。衰减后的坐标为 $(pa/(qL),b/L)$。令 $d=\gcd(a,q_0)$、$h=\gcd(p,b,L)$。由既约性，$\gcd(a,b,L)=1$，因为同时整除 $a,b,L$ 的素数也整除 $y$。所以约去的公因子为 $\gcd(a,q)h$，得到分子与分母 $(A',B',D')=(pa,qb,qL)/(\gcd(a,q)h)$。按矩阵条目高度公式，$D',B'$ 均奇且 $A'$ 偶时 $M=4D'$，其余情形 $M=8D'$。故 $R=(q_0/d)(L/h)$。 [矩阵条目高度公式](#thm-ch39-klein64-matrix-clearing)

若 $\ell\equiv3\pmod4$ 为素数，则 $\ell\mid L$ 时，$\ell$ 既不能整除 $a$，也不能整除 $b$。否则另两个分子的平方和模 $\ell$ 为零，迫使它们同为 $\ell$ 的倍数，违背既约性。因此这类素数不整除 $h$。若 $\ell^e\parallel q_0$，记 $w=v_\ell(R)$、$k=v_\ell(d)$，则 $v_\ell(L)=w-e+k$，且 $k>0$ 时 $v_\ell(L)=0$。于是 $k=\max(e-w,0)$。从 $R$ 中除去的这类素数幂恰构成 $\gcd(R,Q_-)$，其余参与约分的奇素数都模四余一，所以 $L\equiv L_0\pmod4$。

在 $2$ 处，若 $b$ 为奇数，可用一个范数为奇数的二进高斯单位 $\alpha$ 和另一个坐标 $w\alpha$ 表示升点，其中 $w\in(1+i)\mathbb Z_2[i]$。以 $N$ 表示高斯范数，则 $L=N\alpha(1+Nw)$，两个偶分子是 $w$ 的实、虚部各乘以 $2N\alpha$，符号可变。奇的高斯范数模四余一，所以 $L\equiv3\pmod4$ 时两个偶分子的二进赋值均为 $1$，$L\equiv1\pmod4$ 时均至少为 $2$。在这两种情形分别取 $w=1+i$ 或 $w=2^{s-1}$（$s\ge2$），即可在指定的偶分子上实现相应赋值，因为每个模四余一的二进单位都是高斯范数。交换球面坐标可实现其他奇分子的位置。令 $s=v_2(a)$，并约定 $v_2(0)=+\infty$。约分后 $v_2(D')=\max(t-s,0)$，且短分支 $M=4D'$ 恰在 $b$ 奇且 $s>t$ 时出现。若 $s<t$，则 $j=t+3-s$。若 $s=t$，则 $j=3$。若 $s>t$，则 $b$ 奇时 $j=2$，$b$ 偶时 $j=3$。代入上述赋值即得表格。 [伴随证明的局部构造](https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/ff2ca8c1c399374f1a8bd9ecaa61137a35a599ba#file-coset-challenge-md)

反过来，对表中任意容许的 $M$，取 $h=1$、$d=q_0/\gcd(R,q_0)$、$L=R/\gcd(R,q_0)$。若模四余三的素数整除 $d$，则 $L$ 在该素数处是单位。伴随证明的奇素数构造表明，这正是这些素数处唯一额外的限制。模四余一的分母素数允许 $d$ 所需的任意赋值，分子素数处可实现 $h=1$。将这些局部构造与上面的二进选择用中国剩余定理合并，得到模 $T=2^{t+2}(pq)_{\mathrm{odd}}$ 的高斯整数对剩余类 $r$，其中 $(pq)_{\mathrm{odd}}$ 是 $pq$ 的奇数部分。该类在 $T$ 的每个高斯素因子处互素，固定了所需的消去与高度分支。设 $Q(\alpha,\beta)=N\alpha+N\beta$。所需范数为 $n=L$（$b$ 奇）或 $2L$（$b$ 偶），且 $n\equiv Q(r)\pmod{2T}$。 [奇素数构造与同余条件](https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/ff2ca8c1c399374f1a8bd9ecaa61137a35a599ba#file-coset-challenge-md)

对固定 $T$ 和满足上述条件的类，余类估计 (7)–(9) 给出充分大的 $n$ 上至少常数倍 $n^{1-\varepsilon}$ 个全局互素的高斯整数对，例如取 $\varepsilon=1/8$。这一下界对相容类一致。固定 $p,q$ 时，$n$ 与 $M$ 成固定比例（比例由所选分支确定），而赤道 $y=0$ 的升点在每个 $L$ 上只有 $O_\varepsilon(L^\varepsilon)$ 个。每个升点对应四个相差公共高斯单位的整数对，故充分大的容许高度必有 $y\ne0$ 的升点，投影落在开椭圆内。 [余类计数与赤道估计](https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/ff2ca8c1c399374f1a8bd9ecaa61137a35a599ba#file-coset-main-md)

奇数剩余类模 $4Q_-$ 下，$R\mapsto-R$ 交换 $L_0$ 模四余一和余三的两类，因此在每个 $j$ 层各占一半。第 $j$ 层在所有正整数中占 $2^{-j-1}$。$t=0$ 时第 $2,3$ 层全计。$t=1$ 时第 $2$ 层计一半，第 $3,4$ 层全计。$t\ge2$ 时第 $2$ 到第 $t+2$ 层各计一半，第 $t+3$ 层全计。相加即得三个密度，有限例外不改变这些极限。

在 $m=1/3$、$M=12$ 时，只有 $M=4D'$ 的分支可用，故 $D'=3$、$A'$ 偶、$B'$ 奇。闭椭圆的横向限制 $|X|\le1/3$ 给出 $|A'|\le1$，于是 $A'=0$。既约性和 $|Z|\le1$ 只留下 $B'=\pm1$。此时亏量 $8/9$ 不是有理数的平方，故这一高度为空。 [原书面证明](https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/ff2ca8c1c399374f1a8bd9ecaa61137a35a599ba#file-height-support-md)
:::
