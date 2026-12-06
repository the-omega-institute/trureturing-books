# J.5.19 一般的 $k+1$ 槽族：门槛 $\tfrac1{k+1}$ 与八格的 $7+1$ 分法 {#sec-klein64-k-slot-family}

[J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant) 第 1 节的五槽族是第一份四格、第二份一格的态。本页把第一份的四格换成 $k$ 格（$k\ge2$），一拍仍是“在格的基下以保留率 $c$ 去相干，再平方”，得到一个 $(k+1)$ 格的族（第 1 节）。$k\le4$ 时这个族放得进 J.5 的两份模型；$k\ge5$ 时它不在 J.5 的 $4+4$ 分法里，只是同一种一拍作用在 $k+1$ 格上，$k=7$ 是八格按 $7+1$ 分，所以 $k=7$ 的结论不是 J.5 两份模型的结论。[J.5.18](appendix-j-s05-s18-klein64-family-orbits.md#sec-klein64-family-orbits) 的四个象限、象限定理、存在定理与进入定理对每个 $k\ge2$ 成立，证明只换几个常数；第三种轨道的权重之比趋于 $k$（第 2 节）。J.5.18 第 5 节 $b<0$ 一侧的分类也对每个 $k$ 成立：$\tfrac12<c<1$ 时，$g_0>0$、$b$ 一直为负而第一份不胜出的初态恰是翻转的对称线上的态与收敛到面 $g=0$ 上一个鞍点的态，每一拍的权重之比都不超过 $k$，等号只在翻转的对称线上；$0<c\le\tfrac12$ 时这样的初态都收敛到角点（第 2 节）。门槛是 $\tfrac1{k+1}$：块 $W$ 的最大本征值是单根、它的单位本征向量在第二份上的权重小于 $\tfrac1{k+1}$ 而 $d\ge0$ 时，或第二份的那一格小于整个态最大本征值的 $\tfrac1{k+1}$ 时，第一份胜出；两种说法里 $\tfrac1{k+1}$ 都不能改大（第 3 节）。陷阱区域 $\mathfrak T$ 对每个 $k$ 前向不变，陷阱定理对每个 $k\ge2$ 与每个 $0<c<1$ 成立（手工推导），带速率的陷阱定理也是：在整个 $\mathfrak T$ 上，一个势每拍至少乘以一个只依赖 $k$ 与 $c$ 的大于 $1$ 的倍率，$b<0$ 的态只有有限拍 $b<0$，到达给定的 $q$ 所需的拍数有显式上界（手工推导）。用别的势与别的常数的速率：$c<1/\sqrt k$ 时 $q$ 每拍至少增加一个正量（手工推导），$k=2,3,4,5,7$ 时只在两条线上为零的势 $\mathfrak P$ 对每个 $0<c<1$ 有每拍的倍率（计算机辅助的证明），而 $k\ge20$ 时 J.5.13 那一族势函数在某段 $c$ 上对任何常数都不够用（第 4 节）。对称线上的鞍结点保留率是 $c_{\mathrm{sn}}(k)=2\sqrt k/(\sqrt k+1)^2$，那里的二重不动点对每个 $k$ 都恰是最大本征值占全迹一半的态（第 5 节）。对每个 $k\ge2$ 与 $0<c<1$，族的临界比（第一份不胜出的态的权重之比的上确界）等于某一拍进入 $\mathfrak T$ 而那时不在两条线上的态的权重之比的上确界，并且大于 $k$；证明用到只增加 $\delta$ 时轨道每一拍的三个比 $\delta_n/g_n$、$g_n/\alpha_n$、$\alpha_n/a_n$ 都不减（同一节）。同一节还证明：按这三个比的对数给 $a>0$、$g>0$ 的半正定的态定序，一拍保持这个序；对每个 $k\ge2$ 与 $0<c<1$，这些态里两份都不胜出的态两两不可比，并且恰是一张图：沿 $(1,1,1)$ 方向，图的下方第一份胜出、上方第二份胜出；象限定理第三种的轨道里，收敛到角点的一类对每个 $0<c<\tfrac12$ 不空，收敛到 $x_+$、$x_-$ 的两类在 $c_{\mathrm{sn}}(k)<c<\tfrac12$ 时也不空，$c=c_{\mathrm{sn}}(k)$ 时收敛到二重不动点的一类也不空，而 $\tfrac12\le c<1$ 时极限只有 $x_+$，所以对每个 $0<c<1$，第三种出现哪些极限都已确定；第三种的轨道去哪个极限也有完整的判别，由轨道上 $b_n$、$g_n$ 与 $x_\pm$ 的大小关系给出。$k=7$ 时，八格的 $7+1$ 分法里的几个量与第 39 章八格图像里的量有代数上的对应（第 6 节）。在 J.5 的三个顶点标架里都保持“若干格等幅”形状的方向只有 $1$、$2$、$4$ 格三种（第 7 节）。

证据。第 1 节，第 2 节，第 3 节，第 4 节的前向不变、陷阱定理、带速率的陷阱定理（其中 $b\ge0$ 的一拍引用 J.5.16 第 7 节的引理 16、17，那里的恒等式另用符号计算核对；不用计算机辅助的证明）、$c<1/\sqrt k$ 时的速率、化简与“大 $k$”一段，第 5 节除乘子表以外的各条，是手工推导；其中的恒等式（一拍、(E1) 至 (E6)、特征多项式、$J$ 的写法、$\chi$ 与权重的式子、引理 L 的解、$\Upsilon$ 与 $c_{\mathrm{sn}}$、横向块的三个行列式、$\mathfrak T$ 上的递推、$\delta'-qh'$ 的式子、带速率的陷阱定理里 $(1+q)(1+c^2/k)$ 与 $2h'$ 的上界之差的展开与 $cg\,g'-(1+q)b'$ 的恒等式，第 2 节 $\mathfrak s$ 与 $\mathfrak e$ 的两条恒等式、它们的行列式、$\xi+2(k-1)$ 的式子、$\Psi_k$ 与它的导数、鞍点处的雅可比矩阵，第 5 节一拍在 $(a,\alpha,g,\delta)$ 里的写法、去相干保持半正定的恒等式、$\Delta'$ 的三式、说明正的不动点小于 $1$ 的两个值、见证态的 $\mathfrak s'$、用三个比写出 $b,g,q,\chi/\alpha$ 的四个式子、$\mathcal N$ 第三列的写法、$\Upsilon(x)-x$ 与 $\Upsilon'(x)-1$ 的式子、「角点」里 $(b_{n+1}-b_n)h'_n$ 与 $(g_{n+1}-g_n)h'_n$ 的两条恒等式、「极限的判别」里 $\Upsilon_{\mathrm{IV}}$ 的两种写法与它的导数、$\tilde\alpha-(1-c)h=c\alpha$ 与 $h'$ 的上界、开集引理里 $g'\pm b'$ 的恒等式、对称线上雅可比矩阵的分块形状）另以 $k$ 为符号用 sympy 核对，一拍公式另对 $k=2,\dots,8$ 用显式矩阵平方核对，存在定理的四个见证态对每个 $k\ge2$、$0<c<1$ 的正性也以符号化简核对。第 4 节 $k=2,3,5,7$ 时 $\mathfrak P$ 的每拍倍率是计算机辅助的证明，由两套各自独立写成的程序分别证出，只用精确的有理数；不是形式验证，程序不在书库里。$k=4$ 时 $\mathfrak P$ 的每拍倍率是 J.5.13 第 3 节的结论。由陷阱定理推出的“第二份胜出”（象限定理第二种、进入定理）对每个 $k\ge2$ 与每个 $0<c<1$ 成立。第 4 节越界的反例与 $q$ 连降的例子、改坏的常数的反例、$k=12$ 与 $k=20,30,100$ 的阻碍是精确计算（精确的有理运算）；第 7 节是精确的有限枚举。第 4 节的坏区间与两个倍率的分界值、第 5 节表里的小数与第 8 节全部只是数值（`NUM`）。第 6 节与第 7 节末段是解释。$k\le4$ 时本页的结论都由 J.5 保留门标签的接法（`MODEL`）出发，读作只用带符号置换的门；$k\ge5$ 时它们只是关于这个一拍的陈述。第 2 节「$b<0$ 的轨道」里鞍点的稳定曲面、第 5 节「第三种的三个极限」（引自「角点」的一句除外）与第 5 节「块的说法在 $c<\tfrac12$ 时」（由此第 3 节块的说法在 $0<c<\tfrac12$ 时的锐利性）另用到稳定流形定理，「第三种的三个极限」的 (iii) 另用到强稳定流形定理（都是文献结果，未在本书形式化）；第 5 节「极限的判别」不用这两条。第 5 节临界比的定理、它的推论 (ii) 里“恰有一个”一句、「线段上的极限」在 $x^*>0$ 时的情形、两份都不胜出的态两两不可比的定理、分界面的定理与随后的推论 (a) 另用到佩龙—弗罗贝尼乌斯定理（文献结果，未在本书形式化）。第 5 节两两不可比的定理、分界面的定理与随后的推论 (a)、(b) 只用「$b<0$ 的轨道」里的分类与极限，不用鞍点类不空，所以不依赖稳定流形定理；第 5 节的保序、上集与下集与开集引理不用这两条文献结果。第 9 节是没有证明的部分。

**记号。** 沿用 J.5，含义不变：$c=1-\eta$，三个顶点标架（轴标架、偶的半整标架、奇的半整标架）与三个根标架。沿用 J.5.13，含义不变：第 1 节的 $a,b,g,\delta$、$h=a+b$、$q=\delta/h$、$d=h-\delta$、块 $W$ 与 $\lambda_W\ge\lambda_W^-$、单位本征向量 $(\upsilon_1,\upsilon_2)$（取 $\upsilon_1,\upsilon_2\ge0$）、对称线与翻转的对称线、$x=b/h$ 与 $\Upsilon$、$x_\pm$、$\mathcal G_1,\mathcal G_2,\mathcal G$、陷阱区域 $\mathfrak T=\{\delta\ge h,\ g\ge\lvert b\rvert\}$、(ii) 的七步、$\varpi$、$V$ 与 $L(x)$；第 3 节的 $\mathfrak s=\delta-h$、$\mathfrak n=g^2-b^2$、$\mathfrak P$、$\kappa_{\mathfrak T}$、$\mathfrak m$、$\bar{\mathfrak m}$、$\mathfrak R$ 与 $\varphi$；第 8 节的 $\Lambda=\lambda_{\max}(\rho)$ 与 $U=\operatorname{Tr}D/\Lambda$（这个族里 $\operatorname{Tr}D=\delta$）。沿用 J.5.18，含义不变：四个象限 $\mathrm I$ 至 $\mathrm{IV}$ 与 $\operatorname{int}\mathrm I,\operatorname{int}\mathrm{III}$，$\xi=\chi/g$，$\omega=(b-g)/\mathfrak s$，引理 Q0 至 Q4、引理 L、引理 R，B1 至 B5，$\mathcal B_{\mathrm I},\mathcal B_{\mathrm{III}},\mathcal C,\mathcal S_{\mathrm{II}},\mathcal S_{\mathrm{IV}}$，$\Phi_{\mathrm{lo}}=d/\delta$ 与 $m_{\mathrm{lo}}$，$J$ 与 $\psi$，第 8 节的 $\mathcal C_-$、$\mathcal R_-$、$e_\delta$、$\vartheta$ 与 $p_\vartheta=p+\vartheta e_\delta$、$\Delta_1,\Delta_2,\Delta_3$ 与 $\tilde\Delta_2$、$\mathbf l$ 与 $\delta_{\mathrm{crit}}$。随 $k$ 改的：$J_k$ 是 $k$ 阶全一矩阵，$\mathbf 1=\mathbf 1_k$，平的态（角点）是 $I_{k+1}/(k+1)$，$\alpha=h+(k-1)b$，$\chi=d+(k-1)(b-g)$，$J=\operatorname{diag}(I_k,-k)$，$\psi=(\mathbf 1;1)$，$m_{\mathrm{lo}}=\tfrac{2(1-c^2)}{1+kc^2}$，第 5 节的权重之比 $\varrho=kh/\delta$、$\tilde a=h-cb$、$\tilde\alpha=h+(k-1)cb$、$\tilde g=cg$、$m_\Delta$、$\mathcal N$ 与 $\delta_{\min}=kg^2/\alpha$（照 J.5.18 第 8 节），$\kappa_{\mathfrak T}$ 与 $\mathfrak m$ 的式子见第 4 节，块 $W$、$\Upsilon$、$x_\pm$、$V$、$L(x)$、$\varphi$ 与第 4 节的 $P_\mp$ 的式子也含 $k$，见各节；$k=4$ 时都回到原来的含义。“第一份胜出”指沿轨道 $q_n\to0$，“第二份胜出”指 $q_n\to\infty$；两份的权重之比是 $kh/\delta=k/q$。撇号表示一拍之后（未归一）的值，下标 $n$ 表示第 $n$ 拍。本页的 $k$ 是第一份的格数。本页另引入的记号只在本页有效，与 J.5、J.5.13、J.5.18 的同名字母无关：$K=h+(k-1)cb+\delta$，第 2 节的 $\mathfrak e=g+b$、$\Psi_k$、$b_-$ 与 $q^*$，第 3 节的 $\bar h_k$，第 4 节的 $\mathfrak q_1,\mathfrak q_2$、$\kappa_{\mathrm{lo}},\kappa_{\mathrm{hi}}$、$Z_k$、$Y_k$ 与陷阱定理证明里的 $\mathcal Z$、$Q$、$Q_c$、$\gamma$、$n_0$、$n_1$，「带速率的陷阱定理」里的 $\mathsf s$、$\mathsf s_n$、$\mathsf m_k$、$\mathsf v_k$、$\mathsf Q$ 与取自 J.5.16 第 7 节的 $\mathsf n$、$\mathsf K^{\mathsf s}_{0\succ j}$（无衬线字母，与本页的 $K$、$Q$ 无关），第 5 节的 $M$、$\Theta$、$\Upsilon_{\mathrm{IV}}$、$c_{\mathrm{sn}}(k)$、$\varrho^{(k)}_{\mathrm{crit}}$、$\varrho^{(k)}_{\mathfrak T}$ 与临界比的证明里的 $q_\circ$、$n_{\mathrm b}$、$n_{\mathrm u}$、$\vartheta_1,\vartheta_2$、$x^*(\vartheta)$、$\mathcal N_*$、$\varkappa$，序的定义及其后各段的 $r_1,r_2,r_3$、$\zeta_1,\zeta_2,\zeta_3$、$\boldsymbol\zeta$、态之间的 $\preceq$ 与 $\prec$（不是矩阵之间的 $\preceq$）、$\hat p_\vartheta$、$\mathcal F$、$\boldsymbol\pi(\vartheta)$、$\boldsymbol\pi_*$、$\vartheta_a,\vartheta_b$、$\mathcal D$、$\mathcal W_1,\mathcal W_2$、$\mathcal E$（与块 $W$、$D$ 无关）、$\sigma$、$\mathbf y=(y_1,y_2,y_3)$、$\tau$、$\mathcal H$ 与 $f$，「第三种的三个极限」证明里的 $\mathsf p$，「块的说法在 $c<\tfrac12$ 时」的 $\mathsf r$ 与 $\mathsf u$，第 6 节的混合参数 $\nu$，第 7 节的格数 $m$。J.5.18 第 4 节的 $k_1,k_2,k_3$ 与第 6 节的其余势函数本页不用。

## 族、一拍与两个量

**族与一拍（定义）。** 设 $k\ge2$。考虑 $(k+1)$ 格的实对称态

$$
\rho=\begin{pmatrix}A&B\\ B^{\!\top}&D\end{pmatrix},\qquad A=aI_k+bJ_k,\qquad B=g\,\mathbf 1,\qquad D=\delta .
$$

一拍是在格的基下以保留率 $c$ 去相干（非对角元乘以 $c$），再平方。族在一拍下封闭，不归一时

$$
h'=h^2+(k-1)c^2b^2+c^2g^2,\qquad b'=c\bigl(2hb+(k-2)cb^2+cg^2\bigr),\qquad g'=cg\bigl(h+(k-1)cb+\delta\bigr),\qquad \delta'=\delta^2+kc^2g^2 .
$$

一拍对 $(h,b,g,\delta)$ 二次齐次，归一与否不改 $q$，也不改两份的权重之比 $kh/\delta$。把第二份那一格变号可设 $g\ge0$。$k=4$ 就是 J.5.13 第 1 节的五槽族与它的一拍。

**这个族在哪里（解释）。** J.5 的态是两份各四格的 $8\times8$ 矩阵，J.5.13 的五槽族用第一份的四格与第二份的一格，由 J.5 的两份接法与带符号置换的门得到。$k\le4$ 时，把第一份放在四格中的 $k$ 格上、其余的格取零，就是两份模型里的态；零格在去相干与平方下都保持为零，所以本页的一拍就是那里轴标架的一拍。$k\ge5$ 时第一份放不进四格，这个族不在 J.5 的 $4+4$ 分法里：它只是同一种一拍作用在 $k+1$ 格上、按 $k$ 格与一格分份。$k=7$ 时是八格按 $7+1$ 分，与 J.5 的 $4+4$ 不同；本页 $k=7$ 的结论不是 J.5 两份模型的结论。

**半正定（手工推导）。** 特征多项式是 $(a-x)^{k-1}\bigl((\alpha-x)(\delta-x)-kg^2\bigr)$：在 $\mathbf 1^\perp$ 上（$k-1$ 维）$\rho$ 是 $a$，在 $\mathbf 1/\sqrt k$ 与第二份那一格张成的平面上是块

$$
W=\begin{pmatrix}\alpha&\sqrt k\,g\\ \sqrt k\,g&\delta\end{pmatrix},\qquad \alpha=h+(k-1)b .
$$

所以 $\rho\succeq0$ 当且仅当 $b\le h$（即 $a\ge0$）、$\alpha\ge0$、$\delta\ge0$ 与 $kg^2\le\alpha\delta$。$\delta\ge0$ 不能省：$\alpha=0$ 时 $kg^2\le\alpha\delta$ 只给出 $g=0$，不管 $\delta$ 的符号。下面常用的推论：$-\tfrac1{k-1}h\le b\le h$；$\alpha\le kh$，所以 $g^2\le h\delta$，$2g\le h+\delta$，且 $\delta\le h$ 时 $g\le h$。

**正性（手工推导）。** 记 $K=h+(k-1)cb+\delta$，于是 $g'=cgK$。设 $0<c<1$、态不是零。$b\ge0$ 时 $K\ge h+\delta>0$（$h=\delta=0$ 迫使零态）；$b<0$ 时 $h+(k-1)cb=\alpha+(k-1)(1-c)\lvert b\rvert>0$。所以 $K>0$，$g>0$ 推出 $g'>0$。$c=1$ 时 $K=\alpha+\delta\ge0$，$K=0$ 恰在 $\alpha=\delta=g=0$ 时出现（例如 $h=1$、$b=-\tfrac1{k-1}$、$g=\delta=0$）；这样的态 $\chi=0$，一拍之后 $d'=h'>0$。$g>0$ 时半正定给出 $\alpha,\delta>0$，对 $c=1$ 也有 $K>0$。

**两个量与四个象限。** 记 $d=h-\delta$ 与 $\chi=d+(k-1)(b-g)=\alpha-\delta-(k-1)g$。四个象限 $\mathrm I$ 至 $\mathrm{IV}$ 与 $\operatorname{int}\mathrm I,\operatorname{int}\mathrm{III}$ 照 J.5.18 第 1 节按 $(d,\chi)$ 的符号定义，$\mathrm I=\mathcal G_1$。对称线是 $\delta=h$、$b=g$（$d=\chi=0$，含角点），半正定要求 $-\tfrac1k\le x\le1$（取 $g\ge0$ 时是 $0\le x\le1$）；翻转的对称线是 $\delta=h$、$b=-g$，那里 $\chi=-2(k-1)g$，半正定要求 $-\tfrac1k\le x\le0$。取 $g\ge0$ 时 $\mathrm I\cap\mathrm{III}$ 恰是对称线，线外的态恰在一个象限里。$\tfrac1k\operatorname{Tr}A=h$，所以 $d\ge0$ 就是第一份的每一格不轻于第二份那一格。

**$\chi$ 与最大本征向量的权重（手工推导）。** $\upsilon_2^2$ 是块 $W$ 属于 $\lambda_W$ 的单位本征向量在第二份上的权重。由

$$
\bigl\langle(1,-\sqrt k),\,W(\sqrt k,1)\bigr\rangle=\sqrt k\,\chi=(\lambda_W-\lambda_W^-)\,(\upsilon_1-\sqrt k\,\upsilon_2)(\sqrt k\,\upsilon_1+\upsilon_2),
$$

只要 $\lambda_W>\lambda_W^-$，$\chi\ge0$ 就等价于 $\upsilon_2^2\le\tfrac1{k+1}$。$\lambda_W=\lambda_W^-$ 恰在 $g=0$、$\alpha=\delta$ 时出现，那时 $\chi=0$，而本征向量不唯一。

**用 $J$ 写（手工推导）。** 记 $J=\operatorname{diag}(I_k,-k)$，$\psi=(\mathbf 1;1)$，则

$$
d=\tfrac1k\operatorname{Tr}(\rho J),\qquad \chi=\tfrac1k\,\psi^{\!\top}\rho J\psi=\tfrac1{2k}\,\psi^{\!\top}(\rho J+J\rho)\psi,\qquad \psi^{\!\top}J\psi=0 .
$$

所以 $d\ge0$ 是 $\rho$ 在 $J$ 下的迹非负，$\chi\ge0$ 是同一个量沿 $J$ 的迷向向量 $\psi$ 取值非负。$k=4$ 时这里的 $J$、$\psi$ 是 J.5.18 第 7 节 (c) 的那两个限制在五格上。

**恒等式（手工推导）。** 由上面的一拍：

- (E1) $d'=(h+\delta)d+(k-1)c^2(b^2-g^2)=\bigl(h+\delta-c^2(b+g)\bigr)d+c^2(b+g)\chi$。
- (E2) $\chi'=K\bigl(d+(k-1)c(b-g)\bigr)=K\bigl((1-c)d+c\chi\bigr)$。
- (E3) $g>0$ 时，$\xi'=\xi+\dfrac{1-c}{c}\cdot\dfrac dg$。
- (E4) $\mathfrak s'=(h+\delta)\mathfrak s-(k-1)c^2(b-g)(b+g)$，$(b-g)'=c\bigl[(b-g)\bigl(2h+(k-2)cb-cg\bigr)-g\,\mathfrak s\bigr]$。
- (E5) $a'=h'-b'=(h-cb)^2$；$b<0$ 时它是 $(h+c\lvert b\rvert)^2$，$g$ 消掉。
- (E6) 在 $d=-(k-1)c(b-g)$ 上（即 $\chi'=0$ 的态上），$d'=(k-1)c(b-g)\bigl(c(b+g)-(h+\delta)\bigr)$。

(E3) 是 (E2) 除以 $g'=cgK$；其余是直接展开。把 (E1) 的第二种写法与 (E2) 合起来，

$$
\begin{pmatrix}d'\\ \chi'\end{pmatrix}=V\begin{pmatrix}d\\ \chi\end{pmatrix},\qquad V=\begin{pmatrix}h+\delta-c^2(b+g)&c^2(b+g)\\ (1-c)K&cK\end{pmatrix}.
$$

## 象限定理对每个 $k$ 成立

J.5.18 第 1 至 4 节的证明只用到上一节的恒等式、半正定的三条推论（$b\le h$，$2g\le h+\delta$，$\delta\le h$ 时 $g\le h$）与正性；这些对每个 $k\ge2$ 成立，所以那里的论证逐步适用，只有下表的常数随 $k$ 改。用到 $k\ge2$ 的地方只有 Q0（$k=1$ 时 $(k-2)cb^2<0$）与 $\alpha\le kh$。

| 位置 | $k=4$（J.5.18） | 一般的 $k$ |
| --- | --- | --- |
| Q0 的 $b'$ | $c(2hb+2cb^2+cg^2)$ | $c\bigl(2hb+(k-2)cb^2+cg^2\bigr)$ |
| Q3、Q4 里 $b-g$ 的系数 | $3$ 与 $\tfrac13$ | $k-1$ 与 $\tfrac1{k-1}$ |
| $\Upsilon$ 的定义域 | $[-\tfrac14,1]$ | $[-\tfrac1k,1]$ |
| 引理 L 的端点 | $b=-\tfrac13$ | $b=-\tfrac1{k-1}$ |
| 第三象限里 $\omega$ 的范围 | $(0,\tfrac13]$ | $(0,\tfrac1{k-1}]$ |
| B3 的推论 | $g<2(1+c)\,\omega h$ | $g<\bigl(2+(k-2)c\bigr)\omega h$ |
| B4 的分母 | $1+4c^2$ | $1+kc^2$ |
| B5 的分母 | $1+3c^2b^2+c^2g^2$ | $1+(k-1)c^2b^2+c^2g^2$ |
| 进入定理 (i) 的分界 | $q-1\ge6$，分母不超过 $4.002$，倍数不小于 $1.739$ | $q-1\ge2k$，分母不超过 $k+0.002$，倍数大于 $2$ |
| 第三种轨道的权重之比的极限 | $4$ | $k$ |

**引理 Q0 至 Q4（手工推导）。** 陈述与 J.5.18 第 1、2 节相同。Q0：$b\ge0$ 推出 $b'\ge0$，再设 $g>0$ 则 $b'\ge c^2g^2>0$，所以 $b\ge0$ 一直保持。Q3 (a) 的关键一步是 $\chi'\ge0$ 即 $(k-1)(b-g)\ge-d/c$，于是 $\lvert\chi\rvert\le\tfrac{1-c}cd$，常数与 $k$ 无关；(b) 对称，$\mathrm{IV}$ 里 $(k-1)(b-g)=\chi-d>\lvert d\rvert$。Q4 里 $g-b=(d-\chi)/(k-1)$，留在 $\mathrm{II}$ 要求 $(k-1)c^2(g_n^2-b_n^2)<(h_n+\delta_n)d_n$，同样压出 $g_n\to0$；收敛到不动点用的 $\Upsilon$ 见第 5 节，它在 $[-\tfrac1k,1]$ 上严格增，不动点只有有限个。

**引理 L（手工推导）。** 设 $0<c<1$。不在对称线上的态一拍之后也不在对称线上。证明同 J.5.18：$\chi'=0$、$d'=0$、$b\ne g$ 推出 $c(b+g)=h+\delta$；以 $h=1$ 归一，两式解出 $g=\dfrac{2+(k-2)cb}{kc}$、$\delta=\dfrac{(2-k)+2(k-1)cb}{k}$，而 $2g\le1+\delta$ 要求 $2-c+cb\bigl((k-2)-(k-1)c\bigr)\le0$。左边对 $b$ 线性，在 $b=1$ 处是 $(1-c)\bigl(2+(k-1)c\bigr)>0$，在 $b=-\tfrac1{k-1}$ 处是 $\dfrac{(k-1)c^2-(2k-3)c+2(k-1)}{k-1}$；分子的判别式是 $(2k-3)^2-8(k-1)^2=-4k^2+4k+1<0$，所以它恒正，左边在 $[-\tfrac1{k-1},1]$ 上为正，矛盾。∎ $c=1$ 时取等只在 $b=1$，那时 $g=\delta=1$，态在对称线上。

**引理 R（一拍；手工推导）。** 设 $0<c<1$。(a) 对任意 $b$，$\mathrm I$ 里不在对称线上的态一拍进入 $\operatorname{int}\mathrm I$。(b) $b\ge0$ 时，$\mathrm{III}$ 里不在对称线上的态一拍进入 $\operatorname{int}\mathrm{III}$。

证明 (a)。$(d,\chi)\ne(0,0)$ 与 $c<1$ 给出 $(1-c)d+c\chi>0$，由 (E2) 与正性 $\chi'>0$。$\lvert b\rvert\ge g$ 时，(E1) 第一种写法给出 $d'\ge(h+\delta)d$：$d>0$ 时已为正；$d=0$ 时 $\chi>0$ 给出 $b>g\ge0$，$d'=(k-1)c^2(b^2-g^2)>0$。$g>\lvert b\rvert$ 时，$\chi\ge0$ 给出 $d\ge(k-1)(g-b)>0$，又 $0<b+g<2g\le h+\delta$，由 (E1) 第二种写法 $d'\ge(1-c^2)(h+\delta)d>0$。证明 (b)。同理 $\chi'<0$。$\mathrm{III}$ 里 $h\le\delta$，$b\le h\le\tfrac12(h+\delta)$，$g\le\tfrac12(h+\delta)$，所以 (E1) 第二种写法第一项的系数不小于 $(1-c^2)(h+\delta)>0$：$d<0$ 时两项一负一非正，$d'<0$；$d=0$ 时 $\chi<0$，而 $b+g=0$ 会给出 $\chi=0$，所以 $b+g>0$，$d'=c^2(b+g)\chi<0$。∎

**象限定理（手工推导；第二种里“第二份胜出”一句见第 4 节）。** 设 $k\ge2$、$0<c<1$，态 $b\ge0$、$g>0$、不在对称线上，只用本页的一拍。轨道恰属下面三种之一。

1. 某一拍进入 $\mathrm I$，那时不在对称线上；此后第一份胜出（第 3 节）。
2. 某一拍进入 $\mathrm{III}$，那时不在两条线上；此后在有限拍内进入 $\mathfrak T$，那时也不在两条线上；此后第二份胜出（第 4 节的陷阱定理）。
3. 永远停在 $\mathrm{II}$，或永远停在 $\mathrm{IV}$。这时归一的态收敛到对称线上的一点 $(1,x^*,x^*,1)$，$\Upsilon(x^*)=x^*$，轨道永不落到线上；$q_n\to1$，权重之比趋于 $k$，两份都不胜出。极限：$0<c<c_{\mathrm{sn}}(k)$ 时只有角点（第 5 节「角点」）；$c=c_{\mathrm{sn}}(k)$ 时角点与二重不动点 $x=\tfrac{k-1}{2k}$ 都出现，$c_{\mathrm{sn}}(k)<c<\tfrac12$ 时角点、$x_+$、$x_-$ 三个都出现（第 5 节「第三种的三个极限」，另用到稳定流形定理，$c=c_{\mathrm{sn}}(k)$ 时还用到强稳定流形定理）；$\tfrac12\le c<1$ 时只有 $x_+$，对每个 $k\ge2$（第 5 节「角点」，手工推导）。哪些初态去哪个极限：其余的 $c$ 上只有一个极限，$c_{\mathrm{sn}}(k)\le c<\tfrac12$ 时第 5 节「极限的判别」给出完整的判别（手工推导）。

证明同 J.5.18 第 2 节：由 Q0、正性与引理 L，$b_n\ge0$、$g_n>0$，轨道永不落到两条线上；Q1、Q2 使 $\mathrm I$ 与 $\mathrm{III}\cap\{b\ge0\}$ 吸收，Q3 排除 $\mathrm{II}$、$\mathrm{IV}$ 之间的一拍互跳；第三种是 Q4，第二种是下面的进入定理。权重之比是 $k/q$。∎

**存在定理（手工推导；见证态的正性另以符号化简核对）。** 对每个 $k\ge2$ 与每个 $0<c<1$，族里有 $b\ge0$、$g>0$ 的态永远停在 $\mathrm{II}$，也有 $b\ge0$、$g>0$ 的态永远停在 $\mathrm{IV}$。

证明照 J.5.18 第 3 节。以 $h=1$ 归一，$\mathcal S_{\mathrm{II}}=\{0\le b\le1,\ g>0,\ kg^2\le(1+(k-1)b)\delta,\ \delta<1,\ \chi<0\}$ 与把 $\delta<1$、$\chi<0$ 换成 $\delta>1$、$\chi>0$ 的 $\mathcal S_{\mathrm{IV}}$ 都凸；$\mathcal B_{\mathrm I}$、$\mathcal B_{\mathrm{III}}$ 在其中相对开，由 Q1、Q2 与引理 L 不交。只需每个集合里各有一拍进入 $\operatorname{int}\mathrm I$ 与一拍进入 $\operatorname{int}\mathrm{III}$ 的态。J.5.18 的见证态不能照搬：第一个相干取满（$4g^2=\delta$），$k>4$ 时违反半正定 $kg^2\le\alpha\delta$，而且它的 $g$ 是无理数；第四个的 $b-g=\tfrac1{600}c(1+c)$ 不随 $k$ 缩小，$k\ge7$ 时 $(1-c)d+c\chi>0$，一拍进不了 $\operatorname{int}\mathrm{III}$（$k=2$、$c>\tfrac15$ 时它甚至不在 $\mathrm{IV}$ 里）；下面四个是随 $k$ 取的有理态（$h=1$）。

| 见证态 | $(b,g,\delta)$ | 所在象限 | 一拍之后 |
| --- | --- | --- | --- |
| 第一个 | $\bigl(0,\ \tfrac1{2k},\ 1-\tfrac{c^2}{16k^2}\bigr)$ | $\mathrm{II}$ | $\operatorname{int}\mathrm{III}$ |
| 第二个 | $\bigl(0,\ \tfrac1{4k},\ 1-\tfrac{(k-1)(1+c)}{8k}\bigr)$ | $\mathrm{II}$ | $\operatorname{int}\mathrm I$ |
| 第三个 | $\bigl(\tfrac12,\ \tfrac14,\ 1+\tfrac{c^2}{32}\bigr)$ | $\mathrm{IV}$ | $\operatorname{int}\mathrm I$ |
| 第四个 | $\bigl(\tfrac{c^2}{100k}+\tfrac{(1+c)c}{200k(k-1)},\ \tfrac{c^2}{100k},\ 1+\tfrac{c^2}{100k}\bigr)$ | $\mathrm{IV}$ | $\operatorname{int}\mathrm{III}$ |

第一个：$\chi=\tfrac{c^2}{16k^2}-\tfrac{k-1}{2k}<0$，$(1-c)d+c\chi=\tfrac{c^2}{16k^2}-\tfrac{(k-1)c}{2k}<0$，$d'\le\tfrac{c^2}{8k^2}-\tfrac{(k-1)c^2}{4k^2}=\tfrac{c^2(3-2k)}{8k^2}<0$。第二个：$d=\tfrac{(k-1)(1+c)}{8k}$，$\chi=-\tfrac{(k-1)(1-c)}{8k}<0$，$(1-c)d+c\chi=\tfrac{(k-1)(1-c)}{8k}>0$，$d'>0$。第三个：$d=-\tfrac{c^2}{32}$，$\chi>0$，$(1-c)d+c\chi>0$，$d'=c^2\bigl(\tfrac{3(k-1)}{16}-\tfrac1{32}(2+\tfrac{c^2}{32})\bigr)>0$。第四个：$d=-\tfrac{c^2}{100k}$，$\chi=\tfrac{(1-c)c}{200k}>0$，$(1-c)d+c\chi=-\tfrac{(1-c)c^2}{200k}<0$，$d'<0$。半正定的余量、象限与一拍之后的符号，另以 $k-2\ge0$ 与 $c/(1-c)>0$ 为变量化简：每个因子的系数都为正，所以对每个 $k\ge2$、$0<c<1$ 成立。连通集不能被两个不交的非空相对开集覆盖，所以 $\mathcal S_{\mathrm{II}}$ 里有既不在 $\mathcal B_{\mathrm I}$ 也不在 $\mathcal B_{\mathrm{III}}$ 的态，由象限定理与 Q3 它永远停在 $\mathrm{II}$；$\mathrm{IV}$ 同理。∎ J.5.18 的第三个见证态取 $\delta=1+\tfrac{c^2}8$，$k=2$ 时 $d'=c^2\bigl(\tfrac3{16}-\tfrac14-\tfrac{c^2}{64}\bigr)<0$，不进入 $\operatorname{int}\mathrm I$，所以这里改成 $\tfrac{c^2}{32}$。

**进入定理（手工推导；“第二份胜出”见第 4 节）。** 设 $0<c<1$，态 $b\ge0$，在 $\mathrm{III}$ 里而不在对称线上。(i) $g>0$ 时，轨道在有限拍内进入 $\mathfrak T$，那时不在两条线上；此后第二份胜出（第 4 节的陷阱定理）。(ii) $g=0$ 时，除非 $b=0$（那时已在 $\mathfrak T$ 里），轨道永不进入 $\mathfrak T$，但 $q_n\to\infty$，第二份胜出。

证明照 J.5.18 第 4 节，B1 至 B5 换成上表的常数。B2 的 $\omega'\le c\,\omega$ 用 $\omega\le\tfrac1{k-1}$：代入 $b=g+\omega\mathfrak s$ 后要比较的左边是 $\omega\mathfrak s\bigl[(k-2)c\omega+(k-1)c^2\omega^2\bigr]+g\bigl[(k-3)c\omega+2(k-1)c^2\omega^2-1\bigr]$，第一个括号不超过 $\tfrac{c(k-2+c)}{k-1}<1$，第二个对 $\omega$ 凸，两端是 $-1$ 与 $\tfrac{(k-3)c+2c^2-(k-1)}{k-1}<0$。(i) 的末段：$q-1\ge2k$ 时 B5 的分子不小于 $q-1+0.96$、分母不超过 $k+0.002$，倍数不小于 $\tfrac{2k+0.96}{k+0.002}>2$；$q-1\le2k$ 时 $b\le g+2k\omega\to0$，倍数趋于 $2$。分界取 $2k$ 在 $k=4$ 时比 J.5.18 的 $6$ 大，两者都可以。(ii)：$q'=q^2/\bigl(1+(k-1)c^2b^2\bigr)$，$\mathrm{III}$ 里 $q\ge1+(k-1)b$，以下同 J.5.18。∎
**$b<0$ 的轨道（手工推导；鞍点的稳定曲面另用到稳定流形定理）。** J.5.18 第 5 节的命题 C1、C2、C3，C4 的 (i) 至 (iv)，C5 与推论按下面的陈述对每个 $k\ge2$ 成立：常数照下表替换，证明只有下面写出的几步不同，其余同 J.5.18 第 5 节。那里的 $d$、$e$ 是这里的 $-\mathfrak s$、$-\mathfrak e$。C4 的 (v) 里翻转的线上 $x_-$ 处横向排斥这一条，对每个 $k$ 见第 5 节「横向的乘子」。下表与下面的证明以 $h=1$ 归一；$\tfrac12<c<1$ 时记 $b_-$ 为 $(k-1)c^2b^2-(k-2)c^2b+(1-2c)=0$ 的负根，$q^*=1+(k-1)c^2b_-^2$；记 $\Psi_k$ 为面 $g=0$ 上 $\lvert b\rvert$ 的一拍。这一部分用到第 3 节的 $\mathcal G_2$、第 4 节的陷阱定理与第 5 节的 $\Upsilon$、角点处的雅可比矩阵和横向的乘子，那三节的证明都不用这一部分。

| 位置 | $k=4$（J.5.18） | 一般的 $k$ |
| --- | --- | --- |
| C1 的界 | $q<1+\lvert b\rvert\le\tfrac43$ | $q<1+\lvert b\rvert\le\tfrac k{k-1}$ |
| 翻转的对称线上的 $\xi$ | $-6$ | $-2(k-1)$ |
| 面 $g=0$ 上 $\lvert b\rvert$ 的一拍 | $2c\lvert b\rvert(1-c\lvert b\rvert)/(1+3c^2b^2)$ | $\Psi_k(\lvert b\rvert)=c\lvert b\rvert\bigl(2-(k-2)c\lvert b\rvert\bigr)/\bigl(1+(k-1)c^2b^2\bigr)$ |
| 鞍点的方程（$\lvert b\rvert$） | $3c^2b^2+2c^2\lvert b\rvert=2c-1$ | $(k-1)c^2b^2+(k-2)c^2\lvert b\rvert=2c-1$ |
| 前一类的权重之比 | $(3,4)$ | $(k-1,k)$ |

设 $k\ge2$、$0<c<1$，初态 $g_0>0$，$b_n<0$ 对每个 $n$ 成立，只用本页的一拍；由正性每一拍 $g_n>0$。C1：$\delta_n<a_n$，所以 $q_n<1+\lvert b_n\rvert\le\tfrac k{k-1}$，权重之比大于 $k-1$，第二份不胜出。C2：$0<c\le\tfrac12$ 时第一份胜出，或者归一的态收敛到 $I_{k+1}/(k+1)$。C4：记 $\mathfrak e=g+b$（$b<0$ 时就是 $g-\lvert b\rvert$），对每个态（未归一）

$$
\mathfrak s'=(h+\delta)\,\mathfrak s+(k-1)c^2(g-b)\,\mathfrak e,\qquad \mathfrak e'=c\,g\,\mathfrak s+c\bigl(2h+c\,(g+(k-2)b)\bigr)\mathfrak e .
$$

第一条就是 (E4)。$b<0<g$ 的半正定的态上四个系数都为正，系数的行列式也为正。于是对 $g_0>0$ 的初态，只要 $b$ 还是负的：

- (i) $\mathfrak s\le0$、$\mathfrak e\le0$（即 $q\le1$、$g\le\lvert b\rvert$）而不在翻转的对称线上的态，第一份胜出。
- (ii) $\mathfrak s\ge0$、$\mathfrak e\ge0$ 而不在翻转的对称线上的态，在有限拍内变成 $b\ge0$。
- (iii) $\mathfrak s<0<\mathfrak e$ 的态一拍之后不满足 $\mathfrak e<0<\mathfrak s$；$\mathfrak e<0<\mathfrak s$ 的态一拍之后不满足 $\mathfrak s<0<\mathfrak e$。
- (iv) 所以 $b$ 一直为负、第一份不胜出而不在翻转的对称线上的初态分成两类：每一拍都有 $\mathfrak e<0<\mathfrak s$（$q>1$、$g<\lvert b\rvert$；前一类，权重之比每一拍都在 $(k-1,k)$ 里），或者每一拍都有 $\mathfrak s<0<\mathfrak e$（$q<1$、$g>\lvert b\rvert$；后一类，权重之比每一拍都大于 $k$）。反过来，$b$ 一直为负、每一拍都有 $\mathfrak e<0<\mathfrak s$ 的初态两份都不胜出。

C5：两类都有 $g_n\to0$。后一类还有 $b_n\to0$，归一的态收敛到 $I_{k+1}/(k+1)$；$\tfrac12<c<1$ 时后一类是空的。前一类：$\tfrac12<c<1$ 时归一的态收敛到 $(b_-,0,q^*)$，$0<c\le\tfrac12$ 时收敛到 $I_{k+1}/(k+1)$。C3：$\tfrac12<c<1$ 时 $(b_-,0,q^*)$ 是面 $g=0$ 上的不动点，$-\tfrac1{k-1}<b_-<0$，$1<q^*<\tfrac k{k-1}$，归一的一拍在这一点的三个乘子是两个在 $(0,1)$ 里的数与 $2$，所以它是鞍点；它的二维局部稳定曲面上有 $g>0$ 的态，这些态 $b_n<0$、$q_n\to q^*$，两份都不胜出。推论：$\tfrac12<c<1$ 时，$g_0>0$、$b$ 一直为负而第一份不胜出的初态恰有两种：翻转的对称线上的态（$q\equiv1$，权重之比恒为 $k$），与归一的轨道收敛到鞍点 $(b_-,0,q^*)$ 的态（每一拍权重之比在 $(k-1,k)$ 里，极限是 $k/q^*<k$）；两种都不是空的，权重之比不超过 $k$，等号只在翻转的对称线上。$g_0>0$、$b_0<0$ 的其余初态要么第一份胜出，要么在有限拍内变成 $b\ge0$，此后归象限定理。$0<c\le\tfrac12$ 时，$g_0>0$、$b$ 一直为负而第一份不胜出的初态归一之后都收敛到 $I_{k+1}/(k+1)$，翻转的对称线上的态也是。

证明（C1 至 C4）。以 $h=1$ 归一，记 $\beta=\lvert b\rvert$；半正定给出 $\beta\le\tfrac1{k-1}$ 与 $kg^2\le\bigl(1-(k-1)\beta\bigr)q\le q$。C1：用 $a'=(1+c\beta)^2$ 与 $\delta'\ge\delta^2$ 的那一半同 J.5.18。另一半里 $b'<0$ 恰是 $cg^2<\beta\bigl(2-(k-2)c\beta\bigr)$，所以 $g^2/\beta<2/c$，并且 $h'=1+(k-1)c^2\beta^2+c^2g^2<(1+c\beta)^2\le\bigl(\tfrac k{k-1}\bigr)^2\le4$；又 $\beta'\le2c\beta/h'$，$g'=cg\bigl(1-(k-1)c\beta+q\bigr)/h'\ge cgq/h'$（$(k-1)c\beta\le c<1$），所以 $(g^2/\beta)'\ge(g^2/\beta)\cdot cq^2/(2h')\ge(g^2/\beta)\cdot\tfrac18cq^2$，以下同 J.5.18。C2：$\beta'\le2c\beta/\bigl(1+(k-1)c^2\beta^2\bigr)$，$c<\tfrac12$ 时 $\beta_n$ 按几何级数趋于 $0$，$c=\tfrac12$ 时 $\beta'\le\beta/\bigl(1+\tfrac{k-1}4\beta^2\bigr)$，单调减的极限只能是 $0$；$g_n^2<2\beta_n/c\to0$；J.5.18 的 $4c^2g^2$ 换成 $kc^2g^2$（$q'=(q^2+kc^2g^2)/h'$），其余相同。C4 的系数：$h+\delta$、$(k-1)c^2(g-b)$ 与 $cg$ 为正，第四个是 $c$ 乘以 $2+c\bigl(g-(k-2)\beta\bigr)\ge2-\tfrac{k-2}{k-1}>0$。行列式除以 $c$ 是 $(1+q)\bigl(2+cg-(k-2)c\beta\bigr)-(k-1)c^2g(g+\beta)$，用三条不等式：$(k-2)c\beta\le\tfrac{k-2}{k-1}$，所以 $2-(k-2)c\beta\ge\tfrac k{k-1}$；$(k-1)c^2g\beta\le c^2g$（$\beta\le\tfrac1{k-1}$）；$(k-1)c^2g^2\le\tfrac{k-1}kc^2q\le\tfrac{k-1}kq$（半正定）。所以它不小于 $\tfrac k{k-1}(1+q)+cg(1+q-c)-\tfrac{k-1}kq$，而 $\tfrac k{k-1}>\tfrac{k-1}k$、$1+q-c>0$，所以为正。

(i)：$g\le\beta$ 与 $\mathfrak s\le0$ 给出 $g^2\le\beta^2\le\beta(\beta-\mathfrak s)=\lvert b\rvert(a-\delta)$，连同 $\delta\le h$，态在 $\mathcal G_2$ 里，由第 3 节第一份胜出。边界 $\mathfrak s=0$（$q=1$）上 $\mathcal G_2$ 的那条递推不给出下降，第 3 节在那里另走一拍：这时 $\mathfrak e<0$（$\mathfrak s=\mathfrak e=0$ 是翻转的对称线），第一条恒等式给出 $\mathfrak s'=(k-1)c^2(g+\beta)\mathfrak e<0$，一拍之后 $q<1$。(ii)：$\mathfrak s\ge0$、$\mathfrak e\ge0$ 就是 $\delta\ge h$、$g\ge\lvert b\rvert$，态在 $\mathfrak T$ 里（边界 $\mathfrak s=0<\mathfrak e$ 也在陷阱定理的范围里）；$b<0\le g$ 时它不在对称线上，又不在翻转的对称线上，由第 4 节的陷阱定理 $q_n\to\infty$；若 $b$ 一直为负，这与 C1 的 $q_n<\tfrac k{k-1}$ 矛盾。J.5.18 在这里用每拍的倍率：$\mathfrak s$ 每拍至少乘以 $2/h'$，而 $b'<0$ 时只有 $h'<(1+c\beta)^2\le\bigl(\tfrac k{k-1}\bigr)^2$，倍率的下界是 $2(k-1)^2/k^2$：$k=4$ 时是 $\tfrac98$，$k=3$ 时是 $\tfrac89$，$k=2$ 时是 $\tfrac12$，后两者小于 $1$，所以这里改用陷阱定理。(iii)、(iv) 同 J.5.18（行列式不为零，所以 $\mathfrak s=\mathfrak e=0$ 只能来自 $\mathfrak s=\mathfrak e=0$）；前一类 $1<q<1+\beta\le\tfrac k{k-1}$，所以权重之比 $k/q$ 在 $(k-1,k)$ 里。

证明（C5、C3 与推论）。由 $\chi=d+(k-1)(b-g)$，$\xi+2(k-1)=\bigl(d+(k-1)\mathfrak e\bigr)/g$：前一类 $d<0$、$\mathfrak e<0$，所以 $\xi_n<-2(k-1)$，由 (E3) $\xi_n$ 严格减；后一类 $d>0$、$\mathfrak e>0$，所以 $\xi_n>-2(k-1)$，$\xi_n$ 严格增；翻转的对称线上 $g>0$ 的态 $\xi=-2(k-1)$。轨道留在紧集 $\beta\le\tfrac1{k-1}$、$kg^2\le q$、$0\le q\le\tfrac k{k-1}$ 里，归一的一拍在那里连续（$h'\ge1$）。聚点里若有 $g>0$ 的点 $p$，$\xi$ 在 $p$ 处连续，所以 $\lim\xi_n=\xi(p)$ 有限；$\lim\xi_n=\pm\infty$ 时没有这样的点，聚点都在 $g=0$ 上。有这样的点时同 J.5.18 命题 C5 (i)：由 (E3) $d(p)=0$，对 $p$ 的像也是，由第一条恒等式与 $g+\beta>0$ 得 $\mathfrak e(p)=0$，$p$ 在翻转的对称线上，$\xi(p)=-2(k-1)$，而前一类 $\lim\xi_n<\xi_0<-2(k-1)$、后一类 $\lim\xi_n>\xi_0>-2(k-1)$，矛盾。所以 $g_n\to0$。后一类：聚点上 $\beta\le g=0$，所以 $b_n\to0$；$q'\le q^2+kc^2g^2$，从某一拍起 $kc^2g_n^2\le\tfrac18$。此后若某一拍 $q\le\tfrac12$，以后每拍 $q\le\tfrac38$，$q_n$ 的上极限不超过它自己的平方，只能是 $0$，第一份胜出，与假设矛盾；所以此后 $q_n>\tfrac12$，聚点在线段 $\{(0,0,q):\tfrac12\le q\le1\}$ 上，那里一拍是 $q\mapsto q^2$，$q$ 最小的聚点的像仍是聚点，所以这个最小值只能是 $1$，归一的态收敛到 $I_{k+1}/(k+1)$。$\tfrac12<c<1$ 时 $I_{k+1}/(k+1)$ 处的雅可比矩阵是 $\operatorname{diag}(2c,2c,2)$（第 5 节），三个乘子都大于 $1$，而轨道的 $g_n>0$，永不等于这一点；同 J.5.18，它不收敛到 $I_{k+1}/(k+1)$，所以后一类是空的。

前一类：聚点在 $\{g=0,\ 0\le\beta\le\tfrac1{k-1},\ 1\le q\le1+\beta\}$ 里。面 $g=0$ 上一拍是 $\beta'=\Psi_k(\beta)$、$q'=q^2/\bigl(1+(k-1)c^2\beta^2\bigr)$；$\Psi_k$ 的导数的分子是 $2c(1+c\beta)\bigl(1-(k-1)c\beta\bigr)\ge2c(1-c)>0$，所以 $\Psi_k$ 在 $[0,\tfrac1{k-1}]$ 上严格增，而 $\Psi_k(\beta)-\beta=-\beta\bigl((k-1)c^2\beta^2+(k-2)c^2\beta-(2c-1)\bigr)/\bigl(1+(k-1)c^2\beta^2\bigr)$。$0<c\le\tfrac12$ 时 $\beta>0$ 推出 $\Psi_k(\beta)<\beta$，同 J.5.18，聚点只有 $I_{k+1}/(k+1)$。$\tfrac12<c<1$ 时括号里的二次式在 $\beta\ge0$ 上增，在 $0$ 处是 $1-2c<0$，在 $\tfrac1{k-1}$ 处是 $(1-c)^2>0$，所以 $\Psi_k$ 在 $(0,\tfrac1{k-1}]$ 里的不动点只有 $\beta_-=\lvert b_-\rvert<\tfrac1{k-1}$，$\Psi_k(\beta)-\beta$ 在它左边为正、右边为负；$q^*=1+(k-1)c^2\beta_-^2<\tfrac k{k-1}$。J.5.18 排除 $I_{k+1}/(k+1)$ 是聚点的回溯论证要用到“$I_{k+1}/(k+1)$ 只是它自己的像”：$g'=cgK$ 而 $K=1-(k-1)c\beta+q\ge1-c+q>0$，所以 $g'=0$ 推出 $g=0$；这时 $b'=-c\beta\bigl(2-(k-2)c\beta\bigr)$，它在 $0\le\beta\le\tfrac1{k-1}$ 上只在 $\beta=0$ 为零（另一个根 $\tfrac2{(k-2)c}$ 大于 $\tfrac1{k-1}$，$k=2$ 时没有另一个根）；再由 $q^2=1$ 得 $q=1$。其余同 J.5.18，聚点只有 $(b_-,0,q^*)$。

C3：鞍点处 $1-b_->0$、$1+(k-1)b_->0$、$q^*>0=kg^2$，半正定的条件严格成立。雅可比矩阵在 $(b,g,q)$ 里是下三角的（同 J.5.18 命题 C3），对角元是 $\Psi_k'(\beta_-)$、$c\bigl(1-(k-1)c\beta_-+q^*\bigr)/q^*$ 与 $2$。第一个为正（导数的分子为正）；$\Psi_k'(\beta_-)-1$ 是 $\Psi_k(\beta)-\beta$ 在 $\beta_-$ 处的导数，由上面的式子与二次式在 $\beta_-$ 处为零，它等于 $-\beta_-$ 乘以二次式在 $\beta_-$ 处的导数、再除以 $1+(k-1)c^2\beta_-^2$，为负。第二个为正（$1-(k-1)c\beta_-\ge1-c$）；由不动点方程，$q^*=2c-(k-2)c^2\beta_-$，于是 $q^*-c\bigl(1-(k-1)c\beta_-+q^*\bigr)=c^2\beta_-\bigl(1-(k-1)c\beta_-\bigr)>0$，所以它小于 $1$。其余同 J.5.18 命题 C3，用到稳定流形定理（文献结果，未在本书形式化）。推论：翻转的对称线在一拍下不变，线上 $q\equiv1$，权重之比是 $k$；线上 $b$ 的一拍是第 5 节的 $\Upsilon$，与 $b$ 同号，所以线上 $b$ 一直为负。$\tfrac12<c<1$ 时其余由 C4 (iv)、C5 与 C3，同 J.5.18。$0<c\le\tfrac12$ 时线上 $\beta'=c\beta\bigl(2-(k-1)c\beta\bigr)/(1+kc^2\beta^2)$，$\beta'<\beta$ 等价于 $2c-1<(k-1)c^2\beta+kc^2\beta^2$，对 $\beta>0$ 成立，所以 $\beta_n$ 单调减到这个映射的不动点，只能是 $0$；线上 $g=\beta$、$q\equiv1$，态收敛到 $I_{k+1}/(k+1)$。线外的态由 C4 (iv)、C5 与 C2。∎

## 门槛 $\tfrac1{k+1}$

**$\mathcal G_1$ 里线外的态第一份胜出（手工推导）。** 设 $0<c<1$。$\mathcal G_1=\mathrm I$ 里不在对称线上的态（$b$ 可正可负）第一份胜出。证明照 J.5.13 第 1 节 (ii) 的七步，改动如下。第二步：$\varpi=\upsilon_2/\upsilon_1=\sqrt k\,g/(\lambda_W-\delta)$；去相干之后的块是 $W_c=cW+(1-c)\operatorname{diag}(h,\delta)$，由瑞利商，$\lambda_{W_c}-\delta\ge c(\lambda_W-\delta)+(1-c)\upsilon_1^2d$，而 $\mathcal G_1$ 里 $\upsilon_1^2\ge\tfrac k{k+1}$、$\lambda_W-\delta\le\alpha\le kh$，所以 $\varpi'\le\varpi/\bigl(1+(1-c)(1-q)/((k+1)c)\bigr)$。第三步：$\sqrt k\,g\le kh\varpi$，$q'\le q^2+k^2c^2\varpi^2$。第五步：紧集是 $[-\tfrac1{k-1},1]\times[0,1]\times[0,1]$，极限点上 $d=0$、$b-g=\chi/(k-1)\ge0$，而 $0=d'=(k-1)c^2(b+g)(b-g)$ 给出 $b=g$。第六步用第 5 节的 $\Upsilon$。第七步：$V$ 趋于 $L(x^*)/(1+kc^2x^{*2})$，其中

$$
L(x)=\begin{pmatrix}2-2c^2x&2c^2x\\ (1-c)\bigl(2+(k-1)cx\bigr)&c\bigl(2+(k-1)cx\bigr)\end{pmatrix};
$$

不动点上 $1+kc^2x^2=c\bigl(2+(k-1)cx\bigr)$，而 $\det\bigl(c(2+(k-1)cx)I-L(x)\bigr)=-2c^2x(1-c)\bigl(2+(k-1)cx\bigr)<0$（$x>0$），所以佩龙根大于 $1$；$x^*=0$ 时 $d$ 的倍数趋于 $2$。∎

**每拍的倍率（手工推导）。** 设 $(k+2)c^2<1$。$\mathcal G_1$ 里 $d>0$、$\delta>0$ 的态有 $\Phi_{\mathrm{lo}}'\ge m_{\mathrm{lo}}\Phi_{\mathrm{lo}}$，$m_{\mathrm{lo}}=\tfrac{2(1-c^2)}{1+kc^2}>1$。证明（$h=1$）：$b+g\ge0$ 时 (E1) 第二种写法与 $\chi\ge0$ 给出 $d'\ge(1+\delta-2c^2)d$；$b+g<0$ 时 $\lvert b\rvert>g$，第一种写法给出 $d'\ge(1+\delta)d$；$g^2\le\delta$ 给出 $\delta'\le\delta(\delta+kc^2)$。比值 $\tfrac{1+\delta-2c^2}{\delta+kc^2}$ 对 $\delta$ 的导数与 $(k+2)c^2-1$ 同号，在 $0<\delta\le1$ 上最小值在 $\delta=1$ 取到，就是 $m_{\mathrm{lo}}$，而 $m_{\mathrm{lo}}>1$ 恰是 $(k+2)c^2<1$。由 $\Phi_{\mathrm{lo}}=(1-q)/q$，$q_n\le1/(1+m_{\mathrm{lo}}^n\Phi_{\mathrm{lo},0})$；$d=0$ 的态先走一拍；$\delta=0$ 时 $q$ 恒为零。$k=4$ 时这是 J.5.18 第 6 节第一段的倍率；$k=7$ 时条件是 $c<\tfrac13$，例如 $c=\tfrac3{10}$ 时 $m_{\mathrm{lo}}=\tfrac{182}{163}$。J.5.18 那里的判据 $u<u_*$ 属于 J.5 的两份模型，一般的 $k$ 不用它。

**$\mathcal G_2$（手工推导）。** J.5.13 第 1 节的 $\mathcal G_2=\{b\le0,\ \delta\le h,\ g^2\le\lvert b\rvert(a-\delta)\}$ 就是 $\{\delta\le h\}\cap\{aI_2\succeq W\}$（$aI_2-W$ 的对角元是 $-kb$ 与 $a-\delta$，行列式是 $k\bigl(\lvert b\rvert(a-\delta)-g^2\bigr)$），对每个 $k\ge2$、$0<c\le1$ 前向不变：去相干之后 $W_c\preceq(h-cb)I_2$，平方之后 $W'\preceq a'I_2$；$b^2-g^2\ge-\lvert b\rvert d$ 给出 $d'\ge\bigl(h+\delta-(k-1)c^2\lvert b\rvert\bigr)d\ge0$。以 $h=1$、$b=-\beta$ 读，$\delta'-qh'=-q(1-q)+c^2\bigl(g^2(k-q)-(k-1)\beta^2q\bigr)$；$q\le k\beta$ 时用半正定 $g^2\le(1-(k-1)\beta)q/k$，$q>k\beta$ 时用 $\mathcal G_2$ 的条件，两种都给出 $\delta'-qh'\le-(1-c^2)q(1-q)$。又 $h'\le\bar h_k=1+\tfrac1{k-1}+\tfrac1k\le\tfrac52$，所以

$$
q'\le q-\frac{(1-c^2)\,q(1-q)}{\bar h_k},
$$

于是 $0<c<1$ 时 $q<1$ 的态有 $q_n\to0$，第一份胜出。$q=1$ 时这条不等式不给出下降：翻转的对称线整条在 $\mathcal G_2$ 里，其上 $q\equiv1$，两份都不胜出。$\mathcal G_2$ 里 $q=1$ 而不在这条线上的态有 $g<\lvert b\rvert$（那里 $a-\delta=\lvert b\rvert$，$\mathcal G_2$ 的条件是 $g^2\le b^2$，等号恰在线上），由 (E4)，$\mathfrak s'=(k-1)c^2(g^2-b^2)<0$，一拍之后 $q<1$。所以 $0<c<1$ 时 $\mathcal G_2$ 里不在翻转的对称线上的态第一份都胜出。$k=4$ 时 J.5.13 用的是 $h'<2$。

**门槛定理，块的说法（手工推导）。** 设 $k\ge2$、$0<c<1$。若块 $W$ 的最大本征值是单根，它的单位本征向量在第二份上的权重 $\upsilon_2^2<\tfrac1{k+1}$，且 $d\ge0$，则第一份胜出。证明：由第 1 节，$\chi>0$，态在 $\mathcal G_1$ 里而不在两条线上（对称线上 $\chi=0$，翻转的线上 $\chi\le0$），由本节第一段第一份胜出。∎

**单根的要求与 $\tfrac1{k+1}$ 都不能放宽（手工推导）。** 单根的要求：$g=0$、$\alpha=\delta$ 时 $W=\delta I_2$，可以取权重为零的本征向量；$d=0$ 时这就是角点 $I_{k+1}/(k+1)$，它在对称线上，两份都不胜出。所以这一条应读作“每个最大本征向量的权重都小于 $\tfrac1{k+1}$”。$\tfrac1{k+1}$ 不能改大：对称线上 $b>0$ 的态有 $W(\sqrt k,1)^{\!\top}=(h+kb)(\sqrt k,1)^{\!\top}$，另一个本征值是 $a<h+kb$，所以最大本征值是单根，权重恰是 $\tfrac1{k+1}$，$d=0$，权重之比恒为 $k$。即使另要求 $d>0$，对每个 $0<c<1$ 也不能改大。$\tfrac12\le c<1$ 时：存在定理里永远停在 $\mathrm{II}$ 的轨道有 $d_n>0$、$\chi_n<0$，权重大于 $\tfrac1{k+1}$；由引理 Q4 与第 5 节「角点」（这时第三种的极限是 $x_+$），归一的态收敛到对称线上的 $(1,x_+,x_+,1)$，$x_+>0$，那里最大本征值是单根、权重是 $\tfrac1{k+1}$，由连续性权重趋于 $\tfrac1{k+1}$；这些态都不胜出，所以对每个 $t>\tfrac1{k+1}$ 都有 $d>0$、权重小于 $t$ 而不胜出的态。$0<c<\tfrac12$ 时另用到稳定流形定理，见第 5 节「块的说法在 $c<\tfrac12$ 时」。

**门槛定理，$U$ 的说法（手工推导）。** 设 $k\ge2$、$0<c<1$，$U=\delta/\Lambda$。$U<\tfrac1{k+1}$ 推出第一份胜出，$\tfrac1{k+1}$ 不能改大。证明：$\Lambda=\max(a,\lambda_W)$。(i) $\lambda_W\ge a$：$(k+1)\delta<\lambda_W\le\alpha+\delta$，所以 $k\delta<\alpha\le kh$，$d>0$，且 $\alpha\ne\delta$，$\lambda_W>\lambda_W^-$；由 J.5.18 第 7 节 (a)（证明只用分块与半正定，对任何格数成立），每个最大本征向量在第二份上的权重不超过 $\delta/\Lambda=U<\tfrac1{k+1}$，由块的说法第一份胜出。(ii) $a>\lambda_W$：$W\preceq aI_2$ 给出 $b\le0$，$\alpha\ge0$ 给出 $\lvert b\rvert\le a/k$，所以 $h\ge\tfrac{k-1}ka$；$\delta<\tfrac a{k+1}\le\tfrac{k-1}ka\le h$（用到 $k\le k^2-1$），所以 $q<1$，态在 $\mathcal G_2$ 里，$q_n\to0$。$\delta=0$ 时 $q$ 恒为零。锐利：$\psi\psi^{\!\top}/(k+1)$ 有 $U=\tfrac1{k+1}$，在对称线上，两份都不胜出。∎

## 陷阱区域

**陷阱区域前向不变（手工推导）。** $\mathfrak T$ 对每个 $k\ge2$、$0<c\le1$ 前向不变。以 $h=1$ 读，$\delta'-h'=\delta^2-1+(k-1)c^2(g^2-b^2)\ge0$；又 $g'\mp b'=c\,P_\mp$，

$$
P_-=g(1+\delta)-2b-c(g-b)\bigl(g-(k-2)b\bigr),\qquad P_+=g(1+\delta)+2b+c(g+b)\bigl(g+(k-2)b\bigr),
$$

二者对 $c$ 仿射，只需看 $c=0$ 与 $c=1$。$c=0$ 时都不小于 $2(g-\lvert b\rvert)\ge0$。$c=1$ 时：$b\ge0$ 而 $g\le1$，$P_-\ge(g-b)\bigl(2-g+(k-2)b\bigr)\ge0$；$b\ge0$ 而 $g>1$，由 $\delta\ge g^2$，$P_-\ge(1-b)\bigl(1+(k-2)b\bigr)\ge0$；$b=-\beta<0$ 时 $\delta\ge\max(1,kg^2)\ge g$，$P_-=g\bigl(1-(k-1)\beta\bigr)+\beta\bigl(2-(k-2)\beta\bigr)+g(\delta-g)\ge0$。$P_+$ 在 $b\ge0$ 时各项非负；$b=-\beta<0$ 而 $g\ge(k-2)\beta$ 时各因子非负，$\beta\le g<(k-2)\beta$ 时 $P_+\ge(g-\beta)\bigl(2-(k-3)\beta\bigr)\ge\tfrac{k+1}{k-1}(g-\beta)\ge0$。$k=4$ 时这是 J.5.13 第 1 节的证明。

**陷阱定理（手工推导）。** 设 $k\ge2$、$0<c<1$，态 $h>0$，在 $\mathfrak T$ 里而不在两条线上（包括 $\delta=h$ 而 $g>\lvert b\rvert$ 的边界点），只用本页的一拍。则 $q_n\to\infty$，第二份胜出。这个证明不给出速率；带速率的版本是紧接着的「带速率的陷阱定理」，对每个 $k\ge2$、每个 $0<c<1$、整个 $\mathfrak T$ 是手工推导。再往后的 $c<1/\sqrt k$ 时的速率（手工推导）、$k=2,3,5,7$ 的每拍倍率（计算机辅助的证明）与 J.5.13 第 3 节的 $k=4$ 用的是别的势与别的常数。

证明。以 $h=1$ 读，$q=\delta$。由前向不变，每一拍都有 $\mathfrak s\ge0$、$g\ge\lvert b\rvert$。

(a) $g=0$ 的态：$g\ge\lvert b\rvert$ 给出 $b=0$，不在线上给出 $q>1$（$b=g=0$、$q=1$ 是角点）；这时 $h'=1$、$q'=q^2$，$q_n=q^{2^n}\to\infty$。以下设 $g>0$，由正性每一拍 $g_n>0$。

(b) 不在两条线上这一条保持，而且 $n\ge1$ 时 $\mathfrak s_n>0$。(E4) 在 $\mathfrak T$ 里是 $\mathfrak s'=(h+\delta)\mathfrak s+(k-1)c^2\mathfrak n$，两项非负：$\mathfrak s>0$ 时 $\mathfrak s'>0$；$\mathfrak s=0$ 而不在线上时 $g>\lvert b\rvert$，$\mathfrak n>0$，也有 $\mathfrak s'>0$。归一是除以 $h'>0$，不改 $\mathfrak s$ 的符号；两条线上 $\mathfrak s=0$。

(c) $\xi_n$ 不增。$\mathfrak T$ 里 $\chi=-\mathfrak s-(k-1)(g-b)\le0$，等号恰在对称线上，所以 $\xi_0<0$；(E3) 是 $\xi'=\xi-\tfrac{1-c}c\cdot\tfrac{\mathfrak s}g\le\xi$，等号恰在 $\mathfrak s=0$ 时成立。所以 $\xi_n\le\xi_0<0$，$\lim\xi_n$ 存在（可以是 $-\infty$）。

(d) $q_n$ 无界。设不然，每一拍 $q_n\le Q$。归一的态 $(b_n,g_n,q_n)$ 留在紧集 $-\tfrac1{k-1}\le b\le1$、$0\le g\le\sqrt Q$、$1\le q\le Q$ 里（$g^2\le q$）。记 $\mathcal Z$ 为这串态的极限点的集合：它非空、紧，在 $\mathfrak T$ 里；归一的一拍连续（$h'\ge1$），所以把 $\mathcal Z$ 映到 $\mathcal Z$ 里。下面说明 $\mathcal Z$ 的每个点都在翻转的对称线上（含角点）。

$\mathcal Z$ 里 $g>0$ 的点 $p$：$\xi$ 在 $p$ 处连续，而 $\xi_n$ 单调，所以 $\xi(p)=\lim\xi_n$，这时这个极限有限。$p$ 的像也在 $\mathcal Z$ 里，由正性也有 $g>0$，所以 $\xi$ 在 $p$ 与它的像上取同一个值，由 (c) $\mathfrak s(p)=0$；对像再用一次，像上也有 $\mathfrak s=0$，由 (E4) $\mathfrak n(p)=0$。所以 $p$ 在两条线之一上；对称线上 $\xi=0$，而 $\xi(p)\le\xi_0<0$，所以 $p$ 在翻转的线上。

$\mathcal Z$ 里 $g=0$ 的点：$b=0$，点是 $(0,0,q)$，它的像是 $(0,0,q^2)$。这样的点构成紧集，取其中 $q$ 最大的一个，由 $q^2\le q$ 得 $q=1$，所以这样的点只有角点。若 $\mathcal Z$ 里没有 $g>0$ 的点，$\lim\xi_n$ 可以是 $-\infty$，这时这一段单独给出 $\mathcal Z$ 只含角点，结论不变。

翻转的线上 $h'=1+kc^2g^2\le1+c^2/k$（半正定给出 $g\le\tfrac1k$，第 1 节），所以 $(1+q)/h'\ge2/(1+c^2/k)>1$。这条线段是紧的，$(1+q)/h'$ 连续，所以有它的一个开邻域与 $\gamma>1$，使邻域里 $(1+q)/h'\ge\gamma$。极限点都在这条线段上，所以有 $n_0\ge1$ 使 $n\ge n_0$ 时轨道在这个邻域里（否则邻域外的紧集里有极限点）；归一之后 (E4) 给出 $\mathfrak s_{n+1}\ge\dfrac{1+q_n}{h'_n}\,\mathfrak s_n\ge\gamma\,\mathfrak s_n$，而由 (b) $\mathfrak s_{n_0}>0$，于是 $\mathfrak s_n\to\infty$，与 $\mathfrak s_n=q_n-1\le Q-1$ 矛盾。

(e) $q$ 只在一个有界的范围里下降。$\delta'-qh'=q(q-h')+kc^2g^2$，所以 $q'<q$ 推出 $q<h'\le1+(k-1)c^2+c^2q$（$b^2\le1$，$g^2\le q$），即 $q<Q_c=\dfrac{1+(k-1)c^2}{1-c^2}$。所以 $q_n\ge Q_c$ 时 $q_{n+1}\ge q_n$。由 (d)，对每个 $Q\ge Q_c$ 有某一拍 $n_1$ 使 $q_{n_1}>Q$，由归纳此后 $q_n\ge q_{n_1}>Q$。所以 $q_n\to\infty$。∎

**带速率的陷阱定理（手工推导）。** 设 $k\ge2$、$0<c<1$，态 $h>0$，在 $\mathfrak T$ 里而不在两条线上，只用本页的一拍。在 $\mathfrak T$ 上记 $\mathsf s(\rho)=\sqrt{\delta/h}$（$b<0$ 时）与 $\mathsf s(\rho)=\min\bigl(\sqrt{\delta/h},\ g/b\bigr)$（$b\ge0$ 时，$b=0$ 时 $g/b$ 读作 $+\infty$），$\mathsf s_n=\mathsf s(\rho_n)$；于是 $\mathsf s\ge1$，$q\ge\mathsf s^2$，$\mathsf s=1$ 恰在 $\{q=1\}\cup\{g=b>0\}$ 上。记

$$
\mathsf m_k=\frac{2+(k-2)c}{1+(k-1)c}>1,\qquad \mathsf v_k=\min\Bigl(\sqrt{\frac{2k}{k+c^2}},\ \mathsf m_k\Bigr)>1 .
$$

则下面五条成立。

1. $b<0$ 的一拍：$q'-1\ge\dfrac{2k}{k+c^2}\,(q-1)$；$q=1$ 而 $g>\lvert b\rvert$ 时 $q'>1$。常数 $\tfrac{2k}{k+c^2}$ 是 $q>1$ 的态上 $(q'-1)/(q-1)$ 的下确界，取不到。
2. 变号的一拍：$b<0$ 而 $b'>0$ 时 $\dfrac{g'}{b'}\ge\dfrac{1+q}{cg}\ge\dfrac{\sqrt k\,(1+q)}{c\sqrt q}\ge\max\Bigl(\dfrac{2\sqrt k}c,\ \dfrac{\sqrt k}c\sqrt q\Bigr)$。
3. $b\ge0$ 的一拍：$b'\ge0$，$\mathsf s(\rho')\ge\mathsf s\bigl(1+\tfrac{(1-c)(1-\mathsf s^{-2})}{1+\mathsf s^{-2}+(k-1)c}\bigr)$，$\mathsf s(\rho')-1\ge\mathsf m_k\,(\mathsf s-1)$。
4. 有限拍变号：$b_0<0$ 时只有有限拍 $b_n<0$，此后一直 $b_n\ge0$；这个拍数没有只依赖 $k$ 与 $c$ 的上界。
5. 统一的势：每一拍 $\mathsf s(\rho')-1\ge\mathsf v_k\,(\mathsf s-1)$，并且 $\mathsf s_1>1$。所以 $\mathsf s_0>1$ 时 $q_n\ge\mathsf s_n^2\ge\bigl(1+\mathsf v_k^{\,n}(\mathsf s_0-1)\bigr)^2$，对 $\mathsf Q>1$ 与所有 $n\ge\bigl\lceil\ln\bigl((\sqrt{\mathsf Q}-1)/(\mathsf s_0-1)\bigr)/\ln\mathsf v_k\bigr\rceil$ 都有 $q_n\ge\mathsf Q$；$\mathsf s_0=1$ 时把第一拍之后的态当作初态，拍数加一。这个上界不含变号所需的拍数。

证明。以 $h=1$ 读，$q=\delta$，$\mathfrak s=q-1$；$b<0$ 时记 $\beta=-b$。$\mathfrak T$ 里 $b<0$ 的态有 $0<\beta\le g$，半正定给出 $\alpha=1-(k-1)\beta\ge0$ 与 $kg^2\le\alpha q$（第 1 节），所以 $\alpha>0$，$g^2\le q/k$。(1) 由 (E4)，$\mathfrak T$ 里 $\mathfrak s'\ge(1+q)\,\mathfrak s$；又 $h'=1+(k-1)c^2\beta^2+c^2g^2\le1+(k-1)c^2\beta^2+\tfrac{c^2}k\alpha q$，而

$$
(1+q)\Bigl(1+\frac{c^2}k\Bigr)-2\Bigl(1+(k-1)c^2\beta^2+\frac{c^2}k\,\alpha q\Bigr)=\mathfrak s\Bigl(1-\frac{c^2}k+\frac{2(k-1)c^2}k\,\beta\Bigr)+\frac{2(k-1)c^2}k\,\beta\,(1-k\beta)
$$

（sympy 核对）。$\beta\le\tfrac1k$ 时右边两项都非负。$\beta>\tfrac1k$ 时，$g\ge\beta$ 与 $kg^2\le\alpha q$ 给出 $k\beta^2\le\alpha(1+\mathfrak s)$，而 $k\beta^2-\alpha=(k\beta-1)(1+\beta)$，所以 $\mathfrak s\ge(k\beta-1)(1+\beta)/\alpha\ge k\beta-1$（$\alpha\le1$）；第一项至少是 $(k\beta-1)\bigl(1-\tfrac{c^2}k+\tfrac{2(k-1)c^2}k\beta\bigr)$，第二项等于 $-\tfrac{2(k-1)c^2}k\beta(k\beta-1)$，两项之和至少是 $(k\beta-1)\bigl(1-\tfrac{c^2}k\bigr)>0$。所以 $2h'\le(1+q)\bigl(1+\tfrac{c^2}k\bigr)$，$q'-1=\mathfrak s'/h'\ge\tfrac{2k}{k+c^2}\,\mathfrak s$；$\mathfrak s>0$ 时右边严格为正，不等式严格。$\beta=g=\tfrac1k$、$q>1$ 的态在 $\mathfrak T$ 里且半正定（$\alpha=\tfrac1k$，$kg^2=\tfrac1k\le\tfrac qk$），那里 $\mathfrak s'=(1+q)\mathfrak s$、$h'=1+\tfrac{c^2}k$，比值 $(q'-1)/(q-1)=(1+q)/(1+\tfrac{c^2}k)$ 在 $q\downarrow1$ 时趋于 $\tfrac{2k}{k+c^2}$，所以它是下确界；这正是陷阱定理证明 (d) 里在翻转的线上算出的 $2/(1+c^2/k)$，(1) 把它推广到 $\mathfrak T$ 里全部 $b<0$ 的态。$q=1$ 而 $g>\lvert b\rvert$ 时 $\mathfrak s'=(k-1)c^2(g^2-b^2)>0$。

(2) $b<0$ 的一拍里 $b'=c^2g^2-c\beta\bigl(2-(k-2)c\beta\bigr)$，$g'=cg\bigl(1-(k-1)c\beta+q\bigr)\ge cg(1-c+q)>0$，并且（sympy 核对）

$$
cg\,g'-(1+q)\,b'=c\beta\Bigl[(1+q)\bigl(2-(k-2)c\beta\bigr)-(k-1)c^2g^2\Bigr].
$$

由 $(k-2)c\beta\le\tfrac{k-2}{k-1}$ 与 $g^2\le\tfrac qk$，方括号不小于 $\tfrac{k^2(1+q)-(k-1)^2c^2q}{k(k-1)}>0$。所以 $b'>0$ 时 $g'/b'\ge(1+q)/(cg)$；再用 $g\le\sqrt{q/k}$，以及 $(1+q)/\sqrt q\ge2$ 与 $(1+q)/\sqrt q\ge\sqrt q$。$b'=0$ 时 $g'/b'$ 读作 $+\infty$，不需要这一条。

(3) 取 [J.5.16](appendix-j-s05-s16-klein64-low-rank.md#sec-klein64-low-rank) 第 7 节的引理 16、17 与它们的记号，格数 $\mathsf n=k+1$，第二份那一格记为格 $0$。$b\ge0$（取 $g\ge0$）的态逐元非负，由第 1 节的一拍，$b'\ge0$、$g'\ge0$。对第一份的任一格 $j$，$\mathsf K^{\mathsf s}_{0\succ j}$ 在这个族里就是 $\delta\ge\mathsf s^2h$ 且 $g\ge\mathsf s\,b$，所以格 $0$ 支配第一份的每一格恰是 $\delta\ge h$ 且 $g\ge b$，即 $\mathfrak T\cap\{b\ge0\}$。由引理 16、17（$\mathsf s=1$ 时两式由引理 16 给出）得第 3 条。边界上的态（$\mathsf s=1$：$\delta=h$ 而 $g>b$，或 $g=b>0$ 而 $\delta>h$）一拍之后两条都严格，$\mathsf s(\rho')>1$：由陷阱定理证明的 (b)，$\mathfrak s'>0$；由本节开头的 $P_-$，$\delta=h$ 时 $P_-=(g-b)\bigl(2-cg+(k-2)cb\bigr)\ge(2-c)(g-b)>0$（$\delta\le h$ 时 $g\le h$，第 1 节），$g=b>0$ 时 $P_-=g\,\mathfrak s>0$，所以 $g'>b'$。$b<0$、$g>0$ 的态不同号：格 $0$ 与第一份的两格上 $\rho_{01}\rho_{12}\rho_{20}=g^2b<0$，而这个乘积在变号下不变，所以引理 16、17 用不上，$b<0$ 的一段由 (1)、(2) 处理。

(4) 设 $b_n<0$ 对所有 $n$ 成立。不在翻转的线上，所以 $q_0>1$，或 $q_0=1$ 而 $g_0>\lvert b_0\rvert$；由 (1)，$q_1>1$，$q_n-1\ge\bigl(\tfrac{2k}{k+c^2}\bigr)^{n-1}(q_1-1)\to\infty$。$b<0$ 的一拍里 $(k-1)c^2\beta^2\le\tfrac{c^2}{k-1}$（$(k-1)\beta\le1$）、$c^2g^2\le\tfrac{c^2q}k$，所以 $h'\le1+\tfrac{c^2}{k-1}+\tfrac{c^2q}k$；连同 (2) 里 $g'$ 的下界，归一的 $g$ 满足

$$
\frac{g_{n+1}}{g_n}\ \ge\ \frac{c\,(1-c+q_n)}{1+\frac{c^2}{k-1}+\frac{c^2q_n}k}.
$$

右边对 $q_n$ 递增（对 $q_n$ 的导数的分子是 $c\bigl(1+\tfrac{c^2}{k-1}-\tfrac{c^2(1-c)}k\bigr)>0$），$q_n\to\infty$ 时趋于 $\tfrac kc>1$。所以从某一拍起 $g_n$ 每拍至少乘以 $\tfrac12\bigl(1+\tfrac kc\bigr)>1$，某一拍 $g_n\ge\tfrac2c$；那一拍 $b'\ge c^2g^2-2c\beta\ge cg(cg-2)\ge0$（$\beta\le g$），与 $b_{n+1}<0$ 矛盾。$b\ge0$ 推出 $b'\ge0$（引理 Q0），所以变号之后不再变回。上界不能只依赖 $k$ 与 $c$：翻转的对称线上 $b$ 一直为负（第 2 节），由一拍的连续性，贴近它的态可以任意多拍不变号（数值的例子见第 8 节）。

(5) $b<0$ 而 $b'\le0$ 时 $\mathsf s(\rho')=\sqrt{q'}$；由 (1)，$q'\ge1+\tfrac{2k}{k+c^2}(q-1)$，而 $\tfrac{2k}{k+c^2}\ge1$、$x\ge0$ 时 $\sqrt{1+\tfrac{2k}{k+c^2}x}-1\ge\sqrt{\tfrac{2k}{k+c^2}}\bigl(\sqrt{1+x}-1\bigr)$（两边各加一再平方，左边减右边是 $2\sqrt{\tfrac{2k}{k+c^2}}\bigl(\sqrt{\tfrac{2k}{k+c^2}}-1\bigr)\bigl(\sqrt{1+x}-1\bigr)\ge0$），所以 $\mathsf s(\rho')-1\ge\sqrt{2k/(k+c^2)}\,(\mathsf s-1)$。$b<0$ 而 $b'>0$ 时 $\mathsf s(\rho')=\min(\sqrt{q'},g'/b')$：前一项同上；由 (2)，$g'/b'-1\ge\tfrac{\sqrt k}c\sqrt q-1\ge\tfrac{\sqrt k}c(\sqrt q-1)$，而 $\tfrac{\sqrt k}c>\sqrt2\ge\sqrt{2k/(k+c^2)}$。$b\ge0$ 时由 (3)，倍率是 $\mathsf m_k$。三种情形合起来就是 $\mathsf v_k$；$\tfrac{2k}{k+c^2}>1$ 与 $\mathsf m_k>1$ 都来自 $c<1$。$\mathsf s_0=1$ 而不在两条线上时：$b_0<0$ 则 $q_0=1$、$g_0>\lvert b_0\rvert$，由 (1) $q_1>1$，$b_1>0$ 时又有 $g_1/b_1\ge\tfrac{2\sqrt k}c>1$；$b_0\ge0$ 时见 (3) 的边界一段。所以 $\mathsf s_1>1$。∎

**两个倍率与两种势（手工推导；分界值的小数是 `NUM`）。** $\mathsf v_k$ 的两项里 $\sqrt{2k/(k+c^2)}<\mathsf m_k$ 恰在 $c$ 小于 $(2+(k-2)c)^2(k+c^2)-2k\bigl(1+(k-1)c\bigr)^2$ 在 $(0,1)$ 里唯一的根时成立：这个多项式在 $c=0$ 处是 $2k>0$，在 $c=1$ 处是 $k^2(1-k)<0$；$k=2$ 时它是 $4(1-2c)$，$k\ge3$ 时它按 $c$ 的升幂的系数是 $2k,\ -4k,\ 4+2k-k^3,\ 4(k-2),\ (k-2)^2$，只变号两次，所以 $c>0$ 上至多两个根，$(0,1)$ 里恰一个。这个根 $k=2$ 时是 $\tfrac12$，$k=3,4,7,20,100$ 时是 $0.3456\ldots$、$0.2716\ldots$、$0.1697\ldots$、$0.0660\ldots$、$0.0139\ldots$。势 $\mathsf s-1$ 在 $\{q=1\}$ 与 $\{g=b>0\}$ 上为零，而 $\mathfrak P$ 只在两条线上为零，两者不是同一个势，$\mathsf s=1$ 的态因此要先走一拍。这条定理不用计算机辅助的证明，也管下面 $\mathfrak P$ 那一族失效的 $k$ 与 $c$。每拍乘以倍率的是 $\mathsf s-1$，不是 $q-1$：$b\ge0$ 的态上 $q$ 可以连降几拍（下面「越界」）。

**$c<1/\sqrt k$ 时的速率（手工推导）。** 以 $h=1$ 读，$q=\delta$，

$$
\delta'-q\,h'=(\delta-1)(\delta-kc^2g^2)+(k-1)c^2\delta\,(g^2-b^2).
$$

$\mathfrak T$ 里第二项非负；$g^2\le\delta$ 给出 $\delta-kc^2g^2\ge\delta(1-kc^2)$，$b^2\le g^2\le\delta$ 给出 $h'\le1+kc^2\delta$，所以 $q'-q\ge\varphi(q)=\dfrac{(q-1)q(1-kc^2)}{1+kc^2q}$。$kc^2<1$ 时 $\varphi$ 在 $q>1$ 上为正、在 $q\ge1$ 上递增（导数的分子是 $(1-kc^2)(kc^2q^2+2q-1)$），$q$ 不减，每拍至少增加 $\varphi(q_0)$，所以 $q_n\ge q_0+n\varphi(q_0)$；$\delta=h$ 的边界点一拍之后 $\mathfrak s'=(k-1)c^2\mathfrak n>0$，从那一拍算起。这一段给出的是速率，陷阱定理本身已由上面的证明给出。$k=4$ 时这是 J.5.13 第 3 节 $c<\tfrac12$ 的证明。

**越界（精确计算）。** $kc^2=1$ 时 $\varphi\equiv0$，这条论证不给出增量；$kc^2>1$ 时 $q$ 确实可以下降：$(b,g,\delta)=(1,1,1+t)$、$0<t<kc^2-1$ 时 $q'-q$ 的分子是 $t(1+t-kc^2)<0$。例如 $k=7$、$c=\tfrac12$、$(1,1,\tfrac32)$：$q=\tfrac32$，$q'=\tfrac{16}{11}$。所以 $c>1/\sqrt k$ 时 $q$ 不单调；但由陷阱定理证明的 (e)，$q$ 只在 $q<Q_c$ 时可能下降（这个例子里 $Q_c=\tfrac{10}3$）。$q$ 也可以连降几拍：$k=100$、$c=\tfrac35$、$(b,g,\delta)=(\tfrac3{10},\tfrac3{10},\tfrac32)$（在 $g=b$ 的边界上）时，$q_0,\dots,q_3$ 依次是 $\tfrac32$、$1.2948\ldots$、$1.0741\ldots$、$1.0638\ldots$（精确的有理数截断），而 $\mathsf s-1$ 依次是 $0$、$\tfrac{25}{991}$、$0.0305\ldots$、$0.0311\ldots$。所以每拍的倍率要落在 $\mathsf s$ 这样的势上，不能落在 $q$ 本身上（上面的带速率的陷阱定理）；$\mathfrak P$ 是另一个势，只在两条线上为零。

**$k=7$ 的每拍倍率（计算机辅助的证明）。** 设 $0<c<1$。取 J.5.13 第 3 节的 $\mathfrak P=\mathfrak s/h+\kappa_{\mathfrak T}(c)\,\mathfrak n/h^2$，常数换成

$$
\begin{aligned}
\kappa_{\mathfrak T}(c)&=\tfrac34(k-1)c^2,\quad \mathfrak m(c)=\tfrac{13}{12}\qquad\bigl(0<c\le\tfrac12\bigr),\\
\kappa_{\mathfrak T}(c)&=\tfrac{k-1}4(4c-c^2-1),\quad \mathfrak m(c)=1+\tfrac16\eta\qquad\bigl(\tfrac12\le c<1\bigr),
\end{aligned}
$$

$k=7$ 时 $\kappa_{\mathfrak T}=\tfrac92c^2$ 与 $\tfrac32(4c-c^2-1)$，两段在 $c=\tfrac12$ 相接（$\kappa_{\mathfrak T}=\tfrac98$，$\mathfrak m=\tfrac{13}{12}$）。$k=7$ 时 $\mathfrak T$ 里每个 $h>0$ 的态一拍之后 $\mathfrak P'\ge\mathfrak m(c)\,\mathfrak P$。$\mathfrak T$ 里 $0\le\mathfrak P\le(1+\kappa_{\mathfrak T})q-1$，$\mathfrak P=0$ 恰在两条线上，所以线外的态 $q_n\ge(\mathfrak m^n\mathfrak P_0+1)/(1+\kappa_{\mathfrak T})$：这是用势 $\mathfrak P$ 的带速率的版本（$k=7$），$q_n$ 至少按 $\mathfrak m^n$ 增长，由它可以得到拍数的显式上界；“第二份胜出”本身不依赖它，已由上面的陷阱定理给出。

**化简（手工推导）。** 与 J.5.13 第 3 节相同，只换常数。半正定写成 $k\mathfrak n\le\bigl(1+(k-1)b\bigr)\mathfrak s+(1-b)(1+kb)$，它给出 $\mathfrak n\le\tfrac1k\bigl(1+(k-1)b\bigr)q-b^2\le q$（两者之差是 $\tfrac{k-1}k(1-b)q+b^2$），所以 $\mathfrak P\le(1+\kappa_{\mathfrak T})q-1$。以 $h=1$ 读，

$$
\mathfrak s'=\mathfrak s(\mathfrak s+2)+(k-1)c^2\mathfrak n,\qquad \mathfrak n'=c^2\Bigl(\mathfrak n\bigl((2+(k-1)cb)(2+(k-3)cb)-c^2\mathfrak n\bigr)+g^2\mathfrak s\bigl(2(2+(k-1)cb)+\mathfrak s\bigr)\Bigr).
$$

$\mathfrak R=h'^2(\mathfrak P'-\mathfrak m\mathfrak P)$ 对 $\mathfrak s$ 是二次的，$\mathfrak s^2$ 的系数 $h'+\kappa_{\mathfrak T}c^2g^2>0$，所以只需在端点上证 $\mathfrak R\ge0$ 与 $\partial_{\mathfrak s}\mathfrak R\ge0$。三片：第一片 $-\tfrac1k\le b\le1$、$0\le k\mathfrak n\le(1-b)(1+kb)$、端点 $\mathfrak s=0$；第二片 $-\tfrac1k\le b\le1$、半正定取等、$\mathfrak s\ge0$；窄条 $-\tfrac1{k-1}<b<-\tfrac1k$、半正定取等。两段 $c$、三片、每片两条，共十二个多项式不等式。

**证书（计算机辅助的证明）。** 十二个多项式不等式由两套各自独立写成的程序分别证出。第一套把有界的变量换成 $[0,\infty)$ 上的变量（$c=\tfrac w{2(1+w)}$ 或 $\eta=\tfrac w{2(1+w)}$，$b=1-\tfrac{(k+1)v}{k(1+v)}$，窄条 $b=-\tfrac1k-\tfrac v{k(k-1)(1+v)}$，第一片 $k\mathfrak n=\tfrac z{1+z}(1-b)(1+kb)$），乘上在区域上恒正的分母，得到的十二个多项式有 $75$ 到 $204$ 项；其中十一个的系数全非负，第十二个（$\tfrac12\le c<1$ 段第一片的 $\partial_{\mathfrak s}\mathfrak R$）有两个负系数，把 $v$ 在 $1$ 处劈开之后两块的系数全非负（乘以 $(1+v)^2$ 之后系数也全非负）。第二套直接由一拍构造多项式，用 $[0,1]^3$ 上的线性参数展开成 Bernstein 系数（精确分数），不够时在中点用 de Casteljau 二分：十一个不需要二分，同一个第十二个需要三片叶子。两套都在随机的有理点上核对换元前后相等。依赖：上面的手工化简（递推、凸性与三片覆盖），以及程序正确实现了所述算法；算术只用精确的有理数，不用浮点，不是形式验证，程序不在书库里。

**改坏的常数（精确计算）。** 把 $\mathfrak m$ 加大、把 $\kappa_{\mathfrak T}$ 乘以 $3$ 或除以 $10$，两套程序都不再证出；下表每一行有一个精确的有理反例态（$k=7$，$h=1$），一拍之后真的违反不等式，所以拒绝不是方法太弱造成的。

| 改法 | $c$ | 反例态 $(b,g,\delta)$ | 一拍的 $\mathfrak P'/(\mathfrak m\mathfrak P)$（向上舍入） |
| --- | --- | --- | --- |
| $\mathfrak m=1+\tfrac14\eta$ | $\tfrac12$ | $(1,1,1+10^{-8})$ | $0.97705$ |
| $\mathfrak m=1+\tfrac14\eta$ | $\tfrac35$ | $(1,1,1+10^{-8})$ | $0.97803$ |
| $\mathfrak m=\tfrac{23}{20}$ | $\tfrac12$ | $(1,1,1+10^{-8})$ | $0.95581$ |
| $\kappa_{\mathfrak T}$ 乘以 $3$ | $\tfrac9{10}$ | $(\tfrac{99999}{10^5},\tfrac{999991}{10^6},1)$ | $0.83112$ |
| $\kappa_{\mathfrak T}$ 除以 $10$ | $\tfrac9{10}$ | $(1,1,1+10^{-8})$ | $0.36610$ |
| $\kappa_{\mathfrak T}$ 乘以 $3$ | $\tfrac25$ | $(\tfrac{99999}{10^5},\tfrac{999991}{10^6},1)$ | $0.71405$ |
| $\kappa_{\mathfrak T}$ 除以 $10$ | $\tfrac25$ | $(1,1,1+10^{-8})$ | $0.89165$ |

**其余的 $k$（计算机辅助的证明；精确计算）。** 同一组式子（同样的 $\tfrac{13}{12}$ 与 $\tfrac16$）对 $k=2,3,5$ 也给出每拍的倍率 $\mathfrak P'\ge\mathfrak m\mathfrak P$，由两套程序证出；$k=4$ 用 J.5.13 第 3 节的常数，两套程序也都证出。$k=12$ 用这组式子不成立：$c=\tfrac12$ 时下面的 $\mathfrak q_1=\tfrac{1007}{1024}<1$；别的常数没有试。

**这一族势函数的极限（精确计算）。** 把 $\kappa_{\mathfrak T}$ 换成任意正数 $\kappa$，沿 J.5.13 第 3 节“常数能有多好”的两条逼近 $\psi$ 的路径，一拍的比值 $\mathfrak P'/\mathfrak P$ 的极限是

$$
\mathfrak q_1(\kappa)=\frac{2Z_k+\kappa c^2\bigl(4+2(k-1)c\bigr)}{Z_k^2},\qquad \mathfrak q_2(\kappa)=\frac{(k-1)c^2Z_k/\kappa+c^2\bigl(2+(k-3)c\bigr)\bigl(2+(k-1)c\bigr)}{Z_k^2},\qquad Z_k=1+kc^2,
$$

前者随 $\kappa$ 增，后者随 $\kappa$ 减。两者相等时的值是 $\bar{\mathfrak m}(c)=1+\tfrac2{k+1}\eta+O(\eta^2)$（$k=4$ 时与 J.5.13 相同，$k=7$ 时是 $1+\tfrac14\eta+\tfrac1{32}\eta^2+O(\eta^3)$），所以 $\mathfrak m$ 的一阶系数不能超过 $\tfrac2{k+1}$，$k=7$ 时本页取的 $\tfrac16$ 小于这个上限 $\tfrac14$。$\mathfrak q_1\ge1$ 当且仅当 $\kappa\ge\kappa_{\mathrm{lo}}=\dfrac{Z_k(kc^2-1)}{c^2(4+2(k-1)c)}$；记 $Y_k=1+(2k-4)c^2-4(k-2)c^3+(4k-3)c^4$，$Y_k>0$ 时 $\mathfrak q_2\ge1$ 当且仅当 $\kappa\le\kappa_{\mathrm{hi}}=(k-1)c^2Z_k/Y_k$。$\kappa_{\mathrm{lo}}>\kappa_{\mathrm{hi}}$ 的 $c$ 上，这一族里每个势函数都在 $\mathfrak T$ 里有一拍之后变小的态，更谈不上乘以大于 $1$ 的倍率。精确的例子：

- $k=20$、$c=\tfrac{17}{50}$：$Y_{20}=\tfrac{21004317}{6250000}>0$，$\kappa_{\mathrm{lo}}=\tfrac{30176}{13583}>\kappa_{\mathrm{hi}}=\tfrac{5051720}{2333813}$；对 $\kappa=\tfrac1{10},1,2,3,10,1000$、$\kappa_{\mathrm{lo}}$、$\kappa_{\mathrm{hi}}$ 与两者的中点，各有 $\mathfrak T$ 里精确的有理态一拍之后 $\mathfrak P'<\mathfrak P$（例如 $\kappa=1$ 时态 $(1,1,\tfrac{101}{100})$ 的比值小于 $0.7854$）。
- $k=30$、$c=\tfrac3{10}$：$\kappa_{\mathrm{lo}}=\tfrac{3145}{963}>\kappa_{\mathrm{hi}}=\tfrac{96570}{39637}$。
- $k=100$、$c=\tfrac14$：$\kappa_{\mathrm{lo}}=\tfrac{1218}{107}>\kappa_{\mathrm{hi}}=\tfrac{11484}{2221}$。

**大 $k$（手工推导）。** $Y_k>0$ 时 $\kappa_{\mathrm{lo}}-\kappa_{\mathrm{hi}}$ 与 $(kc^2-1)Y_k-(k-1)c^4\bigl(4+2(k-1)c\bigr)$ 同号，后者作为 $k$ 的多项式首项是 $2k^2c^4(1-2c)(1-c)$。所以对每个固定的 $0<c<\tfrac12$，$k$ 足够大时 $\kappa_{\mathrm{lo}}>\kappa_{\mathrm{hi}}$，这一族势函数在那个 $c$ 上失效。取 $c=\tfrac{17}{50}$ 可以对每个 $k\ge20$ 直接看出：这时 $Y_k=\tfrac{199121k}{1562500}+\tfrac{5074637}{6250000}>0$，上面的式子乘以 $15625000000$ 等于 $88198176k^2-1075878507k-11993368200$，它在 $k=20$ 处为正、在 $k\ge20$ 上递增，所以对每个 $k\ge20$，$c=\tfrac{17}{50}$ 处 $\kappa_{\mathrm{lo}}>\kappa_{\mathrm{hi}}$；$k\ge9$ 时 $\tfrac{17}{50}>1/\sqrt k$，这个 $c$ 在 $\varphi$ 那条论证的范围之外。

**说明。** 这只排除了 J.5.13 那一族势函数，不影响陷阱定理（本节已证）。两条路径的极限只是必要条件：$k\le19$ 时它们不构成阻碍（第 8 节），但这也不保证那一族可用。带速率的陷阱定理本身不缺：对每个 $k$ 与每个 $c$，本节「带速率的陷阱定理」用势 $\mathsf s-1$ 给出整个 $\mathfrak T$ 上的每拍倍率；这一族失效只说明它不够用。没有证明的是只在两条线上为零的势在整个 $\mathfrak T$ 上的每拍倍率（第 9 节）。

## 对称线上的不动点与鞍结点

**线上的映射（手工推导）。** 对称线与翻转的对称线在一拍下不变。以 $h=1$ 归一，它们上的态由 $x=b/h$ 定（翻转的线上 $g=-b$），一拍是

$$
\Upsilon(x)=\frac{cx\bigl(2+(k-1)cx\bigr)}{1+kc^2x^2},\qquad \Upsilon'(x)=\frac{2c(1-cx)(1+kcx)}{(1+kc^2x^2)^2},
$$

定义域是 $[-\tfrac1k,1]$（翻转的线是 $[-\tfrac1k,0]$），在那里 $1+kcx\ge1-c>0$，$\Upsilon$ 严格增。非零不动点满足 $kc^2x^2-(k-1)c^2x+(1-2c)=0$，

$$
x_\pm=\frac{(k-1)c\pm\sqrt{(k-1)^2c^2+8kc-4k}}{2kc}.
$$

$c=\tfrac12$ 时两个根是 $0$ 与 $\tfrac{k-1}k$，$c=1$ 时是 $1$ 与 $-\tfrac1k$。

**鞍结点（手工推导）。** 非零不动点存在当且仅当 $(k-1)^2c^2+8kc-4k\ge0$，即 $c\ge c_{\mathrm{sn}}(k)=\dfrac{2\sqrt k}{(\sqrt k+1)^2}$；$\tfrac12-c_{\mathrm{sn}}(k)=\dfrac{(\sqrt k-1)^2}{2(\sqrt k+1)^2}>0$。例如 $c_{\mathrm{sn}}(4)=\tfrac49$，$c_{\mathrm{sn}}(7)=\tfrac{4\sqrt7-7}9=0.398111\ldots$。$c_{\mathrm{sn}}(k)<c<\tfrac12$ 时 $0<x_-<x_+$；$\tfrac12<c<1$ 时 $x_-$ 落在翻转的线上，$-\tfrac1k<x_-<0$（二次式在 $-\tfrac1k$ 处是 $(1-c)^2>0$，在 $0$ 处是 $1-2c<0$）。$c=c_{\mathrm{sn}}(k)$ 时二重根是 $x=\tfrac{k-1}{2k}$。对称线上 $x\ge0$ 的态最大本征值是 $h+kb$，占全迹的 $\Lambda/\operatorname{Tr}\rho=\tfrac{1+kx}{k+1}$，在二重根处恰是 $\tfrac12$：对每个 $k$，鞍结点处的二重不动点都是最大本征值占全迹一半的态。

**角点（手工推导）。** 角点处归一的一拍在 $(b,g,\delta)$ 里的雅可比矩阵是 $\operatorname{diag}(2c,2c,2)$，与 $k$ 无关：沿线的乘子是 $\Upsilon'(0)=2c$，横向的两个是 $2c$ 与 $2$。所以 $\tfrac12<c<1$ 时角点排斥，$g>0$ 的轨道不收敛到它，第三种轨道的极限是 $(0,1]$ 上唯一的非零不动点 $x_+$；$0<c<c_{\mathrm{sn}}(k)$ 时 $[0,1]$ 上只有不动点 $0$，极限是角点。$c=\tfrac12$ 时沿线的乘子是 $1$，线性化不给结论，改用单调性。记 $\Theta(x)=kc^2x^2-(k-1)c^2x+(1-2c)$。以 $h=1$ 归一，$b_n,g_n,q_n$ 是第 $n$ 拍归一的值，$h'_n=1+(k-1)c^2b_n^2+c^2g_n^2$ 是这个归一的态一拍之后（未归一）的 $h$，则

$$
(b_{n+1}-b_n)\,h'_n=-b_n\Theta(b_n)+c^2(1-b_n)(g_n^2-b_n^2),\qquad (g_{n+1}-g_n)\,h'_n=g_n\bigl(-\Theta(b_n)+c(q_n-1)+c^2(b_n^2-g_n^2)\bigr).
$$

象限定理第三种的轨道永远停在 $\mathrm{II}$ 或永远停在 $\mathrm{IV}$，第一拍之后 $b_n>0$（引理 Q0：$g>0$ 给出 $b'\ge c^2g^2>0$），并且 $g_n>0$。在 $\mathrm{II}$ 里 $d>0$、$\chi<0$：$q<1$，$\chi=d+(k-1)(b-g)<0$ 给出 $g>b$；又 $b<1$（$a=1-b\ge0$；若 $b=1$，则 $\alpha=k$，半正定给出 $kg^2\le\alpha\delta=kq$，$g^2\le q<1=b^2$，与 $g>b$ 矛盾），所以第一条恒等式右边第二项为正。在 $\mathrm{IV}$ 里 $d<0$、$\chi>0$：$q>1$，$(k-1)(b-g)>-d>0$ 给出 $b>g$，所以第二条恒等式括号里后两项为正。所以第三种的轨道上，凡 $\Theta(b_n)\le0$ 的拍，在 $\mathrm{II}$ 里 $b_{n+1}>b_n$，在 $\mathrm{IV}$ 里 $g_{n+1}>g_n$。$c\ge\tfrac12$ 时 $\Theta(0)=1-2c\le0$，$\Theta$ 在 $[0,x_+]$ 上不为正（$c=\tfrac12$ 时 $\Theta(x)=\tfrac x4\bigl(kx-(k-1)\bigr)$，$x_+=\tfrac{k-1}k$；$c>\tfrac12$ 时两根是 $x_-<0<x_+$）。若第三种的轨道收敛到角点，则 $b_n,g_n\to0$，从某一拍起 $b_n<x_+$；此后在 $\mathrm{II}$ 里 $b_n$ 严格增，不小于那一拍的值，而那一拍的值为正；在 $\mathrm{IV}$ 里 $g_n$ 也是这样；都与收敛到角点矛盾。所以 $\tfrac12\le c<1$ 时第三种的极限是 $x_+$，对每个 $k\ge2$；$c=\tfrac12$ 时 $x_+=\tfrac{k-1}k$。

**横向的乘子（手工推导）。** $d$、$\chi$ 在对称线上为零，$(d',\chi')=V(d,\chi)$（第 1 节），所以不动点 $x\ne0$ 处横向的线性化是 $M=L(x)/(1+kc^2x^2)$，$L(x)$ 见第 3 节。在不动点上

$$
\det(I-M)=-\frac{2x(1-c)}{2+(k-1)cx},\qquad \det L(x)=2c(1-cx)\bigl(2+(k-1)cx\bigr),\qquad \det M=\frac{2-2cx}{c\bigl(2+(k-1)cx\bigr)}.
$$

对称线上的 $x_\pm>0$：$\det(I-M)<0$，所以 $M$ 的两个本征值是实数、分在 $1$ 的两侧，又 $\det L(x)>0$，两个都为正；一个大于 $1$、一个小于 $1$，对每个 $k$ 都是横向的鞍点。翻转的线上的 $x_-<0$（$\tfrac12<c<1$）：$\det(I-M)>0$，$\det M>1$，迹为正。本征值是复数时，模的平方是 $\det M>1$；是实数时，积与和都为正，两个都为正，又在 $1$ 的同侧而积大于 $1$，所以两个都大于 $1$。所以那里横向排斥。

**$k=7$ 的乘子（`NUM`）。** 下表的小数是精确值截断到六位；翻转的线上的点那一栏写“—”，那里最大本征值不是 $h+kb$。横向的乘子另用完整的 $3\times3$ 雅可比矩阵的本征值核对，一致。

| $c$ | 不动点 | $x$ | $\Lambda/\operatorname{Tr}\rho$ | 沿线 $\Upsilon'$ | 横向乘子 |
| --- | --- | --- | --- | --- | --- |
| $\tfrac3{10}$ | 角点 | $0$ | $\tfrac18$ | $0.6$ | $0.6$，$2$ |
| $\tfrac9{20}$ | 角点 | $0$ | $\tfrac18$ | $0.9$ | $0.9$，$2$ |
| $\tfrac9{20}$ | $x_+=\tfrac{27+\sqrt{449}}{63}$ | $0.764914$ | $0.794300$ | $0.601299$ | $0.505433$，$1.418496$ |
| $\tfrac9{20}$ | $x_-=\tfrac{27-\sqrt{449}}{63}$ | $0.092228$ | $0.205699$ | $1.086894$ | $0.954206$，$1.985058$ |
| $\tfrac12$ | 角点 | $0$ | $\tfrac18$ | $1$ | $1$，$2$ |
| $\tfrac12$ | $x_+=\tfrac67$ | $0.857142$ | $\tfrac78$ | $\tfrac7{16}$ | $0.383408$，$1.304091$ |
| $\tfrac35$ | 角点 | $0$ | $\tfrac18$ | $1.2$ | $1.2$，$2$ |
| $\tfrac35$ | $x_+=\tfrac{9+2\sqrt{29}}{21}$ | $0.941444$ | $0.948763$ | $0.247408$ | $0.227890$，$1.181001$ |
| $\tfrac35$ | $x_-=\tfrac{9-2\sqrt{29}}{21}$（翻转的线） | $-0.084301$ | — | $0.785924$ | $1.040397$，$1.984044$ |
| $\tfrac9{10}$ | 角点 | $0$ | $\tfrac18$ | $1.8$ | $1.8$，$2$ |
| $\tfrac9{10}$ | $x_+=\tfrac{27+\sqrt{1289}}{63}$ | $0.998454$ | $0.998647$ | $0.030063$ | $0.029656$，$1.027841$ |
| $\tfrac9{10}$ | $x_-=\tfrac{27-\sqrt{1289}}{63}$（翻转的线） | $-0.141311$ | — | $0.179658$ | $1.023341$，$1.978882$ |

**临界比（定义）。** 以 $\varrho=kh/\delta$ 记两份的权重之比。记 $\varrho^{(k)}_{\mathrm{crit}}(c)$ 为 $k+1$ 槽族里、只用本页的一拍时第一份不胜出的态的权重之比的上确界，$\varrho^{(k)}_{\mathfrak T}(c)$ 为某一拍进入 $\mathfrak T$ 而那时不在两条线上的态的权重之比的上确界（不限制初态的 $b$）；$k=4$ 时它们就是 J.5.13 第 1 节的族的临界比 $\varrho_{\mathrm{crit}}$ 与第 10 节的 $\varrho_{\mathfrak T}$。照 J.5.18 第 3 节与第 8 节，$\mathcal C$ 是象限定理第三种的初态（$b\ge0$、$g>0$、不在对称线上），$\mathcal C_-$ 是 $g_0>0$、$b_0<0$、某一拍首次 $b_n\ge0$ 而那一拍的态属第三种的初态，$\mathcal R_-$ 是 $g_0>0$、$b_n<0$ 对每个 $n$ 成立而第一份不胜出的初态；$e_\delta$ 是只增加 $\delta$ 的方向，$p_\vartheta=p+\vartheta e_\delta$。从这里到本节末用到第 1 节的恒等式与正性，第 2 节的引理 Q0、Q4、L、R、象限定理、进入定理与「$b<0$ 的轨道」的推论，第 3 节「$\mathcal G_1$ 里线外的态第一份胜出」，第 4 节 $\mathfrak T$ 的前向不变，以及本节前面的线上的映射、角点与横向的乘子；这些结论（连同「$b<0$ 的轨道」所用的第 3、4 节与本节前面各段）的证明都不用下面的内容，所以没有循环。

**单调性（引理，手工推导，另以 $k$ 为符号用 sympy 核对）。** 照 J.5.18 第 8 节把一拍写在 $(a,\alpha,g,\delta)$ 里。去相干给出 $\tilde b=cb$、$\tilde g=cg$，$h$ 与 $\delta$ 不变；记 $\tilde a=h-\tilde b$，$\tilde\alpha=h+(k-1)\tilde b$。则

$$
\tilde a=\frac{(1-c)\alpha+(k-1+c)a}k,\qquad \tilde\alpha=\frac{\bigl(1+(k-1)c\bigr)\alpha+(k-1)(1-c)a}k,\qquad a'=\tilde a^2,\quad \alpha'=\tilde\alpha^2+k\tilde g^2,\quad g'=\tilde g(\tilde\alpha+\delta),\quad \delta'=\delta^2+k\tilde g^2 .
$$

后四式就是第 1 节的一拍（$a'=h'-b'$，$\alpha'=h'+(k-1)b'$，$K=\tilde\alpha+\delta$），右边的系数都为正，与 $b$ 的符号无关。去相干保持半正定：$\tilde\alpha\delta-k\tilde g^2=c^2(\alpha\delta-kg^2)+(1-c)\bigl((1+c)h+(k-1)cb\bigr)\delta\ge0$，因为 $(k-1)b\ge-h$。设 $0<c<1$，路径、对数导数 $\dot X$ 与 $\Delta_1=\dot\delta-\dot g$、$\Delta_2=\dot g-\dot\alpha$、$\Delta_3=\dot\alpha-\dot a$ 同 J.5.18 第 8 节。则：若在某个 $\vartheta$ 处 $\Delta_1,\Delta_2,\Delta_3\ge0$，一拍之后的路径在同一个 $\vartheta$ 处也有 $\Delta_1',\Delta_2',\Delta_3'\ge0$。证明同 J.5.18 第 8 节，与 $k=4$ 不同的只有系数。(1) 去相干：$\dot{\tilde a}$ 与 $\dot{\tilde\alpha}$ 仍是 $\dot\alpha,\dot a$ 的凸组合；$\bigl(1+(k-1)c\bigr)\tilde a-(1-c)\tilde\alpha=kca$，所以 $\dot{\tilde\alpha}-\dot{\tilde a}=\dfrac{ca\alpha}{\tilde a\tilde\alpha}\,\Delta_3\ge0$（系数与 $k$ 无关），而 $\tilde\Delta_2=\dot g-\dot{\tilde\alpha}=\Delta_2+\dfrac{(k-1)(1-c)a}{k\tilde\alpha}\,\Delta_3\ge\Delta_2$。(2) 平方：

$$
\begin{aligned}
\Delta_1'&=\delta\Bigl(\frac{2\delta}{\delta^2+k\tilde g^2}-\frac1{\tilde\alpha+\delta}\Bigr)\Delta_1+\frac{\tilde\alpha}{\tilde\alpha+\delta}\,\tilde\Delta_2,\\
\Delta_2'&=\frac{\delta}{\tilde\alpha+\delta}\,\Delta_1+\tilde\alpha\Bigl(\frac{2\tilde\alpha}{\tilde\alpha^2+k\tilde g^2}-\frac1{\tilde\alpha+\delta}\Bigr)\tilde\Delta_2,\\
\Delta_3'&=\frac{2k\tilde g^2}{\tilde\alpha^2+k\tilde g^2}\,\tilde\Delta_2+\frac{2ca\alpha}{\tilde a\tilde\alpha}\,\Delta_3 .
\end{aligned}
$$

两个括号的分子是 $\delta^2+2\tilde\alpha\delta-k\tilde g^2$ 与 $\tilde\alpha^2+2\tilde\alpha\delta-k\tilde g^2$，由 $k\tilde g^2\le\tilde\alpha\delta$ 都为正，所以三式右边的系数都非负。∎ 前提逐拍保持也同 J.5.18：$a>0$ 推出 $\tilde a>0$；$g>0$ 与半正定给出 $\alpha,\delta>0$；$\tilde\alpha>0$（$b<0$ 时 $\tilde\alpha=\alpha+(k-1)(1-c)\lvert b\rvert$）；于是 $a'=\tilde a^2>0$，$g'>0$（正性），$\alpha',\delta'>0$，一拍之后仍是半正定的态。

**推论（手工推导）。** 设 $0<c<1$，$p$ 是 $g>0$ 的半正定的态，$\bar\vartheta>0$，$0\le\vartheta\le\bar\vartheta$。则对每个 $n$，第 $n$ 拍的 $\delta_n/g_n$、$g_n/\alpha_n$、$\alpha_n/a_n$ 对 $\vartheta$ 不减；以 $h=1$ 归一，$b_n$、$g_n$、$q_n$ 对 $\vartheta$ 不减，$\chi_n/\alpha_n$ 对 $\vartheta$ 不增；特别地，固定 $h,b,g$ 时 $\partial q_n/\partial\delta_0\ge0$。证明同 J.5.18 第 8 节的推论，改动如下：路径上 $kg^2\le\alpha\delta\le\alpha(\delta+\vartheta)$；$a=0$ 时 $\tilde a=\tfrac1k(1-c)\alpha>0$，第 $1$ 拍起 $a>0$；由 $h=\tfrac1k\bigl((k-1)a+\alpha\bigr)$、$b=\tfrac1k(\alpha-a)$，$b/h=\dfrac{1-a/\alpha}{1+(k-1)a/\alpha}$，$g/h=\dfrac{k\,g/\alpha}{1+(k-1)a/\alpha}$，$q=\dfrac{k\,\delta/\alpha}{1+(k-1)a/\alpha}$，$\chi/\alpha=1-\delta/\alpha-(k-1)g/\alpha$，而 $a/\alpha$ 不增，$g/\alpha$ 与 $\delta/\alpha$ 不减。∎

**严格性（手工推导）。** 把上面前两式相加，$\Delta_1'+\Delta_2'=\dfrac{2\delta^2}{\delta^2+k\tilde g^2}\,\Delta_1+\dfrac{2\tilde\alpha^2}{\tilde\alpha^2+k\tilde g^2}\,\tilde\Delta_2\ge m_\Delta\,(\Delta_1+\Delta_2)$，其中 $m_\Delta=\min\Bigl(\dfrac{2\delta^2}{\delta^2+k\tilde g^2},\dfrac{2\tilde\alpha^2}{\tilde\alpha^2+k\tilde g^2}\Bigr)>0$（用到 $\Delta_1,\Delta_2,\Delta_3\ge0$ 与 $\tilde\Delta_2\ge\Delta_2$）；在角点附近 $m_\Delta$ 接近 $2$。推论里第 $0$ 拍 $\Delta_1+\Delta_2=1/(\delta+\vartheta)>0$，所以每一拍都有 $\Delta_1+\Delta_2=\partial_\vartheta\ln(\delta_n/\alpha_n)>0$。

**向下封闭（手工推导）。** 设 $p$、$p_{\bar\vartheta}$ 如推论。第一份胜出就是 $q_n\to0$，而 $q_n(p)\le q_n(p_{\bar\vartheta})$，所以 $p_{\bar\vartheta}$ 第一份胜出推出 $p$ 第一份胜出。J.5.18 第 8 节的向下封闭另有关于 $\mathcal G_1$、$\mathcal G_2$ 的三条，这里不用。

**定理（手工推导；证明的 (2e) 另用到佩龙—弗罗贝尼乌斯定理，文献结果，未在本书形式化）。** 对每个 $k\ge2$ 与每个 $0<c<1$，

$$
\varrho^{(k)}_{\mathrm{crit}}(c)=\varrho^{(k)}_{\mathfrak T}(c)>k .
$$

$k=4$ 时等式就是 J.5.18 第 8 节的结论定理。那里在第三种的初态旁用内点命题（线上不动点处的锥与局部微分同胚），不用佩龙—弗罗贝尼乌斯定理；这里的 (2) 用的是 J.5.18 第 8 节推论 (ii) 证明里的论证，即第三种的初态只增加 $\delta$ 就属第二种。这条论证对每个 $k$ 成立，但在 $x^*>0$ 的不动点处要用佩龙—弗罗贝尼乌斯定理，所以这里的定理本身用到这条文献结果。证明的 (3) 引用第 2 节「$b<0$ 的轨道」的推论，只用其中两句：$\tfrac12<c<1$ 时权重之比不超过 $k$，$0<c\le\tfrac12$ 时归一的态收敛到 $I_{k+1}/(k+1)$。这两句的证明不经过鞍点的稳定曲面，所以定理不依赖稳定流形定理，也不依赖计算机辅助的证明；它们经由那里的 (ii) 用到第 4 节的陷阱定理，那是手工推导。

证明。以 $h=1$ 归一，下面略去上标 $(k)$ 与 $(c)$。(0) $\varrho_{\mathfrak T}>k$。取 $b=0$、$\delta=q<1$、$kg^2=q$（相干取满，半正定）。一拍之后 $b'=c^2g^2>0$，$g'-b'=cg(1+q-cg)>0$（$g<1$），由 (E4) $\mathfrak s'=(1+q)(q-1)+\tfrac{k-1}kc^2q$。记 $q_\circ$ 为 $q^2+\tfrac{k-1}kc^2q-1=0$ 的正根；左边在 $q=0$ 处是 $-1$，在 $q=1$ 处是 $\tfrac{k-1}kc^2>0$，所以 $0<q_\circ<1$。$q_\circ\le q<1$ 时这个态一拍之后 $\mathfrak s'\ge0$、$g'>b'>0$，进入 $\mathfrak T$ 而不在两条线上（$q=q_\circ$ 时是 $\mathfrak T$ 的边界点）；它的权重之比是 $k/q$，所以 $\varrho_{\mathfrak T}\ge k/q_\circ>k$。

(1) 约化。进入 $\mathfrak T$ 之后由第 4 节的前向不变一直 $q\ge1$，第一份不胜出，所以 $\varrho_{\mathfrak T}\le\varrho_{\mathrm{crit}}$。反过来，取第一份不胜出的态（设 $h>0$，$h=0$ 的态权重之比是 $0$，不影响上确界；$\delta=0$ 时半正定迫使 $g=0$，$q$ 恒为零，第一份胜出）。$g=0$ 时 $q'=q^2/h'\le q^2$，$q<1$ 则 $q_n\to0$，所以 $q\ge1$，$\varrho\le k$。$g>0$、$b\ge0$ 时，它在对称线上（$\varrho=k$），或由象限定理属第二种（某一拍进入 $\mathfrak T$ 而不在两条线上，计入 $\varrho_{\mathfrak T}$）或第三种（在 $\mathcal C$ 里）；第一种第一份胜出，已排除。$g>0$、$b<0$ 时，$b$ 一直为负则在 $\mathcal R_-$ 里（翻转的对称线上 $g>0$ 的态也在其中）；否则在首个 $b_n\ge0$ 的拍上 $g_n>0$（正性），由引理 L 不在对称线上（初态 $b<0$，不在对称线上），象限定理适用：第二种计入 $\varrho_{\mathfrak T}$（它的定义不限制初态的 $b$），第三种就是 $\mathcal C_-$。所以

$$
\varrho_{\mathrm{crit}}=\max\Bigl(k,\ \varrho_{\mathfrak T},\ \sup_{\mathcal C\cup\mathcal C_-}\varrho,\ \sup_{\mathcal R_-}\varrho\Bigr),
$$

由 (0)，$k$ 这一项可以去掉。只需证明 $\mathcal C\cup\mathcal C_-$ 与 $\mathcal R_-$ 里的 $p$ 都有 $\varrho(p)\le\varrho_{\mathfrak T}$。

(2) $p\in\mathcal C\cup\mathcal C_-$。记 $n_{\mathrm b}$ 为 $p$ 的轨道上首个 $b\ge0$ 的拍（$p\in\mathcal C$ 时 $n_{\mathrm b}=0$），第 $n_{\mathrm b}$ 拍之后它属第三种，$q_n(p)\to1$。(2a) $a(p)=0$，即 $b=1$（$\mathcal C_-$ 的初态 $b<0$，碰不到这个面）。若 $\varrho(p)\ge k$，即 $\delta\le1$，则 $d\ge0$；$\alpha=k$，半正定给出 $g^2\le\delta\le1$，所以 $\chi=d+(k-1)(1-g)\ge0$，态在 $\mathrm I$ 里：在对称线上则不属第三种，不在线上则由第 3 节「$\mathcal G_1$ 里线外的态第一份胜出」第一份胜出，都与 $p\in\mathcal C$ 矛盾。所以这样的 $p$ 有 $\varrho(p)<k<\varrho_{\mathfrak T}$。以下设 $a(p)>0$（$b<0$ 时 $a>1$）。(2b) 对 $0<\vartheta\le\bar\vartheta$：由推论 $q_n(p_\vartheta)\ge q_n(p)\to1$，所以 $p_\vartheta$ 第一份不胜出；$b_{n_{\mathrm b}}(p_\vartheta)\ge b_{n_{\mathrm b}}(p)\ge0$，$g>0$（正性）。第 $n_{\mathrm b}$ 拍的 $p_\vartheta$ 不在对称线上：否则由引理 L，$p_\vartheta$ 本身在对称线上，$b=g$、$\delta+\vartheta=1$，于是 $p$ 有 $b=g$、$\delta<1$、$d=\chi>0$，在 $\mathrm I$ 里而不在线上，第一份胜出，矛盾。所以象限定理适用于第 $n_{\mathrm b}$ 拍的 $p_\vartheta$：第一种已排除，它属第二种或第三种。(2c) 设第 $n_{\mathrm b}$ 拍的 $p_{\bar\vartheta}$ 属第三种，要推出矛盾。这时每个 $p_\vartheta$（$0\le\vartheta\le\bar\vartheta$）在第 $n_{\mathrm b}$ 拍都属第三种：若某个 $p_\vartheta$ 属第二种，则某一拍 $n\ge n_{\mathrm b}$ 它在 $\mathfrak T$ 里，$q_n\ge1$，$\chi_n\le0$（$\mathfrak T$ 里 $\chi=-\mathfrak s-(k-1)(g-b)\le0$），由推论 $q_n(p_{\bar\vartheta})\ge1$、$\chi_n(p_{\bar\vartheta})\le0$，$p_{\bar\vartheta}$ 那一拍在闭的 $\mathrm{III}=\{d\le0,\ \chi\le0\}$ 里；而由象限定理第 3 条，第三种的轨道永远停在 $\mathrm{II}$ 或 $\mathrm{IV}$ 里，按第 1 节（照 J.5.18 第 1 节）的定义 $\mathrm{II}=\{d>0,\ \chi<0\}$、$\mathrm{IV}=\{d<0,\ \chi>0\}$，两者都与 $\mathrm{III}$ 不交，矛盾。(2d) 由引理 Q4，$p_\vartheta$ 归一的态收敛到对称线上的不动点，记它的 $x$ 为 $x^*(\vartheta)$。$b_n$ 对 $\vartheta$ 不减，所以 $x^*(\vartheta)$ 不减；$[0,1]$ 里 $\Upsilon$ 的不动点至多三个（$0$ 与 $x_\pm$），所以有非退化的区间 $[\vartheta_1,\vartheta_2]\subseteq[0,\bar\vartheta]$，其上 $x^*(\vartheta)$ 是常数，记为 $x^*$。归一的 $b_n$、$g_n$、$q_n$ 对 $\vartheta$ 不减，夹在 $\vartheta_1$ 与 $\vartheta_2$ 两端的值之间，两端都收敛到 $(x^*,x^*,1)$，所以在 $[\vartheta_1,\vartheta_2]$ 上 $(b_n,g_n,q_n)$ 一致地收敛到 $(x^*,x^*,1)$；$x^*=0$ 的角点也是这样。

(2e) 设 $x^*>0$。先说 $x^*<1$：不动点关系左减右在 $x=1$ 处是 $(1-c)^2>0$，抛物线的顶点在 $\tfrac{k-1}{2k}<1$，所以每个正的不动点（含鞍结点处的二重根与 $c=\tfrac12$ 时的 $\tfrac{k-1}k$）都小于 $1$；于是那里 $a=1-x^*>0$、$g=x^*>0$。引理里 $\Delta'$ 的三式对任何路径都成立，把 $\tilde\Delta_2$ 展开之后，它们的系数矩阵 $\mathcal N$（在一个态处取值，对态零次齐次）就是归一的一拍在坐标 $\bigl(\ln\tfrac\delta g,\ln\tfrac g\alpha,\ln\tfrac\alpha a\bigr)$ 里的雅可比矩阵；这组坐标在 $a,g>0$ 处是归一的态的光滑坐标（由它依次解出 $a/\alpha$、$g/\alpha$、$\delta/\alpha$）。在坐标 $(b;d,\chi)$ 里，这个不动点处归一的一拍的雅可比矩阵是块上三角的（$(d',\chi')=V(d,\chi)$，线上 $d=\chi=0$，归一是除以 $h'=1+kc^2x^{*2}$），对角块是 $\Upsilon'(x^*)$ 与本节的 $M$。所以 $\mathcal N_*=\mathcal N(1,x^*,x^*,1)$ 的本征值是 $\Upsilon'(x^*)$ 与 $M$ 的两个本征值。由「横向的乘子」，$\det(I-M)<0$ 对每个不动点 $x>0$ 成立（鞍结点处的二重根也在内），所以 $M$ 有一个大于 $1$ 的本征值，$\mathcal N_*$ 的谱半径 $\varkappa>1$。$a>0$、$g>0$、$c<1$ 时 $\mathcal N$ 除第三行第一列为零外的元素都为正，所以它不可约。由佩龙—弗罗贝尼乌斯定理（文献结果，未在本书形式化），$\mathcal N_*$ 有分量都为正的左本征向量 $\mathbf l=(l_1,l_2,l_3)$，$\mathbf l\,\mathcal N_*=\varkappa\,\mathbf l$；由连续性，这个不动点的一个邻域里逐分量 $\mathbf l\,\mathcal N\ge\tfrac12(1+\varkappa)\,\mathbf l$。由 (2d)，有 $n_{\mathrm u}$ 使 $n\ge n_{\mathrm u}$ 时 $[\vartheta_1,\vartheta_2]$ 上的轨道都在这个邻域里，于是 $\mathbf l\cdot\Delta_{n+1}\ge\tfrac12(1+\varkappa)\,\mathbf l\cdot\Delta_n$，而 $\mathbf l\cdot\Delta_{n_{\mathrm u}}\ge\min(l_1,l_2)(\Delta_1+\Delta_2)_{n_{\mathrm u}}$ 在 $[\vartheta_1,\vartheta_2]$ 上有正的下界（严格性）。所以 $\int_{\vartheta_1}^{\vartheta_2}\mathbf l\cdot\Delta_n\,\mathrm d\vartheta\to\infty$；而这个积分是 $\mathbf l$ 与两端三个对数比之差的内积，两端都收敛到这个不动点，那里三个比有限且为正，所以它趋于零，矛盾。设 $x^*=0$（角点）：由 (2d)，$b_n,g_n\to0$、$q_n\to1$ 在 $[\vartheta_1,\vartheta_2]$ 上一致成立，所以有 $n_{\mathrm u}$ 使 $n\ge n_{\mathrm u}$ 时对每个 $\vartheta$ 有 $m_\Delta\ge\tfrac32$，由严格性 $(\Delta_1+\Delta_2)_{n+1}\ge\tfrac32(\Delta_1+\Delta_2)_n$；第 $n_{\mathrm u}$ 拍的 $\Delta_1+\Delta_2$ 在 $[\vartheta_1,\vartheta_2]$ 上连续且为正，最小值为正；于是 $\int_{\vartheta_1}^{\vartheta_2}(\Delta_1+\Delta_2)_n\,\mathrm d\vartheta=\ln\tfrac{\delta_n}{\alpha_n}(p_{\vartheta_2})-\ln\tfrac{\delta_n}{\alpha_n}(p_{\vartheta_1})\to\infty$，而两端的 $\delta_n/\alpha_n=q_n/\bigl(1+(k-1)b_n\bigr)$ 都趋于 $1$，矛盾。

(2f) 所以第 $n_{\mathrm b}$ 拍的 $p_{\bar\vartheta}$ 属第二种：$p_{\bar\vartheta}$ 某一拍进入 $\mathfrak T$ 而那时不在两条线上，$\varrho(p_{\bar\vartheta})\le\varrho_{\mathfrak T}$。令 $\bar\vartheta\to0$，$\varrho(p_{\bar\vartheta})=k/(\delta+\bar\vartheta)\to\varrho(p)$，所以 $\varrho(p)\le\varrho_{\mathfrak T}$。

(3) $p\in\mathcal R_-$。$\tfrac12<c<1$ 时由第 2 节「$b<0$ 的轨道」的推论，$\varrho(p)\le k<\varrho_{\mathfrak T}$。设 $0<c\le\tfrac12$。由同一推论，$p$ 归一的态收敛到 $I_{k+1}/(k+1)$，所以 $q_n(p)\to1$；$b<0$，所以 $a>1$。由推论 $q_n(p_{\bar\vartheta})\ge q_n(p)\to1$，$p_{\bar\vartheta}$ 第一份不胜出。断言 $p_{\bar\vartheta}\notin\mathcal R_-$。否则对 $0\le\vartheta\le\bar\vartheta$，$b_n(p)\le b_n(p_\vartheta)\le b_n(p_{\bar\vartheta})<0$，且 $q_n(p_\vartheta)\ge q_n(p)\to1$，所以每个 $p_\vartheta$ 都在 $\mathcal R_-$ 里，都收敛到 $I_{k+1}/(k+1)$；归一的 $b_n$、$g_n$、$q_n$ 夹在两端之间，在 $[0,\bar\vartheta]$ 上一致地收敛，同 (2e) 的角点情形矛盾。所以 $p_{\bar\vartheta}$ 的轨道有首个 $b\ge0$ 的拍；那一拍 $g>0$，由引理 L 不在对称线上（初态 $b<0$），象限定理适用：第一种已排除，第二种给出 $\varrho(p_{\bar\vartheta})\le\varrho_{\mathfrak T}$，第三种时 $p_{\bar\vartheta}\in\mathcal C_-$，由 (2) 也有 $\varrho(p_{\bar\vartheta})\le\varrho_{\mathfrak T}$。令 $\bar\vartheta\to0$。∎

**推论（手工推导；(ii) 里“恰有一个”一句经由定理证明的 (2e) 另用到佩龙—弗罗贝尼乌斯定理）。** 设 $k\ge2$、$0<c<1$。(i) 对每个 $g>0$ 的半正定的态（含 $a=0$ 的）与每个 $n$，固定 $h,b,g$ 时 $\partial q_n/\partial\delta_0\ge0$。(ii) 设 $b\ge0$、$g>0$、$a>0$，固定 $(h,b,g)$，记 $\delta_{\min}=kg^2/\alpha$ 为半正定允许的最小的 $\delta$。第一份胜出的 $\delta$ 构成区间 $[\delta_{\min},\delta_{\mathrm{crit}})$，可以是空的；某一拍进入 $\mathfrak T$ 而那时不在两条线上的 $\delta$ 构成非空的区间 $(\delta_{\mathrm{crit}},\infty)$，或者是整个 $[\delta_{\min},\infty)$；两者在 $[\delta_{\min},\infty)$ 里都是相对开的。两者都非空时，恰有一个 $\delta_{\mathrm{crit}}$ 两者都不属于：$b=g$ 时它是对称线上的 $\delta_{\mathrm{crit}}=h$，否则它属象限定理第三种。第一份胜出的集合为空时，$\delta_{\min}$ 的态属第二种或第三种。

证明。(i) 就是单调性的推论。(ii) 由 Q0 与正性，这些态此后一直 $b\ge0$、$g>0$，按象限定理，除对称线上的点外，第一份胜出就是第一种，进入 $\mathfrak T$ 而不在两条线上就是第二种。第一份胜出向下封闭：$q_n(p)\le q_n(p_{\bar\vartheta})$。进入 $\mathfrak T$ 向上封闭：设 $p$ 第 $n$ 拍在 $\mathfrak T$ 里而不在两条线上，$\bar\vartheta>0$；由推论 $q_n(p_{\bar\vartheta})\ge q_n(p)\ge1$、$\chi_n(p_{\bar\vartheta})/\alpha_n(p_{\bar\vartheta})\le\chi_n(p)/\alpha_n(p)\le0$，第 $n$ 拍的 $p_{\bar\vartheta}$ 在 $\mathrm{III}$ 里，$b\ge0$、$g>0$；它不在对称线上，否则由引理 L $p_{\bar\vartheta}$ 本身在对称线上，$b=g$、$\delta+\bar\vartheta=h$，于是 $p$ 有 $d=\chi>0$，在 $\mathrm I$ 里而不在线上，第一份胜出，与 $p$ 进入 $\mathfrak T$ 矛盾；由进入定理 (i)，它在有限拍内进入 $\mathfrak T$ 而不在两条线上。进入 $\mathfrak T$ 的 $\delta$ 不空：一拍之后的 $h'$、$b'$ 与 $\delta$ 无关，$b'>0$，而 $g'$ 与 $\delta'$ 随 $\delta$ 无界增长，所以 $\delta$ 足够大时一拍之后就在 $\mathfrak T$ 里、$g'>b'>0$。相对开：由引理 R，第一种与第二种的初态某一拍进入 $\operatorname{int}\mathrm I$ 或 $\operatorname{int}\mathrm{III}$，这是开条件；进入 $\operatorname{int}\mathrm I$ 的态由第 3 节「$\mathcal G_1$ 里线外的态第一份胜出」第一份胜出，以 $b\ge0$、$g>0$ 进入 $\operatorname{int}\mathrm{III}$ 的态由进入定理进入 $\mathfrak T$ 而不在两条线上。至多一个：两种都不是的态属第三种或在对称线上。若 $\delta_1<\delta_2$ 都是这样的值：$\delta_1$ 属第三种时，由定理证明的 (2)（取 $p$ 为 $\delta_1$ 的态，$n_{\mathrm b}=0$，$\bar\vartheta=\delta_2-\delta_1$），$\delta_2$ 属第二种；$\delta_1$ 在对称线上时 $b=g$、$\delta_1=h$，$\delta_2$ 的态有 $d=\chi=h-\delta_2<0$，在 $\operatorname{int}\mathrm{III}$ 里，也属第二种；都矛盾。至少一个：两者都非空时，连通的 $[\delta_{\min},\infty)$ 不能被两个不交的非空相对开集覆盖。由这三条与两个封闭性即得所述的形状；第一份胜出的集合为空而进入的集合是 $(\delta_{\mathrm{crit}},\infty)$ 时，$[\delta_{\min},\delta_{\mathrm{crit}}]$ 里的点两种都不是，所以 $\delta_{\mathrm{crit}}=\delta_{\min}$。∎

**序（定义）。** 对 $a>0$、$g>0$ 的半正定的态，记三个比与它们的对数

$$
r_1=\frac{\delta}{\sqrt k\,g},\qquad r_2=\frac{\sqrt k\,g}{\alpha},\qquad r_3=\frac{\alpha}{a},\qquad \zeta_i=\ln r_i,\qquad \boldsymbol\zeta=(\zeta_1,\zeta_2,\zeta_3).
$$

它们与定理证明 (2e) 的坐标 $\bigl(\ln\tfrac\delta g,\ln\tfrac g\alpha,\ln\tfrac\alpha a\bigr)$ 三个坐标依次只差常数 $-\tfrac12\ln k$、$+\tfrac12\ln k$、$0$，所以 $\Delta_1,\Delta_2,\Delta_3$ 与 $\mathcal N$ 不变。半正定与 $g>0$ 给出 $\alpha,\delta>0$；由 $a/\alpha=1/r_3$、$\sqrt k\,g/\alpha=r_2$、$\delta/\alpha=r_1r_2$，这样的态归一之后由 $\boldsymbol\zeta$ 唯一决定；反过来，每个 $\boldsymbol\zeta\in\mathbb R^3$ 给出 $a,\alpha,g,\delta>0$ 的态（$h=\tfrac1k\bigl((k-1)a+\alpha\bigr)>0$），它半正定当且仅当 $kg^2\le\alpha\delta$，即 $\zeta_1\ge\zeta_2$。这是半空间，所以在 $\boldsymbol\zeta$ 坐标里半正定的区域是凸的；$b\ge0$ 就是 $\alpha\ge a$，即 $\zeta_3\ge0$。对这样的两个态，$p\preceq p'$ 指 $\zeta_i(p)\le\zeta_i(p')$（$i=1,2,3$），$p\prec p'$ 指 $p\preceq p'$ 而两者归一之后不同；这里的 $\preceq$ 比较态的三个比，不是第 3 节矩阵之间的 $\preceq$。一拍二次齐次，所以第 $n$ 拍的 $\boldsymbol\zeta$ 与归一无关。以 $h=1$ 归一（sympy 核对）：

$$
b=\frac{r_3-1}{r_3+k-1},\qquad g=\frac{\sqrt k\,r_2r_3}{r_3+k-1},\qquad q=\frac{k\,r_1r_2r_3}{r_3+k-1},\qquad \frac\chi\alpha=1-r_1r_2-\frac{k-1}{\sqrt k}\,r_2 .
$$

所以 $b$ 只随 $r_3$ 增，$g$ 随 $r_2,r_3$ 增而与 $r_1$ 无关，$q$ 随三个比都增，$\chi/\alpha$ 随 $r_1,r_2$ 减而与 $r_3$ 无关；这对 $b<0$ 的态也成立，$\chi$ 与 $\chi/\alpha$ 同号。于是 $p\preceq p'$ 时归一的 $b,g,q$ 在 $p$ 处不大于在 $p'$ 处，$\chi/\alpha$ 不小于。

**保序（命题，手工推导）。** 设 $0<c<1$，$p\preceq p'$ 是 $a>0$、$g>0$ 的半正定的态（$b$ 可正可负）。则对每个 $n$，$p_n\preceq p'_n$；若 $p\prec p'$，则 $n\ge2$ 时 $\zeta_i(p_n)<\zeta_i(p'_n)$ 对 $i=1,2,3$ 都成立。

证明。记 $\hat p_\vartheta$（$0\le\vartheta\le1$）为 $\boldsymbol\zeta(\hat p_\vartheta)=(1-\vartheta)\boldsymbol\zeta(p)+\vartheta\boldsymbol\zeta(p')$ 的态，$\hat p_0=p$，$\hat p_1=p'$。半正定的区域在这组坐标里是凸的，所以每个 $\hat p_\vartheta$ 都是 $a>0$、$g>0$ 的半正定的态。沿轨道这些条件保持，与 $b$ 的符号无关：$\tilde a,\tilde\alpha$ 是 $a,\alpha$ 的正系数组合，所以 $a'=\tilde a^2>0$、$\alpha'=\tilde\alpha^2+k\tilde g^2>0$，$g'>0$（正性），$\delta'>0$，一拍之后仍半正定（单调性引理末尾）。第 $n$ 拍的态是初态的多项式，所以 $\boldsymbol\zeta\bigl((\hat p_\vartheta)_n\bigr)$ 对 $\vartheta$ 光滑；同 (2e)，记它对 $\vartheta$ 的导数为 $\Delta_n=(\Delta_1,\Delta_2,\Delta_3)_n$。$\Delta_0=\boldsymbol\zeta(p')-\boldsymbol\zeta(p)$ 与 $\vartheta$ 无关，逐分量非负。单调性引理的三式对任何路径成立，所以每一拍 $\Delta_{n+1}=\mathcal N\Delta_n\ge0$（$\mathcal N$ 在 $(\hat p_\vartheta)_n$ 处取值），于是 $\boldsymbol\zeta(p'_n)-\boldsymbol\zeta(p_n)=\int_0^1\Delta_n\,\mathrm d\vartheta\ge0$。严格性看 $\mathcal N$ 的各元。两个括号的分子由去相干的恒等式 $\tilde\alpha\delta-k\tilde g^2=c^2(\alpha\delta-kg^2)+(1-c)\bigl((1+c)h+(k-1)cb\bigr)\delta\ge0$ 分别不小于 $\delta^2+\tilde\alpha\delta$ 与 $\tilde\alpha^2+\tilde\alpha\delta$，都为正，所以 $\mathcal N_{11},\mathcal N_{22}>0$；$\mathcal N_{12}=\tfrac{\tilde\alpha}{\tilde\alpha+\delta}$、$\mathcal N_{21}=\tfrac{\delta}{\tilde\alpha+\delta}$ 为正；$\mathcal N_{32}=\tfrac{2k\tilde g^2}{\tilde\alpha^2+k\tilde g^2}>0$ 用到 $g>0$；第三列是第二列的 $\tfrac{(k-1)(1-c)a}{k\tilde\alpha}$ 倍再在第三行加上 $\tfrac{2ca\alpha}{\tilde a\tilde\alpha}$，用 $a>0$、$c<1$ 都为正；$\mathcal N_{31}=0$。这就是 (2e) 里用到的“除第三行第一列为零外各元都为正”。两个这样的矩阵之积的每个元都为正：它的 $(i,j)$ 元不小于左边矩阵的 $(i,2)$ 元乘右边矩阵的 $(2,j)$ 元，而第二列与第二行全为正。所以 $p\prec p'$（$\Delta_0\ge0$、$\Delta_0\ne0$）时 $\Delta_2>0$ 逐分量成立；此后 $\mathcal N$ 的每一行都有正的元，$\Delta_n>0$ 对 $n\ge2$ 保持。$\Delta_n$ 对 $\vartheta$ 连续，所以 $n\ge2$ 时积分逐分量为正。∎

**上集与下集（手工推导）。** 设 $0<c<1$，$p\preceq p'$ 如保序命题。(i) $p'$ 第一份胜出则 $p$ 第一份胜出；对偶地，$p$ 第二份胜出则 $p'$ 第二份胜出。(ii) 若 $p$ 第 $n$ 拍在 $\mathfrak T$ 里，则 $p'$ 第 $n$ 拍在闭的 $\mathrm{III}=\{d\le0,\ \chi\le0\}$ 里；若再有 $b_n(p')\ge0$ 而第 $n$ 拍的 $p'$ 不在对称线上，则 $p'$ 在有限拍内进入 $\mathfrak T$，那时不在两条线上，此后第二份胜出。证明：由保序命题与上面的单调性，$q_n(p)\le q_n(p')$，(i) 的两句都由此得到。(ii)：$\mathfrak T$ 里 $q\ge1$、$\chi=-\mathfrak s-(k-1)(g-b)\le0$，所以 $q_n(p')\ge q_n(p)\ge1$，$\chi_n(p')/\alpha_n(p')\le\chi_n(p)/\alpha_n(p)\le0$；后半句是进入定理 (i)，那里要的 $g>0$ 由正性给出。∎ 本节前面的向下封闭与推论 (ii) 证明里的向上封闭是这两条沿 $e_\delta$ 的情形。

**线段上的极限（引理，手工推导；极限是对称线上 $x^*>0$ 的不动点的情形另用到佩龙—弗罗贝尼乌斯定理，文献结果，未在本书形式化）。** 设 $0<c<1$，$p\prec p'$ 是 $a>0$、$g>0$ 的半正定的态，$\hat p_\vartheta$ 如保序命题的证明。记 $\mathcal F$ 为下面这个有限集：对称线上的不动点 $(b,g,q)=(x^*,x^*,1)$（$x^*\in[0,1]$，$\Upsilon(x^*)=x^*$），以及 $\tfrac12<c<1$ 时面 $g=0$ 上的鞍点 $(b,g,q)=(b_-,0,q^*)$（第 2 节「$b<0$ 的轨道」）。不可能每个 $\hat p_\vartheta$（$0\le\vartheta\le1$）归一的轨道都收敛到 $\mathcal F$ 里的点。

证明。设都收敛，推出矛盾。以 $h=1$ 归一，把 $\hat p_\vartheta$ 的极限写成 $(b,g,q)$ 三个坐标，记为 $\boldsymbol\pi(\vartheta)\in\mathcal F$。(1) 极限是常数的子区间。归一的 $b_n,g_n,q_n$ 对 $\vartheta$ 都不减（保序命题与序的定义里的单调性），所以 $\boldsymbol\pi(\vartheta)$ 的三个坐标作为逐点极限也都不减。若 $\vartheta<\vartheta'<\vartheta''$ 而 $\boldsymbol\pi(\vartheta)=\boldsymbol\pi(\vartheta'')$，则 $\boldsymbol\pi(\vartheta')$ 逐坐标夹在两个相等的值之间，与它们相等；所以 $\boldsymbol\pi$ 取同一个值的 $\vartheta$ 构成区间。$\mathcal F$ 有限，有限个区间覆盖 $[0,1]$，其中一个有内点：有 $\vartheta_1<\vartheta_2$ 使 $\boldsymbol\pi$ 在 $[\vartheta_1,\vartheta_2]$ 上是常数，记为 $\boldsymbol\pi_*$。(2) 一致收敛。归一的 $b_n,g_n,q_n$ 夹在 $\vartheta_1$ 与 $\vartheta_2$ 两端的值之间，两端都收敛到 $\boldsymbol\pi_*$，所以在 $[\vartheta_1,\vartheta_2]$ 上一致地收敛到 $\boldsymbol\pi_*$。(3) 增长的正线性泛函。设 $\boldsymbol\pi_*$ 是对称线上 $x^*>0$ 的不动点。由 (2e)，$x^*<1$，所以那里 $a=1-x^*>0$、$g=x^*>0$，$\boldsymbol\zeta$ 有限；$\mathcal N_*=\mathcal N(1,x^*,x^*,1)$ 的谱半径 $\varkappa>1$，它有分量都为正的左本征向量 $\mathbf l$（佩龙—弗罗贝尼乌斯定理），在这个不动点的一个邻域里逐分量 $\mathbf l\,\mathcal N\ge\tfrac12(1+\varkappa)\,\mathbf l$。$\mathcal N$ 在归一的态上连续，由 (2) 有 $n_{\mathrm u}\ge2$ 使 $n\ge n_{\mathrm u}$ 时 $[\vartheta_1,\vartheta_2]$ 上的轨道都在这个邻域里；因为 $\Delta_n\ge0$，$\mathbf l\cdot\Delta_{n+1}\ge\tfrac12(1+\varkappa)\,\mathbf l\cdot\Delta_n$。由保序命题的证明，$\Delta_{n_{\mathrm u}}>0$ 逐分量成立且对 $\vartheta$ 连续，所以 $\mathbf l\cdot\Delta_{n_{\mathrm u}}$ 在 $[\vartheta_1,\vartheta_2]$ 上有正的下界，$\int_{\vartheta_1}^{\vartheta_2}\mathbf l\cdot\Delta_n\,\mathrm d\vartheta\to\infty$。而这个积分等于 $\mathbf l\cdot\bigl(\boldsymbol\zeta((\hat p_{\vartheta_2})_n)-\boldsymbol\zeta((\hat p_{\vartheta_1})_n)\bigr)$，两端收敛到同一个有限的 $\boldsymbol\zeta$，所以它趋于零，矛盾。设 $\boldsymbol\pi_*$ 在面 $g=0$ 上，即角点或鞍点。那里 $\tilde g=0$、$\delta>0$、$\tilde\alpha>0$：角点处 $\delta=\tilde\alpha=1$；鞍点处 $\delta=q^*>0$，$\tilde\alpha=1+(k-1)cb_-=1-(k-1)c\lvert b_-\rvert>0$，因为 $-\tfrac1{k-1}<b_-<0$（第 2 节 C3）。$m_\Delta$ 是归一的态的连续函数，在这两点等于 $2$，所以由 (2) 有 $n_{\mathrm u}\ge2$ 使 $n\ge n_{\mathrm u}$ 时在 $[\vartheta_1,\vartheta_2]$ 上 $m_\Delta\ge\tfrac32$；「严格性」里的不等式只用到 $\Delta\ge0$ 与 $a>0$，对这条线段同样成立，给出 $(\Delta_1+\Delta_2)_{n+1}\ge\tfrac32(\Delta_1+\Delta_2)_n$。$(\Delta_1+\Delta_2)_{n_{\mathrm u}}$ 对 $\vartheta$ 连续且为正，所以 $\int_{\vartheta_1}^{\vartheta_2}(\Delta_1+\Delta_2)_n\,\mathrm d\vartheta=\ln\tfrac{\delta_n}{\alpha_n}(\hat p_{\vartheta_2})-\ln\tfrac{\delta_n}{\alpha_n}(\hat p_{\vartheta_1})\to\infty$，而两端的 $\delta_n/\alpha_n=q_n/\bigl(1+(k-1)b_n\bigr)$ 收敛到同一个有限的正数（角点是 $1$，鞍点是 $q^*/\bigl(1-(k-1)\lvert b_-\rvert\bigr)$，分母为正），矛盾。∎ 这就是定理证明 (2d)、(2e) 的论证：那里只用到 $\Delta_n\ge0$ 与 $\Delta_{n+1}=\mathcal N\Delta_n$，对 $\boldsymbol\zeta$ 坐标里任意方向的线段一样成立，面 $g=0$ 上的鞍点与角点用同一条论证。

**两份都不胜出的态（定义）。** 记 $\mathcal D$ 为 $a>0$、$g>0$ 的半正定的态（归一之后），在 $\boldsymbol\zeta$ 坐标里就是 $\{\zeta_1\ge\zeta_2\}$；由保序命题的证明，归一的一拍把 $\mathcal D$ 映入 $\mathcal D$。记 $\mathcal W_1$、$\mathcal W_2$ 为 $\mathcal D$ 里第一份胜出、第二份胜出的态，$\mathcal E=\mathcal D\setminus(\mathcal W_1\cup\mathcal W_2)$ 为 $\mathcal D$ 里两份都不胜出的态。用「角点」里的 $\Theta(x)=kc^2x^2-(k-1)c^2x+(1-2c)$，非零不动点满足 $\Theta(x)=0$，而 $\Upsilon(x)-x=-x\Theta(x)/(1+kc^2x^2)$（sympy 核对）；$\Theta(-\tfrac1k)=\Theta(1)=(1-c)^2>0$，$\Theta(0)=1-2c$。

**都不胜出的态的去向（引理，手工推导）。** 设 $0<c<1$，$p\in\mathcal E$。则 $p$ 归一的轨道收敛，并且恰属下面一种。(i) $p$ 在对称线上（$0<x<1$）：$x_n$ 单调地收敛到 $\Upsilon$ 在 $[0,1]$ 里的一个不动点，$\tfrac12<c<1$ 时是 $x_+$。(ii) $p$ 不在对称线上而某一拍 $b\ge0$：从首个这样的拍起属象限定理第三种，收敛到对称线上的不动点 $(1,x^*,x^*,1)$，$x^*\in[0,1]$。(iii) $b$ 一直为负，即 $p\in\mathcal R_-$：$0<c\le\tfrac12$ 时收敛到角点；$\tfrac12<c<1$ 时，或者 $p$ 在翻转的对称线上而收敛到那条线上的 $x_-$，即 $(1,x_-,-x_-,1)$，或者 $p$ 收敛到鞍点 $(b_-,0,q^*)$。特别地，极限都在 $\mathcal F$ 里，只有 $\tfrac12<c<1$ 时翻转的线上的态例外；$\tfrac12<c<1$ 时，$\mathcal D$ 里归一的轨道收敛到 $(1,x_-,-x_-,1)$ 的态恰是翻转的线上的态。

证明。三种互斥：对称线上 $g>0$ 的态 $b=g>0$。(i) 对称线在一拍下不变，$\Upsilon$ 在 $[-\tfrac1k,1]$ 上严格增（第 5 节），$\Upsilon(0)=0$，$1-\Upsilon(1)=(1-c)^2/(1+kc^2)\ge0$，所以 $\Upsilon$ 把 $[0,1]$ 映入自身，$x_n$ 单调有界，收敛到一个不动点。$\tfrac12<c<1$ 时 $\Theta(0)<0<\Theta(1)$，$[0,1]$ 里的不动点只有 $0$ 与 $x_+$，$(0,x_+)$ 上 $\Theta<0$、$\Upsilon(x)>x$，$(x_+,1]$ 上 $\Theta>0$、$\Upsilon(x)<x$，所以极限是 $x_+$。(ii) 首个 $b\ge0$ 的拍上 $g>0$（正性）；初态 $b\ge0$ 时那一拍就是 $p$，不在对称线上；初态 $b<0$ 时 $p$ 不在对称线上，由引理 L 那一拍也不在。象限定理适用：第一种第一份胜出，第二种第二份胜出，都已排除，所以属第三种，由第 3 条（引理 Q4）收敛到对称线上的不动点。(iii) $p$ 有 $g_0>0$、$b$ 一直为负、第一份不胜出，就是 $\mathcal R_-$ 的定义；其余是第 2 节「$b<0$ 的轨道」的推论，只差翻转的线上的极限：线在一拍下不变，线上一拍是 $\Upsilon$ 限制在 $[-\tfrac1k,0)$ 上；$\tfrac12<c<1$ 时 $\Theta(-\tfrac1k)>0>\Theta(0)$，$[-\tfrac1k,0)$ 里 $\Theta$ 只有零点 $x_-$，$[-\tfrac1k,x_-)$ 上 $\Upsilon(x)>x$，$(x_-,0)$ 上 $\Upsilon(x)<x$，所以 $x_n$ 单调地收敛到 $x_-$。末句：收敛到 $x_-<0$ 的态 $b_n$ 最终为负，由 Q0 一直为负；$q_n\to1$，第一份不胜出，所以在 $\mathcal R_-$ 里，而收敛到鞍点的态不收敛到 $x_-$，所以它在翻转的线上。∎

**定理（两份都不胜出的态两两不可比；手工推导，经由「线段上的极限」在 $x^*>0$ 的情形另用到佩龙—弗罗贝尼乌斯定理，文献结果，未在本书形式化）。** 对每个 $k\ge2$ 与每个 $0<c<1$，$\mathcal E$ 里没有两个态满足 $p\prec p'$。

证明。设 $p\prec p'$ 都在 $\mathcal E$ 里，$\hat p_\vartheta$ 如保序命题的证明。每个 $\hat p_\vartheta$ 在 $\mathcal D$ 里；若它第一份胜出，由上集与下集 (i)，$p$ 第一份胜出；若它第二份胜出，由对偶，$p'$ 第二份胜出；所以每个 $\hat p_\vartheta$ 都在 $\mathcal E$ 里。线段上两个不同的点可比：$\vartheta<\vartheta'$ 时 $\boldsymbol\zeta(\hat p_{\vartheta'})-\boldsymbol\zeta(\hat p_\vartheta)=(\vartheta'-\vartheta)\bigl(\boldsymbol\zeta(p')-\boldsymbol\zeta(p)\bigr)$ 逐分量非负而不为零。翻转的对称线上两个不同的态不可比：以 $h=1$、$b=-\beta$、$g=\beta$、$\delta=1$ 写，$r_1=1/(\sqrt k\,\beta)$ 随 $\beta$ 减，$r_2=\sqrt k\,\beta/\bigl(1-(k-1)\beta\bigr)$ 随 $\beta$ 增。所以线段上至多一个点在翻转的对称线上，可以取 $0\le\vartheta_a<\vartheta_b\le1$ 使 $[\vartheta_a,\vartheta_b]$ 上没有这样的点。由「都不胜出的态的去向」，这一段上每个态归一的轨道都收敛到 $\mathcal F$ 里的点。$\hat p_{\vartheta_a}\prec\hat p_{\vartheta_b}$，它们之间的线段就是 $\vartheta\in[\vartheta_a,\vartheta_b]$ 这一段，与「线段上的极限」矛盾。∎ 特别地，$\mathcal C\cup\mathcal C_-$ 里 $a>0$ 的态在 $\mathcal E$ 里，两两不可比；沿 $e_\delta$ 比较时，这就是临界比定理证明 (2) 的结论。

**两块胜出的区域是开集（引理，手工推导）。** 设 $0<c<1$。(a) $\mathcal D$ 里的态第一份胜出，当且仅当它某一拍在 $\{d>0,\ \chi>0\}$ 里。(b) $\mathcal D$ 里的态第二份胜出，当且仅当它某一拍在 $\mathfrak T$ 的内部 $\{\delta>h,\ g>\lvert b\rvert\}$ 里，也当且仅当它某一拍在 $\mathfrak T$ 里而那时不在两条线上。所以 $\mathcal W_1$ 与 $\mathcal W_2$ 都是 $\mathcal D$ 里的（相对）开集。

证明。(a) “当”：$\{d>0,\chi>0\}$ 在 $\mathrm I=\mathcal G_1$ 里而不在对称线上（线上 $d=0$），由第 3 节「$\mathcal G_1$ 里线外的态第一份胜出」。“仅当”：设 $q_n\to0$，则从某一拍起 $q_n<1$，$d_n>0$。由 $\tilde\alpha-(1-c)h=c\alpha\ge0$，$\alpha'\ge\tilde\alpha^2\ge(1-c)^2h^2$；$q\le1$ 时 $\lvert b\rvert\le h$、$g^2\le h\delta\le h^2$，所以 $h'\le(1+kc^2)h^2$（两式都由 sympy 核对）。于是 $q_n\le1$ 的拍之后 $\alpha_{n+1}/h_{n+1}\ge(1-c)^2/(1+kc^2)$，$\delta_n/\alpha_n\to0$。半正定给出 $\sqrt k\,g/\alpha\le\sqrt{\delta/\alpha}$，由 $\chi/\alpha=1-\delta/\alpha-\tfrac{k-1}{\sqrt k}\cdot\tfrac{\sqrt k\,g}{\alpha}$ 得 $\chi_n/\alpha_n\to1$，所以某一拍 $d_n>0$、$\chi_n>0$。(b) “当”：$\mathfrak T$ 的内部里 $\mathfrak s>0$，不在两条线上（两条线上 $\delta=h$），由第 4 节的陷阱定理（它不限制 $b$ 的符号）第二份胜出。“仅当”：设第二份胜出。$b$ 一直为负时由 C1 第二份不胜出，所以某一拍 $b\ge0$；对称线上 $q\equiv1$，所以 $p$ 不在对称线上，同「都不胜出的态的去向」的 (ii)，首个 $b\ge0$ 的拍不在对称线上，象限定理适用；第一种 $q_n\to0$，第三种 $q_n\to1$，所以属第二种：某一拍在 $\mathfrak T$ 里而不在两条线上。剩下证明：$\mathfrak T$ 里不在两条线上而 $g>0$ 的态，一拍之后在 $\mathfrak T$ 的内部。记 $\tilde b=cb$、$\tilde g=cg$。由 (E4) 与直接展开（sympy 核对）

$$
\mathfrak s'=(h+\delta)\,\mathfrak s+(k-1)c^2(g^2-b^2),\qquad g'-b'=\tilde b\,\mathfrak s+(\tilde g-\tilde b)\bigl(h+\delta+(k-2)\tilde b-\tilde g\bigr),\qquad g'+b'=-\tilde b\,\mathfrak s+(\tilde g+\tilde b)\bigl(h+\delta+(k-2)\tilde b+\tilde g\bigr).
$$

$\mathfrak T$ 里 $\mathfrak s\ge0$、$g\ge\lvert b\rvert$：第一式两项非负，同时为零当且仅当 $\mathfrak s=0$ 且 $g=\lvert b\rvert$，即在两条线之一上，所以 $\mathfrak s'>0$。$b\ge0$ 时，由 Q0 $b'\ge0$；半正定给出 $g^2\le h\delta$，所以 $\tilde g\le c\sqrt{h\delta}<h+\delta$，第二式的括号为正，两项非负，同时为零当且仅当 $g=b$ 且 $b\,\mathfrak s=0$，由 $g>0$ 即 $g=b$、$\mathfrak s=0$，在对称线上；所以 $g'>b'=\lvert b'\rvert$。$b<0$ 时，$(k-1)b\ge-h$ 给出 $\lvert\tilde b\rvert\le\tfrac{ch}{k-1}$。第三式写成 $g'+b'=\lvert\tilde b\rvert\,\mathfrak s+(\tilde g-\lvert\tilde b\rvert)\bigl(h+\delta-(k-2)\lvert\tilde b\rvert+\tilde g\bigr)$，括号不小于 $h+\delta-\tfrac{k-2}{k-1}ch>0$，两项非负，同时为零当且仅当 $\mathfrak s=0$ 且 $g=\lvert b\rvert$，在翻转的线上。第二式另可写成 $g'-b'=\lvert\tilde b\rvert\bigl(2h-(k-2)\lvert\tilde b\rvert\bigr)+\tilde g\bigl(\tilde\alpha+\delta-\tilde g\bigr)$（sympy 核对）；$(k-2)\lvert\tilde b\rvert\le\tfrac{k-2}{k-1}ch<2h$，$\tilde\alpha>0$，$\delta\ge h$ 给出 $\tilde g\le c\sqrt{h\delta}\le c\delta<\delta$，所以两项都为正。于是线外 $\mathfrak s'>0$、$g'>\lvert b'\rvert$，一拍之后在 $\mathfrak T$ 的内部。所以 $\mathcal W_1$ 与 $\mathcal W_2$ 分别是 $\{d>0,\chi>0\}$ 与 $\mathfrak T$ 的内部在归一的一拍的各次迭代下的原像之并；归一的一拍在 $\mathcal D$ 上连续，这两个集合是开的，所以 $\mathcal W_1$、$\mathcal W_2$ 是 $\mathcal D$ 里的开集。∎

**定理（分界面是一张图；手工推导，经由上一条定理另用到佩龙—弗罗贝尼乌斯定理，文献结果，未在本书形式化）。** 设 $k\ge2$、$0<c<1$。写 $\boldsymbol\zeta=\mathbf y+\tau\,(1,1,1)$，$\mathbf y=(y_1,y_2,y_3)$ 在平面 $\{\zeta_1+\zeta_2+\zeta_3=0\}$ 上，$\tau=\tfrac13(\zeta_1+\zeta_2+\zeta_3)$；$\zeta_1-\zeta_2=y_1-y_2$，所以 $\mathcal D$ 对应 $\mathcal H\times\mathbb R$，$\mathcal H=\{\mathbf y:y_1\ge y_2\}$ 是闭半平面。则有函数 $f:\mathcal H\to\mathbb R$，使 $\mathcal D$ 里的态满足

$$
p\in\mathcal W_1\iff\tau<f(\mathbf y),\qquad p\in\mathcal E\iff\tau=f(\mathbf y),\qquad p\in\mathcal W_2\iff\tau>f(\mathbf y),
$$

并且 $\mathbf y\ne\mathbf y'$ 时 $\lvert f(\mathbf y)-f(\mathbf y')\rvert<\lVert\mathbf y-\mathbf y'\rVert_\infty$（$\lVert\cdot\rVert_\infty$ 取三个分量的绝对值的最大者）。所以 $f$ 连续，$\mathcal E$ 是 $f$ 的图，同胚于闭半平面，它的边（$y_1=y_2$）恰是 $\mathcal E$ 里相干取满（$kg^2=\alpha\delta$）的态。这些只说 $\mathcal D$ 里的态：$g=0$ 或 $a=0$ 而两份都不胜出的态（例如角点与 $\tfrac12<c<1$ 时的鞍点）不在这张图上。

证明。固定 $\mathbf y$，沿 $(1,1,1)$ 三个比一起增，$\zeta_1-\zeta_2$ 不变，整条线都在 $\mathcal D$ 里，线上 $\tau$ 小的态在 $\tau$ 大的态之下。以 $h=1$ 归一，由序的定义里的式子：$\tau\to-\infty$ 时三个比都趋于 $0$，$q\to0$、$\chi/\alpha\to1$，态在 $\{d>0,\chi>0\}$ 里，属 $\mathcal W_1$；$\tau\to+\infty$ 时 $q\to\infty$，$g\to\infty$ 而 $\lvert b\rvert\le1$，态在 $\mathfrak T$ 的内部，属 $\mathcal W_2$。由上集与下集，线上 $\mathcal W_1$ 向下封闭、$\mathcal W_2$ 向上封闭；由上面的引理两者在线上都是开的，又都不空；直线连通，所以两者不能覆盖整条线，线上至少有一个 $\mathcal E$ 的点，由上一条定理至多一个，记为 $\tau=f(\mathbf y)$。它之下的点不在 $\mathcal W_2$ 里（否则它也在 $\mathcal W_2$ 里），所以在 $\mathcal W_1$ 里；同理它之上的点在 $\mathcal W_2$ 里。若 $f(\mathbf y)-f(\mathbf y')\ge\lVert\mathbf y-\mathbf y'\rVert_\infty$，则两个图上的点之差 $(\mathbf y-\mathbf y')+\bigl(f(\mathbf y)-f(\mathbf y')\bigr)(1,1,1)$ 逐分量非负而不为零，两个 $\mathcal E$ 的态可比，与上一条定理矛盾；交换 $\mathbf y,\mathbf y'$ 同理。$\mathbf y\mapsto\mathbf y+f(\mathbf y)(1,1,1)$ 连续、单射，逆是投影，所以图同胚于 $\mathcal H$；$\boldsymbol\zeta$ 是 $\mathcal D$ 到 $\{\zeta_1\ge\zeta_2\}$ 的同胚（序的定义）。边 $y_1=y_2$ 就是 $\zeta_1=\zeta_2$，即 $kg^2=\alpha\delta$。∎

**推论（手工推导；(a) 经由两条定理另用到佩龙—弗罗贝尼乌斯定理）。** 设 $k\ge2$、$0<c<1$。(a) 设 $p\prec p'$ 都在 $\mathcal D$ 里。$p$ 两份都不胜出则 $p'$ 第二份胜出；$p'$ 两份都不胜出则 $p$ 第一份胜出。所以在 $\mathcal D$ 里每条逐分量不减的曲线上（参数增加时 $\boldsymbol\zeta$ 逐分量不减，不同的参数给出不同的态），依次是第一份胜出的点、至多一个两份都不胜出的点、第二份胜出的点；曲线连通而两端分属第一份胜出与第二份胜出时，恰有一个两份都不胜出的点。这里第二份胜出与“某一拍进入 $\mathfrak T$ 而那时不在两条线上”是一回事（开集引理 (b)）。本节前面推论 (ii) 的 $\delta$ 线（$b\ge0$）是一个特例；去掉 $b\ge0$（仍要 $a>0$、$g>0$）结论仍成立，但那个两份都不胜出的点可以在 $b$ 一直为负的 $\mathcal R_-$ 里，不一定属象限定理第三种。(b) $0<c<c_{\mathrm{sn}}(k)$ 时，$\mathcal E$ 里的态归一之后都收敛到角点。$\tfrac12<c<1$ 时，$\mathcal E$ 是三块的不交并：归一的轨道收敛到对称线上 $x_+$ 的态、翻转的对称线上 $g>0$ 的态（恰是收敛到 $(1,x_-,-x_-,1)$ 的态）、收敛到鞍点 $(b_-,0,q^*)$ 的态。这里不说各块在图里的拓扑。

证明。(a) $p\in\mathcal E$ 时，由上集与下集 (i) $p'$ 不第一份胜出，由上一条定理 $p'$ 不在 $\mathcal E$ 里，所以第二份胜出；另一句同理。曲线上两个点可比，由此与向下、向上封闭得到所说的次序；两端分属两类而曲线连通时，由开集引理两类在曲线上都是相对开的不交非空集，不能覆盖曲线，所以有一个点两份都不胜出，由上一条定理至多一个。(b) 由「都不胜出的态的去向」。$0<c<c_{\mathrm{sn}}(k)$ 时 $[0,1]$ 上 $\Upsilon$ 的不动点只有 $0$（「鞍结点」），所以 (i)、(ii) 的极限是角点；$c<\tfrac12$，所以 (iii) 的态也收敛到角点。$\tfrac12<c<1$ 时 (i) 的极限是 $x_+$，(ii) 的极限由象限定理第 3 条是 $x_+$，(iii) 的态是翻转的线上的态（收敛到 $x_-$）与收敛到鞍点的态；三个极限不同，所以三块不交，翻转的线上的态恰是收敛到 $x_-$ 的态。∎

**第三种的三个极限（命题，手工推导；另用到稳定流形定理与强稳定流形定理，文献结果，未在本书形式化）。** 设 $k\ge2$。(i) $0<c<\tfrac12$ 时，象限定理第三种的初态里，归一的轨道收敛到角点的一类不空（$c<c_{\mathrm{sn}}(k)$ 时由存在定理与「角点」即得）。(ii) $c_{\mathrm{sn}}(k)<c<\tfrac12$ 时，收敛到 $x_+$ 的与收敛到 $x_-$ 的两类也不空。(iii) $c=c_{\mathrm{sn}}(k)$ 时，收敛到二重不动点 $x=\tfrac{k-1}{2k}$ 的一类也不空。$0<c<c_{\mathrm{sn}}(k)$ 时极限只有角点，$\tfrac12\le c<1$ 时只有 $x_+$（「角点」，手工推导，不用稳定流形定理）。所以每个 $0<c<1$ 上出现哪些极限都已确定。哪些初态去哪个极限见下一段「极限的判别」，那里的判别对 $c_{\mathrm{sn}}(k)\le c<\tfrac12$ 是完整的。

证明。以 $h=1$ 归一，归一的一拍在 $(b,g,q)$ 里的分母是 $h'=1+(k-1)c^2b^2+c^2g^2\ge1$，所以它处处解析。(1) 线性化。角点处的雅可比矩阵是 $\operatorname{diag}(2c,2c,2)$（「角点」），$c<\tfrac12$ 时两个本征值在 $(0,1)$ 里、一个是 $2$，稳定方向是 $b$、$g$ 两个方向。在对称线上的每一点，换到坐标 $(b;d,\chi)$：$(d',\chi')=V(d,\chi)$（第 1 节），线上 $d=\chi=0$，归一是除以 $h'$，所以雅可比矩阵是分块上三角的，左上是 $\Upsilon'(x)$，右下是 $L(x)/(1+kc^2x^2)$，在不动点处就是 $M$（sympy 核对）。记 $\sigma=\sqrt{(k-1)^2c^2+8kc-4k}$，则 $x_\pm=\tfrac{(k-1)c\pm\sigma}{2kc}$，$\Theta'(x_\pm)=\pm c\sigma$；由 $\Upsilon(x)-x=-x\Theta(x)/(1+kc^2x^2)$，在 $\Theta=0$ 处 $\Upsilon'(x)-1=-x\Theta'(x)/(1+kc^2x^2)$，所以 $\Upsilon'(x_\pm)-1=\mp c\sigma x_\pm/(1+kc^2x_\pm^2)$。$c>c_{\mathrm{sn}}(k)$ 给出 $\sigma>0$，$c<\tfrac12$ 给出 $0<x_-<x_+$（「鞍结点」），所以 $\Upsilon'(x_+)<1<\Upsilon'(x_-)$；又由「线上的映射」里 $\Upsilon'$ 的式子 $\Upsilon'>0$，所以 $\Upsilon'(x_+)\in(0,1)$。由「横向的乘子」，$M$ 的两个本征值都为正，一个小于 $1$、一个大于 $1$。所以三个不动点都是双曲的，雅可比矩阵可逆，稳定方向的维数分别是 $2$（角点）、$2$（$x_+$）与 $1$（$x_-$）；$x_-$ 处的稳定方向属于 $M$ 的那个小于 $1$ 的本征值，它不等于 $\Upsilon'(x_-)$，所以本征向量的 $(d,\chi)$ 分量不为零，不沿线。(2) 由稳定流形定理，三个不动点的局部稳定流形是 $C^1$ 的，维数是 $2,2,1$，在不动点处与稳定方向相切，上面的点的轨道收敛到那个不动点。(3) 取点。三个不动点处半正定是严格的：角点 $a=\alpha=\delta=1$、$g=0$；$x_\pm$ 处 $a=1-x>0$，$\alpha\delta-kg^2=(1-x)(1+kx)>0$。所以附近的点都是 $a>0$ 的半正定的态。角点：局部稳定流形是 $(b,g)$ 小圆盘上的图，取其上 $b>0$、$g>0$、$b\ne g$ 的点，它不在对称线上。$x_+$：对称线在一拍下不变，$\Upsilon$ 增而 $\Upsilon'(x_+)<1$，线上 $x_+$ 附近的一段收敛到 $x_+$，在局部稳定流形里；流形是二维的，不止这一段，所以有不在线上的点，它们靠近 $x_+>0$，$b>0$、$g>0$。$x_-$：局部稳定流形是一条与线横截的曲线，除 $x_-$ 外的点 $(d,\chi)\ne(0,0)$，不在线上，且 $b>0$、$g>0$。这些点的轨道收敛到 $q=1$ 的不动点，$q_n\to1$；第一种 $q_n\to0$，第二种 $q_n\to\infty$，都排除，由象限定理的三分法它们属第三种。角点的那一段只用到 $0<c<\tfrac12$（那时角点是双曲的，雅可比矩阵可逆），所以对 $c=c_{\mathrm{sn}}(k)$ 也成立，这就是 (i)；$x_\pm$ 的两段用到 $c>c_{\mathrm{sn}}(k)$，这是 (ii)。(4) $c=c_{\mathrm{sn}}(k)$。这时 $\Theta(x)=kc^2\bigl(x-\tfrac{k-1}{2k}\bigr)^2$，二重不动点 $x=\tfrac{k-1}{2k}$ 不是双曲的：由 $\Upsilon'(x)-1=-x\Theta'(x)/(1+kc^2x^2)$ 与 $\Theta'(\tfrac{k-1}{2k})=0$，沿线的乘子是 $1$。「横向的乘子」的论证对每个不动点 $x>0$ 成立，不用 $c>c_{\mathrm{sn}}(k)$，所以 $M$ 的两个本征值都为正，一个小于 $1$、一个大于 $1$。雅可比矩阵在 $(b;d,\chi)$ 里分块上三角，三个本征值是 $1$ 与 $M$ 的两个，都不为零，所以一拍在这一点附近是解析的局部微分同胚。这里用强稳定流形定理（文献结果，未在本书形式化）：若局部微分同胚在不动点处的雅可比矩阵的谱分成模小于 $\mathsf p$ 与模大于 $\mathsf p$ 的两部分，$0<\mathsf p<1$，则有一个过不动点、在那里与前一部分的本征空间相切的局部 $C^1$ 不变流形，其上的点的轨道以 $O(\mathsf p^n)$ 收敛到不动点。取 $\mathsf p$ 在 $M$ 的较小本征值与 $1$ 之间：前一部分只有这个本征值，所以这个流形是一条 $C^1$ 曲线，在不动点处与这个本征值的本征向量相切；由分块上三角，这个本征向量的 $(d,\chi)$ 分量是 $M$ 的本征向量，不为零，所以曲线与对称线（$d=\chi=0$）横截，在不动点附近只在不动点处与线相交。曲线上其余的点不在线上，靠近 $\tfrac{k-1}{2k}>0$，所以 $b>0$、$g>0$，并且是 $a>0$ 的半正定的态（(3) 里 $x_\pm$ 处的两个式子对 $x=\tfrac{k-1}{2k}<1$ 同样成立）；它们的轨道收敛到这个 $q=1$ 的不动点，由 (3) 的同样理由属第三种。这是 (iii)。∎

**极限的判别（手工推导）。** 设 $k\ge2$、$c_{\mathrm{sn}}(k)\le c<\tfrac12$。这时 $0<x_-\le x_+<1$（$\Theta(1)=(1-c)^2>0$，而 $\Theta$ 的顶点 $\tfrac{k-1}{2k}<1$），$[0,1]$ 上 $\Theta\le0$ 恰在 $[x_-,x_+]$ 上，第三种的极限是 $0$、$x_-$、$x_+$ 之一（$c=c_{\mathrm{sn}}(k)$ 时 $x_-=x_+=\tfrac{k-1}{2k}$）。沿用「角点」里的记号、两条恒等式与那里证明的事实：第三种的轨道永远停在 $\mathrm{II}$（$g_n>b_n$、$q_n<1$、$b_n<1$）或永远停在 $\mathrm{IV}$（$b_n>g_n$、$q_n>1$），$g_n>0$。由「线上的映射」，$\Upsilon(x)=x-x\Theta(x)/(1+kc^2x^2)$ 在 $[0,1]$ 上递增。$\mathrm{II}$ 里 $h'_n>1+kc^2b_n^2$，$\mathrm{IV}$ 里 $h'_n<1+kc^2b_n^2$。由两条恒等式，第三种轨道上的一拍满足五条不等式；第 5 条用到 $\Upsilon_{\mathrm{IV}}(x)=x-x\Theta(x)/(1+(k-1)c^2x^2)=cx\bigl(2+(k-1)cx-cx^2\bigr)/(1+(k-1)c^2x^2)$，它在 $[0,1]$ 上严格增（导数的分子是 $c\bigl(2-3cx^2+(k-1)cx(2-2cx-c^2x^3)\bigr)$，$c\le\tfrac12$、$0\le x\le1$ 时 $2-3cx^2\ge\tfrac12$、$2-2cx-c^2x^3\ge\tfrac34$），并且 $\Upsilon_{\mathrm{IV}}(x_\pm)=x_\pm$。1. $\mathrm{II}$ 里 $\Theta(b_n)\le0$ 时 $b_{n+1}>b_n$（「角点」）。2. $\mathrm{II}$ 里 $\Theta(b_n)>0$ 时 $b_{n+1}>b_n-b_n\Theta(b_n)/h'_n>b_n-b_n\Theta(b_n)/(1+kc^2b_n^2)=\Upsilon(b_n)$。3. $\mathrm{II}$ 里 $\Theta(b_n)\ge0$ 时 $g_{n+1}<g_n$：第二条恒等式括号里三项都不为正，后两项为负。4. $\mathrm{IV}$ 里 $\Theta(b_n)\ge0$ 时 $b_{n+1}<\Upsilon(b_n)$：第一条恒等式右边第二项不为正，$b_n<1$ 时为负；又 $\Theta(b_n)/h'_n\ge\Theta(b_n)/(1+kc^2b_n^2)$，$b_n=1$ 时 $\Theta(1)=(1-c)^2>0$ 使这一步严格。5. $\mathrm{IV}$ 里 $b_n\le x_+$ 时 $b_{n+1}<x_+$：$b_n\le x_-$ 时由 4，$b_{n+1}<\Upsilon(b_n)\le x_-$；$x_-<b_n<x_+$ 时 $\Theta(b_n)<0$，第一条恒等式右边第二项不为正，又 $g_n>0$ 给出 $h'_n>1+(k-1)c^2b_n^2$，所以 $b_{n+1}<b_n-b_n\Theta(b_n)/(1+(k-1)c^2b_n^2)=\Upsilon_{\mathrm{IV}}(b_n)<\Upsilon_{\mathrm{IV}}(x_+)=x_+$；$b_n=x_+$ 时 $\Theta(b_n)=0$，第一条恒等式右边第二项为负（$x_+<1$），所以 $b_{n+1}<b_n$。

由此有四条判别。(a) $\mathrm{II}$ 里若某一拍 $b_n\ge x_-$，则 $b_{n+1}>x_-$（$b_n\le x_+$ 时由 1，$b_{n+1}>b_n$；$b_n>x_+$ 时由 2，$b_{n+1}>\Upsilon(b_n)\ge\Upsilon(x_+)=x_+$），同样两种情形给出此后每一拍都不小于 $\min(b_{n+1},x_+)$；所以极限不小于 $\min(b_{n+1},x_+)>0$。$c>c_{\mathrm{sn}}(k)$ 时 $\min(b_{n+1},x_+)>x_-$，极限是 $x_+$；$c=c_{\mathrm{sn}}(k)$ 时极限是 $\tfrac{k-1}{2k}$。(b) $\mathrm{II}$ 里若某一拍 $g_n\le x_-$，则 $b_n<g_n\le x_-$，$\Theta(b_n)>0$（$\Theta(0)=1-2c>0$），由 3，$g_{n+1}<g_n\le x_-$；所以此后 $g$ 每拍严格减，极限小于 $x_-$，是角点。(c) $\mathrm{IV}$ 里若某一拍 $b_n\le x_-$，则 $\Theta(b_n)\ge0$，由 4，$b_{n+1}<\Upsilon(b_n)\le\min(b_n,x_-)$（$\Theta(b_n)\ge0$ 给出 $\Upsilon(b_n)\le b_n$，$\Upsilon$ 递增给出 $\Upsilon(b_n)\le\Upsilon(x_-)=x_-$）；所以此后 $b$ 每拍严格减，极限小于 $x_-$，是角点。(d) $\mathrm{IV}$ 里若某一拍 $x_-\le g_n$ 且 $b_n\le x_+$，则 $x_-\le g_n<b_n\le x_+$，$\Theta(b_n)\le0$，由「角点」，$g_{n+1}>g_n\ge x_-$；由 5，$b_{n+1}<x_+$；又 $b_{n+1}>g_{n+1}$。归纳，此后每一拍都有 $x_-\le g<b\le x_+$，$g$ 每拍严格增，极限大于 $x_-$，是 $x_+$。$\mathrm{II}$ 里反过来，极限是角点时 $g_n\to0$，极限是 $x_+>x_-$ 时 $b_n\to x_+$，条件都在某一拍成立。$\mathrm{IV}$ 里分情形。若每一拍 $b_n>x_+$，极限不小于 $x_+$，是 $x_+$。否则从第一个 $b_n\le x_+$ 的拍起，由 5，每一拍 $b_n\le x_+$，并且恰有下面一种：某一拍 $b_n\le x_-$，由 (c) 极限是角点；每一拍 $b_n>x_-$，而从那一拍起某一拍 $g_n\ge x_-$，由 (d) 极限是 $x_+$；每一拍 $b_n>x_-$，而从那一拍起每一拍 $g_n<x_-$，这时 $\Theta(b_n)\le0$，由「角点」，$g_n$ 严格增，极限在 $(0,x_-]$ 里，是 $x_-$。所以 $c_{\mathrm{sn}}(k)<c<\tfrac12$ 时，第三种的轨道去哪个极限如下表，每一格都是当且仅当。

| 轨道停在 | 极限是角点 | 极限是 $x_-$ | 极限是 $x_+$ |
| --- | --- | --- | --- |
| $\mathrm{II}$ | 某一拍 $g_n\le x_-$ | 每一拍 $b_n<x_-<g_n$ | 某一拍 $b_n\ge x_-$ |
| $\mathrm{IV}$ | 某一拍 $b_n\le x_-$ | 从某一拍起 $g_n<x_-<b_n\le x_+$ | 每一拍 $b_n>x_+$，或某一拍 $x_-\le g_n$ 且 $b_n\le x_+$ |

两个象限里三种情形都互斥并且穷尽（结论两两不同），所以判别是完整的。角点一格由某一拍的条件判定；$x_-$ 一格是另两格都不出现的情形，它的条件对每一拍（$\mathrm{II}$）或从某一拍起（$\mathrm{IV}$）都要成立，不能由有限拍看出：在 $\mathrm{II}$ 里，去 $x_-$ 的恰是 $x_-$ 每一拍都夹在 $b_n$ 与 $g_n$ 之间的轨道。$c=c_{\mathrm{sn}}(k)$ 时 $x_-=x_+$，表里 $\mathrm{IV}$ 行的 $x_-$ 一格与 $x_+$ 的第二个条件都是空的；那时判别也是完整的：这时 $\Theta\ge0$ 处处成立，由 3 与 4（$b_{n+1}<\Upsilon(b_n)\le b_n$），第三种轨道上 $\max(b_n,g_n)$（$\mathrm{II}$ 里是 $g_n$，$\mathrm{IV}$ 里是 $b_n$）每拍严格减；若某一拍 $\max(b_n,g_n)\le\tfrac{k-1}{2k}$，由 (b) 或 (c)，极限是角点；否则极限等于 $\lim\max(b_n,g_n)\ge\tfrac{k-1}{2k}>0$，是二重不动点。所以 $c=c_{\mathrm{sn}}(k)$ 时，极限是角点当且仅当某一拍 $\max(b_n,g_n)\le\tfrac{k-1}{2k}$，否则是二重不动点 $x=\tfrac{k-1}{2k}$。

**块的说法在 $c<\tfrac12$ 时（手工推导；另用到稳定流形定理，文献结果，未在本书形式化）。** $0<c<\tfrac12$ 时，第 3 节块的说法的门槛在另要求 $d>0$ 时也不能改大。设 $t>\tfrac1{k+1}$。由上面命题证明的 (1) 至 (3)，角点的局部稳定流形是 $(b,g)$ 小圆盘上的 $C^1$ 的图，在角点与 $(b,g)$ 平面相切，所以流形上的点趋于角点时 $q-1$ 与 $\lvert(b,g)\rvert$ 之比趋于零。取 $0<\mathsf r<1$，在流形上取 $b=\mathsf rg$、$g>0$ 足够小的点。它是 $a>0$ 的半正定的态，$b>0$、$g>0$、$b\ne g$，不在对称线上，轨道收敛到角点，$q_n\to1$，属第三种，两份都不胜出。第三种的轨道永远停在 $\mathrm{II}$ 或永远停在 $\mathrm{IV}$，而 $\mathrm{IV}$ 里 $b>g$（「角点」），这个点的 $b<g$，所以它在 $\mathrm{II}$ 里：$d>0$、$\chi<0$。$g>0$，所以块 $W$ 的最大本征值是单根。以 $h=1$ 归一，$g\to0$（$\mathsf r$ 固定）时 $(q-1)/g\to0$，所以

$$
\frac1g\,(W-I_2)=\begin{pmatrix}(k-1)\mathsf r&\sqrt k\\ \sqrt k&(q-1)/g\end{pmatrix}\ \longrightarrow\ \begin{pmatrix}(k-1)\mathsf r&\sqrt k\\ \sqrt k&0\end{pmatrix}.
$$

极限矩阵的最大本征值 $\mathsf u=\tfrac12\bigl((k-1)\mathsf r+\sqrt{(k-1)^2\mathsf r^2+4k}\bigr)$ 是单根，本征向量是 $(\mathsf u,\sqrt k)$，单位本征向量在第二份上的权重是 $k/(k+\mathsf u^2)$。$W$ 与 $W-I_2$ 的本征向量相同，单根的本征向量连续地依赖矩阵，所以这个点的权重 $\upsilon_2^2$ 趋于 $k/(k+\mathsf u^2)$。$\mathsf u$ 对 $\mathsf r$ 递增，$\mathsf r=1$ 时 $\mathsf u=k$，所以 $\mathsf r\to1^-$ 时 $k/(k+\mathsf u^2)$ 从上方趋于 $\tfrac1{k+1}$。先取 $\mathsf r<1$ 使 $k/(k+\mathsf u^2)<t$，再取 $g$ 足够小，就得到 $d>0$、最大本征值是单根、权重小于 $t$ 而两份都不胜出的态。∎

## $k=7$：八格的 $7+1$ 分法与第 39 章的量

**这只是代数上的对应（解释）。** 下表左列是本页的量在 $k=7$ 时的值或式子，中列是第 39 章 [§39.14](ch39-s44-indra-taiji-klein64-monad-complete-geometric-picture.md#sec-ch39-indra-taiji-klein64-monad-complete-geometric-picture)上式子相同或取值相同的量，右列是它所在的小节。本页的结论不依赖第 39 章，这些对应也不给第 39 章的任何断言增加证据层级。$k=7$ 的族不在 J.5 的两份接法里（第 1 节），所以这里的八格是本页的 $7+1$ 分法，不是 J.5 的 $4+4$。表中以 $\operatorname{Tr}\rho=7h+\delta=1$ 归一；$\nu$ 是对称线上的混合参数，与 J.5 的 $\eta=1-c$ 无关。

| 本页（$k=7$） | 第 39 章 | 小节 |
| --- | --- | --- |
| $J=\operatorname{diag}(I_7,-7)=I_8-8e_8e_8^{\!\top}$，$\operatorname{Tr}J=0$：八格按 $7+1$ 分 | 器官 4 的 `7 + 1 = 8` 破缺躯干 | [§39.14.2](ch39-s44-indra-taiji-klein64-monad-complete-geometric-picture.md#sec-ch39-44-2) |
| $\mathfrak s=\delta-h=\tfrac{8\delta-1}7$，所以 $\max(0,\mathfrak s)=\hat g(\delta)$ | $\hat g(\kappa)=\max\bigl(0,\tfrac{8\kappa-1}7\bigr)$ | [§39.14.2](ch39-s44-indra-taiji-klein64-monad-complete-geometric-picture.md#sec-ch39-44-2) |
| 对称线上 $x\ge0$ 时 $x=\tfrac{8\Lambda-1}7=\hat g(\Lambda)$ | 同一个 $\hat g$ | [§39.14.2](ch39-s44-indra-taiji-klein64-monad-complete-geometric-picture.md#sec-ch39-44-2) |
| 对称线上的态 $\rho=(1-\nu)\tfrac18\psi\psi^{\!\top}+\nu\tfrac18I_8$（$0\le\nu\le1$，$x=1-\nu$）的本征值是 $1-\tfrac78\nu$（单根）与 $\tfrac\nu8$（七重） | $\lambda_{\min}\bigl(\mathbf\Omega_{\mathrm{uni}}(\eta)\bigr)=\tfrac\eta8$（$\eta\in(0,1]$），$\eta=\tfrac13$ 时 $\tfrac1{24}$ | [§39.14.2](ch39-s44-indra-taiji-klein64-monad-complete-geometric-picture.md#sec-ch39-44-2)，[§39.14.3](ch39-s44-indra-taiji-klein64-monad-complete-geometric-picture.md#sec-ch39-44-3) |
| 角点 $\nu=1$：$\rho=I_8/8$，$\operatorname{Tr}\rho^2=\tfrac18$，$1-\operatorname{Tr}\rho^2=\tfrac78$ | $\eta=1$ 时 $\mathcal P_{\min}=\tfrac18$、$S_{\max}=\tfrac78$，底板 $\mathcal P(1)=\tfrac18$ | [§39.14.2](ch39-s44-indra-taiji-klein64-monad-complete-geometric-picture.md#sec-ch39-44-2)，[§39.14.3](ch39-s44-indra-taiji-klein64-monad-complete-geometric-picture.md#sec-ch39-44-3) |
| 鞍结点的二重不动点 $x=\tfrac37$（$\nu=\tfrac47$）：$\Lambda=\tfrac12=1-\Lambda$ | 自对偶核 $\kappa^*=1-\kappa^*=\tfrac12$ | [§39.14.1](ch39-s44-indra-taiji-klein64-monad-complete-geometric-picture.md#sec-ch39-44-1)，[§39.14.3](ch39-s44-indra-taiji-klein64-monad-complete-geometric-picture.md#sec-ch39-44-3) |

第二、三行是同一个仿射式 $t\mapsto\tfrac{8t-1}7$ 用在两个不同的量上：它把 $\tfrac18$（平的八格态每一格的值）送到 $0$，把 $1$ 送到 $1$。第四至六行都在本页的对称线上，第三种轨道收敛到的正是这条线上的点（第 2 节），而 $k=7$ 的鞍结点出现在 $c=c_{\mathrm{sn}}(7)=0.398111\ldots$。表里的每一项都是代数恒等或取值相同；第 39 章那些量的定义与证据以那一页为准。

## 三个顶点标架里的等幅向量

**三个标架里的等幅向量（精确枚举）。** 在 J.5 的一叶（四维）里，轴标架、偶的半整标架与奇的半整标架是三个正交标架。称单位向量在某个标架里“$m$ 格等幅”，若它在那个标架里恰有 $m$ 个坐标不为零且绝对值相等。逐个精确核对：

- (i) 二十四个顶点向量（三个顶点标架的成员）各在自己的标架里 $1$ 格等幅，在另两个标架里 $4$ 格等幅。
- (ii) 二十四个根向量 $(\pm e_a\pm e_b)/\sqrt2$（三个根标架的成员）在三个标架里都是 $2$ 格等幅。
- (iii) 在轴标架里 $m$ 格等幅的单位向量共 $8+24+32+16=80$ 个（$m=1,2,3,4$）；其中在另两个标架里也各自“若干格等幅、其余为零”的恰好 $48$ 个，即 $m=1,2,4$ 的全部 $8+24+16$ 个。$m=3$ 的 $32$ 个都不是：它们与 $\tfrac12(\pm1,\pm1,\pm1,\pm1)$ 的内积是 $\pm\tfrac1{2\sqrt3}$ 或 $\pm\tfrac3{2\sqrt3}$，都不为零，而一个标架里四个坐标都不为零时，等幅要求每个坐标的平方是 $\tfrac14$。若要求三个标架里的 $m$ 相同，只剩 (ii) 的 $24$ 个。

**对本页的意义（解释）。** 本页的族把第一份的方向 $\mathbf 1/\sqrt k$ 放在轴标架的 $k$ 格上。放进 J.5 的两份模型（$k\le4$）并且在三个顶点标架里都保持“若干格等幅”形状的，按 (iii) 只有 $k=1,2,4$ 三种，对应的门槛 $\tfrac1{k+1}$ 是 $\tfrac12$、$\tfrac13$、$\tfrac15$；$k=1$ 不在本页的定理里（它们要求 $k\ge2$），$k=3$ 的方向在另两个标架里不再是等幅的。这只是形状的计数：本页的定理只管轴标架的一拍，不说其余标架的一拍对这些族做什么。

## 数值（`NUM`）

- 一拍的不等式（第 1 至 4 节）：$k=2,3,5,7,12$ 上偏向边界的精确有理数抽样（$b=0,1$，$b\to-\tfrac1{k-1}$，$b=-\tfrac1k$，$d=0$，$\chi=0$，相干取满，$g=\lvert b\rvert$ 附近，$\psi$ 附近，按象限、$\mathfrak T$ 与 $\mathcal G_2$ 定向生成；$c$ 取到 $10^{-9}$ 与 $1-10^{-9}$、$\tfrac12$ 附近、$1/\sqrt k$ 与 $1/\sqrt{k+2}$ 附近），每个 $k$ 主跑六十万个态：Q0 至 Q4 里的不等式、引理 L、B1 至 B4、$\mathfrak T$ 与 $\mathcal G_2$ 的前向不变、$\varphi$ 的界、$m_{\mathrm{lo}}$ 的倍率、$\mathcal G_2$ 里 $q$ 的界、“$U<\tfrac1{k+1}$ 推出在 $\mathcal G$ 里、$d>0$、不在两条线上”、四个见证态，以及 $k=2,3,5,7$ 的 $\mathfrak P'\ge\mathfrak m\mathfrak P$，都没有违反。改坏的版本（去掉 Q2 的 $b\ge0$，把 $U<\tfrac1{k+1}$ 换成 $U<\tfrac1k$，把 $m_{\mathrm{lo}}$ 加上 $\tfrac12$，把引理 L 换成“$\chi'=0$ 推出 $d'>0$”等）在每个 $k$ 上都被发现。这是精确运算，但仍是抽样。
- 另一组各自写成的精确抽样，$k=2,3,4,7,12,50$，两个种子：每条不等式在每个 $k$ 上至少触发 $20859$ 次，没有违反（含一拍版本的引理 R）；$\mathfrak P'\ge\mathfrak m\mathfrak P$ 在 $k=12$ 与 $k=50$ 上分别有 $4784$ 与 $17529$ 次违反，与第 4 节一致（那里没有声称）。把 $\mathfrak m$ 改成 $1+2.4\eta/(k+1)$（超过 $\bar{\mathfrak m}$ 的一阶系数）在 $k=2,3,7$ 上分别有 $394$、$337$、$637$ 次违反。第三组较小的抽样（$k=2,3,4,7,12$，每个 $k$ 四千个偏向边界的态）也没有违反。
- 存在定理的见证态：$k=2,3,4,7,12,50$ 上各取 $85000$ 个有理的 $c$（含 $10^{-9}$ 与 $1-10^{-9}$），四个见证态都满足所称的性质。
- 横向的乘子：$k=2,3,4,5,7,12,50,200$ 上 $2022$ 个不动点，与第 5 节的论证一致（$x>0$ 处一个大于 $1$、一个小于 $1$，翻转的线上两个都大于 $1$）。
- 第 4 节的坏区间：在 $[1/\sqrt k,1)$ 上取两万个 $c$ 的浮点扫描，$k\le19$ 时没有 $\kappa_{\mathrm{lo}}>\kappa_{\mathrm{hi}}$ 的点；$k=20$ 时那样的 $c$ 约在 $[0.3060,0.3762]$ 里，$k=40$ 时约在 $[0.1770,0.4593]$ 里，$k=60$ 与 $k=100$ 也有。
- 带速率的陷阱定理（第 4 节）。第 1 条的常数 $\tfrac{2k}{k+c^2}$：$k=2,3,4,5,7,12,20,50,100$ 上 $369518$ 个精确有理数的态没有违反，$(q'-1)/\bigl(\tfrac{2k}{k+c^2}(q-1)\bigr)$ 的最小值是 $1+5\times10^{-15}$，在 $-b=g=\tfrac1k$、$q-1=10^{-14}$ 处。第 2 条：$216820$ 次 $b'>0$ 的精确变号没有违反。第 5 条：$99000$ 个有理的态的精确一拍（$\mathsf s$ 用八十位算，其中变号的 $8852$ 个）没有违反，$\mathsf s=1$ 而不在两条线上的 $18203$ 个态一拍之后都有 $\mathsf s>1$。直接迭代：$k=2,3,4,7,12,20,100$，$c$ 取 $0.01$、$0.34$、$1/\sqrt k$ 的 $1\pm10^{-6}$ 倍、$0.6$、$0.9$、$0.99$，二百五十位精度共 $2359$ 条轨道、$2484540$ 拍，逐拍核对五条与 $\mathfrak T$ 的不变，没有违反；所见最晚的变号在第 $296$ 拍（$k=2$、$c$ 贴近 $1/\sqrt2$、初态离翻转的线 $10^{-80}$）。$b\ge0$ 的一段另有：$k=2,3,7,12,20,30,100$，七个 $c$（含 $0.01$、$\tfrac{17}{50}$、$0.99$），五个初态，八十位精度共 $111570$ 拍（$\mathsf s>1$ 的拍），引理 17 的下界、倍率 $\mathsf m_k$ 与 $q\ge\mathsf s^2$ 都没有违反。拍数的上界（$\mathsf Q=10^{12}$）与实际的对照：$k=20$、$c=0.34$、$(b,g,\delta)=(1,1,1.01)$（$h=1$，在 $g=b$ 的边界上，拍数从第一拍之后算起再加一）实际第 $36$ 拍 $q>10^{12}$，上界是 $244$；$k=100$、$c=0.25$、同一初态实际 $107$ 拍，上界 $758$。$\mathfrak T$ 里 $b<0$ 的态（$k=2,7,20,100$ 各 $400$ 个，$c$ 取 $0.05$、$0.3$、$0.5$、$0.9$、$0.99$，含 $g$ 贴近 $\lvert b\rvert$ 的态）都在 $68$ 拍内变成 $b\ge0$，与第 4 条一致。
- 临界比（第 5 节）：$k=2,3,7,12$，每个 $k$ 取 $c=0.2,0.35,0.45,0.5,0.6,0.8,0.95$ 与 $c_{\mathrm{sn}}(k)\pm0.001$、$c_{\mathrm{sn}}(k)\pm0.01$，共 $44$ 组；扩展精度的浮点迭代，至多 $4\times10^5$ 拍，第一份胜出以进入 $\operatorname{int}\mathrm I$ 或以 $q<1$ 进入 $\mathcal G_2$ 判定、并确认此后 $q<10^{-40}$，进入 $\mathfrak T$ 以 $q>1$、$g\ge\lvert b\rvert$ 判定、并确认此后 $q>10^{40}$。沿 $\delta$ 扫描 $26400$ 条固定 $(h,b,g)$ 的线（三分之二 $b<0$），共 $10586400$ 个点：每条线上去向至多换一次（先第一份胜出、后进入 $\mathfrak T$），没有未判定的点。另对 $44000$ 条线（含 $b<0$、$g$ 接近 $\lvert b\rvert$ 与贴近 $b=-\tfrac1{k-1}$ 的线）二分分界，在 $\delta_{\mathrm{crit}}(1\pm\eta)$（$\eta=10^{-15}$ 到 $10^{-1}$）处共查 $705807$ 次：下侧都第一份胜出，上侧都进入 $\mathfrak T$；其中 $8630$ 条线在 $\delta_{\min}$ 处已进入 $\mathfrak T$（例如 $k=2$、$c=0.2$ 时 $1000$ 条里有 $234$ 条），即第一份胜出的集合为空的线（$b\ge0$ 时是推论 (ii) 里的那种情形）。相干取满的面上先沿面二分、再对 $b$ 搜索，得到面上分界点的权重之比的上确界，例如 $k=2$、$c=0.45$ 时是 $2.176887\ldots$，$k=12$、$c=0.95$ 时是 $106.769169\ldots$；$44$ 组里，把面上取到上确界的分界点沿 $e_\delta$ 推相对 $10^{-15}$ 到 $10^{-1}$ 的九个量，九次都进入 $\mathfrak T$，推相对 $10^{-12}$ 时进入 $\mathfrak T$ 的态的权重之比与面上的上确界只差这个相对量，例如 $k=7$、$c=\tfrac12$ 时是 $10.752855357778$ 对 $10.752855357788$（打印到小数点后 $12$ 位）；每组二分的 $1000$ 条线上分界的权重之比都不超过面上的上确界。这些与第 5 节的定理一致，$b\ge0$ 的线上也与推论 (ii) 一致，只是数值。
- 保序与分界面（第 5 节）：$k=2,3,4,7$，$c=0.1,0.3,0.45,0.5,0.6,0.9,0.99$，随机取 $p\preceq p'$（含只增一个比、增量小到 $10^{-12}$ 的），以 $80$ 位精度迭代 $30$ 拍，共 $33540$ 个比较，没有违反保序，$n\ge2$ 时都严格。$k=2,3,4,7$、$c=0.2$、$c_{\mathrm{sn}}(k)-0.01$、$c_{\mathrm{sn}}(k)+0.005$、$0.5$、$0.55$、$0.75$、$0.95$ 上 $840$ 条逐分量不减的线里 $733$ 条有分界，沿线没有出现进入 $\mathfrak T$ 的点之后又第一份胜出的点。沿 $(1,1,1)$ 的 $900$ 条线（$k=2,3,4,7$，$c=0.3$、$c_{\mathrm{sn}}(k)+0.01$、$0.5$、$0.6$、$0.9$，每组 $45$ 条，五分之一在边 $y_1=y_2$ 上）在所取的格点上都是第一份胜出的点在前、进入 $\mathfrak T$ 的点在后，分界点由相邻的这两类格点之间二分得到；每组 $990$ 对这样得到的分界点上 $\lvert f(\mathbf y)-f(\mathbf y')\rvert/\lVert\mathbf y-\mathbf y'\rVert_\infty$ 都不超过 $0.795$。$c=0.6,0.9$ 时，在 $260$ 拍内 $b$ 一直为负而轨道贴近鞍点的态里每组找到 $6$ 个分界点，每组 $15$ 对，没有一对可比。$c_{\mathrm{sn}}(k)<c<\tfrac12$ 的三个极限：$k=2,3,4,7$ 各取一个 $c$（$0.49$、$0.48$、$0.47$、$0.45$），三类各构造一个不在线上、$b>0$、$g>0$ 的初态，在所算的拍数内贴近对应的不动点（收敛到 $x_-$ 的那一类只在 $62$ 拍的打靶窗口内跟住）。判定只用本页已证的充分条件：严格在 $\mathcal G_1$ 或 $\mathcal G_2$ 里而不在两条线上的判为第一份胜出，严格在 $\mathfrak T$ 里、或 $b\ge0$ 而严格在 $\mathrm{III}$ 里的判为进入 $\mathfrak T$。这些只是旁证。
- 极限的判别（第 5 节）：以 $150$ 位精度迭代 $k=4$、$c=0.47$ 的十二条轨道，与 $c=c_{\mathrm{sn}}(k)$ 时 $k=4$ 的十二条、$k=2$ 的六条，每条都停在 $\mathrm{II}$ 或 $\mathrm{IV}$；判别里的条件在哪一拍成立与所算的末态一致。其中 $c=\tfrac49$ 的一条在所算的拍数内仍在 $\tfrac38$ 附近，但它在 $\mathrm{IV}$ 里，$b_n$ 已不大于 $\tfrac38$ 并且每拍减小，按判别去角点。另在 $k=2,4,7,20$ 上取一百一十条停在 $\mathrm{IV}$ 的第三种轨道（一百一十位），按整张表分类的结果与所算的末态一致。$\mathrm{IV}$ 里 $g_n\ge x_-$ 沿第三种轨道不是前向不变的：$k=20$、$c=0.2988$（$x_-=0.45856\ldots$、$x_+=0.49143\ldots$），$(b_0,g_0)=(0.95,\ x_-)$，对 $q$ 二分得到第三种的 $q_0=1.97376\ldots$，一拍之后 $g_1/x_-=0.98053\ldots$；这条轨道在所算的二百拍里每一拍 $b_n>x_+$，末态在 $x_+$ 旁（七十位精度）。$k=100$、$c=0.1654$、$(b_0,g_0)=(1,\ x_-)$ 时 $g_1/x_-=0.89820\ldots$、$g_2/x_-=0.88178\ldots$。所试的 $k$ 从 $2$ 到 $1000$ 的三百余条某一拍 $g_n\ge x_-$ 的第三种轨道都去 $x_+$。这些只是旁证。

## 尚未证明的部分

- 第三种的极限：$c_{\mathrm{sn}}(k)<c<\tfrac12$ 时，第 5 节「极限的判别」表里 $\mathrm{IV}$ 行 $x_+$ 一格能否简化成“某一拍 $g_n\ge x_-$”，即永远停在 $\mathrm{IV}$ 而某一拍 $g_n\ge x_-$ 的轨道是否都去 $x_+$。沿第三种轨道，$\mathrm{IV}$ 里 $g_n\ge x_-$ 不是前向不变的（第 8 节），所以这不能由前向不变得到。
- 带速率的陷阱定理对每个 $k\ge2$ 与每个 $0<c<1$ 已证（第 4 节）。没有证明的是只在两条线上为零的势（如 $\mathfrak P$）在整个 $\mathfrak T$ 上的每拍倍率：$\mathsf s-1$ 在 $\{q=1\}$ 与 $\{g=b>0\}$ 上也为零，所以那里的态要先走一拍，而本页没有证明第一拍之后的 $\mathsf s-1$ 能被初态的某个只在两条线上为零的量一致地控制。$\mathfrak P$ 那一族对 $k=6$ 与 $8\le k\le19$ 没有试；$k=12$ 用本页的常数不成立，别的常数没有试；$k\ge20$ 时它在某段 $c$ 上不够用，需要别的势函数（例如跨多拍的），没有找到。另有三条只有数值（`NUM`）：$b<0$ 的一拍里 $\mathsf s-1$ 的倍率能否取 $\tfrac{2k}{k+c^2}$ 而不是它的平方根（浮点网格上的下确界接近 $\tfrac{2k}{k+c^2}$）；$\mathsf m_k$ 是不是 $b\ge0$ 的一段的精确倍率（一拍的抽样里比值的最小值是 $1.0000009\ldots$）；变号所需的拍数关于到翻转的线的距离的上界。
- 门槛以下的拍数：$k\ne4$ 而 $(k+2)c^2\ge1$ 时（$k=7$ 是 $c\ge\tfrac13$）没有每拍的倍率，J.5.18 第 6 节另两段势函数与它们的证书没有推广；J.5.18 第 4 节进入 $\mathfrak T$ 的拍数显式上界也没有推广。
- 族外的态：一般的 $(k+1)$ 格态的门槛没有处理，J.5.17 第 9 节的问题在这里同样存在；第 7 节只数了形状，没有研究其余标架的一拍。
