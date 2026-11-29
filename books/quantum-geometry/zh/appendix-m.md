# 附录 M 算术窗口、Möbius 截断与零点谱扰动技术证明 {#sec-appendix-m}

在[第三十一章 31.1 节](ch34-s28-riemann-path-integral-and-prime-arcs.md)中，我们沿着“不可约素数圆弧路径积分（[§31.1.1](ch34-s28-s01-euler-paths.md)）$\to$ 临界线半密度平方律（[§31.1.2](ch34-s28-s02-half-density.md)）$\to$ 算术 `1—3—3—1` 概念塔与韦伊显式对偶（[§31.1.3](ch34-s28-s03-explicit-duality.md)）”展开了黎曼 $\zeta$ 函数的几何解剖，随即交棒[§31.2](ch34-s29-arithmetic-pivots-and-resonant-tunneling.md)的算术枢轴重整与[§31.3](ch34-s31-arc-calculus-riemann-and-hermite-biehler.md)的埃尔米特—比勒径向单调锁。围绕韦伊显式对偶展开的深层解析数论微调——涵盖幂次采样与辅助素数窗口、Möbius 截断及其 Fourier 恢复、加权近碰撞方差界与各类频谱扰动分析、Mangoldt 临界差额与特征窗口，以及晚期窗口簇值与谱误差——体量庞大且高度专门化，故整块归入本附录以便主线阅读一气呵成。

