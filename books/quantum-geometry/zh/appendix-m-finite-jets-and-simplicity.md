# 有限射流与全局单重性的边界 {#sec-appm-finite-jets-and-simplicity}

[Nyman 重数采样](appendix-m-nyman-multiplicity-sampling.md)在给定重数界时，用充分多的精确读数恢复权重。没有完整的有限谱界时，即使事先任意指定有限采样点、导数阶数和正性矩阵，精确保留全部读数仍允许远处出现重零点。无穷精确采样与带误差的全高度读数还将给出不同的单重性边界。以下给出**完整手工推导，未另经 Lean 核验**。它刻画解析比较类中的信息边界；实际算术函数还具有额外结构。

## 保留什么，改变什么 {#sec-appm-finite-jets-statement}

考虑实偶整函数

$$
F(z)=C\prod_{j\ge1}(1-u_jz^2)^{m_j},\qquad
C\in\mathbb R\setminus\{0\},\quad u_j>0,\quad
m_j\in\mathbb Z_{\ge1},\quad \sum_jm_ju_j<\infty,
$$

其中 $u_j$ 两两不同且有无穷多个。加权可和性给出乘积的局部一致收敛，零点恰为 $\pm u_j^{-1/2}$，重数为 $m_j$；它本身不保证整函数的阶为一。

固定 $R\ge0$、有限个任意复采样点 $s_\ell$、各点的非负整数阶数 $k_\ell$ 和整数 $M\ge2$。我们构造同类函数 $F_n$，使得

$$
F_n\longrightarrow F\quad\text{局部一致},\qquad
F_n^{(k)}(s_\ell)=F^{(k)}(s_\ell)\quad(0\le k\le k_\ell).
$$

$|z|\le R$ 内的全部零点及其重数精确不变，而 $F_n$ 在 $\pm T_n$ 有恰为 $M$ 的重数，$T_n\to\infty$。所有零点仍实；若原函数只有单零点，则除插入的一对之外仍全为单零点。指定的有限正阶保持不变。还可同时保留任意指定的非零值点处的有限对数导数射流、上半平面节点上的普通或合流 Pick 矩阵，以及移位函数的有限采样。这里的矩阵是**逐项精确相同**，不只是仍然正定。

## 有限多项式精确补偿全部采样 {#sec-appm-finite-jets-compensator}

把采样点平方，加入其复共轭及零，得到有限集合 $B$。在每个 $c\in B$ 指定正整数 $r_c$，使 $r_{\bar c}=r_c$，并置

$$
W(w)=\prod_{c\in B}(w-c)^{r_c},\qquad d=\deg W\ge1.
$$

这是实首一多项式。对于非零 $s_\ell$，取 $r_{s_\ell^2}\ge k_\ell+1$；在零处取 $2r_0\ge k_\ell+1$。共享平方的采样点采用足够大的同一重数。$z^2-s^2$ 在非零 $s$ 处为一阶零点，在零处为二阶零点。因此，只要 $F_n-F$ 可被 $W(z^2)$ 整除，所有指定导数就相等；额外的对称采样不影响结论。

选取 $d$ 个不同的旧正零点 $a_i$，均在保护圆盘及采样点模长之外。各消去一份因子，写成

$$
P_0(w)=\prod_{i=1}^d(1-w/a_i^2),\qquad F(z)=H(z)P_0(z^2).
$$

$H$ 是消去这些因子后的整乘积，没有未处理的可去奇点。$P_0$ 的根 $b_i=a_i^2$ 不同且为正。在每个 $b_i$ 附近选互不相交的闭区间 $[\ell_i,r_i]\subset(R^2,\infty)$，使端点的 $P_0$ 值异号，区间内没有 $H$ 的其他平方零点，至多保留 $b_i$ 处原有的重数。若原函数单重，则 $H$ 在全部这些区间对应的位置无零点。

商代数 $A=\mathbb R[w]/(W)$ 的每个类都有唯一的次数小于 $d$ 的代表。用其系数作为坐标，记乘以 $w$ 的实矩阵为 $L$，$P_0$ 余式的系数向量为 $p$。令

$$
Q_\epsilon(w)=(1-\epsilon w)^M,\qquad
B_\epsilon=(I-\epsilon L)^M.
$$

$B_0=I$，故充分小的实 $\epsilon$ 下矩阵可逆，逆趋于 $I$。令 $R_\epsilon$ 是系数向量为 $(B_\epsilon^{-1}-I)p$ 的次数小于 $d$ 的多项式，并取 $P_\epsilon=P_0+R_\epsilon$。商代数中的等式给出某个实多项式 $S_\epsilon$，使

$$
Q_\epsilon P_\epsilon-P_0=W S_\epsilon.
$$

于是 $R_\epsilon\to0$ 逐系数成立，$P_\epsilon$ 的最高次项与 $P_0$ 相同。又因 $W(0)=0$、$Q_\epsilon(0)=1$，有 $P_\epsilon(0)=P_0(0)=1$。即使原采样不含零，归一化也保持不变。单中心 Taylor 数据只是 $W(w)=w^d$ 的特例：匹配次数小于 $d$ 的余式便保留零处直到 $2d-1$ 阶的导数。

当 $W,P_0,\epsilon$ 为有理数据时，补偿也能完全在有理数中完成。置 $t=1/\epsilon$，取充分大的正 $t$，定义

$$
V_t(w)=\frac{W(w)-W(t)}{w-t},\qquad
J_t(w)=\frac{tV_t(w)}{W(t)}.
$$

第一个除法是多项式的整除，且

$$
(1-w/t)J_t(w)=1-\frac{W(w)}{W(t)},\qquad
R_\epsilon=\operatorname{rem}_W\bigl((J_t^M-1)P_0\bigr).
$$

这就给出上述逆的显式余式构造；乘法后逐次取余即可避免高次中间幂。

**实根稳定性与充分预算。** 令 $\eta$ 是全部区间端点处 $|P_0|$ 的最小值，取 $B_0\ge1$ 严格大于所有右端点，置

$$
c=\max\{1,\lVert L\rVert_\infty\},\qquad
p_* =\lVert p\rVert_\infty,\qquad
S_B=\sum_{j=0}^{d-1}B_0^j.
$$

这里矩阵范数为最大绝对行和。几何级数与二项式级数给出

$$
\lVert B_\epsilon^{-1}-I\rVert_\infty
\le(1-\epsilon c)^{-M}-1\le2M\epsilon c
\quad(0<M\epsilon c\le1/2).
$$

末步由 $(1-\epsilon c)^M\ge1-M\epsilon c$ 得到。因此端点处 $|R_\epsilon|\le2M\epsilon c p_*S_B$；取

$$
0<\epsilon<\min\left\{\frac1{2Mc},
\frac{\eta}{4Mc(1+p_*)S_B},\frac1{B_0}\right\}
$$

就保持全部端点的非零符号。介值定理在每个区间给出一个根。$P_\epsilon$ 的次数恰为 $d$，故这些不同的正实根穷尽全部复根，且每个均单重。$P_\epsilon(0)=1$ 因而把它写成 $d$ 个归一化正根因子的乘积。对任意更小的固定隔离区间重复符号论证，还得到新根趋于旧根。

现在定义

$$
\begin{aligned}
F_\epsilon(z)&=H(z)P_\epsilon(z^2)Q_\epsilon(z^2),\\
F_\epsilon(z)-F(z)&=H(z)W(z^2)S_\epsilon(z^2).
\end{aligned}
$$

第二式是整函数恒等式，故即使采样点本身是零点，也精确保留所需导数。$1/\epsilon>B_0$ 把插入点与所有替换根分开。再避开 $\{u_j:j\ge1\}$ 这个可数集合，便使 $H(\pm\epsilon^{-1/2})\ne0$；插入点的重数恰为 $M$。选满足预算的 $\epsilon_n\downarrow0$，令 $T_n=\epsilon_n^{-1/2}$。

所有改变的零点都在保护圆盘外，包括圆周上的原零点也保持原重数。只改变有限个可和因子，故仍属于原类。固定的 $H$、$P_\epsilon\to P_0$ 与 $Q_\epsilon\to1$ 给出全平面的局部一致收敛。若原函数单重，替换区间中的 $H$ 无零点，故其他位置不会增加重数。

有限因子的消去和相乘保留有限正阶：在充分大的圆周上，固定非零多项式的模被其最高次幂的正常数倍从上下夹住，因此 $\log\max_{|z|=r}|F(z)|$ 只改变 $O(\log r)$。以重数计正零点，则每个高度都有

$$
|N_{F_\epsilon}(T)-N_F(T)|\le d+M,
$$

而在所有改变的位置之上，差恰为 $M$。这保留首项渐近及 $O(1)$ 或更宽的计数误差类，但不保证原来的锐误差常数，也不保留每个高度的精确计数。

## 两种严格正性容许重零点 {#sec-appm-finite-jets-positivity}

对上半平面的 $z$，定义 $h_F(z)=-F'(z)/F(z)$。对数导数必须把相反零点配对求和：

$$
\begin{aligned}
h_F(z)&=\sum_j\frac{2m_ju_jz}{1-u_jz^2},\\
K_F(z,w)&=\frac{h_F(z)-\overline{h_F(w)}}{z-\overline w}
=\sum_jm_j\sum_{\sigma\in\{-1,1\}}
 \frac1{(\sigma u_j^{-1/2}-z)(\sigma u_j^{-1/2}-\overline w)}.
\end{aligned}
$$

配对的对数导数在实零点之外局部一致收敛。核级数绝对收敛，因为尾项由 $m_ju_j$ 的常数倍控制。在不同的上半平面节点 $z_1,\ldots,z_q$，二次型为

