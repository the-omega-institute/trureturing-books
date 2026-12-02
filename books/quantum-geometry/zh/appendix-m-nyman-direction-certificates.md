# M.8 有理 Nyman 方向的完整误差证书 {#sec-appm-nyman-direction-certificates}

[共享核正性](appendix-m-nyman-kernel-positivity.md)求出有限误差集合上的精确最坏能量，但实际方向还依赖截断 Gram 矩阵。这里把两项放在同一预算内：先为八函数、再为九函数重算有理中点，用有限个连续核证书处理较小截止，用逆矩阵夹逼处理全部无限尾部。两条构造分别从首个可逆截止起成立，不把核正性本身误当作误差已经足够小。

本节全部新增计算均为**手工推导，未另经 Lean 核验**。沿用前节的 $P_k=1+x+\cdots+x^{k-1}$、$R_k=\sum_{j=1}^{k-1}(j/k)x^{j-1}$、$S_7=P_3P_4P_5(1-x+x^2)P_7$，以及对数核 $K(x)=(\int_0^1x^s\,ds-x)/(1-x)$，端点取 $K(0)=0$、$K(1)=1/2$。七函数倒数包络的乘积 $H_7^\pm$ 仍按前节的显式因子定义；下面逐个加入新的分母因子，同时重算中点与宽度。

## M.8.1 从首个截止出发的八函数方向 {#sec-appm-nyman-k8-direction-certificate}

**先消因子，再验证实际方向（手工推导，未形式化）。** 增加一个函数会同时改变余数向量、Gram 矩阵与真实最小方向，不能直接沿用七函数的误差数值。不过周期从 $420$ 增至 $840$ 后，约去共同因子的分母只多出 $1+x^4$。下面在同一论证中重新构造有理中点，并证明八函数方向在每个可逆截止上的平方误差均小于 $37/40$。沿用前面的 $P_k,R_k,K$，定义

$$
\begin{aligned}
S_8&=S_7(1+x^4),&g_8&=P_{840}/S_8,&
Q_{8,k}&=R_kS_8/P_k\quad(2\le k\le8),\\
v_j^{(8)}&=((j\bmod k)/k)_{k=2}^8,&
V_8&=\sum_{j=1}^{840}v_j^{(8)}x^{j-1}=g_8Q_8,\\
A_M^{(8)}&=\sum_{j=1}^{M-1}\frac{v_j^{(8)}(v_j^{(8)})^{\top}}{j(j+1)},&
\mathsf J_M^{(8)}&=(A_M^{(8)})^{-1},&A^{(8)}&=A_\infty^{(8)},\\
B_8&=\sum_{k=2}^8((k-1)/k)^2=\frac{2887109}{705600}<\frac{41}{10}.&&&
\end{aligned}
$$

这里 $R_k=\sum_{j=1}^{k-1}(j/k)x^{j-1}$。由于 $P_8=P_4(1+x^4)$，每个商 $S_8/P_k$ 都是多项式；$S_8$ 的次数为 $21$，$Q_{8,k}$ 的次数为 $20$。对余数按周期求和即得上述分解，也可逐项相乘核对。各分母与 $Q_{8,k}$ 在 $[0,1]$ 上严格为正。

**新增因子的有理包络。** 令前面七函数构造的乘积为 $H_7^-,H_7^+$，并取

$$
\begin{aligned}
z_8&=(1-x^4)/2,&h_8^-&=(1+z_8)/2,&h_8^+&=h_8^-+z_8^2,\\
H_8^-&=H_7^-h_8^-,&H_8^+&=H_7^+h_8^+,&
H_8^-&\le1/S_8\le H_8^+,\\
D_8&=(H_8^+-xH_8^-)/4,&B_8^0&=(H_8^++xH_8^-)/4,\\
b_8&=\int_0^1D_8Q_8\,dx,&\widehat q_8&=\int_0^1B_8^0Q_8\,dx,&
q_8&=\int_0^1Q_8K/S_8\,dx.
\end{aligned}
$$

证明新增倒数界只需 $0\le z_8\le1/2$ 以及

$$
(1+x^4)h_8^-=1-z_8^2,\qquad
(1+x^4)h_8^+-1=x^4z_8^2\ge0.
$$

结合 $x/2\le K\le1/2$，得到 $D_8\ge0$ 及

$$
q_8-\widehat q_8\in\mathcal C_8
 :=\left\{\int_0^1D_8Q_8\xi\,dx:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\}.
$$

在 $[0,1)$ 上 $D_8>0$。中点与半宽次数均为 $42$，十四个分量被积式次数不超过 $62$。将每个单项式 $x^n$ 的积分换成 $1/(n+1)$，即可精确得到全部有理输入；七函数的旧中点没有被移用。

**负单项式系数并不阻止核为正。** 写 $Q_8=U_8(1,x,\ldots,x^{20})^{\top}$。直接计算得到

$$
\mathsf J_8^{(8)}=\begin{pmatrix}
14&-2&-10&4&-8&4&36/35\\
-2&20&-8&2&-16&2&88/35\\
-10&-8&40&-22&16&-2&-648/35\\
4&2&-22&52&-34&2&-52/35\\
-8&-16&16&-34&92&-46&-176/35\\
4&2&-2&2&-46&100&-2012/35\\
36/35&88/35&-648/35&-52/35&-176/35&-2012/35&109152/1225
\end{pmatrix}.
$$

首个 Gram 矩阵由七个向量 $v_1^{(8)},\ldots,v_7^{(8)}$ 的正权外积组成，且与上式相乘为单位矩阵，故它正定。后续 Gram 矩阵仍正定。单项式系数矩阵 $U_8^{\top}\mathsf J_8^{(8)}U_8$ 的最小元素为 $-46/35$，因此这条系数检验失效。改用次数二十的 Bernstein 基底，取

