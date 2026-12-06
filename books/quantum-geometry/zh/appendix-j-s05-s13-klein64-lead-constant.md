# J.5.13 带跨叶相干时的领先常数：陷阱区域、闭式下界与比较系统 {#sec-klein64-lead-constant}

[J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat) 结论 8 第 3 条给出两个“领先足够多必胜”的充分条件：较轻一份的权重与较重一份的最大本征值之比 $u_0$ 小于 $u_*=\tfrac1{16}(1-c)(1+7c)$，或 $c<\sqrt{4/7}$ 而两份的权重之比大于 $r_Q(c)$，较轻一份就对每一条门序列按几何级数消失。最好的常数记为 $r_{\mathrm{best}}(c)$，即使“权重之比大于 $r$ 的一份对每一条门序列都胜出”成立的 $r$ 的下确界。没有跨叶相干时答案是 $4$（结论 7 第 4 条）：一份平方之后的迹的相对大小由 $\operatorname{Tr}\sigma^2$ 决定，它在 $\tfrac14$（铺满四个槽）与 $1$（集中在一个槽）之间，所以一拍至多把领先的对数往回拉 $\ln4$，而领先的对数每拍翻倍。带跨叶相干时，单靠结论 8 第 3 条的两个条件与 $R_3$ 的例子，只能把 $r_{\mathrm{best}}(c)$ 夹在 $\max\bigl(4,R_3(c)\bigr)$ 与 $\min\bigl(r_Q(c),\,64/((1-c)(1+7c))\bigr)$ 之间，$c=0.6$ 时是 $[5,\ 8.465]$。相干到底把所需的领先抬高了多少？

答案分两侧。下界：对每个 $0<c\le1$，$r_{\mathrm{best}}(c)\ge\varrho_1(c)=\tfrac12\bigl(3c^2+\sqrt{9c^4+27c^2+64}\bigr)>4$，所以跨叶相干对每个 $c>0$ 都抬高了所需的领先；多拍的证书在若干个 $c$ 上给出更大的下界，例如 $r_{\mathrm{best}}(0.6)\ge6.0013$；$c\to1^-$ 时下极限不小于 $19$。这些下界都来自一个对称的五槽族与它里面的一个陷阱区域。上界：$0<c\le\tfrac1{10}$ 时 $r_{\mathrm{best}}(c)\le4+\tfrac{75}{32}c^2+\tfrac{21}2c^4$，所以 $r_{\mathrm{best}}(c)=4+\tfrac{75}{32}c^2+O(c^4)$，余项的阶不能再小；它与一个比较系统合起来，在 $0<c\le0.44$ 上给出严格小于 $r_Q(c)$ 的上界，例如 $r_{\mathrm{best}}(0.3)\le4.30537$。一个最大本征值势与它的加细对每个 $0<c<1$ 给出小于 $19$ 的上界：$c\ge\sqrt{4/7}$ 时 J.5 的上界随 $c\to1$ 发散，而 $0<c\le0.9$ 时一致地 $r_{\mathrm{best}}(c)\le16.8$，例如 $r_{\mathrm{best}}(0.9)\le16.7222$。两侧合起来，$c\to1^-$ 时 $r_{\mathrm{best}}(c)\to19$。用 $u$ 说，最好的门槛对每个 $c$ 都不超过 $\tfrac14$，$c\to1^-$ 时它趋于 $\tfrac15$。精确值仍只有猜想：它等于五槽族的临界比，这个比在数值上随 $c\to1$ 趋于 $19$。

| $c$ | $\varrho_1(c)$ | 证书的下界 | 本页的上界 | 仅由 J.5 得到的下界 $\max(4,R_3)$ | 仅由 J.5 得到的上界 |
| --- | --- | --- | --- | --- | --- |
| $0.1$ | $4.02346$ | $4.023560\ldots$ | $4.0244875$ | $4$ | $4.04769$ |
| $0.2$ | $4.09406$ | $4.102488\ldots$ | $4.10926$ | $4$ | $4.20123$ |
| $0.3$ | $4.21247$ | $4.262311\ldots$ | $4.30537$ | $4$ | $4.49852$ |
| $0.4$ | $4.37976$ | $4.565550\ldots$ | $4.7604$ | $4$ | $5.03311$ |
| $0.5$ | $4.59734$ | $5.125502\ldots$ | $5.96562$ | $4.25$ | $6.05505$ |
| $0.6$ | $4.86685$ | $6.001319\ldots$ | — | $5$ | $8.46459$ |
| $0.7$ | $5.19008$ | $7.246357\ldots$ | $14.4128$ | $5.71733$ | $19.6052$ |
| $0.8$ | $5.56886$ | $9.041911\ldots$ | $15.1152$ | $6.45295$ | $48.4848$ |
| $0.9$ | $6.00496$ | $11.905934\ldots$ | $16.7222$ | $7.21331$ | $87.6712$ |

“证书的下界”是第 3 节第一张表的初始比，“本页的上界”是这一点上的上界：$c=0.1$ 来自第 6 节，$0.2\le c\le0.5$ 来自第 7 节的比较系统，$c=0.7,\ 0.8,\ 0.9$ 来自第 8 节的两量论证（向上舍入）；“—”表示本页没有比 J.5 更好的上界；$\varrho_1$ 与仅由 J.5 得到的两列是四舍五入到六位有效数字的取值。仅由 J.5 得到的上界是 $\min\bigl(r_Q(c),\,64/((1-c)(1+7c))\bigr)$，$c\ge\sqrt{4/7}$ 时只有第二项。

证据。第 1、2、4、6 节，第 8 节的定理 U、推论与各条一拍界，第 5 节的两个上界与第 3 节的最后一条是手工推导，用到的 J.5 的结论是结论 8 第 1、2、3 条与第 4 条证明里的八维随动坐标（第 3 节另用第 3 条两份对调之后的形式）、结论 7 第 3 条，以及「两种接法」「门在方阵上的作用」「随动坐标里的一拍」。第 2 节里交点的唯一性、第 3 节的两张证书表、第 7 节的比较系统与第 8 节的证书（合表与“对每个 $0<c<1$，$r_{\mathrm{best}}(c)<19$”）是计算机辅助的证明，依赖分别写在那里。族的临界比、临界轨道的去向、$c\to1$ 时的数值、第 8 节的门槛与势的检验以及族内外的搜索只是数值（`NUM`），在第 9 节；第 8 节末“方法的极限”也只是数值。“精确值等于族的临界比”是猜想（第 10 节）。全部结论都由 J.5 保留门标签的接法（`MODEL`）出发；“为什么”的几段标为解释。

**记号。** 沿用 J.5：$c=1-\eta$；$D_\eta$；$\Theta(R)=R^2/\operatorname{Tr}R^2$；门、带符号置换的门与半整型的门（「门在方阵上的作用」）；随动坐标与当拍的行（「随动坐标里的一拍」）；结论 8 的 $A,D,B$（跟着换叶走，第一份是起初的 $A$）、$u=\operatorname{Tr}D/\lambda_{\max}(A)$ 与初值 $u_0$、$u_*$、$\sigma_A,\sigma_D$、$x=\operatorname{Tr}\sigma_A^2$、$y=\operatorname{Tr}\sigma_D^2$、$x_\lambda$、$r_Q(c)$、$r_{\mathrm{best}}(c)$ 与 $R_3(c)$；“胜出”指较轻一份的权重趋于零（结论 7 第 3 条）。本页另引入的记号只在本页有效：$4\times4$ 全一矩阵 $J_4$，全一向量 $\mathbf 1$；五槽族的参数 $a,b,g,\delta$ 与 $h=a+b$（J.5 里 $a$ 是第一叶的权重、$b$ 用作行号、$h$ 是半整顶点；这里的 $g$ 恰是跨叶块的迹，与 J.5 的 $g$ 一致）；陷阱区域 $\mathfrak T$；比 $q=\delta/h$ 与增量 $\varphi(q)$；闭式下界 $\varrho_1(c)$、证书的初始比 $\varrho_0$ 与族的临界比 $\varrho_{\mathrm{crit}}(c)$（这里的 $\varrho$ 与 J.5「从顶点到根的通道」的极化 $\varrho$ 无关）；第 6、7 节的 $r,s,\lambda,\beta,M,N_1,\nu,m,\Psi_r,\underline x,W,\Omega,\Phi,\underline N_1,s_Q$、第 6 节的二次式 $k_c$ 与 $W_0,H,s_*,\lambda_*,C,\varpi$，以及第 7 节的 $p,p_m,\varkappa,\mathcal S_n,\underline r_n,\varkappa_n,r_{\mathrm{cmp}}(c)$；第 4、5 节的 $\lambda=a+4b$（那里不一定是 $\lambda_{\max}(A)$）、$\theta$、$R$、$F$，第 8 节的 $\Lambda,v,\Pi_1,\Pi_2,\gamma_\alpha,\hat v_\alpha,U,U',\tau(r),\varsigma,\vartheta_c,\omega_c,U_c(c),d_j,\pi_j,\Sigma_2,\Sigma_v,\gamma^*,\mu(r),\hat U_c(r),r_{\mathrm{pot}}(c),U_{\mathrm{best}}(c),T_1,L,\chi_0,\chi_1,\chi_2,\mathcal N,\mathcal U_1,\mathcal U_2,\gamma_{\max},u_{\mathrm{lo}},c_a,c_b,d_{\max},\Delta,d^*,\zeta,r_{\mathrm{fam}},\upsilon$ 与那里证明中的 $\rho_\perp,P_\perp,E,t,\Pi',\ell,w,\epsilon,f_2,\xi_2$，第 9 节的 $x$ 与 $x_+$（与 J.5 的 $M$、$N_1$、$\beta$、$\nu$、$\Omega$、$\Phi_m$、$\Psi$、$\varkappa$、$m$、$p$、$\Lambda$、$\gamma$、$\tau$、$\varsigma$、$\vartheta$、$\omega$、$\mu$、$\ell$、$\xi$、$\epsilon$、$\Pi$、$\Sigma$、$U_Q$、$W$、$L$、$\Delta$、$\zeta$、$\chi$、$\upsilon$、$\varpi$、$\mathcal N$、$s_*$ 与十二个区域 $U$、结论 8 的 $\theta$、$\alpha$ 与 $v$、结论 5 的 $x_+$ 无关）。

## 对称的五槽族与陷阱区域

**五槽族（手工推导）。** 五槽族是

$$
A=aI_4+bJ_4,\qquad D=\delta\,e_1e_1^{\!\top},\qquad B=g\,\mathbf 1e_1^{\!\top}.
$$

用到的槽是第一叶的四个与第二叶的 $e_1$。$h=a+b$ 是 $A$ 的对角元，$\operatorname{Tr}A=4h$，$\operatorname{Tr}D=\delta$，两份的权重之比是 $4h/\delta$。

1. 半正定。特征多项式是 $x^3(x-a)^3\bigl(x^2-(a+4b+\delta)x+(a+4b)\delta-4g^2\bigr)$，所以这是一个态（不计归一），当且仅当 $a\ge0$、$a+4b\ge0$、$4g^2\le(a+4b)\delta$。$A$ 的最大本征值是 $\max(a,\ a+4b)$。
2. 一拍。只用带符号置换的门时，随动坐标里当拍的一直是轴的那一行（J.5「门在方阵上的作用」：$32$ 个带符号置换的门都不动轴的那一行）；随动坐标对整个八维态成立（J.5 结论 8 第 4 条的证明），所以一拍是在计算基下去相干（跨叶块整个乘以 $c$），再平方、归一。五槽族在这一拍下不变，未归一的一拍是

   $$
   h'=h^2+3c^2b^2+c^2g^2,\qquad b'=c\,(2hb+2cb^2+cg^2),\qquad g'=c\,g\,(h+3cb+\delta),\qquad \delta'=\delta^2+4c^2g^2 .
   $$

