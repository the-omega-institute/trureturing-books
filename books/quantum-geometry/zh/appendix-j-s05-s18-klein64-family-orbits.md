# J.5.18 五槽族里轨道的去向：象限定理与拍数上界 {#sec-klein64-family-orbits}

[J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant) 第 1 节在五槽族里给出两个前向不变的区域：进入 $\mathcal G$ 而不在两条线上的态第一份胜出，进入陷阱区域 $\mathfrak T$ 而不在两条线上的态第二份胜出；落到两条线上的轨道两份都不胜出。剩下的问题有两个：有没有永不进入 $\mathcal G\cup\mathfrak T$ 的轨道（那里四分的第 4 种）；第一份胜出时要等多少拍。本页回答如下，全部只用带符号置换的门（扩展的族一条与第 7 节 (e) 的数值除外）。以 $(d,\chi)$ 的符号把族分成四个象限（第 1 节）。对 $0<c<1$ 与 $b\ge0$、$g>0$、不在对称线上的态，轨道恰属三种之一：进入第一象限，第一份胜出；进入第三象限，在有限拍内进入 $\mathfrak T$ 而不在两条线上，第二份胜出；永远停在第二象限或永远停在第四象限，归一的态收敛到对称线上 $\Upsilon$ 的不动点而永不落到线上，权重之比趋于 $4$，两份都不胜出（第 2 节的象限定理）。第三种对每个 $0<c<1$ 都不是空的，两个中间象限各有这样的轨道（第 3 节），所以四分的第 4 种不空；数值上，J.5.13 第 9 节的临界轨道就属于这一类。进入 $\mathfrak T$ 的拍数有依赖初态的显式上界，却没有与初态无关的上界（第 4 节）。$b<0$ 一直保持而 $g>0$ 的轨道第二份不胜出（第 5 节）。在 $\mathcal G$ 里（扩展的族里是 J.5.17 的 $\check{\mathcal G}$），三段势函数每拍至少乘以一个大于 $1$ 的倍率，所以判据 $u<u_*$ 在显式的拍数内成立；初态的 $U$（扩展的族里是 $U_\infty$）比 $\tfrac15$ 小 $\theta$ 时，拍数是 $O\bigl((\ln\tfrac1\theta+\ln\tfrac1{1-c})/(1-c)\bigr)$（第 6 节）。最后说明 $d\ge0$ 与 $\chi\ge0$ 这两条对一般的态意味着什么，以及为什么它们在族外不前向不变（第 7 节）。

证据。第 1 节、第 2 节（象限定理第二种的“第二份胜出”除外）、第 3 节的存在定理、第 4 节的进入定理与拍数上界、第 5 节的命题 C1、C2 与 C3（C3 另用到稳定流形定理，那是文献结果）、第 6 节的 $0<c\le\tfrac13$ 一段与 $\mathcal G_2$ 一片以及各段共用的归约（引理 H1 至 H6、阈值与初值），第 7 节的 (a)、(b)、(c) 与谱条件一条，是手工推导；恒等式 (E1) 至 (E6)、第 3 节见证态对每个 $c$ 的化简、第 7 节 (c) 的式子另用符号计算核对。象限定理与进入定理里“第二份胜出”一句依赖 J.5.13 第 3 节陷阱定理的计算机辅助的证明。第 6 节 $\tfrac13\le c<1$ 在 $\mathcal G_1$ 里的倍率不等式，与第 7 节 (d) 的两个例子，是计算机辅助的证明（精确有理数的多项式系数证书或 Bernstein 系数，以及精确的符号运算；不是形式验证，程序不在书库里，依赖分别写在那里）。第 3 节的二分轨道、第 4 节无一致上界的数例、第 5 节末尾的抽样与二分的例子、第 6 节表中的实际拍数与最优性的比值、第 7 节 (e) 与第 8 节全部，只是数值（`NUM`）。第 9 节是没有证明的部分。用到的前文结论是：J.5 结论 8 第 3 条的第一个充分条件；J.5.13 第 1 节的五槽族、它的一拍、两条线与 $\Upsilon$、$\mathcal G_1$ 与 $\mathcal G_2$ 的前向不变（含 (ii) 的第一到第七步）、「$\mathcal G$ 有多大」与四分，第 3 节的陷阱定理，第 8 节「最大本征向量的份额」；J.5.17 的族内一拍、引理 3 与门槛定理。全部结论都由 J.5 保留门标签的接法（`MODEL`）出发。

