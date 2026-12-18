# J.5.13 带跨叶相干时的领先常数：陷阱区域、闭式下界与比较系统 {#sec-klein64-lead-constant}

[J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat) 结论 8 第 3 条的前两个充分条件说“领先足够多必胜”：较轻一份的权重与较重一份的最大本征值之比 $u_0$ 小于 $u_*=\tfrac1{16}(1-c)(1+7c)$，或 $c<\sqrt{4/7}$ 而两份的权重之比大于 $r_Q(c)$，较轻一份就对每一条门序列按几何级数消失。最好的常数记为 $r_{\mathrm{best}}(c)$，即使“权重之比大于 $r$ 的一份对每一条门序列都胜出”成立的 $r$ 的下确界。没有跨叶相干时答案是 $4$（结论 7 第 4 条）：一份平方之后的迹的相对大小由 $\operatorname{Tr}\sigma^2$ 决定，它在 $\tfrac14$（铺满四个槽）与 $1$（集中在一个槽）之间，所以一拍至多把领先的对数往回拉 $\ln4$，而领先的对数每拍翻倍。带跨叶相干时，单靠这两个条件与 $R_3$ 的例子，只能把 $r_{\mathrm{best}}(c)$ 夹在 $\max\bigl(4,R_3(c)\bigr)$ 与 $\min\bigl(r_Q(c),\,64/((1-c)(1+7c))\bigr)$ 之间，$c=0.6$ 时是 $[5,\ 8.465]$。相干到底把所需的领先抬高了多少？