证明。第 1 条：$\mathbf 1^\perp$ 里的三维与第二叶的 $e_2,e_3,e_4$ 给出本征值 $a$（三重）与 $0$（三重），其余两个方向是第一叶的 $\tfrac12\mathbf 1$ 与第二叶的 $e_1$，在它们上的块是 $\bigl(\begin{smallmatrix}a+4b&2g\\2g&\delta\end{smallmatrix}\bigr)$。第 2 条：去相干之后第一份的块是 $(h-cb)I_4+cbJ_4$，跨叶块是 $cg\,\mathbf 1e_1^{\!\top}$，$D$ 不变；用 $J_4^2=4J_4$ 与 $\mathbf 1e_1^{\!\top}e_1\mathbf 1^{\!\top}=J_4$ 逐块平方，三个块仍是五槽族的形状，系数即上式。

**陷阱区域（手工推导）。** 在五槽族的态里记 $\mathfrak T=\{\delta\ge h,\ g\ge\lvert b\rvert\}$。设 $0<c\le1$。$\mathfrak T$ 在上面的一拍下前向不变。所以五槽族的态一旦进入 $\mathfrak T$，只用带符号置换的门时两份的权重之比永远不超过 $4$，第二份的权重 $\delta/(4h+\delta)$ 永远不小于 $\tfrac15$，第一份不胜出。

证明。一拍对 $(h,b,g,\delta)$ 是二次齐次的，$\mathfrak T$ 是锥，所以归一不影响成员关系。$h=0$ 时半正定迫使 $a=b=g=0$，一拍之后仍是 $h=b=g=0$。下面取 $h=1$，于是 $-\tfrac13\le b\le1$、$4g^2\le(1+3b)\delta$，并设 $\delta\ge1$、$g\ge\lvert b\rvert$。第一，$\delta'-h'=\delta^2-1+3c^2(g^2-b^2)\ge0$。第二，$g'\mp b'=c\,P_\mp(c)$，其中

$$
P_-(c)=g(1+\delta)-2b-c\,(g-b)(g-2b),\qquad P_+(c)=g(1+\delta)+2b+c\,(g+b)(g+2b)
$$

都对 $c$ 仿射，所以只需看 $c=0$ 与 $c=1$ 两端。$c=0$：$g(1+\delta)\mp2b\ge2g-2\lvert b\rvert\ge0$。$P_-(1)$，$b\ge0$：由 $1+3b\le4$ 得 $\delta\ge\max(1,g^2)$；若 $g\le1$，$P_-(1)\ge2g-2b-(g-b)(g-2b)=(g-b)(2+2b-g)\ge0$；若 $g>1$，$P_-(1)\ge g+g^3-2b-(g-b)(g-2b)=g^2(g-1)+g(1+3b)-2b(1+b)\ge(1+3b)-2b-2b^2=(1+2b)(1-b)\ge0$。$P_-(1)$，$b=-\tilde b<0$（$\tilde b\le\tfrac13$）：由 $1-3\tilde b\le1$ 得 $\delta\ge\max(1,4g^2)$，而 $P_-(1)=g(1-3\tilde b)+2\tilde b(1-\tilde b)+g\delta-g^2\ge g(1-3\tilde b)+2\tilde b(1-\tilde b)+g\bigl(\max(1,4g^2)-g\bigr)\ge0$。$P_+(1)$：$b\ge0$ 时各项非负；$b=-\tilde b<0$ 时 $P_+(1)=g(1+\delta)-2\tilde b+(g-\tilde b)(g-2\tilde b)$，若 $g\ge2\tilde b$，两项都非负（$g(1+\delta)-2\tilde b\ge2(g-\tilde b)$），若 $\tilde b\le g<2\tilde b$，$P_+(1)\ge2(g-\tilde b)-\tilde b(g-\tilde b)=(g-\tilde b)(2-\tilde b)\ge0$。所以 $g'\ge\lvert b'\rvert$。

**这为什么否定胜出。** 若权重之比为 $\varrho$ 的某个态沿某一条门序列第一份不胜出，则每个 $r<\varrho$ 都不满足 $r_{\mathrm{best}}$ 的定义（定义里是严格的“大于”，比值为 $\varrho$ 的态本身也算），所以 $r_{\mathrm{best}}(c)\ge\varrho$。第 2 到 4 节的下界都这样得到：五槽族里的态，只用带符号置换的门，在有限拍内进入 $\mathfrak T$。J.5 证明 $R_3(c)$ 用的也是这条门序列（结论 8 第 3 条）。

## 闭式下界

**一拍进入（手工推导）。** 对每个 $0<c\le1$，

$$
r_{\mathrm{best}}(c)\ \ge\ \varrho_1(c)=\tfrac12\Bigl(3c^2+\sqrt{9c^4+27c^2+64}\Bigr)=4+\tfrac{75}{32}c^2+\tfrac{1575}{8192}c^4-\tfrac{42525}{1048576}c^6+O(c^8).
$$

取 $h=1$、$b=\tfrac38\delta$、$4g^2=(1+3b)\delta$（相干取满），$\delta=\delta_*(c)$ 是 $(1+\tfrac{27}{64}c^2)\delta^2+\tfrac34c^2\delta-1=0$ 的正根：这个态的权重之比是 $4/\delta_*=\varrho_1(c)$，只用带符号置换的门时一拍就进入 $\mathfrak T$。而且在五槽族里，一拍就进入 $\mathfrak T$ 的态的权重之比的最大值恰是 $\varrho_1(c)$。$c=1$ 时 $\delta_*=\tfrac8{13}$，$\varrho_1=\tfrac{13}2$。

证明。$\delta'-h'=\delta^2-1+3c^2(g^2-b^2)$，半正定给出 $g^2-b^2\le\tfrac14(1+3b)\delta-b^2$，右边在 $b=\tfrac38\delta$ 取最大值 $\tfrac14\delta+\tfrac9{64}\delta^2$（$\delta\le1$ 时这个 $b$ 在 $[-\tfrac13,1]$ 里）。所以对给定的 $\delta$，五槽族里有态一拍之后 $\delta'\ge h'$，当且仅当 $(1+\tfrac{27}{64}c^2)\delta^2+\tfrac34c^2\delta-1\ge0$，即 $\delta\ge\delta_*$；令 $r=4/\delta$，这等价于 $4r^2-12c^2r-(64+27c^2)\le0$，即 $r\le\varrho_1(c)$。$\delta'\ge h'$ 是进入 $\mathfrak T$ 的必要条件，这给出最大值的一侧。另一侧要在 $b=\tfrac38\delta$、相干取满处验证 $g'\ge\lvert b'\rvert$，下面对一切 $\delta>0$ 验证。此时 $b'=\tfrac{c\delta}{16}(9c\delta+4c+12)>0$，只需 $g'\ge b'$，即 $P_-(c)\ge0$；$P_-$ 对 $c$ 仿射，看两端。$P_-(0)=g(1+\delta)-\tfrac34\delta$，两项非负，平方之差是 $\tfrac{\delta}{32}(9\delta^3+26\delta^2+7\delta+8)>0$。$P_-(1)=g(1+\tfrac{17}8\delta)-(\delta+\tfrac9{16}\delta^2)$，平方之差是 $\tfrac{\delta}{2048}(7\delta+8)(279\delta^2+32\delta+64)>0$。

**与 $R_3$ 比较。** $\varrho_1(c)>4$ 对每个 $c>0$ 成立，所以下界 $4$ 在每个 $c>0$ 上都不是最好的。$R_3(c)$ 只在 $c\ge6\sqrt2-8\approx0.4853$ 时出现；在这一段上两者只交于一处，交点 $c=0.568957\ldots$ 是数值根；交点唯一是计算机辅助的证明：用区间算术核对 $R_3-\varrho_1$ 对 $c$ 的导数在 $6\sqrt2-8+10^{-9}\le c\le1$ 上处处为正，而在左端那一小段上 $R_3<4.1<\varrho_1$（依赖程序实现了区间算术，不是形式验证；只有一套实现），在它以下 $\varrho_1$ 较大、以上 $R_3$ 较大，例如 $c=0.5$ 时 $\varrho_1=4.5973>R_3=4.25$，$c=0.9$ 时 $\varrho_1=6.0050<R_3=7.2133$。下一节的证书在所列的每个 $c$ 上都超过两者。

## 多拍的证书

**第一叶不胜出（计算机辅助的证明）。** 下表每一行是一个有理的初态（$h=1$），满足半正定的三个不等式；用有理数精确地迭代上面的一拍（每拍以公分母通分，只做整数的加法与乘法），第 $N$ 拍首次满足 $\delta\ge h$ 与 $g\ge\lvert b\rvert$。由陷阱区域，此后只用带符号置换的门时第一份不胜出，所以 $r_{\mathrm{best}}(c)\ge\varrho_0=4/\delta$。证明只依赖陷阱区域与有理数的算术；每一行都由至少两套各自独立写成的程序核对，拍数一致。初始比约比族的临界比（第 9 节，`NUM`）低万分之一。

| $c$ | $b$ | $g$ | $\delta$ | $\varrho_0=4/\delta$ | $N$ |
| --- | --- | --- | --- | --- | --- |
| $\tfrac1{10}$ | $\tfrac{3067}{8214}$ | $\tfrac{725903}{10^6}$ | $\tfrac{128520}{129277}$ | $4.023560\ldots$ | $2$ |
| $\tfrac15$ | $\tfrac{3527}{9554}$ | $\tfrac{11199}{15625}$ | $\tfrac{351220}{360219}$ | $4.102488\ldots$ | $3$ |
| $\tfrac3{10}$ | $\tfrac{801}{2228}$ | $\tfrac{174581}{250000}$ | $\tfrac{271052}{288827}$ | $4.262311\ldots$ | $4$ |
| $\tfrac{707}{2000}$ | $\tfrac{2143}{6137}$ | $\tfrac{170537}{250000}$ | $\tfrac{12980}{14279}$ | $4.400308\ldots$ | $6$ |
| $\tfrac25$ | $\tfrac{2151}{6437}$ | $\tfrac{331137}{500000}$ | $\tfrac{30816}{35173}$ | $4.565550\ldots$ | $7$ |
| $\tfrac12$ | $\tfrac{2359}{8853}$ | $\tfrac{148127}{250000}$ | $\tfrac{144316}{184923}$ | $5.125502\ldots$ | $9$ |
| $\tfrac35$ | $\tfrac{1511}{8530}$ | $\tfrac{505153}{10^6}$ | $\tfrac{360700}{541169}$ | $6.001319\ldots$ | $9$ |
| $\tfrac7{10}$ | $\tfrac{904}{9147}$ | $\tfrac{52873}{125000}$ | $\tfrac{323108}{585339}$ | $7.246357\ldots$ | $8$ |
| $\tfrac45$ | $\tfrac{186}{5245}$ | $\tfrac{174901}{500000}$ | $\tfrac{14984}{33871}$ | $9.041911\ldots$ | $7$ |
| $\tfrac9{10}$ | $-\tfrac{38}{2499}$ | $\tfrac{453}{1600}$ | $\tfrac{399424}{1188879}$ | $11.905934\ldots$ | $7$ |
| $\tfrac{19}{20}$ | $-\tfrac{190}{5227}$ | $\tfrac{250031}{10^6}$ | $\tfrac{392816}{1399565}$ | $14.251608\ldots$ | $8$ |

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

