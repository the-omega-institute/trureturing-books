# 固定长度素数短区间与二幂中心的重放判据 {#sec-ou-orthogonal-clock-height-grid}

在冻结的经典黎曼猜想（RH）前提下，固定任意正区间长度参数。在一个递增、无界且相邻高度比有界的高度网格上，只要在各二幂中心附近，扣除短区间增量的光滑主项后获得所需的局部均方估计，就能推出全高度重放判据。这既适用于乘法区间，也适用于加法意义下的实际长度在每个观测中心附近保持固定的区间。证明在高于目标高度且与目标高度之比有界的位置进行观测。此时，区间指示函数的傅里叶乘子（下称方窗乘子）在目标读数的频带上具有一致有界的逆。我们还保留了单一高度处的有限族反演及其公共零点障碍：在实际素数支撑上，一种保持正性的重新赋权可以沿某个高度序列在共振观测中渐近不可见，而两个读数向量之差却具有非零的归一化一阶和二阶绝对矩。另一个独立的正测度构造则给出了真正的反例，说明共振方差界不能保证同高度恢复。

这里考察哪些局部短区间估计足以控制前一附录中的稀疏素数窗。这些窗以二的幂为中心，采用精确的 von Mangoldt 权重。新的充分判据只要求一个固定长度，并在任意相邻高度比有界的网格的每个高度上成立；其结论则覆盖所有实数高度。改变观测高度会缩短目标坐标中的有效方窗长度，因此，某个高度处的共振并不会阻碍这一变高度论证。平滑化、重放解释以及已受控的低指标段均取自固定版本的来源。[二进尺度素数窗附录](https://github.com/the-omega-institute/trureturing-books/blob/765d8f7bc5a6955f3512472d4558acf23633f34a/books/omega-unification/zh/appendix-g-orthogonal-clock-dyadic-prime-windows.md#thm-ou-dyadic-additive-prime-windows)。

方窗零点与多个方窗通道的使用，在周期反卷积和多通道反卷积中已有研究。这里仅需在一个固定的紧致实频带上构造逆。我们针对切比雪夫偏差将该逆局部化，比较不同观测高度及低指标段截断点，并通过对实际素数重新赋权，实现一个在同一高度处未被检测到的频率 [Johnstone–Raimondo](https://doi.org/10.1214/009053604000000391) · [Pensky–Sapatinas](https://doi.org/10.1214/11-ejs597)。

## 设置与固定长度判据

记 $L=\log T$、$K=K_T=L^2$，以及 $k(y)=\sin y/y$，并令 $k(0)=1$。固定一个积分为一的偶非负 Schwartz 函数 $\phi$，其傅里叶变换光滑且支撑于 $[-1,1]$。令
$$
\phi_K(y)=K\phi(Ky),\qquad F_K=\mathbf1_{[0,1]}*\phi_K,
\qquad \Theta_K=\widehat{F_Kk},\qquad w_K(u)=\Theta_K(u/(2\pi)),
$$
其中，帽号所表示的变换采用 $e^{-2\pi izy}$。中心取为 $X=2^j$，$j\ge1$。

解析反演首先适用于局部有限正测度 $\mu$，它定义在 $[1,\infty)$ 上并满足
$$
G_\mu(x)=\mu([1,x])-x=O_\mu(\sqrt{x}\log^2(2x)).
\tag{1}
$$
在算术应用中，我们始终使用精确测度
$$
d\psi=\sum_{m\ge2}\Lambda(m)\delta_m,\qquad
\Lambda(p^r)=\log p\quad(r\ge1),\qquad \Lambda(m)=0\text{ otherwise}.
$$
在冻结的经典 RH 前提下，由 von Koch 界可知它满足 (1) [Ford–Soundararajan–Zaharescu，(1.7) 之后的评述](https://arxiv.org/html/0805.2745v3#S1.p7.2)。

减去光滑密度并去除中心处的原子，定义有符号加法读数。
$$
C_T^\mu(X)=X^{-1/2}\int w_K(T(x-X)/X)\,(d\mu(x)-dx)
          -X^{-1/2}\mu(\{X\})w_K(0).
\tag{2}
$$
核的支撑位于 $|T(x-X)/X|\le2\pi K+1$，因而位于 $x>1$ 内，只要 $T$ 足够大。其光滑积分恰为 $2\pi\sqrt X\,F_K(0)/T$。对于 $d\psi$，中心权重为 $\Lambda(2^j)=\log2$，所以 (2) 正是来源附录中的加法读数，并保留了每一个高次素数幂的权重。完整测度 $\mu$ 为正。积分所用的测度 $d\mu-dx$ 以及两个正测度之差则可以是有符号的。

对于观测高度 $S$，令 $L_S=\log S$，并令
$$
I_{S,X}=[Xe^{-L_S^{-2}},Xe^{L_S^{-2}}].
$$
对于有限非空族 $\mathcal E\subset(0,\infty)$，定义乘法观测
$$
Q_S^\mu(X;\mathcal E)
=\frac{S}{X^2}\sum_{\ell\in\mathcal E}
  \int_{I_{S,X}}|G_\mu(e^{\ell/S}x)-G_\mu(x)|^2dx.
\tag{3}
$$
对于单个固定参数 $\ell>0$，还定义加法观测
$$
V_S^\mu(X;\ell)
=\frac{S}{X^2}\int_{I_{S,X}}
 |G_\mu(x+h)-G_\mu(x)|^2dx,
\qquad h=\frac{\ell X}{S}.
\tag{4}
$$
这里，$h=\ell X/S$ 保持固定，而 $x$ 在中心 $X$ 附近变化。(3) 中的光滑区间质量恰为 $(e^{\ell/S}-1)x$，(4) 中则恰为 $h$。

令
$$
\begin{aligned}
M_T&=\left\lfloor\frac{2L+\log L-3\log\log L}{\log2}\right\rfloor,\\
J_T&=\left\lfloor\frac{2L+2\log L-3\log\log L}{\log2}\right\rfloor,
\qquad D_2(T)=M_T,\quad D_1(T)=J_T.
\end{aligned}
\tag{5}
$$
来源附录将全高度判据
$$
\frac1{\log T}\sum_{1\le j\le A\log T}|C_T^{d\psi}(2^j)|^q\longrightarrow0
\quad\text{for every fixed }A\ge1
\tag{6}
$$
与其中 $q=1,2$ 时的素数窗判据等同起来。当 $q=2$ 时，这是与零点对 Fejér 判据等价的均方判据；当 $q=1$ 时，这是保证重放的充分的一阶绝对矩判据。在这两种情形下，来源均证明了从 $D_q(T)$ 开始的等价尾部判据，并按照其中的局部平均比较，补回已受控的点贡献。这些陈述均针对冻结 RH 前提下的精确权重 [二进尺度素数窗附录：已证明的指标段、一阶矩判据及加法窗定理](https://github.com/the-omega-institute/trureturing-books/blob/765d8f7bc5a6955f3512472d4558acf23633f34a/books/omega-unification/zh/appendix-g-orthogonal-clock-dyadic-prime-windows.md)。

::: {.theorem #thm-ou-dyadic-fixed-length-height-grid title="高度网格上的单一固定长度" status="written-proof" proof="pf-ou-dyadic-fixed-length-height-grid" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4862"}

假设冻结的经典 RH 前提。固定 $\ell>0$，并任取一个递增无界序列 $(S_n)$，满足
$$
\sup_n\frac{S_{n+1}}{S_n}=B<\infty.
\tag{7}
$$
对于 $q=1$ 或 $q=2$，假设对每个固定的 $A\ge1$，都有
$$
\frac1{\log S_n}
\sum_{D_q(S_n)<j\le A\log S_n}
  V_{S_n}^{d\psi}(2^j;\ell)^{q/2}\longrightarrow0.
\tag{8}
$$
则 (6) 对所有实数高度 $T\to\infty$ 成立。将 $Q_{S_n}^{d\psi}(2^j;\{\ell\})$ 用于替代 $V_{S_n}^{d\psi}(2^j;\ell)$，同一蕴含关系仍成立。因此，扣除光滑主项后的归一化局部均方观测，若其平均值趋于零，就给出全高度均方重放判据。从 $J_{S_n}$ 开始，若这些观测的平方根的平均值趋于零，就给出充分的一阶矩判据。固定正参数 $\ell$ 没有上界限制。空指标段上的和取为零；具有实质内容的上端倍数满足 $A>2/\log2$。由 Cauchy–Schwarz 不等式，$q=2$ 的假设也蕴含 $q=1$ 的假设，因为 $J_S\ge M_S$，且每个指标段含有 $O_A(\log S)$ 个指标。

:::

::: {.proof #pf-ou-dyadic-fixed-length-height-grid}

## 方窗乘子无公共零点时的恢复

**逆估计。** 假设不存在 $y\in(0,1]$ 使得 $y\ell\in 2\pi\mathbb Z$ 对每个 $\ell\in\mathcal E$ 都成立。对于任意固定的 $A\ge 1$，下式对整数 $1\le j\le A L$ 以及 $X=2^j$ 一致成立，
$$
\left|C_T^\mu(X)+\frac{\mu(\{X\})w_K(0)}{\sqrt X}\right|
\ll_{\mu,A,\phi,\mathcal E}
  Q_T^\mu(X;\mathcal E)^{1/2}+\frac{L^2 K^2}{T}+L^2K^{-3}.
$$
因此，对于实际权重，只需 $Q_T^{d\psi}(2^j;\mathcal E)$ 的和除以 $L$，在高指标段 $M_T<j\le A L$ 上对每个固定的 $A$ 都趋于零即可，其中 $M_T$ 如来源附录所定义。这给出均方判据，并由 Cauchy–Schwarz 不等式给出充分的一阶矩重放判据。

**证明。** 在以下证明中，使用角频率变换 $\mathcal F f(y)=\int f(u)e^{-iyu}du$。于是 $\mathcal F w_K(y)=2\pi F_K(-y)k(-y)$。$w_K$ 的支撑位于 $|u|\le 2\pi K+1$，因为将 $F_K(y)$ 乘以 $k(y)=\frac12\int_{-1}^1 e^{ivy}dv$，会将原来的变换支撑向外扩展 $1/(2\pi)$。对于 $r=0,1,2$，关于 $y$ 作一次分部积分可得
$$
|w_K^{(r)}(u)|\ll_\phi(1+|u|)^{-1}.
$$
事实上，所需的 $L^1$ 范数，即 $y^rF_K k$ 及其一阶导数的范数，是一致有界的；这可由 $\phi_K$ 及其平移的各阶矩有界、公式 $F_K'(y)=\phi_K(y)-\phi_K(y-1)$，以及 $k,k'$ 的有界性得到。特别地，$\|w_K\|_2\ll_\phi1$ 且 $\|w_K'\|_1\ll_\phi\log(2K)$。

对每个 $\ell\in\mathcal E$，令 $b_\ell=\mathbf1_{[0,\ell]}$，即从零起、长度为该参数的区间的指示函数。其角频率傅里叶变换为
$$
\mathcal F b_\ell(y)=\ell e^{-iy\ell/2}k(y\ell/2).
$$
由假设，连续函数 $\sum_{\ell\in\mathcal E}|\mathcal F b_\ell|^2$ 在 $[-1,0]$ 上有正下界。由于所有长度均为正，它在零点处为正。由紧致性，它在该频带的某个开邻域上有正下界。在这个邻域内选取光滑紧支撑函数 $\chi$，使其在 $[-1,0]$ 附近等于一。如下定义 Schwartz 函数 $h_\ell$
$$
\mathcal F h_\ell(y)=
\frac{\chi(y)\overline{\mathcal F b_\ell(y)}}{\sum_{\ell'\in\mathcal E}|\mathcal F b_{\ell'}(y)|^2},
$$
并在 $\chi$ 的支撑之外延拓为零。于是 $\sum_\ell\mathcal F(h_\ell*b_\ell)=\chi$。

令 $h_{\ell,K}$ 为 $h_\ell$ 乘以一个在 $|u|\le K/2$ 时等于一、在 $|u|\ge K$ 时等于零的光滑截断函数。令 $\varphi_{\ell,K}=w_K*h_{\ell,K}$，并令 $R_K=w_K-\sum_\ell\varphi_{\ell,K}*b_\ell$。这些函数的支撑位于 $|u|\ll_{\mathcal E}K$，且由 Young 不等式有 $\|\varphi_{\ell,K}\|_2\ll_{\phi,\mathcal E}1$。对于每个固定的 $N$，
$$
\|R_K'\|_1\ll_{\phi,\mathcal E,N}K^{-N}.
$$
为说明这一点，先略去对 $h_\ell$ 的截断。余项乘子为 $(1-\chi(y))2\pi F_K(-y)k(-y)$。在其支撑上，$-y$ 与 $[0,1]$ 的距离有固定的正下界，因此 $F_K(-y)$ 的每个固定阶导数都是 $O_{\phi,\chi,N}(K^{-N}(1+|y|)^{-N})$。这可通过对 $\int_0^1K\phi(K(-y-s))ds$ 求导，并使用更高指数的 Schwartz 衰减得到。逆变换的导数具有 $L^1$ 范数 $O_N(K^{-N})$：将乘子乘以 $iy$，并关于 $y$ 分部积分两次，即可得到 $|u|\ge1$ 时所需的衰减。被略去的 $h_\ell$ 的尾部至多贡献 $\|w'_K\|_1\sum_\ell\ell\|h_\ell-h_{\ell,K}\|_1$，这同样是 $O_N(K^{-N})$。

为应用卷积恒等式，取 $u=T\log(x/X)$，并记 $d\nu_X(u)=X^{-1/2}dG_\mu(Xe^{u/T})$。其右连续原函数 $H(u)=X^{-1/2}G_\mu(Xe^{u/T})$ 在共同的紧支撑上绝对值为 $O_{\mu,A}(L^2)$。由 Stieltjes 分部积分，$|\int R_K\,d\nu_X|$ 不超过 $O_{\mu,A,\phi,\mathcal E}(L^2K^{-3})$。在紧支撑上使用 Fubini 定理可得
$$
\int (\varphi_{\ell,K}*b_\ell)(v)d\nu_X(v)
=\int \varphi_{\ell,K}(u)\,\nu_X((u,u+\ell])du .
$$
即使存在原子，对 $u$ 积分后，半开区间端点的约定也相互吻合。由 Cauchy–Schwarz 不等式，上式不超过 $\|\varphi_{\ell,K}\|_2$ 与增量在其支撑上的 $L^2(du)$ 范数之积。换回变量 $x$ 后，增量平方积分变为 $T/X$ 乘以相应的 $dx/x$ 积分。支撑位于 $I_{T,X}$ 内，因为 $K/T=o(L^{-2})$，且其上 $x\asymp X$。对有限个长度求和，就得到所声称的 $Q_T^\mu(X;\mathcal E)^{1/2}$ 界，它控制 $\int w_K\,d\nu_X$。

在 $C_T^\mu(X)$ 的定义中，加法核的自变量为 $z(u)=T(e^{u/T}-1)$。$w_K(z(u))$ 和 $w_K(u)$ 的支撑均位于 $|u|\ll K$。在该支撑上，有 $|z(u)-u|\ll u^2/T$、$|z'(u)-1|\ll |u|/T$，而且 $1+|u|$ 与 $1+|v|$ 可比，其中 $v$ 为 $u$ 与 $z(u)$ 之间的任意一点。由 $w_K$ 的导数估计可得
$$
\left\|\frac{d}{du}\big(w_K(z(u))-w_K(u)\big)\right\|_1
\ll_\phi K^2/T .
$$
将这一差与 $d\nu_X$ 配对并分部积分，就证明了所需比较；两个中心核在零处的取值相同。对于实际权重，中心原子项在高指标段上趋于零，两个误差项也都趋于零。平方、取平均，再补回先前已受控的指标段，就得到所声称的均方蕴含关系。∎

一个位于 $(0,2\pi)$ 内的长度就满足条件。长度比为无理数的一对长度也满足条件。由 $\varphi_{\ell,K}$ 的支撑估计可知，在同一高度处，半径为 $(2\pi+2)K/T$ 的、以观测中心为中心的对数区间对于 $Q_T^\mu$ 就已足够。当观测高度改变一个有界倍数时，较宽的区间 $I_{T,X}$ 也将包含反演核。

## 改变观测高度

当单个方窗长度在紧子区间 $[a_-,a_+]\subset(0,2\pi)$ 内变化时，反演中的常数可以一致选取。事实上，对于 $b_a=\mathbf1_{[0,a]}$，$\mathcal F b_a$ 的首对非零零点的绝对值为 $2\pi/a\ge2\pi/a_+>1$。因此存在同一个光滑紧支撑截断函数 $\chi$，在 $[-1,0]$ 附近等于一，而且在其支撑上，$|\mathcal F b_a|$ 具有一个对每个 $a\in[a_-,a_+]$ 都适用的正下界。在前述构造中取
$$
\mathcal F h_a(y)=\frac{\chi(y)}{\mathcal F b_a(y)}.
\tag{9}
$$
关于 $y$ 的每个固定阶导数都关于 $a$ 一致有界，因为 $(a,y)$ 在一个分母非零的紧集内变化。分部积分给出 $h_a$ 的一致 Schwartz 半范数。因此，$\|w_K*h_{a,K}\|_2$ 与 $\|R_K'\|_1$ 的界，包括后一个界中 $K$ 的任意负幂，都关于 $a$ 一致。

固定常数 $1<c\le C_0<\infty$，取 $cT\le S\le C_0T$，并假设 $\ell/c<2\pi$。在对数目标坐标 $u=T\log(x/X)$ 中，所观测的乘法区间长度为
$$
a=\frac{\ell T}{S}\in[\ell/C_0,\ell/c]\subset(0,2\pi).
$$
应用 (9)，并始终使用目标平滑参数 $K_T$。增量平方积分为
$$
\begin{aligned}
\int|\nu_X((u,u+a])|^2du
&=\frac{T}{X}\int
 |G_\mu(e^{\ell/S}x)-G_\mu(x)|^2\frac{dx}{x}\\
&\ll \frac{T}{X^2}\int_{I_{S,X}}
 |G_\mu(e^{\ell/S}x)-G_\mu(x)|^2dx
 =\frac{T}{S}Q_S^\mu(X;\{\ell\}),
\end{aligned}
\tag{10}
$$
其中，第一个积分在反演核的起点坐标支撑上进行，$\nu_X$ 与前面的证明相同。该支撑满足 $|u|\le(2\pi+2)K_T$，只要 $T$ 足够大。它位于 $I_{S,X}$ 内，因为 $K_T/T=o((\log S)^{-2})$ 对 $S/T\in[c,C_0]$ 一致成立。(1) 中的原函数除以 $\sqrt X$ 为 $O_{\mu,A}(L^2)$，这在 $j\le AL$ 时成立，且不依赖于此范围内的 $S$。因此，利用上文已证明的同一加法与对数坐标比较，可得
$$
\left|C_T^\mu(X)+\frac{\mu(\{X\})w_{K_T}(0)}{\sqrt X}\right|
\ll_{\mu,A,\phi,\ell,c,C_0}
 \left(\frac TS Q_S^\mu(X;\{\ell\})\right)^{1/2}
 +\varepsilon_T,
\qquad
\varepsilon_T=\frac{L^2K_T^2}{T}+L^2K_T^{-3}=o(1).
\tag{11}
$$
整个过程中使用的平滑参数均为 $K_T$。

对于 (4)，改用 $u=T(x-X)/X$ 以及
$$
d\nu_X^{\rm add}(u)=X^{-1/2}dG_\mu(X(1+u/T)).
$$
目标恰为 $w_{K_T}(u)$，增量仍是长度为 $a=\ell T/S$ 的方窗。此时，变量替换在起点坐标支撑上给出精确恒等式，
$$
\int|\nu_X^{\rm add}((u,u+a])|^2du
 =\frac{T}{X^2}\int|G_\mu(x+\ell X/S)-G_\mu(x)|^2dx
 \le\frac TS V_S^\mu(X;\ell).
\tag{12}
$$
反演支撑在实际坐标中位于 $|x-X|\le(2\pi+2)XK_T/T$ 内，而这一区域包含于 $I_{S,X}$。同一个原函数界控制余项。这就证明了 (11) 中以 $V_S$ 代替 $Q_S$ 的版本，并且不再需要加法与对数坐标之间的比较误差。

观测区间的宽度很重要。等式 (10)–(12) 仅使用起点，但所需邻域的半径为 $O(XK_T/T)$。指定区间 $I_{S,X}$ 的宽度为 $\asymp X/(\log S)^2$，因而足够宽。若将其替换为半径为 $D K_S/S$ 的以观测中心为中心的更窄对数区间，则取任意固定的 $D>(2\pi+3)C_0$。由于 $K_S/K_T\to1$ 一致成立，同样的支撑包含关系仍成立。类似地，半径为 $D XK_S/S$ 的加法起点区间也适用。因子 $C_0$ 计入了从观测尺度到目标支撑的放大。

**高度网格定理的证明。** 取 $c=1+\ell$；对于每个充分大的目标高度 $T$，选择第一个满足 $S=S_{n(T)}\ge cT$ 的网格高度。由 (7)，
$$
cT\le S\le BcT,
\qquad \log S=L+O_{B,\ell}(1),
\qquad \frac{\ell}{Bc}\le a\le\frac{\ell}{c}<1.
\tag{13}
$$
因此，(11) 中的常数不依赖于 $T,n(T)$ 以及 $j\le AL$。对于精确测度，被去除原子的贡献至多为 $(\log2)/\sqrt{2^j}$，因为 $|w_K(0)|\le\int F_K=1$。高指标段上的这一贡献与 $\varepsilon_T$，其归一化 $q$ 次幂和均趋于零。此外，$A\log T\le A\log S$，且 $\log S/\log T\to1$。因此，由 (8)、(11) 以及三角不等式可得
$$
\frac1L\sum_{D_q(S)<j\le AL}|C_T^{d\psi}(2^j)|^q=o(1).
\tag{14}
$$
对于乘法版本，同样的推理使用 (3)。对每个固定的上端倍数 $A$ 都成立的假设，保证目标指标段的上部没有任何部分遗漏。

对于下截断点，(13) 和 (5) 蕴含 $D_q(S)=D_q(T)+O_{B,\ell}(1)$。在 $T$ 处已受控的指标段可以吸收这一有界延伸。为使论证完整，支撑这一断言的壳层估计为
$$
|C_T^{d\psi}(2^j)|
\ll_{A,\phi}\frac{2^{j/2}\log L}{T}
 +L^2\left(\frac{\log(2K_T)}{T}+2^{-j/2}\right)
\tag{15}
$$
其中 $h_T<j\le AL$，$h_T=\lfloor2(L-3\log L)/\log2\rfloor$。为说明来源中的估计也适用于此核，将其支撑划分为 $|u|\le1$ 和二进尺度壳层 $V/2<|u|\le V\ll K_T$。由界 $|w_K(u)|\ll(1+|u|)^{-1}$，核权重为 $O(2^{-j/2}/V)$，对应的实际区间长度为 $\asymp 2^jV/T$。这里 $X=2^j>T^2/L^6$，所以区间长度 $Y\asymp XV/T$ 满足 $\log Y\gg L$，而 $\log p\ll_A L$。因此，Brun–Titchmarsh 不等式将其加权素数质量控制在 $O_A(XV/T)$ 内；光滑质量也满足同样的界。对每个指数 $r\ge2$，包围区间中整数的 $r$ 次幂的数量为 $O(1+VX^{1/r}/T)$。这样的指数共有 $O_A(L)$ 个，每个精确 von Mangoldt 权重均为 $O_A(L)$。乘以核的界后，每个壳层上的高次幂贡献至多为 $O_A(L^2/(\sqrt X V)+L^2/T)$。对几何因子 $1/V$ 以及 $O(\log K_T)$ 个壳层求和，便证明了 (15)，其中也包括去除中心原子的处理。这正是将来源中已证明指标段的论证所用的几何求和应用于 $w_K$。

特别地，新增的 $O(1)$ 个指标位于 $M_T$ 之上，它们对归一化平方和的贡献为
$$
\ll \frac{2^{M_T+O(1)}(\log L)^2}{T^2L}+o(1)
 =O((\log L)^{-1})+o(1)
$$
而在 $J_T$ 之上的新增指标对归一化一阶矩的贡献为
$$
\ll \frac{2^{(J_T+O(1))/2}\log L}{TL}+o(1)
 =O((\log L)^{-1/2})+o(1)
$$
这里，(15) 的其余项在这些指标处一致为 $o(1)$。结合 (14)，这些界补回了从 $D_q(T)$ 开始的尾部。随后，来源中的加法窗判据的尾部形式即证明 (6)。∎

:::

## 整数起点单元上的加法区间

加法判据具有一种尤其直接的算术形式。取 $S=2^n$、$X=2^j$，以及 $\ell=1$，于是
$$
h=2^{j-n}.
$$
对于所有充分大的 $n$，高指标段 $j>M_{2^n}$ 或 $j>J_{2^n}$ 中的任一个都满足 $j\ge n$，因此 $h$ 为正整数。记 $I_{2^n,2^j}=[\alpha_{n,j},\beta_{n,j}]$，并令
$$
\omega_{n,j}(m)=
\bigl(\min(\beta_{n,j},m+1)-\max(\alpha_{n,j},m)\bigr)_+.
$$
由于 $\psi(x+h)-\psi(x)=\psi(m+h)-\psi(m)$ 对几乎处处的 $x\in[m,m+1)$ 成立，故有精确等式
$$
V_{2^n}^{d\psi}(2^j;1)
 =2^{n-2j}\sum_{m\ge1}\omega_{n,j}(m)
 \left|\psi(m+2^{j-n})-\psi(m)-2^{j-n}\right|^2.
\tag{16}
$$
只有与 $I_{2^n,2^j}$ 相交的单元才会出现。内部单元的权重为一。首尾单元的权重是其实际相交长度，包括端点为整数的情形。对 $\psi$ 采用右连续约定不会改变任何 Lebesgue 积分。因此，充分的精确权重算术估计可写为
$$
\frac1{n\log2}\sum_{M_{2^n}<j\le A n\log2}
 2^{n-2j}\sum_{m\ge1}\omega_{n,j}(m)
 \left|\psi(m+2^{j-n})-\psi(m)-2^{j-n}\right|^2
 \longrightarrow0
\quad\text{for every fixed }A\ge1.
\tag{17}
$$
在网格比 $B=2$ 时，该定理证明了 (17) 蕴含全高度均方重放判据。将外层求和中的每个 $V$ 替换为其平方根，并从 $J_{2^n}$ 开始，就得到充分的一阶矩版本。(16) 中的观测包括所有 von Mangoldt 原子，其中包括高次幂以及可能存在的中心原子。读数 (2) 随后去除中心原子。

## 与短区间方差估计的关系

对于固定长度 $\ell$，预期的局部乘法界为
$$
\int_{I_{S,X}}|\psi(e^{\ell/S}x)-\psi(x)-(e^{\ell/S}-1)x|^2dx
 \ll_{A,\ell}\frac{X^2}{S\log S}
\quad\bigl(D_q(S)<j\le A\log S,\ X=2^j\bigr).
\tag{18}
$$
它给出 $Q_S^{d\psi}(X;\{\ell\})\ll1/\log S$，因而对两个 $q$ 值都给出 (8) 的乘法版本。其量级为 $Y(X/S)\log S$，其中 $Y\asymp X/(\log S)^2$ 是起点区间的宽度。

对于 Languasco–Perelli–Zaccagnini 在其文中定义的函数 $F(X,T,\tau)$，他们的定理 2 **在同时假设 RH 和其 §1 中的扩展对相关猜想的条件下**给出了这一量级。该定理陈述为
$$
J(U,\tau,\theta)=\int_U^{U(1+\tau)}
 |\psi(x+\theta x)-\psi(x)-\theta x|^2dx
 \sim(1+\tau/2)\tau\theta U^2\log(1/\theta)
$$
在这两个假设下，对 $1/U\le\theta\le U^{-\varepsilon}$ 和 $\theta^{1/2-\varepsilon}\le\tau\le1$ 一致成立。这里取
$$
U=Xe^{-(\log S)^{-2}},\quad
\tau=e^{2(\log S)^{-2}}-1,\quad \theta=e^{\ell/S}-1.
$$
在两个高指标段中的任一个上，都有 $X\ge S^{2-o(1)}$ 和 $X\le S^{A\log2}$。取固定的 $\varepsilon\in(0,1/4)$，使其足够小而满足 $\varepsilon A\log2<1$，则有 $1/U\le\theta\le U^{-\varepsilon}$ 和 $\theta^{1/2-\varepsilon}\le\tau\le1$，只要 $S$ 足够大。由此得到的上界就是 (18) [Languasco–Perelli–Zaccagnini，扩展对相关猜想及定理 2，第 4 版](https://arxiv.org/pdf/1311.0597v4#page=4)。

在所选网格上，(8) 是这一充分判据的算术假设。特别地，仅在 RH 下，这里的精确算术估计 (17) 仍未得到证明。更一般地，尚未解决的输入是 (8)，其中使用 $d\psi$ 以及 (3) 或 (4)，并要求对每个固定的高指标段上端倍数成立；在 $j>J_{S_n}$ 上的平方根版本则是较弱的充分一阶矩输入。若要从在一个大得多的中心集合上平均的方差推出这些局部观测，就需要在稀疏中心 $2^j$ 处建立采样估计。这个问题在 Goldston–Montgomery 框架中就已经存在。[Goldston–Montgomery](https://doi.org/10.1007/978-1-4612-4816-3_10) · [Chan，§1](https://arxiv.org/pdf/math/0206292#page=1)。

## 公共方窗零点在实际素数支撑上的体现

**保持素数支撑的构造。** 假设 $y_0\in(0,1]$ 使得 $y_0\ell\in 2\pi\mathbb Z$ 对每个 $\ell\in\mathcal E$ 都成立。固定 $2<a<b$。在同一 RH 前提下，存在一个保持正性的重新赋权测度 $\mu_*$，它由 $d\psi$ 得到，支撑相同，每个高次素数幂的权重均保持不变，并存在序列 $T_n\to\infty$，使得以下性质成立。

1. 素数 $p$ 处权重的相对变化为 $O(p^{1/a-1/2})$，且 $G_{\mu_*}(x)-G_{d\psi}(x)=O(\sqrt{x})$。
2. 沿 $T=T_n$，在原高指标段 $M_T<j\le (b/\log2)L$ 上，有符号差 $\eta=\mu_*-d\psi$ 的增量观测一致满足
   $$
   \frac{T}{X^2}\sum_{\ell\in\mathcal E}\int_{I_{T,X}}|\eta((x,e^{\ell/T}x])|^2dx=o(L^{-1}),\qquad X=2^j .
   $$
3. 在这些高度处，当 $T^a\le 2^j\le T^b$ 时，关于 $j$ 一致地有
   $$
   C_T^{\mu_*}(2^j)-C_T^{d\psi}(2^j)\longrightarrow
   c(y_0)=
   \begin{cases}
   \pi k(y_0),&0<y_0<1,\\
   \frac{\pi}{2}\sin1,&y_0=1.
   \end{cases}
   $$
   在第 2 项高指标段的其余部分，当 $n$ 足够大时，读数之差为零。因此，对于 $q=1,2$，
   $$
   \frac1L\sum_{M_T<j\le(b/\log2)L}
   |C_T^{\mu_*}(2^j)-C_T^{d\psi}(2^j)|^q
   \longrightarrow\frac{b-a}{\log2}c(y_0)^q>0.
   $$
   这些是两个读数向量之差的矩。对那两个正测度分别计算相应的方差观测，其平方根在每个中心处相差 $o(L^{-1/2})$。

**证明。** 令 $\zeta$ 为取值于 $[0,1]$ 的光滑截断函数，在 $[-1,1]$ 上等于一，在 $[-2,2]$ 之外等于零。选取 $T_n=\exp(R^n)$，其中 $R>b$。在高度 $T=T_n$ 处，对于每个满足 $X=2^j$ 且位于 $[T^a,T^b]$ 内的中心，令 $W=L^4$、$s=T\log(x/X)$，并如下定义该块内素数上的相对扰动
$$
g_{T,X}(x)=\frac{T}{\sqrt X}\frac Xx\,\zeta(s/W)\cos(y_0 s).
$$
每个块的支撑均包含于 $(Xe^{-2W/T},Xe^{2W/T})$，其长度为 $O(XW/T)$；舍去有限个初始高度后，各二进尺度块互不相交。对于块中的 $p$，有 $p\asymp X$ 和 $T/\sqrt X\le X^{1/a-1/2}$。因此，在所有保留的块上均有 $1+g_{T,X}(p)>0$。在每个块上令 $d\eta=g_{T,X}\,d\vartheta$，其中 $\vartheta(x)=\sum_{p\le x}\log p$，在其余位置则令其为零。扰动 $\eta$ 是有符号的。完整测度 $\mu_*=d\psi+\eta$ 为正，由所有块一次性定义，具有与原测度完全相同的支撑，且只修改素数处的权重。

在 RH 下，$\vartheta(x)-x=O(\sqrt{x}\log^2(2x))$，因为由高次幂计数可得 $\psi(x)-\vartheta(x)=O(\sqrt x\log^2(2x))$。在任意一个块的初始子段上，$g_{T,X}\,dx$ 的连续积分等于 $\sqrt X$ 乘以 $\zeta(s/W)\cos(y_0s)$ 的一个积分。其绝对值为 $O_{\mathcal E}(\sqrt X)$，这是通过关于 $s$ 分部积分并利用 $\zeta(s/W)$ 的总变差有界得到的。在该子段上，$g_{T,X}$ 的上确界和总变差都不超过 $O_{\mathcal E}((T/\sqrt X)(1+W))$。因此，通过包含两个端点项的 Stieltjes 分部积分，可将素数积分与连续积分之差控制为 $O_{\mathcal E,a,b}(T W L^2)=o(\sqrt X)$。对 $x$ 以下的二进尺度中心，将各块初始子段的界按几何级数求和，得到 $O(\sqrt x)$，从而证明第 1 项。

对于固定的 $\ell\in\mathcal E$，该块中区间 $(x,e^{\ell/T}x]$ 的连续贡献为
$$
\sqrt X\int_s^{s+\ell}\zeta(v/W)\cos(y_0v)dv .
$$
长度 $\ell$ 上的余弦积分对每个 $s$ 都为零。在积分内减去常数 $\zeta(s/W)$，再利用 $\zeta$ 的导数界，就得到 $O_{\mathcal E}(\sqrt X/W)$。该区间上的权重具有上确界和总变差 $O_{\mathcal E}(T/\sqrt X)$，因为它在 $s$ 坐标中的长度固定。对 $\vartheta(x)-x$ 使用同样的论证，可将素数积分与连续积分之差控制为 $O_{\mathcal E,a,b}(T L^2)$。除非 $|s|\le 2W+\max\mathcal E$，否则这两个增量均为零；这一条件对应的 $x$ 集合长度为 $O(XW/T)$。因此，归一化增量平方观测为
$$
\ll_{\mathcal E,a,b}\frac{1}{W}+\frac{T^2W L^4}{X}
\le L^{-4}+O_{\mathcal E,a,b}(T^{2-a}L^8)=o(L^{-1}).
$$
在 $T_n$ 处，较早的块位于高指标段之下，因为 $b/R<1$ 且 $M_T\log 2=(2+o(1))L$。较晚的块位于其上方，因为 $aR>b$。在这个指标段内，$I_{T,X}$ 及其对应的固定长度区间均不会碰到以 $X$ 为中心的块以外的任何块，因为所有支撑的相对宽度均为 $o(1)$，而不同中心以二进尺度分离。这就证明了第 2 项及其一致性。

对于读数，唯一的扰动项为 $X^{-1/2}\int w_K(T(x-X)/X)g_{T,X}(x)\,d\vartheta(x)$。背景项相消，且中心原子没有任何变化：所有保留的二进尺度中心都是高次素数幂，其权重保持不变。在核支撑上，截断函数 $\zeta(s/W)$ 等于一，因为 $K=o(W)$。取 $u=T(x-X)/X$，则在其上同时有 $s-u=O(K^2/T)$ 和 $X/x-1=O(K/T)$。$g_{T,X}$ 与核的乘积具有总变差 $O_{\phi,\mathcal E}((T/\sqrt X)\log(2K))$；这可由 $w_K,w_K'$ 的衰减，以及关于 $u$ 的振荡项的导数界得到。因此，将 $d\vartheta$ 替换为 $dx$ 后，归一化后的误差为 $O_{\phi,\mathcal E,a,b}((T/\sqrt X)L^2\log(2K))=o(1)$。在所得积分中，雅可比因子抵消了因子 $(T/\sqrt X)/\sqrt X$。将振幅 $X/x$ 替换为一，并将 $s$ 替换为 $u$，所产生的误差为 $O_{\phi,\mathcal E}((K^2/T)\log(2K))$，这是由核的 $L^1$ 界得到的。剩下的恰为
$$
\int_{\mathbb R}w_K(u)\cos(y_0u)du
=\pi\big(F_K(y_0)k(y_0)+F_K(-y_0)k(-y_0)\big).
$$
对于 $0<y_0<1$，有 $F_K(y_0)\to1$ 和 $F_K(-y_0)\to0$。在 $y_0=1$ 处，偶性给出 $F_K(1)\to1/2$，而 $F_K(-1)\to0$。这就得到第 3 项中的常数。出于与方差观测相同的几何原因，加法核不会碰到其余任何二进尺度块。所选 $j$ 的个数除以 $L$ 趋于 $(b-a)/\log2$。在关于 $\ell$ 的归一化 $L^2(dx)$ 空间的直和中，使用反三角不等式，即得方差稳定性陈述。∎

对于满足 (1) 的更大一类正测度，当各长度具有公共零点时，以下同高度断言是错误的：“沿一个无界序列，$L^{-1}\sum_{M_T<j\le (b/\log2)L}Q_T^\mu(2^j;\mathcal E)$ 趋于零，会迫使 $C_T^\mu$ 的相应归一化平方和沿该序列也趋于零。”对于从 $J_T$ 开始的一阶矩的观测平方根版本，也存在反例。

为构造该反例，从下述测度出发
$$
d\mu_0=dx+(\log2)\sum_{j\ge1}\delta_{2^j}
$$
其定义在 $[1,\infty)$ 上；在前一构造的同一批块上加上 $g_{T,X}\,dx$，对每个保留的 $T_n$ 均如此。所加的测度是有符号的，但在所有这些互不相交的块上都有 $|g_{T,X}|<1$，因此所得完整测度 $\widetilde\mu$ 为正。证明中的连续积分初始子段计算给出 $G_{\widetilde\mu}-G_{\mu_0}=O(\sqrt x)$；又有 $G_{\mu_0}=O(\log(2x))$，所以 (1) 成立。

在 $I_{T,X}$ 内，未扰动的增量只会遇到 $X$ 处的原子，对应的起点集合长度为 $O_{\mathcal E}(X/T)$。因此，在高指标段上有 $Q_T^{\mu_0}(X;\mathcal E)=O_{\mathcal E}(X^{-1})$。连续扰动的归一化增量平方满足已证明的界 $O_{\mathcal E}(W^{-1})=O(L^{-4})$。因此，由三角不等式，在 $T_n$ 处的该高指标段上一致有
$$
Q_T^{\widetilde\mu}(X;\mathcal E)
 \ll_{\mathcal E}X^{-1}+L^{-4}=o(L^{-1}).
$$
方差的平均值及方差平方根的平均值都趋于零。基准读数为零：其连续项相消，中心原子被去除，而收缩的核支撑不会碰到其余二进尺度原子。第 3 项的连续积分计算给出
$$
\frac1L\sum_{D_q(T)<j\le(b/\log2)L}
 |C_T^{\widetilde\mu}(2^j)|^q
 \longrightarrow\frac{b-a}{\log2}c(y_0)^q>0,
\qquad q=1,2,
$$
其中 $D_2=M$，$D_1=J$。所选指标段 $T^a\le X\le T^b$ 位于两个截断点之上，因为 $a>2$。因此，正测度 $\widetilde\mu$ 满足两个方差假设，但在每个矩检验中，读数的相应矩均不趋于零。

这两个构造都涉及沿特定序列 $T_n=\exp(R^n)$ 的同高度乘法观测。该序列的相邻高度比无界。实际素数上的构造证明了：在保持正性和素数支撑的重新赋权下，共振观测具有稳定性。仅在 RH 假设下，精确权重 $d\psi$ 满足重放判据所需的算术估计仍待证明。相邻高度比有界的网格定理使用了 (13) 所示的其他高度处的方差数据。这一关系是双时长弧时钟比较中公共周期歧义的频带形式 [双时长弧时钟比较](https://github.com/the-omega-institute/trureturing-books/blob/ca6cb8ae5c7e825cdb33c88432ca63b55f605929/books/omega-unification/zh/appendix-a-arc-body-taiji-subarc-clocks.md#L317)。
