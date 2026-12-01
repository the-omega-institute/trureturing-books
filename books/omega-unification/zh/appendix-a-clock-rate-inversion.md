# 由到站固有时反演钟速

本附录沿用极小圆弧体的静态钟速模型。

## 速度扫描有测量误差时，两种钟速分布能相差多远？ {#ou-lapse-speed-noise}

`ARGUED` 固定 G.10 中两条等长的 Clairaut 路线 $\Gamma_1,\Gamma_2$，以 $s$ 表示实际空间度规 $g_B$ 下的弧长，$L$ 表示共同路长。在静态度规 $g=-c^2n^2dt^2+g_B$ 中，$c$ 为光速，$n$ 是两路共用的光滑静止钟速场。固定钟速界 $0<m<M$，要求 $m\le n\le M$。沿第 $i$ 条路线，$\mu_i=(n\circ\Gamma_i)_*ds$ 给出钟速分布，即 $\mu_i(E)$ 是钟速落在 $E$ 中的路段总长。每次以恒定坐标速度 $v=ds/dt$ 行进，记 $\tau_i(v)$ 为随行钟到达终点时累计的固有时。由 $dt=ds/v$ 得到扫描读数

$$
v\tau_i(v)=\int_{[m,M]}\sqrt{\lambda^2-z}\,d\mu_i(\lambda),
\qquad z=(v/c)^2,\quad 0<v<cm.
$$

在两路角向轨迹分离的正则带内，固定长为 $B>0$ 的共同弧长区间。固定速度上限 $0<v_*<cm$，记 $q=(v_*/(cm))^2<1$。 [G.10 的常速扫描与钟速分布](appendix-a-arc-body-transport.md#ou-clairaut-proper-time-speed-sweep)

给定整数 $K\ge0$，取 $\lambda_j=m+j\Delta$，其中 $0\le j\le K+2$，$\Delta=(M-m)/(K+2)$。全 $1$ 行与 $(\lambda_j^{1-2k})_j$（$0\le k\le K$）共 $K+2$ 行、$K+3$ 列，故有非零实核向量 $d$。由首行知其正负部分质量相等，可缩放 $d=d^+-d^-$ 使 $\sum_j d_j^+=\sum_j d_j^-=1$。

取 $A=B/4$。两路在第 $j$ 个平台分别分配弧长 $b_j+A d_j^+$ 和 $b_j+A d_j^-$，其中公共长度 $b_j>0$ 与两端钟速为 $m$ 的公共短段合计 $B/4$。从 $m$ 逐级升至 $M$，每次过渡占 $B/[4(K+2)]$，最后从 $M$ 返回 $m$ 占 $B/4$。这样每条剖面恰占 $B$。

所有过渡均缩放自同一条两端平坦的光滑单调曲线 $\theta:[0,1]\to[0,1]$，从 $0$ 升至 $1$。每次上升的高度为 $\Delta$，整段回落的高度为 $M-m$，故两种过渡的弧长导数绝对值均至多为 $4(M-m)\|\theta'\|_\infty/B$。沿用 G.10 的光滑延拓，记两条钟速剖面为 $h_i(s)$，并在所选区间外取值 $m$。在正则带内，两路弧长是经向坐标 $u$ 的同一光滑函数 $s(u)$。记角位置为 $\omega$，用支撑互不相交、在各自轨迹上取 $1$ 的固定角向截断函数 $0\le\chi_i\le1$，令 $n_K=m+\sum_{i=1}^2\chi_i(\omega)[h_i(s(u))-m]$，带外令 $n_K=m$。这样每个 $K$ 都得到两路共用的光滑场 $m\le n_K\le M$。因 $s(u)$ 和截断函数在固定正则带上导数有界，$\|\nabla_{g_B}n_K\|_\infty$ 有与 $K$ 无关的上界。

两路的过渡段、公共平台长度和端段对分布的贡献相消，故 $\mu_1-\mu_2=A\sum_j d_j\delta_{\lambda_j}$。以 $|\lambda-\lambda'|$ 为搬运代价，比较概率分布 $\mu_i/L$ 的一阶 Wasserstein 距离 $W_1$。到集合 $\{\lambda_j:d_j>0\}$ 的距离是 $1$-Lipschitz 函数，在正质量差处为零，在负质量差处至少为 $\Delta$。两分布对此函数的积分差的绝对值给出 $W_1(\mu_1/L,\mu_2/L)\ge A\Delta/L$。

矩阵各行使两路积分的泰勒项在 $0\le k\le K$ 时逐项相消。记核 $\lambda\sqrt{1-z/\lambda^2}$ 略去这些项后的余项为 $R_K(\lambda,z)$。$\sqrt{1-x}$ 的非常数系数全为负，由 $x\uparrow1$ 知其绝对值之和为 $1$。于是对每个 $0<v\le v_*$ 都有

$$
0\le -R_K(\lambda,z)\le\lambda(z/\lambda^2)^{K+1}\le m q^{K+1}.
$$

正负两部分的质量各为 $A$，各自的余项积分都落在 $[-Amq^{K+1},0]$ 内。因此读数差 $D_K=\sup_{0<v\le v_*}|v\tau_1(v)-v\tau_2(v)|\le Amq^{K+1}$。

在绝对误差限 $Amq^{K+1}/2$ 下，两条扫描曲线的逐点中值与两种分布都相容。由三角不等式，从这条中值曲线重建的分布至少与其中一种相距 $A\Delta/(2L)$（按 $W_1$ 计）。

分布间距的下界按 $1/(K+2)$ 衰减，而对每个 $\alpha>0$，$D_K^\alpha$ 的上界都指数衰减。即使固定上述空间梯度界，任何有限常数 $C$ 都不能在这类场上给出一致的 Hölder 估计 $W_1(\mu_1/L,\mu_2/L)\le C D_K^\alpha$，其中 $\alpha=1$ 即 Lipschitz 情形。

## 固定亚临界速度窗上，钟速分布的恢复精度 {#ou-lapse-speed-log-stability}

`ARGUED` 在上述静态度规中，以恒定坐标速度 $v$ 行完长为 $L$ 的路线。令 $P_i=\mu_i/L$，则 $P_i(E)$ 是钟速落在 $E$ 中的路段所占的弧长比例。固定 $0<m<M$ 和 $I=[z_0,z_1]$，其中 $0\le z_0<z_1<m^2$。把整个窗口上的到达读数除以路长，得到

$$
s_i(z)=\frac{v\tau_i(v)}{L}=\int_{[m,M]}\sqrt{\lambda^2-z}\,dP_i(\lambda),
\qquad z=(v/c)^2,\qquad \delta=\sup_{z\in I}|s_1(z)-s_2(z)|.
$$

若窗口含零，$s_i(0)$ 取正速度趋于零的极限。取 $C_0=2M$。存在仅依赖钟速界和窗口的常数 $C$，使得对充分小的 $\delta>0$，有

$$
W_1(P_1,P_2)\le \frac{C}{\log(C_0/\delta)}.
$$

当 $\delta=0$ 时，两分布相等。这个结论适用于 $[m,M]$ 上任意两种概率测度。反向遍历同一钟速剖面会保持每种钟速所占的弧长，从而保持所有到达读数。两路在途中仍可以有不同的累计固有时。[G.10 的等分布路线](appendix-a-arc-body-transport.md#ou-clairaut-proper-time-speed-sweep)

先令 $t=z-z_0$、$\lambda'=\sqrt{\lambda^2-z_0}$，把两测度沿此映射推前。核变成 $\sqrt{(\lambda')^2-t}$，窗口变成 $[0,z_1-z_0]$，钟速界变成 $\sqrt{m^2-z_0}$ 和 $\sqrt{M^2-z_0}$。返回原钟速的映射 $r\mapsto\sqrt{r^2+z_0}$ 导数至多为 $1$，故将任一耦合推回时，其搬运代价至多与原来相等。以下用 $m,M,z_1$ 表示变换后的两界与窗宽，并保留原先的 $C_0$。记 $\eta=\delta/C_0$。

