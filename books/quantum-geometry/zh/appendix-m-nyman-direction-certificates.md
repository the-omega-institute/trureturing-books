# M.8 有理 Nyman 方向的完整误差证书 {#sec-appm-nyman-direction-certificates}

[共享核正性](appendix-m-nyman-kernel-positivity.md)求出有限误差集合上的精确最坏能量，但实际方向还依赖截断 Gram 矩阵。这里先把两项放在同一预算内：为八、九、十函数分别重算有理中点，用有限个连续核证书处理较小截止，用逆矩阵夹逼处理全部无限尾部。各条构造分别从首个可逆截止起成立。十一函数算例进一步区分包络障碍与实际方向误差：宽包络允许完整方向二次型超过一；收紧新分母的倒数界并重算中点后，结合有限 Gram 块与逆矩阵夹逼，可以从首个可逆截止起将实际平方误差控制在 $3579/4000$ 以下。十二函数扩展则说明，新增函数即使不扩大余数周期，也仍须重算有理中点；同一方法先给出每个可逆截止处小于 $143767/160000<9/10$ 的平方误差界，再以凸核包络及复合求积分别重算中点，把保证依次收紧到 $93779/128000<3/4$ 与 $33/50<2/3$。 十三函数的三次倒数包络则展示精度边界：共享核保持正性，允许端点的完整方向二次型仍可超过一；这不是真实锚点的误差下界。 [十四函数的变号核证书](appendix-m-nyman-signed-kernel-certificates.md)进一步区分核正性与完整方向控制：积分绝对 Bernstein 系数可以修复首截止处的变号核，给出每个 $M\ge14$ 的平方误差小于 $9991/10000$。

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