**$0<c<\tfrac12$ 时，进入 $\mathfrak T$ 的内部就是第二份胜出（手工推导）。** 设 $0<c<\tfrac12$，五槽族的态在 $\mathfrak T$ 里且 $\delta>h$。只用带符号置换的门时，$q=\delta/h$ 每拍至少增加 $\varphi(q_0)>0$，

$$
\varphi(q)=\frac{(q-1)\,q\,(1-4c^2)}{1+4c^2q},
$$

所以有限拍后 $4/q<u_*$，由对调的结论 8 第 3 条，此后对每一条门序列都是第二份胜出。证明。取 $h=1$，则 $q=\delta$，$q'-q=\bigl(\delta(\delta-1)+c^2(4g^2-3\delta b^2-\delta g^2)\bigr)/h'$；分子减去 $(\delta-1)(\delta-4c^2g^2)$ 是 $3c^2\delta(g^2-b^2)\ge0$。$g^2\le\tfrac14(1+3b)\delta\le\delta$ 给出 $\delta-4c^2g^2\ge\delta(1-4c^2)>0$；$b^2\le g^2$ 给出 $h'\le1+4c^2g^2\le1+4c^2\delta$。所以 $q'-q\ge\varphi(q)$。$\varphi'$ 的分子是 $(1-4c^2)(4c^2q^2+2q-1)>0$（$q\ge1$），$\varphi$ 在 $q\ge1$ 上递增，而 $q$ 不减，所以每拍的增量不小于 $\varphi(q_0)$。$c\ge\tfrac12$ 时 $q$ 可以下降，这条论证不适用。

## 保留率趋于一

**$\liminf_{c\to1^-}r_{\mathrm{best}}(c)\ge19$（手工推导）。** 对每个 $\varrho<19$ 有 $c_0<1$，使 $c\in(c_0,1)$ 时 $r_{\mathrm{best}}(c)\ge\varrho$。这是 $\lim_{c\to1^-}r_{\mathrm{best}}(c)=19$ 的一半；另一半，上极限不超过 $19$，由第 8 节的最大本征值势给出。

证明。取 $\delta>0$、$\lambda=a+4b$ 使 $R=\lambda/\delta<4$，取 $a=(1-\theta)(\lambda+\delta)$（$0<\theta<1$），相干取满 $4g^2=\lambda\delta$。这是五槽族里的态，权重之比是 $(3a+\lambda)/\delta=3(1-\theta)(R+1)+R$；令 $\theta\to0$、$R\to4$，它趋于 $19$。$c=1$ 时 $D_\eta$ 是恒等，一拍是 $\rho\mapsto\rho^2/\operatorname{Tr}\rho^2$。这个态的本征值是 $a$（三重，本征空间是第一叶里与 $\mathbf 1$ 正交的方向）、$\lambda+\delta$（本征向量正比于 $(\tfrac12\sqrt\lambda\,\mathbf 1,\ \sqrt\delta\,e_1)$）与 $0$；$a<\lambda+\delta$，所以轨道收敛到这个本征向量的纯态。它在五槽族里是 $a=0$、$b=h$、$g/h=2/\sqrt R$、$\delta/h=4/R$，落在开集 $\{\delta>h,\ g>\lvert b\rvert\}$ 里（两个不等式都等价于 $R<4$）。所以有有限的 $n$，使 $c=1$ 时第 $n$ 拍的像（以 $h=1$ 归一）在这个开集里。$n$ 拍的映射是多项式除以正的 $h$，对 $c$ 连续，所以 $c$ 足够接近 $1$ 时第 $n$ 拍的像也在这个开集里，从而在 $\mathfrak T$ 里；由陷阱区域，第一份不胜出。

例：$\varrho=15$，取 $\delta=1$、$\lambda=\tfrac{361}{100}$、$g=\tfrac{19}{20}$、$a=\tfrac{1139}{300}$、$b=-\tfrac7{150}$（$h=\tfrac{15}4$，$a/(\lambda+\delta)\approx0.824$）。$c=1$ 时第 $5$ 拍首次进入那个开集。用精确的有理运算，$c=0.98,\ 0.99,\ 0.999$ 时第 $5$ 拍在 $\mathfrak T$ 里，$c=0.97$ 时前 $9$ 拍都不在。这只是在有限个 $c$ 上的核对；对整个区间 $(c_0,1)$ 成立靠的是上面的连续性论证，它只给出 $c_0$ 的存在，不给出它的值。

**与 $c=1$ 的关系（解释）。** $c=1$ 时 $r_{\mathrm{best}}=\infty$（J.5 结论 8 第 3 条：纯态在 $\Theta$ 下不变，权重之比永远不变）。这与 $c<1$ 时的有限的界并不矛盾：$c$ 接近 $1$ 时纯态每拍只被去相干改变 $O(1-c)$，胜负要经过很多拍才分出，这个时间尺度在 $c=1$ 处发散，所以 $r_{\mathrm{best}}$ 在 $c=1$ 处不连续。数值上族的临界比也随 $c\to1^-$ 趋于 $19$（第 9 节），与 $\lim_{c\to1^-}r_{\mathrm{best}}(c)=19$ 一致。

## 用 $u$ 说的门槛

记 $u$ 的最好门槛为使“$u_0$ 小于它的一份对每一条门序列都胜出”成立的数的上确界；J.5 结论 8 第 3 条说它不低于 $u_*$，$c<\sqrt{4/7}$ 时也不低于 $1/r_Q(c)$。

**最好门槛不超过 $\tfrac14$（手工推导）。** 对每个 $0<c\le1$ 都如此。例子是整体纯态 $\psi=(\mathbf 1,\ e_1)$，即 $A=J_4$、$D=e_1e_1^{\!\top}$、$B=\mathbf 1e_1^{\!\top}$（五槽族的 $a=0$、$b=g=\delta=h=1$）：$u=\delta/\lambda_{\max}(A)=\tfrac14$，权重之比 $4$，在 $\mathfrak T$ 里（一拍之后 $\delta'=h'=1+4c^2$，$g'=b'$），所以只用带符号置换的门时第一份不胜出；门槛若大于 $\tfrac14$，这个态就必须胜出，矛盾。另一方面，在五槽族里一拍就进入 $\mathfrak T$ 的态都有 $u\ge\tfrac14$，等号只在 $b=h$ 取到。这一条只说一拍就进入的态；多拍才进入的态的 $u$ 能否更小只有数值（第 9 节），它不给出最好门槛的下界。

证明后一条。取 $h=1$。设 $b\ge0$，记 $\lambda=1+3b\in[1,4]$（这时它是 $\lambda_{\max}(A)$）。相干取满时进入条件 $\delta'\ge h'$ 是 $\delta^2-1+3c^2\bigl(\tfrac14\lambda\delta-b^2\bigr)\ge0$，左边对 $\delta$ 递增；在 $\delta=\lambda/4$ 处它等于 $F(\lambda)=\tfrac1{16}(1+3c^2)\lambda^2-1-\tfrac13c^2(\lambda-1)^2$。$F(0)=-1-\tfrac13c^2<0$，$F(4)=0$，$F'(4)=\tfrac12(1-c^2)\ge0$；$F$ 是二次式，凸时 $F\le\max(F(0),F(4))=0$，凹时由 $F'(4)\ge0$ 它在 $[0,4]$ 上递增，也有 $F\le0$，并且两种情形都在 $[0,4)$ 上严格小于零。所以 $\lambda<4$ 时进入要求 $\delta>\lambda/4$，即 $u=\delta/\lambda>\tfrac14$；$\lambda=4$（$b=1$）时 $u\ge\tfrac14$。设 $b<0$：这时 $\lambda_{\max}(A)=1-b\le\tfrac43$，而 $g^2-b^2\le\tfrac14(1+3b)\delta\le\tfrac14\delta$，进入要求 $\delta^2+\tfrac34c^2\delta-1\ge0$；它的正根随 $c$ 递减，$c=1$ 时是 $0.6930\ldots$，所以 $\delta\ge0.693$，$u\ge0.693\cdot\tfrac34>\tfrac14$。

**$c\to1^-$ 时趋于 $\tfrac15$（手工推导）。** 第 4 节的态里 $A$ 的本征值是 $a$ 与 $\lambda$，$\theta<1/(R+1)$ 时 $a>\lambda$，所以 $u_0=\delta/a=1/\bigl((1-\theta)(R+1)\bigr)$；令 $\theta\to0$、$R\to4$，它趋于 $\tfrac15$。由第 4 节的连续性论证，对每个 $u>\tfrac15$ 有 $c_0<1$，使 $c\in(c_0,1)$ 时有 $u_0<u$ 的态第一份不胜出，最好门槛因此不超过 $u$。所以 $c\to1^-$ 时最好门槛的上极限不超过 $\tfrac15$；同第 4 节，这不给出 $c_0$ 的值。第 8 节的 $U=\operatorname{Tr}D/\lambda_{\max}(\rho)$ 与 $u$ 不是同一个量：$u_0$ 的分母是较重一份的 $\lambda_{\max}(A)$，$U$ 的分母是整个八维的态的 $\lambda_{\max}(\rho)$；$\lambda_{\max}(A)\le\lambda_{\max}(\rho)$，所以 $U_0\le u_0$。于是 $u_0<U_c(c)$ 推出 $U_0<U_c(c)$，第一份胜出：$u$ 的最好门槛不低于 $U_c(c)$，而 $U_c(c)\to\tfrac15$，所以 $c\to1^-$ 时它趋于 $\tfrac15$。$U$ 自己的最好门槛夹在 $U_c(c)$ 与 $\tfrac15$ 之间（第 8 节推论第 4 条）。

| $c$ | 仅由 J.5 得到的上界 | 本页的上界 | 仅由 J.5 得到的下界 $\max(u_*,1/r_Q)$ | 加上第 6、7、8 节 |
| --- | --- | --- | --- | --- |
| $0.1$ | $1$ | $\tfrac14$ | $0.24705\ldots$ | $0.24847\ldots$ |
| $0.3$ | $1$ | $\tfrac14$ | $0.22229\ldots$ | $0.23226\ldots$ |
| $0.5$ | $0.667$ | $\tfrac14$ | $0.16515\ldots$ | $0.16762\ldots$ |
| $0.6$ | $0.545$ | $\tfrac14$ | $0.13$ | $0.16157\ldots$ |
| $0.8$ | $0.449$ | $\tfrac14$ | $0.0825$ | $0.18257\ldots$ |
| $0.9$ | $0.384$ | $\tfrac14$ | $0.045625$ | $0.19166\ldots$ |

仅由 J.5 得到的上界：$c<6\sqrt2-8$ 时是对称的永远等权的族给出的 $1$，在其余四个 $c$ 是 $R_3$ 的闭合帧的 $u$。最后一列：$\lambda_{\max}(A)\le\operatorname{Tr}A$ 给出 $u\ge\operatorname{Tr}D/\operatorname{Tr}A$，所以 $u_0<1/r_{\mathrm{cmp}}(c)$ 推出权重之比大于第 7 节的上界，于是胜出；$c\le0.5$ 的三行因此带着第 7 节的计算机辅助的证明。$c=0.6,\ 0.8,\ 0.9$ 的三行是第 8 节的 $U_c(c)$（截断）：$U_0\le u_0<U_c(c)$ 推出第一份胜出。

## 上界：小保留率

**结论（手工推导）。** 设 $0<c\le\tfrac1{10}$。权重之比大于 $4+\tfrac{75}{32}c^2+\tfrac{21}2c^4$ 的一份对每一条门序列都胜出，所以

