# C.14 用八个素数幂标定首两枚正纵标 {#sec-ou-appc-eight-prime-power-certificate}

[@ex-ou-first-two-ordinates-prime-certificate] 用半带宽 $68/25$ 的三个窗标定了首两枚正纵标，素数和用到九个素数幂，最大的是 $13$。那里的最后一行还表明，只把第二定位窗的半带宽改成 $2.56$ 而保留多项式，定位和变为负。本节换一组多项式，在半带宽 $64/25<\log13$ 下完成同样的认证，素数和只含 $2,3,4,5,7,8,9,11$。[C.14.3](#ou-five-prime-power-certificate) 再把核换成几个宽度的乘积，把半带宽降到 $41/20<\log8$，素数和只剩五个素数幂。[C.14.4](#ou-four-prime-power-certificate) 改用采样级数作定位窗，把半带宽降到 $15/8<\log7$，素数和只剩 $2,3,4,5$。[C.14.5](#ou-first-two-ordinates-band-lower-bound) 证明半带宽不超过 $0.802$ 时这种认证不可能，所以第二定位窗的支撑必须越过 $\log2$。记号 $S(H)$、$D$、$\widehat H$、两个开框 $(L_j,U_j)$ 与 Guinand–Weil 公式都沿用该算例，对 [@thm-ou-ch03-imported-rh] 的依赖也相同。

## C.14.1 窗、支撑与计数下界 {#ou-eight-prime-power-windows}

`ARGUED` 令 $r_{j,1},\dots,r_{j,26}$（$j=1,2$）为复算程序列出的 $52$ 个精确十进制有理数，并定义

$$
\begin{aligned}
H_j(u)&=P_j(u^2)\operatorname{sinc}(8u/375)^{120},\qquad j=1,2,\\
P_j(y)&=(y-L_j^2)(U_j^2-y)\prod_{k=1}^{26}(y-r_{j,k})^2,\\
H_C(u)&=\sum_{j=-23}^{23}\operatorname{sinc}(8(u-j)/25)^8 .
\end{aligned}
$$

$P_j$ 关于 $y$ 的次数为 $54$。在正半轴，$H_j$ 于开框外非正，在框端点为零，因为其余因子都是平方或偶次幂。这一点不依赖 $r_{j,k}$ 取什么值。三个窗都是偶的整函数，在实轴上取实值，并在每个固定水平带内至少按 $|u|^{-8}$ 衰减，满足该算例所引引理 5 的检验函数条件。[设计根与完整复算程序](../assets/first-two-ordinates-eight-prime-power-certificate.py)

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

两个定位和都为正，计数和小于 $3m$。所以三个窗的半带宽都是 $64/25<\log13$ 时，$(0,21.1]$ 内按解析重数仍恰有两枚零点，两个开框各占一重。证书不使用任何零点的数值：设计根只用来压低框外的贡献，证明只把它们当作多项式系数。用 Python 与 python-flint 0.9.0 运行所链接的程序即可复算。[复算程序](../assets/first-two-ordinates-eight-prime-power-certificate.py) · [python-flint 0.9.0](https://pypi.org/project/python-flint/0.9.0/)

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

每个 $M_i$ 都是偶数，所以符号条件与 C.14.1 相同：在正半轴，$H_j$ 于开框外非正，在框端点为零。乘积的傅里叶变换是各因子变换的卷积，支撑相加，落在 $[-\sum_ic_iM_i,\sum_ic_iM_i]$ 内；计数窗有 $6\cdot41/120=41/20$。所以三个 $\widehat H$ 的支撑都在 $[-41/20,41/20]$ 内，而 $\log7<41/20<\log8$，素数和只含 $n=2,3,4,5,7$。$P_j$ 关于 $y$ 的次数是 $456$，核的指数之和是 $916$，于是 $H_j$ 在每个固定水平带内按 $|u|^{-4}$ 衰减，$H_C$ 按 $|u|^{-6}$ 衰减。引理 5 只要求衰减指数大于 $1$，三个窗仍是合格的检验函数。[设计根、核的宽度与完整复算程序](../assets/first-two-ordinates-five-prime-power-certificate.py)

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

两个定位和都为正，计数和小于 $3m$。所以三个窗的半带宽都是 $41/20<\log8$ 时，同样的认证成立。程序运行时核对进入素数和的素数幂恰为 $2,3,4,5,7$。同一程序的另一组设计表明，C.14.1 的单宽度窗族本身也能越过 $\log11$：取 $\operatorname{sinc}(239u/40000)^{400}$ 与 $92$ 个二重设计根，半带宽为 $239/100$，素数和含 $2,3,4,5,7,8,9$，三个检验和满足 $S(H_1)\in[1.92917,1.92919]\times10^{797}$、$S(H_2)\in[3.63267,3.63468]\times10^{793}$、$S(H_C)\in[10.68112759,10.68112761]$，计数阈值为 $3m>11.41380674$。[复算程序](../assets/first-two-ordinates-five-prime-power-certificate.py)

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

方括号里的级数等于 $\sin(su)\,T(su)$，其中 $T(x)=\sum_{|k|\le J_j}(-1)^ka_{j,|k|}/(x-k\pi)$。它在每个固定水平带内按 $|u|^{-1}$ 衰减，于是 $H_j$ 按 $|u|^{-4}$ 衰减，$H_C$ 按 $|u|^{-6}$ 衰减，三个窗都是引理 5 的合格检验函数。[系数与完整复算程序](../assets/first-two-ordinates-four-prime-power-certificate.py)

计数窗的四个权都为正，指数是偶数，所以它在整个实轴非负。它在 $[0,21.1]$ 上的下界这次直接由球算术给出：把区间分成 $21100$ 个等长小段，逐段取下界，得 $H_C(u)\ge m$，其中 $m>1.00156425$，$3m>3.00469276$。

`CERT` 复算程序用 $256$ 位 Arb/Acb 球算术。梯形和的步长是 $h=1/64$，正半轴截于 $R=4000$（第一定位窗与计数窗）和 $R=8000$（第二定位窗）。误差控制与 C.14.3 相同：素数项并入梯形和，没有混叠误差；伽马项移线到 $|\operatorname{Im}z|=1/4$，混叠因子是 $1/(e^{32\pi}-1)$。$R$ 以外的包络来自 $T$：当 $|x|\ge X_0>J_j\pi$ 时，把每一项展成 $k\pi/x$ 的几何级数，得 $|xT(x)|\le C_T$，其中 $C_T$ 由系数的前 $30$ 个偶次矩与一个余项给出。于是实轴上 $|H_j(u)|\le C_T^2s^{-2}c^{-6}u^{-4}$，带边上再乘一个有界因子。

| 检验和 | 外包区间 |
| --- | --- |
| $S(H_1)$ | $[9.96606,9.96627]\times10^{-18}$ |
| $S(H_2)$ | $[1.20265,1.21728]\times10^{-20}$ |
| $S(H_C)$ | $[2.06018603,2.06018604]$ |

两个定位和都为正，计数和小于 $3m$。所以三个窗的半带宽都是 $15/8<\log7$ 时，同样的认证成立。程序运行时核对进入素数和的素数幂恰为 $2,3,4,5$。系数归一到最大绝对值为 $1$；$(u^2-L_j^2)(U_j^2-u^2)$ 在框上不超过 $1.6\times10^{-14}$，定位和的量级也相应地小。证书仍不使用任何零点的数值。[复算程序](../assets/first-two-ordinates-four-prime-power-certificate.py)

`NUM` 作为与证书无关的对照，同一程序还能把三个窗直接在 Arb 给出的前 $20000$ 枚正纵标上求和。部分和依次约为 $9.96615\times10^{-18}$、$1.20952\times10^{-20}$ 与 $2.060186035$，都落在上表的区间内。第二个框上，$\gamma_2$ 一项约为 $3.850\times10^{-20}$，其余纵标合计约为 $-2.641\times10^{-20}$，两者绝对值之比约为 $1.46$。

## C.14.5 半带宽的一个下界 {#ou-first-two-ordinates-band-lower-bound}

`ARGUED / CERT` 半带宽不能任意小。设 $B\le0.802$，$H$ 是满足第二定位窗全部条件的偶窗：满足引理 5 的检验函数条件，在实轴上取实值，傅里叶支撑在 $[-B,B]$ 内，在正半轴于开框 $(L_2,U_2)$ 外非正，在框端点为零。则 $S(H)\le0$，这个半带宽无法认证第二枚纵标。因为 $0.802>\log2$，第二定位窗的傅里叶支撑必须越过 $\log2$：公式里 $n=2$ 的素数项不能靠支撑条件去掉。

记 $q(u)=(u^2-L_2^2)(U_2^2-u^2)$、$w=U_2-L_2$。$K=H/q$ 是指数型至多为 $B$ 的偶整函数，在两个框 $\pm(L_2,U_2)$ 之外非负。去掉 $\pm\gamma_2$ 后，零点纵标在 $-\gamma_1$ 与 $\gamma_1$ 之间、$\gamma_1$ 与 $\gamma_3$ 之间各留下一段空隙。为了补上它们，取 $a=7$、$b=39/2$、$\varepsilon=1/1600$，令

$$
\Theta(u)=u^2(u^2-a^2)^2(u^2-b^2)^2\operatorname{sinc}(\varepsilon u)^6 .
$$

$\Theta$ 在实轴非负，指数型为 $6\varepsilon$，在 $0,\pm a,\pm b$ 处为零，当 $|u|\ge b$ 时不超过 $\varepsilon^{-6}u^4$。令 $K_\Theta=K\Theta$、$B_\Theta=B+6\varepsilon$。由引理 5 的衰减条件，$K_\Theta$ 在实轴上有界可积；它的指数型至多为 $B_\Theta$，在两个框之外非负。令 $\eta=\sup_{\mathbb R}|K_\Theta|$。由 Bernstein 不等式 $|K_\Theta'|\le B_\Theta\eta$，而 $K_\Theta$ 在框端点非负，所以框内 $K_\Theta\ge-wB_\Theta\eta$。取框中点 $m_2$ 与 $c_0=1.000001$，令 $\varphi(u)=c_0[\operatorname{sinc}(B_\Theta(u-m_2)/4)^4+\operatorname{sinc}(B_\Theta(u+m_2)/4)^4]$。它非负，指数型为 $B_\Theta$，在两个框上不小于 $1$，所以 $\widetilde K=K_\Theta+wB_\Theta\eta\varphi$ 在整个实轴非负。由 Akhiezer 的分解定理（文献结果，未在本书形式化），$\widetilde K=|F|^2$，其中 $F$ 是平方可积、指数型至多为 $B_\Theta/2$ 的整函数。

令 $\Lambda$ 为除 $\pm\gamma_2$ 外的全体零点纵标再添上 $0,\pm a,\pm b$，$\delta$ 为其相邻点间隔的一个上界，$w_\lambda\le\delta$ 为各点的 Voronoi 胞长。在每个胞的两半上用 Wirtinger 不等式，再用 $\|F'\|_2\le(B_\Theta/2)\|F\|_2$，得 $(1-\delta B_\Theta/2\pi)^2\|F\|_2^2\le\sum_{\lambda\in\Lambda}w_\lambda|F(\lambda)|^2$。又有 $|F(x)|^2\le(B_\Theta/2\pi)\|F\|_2^2$。记 $A'=(B_\Theta/2\pi)(1-\delta B_\Theta/2\pi)^{-2}$ 与 $\Phi=\sum_{\lambda\in\Lambda}w_\lambda\varphi(\lambda)$。因为 $K_\Theta\ge-wB_\Theta\eta$ 且 $wB_\Theta<1$，有 $\eta=\sup K_\Theta\le\sup\widetilde K\le A'\sum_{\lambda\in\Lambda}w_\lambda\widetilde K(\lambda)$。添上的五个点处 $K_\Theta=0$，其余的点都在框外，那里 $K_\Theta\ge0$。再用 $w_\lambda\le\delta$ 与偶性，得

$$
\eta\,(1-A'wB_\Theta\Phi)\le2A'\delta\sum_{k\ne2}K(\gamma_k)\Theta(\gamma_k).
$$

另一方面，$\gamma_2$ 在框内，其余正纵标都在框外，那里 $q<0$ 而 $K\ge0$。记 $q_{\max}$ 为 $q$ 在框上的最大值，$\Theta_{\min}$ 为 $\Theta$ 在框上的最小值，$\rho$ 为 $\Theta/|q|$ 在其余正纵标上的一个上界。则 $K(\gamma_2)\le\eta/\Theta_{\min}$，而 $k\ne2$ 时 $|q(\gamma_k)|K(\gamma_k)\ge K(\gamma_k)\Theta(\gamma_k)/\rho$，于是 $S(H)\le q_{\max}\eta/\Theta_{\min}-\rho^{-1}\sum_{k\ne2}K(\gamma_k)\Theta(\gamma_k)$。所以只要

$$
q_{\max}\cdot2A'\delta\rho\le\Theta_{\min}\,(1-A'wB_\Theta\Phi),
$$

就有 $S(H)\le0$。

数值输入如下。由 C.14.2 的证书，$(0,21.1]$ 内只有 $\gamma_1,\gamma_2$，所以其余正纵标都在第一个框与 $[21.1,\infty)$ 的并集内，$\rho$ 取 $\Theta/|q|$ 在这个并集上的上界：$[21.1,6400]$ 按宽 $1/20$ 的小段用球算术取界，$6400$ 以外用 $\Theta\le u^{10}(\varepsilon u)^{-6}$ 与 $|q|\ge u^4(1-U_2^2/u^2)^2$，得 $\rho<1.6782\times10^{19}$。另有 $\Theta_{\min}>2.594\times10^{11}$ 与 $q_{\max}<1.6\times10^{-14}$。$\Lambda$ 在正半轴上最低的四个间隔依次不超过 $7$、$7.135$、$5.366$、$5.6$。Hardy 的 $Z$ 函数在 $[21.1,1020000]$ 上步长 $1/4$ 的格点处有 $1718425$ 次由球算术判定的变号，相邻两次相距不到 $5.75$，最后一次在高度 $1019999.6$ 以上。更高处的间隔用零点计数界 $|N(T)-F(T)|<0.137\log T+0.443\log\log T+4.350$（$T\ge200$，$F(T)=\tfrac{T}{2\pi}\log\tfrac{T}{2\pi}-\tfrac{T}{2\pi}+\tfrac78$；Backlund 1918，文献结果，未在本书形式化）控制：左端点不低于 $1019999.6$、长为 $389/50$ 的区间必含零点纵标。于是可取 $\delta=389/50$。胞长不超过 $\delta$，而 $\varphi$ 不超过两个单峰函数 $c_0\min\{1,(4/(B_\Theta|u\mp m_2|))^4\}$ 之和，所以 $\Phi\le2c_0(2\delta+32/(3B_\Theta))<57.6$。$B=0.802$ 时 $\delta B_\Theta/2\pi<0.99771$，$A'<24246$，不等式左边小于 $1.01\times10^{11}$，右边大于 $2.57\times10^{11}$。[复算程序](../assets/first-two-ordinates-band-lower-bound-certificate.py)

这个论证要求 $\delta B_\Theta<2\pi$。$\delta$ 受两处限制。低处的空隙可以靠给 $\Theta$ 添零点补上，但每添一对零点，$\Theta$ 的次数加四，$\rho/\Theta_{\min}$ 随之变大，而不等式的余量只有 $q_{\max}^{-1}$ 那么多。高处的间隔由零点计数界控制，在高度 $10^6$ 附近它只能给出 $389/50$。$0.802$ 与 $15/8$ 之间没有结论，见 [@prob-ou-first-two-ordinates-smaller-band]。