**从实区间到复圆盘。** 取 $F=s_1-s_2$、$R=m^2/2$ 和 $b=\min(z_1,m^2/16)>0$。在 $|z|<m^2$ 内，取在零点为正的平方根分支，其幂级数在每个紧子圆盘上对 $\lambda$ 一致收敛。故 $F$ 解析，且在 $|z|\le R$ 上有 $|F(z)|\le 2\sqrt{M^2+R}$。在 $x_j=jb/N$（$0\le j\le N$，$N\ge1$）处作拉格朗日插值 $p_N$。对 $|z|\le b$，第 $j$ 个基多项式 $\ell_j$ 的分子各因子至多为 $2b$（按绝对值计），分母绝对值是 $(b/N)^N j!(N-j)!$。由 $N!\ge(N/e)^N$ 得

$$
\sum_{j=0}^N|\ell_j(z)|\le (2N)^N\sum_{j=0}^N\frac{1}{j!(N-j)!}
=\frac{(4N)^N}{N!}\le(4e)^N,\qquad |p_N(z)|\le\delta(4e)^N.
$$

在 $|\zeta|=R$ 上，插值余项的围道积分为

$$
F(z)-p_N(z)=\frac{1}{2\pi i}\oint_{|\zeta|=R}
\frac{F(\zeta)}{\zeta-z}\prod_{j=0}^N\frac{z-x_j}{\zeta-x_j}\,d\zeta .
$$

每个分子因子的模至多为 $2b$，每个分母因子的模至少为 $R-b$，且 $|\zeta-z|\ge R-b$。故余项至多为 $C\rho^{N+1}$，其中 $\rho=2b/(R-b)\le2/7$。取 $N=\lfloor\log(1/\eta)/(2\log(4e))\rfloor$，插值部分至多为 $C_0\eta^{1/2}$。取 $\gamma=\min\{1/2,\log(1/\rho)/(2\log(4e))\}>0$，便有 $\sup_{|z|\le b}|F(z)|\le C\eta^\gamma$，亦即至多为常数乘以 $\delta^\gamma$。

**从泰勒系数到搬运距离。** 写 $x=\lambda^{-2}$、$J=[M^{-2},m^{-2}]$，令 $\nu=(\lambda\mapsto\lambda^{-2})_*(\lambda\,d(P_1-P_2))$。$F$ 的 $z^k$ 系数是 $(-1)^k\binom{1/2}{k}\int_J x^k\,d\nu$。二项式系数的绝对值始于 $1$，第一次乘以 $1/2$，从第 $k$ 项到第 $k+1$ 项（$k\ge1$）乘以 $(k-1/2)/(k+1)\ge1/4$，故第 $k$ 项至少为 $4^{-k}$。在半径 $b$ 上作柯西估计，得到

$$
\left|\int_J x^k\,d\nu\right|\le C\eta^\gamma(4/b)^k,\qquad k\ge0.
$$