$$
r_{\mathrm{best}}(c)\ \le\ 4+\tfrac{75}{32}c^2+\tfrac{21}2c^4\qquad\bigl(0<c\le\tfrac1{10}\bigr).
$$

$c=\tfrac1{10}$ 时右端是 $4.0244875$，比第 7 节在这一点的 $4.02459$ 小，而 $r_Q(0.1)=4.04769$；在 $0<c\le\tfrac1{10}$ 上它处处小于 $r_Q(c)$，因为下面的常数 (ii) 给出 $r_Q(c)-4>\tfrac{75}{16}c^2$（$r_Q$ 的二次项正好是这里的两倍），而 $\tfrac{75}{32}+\tfrac{21}2c^2<\tfrac{75}{16}$。与第 2 节的两拍下界（计算机辅助的证明）合起来，$0<c\le\tfrac1{10}$ 时

$$
\tfrac{39975}{8192}+\tfrac{225}{64}c-10c^2\ \le\ \frac{r_{\mathrm{best}}(c)-4-\tfrac{75}{32}c^2}{c^4}\ \le\ \tfrac{21}2,
$$

所以 $r_{\mathrm{best}}(c)=4+\tfrac{75}{32}c^2+O(c^4)$，余项的阶不能再小。本节末的极限形式把右端压到 $\tfrac{53799}{8192}$：$c\to0^+$ 时中间这个比的下极限不小于 $\tfrac{39975}{8192}=4.8797\ldots$，上极限不超过 $\tfrac{53799}{8192}=6.5672\ldots$；两者之间的精确值没有求出（第 10 节）。

**记号与一拍的界。** 以 $\operatorname{Tr}D=1$ 归一（权重之比与下面各量都与整体的正因子无关）。记 $r=\operatorname{Tr}A$，$s=r-4$，$\lambda=\lambda_{\max}(A)$，$\beta=\operatorname{Tr}(BB^{\!\top})$；门 $G$ 之后记 $M=GAG^{\!\top}$，$m=\max_iM_{ii}$，$\sigma_A=D_\eta(M)$，$\sigma_D$、$x$、$y$ 同 J.5 结论 8；对角元的最大值不小于平均值、不超过最大本征值，所以 $\tfrac r4\le m\le\lambda$。一拍之后（跟着换叶，未归一）第一份的迹是 $N_1=x+c^2\beta$，第二份的是 $y+c^2\beta$，跨叶块是 $B_1=c(\sigma_A\tilde B+\tilde B\sigma_D)$，$\tilde B=GBG^{\!\top}$（结论 8 第 1 条的证明）。以 $\operatorname{Tr}D=1$ 重新归一之后

$$
r'=N_1\,\nu,\qquad \beta'=\lVert B_1\rVert_{\mathrm F}^2\,\nu^2,\qquad \nu=\frac1{y+c^2\beta}.
$$

用到的界如下，每一条对每一个态、每一个 $4\times4$ 正交矩阵 $G$ 成立，所以对 $64$ 个门的每一个都成立。

1. (a) $x\ge\tfrac14r^2+\tfrac43c^2(\lambda-\tfrac r4)^2$：这就是结论 8 第 3 条证明里的 $x_\lambda$，因为 $\lambda^2+\tfrac13(r-\lambda)^2-\tfrac14r^2=\tfrac43(\lambda-\tfrac r4)^2$。
2. (b) $\beta\le\lambda$：结论 8 第 2 条证明里的 $\operatorname{Tr}(BB^{\!\top})\le\lambda_{\max}(A)\operatorname{Tr}D$。
3. (c) $y\le1$：$\operatorname{Tr}\sigma_D=1$，$\sigma_D\succeq0$。
4. (d) $\beta'\le c^2W^2\beta\,\nu^2$，$W=c\lambda+(1-c)m+1\le\lambda+1$：$\lVert PQ\rVert_{\mathrm F}\le\lVert P\rVert\,\lVert Q\rVert_{\mathrm F}$ 给出 $\lVert B_1\rVert_{\mathrm F}\le c\bigl(\lambda_{\max}(\sigma_A)+\lambda_{\max}(\sigma_D)\bigr)\lVert B\rVert_{\mathrm F}$，再用 (g) 与 $\lambda_{\max}(\sigma_D)\le\operatorname{Tr}\sigma_D=1$。
5. (e) $c<\sqrt{4/7}$ 时，权重之比大于 $r_Q(c)$ 的一份此后对每一条门序列都胜出，而且比值每拍至少乘以一个固定的大于一的数（结论 8 第 3 条第二个条件）。
6. (f) $x\ge\underline x=c^2\Psi_r(\lambda)+(1-c^2)\Psi_r(m)$，$\Psi_r(t)=t^2+\tfrac13(r-t)^2=\tfrac14r^2+\tfrac43(t-\tfrac r4)^2$：结论 8 第 1 条的证明里 $x=c^2\operatorname{Tr}M^2+(1-c^2)\sum_iM_{ii}^2$；$M$ 的本征值和为 $r$、最大为 $\lambda$，其余三个的平方和不小于 $\tfrac13(r-\lambda)^2$，对角元同理。(f) 加强了 (a)。
7. (g) $\lambda_{\max}(\sigma_A)\le c\lambda+(1-c)m\le\lambda$：$\sigma_A=cM+(1-c)\operatorname{diag}M$，$\lambda_{\max}$ 次可加，$\lambda_{\max}(\operatorname{diag}M)=m$。

**常数。** 设 $0<c\le\tfrac1{10}$。(i) $r_Q(c)\le4.05$：$r_Q$ 是 $k_c(r)=(12-21c^2)r^2-(48-30c^2)r-9c^2$ 的正根，$\partial k_c/\partial(c^2)=-3(r-1)(7r-3)<0$（$r\ge4$），所以 $r_Q$ 随 $c$ 递增，而 $c^2=\tfrac1{100}$ 时 $k_c(4.05)=\tfrac{4419}{40000}>0$。(ii) $r_Q(c)-4>\tfrac{75}{16}c^2$：$k_c(4+t)=t(48+12t-138c^2-21c^2t)-225c^2$，在 $t=\tfrac{75}{16}c^2$ 处等于 $-\tfrac{225}{256}c^4(436+525c^2)<0$。(iii) 凡 $r\le r_Q(c)$ 处都有 $\beta\le\lambda\le r\le4.05$，所以 $W\le\lambda+1\le5.05$，$c^2W^2\le0.255025$。

**势函数。** 记 $\Omega=s-2c^2\beta$。由 (d)(f)，

$$
\Omega'=r'-4-2c^2\beta'\ \ge\ \Phi(\nu)=\underline N_1\,\nu-4-2c^4W^2\beta\,\nu^2,\qquad \underline N_1=\underline x+c^2\beta .
$$

$\Phi$ 是 $\nu$ 的凹函数。由 (c)，$\nu\ge\nu_{\mathrm{lo}}=1/(1+c^2\beta)$。若一拍之后 $r'\le r_Q(c)$，则 $\underline N_1\nu\le r'\le r_Q(c)$，即 $\nu\le\nu_{\mathrm{hi}}=r_Q(c)/\underline N_1$。所以：要么 $r'>r_Q(c)$，要么 $r'\le r_Q(c)$ 而 $\nu\in[\nu_{\mathrm{lo}},\nu_{\mathrm{hi}}]$；特别地，$\nu_{\mathrm{lo}}>\nu_{\mathrm{hi}}$ 时必有 $r'>r_Q(c)$。只在 $r'\le r_Q(c)$ 的情形用到 $\Omega'\ge\Phi(\nu)\ge\min\{\Phi(\nu_{\mathrm{lo}}),\Phi(\nu_{\mathrm{hi}})\}$（凹函数在区间上的最小值在端点取到），所以下面两条都只需在两个端点估计 $\Phi$。

**第一拍。** 记 $s_*=\tfrac{75}{32}c^2+\tfrac{21}2c^4$，设 $4+s_*<r\le r_Q(c)$。则一拍之后 $r'>r_Q(c)$，或者 $r'\le r_Q(c)$ 且 $\Omega'>0$。证明。端点 $\nu_{\mathrm{lo}}$：用 $\tfrac14r^2-4=2s+\tfrac14s^2$，

$$
(1+c^2\beta)\,\Phi(\nu_{\mathrm{lo}})=2s+\tfrac14s^2+\tfrac43c^2\bigl(\lambda-\tfrac r4\bigr)^2+\tfrac43(1-c^2)\bigl(m-\tfrac r4\bigr)^2-3c^2\beta-\frac{2c^4W^2\beta}{1+c^2\beta}.
$$

右边对 $\beta$ 递减，由 (b) 取 $\beta=\lambda$，再去掉末项的分母。记 $\lambda_*=\tfrac r4+\tfrac98$；由 $\tfrac43(\lambda-\tfrac r4)^2-3\lambda=\tfrac43(\lambda-\lambda_*)^2-\tfrac34r-\tfrac{27}{16}$ 与 $\tfrac34r+\tfrac{27}{16}=\tfrac{75}{16}+\tfrac34s$，右边不小于

$$
2s+\tfrac14s\,(s-3c^2)-\tfrac{75}{16}c^2+\tfrac43c^2(\lambda-\lambda_*)^2+\tfrac43(1-c^2)\bigl(m-\tfrac r4\bigr)^2-2c^4W^2\lambda .
$$

逐项估计，用 $c^2\le\tfrac1{100}$、(iii) 与 $\tfrac r4\le1.0125$。记 $W_0=1+\tfrac r4+c(\lambda-\tfrac r4)$，于是 $W=W_0+(1-c)(m-\tfrac r4)$；再记 $H(\lambda)=W_0^2\lambda$。

1. 含 $m$ 的项。$W^2\le(1+c^2)W_0^2+(1+c^{-2})(1-c)^2(m-\tfrac r4)^2$，而 $2c^4(1+c^{-2})\lambda=2c^2(1+c^2)\lambda\le0.082<1.32\le\tfrac43(1-c^2)$，所以含 $(m-\tfrac r4)^2$ 的项合起来非负，末项只剩 $-2c^4(1+c^2)H(\lambda)$。
2. 含 $\lambda$ 的项。$W_0\le1+\tfrac r4+\tfrac34cr\le2.31625$，所以 $H'(\lambda)=2cW_0\lambda+W_0^2\le7.2412<7.25$，$H(\lambda)\le H(\lambda_*)+7.25(\lambda-\lambda_*)_+$；由 $\min_t(\tfrac43t^2-at)=-\tfrac3{16}a^2$（$a=14.5c^2(1+c^2)$），$\tfrac43c^2(\lambda-\lambda_*)^2-2c^4(1+c^2)H(\lambda)\ge-2c^4(1+c^2)H(\lambda_*)-\tfrac3{16}\cdot14.5^2(1+c^2)^2c^6$，末项不小于 $-0.4022\,c^4$。
3. $H(\lambda_*)=(1+\tfrac r4+\tfrac98c)^2(\tfrac r4+\tfrac98)\le2.125^2\times2.1375<9.65215$，所以 $2c^4(1+c^2)H(\lambda_*)\le2.02\times9.65215\,c^4<19.4974\,c^4$。
4. 含 $s$ 的项。$s\mapsto2s+\tfrac14s(s-3c^2)$ 在 $s\ge0$ 上递增（导数不小于 $2-\tfrac34c^2$）。在 $s=s_*$ 处 $2s_*-\tfrac{75}{16}c^2=21c^4$；而 $0<s_*\le2.44875\,c^2$、$s_*-3c^2\ge-\tfrac{21}{32}c^2$，所以 $\tfrac14s_*(s_*-3c^2)\ge-\tfrac14\times2.44875\times\tfrac{21}{32}c^4>-0.40175\,c^4$。