$$
\begin{aligned}
\beta_i(x)&=\binom{20}{i}x^i(1-x)^{20-i},&
\mathcal R_{ki}&=\begin{cases}\binom{i}{k}/\binom{20}{k},&k\le i,\\0,&k>i,\end{cases}\\
Z_8&=U_8\mathcal R,&H_M^{(8)}&=Z_8^{\top}\mathsf J_M^{(8)}Z_8.
\end{aligned}
$$

有理矩阵乘法给出 $\min_{i,j}(H_8^{(8)})_{ij}=2$，且对每个整数 $8\le M\le39$，均有 $\min_{i,j}(H_M^{(8)})_{ij}>9/5$。基函数非负且和为一，故这些有限截止上的核在整个正方形上严格为正。前面的 Fubini 能量差论证于是给出

$$
E_M^{(8)}:=\max_{e\in\mathcal C_8}e^{\top}\mathsf J_M^{(8)}e
 =b_8^{\top}\mathsf J_M^{(8)}b_8\qquad(8\le M\le39).
$$

在这些截止上，最大向量恰为 $\pm b_8$；等号迫使共同函数 $\xi$ 对 $D_8(x)\,dx$ 几乎处处取同一常号。这是整个共享集合的结论，不是独立选择分量误差的符号。

**实际方向与无限截止尾部。** 在前面的实际合成构造中，把函数数目改为八：$Tc=\sum_{k=1}^8c_k\rho_k$，$Z_0=[e_k-e_1/k]_{k=2}^8$，$w_*^{(8)}=T(e_1-Z_0(A^{(8)})^{-1}q_8)$，$r_M^{(8)}=e_1-Z_0\mathsf J_M^{(8)}\widehat q_8$。同样的零尾、驻点与变分论证成立。令 $y_M^{(8)}=\mathsf J_M^{(8)}\widehat q_8$，得到

$$
\begin{aligned}
\lVert Tr_M^{(8)}-w_*^{(8)}\rVert_2^2
 &\le e^{\top}\mathsf J_M^{(8)}e+
 \frac{B_8}{M}\lVert y_M^{(8)}\rVert_2^2,\qquad e=q_8-\widehat q_8,\\
C_M^{(8)}&:=E_M^{(8)}+\frac{B_8}{M}\lVert y_M^{(8)}\rVert_2^2
 <\frac{37}{40}\qquad(8\le M\le39).
\end{aligned}
$$

末行是 $32$ 个分别进行的精确有理比较；输入由上述多项式、有限 Gram 和与逆矩阵完全确定。在 $M=8$，更具体的严格界为

$$
\begin{aligned}
\frac{26765}{100000}&<E_8^{(8)}<\frac{26766}{100000},&
\frac{41791}{100000}&<\widehat q_8^{\top}\mathsf J_8^{(8)}\widehat q_8<\frac{41792}{100000},\\
\frac{92306}{100000}&<C_8^{(8)}<\frac{92307}{100000}<\frac{37}{40}.
\end{aligned}
$$

不能用有限表格代替所有后续截止。为此令 $L_{256}^{(8)}=(A_{256}^{(8)}+(B_8/256)I)^{-1}$ 及 $\mathsf D=\mathsf J_{32}^{(8)}-L_{256}^{(8)}$。Gram 尾部界和逆序给出，对每个 $M\ge32$，

$$
\begin{aligned}
0&\preceq\Delta_M:=\mathsf J_{32}^{(8)}-\mathsf J_M^{(8)}\preceq\mathsf D,\\
\lVert y_{32}^{(8)}\rVert_2^2&<\frac34<\left(\frac9{10}\right)^2,&
\operatorname{tr}\mathsf D&<111,&
\widehat q_8^{\top}\mathsf D\widehat q_8&<\frac9{400},&E_{32}^{(8)}&<\frac6{25}.
\end{aligned}
$$

这里四个数值界均来自同样的有限有理运算。由正半定矩阵的平方不超过其迹乘自身，

$$
\begin{aligned}
\lVert\Delta_M\widehat q_8\rVert_2^2
 &\le(\operatorname{tr}\mathsf D)\widehat q_8^{\top}\mathsf D\widehat q_8
 <\frac{999}{400}<\left(\frac85\right)^2,\\
\lVert y_M^{(8)}\rVert_2&<\frac9{10}+\frac85=\frac52,\\
\lVert Tr_M^{(8)}-w_*^{(8)}\rVert_2^2
 &<\frac6{25}+\frac{41}{10M}\left(\frac52\right)^2
 \le\frac{1409}{1600}<\frac{37}{40}\qquad(M\ge40).
\end{aligned}
$$

末行只需 $e^{\top}\mathsf J_M^{(8)}e\le e^{\top}\mathsf J_{32}^{(8)}e\le E_{32}^{(8)}$，不需要假定后续每个核都为正。结合有限比较，全部整数 $M\ge8$ 上均得平方误差小于 $37/40<1$；而 $M<8$ 时 Gram 秩至多 $M-1<7$，不可逆。新增因子的倒数界、Bernstein 核证书与重算的中点因此一起覆盖首个可逆截止及全部尾部。这仍只是固定八函数空间的手工误差证书，不给出随函数数目增长而趋零的误差序列，也不证明 Nyman 密度或独立的 RH 路线。

## M.8.2 九函数空间：有限峰值与无限尾部 {#sec-appm-nyman-k9-direction}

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