$$
\sum_{i,k}c_i\overline{c_k}K_F(z_i,z_k)
=\sum_jm_j\sum_{\sigma\in\{-1,1\}}
 \left|\sum_i\frac{c_i}{\sigma u_j^{-1/2}-z_i}\right|^2.
$$

若它为零，有理函数 $\sum_i c_i/(x-z_i)$ 就在无穷多个不同实支撑点消失。清除分母后的分子次数至多 $q-1$，因而恒为零；在各 $z_i$ 代入该恒等式得到所有 $c_i=0$。每个有限矩阵均严格正定，有限因子改动后仍然如此。对于合流特征 $r!/(x-z_i)^{r+1}$，同样清除分母，再用不同极点处主部的线性无关性；只要 $(z_i,r)$ 指标不重复，结论也严格。重复同一特征则会产生重复行。整数重数在这里是正原子质量，不必等于一；$h_F$ 在一个 $M$ 重零点的复留数为 $-M$。

**任意固定矩阵阶数仍可漏掉非实零点：手工推导。** 上式从实零点得到所有阶数的正性。反向检查时，即使允许采样点遍历整个高半平面，也不能预先固定一个与完整次数无关的阶数上限。具体地，对每个整数 $k\ge1$，存在归一化实偶多项式 $F_k$，其零点全部单重、位于 $|\operatorname{Im}z|\le1$，其中恰有四个非实零点，但在

$$
D=\{z:\operatorname{Im}z\ge2\}
$$

中任取至多 $k$ 个不同节点，其 $K_{F_k}$ 矩阵都严格正定。这里仍用原实轴分母 $z-\overline w$，不把坐标轴移到高度二。以下给出完整构造；这是解析比较类中的书面论证，不是 Lean 验证。

固定 $k$ 个不同节点 $z_i\in D$，并取实锚点 $t_j\in[j,j+1/4]$。令 $u_\rho=(1/(z_i-\rho))_i$，$C_T=(1/(z_i-t_j))_{ij}$，$G_T=C_TC_T^*$。有理插值给出

$$
\begin{aligned}
u_\rho&=C_T\alpha(\rho),\\
\alpha_j(\rho)&=
\prod_{\ell\ne j}\frac{\rho-t_\ell}{t_j-t_\ell}
\prod_{i=1}^k\frac{t_j-z_i}{\rho-z_i}.
\end{aligned}
$$

确切地，$1/(z-\rho)-\sum_j\alpha_j(\rho)/(z-t_j)$ 等于

$$
\frac{\prod_\ell(\rho-t_\ell)}{\prod_i(\rho-z_i)}
\frac{\prod_i(z-z_i)}{(z-\rho)\prod_\ell(z-t_\ell)}.
$$

两侧在各极点留数相同且在无穷远趋于零，故恒等；再代入 $z_i$。若 $C_Tc=0$，清除分母所得分子次数至多 $k-1$，却有 $k$ 个不同零点，故恒为零；取留数得 $c=0$。于是 $G_T$ 严格正定。

令 $\mathcal R=\{2+i,2-i,-2+i,-2-i\}$。对 $\rho\in\mathcal R$，有 $|\rho-t_\ell|\le\ell+3$、$|t_j-t_\ell|\ge|j-\ell|/2$；对 $z\in D$，有 $|\rho-z|\ge1$，所以 $|(t_j-z)/(\rho-z)|\le j+4$。置正整数

$$
\begin{aligned}
A_j&=\prod_{\ell\ne j}\frac{\ell+3}{|j-\ell|}
=\binom{k+3}{k-j}\binom{j+2}{3},\\
S_k&=4^{k-1}\sum_{j=1}^k A_j^2(j+4)^{2k}.
\end{aligned}
$$

于是 $\|\alpha(\rho)\|_2^2\le S_k$。Cauchy–Schwarz 给出任意向量 $v$ 的界 $|v^*u_\rho|^2\le S_kv^*G_Tv$。它对所有不同节点一致成立，包括节点任意靠近、位于边界或趋向无穷；并不要求节点间距下界。

取 $Q(z)=((z-2)^2+1)((z+2)^2+1)/25$，则 $Q(0)=1$，零点恰为 $\mathcal R$。每对共轭零点对核的贡献是 $u_\rho u_{\bar\rho}^*+u_{\bar\rho}u_\rho^*$。由 $2\operatorname{Re}(a\bar b)\ge-|a|^2-|b|^2$ 及四个特征列，得到每个锚点组上的矩阵不等式 $K_Q\ge-4S_kG_T$。

令 $M=4S_k+1$，为 $1\le r\le M$、$1\le j\le k$ 选取

$$
\begin{aligned}
t_{j,r}&=j+\frac{r}{4(M+1)},\\
F_k(z)&=Q(z)\prod_{r=1}^M\prod_{j=1}^k
\left(1-\frac{z^2}{t_{j,r}^2}\right).
\end{aligned}
$$

这些正实零点两两不同，其负值也不同，故全部零点单重。记第 $r$ 组正实零点的 Gram 矩阵为 $G_r$。将 $M$ 个不等式 $K_Q\ge-4S_kG_r$ 相加，再加入全部实零点的正半定核，得到

$$
K_{F_k}\ge\left(1-\frac{4S_k}{M}\right)\sum_rG_r
=\frac1M\sum_rG_r>0.
$$

少于 $k$ 个不同节点的情形可补足为 $k$ 个，再取正定主子矩阵；重复节点只保证正半定。插值系数随节点组变化，此比较并不是所有阶数上的有限秩核支配，也不给出节点合并时的一致正特征值下界。

**更大矩阵必然检出负方向。** 令 $d=2kM+4$，把全部不同零点列为 $\lambda_1,\ldots,\lambda_d$。在 $D$ 中任取 $d$ 个不同节点，$C_{ij}=1/(z_i-\lambda_j)$ 仍由上述分子次数论证可逆。部分分式给出

$$
K_{F_k}=CJC^*,\qquad
\operatorname{inertia}(K_{F_k})=(2kM+2,2,0),
$$

其中 $J$ 在实零点上为单位阵，在每对共轭非实零点上为 $\left(\begin{smallmatrix}0&1\\1&0\end{smallmatrix}\right)$；惯性三元组按正、负、零特征值计数。可逆合同保留惯性，故任何这样的完整节点组均有两个负方向。具体取 $z_\ell=(\ell+2)i$、$0\le\ell<d$，把第一对共轭根列在最前，解 $C^*v=(1,-1,0,\ldots,0)$，便有 $v^*K_{F_k}v=-2$。这是确切有限构造，不声称已求出每个 $k$ 下这个大向量的全部坐标，也不声称 $d$ 是最小失败阶数。

**无穷简单实尾部也不消除这一障碍。** 在上述固定虚轴节点组处，添加实零点对 $\pm t$ 所增加的核条目是

$$
\frac{2(t^2+xy)}{(t^2+x^2)(t^2+y^2)}
\quad(z=ix,\ w=iy),
$$

其绝对值至多 $2/t^2$，且添加的核在任意复节点上正半定。因此乘上 $H_R(z)=\prod_{n\ge0}(1-z^2/(R2^n)^2)$ 保留所有至多 $k$ 阶的严格正性，在固定负向量上的新增值至多为 $8\|v\|_1^2/(3R^2)$。取 $L=\sum_i(|\operatorname{Re}v_i|+|\operatorname{Im}v_i|)$ 和 $R=k+2+2L$，该值严格小于二；$R>k+1$ 又避免与已有实根相撞。乘积局部一致收敛，所有零点仍单重，四个非实零点及这一负见证保留。