合计：$s>s_*$ 时右边大于 $(21-0.40175-19.4974-0.4022)c^4>0.698\,c^4>0$。端点 $\nu_{\mathrm{hi}}$（区间不空时）：$\Phi(\nu_{\mathrm{hi}})=r_Q(c)-4-2c^4W^2\beta\,r_Q(c)^2/\underline N_1^2$；$\underline N_1\ge\tfrac14r^2\ge4$，所以减项不超过 $2\times5.05^2\times4.05\times(4.05/4)^2c^4<211.767\,c^4$，用 $c^2\le\tfrac1{100}$，它小于 $2.118\,c^2<\tfrac{75}{16}c^2<r_Q(c)-4$。

**此后每拍。** 设 $r\le r_Q(c)$ 且 $\Omega>0$。则一拍之后 $r'>r_Q(c)$，或者 $r'\le r_Q(c)$ 且 $\Omega'\ge1.9\,\Omega$。证明。$\Omega>0$ 推出 $s>2c^2\beta\ge0$。端点 $\nu_{\mathrm{lo}}$：去掉非负的 $\tfrac14s^2$、$\tfrac43c^2(\lambda-\tfrac r4)^2$ 与 $\tfrac43(1-c^2)(m-\tfrac r4)^2$，并用 $\tfrac{3c^2\beta}{1+c^2\beta}\le3c^2\beta$ 与 $\tfrac{2c^4W^2\beta}{(1+c^2\beta)^2}\le2c^4W^2\beta$，

$$
\Phi(\nu_{\mathrm{lo}})-1.9\,\Omega\ \ge\ s\Bigl(\frac2{1+c^2\beta}-1.9\Bigr)+c^2\beta\bigl(3.8-3-2c^2W^2\bigr)\ \ge\ 0,
$$

因为 $\tfrac2{1+c^2\beta}\ge\tfrac2{1.0405}>1.922$，$c^2W^2\le0.255025$：两个括号分别不小于 $0.022$ 与 $0.2899$。端点 $\nu_{\mathrm{hi}}$（只在 $\nu_{\mathrm{lo}}\le\nu_{\mathrm{hi}}$ 时出现）：区间不空即 $\underline N_1\le r_Q(c)(1+c^2\beta)$，而 $\underline N_1\ge4+2s+c^2\beta$，所以 $s\le\tfrac12s_Q+\tfrac12(r_Q(c)-1)c^2\beta$，$s_Q=r_Q(c)-4$；于是

$$
\Phi(\nu_{\mathrm{hi}})-1.9\,\Omega\ \ge\ 0.05\,s_Q+c^2\beta\Bigl(3.8-0.95\bigl(r_Q(c)-1\bigr)-2c^2W^2\,\frac{r_Q(c)^2}{16}\Bigr)\ \ge\ 0,
$$

括号里不小于 $3.8-2.8975-0.5229>0$。

**完成。** 设初始的权重之比 $r_0>4+s_*$。$r_0>r_Q(c)$ 时由 (e) 胜出。否则由「第一拍」，一拍之后或者越过 $r_Q(c)$，或者 $r_1\le r_Q(c)$、$\Omega_1>0$；此后只要 $r_n\le r_Q(c)$，由「此后每拍」有 $\Omega_n\ge1.9^{\,n-1}\Omega_1$，而 $\Omega_n\le s_n\le s_Q$，所以至多 $1+\log(s_Q/\Omega_1)/\log1.9$ 拍内有某个 $r_n>r_Q(c)$，从那一拍起由 (e) 胜出：较轻一份的权重 $1/(1+r_n)$ 按几何级数趋于零。每一步对每一个门都成立，所以结论对每一条门序列成立。

**极限形式（手工推导）。** 对每个 $C>\tfrac{53799}{8192}$，$c$ 足够小时，权重之比大于 $4+\tfrac{75}{32}c^2+Cc^4$ 的一份对每一条门序列都胜出；所以 $\limsup_{c\to0^+}\bigl(r_{\mathrm{best}}(c)-4-\tfrac{75}{32}c^2\bigr)/c^4\le\tfrac{53799}{8192}$。这一形式只给出“$c$ 足够小”的存在，没有给出 $c$ 的显式范围。证明同上，把势换成 $s-\varpi c^2\beta$（$\varpi>\tfrac32$），把「此后每拍」的因子 $1.9$ 换成 $\tfrac3\varpi$ 与 $2$ 之间的一个固定的数：$c\to0$ 时两个端点的括号分别趋于 $2$ 减这个数、这个数乘 $\varpi$ 减 $3$，以及 $1$ 减这个数的一半、这个数乘 $\varpi-\tfrac32$，都为正；第一拍的门槛里 $c^4$ 的系数趋于 $\tfrac{1575}{8192}+\tfrac{17}4\varpi$，主项来自 $\lambda$ 取 $\lambda_*\to\tfrac{17}8$、$W\to2$ 处的 $\varpi c^4W^2\lambda\to\tfrac{17}2\varpi c^4$ 与 $\tfrac14s(s-3c^2)\to-\tfrac{1575}{4096}c^4$。令 $\varpi\downarrow\tfrac32$，得 $\tfrac{1575}{8192}+\tfrac{51}8=\tfrac{53799}{8192}$。上面的 $\tfrac{21}2$ 是 $\varpi=2$、因子取 $1.9$ 而带显式范围的版本。

## 上界：比较系统

**办法（计算机辅助的证明）。** 仍以 $\operatorname{Tr}D=1$ 归一，再记 $\varkappa=\beta/r^2$，$p=\lambda/r$，$p_m=m/r$（$m$、$\Psi_r$、$\underline x$ 同第 6 节）；$\tfrac r4\le m\le\lambda$，所以 $\tfrac14\le p_m\le p\le1$。用到第 6 节的 (b) 到 (g)。由 (c)(f)，$r'\ge1+(\underline x-1)/(1+c^2\beta)$；由 (d)(f)(g)，

$$
\varkappa'=\frac{\lVert B_1\rVert_{\mathrm F}^2}{N_1^2}\ \le\ \frac{c^2\beta\,\bigl(c\lambda+(1-c)m+1\bigr)^2}{(\underline x+c^2\beta)^2},
$$

与 $y$ 无关。

类与推进。类是 $\mathcal S_n=\{r\ge\underline r_n,\ \varkappa\le\varkappa_n(r)\}$，$\varkappa_n$ 在 $[4,r_Q(c)]$ 的一个固定的分格上分段为常数；$\mathcal S_0$ 只要求 $r\ge r_0$（$\beta\le\lambda$ 总成立）。把 $r$、$p$、$p_m$ 切成盒子；在每个盒子上由单调性求出 $r'$ 的下界与 $\varkappa'$ 的上界：$r'$ 的下界对 $\underline x$ 递增、对 $\beta$ 递减（$\underline x\ge\tfrac14r^2>1$）；$\varkappa'$ 的上界对 $\underline x$ 递减，而 $z\mapsto z/(\underline x+z)^2$ 在 $z<\underline x$ 上递增（程序在每个盒子上核对 $c^2\beta<\underline x$）；$\beta\le r\min(p,\ \varkappa r)$；$c\lambda+(1-c)m\le m+c(\lambda-m)$。$\underline r_{n+1}$ 取一切盒子的 $r'$ 的下界的最小值（分格只覆盖 $[4,r_Q(c)]$，程序每拍核对 $\underline r_n\ge4$）；$\varkappa_{n+1}$ 在每一格取“$r'$ 的下界不超过这一格的上端、也不超过 $r_Q(c)$”的盒子的 $\varkappa'$ 的上界的最大值（一拍之后落在这一格的态，$r'$ 的下界不超过 $r'$，也就不超过这一格的上端）。归纳可知：$\mathcal S_n$ 里权重之比不超过 $r_Q(c)$ 的态，一拍之后或者越过 $r_Q(c)$，或者属于 $\mathcal S_{n+1}$。若某个 $\underline r_N>r_Q(c)$，$\mathcal S_0$ 的每个态都在至多 $N$ 拍内越过 $r_Q(c)$，此后由 (e) 胜出。对 $r_0$ 二分，得到的可证的数记为 $r_{\mathrm{cmp}}(c)$，于是 $r_{\mathrm{best}}(c)\le r_{\mathrm{cmp}}(c)$。

舍入与依赖。界用双精度求值并向外放宽（下界向下、上界向上）。越过的判据用 $r_Q(c)$ 的上界；对 $c$ 的区间验证时，$c^2$ 的上下端分别放进使界变弱的位置，越过的判据用区间右端的 $r_Q$（$r_Q$ 随 $c$ 递增）。表中的上界不小于程序核对过的数（$\mathcal S_0$ 随 $r_0$ 增大而缩小，所以可证的数往上取仍可证）。证明的数学内容是 (b) 到 (g) 与上面的单调性，程序只负责有限多个盒子上的求值；结论依赖程序实现了所述算法，不是形式验证。两套各自独立写成的实现在同样的网格上证到了两张表里的每一个数。舍入的论证以其中一套为准：它把 $c$ 的端点取为精确的分数，浮点求值之后把每个界统一向外放宽相对 $10^{-12}$，远大于每个界至多二十次运算的舍入误差，再用区间算术从精确的输入重算抽样的盒子与每拍每格起决定作用的盒子，核对放宽之后的界包住区间算术的结果；没有对全部盒子逐个重算。

在点上（$r$ 分 $200$ 格，$p$、$p_m$ 各分 $240$ 格）：

| $c$ | 证书的下界（第 3 节） | $r_{\mathrm{cmp}}(c)$ | $r_Q(c)$ |
| --- | --- | --- | --- |
| $0.1$ | $4.023560\ldots$ | $4.02459$ | $4.04769$ |
| $0.2$ | $4.102488\ldots$ | $4.10926$ | $4.20123$ |
| $0.3$ | $4.262311\ldots$ | $4.30537$ | $4.49852$ |
| $0.4$ | $4.565550\ldots$ | $4.7604$ | $5.03311$ |
| $0.5$ | $5.125502\ldots$ | $5.96562$ | $6.05505$ |

$c=0.1$ 时这一列不如第 6 节的 $4.0244875$；$c=0.6$ 时同样的网格不比 $r_Q$ 好。在宽 $0.01$ 的 $c$ 的区间上（$r$ 分 $100$ 格，$p$、$p_m$ 各分 $120$ 格；每一行的界对区间里的每个 $c$ 都成立）：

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

$r_Q$ 随 $c$ 递增，所以每一行的 $r_{\mathrm{cmp}}<r_Q(\text{左端})$ 推出区间里的每个 $c$ 都有 $r_{\mathrm{cmp}}<r_Q(c)$。与上一节合起来：**在 $0<c\le0.44$ 上，$r_{\mathrm{best}}(c)$ 严格小于 $r_Q(c)$**，$0<c\le0.1$ 用 $4+\tfrac{75}{32}c^2+\tfrac{21}2c^4$（在 $[0.08,0.1]$ 上它也小于上表前两行），$0.1\le c\le0.44$ 用上表。$[0.05,0.08]$ 的三个区间上这个网格给出的数大于 $r_Q$，$[0.44,0.45]$ 上是 $5.37110$，也大于 $r_Q(0.44)=5.35859$。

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

