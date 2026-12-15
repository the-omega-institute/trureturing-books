# 原生半步边流的唯一缩放与共用权

把同一份半步边流分给各个零点出现项，先多取一些重叠，或者先多取一些零点，最后的分配会不同吗？在[同时保留两个边缘](appendix-a-native-factor-halving.md#ou-factor-half-margins)的构造中，答案是否定的。固定那里的带址边流、任一逐项为正的完整零点概率律和任一有限正增益，**缩放表唯一，实际重叠上的共用权恰好只差一个正倍数**。因此，给定状态与标记时各门址的抽取概率以及整个带标记平稳路径律都随之确定。

任取递增的非空有限矩形穷竭全表，将保留的两个边缘分别归一。所得有限缩放表补零后依 $\ell^1$ 和全变差收敛到这张唯一的表。用同一个出现项固定尺度后，两组因子和实际重叠上的权也逐点收敛。门址和准备的选取属于 `MODEL`，下文给出模型内的手工推导 `ARGUED`。

如果只看起点的几个有向霍普夫向量，能确定下一步读数的分布吗？用原权 $F$ 时，能作出这种预测的充要条件是读数把有理单位球上的起点确定到整体符号。这个判据既适用于每个固定的有限非负倾斜量，也适用于按完整零点先验预测第一步。有时一根轴就够了。

若改按用时抽样，零点绝对高度的均值还有限吗？全变差收敛本身管不住这个无界读数。[均值与增益](appendix-h-native-raw-mean-and-gain.md#ou-raw-mean-criterion)给出只用两个边缘的判据。在均值有限的一侧，固定这两个边缘后，均值还能唯一确定有限正增益。

## 固定哪一份边流 {#ou-native-weight-data}

在有符号有理单位球 $Q=S^3\cap\mathbb Q^4$ 上保留 $q$ 和 $-q$ 两个状态。按[原生门址](appendix-a-native-factor-halving.md#ou-factor-half-operators)，$a=(\alpha,\beta)$ 是一对有序的纯虚四元数，两边的三个坐标各自独立取 $\pm1$。记

$$
\begin{aligned}
M_a q&=(3+\alpha)q(3-\beta)/12,\\
s_a(q)&=q\cdot M_a q,\\
\mathcal A(q)&=\{a:0<s_a(q)<1\}.
\end{aligned}
$$

这两个因子的范数平方都是 $12$，所以 $M_a$ 是保持 $Q$ 的等距变换，逆门址为 $a^{-1}=(-\alpha,-\beta)$。由[固定平面与转动平面的分解](appendix-a-native-factor-halving.md#ou-factor-half-midpoints)，$s_a(q)=1-x/2$，其中 $x$ 是转动分量的范数平方。故 $1/2$ 合法，只有 $s=1$ 的不动位置被剔除。固定 $\alpha$，不动要求 $\alpha q=q\beta$，至多排除一种 $\beta$，每行都有合法门址。全部 $64$ 个位置按门址计数，后继相同也分别计入。

例如，从 $1$ 出发，两个三元组有 $k$ 处不同时，$s=(9+\alpha\cdot\beta)/12=1-k/6$。每个 $k$ 对应 $8\binom{3}{k}$ 个位置。去掉八个不动位置后，$5/6,2/3,1/2$ 依次占 $24,24,8$ 个。一般地，取 $(M_a q)\bar q$ 的实部得 $s=(9+\alpha\cdot(q\beta\bar q))/12$。只将 $\alpha$ 取反就把 $s$ 换成 $3/2-s$，所以不动位置与 $1/2$ 的位置一一配对。这解释了下文在 $1/2$ 处的双倍权。

用[原来的逐点准备](appendix-a-native-factor-halving.md#ou-factor-half-degree)。令 $H$ 为 $24$ 个 Hurwitz 单位组成的群，$G=(H\times H)/\{\pm(1,1)\}$ 为原门的作用群，$h(Gq)$ 是该轨道能达到的最小正公共坐标分母。置

$$
\begin{aligned}
Z&=\sum_{q\in Q}h(Gq)^{-6},\\
\mu(q)&=h(Gq)^{-6}/Z.
\end{aligned}
$$

每条高度为 $h$ 的轨道都能选出一个不同的分子向量，每个坐标绝对值至多 $h$，轨道至多有 $288$ 点。因此 $Z$ 有正项且至多为 $\sum_{h\ge1}288(2h+1)^4h^{-6}<\infty$。

写 $q=P/d$，其中 $d$ 是最小正分母。以 $\nu_b$ 表示素数 $b$ 的赋值，令 $m=\nu_3(d)$，$d_0=d/(2^{\nu_2(d)}3^m)$。记 $C(q)$ 为合法半步的沟通类。[高度计算](appendix-a-native-factor-halving.md#ou-factor-half-height)表明，原门轨道上可去掉分母中的二，奇素数指数都不变，故 $h(Gq)=d_0 3^m$。半步矩阵及其逆都在 $\mathbb Z[1/6]$ 上，故二、三以外的素数在分母中的指数在两个方向都不能增加，$d_0$ 在每个类 $C$ 上恒定。

对有理的 $1/2\le s<1$，沿用该推导中补偿不动位置的权。令 $e(s)=\max(0,-\nu_3(s))$，取

$$
F(s)=
\begin{cases}
27^{-e(s)} & e(s)\ge1,\\
74/9 & e(s)=0,\ s\ne1/2,\\
148/9 & s=1/2 .
\end{cases}
$$

在 $(0,1)$ 其余各点取一。因只在可数集上改变常函数，所得权逐点有限、严格为正且 Borel 可测。这里 $P$ 本原，$N(P)=d^2$，所以[按重叠计数](appendix-a-native-factor-halving.md#ou-factor-half-height)只用到 $j=\nu_3(N(P))=2m$ 的偶数层。零层的 $16$ 个 $e=0$ 位置由双倍权补足，另有 $48$ 个 $e=1$ 位置。正偶数层的 $36,24,4$ 个位置分别有 $e=j+1,j,j-1$，全都合法。因此合法行和为

$$
\begin{aligned}
D_F(q)&=\sum_{a\in\mathcal A(q)}F(s_a(q))\\
&=\begin{cases}
48/27+16(74/9) & j=0,\\
(36/27+24+4\cdot27)27^{-j} & j\ge2
\end{cases}\\
&=(400/3)3^{-6m}.
\end{aligned}
$$

固定以下带址边流，在非法位置令 $L=0$，在合法位置令

$$
\begin{aligned}
c_C&=\frac{d_0^{-6}}{(400/3)Z},\\
L(q,a)&=c_{C(q)}F(s_a(q)).
\end{aligned}
$$

其起点质量 $c_{C(q)}D_F(q)=\mu(q)$，故总质量为一。反转 $(q,a)\mapsto(M_a q,a^{-1})$ 是对合，保持重叠、合法性与沟通类，故逐门址保持 $L$。令 $I$ 恰为合法位置实际达到的重叠集，置

$$
r_s=\sum_{q,a:\,s_a(q)=s}L(q,a)\qquad(s\in I).
$$

$Q$ 可数，门址有限，故 $I$ 非空且至多可数。每个 $s\in I$ 都有至少一条正质量的带址边达到，故 $r_s>0$，按重叠分组得 $\sum_s r_s=1$。下文一直用这一份 $L$ 及其诱导的 $r$。

## 零点出现项与缩放表 {#ou-native-weight-table}

经典 RH [@thm-ou-ch03-imported-rh] 在这里提供非平凡零点的临界线表示 $1/2+i\gamma_\ell$。按[符号与解析重数](appendix-a-native-factor-halving.md#ou-factor-half-product)逐次编号，记全体标号为 $\Lambda$。那里另证 $\zeta(1/2)\ne0$，并用计重数的零点计数式得到可数无穷多个出现项，$0<|\gamma_\ell|<\infty$ 且绝对高度无界。

取 $\Lambda$ 上任一逐项为正、总和为一的概率律 $p$。这包括实中心 $u_0$、宽度 $a_0>0$ 下，将 $a_0/(a_0^2+(u_0-\gamma_\ell)^2)$ 逐项求和后归一的泊松准备，也包括先分别归一再作概率混合的情形。上述计数在充分高的带 $2^k\le|\gamma_\ell|<2^{k+1}$ 中给出 $O((k+1)2^k)$ 项，每项未归一的质量为 $O(2^{-2k})$，故分母有限且正。混合时由 Tonelli 定理保留总质量，每项仍正。

固定 $0<\kappa<\infty$。把重叠放在行上，出现项放在列上，令

$$
\begin{aligned}
z_\ell&=\kappa|\gamma_\ell|,\\
J_{s\ell}&=s^{z_\ell},\\
T_{s\ell}&=A_s B_\ell J_{s\ell},\\
\sum_\ell T_{s\ell}&=r_s,\qquad
\sum_s T_{s\ell}=p_\ell.
\end{aligned}
$$

所求的 $A_s,B_\ell$ 逐项有限且严格为正。每个 $J_{s\ell}$ 也如此，尽管固定任一行，沿绝对高度趋于无穷的列就有 $J_{s\ell}\to0$。这正满足[从有限矩形到可数表的存在性证明](appendix-a-native-factor-halving.md#ou-factor-half-margins)的条件。我们要证明，这样的 $T$ 恰有一张，因子的全部自由度是 $(A,B)\mapsto(cA,B/c)$，$0<c<\infty$。有了唯一性，就能用同一存在性论证辨认每个极限。

## 行列和相同时，哪一格能增加？ {#ou-native-weight-unique}

这一问只用到两个非空的有限或可数指标集、逐格有限且严格为正的矩阵 $J$，以及两份逐项为正的概率边缘 $r,p$。若 $T,T'$ 是两张满足上述等式的表，把后一组因子记作 $A',B'$。把行因子的变化与列因子的反向变化相比，令

$$
\begin{aligned}
x_s&=A'_s/A_s,\qquad y_\ell=B_\ell/B'_\ell,\\
\Delta_{s\ell}&=T'_{s\ell}-T_{s\ell}\\
&=T_{s\ell}(x_s-y_\ell)/y_\ell.
\end{aligned}
$$

一格增加恰好等价于 $x_s>y_\ell$。要把这个比较加遍全表，取有界的严格递增函数 $\phi(t)=t/(1+t)$，$t>0$。逐格有

$$
\begin{aligned}
&\Delta_{s\ell}\big(\phi(x_s)-\phi(y_\ell)\big)\\
&\quad=\frac{T_{s\ell}(x_s-y_\ell)^2}
{y_\ell(1+x_s)(1+y_\ell)}\ge0.
\end{aligned}
$$

两表总质量都为一，故 $\sum_{s,\ell}|\Delta_{s\ell}|\le2$。因 $0<\phi<1$，拆开的两个和都绝对收敛。前者按行、后者按列相加，利用两表对应边缘相等，便得

$$
\begin{aligned}
&\sum_{s,\ell}\Delta_{s\ell}\big(\phi(x_s)-\phi(y_\ell)\big)\\
&=\sum_s\phi(x_s)\sum_\ell\Delta_{s\ell}
 -\sum_\ell\phi(y_\ell)\sum_s\Delta_{s\ell}=0.
\end{aligned}
$$

每一项都只能为零。由 $T_{s\ell}>0$，每格都有 $x_s=y_\ell$。固定一列再固定一行，所有比值便是同一个有限正数 $c$。因此

$$
T'=T,\qquad (A',B')=(cA,B/c).
$$

反过来，每个这样的缩放都保持表和两个边缘。即使只有一行或一列，上述比较也成立。整个论证无须对因子的对数求和，也无须假定熵或零点高度的矩有限。

## 从任意有限矩形到同一张表 {#ou-native-weight-limit}

任取 $I_n\uparrow I$、$\Lambda_n\uparrow\Lambda$，各项都是非空有限集，允许重复。按各自保留的质量分别归一，在相应的集合上写

$$
\begin{aligned}
R_n&=\sum_{s\in I_n}r_s,& r_s^{(n)}&=r_s/R_n,\\
P_n&=\sum_{\ell\in\Lambda_n}p_\ell,& p_\ell^{(n)}&=p_\ell/P_n.
\end{aligned}
$$

两份质量都严格为正，由穷竭性各自趋于一。它们可以不同，行列的增长也无须同步。

### 有限表为何唯一

沿用[两边缘构造中的有限极小化](appendix-a-native-factor-halving.md#ou-factor-half-margins)。在矩形上边缘为 $r^{(n)},p^{(n)}$ 的非负表中，取

$$
H_n(X)=\sum_{s,\ell}X_{s\ell}\log(X_{s\ell}/J_{s\ell})
$$

的极小表 $X^{(n)}$，零格贡献取连续延拓值零。可行集闭且有界，含严格正的边缘乘积表，故连续函数达到极小值。若有零格，向乘积表移动比例 $t\downarrow0$，零格使总值改变 $b t\log t+O(t)$，$b>0$ 是乘积表在这些格上的总质量。其余有限个正格上函数可微，合计只变 $O(t)$，于是总值严格下降。故极小表全正。

在任意两行两列上，给一条对角线的两格各加 $\epsilon$，另两格各减 $\epsilon$。两种符号的小扰动都可行，故导数为零。四个常数项抵消，$\log(X^{(n)}/J)$ 的交错和为零，取指数即知逐格商 $U^{(n)}=X^{(n)}/J$ 的每个二阶子式都为零。于是任选表内一格 $(u,v)$，都有

$$
U^{(n)}_{s\ell}=U^{(n)}_{sv}
\frac{U^{(n)}_{u\ell}}{U^{(n)}_{uv}}.
$$

若 $s=u$ 或 $\ell=v$，直接约分即可。只有一行时表就是 $p^{(n)}$，只有一列时就是 $r^{(n)}$，两边都只有一项时唯一一格为一。这些情形也有上述分解。因此每个极小表都是正缩放表。由前节的比较，每个矩形恰有一张正缩放表，它也就是唯一的极小表。

### 极限保留两个边缘

只把表在矩形外补零，记为 $\bar X^{(n)}$。从**任意子列**出发，沿用[可数表的存在性论证](appendix-a-native-factor-halving.md#ou-factor-half-margins)。依次对可数多个格在 $[0,1]$ 中抽取收敛子列，再取对角子列，得到逐格极限 $Y\ge0$。格数有限时直接用有限维紧性即可。

对任意有限列集 $V$ 和任意行 $s$，由列边缘有

$$
\sum_{\ell\notin V}\bar X^{(n)}_{s\ell}
\le\frac{p(\Lambda\setminus V)}{P_n}.
$$

对任意有限行集 $D$ 和任意列 $\ell$，由行边缘有

$$
\sum_{s\notin D}\bar X^{(n)}_{s\ell}
\le\frac{r(I\setminus D)}{R_n}.
$$

固定的行、列最终都出现，总质量分别趋于 $r_s,p_\ell$。将每个左端写成整行或整列的和减去有限部分，沿所取子列过极限得

$$
\begin{aligned}
0&\le r_s-\sum_{\ell\in V}Y_{s\ell}
\le p(\Lambda\setminus V),\\
0&\le p_\ell-\sum_{s\in D}Y_{s\ell}
\le r(I\setminus D).
\end{aligned}
$$

让 $V,D$ 分别穷竭，右端趋零，非负项的有限部分和递增到全和。故 $Y$ 有准确的两个边缘，总质量为一。

每个固定的二乘二矩形最终都在表内，四个 $J$ 值固定、有限且正，故二阶子式等式传到逐格商 $U=Y/J$。若 $U_{s\ell}=0$，正边缘保证同一行有正格 $U_{sv}$，同一列有正格 $U_{u\ell}$。于是

$$
U_{s\ell}U_{uv}=0,\qquad U_{sv}U_{u\ell}>0,
$$

与这两个积相等矛盾。只有一行或一列时，另一边缘已保证逐格为正。每格又都有限，故上述分解公式给出 $Y$ 的正缩放因子。这样得到存在性，而唯一性使每个这样的 $Y$ 都等于 $T$。

### 由逐格收敛到全变差收敛

若某一格不趋于 $T$ 的相应值，就有子列在该格的误差始终大于某个正数。它仍有逐格趋于 $T$ 的子列，矛盾。因此原序列逐格收敛。对任意有限矩形 $W=D\times V$，用两表在矩形外的质量之和控制那里的绝对误差，便得

$$
\begin{aligned}
\|\bar X^{(n)}-T\|_1
&\le\sum_{(s,\ell)\in W}|\bar X^{(n)}_{s\ell}-T_{s\ell}|\\
&\quad+1-\bar X^{(n)}(W)+1-T(W).
\end{aligned}
$$

有限部分逐格过极限，左侧上极限至多为 $2(1-T(W))$。让 $W$ 递增穷竭全表，便得 $\|\bar X^{(n)}-T\|_1\to0$。两表之差的总和为零，正部和负部的质量各占绝对值总和的一半，取差为正的格集就达到概率差的绝对值上确界。因此

$$
d_{\rm TV}(\bar X^{(n)},T)=\tfrac12\|\bar X^{(n)}-T\|_1\longrightarrow0.
$$

唯一性与矩形的选法无关。若某一侧有限，这一侧最终取全，其归一化分母从此为一。两侧都有限时，全表最终恒等于 $T$。

## 用一个出现项固定共用权的尺度 {#ou-native-weight-ray}

任选出现项 $\ell_0$，要求 $B_{\ell_0}=1$。用 $U=T/J$ 与任一行 $s_0$，可直接读出

$$
\begin{aligned}
A_s&=U_{s\ell_0},\\
B_\ell&=U_{s_0\ell}/U_{s_0\ell_0}.
\end{aligned}
$$

这是唯一符合要求的因子对，因为将 $B_{\ell_0}=1$ 再除以 $c$ 后仍为一，只能有 $c=1$。故选哪一行作比都一样。按[从表恢复转移权的公式](appendix-a-native-factor-halving.md#ou-factor-half-margins)，在 $I$ 上取

$$
w(s)=F(s)A_s/r_s.
$$

由于 $F(s)/r_s$ 是固定的有限正数，所有由此构造的权限制到 $I$ 后恰为 $cw$，$0<c<\infty$。每个倍数都由 $(cA,B/c)$ 实现。$I$ 可数，故在 $(0,1)\setminus I$ 上可任取逐点有限、严格正的 Borel 函数与之拼合，所得函数仍为 Borel 函数。原来在补集上取一只是其中一例。$Q$ 上的合法边永远读不到这些值。

### 有限表用哪个分母

从 $s_0,\ell_0$ 都进入矩形时起，用同一归一化 $B^{(n)}_{\ell_0}=1$。即使基准出现项很晚才进入，也只需在此后的表上写

$$
\begin{aligned}
A^{(n)}_s&=U^{(n)}_{s\ell_0},\\
B^{(n)}_\ell&=U^{(n)}_{s_0\ell}/U^{(n)}_{s_0\ell_0}.
\end{aligned}
$$

每个固定的 $s,\ell$ 最终都在表内。逐格收敛和固定的正分母 $J_{s\ell}$ 给出相应商的收敛，且 $U^{(n)}_{s_0\ell_0}\to U_{s_0\ell_0}>0$，所以 $A^{(n)}_s\to A_s$，$B^{(n)}_\ell\to B_\ell$。若逐次改尺度，例如将行因子乘 $n$、列因子除以 $n$，表不变，固定行的因子却会趋向无穷。

在 $s\in I_n$ 上，分别用原行质量和归一后的行质量，得到

$$
\begin{aligned}
\widetilde w_n(s)&=\frac{F(s)A_s^{(n)}}{r_s},\\
\widehat w_n(s)&=\frac{F(s)A_s^{(n)}}{r_s^{(n)}}
=R_n\widetilde w_n(s).
\end{aligned}
$$

$P_n$ 已通过列边缘 $p_\ell/P_n$ 进入表，固定 $B_{\ell_0}^{(n)}$ 后不再另乘列质量。因 $R_n\to1$，两种写法对每个固定的 $s\in I$ 都趋于 $w(s)$。两侧都有限时，从矩形取全起，因子和两种权就都等于各自的极限。只在已纳入的指标上定义有限因子和权，不对它们补零。这里得到逐点极限，未给出一致误差界或收敛速率。

### 相同的倾斜量会合并两列吗？

若 $z_\ell=z_v=z$，两列的 $J$ 相同。由列和，

$$
0<\sum_s A_s s^z=\frac{p_\ell}{B_\ell}
=\frac{p_v}{B_v}<\infty.
$$

因此

$$
\begin{aligned}
B_\ell/B_v&=p_\ell/p_v,\\
T_{s\ell}/p_\ell&=T_{sv}/p_v\qquad(s\in I).
\end{aligned}
$$

给定出现项时，重叠的条件律相同。两列本身相等，或两个列因子相等，都等价于 $p_\ell=p_v$。两列同时进入有限表后，以 $p^{(n)}$ 代替 $p$ 做同一计算，因两项同除以 $P_n$，比值仍为 $p_\ell/p_v$。正负号和解析重数的每个编号始终保留。

## 回到一次抽样的平稳路径 {#ou-native-weight-lift}

在重叠为 $s$ 的每条合法带址边上，把质量按同一个条件概率 $T_{s\ell}/r_s$ 分给各出现项。由 $L$ 和 $w$ 的具体形式，

$$
\begin{aligned}
E(q,a,\ell)&=L(q,a)\frac{T_{s\ell}}{r_s}\\
&=c_{C(q)}B_\ell w(s)s^{z_\ell}.
\end{aligned}
$$

非法位置直接置 $E=0$，不在那里求权。对 $\ell$ 求和，由行和恢复每条边的 $L(q,a)$，故起点边缘为 $\mu$。固定 $\ell$，将同一重叠的带址边合计，得到 $r_s T_{s\ell}/r_s=T_{s\ell}$，再按列求和即得 $p_\ell$。这些非负项可用 Tonelli 定理换序。

反转边并保持标记不动，$L$ 和 $s$ 都不变，故 $E(q,a,\ell)=E(M_a q,a^{-1},\ell)$。令 $\Pi(q,\ell)=\sum_a E(q,a,\ell)$。反转逐门址配对，说明终点与标记的联合律也为 $\Pi$。又由[半步核的定义](appendix-a-native-factor-halving.md#ou-factor-half-degree)，

$$
\begin{aligned}
D_{z_\ell}(q)&=\sum_{a\in\mathcal A(q)}
w(s_a(q))s_a(q)^{z_\ell},\\
\Pi(q,\ell)&=c_{C(q)}B_\ell D_{z_\ell}(q).
\end{aligned}
$$

每行都有合法门址且至多 $64$ 个，故这两个量都有限且严格为正。于是每个 $(q,\ell)$ 上都能取条件概率。在合法门址，

$$
\frac{E(q,a,\ell)}{\Pi(q,\ell)}
=\frac{w(s_a(q))s_a(q)^{z_\ell}}{D_{z_\ell}(q)}
=K_{z_\ell}(q,a).
$$

非法门址的条件概率为零。将权在 $I$ 上乘以 $c$，分子分母同乘 $c$，而 $B_\ell$ 除以 $c$。因此核、带标记边流和联合律都不变。相同倾斜量的出现项还给出相同的条件边律 $E(\cdot,\cdot,\ell)/p_\ell$，这由上面的归一化列等式直接得到。

先按 $p$ 抽一次 $\ell$，再按 $\Pi(q,\ell)/p_\ell$ 抽起点。每一步按 $K_{z_\ell}$ 抽门址，更新为 $M_a q$，始终保留原标记。一步的带标记边律正是 $E$，终点与标记的联合律又是 $\Pi$。故从任一指令历元起，有限路径的概率都由同一初始律和逐步门址概率的乘积给出。按[双侧链的构造](appendix-a-native-factor-halving.md#ou-factor-half-suspension)，行归一化与平稳性分别允许对末步与首步求和，得到相容的有限维律，从而确定平稳路径律。有限矩形只用于证明，实际抽样用完整的律。

**已知起点时，用哪一行作预测？** 在刚才的平稳路径上，已知起点 $q$ 时，标记的条件概率是 $\Pi(q,\ell)/\mu(q)$。用它平均共用权 $w(s)=F(s)A_s/r_s$ 给出的各行，所得门址概率为

$$
\begin{aligned}
\sum_\ell \frac{\Pi(q,\ell)}{\mu(q)} K_{z_\ell}(q,a)
&=\frac{\sum_\ell E(q,a,\ell)}{\mu(q)}\\
&=\frac{L(q,a)}{\mu(q)}.
\end{aligned}
$$

由[边流的定义](#ou-native-weight-data)，这正是原权 $F$ 在零倾斜时的行，因为 $\mu(q)=c_{C(q)}D_F(q)$。现在把 $q$ 当作任意指定的起点，用原权 $F$ 作一步预测。为区别于上面的平稳构造，在[半步核](appendix-a-native-factor-halving.md#ou-factor-half-degree)上标出所用的权。对每个固定的 $0\le z<\infty$，令

$$
\begin{aligned}
D_z^F(q)&=\sum_{a\in\mathcal A(q)} F(s_a(q))s_a(q)^z,\\
K_z^F(q,a)&=
\begin{cases}
F(s_a(q))s_a(q)^z/D_z^F(q)&a\in\mathcal A(q),\\
0&a\notin\mathcal A(q).
\end{cases}
\end{aligned}
$$

守卫保留 $1/2$ 和 $2/3$，不求 $F(1)$。由 $1/2\le s<1$ 得 $0<2^{-z}D_F(q)\le D_z^F(q)\le D_F(q)<\infty$。故每行和为一，恰在合法门址上为正。

若在每个起点都用[同一份初始先验](#ou-native-weight-table) $p$ 抽取标记，固定 $0<\kappa<\infty$，则第一步用

$$
\overline K^F(q,a)=\sum_{\ell\in\Lambda}p_\ell K^F_{z_\ell}(q,a),
\qquad z_\ell=\kappa|\gamma_\ell|.
$$

完整的泊松准备保留两种符号和每个解析重数编号，多个中心的律先各自归一再混合。这里每个 $z_\ell$ 都有限，每个条件行也先除以自己的 $D^F_{z_\ell}(q)$。由非负性可交换两次求和，故 $\sum_a\overline K^F(q,a)=\sum_\ell p_\ell=1$，正概率门址仍恰为 $\mathcal A(q)$。无须截断或假定高度矩有限。若沿路径保留同一个标记，过去的读数可能改变标记的后验分布。不能从这一步预测推出擦去标记后的多步过程具有马尔可夫性。

**哪些观测足以预测？** 固定一列观测极 $P=(\mathbf p_1,\ldots,\mathbf p_m)$，其中 $1\le m<\infty$。每个 $\mathbf p_j$ 都是坐标为实数的单位纯虚四元数。各极可以重复，也可以互为反向。读出各个有向向量，令

$$
\begin{aligned}
\Phi_P(q)&=(q\mathbf p_j\bar q)_{j=1}^m,\\
X&=\Phi_P(Q)\subset (S^2)^m,\\
V&=\bigcap_{j=1}^m\mathbb R\mathbf p_j.
\end{aligned}
$$

给 $X$ 赋予欧氏子空间的 Borel 结构。取 $K=K_z^F$ 或 $\overline K^F$。下一次读数的分布是

$$
\mathcal L_K(q,\cdot)=\sum_a K(q,a)\,\delta_{\Phi_P(M_a q)}.
$$

即使几个门址到达同一后继，或不同后继给出同一读数，该点的概率也要把这些门址的贡献全部相加。即使[单个门的输出依赖于隐去的相位](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-native-memory)，合计后各读数的概率仍可能与相位无关。例如在[有符号 Hurwitz 轨道](appendix-h-native-reflection-and-elapsed-time.md#ou-native-hopf-orientation-reflection)上，按重叠权抽取合法原门，$qi\bar q$ 转到与它垂直的四个带符号坐标方向的概率各为 $1/4$。这里要检验的是全体 $Q$ 上的半步分布。

**对每个固定的有限非负倾斜量，以及对每份完整先验和每个有限正增益，以下判据分别成立。** 在 $X$ 上存在 Borel 概率核 $H_K$ 使

$$
H_K(\Phi_P(q),\cdot)=\mathcal L_K(q,\cdot)
\qquad(q\in Q)
$$

当且仅当 $V\cap\mathbb Q^3=\{0\}$。核可随所选的律而变。两根不平行的轴总是足够。若各极共线，恰在线上含有非零有理向量时预测失败。例如，只取 $(1,2,0)/\sqrt5$ 时预测失败，尽管这个方向在[固定制备的原门实验](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-bilateral-hopf-cuts)中能辨清全部 $64$ 个门址。只取 $(1,\sqrt2,0)/\sqrt3$ 却已足够，因为前两个坐标之比无理。

**同一读数有哪些有理起点？** 核存在的必要条件是 $\mathcal L_K$ 在每条有理纤维上恒定。反过来，若各纤维上分别恒定，对 $x\in X$ 任选满足 $\Phi_P(q)=x$ 的 $q\in Q$，取 $H_K(x,\cdot)=\mathcal L_K(q,\cdot)$。这个定义与代表无关，且唯一。每行是有限个点质量的非负加权和，总质量为一。$X$ 可数，单点相对闭，每个子集都是单点的可数并，因而都是 Borel 集。故对每个 $B\subseteq X$，$x\mapsto H_K(x,B)$ 都可测。

先在实球上取 $q,r$，写 $h=\bar q r=x+u$，其中 $x$ 为实部，$u$ 为虚部。对 $r=qh$ 应用[有向读数的交换条件](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-bilateral-hopf-cuts)，消去共同的左因子 $q$ 得

$$
\begin{aligned}
h\mathbf p_j-\mathbf p_j h&=2u\times\mathbf p_j,\\
\Phi_P(r)=\Phi_P(q)&\iff h\mathbf p_j=\mathbf p_j h
\quad(1\le j\le m)\\
&\iff u\in V.
\end{aligned}
$$

若有两极不平行，$V=\{0\}$，故 $h=\pm1$，这也解释了[两个方向确定旋转](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-gate-identification)的原因。若各极共线，实纤维为 $q$ 右乘 $\mathbb R\oplus V$ 中的单位圆，重复或反向不增加条件。对 $q\in Q$，由 $r=qh$ 与 $h=\bar q r$ 两式，$r\in Q$ 恰好等价于 $h\in Q$。因此只要 $V\cap\mathbb Q^3=\{0\}$，即使实纤维是圆，有理纤维也恰为 $\{q,-q\}$。

两个起点仍分别计入。由 $M_a(-q)=-M_a q$，两处的重叠、守卫、权和归一化分母逐址相同。又 $\Phi_P(-M_a q)=\Phi_P(M_a q)$，故两行读数分布相同。按同一先验逐项混合后仍相同，两种情形下的核都由此得到。

**被隐去的相位怎样改变下一次读数？** 余下情形中，将一个非零有理方向清去分母，取沿 $\mathbf p_1$ 的本原整数向量 $d$，记 $D=|d|^2$。各极都是 $\pm d/\sqrt D$。有理的相对四元数恰为 $h=x+b d$，其中 $x,b\in\mathbb Q$ 且 $x^2+Db^2=1$，因为用 $h$ 虚部的相应坐标除以 $d$ 的任一非零坐标就得到 $b$。除 $-1$ 外，它们恰由下式给出

$$
h_t=\frac{1-Dt^2+2td}{1+Dt^2},\qquad t\in\mathbb Q.
$$

分子的范数平方是 $(1-Dt^2)^2+4Dt^2=(1+Dt^2)^2$。反过来，若 $x\ne-1$，代入 $t=b/(1+x)$ 就还原 $h$。这个逆公式保证不同参数给出不同的点，故每条这样的有理纤维都含无穷多个点。对正整数 $t$，虚部沿 $d$ 的系数为正，故这些 $h_t$ 彼此也不反足。

任取 $q\in Q$，令 $r_t=qh_t\in Q$。它们都与 $q$ 同读。要使这些相位在一步后显现，从 $(1,1,1),(1,1,-1)$ 中依次取第一条与 $d$ 不平行的 $\beta$，这两个向量不平行，必有一条可用。取门址 $a=(\beta,\beta)$，令 $v=(3+\beta)/\sqrt{12}$。由[旋子共轭公式](appendix-a-native-factor-halving.md#ou-factor-half-midpoints)，用 $v$ 共轭将 $d$ 绕 $\beta$ 旋转 $\pi/3$ 得 $d'=vd\bar v$。垂直于 $\beta$ 的非零分量转过这个角，既未保持也未反向，故 $d'$ 与 $d$ 不平行。于是

$$
\begin{aligned}
M_a r_t&=(M_a q)g_t,\\
g_t&=v h_t\bar v=\frac{1-Dt^2+2td'}{1+Dt^2},\\
Y_t&=\Phi_P(M_a r_t).
\end{aligned}
$$

若 $Y_t=Y_k$，两后继的相对四元数 $\bar g_k g_t$ 的虚部必在 $\mathbb R d$ 上。它又在 $\mathbb R d'$ 上，因为 $(d')^2=-D$，平面 $\mathbb R\oplus\mathbb R d'$ 对共轭和乘法封闭。故 $\bar g_k g_t=\pm1$，即 $h_t=\pm h_k$。对正整数参数，这迫使 $t=k$。

令 $S=\{\Phi_P(M_b q):b\in\mathcal A(q)\}$。由正性，这就是两种读数分布在 $q$ 处的全部支撑，非空且至多有 $64$ 点。在 $1,\ldots,66$ 中取使 $Y_t$ 落在 $S\cup\{\Phi_P(q)\}$ 之外的最小 $t$。这样的参数必存在，因为排除的点至多有 $65$ 个。又 $Y_t\ne\Phi_P(r_t)$，故 $M_a r_t\ne r_t$，门址 $a$ 在 $r_t$ 处合法。

特别地，取 $q=1$ 时，$S$ 至多有 $56$ 点。此时 $M_a1=1$，故 $Y_0=\Phi_P(1)$，而上面的相对四元数检验也排除了正整数 $t$ 的 $Y_t=Y_0$，因为 $g_0=h_0=1$ 而 $h_t\ne\pm1$。所以前 $57$ 个正整数就够了。把每个向量读数乘以 $\sqrt D$ 即可用有理数比较是否相等。

写 $r=r_t$，取 $\delta=\operatorname{dist}(Y_t,S)>0$。在整个 $\mathbb R^{3m}$ 上用欧氏距离定义连续函数

$$
f(y)=\min\{1,\operatorname{dist}(y,S)/\delta\}.
$$

它在 $S$ 上为零，在 $Y_t$ 处为一。所有门址的贡献都非负，重合也不会抵消，故

$$
\begin{aligned}
\int f(y)\,\mathcal L_K(q,dy)&=0,\\
\int f(y)\,\mathcal L_K(r,dy)&\ge K(r,a)>0.
\end{aligned}
$$

这就给出了同读而下一步分布不同的两个有理起点，无须它们在同一沟通类内。给定 $P$ 和 $q$ 就能选定另一点、门址和函数。令 $q=1$，选择便只依赖于 $P$。它们同时适用于所有上述倾斜量、先验和增益，正的概率下界可随所用的律而变。这个判据只涉及精确读数，不保证有限精度下的稳定性或物理可实现性。

**回到平稳路径，哪些量是唯一的？**

唯一性针对这份 $L$ 和上述按重叠缩放的拆分。只规定 $\mu,p$ 时，[一般平稳耦合](appendix-a-native-factor-halving.md#ou-factor-half-margins)的类混合系数可随标记变化，只须满足相应的概率约束和逐点边缘方程。这里的比较不能推出这些耦合也唯一。若在普通时间持续读出指令起点，[全局原始钟的时长偏置](appendix-a-native-factor-halving.md#ou-factor-half-global-clock)仍会改变 $\mu$。

把起点隐藏起来，每条边的时长 $-\log s$ 仍可从重叠读出。因而按全局用时抽样，只须把表的每行乘上该行时长，再将全表归一一次。这样做会使[每个固定中心的泊松准备](appendix-h-native-raw-mean-and-gain.md#ou-raw-mean-poisson)从历元上的无穷平均绝对高度变为有限均值。允许混合无穷多个中心时，答案取决于有多少短边可以分给高处的零点。

这个构造没有从物理原理选出 $L$、$\kappa$、抽样机制或主作用量。[四问总账](README.md#sec-ou-0-1)不变，$4/4$ 项有 `MODEL` 内见证，从同一主联络出发且无事后拟合地完整推出的有 $0/4$ 项。