**记号。** 沿用 J.5，含义不变：$c=1-\eta$，门与带符号置换的门，随动坐标与三个顶点标架，结论 8 的 $A,D,B$ 与“胜出”。沿用 J.5.13，含义不变：第 1 节的五槽族 $a,b,g,\delta$、$J_4$、$\mathbf 1$、$h=a+b$、$q=\delta/h$、$d=h-\delta$、$\chi=d+3(b-g)$、块 $W$ 与 $\lambda_W\ge\lambda_W^-$、$\upsilon$、对称线与翻转的对称线、$x=b/h$ 与 $\Upsilon$、$x_\pm$、$\mathcal G_1,\mathcal G_2,\mathcal G$、陷阱区域 $\mathfrak T$、$I_5/5$（平的五槽态，也称角点）；第 3 节的 $\mathfrak s=\delta-h$；第 8 节的 $\Lambda=\lambda_{\max}(\rho)$、最大本征向量 $v$、两份的投影 $\Pi_1,\Pi_2$ 与 $\gamma_2$、$U=\operatorname{Tr}D/\Lambda$；$u=\operatorname{Tr}D/\lambda_{\max}(A)$ 与 $u_*=\tfrac1{16}(1-c)(1+7c)$；族的临界比 $\varrho_{\mathrm{crit}}(c)$ 与第 10 节的 $\varrho_{\mathfrak T}(c)$；五格等幅的向量 $\psi=(\mathbf 1,\ e_1)$。沿用 J.5.17，含义不变：$\varepsilon=1-c$，$\alpha=a+4b=h+3b$，$\delta_\perp$，$\delta_{\max}$，$q_{\max}$，$U_\infty=\lambda_{\max}(D)/\Lambda$，$\check{\mathcal G}_1,\check{\mathcal G}_2,\check{\mathcal G}$，比较态 $p^\sharp$，族内的一拍 $F_f$ 与去相干之后的 $\tilde b,\tilde g,\tilde\delta$；本页的 $F$ 指轴标架的一拍 $F_1$，即 J.5.13 第 1 节第 2 条的一拍。撇号表示一拍之后（未归一）的值，下标 $n$ 表示第 $n$ 拍。本页另引入的记号只在本页有效，与 J.5、J.5.13、J.5.17 的同名字母无关：四个象限 $\mathrm I,\mathrm{II},\mathrm{III},\mathrm{IV}$ 与内部 $\operatorname{int}\mathrm I,\operatorname{int}\mathrm{III}$，$\xi=\chi/g$，$\omega=(b-g)/\mathfrak s$（与 J.5.13 第 8 节的 $\omega_c$ 无关），进入 $\mathfrak T$ 的拍数 $n_{\mathfrak T}$ 与 $k_1,k_2,k_3$，集合 $\mathcal B_{\mathrm I},\mathcal B_{\mathrm{III}},\mathcal C,\mathcal S_{\mathrm{II}},\mathcal S_{\mathrm{IV}},\mathcal R_-$，命题 C2 的证明里的 $\epsilon_n$，命题 C3 里的 $b_-,q^*,\mu_b,\mu_g$，第 6 节的势函数 $\Phi_{\mathrm{lo}},\Phi_{\mathrm{mid}},\Phi_{\mathrm{hi}}$、常数 $\kappa_{\mathrm{mid}}$、倍率 $m_{\mathrm{lo}},m_{\mathrm{mid}},m_{\mathrm{hi}},m_{\mathcal G_2},m^\dagger$、阈值 $K_{\mathcal G},\check K_{\mathcal G}$、$\theta$（与 J.5.13 第 4、5 节的 $\theta$ 无关）、初值的权 $w_\Phi$、拍数 $n_{\mathcal G},\check n_{\mathcal G}$、一拍 $F_\star$ 与引理 H2 里的 $S$，第 7 节的 $\mathcal K,\mathcal K_{\mathrm{ext}}$、$J=\operatorname{diag}(I_4,-4I_4)$（与全一矩阵 $J_4$ 不同）、单位向量的 $\gamma_2(v)$、(a) 的证明里的 $t_A,t_D,t_B$、(d) 的向量 $y_1,y_2$ 与一拍之后的态 $\rho_1$，第 9 节的权重之比 $\varrho=4h/\delta$。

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