若还要求整函数阶数一及 RH 形计数主项，可改用[下文的简单实零点函数 $F_*$](#sec-appm-finite-jets-arithmetic-boundary) 在足够大 $R$ 以外的配对尾部。其逆平方尾和趋于零，故同样保留该负见证；删去有限个支撑再添 $F_k$ 的有限零点只改变最终计数 $O_{k,R}(1)$，并保留阶数一。任意未经控制的实谱添加则未必保留指定负见证。

这里的量词是“每个 $k$ 各有一个 $F_k$”，并非同一个函数通过全部阶数。已知完整有限次数时可使用全部根数大小的矩阵；没有这种源界时，任何预先固定的阶数上限都不足。这些函数不具有所需的 Euler 乘积或算术显式公式，不是 $\Xi$ 的反例，也不补足独立 RH 路线中的算术输入。

**随热碰撞尺度移动的两个探针：完整手工推导。** 固定高半平面的障碍不意味着靠近碰撞点的两个探针也会失效。设 $F(t,z)$ 在 $(0,a)$ 附近联合全纯，$a\in\mathbb R$，满足 $F_t=-F_{zz}$ 与 $F(\bar t,\bar z)=\overline{F(t,z)}$，且

$$
F(0,a+w)=a_mw^m+a_{m+1}w^{m+1}+\cdots,\qquad
a_m\ne0,\quad m\ge1,\quad b=a_{m+1}/a_m\in\mathbb R.
$$

对实时间及非零值点，仍定义 $h_t=-F_z/F$ 和原实轴核 $K_t(z,w)=(h_t(z)-\overline{h_t(w)})/(z-\overline w)$。若 $m\ge2$，取固定 $A>B$ 大于下述 Hermite 多项式的最大根，则在所有充分小的 $\tau>0$ 下，两个节点

$$
z_A(\tau)=a-2b\tau+iA\sqrt\tau,\qquad
z_B(\tau)=a-2b\tau+iB\sqrt\tau
$$

满足 $F(-\tau,z_A(\tau))\ne0$、$F(-\tau,z_B(\tau))\ne0$，且二阶矩阵 $[K_{-\tau}(z_j(\tau),z_k(\tau))]_{j,k\in\{A,B\}}$ 的两个对角元均正，行列式却严格负。$A=4m$、$B=2m$ 对每个 $m\ge2$ 都适用。以下证明同时给出缩放极限与误差；它不假定全局零点有限，也不假定远处零点全实。

先由整数系数多项式给出局部模型：

$$
\begin{aligned}
Q_m(u)&=\sum_{j=0}^{\lfloor m/2\rfloor}
 \frac{m!}{j!(m-2j)!}u^{m-2j},\\
P_m(y)&=\sum_{j=0}^{\lfloor m/2\rfloor}
 \frac{(-1)^jm!}{j!(m-2j)!}y^{m-2j},\qquad Q_m(iy)=i^mP_m(y).
\end{aligned}
$$

系数比较给出 $Q_{m+1}=uQ_m+2Q_m'$、$Q_m'=mQ_{m-1}$ 和 $P_{m+1}=yP_m-2mP_{m-1}$。$P_m$ 是实对称三对角矩阵 $J_m$ 的特征多项式：对角元为零，第 $j$ 个相邻非对角元为 $\sqrt{2j}$，$1\le j<m$；按最后一行展开行列式得到同一递推与初值 $P_0=1,P_1=y$。故全部根实。特征向量的首坐标经各行递推决定全部坐标；首坐标若为零，向量必为零。因此每个特征空间至多一维，结合实对称矩阵可对角化，得全部根单重。交替改变坐标符号把 $J_m$ 共轭为 $-J_m$，故根成相反数对；$m\ge2$ 时矩阵非零，至少有一对非零根。最大绝对行和给出每根模长至多 $2\sqrt{2(m-1)}<2m$。

把正根记为 $r_j>0$，并令 $w_0\in\{0,1\}$ 记录零根，则 $Q_m(u)=u^{w_0}\prod_j(u^2+r_j^2)$。在 $y>\max_jr_j$ 上置

$$
\begin{aligned}
g(y)&=\frac{P_m'(y)}{P_m(y)}
=\frac{w_0}{y}+\sum_j\frac{2y}{y^2-r_j^2}>0,\\
g'(y)&=-\frac{w_0}{y^2}-\sum_j\frac{2(y^2+r_j^2)}{(y^2-r_j^2)^2}<0,\\
(yg(y))'&=-\sum_j\frac{4yr_j^2}{(y^2-r_j^2)^2}<0.
\end{aligned}
$$

非零根对保证末两式严格。由 $-Q_m'(iy)/Q_m(iy)=ig(y)$，模型矩阵为

$$
L_m=\begin{pmatrix}
g(A)/A&(g(A)+g(B))/(A+B)\\
(g(A)+g(B))/(A+B)&g(B)/B
\end{pmatrix}.
$$

两个对角元为正，而直接因式分解给出

$$
\det L_m=
\frac{(Ag(A)-Bg(B))(Ag(B)-Bg(A))}{AB(A+B)^2}<0.
$$

第一因子由 $yg(y)$ 严格递减而负；第二因子由 $g(B)>g(A)>0$ 与 $A>B$ 而正。这证明一个负方向已经能由两个探针检出，单个正对角读数则不能检出。若 $m=1$，$Q_1=u$、$g(y)=1/y$，极限矩阵为正半定秩一，行列式为零。

还需把模型转回原解析函数。令 $s=\sqrt\tau$。热方程给出 $t^kw^\ell$ 的 Taylor 系数为 $(-1)^k(\ell+2k)!a_{\ell+2k}/(k!\ell!)$，因而所有抛物权重 $\ell+2k<m$ 的项消失。联合 Taylor 级数的收敛于是使

$$
\frac{F(-s^2,a+su)}{a_ms^m}
=Q_m(u)+bsQ_{m+1}(u)+O(s^2)
$$

跨 $s=0$ 全纯延拓，并对有界 $u$ 局部一致成立。这从已经存在的联合全纯热族出发，不宣称任意解析初值都有收敛的热演化。作实水平漂移修正，利用 $Q_{m+1}=uQ_m+2Q_m'$ 得

$$
\begin{aligned}
G(s,u)&=\frac{F(-s^2,a-2bs^2+su)}{a_ms^m}
=Q_m(u)(1+bsu)+O(s^2),\\
r_s(u)&=-\frac{G_u(s,u)}{G(s,u)}
=-\frac{Q_m'(u)}{Q_m(u)}-bs+O(s^2).
\end{aligned}
$$

在 $iA,iB$ 的充分小闭邻域，$Q_m$ 无零点；局部一致展开及其 $u$ 导数保证小 $s$ 时 $G$ 也非零，并允许上述商展开。实常数 $-bs$ 在核分子中抵消，而漂移中心仍实，所以

$$
\begin{aligned}
s^2K_{-s^2}(a-2bs^2+su,a-2bs^2+sv)
&=\frac{r_s(u)-\overline{r_s(v)}}{u-\overline v},\\
\tau\bigl[K_{-\tau}(z_j(\tau),z_k(\tau))\bigr]_{j,k\in\{A,B\}}
&=L_m+O(\tau).
\end{aligned}
$$

各分母为 $i(A+B)$、$2iA$ 或 $2iB$，均非零。矩阵由实性为 Hermitian；连续性遂把正对角元与负行列式转给原族。若不修正漂移，同一极限仍成立，但上述逐项误差一般只有 $O(\sqrt\tau)$。

**误差余量与适用边界。** 固定有理 $A=4m,B=2m$ 时，$g=P_m'/P_m$ 使 $L_m$ 的条目全为有理数。写 $L_m=\left(\begin{smallmatrix}\alpha&c\\c&\beta\end{smallmatrix}\right)$、$\Delta=c^2-\alpha\beta>0$，则 $v=(c,-\alpha)$ 满足 $v^TL_mv=-\alpha\Delta$。若已知缩放矩阵的最大绝对条目误差至多 $E\tau$，则

$$
v^*\bigl(\tau[K_{-\tau}]+\tau N\bigr)v
\le-\alpha\Delta+(E\tau+\tau\|N\|_{\max})(c+\alpha)^2.
$$

因此右侧为负的严格余量足以容许原矩阵的 Hermitian 测量扰动 $N$；这里 $\|N\|_{\max}$ 是最大绝对条目。$E$ 与展开的有效时间范围依赖原解析芽和固定节点组，不是对未知函数的一致有效界。即使有限时刻的矩阵已有负行列式，固定模型向量也未必已给出负读数，须实际满足余量。$m=1$ 时零行列式极限不控制更小修正的符号；任意有限时刻的负读数本身不是重数的逆判据，因为解析背景和其他零点也会贡献。

**从一个负方向到完整惯性。** 两探针计算只显示一个负方向。对同一碰撞，能否精确数出全部负方向？以下继续作手工推导，不增加 Lean 验证声称。惯性记为正、负、零特征值的个数 $(n_+,n_-,n_0)$。

先取两两不同的实支撑 $r_1,\ldots,r_d$ 与正权 $\omega_\ell$，要求加权支撑在 $r\mapsto-r$ 下不变；允许一个零支撑。设 $R=\max_\ell|r_\ell|$，取两两不同的固定高度 $x_1,\ldots,x_n>R$，并置

$$
\begin{aligned}
g(x)&=\sum_{\ell=1}^d\frac{\omega_\ell}{x-r_\ell},\\
L_{ik}&=\sum_{\ell=1}^d
\frac{\omega_\ell}{(x_i-r_\ell)(x_k+r_\ell)}
=\frac{g(x_i)+g(x_k)}{x_i+x_k}.
\end{aligned}
$$

最后的等式由通分及反射配对得到；反射对称也使 $L$ 为实对称矩阵。令 $V(x)=\prod_{i<k}(x_k-x_i)$，$V(r_S)$ 表示子集 $S$ 按原序排列的 Vandermonde 乘积。两个 Cauchy 矩阵 $A_{i\ell}=1/(x_i-r_\ell)$、$B_{i\ell}=1/(x_i+r_\ell)$ 给出 $L=A\operatorname{diag}(\omega)B^T$，从而

$$
\det L=(-1)^{n(n-1)/2}V(x)^2
\sum_{\substack{S\subset\{1,\ldots,d\}\\|S|=n}}
\frac{V(r_S)^2\prod_{\ell\in S}\omega_\ell}
{\prod_{i=1}^n\prod_{\ell\in S}(x_i^2-r_\ell^2)}.
$$

为核对符号，两个方形子式分别为

$$
\det A_S=\frac{(-1)^{n(n-1)/2}V(x)V(r_S)}
{\prod_{i,\ell\in S}(x_i-r_\ell)},\qquad
\det B_S=\frac{V(x)V(r_S)}
{\prod_{i,\ell\in S}(x_i+r_\ell)},
$$

其中简写的乘积均让 $i$ 遍历全部 $n$ 个高度。普通加号 Cauchy 公式可直接证明：乘去所有分母后，行列式在两组变量中分别交错，总次数为 $n(n-1)$，故是两个 Vandermonde 乘积的常数倍；在极点 $x_n=-r_n$ 取留数，交叉因子消去，把常数归纳到 $n=1$ 的一。把第二组变量换成 $-r$ 就得减号公式。再按行列式的多线性展开 $A\operatorname{diag}(\omega)B^T$：重复选列的项为零，其余项按所选子集归并，正好给出上面的 Cauchy–Binet 和式。

当 $n\le d$ 时，每个和项都严格为正。因此每个 $k$ 阶首要主子式 $\Delta_k$ 满足

$$
\operatorname{sgn}\Delta_k=(-1)^{k(k-1)/2},
\qquad 1\le k\le n\le d,\qquad \Delta_0=1.
$$

非零首要主子式允许对称消元，给出 $L=TDT^T$，其中 $T$ 为单位下三角可逆矩阵，$D_{kk}=\Delta_k/\Delta_{k-1}$。具体地，每步用首个非零枢轴同步消去行列，再对 Schur 补递归；枢轴乘积就是相应首要主子式。故枢轴符号依次为 $+,-,+,-,\ldots$，可逆合同保持惯性，得到

$$
\operatorname{inertia}(L)=
\begin{cases}
(\lceil n/2\rceil,\lfloor n/2\rfloor,0),&n\le d,\\
(\lceil d/2\rceil,\lfloor d/2\rfloor,n-d),&n>d.
\end{cases}
$$

第二行还用了上述矩阵分解给出的秩上界 $d$，以及任意 $d$ 节点主块的非奇异性；该主块的正、负子空间已经耗尽全矩阵的非零秩。高度的排列不影响结论。反射配对且反射两点等权是对称性与惯性结论的前提，不能删去。

对热碰撞，取 $P_m$ 的全部 $m$ 个实根（包括负根及可能的零根），令 $d=m$、$\omega_\ell=1$。上面已经证明这些根两两不同且模小于 $2m$，所以可用有理高度 $x_i=2m+i$，$1\le i\le n$。此时

$$
L_{ik}=\frac{P_m'(x_i)/P_m(x_i)+P_m'(x_k)/P_m(x_k)}{x_i+x_k}
$$

的每个条目都是有理数，无须近似 Hermite 根。前面的解析展开在任意固定有限节点组上同样成立：只需在各个 $ix_i$ 周围选择避根邻域。因此，对 $z_i(\tau)=a-2b\tau+ix_i\sqrt\tau$，有

$$
\tau[K_{-\tau}(z_i(\tau),z_k(\tau))]_{i,k=1}^n
=L+O(\tau).
$$

若 $n\le m$，模型没有零特征值，Hermitian 矩阵特征值的连续性把整个惯性传给所有充分小的 $\tau>0$，而不仅是一个负方向。令 $q=\lfloor m/2\rfloor\ge1$，则 $2q$ 个探针已恢复全部 $q$ 个模型负方向；任何更小的这类固定节点组都至多有 $q-1$ 个。因此偶数重数需要 $m$ 个，奇数重数只需 $m-1$ 个。这个最小性只针对根带上方、虚轴上互异固定模型高度的采样及其小时间极限，不涉及任意复探针、合流射流或根带内节点。并且，只要 $m\ge n$，同一 $n$ 阶惯性都相同；它既不给出未知重数的上界，也不区分 $m=2q$ 与 $m=2q+1$。完整负方向计数仍依赖独立取得的重数信息。

有理消元也给出显式负子空间：若 $U$ 的列是偶数位置的标准基向量，则 $V=T^{-T}U$ 满足 $V^TLV=\operatorname{diag}(D_{22},D_{44},\ldots)\prec0$。为控制实际矩阵的整个惯性，任取正数 $M\ge\max_{i,k}|L_{ik}|$，置

$$
B=nM,\qquad \delta_0=\frac{|\det L|}{B^{n-1}}>0
\qquad(n\le m).
$$

行和界使每个特征值的模至多为 $B$，而其绝对值乘积为 $|\det L|$，故每个特征值的模至少为 $\delta_0$。在有理高度可取有理 $M,\delta_0$。若已取得某个区间 $0<\tau<\tau_1$ 上的最大条目误差界 $E\tau$，以及原矩阵的 Hermitian 噪声 $N_\tau$，则充分条件为

$$
n\tau\bigl(E+\|N_\tau\|_{\max}\bigr)<\delta_0.
$$

左侧界住缩放后总扰动的算子范数，故从 $L$ 到扰动矩阵的直线路径不经过零特征值。$E$ 与 $\tau_1$ 必须另行提供；存在 $O(\tau)$ 展开及有理模型间隙，并不产生实际未知重零点的一致有效检测时间。

**为什么不能把模型零模的符号也传过去。** 当 $n>m$ 时，连续性只保留至少 $\lceil m/2\rceil$ 个正方向与 $\lfloor m/2\rfloor$ 个负方向。其余方向可由解析背景决定。看实多项式热族

$$
F_c(t,z)=z^2-2t+c(z^4-12tz^2+12t^2),\qquad c\ne0.
$$

直接求导给出 $F_t=-F_{zz}$；无论 $c$ 取何符号，$(t,z)=(0,0)$ 都是恰好二重零点，且 $b=0$。缩放后为 $Q_2(u)+c\tau Q_4(u)$。令 $v=c\tau$、$R_v(y)=P_2(y)-vP_4(y)$，在 $x=(4,5,6)$ 处置

$$
A(v)_{ik}=\frac{R_v'(x_i)/R_v(x_i)+R_v'(x_k)/R_v(x_k)}{x_i+x_k}.
$$

这是实际缩放后的三阶矩阵，因为 $Q_2(iy)+vQ_4(iy)=-R_v(y)$。有 $P_2=y^2-2$、$P_4=y^4-12y^2+12$。代入这些有理函数可核对

$$
\begin{aligned}
w&=(7,-23,17)^T,& A(0)w&=0,& \sum_iw_i&=1,\\
w^TA'(0)w&=-2,&
\left.\frac{d}{dv}\det A(v)\right|_{v=0}
&=\frac4{49\cdot529\cdot289}>0.
\end{aligned}
$$

例如计算导数只需 $\left.\partial_v(R_v'/R_v)\right|_0=-(P_4/P_2)'=-2y-16y/(y^2-2)^2$。在可逆基 $(e_1,e_2,w)$ 中，前二阶块在零附近保持一个正方向和一个负方向；与 $w$ 的交叉项为 $O(v)$，末个对角项为 $-2v+O(v^2)$。因此末个 Schur 补也是 $-2v+O(v^2)$。对所有充分小的 $\tau>0$，

$$
\operatorname{inertia}(A(c\tau))=
\begin{cases}(1,2,0),&c>0,\\(2,1,0),&c<0.\end{cases}
$$

两者有同一局部二重碰撞，却给额外方向相反的符号。$c>0$ 的初始多项式已有远处非实根；这里反驳的只是仅凭局部热假设就给超额节点组指定完整惯性的说法，并未声称在额外的全局实除子条件下也有此反例。

这些探针的高度正比于 $\sqrt\tau$，最终离开每个固定正高度区域，故与上面的固定高半平面反例相容。这是局部热变形与原轴 Pick 核的结构联系，不补足紧凑 RH 证明的算术上界、张成或行列式输入；它既不证明实际 $\Xi$ 存在重零点，也不排除这种可能。经典 RH 与狄利克雷 GRH 保持既有证明身份；实际零点单重性及一般 Hecke、Dedekind、Artin GRH 的开放范围不由本桥接解决。

下面回到原来的全实零点类，讨论如何精确保留有限读数。

**怎样保留同一矩阵。** 设 $F_\epsilon$ 与 $F$ 在非零值点 $s$ 的导数直到 $p+1$ 阶相同，记 $D=F_\epsilon-F$。在两者非零的邻域有

$$
h_{F_\epsilon}-h_F=-\frac{D'F-DF'}{F_\epsilon F}.
$$

$D$ 的消失阶至少为 $p+2$，所以右侧的消失阶至少为 $p+1$，两者的 $h$ 射流直到 $p$ 阶相同。在有限上半平面节点保留 $F,F'$ 就精确保留整个普通 Pick 矩阵。保留更多导数便保留所需的有限合流矩阵；分母 $z-\bar w$ 在上半平面从不为零，包括 $z=w$。所需的有限阶数可以事先全部纳入 $W$，不把整函数值相等误当作对数导数也相等。

任取 $a>0$，置 $E_a(z)=F(z+ia)$ 和 $E_a^\#(z)=\overline{E_a(\bar z)}=F(z-ia)$。对 $z=x+iy$、$y>0$ 及每个实零点 $\lambda$，

$$
|z+ia-\lambda|^2-|z-ia-\lambda|^2=4ay>0.
$$

分子 $F(z+ia)$ 非零。若分母 $F(z-ia)=0$，严格不等式立即成立；否则绝对值配对乘积之比的每个根因子都大于一。保留任一因子就给出严格大于一的固定下界，乘积收敛使比值趋于有限非零值。因此

$$
|E_a(z)|>|E_a^\#(z)|\qquad(\operatorname{Im}z>0).
$$

这对每个 $F_n$ 也成立，无论插入的 $M$ 多大。有限个移位函数读数也可作为额外采样点纳入 $W$。严格 Hermite–Biehler 不等式与有限正定核都不单独要求未移位函数的零点单重。

## 固定高度的峰值射流怎样看见有号极点 {#sec-appm-fixed-height-pole-certificate}

正权重的重复零点可以保持全部 Pick 矩阵为正；商函数中未消去的极点却给对数导数核贡献负权重。两种问题不能混淆。下面的完整手工推导说明：即使正背景有无穷支撑，所有普通采样点也可留在同一条预先指定的高水平线上，恢复每个负支撑所给的负方向。代价是导数阶数、采样间距与精度；以下不增加 Lean 验证声称。

固定 $Y>0$、互异实数 $p_1,\ldots,p_\kappa$、$\kappa\ge1$ 与负原子的权重 $m_j>0$。正支撑 $\mathcal L\subset\mathbb R\setminus\{p_j\}$ 有限或可数，权重 $w_\lambda>0$，允许为空。在 $\operatorname{Im}z>0$ 考虑

$$
\begin{aligned}
h(z)&=az+b+\sum_{\lambda\in\mathcal L}w_\lambda
 \left(\frac1{\lambda-z}-\frac\lambda{1+\lambda^2}\right)
 -\sum_{j=1}^\kappa m_j
 \left(\frac1{p_j-z}-\frac{p_j}{1+p_j^2}\right),\\
a&\ge0,\qquad b\in\mathbb R,\qquad
\sum_{\lambda\in\mathcal L}\frac{w_\lambda}{1+\lambda^2}<\infty.
\end{aligned}
$$

在上半平面的每个紧集上，归一化后的各项及其任一固定阶导数都由常数乘 $w_\lambda/(1+\lambda^2)$ 控制。因此级数正规收敛，可以逐项作以下差商与求导。始终使用原实轴分母：

$$
\begin{aligned}
K(z,w)&=\frac{h(z)-\overline{h(w)}}{z-\bar w}\\
&=a+\sum_{\lambda\in\mathcal L}
 \frac{w_\lambda}{(z-\lambda)(\bar w-\lambda)}
 -\sum_{j=1}^\kappa\frac{m_j}{(z-p_j)(\bar w-p_j)}.
\end{aligned}
$$

须已取得每个负支撑的正分离量 $\delta_j$ 与完整正质量的上界 $B_j\ge0$，满足

$$
|\lambda-p_j|\ge\delta_j>0,\qquad
\sum_{\lambda\in\mathcal L}
 \frac{w_\lambda Y^2}{(\lambda-p_j)^2+Y^2}\le B_j.
$$

可和性只保证完整和存在；未知常数或有限部分和不能充当已知上界。置

$$
\begin{aligned}
q_j&=\frac{Y^2}{Y^2+\delta_j^2},&m_*&=\min_jm_j,\\
r&=\max_{j\ne l}\frac{Y}{\sqrt{Y^2+(p_j-p_l)^2}},&
e_N&=(\kappa-1)r^N,\\
T_N&=\sum_jB_jq_j^{N-1},&
\gamma_N&=m_*(1-e_N)^2-T_N.
\end{aligned}
$$

$\kappa=1$ 时约定 $r=e_N=0$。因 $q_j,r<1$，可取整数 $N\ge2$，使 $e_N<1$ 且 $\gamma_N>0$。这是由已取得输入计算的充分阶数条件，不声称最小。令 $\zeta_j=p_j+iY$，对实支撑定义峰值函数

$$
f_j(\lambda)=\left(\frac{iY}{\zeta_j-\lambda}\right)^N.
$$

记其有号 Gram 矩阵为 $A_N$。正部分 $P_N$ 半正定，且完整尾部满足

$$
\sum_{\lambda\in\mathcal L}w_\lambda|f_j(\lambda)|^2
\le B_jq_j^{N-1},\qquad
\|P_N\|_2\le\operatorname{Tr}P_N\le T_N.
$$

负部分为 $V_N\operatorname{diag}(m_j)V_N^*$，其中 $V_N(j,l)=f_j(p_l)$。其对角为一，非对角模至多 $r^N$。$V_N-I$ 的绝对行和与列和均至多 $e_N$，故其算子范数至多 $e_N$，$V_N$ 的最小奇异值至少 $1-e_N$。于是

$$
A_N=P_N-V_N\operatorname{diag}(m_j)V_N^*
\preceq-\gamma_N I_\kappa.
$$

这个矩阵恰是合流观测

$$
A_N(j,l)=\frac{Y^{2N}}{((N-1)!)^2}
\partial_z^{N-1}\partial_{\bar w}^{N-1}K(\zeta_j,\zeta_l).
$$

因 $N\ge2$，常数核 $a$ 被消去；合流矩阵本身还不是 $\kappa$ 个普通点值的矩阵。

### 同一水平线上的互异普通点

取非零实步长 $s$，置 $k=N-1$，每个中心用 $N$ 点：

$$
\begin{aligned}
z_{j,l}&=p_j+ls+iY,\quad 0\le l\le k,&
C_{j,l}&=\frac{(iY)^N(-1)^l\binom{k}{l}}{k!s^k},\\
f_{j,s}(\lambda)&=\sum_{l=0}^k\frac{C_{j,l}}{z_{j,l}-\lambda}
=\frac{(iY)^N}{\prod_{l=0}^k(\zeta_j+ls-\lambda)}.
\end{aligned}
$$

最后的恒等式可在乘去全部分母后验证：在 $\lambda=\zeta_j+ls$，剩余分母乘积为 $(-1)^ll!(k-l)!s^k$，两侧分子相等。分子次数至多 $k$，而验证点有 $k+1$ 个，故恒等。又有 $\sum_lC_{j,l}=0$，所以常数核在有限差分中已精确消失。

将系数放入互不重叠的行块，得到 $\kappa\times\kappa N$ 矩阵 $C$。普通采样矩阵 $K_s$ 的压缩 $A_{N,s}=CK_sC^*$ 恰为 $f_{j,s}$ 的有号 Gram 矩阵。为控制误差，置

$$
\begin{aligned}
g_j(\lambda)&=\frac{Y}{|\zeta_j-\lambda|},&
D_j&=B_j+\sum_l\frac{m_lY^2}{(p_l-p_j)^2+Y^2},\\
D&=\sum_jD_j,&\eta&=\frac{N(N-1)|s|}{2Y}.
\end{aligned}
$$

所有平移分母的模至少为 $Y$，故 $|f_{j,s}|,|f_j|\le g_j$。逐项相减其余 $N-1$ 个倒数因子，利用

$$
\left|\frac1{d+ls}-\frac1d\right|
\le\frac{l|s|}{Y|d|},\quad d=\zeta_j-\lambda,
\qquad |f_{j,s}-f_j|\le\eta g_j,
$$

得到每个 Gram 乘积的差至多 $2\eta g_jg_l$。对正负支撑的总变差测度使用 Cauchy–Schwarz，不遗漏任何正尾部，便有

$$
\begin{aligned}
|v^*(A_{N,s}-A_N)v|
&\le2\eta\left(\sum_j|v_j|\sqrt{D_j}\right)^2
\le2\eta D\|v\|_2^2,\\
\|A_{N,s}-A_N\|_2&\le\frac{N(N-1)|s|D}{Y}=:E_s.
\end{aligned}
$$

同一可和控制也允许上述无穷 Gram 和的重排。取 $E_s<\gamma_N$；若 $\kappa>1$，还取 $|s|<\min_{j\ne l}|p_j-p_l|/(2N)$，使不同点块互不相交。块内由 $s\ne0$ 保证互异。所有 $\kappa N$ 点的虚部都**恰为 $Y$**，且

$$
CK_sC^*\preceq-\Gamma I_\kappa,\qquad
\Gamma=\gamma_N-E_s>0.
$$

因此 $C^*$ 为单射，其像是 $K_s$ 的 $\kappa$ 维负子空间。另一方面，每个普通矩阵均为半正定形式减去秩至多 $\kappa$ 的形式，负方向至多 $\kappa$ 个。故此无噪声矩阵恰有 $\kappa$ 个负特征值，单条固定水平线上的最大负指数也等于 $\kappa$。这是充分的 $\kappa N$ 点方案，不是最少点数结论；在亚纯典范商中，$m_j$ 是正整数极点深度；它改变权重，不增加独立支撑列。

### 精度代价、严格端点与规范边界

若普通矩阵的 Hermitian 误差逐项至多 $\epsilon$，每行系数的绝对和为

$$
L_{N,s}=\sum_l|C_{j,l}|
=\frac{Y^N2^{N-1}}{(N-1)!|s|^{N-1}}.
$$

压缩误差的每项至多 $\epsilon L_{N,s}^2$，算子范数至多 $\kappa\epsilon L_{N,s}^2$。因此

$$
\kappa\epsilon L_{N,s}^2<\Gamma
$$

保留至少 $\kappa$ 个负方向。任意噪声可在其余模式上产生额外负号，所以带噪矩阵不承诺负指数恰为 $\kappa$。缩小 $|s|$ 改善差分误差却放大采集噪声；固定高度下的定性恢复不等于统一稳定的有限测量算法。极点中心、分离量、完整质量界与负权重均是输入，不是此论证从未知响应中自动取得的数据。

一个完整无穷尾部的例子是 $p=0,m=Y=1$，正原子在 $\lambda_n=10n$，权重均为一。由 $n^{-2}\le[n(n-1)]^{-1}$（$n\ge2$）及望远镜求和，$\sum_{n\ge1}n^{-2}\le2$，故可取 $B=1/50$、$\delta=10$、$q=1/101$；$N=2$ 已给出 $\gamma_N=1-1/5050>0$。

阶数不能脱离正质量。只取一个负原子 $-m$ 位于 $p$、一个正原子 $M$ 位于 $p+d$（$d\ne0$），并令 $a=0$。此时

$$
q=\frac{Y^2}{d^2+Y^2},\qquad
J_N=-m+Mq^N.
$$

在 $M=mq^{-N}$ 时能量恰为零，严格裕量不可改为非严格条件。任给截止阶 $N_0$，取 $M\ge mq^{-N_0}$ 就让截至该阶的所有对角峰值能量非负，尽管负原子仍在。这只否定此峰值检验的不依赖质量的阶数界，不声称完整混合射流矩阵或所有小规模普通矩阵均为正。

零自由因子也受约束。$F(z)=e^{z^2}$ 无极点，但 $h=-F'/F=-2z$ 给出 $K=-2$，每条水平线上都有一个负方向；它不满足 $a\ge0$。实线性指数因子只改变可相消的实常数 $b$，二次指数则会改变 $a$。故不能把任意规范所生的负号都归给极点。

**无限极点集可以呈指数级微弱响应。** 上述证书不能去掉有限 $\kappa$ 假设及已取得的间隔、质量界。一个完整的手工反例是

$$
F_\omega(z)=\frac{\cos(\omega z)-1/2}{\cos(\omega z)+1/2},\qquad
h_\omega=-\frac{F_\omega'}{F_\omega},\qquad \omega>0.
$$

令 $\delta=\pi/(3\omega)$，其零点为 $\delta(6n\pm1)$，极点为 $\delta(6n\pm2)$，$n\in\mathbb Z$。它们均为实数、单重且互不重合：非实点处的余弦若为实数，其模必大于一；这些实根处的正弦则不为零。将标准增长阶为一的整函数的 Hadamard 因子按相反根配对，指数项抵消；偶性去掉剩余的一次指数。$F_\omega(0)=1/3$ 固定常数。因此这是没有非常数无零规范因子的典范商。其完整核在零点处带正单位质量，在极点处带负单位质量，并保留原实轴分母。倒数平方可和性保证配对对数导数与核差分合法。

对 $q=e^{i\omega z}$，直接求导得到

$$
\begin{aligned}
h_\omega(z)&=\frac{2i\omega q(1-q^2)}{1+q^2+q^4},\\
\sup_{\operatorname{Im}z\ge Y}|h_\omega(z)|&\le\frac{40}{11}\omega e^{-\omega Y},\\
\sup_{\operatorname{Im}z,\operatorname{Im}w\ge Y}|K_\omega(z,w)|&\le\frac{40}{11}\frac{\omega}{Y}e^{-\omega Y}.
\end{aligned}
$$

这里 $Y>0$ 且 $\omega Y\ge\log2$。事实上，$|q|\le1/2$ 给出 $|1+q^2+q^4|\ge11/16$ 与 $|1-q^2|\le5/4$；核界再用 $|z-\bar w|\ge2Y$。这些界覆盖该直线上方的所有实中心与所有点对，包含整个无限除子。

然而，对任意互异整数 $n_j$，令 $x_j=(2n_j+1)\pi/\omega$、$z_j=x_j+iY$。写 $r=e^{-\omega Y}$，则

$$
\begin{aligned}
b&=\frac{2\omega r(1-r^2)}{1+r^2+r^4}>0,\\
h_\omega(z_j)&=-ib,\qquad K_\omega(z_j,z_k)=-bP_{jk},\\
P_{jk}&=\frac{2i}{x_j-x_k+2iY}.
\end{aligned}
$$

矩阵 $P$ 严格正定：$P_{jk}=2\int_0^\infty e^{itz_j}\overline{e^{itz_k}}\,dt$，零 Gram 范数会迫使一个有限指数多项式恒为零。在 $t=0$ 处从零阶到点数减一阶的导数给出互异 $x_j$ 上可逆的 Vandermonde 系统。因此，同一条直线上存在任意大的严格负定点组。相反，格点 $x_j=2n_j\pi/\omega$ 给出 $h_\omega(z_j)=+ib$ 与 $K_\omega=+bP$：整个正相位格点集的每个有限点组均通过。平移半个周期即可反转惯性。这个格点集的 Blaschke 和收敛，并非唯一性结果使用的非 Blaschke 采样集。

对每个固定 $Y>0$ 及 $h,K$ 各自任意给定的正绝对误差容限，取充分大的 $\omega$，同一个中点记录 $(h_\omega/2,K_\omega/2)$ 就能同时符合这个无限指标模型与零响应模型。该记录在整个允许半平面上仍满足精确差商恒等式。因此，在这个不受上述限制的类别中，确定性有界噪声未必允许一致检测指标。反例随容限选择；每个固定成员都能在充分精度下区分。当 $\omega$ 增大时，间隔 $\delta$ 缩小，加权除子质量也没有统一界。它既不反驳带有已取得输入的有限 $\kappa$ 证书，也不反驳允许采样点逼近实除子的恢复，更不涉及独立随机噪声与平均化。


用于实际自对偶完备商之前，必须另证上述有号典范恒等式、实归一化、完整因子与实支撑条件，包括所需的伽马及平凡因子；正诱导通道或狄利克雷 GRH 不提供这些输入。本段没有证明实际 Artin 极点、Artin 全纯性、一般 Hecke／Dedekind／Artin GRH 或实际零点单重性，也不供应独立 RH 证明。回到正权重配对乘积，下面讨论的则是无穷精确读数何时确定全部重数。

## 无穷精确读数何时确定全部重数 {#sec-appm-infinite-pick-uniqueness}

有限采样的障碍不意味着无穷采样也失效。继续使用上述配对乘积类，令 $a_j=u_j^{-1/2}$，并把两个待比较函数归一化为 $F(0)=G(0)=1$。记

$$
\begin{aligned}
h_F(iy)&=iS_F(y),&
S_F(y)&=\sum_j\frac{2m_jy}{a_j^2+y^2}>0,\\
d_F(y)&=K_F(iy,iy)=\frac{S_F(y)}y
=\sum_j\frac{2m_j}{a_j^2+y^2},& y&>0.
\end{aligned}
$$

因此，一个对角读数就确定该点的完整复值 $h_F(iy)=iyd_F(y)$。这里用了实偶配对结构；一般 Pick 函数的对角读数并不确定其实部。

设 $y_n>0$ 两两不同，且

$$
\sum_{n\ge1}\frac{y_n}{1+y_n^2}=\infty.
$$

若每个 $n$ 都有 $d_F(y_n)=d_G(y_n)$，则 $F=G$，包括全部零点的重数。以下给出完整手工证明，不增加 Lean 验证声称。

上半平面内 $h_F$ 的每个配对项均有正虚部，故 $\operatorname{Im}h_F>0$。Cayley 变换

$$
B_F(z)=\frac{h_F(z)-i}{h_F(z)+i},\qquad
|h_F+i|^2-|h_F-i|^2=4\operatorname{Im}h_F>0
$$

全纯且 $|B_F|<1$。于是 $D=B_F-B_G$ 全纯、$|D|\le2$，并在全部 $iy_n$ 处为零。

先说明所需的有限除法估计。若单位圆盘上的全纯函数 $f$ 满足 $|f|\le C$ 且 $f(b)=0$，则除以 $b_b(w)=(w-b)/(1-\bar b w)$ 后奇点可去。在 $|w|=r>|b|$ 上，商的模至多为 $C/\min_{|w|=r}|b_b(w)|$；最大值原理把界带入圆内。令 $r\uparrow1$，分母一致趋于一，故商仍以 $C$ 为界。逐次除去不同零点，再由圆盘映回上半平面，得到每个有限 $N$ 的界

$$
|D(z)|\le2\prod_{n=1}^N
\left|\frac{z-iy_n}{z+iy_n}\right|,
\qquad \operatorname{Im}z>0.
$$

固定 $z=x+iv$，$v>0$。若它不是采样点，令各因子的模为 $r_n\in(0,1)$，则

$$
1-r_n^2=\frac{4vy_n}{|z+iy_n|^2},\qquad
\log r_n\le-\frac{1-r_n^2}{2},\qquad
|z+iy|^2\le2\max\{1,|z|^2\}(1+y^2).
$$

所设发散条件使 $\sum_n(1-r_n^2)=\infty$，故有限乘积趋于零，给出 $D(z)=0$；采样点处本已为零。Cayley 变换可逆，故 $h_F=h_G$。上半平面中两函数无零点，因而 $(F/G)'=0$；沿 $z=iy\to0$，归一化使常数商为一。整函数恒等定理给出全平面上的 $F=G$。不归一化时只能恢复常数倍关系及相同的零点除子。

整数高度 $y_n=n$ 满足发散条件，因为 $n/(1+n^2)\ge1/(2n)$，尽管这些采样点在上半平面内没有聚点。若仅前 $N$ 个整数高度的读数相同，则在 $z=i/2$ 处有明确的有限界

$$
|B_F(i/2)-B_G(i/2)|
\le2\prod_{n=1}^N\frac{2n-1}{2n+1}
=\frac{2}{2N+1}.
$$

这是变换后内部读数的逼近界，不是有限采样确定全函数或认证全局单重。发散条件是充分条件；例如 $y_n=2^n$ 不满足它，并不能据此断言在当前正整数权配对乘积类中不唯一。

## 固定绝对误差为何仍容许重零点 {#sec-appm-infinite-pick-noise}

无穷精确数据的唯一性与带误差数据的稳定判定是两个问题。取同类中全部零点单重且 $G(0)=1$ 的函数，固定整数 $M\ge2$，并取不在其正零点支撑中的 $T>0$。令

$$
G_T(z)=G(z)(1-z^2/T^2)^M.
$$

它在 $\pm T$ 的重数恰为 $M$，其余零点仍单重；归一化、实偶性、逆平方可和性和无穷支撑均保持。当 $T>R$ 时，保护圆盘内的零点除子完全不变；沿避开原支撑的 $T\to\infty$，有 $G_T\to G$ 局部一致。有限多项式因子也保持既有的有限正阶；正零点计数满足

$$
N_{G_T}(X)-N_G(X)=M\mathbf1_{\{X\ge T\}}.
$$

所以既有的光滑计数首项及 $O(1)$ 或更大误差类仍保留，但精确全高度计数不保留。上文证明的有限 Pick 矩阵严格正定和移位 Hermite–Biehler 不等式对二者均成立。

然而，对每个 $y>0$ 精确有

$$
d_{G_T}(y)-d_G(y)=\frac{2M}{T^2+y^2},\qquad
\sup_{y>0}|d_{G_T}(y)-d_G(y)|=\frac{2M}{T^2}.
$$

上确界在 $y\downarrow0$ 时逼近。给定任何固定绝对容差 $\varepsilon>0$，取 $2M/T^2<\varepsilon$，则同一份全高度报告 $r(y)=d_G(y)$ 在误差模型 $|r(y)-d(y)|\le\varepsilon$ 下，同时兼容单重的 $G$ 和非单重的 $G_T$。因此，对整个比较类可靠的方法，不能仅凭这份报告和容差认证全局单重，即使报告覆盖所有正高度。两份精确曲线在每个高度都不同，所以这与精确唯一性不矛盾。此插入本身没有排除随高度衰减的容差；下面通过等计数替换处理固定多项式衰减误差。

## 固定参考函数下的多项式衰减误差 {#sec-appm-infinite-pick-weighted-noise}

远处插入零点留下 $y^{-2}$ 尾项，因而上例的 $(1+y^2)$ 加权误差上确界至少为 $2M$。为了控制每个固定多项式权重，采用等计数替换：用同样多的重零点替换简单零点，并保留越来越多的有限块矩。以下仍为**手工推导，未另经 Lean 核验**。我们构造一个固定的归一化简单零点乘积 $F$ 和同类的不简单乘积 $F_n$，使每个固定实数 $q\ge0$ 都满足

$$
\sup_{y>0}(1+y^2)^q|d_{F_n}(y)-d_F(y)|\longrightarrow0.
$$

同时 $F_n\to F$ 局部一致，每个固定紧盘的零点及重数最终精确相同。这不是对每个预先指定的简单零点函数的断言，也不额外声称精确保留任意有限点值或导数采样。

**等计数的有限块。** 复用经典第一类切比雪夫多项式 $T_N(\cos\theta)=\cos(N\theta)$，取 $N\ge2$、$A>h>0$，置

$$
K=2^{1-N}h^N,\qquad
P(x)=K T_N((x-A)/h),\qquad Q(x)=P(x)+K.
$$

两者均为 $N$ 次首一多项式，按重数列出的根为

$$
\begin{aligned}
a_j&=A+h\cos\frac{(2j+1)\pi}{2N},\\
b_j&=A+h\cos\frac{(2j+1)\pi}{N},\qquad 0\le j<N.
\end{aligned}
$$

$a_j$ 两两不同。$N$ 为偶数时，$Q$ 有 $N/2$ 个不同二重根；$N$ 为奇数时，有 $(N-1)/2$ 个不同二重根和简单端点 $A-h$。内点处余弦极值的二阶消失与端点处 $T_N'$ 非零给出这些重数；它们耗尽总次数。全部根都在正区间 $[A-h,A+h]$ 内。$P,Q$ 除常数项外系数相同，牛顿恒等式遂给出

$$
\sum_{j=0}^{N-1}b_j^k=\sum_{j=0}^{N-1}a_j^k\quad(0\le k<N),
\qquad
\sum_{j=0}^{N-1}(b_j^N-a_j^N)=-NK.
$$

这里是**有限块的平方纵标矩**，不是整个无穷谱的收敛幂矩；$k=0$ 表示相同的总计数。若再保留第 $N$ 个幂矩，牛顿恒等式就会确定全部系数，不能得到不同的首一多项式。

**全高度界及其临界权重。** 令 $s=y^2$、$b=A-h$。两个归一化配对块 $p(z)=P(z^2)/P(0)$、$q_*(z)=Q(z^2)/Q(0)$ 的对角读数之差恰为

$$
\Delta(y)=d_{q_*}(y)-d_p(y)
=\frac{2KP'(-s)}{P(-s)Q(-s)}.
$$

归一化常数在对数导数中消去。由根均不小于 $b$，

$$
\left|\frac{P'(-s)}{P(-s)}\right|\le\frac{N}{s+b},\qquad
|Q(-s)|\ge(s+b)^N,\qquad
|\Delta(y)|\le\frac{2NK}{(y^2+b)^{N+1}}.
$$

当 $b\ge1$、$0\le q\le N+1$ 时，用 $(1+s)^q\le(b+s)^q$ 得

$$
\sup_{y>0}(1+y^2)^q|\Delta(y)|\le2NK b^{q-N-1}.
$$

有限预解式在无穷远展开，首个不同的矩还给出

$$
\lim_{y\to\infty}y^{2N+2}\Delta(y)=(-1)^{N+1}2NK\ne0.
$$

因此在 $q=N+1$ 时，加权上确界**恰为** $2NK$，平移固定块不能使它变小；$q>N+1$ 时上确界无穷。最小例子 $P(x)=(x-A)^2-r^2$、$Q(x)=(x-A)^2$（$A>r>0$）给出

$$
\Delta(y)=-\frac{4r^2}{(A+y^2)((A+y^2)^2-r^2)},
$$

其临界权重为 $q=3$，极限绝对值为 $4r^2$。

**先固定参考函数，再改变一块。** 从本比较类任意归一化的简单零点乘积 $H$ 出发。其正平方纵标构成局部有限集，否则逆平方可和性会失败。令 $N_n=n+2$，选有理数

$$
(e^{2^n}+1)^2<A_n<(e^{2^n}+2)^2,\qquad n\ge1,
$$

避开该集，再选有理数 $0<h_n\le1$，使闭区间 $I_n=[A_n-h_n,A_n+h_n]$ 不含旧支撑。这些区间因高度分离而互不相交；只需局部有限性，无须旧谱间距的统一下界。以这些参数定义 $P_n,Q_n,p_n,q_{*,n}$，并一次性定义

$$
\begin{aligned}
F(z)&=H(z)\prod_{j\ge1}p_j(z),\\
F_n(z)&=H(z)q_{*,n}(z)\prod_{j\ge1,\ j\ne n}p_j(z).
\end{aligned}
$$

新增的逆平方和至多为 $\sum_nN_n/(A_n-h_n)<\infty$，所以这直接定义了整函数及其完整除子，无须假定某个商全纯。$F$ 的零点全简单；$F_n$ 仅在第 $n$ 块出现上述精确二重根。替换块之外的全部零点与重数保持不变。改变的块趋向无穷，故每个固定紧盘的除子最终相同。盘上 $p_n,q_{*,n}\to1$，因为各块因子误差和至多为常数乘 $N_n/(A_n-h_n)\to0$；当 $n$ 足够大时 $p_n$ 在盘上无零点，故该盘上的 $F_n=Fq_{*,n}/p_n\to F$ 一致。

公共的对数导数项全部消去，$d_{F_n}-d_F$ 就是第 $n$ 块的 $\Delta$。固定 $q\ge0$，最终 $N_n\ge q$ 且 $b_n=A_n-h_n\ge1$。由 $h_n\le1$ 和 $2N_nK_n\le2$，上界至多为 $2/b_n\to0$。同一个 $n$ 也能控制任意预先给定的有限权重组。**量词是每个固定 $q$ 最终成立**；单个差值在 $q>N_n+1$ 时仍有无穷加权范数。

移除与插入的块各有 $N_n$ 个正零点，按重数计数。计数函数在改变的带下方和上方精确相同，带内相差至多 $N_n$；有限块的前 $N_n-1$ 个平方纵标幂矩也精确相同。新增块的全计数为 $O((1+\log\log T)^2)$。对每个 $\epsilon>0$，新增纵标的负 $\epsilon$ 次幂和可和；用 $\log(1+x^2)\le C_\epsilon x^\epsilon$（$0<\epsilon\le2$）可知新增乘积的阶为零。配对乘积在半径 $r$ 上的最大模于 $ir$ 取得，故相乘时对数最大模相加，$H$ 的任何有限正阶均保持不变。

特别地，取[下节的显式简单零点函数 $F_*$](#sec-appm-finite-jets-arithmetic-boundary)为 $H$，所有函数均为一阶，且共享黎曼型计数首项，误差为 $O(\log T)$。无穷多个不同实支撑和正重数还保证前述每个有限 Pick 矩阵严格正定，以及移位 Hermite–Biehler 不等式。它们仍允许二重根。

给定固定 $q\ge0$ 和任意 $\varepsilon>0$，充分大的 $n$ 使同一份精确参考报告 $r(y)=d_F(y)$ 同时兼容简单的 $F$ 和不简单的 $F_n$，误差约定为

$$
|r(y)-d(y)|\le\varepsilon(1+y^2)^{-q}\qquad(y>0).
$$

因此，即使涵盖全连续高度，这个正容差约定也不能在整个比较类中认证全局单重性。精确报告仍区分两个除子；相对误差、超多项式衰减或额外的算术恒等式不在此结论内。

## 横向逼近实轴时的精度临界点 {#sec-appm-transverse-pick-precision}

以上读数固定在虚轴上。若把中心移到每个实数处，并允许高度任意接近零，重数就会留下不可任意缩小的整数信号。以下仍是**手工推导，未另经 Lean 验证**。沿用归一化的纯配对乘积

$$
F(z)=\prod_j(1-z^2/a_j^2)^{m_j},\qquad
a_j>0\text{ distinct},\quad m_j\in\mathbb N_{>0},\quad
\sum_j\frac{m_j}{a_j^2}<\infty,
$$

其中支撑无穷，不另乘无零点的指数因子。记 $m_F(x)$ 为 $x$ 处的重数，不是零点时取零。完整对角读数与扩展非负上确界为

$$
\begin{aligned}
k_F(x,y)&=K_F(x+iy,x+iy)
=\sum_j\sum_{\sigma\in\{-1,1\}}
\frac{m_j}{(x-\sigma a_j)^2+y^2},\\
E_p(F,G)&=\sup_{x\in\mathbb R,\ 0<y\le1}
y^p|k_F(x,y)-k_G(x,y)|\in[0,\infty].
\end{aligned}
$$

这不是截断谱和，且 $p$ 可为任意实数。结论分三种：不同除子在 $p<2$ 时给出 $E_p=\infty$，在 $p=2$ 时给出 $E_2\ge1$；在每个固定 $p>2$ 时，则存在同一个简单参考函数及不简单的逼近列，使 $E_p\to0$。因此临界点恰为二。

**边界极限读出整数重数。** 逆平方可和性先保证实支撑局部有限。固定 $x$，取 $R>2(|x|+1)$；在 $|\lambda|>R$、$0<y\le1$ 时，单个支撑项满足

$$
0\le\frac{m_F(\lambda)y^2}{(x-\lambda)^2+y^2}
\le\frac{4m_F(\lambda)y^2}{\lambda^2}.
$$

尾和因而趋零。剩余有限项中，$\lambda=x$ 的项恒为 $m_F(x)$，其他项均趋零，故

$$
\lim_{y\downarrow0}y^2k_F(x,y)=m_F(x).
$$

两个除子在某个 $x$ 不同，差极限便是非零整数，所以 $E_2\ge1$；再乘趋于无穷的 $y^{p-2}$ 就得到 $p<2$ 的结论。若同一份任意实值报告 $r(x,y)$ 同时满足两函数的误差约定

$$
y^2|r(x,y)-k_F(x,y)|\le\varepsilon
\qquad(x\in\mathbb R,\ 0<y\le1),
$$

则三角不等式给出 $E_2(F,G)\le2\varepsilon$。因此 $\varepsilon<1/2$ 唯一确定除子，并由纯乘积约定确定归一化函数。整数重数是单位间隙的来源；任意正实权重没有该间隙，无零点指数因子也不由除子确定。

**半单位端点精确可达。** 取 $a>0$、$0<\delta\le\min(a/2,1)$、$b=a+\delta$，并取避开 $a,b$ 的任意公共简单无穷乘积 $H$。令

$$
F(z)=H(z)(1-z^2/a^2)(1-z^2/b^2),\qquad
G(z)=H(z)(1-z^2/a^2)^2.
$$

前者简单，后者在 $\pm a$ 处精确二重。记 $f_y(t)=y^2/(t^2+y^2)$，公共背景消去后得到

$$
D(x,y)=y^2(k_G-k_F)(x,y)
=f_y(x-a)-f_y(x-b)+f_y(x+a)-f_y(x+b).
$$

$D$ 关于 $x$ 为偶函数，只需考虑 $x\ge0$。末两项之差非负，故 $D\ge-1$。若 $x\ge\delta/2$，则

$$
(x+a)^2-(x-b)^2=(a+b)(2x-\delta)\ge0,
$$

于是 $f_y(x+a)\le f_y(x-b)$，消去后 $D\le f_y(x-a)\le1$。若 $0\le x<\delta/2$，两个差均为正；用

$$
|f_y'(t)|=\frac{2y^2|t|}{(t^2+y^2)^2}
\le\frac1{2|t|}\qquad(t\ne0)
$$

在两段长度 $\delta$、距零至少 $a-\delta/2$ 的区间上积分，得到 $0\le D\le\delta/(a-\delta/2)\le2/3$。故所有 $x$、$y>0$ 均有 $|D|\le1$，而 $D(a,y)\to1$。因此 $E_2(F,G)=1$ 精确成立，中点报告 $r=(k_F+k_G)/2$ 在 $\varepsilon=1/2$ 时兼容相反的单重性答案。报告不被承诺为某个整数重数乘积的核；这个端点例子针对的正是任意报告模型。

**较弱的横向权重重新允许歧义。** 由 $|f_y'|\le1/y$，每对移位项的差既至多为一，也至多为 $\delta/y$。因此

$$
|k_G-k_F|(x,y)\le\min\left(\frac2{y^2},\frac{2\delta}{y^3}\right),
\qquad
E_p(F,G)\le2\delta^{\min(p-2,1)}\quad(p>2).
$$

当 $2<p<3$ 时，在 $y=\delta$ 处分段应用两个上界；当 $p\ge3$ 时，用 $y^{p-3}\le1$ 即可。在固定分辨率带 $\eta\le y\le1$、$0<\eta\le1$ 上，未加权误差也至多为 $2\delta/\eta^3$，即使覆盖全部实中心也能任意小。

要把参考函数固定下来，先取任意本类简单乘积 $H$。在每个区间 $(e^{2^n}+1,e^{2^n}+2)$ 内选避开其支撑的 $a_n$，再选 $0<\delta_n\le\min(2^{-n},a_n/2,1)$，使 $[a_n,b_n]$ 避开旧支撑，其中 $b_n=a_n+\delta_n$。局部有限性保证这些选择，且各带互不相交。直接定义

$$
\begin{aligned}
F(z)&=H(z)\prod_{j\ge1}(1-z^2/a_j^2)(1-z^2/b_j^2),\\
F_n(z)&=H(z)(1-z^2/a_n^2)^2
\prod_{j\ge1,\ j\ne n}(1-z^2/a_j^2)(1-z^2/b_j^2).
\end{aligned}
$$

新增逆平方和有限，故这直接定义整函数。$F$ 的全部零点简单；$F_n$ 仅把第 $n$ 对正支撑合并为 $a_n$ 处的二重根，负半轴对称。每个紧盘的除子最终精确相同；该盘上两个被替换因子都趋于一，且分母最终无零点，故 $F_n\to F$ 局部一致。公共核项消去，以上估计给出

$$
E_2(F_n,F)=1\quad\text{for every }n,\qquad
E_p(F_n,F)\longrightarrow0\quad\text{for each fixed }p>2.
$$

收敛也对每个固定 $\alpha>0$ 的所有 $p\ge2+\alpha$ 一致，因为这些误差的上确界就是 $E_{2+\alpha}$；但每个 $n$ 均有 $\sup_{p>2}E_p(F_n,F)=1$。后者由固定一个使 $|D|$ 接近一的观测点，再令 $p\downarrow2$ 得到。不能把“每个固定指数”换成直到临界端点的一致收敛。

正零点按重数计数时，精确关系为

$$
N_{F_n}(T)-N_F(T)=\mathbf1_{[a_n,b_n)}(T).
$$

计数在带外相同，带内相差一；这里不声称另外保留有限导数样本或高阶矩。新增支撑的计数为 $O(1+\log\log T)$，所有负正次幂均可和，故由上一节的最大模估计，新增乘积为零阶。取[下节的 $F_*$](#sec-appm-finite-jets-arithmetic-boundary)为 $H$，便得到一阶、共享黎曼型计数首项及 $O(\log T)$ 误差的例子；严格有限 Pick 正性及移位 Hermite–Biehler 不等式也保持。

这一分界需要全部实中心及任意小正高度，给出可辨识性而非有限查询算法。它与固定虚轴上的加权噪声反例使用不同数据。向实际 $\Xi$ 转用时还须核对完整响应的恒等式与坐标归一化；本比较论证没有确定任何实际零点的重数，也没有解决更广的算术 GRH。

## 显式比较类与算术边界 {#sec-appm-finite-jets-arithmetic-boundary}

取 $F(z)=\sin(\pi z)/(\pi z)$，零处取可去值一。[配对正弦乘积](https://dlmf.nist.gov/4.22.E1)给出 $u_j=1/j^2$、$m_j=1$，故原函数为一阶且只有单零点。选在圆盘及全部采样点模长之外的整数锚点，以及趋于无穷的半整数 $T_n$，令 $\epsilon_n=T_n^{-2}$，并取满足预算的尾部。插入点不与旧零点重合。若 $W$ 的系数有理，上述补偿公式全部可用有理算术精确检验。

还可以保留黎曼零点计数的光滑首项。令

$$
g(T)=\frac{T}{2\pi}\log\frac{T}{2\pi}-\frac{T}{2\pi}
\quad(T\ge2\pi e),\qquad g(a_n)=n\quad(n\ge1),
$$

其中严格递增且无界的 $g$ 唯一确定 $a_n>2\pi e$。有 $a_n\sim2\pi n/\log n$，故

$$
F_*(z)=\prod_{n\ge1}(1-z^2/a_n^2)
$$

收敛，只有单实零点，且 $F_*(0)=1$。$T\ge2\pi e$ 时，正零点计数恰为 $\lfloor g(T)\rfloor$。它的阶恰为一：$N(t)=O(t\log(e+t))$ 及分部积分给出

$$
\log\max_{|z|=r}|F_*(z)|
\le\sum_n\log(1+r^2/a_n^2)
=\int_0^\infty\frac{2r^2N(t)}{t(t^2+r^2)}\,dt
=O(r\log r).
$$

在 $r$ 处分开积分即得末界，零与无穷处边界项均消失。Jensen 公式又给出 $\log\max_{|z|=2r}|F_*(z)|\ge N(r)\log2$，所以阶至少为一。有限补偿保持该阶，计数至多改变 $d+M$。因此，即使同时指定一阶增长、归一化、实零点、光滑首项加 $O(1)$ 误差类，以及有限精确采样和上述正性，仍不能保证全局单重。这是合成比较函数，不是算术 $L$ 函数。

**有限自适应采样的准确结论。** 设确定性程序对未知函数的依赖仅来自每次有限的点值、导数、上述核或移位读数，以及有限圆盘内的精确零点除子。后续查询可以依赖此前的精确答案。假如它在某个单重原函数上有限步停止，收集该次运行实际使用的全部点、阶数及最大圆盘半径，再作上述补偿。所得非单重函数给出完全相同的答案。按确定性状态逐步归纳，两次运行的查询、停止与输出也相同。因此，若程序必须对整个指定比较类可靠，就不能仅凭这些信息在该原函数上认证全局单重。比较函数依赖有限查询记录；没有声称同一个非单重函数能匹配所有未来查询。

这不限制对某个明确给定的算术函数作有限证明。已知的完整有限次数、Euler 乘积、精确素数侧显式公式、全局导数或覆盖界，以及独立证明的结构定理，都提供采样模型以外的信息。固定紧集上的可靠覆盖可证明该处单重；本构造把障碍放在保护区域以外。若给出有有限聚点的无穷采样，恒等定理也会确定整个函数。

对 $\Xi(z)=\xi(1/2+iz)$，[经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)给出实零点定位，经典配对乘积提供这一解析接口，无须假设单重。比较函数保留指定的有限读数和紧零点除子，却不保留它的 Euler 乘积、完整算术显式公式或作为同一算术函数的身份。推导不决定实际 $\Xi$ 的任何重数，也不替代 Alpöge 的 theta-lift、张成与行列式输入。[Burnol–Li 缺陷](appendix-m.md#rem-appm-burnol-li-multiplicity-penalty)所需的全高度控制仍是额外的全局信息。
