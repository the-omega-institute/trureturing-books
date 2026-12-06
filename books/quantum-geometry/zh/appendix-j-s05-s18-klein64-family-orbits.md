# J.5.18 五槽族里轨道的去向：象限定理与拍数上界 {#sec-klein64-family-orbits}

[J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant) 第 1 节在五槽族里给出两个前向不变的区域：进入 $\mathcal G$ 而不在两条线上的态第一份胜出，进入陷阱区域 $\mathfrak T$ 而不在两条线上的态第二份胜出；落到两条线上的轨道两份都不胜出。剩下的问题有两个：有没有永不进入 $\mathcal G\cup\mathfrak T$ 的轨道（那里四分的第 4 种）；第一份胜出时要等多少拍。本页回答如下，全部只用带符号置换的门（扩展的族一条与第 7 节 (e) 的数值除外）。以 $(d,\chi)$ 的符号把族分成四个象限（第 1 节）。对 $0<c<1$ 与 $b\ge0$、$g>0$、不在对称线上的态，轨道恰属三种之一：进入第一象限，第一份胜出；进入第三象限，在有限拍内进入 $\mathfrak T$ 而不在两条线上，第二份胜出；永远停在第二象限或永远停在第四象限，归一的态收敛到对称线上 $\Upsilon$ 的不动点而永不落到线上，权重之比趋于 $4$，两份都不胜出（第 2 节的象限定理）。第三种对每个 $0<c<1$ 都不是空的，两个中间象限各有这样的轨道（第 3 节），所以四分的第 4 种不空；数值上，J.5.13 第 9 节的临界轨道就属于这一类。进入 $\mathfrak T$ 的拍数有依赖初态的显式上界，却没有与初态无关的上界（第 4 节）。$b<0$ 一直保持而 $g>0$ 的轨道第二份不胜出，不在翻转的对称线上时 $g$ 趋于 $0$；$\tfrac12<c<1$ 时，其中第一份也不胜出的初态恰是翻转的对称线上的态（权重之比恒为 $4$）与归一的轨道收敛到 $g=0$ 的面上一个鞍点的态（权重之比每一拍都在 $(3,4)$ 里），所以它们的权重之比不超过 $4$；$0<c\le\tfrac12$ 时它们都收敛到 $I_5/5$（第 5 节）。在 $\mathcal G$ 里（扩展的族里是 J.5.17 的 $\check{\mathcal G}$），三段势函数每拍至少乘以一个大于 $1$ 的倍率，所以判据 $u<u_*$ 在显式的拍数内成立；初态的 $U$（扩展的族里是 $U_\infty$）比 $\tfrac15$ 小 $\theta$ 时，拍数是 $O\bigl((\ln\tfrac1\theta+\ln\tfrac1{1-c})/(1-c)\bigr)$（第 6 节）。然后说明 $d\ge0$ 与 $\chi\ge0$ 这两条对一般的态意味着什么，以及为什么它们在族外不前向不变（第 7 节）。最后，对每个 $0<c<1$ 证明族的临界比 $\varrho_{\mathrm{crit}}$ 等于 $\varrho_{\mathfrak T}$：$\varrho_{\mathrm{crit}}$ 约化到三类初态，其中一类是进入 $\mathfrak T$ 的态。另两类初态里，一部分权重之比不超过 $4$；其余的旁边有权重之比任意接近、而进入 $\mathfrak T$ 的态，这一步用到只增加 $\delta$ 时轨道每一拍的三个比都不减。所以这两类的权重之比都不超过 $\varrho_{\mathfrak T}$（第 8 节）。

