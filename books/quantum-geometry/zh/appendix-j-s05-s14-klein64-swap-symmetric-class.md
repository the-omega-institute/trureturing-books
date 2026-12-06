# J.5.14 换叶对称类里的两块系统：闭合帧是鞍点与类里态的去向 {#sec-klein64-swap-symmetric-class}

[J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat) 结论 8 第 3 条末段说：设 $Q\in\mathcal W$，在 $U_Q$ 的共轭下不变的态对每一条门序列都两叶等权，一拍把它送进 $U_{Q'}$ 下不变的态。本页把这些态（$Q$ 取遍 $\mathcal W$）称为换叶对称类。$\tfrac12<c<1$ 时，结论 2 第 3 条那一族以 $O$ 为参数的闭合帧与每个 $U_Q$ 类都相交，交里有 $O=\pm Q^{\!\top}$ 的一对。J.5「尚未证明的部分」问：$\mathcal M$ 之外、带跨叶相干而永远等权的态是否趋于这一族？$2^{-3/2}<c\le\tfrac12$ 时 $\mathcal M$ 之外不是 $I_8/8$ 的态是否会趋于 $I_8/8$？在换叶对称类里，这两个问题能回答多少？类里的态又去哪里？

答案：类里的态是两个 $4\times4$ 的半正定块 $\rho_\pm$，它们是叶空间里经 $Q$ 扭过的 $\lvert\pm\rangle$ 分量；一拍是两块各自去相干、共用一个对角项、再一起平方归一。两块都不消失：一拍之后较轻一块的权重不低于较重一块的 $(1-c)^2/(1+2c+13c^2)$ 倍，这个常数是锐利的。$\tfrac12<c<1$ 时，$O=\pm Q^{\!\top}$ 的那一对闭合帧在类里是双曲的鞍点，十九个乘子里九个大于一、十个小于一；对每一条门序列，类里勒贝格几乎所有的态不趋于它们；门独立均匀时，$\mathcal M$ 之外的每一个类里的态几乎必然不趋于它们，类里以正概率趋于它们的态恰是 $\mathcal M$ 里的一条曲线。族中其余的成员对每一行都有大于一的乘子，但其中一个分支对单行的映射不是法向双曲的，趋于它们的问题没有解决。$c\ge c_0\approx0.881466$ 时领先足够的一块永远领先；$c<\tfrac13$ 时两块之差按 $(3c)^n$ 消失。$2^{-3/2}<c<\tfrac12$ 时 $I_8/8$ 在类里也是鞍点，类里几乎所有的态不趋于它只有证明梗概。两块都在同一个根标架上对角的态组成一个对三行都不变的族；常数行在族里有不动点，闭式为 $x_c(c)=\bigl(c+\sqrt{c^2+6c-3}\bigr)/(3c)$（$c\ge2\sqrt3-3$）；数值上族里的锁定带就是 $[x_c,x_{\rm hi}]$，上端由三行轮换的周期轨道取到，带宽约 $\tfrac1{16}(1-c)^3$。$c=\tfrac{11}{20},\ \tfrac35,\ \tfrac7{10},\ \tfrac45,\ \tfrac9{10}$ 时族里有显式的不变区域，对每一条门序列把 $x$ 夹在带旁的窄区间里；$c=\tfrac45$ 时族里一个显式集合的态被吸收进其中一个，它们在类里、在 $\mathcal M$ 之外、带跨叶相干，却对每一条门序列都不趋于这一族闭合帧的任何成员（计算机辅助的证明，勒贝格零测的一族）。数值上，$c=0.5,\ 0.6,\ 0.8,\ 0.9$ 时完整两块系统的一般的态都锁进这个族，重块近乎纯、贴着一条根线，$\lvert x\rvert$ 落在 $[x_c,x_{\rm hi}]$ 里；$c=0.9$ 的暂态约 $1.5$ 到 $2\times10^5$ 拍。

证据。化归、两种写法、两块都不消失、符号的例子与 $x\equiv0$ 的不变集、线性化、两个锥、对每一条门序列的零测结论、显式半径、一般 $R$ 的线性部分、全空间的线性谱、领先保持的约化与粗门槛、$(3c)^n$ 的衰减、$I_8/8$ 处的线性化，双重顶点族的一拍与不动点，以及根标架上对角的两块族的一拍、常数行的不动点与闭式、这个族在类里与跨叶方向的线性化，都是手工推导；随机门的那一条另用 J.5 已列的莱维零一律（文献结果）。领先保持的三个有理例子是计算机辅助的证明，依赖写在那里；根标架上对角的两块族里五个有理的 $c$ 上的不变区域、$c=\tfrac45$ 的吸收以及由此得到的“不趋于闭合帧”也是计算机辅助的证明，由两套独立写成的程序分别算出；带的上端的极小多项式是精确计算（sympy）。$c<\tfrac13$ 时几乎必然趋于 $I_8/8$、$2^{-3/2}<c<\tfrac12$ 时类里几乎所有的态不趋于 $I_8/8$ 只有证明梗概。其余只是数值（`NUM`）：大部分在倒数第二节，另有 $c_1$、$K$ 的取值、双重顶点族的收敛和鞍型的判定，以及根标架上对角的两块族的带的两端、展开系数、横向指数与 $c_v$ 就地标明。全部结论都由 J.5 保留门标签的接法（`MODEL`）出发；两段“读法”标为解释。

**记号。** 沿用 J.5：$c=1-\eta$；$\mathcal W$（结论 7 第 5 条）与 $U_Q=\bigl(\begin{smallmatrix}0&Q^{\top}\\Q&0\end{smallmatrix}\bigr)$（结论 8 第 3 条）；$\mathcal M$、$\hat x$、$x_*=\sqrt{2c-1}/c$ 与以 $O$ 为参数的闭合帧（「从第二拍起门标签不起作用」与结论 2）；方阵的三行与三个顶点标架 $F_1,F_2,F_3$，随动坐标与当拍的行 $a_n$（「随动坐标里的一拍」），在第 $a$ 行标架上的去相干 $E_a=c\,\mathrm{id}+(1-c)\operatorname{diag}_{F_a}$；$\Psi(y)=2y(1+y)/(1+3y^2)$；$\Lambda=\ln2+\tfrac23\ln c$（结论 3）。本页另引入的记号只在本页有效：两块 $\rho_\pm$ 与权重 $w_\pm=\operatorname{Tr}\rho_\pm$；本页的 $x=w_+-w_-$，$Q=I_4$ 时就是 J.5 的 $x=2g$；矩阵 $s=\rho_++\rho_-$、$v=\rho_+-\rho_-$（J.5 的 $s$ 是两叶权重之差，在类里恒为零，本页不再用它）；$\pi_\pm$、$\ell$、$\kappa$；$y=\sqrt{2c-1}$、$\mu=1+y$、$\nu=1-y$；闭合帧 $\varphi_\pm$、切向量 $\delta=(\delta_+,\delta_-)$、$t$、$\mathfrak h_b$、$M_{\rm o}$、$M_{\rm d}$、二次型 $\mathsf Q$ 与半径 $r_0$；$R$、$k$、$\mathcal K$；曲线 $\mathcal C$；$I_8/8$ 处 $s$ 的无迹部分 $s^\circ$；$x_a$、$r_a$、$c_0$、$c_1$；双重顶点族 $\mathcal P_e$ 与 $p_\pm$、$x_o$、$p_o$、参数 $\hat t$；根标架上对角的两块族的根线 $\hat r_k$、配对 $\bar k$、系数 $p_k^\pm$、$s_k$、$v_k$、$\tilde s_k$、$\sigma_0^\pm$、$\sigma_l$，五个变量的子族的 $u_l$、$Z_u$，$\omega_\pm$、$\tau$、$x_c$、$x_{\rm hi}$ 与区域 $\mathcal D_c$、$\mathcal D'$（$\hat r_k$ 与半径 $r_0$、J.5.5 的 $\hat r(n)$ 无关，$\sigma_0^\pm$ 与「显式的半径」证明中的 $\sigma_0$ 无关，$p_k^\pm$ 与双重顶点族的 $p_\pm$ 无关）；数值一节的 $\chi_v$、$c_v$ 与 $c_{\rm eff}$（与 J.5 的 $M$、$\mu_{b,k}$、结论 7 的 $\kappa_n$、结论 8 的 $x$、$y$、$t$、$R$ 与那里证明中的紧集 $\mathcal K$ 无关）。

## 两块系统

**化归（手工推导）。** 设 $Q\in\mathcal W$，$\rho$ 在 $U_Q$ 的共轭下不变，即 $D=QAQ^{\!\top}$ 且 $QB$ 对称。记 $S=BQ$，它也对称（$S=Q^{\!\top}(QB)Q$），$\rho_\pm=A\pm S$。则

$$
\operatorname{diag}(I_4,Q^{\!\top})\,\rho\,\operatorname{diag}(I_4,Q)=\begin{pmatrix}A&S\\S&A\end{pmatrix}=\lvert+\rangle\langle+\rvert\otimes\rho_++\lvert-\rangle\langle-\rvert\otimes\rho_-,\qquad \lvert\pm\rangle=\tfrac1{\sqrt2}(1,\pm1)^{\!\top},
$$

所以 $\rho_\pm$ 半正定，$w_++w_-=1$，$x=2\operatorname{Tr}(BQ)$ 是跨叶相干。类里的态与半正定对 $(\rho_+,\rho_-)$ 一一对应，组成 $19$ 维的一片。门 $G$ 的一拍把类 $Q$ 送进类 $Q'=GQ^{\!\top}G^{\!\top}\in\mathcal W$，在两块上是：以 $W=GQ$ 共轭，再

$$
\sigma_\pm=c\rho_\pm+\tfrac{1-c}2\operatorname{diag}(\rho_++\rho_-),\qquad \rho_\pm'=\frac{\sigma_\pm^2}{\operatorname{Tr}\sigma_+^2+\operatorname{Tr}\sigma_-^2}.
$$

在随动坐标里（$\tilde\rho_{\pm,n}=\Gamma_n^{\!\top}\rho_{\pm,n}\Gamma_n$，$\Gamma_n=W_n\Gamma_{n-1}$）第 $n$ 拍是同一个式子，$\operatorname{diag}$ 取在第 $a_n$ 行的顶点标架上，$a_n$ 与只由门 $G_n\cdots G_1$ 算出的当拍的行逐拍相同。下面都在随动坐标里说，记第 $n$ 拍的态所在的类为 $Q_n$（$Q_n=G_nQ_{n-1}^{\!\top}G_n^{\!\top}$）。

证明。$U_Q\rho U_Q$ 的四块是 $Q^{\!\top}DQ$、$Q^{\!\top}B^{\!\top}Q^{\!\top}$、$QBQ$、$QAQ^{\!\top}$，不变即上面两条。$O=X\otimes G$ 之后，左上块 $GDG^{\!\top}=WAW^{\!\top}$；由 $B^{\!\top}=QS$，右上块乘以 $Q'$ 是 $GQSQ^{\!\top}G^{\!\top}=WSW^{\!\top}$；右下块 $GAG^{\!\top}=Q'(WAW^{\!\top})Q'^{\!\top}$。所以 $O\rho O^{\!\top}$ 在 $U_{Q'}$ 类里，两块是 $W\rho_\pm W^{\!\top}$。$\operatorname{diag}(I_4,Q')$ 是八个坐标上的带符号置换，与 $D_\eta$ 可交换，去相干把对角块 $A$ 换成 $cA+(1-c)\operatorname{diag}A$、把 $S$ 乘以 $c$，即 $\sigma_\pm$；平方逐块保持上式的形式，八维的迹是 $\operatorname{Tr}\sigma_+^2+\operatorname{Tr}\sigma_-^2$。随动坐标：$\Gamma_n^{-1}=\Gamma_{n-1}^{-1}Q_{n-1}^{\!\top}G_n^{-1}$，$Q_{n-1}^{\!\top}\in\mathcal W$ 把每个顶点标架作为一组线送回自身（结论 7 第 5 条），所以归纳地 $\Gamma_n^{-1}$ 与 $(G_n\cdots G_1)^{-1}$ 把轴标架送到同一行；$\operatorname{diag}$ 只依赖这组线。

**两种写法（手工推导）。** 用 $s$（迹为一）与 $v$（迹为 $x$）写，$\sigma_\pm=\tfrac12\bigl(E_a(s)\pm cv\bigr)$，记 $E=E_a(s)$，

$$
s'=\frac{E^2+c^2v^2}{Z},\qquad v'=\frac{c\{E,v\}}{Z},\qquad Z=\operatorname{Tr}\bigl(E^2+c^2v^2\bigr),\qquad x'=\frac{2c\operatorname{Tr}(Ev)}{Z}.
$$

相干 $v$ 只乘以 $c$，不受当拍标架的去相干。$\operatorname{Tr}\sigma_\pm=\tfrac12(1\pm cx)$；记 $\pi_\pm=\operatorname{Tr}\sigma_\pm^2/(\operatorname{Tr}\sigma_\pm)^2\in[\tfrac14,1]$，$\ell=\ln(w_+/w_-)$（$x=\tanh\tfrac\ell2$），则

$$
x'=\frac{(1+cx)^2\pi_+-(1-cx)^2\pi_-}{(1+cx)^2\pi_++(1-cx)^2\pi_-},\qquad \ell'=4\operatorname{artanh}\bigl(c\tanh\tfrac\ell2\bigr)+\kappa,\qquad \kappa=\ln\frac{\pi_+}{\pi_-},\quad \lvert\kappa\rvert\le\ln4 .
$$

$\pi_+=\pi_-$ 时 $x'=2cx/(1+c^2x^2)$，就是结论 2 第 2 条的映射。类里属于 $\mathcal M$ 的态是 $\rho_\pm=\tfrac18(I_4\pm\hat xR)$，$R=OQ$ 是对称的正交矩阵（结论 8 第 3 条：$QO$ 对称），$x=\tfrac14\hat x\operatorname{Tr}R$；一拍把 $\hat x$ 换成 $2c\hat x/(1+c^2\hat x^2)$，随动坐标里 $R$ 不变。

**读法（解释）。** 没有跨叶相干时，结论 7 的 $L'=2L+\kappa$ 的主项没有上界，领先超过四倍的一份必胜。这里的主项 $4\operatorname{artanh}(c\tanh\tfrac\ell2)$ 在 $\ell\to\infty$ 时饱和于 $2\ln\tfrac{1+c}{1-c}$，而修正 $\kappa$ 可以接近 $-\ln4$，所以较轻的一块挤不掉。下一条把这句话写成精确的界。

**两块都不消失（手工推导）。** 对每个类里的态、每一行，一拍之后

$$
\frac{\min(w_+',w_-')}{\max(w_+',w_-')}\ \ge\ \frac{(1-c)^2}{1+2c+13c^2},\qquad\text{等价地}\quad \lvert x'\rvert\le\frac{2c(1+3c)}{1+7c^2}.
$$

所以对每一条门序列、每个 $n\ge1$，$\lvert x_n\rvert\le2c(1+3c)/(1+7c^2)<1$（$1+7c^2-2c(1+3c)=(1-c)^2$）：从第一拍起两块都不为零（一块为零要求 $\lvert x\rvert=1$）。两叶的权重在类里本来就永远相等（结论 8 第 3 条），这里说的是两块。常数是锐利的：$\rho_-=0$、$\rho_+=hh^{\!\top}$、$h$ 是另一个顶点标架里的顶点（与当拍的标架无偏）时取等。

证明。记 $\beta=\tfrac{1-c}2$，$T=\operatorname{diag}_{F_a}s$，$d=\operatorname{Tr}T^2\in[\tfrac14,1]$（$\operatorname{Tr}T=1$）。$\sigma_\pm=c\rho_\pm+\beta T$ 是两个半正定阵之和，所以 $\operatorname{Tr}\sigma_\pm^2\ge\beta^2d$。又 $\operatorname{Tr}\rho_\pm^2\le w_\pm^2\le1$，由 $\rho_\pm\le s$ 得 $\operatorname{Tr}(\rho_\pm T)\le\operatorname{Tr}(sT)=d$，所以 $\operatorname{Tr}\sigma_\pm^2\le c^2+(2c\beta+\beta^2)d$。一拍之后两块的权重之比不低于 $\beta^2d/\bigl(c^2+(2c\beta+\beta^2)d\bigr)$，它对 $d$ 递增，$d=\tfrac14$ 时就是右端；$x$ 的形式由 $\lvert x'\rvert=(1-r)/(1+r)$ 换算。取等的例子里 $s=hh^{\!\top}$，$T=\tfrac14I_4$，三处不等式同时取等。

**符号不守恒；$x\equiv0$ 的不变集（手工推导）。** $x$ 的符号一般不守恒：$c=\tfrac12$、$\rho_+=\tfrac{11}{80}I_4$、$\rho_-=\tfrac9{20}ee^{\!\top}$（$e$ 是当拍那一行的顶点）时 $x=\tfrac1{10}$，一拍之后 $x'=-\tfrac{812}{2819}$。$x$ 恒为零的不变集至少有下面三族（是否还有别的，没有证明）：$\rho_+=\rho_-$，即没有跨叶块（$v=0$ 推出 $v'=0$），这是结论 7 第 5 条的族；$\rho_-=Q_0\rho_+Q_0^{\!\top}$，$Q_0\in\mathcal W$ 且 $Q_0^2$ 的共轭不动 $\rho_+$，例如 $Q_0^2=\pm I_4$（$Q_0=\bigl(\begin{smallmatrix}0&-1\\1&0\end{smallmatrix}\bigr)^{\oplus2}$ 在 $\mathcal W$ 里，$Q_0^2=-I_4$）；以及 $\mathcal M$ 里 $\operatorname{Tr}R=0$ 的态。第二族的理由：$Q_0$ 的共轭与每个 $\operatorname{diag}_{F_a}$ 可交换，又不动 $s$，所以 $\sigma_-=Q_0\sigma_+Q_0^{\!\top}$，$\rho_-'=Q_0\rho_+'Q_0^{\!\top}$，$Q_0^2$ 的共轭仍不动 $\rho_+'$。一拍不会把 $x\ne0$ 的态送进前两族：两族都要求 $\sigma_-$ 与 $\sigma_+$ 正交相似，从而迹相等，即 $cx=0$。

## 闭合帧是鞍点

本节与下一节设 $\tfrac12<c<1$。族与类的交是 $\mathcal K=\bigl\{\bigl(\tfrac18(I_4+x_*R),\tfrac18(I_4-x_*R)\bigr)\bigr\}$，$R$ 取遍对称的正交矩阵；每个成员对每一行都是不动点。$R=\pm I_4$ 是两块都是 $I_4$ 的倍数的一对，记 $\varphi_+=\bigl(\tfrac{1+x_*}8I_4,\tfrac{1-x_*}8I_4\bigr)$，$\varphi_-$ 把两块对调。回到八维，它们是 $A=D=\tfrac18I_4$、$B=\pm\tfrac{x_*}8Q_n^{\!\top}$ 的态，即族中 $\hat x=x_*$、$O=\pm Q_n^{\!\top}$ 的成员。本节只谈这一对。

**线性化（手工推导）。** 记 $y=\sqrt{2c-1}\in(0,1)$，于是 $c=\tfrac{1+y^2}2$，$x_*=\tfrac yc=\tfrac{2y}{1+y^2}$，$\mu=1+y$，$\nu=1-y$；下面的量都是 $y$ 的有理函数。类在 $\varphi_+$ 处的切向量是 $\delta=(\delta_+,\delta_-)$，两个对称阵，$\operatorname{Tr}\delta_++\operatorname{Tr}\delta_-=0$，共 $19$ 维；记 $t=\operatorname{Tr}\delta_+$，$\lvert\delta\rvert^2=\lvert\delta_+\rvert^2+\lvert\delta_-\rvert^2$（弗罗贝尼乌斯范数），$\mathfrak h_b$ 为方阵第 $b$ 行的三个矩阵张成的空间。切空间正交分解为 $\mathfrak h_1\otimes\mathbb R^2\oplus\mathfrak h_2\otimes\mathbb R^2\oplus\mathfrak h_3\otimes\mathbb R^2$ 与迹线 $\{(\tfrac t4I_4,-\tfrac t4I_4)\}$。当拍是第 $a$ 行时，一拍的线性化 $L_a$ 在每个 $\mathfrak h_b$ 分量的 $(\delta_+,\delta_-)$ 上是

$$
M_{\rm o}=\begin{pmatrix}\mu&0\\0&\nu\end{pmatrix}\ (b\ne a),\qquad M_{\rm d}=\frac1{2c}\begin{pmatrix}\mu(1+c)&\mu(1-c)\\ \nu(1-c)&\nu(1+c)\end{pmatrix}\ (b=a),
$$

在迹线上乘以 $\tfrac{1-c}c$。$M_{\rm d}$ 的本征值是 $2$ 与 $\tfrac{1-c}c$，不稳定方向 $\delta_+:\delta_-=(1+x_*):(1-x_*)$，稳定方向 $(-\nu,\mu)$。所以对每一行，谱是 $2$（三重）、$\mu$（六重）、$\tfrac{1-c}c$（四重）、$\nu$（六重），$\det L_a=8\mu^6\nu^6\bigl(\tfrac{1-c}c\bigr)^4$；没有模为一的乘子，$\varphi_\pm$ 对每一行都是双曲不动点，不稳定维数 $9$，稳定维数 $10$。$\varphi_-$ 的情形把两块对调。

证明。$\operatorname{diag}_{F_a}$ 是向 $I_4$ 与 $\mathfrak h_a$ 张成的空间的正交投影（J.5 方阵第 1、2 条）。在 $\varphi_+$ 处 $\operatorname{diag}(\rho_++\rho_-)=\tfrac14I_4$，$\sigma_\pm=\tfrac18(1\pm cx_*)I_4$，即 $\tfrac\mu8I_4$ 与 $\tfrac\nu8I_4$，归一因子是 $\tfrac c4$（用 $c^2x_*^2=2c-1$）。一阶扰动是 $\varepsilon_\pm=c\delta_\pm+\tfrac{1-c}2\operatorname{diag}_{F_a}(\delta_++\delta_-)$；标量阵平方的一阶部分是 $\tfrac\mu4\varepsilon_+$ 与 $\tfrac\nu4\varepsilon_-$，归一只改动 $I_4$ 方向，所以无迹部分是 $\tfrac\mu c\varepsilon_+^\circ$ 与 $\tfrac\nu c\varepsilon_-^\circ$，这给出 $M_{\rm o}$ 与 $M_{\rm d}$。迹：$\operatorname{Tr}\varepsilon_\pm=\pm ct$，$t'=\mu t-(1+x_*)cx_*t=\tfrac{1-c}ct$。$M_{\rm d}$ 的迹是 $\tfrac{1+c}c$，行列式是 $\tfrac{\mu\nu}c=\tfrac{2(1-c)}c$。

**一个对整个区间有效的锥（手工推导）。** 记 $\delta_\pm^\circ$ 为无迹部分，

$$
\mathsf Q(\delta)=y\,\lvert\delta_+^\circ\rvert^2+2\langle\delta_+^\circ,\delta_-^\circ\rangle-y\,\lvert\delta_-^\circ\rvert^2-\tfrac12t^2 .
$$

则对三行的线性化与一切切向量

$$
\mathsf Q(L_a\delta)\ \ge\ \mathsf Q(\delta)+\tfrac{2c-1}2\,\lvert\delta\rvert^2 .
$$

$\mathsf Q$ 的正指标是 $9$、负指标是 $10$，$\lvert\mathsf Q(\delta)\rvert\le\sqrt{1+y^2}\,\lvert\delta\rvert^2$；所以在 $\{\mathsf Q\ge0\}$ 上，$\mathsf Q$ 每拍至少乘以 $1+\tfrac{y^2}{2\sqrt{1+y^2}}$，与行和门序列无关。证明。$\mathsf Q$ 与 $L_a$ 在同一个正交分解下分块：每个 $\mathfrak h_b$ 分量上 $\mathsf Q$ 是 $q=\bigl(\begin{smallmatrix}y&1\\1&-y\end{smallmatrix}\bigr)$，迹线上是 $-\lvert\delta\rvert^2$（那里 $\lvert\delta\rvert^2=\tfrac12t^2$）。所以只需三个显式的有理式为正：$M_{\rm o}^{\!\top}qM_{\rm o}-q-\tfrac{y^2}2I$ 的行列式是 $\tfrac{y^4(5-4y^2)}4$、迹是 $3y^2$；$M_{\rm d}^{\!\top}qM_{\rm d}-q-\tfrac{y^2}2I$ 的行列式是 $\tfrac{y^2(26-19y^2-5y^4)}{4(1+y^2)}$、迹是 $\tfrac{2y^4+y^2+3}{1+y^2}$；迹线上的增量减去 $\tfrac{y^2}2$ 是 $\tfrac{y^2(7-2y^2-y^4)}{2(1+y^2)^2}$。$0<y<1$ 时它们都为正。$q$ 的本征值是 $\pm\sqrt{1+y^2}$，九个分量各给一个正方向、一个负方向，迹线是负方向。

**正象限里的增长（手工推导）。** 改用 $\delta_s=\delta_++\delta_-$、$\delta_v=\delta_+-\delta_-$（$s$ 与 $v$ 的扰动），每个 $\mathfrak h_b$ 分量上

$$
M_{\rm o}=\begin{pmatrix}1&y\\y&1\end{pmatrix},\qquad M_{\rm d}=\begin{pmatrix}1/c&y\\x_*&1\end{pmatrix},
$$

两者的元都为正，$(1,1)M_{\rm o}=\mu(1,1)$，$(1,1)M_{\rm d}-\mu(1,1)=\bigl(\tfrac{(1+y)(1-c)}c,0\bigr)$。以方阵的九个矩阵为基，无迹部分里每个分量上 $\delta_s$、$\delta_v$ 的系数都不为负的锥对三行的线性化都不变，锥里向量的系数之和每拍至少乘以 $\mu=1+\sqrt{2c-1}$。所以对每一条门序列，线性化之积满足 $\lVert L_{a_n}\cdots L_{a_1}\rVert\ge\gamma\mu^n$，$\gamma>0$ 只依赖 $c$。这只是线性化层面的界：这个锥不是 $\{\mathsf Q\ge0\}$ 那样的锥，给不出下面的维数估计，也不是非线性轨道离开快慢的证明。

**对每一条门序列，几乎所有的态不趋于这一对（手工推导）。** 对每一条门序列，在每个 $U_Q$ 类里，勒贝格几乎所有的态都不趋于 $\varphi_\pm$，即

$$
\Bigl\lVert\rho_n-\frac18\begin{pmatrix}I_4&\pm x_*Q_n^{\!\top}\\ \pm x_*Q_n&I_4\end{pmatrix}\Bigr\rVert\not\to0 .
$$

“每一个态”不成立：只用带符号置换的门时（$64$ 个门里 $32$ 个），当拍的行一直是轴的那一行，$\varphi_+$ 是这一行的映射的双曲不动点，局部稳定流形是 $10$ 维的，其中有 $\mathcal M$ 之外的态。

证明。在两块的坐标里，状态空间是 $19$ 维仿射空间里内部非空的紧凸集，$\varphi_+$ 在内部（$x_*<1$）；三个映射 $f_a$ 在一个包含状态空间的开集上实解析，以 $\varphi_+$ 为公共不动点。(i) 取 $r_0>0$，使三个映射的二阶导数在 $B_{r_0}(\varphi_+)$ 上的公共上界 $C$ 满足 $\sqrt{1+y^2}\,(2\lVert L\rVert Cr_0+C^2r_0^2)\le\tfrac{2c-1}4$，$\lVert L\rVert=\max_a\lVert L_a\rVert\le\mu/c$；$r_0$ 只依赖 $c$。球是凸的，$f_a(z)-f_a(z')=\bar L(z-z')$，$\lVert\bar L-L_a\rVert\le Cr_0$，所以球里两点之差 $\delta$ 一拍之后满足 $\mathsf Q(\delta')\ge\mathsf Q(\delta)+\tfrac{2c-1}4\lvert\delta\rvert^2$。(ii) 固定门序列，记 $\mathcal B$ 为轨道永远留在球里的初态。若 $z\ne z'\in\mathcal B$ 而 $\mathsf Q(z-z')\ge0$，则差的 $\mathsf Q$ 一拍之后为正，此后每拍至少乘以 $1+\tfrac{2c-1}{4\sqrt{1+y^2}}$，与差有界矛盾。所以 $\mathcal B$ 里两点之差都在 $\{\mathsf Q<0\}$ 里，向 $\mathsf Q$ 的负子空间（$10$ 维）的投影在 $\mathcal B$ 上是单射，$\mathcal B$ 是那里一个利普希茨函数的图，豪斯多夫维数不超过 $10$，在 $19$ 维里勒贝格零测。$r_0$ 对一切门序列一致，所以对每个移位的序列也如此。(iii) 趋于 $\varphi_+$ 的态从某拍 $N$ 起永远留在球里，所以落在状态空间的边界（零测）或某个 $F_N^{-1}(\mathcal B_N)$ 里，$F_N$ 是前 $N$ 拍的映射之积，$\mathcal B_N$ 对应移位的序列。$F_N$ 的雅可比行列式在状态空间的内部实解析，在 $\varphi_+$ 处是 $\bigl(8\mu^6\nu^6(\tfrac{1-c}c)^4\bigr)^N\ne0$，所以它的零点集零测，其余处 $F_N$ 是局部微分同胚，可数个局部逆把零测集送到零测集；可数并仍零测。回到八维时随动的共轭不改变标量块。最后，常数行时 $\varphi_+$ 的稳定乘子是 $\nu$（六个）与 $\tfrac{1-c}c$（四个），而 $\mathcal M$ 与类的交在 $\varphi_+$ 旁只是一条曲线。

**随机门：$\mathcal M$ 之外的每一个态（手工推导）。** 设门独立均匀。对每个类里的态 $z$：若 $z\notin\mathcal M$，则几乎必然地，轨道不会从某拍起永远留在 $\varphi_\pm$ 的一个只依赖 $c$ 的邻域里，所以 $\Pr(z_n\to\varphi_+)=\Pr(z_n\to\varphi_-)=0$；若 $z\in\mathcal M$、$R=\pm I_4$、$\hat x\ne0$（两块都是 $I_4$ 的倍数而 $x\ne0$），它对每一条门序列都趋于 $\varphi_\pm$ 之一（结论 2 第 2 条）；$\mathcal M$ 里其余的类里的态保持 $R$ 的谱，不趋于 $\varphi_\pm$。所以类里以正概率趋于这一对的态恰是 $\mathcal M$ 里两块都是 $I_4$ 的倍数、$x\ne0$ 的那条曲线上的态，而且是确定地趋于。

证明。以 $\varphi_+$ 为例。写 $z=\varphi_++(\text{迹部分},\delta^\circ)$，$\delta^\circ=(\delta_+^\circ,\delta_-^\circ)$ 是 $18$ 维的横向部分。$\delta^\circ=0$ 恰是两块都是 $I_4$ 的倍数的态，即上面那条曲线 $\mathcal C\subset\mathcal M$，它对三行都不变，所以一拍是 $\delta^{\circ\prime}=A_a\delta^\circ$，$A_a$ 是 $L_a$ 的横向部分加一个随离开 $\varphi_+$ 的距离趋于零的修正（$\mathcal C$ 上各点的横向导数仍按分量分块，连续依赖于 $\hat x$）。记 $\mathsf Q^\perp$ 为 $\mathsf Q$ 去掉迹项，$L_a^\perp$ 为 $L_a$ 的横向部分。(a) 进锥。行 $a$ 的稳定子空间在第 $a$ 个分量上是 $(-\nu,\mu)$ 线，在其余分量上是 $\delta_+=0$；同一分量上三行给出两条不同的线，所以三行的稳定子空间的交为零，而 $\mathsf Q^\perp$ 在每一行的不稳定子空间上正定。由紧性，有 $K$ 与 $d_0>0$，使每个 $\delta^\circ$ 有一行 $a$ 满足 $\mathsf Q^\perp\bigl((L_a^\perp)^K\delta^\circ\bigr)\ge d_0\lvert\delta^\circ\rvert^2$。这等价于 $(M_{\rm d}^K)^{\!\top}qM_{\rm d}^K+2(M_{\rm o}^K)^{\!\top}qM_{\rm o}^K$ 正定：对三行求和得充分性，三个分量取同一个格拉姆矩阵得必要性。$K$ 随 $c\to\tfrac12$ 发散：$c=0.501,\ 0.51,\ 0.55,\ 0.7,\ 0.9,\ 0.99$ 时最小的 $K$ 是 $48,\ 12,\ 5,\ 2,\ 2,\ 2$（高精度数值）。(b) 概率。当拍的行留在原行的概率是 $\tfrac12$、到另两行各 $\tfrac14$，所以接下来 $K$ 拍都是指定的一行的条件概率至少是 $\varepsilon=\tfrac14\cdot2^{-(K-1)}$。取邻域 $U$ 足够小，使 $U$ 上 $K$ 拍之积与 $(L_a^\perp)^K$ 足够接近，且锥里每拍 $\mathsf Q^\perp$ 的增量至少是 $\tfrac{2c-1}4\lvert\delta^\circ\rvert^2$：从 $U$ 里 $\delta^\circ\ne0$ 的点出发，要么在这 $K$ 拍里离开 $U$，要么进入 $\{\mathsf Q^\perp>0\}$，此后无论门序列如何都在有限拍内离开。所以从这样的点、当前行 $a$ 出发永远留在 $U$ 里的概率 $\psi\le1-\varepsilon$。(c) 莱维零一律。记 $E_N$ 为从第 $N$ 拍起一直在 $U$ 里的事件，$\Pr(E_N\mid\mathcal F_n)\to\mathbf 1_{E_N}$ 几乎必然，而在 $E_N$ 上它（由马尔可夫性）等于 $\psi(z_n,a_n)\le1-\varepsilon$，所以 $\Pr(E_N)=0$。这要求一切 $n$ 都有 $\delta_n^\circ\ne0$：$z\notin\mathcal M$ 时，由「从第二拍起门标签不起作用」第 2 条，$z_n$ 永远不在 $\mathcal M$ 里，而 $\delta^\circ=0$ 的态都在 $\mathcal C\subset\mathcal M$ 里。

**显式的半径（手工推导）。** 设 $z$ 在类里，$0<\lvert z-\varphi_+\rvert\le r_0(c)$ 且 $\mathsf Q(z-\varphi_+)\ge0$。则对每一条门序列，轨道不晚于第 $\lfloor N_z\rfloor+2$ 拍离开 $B_{r_0}(\varphi_+)$，

$$
N_z=\frac{\ln\bigl(4\sqrt{1+y^2}\,r_0^2/(y^2\lvert z-\varphi_+\rvert^2)\bigr)}{\ln\bigl(1+y^2/(4\sqrt{1+y^2})\bigr)} .
$$

$r_0(c)$ 由显式的不等式 $\sqrt{1+y^2}\,\bigl(2\tfrac\mu c\varrho(r_0)+\varrho(r_0)^2\bigr)\le\tfrac{y^2}4$ 确定，

$$
\varrho(r)=\frac{\tfrac{3c^2}{32}r^2+\tfrac{c\sqrt c}8r\,(n+r^2)+\tfrac c8n\,(n+r^2)}{\tfrac{c^2}{16}\,r\,(\tfrac c4-n)},\qquad n=\tfrac{yc}{\sqrt2}\,r ,
$$

它是一拍的二阶余项 $f_a(z)-\varphi_+-L_a(z-\varphi_+)$ 与 $\lvert z-\varphi_+\rvert$ 之比在半径 $r$ 的球里的上界。二分求得 $c=0.51,\ 0.55,\ 0.7,\ 0.9$ 时 $r_0\approx8.5\times10^{-5},\ 3.6\times10^{-4},\ 1.2\times10^{-3},\ 2.3\times10^{-3}$；$c\to\tfrac12$ 时这个半径趋于零，与 $c=\tfrac12$ 时 $M_{\rm o}=I$ 相应。证明。展开 $f_a=(\sigma_0+\varepsilon)^2/(N_0+n_1+n_2)$（$\sigma_0$ 是 $\varphi_+$ 处的 $\sigma_\pm$，$N_0=\tfrac c4$，$n_1=\tfrac{yc}2t$，$n_2=\lvert\varepsilon\rvert^2$），用 $\lvert\varepsilon\rvert\le\lvert\delta\rvert$（$\operatorname{diag}$ 是正交投影）、$\lvert t\rvert\le\sqrt2\lvert\delta\rvert$ 与 $\mu^2+\nu^2=4c$ 逐项估计，得余项不超过 $\varrho(r)\lvert\delta\rvert$。于是锥里 $\mathsf Q$ 的增量至少是 $\tfrac{y^2}4\lvert\delta\rvert^2$，此后每拍乘以 $1+\tfrac{y^2}{4\sqrt{1+y^2}}$，而球里 $\mathsf Q\le\sqrt{1+y^2}\,r_0^2$。若 $z_0,\dots,z_N$ 都在球里，则 $N\le1+N_z$，所以第一次离开不晚于第 $\lfloor N_z\rfloor+2$ 拍。离开之后可能再回来，这一条不排除；排除它的是上面两条。随机抽样核对：每个 $c$ 数千个方向上，余项与 $\varrho(r)\lvert\delta\rvert$ 之比不超过 $0.23$。

## 族中其余的成员与全空间

**“趋于族”在类里的意思（手工推导）。** 第 $n$ 拍的态在 $U_{Q_n}$ 类里，向类的最近点投影 $\tfrac12(\cdot+U_{Q_n}\cdot U_{Q_n})$ 不增加距离；族中成员到类的距离是 $O$ 的连续函数，为零当且仅当 $Q_nO$ 对称；$\mathcal W$ 有限、$O(4)$ 紧。所以态趋于整个族，当且仅当在两块的坐标里趋于 $\mathcal K$。记 $R=P_+-P_-$（$P_\pm$ 是 $R$ 的两个本征投影），$k=\operatorname{rank}P_+$；$\mathcal K$ 按 $k$ 分成五个彼此有正距离的分支：$k=4$ 是 $\varphi_+$，$k=0$ 是 $\varphi_-$，$k=1,2,3$ 分别是 $3$、$4$、$3$ 维的格拉斯曼流形。

**一般的 $R$（手工推导）。** 对每个对称的正交矩阵 $R$、每一行 $a$，在 $\tfrac18(I_4\pm x_*R)$ 处：

1. $L_a$ 有乘子 $\mu=1+\sqrt{2c-1}>1$，几何重数不小于 $\dim\operatorname{Sym}(P_+)+\dim\operatorname{Sym}(P_-)-4$，$k=0,1,2,3,4$ 时分别不小于 $6,3,2,3,6$；本征向量是满足 $\delta_+\in\operatorname{Sym}(P_+)$、$\delta_-\in\operatorname{Sym}(P_-)$、$\operatorname{Tr}\delta_++\operatorname{Tr}\delta_-=0$、$\operatorname{diag}_{F_a}(\delta_++\delta_-)=0$ 的切向量。所以族的每个成员对每一行都有模大于一的乘子。
2. 沿族的切向是 $\delta_+=-\delta_-=N$，$N$ 是混合块（$N=P_+NP_-+P_-NP_+$），共 $k(4-k)$ 维，对三行乘子都是 $1$。
3. 不沿族的中性方向：$\delta_+=\delta_-=\tfrac12N$，$N$ 是混合块且 $\operatorname{diag}_{F_a}N=0$，对第 $a$ 行乘子恰为 $1$，维数不小于 $k(4-k)-3$。所以 $k=2$ 时每个成员对每一行都有不沿族的乘子 $1$，这一分支对单行的映射不是法向双曲的；$k=1,3$ 时，若孤立的那个本征向量 $e$ 与第 $a$ 行标架的某个向量 $f_0$ 正交，$N=ef_0^{\!\top}+f_0e^{\!\top}$ 也给出不沿族的乘子 $1$。

证明。$\tfrac18(I_4\pm x_*R)$ 是每一行的不动点：两块之和是 $\tfrac14I_4$，$\sigma_\pm=\tfrac18(I_4\pm cx_*R)$，由 $c^2x_*^2=2c-1$ 与 $R^2=I_4$ 得 $\sigma_\pm^2\propto I_4\pm x_*R$。一阶，$\delta_\pm'=\tfrac1c\varepsilon_\pm\pm\tfrac{x_*}2\{R,\varepsilon_\pm\}-\tfrac{x_*}8(I_4\pm x_*R)\operatorname{Tr}R(\varepsilon_+-\varepsilon_-)$，$\varepsilon_\pm=c\delta_\pm+\tfrac{1-c}2\operatorname{diag}_{F_a}(\delta_++\delta_-)$。第 1 条的向量满足 $\{R,\delta_\pm\}=\pm2\delta_\pm$、$\operatorname{Tr}R(\delta_+-\delta_-)=0$、$\varepsilon_\pm=c\delta_\pm$，所以 $\delta_\pm'=(1+cx_*)\delta_\pm=\mu\delta_\pm$；约束是迹的一个与 $\operatorname{diag}_{F_a}$ 的三个。第 2、3 条的向量满足 $\{R,N\}=0$、$\operatorname{Tr}RN=0$，代入即得 $\delta'=\delta$；第 2 条正是 $R\mapsto R+[\Omega,R]$（$\Omega$ 反对称）给出的 $\delta_\pm=\pm\tfrac{x_*}8[\Omega,R]$。第 3 条在 $k=1$ 时，$\operatorname{diag}_{F_a}N$ 在标架向量 $f$ 上的值是 $2(f\cdot e)(f\cdot f_0)$，对每个 $f$ 都为零。

**全空间的线性谱（手工推导）。** 在 $\rho_*=\tfrac18(I_8+x_*X\otimes I_4)$（$Q=I_4$ 时的 $\varphi_+$）处，八维的随动一拍与 $X\otimes I_4$ 的共轭可交换，所以 $35$ 维的切空间分成类（$19$ 维，上面的谱）与补（$16$ 维）。补里的切向量是 $\bigl(\begin{smallmatrix}Y_{\rm s}&Y_{\rm a}\\-Y_{\rm a}&-Y_{\rm s}\end{smallmatrix}\bigr)$（$Y_{\rm s}$ 对称、$Y_{\rm a}$ 反对称），在叶空间的 $\lvert\pm\rangle$ 基下是跨两块的 $Y=Y_{\rm s}-Y_{\rm a}$（任意 $4\times4$ 实矩阵），一拍是

$$
Y\mapsto Y+\tfrac{1-c}c\operatorname{diag}_{F_a}Y_{\rm s}.
$$

所以对第 $a$ 行，补里有乘子 $\tfrac1c$ 四个（$\operatorname{Tr}Y$ 即两叶权重之差，加上 $Y_{\rm s}$ 在 $\mathfrak h_a$ 上的三个），乘子 $1$ 十二个：$Y$ 反对称的六个沿族（改变 $O$），$Y$ 对称而落在另两行的 $\mathfrak h_b$ 上的六个不沿族。补里的余圈逐分量是对角的：$\mathfrak h_b$ 分量每逢当拍的是第 $b$ 行就乘以 $\tfrac1c$。$\operatorname{Tr}Y$ 方向的 $\tfrac1c$ 是结论 2 第 3 条里权重方向的乘子 $-\tfrac1c$ 在随动坐标里的样子（换叶的符号被随动吸收），类里迹线的 $\tfrac{1-c}c$ 是那里 $x$ 方向的乘子。证明。$\rho_*$ 对一切 $X\otimes G$ 不变，所以随动坐标里一拍是在叶与第 $a$ 行标架的乘积标架上去相干、再施 $\Theta$，它与 $X\otimes I_4$ 的共轭可交换。去相干把 $Y$ 换成 $cY+(1-c)\operatorname{diag}_{F_a}Y_{\rm s}$；平方的跨块一阶部分是 $\tfrac{\mu+\nu}8=\tfrac14$ 倍，归一的迹一阶不变，除以 $\tfrac c4$ 即得。

## 领先的保持

**约化（手工推导）。** 设 $x_a\in(0,1)$。若对每个类里的态、每一行，$x\in[x_a,1]$ 推出 $x'\ge x_a$，则 $[x_a,1]$ 与 $[-1,-x_a]$ 对每一条门序列不变：$\lvert x_0\rvert\ge x_a$ 时 $\operatorname{sgn}x_n=\operatorname{sgn}x_0$、$\lvert x_n\rvert\ge x_a$，领先的一块永远领先。记 $r_a=\tfrac{1-x_a}{1+x_a}$，条件是 $x\in[x_a,1]$ 时 $\operatorname{Tr}\sigma_-^2\le r_a\operatorname{Tr}\sigma_+^2$。设 $r_a\ge\bigl(\tfrac{1-c}{1+c}\bigr)^2$，即 $x_a\le\tfrac{2c}{1+c^2}$。则这个不等式只需在单参数族

$$
\rho_+=w_+\operatorname{diag}\bigl(q,\tfrac{1-q}3,\tfrac{1-q}3,\tfrac{1-q}3\bigr),\qquad \rho_-=w_-\,e_1e_1^{\!\top}\qquad(0\le q\le1)
$$

上核对（在当拍的标架里写，$e_1$ 是那个标架的一个顶点）。证明。记 $d^\pm$ 为 $\rho_\pm$ 在当拍标架里的对角，$\beta=\tfrac{1-c}2$。$\operatorname{Tr}\sigma_+^2\ge\sum_i(\sigma_+)_{ii}^2=\lvert(c+\beta)d^++\beta d^-\rvert^2$，$\rho_+$ 在这个标架上对角时取等；$\operatorname{Tr}\sigma_-^2=c^2\operatorname{Tr}\rho_-^2+2c\beta\langle d^-,d^++d^-\rangle+\beta^2\lvert d^++d^-\rvert^2$，只有 $\operatorname{Tr}\rho_-^2\le w_-^2$ 是放缩，$\rho_-$ 秩一时取等。类里 $(\rho_+,\rho_-)$ 是互相独立的半正定对，两处可以同时取等，所以只需对 $d^\pm$ 求 $\Phi_r=\operatorname{Tr}\sigma_-^2-r\operatorname{Tr}\sigma_+^2$ 的上界的最大值。它对 $d^-$ 的二次项系数是 $\beta(2c+\beta-r\beta)\ge0$（$r\le1$），凸，最大值在单纯形的顶点 $d^-=w_-e_1$；对 $d^+$ 的二次项系数是 $\beta^2-r(c+\beta)^2\le0$（这里用到 $r\ge(\tfrac{1-c}{1+c})^2$），凹，又对另三个坐标对称，所以最大值可取在 $(q,\tfrac{1-q}3,\tfrac{1-q}3,\tfrac{1-q}3)w_+$ 上。于是条件化为：对 $x\in[x_a,1]$，关于 $q$ 的凹二次式 $\mathcal A q^2+\mathcal B q+\mathcal C$ 在 $[0,1]$ 上不为正。

**粗门槛（手工推导）。** 只用 $\pi_\pm\in[\tfrac14,1]$，得 $x'\ge h_0(x)=\dfrac{(1+cx)^2-4(1-cx)^2}{(1+cx)^2+4(1-cx)^2}$，$h_0$ 对 $x$ 递增；所以由此得到不变区间，当且仅当 $(1+cx)^2(1-x)\ge4(1+x)(1-cx)^2$ 在 $(0,1)$ 里有解，即 $c\ge c_0\approx0.881466$。$c\ge c_0$ 时，取 $x_a$ 为一个解，领先不低于 $x_a$ 的一块对每一条门序列永远领先。

**三个有理例子（计算机辅助的证明）。** $(c,x_a)=(\tfrac34,\tfrac{77}{100}),\ (\tfrac45,\tfrac7{10}),\ (\tfrac9{10},\tfrac{13}{20})$ 时区间 $[x_a,1]$ 不变：$\lvert x_0\rvert\ge x_a$ 的类里的态对每一条门序列都有 $\operatorname{sgn}x_n=\operatorname{sgn}x_0$、$\lvert x_n\rvert\ge x_a$。依赖：上面的约化（手工推导，三组都满足 $x_a\le\tfrac{2c}{1+c^2}$）；对每一组，以精确有理数核对 $x\in[x_a,1]$ 上 $\mathcal A<0$、$\mathcal B^2-4\mathcal A\mathcal C\le0$ 与 $q=0,1$ 两端非正，所涉多项式在区间里的实根由施图姆根计数排除；两套独立的实现都通过。$(\tfrac34,\tfrac{19}{25})$ 也通过，所以 $0.77$ 不是最优的；$(\tfrac34,\tfrac34)$ 不通过。

**最小的保留率（`NUM`）。** 浮点计算表明，使这样的不变区间存在的最小的 $c$ 是 $c_1\approx0.7292872555$（在 $x\approx0.8372$ 处相切）；$c<c_1$ 时每个 $[x_a,1]$ 都有一拍之内跌出的态，例子就在上面的单参数族里。“当且仅当”的两个方向都只在网格上核对，没有区间算术。$c_1$ 与结论 8 第 3 条两个充分条件约略相等处的 $c$ 在第五位小数上就不同，回答的也是不同的问题：$c_1$ 问换叶对称类里两块的领先能否保持，那里比较的是两叶分胜负的两个充分条件。

## 小保留率

**相干按 $(3c)^n$ 消失（手工推导）。** 对每个类里的态、每一行，$\lVert v'\rVert_{\rm F}\le3c\lVert v\rVert_{\rm F}$，所以对每一条门序列 $\lVert v_n\rVert_{\rm F}\le(3c)^n\lVert v_0\rVert_{\rm F}$。$c<\tfrac13$ 时两块按几何级数趋于相等，跨叶相干 $x_n\to0$（$\lvert x\rvert\le2\lVert v\rVert_{\rm F}$）。$3c$ 对一拍不能改小。证明。$\lVert\{E,v\}\rVert_{\rm F}\le2\lambda\lVert v\rVert_{\rm F}$，$\lambda=\lambda_{\max}(E)$；$E$ 半正定、迹为一，所以 $Z\ge\operatorname{Tr}E^2\ge\lambda^2+\tfrac13(1-\lambda)^2$；而 $2\lambda/\bigl(\lambda^2+\tfrac13(1-\lambda)^2\bigr)=6\lambda/(4\lambda^2-2\lambda+1)$ 在 $\lambda=\tfrac12$ 取最大值 $3$。取 $s=\operatorname{diag}(\tfrac12,\tfrac16,\tfrac16,\tfrac16)$（在当拍的标架里）、$v=\epsilon e_1e_1^{\!\top}$，$\epsilon\to0$ 时比值趋于 $3c$。

**$I_8/8$ 在类里是鞍点（手工推导）。** 在 $I_8/8$（$s=\tfrac14I_4$，$v=0$）处，记 $s=\tfrac14I_4+s^\circ$（$s^\circ$ 无迹，$9$ 维）与 $v$（$10$ 维）。一拍是 $s^{\circ\prime}=2E_a(s^\circ)+O(\lvert s^\circ\rvert^2+\lvert v\rvert^2)$，$v'=2cv+O\bigl(\lvert v\rvert(\lvert s^\circ\rvert+\lvert v\rvert^2)\bigr)$：$s^\circ$ 的线性部分就是单叶在平谱处的一拍，九个李雅普诺夫指数都是 $\Lambda$（结论 3），$v$ 的十个指数都是 $\ln2c$，$s^\circ$ 与 $v$ 之间的耦合是 $\lvert v\rvert$ 的一阶小量（$s^{\circ\prime}$ 里 $v$ 只以 $4c^2(v^2-\tfrac14\operatorname{Tr}v^2\,I_4)$ 出现）。所以 $2^{-3/2}<c<\tfrac12$ 时 $I_8/8$ 在类里是鞍点：九个正指数、十个负指数。

**两个证明梗概。** $c<\tfrac13$ 时，类里的每个态预期几乎必然趋于 $I_8/8$：照结论 8 第 4 条证明的三步（局部、整体、莱维零一律），整体一步用 $v$ 的确定性衰减与单叶的态组成的紧集，局部一步把那里的二阶小量换成 $\lvert v_n\rvert^2$。缺口在局部一步：只用 $(3c)^n$，所需的可和性只在 $c<(2/9)^{3/4}\approx0.3237$ 时成立；要到整个 $c<\tfrac13$，须在好的集合里把 $s^\circ$ 与 $v$ 联立归纳，利用平谱旁 $v$ 的乘子接近 $2c$。$2^{-3/2}<c<\tfrac12$ 时，类里勒贝格几乎所有的态预期几乎必然不趋于 $I_8/8$：照结论 8 第 6 条证明的两步，把小量换成 $\lvert v\rvert^2$。锥 $\{\lvert s^\circ\rvert\ge C_0\lvert v\rvert^2\}$ 在 $I_8/8$ 旁向前不变（靠 $2c>4c^2$）；锥外收敛的态落在以 $v$ 为自变量的利普希茨图上，关键是耦合为 $\lvert v\rvert$ 的一阶小量；一拍在类上是单射。鞅漂移的重写、$o(n)$ 一致性的常数与原像零测这三处没有写出，而且结论只关于类，类在八维的 $35$ 维态空间里是零测集，不回答 J.5 在全空间里的问题。两条都列在「尚未证明的部分」。

## 双重顶点族

**一拍（手工推导）。** 设 $e$ 是一个顶点，$\rho_\pm=w_\pm\bigl[(1-p_\pm)\tfrac14I_4+p_\pm ee^{\!\top}\bigr]$：两块都是叶内平谱与同一个顶点的纯态的混合，参数 $(x,p_+,p_-)$，$w_\pm=\tfrac12(1\pm x)$。这一族记为 $\mathcal P_e$，随动坐标里 $e$ 不动，三行下都不变。$e$ 所在的行当拍时

$$
\tilde p_+=\frac{(1+c)(1+x)p_++(1-c)(1-x)p_-}{2(1+cx)},\qquad \tilde p_-=\frac{(1-c)(1+x)p_++(1+c)(1-x)p_-}{2(1-cx)},
$$

别的行当拍时 $\tilde p_\pm=\dfrac{c(1\pm x)}{1\pm cx}\,p_\pm$；然后

$$
p_\pm'=\Psi(\tilde p_\pm),\qquad x'=\frac{(1+cx)^2(1+3\tilde p_+^2)-(1-cx)^2(1+3\tilde p_-^2)}{(1+cx)^2(1+3\tilde p_+^2)+(1-cx)^2(1+3\tilde p_-^2)}.
$$

$x=0$、$p_+=p_-$ 时就是 J.5 的顶点族。证明。$\operatorname{Tr}\sigma_\pm=\tfrac12(1\pm cx)$；$e$ 所在的行当拍时 $\operatorname{diag}ee^{\!\top}=ee^{\!\top}$，别的行当拍时 $\operatorname{diag}ee^{\!\top}=\tfrac14I_4$（三个顶点标架两两无偏），所以 $\sigma_\pm$ 仍是 $I_4$ 与 $ee^{\!\top}$ 的组合，$\tilde p_\pm$ 是 $\sigma_\pm/\operatorname{Tr}\sigma_\pm$ 的极化。平方之后极化是 $\Psi(\tilde p)$，迹是 $\tfrac14(\operatorname{Tr}\sigma)^2(1+3\tilde p^2)$。

**常数行的不动点（手工推导；收敛只有数值）。**

- $e$ 所在的行永远当拍：$(\pm x_*,1,1)$ 是不动点（$c>\tfrac12$），两块是同一个顶点上的纯态，即 J.3 两个槽的闭合帧；数值上 $c=0.55,\ 0.6,\ 0.8$ 时族里 $p_\pm$ 不全为零的态趋于它，$c=0.45$ 时 $x\to0$，$c=\tfrac12$ 时 $x$ 慢慢衰减。
- 别的行永远当拍：$c\ge\tfrac{4\sqrt7-7}9$ 时，$(x_o,p_o,0)$ 与 $(-x_o,0,p_o)$ 是不动点，重块极化 $p_o$、轻块平谱、领先 $x_o$。数值上，$c>\tfrac12$ 时 $x>0$、$p_+>0$ 的态趋于前者，$x<0$、$p_->0$ 的态趋于后者（$p_+=0$ 时极化一直为零，态趋于 $\varphi_+$）；$c<\tfrac12$ 时有的态改而趋于 $x=0$，例如 $c=0.45$ 时从 $(0.05,0.01,0)$ 出发。以不动点处重块的 $\tilde p_+=\hat t\in(0,1)$ 为参数，不动点条件化为 $c(\hat t^2-\hat t-2)+2\hat t^2-\hat t+1=0$，即

  $$
  c=\frac{2\hat t^2-\hat t+1}{(2-\hat t)(1+\hat t)},\qquad x_o=\frac{\hat t}{c\,(2-\hat t)},\qquad p_o=\Psi(\hat t)=\frac{2\hat t(1+\hat t)}{1+3\hat t^2};
  $$

  例如 $\hat t=\tfrac35$ 给出 $c=\tfrac12$、$(x_o,p_o)=(\tfrac67,\tfrac{12}{13})$，$\hat t=\tfrac23$ 给出 $c=\tfrac{11}{20}$、$(\tfrac{10}{11},\tfrac{20}{21})$。$c(\hat t)$ 在 $\hat t=2\sqrt7-5$ 取最小值 $\tfrac{4\sqrt7-7}9\approx0.39811$，那里 $x_o=\tfrac37$；所以这一支只在 $c\ge\tfrac{4\sqrt7-7}9$ 时存在。$c\ge\tfrac12$ 时 $(0,1)$ 里只有一个 $\hat t$；$\tfrac{4\sqrt7-7}9<c<\tfrac12$ 时有两个；数值上较小的那个给出一个鞍型的不动点（在 $c=0.40$ 到 $0.495$ 之间抽查）。例如 $c=0.45$ 时两个不动点是 $(0.7649,\ 0.8668,\ 0)$ 与 $(0.0922,\ 0.1689,\ 0)$，族内雅可比的本征值约为 $0.601,\ 0.323,\ 0.323$ 与 $1.087,\ 0.852,\ 0.852$（数值）。

## 根标架上对角的两块族与锁定带

「数值」里完整的两块系统锁定之后，两块都在同一个根标架上近似对角。本节说明这样的态组成一个对三行都不变的族；常数行在族里的不动点有闭式；数值上锁定带就是这个族里 $x$ 的带，下端是这个不动点，上端由三行轮换的周期轨道取到；五个有理的 $c$ 上带旁有严格的界，由此在这个族里回答本页开头的第一个问题。根标架、根线与标号沿用 J.5「根标架旁的同步」与 [J.5.4](appendix-j-s05-s04-klein64-root-limit-set.md#sec-klein64-root-limit-set)、[J.5.5](appendix-j-s05-s05-klein64-root-basin.md#sec-klein64-root-basin)。

**族（手工推导）。** 根标架共有三个。第 $a$ 行的顶点标架 $F_a$ 把一个根标架的四条根线配成两对：每条根线都是 $F_a$ 的两个基向量的和或差除以 $\sqrt2$，同一对基向量的和与差配成一对。三行给出四条根线的三种不同的配对，三个根标架都如此；所以以任一条根线作标号 $0$，另三条可以标成 $1,2,3$，使第 $a$ 行把 $0$ 与 $a$ 配对、另两条互相配对，与「根标架旁的同步」的标号一致。记根线为单位向量 $\hat r_0,\dots,\hat r_3$，$\bar k$ 为 $k$ 在当拍那一行的配对。若 $\hat r_k=(f_i\pm f_j)/\sqrt2$，$f_i,f_j\in F_a$，则 $\hat r_k\hat r_k^{\!\top}$ 在 $F_a$ 上的对角是 $\tfrac12(f_if_i^{\!\top}+f_jf_j^{\!\top})$，也就是

$$
\operatorname{diag}_{F_a}\bigl(\hat r_k\hat r_k^{\!\top}\bigr)=\tfrac12\bigl(\hat r_k\hat r_k^{\!\top}+\hat r_{\bar k}\hat r_{\bar k}^{\!\top}\bigr).
$$

于是在随动坐标里，两块都在同一个根标架上对角的态 $\rho_\pm=\sum_kp_k^\pm\hat r_k\hat r_k^{\!\top}$（$p_k^\pm\ge0$，$\sum_k(p_k^++p_k^-)=1$）一拍之后仍在这个根标架上对角，三行下都如此。记 $s_k=p_k^++p_k^-$、$v_k=p_k^+-p_k^-$ 为 $s$、$v$ 的系数（$\sum_kv_k=x$），$\tilde s_k=\tfrac12\bigl[(1+c)s_k+(1-c)s_{\bar k}\bigr]$ 为 $E=E_a(s)$ 的系数，「两种写法」的一拍成为八个数上的一拍

$$
s_k'=\frac{\tilde s_k^2+c^2v_k^2}{Z},\qquad v_k'=\frac{c\,\bigl[(1+c)s_k+(1-c)s_{\bar k}\bigr]}{Z}\,v_k,\qquad Z=\sum_l\bigl(\tilde s_l^2+c^2v_l^2\bigr),
$$

即 $p_k^{\pm\prime}=(\tilde s_k\pm cv_k)^2/(2Z)$；三行只差在配对。第二式是两块之差的精确式：每条根线上两块之差只乘以一个正数，所以它的符号不变，为零的保持为零。$v\equiv0$ 的子族是单叶的根标架族（J.5.4、J.5.5）。两块只在一条根线上不同的态也组成对三行都不变的子族：取那条根线作标号 $0$，$v_1=v_2=v_3=0$，变量是 $p_0^\pm$ 与两块在另三条根线上共同的系数 $u_1,u_2,u_3$，$p_0^++p_0^-+2(u_1+u_2+u_3)=1$，$x=p_0^+-p_0^-$。当拍是第 $a$ 行、另两个标号是 $b,\bar b$ 时，记 $\sigma_\pm$ 在根线上的系数为 $\sigma_0^\pm$ 与 $\sigma_l$（$l=1,2,3$，两块相同），一拍是

$$
\begin{aligned}
\sigma_0^\pm&=cp_0^\pm+\tfrac{1-c}4\bigl(p_0^++p_0^-+2u_a\bigr),\qquad \sigma_a=cu_a+\tfrac{1-c}4\bigl(p_0^++p_0^-+2u_a\bigr),\qquad \sigma_l=cu_l+\tfrac{1-c}2\bigl(u_b+u_{\bar b}\bigr)\ \ (l=b,\bar b),\\
p_0^{\pm\prime}&=\frac{(\sigma_0^\pm)^2}{Z_u},\qquad u_l'=\frac{\sigma_l^2}{Z_u},\qquad Z_u=(\sigma_0^+)^2+(\sigma_0^-)^2+2\bigl(\sigma_1^2+\sigma_2^2+\sigma_3^2\bigr).
\end{aligned}
$$

证明。$\operatorname{diag}_{F_a}$ 是线性的，由上式 $\operatorname{diag}_{F_a}s=\sum_k\tfrac12(s_k+s_{\bar k})\hat r_k\hat r_k^{\!\top}$，所以 $\sigma_\pm$ 在同一个根标架上对角，$\hat r_k$ 上的系数是 $cp_k^\pm+\tfrac{1-c}4(s_k+s_{\bar k})=\tfrac12(\tilde s_k\pm cv_k)$；平方是逐个系数平方，归一的分母是 $\operatorname{Tr}\sigma_+^2+\operatorname{Tr}\sigma_-^2=\tfrac Z2$。$v_l=0$ 推出 $v_l'=0$，所以五个变量的子族不变，它的一拍是上式在 $v_1=v_2=v_3=0$ 时的写法。随动坐标里的标架如「两块系统」所述只依赖于当拍的行，所以族在随动坐标里对每一条门序列都不变。

**常数行的不动点（手工推导）。** 同一行 $a$ 一直当拍时，五个变量的子族有不动点 $p_0^+=1-3\omega$，$p_0^-=u_a=\omega$，$u_b=u_{\bar b}=0$，其中 $\omega$ 是二次方程 $3\omega^2-\omega+\tfrac{(1-c)^2}{16c^2}=0$ 的根；取较小的根，

$$
\omega_-=\frac{2c-\sqrt{c^2+6c-3}}{12c},\qquad x_c(c)=1-4\omega_-=\frac{c+\sqrt{c^2+6c-3}}{3c}\qquad\bigl(c\ge2\sqrt3-3\approx0.4641\bigr).
$$

证明。$u_b=u_{\bar b}=0$ 时 $\sigma_b=\sigma_{\bar b}=0$，这两个系数保持为零；又 $p_0^++p_0^-+2u_a=1$，所以 $\sigma_0^+$、$\sigma_0^-$、$\sigma_a$ 都是“$c$ 乘以自己的变量，加 $\tfrac{1-c}4$”。不动点条件于是是：$p_0^+$、$p_0^-$、$u_a$ 都是同一个二次方程 $y\,Z_u=\bigl(cy+\tfrac{1-c}4\bigr)^2$ 的根，两根之积是 $\tfrac{(1-c)^2}{16c^2}$。取 $p_0^-$ 与 $u_a$ 为同一个根 $\omega$、$p_0^+$ 为另一个根，归一给出 $p_0^+=1-3\omega$，代入根之积即得 $\omega$ 的方程；反过来这些值满足不动点条件，可以代回核对。实根存在当且仅当 $c^2+6c-3\ge0$，$x=p_0^+-p_0^-=1-4\omega$。轻的一块的权重是 $w_-=p_0^-+u_a=2\omega$：它在重根线上的系数与两块在配对根线上的系数相等，所以 $1-x_c=2w_-=4\omega_-$。例：$x_c(\tfrac12)=\tfrac23$，$x_c(\tfrac35)=\tfrac13+\tfrac{2\sqrt6}9$，$x_c(\tfrac7{10})=\tfrac{20}{21}$，$x_c(\tfrac45)=\tfrac13+\tfrac{\sqrt{61}}{12}$。两端的展开：$c=1-\eta$ 时 $x_c=1-\tfrac14\eta^2-\tfrac12\eta^3-\tfrac{51}{64}\eta^4+O(\eta^5)$；$c=\tfrac12+\tau$ 时 $x_c=\tfrac23+4\tau-40\tau^2+528\tau^3+O(\tau^4)$。较大的根 $\omega_+=\bigl(2c+\sqrt{c^2+6c-3}\bigr)/(12c)$ 给出另一支不动点，$x=1-4\omega_+=\bigl(c-\sqrt{c^2+6c-3}\bigr)/(3c)$；$c=2\sqrt3-3$ 时两根重合，两支在 $x=\tfrac13$ 汇合，$c<2\sqrt3-3$ 时两支都不存在。常数行还有别的不动点（例如 $x=0$ 的），这些不动点的稳定性都没有判定。

**带的上端（数值与精确计算）。** 三行轮流当拍（$1,2,3,1,2,3,\dots$）时，五个变量的子族有一条周期轨道，相邻两拍的态只差标号的轮换，所以每拍的 $x$ 都相同，记为 $x_{\rm hi}(c)$。它满足的多项式由精确计算得到：在平方根坐标里写出“一拍之后轮换标号”的不动点方程组，用 sympy 求字典序的 Gröbner 基消元，再在有理数域上因式分解，取含这个根的不可约因子（认根靠三十位的数值求根与迭代所得的值比对）。$c=\tfrac12$ 时 $x_{\rm hi}=0.7942579947\ldots$，极小多项式是十四次的 $2435403X^{14}+4180276X^{12}+4051120X^{10}+1784128X^8-83712X^6-951296X^4-585728X^2-278528$；$c=\tfrac35,\ \tfrac7{10},\ \tfrac45,\ \tfrac9{10}$ 时都是十六次的，例如 $x_{\rm hi}(\tfrac45)=0.9852873142\ldots$。下表的 $x_c$ 由闭式，$x_{\rm hi}$ 由迭代。

| $c$ | $0.5$ | $0.52$ | $0.55$ | $0.6$ | $0.7$ | $0.8$ | $0.9$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $x_c$ | $0.666667$ | $0.733859$ | $0.803763$ | $0.877664$ | $0.952381$ | $0.984187$ | $0.996906$ |
| $x_{\rm hi}$ | $0.794258$ | $0.823047$ | $0.858911$ | $0.903964$ | $0.958431$ | $0.985287$ | $0.996997$ |

数值上带就是 $[x_c,x_{\rm hi}]$（`NUM`）：在 $c=0.47,\ 0.48,\ 0.5,\ 0.52,\ 0.55,\ 0.6,\ 0.7,\ 0.8,\ 0.9,\ 0.95$ 上，长度不超过十的全部周期行序列里，$x$ 的最小值由常数行取到、最大值由三行轮换取到，二十万拍的随机长轨道也不越出这两个值；八个数的族里四十个随机初态，$c=0.5,\ 0.6,\ 0.8$ 时第四万到第六万拍的 $\lvert x\rvert$ 都落在 $[x_c,x_{\rm hi}]$ 里。“两端恰由这两种行序列取到”没有证明。$c=1-\eta$，对 $\eta$ 降到 $0.0025$ 的高精度计算外推得 $1-x_{\rm hi}=\tfrac14\eta^2+\tfrac7{16}\eta^3+O(\eta^4)$，所以两端到 $\eta^2$ 相同，带宽 $x_{\rm hi}-x_c=\tfrac1{16}\eta^3+O(\eta^4)$（`NUM`）。

**严格的带（计算机辅助的证明）。** 在五个变量的子族里，取 $p_0^-$ 与 $u_1+u_2+u_3$ 各在一个区间里、$u_l\ge0$ 的区域 $\mathcal D_c$（区间见下表，端点是表中十进制数最近的双精度数）。对表中的五个 $c$，$\mathcal D_c$ 对三行都前向不变；因为 $x=1-2p_0^--2(u_1+u_2+u_3)$，从 $\mathcal D_c$ 出发的态对每一条门序列、每一拍都有 $x_n$ 在表中的区间里，$x_n>0$，领先的一块不变。表中的区间都盖住数值的带，例如 $c=\tfrac45$ 时 $[0.9841084,0.9853609]$ 对 $[x_c,x_{\rm hi}]=[0.9841875,0.9852873]$。

| $c$ | $p_0^-$ 的区间 | $u_1+u_2+u_3$ 的区间 | 推出的 $x$ 的区间 | 盒子数（双精度程序） |
| --- | --- | --- | --- | --- |
| $\tfrac{11}{20}$ | $[0.0405,\ 0.0495]$ | $[0.0285,\ 0.0495]$ | $[0.8019999,\ 0.862]$ | $76256$ |
| $\tfrac35$ | $[0.026874256,\ 0.031195578]$ | $[0.020183649,\ 0.031195578]$ | $[0.8752176,\ 0.9058842]$ | $30723$ |
| $\tfrac7{10}$ | $[0.011282634,\ 0.012023808]$ | $[0.0092939022,\ 0.012023808]$ | $[0.9519047,\ 0.958847]$ | $16049$ |
| $\tfrac45$ | $[0.0038750076,\ 0.0039728977]$ | $[0.0034445537,\ 0.0039728977]$ | $[0.9841084,\ 0.9853609]$ | $4875$ |
| $\tfrac9{10}$ | $[0.00076721773,\ 0.0007772664]$ | $[0.00072683864,\ 0.0007772664]$ | $[0.9968909,\ 0.9970119]$ | $124$ |

$c=\tfrac45$ 时还有吸收：五个变量的子族里 $p_0^-\le0.1$、$u_1+u_2+u_3\le0.1$ 的每个态（$x\ge0.6$），对每一条门序列，从第 $4$ 拍起 $x_n\in[0.98339,0.98603]$，从第 $7$ 拍起在 $\mathcal D_{4/5}$ 里，$x_n\in[0.9841084,0.9853609]$。它由三步合成：长为 $4$ 的每个行序列把这个集合映进较宽的区域 $\mathcal D'$（$p_0^-\in[0.003699756,\ 0.0041507886]$，$u_1+u_2+u_3\in[0.0032887698,\ 0.0041507886]$，双精度程序用 $5455$ 个盒子）；$\mathcal D'$ 对三行都前向不变（双精度程序用 $124$ 个盒子），其中 $x\in[0.9833968,0.986023]$；$p_0^-\le0.0042$、$u_1+u_2+u_3\le0.0042$ 的集合包含 $\mathcal D'$，长为 $3$ 的每个行序列把它映进 $\mathcal D_{4/5}$（整个集合作一个盒子就通过）。

算法。双精度浮点的区间算术：每次加减乘除之后，把结果用 `nextafter` 向外推到相邻的双精度数，所以得到的是确实的上下界；$c$ 取成包含它的区间。不变性的检查用 $(p_0^-,u_1,u_2,u_3)$ 的四维盒子覆盖区域：从每维四等分的网格出发（网格的端点就是区域的端点），丢掉整个落在 $u_1+u_2+u_3$ 的范围之外的盒子，对其余每个盒子算一拍之后 $p_0^-$ 与 $u_1+u_2+u_3$ 的外包区间（$p_0^+$ 由归一写成 $1-p_0^--2\sum_lu_l$），落在区域里就通过，否则沿相对宽度最大的坐标二分，深度上限 $24$；表中每一行都是全部盒子通过，没有一个到达深度上限。不变性只查第 $1$ 行：区域对 $u_1,u_2,u_3$ 的置换对称，第 $a$ 行的一拍经标号的置换就是第 $1$ 行的一拍。吸收的检查从整个出发集合一个盒子开始，对长为 $k$ 的全部 $3^k$ 个行序列逐一沿序列传递外包区间，不通过时同样二分（深度上限 $30$）。这些计算由两套各自独立写成的程序分别完成。一套是上面所述的双精度区间算术。另一套用精确的有理数，不经过浮点：在每个盒子上先求各个 $\sigma$ 的精确范围（它们是盒子坐标的一次式），再用 $N/(N+R)$ 对 $N$ 递增、对 $R$ 递减得到一拍之后的外包区间，三行都直接检查，对表中的十进制端点与对应的双精度端点各查一遍。两套程序的结论相同，盒子数不同（表中与下文的盒子数是前一套的）。它们都依赖于程序确实实现了所述的算法，不是形式验证；前一套另外依赖双精度加减乘除的正确舍入。

**对“类里的态是否趋于闭合帧”的回答（计算机辅助的证明）。** $c=\tfrac45$ 时，上面吸收集合里的态在类里、在 $\mathcal M$ 之外、带跨叶相干（$x\ge0.6$），而对每一条门序列都不趋于以 $O$ 为参数的那一族闭合帧的任何成员：从第 $7$ 拍起 $p_0^+=x_n+p_0^-\ge0.984$，所以 $s$ 在重根线上的系数不低于 $0.984$，而族与类的交 $\mathcal K$ 的每个成员都有 $s=\tfrac14I_4$（两叶平谱），由「“趋于族”在类里的意思」，态不趋于族。$c=\tfrac{11}{20},\ \tfrac35,\ \tfrac7{10},\ \tfrac9{10}$ 时，$\mathcal D_c$ 里的态同样如此，$s$ 在重根线上的系数不低于表中 $x$ 的区间的左端。这是类里一族勒贝格零测的态（五个变量的子族在 $19$ 维的类里只有 $4$ 维）：它说明“类里 $\mathcal M$ 之外的态都趋于这一族”不成立，不回答勒贝格几乎所有的态是否趋于这一族。一般的类里的态只有数值（「数值」里的锁定带一条）。

**族在类里的横向（手工推导；指数只有数值）。** 类里离开这个族的方向是两块在根标架坐标里的非对角元，共 $12$ 个；切向量 $\delta=(\delta_+,\delta_-)$ 在 $(k,l)$ 元上的值仍记作 $\delta_\pm$。若 $\hat r_k,\hat r_l$ 在第 $a$ 行配对，$\hat r_k\hat r_l^{\!\top}+\hat r_l\hat r_k^{\!\top}=f_if_i^{\!\top}-f_jf_j^{\!\top}$ 在 $F_a$ 上对角，$\operatorname{diag}_{F_a}$ 不改变它；不配对时两条根线用的是 $F_a$ 的两对不相交的基向量，它在 $F_a$ 上的对角元全为零。所以在族里的态处，各个 $(k,l)$ 元互不耦合，一拍的线性化在配对与不配对时分别是

$$
\delta_\pm'=\frac{(\tilde s_k+\tilde s_l)\pm c(v_k+v_l)}{2Z}\bigl[(1+c)\delta_\pm+(1-c)\delta_\mp\bigr],\qquad \delta_\pm'=\frac{(\tilde s_k+\tilde s_l)\pm c(v_k+v_l)}{Z}\,c\,\delta_\pm ,
$$

分子是 $\sigma_\pm$ 的两个系数之和的两倍；归一的一阶变化只在对角元上。数值上（`NUM`，族内随机行链上的长轨道），$c=0.4,\ 0.5,\ 0.6,\ 0.7,\ 0.8,\ 0.9,\ 0.95$ 时十二个横向指数全为负：重根线以外三条根线之间的三对非对角元的指数不高于 $-2.8$；三个慢方向的 $2\times2$ 系统的较小指数在 $-0.63$（$c=0.4$）到 $-4.10$（$c=0.95$）之间，$c=0.6$ 时约 $-1.58$；三个慢的方向是重根线 $\hat r_0$ 与另三条根线之间的非对角元，即把重根线朝某个顶点转的方向。$c\ge0.5$ 时这三个指数与单叶根标架族在 $c_{\rm eff}=2c/(1+c)$ 下的横向指数（「根标架旁的同步」第 4 条的 $-\gamma_{c_{\rm eff}}$）接近：$c=0.6$ 时 $-0.0063$ 到 $-0.0072$ 对 $-0.0074$，$c=0.8$ 时 $-0.0009$ 到 $-0.0013$ 对 $-0.0012$；$c=0.4$ 时是 $-0.050$ 对 $-0.030$，不再接近。带的下端（常数行的不动点）在类里却横向不稳定：配对方向 $(0,a)$ 的 $2\times2$ 系统的较大的乘子大于一，$c=0.5,\ 0.6,\ 0.7,\ 0.8,\ 0.9,\ 0.95$ 时依次是 $1.640,\ 1.369,\ 1.224,\ 1.127,\ 1.056,\ 1.026$。

**$x=0$ 的子族与跨叶相干消失的分界（手工推导；分界只有数值）。** $v\equiv0$ 的子族就是单叶的根标架族，两块相等，$\tilde s_k$ 是单叶的 $E_a(s)$ 的本征值。由第二式，在这个子族处沿跨叶方向的线性化是对角的：$v_k'=2c\,\tilde s_kv_k/\sum_l\tilde s_l^2$，就是「数值」里 $v'=c\{E(s),v\}/\operatorname{Tr}E(s)^2$ 在根标架上对角的 $v$ 上的样子；所以族内跨叶相干的指数是沿单叶根标架族的轨道 $\ln\bigl(2c\,\tilde s_0/\sum_l\tilde s_l^2\bigr)$ 的时间平均，标号 $0$ 是最大系数的根线。数值上（三条轨道各三百万拍），它在 $c=0.3790,\ 0.3793,\ 0.3796,\ 0.3799,\ 0.3802$ 是 $-0.00152,\ -0.00065,\ +0.00021,\ +0.00108,\ +0.00194$，变号点 $c_v\approx0.37953$（`NUM`），与「数值」在一般单叶轨道上得到的 $c_v\approx0.3796$ 相容，两处的指数在 $c=0.37$ 到 $0.5$ 上相差不超过 $0.001$。严格的只有 $c_v\ge\tfrac13$（「小保留率」的 $(3c)^n$）。$c<c_v$ 时族内 $x\to0$，两块趋于相等而不平谱，不趋于 $I_8/8$（数值）。$c_v<c<2\sqrt3-3$ 时族内 $\lvert x\rvert$ 不趋于零，但没有正的锁定带：长时间的同一行把 $x$ 拉向零（数值，长度不超过十的周期行序列里常数行使 $x\to0$）；随机行序列下 $\lvert x\rvert$ 在有限时间里的范围，例如 $c=0.45$ 时 $[0.31,0.70]$，不是带。

**读法（解释）。** 锁定的态在八维里近似是一个纯态：$\rho_+\approx\hat r_0\hat r_0^{\!\top}$、$\rho_-\approx0$，即叶空间里经 $Q$ 扭过的 $\lvert+\rangle$ 与根线 $\hat r_0$ 的乘积；回到原来的坐标，它是向量 $\tfrac1{\sqrt2}(\hat r_0,Q\hat r_0)$ 的纯态，两叶各放一条根线（$\hat r_0$ 与 $Q\hat r_0$，$Q\in\mathcal W$ 把根线送到根线），等幅、同相地叠加。$1-\lvert x\rvert=2w_-\approx\tfrac14(1-c)^2$ 量出它离这个纯态多远：轻的一块的权重约 $\tfrac18(1-c)^2$，一半在重根线上、一半在上一拍与它配对的根线上（常数行的不动点上恰各为 $\omega_-$）。

## 数值（`NUM`）

- 鞍点旁的离开。六十位精度，$\varphi_+$ 加类里的随机扰动（范数 $10^{-10}$），随机的行链，每个 $c$ 二十个样本；记 $\lvert\delta^\circ\rvert$ 超过 $10^{-3}$ 的拍数，以及首次超过 $10^{-5}$ 时的每拍几何平均增长；参照值是线性余圈两百万步的最大李雅普诺夫增长率。二十个样本全部离开，增长率都在 $\mu=1+\sqrt{2c-1}$ 与 $2$ 之间，与正象限里已证的线性下界 $\mu$ 相容，比锥 $\{\mathsf Q\ge0\}$ 给出的下界大得多。

  | $c$ | 离开的拍数（最小／中位／最大） | 每拍增长（最小／中位／最大） | 余圈的增长率 | $1+\sqrt{2c-1}$ |
  | --- | --- | --- | --- | --- |
  | $0.51$ | $44$ / $50$ / $56$ | $1.341$ / $1.386$ / $1.496$ | $1.342$ | $1.141$ |
  | $0.55$ | $32$ / $39$ / $41$ | $1.480$ / $1.540$ / $1.712$ | $1.493$ | $1.316$ |
  | $0.7$ | $27$ / $30$ / $31$ | $1.694$ / $1.737$ / $1.833$ | $1.744$ | $1.632$ |
  | $0.9$ | $25$ / $26$ / $27$ | $1.837$ / $1.891$ / $1.932$ | $1.929$ | $1.894$ |

- 一般的 $R$。$c\in\{0.51,0.55,0.7,0.9\}$，每个 $k$ 九百个随机的（$R$，行）：最大的乘子模不小于 $1.88$；一般位置上不沿族的乘子 $1$ 在 $k=1,3$ 时没有、在 $k=2$ 时恰有一个，模大于一与小于一的乘子个数在 $k=1,3$ 时是 $9$ 与 $7$、在 $k=2$ 时是 $8$ 与 $6$；不沿族的乘子的模可以任意接近一（样本里最小距离约 $10^{-4}$）。在 $c=\tfrac58,\ \tfrac59$ 上用有理的 $R$ 与精确的秩抽查，$\mu$ 的几何重数恰为 $6,3,2,3,6$，计数与上面相同；孤立本征向量与三个标架各有一个向量正交的特例里，不沿族的乘子 $1$ 有两个。
- 相干的横向指数。$\rho_+=\rho_-$（没有跨叶块）的态在类里按单叶的一拍演化；沿一般的单叶轨道，$v'=c\{E(s),v\}/\operatorname{Tr}E(s)^2$ 的李雅普诺夫指数 $\chi_v$ 在 $c=0.37,\ 0.375,\ 0.38,\ 0.385,\ 0.40,\ 0.45,\ 0.5,\ 0.6,\ 0.9$ 是 $-0.028,\ -0.013,\ +0.001,\ +0.015,\ +0.056,\ +0.168,\ +0.258,\ +0.395,\ +0.639$（每个 $c$ 四条轨道各二十万拍，轨道之间差不超过 $0.002$；$c=0.37$ 与 $0.40$ 复算一致），变号点 $c_v\approx0.3796$。所以 $c_v<c\le\tfrac12$ 时类里的相干一般不衰减（数值）：一般的态保持一块较重，$c=0.45$ 时后半段 $\lvert x\rvert$ 的最小值在三十二个初态里最小为 $0.12$、中位数 $0.36$，$c=\tfrac12$ 时是 $0.34$ 与 $0.67$；$2^{-3/2}<c<c_v$ 时一般的态 $v\to0$，两块趋于相等，但 $s$ 不是平谱（$c=0.37$ 时 $\lvert s-\tfrac14I_4\rvert_{\rm F}\approx0.52$，最大本征向量贴着一条根线），不是 $I_8/8$。
- 更小的保留率。$\tfrac13\le c<2^{-3/2}$：三十二个初态各两万拍，$v$ 全部下溢到零；$c=0.30$ 时 $s$ 全部到平谱，$c=0.34,\ 0.35$ 时多数还没到（$\lvert s-\tfrac14I_4\rvert_{\rm F}$ 的中位数 $0.41,\ 0.47$），与单叶在分界附近收敛很慢相符。
- 锁定带。完整的两块系统（类里随机的初态，随机的行链）在 $c=0.5,\ 0.6,\ 0.8,\ 0.9$ 各跑 $6,\ 8,\ 8,\ 6$ 条轨道，每条四十万拍，按每五万拍分窗：二十八条全部锁进「根标架上对角的两块族与锁定带」的族，末拍两块在最近的根标架上的相对非对角部分在 $2\times10^{-17}$ 到 $2\times10^{-8}$ 之间；锁定之后，除下文所说的离开之外，各窗的 $\lvert x\rvert$ 落在那里的 $[x_c,x_{\rm hi}]$ 里，$c\ge0.6$ 时窗的两端与它到五位小数相同（$c=0.8$ 时 $[0.98419,0.98529]$），$c=\tfrac12$ 时窗是 $[0.66797,0.79424]$ 一类，带的下端是 $x_c(\tfrac12)=\tfrac23$。$c=0.55$ 的两到三条十六万拍的轨道也锁进 $[0.8038,0.8589]$，即那里的 $[x_c,x_{\rm hi}]$。锁定时重块的最大本征值约占它的迹的 $0.97$（$c=0.6$），最大本征向量是一条根线（如 $(0,0,1,1)/\sqrt2$），轻块近似秩二、两个本征值各约一半；$c=0.6$ 时较轻一块的权重逐拍在 $[0.048,0.061]$ 里。锁定之前，$\lvert x\rvert$ 在 $x_*$ 与 $x_o$ 之间来回（$c=0.6$ 时 $x_*=0.74536$、$x_o=0.94144$），这是暂态，长度在 $c=0.6$ 约五万到十万拍，$c=0.8$ 约十万拍，$c=0.9$ 约 $1.5$ 到 $2\times10^5$ 拍（六条里有一条到最后一个窗才落定）。锁定之后少数窗里 $\lvert x\rvert$ 又回到 $[x_*,x_o]$，这主要是浮点舍入经近乎中性的横向方向放大，不是另一个吸引子：$c=0.6$ 的四条轨道在暂态之后各二十万拍，双精度下离开带的次数是 $44,\ 0,\ 186,\ 442$，同一初态与行序列用 x87 的 80 位扩展精度浮点时第一、三、四条都是 $0$；每拍给两块加上 $10^{-12}$ 量级的随机对称扰动（再归一）后是 $980,\ 3240,\ 666,\ 2288$，$10^{-8}$ 量级时是 $7521,\ 11431,\ 7751,\ 11834$。离开的时段里重块贴着顶点，$\lvert x\rvert$ 在 $[x_*,x_o]$ 里，是 $\mathcal P_e$ 旁的逗留；推测放大舍入的是族的三个慢的横向方向（指数接近零）与带的下端在配对方向上大于一的乘子。精确算术里一般的态是否几乎必然锁定，没有证明。$c\le0.52$ 时带的下端是 $x_c(c)$，$c=0.52$ 时是 $0.73386$；$c=0.45$ 低于 $2\sqrt3-3$，那里 $\lvert x\rvert$ 在 $[0.30,0.70]$ 里的起伏是有限时间的范围，不是带，也不再碰到 $x_o$。锁定的态 $s$ 的最大本征值不低于带的下端，而这一族闭合帧都有 $s=\tfrac14I_4$，所以这些初态里没有一个趋于带跨叶相干的闭合帧。
- 双重顶点族在类里的横向。$\mathcal P_e$ 在类里横向弱不稳定，不吸引：横向指数在 $c=0.6$ 是 $0.005$ 到 $0.007$，$c=0.8$ 是 $0.0006$ 到 $0.0024$，$c=0.9$ 是 $0$ 到 $0.0008$（十三万五千拍，$c=0.9$ 的符号定不下来），与单叶顶点族在 $c_{\rm eff}$（下一条）下的横向指数同量级（$0.011,\ 0.0026,\ 0.0009$）。长跑里 $c=0.8$ 的轨道在 $\mathcal P_e$ 旁长时间逗留，最终离开，锁进上一条的根型窄带。族内 $\rho_+=\rho_-$（J.5 的顶点族）沿 $x$ 方向的指数在 $c\approx0.390$ 变号（$0.38$：$-0.056$；$0.40$：$+0.054$；$0.45$：$+0.205$）。
- $c_{\rm eff}$ 的读法。归一之后 $\sigma_\pm/\operatorname{Tr}\sigma_\pm=\lambda_\pm\rho_\pm/w_\pm+(1-\lambda_\pm)\operatorname{diag}s$，$\lambda_\pm=c(1\pm x)/(1\pm cx)$（手工推导）：重的一块保留更多的自己，轻的一块更多地被公共的对角项填平；$x\to1$ 时 $\lambda_+\to2c/(1+c)$，在 $\mathcal P_e$ 里别的行下这就是 $\tilde p_\pm=\lambda_\pm p_\pm$。数值上，每隔九十七拍从占优的一块出发，沿同一条行序列跑保留率 $c_{\rm eff}=2c/(1+c)$ 的单叶一拍，一拍之后距离（弗罗贝尼乌斯范数）的中位数在 $c=0.45,\ 0.5,\ 0.6,\ 0.7,\ 0.8,\ 0.9$ 是 $2.3\times10^{-2},\ 1.1\times10^{-2},\ 1.9\times10^{-3},\ 3.1\times10^{-4},\ 3.1\times10^{-5},\ 1.6\times10^{-6}$，五十拍后同量级；份额与贴着顶点、根线的比例与单叶在 $c_{\rm eff}$ 下长跑的统计相符（$c=0.8$ 时份额 $0.9978$ 对 $0.9978$）。$c\ge0.6$ 时这个读法对得上，$c\le\tfrac12$ 时只是粗略的，$c<c_v$ 时没有占优的一块，不适用；更准的有效保留率是 $\lambda_+$。
- 打靶。$c=0.45$，在 $\mathcal P_e$ 里对一条固定的随机行序列，取 $x_0=0.05$、$p_+=0.00933$，对 $p_-$ 二分（一百六十位精度）：得到的初态在约前两百拍按 $0.0498\cdot0.9^n$（$0.9=2c$）贴近 $I_8/8$，约第三百九十拍因初值精度而离开；另一条行序列给出另一个 $p_-$。这样的有限长轨道不证明有态收敛到 $I_8/8$，只说明有贴近一个依赖行序列的稳定集的初值，与 $\mathcal P_e$ 里 $I_8/8$ 处一个不稳定、两个稳定的方向相容。

## 尚未证明的部分

- $\tfrac12<c<1$ 时族中 $k=1,2,3$ 的分支：类里 $\mathcal M$ 之外的态是否（对每一条门序列勒贝格几乎所有，或对随机门几乎必然每一个）不趋于这些分支，没有证明。已证的只是每个成员对每一行都有模大于一的乘子；但沿族之外还有中性方向（$k=2$ 处处，$k=1,3$ 在一个余维一的集合上），锥的论证不能直接搬。$k=1,3$ 一般位置上法向的谱离开单位圆只有数值，不沿族的乘子 $1$ 出现的集合只证了一个充分条件；随机乘积的李雅普诺夫谱与随机意义下的法向双曲都没有做。
- 类之外、带跨叶相干而永远等权的态是否趋于族，没有证明；全空间里只有闭合帧处的线性谱。
- 随机门那一条的 $K$、$\varepsilon$ 与邻域的半径没有显式化（$K$ 只有数值）；显式半径 $r_0$ 很粗，抽样的余量是界的数倍。锥里每拍增长已证的下界（$\mathsf Q$ 每拍乘以 $1+\tfrac{y^2}{2\sqrt{1+y^2}}$，线性化在正象限里乘以 $\mu$）远低于实测的 $1.34$ 到 $1.93$；非线性轨道离开的速率没有证明。
- 领先的保持：$c_1\approx0.72929$ 与“当且仅当 $c\ge c_1$”只有浮点；在 $c_1<c<c_0$ 里只有 $c=\tfrac34,\ \tfrac45$ 两处有证明。
- $c<\tfrac13$ 时类里的态几乎必然趋于 $I_8/8$：只有证明梗概，局部一步在 $(2/9)^{3/4}\le c<\tfrac13$ 时缺一个联立的归纳。$\tfrac13\le c<2^{-3/2}$ 时缺“确定性的 $v$ 衰减”，例如 $\rho_-\approx0$ 时重块近似按 $c_{\rm eff}=2c/(1+c)>2^{-3/2}$ 走，整体一步没有现成的论证，只有数值。
- $2^{-3/2}<c<\tfrac12$ 时类里勒贝格几乎所有的态几乎必然不趋于 $I_8/8$：只有证明梗概，缺的三处见「小保留率」；它只关于类，不回答 J.5 在全空间里的问题。$c=\tfrac12$ 时两处都退化（$2c=1$，$4c^2=1$），没有结论。对固定的门序列是否有 $\mathcal M$ 之外的类里的态收敛到 $I_8/8$，只有打靶的数值迹象（嵌套区间型的论证可望补成证明，没有做）；对每一条门序列都收敛的 $\mathcal M$ 之外的态是否存在，不知道。
- 长时间的行为（「根标架上对角的两块族与锁定带」）：族的不变性、八个数的一拍与常数行的不动点有手工推导；五个有理的 $c$ 上族内的不变区域与 $c=\tfrac45$ 的吸收是计算机辅助的证明，两套独立的程序都已算出。没有证明的：带的两端恰由常数行与三行轮换取到（只查了长度不超过十的周期行序列与随机的长轨道），以及随机行序列下几乎必然的下极限与上极限；$x_{\rm hi}$ 只在五个有理的 $c$ 上有极小多项式，展开里的 $\tfrac7{16}$ 与带宽 $\tfrac1{16}\eta^3$ 是外推；不变区域只在五个离散的 $c$ 上，不覆盖一段 $c$，$c=\tfrac12$ 的一次尝试在深度上限内没有判定完；吸收只在 $c=\tfrac45$ 有证明，$c=\tfrac35$ 试过的较大集合超出了盒子的预算，没有做完；常数行各支不动点的稳定性没有判定；八个数的族里的态趋于五个变量的子族没有写成定理；族在类里的横向指数为负、与单叶在 $c_{\rm eff}$ 下接近，以及完整两块系统一般的态几乎必然锁进族里，都只有数值；$c_v\approx0.37953$ 只有数值，严格的只有 $c_v\ge\tfrac13$，对每一条门序列都使相干衰减的门槛在 $[\tfrac13,c_v]$ 里的什么位置没有定出；$2^{-3/2}<c\le\tfrac12$ 时族里也没有严格结论（$c_v<c\le\tfrac12$ 时族内 $\lvert x\rvert$ 不趋于零、$c<c_v$ 时族内两块趋于相等而不平谱，都是数值）。
- 双重顶点族：常数行下趋于不动点只有数值；$\mathcal P_e$ 在类里的横向指数在 $c=0.9$ 的符号没有定出。