**象限定理（手工推导；第二种的“第二份胜出”依赖 J.5.13 第 3 节陷阱定理的计算机辅助的证明）。** 设 $0<c<1$，五槽族的态 $b\ge0$、$g>0$、不在对称线上，只用带符号置换的门。轨道恰属下面三种之一。

1. 某一拍进入 $\mathrm I$，那时不在对称线上；此后 $q_n\to0$，第一份胜出。
2. 某一拍进入 $\mathrm{III}$，那时不在两条线上；此后在有限拍内进入 $\mathfrak T$，那时也不在两条线上，第二份胜出（第 4 节的进入定理）。
3. 永远停在 $\mathrm{II}$，或永远停在 $\mathrm{IV}$。这时归一的态收敛到对称线上的一点 $(1,x^*,x^*,1)$，$\Upsilon(x^*)=x^*$，而轨道永不落到线上；$q_n\to1$，权重之比趋于 $4$，两份都不胜出。极限是哪个不动点：$\tfrac12<c<1$ 时 $x^*=x_+$；$0<c<\tfrac49$ 时 $x^*=0$，即 $I_5/5$；$\tfrac49\le c\le\tfrac12$ 时只有数值（第 8 节）。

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

**进入定理（手工推导；“第二份胜出”依赖陷阱定理的计算机辅助的证明）。** 设 $0<c<1$，五槽族的态 $b\ge0$，在 $\mathrm{III}$ 里而不在对称线上，只用带符号置换的门。(i) $g>0$ 时，轨道在有限拍内进入 $\mathfrak T$，那时不在两条线上，此后第二份胜出。(ii) $g=0$ 时，除非 $b=0$（那时已在 $\mathfrak T$ 里），轨道永不进入 $\mathfrak T$；但 $q_n\to\infty$，第二份仍然胜出。

证明 (i)。设轨道永远在 $\mathrm{III}$ 里而不在 $\mathfrak T$ 里，以 $h_n=1$ 归一。由 B2，$\omega_n\le c^n\omega_0\to0$；由 B3，$g_n<2(1+c)\omega_n\to0$。由 B5，$n$ 足够大以后每拍 $q_{n+1}-1\ge\tfrac32(q_n-1)$：$q-1\le6$ 时 $b\le g+6\omega\to0$，倍数趋于 $2$；$q-1\ge6$ 时由 $b\le1$，分母不超过 $4.002$、分子不小于 $q-1+0.96$，倍数不小于 $1.739$。于是 $q_n\to\infty$，由 B4 $g_{n+1}/g_n\ge c(1+q_n)/5\to\infty$，与 $g_n\to0$ 矛盾。进入 $\mathfrak T$ 的那一拍：由引理 L 不在对称线上，由 Q0 $b\ge0$，也不在翻转的线上；由 J.5.13 第 3 节的陷阱定理，第二份胜出。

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

其中 $0<\mu_b<1$、$0<\mu_g<1$。所以这一点有一张二维的局部稳定曲面，$g$ 的方向是它在这一点的两个切方向之一，曲面上有 $g>0$ 的态。这些态 $g_n>0$、$b_n<0$ 对每个 $n$ 成立，$q_n\to q^*$：两份都不胜出，权重之比趋于 $4/q^*<4$。所以“$b$ 一直为负的轨道第一份胜出”对每个 $\tfrac12<c<1$ 都不成立。