(iv) $\Sigma_v$ 对 $\pi_j$ 的偏导数是 $-\tfrac12(1-\gamma_2)+d_j\le\tfrac12(3U-1)<0$，所以在盒子 $0\le\pi_j\le d_j$ 上它在 $\pi_j=d_j$ 处最小：$\Sigma_v\ge\tfrac14(1-U)^2+\Sigma_2$。(v) 代入之后，右边对 $\Sigma_2$ 的导数是 $(1-c)\bigl(c(1+c-2cU)+(1-c^2)(\tfrac14(1-U)^2-\Sigma_2)\bigr)$ 的正倍数，为正，因为 $\tfrac14(1-U)^2\ge0.16>0.04\ge U^2\ge\Sigma_2$；所以在 $\Sigma_2=U^2$ 处最大，这就是 $\vartheta_c(U)$。(vi) $\varsigma'(U)=\tfrac12(5U-1)<0$，所以 $\varsigma$ 在 $[0,\tfrac15]$ 上递减、$\vartheta_c$ 递增；$\bigl(c+(1-c)\varsigma\bigr)^2-\bigl(c^2+(1-c^2)U\bigr)=(1-c)\,\omega_c(U)$，所以 $\vartheta_c<1$ 当且仅当 $\omega_c>0$；$\omega_c'=2\bigl(c+(1-c)\varsigma\bigr)\varsigma'-(1+c)<0$，$\omega_c(0)=\tfrac1{16}(1+7c)>0$，$\omega_c(\tfrac15)=-\tfrac4{25}(1-c)<0$，所以零点唯一。最后，$U<U_c(c)$ 时 $U'<U$，所以 $U_n$ 递减、一直小于 $U_c(c)$，每拍的因子不超过 $\vartheta_c(U_0)$；$\operatorname{Tr}D_n=U_n\Lambda_n\le U_n$。证明只用到 $v$ 是某个最大本征向量（重数不影响）与去相干在一组按份分开的标准正交基里取对角。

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
5. 结论 8 第 3 条第一个条件的补充：“$u_0<u_*$ 或 $U_0<U_c(c)$”推出第一份胜出。$c>0.450936\ldots$ 时 $U_c(c)>u_*$，而 $U\le u_0$，所以后者包含前者。$c$ 更小时 $u_*>U_c(c)$，但 $U_0<u_*$ 推不出 $u_0<u_*$，所以不能把两者合成“$U_0<\max(u_*,U_c(c))$”。

**$\tfrac15$ 从哪里来（解释）。** 去相干只留下对角元的份量。第一份的最大本征向量至少要铺在它的四格上，第二份却可以集中在一格上；五格等幅的纯态 $\psi$ 第一份四格、第二份一格，各格的对角元相等，恰好不分胜负，它的 $U$ 正是 $\tfrac15$。定理 U 的门槛 $U_c(c)$ 比 $\tfrac15$ 小约 $\tfrac{0.16(1-c)}{1+c}$，这是只看一拍的代价：在 $\psi$ 上一拍之后 $U$ 反而增大（第 10 节）。

**加细的一拍界（手工推导；数表是计算机辅助的证明）。** 推论 2 估一拍之后的最大本征值时只用了试探向量 $v$ 与 $\rho_{ii}\ge\Lambda v_i^2$。权重之比接近 $19$ 时第一份的迹接近 $3.8\Lambda$，它的四个对角元都必须接近 $\Lambda$，这一点没有用上。以下设权重之比不小于 $r>4$，记 $T_1=\operatorname{Tr}A/\Lambda$（于是 $rU\le T_1\le4$），并在第一份的四格上同样记 $d_i=\rho_{ii}/\Lambda$、$\pi_i=v_i^2$。

1. (N1) $\lambda_{\max}(D_\eta(\rho))\ge\max_i\rho_{ii}\ge\tfrac14T_1\Lambda$：去相干不改变对角元，最大本征值不小于对角元的最大值。
2. (N2) $\sum_iv_i^2\rho_{ii}/\Lambda\ge L(T_1,\gamma_2)=\max\bigl(\tfrac14\gamma_1^2,\ (T_1-3)_+\gamma_1\bigr)+\tfrac14\gamma_2^2$：$\rho\le\Lambda$ 给出第一份每格 $d_i\le1$，所以 $d_i\ge T_1-3$；连同 $d_i\ge\pi_i$，第一份上 $\sum_i\pi_id_i\ge\max\bigl(\sum_i\pi_i^2,\ (T_1-3)_+\gamma_1\bigr)$，而 $\sum_i\pi_i^2\ge\tfrac14\gamma_1^2$；第二份上 $\sum_j\pi_jd_j\ge\sum_j\pi_j^2\ge\tfrac14\gamma_2^2$。
3. (N3) 写 $\rho=\Lambda vv^{\!\top}+\rho_\perp$，$0\le\rho_\perp\le\Lambda P_\perp$。「最大本征向量的份额」的证明里的那组方向是 $P_\perp\Pi_1P_\perp$ 在 $v^\perp$ 上的本征向量，本征值是 $1$（三重，第一份里与 $\Pi_1v$ 正交）、$0$（三重，第二份里与 $\Pi_2v$ 正交）与 $\gamma_2$（方向 $(\sqrt{\gamma_2}\,\hat v_1,\,-\sqrt{\gamma_1}\,\hat v_2)$，$P_\perp\Pi_2P_\perp$ 在它上面是 $\gamma_1$）。两份的迹只依赖 $\rho_\perp$ 在这组方向上的对角元，所以

   $$
   T_1=\gamma_1+\chi_1+\chi_0\gamma_2,\qquad U=\gamma_2+\chi_2+\chi_0\gamma_1,\qquad 0\le\chi_1,\chi_2\le3,\quad 0\le\chi_0\le1,
   $$

   $\chi_1,\chi_2$ 是 $\rho_\perp/\Lambda$ 在两组三维上的迹，$\chi_0$ 是它在最后那个方向上的对角元。反过来，每组这样的 $(\chi_0,\chi_1,\chi_2)$ 都能取到（取 $\rho_\perp$ 在这组方向上为对角），所以 (N3) 恰好刻画了 $(T_1,U,\gamma_2)$ 能取的值。特别地 $\gamma_2\le U$。

记 $\mathcal N(U)=c^2\min\bigl(U,\tau(r)\bigr)+(1-c^2)U^2$。未归一时一拍之后第二份的迹不超过 $\Lambda^2\mathcal N(U)$：由一拍后两份的迹的式子，$\operatorname{Tr}(\Pi_2\rho^2)$ 不超过 $\Lambda\operatorname{Tr}D$（$\rho^2\le\Lambda\rho$），也不超过 $\tau(r)\Lambda^2$（平方之后第二份的份额），而 $\sum_{j\in2}\rho_{jj}^2\le(\operatorname{Tr}D)^2$。由定理 U 证明的 (ii) 与 (N1)(N2)，一拍之后

$$
U'\ \le\ \mathcal U_1=\frac{\mathcal N(U)}{\max\bigl(c+(1-c)L(T_1,\gamma_2),\ \tfrac14T_1\bigr)^2}.
$$

右边对 $T_1$ 不增，而 $T_1\ge rU$，所以可以把 $T_1$ 换成 $rU$；(N3) 给出 $rU\le T_1\le3+\gamma_1+\chi_0\gamma_2$。$U<U_c(c)$ 的态已由定理 U 胜出，只需看 $U_c(c)\le U\le\tfrac4r$。设 $r\ge5$（于是 $\tau(r)=\tfrac4{1+r}$）。在 (N3) 里对 $\chi_0$ 取最大（$\chi_0\le(U-\gamma_2)/\gamma_1<1$），得 $\gamma_2\le\gamma_{\max}(U)$：$U\le\tau(r)$ 时 $\gamma_{\max}(U)=U$，否则 $\gamma_{\max}(U)=(4-rU)/(5-(r+1)U)$；$rU\ge1$ 时 $[0,\gamma_{\max}(U)]$ 里的每个值都能在 $T_1=rU$ 时取到。$\gamma_2<\tfrac13$ 时 $L$ 对 $\gamma_2$ 严格递减：$\tfrac14\gamma_1^2+\tfrac14\gamma_2^2$ 的导数是 $\gamma_2-\tfrac12<0$；$(T_1-3)_+\gamma_1$ 一项取到最大时 $(T_1-3)_+\ge\tfrac14\gamma_1>\tfrac12\gamma_2$，那一支的导数 $-(T_1-3)_++\tfrac12\gamma_2<0$。$r>11$ 时 $\gamma_{\max}(U)\le\tfrac4{1+r}<\tfrac13$，所以上确界在 $\gamma_2=\gamma_{\max}(U)$ 取到，化成对 $U$ 的一元上确界，折点在 $U=\tau(r)$：

$$
\sup_{U_c(c)\le U\le4/r}\ \frac{\mathcal N(U)}{\max\bigl(c+(1-c)L\bigl(rU,\gamma_{\max}(U)\bigr),\ \tfrac14rU\bigr)^2}.
$$

它小于 $U_c(c)$ 时，权重之比大于 $r$ 的一份要么已有 $U<U_c(c)$，要么一拍之后 $U'<U_c(c)$，都由定理 U 对每一条门序列胜出，所以 $r_{\mathrm{best}}(c)\le r$。

**证书（计算机辅助的证明）。** 对给定的 $r$ 与 $c$ 的区间 $[c_a,c_b]$（单点时 $c_a=c_b$）：先取有理数 $u_{\mathrm{lo}}$，使 $\omega_c(u_{\mathrm{lo}})$ 在 $c=c_a$ 与 $c=c_b$ 处都为正；$\omega_c$ 对 $c$ 是一次的，所以在整个区间上为正，由定理 U 的证明 $U_c(c)>u_{\mathrm{lo}}$。再把 $[u_{\mathrm{lo}},4/r]$ 在 $\tau(r)$ 处切开，自适应地二分成盒子；每个盒子上由单调性给出上确界里的式子的上界：$\mathcal N$ 对 $U$ 与 $c$ 递增（因为 $\min(U,\tau(r))\ge U^2$），$c+(1-c)L$ 对 $c$ 递增（$L\le1$），$(rU-3)_+$ 对 $U$ 递增，$\gamma_{\max}$ 在第一段递增、在第二段递减；所以分子取盒子的右端与 $c_b$，分母取左端、$c_a$ 与 $\gamma_{\max}$ 在盒子上的上界。要求每个盒子上的上界都小于 $u_{\mathrm{lo}}$。全部是精确的有理数运算，没有舍入。下面的合表里每个数都通过证书，减去 $0.0001$ 就不通过。证明的数学内容是上面的界与单调性，程序只负责有限多个盒子上的有理数求值；结论依赖程序实现了所述算法，不是形式验证；本节的证书都只有一套实现，没有另一套各自独立写成的程序复算。区间形式：$[0.69,0.9]$ 上取 $r=18.2$，$c$ 分 $22$ 个区间、共 $2795$ 个盒子全部通过，所以这一段上一致地 $r_{\mathrm{best}}(c)\le18.2$。

**多用最大对角元的一拍界（手工推导；数表是计算机辅助的证明）。** 设 $r\ge5$、$c(1+c)r\ge8$，记 $d_{\max}=\max_i\rho_{ii}/\Lambda$（八格里的最大值）。权重之比不小于 $r$、$U_c(c)\le U\le\tfrac4r$ 的态，一拍之后

$$
U'\ \le\ \mathcal U_2=\frac{\mathcal N(U)}{\Delta^2},\qquad \Delta=\min_{d\ge rU/4}\max\Bigl(d,\ c+(1-c)\bigl[\max\bigl(\tfrac14\gamma_1^2,\ (rU-3d)\gamma_1\bigr)+\gamma_2U\bigr]\Bigr),
$$

