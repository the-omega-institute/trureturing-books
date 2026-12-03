# I.4 CM Weil 局部化与短窗障碍

短支撑的强制性只控制局部测试。下面接续[完整 CM Weil 形式及其 Gamma 能量](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-cm-weil-tests)，推导滑动窗口的精确交互项，再检验局部裕量能否覆盖该项。全部分析仍属手工推导（`ARGUED`）。

## 任意支撑仍需的算术输入

短区间的正性为何不能直接拼成任意支撑的正性？滑动窗口给出精确的交互项。以下仍为手工推导（`ARGUED`），不使用所求的零点定位。把完整算术部分写成

$$
\begin{aligned}
\mathcal W_{\rho,5}(f)&=\mathcal A(f)
 +\sum_{r\in\mathcal D}a_r\operatorname{Re}C(r),\\
a_{m\log p}&=-\frac{2b_\rho(p,m)\log p}{p^{m/2}}
 \quad(p\ne5,\ m\ge1,\ p^m\equiv1\pmod5),\\
a_{2j\log5}&=-\frac{\log5}{5^j}\quad(j\ge1).
\end{aligned}
$$

$\mathcal D$ 是这两行列出的正位移集合。第一行系数包含 $23$ 处的惯性不变部分且只计一次，第二行保留 $5$ 处的原始局部修正。若 $f$ 支撑于长度 $R$ 的区间，则只有 $r<R$ 能贡献。

取实值 $g\in C_c^\infty(\mathbb R)$，支撑包含在长度 $L$ 的区间内，且 $\|g\|_2=1$。令

$$
\begin{aligned}
f_t(u)&=g(u-t)f(u),\\
\kappa_g(v)&=\int_{\mathbb R}g(u+v)g(u)\,du,\\
\int_{\mathbb R}\|f_t\|_2^2\,dt&=\|f\|_2^2,\qquad
\int_{\mathbb R}C_{f_t}(v)\,dt=\kappa_g(v)C(v).
\end{aligned}
$$

换元和 Fubini 定理给出后两式；$\kappa_g$ 为实偶函数，$|\kappa_g|\le1$，$\kappa_g(0)=1$，且 $|v|\ge L$ 时 $\kappa_g(v)=0$。由[完整形式的 Gamma 能量表示](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-cm-short-support)直接得到

$$
\begin{aligned}
\Gamma_g(f)&=2\int_0^\infty K(v)
 (1-\kappa_g(v))\operatorname{Re}C(v)\,dv,\\
\mathcal R_g(f)&=\Gamma_g(f)
 -\sum_{r\in\mathcal D}a_r(1-\kappa_g(r))
                   \operatorname{Re}C(r),\\
\mathcal W_{\rho,5}(f)
 &=\int_{\mathbb R}\mathcal W_{\rho,5}(f_t)\,dt
   -\mathcal R_g(f).
\end{aligned}
$$

这里 Gamma 项的符号由 $\int\mathcal A(f_t)\,dt-\mathcal A(f)=\Gamma_g(f)$ 固定；算术项则把每个 $C(r)$ 乘以 $\kappa_g(r)$。又有 $1-\kappa_g(v)=\|g(\cdot+v)-g\|_2^2/2\le v^2\|g'\|_2^2/2$，抵消 $K(v)$ 在零点的奇性。无穷远处 $K$ 指数衰减，而每个算术和有限，故换序与相减均合法。

若长度 $L$ 内所有测试满足 $\mathcal W_{\rho,5}(h)\ge\varepsilon\|h\|_2^2$，积分后便有

$$
\mathcal W_{\rho,5}(f)\ge\varepsilon\|f\|_2^2-\mathcal R_g(f).
$$

因此，独立证明所有 $f$ 的带符号界 $\mathcal R_g(f)\le\varepsilon\|f\|_2^2$ 就足以完成这条拼接路线。它同时保留窗口内的部分重叠和窗口外 $\kappa_g(r)=0$ 的全部算术位移。但把局部二次型压成一个标量下界会丢失能量。保留超出该下界的部分，令

$$
\begin{aligned}
E_g(f)&=\int_{\mathbb R}\left(\mathcal W_{\rho,5}(f_t)
                    -\varepsilon\|f_t\|_2^2\right)dt,\\
\mathcal W_{\rho,5}(f)-\varepsilon\|f\|_2^2
 &=E_g(f)-\mathcal R_g(f).
\end{aligned}
$$

取 $\varepsilon=1/1000$。[完整形式的逐格证书](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-cm-short-support)因保留多余 Gamma 能量，证明了长度至多 $\log331$ 的整个测试类满足 $E_g(f)\ge\mathcal R_g(f)$，对任一这样的归一化平滑窗口均成立。这个比较来自完整二次型的证书，不能仅由较短区间的标量下界推出；下文对余项的障碍并不排除它。

**逐项取绝对值的代价。** 令 $D_g=2\int_0^\infty K(v)(1-\kappa_g(v))\,dv$。柯西–施瓦茨给出

$$
\mathcal R_g(f)\le
 \left(D_g+\sum_{\substack{r\in\mathcal D\\r<R}}
 |a_r|(1-\kappa_g(r))\right)\|f\|_2^2.
$$

$D_g$ 正是归一化窗口 $g$ 自身的 Gamma 能量。对它使用[双侧外部能量界](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-cm-short-support)，得到

$$
\begin{aligned}
D_g&\ge2h(L/2)=2\log\coth(L/8)>4e^{-L/4},\\
L=\log281\quad&\Longrightarrow\quad
D_g>\frac4{281^{1/4}}>\frac45>\frac1{1000}.
\end{aligned}
$$

严格界用 $\log((1+x)/(1-x))>2x$（$0<x<1$）及 $281<5^4$。而 $D_g$ 作为单独 Gamma 交互项的一致上界不能再降低：取实值 $\phi\in C_c^\infty$、$\|\phi\|_2=1$，令 $f_M(u)=M^{-1/2}\phi(u/M)$。则 $C_{f_M}(v)=C_\phi(v/M)\to1$，由控制收敛得 $\Gamma_g(f_M)\to D_g$。若只使用固定裕度 $\varepsilon=1/1000$，上述绝对值估计想要闭合，必要条件已是 $L>4\log4000$；算术损失还未计入。

这排除了用现有裕度逐项估计后直接拼接的证明，未构造 $\mathcal W_{\rho,5}$ 的负测试。保留符号是否足够，须对具体窗检验。

**从正弦窗到所有短窗。** 正弦给出可手算的自相关，先看这一候选，再检验换窗能否消除损失。以下仍为手工推导（`ARGUED`）。令 $L=\log281$、$B=\log311$，定义

$$
\begin{aligned}
h_T(u)&=\sqrt{\frac2T}\sin\frac{\pi u}{T}\quad(0<u<T),
 \qquad h_T(u)=0\quad(u\notin(0,T)),\\
k(x)&=(1-x)\cos(\pi x)+\frac{\sin(\pi x)}\pi\quad(0\le x\le1),
 \qquad k(x)=0\quad(x\ge1),\\
\kappa_{h_T}(v)&=k(|v|/T),\qquad \|h_T\|_2=1,
 \qquad \|h_T'\|_2^2=\frac{\pi^2}{T^2}.
\end{aligned}
$$

自相关公式由积分两个正弦的乘积得到。$k'(x)=-\pi(1-x)\sin(\pi x)\le0$，故 $0\le k\le1$。这里 $B=\log311$；在[完整算术清单](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-cm-short-support)中，$311$ 项恰处于测试支撑端点。内部新增候选 $281$ 的迹仍为零：$q$ 模 $281$ 仅有根 $129$，所以 $b_\rho(281,1)=0$。端点 $311$ 的自相关为零，非零算术项仍恰为上述十三项，包括 $25$ 的原始修正，$23^4$ 仍在支撑外。取 $g=h_L$、$f=h_B$，记 $J=\sum_ja_j(1-k(s_j/L))k(s_j/B)$。把 Gamma 积分在 $v/B$ 上分成 $1024$ 格，逐格对递减的 $K,k$ 取右端、对递增的 $1-k$ 取左端，得到

$$
\Gamma_{h_L}(h_B)>\frac{5769}{10000},\qquad
\frac{3568}{10000}<J<\frac{3569}{10000},\qquad
\mathcal R_{h_L}(h_B)>\frac{22}{100}.
$$