取 $1$-Lipschitz 函数 $h$，减去常数使 $h(m)=0$。令 $g(x)=\sqrt{x}\,h(x^{-1/2})$，则 $\int h\,d(P_1-P_2)=\int_J g\,d\nu$。因 $|h|\le M-m$，且 $\sqrt{x}$ 和 $x^{-1/2}$ 在 $J$ 上导数有界，$g$ 的上确界范数与 Lipschitz 常数都有与 $h$ 无关的界。用仿射映射 $u:J\to[-1,1]$ 将两端点依次对应，令 $u(x)=\cos\theta$。所得偶周期函数与次数至多为 $K$ 的归一化偶 Jackson 核卷积后成为余弦多项式，亦即 $x$ 的多项式 $p$。卷积误差至多为该周期函数的 Lipschitz 常数乘以核的一阶绝对矩，故 $\|g-p\|_{\infty,J}\le C/K$。[第 3.2 节的 Jackson 核一阶绝对矩](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)

写 $p(x)=\sum_{j=0}^K p_jx^j=\sum_{k=0}^K a_k T_k(u(x))$。由余弦正交性，$|a_k|\le2\|p\|_{\infty,J}\le C$。令 $t=\max(1,4/b)$，在单项式系数上用范数 $\|p\|_t=\sum_j|p_j|t^j$。系数相乘的卷积公式给出 $\|pq\|_t\le\|p\|_t\|q\|_t$。取 $D=\|u\|_t$ 和 $A=2D+1>1$。从 $T_0=1,T_1=u$ 起，由 $T_{k+1}=2uT_k-T_{k-1}$ 归纳得 $\|T_k(u)\|_t\le A^k$，因为 $2D+A^{-1}\le A$。求几何级数即得 $\sum_j|p_j|t^j\le CA^K$。

由 $\|\nu\|_{\rm TV}\le2M$ 控制 $g-p$ 的积分，再用矩估计控制 $p$ 的积分。对 $h$ 取上确界，$W_1$ 的对偶公式给出

$$
W_1(P_1,P_2)\le C/K+C\eta^\gamma A^K.
$$

取 $K=\lfloor\gamma\log(1/\eta)/(2\log A)\rfloor$，第二项至多为 $C\eta^{\gamma/2}$，即得所述对数上界。当 $\delta=0$ 时，解析函数 $F$ 在区间上为零，故全部泰勒系数为零。此时每个 $p$ 的积分都为零，令 $K\to\infty$ 即得 $W_1=0$。

回到原来的钟速界和窗口。若整个窗口上 $v\tau(v)$ 的确定性测量误差至多为 $\varepsilon$，将原始数据除以 $L$。$[m,M]$ 上的概率测度族弱紧，核在钟速与扫描参数的紧矩形上联合连续，故测度的弱收敛给出扫描曲线的一致收敛。因此有一个概率测度使其扫描曲线到数据的上确界距离最小。真实分布的曲线到数据至多相距 $\varepsilon/L$，由三角不等式，最近曲线与真实曲线之间有 $\delta\le2\varepsilon/L$。