其中 $0\le\gamma_2\le\gamma_{\max}(U)$。$\max$ 里的第二项对 $d$ 不增，所以 $\Delta$ 有闭式：若它在 $d=\tfrac14rU$ 处不超过 $\tfrac14rU$，则 $\Delta=\tfrac14rU$；否则令 $d^*=\bigl[c+(1-c)(rU\gamma_1+\gamma_2U)\bigr]/\bigl(1+3(1-c)\gamma_1\bigr)$，若 $(rU-3d^*)\gamma_1\ge\tfrac14\gamma_1^2$，则 $\Delta=d^*$，否则 $\Delta=c+(1-c)(\tfrac14\gamma_1^2+\gamma_2U)$。

证明。(a) $\lambda_{\max}(D_\eta(\rho))/\Lambda\ge\max\bigl(d_{\max},\ c+(1-c)\sum_iv_i^2d_i\bigr)$：(N1) 与定理 U 证明的 (ii)。(b) 第一份每格 $d_i\le d_{\max}$，所以 $d_i\ge T_1-3d_{\max}$，于是 $\sum_{i\in1}\pi_id_i\ge\max\bigl(\tfrac14\gamma_1^2,\ (T_1-3d_{\max})\gamma_1\bigr)$。(c) 第二份上 $\sum_j\pi_jd_j\ge\Sigma_2-(U-\gamma_2)U$：$d_j-\pi_j\ge0$，$\sum_j(d_j-\pi_j)=U-\gamma_2$，$d_j\le U$，所以 $\sum_j(d_j-\pi_j)d_j\le(U-\gamma_2)U$。(d) 分子不超过 $c^2\min(U,\tau(r))+(1-c^2)\Sigma_2$，且 $\Sigma_2\le U^2$。(e) $d_{\max}\ge\tfrac14T_1$。(f) 由 (a) 到 (e)，$U'$ 不超过把 $\mathcal U_2$ 里的 $\gamma_2U$ 换成 $\Sigma_2-(U-\gamma_2)U$、分子里的 $U^2$ 换成 $\Sigma_2$、$rU$ 换成 $T_1$ 所得的值。$\Sigma_2$ 增加时，这个值的分子按 $1-c^2$ 倍增加，$\Delta$ 至多按 $1-c$ 倍增加，所以它对 $\Sigma_2$ 不减，只要 $(1+c)\Delta\ge2\times$分子；而 $\Delta\ge c$，分子不超过 $U\le\tfrac4r$，$c(1+c)\ge\tfrac8r$。于是可取 $\Sigma_2=U^2$，此时 $\Sigma_2-(U-\gamma_2)U=\gamma_2U$。(g) $\Delta$ 对 $T_1$ 不减（约束 $d\ge\tfrac14T_1$ 随 $T_1$ 收紧，括号里的式子随 $T_1$ 增大），所以取 $T_1=rU$；$\gamma_2$ 的范围同上。这里不需要对 $\gamma_2$ 的单调性：$\Delta$ 对 $\gamma_1$ 与 $\gamma_2U$ 都不减，证书在 $(U,\gamma_2)$ 上二维地切盒子，盒子与可行集不相交时跳过，其余同上。区间形式：$[0.69,0.9]$ 上取 $r=17.8$，$c$ 分 $8$ 个区间、共 $2583$ 个盒子全部通过。

**两量论证（手工推导；数表是计算机辅助的证明）。** 只看一拍、要求 $U'<U_c(c)$ 的论证有一个下限（本节末），要更低就要多看几拍。两量论证同时跟踪 $U$ 与权重之比。引理：设 $r\ge5$、$c(1+c)r\ge8$，$\zeta<1$ 是一个固定的数；若对每个 $U\in[U_c(c),4/r]$ 与 $\gamma_2\in[0,\gamma_{\max}(U)]$，(i) $\mathcal U_2<U_c(c)$ 与 (ii) “$\tfrac14rU^2\ge\mathcal N(U)$ 且 $\mathcal U_2\le\zeta U$”至少一条成立，则 $r_{\mathrm{best}}(c)\le r$。证明。$\operatorname{Tr}(\Pi_1\rho^2)\ge\operatorname{Tr}\bigl((\Pi_1\rho\Pi_1)^2\bigr)\ge\tfrac14(\operatorname{Tr}A)^2$ 与 $\sum_{i\in1}\rho_{ii}^2\ge\tfrac14(\operatorname{Tr}A)^2$（柯西不等式）给出：未归一时一拍之后第一份的迹不小于 $\tfrac14(\operatorname{Tr}A)^2=\tfrac14T_1^2\Lambda^2\ge\tfrac14r^2U^2\Lambda^2$，第二份的迹不超过 $\Lambda^2\mathcal N(U)$。所以 (ii) 成立时一拍之后的权重之比不小于 $r^2U^2/(4\mathcal N(U))\ge r$，而 $U'\le\zeta U$。从权重之比大于 $r$ 的态出发，只要还没有 $U<U_c(c)$，每一拍或者由 (i) 进入 $U<U_c(c)$，或者由 (ii) 保持权重之比不小于 $r$、把 $U$ 至少乘以 $\zeta$；$U_n\le\zeta^nU_0$，所以有限拍内进入 $U<U_c(c)$，此后由定理 U 胜出。证书在每个盒子上先核对 (i)，不行再核对 (ii)：盒子左端的 $\tfrac14rU^2$ 不小于分子在盒子上的上界，且 $\mathcal U_2$ 在盒子上的上界小于盒子左端的 $U$；$\zeta$ 取走 (ii) 的盒子上这两者之比的最大值，有限多个小于一的有理数的最大值仍小于一。$c=0.67$ 时这样证得 $14.2657$，大于 $r_Q(0.67)=13.5367\ldots$；$c=0.68$ 时证得 $14.3144$，小于 $r_Q(0.68)=15.0266\ldots$：在所列的点上，两量论证从 $c$ 介于 $0.67$ 与 $0.68$ 之间起比 $r_Q$ 好。区间形式：$[0.68,0.9]$ 上取 $r=16.8$，$c$ 分 $9$ 个区间、共 $8307$ 个盒子全部通过，$\zeta<0.99997$，所以 $0.68\le c\le0.9$ 时 $r_{\mathrm{best}}(c)\le16.8$。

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

**方法的极限（`NUM`）。** 只看一拍、要求 $U'<U_c(c)$ 的论证，证不到低于 $r_{\mathrm{fam}}(c)$ 的数。$r_{\mathrm{fam}}(c)$ 来自一个显式的族 $\rho=vv^{\!\top}+\upsilon E$：$v$ 只落在第一份的一格与第二份的一格上，$E$ 是第一份里另三格上的投影（「最大本征向量的份额」里取等的例子），$0\le\upsilon\le1$；它是这个族里一拍之后 $U'\ge U_c(c)$ 的态的权重之比的上确界，下表截断到三位小数。

| $c$ | $0.7$ | $0.75$ | $0.8$ | $0.85$ | $0.9$ | $0.95$ | $0.99$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $r_{\mathrm{fam}}(c)$ | $15.080$ | $15.606$ | $16.185$ | $16.814$ | $17.495$ | $18.221$ | $18.839$ |

$c=0.9$ 时在一般的八维态上对 $64$ 个参数爬山：权重之比为 $17$ 时一拍之后的 $U'$ 最大到 $0.1959$，大于 $U_c(0.9)=0.19166\ldots$；为 $17.5$ 时只到 $0.1902$，与 $r_{\mathrm{fam}}(0.9)$ 一致。多用最大对角元的一拍界在 $c=0.9$ 时是 $17.7550$，离这个下限还差约 $0.26$；要在 $c=0.9$ 处明显低于它，只能离开一拍的框架，两量论证就是这样做的。两量论证本身也有极限：在这个族上，$c=0.9$ 时它在 $r=15$ 失效（有态一拍之后 $U'\ge U_c$，权重之比降到 $14.728$），在 $r=16$ 不失效；一般的态上的对抗搜索（第 9 节）在 $r=15$ 找到违反、在 $r=15.8$ 没有找到；所以它在 $c=0.9$ 的极限约在 $15.0$ 与 $15.8$ 之间。

## 数值（`NUM`）

- 族的临界比 $\varrho_{\mathrm{crit}}(c)$：在五槽族里相干取满，只用带符号置换的门，对每个 $b$ 沿 $\delta$ 二分“有限拍进入 $\mathfrak T$”与“满足结论 8 第 3 条的胜出判据”的分界，再对 $b$ 取最大。三十位有效数字的迭代，对 $\delta$ 二分到 $10^{-18}$，对 $b$ 作黄金分割搜索；另两套双精度程序在 $c=0.2,\ 0.3,\ 0.5,\ 0.6$ 上与下表一致到第七位小数。相干不取满（取满时的 $0.9$ 或 $0.99$ 倍）时临界比在所算的每个 $c$ 上都更小。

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

- 临界轨道的去向在 $c=\tfrac49$ 切换。$c=0.3,\ 0.43$ 时临界轨道趋于 $b=g=0$、$\delta=h$ 的平的五槽态；$c=0.45,\ 0.47,\ 0.49,\ 0.6$ 时趋于五槽等幅块 $b/h=g/h=x_+$、$\delta=h$，$x_+=0.50603,\ 0.64467,\ 0.72112,\ 0.90369$。两者都在 $\mathfrak T$ 的边界上，权重之比都是 $4$。五槽等幅块是一拍的不动点，当且仅当 $x$ 满足 $4c^2x^2-3c^2x+1-2c=0$，它有实根当且仅当 $c\ge\tfrac49$（手工推导：代入一拍）；$x_+$ 是较大的根。临界轨道趋于哪里只是数值（八十位有效数字的迭代）。
- 小 $c$：$(\varrho_{\mathrm{crit}}-4-\tfrac{75}{32}c^2)/c^4$ 在 $c=0.01,\ 0.02,\ 0.03,\ 0.04,\ 0.05$ 是 $4.9151,\ 4.9509,\ 4.9870,\ 5.0236,\ 5.0606$；$\varrho_1$ 的 $c^4$ 系数是 $\tfrac{1575}{8192}\approx0.192$，所以族里多拍的增益从 $c^4$ 起出现。这五个点不足以定出展开的形状。
- $c\to1$（双精度，每条轨道至多两百万到四百万拍）：

  | $c$ | $0.9$ | $0.95$ | $0.98$ | $0.99$ | $0.995$ | $0.998$ | $0.999$ |
  | --- | --- | --- | --- | --- | --- | --- | --- |
  | $\varrho_{\mathrm{crit}}$ | $11.9071$ | $14.2530$ | $16.4211$ | $17.4489$ | $18.0948$ | $18.5707$ | $18.7604$ |

  对 $b$ 必须真的求最大：最优的 $b$ 附近临界比随 $b$ 变化很陡，粗格点会明显偏低（例如 $c=0.998$ 时步长 $0.002$ 的格点只给出 $18.566$）；上表 $c\ge0.995$ 的三格用扩展精度迭代、对 $\delta$ 二分到相对 $10^{-14}$、对 $b$ 先扫描再黄金分割，所列各位稳定。最优形状的 $(a+4b)/(4h)$ 趋于 $\tfrac4{19}\approx0.2105$，与第 4 节的构造一致。$19-\varrho_{\mathrm{crit}}$ 按 $(1-c)^p$ 拟合，用相邻两点估出的 $p$ 随 $c$ 单调增大，从 $(0.9,0.95)$ 的 $0.58$ 到 $(0.998,0.999)$ 的 $0.84$，没有稳定下来，所以这些点定不出 $p$。
