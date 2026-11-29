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

最后固定任一这样的 $g$，在 $(0,B)$ 内用归一化实值平滑 $f_n$ 在 $H^1$ 中逼近 $h_B$。上述支配界给出 $\mathcal R_g(f_n)\to\mathcal R_g(h_B)$，故充分大的 $n$ 有 $\mathcal R_g(f_n)>1/200>1/1000$。这排除了所有长度至多 $\log281$ 的归一化平滑实窗配合固定裕度 $1/1000$ 的统一余项界；它没有给出完整 Weil 形式的负测试。更强的局部下界、较长窗口或保留局部能量的拼接仍可研究。任意支撑所缺少的算术结论仍为

$$
\mathcal P_5(f*\widetilde f)+\mathcal E_5(f*\widetilde f)
 \le\mathcal A(f)\qquad\bigl(f\in C_c^\infty(\mathbb R)\bigr).
$$

若四个因子的零点都在中线上，则左侧谱配对为 $\tfrac14\sum m_\lambda(\varrho)|F(\varrho)|^2\ge0$。反向的经典 Weil 分离判据要求整个测试类；对四个完成函数的乘积应用它，零点重数为各因子重数之和，没有相互抵消。只验证有限几个测试、只控制上面的短支撑类，或把所求零点定位当作正性证明的前提，均未提供这项任意支撑输入。偏离临界线的反射对 $\varrho,1-\bar\varrho$ 的贡献是 $2m\operatorname{Re}(F(\varrho)\overline{F(1-\bar\varrho)})$，并非模平方。类角色的三阶算术信息仍保留在 $\mathcal P_5$ 中的 $S_3$ 幂迹内；外部 Dirichlet GRH 没有估计这整个二次型。[theta 提升的范数恒等式](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge)也没有把它识别为一个非负范数。即使得到正性，重数仍只是正权重，零点单重性与独立的人类证明路线仍需各自的论证。
