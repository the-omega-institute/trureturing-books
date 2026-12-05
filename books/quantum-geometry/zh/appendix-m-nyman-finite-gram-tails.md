# 有限 Gram 尾部与遗漏单元修复 {#sec-appm-nyman-finite-gram-tails}

[八函数方向](appendix-m-nyman-direction-certificates.md#sec-appm-nyman-k8-direction-certificate)提供公共记号与首个可逆截止的构造。这里沿用该页的 $P_k,R_k,K,S_8,H_8^\pm$，将九函数的有限峰值与无限尾部、十函数的遗漏单元修复放在同一条论证中：先完整重算中点，再判断失败的是充分预算还是实际方向误差。以下均为手工推导，未形式化。

## 九函数空间：有限峰值与无限尾部 {#sec-appm-nyman-k9-finite-tail}

**先重算中点，再控制所有截止（手工推导，未形式化）。** 第九个函数把余数周期增至 $2520$，但约分后的分母只增加 $1+x^3+x^6$。下面证明同一个有理中点在每个整数 $M\ge9$ 上给出小于 $17659/20000$ 的实际方向平方误差。有限预算的最大值出现在 $M=12$，所以首截止成功不能代替中间截止的比较。

沿用上一节的记号，并定义

$$
\begin{aligned}
F_9(x)&=1+x^3+x^6,&S_9&=S_8F_9,&g_9&=P_{2520}/S_9,\\
Q_{9,k}&=R_kS_9/P_k\quad(2\le k\le9),&
v_j^{(9)}&=((j\bmod k)/k)_{k=2}^9,\\
V_9&=\sum_{j=1}^{2520}v_j^{(9)}x^{j-1}=g_9Q_9,\\
A_M^{(9)}&=\sum_{j=1}^{M-1}\frac{v_j^{(9)}(v_j^{(9)})^{\top}}{j(j+1)},&
A^{(9)}&=A_\infty^{(9)},&\mathsf J_M^{(9)}&=(A_M^{(9)})^{-1},\\
B_9&=\sum_{k=2}^9((k-1)/k)^2=\frac{31001581}{6350400}<\frac{49}{10},&
0&\preceq A^{(9)}-A_M^{(9)}\preceq\frac{B_9}{M}I.
\end{aligned}
$$

因为 $P_9=P_3F_9$，所有商 $S_9/P_k$ 都是多项式。$S_9$ 次数为 $27$，八个 $Q_{9,k}$ 次数均为 $26$，且在 $[0,1]$ 上严格为正。周期求和给出分解式；也可将各分量逐项相乘核对。尾界来自 $\lVert v_j^{(9)}\rVert_2^2\le B_9$ 与 $\sum_{j\ge M}1/[j(j+1)]=1/M$。

首个可逆截止确为 $9$。若 $\sum_{j=1}^8c_jv_j^{(9)}=0$，第九个坐标先给出 $\sum jc_j=0$。其他坐标乘以 $k$ 后便得 $\sum\lfloor j/k\rfloor c_j=0$。按 $k=8,7,\ldots,2$ 下降，依次得到 $c_8=\cdots=c_2=0$，最后 $c_1=0$。正权外积和因而在 $M=9$ 正定，以后也正定；$M<9$ 时秩至多 $M-1<8$。

**次数五十四的中点与共同误差。** 对新增因子取

$$
\begin{aligned}
z_9&=1-F_9/3,&h_9^-&=(1+z_9)/3,&h_9^+&=h_9^-+z_9^2,\\
H_9^-&=H_8^-h_9^-,&H_9^+&=H_8^+h_9^+,&
H_9^-&\le1/S_9\le H_9^+,\\
D_9&=(H_9^+-xH_9^-)/4,&B_9^0&=(H_9^++xH_9^-)/4,\\
b_9&=\int_0^1D_9Q_9\,dx,&\widehat q_9&=\int_0^1B_9^0Q_9\,dx,&
q_9&=\int_0^1Q_9K/S_9\,dx.
\end{aligned}
$$

这里 $0\le z_9\le2/3$，且 $F_9h_9^-=1-z_9^2$、$F_9h_9^+-1=(F_9-1)z_9^2\ge0$，故乘积包络成立。每个中点与半宽的次数均为 $54$，十六个分量被积式次数至多为 $80$。逐项用 $\int_0^1x^n\,dx=1/(n+1)$ 得到全部有理输入；中点没有沿用八函数的值。

锚点积分来自正的 Laplace 表示。具体地，$w_j=\log((j+1)/j)-1/(j+1)=\int_0^1x^{j-1}(1-x)K(x)\,dx$。周期求和用 $(1-x)/(1-x^{2520})=1/P_{2520}$ 消去共同因子，得到 $q_9$。凸性给出 $x^s\le1-s+sx$；另由 $(1-u)^{-(1-s)}\ge1+(1-s)u$ 得 $x^s\ge x[1+(1-s)(1-x)]$。对 $s$ 积分便得 $x/2\le K\le1/2$。因此

$$
e:=q_9-\widehat q_9\in\mathcal C_9
 :=\left\{\int_0^1D_9Q_9\xi\,dx:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\}.
$$

$H_9^+\ge H_9^->0$ 保证 $D_9>0$ 于 $[0,1)$，八个 $b_9$ 分量也严格为正。正性只针对函数值，不要求单项式系数为正。

**有限个 Bernstein 证书覆盖整个正方形。** 写 $Q_9=U_9(1,x,\ldots,x^{26})^{\top}$，定义

$$
\begin{aligned}
\beta_i(x)&=\binom{26}{i}x^i(1-x)^{26-i},&
\mathcal R_{ki}&=\begin{cases}\binom{i}{k}/\binom{26}{k},&k\le i,\\0,&k>i,\end{cases}\\
Z_9&=U_9\mathcal R,&H_M^{(9)}&=Z_9^{\top}\mathsf J_M^{(9)}Z_9,\\
\min_{i,j}(U_9^{\top}\mathsf J_9^{(9)}U_9)_{ij}&=-\frac{62}{5},&
\min_{i,j}(H_9^{(9)})_{ij}&=2,\\
\min_{i,j}(H_M^{(9)})_{ij}&>\frac95\qquad(9\le M\le79).
\end{aligned}
$$

这里后两行是有限有理矩阵乘法的结果，每个整数截止分别比较；不是在 $x,y$ 上取样。因为 $Q_9=Z_9\beta$，而 Bernstein 基函数非负且和为一，所以对应的核在整个 $[0,1]^2$ 上大于 $9/5$。负的单项式系数只表明该充分检验失败，不是负核的见证。

令 $E_M^{(9)}=b_9^{\top}\mathsf J_M^{(9)}b_9$。对上述有限截止，Fubini 给出

$$
\begin{aligned}
E_M^{(9)}-e^{\top}\mathsf J_M^{(9)}e
 &=\int_0^1\!\int_0^1D_9(x)D_9(y)
 Q_9(x)^{\top}\mathsf J_M^{(9)}Q_9(y)
 [1-\xi(x)\xi(y)]\,dx\,dy\\
 &\ge\frac95\left[\left(\int_0^1D_9\,dx\right)^2
                  -\left(\int_0^1D_9\xi\,dx\right)^2\right]\ge0.
\end{aligned}
$$

有界连续核与可积宽度允许交换积分。等号迫使 $\xi$ 对 $D_9(x)\,dx$ 几乎处处为同一常号。因此 $E_M^{(9)}$ 是整个共享集合的精确最大能量，最大向量恰为 $\pm b_9$。这个最大值并不等于未知实际锚误差的能量。

**实际九函数方向与非单调的有限预算。** 为明确证书的使用方，取

$$
\begin{aligned}
\rho_k(t)&=\{1/(kt)\},&Tc&=\sum_{k=1}^9c_k\rho_k,&
a&=(1,1/2,\ldots,1/9)^{\top},\\
Z_0&=[e_k-e_1/k]_{k=2}^9,&
H_0&=\left[\int_0^1\rho_k\rho_l\,dt\right]_{k,l=1}^9,\\
A^{(9)}&=Z_0^{\top}H_0Z_0,&q_9&=Z_0^{\top}H_0e_1,\\
w_*^{(9)}&=T(e_1-Z_0(A^{(9)})^{-1}q_9),&
r_M^{(9)}&=e_1-Z_0\mathsf J_M^{(9)}\widehat q_9,&
y_M^{(9)}&=\mathsf J_M^{(9)}\widehat q_9.
\end{aligned}
$$

函数 $TZ_0$ 在 $t>1$ 为零，在 $1/(j+1)<t<1/j$ 取值 $v_j^{(9)}$，所以 Gram 与锚点恒等式成立。满足 $a^{\top}c=1$ 的系数恰为 $e_1+Z_0z$，对应共同尾部 $1/t$。严格正定性及驻点条件表明 $w_*^{(9)}$ 是这一仿射集合内的唯一极小范数合成方向。方向差在尾部为零，故下式的范数既可取 $L^2(0,1)$，也可取 $L^2(0,\infty)$。

在 $t=1$ 有 $\rho_1(1)=0$，所以这里只在开尾部逐点断言；端点是零测集，不影响上述 $L^2$ 结论。

记 $T_M=A^{(9)}-A_M^{(9)}$，这里的矩阵 $T_M$ 与合成算子 $T$ 不同。直接展开并应用前面的变分分拆，得到

$$
\begin{aligned}
\lVert Tr_M^{(9)}-w_*^{(9)}\rVert_2^2
 &=(e-T_My_M^{(9)})^{\top}(A^{(9)})^{-1}(e-T_My_M^{(9)})\\
 &\le e^{\top}\mathsf J_M^{(9)}e+
       (y_M^{(9)})^{\top}T_My_M^{(9)}\\
 &\le e^{\top}\mathsf J_M^{(9)}e+
       \frac{B_9}{M}\lVert y_M^{(9)}\rVert_2^2.
\end{aligned}
$$

具体地，对任意 $z$，分别用 $2z^{\top}e-z^{\top}A_M^{(9)}z\le e^{\top}\mathsf J_M^{(9)}e$ 与 $-2z^{\top}T_My_M^{(9)}-z^{\top}T_Mz\le(y_M^{(9)})^{\top}T_My_M^{(9)}$，再取上确界；不需交换两个矩阵。对有限范围定义

$$
C_M^{(9)}=E_M^{(9)}+\frac{B_9}{M}\lVert y_M^{(9)}\rVert_2^2
\qquad(9\le M\le79).
$$

所有比较都由已给出的多项式与有限 Gram 和确定。可从 $\mathsf J_9^{(9)}=(A_9^{(9)})^{-1}$ 出发，递推

$$
\mathsf J_{m+1}^{(9)}=\mathsf J_m^{(9)}-
\frac{\mathsf J_m^{(9)}v_m^{(9)}(v_m^{(9)})^{\top}\mathsf J_m^{(9)}}
{m(m+1)+(v_m^{(9)})^{\top}\mathsf J_m^{(9)}v_m^{(9)}}.
$$

分母严格为正。逐项有理积分、求逆及乘法给出下面的严格界：

$$
\begin{aligned}
\frac{31072}{100000}&<E_9^{(9)}<\frac{31073}{100000},\\
\frac{45083}{100000}&<\widehat q_9^{\top}\mathsf J_9^{(9)}\widehat q_9<\frac{45084}{100000},\\
\frac{86719}{100000}&<C_9^{(9)}<\frac{86720}{100000},\\
\frac{88294}{100000}&<C_{12}^{(9)}<\frac{88295}{100000}=\frac{17659}{20000},\\
C_M^{(9)}&<C_{12}^{(9)}\qquad(9\le M\le79,\ M\ne12).
\end{aligned}
$$

最后一行是 $70$ 个分别进行的有理比较；核下界则含 $71$ 个截止。它们可以完全复算，不借助浮点数符号或连续采样。$C_{12}^{(9)}$ 是有限认证预算的唯一最大值；不能据此判断未知实际误差在哪里最大或是否单调。

**一个逆矩阵夹逼处理全部无限尾部。** 令

$$
\begin{aligned}
L_{256}^{(9)}&=(A_{256}^{(9)}+(B_9/256)I)^{-1},&
\mathsf D_{32}&=\mathsf J_{32}^{(9)}-L_{256}^{(9)},\\
L_{256}^{(9)}&\preceq(A^{(9)})^{-1}\preceq\mathsf J_M^{(9)}
 \preceq\mathsf J_{32}^{(9)}\qquad(M\ge32),\\
0&\preceq\Delta_M:=\mathsf J_{32}^{(9)}-\mathsf J_M^{(9)}
 \preceq\mathsf D_{32}.
\end{aligned}
$$

序关系来自 Gram 尾界与正定逆序，不是逐项比较。四个有限有理计算给出

$$
\begin{aligned}
\operatorname{tr}\mathsf D_{32}&<186,&
\widehat q_9^{\top}\mathsf D_{32}\widehat q_9&<\frac{27}{1000},\\
\lVert y_{32}^{(9)}\rVert_2^2&<\left(\frac{22}{25}\right)^2,&
E_{32}^{(9)}&<\frac7{25}.
\end{aligned}
$$

半正定矩阵满足 $\Delta_M^2\preceq(\operatorname{tr}\Delta_M)\Delta_M$，故

$$
\begin{aligned}
\lVert\Delta_M\widehat q_9\rVert_2^2
 &\le(\operatorname{tr}\mathsf D_{32})\widehat q_9^{\top}\mathsf D_{32}\widehat q_9
 <\frac{2511}{500}<\left(\frac94\right)^2,\\
\lVert y_M^{(9)}\rVert_2
 &\le\lVert y_{32}^{(9)}\rVert_2+\lVert\Delta_M\widehat q_9\rVert_2
 <\frac{22}{25}+\frac94=\frac{313}{100}.
\end{aligned}
$$

由有限 $M=32$ 的核证书及逆序，$e^{\top}\mathsf J_M^{(9)}e\le e^{\top}\mathsf J_{32}^{(9)}e\le E_{32}^{(9)}$。于是对每个整数 $M\ge80$，

$$
\begin{aligned}
\lVert Tr_M^{(9)}-w_*^{(9)}\rVert_2^2
 &<\frac7{25}+\frac{49}{10M}\left(\frac{313}{100}\right)^2\\
 &\le\frac{7040481}{8000000}<C_{12}^{(9)}<\frac{17659}{20000}.
\end{aligned}
$$

结合有限范围即得最终的全部截止结论：

$$
\lVert Tr_M^{(9)}-w_*^{(9)}\rVert_2^2
 \le C_{12}^{(9)}<\frac{17659}{20000}<1
 \qquad\text{for every integer }M\ge9.
$$

无限尾部只用一个已证有限核的能量控制，不要求证明所有后续核均为正。这里的改进是固定九函数空间内、重算中点后包含 Gram 尾项的完整误差证书。八函数与九函数的方向、宽度和目标空间均不同，不能把两个常数解释为同一实际误差的单调性。它们都不提供随函数数目增长而趋零的误差序列，不证明 Nyman 稠密性、零点单重性或独立 RH；这些仍需另外的论证。

## 十函数空间：保留一个遗漏单元 {#sec-appm-nyman-k10-retained-cell}

**把尾部的一个方向保留下来（手工推导，未形式化）。** 九函数构造用一个标量上界控制整个 Gram 尾部。增加第十个函数后，同一种预算在 $M=12$ 超过 $1$；这只说明充分估计太粗，不能反推实际误差超过 $1$。下面保持重算后的有理中点不变，只把第一个遗漏余数单元精确保留，就得到每个整数 $M\ge10$ 上小于 $191/200$ 的实际方向平方误差。

**周期不再增长，约分后的分母仍会改变。** 定义

$$
\begin{aligned}
F_{10}(x)&=1-x+x^2-x^3+x^4,&S_{10}&=S_9F_{10},&g_{10}&=P_{2520}/S_{10},\\
Q_{10,k}&=R_kS_{10}/P_k\quad(2\le k\le10),&
v_j^{(10)}&=((j\bmod k)/k)_{k=2}^{10},\\
V_{10}&=\sum_{j=1}^{2520}v_j^{(10)}x^{j-1}=g_{10}Q_{10},\\
A_M^{(10)}&=\sum_{j=1}^{M-1}\frac{v_j^{(10)}(v_j^{(10)})^{\top}}{j(j+1)},&
A^{(10)}&=A_\infty^{(10)},&\mathsf J_M^{(10)}&=(A_M^{(10)})^{-1},\\
B_{10}&=\sum_{k=2}^{10}((k-1)/k)^2=\frac{7229081}{1270080}<\frac{57}{10},&
0&\preceq A^{(10)}-A_M^{(10)}\preceq\frac{B_{10}}M I.
\end{aligned}
$$

由 $P_{10}=P_2P_5F_{10}$ 与 $P_2\mid P_4$，全部商都是多项式。$S_{10}$ 的次数为 $31$，九个 $Q_{10,k}$ 的次数均为 $30$。按周期求和给出上述分解；每个分量也可用有理多项式乘除直接核对。新因子满足

$$
z_{10}=x(1-x)(1+x^2),\qquad
0\le z_{10}\le\frac12,\qquad F_{10}=1-z_{10}\ge\frac12
\quad(0\le x\le1).
$$

因此 $S_{10},Q_{10,k},g_{10}$ 在 $[0,1]$ 上严格为正。首个可逆截止为 $10$：若前九个余数向量的线性组合为零，第十个坐标给出 $\sum_{j=1}^9jc_j=0$；其余坐标给出 $\sum_{j=1}^9\lfloor j/k\rfloor c_j=0$。按 $k=9,\ldots,2$ 下降，先后得到 $c_9=\cdots=c_2=0$，继而 $c_1=0$。故 $A_{10}^{(10)}$ 正定，以后也正定；$M<10$ 时秩至多 $M-1<9$。

**次数六十二的中点与半宽。** 在已给出的乘积 $H_9^\pm$ 上加入

$$
\begin{aligned}
h_{10}^-&=1+z_{10},&h_{10}^+&=1+z_{10}+2z_{10}^2,\\
F_{10}h_{10}^-&=1-z_{10}^2,&
F_{10}h_{10}^+-1&=z_{10}^2(1-2z_{10})\ge0,\\
H_{10}^-&=H_9^-h_{10}^-,&H_{10}^+&=H_9^+h_{10}^+,&
H_{10}^-&\le1/S_{10}\le H_{10}^+,\\
D_{10}&=(H_{10}^+-xH_{10}^-)/4,&
B_{10}^0&=(H_{10}^++xH_{10}^-)/4,\\
b_{10}&=\int_0^1D_{10}Q_{10}\,dx,&
\widehat q_{10}&=\int_0^1B_{10}^0Q_{10}\,dx,&
q_{10}&=\int_0^1Q_{10}K/S_{10}\,dx.
\end{aligned}
$$

前两行证明新增倒数界；乘积中各因子均为正，故可相乘。锚点的 Laplace 表示与九函数情形相同，周期仍为 $2520$，约分给出 $q_{10}$。由 $x/2\le K\le1/2$，真实被积式夹在 $xH_{10}^-Q_{10}/2$ 与 $H_{10}^+Q_{10}/2$ 之间，因而

$$
e:=q_{10}-\widehat q_{10}\in\mathcal C_{10}
 :=\left\{\int_0^1D_{10}Q_{10}\xi\,dx:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\}.
$$

中点与半宽次数均为 $62$，十八个分量被积式次数不超过 $92$。逐项将 $x^n$ 的积分换成 $1/(n+1)$，完全确定本节的有理输入。这里重算了十函数的全部中点分量，没有沿用九函数的解向量或能量。$D_{10}>0$ 于 $[0,1)$，九个 $b_{10}$ 分量均为正。

**九十个连续核证书。** 写 $Q_{10}=U_{10}(1,x,\ldots,x^{30})^{\top}$，取次数三十的 Bernstein 基底：

$$
\begin{aligned}
\beta_i(x)&=\binom{30}{i}x^i(1-x)^{30-i},&
\mathcal R_{ki}&=\begin{cases}\binom{i}{k}/\binom{30}{k},&k\le i,\\0,&k>i,\end{cases}\\
Z_{10}&=U_{10}\mathcal R,&H_M^{(10)}&=Z_{10}^{\top}\mathsf J_M^{(10)}Z_{10},\\
\min_{i,j}(U_{10}^{\top}\mathsf J_{10}^{(10)}U_{10})_{ij}&=-\frac{174}{7},&
\min_{i,j}(H_{10}^{(10)})_{ij}&=2,\\
\min_{i,j}(H_M^{(10)})_{ij}&>\frac95\qquad(10\le M\le99).
\end{aligned}
$$

这些是每个截止分别进行的精确有理矩阵比较，可用上一节的逆矩阵递推复算，函数数目改为十。因为 $Q_{10}=Z_{10}\beta$，非负且和为一的基函数把系数界推广到整个 $[0,1]^2$，不是有限采样。负单项式系数仍不构成负核见证。

令 $E_M^{(10)}=b_{10}^{\top}\mathsf J_M^{(10)}b_{10}$。前面的 Fubini 能量差公式原样适用，其差至少为 $\frac95[(\int_0^1D_{10})^2-(\int_0^1D_{10}\xi)^2]$。因此在全部 $10\le M\le99$ 上，$E_M^{(10)}$ 是共享集合的精确最大能量，最大向量恰为 $\pm b_{10}$；等号要求 $\xi$ 对 $D_{10}(x)\,dx$ 几乎处处取同一常号。

**从共享能量到实际方向。** 把上一节的合成算子、$a,Z_0,H_0$ 改为十函数版本，定义

$$
\begin{aligned}
w_*^{(10)}&=T(e_1-Z_0(A^{(10)})^{-1}q_{10}),&
r_M^{(10)}&=e_1-Z_0\mathsf J_M^{(10)}\widehat q_{10},\\
y_M^{(10)}&=\mathsf J_M^{(10)}\widehat q_{10},&
T_M&=A^{(10)}-A_M^{(10)}.
\end{aligned}
$$

归一化仍指 $a^{\top}c=1$，固定 $t>1$ 上的尾系数；不是把方向的 Hilbert 范数设为一。倒数单元上的常值、零尾与驻点给出相同的 Gram 恒等式和唯一极小范数方向。单元端点及 $t=1$ 为零测集。任意两个归一化方向之差的尾部为零，故可在 $L^2(0,\infty)$ 中写

$$
\begin{aligned}
\lVert Tr_M^{(10)}-w_*^{(10)}\rVert_2^2
 &=(e-T_My_M^{(10)})^{\top}(A^{(10)})^{-1}(e-T_My_M^{(10)})\\
 &\le e^{\top}\mathsf J_M^{(10)}e+(y_M^{(10)})^{\top}T_My_M^{(10)}.
\end{aligned}
$$

变分分拆的两项分别用 $A_M^{(10)}$ 与 $T_M$ 配方，不假定矩阵交换。若立即用标量尾界，有限预算就是

$$
C_M^{(10)}=E_M^{(10)}+\frac{B_{10}}M\lVert y_M^{(10)}\rVert_2^2,
\qquad
\frac{100145}{100000}<C_{12}^{(10)}<\frac{100146}{100000}.
$$

该数值超过 $1$，但实际误差只以上式为上界，不能据此判为反例。保留第一个遗漏的 Gram 单元，改用

$$
\begin{aligned}
T_M&=\frac{v_M^{(10)}(v_M^{(10)})^{\top}}{M(M+1)}+T_{M+1}
 \preceq\frac{v_M^{(10)}(v_M^{(10)})^{\top}}{M(M+1)}+\frac{B_{10}}{M+1}I,\\
\widetilde C_M^{(10)}&=E_M^{(10)}+
 \frac{((v_M^{(10)})^{\top}y_M^{(10)})^2}{M(M+1)}
 +\frac{B_{10}}{M+1}\lVert y_M^{(10)}\rVert_2^2,\\
C_M^{(10)}-\widetilde C_M^{(10)}
 &=\frac{B_{10}\lVert y_M^{(10)}\rVert_2^2-
 ((v_M^{(10)})^{\top}y_M^{(10)})^2}{M(M+1)}\ge0.
\end{aligned}
$$

最后的不等式来自 Cauchy–Schwarz。中点、宽度与解向量都没有改变，只改进了尾部的方向估计。上述十八个有理矩、有限 Gram 和与逆矩阵递推给出

$$
\begin{aligned}
\lVert Tr_M^{(10)}-w_*^{(10)}\rVert_2^2
 &\le\widetilde C_M^{(10)}\qquad(10\le M\le99),\\
\frac{95472}{100000}&<\widetilde C_{12}^{(10)}
 <\frac{95473}{100000}<\frac{191}{200},\\
\widetilde C_M^{(10)}&<\widetilde C_{12}^{(10)}
 \qquad(10\le M\le99,\ M\ne12).
\end{aligned}
$$

最后一行包含 $89$ 个分别进行的有理比较；核证书覆盖全部 $90$ 个截止。修正预算约为 $0.954725$，而原预算约为 $1.001454$；证明只使用严格有理界。这里确定的是有限充分预算的唯一峰值，不是未知实际误差的最大位置。

**全部后续截止。** 为处理无限尾部，令

$$
\begin{aligned}
L_{256}^{(10)}&=(A_{256}^{(10)}+(B_{10}/256)I)^{-1},&
\mathsf D_{64}&=\mathsf J_{64}^{(10)}-L_{256}^{(10)},\\
L_{256}^{(10)}&\preceq(A^{(10)})^{-1}\preceq\mathsf J_M^{(10)}
 \preceq\mathsf J_{64}^{(10)}\qquad(M\ge64),\\
0&\preceq\Delta_M:=\mathsf J_{64}^{(10)}-\mathsf J_M^{(10)}
 \preceq\mathsf D_{64}.
\end{aligned}
$$

四个精确有理量满足

$$
\begin{aligned}
\operatorname{tr}\mathsf D_{64}&<239,&
\widehat q_{10}^{\top}\mathsf D_{64}\widehat q_{10}&<\frac1{50},\\
\lVert y_{64}^{(10)}\rVert_2^2&<\left(\frac{87}{100}\right)^2,&
E_{64}^{(10)}&<\frac{59}{200}.
\end{aligned}
$$

由正半定矩阵的迹界及三角不等式，

$$
\begin{aligned}
\lVert\Delta_M\widehat q_{10}\rVert_2^2
 &\le(\operatorname{tr}\mathsf D_{64})\widehat q_{10}^{\top}\mathsf D_{64}\widehat q_{10}
 <\frac{239}{50}<\left(\frac{11}{5}\right)^2,\\
\lVert y_M^{(10)}\rVert_2&<\frac{87}{100}+\frac{11}{5}=\frac{307}{100}.
\end{aligned}
$$

有限 $M=64$ 的核证书与逆序还给出 $e^{\top}\mathsf J_M^{(10)}e\le E_{64}^{(10)}$。在这个范围回到标量尾界已经足够：对每个整数 $M\ge100$，

$$
\begin{aligned}
\lVert Tr_M^{(10)}-w_*^{(10)}\rVert_2^2
 &<\frac{59}{200}+\frac{57}{10M}\left(\frac{307}{100}\right)^2\\
 &\le\frac{8322193}{10000000}<\widetilde C_{12}^{(10)}<\frac{191}{200}.
\end{aligned}
$$

结合九十个有限截止，最终得到

$$
\lVert Tr_M^{(10)}-w_*^{(10)}\rVert_2^2
 \le\widetilde C_{12}^{(10)}<\frac{191}{200}<1
 \qquad\text{for every integer }M\ge10.
$$

一个遗漏单元就足以修复失败的充分预算，无需改变中点，也无需断言所有后续核均为正。八、九、十函数的目标方向各不相同，这些常数不能排列为同一误差的单调改进，更不提供随函数数目增长而趋零的序列。结论仍是固定十函数空间中的手工方向误差证书；它不证明 Nyman 稠密性、零点单重性或独立的 RH 路线。

## 模数对周期尾界与七阶精度 {#sec-appm-nyman-k25-seventh-order-certificate}

保留一个遗漏单元利用了尾部的局部方向；利用每对留数的完整短周期还能控制剩余无限尾部。这个区别在[二十五函数的三次包络](appendix-m-nyman-signed-kernel-certificates.md#sec-appm-nyman-k25-cubic-classification)中尤其重要：首截止仍有合成端点误差大于一，增加精度后，粗尾界又可能把真实可行的证书估得过大。下面先重建七阶包络，再以模数对的周期均值和有界部分和证明

$$
\mathcal F_M(e)<\frac{49851599}{50000000}=0.99703198<1
\qquad(M\ge25,\ e\in\mathcal B_{25}).
$$

这里及下文的截止均为整数。这是**手工推导，未在 Lean 中形式化**；没有使用另行冻结的经典 RH 定理。所有对象仅在本节按七阶包络重新定义，不覆盖原一次、三次包络的中点和障碍。

### 重建中点、完整误差与全部正质量

沿用上述二十五函数空间：$\rho_k(u)=\{1/(ku)\}$、$Tc=\sum_{k=1}^{25}c_k\rho_k$，$Z_0$ 的列为 $e_k-e_1/k$，$2\le k\le25$。约束 $\sum_kc_k/k=1$ 是仿射归一化。令 $v_j=((j\bmod k)/k)_{k=2}^{25}$、$A_M=\sum_{1\le j<M}v_jv_j^{\top}/[j(j+1)]$、$A=\lim_M A_M$、$\mathsf J_M=A_M^{-1}$。同一降序消元证明首 $24$ 行独立，故恰在 $M\ge25$ 时可逆。真实交叉积分仍是 $q=\int_0^1Q(x)K(x)/S_{25}(x)\,dx$。复用该比较页的 $P_k,R_k,K,G^{\pm},H_{24}^{\pm}$，特别保留三次 $\Phi_{20},\Phi_{21},\Phi_{22}$ 和六十三阶 $P_{23}$；只替换 $\Phi_{25}$ 的倒数对：

$$
\begin{aligned}
\Phi_{25}&=1+x^5+x^{10}+x^{15}+x^{20},&z&=1-\Phi_{25}/5\in[0,4/5],\\
h_{25,7}^-&=\tfrac15\sum_{r=0}^{7}z^r,&h_{25,7}^+&=h_{25,7}^-+z^8,\\
\Phi_{25}h_{25,7}^-&=1-z^8,&\Phi_{25}h_{25,7}^+-1&=(\Phi_{25}-1)z^8\ge0,\\
h_{25,7}^--h_{25,3}^-&=z^4(1+z+z^2+z^3)/5,\\
h_{25,3}^+-h_{25,7}^+&=z^4(4/5-z)(1+z+z^2+z^3)\ge0,\\
H_{25,7}^{\pm}&=H_{24}^{\pm}h_{25,7}^{\pm},&H_{25,7}^-&\le1/S_{25}\le H_{25,7}^+.
\end{aligned}
$$

这里 $S_{25}=\prod_{d=2}^{25}\Phi_d$ 的次数为 $199$，$S_{25}(1)=26771144400$，$Q_k=R_kS_{25}/P_k$ 的次数为 $198$，且在单位区间非负。保留原 $K(t^4)$ 求积式，以 $H_{25,7}^{\pm}$ 重建

$$
\begin{aligned}
L&=\tfrac12t(1+t+2t^2)G^-(t)H_{25,7}^-(t^4),\\
U&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_{25,7}^+(t^4),\\
D&=(U-L)/2,&m&=(U+L)/2,\\
b&=\int_0^1 4t^3D(t)Q(t^4)\,dt,&\widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt.
\end{aligned}
$$

新倒数乘积的次数为 $2855,3054$；$D,m$ 的次数为 $12231$，全部 $48$ 个分量被积式次数至多 $13026$。保留完整 Jacobian $4t^3$，逐单项式精确积分；全部 $24$ 个中点坐标都与三次情形不同。用 $\beta_i(x)=\binom{198}{i}x^i(1-x)^{198-i}$、$Q=Z\beta$ 定义

$$
\begin{aligned}
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt\quad(0\le i\le198),&b&=Z\omega,\\
\mathcal C_{25}&=\left\{\int_0^1 4t^3D(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\},\\
\mathcal B_{25}&=\{Z\eta:|\eta_i|\le\omega_i\},&
q-\widehat q&\in\mathcal C_{25}\subseteq\mathcal B_{25},\qquad\pm b\in\mathcal C_{25}.
\end{aligned}
$$

归属证明取可测比值 $(K(t^4)/S_{25}(t^4)-m)/D$，在 $D=0$ 处取零。由 $D(0)=1/16$、连续性和 Bernstein 基函数的内部正性，全部 $199$ 个质量严格正。分量区间及中心化误差体都嵌套在三次前身中，但中点改变，不能据此排序实际误差。

令 $y_M=\mathsf J_M\widehat q$、$r_M=e_1-Z_0y_M$、$w_*=T(e_1-Z_0A^{-1}q)$。完整平方误差及所有有符号代价为

$$
\begin{aligned}
\mathcal F_M(e)&=(Ay_M-\widehat q-e)^{\top}A^{-1}(Ay_M-\widehat q-e),\\
\mathcal F_M(q-\widehat q)&=\lVert Tr_M-w_*\rVert_2^2,\\
e^{\top}Je&\le W(J):=\sum_{i,j}|(Z^{\top}JZ)_{ij}|\omega_i\omega_j
 \quad(e\in\mathcal B_{25}).
\end{aligned}
$$

完成平方证明 $w_*$ 是此固定仿射空间的唯一最小范数方向；合成端点不等同于真实 $q$。首截止核仍有 $42$ 个负有序系数，最小值为 $-605071500$。精确有理界给出 $0.92454182<b^{\top}\mathsf J_{25}b<0.92454183$、$0.92454188<W(\mathsf J_{25})<0.92454189$，二者之差位于 $(0.00000005,0.00000006)$。负项代价全部保留。

### 原生留数对的均值和 Abel 尾界

固定整数 $N\ge1$，对 $2\le k,l\le25$，令

$$
\begin{aligned}
h_{kl}(j)&=\frac{j\bmod k}{k}\frac{j\bmod l}{l},&L_{kl}&=\operatorname{lcm}(k,l)\le600,\\
\mu_{kl}&=\frac{(k-1)(l-1)}{4kl}+\frac{\gcd(k,l)^2-1}{12kl},\\
C_r^{kl}(N)&=\sum_{t=0}^{r-1}(h_{kl}(N+t)-\mu_{kl})\quad(0\le r\le L_{kl}),\\
c_{kl}^-&=\min_r C_r^{kl}(N),&c_{kl}^+&=\max_r C_r^{kl}(N).
\end{aligned}
$$

均值公式来自中国剩余定理。令 $g=\gcd(k,l)$，一个原生周期的留数写成 $r+ga,r+gb$，其中 $r$ 在 $0,\ldots,g-1$ 均匀；给定 $r$ 后，$a,b$ 独立均匀，长度分别为 $k/g,l/g$。两留数的均值为 $(k-1)/2,(l-1)/2$，协方差为 $\operatorname{Var}(r)=(g^2-1)/12$；除以 $kl$ 即得所示均值。因此 $C_0=C_{L_{kl}}=0$，全部无限部分和仍位于 $[c_{kl}^-,c_{kl}^+]$。对 $w_t=1/[(N+t)(N+t+1)]$，有限 Abel 恒等式是

$$
\sum_{t=0}^{T-1}(h_{kl}(N+t)-\mu_{kl})w_t
 =\sum_{t=0}^{T-2}C_{t+1}^{kl}(N)(w_t-w_{t+1})
  +C_T^{kl}(N)w_{T-1}.
$$

右侧系数非负，总和恰为 $w_0$。部分和有界使边界项随 $T\to\infty$ 消失，而均值尾和为 $\mu_{kl}/N$。故

$$
\frac{\mu_{kl}}N+\frac{c_{kl}^-}{N(N+1)}
 \le(A-A_N)_{kl}\le
\frac{\mu_{kl}}N+\frac{c_{kl}^+}{N(N+1)}.
$$

设 $E_{kl}(N)=\max(|c_{kl}^-|,|c_{kl}^+|)$、$R_N=\max_k\sum_l E_{kl}(N)$。对称性及 $2|x_kx_l|\le x_k^2+x_l^2$ 将逐项界转成矩阵序：

$$
\frac\mu N-\frac{R_N}{N(N+1)}I\preceq A-A_N
 \preceq\frac\mu N+\frac{R_N}{N(N+1)}I.
$$

全部 $300$ 对无序模数逐周期枚举，得到 $R_{4096}=83095565823811/1285014931200$、$R_{8192}=3968704178113/64250746560$。固定有符号向量的二次型还可按 $y_ky_l$ 的符号分别选择 $c_{kl}^+$ 或 $c_{kl}^-$；不得用坐标非负性代替这些符号。

要统一覆盖所有相位，取任一相位的 $E_{kl}^{\mathrm{glob}}=c_{kl}^+-c_{kl}^-$。若 $S_r$ 是一个原始前缀数组，移位前缀为 $S_{(s+r)\bmod L}-S_s$；所有移位遍历相同的原始值域，所以范围差与相位无关，每个前缀的绝对值均不超过该差。令 $R_{\mathrm{glob}}=\max_k\sum_l E_{kl}^{\mathrm{glob}}$、$U_\mu=\max_k\sum_l|\mu_{kl}|$，则

$$
\begin{aligned}
y^{\top}(A-A_M)y&\le
 \left(\frac{U_\mu}{M}+\frac{R_{\mathrm{glob}}}{M(M+1)}\right)\lVert y\rVert^2,\\
R_{\mathrm{glob}}&=\frac{428470505557}{4867480800}<89,&
U_\mu&=\frac{296477747537}{55870214400}<\frac{531}{100}.
\end{aligned}
$$

这是所有整数 $M\ge1$ 的界，使用短模数对周期，而不枚举长度 $26771144400$ 的全共同周期。

### 完整端点夹逼与整盒有限预算

在 $N=4096$ 取 $A_c=A_N+\mu/N$、$\delta=R_N/[N(N+1)]$、$A_\pm=A_c\pm\delta I$。精确比较表明 $A_-$ 的每个顺序主子式为正；正 LDL 分解另行确认。因此 $A_-\preceq A\preceq A_+$，且 $A_+^{-1}\preceq A^{-1}\preceq A_-^{-1}$。令 $y=\mathsf J_{25}\widehat q$、$u=\widehat q+\sigma b$，其中 $\sigma\in\{-1,1\}$，展开完整二次式：

$$
y^{\top}A_-y-2y^{\top}u+u^{\top}A_+^{-1}u
 \le\mathcal F_{25}(\sigma b)\le
 y^{\top}A_+y-2y^{\top}u+u^{\top}A_-^{-1}u.
$$

两种精确求解给出 $0.99698221<\mathcal F_{25}(-b)<0.99705023$、$0.82191720<\mathcal F_{25}(b)<0.82209694$。这是可容许的合成端点；两个端点均小于一仍不足以控制整盒。

整盒控制先保留所有混合项。对任意 $M,N\ge25$，令 $y_N=\mathsf J_N\widehat q$、$d_M=y_M-y_N$。将完整二次式展开，使用 $A^{-1}\preceq\mathsf J_N$ 和 $\widehat q=A_Ny_N$ 得

$$
\begin{aligned}
\mathcal F_M(e)&\le e^{\top}\mathsf J_Ne-2d_M^{\top}e
 +d_M^{\top}A_Nd_M+y_M^{\top}(A-A_N)y_M\\
 &\le W(\mathsf J_N)+2\sum_i\omega_i|(Z^{\top}d_M)_i|
 +d_M^{\top}A_Nd_M\\
 &\qquad+\frac{y_M^{\top}\mu y_M}{N}
 +\frac{R_N\lVert y_M\rVert^2}{N(N+1)}\quad(e\in\mathcal B_{25}).
\end{aligned}
$$

取 $N=8192$。此参考核的全部 Bernstein 系数为正，最小值位于 $(1.88442061,1.88442062)$，且 $0.88808430<W(\mathsf J_{8192})<0.88808431$；整式仍使用有符号代价 $W$。逐一精确计算 $25\le M\le511$ 的全部 $487$ 个预算，唯一最大值在 $M=25$，位于 $(0.99703197,0.99703198)$。同一中点、同一盒的旧各向同性充分预算峰值位于 $(1.01713107,1.01713108)$；它只是不够强的上界，不能证明实际误差障碍。

### 一个中心逆区间覆盖全部无限截止

复用[中心逆区间及标量极化证明](appendix-m-nyman-signed-kernel-certificates.md#sec-appm-nyman-k22-cubic-certificate)，在本节 $24$ 维坐标中重算 $B=\sum_{k=2}^{25}((k-1)/k)^2$、$L_0=(A_{16384}+(B/16384)I)^{-1}$、$\mathcal D_0=\mathsf J_{512}-L_0$、$R_0=\max_k\sum_l|\mathcal D_{0,kl}|$ 和 $y_c=(\mathsf J_{512}-\mathcal D_0/2)\widehat q$。逆序和标量极化给出

$$
\lVert y_M-y_c\rVert^2\le\frac{R_0}{4}\widehat q^{\top}\mathcal D_0\widehat q
 \qquad(M\ge512).
$$

这不要求矩阵交换、矩阵平方根或 $\mathcal D_0$ 可逆。精确外向有理界为

$$
\begin{aligned}
W(\mathsf J_{512})&<\frac{88919133}{100000000},&R_0&<628,&
\widehat q^{\top}\mathcal D_0\widehat q&<\frac{542889}{100000000},\\
\lVert y_c\rVert&<\frac{71}{40},&
\sqrt{628\cdot\frac{542889}{100000000}}&<\frac{3693}{2000},&
\lVert y_M\rVert&<\frac{10793}{4000}.
\end{aligned}
$$

完整误差恒等式给出非负差

$$
e^{\top}\mathsf J_Me+y_M^{\top}(A-A_M)y_M-\mathcal F_M(e)
 =(\widehat q+e)^{\top}(\mathsf J_M-A^{-1})(\widehat q+e)\ge0.
$$

结合逆序、相位统一的周期尾界和所示范数，对所有 $M\ge512$、$e\in\mathcal B_{25}$ 得

$$
\begin{aligned}
\mathcal F_M(e)&\le W(\mathsf J_{512})+
 \left(\frac{U_\mu}{M}+\frac{R_{\mathrm{glob}}}{M(M+1)}\right)\lVert y_M\rVert^2\\
 &<\frac{88919133}{100000000}+\left(\frac{10793}{4000}\right)^2
 \left(\frac{531}{100M}+\frac{89}{M(M+1)}\right)\\
 &\le\frac{81290192689243}{84049920000000}<0.96716562<1.
\end{aligned}
$$

只有两个标量倒数因子随截止递减，不需要实际误差单调。结合 $487$ 个有限预算即证明本节开头的全部截止、整盒界；真实误差归属给出实际方向的同一界。唯一有限峰值是充分预算的峰值，不是实际误差极值位置。

两种精确算法核对全部 $48$ 个分量矩、$199$ 个幂矩和正质量、$39601$ 个首截止核项、深层完整核、全部 $487$ 个预算和中心逆区间常数。幂基积分、有理求逆及秩一逆更新，与分圆递归、二项倒数和、插值、移位矩、逐截止新做的无分数正 LDL 求解完全一致；每次 Bareiss 除法精确、枢轴为正、求解残差为零。这是同一工作者的两种大型算术算法。独立评审核对较小的周期数组、Abel 恒等式、边界项及全部 $38682$ 个原始移位；它不构成大型矩或矩阵逆计算的独立重放，也不是 Lean 验证。[推导与证据范围](https://github.com/the-omega-institute/trureturing-books/issues/7356)。

此证书说明精度与尾项结构须分别处理。旧一次包络保留全候选障碍，旧三次包络保留首截止失败和最终控制；七阶包络则控制全部可逆截止。它们的中点各不相同；这些固定维数证书不比较实际误差的大小，不给出增长维数的 Nyman 稠密性、零点单重性、Hecke／Dedekind／Artin GRH 或独立 RH 证明。

## 增加一个方向：锚能量小于一仍不足 {#sec-appm-nyman-k26-first-cutoff-obstruction}

二十五函数的全截止证书不能直接传给更高维空间。增加第二十六个原生函数后，即使新盒中每个锚误差的首截止能量都小于一，完整方向误差仍可超过一。原因是 Gram 截断位移与锚误差之间的混合项。本节给出这一失败的具体允许端点，接续上节的周期尾界；这是**手工推导，未在 Lean 中形式化**，不使用另行冻结的经典 RH 定理。

### 同一原生模型，重新计算的包络

在实空间 $L^2(0,\infty)$ 中取 $\rho_k(u)=\{1/(ku)\}$、$Tc=\sum_{k=1}^{26}c_k\rho_k$，令 $Z_0$ 的列为 $e_k-e_1/k$，$2\le k\le26$。约束仍是 $\sum_kc_k/k=1$，不是 Hilbert 单位范数。在开单元 $1/(j+1)<u<1/j$ 上，$TZ_0=v_j=((j\bmod k)/k)_{k=2}^{26}$；在一以上为零，单元端点为零测集。重定义

$$
\begin{aligned}
A_M&=\sum_{1\le j<M}\frac{v_jv_j^{\top}}{j(j+1)},&A&=\lim_M A_M,&\mathsf J_M&=A_M^{-1},\\
q&=\sum_{j\ge1}v_j\left(\log\frac{j+1}{j}-\frac1{j+1}\right),&
B&=\sum_{k=2}^{26}\left(\frac{k-1}{k}\right)^2,&
0&\preceq A-A_M\preceq(B/M)I.
\end{aligned}
$$

首 $25$ 行独立：行关系的第二十六坐标给出 $\sum_{j=1}^{25}jc_j=0$，其余坐标给出 $\sum_j\lfloor j/k\rfloor c_j=0$；按 $k=25,\ldots,2$ 降序消元，再消去 $c_1$。所以恰在整数 $M\ge26$ 时可逆，尾界来自有界留数范数与伸缩权重和。

复用上节的 $P_k,R_k,K,G^{\pm},H_{25,7}^{\pm}$，保留七阶 $\Phi_{25}$、六十三阶 $P_{23}$ 及三次 $\Phi_{20},\Phi_{21},\Phi_{22}$。在 $0\le x\le1$ 上只增加

$$
\begin{aligned}
\Phi_{26}(x)&=\sum_{r=0}^{12}(-x)^r=\frac{1+x^{13}}{1+x},&
S_{26}&=S_{25}\Phi_{26},&Q_k&=R_kS_{26}/P_k,\\
z_{26}&=1-\Phi_{26}\in[0,1/2],&h_{26}^-&=1+z_{26},&h_{26}^+&=1+z_{26}+2z_{26}^2,\\
\Phi_{26}h_{26}^-&=1-z_{26}^2,&
\Phi_{26}h_{26}^+-1&=z_{26}^2(1-2z_{26})\ge0,\\
H_{26}^{\pm}&=H_{25,7}^{\pm}h_{26}^{\pm},&H_{26}^-&\le1/S_{26}\le H_{26}^+.
\end{aligned}
$$

因为 $x^{13}\le x$、$1+x\le2$，有 $1/2\le\Phi_{26}\le1$。每个 $P_k$ 整除 $S_{26}=\prod_{d=2}^{26}\Phi_d$；其次数为 $211$，每个非负的 $Q_k$ 次数为 $210$。周期仍为 $S_{26}(1)=26771144400$，并未增加；分母中 $P_4$ 已合并 $\Phi_2\Phi_4$，不重复加入 $\Phi_2$ 或 $P_{26}$。原生生成级数与 Tonelli 给出 $q=\int_0^1Q(x)K(x)/S_{26}(x)\,dx$。重建

$$
\begin{aligned}
L&=\tfrac12t(1+t+2t^2)G^-(t)H_{26}^-(t^4),&
U&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_{26}^+(t^4),\\
D&=(U-L)/2,&m&=(U+L)/2,\\
b&=\int_0^1 4t^3D(t)Q(t^4)\,dt,&
\widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt.
\end{aligned}
$$

倒数乘积次数为 $2867,3078$；$D,m$ 次数为 $12327$，全部 $50$ 个分量被积式次数至多 $13170$。完整 Jacobian 是 $4t^3$。共同的 $24$ 个中点坐标全部改变，另有一个新坐标；旧证书继续使用各自原来的中点。

令 $\beta_i(x)=\binom{210}{i}x^i(1-x)^{210-i}$，$Q=Z\beta$，并定义

$$
\begin{aligned}
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt\quad(0\le i\le210),&b&=Z\omega,\\
\mathcal C_{26}&=\left\{\int_0^1 4t^3D(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\},\\
\mathcal B_{26}&=\{Z\eta:|\eta_i|\le\omega_i\},&
q-\widehat q&\in\mathcal C_{26}\subseteq\mathcal B_{26},\qquad\pm b\in\mathcal C_{26}.
\end{aligned}
$$

求积与倒数残差给出 $L\le K(t^4)/S_{26}(t^4)\le U$。取可测比值 $(K(t^4)/S_{26}(t^4)-m)/D$，在 $D=0$ 处取零，即得实际误差归属；常值选择给出两个端点。由 $D\ge0$、$D(0)=1/16$ 及内部 Bernstein 正性，全部 $211$ 个质量严格正。

### 保留混合项的两个端点

令 $y=\mathsf J_{26}\widehat q$、$u=\widehat q+e$，对该固定候选定义

$$
\begin{aligned}
\mathcal F_{26}(e)&=(Ay-u)^{\top}A^{-1}(Ay-u)
 =y^{\top}Ay-2y^{\top}u+u^{\top}A^{-1}u,\\
w_e&=T(e_1-Z_0A^{-1}u),&r&=e_1-Z_0y,&
\mathcal F_{26}(e)&=\lVert Tr-w_e\rVert_2^2.
\end{aligned}
$$

仿射配方说明，只有在 $e=q-\widehat q$ 时，$w_e$ 才是实际的最小范数方向。合成允许端点不等同于实际误差。对任意正定 $J$，完整有符号代价为

$$
e^{\top}Je\le W(J)=\sum_{i,j}|(Z^{\top}JZ)_{ij}|\omega_i\omega_j
\qquad(e\in\mathcal B_{26}).
$$

首截止核的 $44521$ 个有序项中有 $50$ 个负项，最小值为 $-629274360$，不可省去其代价。精确有理界为

$$
\begin{aligned}
0.99017887&<b^{\top}\mathsf J_{26}b<0.99017888,\\
0.99017894&<W(\mathsf J_{26})<0.99017895<1,\\
0.00000007&<W(\mathsf J_{26})-b^{\top}\mathsf J_{26}b<0.00000008.
\end{aligned}
$$

但这还没有计算 Gram 位移。将上节 CRT 均值、有限 Abel 恒等式及其边界项应用到全部 $325$ 个新留数对，范围改为 $2\le k,l\le26$，短周期至多 $650$。在 $N=4096$，重新计算得到 $R_N=1735862757787/23902807500$。令 $A_c=A_N+\mu/N$、$\delta=R_N/[N(N+1)]$、$A_\pm=A_c\pm\delta I$。精确正 LDL 求解给出 $A_-\succ0$，于是 $A_-\preceq A\preceq A_+$，逆序也成立。对 $u=\widehat q+\sigma b$，$\sigma\in\{-1,1\}$，有

$$
y^{\top}A_-y-2y^{\top}u+u^{\top}A_+^{-1}u
 \le\mathcal F_{26}(\sigma b)\le
y^{\top}A_+y-2y^{\top}u+u^{\top}A_-^{-1}u.
$$

两次完整计算给出

| 允许端点 | 完整平方误差的严格下界 | 严格上界 |
| --- | ---: | ---: |
| $-b$ | $1.06116623$ | $1.06124288$ |
| $+b$ | $0.88859346$ | $0.88881931$ |

中心对称的误差体并不使完整误差对称。由 $A_{26}y=\widehat q$，相减得

$$
\mathcal F_{26}(-b)-\mathcal F_{26}(b)
 =4b^{\top}A^{-1}(A-A_{26})y>0.17234692.
$$

最后一个不等式来自两个完整端点界，不是从分量符号猜得。它量化了遗漏混合项会掩盖的差异。因此，此中点与包络的“对全部 $M\ge26$、全部允许误差，完整误差小于一”断言在首截止已失败。

### 一个不需要大矩阵逆夹逼的短证书

同一组精确矩还支持一个直接原生下界。固定 $N=256$、$u=\widehat q-b$，取以下有理向量，坐标按 $k=2,\ldots,26$ 排列：

$$
\zeta=\frac1{1000}(-8,-8,-2,-19,0,-9,-16,-13,13,0,6,-62,
 33,31,32,13,33,29,31,27,37,28,47,41,224)^{\top}.
$$

正平方配方给出 $u^{\top}A^{-1}u\ge2\zeta^{\top}u-\zeta^{\top}A\zeta$。结合 $A_{256}\preceq A\preceq A_{256}+(B/256)I$，保留完整交叉项与尾项扣除，得到

$$
\begin{aligned}
\mathcal F_{26}(-b)&\ge L_{\mathrm{short}},\\
L_{\mathrm{short}}&=\sum_{j=1}^{255}
 \frac{(v_j^{\top}y)^2-(v_j^{\top}\zeta)^2}{j(j+1)}
 -2(y-\zeta)^{\top}u-\frac B{256}\lVert\zeta\rVert^2,\\
1.04945557&<L_{\mathrm{short}}<1.04945558.
\end{aligned}
$$

这只需要首截止求解和 $255$ 个原生行和，已足以证明越过一；较精细的周期夹逼提供上表的更强范围。显式向量一旦固定，下界不依赖它的选择方法。

幂基积分与直接有理求逆，以及分圆递归、二项倒数展开、插值、移位矩与无分数正 LDL 求解，精确匹配全部 $50$ 个分量矩、$211$ 个正质量、$44521$ 个核项及两个完整端点夹逼，求解残差均为零。这是同一工作者的两种大型算法；短证书也由同一工作者计算。另行独立评审核对解析推导、全部 $325$ 个 CRT 均值、原生秩与有限 Abel 边界项，共 $358$ 个小恒等式检查；没有独立重放大型矩、核枚举或数值端点。[推导与证据范围](https://github.com/the-omega-institute/trureturing-books/issues/7406)。

结论只排除这一固定包络、中点和首截止的统一保证。它不下界实际误差，不排除全部候选、更大截止或更紧包络，也不推翻上节二十五函数的全截止证书。增长维数的 Nyman 稠密性仍需另外证明；这里不产生零点单重性、Hecke／Dedekind／Artin GRH 或独立 RH 证明。

### 三次倒数修复：从首截止到无限尾部 {#sec-appm-nyman-k26-cubic-certificate}

上述失败定位在固定的一阶包络与中点。只提高 $\Phi_{26}$ 的倒数精度，重新计算中点和全部质量，便可证明

$$
\mathcal F_M^{(3)}(e)<\frac{49991871}{50000000}=0.99983742<1
\qquad(M\ge26,\ e\in\mathcal B_{26}^{(3)}).
$$

截止仍为整数；这是**手工推导，未在 Lean 中形式化**。下标或上标 $3$ 专指本小节的三次包络，不覆盖前述一阶输入。原生 $A_M,A,\mathsf J_M,Q,Z,B$ 不变，保留七阶 $\Phi_{25}$、六十三阶 $P_{23}$、三次 $\Phi_{20},\Phi_{21},\Phi_{22}$ 及其他倒数因子。写 $z=z_{26}$，定义

$$
\begin{aligned}
h_{26,3}^-&=1+z+z^2+z^3,&h_{26,3}^+&=h_{26,3}^-+2z^4,\\
\Phi_{26}h_{26,3}^-&=1-z^4,&
\Phi_{26}h_{26,3}^+-1&=z^4(1-2z)\ge0,\\
h_{26,3}^--h_{26}^-&=z^2+z^3,&
h_{26}^+-h_{26,3}^+&=z^2(1+z)(1-2z)\ge0,\\
H_{26,3}^{\pm}&=H_{25,7}^{\pm}h_{26,3}^{\pm},&
H_{26,3}^-&\le1/S_{26}\le H_{26,3}^+.
\end{aligned}
$$

因 $0\le z\le1/2$，这些残差证明倒数界与嵌套；嵌套本身不控制改变中点后的完整误差。在本节前述求积及误差体定义中，以 $H_{26,3}^{\pm}$ 替换 $H_{26}^{\pm}$，给 $L,U,D,m,b,\widehat q,\omega$ 加下标 $3$，得到 $\mathcal C_{26}^{(3)},\mathcal B_{26}^{(3)}$。具体地，

$$
b_3=\int_0^1 4t^3D_3Q(t^4)\,dt,\quad
\widehat q_3=\int_0^1 4t^3m_3Q(t^4)\,dt,\quad
\omega_{3,i}=\int_0^1 4t^3D_3\beta_i(t^4)\,dt,\quad b_3=Z\omega_3.
$$

倒数乘积次数为 $2891,3102$，$D_3,m_3$ 次数均为 $12423$，全部 $50$ 个分量被积式次数至多 $13266$。保留完整 Jacobian $4t^3$，重算全部 $25$ 个中点坐标和 $211$ 个质量，不沿用旧中点。相同的可测比值 $(K(t^4)/S_{26}(t^4)-m_3)/D_3$ 在分母为零处取零，证明

$$
q-\widehat q_3\in\mathcal C_{26}^{(3)}\subseteq\mathcal B_{26}^{(3)},\qquad
\pm b_3\in\mathcal C_{26}^{(3)}.
$$

$D_3\ge0$、$D_3(0)=1/16$ 与内部 Bernstein 正性使全部新质量严格正。沿用完整平方误差与有符号代价的定义，置 $y_M^{(3)}=\mathsf J_M\widehat q_3$，并将 $\widehat q,e,\omega$ 分别代入 $\widehat q_3,e,\omega_3$，即得 $\mathcal F_M^{(3)},W_3$。仍有 $\mathcal F_M^{(3)}(q-\widehat q_3)=\lVert T(e_1-Z_0y_M^{(3)})-w_*\rVert_2^2$，其中 $w_*=T(e_1-Z_0A^{-1}q)$。

首截止核不变，仍有 $50$ 个负有序项，最小值 $-629274360$；新的有理界为 $0.93181424<b_3^{\top}\mathsf J_{26}b_3<0.93181425$、$0.93181430<W_3(\mathsf J_{26})<0.93181431$。这仍只是锚能量。沿用 $N=4096$ 的完整逆序夹逼，重算端点得到

$$
\begin{aligned}
0.99978444&<\mathcal F_{26}^{(3)}(-b_3)<0.99985690,\\
0.83651707&<\mathcal F_{26}^{(3)}(b_3)<0.83673069.
\end{aligned}
$$

两个端点成功仍不代替整盒证明。将[模数对的 CRT／Abel 论证](#sec-appm-nyman-k25-seventh-order-certificate)用于本节全部 $325$ 对，短周期至多 $650$，得到

$$
\begin{aligned}
R_{8192}&=\frac{2624340467057}{37182145000},&
R_{\mathrm{glob}}&=\frac{179589606389}{1859107250}<97,&
U_\mu&=\frac{309370873937}{55870214400}<\frac{277}{50}.
\end{aligned}
$$

这里 $R_N$ 使用相位 $N$ 的部分和，$R_{\mathrm{glob}}$ 使用循环移位不变的原始部分和极差；两者都保留有限 Abel 边界项，再令边界项趋零。它们给出相同形式的 Loewner 夹逼与相位统一尾界，无须枚举完整共同周期。

**有限截止保留每个混合项。** 取 $N=8192$、$d_M=y_M^{(3)}-y_N^{(3)}$，在[整盒有限预算公式](#sec-appm-nyman-k25-seventh-order-certificate)中以本节 $y_M^{(3)},\omega_3,W_3$ 代入 $y_M,\omega,W$；完整保留 $-2d_M^{\top}e$、Gram 位移及周期尾部。

逐一精确计算 $26\le M\le511$ 的全部 $486$ 个有理预算，唯一最大值在 $M=26$，位于 $(0.99983741,0.99983742)$。参考核有 $14$ 个负有序项，尾部所用 $\mathsf J_{512}$ 核有 $16$ 个；上述绝对代价保留了它们。粗各向同性充分预算的峰值反而在 $M=28$，位于 $(1.02275613,1.02275614)$，但直接完整端点夹逼为 $0.99940824<\mathcal F_{28}^{(3)}(-b_3)<0.99949252$。粗上界越过一没有证明障碍，也没有定位实际误差的最大处。

**一个中心逆区间控制所有剩余截止。** 复用[前节的中心逆区间与标量极化证明](#sec-appm-nyman-k25-seventh-order-certificate)，重算 $L_0=(A_{16384}+(B/16384)I)^{-1}$、$\mathcal D_0=\mathsf J_{512}-L_0$、$R_0=\max_k\sum_l|\mathcal D_{0,kl}|$、$y_c=(\mathsf J_{512}-\mathcal D_0/2)\widehat q_3$。对 $M\ge512$，有 $0\preceq\Delta_M=\mathsf J_{512}-\mathsf J_M\preceq\mathcal D_0\preceq R_0I$；令 $T_0=\mathcal D_0/2-\Delta_M$，则 $-\mathcal D_0/2\preceq T_0\preceq\mathcal D_0/2$。在该证明中代入 $\widehat q_3$，得到 $\lVert y_M^{(3)}-y_c\rVert^2\le R_0\widehat q_3^{\top}\mathcal D_0\widehat q_3/4$；优化标量参数后取 $w=T_0\widehat q_3$，零情形由极限处理，不要求矩阵交换或 $\mathcal D_0$ 可逆。精确向外舍入给出

$$
\begin{aligned}
W_3(\mathsf J_{512})&<\frac{44957583}{50000000},&R_0&<695,&
\widehat q_3^{\top}\mathcal D_0\widehat q_3&<\frac{583747}{100000000},\\
\lVert y_c\rVert&<\frac{921}{500},&
\sqrt{695\cdot\frac{583747}{100000000}}&<\frac{20143}{10000},&
\lVert y_M^{(3)}\rVert&<\frac{56983}{20000}.
\end{aligned}
$$

在前节完整误差恒等式中代入 $y_M^{(3)},\widehat q_3$，右端仍为非负的 $(\widehat q_3+e)^{\top}(\mathsf J_M-A^{-1})(\widehat q_3+e)$；全部混合项保留。

因此，对每个 $M\ge512$、$e\in\mathcal B_{26}^{(3)}$，

$$
\begin{aligned}
\mathcal F_M^{(3)}(e)&<\frac{44957583}{50000000}
 +\left(\frac{56983}{20000}\right)^2
 \left(\frac{277}{50M}+\frac{97}{M(M+1)}\right)\\
 &\le\frac{5200510618610039}{5253120000000000}<0.98998512<1.
\end{aligned}
$$

这里只使用两个标量倒数因子随 $M$ 递减，不假设完整误差单调。合并 $486$ 个有限预算，便得到本小节开头对所有可逆截止与整盒误差的界；实际误差归属给出同样的实际方向保证。

两种精确算法匹配全部 $50$ 个分量矩、$211$ 个正质量、$44521$ 个首截止核项、全部有限预算和中心逆区间输入。幂基积分与秩一逆更新，对照分圆递归、二项展开、节点插值、移位矩和逐截止重新进行的无分数正 LDL 求解；求解残差均为零。这是同一工作者的两种大型算术算法。另行独立解析评审核对倒数残差、原生秩、CRT／Abel 与中心逆区间论证，并通过 $5026$ 个小型精确断言；它没有独立重放大型矩、质量、核或全部数值预算，也不构成 Lean 验证。[推导与证据范围](https://github.com/the-omega-institute/trureturing-books/issues/7446)。

三次修复保留一阶包络原有的中点及失败证明。新旧中点不同，不能由包络嵌套排序实际误差；两个合成端点也没有被认定为真实误差。这个固定二十六函数空间的界不证明增长维数的 Nyman 稠密性、零点单重性、Hecke／Dedekind／Artin GRH 或独立 RH 证明，推导不使用另行冻结的经典 RH 定理。

## 二十七与二十八个函数：精度、维数与完整误差 {#sec-appm-nyman-k27-first-cutoff-classification}

扩大原生空间会同时改变 Gram 位移和中点。二十七个函数的一阶、三次与七阶 $\Phi_{27}$ 包络在首截止都失败；三次与七阶分别给出充分截止 $1509$ 与 $1196$，十五阶则使所有 $M\ge27$ 的完整平方方向误差小于 $0.99945141$。加入第二十八个函数后，一阶 $\Phi_{28}$ 包络又在首截止失败，但对所有 $M\ge6413$ 整盒误差小于 $0.99999968$；三次 $\Phi_{28}$ 仍在首截止失败，却把充分截止降至 $1301$，此后整盒误差小于 $0.99999213$；七阶则对所有 $M\ge28$ 把完整平方方向误差压到 $0.99939472$ 以下。以下都是**手工推导，未在 Lean 中形式化**。各组保留自己的中点、误差盒与原有结论。

用组标 $g=(K,r)\in\{(27,1),(27,3),(27,7),(27,15),(28,1),(28,3),(28,7)\}$ 区分输入。将[原生模型](#sec-appm-nyman-k26-first-cutoff-obstruction)扩至 $1\le k\le K$，在实 $L^2(0,\infty)$ 中重新定义 $T,Z_0,v_j,A_M,A,\mathsf J_M,q,B$，仍取 $\sum_kc_k/k=1$，并非单位 Hilbert 范数。将首 $K-1$ 行的第 $j$ 行减去首行的 $j$ 倍后，列 $2,\ldots,K-1$ 成为对角元为 $-1$ 的下三角阵，末列为零；末列余子式的符号与三角阵符号相消，得行列式 $1/K$。因此恰在整数 $M\ge K$ 时 $A_M\succ0$，且 $0\preceq A-A_N\preceq(B/N)I$。不同维数的矩阵不混用。

在 $0\le x\le1$ 上，保留三次 $\Phi_{26}$、七阶 $\Phi_{25}$、六十三阶 $P_{23}$、三次 $\Phi_{20},\Phi_{21},\Phi_{22}$ 及其他既有因子。二十七个函数的各组只改变新因子的阶数：

$$
\begin{aligned}
\Phi_{27}&=1+x^9+x^{18},\quad z=1-\Phi_{27}/3\in[0,2/3],\quad h_r^-=\tfrac13\sum_{j=0}^rz^j,\quad h_r^+=h_r^-+z^{r+1},\\
\Phi_{27}h_r^-&=1-z^{r+1},\quad\Phi_{27}h_r^+-1=(\Phi_{27}-1)z^{r+1}\ge0,\\
h_{2r+1}^--h_r^-&=\tfrac13z^{r+1}\sum_{j=0}^rz^j,\quad h_r^+-h_{2r+1}^+=z^{r+1}(2/3-z)\sum_{j=0}^rz^j\ge0\quad(r=1,3,7),\\
S_{27}&=S_{26}\Phi_{27},\quad H_{27,r}^{\pm}=H_{26,3}^{\pm}h_r^{\pm},\quad H_{27,r}^-\le1/S_{27}\le H_{27,r}^+.
\end{aligned}
$$

对二十八个函数只在十五阶 $\Phi_{27}$ 产品上增加一阶、三次或七阶 $\Phi_{28}$ 因子。以下恒等式证明 $1/2\le f\le1$，再由非负产品得到新的倒数包络：

$$
\begin{aligned}
f=\Phi_{28}&=1-x^2+x^4-x^6+x^8-x^{10}+x^{12},\quad(1+x^2)f=1+x^{14},\quad f=1-(1-x^2)(x^2+x^6+x^{10}),\\
z_{28}&=1-f\in[0,1/2],\quad h_{28,r}^-=\sum_{j=0}^rz_{28}^j,\quad h_{28,r}^+=h_{28,r}^-+2z_{28}^{r+1}\quad(r=1,3,7),\\
fh_{28,r}^-&=1-z_{28}^{r+1},\quad fh_{28,r}^+-1=z_{28}^{r+1}(1-2z_{28})\ge0,\\
h_{28,2r+1}^--h_{28,r}^-&=z_{28}^{r+1}h_{28,r}^-\ge0,\quad h_{28,r}^+-h_{28,2r+1}^+=z_{28}^{r+1}h_{28,r}^-(1-2z_{28})\ge0\quad(r=1,3),\\
S_{28}&=S_{27}\Phi_{28},\quad H_{28,r}^{\pm}=H_{27,15}^{\pm}h_{28,r}^{\pm},\quad H_{28,r}^-\le1/S_{28}\le H_{28,r}^+.
\end{aligned}
$$

两维数均取 $S_K=\prod_{d=2}^K\Phi_d$、$Q_k=R_kS_K/P_k$，所有商均为在 $[0,1]$ 上非负的多项式；$P_4$ 已含 $\Phi_2\Phi_4$，不重复添加 $\Phi_2$ 或 $P_K$。$\deg S_{27}=229$、$\deg Q_k=228$；$\deg S_{28}=241$、$\deg Q_k=240$；两者 $S_K(1)=80313433200$。原生生成级数与 Tonelli 给出 $q=\int_0^1QK(x)/S_K(x)\,dx$。沿用前节凸求积与 $G^{\pm}$，每组重建

$$
\begin{aligned}
L_g&=\tfrac12t(1+t+2t^2)G^-(t)H_g^-(t^4),\quad U_g=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_g^+(t^4),\\
D_g&=(U_g-L_g)/2,\quad m_g=(U_g+L_g)/2,\quad b_g=\int_0^1 4t^3D_g(t)Q(t^4)\,dt,\quad\widehat q_g=\int_0^1 4t^3m_g(t)Q(t^4)\,dt.
\end{aligned}
$$

保留完整 Jacobian $4t^3$。每个 $K=27$ 组重新计算全部 $52$ 个分量矩：一阶时全部 $25$ 个继承中点坐标改变，后三组各自再次改变全部 $26$ 个坐标。$K=28$ 的一阶组重算全部 $54$ 个分量矩，全部 $26$ 个继承坐标又改变；三次和七阶组各自再重算全部 $54$ 个矩、$241$ 个幂矩与 $241$ 个质量，各自改变全部 $27$ 个中点坐标。次数如下：

| $g$ | $H_g^-,H_g^+$ | $D_g,m_g$ | 分量被积式至多 |
| --- | --- | --- | --- |
| $(27,1)$ | $2909,3138$ | $12567$ | $13482$ |
| $(27,3)$ | $2945,3174$ | $12711$ | $13626$ |
| $(27,7)$ | $3017,3246$ | $12999$ | $13914$ |
| $(27,15)$ | $3161,3390$ | $13575$ | $14490$ |
| $(28,1)$ | $3173,3414$ | $13671$ | $14634$ |
| $(28,3)$ | $3197,3438$ | $13767$ | $14730$ |
| $(28,7)$ | $3245,3486$ | $13959$ | $14922$ |

设 $d_K=\deg S_K-1$，$\beta_i(x)=\binom{d_K}{i}x^i(1-x)^{d_K-i}$、$Q=Z\beta$。每组定义

$$
\begin{aligned}
\omega_{g,i}&=\int_0^1 4t^3D_g(t)\beta_i(t^4)\,dt\quad(0\le i\le d_K),\quad b_g=Z\omega_g,\\
\mathcal C_g&=\left\{\int_0^1 4t^3D_g(t)Q(t^4)\xi(t)\,dt:\xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\},\quad\mathcal B_g=\{Z\eta:|\eta_i|\le\omega_{g,i}\},\\
q-\widehat q_g&\in\mathcal C_g\subseteq\mathcal B_g,\qquad\pm b_g\in\mathcal C_g.
\end{aligned}
$$

求积与倒数界给出 $L_g\le K(t^4)/S_K(t^4)\le U_g$。可测比值 $(K(t^4)/S_K(t^4)-m_g)/D_g$ 在分母为零处置零，证明实际误差属于上述集合；常数选择给出合成端点。由 $D_g\ge0$、$D_g(0)=1/16$、连续性和 Bernstein 基在内部为正，$K=27$ 的每组 $229$ 个质量和 $K=28$ 的 $241$ 个质量均严格为正。包络嵌套不比较不同中点的完整误差。

**先比较完整误差，再看锚点能量。** 取 $y_M^g=\mathsf J_M\widehat q_g$、$u=\widehat q_g+e$，平方配方给出

$$
\begin{aligned}
\mathcal F_M^g(e)&=(Ay_M^g-u)^{\top}A^{-1}(Ay_M^g-u)=(y_M^g)^{\top}Ay_M^g-2(y_M^g)^{\top}u+u^{\top}A^{-1}u,\\
e^{\top}Je&\le W_g(J):=\sum_{i,j}|(Z^{\top}JZ)_{ij}|\omega_{g,i}\omega_{g,j}\quad(J\succ0,\ e\in\mathcal B_g).
\end{aligned}
$$

这是 $T(e_1-Z_0y_M^g)$ 与 $T(e_1-Z_0A^{-1}u)$ 的平方距离；后者仅在实际误差处才是实际仿射极小方向。首截止核在 $K=27$ 时有 $52441$ 个、$K=28$ 时有 $58081$ 个有序条目，最小值均为 $2$，无负项。因此 $W_g(\mathsf J_K)=b_g^{\top}\mathsf J_Kb_g$，仍不控制完整首截止误差。

复用前节 CRT 均值与有限 Abel 恒等式，保留边界项直至取极限。$K=27$ 的 $351$ 对原生余数的周期至多 $702$，$K=28$ 的 $378$ 对至多 $756$。各维数的相位常数、相位无关前缀振幅及均值行范数为

| $K$ | $R_{4096}$ | $R_{8192}$ | $R_{\mathrm{glob}}<\overline R_{\mathrm{tail}}$ | $U_\mu<\overline U$ |
| --- | --- | --- | --- | --- |
| $27$ | $627099354029/7967602500$ | $22692416845961/295699458600$ | $5245504131073/50195895750<105$ | $2900863474633/502831929600<577/100$ |
| $28$ | $33298410774179/382669887600$ | $13483869092443/147849729300$ | $727825313503987/6505388089200<112$ | $3017966446333/502831929600<601/100$ |

设 $A_{\pm,N}=A_N+\mu/N\pm R_NI/[N(N+1)]$；正主子式与正 LDL 验证 $A_{-,N}\succ0$，逆序给出完整端点夹逼。下表保留各组严格区间；$K=27$ 在 $N=4096,8192$ 夹逼，七阶和十五阶表值用 $4096$；$K=28$ 表值用 $4096$。取 $y=y_K^g$、$u=\widehat q_g+\sigma b_g$，$\sigma=\pm1$：

$$
y^{\top}A_{-,N}y-2y^{\top}u+u^{\top}A_{+,N}^{-1}u\le\mathcal F_K^g(\sigma b_g)\le y^{\top}A_{+,N}y-2y^{\top}u+u^{\top}A_{-,N}^{-1}u.
$$

| $g$ | $W_g(\mathsf J_K)$ | $\mathcal F_K^g(-b_g)$ | $\mathcal F_K^g(b_g)$ |
| --- | --- | --- | --- |
| $(27,1)$ | $(0.98073308,0.98073309)$ | $(1.05245626,1.05253648)$ | $(0.88120080,0.88142447)$ |
| $(27,3)$ | $(0.94714133,0.94714134)$ | $(1.01617484,1.01625496)$ | $(0.85505813,0.85528120)$ |
| $(27,7)$ | $(0.93336735,0.93336736)$ | $(1.00142131,1.00150130)$ | $(0.84379156,0.84401384)$ |
| $(27,15)$ | $(0.93130696,0.93130697)$ | $(0.99923583,0.99931578)$ | $(0.84203829,0.84226038)$ |
| $(28,1)$ | $(0.98650267,0.98650268)$ | $(1.05799565,1.05809588)$ | $(0.89776789,0.89802772)$ |
| $(28,3)$ | $(0.93558187,0.93558188)$ | $(1.00372988,1.05330322)$ | $(0.79640430,0.90226922)$ |
| $(28,7)$ | $(0.93091203,0.93091204)$ | $(0.9993251984,0.9994219928)$ | $(0.8484197265,0.8486688498)$ |

**原生短见证。** 二十七个函数保留坐标 $k=2,\ldots,27$ 的三个对偶向量及其专用矩：

$$
\begin{aligned}
\zeta_1&=\tfrac1{1000}(-6,-7,-5,-16,-4,-8,-5,-37,16,-5,8,-34,-3,27,21,20,30,29,16,33,31,27,29,40,62,197)^{\top},\\
\zeta_3&=\tfrac1{1000}(-6,-8,-5,-17,-3,-8,-4,-37,19,-3,10,-33,-1,31,23,24,32,34,17,37,34,31,30,44,65,206)^{\top},\\
\zeta_7&=\tfrac1{100000}(-617,-771,-445,-1531,-94,-627,-295,-3086,1858,55,1037,-3183,503,3108,2547,2555,2951,3372,2068,3539,3228,3349,3000,4147,7877,17844)^{\top}.
\end{aligned}
$$

对 $g=(27,r)$、$r=1,3,7$，取 $y=y_{27}^g$、$u=\widehat q_g-b_g$。由 $u^{\top}A^{-1}u\ge2\zeta_r^{\top}u-\zeta_r^{\top}A\zeta_r$ 和原生尾界，保留完整混合项及尾部扣款：

$$
\begin{aligned}
\mathcal F_{27}^g(-b_g)&\ge L_{\mathrm{dual},r}:=\sum_{j=1}^{N_r-1}\frac{(v_j^{\top}y)^2-(v_j^{\top}\zeta_r)^2}{j(j+1)}-2(y-\zeta_r)^{\top}u+\tau_r,\\
N_1=N_3&=256,\quad\tau_r=-\tfrac B{256}\lVert\zeta_r\rVert^2\ (r=1,3),\quad N_7=1024,\quad R_{1024}=\tfrac{7722234894029}{100391791500},\\
\tau_7&=\frac{y^{\top}\mu y-\zeta_7^{\top}\mu\zeta_7}{1024}-\frac{R_{1024}(\lVert y\rVert^2+\lVert\zeta_7\rVert^2)}{1024\cdot1025},\\
1.04158105&<L_{\mathrm{dual},1}<1.04158106,\quad1.00506057<L_{\mathrm{dual},3}<1.00506058,\quad1.00084200<L_{\mathrm{dual},7}<1.00084201.
\end{aligned}
$$

二十八个函数有更短的直接见证：取 $g=(28,1)$、$y=\mathsf J_{28}\widehat q_g$、$u=\widehat q_g-b_g$，仅舍去非负的 $y^{\top}(A-A_{64})y$ 与 $u^{\top}A^{-1}u$，保留完整混合项，得

$$
\mathcal F_{28}^g(-b_g)\ge L_{64}:=\sum_{j=1}^{63}\frac{(v_j^{\top}y)^2}{j(j+1)}-2y^{\top}u,\qquad1.0208431456<L_{64}<1.0208431457.
$$

这仅用 $63$ 行，无辅助向量、周期尾界或无限 Gram 逆矩阵。它排除该中点的首截止整盒保证，不是实际矩误差失败的下界。对所有组，极限中心 $y_\infty^g=A^{-1}\widehat q_g$ 满足 $\mathcal F_\infty^g(e)=e^{\top}A^{-1}e\le e^{\top}\mathsf J_Ke\le W_g(\mathsf J_K)<1$，所以并非所有候选都失败。逆的连续性与各固定盒的紧性给出最终一致成功；$(27,1)$ 未给数值截止。

**共用逆区间证明，分开每组常数。** 对 $g=(27,3),(27,7),(27,15),(28,1),(28,3),(28,7)$，完整误差恒等式与逆区间为

$$
\begin{aligned}
e^{\top}\mathsf J_Me+(y_M^g)^{\top}(A-A_M)y_M^g-\mathcal F_M^g(e)&=(\widehat q_g+e)^{\top}(\mathsf J_M-A^{-1})(\widehat q_g+e)\ge0,\\
L_{0,g}&=(A_{N_{0,g}}+(B/N_{0,g})I)^{-1},\quad\mathcal D_{0,g}=\mathsf J_{512}-L_{0,g},\\
R_{0,g}&=\max_k\sum_l|\mathcal D_{0,g,kl}|,\quad y_{c,g}=(\mathsf J_{512}-\mathcal D_{0,g}/2)\widehat q_g,\quad L_{0,g}\preceq A^{-1}\preceq\mathsf J_M\preceq\mathsf J_{512}\ (M\ge512).
\end{aligned}
$$

在[中心化逆区间证明](#sec-appm-nyman-k25-seventh-order-certificate)中取 $\Delta=\mathsf J_{512}-\mathsf J_M$、$T_0=\mathcal D_{0,g}/2-\Delta$。标量极化给出 $4t|w^{\top}T_0\widehat q_g|\le w^{\top}\mathcal D_{0,g}w+t^2\widehat q_g^{\top}\mathcal D_{0,g}\widehat q_g$；优化 $t>0$ 后取 $w=T_0\widehat q_g$，零情形分别处理，得 $\lVert y_M^g-y_{c,g}\rVert^2\le R_{0,g}\widehat q_g^{\top}\mathcal D_{0,g}\widehat q_g/4$，不要求矩阵交换、平方根或 $\mathcal D_{0,g}$ 可逆。下表向外有理界满足 $R_{0,g}<\overline R_g$、$\widehat q_g^{\top}\mathcal D_{0,g}\widehat q_g<\varepsilon_g$、$\lVert y_{c,g}\rVert<c_g$、$\sqrt{\overline R_g\varepsilon_g}<d_g$，故 $\lVert y_M^g\rVert<\nu_g=c_g+d_g/2$。

| $g$ | $N_{0,g}$ | $\overline R_g$ | $\alpha_g$ | $\varepsilon_g$ | $c_g$ | $d_g$ | $\nu_g$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $(27,3)$ | $4096$ | $1120$ | $47357067/50000000$ | $185321/12500000$ | $829/500$ | $40749/10000$ | $73909/20000$ |
| $(27,7)$ | $4096$ | $1120$ | $2916773/3125000$ | $737753/50000000$ | $331/200$ | $10163/2500$ | $9219/2500$ |
| $(27,15)$ | $16384$ | $719$ | $89996121/100000000$ | $579883/100000000$ | $899/500$ | $1021/500$ | $2819/1000$ |
| $(28,1)$ | $4096$ | $1142$ | $24662567/25000000$ | $1567631/100000000$ | $16739/10000$ | $5289/1250$ | $7579/2000$ |
| $(28,3)$ | $4096$ | $1142$ | $23389547/25000000$ | $187641/12500000$ | $8187/5000$ | $10351/2500$ | $9269/2500$ |
| $(28,7)$ | $16384$ | $758$ | $90106921/100000000$ | $580901/100000000$ | $1773/1000$ | $21/10$ | $2823/1000$ |

除 $(27,15),(28,7)$ 用 $W_g(\mathsf J_{512})<\alpha_g$ 外，其余组均由逆序保留 $e^{\top}\mathsf J_Me\le e^{\top}\mathsf J_Ke\le W_g(\mathsf J_K)<\alpha_g$；不声称绝对代价替代量 $W_g(\mathsf J_M)$ 单调。相位无关常数用上表的维数对应行。

相位无关 Abel 尾界给出 $y^{\top}(A-A_M)y\le(U_\mu/M+R_{\mathrm{glob}}/[M(M+1)])\lVert y\rVert^2$。因此对每组盒内的所有误差与整数 $M\ge512$，

$$
\mathcal F_M^g(e)<\alpha_g+\nu_g^2\left(\frac{\overline U}{M}+\frac{\overline R_{\mathrm{tail}}}{M(M+1)}\right)\qquad(e\in\mathcal B_g).
$$

| $g$ | 充分截止 $M_g$ | $M_g$ 处的预算 | 严格小于 |
| --- | --- | --- | --- |
| $(27,3)$ | $1509$ | $9114257558000137/9114360000000000$ | $0.99998877<1$ |
| $(27,7)$ | $1196$ | $14202059866343/14202500000000$ | $0.99996902<1$ |
| $(27,15)$ | $512$ | $8691237116879/8755200000000$ | $0.99269430<1$ |
| $(28,1)$ | $6413$ | $1282799581603/1282800000000$ | $0.99999968<1$ |
| $(28,3)$ | $1301$ | $76229868319/76230468750$ | $0.99999213<1$ |
| $(28,7)$ | $512$ | $2912603073217/2918400000000$ | $0.99801367<1$ |

仅两个标量倒数随 $M$ 递减，不声称完整误差单调。每组对所有整数 $M\ge M_g$、整盒误差均有表中界；实际误差的集合归属给出同样的实际方向保证。$1509,1196,6413,1301$ 都是充分截止，未证最小。$K=27$ 的三次组 $28\le M\le1508$、七阶组 $28\le M\le1195$，以及 $K=28$ 的一阶组 $29\le M\le6412$、三次组 $29\le M\le1300$ 仍未分类；在这些上端点得到大于一的充分上预算不是失败证明。$(27,15)$ 和 $(28,7)$ 的尾部自 $512$ 起受控。

**两个精化组的全部有限截止。** 两个小于一的端点不代替整盒证明。对 $g=(27,15),(28,7)$，取 $N=8192$、$d_M=y_M^g-y_N^g$；展开完整误差后再用 $A^{-1}\preceq\mathsf J_N$ 与 $\widehat q_g=A_Ny_N^g$：

$$
\begin{aligned}
\mathcal F_M^g(e)&\le C_M:=W_g(\mathsf J_N)+2\sum_i\omega_{g,i}|(Z^{\top}d_M)_i|+d_M^{\top}A_Nd_M\\
&\quad+\frac{(y_M^g)^{\top}\mu y_M^g}{N}+\frac{R_N\lVert y_M^g\rVert^2}{N(N+1)}\qquad(K\le M\le511,\ e\in\mathcal B_g).
\end{aligned}
$$

$(27,15)$ 的全部 $485$ 个预算均向外包围，唯一最大充分预算在 $M=28$，位于 $(0.9994514068,0.9994514069)$；$W_g(\mathsf J_{8192})$ 位于 $(0.8989284790,0.8989284791)$。$(28,7)$ 的全部 $484$ 个预算也均向外包围，唯一最大充分预算同在 $M=28$，位于 $(0.9993947153,0.9993947154)$；其参考核全部为正，完整绝对代价等于 $b_g^{\top}\mathsf J_{8192}b_g$，位于 $(0.9000907203,0.9000907204)$。每个有序核代价、线性绝对代价和混合项均保留；这不指定实际误差极值。

合并各自的无限尾部，$(27,15)$ 对所有整数 $M\ge27$ 的整盒完整平方方向误差小于 $0.99945141<1$，$(28,7)$ 对所有整数 $M\ge28$ 则小于 $0.99939472<1$。新中点消除了自身首截止障碍，旧中点的反例仍成立。

**算术证据与独立复核的边界。** 每个二十七函数组均由幂基积分与直接有理求逆，对照割圆递归、二项倒数、节点插值、移位矩与分数自由正 LDL 求解，完全匹配全部 $52$ 个矩、$229$ 个正质量、$52441$ 个核条目；后三组还匹配中心逆区间输入。每次求解余量为零。这是同一承担者的两个大算术算法。独立解析复核：一阶 $6974$ 条、三次 $10084$ 条小断言；七阶解析与端点复核分别 $16717$ 与 $1537$ 条。独立条件见证复算：一阶、三次各 $3334$ 条，七阶周期见证 $3128$ 条，使用既已接受的大矩而未独立重建。十五阶独立解析复核通过 $19243$ 条精确断言；另有 $320$ 位 Arb 条件复算重建 $S,Q,Z$、原生 Gram 与逆矩阵，包围每个有限预算及尾界，但其 $52$ 个大矩和 $229$ 个质量仍为承担者提供的有理输入。[十五阶推导与证据](https://github.com/the-omega-institute/trureturing-books/issues/7551) · [一阶](https://github.com/the-omega-institute/trureturing-books/issues/7467) · [三次](https://github.com/the-omega-institute/trureturing-books/issues/7493) · [七阶](https://github.com/the-omega-institute/trureturing-books/issues/7524)。

二十八个函数一阶组的两个同承担者精确算法完全匹配 $54$ 个分量矩、$241$ 个幂矩、$241$ 个正质量、$58081$ 个有序核条目及完整端点输入；另一次正 Bareiss 复算匹配周期端点、中心逆输入与 $63$ 行见证，每次除法精确、主元为正、求解余量为零。独立有界解析复核通过 $8265$ 条精确断言及另 $21$ 条标量检查；独立 $320$ 位 Arb 条件复算重建 $S,Q,Z$、原生 Gram、全部有序核代价、端点夹逼、见证与尾部输入，并精确核对 $b_g=Z\omega_g$。其 $54$ 个大矩与 $241$ 个质量是提供的条件，未独立重建；继承的标量包络也是有界解析复核的显式条件。这些复核均不是 Lean 验证。[二十八个函数的推导与证据](https://github.com/the-omega-institute/trureturing-books/issues/7587)。

三次 $\Phi_{28}$ 组的两种同承担者精确算法重新匹配全部 $54$ 个分量矩、$241$ 个正质量、$58081$ 个有序核项及上表两个端点区间；均保留所有继承因子、有号代价与完整混合项。中心逆区间和周期尾界给出表中 $1301$ 处的完整预算，而 $1300$ 处同一充分预算为 $81315945126997/81312500000000>1$，不证明该截止失败。相位常数只依赖未变的原生模型，复用前述有界解析复核；三次组的大矩、质量、端点与尾部计算没有另行独立重建，也不是 Lean 验证。[三次组推导与证据](https://github.com/the-omega-institute/trureturing-books/issues/7646)。

七阶 $\Phi_{28}$ 的两个同承担者精确算法重新匹配全部 $54$ 个分量矩、$241$ 个幂矩、$241$ 个正质量、$58081$ 个有序核条目及两个端点夹逼。独立有界解析复核通过 $1526$ 条精确断言；独立 $320$ 位 Arb 条件复算重建 $S,Q,Z$、逐个重建全部 $484$ 个原生有限 Gram 与逆矩阵，核对 $b_g=Z\omega_g$、每个完整预算及无限尾界；其区间与主算法的秩一逆更新复算一致，后者还在 $512$ 用新求逆核对。复核接收 $54$ 个大矩和 $241$ 个质量为显式条件，未独立重建这些输入；均不是 Lean 验证。[七阶组推导与证据](https://github.com/the-omega-institute/trureturing-books/issues/7664)。

每个失败见证都是共同可测选择包络中的合成端点，未被等同于实际矩误差；首截止失败不能外推到全部更大截止。所有旧组保留原中点与结论。这些固定空间计算不证明增长维数的稠密性、独立 RH 证明、零点单重性或 Hecke／Dedekind／Artin GRH；另有的冻结经典 RH 定理在此未用。