证据。第 1 节、第 2 节、第 3 节的存在定理、第 4 节的进入定理与拍数上界、第 5 节的命题 C1 至 C5 与 C5 的推论（C3 与 C4 的 (v) 另用到稳定流形定理，那是文献结果；C5 只用连续性、紧性与 $I_5/5$ 处的线性化）、第 6 节的 $0<c\le\tfrac13$ 一段与 $\mathcal G_2$ 一片以及各段共用的归约（引理 H1 至 H6、阈值与初值），第 7 节的 (a)、(b)、(c) 与谱条件一条，第 8 节的约化、横向分裂、锥引理、内点命题、边界点的分类、单调性引理与它的推论、严格性、向下封闭、结论定理与它的推论（推论 (ii) 的“至多一个”另用到佩龙—弗罗贝尼乌斯定理，那是文献结果；推论 (iii) 用陷阱定理的定性结论），以及 $\mathcal R_-$ 上的严格的界在 $0<c\le\tfrac3{10}$ 与 $\tfrac12<c<1$ 的两段，是手工推导；恒等式 (E1) 至 (E6)、第 3 节见证态对每个 $c$ 的化简、第 7 节 (c) 的式子、第 8 节的雅可比矩阵、$\hat M$ 与单调性引理里一拍的各式、命题 C4 的两条恒等式与横向的块、命题 C5 证明里 $\xi+6$ 的式子与面 $g=0$ 上一维映射的各式另用符号计算核对。象限定理与进入定理里“第二份胜出”一句用 J.5.13 第 3 节陷阱定理的定性结论，它的手工证明在 [J.5.19](appendix-j-s05-s19-klein64-k-slot-family.md#sec-klein64-k-slot-family) 第 4 节。第 6 节 $\tfrac13\le c<1$ 在 $\mathcal G_1$ 里的倍率不等式，第 7 节 (d) 的两个例子，与第 8 节 $\tfrac3{10}\le c\le\tfrac{57}{100}$ 上 $\mathcal R_-$ 的严格的界（结论定理不用它），是计算机辅助的证明（精确有理数的多项式系数证书或 Bernstein 系数，以及精确的符号运算；不是形式验证，程序不在书库里，依赖分别写在那里）。第 8 节的等式不依赖稳定流形定理与计算机辅助的证明。第 2 节象限定理第 3 条里 $\tfrac49\le c<\tfrac12$ 的一句引自 J.5.19 第 5 节，另用到稳定流形定理（$c=\tfrac49$ 时还用到强稳定流形定理）；$c=\tfrac12$ 的一句与指向「极限的判别」的一句也引自那里，是手工推导。第 3 节的二分轨道、第 4 节无一致上界的数例、第 5 节末尾的抽样与二分的例子、第 6 节表中的实际拍数与最优性的比值、第 7 节 (e) 与第 9 节全部，只是数值（`NUM`）。第 10 节是没有证明的部分。用到的前文结论是：J.5 结论 8 第 3 条的第一个充分条件；J.5.13 第 1 节的五槽族、它的一拍、两条线与 $\Upsilon$、$\mathcal G_1$ 与 $\mathcal G_2$ 的前向不变（含 (ii) 的第一到第七步）、「$\mathcal G$ 有多大」、族的临界比与四分，第 2 节的 $\varrho_1$、「一拍进入」、$\underline\varrho$ 与「两拍进入」，第 3 节的陷阱定理（定性结论的手工证明在 J.5.19 第 4 节），第 8 节「最大本征向量的份额」，第 10 节 $\varrho_{\mathfrak T}$ 的定义与 $\varrho_{\mathfrak T}\le r_{\mathrm{as}}$；J.5.17 的族内一拍、引理 3 与门槛定理。全部结论都由 J.5 保留门标签的接法（`MODEL`）出发。

**记号。** 沿用 J.5，含义不变：$c=1-\eta$，门与带符号置换的门，随动坐标与三个顶点标架，结论 8 的 $A,D,B$ 与“胜出”。沿用 J.5.13，含义不变：第 1 节的五槽族 $a,b,g,\delta$、$J_4$、$\mathbf 1$、$h=a+b$、$q=\delta/h$、$d=h-\delta$、$\chi=d+3(b-g)$、块 $W$ 与 $\lambda_W\ge\lambda_W^-$、$\upsilon$、对称线与翻转的对称线、$x=b/h$ 与 $\Upsilon$、$x_\pm$、$\mathcal G_1,\mathcal G_2,\mathcal G$、陷阱区域 $\mathfrak T$、$I_5/5$（平的五槽态，也称角点）；第 3 节的 $\mathfrak s=\delta-h$；第 8 节的 $\Lambda=\lambda_{\max}(\rho)$、最大本征向量 $v$、两份的投影 $\Pi_1,\Pi_2$ 与 $\gamma_2$、$U=\operatorname{Tr}D/\Lambda$；$u=\operatorname{Tr}D/\lambda_{\max}(A)$ 与 $u_*=\tfrac1{16}(1-c)(1+7c)$；族的临界比 $\varrho_{\mathrm{crit}}(c)$ 与第 10 节的 $\varrho_{\mathfrak T}(c)$；五格等幅的向量 $\psi=(\mathbf 1,\ e_1)$。沿用 J.5.17，含义不变：$\varepsilon=1-c$，$\alpha=a+4b=h+3b$，$\delta_\perp$，$\delta_{\max}$，$q_{\max}$，$U_\infty=\lambda_{\max}(D)/\Lambda$，$\check{\mathcal G}_1,\check{\mathcal G}_2,\check{\mathcal G}$，比较态 $p^\sharp$，族内的一拍 $F_f$ 与去相干之后的 $\tilde b,\tilde g,\tilde\delta$；本页的 $F$ 指轴标架的一拍 $F_1$，即 J.5.13 第 1 节第 2 条的一拍。撇号表示一拍之后（未归一）的值，下标 $n$ 表示第 $n$ 拍。本页另引入的记号只在本页有效，与 J.5、J.5.13、J.5.17 的同名字母无关：四个象限 $\mathrm I,\mathrm{II},\mathrm{III},\mathrm{IV}$ 与内部 $\operatorname{int}\mathrm I,\operatorname{int}\mathrm{III}$，$\xi=\chi/g$，$\omega=(b-g)/\mathfrak s$（与 J.5.13 第 8 节的 $\omega_c$ 无关），进入 $\mathfrak T$ 的拍数 $n_{\mathfrak T}$ 与 $k_1,k_2,k_3$，集合 $\mathcal B_{\mathrm I},\mathcal B_{\mathrm{III}},\mathcal C,\mathcal S_{\mathrm{II}},\mathcal S_{\mathrm{IV}},\mathcal R_-$，命题 C2 的证明里的 $\epsilon_n$，各处证明里临时取的拍 $n_0$，命题 C3 里的 $b_-,q^*,\mu_b,\mu_g$，命题 C4 里的 $e=-(b+g)$ 与系数 $\tau_1,\tau_2,\tau_3,\tau_4$，命题 C5 的证明里聚点的集合 $\mathcal Z$、它在 $\lvert b\rvert$ 上的投影 $\mathcal Z_b$、面 $g=0$ 上的一维映射 $\Psi$、拍 $n_j,\tilde n_j$ 与点 $\tilde p$，第 6 节的势函数 $\Phi_{\mathrm{lo}},\Phi_{\mathrm{mid}},\Phi_{\mathrm{hi}}$、常数 $\kappa_{\mathrm{mid}}$、倍率 $m_{\mathrm{lo}},m_{\mathrm{mid}},m_{\mathrm{hi}},m_{\mathcal G_2},m^\dagger$、阈值 $K_{\mathcal G},\check K_{\mathcal G}$、$\theta$（与 J.5.13 第 4、5 节的 $\theta$ 无关）、初值的权 $w_\Phi$、拍数 $n_{\mathcal G},\check n_{\mathcal G}$、一拍 $F_\star$ 与引理 H2 里的 $S$，第 7 节的 $\mathcal K,\mathcal K_{\mathrm{ext}}$、$J=\operatorname{diag}(I_4,-4I_4)$（与全一矩阵 $J_4$ 不同）、单位向量的 $\gamma_2(v)$、(a) 的证明里的 $t_A,t_D,t_B$、(d) 的向量 $y_1,y_2$ 与一拍之后的态 $\rho_1$，第 8 节的权重之比 $\varrho=4h/\delta$、归一的一拍 $\hat F$、相干的余量 $\phi$、方向 $e_\delta$、集合 $\mathcal C_-$、线上的不动点 $z^*$、耦合项 $r(x)$、块 $\hat M$ 与它的本征值 $\varkappa_{\mathrm s},\varkappa_{\mathrm u}$、本征向量 $\mathbf r_{\mathrm s},\mathbf r_{\mathrm u}$、特征多项式 $P(t)$、坐标 $\zeta_{\mathrm s},\zeta_{\mathrm u}$ 与 $\ell,\ell_1,\ell_2$、锥 $\mathcal V,\mathcal W$ 与常数 $\varpi,\varpi_0$、球 $\mathcal U$ 与倍数 $\Theta$、拍数 $n_{\mathrm b},n_{\mathrm t},n_{\mathrm s}$、小量 $\varsigma,\vartheta,\iota$、态 $\hat p$、差 $\mathbf w_n$、原像 $z_\pm$，单调性一段的 $\tilde a=h-\tilde b$、$\tilde\alpha=h+3\tilde b$、路径 $z_\vartheta$、对数导数 $\dot X=\partial_\vartheta\ln X$、$\Delta=(\Delta_1,\Delta_2,\Delta_3)$ 与 $\tilde\Delta_2$、倍数 $m_\Delta$、沿 $e_\delta$ 推动的态 $p_\vartheta$ 与推动量 $\bar\vartheta$，结论定理的推论里的 $\delta_{\min},\delta_{\mathrm{crit}}$、区间 $[\vartheta_1,\vartheta_2]$、矩阵 $\mathcal N(z)$ 与它的左本征向量 $\mathbf l=(l_1,l_2,l_3)$，$\mathcal R_-$ 上的严格的界里的 $\Gamma,\sigma,X_n$、函数 $\Omega,\Omega_A,\Omega_B$、$L^*,L_1$、$\underline q$ 与目标 $\varrho_\circ$。

## 四个象限与一拍的恒等式

**四个象限（定义）。** 在五槽族里记

$$
\mathrm I=\{d\ge0,\ \chi\ge0\},\qquad \mathrm{II}=\{d>0,\ \chi<0\},\qquad \mathrm{III}=\{d\le0,\ \chi\le0\},\qquad \mathrm{IV}=\{d<0,\ \chi>0\},
$$

$\operatorname{int}\mathrm I=\{d>0,\ \chi>0\}$，$\operatorname{int}\mathrm{III}=\{d<0,\ \chi<0\}$。$\mathrm I$ 就是 $\mathcal G_1$。取 $g\ge0$ 时 $\mathrm I\cap\mathrm{III}=\{d=\chi=0\}=\{\delta=h,\ b=g\}$ 恰是对称线（含 $I_5/5$），所以不在对称线上的态恰在一个象限里。翻转的对称线上 $d=0$、$\chi=-6g$，它在 $\mathrm{III}$ 的边界上。

**两个量的含义（手工推导）。** 五槽族里 $\tfrac14\operatorname{Tr}A=h$，$\lambda_{\max}(D)=\delta$，所以 $d\ge0$ 就是 $\tfrac14\operatorname{Tr}A\ge\lambda_{\max}(D)$：第一份对角上的每一格不轻于第二份那一格。由 J.5.13 第 1 节的 $2\chi=(\lambda_W-\lambda_W^-)(\upsilon_1-2\upsilon_2)(2\upsilon_1+\upsilon_2)$，只要 $\lambda_W>\lambda_W^-$，$\chi\ge0$ 就等价于块 $W$ 的最大本征向量在第二份上的权重 $\upsilon_2^2$ 不超过 $\tfrac15$。所以第一象限里两条都成立，第三象限里两条都反过来（不严格地）。

**正性（手工推导）。** 设 $0<c<1$，态不是零。$b\ge0$ 时 $h+3cb+\delta\ge h>0$（$h=0$ 迫使零态）；$b<0$ 时 $h+3cb=\alpha+3(1-c)\lvert b\rvert>0$。所以 $h+3cb+\delta>0$，而 $g'=cg(h+3cb+\delta)$：$g>0$ 推出 $g'>0$。$c=1$ 时只有 $h+3b+\delta\ge0$；$g>0$ 时半正定给出 $\alpha>0$、$\delta>0$，仍有 $g'>0$。

**恒等式（手工推导，另用符号计算核对）。** 由 J.5.13 第 1 节第 2 条的一拍：

- (E1) $d'=(h+\delta)d+3c^2(b^2-g^2)=\bigl(h+\delta-c^2(b+g)\bigr)d+c^2(b+g)\chi$。
- (E2) $\chi'=(h+\delta+3cb)\bigl(d+3c(b-g)\bigr)=(h+\delta+3cb)\bigl((1-c)d+c\chi\bigr)$。
- (E3) $g>0$ 时，$\xi=\chi/g$ 满足 $\xi'=\xi+\dfrac{1-c}{c}\cdot\dfrac dg$。
- (E4) $\mathfrak s'=(h+\delta)\mathfrak s-3c^2(b-g)(b+g)$，$(b-g)'=c\bigl[(b-g)(2h+2cb-cg)-g\,\mathfrak s\bigr]$；所以 $\mathfrak s>0$、$\mathfrak s'>0$ 时 $\omega'=c\,\mathfrak s\bigl(\omega(2h+2cb-cg)-g\bigr)/\mathfrak s'$。
- (E5) $b<0$ 时 $a'=h'-b'=(h+c\lvert b\rvert)^2$，$g$ 消掉。
- (E6) 在 $d=-3c(b-g)$ 上（即 $\chi'=0$ 的态上），$d'=3c(b-g)\bigl(c(b+g)-(h+\delta)\bigr)$。

(E1)、(E2) 已在 J.5.13 第 1 节给出；(E3) 是 (E2) 除以 $g'=cg(h+3cb+\delta)$，公共因子约掉；其余是直接展开。下面常用半正定的三条推论：$b\le h$（$a\ge0$），$2g\le h+\delta$（J.5.13 第 1 节 (i) 的证明），以及 $\delta\le h$ 时 $g\le h$。

**引理 Q0 至 Q3（手工推导）。** 设 $0<c\le1$。

- Q0：$b\ge0$ 推出 $b'=c(2hb+2cb^2+cg^2)\ge0$；再设 $g>0$，则 $b'\ge c^2g^2>0$、$g'>0$。所以 $b\ge0$ 一直保持。
- Q1：$\mathrm I$ 前向不变（任意 $b$）；Q2：$\mathrm{III}\cap\{b\ge0\}$ 前向不变。这两条就是 J.5.13 第 1 节 (i)。去掉 $b\ge0$，Q2 不成立。
- Q3 (a)：$\mathrm{II}$ 的像不在 $\mathrm{IV}$ 里；更准地，$p\in\mathrm{II}$ 而 $\chi'\ge0$ 时 $d'>0$。证明：$\chi'\ge0$ 即 $3(b-g)\ge-d/c$，所以 $\lvert\chi\rvert\le\tfrac{1-c}cd$；$\chi<0$ 给出 $b<g$。$b+g\le0$ 时 (E1) 第二种写法的两项都非负、第一项为正。$b+g>0$ 时 $b+g<2g\le h+\delta$，于是 $d'\ge\bigl(h+\delta-c^2(b+g)\bigr)d-c(1-c)(b+g)d=\bigl(h+\delta-c(b+g)\bigr)d>0$。
- Q3 (b)：$\mathrm{IV}$ 里 $3(b-g)=\chi-d>\lvert d\rvert$，所以 $b>g\ge0$；$\mathrm{IV}$ 的像不在 $\mathrm{II}$ 里，更准地，$p\in\mathrm{IV}$ 而 $\chi'\le0$ 时 $d'<0$。证明与 (a) 对称：$\chi\le\tfrac{1-c}c\lvert d\rvert$，$b+g<2b\le2h<h+\delta$，所以 $d'\le-\bigl(h+\delta-c(b+g)\bigr)\lvert d\rvert<0$。

所以一拍之后，$\mathrm{II}$ 里的态只能留在 $\mathrm{II}$ 或去 $\mathrm I$、$\mathrm{III}$，$\mathrm{IV}$ 里的态只能留在 $\mathrm{IV}$ 或去 $\mathrm I$、$\mathrm{III}$。

**引理 L（线外的态不落到对称线上；手工推导）。** 设 $0<c<1$。不在对称线上的态，一拍之后也不在对称线上；所以线外的轨道永不落到线上。$b\ge0$ 的轨道也不落到翻转的对称线上（那里 $b<0$），这对 $c=1$ 同样成立。

证明。设 $F(p)$ 在对称线上。由正性与 (E2)，$\chi'=0$ 给出 $d=-3c(b-g)$；由 (E6)，$d'=0$ 给出 $b=g$（于是 $d=0$，$p$ 本来就在线上）或 $c(b+g)=h+\delta$。后者不可能：以 $h=1$ 归一，两式解出 $g=(1+cb)/(2c)$、$\delta=(3cb-1)/2$，而 $2g\le1+\delta$ 要求 $2-c+cb(2-3c)\le0$。左边对 $b$ 线性，在 $b=-\tfrac13$ 处等于 $\tfrac13(3c^2-5c+6)>0$，在 $b=1$ 处等于 $(1-c)(2+3c)>0$，所以在 $[-\tfrac13,1]$ 上为正，矛盾。∎

**引理 R（两拍内进入内部；手工推导）。** 设 $0<c<1$、$b\ge0$、$g>0$。(a) $p\in\mathrm I$ 不在对称线上，则 $F^2(p)\in\operatorname{int}\mathrm I$。(b) $p\in\mathrm{III}$ 不在对称线上，则 $F^2(p)\in\operatorname{int}\mathrm{III}$。证明 (a)：$(d,\chi)\ne(0,0)$ 与 $c<1$ 给出 $(1-c)d+c\chi>0$，所以 $\chi_1>0$，同理 $\chi_2>0$；$g_1>b_1$ 时 (E1) 第二种写法给出 $d_2\ge c^2(b_1+g_1)\chi_1>0$；$b_1\ge g_1$ 时第一种写法给出 $d_2\ge(h_1+\delta_1)d_1\ge0$，取等要 $d_1=0$ 且 $b_1=g_1$，那时 $\chi_1=0$，矛盾。(b) 对称：$\chi_1<0$，再由 $h_1+\delta_1-c^2(b_1+g_1)\ge(1-c^2)(h_1+\delta_1)$ 与 $b_1+g_1\ge g_1>0$ 得 $d_2<0$、$\chi_2<0$。∎

## 象限定理

**象限定理（手工推导；第二种的“第二份胜出”用 J.5.13 第 3 节的陷阱定理，手工证明在 J.5.19 第 4 节）。** 设 $0<c<1$，五槽族的态 $b\ge0$、$g>0$、不在对称线上，只用带符号置换的门。轨道恰属下面三种之一。

1. 某一拍进入 $\mathrm I$，那时不在对称线上；此后 $q_n\to0$，第一份胜出。
2. 某一拍进入 $\mathrm{III}$，那时不在两条线上；此后在有限拍内进入 $\mathfrak T$，那时也不在两条线上，第二份胜出（第 4 节的进入定理）。
3. 永远停在 $\mathrm{II}$，或永远停在 $\mathrm{IV}$。这时归一的态收敛到对称线上的一点 $(1,x^*,x^*,1)$，$\Upsilon(x^*)=x^*$，而轨道永不落到线上；$q_n\to1$，权重之比趋于 $4$，两份都不胜出。极限是哪个不动点：$\tfrac12\le c<1$ 时 $x^*=x_+$（$c=\tfrac12$ 时 $x_+=\tfrac34$，手工推导，见 [J.5.19](appendix-j-s05-s19-klein64-k-slot-family.md#sec-klein64-k-slot-family) 第 5 节「角点」取 $k=4$）；$0<c<\tfrac49$ 时 $x^*=0$，即 $I_5/5$；$c=\tfrac49$ 时 $I_5/5$ 与二重不动点 $x=\tfrac38$ 都出现，$\tfrac49<c<\tfrac12$ 时 $I_5/5$、$x_+$、$x_-$ 三个极限都出现（J.5.19 第 5 节「第三种的三个极限」取 $k=4$，另用到稳定流形定理，$c=\tfrac49$ 时还用到强稳定流形定理，都是文献结果，未在本书形式化）；哪些初态去哪个极限，J.5.19 第 5 节「极限的判别」取 $k=4$ 给出完整的判别。数值见第 9 节。

证明。由 Q0 与正性，$b_n\ge0$、$g_n>0$ 对每个 $n$ 成立；由引理 L，轨道永不落到两条线上。由 Q1、Q2，$\mathrm I$ 与 $\mathrm{III}\cap\{b\ge0\}$ 都是吸收的，二者在线外不交；由 Q3，$\mathrm{II}$ 与 $\mathrm{IV}$ 之间不能一拍互跳。所以象限的路径只有：一开始就在 $\mathrm I$ 或 $\mathrm{III}$；在 $\mathrm{II}$（或 $\mathrm{IV}$）停若干拍后进入 $\mathrm I$ 或 $\mathrm{III}$；永远停在 $\mathrm{II}$ 或永远停在 $\mathrm{IV}$。这恰是三种，互斥。第一种的胜出是 J.5.13 第 1 节 $\mathcal G_1$ 的 (ii)。第二种见第 4 节。第三种是下面的引理 Q4。权重之比是 $4/q$，收敛到线上的点就是 $q_n\to1$。∎

**引理 Q4（手工推导）。** 设 $0<c<1$、$b_0\ge0$、$g_0>0$，轨道永远停在 $\mathrm{II}$（或永远停在 $\mathrm{IV}$）。以 $h_n=1$ 归一，则 $d_n\to0$、$\chi_n\to0$，归一的态收敛到 $(1,x^*,x^*,1)$，$\Upsilon(x^*)=x^*$。

证明（$\mathrm{II}$）。$\mathrm{II}$ 里 $\xi_n<0$、$d_n>0$，由 (E3) $\xi_n$ 严格递增，所以 $\xi_n\uparrow\xi_\infty\in[\xi_0,0]$，$\sum_nd_n/g_n=\tfrac c{1-c}(\xi_\infty-\xi_0)<\infty$。$\mathrm{II}$ 里 $\delta<h$，所以 $g_n\le1$，$\sum_nd_n<\infty$，$d_n\to0$。若 $\xi_\infty=0$：$\lvert\chi_n\rvert=\lvert\xi_n\rvert g_n\le\lvert\xi_n\rvert\to0$。若 $\xi_\infty<0$：$g-b=\tfrac13(d-\chi)\ge\tfrac13\lvert\xi_\infty\rvert g$，$b+g\ge g$，而留在 $\mathrm{II}$ 要求 $d_{n+1}>0$，由 (E1) 第一种写法 $3c^2(g_n^2-b_n^2)<(1+\delta_n)d_n\le2d_n$，所以 $c^2\lvert\xi_\infty\rvert g_n^2<2d_n\to0$，$g_n\to0$，于是 $\chi_n\to0$。两种情形都有 $q_n\to1$、$g_n-b_n\to0$，态落在紧集 $[0,1]^2\times[0,2]$ 里，归一的一拍在那里一致连续（$h'\ge1$）；J.5.13 第 1 节 (ii) 第六步的论证逐字适用（它只用到这些，以及不动点只有有限个），给出 $x_n=b_n\to x^*$，$\Upsilon(x^*)=x^*$。

证明（$\mathrm{IV}$）。$\mathrm{IV}$ 里 $g<b\le1$，$\xi_n>0$ 严格递减到 $\xi_\infty\ge0$，$\sum\lvert d_n\rvert\le\sum\lvert d_n\rvert/g_n<\infty$。$\xi_\infty>0$ 时 $b-g=\tfrac13(\chi+\lvert d\rvert)\ge\tfrac13\xi_\infty g$，留在 $\mathrm{IV}$ 要求 $3c^2(b^2-g^2)<(1+\delta)\lvert d\rvert$，同样得 $g_n\to0$；其余同上（$\delta_n\to1$ 给出紧性）。∎

**极限是哪个不动点（手工推导）。** 角点 $I_5/5$ 处，归一的一拍在坐标 $(b,g,\delta)$ 里的雅可比矩阵是 $\operatorname{diag}(2c,2c,2)$（另用符号计算核对）。$c>\tfrac12$ 时三个乘子都大于 $1$，足够靠近角点时一拍把到角点的距离至少放大一个大于 $1$ 的固定倍数，所以收敛到角点的轨道必须某一拍恰好等于角点；而 $g>0$ 一直保持，角点的 $g=0$。所以 $\tfrac12<c<1$ 时 $x^*>0$，而 $(0,1]$ 上的不动点只有 $x_+$。$0<c<\tfrac49$ 时 $[0,1]$ 上只有不动点 $0$。$c<\tfrac12$ 时角点有沿 $b,g$ 的二维稳定方向，收敛到它与上面相容。

**$g=0$ 的态与 $c=1$。** “收敛到对称线”只对 $g>0$ 成立。$g=0$ 一直保持，块 $W$ 是对角的，没有相干把两份连起来，轨道可以停在线外的不动点上。例：$c=\tfrac12$ 时 $(h,b,g,\delta)=(1,\tfrac23,0,\tfrac43)$ 是一拍的不动点（$h'=\tfrac43$，$b'=\tfrac89$，$\delta'=\tfrac{16}9$，归一之后不变），它在 $\mathrm{IV}$ 里（$d=-\tfrac13$，$\chi=\tfrac53$），永不进入 $\mathcal G\cup\mathfrak T$，权重之比恒为 $3$，两份都不胜出。$g=0$、$b>0$ 的态进入 $\mathrm{III}$ 之后的去向见第 4 节。$c=1$ 时 Q0 至 Q3 仍成立（证明只用到 $c\le1$ 与 $K>0$，后者在 $b\ge0$ 时对 $c=1$ 也成立），所以象限路径的形状不变；但 (E3) 给出 $\xi'=\xi$，(E2) 给出 $\chi$ 的符号不变，引理 Q4 与两种胜出都不成立或没有证明。

## 两类临界轨道都存在

**存在定理（手工推导；见证态的符号化简是计算机辅助的核对）。** 对每个 $0<c<1$，五槽族里有 $b\ge0$、$g>0$ 的态永远停在 $\mathrm{II}$，也有 $b\ge0$、$g>0$ 的态永远停在 $\mathrm{IV}$。

记 $\mathcal B_{\mathrm I}$、$\mathcal B_{\mathrm{III}}$ 为 $b\ge0$、$g>0$、不在对称线上而某一拍进入 $\operatorname{int}\mathrm I$、$\operatorname{int}\mathrm{III}$ 的初态，$\mathcal C$ 为象限定理第三种的初态。由引理 R，第一种的初态都在 $\mathcal B_{\mathrm I}$ 里，第二种的都在 $\mathcal B_{\mathrm{III}}$ 里。

证明。以 $h=1$ 归一，记 $\mathcal S_{\mathrm{II}}=\{0\le b\le1,\ g>0,\ 4g^2\le(1+3b)\delta,\ \delta<1,\ \chi<0\}$。它是凸的：其余条件是线性的，而 $\{4g^2\le(1+3b)\delta,\ g>0\}$ 是凹函数 $\tfrac12\sqrt{(1+3b)\delta}$ 的下方区域；所以它连通。归一的一拍处处连续（$h'\ge h^2$），$\operatorname{int}\mathrm I$、$\operatorname{int}\mathrm{III}$ 是开集，所以 $\mathcal B_{\mathrm I}\cap\mathcal S_{\mathrm{II}}$、$\mathcal B_{\mathrm{III}}\cap\mathcal S_{\mathrm{II}}$ 相对开。它们不交：若一条轨道先后进入两者，此后由 Q1、Q2 它留在 $\mathrm I\cap\mathrm{III}$，即对称线上，与引理 L 矛盾。下面两个见证态说明两者都不空：

- $(h,b,g,\delta)=\bigl(1,\ 0,\ \tfrac12\sqrt{1-t_1},\ 1-t_1\bigr)$，$0<t_1\le\tfrac14c^2$，相干取满：$d=t_1>0$，$\chi=t_1-\tfrac32\sqrt{1-t_1}<0$，在 $\mathrm{II}$ 里。$(1-c)d+c\chi=t_1-\tfrac32c\sqrt{1-t_1}<0$，所以 $\chi'<0$；$d'/c^2$ 对 $t_1/c^2$ 递增，在 $t_1=\tfrac14c^2$ 处等于 $\tfrac18(c^2-2)<0$。一拍进入 $\operatorname{int}\mathrm{III}$。
- $(h,b,g,\delta)=\bigl(1,\ 0,\ t_2,\ 1-\tfrac32(1+c)t_2\bigr)$，$0<t_2\le\tfrac1{10}$：$d=\tfrac32(1+c)t_2$，$\chi=-\tfrac32(1-c)t_2<0$，在 $\mathrm{II}$ 里，半正定的余量 $\delta-4t_2^2=\tfrac12(2-3t_2-3ct_2-8t_2^2)>0$。$(1-c)d+c\chi=\tfrac32(1-c)t_2>0$，$d'=\tfrac34t_2\bigl(4(1+c)-t_2(7c^2+6c+3)\bigr)>0$。一拍进入 $\operatorname{int}\mathrm I$。

连通集不能被两个不交的非空相对开集覆盖，所以有 $p\in\mathcal S_{\mathrm{II}}$ 两者都不属于；由象限定理与 Q3，它永远停在 $\mathrm{II}$。$\mathrm{IV}$ 同理：$\mathcal S_{\mathrm{IV}}=\{0\le b\le1,\ g>0,\ 4g^2\le(1+3b)\delta,\ \delta>1,\ \chi>0\}$ 凸，见证态是 $(1,\ \tfrac12,\ \tfrac14,\ 1+\tfrac18c^2)$（$d=-\tfrac18c^2$，$\chi=\tfrac18(6-c^2)$，$(1-c)d+c\chi=\tfrac18c(6-c)>0$，$d'=\tfrac1{64}c^2(20-c^2)>0$，一拍进入 $\operatorname{int}\mathrm I$）与 $(1,\ \tfrac1{600}c(1+7c),\ \tfrac1{100}c^2,\ 1+\tfrac1{100}c^2)$（$d=-\tfrac1{100}c^2$，$\chi=\tfrac1{200}c(1-c)>0$，$(1-c)d+c\chi=-\tfrac1{200}c^2(1-c)<0$，$d'=\tfrac1{120000}c^2(13c^4+14c^3-11c^2-2400)<0$，一拍进入 $\operatorname{int}\mathrm{III}$）。这里的 $t_1,t_2$ 只在本节有效，与第 7 节的 $t_A,t_D,t_B$ 无关。四个见证态的半正定、象限与一拍之后的符号，另用符号计算对每个 $0<c<1$ 化简核对。∎

**二分得到的临界轨道（`NUM`）。** 在每对见证态的连线上按“进入 $\operatorname{int}\mathrm I$”与“进入 $\operatorname{int}\mathrm{III}$”二分 $420$ 次（$150$ 位有效数字），得到的点在所停的象限里停留下表的拍数，逐拍都没有越到对面的中间象限；最接近对称线时 $\lvert d\rvert+\lvert\chi\rvert<10^{-37}$。见证态取上面的 $t_1=\tfrac18c^2$、$t_2=\tfrac1{10}$。

| $c$ | 停留的象限 | 拍数 | 趋向 | 初态的权重之比 |
| --- | --- | --- | --- | --- |
| $0.3$ | $\mathrm{II}$ | $169$ | 角点（$b,g\sim10^{-38}$） | $4.13852$ |
| $0.3$ | $\mathrm{IV}$ | $170$ | 角点 | $3.98005$ |
| $0.6$ | $\mathrm{II}$ | $215$ | $x_+=0.903690\ldots$ | $4.66808$ |
| $0.6$ | $\mathrm{IV}$ | $218$ | $x_+=0.903690\ldots$ | $3.96306$ |
| $0.9$ | $\mathrm{II}$ | $98$ | $x_+=0.997525\ldots$ | $5.47573$ |
| $0.9$ | $\mathrm{IV}$ | $100$ | $x_+=0.997525\ldots$ | $3.96446$ |

这与 J.5.13 第 9 节临界轨道的去向一致。四分的第 4 种于是不空：$b\ge0$、$g>0$ 时 $\mathcal G_2$ 是空的（$b\le0$ 迫使 $b=0$，再迫使 $g=0$），$\mathcal G_1=\mathrm I$，$\mathfrak T\cap\{b\ge0\}\subseteq\mathrm{III}$，所以对这些态，第 4 种恰是 $\mathcal C$；它们收敛到对称线而不落到线上，也不属第 3 种。

## 第三象限里有限拍进入陷阱区域

本节设 $0<c<1$、$b\ge0$，态在 $\mathrm{III}$ 里、不在 $\mathfrak T$ 里。这时 $g<b\le h\le\delta$，$\mathfrak s=\delta-h>0$，$0<b-g\le\tfrac13\mathfrak s$，即 $\omega\in(0,\tfrac13]$。由 Q0、Q2，只要不进入 $\mathfrak T$，轨道一直有这些性质。

**一拍的不等式（手工推导）。**

- B1：$\mathfrak s'\ge\mathfrak s\bigl(h+\delta-c^2(b+g)\bigr)>0$。由 (E4) 与 $b-g\le\tfrac13\mathfrak s$，并用 $b+g<2b\le2h\le h+\delta$。
- B2：$\omega'\le c\,\omega$，$g>0$ 时严格。由 (E4)，它等价于 $\omega c(2b-g)+3c^2\omega^2(b+g)-g\le\omega\,\mathfrak s$；代入 $b=g+\omega\mathfrak s$ 并用 $\omega\le\tfrac13$，左边不超过 $\omega\mathfrak s\cdot\tfrac13(2c+c^2)+g\cdot\tfrac13(c+2c^2-3)\le\omega\mathfrak s$。
- B3（精确的判据）：$F(p)\in\mathfrak T$ 当且仅当 $(b-g)(2h+2cb-cg)\le g\,\mathfrak s$（由 (E4)、$\mathfrak s'>0$ 与 $b'\ge0$）。所以 $F(p)\notin\mathfrak T$ 推出 $g<\omega(2h+2cb)\le2(1+c)\,\omega h$。
- B4：$\dfrac{g'}{h'}\ge\dfrac{c\,(1+q)}{1+4c^2}\cdot\dfrac gh$。因为 $g'\ge cg(h+\delta)$，而 $b,g\le h$ 给出 $h'\le(1+4c^2)h^2$。
- B5：以 $h=1$ 归一，$q'-1\ge(q-1)\cdot\dfrac{1+q-c^2(b+g)}{1+3c^2b^2+c^2g^2}$。这是 B1 除以 $h'$。

**进入定理（手工推导；“第二份胜出”用陷阱定理，手工证明在 J.5.19 第 4 节）。** 设 $0<c<1$，五槽族的态 $b\ge0$，在 $\mathrm{III}$ 里而不在对称线上，只用带符号置换的门。(i) $g>0$ 时，轨道在有限拍内进入 $\mathfrak T$，那时不在两条线上，此后第二份胜出。(ii) $g=0$ 时，除非 $b=0$（那时已在 $\mathfrak T$ 里），轨道永不进入 $\mathfrak T$；但 $q_n\to\infty$，第二份仍然胜出。

证明 (i)。设轨道永远在 $\mathrm{III}$ 里而不在 $\mathfrak T$ 里，以 $h_n=1$ 归一。由 B2，$\omega_n\le c^n\omega_0\to0$；由 B3，$g_n<2(1+c)\omega_n\to0$。由 B5，$n$ 足够大以后每拍 $q_{n+1}-1\ge\tfrac32(q_n-1)$：$q-1\le6$ 时 $b\le g+6\omega\to0$，倍数趋于 $2$；$q-1\ge6$ 时由 $b\le1$，分母不超过 $4.002$、分子不小于 $q-1+0.96$，倍数不小于 $1.739$。于是 $q_n\to\infty$，由 B4 $g_{n+1}/g_n\ge c(1+q_n)/5\to\infty$，与 $g_n\to0$ 矛盾。进入 $\mathfrak T$ 的那一拍：由引理 L 不在对称线上，由 Q0 $b\ge0$，也不在翻转的线上；由 J.5.13 第 3 节的陷阱定理（手工证明在 J.5.19 第 4 节），第二份胜出。

证明 (ii)。$g=0$ 一直保持，$\mathfrak T$ 要求 $b=0$；$b>0$ 一直保持。$q'=q^2/(1+3c^2b^2)$（$h=1$），$\mathrm{III}$ 里 $q\ge1+3b$，所以 $q'/q\ge(1+3b)/(1+3c^2b^2)\ge1$，$q_n$ 不减、不小于 $q_0>1$。若 $3c^2b^2\le\tfrac12(q_0-1)$，$q'/q\ge q_0/\bigl(1+\tfrac12(q_0-1)\bigr)>1$；否则 $b$ 有正的下界，$q'/q\ge1+\tfrac34b(1-c^2)$。两种都是一致的大于 $1$ 的倍数，$q_n\to\infty$。∎

**拍数的显式上界（手工推导）。** 设 $g>0$，以 $h=1$ 归一，初态的 $\omega_0,q_0,g_0$ 如上。记 $m_{\mathrm{lo}}=\tfrac{2(1-c^2)}{1+4c^2}$，

$$
k_1=\max\Bigl(0,\Bigl\lceil\frac{\ln(100\,\omega_0)}{\ln(1/c)}\Bigr\rceil\Bigr),\qquad k_2=\max\Bigl(0,\Bigl\lceil\frac{\ln\bigl(13/((q_0-1)m_{\mathrm{lo}}^{k_1})\bigr)}{\ln\frac32}\Bigr\rceil\Bigr),\qquad k_3=\max\Bigl(0,\Bigl\lfloor\frac{\ln\bigl(\frac{2(1+c)\omega_0}{g_0}(\frac52)^{k_1+k_2}\bigr)}{\ln3}\Bigr\rfloor+1\Bigr).
$$

则进入 $\mathfrak T$ 的拍数 $n_{\mathfrak T}\le k_1+k_2+k_3+1$。来历：B5 与 $b,g\le1$ 给出每拍 $q-1$ 至少乘以 $m_{\mathrm{lo}}$；$k_1$ 拍之后 $\omega\le\tfrac1{100}$，此后 $q-1$ 每拍至少乘以 $\tfrac32$（上面证明 (i) 的估计在 $\omega\le\tfrac1{100}$ 时已经成立），再过 $k_2$ 拍 $q-1\ge13$。B4 的倍数在前 $k_1+k_2$ 拍不小于 $\tfrac25c$，此后不小于 $3c$；与 B3 的 $g_n<2(1+c)c^n\omega_0$ 比较即得。$k_3$ 外面的 $\max(0,\cdot)$ 不能去掉：$2(1+c)\omega_0<g_0$ 时括号里的对数可以为负，这时由 B3 本来就一拍进入 $\mathfrak T$。

**没有与初态无关的上界（手工推导）。** 固定 $N$。$g=0$、$b>0$ 的 $\mathrm{III}$ 里的态前 $N$ 拍都有 $b>g$，不在 $\mathfrak T$ 里；每个 $F^n$ 连续，所以它旁边 $g>0$ 的态前 $N$ 拍也都不在 $\mathfrak T$ 里。所以 $g\to0^+$ 时 $n_{\mathfrak T}\to\infty$。增长很慢（`NUM`）：$c=0.6$、$(h,b,\delta)=(1,\tfrac12,3)$，$g=10^{-3},10^{-9},10^{-30},10^{-100}$ 时 $n_{\mathfrak T}=4,5,7,9$。

## $b<0$ 的轨道

记 $\lvert b\rvert=-b$。由 (E5)，$b<0$ 时第一份在 $\mathbf 1^\perp$ 上的本征值 $a$ 一拍之后是 $(h+c\lvert b\rvert)^2$，与 $g$ 无关。

**命题 C1（手工推导）。** 设 $0<c<1$、$g_0>0$，$b_n<0$ 对每个 $n$ 成立。则 $\delta_n<a_n$ 对每个 $n$ 成立，所以 $q_n<1+\lvert b_n\rvert\le\tfrac43$，权重之比大于 $3$，第二份不胜出。

证明。由 (E5) 与 $\delta'\ge\delta^2$，$\delta'/a'\ge(\delta/a)^2\bigl(a/(h+c\lvert b\rvert)\bigr)^2$，而 $a=h+\lvert b\rvert>h+c\lvert b\rvert$。反设某一拍 $\delta/a\ge1$，此后 $\delta/a$ 双指数地增大，$q\ge\delta/a\to\infty$。另一方面以 $h=1$ 归一，$b'<0$ 恰是 $cg^2<2\lvert b\rvert(1-c\lvert b\rvert)$，所以 $g^2/\lvert b\rvert<2/c$ 一直有界；而 $\lvert b\rvert'\le2c\lvert b\rvert/h'$、$g'=cg(1-3c\lvert b\rvert+q)/h'$、$h'<2$（$\lvert b\rvert\le\tfrac13$，$c^2g^2<\tfrac23c$）与 $1-3c\lvert b\rvert\ge0$ 给出 $(g^2/\lvert b\rvert)'\ge(g^2/\lvert b\rvert)\cdot\tfrac14cq^2\to\infty$，矛盾。∎

**命题 C2（手工推导）。** 设 $0<c\le\tfrac12$、$g_0>0$，$b_n<0$ 对每个 $n$ 成立。则第一份胜出，或者归一的态收敛到 $I_5/5$。

证明。以 $h=1$ 归一，$\lvert b\rvert'=c(2\lvert b\rvert-2c\lvert b\rvert^2-cg^2)/h'\le2c\lvert b\rvert(1-c\lvert b\rvert)$，所以 $\lvert b_n\rvert\to0$（$c<\tfrac12$ 时按几何级数，$c=\tfrac12$ 时 $\lvert b\rvert'\le\lvert b\rvert-\tfrac12\lvert b\rvert^2$），而 $g_n^2<2\lvert b_n\rvert/c\to0$。记 $\epsilon_n=\ln q_{n+1}-2\ln q_n=\ln\bigl(1+4c^2g_n^2/q_n^2\bigr)-\ln h'_n$。取 $n_0$ 使 $n\ge n_0$ 时 $4c^2g_n^2\le\tfrac14$。若此后每拍 $q_n>\tfrac12$，由 C1 $q_n<1+\lvert b_n\rvert\to1$，尾段落在 $(\tfrac12,2)$ 里，$\epsilon_n\to0$，$\ln q_n=-\sum_{k\ge n}2^{n-k-1}\epsilon_k\to0$，态收敛到 $I_5/5$。否则某个 $n\ge n_0$ 有 $q_n\le\tfrac12$，此后 $q_{n+1}\le q_n^2+4c^2g_n^2\le\tfrac12$，$q_n\to0$，第一份胜出；这时 $\lvert b\rvert,g\to0$、$d\to1$，轨道最终进入 $\operatorname{int}\mathrm I$。∎

$g>0$ 不能去掉：$g=0$、$b<0$、$q_0=2$ 的态 $b$ 永远为负，而 $q'=q^2/h'$ 给出 $q_n\to\infty$，第二份胜出。$g=0$ 而权重之比大于 $4$（$q<1$）的态 $q'\le q^2$，第一份胜出。

**命题 C3（手工推导，另用到稳定流形定理）。** 设 $\tfrac12<c<1$。$g_0>0$、$b_n<0$ 对每个 $n$ 成立的初态里，有两类是两份都不胜出的。第一类是翻转的对称线上的态：那里权重之比永远是 $4$（J.5.13 第 1 节）。第二类这样得到：以 $h=1$ 归一，$g=0$ 的面上有不动点 $(b,g,q)=(b_-,0,q^*)$，其中

$$
b_-=\frac{c-\sqrt{c^2+6c-3}}{3c}\in\bigl(-\tfrac13,0\bigr),\qquad q^*=1+3c^2b_-^2=2c(1+cb_-)>1 .
$$

归一的一拍在这一点的三个乘子是

$$
\mu_b=\frac{2c+4c^2b_--6c^2b_-^2}{q^*},\qquad \mu_g=c+\frac{1+3cb_-}{2(1+cb_-)},\qquad 2,
$$

其中 $0<\mu_b<1$、$0<\mu_g<1$。所以这一点有一张二维的局部稳定曲面，$g$ 的方向是它在这一点的两个切方向之一，曲面上有 $g>0$ 的态。这些态 $g_n>0$、$b_n<0$ 对每个 $n$ 成立，$q_n\to q^*$：两份都不胜出，权重之比趋于 $4/q^*<4$。所以“$b$ 一直为负的轨道第一份胜出”对每个 $\tfrac12<c<1$ 都不成立。由命题 C5 的推论，$b$ 一直为负而第一份不胜出的初态恰是翻转的对称线上的态与归一的轨道收敛到这个鞍点的态；后一类包含上面局部稳定曲面上的态。

证明。第一类见 J.5.13 第 1 节：翻转的线在一拍下不变，线上 $b'=cb(2h+3cb)$ 与 $b$ 同号。第二类：$g=0$ 时 $g'=0$，$h'=h^2+3c^2b^2$，$b'=2cb(h+cb)$，$\delta'=\delta^2$。以 $h=1$ 归一，$b\ne0$ 的不动点满足 $1+3c^2b^2=2c(1+cb)$，即 $3c^2b^2-2c^2b+(1-2c)=0$；$c>\tfrac12$ 时常数项为负，恰有一个负根 $b_-$，而 $b_->-\tfrac13$ 等价于 $3(1-c)^2>0$。$q'=q^2/(1+3c^2b^2)$ 的非零不动点是 $q^*=1+3c^2b_-^2$。在 $g=0$ 处，归一之后的 $b'$ 与 $q'$ 对 $g$ 的偏导数为零（它们只含 $g^2$），归一之后的 $g'$ 对 $b$、$q$ 的偏导数为零（它含因子 $g$），归一之后的 $b'$ 不含 $\delta$；所以雅可比矩阵在 $(b,g,q)$ 坐标里是下三角的，对角元就是三个乘子：$\mu_b$ 是 $2cb(1+cb)/(1+3c^2b^2)$ 在 $b_-$ 处的导数，$\mu_g=c(1+3cb_-+q^*)/q^*$，第三个是 $2q^*/(1+3c^2b_-^2)=2$。用不动点方程化简：$\mu_g<1$ 等价于 $cb_-(1+2c)<1-2c$，即 $2c^2+7c-3<(1+2c)\sqrt{c^2+6c-3}$，两边为正，平方之后右边减左边是 $12(2c-1)(1-c)>0$；$\mu_b<1$ 等价于 $c^2b_-+2c-1>0$，即 $\sqrt{c^2+6c-3}>c$，也就是 $c>\tfrac12$；$-\tfrac13<b_-<0$ 给出 $2c+4c^2b_--6c^2b_-^2>2c(1-c)$，所以 $\mu_b>0$；$1+3cb_->1-c$ 给出 $\mu_g>0$。三个乘子都不是零，也都不在单位圆上，稳定流形定理（文献结果，未在本书形式化）给出过这一点的二维 $C^1$ 局部稳定曲面；它在这一点的切平面由两个收缩的本征方向张成，其中一个是 $g$ 的方向，所以不动点的任意小邻域里都有曲面上 $g>0$ 的点。不动点处 $b_-<0$，半正定的三个条件严格成立（$1-b_->0$，$1+3b_->0$，$(1+3b_-)q^*>0=4g^2$），所以在足够小的邻域里它们仍然成立；局部稳定曲面上的轨道留在这个邻域里并收敛到不动点，而 $g'=cg(h+3cb+\delta)$ 保持 $g>0$。∎

数值（`NUM`）。随机抽样碰不到这两类态：$c=0.3,\ 0.5,\ 0.6,\ 0.8,\ 0.9,\ 0.99$ 各两万条 $b_0<0$ 的轨道（双精度，至多三千拍）里，$b$ 一直为负的轨道全部进入 $\mathcal G$、第一份胜出；第二份胜出的轨道全都先变成 $b\ge0$，再进入 $\mathfrak T$；$c=0.99$ 有 $56$ 条在三千拍内没有分出胜负，它们都已进入 $\mathcal G$，由 J.5.13 第 1 节第一份胜出。沿一条线二分才找得到第二类：以 $h=1$ 归一，取 $b_0=-0.3$、相干取满（$4g_0^2=(1+3b_0)\delta_0$），对 $\delta_0$ 二分（一百二十位有效数字）。$c=0.6,\ 0.75,\ 0.9$ 时分界点是 $\delta_0=1.05941,\ 1.10718,\ 1.16260$，权重之比是 $3.776,\ 3.613,\ 3.441$；从分界点出发，两百拍之后 $g$ 是 $1.4\times10^{-5},\ 1.5\times10^{-5},\ 2.3\times10^{-3}$，$b$、$q$ 与 $b_-$、$q^*$ 相差不到 $2\times10^{-5}$。$\delta_0$ 比分界点小 $10^{-8}$ 到 $0.3$ 的态第一份胜出；大 $10^{-8}$ 到 $0.3$ 的态在三十拍之内变成 $b\ge0$，随后进入 $\mathrm{III}$。

**命题 C4（手工推导；(v) 另用到稳定流形定理）。** 记 $e=-(b+g)$；$b<0$ 时 $e=\lvert b\rvert-g$，翻转的对称线就是 $d=e=0$。对每个态，

$$
d'=(h+\delta)\,d+3c^2(g-b)\,e,\qquad e'=cg\,d+c\bigl(2h+c(2b+g)\bigr)\,e .
$$

设 $0<c<1$。在 $b<0<g$ 的态上，右边四个系数都是正的，系数的行列式也是正的。于是对 $g_0>0$ 的初态：(i) $b<0$、$d\ge0$、$e\ge0$ 的态在 $\mathcal G_2$ 里，不在翻转的对称线上时第一份胜出。(ii) $b<0$、$d\le0$、$e\le0$ 而不在翻转的对称线上的态，有限拍之内变成 $b\ge0$。(iii) $b<0$、$e<0<d$ 的态一拍之后不满足 $d<0<e$；$b<0$、$d<0<e$ 的态一拍之后不满足 $e<0<d$。(iv) 所以 $b$ 一直为负、第一份不胜出而不在翻转的对称线上的初态分成两类：每一拍都有 $d<0<e$，权重之比每一拍都在 $(3,4)$ 里；或者每一拍都有 $e<0<d$，权重之比每一拍都大于 $4$。反过来，$b$ 一直为负、每一拍都有 $d<0<e$ 的初态两份都不胜出。命题 C3 的鞍点处 $d<0<e$，它的稳定曲面上 $b$ 一直为负的态属前一类；由命题 C5，前一类的轨道都收敛到这个鞍点（$\tfrac12<c<1$）或 $I_5/5$（$0<c\le\tfrac12$），而 $\tfrac12<c<1$ 时后一类是空的。(v) $\tfrac12<c<1$ 时，翻转的对称线上的不动点 $x_-$ 沿线吸引，两个横向乘子都大于 $1$；$g_0>0$ 而收敛到 $x_-$ 的轨道每一拍都在翻转的对称线上。

证明。两条都是多项式恒等式，把 $d'=h'-\delta'$ 与 $e'=-(b'+g')$ 展开即得。$b<0<g$ 时 $h+\delta>0$、$g-b>0$、$cg>0$，而 $\lvert b\rvert\le\tfrac13h$ 给出 $2h+c(2b+g)>\tfrac43h$。以 $h=1$ 归一，行列式除以 $c$ 是 $(1+\delta)(2+2cb+cg)-3c^2g(g-b)\ge\tfrac43(1+\delta)-3g^2-g$，而 $4g^2\le(1+3b)\delta\le\delta$，所以它不小于 $\tfrac43+\tfrac7{12}\delta-\tfrac12\sqrt\delta>0$（这是 $\sqrt\delta$ 的二次式，判别式为负）。(i) $g\le\lvert b\rvert$ 与 $d\ge0$ 给出 $g^2\le b^2\le\lvert b\rvert(\lvert b\rvert+d)=\lvert b\rvert(a-\delta)$，连同 $\delta\le h$ 就是 $\mathcal G_2$ 的定义；$\mathcal G$ 里不在两条线上的态第一份胜出（J.5.13 第 1 节）。(ii) 反设 $b_n<0$ 对每个 $n$ 成立。系数为正，所以 $d\le0$、$e\le0$ 一直保持；行列式不为零，$d=e=0$ 只能来自 $d=e=0$，所以两者不同时为零；$d=0$ 时 $e<0$，下一拍 $d<0$。以 $h=1$ 归一，$q\ge1$，$\lvert d\rvert'\ge(1+q)\lvert d\rvert/h'\ge2\lvert d\rvert/h'$，而 $b'<0$ 即 $cg^2<2\lvert b\rvert(1-c\lvert b\rvert)$ 给出 $h'<1+2c\lvert b\rvert+c^2b^2\le\tfrac{16}9$。所以 $q-1=\lvert d\rvert$ 每拍至少乘以 $\tfrac98$，与命题 C1 的 $q_n<1+\lvert b_n\rvert\le\tfrac43$ 矛盾。(iii) 把两条恒等式写成 $d'=\tau_1d+\tau_2e$、$e'=\tau_3d+\tau_4e$。$e<0<d$ 而 $d'<0<e'$ 要求 $\tau_4/\tau_3<d/\lvert e\rvert<\tau_2/\tau_1$，与 $\tau_1\tau_4>\tau_2\tau_3$ 矛盾；$d<0<e$ 而 $e'<0<d'$ 要求 $\tau_1/\tau_2<e/\lvert d\rvert<\tau_3/\tau_4$，同样矛盾。(iv) 这样的初态每一拍都不在 (i) 的范围里（否则第一份胜出；$d=e=0$ 是翻转的对称线，只能来自它自己），也不在 (ii) 的范围里（否则 $b$ 变号），所以每一拍都有 $d<0<e$ 或 $e<0<d$，由 (iii) 始终是同一种。$d<0$ 即 $q>1$，由命题 C1 $q<\tfrac43$，权重之比 $4/q$ 在 $(3,4)$ 里；$d>0$ 即 $q<1$。每一拍 $q>1$ 时第一份不胜出，由命题 C1 第二份也不胜出。鞍点处 $d=1-q^*<0$、$e=\lvert b_-\rvert>0$，收敛到它的轨道从某一拍起 $d<0<e$，由 (i)、(ii)、(iii) 此前也是。(v) $x_-$ 是不动点关系 $4c^2x^2-3c^2x+1-2c=0$（第 8 节）的负根（$c>\tfrac12$ 时两根之积为负），它是翻转的对称线上的不动点；$h'=1+4c^2x_-^2=c(2+3cx_-)$，那个二次式在 $-\tfrac14$ 处的值是 $(1-c)^2>0$、在 $0$ 处的值是 $1-2c<0$，所以 $-\tfrac14<x_-<0$。$(d,e)$ 的一拍对 $(d,e)$ 是线性的，所以雅可比矩阵在 $(b;d,e)$ 里是块上三角的。沿线的乘子是 $\Upsilon'(x_-)$（翻转的对称线上 $b$ 的一拍也是 $\Upsilon$），第 8 节的两个式子在这里照样成立：$\Upsilon'(x_-)-1=cx_-(3-8x_-)/(2+3cx_-)<0$，$\Upsilon'(x_-)=(2+6cx_--8cx_-^2)/(2+3cx_-)>0$。横向的块是

$$
\frac1{h'}\begin{pmatrix}2&-6c^2x_-\\ -cx_-&c(2+cx_-)\end{pmatrix},
$$

元素为正所以本征值是实数，迹减 $2$ 是 $(2-2c-5c^2x_-)/h'>0$，特征多项式在 $1$ 处的值是 $-2c^2x_-(1-c)(2+3cx_-)/h'^2>0$，所以两个横向乘子都大于 $1$。$x_-$ 是双曲的，稳定方向只有沿线的一维；稳定流形定理（文献结果，未在本书形式化）说它的局部稳定集是一条 $C^1$ 曲线，那只能是翻转的对称线在 $x_-$ 旁的一段。设 $g_0>0$ 的轨道收敛到 $x_-$。由 Q0，$b\ge0$ 一旦出现就一直保持，而 $x_-<0$，所以它每一拍 $b<0$，由正性 $g>0$；它从某一拍起在这一段上，$d=e=0$，而系数的行列式不为零，$d=e=0$ 只能来自 $d=e=0$，所以每一拍都在翻转的对称线上。∎

**命题 C5（$b$ 一直为负的轨道的去向；手工推导）。** 设 $0<c<1$、$g_0>0$，$b_n<0$ 对每个 $n$ 成立，态不在翻转的对称线上，第一份不胜出。由命题 C4 (iv)，要么每一拍 $d<0<e$（前一类），要么每一拍 $e<0<d$（后一类）。以 $h=1$ 归一。

- (i) 两类都有 $g_n\to0$。
- (ii) 后一类还有 $b_n\to0$，归一的态收敛到 $I_5/5$。$\tfrac12<c<1$ 时后一类是空的。
- (iii) 前一类：$\tfrac12<c<1$ 时归一的态收敛到命题 C3 的鞍点 $(b_-,0,q^*)$；$0<c\le\tfrac12$ 时收敛到 $I_5/5$。

证明。坐标取 $(b,g,q)$，$\hat F$ 是归一的一拍（第 8 节的记号），它在 $h'\ge1$ 的地方连续。由 $\chi=d+3(b-g)$ 与 $e=-(b+g)$，$\xi+6=(d-3e)/g$。前一类里 $d<0<3e$，所以 $\xi_n<-6$，由 (E3) 与 $d_n<0$，$\xi_n$ 严格减；后一类里 $d>0>3e$，所以 $\xi_n>-6$，$\xi_n$ 严格增。所以 $\xi_n$ 有极限 $\xi_\infty\in[-\infty,+\infty]$，前一类 $\xi_\infty<\xi_0<-6$，后一类 $\xi_\infty>\xi_0>-6$。翻转的对称线上 $d=e=0$，所以那里 $g>0$ 的态 $\xi=-6$。轨道留在一个紧集里：半正定给出 $\lvert b\rvert\le\tfrac13$ 与 $4g^2\le(1+3b)q\le q$；前一类由命题 C1 有 $1<q<1+\lvert b\rvert\le\tfrac43$，后一类 $q<1$。记 $\mathcal Z$ 为归一的态 $(b_n,g_n,q_n)$ 的聚点的集合。它非空、紧，由连续性 $\hat F(\mathcal Z)\subseteq\mathcal Z$；反过来，$p\in\mathcal Z$ 是某个子列 $(b_{n_j},g_{n_j},q_{n_j})$ 的极限，前一拍的态有收敛的子列，它的极限在 $\mathcal Z$ 里，被 $\hat F$ 映到 $p$，所以 $\hat F(\mathcal Z)=\mathcal Z$。$\mathcal Z$ 里的点 $b\le0\le g$，$q$ 在上面的范围的闭包里。

(i) 设 $p\in\mathcal Z$、$g(p)>0$。$\xi$ 在 $p$ 处连续，所以 $\xi(p)$ 是 $\xi_{n_j}$ 的极限，有限；于是 $\xi_\infty$ 有限，$\xi(p)=\xi_\infty$。（$\xi_\infty=\pm\infty$ 时这样的 $p$ 不存在，下面的结论照样成立。）由正性 $g(\hat F(p))>0$，而 $\hat F(p)\in\mathcal Z$，所以同样 $\xi(\hat F(p))=\xi_\infty$，由 (E3) $d(p)=0$；把这一步用于 $\hat F(p)$，得 $d(\hat F(p))=0$。由命题 C4 的第一条恒等式，在 $p$ 处 $0=d'=3c^2(g-b)e$，而 $g-b>0$，所以 $e(p)=0$：$p$ 在翻转的对称线上，$\xi(p)=-6\ne\xi_\infty$，矛盾。所以 $\mathcal Z\subseteq\{g=0\}$，由紧性 $g_n\to0$。

(ii) 后一类里 $e<0$，即 $\lvert b\rvert<g$；聚点上 $\lvert b\rvert\le g=0$，所以 $\mathcal Z\subseteq\{(0,0,q):0\le q\le1\}$，$b_n\to0$。由 $h'\ge1$，$q'\le q^2+4c^2g^2$。取 $n_0$ 使 $n\ge n_0$ 时 $4c^2g_n^2\le\tfrac18$。若某个 $n\ge n_0$ 有 $q_n\le\tfrac12$，此后 $q\le\tfrac38$，$q_n$ 的上极限不超过它自己的平方，又不超过 $\tfrac12$，只能是 $0$；那时 $d_n\to1$、$\chi_n\to1$，轨道进入 $\operatorname{int}\mathrm I$，不在两条线上，由 J.5.13 第 1 节第一份胜出，与假设矛盾。所以 $n\ge n_0$ 时 $q_n>\tfrac12$，$\mathcal Z\subseteq\{(0,0,q):\tfrac12\le q\le1\}$。这条射线上 $\hat F$ 是 $q\mapsto q^2$；$\mathcal Z$ 里 $q$ 最小的点的像也在 $\mathcal Z$ 里，所以这个最小值不超过它的平方，只能是 $1$。于是 $\mathcal Z=\{I_5/5\}$，归一的态收敛到 $I_5/5$。$\tfrac12<c<1$ 时这不可能：$I_5/5$ 处雅可比矩阵在 $(b,g,q)$ 里是 $\operatorname{diag}(2c,2c,2)$（第 2 节「极限是哪个不动点」），三个乘子都大于 $1$，所以有 $I_5/5$ 的一个开邻域，在其中一拍把到 $I_5/5$ 的距离（取三个坐标之差的最大值）至少乘以一个大于 $1$ 的固定倍数；轨道的 $g_n>0$，永不等于 $I_5/5$，所以不能从某一拍起一直留在这个邻域里，它不收敛到 $I_5/5$。所以 $\tfrac12<c<1$ 时后一类是空的。

(iii) 前一类里 $\lvert b\rvert>g$、$1<q<1+\lvert b\rvert$，所以 $\mathcal Z\subseteq\{g=0,\ 0\le\lvert b\rvert\le\tfrac13,\ 1\le q\le1+\lvert b\rvert\}$。面 $g=0$ 上 $g$ 一直为零，一拍是 $\lvert b\rvert'=\Psi(\lvert b\rvert)$、$q'=q^2/(1+3c^2b^2)$，其中 $\Psi(\lvert b\rvert)=2c\lvert b\rvert(1-c\lvert b\rvert)/(1+3c^2b^2)$（由命题 C3 的证明里的 $b'=2cb(h+cb)$ 与 $h'=h^2+3c^2b^2$）。$\Psi$ 的导数的分子是 $2c(1-3c\lvert b\rvert)(1+c\lvert b\rvert)$，在 $[0,\tfrac13]$ 上为正，所以 $\Psi$ 在那里严格增；$\lvert b\rvert>0$ 时 $\Psi(\lvert b\rvert)-\lvert b\rvert$ 与 $(2c-1)-2c^2\lvert b\rvert-3c^2b^2$ 同号。记 $\mathcal Z_b$ 为 $\mathcal Z$ 在 $\lvert b\rvert$ 上的投影，它紧，且 $\Psi(\mathcal Z_b)=\mathcal Z_b$。$0<c\le\tfrac12$（含 $c=\tfrac12$）时，$\lvert b\rvert>0$ 推出 $\Psi(\lvert b\rvert)<\lvert b\rvert$；$\mathcal Z_b$ 的最大值是 $\mathcal Z_b$ 里某个不大于它的点的像，若最大值为正，这个点也为正，它的像比它还小，矛盾。所以 $\mathcal Z_b=\{0\}$，再由 $1\le q\le1+\lvert b\rvert$ 得 $\mathcal Z=\{I_5/5\}$，归一的态收敛到 $I_5/5$。

$\tfrac12<c<1$ 时，$\Psi$ 在 $(0,\tfrac13]$ 里唯一的不动点是 $\lvert b_-\rvert$（命题 C3 的二次式 $3c^2b^2-2c^2b+(1-2c)$ 在 $b=-\lvert b\rvert$ 处就是 $3c^2b^2+2c^2\lvert b\rvert-(2c-1)$，而 $\lvert b_-\rvert<\tfrac13$），$\Psi(\lvert b\rvert)-\lvert b\rvert$ 在 $(0,\lvert b_-\rvert)$ 上为正、在 $(\lvert b_-\rvert,\tfrac13]$ 上为负。先说明 $0\notin\mathcal Z_b$。否则 $\mathcal Z$ 里有 $\lvert b\rvert=g=0$、$1\le q\le1$ 的点，即 $I_5/5\in\mathcal Z$。$I_5/5$ 只是它自己的像：$g'=cg(1+3cb+q)$ 而 $1+3cb+q>0$，所以 $g'=0$ 推出 $g=0$；这时 $b'=2cb(1+cb)$，$b'=0$ 推出 $b=0$；再由 $q'=q^2=1$ 得 $q=1$。取 (ii) 里 $I_5/5$ 的开邻域。轨道永不等于 $I_5/5$，所以不能从某一拍起一直留在邻域里；而子列 $(b_{n_j},g_{n_j},q_{n_j})$ 趋于 $I_5/5$，$j$ 大时它在邻域里，记 $\tilde n_j<n_j$ 为此前最后一个在邻域外的拍。从第 $\tilde n_j+1$ 拍到第 $n_j$ 拍，到 $I_5/5$ 的距离递增，所以第 $\tilde n_j+1$ 拍的态趋于 $I_5/5$。第 $\tilde n_j$ 拍的态有收敛的子列，极限 $\tilde p$ 在邻域外（邻域是开集），而由连续性 $\hat F(\tilde p)=I_5/5$，矛盾。所以 $\mathcal Z_b\subseteq(0,\tfrac13]$。$\mathcal Z_b$ 的最小值是 $\mathcal Z_b$ 里某个不小于它的点的像；若最小值小于 $\lvert b_-\rvert$，由 $\Psi$ 递增，这个像不小于最小值的像，而最小值的像大于最小值，矛盾。同理 $\mathcal Z_b$ 的最大值不大于 $\lvert b_-\rvert$。所以 $\mathcal Z_b=\{\lvert b_-\rvert\}$，$\mathcal Z$ 在直线 $\{b=b_-,\ g=0\}$ 上，那里 $q'=q^2/q^*$。$\mathcal Z$ 里 $q$ 最大的点的像也在 $\mathcal Z$ 里，它的 $q$ 不更大，所以最大值不超过 $q^*$；$q$ 最小的点的像的 $q$ 不更小，所以最小值不小于 $q^*$。于是 $\mathcal Z=\{(b_-,0,q^*)\}$，归一的态收敛到鞍点。∎

**推论（手工推导）。** $\tfrac12<c<1$ 时，$g_0>0$、$b$ 一直为负而第一份不胜出的初态恰有两种：翻转的对称线上的态（权重之比恒为 $4$），与归一的轨道收敛到 $(b_-,0,q^*)$ 的态（每一拍权重之比在 $(3,4)$ 里）；$g_0>0$、$b_0<0$ 的其余初态要么第一份胜出，要么在有限拍内变成 $b\ge0$，此后归象限定理。所以这时 $\sup_{\mathcal R_-}\varrho=4$（$\mathcal R_-$ 见第 8 节的约化），在翻转的对称线上取到。$0<c\le\tfrac12$ 时与命题 C2 一致：$g_0>0$、$b$ 一直为负而第一份不胜出的初态都收敛到 $I_5/5$。

证明。翻转的对称线在一拍下不变，线上 $b'$ 与 $b$ 同号（命题 C3 的证明），$d=0$ 即 $q=1$，所以线上 $g>0$ 的态属 $\mathcal R_-$，权重之比是 $4$。不在线上的这类初态，由命题 C4 (iv) 属前一类或后一类；由命题 C5 (ii) 后一类是空的，由 (iii) 前一类的轨道收敛到鞍点；反过来，收敛到鞍点而 $b$ 一直为负的态属前一类（命题 C4 (iv)），每一拍权重之比在 $(3,4)$ 里，两份都不胜出。$0<c\le\tfrac12$ 的一句就是命题 C2。∎

数值（`NUM`）。$\tfrac12<c<1$ 时后一类是空的（命题 C5），但轨道可以在 $e<0<d$ 里停留很久，然后变成 $b\ge0$。$c=0.9$、$b_0=-0.2367$、相干取满，对 $\delta_0$ 二分（八十位有效数字）得到分界点 $\delta_0=0.955509$，权重之比 $4.186$；从它出发，前 $55$ 拍 $b<0$、$e<0<d$，此后 $b\ge0$，轨道收敛到对称线上的 $x_+=0.997526$。它从 $x_-=-0.247526$ 旁出发，起初沿较小的横向乘子 $1.0385$ 的本征方向离开，所以很慢。第 9 节沿相干取满的面二分出的分界点里，$c=0.6,\ 0.75,\ 0.9$ 上 $b_0<0$ 而权重之比大于 $4$ 的 $6$ 个点（$b_0=-0.2,\ -0.1$）都在第 $3$ 到第 $26$ 拍之间变成 $b\ge0$。$c\le\tfrac12$ 时后一类不是空的：$c=0.3$、$b_0=-0.1$、相干取满的分界点权重之比 $4.1078$，算到的 $160$ 拍里 $b<0$、$e<0<d$，轨道趋于 $I_5/5$（命题 C2、C5）。

## 门槛以下的拍数上界

J.5.13 第 1 节与 J.5.17 第 5 节用反证说明 $\mathcal G$（扩展的族里是 $\check{\mathcal G}$）里不在两条线上的态第一份胜出，不给拍数。本节换成与陷阱定理对称的形式：一个势函数每拍至少乘以一个大于 $1$ 的倍率，到阈值时 J.5 结论 8 第 3 条的第一个判据 $u<u_*$ 成立，此后较轻一份对每一条门序列按几何级数消失（那一条对一般的 $8\times8$ 态成立）。

**势函数与常数。** 以 $h=1$ 读，$b_+=\max(b,0)$，$\kappa_{\mathrm{mid}}=c^2/(2\varepsilon^2)$。

| 片与 $c$ 的范围 | 势函数 $\Phi$ | 每拍的倍率 | 阈值 $K_{\mathcal G}$（五槽族） | 阈值 $\check K_{\mathcal G}$（扩展的族） |
| --- | --- | --- | --- | --- |
| $\mathcal G_1$，$0<c\le\tfrac13$ | $\Phi_{\mathrm{lo}}=d/\delta$ | $m_{\mathrm{lo}}=\tfrac{2(1-c^2)}{1+4c^2}\ge\tfrac{16}{13}$ | $1/u_*-1$ | $4/u_*-1$ |
| $\mathcal G_1$，$\tfrac13\le c\le\tfrac23$ | $\Phi_{\mathrm{mid}}=(d+\kappa_{\mathrm{mid}}b_+\chi/h)/\delta$ | $m_{\mathrm{mid}}=1+\tfrac15\varepsilon$ | $(1+\kappa_{\mathrm{mid}})/u_*$ | $4(1+\kappa_{\mathrm{mid}})/u_*$ |
| $\mathcal G_1$，$\tfrac23\le c<1$ | $\Phi_{\mathrm{hi}}=(\chi+\varepsilon d)/\delta$ | $m_{\mathrm{hi}}=1+\tfrac{\varepsilon(2c-1)(1+c)}{1+4c^2}$ | $(1+\varepsilon)/u_*$ | $4(1+\varepsilon)/u_*$ |
| $\mathcal G_2$，$0<c<1$ | $d/\delta$ | $m_{\mathcal G_2}=1+\tfrac12(1-c^2)$ | $1/u_*-1$ | $4/u_*-1$ |

扩展的族里，表中的 $\delta$ 一律换成 $\delta_{\max}$（$d$、$\chi$ 也用 $\delta_{\max}$ 算），$\mathcal G_i$ 换成 $\check{\mathcal G}_i$。记 $m^\dagger=\min(m_{\text{所在段}},\ m_{\mathcal G_2})$。接缝处 $m_{\mathrm{lo}}(\tfrac13)=\tfrac{16}{13}$、$m_{\mathrm{mid}}(\tfrac13)=\tfrac{17}{15}$，$m_{\mathrm{mid}}(\tfrac23)=m_{\mathrm{hi}}(\tfrac23)=\tfrac{16}{15}$；$m_{\mathrm{hi}}-1-\tfrac15\varepsilon=\tfrac{\varepsilon(2c+3)(3c-2)}{5(1+4c^2)}\ge0$。所以每个 $0<c<1$ 都有 $m^\dagger\ge1+\tfrac15(1-c)$。

**五槽族的拍数定理（$0<c\le\tfrac13$ 与 $\mathcal G_2$ 一片是手工推导；$\tfrac13\le c<1$ 在 $\mathcal G_1$ 里的倍率不等式是计算机辅助的证明）。** 设 $0<c<1$，五槽族的态 $p\in\mathcal G$ 不在两条线上，只用带符号置换的门。初态在 $\mathcal G_1$（或 $\mathcal G_2$）里时，此后一直用这一片的势函数与倍率，两片都在时任取一片；两片各自前向不变，所以每一拍都乘以同一片的倍率 $m$：$\Phi(F(p))\ge m\,\Phi(p)$。$\Phi>K_{\mathcal G}$ 推出 $u<u_*$。$p\in\mathcal G_1$、$0<c\le\tfrac13$ 而 $d=0$ 时，或 $p\in\mathcal G_2$ 而 $\delta=h$ 时，$\Phi(p)=0$，先走一拍（前者 $d'=c^2(b+g)\chi>0$，后者 $d'=3c^2(b^2-g^2)>0$），此后 $\Phi>0$；其余情形 $\Phi(p)>0$；$\delta=0$ 时 $u=0$，判据第 $0$ 拍就成立。所以判据 $u<u_*$ 最迟在第

$$
n_{\mathcal G}=\max\Bigl(0,\ \Bigl\lfloor\frac{\ln\bigl(K_{\mathcal G}/\Phi_0\bigr)}{\ln m}\Bigr\rfloor+1\Bigr)
$$

拍成立（先走一拍时再加 $1$）。若初态的 $U_0=\operatorname{Tr}D/\Lambda<\tfrac15$，记 $\theta=\tfrac15-U_0$，则 $\Phi_0\ge w_\Phi\cdot\dfrac{25\theta}{4(1-5\theta)}$，其中 $\Phi_{\mathrm{hi}}$ 一段 $w_\Phi=\varepsilon$，其余 $w_\Phi=1$。

**扩展的族的拍数定理（同上的证据类型）。** 设 $0<c<1$，初态在 J.5.17 的扩展的族里，$U_{\infty,0}<\tfrac15$，记 $\theta=\tfrac15-U_{\infty,0}$。对三个标架的每一条序列，同样的结论成立：势函数用 $\delta_{\max}$ 算，区域是 $\check{\mathcal G}_1,\check{\mathcal G}_2$，阈值是 $\check K_{\mathcal G}$。初态的 $q_{\max}<1$（J.5.17 引理 3 (4)），所以 $\Phi_0>0$，不必先走一拍。判据最迟在第 $\check n_{\mathcal G}=\max\bigl(0,\ \bigl\lfloor\ln\bigl(\check K_{\mathcal G}(1-5\theta)\cdot4/(25w_\Phi\theta)\bigr)/\ln m\bigr\rfloor+1\bigr)$ 拍成立；对 $\theta$ 与 $c$，这是 $O\bigl((\ln\tfrac1\theta+\ln\tfrac1{1-c})/(1-c)\bigr)$：$\ln m\ge\ln\bigl(1+\tfrac15(1-c)\bigr)$，而阈值与 $1/w_\Phi$ 至多是 $1/(1-c)$ 的幂次。它取代 J.5.17 门槛定理第三、四步的反证，给出那里缺的速率。

**阈值与初值（手工推导）。** 五槽族里 $\lambda_{\max}(A)=\max(a,\alpha)\ge h$，所以 $u\le\delta/h$，$\Phi_{\mathrm{lo}}=h/\delta-1>1/u_*-1$ 推出 $u<u_*$；$\mathcal G_2$ 一样。又 $\chi\le\alpha\le\lambda_{\max}(A)$、$d\le h\le\lambda_{\max}(A)$、$b_+/h\le1$，所以 $\Phi_{\mathrm{mid}}\le(1+\kappa_{\mathrm{mid}})\lambda_{\max}(A)/\delta$，$\Phi_{\mathrm{hi}}\le(1+\varepsilon)\lambda_{\max}(A)/\delta$。扩展的族里 $\operatorname{Tr}D=\delta+3\delta_\perp\le4\delta_{\max}$，阈值里的 $u_*$ 换成 $\tfrac14u_*$。初值：$\Lambda\le4h+\delta$（扩展的族里 $\Lambda\le4h+\delta_{\max}$），所以 $h/\delta\ge(1-U)/(4U)$，$d/\delta\ge(1-5U)/(4U)=25\theta/\bigl(4(1-5\theta)\bigr)$；$\mathcal G_1$ 里 $\chi\ge0$，所以 $\Phi_{\mathrm{mid}}\ge d/\delta$，$\Phi_{\mathrm{hi}}\ge\varepsilon d/\delta$。

**为什么每拍都乘以倍率。** $\mathcal G_1$ 里 $\Phi_{\mathrm{hi}}>0$ 当且仅当 $(d,\chi)\ne(0,0)$，$\Phi_{\mathrm{mid}}$ 也是（$d=0<\chi$ 给出 $b>g\ge0$，权项为正）。$b>0$ 的态一拍之后 $b'\ge0$（三个标架都有 $\tilde b\ge0$），$b\le0$ 的态一拍之后若 $b'>0$，权项只会增加，所以 $b_+$ 的变号不断开倍率链。各段的倍率由下面的引理给出（以 $h=1$ 读）。

- 引理 H1（$\Phi_{\mathrm{lo}}$；手工推导）。$4g^2\le\alpha\delta\le4\delta$ 给出 $b+g\le1+\sqrt\delta$、$\delta'\le\delta^2+4c^2\delta$，而 $\chi\ge0$ 与 (E1) 给出 $d'\ge(1+\delta-c^2(b+g))d$（$b+g<0$ 时 $d'\ge(1+\delta)d$）。所以 $d'\delta-m\,\delta'd\ge d\delta\bigl[1-c^2(1+4m)-c^2\sqrt\delta+(1-m)\delta\bigr]$；$m\ge1$ 时括号随 $\delta$ 递减，在 $\delta=1$ 处等于 $2-2c^2-m(1+4c^2)$，取 $m=m_{\mathrm{lo}}$ 就是零。$m_{\mathrm{lo}}\ge1$ 要求 $c\le1/\sqrt6$，所以这一段到 $\tfrac13$ 为止。
- 引理 H2（$\mathcal G_2$；手工推导）。由 J.5.13 第 1 节的 $q'\le q\bigl(1-S(1-q)\bigr)$，$S=\tfrac12(1-c^2)$，得 $\Phi'/\Phi\ge(1+Sq)/(1-S+Sq)$；它对 $q$ 的导数的分子是 $-S^2<0$，在 $q=1$ 处取最小值 $1+S=m_{\mathcal G_2}$。三个标架下 $q_{\max}$ 的同一条界见 J.5.17 第 5 节第二步。
- 引理 H3（手工推导）。把一拍之前去相干的 $\tilde\delta$ 看成自变量，三个势函数在像点上对 $\tilde\delta$ 不增：$\partial\chi'/\partial\tilde\delta=-2\tilde\delta-3\tilde g$，$\partial d'/\partial\tilde\delta=-2\tilde\delta$，$\delta'$ 随 $\tilde\delta$ 递增，而像点上分子非负。所以奇标架不劣于轴标架，偶标架不劣于 $F_\star$；$F_\star$ 指 $(\tilde b,\tilde g,\tilde\delta)=(b,cg,\delta)$ 再平方，即偶标架作用在 $\delta_\perp=\delta$ 的态上。
- 引理 H4（手工推导）。$b\ge0$ 时 $d'$、$\chi'$ 与 $b'/h'$ 都随 $\tilde b$ 增大（$\partial(b'/h')/\partial\tilde b$ 的分子是 $2(1-\tilde b)(1+3\tilde b+\tilde g^2)$，$\partial\chi'/\partial\tilde b=3(2+6\tilde b-3\tilde g)\ge0$，因为 $\tilde\chi\ge0$ 给出 $3\tilde g\le1+3\tilde b$），所以 $F_\star$ 不劣于轴标架。$b\le0$ 时另行处理：$F_\star$ 的 $d'=(1+\delta)d+3b^2-3c^2g^2$ 不小于轴标架的 $d'$，两者的 $\delta'$ 相同，像点的权项非负，于是 H5 逐字适用。
- 引理 H5（$\Phi_{\mathrm{mid}}$，$b\le0$；手工推导）。这时权项为零。$b\le0$ 时 $\chi\ge0$ 给出 $g\le\tfrac13d$，又 $4g^2\le\delta$，于是 $d'\delta-m\delta'd\ge d\delta\bigl[(1-\tfrac13c^2-mc^2)+\delta(1+\tfrac13c^2-m)\bigr]\ge0$，对 $c\le\tfrac23$、$m=m_{\mathrm{mid}}$ 成立。
- 引理 H6（扩展的族归到五槽族；手工推导）。固定 $(h,b)$ 时每个 $\Phi$ 对 $g$ 与 $\delta$ 都递减（$\chi$ 含 $-3g$ 与 $-\delta$，分母是 $\delta$）。J.5.17 引理 3 的比较态 $p^\sharp=(h,b,g,\delta_{\max},\delta_{\max})$ 一拍之后 $h',b'$ 与 $F_f(p)$ 相同，$g'$ 与 $\delta_{\max}'$ 不更小，所以 $\Phi(F_fp)\ge\Phi(F_fp^\sharp)$，而 $\Phi(p^\sharp)=\Phi(p)$。$p^\sharp$ 的 $\delta_\perp=\delta$，在它上面偶标架恰是 $F_\star$、奇标架恰是轴标架。所以扩展的族只需证轴标架与 $F_\star$ 的倍率。

**证书（计算机辅助的证明）。** 剩下的是 $\tfrac13\le c<1$ 在 $\mathcal G_1$ 里的多项式不等式：$\Phi_{\mathrm{hi}}$ 对轴标架（全部 $b$；$b\ge0$ 时 $F_\star$ 由 H4 归到轴标架）与 $F_\star$（$b\le0$），$\Phi_{\mathrm{mid}}$ 对轴标架（$b\ge0$；$b\le0$ 由 H5，$F_\star$ 由 H4）。一套程序把 $\mathcal G_1$ 分片，把有界的变量映到 $[0,\infty)$，把 $c$ 写成区间端点之间的有理参数，清去正的分母，检查分子多项式的全部系数非负；共 $15$ 张证书、$22627$ 项，用两种各自独立写成的多项式实现（直接按 $(h,b,g,\delta)$ 的一拍，与按 $(\alpha,a,2g)$ 的一拍）逐项一致；分片的覆盖另有手工论证，并在 $4000$ 个点上抽查。另一套各自独立写成的程序另取三片（$g\ge\delta$；$g\le\delta\le\tfrac14\alpha$；$g\le\delta$ 且 $\delta\ge\tfrac14\alpha$），对每片证明了覆盖，在 $[0,1]^4$ 上用精确分数求 Bernstein 系数，重做了 $\Phi_{\mathrm{hi}}$ 轴标架、$\Phi_{\mathrm{hi}}$ 的 $F_\star$、$\Phi_{\mathrm{mid}}$ 轴标架三组，其中 $\Phi_{\mathrm{mid}}$ 一组沿 $c$ 在 $\tfrac12$ 处二分一次，三组的系数全部非负；多项式的值与直接计算一拍的值在 $2000$ 个有理点上逐个相同。改坏的对照都被拒绝，并给出精确的反例态：$m_{\mathrm{hi}}$ 加 $\tfrac12\varepsilon^2$（$c=\tfrac9{10}$，$(b,g,\delta)=(1,\ 0.999999,\ 1)$，比值 $0.99520$），$m_{\mathrm{mid}}$ 换成 $\tfrac{11}{10}$（$c=\tfrac23$，比值 $0.98327$），$m_{\mathrm{lo}}$ 加 $\tfrac1{100}$（$c=\tfrac15$，比值 $0.99400$）。依赖：程序实现了所述的式子，以及分片的覆盖论证。

**拍数表。** 起点取最慢的情形：对称线的端点 $\psi$ 旁的纯态 $(h,b,g,\delta)=(1,\ 1,\ \sqrt\delta,\ \delta)$，$\delta=4U_0/(1-U_0)$，$U_0=\tfrac15-\theta$；它在 $\mathcal G_1$ 里，上界用所在段的倍率（$c=0.1,\ 0.3$ 用 $m_{\mathrm{lo}}$，$c=0.5$ 用 $m_{\mathrm{mid}}$，其余用 $m_{\mathrm{hi}}$）与由 $\theta$ 得到的 $\Phi_0$ 的下界。“实际”是全用轴标架时判据 $u<u_*$ 第一次成立的拍（`NUM`，五十位有效数字的迭代）。每格依次是 $\theta=10^{-2},\ 10^{-4},\ 2\times10^{-7}$。

| $c$ | 上界 $n_{\mathcal G}$ | 上界 $\check n_{\mathcal G}$ | 实际（`NUM`） |
| --- | --- | --- | --- |
| $0.1$ | $8$，$15$，$25$ | $10$，$18$，$27$ | $6$，$12$，$21$ |
| $0.3$ | $16$，$32$，$54$ | $21$，$37$，$59$ | $6$，$13$，$22$ |
| $0.5$ | $54$，$103$，$168$ | $68$，$117$，$182$ | $7$，$19$，$34$ |
| $0.7$ | $96$，$166$，$259$ | $117$，$187$，$280$ | $18$，$46$，$84$ |
| $0.9$ | $233$，$366$，$542$ | $273$，$405$，$582$ | $90$，$196$，$339$ |
| $0.99$ | $3197$，$4374$，$5945$ | $3547$，$4724$，$6295$ | $1451$，$2602$，$4144$ |

同一起点另试随机的标架序列，最坏的都是全用轴标架（`NUM`）。拍数要停在判据 $u<u_*$ 第一次成立处才能与上界比较；J.5.17 第 8 节的那组拍数按权重之比降到 $10^{-12}$ 判停，不是这一种（那里已注明）。

**离最优有多远。** $\Phi_{\mathrm{hi}}$ 一段在 $c\to1$ 时一阶最优：线上的不动点 $x_+$ 处，$(d,\chi)$ 的一拍的佩龙根是 $1+\tfrac25\varepsilon+O(\varepsilon^2)$，而 $m_{\mathrm{hi}}=1+\tfrac25\varepsilon+O(\varepsilon^2)$（手工推导；“每拍倍率不能超过这个佩龙根”只是解释）。$c$ 不接近 $1$ 时差得更多：（佩龙根 $-1$）与 $(m^\dagger-1)$ 之比在 $c=\tfrac23$ 约为 $3.2$，在 $c=\tfrac12$ 约为 $5.1$（`NUM`）。$m_{\mathrm{lo}}$ 对 $\Phi_{\mathrm{lo}}$ 是紧的（沿 $\chi=0$ 趋于 $\psi$ 时比值趋于 $m_{\mathrm{lo}}$）；$m_{\mathcal G_2}$ 是由 J.5.13 那条 $q'$ 的界能得到的最好值。

## 象限条件对一般的态意味着什么

对一般的八维态记 $\gamma_2(v)=\lVert\Pi_2v\rVert^2$（单位向量 $v$ 落在第二份里的权重），$J=\operatorname{diag}(I_4,-4I_4)$，于是 $v^{\!\top}Jv=1-5\gamma_2(v)$。记

$$
\mathcal K=\Bigl\{\rho\succeq0:\ \tfrac14\operatorname{Tr}A\ge\lambda_{\max}(D),\ \text{且 }\rho\text{ 有一个最大本征向量 }v\text{ 满足 }\gamma_2(v)\le\tfrac15\Bigr\}.
$$

(a)（手工推导）每个最大本征向量都有 $\gamma_2(v)\le\lambda_{\max}(D)/\Lambda=U_\infty$，这比 J.5.13 第 8 节的 $\gamma_2\le U$ 强。证明：写 $v=(v_A;v_D)$，$\gamma=\gamma_2(v)$，$t_A=v_A^{\!\top}Av_A$，$t_D=v_D^{\!\top}Dv_D$，$t_B=v_A^{\!\top}Bv_D$。本征方程分别与 $(v_A;0)$、$(0;v_D)$ 作内积，得 $t_A+t_B=\Lambda(1-\gamma)$、$t_B+t_D=\Lambda\gamma$；半正定给出 $t_B^2\le t_At_D$，代入得 $t_D\ge\Lambda\gamma^2$；又 $t_D\le\lambda_{\max}(D)\gamma$。所以 $U_\infty<\tfrac15$ 的态都在 $\mathcal K$ 里：$\operatorname{Tr}A\ge\lambda_{\max}(A)\ge\Lambda-\lambda_{\max}(D)>4\lambda_{\max}(D)$。

(b)（手工推导）五槽族里 $\mathcal K$ 恰是 $\mathcal G$。$\tfrac14\operatorname{Tr}A\ge\lambda_{\max}(D)$ 就是 $d\ge0$。最大本征值是 $\max(a,\lambda_W)$：$\lambda_W>a$ 且 $\lambda_W>\lambda_W^-$ 时最大本征向量唯一、在块 $W$ 里，$\gamma_2\le\tfrac15$ 等价于 $\chi\ge0$；$a\ge\lambda_W$ 时有落在第一份里的最大本征向量，$\gamma_2=0$，而 $\{d\ge0\}\cap\{aI_2\succeq W\}$ 恰是 $\mathcal G_2$（J.5.13 第 1 节）；$\lambda_W=\lambda_W^-$ 时 $g=0$、$\chi=0$，态在 $\mathcal G_1$ 里。扩展的族里 $d\ge0$ 换成 $\delta_{\max}\le h$，而 $\delta_\perp$ 不会是严格的最大本征值，所以 $\mathcal K_{\mathrm{ext}}=\mathcal K\cap(\text{扩展的族})=\{\delta_{\max}\le h\}\cap\{(h,b,g,\delta)\in\mathcal G\}$，其中 $\chi$ 用 $\delta$ 本身算；J.5.17 的 $\check{\mathcal G}$ 把 $\chi$ 与 $\mathcal G_2$ 里的 $\delta$ 都换成 $\delta_{\max}$。两者在 $\delta_\perp\le\delta$ 时相同，$\delta_\perp>\delta$ 时 $\check{\mathcal G}$ 严格更小：$\check{\mathcal G}\subsetneq\mathcal K_{\mathrm{ext}}$。精确的例子：$(h,b,g,\delta,\delta_\perp)=(1,\tfrac1{10},\tfrac15,\tfrac12,1)$ 半正定，$\Lambda=\tfrac9{10}+\tfrac25\sqrt2$ 是单根，最大本征向量的 $\gamma_2=0.1464\ldots$，$\tfrac14\operatorname{Tr}A-\delta_{\max}=0$，所以它在 $\mathcal K_{\mathrm{ext}}$ 里；而用 $\delta_{\max}$ 算的 $\chi$ 是 $-\tfrac3{10}$，又 $b>0$，所以它不在 $\check{\mathcal G}$ 里。

(c)（手工推导，另用符号计算核对）五槽族里

$$
d=\tfrac14\operatorname{Tr}(\rho J),\qquad \chi=\tfrac14\,\psi^{\!\top}\rho J\psi=\tfrac18\,\psi^{\!\top}(\rho J+J\rho)\psi,\qquad \psi^{\!\top}J\psi=0 .
$$

所以 $d\ge0$ 是“$\rho$ 在 $J$ 下的迹非负”，$\chi\ge0$ 是同一个量沿 $J$ 的迷向向量 $\psi$ 取值非负。

(d)（计算机辅助的证明，精确的符号运算，轴标架）族外 $\mathcal K$ 不前向不变，两条条件各有一个精确的例子。

1. $A=\tfrac9{10}I_4+\tfrac1{10}J_4$，$B=\tfrac15(e_1-e_2)e_1^{\!\top}$，$D=e_1e_1^{\!\top}$。它的本征值是 $\tfrac{13}{10}$（单根，本征向量 $\tfrac12(\mathbf 1;0)$，$\gamma_2=0$）、$\tfrac{19}{20}\pm\tfrac1{20}\sqrt{33}$、$\tfrac9{10}$（二重）与 $0$；$\tfrac14\operatorname{Tr}A=1=\lambda_{\max}(D)$，所以 $\rho\in\mathcal K$（取等）。对任意 $c$，一拍之后 $\tfrac14\operatorname{Tr}A'=1+\tfrac1{20}c^2$，$D'=(1+\tfrac2{25}c^2)e_1e_1^{\!\top}$，差是 $-\tfrac3{100}c^2<0$。机理：$A$ 的对角元全是 $1$，去相干只缩小 $A$ 的非对角部分 $A-I_4$，所以 $\tfrac14\operatorname{Tr}A'$ 只增加 $\tfrac14c^2(\lVert A-I_4\rVert_F^2+\lVert B\rVert_F^2)$，而 $\lambda_{\max}(D')$ 增加 $c^2\lVert B\rVert_F^2$；这里 $\lVert A-I_4\rVert_F^2=\tfrac3{25}<3\lVert B\rVert_F^2=\tfrac6{25}$。
2. $\rho=\tfrac{31}{10}y_1y_1^{\!\top}+y_2y_2^{\!\top}$，$y_1=\tfrac12(1,1,1,1;0,0,0,0)$，$y_2=(1,-1,0,0;1,0,0,0)$，$c=\tfrac12$。$y_1\perp y_2$，本征值是 $\tfrac{31}{10}$（单根，本征向量 $y_1$，$\gamma_2=0$）、$3$（本征向量 $y_2/\sqrt3$）与 $0$；$\tfrac14\operatorname{Tr}A-\lambda_{\max}(D)=\tfrac{11}{40}$，所以 $\rho\in\mathcal K$。一拍之后最大本征值是单根 $\bigl(\tfrac{231+\sqrt{17841}}{160}\bigr)^2=5.1918\ldots$（次大的是 $4.9587\ldots$），它的本征向量 $\gamma_2=\tfrac12-\tfrac{71}{35682}\sqrt{17841}=0.2342\ldots>\tfrac15$（整数核对：$\gamma_2>\tfrac15$ 等价于 $114588461.16>89936481$）。机理是两个几乎简并的模对调名次：$y_1$ 的本征值来自第一份里铺开的相干，被去相干削弱；$y_2$ 集中在几个对角元大的格上，削弱得少。

两个例子的 $U_\infty$ 是 $\tfrac{10}{13}$ 与 $\tfrac{10}{31}$，都不小于 $\tfrac15$，与 (a) 相容；第二个例子一拍之后 $U_\infty=0.2889\ldots$。

**一条谱条件（手工推导，依赖 (d) 的第二个例子）。** 考虑“$\operatorname{Tr}(J\rho^s)\ge0$ 对每个整数 $s\ge1$ 成立”。它在平方下保持（$\rho^2$ 的幂是 $\rho$ 的偶次幂）。它包含 $U\le\tfrac15$ 的全部态：$\rho^s\preceq\Lambda^{s-1}\rho$ 给出 $\operatorname{Tr}(\Pi_2\rho^s)\le\Lambda^{s-1}\operatorname{Tr}D$，又 $\operatorname{Tr}\rho^s\ge\Lambda^s$，所以 $\operatorname{Tr}(J\rho^s)=\operatorname{Tr}\rho^s-5\operatorname{Tr}(\Pi_2\rho^s)\ge\Lambda^{s-1}(\Lambda-5\operatorname{Tr}D)\ge0$。它推出 $\operatorname{Tr}A\ge4\operatorname{Tr}D$（$s=1$），以及有一个最大本征向量的 $\gamma_2\le\tfrac15$（$\operatorname{Tr}(J\rho^s)/\Lambda^s$ 趋于 $J$ 在最大本征空间上的迹）。但它在去相干下不保持：(d) 的第二个例子里 $\operatorname{Tr}(J\rho^s)=(\tfrac{31}{10})^s\cdot1+3^s\cdot(-\tfrac23)>0$ 对每个 $s\ge1$ 成立（$y_1^{\!\top}Jy_1=1$，$y_2/\sqrt3$ 的 $J$ 值是 $-\tfrac23$），而一拍之后最大本征向量的 $\gamma_2>\tfrac15$，所以一拍之后的态 $\rho_1$ 在 $s$ 足够大时有 $\operatorname{Tr}(J\rho_1^s)<0$（数值上从 $s=39$ 起）。平方保持这条条件，所以打破它的是去相干。

(e)（`NUM`）从 $U_{\infty,0}<\tfrac15$（到 $\tfrac15(1-10^{-6})$）的一般的态出发，五类初态、六种标架策略（全用轴标架、随机、周期轮换、三种一步贪心）、$c$ 从 $0.02$ 到 $0.999$，共 $3000$ 条轨道、约 $2.8\times10^5$ 拍，每条至多三百拍或到 $\operatorname{Tr}D/\operatorname{Tr}\rho<10^{-13}$：$\mathcal K$ 的两条条件每一拍都没有被打破，相对余量的最小值是 $1.8\times10^{-5}$ 与 $1.4\times10^{-5}$；而 $U_\infty$ 本身沿轨道可以升到 $0.7757$。也就是说，被保持的是 $\mathcal K$ 的两条条件，不是 $U_\infty<\tfrac15$。

## 临界比：约化到相干取满的边界点

J.5.13 第 10 节定义了 $\varrho_{\mathfrak T}(c)$，并给出 $\varrho_{\mathfrak T}\le\varrho_{\mathrm{crit}}$。本节证明对每个 $0<c<1$ 两者相等（本节的结论定理）。做法：先把 $\varrho_{\mathrm{crit}}$ 约化到三类初态（约化）；再证明只增加 $\delta$ 时，轨道每一拍的三个比 $\delta_n/g_n$、$g_n/\alpha_n$、$\alpha_n/a_n$ 都不减（单调性）；三类里有一类就是进入 $\mathfrak T$ 的态，另两类里一部分权重之比不超过 $4$，其余的由单调性旁边有权重之比任意接近、而进入 $\mathfrak T$ 的态，所以这两类的权重之比都不超过 $\varrho_{\mathfrak T}$。相干取满的边界点不需要另外的论证。等式的证明不用 J.5.13 第 3 节的陷阱定理，也不用稳定流形定理与计算机辅助的证明。以 $\varrho=4h/\delta$ 记权重之比，以 $h=1$ 归一，记 $\hat F$ 为归一的一拍，$\phi=(h+3b)\delta-4g^2$ 为相干的余量；半正定就是 $a\ge0$、$h+3b\ge0$、$\phi\ge0$。$e_\delta$ 是只增加 $\delta$ 的单位方向，在线性坐标 $(b;d,\chi)$ 里是 $(0;-1,-1)$。

**约化（手工推导）。** 记 $\mathcal C_-$ 为 $g_0>0$、$b_0<0$、某一拍首次 $b_n\ge0$ 而那一拍的态属象限定理第三种的初态，$\mathcal R_-$ 为 $g_0>0$、$b_n<0$ 对每个 $n$ 成立而第一份不胜出的初态。则

$$
\varrho_{\mathrm{crit}}=\max\Bigl(\varrho_{\mathfrak T},\ \sup_{\mathcal C\cup\mathcal C_-}\varrho,\ \sup_{\mathcal R_-}\varrho\Bigr).
$$

右边的三类初态第一份都不胜出：进入 $\mathfrak T$ 之后 $\delta\ge h$ 一直保持（J.5.13 第 1 节，只用 $\mathfrak T$ 前向不变，所以 $\varrho_{\mathfrak T}\le\varrho_{\mathrm{crit}}$ 不用陷阱定理），第三种的 $q_n\to1$。反过来，取第一份不胜出的态。$g=0$ 时 $q'=q^2/h'\le q^2$，$q<1$ 则 $q_n\to0$、第一份胜出，所以第一份不胜出时 $q\ge1$，权重之比不超过 $4$，而 $\varrho_{\mathfrak T}\ge\varrho_1(c)>4$（J.5.13 第 2 节）。$g>0$、$b\ge0$ 时，由象限定理它在 $\mathcal B_{\mathrm{III}}$（由进入定理在有限拍内进入 $\mathfrak T$ 而不在两条线上，计入 $\varrho_{\mathfrak T}$）或 $\mathcal C$ 里，或在对称线上（权重之比是 $4$）。$g>0$、$b<0$ 时，$b$ 一直为负则在 $\mathcal R_-$ 里（命题 C1 说第二份也不胜出）；否则在首个 $b_n\ge0$ 的拍上回到象限定理，它某一拍进入 $\mathfrak T$ 而不在两条线上（$\varrho_{\mathfrak T}$ 的定义不限制初态的 $b$），或者属于 $\mathcal C_-$。

**线上不动点处的横向分裂（手工推导，另用符号计算核对）。** 设 $0<c<1$。在对称线上的点 $(x,0,0)$ 处，归一的一拍在坐标 $(b;d,\chi)$ 里的雅可比矩阵是

$$
D\hat F=\begin{pmatrix}\Upsilon'(x)&r(x)&-r(x)\\ 0&\dfrac{2-2c^2x}{1+4c^2x^2}&\dfrac{2c^2x}{1+4c^2x^2}\\ 0&\dfrac{(1-c)(2+3cx)}{1+4c^2x^2}&\dfrac{c(2+3cx)}{1+4c^2x^2}\end{pmatrix},\qquad r(x)=\frac{2c^2x(1-cx)^2}{3(1+4c^2x^2)^2}.
$$

它是块上三角的：由 (E1)、(E2)，$(d,\chi)$ 的一拍对 $(d,\chi)$ 是线性的，所以在 $d=\chi=0$ 处对 $b$ 的偏导数为零；沿线 $b$ 的一拍就是 $\Upsilon$。记右下的 $2\times2$ 块为 $\hat M$，它的本征值为 $\varkappa_{\mathrm s}\le\varkappa_{\mathrm u}$，本征向量为 $\mathbf r_{\mathrm s},\mathbf r_{\mathrm u}$。在非零不动点 $x^*$ 上（$4c^2x^{*2}=3c^2x^*+2c-1$，所以 $1+4c^2x^{*2}=c(2+3cx^*)$），

$$
\hat M=\begin{pmatrix}\dfrac{2(1-c^2x^*)}{c(2+3cx^*)}&\dfrac{2cx^*}{2+3cx^*}\\ \dfrac{1-c}{c}&1\end{pmatrix},\qquad \det(\hat M-I)=-\frac{2x^*(1-c)}{2+3cx^*},\qquad \det\hat M=\frac{2(1-cx^*)}{c(2+3cx^*)},
$$

沿线的乘子是 $\Upsilon'(x^*)=\dfrac{2+6cx^*-8cx^{*2}}{2+3cx^*}$，而 $\hat M$ 的特征多项式 $P(t)=\det(tI-\hat M)$ 对不动点关系取余后给出 $P\bigl(\Upsilon'(x^*)\bigr)=\dfrac{10cx^*(x^*-1)}{(2+3cx^*)^2}$。不动点关系左减右在 $x=1$ 处是 $(c-1)^2>0$，抛物线的顶点在 $\tfrac38$，所以 $0<x^*<1$。于是：$P(1)<0$，两个本征值是实数且 $\varkappa_{\mathrm s}<1<\varkappa_{\mathrm u}$；$P(\Upsilon'(x^*))<0$，所以 $\varkappa_{\mathrm s}<\Upsilon'(x^*)<\varkappa_{\mathrm u}$；$\Upsilon'(x^*)-\tfrac{2-2cx^*}{2+3cx^*}=\tfrac{8cx^*(1-x^*)}{2+3cx^*}\ge0$ 给出 $\Upsilon'(x^*)>0$；$\det\hat M>0$ 与 $\varkappa_{\mathrm u}>1$ 给出 $\varkappa_{\mathrm s}>0$。$\hat M$ 的四个元素都为正，所以 $\mathbf r_{\mathrm u}$ 在开正象限里，$\mathbf r_{\mathrm s}$ 的两个分量异号。又 $\Upsilon'(x^*)-1=\tfrac{cx^*(3-8x^*)}{2+3cx^*}$：$x_+$（$\tfrac49<c<1$）处 $\Upsilon'<1$，$x_-$（$\tfrac49<c<\tfrac12$）处 $\Upsilon'>1$，$c=\tfrac49$ 的二重点 $x^*=\tfrac38$ 处 $\Upsilon'=1$。角点处 $r=0$，雅可比矩阵是 $\begin{pmatrix}2c&0&0\\0&2&0\\0&2-2c&2c\end{pmatrix}$，$\varkappa_{\mathrm u}=2$，$\mathbf r_{\mathrm u}=(1,1)$，$\varkappa_{\mathrm s}=\Upsilon'=2c$，$\mathbf r_{\mathrm s}=(0,1)$；这里不等号不严格，$c\ge\tfrac12$ 时 $\varkappa_{\mathrm s}\ge1$。所以在每个线上不动点处都有 $0<\varkappa_{\mathrm s}<\varkappa_{\mathrm u}$、$\varkappa_{\mathrm u}>\Upsilon'>0$ 与 $\varkappa_{\mathrm u}>1$，下面只用这三条。

**锥引理（手工推导）。** 设 $0<c<1$，$z^*$ 是对称线上的不动点。存在闭凸锥 $\mathcal W$，它的内部含 $e_\delta$，以及 $z^*$ 的一个球 $\mathcal U$ 与一个数 $\Theta>1$，使得对 $\mathcal U$ 里任意两点 $z,z'$，$z'-z\in\mathcal W$ 推出 $\hat F(z')-\hat F(z)\in\mathcal W$，并且 $-\zeta_{\mathrm u}$ 至少乘以 $\Theta$；这里 $(d,\chi)=\zeta_{\mathrm u}\mathbf r_{\mathrm u}+\zeta_{\mathrm s}\mathbf r_{\mathrm s}$。$-\mathcal W$ 有同样的性质。

证明。开负象限不含 $\pm\mathbf r_{\mathrm s}$（$x^*>0$ 时它的两个分量异号，角点处它在负象限的边界上），所以那里 $\zeta_{\mathrm u}$ 不变号；它含 $-\mathbf r_{\mathrm u}$，所以 $\zeta_{\mathrm u}<0$，而 $\ell=\zeta_{\mathrm s}/\zeta_{\mathrm u}$ 在开负象限上取遍一个含 $0$ 的开区间。$\hat M$ 把 $\ell$ 乘以 $\varkappa_{\mathrm s}/\varkappa_{\mathrm u}\in(0,1)$。取闭区间 $[\ell_1,\ell_2]$ 在那个开区间里，内部含 $0$ 与 $(-1,-1)$ 的 $\ell$ 值，令 $\mathcal V=\{\zeta_{\mathrm u}\le0,\ \ell\in[\ell_1,\ell_2]\}\cup\{0\}$，则 $\hat M\mathcal V\subset\operatorname{int}\mathcal V\cup\{0\}$，而且 $\mathcal V$ 上 $\lvert(d,\chi)\rvert\le\varpi_0(-\zeta_{\mathrm u})$。令 $\mathcal W$ 为 $(d,\chi)$ 分量在 $\mathcal V$ 里、$b$ 分量的绝对值不超过 $\varpi(-\zeta_{\mathrm u})$ 的向量，$-\zeta_{\mathrm u}$ 在 $\mathcal V$ 上是线性的，所以 $\mathcal W$ 是凸锥。$D\hat F(z^*)$ 把 $-\zeta_{\mathrm u}$ 乘以 $\varkappa_{\mathrm u}$，把 $b$ 分量的界从 $\varpi$ 变成至多 $\Upsilon'\varpi+\sqrt2\lvert r\rvert\varpi_0$；取 $\varpi>\sqrt2\lvert r\rvert\varpi_0/(\varkappa_{\mathrm u}-\Upsilon')$，它就把 $\mathcal W\setminus\{0\}$ 映进 $\operatorname{int}\mathcal W$。射影化的锥是紧的，由连续性有球 $\mathcal U$ 与 $\Theta\in(1,\varkappa_{\mathrm u})$，使 $\mathcal U$ 上每一点的 $D\hat F$ 都把 $\mathcal W$ 映进自己并把 $-\zeta_{\mathrm u}$ 至少乘以 $\Theta$；$\mathcal W$ 凸，$\mathcal U$ 凸，所以沿线段的平均雅可比也有这两条性质。∎

**内点（命题，手工推导）。** 设 $0<c<1$，$p\in\mathcal C\cup\mathcal C_-$，在 $p$ 处 $a>0$、$h+3b>0$、$\phi>0$。则 $p$ 是“某一拍以 $b\ge0$、$g>0$ 进入 $\operatorname{int}\mathrm{III}$”的初态的极限，也是“某一拍进入 $\operatorname{int}\mathrm I$”的初态的极限；$b(p)>0$ 时就是 $p\in\overline{\mathcal B_{\mathrm{III}}}\cap\overline{\mathcal B_{\mathrm I}}$。所以 $\varrho(p)\le\varrho_{\mathfrak T}$，而且 $\mathcal C\cup\mathcal C_-$ 没有内点。

证明。(1) 记 $n_{\mathrm b}$ 为 $p$ 的轨道上首个 $b\ge0$ 的拍。$\hat F^{n_{\mathrm b}}(p)$ 属第三种，由引理 Q4 收敛到线上的不动点 $z^*$，取那里的 $\mathcal W$、$\mathcal U$、$\Theta$。取小的 $\varsigma>0$ 与 $n_{\mathrm t}\ge n_{\mathrm b}+1$，使 $n\ge n_{\mathrm t}$ 时 $\hat F^n(p)$ 在 $z^*$ 的 $\varsigma$ 球里，记 $\hat p=\hat F^{n_{\mathrm t}}(p)$。一拍把 $g>0$ 的半正定的态映进半正定的内部：$a'=(h-cb)^2>0$，$h'+3b'=(h+3cb)^2+4c^2g^2>0$，$\phi'=\bigl((h+3cb)\delta-4c^2g^2\bigr)^2>0$（最后一个括号不小于 $\delta(1-c)\bigl((1+c)h+3cb\bigr)>0$）。所以 $\vartheta$ 小时 $\hat p\pm\vartheta e_\delta$ 都是半正定的态。(2) 记 $\mathbf w_n=\hat F^n(\hat p+\vartheta e_\delta)-\hat F^n(\hat p)$，$\mathbf w_0\in\operatorname{int}\mathcal W$，而 $\hat p$ 的轨道的 $(d,\chi)$ 趋于零。取 $\iota>0$ 小于 $\mathcal V$ 里的单位向量到负象限边界的距离，记 $n_{\mathrm s}$ 为首个使 $\mathbf w_n$ 的 $(d,\chi)$ 分量的长度乘以 $\iota$ 超过 $\hat p$ 的轨道的 $\lvert(d,\chi)\rvert$ 的拍。$n<n_{\mathrm s}$ 时 $\lvert\mathbf w_n\rvert$ 不超过只依赖 $\mathcal W$ 的常数乘以 $\varsigma/\iota$，第 $n_{\mathrm s}$ 拍再由 $\mathcal U$ 上 $\lVert D\hat F\rVert$ 的上界控制；所以 $\varsigma$ 取小、$\vartheta\le\varsigma$ 时两条轨道到第 $n_{\mathrm s}$ 拍都在 $\mathcal U$ 里，$\mathbf w_n\in\mathcal W$，$-\zeta_{\mathrm u}(\mathbf w_n)\ge\Theta^n\bigl(-\zeta_{\mathrm u}(\mathbf w_0)\bigr)$。$n_{\mathrm s}$ 有限，否则 $\mathbf w_n$ 有界而 $-\zeta_{\mathrm u}(\mathbf w_n)$ 几何增长。在第 $n_{\mathrm s}$ 拍，$(d,\chi)$ 在开负象限，即 $\operatorname{int}\mathrm{III}$ 里。(3) $\hat p+\vartheta e_\delta$ 与 $\hat p$ 的 $b$、$g$ 相同，$b\ge0$（Q0）、$g>0$，此后由 Q0 与正性一直 $b\ge0$、$g>0$，半正定由 (1) 保持；所以由进入定理 (i)，它在有限拍内进入 $\mathfrak T$，那时不在两条线上。$-\vartheta e_\delta\in-\mathcal W$，同样的论证给出第 $n_{\mathrm s}$ 拍进入开正象限 $\operatorname{int}\mathrm I$。(4) 未归一一拍的雅可比行列式是 $8c^2(h-cb)(h+3cb+\delta)\bigl(\delta(h+3cb)-4c^2g^2\bigr)$，归一的一拍的是它除以 $2h'^4$；在 $g>0$ 的半正定的态上（含 $b<0$）三个因子都为正，因为 $h+3cb\ge(1-c)h$，末因子不小于 $\delta(1-c)\bigl((1+c)h+3cb\bigr)$。所以 $\hat F^{n_{\mathrm t}}$ 在 $p$ 处是局部微分同胚，把 $p$ 在半正定内部、$g>0$ 里的小邻域映到 $\hat p$ 的一个邻域上；$\vartheta$ 小时 $\hat p\pm\vartheta e_\delta$ 在其中有原像 $z_\pm$，$\vartheta\to0$ 时 $z_\pm\to p$。$z_+$ 某一拍以 $b\ge0$、$g>0$ 进入 $\operatorname{int}\mathrm{III}$，此后进入 $\mathfrak T$ 而不在两条线上，所以 $\varrho(z_+)\le\varrho_{\mathfrak T}$；$z_-$ 某一拍进入 $\operatorname{int}\mathrm I$。$b(p)>0$ 时 $z_\pm$ 的 $b>0$，所以 $z_+\in\mathcal B_{\mathrm{III}}$、$z_-\in\mathcal B_{\mathrm I}$。权重之比连续，所以 $\varrho(p)\le\varrho_{\mathfrak T}$；$z_\pm$ 都不属 $\mathcal C\cup\mathcal C_-$，所以 $p$ 不是内点。∎

**边界点的分类（手工推导）。** 设 $p\in\mathcal C\cup\mathcal C_-$ 在 $a=0$ 的面上，即 $b=1$（$\mathcal C_-$ 的初态 $b<0$，碰不到这个面）。若权重之比不小于 $4$（$\delta\le1$），则 $d\ge0$，而半正定给出 $g\le\sqrt\delta\le1$，所以 $\chi=d+3(1-g)\ge0$，态在 $\mathrm I$ 里：在对称线上则不属第三种，不在线上则由 J.5.13 第 1 节 $\mathcal G_1$ 的 (ii) 第一份胜出，都与 $p\in\mathcal C$ 矛盾。所以 $\mathcal C\cup\mathcal C_-$ 在 $a=0$ 的面上的点权重之比都小于 $4$，不影响上确界（$\varrho_{\mathfrak T}\ge\varrho_1>4$）。

**单调性（引理，手工推导，另用符号计算核对）。** 一拍写在 $(a,\alpha,g,\delta)$ 里最清楚。轴标架的去相干给出 $\tilde b=cb$、$\tilde g=cg$，$h$ 与 $\delta$ 不变；记 $\tilde a=h-\tilde b$，$\tilde\alpha=h+3\tilde b$。则

$$
\tilde a=\frac{(1-c)\alpha+(3+c)a}4,\qquad \tilde\alpha=\frac{(1+3c)\alpha+3(1-c)a}4,\qquad a'=\tilde a^2,\quad \alpha'=\tilde\alpha^2+4\tilde g^2,\quad g'=\tilde g(\tilde\alpha+\delta),\quad \delta'=\delta^2+4\tilde g^2 .
$$

后四式就是 J.5.13 第 1 节第 2 条的一拍（$a'=h'-b'$，$\alpha'=h'+3b'$），右边的系数都为正，与 $b$ 的符号无关。去相干保持半正定：$\tilde\alpha\delta-4\tilde g^2=c^2(\alpha\delta-4g^2)+(1-c)\bigl((1+c)h+3cb\bigr)\delta\ge0$，因为 $3b\ge-h$。设 $0<c<1$，$\vartheta\mapsto z_\vartheta$ 是一条 $C^1$ 的路径，每个 $z_\vartheta$ 是半正定的族内的态，$a,\alpha,g,\delta>0$。对沿路径为正的量 $X$，记 $\dot X=\partial_\vartheta\ln X$（对 $\vartheta$ 的对数导数），并记

$$
\Delta_1=\dot\delta-\dot g,\qquad \Delta_2=\dot g-\dot\alpha,\qquad \Delta_3=\dot\alpha-\dot a .
$$

则：若在某个 $\vartheta$ 处 $\Delta_1,\Delta_2,\Delta_3\ge0$，一拍之后的路径在同一个 $\vartheta$ 处也有 $\Delta_1',\Delta_2',\Delta_3'\ge0$（由一拍之后的四个量算）。证明。(1) 去相干。$\dot{\tilde a}$ 与 $\dot{\tilde\alpha}$ 都是 $\dot\alpha,\dot a$ 的凸组合（权是上式分子两项各自所占的份额），所以都在 $[\dot a,\dot\alpha]$ 里；又 $(1+3c)\tilde a-(1-c)\tilde\alpha=4ca$，所以 $\dot{\tilde\alpha}-\dot{\tilde a}=\dfrac{ca\alpha}{\tilde a\tilde\alpha}\,\Delta_3\ge0$。由 $\dot{\tilde g}=\dot g$，记 $\tilde\Delta_2=\dot g-\dot{\tilde\alpha}=\Delta_2+\dfrac{3(1-c)a}{4\tilde\alpha}\,\Delta_3\ge\Delta_2$。(2) 平方。对上面后四式取对数导数，得

$$
\begin{aligned}
\Delta_1'&=\delta\Bigl(\frac{2\delta}{\delta^2+4\tilde g^2}-\frac1{\tilde\alpha+\delta}\Bigr)\Delta_1+\frac{\tilde\alpha}{\tilde\alpha+\delta}\,\tilde\Delta_2,\\
\Delta_2'&=\frac{\delta}{\tilde\alpha+\delta}\,\Delta_1+\tilde\alpha\Bigl(\frac{2\tilde\alpha}{\tilde\alpha^2+4\tilde g^2}-\frac1{\tilde\alpha+\delta}\Bigr)\tilde\Delta_2,\\
\Delta_3'&=\frac{8\tilde g^2}{\tilde\alpha^2+4\tilde g^2}\,\tilde\Delta_2+\frac{2ca\alpha}{\tilde a\tilde\alpha}\,\Delta_3 .
\end{aligned}
$$

两个括号的分子分别是 $\delta^2+2\tilde\alpha\delta-4\tilde g^2$ 与 $\tilde\alpha^2+2\tilde\alpha\delta-4\tilde g^2$，由 $4\tilde g^2\le\tilde\alpha\delta$ 都为正，所以三式右边的系数都非负，$\Delta_1',\Delta_2',\Delta_3'\ge0$。∎ 引理的前提沿路径逐拍保持：$a>0$ 推出 $\tilde a>0$；$g>0$ 与半正定给出 $\alpha,\delta>0$；$\tilde\alpha>0$（$b\ge0$ 时显然，$b<0$ 时 $\tilde\alpha=\alpha+3(1-c)\lvert b\rvert$）；于是 $a'=\tilde a^2>0$，$g'>0$（正性），$\alpha',\delta'>0$，一拍之后的态仍是半正定的（去相干与平方都保持半正定）。所以引理可以逐拍递推。

**推论（手工推导）。** 设 $0<c<1$，$p$ 是 $g>0$ 的半正定的态，$\bar\vartheta>0$，记 $p_\vartheta=p+\vartheta e_\delta$（$0\le\vartheta\le\bar\vartheta$）。则对每个 $n$，第 $n$ 拍的 $\delta_n/g_n$、$g_n/\alpha_n$、$\alpha_n/a_n$ 对 $\vartheta$ 不减；归一的 $b_n$、$g_n$、$q_n$ 对 $\vartheta$ 不减，$\chi_n/\alpha_n$ 对 $\vartheta$ 不增。证明：路径上半正定保持（$4g^2\le\alpha\delta\le\alpha(\delta+\vartheta)$）；第 $0$ 拍 $\dot a=\dot\alpha=\dot g=0$、$\dot\delta=1/(\delta+\vartheta)$，所以 $\Delta_1>0=\Delta_2=\Delta_3$。$a>0$ 时由引理逐拍递推。$a=0$ 时 $a$ 沿路径恒为零，但 $\tilde a=\tfrac14(1-c)\alpha>0$，$\dot{\tilde a}=\dot{\tilde\alpha}=\dot\alpha=0$，引理证明的 (2) 照样给出第 $1$ 拍 $\Delta_1,\Delta_2,\Delta_3\ge0$（那里 $\tilde\Delta_2=0$，$\Delta_3'$ 的式子里第二项本是 $2(\dot{\tilde\alpha}-\dot{\tilde a})=0$），那时 $a=\tilde a^2>0$，此后由引理递推。三个比的对数导数就是 $\Delta_1,\Delta_2,\Delta_3\ge0$。由 $h=\tfrac14(3a+\alpha)$、$b=\tfrac14(\alpha-a)$，$b/h=\dfrac{1-a/\alpha}{1+3a/\alpha}$，$g/h=\dfrac{4\,g/\alpha}{1+3a/\alpha}$，$q=\dfrac{4\,\delta/\alpha}{1+3a/\alpha}$，$\chi/\alpha=1-\delta/\alpha-3g/\alpha$，而 $a/\alpha$ 不增，$g/\alpha$ 与 $\delta/\alpha=(\delta/g)(g/\alpha)$ 不减。∎

**严格性（手工推导）。** 把上面前两式相加，$\Delta_1'+\Delta_2'=\dfrac{2\delta^2}{\delta^2+4\tilde g^2}\,\Delta_1+\dfrac{2\tilde\alpha^2}{\tilde\alpha^2+4\tilde g^2}\,\tilde\Delta_2\ge m_\Delta\,(\Delta_1+\Delta_2)$，其中 $m_\Delta=\min\Bigl(\dfrac{2\delta^2}{\delta^2+4\tilde g^2},\dfrac{2\tilde\alpha^2}{\tilde\alpha^2+4\tilde g^2}\Bigr)>0$（用到 $\tilde\Delta_2\ge\Delta_2$）；在 $I_5/5$ 附近 $m_\Delta$ 接近 $2$。推论里第 $0$ 拍 $\Delta_1+\Delta_2=1/(\delta+\vartheta)>0$，所以每一拍都有 $\Delta_1+\Delta_2=\partial_\vartheta\ln(\delta_n/\alpha_n)>0$。

**向下封闭（手工推导）。** 设 $p$、$p_\vartheta$ 如推论，以 $h=1$ 归一，$n\ge0$，$0\le\vartheta\le\bar\vartheta$。(i) 第 $n$ 拍 $p_\vartheta$ 在 $\mathcal G_1$ 里，则 $p$ 也在：$q_n(p)\le q_n(p_\vartheta)\le1$，$\chi_n(p)/\alpha_n(p)\ge\chi_n(p_\vartheta)/\alpha_n(p_\vartheta)\ge0$。(ii) 第 $n$ 拍 $p_\vartheta$ 在 $\mathcal G_2$ 里，则 $p$ 也在：$b_n(p)\le b_n(p_\vartheta)\le0$，$q_n(p)\le q_n(p_\vartheta)\le1$，$g_n(p)\le g_n(p_\vartheta)$，而 $\mathcal G_2$ 的条件 $g^2\le\lvert b\rvert(1+\lvert b\rvert-q)$ 的右边对 $q$ 减、在 $q\le1$ 时对 $\lvert b\rvert$ 增。(iii) 第 $n$ 拍 $p_\vartheta$ 在 $\mathcal G$ 里而 $p$ 在两条线之一上，则 $p_\vartheta$ 也在那条线上。$p$ 在对称线上时：若 $p_\vartheta$ 在 $\mathcal G_1$ 里，则 $q_n(p_\vartheta)=1$、$\chi_n(p_\vartheta)=0$（各自夹在 $p$ 的值与 $\mathcal G_1$ 的界之间）；$p_\vartheta$ 不可能在 $\mathcal G_2$ 里，因为 $b_n(p_\vartheta)\ge b_n(p)=g_n(p)>0$。$p$ 在翻转的对称线上时：若 $p_\vartheta$ 在 $\mathcal G_2$ 里，则 $q_n(p_\vartheta)=1$（夹在 $q_n(p)=1$ 与 $1$ 之间），于是 $\mathcal G_2$ 的条件给出 $g_n(p_\vartheta)\le\lvert b_n(p_\vartheta)\rvert$，而 $\lvert b_n(p_\vartheta)\rvert\le\lvert b_n(p)\rvert=g_n(p)\le g_n(p_\vartheta)$，全取等；$p_\vartheta$ 不可能在 $\mathcal G_1$ 里，因为 $\chi_n(p_\vartheta)/\alpha_n(p_\vartheta)\le\chi_n(p)/\alpha_n(p)<0$。另外，第一份胜出就是 $q_n\to0$，而 $q_n(p)\le q_n(p_\vartheta)$，所以 $p_\vartheta$ 第一份胜出推出 $p$ 第一份胜出。

**结论（定理，手工推导）。** 设 $0<c<1$，只用带符号置换的门。则

$$
\varrho_{\mathrm{crit}}(c)=\varrho_{\mathfrak T}(c).
$$

证明。除本节的约化、内点命题（它用到引理 Q4、横向分裂、锥引理与进入定理 (i)）、边界点的分类、推论、严格性与向下封闭外，只用到：象限定理与进入定理里进入 $\mathfrak T$ 的部分（不用“第二份胜出”一句），Q0、引理 L 与正性，J.5.13 第 1 节的“在 $\mathcal G$ 里而不在两条线上的态第一份胜出”与“两条线都在一拍下不变”，命题 C2、命题 C4 的系数行列式为正、命题 C5 的推论，以及 $\varrho_1\le\varrho_{\mathfrak T}$（J.5.13 第 2 节「一拍进入」）。由约化，只需对 $\mathcal C\cup\mathcal C_-$ 与 $\mathcal R_-$ 里的 $p$ 证明 $\varrho(p)\le\varrho_{\mathfrak T}$。(a) $p\in\mathcal C\cup\mathcal C_-$。$a(p)=0$ 时由边界点的分类，权重之比小于 $4$。设 $a(p)>0$。$p$ 的轨道永不在 $\mathcal G$ 里：在 $\mathcal G$ 里而不在两条线上则第一份胜出，与第三种的 $q_n\to1$ 矛盾；它也永不在两条线上——$b<0$ 的拍上不在对称线上（线上 $b=g>0$），也不在翻转的对称线上（否则此后 $b$ 一直为负：翻转的线在一拍下不变，线上 $b'$ 与 $b$ 同号，J.5.13 第 1 节），$b\ge0$ 之后由引理 L 不在对称线上，由 $b\ge0$ 不在翻转的对称线上。取 $\bar\vartheta>0$。$p_{\bar\vartheta}$ 的 $a=a(p)>0$，$h+3b>0$（否则半正定迫使 $g=0$），$\phi(p_{\bar\vartheta})=\phi(p)+\bar\vartheta(h+3b)>0$，所以它在半正定的内部。由向下封闭，$p_{\bar\vartheta}$ 的轨道永不在 $\mathcal G$ 里，特别地永不在两条线上。由推论 $b_n(p_{\bar\vartheta})\ge b_n(p)$，而 $p$ 的轨道某一拍 $b\ge0$，所以 $p_{\bar\vartheta}$ 的轨道也有 $b\ge0$ 的拍；在首个这样的拍上 $g>0$、不在对称线上，象限定理适用。第一种要进入 $\mathrm I=\mathcal G_1$，不可能。第二种时它此后进入 $\mathfrak T$ 而不在两条线上，按定义 $\varrho(p_{\bar\vartheta})\le\varrho_{\mathfrak T}$。第三种时 $p_{\bar\vartheta}\in\mathcal C$（$b_0\ge0$）或 $\mathcal C_-$（$b_0<0$），而且在半正定的内部，由内点命题 $\varrho(p_{\bar\vartheta})\le\varrho_{\mathfrak T}$。令 $\bar\vartheta\to0$，得 $\varrho(p)\le\varrho_{\mathfrak T}$。

(b) $p\in\mathcal R_-$。在翻转的对称线上权重之比是 $4<\varrho_1\le\varrho_{\mathfrak T}$。$\tfrac12<c<1$ 时由命题 C5 的推论 $\sup_{\mathcal R_-}\varrho=4$。设 $0<c\le\tfrac12$，$p$ 不在翻转的对称线上。由命题 C4 的系数行列式为正，它永不落到那条线上；$b<0$，所以也不在对称线上；它第一份不胜出，所以永不在 $\mathcal G$ 里。取 $\bar\vartheta>0$；$b<0$ 时 $a>h>0$，$p_{\bar\vartheta}$ 在半正定的内部。由向下封闭，$p_{\bar\vartheta}$ 的轨道永不在 $\mathcal G$ 里，特别地第一份不胜出、永不在两条线上。断言 $p_{\bar\vartheta}\notin\mathcal R_-$。否则由命题 C2，$p$ 与 $p_{\bar\vartheta}$ 归一的态都收敛到 $I_5/5$。对 $0\le\vartheta\le\bar\vartheta$，由推论，$p_\vartheta$ 的归一的 $b_n$、$g_n$、$q_n$ 夹在 $p$ 与 $p_{\bar\vartheta}$ 的值之间，所以对 $\vartheta$ 一致地收敛到 $I_5/5$ 的值。于是有 $n_0$，使 $n\ge n_0$ 时对每个 $\vartheta$ 有 $m_\Delta\ge\tfrac32$，由严格性 $(\Delta_1+\Delta_2)_{n+1}\ge\tfrac32(\Delta_1+\Delta_2)_n$；第 $n_0$ 拍的 $\Delta_1+\Delta_2$ 在 $[0,\bar\vartheta]$ 上连续且为正，最小值为正。所以

$$
\ln\frac{\delta_n}{\alpha_n}(p_{\bar\vartheta})-\ln\frac{\delta_n}{\alpha_n}(p)=\int_0^{\bar\vartheta}(\Delta_1+\Delta_2)_n\,\mathrm d\vartheta\ \ge\ \bar\vartheta\Bigl(\tfrac32\Bigr)^{n-n_0}\min_{0\le\vartheta\le\bar\vartheta}(\Delta_1+\Delta_2)_{n_0}\to\infty,
$$

而两端的 $\delta_n/\alpha_n=q_n/(1+3b_n)$ 都趋于 $1$，矛盾。所以 $p_{\bar\vartheta}$ 的轨道某一拍 $b\ge0$，以下同 (a)：$\varrho(p_{\bar\vartheta})\le\varrho_{\mathfrak T}$；令 $\bar\vartheta\to0$。(c) 由约化，$\varrho_{\mathrm{crit}}=\max\bigl(\varrho_{\mathfrak T},\sup_{\mathcal C\cup\mathcal C_-}\varrho,\sup_{\mathcal R_-}\varrho\bigr)=\varrho_{\mathfrak T}$。∎ 同一等式对每个 $k\ge2$ 的 $k+1$ 槽族成立（[J.5.19](appendix-j-s05-s19-klein64-k-slot-family.md#sec-klein64-k-slot-family) 第 5 节；那里的证明另用到佩龙—弗罗贝尼乌斯定理）。

**推论（手工推导）。** 设 $0<c<1$，只用带符号置换的门。(i) 对每个 $g>0$ 的半正定的态与每个 $n$，固定 $h,b,g$ 时 $\partial q_n/\partial\delta_0\ge0$。(ii) 固定 $(h,b,g)$，$g>0$，记 $\delta_{\min}=4g^2/(h+3b)$ 为半正定允许的最小的 $\delta$。第一份胜出的 $\delta$ 构成从 $\delta_{\min}$ 起的区间（可以是空的）；某一拍进入 $\mathfrak T$ 而那时不在两条线上的 $\delta$ 构成一个向上无界的非空区间。$0\le b<h$ 时两者之间至多有一个 $\delta$：有 $\delta_{\mathrm{crit}}\in[\delta_{\min},\infty)$，使 $\delta<\delta_{\mathrm{crit}}$ 的态第一份胜出，$\delta>\delta_{\mathrm{crit}}$ 的态进入 $\mathfrak T$ 而那时不在两条线上；$\delta_{\mathrm{crit}}>\delta_{\min}$ 时，$\delta=\delta_{\mathrm{crit}}$ 的态属象限定理第三种，或在对称线上（那时 $b=g$，$\delta_{\mathrm{crit}}=h$）。“至多一个”一句另用到佩龙—弗罗贝尼乌斯定理（文献结果，未在本书形式化）。(iii) 由 $\varrho_{\mathfrak T}\le r_{\mathrm{as}}$（J.5.13 第 10 节，用到那里第 3 节陷阱定理的定性结论，它的手工证明在 J.5.19 第 4 节），$r_{\mathrm{as}}(c)\ge\varrho_{\mathrm{crit}}(c)$。

证明。(i) 就是单调性的推论。(ii) 第一份胜出的一句由向下封闭。进入 $\mathfrak T$：设 $p$ 第 $n$ 拍在 $\mathfrak T$ 里而不在两条线上，$\bar\vartheta>0$。由推论，$q_n(p_{\bar\vartheta})\ge q_n(p)\ge1$，$\chi_n(p_{\bar\vartheta})/\alpha_n(p_{\bar\vartheta})\le\chi_n(p)/\alpha_n(p)\le0$（$\mathfrak T\cap\{b\ge0\}\subseteq\mathrm{III}$；$b<0$ 时 $\mathfrak T$ 里 $\chi\le3(b-g)<0$）。若 $b_n(p_{\bar\vartheta})\ge0$，这一拍的 $p_{\bar\vartheta}$ 在 $\mathrm{III}$ 里、$g>0$，而且不在对称线上（否则上面两个不等式都取等，$p$ 这一拍也在对称线上），由进入定理 (i) 在有限拍内进入 $\mathfrak T$ 而不在两条线上。若 $b_n(p_{\bar\vartheta})<0$，则 $b_n(p)<0$，$\lvert b_n(p_{\bar\vartheta})\rvert\le\lvert b_n(p)\rvert\le g_n(p)\le g_n(p_{\bar\vartheta})$，这一拍的 $p_{\bar\vartheta}$ 在 $\mathfrak T$ 里；它若在翻转的对称线上，上面各式全取等，$p$ 这一拍也在那条线上。所以这样的 $\delta$ 构成向上的区间。它不空：一拍之后的 $h'$、$b'$ 与 $\delta$ 无关，而 $g'$ 与 $\delta'$ 随 $\delta$ 无界增长，所以 $\delta$ 足够大时一拍之后就在 $\mathfrak T$ 里而不在两条线上。

以下设 $0\le b<h$。这时第一份胜出就是象限定理第一种，进入 $\mathfrak T$ 而不在两条线上就是第二种（第二种进入 $\mathfrak T$，第三种 $q_n\to1$；$b\ge0$ 一直保持，$\mathfrak T\cap\{b\ge0\}\subseteq\mathrm{III}$）。先证：若 $p$ 属第三种，则对每个 $\bar\vartheta>0$，$p_{\bar\vartheta}$ 属第二种。(1) 对 $0<\vartheta\le\bar\vartheta$，$p_\vartheta$ 不属第一种（向下封闭），不在对称线上（否则 $p$ 的 $b=g$、$\delta<h$，$d=\chi>0$，属第一种）。设 $p_{\bar\vartheta}$ 属第三种，要推出矛盾。(2) 这时每个 $p_\vartheta$ 都属第三种：若 $p_\vartheta$ 属第二种，则某一拍之后 $q_n(p_\vartheta)\ge1$、$\chi_n(p_\vartheta)\le0$，由推论 $p_{\bar\vartheta}$ 这一拍也在 $\mathrm{III}$ 里，而第三种的轨道永远在 $\mathrm{II}$ 或 $\mathrm{IV}$ 里。(3) 由引理 Q4，$p_\vartheta$ 归一的态收敛到对称线上的不动点，记它的 $x$ 为 $x^*(\vartheta)$；$b_n$ 对 $\vartheta$ 不减，所以 $x^*(\vartheta)$ 不减。$[0,1]$ 里 $\Upsilon$ 的不动点至多三个（$0$ 与不动点关系的至多两个根），所以有非退化的区间 $[\vartheta_1,\vartheta_2]$，其上 $x^*$ 是常数；记这个不动点为 $z^*$。归一的 $b_n$、$g_n$、$q_n$ 对 $\vartheta$ 不减，夹在两端的值之间，而两端收敛到 $z^*$ 处的同一组值，所以在 $[\vartheta_1,\vartheta_2]$ 上轨道一致地收敛到 $z^*$。

(4) 设 $x^*>0$。引理里 $\Delta'$ 的三式对任何路径都成立，所以它们的系数矩阵 $\mathcal N(z)$（把 $\tilde\Delta_2$ 展开之后）就是归一的一拍在坐标 $\bigl(\ln\tfrac\delta g,\ln\tfrac g\alpha,\ln\tfrac\alpha a\bigr)$ 里的雅可比矩阵；这组坐标在 $a,g>0$ 处是归一的态的光滑坐标（由它依次解出 $a/\alpha$、$g/\alpha$、$\delta/\alpha$），在 $z^*$ 处可用（那里 $a=1-x^*>0$，$g=x^*>0$）。所以 $\mathcal N(z^*)$ 与 $D\hat F(z^*)$ 相似，本征值是 $\Upsilon'(x^*)$、$\varkappa_{\mathrm s}$、$\varkappa_{\mathrm u}$，谱半径是 $\varkappa_{\mathrm u}$（横向分裂一段末的三条）。$a>0$、$g>0$、$c<1$ 时 $\mathcal N(z)$ 除第三行第一列为零外的元素都为正，所以它不可约。由佩龙—弗罗贝尼乌斯定理（文献结果，未在本书形式化），$\mathcal N(z^*)$ 有分量都为正的左本征向量 $\mathbf l=(l_1,l_2,l_3)$，$\mathbf l\,\mathcal N(z^*)=\varkappa_{\mathrm u}\mathbf l$；由连续性，$z^*$ 的一个邻域里逐分量 $\mathbf l\,\mathcal N(z)\ge\tfrac12(1+\varkappa_{\mathrm u})\,\mathbf l$。取 $n_0$ 使 $n\ge n_0$ 时 $[\vartheta_1,\vartheta_2]$ 上的轨道都在这个邻域里，则 $\mathbf l\cdot\Delta_{n+1}\ge\tfrac12(1+\varkappa_{\mathrm u})\,\mathbf l\cdot\Delta_n$，而 $\mathbf l\cdot\Delta_{n_0}\ge\min(l_1,l_2)(\Delta_1+\Delta_2)_{n_0}$ 在 $[\vartheta_1,\vartheta_2]$ 上有正的下界（严格性）。所以 $\int_{\vartheta_1}^{\vartheta_2}\mathbf l\cdot\Delta_n\,\mathrm d\vartheta\to\infty$；而这个积分是 $\mathbf l$ 与两端三个对数比之差的内积，两端都收敛到 $z^*$，那里三个比有限且为正，所以它趋于零，矛盾。$x^*=0$（角点）时改用 $\Delta_1+\Delta_2$：角点附近 $m_\Delta\ge\tfrac32$，与 (b) 同样矛盾。所以 $p_{\bar\vartheta}$ 属第二种。

(5) 由此，两种都不是的 $\delta$ 至多一个。两种都不是的态属第三种或在对称线上。若 $\delta_1<\delta_2$ 都是这样的值：$\delta_1$ 属第三种时，由上 $\delta_2$ 属第二种；$\delta_1$ 在对称线上时 $b=g$、$\delta_1=h$，$\delta_2$ 的态有 $d=\chi=h-\delta_2<0$，在 $\operatorname{int}\mathrm{III}$ 里，也属第二种；都矛盾。取 $\delta_{\mathrm{crit}}$ 为第一份胜出的 $\delta$ 的上确界（没有这样的 $\delta$ 时取 $\delta_{\min}$），它有限，因为进入 $\mathfrak T$ 的区间不空。$\delta>\delta_{\mathrm{crit}}$ 的态若不属第二种，则 $(\delta_{\mathrm{crit}},\delta]$ 里的点都两种都不是（第二种向上封闭），与唯一性矛盾。由引理 R，第一种与第二种的初态某一拍进入 $\operatorname{int}\mathrm I$ 或 $\operatorname{int}\mathrm{III}$；这是开条件，而进入 $\operatorname{int}\mathrm I$ 的态属第一种、进入 $\operatorname{int}\mathrm{III}$ 的属第二种，所以两者在 $\delta$ 上都是相对开的；$\delta_{\mathrm{crit}}>\delta_{\min}$ 时，$\delta_{\mathrm{crit}}$ 的态两种都不是。∎

下面四段给出 $\mathcal R_-$ 上的严格的界，结论定理不用它们。它们另外说明 $\sup_{\mathcal R_-}\varrho$ 严格小于 $\varrho_1(c)$ 或 $\underline\varrho(c)$，从而严格小于 $\varrho_{\mathrm{crit}}(c)$：$b$ 一直为负的初态不逼近临界比。其中 $0<c\le\tfrac3{10}$ 与 $\tfrac12<c<1$ 是手工推导，$\tfrac3{10}\le c\le\tfrac12$ 依赖计算机辅助的证明。

**$\tfrac12<c<1$ 时 $\mathcal R_-$ 上的界（手工推导）。** 由命题 C5 的推论，$\sup_{\mathcal R_-}\varrho=4$，在翻转的对称线上取到；而 $\varrho_1(c)>4$，且权重之比为 $\varrho_1(c)$ 的态一拍进入 $\mathfrak T$ 而不在两条线上，所以 $\varrho_1(c)\le\varrho_{\mathfrak T}(c)$（J.5.13 第 2 节「一拍进入」，对每个 $0<c<1$ 成立，不用陷阱定理）。于是 $\sup_{\mathcal R_-}\varrho<\varrho_1(c)\le\varrho_{\mathfrak T}(c)$。下面的「准备」与两条命题处理 $0<c\le\tfrac12$。

**$\mathcal R_-$ 上的界：准备（手工推导）。** 以 $h=1$ 归一，沿用命题 C2 证明里的 $\epsilon_n=\ln q_{n+1}-2\ln q_n=\ln\bigl(1+4c^2g_n^2/q_n^2\bigr)-\ln h'_n$（这个恒等式对每个态成立）。设 $p\in\mathcal R_-$。由命题 C1，$q_n<1+\lvert b_n\rvert\le\tfrac43$；由 J.5.13 第 1 节「$\mathcal G$ 有多大」第 2 条，权重之比不小于 $19$ 的态在 $\mathcal G$ 里，在 $\mathcal G$ 里而不在两条线上的态第一份胜出，线上的权重之比是 $4$，所以 $q_n>\tfrac4{19}$。于是 $\epsilon_n$ 有界，$\ln q_n=-\sum_{j\ge n}2^{n-j-1}\epsilon_j$。记 $\Gamma=\sup_n(-\ln q_n)\le\ln\tfrac{19}4$，则 $\varrho(p)=4/q_0\le4\mathrm e^\Gamma$。还有三条：(i) $\epsilon_n\le c^2g_n^2(4/q_n^2-1)$，因为 $h'_n\ge1+c^2g_n^2$，$q_n<\tfrac43$ 时 $4c^2g_n^2/q_n^2\ge c^2g_n^2$，而 $\ln$ 在 $[1,\infty)$ 上两点的值之差不超过两点之差；(ii) $g_{n+1}\le\sigma g_n$，其中 $c\le\tfrac13$ 时 $\sigma=\tfrac13c(7-3c)$，$c\ge\tfrac13$ 时 $\sigma=2c$，由归一的 $g'=cg(1-3c\lvert b\rvert+q)/h'$、$h'\ge1$、$q<1+\lvert b\rvert$ 与 $\lvert b\rvert\le\tfrac13$；(iii) $g_n^2\le X_n=\min\bigl(\tfrac14(1-3\lvert b_n\rvert)q_n,\ 2\lvert b_n\rvert(1-c\lvert b_n\rvert)/c\bigr)$，前者是半正定，后者是 $b_{n+1}<0$（命题 C1 的证明）。由此得 $\Gamma$ 的两个不等式。第一个：取 $q_n$ 趋于 $\mathrm e^{-\Gamma}$ 的拍，用 $g_{n+i}^2\le\sigma^{2i}g_n^2$、$g_n^2\le\tfrac14q_n$ 与 $4/q_{n+i}^2\le4\mathrm e^{2\Gamma}$ 求和，得 $\sigma^2<2$ 时

$$
\Gamma\le\Omega_A(\Gamma)=\frac{c^2\,(4\mathrm e^\Gamma-\mathrm e^{-\Gamma})}{4(2-\sigma^2)} .
$$

第二个：$\Gamma\le\sup_n\epsilon_n$，而 $\epsilon_n=\ln\Omega(q_n,\lvert b_n\rvert,g_n^2)$，$\Omega(q,\lvert b\rvert,X)=\dfrac{q^2+4c^2X}{q^2(1+3c^2b^2+c^2X)}$。$\Omega$ 对 $X$ 递增（偏导数与 $c^2\bigl(4(1+3c^2b^2)-q^2\bigr)>0$ 同号），把 $X$ 换成 (iii) 的上界之后在两段上都对 $q$ 递减，所以可以把 $q_n$ 换成 $\mathrm e^{-\Gamma}\le q_n$：$\Gamma\le\Omega_B(\Gamma)$，其中 $\Omega_B(\Gamma)$ 是 $\ln\Omega$ 在 $q=\mathrm e^{-\Gamma}$、$X$ 取 (iii) 的上界时对 $0<\lvert b\rvert\le\tfrac13$ 的上确界。所以对一个目标 $\varrho_\circ$，只要每个 $\Gamma\in[\ln\tfrac{\varrho_\circ}4,\ln\tfrac{19}4]$ 都有 $\min(\Omega_A,\Omega_B)(\Gamma)<\Gamma$，就有 $\Gamma<\ln\tfrac{\varrho_\circ}4$，$\varrho(p)<\varrho_\circ$。这些界对整个 $\mathcal R_-$ 成立。由命题 C4 与 C5，$\mathcal R_-$ 里权重之比大于 $4$ 的初态都属每一拍 $e<0<d$ 的后一类，它们收敛到 $I_5/5$，只在 $0<c\le\tfrac12$ 时出现；其余的权重之比不超过 $4$，不影响上确界（$\varrho_{\mathfrak T}>4$）。

**$0<c\le\tfrac3{10}$（命题，手工推导）。** $\sup_{\mathcal R_-}\varrho<\varrho_1(c)$。

证明。这里 $\sigma^2\le\tfrac{49}9c^2<2$。$\varrho_1$ 满足 $\varrho_1^2=3c^2\varrho_1+16+\tfrac{27}4c^2$（J.5.13 第 2 节），左减右在 $4+\tfrac{75}{32}c^2$ 处是 $-\tfrac{1575}{1024}c^4<0$，所以 $\varrho_1\ge4+\tfrac{75}{32}c^2$。记 $L^*=\ln(\varrho_1/4)$，则 $L^*\ge\ln\bigl(1+\tfrac{75}{128}c^2\bigr)\ge\tfrac{75}{128}c^2-\tfrac{5625}{32768}c^4$；又 $4\mathrm e^{L^*}-\mathrm e^{-L^*}=\varrho_1-4/\varrho_1=3c^2+(12+\tfrac{27}4c^2)/\varrho_1\le3+\tfrac{75}{16}c^2$，所以 $\Omega_A(L^*)\le c^2\bigl(3+\tfrac{75}{16}c^2\bigr)/\bigl(4(2-\tfrac{49}9c^2)\bigr)$。于是只需

$$
\frac{3+\tfrac{75}{16}c^2}{4\bigl(2-\tfrac{49}9c^2\bigr)}+\frac{5625}{32768}c^2<\frac{75}{128} .
$$

左边对 $c$ 递增，在 $c=\tfrac3{10}$ 处是 $0.58198\ldots<0.5859375$（$c=0.305$ 时是 $0.59112\ldots$，不成立）。所以 $\Omega_A(L^*)<L^*$。又 $\Omega_A$ 对 $c$ 递增，$\Omega_A(\ln\tfrac{19}4)\le0.28<\ln\tfrac{19}4$；$\Gamma>-\ln2$ 时 $\Omega_A$ 是凸的，所以 $\Omega_A-\mathrm{id}$ 在 $[L^*,\ln\tfrac{19}4]$ 上为负，由连续性有与 $p$ 无关的 $L_1<L^*$，使它在 $[L_1,\ln\tfrac{19}4]$ 上也为负。由 $\Gamma\le\Omega_A(\Gamma)$ 与 $\Gamma\le\ln\tfrac{19}4$，$\Gamma<L_1$，$\varrho(p)<4\mathrm e^{L_1}<\varrho_1$。∎

**$\tfrac3{10}\le c\le\tfrac{57}{100}$（命题，计算机辅助的证明）。** $\tfrac3{10}\le c\le\tfrac{57}{100}$ 时 $\sup_{\mathcal R_-}\varrho<\underline\varrho(c)$；其中 $c>\tfrac12$ 的部分已由命题 C5 给出更强的界（上面 $\tfrac12<c<1$ 一段）。要证的是上面的 $\min(\Omega_A,\Omega_B)(\Gamma)<\Gamma$；以 $\underline q=\mathrm e^{-\Gamma}$ 写，$\Omega_B(\Gamma)<\Gamma$ 就是对每个 $0<\lvert b\rvert\le\tfrac13$ 都有 $\underline q(1-\underline q)+3c^2b^2\underline q-c^2X(4-\underline q)>0$。两套各自独立写成的精确有理数程序分别证出。第一套把 $[\tfrac3{10},\tfrac{57}{100}]$ 分成 $270$ 段，每段的目标取左端点的 $\underline\varrho$，$\Omega$ 的上界在分子里取 $c$ 的右端点、在分母里取左端点，$-\ln \underline q$ 用下界 $2(1-\underline q)/(1+\underline q)$，对 $\underline q$ 二分到深度 $14$、对 $\lvert b\rvert$ 二分到深度 $22$，每格由 $\Omega_A$ 或 $\Omega_B$ 关住，没有失败的段。第二套直接证明上面的多项式不等式，在 $(c,\underline q,\lvert b\rvert)$ 的盒子上联合自适应二分（盒子上的下界由 $\underline q(1-\underline q)$ 的凹性与各项的单调性给出），关不住的盒子改用 $\Omega_A$，$-\ln\underline q$ 用下界 $(1-\underline q)+\tfrac12(1-\underline q)^2+\tfrac13(1-\underline q)^3$；分 $135$ 段与 $270$ 段都没有失败的段（$2787$ 与 $4884$ 个盒子，其中 $77$ 与 $148$ 个由 $\Omega_A$ 关住，都在 $c$ 靠近 $\tfrac3{10}$ 处，那里单用 $\Omega_B$ 不够）。目标取左端点是合法的：$\underline\varrho'(c)/c=\tfrac{75}{16}+\tfrac{39975}{2048}c^2+\tfrac{1125}{64}c^3-60c^4$，在这一段上 $\tfrac{75}{16}+19.5c^2\ge6.44>60c^4$，所以 $\underline\varrho$ 递增。改坏的目标被两套都拒绝：$c=0.57$ 取 $5.135$；作为比较，$\underline\varrho(0.57)=5.1451\ldots$。这不是形式验证，程序不在书库里；依赖是程序实现了所述的检查，以及 $\underline\varrho(c)\le\varrho_{\mathfrak T}(c)$（J.5.13 第 2 节「两拍进入」）这一条计算机辅助的证明，它只用到进入 $\mathfrak T$ 而不在两条线上，不用陷阱定理。

## 数值（`NUM`）

- 第 1、2、4、5 节的一拍不等式：三组偏向边界的精确有理数抽样（$d=0$、$\chi=0$、相干取满、$b=0$、$b=1$、$b\to-\tfrac13$、对称线旁、恰在 $\chi'=0$ 的曲面上；$c$ 取到 $10^{-6}$ 与 $1-10^{-6}$、$\tfrac12\pm10^{-6}$、$\tfrac49$），各约 $2\times10^5$ 个态，Q0 至 Q3、引理 L、引理 R、B1 至 B5、(E5) 与命题 C1、C2 里的不等式、Q4 证明里的两条界都没有违反；另取 $8\times10^4$ 个态重做一遍，也没有违反。改坏的版本都被发现：去掉 Q2 的 $b\ge0$，每组约 $1.4\times10^4$ 次违反；B2 改成 $\omega'\le\tfrac12c\omega$，约 $6000$ 次；B3 的推论改成 $g<(1+c)\omega h$，约 $2700$ 次。这是精确运算，但仍是抽样。
- 第 4 节的拍数上界：$3000$ 个 $\mathrm{III}$ 里不在 $\mathfrak T$ 里的态（$c$ 取到 $10^{-6}$ 与 $1-10^{-6}$，$g/b$ 取到 $10^{-12}$，$\omega_0$ 取到 $\tfrac13$），八十位有效数字的迭代，上界都不小于实际拍数，最小余量 $0$；去掉 $k_3$ 外面的 $\max(0,\cdot)$，$481$ 个违反，全在 $2(1+c)\omega_0<g_0$ 的一侧。实际拍数最大是 $33$。
- 第 6 节的倍率：两个族、三个标架、各段与接缝（$c=\tfrac13,\ \tfrac23$ 及其两侧 $10^{-6}$）共约 $6000$ 次精确的一拍，比值除以倍率都不小于 $1$，各片也都没有被离开；另一组约 $7.2\times10^4$ 个态、$1.08\times10^5$ 次一拍的精确抽样也没有违反；两组合起来，比值除以倍率在 $\Phi_{\mathrm{lo}}$、$\Phi_{\mathrm{hi}}$ 两段于 $\psi$ 旁趋于 $1$（紧），$\Phi_{\mathrm{mid}}$ 一段最小是 $1.014$（$c=\tfrac23$），$\mathcal G_2$ 一片最小是 $1.001$。
- 第 2、8 节：线上不动点处的横向分裂已在第 8 节手工推导，这里另作核对。在 $c=10^{-6},\ 0.1,\ 0.3,\ \tfrac49,\ \tfrac49+10^{-7},\ 0.4444445,\ 0.46,\ \tfrac12-10^{-7},\ \tfrac12,\ \tfrac12+10^{-7},\ 0.6,\ 0.9,\ 1-10^{-6}$ 上用代数数精确核对：每个 $x_\pm$ 处 $0<\varkappa_{\mathrm s}<\Upsilon'<\varkappa_{\mathrm u}$、$\varkappa_{\mathrm u}>1$（角点处 $\varkappa_{\mathrm s}=\Upsilon'=2c<\varkappa_{\mathrm u}=2$），$\mathbf r_{\mathrm u}$ 在开正象限，$\mathbf r_{\mathrm s}$ 的两个分量异号；$x_+$ 处 $(b,g,\delta)$ 的三个乘子是两个小于 $1$、一个大于 $1$（例如 $c=0.9$ 时是 $0.046,\ 0.047,\ 1.045$）。$\tfrac49\le c<\tfrac12$ 时第三种的极限：J.5.13 第 9 节的临界轨道在 $c=0.45,\ 0.47,\ 0.49$ 上收敛到 $x_+$；从别的初态出发，$c=0.46$ 时也有收敛到 $I_5/5$ 的第三种轨道（约五百拍后 $\lvert d\rvert+\lvert\chi\rvert<10^{-18}$）。
- 第 8 节内点命题的推动检验：在 $c=0.3,\ 0.46,\ 0.5,\ 0.6,\ 0.9$ 上二分得到半正定内部的 $\mathcal C\cup\mathcal C_-$ 的点，沿十个方向（$\pm e_\delta$、$\pm e_g$、$\pm e_b$ 与四个随机方向）推动 $10^{-20},\ 10^{-40},\ 10^{-60}$，进入 $\mathrm{III}$ 还是 $\mathrm I$ 全部与推动方向在分界面法向上的分量的符号一致；另取五个初态（其中三个 $b_0<0$）沿 $\pm e_\delta$ 推动，结果相同：$+e_\delta$ 进入 $\mathrm{III}$，$-e_\delta$ 进入 $\mathrm I$。这里的分界面指数值上 $\mathcal C\cup\mathcal C_-$ 在这些点旁构成的一张曲面，即二分得到的进入 $\mathrm I$ 与进入 $\mathrm{III}$ 的分界；它的法向取为：轨道靠近极限时雅可比矩阵最大本征值的左本征向量，沿各拍的雅可比矩阵拉回到初态，朝 $\mathrm{III}$ 的一侧。
- 第 8 节相干取满的面上的分界点：在 $c=0.3,\ 0.46,\ 0.5,\ 0.6,\ 0.75,\ 0.9$ 上，沿相干取满的面（$b_0$ 从 $-0.3$ 到 $0.97$）对 $\delta$ 二分出 $86$ 个分界点，其中 $7$ 个在算到的拍数内 $b$ 一直为负（$c=0.6,\ 0.75$ 上的两个是 $b_0=-0.3$，权重之比 $3.7757\ldots$、$3.6127\ldots$，小于 $4$，$b$ 趋于 $b_-$，与命题 C5 相符），其余属 $\mathcal C\cup\mathcal C_-$。分界面（同上一条）的法向与 $\nabla\phi$ 夹角的余弦在 $-0.76$ 与 $0.42$ 之间；朝 $\mathrm{III}$ 一侧的单位法向的 $\delta$ 分量在 $0.144$ 与 $0.995$ 之间，都为正，与结论定理的推论 (ii) 相符：沿 $+e_\delta$ 推动分界点，它进入 $\mathfrak T$。
- 第 8 节的单调性 $\partial q_n/\partial\delta_0\ge0$（$n\le300$）另作数值核对：对抗的爬山搜索（$4$ 个种子、各 $150$ 次重启、$600$ 步）没有找到负值；把方向换成 $\pm e_b$ 或 $e_g$，同样的搜索立刻找到负值。

## 尚未证明的部分

- $\tfrac49<c<\tfrac12$ 时，永远停在 $\mathrm{IV}$ 而某一拍 $g_n\ge x_-$ 的第三种轨道是否都收敛到 $x_+$（J.5.19 第 5 节「极限的判别」取 $k=4$ 给出完整的判别；这是那里 $x_+$ 一格能否简化的问题）。数值上，J.5.13 第 9 节的临界轨道在 $c=0.45,\ 0.47,\ 0.49$ 上收敛到 $x_+$，$c=0.46$ 时从别的初态出发也有收敛到 $I_5/5$ 的第三种轨道（`NUM`，第 9 节）。
- 一般的态的门槛：J.5.17 第 9 节的猜想与问题仍然成立；第 7 节说明 $\mathcal K$ 在族外不前向不变，所以那里需要的不是 $\mathcal K$ 本身，而是一个在去相干下也保持、并且推出第一份胜出的条件。第 6 节的倍率在 $c=\tfrac12,\ \tfrac23$ 上离线上不动点 $x_+$ 的佩龙根约差 $5.1$ 与 $3.2$ 倍（`NUM`），对这个势函数能否改进没有证明。
