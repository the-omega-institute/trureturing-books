# 有限零点样本的 Clairaut 临界校准

对固定的有限样本，多少条校准带足以覆盖所有共同轴内积的选择？即使带集不断扩大，最坏损失仍可能保持为正。对单个通过检验的第一读数，改变共同轴内积，就可以让对应的第二读数进入任意小的遗漏带。能够这样相消的读数中，最大原子质量乘以阈值 $t$，就是精确的可行性边界。达到或超过该边界后，一个质量超过容差的短区间就能迫使带集包含一整段带。

对于计入上端点的黎曼零点样本，即使容差低于区间偏差尺度，也能用这一机制给出带数下界。在通过检验的读数互异且等权时，首个可行容差处的带数可由一个半正定傅里叶矩阵确定，误差至多为一个常数。该谱判据在显式给出的确定性矩误差范围内仍成立。当读数重复时，用覆盖 $q$ 个出现项的最短跨度代替最近点对，其中 $q$ 是首次使质量超过容差的项数。

## 共同剔除规则

两个读数来自等角四元数提升。设 $n_1,n_2$ 为单位纯虚四元数，$q_a=z+\sqrt{1-z^2}\,n_a$，则对于轴内积 $c=n_1\cdot n_2$，有 $\operatorname{Re}(q_2q_1)=z^2-(1-z^2)c$。特别地，$c=0$ 时第二读数为第一读数的平方，$c=-1$ 时第二读数为被剔除的值一。最坏损失允许在不同试验间改变这个共同参数。

固定 $r>0$、$\lambda=\sqrt2$、$b=\log\lambda$、$0<\sigma<b/3$ 和 $t>1$。对 $0<\zeta<1$，写成 $-\log\zeta=(j-1)b+s$，其中 $j\ge1$、$0\le s<b$。当且仅当下式成立时，判定函数 $\Psi_t(\zeta)$ 取一。
$$
 \sigma<s<b-\sigma,\qquad
 A_j(s)=\sqrt{1+\frac{(1+\lambda^j/(2r))^2}{e^{2s}-1}}>t .
$$
$0,1$ 及所有等号情形均被剔除。只有通过检验的标量才记其带号 $j(\zeta)$。

设 $\mu$ 是相位圆上有限支撑的任意概率测度。令 $z=|\cos\pi x|$，$w_c(z)=|z^2-(1-z^2)c|$。整个样本使用同一个 $c\in[-1,1]$。把第一读数相同的相位合为一个原子，其质量为 $p_z=\mu\{x:|\cos\pi x|=z\}$。用 $Z$ 表示满足 $\Psi_t(z)=1$ 的不同正质量读数。给定由正带号组成的有限共同带集 $F$，对已通过双重检验的读数对，只要其中一个带号在 $F$ 外就将其剔除。参数 $c$ 下的归一化损失及最坏损失分别为
$$
 L_F(c)=t\sum_{\substack{z\in Z\\\Psi_t(w_c(z))=1}}
 p_z\,\mathbf1_{\{j(z)\notin F\ \text{or}\ j(w_c(z))\notin F\}},
 \qquad L(F)=\sup_{-1\le c\le1}L_F(c).
$$
这个非负损失是完整检验与限制带集后检验的精确频率之差乘以 $t$。