有限逼近误差还给出另一种窗口：它限制假想零点可以出现的矩形区域。[§31.3 的环带证书](ch34-s31-arc-calculus-riemann-and-hermite-biehler.md#rem-ch34-nyman-beurling-remainder)在 Cayley 圆盘中最直观。这里先把一个试探函数的积分变成有限有理证书，再将误差门槛换回零点的实部与高度，分清矩形内的端点与开边界上的极限。

::: {.remark #rem-appm-nyman-breakpoint-certificate title="倒数断点上的 Nyman 试探误差证书（手工推导）"}
沿用 [@prop-ch34-nyman-beurling-frozen-facts] 的 $\chi,\rho_k,V_N,d_N$。固定整数 $N\ge0$、有理系数 $q_1,\dots,q_N$ 与截断整数 $M\ge1$，记

$$
\begin{aligned}
f_q(x)&=\chi(x)-\sum_{k=1}^Nq_k\rho_k(x),\qquad R(q)=\|f_q\|_{L^2(0,\infty)}^2,\\
S&=\sum_{k=1}^N\frac{q_k}{k},\qquad C=1+\sum_{k=1}^N|q_k|,\\
A_j&=1+\sum_{k=1}^Nq_k\left\lfloor\frac jk\right\rfloor\qquad(1\le j<M).
\end{aligned}
$$

空和取零。若有理数 $L_j,H_j$ 满足

$$
L_j\le\log\frac{j+1}{j}\le H_j,
\qquad
\ell_j=\begin{cases}L_j,&A_jS\ge0,\\H_j,&A_jS<0,\end{cases}
$$

则下面的有理数给出真实试探误差的上界：

$$
\begin{aligned}
U_M(q)&=\frac{C^2}{M}+S^2+
\sum_{j=1}^{M-1}\left(\frac{A_j^2}{j(j+1)}+S^2-2A_jS\ell_j\right),\\
d_N^2&\le R(q)\le U_M(q).
\end{aligned}
$$

这是**手工推导，未另经 Lean 核验**；$q$ 可以先由近似计算选出，再固定为有理数接受检验。

**证明。** 当 $1/(j+1)<x<1/j$ 时，$j<1/x<j+1$，而这两个相邻整数之间没有 $k$ 的整数倍，故 $\lfloor1/(kx)\rfloor=\lfloor j/k\rfloor$。于是 $f_q(x)=A_j-S/x$，逐段积分得到

$$
\int_{1/(j+1)}^{1/j}|f_q(x)|^2\,dx
=\frac{A_j^2}{j(j+1)}-2A_jS\log\frac{j+1}{j}+S^2.
$$

断点本身是零测集。低端 $0<x<1/M$ 上，由 $0\le\rho_k(x)<1$ 得 $|f_q(x)|\le C$；高端 $x>1$ 上，$f_q(x)=-S/x$。所以

$$
0\le\int_0^{1/M}|f_q(x)|^2\,dx\le\frac{C^2}{M},
\qquad \int_1^\infty|f_q(x)|^2\,dx=S^2.
$$

按 $A_jS$ 的符号选择 $\ell_j$，就使每个对数项取上界。将这些区间相加，再用 $\sum_kq_k\rho_k\in V_N$，即得结论。并且同一计算给出

$$
0\le U_M(q)-R(q)\le\frac{C^2}{M}
+2\sum_{j=1}^{M-1}|A_jS|(H_j-L_j).
$$

因此，对固定的有理向量 $q$，先增大 $M$、再收紧有限个对数区间，就能将证书上界逼近真实试探误差到任意指定的正精度。$\square$

对数区间本身也可用有限有理运算生成。令 $r_j=1/(2j+1)$，对任意整数 $p\ge0$ 取

$$
\begin{aligned}
L_{j,p}&=2\sum_{n=0}^{p-1}\frac{r_j^{2n+1}}{2n+1},\\
H_{j,p}&=L_{j,p}+\frac{2r_j^{2p+1}}{(2p+1)(1-r_j^2)}.
\end{aligned}
$$

积分几何级数得 $\log\frac{j+1}{j}=2\sum_{n\ge0}r_j^{2n+1}/(2n+1)$；尾项全为正，将分母换成 $2p+1$ 并求几何和，即得上述上下界。这里 $0<r_j\le1/3$，区间宽度随 $p\to\infty$ 趋零。作为边界核对，$q=0$ 时 $S=0$、$C=A_j=1$，裂项和给出 $U_M=1/M+\sum_{j<M}1/(j(j+1))=1=R(0)$，包括 $N=0$ 或 $M=1$ 的情形。
:::

这个积分证书直接提供下面矩形判据所需的 $U$：一旦有限有理计算得到的 $U_M(q)$ 达到对应门槛，就可排除该区域。它本身不保证某个给定的 $q,M$ 达到门槛。

::: {.remark #rem-appm-nyman-rectangle-infimum title="任意正下限高度的 Nyman 矩形门槛（手工推导）"}
记 $b=\tfrac12+\delta$，其中 $0<\delta<\tfrac12$，并设 $0<h\le T$。在几何区域

$$
\mathcal R_{\delta,h,T}=\{\beta+i\gamma:b\le\beta<1,\ h\le|\gamma|\le T\}
$$

上定义

$$
\begin{aligned}
F(\beta,\gamma)&=\frac{(2\beta-1)((1-\beta)^2+\gamma^2)}{(\beta^2+\gamma^2)^2},\\
K(\delta,T)&=\frac{2\delta((\tfrac12-\delta)^2+T^2)}{((\tfrac12+\delta)^2+T^2)^2},
\qquad B(h)=\frac{h^2}{(1+h^2)^2}.
\end{aligned}
$$

[@prop-ch34-nyman-beurling-frozen-facts] 第 4 款保证：若 $\rho=\beta+i\gamma$ 是此区域内的非平凡零点，则每个 $N\ge0$ 都有 $d_N^2\ge F(\beta,\gamma)$。下面对这个几何下界的优化是**手工推导，未另经 Lean 核验**：

$$
\inf_{\mathcal R_{\delta,h,T}}F=\min\{K(\delta,T),B(h)\}>0.
$$

当 $K(\delta,T)\le B(h)$ 时，最小值恰在 $\beta=b$、$|\gamma|=T$ 取到；当 $B(h)<K(\delta,T)$ 时，下确界不取到，可由固定 $|\gamma|=h$、令 $\beta\uparrow1$ 逼近。因此，对某个有限 $N$，认证 $d_N^2\le U$ 后，下列任一条件都排除此矩形中的非平凡零点：

$$
\begin{cases}
U<K(\delta,T),&K(\delta,T)\le B(h),\\
U\le B(h),&B(h)<K(\delta,T).
\end{cases}
$$

**证明。** 令 $y=(2\beta-1)/(\beta^2+\gamma^2)$，则 $F=y(1-y)$。写 $y_-=2\delta/(b^2+T^2)$ 与 $y_+=1/(1+h^2)$。直接交叉相乘给出

$$
\begin{aligned}
y-y_-&=\frac{(\beta-b)(\beta+b-2\beta b+2T^2)+(2b-1)(T^2-\gamma^2)}{(\beta^2+\gamma^2)(b^2+T^2)}\ge0,\\
y_+-y&=\frac{(1-\beta)^2+2h^2(1-\beta)+(\gamma^2-h^2)}{(1+h^2)(\beta^2+\gamma^2)}>0.
\end{aligned}
$$

第一式中 $\beta+b-2\beta b=\beta(1-b)+b(1-\beta)>0$，故等号恰在 $\beta=b$、$|\gamma|=T$ 成立。于是 $0<y_-\le y<y_+<1$，且 $K=y_-(1-y_-)$、$B=y_+(1-y_+)$。由

$$
K-B=(y_--y_+)(1-y_--y_+)
$$

可知 $K\le B$ 等价于 $y_-+y_+\le1$。此时

$$
F-K=(y-y_-)(1-y-y_-)\ge0,
$$

第二因子严格为正，等号恰在上述矩形端点成立。若 $B<K$，则 $y_-+y_+>1$，从而

$$
F-B=(y_+-y)(y+y_+-1)>0.
$$

固定 $|\gamma|=h$ 并令 $\beta\uparrow1$，有 $y\to y_+$、$F\to B$，这证明了下确界及其取到情况；结合 $F\le d_N^2\le U$ 即得排零条件。$\square$

开边界使第二种情形允许 $U=B(h)$；第一种情形（包括 $K=B$）仍须严格不等号，因为几何下界在矩形内确实取等。这里的最优性只针对 $F$，不声称真实距离或零点会取到这些几何值。任意有限试探系数的误差平方上界仍可充当 $U$，无需求出最优投影。

例如 $\delta=h=\tfrac14$、$T=2$ 时，$B=\tfrac{16}{289}<K=\tfrac{520}{5329}$，所以 $U\le\tfrac{16}{289}$ 已足以排除此矩形；这只是门槛算例，并未计算出达到门槛的试探误差。取 $h=1$ 时有 $y_+=\tfrac12$，因而总是 $K<B$，恢复上高度端点给出的门槛。反之，$h\downarrow0$ 时 $B(h)\to0$，不能删去正下限高度后仍沿用一个统一正门槛。
:::

下面给出一组实际达到排零门槛的有理试探系数，让误差证书与零点几何之间的连接可以逐项手算。

::: {.example #ex-appm-nyman-rational-trial title="三项有理试探的排零证书（手工推导）"}
沿用 [@prop-ch34-nyman-beurling-frozen-facts] 的 $\chi,\rho_k,d_N$，取

$$
\begin{aligned}
q&=(-1,1,\tfrac32),& v&=-\rho_1+\rho_2+\tfrac32\rho_3,\\
S&=\sum_{k=1}^3\frac{q_k}{k}=-1+\tfrac12+\tfrac12=0,&
R&=\int_0^\infty|\chi(x)-v(x)|^2\,dx.
\end{aligned}
$$

以下积分、有限和与排零组合均为**手工推导，未另经 Lean 核验**。$x>1$ 时 $v(x)=S/x=0$，所以该端尾部恰为零。在 $1/(j+1)<x<1/j$（$j\ge1$）上，$\lfloor1/(kx)\rfloor=\lfloor j/k\rfloor$，故

$$
\begin{aligned}
\chi(x)-v(x)&=1-S/x+\sum_{k=1}^3q_k\lfloor j/k\rfloor=A_j,\\
A_j&=1-j+\lfloor j/2\rfloor+\tfrac32\lfloor j/3\rfloor,\\
A_{j+6}&=A_j,\qquad (A_0,A_1,A_2,A_3,A_4,A_5)=(1,0,0,\tfrac12,\tfrac12,-\tfrac12).
\end{aligned}
$$

断点是零测集。取 $M=256$，用 $|\chi-v|\le1+\sum_k|q_k|=\tfrac92$ 控制 $0<x<1/M$，得到只含有理数的证书

$$
\begin{aligned}
I_{256}&=\sum_{j=1}^{255}\frac{A_j^2}{j(j+1)},\\
d_3^2&\le R\le U_{256}:=I_{256}+\frac{81}{1024}.
\end{aligned}
$$

无需列出这个有限和的大分母，也能严格比较门槛。令 $w_j=1/(j(j+1))$。首六项之和为 $11/168$；以 $j=6m+1$ 开始的每个完整六项块，其平方序列为递增的 $(0,0,\tfrac14,\tfrac14,\tfrac14,1)$，均值为 $7/24$，而 $w_j$ 递减。对块内的 $a_i=A_{6m+i}^2$ 与 $w_{6m+i}$，有

$$
\sum_{i=1}^6a_iw_{6m+i}-\frac7{24}\sum_{i=1}^6w_{6m+i}
=\frac16\sum_{1\le i<k\le6}(a_i-a_k)(w_{6m+i}-w_{6m+k})\le0.
$$

从 $j=7$ 到 $252$ 全是完整块；末三项 $j=253,254,255$ 的平方为 $0,0,\tfrac14$，各自也不超过 $7/24$。利用 $w_j=1/j-1/(j+1)$，得到

$$
\begin{aligned}
I_{256}&\le\frac{11}{168}+\frac7{24}\left(\frac17-\frac1{256}\right)<\frac3{28},\\
U_{256}&<\frac3{28}+\frac{81}{1024}=\frac{1335}{7168}<\frac3{16}.
\end{aligned}
$$

因此 [@prop-ch34-nyman-beurling-frozen-facts] 第 4 款排除了 $\tfrac12<\operatorname{Re}\rho<1$ 且 $\tfrac14\le|1-1/\rho|^2\le\tfrac34$ 的零点：该环带会迫使 $d_3^2\ge\tfrac3{16}$。矩形读法则取 $\delta=\tfrac14$、$h=\tfrac34$、$T=1$；此时 $K=\tfrac{136}{625}<B=\tfrac{144}{625}$ 且 $U_{256}<\tfrac3{16}<K$，故 [@rem-appm-nyman-rectangle-infimum] 排除 $\tfrac34\le\operatorname{Re}\rho<1$、$\tfrac34\le|\operatorname{Im}\rho|\le1$ 的非平凡零点，包含所列闭边界。这是低高度的教学算例，展示有限有理残差怎样调用零点下界；证据范围限于上述区域，单个有限证书只提供局部排零。
:::

有限误差证书限制零点的位置；当尺寸趋于无穷时，误差下降的首项还会限制同一位置能容纳的重数。这把 Nyman 逼近与 Li 质量接到了 RH 之后仍开放的单零点问题上。

::: {.remark #rem-appm-burnol-li-multiplicity-penalty title="Burnol–Li 重零点惩罚与子序列速率（文献结果与手工推导）"}
沿用 [@prop-ch34-nyman-beurling-frozen-facts] 的全空间距离 $d_N$。以下使用外部已核验的 RH（[@conj-riemann-hypothesis]）；记 $\mathcal Z$ 为互异非平凡零点的集合，包含正、负两种虚部，$m_\rho\ge1$ 为解析重数。由 [@prop-ch34-li-sagitta-frozen] 第 2、3 款的冻结质量恒等式，再用 $\rho(1-\rho)=|\rho|^2$，手工得到

$$
C_{\mathrm{Li}}:=2\lambda_1
=2+\gamma_{\mathrm{EM}}-\log(4\pi)
=\sum_{\rho\in\mathcal Z}\frac{m_\rho}{|\rho|^2}.
$$

**所用文献下界。** J.-F. Burnol，*A lower bound in an approximation problem involving the zeros of the Riemann zeta function*，*Adv. Math.* **170**(1), 56–70, 2002，定理 1.3（[固定工作稿 math/0103058v2](https://arxiv.org/abs/math/0103058v2)，DOI [10.1006/aima.2001.2066](https://doi.org/10.1006/aima.2001.2066)）处理的是连续伸缩空间 $\mathcal B_a=\operatorname{span}_{\mathbb C}\{x\mapsto\{\theta/x\}:a\le\theta\le1\}$ 与距离 $D(a)=\operatorname{dist}(\chi,\mathcal B_a)$。因 $V_N\subseteq\mathcal B_{1/N}$，有 $d_N\ge D(1/N)$；将其非负下界平方并沿 $a=1/N$ 取极限下确界，得到

$$
L:=\liminf_{N\to\infty}d_N^2\log N
\ \ge\ \sum_{\rho\in\mathcal Z}\frac{m_\rho^2}{|\rho|^2}.
$$

这是**文献结果的手工移用，未另经 Lean 核验**。距离始终在 $L^2(0,\infty)$ 中；对实系数试探向量，必须保留 $x>1$ 上的误差 $|\sum_{k\le N}q_k/k|^2$，如 [@rem-appm-nyman-breakpoint-certificate]，不能以仅在 $(0,1)$ 上积分的较小误差替代它。

**重数的精确额外代价（手工推导）。** 定义非负扩展实数

$$
E:=\sum_{\rho\in\mathcal Z}\frac{m_\rho(m_\rho-1)}{|\rho|^2}.
$$

于是 $L\ge C_{\mathrm{Li}}+E$，且 $E=0$ 当且仅当每个零点都单重。这里不需要先假设平方重数和收敛：固定有限集 $F\subset\mathcal Z$，对任意包含 $F$ 的有限集 $G$，有

$$
L\ge\sum_{\rho\in G}\frac{m_\rho^2}{|\rho|^2}
\ge\sum_{\rho\in G}\frac{m_\rho}{|\rho|^2}
+\sum_{\rho\in F}\frac{m_\rho(m_\rho-1)}{|\rho|^2}.
$$

先令 $G$ 穷尽零点，第一项趋于有限数 $C_{\mathrm{Li}}$；再对 $F$ 取上确界，即得结论。各项非负且分母严格为正，所以 $E=0$ 恰好迫使所有 $m_\rho=1$。

**试探序列与有限高度单重性（手工推论）。** 设整数 $N_j\ge2$ 趋于无穷，$v_j\in V_{N_j}$，且 $U_j\ge\|\chi-v_j\|_{L^2(0,\infty)}^2$。若某个实数 $\varepsilon\ge0$ 满足

$$
\liminf_{j\to\infty}U_j\log N_j\le C_{\mathrm{Li}}+\varepsilon,
$$

则 $C_{\mathrm{Li}}+E\le L\le\liminf_jU_j\log N_j$，从而 $E\le\varepsilon$。一枚重数为 $m$、高度为 $\tau>0$ 的零点与其不同的共轭零点具有相同重数，故

$$
E\ge\frac{2m(m-1)}{1/4+\tau^2}.
$$

因此，对 $T>0$，若 $\varepsilon<4/(1/4+T^2)$，则 $|\operatorname{Im}\rho|\le T$ 内每个非平凡零点都单重；若 $\varepsilon=0$，则所有非平凡零点都单重。常数 $4$ 包含一对共轭二重零点的两份贡献。此处需要一个无界尺寸序列的渐近控制，单个有限 $U_j$ 或任何有限张证书都不提供上述前提。反过来，零点全为单重只使 $E=0$，Burnol 下界本身不提供达到 $C_{\mathrm{Li}}$ 的上界。
:::

::: {.remark #rem-appm-li-tail-surplus title="遗漏 Li 尾项与有限尺度射流盈余（手工推导）"}
有限零点族的射流下界只包含部分 Li 质量。要把它与全体零点的基线 $C_{\mathrm{Li}}$ 比较，先量化未选入的质量。沿用 [@rem-appm-burnol-li-multiplicity-penalty] 的临界线定位与重数约定，令 $\mathcal N(t)=\sum_{0<\operatorname{Im}\rho\le t}m_\rho$，包含上端点。假设已提供明确的 $H_0\ge14$ 与 $A,B,C\ge0$，满足

$$
\mathcal N(t)\le At\log t+Bt+C\qquad(t\ge H_0).
$$

这是所有 $t\ge H_0$ 上的计数输入；有限零点表或没有明确常数与起始高度的渐近记号不能代替它。对任意 $H\ge H_0$，共轭配对给出遗漏质量及其上界

$$
\begin{aligned}
\mathcal R(H)&:=\sum_{|\operatorname{Im}\rho|>H}\frac{m_\rho}{|\rho|^2}
 =4\int_H^\infty\frac{t(\mathcal N(t)-\mathcal N(H))}{(t^2+1/4)^2}\,dt,\\
0\le\mathcal R(H)&\le U_H:=
 \frac{4[A(\log H+1)+B]}H+\frac{2(C-\mathcal N(H))}{H^2}\\
&\le\overline U_H:=\frac{4[A(\log H+1)+B]}H+\frac{2C}{H^2}.
\end{aligned}
$$

证明直接来自 $2/(\gamma^2+1/4)=\int_\gamma^\infty4t/(t^2+1/4)^2\,dt$：对 $\gamma>H$ 按重数求和，交换非负积分，便得到等式。因 $\mathcal N(t)-\mathcal N(H)\ge0$，可将核上界换成 $4/t^3$，再用计数包络。积分 $\int_H^\infty(\log t)/t^2\,dt=(\log H+1)/H$、$\int_H^\infty t^{-2}dt=1/H$ 与 $\int_H^\infty t^{-3}dt=1/(2H^2)$ 给出 $U_H$。减项 $\mathcal N(H)$ 保留了实际有限计数；高度恰为 $H$ 的零点已计入有限部分，不在尾项中。在有效包络下 $U_H\ge0$，即使 $C-\mathcal N(H)<0$。

这个尾项可以压到任意给定的 $\eta>0$ 以下。一个保守的明确条件是

$$
H\ge\max\left\{H_0,\left(\frac{24A}{\eta}\right)^2,
 \frac{12B}{\eta},\sqrt{\frac{6C}{\eta}}\right\}
\quad\Longrightarrow\quad \overline U_H\le\eta.
$$

这里用到 $\log H+1\le2\sqrt H$（$H\ge1$），将 $\overline U_H$ 的三项分别上界为 $8A/\sqrt H$、$4B/H$、$2C/H^2$，每项至多 $\eta/3$。此条件只控制线性重数尾项，不控制平方重数尾项。

**与有限尺度证书比较。** 使用[配套卷的混合深度 Burnol 证书](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-math/zh/appendix-b.md#rem-om-appb-hilbert-multiplicity)，保留同一全空间中的实际湮灭关系。取共轭封闭的有限非空零点族 $F\subseteq\{\rho:14\le|\operatorname{Im}\rho|\le H\}$，选择 $n_\rho\in\{1,2\}$ 且 $n_\rho\le m_\rho$、$n_{\bar\rho}=n_\rho$；令

$$
\begin{aligned}
\mathcal B_F&=\sum_{\rho\in F}\frac{n_\rho}{|\rho|^2},\qquad
\mathcal P_F=\sum_{\rho\in F}\frac{n_\rho(n_\rho-1)}{|\rho|^2},\quad K=\mathcal B_F+\mathcal P_F,\\
\delta_H&=\sum_{|\operatorname{Im}\rho|\le H}\frac{m_\rho}{|\rho|^2}-\mathcal B_F\ge0,\qquad
J=\frac{\chi\pi K}{\Delta}+\mathcal E.
\end{aligned}
$$

$\Delta>0$ 是所选有符号高度的最小间距，$\mathcal E,\mathcal T\ge0$ 沿用该证书的完整 Gram 与截断预算。一般取 $\chi=11$；深度全为 $1$ 或全为 $2$ 时可分别降为 $2$ 或 $10$。$\delta_H$ 包含遗漏的低零点及实际重数超出所选深度的亏额；仅在全部低零点均已选入且 $n_\rho=m_\rho\in\{1,2\}$ 时为零。恒等式 $C_{\mathrm{Li}}=\mathcal B_F+\delta_H+\mathcal R(H)$ 与配套证书给出

$$
Q_L:=L\operatorname{dist}(g,V_L)^2
\ge C_{\mathrm{Li}}+\mathcal P_F-\delta_H-U_H
 -\frac JL-2\mathcal T e^{-5L/2}\qquad(L\ge1).
$$

若 $\sigma:=\mathcal P_F-\delta_H-U_H>0$，则

$$
L\ge\max\left\{1,\frac{4J}{\sigma},
 \frac25\log\max\left\{1,\frac{8\mathcal T}{\sigma}\right\}\right\}
\quad\Longrightarrow\quad Q_L\ge C_{\mathrm{Li}}+\frac\sigma2.
$$

两项有限尺度损失各至多 $\sigma/4$，该写法也涵盖 $\mathcal T=0$。因此，只有对**同一距离**给出严格低于 $C_{\mathrm{Li}}+\sigma/2$ 的上界，才能排除这一重数配置；这里尚未提供该算术上界。低零点或重数亏额也不能藏入高零点尾项。这些都是手工推导，未另经 Lean 核验，单零点问题仍开放。
:::

::: {.problem #prob-appm-nyman-first-li-subsequence-rate title="达到第一 Li 质量的试探子序列"}
在不预设 $\zeta'(\rho)\ne0$ 或以此为前提的负导数矩估计的条件下，构造 $N_j\to\infty$、$v_j\in V_{N_j}$ 及全空间误差上界 $U_j$，使 $\liminf_jU_j\log N_j\le C_{\mathrm{Li}}$。这已足以由 [@rem-appm-burnol-li-multiplicity-penalty] 推出单零点猜想，却弱于证明全部尺寸上的精确渐近律 $d_N^2\sim C_{\mathrm{Li}}/\log N$；本书没有给出这一构造。
:::

其余窗口与谱扰动的技术证明按所处理的算术对象组织：

- [M.1 幂次采样、窗口质量与辅助素数](ch34-s28-s03-s01-sampling-windows.md)
- [M.2 Möbius 截断与零点谱恢复](ch34-s28-s03-s02-mobius-and-spectra.md)
- [M.3 Mangoldt 临界差额与特征窗口](ch34-s28-s03-s03-mangoldt-and-characters.md)
- [M.4 晚期窗口质量、簇值与谱误差](ch34-s28-s03-s04-late-window-clusters.md)