证明。第一类见 J.5.13 第 1 节：翻转的线在一拍下不变，线上 $b'=cb(2h+3cb)$ 与 $b$ 同号。第二类：$g=0$ 时 $g'=0$，$h'=h^2+3c^2b^2$，$b'=2cb(h+cb)$，$\delta'=\delta^2$。以 $h=1$ 归一，$b\ne0$ 的不动点满足 $1+3c^2b^2=2c(1+cb)$，即 $3c^2b^2-2c^2b+(1-2c)=0$；$c>\tfrac12$ 时常数项为负，恰有一个负根 $b_-$，而 $b_->-\tfrac13$ 等价于 $3(1-c)^2>0$。$q'=q^2/(1+3c^2b^2)$ 的非零不动点是 $q^*=1+3c^2b_-^2$。在 $g=0$ 处，归一之后的 $b'$ 与 $q'$ 对 $g$ 的偏导数为零（它们只含 $g^2$），归一之后的 $g'$ 对 $b$、$q$ 的偏导数为零（它含因子 $g$），归一之后的 $b'$ 不含 $\delta$；所以雅可比矩阵在 $(b,g,q)$ 坐标里是下三角的，对角元就是三个乘子：$\mu_b$ 是 $2cb(1+cb)/(1+3c^2b^2)$ 在 $b_-$ 处的导数，$\mu_g=c(1+3cb_-+q^*)/q^*$，第三个是 $2q^*/(1+3c^2b_-^2)=2$。用不动点方程化简：$\mu_g<1$ 等价于 $cb_-(1+2c)<1-2c$，即 $2c^2+7c-3<(1+2c)\sqrt{c^2+6c-3}$，两边为正，平方之后右边减左边是 $12(2c-1)(1-c)>0$；$\mu_b<1$ 等价于 $c^2b_-+2c-1>0$，即 $\sqrt{c^2+6c-3}>c$，也就是 $c>\tfrac12$；$-\tfrac13<b_-<0$ 给出 $2c+4c^2b_--6c^2b_-^2>2c(1-c)$，所以 $\mu_b>0$；$1+3cb_->1-c$ 给出 $\mu_g>0$。三个乘子都不是零，也都不在单位圆上，稳定流形定理（文献结果，未在本书形式化）给出过这一点的二维 $C^1$ 局部稳定曲面；它在这一点的切平面由两个收缩的本征方向张成，其中一个是 $g$ 的方向，所以不动点的任意小邻域里都有曲面上 $g>0$ 的点。不动点处 $b_-<0$，半正定的三个条件严格成立（$1-b_->0$，$1+3b_->0$，$(1+3b_-)q^*>0=4g^2$），所以在足够小的邻域里它们仍然成立；局部稳定曲面上的轨道留在这个邻域里并收敛到不动点，而 $g'=cg(h+3cb+\delta)$ 保持 $g>0$。∎