- $u$：$c=0.3,\ 0.5$ 时，在五槽族里对 $b$ 的格点（步长 $0.02$，最优点附近细化到 $0.001$）求有限拍进入 $\mathfrak T$ 的临界 $\delta$，再取 $u=\delta/\lambda_{\max}(A)$ 的下确界，数值上是 $\tfrac14$，在 $b=h$ 处取到。这只关于五槽族与带符号置换的门，不给出最好门槛的下界。
- $c\ge\tfrac12$ 时 $\mathfrak T$ 内部的态：$c=0.6,\ 0.8,\ 0.9,\ 0.95$ 的样本里 $q=\delta/h$ 确有下降；四万个内部的样本（其中有 $\delta-h$ 小到 $10^{-9}$、相干取满的态）全部是第二份胜出，没有未分出的。
- 族外的搜索，没有找到更大的临界比。第一叶任意、第二叶只在 $e_1$、跨叶块只在第一列的态，在只用带符号置换的门时组成一个十五维的不变子空间；在 $c=0.3,\ 0.6$ 上用 Nelder–Mead 单纯形法各从六个起点（三个在族的最优点附近、三个随机）各迭代一百五十次，局部最大值都低于族的临界比（最好的是 $4.256$ 对 $4.263$、$5.978$ 对 $6.002$）。在 $c=0.3,\ 0.6,\ 0.8$ 上从族的最优形状出发，前 $k\le3$ 拍枚举全部 $3^k$ 条行序列，再接三种固定行之一，共 $117$ 种，没有一种的临界比超过全用轴行的序列。别的对称族与更长的前缀没有搜索。
- 上界一侧的检验：(a) 到 (g) 的各条界在十万个随机的态与门（带符号置换、半整型与随机的正交矩阵）上没有违反，最小余量在 $-3.4\times10^{-13}$ 以上（负值只是取等处的舍入）；第 6 节的「第一拍」「此后每拍」：$c=0.02,\ 0.05,\ 0.08,\ 0.1$ 各 $6000$ 个满足假设的态（五槽族里随机取参数、随机、近纯三类），各配 $20$ 个矩阵（$15$ 个带符号置换、$2$ 个半整型、$3$ 个随机正交），共 $48$ 万对，没有违反，一拍之后比值不超过 $r_Q$ 的对里 $\Omega'/c^4$ 的最小值是 $3.0895$，$\Omega>0$ 的 $141720$ 对里 $(\Omega'-1.9\Omega)/\Omega$ 的最小值是 $2.2523$；「第一拍」里的标量不等式另用计算机代数精确核对：把各常数保留为 $c$ 的多项式，所得下界除以 $c^4$ 在 $[0,\tfrac1{10}]$ 上没有根，在 $c=\tfrac1{10}$ 处是 $0.76304\ldots$；$c=0.1$ 到 $0.4$ 各九十条轨道逐拍落在第 7 节的类里，没有违反。
- 第 8 节的检验：$c=0.1,\ 0.3,\ 0.5,\ 0.7,\ 0.9,\ 0.99$ 各约两万个 $U<\tfrac15$ 的随机态，配随机的八格，$U'/U-\vartheta_c(U)$ 的最大值都是负的，最大的是 $c=0.99$ 时的 $-2.3\times10^{-4}$。在固定的 $U$ 上爬山最大化一拍的 $U'/U$：一拍就使 $U$ 下降的真实门槛落在 $U_c(c)$ 与五槽族的纯态上 $U'/U=1$ 的根之间，例如 $c=0.1$ 时是 $0.078727$ 与 $0.081903$，相差不到 $0.0032$，$c$ 更大时更接近。 加细的一拍界与 (N1)(N2)(N3)：$4\times10^5$ 个态（随机秩、近简并、五槽形状加扰动、$T_1$ 接近 $4$、$v$ 集中在一格五类；一半配随机的按份分开的八格），$c$ 在 $(0.01,0.99)$ 或 $(0.9,0.9999)$ 里随机，或取 $0.5,\ 0.9$；(N1)、(N2)、(N3) 的 $\gamma_2\le U$ 与 $T_1$ 的上界、一拍界（$2.1\times10^5$ 次）的最大违反量依次是 $-2.3\times10^{-7}$、$-1.0\times10^{-5}$、$1.7\times10^{-15}$（舍入）、$-3.0\times10^{-9}$、$-9.6\times10^{-9}$。多用最大对角元的一拍界另用 $2.4\times10^5$ 个态（再加上第 8 节末那个族加扰动一类），各成分的违反量不超过 $1.6\times10^{-15}$，总的界在 $1.7\times10^5$ 次一拍检验里最大是 $-2.6\times10^{-7}$。两量论证：在权重之比恰为 $r$ 的一般的态上爬山，最大化“一拍之后 $U'\ge U_c$ 且权重之比低于 $r$”的违反量，$c=0.9$、$r=16.7222$ 时最大是 $-0.015$，$c=0.8$、$r=15.1152$ 时 $-0.038$，$c=0.7$、$r=14.4128$ 时 $-0.15$，都没有违反；$c=0.9$、$r=15.8$ 时是 $-0.005$；作为对照，$c=0.9$、$r=15$ 时找到违反（$+0.003$），说明这个搜索能找到违反。
- 门槛附近的反例搜索，没有找到反例。胜负都用定理 U 判定：第一份胜出用 $U_n<U_c(c)$，第二份胜出用两份对调之后的 $\operatorname{Tr}A/\Lambda<U_c(c)$。五槽族、固定的轴行：$c=0.2,\ 0.3,\ \dots,\ 0.9,\ 0.95$ 各约 $4.77\times10^4$ 个 $U<\tfrac15$ 的随机态，至多两万拍，全部证得第一份胜出，没有平局。一般的八维态：四类态（随机低秩、近纯、扰动的五格等幅纯态、最大本征向量加第一份里的填充），缩放到 $U_0=\tfrac15(1-10^{-x})$，$1\le x\le4$；七种行策略（三种固定行、周期 $3$、以 $\tfrac12$ 的概率留在原行的马尔可夫链、每拍贪心地取使 $U'$ 或 $\operatorname{Tr}D'$ 最大的行）；$c=0.2,\ 0.3,\ \dots,\ 0.8$ 各 $120$ 到 $200$ 个态、三千拍，$c=0.9$ 用 $120$ 个态、两万拍；全部证得第一份胜出。这是随机加贪心的搜索，不是优化搜索，证据弱。

## 尚未证明的部分

- 精确值。猜想 $r_{\mathrm{best}}(c)=\varrho_{\mathrm{crit}}(c)$，即五槽族是极值族。支持它的是：一拍的各条界在这个族上同时取等；$c\le0.2$ 时第 7 节的上界与 $\varrho_{\mathrm{crit}}$ 只差不到 $0.2\%$；族外的搜索没有找到更大的（第 9 节）。证明缺一个“降到族里”的保序映射：对每个态 $\rho$ 指定族里的一个态，它的权重之比不大于 $\rho$ 的、相干不小于 $\rho$ 的，并且对每个门，$\rho$ 一拍之后的像仍不比族里那个态一拍之后的像更有利于第一份。第 7 节的解释说明了只记 $(r,\varkappa)$ 两个数为什么难以做到这一点。连余项的 $c^4$ 系数也只知道下极限不小于 $\tfrac{39975}{8192}$、上极限不超过 $\tfrac{53799}{8192}$（第 2、6 节）；两者减去 $\tfrac{1575}{8192}$ 之后相差因子 $\tfrac{25}{34}$。一种解释（不是证明）：第 6 节的势只记 $s$ 与 $\beta$，丢了 $\lambda-\tfrac r4$，因而漏掉了界 (a) 在第二拍的回扣；在势里再加一项 $c^2(\lambda-\tfrac r4)^2$ 的两拍论证形式上给出 $\tfrac{39975}{8192}$，还没有写成证明。
- $c$ 接近 $1$ 时上下界之间的差距。$\lim_{c\to1^-}r_{\mathrm{best}}(c)=19$ 已证，对每个 $c<1$ 也有 $r_{\mathrm{best}}(c)<19$，但在每个固定的 $c<1$ 上，第 8 节的上界与族的临界比仍差得远：$c=0.9,\ 0.95,\ 0.99$ 时分别是 $16.7222$ 对 $11.9071$、$18.0266$ 对 $14.2530$、$18.8861$ 对 $17.4489$（临界比是 `NUM`）。差距来自只看一拍或几拍的最坏情形估计，而族的临界比是多拍的真实轨道（解释）：定理 U 的门槛 $U_c(c)$ 比 $\tfrac15$ 小约 $\tfrac2{25}(1-c)$；只看一拍的论证证不到低于 $r_{\mathrm{fam}}(c)$ 的数（$c=0.9$ 时 $17.495$），两量论证在 $c=0.9$ 的极限约在 $15.0$ 与 $15.8$ 之间（第 8 节，`NUM`）。要更低，需要多拍的比较系统或同时跟踪 $(U,\gamma_2)$ 的势，都还没有做。$c\to1$ 时已证 $19-9.9(1-c)$（$1-c\le\tfrac1{200}$），加细的一拍界接近 $19-10(1-c)$，系数 $10$ 只是数值。
- $0.44<c<1$ 的上界：$0.44<c<0.68$ 时一致的上界仍是 $r_Q(c)$（$c=0.5$ 只有一个点上的改进），比较系统在那里为什么失效见第 7 节的解释；两量论证在所列的点上从 $c$ 介于 $0.67$ 与 $0.68$ 之间起比 $r_Q$ 好，$0.68\le c\le0.9$ 时一致地不超过 $16.8$，$0<1-c\le\tfrac1{10}$ 时是 $19-8(1-c)$（第 8 节）；它们仍比族的临界比大得多（上一条）。
- $\tfrac12\le c<1$ 时，五槽族里 $\mathfrak T$ 内部的态是否沿全用带符号置换的门序列第二份必胜，只有数值。
- 几乎必然的门槛。记 $r_{\mathrm{as}}(c)$ 为使“权重之比大于 $r$ 的一份几乎必然胜出”成立的 $r$ 的下确界，显然 $r_{\mathrm{as}}\le r_{\mathrm{best}}$。第 3 节第二张表的态以不小于 $2^{-N}$ 的概率输掉，所以在那些 $c$ 上 $r_{\mathrm{as}}(c)\ge\varrho_0$。$r_{\mathrm{as}}(c)=r_{\mathrm{best}}(c)$ 是否成立没有证明，也没有反例：J.5 的 $R_3$ 闭合帧只在全用带符号置换的门序列上不分胜负，J.5 的数值样本里（$c=0.6,\ 0.8$ 各 $200$ 条随机的门序列）第一份全部胜出，但它的比值低于族的临界比。
- $u$ 的最好门槛：已证对每个 $c$ 不超过 $\tfrac14$，$c\to1^-$ 时趋于 $\tfrac15$；已证的下界是第 5 节表的最后两列。两者之间的精确值没有求出。
- $U$ 的最好门槛。猜想：对每个 $0<c<1$，$U_{\mathrm{best}}(c)=\tfrac15$。已证的只有 $U_c(c)\le U_{\mathrm{best}}(c)\le\tfrac15$（第 8 节）。只看一拍的单调性到不了 $\tfrac15$：在 $U=\tfrac15$ 的五格等幅纯态 $\psi$ 上，一拍之后 $U'/U=(5+20c^2)/(1+4c)^2>1$（分子减分母是 $4(1-c)^2$）；数值上一拍就使 $U$ 下降的门槛也只比 $U_c(c)$ 大不到 $0.0032$（第 9 节）。换成 $U$ 的单调函数，例如 $U/(1-U)$，门槛不变。证明需要多拍的论证。