记 $N_\mu(t,\varepsilon)$ 为满足 $L(F)\le\varepsilon$ 的有限带集 $F$ 的最小基数。无解时取 $+\infty$。模型沿用[终端校准章的式 (29)、(35)、(52) 和 (65)](https://github.com/the-omega-institute/trureturing-books/blob/317f72427c3d5fd356790f2a92cb16fdd5266e8d/books/omega-unification/zh/appendix-g-terminal-clairaut-calibration.md) 的精确删带规则。删带前后使用同一份样本，并在选择轴内积参数之前固定带集。

## 可行性与有限约化

::: {.theorem #thm-ou-finite-clairaut-feasibility title="有限加权样本的共同带集可行性" status="written-proof" proof="pf-ou-finite-clairaut-feasibility" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4781"}
**定理 1。** 令

$$
 Z_0=\{z\in Z:z^2\le1/2\},\qquad M=t\max_{z\in Z_0}p_z,
$$
空集的最大值约定为零。有限共同带集上的最小损失 $L(F)$ 等于 $M$，且可以达到。因此，对给定的 $\varepsilon\ge0$，存在可行的有限带集，当且仅当 $\varepsilon\ge M$。进一步，存在仅取决于样本及检验的有限带号上界 $J$，与 $\varepsilon$ 无关。对每个有限带集 $F$，均有
$$
 L(F)=L(F\cap\{1,\dots,J\}).
$$
所以，每个可行容差下的最小带数都由有限个加权不等式决定。
:::

::: {.proof #pf-ou-finite-clairaut-feasibility}
对 $z\in Z$，带符号的第二读数是斜率非零的仿射函数。它在 $c_z=z^2/(1-z^2)$ 处为零，而 $c_z\in[-1,1]$ 当且仅当 $z\in Z_0$。映射 $z\mapsto c_z$ 在 $Z$ 上是单射。几何端点 $z^2=1/2$ 对应 $z=\lambda^{-1}$ 和 $s=0$，在这里的严格截边下无法通过第一检验。因此，通过第一检验的读数若能相消，其参数必在 $(0,1)$ 内。

对任一 $z\in Z_0$ 和充分大的 $j$，取带中心 $m_j=\lambda^{1-j}e^{-b/2}$。该中心通过严格截边，而且 $j$ 充分大时有 $A_j(b/2)>t$。取
$$
 c=c_z-\frac{m_j}{1-z^2}
$$
此时 $w_c(z)=m_j$，且 $c\in[-1,1]$。即使在几何端点，从下方逼近也满足参数范围。取这样一个位于给定有限集 $F$ 外的 $j$，原子 $z$ 的质量全部损失，故 $L(F)\ge t p_z$。对 $z$ 取最大值得 $L(F)\ge M$。

为证明反向界，在 $[-1,1]$ 内为有限多个 $c_z$（$z\in Z_0$）取两两不交的相对邻域。由紧性，每个 $w_c(z)$ 在其自身邻域之外都有正下界。对 $z\in Z\setminus Z_0$，整个参数区间内的最小值为 $2z^2-1>0$。因此可选 $d>0$，使 $w_c(z)<d$ 只可能出现在相应的邻域中，且每个 $c$ 至多对应一个这样的 $z$。纳入所有第一读数的带号 $j(z)$，以及与 $[d,1]$ 相交的所有带。此时损失至多来自 $Z_0$ 的一个原子，因此至多为 $M$。这也证明 $M=0$ 时可以达到。若 $Z$ 为空，取空带集即可。

进一步缩小这些邻域，使其保持不交。对每个 $z\in Z_0$ 和 $y\in Z\setminus\{z\}$，有 $w_{c_z}(y)>0$，所以在 $c_z$ 附近，$w_c(y)$ 与零保持正距离。该取值范围内只有有限个带端点、截边端点和阈值点。非恒定仿射函数的绝对值至多两次达到任一这样的值。故可把邻域缩小到使 $c_z$ 每个非空单侧区间内，$y$ 的判定和通过时的带号均保持不变。$c_z$ 本身的判定可能与两侧不同，须单独保留。由于 $Z$ 有限，可以同时对全部 $y$ 作此选择。

按缩小后的邻域重新选取 $d$。取 $J$ 足够大，使其涵盖所有 $j(z)$ 和与 $[d,1]$ 相交的带。令 $F_0=F\cap\{1,\ldots,J\}$，则逐点有 $L_{F_0}\ge L_F$。若在某个 $c$ 处严格大于，则必有一个通过检验的第二读数 $w_c(z)$ 的带号超过 $J$。它小于 $d$，因此只可能来自对应邻域中的唯一原子 $z\in Z_0$。零值被剔除，所以 $c$ 位于 $c_z$ 的某个非空单侧区间内。

在同一侧选取 $c'$，使 $w_{c'}(z)=m_k$，其中 $k>J$ 足够大且 $k\notin F$。这是可行的，因为 $m_k\downarrow0$，而两侧斜率的绝对值都是 $1-z^2$。其余原子的判定和通过时的带号不变。由邻域不交，这些带号都不超过 $J$。原子 $z$ 现在通过检验，但其带号被 $F$ 遗漏。于是 $L_F(c')=L_{F_0}(c)$。如果原来没有严格不等，同一损失在 $c$ 处已经达到。取上确界即得 $L(F)=L(F_0)$。

为写出这组有限不等式，先在邻域边界和区间内各 $c_z$ 处切分参数区间。每个邻域的开单侧区间中，中心原子只可能在有限多个带号不超过 $J$ 的带之间切换。记下这些带的带端点、截边端点和阈值点，并加入带号超过 $J$ 的尾部边界。在所有邻域外，$Z$ 的第二读数与零保持正距离，也可作相同的有限切分。对每侧剩下的中心原子尾部，任一通过检验的充分小的带中心都达到该处的最大损失。因为通过的尾部带号一律被 $F_0$ 遗漏，剔除的读数则贡献零，同侧的其他原子保持不变。逐一检查每个开区间的代表点及各切分点。每个非空单侧的尾部代表点可一次选定，与 $F_0$ 无关。在每个代表点，用该处带号代入损失求和式，并把尾部视作始终遗漏。这就得到在 $\{1,\ldots,J\}$ 的子集上的有限最小化，也处理了边界处的跳变。此处的约化以精确实数为输入，零点纵坐标比较的比特复杂度仍需另证。

对每个 $z\in Z_0$，记 $c_z$ 两侧充分小的区间内其余原子的恒定损失为 $B_z^-(F)$ 或 $B_z^+(F)$。两侧分别有
$$
 \liminf_{c\to c_z^\pm} L_F(c)=B_z^\pm(F),\qquad
 \limsup_{c\to c_z^\pm} L_F(c)=B_z^\pm(F)+t p_z .
$$
在 $c=c_z\pm\lambda^{-k}/(1-z^2)$ 处，第二读数是被剔除的带边界。在 $c=c_z\pm m_k/(1-z^2)$ 处，当 $k$ 足够大时，该读数通过检验且被带集遗漏。中心原子的贡献只有这两种可能，其余原子的损失在每侧恒定。在 $c_z$ 本身，中心原子被剔除，其余原子按该点上的精确判定计入。

令 $F_n=\{1,\ldots,n\}$。对每个固定的 $c$，通过检验的带号只有有限个，最终都被纳入，故 $L_{F_n}(c)\to0$。但按带号上界的结论，当 $n\ge J$ 时 $L(F_n)=M$，因为 $F_n$ 包含某个达到 $M$ 的带集在 $J$ 处的截断。因此
$$
 \lim_{n\to\infty}\sup_c L_{F_n}(c)=M,\qquad
 \sup_c\lim_{n\to\infty}L_{F_n}(c)=0 .
$$
只要存在可以相消的第一读数，这两个值就不同。 $\square$
:::

## 质量超过容差的最短区间

下文将证明，当 $t$ 充分大时，每个通过检验的 $z$ 都小于 $1/2$。此时 $M=t\max_{z\in Z}p_z$，沿用空集最大值为零的约定。令 $P=t\sum_{z\in Z}p_z$；对 $0\le\varepsilon<P$，定义
$$
 \Delta_\varepsilon=
 \min_{\substack{S\subseteq Z\\ t\sum_{z\in S}p_z>\varepsilon}}
 \bigl(\max_{z\in S}z^2-\min_{z\in S}z^2\bigr).
$$
这个最小跨度可以由按读数平方排序的一段连续原子达到，因为补入中间的原子只增加质量，跨度保持不变。

::: {.theorem #thm-ou-finite-clairaut-shortest-span title="共同带数的最短加权跨度界" status="written-proof" proof="pf-ou-finite-clairaut-shortest-span" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 2" request="https://github.com/the-omega-institute/trureturing-requests/issues/4782"}
**定理 2。** 对所有充分大的 $t$，以下结论对有限样本与 $\varepsilon\ge0$ 一致成立。若 $\varepsilon<M$，带数为 $+\infty$；若 $\varepsilon\ge P$，带数为零。对中间情形 $M\le\varepsilon<P$，令

$$
 R_\varepsilon=\#\{j(z):z\in Z,\ z<\Delta_\varepsilon/8\}.
$$
则存在常数 $C=C(r,\sigma)$ 使
$$
 \frac{\log(1/(t\Delta_\varepsilon))}{b}-C
 \ \le\ N_\mu(t,\varepsilon)\
 \le\ \frac{\log(1/(t\Delta_\varepsilon))}{b}+C+R_\varepsilon .
$$
若任意两个不同、通过检验的第一读数的归一化质量之和严格超过 $\varepsilon$，则 $R_\varepsilon\le1$。特别地，若通过检验的第一读数互异且各有质量 $1/n$，在 $\varepsilon=t/n$ 且至少两个读数通过时，有
$$
 N_\mu(t,t/n)=
 \frac{\log(1/(t\Delta_{t/n}))}{b}+O_{r,\sigma}(1),\qquad
 \Delta_{t/n}=\min_{z\ne y,\ z,y\in Z}|z^2-y^2|.
$$
误差界与样本大小和最小间距无关。即使在 $\varepsilon=M$，定义跨度时的质量不等式也是严格的。
:::

::: {.proof #pf-ou-finite-clairaut-shortest-span}
在保留的截边区间内，令 $\zeta=\lambda^{1-j}e^{-s}$，并定义
$$
 g(s)=\frac{\lambda e^{-s}}{2r\sqrt{e^{2s}-1}},\qquad
 g_*=g(b-\sigma)>0,\qquad H=4(g(\sigma)+1).
$$
由恒等式
$$
 \zeta A_j(s)=
 \sqrt{\zeta^2+\frac{(\zeta+\lambda e^{-s}/(2r))^2}{e^{2s}-1}}
$$
以及三角不等式，得 $g_*\le\zeta A_j(s)\le g(\sigma)+C_\sigma\zeta$，其中 $C_\sigma=\sqrt{1+1/(e^{2\sigma}-1)}$。所以对充分大的 $t$，每个通过检验的标量至多为 $H/t$。反过来，凡通过截边且严格小于 $g_*/t$ 的标量都通过阈值检验。增大 $t$ 的固定下限，使 $H/t<1/2$。此时通过检验的第一读数都可以相消。

不可行区间由定理 1 给出；若 $\varepsilon\ge P$，取空集即可。

现在设 $M\le\varepsilon<P$。定义 $\Delta_\varepsilon$ 时存在达到最小值的集合 $S$。由于单个原子的归一化质量均不超过容差，$S$ 至少含两个不同读数。记 $\Delta=\Delta_\varepsilon$，于是
$$
 0<\Delta\le H^2/t^2.
$$
读数平方跨度严格小于 $\Delta$ 的任一子集，其归一化质量至多为 $\varepsilon$。质量的非负性也允许把两个极端读数之间的所有原子并入最小跨度集合。

**上界。** 取 $d=\Delta/8$。纳入闭标量区间与 $[d,H/t]$ 相交的所有带，以及满足 $z<d$ 的所有第一带号 $j(z)$。代价至多为
$$
 \frac{\log(H/(td))}{b}+O(1)+R_\varepsilon
 =\frac{\log(1/(t\Delta))}{b}+O_{r,\sigma}(1)+R_\varepsilon.
$$
现在每个损失原子都满足 $w_c(z)<d$。若 $|c|>1/2$，对于充分大的 $t$ 有 $w_c(z)\ge |c|-2H^2/t^2>d$。否则 $1+c\ge1/2$，所有损失读数的平方落在同一个长度至多为 $4d=\Delta/2$ 的区间内。它们的归一化总质量至多为 $\varepsilon$。在上述两两质量条件下，每对读数的平方间距至少为 $\Delta$。两个小于 $d$ 的读数，其平方间距会小于 $d^2<\Delta$，所以这样的读数至多一个。

**下界。** 令 $x_0=\min_{z\in S}z^2$。选择固定的 $B>0$ 使 $2/B<b/2-\sigma$。对满足
$$
 B\Delta\le m_j\le g_* /(2t)
$$
的每个带中心，取 $c=(x_0-m_j)/(1-x_0)$。由于 $x_0\le H^2/t^2$ 且 $m_j=O(1/t)$，当 $t$ 充分大时 $c\in[-1,1]$。每个 $z\in S$ 都满足
$$
 w_c(z)=m_j+(1+c)(z^2-x_0),\qquad
 0\le\log(w_c(z)/m_j)\le2\Delta/m_j\le2/B.
$$
因此其余数是 $b/2-\log(w_c(z)/m_j)$，严格位于第 $j$ 带的截边区间内。且对充分大的 $t$，$w_c(z)\le g_* /(2t)+2H^2/t^2<g_*/t$。于是 $S$ 的所有原子都通过完整的联合检验。若带号 $j$ 被遗漏，无论其余带号如何选择，这些原子的损失都超过 $\varepsilon$。所以每个这样的 $j$ 都必须纳入。必选带数为
$$
 \frac{\log(g_* /(2Bt\Delta))}{b}+O(1)
 =\frac{\log(1/(t\Delta))}{b}+O_{r,\sigma}(1).
$$
由于 $\Delta\le H^2/t^2$，当 $t$ 充分大时该区间跨越多个带。这就证明了上下界，带集有缺口时也同样适用。在所述等权临界情形中，每对不同的通过读数都超过容差，所以最短跨度就是最小平方间距。$\square$

### 极小第一读数的修正项

固定 $\sigma=b/20$、任意 $r>0$ 和充分大的固定 $t$。取一个奇数带号 $j$，使 $z_*=\sqrt{m_j}<g_*/t$ 且 $m_j<g_*/t$。$z_*$ 和 $m_j$ 的余数分别为 $b/4$ 和 $b/2$，两者都通过检验。令 $z_*$ 的质量为 $1/2$。另取 $n$ 个读数，分别位于不同的任意高带中心，每个质量为 $1/(2n)$。这些正读数均通过检验，并可取得小于 $z_*/2$。

在 $\varepsilon=M=t/2$ 处，超过容差的集合必须包含 $z_*$ 和至少另一个原子。因此 $3z_*^2/4\le\Delta_\varepsilon\le z_*^2$，与 $n$ 无关。令 $c_*=z_*^2/(1-z_*^2)$。在 $c=c_*$ 处，充分小的第一读数所对应的第二读数可以任意接近 $c_*$。取 $j$ 充分大，使 $\log(c_*/m_j)=-\log(1-m_j)<b/2-\sigma$ 且 $c_*<g_*/t$，即可保证 $c_*$ 本身严格通过检验。令全部小第一读数充分小，它们在 $c_*$ 处的第二读数就都严格位于该通过区间内，并在 $c_*$ 的某个共同邻域内保持如此。

对任意有限集 $F$，取该邻域中的 $c$，使 $w_c(z_*)=m_k$，其中 $k$ 任意大且不在 $F$ 内。仅 $z_*$ 的质量损失就达到 $\varepsilon$。只要遗漏一个小第一带号，其原子便会在同一个 $c$ 处一起损失，使总损失超过容差。因此这 $n$ 个带号全部必选。再要求每个小第一读数小于 $3z_*^2/32$，就能让它们全都位于标量截止 $\Delta_\varepsilon/8$ 以下。于是 $R_\varepsilon=n$，而固定 $t$ 时 $\log(1/(t\Delta_\varepsilon))$ 保持有界。第一和第二读数须同时通过，正是这个例子产生额外代价的原因。

:::
## 计入上端点的零点样本

采用[冻结的经典 RH 前提](https://github.com/the-omega-institute/trureturing/blob/e63b1ebbbc1220fcf01fd696a1ffbb1c9a17aeaa/D5/S3/Zeros/GRH.lean#L18)。对 $0<\gamma\le T$，令 $x_\gamma=\{\gamma\log2/(2\pi)\}$。记 $n=N(T)$ 为计入重数的总数，并令 $L=\log T$。这里 $\gamma$ 遍历非平凡零点的正纵坐标，花括号表示小数部分，$N_T$ 表示在该经验相位测度下的 $N_\mu$。把产生同一 $z$ 的所有出现项合成一个质量为 $m_z/n$ 的原子，其中 $m_z$ 是出现次数。记 $Z$ 为通过检验的不同第一读数，并令
$$
 M_T(t)=\frac t n\max_{z\in Z} m_z,\qquad
 q=\left\lfloor\frac{\varepsilon n}{t}\right\rfloor+1 .
$$
空集的最大值约定为零。以下常数只依赖 $r,\sigma$ 以及固定零点相位区间估计中的绝对常数。

::: {.theorem #thm-ou-finite-clairaut-zero-band-lower-bound title="零点相位偏差尺度以下的带数下界" status="written-proof" proof="pf-ou-finite-clairaut-zero-band-lower-bound" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 3" request="https://github.com/the-omega-institute/trureturing-requests/issues/4783"}
**定理 3。** 存在 $t_0>1$、$a>0$、$d>0$ 和 $C>0$，使得对所有充分大的 $T$ 以及 $t_0\le t\le a L$，有限带集可行当且仅当 $\varepsilon\ge M_T(t)$。当

$$
 M_T(t)\le\varepsilon\le d\,t/L,
$$
时，最小带数满足
$$
 N_T(t,\varepsilon)\ \ge\
 \frac{\log(nL/(tq))}{b}-C
 \ \ge\ \frac{\log(L/\varepsilon)}b-C-\frac{\log2}b .
$$
对某个具体样本，这个容差区间可能为空。若可行性阈值本身落在所述范围内，则在该阈值处，第一个下界为
$$
 \frac{\log\!\big(nL/[t(1+\max_{z\in Z}m_z)]\big)}b-C
$$
所计带数对应同一样本上的精确删带检验，所有轴向选择共用一个带集。
:::

::: {.proof #pf-ou-finite-clairaut-zero-band-lower-bound}
由[固定的相位区间偏差估计](https://github.com/the-omega-institute/trureturing-books/blob/a15b5197ce6fc69451e4f6048fcde44e324272e5/books/omega-unification/en/appendix-g-clairaut-axis-tolerance.md#L538)，存在常数 $D$，使相位圆上每个区间的经验质量与其长度之差的绝对值至多为 $D/L$，且对端点一致成立。

这一区间估计也可以直接由[附录 C.1 的变底数陆道界](https://github.com/the-omega-institute/trureturing-books/blob/c1bff2555eaf9836bac2f916200307d4e54531ca/books/omega-unification/zh/appendix-c.md) 推出。令 $H_0=\lfloor L/(2\log2)\rfloor$。对 $1\le h\le H_0$，底数 $2^h$ 是不超过 $\sqrt T$ 的素数幂。用 RH 和 $n\asymp TL$，将该界除以 $n2^{h/2}$，得到
$$
 \left|\frac1n\sum_{0<\gamma\le T}e^{2\pi i h x_\gamma}\right|
 \ll \frac{2^{-h/2}}{L}+\frac{2^{h/2}L}{T}.
$$
由 Erdős–Turán 区间不等式，区间偏差至多为 $1/(H_0+1)$ 与上述各模态界除以 $h$ 后的和相加，再乘一个绝对常数。由等比级数估计，第一项对应的级数为 $O(1/L)$，第二项对应的级数为 $O(L T^{-3/4})$。开区间可从内部用半开区间逼近，有限样本的经验质量随之收敛。

令 $s_-=b/4+\sigma/2$、$s_+=b-s_-$，故 $\sigma<s_-<s_+<b-\sigma$。令 $\beta_\pm=\exp(b/2-s_\pm)$，则 $\beta_->\beta_+>0$。带中心为 $m_j=\lambda^{1-j}e^{-b/2}$。

取固定的 $A>0$ 充分大，使 $(\beta_--\beta_+)A/(\pi\lambda)>2D+1$。取不超过 $A/L$ 的最大带中心。由于带中心成等比数列，当 $L$ 充分大时有
$$
 A/(\lambda L)< m_j\le A/L
$$
在 $1/2<x<1$ 一侧选取下式对应的开相位区间
$$
 \beta_+ m_j< z<\beta_-m_j
$$
这个区间内读数的余数属于 $(s_-,s_+)$。若 $a\beta_- A<g_*$，这些第一读数都通过检验。由于 $|dz/dx|\le\pi$，相位区间长度至少为 $(\beta_--\beta_+)m_j/\pi$。因此其经验质量至少为 $B/L$，其中 $B>0$ 固定。区间内至少有 $m\ge Bn/L$ 个零点出现项，其读数平方落在一个长度不超过 $W/L^2$ 的区间内，其中 $W=(\beta_- A)^2$。

取 $0<d<B/4$。由 Riemann–von Mangoldt 零点计数公式，$n/L\to\infty$。故当 $T$ 充分大时，容差上界给出
$$
 q\le d n/L+1\le Bn/(2L)\le m/2 .
$$
按读数平方将这 $m$ 个出现项从小到大排列，并取 $\lfloor m/q\rfloor$ 个互不重叠的连续块，每块 $q$ 项。排序表允许出现相同读数。将各块的平方跨度相加，由于各块对应的区间内部互不相交，总和至多为 $W/L^2$。所以至少有一块的平方跨度不超过
$$
 \frac{W}{L^2\lfloor m/q\rfloor}
 \le\frac{2W q}{B n L}.
$$
取该块内不同读数所构成的集合，将每个读数的全部出现项计入，其归一化总质量至少为 $tq/n>\varepsilon$。由于 $\varepsilon\ge M_T(t)$，这一块无法由同一个读数重复构成，因而平方跨度为正。质量超过容差的最短平方跨度 $\Delta_\varepsilon$ 存在，并满足 $0<\Delta_\varepsilon\le 2Wq/(BnL)$。特别地，容差严格小于通过第一检验的归一化总质量。

由定理 2，$N_T(t,\varepsilon)\ge\log(1/(t\Delta_\varepsilon))/b-O_{r,\sigma}(1)$。代入跨度上界即得第一个不等式。所选相位区间至少包含一个出现项，因此可行性蕴含 $\varepsilon n/t\ge1$，从而 $q\le2\varepsilon n/t$，得到第二个不等式。$\square$

### 折叠后的间距

由定理 2，带数至多为 $\log(1/(t\Delta_\varepsilon))/b+C+R_\varepsilon$，其中 $R_\varepsilon$ 是满足 $z<\Delta_\varepsilon/8$ 的通过检验的不同第一带号数。若每个通过检验的第一读数仅出现一次，则在 $\varepsilon=t/n$ 时，任意两个不同读数的归一化总质量都超过容差。因此 $R_\varepsilon\le1$，且 $\Delta_\varepsilon$ 是最小平方间距。这里的微观量来自折叠相位。令 $\alpha=\log2/(2\pi)$，$u_\gamma=\|x_\gamma-1/2\|_{\mathbb R/\mathbb Z}$，其中 $\|\cdot\|_{\mathbb R/\mathbb Z}$ 表示到最近整数的距离。于是 $z_\gamma=\sin(\pi u_\gamma)$，并有

$$
 \big|z_\gamma^2-z_{\gamma'}^2\big|
 \asymp
 (u_\gamma+u_{\gamma'})\,
 \min\!\left\{\big\|\alpha(\gamma-\gamma')\big\|_{\mathbb R/\mathbb Z},
              \big\|\alpha(\gamma+\gamma')\big\|_{\mathbb R/\mathbb Z}\right\}
$$
当 $t$ 充分大时，该比较对所有通过检验的第一读数一致成立。事实上，$u_\gamma,u_{\gamma'}=O(1/t)$。写出 $x_\gamma=1/2\pm u_\gamma$，对 $x_{\gamma'}$ 作同样表示，两种圆周距离中较小者就是 $|u_\gamma-u_{\gamma'}|$。由 $\sin^2 A-\sin^2 B=\sin(A+B)\sin(A-B)$ 得到只含绝对常数的双边比较，同值时两边均为零。

相邻零点纵坐标的普通间距只覆盖其中一种接近方式。两个纵坐标之和，以及两个纵坐标之差按时钟周期取模，也会进入判据。在 $\varepsilon$ 与 $t/L$ 同阶且终端校准章式 (66) 适用时，两个下界的阶一致。 此时两种对数表达式均为 $(2\log L-\log t)/b+O(1)$。

### 单靠区间偏差能迫使多少带

仅凭区间估计，就允许存在一类有限样本，其带数在所述小容差整个范围内达到上述下界的阶。这里构造的是抽象相位集。取一列偶数 $n$ 和 $D_0\downarrow0$，使 $nD_0\to\infty$，并令
$$
 u_k=D_0+\frac{1/2-D_0}{n}\left(k+\tfrac12\right),
 \qquad x_k=\tfrac12+(-1)^k u_k,\qquad 0\le k<n .
$$
各相位的权重均为 $1/n$。在 $1/2$ 两侧各有 $n/2$ 个等距点。折叠坐标 $u_k$ 合为一列等距点，所有第一读数 $z_k=\sin\pi u_k$ 互异。对任意圆周区间，将其与删去 $(1/2-D_0,1/2+D_0)$ 后保留的两段相交。对各交段，格点经验质量与两段上的均匀概率质量相差 $O(1/n)$，对开、闭端点一致成立。这是因为区间格点数与区间长度除以格距相差至多二。保留两段上的均匀概率测度由圆周均匀测度条件化得到，两者在任何可测集合上相差至多 $2D_0$。因此圆周区间偏差为 $O(D_0+1/n)=O(D_0)$。

取 $t_0\le t\le a_0/D_0$、$t/n\le\varepsilon\le d_0tD_0$，其中 $a_0,d_0>0$ 是充分小的固定常数。用 $L=1/D_0$ 和刚得到的偏差界重做选相位区间及分块的证明。这一论证只需 $nD_0\to\infty$，得到非空通过集和 $\Delta_\varepsilon\ll qD_0/n$。当固定的 $t_0$ 足够大时，由 $z_k\le H/t$，每个通过检验的 $u_k$ 都在 $[D_0,1/4]$ 内。在此范围，$\sin^2(\pi u)$ 的导数 $\pi\sin(2\pi u)$ 至少为 $4\pi D_0$，这来自 $[0,\pi/2]$ 上的 $\sin v\ge2v/\pi$。质量超过容差的集合至少包含 $q$ 个不同读数，其 $u$ 跨度至少为 $(q-1)(1/2-D_0)/n$。因 $q\ge2$，其平方读数跨度至少为 $qD_0/n$ 的一个固定正倍数。因此 $\Delta_\varepsilon\asymp qD_0/n$。

由于 $q/n\le d_0D_0+1/n$，该跨度为 $O(D_0^2)$。每个第一读数至少为 $\sin(\pi D_0)\ge2D_0$，故 $D_0$ 充分小时 $R_\varepsilon=0$。由加权跨度界得
$$
 N_\mu(t,\varepsilon)=\frac{\log(n/(tqD_0))}{b}+O_{r,\sigma}(1).
$$

同阶区间偏差也允许某些抽象相位集有大得多的临界带数。

固定定理中的 $r,\sigma$。从含 $n$ 个点的圆周网格 $k/n$（$0\le k<n$）出发，每个相位质量为 $1/n$。将其中两个点移到同一个通过检验的第一带内部，且在 $1/2$ 的同侧，使其平方读数间距为 $0<\delta<e^{-n^2}$。对每个 $t$ 都存在这样的带，且移入点可避开已有的有限多个第一读数。其余格点各扰动不到 $n^{-2}$，消除所有绝对余弦值的重合。原网格的区间偏差至多为 $2/n$，移动两点至多增加 $2/n$，其余微扰只会影响两个端点 $n^{-2}$ 邻域内的格点，至多再影响四点。因此计入端点原子时，区间偏差仍至多为 $8/n$。

取 $t=\sqrt n$。通过集至少包含选中的两个读数，临界容差为 $t/n$。因此
$$
 N_\mu(t,t/n)\ \ge\ \frac{n^2-\log t}{b}-C.
$$
该容差下，Haar 表达式仅随 $n$ 对数增长。这个例子还可以用任意更小的正数 $\delta$，而区间偏差界保持不变。因此仅凭一致的区间估计，无法在可行性阈值处给出对数带数上界。对包含上端点的实际零点样本，若通过的第一读数互异且无重复纵坐标，同一定理将临界带数化为通过读数的最小平方间距。这个抽象例子无需对实际零点的间距或重数作假设。
:::

## 可行性阈值处的谱判据

设样本含 $n$ 个出现项，每项权重为 $1/n$。假定每个通过检验的第一读数仅出现一次，并有 $m\ge2$ 个这样的读数 $z_1,\ldots,z_m$。被剔除的读数可以重复。令 $y_j=z_j^2$，使用未归一化的矩
$$
 P_\ell=\sum_{j=1}^m e^{2\pi i\ell y_j},\qquad \ell\in\mathbb Z.
$$
对 $K\ge1$，在 $|k|<K$ 时令 $w_k=(K-|k|)/K^2$，于是 $\sum_k w_k=1$。构造厄米矩阵并定义
$$
 A_K=\big(\sqrt{w_k w_l}\,P_{k-l}\big)_{|k|,|l|<K},
 \qquad
 K_*=\min\{K\ge1:\lambda_{\max}(A_K)\le5/4\}.
$$
这里 $K$ 取整数。最小值是首次达到谱阈值的带宽，该定义无需单调性。

::: {.theorem #thm-ou-finite-clairaut-fejer-bandwidth title="临界带数的 Fejér 首次过阈判据" status="written-proof" proof="pf-ou-finite-clairaut-fejer-bandwidth" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 4" request="https://github.com/the-omega-institute/trureturing-requests/issues/4784"}
**定理 4。** 当 $t$ 充分大时（下限只取决于 $r,\sigma$），首次达到谱阈值的带宽存在。在临界容差 $t/n$ 处，最小带数为

$$
 N_\mu(t,t/n)=\frac{\log(K_*/t)}b+O_{r,\sigma}(1).
$$
式中的误差界对样本大小和间距一致成立。具体地，令 $\Delta=\min_{i\ne j}|y_i-y_j|$，则
$$
 \frac1{2\Delta}< K_*\le\left\lceil\frac2\Delta\right\rceil .
$$
直到首次达到阈值，矩阵只用到 $|\ell|\le2(K_*-1)$ 阶的矩。这是一个给出带数有界加性误差的精确谱判据，所需矩的阶数随样本间距变化。
:::

::: {.proof #pf-ou-finite-clairaut-fejer-bandwidth}
由定理 2 的逐点估计，$0<z_j\le H/t$，其中 $H=H(r,\sigma)$ 固定。取 $t$ 充分大，使所有 $y_j\in(0,1/4)$。此时每对读数的圆周距离就是通常的绝对差。

令 $V_{kj}=\sqrt{w_k}e^{2\pi i k y_j}$。于是 $A_K=VV^*$ 半正定，且与 $G_K=V^*V$ 有相同的非零特征值。矩阵 $G_K$ 的各项为
$$
 (G_K)_{ij}=F_K(y_j-y_i),\qquad
 F_K(u)=\frac1{K^2}\left|\sum_{k=0}^{K-1}e^{2\pi i k u}\right|^2
       =\left(\frac{\sin\pi Ku}{K\sin\pi u}\right)^2 ,
$$
在整数处取连续延拓值 $1$。这是峰值归一为一的 Fejér 核。三角形权重来自差值为 $k$ 的有序指标对恰有 $K-|k|$ 个。

取一对最近的读数。若 $K\Delta\le1/2$，利用 $[0,\pi/2]$ 上的 $\sin v\ge 2v/\pi$ 和 $v\ge0$ 时的 $\sin v\le v$，得到 $F_K(\Delta)\ge4/\pi^2$。仅在这一对坐标上等权取值的单位向量，其 Rayleigh 商为 $1+F_K(\Delta)>5/4$。因此所有这类 $K$ 都小于首次达到阈值的带宽。

为证另一方向，将读数平方排序。任意坐标每侧的第 $h$ 个邻点，距离至少为 $h\Delta$。对于 $0<|u|\le1/2$，有 $|\sin\pi u|\ge2|u|$，所以 $F_K(u)\le1/(4K^2u^2)$。因此每行的非对角绝对值和满足
$$
 \sum_{j\ne i}|(G_K)_{ij}|
 \le\frac{2}{4K^2\Delta^2}\sum_{h=1}^\infty h^{-2}
 =\frac{\pi^2}{12K^2\Delta^2}.
$$
对角元均为一。实对称矩阵的最大绝对行和界给出 $\lambda_{\max}(G_K)\le1+\pi^2/(12K^2\Delta^2)$。当 $K\Delta\ge2$ 时，该界严格小于 $5/4$。于是首次达到谱阈值的带宽存在，且 $K_*$ 满足上述两个界。

每个通过的原子都具有归一化质量 $t/n$。任意两个原子的质量之和严格超过该容差，任何单个原子都至多等于容差。因此定理 2 的等权带数为 $\log(1/(t\Delta))/b+O_{r,\sigma}(1)$。由两个界得 $1/2<K_*\Delta\le2+\Delta\le9/4$。以 $K_*$ 替换 $\Delta^{-1}$，只会使对数改变一个有界量。$\square$

### 通过检验的零点相位的矩

对于冻结经典 RH 前提下计入上端点的零点样本，$n=N(T)$、$x_\gamma=\{\gamma\log2/(2\pi)\}$，且 $y_\gamma=(1+\cos(\gamma\log2))/2$。判据使用的矩为
$$
 P_\ell=(-1)^\ell\sum_{\substack{0<\gamma\le T\\ z_\gamma\ {\rm accepted}}}
 \exp(i\pi\ell\cos(\gamma\log2)).
$$
这些矩是在严格筛选第一读数并进行平方变换之后取得的，与全样本上的 Landau 和 $\sum_{0<\gamma\le T}e^{i\ell\gamma\log2}$ 不同。若通过检验的第一读数各仅出现一次，则当 $T$ 充分大且 $t_0\le t\le a\log T$ 时，定理 3 的分块论证在容差 $t/n$ 处给出 $\Delta\ll1/(n\log T)$，因此达到谱阈值的带宽满足 $K_*\gg n\log T$。低频 Landau 模态本身没有给出这里所需的间距估计。

如果一个通过检验的第一读数重复出现，保留每个出现项时，$V$ 中的两个相同列对任意 $K$ 都给出等于二的 Rayleigh 商。此时对充分大的 $t$，由定理 1，$t/n$ 不可行，也不会达到谱阈值。没有读数通过时可取空带集；仅有一个读数出现项通过时，空带集也满足 $t/n$ 的容差。这些情形说明了定理对读数数目的要求。
:::

## 矩误差的稳定性与频率上限

沿用定理 4 的假设，即每个通过检验的第一读数只出现一次，且至少有两个。记 $\Delta$ 为这些读数的最小平方间距，并令 $b=\log\sqrt2$。设同一列观测矩在所有使用的阶数上满足

$$
 \widehat P_{-\ell}=\overline{\widehat P_\ell},\qquad
 |\widehat P_\ell-P_\ell|\le\eta
$$
如果观测序列本身没有该对称性，可先与其共轭反射取平均，误差界保持不变。用观测矩替换 $A_K$ 中的精确矩，得到 $\widehat A_K$。记 $\widehat K$ 为使 $\lambda_{\max}(\widehat A_K)\le5/4$ 的第一个整数 $K\ge1$。

::: {.proposition #prop-ou-finite-clairaut-moment-stability title="临界谱判据的确定性矩误差界" status="written-proof" proof="pf-ou-finite-clairaut-moment-stability" repository="https://github.com/the-omega-institute/trureturing-books" source="Proposition 5" request="https://github.com/the-omega-institute/trureturing-requests/issues/4785"}
**命题 5。** 若 $\eta\le1/32$，则

$$
 \frac1{2\Delta}<\widehat K\le\left\lceil\frac2\Delta\right\rceil,\qquad
 N_\mu(t,t/n)=\frac{\log(\widehat K/t)}b+O_{r,\sigma}(1).
$$
误差界只须覆盖到 $2(\lceil2/\Delta\rceil-1)$ 阶。如果在有限观测上限内已达到谱阈值，且直到该带宽所用的阶数均经过测量，则仍满足上述不等式。若直到整数带宽上限 $K_{\max}$ 仍未达到阈值，则 $K_{\max}<\lceil2/\Delta\rceil$，从而 $\Delta<2/K_{\max}$。 这里的上限指矩阵带宽，完整扫描至 $K_{\max}$ 需要观测到 $2(K_{\max}-1)$ 阶。
:::

::: {.proof #pf-ou-finite-clairaut-moment-stability}
令 $E_K=\widehat A_K-A_K$。对任一单位向量 $v$，
$$
 |v^*E_K v|
 \le \eta\left(\sum_{|k|<K}\sqrt{w_k}|v_k|\right)^2
 \le\eta
$$
最后一步用到 $\sum_k w_k=1$。由最大特征值的变分表述，两个矩阵的最大特征值之差的绝对值至多为 $\eta$。在 $K\Delta\le1/2$ 时，精确特征值至少为 $1+4/\pi^2$。在 $K\Delta\ge2$ 时，精确特征值至多为 $1+\pi^2/48$。可用下列两个不等式
$$
 \frac4{\pi^2}-\frac1{32}>\frac14,\qquad
 \frac{\pi^2}{48}+\frac1{32}<\frac14
$$
由 $\pi^2<10$ 即可验证这两个不等式。因此首次达到阈值的带宽仍满足原来的两个界，得到带数公式。如果有两个通过检验的出现项重合，则每个带宽的精确最大特征值至少为二，观测最大特征值始终超过 $5/4$。

若使用归一化矩 $P_\ell/n$，充分的绝对误差界为 $1/(32n)$。这里控制的是已精确选定的通过样本的矩误差，改变严格通过集合的扰动另需处理。
:::

### 有限观测下无法区分的样本

固定 $r,\sigma$ 和充分大的 $t$。在某个通过检验的平方第一读数区间内部取 $y_0$，使 $[y_0,y_0+s_0]$ 全部包含在该区间内，其中 $s_0>0$ 固定。给定整数 $B\ge1$、$\eta>0$，以及满足下式的 $d$，
$$
 0<d<\min\{s_0,\eta/(\pi B)\},
$$
比较两份大小为二的样本，其平方第一读数分别为 $(y_0,y_0+d)$ 和 $(y_0,y_0+d')$，其中 $0<d'<d$。每个读数都能由圆周上的相位实现，并通过第一检验。两份样本的临界容差都为 $t/2$。

当 $|\ell|\le B$ 时，两份样本的未归一化矩之差的模满足
$$
 |e^{2\pi i\ell d}-e^{2\pi i\ell d'}|\le2\pi B(d-d')<2\eta.
$$
逐项取中点便得到一份共同的厄米观测记录，对两份样本的误差都不超过 $\eta$。然而两份样本的临界带数之差为 $\log(d/d')/b+O_{r,\sigma}(1)$。减小 $d'$ 可使差值超过任意给定常数。因此在正的确定性误差下，固定的有限频率上限无法给出一致的加性误差保证。具体而言，对一个固定的带数误差目标，取 $d'=d e^{-Rb}$，其中 $R$ 只需依赖该目标和带数区间估计中的常数，且充分大。当 $B<\eta/(\pi d)$ 时，任何只用到 $B$ 阶的估计都无法在两份样本上同时满足目标。对稳定区间内固定的正误差，该门槛与谱方法的上界都具有间距倒数的量级。 具体取 $R$ 大于目标误差的两倍与定理 2 等权公式中一致误差界的两倍之和。于是两份样本允许的带数估计区间不相交，但两次观测都可能得到同一组矩。

这个反例针对任意有限相位样本及有界矩误差。实际 $\zeta$ 零点的近重合以及完整物理校准中的读数误差仍是另外的问题。

### 允许重复读数的谱判据

同一组矩阵也能处理允许多个重合出现项的容差。沿用定理 4 的 $n$ 个等权出现项，现允许重复。矩求和保留所有 $m$ 个通过检验的出现项，令 $q=\lfloor\varepsilon n/t\rfloor+1$，并按定理 4 选取 $t$。若 $q>m$，空带集即可。若 $q\le m$ 且某个读数至少出现 $q$ 次，则由定理 1 得知不可行。这些相同的列还使每个带宽的最大特征值至少为 $q$。余下的情形是 $2\le q\le m$，且各读数的重数均小于 $q$。

::: {.corollary #cor-ou-finite-clairaut-repeated-readings title="允许重复读数的共同带数谱判据" status="written-proof" proof="pf-ou-finite-clairaut-repeated-readings" repository="https://github.com/the-omega-institute/trureturing-books" source="Corollary 6" request="https://github.com/the-omega-institute/trureturing-requests/issues/4786"}
**推论 6。** 将通过检验的平方读数保留重数后排序为 $y_1\le\cdots\le y_m$。令
$$
 \Delta=\min_{1\le i\le m-q+1}(y_{i+q-1}-y_i),\qquad
 K_q=\min\{K\ge1:\lambda_{\max}(\widehat A_K)\le q-3/4\}.
$$
这里的矩误差直到 $2(\lceil2\sqrt q/\Delta\rceil-1)$ 阶均满足命题 5 的对称条件与 $1/32$ 上界，也允许精确观测。则 $\Delta=\Delta_\varepsilon>0$，且
$$
 \frac1{4\sqrt q\,\Delta}<K_q\le\left\lceil\frac{2\sqrt q}{\Delta}\right\rceil,\qquad
 N_\mu(t,\varepsilon)=\frac{\log(K_q/t)}b+O_{r,\sigma}(1+\log q+R_\varepsilon),
 \qquad R_\varepsilon\le q-1.
$$
特别地，每个固定的 $q$ 都给出带数的有界加性误差。对计入上端点的零点样本，在可行性阈值处有 $q=1+\max_{z\in Z}m_z$。因此只要至少有 $q$ 个出现项通过检验，即使有重复读数也能应用这一结论。
:::

::: {.proof #pf-ou-finite-clairaut-repeated-readings}
超过容差意味着至少覆盖 $q$ 个出现项。最短跨度覆盖连续 $q$ 项，补入端点上所有相同读数也保持跨度不变。没有全为同一读数的 $q$ 元块。若有 $q$ 个出现项满足 $z<\Delta/8$，其平方跨度就小于 $\Delta^2/64<\Delta$。这证明了 $R_\varepsilon$ 的上界。

当 $|u|\le\Delta$ 且 $K\Delta\le1/(4\sqrt q)$ 时，利用 $0\le v\le\pi/2$ 上的 $\sin v\ge v-v^3/6$ 和 $\sin v\le v$ 得
$$
 F_K(u)\ge1-\frac{\pi^2 K^2\Delta^2}{3}.
$$
由连续性，$u=0$ 也包括在内。取在达到最小跨度的 $q$ 元块上恒定、其他位置为零的单位向量，其 Rayleigh 商至少为 $q-\pi^2/48$。即使减去 $1/32$，仍大于 $q-3/4$。

为证明另一方向，按索引对 $q-1$ 取模，将有序表分成 $q-1$ 类。根据 $\Delta$ 的定义，每类相邻读数的间距至少为 $\Delta$。对各类的矩阵分别应用定理 4 的行和估计。精确矩阵是这些矩阵之和，所以
$$
 \lambda_{\max}(A_K)\le(q-1)\left(1+\frac{\pi^2}{12K^2\Delta^2}\right).
$$
当 $K\Delta\ge2\sqrt q$ 时，右侧至多为 $q-1+\pi^2/48$。加上 $1/32$ 后仍小于 $q-3/4$。这就证明了首次达到谱阈值的两个界，无需单调性。由于 $\Delta<1/4$，可得 $|\log(K_q\Delta)|=O(1+\log q)$。再用定理 2 即得带数公式。$\square$
:::