九函数的实际方向平方误差在每个整数 $M\ge9$ 上小于 $17659/20000$。充分预算在 $M=12$ 达峰，首个截止的成功不能代替中间比较；完整中点、有限核比较与逆矩阵夹逼见[有限 Gram 尾部](appendix-m-nyman-finite-gram-tails.md#sec-appm-nyman-k9-finite-tail)。

## M.8.3 十函数空间：保留一个遗漏单元 {#sec-appm-nyman-k10-direction}

十函数的标量尾预算失败后，保持重算中点不变并精确保留首个遗漏余数单元，可在每个整数 $M\ge10$ 上保证实际方向平方误差小于 $191/200$。完整证明见[遗漏单元修复](appendix-m-nyman-finite-gram-tails.md#sec-appm-nyman-k10-retained-cell)。下面的十一函数障碍则针对完整二次型，不能只靠改进尾预算消除。

## M.8.4 十一函数：包络障碍与精度修复 {#sec-appm-nyman-k11-enclosure-obstruction}

**先区别真实误差与包络中的误差（手工推导，未形式化）。** 十函数例中，保留一个遗漏单元便修好了充分预算。下面给出性质不同的障碍：一个明确的十一函数包络包含不可能满足目标的端点，即使使用完整的无限 Gram 矩阵也如此。这个端点只是放宽集合中的向量，不能据此断言真实 Nyman 方向的误差超过一。

沿用分数部分函数 $\rho_k(t)=\{1/(kt)\}$，本小节取

$$
\begin{aligned}
Tc&=\sum_{k=1}^{11}c_k\rho_k,&
a&=(1,1/2,\ldots,1/11)^{\top},&
Z_0&=[e_k-e_1/k]_{k=2}^{11},\\
v_j&=((j\bmod k)/k)_{k=2}^{11},&
A_M&=\sum_{j=1}^{M-1}\frac{v_jv_j^{\top}}{j(j+1)},&
A&=\sum_{j=1}^{\infty}\frac{v_jv_j^{\top}}{j(j+1)},\\
\mathsf J_M&=A_M^{-1},&
q&=Z_0^{\top}H_0e_1,&
B&=\sum_{k=2}^{11}\left(\frac{k-1}{k}\right)^2
 =\frac{1001726801}{153679680}.
\end{aligned}
$$

这里 $H_0=[\int_0^1\rho_k\rho_l\,dt]_{k,l=1}^{11}$。函数 $TZ_0$ 在每个开单元 $1/(j+1)<t<1/j$ 等于 $v_j$，在 $t>1$ 为零；单元端点不影响积分。向量 $v_1,\ldots,v_{10}$ 线性无关：若 $\sum_{j=1}^{10}c_jv_j=0$，坐标 $k=11$ 给出 $\sum_jjc_j=0$，其余坐标于是给出 $\sum_j\lfloor j/k\rfloor c_j=0$。从 $k=10$ 递降至 $2$，依次得到 $c_{10}=\cdots=c_2=0$，最后 $c_1=0$。所以 $M=11$ 是首个可逆截止，$A$ 亦严格正定。Cauchy--Schwarz 与望远镜求和给出

$$
0\preceq A-A_N\preceq\frac BN I\qquad(N\ge11).
$$

**固定被检验的包络。** 定义正因子

$$
\begin{aligned}
C&=1-x+x^2,&F_8&=1+x^4,&F_9&=1+x^3+x^6,\\
F_{10}&=1-x+x^2-x^3+x^4,&
S_{11}&=P_3P_4P_5CP_7F_8F_9F_{10}P_{11},\\
Q_k&=R_kS_{11}/P_k\quad(2\le k\le11),&
g&=P_{27720}/S_{11}.
\end{aligned}
$$

所有商均为多项式。具体地，$S_{11}=\prod_{d=2}^{11}\Phi_d$，每个 $d$ 都整除 $27720$，而 $P_k=\prod_{d\mid k,\ d>1}\Phi_d$。因此 $S_{11}$ 次数为 $41$，每个 $Q_k$ 次数为 $40$，且周期分解与锚点为

$$
\sum_{j=1}^{27720}v_jx^{j-1}=gQ,\qquad
q=\int_0^1\frac{QK}{S_{11}}\,dx.
$$

第二式沿用[有限尾部证明中的正 Laplace 表示](appendix-m-nyman-finite-gram-tails.md#sec-appm-nyman-k9-finite-tail)与周期消因子。$F_{10}=1-z_{10}$，其中 $z_{10}=x(1-x)(1+x^2)\in[0,1/2]$；其余因子的正性直接可见。因此所有 $Q_k$ 在 $[0,1]$ 上严格为正。

为使障碍可复算，逐个指定倒数界：

$$
\begin{aligned}
z_p&=1-P_p/p,&h_p^-&=(1+z_p)/p,&
h_p^+&=h_p^-+z_p^2\quad(p=3,4,5,7,11),\\
z_C&=x(1-x),&h_C^-&=1+z_C,&
h_C^+&=h_C^-+\tfrac43z_C^2,\\
z_F&=1-F/c,&h_F^-&=(1+z_F)/c,&
h_F^+&=h_F^-+z_F^2\quad((F,c)=(F_8,2),(F_9,3)),\\
h_{10}^-&=1+z_{10},&&&
h_{10}^+&=h_{10}^-+2z_{10}^2.
\end{aligned}
$$

对每个因子 $f=c(1-z)$，恒等式 $1/f-(1+z)/c=z^2/f$ 证明上述界；分别用 $P_p,F_8,F_9\ge1$、$C\ge3/4$ 与 $F_{10}\ge1/2$ 控制余项。令 $H^\pm$ 为九个对应界的乘积，则 $0<H^-\le1/S_{11}\le H^+$。定义

$$
\begin{aligned}
D&=(H^+-xH^-)/4,&m&=(H^++xH^-)/4,\\
b&=\int_0^1DQ\,dx,&\widehat q&=\int_0^1mQ\,dx,\\
\mathcal C&=\left\{\int_0^1DQ\xi\,dx:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\}.
\end{aligned}
$$

由 $x/2\le K\le1/2$，真实误差 $q-\widehat q$ 属于 $\mathcal C$。$D>0$ 于 $[0,1)$，而 $\pm b\in\mathcal C$。$D$ 与 $m$ 的次数均为 $82$；二十个矩的被积式次数不超过 $122$，逐项用 $\int_0^1x^n\,dx=1/(n+1)$ 计算，故全部输入都是明确的有理数。

对旧坐标 $2\le k\le10$，真实被积式仍满足 $Q_k/S_{11}=R_k/P_k$。但将各因子的倒数上下界分别相乘并不保留这种消去；新增 $P_{11}$ 改变了中点和宽度，尽管前九个真实锚点坐标并未改变。这正是不能从十函数证书直接外推的地方。

**核仍严格为正，但其最坏能量已过大。** 写 $Q=U(1,x,\ldots,x^{40})^{\top}$，取

$$
\begin{aligned}
\beta_i(x)&=\binom{40}{i}x^i(1-x)^{40-i},&
\mathcal R_{ki}&=
\begin{cases}\binom{i}{k}/\binom{40}{k},&k\le i,\\0,&k>i,\end{cases}\\
Z&=U\mathcal R,&H_{11}&=Z^{\top}\mathsf J_{11}Z,&
\min_{i,j}(H_{11})_{ij}&=2.
\end{aligned}
$$

最后一个等式是有限有理矩阵乘法；$Q=Z\beta$ 与 $\sum_i\beta_i=1$ 说明 $Q(x)^{\top}\mathsf J_{11}Q(y)\ge2$ 于整个正方形。Fubini 给出

$$
\begin{aligned}
E_{11}-e^{\top}\mathsf J_{11}e
&=\int_0^1\!\int_0^1D(x)D(y)
 Q(x)^{\top}\mathsf J_{11}Q(y)[1-\xi(x)\xi(y)]\,dx\,dy\ge0,\\
E_{11}&:=b^{\top}\mathsf J_{11}b
 =\max_{e\in\mathcal C}e^{\top}\mathsf J_{11}e,\\
\frac{108337}{100000}&<E_{11}<\frac{108338}{100000}.
\end{aligned}
$$

核的严格下界还表明，等号迫使 $\xi$ 对 $D(x)\,dx$ 几乎处处取同一常号，故最大向量恰为 $\pm b$。加上任何非负尾部预算都不能把 $E_{11}>1$ 降至一以下。不过，这本身仍只是否定一种充分预算。

**完整方向二次型的端点下界。** 对任意有理中点取 $y_M=\mathsf J_M\widehat q$、$r_M=e_1-Z_0y_M$。约束 $a^{\top}c=1$ 的合成方向在 $t>1$ 有共同尾部 $1/t$；严格凸性与驻点条件给出极小方向

$$
w_*=T(e_1-Z_0A^{-1}q).
$$

方向差在尾部为零。展开其平方范数，得到

$$
\begin{aligned}
\lVert Tr_M-w_*\rVert_2^2&=\mathcal F_M(q-\widehat q),\\
\mathcal F_M(e)&=(\widehat q+e)^{\top}A^{-1}(\widehat q+e)
 -2y_M^{\top}(\widehat q+e)+y_M^{\top}Ay_M.
\end{aligned}
$$

$\mathcal F_M$ 对任意向量 $e$ 都有代数定义；这里只在真实 $e=q-\widehat q$ 处把它认作实际方向误差。现在固定 $M=11$，取允许的端点 $e=-b$，并令

$$
\begin{aligned}
u&=\widehat q-b=\int_0^1xH^-Q/2\,dx,&y&=\mathsf J_{11}\widehat q,\\
U_{256}&=A_{256}+(B/256)I,&L_{256}&=U_{256}^{-1}.
\end{aligned}
$$

由 $A_{256}\preceq A\preceq U_{256}$ 得 $L_{256}\preceq A^{-1}$，于是

$$
\begin{aligned}
\mathcal F_{11}(-b)
&\ge u^{\top}L_{256}u-2y^{\top}u+y^{\top}A_{256}y
 =:\ell_{\mathrm{rob}},\\
\frac{130312}{100000}&<\ell_{\mathrm{rob}}<\frac{130313}{100000}.
\end{aligned}
$$

这些严格比较只涉及已指定的有理多项式积分、有限 Gram 和及正定线性求解。也可取有理变分见证 $z=L_{256}u$：由 $u^{\top}A^{-1}u\ge2z^{\top}u-z^{\top}Az\ge u^{\top}L_{256}u$ 得到同一下界，无需求出无限矩阵的数值逆。幂基积分与直接求逆，以及有理 Newton 积分与正 LDL 分解两种精确算法，给出相同的二十个矩、Bernstein 最小系数、$E_{11}$ 与 $\ell_{\mathrm{rob}}$；这是两种复算方法，不是独立评审或 Lean 核验。

因此 $\sup_{e\in\mathcal C}\mathcal F_{11}(e)>1.30312>1$。这已经否定了对整个指定包络成立的小于一的方向预算，任意增补精确 Gram 单元都不能使这个全称命题变真。需要改变的是允许的锚点集合，例如收紧倒数界或保留更多对数核相关性。端点 $u$ 并未被认作真实 $q$；实际值 $\mathcal F_{11}(q-\widehat q)$ 是否小于一仍未由此判定。这个局部障碍不反驳 Nyman 稠密性，也不决定零点单重性或独立 RH 证明。

**收紧倒数界，同时重算中点。** 障碍针对上面固定的中点与误差集合。现在保持 $S_{11},Q,A_M,A,q$ 不变，只替换 $P_{11}$ 的倒数包络；用上标 $\sharp$ 区分新的有理输入。仍取 $z_{11}=1-P_{11}/11$，但令

$$
\begin{aligned}
h_{11}^{-,\sharp}&=(1+z_{11}+z_{11}^2+z_{11}^3)/11,\\
h_{11}^{+,\sharp}&=h_{11}^{-,\sharp}+z_{11}^4,\\
P_{11}h_{11}^{-,\sharp}&=1-z_{11}^4,&
P_{11}h_{11}^{+,\sharp}-1&=(P_{11}-1)z_{11}^4\ge0.
\end{aligned}
$$

因为 $0\le z_{11}<1$ 且 $P_{11}\ge1$，这确实给出正的倒数上下界。其余八个因子的界保持前面的显式定义。将九个新界分别相乘得到 $H^{-,\sharp},H^{+,\sharp}$，于是

$$
\begin{aligned}
0<H^{-,\sharp}&\le1/S_{11}\le H^{+,\sharp},\\
D^\sharp&=(H^{+,\sharp}-xH^{-,\sharp})/4,&
m^\sharp&=(H^{+,\sharp}+xH^{-,\sharp})/4,\\
b^\sharp&=\int_0^1D^\sharp Q\,dx,&
\widehat q^\sharp&=\int_0^1m^\sharp Q\,dx,\\
\mathcal C^\sharp&=\left\{\int_0^1D^\sharp Q\xi\,dx:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\}.
\end{aligned}
$$

从 $x/2\le K\le1/2$ 得到真实误差 $e^\sharp=q-\widehat q^\sharp\in\mathcal C^\sharp$。现在 $D^\sharp,m^\sharp$ 的次数均为 $102$，二十个矩积分的被积多项式次数至多为 $142$。逐个单项式积分便完整指定新的有理中点与宽度；不能沿用宽包络的中点或线性方程解。以下构造取

$$
y_M^\sharp=\mathsf J_M\widehat q^\sharp,\qquad
r_M^\sharp=e_1-Z_0y_M^\sharp\qquad(M\ge11).
$$

**把锚点误差与 Gram 尾部放在同一恒等式中。** 令 $T_M=A-A_M$。由于 $A_My_M^\sharp=\widehat q^\sharp$，前面实际方向误差的展开等价于

$$
\begin{aligned}
\lVert Tr_M^\sharp-w_*\rVert_2^2
&=(e^\sharp-T_My_M^\sharp)^{\top}A^{-1}
   (e^\sharp-T_My_M^\sharp)\\
&\le(e^\sharp)^{\top}\mathsf J_Me^\sharp
 +(y_M^\sharp)^{\top}T_My_M^\sharp.
\end{aligned}
$$

这个上界不要求矩阵可交换。具体地，左端二次型是 $2z^{\top}(e^\sharp-T_My_M^\sharp)-z^{\top}Az$ 对 $z$ 的上确界。将 $A=A_M+T_M$ 拆开后，前一部分至多为 $(e^\sharp)^{\top}\mathsf J_Me^\sharp$，后一部分为

$$
-2z^{\top}T_My_M^\sharp-z^{\top}T_Mz
=(y_M^\sharp)^{\top}T_My_M^\sharp
 -(z+y_M^\sharp)^{\top}T_M(z+y_M^\sharp),
$$

故由 $T_M\succeq0$ 得到所需不等式。同一代数上界适用于任意误差向量；这里将真实的 $e^\sharp$ 代入，才得到实际合成方向的结论。

**两个连续核证书足够。** 复用前面的 Bernstein 矩阵 $Z$，定义

$$
\begin{aligned}
H_M&=Z^{\top}\mathsf J_MZ,&
E_M^\sharp&=(b^\sharp)^{\top}\mathsf J_Mb^\sharp,\\
\min_{i,j}(H_{11})_{ij}&=2,&
\min_{i,j}(H_{128})_{ij}&>\frac{37}{20},\\
\frac{64831}{100000}&<E_{11}^\sharp<\frac{64832}{100000}<\frac{13}{20},\\
\frac{57421}{100000}&<E_{128}^\sharp<\frac{57422}{100000}<\frac35.
\end{aligned}
$$

这些都是有限有理矩阵与矩积分的严格比较。Bernstein 基非负且和为一，所以两项系数最小值在整个 $[0,1]^2$ 上证明严格核正性，并非取样。与宽包络相同的 Fubini 论证给出

$$
\max_{e\in\mathcal C^\sharp}e^{\top}\mathsf J_Ne=E_N^\sharp
\qquad(N=11,128).
$$

因 $D^\sharp>0$ 在 $[0,1)$ 上成立，等号仍只对应两个常号端点 $\pm b^\sharp$。其他截止不必逐个证明核正性：逆序关系给出 $\mathsf J_M\preceq\mathsf J_{11}$ 对 $M\ge11$ 成立，$\mathsf J_M\preceq\mathsf J_{128}$ 对 $M\ge128$ 成立。这是半正定序，不是逐元素比较。

**较小截止保留整个有限 Gram 块。** 对 $11\le M\le127$，令

$$
C_M=E_{11}^\sharp
 +(y_M^\sharp)^{\top}(A_{256}-A_M)y_M^\sharp
 +\frac B{256}\lVert y_M^\sharp\rVert^2.
$$

由 $0\preceq A-A_{256}\preceq(B/256)I$，实际平方误差至多为 $C_M$。有限 Gram 和与下列精确秩一递推给出全部比较：

$$
\mathsf J_{m+1}=\mathsf J_m-
 \frac{\mathsf J_mv_mv_m^{\top}\mathsf J_m}
 {m(m+1)+v_m^{\top}\mathsf J_mv_m}.
$$

分母严格为正。从 $m=11$ 出发，逐一比较各个有理数 $C_M$ 得到下表；每一行的界对该范围内每个整数成立。

| 截止范围 | $C_M$ 的严格上界 |
| --- | --- |
| $M=11$ | $169/200$ |
| $M=12$ | $219/250$ |
| $13\le M\le15$ | $83/100$ |
| $16\le M\le31$ | $4/5$ |
| $32\le M\le63$ | $73/100$ |
| $64\le M\le127$ | $7/10$ |

全部 $117$ 个截止中，预算的唯一最大值是 $C_{12}$，且 $87519/100000<C_{12}<87520/100000$。这定位的是充分预算的峰值，不是实际方向误差的峰值，也不声称预算单调。因此所有这些截止的实际平方误差均小于 $219/250$。

**无限尾部只需一次逆矩阵夹逼。** 取

$$
\begin{aligned}
L&=(A_{2048}+(B/2048)I)^{-1},&
\mathcal D&=\mathsf J_{128}-L,\\
\Delta_M&=\mathsf J_{128}-\mathsf J_M,&
0&\preceq\Delta_M\preceq\mathcal D\qquad(M\ge128).
\end{aligned}
$$

最后一行来自 $L\preceq A^{-1}\preceq\mathsf J_M\preceq\mathsf J_{128}$。有限有理计算给出

$$
\lVert y_{128}^\sharp\rVert^2<\left(\frac54\right)^2,\qquad
\operatorname{tr}\mathcal D<115,\qquad
(\widehat q^\sharp)^{\top}\mathcal D\widehat q^\sharp<\frac{23}{2000}.
$$

对任意半正定矩阵 $\Delta$，有 $\Delta^2\preceq(\operatorname{tr}\Delta)\Delta$。因此

$$
\begin{aligned}
\lVert\Delta_M\widehat q^\sharp\rVert^2
&\le(\operatorname{tr}\mathcal D)
 (\widehat q^\sharp)^{\top}\mathcal D\widehat q^\sharp
 <115\cdot\frac{23}{2000}=\left(\frac{23}{20}\right)^2,\\
\lVert y_M^\sharp\rVert
&\le\lVert y_{128}^\sharp\rVert
 +\lVert\Delta_M\widehat q^\sharp\rVert
 <\frac54+\frac{23}{20}=\frac{12}{5}.
\end{aligned}
$$

将两个连续核证书、真实误差恒等式与 Gram 尾界合并，对每个 $M\ge128$ 有

$$
\begin{aligned}
\lVert Tr_M^\sharp-w_*\rVert_2^2
&<\frac35+\frac{131}{20M}\left(\frac{12}{5}\right)^2\\
&\le\frac35+\frac{131}{20\cdot128}\left(\frac{12}{5}\right)^2
 =\frac{3579}{4000}<\frac9{10},
\end{aligned}
$$

其中使用了 $B<131/20$。结合有限表中的 $219/250<3579/4000$，便得到每个整数 $M\ge11$ 上的实际平方方向误差界。

这些有限比较由两种精确算法复算：幂基积分、Gaussian 求逆与秩一递推，以及有理 Newton 积分、独立多项式插值与正定 LDL 分解。二者核对了全部二十个矩、两个 Bernstein 核、$117$ 个有限预算和三项夹逼量，且线性方程残差精确为零。这是同一计算者采用两种方法复算，不是独立评审或 Lean 核验。宽包络的障碍仍对其原中点与误差集合成立；本构造给出一个不同有理中点的完整精度保证。它处理固定的十一函数空间，不证明函数数目趋于无穷时的稠密性、零点单重性或独立 RH 路线的完成。

## M.8.5 十二函数：周期不变，锚点仍须重算 {#sec-appm-nyman-k12-composite-direction}

**同一空间中的三种中点（手工推导，未形式化）。** 加入第十二个函数不增加剩余周期，却改变共享包络。先固定真实 Gram 矩阵与最小方向，再比较三个分别重算的有理中点：粗核界、凸性界和复合求积界。它们分别保证每个可逆截止的实际平方方向误差小于 $143767/160000$、$93779/128000$ 和 $33/50<2/3$；这些常数比较保证的强度，并不比较不同中点的实际误差。

将 $T,a,Z_0,H_0$ 的函数指标扩到 $1\le k\le12$，将 $v_j,Q,q$ 的坐标扩到 $2\le k\le12$，并沿用 $A_M,A,\mathsf J_M,q$ 的定义。前十一条剩余向量线性无关：坐标十二给出 $\sum_jjc_j=0$，其他坐标给出 $\sum_j\lfloor j/k\rfloor c_j=0$，从 $k=11$ 降至 $2$ 依次推出 $c_{11}=\cdots=c_2=0$，随后 $c_1=0$。故恰在 $M\ge12$ 时可逆。令

$$
\begin{aligned}
F_{12}&=1-x^2+x^4,&S_{12}&=S_{11}F_{12}=\prod_{d=2}^{12}\Phi_d,\\
Q_k&=R_kS_{12}/P_k,&q&=\int_0^1QK/S_{12}\,dx,\\
B&=\sum_{k=2}^{12}((k-1)/k)^2=\frac{1130860421}{153679680}<\frac{184}{25},&
0&\preceq A-A_N\preceq\frac BN I\quad(N\ge12).
\end{aligned}
$$

因为 $12\mid27720$，周期仍为 $27720$；$P_{27720}/S_{12}$ 是多项式，同一周期消因子证明锚点公式。$S_{12}$ 次数为 $45$，每个 $Q_k$ 次数为 $44$，并在 $[0,1]$ 上严格为正。新倒数因子取

$$
\begin{aligned}
z_{12}&=x^2(1-x^2)\in[0,1/4],&F_{12}&=1-z_{12}\ge3/4,\\
h_{12}^-&=1+z_{12},&h_{12}^+&=1+z_{12}+\tfrac43z_{12}^2,\\
H_{12}^-&=H^{-,\sharp}h_{12}^-,&H_{12}^+&=H^{+,\sharp}h_{12}^+.
\end{aligned}
$$

恒等式 $1/(1-z)-(1+z)=z^2/(1-z)$ 证明新倒数界。$H^{\pm,\sharp}$ 恰是上一小节修复后的九因子乘积，含 $P_{11}$ 的三次下界与四次余项，所以 $0<H_{12}^-\le1/S_{12}\le H_{12}^+$。旧坐标的真实比值仍为 $Q_k/S_{12}=R_k/P_k$；分别相乘的倒数包络不保留该消去，不能复用旧中点。

**从粗核界到凸性界。** 粗界 $x/2\le K(x)\le1/2$ 给出

$$
\begin{aligned}
D_{12}&=(H_{12}^+-xH_{12}^-)/4,&m_{12}&=(H_{12}^++xH_{12}^-)/4,\\
b_{12}&=\int_0^1D_{12}Q\,dx,&\widehat q_{12}&=\int_0^1m_{12}Q\,dx.
\end{aligned}
$$

为改进核界，对 $0<t<1$ 的凸函数 $s\mapsto t^{2s}$ 用中点值 $t$ 与两分段梯形值 $(1+2t+t^2)/4$ 夹住积分。减去 $t^2$，除以 $1-t^2$，以连续性补端点，再用有理倒数界：

$$
\begin{aligned}
\frac{t}{1+t}&\le K(t^2)\le\frac{1+3t}{4(1+t)},&z&=(1-t)/2,\\
g^-(t)&=(1+z+z^2+z^3)/2,&g^+(t)&=g^-(t)+z^4,\\
(1+t)g^-(t)&=1-z^4,&(1+t)g^+(t)-1&=tz^4.
\end{aligned}
$$

故 $0<g^-\le1/(1+t)\le g^+$。多项式核界仍嵌在粗界中：下界用 $g^-\ge1/2$；上界的差乘以 $4(1+t)$ 为 $(1-t)[1-t(1+3t)(1-t)^3/16]\ge0$。定义

$$
\begin{aligned}
\ell(t)&=tg^-(t)H_{12}^-(t^2),&u(t)&=\tfrac14(1+3t)g^+(t)H_{12}^+(t^2),\\
\widetilde D&=(u-\ell)/2,&\widetilde m&=(u+\ell)/2,\\
\widetilde b&=\int_0^1 2t\widetilde D(t)Q(t^2)\,dt,&
\widetilde q&=\int_0^1 2t\widetilde m(t)Q(t^2)\,dt.
\end{aligned}
$$

**复合求积进一步收紧核。** 对凸函数 $s\mapsto t^{4s}$，两分段中点法与四分段梯形法给出下式。减去 $t^4$ 再除以 $1-t^4$，消去 $1-t$；连续性补上 $t=0,1$。

$$
\begin{aligned}
\frac{t+t^3}{2}&\le\int_0^1t^{4s}\,ds
 \le\frac{1+2t+2t^2+2t^3+t^4}{8},\\
\ell_c(t):=\frac{t(1+t+2t^2)}{2(1+t)(1+t^2)}
 &\le K(t^4)\le u_c(t):=\frac{1+3t+5t^2+7t^3}{8(1+t)(1+t^2)},\\
u_c(t)-\ell_c(t)&=\frac{1-t}{8(1+t)}.
\end{aligned}
$$

未做倒数多项式舍入时，这些界嵌在前一组界内：$\ell_c(t)-t^2/(1+t^2)=t(1-t)/[2(1+t)(1+t^2)]\ge0$，且 $(1+3t^2)/[4(1+t^2)]-u_c(t)=(1-t)/[8(1+t)]\ge0$。这不声称分别舍入后的多项式包络也嵌套。用同一 $g^\pm$ 定义

$$
\begin{aligned}
G^\pm(t)&=g^\pm(t)g^\pm(t^2),\\
L_c(t)&=\tfrac12t(1+t+2t^2)G^-(t)H_{12}^-(t^4),\\
U_c(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_{12}^+(t^4),\\
D_c&=(U_c-L_c)/2,&m_c&=(U_c+L_c)/2,\\
b_c&=\int_0^1 4t^3D_c(t)Q(t^4)\,dt,&q_c&=\int_0^1 4t^3m_c(t)Q(t^4)\,dt.
\end{aligned}
$$

**三个中点共用一个误差论证。** 因子 $2t$、$4t^3$ 分别是 $x=t^2$、$x=t^4$ 的完整 Jacobian。统一写 $(\alpha,\eta)=(D_{12},\widehat q_{12}),(\widetilde D,\widetilde q),(D_c,q_c)$，对应权重 $\omega(t)=1,2t,4t^3$ 与代换 $\phi(t)=t,t^2,t^4$。令 $b=\int_0^1\omega\alpha Q(\phi)\,dt$，则

$$
e=q-\eta\in\mathcal C_\eta
 :=\left\{\int_0^1\omega(t)\alpha(t)Q(\phi(t))\xi(t)\,dt:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\}.
$$

包络保证该包含关系；在 $\alpha=0$ 处误差被积式也为零，取 $\xi=0$ 即可。三个半宽与中点多项式的次数依次为 $110,225,455$，二十二个矩的被积式次数至多为 $154,314,634$。逐项使用 $\int_0^1t^n\,dt=1/(n+1)$ 完整指定有理输入。每次重算 $y_M=\mathsf J_M\eta$、$r_M=e_1-Z_0y_M$；$w_*=T(e_1-Z_0A^{-1}q)$ 保持固定。共同尾部为 $t>1$ 上的 $1/t$，归一化指 $a^{\top}c=1$，并非 Hilbert 范数为一。端点不影响积分。前面的驻定性与变分配方给出

$$
\lVert Tr_M-w_*\rVert_2^2
 =(e-(A-A_M)y_M)^{\top}A^{-1}(e-(A-A_M)y_M)
 \le e^{\top}\mathsf J_Me+y_M^{\top}(A-A_M)y_M.
$$

写 $Q=U(1,x,\ldots,x^{44})^{\top}$，取次数 $44$ 的 Bernstein 基，令 $\mathcal R_{ki}=\binom{i}{k}/\binom{44}{k}$ 对 $k\le i$ 成立，其余为零，并令 $Z=U\mathcal R$。精确有理矩阵计算给出

$$
\min_{i,j}(Z^{\top}\mathsf J_{12}Z)_{ij}=2,\qquad
\min_{i,j}(Z^{\top}\mathsf J_NZ)_{ij}>\frac{37}{20}
\quad(N=128,160).
$$

非负且和为一的基函数证明整个正方形的核正性，包括代换后的 $(\phi(t),\phi(s))$。Fubini 能量差给出 $E_N:=b^{\top}\mathsf J_Nb=\max_{e\in\mathcal C_\eta}e^{\top}\mathsf J_Ne$，由常号端点 $\pm b$ 取到；其余截止只用 PSD 逆序关系，无需逐点取样或假设每个较晚核都为正。取表中的切换截止 $C$，同一有限 Gram 块给出

$$
\lVert Tr_M-w_*\rVert_2^2<C_M:=a_0+
 y_M^{\top}(A_{512}-A_M)y_M+\frac B{512}\lVert y_M\rVert^2
 \quad(12\le M<C),
$$

其中 $E_{12}<a_0$。由秩一逆矩阵递推，逐个精确比较表中全部有限预算；每列唯一最大预算均为 $C_{12}$。这只定位充分预算的峰值，不断言实际误差的峰值或单调性。

| 有理中点 $\eta$ | $\widehat q_{12}$ | $\widetilde q$ | $q_c$ |
| --- | --- | --- | --- |
| 切换截止 $C$；有限预算数 | $128$；$116$ | $128$；$116$ | $160$；$148$ |
| $a_0$；$E_C$ 的严格上界 $a_1$ | $13/20$；$581/1000$ | $53/100$；$473/1000$ | $251/500$；$9/20$ |
| 每个有限预算的严格上界 | $21/25$ | $7/10$ | $33/50$ |
| $100000C_{12}$ 的严格区间 | $(83967,83968)$ | $(69293,69294)$ | $(65810,65811)$ |

共享误差能量的更细区间为：粗界的 $(E_{12},E_{128})$ 分别在 $(64563/100000,64564/100000)$、$(58000/100000,58001/100000)$；复合界的 $(E_{12},E_{160})$ 分别在 $(50106/100000,50107/100000)$、$(44721/100000,44722/100000)$。

**用逆序夹逼覆盖无限多个截止。** 对每列定义

$$
\begin{aligned}
L&=(A_{4096}+(B/4096)I)^{-1},&\mathcal D_C&=\mathsf J_C-L,\\
L&\preceq A^{-1}\preceq\mathsf J_M\preceq\mathsf J_C,&
0&\preceq\Delta_M:=\mathsf J_C-\mathsf J_M\preceq\mathcal D_C\quad(M\ge C).
\end{aligned}
$$

有限有理计算给出下表各项的严格上界；其中 $\nu,\tau,\delta$ 满足 $\lVert y_C\rVert<\nu$、$\operatorname{tr}\mathcal D_C<\tau$、$\eta^{\top}\mathcal D_C\eta<\delta$。PSD 平方估计与三角不等式给出

$$
\lVert\Delta_M\eta\rVert^2\le
 (\operatorname{tr}\mathcal D_C)\eta^{\top}\mathcal D_C\eta
 <\tau\delta\le h^2,\qquad \lVert y_M\rVert<\nu+h.
$$

| 中点 | $\nu$ | $\tau$ | $\delta$ | $h$ | $\nu+h$ |
| --- | --- | --- | --- | --- | --- |
| $\widehat q_{12}$ | $51/40$ | $116$ | $99/10000$ | $43/40$ | $47/20$ |
| $\widetilde q$ | $89/80$ | $116$ | $87/10000$ | $81/80$ | $17/8$ |
| $q_c$ | $11/10$ | $110$ | $7/1000$ | $9/10$ | $2$ |

于是每个 $M\ge C$ 都有 $\lVert Tr_M-w_*\rVert_2^2<a_1+184(\nu+h)^2/(25M)$，三列依次得到

$$
\begin{aligned}
\frac{581}{1000}+\frac{184}{25\cdot128}\left(\frac{47}{20}\right)^2
 &=\frac{143767}{160000}<\frac9{10},\\
\frac{473}{1000}+\frac{184}{25\cdot128}\left(\frac{17}{8}\right)^2
 &=\frac{93779}{128000}<\frac34,\\
\frac9{20}+\frac{184\cdot4}{25\cdot160}
 &=\frac{317}{500}<\frac{33}{50}<\frac23.
\end{aligned}
$$

有限界 $21/25<143767/160000$、$7/10<93779/128000$ 与复合列的 $C_M<33/50$，将三个保证分别延伸至每个整数 $M\ge12$。复合列在 $C=128$ 使用同类粗范数夹逼时预算约为 $0.69$，不足以证明目标；把有限比较延至 $159$，在 $160$ 切换即修复该预算，无需改变中点或包络。这个粗预算失败不是实际误差的反例。

各列均由两种精确算法核对：幂基积分、Gaussian 求逆与秩一递推；以及多项式插值、有理 Newton 积分与正定 LDL 求解，残差精确为零。第二种积分的节点数依次为 $155,315,635$；每列核对二十二个矩、两个核、全部有限预算及夹逼量。凸性中点在截止 $12,128$ 的求解能量分别位于 $(70385/100000,70386/100000)$、$(61876/100000,61877/100000)$；复合中点在截止 $12,160$ 的求解能量分别位于 $(67576/100000,67577/100000)$、$(59176/100000,59177/100000)$。这里求解能量指 $\eta^{\top}\mathsf J_M\eta$，不同于共享误差能量。

这仍是同一计算者的两种复算方法，不是独立评审或 Lean 核验。十一函数的宽包络障碍及其原中点保持有效；这里的三个证书只处理固定十二函数空间的方向逼近，不证明维数增长时的稠密性、零点单重性或独立 RH 证明，也未调用经典 RH 的冻结定理。

## M.8.6 十三函数：包络精度与完整方向误差 {#sec-appm-nyman-k13-cubic-obstruction}

**核正性不能代替锚点精度（手工推导，未形式化）。** 十二函数的复合求积证书并不自动延伸到十三函数。保持同样的核包络，为新增分母使用三次倒数下界时，一个允许的松弛锚点在首个可逆截止处已经使完整方向平方误差超过 $1.40545$。这里检验的是整个误差集合上的保证；真实锚点的误差并未因此得到下界。五次倒数包络使最坏锚点能量低于一，却仍留下完整方向误差超过一的允许端点，因而这两个检验必须分开。 提高到七次并重算中点后，有限 Gram 块与逆序夹逼给出每个 $M\ge13$ 的完整平方方向误差小于 $22/25<1$；先保留前两种包络的障碍，再给出这一精度修复的证明。

将 $T,a,Z_0,H_0$ 的函数指标延伸到 $1\le k\le13$，将 $v_j,Q,q$ 的坐标延伸到 $2\le k\le13$，并按原公式重建 $A_M,A,\mathsf J_M$。在各开单元 $1/(j+1)<u<1/j$ 上仍有 $TZ_0=v_j$，在 $u>1$ 上为零；端点零测，不影响积分。前十二个余数向量线性无关：第十三坐标给出 $\sum_jjc_j=0$，其余坐标给出 $\sum_j\lfloor j/k\rfloor c_j=0$，由 $k=12$ 递降到 $2$ 逐一消去系数，再得 $c_1=0$。因此恰在 $M\ge13$ 时可逆，且

$$
B=\sum_{k=2}^{13}\left(\frac{k-1}{k}\right)^2
 =\frac{213245285069}{25971865920}<\frac{8211}{1000},\qquad
0\preceq A-A_N\preceq\frac BN I\quad(N\ge13).
$$

尾界仍由 $\lVert v_j\rVert^2\le B$ 与望远镜求和得到。新增分母与真实锚点为

$$
\begin{aligned}
S_{13}&=S_{12}P_{13}=\prod_{d=2}^{13}\Phi_d,&
Q_k&=R_kS_{13}/P_k\quad(2\le k\le13),\\
q&=\int_0^1\frac{Q(x)K(x)}{S_{13}(x)}\,dx,&
\operatorname{lcm}(1,\ldots,13)&=360360.
\end{aligned}
$$

每个 $P_k$ 都整除 $S_{13}$，而 $S_{13}$ 整除 $P_{360360}$；周期消去与正 Laplace 积分给出锚点恒等式。$S_{13}$ 的次数为 $57$，各 $Q_k$ 的次数为 $56$，且在 $[0,1]$ 上严格为正。原有十一个真实坐标仍等于原来的 $R_k/P_k$ 积分，但乘积包络的中点和宽度必须全部重算。

**精确指定被否定的包络。** 保持上一节的十因子倒数乘积 $H_{12}^\pm$，其中 $P_{11}$ 使用三次下界与四次余项。只加入

$$
\begin{aligned}
z_{13}&=1-P_{13}/13,&
h_{13}^-&=(1+z_{13}+z_{13}^2+z_{13}^3)/13,\\
h_{13}^+&=h_{13}^-+z_{13}^4,&
H_{13}^\pm&=H_{12}^\pm h_{13}^\pm,\\
P_{13}h_{13}^-&=1-z_{13}^4,&
P_{13}h_{13}^+-1&=(P_{13}-1)z_{13}^4\ge0.
\end{aligned}
$$

由于 $0\le z_{13}\le12/13$，这些恒等式证明 $0<H_{13}^-\le1/S_{13}\le H_{13}^+$。沿用十二函数复合求积的 $g^\pm,G^\pm$ 与 $x=t^4$，定义

$$
\begin{aligned}
L_{13}(t)&=\tfrac12t(1+t+2t^2)G^-(t)H_{13}^-(t^4),\\
U_{13}(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_{13}^+(t^4),\\
D_{13}&=(U_{13}-L_{13})/2,&m_{13}&=(U_{13}+L_{13})/2,\\
b_{13}&=\int_0^1 4t^3D_{13}(t)Q(t^4)\,dt,&
\widehat q_{13}&=\int_0^1 4t^3m_{13}(t)Q(t^4)\,dt.
\end{aligned}
$$

这里 $L_{13}\le K(t^4)/S_{13}(t^4)\le U_{13}$，$4t^3$ 是完整的换元 Jacobian。$D_{13},m_{13}$ 的次数均为 $647$，二十四个矩积分的被积多项式次数至多 $874$；逐项使用 $\int_0^1t^n\,dt=1/(n+1)$ 即精确指定全部有理输入。真实误差属于

$$
q-\widehat q_{13}\in\mathcal C_{13}
 :=\left\{\int_0^1 4t^3D_{13}(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\}.
$$

在 $D_{13}=0$ 处误差被积式也为零，可取 $\xi=0$。特别地，常负号给出允许端点 $-b_{13}\in\mathcal C_{13}$，对应松弛锚点 $u_-=\widehat q_{13}-b_{13}=\int_0^1 4t^3L_{13}(t)Q(t^4)\,dt$。

**共享核仍然严格为正。** 写 $Q=W(1,x,\ldots,x^{56})^{\top}$，取 $\mathcal R_{ki}=\binom{i}{k}/\binom{56}{k}$（$k\le i$，否则为零）与 $Z=W\mathcal R$。有限有理计算给出

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{13}Z)_{ij}&=2,\\
\frac{118620}{100000}
 &<E_{13}:=b_{13}^{\top}\mathsf J_{13}b_{13}<\frac{118621}{100000},\\
\frac{142072}{100000}
 &<\widehat q_{13}^{\top}\mathsf J_{13}\widehat q_{13}<\frac{142073}{100000}.
\end{aligned}
$$

非负 Bernstein 基的和为一，所以整个正方形上都有 $Q(x)^{\top}\mathsf J_{13}Q(y)\ge2$。Fubini 能量差恒等式遂给出 $E_{13}=\max_{e\in\mathcal C_{13}}e^{\top}\mathsf J_{13}e$，由 $\pm b_{13}$ 达到。$E_{13}>1$ 只否定充分的锚点能量预算；要证明完整障碍，还须保留方向二次型中的全部交叉项。

**完整方向二次型在允许端点已超过一。** 令 $y=\mathsf J_{13}\widehat q_{13}$，$r=e_1-Z_0y$。对任意松弛锚点 $u=\widehat q_{13}+e$，同一余数 Gram 恒等式给出

$$
\begin{aligned}
\mathcal F_{13}(e)
 &:=\left\lVert Tr-T(e_1-Z_0A^{-1}u)\right\rVert_2^2\\
 &=(Ay-u)^{\top}A^{-1}(Ay-u)\\
 &=y^{\top}Ay-2y^{\top}u+u^{\top}A^{-1}u.
\end{aligned}
$$

在自变量大于一处，两向量的共同尾部相消。只有在 $e=q-\widehat q_{13}$ 时，第二个向量才是实际最小方向 $w_*$。端点 $e=-b_{13}$ 对应的 $u_-$ 尚未被认定为真实 $q$。取

$$
N=4096,\qquad U_N=A_N+(B/N)I,\qquad
A_N\preceq A\preceq U_N,\qquad
U_N^{-1}\preceq A^{-1}\preceq A_N^{-1}.
$$

将矩阵序分别用于二次型的两项，便得到完整无限 Gram 形式上的夹逼：

$$
\begin{aligned}
\ell_{13}&:=y^{\top}A_Ny-2y^{\top}u_-+u_-^{\top}U_N^{-1}u_-\\
 &\le\mathcal F_{13}(-b_{13})\\
 &\le y^{\top}U_Ny-2y^{\top}u_-+u_-^{\top}A_N^{-1}u_-=:h_{13},\\
\frac{140545}{100000}&<\ell_{13}<\frac{140546}{100000},&
\frac{141368}{100000}&<h_{13}<\frac{141369}{100000}.
\end{aligned}
$$

下界也可由有理变分见证 $z=U_N^{-1}u_-$ 得到：$u_-^{\top}A^{-1}u_-\ge2z^{\top}u_--z^{\top}Az\ge u_-^{\top}U_N^{-1}u_-$。因此不需要数值求逆无限矩阵，且严格有

$$
1.40545<\mathcal F_{13}(-b_{13})<1.41369.
$$

**锚点能量低于一，仍不足以控制完整方向。** 只把 $P_{13}$ 的倒数下界从三次提高到五次，其他十个因子与复合求积核保持不变。下标 $5$ 只标记这一个倒数阶数，不表示所有因子都使用五次近似。定义

$$
\begin{aligned}
h_5^-&=\frac1{13}\sum_{j=0}^{5}z_{13}^j,&
h_5^+&=h_5^-+z_{13}^6,&H_5^\pm&=H_{12}^\pm h_5^\pm,\\
P_{13}h_5^-&=1-z_{13}^6,&
P_{13}h_5^+-1&=(P_{13}-1)z_{13}^6\ge0,\\
h_5^--h_{13}^-&=\frac{z_{13}^4(1+z_{13})}{13}\ge0,&
h_{13}^+-h_5^+&=\frac{z_{13}^4(1+z_{13})(P_{13}-1)}{13}\ge0.
\end{aligned}
$$

这些余项恒等式不仅证明 $0<H_5^-\le1/S_{13}\le H_5^+$，还证明新包络逐点嵌套于原来的三次包络。重新定义

$$
\begin{aligned}
L_5(t)&=\tfrac12t(1+t+2t^2)G^-(t)H_5^-(t^4),\\
U_5(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_5^+(t^4),\\
D_5&=(U_5-L_5)/2,&m_5&=(U_5+L_5)/2,\\
b_5&=\int_0^1 4t^3D_5(t)Q(t^4)\,dt,&
\widehat q_5&=\int_0^1 4t^3m_5(t)Q(t^4)\,dt,\\
\mathcal C_5&=\left\{\int_0^1 4t^3D_5(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\}.
\end{aligned}
$$

完整 Jacobian 仍为 $4t^3$。$D_5,m_5$ 的次数均为 $743$，二十四个矩的被积多项式次数至多 $970$；全部按单项式积分重算，不复用三次中点。逐点有

$$
L_{13}\le L_5\le\frac{K(t^4)}{S_{13}(t^4)}\le U_5\le U_{13},\qquad
0\le D_5\le D_{13},\qquad \mathcal C_5\subseteq\mathcal C_{13}.
$$

最后一个包含关系可直接构造：在 $D_{13}>0$ 处将同一可测函数乘以 $D_5/D_{13}$，其余处取零。绝对锚点集合也满足 $\widehat q_5+\mathcal C_5\subseteq\widehat q_{13}+\mathcal C_{13}$：将新逐点区间中的任意选择写成旧区间中的选择即可。这两个包含关系都不把中点固定；它们不推出中点改变后的实际方向误差单调。

真实误差 $q-\widehat q_5\in\mathcal C_5$，在 $D_5=0$ 处仍取 $\xi=0$。同一个 $Q$、$Z$ 与 $\mathsf J_{13}$ 保持核下界 $2$，所以 Fubini 能量差给出

$$
\begin{aligned}
E_5&:=\max_{e\in\mathcal C_5}e^{\top}\mathsf J_{13}e
 =b_5^{\top}\mathsf J_{13}b_5,\\
0.86888964&<E_5<0.86888965<1,\\
1.07818252&<\widehat q_5^{\top}\mathsf J_{13}\widehat q_5<1.07818253.
\end{aligned}
$$

所有有限小数均表示精确有理数。极值仍由 $\pm b_5$ 达到；因此三次包络的锚点能量障碍已消失。但是，这个能量没有计入有限 Gram 截断与重算中点所产生的完整方向误差。为保持两套中点独立，写

$$
\begin{aligned}
y_M^{(5)}&=\mathsf J_M\widehat q_5,&
r_M^{(5)}&=e_1-Z_0y_M^{(5)},&u&=\widehat q_5+e,\\
\mathcal F_M^{(5)}(e)
 &:=\left\lVert Tr_M^{(5)}-T(e_1-Z_0A^{-1}u)\right\rVert_2^2\\
 &=(Ay_M^{(5)}-u)^{\top}A^{-1}(Ay_M^{(5)}-u).
\end{aligned}
$$

只有在真实 $e=q-\widehat q_5$ 处，该式才等于对实际最小方向 $w_*$ 的平方距离。允许端点 $-b_5\in\mathcal C_5$ 给出的松弛锚点仍未被认定为 $q$。沿用同一 $N=4096$ 与 $U_N$，完整逆序夹逼给出

$$
\begin{aligned}
y_5&=\mathsf J_{13}\widehat q_5,&
u_5&=\widehat q_5-b_5=\int_0^1 4t^3L_5(t)Q(t^4)\,dt,\\
\ell_5&:=y_5^{\top}A_Ny_5-2y_5^{\top}u_5+u_5^{\top}U_N^{-1}u_5\\
 &\le\mathcal F_{13}^{(5)}(-b_5)\\
 &\le y_5^{\top}U_Ny_5-2y_5^{\top}u_5+u_5^{\top}A_N^{-1}u_5=:h_5,\\
1.03030005&<\ell_5<1.03030006,&
1.03703673&<h_5<1.03703674.
\end{aligned}
$$

因此完整二次型满足 $1.03030005<\mathcal F_{13}^{(5)}(-b_5)<1.03703674$，即使最坏锚点能量已经低于一。这里夹住的是实际无限 Gram 形式；继续细化尾估计无法改变这一允许端点的结论。

**七次包络控制完整误差，而不只控制锚点能量。** 仍只改变 $P_{13}$ 的倒数阶数，定义

$$
\begin{aligned}
h_7^-&=\frac1{13}\sum_{j=0}^{7}z_{13}^j,&
h_7^+&=h_7^-+z_{13}^8,&H_7^\pm&=H_{12}^\pm h_7^\pm,\\
P_{13}h_7^-&=1-z_{13}^8,&
P_{13}h_7^+-1&=(P_{13}-1)z_{13}^8\ge0,\\
h_7^--h_5^-&=\frac{z_{13}^6(1+z_{13})}{13}\ge0,&
h_5^+-h_7^+&=\frac{z_{13}^6(1+z_{13})(P_{13}-1)}{13}\ge0.
\end{aligned}
$$

这些恒等式证明 $H_7^-\le1/S_{13}\le H_7^+$ 及其对五次包络的嵌套。保持同样的 $G^\pm$ 与复合求积，重新定义全部矩：

$$
\begin{aligned}
L_7(t)&=\tfrac12t(1+t+2t^2)G^-(t)H_7^-(t^4),\\
U_7(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_7^+(t^4),\\
D_7&=(U_7-L_7)/2,&m_7&=(U_7+L_7)/2,\\
b_7&=\int_0^1 4t^3D_7(t)Q(t^4)\,dt,&
\widehat q_7&=\int_0^1 4t^3m_7(t)Q(t^4)\,dt,\\
\mathcal C_7&=\left\{\int_0^1 4t^3D_7(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\}.
\end{aligned}
$$

完整 Jacobian 仍为 $4t^3$。$D_7,m_7$ 的次数均为 $839$，二十四个矩的被积多项式次数至多 $1066$；逐项按 $1/(n+1)$ 积分指定每个有理输入。包络给出 $e=q-\widehat q_7\in\mathcal C_7$，在 $D_7=0$ 处仍取 $\xi=0$。逐点嵌套给出

$$
L_5\le L_7\le\frac{K(t^4)}{S_{13}(t^4)}\le U_7\le U_5,\qquad
0\le D_7\le D_5,\qquad \mathcal C_7\subseteq\mathcal C_5.
$$

最后的包含关系同样由 $D_7/D_5$ 构造，分母为零处取零。绝对锚点集合也嵌套，但中点已经改变；嵌套本身并不证明完整误差界。对新的中点写

$$
\begin{aligned}
y_M^{(7)}&=\mathsf J_M\widehat q_7,&
r_M^{(7)}&=e_1-Z_0y_M^{(7)},&w_*&=T(e_1-Z_0A^{-1}q),\\
R_M&=A-A_M,&
\mathcal F_M^{(7)}(e)&=(Ay_M^{(7)}-\widehat q_7-e)^{\top}
 A^{-1}(Ay_M^{(7)}-\widehat q_7-e),\\
\lVert Tr_M^{(7)}-w_*\rVert_2^2
 &=\mathcal F_M^{(7)}(q-\widehat q_7),&
\mathcal F_M^{(7)}(e)&\le e^{\top}\mathsf J_Me+
 (y_M^{(7)})^{\top}R_My_M^{(7)}.
\end{aligned}
$$

最后一式适用于任意 $e$。在 $b=e-R_My_M^{(7)}$ 的变分恒等式 $b^{\top}A^{-1}b=\sup_z(2z^{\top}b-z^{\top}Az)$ 中，$A_M$ 部分至多为 $e^{\top}\mathsf J_Me$；余下部分等于 $(y_M^{(7)})^{\top}R_My_M^{(7)}-(z+y_M^{(7)})^{\top}R_M(z+y_M^{(7)})$，不超过第一项。这保留了所有交叉项，也不要求矩阵可交换。

**两个整方形核证书覆盖所有锚点误差。** 使用同一 $Q,Z$，有理计算给出

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{13}Z)_{ij}&=2,&
\min_{i,j}(Z^{\top}\mathsf J_{256}Z)_{ij}&>\frac{37}{20},\\
E_C^{(7)}&:=b_7^{\top}\mathsf J_Cb_7
 =\max_{e\in\mathcal C_7}e^{\top}\mathsf J_Ce
 \quad(C=13,256),\\
0.71771167&<E_{13}^{(7)}<0.71771168<\frac{359}{500},\\
0.64475600&<E_{256}^{(7)}<0.64475601<\frac{129}{200},\\
0.91247264&<\widehat q_7^{\top}\mathsf J_{13}\widehat q_7<0.91247265,\\
0.80753231&<\widehat q_7^{\top}\mathsf J_{256}\widehat q_7<0.80753232.
\end{aligned}
$$

非负 Bernstein 基函数在整方形上证明核正性；Fubini 能量差给出极值，仍在 $\pm b_7$ 达到。其他截止只用逆序，不假设每个核都逐点为正。对 $13\le M\le255$，保留到 $A_{1024}$ 的整个有限 Gram 块，得到

$$
\begin{aligned}
\mathcal F_M^{(7)}(e)&<C_M^{(7)}:=\frac{359}{500}
 +(y_M^{(7)})^{\top}(A_{1024}-A_M)y_M^{(7)}
 +\frac B{1024}\lVert y_M^{(7)}\rVert^2<\frac{22}{25},\\
0.87930593&<C_{13}^{(7)}<0.87930594<\frac{22}{25}
 \qquad(e\in\mathcal C_7).
\end{aligned}
$$

秩一逆递推精确比较了全部 $243$ 个有理预算；唯一最大者为 $C_{13}^{(7)}$。这只定位充分预算的峰值，不断言实际误差单调。

**一次逆序夹逼控制全部 $M\ge256$。** 定义

$$
\begin{aligned}
L_0&=(A_{4096}+(B/4096)I)^{-1},&
\mathcal D_0&=\mathsf J_{256}-L_0,\\
L_0&\preceq A^{-1}\preceq\mathsf J_M\preceq\mathsf J_{256},&
0&\preceq\Delta_M:=\mathsf J_{256}-\mathsf J_M\preceq\mathcal D_0,\\
\lVert y_{256}^{(7)}\rVert^2&<\left(\frac{131}{100}\right)^2,&
\operatorname{tr}\mathcal D_0&<148,&
\widehat q_7^{\top}\mathcal D_0\widehat q_7&<\frac9{1250}.
\end{aligned}
$$

前两行由 Gram 尾界与逆序得到，最后一行是有限有理计算。对半正定矩阵有 $\Delta_M^2\preceq(\operatorname{tr}\Delta_M)\Delta_M$，所以

$$
\begin{aligned}
\lVert\Delta_M\widehat q_7\rVert^2
 &\le(\operatorname{tr}\mathcal D_0)\widehat q_7^{\top}\mathcal D_0\widehat q_7
 <148\cdot\frac9{1250}<\left(\frac{26}{25}\right)^2,\\
\lVert y_M^{(7)}\rVert&<\frac{131}{100}+\frac{26}{25}=\frac{47}{20},\\
\mathcal F_M^{(7)}(e)&<\frac{129}{200}
 +\frac{8211}{1000M}\left(\frac{47}{20}\right)^2
 \le\frac{84186099}{102400000}<\frac{22}{25}<1
 \quad(M\ge256,\ e\in\mathcal C_7).
\end{aligned}
$$

合并有限预算便覆盖每个整数 $M\ge13$。代入真实误差得到实际方向到 $w_*$ 的界；对其他松弛锚点，第二个合成方向仍未被识别为真实极小方向。归一化仍指 $a^{\top}c=1$，不是单位 Hilbert 范数。

七次包络的两种精确算法核对全部二十四个新矩、两个整方形核、$243$ 个有限预算和无限尾部的夹逼量。第一种用幂基积分、高斯求逆与秩一逆递推。第二种从 $16$ 个节点重建最高 $15$ 次的核因子，在 $263$ 个有理 Newton 节点上用同样的移位矩积分最高 $262$ 次的 $x$ 多项式，并由 $57$ 个节点重建 $Q_k$；正 LDL 求解的残差精确为零。

两套包络分别由两种精确算法核对了全部二十四个矩、Bernstein 最小项、锚点与中点能量，以及上下端点。第一种用幂基积分和 Gaussian 求逆；第二种由 $16$ 个有理节点重建次数至多 $15$ 的核因子，三次与五次包络分别用 $215,239$ 个有理 Newton 节点积分次数至多 $214,238$ 的 $x$ 多项式，使用移位矩 $\int_0^1 4t^3t^r(t^4)^j\,dt=4/(4j+r+4)$，并由 $57$ 个节点重建 $Q_k$。正 LDL 分解和严格为零的求解残差另行核对端点。这是同一承担者采用的两种算法，不是独立评审或 Lean 验证。

因此，“对每个 $M\ge13$ 和每个 $e\in\mathcal C_{13}$ 都有 $\mathcal F_M(e)<1$”在三次包络的 $M=13,e=-b_{13}$ 已为假；五次包络的对应命题“对每个 $M\ge13$ 和每个 $e\in\mathcal C_5$ 都有 $\mathcal F_M^{(5)}(e)<1$”也在 $M=13,e=-b_5$ 为假。即使完全消除 Gram 尾估计的松弛，也不能挽救这两个固定包络命题。七次证书改变了允许的锚点集合并重新计算中点，控制的是完整方向二次型。不同中点的保证不能比较其实际误差；固定十三函数空间的界也不证明维数增长时的稠密性。这些结论不提供真实误差的下界，不否定 Nyman 稠密性，不解决零点单重性，也不是独立的 RH 证明；上述推导没有使用另行冻结的经典 RH 定理。