数值（`NUM`）。随机抽样碰不到这两类态：$c=0.3,\ 0.5,\ 0.6,\ 0.8,\ 0.9,\ 0.99$ 各两万条 $b_0<0$ 的轨道（双精度，至多三千拍）里，$b$ 一直为负的轨道全部进入 $\mathcal G$、第一份胜出；第二份胜出的轨道全都先变成 $b\ge0$，再进入 $\mathfrak T$；$c=0.99$ 有 $56$ 条在三千拍内没有分出胜负，它们都已进入 $\mathcal G$，由 J.5.13 第 1 节第一份胜出。沿一条线二分才找得到第二类：以 $h=1$ 归一，取 $b_0=-0.3$、相干取满（$4g_0^2=(1+3b_0)\delta_0$），对 $\delta_0$ 二分（一百二十位有效数字）。$c=0.6,\ 0.75,\ 0.9$ 时分界点是 $\delta_0=1.05941,\ 1.10718,\ 1.16260$，权重之比是 $3.776,\ 3.613,\ 3.441$；从分界点出发，两百拍之后 $g$ 是 $1.4\times10^{-5},\ 1.5\times10^{-5},\ 2.3\times10^{-3}$，$b$、$q$ 与 $b_-$、$q^*$ 相差不到 $2\times10^{-5}$。$\delta_0$ 比分界点小 $10^{-8}$ 到 $0.3$ 的态第一份胜出；大 $10^{-8}$ 到 $0.3$ 的态在三十拍之内变成 $b\ge0$，随后进入 $\mathrm{III}$。除这两类以外，$g_0>0$ 而 $b$ 一直为负的轨道是否都是第一份胜出，没有证明（第 9 节）。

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

## 数值（`NUM`）

- 第 1、2、4、5 节的一拍不等式：三组偏向边界的精确有理数抽样（$d=0$、$\chi=0$、相干取满、$b=0$、$b=1$、$b\to-\tfrac13$、对称线旁、恰在 $\chi'=0$ 的曲面上；$c$ 取到 $10^{-6}$ 与 $1-10^{-6}$、$\tfrac12\pm10^{-6}$、$\tfrac49$），各约 $2\times10^5$ 个态，Q0 至 Q3、引理 L、引理 R、B1 至 B5、(E5) 与命题 C1、C2 里的不等式、Q4 证明里的两条界都没有违反；另取 $8\times10^4$ 个态重做一遍，也没有违反。改坏的版本都被发现：去掉 Q2 的 $b\ge0$，每组约 $1.4\times10^4$ 次违反；B2 改成 $\omega'\le\tfrac12c\omega$，约 $6000$ 次；B3 的推论改成 $g<(1+c)\omega h$，约 $2700$ 次。这是精确运算，但仍是抽样。
- 第 4 节的拍数上界：$3000$ 个 $\mathrm{III}$ 里不在 $\mathfrak T$ 里的态（$c$ 取到 $10^{-6}$ 与 $1-10^{-6}$，$g/b$ 取到 $10^{-12}$，$\omega_0$ 取到 $\tfrac13$），八十位有效数字的迭代，上界都不小于实际拍数，最小余量 $0$；去掉 $k_3$ 外面的 $\max(0,\cdot)$，$481$ 个违反，全在 $2(1+c)\omega_0<g_0$ 的一侧。实际拍数最大是 $33$。
- 第 6 节的倍率：两个族、三个标架、各段与接缝（$c=\tfrac13,\ \tfrac23$ 及其两侧 $10^{-6}$）共约 $6000$ 次精确的一拍，比值除以倍率都不小于 $1$，各片也都没有被离开；另一组约 $7.2\times10^4$ 个态、$1.08\times10^5$ 次一拍的精确抽样也没有违反；两组合起来，比值除以倍率在 $\Phi_{\mathrm{lo}}$、$\Phi_{\mathrm{hi}}$ 两段于 $\psi$ 旁趋于 $1$（紧），$\Phi_{\mathrm{mid}}$ 一段最小是 $1.014$（$c=\tfrac23$），$\mathcal G_2$ 一片最小是 $1.001$。
- 第 2、9 节：$x_+$ 处 $(b,g,\delta)$ 的三个乘子在 $c=0.45,\ 0.55,\ 0.6,\ 0.75,\ 0.9,\ 0.99$ 都是两个小于 $1$、一个大于 $1$（例如 $c=0.9$ 时是 $0.046,\ 0.047,\ 1.045$），不稳定方向的 $(d,\chi)$ 两个分量同号，即指向 $\mathrm I$ 或 $\mathrm{III}$。$\tfrac49\le c\le\tfrac12$ 时临界轨道的极限：J.5.13 第 9 节在 $c=0.45,\ 0.47,\ 0.49$ 上是 $x_+$。
- 第 9 节第一条的射线检验：二分得到的四个 $\mathcal C$ 里的点（$c=0.3,\ 0.5,\ 0.6,\ 0.9$）把 $\delta$ 加上 $10^{-20},\ 10^{-40},\ 10^{-60}$ 都进入 $\mathrm{III}$，减去同样的量都进入 $\mathrm I$。

