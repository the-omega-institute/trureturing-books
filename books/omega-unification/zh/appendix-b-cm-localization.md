# CM Weil 局部化与短窗障碍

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

若四个因子的零点都在中线上，则左侧谱配对为 $\tfrac14\sum m_\lambda(\varrho)|F(\varrho)|^2\ge0$。反向的经典 Weil 分离判据要求整个测试类；对四个完成函数的乘积应用它，零点重数为各因子重数之和，没有相互抵消。只验证有限几个测试、只控制[短支撑类](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-cm-short-support)，或把所求零点定位当作正性证明的前提，均未提供这项任意支撑输入。偏离临界线的反射对 $\varrho,1-\bar\varrho$ 的贡献是 $2m\operatorname{Re}(F(\varrho)\overline{F(1-\bar\varrho)})$，并非模平方。类角色的三阶算术信息仍保留在 $\mathcal P_5$ 中的 $S_3$ 幂迹内；外部 Dirichlet GRH 没有估计这整个二次型。[theta 提升的范数恒等式](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge)也没有把它识别为一个非负范数。即使得到正性，重数仍只是正权重，零点单重性与独立的人类证明路线仍需各自的论证。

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

七波包证书给出的正下界只覆盖有限子空间。怎样在不丢失算术符号的前提下，把余下的方向写成一个明确的算子问题？以下手工推导（`ARGUED`）先说明一个障碍：固定阶数的 Gamma 尾在七包正交补的单位球上无界。修复方法是先在整个二次型上舍去正尾，再对同一个截断算子做分块消元。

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

**用单元平均把无限维余项归约为有限矩阵。** 前述障碍针对七维投影 $P$。改用更大的单元空间，可以先控制它的整个正交补，再保留有限块中的方向信息。以下仍为手工推导（`ARGUED`），固定同一 $J=2048$、$L=L_J$，并记 $K=\sum_{j<J}K_{\alpha_j}$、$s=s_J$。取 $N=4096$、$\Delta=9/N$、$I_k=(k\Delta,(k+1)\Delta)$。令 $P_N$ 为单元平均正交投影，$Q_N=I-P_N$；$P_N$ 与七波包投影 $P$ 不同。