[精确有理证书](https://github.com/the-omega-institute/trureturing-books/issues/3681)以带尾界的对数级数、Machin 公式及 Taylor 余项给出这些界，不依赖浮点积分。$h_L,h_B$ 可由各自开区间内归一化的实值 $C_c^\infty$ 函数在 $H^1$ 中逼近。自相关收敛及 $1-\kappa_g(v)\le\min\{2,v^2\|g'\|_2^2/2\}$ 使支配收敛适用，故充分接近的平滑窗与测试仍有 $\mathcal R_g(f)>1/5$。

换用任意实值 $g\in C_c^\infty(\mathbb R)$、$\|g\|_2=1$，支撑包含在长度 $L$ 的区间内，结论仍强于所需的反例：$\mathcal R_g(h_B)>1/100$。平移支撑至 $[0,L]$，置 $\varphi(x)=\sqrt Lg(Lx)$，在 $(0,1)$ 外补零。把损失 $1-\kappa_g$ 写成平移差平方，得到

$$
\begin{aligned}
w(v)&=K(v)k(v/B),\qquad c_j=a_jk(s_j/B),\qquad S=\sum_jc_j,\\
(T_c\varphi)(x)&=\frac12\sum_jc_j\bigl(\varphi(x-s_j/L)+\varphi(x+s_j/L)\bigr),\\
V(x)&=\int_{Lx}^{B}w(v)\,dv+\int_{L(1-x)}^{B}w(v)\,dv,\\
\mathcal R_g(h_B)&=\int_0^1(V(x)-S)|\varphi(x)|^2\,dx+\langle T_c\varphi,\varphi\rangle\\
&\quad+\frac L2\int_0^1\!\int_0^1w(L|x-y|)|\varphi(x)-\varphi(y)|^2\,dx\,dy.
\end{aligned}
$$

这把“选好窗口”化成一个固定的带符号能量问题。取 $N=64$、$h=1/N$、$I_i=(ih,(i+1)h)$，写 $\varphi=p+r$，$p|_{I_i}=z_i$、$\int_{I_i}r=0$。取有理下包络 $q_{ik}\le Lw(L(|i-k|+1)h)$、$v_i\le\inf_{I_i}V$。因 $w$ 非负递减，前者控制每对格的核；后者由从 $L(i+1)h$ 和 $L(1-ih)$ 至 $B$ 的两个积分各取 $4096$ 等分网格的完整内含小格、用右端矩形给出。于是

$$
\begin{aligned}
\gamma_i&=h\sum_kq_{ik},\qquad
 z^*Gz=h^2\sum_{i<k}q_{ik}|z_i-z_k|^2,\\
\Gamma_g(h_B)&\ge z^*(G+h\operatorname{diag}(v_i))z
 +\sum_i(v_i+\gamma_i)\|r\|_{L^2(I_i)}^2,\\
A&=\frac{71}{100},\quad S_+=\frac{438}{1000},\quad
 \varepsilon=\frac1{100},\quad\beta=\frac{49}{10},\quad\eta=10^{-6},\\
\|T_c\|&\le\sum_j|c_j|<A,\qquad \sum_j|\bar c_j|<A,\qquad S<S_+,\\
 \min_i(v_i+\gamma_i-S_+-A-\varepsilon)>\beta.
\end{aligned}
$$

这些界和下述矩阵均由[完整有理生成程序](https://github.com/the-omega-institute/trureturing-books/issues/3693)复算。程序沿用[初等函数包络](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-cm-short-support)，取 $q_{ik},v_i$ 的下端；对 $c_j,d_j=s_j/L$ 取误差严格小于 $\delta=10^{-12}$ 的有理近似 $\bar c_j,\bar d_j$。令 $B_{ik}=\langle T_c\mathbf1_{I_k},\mathbf1_{I_i}\rangle$，以质量矩阵 $hI$ 归一化算子范数，则

$$
\begin{aligned}
(B_0)_{ik}&=\frac12\sum_{j,\sigma=\pm1}\bar c_j
 |I_i\cap(I_k+\sigma\bar d_j)|,\\
\|B-B_0\|_{hI}&\le64^2\delta(A+13h)
 =\frac{1461}{390625000000}<\eta,\\
H&=G+h\operatorname{diag}\!\left(v_i-S_+-\varepsilon-\frac{A^2}{\beta}-\eta\right)+B_0,\\
\mathcal R_g(h_B)-\varepsilon\|\varphi\|_2^2
 &\ge z^*Hz+\beta\|r\|_2^2-2A\|p\|_2\|r\|_2
       +\frac{A^2}{\beta}\|p\|_2^2\ge z^*Hz.
\end{aligned}
$$

第一行的交长随位移为 $1$-Lipschitz，给出第二行误差界。倒数第二行中预留的 $\eta$ 吸收该误差；最后一行用 $|\langle T_cp,r\rangle|\le A\|p\|_2\|r\|_2$，并补成一个平方。有理区间 LDL 的全部 $64$ 个主元严格大于 $1/1000$，故 $H$ 正定。若 $p\ne0$，则 $z^*Hz>0$；若 $p=0$，则尚有 $\beta\|r\|_2^2>0$。因此对每个归一化窗口都有严格下界 $\mathcal R_g(h_B)>1/100$，格内涨落并未被有限矩阵遗漏。

可以先选定一个平滑测试，再让窗口变化。取 $t=10^{-8}$，用积分为一的非负核平滑 $(h_B-t)_+$，得到 $w$。核在 $|x|<t/2$ 内正比于 $\exp[-1/(1-(2x/t)^2)]$，其余处为零。因 $5<B<6$，正弦的 Lipschitz 常数小于 $2/5$，故 $w$ 的支撑包含在 $[t/2,B-t/2]$ 内。截断的 $L^2$ 误差至多 $\sqrt B\,t$。截断后导数范数至多 $\|h_B'\|_2<1$，平均平移又引入至多 $t/2$ 的误差。于是 $\|w-h_B\|_2<3t$。归一化得实值平滑单位测试 $f=w/\|w\|_2$，满足 $d=\|f-h_B\|_2<6t$、$\|f'\|_2+\|h_B'\|_2<3$。

记 $C_q$ 为实值单位测试 $q$ 的自相关。将 $1-C_q(v)$ 写成平移差范数平方的一半，再将平方差分解，可得 $|C_f(v)-C_{h_B}(v)|\le3|v|d$。直接展开内积又得上界 $2d$。由 $K(v)\le1/v$、$|1-\kappa_g|\le2$ 及两自相关在 $v\ge B$ 时为零，Gamma 项的误差至多 $12Bd<72d$。十二个普通系数的绝对值均小于 $4$，因为 $|b_\rho|\le2$ 且 $\log(p)/\sqrt{p^j}\le2/e$。原始修正的绝对值小于 $1$，故算术误差至多 $4d(12\cdot4+1)=196d$。上述正弦下界因此给出 $\mathcal R_g(f)>m=1/100-268\cdot6t=124799/12500000$，对每个长度至多 $L$ 的单区间窗同时成立。

现在让同一归一化平滑实窗 $g$ 的支撑落在有限多个长度至多 $L$、相邻间隙至少为 $L$ 的区间内。各非零限制在间隙中补零后仍光滑，记其平方范数为 $p_i$、单位化后的函数为 $u_i$，则 $\sum_i p_i=1$。位移 $0\le v\le L$ 时异区间至多端点相接，故 $\kappa_g(v)=\sum_i p_i\kappa_{u_i}(v)$。位移超过 $L$ 时各区间自身的相关均为零。全部有效算术位移至多为 $\log271$，因此只有 Gamma 积分的尾段产生交叉项：

$$
\mathcal R_g(f)-\sum_i p_i\mathcal R_{u_i}(f)
=-2\int_L^B K(v)C_f(v)\kappa_g(v)\,dv .
$$

截断与平均保持正弦的 Lipschitz 上界，且 $\|w\|_2>1-3t>4/5$，故 $f$ 的 Lipschitz 常数小于 $1/2$。令 $s=B-v$，由两端点的界有 $|C_f(B-s)|\le\int_0^s x(s-x)\,dx/4=s^3/24$。由 $K(L)=\sqrt{281}/280<17/280$ 及 $B-L<30/281<11/100$，交叉项的绝对值小于 $17(11/100)^4/13440$。因此 $\mathcal R_g(f)>13418139583/1344000000000>1/200$，与区间个数及位置无关。这给出带符号余项的下界。要证明完整形式在任意支撑上的正性，仍需

$$
\mathcal P_5(f*\widetilde f)+\mathcal E_5(f*\widetilde f)
 \le\mathcal A(f)\qquad\bigl(f\in C_c^\infty(\mathbb R)\bigr).
$$

若四个因子的零点都在中线上，则左侧谱配对为 $\tfrac14\sum m_\lambda(\varrho)|F(\varrho)|^2\ge0$。反向的经典 Weil 分离判据要求整个测试类；对四个完成函数的乘积应用它，零点重数为各因子重数之和，没有相互抵消。只验证有限几个测试、只控制[短支撑类](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-cm-short-support)，或把所求零点定位当作正性证明的前提，均未提供这项任意支撑输入。偏离临界线的反射对 $\varrho,1-\bar\varrho$ 的贡献是 $2m\operatorname{Re}(F(\varrho)\overline{F(1-\bar\varrho)})$，并非模平方。类角色的三阶算术信息仍保留在 $\mathcal P_5$ 中的 $S_3$ 幂迹内；狄利克雷 GRH 定理 没有估计这整个二次型。[theta 提升的范数恒等式](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge)也没有把它识别为一个非负范数。即使得到正性，重数仍只是正权重，零点单重性与独立的人类证明路线仍需各自的论证。

## 正裕量为何必须收缩 {#sec-ou-appb-cm-vanishing-margin}

有限支撑证书为完整形式给出了正裕量。包含区间的长度趋于无穷时，能否一直保留 $1/1000$ 这样的固定裕量？答案是否定的，与这四个 CM 因子是否满足 GRH 无关。下面的手工论证（`ARGUED`）说明障碍所在，并给出支撑穷尽论证真正需要的较弱估计。

对支撑长度 $R>0$，定义最佳下裕量

$$
c(R)=\inf_{\substack{f\in C_c^\infty((0,R);\mathbb C)\\\|f\|_2=1}}
       \mathcal W_{\rho,5}(f).
$$

平移不改变完整形式。Gamma 能量非负，且小于 $R$ 的算术位移只有有限个，故 $c(R)\ge a_0-\sum_{r<R}|a_r|> -\infty$，其中 $a_0$ 来自 [Gamma 能量公式](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-cm-short-support)，$a_r$ 来自上文的算术公式。测试类随 $R$ 增大而包含，故 $c(R)$ 单调不增。然而，

$$
\lim_{R\to\infty}c(R)\le0.
$$

极限可以是 $-\infty$。等价地，对每个 $\varepsilon>0$，总有某个有限区间容纳一个复值平滑单位测试，满足 $\mathcal W_{\rho,5}(f)<\varepsilon$。这一断言没有给出有效的区间长度或负测试。

证明时，先假设四个因子的零点全在临界线上。把各因子的重数分别计入局部有限测度

$$
\mu=\frac14\sum_{\lambda\in\mathcal X_5}
       \sum_{1/2+i\gamma\in\mathcal Z_\lambda}
       m_\lambda(1/2+i\gamma)\,\delta_\gamma,
\qquad
\mathcal W_{\rho,5}(f)=\int_{\mathbb R}|\widehat f(t)|^2\,d\mu(t).
$$

零点构成离散集，计入重数后，$|\gamma|\le T$ 的计数为 $O(T\log(2+T))$。选取不属于该集的 $t_0$，以及以 $t_0$ 为中心、不含零点高度的一个小开区间。固定 $h\in C_c^\infty((0,1);\mathbb C)$、$\|h\|_2=1$，令

$$
\begin{aligned}
f_R(u)&=R^{-1/2}h(u/R)e^{-it_0u},\qquad \|f_R\|_2=1,\\
\widehat h(v)&=\int_0^1h(x)e^{ivx}\,dx,\\
\widehat f_R(t)&=\sqrt R\,\widehat h(R(t-t_0)).
\end{aligned}
$$

这些长波包把 Fourier 质量集中到零点高度之间的空隙。分部积分 $N\ge1$ 次没有边界项，给出 $|\widehat h(v)|\le\|h^{(N)}\|_1|v|^{-N}$（$v\ne0$）。空隙排除了下一个积分的奇点，零点计数则控制其尾部：

$$
\begin{aligned}
M_N&=\int_{\mathbb R}|t-t_0|^{-2N}\,d\mu(t)<\infty,\\
0\le c(R)&\le\mathcal W_{\rho,5}(f_R)
 \le\|h^{(N)}\|_1^2 M_N R^{1-2N}\qquad(R\ge1).
\end{aligned}
$$

例如，高度为 $2^j$ 的二进壳层对 $M_N$ 的贡献为 $O(j2^{(1-2N)j})$，对每个 $N\ge1$ 都可求和。因此，在临界线假设下，$c(R)$ 比任意负幂更快趋于零，常数依赖于 $h,t_0,N$ 和零点测度；这里没有声称这些常数的数值。

现在假设某个固定 $\varepsilon>0$ 是所有支撑长度的下界。每个紧支撑平滑测试都能装入某个区间，故完整形式将在整个测试类上非负。对四个整完成函数之积应用经典 Weil 分离判据，就会把它的所有零点放到临界线上；重数相加，不能抵消。刚证得的波包上界随即与固定 $\varepsilon$ 矛盾。这证明了不附加假设的障碍。临界线假设只在反证内部使用，并未由此证明这四个 CM 因子的 GRH。

### 长度为九的显式低能波包 {#sec-ou-appb-cm-low-packet}

上述障碍还能在一个确定长度处直接从算术侧看到：存在 $f\in C_c^\infty((0,9);\mathbb C)$、$\|f\|_2=1$，使

$$
0<\mathcal W_{\rho,5}(f)<\frac{13}{100000}<\frac1{5000}<\frac1{1000},
\qquad c(9)<\frac{13}{100000}.
$$

下面仍属手工推导（`ARGUED`），不假设任何零点定位。它给出一个测试的上界；[长度至 $\log331$ 的证书](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-cm-short-support)则给出整个测试类的下界，两者适用范围不同。

先取平方正弦包络并作复调制，区间外延拓为零：

$$
\begin{aligned}
b(u)&=\sqrt{\frac8{27}}\sin^2\frac{\pi u}{9}\quad(0<u<9),
\qquad g(u)=b(u)e^{-iu/3},\\
k_2(x)&=\frac{(1-x)(2+\cos(2\pi x))}{3}
       +\frac{\sin(2\pi x)}{2\pi}\quad(0\le x\le1),\\
\|g\|_2&=1,\qquad
\operatorname{Re}C_g(v)=k_2(v/9)\cos(v/3)\quad(0\le v\le9),\\
\|g'\|_2^2&=d_0=\frac{4\pi^2}{243}+\frac19.
\end{aligned}
$$

令 $k_2(x)=0$（$x\ge1$）。把两个平方正弦相乘并积分，即得自相关公式。$g\in H_0^1((0,9))$，完整形式按下文的连续性估计延拓到该函数。保留上文定义的全部带符号系数 $a_r$，写成

$$
\begin{aligned}
D(g)&=2\int_0^\infty K(v)(1-\operatorname{Re}C_g(v))\,dv,\\
\mathcal W_{\rho,5}(g)&=a_0+D(g)
 +\sum_{r<9}a_r k_2(r/9)\cos(r/3).
\end{aligned}
$$

这里 $8103<e^9<8104$，故枚举所有 $p^m\le8103$ 即完整覆盖算术和。在每个相关素数处直接数 $q(x)=x^3-x-1$ 的模 $p$ 根，判定 Frobenius 类型，再对每个满足 $p^m\equiv1\pmod5$ 的幂取标准表示的幂迹。共有 $131$ 个非零普通系数及 $135$ 个零迹位移；另有 $25,625$ 处的两个本原修正。$23^4>e^9$，故此次没有活动的惯性不变量项，也不另行扣除它。计算保留全部 $133$ 个非零带符号项。

Gamma 积分可用正项级数包围，无需数值求积。令 $\alpha_j=j+1/2$、$J=512$，则

$$
\begin{aligned}
D_J&=2\sum_{j=0}^{J-1}\left(\frac1{\alpha_j}
 -\int_0^9e^{-\alpha_jv}k_2(v/9)\cos(v/3)\,dv\right),\\
0\le D(g)-D_J&\le
 2d_0\sum_{j\ge J}\alpha_j^{-3}
 \le\frac{d_0}{(J-1/2)^2}<\frac{11}{10^7}.
\end{aligned}
$$

第一行由 $K(v)=\sum_{j\ge0}e^{-\alpha_jv}$ 得到；每项非负，故可用 Tonelli 定理。尾界使用 $1-\operatorname{Re}C_g(v)\le d_0v^2/2$ 及下降函数的积分比较。各有限积分只需频率 $1/3,2\pi/9\pm1/3$ 处的余弦与正弦积分；对 $z=\alpha-i\beta$，它们由

$$
\int_0^9(1-v/9)e^{-zv}\,dv
 =\frac1z-\frac{1-e^{-9z}}{9z^2},\qquad
\int_0^9e^{-zv}\,dv=\frac{1-e^{-9z}}z
$$

的实部、虚部组合给出。[完整有理区间证书与生成程序](https://github.com/the-omega-institute/trureturing-books/issues/3765)使用对数级数、Machin 公式、Taylor 余项及 $64$ 阶调和数的 Euler–Maclaurin 余界包围 $a_0$、有限积分和全部算术项；每次区间运算向外取整。结合上述级数尾界，得到

$$
\frac{86}{100000}<\mathcal W_{\rho,5}(g)<\frac{87}{100000}.
$$

最后显式平滑化。取 $t=10^{-10}$，把 $(b-t)_+$ 与支撑在 $|u|<t/2$、正比于 $\exp[-1/(1-(2u/t)^2)]$ 的非负单位积分核卷积，记为 $w$，令 $f(u)=e^{-iu/3}w(u)/\|w\|_2$。因为 $b$ 的 Lipschitz 常数小于 $1/4$，截断留下的端点距离超过 $4t$，卷积后仍紧支撑于 $(0,9)$。截断的 $L^2$ 误差至多 $3t$；$\|b'\|_2<1/2$，故卷积误差小于 $t/4$。因此 $\|w-b\|_2<4t$，归一化后 $d=\|f-g\|_2<8t$，且 $\|f'\|_2+\|g'\|_2<3$。

对两个单位测试，平移增量的平方差给出 $|\operatorname{Re}(C_f(v)-C_g(v))|\le3|v|d$，直接展开内积又给出 $2d$。两者自相关在 $v\ge9$ 时均为零，且 $K(v)\le1/v$，故 Gamma 能量误差小于 $54d$。由 $|b_\rho|\le2$ 及 $\log p/\sqrt{p^m}\le2/e$，普通系数的绝对值小于 $4$；本原修正的绝对值小于 $1$。故算术误差小于 $2\cdot133\cdot4d=1064d$。于是

$$
|\mathcal W_{\rho,5}(f)-\mathcal W_{\rho,5}(g)|
 <1118d<8944t,
$$

这既说明固定支撑下所用的 $H^1$ 连续性，也给出单个平滑波包的上界 $9/10000$。邻近频率间的带符号交叉项还能把它降到 $13/100000$ 以下；同一个有限调制空间却仍有严格正下界。

**有限调制空间的上下能量界。** 以下仍为手工推导（`ARGUED`）。保持同一个包络 $b$，以区间中点为相位原点，令

$$
\begin{aligned}
\nu_0&=\frac{2\pi}{9},\qquad \omega_j=\frac13+j\nu_0,\qquad
p_j(u)=b(u)e^{-i\omega_j(u-9/2)}\quad(j=-2,-1,0,1,2),\\
\left\|\sum_jx_jp_j\right\|_2^2&=x^{\mathsf T}Bx,\qquad
\mathcal W_{\rho,5}\!\left(\sum_jx_jp_j\right)=x^{\mathsf T}Gx
\quad(x\in\mathbb R^5),\\
B_{ij}&=\begin{cases}1&i=j,\\2/3&|i-j|=1,\\1/6&|i-j|=2,\\0&|i-j|>2.\end{cases}
\end{aligned}
$$

$G$ 是完整形式在这些波包上的实对称 Gram 矩阵。非对角项不能从单个波包的能量读出。为直接计算它们，记 $c_{-1}=c_1=1/4$、$c_0=1/2$，并令 $R_{ij}(v)$ 为交叉自相关的实对称部分。对 $0\le v\le9$，展开两个平方正弦可得

$$
\begin{aligned}
R_{ij}(v)&=\frac8{27}\sum_{\ell,m=-1}^{1}c_\ell c_m
 L_{i+\ell-j-m}(v)
 \cos\!\left(\frac{\omega_{i+\ell}+\omega_{j+m}}2v\right),\\
L_0(v)&=9-v,\qquad
L_k(v)=\frac{2(-1)^{k+1}}{k\nu_0}\sin\frac{k\nu_0v}{2}\quad(k\ne0),\\
G_{ij}&=a_0B_{ij}+2\int_0^\infty K(v)(B_{ij}-R_{ij}(v))\,dv
 +\sum_{r<9}a_rR_{ij}(r).
\end{aligned}
$$

这里 $v\ge9$ 时令 $R_{ij}(v)=0$。特别地 $R_{ij}(0)=B_{ij}$，抵消 Gamma 核在零点的奇性。全部 $133$ 个非零带符号项逐项保留，包括 $25,625$ 处的本原修正。

[五波包的精确有理 Gram 证书与完整生成器](https://github.com/the-omega-institute/trureturing-books/issues/3793)给出下表的严格区间，扩展了[三个波包的证书](https://github.com/the-omega-institute/trureturing-books/issues/3779)。矩阵按 $-2,-1,0,1,2$ 排序，列出的数值均为 $10^6G_{ij}$ 的界。

| $(i,j)$ | 下界 | 上界 |
| --- | ---: | ---: |
| $(-2,-2)$ | $873729$ | $873731$ |
| $(-2,-1)$ | $14181$ | $14184$ |
| $(-2,0)$ | $-2726$ | $-2723$ |
| $(-2,1)$ | $881$ | $885$ |
| $(-2,2)$ | $-3068$ | $-3062$ |
| $(-1,-1)$ | $1343$ | $1344$ |
| $(-1,0)$ | $-599$ | $-597$ |
| $(-1,1)$ | $217$ | $219$ |
| $(-1,2)$ | $5245$ | $5249$ |
| $(0,0)$ | $862$ | $863$ |
| $(0,1)$ | $1450$ | $1452$ |
| $(0,2)$ | $-12612$ | $-12607$ |
| $(1,1)$ | $764679$ | $764682$ |
| $(1,2)$ | $1578343$ | $1578348$ |
| $(2,2)$ | $3760850$ | $3760854$ |

证书把正核级数截到 $J=1024$，其余矩阵记为 $T_J$。令 $d_j=\|p_j'\|_2^2=4\pi^2/243+\omega_j^2$，按上述顺序分别严格小于 $13/10,3/10,3/10,5/4,16/5$，且

$$
T_J\succeq0,\qquad
|(T_J)_{ij}|\le\frac{d_i+d_j}{2(J-1/2)^2}.
$$

第一式来自每个剩余 Gamma 能量的非负性；对角尾项由平移导数界控制，再用半正定矩阵的 Cauchy–Schwarz 不等式得到第二式。因此交叉项的尾部须给双侧界。有限积分由上文的两个 Laplace 积分直接计算：乘积化和后只出现频率 $1/3+n\nu_0$，端点相位均为 $3+2\pi n$。所有算术位移与常数使用向外舍入的有理区间，没有浮点求积。

表格还给出整个实系数子空间的下界。把表中整数端点记为 $\ell_{ij},u_{ij}$，置

$$
\begin{aligned}
M_{ij}&=\frac{\ell_{ij}+u_{ij}}{2\cdot10^6},\qquad
\eta=\max_i\sum_j\frac{u_{ij}-\ell_{ij}}{2\cdot10^6}
 =\frac3{250000},\\
H&=M-\eta I-\frac1{10000}B.
\end{aligned}
$$

对称误差矩阵的算子范数至多为最大绝对行和，故 $G\succeq M-\eta I$。$B$ 的精确有理 LDL 主元依次为 $1,5/9,5/12,7/20,14/45$；$H$ 的主元分别严格大于 $87/100,1/1000,7/20000,3/4,1/25$。两矩阵均正定，因此

$$
\mathcal W_{\rho,5}\!\left(\sum_jx_jp_j\right)
 >\frac1{10000}\left\|\sum_jx_jp_j\right\|_2^2
 \qquad(0\ne x\in\mathbb R^5).
$$

归一化时必须保留 $B$；这里比较的是 $G-\lambda B$，不能用 $G$ 的普通特征值代替。另一方面，取显式组合

$$
\begin{aligned}
h&=\frac{-p_{-2}+103p_{-1}+200p_0-11p_1+5p_2}{200},\\
\|h\|_2^2&=\frac{224903}{120000},\qquad
\frac{124}{10^6}<\frac{\mathcal W_{\rho,5}(h)}{\|h\|_2^2}
 <\frac{128}{10^6}.
\end{aligned}
$$

这些界仅由表格端点的有理运算即可复算。使用上文同一个 $t=10^{-10}$ 的截断和平滑包络 $w$，把 $h$ 中的 $b$ 换成 $w$ 后归一化，得 $f\in C_c^\infty((0,9);\mathbb C)$。由 $\|w-b\|_2<4t$、系数绝对值和 $8/5$ 及 $\|h\|_2>4/3$，有 $\|f-h/\|h\|_2\|_2<10t$。频率绝对值依次不超过 $11/10,2/5,1/3,21/20,7/4$；以系数绝对值加权的 $1/2+|\omega_j|$ 之和小于 $3/2$。结合 $\|b'\|_2,\|w'\|_2<1/2$，两个归一化测试的导数范数和小于 $3$。同一连续性界于是给出误差小于 $11180t$；由于 $128/10^6+11180t<13/100000$，它保持严格正值并给出所述平滑测试的上界。

因此，$1/5000$ 的完整强制性裕量也不能覆盖长度 $9$ 的所有测试；但这个五波包实系数子空间中，每个非零方向仍有 $1/10000$ 的正下界。这个下界依赖于候选空间：加入外侧两个调制后，带符号的交叉项确实能把能量商降到该门槛以下。

### 七波包跨过能量门槛 {#sec-ou-appb-cm-seven-packets}

以下仍为手工推导（`ARGUED`）。把同一包络与中心相位扩展到 $j=-3,\ldots,3$，沿用上述 $B_{ij}$ 公式。共轭反射 $\mathcal J h(u)=\overline{h(9-u)}$ 固定每个 $p_j$。完整二次形式在此共轭线性等距变换下不变，其 Hermitian 极化在这些波包之间因而为实数。于是同一个实对称 $G$ 也控制任意复系数组合：

$$
\left\|\sum_jx_jp_j\right\|_2^2=x^*Bx,\qquad
\mathcal W_{\rho,5}\!\left(\sum_jx_jp_j\right)=x^*Gx
\quad(x\in\mathbb C^7).
$$

下界可以利用 Gamma 尾矩阵的正性，避免把它逐项绝对估价。令 $F_J$ 保留完整常数项、全部 $133$ 个带符号算术项以及 Gamma 级数的前 $J=2048$ 项，则 $G=F_J+T_J$，其中 $T_J\succeq0$。在[七波包有理证书与完整生成器](https://github.com/the-omega-institute/trureturing-books/issues/3809)中，$F_J$ 的逐项有理包围按 $10^{-9}$ 向外取整。记其中点矩阵为 $M_J$，最大绝对行半径为 $\eta_J$，则

$$
\begin{aligned}
\eta_J&=\frac7{2\cdot10^9},\qquad
G\succeq F_J\succeq M_J-\eta_J I,\\
H_J&=M_J-\eta_J I-\frac9{100000}B.
\end{aligned}
$$

按 $-2,-1,0,1,2,-3,3$ 的顺序消元，前五个精确有理 LDL 主元分别大于 $87/100,1/1000,39/100000,3/4,7/100$。剩余的二阶舒尔补记为 $S$；下表给出 $10^6S_{ab}$ 的严格界。

| 条目 | 下界 | 上界 |
| --- | ---: | ---: |
| $S_{11}$ | $12023$ | $12024$ |
| $S_{12}$ | $29326$ | $29327$ |
| $S_{22}$ | $871993$ | $871994$ |

因为 $12023\cdot871993>29327^2$，$S$ 正定，故 $H_J$ 正定。这证明整个七波包复系数空间的能量商严格大于 $9/100000$。所有本原修正仍保留在 $25,625$ 处；三角函数先按整周期缩减，再用有理 Taylor 余界包围，没有浮点验收。

另一方面，取以下固定有理组合；对完整 $G$ 使用双侧尾界，证书给出

$$
\begin{aligned}
h&=\frac{21p_{-3}-52p_{-2}+895p_{-1}+1000p_0-48p_1+23p_2-p_3}{1000},\\
\|h\|_2^2&=\frac{8560859}{3000000},\qquad
\frac{90}{10^6}<\frac{\mathcal W_{\rho,5}(h)}{\|h\|_2^2}<\frac{94}{10^6}.
\end{aligned}
$$

同一个平滑包络还能统一控制所有复系数。对 $B-I/100$ 的精确有理 LDL 分解给出 $B>I/100$，故系数绝对值和小于 $27\|h\|_2$。取上述截断与卷积方法的 $t=10^{-12}$，把每个波包中的 $b$ 换为共同的 $w$。对任意归一化的原组合，再次归一化前的误差小于 $108t$，再次归一化后的距离 $d<216t$。由 $|\omega_j|<5/2$，两个单位测试的导数范数和小于 $81+81/(1-108t)<163$，于是完整能量误差满足

$$
|\Delta\mathcal W_{\rho,5}|<(18\cdot163+1064)d
 =3998d<3998\cdot216t<\frac1{10^6}.
$$

因此每个非零平滑七波包组合归一化后都具有大于 $89/10^6$ 的正能量，而上述有理组合给出 $f\in C_c^\infty((0,9);\mathbb C)$，满足 $\|f\|_2=1$ 及 $0<\mathcal W_{\rho,5}(f)<95/10^6<1/10000$。这排除了整个长度九测试类上的 $1/10000$ 强制性裕量，同时保留该七维候选族的严格正性。有限子空间上的下界仍不控制其外的方向，也未证明整个长度九测试类非负。

### Gamma 截断与尚缺的正交补估计 {#sec-ou-appb-cm-complement}

七波包证书给出的正下界只覆盖有限子空间。怎样在不丢失算术符号的前提下，把余下的方向写成一个明确的算子问题？以下手工推导（`ARGUED`）先说明一个障碍：固定阶数的 Gamma 尾在七包正交补的单位球上无界。长度九的截断分块方法先在整个二次型上舍去正尾，再对同一个截断算子做消元；保留尾项则给出另一种完整型的格补空间下界。

取 $\mathcal H=L^2((0,9);\mathbb C)$，内积对第一变量共轭线性，函数在区间外延零。令 $T_rf(u)=f(u+r)$，并保留上文所有 $133$ 个非零有符号系数，定义

$$
\begin{aligned}
V&=\frac12\sum_{r<9}a_r(T_r+T_r^*),\qquad
\alpha_j=j+\frac12,\\
(K_\alpha f)(u)&=\int_0^9e^{-\alpha|u-v|}f(v)\,dv,\\
s_J&=a_0+2\sum_{j=0}^{J-1}\alpha_j^{-1},\qquad
L_J=s_JI-\sum_{j=0}^{J-1}K_{\alpha_j}+V.
\end{aligned}
$$

每个 $K_\alpha$ 都是有界自伴积分算子。对 $f\in H_0^1((0,9);\mathbb C)$，把正 Gamma 核级数的前 $J$ 项积分，得到

$$
\begin{aligned}
\mathcal W_{\rho,5}(f)&=\langle f,L_Jf\rangle+\mathcal T_J(f),\\
\mathcal T_J(f)&=\frac1{2\pi}\int_{\mathbb R}
 |\widehat f(t)|^2\tau_J(t)\,dt\ge0,\\
\tau_J(t)&=2\sum_{j=J}^{\infty}
 \frac{t^2}{\alpha_j(\alpha_j^2+t^2)}.
\end{aligned}
$$

这里使用 $e^{-\alpha|u|}$ 的 Fourier 变换 $2\alpha/(\alpha^2+t^2)$；每项的乘子非负，故可用 Tonelli 定理。$H^1$ 导数界保证尾积分有限。$V$ 仍包含 $25,625$ 处的本原修正，没有对移位系数取绝对值，也没有重复加入 $23$ 处的惯性项。

**没有全正交补上的统一小尾界。** 将上述 $p_j$ 的定义延伸到所有整数下标，令 $\mathcal S=\operatorname{span}\{p_{-3},\ldots,p_3\}$。由 $b^2$ 的九周期 Fourier 系数只含下标 $0,\pm1,\pm2$，每个 $N\ge6$ 都满足 $p_N\perp\mathcal S$ 且 $\|p_N\|_2=1$。对任意整数 $J,k\ge1$，取

$$
N=3\cdot2^kJ,\qquad
\mathcal T_J(p_N)>\frac{23k}{48}.
$$

证明保留了 Fourier 归一化：$\|b'\|_2^2=4\pi^2/243<1/6$，$\omega_N=1/3+2\pi N/9>2N/3$。Plancherel 定理与二阶矩界说明，$p_N$ 的 Fourier 质量在 $|t-\omega_N|<\omega_N/2$ 内严格大于 $1-3/(2N^2)\ge23/24$。在此频带，若 $J\le j<2^kJ$，则 $\alpha_j<N/3<|t|$，故该项对 $\tau_J(t)$ 的贡献大于 $1/\alpha_j$。将这些下标分成 $k$ 个二倍区块，每块的倒数和都大于 $1/2$，即得所述下界。特别地，$J=2048,N=49152$ 时尾能量大于 $23/16$。因而固定七包的导数尾界不能统一用于其整个单位正交补；这个障碍没有给出完整 Weil 型的负方向。

**保留 Gamma 尾的对数能量。** 尾项的增长可以定量保留。对任意整数 $J\ge0$，记 $a=J+1/2$；对每个实数 $t$，有

$$
\log\left(1+\frac{t^2}{a^2}\right)
\le\tau_J(t)\le
\log\left(1+\frac{t^2}{a^2}\right)
 +\frac{2t^2}{a(a^2+t^2)}.
$$

事实上 $q_t(x)=2t^2/[x(x^2+t^2)]$ 在 $x>0$ 上非负、递减，且从 $a$ 到无穷的积分等于上式的对数。因此积分夹在 $\sum_{n\ge0}q_t(a+n)$ 与该和减去首项之间。这个双边界既保留了固定 $J$ 时随 $|t|$ 无界的增长，也控制了固定频率下增大 $J$ 的误差。

**完整型在格均值正交补上的下界。** 现在把支撑区间写成 $(0,R)$，相应地把 $K_\alpha$ 的积分区间改为 $(0,R)$，并在 $V$ 中保留所有 $r<R$ 的有符号算术项。令 $P_N$ 为 $N$ 个等长格上的均值投影，$Q_N=I-P_N$，$c=\pi N/R$。对逐格积分为零的 $h\in H_0^1((0,R);\mathbb C)$，Robin Green 算子的变分公式给出

$$
\begin{aligned}
\mathfrak a_\alpha(g)&=\|g'\|_2^2+\alpha^2\|g\|_2^2
 +\alpha\bigl(|g(0)|^2+|g(R)|^2\bigr),\\
\langle h,K_\alpha h\rangle
 &=\sup_{g\in H^1((0,R);\mathbb C)}
 \left(2\operatorname{Re}\langle h,g\rangle
       -\frac{\mathfrak a_\alpha(g)}{2\alpha}\right)\\
 &\le\frac{2\alpha}{\alpha^2+c^2}\|h\|_2^2.
\end{aligned}
$$

最后一步用 $\langle h,g\rangle=\langle h,Q_Ng\rangle$、逐格 Poincaré 不等式与非负 Robin 边界项，得到 $\mathfrak a_\alpha(g)\ge(\alpha^2+c^2)\|Q_Ng\|_2^2$，再完成平方。这里没有把零格均值当成 Fourier 频率截断。从 $2\|h\|_2^2/\alpha$ 中减去此界，先对有限个 $j$ 求和，再用 Gamma 能量的单调收敛，可得

$$
\begin{aligned}
\mathcal A(h)&\ge\bigl(a_0+\tau_0(c)\bigr)\|h\|_2^2,\\
\mathcal W_{\rho,5}(h)&\ge
 \bigl(a_0+\tau_0(c)-\nu\bigr)\|h\|_2^2
 \qquad(\|V\|\le\nu).
\end{aligned}
$$

这一完整型估计在长度十给出严格正补空间。取 $R=10$、$N=524288$。[独立可复算的整数输入、完整生成器与有理界](https://github.com/the-omega-institute/trureturing-books/issues/4024#issuecomment-7262960045) 重新枚举 $p^m<e^{10}$：共有 $319$ 个普通非零项，另有 $25,625,15625$ 处的三个本原修正；$316$ 个筛后候选迹为零，$23^4>e^{10}$。完整型保留全部 $322$ 项的原符号。

仅为估计 $\|V\|$，把系数换成绝对值得到 $V_{\rm abs}$。一个正的 $256$ 格有理权 $w$ 满足 $V_{\rm abs}w\le\nu w$；生成器逐项包围两个平移方向在每个源格可能落入的目标格，并核对权重比。加权不等式 $2|h(u)h(v)|\le|h(u)|^2w(v)/w(u)+|h(v)|^2w(u)/w(v)$ 积分后给出所需算子范数界。精确有理运算同时核对

$$
\begin{aligned}
\|V\|&\le\frac{79257487}{3125000}<\frac{1269}{50},
 &a_0&>-\frac{103}{50},\\
\tau_0(\pi N/10)&>\frac{559}{20},
 &-\frac{103}{50}+\frac{559}{20}-\frac{1269}{50}
 &=\frac{51}{100}>\frac12.
\end{aligned}
$$

Gamma 下界取 $c$ 的严格有理下端点 $c_-$，逐项保留前 $2048$ 项，并对整个余尾使用刚证明的对数下界：

$$
\tau_0(c)\ge
2\sum_{j=0}^{2047}\frac{c_-^2}{\alpha_j(\alpha_j^2+c_-^2)}
 +\log\left(1+\frac{c_-^2}{(2048+1/2)^2}\right)
 >\frac{559}{20}.
$$

因此每个非零 $h\in C_c^\infty((0,10);\mathbb C)$，只要在这 $524288$ 个格上的积分均为零，就满足 $\mathcal W_{\rho,5}(h)>\|h\|_2^2/2$。这是完整型的补空间下界，连续论证仍属手工推导（`ARGUED`）；有理核算没有组装或认证巨大的有限矩阵。有限块及其与补空间的全部耦合尚待控制，整个长度十测试类和任意支撑的正性仍未由此得到。[格 Schur 比较](appendix-b-cm-schur-inverses.md) 所用固定截断算子的正性必须单独检验。

**载波间算术耦合的界不随载波数增长。** 逐块取绝对值再相加会带来调和级数损失；保留端点相位则给出统一界。以下是手工推导（`ARGUED`），只控制不同载波之间的算术块。在 $\mathcal H_{10}=L^2((0,10);\mathbb C)$ 中，继续用 $Q_m$ 表示上述细格均值补空间投影。令 $N=256$、$m=524288$、$\Delta=10/N$、$t_1=m\pi/5$，任取有限集合 $\mathcal P\subset\mathbb Z_{>0}$，并定义

$$
\psi_{p,j}(x)=\Delta^{-1/2}\mathbf1_{(j\Delta,(j+1)\Delta)}(x)e^{ipt_1x},
\qquad p\in\mathcal P,\quad0\le j<N.
$$

每个细格恰含 $p$ 个周期，每个包络格恰含 $2048p$ 个周期。因此这些函数正交归一，其合成映射 $U$ 是到 $Q_m\mathcal H_{10}$ 的等距嵌入；每个载波的 $N$ 个复系数可独立选择。对 $0<r<10$，取原区间内的有向平移 $T_rf(x)=f(x+r)$，区间外延零。写 $r=(d+\theta)\Delta$，其中 $0\le d<N$、$0\le\theta<1$，并令 $(\mathsf S_dx)_j=x_{j+d}$，越界分量为零，$\mathsf S_N=0$。定义

$$
\begin{aligned}
\mathsf H_{pq}&=\begin{cases}(p-q)^{-1},&p\ne q,\\0,&p=q,\end{cases}&
\mathsf Z_r&=\operatorname{diag}_{p\in\mathcal P}(e^{ipt_1r}),\\
\mathsf D_r&=\mathsf S_d-\mathsf S_{d+1},&
\|\mathsf D_r\|&\le2.
\end{aligned}
$$

对 $p\ne q$，直接积分两个格的交集，利用所有格端点的载波相位均为 $1$，得到

$$
\langle\psi_{p,i},T_r\psi_{q,j}\rangle
 =\frac{e^{ipt_1r}-e^{iqt_1r}}{i(q-p)\Delta t_1}
   \bigl(\mathbf1_{j=i+d}-\mathbf1_{j=i+d+1}\bigr).
$$

两种交集分别为 $\theta$ 错开的两个部分，其积分端点相位之差符号相反。越过区间右端的格仍取零，没有周期回绕。故从 $U^*T_rU$ 去掉同载波块后，所得算子恰为

$$
\mathsf C_r=\frac{i}{\Delta t_1}
  (\mathsf Z_r\mathsf H-\mathsf H\mathsf Z_r)\otimes\mathsf D_r.
$$

离散 Hilbert 矩阵满足 $\|\mathsf H\|\le\pi$，与 $\mathcal P$ 的大小及其间隙无关：在圆周 Fourier 表示中，乘子 $i(\pi-u)$（$0<u<2\pi$）的第 $k\ne0$ 个 Fourier 系数为 $1/k$，常数项为零。把有限系数序列在整数轴上补零，再用 Parseval 恒等式和 $|i(\pi-u)|\le\pi$，即得这个压缩矩阵的范数界。$\mathsf Z_r$ 是酉矩阵，故交换子的范数至多为 $2\pi$，从而 $\|\mathsf C_r\|\le4\pi/(\Delta t_1)$。

现在对 $V_{10}=\frac12\sum_n a_n(T_{r_n}+T_{r_n}^*)$ 求和，其中 $r_n=\log n$，保留全部 $322$ 个带符号项及 $25,625,15625$ 处的本原修正。记 $V_{\rm cross}$ 为 $U^*V_{10}U$ 的异载波部分。[完整有理系数枚举](https://gist.github.com/AlyciaBHZ/128e57101be7943fa13a4d341780ece6/5051fd231da40e25f0b2450f50f87ebb727f338d)给出 $A=\sum_n|a_n|<97$，因此

$$
\|V_{\rm cross}\|\le\frac{4\pi A}{\Delta t_1}
 =\frac A{1024}<\frac{97}{1024}<\frac1{10}.
$$

此界适用于任意有限正整数载波集合，并由连续延拓适用于全部正整数载波的闭线性包；绝对值只用于这项误差估计。它没有控制同载波算术块或完整 Gamma 耦合，也没有穷尽 $Q_m$。连续混合尾下界、完整残差 Gram 验收及含有限秩 Schur 修正的 [$17/2$ 谱隙](appendix-b-cm-multilevel-schur.md#sec-ou-appb-cm-signed-residual-certificate)仍须各自证明。

回到长度九，下面对同一个有界截断算子完成精确分块；上述完整尾项估计不自动成为该截断算子的补空间界。

**同一截断算子的精确舒尔余项。** 令 $Ux=\sum_{j=-3}^3x_jp_j$，则 $U^*U=B$，正交投影为 $P=UB^{-1}U^*$。对 $0\le\lambda\le9/100000$，取 $J=2048$ 并定义

$$
A_{J,\lambda}=U^*L_JU-\lambda B=F_J-\lambda B.
$$

上文对有限部分 $F_J$ 的有理下证书已证明 $A_{J,\lambda}>0$；不需要把完整 $G$ 代入。每个 $f\in H_0^1$ 唯一分解为 $f=Ux+h$，其中 $h\perp\mathcal S$。记 $r_J(h)=U^*L_Jh$。因为 $U^*h=0$，完成平方得到

$$
\begin{aligned}
\langle f,(L_J-\lambda I)f\rangle
&=(x+A_{J,\lambda}^{-1}r_J(h))^*
 A_{J,\lambda}(x+A_{J,\lambda}^{-1}r_J(h))\\
&\quad+\langle h,(L_J-\lambda I)h\rangle
 -r_J(h)^*A_{J,\lambda}^{-1}r_J(h).
\end{aligned}
$$

因此 $L_J\ge\lambda I$ 等价于对所有 $h\in\mathcal S^\perp\cap H_0^1$ 证明

$$
\langle h,(L_J-\lambda I)h\rangle
 \ge r_J(h)^*A_{J,\lambda}^{-1}r_J(h).
$$

这是完整型下界 $\mathcal W_{\rho,5}(f)\ge\lambda\|f\|_2^2$ 的充分条件，保留了有符号移位和跨块读数。条件的必要性由取 $x=-A_{J,\lambda}^{-1}r_J(h)$ 得到；有界性与稠密性将截断算子的结论延伸至 $\mathcal H$。

**七个残差的显式表达。** 跨块读数不需要引入未知函数。令 $\phi_\beta(u)=e^{-i\beta(u-9/2)}$，则直接分别积分 $v<u$ 与 $v>u$ 两段得到

$$
\begin{aligned}
\Psi_{\alpha,\beta}(u)&=(K_\alpha\phi_\beta)(u)\\
&=\frac{2\alpha}{\alpha^2+\beta^2}\phi_\beta(u)
 -\frac{e^{-\alpha u}e^{9i\beta/2}}{\alpha-i\beta}
 -\frac{e^{-\alpha(9-u)}e^{-9i\beta/2}}{\alpha+i\beta},\\
q_j&=(I-P)\left[
 -\sqrt{\frac8{27}}\sum_{n=0}^{J-1}\sum_{\ell=-1}^1
 c_\ell\Psi_{\alpha_n,\omega_{j+\ell}}+Vp_j\right],\\
r_J(h)_j&=\langle q_j,h\rangle\qquad(h\perp\mathcal S).
\end{aligned}
$$

这里仍取 $c_0=1/2,c_{\pm1}=1/4$，且 $-3\le j\le3$。因为 $p_j=\sqrt{8/27}\sum_\ell c_\ell\phi_{\omega_{j+\ell}}$ 且 $(I-P)p_j=0$，标量项 $s_Jp_j$ 完全消失。剩下的投影由已知有理矩阵 $B^{-1}$ 给出；$V$ 中每个移位及其符号全部保留。

**统一标量界不能闭合舒尔条件。** 即使只取 $\lambda=0$，也不能把补空间能量和残差耦合各压成一个常数来完成比较。以下仍是手工推导（ARGUED）。固定 $J=2048$，记 $L=L_J,A=F_J,r=r_J$，并在 $\mathcal S^\perp\cap H_0^1$ 上定义

$$
\mathcal C(h)=\langle h,Lh\rangle,\qquad
\mathcal Q(h)=r(h)^*A^{-1}r(h).
$$

精确目标是同一方向上的 $\mathcal C(h)\ge\mathcal Q(h)$。若改用对每个 $h$ 都成立的标量界

$$
\mathcal C(h)\ge\delta\|h\|_2^2,\qquad
\mathcal Q(h)\le\beta\|h\|_2^2,
$$

则闭合它们需要 $\delta\ge\beta$。两个固定有理方向排除了这个可能。按 $(-6,-5,-4,4,5,6)$ 排列外侧包，令

$$
\begin{aligned}
t_C&=(-1/4,\,3/5,\,-1,\,-2/5,\,1/5,\,-1/20),\\
t_Q&=(1/20,\,-1/8,\,1/5,\,-1,\,11/20,\,-1/5),\\
h_C&=(I-P)\sum_n(t_C)_np_n,\qquad
h_Q=(I-P)\sum_n(t_Q)_np_n,\\
\|h_C\|_2^2&=\frac{61}{2250},\qquad
\|h_Q\|_2^2=\frac{1091}{24000}.
\end{aligned}
$$

这些测试属于 $H_0^1((0,9);\mathbb C)$，投影后严格正交于七包。再按 $(-3,\ldots,3)$ 的顺序取

$$
y=\frac1{100}(13,-39,338,752,-144,78,-29).
$$

[有理区间证书与完整生成器](https://github.com/the-omega-institute/trureturing-books/issues/3844)保留全部 $133$ 个有符号算术项和 $25,625$ 处的本原修正，给出

$$
\begin{aligned}
\frac{\mathcal C(h_C)}{\|h_C\|_2^2}&<\frac94,\\
\frac{2\operatorname{Re}(y^*r(h_Q))-y^*Ay}{\|h_Q\|_2^2}
 &>\frac{27}{10}.
\end{aligned}
$$

两个范数由 $B$ 精确计算；能量与跨项仍用前述有限 Laplace 积分及向外舍入的有理区间计算，不使用数值积分或浮点验收。证书对七维有限块的有理下矩阵重新核对正 LDL 主元，保证 $A>0$。因此

$$
\begin{aligned}
\mathcal Q(h_Q)&-\bigl(2\operatorname{Re}(y^*r(h_Q))-y^*Ay\bigr)\\
&=(y-A^{-1}r(h_Q))^*A(y-A^{-1}r(h_Q))\ge0.
\end{aligned}
$$

任何上述统一标量界都必须满足 $\delta<9/4<27/10<\beta$，无法闭合。两个见证使用不同方向，分开取最坏常数会丢失能量与耦合的关联；它没有否定逐方向的有符号舒尔不等式，没有给出完整 Weil 型的负测试，也没有证明整个长度九测试类的正性。后续估计必须保留 $\mathcal C$ 与七个残差读数之间的方向关系。

### 仿射逆界与未解析残差 {#sec-ou-appb-cm-affine-inverse}

七维投影上的统一标量界失败后，可以改用 $4096$ 格均值空间分离整个无限维正交补。[格 Schur 证书与逆界](appendix-b-cm-schur-inverses.md)给出完整归约：在 $\operatorname{ran}Q_N$ 上有 $I/2\preceq Q_NLQ_N\preceq33I$，但标量与仿射逆界对应的充分条件仍被严格排除。二阶逆界与误差 Gram 比较则保留真实二阶矩和连续残差；有限维证书的范围必须逐一说明。该页承接全部算术符号、本原修正和细格误差推导。下面先在更丰富的载波空间上检验缺失的混合下界，再回到任意支撑所需的全局目标。

### 加密包络后仍为正的载波空间 {#sec-ou-appb-cm-512-carriers}

连续补空间的下界必须覆盖任意格内变化。先把每个载波的独立包络加密到 $512$ 格，可以排除一类比 $256$ 格包络更大的负方向候选，同时完整保留跨载波耦合。以下为手工推导（`ARGUED`），有限部分使用[精确整数程序与验收回执](https://gist.github.com/AlyciaBHZ/e0f05523842220e3f37ff61b1115532e/8e5a7f2a88bf428c9e65cb4d8f881f8ef4213711)，不新增 Lean 验证结论。

在 $\mathcal H_{10}=L^2((0,10);\mathbb C)$ 中，置 $N=512$、$m=524288$、$\Delta=10/N$、$T=m\pi/5$、$K=4096$，取

$$
\psi_{p,j}(x)=\Delta^{-1/2}\mathbf1_{(j\Delta,(j+1)\Delta)}(x)e^{ipTx},
\qquad 1\le p\le K,\quad0\le j<N.
$$

每个细格恰有 $p$ 个周期，每个包络格恰有 $1024p$ 个周期。因此这 $NK=2097152$ 个函数正交归一，其张成空间 $\mathcal S$ 包含于 $Q_m\mathcal H_{10}$。每个载波可独立选择任意复数包络。有限个端点跳跃使平方平移差在零附近为 $O(v)$，乘以 $1/(2\sinh(v/2))$ 仍可积，故 $\mathcal S$ 包含于完整 Gamma 形式域。

**带符号算术块的统一验收。** 写 $V_{10}=\frac12\sum_n a_n(T_{r_n}+T_{r_n}^*)$，其中 $r_n=\log n$，平移使用原区间外的零延拓。保留全部 $322$ 个带符号项和 $25,625,15625$ 处的本原修正。令 $s_n=\lfloor r_n/\Delta\rfloor$、$\theta_n=r_n/\Delta-s_n$；同载波压缩 $V^{pp}$ 的正距离 Toeplitz 系数为

$$
b_{p,d}=\frac12\sum_n a_ne^{ipTr_n}
 \bigl((1-\theta_n)\mathbf1_{d=s_n}+\theta_n\mathbf1_{d=s_n+1}\bigr).
$$

负距离取共轭；因 $r_n>\Delta$，对角元为零。对每项的实部、虚部作有理区间包围，再以分母 $D=2^{18}$ 舍入，每项误差至多 $2/D$。每项只占两条正距离对角线；连同共轭反射，所得厄米整数矩阵 $Q_p$ 满足 $\|V^{pp}-Q_p/D\|\le5152/D=161/8192$。相位幂每 $32$ 步直接重算，逐项核对误差，不把长区间递推的宽度当成精度保证。

置 $q_d=(Q_p)_{0d}$、$q_{-d}=\overline{q_d}$、$B_p=Q_p^2$。整数卷积给出第一行，其余行由有限区间恒等式恢复：

$$
(B_p)_{i+1,j+1}-(B_p)_{ij}
 =\overline{q_{i+1}}q_{j+1}-q_{N-1-i}\overline{q_{N-1-j}},
\qquad0\le i,j<N-1.
$$

不能用无限 Toeplitz 符号省去右端的端点修正。用 $|u+iv|\le\max(|u|,|v|)+\min(|u|,|v|)/2$ 向上包围模，所有 $4096$ 块的最大绝对行和不超过 $22576849728803/2$，最大界出现在 $p=3890$。由 $\|Q_p\|^2=\|B_p\|$，向上舍入平方根并加回系数误差，得到

$$
\|V^{pp}\|\le\frac{1682489}{131072}<\frac{257}{20}<13<14
\qquad(1\le p\le4096).
$$

计算前先核对所有整数中间值的界，包括 $8N(50D)^2=703687441776640000<2^{63}$。程序还以任意精度整数直接矩阵乘法独立核对 $p=1,3890$ 两块；数值特征值和数值积分不参与验收。

**完整交叉能量不随载波数累积。** 以 $\mathfrak g$ 表示完整 Gamma 能量，$G_{\mathcal S}$ 表示它在上述正交基中的矩阵，写 $G_{\mathcal S}=\operatorname{diag}_p(\tau_0(pT)I_N)+E$。置 $\alpha_\ell=\ell+1/2$、$u_\alpha=1-e^{-\alpha\Delta}$、$z_{pq}(\alpha)=((\alpha-ipT)(\alpha-iqT))^{-1}$。端点相位均为一，同格三角形和异格矩形上的精确积分给出

$$
E_0^{pq}=\frac2\Delta\operatorname{Re}\sum_{\ell\ge0}u_\alpha z_{pq}(\alpha),\qquad
E_d^{pq}=-\frac1\Delta\sum_{\ell\ge0}e^{-\alpha(d-1)\Delta}u_\alpha^2z_{pq}(\alpha),\qquad
E_{-d}^{pq}=\overline{E_d^{qp}}.
$$

这里 $1\le d<N$，不截断 Gamma 和。对两个格距离方向求几何级数，再把关于 $\alpha$ 的积分分在 $T\min(p,q)$ 和 $T\max(p,q)$，得到

$$
\|E^{pq}\|\le\frac4\Delta\left(
 \frac1{T^2pq}+\frac{2+|\log(p/q)|}{T\max(p,q)}\right).
$$

取 Schur 权 $p^{-1/2}$。对数项在 $q\le p$ 与 $q>p$ 的加权行和分别由递减函数积分控制为 $8/T$；余项由 $\sum_{q\ge1}q^{-3/2}<3$ 控制。因此，对任意有限正整数载波集均有

$$
\|E\|\le\frac{64}{\Delta T}+\frac{12}{\Delta T^2}
 <\frac1{100}+\frac3{524288000}<\frac1{64}.
$$

这里只用 $\pi>25/8$，从而 $\Delta T=2048\pi>6400$、$T>327680$。算术跨载波项也要保留。令 $\mathsf H_{pq}=1/(p-q)$（$p\ne q$，对角为零），$\mathsf Z_r=\operatorname{diag}_p(e^{ipTr})$。若 $r=(d+\theta)\Delta$，以 $(\mathsf S_dx)_j=x_{j+d}$ 表示不回绕的格移位，越界分量取零，则定向平移的异载波部分精确为

$$
\mathsf C_r=\frac{i}{\Delta T}
 (\mathsf Z_r\mathsf H-\mathsf H\mathsf Z_r)
 \otimes(\mathsf S_d-\mathsf S_{d+1}).
$$

两个相交子格的端点相位差符号相反，直接积分即得此式。离散 Hilbert 矩阵在圆周 Fourier 表示中的乘子为 $i(\pi-u)$，故 $\|\mathsf H\|\le\pi$；酉对角矩阵的交换子范数至多 $2\pi$，格移位差范数至多二。完整系数枚举给出 $A=\sum_n|a_n|<97$，于是整个算术异载波算子满足

$$
\|V_{\rm cross}\|\le\frac{4\pi A}{\Delta T}
 =\frac A{512}<\frac{97}{512}<\frac15.
$$

绝对值只用于误差界，同载波块仍保留原符号。完整 Gamma 标量满足 $\tau_0(pT)\ge\tau_0(T)>2933/100$；有限验算逐项保留前 $2048$ 项，并以 $\log(1+T^2/(2048+1/2)^2)$ 支付其余无限尾的下界。因此每个非零 $h\in\mathcal S$ 满足

$$
\frac{\mathfrak g(h)/2+\langle h,V_{10}h\rangle}{\|h\|^2}
 >\frac{2933}{200}-\frac{257}{20}-\frac1{128}-\frac15
 =\frac{5143}{3200}>\frac85.
$$

较粗的 $256$ 格包络空间还保留更强的下界。[完整整数证书](https://gist.github.com/AlyciaBHZ/128e57101be7943fa13a4d341780ece6/5051fd231da40e25f0b2450f50f87ebb727f338d) 对同样的 $1\le p\le4096$ 给出 $\|V^{pp}\|\le98823/8192<121/10$。将格宽加倍，前述完整 Gamma 误差与算术交叉界分别降至 $1/128$ 与 $1/10$ 以下。因此该 $1048576$ 维空间上每个非零 $h$ 满足

$$
\frac{\mathfrak g(h)/2+\langle h,V_{10}h\rangle}{\|h\|^2}
 >\frac{2933}{200}-\frac{121}{10}-\frac1{256}-\frac1{10}
 =\frac{15751}{6400}>2.
$$

这些都是指定载波空间上所有复线性组合的下界，包含全部交叉项。它们仍未穷尽 $Q_m$：包络仅在有限个粗格上变化，载波也只取上述正整数。全连续混合尾下界、实际完整残差 Gram 的验收及保留有限秩 Schur 修正的 $17/2$ 谱隙仍未解决。这条独立 CM 正性路线没有扩展[紧凑 Dirichlet GRH 证明及 Brox、Rubinstein 简化的覆盖范围](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge)，也没有证明一般 Hecke、Dedekind 或 Artin GRH，或零点单重性。

### 正负整数载波的闭包与仍缺失的方向 {#sec-ou-appb-cm-positive-carrier-closure}

加入负载波后，不能只把正载波结论复共轭：两个符号之间仍有完整 Gamma 耦合。以下手工推导（`ARGUED`）直接控制该耦合，再让载波数趋于无穷。沿用上节的 $N=512$、$m=524288$、$\Delta=10/N$、$T=m\pi/5$ 与 $\psi_{p,j}$，但令 $p\in\mathbb Z\setminus\{0\}$。这些函数仍正交归一，且每个细格的均值为零。记其等距合成算子为 $U$，闭张成空间为 $\mathcal S_{\pm}\subset Q_m\mathcal H_{10}$；每个载波独立携带任意 $512$ 格复包络。

**异号 Gamma 块。** 上节的完整三角形与矩形积分公式对所有非零有号 $p,q$ 仍成立。特别地，$p\ne q$ 时，同格两三角形给 $K_\alpha$ 的贡献为 $-2\operatorname{Re}(u_\alpha z_{pq}(\alpha))/\Delta$；$q=-p$ 不例外。其绝对值估计只用

$$
|z_{pq}(\alpha)|=
 \frac1{\sqrt{(\alpha^2+p^2T^2)(\alpha^2+q^2T^2)}}.
$$

因此前述块界以 $|p|,|q|$ 代替 $p,q$ 即可。采用 Schur 权 $|p|^{-1/2}$ 时，每个绝对频率恰出现两次，行预算加倍。对任意有限有号载波集及每个 Gamma 部分和，都有

$$
\|E\|\le\varepsilon_{\pm}
 :=\frac{128}{\Delta T}+\frac{24}{\Delta T^2}
 <\frac1{50}+\frac3{262144000}<\frac1{32},
\qquad
G=\operatorname{diag}_{p\ne0}(\tau_0(|p|T)I_N)+E.
$$

最后的数值比较只用 $\pi>25/8$。对部分和，右侧对角元也取对应部分和，而误差常数不变。

**算术预算不加倍。** 将前述 $\mathsf H$ 视为全整数离散 Hilbert 变换在 $\mathbb Z\setminus\{0\}$ 上的压缩，仍有 $\|\mathsf H\|\le\pi$。相同的端点相位交换子公式给出 $\|V_{\rm cross}\|<97/512<1/5$，包括异号交叉项。因为 $V_{10}$ 是实算子，$V^{-p,-p}=\overline{V^{pp}}$，所以 $1\le|p|\le4096$ 时仍有 $\|V^{pp}\|<257/20$；较高载波则用完整算子界 $\|V_{10}\|<1269/50$。全部 $322$ 个有号项与 $25,625,15625$ 处的本原修正均保留。

**高载波的完整 Gamma 增长。** 当 $|p|\ge4097$ 时，$|p|T>s_0=4097\cdot327680=1342504960$。保留前 $64$ 项，并对完整余尾作积分下界，得到

$$
\tau_0(|p|T)>
 \sum_{\ell=0}^{63}\frac{2s_0^2}{\alpha_\ell(\alpha_\ell^2+s_0^2)}
 +\log\left(1+\frac{4s_0^2}{129^2}\right)
 >\frac{3061}{250}+\frac{16851}{500}
 =\frac{22973}{500}>\frac{4593}{100}.
$$

这两个有理下界可直接复算：置 $x=1+4s_0^2/129^2$、$y=x/2^{48}\in(1,2)$ 及 $\ell_{12}(w)=2\sum_{k=0}^{11}w^{2k+1}/(2k+1)$。前面的有限有理和大于 $3061/250$，而正项对数级数给出 $\log x>48\ell_{12}(1/3)+\ell_{12}((y-1)/(y+1))>16851/500$。

**闭包中的准确形式域。** 令 $\mathfrak g_J$ 保留前 $J$ 个非负 Gamma 项，置

$$
d_J(p)=2\sum_{\ell<J}
 \frac{(pT)^2}{\alpha_\ell(\alpha_\ell^2+(pT)^2)}.
$$

固定 $J$ 时，形式与对角算子均有界，故有限序列的稠密性把同一误差界推广至每个 $c\in\ell^2(\mathbb Z\setminus\{0\};\mathbb C^N)$：

$$
\left|\mathfrak g_J(Uc)-\sum_{p\ne0}d_J(p)\|c_p\|^2\right|
 \le\varepsilon_{\pm}\|c\|^2,
\qquad
Uc\in\operatorname{Dom}\mathfrak g
 \iff\sum_{p\ne0}\tau_0(|p|T)\|c_p\|^2<\infty.
$$

后一个等价关系由两侧非负能量的单调收敛得到。载波截断余项的 Gamma 能量至多为相应加权尾和加上 $\varepsilon_{\pm}$ 倍的平方范数，二者都趋于零。因此有限载波组合在此限制形式的形式范数下稠密，而不是仅凭 $L^2$ 收敛延拓无界能量。

低载波沿用 $\tau_0(T)>2933/100$；高载波用刚证明的增长界。减去完整 Gamma 与算术交叉预算后，对每个非零 $h\in\mathcal S_{\pm}\cap\operatorname{Dom}\mathfrak g$ 有

$$
\frac{\mathfrak g(h)/2+\langle h,V_{10}h\rangle}{\|h\|^2}
 >\min\left\{\frac{2933}{200}-\frac{257}{20},
              \frac{4593}{200}-\frac{1269}{50}\right\}
  -\frac1{64}-\frac15
 =-\frac{4209}{1600}>-\frac{53}{20}>-\frac{121}{40}.
$$

限制到正载波时，Schur 行预算减半，完整 Gamma 误差回到 $64/(\Delta T)+12/(\Delta T^2)<1/64$。相同的形式域论证因而保留更强的正载波下界

$$
\frac{\mathfrak g(h)/2+\langle h,V_{10}h\rangle}{\|h\|^2}
 >-\frac{8393}{3200}>-\frac{21}{8}
 \qquad(0\ne h\in\mathcal S_+\cap\operatorname{Dom}\mathfrak g),
$$

其中 $\mathcal S_+$ 是仅取 $p>0$ 的闭张成空间。

**先分辨细格相位，再取闭包。** 缺失方向有一个精确的坐标系。令 $M=1024$、$h=10/m$、$w_s=e^{2\pi is/M}$，写成 $x=(jM+k)h+u$，其中 $0\le k<M$、$0<u<h$。定义

$$
\begin{aligned}
\psi_{s,p,j}(x)&=\Delta^{-1/2}\mathbf1_{(j\Delta,(j+1)\Delta)}(x)
 w_s^ke^{ipTx},\\
(F_sz)_{jM+k}&=M^{-1/2}w_s^kz_j,
\qquad p\in\mathbb Z\setminus\{0\}.
\end{aligned}
$$

每个细格上，非零整数傅里叶模构成零均值子空间的正交归一基；对 $k$ 的有限傅里叶变换是酉的。因此取遍 $0\le s<M$ 才穷尽 $Q_m\mathcal H_{10}$。前述闭包恰为 $s=0$。分别取 $S=\{0,1\}$ 与平衡集合 $S=\{-1,0,1\}$，保留独立复包络和全部耦合，记闭张成空间为 $\mathcal S_S$，亦记为 $\mathcal S_{01}$ 与 $\mathcal S_{\rm bal}$。负扇区指标按模 $M$ 解释。

**完整的同载波有号块。** 令 $\mathsf S_d$ 为无周期回绕的细格移位，记 $F=(F_s)_{s\in S}$、$B_d=F^*\mathsf S_dF$，其块为 $B_d^{st}=F_s^*\mathsf S_dF_t$。当 $d=aM+b$、$0\le b<M$ 时，直接有限求和给出

$$
B_d^{st}=\frac{w_t^b}{M}\left[
 \sum_{k=0}^{M-b-1}(w_t/w_s)^k\mathsf S_a
 +\sum_{k=M-b}^{M-1}(w_t/w_s)^k\mathsf S_{a+1}\right],
$$

右侧移位作用于 $N$ 个包络格，区间外补零。当 $r=(d+\theta)h$、$0\le\theta<1$ 时，精确积分给出有向平移块

$$
(T_r)_{s,p;t,q}=\begin{cases}
 e^{ipTr}[(1-\theta)B_d^{st}+\theta B_{d+1}^{st}],&p=q,\\
 \displaystyle\frac{i(e^{ipTr}-e^{iqTr})}{2\pi(p-q)}
 (B_d^{st}-B_{d+1}^{st}),&p\ne q.
\end{cases}
$$

同载波耦合保留在完整的 Hermitian 块 $V^{pp}$ 中。[双扇区整数证书](https://gist.github.com/AlyciaBHZ/2909a08b3efd0c48b7e1ef2b78a8ee1f/d0155d062bec659d6b572799ae333cf108e395e5) 对每个 $1\le|p|\le8192$ 证明 $1024$ 维块的范数至多为 $7797869/524288<31/2$，两个载波符号分别验算。[平衡三扇区整数证书](https://gist.github.com/AlyciaBHZ/b1eee8a4e55582649fbbd1434b9496c3/f194b84caf07801f1c779ce415e784ddacbe6291) 保留全部扇区耦合、算术符号与本原修正，并对每个 $1\le p\le8192$ 证明 $1536$ 维块的范数至多为 $8419263/524288<82/5$。复共轭把 $(s,p)$ 变为 $(-s,-p)$；平衡集合在此变换下封闭，故三扇区的负载波由正载波证书覆盖。两份程序均以 $W=2^{25}$ 舍入相位与复权重，以 $D=2^{20}$ 舍入系数。每个复数加项的误差至多为 $200/W+2/D$；每行至多涉及每项的两个格距、$|S|$ 个目标扇区及 Hermitian 反射。双扇区的总算子误差至多为 $5313/262144<1/40$，三扇区上界为 $12\cdot322(200/W+2/D)=15939/524288<1/25$。

把每个包络格的扇区坐标排在一起。对舍入后的块系数 $q_{-d}=q_d^*$ 与 $Q_{ij}=q_{j-i}$，整数卷积给出 $Q^2$ 的第一行。其余各项使用精确的非交换递推

$$
(Q^2)_{i+1,j+1}-(Q^2)_{ij}
 =q_{-(i+1)}q_{j+1}-q_{N-1-i}q_{-(N-1-j)}.
$$

$2\times2$ 或 $3\times3$ 乘积的次序和两个端点项都不省略。双扇区对元素 $a+ib$ 的模使用上界 $\max(|a|,|b|)+\min(|a|,|b|)/2$。三扇区取 $x=\max(|a|,|b|)$、$y=\min(|a|,|b|)$，用更紧的有理上界

$$
|a+ib|\le U(x,y):=\begin{cases}
x+y/5,&12y\le5x,\\
7x/8+y/2,&5x<12y,\ 4y\le3x,\\
(53x+46y)/70,&3x<4y.
\end{cases}
$$

这是凸函数 $\sqrt{1+t^2}$ 在 $t=0,5/12,3/4,1$ 处的弦上界，末端用 $99/70>\sqrt2$ 向上包围。向上取整的完整标量行和及整数平方根给出范数证书。计算前，$|q_d|$ 的各分量均小于 $50D$，从而 $128N^2(50D)^2<2^{100}$ 控制有号 $128$ 位整数运算中的全部中间量。任意精度直接乘法独立核对两份证书的内部与端点元素；三扇区核对 $p=1,3890,8192$。验收不使用数值特征值或无限 Toeplitz 符号。

**精确边界符号同时控制两种完整交叉预算。** 先取平衡三扇区；压缩到 $S=\{0,1\}$ 只会减小范数。将零延拓有限移位嵌入双边包络移位，以 $|z|=1$ 表示其 Fourier 变量。设 $W=\operatorname{diag}(w_s)$、$D=I-W$、$J=\mathbf1\mathbf1^*$，记 $C_b(s,t)=M^{-1}\sum_{k=0}^{b-1}(w_t/w_s)^k$（$0\le b<M$），对 $d=aM+b$ 直接有限求和给出

$$
\begin{aligned}
B_d(z)-B_{d+1}(z)&=z^aW^bH_b(z),\\
H_b(z)&=D+(1-z)K_b,\qquad K_b=WJ/M-C_bD.
\end{aligned}
$$

恒等式 $WC_{b+1}-C_b=WJ/M-C_bD$ 也包含 $b=M-1$ 的进位，此时 $C_M=I$。原有限算子是该双边算子的正交压缩，所以两个外端点都保留。$C_b$ 是单位 Fourier 变换前 $b$ 行投影的压缩，故 $0\preceq C_b\preceq I$，且 $\|K_b\|\le3/M+\|D\|<65/7168$。因此 $H_b(e^{i\theta})$ 关于角度以 $65/7168$ 为 Lipschitz 常数。

[有理区间程序及完整验收收据](https://gist.github.com/AlyciaBHZ/1030b14240b3c4d61cd6c4a5ba92ca8d/9c2765a616c60af78303f428b44a335dadea5dea)对全部 $1024\cdot64=65536$ 个矩阵 $(19/2000)^2I-H_b(e^{2\pi ij/64})^*H_b(e^{2\pi ij/64}),\quad(0\le j<64)$ 验收了三个严格为正的顺序主子式。Sylvester 判据给出网格上的范数严格小于 $19/2000$；任意角度距网格至多 $\pi/64$。结合双边 Fourier 范数和有限压缩，得到

$$
\begin{aligned}
\kappa_S:=\sup_d\|B_d-B_{d+1}\|&<\frac{19}{2000}+\frac{22}{7\cdot64}\frac{65}{7168}\\
 &<\frac1{100}.
\end{aligned}
$$

算术估计 $\|V_{\mathrm{off}\ p}\|\le A\kappa_S<97/100$ 由前述全整数 Hilbert 交换子推出，包含异号载波；同载波的全部扇区耦合仍由原 $V^{pp}$ 证书支付。这是手工推导（`ARGUED`），不是 Lean 验证。

对完整 Gamma 型，令 $\rho=e^{-\alpha h}$、$u_\alpha=1-\rho$、$Z_-=((\alpha-ipT)(\alpha-iqT))^{-1}$，并记

$$
\begin{aligned}
R_\rho&=(I-\mathsf S_1)(I-\rho\mathsf S_1)^{-1}
 =\sum_{d=0}^{m-1}\rho^d(\mathsf S_d-\mathsf S_{d+1}),\\
E_\alpha^{pq}&=\frac{u_\alpha}{h}
 \left[Z_-F^*R_\rho F+\overline{Z_-}F^*R_\rho^*F\right],
\qquad \|F^*R_\rho F\|\le\kappa_S/u_\alpha.
\end{aligned}
$$

这里 $\mathsf S_m=0$。细格三角形上的精确积分给出对角误差 $u_\alpha(Z_-+\overline{Z_-})/h$ 和正距离误差 $-u_\alpha^2\rho^{d-1}Z_-/h$，恰是上述预解式压缩前的系数，未舍弃任何 Gamma 项或边界。使用与上文相同的绝对频率比较及有号 Schur 权，对每个 Gamma 部分型和对应的部分对角 $D_J$，一致有

$$
\|G_J-D_J\|\le\kappa_S\left(\frac{64}{hT}+\frac{12}{hT^2}\right)
 <\varepsilon:=\frac1{100}\left(\frac{256}{25}+\frac3{512000}\right)
 =\frac{5242883}{51200000}<\frac18.
$$

此处比较的是有限部分型与有限部分对角。前述单调收敛论证说明，$\mathcal S_S$ 中的精确型定义域是 $\sum_{s\in S}\sum_{p\ne0}\tau_0(|p|T)\|c_{s,p}\|^2<\infty$，有限载波和构成型核。

当 $|p|\ge8193$ 时，以 $8193\cdot327680$ 为下端，前 $64$ 个正 Gamma 项加上完整对数尾给出 $\tau_0(|p|T)>473/10$；正项十二项对数级数验收这个有理比较。对每个 $0\ne f\in\mathcal S_{\rm bal}\cap\operatorname{Dom}\mathfrak g$，合并完整 Gamma 误差、已验收的算术块和异载波预算，得到手工推导的下界

$$
\frac{\mathfrak g(f)/2+\langle f,V_{10}f\rangle}{\|f\|^2}
 >\min\left\{\frac{2933}{200}-\frac{82}{5},
              \frac{473}{20}-\frac{1269}{50}\right\}
 -\frac\varepsilon2-\frac{97}{100}
 =-\frac{282234883}{102400000}>-\frac{61977}{22400}>-\frac{121}{40}.
$$

限制到 $\mathcal S_{01}$ 也得到同一更强下界。平衡三扇区之外的 $1021$ 个相位扇区仍含有真实的连续尾方向；$s=2$ 的一个基向量就与 $\mathcal S_{\rm bal}$ 正交。[五扇区的完整混合型下界](appendix-b-cm-five-sector.md)把 $s=\pm2$ 及其全部耦合一并纳入；全连续混合尾仍须控制其余方向和跨空间耦合。完整残差 Gram 的验收和保留有限秩 Schur 修正的 $17/2$ 谱隙也仍未解决。[紧凑 Dirichlet GRH 证明及 Brox、Rubinstein 简化的覆盖范围](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge)不变；一般 Dedekind、Hecke、Artin GRH 与零点单重性仍分别开放。

### 适合支撑穷尽的目标

只需对某个有限常数 $C$ 和一列 $R_j\to\infty$ 独立证明 $c(R_j)\ge-C$，便可得到四因子的 CM 零点定位。若所有零点都在临界线上，上文的零点间隙波包已给出 $c(R)\to0$。只要有一个离线零点，便有 $c(R)\to-\infty$。下面给出支撑长度增长时的两种情形，并把问题化到一个固定权函数的素数和。

写 $z=\varrho-1/2$，以 $m(z)$ 记四个完备因子在 $z$ 的总重数。函数方程和共轭使这些带重数的点在 $z\mapsto-z$ 与 $z\mapsto\bar z$ 下不变。取单位实偶帐篷函数 $h(u)=\sqrt{3/2}(1-|u|)_+$。其双边 Laplace 变换为 $P(z)=\sqrt{3/2}(\sinh(z/2)/(z/2))^2$，在零点按连续值取值。设

$$
B(t)=\frac14\sum_z m(z)P(z)^2e^{tz}.
$$

闭临界带上 $P(z)=O((1+|\operatorname{Im}z|)^{-2})$，所以按零点计数该和绝对收敛。对称性使 $B$ 为实偶函数。对 $t>2$，两个帐篷不相交，故 $(h\pm h(\,\cdot-t))/\sqrt2$ 都有单位范数。代入完整 Weil 配对，能量分别为 $B(0)\pm B(t)$，所以 $c(t+2)\le B(0)-|B(t)|$。平移到 $(0,t+2)$ 后，两个试探态属于 $H^1_0((0,t+2))$。用归一化的紧支撑平滑函数在此范数下逼近，分部积分统一给出变换的 $O_t((1+|\operatorname{Im}z|)^{-1})$ 界。零点计数使乘积可求和，因此能量随逼近收敛。

记 $\Theta=\sup_z\operatorname{Re}z$。绝对收敛给出 $|B(t)|=O(e^{\Theta t})$。在 $\operatorname{Re}s>\Theta$ 对 $t$ 作单边 Laplace 变换，逐项积分得到

$$
\int_0^\infty e^{-st}B(t)\,dt=\frac14\sum_z\frac{m(z)P(z)^2}{s-z}.
$$

右边在零点集以外局部一致收敛，给出亚纯延拓。对每个 $\operatorname{Re}z_0>0$ 的零点，$P(z_0)\ne0$，故 $s=z_0$ 有非零留数 $m(z_0)P(z_0)^2/4$。若 $\limsup_{t\to\infty}t^{-1}\log(1+|B(t)|)<\operatorname{Re}z_0$，左边的积分会在含 $z_0$ 的半平面全纯。该极点排除这种情形。取上确界得到 $\limsup_{t\to\infty}t^{-1}\log(1+|B(t)|)=\Theta$。有离线零点时，对称性给出 $\Theta>0$，而 $c(R)$ 单调不增，所以较小的双帐篷能量推得 $c(R)\to-\infty$。

令 $D(v)=\int h(u+v)h(u)\,du$。写 $x=|v|$，逐段积分给出 $D(v)=1-3x^2/2+3x^3/4$（$0\le x\le1$）、$D(v)=(2-x)^3/4$（$1<x<2$），以及 $D(v)=0$（$x\ge2$）。将双帐篷代入本附录的 Gamma 能量和带符号位移和，交叉项为

$$
B(t)=-\int_{t-2}^{t+2}\frac{D(v-t)}{2\sinh(v/2)}\,dv
      +\frac12\sum_{|r-t|<2}a_rD(r-t).
$$

积分为 $O(e^{-t/2})$。一次素数幂的贡献是 $-S(t)$，其中 $S(t)=\sum_{p\equiv1\pmod5} b_\rho(p,1)(\log p)D(\log p-t)/\sqrt p$。平方幂只含 $e^{(t-2)/2}\le p\le e^{(t+2)/2}$ 的素数，Chebyshev 界使这段的 $\sum(\log p)/p$ 一致有界。更高次幂用绝对收敛级数控制，$5$ 的原始局部修正也绝对可和。所以 $B(t)=-S(t)+O(1)$。四因子零点都在临界线上，当且仅当这一个固定权函数的有符号素数和在 $t\to\infty$ 时有界。有限支撑证书尚未建立这个有界性。

这一边界补充了约 $76\,000$ 行的[紧凑版 Dirichlet GRH 证明](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/README.md)及[第 3 章讨论的 Brox 与 Rubinstein 简化](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge)，为这些不可约 CM 因子的独立正性论证给出目标。一般 Dedekind、Hecke、Artin GRH 与零点单重性各自仍保持开放；整个论证允许任意大小的正重数。
