# J.6 在圆盘与椭圆中采样制备秩 {#sec-klein64-preparation-rank-sampling}

双叶信道每走一步，就把相干坐标乘以保留率，把两叶的权重差反号。在输入开圆盘中，等权选取最小公分母恰为 $D$ 的点并映到输出椭圆。当 $D$ 趋于无穷时，需要秩二输入的点占 $1/3$。固定保留率 $r=1/2$，直接在输出开椭圆中等权选取最小公分母恰为 $2^k$ 的点。随着 $k$ 增大，这一比例在一步后趋于 $5/12$，在两步后趋于 $17/24$。[§39.11.3 的信道公式](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-3)

## 从径向余量读出制备秩 {#sec-klein64-rank-predicate}

用 $S(x,z)=\tfrac12\begin{pmatrix}1+z&x\\x&1-z\end{pmatrix}$ 表示两叶的边缘态。取有理保留率 $0<r\le1$ 和整数深度 $n\ge1$。均匀双叶信道丢掉门标签后，输入坐标 $(x,z)$ 给出输出 $(X,Z)=(r^n x,(-1)^n z)$，完整输出矩阵为 $S(X,Z)\otimes I_4/4$。制备秩指给出这个完整输出的实有理半正定迹一输入的最小矩阵秩。把 $S(x,z)$ 嵌入每叶各取同一个基坐标所张成的二维空间，就得到秩至多二的有理输入。秩一是否可行，由 $1-x^2-z^2$ 能否写成三个有理数平方之和决定。正保留率下，给定输出就唯一确定这项余量。[有理纯态可达性与完全退相干](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#prop-ch39-klein64-rational-pure-reachability)

圆周上的有理点余量为零，制备秩都是一。以下计数取开圆盘及其对应的开椭圆。完全退相干时 $r=0$，可达域缩为闭线段 $X=0, |Z|\le1$，连端点在内的每个有理输出都可由秩一制备。这时制备秩二的点集为空，椭圆上的采样定律只用于 $r>0$。

若 $(x,z)=(a/T,b/T)$，其中 $a,b$ 为整数、$T$ 为正整数，则开圆盘内的余量为 $C/T^2$，其中 $C=T^2-a^2-b^2>0$。制备秩为二恰在 $C=4^j(8m+7)$（$j,m\ge0$）时发生。对其他正整数 $C$，Legendre 三平方定理给出整数平方表示，除以 $T^2$ 即得所需的有理表示。反过来，若 $C/T^2$ 有有理表示，清分母得 $L^2 C$ 是三个整数平方之和，其中 $L$ 是正整数。乘以 $L^2$ 保持禁形，因为 $L=2^t u$ 且 $u$ 为奇数时，$u^2\equiv1\pmod 8$，而 $4^t$ 只改变四的幂次。若禁形是三个整数平方之和，模四迫使三项的底数在每次除以四时都为偶数。除尽四的幂后，三个平方的模八余数 $0,1,4$ 无法加出 $7$。因此这个判据适用于任意共同分母。[Steve Fan, *On Geometric Proofs of Theorems on Sums of Squares*, Theorem 5.1](https://stvfan.github.io/files/expositions/On%20Geometric%20Proofs%20of%20Theorems%20on%20Sums%20of%20Squares.pdf#page=6)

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

::: {.proposition #prop-ch39-klein64-dyadic-output-rank title="精确二进输出网格的制备秩二比例" status="written-proof" proof="pf-ch39-klein64-dyadic-output-rank" repository="https://github.com/the-omega-institute/trureturing-books" source="§39.11.3, sampling preparation ranks across denominators" request="https://github.com/the-omega-institute/trureturing-requests/issues/1526"}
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