[有理加权 Schur 证书及完整程序](https://github.com/the-omega-institute/trureturing-books/issues/3857)给出

$$
\|V\|<\frac{31}2,\qquad s>\frac{428}{25}.
$$

证书在 $256$ 个等宽单元上给出严格正的有理阶梯权重 $w$。把 $V$ 的系数换成绝对值得到 $V_{\rm abs}$，逐项包住两个平移方向的目标单元，得到 $V_{\rm abs}w\le\nu w$，其中 $\nu=15466575581/10^9<31/2$。对每对平移使用 $2|f(u)f(v)|\le|f(u)|^2w(v)/w(u)+|f(v)|^2w(u)/w(v)$，积分即得算子范数界。这里的绝对值只用于补空间估计；$L$ 和下面的有限矩阵保留全部 $133$ 个算术项的原符号及 $25,625$ 处的本原修正。

每格的平均值零 Poincare 不等式给出 $\|Q_Ng\|_2\le(\Delta/\pi)\|g'\|_2$。要把它用于积分算子，令 $y=K_\alpha h$。直接微分并在两端取值，有

$$
-y''+\alpha^2y=2\alpha h,\qquad
y'(0)=\alpha y(0),\quad y'(9)=-\alpha y(9).
$$

Robin 边界项是非负的。分部积分和配方给出准确的变分式

$$
\begin{aligned}
\mathfrak a_\alpha(g)&=\|g'\|_2^2+\alpha^2\|g\|_2^2
 +\alpha\bigl(|g(0)|^2+|g(9)|^2\bigr),\\
\langle h,K_\alpha h\rangle
 &=\sup_{g\in H^1((0,9);\mathbb C)}
 \left(2\operatorname{Re}\langle h,g\rangle
       -\frac{\mathfrak a_\alpha(g)}{2\alpha}\right).
\end{aligned}
$$

若 $P_Nh=0$，则 $\langle h,g\rangle=\langle h,Q_Ng\rangle$，且 $\mathfrak a_\alpha(g)\ge((\pi/\Delta)^2+\alpha^2)\|Q_Ng\|_2^2$。扩大上确界的取值范围并再次配方，得到

$$
\begin{aligned}
0\le Q_NK_\alpha Q_N
 &\le\frac{2\alpha}{\alpha^2+(\pi/\Delta)^2}Q_N,\\
\kappa_N&=\sum_{j=0}^{2047}
 \frac{2\alpha_j}{\alpha_j^2+(\pi N/9)^2}<\frac{28}{25},\\
\langle h,Lh\rangle
 &\ge(s-\|V\|-\kappa_N)\|h\|_2^2
 >\frac12\|h\|_2^2\qquad(0\ne h\in Q_N\mathcal H).
\end{aligned}
$$

同一有理证书以 $\pi$ 的严格有理下界逐项求和验证 $\kappa_N$，并核对 $428/25-31/2-28/25=1/2$。这个下界覆盖整个无限维单元补空间；没有假定平均值零的函数具有严格的 Fourier 频率截止。

现在用正交基 $e_k=\mathbf1_{I_k}/\sqrt\Delta$ 表示单元空间，置 $W=V-K$，定义两个 $N$ 阶实对称矩阵

$$
\begin{aligned}
M_{kl}&=s\delta_{kl}+\langle e_k,We_l\rangle,\\
E_{kl}&=\langle Q_NWe_k,Q_NWe_l\rangle\\
 &=\langle We_k,We_l\rangle
   -\sum_m\langle e_m,We_k\rangle\langle e_m,We_l\rangle.
\end{aligned}
$$

$E$ 是完整残差 Gram 矩阵，保留不同算术移位与 Gamma 核之间的混合项。$M$ 的条目还有显式 Toeplitz 形式。记 $d=|k-l|$、$(x)_+=\max\{x,0\}$，则

$$
\begin{aligned}
M_{kl}&=s\delta_{kl}+v_d-\sum_{j=0}^{2047}k_{\alpha_j}(d),\\
v_d&=\frac12\sum_{r<9}\sum_{\sigma=\pm1}
 a_r(1-|d+\sigma r/\Delta|)_+,\\
k_\alpha(0)&=\frac2\alpha
 -\frac{2(1-e^{-\alpha\Delta})}{\alpha^2\Delta},\\
k_\alpha(d)&=\frac{(1-e^{-\alpha\Delta})^2
 e^{-\alpha(d-1)\Delta}}{\alpha^2\Delta}\qquad(d\ge1).
\end{aligned}
$$

平移项来自两格的交长，核项来自两格上的精确二重积分。$E$ 的第一项也由有限积分确定：$Ve_k$ 是带符号的平移指示函数，$K_\alpha e_k$ 在格外为指数差，在格内为 $[2-e^{-\alpha(u-k\Delta)}-e^{-\alpha((k+1)\Delta-u)}]/(\alpha\sqrt\Delta)$。因此相交长度与指数积分足以组装 $M,E$，无需把残差换成独立的最坏方向常数。

全部分块运算在 $L^2$ 上对有界算子 $L$ 进行；阶梯函数自身不必具有有限的完整 Gamma 尾能量。写 $p=\sum_kx_ke_k$、$f=p+h$、$P_Nh=0$。补空间下界给出

$$
\langle f,Lf\rangle\ge
 x^*(M-2E)x+\frac12\|h+2Q_NWp\|_2^2.
$$

因此，有限矩阵条件 $M-2E\succeq0$ 足以证明 $L\succeq0$，再由整块正 Gamma 尾项得到所有 $f\in C_c^\infty((0,9);\mathbb C)$ 的完整 Weil 非负性。但这个特定条件实际上失败：有实向量 $x$ 满足

$$
x^*(M-2E)x<-3x^*x.
$$

**一个不依赖特征值计算的有理见证。** 将每格再平分，令 $\eta_\ell$ 为 $8192$ 个半格的归一化指示函数。[整数输入、精确有理证书及完整程序](https://github.com/the-omega-institute/trureturing-books/issues/3857)给出整数 $X_k,Z_k$，定义

$$
\begin{aligned}
p&=\sum_{k=0}^{4095}X_k(\eta_{2k}+\eta_{2k+1}),
 &x_k&=\sqrt2X_k,\\
z&=\sum_{k=0}^{4095}Z_k(\eta_{2k}-\eta_{2k+1}),
 &P_Nz&=0,\qquad \|p\|_2^2=x^*x>0.
\end{aligned}
$$

程序只用精确整数相关及上述有限格积分，以有理 Taylor 尾界和外向 Horner 运算包住全部 $2048$ 个核项，保留全部 $133$ 个有符号算术项。候选整数无需被信任；以下区间不使用浮点特征值或数值积分验收：

$$
\begin{aligned}
12&<\frac{\langle p,Lp\rangle}{\|p\|_2^2}<13,\\
\frac{2\langle z,Wp\rangle-\|z\|_2^2}{\|p\|_2^2}
 &>\frac{15}2,\\
\frac{\langle p,Lp\rangle-4\langle z,Wp\rangle+2\|z\|_2^2}
 {\|p\|_2^2}&<-3.
\end{aligned}
$$

因为 $\|Q_NWp-z\|_2^2\ge0$ 且 $P_Nz=0$，有 $x^*Ex\ge2\langle z,Wp\rangle-\|z\|_2^2$，故第三行严格否定 $M-2E\succeq0$。与此同时，这个 $p$ 的截断能量为正。这个见证只否定以标量上界代替补空间逆算子的充分证书，没有给出 $L$ 或完整 Weil 形式的负测试。

精确的必要充分条件仍是 $M-B_N^*D_N^{-1}B_N\succeq0$，其中 $B_Nx=Q_NWp$、$D_N=Q_NLQ_N|_{Q_N\mathcal H}\succeq I/2$，故 $D_N^{-1}\preceq2I$。这一精确比较尚待证明。长度九的整个测试类非负性仍开放；任意支撑的正性及一般 Hecke、Dedekind、Artin GRH 还需进一步论证。

**二阶逆界与连续投影误差。** 标量逆界舍去了残差的方向；保留其一阶、二阶能量矩，可以系统地收紧充分条件。下面仍为手工推导（ARGUED）。把格系数空间与 $\operatorname{ran}P_N$ 等距识别，简记 $B=B_N$、$D=D_N$。上述有理证书还给出 $s<35/2$。由于 Gamma 算子非负，$I/2\preceq D\preceq33I$。对 $m\ge0$ 定义

$$
\begin{aligned}
A_m(D)&=\frac1{33}\sum_{k=0}^{m-1}(I-D/33)^k
                     +2(I-D/33)^m,\\
A_m(t)-t^{-1}&=(2-t^{-1})(1-t/33)^m\ge0
                    \qquad(1/2\le t\le33).
\end{aligned}
$$

空和取零。谱演算给出 $A_0(D)=2I$，且 $A_m(D)$ 单调下降到 $D^{-1}$；一致误差至多为 $2(65/66)^m$。特别地，

$$
\begin{aligned}
A_2(D)&=\frac{68}{33}I-\frac{133}{1089}D+\frac2{1089}D^2,\\
H_2&=M-\frac{68}{33}B^*B
       +\frac{133}{1089}B^*DB-\frac2{1089}B^*D^2B.
\end{aligned}
$$

因此 $H_2\succeq0$ 足以推出 $L\succeq0$。其中 $B^*D^2B=(DB)^*(DB)$ 是连续算子的真实矩，不能直接用一个细格压缩的平方代替。二阶逆界的最坏误差还有精确常数：

$$
0\le A_2(t)-t^{-1}\le\frac{500}{363},\qquad
\frac{500}{363}-(A_2(t)-t^{-1})
 =\frac{(t-3)^2(121-2t)}{1089t}.
$$

上界在 $t=3$ 取到。这说明提高阶数会收紧逆界，但二阶本身并不保证整个舒尔条件。

连续误差可以显式保留。把每个粗格再均分为 $32$ 格，令 $R$ 为细格常数投影，$T=I-R$，$\Pi=R-P_N$。对 $p\in\operatorname{ran}P_N$，写

$$
\begin{aligned}
Bp&=z+e,&z&=\Pi Wp,&e&=TWp,\\
D_R&=\Pi D\Pi,&C&=TD\Pi,&D_T&=TDT,\\
h_{2,R}(p)&=\langle p,Lp\rangle-\frac{68}{33}\|z\|_2^2
 +\frac{133}{1089}\langle z,D_Rz\rangle
 -\frac2{1089}\|D_Rz\|_2^2.
\end{aligned}
$$

这里 $Cz=TWz$，而 $\|Dz\|_2^2=\|D_Rz\|_2^2+\|Cz\|_2^2$。将 $D$ 在 $67I/4$ 处中心化，得到 $\|C\|\le65/4$。置 $\beta=133/1089$、$\gamma=2/1089$，则

$$
\begin{aligned}
TA_2(D)z&=-\beta Cz+\gamma(CD_Rz+D_TCz),\\
\|TA_2(D)z\|_2
 &\le(\beta+33\gamma)\|Cz\|_2
                  +\frac{65\gamma}{4}\|D_Rz\|_2.
\end{aligned}
$$

多项式 $A_2(t)$ 在该谱区间单调下降，端点值为 $2$ 与 $1/33$。展开 $\langle z+e,A_2(D)(z+e)\rangle$，用 $A_2(D)\preceq2I$ 控制纯 $e$ 项，即得

$$
\begin{aligned}
\langle p,H_2p\rangle\ge h_{2,R}(p)
 &-\gamma\|Cz\|_2^2-2\|e\|_2^2\\
 &-2\|e\|_2\left((\beta+33\gamma)\|Cz\|_2
                  +\frac{65\gamma}{4}\|D_Rz\|_2\right).
\end{aligned}
$$

这一步把压缩遗漏的二阶矩和跨块作用都保留在误差中。[整数输入与完整有理证书](https://github.com/the-omega-institute/trureturing-books/issues/3857)给出一个非零实格常数函数 $p$，在 $131072$ 个细格上严格核对

$$
\begin{aligned}
12&<\frac{\langle p,Lp\rangle}{\|p\|_2^2}<13,&
\frac{h_{2,R}(p)}{\|p\|_2^2}&>\frac{107}{25},\\
\frac{\|e\|_2}{\|p\|_2}&<\frac35,&
\frac{\|Cz\|_2}{\|p\|_2}&<3,&
\frac{\|D_Rz\|_2}{\|p\|_2}&<60.
\end{aligned}
$$

证书保留全部 $133$ 个有符号算术项以及 $25,625$ 处的本原修正。它用精确整数卷积和有理 Taylor 余项包围细格核，算子舍入误差小于 $10^{-20}$。记有理核给出的残差为 $z_0$，则 $\|z-z_0\|_2<10^{-20}\|p\|_2$，并核对 $\|z_0\|_2<(15/4)\|p\|_2$。对零延拓后的格值 $u_i$，记 $d_i=u_i-u_{i-1}$，平移写作 $S_au(x)=u(x-a)$；两次平移 $a/h=k+t$、$b/h=\ell+v$ 的格内误差配对为 $h(\min(t,v)-tv)\sum_i\overline{d_{i-k}}d_{i-\ell}$。这是减去均值后的两个阶跃函数的直接积分。保留所有符号求和，得到全实线算术误差，再限制到 $(0,9)$，给出

$$
\frac{\|TVp\|_2^2}{\|p\|_2^2}<\frac3{10},\qquad
\frac{\|TVz_0\|_2^2}{\|p\|_2^2}<\frac{67}{10}.
$$

Gamma 部分可用比逐项平方界更直接的导数估计。将 $K=\sum_{j=0}^{2047}K_{j+1/2}$ 延拓为全实线卷积；每项导数的 Fourier 乘子绝对值为 $2\alpha|t|/(\alpha^2+t^2)\le1$。Plancherel 与细格 Poincaré 不等式于是给出

$$
\|TKf\|_2\le\frac{2048h}{\pi}\|f\|_2,\qquad
h=\frac9{131072},\qquad \frac{2048h}{\pi}<\frac9{200}.
$$

这适用于所有 $L^2$ 输入，无需假设格内频率截断。结合 $\sqrt{3/10}<11/20$、$\sqrt{67/10}<259/100$ 与 $\|W\|<100$，即得显示的连续残差界。最终

$$
\frac{\langle p,H_2p\rangle}{\|p\|_2^2}
 >\frac{107}{25}-\frac{18}{1089}
 -\frac65\left(\frac{597}{1089}+\frac{1950}{1089}\right)
 -\frac{18}{25}>\frac7{10}.
$$

这是一个指定方向的连续证书；有理运算核对常数，投影与谱演算的论证由上述手工证明承担。它没有证明 $H_2\succeq0$，也没有证明整个长度九测试类或任意支撑的完整 Weil 正性。由细格压缩的正数值特征值走到整个连续舒尔条件，仍须对所有粗格方向统一控制误差。

不能只用完整 $G$ 增大有限块，却把跨块及正交补块留在截断值。一个精确有理反例说明这为何会伪造正性：

$$
M=\begin{pmatrix}1&2\\2&3\end{pmatrix},\qquad
T=\begin{pmatrix}1&1\\1&1\end{pmatrix}\succeq0.
$$

只把 $T_{11}$ 加入 $M$ 得到正定矩阵，其行列式为 $2$；实际 $M+T$ 的行列式却为 $-1$，在 $(-3/2,1)$ 上的值为 $-1/2$。因此舍去整个正尾是合法的单侧估计，选择性保留有限块的尾则不是。[精确有理核对与推导依据](https://github.com/the-omega-institute/trureturing-books/issues/3829)支持上述常数与反例；连续算子论证仍为手工推导。七包证书尚未证明所显示的正交补不等式，整个长度九测试类的正性仍未得到结论。

### 仿射逆界与未解析残差 {#sec-ou-appb-cm-affine-inverse}

保留残差的能量，能否修复只用标量正交补界的损失？下面的手工推导（`ARGUED`）检验一个具体改进，并把细格计算与连续算子之间的误差纳入证明。固定 $L=L_{2048}=sI+W$，其中 $W=V-\sum_{j=0}^{2047}K_{j+1/2}$。令 $P_N$ 为区间 $(0,9)$ 上 $N=4096$ 个等长格的常数投影，$Q_N=I-P_N$。它与七包投影 $P$ 不同。定义各自作用在相应子空间上的块

$$
\begin{aligned}
M_N&=P_NLP_N,&B_N&=Q_NWP_N,\\
D_N&=Q_NLQ_N,&E_N&=B_N^*B_N,\qquad G_N=B_N^*D_NB_N.
\end{aligned}
$$

[有理加权舒尔界与格内均值零估计](https://github.com/the-omega-institute/trureturing-books/issues/3857)给出 $\|V\|<31/2$、$428/25<s<35/2$，以及 $\|Q_N\sum_jK_{j+1/2}Q_N\|<28/25$。后一个界来自 Robin Green 算子的变分公式及格内 Poincaré 不等式：对格宽 $\Delta=9/N$，有

$$
\|Q_NK_\alpha Q_N\|\le
 \frac{2\alpha}{\alpha^2+(\pi/\Delta)^2}.
$$

具体地，对 $Q_Nf=f$，在变分公式中把 $\langle f,g\rangle$ 换成 $\langle f,Q_Ng\rangle$，再用 $\|Q_Ng\|\le(\Delta/\pi)\|g'\|$；Robin 边界项非负。取上确界便得到该界，无需假定统一的频率截断。由于 $K_\alpha\succeq0$，于是 $I/2\preceq D_N\preceq33I$。标量恒等式

$$
\frac{67-2t}{33}-\frac1t
 =\frac{2(t-1/2)(33-t)}{33t}\ge0
 \qquad(1/2\le t\le33)
$$

通过谱演算给出 $D_N^{-1}\preceq(67I-2D_N)/33$。因此下式的非负性足以推出 $L\succeq0$：

$$
H_{\rm aff}=M_N-\frac{67}{33}E_N+\frac2{33}G_N\succeq0.
$$

这比直接用 $D_N^{-1}\preceq2I$ 多保留了残差能量，但该充分条件仍然失败。[整数见证与完整有理证书](https://github.com/the-omega-institute/trureturing-books/issues/3857)给出非零实格常数函数 $p\in\operatorname{ran}P_N$，满足

$$
12<\frac{\langle p,Lp\rangle}{\|p\|_2^2}<13,
\qquad
\frac{\langle p,H_{\rm aff}p\rangle}{\|p\|_2^2}<-\frac35.
$$

关键在于控制连续残差，而不把一次细格压缩当作精确的 $E_N,G_N$。令 $R$ 为每个粗格再分成 $32$ 格的常数投影，$T=I-R$，并写

$$
\begin{aligned}
b&=B_Np=z+e,&z&=(R-P_N)Wp,&e&=TWp,\\
h_R(p)&=\langle p,Lp\rangle-\frac{67}{33}\|z\|_2^2
                         +\frac2{33}\langle z,Lz\rangle.
\end{aligned}
$$

$z,e$ 正交且均在 $\operatorname{ran}Q_N$。由 $D_N\preceq33I$，展开并配方得

$$
\begin{aligned}
\langle p,H_{\rm aff}p\rangle-h_R(p)
 &\le\frac{-\|e\|_2^2+4\operatorname{Re}\langle e,TWz\rangle}{33}\\
 &\le\frac4{33}\|TWz\|_2^2.
\end{aligned}
$$

证书在 $131072$ 个细格上，以分母 $10^{35}$ 的有理区间包围完整带符号 Toeplitz 核；其算子误差小于 $10^{-20}$。把由有理核得到的残差记为 $z_0$，则 $\|z-z_0\|_2<10^{-20}\|p\|_2$。下列界已包含核与标量舍入误差：

$$
\begin{aligned}
\frac{h_R(p)}{\|p\|_2^2}&<-2,\\
\frac{\|TVz_0\|_2^2}{\|p\|_2^2}&<\frac{67}{10},&
\frac{\|T\sum_jK_{j+1/2}z_0\|_2^2}{\|p\|_2^2}&<\frac{51}{100},\\
\|W\|&<100,&\frac{\|TWz\|_2}{\|p\|_2}&<\frac{10}{3}.
\end{aligned}
$$

这些并非数值求积结果。在归一化格指示函数基中，若细格宽为 $h$，指数核的对角元为 $2/\alpha-2(1-e^{-\alpha h})/(\alpha^2h)$，距离 $d\ge1$ 的元为 $(1-e^{-\alpha h})^2e^{-\alpha h(d-1)}/(\alpha^2h)$。算术平移 $r/h=k+t$ 则恰落在距离 $k,k+1$ 的两条对角线上，权重分别为 $1-t,t$；所有 $133$ 项及 $25,625$ 的本原修正保留原符号。$23^4>e^9$，所以没有活跃的惯性项可额外扣除。

算术格内误差也可精确积分。把零延拓的格值写成 $u_i$，令 $d_i=u_i-u_{i-1}$。平移 $S_au(x)=u(x-a)$，写 $a/h=k+t$、$b/h=\ell+v$，则全实轴格投影 $R_{\mathbb R}$ 满足

$$
\langle(I-R_{\mathbb R})S_au,(I-R_{\mathbb R})S_bu\rangle
 =h\bigl(\min(t,v)-tv\bigr)\sum_i\overline{d_{i-k}}d_{i-\ell}.
$$

这来自同一格中两个阶跃函数减去均值后的协方差。完整带符号二次和给出全实轴误差；限制到 $(0,9)$ 只会减小其范数。Gamma 部分用正算子 $K=\sum_jK_{j+1/2}$ 的 $K^2\preceq\|K\|K$，结合细格均值零界，得到 $\|TKz_0\|^2\le\|K\|\|TKT\|\|z_0\|^2$。证书仅用有理级数余项及整数卷积，不以浮点特征值作为验收依据。

最后，三角不等式给出残差范数界，因为 $\sqrt{67/10}<259/100$、$\sqrt{51/100}<72/100$，且 $\|W(z-z_0)\|/\|p\|<10^{-18}$。因此连续仿射值严格小于 $-2+400/297<-3/5$。这排除了该仿射逆界对应的充分判据；$p$ 自身的 $L$ 能量仍为正，精确舒尔余项 $M_N-B_N^*D_N^{-1}B_N$ 以及完整 Weil 型的正性仍未得到结论。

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
