# O.2.6 三对角局部化与开链谱距离 {#sec-ch39-s05-s08-s06-open-chain-spectrum}

::: {.remark #rem-ch39-p2e-tridiagonal-localization title="保留两端残差的三对角算子下范数局部化"}
设 $A$ 是 $H=\ell^2(\mathbb Z;\mathbb C)$ 上的有界复线性算子。只假设其矩阵元 $A_{ij}=(Ae_j)_i$ 在 $|i-j|>1$ 时为零，其中 $e_j$ 是第 $j$ 个坐标单位向量。即使输入只占一个站点 $j$，输出也可能占据 $j-1,j,j+1$ 三个站点。对每个整数 $n\ge1$ 和 $k\in\mathbb Z$，令 $E_{n,k}$ 为支撑在 $k+1,\ldots,k+n$ 上的向量子空间。限制 $A|_{E_{n,k}}$ 的陪域仍是 $H$。计算输出范数时，$(n+2)\times n$ 矩阵保留第 $k$ 与第 $k+n+1$ 行，取 $n\times n$ 主子矩阵会丢掉这两行。

从 $A$ 的三条对角线读出 $a_i=A_{i,i-1}$、$b_i=A_{ii}$、$c_i=A_{i,i+1}$。由 $|A_{ij}|\le\|Ae_j\|\le\|A\|$，三个系数序列都有界。记 $M_-=\sup_i|a_i|$、$M_+=\sup_i|c_i|$，上确界均取遍 $\mathbb Z$。令 $(Ux)_i=x_{i-1}$，以 $M_f$ 表示逐坐标乘以 $f$。双向移位 $U$ 保持范数（`updateLinearIsometryEquiv`），乘法算子的范数等于系数的上确界范数（`diagonalOperator_norm`）。在每个 $e_j$ 上核对三项，再用所钉 Mathlib 的 `lp.ext_continuousLinearMap` 将等式延拓到整个 $H$，得到

$$
\begin{aligned}
A &= M_a U+M_b+M_c U^{-1},\\
(Ax)_i &= a_i x_{i-1}+b_i x_i+c_i x_{i+1}.
\end{aligned}
$$

对定义域非零的有界算子 $B$，记 $\nu(B)=\inf_{\|x\|=1}\|Bx\|$。每个窗口都含单位向量 $e_{k+1}$。给定窗口长度 $n$，下范数的局部化估计为

$$
\begin{aligned}
\inf_{k\in\mathbb Z}\nu(A|_{E_{n,k}})&\le \nu(A)+\delta_n,\\
\delta_n&=2(M_-+M_+)\sin\frac{\pi}{2(n+1)}.
\end{aligned}
$$

对固定的 $A$，这个误差界是 $O(1/n)$。正弦因子来自窗权平移一格的代价。取 $\theta=\pi/(n+1)$，在 $1\le j\le n$ 置 $w_j=\sin(j\theta)$，在其余整数上置零。将正弦递推 $w_{j-1}+w_{j+1}=2\cos(\theta)w_j$（`sine_reference_eigenvector`）乘以 $w_j$，对窗内站点求和。写 $S=\|w\|^2>0$，展开平方差即得

$$
\begin{aligned}
T=\|Uw-w\|^2 &= \sum_{j=0}^{n}(w_{j+1}-w_j)^2\\
&=2(1-\cos\theta)S=4\sin^2(\theta/2)S .
\end{aligned}
$$

在 $n=1$ 时，窗权从 $0$ 升到 $1$ 再降到 $0$，两端各贡献一个平方项。对任意 $x\in H$，用 $(D_kx)_i=w_{i-k}x_i$ 加窗。固定 $i$ 后对 $k$ 求和，每个坐标的平方质量都出现为 $S|x_i|^2$，因而 $\sum_k\|D_kx\|^2=S\|x\|^2$，这对无限支撑也成立。在 $AD_kx-D_kAx$ 中，对角项抵消。由 [@thm-observer-read-update-commutator] 的移位差公式及其有界算子分解 `readout_update_commutator_factorization`，两条副对角线分别给出向左、向右差分的窗权。两种差分的范数都是 $\sqrt T$。对整族输出在 $\ell^2(\mathbb Z;H)$ 中用三角不等式，得到

$$
\left(\sum_k\|AD_kx\|^2\right)^{1/2}
\le \sqrt S\,\|Ax\|+(M_-+M_+)\sqrt T\,\|x\|.
$$

给定任意 $\eta>0$，选单位向量 $x$ 使 $\|Ax\|<\nu(A)+\eta/2$。令 $q=\|Ax\|+\delta_n+\eta/2$。若每个窗口都满足 $\|AD_kx\|\ge q\|D_kx\|$，则上式左端至少为 $q\sqrt S$，而右端等于 $(q-\eta/2)\sqrt S$。故存在整数 $k$ 使不等式严格反向，且 $D_kx\ne0$。将它归一化便得到一个实际的 $u\in E_{n,k}$，满足 $\|u\|=1$ 与 $\|Au\|<\nu(A)+\delta_n+\eta$。对位置取下确界并令 $\eta$ 趋于零，即得上述估计。即使下确界未取到、$A$ 非自伴或任一条乃至两条副对角线恒为零，这一选窗论证仍成立。

这一标量复 Hilbert 空间应用对应 Chandler-Wilde、Chonchaiya 与 Lindner 的局部化估计（§5.1，命题 5.1、推论 5.2，第 765–766 页，第 767 页取正弦窗）。谱包含关系及误差常数的最优性各需另证。[文献原文，*J. Spectr. Theory* **14**, 719–804](https://doi.org/10.4171/JST/514)

若要沿此路线推出 Tribonacci 有限开链的谱隙界，仍须证明 $0$ 属于相应整轴模型的谱，把实际词区段连同两侧各一层邻接站点转植进指定的有限开前缀，并核对长度比例及小尺度情形。[@thm-ch39-p2e-tribonacci-open-chain-zero-gap] 直接在有限矩阵上证明。实际链的空间切口与内部窗几何之间的关系仍需建立。该链 Slater 态的空间纠缠标度见 [@prob-ch39-p2e-fractal-horizon]。
:::

另一条有限矩阵路线利用奇数长度的重复：奇数平移把偶数键与奇数键互换，前代入中的两串跃迁比值因而可以配对。下面的下界把这一抵消机制写成实际逆矩阵的定量结论。

::: {.theorem #thm-ch39-p2e-odd-repeat-inverse-mass title="奇数重复段的逆矩阵质量下界" lean="D5/S3/Quantum/Dynamics/OddSquareGreenMass.odd_square_inverse_paired_mass"}
设 $q\in\mathbb{N}$，$t:\mathbb{N}\to\mathbb{R}$ 满足对每个 $i\in\mathbb{N}$ 都有 $0<t(i)\le1$，并且

$$
t(i+2q+1)=t(i)\qquad(0\le i<2q).
$$

令 $n=2q+1$。下双对角矩阵 $L\in\mathbb{R}^{n\times n}$ 从零编号，其非零位置为

$$
\begin{aligned}
L_{i,i}&=t(2i) &&(0\le i<n),\\
L_{i+1,i}&=-t(2i+1) &&(0\le i<n-1).
\end{aligned}
$$

其余位置为零。记 $G=L^{-1}$；对 $0\le l<q$、$0\le d<q-l$，定义成对质量

$$
\begin{aligned}
P_{l,d}&=G_{l+d+1,l}\\
&\quad+G_{q+l+d+1,q+l+1}.
\end{aligned}
$$

则所有这些矩阵指标都在 $0,\ldots,2q$ 内，且

$$
q(q+1)\le\sum_{l=0}^{q-1}\sum_{d=0}^{q-l-1}P_{l,d}.
$$

$q=0$ 时两重求和为空，按零计。
:::

::: proof
正的对角元保证前代入给出实际逆矩阵。奇数重复使每对中的两个正项之积恰为 $1/[t(2l)t(2(l+d+1))]\ge1$，所以每对之和至少为 $2$。三角形指标域共有 $q(q+1)/2$ 对，求和即得下界。完整证明由 Lean 内核检查。
:::

若 $m=2q+1$、$s$ 为偶数，实际词满足 $W_{s+i+m}=W_{s+i}$（$0\le i<m-1$），且 $s+2m\le N_j$，则可取 $t(i)=t_{W_{s+i}}$ 来匹配这一矩阵模型及前缀内的 $2m$ 站点窗口。下面的定理从替代词本身给出所需窗口及其与前缀长度的统一比较。

::: {.theorem #thm-ch39-p2e-aligned-tribonacci-windows title="实际 Tribonacci 前缀中的均匀奇数重复窗口" lean="D5/S1/Words/TribonacciAlignedWindows.aligned_windows"}
对上述实际词 $W$、替代长度 $L_j=|\sigma^j(A)|$ 与偶数前缀长度 $N_j=2\lfloor L_j/2\rfloor$，存在自然数 $K>0$、$J\ge1$，使每个自然数 $j\ge J$ 都有自然数 $m,s$ 满足

$$
\begin{aligned}
m&\ge3,\qquad m\text{ 为奇数},\quad s\text{ 为偶数},\\
N_j&\le Km,\qquad s+2m\le N_j,\\
W_{s+i+m}&=W_{s+i}\qquad(0\le i<m-1).
\end{aligned}
$$

最后一行对范围内的每个自然数 $i$ 成立；常数 $K,J$ 不随 $j$ 改变。
:::

::: proof
形式证明取 $K=128$、$J=4$。第四次替代中的两份 $ABA$ 提供重复块，四步替代保持三个字母像长度的奇性，从而给出奇数块长与偶数起点。非空尾段保证向下取偶数后仍包含整个窗口，七步长度增长给出因子 $128$。下面的例子展开这一构造；完整证明由 Lean 内核检查。
:::

::: {.example #ex-ch39-p2e-aligned-tribonacci-windows title="奇数重复窗口的显式构造"}
对每个 $j\ge4$，令 $r=\lfloor(j-4)/4\rfloor$、$k=4r$，于是 $k+4\le j\le k+7$。将第四次替代写成四段：

$$
\sigma^4(A)=ABAC\,\vert\,ABA\,\vert\,ABA\,\vert\,CAB.
$$

记 $a=\sigma^k(A)$、$b=\sigma^k(B)$、$c=\sigma^k(C)$，竖线表示拼接而非额外字母。再施加 $k$ 次替代，得到

$$
\sigma^{k+4}(A)=(abac)\,(aba)\,(aba)\,(cab).
$$

取 $s=|abac|$、$m=|aba|$。在每个四的倍数层，$a,b,c$ 的长度均为奇数：零层长度都是 $1$；第四次替代的三个字母像分别含 $13,11,7$ 个字母，故四步替代保持这三个长度的奇性。于是 $s$ 为偶数，$m\ge3$ 为奇数，且两份 $aba$ 给出所需的重复等式。尾段 $cab$ 非空，故将前缀长度向下取偶数仍保留整个重复窗口。每步替代至多使长度翻倍，因此

$$
\begin{aligned}
N_j&\le L_j\le L_{k+7}\le128L_k\le128m,\\
s+2m&\le N_j,\\
W_{s+i+m}&=W_{s+i}\qquad(0\le i<m-1).
\end{aligned}
$$

这里 $s,m$ 都是非负整数；常数 $128$ 与 $j$ 及跃迁参数 $\rho$ 无关。这给出 [@thm-ch39-p2e-aligned-tribonacci-windows] 中常数与窗口的具体选择。
:::

::: {.example #ex-ch39-p2e-full-inverse-euclidean title="从局部质量到完整逆矩阵的欧氏估计"}
取正且不超过 $1$ 的跃迁序列 $t$，令 $G=L(t,n)^{-1}$ 为上述双对角块的完整逆矩阵。设整数 $q\ge1$、$a\ge0$ 满足 $a+2q+1\le n$，并且

$$
t\bigl(2a+i+(2q+1)\bigr)=t(2a+i)\qquad(0\le i<2q).
$$

令 $x=(1,\ldots,1)\in\mathbb R^n$，$v=x/\sqrt n$。所有范数都取欧氏范数，则

$$
\|v\|_2=1,\qquad q(q+1)\le 2n\|Gv\|_2.
$$

这里的逆矩阵保留窗口两侧的所有外部站点。前代入给出的逆元公式说明：把局部逆矩阵的行、列同时平移 $a$，恰得到 $G$ 中对应的元素。由于 $G$ 的所有元素非负，[@thm-ch39-p2e-odd-repeat-inverse-mass] 的两个三角区域各自嵌入全矩阵后，给出

$$
q(q+1)\le2\sum_{i,j=0}^{n-1}G_{ij}.
$$

因子 $2$ 允许分别控制这两个区域，无须额外证明它们互不重叠。另一方面，柯西—施瓦茨不等式给出

$$
\begin{aligned}
\sum_{i,j=0}^{n-1}G_{ij}&=\langle x,Gx\rangle,\\
&\le\|x\|_2\|Gx\|_2,\\
&=n\|Gv\|_2.
\end{aligned}
$$

合并即得所示估计。对前述窗口，参数对应为 $m=2q+1$、$s=2a$、$N_j=2n$。这是既有逆矩阵质量结论、前代入公式和欧氏不等式的应用推导，不新增形式化声明，本例不带独立的 Lean 验证徽章。
:::

::: {.example #ex-ch39-p2e-open-chain-residual title="从完整逆矩阵到有限开链的谱残差界"}
对整数 $n\ge1$，取实跃迁序列 $t:\mathbb N\to\mathbb R$，满足每个 $k\in\mathbb N$ 都有 $t_k>0$。在按自然数从零编号的 $2n$ 个站点上，定义实际开链矩阵 $H\in\mathbb R^{2n\times2n}$：

$$
H_{ij}=\begin{cases}
t_i,&i+1=j,\\
t_j,&j+1=i,\\
0,&\text{其他情形},
\end{cases}
\qquad 0\le i,j<2n.
$$

它的对角线为零，最后一条物理键为 $t_{2n-2}$，没有首尾闭合键；$n=1$ 时就是仅含键 $t_0$ 的两个站点。同一逐项公式也定义作用在 $\mathbb C^{2n}$ 上的厄米矩阵。实对称矩阵的实正交特征基同时是复空间的正交特征基，特征值保持相同的实数；因此以下谱距离估计也适用于前面定义的复数开链。令 $B=L(t,n)$ 为前述下双对角块，即

$$
\begin{aligned}
B_{i,i}&=t_{2i} &&(0\le i<n),\\
B_{i,i-1}&=-t_{2i-1} &&(1\le i<n),
\end{aligned}
$$

其余元素为零。下三角性给出 $\det B=\prod_{i=0}^{n-1}t_{2i}>0$，故普通矩阵逆 $G=B^{-1}$ 存在。对每个欧氏单位向量 $v\in\mathbb R^n$，都存在实数 $\lambda$ 和非零实向量 $z\in\mathbb R^{2n}$，使

$$
\begin{aligned}
Hz&=\lambda z,\\
|\lambda|\,\|Gv\|_2&\le1.
\end{aligned}
$$

具体地，按偶站点、奇站点重排坐标，写 $C_{ij}=H_{2i,2j+1}$。矩阵 $C$ 的对角元为 $t_{2i}$，次对角元为 $t_{2i-1}$，其余元素为零。取 $D=\operatorname{diag}((-1)^i)_{i=0}^{n-1}$，则 $D^2=I$，且逐项计算得到

$$
\begin{aligned}
H&=\begin{pmatrix}0&C\\C^{\mathsf T}&0\end{pmatrix},\\
DCD&=B,\qquad CD=DB.
\end{aligned}
$$

第一行表示重排后的矩阵。构造辅助向量 $u$，令 $u_{\mathrm{even}}=0$、$u_{\mathrm{odd}}=DGv$。由 $BG=I$，

$$
\begin{aligned}
(Hu)_{\mathrm{even}}&=CDGv=DBGv=Dv,\\
(Hu)_{\mathrm{odd}}&=0,\\
\|u\|_2&=\|Gv\|_2,\qquad \|Hu\|_2=1.
\end{aligned}
$$

这里 $D$ 只改变坐标符号，保持欧氏范数；$BGv=v\ne0$ 还保证 $u\ne0$。由于 $H$ 是有限维实对称矩阵，取它的实正交归一特征基 $e_k$，对应实特征值 $\lambda_k$（$0\le k<2n$）。令 $\alpha=\min_{0\le k<2n}|\lambda_k|$，将 $u=\sum_k c_ke_k$ 代入 Parseval 恒等式，得到

$$
\begin{aligned}
\alpha^2\|u\|_2^2
&=\alpha^2\sum_{k=0}^{2n-1}c_k^2,\\
&\le\sum_{k=0}^{2n-1}\lambda_k^2c_k^2
=\|Hu\|_2^2=1.
\end{aligned}
$$

有限的非空特征值集合中存在 $k_0$ 使 $|\lambda_{k_0}|=\alpha$。取 $\lambda=\lambda_{k_0}$、$z=e_{k_0}$，开平方即得所示不等式。$z$ 是选出的特征向量，辅助向量 $u$ 一般并不是特征向量。本例不要求跃迁有上界。

若还满足 [@ex-ch39-p2e-full-inverse-euclidean] 的上界与重复窗口假设，使用其中同一个单位向量 $v$，便有

$$
\begin{aligned}
|\lambda|q(q+1)
&\le2n|\lambda|\,\|Gv\|_2\le2n,\\
\delta:=\min_{\mu\in\operatorname{Spec}(H)}|\mu|
&=|\lambda|\le\frac{2n}{q(q+1)}.
\end{aligned}
$$

这把完整逆矩阵的质量估计转成同一有限开链到零能量的谱距离界。
:::

::: {.example #ex-ch39-p2e-tribonacci-prefix-rate title="指定偶数开前缀的纸面谱界"}
回到实际词 $W$，固定 $0<\rho<1$，令 $t(i)=t_{W_i}$，其中 $t_A=\rho^2$、$t_B=\rho$、$t_C=1$。这些跃迁在所有位置都满足 $0<t(i)\le1$。对每个 $j\ge4$，采用 [@ex-ch39-p2e-aligned-tribonacci-windows] 的显式窗口，写

$$
\begin{aligned}
m&=2q+1,\qquad s=2a,\qquad N_j=2n,\\
q&\ge1,\qquad a+m\le n,\qquad N_j\le128m.
\end{aligned}
$$

这里 $q,a,n$ 都是自然数。相同字母具有相同跃迁，所以窗口中的字等式给出

$$
t\bigl(2a+i+(2q+1)\bigr)=t(2a+i)\qquad(0\le i<2q).
$$

因此前两个例子适用于这同一条 $N_j$ 站点开链：局部矩阵是移位跃迁 $t(2a+\cdot)$ 的块，完整逆矩阵仍取全前缀的 $L(t,n)^{-1}$，没有删除窗口外的站点，也没有添加闭合键。取其中同一个单位向量 $v$，得到 $\delta_{\rho,j}q(q+1)\le N_j$。由 $q\ge1$，

$$
\begin{aligned}
9q(q+1)-2(2q+1)^2&=(q-1)(q+2)\ge0,\\
N_j\delta_{\rho,j}
&\le\frac{N_j^2}{q(q+1)}
\le\frac{128^2(2q+1)^2}{q(q+1)}
\le73728.
\end{aligned}
$$

常数 $73728=128^2\cdot9/2$ 与 $j$ 和 $\rho$ 无关，不声称最优。每个替代迭代都以 $A$ 开头；替代不擦除字母，而这个首字母至少增加一个字母，所以 $L_{j+1}\ge L_j+1$、$L_j\ge j+1$，进而 $N_j\ge L_j-1\ge j$。故 $\delta_{\rho,j}\le73728/N_j\to0$。这一尾段结论不要求另行估计 $j=1,2,3$。

这个界还给出对跃迁参数的一致收敛。对任意 $\varepsilon>0$，取

$$
J=\max\left\{4,\left\lfloor\frac{73728}{\varepsilon}\right\rfloor+1\right\}.
$$

由于 $N_j\ge j$，对每个 $j\ge J$ 和每个 $0<\rho<1$ 都有

$$
0\le\delta_{\rho,j}\le\frac{73728}{N_j}\le\frac{73728}{j}<\varepsilon.
$$

这里 $J$ 与 $\rho$ 无关；结论覆盖整个开区间，不把端点 $\rho=0$ 的退化模型纳入假设。

这是所列窗口构造、完整逆矩阵质量估计与有限维谱转换的纸面应用推导，不带独立 Lean 验证徽章；其中的完整逆矩阵估计由 [@ex-ch39-p2e-full-inverse-euclidean] 从局部定理 [@thm-ch39-p2e-odd-repeat-inverse-mass] 推出，参数对应已在上文写出。有限开链的这一谱界不构造多体基态，也不确定空间切口的纠缠熵或劳齐边界的维数。
:::

::: {.remark #rem-ch39-p2e-tribonacci-zero-energy-asymptotic title="任意偶数 Tribonacci 开链的零能谱距离"}
**手工推导。** 固定 $0<\rho<1$，取任意偶数 $N\ge2$ 和起点 $s\ge0$。在 $N$ 个站点上用实际子词 $W_{[s,s+N-1)}$ 的 $N-1$ 条键构造零对角开链 $H$，第 $i$ 条键的跃迁为 $t_i=\rho^{w(W_{s+i})}$，其中 $(w(A),w(B),w(C))=(2,1,0)$。记 $\delta_\rho(s,N)=\min_{\lambda\in\operatorname{Spec}(H)}|\lambda|$。令 $\beta\in(1,2)$ 为 $\beta^3=\beta^2+\beta+1$ 的根，记 $\Lambda=\beta^4$。对充分大的偶数 $N$，有

$$
\log\frac1{\delta_\rho(s,N)}
=\frac{2\log(1/\rho)}{(\log\Lambda)^2}(\log N)^2
 +O_\rho(\log N).
$$

对数均为自然对数。余项常数与成立的长度阈值都可取为与 $s$ 无关。

**逆矩阵中的区段。** 沿用 [@ex-ch39-p2e-open-chain-residual] 的偶、奇站点分块。正对角元使下双对角块 $C$ 可逆，且 $\delta_\rho(s,N)^{-1}=\|C^{-1}\|_{2\to2}$，因为全链能级为 $C$ 的奇异值及其相反数。前代入给出

$$
\begin{aligned}
\bigl|(C^{-1})_{ij}\bigr|
&=\frac{\prod_{r=j}^{i-1}t_{2r+1}}{\prod_{r=j}^i t_{2r}}\\
&=\rho^{-F(W_{[s+2j,s+2i+1)})},
\qquad 0\le j\le i<N/2.
\end{aligned}
$$

上三角条目为零。每个非零条目对应一个奇数键长的连续区段，起始键 $2j$ 按链内编号为偶数。令 $M(s,N)$ 为这些区段的最大 $F$，每段均从正号重新计数。最大条目绝对值为 $\rho^{-M(s,N)}$。算子范数至少为这一条目绝对值，至多为 Frobenius 范数，后者至多为 $N/2$ 倍的最大条目绝对值。因此，令 $\alpha=\log(1/\rho)$，有

$$
0\le \log\frac1{\delta_\rho(s,N)}-\alpha M(s,N)
\le\log(N/2).
$$

这个关系适用于每个偶数 $N\ge2$。当 $N=2$ 时，$M(s,2)=w(W_s)$，$\delta_\rho(s,2)=t_0$，误差为零。零站点链的谱为空。

**替代层数与电荷上界。** 用附录 O.2.5 的 $\tau=\sigma^4$。给 $A,B,C$ 分别赋予长度权 $1,\beta-1,\beta^{-1}$，与交替电荷的权重 $w$ 分开。由 $\beta^3=\beta^2+\beta+1$，每次施加 $\sigma$ 都使总长度权乘以 $\beta$。各长度权介于 $\beta^{-1}$ 与 $1$ 之间，故对三个字母 $X$ 均有

$$
\Lambda^j/\beta\le |\tau^j(X)|\le\beta\Lambda^j.
$$

由于 $W=\tau^j(W)$，这些像按实际词的次序将 $W$ 分成连续块。令 $P_j$ 为所有 $j$ 层块的所有前缀的最大绝对电荷。每个 $(j+1)$ 层前缀由若干完整 $j$ 层子块与至多一个子块的前缀组成。子块都是奇长，完整部分自然按子块序号交替取号。在三个实际字面像 $\tau(X)$ 中，$C$ 的从零编号位置为 $3,10$ 或只有 $3$，所以任一字面前缀的 $C$ 带符号计数绝对值至多为 $1$。因此完整 $C$ 子块的合计贡献至多为 $|c_j|\le 2j+4$。$A,B$ 子块的电荷分别为 $a_j=2$、$b_j=2-(-1)^j$，且总块数至多为 $13$，它们合计只贡献 $O(1)$。由此

$$
P_0=2,\qquad P_{j+1}\le P_j+2j+O(1),
\qquad P_j\le j^2+O(j+1).
$$

取最小的 $j\ge0$ 使 $\Lambda^j/\beta>N-1$，则 $j=\log N/\log\Lambda+O(1)$。任意链内键区段至多跨两个 $j$ 层块。在一块内，它的绝对电荷由两个前缀之差控制在 $2P_j$ 以内。跨界时，它由左块的后缀与右块的前缀拼成。用左整块的电荷减去左块被省去的前缀电荷，再按拼接公式取绝对值，得上界 $2P_j+2j+4$。因此 $M(s,N)\le 2j^2+O(j+1)$，与起点无关。

**每条链上的匹配下界。** 取最大的 $n\ge0$ 使 $2\beta\Lambda^{n+1}\le N-1$。当 $N$ 充分大时，$n\ge2$ 且 $n=\log N/\log\Lambda+O(1)$。从任一键起点出发，走完所在的 $(n+1)$ 层块的剩余部分，再走完整个后一块，合计至多 $2\beta\Lambda^{n+1}$ 条键。因此链内至少有一个完整的 $(n+1)$ 层块。每个 $\tau(X)$ 都以 $A$ 开头，所以该整块以 $\tau^n(A)$ 开头。记这个 $A$ 块的链内起始键为 $b$。

附录 O.2.5 已构造 $\tau^i(A)$ 的前缀 $U_i$，其长度为 $m_i$，电荷为 $q_i=1-(-1)^i(i^2+3i+1)$。由于 $\tau(A)$ 以 $A$ 开头，各 $\tau^i(A)$ 逐层嵌套。因此对 $1\le k\le n$，$U_{k-1}$ 与 $U_k$ 都是同一 $\tau^n(A)$ 块的前缀。递推式给出 $m_k-m_{k-1}=|\tau^k(C)|$，是正奇数，故 $m_i\equiv i\pmod 2$。这两个前缀末端之间的区段 $v_k$ 长为奇数，起始键为 $b+m_{k-1}$。从该起点重新以正号计数，得到

$$
F(v_k)=(-1)^{k-1}(q_k-q_{k-1})=2k(k+2).
$$

例如，$m_0=0$、$m_1=7$、$m_2=88$，对应 $q_0=0$、$q_1=6$、$q_2=-10$，所以两段的电荷分别为 $6$ 和 $16$。在 $k=n-1,n$ 中选一个使 $b+k-1$ 为偶数，则 $v_k$ 的起始键在链内为偶数，其右端站点也在链内。这给出 $M(s,N)\ge 2k(k+2)=2n^2+O(n)$。代入上下界的层数及逆矩阵估计，得到所述首项系数。

将 $\log(1/\delta_\rho(s,N))$ 减去首项后除以 $\log N$，所得商是否对起点一致收敛以及极限为何，仍待确定。$M(s,N)$ 在一条固定链内选取起点与允许的奇数长度，附录 O.2.5 的 $E(m)$ 则在固定长度 $m$ 上对所有起点取上确界。半填充空间熵取决于负能投影在空间区间上的压缩，另见 [@rem-ch39-p2e-tribonacci-half-filled-interval]。

对每个固定 $\rho$，谱距离衰减快于任意反幂。上例则给出整个 $0<\rho<1$ 上对指定前缀一致的 $73728/N_j$ 界。当 $\rho$ 趋于 $1$，首项系数趋于零。在 $\rho=1$ 的等跃迁链上，正弦本征向量给出最小绝对能量 $2\sin(\pi/[2(N+1)])$。由有限矩阵特征值的连续性，固定参数的超幂律衰减不能在 $\rho$ 趋于 $1$ 时给出参数一致的 $o(1/N)$ 界。
:::

::: {.remark #rem-ch39-p2e-tribonacci-near-zero-mode-fraction title="有限 Tribonacci 开链的近零能模式占比"}
**手工推导。** 固定 $0<\rho<1$。对整数 $N\ge1$ 与 $s\ge0$，取实际 Tribonacci 开链 $H$，键 $i$ 的跃迁为 $t_i=\rho^{w(W_{s+i})}$（$0\le i<N-1$）。权重 $w$、替代 $\tau=\sigma^4$ 和长度倍率 $\Lambda=\beta^4$ 沿用 [@rem-ch39-p2e-tribonacci-zero-energy-asymptotic]。以重数计，记 $p_{N,s}(\varepsilon)$ 为闭窗 $[-\varepsilon,\varepsilon]$ 内的能级数除以 $N$。令 $\alpha=\log(1/\rho)$、$a_\rho=2\alpha/(\log\Lambda)^2$，并取自然对数，则对 $0<\varepsilon<1$ 定义

$$
u=\log\Lambda\sqrt{\frac{\log(1/\varepsilon)}{2\alpha}}.
$$

存在 $\varepsilon_0(\rho)\in(0,1)$ 和正数 $c_\rho,C_\rho,K_\rho$，使每个 $0<\varepsilon<\varepsilon_0(\rho)$、每个 $N\ge1$ 及每个 $s\ge0$ 都满足

$$
c_\rho e^{-u}-\frac{3}{N}
\ \le\ p_{N,s}(\varepsilon)\
\le\ C_\rho e^{-u}+\frac{1}{N}.
$$

若 $N\ge K_\rho e^u$，则 $p_{N,s}(\varepsilon)>0$ 且 $\log(1/p_{N,s}(\varepsilon))=u+O_\rho(1)$，余项对 $N,s,\varepsilon$ 一致。

对下界，先取奇数 $k\ge3$。按 $W=\tau^{k+2}(W)$ 将键字分块时，每个完整块 $\tau^{k+2}(X)$ 都以 $\tau^{k+1}(A)$ 开头。设块的首键在链内编号为 $j$，取站点偏移
$b=j+m_{k-1}$、$d=j+m_k$、$c=j+m_{k+1}$。这里 $m_i=|U_i|$，$U_i$ 是 $\tau^i(A)$ 的前缀，交替电荷为 $q_i=1-(-1)^i(i^2+3i+1)$。各 $\tau^i(A)$ 相互嵌套，故这三个 $U_i$ 都是共同首块 $\tau^{k+1}(A)$ 的前缀。上文的前缀递推式给出 $m_{i+1}-m_i=|\tau^{i+1}(C)|>0$，而 $U_{k+1}$ 后还有非空尾字。因此 $b<d<c$ 都落在该完整块的键指标范围内，也都是物理站点。由 $m_i\equiv i\pmod 2$，$d-b$ 为奇数、$c-b$ 为偶数，对块起点 $j$ 的两种奇偶性都成立。前缀及其电荷见 [@thm-ch39-p2e-tribonacci-prefix-log-refutation] 的证明。

记 $F([v,z))$ 为链内键 $v,\ldots,z-1$ 的交替电荷，首项取正号。由于 $m_{k-1}$ 是偶数，从 $b$ 重新计数得到

$$
\begin{aligned}
F([b,d))&=q_k-q_{k-1}=2k(k+2),\\
F([b,c))&=q_{k+1}-q_{k-1}=-4k-6.
\end{aligned}
$$

在该块内取试探向量 $x$，只在 $b+1,b+3,\ldots,c-1$ 上非零。置 $x_{b+1}=1/t_b$，并对 $i=b+1,b+3,\ldots,c-3$ 递推

$$
x_{i+2}=-\frac{t_i}{t_{i+1}}x_i.
$$

与支撑同奇偶性的各行都为零。在递推涉及的每个中间站点 $i+1$，两项跃迁贡献相消。每个支撑站点 $i$ 都有 $|x_i|=\rho^{-F([b,i))}$，这是初值与递推逐项给出的。$Hx$ 只在 $b,c$ 处非零，其分量分别为 $t_bx_{b+1}=1$ 和 $t_{c-1}x_{c-1}$，后者的绝对值为 $\rho^{-F([b,c))}=\rho^{4k+6}$。因此

$$
\|x\|_2\ge |x_d|=\rho^{-2k(k+2)},\qquad
\frac{\|Hx\|_2}{\|x\|_2}\le\sqrt{2}\,\rho^{2k(k+2)}.
$$

取不小于 $\max\{3,u/\log\Lambda\}$ 的最小奇数 $k$。当 $\varepsilon$ 充分小时，$k<u/\log\Lambda+2$，且
$\sqrt{2}\,\rho^{2k(k+2)}\le\varepsilon\sqrt{2}\,e^{-4\alpha k}\le\varepsilon$。将各完整块的 $x$ 归一化。它们的支撑彼此不交，且各自的 $Hx$ 也支撑在本块的键指标内，所以像的支撑同样彼此不交。于是对这些向量张成空间中的每个 $y$，有
$\langle y,H^2 y\rangle=\|Hy\|_2^2\le\varepsilon^2\|y\|_2^2$。极小极大原理给出 $H^2$ 在 $[0,\varepsilon^2]$ 内的特征值数至少为完整块数，这正是 $H$ 在闭窗内的计数下界。

每个块最多有 $\beta\Lambda^{k+2}\le\beta\Lambda^4 e^u$ 条键，链含 $N-1$ 条键，两端至多各有一个不完整块。故完整块至少有 $(N-1)/(\beta\Lambda^4 e^u)-2$ 个，给出所述下界，可取 $c_\rho=1/(\beta\Lambda^4)$。这里用了 [@rem-ch39-p2e-tribonacci-zero-energy-asymptotic] 的块长估计。

对上界，谱距估计给出常数 $B_\rho>0$，使充分大的偶数长度 $m$ 上有 $\log(1/\delta_\rho(s,m))\le a_\rho(\log m)^2+B_\rho\log m$，长度阈值与 $s$ 无关。其余偶数 $m\ge2$ 只有有限种长度，每种长度只有有限个键字，正跃迁保证每个对应的偶数开链可逆。这些短链的谱距因而有共同的正下界。取 $D_\rho>B_\rho/(2a_\rho)$，将 $e^{u-D_\rho}$ 向下取偶数，记作 $L$。当 $\varepsilon$ 充分小时，$L\ge e^{u-D_\rho}/2$，且对适用谱距估计的偶数 $m\le L$，

$$
\begin{aligned}
\log(1/\delta_\rho(s,m))&\le a_\rho(u-D_\rho)^2+B_\rho(u-D_\rho)\\
&<a_\rho u^2=\log(1/\varepsilon).
\end{aligned}
$$

最后一个严格不等式来自展开后的线性项系数 $B_\rho-2a_\rho D_\rho<0$。再把 $\varepsilon$ 取到短链的共同谱距下界以下，则所有偶数长度 $2\le m\le L$ 的开链都有 $\delta_\rho(s,m)>\varepsilon$。见 [@rem-ch39-p2e-tribonacci-zero-energy-asymptotic]。

若 $N$ 为偶数，将链分成长度 $L$ 的块和一个可能为空的偶数余段。断键后的直和在闭窗内没有能级。断开一条键使矩阵改变至多秩二，且断键数至多为 $N/L$。对两个相差秩 $r$ 的同维厄米矩阵，把任一矩阵对应累积计数的谱子空间与差矩阵的核相交，至多损失 $r$ 维。交换两个矩阵再用极小极大原理，便知累积计数之差的绝对值至多为 $r$，严格和非严格阈值都适用。闭窗计数等于 $\#\{\lambda\le\varepsilon\}-\#\{\lambda<-\varepsilon\}$，所以恢复这些键至多增加 $4N/L$ 个窗内能级。若 $N$ 为奇数，删去末站得到偶数主子矩阵。由交错，全链在上述两个阈值处的累积计数分别比主子矩阵多零或一，所以闭窗计数至多多一个。单站点链只有一个零能级。因而可取 $C_\rho=8e^{D_\rho}$。

取 $K_\rho\ge6/c_\rho$，则 $N\ge K_\rho e^u$ 时，$p_{N,s}(\varepsilon)$ 介于 $(c_\rho/2)e^{-u}$ 和 $(C_\rho+1/K_\rho)e^{-u}$ 之间，取对数即得结论。偶数链的能级正负成对且零能级缺席，因此半填充占据的负能级中，落在 $[-\varepsilon,0)$ 的比例也为 $p_{N,s}(\varepsilon)$。
:::

对平面斑块，[附录 O.2.2](ch39-s05-s08-s02-maximal-entropy.md#sec-ch39-s05-s08-s02-maximal-entropy) 的邻近图态用独立于切口的统一局域规则，在子瓦片切口上实现 $\Theta(R_n^{D_F})$ 熵与谱隙 $1$。下文 [@rem-ch39-p2e-tribonacci-half-filled-interval] 给出半填充跃迁链的区间熵上界，并证明在 $2n$ 个格点的链中，中点熵超过任意固定阈值的半链长 $n$ 占自然密度一。每个起点都存在中点熵有界的子序列。[@rem-ch39-p2e-tribonacci-bounded-midpoints] 典型半链长的中点熵为对数阶。[@rem-ch39-p2e-tribonacci-typical-midpoint-order] 典型首项系数见 [@rem-ch39-p2e-tribonacci-typical-entropy-coefficient]，更严格的相互作用条件见 [@prob-ch39-p2e-fractal-horizon]。

下面的全序列收敛定理只需 [@thm-ch39-p2e-tribonacci-prefix-log-refutation] 中构造的实际前缀：奇数层的正电荷无界，因而可使完整逆矩阵的一个条目充分大。

::: {.theorem #thm-ch39-p2e-tribonacci-open-chain-zero-gap title="实际正跃迁 Tribonacci 开链的全序列谱距离趋零" lean="D5/S3/Quantum/Dynamics/TribonacciOpenPathGap.gap_tendsto_zero"}
取 $\sigma(A)=AB$、$\sigma(B)=AC$、$\sigma(C)=A$ 的从 $A$ 出发的实际不动词 $W$，以及权重 $w(A)=2$、$w(B)=1$、$w(C)=0$。对每个固定实数 $0<\rho<1$，令 $t_i=\rho^{w(W_i)}$。对整数 $j\ge1$，令

$$
\begin{aligned}
L_j&=|\sigma^j(A)|,\qquad N_j=2\lfloor L_j/2\rfloor,\\
(h_{\rho,j})_{ab}&=\begin{cases}
t_a,&a+1=b,\\
t_b,&b+1=a,\\
0,&\text{其他情形},
\end{cases}\quad 0\le a,b<N_j,\\
\delta_{\rho,j}&=\min\{|\lambda|:\lambda\in\operatorname{Spec}(h_{\rho,j})\}.
\end{aligned}
$$

矩阵作用于 $\mathbb C^{N_j}$，对角线为零，只有最近邻物理键 $t_0,\ldots,t_{N_j-2}$，没有首尾闭合键；其特征值均为实数。则

$$
\lim_{j\to\infty}\delta_{\rho,j}=0.
$$

等价地，对每个 $\varepsilon>0$，存在整数 $J\ge1$，使每个整数 $j\ge J$ 都满足 $0\le\delta_{\rho,j}<\varepsilon$。
:::

::: {.proof #pf-ch39-p2e-tribonacci-open-chain-zero-gap}
本证明依照 [源声明 `gap_tendsto_zero`](lean:D5/S3/Quantum/Dynamics/TribonacciOpenPathGap.gap_tendsto_zero) 的陈述与论证展开。

先固定一个真实的奇长前缀，再把同一个前缀放进所有足够长的开链。沿用 [@thm-ch39-p2e-tribonacci-prefix-log-refutation] 证明中的 $\tau=\sigma^4$、$F$ 与

$$
U_0=\varepsilon,\qquad U_{n+1}=\sigma^{4(n+1)}(C)U_n,\qquad m_n=|U_n|.
$$

该证明已逐字建立 $U_n=W_{[0,m_n)}$ 以及 $F(U_n)=1-(-1)^n(n^2+3n+1)$。每个新增块 $\sigma^{4(n+1)}(C)$ 都为奇长，所以 $m_{n+1}\equiv1+m_n\pmod2$。由 $m_0=0$ 归纳得到 $m_n\equiv n\pmod2$。故对每个奇数 $n$，可写

$$
m_n=2q+1,\qquad F(U_n)=(n+1)(n+2)>0.
$$

设 $N_j\ge m_n+1$，记 $M=\lfloor L_j/2\rfloor$，则 $N_j=2M$ 且 $q<M$。取整条物理开链 $H=h_{\rho,j}$。使用 [@ex-ch39-p2e-open-chain-residual] 的双对角块 $B=L(t,M)$、正块 $C$ 与 $D=\operatorname{diag}((-1)^r)_{r=0}^{M-1}$；它们满足

$$
\begin{aligned}
B_{r,r}&=t_{2r},\qquad B_{r,r-1}=-t_{2r-1},\\
D^2&=I,\qquad DCD=B.
\end{aligned}
$$

第二个矩阵元素公式用于 $1\le r<M$。所有 $t_i>0$，所以 $B$ 的对角元非零，普通逆矩阵 $G=B^{-1}$ 存在，且 $C^{-1}=DGD$。把站点按偶数 $2r$、奇数 $2r+1$ 排列，整条开链及其逆为

$$
\begin{aligned}
H&=\begin{pmatrix}0&C\\C^{\mathsf T}&0\end{pmatrix},\\
H^{-1}&=\begin{pmatrix}0&(C^{-1})^{\mathsf T}\\C^{-1}&0\end{pmatrix}.
\end{aligned}
$$

这里两式都表示置换后的坐标；$H$ 的可逆性也随之得到。前代入的首列从 $G_{0,0}=1/t_0$ 开始，对 $1\le r<M$ 满足 $t_{2r}G_{r,0}=t_{2r-1}G_{r-1,0}$，因而

$$
G_{q,0}=\frac{\prod_{r=0}^{q-1}t_{2r+1}}{\prod_{r=0}^{q}t_{2r}}>0.
$$

这就是前述 Green 元素公式在起点零的情形，$q=0$ 时分子按空积 $1$ 计。回到物理站点，$D$ 的符号给出 $(H^{-1})_{2q+1,0}=(-1)^qG_{q,0}$。代入实际跃迁 $t_i=\rho^{w(W_i)}$，注意分母包含最后一条偶数键 $t_{2q}$，得到

$$
\begin{aligned}
|(H^{-1})_{2q+1,0}|&=G_{q,0}\\
&=\rho^{-\sum_{i=0}^{2q}(-1)^iw(W_i)}\\
&=\rho^{-F(U_n)}=\rho^{-(n+1)(n+2)}.
\end{aligned}
$$

用到的物理键恰在 $0,\ldots,2q$ 内，站点 $2q+1<N_j$；$N_j\ge|U_n|+1$ 正是保留最后这条键及其右端站点的条件。这里取的是完整 $N_j$ 站点矩阵的逆元素，外侧站点都保留，没有以局部压缩的逆替代它，也没有补接边界键。

谱转换使用复欧氏空间上的诱导算子范数 $\|T\|_{2\to2}=\sup_{\|v\|_2=1}\|Tv\|_2$。以单位坐标向量 $e_0$ 测试，

$$
|(H^{-1})_{2q+1,0}|\le\|H^{-1}e_0\|_2\le\|H^{-1}\|_{2\to2}.
$$

此处不使用逐元素最大值范数。$H$ 是可逆 Hermitian 矩阵，其逆仍为 Hermitian，逆的特征值为原特征值的倒数。有限维谱定理使 $H^{-1}$ 的欧氏算子范数等于其特征值绝对值的最大值；所以存在原矩阵的实特征值 $\lambda$，满足

$$
\begin{aligned}
|\lambda|&=\|H^{-1}\|_{2\to2}^{-1},\\
0\le\delta_{\rho,j}&\le|\lambda|\le\rho^{(n+1)(n+2)}.
\end{aligned}
$$

最后给定 $\varepsilon>0$。因 $0<\rho<1$，可选自然数 $k$ 使 $\rho^k<\varepsilon$，再固定奇数 $n=2k+1$。有 $(n+1)(n+2)\ge k$，故上述界小于 $\varepsilon$。实际替代长度满足 $L_j\ge j+1$，从而 $N_j\ge L_j-1\ge j$；因此存在 $J\ge1$，使所有 $j\ge J$ 都有 $N_j\ge m_n+1$，并适用同一个前缀的估计。$n$ 只按 $\rho,\varepsilon$ 选择一次，此后每个 $j\ge J$ 都得到 $0\le\delta_{\rho,j}<\varepsilon$，并非只挑出一条子序列。

源声明将 $j=0$ 时的 `gap` 定义为 $0$，以避开零维矩阵的空特征值集合；$j\ge1$ 时 $L_j\ge2$，其定义正是这里非空有限实谱的最小绝对值。这个单点约定不改变极限。

完整证明由 Lean 内核检查。
:::

这条单独的收敛定理只陈述每个固定正 $\rho$ 的全序列极限；它的单个逆矩阵条目论证不提供 $1/N_j$ 速率。前面的 [@ex-ch39-p2e-tribonacci-prefix-rate] 已用实际重复窗口与完整逆矩阵质量估计给出更强的 $73728/N_j$ 纸面界及参数一致收敛。固定参数、任意起点的锐谱渐近式见 [@rem-ch39-p2e-tribonacci-zero-energy-asymptotic]。这条开链的切口与内部窗几何之间的关系仍须建立。

**强 $C$ 键填充（手工推导，应用面积律）。** 取一条非空开链，以不动词 $W$ 的有限子词为键序列，跃迁取 $(t_A,t_B,t_C)=(\rho^2,\rho,1)$，固定 $0<\rho<(\sqrt5-1)/2$。令 $b=\rho+\rho^2$，以 $k$ 计实际 $C$ 键。每个替换像以 $A$ 起首，非 $A$ 字母只出现在像的末尾，故非 $A$ 字母不会相邻。$CAC$ 需要两个相邻的 $B$ 产生相接的两个 $AC$，因而也不出现。将偶、奇站点间跃迁块 $T$ 的奇异值 $\sigma_i$ 按降序排列，其中正值给出单粒子能级对 $\pm\sigma_i$。按 $C$ 二聚体的端点选取行和列，所得子矩阵是置换矩阵。两个二聚体之间的连接键必为 $CAC$、$CBC$ 或 $CCC$ 的中间一键，而三种子词都被排除。由奇异值的极小极大原理，$k>0$ 时 $\sigma_k\ge1$。

减去秩为 $k$ 的 $C$ 键匹配后，每个站点至多连两条键，其中至多一条为 $B$。因此每行、每列的绝对值和至多为 $b$。故剩余矩阵的算子范数至多为 $b$。若 $\sigma_{k+1}$ 存在，则 $\sigma_{k+1}\le b$。取 $\mu=-(1+b)/2$，则 $\mu$ 以下恰有 $k$ 个能级，零模在其上方。占据这些能级得到 $\sum_i(\varepsilon_i-\mu)n_i$ 的唯一 Slater 基态，$k=0$ 时为真空。改变任一占据至少耗能 $(1-b)/2$，这给出整个 Fock 空间的谱隙下界。

有限开链的 Jordan–Wigner 变换在站点占据基下给出一致有界的最近邻自旋项和在位场。对固定 $\rho$，Hastings 面积律给出该有隙基态与链长无关的前缀熵上界。由纯态两侧熵相等和次可加性，任一区间的熵至多为其补集两端片段的熵之和。

指定偶数前缀的首键为 $A$，首站点不属于 $C$ 二聚体，故 $k<N_j/2$。例如，$N_3=6$ 时键序列为 $ABACA$，强 $C$ 键填充占据 $k=1$ 个模式，半填充占据 $3$ 个。[Hastings，《一维量子系统的面积律》](https://doi.org/10.1088/1742-5468/2007/08/P08024)

**填充全部 $B,C$ 二聚体（手工推导）。** 在实际有限开链上，令 $k$ 为 $B,C$ 键的总数。这些键组成匹配。对 $0<\rho<1/(2\sqrt2)$，化学势 $\mu=\mp\rho/2$ 在 $N$ 个站点上分别选出 $k$ 和 $N-k$ 个粒子。两种填充的巨正则基态均唯一，能隙至少为 $\rho/2-\sqrt2\,\rho^2$，对各开链一致。对任意连续站点区间 $I$，令 $S(I)$ 为相应定粒子数基态的空间熵，令 $\nu(I)\in\{0,1,2\}$ 为仅有一个端点在 $I$ 内的匹配键数。两种填充均满足

$$
S(I)=\nu(I)\log 2+O\!\left(\rho^2\log(1/\rho)\right)\qquad(\rho\downarrow0).
$$

误差对链长、起点和区间一致，且误差阶最优。对每个固定的 $0<\rho<1/(2\sqrt2)$，区间熵在这些变量上也一致有界。 全部 $0<\rho<1$ 的体谱隙及开链端点的影响见[附录 O.2.6.1](ch39-s05-s08-s06-s01-dimer-bulk-bands.md)。

在 $H_0$ 中仅保留 $B,C$ 跃迁，每个二聚体给出一对非零本征值 $\pm\rho$ 或 $\pm1$，其余单站点能量为零。扰动 $V=H-H_0$ 只含 $A$ 键，且有 $\|V\|\le\sqrt2\,\rho^2$。若出现连续的 $AAA$，第三个 $A$ 之前的两个 $A$ 必为相邻的单字像 $\sigma(C)=A$，但原词中无 $CC$。因此 $V$ 的非零分量仅为一键或两键的路径，范数分别为 $\rho^2$ 或 $\sqrt2\,\rho^2$。对 $H_0+tV$、$0\le t\le1$ 应用 Weyl 界，两处化学势附近均保有所述能隙，占据的能级总数也不变。填满化学势以下的全部能级即给出唯一的 Fock 基态。对增长的实际因子，$k/N\to1-\beta^{-1}$ 对起点一致。字母频率正比于 $(1,\beta^{-1},\beta^{-2})$，除以 $\beta$ 后总和为一。为见一致性，先把长因子按固定替换深度拆成完整块和两端至多两个不完整块。本原性与 Perron 特征向量给出三个块型相同的极限频率，先取因子长度极限即可去掉两端块的影响。

为求小 $\rho$ 估计，取 $\mu=-\rho/2$、$P=\mathbf1_{(-\infty,\mu)}(H)$，并记 $P_0$ 为 $H_0$ 对应的投影。令 $q=2\sqrt2\,\rho<1$。在 $z=\mu+it$ 上，块对角预解式 $R_0(z)=(z-H_0)^{-1}$ 的范数至多为 $(t^2+(\rho/2)^2)^{-1/2}$。$P-P_0$ 的竖线积分只含 $(R_0 V)^jR_0$、$j\ge1$ 各项。对每个本征值 $E$，标量函数 $(\mu+it-E)^{-1}/(2\pi)$ 的对称积分为 $\tfrac12\operatorname{sgn}(\mu-E)$，两个投影相减时常数项抵消。包括因子 $1/(2\pi)$ 在内，第 $j$ 项的范数积分至多为

$$
\frac{q^j}{2\pi}\int_{-\infty}^{\infty}(1+y^2)^{-(j+1)/2}\,dy
\le \tfrac12q^j .
$$

该可积几何级数允许逐项积分。沿链依次排列单站点块和二聚体块，每个 $V$ 因子只连接相邻块。因此 $P-P_0$ 在相距 $r$ 的两块间的矩阵块，其范数至多为 $q^{\max(1,r)}/[2(1-q)]$。

对一个前缀切口，至多一个块同时接触两侧。在块距离 $r\ge1$ 处，跨过切口的有序块对至多有 $r+1$ 对。各块维数至多为二，故每个受限矩阵块的迹范数至多为算子范数的两倍。对任意区间，将补集分成两端，在两处边界分别应用此估计。令 $Q$ 投影到 $I$ 的坐标，并记 $U=1-2P$、$U_0=1-2P_0$、$Z=QU(1-Q)$、$Z_0=QU_0(1-Q)$。预解式级数给出 $\delta=\|U-U_0\|\le q/(1-q)$。对矩阵块求和得 $\epsilon=\|Z-Z_0\|_1=O(\rho)$，对 $0<\rho\le1/8$ 一致。对每个 $q<1$，该和均有限。

下文的定粒子数论证也适用于这里的 Slater 态。把 $I$ 移到左端片段之前时，站点部分迹每个非零项的两个振幅在 $I$ 内具有相同的粒子数，交换符号因此相消。故站点熵为 $\operatorname{Tr}h(QPQ|_{\operatorname{ran}Q})$。由 O.2.8 的公式，这也等于 $\sum_j\varphi(z_j)$，其中 $z_j$ 是 $Z$ 按降序排列的奇异值，$\varphi(z)=h((1-\sqrt{1-z^2})/2)$ 是 $1$-Lipschitz 函数。$Z_0$ 的奇异值中，每个被切开的二聚体各贡献一个 $1$，其余均为零。记 $\nu=\nu(I)$。[@rem-ch39-p2e-tribonacci-maximal-entropy-coefficient]

在这 $\nu$ 个被切开的二聚体落在 $I$ 内的端点所张成的子空间上，$QU_0x=0$。由 $U$ 的酉性，在此子空间上有 $\|Z^*x\|^2=\|x\|^2-\|QUx\|^2\ge(1-\delta^2)\|x\|^2$。当 $\delta<1$ 时，由极小极大原理得 $j\le\nu$ 时 $z_j\ge\sqrt{1-\delta^2}$，故这些项的熵之和比 $\nu\log 2$ 至多少 $\nu\delta^2$。由奇异值的迹范数变差不等式，$\sum_{j>\nu}z_j\le\epsilon$。由 $p=(1-\sqrt{1-z^2})/2\le z^2/2$ 与 $h(p)\le p\log(e/p)$ 得 $\varphi(z)\le z^2\log(e/z)$。因 $z\log(e/z)$ 在 $[0,1]$ 上递增，当 $\epsilon\le1$ 时有
$$
-\nu\delta^2\le S(I)-\nu\log 2\le\epsilon^2\log(e/\epsilon),
$$
右端在 $\epsilon=0$ 时取零。这给出一致误差界。对每个固定的 $q<1$，由 $\varphi(z)\le z$ 还有 $S(I)\le\|Z\|_1\le 2+\epsilon$。

按站点交替变号的算子 $D$ 满足 $DHD=-H$。在 $\mu=+\rho/2$ 时，占据投影为 $1-DPD$，故其区间占据数与 $\mu=-\rho/2$ 时的占据数互补，两者的熵完全相同。

取实际前缀 $ABA$ 作为四站点链的键序列，令 $I=\{0\}$ 为首站点。此时 $k=1$，且 $\nu(I)=0$。能量 $E=(\rho+\sqrt{\rho^2+4\rho^4})/2$ 的本征向量正比于 $(u,1,1,u)$，其中 $u=\rho^2/E$。作用 $D$ 后得到能量为 $-E$ 的模式，它是 $\mu=-\rho/2$ 时唯一占据的模式。首站点占据数为 $p=u^2/[2(1+u^2)]=\rho^2/2+O(\rho^4)$，故 $S(I)=h(p)=\rho^2\log(1/\rho)+O(\rho^2)$。因此，两种填充均能达到上述误差阶。

**共同的化学势区间。** 固定 $0<\rho<1$，令 $a=\rho^2$。对 $w\in\{BCB,BCBCB,BCBBCB\}$，令 $D_w$ 为上双对角矩阵，对角在 $B$ 处取 $\rho$、在 $C$ 处取 $1$，上次对角取 $a$。记 $L(\rho)=\min_w\sigma_{\min}(D_w)$。取 $\eta>0$，在所有非空实际有限开链上，化学势 $\mu=-\eta$ 和 $+\eta$ 分别选中唯一的 $k$ 粒子和 $(N-k)$ 粒子基态，且具有共同正隙，当且仅当

$$
\sqrt2\,a<\eta<L(\rho).
$$

若遍历所有偶数站点数 $N\ge2$ 和所有起点，精确区间是 $a<\eta<L(\rho)$。后一区间也恰适用于所有 $k\ge1$ 的链，站点数可奇可偶。对每类链及其区间内的 $\eta$，Fock 能隙下确界为 $\min\{\eta-E,L(\rho)-\eta\}$，其中 $E$ 是该区间的下端点。

由替代 $\sigma(A)=AB$、$\sigma(B)=AC$、$\sigma(C)=A$ 可重建键词。每个替代像都以 $A$ 开头，$B$ 和 $C$ 只出现在像的末尾，故相邻两个 $A$ 之间只有空词、$B$ 或 $C$。将各间隔替代后接上下一个像的首字母 $A$，得到相邻两个 $B$ 之间的 $A,ACA,AA$。再做一次，得到相邻两个 $C$ 之间的 $ABA,ABAABA,ABABA$。每个 $AA$ 由 $\sigma(C)$ 和下一个像的首字母 $A$ 组成。因此若 $v$ 是相邻两个 $C$ 之间的词，则有带标记的词 $A\sigma(v)AA$。去掉两端的 $AA$，得到 $BACAB,BACABABACAB,BACABACAB$。按二聚体词 $BCB,BCBCB,BCBBCB$ 的顺序，这三个带完整标记的词在 $\sigma^7(A)$ 中分别从第 $43,19,6$ 条键开始，从零计数。替代的本原性保证任意有限子词都有两侧带完整标记的重现。

将 $H$ 的本征值按 $\lambda_1\ge\cdots\ge\lambda_N$ 排列。对 $k\ge1$，先压缩到 $2k$ 个二聚体端点。每个 $AA$ 间隔将压缩矩阵断开。各连通分量的奇偶块为 $D_w$ 或其转置，链的物理端点可能使它成为连续截块。连续双对角截块的逆等于完整逆矩阵的相应主块，因此截取只会使最小奇异值增大或不变。由交错性，$\lambda_k\ge L(\rho)$。去掉标记所得的三个词本身都是 $N=2k$ 的实际偶数链，取到最小值的词使该不等式取等。

对 $k\ge1$ 的另一侧谱边，保留所有不属于二聚体的站点和每个二聚体的一个端点。末端没有 $AA$ 时全取右端点。末端有 $AA$ 而首端没有时全取左端点。两端都有 $AA$ 时，取第一个二聚体的右端点，其余取左端点。第一个完整标记间的词至少有三个以单个 $A$ 相连的二聚体，故切换处跨过单个 $A$。由此，内部 $AA$ 至多接触一个保留的二聚体端点，边界 $AA$ 只保留连接两个非二聚体站点的键。压缩后只有孤立站点和权重为 $a$ 的孤立键，交错性给出 $\lambda_{k+1}\le a$。当 $k=0$ 时，键词只有空词、$A$ 和 $AA$，最大能量依次为 $0,a,\sqrt2\,a$。$\sigma^4(A)$ 中第 $0$、$6$ 条键开始的两站点 $A$ 和三站点 $AA$ 分别取到相应下端点。含二聚体的链也能取到下端点 $a$。同从第 $6$ 条键开始的五站点 $AABA$ 有本征值 $a$，对应向量为 $(1,1,0,-a/\rho,-a/\rho)$，且 $\lambda_1\ge\rho>a$。交替站点变号使能量正负配对。Fock 能隙等于化学势到单粒子谱的距离。每个有效端点都在其见证链上给出零激发能，越过端点则改变该链的粒子数。由 $L(\rho)\ge\rho-a$，原取法 $\eta=\rho/2$ 在全体有限链上恰适用于 $\rho<1/(2\sqrt2)$，在全体偶数链上恰适用于 $\rho<1/2$。

偶数链的区间非空当且仅当 $\rho<(\sqrt5-1)/2$。全体有限链的区间非空当且仅当 $\rho<\rho_*$，其中 $\rho_*$ 是 $L(\rho_*)=\sqrt2\,\rho_*^2$ 的唯一解，且

$$
\frac{509071787}{10^9}<\rho_*<\frac{509071788}{10^9}.
$$

令 $m_j$ 在 $B$ 处取 $1$、在 $C$ 处取 $2$。交替符号的对角共轭使 $D_w/a$ 的逆在 $i\le j$ 处的条目为 $\rho^{m_i+\cdots+m_j}$。当 $\rho$ 增至 $\rho'$，每个非零条目至少乘上 $\rho'/\rho>1$。在非负向量上比较可知逆矩阵的算子范数严格递增，故 $L(\rho)/a$ 连续且严格递减。令 $x=\rho^{-2}$，则 $(D_w/a)^*(D_w/a)-cI$ 的顺序主子式满足

$$
p_0=1,\quad p_1=x^{m_1}-c,\quad
p_j=(x^{m_j}+1-c)p_{j-1}-x^{m_{j-1}}p_{j-2}.
$$

取 $c=1$、$x=(3+\sqrt5)/2$，用 $x^2=3x-1$ 化简。三组主子式都以 $x-1,4x-2,5x-2$ 开头。$BCBCB$ 后接 $24x-9,29x-11$，$BCBBCB$ 后接 $3x-1,8x-3,0$。此前主元为正，最后一个零给出 $L/a=1$。取 $c=2$ 代入上述有理下界，各主子式全正。代入有理上界，只有 $BCBBCB$ 的最后一个主子式变负，由此夹定 $\rho_*$。

对每条有限子词均来自 $W$ 的双向链，$a<\eta<L(\rho)$ 足以保证 $\pm\eta$ 处的单粒子能隙下界 $g=\min\{\eta-a,L(\rho)-\eta\}$。把有限支撑向量及其相邻站点放入偶数有限窗口，再由稠密性将 $\|(H-\mu)v\|\ge g\|v\|$ 延及整轴。用多项式逼近在有隙谱上等于费米阶跃函数的连续截断函数，得到有限窗口投影到整轴投影的局部收敛。对固定多项式，整轴与窗口中的对角元在两端有界宽度的区域之外相等。将有限链的二聚体计数代入归一化迹，给出两种体相密度 $1-\beta^{-1}$ 和 $\beta^{-1}$。在 $z=\mu+it$ 处，分块预解式恒等式给出区间与补集间的块秩至多为二，范数至多为 $\min\{g^{-1},2/t^2\}$。沿竖直线积分可一致界定 $\|Z\|_1$，而 $S(I)\le\|Z\|_1$。局部收敛也将上文小 $\rho$ 时切开二聚体的熵估计延至体相。双向体相能隙的精确端点仍待确定。

::: {.remark #rem-ch39-p2e-tribonacci-half-filled-interval title="实际 Tribonacci 开链的半填充区间熵"}
**手工推导。** 固定 $0<\rho<1$。从 $A$ 出发，按 $A\mapsto AB$、$B\mapsto AC$、$C\mapsto A$ 替换得到 Tribonacci 不动词 $W$。对任意偶数 $N\ge2$ 和起点 $s\ge0$，取实际子词 $W_{[s,s+N-1)}$ 的 $N-1$ 条键。全链的单粒子哈密顿量 $H$ 在站点 $0,\ldots,N-1$ 上具有零对角，键 $(i,i+1)$ 的跃迁为 $t_{W_{s+i}}$，其中 $(t_A,t_B,t_C)=(\rho^2,\rho,1)$。两物理端点之间无闭合键。正跃迁使偶数开链可逆（见下文的双对角块），而交替站点符号给出正负能级配对。因此占据负能投影 $P_-$ 的全部 $N/2$ 个模式，得到 $\mu=0$ 的唯一 Slater 基态。对站点集合 $I$，记该态在费米占据基的站点张量积上作部分迹所得的熵为 $S(I)$，以自然对数计。对每个连续区间 $I$，有

$$
S(I)\le C_\rho\bigl[\log(2+\min\{|I|,N-|I|\})\bigr]^2 .
$$

常数 $C_\rho$ 与 $N$、$s$ 及区间位置无关。奇数区间满足 $S(I)\ge\ln 2$，单站点恰取 $\ln 2$。

设 $J:\mathbb C^{|I|}\to\mathbb C^N$ 为区间坐标的包含映射，$Q=JJ^*$ 投影到这些坐标，$C_I=J^*P_-J$ 为区间关联矩阵。Slater 态的熵为 $S(I)=\operatorname{Tr} h(C_I)$，其中 $h(x)=-x\log x-(1-x)\log(1-x)$，且 $h(0)=h(1)=0$。为将前缀公式用于内部区间，把 $I$ 移到左端片段之前，同时保持三段内部顺序。Slater 行列式的振幅因此乘以 $(-1)^{n_L n_I}$，其中 $n_L,n_I$ 是左段和区间的占据数。部分迹的每个乘积固定外侧占据串，全态固定粒子数又使两个非零振幅的 $n_I$ 相同，故交换符号相消。于是重排后的字面前缀部分迹就是原来的区间约化态。[附录 O.2.3 的 Slater 前缀推导与 Peschel 文献出处](ch39-s05-s08-s03-slater-prefix.md#rem-ch39-p2e-physical-tribonacci-interface)。

全链的交替符号矩阵 $D=\operatorname{diag}((-1)^i)$ 满足 $DHD=-H$，故 $DP_-D=1-P_-$。限制到区间的 $D_I=J^*DJ$ 满足 $D_IC_ID_I=1-C_I$，所以关联本征值以 $x,1-x$ 配对。奇数维至少有一个 $1/2$，它贡献 $\ln 2$。例如只保留站点 $i$ 时，$(P_-)_{ii}=1-(P_-)_{ii}$，所以空位与占据的概率各为 $1/2$，单点熵为 $h(1/2)=\ln 2$。

对非空偶数区间 $I$，置 $\ell=|I|$，以 $a$ 记其首站点，令 $H_I=J^*HJ$ 为删去跨区间键得到的局部开链。其内部跃迁为 $u_r=t_{W_{s+a+r}}$（$0\le r\le\ell-2$）。按区间内的偶、奇站点重排，$H_I$ 的非对角块 $T$ 是下双对角矩阵，对角为 $u_{2i}$，次对角为 $u_{2i-1}$。其正对角给出可逆性，也适用于取 $I$ 为全链。双对角回代给出 $0\le j\le i<\ell/2$ 时

$$
\bigl|(T^{-1})_{ij}\bigr|
=\frac{\prod_{r=j}^{i-1}u_{2r+1}}{\prod_{r=j}^{i}u_{2r}}
=\rho^{-F(v)},\qquad v=W_{[s+a+2j,s+a+2i+1)} .
$$

上三角条目为零。$v$ 有 $2(i-j)+1$ 条键，$F(v)$ 是从正号开始、权重 $(2,1,0)$ 的交替电荷。冻结的交替电荷界给出 $|F(v)|\le C_0[\log(|v|+2)]^2$，$C_0$ 对所有因子统一。见 [@thm-ch39-p2e-tribonacci-uniform-log-squared]。

$H_I^{-1}$ 的非对角块为 $T^{-1}$ 及其伴随（次序互换），由条目界得到

$$
\|H_I^{-1}\|\le \ell\,\rho^{-C_0[\log(\ell+2)]^2},
\qquad
\delta:=\min_{\lambda\in\operatorname{Spec}H_I}|\lambda|=\|H_I^{-1}\|^{-1}>0 .
$$

这里 $\|\cdot\|$ 为算子范数。每行绝对值和至多 $2$，故 $H_I$ 的绝对能量都在 $[\delta,2]$ 内。全开链使用同一双对角分解。见 [@ex-ch39-p2e-open-chain-residual]。

令 $b$ 为将 $I$ 连至链内补集的实际键数，$0\le b\le2$。每条跨键只给 $K=HJ-JH_I$ 加一个秩一项，所以 $\operatorname{rank}K\le b$。令 $P_\pm$、$R_\pm$ 分别为 $H$、$H_I$ 的正负谱投影。对任一符号，置 $X_\pm=P_\mp J R_\pm$，视作从 $R_\pm$ 子空间到 $P_\mp$ 子空间的算子。若 $A,B$ 分别是这两个子空间上的全链、局部绝对能量算子，则对 $X=X_\pm$ 有

$$
AX+XB=\mp P_\mp K R_\pm,\qquad A\ge0,\quad \delta\le B\le2 .
$$

对 $t>0$，取 $M_t(U)=(U-t)(U+t)^{-1}$，其中标量在算子式中表示恒等算子的倍数。直接相乘得

$$
X-M_t(A)X M_t(B)
=2t(A+t)^{-1}(AX+XB)(B+t)^{-1}.
$$

这个差的秩至多 $b$，且其算子范数至多 $2$，因为 $\|X\|\le1$，两侧的 $M_t$ 都是收缩算子。用 $k=1+\lfloor\log_2(2/\delta)\rfloor$ 个尺度 $t_j=2^j\delta$（$0\le j<k$）。对 $B$ 的每个本征值 $\lambda$，至少有一个 $t_j\le\lambda\le2t_j$，对应的 $|M_{t_j}(\lambda)|\le1/3$，其余因子的绝对值至多 $1$。所以 $B$ 侧乘积的范数至多 $1/3$，$A$ 侧乘积的范数至多 $1$。把 $X$ 与逐次从两侧乘入这些因子所得的矩阵作望远镜求和，每一项是在上述秩至多 $b$ 的差两侧乘以收缩算子。以 $\|\cdot\|_1$ 记奇异值之和（迹范数），得到 $\|X\|_1\le 2bk+\|X\|_1/3$，即 $\|X_\pm\|_1\le3bk$。只有局部能量 $B$ 需要下界 $\delta$。

令 $Y=J^*P_-(1-Q)$，即占据投影从补集到区间的块（以全空间为定义域）。由于 $J^*(1-Q)=0$、$P_-+P_+=1$，有 $R_+Y=X_+^*(1-Q)$、$R_-Y=-X_-^*(1-Q)$，所以 $\|Y\|_1\le6bk$。投影恒等式 $P_-^2=P_-$ 给出 $YY^*=C_I(1-C_I)$。对 $0<x<1$，以 $x,1-x$ 为权重对 $x^{-1/2},(1-x)^{-1/2}$ 用对数的 Jensen 不等式，得

$$
h(x)\le 2\log(\sqrt{x}+\sqrt{1-x})
=\log(1+2\sqrt{x(1-x)})\le2\sqrt{x(1-x)}.
$$

端点由连续性给出。于是 $S(I)\le2\|Y\|_1\le12bk$。局部逆矩阵界给出 $\log(2/\delta)\le\log(2\ell)+C_0\log(1/\rho)[\log(\ell+2)]^2$，故 $S(I)=O_\rho([\log(\ell+2)]^2)$。

奇数区间可去掉一个端点，按次可加性，原熵至多为剩下的偶数区间熵加 $\ln 2$。单点已由上面的计算处理，空区间和全链的熵都为零。最后，纯态给出 $S(I)=S(I^c)$，而补集由两个可能为空的端段 $L,R$ 组成，故 $S(I^c)\le S(L)+S(R)$。两段长度各至多 $N-|I|$，结合直接按 $|I|$ 得到的界，即得所述较小侧长度的统一上界。

**中点熵。** 上界允许熵随链长增长。要证明实际开链确实能达到任意高的熵，可以在切口两侧各取一小段，累加负能投影在两段之间的矩阵元平方。只要这部分贡献足够大，就能给出有限链中点切口纠缠熵的下界。

固定 $0<\rho<1$，记 $E_s(n)$ 为起点 $s$、长度 $2n$ 的实际开链在半填充时左侧 $n$ 个站点的熵。对每个有限 $M$，有

$$
\lim_{L\to\infty}\sup_{s\ge0}
\frac{1}{L}\#\{1\le n\le L:E_s(n)\le M\}=0.
$$

因此，在每个起点（包括原词前缀的 $s=0$），在 $2n$ 个格点的链中，中点熵超过任意固定阈值的半链长 $n$ 占自然密度一。这排除了对实际半填充开链的统一面积律上界。

**替代词的奇偶相位。** 令 $X$ 为每个有限子词都出现在 $W$ 中的双向词的集合，左移为 $(Tx)_j=x_{j+1}$。取附录 O.2.5 的 $\tau=\sigma^4$，三个像为 $ABACABAABACAB$、$ABACABAABAC$、$ABACABA$，长度分别为 $13,11,7$。三像都含三个字母，故 $\tau$ 本原。其语言恰为 $W$ 的有限子词语言，因为 $\tau^k(A)$ 是趋于 $W$ 的前缀，且每个 $\tau^k(a)$ 都出现在 $\tau^{k+1}(A)$ 中。本原替代的标准定理给出双向壳层 $X$ 的唯一不变概率测度 $\mu$ 和对起始位置一致的柱集频率。$W$ 有双向延拓 $w\in X$，因为每个前缀都在 $W$ 中任意远处重现，取这些出现位置的平移并作对角极限即可。参见 [Queffélec，替代动力系统](https://doi.org/10.1007/BFb0081894) 与 [Damanik，命题 2.8 与定理 2.21](https://arxiv.org/abs/math/0509197)

把字母扩充为 $(a,p)$，其中 $p\in\{0,1\}$。若 $\tau(a)=a_0\cdots a_{\ell-1}$，其带标记的像在第 $i$ 位写 $(a_i,p+i\bmod 2)$。三个像均为奇长，故相邻父字母起始标记相反时，展开后标记仍逐位交替。对 $A,B$ 的两个像，$A,B,C$ 各在偶位和奇位出现。例如 $B$ 出现在第 $1,8$ 位，$C$ 出现在第 $3,10$ 位，$A$ 出现在第 $0,7$ 位，均从零计数。$C$ 的像含带标记的 $A$，因此平方替代的每个像都含全部六个字母。这个带标记替代与整体翻转奇偶标记交换。每个 $W$ 的有限子词都出现在某个 $\tau^k(A)$ 中，所以它的两种交替标记都合法。反过来，带标记语言只含这两种标记。于是新的双向壳层是 $X\times\{0,1\}$，移位为 $(x,p)\mapsto(Tx,1-p)$。

本原性给出这个带标记系统的唯一遍历性。任何 $T^2$ 不变概率测度 $\nu$ 都可在相位 $0$ 放置半份 $\nu$，在相位 $1$ 放置半份 $T_*\nu$，得到带标记移位的不变测度。因此 $\nu$ 唯一，且必为 $\mu$。特别地，$\mu$ 对 $T^2$ 遍历。

**整轴投影的跨切口平方和。** 在 $\ell^2(\mathbb Z)$ 上定义

$$
(H_x\psi)_j=t_{x_{j-1}}\psi_{j-1}+t_{x_j}\psi_{j+1},
\qquad (t_A,t_B,t_C)=(\rho^2,\rho,1).
$$

这是范数至多为 $2$ 的自伴算子。所有键为正，故零能递推由两个相邻分量唯一决定，并有 $\dim\ker H_x\le2$。记 $K_x=1_{\{0\}}(H_x)$。算子 $H_x$ 随 $x$ 强连续，因为在有限支撑向量上只读取有限个键，且范数一致有界。核投影与符号算子的矩阵元都可测，可用一致有界的连续函数逐点逼近相应的谱函数，再用谱定理取极限。若 $Re_j=e_{j+1}$，则 $H_{Tx}=R^*H_xR$。因此 $K_x$ 的各对角元有相同的期望 $a\ge0$。由 Tonelli 定理，$\sum_{j\in\mathbb Z}a=\int\operatorname{Tr}K_x\,d\mu(x)\le2$。这迫使 $a=0$。由于 $K_x$ 是正投影，其对角元几乎处处全为零，故 $K_x=0$ 在一个 $T$ 不变的满测集上成立。

在此满测集上，$S_x=\operatorname{sgn}(H_x)$ 是自伴酉算子。交替站点符号 $D$ 给出 $DH_xD=-H_x$，故 $S_x$ 只连接不同奇偶的站点。按奇、偶子空间的顺序，

$$
S_x=\begin{pmatrix}0&U_x^*\\ U_x&0\end{pmatrix},
\qquad U_x:\ell^2(2\mathbb Z+1)\longrightarrow\ell^2(2\mathbb Z)
\ \text{为酉算子}.
$$

分别用 $e_{2m+1}$、$e_{2m}$ 将这两个空间以 $m\in\mathbb Z$ 编号。物理切口 $j<0$ 与 $j\ge0$ 在两套编号中都对应投影 $q=1_{\{m\ge0\}}$。暂略去下标 $x$，记 $A=qUq$、$B=(1-q)Uq$、$C=qU(1-q)$。整轴负能投影是 $P_{-,x}=(1-S_x)/2$，所以其从左半轴到右半轴的矩阵元平方和为 $(\|B\|_2^2+\|C\|_2^2)/4$，其中 $\|\cdot\|_2^2$ 为 Hilbert–Schmidt 范数平方，允许取无穷。两项都有限的事件 $\mathcal F$ 可测，因为范数平方是有限矩阵元平方和的单调极限。

在 $\mathcal F$ 上，酉性给出 $1-A^*A=B^*B$、$1-AA^*=CC^*$，这里 $1$ 是 $q$ 子空间的恒等算子。两缺陷为迹类，故 $A^*$ 是模紧算子的双侧逆，$A$ 为 Fredholm。极分解把 $(\ker A)^\perp$ 酉同构到 $(\ker A^*)^\perp$，并将两缺陷在这些子空间上的限制配对，故迹差只剩两个核的维数差。

$$
\begin{aligned}
k(x)&=\|B_x\|_2^2-\|C_x\|_2^2\\
&=\operatorname{Tr}(1-A_x^*A_x)-\operatorname{Tr}(1-A_xA_x^*)\\
&=\dim\ker A_x-\dim\ker A_x^*=\operatorname{ind}A_x\in\mathbb Z .
\end{aligned}
$$

这给出可测的整数指标。[Avron、Seiler 与 Simon，命题 2.4 与式 (2.16) 的酉压缩指标公式](https://arxiv.org/abs/physics/9803014)

在上述编号下，$R$ 将偶站点 $2m$ 送到奇站点 $2m+1$，并将奇站点 $2m+1$ 送到偶站点 $2(m+1)$。所以 $U_{Tx}=U_x^*S_+$，其中 $S_+e_m=e_{m+1}$ 是编号空间的移位。其矩阵元为 $(U_{Tx})_{ij}=\overline{(U_x)_{j+1,i}}$。在 $B_{Tx}$ 中，$i<0,\ j\ge0$，故转置回 $U_x$ 后只取 $C_x$ 中编号至少为 $1$ 的行。在 $C_{Tx}$ 中，$i\ge0,\ j<0$，故转置回去取 $B_x$ 的全部行并加上第 $0$ 行的右半部分。于是 $\mathcal F$ 在 $T$ 下不变。两块平方和相减时，漏掉和添入的部分合起来正好是 $U_x$ 第 $0$ 行的平方和：

$$
k(Tx)=-k(x)-\sum_{i\in\mathbb Z}|(U_x)_{0i}|^2=-k(x)-1 .
$$

所以 $k(T^2x)=k(x)$。若 $\mu(\mathcal F)>0$，$T^2$ 的遍历性给出 $\mu(\mathcal F)=1$，并迫使可测整数 $k$ 几乎处处取同一个值。上式要求这个常数等于 $-1/2$，矛盾。于是整轴负能投影的跨切口平方和几乎处处无穷。

**有限链与长度密度。** 在有限链上，沿用上面的 $C_I$ 和 $Y$。由 $-\log u\ge1-u$ 及端点连续性，$h(u)\ge2u(1-u)$，故

$$
S(I)\ge2\operatorname{Tr}\bigl(C_I(1-C_I)\bigr)
=2\|Y\|_2^2.
$$

固定 $M$。对上述满测集中的 $x$，可选 $r$ 使整轴负能投影在站点 $[-r,-1]$ 与 $[0,r-1]$ 之间的矩阵元平方和严格大于 $M/2$。存在 $b\ge r$，使所有在键区间 $[-b,b-1]$ 上与 $x$ 相符、站点为 $[-n,n-1]$ 且 $n>b$ 的开链都保持这个严格不等式。否则，可对每个 $b$ 取一条反例，将链外算子延拓为零。这列有界自伴算子在每个有限支撑向量上最终与 $H_x$ 相同，由统一范数界可得强收敛。由于 $K_x=0$，负能谱投影也强收敛到 $P_{-,x}$。链外补零只添零能态，不影响负能投影。固定的 $r\times r$ 子块平方和因此收敛，和严格不等式矛盾。有限链的负能投影正是半填充所用的投影，故这个柱集的每次合格出现都保证 $E_s(n)>M$。[Teschl，《Mathematical Methods in Quantum Mechanics》，引理 6.36 与 6.39](https://www.mat.univie.ac.at/~gerald/ftp/book-schroe/schroe.pdf)

这些柱集的并覆盖满测集。柱集只有可数个，所以给定 $\varepsilon>0$，可取有限并 $\mathcal C$，使 $\mu(\mathcal C)>1-\varepsilon$。设 $b_0$ 为所选柱集的最大半宽。中点对齐后，实际有限链站点是 $[-n,n-1]$，键 $j$ 取自 $w_{s+n+j}$，故当 $n>b_0$ 且 $T^{s+n}w\in\mathcal C$ 时，$E_s(n)>M$。$1_{\mathcal C}$ 连续，唯一遍历性给出的平均访问频率对起点一致收敛到 $\mu(\mathcal C)$。至多 $b_0$ 个初始长度另计，故低熵长度的比例对起点取上确界后，其上极限至多为 $\varepsilon$。令 $\varepsilon$ 趋于零即得所述极限。

每个起点都有中点熵有界的半链长子序列。[@rem-ch39-p2e-tribonacci-bounded-midpoints] 典型半链长的中点熵为对数阶。[@rem-ch39-p2e-tribonacci-typical-midpoint-order] 在附录 O.2.3 指定的偶长度 $N_j$ 上，替代次数 $j$ 为偶数时中点熵按对数阶增长，为奇数时有界。[@rem-ch39-p2e-tribonacci-prefix-midpoint-parity] 偶数层共同的对数首项系数见 [@rem-ch39-p2e-tribonacci-prefix-entropy-coefficient]。 奇数层的两个子列极限相差 $\log 2$。[@rem-ch39-p2e-tribonacci-odd-prefix-entropy-limits][@prob-ch39-p2e-fractal-horizon]

下一段利用近零能模式计数把这个上界收紧到较小一侧长度的对数。[@rem-ch39-p2e-tribonacci-log-interval-entropy]
:::

::: {.remark #rem-ch39-p2e-tribonacci-log-interval-entropy title="半填充区间熵的统一对数上界"}
**手工推导。** 在实际 Tribonacci 开链的半填充基态中，即使零能谱距离随链长以超反幂速度缩小，空间切口的纠缠仍至多按较小侧长度的对数增长。沿用 [@rem-ch39-p2e-tribonacci-half-filled-interval] 的跃迁、站点张量积与熵定义。对每个固定 $0<\rho<1$，存在有限常数 $C_\rho$，使任意偶数 $N\ge2$、任意起点 $s\ge0$ 的实际开链以及任意连续站点区间 $I$ 都满足

$$
S(I)\le C_\rho\log(2+\min\{|I|,N-|I|\}).
$$

以下用局部近零能模式的计数控制距切口较近的站点，再用虚轴格林函数控制较远的站点。所有对数均为自然对数。

**长度与能量尺度。** 记 $\Lambda=\beta^4$、$a_\rho=2\log(1/\rho)/(\log\Lambda)^2>0$。对有限实际开链 $H_A$（连续站点区间 $A$ 上删去外部键所得的主子矩阵），记 $n_A(\varepsilon)$ 为绝对能量不超过 $\varepsilon$ 的本征值数，计入重数。由 [@rem-ch39-p2e-tribonacci-near-zero-mode-fraction]，存在 $\varepsilon_0(\rho)\in(0,1)$ 与 $C_\rho'>0$，使对每个非空 $A$、每个 $0<\varepsilon<\varepsilon_0(\rho)$，

$$
n_A(\varepsilon)\le C_\rho' |A|
 \exp\!\left(-\sqrt{\log(1/\varepsilon)/a_\rho}\right)+1.
$$

此计数上界包含奇数长度和单站点；加一项尤其容纳奇长链的零模。空块的计数和迹均为零。这里所用的上界对任意长度成立。该近零能计数结果中的双侧相对尺度估计才需要 $|A|\ge K_\rho\exp(\sqrt{\log(1/\varepsilon)/a_\rho})$。另一方面，由 [@rem-ch39-p2e-tribonacci-zero-energy-asymptotic]，存在 $B_\rho>0$ 与长度阈值，使每个充分长的偶数站点块 $B$ 的谱距离 $\delta_B=\min_{\lambda\in\operatorname{Spec}H_B}|\lambda|>0$ 满足

$$
\log(1/\delta_B)\ge a_\rho(\log|B|)^2-B_\rho\log|B|.
$$

长度阈值和常数对起点一致。把块的站点次序倒转只产生置换相似矩阵，故两条估计也适用于倒转次序的实际块。

选取常数 $D_\rho>1+B_\rho/(2a_\rho)$，并定义整数尺度 $j$ 上的能量和偶数长度

$$
T_j=e^{-a_\rho j^2},\qquad m_j=2\left\lceil e^{j+D_\rho}/2\right\rceil .
$$

存在只依赖 $\rho$ 的整数 $j_0\ge1$，使每个 $j\ge j_0$ 的 $m_j$ 都超过上述长度阈值。函数 $x\mapsto a_\rho x^2-B_\rho x$ 在 $x\ge j+D_\rho$ 时递增，对充分大的 $j$ 有

$$
a_\rho(j+D_\rho)^2-B_\rho(j+D_\rho)\ge a_\rho(j+1)^2.
$$

因为两边之差关于 $j$ 的一次项系数为 $2a_\rho(D_\rho-1)-B_\rho>0$。增大 $j_0$ 后，每个长度为 $m_j$ 的实际偶数块都满足 $\delta_B\le T_{j+1}$。

**从计数到迹范数。** 取固定 $0<\varepsilon_*<\varepsilon_0(\rho)/2$，再令 $T_{j_0}<\varepsilon_*$。对任何连续区间 $A$，包括短块和奇长块，有

$$
\operatorname{Tr}\!\left[T_j(H_A^2+T_j^2)^{-1/2}\right]
\le C_\rho''(1+|A|e^{-j}),\qquad j\ge j_0.
$$

逐个本征值 $\lambda$ 求和即可证明。$|\lambda|\le T_j$ 的部分由 $n_A(T_j)$ 控制。在能壳 $2^kT_j<|\lambda|\le2^{k+1}T_j$ 中，$k\ge0$，只需计入满足 $|\lambda|\le\varepsilon_*$ 的能级。这些壳的上端小于或等于 $2\varepsilon_*<\varepsilon_0(\rho)$，且单项权重至多 $2^{-k}$。由 $\sqrt{j^2-d}\ge j-\sqrt d$（$0\le d\le j^2$），每个这样的壳贡献至多

$$
2^{-k}\!\left[C_\rho' |A|e^{-j}
 \exp\!\left(\sqrt{(k+1)\log 2/a_\rho}\right)+1\right].
$$

乘于 $|A|e^{-j}$ 的级数收敛，因为 $-k\log 2+\sqrt{(k+1)\log 2/a_\rho}$ 的一次负项支配平方根项。其余 $|\lambda|>\varepsilon_*$ 的能级贡献至多 $|A|T_j/\varepsilon_*$，而 $e^jT_j$ 对 $j\ge j_0$ 有界。因此上述迹估计成立，常数与 $A$ 的起点、长度、奇偶性无关。

全链 $H$ 为实对称可逆矩阵，$\|H\|\le2$。记 $G(t)=(H-it)^{-1}$（$t>0$），此处 $\operatorname{Re}G=(G+G^*)/2=H(H^2+t^2)^{-1}$，因 $G$ 对称也等于逐元素实部。对虚轴正半轴上的积分区间 $\mathcal B\subset(0,T]$，定义

$$
F_{\mathcal B}=\frac{2}{\pi}\int_{\mathcal B}\operatorname{Re}G(t)\,dt,
\qquad \operatorname{sgn}H=\frac{2}{\pi}\int_0^\infty\operatorname{Re}G(t)\,dt.
$$

在非零能级 $\lambda$ 上，后一个积分为 $\operatorname{sgn}\lambda$。前一个积分的绝对值至多 $(2/\pi)\arctan(T/|\lambda|)$，在 $\lambda=0$ 时被积函数为零。令 $\theta=\arctan(T/|\lambda|)\in[0,\pi/2]$，从正弦函数的凹性得 $(2/\pi)\theta\le\sin\theta$。于是

$$
F_{\mathcal B}^2\le T^2(H^2+T^2)^{-1}.
$$

设 $J_A$ 为 $A$ 的坐标包含映射，$Q_A=J_AJ_A^*$。对任何与 $A$ 不交的站点集合 $E$ 及其坐标投影 $Q_E$，用伴随、收缩投影与上述算子不等式比较 Gram 矩阵，得到

$$
\|Q_A F_{\mathcal B}Q_E\|_1
\le\|F_{\mathcal B}J_A\|_1
\le\|T G(T)J_A\|_1.
$$

最后一步是因为 $(F_{\mathcal B}J_A)^*F_{\mathcal B}J_A\le (TG(T)J_A)^*TG(T)J_A$，逐个比较本征值、取平方根并求和即可。

孤立 $A$ 后，记 $G_A(T)=(H_A-iT)^{-1}$，令 $b_A$ 为联接 $A$ 与外部的物理键数。格林函数恒等式给出

$$
G(T)J_A-J_A G_A(T)
=-G(T)(HJ_A-J_AH_A)G_A(T).
$$

括号中的矩阵每条跨键只贡献一个秩一项，故该差的秩至多 $b_A$。由奇异值的极小极大原理，相差秩至多 $b_A$ 的两个矩阵 $X,Y$ 满足 $s_{k+b_A}(X)\le s_k(Y)$（按降序计，超出维数补零），这可在极小极大中与差矩阵的核相交得到。再用 $\|TG(T)J_A\|\le1$，将至多 $b_A$ 个较大的奇异值各按 $1$ 计，有

$$
\|Q_A F_{\mathcal B}Q_E\|_1
\le b_A+\operatorname{Tr}\!\left[T(H_A^2+T^2)^{-1/2}\right].
$$

特别地，$A$ 若为长度不超过 $m_j$ 的近端区间，则 $b_A\le2$、$m_je^{-j}\le e^{D_\rho}+2e^{-j}$。当 $T=T_j$ 时，任何上端不超过 $T_j$ 的积分区间在这些行上的跨切口迹范数都至多为依赖 $\rho$ 的常数。

**跨一个物理切口的远端质量。** 在全链上任取一个实际键作为切口，把两侧分别记为供给侧 $L$ 与接收侧 $R$，并把 $R$ 的站点从切口向物理端点重新编号为 $0,\ldots,d-1$，内部跃迁记为 $b_i>0$（$0\le i<d-1$）。两侧之间唯一的跃迁记为 $c>0$，切口处 $L$ 的端点记为 $e$。以 $G_{RL}$ 表示全链 $G(t)$ 从 $L$ 到 $R$ 的块，由 $(H-it)G(t)=1$ 的对应块方程，

$$
G_{RL}=-c(H_R-it)^{-1}e_0 e_e^*G_{LL}.
$$

其中 $e_0,e_e$ 为相应单位坐标向量。故 $G_{RL}$ 至多秩一，且 $\|G_{RL}\|_1=\|G_{RL}\|\le1/t$。它的接收向量是孤立侧的端点格林函数列 $(H_R-it)^{-1}e_0$ 的标量倍数。

为计算该列的相对尾部质量，取对角相位矩阵 $U=\operatorname{diag}((-i)^r)_{r=0}^{d-1}$。因为 $(H_R-it)^{-1}=i(t+iH_R)^{-1}$，而 $U^*(t+iH_R)U$ 的对角元为 $t$、上邻元为 $+b_r$、下邻元为 $-b_r$，可将该列写成 $iUv$，其中实向量 $v$ 满足

$$
\begin{aligned}
tv_0+b_0v_1&=1,\\
b_{r-1}v_{r-1}&=tv_r+b_rv_{r+1},\qquad 1\le r<d.
\end{aligned}
$$

约定 $b_{d-1}=0$、$v_d=0$（$d=1$ 时首式即 $tv_0=1$）。从末站取正值 $v_{d-1}$，向前代入第二式得所有站点的值为正，再用首式左端的正值作归一化，使首式右端恰为 $1$。这也能处理靠近物理端点的短侧。定义

$$
\Phi_r=t\sum_{k=r}^{d-1}v_k^2
=(tv_r+b_rv_{r+1})v_r.
$$

右边的恒等式来自对第二式乘以 $v_r$ 后从 $r+1$ 到末站求和，使用末端条件消去边界项，再加上 $tv_r^2$。若 $r\ge1$，右边也等于 $b_{r-1}v_{r-1}v_r$。

设 $B=[p,q]$ 为接收侧中一个偶数站点块，$0\le p<q<d-1$，令 $\Pi=\prod_{r=p}^{q-1}b_r$、$B^\circ=[p+1,q-1]$。对任意子块 $[r,z]$ 写

$$
D_{[r,z]}(t)=\det(t+iH_{[r,z]}),\qquad
D_\varnothing(t)=1,\qquad D_{[r,r]}(t)=t.
$$

按第一行展开三对角行列式，两个相邻非对角元的乘积为 $-b_r^2$，所以递推为 $D_{[r,z]}(t)=tD_{[r+1,z]}(t)+b_r^2D_{[r+2,z]}(t)$（$r<z$）。因此这些行列式是具有非负系数的多项式，$t>0$ 时严格为正。令 $D_B=D_{[p,q]}$。把接收向量的递推从 $q$ 逐步向前应用到 $p$，得到

$$
\begin{pmatrix}tv_p+b_pv_{p+1}\\v_p\end{pmatrix}
=\frac{1}{\Pi}
\begin{pmatrix}
D_{[p,q]}(t)&D_{[p,q-1]}(t)\\
D_{[p+1,q]}(t)&D_{[p+1,q-1]}(t)
\end{pmatrix}
\begin{pmatrix}v_q\\b_qv_{q+1}\end{pmatrix}.
$$

具体地，每退一站的矩阵是 $b_r^{-1}\begin{pmatrix}t&b_r^2\\1&0\end{pmatrix}$，作用于列 $(tv_{r+1}+b_{r+1}v_{r+2},v_{r+1})^{\mathsf T}$，而末站列是 $(tv_q+b_qv_{q+1},v_q)^{\mathsf T}$。乘积的系数满足上述行列式递推，初值由单站点与空块给出，所以公式成立。所有项非负，第一行保留第一项、第二行保留第二项，两式相乘并用 $\Phi_{q+1}=b_qv_qv_{q+1}$，得到

$$
\Phi_p\ge
\frac{D_B(t)D_{B^\circ}(t)}{\Pi^2}\Phi_{q+1}.
$$

在 $t=0$ 时，偶数路径的递推每次只能选取一对相邻站点。$D_B(0)$ 与 $D_{B^\circ}(0)$ 的键乘积分别取 $p,p+2,\ldots,q-1$ 与 $p+1,p+3,\ldots,q-2$ 上的平方跃迁，所以 $D_B(0)D_{B^\circ}(0)=\Pi^2$，其中二站点块的内块为空。由多项式系数非负，有 $D_{B^\circ}(t)\ge D_{B^\circ}(0)>0$。偶数块的非零能级以 $\pm\lambda$ 配对，正能级中最小者为 $\delta_B$，故

$$
\frac{\Phi_{q+1}}{\Phi_p}
\le\frac{D_B(0)}{D_B(t)}
=\prod_{\lambda>0,\ \lambda\in\operatorname{Spec}H_B}
 \frac{\lambda^2}{\lambda^2+t^2}
\le\frac{1}{1+t^2/\delta_B^2}.
$$

乘积按重数计。现在令 $p=0$，取 $B$ 为切口起算的首个 $m_j$ 站点，$q=m_j-1$，假定其后还有接收站点。由于 $\Phi_{q+1}/\Phi_0$ 正是接收列尾部平方范数相对于整列平方范数之比，尾部坐标投影 $Q_{\mathrm{tail}}$ 满足

$$
\|Q_{\mathrm{tail}} G_{RL}\|_1
\le \frac{1}{t}\sqrt{\frac{\Phi_{q+1}}{\Phi_0}}
\le\frac{\delta_B}{t^2}.
$$

这里用了秩一因式分解，且 $iU$ 为酉矩阵并保持各坐标的绝对值。若首块后没有站点，远端投影为零。因为全链是实对称的，跨切口的 $\operatorname{Re}G$ 块为该复矩阵块与其逐元素共轭的平均，迹范数不超过上述界。将尾部再限制到任意站点子集只会缩小迹范数。

**积分求和。** 先对非空且非全链的连续区间 $I$ 给出按 $\ell=|I|$ 计的上界。其补集由至多两个端段 $E$ 构成，对每个非空 $E$ 分别取它与 $I$ 邻接的物理键为切口，令供给侧为 $L=E$，接收侧 $R$ 为切口另一侧的整段链。每次将接收行限制在 $I$，故只考虑至多两个跨切口块。记

$$
J=\max\{j_0,\lceil\log(2+\ell)\rceil\}.
$$

对每个 $j_0\le j<J$，在积分带 $\mathcal B=[T_{j+1},T_j]$ 上将 $I$ 的接收行分成自切口起的前 $\min\{\ell,m_j\}$ 站点 $A$ 和其余行。近端行由上面的迹估计直接控制整带积分，贡献 $O_\rho(1)$。若有远端行，则首个 $m_j$ 站点形成实际偶数块 $B$，其 $\delta_B\le T_{j+1}$。远端行用上面的格林函数界积分，忽略共同的 $2/\pi$ 因子，贡献至多

$$
\int_{T_{j+1}}^{T_j}\frac{\delta_B}{t^2}\,dt
=\delta_B(1/T_{j+1}-1/T_j)\le1.
$$

若从右端切口向左计数，用倒转后的块次序，谱距离保持不变。每个积分带合计至多两个切口的常数贡献。

最低段 $(0,T_J]$ 直接取 $A=I$、$E=I^c$，用 $b_I\le2$ 及 $\ell e^{-J}\le1$ 得到常数迹范数界。最高段 $[T_{j_0},\infty)$ 中，每个切口的 $G_{RL}$ 秩至多一，故 $\operatorname{Re}G$ 的该块秩至多二。又有 $\|\operatorname{Re}G(t)\|\le\|H\|/t^2\le2/t^2$。所以每个切口的积分迹范数至多 $(2/\pi)\int_{T_{j_0}}^\infty 4/t^2\,dt=8/(\pi T_{j_0})$，仅依赖固定的 $\rho$。用迹范数的三角不等式合并所有频段，得到

$$
\|Q_I(\operatorname{sgn}H)Q_{I^c}\|_1
\le C_\rho'''(1+J-j_0).
$$

全链偶数且可逆，故 $P_-=(1-\operatorname{sgn}H)/2$。由于 $Q_IQ_{I^c}=0$，由 [@rem-ch39-p2e-tribonacci-half-filled-interval] 的熵不等式 $S(I)\le2\|Q_IP_-Q_{I^c}\|_1$ 可知 $S(I)=O_\rho(\log(2+\ell))$。这一推导直接覆盖奇数区间与单站点。

全态纯，故 $S(I)=S(I^c)$。把补集写成两个可能为空的端段 $L,R$，由次可加性 $S(I^c)\le S(L)+S(R)$，每段长度至多 $N-\ell$。将两段各自的对数上界与按 $\ell$ 计的界取较小者，吸收至多二倍的常数，即得按 $\min\{\ell,N-\ell\}$ 计的统一上界。空区间、全链以及空端段的熵均为零。全部常数及尺度阈值只依赖固定的 $\rho$。精确增长阶还需要相应的下界论证，见 [@prob-ch39-p2e-fractal-horizon]。

在每条充分长的实际偶链中，都可在中间三分之一选出达到对数阶的切口。[@rem-ch39-p2e-tribonacci-log-entropy-lower]
:::

至此，我们可以把[§35.6](ch39-s05-pisot-clifford-rauzy.md)与附录 O 审视的全部八项概念汇总在一张无折行认识论总表之中，使每一环的形式内核、文献依托与诠释边界清晰对齐：

| 八概念环节 | 精确数学对象与代表性冻结声明 | 认识论等级与边界定位 |
| :--- | :--- | :--- |
| **1. 齐肯多夫禁邻语言** | $K = 2$ 禁相邻 `11` 自动机 [`base_success_iff_noAdjacentOnes`](lean:D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes)（[@thm-ch39-fiber-reconstruction-and-zeckendorf-thread] 第 3 款）与合法字计数 [`dbonacci_name_card`](lean:D5/S0/Tower/DBonacci/Names.dbonacci_name_card)（$F_{Q+2}$）及短前缀全满律 [`dbonacci_name_card_of_lt`](lean:D5/S0/Tower/DBonacci/Names.dbonacci_name_card_of_lt) | `LEAN ✓`（注意 `List (Fin 2)` 与 `Fin Q → Bool` 载体转换） |
| **2. $K$-Bonacci 皮索谱** | 特征多项式 $P_K(X)$ 整/有理不可约 [`dbonacci_irreducible`](lean:D5/S0/Tower/DBonacci/Irreducibility.dbonacci_irreducible)、主根恒等式 $2-\beta_K=\beta_K^{-K}$ [`two_sub_dbonacciPerronRoot_eq_inv_pow`](lean:D5/S0/Tower/DBonacci/PerronRoot.two_sub_dbonacciPerronRoot_eq_inv_pow)、极限 $\beta_K \to 2$ [`dbonacciPerronRoot_tendsto_two`](lean:D5/S0/Tower/DBonacci/PerronRoot.dbonacciPerronRoot_tendsto_two) 与复共轭单位圆盘收缩 [`dbonacci_complex_root_location`](lean:D5/S0/Tower/DBonacci/Irreducibility.dbonacci_complex_root_location)（[@thm-ch39-p2e-kbonacci-pisot]） | `LEAN ✓`（代数根定位定理）；具体小数 $\beta_3 \approx 1.839287$ 属 `NUM` |
| **3. $p$ 进余数树与超度量** | 模 $p^k$ 首次区分精度 $v_p(x-y)+1$ [`first_distinguishing_precision`](lean:D5/S3/Arith/Congruence/PadicPrecisionBlindSpot.first_distinguishing_precision)、观测距离 [`observation_distance_eq_padic_valuation`](lean:D5/S3/Arith/Congruence/PadicObservationDistance.observation_distance_eq_padic_valuation)、同余纤维交集 [`congruenceFiber_eq_closedBall_inter_range`](lean:D5/S3/Arith/Congruence/PadicBallFiberCorrespondence.congruenceFiber_eq_closedBall_inter_range) 与有限视界细化超度量 [`refinementDistance_ultrametric`](lean:D5/S3/ConceptDynamics/RefinementGeometry/RefinementUltrametric.refinementDistance_ultrametric)（[@thm-ch39-p2e-padic-readout]） | `LEAN ✓`（各自独立成立）；$p$ 进树与 $K$-Bonacci 树的跨系统并置属 `MODEL` |
| **4. $K=3$ 劳齐分形内窗** | 零次幂内窗非空内点 [`rauzyFractal_interior_nonempty`](lean:D5/S3/Geometry/Rauzy/TribonacciInterior.rauzyFractal_interior_nonempty)、正则闭集 [`rauzyFractal_closure_interior`](lean:D5/S3/Geometry/Rauzy/TribonacciRegularClosure.rauzyFractal_closure_interior)、三支前缀精确自覆盖 [`rauzyFractal_prefix_cover`](lean:D5/S3/Geometry/Rauzy/TribonacciRegularClosure.rauzyFractal_prefix_cover)（[@thm-ch39-p2e-rauzy-regular-window]）与二维零测边界 [`rauzyFractal_frontier_volume_zero`](lean:D5/S3/Geometry/Rauzy/TribonacciNullBoundary.rauzyFractal_frontier_volume_zero)（[@thm-ch39-p2e-rauzy-null-boundary]） | `LEAN ✓`（集合与平面面积零测）；拼砖、圆盘连通性与 $\dim_H \partial\mathcal{R}_3 \approx 1.09336$ 属 `文献结果` + `NUM`（[@rem-ch39-p2e-rauzy-literature]） |
| **5. 克利福德线—面分解** | 三次闵可夫斯基实线性坐标嵌入 $E_\parallel^1 \oplus E_\perp^2$ 与内部复平面缩放旋子 $\beta_3^{-1/2}(\cos\vartheta + B_\perp\sin\vartheta)$ | `手工推导`（须显式声明基与度规；乘以 $\beta_3$ 在内部平面上就是乘以共轭根 $\alpha = \beta_3^{-1/2}e^{i\vartheta}$，由三根之积 $\beta_3\alpha\overline{\alpha} = 1$ 得其模长）+ `MODEL`（观察者线—面词典，见 [@rem-ch39-p2e-unification-model]） |
| **6. 自指收缩尺度对照** | 正实轴余弦端点 $\cos\theta^* = \theta^*$ [`rational_inverse_endpoint`](lean:D5/S3/Analytic/PowerSeries/DottieInverseSeries.rational_inverse_endpoint) 与三阶共轭范数 $|\alpha| = \beta_3^{-1/2}$ [`tribonacci_secondary_root_mul_conjugate`](lean:D5/S3/Constants/Irrationality/TribonacciTraceLattice.tribonacci_secondary_root_mul_conjugate) | `LEAN ✓`（各自端点与恒等式）+ `文献结果`（$\theta^*$ 超越性）+ `NUM`（$\approx 0.234\%$ 数值邻近，严格不等）+ `MODEL`（$\psi=\psi(\psi)$ 母题，[@ex-ch39-p2e-pisot-dottie-numerics]） |
| **7. 跨切口编码纠缠秩** | 跨切口条件 $\tau(x)+\iota(y)<K$ 下的可达页秩充要矩形 $1 \le r_b \le R_b$ 与最大页熵 $\ln R_b$ [`complete_original_direct_rank_entropy`](lean:D5/S3/Quantum/Entanglement/KBonacciDirectRankEntropy.complete_original_direct_rank_entropy)（[@thm-ch39-p2e-direct-encoder-ranks]）及谱阻塞 [`actual_encoder_spectral_obstruction`](lean:D5/S3/Quantum/Entanglement/KBonacciDirectSupportObstruction.actual_encoder_spectral_obstruction) | `LEAN ✓`（秩等于 $K$ 仅在 $K \le R_b$ 时条件可达，非普适恒等）+ `NUM`（如 $R_0=6, R_1=5$）+ `文献结果`（黄金链与里德堡实验，[@rem-ch39-p2e-rydberg-anyon-literature]） |
| **8. 平稳核、逃逸对与熵** | 有向重置链帕里平稳律 [`parry_stationary_law`](lean:D5/S3/TotalVariation/ParryResetLaw.parry_stationary_law)（[@thm-ch39-p2e-parry-escape-laws]）、实际双向律与柱集（[@thm-ch39-p2e-native-bilateral-parry-law]）、边界柱集不等式 [`parry_boundary_cylinder_bound`](lean:D5/S3/TotalVariation/ParryBoundaryCylinderBound.parry_boundary_cylinder_bound) 与有限逃逸对判据 [`lowersEscape_iff_uniqueCaptureCount_pos`](lean:D5/S3/ConceptDynamics/InformationEscape/ExactRate.lowersEscape_iff_uniqueCaptureCount_pos) | 所引的概率律与计数+ [@thm-ch39-p2e-parry-ks-entropy]（同一无符号律的 KS 上界与达到性）+ [@thm-ch39-p2e-parry-ks-maximizer]（最大熵测度唯一性）+ `文献结果`（拓扑熵识别与首次回归阿布拉莫夫公式，[@rem-ch39-p2e-abramov-literature]）+ `手工推导`（一维熵上界、平面贝尔对、独立于切口的图态，强 $C$ 键填充处的谱隙与一维面积律上界，以及半填充跃迁链的区间熵对数上界（[@rem-ch39-p2e-tribonacci-log-interval-entropy]）、奇数区间下界和中点熵在偶数链长中的密度一发散，[@rem-ch39-p2e-tribonacci-half-filled-interval]；典型半链长的中点熵首项系数由平稳矩确定，[@rem-ch39-p2e-tribonacci-typical-entropy-coefficient]）+ `OPEN`（其余皮索切投实现的熵首项系数是否存在及其数值、严格平移不变两点模型在指定网格偏移或仅留一格护带时的次项、典型中点系数的闭式表达式、化学势落在体谱内的其余填充处的空间纠缠、一般 $K\ge4$ 非各向同性皮索窗与面积律失效判据，[@prob-ch39-p2e-fractal-horizon]） |

当我们在[§35.6.7 的综合实验室](ch39-s05-s09-entanglement-entropy-sandtable.md)中把阶数从 $K = 2$ 拨向 $K = 3$ 再继续上推时，自指扩表语法的多切面几何结构便清清楚楚地浮现出来：$K = 2$ 时内部收缩空间还只是一条实轴线段；跨入 $K = 3$ 的瞬间，复共轭根在二维正交平面上旋出三支精确自覆盖、平面边界零测的劳齐分形内窗；而在每一个阶数上，已被 Lean 内核锁定的离散计数、多项式根圆盘、细化超度量、可达纠缠秩矩形与帕里平稳核构成了坚硬的绿色骨架，支撑起周围明确标界的经典文献、数值实验与跨学科几何诠释。穿越这座离散自指沙盘之后，让我们步入第三十五章收官节 [§35.7 `trureturing` 的“黄金切投”形式原语与灵魂—遗迹吸引子的几何诠释](coda-s03-golden-cut-observers.md)，在闵可夫斯基切投模型集与有界间隙环面回归中完成该章的合拢，随后迈入[第三十六章](ch38-observer-memory-pointer-and-ontological-qram.md)的梦境量子擦除与本体 QRAM 架构。