## 尚未证明的部分

- $\varrho_{\mathfrak T}=\varrho_{\mathrm{crit}}$（J.5.13 第 10 节）。已证的约化：$b\ge0$、$g>0$ 的初态里，第一份不胜出的恰是 $\mathcal B_{\mathrm{III}}$、$\mathcal C$ 与对称线上的态；$g=0$ 而第一份不胜出的态权重之比不超过 $4$；$b<0$ 的态某一拍变成 $b\ge0$ 时回到象限定理，一直 $b<0$ 而 $g>0$ 时第二份不胜出（命题 C1）。记 $\mathcal R_-$ 为一直 $b<0$ 而第一份不胜出的初态，以 $\varrho=4h/\delta$ 记权重之比，则 $\varrho_{\mathrm{crit}}=\max\bigl(\varrho_{\mathfrak T},\ \sup_{\mathcal C}\varrho,\ \sup_{\mathcal R_-}\varrho\bigr)$。缺两步。(1) $\mathcal C\subseteq\overline{\mathcal B_{\mathrm{III}}}$：权重之比连续，有了它就有 $\sup_{\mathcal C}\varrho\le\varrho_{\mathfrak T}$。已知的只有：未归一一拍的雅可比行列式是 $8c^2(h-cb)(h+3cb+\delta)\bigl(\delta(h+3cb)-4c^2g^2\bigr)$，在 $b\ge0$、$\delta>0$ 上为正，所以沿这些轨道 $F^n$ 是局部微分同胚；若线上的极限点双曲而且只有一个不稳定方向，它的稳定流形把邻域分成通往 $\mathrm I$ 与通往 $\mathrm{III}$ 的两侧，就能推出 (1)；但 $x_+$ 处“两个乘子小于 $1$、一个大于 $1$”只在六个 $c$ 上有数值（第 8 节），$c=\tfrac49$、$\tfrac12$ 两个退化点也没有处理。(2) $\sup_{\mathcal R_-}\varrho\le\varrho_{\mathfrak T}$：$c\le\tfrac12$ 时 $\mathcal R_-$ 的轨道收敛到 $I_5/5$（命题 C2），$c>\tfrac12$ 时 $\mathcal R_-$ 不是空的（命题 C3）：其中翻转的对称线上的态权重之比是 $4$，第 5 节二分得到的三个初态权重之比小于 $4$，对整个 $\mathcal R_-$ 本页没有给出界。
- $\tfrac12<c<1$ 时 $b$ 一直为负的轨道的去向：除命题 C3 的两类以外，是否都是第一份胜出。卡在 $\lvert b\rvert$ 不再趋于零：翻转的对称线上的不动点 $x_-$ 沿线吸引，横向的行为没有算。永远停在 $\mathrm{II}$ 而 $b<0$ 的轨道也没有处理（引理 Q4 用到 $b+g\ge g$），它们可能收敛到翻转的对称线。
- $\tfrac49\le c\le\tfrac12$ 时象限定理第三种的极限是 $x_+$、$x_-$ 还是 $I_5/5$；数值是 $x_+$。
- 一般的态的门槛：J.5.17 第 9 节的猜想与问题仍然成立；第 7 节说明 $\mathcal K$ 在族外不前向不变，所以那里需要的不是 $\mathcal K$ 本身，而是一个在去相干下也保持、并且推出第一份胜出的条件。第 6 节的倍率在 $c=\tfrac12,\ \tfrac23$ 上离线上不动点 $x_+$ 的佩龙根约差 $5.1$ 与 $3.2$ 倍（`NUM`），对这个势函数能否改进没有证明。
