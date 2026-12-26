# C.14 用八个素数幂标定首两枚正纵标 {#sec-ou-appc-eight-prime-power-certificate}

[@ex-ou-first-two-ordinates-prime-certificate] 用半带宽 $68/25$ 的三个窗标定了首两枚正纵标，素数和用到九个素数幂，最大的是 $13$。那里的最后一行还表明，只把第二定位窗的半带宽改成 $2.56$ 而保留多项式，定位和变为负。本节换一组多项式，在半带宽 $64/25<\log13$ 下完成同样的认证，素数和只含 $2,3,4,5,7,8,9,11$。[C.14.3](#ou-five-prime-power-certificate) 再把核换成几个宽度的乘积，把半带宽降到 $41/20<\log8$，素数和只剩五个素数幂。[C.14.4](#ou-four-prime-power-certificate) 改用采样级数作定位窗，把半带宽降到 $15/8<\log7$，素数和只剩 $2,3,4,5$。[C.14.5](#ou-first-two-ordinates-band-lower-bound) 证明两个定位窗的半带宽都不能小于 $\log5$：傅里叶支撑留在 $(-\log5,\log5)$ 内、素数和只含 $2,3,4$ 的窗认证不了这两个框中的任何一个；同一证法推过 $\log5$，第二定位窗的半带宽必须大于 $3731/2000$，第一定位窗的必须大于 $8831/5000$；反过来，在傅里叶一侧取多项式作定位窗，第二定位窗的半带宽可以取 $747/400$，第一定位窗的可以取 $17683/10000$。[C.14.6](#ou-first-two-ordinates-box-width-ladder) 把框放宽：框半宽取 $10^{-4}$ 时素数和只需 $2,3,4$，取 $10^{-2}$ 时只需 $2,3$，框长约为 $1$ 时只需 $2$；素数和为空时，换一种窗的组成仍能证明 $(0,18]$ 与 $(18,22.7]$ 内各恰有一枚纵标。记号 $S(H)$、$D$、$\widehat H$、两个开框 $(L_j,U_j)$ 与 Guinand–Weil 公式都沿用该算例，对 [@thm-ou-ch03-imported-rh] 的依赖也相同。

## C.14.1 窗、支撑与计数下界 {#ou-eight-prime-power-windows}

`ARGUED` 令 $r_{j,1},\dots,r_{j,26}$（$j=1,2$）为复算程序列出的 $52$ 个精确十进制有理数，并定义

$$
\begin{aligned}
H_j(u)&=P_j(u^2)\operatorname{sinc}(8u/375)^{120},\qquad j=1,2,\\
P_j(y)&=(y-L_j^2)(U_j^2-y)\prod_{k=1}^{26}(y-r_{j,k})^2,\\
H_C(u)&=\sum_{j=-23}^{23}\operatorname{sinc}(8(u-j)/25)^8 .
\end{aligned}
$$

$P_j$ 关于 $y$ 的次数为 $54$。在正半轴，$H_j$ 于开框外非正，在框端点为零，因为其余因子都是平方或偶次幂。这一点不依赖 $r_{j,k}$ 取什么值。三个窗都是偶的整函数，在实轴上取实值，并在每个固定水平带内至少按 $|u|^{-8}$ 衰减，满足该算例所引引理 5 的检验函数条件。[设计根与完整复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/32ec6d11f9a42d7c59ecec256c9c19b7063da476/experiments/ch39-omega-research/replay/first-two-ordinates-eight-prime-power-certificate.py)

$\operatorname{sinc}(cu)^M$ 的傅里叶变换支撑在 $[-Mc,Mc]$ 内。两族窗都有 $Mc=64/25$，因为 $120\cdot8/375=8\cdot8/25=64/25$。乘多项式相当于对变换求导，平移相当于乘一个三角多项式，都不扩大支撑。所以三个 $\widehat H$ 的支撑都在 $[-64/25,64/25]$ 内。由 $\log11<64/25<\log13$，素数和只含 $n=2,3,4,5,7,8,9,11$。

计数窗在整个实轴非负，它的下界与该算例同理。若 $0\le u\le21.1$，取离 $u$ 最近的整数及其前后各两个整数，五个位移的绝对值至多为 $2.5$。令 $c=8/25$。由 $\operatorname{sinc}(x)\ge1-x^2/6$、$\log(1-r)\ge-r/(1-r)$ 以及 $8c^2/(6-(2.5c)^2)<0.153$，在 $|x|\le2.5$ 有 $\operatorname{sinc}(cx)^8\ge e^{-0.153x^2}$。配对位移后用 $\cosh\ge1$，得

$$
H_C(u)\ge m=e^{-0.153/4}\bigl(1+2e^{-0.153}+2e^{-4(0.153)}\bigr),\qquad 3m>10.97446505 .
$$

## C.14.2 区间证书 {#ou-eight-prime-power-interval-certificate}

`CERT` 复算程序用 $1000$ 位 Arb/Acb 球算术计算有限和。积分用步长 $h=1/80$ 的梯形法则，原点取半权，正半轴分别截于 $R=2048$（定位）和 $R=80$（计数）。误差的控制方式与该算例相同：在 $|\operatorname{Im}z|\le1/4$ 用 $|D(z)|\le12+|\operatorname{Re}z|$ 和 $|\operatorname{sinc}(cz)|\le e^{c/4}\min(1,1/(c|\operatorname{Re}z|))$ 估计带边积分，移线后的泊松求和给出因子 $1/(e^{40\pi}-1)$，截去的格点由递减幂函数的积分控制。定位多项式的每个因子在带边上按 $|z^2-a|\le(\operatorname{Re}z)^2+1/16+|a|$ 逐个估计。

| 检验和 | 外包区间 |
| --- | --- |
| $S(H_1)$ | $[8.72834,8.72836]\times10^{173}$ |
| $S(H_2)$ | $[4.20929,4.20940]\times10^{170}$ |
| $S(H_C)$ | $[9.96995992,9.96996093]$ |

两个定位和都为正，计数和小于 $3m$。所以三个窗的半带宽都是 $64/25<\log13$ 时，$(0,21.1]$ 内按解析重数仍恰有两枚零点，两个开框各占一重。证书不使用任何零点的数值：设计根只用来压低框外的贡献，证明只把它们当作多项式系数。用 Python 与 python-flint 0.9.0 运行所链接的程序即可复算。[复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/32ec6d11f9a42d7c59ecec256c9c19b7063da476/experiments/ch39-omega-research/replay/first-two-ordinates-eight-prime-power-certificate.py) · [python-flint 0.9.0](https://pypi.org/project/python-flint/0.9.0/)

定位和的量级是 $10^{173}$，误差半径约为 $10^{166}$；计数和与 $3m$ 相差约 $1.0$。

## C.14.3 五个素数幂：半带宽 $41/20$ {#ou-five-prime-power-certificate}

C.14.1 的定位窗只用一个宽度的 sinc 幂，窗的高重零点因此都落在 $\pi/c$ 的整数倍上。把核换成几个不同宽度的 sinc 幂之积，这些零点就分散开，半带宽可以降到 $41/20<\log8$。

`ARGUED` 取复算程序列出的七个精确有理数 $c_1,\dots,c_7$ 与偶指数 $(M_1,\dots,M_7)=(600,160,80,40,20,10,6)$，它们满足 $\sum_ic_iM_i=41/20$。再取程序列出的精确十进制有理数 $r_{j,1},\dots,r_{j,227}$（$j=1,2$），定义

$$
\begin{aligned}
H_j(u)&=P_j(u^2)\prod_{i=1}^{7}\operatorname{sinc}(c_iu)^{M_i},\qquad j=1,2,\\
P_j(y)&=(y-L_j^2)(U_j^2-y)\prod_{k=1}^{227}(y-r_{j,k})^2,\\
H_C(u)&=\sum_{j=-23}^{23}\operatorname{sinc}(41(u-j)/120)^6 .
\end{aligned}
$$

每个 $M_i$ 都是偶数，所以符号条件与 C.14.1 相同：在正半轴，$H_j$ 于开框外非正，在框端点为零。乘积的傅里叶变换是各因子变换的卷积，支撑相加，落在 $[-\sum_ic_iM_i,\sum_ic_iM_i]$ 内；计数窗有 $6\cdot41/120=41/20$。所以三个 $\widehat H$ 的支撑都在 $[-41/20,41/20]$ 内，而 $\log7<41/20<\log8$，素数和只含 $n=2,3,4,5,7$。$P_j$ 关于 $y$ 的次数是 $456$，核的指数之和是 $916$，于是 $H_j$ 在每个固定水平带内按 $|u|^{-4}$ 衰减，$H_C$ 按 $|u|^{-6}$ 衰减。引理 5 只要求衰减指数大于 $1$，三个窗仍是合格的检验函数。[设计根、核的宽度与完整复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/4b94fea81ebd0ec7617db0a1d50205585166d23f/experiments/ch39-omega-research/replay/first-two-ordinates-five-prime-power-certificate.py)

计数下界照 C.14.1 推导，指数 $8$ 换成 $6$。令 $c=41/120$。由 $6c^2/(6-(2.5c)^2)<0.133$，在 $|x|\le2.5$ 有 $\operatorname{sinc}(cx)^6\ge e^{-0.133x^2}$，于是

$$
H_C(u)\ge m=e^{-0.133/4}\bigl(1+2e^{-0.133}+2e^{-4(0.133)}\bigr),\qquad 3m>11.39220555 .
$$

`CERT` 复算程序用 $1200$ 位 Arb/Acb 球算术。定位窗用步长 $h=1/56$ 的梯形和，正半轴截于 $R=24000$；计数窗用 $h=1/80$ 与 $R=200$。误差控制有两处与 C.14.2 不同。素数项并入同一个梯形和：$H(u)\cos(u\log n)$ 的傅里叶支撑在 $[-(41/20+\log n),41/20+\log n]$ 内，这个区间落在 $(-2\pi/h,2\pi/h)$ 内部，由泊松求和，不截断的梯形和恰等于积分，没有混叠误差。伽马项仍移线到 $|\operatorname{Im}z|=1/4$，定位窗的混叠因子是 $1/(e^{28\pi}-1)$。带边积分在 $[0,R]$ 的每个单位区间上直接用球算术取上界；$R$ 以外，带边积分与截去的格点都先在有限个区间上取界，再接递减幂函数的积分，其中 $D$ 用 $|D(z)|\le12+|\operatorname{Re}z|$ 估计。

| 检验和 | 外包区间 |
| --- | --- |
| $S(H_1)$ | $[3.00772,3.00781]\times10^{2837}$ |
| $S(H_2)$ | $[1.28426,1.38092]\times10^{2834}$ |
| $S(H_C)$ | $[10.71838726,10.71839053]$ |

两个定位和都为正，计数和小于 $3m$。所以三个窗的半带宽都是 $41/20<\log8$ 时，同样的认证成立。程序运行时核对进入素数和的素数幂恰为 $2,3,4,5,7$。同一程序的另一组设计表明，C.14.1 的单宽度窗族本身也能越过 $\log11$：取 $\operatorname{sinc}(239u/40000)^{400}$ 与 $92$ 个二重设计根，半带宽为 $239/100$，素数和含 $2,3,4,5,7,8,9$，三个检验和满足 $S(H_1)\in[1.92917,1.92919]\times10^{797}$、$S(H_2)\in[3.63267,3.63468]\times10^{793}$、$S(H_C)\in[10.68112759,10.68112761]$，计数阈值为 $3m>11.41380674$。[复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/4b94fea81ebd0ec7617db0a1d50205585166d23f/experiments/ch39-omega-research/replay/first-two-ordinates-five-prime-power-certificate.py)

第二个框上的余量已经不大：$S(H_2)$ 的误差半径约为中心值的 $4\%$。

## C.14.4 四个素数幂：半带宽 $15/8$ {#ou-four-prime-power-certificate}

C.14.3 的定位窗把可调的量放在多项式的根上，核只管衰减。这里反过来：核只留一个很窄的 sinc 立方，可调的量交给一段采样级数的系数，半带宽可以降到 $15/8<\log7$。

`ARGUED` 取 $s=233/250$、$c=11/6000$、$J_1=60$、$J_2=200$，再取复算程序列出的精确十进制有理数 $a_{j,k}$（$j=1,2$，$0\le k\le J_j$）、四个正有理数 $w_1,\dots,w_4$ 与中心 $(t_1,\dots,t_4)=(5/2,7,25/2,37/2)$。定义

$$
\begin{aligned}
F_j(u)&=\operatorname{sinc}(cu)^3\Bigl[a_{j,0}\operatorname{sinc}(su)+\sum_{k=1}^{J_j}a_{j,k}\bigl(\operatorname{sinc}(su-k\pi)+\operatorname{sinc}(su+k\pi)\bigr)\Bigr],\\
H_j(u)&=(u^2-L_j^2)(U_j^2-u^2)\,F_j(u)^2,\qquad j=1,2,\\
H_C(u)&=\sum_{i=1}^{4}w_i\bigl[\operatorname{sinc}(5(u-t_i)/16)^6+\operatorname{sinc}(5(u+t_i)/16)^6\bigr].
\end{aligned}
$$

$F_j$ 是偶的整函数，在实轴上取实值，所以在正半轴，$H_j$ 于开框外非正，在框端点为零。这一点不依赖系数取什么值。$\operatorname{sinc}(su\mp k\pi)$ 是 $\operatorname{sinc}(su)$ 的平移，傅里叶支撑仍在 $[-s,s]$ 内；乘上 $\operatorname{sinc}(cu)^3$ 后，支撑在 $[-(s+3c),s+3c]=[-15/16,15/16]$ 内。平方使支撑加倍，乘多项式不扩大支撑，所以 $\widehat H_j$ 的支撑在 $[-15/8,15/8]$ 内；计数窗有 $6\cdot5/16=15/8$。由 $\log5<15/8<\log7$，素数和只含 $n=2,3,4,5$。

方括号里的级数等于 $\sin(su)\,T(su)$，其中 $T(x)=\sum_{|k|\le J_j}(-1)^ka_{j,|k|}/(x-k\pi)$。它在每个固定水平带内按 $|u|^{-1}$ 衰减，于是 $H_j$ 按 $|u|^{-4}$ 衰减，$H_C$ 按 $|u|^{-6}$ 衰减，三个窗都是引理 5 的合格检验函数。[系数与完整复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/4b94fea81ebd0ec7617db0a1d50205585166d23f/experiments/ch39-omega-research/replay/first-two-ordinates-four-prime-power-certificate.py)

计数窗的四个权都为正，指数是偶数，所以它在整个实轴非负。它在 $[0,21.1]$ 上的下界这次直接由球算术给出：把区间分成 $21100$ 个等长小段，逐段取下界，得 $H_C(u)\ge m$，其中 $m>1.00156425$，$3m>3.00469276$。

`CERT` 复算程序用 $256$ 位 Arb/Acb 球算术。梯形和的步长是 $h=1/64$，正半轴截于 $R=4000$（第一定位窗与计数窗）和 $R=8000$（第二定位窗）。误差控制与 C.14.3 相同：素数项并入梯形和，没有混叠误差；伽马项移线到 $|\operatorname{Im}z|=1/4$，混叠因子是 $1/(e^{32\pi}-1)$。$R$ 以外的包络来自 $T$：当 $|x|\ge X_0>J_j\pi$ 时，把每一项展成 $k\pi/x$ 的几何级数，得 $|xT(x)|\le C_T$，其中 $C_T$ 由系数的前 $30$ 个偶次矩与一个余项给出。于是实轴上 $|H_j(u)|\le C_T^2s^{-2}c^{-6}u^{-4}$，带边上再乘一个有界因子。

| 检验和 | 外包区间 |
| --- | --- |
| $S(H_1)$ | $[9.96606,9.96627]\times10^{-18}$ |
| $S(H_2)$ | $[1.20265,1.21728]\times10^{-20}$ |
| $S(H_C)$ | $[2.06018603,2.06018604]$ |

两个定位和都为正，计数和小于 $3m$。所以三个窗的半带宽都是 $15/8<\log7$ 时，同样的认证成立。程序运行时核对进入素数和的素数幂恰为 $2,3,4,5$。系数归一到最大绝对值为 $1$；$(u^2-L_j^2)(U_j^2-u^2)$ 在框上不超过 $1.6\times10^{-14}$，定位和的量级也相应地小。证书仍不使用任何零点的数值。[复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/4b94fea81ebd0ec7617db0a1d50205585166d23f/experiments/ch39-omega-research/replay/first-two-ordinates-four-prime-power-certificate.py)

`NUM` 作为与证书无关的对照，同一程序还能把三个窗直接在 Arb 给出的前 $20000$ 枚正纵标上求和。部分和依次约为 $9.96615\times10^{-18}$、$1.20952\times10^{-20}$ 与 $2.060186035$，都落在上表的区间内。第二个框上，$\gamma_2$ 一项约为 $3.850\times10^{-20}$，其余纵标合计约为 $-2.641\times10^{-20}$，两者绝对值之比约为 $1.46$。

## C.14.5 半带宽的上下界 {#ou-first-two-ordinates-band-lower-bound}

`ARGUED / CERT` 半带宽不能任意小。设 $B<\log5$，$j$ 为 $1$ 或 $2$，$H$ 是满足第 $j$ 个定位窗全部条件的偶窗：满足引理 5 的检验函数条件，在实轴上取实值，傅里叶支撑在 $[-B,B]$ 内，在正半轴于开框 $(L_j,U_j)$ 外非正，在框端点为零。则 $S(H)\le0$。所以两个定位窗的半带宽都至少是 $\log5$：傅里叶支撑留在 $(-\log5,\log5)$ 内、素数和只含 $2,3,4$ 的窗认证不了这两枚纵标中的任何一枚。结论依赖框的宽度，[C.14.6](#ou-first-two-ordinates-box-width-ladder) 把框的半宽放到 $10^{-4}$ 后 $8/5<\log5$ 就够用。证明只用引理 5 的素数一侧，不用任何零点的位置。

两个框的论证相同。记 $(L,U)=(L_j,U_j)$、$q(u)=(u^2-L^2)(U^2-u^2)$、$w=U-L$、$p=-q(i/2)$。$K=H/q$ 是指数型至多为 $B$ 的偶整函数，在 $\pm(L,U)$ 之外非负。令 $c=\max\bigl(0,-\min_{[L,U]}K\bigr)$。取一个实的偶整函数 $\psi_0$：指数型为 $4/5$，在框上不小于 $1$，在实轴上按 $|u|^{-6}$ 衰减；它由复算程序里的 $14$ 个有理系数给出，两个框各用一组。于是 $\widetilde K=K+c\,\psi_0^2$ 在整个实轴非负，指数型至多为 $\max(B,8/5)<\log5$。由 Akhiezer 的分解定理（文献结果，未在本书形式化），$\widetilde K=|F|^2$，其中 $F$ 是平方可积、指数型减半的整函数。把 $F$ 分成在实轴上取实值的两部分 $G$ 与 $J$，再各分成偶部与奇部，得 $\widetilde K=G_e^2+G_o^2+J_e^2+J_o^2$：交叉项是奇函数，而 $\widetilde K$ 是偶函数，所以交叉项为零。四个部分在实轴上的衰减由 $\widetilde K$ 控制；由 Phragmén–Lindelöf 原理（文献结果，未在本书形式化），它们在水平带内同样衰减。所以每个 $qG_\bullet^2$ 仍是引理 5 的检验函数，傅里叶支撑仍在 $(-\log5,\log5)$ 内。

设 $F$ 在实轴上取实值，是偶函数或奇函数，且 $qF^2$ 是这样的检验函数。引理 5 给出

$$
\mathcal Q(F):=-S(qF^2)=p\,F(i/2)^2+\frac1{4\pi}\int_{\mathbb R}W(r)F(r)^2\,dr,\qquad W=-qV,
$$

其中 $V(r)=D(r)-2\sum_{n=2,3,4}\Lambda(n)n^{-1/2}\cos(r\log n)$，$D(r)=\operatorname{Re}\dfrac{\Gamma'}{\Gamma}\bigl(\tfrac14+\tfrac{ir}2\bigr)-\log\pi$ 是公式里的伽马项。素数和只有这三项，正是因为支撑在 $(-\log5,\log5)$ 内。由 $H=q\widetilde K-c\,q\psi_0^2$ 与线性，

$$
S(H)=-\mathcal Q_\Sigma+c\,\mathcal Q(\psi_0),\qquad
\mathcal Q_\Sigma=\mathcal Q(G_e)+\mathcal Q(G_o)+\mathcal Q(J_e)+\mathcal Q(J_o).
$$

关键是 $\mathcal Q$ 在这类函数上非负，并且控制框内的点值：存在常数 $\mu_0,\mu_1$，使 $\mathcal Q_\Sigma\ge0$，且在框内 $G^2+J^2\le\mu_0\mathcal Q_\Sigma$、$G'^2+J'^2\le\mu_1\mathcal Q_\Sigma$。原因是 $|r|\ge256$ 时 $V$ 为正，$W(r)/4\pi$ 不小于 $r^4$ 的一个正倍数。把这一段换成它的下界后，得到的下方二次型在 Paley–Wiener 空间上有界，偶奇两个扇区互不耦合。程序在球贝塞尔函数给出的标准正交基上取每个扇区的前 $185$ 个基函数，用球算术证明截面矩阵正定，截面之外的部分用显式的尾界控制，由此算出 $\mu_0,\mu_1$。于是框内 $|\widetilde K'|\le2\sqrt{\mu_0\mu_1}\,\mathcal Q_\Sigma$。若 $c>0$，$K$ 在框内某点取值 $-c$，该点到较近端点的距离不超过 $w/2$，而端点处 $K\ge0$。记 $\Phi_1=\sup_{[L,U]}|(\psi_0^2)'|$，由中值定理 $c\le\tfrac w2\bigl(2\sqrt{\mu_0\mu_1}\,\mathcal Q_\Sigma+c\,\Phi_1\bigr)$。当 $\tfrac w2\Phi_1<1$ 时解出 $c$ 并代回上式，

$$
S(H)\le-\mathcal Q_\Sigma\left[1-\frac{w\sqrt{\mu_0\mu_1}\,\max(\mathcal Q(\psi_0),0)}{1-\tfrac w2\Phi_1}\right].
$$

所以只要

$$
w\sqrt{\mu_0\mu_1}\,\max(\mathcal Q(\psi_0),0)<1-\tfrac w2\Phi_1,
$$

就有 $S(H)\le0$。

数值输入都由精确有理数与球算术常数算出。对第二个框，程序得到 $\mu_0<6.52\times10^{6}$、$\mu_1<2.31\times10^{6}$、$\Phi_1<4.77\times10^{6}$ 与 $\mathcal Q(\psi_0)<9.03\times10^{-4}$，不等式左边小于 $2.10\times10^{-5}$，右边大于 $0.9856$。对第一个框，程序得到 $\mu_0<1.07\times10^{10}$、$\mu_1<2.59\times10^{9}$、$\Phi_1<2.06\times10^{5}$ 与 $\mathcal Q(\psi_0)<2.92\times10^{-6}$，左边小于 $9.17\times10^{-5}$，右边大于 $0.9993$。在第二个框上，把框放宽到 $(21.01,21.03)$ 或去掉 $p\,F(i/2)^2$ 一项，程序都在截面矩阵正定这一步拒绝，说明证书确实依赖框宽与这一项。[完整证明](https://github.com/the-omega-institute/trureturing-experiments/blob/4b94fea81ebd0ec7617db0a1d50205585166d23f/experiments/ch39-omega-research/replay/first-two-ordinates-log5-obstruction.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/4b94fea81ebd0ec7617db0a1d50205585166d23f/experiments/ch39-omega-research/replay/first-two-ordinates-log5-obstruction-certificate.py)

这个论证用到 $B<\log5$ 的地方是素数和只含 $2,3,4$。上面的写法还让 $\psi_0$ 的指数型严格小于 $\tfrac12\log5$，这样 $\widetilde K$ 的指数型达不到 $\log5$，不必讨论 $n=5$ 处的边界项；下一段说明这一项本来就是零。另一条路线不用素数一侧，改用零点纵标的间隔与 Bernstein 不等式，它只能在 $B\le1121/1000$ 时对第二个框得到同一结论。[零点间隔路线的证明](https://github.com/the-omega-institute/trureturing-experiments/blob/6353fa00efb2e4e9ee60f5d7141c8c44ba0048f7/experiments/ch39-omega-research/replay/first-two-ordinates-band-lower-bound.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/6353fa00efb2e4e9ee60f5d7141c8c44ba0048f7/experiments/ch39-omega-research/replay/first-two-ordinates-band-lower-bound-certificate.py)

`ARGUED / CERT` 同一证法推过 $\log5$。设 $B_0$ 对第二个框取 $3731/2000$，对第一个框取 $8831/5000$。两个数都在 $\log5$ 与 $\log7$ 之间，而 $\Lambda(6)=0$，所以素数和多出的只有 $n=5$ 一项。把 $V$ 里的求和换成 $n=2,3,4,5$，$\psi_0$ 的指数型 $\tau_0$ 取成满足 $2\tau_0\le B_0$ 的值（第二个框 $9/10$，第一个框 $17/20$），其余步骤不变。$\widehat{qF^2}$ 连续，在支撑的端点处为零，所以支撑恰好到达某个 $\log n$ 时那一项不出现，条件可以写成 $B\le B_0$，端点包括在内。结论是：在第二个框上，半带宽不超过 $3731/2000=1.8655$ 的定位窗不存在；在第一个框上，半带宽不超过 $8831/5000=1.7662$ 的定位窗不存在。程序判定的不等式里，左边分别小于 $0.675$ 与 $0.485$，右边都大于 $0.9999998$。取 $B_0=\log5$ 时，同一个程序重做上面的结论，并补上端点 $B=\log5$。证明引用的整函数定理（Paley–Wiener 定理、Akhiezer 分解、半平面上的 Phragmén–Lindelöf 原理、Bernstein 椭圆上的切比雪夫系数界）是文献结果，未在本书形式化。[完整证明](https://github.com/the-omega-institute/trureturing-experiments/blob/436f0e8bd1dd18bdd92c7be035f415b3b9a1cf9e/experiments/ch39-omega-research/replay/first-two-ordinates-band-obstruction.md) · [换参数后的运行](https://github.com/the-omega-institute/trureturing-experiments/blob/436f0e8bd1dd18bdd92c7be035f415b3b9a1cf9e/experiments/ch39-omega-research/replay/first-two-ordinates-band-obstruction-supplement.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/436f0e8bd1dd18bdd92c7be035f415b3b9a1cf9e/experiments/ch39-omega-research/replay/first-two-ordinates-band-obstruction-certificate.py)

`CERT` 另一侧也能收紧。取 $\tau=B/2$，$q(u)=(u^2-L_j^2)(U_j^2-u^2)$，

$$
H(u)=q(u)\,G(\tau u)^2,\qquad G(v)=\int_{-1}^{1}g(x)e^{ivx}\,dx ,
$$

其中 $g$ 是被 $(1-x^2)^2$ 整除的实系数偶多项式，次数 $602$，系数是复算程序列出的有理数。$g$ 在 $\pm1$ 处的二重零点使 $G$ 在每个水平带内按 $\lvert v\rvert^{-3}$ 衰减，所以 $H$ 是偶的整函数，满足 Guinand–Weil 公式的条件。$\widehat H$ 是两个多项式片段的卷积，支撑在 $[-B,B]$ 内。在正半轴，$H$ 于开框外非正，在框端点为零。公式的每一项因此化成有限个精确有理系数与一列积分矩的乘积和，不需要截断。第二个框取 $B=747/400=1.8675$，第一个框取 $B=17683/10000=1.7683$，两者都在 $\log5$ 与 $\log7$ 之间，素数和只含 $2,3,4,5$。程序用 $3000$ 位球算术得到 $S(H)\in[1.5242209277,1.5242209278]\times10^{-24}$ 与 $S(H)\in[8.8147188146,8.8147188147]\times10^{-21}$，两者都为正，所以两个开框内各至少有一枚纵标。配上 C.14.6 里 A 组半带宽为 $8/5$ 的计数窗，$(0,21.1]$ 内按重数至多有两枚纵标，所以两个框内各恰有一枚，三个窗的半带宽都不超过 $747/400$。去掉 $n=5$ 一项，或把框移到不含纵标的位置，程序都拒绝。证书不使用任何零点的数值。[完整证明](https://github.com/the-omega-institute/trureturing-experiments/blob/436f0e8bd1dd18bdd92c7be035f415b3b9a1cf9e/experiments/ch39-omega-research/replay/first-two-ordinates-fourier-locator.md) · [系数与完整复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/436f0e8bd1dd18bdd92c7be035f415b3b9a1cf9e/experiments/ch39-omega-research/replay/first-two-ordinates-fourier-locator-certificate.py)

`NUM` 对形如 $H=qF^2$ 的窗，其中 $F$ 是指数型 $B/2$ 的实整函数、$F^2$ 是偶函数，$S(H)>0$ 等价于

$$
\lambda(F)=\frac{q(\gamma_2)F(\gamma_2)^2}{\sum_{k\ne2}|q(\gamma_k)|F(\gamma_k)^2}>1 ,
$$

求和取遍其余正纵标；第一个框把 $\gamma_2$ 换成 $\gamma_1$。在上面这类 $g$ 张成的 $K$ 维空间里，$\lambda$ 的最大值可以从素数一侧的设计矩阵直接算出，只用到 $\gamma_j$ 的数值。

| 框 | $B$ | $K=150$ | $K=200$ | $K=300$ |
| --- | --- | --- | --- | --- |
| 第二个 | $1.8674$ |  |  | $0.99248$ |
| 第二个 | $1.8675$ | $0.99527$ | $0.99838$ | $1.00003$ |
| 第二个 | $1.868$ | $1.03365$ | $1.03687$ |  |
| 第一个 | $1.768$ |  | $0.97608$ |  |
| 第一个 | $1.7682$ |  |  | $0.99306$ |
| 第一个 | $1.7683$ |  |  | $1.00067$ |

表怎么读：每行一个框和一个半带宽，后三列是 $K$ 个基函数时 $\lambda$ 的最大值；大于 $1$ 表示这个空间里有 $S(H)>0$ 的定位窗。$K$ 从 $150$ 加到 $300$，第二个框 $B=1.8675$ 一行的增量逐次缩小（$K=250$ 时为 $0.99966$）。按这组数值，这一类窗里第二定位窗的分界约为 $1.86750$，第一定位窗的约为 $1.76829$，都在上面两个证书的半带宽以下不到 $10^{-4}$。$F$ 取奇函数时，这两个半带宽上 $K=100$ 的最大值不到 $0.02$；采样级数族在 $8/5<\log5$ 时的比值比 $1$ 小七个数量级。这些数不是证明：有限维空间只给出上确界的下估计，积分矩没有误差界，纵标取的是数值近似。[设计程序](https://github.com/the-omega-institute/trureturing-experiments/blob/436f0e8bd1dd18bdd92c7be035f415b3b9a1cf9e/experiments/ch39-omega-research/replay/first-two-ordinates-fourier-locator-design.py) · [采样级数族的程序](https://github.com/the-omega-institute/trureturing-experiments/blob/32ec6d11f9a42d7c59ecec256c9c19b7063da476/experiments/ch39-omega-research/replay/first-two-ordinates-extremal-ratio.py)

还没有严格结论的范围是：第二个框上 $3731/2000$ 与 $747/400$ 之间，第一个框上 $8831/5000$ 与 $17683/10000$ 之间。见 [@prob-ou-first-two-ordinates-smaller-band]。

## C.14.6 放宽定位框：三个、两个、一个与零个素数幂 {#ou-first-two-ordinates-box-width-ladder}

前面各小节认证的是同样的两个开框，半宽都是 $3\times10^{-9}$。需要多大的半带宽，取决于框有多宽。

`ARGUED` 对开框 $(L,U)$ 记 $m=(L^2+U^2)/2$、$d=(U^2-L^2)/2$，则 $(u^2-L^2)(U^2-u^2)=d^2-(u^2-m)^2$。设 $F$ 是指数型不超过 $B/2$ 的整函数，在实轴上取实值，$F^2$ 是偶函数，并且 $H=(u^2-L^2)(U^2-u^2)F^2$ 满足引理 5 的检验函数条件；这个条件只涉及 $F$ 的衰减，与 $L,U$ 无关。对正纵标按重数求和，

$$
S(H)=d^2\sum_{\gamma>0}F(\gamma)^2-\sum_{\gamma>0}(\gamma^2-m)^2F(\gamma)^2 .
$$

所以 $S(H)>0$ 等价于

$$
\frac{\sum_{\gamma>0}(\gamma^2-m)^2F(\gamma)^2}{\sum_{\gamma>0}F(\gamma)^2}<d^2 .
$$

左边只通过 $m$ 依赖于框。记 $\mu_B(m)$ 为它在这类 $F$ 上的下确界。$d^2>\mu_B(m)$ 时这种形状的定位窗存在，$d^2<\mu_B(m)$ 时不存在。$B$ 增大时函数类变大，$\mu_B(m)$ 不增。所以 $d$ 越大，需要的半带宽越小：定位的精度可以换成带宽。左边是各个 $(\gamma^2-m)^2$ 的加权平均，所以 $\mu_B(m)$ 不小于 $m$ 到最近的 $\gamma^2$ 的距离的平方；这一条只是说框里必须有纵标。

`CERT` 下面 A、B、C 三组窗沿用 C.14.4 的形状。定位窗取 $c=11/6000$、$s=B/2-3c$、$J_1=60$、$J_2=100$；计数窗是 $\operatorname{sinc}(Bu/M)^M$ 按步长 $1/2$ 平移后的非负组合，$M=6$。系数都是复算程序列出的精确有理数。符号条件、傅里叶支撑与衰减的论证同 C.14.4。

| 组 | 半带宽 $B$ | 素数和 | 第一个框 | 第二个框 | 计数区间 |
| --- | --- | --- | --- | --- | --- |
| A | $8/5<\log5$ | $2,3,4$ | $(14.1346,14.1348)$ | $(21.0219,21.0221)$ | $(0,21.1]$ |
| B | $11/8<\log4$ | $2,3$ | $(14.12,14.14)$ | $(21.01,21.03)$ | $(0,21.1]$ |
| C | $549/500<\log3$ | $2$ | $(13.5,14.5)$ | $(20,21.1)$ | $(0,21.1]$ |

复算程序用 $256$ 位 Arb/Acb 球算术，误差控制与 C.14.4 相同。梯形和的步长是 $1/32$，A 组的第二定位窗用 $1/64$；正半轴截于 $R=4000$，第二定位窗截于 $R=8000$。$m$ 是 $H_C$ 在计数区间上的下界，由宽 $1/1000$ 的小段逐段给出。

| 组 | $S(H_1)$ | $S(H_2)$ | $S(H_C)$ | $3m$ 的下界 |
| --- | --- | --- | --- | --- |
| A | $[1.62495,1.62535]\times10^{-8}$ | $[9.55927,9.55964]\times10^{-11}$ | $[2.07740252,2.07740253]$ | $3.00431426$ |
| B | $[2.18929,2.18930]\times10^{-4}$ | $[3.18292,3.18315]\times10^{-6}$ | $[2.11266435,2.11266436]$ | $3.00501878$ |
| C | $[1.47651,1.47653]$ | $[1.10154,1.10200]\times10^{-2}$ | $[2.27051039,2.27051040]$ | $3.00507869$ |

每一组的两个定位和都为正，计数和都小于 $3m$，两个框都在计数区间内，所以各自证明：$(0,21.1]$ 内按重数恰有两枚纵标，两个框内各一枚。公式里只留 $n=2$ 一项，就能把首两枚纵标各定在一个长度不超过 $1.1$ 的区间内；添上 $n=3$ 定到 $\pm10^{-2}$，再添上 $n=4$ 定到 $\pm10^{-4}$。程序运行时核对进入素数和的素数幂恰为表中所列。证书不使用任何零点的数值。[系数与完整复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/4b94fea81ebd0ec7617db0a1d50205585166d23f/experiments/ch39-omega-research/replay/first-two-ordinates-box-width-ladder-certificate.py)

`ARGUED / CERT` D 组的素数和是空的：四个窗的半带宽都不超过 $693/1000<\log2$，公式右边只剩 $H(i/2)$ 与伽马项。这一组只用一个定位窗，第二枚纵标靠计数夹出。记 $N(X)$ 为 $(0,X]$ 内按重数计的纵标个数。

- **上计数。** 偶窗 $H$ 在实轴非负，在 $[0,X]$ 上不小于 $m>0$，则 $S(H)\ge m\,N(X)$。所以 $S(H)<(n+1)m$ 给出 $N(X)\le n$。窗的形状同上面的计数窗，$M=4$。
- **下计数。** 取 $H_L(u)=(X^2-u^2)\,w\,[g(u-t)+g(u+t)]$，其中 $g(u)=\operatorname{sinc}(c_1u)^4\operatorname{sinc}(c_2u)^2$，$w>0$，$4c_1+2c_2=B$。因为 $g\ge0$，$H_L$ 在 $[X,\infty)$ 上非正，于是 $S(H_L)\le N(X)\,M_L$，其中 $M_L=\max_{[0,X]}H_L\ge H_L(X)=0$。所以 $S(H_L)>M_L$ 给出 $N(X)\ge2$。$H_L$ 是偶的整函数，在实轴上取实值，傅里叶支撑在 $[-B,B]$ 内，在每个固定水平带内按 $|u|^{-4}$ 衰减，满足引理 5 的检验函数条件。

| 窗 | 数据 | 认证的不等式 | 结论 |
| --- | --- | --- | --- |
| 定位窗 $H_1$ | 框 $(12,15.5)$，$B=69/100$，$J_1=60$ | $S(H_1)\in[98.7868,98.8592]$ | $(12,15.5)$ 内至少一枚 |
| 上计数窗 | $X=18$，$B=693/1000$ | $S(H)\in[1.898612849,1.898613012]$，$2m>2.00361687$ | $N(18)\le1$ |
| 上计数窗 | $X=22.7$，$B=693/1000$ | $S(H)\in[2.944524574,2.944524701]$，$3m>3.00532727$ | $N(22.7)\le2$ |
| 下计数窗 $H_L$ | $X=22.7$，$t=65/4$，$c_2=1/500$，$B=693/1000$ | $S(H_L)\in[1.028852635,1.028880186]$，$M_L<1.00011173$ | $N(22.7)\ge2$ |

表怎么读：每行一个窗，第三列是程序用球算术认证的数值，第四列是由它推出的结论。四个窗的梯形和步长都是 $1/32$，截于 $R=4000$；$m$ 与 $M_L$ 由宽 $1/1000$ 的小段逐段给出。四行合起来：$(0,18]$ 内按重数恰有一枚纵标，它在 $(12,15.5)$ 内；$(18,22.7]$ 内按重数恰有一枚。所以不用任何素数，就能把首两枚纵标分开并各定在一个区间内，两枚都是单的；代价是区间长度为 $3.5$ 与 $4.7$。C.14.5 的下界是对半宽 $3\times10^{-9}$ 的框说的，与这里不冲突。空素数和时两个区间各能缩到多窄，以及给定两个框时半带宽的下确界，见 [@prob-ou-first-two-ordinates-smaller-band]。
