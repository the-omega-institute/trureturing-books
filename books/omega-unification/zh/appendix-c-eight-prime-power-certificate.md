# C.14 用八个素数幂标定首两枚正纵标 {#sec-ou-appc-eight-prime-power-certificate}

[@ex-ou-first-two-ordinates-prime-certificate] 用半带宽 $68/25$ 的三个窗标定了首两枚正纵标，素数和用到九个素数幂，最大的是 $13$。那里的最后一行还表明，只把第二定位窗的半带宽改成 $2.56$ 而保留多项式，定位和变为负。本节换一组多项式，在半带宽 $64/25<\log13$ 下完成同样的认证，素数和只含 $2,3,4,5,7,8,9,11$。记号 $S(H)$、$D$、$\widehat H$、两个开框 $(L_j,U_j)$ 与 Guinand–Weil 公式都沿用该算例，对 [@thm-ou-ch03-imported-rh] 的依赖也相同。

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

定位和的量级是 $10^{173}$，误差半径约为 $10^{166}$；计数和与 $3m$ 相差约 $1.0$。半带宽还能降到多低没有定论，见 [@prob-ou-first-two-ordinates-smaller-band]。