在上一节的光滑路线例子中取 $v_*=c\sqrt{z_1}$、$q=z_1/m^2<1$。将扫描限制到 $[z_0,z_1]$ 后，原始读数差仍至多为 $C_1q^{k+1}$，分布间距仍至少为 $c_1/(k+2)$。取使 $C_1q^{k+1}\le2\varepsilon$ 的最小非负整数 $k$。两条曲线的逐点均值与两种分布都相容，故对其中一种分布，恢复误差至少为 $c_1/[2(k+2)]$。当 $\varepsilon$ 趋于零时，$k$ 与 $\log(C_1/(2\varepsilon))$ 同阶。于是固定钟速界、路长和正宽度的亚临界窗口后，连续扫描在确定性一致误差下恢复弧长分布的最优最坏误差恰为对数倒数阶。[速度扫描的下界例子](#ou-lapse-speed-noise)

## 钟速至多取 $r$ 个值时，需要测几个速度？ {#ou-lapse-finite-speed-sparse-rates}

`ARGUED` 固定整数 $r\ge1$、钟速界 $0<m<M$ 和已知路长 $L>0$。设钟速的弧长分布 $\mu$ 总质量为 $L$，且 $P=\mu/L$ 支撑在 $[m,M]$ 内至多 $r$ 个未知钟速上。任选 $2r-1$ 个互异的恒定坐标速度 $0<v_j<cm$，精确的 Clairaut 终点读数 $v_j\tau(v_j)$ 就唯一确定 $P$ 的支撑和权重。路长提供归一化条件 $\int 1\,dP=1$，每个速度再给出一条方程

$$
\frac{v_j\tau(v_j)}{L}=\int_{[m,M]}\sqrt{\lambda^2-z_j}\,dP(\lambda),\qquad z_j=(v_j/c)^2.
$$

令 $x=\lambda^2$，取 $f_0=1$、$f_j(x)=\sqrt{x-z_j}$。在 $x>\max_j z_j$ 上考察每个前缀的 Wronskian，函数按列排列。沿常数列展开，从第 $\ell$ 阶导数行提出非零下降阶乘 $a_\ell=\prod_{h=0}^{\ell-1}(1/2-h)$，从第 $j$ 列提出 $(x-z_j)^{-1/2}$。令 $t_j=(x-z_j)^{-1}$，余下矩阵的元素为 $t_j^{\ell-1}$，故

$$
W(f_0,\ldots,f_k)=
\left(\prod_{\ell=1}^k a_\ell\right)\left(\prod_{j=1}^k(x-z_j)^{-1/2}\right)
\prod_{1\le i<j\le k}(t_j-t_i)\ne0 .
$$

其中 $W(f_0)=1$，Vandermonde 乘积非零是因为各 $z_j$ 互异。由第 10 章的罗尔定理论证，前 $s$ 个函数的任何非平凡线性组合至多有 $s-1$ 个互异零点。每步先将各函数除以首函数，再求导。归一化保持各前缀的 Wronskian 非零，沿归一化后的常数列展开便得到导函数组的相应 Wronskian。罗尔定理遂逐阶给出零点上界。[第 10.2.2 节的有限混合分布证明](ch10-regge-gravity-and-spin2.md#sec-ch10-conformal-shear)

若两个候选分布的读数相同，将其差沿 $\lambda\mapsto x$ 推前。若差非零，其支撑有 $s\le2r$ 个节点 $x_i$。取前 $s$ 行方程（含质量行），矩阵 $(f_j(x_i))_{0\le j<s,\,1\le i\le s}$ 可逆，否则各行的某个非平凡线性组合会在全部 $s$ 个节点为零。因此差的所有权重都为零，矛盾。

少测一次就可能有歧义。固定任意 $2r-2$ 个互异亚临界正速度，任选 $m<\lambda_1<\cdots<\lambda_{2r}<M$。在 $x_i=\lambda_i^2$ 上取质量行和全部读数行。删去矩阵的第 $i$ 列，记所得行列式为 $D_i$。各 $D_i$ 都是同一个行列式函数在严格递增的 $2r-1$ 元组上的取值。该函数连续，由零点上界知它处处非零，而有序元组的区域连通，故各 $D_i$ 同号。按余子式展开，$d_i=(-1)^iD_i$ 构成核向量，正负交替，各占 $r$ 个节点。质量行保证正负部分总质量相等。分别归一化回到钟速 $\lambda_i$ 上，即得读数相同、支撑互不相交的两个 $r$ 原子概率分布。$r=1$ 时只剩质量行，任意两个不同的单原子分布都满足它。

在 G.10 的两条分离轨迹上，可用同一个光滑钟速场实现这对平台分布。两路均从 $m$ 出发，依次经过全部 $\lambda_i$ 再回到 $m$，对应过渡段的弧长固定、剖面相同、两端各阶导数为零。给每路留出相同的平台总弧长 $A>0$，按各自的概率权重分配，未用钟速的平台长度取零。过渡段沿弧长平移保持其分布，两路其余部分均取 $m$。用 G.10 的角向截断延拓后，完整弧长分布为 $\mu_i=\beta+A P_i$，其中 $\beta$ 是过渡段与其余路段的共同分布。扣除已知的 $\beta$ 对读数的贡献并除以 $A$，就得到上述有限支撑问题。非恒定的连续钟速在过渡中经过一整段中间值，每个开子区间都占有正弧长。这里的采样数针对精确读数，上一节的对数误差界适用于带噪的连续速度窗。[G.10 的共用场构造](appendix-a-arc-body-transport.md#ou-clairaut-proper-time-speed-sweep)

## 钟速可以任意接近时，有限次测量能把分布确定到什么精度？ {#ou-lapse-sparse-speed-noise}

`ARGUED` 固定钟速界 $0<m<M$、整数 $r\ge1$ 和 $n=2r-1$ 个互异的恒定坐标速度 $0<v_i<cm$。设 $P,Q$ 是 $[m,M]$ 上各至多取 $r$ 个钟速的概率分布。用已知路长 $L>0$ 归一化，记固有时读数及其最大差为

$$
S_i(P)=\frac{v_i\tau_P(v_i)}{L}=\int\sqrt{\lambda^2-z_i}\,dP(\lambda),
\qquad z_i=(v_i/c)^2,\qquad \delta=\max_{1\le i\le n}|S_i(P)-S_i(Q)|.
$$

则 $W_1(P,Q)\le C\delta^{1/n}$。常数只依赖 $m,M,r$ 和固定的 $z_i$，同一估计覆盖任意接近的钟速和任意小的权重。若每个归一化读数的确定性误差至多为 $\varepsilon$，则当 $\varepsilon\downarrow0$ 时，最优的最坏情形 $W_1$ 恢复误差为 $\Theta(\varepsilon^{1/n})$。

**节点合并时的上界。** 令 $I=[m^2,M^2]$，将 $P-Q$ 沿 $x=\lambda^2$ 推前为 $\nu$。由质量相等，$W_1$ 对偶公式中的任意 $1$-Lipschitz 函数 $u$ 都可取 $u(m)=0$。令 $g(x)=u(\sqrt{x})$，在 $I$ 两侧分别用相应端点值作常数延拓。这样 $\|g\|_\infty\le M-m$，且 $\operatorname{Lip}(g)\le1/(2m)$。取支撑在 $[-1,1]$ 上、积分为一的光滑非负函数 $\rho$，令 $g_\eta=g*\rho_\eta$，其中 $\rho_\eta(t)=\eta^{-1}\rho(t/\eta)$，$0<\eta\le1$。卷积只平均距离至多 $\eta$ 的值，故 $\|g-g_\eta\|_\infty\le C\eta$。对 $k\ge1$，在导数卷积中用 $g(x-t)-g(x)$ 替换 $g(x-t)$，因为 $\int\rho_\eta^{(k)}=0$。由 Lipschitz 界得到 $\|g_\eta^{(k)}\|_\infty\le C_k\eta^{1-k}$。

若 $\nu\ne0$，将它的 $s\le 2r$ 个节点排为 $x_1<\cdots<x_s$。沿用 $f_0=1$、$f_j(x)=\sqrt{x-z_j}$，在这些节点上用 $p=\sum_{j=0}^{s-1}a_j f_j$ 插值 $g_\eta$。将条件写成前缀差商方程

$$
D_{kj}=[x_1,\ldots,x_{k+1}]f_j,\qquad
b_k=[x_1,\ldots,x_{k+1}]g_\eta,\qquad Da=b
\quad(0\le k,j<s).
$$

$k$ 阶差商等于 $F^{(k)}(\sum_{\ell=1}^{k+1}t_\ell x_\ell)$ 在标准重心单纯形上的积分，其中 $F$ 为取差商的函数，积分测度的总质量为 $1/k!$。因此 $D$ 连续延伸到 $I$ 内所有弱递增节点组，包括重合节点。对 $F=\sum_j a_j f_j$，$Da=0$ 表示其 Newton 插值多项式的系数全为零。由 Newton 形式的 Hermite 插值，这等价于每个重复 $d$ 次的节点处 $F,F',\ldots,F^{(d-1)}$ 全为零。

前一小节已算出各前缀的 Wronskian 处处非零。每步除以处处非零的首函数保留零点重数，求导后其余函数的各前缀 Wronskian 仍非零。若原组合有 $s$ 个按重数计的零点，则归一化后的导数在每个 $d$ 重零点至少保留 $d-1$ 重，并在相邻不同零点之间至少再有一个零点。若该导数恒为零，则归一化后的组合是常数，有一个零点便恒为零。归纳到单个处处非零的函数，便知前 $s$ 个函数的非平凡组合至多有 $s-1$ 个按重数计的零点。因此 $D$ 在弱递增节点组构成的整个紧集上可逆，$\|D^{-1}\|$ 一致有界，对有限多个 $s\le2r$ 可取同一上界。

零阶项 $b_0$ 一致有界，其余差商满足 $|b_k|\le\|g_\eta^{(k)}\|_\infty/k!$，故 $\max_j|a_j|\le C\eta^{-(n-1)}$。在 $\nu$ 的支撑上有 $p=g_\eta$，质量项满足 $\int f_0\,d\nu=0$，各探针满足 $|\int f_j\,d\nu|\le\delta$，于是

$$
\left|\int u\,d(P-Q)\right|
\le 2\|g-g_\eta\|_\infty+\left|\int p\,d\nu\right|
\le C\bigl(\eta+\delta\,\eta^{-(n-1)}\bigr).
$$

对 $u$ 取上确界。当 $0<\delta\le1$ 时取 $\eta=\delta^{1/n}$，当 $\delta=0$ 时令 $\eta\downarrow0$。对 $\delta>1$ 用 $W_1\le M-m$ 即可。$r=1$ 时系数界与 $\eta$ 无关，一次读数给出 Lipschitz 估计。

**达到误差阶的一对分布。** 固定 $\lambda_0=(m+M)/2$，取充分小的 $h>0$，使 $\lambda_j=\lambda_0+jh$（$0\le j\le n$）均在 $[m,M]$ 内。在 $\lambda_j$ 处放置有符号权重 $(-1)^j\binom nj/2^{n-1}$，以 $P_+,P_-$ 表示所得测度的正、负部分。偶数项和奇数项的二项式系数之和各为 $2^{n-1}$，故两者各是恰有 $r$ 个原子的概率分布。任何耦合都须把质量移动至少 $h$，故 $W_1(P_+,P_-)\ge h$。令 $K_i(\lambda)=\sqrt{\lambda^2-z_i}$。两读数之差在符号和因子 $2^{1-n}$ 之外，正是 $K_i$ 的 $n$ 阶向前差分。反复用微积分基本定理得

$$
|\Delta_h^n K_i(\lambda_0)|=
\left|\int_{[0,h]^n} K_i^{(n)}(\lambda_0+t_1+\cdots+t_n)\,dt_1\cdots dt_n\right|
\le h^n\|K_i^{(n)}\|_{\infty,[m,M]} .
$$

所有固定探针都满足 $z_i<m^2$，故存在固定 $B>0$ 使最大读数差至多为 $Bh^n$。对充分小的 $\varepsilon>0$ 取 $h=(2\varepsilon/B)^{1/n}$。两个读数向量的中点与任一真值都相差至多 $\varepsilon$，而对同一个估计，由三角不等式，至少有一侧的 $W_1$ 误差达到 $h/2$。反过来，允许重合钟速和零权重时，$[m,M]^r$ 与概率权重单纯形的乘积紧致，读数向量随参数连续。故在此类中可取读数向量与观测的最大范数距离最小的分布。它的各读数与真值之差至多为 $2\varepsilon$，上界给出恢复误差至多 $C(2\varepsilon)^{1/n}$。

在光滑路线模型 $\mu=\beta+AP$ 中，上述两界针对平台分布 $P$。应从每个原始读数 $v_i\tau(v_i)$ 扣除已知背景 $\int K_i\,d\beta$，再除以平台总弧长 $A$。对下界中的每一对，令两条剖面依次经过全部 $\lambda_j$，共用相同的过渡段、其余背景和平台总弧长，平台长度分别按 $P_+$ 与 $P_-$ 分配。若允许任意钟速分布，并测量有正宽度的整个亚临界速度窗，前文得到的最优误差阶为对数的倒数。[连续速度窗的误差界](#ou-lapse-speed-log-stability)

## 固定次数的终点读钟能分辨多细的沿途次序？ {#ou-lapse-finite-budget-order}

`ARGUED` 常速扫描给出钟速落在任一指定范围内的总弧长。在给定的静态度规 $g=-c^2n^2dt^2+g_B$ 中，若还要确定这些钟速出现在哪里，就沿标有弧长 $s\in[0,L]$ 的路线反复走，每次出发时把随行钟调零。
在两条路线轨迹分离的光滑带内固定闭区间 $J\subset(0,L)$，长度为 $B>0$。沿线剖面 $N(s)=n(\Gamma(s))$ 满足 $0<m\le N\le M$、$m<M$、$\operatorname{Lip}(N)\le K$，其中 $K>0$，在 $J$ 外取已知背景值 $m$。
预先选定与 $N$ 无关的 $q\ge1$ 个慢度 $p_j=dt/ds>1/(cm)$，使各次坐标历时同为 $\int_0^L p_j\,ds=T$。每次在终点精确读取固有时 $\tau_N(p)=\int_0^L F(N(s),p(s))\,ds$，其中 $F(n,p)=\sqrt{n^2p^2-c^{-2}}$。[G.10 的沿途调速实验](appendix-a-arc-body-transport.md#ou-clairaut-ordered-lapse)

**读数相同而峰位不同。** 把 $J$ 等分成 $q+1$ 格，格宽 $\ell=B/(q+1)$，中点为 $s_i$。固定光滑函数 $\beta$，支撑在 $[-1/8,1/8]$ 内，满足 $0\le\beta\le1$、$\beta(0)=1$，记 $D=\|\beta'\|_\infty$。对于 $x\in\partial[-1,1]^{q+1}$，令

$$
A=\min\{M-m,K\ell/D\},\qquad
N_x(s)=m+A\sum_{i=1}^{q+1}\beta\!\left((s-s_i)/\ell-x_i/4\right).
$$

每个峰只在本格内平移，离格边至少还有 $\ell/8$。因此 $N_x$ 光滑，沿弧长的斜率绝对值至多为 $AD/\ell\le K$。平移保持每格的钟速弧长分布，故所有 $x$ 在每个容许常速下给出相同的读数。
令 $Y(x)=(\tau_{N_x}(p_j))_{j=1}^q$。被积函数随 $x$ 连续，且以可积的 $Mp_j$ 为上界，所以 $Y$ 连续。径向投影给出立方体边界到 $S^q$ 的同胚，把对径点映成对径点。由 Borsuk–Ulam 定理，连续映射 $S^q\to\mathbb R^q$ 在某对对径点取值相等，故存在 $x$ 使 $Y(x)=Y(-x)$。[K. Borsuk，*Drei Sätze über die n-dimensionale euklidische Sphäre*（1933），第 177–190 页](https://doi.org/10.4064/fm-20-1-177-190)

该 $x$ 至少有一个坐标满足 $|x_i|=1$。在 $s_i-\ell/4$ 和 $s_i+\ell/4$ 两处，一条剖面依次取 $m,m+A$，另一条次序相反，故 $\|N_x-N_{-x}\|_{\infty,J}=A$。由三角不等式，即使附上全部常速扫描读数，同一个估计在其中一条剖面上的一致误差也至少为 $A/2$。
在带内用 G.10 的共同坐标 $s(u)$，分别将 $N_x-m$、$N_{-x}-m$ 乘以两条轨迹各自的光滑角向截断函数，再加回背景 $m$。两截断函数支撑不交，在各自轨迹上等于一，所得同一光滑静态场便在两路上实现这对剖面。

**用同一只钟定位。** 给定 $q\ge3$，把 $J$ 等分成 $k=\lfloor(q-1)/2\rfloor$ 格，格宽 $\ell'=B/k$，中点为 $z_i$。用 $p_0=T/L$ 作一次基准测量，再以 $p_0\pm d_i$ 在每格各测两次。取 $r=\ell'/2$，令 $d_i(s)=\kappa r\psi((s-z_i)/r)$，其中 $\psi$ 光滑，支撑紧含于 $(-1,1)$，满足 $\int\psi=0$、$\int\psi^2=1$。
零均值使这 $1+2k\le q$ 次测量都在坐标时刻 $T$ 抵达。固定 $p_*\in(1/(cm),p_0)$ 和纵向坐标加速度上限 $a_{\max}>0$。取 $\kappa>0$ 使 $\kappa B\|\psi\|_\infty/2\le p_0-p_*$ 且 $\kappa\|\psi'\|_\infty\le a_{\max}p_*^3$，则所有慢度均落在 $[p_*,2p_0-p_*]$，且 $|dv/dt|=|p'|/p^3\le a_{\max}$。同一组 $p_*,\kappa,\psi$ 对所有预算通用。

记 $\Delta_i=2\tau_N(p_0)-\tau_N(p_0+d_i)-\tau_N(p_0-d_i)$，$I_i=[z_i-r,z_i+r]$。在 $I_i$ 内用常数 $n$ 代替真实钟速，得到可预先计算的标定读数 $H_i(n)$。对慢度变量连用两次微积分基本定理，得到精确公式

$$
\begin{aligned}
W_i(n,s)&=d_i(s)^2\int_{-1}^{1}(1-|t|)\,[-F_{pp}(n,p_0+t d_i(s))]\,dt,\\
H_i(n)&=\int_{I_i}W_i(n,s)\,ds,\qquad \Delta_i=\int_{I_i}W_i(N(s),s)\,ds .
\end{aligned}
$$

这里 $-F_{pp}(n,p)=c^{-2}/[n(p^2-c^{-2}/n^2)^{3/2}]$ 为正，分母随 $n$ 严格递增。事实上，导数 $\partial_n(-F_{pp})=-c^{-2}n(n^2p^2+2c^{-2})/(n^2p^2-c^{-2})^{5/2}$ 在上述紧致类时范围内的最大值严格小于零。三角权重非负，且 $d_i$ 在一个开区间上非零，故 $H_i$ 连续且严格递减。于是 $H_i(\max_{I_i}N)\le\Delta_i\le H_i(\min_{I_i}N)$，反演值 $H_i^{-1}(\Delta_i)$ 落在该格的钟速范围内。

在每个 $s\in J$ 取最近中点的反演值作为 $\widehat N(s)$。从 $s$ 到该格内任一点的距离至多为 $\ell'$，故 $\|\widehat N-N\|_{\infty,J}\le\min\{M-m,KB/k\}$。结合 $A/2$ 的下界，$q\ge3$ 次预定的精确读数所能达到的最优最坏情形一致误差为 $\Theta(\min\{M-m,KB/q\})$，比较常数与 $q$ 无关。

## 终点读钟有误差时，沿途次序还能分辨多细？ {#ou-lapse-noisy-budget-order}

`ARGUED` 在一小段路上放慢速度，再在已知钟速的路段补回同样的坐标时间。把这两处的调速方向都反过来再走一次，两次终点读数之差便可用来估计第一段的钟速。调速段越短，定位越精细，但给定的加速度上限也使读数之差对钟速越来越不敏感。

沿用长为 $L$ 的路线和长为 $B>0$ 的闭区间 $J$。剖面 $N$ 取值于 $[m,M]$，其中 $0<m<M$，满足 $\operatorname{Lip}(N)\le K$（$K>0$），且在 $J$ 外恒为 $m$。固定参照点 $y$ 和半径 $\rho>0$，使 $[y-\rho,y+\rho]\subset(0,L)\setminus J$。把慢度限于固定区间 $[p_-,p_+]$，即坐标速度 $v=1/p$ 限于 $[1/p_+,1/p_-]$。设 $p_-<p_0=T/L<p_+$，且 $mp_->\sqrt{2}/c$。每次所用的慢度 $p$ 绝对连续，满足 $\int_0^L p\,ds=T$，纵向坐标加速度几乎处处满足 $|dv/dt|=|p'|/p^3\le A$，其中 $A>0$ 固定。

预先选定 $q\ge3$ 个控制，第 $j$ 次观测为 $\tau_N(p_j)+e_j$，其中 $|e_j|\le\varepsilon$。对所有容许剖面和误差取最坏情形，再对控制的选择和由读数构造的估计取下确界，记所得的 $J$ 上一致误差为 $R(q,\varepsilon)$。固定上述模型参数后，对一切 $q\ge3$ 和充分小的 $\varepsilon\ge0$ 都有

$$
R(q,\varepsilon)\asymp\max\{q^{-1},\varepsilon^{1/3}\},
\qquad R(q,\varepsilon)\le M-m .
$$

比较常数和噪声阈值可依赖路线、参照区间、钟速与慢度范围、$p_0,c,K,A$，均与 $q,\varepsilon$ 无关。

**用已知背景标定一对读数。** 取光滑非负函数 $\psi$，支撑紧含于 $(-1,1)$，且 $P=\int_{-1}^1\psi(u)\,du>0$。对 $0<r\le\rho$ 记 $I_z=[z-r,z+r]$。取中点 $x$ 使 $I_x\subset J$，则 $I_x$ 与 $I_y$ 不交。令

$$
d_z(s)=\kappa r\psi((s-z)/r),\qquad
p^{\pm}(s)=p_0\pm(d_x(s)-d_y(s)).
$$

两处凸起的积分同为 $\kappa r^2P$，故两次都在 $T$ 抵达。固定 $\kappa>0$ 使 $\kappa\rho\|\psi\|_\infty\le\min\{p_0-p_-,p_+-p_0\}$ 且 $\kappa\|\psi'\|_\infty\le A p_-^3$。由于两处支撑不交，这组控制对所有这样的 $x,r$ 都满足慢度和加速度限制。

记 $G(n,d)=F(n,p_0+d)-F(n,p_0-d)$，其中 $F(n,p)=\sqrt{n^2p^2-c^{-2}}$ 是终点读数 $\tau_N(p)=\int_0^L F(N(s),p(s))\,ds$ 的核。用常值钟速 $n$ 标定目标区间，得到 $H_r(n)=\int_{I_x}G(n,d_x(s))\,ds$。平移保持该积分，参照区间对原始读数之差的贡献便是 $-H_r(m)$。用 $H_r(m)$ 校正这个差值，恰好得到

$$
\Delta_x=\tau_N(p^+)-\tau_N(p^-)+H_r(m)
=\int_{I_x}G(N(s),d_x(s))\,ds .
$$

在紧矩形 $[m,M]\times[p_-,p_+]$ 上，混合偏导数满足

$$
F_{np}(n,p)=\frac{np(n^2p^2-2c^{-2})}{(n^2p^2-c^{-2})^{3/2}},
\qquad 0<\lambda\le F_{np}(n,p)\le\Lambda .
$$

正下界来自 $mp_->\sqrt{2}/c$。对 $d=d_x(s)\ge0$，有 $\partial_n G(n,d)=\int_{p_0-d}^{p_0+d}F_{np}(n,p)\,dp\ge2\lambda d$，于是 $H_r'(n)\ge 2\lambda\kappa P r^2$。逐点单调性给出 $H_r(\min_{I_x}N)\le\Delta_x\le H_r(\max_{I_x}N)$，精确反演值便落在局部钟速范围内。

两次原始读数各有至多 $\varepsilon$ 的误差，加回背景后的差值与 $\Delta_x$ 至多相差 $2\varepsilon$。先把这个观测值截到 $[H_r(m),H_r(M)]$ 内，再用 $H_r^{-1}$ 反演，记结果为 $\widehat n_x$。截断只会缩短到真值的距离，而 $I_x$ 上的钟速与 $N(x)$ 至多相差 $Kr$，故

$$
|\widehat n_x-N(x)|\le Kr+\frac{\varepsilon}{\lambda\kappa P r^2}.
$$

当 $\varepsilon>0$ 时，固定 $b>0$，取 $r=b\varepsilon^{1/3}$。令噪声足够小，使 $r\le\min\{\rho,B/4\}$。把 $J$ 等分成 $k=\min\{\lfloor q/2\rfloor,\lfloor B/(2r)\rfloor\}$ 格，在各格中点各用上述一对控制。每格都容得下 $I_x$，且 $1\le k$、$2k\le q$。余下次数可用基准慢度 $p_0$。在 $J$ 上取最近中点的估计值，至多再增加 $KB/(2k)$ 的误差。因 $B/k\le C\max\{B/q,r\}$，便得到所求上界。反演值总在 $[m,M]$ 内，一致误差自然至多为 $M-m$。当 $\varepsilon=0$ 时，前节的精确读数构造已给出同阶上界，只需缩小其中的调速幅度，使之落在此处的固定慢度带内。

**把同一个峰移到相邻路段。** 在 $J$ 内取相邻的两个长为 $r$ 的区间，内部不交，设前一段的左端为 $s_0$。固定支撑紧含于 $(0,1)$ 的光滑非负函数 $\beta$，其最大值为一。令 $h(s)=a\beta((s-s_0)/r)$，其中 $a=\alpha r$，固定 $\alpha>0$ 使 $\alpha\|\beta'\|_\infty\le K$。对充分小的 $r$ 有 $a\le M-m$。两条容许剖面 $N_1(s)=m+h(s)$ 和 $N_2(s)=m+h(s-r)$ 有相同的钟速弧长分布，而 $\|N_1-N_2\|_{\infty,J}=a$。

对任一容许控制 $p$，先从两次积分中各减去共同背景 $\tau_m(p)$。令 $D(h,p)=F(m+h,p)-F(m,p)$，再按平移配对，得到

$$
\tau_{N_1}(p)-\tau_{N_2}(p)
=\int_{s_0}^{s_0+r}
\bigl[D(h(s),p(s))-D(h(s),p(s+r))\bigr]\,ds .
$$

由混合偏导数的上界，$|\partial_p D(h,p)|\le\Lambda h$。加速度限制给出 $|p'|\le A p_+^3$，故两处慢度至多相差 $A p_+^3 r$。在长为 $r$ 的支撑区间上积分，每个控制都满足 $|\tau_{N_1}(p)-\tau_{N_2}(p)|\le\Lambda A p_+^3 a r^2=C r^3$，其中 $C=\Lambda A p_+^3\alpha$ 与读数次数无关。

给定充分小的 $\varepsilon>0$，取 $r=(2\varepsilon/C)^{1/3}$。两个精确读数向量的逐坐标中点与任一向量都相差至多 $\varepsilon$。从同一观测值作估计，在其中一条剖面上的一致误差至少为 $a/2$。另一方面，零误差也是容许的，前节的 Borsuk–Ulam 构造对这里每组预定控制仍给出同读数的两条剖面，从而给出与 $\min\{M-m,KB/q\}$ 同阶的下界。两个下界取大者，即与上界相合。

## 根据前次读数调速，能提高定位精度吗？ {#ou-lapse-adaptive-budget-order}

`ARGUED` 沿用上述钟速范围、慢度带和加速度上限。第 $j$ 次控制可根据前 $j-1$ 次原始读数选择，每次仍在同一坐标时刻到达。若每一步根据历史确定慢度函数的规则在 $L^1([0,L])$ 中连续，则即使允许这种反馈，最优最坏一致误差仍为 $\Theta(\max\{q^{-1},\varepsilon^{1/3}\})$。

对精确读数，紧致类时范围上的偏导有界给出

$$
|\tau_N(p)-\tau_{\widetilde N}(\widetilde p)|
\le C\bigl(L\|N-\widetilde N\|_\infty+\|p-\widetilde p\|_1\bigr).
$$

第一个读数是剖面的连续函数。若前 $j-1$ 次读数连续，则所选慢度及第 $j$ 次读数也连续。因此在前文平移隆起的参数立方体边界上，整个 $q$ 读数向量仍是连续映射。Borsuk–Ulam 反极点对给出同一读数历史和 $\Omega(q^{-1})$ 的剖面间距，同一历史也决定同一组控制。

噪声下界允许任意确定性的控制选取。在相邻路段平移隆起的构造中，每一个容许控制的两条精确读数相差至多 $Cr^3$。只要 $Cr^3\le2\varepsilon$，就逐次返回两条精确读数的中点。两条剖面因历史相同而选取同一个下一控制，所以每一步的误差都在容许范围内。最终的公共读数历史给出 $\Omega(\varepsilon^{1/3})$ 的一致误差下界。预先选定的控制已达到匹配上界，它们是恒定的历史选取函数。