答案分两侧。下界：对每个 $0<c\le1$，$r_{\mathrm{best}}(c)\ge\varrho_1(c)=\tfrac12\bigl(3c^2+\sqrt{9c^4+27c^2+64}\bigr)>4$，所以跨叶相干对每个 $c>0$ 都抬高了所需的领先；多拍的证书在若干个 $c$ 上给出更大的下界，例如 $r_{\mathrm{best}}(0.6)\ge6.0013$；两拍的闭式下界 $r_{\mathrm{best}}(c)\ge\underline\varrho(c)=4+\tfrac{75}{32}c^2+\tfrac{39975}{8192}c^4+\tfrac{225}{64}c^5-10c^6$ 对每个 $0<c\le1$ 成立；$c\to1^-$ 时下极限不小于 $19$。这些下界都来自一个对称的五槽族与它里面的一个陷阱区域。对每个 $0<c<1$，陷阱区域里不在两条线上的态只用带符号置换的门时其实是第二份胜出（第 3 节的陷阱定理），领先的第一份以正概率输掉，所以上面的下界也都是几乎必然的门槛 $r_{\mathrm{as}}(c)$ 的下界，而且 $\lim_{c\to1^-}r_{\mathrm{as}}(c)=19$（第 10 节）。同一个族里还有一个第一份胜出的前向不变区域：族内只用带符号置换的门时，$U<\tfrac15$（第 8 节的 $U$）的态第一份胜出，$\tfrac15$ 锐利；这只是族内的结论，不给出 $r_{\mathrm{best}}$ 的上界。上界：$0<c\le\tfrac1{10}$ 时 $r_{\mathrm{best}}(c)\le\overline\varrho(c)=4+\tfrac{75}{32}c^2+\tfrac{39975}{8192}c^4+\tfrac{225}{64}c^5+86.4c^6$，与两拍的下界合起来，$r_{\mathrm{best}}(c)-\bigl(4+\tfrac{75}{32}c^2+\tfrac{39975}{8192}c^4+\tfrac{225}{64}c^5\bigr)$ 在 $0<c\le\tfrac1{10}$ 上夹在 $-10c^6$ 与 $86.4c^6$ 之间，所以 $r_{\mathrm{best}}(c)$ 到 $c^5$ 为止的展开已经定出，与族的临界比的相同；它与一个比较系统合起来，在 $0<c\le0.44$ 上给出严格小于 $r_Q(c)$ 的上界，例如 $r_{\mathrm{best}}(0.3)\le4.30537$。一个最大本征值势与它的加细对每个 $0<c<1$ 给出小于 $19$ 的上界：$c\ge\sqrt{4/7}$ 时 J.5 的上界随 $c\to1$ 发散，而 $0<c\le0.9$ 时一致地 $r_{\mathrm{best}}(c)\le16.8$，例如 $r_{\mathrm{best}}(0.9)\le16.7222$。两侧合起来，$c\to1^-$ 时 $r_{\mathrm{best}}(c)\to19$，更准地是 $r_{\mathrm{best}}(c)=19-24(1-c)\log_2\tfrac1{1-c}+O(1-c)$（[J.5.15](appendix-j-s05-s15-klein64-rate-near-one.md#sec-klein64-rate-near-one)）。用 $u$ 说，最好的门槛对每个 $c$ 都不超过 $\tfrac14$，$c\to1^-$ 时它趋于 $\tfrac15$。精确值仍只有猜想：它等于五槽族的临界比，这个比在数值上随 $c\to1$ 趋于 $19$。

| $c$ | $\varrho_1(c)$ | 证书的下界 | 本页的上界 | 仅由 J.5 得到的下界 $\max(4,R_3)$ | 仅由 J.5 得到的上界 |
| --- | --- | --- | --- | --- | --- |
| $0.1$ | $4.02346$ | $4.0239526$ | $4.0240471$ | $4$ | $4.04769$ |
| $0.2$ | $4.09406$ | $4.102488\ldots$ | $4.10926$ | $4$ | $4.20123$ |
| $0.3$ | $4.21247$ | $4.262311\ldots$ | $4.30537$ | $4$ | $4.49852$ |
| $0.4$ | $4.37976$ | $4.565550\ldots$ | $4.7604$ | $4$ | $5.03311$ |
| $0.5$ | $4.59734$ | $5.125502\ldots$ | $5.96562$ | $4.25$ | $6.05505$ |
| $0.6$ | $4.86685$ | $6.001319\ldots$ | — | $5$ | $8.46459$ |
| $0.7$ | $5.19008$ | $7.246357\ldots$ | $14.4128$ | $5.71733$ | $19.6052$ |
| $0.8$ | $5.56886$ | $9.041911\ldots$ | $15.1152$ | $6.45295$ | $48.4848$ |
| $0.9$ | $6.00496$ | $11.905934\ldots$ | $16.7222$ | $7.21331$ | $87.6712$ |

“证书的下界”是第 3 节第一张表的初始比（$c=0.1$ 一格是那里两拍进入 $\mathfrak T$ 的有理证书），“本页的上界”是这一点上的上界：$c=0.1$ 来自第 6 节，$0.2\le c\le0.5$ 来自第 7 节的比较系统，$c=0.7,\ 0.8,\ 0.9$ 来自第 8 节的两量论证（向上舍入）；“—”表示本页没有比 J.5 更好的上界；$\varrho_1$ 与仅由 J.5 得到的两列是四舍五入到六位有效数字的取值。仅由 J.5 得到的上界指 J.5 结论 8 第 3 条前两个条件给出的 $\min\bigl(r_Q(c),\,64/((1-c)(1+7c))\bigr)$，$c\ge\sqrt{4/7}$ 时只有第二项；那里的第三个条件来自本页第 8 节。

证据。第 1 节（含两条线、$\mathcal G_1$、$\mathcal G_2$ 与 $\hat\varrho$）、第 2 节的一拍下界、第 4、6 节，第 8 节的定理 U、推论与各条一拍界，第 5 节的两个上界、第 3 节陷阱定理的化简（递推、凸性与三片覆盖）、那里 $c<\tfrac12$ 时的另一个证明与势函数每拍倍数的上限 $\bar{\mathfrak m}$（另有符号展开）是手工推导，用到的 J.5 的结论是结论 8 第 1、2 条、第 3 条的前两个条件与第 4 条证明里的八维随动坐标（第 3 节另用第 3 条两份对调之后的形式）、结论 7 第 3 条，以及「两种接法」「门在方阵上的作用」「随动坐标里的一拍」。第 2 节的两拍下界与交点的唯一性、第 3 节的两张证书表与陷阱定理的定量部分（三片上的十二个多项式不等式）、第 7 节的比较系统与第 8 节的证书（合表与“对每个 $0<c<1$，$r_{\mathrm{best}}(c)<19$”）是计算机辅助的证明，依赖分别写在那里。陷阱定理的定性结论（第二份胜出）是手工推导，证明在 [J.5.19](appendix-j-s05-s19-klein64-k-slot-family.md#sec-klein64-k-slot-family) 第 4 节（取 $k=4$）。对陷阱定理只用到这个定性结论的各条结论——第 1 节末的四分与它的第 4 种的刻画（证明在 [J.5.18](appendix-j-s05-s18-klein64-family-orbits.md#sec-klein64-family-orbits)），第 2 节两个见证态、第 3 节第一张表与第 4、5 节的态第二份胜出，以及第 10 节 $r_{\mathrm{as}}$ 的下界与 $\lim_{c\to1^-}r_{\mathrm{as}}(c)=19$——是手工推导，其中第 2 节的两拍下界与第 3 节第一张表的进入 $\mathfrak T$ 仍依赖上面所列的计算机辅助的证明；第 3 节的拍数上界依赖陷阱定理定量部分的计算机辅助的证明；第 3 节 $\mathfrak T$ 之外的反例是精确的有理运算。族的临界比的数值与它的小 $c$ 形式展开中 $c^6$ 及以后的各项、临界轨道的去向、$c\to1$ 时的数值、第 8 节的门槛与势的检验以及族内外的搜索只是数值（`NUM`），在第 9 节；第 8 节末“方法的极限”也只是数值。第 6 节两侧合起来的夹逼与族的临界比到 $c^5$ 为止的展开，上界一侧是手工推导，下界一侧依赖第 2 节的计算机辅助的证明。“精确值等于族的临界比”是猜想（第 10 节）。全部结论都由 J.5 保留门标签的接法（`MODEL`）出发；“为什么”的几段标为解释。

**记号。** 沿用 J.5：$c=1-\eta$；$D_\eta$；$\Theta(R)=R^2/\operatorname{Tr}R^2$；门、带符号置换的门与半整型的门（「门在方阵上的作用」）；随动坐标与当拍的行（「随动坐标里的一拍」）；结论 8 的 $A,D,B$（跟着换叶走，第一份是起初的 $A$）、$u=\operatorname{Tr}D/\lambda_{\max}(A)$ 与初值 $u_0$、$u_*$、$\sigma_A,\sigma_D$、$x=\operatorname{Tr}\sigma_A^2$、$y=\operatorname{Tr}\sigma_D^2$、$x_\lambda$、$r_Q(c)$、$r_{\mathrm{best}}(c)$ 与 $R_3(c)$；“胜出”指较轻一份的权重趋于零（结论 7 第 3 条）。本页另引入的记号只在本页有效：$4\times4$ 全一矩阵 $J_4$，全一向量 $\mathbf 1$；五槽族的参数 $a,b,g,\delta$ 与 $h=a+b$（J.5 里 $a$ 是第一叶的权重、$b$ 用作行号、$h$ 是半整顶点；这里的 $g$ 恰是跨叶块的迹，与 J.5 的 $g$ 一致）；陷阱区域 $\mathfrak T$ 与它的证明里的 $P_\mp$、$\tilde b$；比 $q=\delta/h$ 与增量 $\varphi(q)$；闭式下界 $\varrho_1(c)$、证书的初始比 $\varrho_0$ 与族的临界比 $\varrho_{\mathrm{crit}}(c)$（这里的 $\varrho$ 与 J.5「从顶点到根的通道」的极化 $\varrho$ 无关）；第 1 节的 $\Upsilon,x,x_\pm,d,\chi,W,W_c,\lambda_W,\lambda_W^-,\upsilon,\mathcal G_1,\mathcal G_2,\mathcal G,\varpi,\hat q,\bar q,n_0,\hat x,x^*,z^*,\mathcal Z,\Xi_n,V_n,L(x),\mathfrak r_0,\mathfrak r,\zeta,a_c,X,X_0,\hat h,\hat\varrho(c)$（这里的 $d$ 与第 8 节的 $d_i,d_j,d_{\max}$ 无关；这里的 $x=b/h$ 与 J.5 的 $x=\operatorname{Tr}\sigma_A^2$ 无关，后者只在第 3、6、7 节出现）、第 2 节的 $\delta_*,\underline\varrho(c),Q_g,Q_\delta,\kappa$；第 3 节的 $\mathfrak s=\delta-h$（即第 1 节的 $-d$）、$\mathfrak n=g^2-b^2$、势函数 $\mathfrak P$、$\kappa_{\mathfrak T}(c)$、每拍的倍数 $\mathfrak m(c)$ 与它在这一族势函数里的上限 $\bar{\mathfrak m}(c)$、$\mathfrak R,\mathfrak R_1,\mathfrak R_2$、$n_*$、$K_{\mathfrak T}(c)$（那里换元表的字母只在表内有效）；第 6、7 节的 $r,s,\lambda,\beta,M,N_1,\nu,m,\Psi_r,\underline x,\mathfrak w,\Omega,\Phi,\underline N_1,s_Q$、第 6 节的二次式 $k_c$ 与 $\overline\varrho(c),s_*,\mathfrak a,\Omega^\sharp,\hat\lambda,\hat m,\mathbf f,\sigma_{\mathbf f},\underline\sigma_{\mathbf f},\sigma_*,\beta_{\mathbf f},\underline\beta_{\mathbf f},p_{\mathbf f},\lambda_2,\iota,\mathcal E_\iota,\Phi^\sharp,\mathcal T,\mathcal F_\iota,\varepsilon,\lambda_*,\check\lambda,\bar s,\mathcal Q,\mathcal V,\mathcal J,\mathfrak a_c,\mathfrak w_0,\mathfrak w_*,H,H_0,H_1,H_2,\mathfrak g,\mathfrak g_0,\mathfrak g_\lambda,\mathfrak g_m,\mathfrak h_\iota,\mathfrak G,\omega_*,\mathcal C_0,\mathcal C_1,\mathcal C_2,\mathcal D_1,\mathcal D_2$（这里的 $\mathcal T$ 与陷阱区域 $\mathfrak T$ 无关），以及第 7 节的 $p,p_m,\varkappa,\mathcal S_n,\underline r_n,\varkappa_n,r_{\mathrm{cmp}}(c)$；第 4、5 节的 $\lambda=a+4b$（那里不一定是 $\lambda_{\max}(A)$）、$\theta$、$R$、$F$，第 8 节的 $\Lambda,v,\Pi_1,\Pi_2,\gamma_\alpha,\hat v_\alpha,U,U',\tau(r),\varsigma,\vartheta_c,\omega_c,U_c(c),S(c),d_j,\pi_j,\Sigma_2,\Sigma_v,\gamma^*,\mu(r),\hat U_c(r),r_{\mathrm{pot}}(c),U_{\mathrm{best}}(c),T_1,\mathcal L,\mathfrak e_0,\mathfrak e_1,\mathfrak e_2,\mathcal N,\mathcal U_1,\mathcal U_2,\gamma_{\max},u_{\mathrm{lo}},c_a,c_b,d_{\max},\Delta,\mathfrak d,\mathfrak d^*,\mathfrak k,r_{\mathrm{fam}},\mathfrak t$ 与那里证明中的 $\rho_\perp,P_\perp,E,t,\Pi',\ell,w,\epsilon,f_2,\xi_2$，第 9 节的 $\varrho_2(c)$，第 10 节的 $r_{\mathrm{as}}(c)$ 与 $\varrho_{\mathfrak T}(c)$；五格等幅的纯态 $\psi=(\mathbf 1,\ e_1)$（这些记号在本页取本页的含义，与 J.5 中同名的局部记号无关）。

## 对称的五槽族与陷阱区域

**五槽族（手工推导）。** 五槽族是

$$
A=aI_4+bJ_4,\qquad D=\delta\,e_1e_1^{\!\top},\qquad B=g\,\mathbf 1e_1^{\!\top}.
$$

用到的槽是第一叶的四个与第二叶的 $e_1$。$h=a+b$ 是 $A$ 的对角元，$\operatorname{Tr}A=4h$，$\operatorname{Tr}D=\delta$，两份的权重之比是 $4h/\delta$。把第一份的四格换成 $k$ 格的同类的族见 [J.5.19](appendix-j-s05-s19-klein64-k-slot-family.md#sec-klein64-k-slot-family)，那里的门槛是 $\tfrac1{k+1}$（$k$ 是第一份的格数）。

1. 半正定。特征多项式是 $x^3(x-a)^3\bigl(x^2-(a+4b+\delta)x+(a+4b)\delta-4g^2\bigr)$，所以这是一个态（不计归一），当且仅当 $a\ge0$、$a+4b\ge0$、$\delta\ge0$、$4g^2\le(a+4b)\delta$。$A$ 的最大本征值是 $\max(a,\ a+4b)$。
2. 一拍。只用带符号置换的门时，随动坐标里当拍的一直是轴的那一行（J.5「门在方阵上的作用」：$32$ 个带符号置换的门都不动轴的那一行）；随动坐标对整个八维态成立（J.5 结论 8 第 4 条的证明），所以一拍是在计算基下去相干（跨叶块整个乘以 $c$），再平方、归一。五槽族在这一拍下不变，未归一的一拍是

   $$
   h'=h^2+3c^2b^2+c^2g^2,\qquad b'=c\,(2hb+2cb^2+cg^2),\qquad g'=c\,g\,(h+3cb+\delta),\qquad \delta'=\delta^2+4c^2g^2 .
   $$

证明。第 1 条：$\mathbf 1^\perp$ 里的三维与第二叶的 $e_2,e_3,e_4$ 给出本征值 $a$（三重）与 $0$（三重），其余两个方向是第一叶的 $\tfrac12\mathbf 1$ 与第二叶的 $e_1$，在它们上的块是 $\bigl(\begin{smallmatrix}a+4b&2g\\2g&\delta\end{smallmatrix}\bigr)$。第 2 条：去相干之后第一份的块是 $(h-cb)I_4+cbJ_4$，跨叶块是 $cg\,\mathbf 1e_1^{\!\top}$，$D$ 不变；用 $J_4^2=4J_4$ 与 $\mathbf 1e_1^{\!\top}e_1\mathbf 1^{\!\top}=J_4$ 逐块平方，三个块仍是五槽族的形状，系数即上式。

**陷阱区域（手工推导）。** 在五槽族的态里记 $\mathfrak T=\{\delta\ge h,\ g\ge\lvert b\rvert\}$。设 $0<c\le1$。$\mathfrak T$ 在上面的一拍下前向不变。所以五槽族的态一旦进入 $\mathfrak T$，只用带符号置换的门时两份的权重之比永远不超过 $4$，第二份的权重 $\delta/(4h+\delta)$ 永远不小于 $\tfrac15$，第一份不胜出；$0<c<1$ 时其中不在下面两条线上的态其实第二份胜出（第 3 节的陷阱定理）。

证明。一拍对 $(h,b,g,\delta)$ 是二次齐次的，$\mathfrak T$ 是锥，所以归一不影响成员关系。$h=0$ 时半正定迫使 $a=b=g=0$，一拍之后仍是 $h=b=g=0$。下面取 $h=1$，于是 $-\tfrac13\le b\le1$、$4g^2\le(1+3b)\delta$，并设 $\delta\ge1$、$g\ge\lvert b\rvert$。第一，$\delta'-h'=\delta^2-1+3c^2(g^2-b^2)\ge0$。第二，$g'\mp b'=c\,P_\mp(c)$，其中

$$
P_-(c)=g(1+\delta)-2b-c\,(g-b)(g-2b),\qquad P_+(c)=g(1+\delta)+2b+c\,(g+b)(g+2b)
$$

都对 $c$ 仿射，所以只需看 $c=0$ 与 $c=1$ 两端。$c=0$：$g(1+\delta)\mp2b\ge2g-2\lvert b\rvert\ge0$。$P_-(1)$，$b\ge0$：由 $1+3b\le4$ 得 $\delta\ge\max(1,g^2)$；若 $g\le1$，$P_-(1)\ge2g-2b-(g-b)(g-2b)=(g-b)(2+2b-g)\ge0$；若 $g>1$，$P_-(1)\ge g+g^3-2b-(g-b)(g-2b)=g^2(g-1)+g(1+3b)-2b(1+b)\ge(1+3b)-2b-2b^2=(1+2b)(1-b)\ge0$。$P_-(1)$，$b=-\tilde b<0$（$\tilde b\le\tfrac13$）：由 $1-3\tilde b\le1$ 得 $\delta\ge\max(1,4g^2)$，而 $P_-(1)=g(1-3\tilde b)+2\tilde b(1-\tilde b)+g\delta-g^2\ge g(1-3\tilde b)+2\tilde b(1-\tilde b)+g\bigl(\max(1,4g^2)-g\bigr)\ge0$。$P_+(1)$：$b\ge0$ 时各项非负；$b=-\tilde b<0$ 时 $P_+(1)=g(1+\delta)-2\tilde b+(g-\tilde b)(g-2\tilde b)$，若 $g\ge2\tilde b$，两项都非负（$g(1+\delta)-2\tilde b\ge2(g-\tilde b)$），若 $\tilde b\le g<2\tilde b$，$P_+(1)\ge2(g-\tilde b)-\tilde b(g-\tilde b)=(g-\tilde b)(2-\tilde b)\ge0$。所以 $g'\ge\lvert b'\rvert$。

**这为什么否定胜出。** 若权重之比为 $\varrho$ 的某个态沿某一条门序列第一份不胜出，则每个 $r<\varrho$ 都不满足 $r_{\mathrm{best}}$ 的定义（定义里是严格的“大于”，比值为 $\varrho$ 的态本身也算），所以 $r_{\mathrm{best}}(c)\ge\varrho$。第 2 到 4 节的下界都这样得到：五槽族里的态，只用带符号置换的门，在有限拍内进入 $\mathfrak T$。这些态进入 $\mathfrak T$ 时都不在两条线上，所以 $0<c<1$ 时由第 3 节的陷阱定理，它们其实第二份胜出，以正概率输掉（第 10 节）。J.5 证明 $R_3(c)$ 用的也是这条门序列（结论 8 第 3 条）。

$\mathfrak T$ 是一个第一份不胜出的前向不变区域。下面给出它的对偶：族里一个第一份胜出的前向不变区域 $\mathcal G$。设 $0<c<1$，只用带符号置换的门时，进入 $\mathfrak T$ 而不在下面两条线上的态第二份胜出，进入 $\mathcal G$ 而不在两条线上的态第一份胜出；其余是落到两条线上的轨道与永不进入两者的轨道（本节末的四分），族的临界比（本节末）就在其余部分里。

**两条不分胜负的线（手工推导）。** 把第二叶的 $e_1$ 改号，$g$ 变成 $-g$，其余参数不变；这个改号与一拍交换（$h',b',\delta'$ 只含 $g^2$，$g'$ 对 $g$ 是奇的），所以下面一律取 $g\ge0$。对称线 $\{\delta=h,\ g=b\ge0\}$ 上的态在五个格的置换下不变；翻转的对称线 $\{\delta=h,\ g=-b>0\}$ 是 $b<0$ 的这种态改号之后的样子。两条线都在一拍下不变：代入第 2 条，$\delta'=h'=h^2+4c^2b^2$，$b'=cb(2h+3cb)$，$g'=\pm b'$（翻转的线上半正定给出 $h\ge3\lvert b\rvert$，所以 $2h+3cb\ge3(2-c)\lvert b\rvert>0$）。线上的态权重之比永远是 $4$，两份都不胜出。以 $h=1$ 归一，对称线上的态由 $x=b/h=g/h\in[0,1]$ 描述，一拍是

$$
\Upsilon(x)=\frac{cx\,(2+3cx)}{1+4c^2x^2}.
$$

$\Upsilon'$ 的分子是 $2c(1-cx)(1+4cx)$，所以 $0<c<1$ 时 $\Upsilon$ 在 $[-\tfrac14,1]$ 上严格递增。$\Upsilon(x)-x$ 与 $-x\,(4c^2x^2-3c^2x+1-2c)$ 同号，不动点是 $x=0$ 与

$$
x_\pm=\frac{3c\pm\sqrt{(9c-4)(c+4)}}{8c}.
$$

$x=0$ 是平的五槽态 $b=g=0$、$\delta=h$，即五个格上的 $I_5/5$；$x>0$ 的不动点是五槽等幅块 $b/h=g/h=x$、$\delta=h$。$c<\tfrac49$ 时没有 $x>0$ 的不动点；$c=\tfrac49$ 时只有二重根 $\tfrac38$；$\tfrac49<c<\tfrac12$ 时有两个，$0<x_-<x_+$；$c=\tfrac12$ 时 $x_-=0$、$x_+=\tfrac34$；$\tfrac12<c\le1$ 时只有 $x_+$，而 $x_-$ 在 $[-\tfrac14,0)$ 里，是翻转的对称线上的不动点（那里 $b/h$ 的一拍同样是 $\Upsilon$）。

**第一份胜出的区域（手工推导）。** 记

$$
d=h-\delta,\qquad \chi=a+4b-\delta-3g=d+3(b-g).
$$

$\chi$ 是五个格上第一叶一格的行和 $a+4b+g$ 减去第二叶那一格的行和 $\delta+4g$。态在第一叶的 $\tfrac12\mathbf 1$ 与第二叶的 $e_1$ 上的块是 $W=\bigl(\begin{smallmatrix}a+4b&2g\\2g&\delta\end{smallmatrix}\bigr)$（第 1 条的证明）；记它的两个本征值为 $\lambda_W\ge\lambda_W^-$，$\upsilon=(\upsilon_1,\upsilon_2)$ 为 $\lambda_W$ 的单位本征向量，$g\ge0$ 时可取 $\upsilon_1,\upsilon_2\ge0$。态的本征值是 $a$（三重）、$\lambda_W$、$\lambda_W^-$ 与 $0$（三重），所以 $\lambda_{\max}(\rho)=\max(a,\lambda_W)$。由 $2\chi=\bigl\langle(1,-2),\,W(2,1)^{\!\top}\bigr\rangle=(\lambda_W-\lambda_W^-)(\upsilon_1-2\upsilon_2)(2\upsilon_1+\upsilon_2)$，只要 $\lambda_W>\lambda_W^-$（相等只在 $g=0$、$a+4b=\delta$ 时发生），$\chi\ge0$ 就等价于 $\upsilon_2\le\tfrac12\upsilon_1$，即块的最大本征向量在第二叶上的份额 $\upsilon_2^2$ 不超过 $\tfrac15$。由第 2 条展开，一拍之后（未归一）

$$
d'=(h+\delta)\,d+3c^2(b^2-g^2)=\bigl(h+\delta-c^2(b+g)\bigr)d+c^2(b+g)\,\chi,\qquad \chi'=(h+\delta+3cb)\bigl(d+3c(b-g)\bigr).
$$

记

$$
\mathcal G_1=\{d\ge0,\ \chi\ge0\},\qquad \mathcal G_2=\bigl\{b\le0,\ \delta\le h,\ g^2\le\lvert b\rvert(a-\delta)\bigr\},\qquad \mathcal G=\mathcal G_1\cup\mathcal G_2 .
$$

$\mathcal G_1$ 里对角上第一叶一格不轻于第二叶那一格，而且（$\lambda_W>\lambda_W^-$ 时）块的最大本征向量在第二叶上的份额不超过 $\tfrac15$。$\mathcal G_2=\{\delta\le h\}\cap\{aI_2-W\succeq0\}$（$aI_2-W$ 的对角元是 $-4b$ 与 $a-\delta$，行列式是 $4(\lvert b\rvert(a-\delta)-g^2)$，而 $b\le0$ 时 $\delta\le h$ 推出 $\delta\le a$）：态的最大本征值是第一叶里的 $a$。$\mathcal G_1$ 与两条线只交于对称线（翻转的线上 $\chi=-6g<0$）；$\mathcal G_2$ 含翻转的对称线，与对称线只交于 $I_5/5$。

**$\mathcal G_1$ 前向不变，其中不在对称线上的态第一份胜出（手工推导）。** $b$ 可正可负。(i) 设 $0<c\le1$。$\mathcal G_1$ 在一拍下前向不变，其中 $\delta\le h$，第二份不胜出。$b\ge0$ 时 $\{d\le0,\ \chi\le0\}$ 也前向不变，其中第一份不胜出；它包含 $\mathfrak T$ 里 $b\ge0$ 的部分。(ii) 设 $0<c<1$。$\mathcal G_1$ 里不在对称线上的态，只用带符号置换的门时 $q_n=\delta_n/h_n\to0$：第一份胜出。

证明 (i)。$h+\delta+3cb\ge0$：$b\ge0$ 时显然，$b<0$ 时 $h+3cb\ge h+3b=a+4b\ge0$。所以 $\chi'\ge0$（$\mathcal G_1$ 里 $d+3c(b-g)=(1-c)d+c\chi\ge0$）。$\lvert b\rvert\ge g$ 时由 $d'$ 的第一种写法，$d'\ge0$。$g>\lvert b\rvert$ 时：半正定给出 $g^2\le\tfrac14(a+4b)\delta\le h\delta$（$b\ge0$ 时 $a+4b\le4h$，$b<0$ 时 $a+4b<h$），所以 $2g\le h+\delta$；又 $b<g$，所以 $0<b+g<h+\delta$，由第二种写法，$d'\ge0$。后一句：$b\ge0$ 时 $b'\ge0$、$\chi'\le0$；$b\le h\le\tfrac12(h+\delta)$ 与 $g\le\tfrac12(h+\delta)$ 给出 $b+g\le h+\delta$，由第二种写法，$d'\le0$；$\mathfrak T$ 里 $d\le0$、$b\le g$，所以 $\chi\le0$。

证明 (ii)。只用带符号置换的门时，一拍就是第 2 条的式子。$\mathcal G_1$ 里 $h=0$ 的只有零态，下面设 $h>0$。

第一步。不在对称线上即 $(d,\chi)\ne(0,0)$。$c<1$ 时 $(1-c)d+c\chi>0$，而 $h+\delta+3cb>0$（$b<0$ 时它不小于 $a+4b+3(1-c)\lvert b\rvert>0$），所以 $n\ge1$ 时 $\chi_n>0$：轨道永远不在对称线上。

第二步（斜率）。$g>0$ 时 $\lambda_W>\max(\delta,\lambda_W^-)$，记 $\varpi=\upsilon_2/\upsilon_1=2g/(\lambda_W-\delta)$；$g=0$ 时记 $\varpi=0$，此后 $g$ 一直为零。去相干之后的块是 $W_c=cW+(1-c)\operatorname{diag}(h,\delta)$（第一份的块 $(h-cb)I_4+cbJ_4$ 在 $\tfrac12\mathbf 1$ 上是 $h+3cb$），一拍之后的块是 $W_c^2$，它的最大本征向量与 $W_c$ 的相同，所以 $\varpi'=2cg/(\lambda_{W_c}-\delta)$，$\lambda_{W_c}$ 是 $W_c$ 的较大的本征值。瑞利商给出 $\lambda_{W_c}\ge\langle\upsilon,W_c\upsilon\rangle=c\lambda_W+(1-c)(\upsilon_1^2h+\upsilon_2^2\delta)$，即 $\lambda_{W_c}-\delta\ge c(\lambda_W-\delta)+(1-c)\upsilon_1^2d$。$\mathcal G_1$ 里 $g>0$ 时 $\upsilon_1^2\ge\tfrac45$，而 $\lambda_W-\delta\le a+4b\le4h$，所以

$$
\varpi'\ \le\ \frac{\varpi}{1+(1-c)(1-q)/(5c)},\qquad q=\delta/h .
$$

第三步。$h'\ge h^2$，$2g=\varpi(\lambda_W-\delta)\le4h\varpi$，所以 $q'=(\delta^2+4c^2g^2)/h'\le q^2+16c^2\varpi^2$。

第四步（二分）。若 $\liminf q_n<1$，取 $\hat q\in(0,1)$ 使无穷多个 $n$ 有 $q_n<\hat q$；则 $\sum_n(1-q_n)=\infty$，由第二步，$\varpi_n\to0$。取 $n_0$ 使 $q_{n_0}<\hat q$，且 $n\ge n_0$ 时 $16c^2\varpi_n^2\le\hat q(1-\hat q)$；由第三步，$q_n\le\hat q$ 推出 $q_{n+1}\le\hat q^2+\hat q(1-\hat q)=\hat q$，所以 $n\ge n_0$ 时都有 $q_n\le\hat q$。于是 $\bar q=\limsup q_n\le\hat q$，而第三步给出 $\bar q\le\bar q^2$，所以 $\bar q=0$，第一份胜出。否则 $q_n\to1$（$\mathcal G_1$ 里 $q\le1$），下面三步说明这不可能。

第五步（紧性：极限点都在对称线上）。以 $h=1$ 归一，态由 $(b,g,\delta)$ 描述；半正定与 $q\le1$ 使它落在紧集 $[-\tfrac13,1]\times[0,1]\times[0,1]$ 里，归一的一拍在这个紧集上连续（$h'\ge h^2=1$）。所以轨道的极限点集 $\mathcal Z$ 非空，而且由连续性，极限点的像仍是极限点。$q_n\to1$ 给出 $\mathcal Z\subset\{d=0\}$；$\mathcal G_1$ 是闭的，所以 $\mathcal Z\subset\mathcal G_1$。在 $\mathcal Z$ 的一点上 $d=0$、$b-g=\tfrac13\chi\ge0$，它的像也在 $\{d=0\}$ 里，所以 $0=d'=3c^2(b+g)(b-g)$；$b>g\ge0$ 会给出 $b+g>0$，所以 $b=g$：$\mathcal Z$ 在对称线上。

第六步（连续性：沿对称线收敛到不动点）。记 $x_n=b_n/h_n$。由第五步与紧性，$g_n/h_n-x_n\to0$、$q_n\to1$，$x_n$ 的极限点都在 $[0,1]$ 里；归一的一拍在紧集上一致连续，在对称线上的点 $(x_n,x_n,1)$ 处给出 $\Upsilon(x_n)$，所以 $x_{n+1}-\Upsilon(x_n)\to0$。设 $\hat x\in[0,1]$ 不是不动点，比如 $\Upsilon(\hat x)>\hat x$；取 $n_0$ 使 $n\ge n_0$ 时 $x_n\ge-\tfrac14$ 且 $\lvert x_{n+1}-\Upsilon(x_n)\rvert<\Upsilon(\hat x)-\hat x$，则 $x_n>\hat x$ 推出 $x_{n+1}>\Upsilon(x_n)-\Upsilon(\hat x)+\hat x\ge \hat x$；$\Upsilon(\hat x)<\hat x$ 时同理，$x_n<\hat x$ 推出 $x_{n+1}<\hat x$。所以 $x_n$ 最终停在每个非不动点的一侧，它的极限点不能分在一个非不动点的两侧。不动点只有有限个，所以极限点只有一个：$x_n\to x^*$，由连续性 $\Upsilon(x^*)=x^*$。于是归一的态收敛到对称线上的不动点 $z^*=(x^*,x^*,1)$。

第七步（$z^*$ 旁 $(d,\chi)$ 被放大）。记 $\Xi_n=(d_n,\chi_n)/h_n$：两个分量非负、趋于零，$n\ge1$ 时 $\chi_n>0$。由一拍的式子，$\Xi_{n+1}=V_n\Xi_n$，$V_n$ 是矩阵 $\bigl(\begin{smallmatrix}h+\delta-c^2(b+g)&c^2(b+g)\\ (1-c)(h+\delta+3cb)&c(h+\delta+3cb)\end{smallmatrix}\bigr)$ 在第 $n$ 拍的值乘以 $h_n/h_{n+1}$；它只依赖归一的态，而且连续，所以 $V_n\to L(x^*)/(1+4c^2x^{*2})$，

$$
L(x)=\begin{pmatrix}2-2c^2x&2c^2x\\ (1-c)(2+3cx)&c\,(2+3cx)\end{pmatrix}.
$$

$x^*>0$ 时 $L(x^*)$ 的元素都为正，不动点满足 $1+4c^2x^{*2}=c(2+3cx^*)$，而 $\det\bigl(c(2+3cx^*)I_2-L(x^*)\bigr)=-2c^2x^*(1-c)(2+3cx^*)<0$，所以 $L(x^*)$ 的佩龙根大于 $c(2+3cx^*)$：极限矩阵的佩龙根 $\mathfrak r_0>1$，它有分量都为正的左本征向量 $\zeta$。取 $1<\mathfrak r<\mathfrak r_0$；$n$ 足够大时逐分量 $\zeta^{\!\top}V_n\ge\mathfrak r\zeta^{\!\top}$，所以 $\zeta^{\!\top}\Xi_{n+1}\ge\mathfrak r\,\zeta^{\!\top}\Xi_n>0$，与 $\Xi_n\to0$ 矛盾。$x^*=0$（$z^*$ 是 $I_5/5$）时 $L(0)$ 的左佩龙向量是 $(1,0)$，不是正的，改看第一个分量：$\mathcal G_1$ 里 $d'\ge\bigl(h+\delta-c^2\lvert b+g\rvert\bigr)d$（$b+g\ge0$ 时由第二种写法与 $\chi\ge0$；$b+g<0$ 时 $\lvert b\rvert>g$，由第一种写法），而 $\bigl(h+\delta-c^2\lvert b+g\rvert\bigr)h/h'$ 在 $z^*$ 处等于 $2$，所以 $n$ 足够大时 $d_{n+1}/h_{n+1}\ge\tfrac32d_n/h_n$。$d_n/h_n\to0$ 于是迫使 $n$ 足够大时 $d_n=0$；而 $d_n=d_{n+1}=0$ 给出 $b_n^2=g_n^2$，与 $b_n-g_n=\tfrac13\chi_n>0$、$g_n\ge0$ 矛盾。所以 $q_n\to1$ 不可能。这里的反证不给拍数；显式的拍数上界见 [J.5.18](appendix-j-s05-s18-klein64-family-orbits.md#sec-klein64-family-orbits) 第 6 节。

**$\mathcal G_2$ 前向不变，其中 $q$ 按几何级数下降（手工推导）。** 设 $0<c\le1$。$\mathcal G_2$ 在一拍下前向不变，而且

$$
q'\ \le\ q\Bigl(1-\tfrac12(1-c^2)(1-q)\Bigr).
$$

所以 $0<c<1$ 时，$\mathcal G_2$ 里 $q<1$ 的态第一份胜出，$q_n$ 按几何级数趋于零；$q=1$ 的态除了翻转的对称线与 $I_5/5$，一拍之后都有 $q<1$。

证明。记 $a_c=a+(1-c)b$：去相干之后第一份的块 $(h-cb)I_4+cbJ_4$ 在 $\mathbf 1^\perp$ 上是 $a_c$，所以一拍之后那里是 $a'=a_c^2$；$b\le0$ 时 $a_c\ge h\ge0$。由 $W\preceq aI_2$ 与 $\delta\le h$，$0\preceq W_c=cW+(1-c)\operatorname{diag}(h,\delta)\preceq\bigl(ca+(1-c)h\bigr)I_2=a_cI_2$，所以一拍之后的块 $W_c^2\preceq a'I_2$。由 $a-\delta=d+\lvert b\rvert$，$g^2\le\lvert b\rvert(a-\delta)$ 给出 $b^2-g^2\ge-\lvert b\rvert d$，于是 $d'-(a+4b)d=(\delta+3\lvert b\rvert)d+3c^2(b^2-g^2)\ge\bigl(\delta+3(1-c^2)\lvert b\rvert\bigr)d\ge0$，$d'\ge0$。所以一拍之后仍在 $\mathcal G_2$ 里。$q$ 的界：取 $h=1$、$b=-\tilde b$（$0\le\tilde b\le\tfrac13$），于是 $a=1+\tilde b$、$\delta=q$，而 $4g^2\le\min\bigl(4\tilde b(1+\tilde b-q),\ (1-3\tilde b)q\bigr)$（前者是 $\mathcal G_2$ 的条件，后者是半正定）。展开得 $\delta'-qh'=-q(1-q)+c^2\bigl(4g^2(1-\tfrac q4)-3\tilde b^2q\bigr)$。$q\le4\tilde b$ 时用后者：$(1-3\tilde b)q(1-\tfrac q4)-3\tilde b^2q-q(1-q)=\tfrac34q(q-4\tilde b)(1+\tilde b)\le0$；$q>4\tilde b$ 时用前者：$4\tilde b(1+\tilde b-q)(1-\tfrac q4)-3\tilde b^2q-q(1-q)=(q-4\tilde b)(1+\tilde b)(q-1)\le0$。所以 $\delta'-qh'\le-(1-c^2)q(1-q)$；又 $h'=1+3c^2\tilde b^2+c^2g^2\le1+c^2(\tfrac13+\tfrac14)<2$，于是 $q'=\delta'/h'\le q-\tfrac12(1-c^2)q(1-q)$。$q$ 不增，所以第一拍之后每拍的因子都不超过 $1-\tfrac12(1-c^2)(1-q_1)$。$q=1$ 时 $g^2\le\lvert b\rvert(a-h)=b^2$，$d'=3c^2(b^2-g^2)$，所以 $g<\lvert b\rvert$ 时一拍之后 $q<1$；$g=\lvert b\rvert$ 是翻转的对称线（$b<0$）或 $I_5/5$（$b=0$）。

**$\mathcal G$ 有多大（手工推导）。** 设 $0<c<1$。由上面两条，$\mathcal G$ 前向不变，其中第二份不胜出，而不在两条线上的态只用带符号置换的门时第一份胜出。五槽族里：

1. $U<\tfrac15$ 的态在 $\mathcal G$ 里，而且不在两条线上，所以第一份胜出；这里 $U=\operatorname{Tr}D/\lambda_{\max}(\rho)$，同第 8 节。常数 $\tfrac15$ 不能改大：第 5 节的整体纯态 $\psi=(\mathbf 1,\ e_1)$ 的 $U=\tfrac15$，它在对称线上（$x=1$），第一份永远不胜出。
2. 权重之比不小于 $19$ 的态在 $\mathcal G$ 里。$19$ 对 $\mathcal G$ 本身是锐利的：$\mathcal G$ 之外的族内态的权重之比的上确界恰为 $19$，取不到（$\delta=1$、$b\uparrow-\tfrac14$、相干取满、$\chi\uparrow0$）。
3. 权重之比大于 $\hat\varrho(c)$ 的态第一份胜出，其中 $\hat\varrho(c)=\tfrac{16+9c}{4(1-c)}$（$0<c\le\tfrac16$），$\hat\varrho(c)=(1+3c)^2+3$（$\tfrac16\le c<1$）。两式在 $c=\tfrac16$ 都等于 $\tfrac{21}4$；$\hat\varrho$ 递增，$c\to0^+$ 时趋于 $4$，$c\to1^-$ 时趋于 $19$，所以对每个 $0<c<1$ 都有 $\hat\varrho(c)<19$。$\hat\varrho(c)$ 恰是 $\mathcal G_2$ 之外、一拍之后也不进入 $\mathcal G_1$ 的态的权重之比的上确界，取不到。

证明。第 1 条：$\lambda_{\max}(\rho)=\max(a,\lambda_W)$。若它是 $\lambda_W$，则 $5\delta<\lambda_W\le a+4b+\delta$，$4\delta<a+4b$，而 $a+4b\le4h$（$b\ge0$）或 $a+4b<h$（$b<0$），所以 $d>0$；把 $\upsilon$ 看成八维的向量 $\tfrac12\upsilon_1\mathbf 1+\upsilon_2e_1$，它是 $\rho$ 的最大本征向量，第 8 节「最大本征向量的份额」的 $\gamma_2\le U$ 就是 $\upsilon_2^2\le U<\tfrac15$；$4\delta<a+4b$ 排除了 $\lambda_W=\lambda_W^-$，所以 $\chi>0$，态在 $\mathcal G_1$ 里。若它是 $a>\lambda_W$，则 $W\preceq aI_2$，$b\le0$，由 $a+4b\ge0$ 得 $h\ge\tfrac34a>\delta$，态在 $\mathcal G_2$ 里。两种情形都有 $d>0$，而两条线上 $d=0$。第 2 条：设 $\delta<h$ 而态不在 $\mathcal G$ 里，即 $\lambda_W>a$ 且 $\chi<0$。由 $\chi<0$ 与半正定，$a+4b-\delta<3g\le\tfrac32\sqrt{(a+4b)\delta}$，所以 $a+4b<4\delta$；由 $(a+4b)-4b=a<\lambda_W\le a+4b+\delta$，$-4b<\delta$。于是 $h=(a+4b)-3b<\tfrac{19}4\delta$，权重之比 $4h/\delta<19$。第 3 条：设 $d>0$、$d+3c(b-g)\ge0$。由 $\chi'$ 的式子，一拍之后 $\chi'\ge0$；又 $d'>0$（$\lvert b\rvert\ge g$ 时由 $d'$ 的第一种写法，$d'\ge(h+\delta)d$；$g>\lvert b\rvert$ 时 $3c^2(b+g)(g-b)\le c(b+g)d$，而同 (i) 有 $0<b+g<h+\delta$，所以 $d'\ge\bigl(h+\delta-c(b+g)\bigr)d>0$），所以一拍之后态在 $\mathcal G_1$ 里且不在对称线上，此后第一份胜出。于是只需说明：$\delta<h$、不在 $\mathcal G_2$ 里而 $d+3c(b-g)<0$ 的态，权重之比小于 $\hat\varrho(c)$。以 $\delta=1$ 归一，记 $X=\sqrt{a+4b}$，则 $h=X^2-3b$。不在 $\mathcal G_2$ 里给出（同第 2 条）$-3b<\tfrac34$；$d+3c(b-g)<0$ 与 $2g\le X$ 给出 $X^2-1-3(1-c)b<3cg\le\tfrac32cX$，即 $-3b<\bigl(1+\tfrac32cX-X^2\bigr)/(1-c)$。所以 $h<\min\bigl(X^2+\tfrac34,\ \hat h(X)\bigr)$，$\hat h(X)=\bigl(1+\tfrac32cX-cX^2\bigr)/(1-c)$。前者随 $X$ 递增；后者是凹的，在 $X=\tfrac34$ 取最大值 $\bigl(1+\tfrac9{16}c\bigr)/(1-c)$；两者在 $X_0=\tfrac12(1+3c)$ 相等，$X<X_0$ 时前者较小，$X>X_0$ 时后者较小。所以 $c\ge\tfrac16$（$X_0\ge\tfrac34$）时 $h<X_0^2+\tfrac34$，$c<\tfrac16$ 时 $h<\bigl(1+\tfrac9{16}c\bigr)/(1-c)$；乘以 $4$ 即 $\hat\varrho(c)$，它取不到。它确是上确界：取 $\delta=1$、相干取满 $g=\tfrac12X$，$c\ge\tfrac16$ 时取 $X=X_0$、令 $-3b\uparrow\tfrac34$，$c<\tfrac16$ 时取 $X=\tfrac34$、令 $-3b\uparrow\tfrac{7+18c}{16(1-c)}$；相干取满时 $\lambda_W=X^2+1>a=X^2-4b$，所以这些态不在 $\mathcal G_2$ 里，而 $d+3c(b-g)<0$，一拍之后 $\chi'<0$，不在 $\mathcal G_1$ 里；它们的权重之比 $4(X^2-3b)$ 趋于 $\hat\varrho(c)$。本节的恒等式与一拍的不等式另有一套独立写成的程序核对过（符号恒等式，以及在 $b$ 的两种符号、包括各区域边界的态上的精确有理数一拍检验，没有违反）。

**族的临界比。** 记 $\varrho_{\mathrm{crit}}(c)$ 为五槽族里、只用带符号置换的门时第一份不胜出的态的权重之比的上确界。由陷阱区域，第 3 节第一张表的每一行给出 $\varrho_{\mathrm{crit}}(c)\ge\varrho_0$；由上一条，$0<c<1$ 时 $\varrho_{\mathrm{crit}}(c)\le\hat\varrho(c)<19$。两侧都只用已证的区域。**四分（手工推导）**：设 $0<c<1$，五槽族的态有 $h>0$，只用带符号置换的门，则轨道恰属下面四种之一：(1) 某一拍进入 $\mathcal G$，那时不在两条线上，此后第一份胜出；(2) 某一拍进入 $\mathfrak T$，那时不在两条线上，此后第二份胜出（第 3 节）；(3) 某一拍落到两条线之一上，此后权重之比恒为 $4$，两份都不胜出；(4) 永不进入 $\mathcal G\cup\mathfrak T$。四种互斥：$\mathcal G\cap\mathfrak T$ 恰是两条线（$\mathcal G_1\cap\mathfrak T$ 给出 $d=0$、$g=b\ge0$，$\mathcal G_2\cap\mathfrak T$ 给出 $\delta=h$、$g=-b$），两条线在一拍下不变，进入 $\mathfrak T$ 而不在线上之后一直不在线上（J.5.19 第 4 节陷阱定理证明的 (b)），进入 $\mathcal G$ 而不在线上之后 $q_n\to0$，都不再回到线上。所以只要轨道进入 $\mathcal G$ 或 $\mathfrak T$，$\varrho_{\mathrm{crit}}$ 就是“第一份胜出”与“第二份胜出”的分界。第 4 种不是空的（手工推导）：$b\ge0$、$g>0$ 而不在对称线上的态里，它恰是永远停在 $\{d>0,\ \chi<0\}$ 或永远停在 $\{d<0,\ \chi>0\}$ 的轨道，两类对每个 $0<c<1$ 都有，归一的态收敛到对称线上 $\Upsilon$ 的不动点而永不落到线上，权重之比趋于 $4$。其余不在对称线上的 $b\ge0$、$g>0$ 的态或进入 $\mathcal G_1$（第 1 种），或在有限拍内进入 $\mathfrak T$（第 2 种）。$g=0$ 与 $b<0$ 的情形以及全部证明见 [J.5.18](appendix-j-s05-s18-klein64-family-orbits.md#sec-klein64-family-orbits)。

| $c$ | 第 3 节的证书 $\varrho_0$ | $\varrho_{\mathrm{crit}}$（`NUM`，第 9 节） | $\hat\varrho(c)$ |
| --- | --- | --- | --- |
| $0.1$ | $4.0239526$ | $4.0239629$ | $4.69445$ |
| $0.3$ | $4.262311\ldots$ | $4.2627376$ | $6.61$ |
| $0.5$ | $5.125502\ldots$ | $5.1260150$ | $9.25$ |
| $0.6$ | $6.001319\ldots$ | $6.0019198$ | $10.84$ |
| $0.9$ | $11.905934\ldots$ | $11.907125$ | $16.69$ |
| $0.95$ | $14.251608\ldots$ | $14.253034$ | $17.8225$ |

$\hat\varrho$ 一列是精确值，只有 $c=0.1$ 一格是 $\tfrac{169}{36}$ 向上舍入。

**这说明什么、不说明什么（解释）。** 以上都是五槽族里、只用带符号置换的门的结论。在这个范围里，“$U<\tfrac15$ 就胜出”成立而且 $\tfrac15$ 锐利，这是第 10 节用 $U$ 说的最好门槛的猜想 $U_{\mathrm{best}}(c)=\tfrac15$ 在族里的类比；族的临界比对每个 $c<1$ 都小于 $19$。它们不给出 $r_{\mathrm{best}}(c)$ 或 $U_{\mathrm{best}}(c)$ 的界：这两个量要求对每一条门序列胜出，对手可以用半整型的门把态带出五槽族（带到扩展的五槽族里，那里有 $\mathcal G$ 的对应区域，门槛仍是 $\tfrac15$，而且条件可以放宽为第二份的最大本征值小于整个态最大本征值的 $\tfrac15$，见 [J.5.17](appendix-j-s05-s17-klein64-extended-family.md#sec-klein64-extended-family)），而对一般的态，$\mathcal G$ 的对应物还没有找到（第 9 节的族外搜索）。所以 $\hat\varrho(c)$ 只是 $\varrho_{\mathrm{crit}}(c)$ 的上界，$r_{\mathrm{best}}(c)$ 的上界仍是第 6 到 8 节的。

## 闭式下界

**一拍进入（手工推导）。** 对每个 $0<c\le1$，

$$
r_{\mathrm{best}}(c)\ \ge\ \varrho_1(c)=\tfrac12\Bigl(3c^2+\sqrt{9c^4+27c^2+64}\Bigr)=4+\tfrac{75}{32}c^2+\tfrac{1575}{8192}c^4-\tfrac{42525}{1048576}c^6+O(c^8).
$$

取 $h=1$、$b=\tfrac38\delta$、$4g^2=(1+3b)\delta$（相干取满），$\delta=\delta_*(c)$ 是 $(1+\tfrac{27}{64}c^2)\delta^2+\tfrac34c^2\delta-1=0$ 的正根：这个态的权重之比是 $4/\delta_*=\varrho_1(c)$，只用带符号置换的门时一拍就进入 $\mathfrak T$。一拍之后 $\delta_1=h_1$ 而 $g_1>b_1$（下面的证明给出 $P_-(c)>0$），所以它不在两条线上；$0<c<1$ 时由第 3 节的陷阱定理（这一定性结论是手工推导，证明见 J.5.19 第 4 节），此后第二份胜出，所以也有 $r_{\mathrm{as}}(c)\ge\varrho_1(c)$（第 10 节）。而且在五槽族里，一拍就进入 $\mathfrak T$ 的态的权重之比的最大值恰是 $\varrho_1(c)$。$c=1$ 时 $\delta_*=\tfrac8{13}$，$\varrho_1=\tfrac{13}2$。

证明。$\delta'-h'=\delta^2-1+3c^2(g^2-b^2)$，半正定给出 $g^2-b^2\le\tfrac14(1+3b)\delta-b^2$，右边在 $b=\tfrac38\delta$ 取最大值 $\tfrac14\delta+\tfrac9{64}\delta^2$（$\delta\le1$ 时这个 $b$ 在 $[-\tfrac13,1]$ 里）。所以对给定的 $\delta$，五槽族里有态一拍之后 $\delta'\ge h'$，当且仅当 $(1+\tfrac{27}{64}c^2)\delta^2+\tfrac34c^2\delta-1\ge0$，即 $\delta\ge\delta_*$；令 $r=4/\delta$，这等价于 $4r^2-12c^2r-(64+27c^2)\le0$，即 $r\le\varrho_1(c)$。$\delta'\ge h'$ 是进入 $\mathfrak T$ 的必要条件，这给出最大值的一侧。另一侧要在 $b=\tfrac38\delta$、相干取满处验证 $g'\ge\lvert b'\rvert$，下面对一切 $\delta>0$ 验证。此时 $b'=\tfrac{c\delta}{16}(9c\delta+4c+12)>0$，只需 $g'\ge b'$，即 $P_-(c)\ge0$；$P_-$ 对 $c$ 仿射，看两端。$P_-(0)=g(1+\delta)-\tfrac34\delta$，两项非负，平方之差是 $\tfrac{\delta}{32}(9\delta^3+26\delta^2+7\delta+8)>0$。$P_-(1)=g(1+\tfrac{17}8\delta)-(\delta+\tfrac9{16}\delta^2)$，平方之差是 $\tfrac{\delta}{2048}(7\delta+8)(279\delta^2+32\delta+64)>0$。

**与 $R_3$ 比较。** $\varrho_1(c)>4$ 对每个 $c>0$ 成立，所以下界 $4$ 在每个 $c>0$ 上都不是最好的。$R_3(c)$ 只在 $c\ge6\sqrt2-8\approx0.4853$ 时出现；在这一段上两者只交于一处，交点 $c=0.568957\ldots$ 是数值根；交点唯一是计算机辅助的证明：用区间算术核对 $R_3-\varrho_1$ 对 $c$ 的导数在 $6\sqrt2-8+10^{-9}\le c\le1$ 上处处为正，而在左端那一小段上 $R_3<4.1<\varrho_1$（依赖程序实现了区间算术，不是形式验证；只有一套实现），在它以下 $\varrho_1$ 较大、以上 $R_3$ 较大，例如 $c=0.5$ 时 $\varrho_1=4.5973>R_3=4.25$，$c=0.9$ 时 $\varrho_1=6.0050<R_3=7.2133$。下一节的证书在所列的每个 $c$ 上都超过两者。

**两拍进入（计算机辅助的证明）。** 对每个 $0<c\le1$，

$$
r_{\mathrm{best}}(c)\ \ge\ \underline\varrho(c)=4+\tfrac{75}{32}c^2+\tfrac{39975}{8192}c^4+\tfrac{225}{64}c^5-10c^6,
$$

所以 $0<c\le\tfrac{45}{128}$ 时 $r_{\mathrm{best}}(c)\ge4+\tfrac{75}{32}c^2+\tfrac{39975}{8192}c^4$（那里 $\tfrac{225}{64}c^5\ge10c^6$）。两拍把 $\varrho_1$ 的 $c^4$ 系数 $\tfrac{1575}{8192}$ 提到 $\tfrac{39975}{8192}=\tfrac{1575}{8192}+\tfrac{75}{16}$，并添上 $c^5$ 项；到 $c^5$ 为止的各项与第 6 节的上界 $\overline\varrho(c)$ 相同，与族的临界比的形式展开（第 9 节）也相同。取 $h=1$、$b=\tfrac38$（$a=\tfrac58$，$a+4b=\tfrac{17}8$）、相干取满 $g^2=\tfrac{17}{32}\delta$、$\delta=4/\underline\varrho(c)$：$0<c\le1$ 时 $\underline\varrho(c)>4$，所以 $0<\delta<1$，这是一个态，权重之比是 $\underline\varrho(c)$；只用带符号置换的门时它至多两拍进入 $\mathfrak T$，由第 1 节即得下界。下面证明里的 $Q_g>0$ 给出第二拍之后 $g_2>b_2>0$，它那时不在两条线上；$0<c<1$ 时由第 3 节的陷阱定理（这一定性结论是手工推导，证明见 J.5.19 第 4 节），此后第二份胜出，所以也有 $r_{\mathrm{as}}(c)\ge\underline\varrho(c)$（第 10 节）。在第 3 节表里的各个 $c$ 上，那里的证书都不低于它（$c=\tfrac1{10}$ 时是 $4.0239526$ 对 $4.0239506$，$c=\tfrac3{10}$ 时是 $4.262311$ 对 $4.2517165$）；它的用处是对每个 $c$ 成立，并与第 6 节的上界合起来定出 $r_{\mathrm{best}}(c)$ 到 $c^5$ 为止的展开。

证明。由第 1 节的一拍，第一拍之后 $h_1=1+\tfrac{27}{64}c^2+c^2g^2$，$b_1=c\bigl(\tfrac34+\tfrac9{32}c+cg^2\bigr)$，$g_1^2=c^2g^2\bigl(1+\tfrac98c+\delta\bigr)^2$，$\delta_1=\delta^2+4c^2g^2$；第二拍之后 $h_2=h_1^2+3c^2b_1^2+c^2g_1^2$，$b_2=c\bigl(2h_1b_1+2cb_1^2+cg_1^2\bigr)$，$g_2^2=c^2g_1^2(h_1+3cb_1+\delta_1)^2$，$\delta_2=\delta_1^2+4c^2g_1^2$。$g$、$g_1$、$g_2$ 与 $b_1$、$b_2$ 都为正，所以第二拍之后在 $\mathfrak T$ 里当且仅当 $g_2^2-b_2^2\ge0$ 且 $\delta_2-h_2=\delta_1^2-h_1^2+3c^2(g_1^2-b_1^2)\ge0$。代入 $g^2=\tfrac{17}{32}\delta$，两者都是 $(c,\delta)$ 的有理系数多项式；再代入 $\delta=4/\underline\varrho(c)$ 并乘以 $\underline\varrho(c)>0$ 的适当次幂，前者成为 $c^4Q_g(c)$，后者成为 $c^6Q_\delta(c)$：$Q_g$ 是 $50$ 次的，$Q_g(0)=102400$；$Q_\delta$ 是 $24$ 次的，$Q_\delta(0)=\tfrac{2382685}{4096}$。sympy 的精确实根隔离与斯图姆序列计数给出：$Q_\delta$ 在 $(0,1]$ 里没有根（最小的正根是 $1.156\ldots$），$Q_g$ 没有正根，所以两者在 $(0,1]$ 上都为正。$0<c\le\tfrac14$ 上另有初等的核对：常数项大于其余系数的绝对值按 $c^k$ 加权之和（对 $Q_\delta$ 到 $c\le0.258$，对 $Q_g$ 到 $c\le0.285$ 都成立），所用的系数来自上面的展开。

依赖：两套各自独立写成的实现，不是形式验证。第一套用 sympy 展开并做斯图姆计数；第二套另写了展开与斯图姆计数，得到的 $Q_g$、$Q_\delta$ 与第一套逐系数相同，并另用不经展开的区间算术直接在 $[\tfrac1{100},1]$ 上核对两个不等式；$(0,\tfrac1{100})$ 只由多项式的路线覆盖。另有两套不经多项式展开的程序，用有理数直接迭代两拍（$g$ 只以 $g^2$ 出现）：一套取 $c=\tfrac1{100},\ \tfrac1{20},\ \tfrac1{10},\ \tfrac15,\ \tfrac3{10},\ \tfrac12,\ 1$ 七个点，另一套取 $c=\tfrac k{200}$（$k=1,\dots,200$）与 $10^{-3},\ 10^{-4},\ 10^{-5},\ 10^{-6}$；在每个点上第二拍之后都在 $\mathfrak T$ 里（$c\ge\tfrac9{10}$ 的格点上第一拍之后就已在）。这只是有限个点上的核对。为什么取 $-10c^6$：把它换成 $-\kappa c^6$，则在 $\delta=4/\underline\varrho$ 处 $\delta_2-h_2=\bigl(\kappa-\tfrac{8103075}{1048576}\bigr)c^6-\tfrac{79875}{16384}c^7+O(c^8)$，所以对小 $c$ 只需 $\kappa>\tfrac{8103075}{1048576}=7.7276\ldots$；$\kappa=8$ 时相应的 $Q_\delta$ 在 $(0,1]$ 里有根（最小的是 $0.0611\ldots$），$\kappa=9$ 时两个不等式已在整个 $(0,1]$ 上成立，$\kappa=10$ 留出余量。

## 多拍的证书

**第一叶不胜出，第二叶胜出（计算机辅助的证明）。** 下表每一行是一个有理的初态（$h=1$），满足半正定的各条不等式；用有理数精确地迭代上面的一拍（每拍以公分母通分，只做整数的加法与乘法），第 $N$ 拍首次满足 $\delta\ge h$ 与 $g\ge\lvert b\rvert$。由陷阱区域，此后只用带符号置换的门时第一份不胜出，所以 $r_{\mathrm{best}}(c)\ge\varrho_0=4/\delta$。这一步只依赖陷阱区域与有理数的算术；每一行都由至少两套各自独立写成的程序核对，拍数一致。第 $N$ 拍的态不在两条线上（倒数第二列的 $\mathfrak P_N>0$，截断到三位有效数字）；由本节末的陷阱定理，再过 $n_*$ 拍（最后一列，用有理数核对 $\mathfrak m^{n_*}\mathfrak P_N>K_{\mathfrak T}$ 且 $n_*$ 最小）满足对调的判据，此后第二份胜出，所以权重领先 $\varrho_0$ 倍的一份以不小于 $2^{-(N+n_*)}$ 的概率输掉（概率的算法同第二张表），例如 $c=\tfrac12$ 时 $N+n_*=58$；$\mathfrak P_N$ 与 $n_*$ 也由两套各自独立写成的程序精确算出，结果一致。初始比都低于族的临界比（第 9 节，`NUM`），相对差不超过约万分之一。

| $c$ | $b$ | $g$ | $\delta$ | $\varrho_0=4/\delta$ | $N$ | $\mathfrak P_N$ | $n_*$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $\tfrac1{10}$ | $\tfrac{93343}{250000}$ | $\tfrac{3629304339}{5\cdot10^9}$ | $\tfrac{2\cdot10^7}{20119763}$ | $4.0239526$ | $2$ | $1.48\times10^{-5}$ | $82$ |
| $\tfrac15$ | $\tfrac{3527}{9554}$ | $\tfrac{11199}{15625}$ | $\tfrac{351220}{360219}$ | $4.102488\ldots$ | $3$ | $7.94\times10^{-4}$ | $59$ |
| $\tfrac3{10}$ | $\tfrac{801}{2228}$ | $\tfrac{174581}{250000}$ | $\tfrac{271052}{288827}$ | $4.262311\ldots$ | $4$ | $1.58\times10^{-3}$ | $55$ |
| $\tfrac{707}{2000}$ | $\tfrac{2143}{6137}$ | $\tfrac{170537}{250000}$ | $\tfrac{12980}{14279}$ | $4.400308\ldots$ | $6$ | $4.79\times10^{-3}$ | $49$ |
| $\tfrac25$ | $\tfrac{2151}{6437}$ | $\tfrac{331137}{500000}$ | $\tfrac{30816}{35173}$ | $4.565550\ldots$ | $7$ | $7.11\times10^{-3}$ | $47$ |
| $\tfrac12$ | $\tfrac{2359}{8853}$ | $\tfrac{148127}{250000}$ | $\tfrac{144316}{184923}$ | $5.125502\ldots$ | $9$ | $6.60\times10^{-3}$ | $49$ |
| $\tfrac35$ | $\tfrac{1511}{8530}$ | $\tfrac{505153}{10^6}$ | $\tfrac{360700}{541169}$ | $6.001319\ldots$ | $9$ | $2.33\times10^{-3}$ | $68$ |
| $\tfrac7{10}$ | $\tfrac{904}{9147}$ | $\tfrac{52873}{125000}$ | $\tfrac{323108}{585339}$ | $7.246357\ldots$ | $8$ | $9.49\times10^{-4}$ | $99$ |
| $\tfrac45$ | $\tfrac{186}{5245}$ | $\tfrac{174901}{500000}$ | $\tfrac{14984}{33871}$ | $9.041911\ldots$ | $7$ | $5.35\times10^{-4}$ | $159$ |
| $\tfrac9{10}$ | $-\tfrac{38}{2499}$ | $\tfrac{453}{1600}$ | $\tfrac{399424}{1188879}$ | $11.905934\ldots$ | $7$ | $3.88\times10^{-4}$ | $336$ |
| $\tfrac{19}{20}$ | $-\tfrac{190}{5227}$ | $\tfrac{250031}{10^6}$ | $\tfrac{392816}{1399565}$ | $14.251608\ldots$ | $8$ | $3.42\times10^{-4}$ | $707$ |

**第二叶确实胜出（计算机辅助的证明）。** J.5 结论 8 第 3 条在两份对调之后原样成立：它的证明只用到 $B=A^{1/2}KD^{1/2}$（$\lVert K\rVert\le1$）、$\operatorname{Tr}(B^{\!\top}B)\le\lambda_{\max}(A)\operatorname{Tr}D$、$\operatorname{Tr}\sigma^2\le(\operatorname{Tr}\sigma)^2$、$\lambda_{\max}(\sigma_A)\ge\tfrac14(1+3c)\lambda_{\max}(A)$、新块的最大本征值不小于 $\lambda_{\max}(\sigma_A)^2$ 与 $x\ge x_\lambda$，这些在 $A\leftrightarrow D$、$B\leftrightarrow B^{\!\top}$ 下逐字对称。所以 $\operatorname{Tr}A/\lambda_{\max}(D)<u_*$，或 $c<\sqrt{4/7}$ 而 $\operatorname{Tr}D/\operatorname{Tr}A>r_Q(c)$，都推出此后对每一条门序列是第二份胜出。五槽族里 $\lambda_{\max}(D)=\delta$，第一个判据是 $4h/\delta<u_*$。下表每一行是一个有理的初态（$h=1$），权重之比 $\varrho_0$ 比族的临界比低约 $1\%$；只用带符号置换的门，第 $N$ 拍满足 $4h/\delta<u_*$。前 $N$ 个门都是带符号置换的概率恰是 $2^{-N}$：门每拍独立均匀地抽取（J.5「两种接法」），$64$ 个里 $32$ 个是带符号置换；第一拍之前当拍的是轴的那一行（$\Gamma_0=I$），带符号置换的门不动它，半整型的门把它换走，所以“第 $1$ 到第 $N$ 拍当拍的都是轴的那一行”恰是这个事件。在这个事件上，第 $N$ 拍之后对调的判据成立，此后对每一条门序列都是较轻的第二份胜出。所以权重领先 $\varrho_0$ 倍的一份，以不小于 $2^{-N}$ 的概率输掉；例如 $c=\tfrac35$ 时领先 $5.94$ 倍的一份以不小于 $2^{-20}$ 的概率输掉。

| $c$ | $b$ | $g$ | $\delta$ | $\varrho_0=4/\delta$ | $N$ |
| --- | --- | --- | --- | --- | --- |
| $\tfrac15$ | $\tfrac{923}{2500}$ | $\tfrac{18008233}{25000000}$ | $\tfrac{1178540}{1196769}$ | $4.061869\ldots$ | $9$ |
| $\tfrac3{10}$ | $\tfrac{719}{2000}$ | $\tfrac{1754499}{2500000}$ | $\tfrac{3959744}{4177639}$ | $4.220110\ldots$ | $9$ |
| $\tfrac25$ | $\tfrac{1671}{5000}$ | $\tfrac{66559679}{10^8}$ | $\tfrac{896525}{1013151}$ | $4.520346\ldots$ | $10$ |
| $\tfrac12$ | $\tfrac{533}{2000}$ | $\tfrac{29774083}{50000000}$ | $\tfrac{273882}{347471}$ | $5.074754\ldots$ | $13$ |
| $\tfrac35$ | $\tfrac{1771}{10000}$ | $\tfrac{50765357}{10^8}$ | $\tfrac{963281}{1430930}$ | $5.941900\ldots$ | $20$ |
| $\tfrac7{10}$ | $\tfrac{247}{2500}$ | $\tfrac{21253983}{50000000}$ | $\tfrac{422264}{757395}$ | $7.174611\ldots$ | $31$ |
| $\tfrac45$ | $\tfrac{71}{2000}$ | $\tfrac{35156551}{10^8}$ | $\tfrac{1018472}{2279439}$ | $8.952387\ldots$ | $54$ |
| $\tfrac9{10}$ | $-\tfrac{19}{1250}$ | $\tfrac{14227027}{50000000}$ | $\tfrac{1105810}{3258837}$ | $11.788054\ldots$ | $122$ |

计算：轨道用端点为有理数的区间包住，每拍以 $h=1$ 归一，之后把端点向外舍入到 $2^{-600}$ 的格点；平方按端点的符号分情形，除法只除以正的区间；判据在整个区间上核对。终末 $\delta$ 的区间宽度不超过 $7\times10^{-116}$。依赖：对调的结论 8 第 3 条与有理区间运算的包含性质；也依赖程序实现了所述算法，不是形式验证。每一行都由至少两套各自独立写成的区间程序核对，$N$ 一致；$c=\tfrac3{10}$ 另用不舍入的精确迭代核对，同为第 $9$ 拍。$c\ge\tfrac35$ 时 $N$ 很大，概率的下界因此极小，但为正（解释：临界轨道在 $\mathfrak T$ 边界上的一个不动点旁离开得很慢，见第 9 节）。

**陷阱定理（手工推导；定量部分是计算机辅助的证明）。** 设 $0<c<1$，五槽族的态在 $\mathfrak T$ 里而不在两条线上（包括 $\delta=h$ 而 $g>\lvert b\rvert$ 的边界点）。只用带符号置换的门时第二份胜出。这一定性结论的手工证明在 [J.5.19](appendix-j-s05-s19-klein64-k-slot-family.md#sec-klein64-k-slot-family) 第 4 节（取 $k=4$；只用带符号置换的门时一拍就是那里的一拍，见第 1 节第 2 条；$h=0$ 时第一份的权重恒为零）；同一节的「带速率的陷阱定理」另给出速率（手工推导：在整个 $\mathfrak T$ 上一个势每拍至少乘以一个大于 $1$ 的倍率，到达给定的 $q$ 的拍数有显式上界）。下面用的是另一个势与另外的常数。定量地（计算机辅助的证明），记 $\mathfrak s=\delta-h$、$\mathfrak n=g^2-b^2$ 与

$$
\begin{aligned}
\mathfrak P&=\frac{\mathfrak s}{h}+\kappa_{\mathfrak T}(c)\,\frac{\mathfrak n}{h^2},\\
\kappa_{\mathfrak T}(c)&=\tfrac94c^2,\quad \mathfrak m(c)=\tfrac65\qquad\bigl(0<c\le\tfrac12\bigr),\\
\kappa_{\mathfrak T}(c)&=\tfrac34(4c-c^2-1),\quad \mathfrak m(c)=1+\tfrac25\eta\qquad\bigl(\tfrac12\le c<1\bigr).
\end{aligned}
$$

两段在 $c=\tfrac12$ 相接（$\kappa_{\mathfrak T}=\tfrac9{16}$，$\mathfrak m=\tfrac65$）；$4c-c^2-1$ 的根是 $2\pm\sqrt3$，所以 $\kappa_{\mathfrak T}(c)>0$。$\mathfrak T$ 里每个 $h>0$ 的态一拍之后 $\mathfrak P'\ge\mathfrak m(c)\,\mathfrak P$（$\mathfrak P'$ 是一拍之后的态的 $\mathfrak P$）。$\mathfrak T$ 里 $0\le\mathfrak P\le(1+\kappa_{\mathfrak T})q-1$，而 $\mathfrak P=0$ 恰在两条线上，所以不在线上的态有 $q_n\ge(\mathfrak m^n\mathfrak P_0+1)/(1+\kappa_{\mathfrak T})$，第 $n$ 拍满足对调的判据 $4/q_n<u_*$，只要 $n\ge n_*$：

$$
n_*=\Bigl\lfloor\frac{\ln(K_{\mathfrak T}/\mathfrak P_0)}{\ln\mathfrak m}\Bigr\rfloor+1,\qquad K_{\mathfrak T}(c)=\frac{4(1+\kappa_{\mathfrak T})}{u_*}-1,
$$

$\mathfrak P_0>K_{\mathfrak T}$ 时取 $n_*=0$。此后由对调的结论 8 第 3 条，对每一条门序列都是第二份胜出；前 $n_*$ 拍都用带符号置换的门的概率是 $2^{-n_*}$（同第二张表），所以第一份以正概率输掉。$\tfrac12\le c<1$ 时 $\ln\mathfrak m\ge2\eta/(5+2\eta)$，所以 $\mathfrak P_0\le K_{\mathfrak T}$ 时 $n_*\le1+\tfrac{5+2\eta}{2\eta}\ln(K_{\mathfrak T}/\mathfrak P_0)$；例如 $K_{\mathfrak T}(\tfrac12)=\tfrac{391}9=43.444\ldots$，$K_{\mathfrak T}(0.9)=204.369\ldots$，$K_{\mathfrak T}(0.99)=2004.488\ldots$。第一张表的末两列就是这样得到的。

证明（骨架）。一拍对 $(h,b,g,\delta)$ 二次齐次，$\mathfrak P$ 零次齐次，取 $h=1$，于是 $-\tfrac13\le b\le1$。半正定 $4g^2\le(1+3b)\delta$ 写成 $4\mathfrak n\le(1+3b)\mathfrak s+(1-b)(1+4b)$；它给出 $\mathfrak n\le\tfrac14(1+3b)q-b^2\le q$（两者之差是 $\tfrac34(1-b)q+b^2\ge0$），所以 $\mathfrak P\le(1+\kappa_{\mathfrak T})q-1$；$\mathfrak P=0$ 当且仅当 $\mathfrak s=\mathfrak n=0$，即 $\delta=h$、$g=\lvert b\rvert$。由第 1 节的一拍与 $g'\mp b'=c\,P_\mp(c)$（未归一），

$$
\mathfrak s'=\mathfrak s(\mathfrak s+2)+3c^2\mathfrak n,\qquad \mathfrak n'=c^2P_-(c)P_+(c)=c^2\Bigl(\mathfrak n\bigl((2+2cb)^2-c^2g^2\bigr)+g^2\mathfrak s\bigl(2(2+3cb)+\mathfrak s\bigr)\Bigr).
$$

要证的是 $\mathfrak R=h'\mathfrak s'+\kappa_{\mathfrak T}\mathfrak n'-\mathfrak m\,h'^2(\mathfrak s+\kappa_{\mathfrak T}\mathfrak n)\ge0$（它等于 $h'^2(\mathfrak P'-\mathfrak m\mathfrak P)$，而 $h'\ge1$）。代入上式得 $\mathfrak R=\mathfrak s\,\mathfrak R_1+\mathfrak n\,\mathfrak R_2$：$h'=1+3c^2b^2+c^2g^2$ 与 $\mathfrak R_2$ 只依赖 $(b,\mathfrak n)$，$\mathfrak R_1$ 对 $\mathfrak s$ 是一次的。所以固定 $(b,\mathfrak n)$ 时 $\mathfrak R$ 是 $\mathfrak s$ 的二次式，$\mathfrak s^2$ 的系数 $h'+\kappa_{\mathfrak T}c^2g^2>0$，$\mathfrak R$ 对 $\mathfrak s$ 凸；由 $1+3b>0$，$\mathfrak s$ 的范围是一条射线。凸函数不低于它在射线端点处的切线，所以只需在端点上证 $\mathfrak R\ge0$ 与 $\partial_{\mathfrak s}\mathfrak R\ge0$（固定 $(b,g)$ 对 $\delta$ 求导）。端点分三片，覆盖 $\mathfrak T$ 里全部的 $(b,\mathfrak n)$：第一片 $-\tfrac14\le b\le1$、$0\le4\mathfrak n\le(1-b)(1+4b)$，端点 $\mathfrak s=0$，那里 $\mathfrak R=\mathfrak n\,\mathfrak R_2$，$\mathfrak R\ge0$ 化为 $\mathfrak R_2\ge0$；第二片 $-\tfrac14\le b\le1$、半正定取等 $4\mathfrak n=(1+3b)\mathfrak s+(1-b)(1+4b)$、$\mathfrak s\ge0$；窄条 $-\tfrac13<b<-\tfrac14$，那里 $(1-b)(1+4b)<0$，每个 $\mathfrak n\ge0$ 的端点都在半正定取等处，$\mathfrak s>0$。$b=-\tfrac13$ 时半正定迫使 $g=0<\lvert b\rvert$，不在 $\mathfrak T$ 里。

**证书（计算机辅助的证明）。** 保留率分成两个闭区间 $0\le c\le\tfrac12$ 与 $\tfrac12\le c\le1$，各有三片上的六个多项式不等式，共十二个。两套程序把有界的变量换成 $[0,\infty)$ 上的变量（下表），乘上一个在区域上恒正的分母，得到的十二个多项式各有 $75$ 到 $202$ 项，每个系数都是非负的有理数，所以在非负象限上非负；半开区间的端点由连续性得到。下表的字母只在本表有效。

| 量 | 换元 | 覆盖 |
| --- | --- | --- |
| $\tfrac12\le c\le1$ 段的 $\eta$ | $\eta=\dfrac{w}{2(1+w)}$ | $0\le\eta<\tfrac12$ |
| $0\le c\le\tfrac12$ 段的 $c$ | $c=\dfrac{w}{2(1+w)}$ | $0\le c<\tfrac12$ |
| 第一、二片的 $b$ | $b=1-\dfrac{5v}{4(1+v)}$ | $-\tfrac14<b\le1$ |
| 窄条的 $b$ | $b=-\tfrac14-\dfrac{v}{12(1+v)}$ | $-\tfrac13<b\le-\tfrac14$ |
| 第一片的 $\mathfrak n$ | $4\mathfrak n=\dfrac{z}{1+z}(1-b)(1+4b)$ | 上限以下；上限属于第二片 |
| 第二片的 $\mathfrak n$ | $4\mathfrak n=(1+3b)\mathfrak s+(1-b)(1+4b)$ | 取等的面，$\mathfrak s\ge0$ |
| 窄条的 $\mathfrak s$ | $\mathfrak s=f-\dfrac{(1-b)(1+4b)}{1+3b}$ | $f=4\mathfrak n/(1+3b)\ge0$（半正定取等） |

三套各自独立写成的程序都通过。第一套用 sympy 展开，核对换元前后的恒等式与分母的符号，再检查系数；第二套用自写的有理系数多项式类，项数与第一套逐个相同，并在随机的有理点上核对换元的实现，没有失配；第三套由一拍直接构造多项式，窄条改用 $1+3b$ 与半正定取等解出的 $\delta$ 作参数，用整数算术的区间换元加二分，并另做相反方向的换元加强制等分，检验的是另一组多项式。对陷阱定理的常数做的五种改坏都被第三套的正向证明拒绝（前四种也被反向的拒绝），而且各有一个精确的有理反例态（$h=1$），一拍之后真的违反不等式，所以拒绝不是方法太弱造成的：

| 改法 | 反例态 $(b,g,\delta)$ | 一拍的 $\mathfrak P'/(\mathfrak m\mathfrak P)$（向上舍入） |
| --- | --- | --- |
| $\tfrac12\le c<1$ 段的 $\mathfrak m$ 改成 $1+\tfrac12\eta$ | $c=\tfrac9{10}$：$(1,1,1+10^{-8})$ | $0.99075$ |
| $0<c\le\tfrac12$ 段的 $\mathfrak m$ 改成 $\tfrac54$ | $c=\tfrac12$：$(\tfrac{99999}{10^5},\tfrac{999993}{10^6},1)$ | $0.97085$ |
| $c=\tfrac9{10}$，$\kappa_{\mathfrak T}$ 改成 $3$ | $(\tfrac{99999}{10^5},\tfrac{999993}{10^6},1)$ | $0.77420$ |
| $c=\tfrac9{10}$，$\kappa_{\mathfrak T}$ 改成 $\tfrac1{10}$ | $(1,1,1+10^{-8})$ | $0.49428$ |
| $c=\tfrac{99}{100}$，$\mathfrak m$ 改成 $1+0.45\eta$ | $(1,1,1+10^{-8})$ | $0.99951$ |

依赖：上面的手工化简（递推、凸性与三片覆盖），以及程序正确实现了多项式展开与换元；算术只用精确的有理数，不用浮点，不是形式验证。

**常数能有多好（手工推导，另有符号展开）。** 把 $\mathfrak P$ 里的 $\kappa_{\mathfrak T}$ 换成任何正数，得到一族势函数。沿逼近 $\psi$ 的两条路径，即 $(b,g,\delta)=(1,1,1+t)$（$h=1$，$t\downarrow0$）与 $\mathfrak s=0$ 上先令 $\mathfrak n\to0$ 再令 $b\to1$，一拍的比值 $\mathfrak P'/\mathfrak P$ 的极限一个随这个正数增、一个随它减，所以对这一族里的每个势函数，每拍的倍数都不超过两者相等时的值 $\bar{\mathfrak m}(c)=1+\tfrac25\eta+\tfrac2{25}\eta^2+O(\eta^3)$；$\mathfrak m(c)$ 的一阶系数 $\tfrac25$ 不能改大。

**$c<\tfrac12$ 时的另一个证明与 $\mathfrak P$ 的适用范围（手工推导；反例是精确的有理运算）。** $0<c<\tfrac12$ 时不用计算机也能证：取 $h=1$，$q'-q$ 的分子减去 $(\delta-1)(\delta-4c^2g^2)$ 是 $3c^2\delta\mathfrak n\ge0$；又 $g^2\le\delta$ 给出 $\delta-4c^2g^2\ge\delta(1-4c^2)$，$b^2\le g^2\le\delta$ 给出 $h'\le1+4c^2\delta$，所以 $q'-q\ge\varphi(q)$，$\varphi(q)=(q-1)q(1-4c^2)/(1+4c^2q)$ 在 $q>1$ 时为正、在 $q\ge1$ 上递增；$q$ 不减，由此 $q$ 每拍至少增加 $\varphi(q_0)$，而 $\delta=h$ 的边界点一拍之后 $\mathfrak s'=3c^2\mathfrak n>0$。$c=\tfrac12$ 时 $\varphi\equiv0$，这条论证不给出增量；$c>\tfrac12$ 时 $q$ 确实可以下降：$(b,g,\delta)=(1,1,1+t)$ 而 $0<t<4c^2-1$ 时，$q'-q$ 的分子是 $t(1+t-4c^2)<0$（另见第 9 节），所以 $c>\tfrac12$ 时 $q$ 不单调，$c\ge\tfrac12$ 时要每拍的倍率须用 $\mathfrak P$，不能只看 $q$。$\mathfrak P$ 的增长只对 $\mathfrak T$ 证明，在 $\mathfrak T$ 之外不一定成立：$c=\tfrac12$ 时态 $(b,g,\delta)=(\tfrac{857}{961},\tfrac{156}{631},\tfrac{414}{293})$（$h=1$）有 $\delta>h$、$g<b$、$\mathfrak P>0$，一拍之后 $\mathfrak P'<0$，所以 $\{\mathfrak P>0\}$ 不前向不变，$\mathfrak P$ 不是全局的势函数。

## 保留率趋于一

**$\liminf_{c\to1^-}r_{\mathrm{best}}(c)\ge19$（手工推导）。** 对每个 $\varrho<19$ 有 $c_0<1$，使 $c\in(c_0,1)$ 时 $r_{\mathrm{best}}(c)\ge\varrho$。这是 $\lim_{c\to1^-}r_{\mathrm{best}}(c)=19$ 的一半；另一半，上极限不超过 $19$，由第 8 节的最大本征值势给出。这里构造的态其实第二份胜出，所以同样有 $\lim_{c\to1^-}r_{\mathrm{as}}(c)=19$（用到第 3 节陷阱定理的定性结论，它的手工证明在 J.5.19 第 4 节；第 10 节）。

证明。取 $\delta>0$、$\lambda=a+4b$ 使 $R=\lambda/\delta<4$，取 $a=(1-\theta)(\lambda+\delta)$（$0<\theta<1$），相干取满 $4g^2=\lambda\delta$。这是五槽族里的态，权重之比是 $(3a+\lambda)/\delta=3(1-\theta)(R+1)+R$；令 $\theta\to0$、$R\to4$，它趋于 $19$。$c=1$ 时 $D_\eta$ 是恒等，一拍是 $\rho\mapsto\rho^2/\operatorname{Tr}\rho^2$。这个态的本征值是 $a$（三重，本征空间是第一叶里与 $\mathbf 1$ 正交的方向）、$\lambda+\delta$（本征向量正比于 $(\tfrac12\sqrt\lambda\,\mathbf 1,\ \sqrt\delta\,e_1)$）与 $0$；$a<\lambda+\delta$，所以轨道收敛到这个本征向量的纯态。它在五槽族里是 $a=0$、$b=h$、$g/h=2/\sqrt R$、$\delta/h=4/R$，落在开集 $\{\delta>h,\ g>\lvert b\rvert\}$ 里（两个不等式都等价于 $R<4$）。所以有有限的 $n$，使 $c=1$ 时第 $n$ 拍的像（以 $h=1$ 归一）在这个开集里。$n$ 拍的映射是多项式除以正的 $h$，对 $c$ 连续，所以 $c$ 足够接近 $1$ 时第 $n$ 拍的像也在这个开集里，从而在 $\mathfrak T$ 里；由陷阱区域，第一份不胜出。这个开集里 $\mathfrak s>0$、$\mathfrak n>0$，态不在两条线上，所以 $c<1$ 时由第 3 节的陷阱定理，此后第二份胜出，领先的一份以正概率输掉；于是 $\liminf_{c\to1^-}r_{\mathrm{as}}(c)\ge19$，与 $r_{\mathrm{as}}\le r_{\mathrm{best}}$ 和上极限合起来得 $\lim_{c\to1^-}r_{\mathrm{as}}(c)=19$。

例：$\varrho=15$，取 $\delta=1$、$\lambda=\tfrac{361}{100}$、$g=\tfrac{19}{20}$、$a=\tfrac{1139}{300}$、$b=-\tfrac7{150}$（$h=\tfrac{15}4$，$a/(\lambda+\delta)\approx0.824$）。$c=1$ 时第 $5$ 拍首次进入那个开集。用精确的有理运算，$c=0.98,\ 0.99,\ 0.999$ 时第 $5$ 拍在 $\mathfrak T$ 里，$c=0.97$ 时前 $9$ 拍都不在。这只是在有限个 $c$ 上的核对；对整个区间 $(c_0,1)$ 成立靠的是上面的连续性论证，它只给出 $c_0$ 的存在，不给出它的值。

**与 $c=1$ 的关系（解释）。** $c=1$ 时 $r_{\mathrm{best}}=\infty$（J.5 结论 8 第 3 条：纯态在 $\Theta$ 下不变，权重之比永远不变）。这与 $c<1$ 时的有限的界并不矛盾：$c$ 接近 $1$ 时纯态每拍只被去相干改变 $O(1-c)$，胜负要经过很多拍才分出，这个时间尺度在 $c=1$ 处发散，所以 $r_{\mathrm{best}}$ 在 $c=1$ 处不连续。数值上族的临界比也随 $c\to1^-$ 趋于 $19$（第 9 节），与 $\lim_{c\to1^-}r_{\mathrm{best}}(c)=19$ 一致。逼近 $19$ 的速率见 [J.5.15](appendix-j-s05-s15-klein64-rate-near-one.md#sec-klein64-rate-near-one)：$c\to1^-$ 时 $r_{\mathrm{best}}(c)=19-24(1-c)\log_2\tfrac1{1-c}+O(1-c)$。

## 用 $u$ 说的门槛

记 $u$ 的最好门槛为使“$u_0$ 小于它的一份对每一条门序列都胜出”成立的数的上确界；J.5 结论 8 第 3 条说它不低于 $u_*$，$c<\sqrt{4/7}$ 时也不低于 $1/r_Q(c)$。

**最好门槛不超过 $\tfrac14$（手工推导）。** 对每个 $0<c\le1$ 都如此。例子是整体纯态 $\psi=(\mathbf 1,\ e_1)$，即 $A=J_4$、$D=e_1e_1^{\!\top}$、$B=\mathbf 1e_1^{\!\top}$（五槽族的 $a=0$、$b=g=\delta=h=1$）：$u=\delta/\lambda_{\max}(A)=\tfrac14$，权重之比 $4$，在 $\mathfrak T$ 里（一拍之后 $\delta'=h'=1+4c^2$，$g'=b'$），所以只用带符号置换的门时第一份不胜出；门槛若大于 $\tfrac14$，这个态就必须胜出，矛盾。另一方面，在五槽族里一拍就进入 $\mathfrak T$ 的态都有 $u\ge\tfrac14$，等号只在 $b=h$ 取到。这一条只说一拍就进入的态；多拍才进入的态的 $u$ 能否更小只有数值（第 9 节），它不给出最好门槛的下界。

证明后一条。取 $h=1$。设 $b\ge0$，记 $\lambda=1+3b\in[1,4]$（这时它是 $\lambda_{\max}(A)$）。相干取满时进入条件 $\delta'\ge h'$ 是 $\delta^2-1+3c^2\bigl(\tfrac14\lambda\delta-b^2\bigr)\ge0$，左边对 $\delta$ 递增；在 $\delta=\lambda/4$ 处它等于 $F(\lambda)=\tfrac1{16}(1+3c^2)\lambda^2-1-\tfrac13c^2(\lambda-1)^2$。$F(0)=-1-\tfrac13c^2<0$，$F(4)=0$，$F'(4)=\tfrac12(1-c^2)\ge0$；$F$ 是二次式，凸时 $F\le\max(F(0),F(4))=0$，凹时由 $F'(4)\ge0$ 它在 $[0,4]$ 上递增，也有 $F\le0$，并且两种情形都在 $[0,4)$ 上严格小于零。所以 $\lambda<4$ 时进入要求 $\delta>\lambda/4$，即 $u=\delta/\lambda>\tfrac14$；$\lambda=4$（$b=1$）时 $u\ge\tfrac14$。设 $b<0$：这时 $\lambda_{\max}(A)=1-b\le\tfrac43$，而 $g^2-b^2\le\tfrac14(1+3b)\delta\le\tfrac14\delta$，进入要求 $\delta^2+\tfrac34c^2\delta-1\ge0$；它的正根随 $c$ 递减，$c=1$ 时是 $0.6930\ldots$，所以 $\delta\ge0.693$，$u\ge0.693\cdot\tfrac34>\tfrac14$。

**$c\to1^-$ 时趋于 $\tfrac15$（手工推导）。** 第 4 节的态里 $A$ 的本征值是 $a$ 与 $\lambda$，$\theta<1/(R+1)$ 时 $a>\lambda$，所以 $u_0=\delta/a=1/\bigl((1-\theta)(R+1)\bigr)$；令 $\theta\to0$、$R\to4$，它趋于 $\tfrac15$。由第 4 节的连续性论证，对每个 $u>\tfrac15$ 有 $c_0<1$，使 $c\in(c_0,1)$ 时有 $u_0<u$ 的态第一份不胜出（它其实第二份胜出，以正概率输掉；这一句用到第 3 节陷阱定理的定性结论，它的手工证明在 J.5.19 第 4 节），最好门槛因此不超过 $u$。所以 $c\to1^-$ 时最好门槛的上极限不超过 $\tfrac15$；同第 4 节，这不给出 $c_0$ 的值。第 8 节的 $U=\operatorname{Tr}D/\lambda_{\max}(\rho)$ 与 $u$ 不是同一个量：$u_0$ 的分母是较重一份的 $\lambda_{\max}(A)$，$U$ 的分母是整个八维的态的 $\lambda_{\max}(\rho)$；$\lambda_{\max}(A)\le\lambda_{\max}(\rho)$，所以 $U_0\le u_0$。于是 $u_0<U_c(c)$ 推出 $U_0<U_c(c)$，第一份胜出：$u$ 的最好门槛不低于 $U_c(c)$，而 $U_c(c)\to\tfrac15$，所以 $c\to1^-$ 时它趋于 $\tfrac15$。$U$ 自己的最好门槛夹在 $U_c(c)$ 与 $\tfrac15$ 之间（第 8 节推论第 4 条）。

| $c$ | 仅由 J.5 得到的上界 | 本页的上界 | 仅由 J.5 得到的下界 $\max(u_*,1/r_Q)$ | 加上第 6、7、8 节 |
| --- | --- | --- | --- | --- |
| $0.1$ | $1$ | $\tfrac14$ | $0.24705\ldots$ | $0.24850\ldots$ |
| $0.3$ | $1$ | $\tfrac14$ | $0.22229\ldots$ | $0.23226\ldots$ |
| $0.5$ | $0.667$ | $\tfrac14$ | $0.16515\ldots$ | $0.16762\ldots$ |
| $0.6$ | $0.545$ | $\tfrac14$ | $0.13$ | $0.16157\ldots$ |
| $0.8$ | $0.449$ | $\tfrac14$ | $0.0825$ | $0.18257\ldots$ |
| $0.9$ | $0.384$ | $\tfrac14$ | $0.045625$ | $0.19166\ldots$ |

仅由 J.5 得到的上界：$c<6\sqrt2-8$ 时是对称的永远等权的族给出的 $1$，在其余四个 $c$ 是 $R_3$ 的闭合帧的 $u$。最后一列：$\lambda_{\max}(A)\le\operatorname{Tr}A$ 给出 $u\ge\operatorname{Tr}D/\operatorname{Tr}A$，所以 $u_0$ 小于本页上界的倒数就推出权重之比大于这个上界，于是胜出；$c=0.1$ 一行用第 6 节的 $\overline\varrho(0.1)=4.0240470\ldots$（手工推导），$c=0.3,\ 0.5$ 两行用第 7 节的 $r_{\mathrm{cmp}}(c)$，带着那里的计算机辅助的证明。$c=0.6,\ 0.8,\ 0.9$ 的三行是第 8 节的 $U_c(c)$（截断）：$U_0\le u_0<U_c(c)$ 推出第一份胜出。

## 上界：小保留率

**结论（手工推导）。** 设 $0<c\le\tfrac1{10}$。权重之比大于

$$
\overline\varrho(c)=4+\tfrac{75}{32}c^2+\tfrac{39975}{8192}c^4+\tfrac{225}{64}c^5+86.4\,c^6
$$

的一份对每一条门序列都胜出，所以 $r_{\mathrm{best}}(c)\le\overline\varrho(c)$。证明里的恒等式另用计算机代数核对；「第一拍」的各个常数另用精确有理数在 $c$、$\varepsilon$（$\varepsilon=\tfrac s4$，见「第一拍」）的有理网格上逐条核对，并有覆盖整个参数盒 $0\le c\le\tfrac1{10}$、$0\le\varepsilon\le\tfrac1{80}$ 的精确的伯恩斯坦证书；证明本身不依赖这些核对。$c=\tfrac1{10}$ 时 $\overline\varrho=\tfrac{41206241611}{10240000000}=4.0240470\ldots$，比第 7 节在这一点的 $4.02459$ 小，而 $r_Q(0.1)=4.04769$；在 $0<c\le\tfrac1{10}$ 上它处处小于 $r_Q(c)$，因为下面的常数 (ii) 给出 $r_Q(c)-4>\tfrac{75}{16}c^2$（$r_Q$ 的二次项正好是这里的两倍），而 $\tfrac{75}{32}+\tfrac{39975}{8192}c^2+\tfrac{225}{64}c^3+86.4c^4\le2.405<\tfrac{75}{16}$。

**与两拍下界合起来（上界一侧手工推导，下界一侧是第 2 节的计算机辅助的证明）。** $0<c\le\tfrac1{10}$ 时

$$
-10c^6\ \le\ r_{\mathrm{best}}(c)-\Bigl(4+\tfrac{75}{32}c^2+\tfrac{39975}{8192}c^4+\tfrac{225}{64}c^5\Bigr)\ \le\ 86.4\,c^6 .
$$

所以 $r_{\mathrm{best}}(c)$ 到 $c^5$ 为止的展开已经定出：$r_{\mathrm{best}}(c)=4+\tfrac{75}{32}c^2+\tfrac{39975}{8192}c^4+\tfrac{225}{64}c^5+O(c^6)$，$c^4$、$c^5$ 的系数分别是 $\tfrac{39975}{8192}$ 与 $\tfrac{225}{64}$；余项除以 $c^6$ 只知道夹在 $-10$ 与 $86.4$ 之间（第 10 节）。$c=\tfrac1{10}$ 时，连同第 3 节的证书，$4.0239526\le r_{\mathrm{best}}\le4.0240471$。

**族的临界比（左边由定义得出；右边用本节的上界与第 2 节的计算机辅助的证明）。** $0<c\le\tfrac1{10}$ 时 $0\le r_{\mathrm{best}}(c)-\varrho_{\mathrm{crit}}(c)\le96.4\,c^6$，所以 $\varrho_{\mathrm{crit}}(c)$ 到 $c^5$ 为止的展开与 $r_{\mathrm{best}}(c)$ 的相同：第 9 节形式展开里到 $c^5$ 为止的各项由此得到证明，$c^6$ 及以后的系数仍只是形式展开。左边：$r_{\mathrm{best}}$ 是下确界，能用的 $r$ 向上封闭，所以比值大于 $r_{\mathrm{best}}(c)$ 的态对每一条门序列都胜出，全用带符号置换的门的序列也在其中，于是五槽族里第一份不胜出的态的比值都不超过 $r_{\mathrm{best}}(c)$。右边：第 2 节「两拍进入」用的态（$h=1$、$b=\tfrac38$、$g^2=\tfrac{17}{32}\delta$、$\delta=4/\underline\varrho(c)$，半正定的第三个条件取等）在五槽族里，只用带符号置换的门时第一份不胜出，所以 $\varrho_{\mathrm{crit}}(c)\ge\underline\varrho(c)$；而 $\overline\varrho(c)-\underline\varrho(c)=96.4c^6$。

**记号与一拍的界。** 以 $\operatorname{Tr}D=1$ 归一（权重之比与下面各量都与整体的正因子无关）。记 $r=\operatorname{Tr}A$，$s=r-4$，$\lambda=\lambda_{\max}(A)$，$\beta=\operatorname{Tr}(BB^{\!\top})$；门 $G$ 之后记 $M=GAG^{\!\top}$，$m=\max_iM_{ii}$，$\sigma_A=D_\eta(M)$，$\sigma_D$、$x$、$y$ 同 J.5 结论 8；对角元的最大值不小于平均值、不超过最大本征值，所以 $\tfrac r4\le m\le\lambda$；记 $\hat\lambda=\lambda-\tfrac r4$、$\hat m=m-\tfrac r4$，于是 $0\le\hat m\le\hat\lambda\le\tfrac34r$。一拍之后（跟着换叶，未归一）第一份的迹是 $N_1=x+c^2\beta$，第二份的是 $y+c^2\beta$，跨叶块是 $B_1=c(\sigma_A\tilde B+\tilde B\sigma_D)$，$\tilde B=GBG^{\!\top}$（结论 8 第 1 条的证明）。以 $\operatorname{Tr}D=1$ 重新归一之后

$$
r'=N_1\,\nu,\qquad \beta'=\lVert B_1\rVert_{\mathrm F}^2\,\nu^2,\qquad \nu=\frac1{y+c^2\beta}.
$$

用到的界如下，每一条对每一个态、每一个 $4\times4$ 正交矩阵 $G$ 成立，所以对 $64$ 个门的每一个都成立。

1. (a) $x\ge\tfrac14r^2+\tfrac43c^2(\lambda-\tfrac r4)^2$：这就是结论 8 第 3 条证明里的 $x_\lambda$，因为 $\lambda^2+\tfrac13(r-\lambda)^2-\tfrac14r^2=\tfrac43(\lambda-\tfrac r4)^2$。
2. (b) $\beta\le\lambda$：结论 8 第 2 条证明里的 $\operatorname{Tr}(BB^{\!\top})\le\lambda_{\max}(A)\operatorname{Tr}D$。
3. (c) $y\le1$：$\operatorname{Tr}\sigma_D=1$，$\sigma_D\succeq0$。
4. (d) $\beta'\le c^2\mathfrak w^2\beta\,\nu^2$，$\mathfrak w=c\lambda+(1-c)m+1\le\lambda+1$：$\lVert PQ\rVert_{\mathrm F}\le\lVert P\rVert\,\lVert Q\rVert_{\mathrm F}$ 给出 $\lVert B_1\rVert_{\mathrm F}\le c\bigl(\lambda_{\max}(\sigma_A)+\lambda_{\max}(\sigma_D)\bigr)\lVert B\rVert_{\mathrm F}$，再用 (g) 与 $\lambda_{\max}(\sigma_D)\le\operatorname{Tr}\sigma_D=1$。
5. (e) $c<\sqrt{4/7}$ 时，权重之比大于 $r_Q(c)$ 的一份此后对每一条门序列都胜出，而且比值每拍至少乘以一个固定的大于一的数（结论 8 第 3 条第二个条件）。
6. (f) $x\ge\underline x=c^2\Psi_r(\lambda)+(1-c^2)\Psi_r(m)$，$\Psi_r(t)=t^2+\tfrac13(r-t)^2=\tfrac14r^2+\tfrac43(t-\tfrac r4)^2$：结论 8 第 1 条的证明里 $x=c^2\operatorname{Tr}M^2+(1-c^2)\sum_iM_{ii}^2$；$M$ 的本征值和为 $r$、最大为 $\lambda$，其余三个的平方和不小于 $\tfrac13(r-\lambda)^2$，对角元同理。(f) 加强了 (a)。
7. (g) $\lambda_{\max}(\sigma_A)\le c\lambda+(1-c)m\le\lambda$：$\sigma_A=cM+(1-c)\operatorname{diag}M$，$\lambda_{\max}$ 次可加，$\lambda_{\max}(\operatorname{diag}M)=m$。
8. (h) 设 $\lambda>\tfrac r2$，$\mathbf f$ 是 $M$ 的属于 $\lambda$ 的单位本征向量，$\beta_{\mathbf f}=\mathbf f^{\!\top}\tilde B\tilde B^{\!\top}\mathbf f$。则 $\beta_{\mathbf f}\ge\underline\beta_{\mathbf f}=\lambda(\beta-r+\lambda)_+/(2\lambda-r)$，$(\cdot)_+=\max(\cdot,0)$ 是正部。证明：门之后的态仍半正定，所以 $\tilde B=M^{1/2}K\tilde D^{1/2}$，$\lVert K\rVert\le1$，$\tilde D=GDG^{\!\top}$（第 3 节「第二叶确实胜出」用到的同一写法）。记 $p_{\mathbf f}=\mathbf f^{\!\top}K\tilde DK^{\!\top}\mathbf f\ge0$。由 $M^{1/2}\mathbf f=\sqrt\lambda\,\mathbf f$，$\beta_{\mathbf f}=\lambda p_{\mathbf f}$；又 $\operatorname{Tr}(K\tilde DK^{\!\top})\le\operatorname{Tr}\tilde D=1$，记 $\lambda_2$ 为 $M$ 的第二大本征值，则 $\beta=\operatorname{Tr}(MK\tilde DK^{\!\top})\le\lambda p_{\mathbf f}+\lambda_2(1-p_{\mathbf f})$。$M$ 的其余三个本征值非负、和为 $r-\lambda$，所以 $\lambda_2\le r-\lambda<\lambda$，于是 $p_{\mathbf f}\ge(\beta-\lambda_2)/(\lambda-\lambda_2)$；右边对 $\lambda_2$ 不增（导数是 $(\beta-\lambda)/(\lambda-\lambda_2)^2\le0$，由 (b)），代入 $\lambda_2=r-\lambda$，再与 $p_{\mathbf f}\ge0$ 合起来即得。门槛的 $c^5$ 系数能取 $\tfrac{225}{64}$ 靠的就是这一条：不用它时，「第一拍」的论证在 $\lambda$ 接近 $\lambda_*=\tfrac r4+\tfrac98$ 处只给出 $\tfrac{429}{64}$（见那里的常数表）。

**常数。** 设 $0<c\le\tfrac1{10}$。(i) $r_Q(c)\le4.05$：$r_Q$ 是 $k_c(r)=(12-21c^2)r^2-(48-30c^2)r-9c^2$ 的正根，$\partial k_c/\partial(c^2)=-3(r-1)(7r-3)<0$（$r\ge4$），所以 $r_Q$ 随 $c$ 递增，而 $c^2=\tfrac1{100}$ 时 $k_c(4.05)=\tfrac{4419}{40000}>0$。(ii) $s_Q=r_Q(c)-4>\tfrac{75}{16}c^2$：$k_c(4+t)=t(48+12t-138c^2-21c^2t)-225c^2$，在 $t=\tfrac{75}{16}c^2$ 处等于 $-\tfrac{225}{256}c^4(436+525c^2)<0$。(iii) 凡 $r\le r_Q(c)$ 处都有 $\beta\le\lambda\le r\le4.05$，所以 $\mathfrak w\le\lambda+1\le5.05$，$c^2\mathfrak w^2\le0.255025$。

**势函数。** 记 $\Omega=s-2c^2\beta$。由 (d)(f)，

$$
\Omega'=r'-4-2c^2\beta'\ \ge\ \Phi(\nu)=\underline N_1\,\nu-4-2c^4\mathfrak w^2\beta\,\nu^2,\qquad \underline N_1=\underline x+c^2\beta .
$$

$\Phi$ 是 $\nu$ 的凹函数。由 (c)，$\nu\ge\nu_{\mathrm{lo}}=1/(1+c^2\beta)$。若一拍之后 $r'\le r_Q(c)$，则 $\underline N_1\nu\le r'\le r_Q(c)$，即 $\nu\le\nu_{\mathrm{hi}}=r_Q(c)/\underline N_1$。所以：要么 $r'>r_Q(c)$，要么 $r'\le r_Q(c)$ 而 $\nu\in[\nu_{\mathrm{lo}},\nu_{\mathrm{hi}}]$；特别地，$\nu_{\mathrm{lo}}>\nu_{\mathrm{hi}}$ 时必有 $r'>r_Q(c)$。只在 $r'\le r_Q(c)$ 的情形用到 $\Omega'\ge\Phi(\nu)\ge\min\{\Phi(\nu_{\mathrm{lo}}),\Phi(\nu_{\mathrm{hi}})\}$（凹函数在区间上的最小值在端点取到），所以「第二拍」与「此后每拍」都只需在两个端点估计 $\Phi$；「第一拍」对与它同形的 $\Phi^\sharp$ 做同样的事。端点 $\nu_{\mathrm{lo}}$ 处，用 (f) 的 $\underline x$ 与 $\tfrac14r^2-4=2s+\tfrac14s^2$，

$$
(1+c^2\beta)\,\Phi(\nu_{\mathrm{lo}})=2s+\tfrac14s^2+\tfrac43c^2\hat\lambda^2+\tfrac43(1-c^2)\hat m^2-3c^2\beta-\frac{2c^4\mathfrak w^2\beta}{1+c^2\beta}.
$$

**证明的结构。** 另记 $\mathfrak a=\tfrac32+\tfrac{11}2c^2$ 与 $\Omega^\sharp=s-\mathfrak ac^2\beta+\tfrac23c^2\hat\lambda^2$。证明分三段交接：「第一拍」把“比值超过 $\overline\varrho(c)$”换成 $\Omega^\sharp>0$，「第二拍」把 $\Omega^\sharp>0$ 换成 $\Omega>0$，此后 $\Omega$ 每拍至少乘以 $1.9$（「此后每拍」）；每一段的另一个出口都是比值越过 $r_Q(c)$，交给 (e)。门槛 $\overline\varrho(c)$ 只在第一段用到；第二段与此后各段只要求比值不超过 $r_Q(c)$ 与相应的势为正。为什么要有 $\Omega^\sharp$（解释）：第一拍之后较重一份必然不平，$\hat\lambda'$ 不小；这份不平经 (f) 在下一拍给出 $\tfrac43c^2\hat\lambda'^2$ 的增益，而上式要压过的是 $2\Omega$ 量级的量，所以 $\Omega^\sharp$ 把这份增益的一半 $\tfrac23c^2\hat\lambda^2$ 预先记进势里；$\beta$ 的系数取 $\mathfrak a$，使 $2\Omega^\sharp$ 里的 $-2\mathfrak ac^2\beta$ 足以盖住上式里的 $-3c^2\beta$ 与 $-2c^4\mathfrak w^2\beta$（见「第二拍」）；$\mathfrak a$ 比 $\Omega$ 里的 $2$ 小，第一拍因此容易达到。

**第一拍。** 记 $s_*=\overline\varrho(c)-4$，设 $4+s_*<r\le r_Q(c)$。则一拍之后 $r'>r_Q(c)$，或者 $r'\le r_Q(c)$ 且 $\Omega^{\sharp\prime}>0$。证明的路线：先把 $\Omega^{\sharp\prime}$ 压成 $\nu$ 的一个凹函数（第一至三步），在端点 $\nu_{\mathrm{hi}}$ 直接估计（第四步）；在端点 $\nu_{\mathrm{lo}}$ 取 $\beta=\lambda$，换坐标，分别估计损失与增益，配方，代入常数（第五至十步），最后收尾。

第一步（最大本征值的下界）。记 $\mathbf f$ 为 $M$ 的属于 $\lambda$ 的单位本征向量，$\sigma_{\mathbf f}=\mathbf f^{\!\top}\sigma_A\mathbf f$，$\beta_{\mathbf f}$ 同 (h)。一拍之后（以 $\operatorname{Tr}D=1$ 重新归一）第一份是 $A'=\nu(\sigma_A^2+c^2\tilde B\tilde B^{\!\top})$，所以 $\lambda'\ge\mathbf f^{\!\top}A'\mathbf f\ge\nu(\sigma_{\mathbf f}^2+c^2\beta_{\mathbf f})$（$\lVert\sigma_A\mathbf f\rVert\ge\sigma_{\mathbf f}$）；又 $r'=\nu(x+c^2\beta)$，$\hat\lambda'=\lambda'-\tfrac{r'}4\ge0$。把这些与 (d) 代入 $\Omega^{\sharp\prime}=r'-4-\mathfrak ac^2\beta'+\tfrac23c^2\hat\lambda'^2$：

$$
\Omega^{\sharp\prime}\ \ge\ \mathcal T(x)=\nu(x+c^2\beta)-4-\mathfrak ac^4\mathfrak w^2\beta\,\nu^2+\tfrac23c^2\nu^2\Bigl(\sigma_{\mathbf f}^2+c^2\beta_{\mathbf f}-\tfrac14(x+c^2\beta)\Bigr)_+^2 .
$$

第二步（对 $x$ 单调）。把 $x$ 看成自变量，其余的量固定。由 $\sigma_D\succeq0$、$\operatorname{Tr}\sigma_D=1$ 得 $y\ge\tfrac14$，$\nu\le4$；由 (g)(b)，$0\le\sigma_{\mathbf f}\le\lambda$、$\beta_{\mathbf f}\le\beta\le\lambda$，括号不超过 $\lambda^2+c^2\lambda\le16.45$。所以 $\mathcal T'(x)\ge\nu\bigl(1-\tfrac13c^2\cdot4\cdot16.45\bigr)>0$，由 (f)，$\Omega^{\sharp\prime}\ge\mathcal T(\underline x)$。

第三步（两个下界）。$\mathbf f^{\!\top}M\mathbf f=\lambda$，$M$ 的对角元之和是 $r$、最大是 $m$，所以 $\sigma_{\mathbf f}=c\lambda+(1-c)\sum_i(\mathbf f)_i^2M_{ii}\ge c\lambda+(1-c)(r-3m)=\underline\sigma_{\mathbf f}=\tfrac r4+c\hat\lambda-3(1-c)\hat m$；$\sigma_{\mathbf f}\ge0$，所以 $\sigma_{\mathbf f}^2\ge(\underline\sigma_{\mathbf f})_+^2$。记 $\iota\in\{0,1\}$；$\iota=1$ 只在 $\lambda>\tfrac r2$ 时用，那时由 (h)，$\beta_{\mathbf f}\ge\underline\beta_{\mathbf f}$。增益项随 $\nu$ 增大，由 (c) 把它的 $\nu^2$ 换成 $\nu_{\mathrm{lo}}^2$。于是

$$
\Omega^{\sharp\prime}\ \ge\ \Phi^\sharp(\nu)=\underline N_1\,\nu-4-\mathfrak ac^4\mathfrak w^2\beta\,\nu^2+\tfrac23c^2\nu_{\mathrm{lo}}^2\,\mathcal E_{\iota+}^2,\qquad \mathcal E_\iota=(\underline\sigma_{\mathbf f})_+^2+\iota c^2\underline\beta_{\mathbf f}-\tfrac14(\underline x+c^2\beta),
$$

$\mathcal E_{\iota+}$ 是 $\mathcal E_\iota$ 的正部。$\Phi^\sharp$ 是 $\nu$ 的凹函数，同「势函数」，$r'\le r_Q(c)$ 时只需在 $\nu_{\mathrm{lo}}$、$\nu_{\mathrm{hi}}$ 两个端点估计它。

第四步（端点 $\nu_{\mathrm{hi}}$）。$s>0$，所以 $\underline N_1\ge\tfrac14r^2\ge4$，$\nu_{\mathrm{hi}}\le\tfrac14r_Q(c)$。去掉非负的增益项，由 (i)(iii) 与 $\mathfrak a\le1.555$，$\Phi^\sharp(\nu_{\mathrm{hi}})\ge s_Q-\mathfrak ac^4\mathfrak w^2\beta\,r_Q(c)^2/16\ge s_Q-1.555\times25.5025\times4.05\times(4.05/4)^2c^4>s_Q-164.7c^4\ge s_Q-1.647c^2$，由 (ii) 它为正。

第五步（端点 $\nu_{\mathrm{lo}}$：取 $\beta=\lambda$）。

$$
(1+c^2\beta)\,\Phi^\sharp(\nu_{\mathrm{lo}})=\underline x-4-3c^2\beta-\frac{\mathfrak ac^4\mathfrak w^2\beta}{1+c^2\beta}+\frac{\tfrac23c^2\mathcal E_{\iota+}^2}{1+c^2\beta}=:\mathcal F_\iota(\beta).
$$

下面把 $\beta$ 当作自由变量、其余各量固定，证明 $\mathcal F_\iota(\beta)\ge\mathcal F_\iota(\lambda)$；实际的 $\beta$ 不超过 $\lambda$（由 (b)），所以此后只需在 $\beta=\lambda$ 处估计。分两种情形：情形 (I) 是 $\lambda\ge\tfrac r2+\tfrac1{128}$，取 $\iota=1$；情形 (II) 是其余，取 $\iota=0$。$\underline x$、$\underline\sigma_{\mathbf f}$、$\mathfrak w$ 都与 $\beta$ 无关，所以 $\mathcal F_0$ 的每一项对 $\beta$ 不增，由 (b) 可取 $\beta=\lambda$。情形 (I) 里 $\underline\beta_{\mathbf f}$ 随 $\beta$ 增大，要另行比较。这时 $\lambda/(2\lambda-r)\le64\lambda\le259.2$，由 $(\beta-r+\lambda)_+\ge\beta-r+\lambda$，

$$
\mathcal E_1(\beta)-\mathcal E_1(\lambda)=c^2\lambda\,\frac{(\beta-r+\lambda)_+-(2\lambda-r)}{2\lambda-r}+\tfrac14c^2(\lambda-\beta)\ \ge\ -c^2(\lambda-\beta)\Bigl(\frac\lambda{2\lambda-r}-\tfrac14\Bigr).
$$

又 $\underline\sigma_{\mathbf f}\le\tfrac r4+c\hat\lambda$、$\underline x\ge\tfrac14r^2+\tfrac43c^2\hat\lambda^2$，所以 $\mathcal E_1(\lambda)\le\tfrac r2c\hat\lambda+\tfrac23c^2\hat\lambda^2+\tfrac34c^2\lambda\le(6.151+0.6151+0.3038)c\le7.07c$。$z\mapsto z_+^2$ 凸而不减，所以 $z_+^2\ge z_{0+}^2+2z_{0+}(z-z_0)$；取 $z_0=\mathcal E_1(\lambda)$、$z=\mathcal E_1(\beta)$，先用 $z_+^2\ge0$，再除以较大的 $1+c^2\lambda$：

$$
\frac{\mathcal E_1(\beta)_+^2}{1+c^2\beta}\ \ge\ \frac{\mathcal E_1(\lambda)_+^2}{1+c^2\lambda}-2\,\mathcal E_1(\lambda)_+\,c^2(\lambda-\beta)\Bigl(\frac\lambda{2\lambda-r}-\tfrac14\Bigr).
$$

其余两项里 $-3c^2\beta=-3c^2\lambda+3c^2(\lambda-\beta)$，而 $-\mathfrak ac^4\mathfrak w^2\beta/(1+c^2\beta)$ 对 $\beta$ 递减。合起来 $\mathcal F_1(\beta)-\mathcal F_1(\lambda)\ge c^2(\lambda-\beta)\bigl(3-\tfrac43c^2\cdot7.07c\cdot259.2\bigr)\ge c^2(\lambda-\beta)(3-2.444)\ge0$。所以两种情形都可以取 $\beta=\lambda$，这时 $\underline\beta_{\mathbf f}=\lambda$。

第六步（换坐标）。记 $\varepsilon=\tfrac s4\in(0,\tfrac1{80}]$，$\check\lambda=\lambda-\lambda_*$，其中 $\lambda_*=\tfrac r4+\tfrac98=\tfrac{17}8+\varepsilon$；$\tfrac r4\le\lambda\le r$ 给出 $\check\lambda\in[-\tfrac98,\tfrac{153}{80}]$，又 $\hat m\in[0,3.0375]$。记 $\bar s=s-\tfrac{75}{32}c^2$，于是 $\varepsilon=\tfrac{75}{128}c^2+\tfrac14\bar s$。由恒等式

$$
\underline x-4-3c^2\lambda=2\bar s-\tfrac{1575}{4096}c^4+\tfrac{27}{64}c^2\bar s+\tfrac14\bar s^2+\tfrac43c^2\check\lambda^2+\tfrac43(1-c^2)\hat m^2,
$$

$\mathcal F_\iota(\lambda)=\bigl[2\bar s-\tfrac{1575}{4096}c^4+\tfrac{27}{64}c^2\bar s+\tfrac14\bar s^2\bigr]+\mathcal Q$，其中 $\mathcal Q=\tfrac43c^2\check\lambda^2+\tfrac43(1-c^2)\hat m^2-\mathcal V+\mathcal J$，$\mathcal V=\mathfrak ac^4\mathfrak w^2\lambda/(1+c^2\lambda)$ 是损失，$\mathcal J=\tfrac23c^2\mathcal E_{\iota+}^2/(1+c^2\lambda)$ 是增益。$\varepsilon$ 与 $\bar s$ 都只是 $s$ 的换写：$\varepsilon$ 把常数放进有界的参数盒，$\bar s$ 是 $s$ 超出 $\tfrac{75}{32}c^2$ 的部分，收尾在 $\bar s$ 上比较。

第七步（损失）。$\mathfrak w=\mathfrak w_0+(1-c)\hat m$，$\mathfrak w_0=1+\tfrac r4+c\hat\lambda=\mathfrak w_*+c\check\lambda$，$\mathfrak w_*=2+\varepsilon+\tfrac98c$。由 $2\mathfrak w_0(1-c)\hat m\le c^2\mathfrak w_0^2+c^{-2}(1-c)^2\hat m^2$，$\mathfrak w^2\le(1+c^2)\mathfrak w_0^2+(1+c^{-2})(1-c)^2\hat m^2$，再用 $\lambda\le4.05$ 与 $c^2(1-c)^2\le0.0081$：$\mathcal V\le\mathfrak a_cc^4H+0.0516\,\hat m^2$，其中 $\mathfrak a_c=\mathfrak a(1+c^2)=\tfrac32+7c^2+\tfrac{11}2c^4\le\tfrac32+7.055c^2\le1.57055$，$\hat m^2$ 的系数 $\mathfrak a_cc^2(1-c)^2\lambda\le1.57055\times0.0081\times4.05<0.0516$，$H=\mathfrak w_0^2\lambda$。展开 $H=H_0+H_1\check\lambda+(2c\mathfrak w_*+c^2\lambda_*)\check\lambda^2+c^2\check\lambda^3$，$H_0=\mathfrak w_*^2\lambda_*$，$H_1=\mathfrak w_*^2+2c\mathfrak w_*\lambda_*$；由 $\check\lambda\le\tfrac{153}{80}$，$c^2\check\lambda^3\le\tfrac{153}{80}c^2\check\lambda^2$，所以 $H\le H_0+H_1\check\lambda+H_2\check\lambda^2$，$H_2=2c\mathfrak w_*+c^2(\lambda_*+\tfrac{153}{80})$。

第八步（增益）。记 $\sigma_*=1+\varepsilon+\tfrac98c$，即 $\underline\sigma_{\mathbf f}$ 在 $\check\lambda=\hat m=0$ 处的值。恒等式（$\beta=\underline\beta_{\mathbf f}=\lambda$）

$$
2\sigma_*\underline\sigma_{\mathbf f}-\sigma_*^2+\iota c^2\lambda-\tfrac14(\underline x+c^2\lambda)=\mathfrak g=\mathfrak g_0+\mathfrak g_\lambda\check\lambda-\tfrac13c^2\check\lambda^2-\mathfrak g_m\hat m-\tfrac13(1-c^2)\hat m^2,
$$

其中 $\mathfrak g_0=\tfrac c{16}\bigl(36+36\varepsilon+(5+34\iota)c+(16\iota-4)c\varepsilon\bigr)>0$，$\mathfrak g_\lambda=2c(1+\varepsilon)+(\tfrac54+\iota)c^2$，$\mathfrak g_m=6(1-c)\sigma_*$。两次凸切线：$z\mapsto z_+^2$ 在 $\sigma_*>0$ 处的切线给出 $(\underline\sigma_{\mathbf f})_+^2\ge2\sigma_*\underline\sigma_{\mathbf f}-\sigma_*^2$，所以 $\mathcal E_\iota\ge\mathfrak g$；在 $\mathfrak g_0>0$ 处的切线给出 $\mathcal E_{\iota+}^2\ge2\mathfrak g_0\mathcal E_\iota-\mathfrak g_0^2\ge2\mathfrak g_0\mathfrak g-\mathfrak g_0^2=\mathfrak G$。两次都不要求 $\mathcal E_\iota$ 或 $\mathfrak G$ 为正；两条切线在 $\check\lambda=\hat m=0$ 处都取等，所以损失只出现在离开这一形状之后。再由 $\tfrac1{1+c^2\lambda}\ge1-c^2\lambda=\omega_*-c^2\check\lambda>0$，$\omega_*=1-c^2\lambda_*$，得 $\mathcal J\ge\tfrac23c^2(\omega_*-c^2\check\lambda)\mathfrak G$。右边是 $(\check\lambda,\hat m)$ 的多项式，含 $\check\lambda$ 的奇次交叉项有三个，系数依次是 $\check\lambda^3$ 的 $\tfrac49c^6\mathfrak g_0$、$\check\lambda\hat m$ 的 $\tfrac43c^4\mathfrak g_0\mathfrak g_m$ 与 $\check\lambda\hat m^2$ 的 $\tfrac49c^4(1-c^2)\mathfrak g_0$，都非负；由 $\check\lambda\ge-\tfrac98$ 与 $\hat m\ge0$，$\check\lambda^3\ge-\tfrac98\check\lambda^2$，$\check\lambda\hat m\ge-\tfrac98\hat m$，$\check\lambda\hat m^2\ge-\tfrac98\hat m^2$。

第九步（配方）。把这三处放缩代入，再加上第七步的 $-\mathfrak a_cc^4(H_0+H_1\check\lambda+H_2\check\lambda^2)-0.0516\,\hat m^2$ 与 $\mathcal Q$ 里的 $\tfrac43c^2\check\lambda^2+\tfrac43(1-c^2)\hat m^2$，得到 $\mathcal Q\ge\mathcal C_0+\mathcal C_1\check\lambda+\mathcal C_2\check\lambda^2-\mathcal D_1\hat m+\mathcal D_2\hat m^2$，

$$
\begin{aligned}
\mathcal C_0&=\tfrac23c^2\omega_*\mathfrak g_0^2-\mathfrak a_cc^4H_0,\\
\mathcal C_1&=\tfrac23c^2\bigl(2\omega_*\mathfrak g_0\mathfrak g_\lambda-c^2\mathfrak g_0^2\bigr)-\mathfrak a_cc^4H_1,\\
\mathcal C_2&=\tfrac43c^2-\tfrac23c^2\bigl(\tfrac23\omega_*\mathfrak g_0c^2+2c^2\mathfrak g_0\mathfrak g_\lambda+\tfrac34c^4\mathfrak g_0\bigr)-\mathfrak a_cc^4H_2,\\
\mathcal D_1&=\tfrac23c^2\mathfrak g_0\mathfrak g_m\bigl(2\omega_*+\tfrac94c^2\bigr),\\
\mathcal D_2&=\tfrac43(1-c^2)-0.0516-\tfrac23c^2\mathfrak g_0(1-c^2)\bigl(\tfrac23\omega_*+\tfrac34c^2\bigr).
\end{aligned}
$$

下表给出 $\mathcal C_2,\mathcal D_2>0$，所以在全体实数上配方，$\mathcal Q\ge\mathcal C_0-\mathcal C_1^2/(4\mathcal C_2)-\mathcal D_1^2/(4\mathcal D_2)$。

第十步（常数）。$0<c\le\tfrac1{10}$，$0<\varepsilon\le\tfrac1{80}$，每一步都向不利的方向舍入。两种情形共用的量：$\mathfrak g_m\le6.1425$，$\omega_*\ge0.978625$；$\partial H_0/\partial\varepsilon=2\mathfrak w_*\lambda_*+\mathfrak w_*^2\le2\times2.125\times2.1375+2.125^2=13.6$，所以 $H_0\le\tfrac{17}8(2+\tfrac98c)^2+13.6\varepsilon$，$H_0\le2.125^2\times2.1375<9.6521485$，且 $\tfrac32H_0\le12.75+\tfrac{459}{32}c+4.0341797c^2+20.4\varepsilon$；$4\le H_1\le5.4240625$；$H_2\le4.25c+4.05c^2\le4.655c$。写 $\mathfrak g_0=\tfrac94c(1+\varepsilon)+\mathfrak h_\iota c^2$，$\mathfrak h_0=\tfrac5{16}-\tfrac\varepsilon4\ge0.309375$，$\mathfrak h_1=\tfrac{39}{16}+\tfrac34\varepsilon\ge\tfrac{39}{16}$；由 $(1+\varepsilon)^2\ge1+2\varepsilon$、$(1+\varepsilon)\mathfrak h_0\ge\tfrac5{16}$，得到表中 $\mathfrak g_0^2$ 的下界。其余常数如下。

| 量 | 情形 (I)（$\iota=1$） | 情形 (II)（$\iota=0$） |
| --- | --- | --- |
| $\mathfrak g_0/c\le$ | $2.5228125$ | $2.309375$ |
| $\mathfrak g_\lambda/c\le$ | $2.25$ | $2.15$ |
| $\mathfrak g_0^2\ge$ | $\tfrac{81}{16}(1+2\varepsilon)c^2+\tfrac{351}{32}c^3+(\tfrac{39}{16})^2c^4$ | $\tfrac{81}{16}(1+2\varepsilon)c^2+\tfrac{45}{32}c^3+0.309375^2c^4$ |
| $\tfrac23c^4\lambda_*\mathfrak g_0^2\le$ | $9.0696c^6$ | $7.6c^6$ |
| $\mathcal C_0\ge$ | $-\tfrac{75}8c^4-\tfrac{225}{32}c^5-77.24c^6-13.65\varepsilon c^4$ | $-\tfrac{75}8c^4-\tfrac{429}{32}c^5-79.67c^6-13.65\varepsilon c^4$ |
| $\mathcal C_1\ge$ | $(5.87175-0.042431-8.518762)c^4\ge-2.6895c^4$ | $(5.87175-0.035556-8.518762)c^4\ge-2.6826c^4$ |
| $\mathcal C_1\le$ | $(\tfrac43\times2.5228125\times2.25-6)c^4<1.57c^4$ | $(\tfrac43\times2.309375\times2.15-6)c^4<0.63c^4$ |
| $\lvert\mathcal C_1\rvert\le$ | $2.691c^4$ | $2.684c^4$ |
| $\mathcal C_2\ge$ | $(\tfrac43-0.0018908-0.0073110)c^2\ge1.3241c^2$ | $(\tfrac43-0.0017-0.0073110)c^2\ge1.3243c^2$ |
| $\mathcal D_1\le$ | $20.8955c^3$ | $19.1268c^3$ |
| $\mathcal D_2\ge$ | $1.32-0.0516-0.0011339\ge1.2672$ | $1.32-0.0516-0.001038\ge1.2673$ |
| $\mathcal C_1^2/(4\mathcal C_2)\le$ | $1.3673c^6$ | $1.3600c^6$ |
| $\mathcal D_1^2/(4\mathcal D_2)\le$ | $86.140c^6$ | $72.169c^6$ |

表中各行的来由。$\mathfrak g_0/c$、$\mathfrak g_\lambda/c$ 对 $c$、$\varepsilon$ 都递增，取 $c=\tfrac1{10}$、$\varepsilon=\tfrac1{80}$（情形 (II) 的 $\mathfrak g_0/c$ 另用 $\mathfrak h_0\le\tfrac5{16}$）。$\mathcal C_0$：把 $\omega_*$ 拆成 $1-c^2\lambda_*$；$\tfrac23c^2\mathfrak g_0^2$ 用表中的下界，给出 $\tfrac{27}8(1+2\varepsilon)c^4$、$\tfrac{117}{16}c^5$ 或 $\tfrac{15}{16}c^5$，以及 $\tfrac23(\tfrac{39}{16})^2c^6\ge3.9609c^6$ 或 $\tfrac23\times0.309375^2c^6\ge0.0638c^6$；$\tfrac23c^4\lambda_*\mathfrak g_0^2$ 用 $\lambda_*\le2.1375$ 与 $\mathfrak g_0/c$ 的上界；$\mathfrak a_cc^4H_0\le\tfrac32c^4H_0+7.055\times9.6521485\,c^6\le\tfrac32c^4H_0+68.096c^6$。合起来，$c^4$ 项是 $\tfrac{27}8-12.75=-\tfrac{75}8$，$\varepsilon c^4$ 项是 $\tfrac{27}4-20.4=-13.65$，$c^5$ 项是 $\tfrac{117}{16}-\tfrac{459}{32}=-\tfrac{225}{32}$ 或 $\tfrac{15}{16}-\tfrac{459}{32}=-\tfrac{429}{32}$，$c^6$ 项是 $9.0696+4.0341797+68.096-3.9609\le77.24$ 或 $7.6+4.0341797+68.096-0.0638\le79.67$。$\mathcal C_1$ 的下界的三项依次来自 $\tfrac43c^2\omega_*\mathfrak g_0\mathfrak g_\lambda\ge\tfrac43\times0.978625\times\tfrac94\times2\,c^4$（$\mathfrak g_0\ge\tfrac94c$，$\mathfrak g_\lambda\ge2c$）、$\tfrac23c^4\mathfrak g_0^2$ 的上界与 $\mathfrak a_cH_1\le1.57055\times5.4240625$；上界用 $\omega_*\le1$ 与 $\mathfrak a_cH_1\ge\tfrac32\times4$。$\mathcal C_2$：括号不超过 $\bigl(\tfrac23\mathfrak g_0/c+0.2\,(\mathfrak g_0/c)(\mathfrak g_\lambda/c)+0.0075\,\mathfrak g_0/c\bigr)c^3$，乘以 $\tfrac23c^2$ 再用 $c^3\le10^{-3}$ 得 $0.0018908c^2$ 或 $0.0017c^2$；$\mathfrak a_cc^4H_2\le1.57055\times4.655\,c^5\le0.0073110c^2$。$\mathcal D_1$：$2\omega_*+\tfrac94c^2\le2.0225$，乘积是 $\tfrac23\times(\mathfrak g_0/c)\times6.1425\times2.0225$。$\mathcal D_2$：$\tfrac43(1-c^2)\ge1.32$，末项不超过 $\tfrac23\times0.01\times(0.1\,\mathfrak g_0/c)\times(\tfrac23+0.0075)$。

收尾。$-13.65\varepsilon c^4=-13.65\times\tfrac{75}{128}c^6-3.4125c^4\bar s\ge-7.9981c^6-3.4125c^4\bar s$，而 $\bar s>0$、$\tfrac{27}{64}-3.4125c^2>0$，所以方括号里的 $\tfrac{27}{64}c^2\bar s+\tfrac14\bar s^2$ 足以抵掉 $-3.4125c^4\bar s$；又 $-\tfrac{1575}{4096}-\tfrac{75}8=-\tfrac{39975}{4096}$。情形 (I)：$\mathcal F_1(\lambda)\ge2\bar s-\tfrac{39975}{4096}c^4-\tfrac{225}{32}c^5-(77.24+1.3673+86.140+7.9981)c^6=2\bar s-\tfrac{39975}{4096}c^4-\tfrac{225}{32}c^5-172.7454c^6$，而 $s>s_*$ 给出 $2\bar s>\tfrac{39975}{4096}c^4+\tfrac{225}{32}c^5+172.8c^6$，所以 $\mathcal F_1(\lambda)>0$。情形 (II)：$\lambda<\tfrac r2+\tfrac1{128}$ 给出 $\check\lambda<\varepsilon-\tfrac{15}{128}\le-\tfrac{67}{640}$；$\mathcal C_2\check\lambda^2+\mathcal C_1\check\lambda$ 的顶点在 $\lvert\check\lambda\rvert\le\tfrac{2.684}{2\times1.3243}c^2\le0.01014<\tfrac{67}{640}$，所以在 $\check\lambda\le-\tfrac{67}{640}$ 上它不小于在 $-\tfrac{67}{640}$ 处的值，不小于 $1.3243(\tfrac{67}{640})^2c^2-2.684\times\tfrac{67}{640}c^4\ge0.014513c^2-0.28099c^4$；于是 $\mathcal F_0(\lambda)>-\tfrac{204}{32}c^5+(172.8-79.67-72.169-7.9981)c^6+0.014513c^2-0.28099c^4\ge c^2(0.014513-0.0028099-0.006375)>0$。在情形 (II) 里 $\check\lambda$ 离开零，$\mathcal C_2\check\lambda^2$ 给出 $c^2$ 量级的余量，所以那里较大的 $c^5$ 系数 $\tfrac{429}{32}$ 无害。两种情形都有 $\mathcal F_\iota(\lambda)>0$，即 $\Phi^\sharp(\nu_{\mathrm{lo}})>0$；与第四步合起来，$r'\le r_Q(c)$ 时 $\Omega^{\sharp\prime}\ge\Phi^\sharp(\nu)>0$。

**第二拍。** 设 $r\le r_Q(c)$ 且 $\Omega^\sharp>0$。则一拍之后 $r'>r_Q(c)$，或者 $r'\le r_Q(c)$ 且 $\Omega'>0$。证明。由「势函数」，只需两个端点上 $\Phi>0$。端点 $\nu_{\mathrm{lo}}$：在「势函数」末的式子里去掉末项的分母，再减去 $2\Omega^\sharp=2s-(3+11c^2)c^2\beta+\tfrac43c^2\hat\lambda^2$，得到

$$
(1+c^2\beta)\,\Phi(\nu_{\mathrm{lo}})\ \ge\ 2\Omega^\sharp+\tfrac14s^2+\tfrac43(1-c^2)\hat m^2+2c^4\beta\bigl(\tfrac{11}2-\mathfrak w^2\bigr).
$$

同「第一拍」第七步拆分 $\mathfrak w^2$。由 (i)，$\tfrac r4\le1.0125$，$\hat\lambda\le\tfrac34r\le3.0375$，所以 $(1+c^2)\mathfrak w_0^2\le1.01\times(2.0125+0.30375)^2=1.01\times2.31625^2<5.4187<\tfrac{11}2$；$\hat m^2$ 一项的系数是 $2c^4\beta(1+c^{-2})(1-c)^2=2c^2(1+c^2)(1-c)^2\beta$，$c^2(1-c)^2$ 在 $[0,\tfrac12]$ 上递增，$\beta\le4.05$，所以它不超过 $2\times0.0081\times1.01\times4.05<0.0663<1.32\le\tfrac43(1-c^2)$。所以 $(1+c^2\beta)\Phi(\nu_{\mathrm{lo}})\ge2\Omega^\sharp>0$。端点 $\nu_{\mathrm{hi}}$（区间不空时）：$\Omega^\sharp>0$ 与 $\mathfrak a\beta\ge0$ 给出 $s>-\tfrac23c^2\hat\lambda^2\ge-\tfrac23\times0.01\times3.0375^2>-0.0616$，于是 $r>3.9384$，$\underline N_1\ge\tfrac14r^2>3.877$；由 (iii)，$\Phi(\nu_{\mathrm{hi}})=s_Q-2c^4\mathfrak w^2\beta\,r_Q(c)^2/\underline N_1^2\ge s_Q-2\times25.5025\times4.05\times(4.05/3.877)^2c^4>s_Q-225.5c^4\ge s_Q-2.255c^2$，由 (ii) 它为正。

**$\tfrac{11}2$ 不能换成 $5$（手工推导，所用的数另用精确有理数核对）。** 把 $\Omega^\sharp$ 里 $\mathfrak a$ 的 $\tfrac{11}2$ 换成 $5$，「第二拍」就不成立。取 $c=\tfrac1{10}$ 与五槽族里 $a=0$、$b=h=\tfrac\lambda4$、$\delta=1$、$g=\tfrac12\sqrt\lambda$ 的纯态，即 $A=\tfrac\lambda4J_4$、$D=e_1e_1^{\!\top}$、$B=\tfrac12\sqrt\lambda\,\mathbf 1e_1^{\!\top}$，$\lambda=\tfrac{2001}{500}$（所以 $r=\beta=\lambda$，$\hat m=0$），门取单位矩阵。这时 $r\le r_Q(c)$，换成 $5$ 之后的势是 $2.90\ldots\times10^{-5}>0$；由第 1 节的一拍（$g$ 只以 $g^2$ 出现，全是有理运算），一拍之后 $r'=\tfrac{416414103}{104002000}=4.003904\ldots\le r_Q(c)$，而 $\Omega'=-1.197\ldots\times10^{-5}<0$。用 $\tfrac{11}2$ 时同一个态的 $\Omega^\sharp<0$，不满足前提。这个态里 $\hat m=0$、$s$ 很小，换成 $5$ 之后上式里起作用的只剩 $2c^4\beta(5-\mathfrak w^2)$，而这里 $\mathfrak w^2$ 约为 $5.29$，它为负（解释）。这一方法里 $\tfrac{11}2$ 还可以略降：把拆分的权重 $1+c^2$ 换成 $1.0065$（$1+c^{-2}$ 相应换成 $1+\tfrac1{0.0065}$），$5.4$ 也够；只用 $\mathfrak w_0\le2.31625$ 时它不能低于 $2.31625^2=5.365\ldots$。降下来的好处只是 $\mathcal C_0$ 的 $c^6$ 项改善约 $1$，所以取 $\tfrac{11}2$。

**此后每拍。** 设 $r\le r_Q(c)$ 且 $\Omega>0$。则一拍之后 $r'>r_Q(c)$，或者 $r'\le r_Q(c)$ 且 $\Omega'\ge1.9\,\Omega$。证明。$\Omega>0$ 推出 $s>2c^2\beta\ge0$。端点 $\nu_{\mathrm{lo}}$：去掉「势函数」末的式子里非负的 $\tfrac14s^2$、$\tfrac43c^2\hat\lambda^2$ 与 $\tfrac43(1-c^2)\hat m^2$，并用 $\tfrac{3c^2\beta}{1+c^2\beta}\le3c^2\beta$ 与 $\tfrac{2c^4\mathfrak w^2\beta}{(1+c^2\beta)^2}\le2c^4\mathfrak w^2\beta$，

$$
\Phi(\nu_{\mathrm{lo}})-1.9\,\Omega\ \ge\ s\Bigl(\frac2{1+c^2\beta}-1.9\Bigr)+c^2\beta\bigl(3.8-3-2c^2\mathfrak w^2\bigr)\ \ge\ 0,
$$

因为 $\tfrac2{1+c^2\beta}\ge\tfrac2{1.0405}>1.922$，$c^2\mathfrak w^2\le0.255025$：两个括号分别不小于 $0.022$ 与 $0.2899$。端点 $\nu_{\mathrm{hi}}$（只在 $\nu_{\mathrm{lo}}\le\nu_{\mathrm{hi}}$ 时出现）：区间不空即 $\underline N_1\le r_Q(c)(1+c^2\beta)$，而 $\underline N_1\ge4+2s+c^2\beta$，所以 $s\le\tfrac12s_Q+\tfrac12(r_Q(c)-1)c^2\beta$；于是

$$
\Phi(\nu_{\mathrm{hi}})-1.9\,\Omega\ \ge\ 0.05\,s_Q+c^2\beta\Bigl(3.8-0.95\bigl(r_Q(c)-1\bigr)-2c^2\mathfrak w^2\,\frac{r_Q(c)^2}{16}\Bigr)\ \ge\ 0,
$$

括号里不小于 $3.8-2.8975-0.5229>0$。

**完成。** 设初始的权重之比 $r_0>4+s_*=\overline\varrho(c)$。$r_0>r_Q(c)$ 时由 (e) 胜出。否则由「第一拍」，$r_1>r_Q(c)$，或者 $r_1\le r_Q(c)$ 且 $\Omega^\sharp_1>0$；后者由「第二拍」，$r_2>r_Q(c)$，或者 $r_2\le r_Q(c)$ 且 $\Omega_2>0$；后者由「此后每拍」，只要 $r_n\le r_Q(c)$，就有 $\Omega_n\ge1.9^{\,n-2}\Omega_2$，而 $\Omega_n\le s_n\le s_Q$，所以至多 $2+\log(s_Q/\Omega_2)/\log1.9$ 拍内有某个 $r_n>r_Q(c)$，从那一拍起由 (e) 胜出：较轻一份的权重 $1/(1+r_n)$ 按几何级数趋于零。每一步对每一个 $4\times4$ 正交矩阵 $G$ 都成立，所以结论对每一条门序列成立。把权重之比换成 $\operatorname{Tr}A/\lambda_{\max}(D)$，同一个 $\overline\varrho(c)$ 也成立：$\operatorname{Tr}A>\overline\varrho(c)\,\lambda_{\max}(D)$ 的一份对每一条门序列都胜出。证明照旧，只是以 $\lambda_{\max}(D)=1$ 归一，$\beta$ 改记 $\lVert B\rVert_{\mathrm{op}}^2$，$\nu$ 改记一拍之后第二份的块（未归一）的最大本征值的倒数；(b)(c)(d) 换成 J.5 结论 8 第 2 条证明里 $u^+$ 的第一步与算子范数的同一个不等式，(c) 给出 $\nu\ge1/(1+c^2\beta)$。(h) 里的 $\operatorname{Tr}(K\tilde DK^{\!\top})\le1$ 换成 $K\tilde DK^{\!\top}\preceq I_4$：由 $M\preceq\lambda_2I_4+(\lambda-\lambda_2)\mathbf f\mathbf f^{\!\top}$ 得 $\beta\le\lambda_2+(\lambda-\lambda_2)p_{\mathbf f}$，其余照旧。第二步的 $\nu\le4$ 换成 $\nu\le16$（第二份新块的最大本征值不小于 $\lambda_{\max}(\sigma_D)^2\ge(\tfrac14\operatorname{Tr}D)^2\ge\tfrac1{16}$），而 $1-\tfrac13\times0.01\times16\times16.45>0.12$，第二步仍成立。$r'$ 与 $\mathcal T$ 里出现的是 $x+c^2\lVert B\rVert_{\mathrm F}^2$，$\mathcal T$ 只通过这个和依赖 $x$ 与 $\lVert B\rVert_{\mathrm F}^2$，由第二步的单调性，$\lVert B\rVert_{\mathrm F}^2$ 可以换成更小的 $\beta$。第三到十步、「第二拍」与「此后每拍」只用到这些标量关系与 $\beta\le\lambda\le r\le4.05$，常数不变；越过 $r_Q(c)$ 之后交给 J.5 结论 8 第 3 条第二个条件的最大本征值形式（这时 $r_n$ 是 $\operatorname{Tr}A_n/\lambda_{\max}(D_n)$，较轻一份的权重不超过 $4/r_n$）。

## 上界：比较系统

**办法（计算机辅助的证明）。** 仍以 $\operatorname{Tr}D=1$ 归一，再记 $\varkappa=\beta/r^2$，$p=\lambda/r$，$p_m=m/r$（$m$、$\Psi_r$、$\underline x$ 同第 6 节）；$\tfrac r4\le m\le\lambda$，所以 $\tfrac14\le p_m\le p\le1$。用到第 6 节的 (b) 到 (g)。由 (c)(f)，$r'\ge1+(\underline x-1)/(1+c^2\beta)$；由 (d)(f)(g)，

$$
\varkappa'=\frac{\lVert B_1\rVert_{\mathrm F}^2}{N_1^2}\ \le\ \frac{c^2\beta\,\bigl(c\lambda+(1-c)m+1\bigr)^2}{(\underline x+c^2\beta)^2},
$$

与 $y$ 无关。

类与推进。类是 $\mathcal S_n=\{r\ge\underline r_n,\ \varkappa\le\varkappa_n(r)\}$，$\varkappa_n$ 在 $[4,r_Q(c)]$ 的一个固定的分格上分段为常数；$\mathcal S_0$ 只要求 $r\ge r_0$（$\beta\le\lambda$ 总成立）。把 $r$、$p$、$p_m$ 切成盒子；在每个盒子上由单调性求出 $r'$ 的下界与 $\varkappa'$ 的上界：$r'$ 的下界对 $\underline x$ 递增、对 $\beta$ 递减（$\underline x\ge\tfrac14r^2>1$）；$\varkappa'$ 的上界对 $\underline x$ 递减，而 $z\mapsto z/(\underline x+z)^2$ 在 $z<\underline x$ 上递增（程序在每个盒子上核对 $c^2\beta<\underline x$）；$\beta\le r\min(p,\ \varkappa r)$；$c\lambda+(1-c)m\le m+c(\lambda-m)$。$\underline r_{n+1}$ 取一切盒子的 $r'$ 的下界的最小值（分格只覆盖 $[4,r_Q(c)]$，程序每拍核对 $\underline r_n\ge4$）；$\varkappa_{n+1}$ 在每一格取“$r'$ 的下界不超过这一格的上端、也不超过 $r_Q(c)$”的盒子的 $\varkappa'$ 的上界的最大值（一拍之后落在这一格的态，$r'$ 的下界不超过 $r'$，也就不超过这一格的上端）。归纳可知：$\mathcal S_n$ 里权重之比不超过 $r_Q(c)$ 的态，一拍之后或者越过 $r_Q(c)$，或者属于 $\mathcal S_{n+1}$。若某个 $\underline r_N>r_Q(c)$，$\mathcal S_0$ 的每个态都在至多 $N$ 拍内越过 $r_Q(c)$，此后由 (e) 胜出。对 $r_0$ 二分，得到的可证的数记为 $r_{\mathrm{cmp}}(c)$，于是 $r_{\mathrm{best}}(c)\le r_{\mathrm{cmp}}(c)$。照第 6 节末以 $\lambda_{\max}(D)=1$ 归一、把 $\beta$ 换成 $\lVert B\rVert_{\mathrm{op}}^2$ 时，$r'$ 的下界与 $\varkappa'$ 的上界照旧成立（$N_1$ 里的 $\lVert B\rVert_{\mathrm F}^2$ 不小于 $\beta$，换成 $\beta$ 只使两条界变弱），盒子上的约束不变，越过 $r_Q(c)$ 之后交给 J.5 结论 8 第 3 条第二个条件的最大本征值形式；证书所用的标量不等式逐条不变（程序计算的正是这些标量界，不必重跑），所以下面两张表的 $r_{\mathrm{cmp}}(c)$ 把权重之比换成 $\operatorname{Tr}A/\lambda_{\max}(D)$ 之后同样成立。

舍入与依赖。界用双精度求值并向外放宽（下界向下、上界向上）。越过的判据用 $r_Q(c)$ 的上界；对 $c$ 的区间验证时，$c^2$ 的上下端分别放进使界变弱的位置，越过的判据用区间右端的 $r_Q$（$r_Q$ 随 $c$ 递增）。表中的上界不小于程序核对过的数（$\mathcal S_0$ 随 $r_0$ 增大而缩小，所以可证的数往上取仍可证）。证明的数学内容是 (b) 到 (g) 与上面的单调性，程序只负责有限多个盒子上的求值；结论依赖程序实现了所述算法，不是形式验证。两套各自独立写成的实现在同样的网格上证到了两张表里的每一个数。舍入的论证以其中一套为准：它把 $c$ 的端点取为精确的分数，浮点求值之后把每个界统一向外放宽相对 $10^{-12}$，远大于每个界至多二十次运算的舍入误差，再用区间算术从精确的输入重算抽样的盒子与每拍每格起决定作用的盒子，核对放宽之后的界包住区间算术的结果；没有对全部盒子逐个重算。

在点上（$r$ 分 $200$ 格，$p$、$p_m$ 各分 $240$ 格）：

| $c$ | 证书的下界（第 3 节） | $r_{\mathrm{cmp}}(c)$ | $r_Q(c)$ |
| --- | --- | --- | --- |
| $0.1$ | $4.0239526$ | $4.02459$ | $4.04769$ |
| $0.2$ | $4.102488\ldots$ | $4.10926$ | $4.20123$ |
| $0.3$ | $4.262311\ldots$ | $4.30537$ | $4.49852$ |
| $0.4$ | $4.565550\ldots$ | $4.7604$ | $5.03311$ |
| $0.5$ | $5.125502\ldots$ | $5.96562$ | $6.05505$ |

$c=0.1$ 时这一列不如第 6 节的 $4.0240471$；$c=0.6$ 时同样的网格不比 $r_Q$ 好。在宽 $0.01$ 的 $c$ 的区间上（$r$ 分 $100$ 格，$p$、$p_m$ 各分 $120$ 格；每一行的界对区间里的每个 $c$ 都成立）：

| $c$ 的区间 | $r_{\mathrm{cmp}}$ | $r_Q$（左端） | $c$ 的区间 | $r_{\mathrm{cmp}}$ | $r_Q$（左端） |
| --- | --- | --- | --- | --- | --- |
| $[0.08,0.09]$ | $4.02888$ | $4.03033$ | $[0.26,0.27]$ | $4.26604$ | $4.35821$ |
| $[0.09,0.10]$ | $4.03465$ | $4.03850$ | $[0.27,0.28]$ | $4.29171$ | $4.39030$ |
| $[0.10,0.11]$ | $4.04117$ | $4.04769$ | $[0.28,0.29]$ | $4.32053$ | $4.42430$ |
| $[0.11,0.12]$ | $4.04811$ | $4.05791$ | $[0.29,0.30]$ | $4.35150$ | $4.46034$ |
| $[0.12,0.13]$ | $4.05576$ | $4.06920$ | $[0.30,0.31]$ | $4.38528$ | $4.49852$ |
| $[0.13,0.14]$ | $4.06423$ | $4.08157$ | $[0.31,0.32]$ | $4.42188$ | $4.53897$ |
| $[0.14,0.15]$ | $4.07369$ | $4.09505$ | $[0.32,0.33]$ | $4.46063$ | $4.58182$ |
| $[0.15,0.16]$ | $4.08332$ | $4.10967$ | $[0.33,0.34]$ | $4.50389$ | $4.62724$ |
| $[0.16,0.17]$ | $4.09434$ | $4.12548$ | $[0.34,0.35]$ | $4.55049$ | $4.67537$ |
| $[0.17,0.18]$ | $4.10612$ | $4.14249$ | $[0.35,0.36]$ | $4.60219$ | $4.72641$ |
| $[0.18,0.19]$ | $4.11869$ | $4.16076$ | $[0.36,0.37]$ | $4.65800$ | $4.78056$ |
| $[0.19,0.20]$ | $4.13245$ | $4.18032$ | $[0.37,0.38]$ | $4.71999$ | $4.83805$ |
| $[0.20,0.21]$ | $4.14713$ | $4.20123$ | $[0.38,0.39]$ | $4.78516$ | $4.89911$ |
| $[0.21,0.22]$ | $4.16325$ | $4.22353$ | $[0.39,0.40]$ | $4.86034$ | $4.96403$ |
| $[0.22,0.23]$ | $4.18047$ | $4.24729$ | $[0.40,0.41]$ | $4.94378$ | $5.03311$ |
| $[0.23,0.24]$ | $4.19913$ | $4.27257$ | $[0.41,0.42]$ | $5.03327$ | $5.10670$ |
| $[0.24,0.25]$ | $4.21970$ | $4.29943$ | $[0.42,0.43]$ | $5.13421$ | $5.18518$ |
| $[0.25,0.26]$ | $4.24172$ | $4.32795$ | $[0.43,0.44]$ | $5.24415$ | $5.26898$ |

$r_Q$ 随 $c$ 递增，所以每一行的 $r_{\mathrm{cmp}}<r_Q(\text{左端})$ 推出区间里的每个 $c$ 都有 $r_{\mathrm{cmp}}<r_Q(c)$。与上一节合起来：**在 $0<c\le0.44$ 上，$r_{\mathrm{best}}(c)$ 严格小于 $r_Q(c)$**，$0<c\le0.1$ 用 $\overline\varrho(c)$（在 $[0.08,0.1]$ 上它也小于上表前两行），$0.1\le c\le0.44$ 用上表。$[0.05,0.08]$ 的三个区间上这个网格给出的数大于 $r_Q$，$[0.44,0.45]$ 上是 $5.37110$，也大于 $r_Q(0.44)=5.35859$。

**为什么在 $c\approx\tfrac12$ 及以上失效（解释）。** 这一段是解释，不是证明。一拍的各条界在五槽族上同时取等：$D$ 是当拍标架的纯顶点（$y=1$、$\lambda_{\max}(\sigma_D)=1$），$M$ 的谱与对角元都是一大三等，$B$ 的列沿 $A$ 的最大本征向量、相干取满。所以单拍的估计在这个族上是紧的，比较系统与真值的差距看来来自多拍。类只记 $(r,\varkappa)$ 两个数，对手每拍可以重新选 $A$ 的形状，而实际的形状由上一拍决定。相干的收缩率在 $A$ 平坦、$r\approx4$ 处约为 $c^2(1+4/r)^2\approx4c^2$；$c\ge\tfrac12$ 时它不小于一，$\varkappa$ 的上界不再下降，比较系统大致退化成逐拍单调的论证，也就是 $r_Q$。因此我们预期加细网格的改进有限：$c=0.5$ 时网格 $100\times120$、$100\times240$、$200\times240$ 给出 $6.049$、$6.001$、$5.966$。

## 上界：每个保留率（最大本征值势）

第 6、7 节的上界只在 $c\le0.44$ 上好于 $r_Q(c)$；$c\ge\sqrt{4/7}$ 时 J.5 只有 $64/((1-c)(1+7c))$，它随 $c\to1$ 发散。本节换一个势，给出对每个 $0<c<1$ 都成立、而且随 $c\to1$ 有界的上界，再把它加细到对每个 $0<c<1$ 都小于 $19$。记 $\Lambda=\lambda_{\max}(\rho)$ 为八维的态的最大本征值，$v$ 为它的一个单位本征向量，$\Pi_1,\Pi_2$ 为两份所在的四维子空间上的投影，$\gamma_\alpha=\lVert\Pi_\alpha v\rVert^2$（$\gamma_1+\gamma_2=1$），$U=\operatorname{Tr}D/\Lambda$。$\lambda_{\max}(A)\le\Lambda$，所以 $U\le u$；$\lambda_{\max}(A)\ge\tfrac14\operatorname{Tr}A$，所以 $U\le4/r$，$r$ 是权重之比。门的共轭不改变 $\Lambda$ 与两份的迹，所以只需看随动坐标里的一拍：在当拍的八格（两份各四格的标准正交基）上去相干，再平方；下面的论证对任意一组按份分开的八格都成立，所以与当拍是哪一行无关。以 $\operatorname{Tr}\rho=1$ 归一，$\rho_{ii}$ 是八格上的对角元。定理 U、推论与各条一拍界是手工推导；各条的数表、区间结论与 $r_{\mathrm{best}}(c)<19$ 的证明是计算机辅助的证明；“方法的极限”是数值（`NUM`）。

**一拍后两份的迹。** 未归一时，一拍之后第 $\alpha$ 份的迹是

$$
\operatorname{Tr}\bigl(\Pi_\alpha D_\eta(\rho)^2\bigr)=c^2\operatorname{Tr}(\Pi_\alpha\rho^2)+(1-c^2)\sum_{i\in\alpha}\rho_{ii}^2 .
$$

证明。$D_\eta(\rho)=c\rho+(1-c)\operatorname{diag}\rho$；展开平方，$\Pi_\alpha$ 与 $\operatorname{diag}\rho$ 交换，所以 $\operatorname{Tr}(\Pi_\alpha\rho\operatorname{diag}\rho)=\operatorname{Tr}\bigl(\Pi_\alpha(\operatorname{diag}\rho)^2\bigr)=\sum_{i\in\alpha}\rho_{ii}^2$，系数合起来是 $2c(1-c)+(1-c)^2=1-c^2$。

**最大本征向量的份额。** $\gamma_2\le U$。若权重之比 $r>4$，则 $\gamma_2\le4/(1+r)$，等号可以取到；$r\le4$ 时没有这样的界。证明。$\rho\ge\Lambda vv^{\!\top}$ 给出 $\operatorname{Tr}D\ge\Lambda\gamma_2$。写 $\rho=\Lambda vv^{\!\top}+\rho_\perp$，$0\le\rho_\perp\le\Lambda P_\perp$，$P_\perp$ 是 $v^\perp$ 上的投影。$\Pi_1-r\Pi_2$ 压到 $v^\perp$ 上，在第一份里与 $\Pi_1v$ 正交的三维上是 $1$，在第二份里与 $\Pi_2v$ 正交的三维上是 $-r$，在剩下的方向 $(\sqrt{\gamma_2}\,\hat v_1,\,-\sqrt{\gamma_1}\,\hat v_2)$ 上是 $\gamma_2-r\gamma_1$（$\hat v_\alpha$ 是 $\Pi_\alpha v$ 的单位化；$\gamma_1\gamma_2=0$ 时少一个方向，下式照样成立）。所以 $0=\operatorname{Tr}A-r\operatorname{Tr}D\le\Lambda\bigl(\gamma_1-r\gamma_2+3+\max(0,\gamma_2-r\gamma_1)\bigr)$。若 $\gamma_2\le r\gamma_1$，这就是 $\gamma_2\le4/(1+r)$；否则右边是 $\Lambda(4-r)<0$，矛盾。等号：$\rho=vv^{\!\top}+E$，$E$ 是第一份里与 $\Pi_1v$ 正交的三维上的投影，此时 $\Lambda=1$，权重之比是 $(4-\gamma_2)/\gamma_2$。$r\le4$ 时：$v$ 全在第二份里、$\rho=vv^{\!\top}+t\,\Pi_1$（$0<t\le1$）给出 $r=4t$、$\gamma_2=1$。

**平方之后第二份的份额。** 设 $\operatorname{Tr}A\ge r\operatorname{Tr}D$，$r>4$。则

$$
\operatorname{Tr}(\Pi_2\rho^2)\ \le\ \tau(r)\,\Lambda^2,\qquad \tau(r)=\max\Bigl(\frac4{1+r},\ \frac{16}{r^2}\Bigr),
$$

两项都能取到；$r\ge2+2\sqrt2$ 时 $\tau(r)=4/(1+r)$。证明。归一 $\Lambda=1$，在凸紧集 $\{0\le\rho\le I,\ \operatorname{Tr}((\Pi_1-r\Pi_2)\rho)\ge0\}$ 上最大化凸函数 $\operatorname{Tr}(\Pi_2\rho^2)$，最大值在端点取到。$[0,I]$ 里含 $\rho$ 的最小的面的维数是 $k(k+1)/2$，$k$ 是 $\rho$ 严格介于 $0$ 与 $1$ 之间的本征值的个数；所以端点或是落在半空间里的投影，或是超平面与 $[0,I]$ 的至多一维的面的交点 $\Pi'+\epsilon\,ww^{\!\top}$（$\Pi'$ 是秩 $\ell$ 的投影，$w$ 是与它的像正交的单位向量，$0<\epsilon<1$，约束取等）。记 $f_2=\operatorname{Tr}(\Pi_2\Pi')$，$\xi_2=\langle w,\Pi_2w\rangle$；总有 $\operatorname{Tr}(\Pi_1\rho)\le4$。投影：约束给出 $f_2\le\ell/(1+r)$ 与 $\operatorname{Tr}(\Pi_1\Pi')\ge\ell r/(1+r)$，$\ell\ge5$ 时后者大于 $4$，所以值 $f_2\le4/(1+r)$。第二类，$\ell\ge5$：$\operatorname{Tr}(\Pi_1\rho)=r(\ell+\epsilon)/(1+r)>4$，不可能。第二类，$\ell\le3$：值 $f_2+\epsilon^2\xi_2\le\operatorname{Tr}(\Pi_2\rho)=(\ell+\epsilon)/(1+r)<4/(1+r)$。第二类，$\ell=4$：$\Pi'+ww^{\!\top}$ 是秩 $5$ 的投影，在第一份上的迹不超过 $4$，所以 $f_2+\xi_2\ge1$；约束取等给出 $f_2=(4+\epsilon)/(1+r)-\epsilon\xi_2$，代入得 $\xi_2(1-\epsilon)\ge(r-3-\epsilon)/(1+r)$，于是值 $(4+\epsilon)/(1+r)-\epsilon(1-\epsilon)\xi_2\le\bigl(4+\epsilon(4-r)+\epsilon^2\bigr)/(1+r)$；又 $\operatorname{Tr}(\Pi_1\rho)=r(4+\epsilon)/(1+r)\le4$，即 $\epsilon\le4/r$；右边对 $\epsilon$ 是凸的，在 $\epsilon=0$ 处是 $4/(1+r)$，在 $\epsilon=4/r$ 处是 $16/r^2$。取到：第一份的三格加一个倾斜的单位向量张成的秩 $4$ 的投影，倾斜使约束取等，给出 $4/(1+r)$；$I_4\oplus\tfrac4r\,ww^{\!\top}$（$w$ 在第二份里）给出 $16/r^2$。

**定理 U。** 设 $0<c<1$。记

$$
\varsigma(U)=\tfrac14(1-U)^2+U^2,\qquad \vartheta_c(U)=\frac{c^2+(1-c^2)U}{\bigl(c+(1-c)\varsigma(U)\bigr)^2},\qquad \omega_c(U)=2c\,\varsigma(U)+(1-c)\varsigma(U)^2-(1+c)U,
$$

$U_c(c)$ 为 $\omega_c$ 在 $(0,\tfrac15)$ 里唯一的零点。若 $U<\tfrac15$，则一拍之后 $U'\le\vartheta_c(U)\,U$；$\vartheta_c$ 在 $[0,\tfrac15]$ 上递增，且 $\vartheta_c(U)<1$ 当且仅当 $U<U_c(c)$。所以 $U_0<U_c(c)$ 时，对每一条门序列 $\operatorname{Tr}D_n\le U_n\le\vartheta_c(U_0)^nU_0$：第一份胜出，较轻一份的权重按几何级数消失。

证明。(i) $\rho^2\le\Lambda\rho$，由一拍后两份的迹的式子，未归一的 $\operatorname{Tr}D'\le c^2\Lambda\operatorname{Tr}D+(1-c^2)\sum_{j\in2}\rho_{jj}^2$。(ii) 未归一时，一拍之后的最大本征值是 $\lambda_{\max}(D_\eta(\rho))^2$，而 $\lambda_{\max}(D_\eta(\rho))\ge\langle v,D_\eta(\rho)v\rangle=c\Lambda+(1-c)\sum_iv_i^2\rho_{ii}$。(iii) $\rho\ge\Lambda vv^{\!\top}$ 给出 $\rho_{ii}\ge\Lambda v_i^2$。在第二份的四格上记 $d_j=\rho_{jj}/\Lambda$、$\pi_j=v_j^2$：$\pi_j\le d_j$，$\sum_jd_j=U$，$\sum_j\pi_j=\gamma_2\le U$；第一份上 $\sum_{i\in1}v_i^2\rho_{ii}/\Lambda\ge\sum_{i\in1}v_i^4\ge\tfrac14\gamma_1^2$。合起来

$$
\frac{U'}{U}\ \le\ \frac{c^2+(1-c^2)\Sigma_2/U}{\bigl(c+(1-c)\Sigma_v\bigr)^2},\qquad \Sigma_2=\sum_jd_j^2,\qquad \Sigma_v=\tfrac14(1-\gamma_2)^2+\sum_j\pi_jd_j .
$$

(iv) $\Sigma_v$ 对 $\pi_j$ 的偏导数是 $-\tfrac12(1-\gamma_2)+d_j\le\tfrac12(3U-1)<0$，所以在盒子 $0\le\pi_j\le d_j$ 上它在 $\pi_j=d_j$ 处最小：$\Sigma_v\ge\tfrac14(1-U)^2+\Sigma_2$。(v) 代入之后，右边对 $\Sigma_2$ 的导数是 $(1-c)\bigl(c(1+c-2cU)+(1-c^2)(\tfrac14(1-U)^2-\Sigma_2)\bigr)$ 的正倍数，为正，因为 $\tfrac14(1-U)^2\ge0.16>0.04\ge U^2\ge\Sigma_2$；所以在 $\Sigma_2=U^2$ 处最大，这就是 $\vartheta_c(U)$。(vi) $\varsigma'(U)=\tfrac12(5U-1)<0$，所以 $\varsigma$ 在 $[0,\tfrac15]$ 上递减、$\vartheta_c$ 递增；$\bigl(c+(1-c)\varsigma\bigr)^2-\bigl(c^2+(1-c^2)U\bigr)=(1-c)\,\omega_c(U)$，所以 $\vartheta_c<1$ 当且仅当 $\omega_c>0$；$\omega_c'=2\bigl(c+(1-c)\varsigma\bigr)\varsigma'-(1+c)<0$，$\omega_c(0)=\tfrac1{16}(1+7c)>0$，$\omega_c(\tfrac15)=-\tfrac4{25}(1-c)<0$，所以零点唯一。最后，$U<U_c(c)$ 时 $U'<U$，所以 $U_n$ 递减、一直小于 $U_c(c)$，每拍的因子不超过 $\vartheta_c(U_0)$；$\operatorname{Tr}D_n=U_n\Lambda_n\le U_n$。证明只用到 $v$ 是某个最大本征向量（重数不影响）与去相干在一组按份分开的标准正交基里取对角。把 $U$ 里的 $\operatorname{Tr}D$ 换成 $\lambda_{\max}(D)$ 时这个证明不能照搬：(i) 里 $\operatorname{Tr}D'$ 的界可以换成未归一的 $\lambda_{\max}(D')\le c^2\Lambda\lambda_{\max}(D)+(1-c^2)\lambda_{\max}(D)^2$（由 $\rho^2\le\Lambda\rho$ 得跨叶块 $B$ 满足 $B^{\!\top}B\le\Lambda D-D^2$，再用 $\lambda_{\max}$ 的次可加性与“去相干不增大最大本征值”），但 (iii) 到 (v) 用到 $\sum_jd_j=U$，而那时 $\sum_jd_j=\operatorname{Tr}D/\Lambda$ 可以到 $\lambda_{\max}(D)/\Lambda$ 的四倍，(iv)(v) 的耦合随之失效；这一形式没有证明，一拍的数值搜索也没有找到反例（`NUM`）。

$U_c(c)$ 的值（截断）与由它得到的上界 $4/U_c(c)$（向上舍入）：

| $c$ | $0.3$ | $0.5$ | $0.7$ | $0.8$ | $0.9$ | $0.95$ | $0.99$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $U_c(c)$ | $0.11938\ldots$ | $0.14924\ldots$ | $0.17260\ldots$ | $0.18257\ldots$ | $0.19166\ldots$ | $0.19591\ldots$ | $0.19919\ldots$ |
| $4/U_c(c)$ | $33.5062$ | $26.8014$ | $23.1745$ | $21.9087$ | $20.8700$ | $20.4168$ | $20.0807$ |

$c\to1^-$ 时 $U_c(c)=\tfrac15-\tfrac2{25}(1-c)+O((1-c)^2)$：在 $c=1$、$U=\tfrac15$ 处 $\omega_c=0$、$\partial_U\omega_c=-2$、$\partial_c\omega_c=\tfrac4{25}$，由隐函数定理即得。$U_c(c)$ 随 $c$ 递增：$\partial_c\omega_c=2\varsigma-\varsigma^2-U=\tfrac1{16}(1-U)(25U^3+5U^2-21U+7)>0$（$0\le U\le\tfrac15$），而 $\omega_c$ 对 $U$ 递减；$c\to0^+$ 时它趋于 $\varsigma(U)^2=U$ 在 $(0,\tfrac15)$ 里的根 $0.05174\ldots$，所以对每个 $0<c<1$ 有 $4/U_c(c)<77.31$。$u_*\le\tfrac17$，而 $\omega_c$ 对 $U$ 递减，所以 $U_c(c)>u_*$ 当且仅当 $\omega_c(u_*)>0$；展开得 $\omega_c(u_*)=-2^{-20}(1+7c)(7c^2-6c+15)\,S(c)$，$S(c)=1225c^6-4550c^5+5415c^4-1300c^3-6841c^2+1082c+873$，$7c^2-6c+15>0$，$S(0)>0>S(1)$，由斯图姆序列 $S$ 在 $(0,1)$ 里只有一个根 $c=0.450936\ldots$。所以 $c>0.450936\ldots$ 时 $U_c(c)>u_*$，$c<0.450936\ldots$ 时 $U_c(c)<u_*$。

**推论。**

1. $r_{\mathrm{best}}(c)\le4/U_c(c)$：权重之比 $r>4/U_c(c)$ 时 $U\le4/r<U_c(c)$。
2. 两拍的界。设 $r>4$，记 $\gamma^*=\min\bigl(\tfrac4{1+r},\tfrac12\bigr)$，$\mu(r)=\tfrac14\bigl((1-\gamma^*)^2+\gamma^{*2}\bigr)$，

   $$
   \hat U_c(r)=\frac{c^2\,\tau(r)+(1-c^2)\,16/r^2}{\bigl(c+(1-c)\mu(r)\bigr)^2}.
   $$

   权重之比大于 $r$ 的态，一拍之后 $U'\le\hat U_c(r)$。证明：分子用一拍后两份的迹的式子、平方之后第二份的份额的界与 $\sum_{j\in2}\rho_{jj}^2\le(\operatorname{Tr}D)^2\le(4\Lambda/r)^2$；分母用 (ii)、(iii) 与 $\sum_iv_i^4\ge\tfrac14(\gamma_1^2+\gamma_2^2)$，而 $\gamma_2\le4/(1+r)$，$(1-x)^2+x^2$ 在 $[0,\tfrac12]$ 上递减、在 $x=\tfrac12$ 处最小，所以 $\tfrac14(\gamma_1^2+\gamma_2^2)\ge\mu(r)$。$\hat U_c$ 对 $r$ 递减，所以 $\hat U_c(r)<U_c(c)$ 时，权重之比大于 $r$ 的一份一拍之后满足定理 U 的条件，对每一条门序列胜出。记 $r_{\mathrm{pot}}(c)$ 为 $4/U_c(c)$ 与使 $\hat U_c(r)<U_c(c)$ 的 $r$ 的下确界中较小的一个，于是 $r_{\mathrm{best}}(c)\le r_{\mathrm{pot}}(c)$。$r_{\mathrm{pot}}(c)$ 按三十位以上有效数字求值、向上舍入，见本节的合表；它与 J.5 的上界交于 $c=0.708337\ldots$（数值根），但下面的加细在合表的每一点上都比它小。
3. $\lim_{c\to1^-}r_{\mathrm{best}}(c)=19$。设 $r_0>19$。$c\to1^-$ 时 $\hat U_c(r_0)\to\tau(r_0)=4/(1+r_0)<\tfrac15$，而 $U_c(c)\to\tfrac15$，所以 $c$ 足够接近 $1$ 时 $\hat U_c(r_0)<U_c(c)$，$r_{\mathrm{best}}(c)\le r_0$：上极限不超过 $19$。下极限不小于 $19$ 是第 4 节的结论。$c=1$ 时 $r_{\mathrm{best}}=\infty$（第 4 节），所以极限与 $c=1$ 处的值不同。
4. 用 $U$ 说的最好门槛。记 $U_{\mathrm{best}}(c)$ 为使“$U_0$ 小于它的一份对每一条门序列都胜出”成立的数的上确界。则 $U_c(c)\le U_{\mathrm{best}}(c)\le\tfrac15$：下界是定理 U；上界来自第 5 节的整体纯态 $\psi=(\mathbf 1,\ e_1)$，它的 $\Lambda=5$、$\operatorname{Tr}D=1$，$U=\tfrac15$，第一份不胜出。所以 $c\to1^-$ 时 $U_{\mathrm{best}}(c)\to\tfrac15$。
5. J.5 结论 8 第 3 条第三个条件的来源，以及它与第一个条件的关系：“$u_0<u_*$ 或 $U_0<U_c(c)$”推出第一份胜出。$c>0.450936\ldots$ 时 $U_c(c)>u_*$，而 $U\le u_0$，所以后者包含前者。$c$ 更小时 $u_*>U_c(c)$，但 $U_0<u_*$ 推不出 $u_0<u_*$，所以不能把两者合成“$U_0<\max(u_*,U_c(c))$”。

**$\tfrac15$ 从哪里来（解释）。** 去相干只留下对角元的份量。第一份的最大本征向量至少要铺在它的四格上，第二份却可以集中在一格上；五格等幅的纯态 $\psi$ 第一份四格、第二份一格，各格的对角元相等，恰好不分胜负，它的 $U$ 正是 $\tfrac15$。定理 U 的门槛 $U_c(c)$ 比 $\tfrac15$ 小约 $\tfrac{0.16(1-c)}{1+c}$，这是只看一拍的代价：在 $\psi$ 上一拍之后 $U$ 反而增大（第 10 节）。

**加细的一拍界（手工推导；数表是计算机辅助的证明）。** 推论 2 估一拍之后的最大本征值时只用了试探向量 $v$ 与 $\rho_{ii}\ge\Lambda v_i^2$。权重之比接近 $19$ 时第一份的迹接近 $3.8\Lambda$，它的四个对角元都必须接近 $\Lambda$，这一点没有用上。以下固定一个门槛 $r>4$（与第 6、7 节的 $r=\operatorname{Tr}A$ 不同），设权重之比不小于 $r$，记 $T_1=\operatorname{Tr}A/\Lambda$（于是 $rU\le T_1\le4$），并在第一份的四格上同样记 $d_i=\rho_{ii}/\Lambda$、$\pi_i=v_i^2$。

1. (N1) $\lambda_{\max}(D_\eta(\rho))\ge\max_i\rho_{ii}\ge\tfrac14T_1\Lambda$：去相干不改变对角元，最大本征值不小于对角元的最大值。
2. (N2) $\sum_iv_i^2\rho_{ii}/\Lambda\ge \mathcal L(T_1,\gamma_2)=\max\bigl(\tfrac14\gamma_1^2,\ (T_1-3)_+\gamma_1\bigr)+\tfrac14\gamma_2^2$：$\rho\le\Lambda$ 给出第一份每格 $d_i\le1$，所以 $d_i\ge T_1-3$；连同 $d_i\ge\pi_i$，第一份上 $\sum_i\pi_id_i\ge\max\bigl(\sum_i\pi_i^2,\ (T_1-3)_+\gamma_1\bigr)$，而 $\sum_i\pi_i^2\ge\tfrac14\gamma_1^2$；第二份上 $\sum_j\pi_jd_j\ge\sum_j\pi_j^2\ge\tfrac14\gamma_2^2$。
3. (N3) 写 $\rho=\Lambda vv^{\!\top}+\rho_\perp$，$0\le\rho_\perp\le\Lambda P_\perp$。「最大本征向量的份额」的证明里的那组方向是 $P_\perp\Pi_1P_\perp$ 在 $v^\perp$ 上的本征向量，本征值是 $1$（三重，第一份里与 $\Pi_1v$ 正交）、$0$（三重，第二份里与 $\Pi_2v$ 正交）与 $\gamma_2$（方向 $(\sqrt{\gamma_2}\,\hat v_1,\,-\sqrt{\gamma_1}\,\hat v_2)$，$P_\perp\Pi_2P_\perp$ 在它上面是 $\gamma_1$）。两份的迹只依赖 $\rho_\perp$ 在这组方向上的对角元，所以

   $$
   T_1=\gamma_1+\mathfrak e_1+\mathfrak e_0\gamma_2,\qquad U=\gamma_2+\mathfrak e_2+\mathfrak e_0\gamma_1,\qquad 0\le\mathfrak e_1,\mathfrak e_2\le3,\quad 0\le\mathfrak e_0\le1,
   $$

   $\mathfrak e_1,\mathfrak e_2$ 是 $\rho_\perp/\Lambda$ 在两组三维上的迹，$\mathfrak e_0$ 是它在最后那个方向上的对角元。反过来，每组这样的 $(\mathfrak e_0,\mathfrak e_1,\mathfrak e_2)$ 都能取到（取 $\rho_\perp$ 在这组方向上为对角），所以 (N3) 恰好刻画了 $(T_1,U,\gamma_2)$ 能取的值。特别地 $\gamma_2\le U$。

记 $\mathcal N(U)=c^2\min\bigl(U,\tau(r)\bigr)+(1-c^2)U^2$。未归一时一拍之后第二份的迹不超过 $\Lambda^2\mathcal N(U)$：由一拍后两份的迹的式子，$\operatorname{Tr}(\Pi_2\rho^2)$ 不超过 $\Lambda\operatorname{Tr}D$（$\rho^2\le\Lambda\rho$），也不超过 $\tau(r)\Lambda^2$（平方之后第二份的份额），而 $\sum_{j\in2}\rho_{jj}^2\le(\operatorname{Tr}D)^2$。由定理 U 证明的 (ii) 与 (N1)(N2)，一拍之后

$$
U'\ \le\ \mathcal U_1=\frac{\mathcal N(U)}{\max\bigl(c+(1-c)\mathcal L(T_1,\gamma_2),\ \tfrac14T_1\bigr)^2}.
$$

右边对 $T_1$ 不增，而 $T_1\ge rU$，所以可以把 $T_1$ 换成 $rU$；(N3) 给出 $rU\le T_1\le3+\gamma_1+\mathfrak e_0\gamma_2$。$U<U_c(c)$ 的态已由定理 U 胜出，只需看 $U_c(c)\le U\le\tfrac4r$。设 $r\ge5$（于是 $\tau(r)=\tfrac4{1+r}$）。在 (N3) 里对 $\mathfrak e_0$ 取最大（$\mathfrak e_0\le(U-\gamma_2)/\gamma_1<1$），得 $\gamma_2\le\gamma_{\max}(U)$：$U\le\tau(r)$ 时 $\gamma_{\max}(U)=U$，否则 $\gamma_{\max}(U)=(4-rU)/(5-(r+1)U)$；$rU\ge1$ 时 $[0,\gamma_{\max}(U)]$ 里的每个值都能在 $T_1=rU$ 时取到。$\gamma_2<\tfrac13$ 时 $\mathcal L$ 对 $\gamma_2$ 严格递减：$\tfrac14\gamma_1^2+\tfrac14\gamma_2^2$ 的导数是 $\gamma_2-\tfrac12<0$；$(T_1-3)_+\gamma_1$ 一项取到最大时 $(T_1-3)_+\ge\tfrac14\gamma_1>\tfrac12\gamma_2$，那一支的导数 $-(T_1-3)_++\tfrac12\gamma_2<0$。$r>11$ 时 $\gamma_{\max}(U)\le\tfrac4{1+r}<\tfrac13$，所以上确界在 $\gamma_2=\gamma_{\max}(U)$ 取到，化成对 $U$ 的一元上确界，折点在 $U=\tau(r)$：

$$
\sup_{U_c(c)\le U\le4/r}\ \frac{\mathcal N(U)}{\max\bigl(c+(1-c)\mathcal L\bigl(rU,\gamma_{\max}(U)\bigr),\ \tfrac14rU\bigr)^2}.
$$

它小于 $U_c(c)$ 时，权重之比大于 $r$ 的一份要么已有 $U<U_c(c)$，要么一拍之后 $U'<U_c(c)$，都由定理 U 对每一条门序列胜出，所以 $r_{\mathrm{best}}(c)\le r$。

**证书（计算机辅助的证明）。** 对给定的 $r$ 与 $c$ 的区间 $[c_a,c_b]$（单点时 $c_a=c_b$）：先取有理数 $u_{\mathrm{lo}}$，使 $\omega_c(u_{\mathrm{lo}})$ 在 $c=c_a$ 与 $c=c_b$ 处都为正；$\omega_c$ 对 $c$ 是一次的，所以在整个区间上为正，由定理 U 的证明 $U_c(c)>u_{\mathrm{lo}}$。再把 $[u_{\mathrm{lo}},4/r]$ 在 $\tau(r)$ 处切开，自适应地二分成盒子；每个盒子上由单调性给出上确界里的式子的上界：$\mathcal N$ 对 $U$ 与 $c$ 递增（因为 $\min(U,\tau(r))\ge U^2$），$c+(1-c)\mathcal L$ 对 $c$ 递增（$\mathcal L\le1$），$(rU-3)_+$ 对 $U$ 递增，$\gamma_{\max}$ 在第一段递增、在第二段递减；所以分子取盒子的右端与 $c_b$，分母取左端、$c_a$ 与 $\gamma_{\max}$ 在盒子上的上界。要求每个盒子上的上界都小于 $u_{\mathrm{lo}}$。全部是精确的有理数运算，没有舍入。下面的合表里每个数都通过证书，减去 $0.0001$ 就不通过。证明的数学内容是上面的界与单调性，程序只负责有限多个盒子上的有理数求值；结论依赖程序实现了所述算法，不是形式验证；本节的证书都由两套各自独立写成的程序分别算出：第一套如上，用精确的有理数；第二套用向外舍入的区间算术，在 $(U,\gamma_2)$ 上直接对原式切盒子，不用上面的单调性。两套都证到合表中间三行的每一个数、三条区间形式的结论与下面 $1-c\le\tfrac1{10}$ 一段的三个结论（两量论证在 $c=0.995$ 一格只由第一套算出；它等于同列多用最大对角元的一拍界，由后者的证书推出）；文中的盒子数是第一套的。区间形式：$[0.69,0.9]$ 上取 $r=18.2$，$c$ 分 $22$ 个区间、共 $2795$ 个盒子全部通过，所以这一段上一致地 $r_{\mathrm{best}}(c)\le18.2$。

**多用最大对角元的一拍界（手工推导；数表是计算机辅助的证明）。** 设 $r\ge5$、$(1+c)r\ge8$，记 $d_{\max}=\max_i\rho_{ii}/\Lambda$（八格里的最大值）。权重之比不小于 $r$、$U_c(c)\le U\le\tfrac4r$ 的态，一拍之后

$$
U'\ \le\ \mathcal U_2=\frac{\mathcal N(U)}{\Delta^2},\qquad \Delta=\min_{\mathfrak d\ge rU/4}\max\Bigl(\mathfrak d,\ c+(1-c)\bigl[\max\bigl(\tfrac14\gamma_1^2,\ (rU-3\mathfrak d)\gamma_1\bigr)+\gamma_2U\bigr]\Bigr),
$$

其中 $0\le\gamma_2\le\gamma_{\max}(U)$。$\max$ 里的第二项对 $\mathfrak d$ 不增，所以 $\Delta$ 有闭式：若它在 $\mathfrak d=\tfrac14rU$ 处不超过 $\tfrac14rU$，则 $\Delta=\tfrac14rU$；否则令 $\mathfrak d^*=\bigl[c+(1-c)(rU\gamma_1+\gamma_2U)\bigr]/\bigl(1+3(1-c)\gamma_1\bigr)$，若 $(rU-3\mathfrak d^*)\gamma_1\ge\tfrac14\gamma_1^2$，则 $\Delta=\mathfrak d^*$，否则 $\Delta=c+(1-c)(\tfrac14\gamma_1^2+\gamma_2U)$。

证明。(a) $\lambda_{\max}(D_\eta(\rho))/\Lambda\ge\max\bigl(d_{\max},\ c+(1-c)\sum_iv_i^2d_i\bigr)$：(N1) 与定理 U 证明的 (ii)。(b) 第一份每格 $d_i\le d_{\max}$，所以 $d_i\ge T_1-3d_{\max}$，于是 $\sum_{i\in1}\pi_id_i\ge\max\bigl(\tfrac14\gamma_1^2,\ (T_1-3d_{\max})\gamma_1\bigr)$。(c) 第二份上 $\sum_j\pi_jd_j\ge\Sigma_2-(U-\gamma_2)U$：$d_j-\pi_j\ge0$，$\sum_j(d_j-\pi_j)=U-\gamma_2$，$d_j\le U$，所以 $\sum_j(d_j-\pi_j)d_j\le(U-\gamma_2)U$。(d) 分子不超过 $c^2\min(U,\tau(r))+(1-c^2)\Sigma_2$，且 $\Sigma_2\le U^2$。(e) $d_{\max}\ge\tfrac14T_1$。(f) 由 (a) 到 (e)，$U'$ 不超过把 $\mathcal U_2$ 里的 $\gamma_2U$ 换成 $\Sigma_2-(U-\gamma_2)U$、分子里的 $U^2$ 换成 $\Sigma_2$、$rU$ 换成 $T_1$ 所得的值。$\Sigma_2$ 增加时，这个值的分子按 $1-c^2$ 倍增加，$\Delta$ 至多按 $1-c$ 倍增加，所以它对 $\Sigma_2$ 不减，只要 $(1+c)\Delta\ge2\times$分子；而 $\Delta\ge\tfrac14T_1\ge\tfrac14rU$（$\mathfrak d$ 的约束），分子不超过 $c^2U+(1-c^2)U^2\le U$，$(1+c)r\ge8$。于是可取 $\Sigma_2=U^2$，此时 $\Sigma_2-(U-\gamma_2)U=\gamma_2U$。(g) $\Delta$ 对 $T_1$ 不减（约束 $\mathfrak d\ge\tfrac14T_1$ 随 $T_1$ 收紧，括号里的式子随 $T_1$ 增大），所以取 $T_1=rU$；$\gamma_2$ 的范围同上。这里不需要对 $\gamma_2$ 的单调性：$\Delta$ 对 $\gamma_1$ 与 $\gamma_2U$ 都不减，证书在 $(U,\gamma_2)$ 上二维地切盒子，盒子与可行集不相交时跳过，其余同上。区间形式：$[0.69,0.9]$ 上取 $r=17.8$，$c$ 分 $8$ 个区间、共 $2583$ 个盒子全部通过。

**两量论证（手工推导；数表是计算机辅助的证明）。** 只看一拍、要求 $U'<U_c(c)$ 的论证有一个下限（本节末），要更低就要多看几拍。两量论证同时跟踪 $U$ 与权重之比。引理：设 $r\ge5$、$(1+c)r\ge8$，$\mathfrak k<1$ 是一个固定的数（证书里怎样取见本段后半）；若对每个 $U\in[U_c(c),4/r]$ 与 $\gamma_2\in[0,\gamma_{\max}(U)]$，(i) $\mathcal U_2<U_c(c)$ 与 (ii) “$\tfrac14rU^2\ge\mathcal N(U)$ 且 $\mathcal U_2\le\mathfrak k U$”至少一条成立，则 $r_{\mathrm{best}}(c)\le r$。证明。$\operatorname{Tr}(\Pi_1\rho^2)\ge\operatorname{Tr}\bigl((\Pi_1\rho\Pi_1)^2\bigr)\ge\tfrac14(\operatorname{Tr}A)^2$ 与 $\sum_{i\in1}\rho_{ii}^2\ge\tfrac14(\operatorname{Tr}A)^2$（柯西不等式）给出：未归一时一拍之后第一份的迹不小于 $\tfrac14(\operatorname{Tr}A)^2=\tfrac14T_1^2\Lambda^2\ge\tfrac14r^2U^2\Lambda^2$，第二份的迹不超过 $\Lambda^2\mathcal N(U)$。所以 (ii) 成立时一拍之后的权重之比不小于 $r^2U^2/(4\mathcal N(U))\ge r$，而 $U'\le\mathfrak k U$。从权重之比大于 $r$ 的态出发，只要还没有 $U<U_c(c)$，每一拍或者由 (i) 进入 $U<U_c(c)$，或者由 (ii) 保持权重之比不小于 $r$、把 $U$ 至少乘以 $\mathfrak k$；$U_n\le\mathfrak k^nU_0$，所以有限拍内进入 $U<U_c(c)$，此后由定理 U 胜出。证书在每个盒子上先核对 (i)，不行再核对 (ii)：盒子左端的 $\tfrac14rU^2$ 不小于分子在盒子上的上界，且 $\mathcal U_2$ 在盒子上的上界小于盒子左端的 $U$；$\mathfrak k$ 取走 (ii) 的盒子上这两者之比的最大值，有限多个小于一的有理数的最大值仍小于一。$c=0.67$ 时这样证得 $14.2657$，大于 $r_Q(0.67)=13.5367\ldots$；$c=0.68$ 时证得 $14.3144$，小于 $r_Q(0.68)=15.0266\ldots$：在所列的点上，两量论证从 $c$ 介于 $0.67$ 与 $0.68$ 之间起比 $r_Q$ 好。区间形式：$[0.68,0.9]$ 上取 $r=16.8$，$c$ 分 $9$ 个区间、共 $8307$ 个盒子全部通过，$\mathfrak k<0.99997$，所以 $0.68\le c\le0.9$ 时 $r_{\mathrm{best}}(c)\le16.8$。

**合表。** 每格是该方法在该 $c$ 证得的上界（向上舍入到四位小数）；$r_{\mathrm{pot}}$ 与仅由 J.5 一行以三十位以上有效数字求值，中间三行是上面的证书；“—”表示没有算。

| $c$ | $0.6$ | $0.65$ | $0.7$ | $0.75$ | $0.8$ | $0.85$ | $0.9$ | $0.95$ | $0.98$ | $0.99$ | $0.995$ | $0.999$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $r_{\mathrm{pot}}(c)$ | $24.5612$ | $23.6259$ | $22.7832$ | $22.0176$ | $21.3173$ | $20.6725$ | $20.0754$ | $19.5197$ | $19.2039$ | $19.1013$ | $19.0505$ | $19.0101$ |
| 加细的一拍界 | $16.8531$ | $17.2328$ | $17.6192$ | $18.0103$ | $17.7183$ | $17.7132$ | $18.1004$ | $18.5253$ | $18.8041$ | $18.9011$ | $18.9503$ | $18.9901$ |
| 多用最大对角元的一拍界 | — | $14.8136$ | $15.3147$ | $15.8800$ | $16.4734$ | $17.1042$ | $17.7550$ | $18.3999$ | $18.7686$ | $18.8861$ | $18.9436$ | $18.9888$ |
| 两量论证 | $13.9372$ | $14.1696$ | $14.4128$ | $14.6645$ | $15.1152$ | $15.7989$ | $16.7222$ | $18.0266$ | $18.7686$ | $18.8861$ | $18.9436$ | $18.9888$ |
| 仅由 J.5 | $8.4646$ | $11.4017$ | $19.6053$ | $40.96$ | $48.4849$ | $61.3909$ | $87.6713$ | $167.3203$ | $407.1247$ | $807.0618$ | $1607.0308$ | $8007.0062$ |

每一列里最小的一格就是这个 $c$ 上已证的最好上界：$c=0.6,\ 0.65$ 时是 J.5 的 $r_Q(c)$，$c\ge0.7$ 时是两量论证；$c\ge0.98$ 时两量论证与多用最大对角元的一拍界相同，条件 (ii) 不起作用。加细的一拍界不随 $c$ 单调：数值上 $c\le0.8$ 时上确界在 $U=U_c(c)$ 取到，$c\ge0.9$ 时在折点 $U=\tau(r)$ 取到（`NUM`）。

**对每个 $0<c<1$，$r_{\mathrm{best}}(c)<19$（计算机辅助的证明）。** 分三段。

1. $c<\sqrt{19/39}=0.69798\ldots$（手工推导）：$k_c(19)=3420-7020c^2>0$，而 $k_c$ 的顶点 $(48-30c^2)/(24-42c^2)$ 随 $c^2$ 递增，在 $c^2=\tfrac{19}{39}$ 处是 $\tfrac{1302}{138}<19$，所以 $19>r_Q(c)$；$c<\sqrt{4/7}$，由 J.5，$r_{\mathrm{best}}(c)\le r_Q(c)<19$。
2. $0.68\le c\le0.9$：两量论证取 $r=16.8$，上面的区间证书。
3. $0<1-c\le\tfrac1{10}$：加细的一拍界取 $r=19-8\eta$，$\eta=1-c$（J.5 的记号），精确的多项式证书。先证 $U_c(1-\eta)\ge\tfrac15-\tfrac2{25}\eta-\tfrac1{20}\eta^2$：把右边代入 $\omega_c$，结果被 $\eta^2$ 整除，商在 $[0,\tfrac1{10}]$ 上为正。再在 $U\le\tau(r)$ 与 $U\ge\tau(r)$ 两段上把 $U$ 写成 $\eta$ 与一个归一化参数的有理函数（第一段的长度不超过 $0.169\eta$），分母只用 $c+(1-c)\bigl((rU-3)\gamma_1+\tfrac14\gamma_2^2\bigr)$：把上确界里的式子小于这个下界的不等式通分，分子被 $\eta$ 整除，商在整个参数区域上为正，分母的符号也逐段核对。正性的核对是对有理系数的多项式在盒子上按单项式取上下界，不行就二分，全部精确；两段各用了 $99$ 与 $65$ 个盒子。同法得到 $1-c\le\tfrac1{40}$ 时 $r_{\mathrm{best}}(c)\le19-9.5(1-c)$，$1-c\le\tfrac1{200}$ 时 $r_{\mathrm{best}}(c)\le19-9.9(1-c)$。

更确切地：$c<\sqrt{19/39}$ 时 $r_{\mathrm{best}}(c)\le r_Q(c)<19$；$0.68\le c\le0.9$ 时 $r_{\mathrm{best}}(c)\le16.8$；$0<1-c\le\tfrac1{10}$ 时 $r_{\mathrm{best}}(c)\le19-8(1-c)$。$r_Q$ 随 $c$ 递增，$r_Q(0.68)<15.03$，所以 $\sup_{0<c\le0.9}r_{\mathrm{best}}(c)\le16.8$。数值上加细的一拍界在 $c\to1$ 时接近 $19-10(1-c)$，系数 $10$ 只是数值（第 10 节）。

**方法的极限（`NUM`）。** 只看一拍、要求 $U'<U_c(c)$ 的论证，证不到低于 $r_{\mathrm{fam}}(c)$ 的数。$r_{\mathrm{fam}}(c)$ 来自一个显式的族（不是五槽族）$\rho=vv^{\!\top}+\mathfrak t E$：$v$ 只落在第一份的一格与第二份的一格上，$E$ 是第一份里另三格上的投影（「最大本征向量的份额」里取等的例子），$0\le\mathfrak t\le1$；它是这个族里一拍之后 $U'\ge U_c(c)$ 的态的权重之比的上确界，下表截断到三位小数。

| $c$ | $0.7$ | $0.75$ | $0.8$ | $0.85$ | $0.9$ | $0.95$ | $0.99$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $r_{\mathrm{fam}}(c)$ | $15.081$ | $15.608$ | $16.187$ | $16.816$ | $17.495$ | $18.223$ | $18.840$ |

$c=0.9$ 时在一般的八维态上对 $64$ 个参数爬山：权重之比为 $17$ 时一拍之后的 $U'$ 最大到 $0.1959$，大于 $U_c(0.9)=0.19166\ldots$；为 $17.5$ 时只到 $0.1902$，与 $r_{\mathrm{fam}}(0.9)$ 一致。多用最大对角元的一拍界在 $c=0.9$ 时是 $17.7550$，离这个下限还差约 $0.26$；要在 $c=0.9$ 处明显低于它，只能离开一拍的框架，两量论证就是这样做的。两量论证本身也有极限：在这个族上，$c=0.9$ 时它在 $r=15$ 失效（有态一拍之后 $U'\ge U_c$，权重之比降到 $14.728$），直到 $r\approx15.3$ 仍有这样的态，在 $r=16$ 不失效；一般的态上的对抗搜索（第 9 节）在 $r=15$ 找到违反、在 $r=15.8$ 没有找到；所以它在 $c=0.9$ 的极限约在 $15.3$ 与 $15.8$ 之间。

## 数值（`NUM`）

- 族的临界比 $\varrho_{\mathrm{crit}}(c)$（定义与已证的两侧界见第 1 节）：在五槽族里相干取满，只用带符号置换的门，对每个 $b$ 沿 $\delta$ 二分“有限拍进入 $\mathfrak T$”与“满足结论 8 第 3 条的胜出判据”的分界，再对 $b$ 取最大。三十位有效数字的迭代，对 $\delta$ 二分到 $10^{-18}$，对 $b$ 作黄金分割搜索；另两套双精度程序在 $c=0.2,\ 0.3,\ 0.5,\ 0.6$ 上与下表一致到第七位小数。相干不取满（取满时的 $0.9$ 或 $0.99$ 倍）时临界比在所算的每个 $c$ 上都更小。 判据全换成已证的区域（第一份胜出用进入 $\mathcal G$ 而不在两条线上，不胜出用进入 $\mathfrak T$ 或 $b\ge0$ 时的 $\{d\le0,\ \chi\le0\}$）之后，另写的双精度程序重算 $c=0.3,\ 0.6,\ 0.9$，得 $4.2627376$、$6.0019198$、$11.9071253$，与下表一致到第七位小数；分界旁（$\delta$ 只差相对 $10^{-12}$）的轨道 $13$ 到 $23$ 拍就分出胜负。上述判据里，进入 $\mathfrak T$ 而不在两条线上的态由第 3 节的陷阱定理第二份胜出。

  | $c$ | $\varrho_{\mathrm{crit}}$ | 最优的 $b/h$ | $\varrho_1$ |
  | --- | --- | --- | --- |
  | $0.05$ | $4.0058910038$ | $0.37454$ | $4.0058606$ |
  | $0.1$ | $4.0239629316$ | $0.37339$ | $4.0234567$ |
  | $0.2$ | $4.1028987587$ | $0.36916$ | $4.0940550$ |
  | $0.3$ | $4.2627375646$ | $0.35952$ | $4.2124655$ |
  | $0.4$ | $4.5660069646$ | $0.33416$ | $4.3797584$ |
  | $0.5$ | $5.1260149711$ | $0.26646$ | $4.5973364$ |
  | $0.6$ | $6.0019198485$ | $0.17714$ | $4.8668464$ |
  | $0.7$ | $7.2470819634$ | $0.09883$ | $5.1900786$ |
  | $0.8$ | $9.0428156547$ | $0.03546$ | $5.5688610$ |
  | $0.9$ | $11.907125258$ | $-0.01521$ | $6.0049609$ |
  | $0.95$ | $14.253034199$ | $-0.03635$ | $6.2450192$ |

- 临界轨道的去向在 $c=\tfrac49$ 切换，与第 1 节对称线上的不动点一致。$c=0.3,\ 0.43$ 时临界轨道趋于平的五槽态 $I_5/5$（$c<\tfrac49$ 时对称线上没有别的不动点）；$c=0.45,\ 0.47,\ 0.49,\ 0.6,\ 0.9$ 时趋于五槽等幅块 $x_+$，$x_+=0.50603,\ 0.64467,\ 0.72112,\ 0.90369,\ 0.99753$，即临界轨道在 $x_+$ 的稳定流形上（$\tfrac49<c<\tfrac12$ 时另一个不动点 $x_-$ 不是它的去向）。两者都在 $\mathfrak T$ 的边界上，权重之比都是 $4$。$b\ge0$、$g>0$ 而永远停在 $\{d>0,\ \chi<0\}$ 或 $\{d<0,\ \chi>0\}$ 的轨道收敛到对称线上的不动点，$c\ge\tfrac12$ 时是 $x_+$，$c<\tfrac49$ 时是 $I_5/5$，这已在 [J.5.18](appendix-j-s05-s18-klein64-family-orbits.md#sec-klein64-family-orbits) 证明（$c=\tfrac12$ 见 J.5.19 第 5 节「角点」）；临界轨道属于这一类只是数值（八十位有效数字的迭代；$c=0.9$ 来自另写的双精度程序）；属于这一类时，$\tfrac49\le c<\tfrac12$ 上它趋于哪一个不动点由 J.5.19 第 5 节「极限的判别」（取 $k=4$）按轨道上的不等式判定。
- 小 $c$（到 $c^5$ 为止已由第 6 节证明，下界一侧依赖第 2 节的计算机辅助的证明；$c^6$ 及以后是形式展开，计算机代数，有理系数精确）：

  $$
  \varrho_{\mathrm{crit}}(c)=4+\tfrac{75}{32}c^2+\tfrac{39975}{8192}c^4+\tfrac{225}{64}c^5+\tfrac{2031075}{1048576}c^6+\tfrac{1575}{16384}c^7+\cdots
  $$

  $c^6$ 及以后的各项依赖三条没有证明的假设。(a) 上确界在相干取满处取到：形式上临界比随相干增大，$c=0.3,\ 0.6$ 时两拍的数值也是如此。(b) 小 $c$ 时临界轨道趋于 $I_5/5$：$I_5/5$ 是一拍的不动点，线性化的乘子是 $2c,\ 2c,\ 2$（手工推导），$c<\tfrac12$ 时它是鞍点；轨道趋于它只是数值（$c=0.1$，以及上一条的 $c=0.3,\ 0.43$）。(c) 临界比由 $I_5/5$ 的稳定流形给出：不用流形、直接迭代一拍、以进入 $\mathfrak T$ 与权重之比超过 $r_Q(c)$ 为两侧判据的二分，在 $c=0.01$ 与级数之差小于 $10^{-18}$；沿 $\delta$ 分界是否只穿过一次、有没有别的不变集给出更大的比值，都没有证明。到 $c^5$ 为止的各项与第 2 节两拍的闭式下界、第 6 节的上界都相同，所以由第 6 节的夹逼得到证明；$c^6$ 的系数 $\tfrac{2031075}{1048576}=1.937\ldots$ 落在那里已证的区间 $[-10,\,86.4]$ 里；同样的形式计算给出两拍的上确界 $\varrho_2(c)$（五槽族里至多两拍进入 $\mathfrak T$ 的态的权重之比的上确界）的 $c^6$ 系数 $-\tfrac{7799325}{1048576}$，与上式相差 $\tfrac{75}8$，差来自第三拍。继续算到 $c^9$ 得到的 $c^8$、$c^9$ 两项（约 $33.81$ 与 $21.09$）只算过一次，唯一的旁证是下表：高精度数值（(c) 的程序）的余项对级数的预测。

  | $c$ | $\varrho_{\mathrm{crit}}$ | $(\varrho_{\mathrm{crit}}-4-\tfrac{75}{32}c^2-\tfrac{39975}{8192}c^4-\tfrac{225}{64}c^5)/c^6$ | 级数到 $c^9$ 的预测 |
  | --- | --- | --- | --- |
  | $0.0025$ | $4.0000146486284594$ | $1.937436$ | $1.937436$ |
  | $0.005$ | $4.0000585968108670$ | $1.938313$ | $1.938313$ |
  | $0.01$ | $4.0002344241511112$ | $1.941347$ | $1.941347$ |
  | $0.02$ | $4.0009382921366844$ | $1.952589$ | $1.952600$ |
  | $0.05$ | $4.0058910038334487$ | $2.028544$ | $2.028953$ |

  $c=0.05,\ 0.1$ 的临界比与第一条的表在所列位数上相同；$c$ 增大时到 $c^9$ 的截断误差显现（$c=0.05$ 时是 $2.028544$ 对 $2.028953$）。
- $c\to1$（双精度，每条轨道至多两百万到四百万拍）：

  | $c$ | $0.9$ | $0.95$ | $0.98$ | $0.99$ | $0.995$ | $0.998$ | $0.999$ |
  | --- | --- | --- | --- | --- | --- | --- | --- |
  | $\varrho_{\mathrm{crit}}$ | $11.9071$ | $14.2530$ | $16.4211$ | $17.4489$ | $18.0948$ | $18.5707$ | $18.7604$ |

  对 $b$ 必须真的求最大：最优的 $b$ 附近临界比随 $b$ 变化很陡，粗格点会明显偏低（例如 $c=0.998$ 时步长 $0.002$ 的格点只给出 $18.566$）；上表 $c\ge0.995$ 的三格用扩展精度迭代、对 $\delta$ 二分到相对 $10^{-14}$、对 $b$ 先扫描再黄金分割，所列各位稳定。最优形状的 $(a+4b)/(4h)$ 趋于 $\tfrac4{19}\approx0.2105$，与第 4 节的构造一致。$19-\varrho_{\mathrm{crit}}$ 按 $(1-c)^p$ 拟合，用相邻两点估出的 $p$ 随 $c$ 单调增大，从 $(0.9,0.95)$ 的 $0.58$ 到 $(0.998,0.999)$ 的 $0.84$，没有稳定下来，所以这些点定不出 $p$。
- $u$：$c=0.3,\ 0.5$ 时，在五槽族里对 $b$ 的格点（步长 $0.02$，最优点附近细化到 $0.001$）求有限拍进入 $\mathfrak T$ 的临界 $\delta$，再取 $u=\delta/\lambda_{\max}(A)$ 的下确界，数值上是 $\tfrac14$，在 $b=h$ 处取到。这只关于五槽族与带符号置换的门，不给出最好门槛的下界。
- $c\ge\tfrac12$ 时 $\mathfrak T$ 内部的态：$c=0.6,\ 0.8,\ 0.9,\ 0.95$ 的样本里 $q=\delta/h$ 确有下降，所以 $q$ 不单调，要每拍的倍率才需要第 3 节的势函数 $\mathfrak P$；这些态第二份胜出已由陷阱定理证明。
- 族外的搜索，没有找到更大的临界比。第一叶任意、第二叶只在 $e_1$、跨叶块只在第一列的态，在只用带符号置换的门时组成一个十五维的不变子空间；在 $c=0.3,\ 0.6$ 上用 Nelder–Mead 单纯形法各从六个起点（三个在族的最优点附近、三个随机）各迭代一百五十次，局部最大值都低于族的临界比（最好的是 $4.256$ 对 $4.263$、$5.978$ 对 $6.002$）。在 $c=0.3,\ 0.6,\ 0.8$ 上从族的最优形状出发，前 $k\le3$ 拍枚举全部 $3^k$ 条行序列，再接三种固定行之一，共 $117$ 种，没有一种的临界比超过全用轴行的序列。别的对称族与更长的前缀没有搜索。 允许换行的一般的八维态（三种行，行序列取前缀加一种固定行），胜负只用定理 U 的证书判定：$c=0.6$ 时从族的最优形状出发，对态与行序列局部爬山 $17157$ 次，$c=0.8$ 时 $7804$ 次，都没有超过起点 $6.0019198$ 与 $9.0428155$；$c=0.6$ 的全局随机搜索最好只到 $5.3496$。权重之比大于 $19$ 的一般的态（$c=0.5,\ 0.7,\ 0.9$ 各 $6.3\times10^5$ 到 $7.1\times10^5$ 个，对手每拍贪心地选行、一直用轴行或随机选行）没有反例，但这些态一拍之后就满足定理 U 的条件，这项检验很弱。把权重之比换成 $\operatorname{Tr}A/\lambda_{\max}(D)$：$c=0.1,\ 0.3,\ 0.5$ 时各从约一百个起点（五槽族、把五槽族的第二份补成摊开的对角、随机的 $D\propto I_4$ 加满相干、秩二的态）出发，对手只用轴标架或每拍贪心地选一个顶点标架，随机爬山找 $\operatorname{Tr}A/\lambda_{\max}(D)$ 尽量大而第一份不胜出的态，最好的是 $4.010662$、$4.244537$、$5.122932$，没有超过五槽族。在五槽族的块（$h=1$，相干取满）上给第二份另外三格各加一个等于 $\delta$ 的对角元，得到 $D\propto I_4$ 的态；只用轴标架、对 $b$ 以步长 $0.01$ 扫描，第一份不胜出的态里 $\operatorname{Tr}A/\lambda_{\max}(D)$ 的最大值是 $4.023962$、$4.262737$、$5.125952$（$b=0.37,\ 0.36,\ 0.27$），权重之比只有约 $1.006$、$1.066$、$1.28$。这三格没有跨叶相干，只用带符号置换的门时每拍只被平方，不影响五槽块的演化；每格与第一份的迹之比 $q$ 满足 $q'\le4q^2$，而 $\operatorname{Tr}A/\lambda_{\max}(D)>4$ 时开始的 $q<\tfrac14$，所以它们相对第一份总是消失，整个态的胜负就是五槽块的胜负。所以这些值就是五槽族在同一个 $b$ 上的临界比，不超过 $\varrho_{\mathrm{crit}}(c)$，都落在第一张表的两端之间；没有迹象表明 $\operatorname{Tr}A/\lambda_{\max}(D)$ 形式的最好常数大于 $r_{\mathrm{best}}(c)$。第 1 节的 $\mathcal G_1$ 不能照搬到一般的态：它的自然推广，即对最大本征向量 $v$ 要求 $\rho_{ii}\ge\rho_{jj}$ 且 $\lvert v_i\rvert\ge\lvert v_j\rvert$ 的锥，并不前向不变，逐项非负的态 $28772$ 次一拍里违反 $82$ 次，带符号的态 $26058$ 次里违反 $437$ 次。
- 上界一侧的检验：(a) 到 (g) 的各条界在十万个随机的态与门（带符号置换、半整型与随机的正交矩阵）上没有违反，最小余量在 $-3.4\times10^{-13}$ 以上（负值只是取等处的舍入）；第 6 节的「此后每拍」：$c=0.02,\ 0.05,\ 0.08,\ 0.1$ 各 $6000$ 个比值不超过 $r_Q$ 的态（五槽族里随机取参数、随机、近纯三类），各配 $20$ 个矩阵（$15$ 个带符号置换、$2$ 个半整型、$3$ 个随机正交），共 $48$ 万对，其中 $\Omega>0$ 的 $141720$ 对没有违反，这些样本上 $(\Omega'-1.9\Omega)/\Omega$ 的最小值是 $2.2523$，这个数只反映抽样：$A=\tfrac r4I_4$、$B=0$、$D=e_1e_1^{\!\top}$、门取单位阵时 $\Omega'/\Omega=2+\tfrac s4$（手工推导），所以 $1.9$ 不能换成大于 $2$ 的数；「第一拍」：$c=0.1,\ 0.08,\ 0.05$ 与 $[0.003,0.1]$ 上均匀随机的 $c$，共 $30000$ 个比值在 $\overline\varrho(c)$ 与 $r_Q(c)$ 之间的态（五槽族里取参数并加小扰动、随机两类），各配 $4$ 个矩阵（单位阵、$2$ 个半整型、$1$ 个随机正交），共 $12$ 万拍，没有违反，一拍之后比值不超过 $r_Q$ 的拍里 $\Omega^{\sharp\prime}/c^6$ 的最小值是 $134.6$；「第一拍」的 $\Omega^{\sharp\prime}\ge\Phi^\sharp(\nu)$ 在情形 (I) 的 $32488$ 个样本上、(h) 在 $40000$ 个随机的态与门上都没有违反，最小余量在 $-1.7\times10^{-14}$ 以上（负值只是取等处的舍入）；$c=0.1$ 到 $0.4$ 各九十条轨道逐拍落在第 7 节的类里，没有违反。
- 第 8 节的检验：$c=0.1,\ 0.3,\ 0.5,\ 0.7,\ 0.9,\ 0.99$ 各约两万个 $U<\tfrac15$ 的随机态，配随机的八格，$U'/U-\vartheta_c(U)$ 的最大值都是负的，最大的是 $c=0.99$ 时的 $-2.3\times10^{-4}$。在固定的 $U$ 上爬山最大化一拍的 $U'/U$：一拍就使 $U$ 下降的真实门槛落在 $U_c(c)$ 与五槽族的纯态上 $U'/U=1$ 的根之间，例如 $c=0.1$ 时是 $0.078727$ 与 $0.081903$，相差不到 $0.0032$，$c$ 更大时更接近。 加细的一拍界与 (N1)(N2)(N3)：$4\times10^5$ 个态（随机秩、近简并、五槽形状加扰动、$T_1$ 接近 $4$、$v$ 集中在一格五类；一半配随机的按份分开的八格），$c$ 在 $(0.01,0.99)$ 或 $(0.9,0.9999)$ 里随机，或取 $0.5,\ 0.9$；(N1)、(N2)、(N3) 的 $\gamma_2\le U$ 与 $T_1$ 的上界、一拍界（$2.1\times10^5$ 次）的最大违反量依次是 $-2.3\times10^{-7}$、$-1.0\times10^{-5}$、$1.7\times10^{-15}$（舍入）、$-3.0\times10^{-9}$、$-9.6\times10^{-9}$。多用最大对角元的一拍界另用 $2.4\times10^5$ 个态（再加上第 8 节末那个族加扰动一类），各成分的违反量不超过 $1.6\times10^{-15}$，总的界在 $1.7\times10^5$ 次一拍检验里最大是 $-2.6\times10^{-7}$。两量论证：在权重之比恰为 $r$ 的一般的态上爬山，最大化“一拍之后 $U'\ge U_c$ 且权重之比低于 $r$”的违反量，$c=0.9$、$r=16.7222$ 时最大是 $-0.015$，$c=0.8$、$r=15.1152$ 时 $-0.038$，$c=0.7$、$r=14.4128$ 时 $-0.15$，都没有违反；$c=0.9$、$r=15.8$ 时是 $-0.005$；作为对照，$c=0.9$、$r=15$ 时找到违反（$+0.003$），说明这个搜索能找到违反。把 $U$ 的定义里的 $\operatorname{Tr}D$ 换成 $\lambda_{\max}(D)$ 之后（仍记 $U$）：$c=0.3,\ 0.6,\ 0.9$ 时在 $U\le U_c(c)$ 的态与两份各自的八格上爬山，最大化一拍的 $(U'/U)/\vartheta_c(U)$，最大值是 $0.9876\ldots$、$0.9970\ldots$、$0.9970\ldots$，都小于一。
- 门槛附近的反例搜索，没有找到反例。胜负都用定理 U 判定：第一份胜出用 $U_n<U_c(c)$，第二份胜出用两份对调之后的 $\operatorname{Tr}A/\Lambda<U_c(c)$。五槽族、固定的轴行：$c=0.2,\ 0.3,\ \dots,\ 0.9,\ 0.95$ 各约 $4.77\times10^4$ 个 $U<\tfrac15$ 的随机态，至多两万拍，全部证得第一份胜出，没有平局。一般的八维态：四类态（随机低秩、近纯、扰动的五格等幅纯态、最大本征向量加第一份里的填充），缩放到 $U_0=\tfrac15(1-10^{-x})$，$1\le x\le4$；七种行策略（三种固定行、周期 $3$、以 $\tfrac12$ 的概率留在原行的马尔可夫链、每拍贪心地取使 $U'$ 或 $\operatorname{Tr}D'$ 最大的行）；$c=0.2,\ 0.3,\ \dots,\ 0.8$ 各 $120$ 到 $200$ 个态、三千拍，$c=0.9$ 用 $120$ 个态、两万拍；全部证得第一份胜出。这是随机加贪心的搜索，不是优化搜索，证据弱。其中五槽族内只用带符号置换的门的部分由第 1 节证明。

## 尚未证明的部分

- 精确值。猜想 $r_{\mathrm{best}}(c)=\varrho_{\mathrm{crit}}(c)$，即五槽族是极值族。支持它的是：一拍的各条界在这个族上同时取等；$c\le0.2$ 时第 7 节的上界与 $\varrho_{\mathrm{crit}}$ 只差不到 $0.2\%$；族外的搜索没有找到更大的（第 9 节）；$1-c$ 足够小时两者之差已证不超过 $227(1-c)$（[J.5.15](appendix-j-s05-s15-klein64-rate-near-one.md#sec-klein64-rate-near-one)「尚未证明的部分」第一条），$0<c\le\tfrac1{10}$ 时不超过 $96.4c^6$（第 6 节）。证明缺一个“降到族里”的保序映射：对每个态 $\rho$ 指定族里的一个态，它的权重之比不大于 $\rho$ 的、相干不小于 $\rho$ 的，并且对每个门，$\rho$ 一拍之后的像仍不比族里那个态一拍之后的像更有利于第一份。第 7 节的解释说明了只记 $(r,\varkappa)$ 两个数为什么难以做到这一点。展开中 $c^4$、$c^5$ 的系数已经定出（第 6 节）；余项除以 $c^6$ 只知道在 $-10$ 与 $86.4$ 之间，猜想的值是 $\tfrac{2031075}{1048576}$（第 9 节）。
- $c$ 接近 $1$ 时上下界之间的差距。$\lim_{c\to1^-}r_{\mathrm{best}}(c)=19$ 已证，对每个 $c<1$ 也有 $r_{\mathrm{best}}(c)<19$，但在每个固定的 $c<1$ 上，第 8 节的上界与族的临界比仍差得远：$c=0.9,\ 0.95,\ 0.99$ 时分别是 $16.7222$ 对 $11.9071$、$18.0266$ 对 $14.2530$、$18.8861$ 对 $17.4489$（临界比是 `NUM`）。差距来自只看一拍或几拍的最坏情形估计，而族的临界比是多拍的真实轨道（解释）：定理 U 的门槛 $U_c(c)$ 比 $\tfrac15$ 小约 $\tfrac{0.16(1-c)}{1+c}$（$c\to1$ 时是 $\tfrac2{25}(1-c)$）；只看一拍的论证证不到低于 $r_{\mathrm{fam}}(c)$ 的数（$c=0.9$ 时 $17.495$），两量论证在 $c=0.9$ 的极限约在 $15.3$ 与 $15.8$ 之间（第 8 节，`NUM`）。要更低，需要多拍的比较系统或同时跟踪 $(U,\gamma_2)$ 的势，都还没有做。$c\to1$ 时本页的一拍界证到 $19-9.9(1-c)$（$1-c\le\tfrac1{200}$），加细的一拍界接近 $19-10(1-c)$，系数 $10$ 只是数值；多拍的论证得到 $r_{\mathrm{best}}(c)=19-24(1-c)\log_2\tfrac1{1-c}+O(1-c)$，其中 $O(1-c)$ 项的精确值没有求出（[J.5.15](appendix-j-s05-s15-klein64-rate-near-one.md#sec-klein64-rate-near-one)）。
- $0.44<c<1$ 的上界：$0.44<c<0.68$ 时一致的上界仍是 $r_Q(c)$（$c=0.5$ 只有一个点上的改进），比较系统在那里为什么失效见第 7 节的解释；两量论证在所列的点上从 $c$ 介于 $0.67$ 与 $0.68$ 之间起比 $r_Q$ 好，$0.68\le c\le0.9$ 时一致地不超过 $16.8$，$0<1-c\le\tfrac1{10}$ 时是 $19-8(1-c)$（第 8 节）；它们仍比族的临界比大得多（上一条）。
- 几乎必然的门槛。记 $r_{\mathrm{as}}(c)$ 为使“权重之比大于 $r$ 的一份几乎必然胜出”成立的 $r$ 的下确界，显然 $r_{\mathrm{as}}\le r_{\mathrm{best}}$。记 $\varrho_{\mathfrak T}(c)$ 为五槽族里、只用带符号置换的门时某一拍进入 $\mathfrak T$ 而那时不在两条线上的态的权重之比的上确界。已证（手工推导；第 3 节的陷阱定理只用到它的定性结论，手工证明在 J.5.19 第 4 节；$\underline\varrho$ 与 $\varrho_0$ 两条另依赖第 2 节的两拍下界与第 3 节第一张表的计算机辅助的证明）：在第 $N$ 拍进入的态 $q_n\to\infty$，所以再过有限的 $n_*$ 拍满足对调的判据（这里只用到 $n_*$ 有限，不用第 3 节的显式上界），前 $N+n_*$ 个门都是带符号置换的概率是 $2^{-(N+n_*)}>0$，所以 $0<c<1$ 时 $\varrho_{\mathfrak T}(c)\le r_{\mathrm{as}}(c)$，又显然 $\varrho_{\mathfrak T}\le\varrho_{\mathrm{crit}}$；于是对每个 $0<c<1$，$r_{\mathrm{as}}(c)\ge\max\bigl(\varrho_1(c),\underline\varrho(c)\bigr)$（第 2 节），在第 3 节第一张表的各个 $c$ 上 $r_{\mathrm{as}}(c)\ge\varrho_0$（第二张表不用陷阱定理，给出的值略低），而且 $\lim_{c\to1^-}r_{\mathrm{as}}(c)=19$（第 4 节）。对每个 $0<c<1$，$\varrho_{\mathfrak T}=\varrho_{\mathrm{crit}}$（[J.5.18](appendix-j-s05-s18-klein64-family-orbits.md#sec-klein64-family-orbits) 第 8 节，手工推导），于是由上面的 $\varrho_{\mathfrak T}\le r_{\mathrm{as}}$（用陷阱定理的定性结论），$r_{\mathrm{as}}(c)\ge\varrho_{\mathrm{crit}}(c)$；与此相符，第一张表的态都不在线上，初始比只比临界比低约万分之一（`NUM`，第 9 节）。$r_{\mathrm{as}}(c)=r_{\mathrm{best}}(c)$ 是否成立没有证明，也没有反例：J.5 的 $R_3$ 闭合帧只在全用带符号置换的门序列上不分胜负，J.5 的数值样本里（$c=0.6,\ 0.8$ 各 $200$ 条随机的门序列）第一份全部胜出，但它的比值低于族的临界比。
- $u$ 的最好门槛：已证对每个 $c$ 不超过 $\tfrac14$，$c\to1^-$ 时趋于 $\tfrac15$；已证的下界是第 5 节表的最后两列。两者之间的精确值没有求出。
- $U$ 的最好门槛。猜想：对每个 $0<c<1$，$U_{\mathrm{best}}(c)=\tfrac15$。已证的只有 $U_c(c)\le U_{\mathrm{best}}(c)\le\tfrac15$（第 8 节）；五槽族内、只用带符号置换的门时，门槛 $\tfrac15$ 已经证明而且锐利（第 1 节）；对手用半整型的门会把态带到扩展的五槽族里，在那里对每个 $c$ 与每一条门序列，门槛仍恰为 $\tfrac15$，条件还可以放宽为第二份的最大本征值小于整个态最大本征值的 $\tfrac15$（[J.5.17](appendix-j-s05-s17-klein64-extended-family.md#sec-klein64-extended-family)），但这只关于这个族里的初态，所以推不出猜想。纯的初态、每一拍用同一组按份分开的八格时（只用带符号置换的门是特例），门槛对每个 $c$ 恰为 $\tfrac15$，对手在三个顶点标架里逐拍任选时 $0<c\le\tfrac13$ 上也恰为 $\tfrac15$（[J.5.16](appendix-j-s05-s16-klein64-low-rank.md#sec-klein64-low-rank)「纯态的门槛」）；$0<1-c\le\tfrac1{40}$ 与 $0<c\le\tfrac{139}{400}$ 时，对任意一列按份分开的八格也恰为 $\tfrac15$（[J.5.20](appendix-j-s05-s20-klein64-threshold-near-one.md#sec-klein64-threshold-near-one)，[J.5.22](appendix-j-s05-s22-klein64-threshold-small-retention.md#sec-klein64-threshold-small-retention)，[J.5.24](appendix-j-s05-s24-klein64-threshold-retention-fifth.md#sec-klein64-threshold-retention-fifth)；$\tfrac1{10}<c\le\tfrac{139}{400}$ 一段是计算机辅助的证明）。限于近纯的态，$1-c\le\tfrac1{100}$ 时门槛已证到 $\tfrac15-\tfrac{13}2(1-c)^2$：某一拍 $\lambda_2\le2(1-c)^2\Lambda$（$\lambda_2$ 是第二大的本征值）且 $U<\tfrac15-\tfrac{13}2(1-c)^2$ 的态，第一份对每一条门序列胜出（[J.5.16](appendix-j-s05-s16-klein64-low-rank.md#sec-klein64-low-rank)「纯态的门槛」）。只看一拍的单调性到不了 $\tfrac15$：在 $U=\tfrac15$ 的五格等幅纯态 $\psi$ 上，一拍之后 $U'/U=(5+20c^2)/(1+4c)^2>1$（分子减分母是 $4(1-c)^2$）；数值上一拍就使 $U$ 下降的门槛也只比 $U_c(c)$ 大不到 $0.0032$（第 9 节）。换成 $U$ 的单调函数，例如 $U/(1-U)$，门槛不变。证明需要多拍的论证。
