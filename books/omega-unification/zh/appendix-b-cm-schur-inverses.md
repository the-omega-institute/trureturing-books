# I.5 CM 格 Schur 证书与逆界

[七波包正交补的障碍](appendix-b-cm-localization.md#sec-ou-appb-cm-complement)要求保留能量与残差耦合的方向关系。本页从同一截断算子 $L=L_{2048}=sI+V-K$ 出发，先用格均值分离无限维余项；固定截断在更长支撑上失效时，再用完整 Gamma 型的显式边界残差建立 Schur 归约。仿射和二阶逆界及 Gram 型则控制长度九的连续投影误差，先认证两个方向，再覆盖整个粗格空间。全部连续论证仍为手工推导（`ARGUED`）。

长度十的有限细节还可继续消元，但每层都须保留新的 Schur 修正与正交残差；完整恒等式及修正后的有限 $5/8$ Gamma 比较见[多层消元专题](appendix-b-cm-multilevel-schur.md)。

## 格均值归约与标量逆界

前述障碍针对七维投影 $P$。改用更大的单元空间，可以先控制它的整个正交补，再保留有限块中的方向信息。以下仍为手工推导（`ARGUED`），固定同一 $J=2048$、$L=L_J$，并记 $K=\sum_{j<J}K_{\alpha_j}$、$s=s_J$。取 $N=4096$、$\Delta=9/N$、$I_k=(k\Delta,(k+1)\Delta)$。令 $P_N$ 为单元平均正交投影，$Q_N=I-P_N$；$P_N$ 与七波包投影 $P$ 不同。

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

这里的分块只使用 $L^2$ 上的有界截断算子 $L$；同一批阶梯函数对完整 Gamma 算子的定义域性质见下文。写 $p=\sum_kx_ke_k$、$f=p+h$、$P_Nh=0$。补空间下界给出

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

精确的必要充分条件仍是 $M-B_N^*D_N^{-1}B_N\succeq0$，其中 $B_Nx=Q_NWp$、$D_N=Q_NLQ_N|_{Q_N\mathcal H}\succeq I/2$，故 $D_N^{-1}\preceq2I$。下文的全格证书在长度九区间上证明这一比较。任意支撑的正性及一般 Hecke、Dedekind、Artin GRH 还需进一步论证。

不能只用完整 $G$ 增大有限块，却把跨块及正交补块留在截断值。一个精确有理反例说明这为何会伪造正性：

$$
M=\begin{pmatrix}1&2\\2&3\end{pmatrix},\qquad
T=\begin{pmatrix}1&1\\1&1\end{pmatrix}\succeq0.
$$

只把 $T_{11}$ 加入 $M$ 得到正定矩阵，其行列式为 $2$；实际 $M+T$ 的行列式却为 $-1$，在 $(-3/2,1)$ 上的值为 $-1/2$。因此舍去整个正尾是合法的单侧估计，选择性保留有限块的尾则不是。[精确有理核对与推导依据](https://github.com/the-omega-institute/trureturing-books/issues/3829)支持上述常数与反例；连续算子论证仍为手工推导。七包证书本身不能证明所显示的正交补不等式；下文的全格论证在更大空间中完整保留耦合。

## 固定 Gamma 截断的支撑边界 {#sec-ou-appb-cm-truncation-boundary}

补空间正性必须在优化逆界之前成立。长度九的估计不能只靠增加格数搬到长度十：对后者，固定 Gamma 截断本身已有负方向。下面是保留全部算术符号的手工推导（`ARGUED`），没有使用 CM 零点定位或 Dirichlet GRH。

在 $\mathcal H_{10}=L^2((0,10);\mathbb C)$ 上仍以零延拓定义平移，置

$$
L_J^{(10)}=s_JI+V^{(10)}-K_J,\qquad
s_J=a_0+2\sum_{j=0}^{J-1}\frac1{j+1/2},\qquad
K_J=\sum_{j=0}^{J-1}K_{j+1/2}.
$$

$a_0$ 与算术系数沿用[完整 CM Weil 形式](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-cm-short-support)。由 $22026<e^{10}<22027$，对所有相关素数直接计算 $X^3-X-1$ 的根数，并枚举全部 $p^m\le22026$，恰得 $322$ 个非零算术项：$319$ 个普通项，以及 $25,625,15625$ 处的三个本原修正。另有 $316$ 个满足模 $5$ 筛选的候选幂迹为零。$23^4>e^{10}$，故仍没有活跃的 $23$ 惯性项。特别地，长度九的 $133$ 项清单不能直接复用。

**一个相位相容的有理见证。** 取 $\delta=10/256$，用[完整整数输入与精确有理程序](https://github.com/the-omega-institute/trureturing-books/issues/4007#issuecomment-7262658974)给出的正整数 $w_0,\ldots,w_{255}$ 定义

$$
\begin{aligned}
R_d&=\sum_{i=0}^{255-d}w_iw_{i+d}\quad(0\le d<256),\qquad R_{256}=0,\\
g(u)&=\frac{w_i}{\sqrt{\delta R_0}}\quad(i\delta<u<(i+1)\delta),\qquad \|g\|_2=1,\\
C_g(r)&=\frac{(1-t)R_d+tR_{d+1}}{R_0},
\qquad r/\delta=d+t,\quad0\le t<1.
\end{aligned}
$$

对 $p\ne5$，令 $e_p$ 为 $p$ 在模 $5$ 单位群中的阶。如果 $p\ne5,23$ 且上述三次多项式模 $p$ 无根，取 $\theta_p=\pi/e_p$；其余素数取 $\theta_p=0$。所有普通项都有 $e_p\mid m$，故各项的 $\sigma_{p,m}=\cos(m\theta_p)$ 都为 $\pm1$。同一素数的各幂使用同一个相位，不能独立翻转它们的符号。

用带有理尾界的对数、平方根包络及上述整数相关式，逐项保留所有 $322$ 项，得到

$$
\begin{aligned}
q&=\sum_{p^m<e^{10}}a_{m\log p}\sigma_{p,m}C_g(m\log p)
 <-\frac{24127}{1000},\\
s_{2048}&<\frac{10702}{625},\qquad s_{2048}+q<-7,\\
s_{65536}&<s_{2048}+2\log32<\frac{4811}{200},\qquad
s_{65536}+q<-\frac7{100}.
\end{aligned}
$$

求和包括三个本原修正；整数向量只是待验输入，不以浮点特征值验收。最后一行不需组装更大的核：$1/x$ 的凸性给出 $1/(j+1/2)<\int_j^{j+1}dx/x$，对 $2048\le j<65536$ 求和即可。程序只用精确有理运算核对所列常数；以下连续结论仍由手工证明承担。

**为何任何有限维投影都不能消除这个障碍？** 有限个不同素数的对数在 $\mathbb Q$ 上线性无关，否则清分母、取指数会违反唯一分解。Kronecker 稠密性因此给出 $t_n\to\infty$，使每个相关素数同时满足 $e^{it_n\log p}\to e^{i\theta_p}$。令 $f_n(u)=e^{it_nu}g(u)$。自相关在位移 $m\log p$ 上被乘以 $e^{it_nm\log p}$，从而

$$
\begin{aligned}
\langle f_n,V^{(10)}f_n\rangle&\longrightarrow q,\qquad f_n\rightharpoonup0,\\
\langle f_n,K_Jf_n\rangle&\longrightarrow0,\qquad
\langle f_n,L_J^{(10)}f_n\rangle\longrightarrow s_J+q.
\end{aligned}
$$

弱收敛由 Riemann–Lebesgue 引理给出：$g\overline h\in L^1$ 对每个 $h\in\mathcal H_{10}$ 成立。每个固定有限 $J$ 的 $K_J$ 有连续核，因而是紧算子，这证明第二行的核极限。若 $F\subset\mathcal H_{10}$ 为任意有限维子空间，其正交投影 $P_Ff_n\to0$。$L_J^{(10)}$ 有界，故 $h_n=(I-P_F)f_n$ 的范数趋于 $1$，能量仍趋于 $s_J+q$。于是

$$
\begin{aligned}
\forall F\ (\dim F<\infty),\quad
&\exists\,0\ne h\in F^\perp:
\quad\langle h,L_{2048}^{(10)}h\rangle<-7\|h\|_2^2,\\
1\le J\le65536\quad\Longrightarrow\quad
&\exists\,0\ne h\in F^\perp:
\quad\langle h,L_J^{(10)}h\rangle<-\frac7{100}\|h\|_2^2.
\end{aligned}
$$

第二行沿用第一行的任意有限维 $F$，并使用 $s_J\le s_{65536}$。对任意有限格均值投影 $P_N$，还可要求见证属于 $C_c^\infty((0,10);\mathbb C)$ 且 $P_Nh=0$：先在 $L^2$ 中光滑逼近，再在每格减去一个积分为 $1$ 的固定内部光滑凸起乘以该格的积分误差。修正范数趋零，严格负界由有界性保持。

因此，单纯细化有限格划分不能恢复这些截断的正补空间界；在长度十上沿这条路线继续，必须保留更多 Gamma 能量或改变归约。完整 Weil 型仍包含舍去的整个正 Gamma 尾，本见证没有给出它的负测试，也没有解决一般 Hecke、Dedekind、Artin GRH 或零点单重性。

## 完整 Gamma 型的边界残差与 Schur 归约 {#sec-ou-appb-cm-complete-schur}

保留完整 Gamma 能量可以恢复补空间正性，但它也改变有限块与耦合块。下面的手工推导（`ARGUED`）同时保留这三个块，给出阶梯函数的完整算子像及有限截尾的方向误差界。

在 $\mathcal H_R=L^2((0,R);\mathbb C)$ 上以零延拓定义 $K_\alpha$，令

$$
\begin{aligned}
\mathcal G_J&=\sum_{j=0}^{J-1}(2\alpha_j^{-1}I-K_{\alpha_j}),
 \qquad\alpha_j=j+\tfrac12,\\
\mathfrak g(f)&=\sup_J\langle f,\mathcal G_Jf\rangle,
 \qquad\mathcal Q=\{f\in\mathcal H_R:\mathfrak g(f)<\infty\},\\
\mathfrak w(f)&=a_0\|f\|_2^2+\langle f,Vf\rangle+\mathfrak g(f),
 \qquad\mathcal L=a_0I+V+\mathcal G.
\end{aligned}
$$

各个 $2\alpha^{-1}I-K_\alpha$ 非负，故 $\mathfrak g$ 是递增连续二次型的上确界，是闭型；紧支撑光滑函数属于其定义域，因而定义域稠密。$\mathcal G$ 是相应的非负自伴算子。固定有限 $R$ 时，$V$ 只有有限个有号平移项且有界，故 $\mathfrak w$ 仍为下半有界闭型，并在光滑测试上等于完整 Weil 型。

**阶梯函数的对数边界像。** 取 $\Delta=R/N$、$t_m=m\Delta$。若 $p$ 在第 $k$ 格取值 $z_k$，其零延拓的跳跃为 $d_0=z_0$、$d_m=z_m-z_{m-1}$（$1\le m<N$）、$d_N=-z_{N-1}$。则几乎处处有

$$
\begin{aligned}
H(v)&=\sum_{j=0}^\infty\frac{e^{-\alpha_jv}}{\alpha_j}
 =\log\coth(v/4)\quad(v>0),\\
\Phi(t)&=\operatorname{sgn}(t)H(|t|),\\
(\mathcal Gp)(u)&=\sum_{m=0}^Nd_m\Phi(u-t_m),\qquad 0<u<R.
\end{aligned}
$$

在边界点可任意指定函数值。对单格指标函数 $\mathbf1_{(a,b)}$，直接积分给出：格内的 $(2\alpha^{-1}I-K_\alpha)\mathbf1_{(a,b)}$ 为 $(e^{-\alpha(u-a)}+e^{-\alpha(b-u)})/\alpha$，格外为两个带符号指数之差。相邻格相加后，内部边界只留下跳跃 $d_m$。半整数指数级数由 $2\operatorname{arctanh}(e^{-v/2})$ 求和得到 $H$。由于 $H(v)=\log(4/v)+O(v^2)$（$v\downarrow0$）且在无穷远指数衰减，$\Phi\in L^2(\mathbb R)$。支配收敛于是给出 $\mathcal G_Jp\to\sum_md_m\Phi(\cdot-t_m)$ 于 $L^2$。特别地 $\mathfrak g(p)<\infty$；对 $\mathcal Q$ 中任意向量极化并取极限，极限向量代表 $\mathfrak g(p,\cdot)$，所以每个这样的 $p$ 都属于 $\operatorname{Dom}\mathcal G$。

**完整补空间与精确最小值。** 令 $P_N$ 投影到这些格常数，$Q_N=I-P_N$。Robin 变分式逐项给出

$$
\begin{aligned}
\tau_0(c)&=\sum_{j=0}^\infty\frac{2c^2}{\alpha_j(\alpha_j^2+c^2)},
 \qquad c=\pi/\Delta,\\
\mathfrak w(h)&\ge\delta_N\|h\|_2^2
 \quad(h\in Q_N\mathcal H_R\cap\mathcal Q),\\
\delta_N&=a_0+\tau_0(\pi/\Delta)-\nu,\qquad\|V\|\le\nu.
\end{aligned}
$$

证明只需把此前的 $\langle h,K_\alpha h\rangle\le2\alpha\|h\|_2^2/(\alpha^2+c^2)$ 从 $2\alpha^{-1}\|h\|_2^2$ 中减去，再单调求和；零格均值没有被当作傅里叶截断。[完整尾的有理常数核对](https://github.com/the-omega-institute/trureturing-books/issues/4024)在 $R=10$、$N=524288$ 给出 $a_0>-103/50$、$\tau_0(\pi/\Delta)>559/20$、$\nu<1269/50$，故可取严格的补空间下界 $51/100>1/2$。该输入仍只约束补空间。

现在只假设 $\delta_N>0$。写 $\iota_Nx=\sum_kx_k\mathbf1_{(t_k,t_{k+1})}/\sqrt\Delta$，并令 $D_\infty$ 是 $\mathfrak w$ 限制到 $Q_N\mathcal H_R\cap\mathcal Q$ 后对应的自伴算子。阶梯函数的定义域结论保证 $P_N$ 保持 $\mathcal Q$；限制型闭且稠密，且 $D_\infty\succeq\delta_NI$。定义

$$
\begin{aligned}
M_\infty&=\iota_N^*\mathcal L\iota_N,
 &B_\infty&=Q_N\mathcal L\iota_N,\\
S_\infty&=M_\infty-B_\infty^*D_\infty^{-1}B_\infty,\\
\mathfrak w(\iota_Nx+h)
 &=x^*S_\infty x
 +\bigl\|D_\infty^{1/2}(h+D_\infty^{-1}B_\infty x)\bigr\|_2^2.
\end{aligned}
$$

最后一式对全部 $h\in Q_N\mathcal H_R\cap\mathcal Q$ 成立，因为 $D_\infty^{-1}B_\infty x\in\operatorname{Dom}D_\infty$。取 $h=-D_\infty^{-1}B_\infty x$ 达到最小值。因此完整闭型非负恰好等价于有限矩阵 $S_\infty\succeq0$；这一步没有把无界算子当成有界矩阵，也没有假设其补块有有限上界。

**有限细节空间排除标量逆证书。** 在 $R=10$、$N=256$ 上，即使找到更好的正补空间界，标量替换仍不能完成判据。以下是手工推导（`ARGUED`）。令 $e_j$ 为 $512$ 个半格的归一化指示函数，并定义等距映射 $\jmath y=\sum_{k=0}^{255}y_k(e_{2k}-e_{2k+1})/\sqrt2$；其像包含在 $Q_{256}\mathcal H_{10}$ 中。置

$$
\begin{aligned}
C&=\jmath^*\mathcal L\iota_{256},\qquad
D_{\rm d}=\jmath^*\mathcal L\jmath,\qquad
E_\infty=B_\infty^*B_\infty,\\
m&=x^*M_\infty x>0,\qquad
\|Cx\|_2^2>9m,\qquad
y^*D_{\rm d}y<\frac{43}{5}\|y\|_2^2.
\end{aligned}
$$

[整数向量 $x,y$、完整有理程序及区间证书](https://github.com/the-omega-institute/trureturing-books/issues/4086)给出后两项严格不等式。程序使用[完整核的原函数](#sec-ou-appb-cm-complete-integrals)包络全部 $512$ 条 Gamma 系数，每条宽度小于 $10^{-28}$；指数和取 $4096$ 项并计入几何余项，没有截掉算子的 Gamma 尾部。所有 $322$ 个有号算术项及 $25,625,15625$ 处的本原修正均保留；验收只比较固定整数向量的有理区间，不使用特征值。

由于 $\jmath^*Q_{256}=\jmath^*$，正交投影给出 $\|B_\infty x\|_2^2\ge\|Cx\|_2^2$。若某个 $\delta>0$ 同时满足补空间型界 $\mathfrak w(h)\ge\delta\|h\|_2^2$ 与 $M_\infty-\delta^{-1}E_\infty\succeq0$，后者在 $x$ 上强迫 $\delta>9$，前者在 $\jmath y$ 上却强迫 $\delta<43/5$，矛盾。因此，这个分割上不存在同时完成两项要求的正标量界；投影后的残差下界已足以排除它，无需先积分整个残差 Gram。

这只排除把补空间逆替换成标量的充分判据，没有给出完整 Weil 型的负方向，也没有判定真实 $S_\infty$ 的正性。需要继续保留逆算子在耦合方向上的结构。论证不假设 RH 或 Dirichlet GRH，也不改变一般 Hecke、Dedekind、Artin GRH、零点单重性及独立人类证明的开放边界。下面的奇点模板则为完整耦合提供统一包络。

**保留整个细节块的逆。** 标量替换的失败并不排除有限细节块本身。固定 $N=256$，记 $M=M_\infty$，沿用上述 $C,D_{\rm d},\jmath$。完整 $512$ 格压缩及其细节 Schur 矩阵满足

$$
\begin{aligned}
\mathsf T&=\iota_{512}^*\mathcal L\iota_{512}
 \simeq\begin{pmatrix}M&C^*\\C&D_{\rm d}\end{pmatrix}
 \succeq\eta I,\qquad\eta=\frac1{20000},\\
D_{\rm d}&\succeq\eta I,\qquad
S_{\rm d}=M-C^*D_{\rm d}^{-1}C\succeq\eta I.
\end{aligned}
$$

这是有限有理证书及手工推导（`ARGUED`），不依赖正的连续补空间界。两个格基之间的酉变换是每对半格的和与差。固定 $x$，在有限二次型中取 $y=-D_{\rm d}^{-1}Cx$，得到 $x^*S_{\rm d}x\ge\eta(\|x\|^2+\|y\|^2)$，即第二行。

[完整程序、输入生成方式与有理验收结果](https://github.com/the-omega-institute/trureturing-books/issues/4093)重新计算全部 $512$ 个 Toeplitz 系数，保留全部 $322$ 个有号算术项和 $25,625,15625$ 的原始修正。Gamma 原函数用 $4096$ 项及完整几何余项包络；没有舍弃算子尾部。反射将 $\mathsf T-\eta I$ 分成两个 $256$ 阶实对称块 $A_\pm$。数值分解只选择分母为 $2^{40}$ 的候选矩阵 $L_0,Z_0$；验收用整数点积和有理区间逐项验证

$$
\begin{aligned}
\|A_\pm-L_0L_0^*\|_2&\le\varepsilon<10^{-8},\\
\|I-L_0Z_0\|_2&\le\rho<10^{-6},\\
\frac{(1-\rho)^2}{\|Z_0\|_F^2}&>10^{-5}.
\end{aligned}
$$

对第一行的对称残差取绝对行和；对第二行同时取绝对行和与列和。所有乘积均用任意精度整数计算。由 $\rho<1$ 得 $L_0^{-1}=Z_0(L_0Z_0)^{-1}$，故 $L_0L_0^*\succeq(1-\rho)^2I/\|Z_0\|_F^2\succ\varepsilon I$。这认证整个块，未把数值特征值作为验收依据。

在前述标量障碍的同一整数向量 $X$ 上，保留细节逆后的真实有限代价满足

$$
\frac35<\frac{(CX)^*D_{\rm d}^{-1}(CX)}{X^*MX}<\frac45.
$$

验收不需要精确求逆。对有理候选 $z$，令 $r=CX-D_{\rm d}z$，则代价等于 $2\operatorname{Re}((CX)^*z)-z^*D_{\rm d}z+r^*D_{\rm d}^{-1}r$；最后一项介于 $0$ 与 $\eta^{-1}\|r\|^2$ 之间。精确区间因此给出所示双侧界。前面 $\|CX\|^2/(X^*MX)>9$ 的方向并未破坏有限细节判据。

**尚需控制的连续残差。** 有限逆不能直接替代真实补空间逆。现在额外假设 $D_\infty\succeq\delta I$，其中 $\delta>0$，并固定本段的 $N=256$。定义

$$
\begin{aligned}
Z_{\rm d}&=D_{\rm d}^{-1}C,\\
\mathcal R_{\rm d}
 &=Q_{512}\mathcal L(\iota_{256}-\jmath Z_{\rm d})
 =B_\infty-D_\infty\jmath Z_{\rm d},\\
B_\infty^*D_\infty^{-1}B_\infty
 &=C^*D_{\rm d}^{-1}C
   +\mathcal R_{\rm d}^*D_\infty^{-1}\mathcal R_{\rm d},\\
S_{\rm d}-\delta^{-1}\mathcal R_{\rm d}^*\mathcal R_{\rm d}
 &\preceq S_\infty\preceq S_{\rm d}.
\end{aligned}
$$

格阶梯属于 $\operatorname{Dom}\mathcal L$，所以第二行的作用有定义。右端两项都在 $Q_{256}\mathcal H_{10}$ 中，其差的细节投影为 $C-D_{\rm d}Z_{\rm d}=0$，因而残差确实落在 $Q_{512}\mathcal H_{10}$。展开 $\|D_\infty^{-1/2}B_\infty x-D_\infty^{1/2}\jmath Z_{\rm d}x\|^2$，并用 $\jmath^*B_\infty=C$，得到第三行；$0\preceq D_\infty^{-1}\preceq\delta^{-1}I$ 再给出最后一行。这一步仍是连续型的手工证明。

**修正后的标量界仍然失败。** 保留细节逆后，再对剩余逆代价使用同一个补空间隙，仍会丢失必要的方向信息。以下是手工推导（`ARGUED`）。令 $\jmath_2y=\sum_{k=0}^{511}y_k(e'_{2k}-e'_{2k+1})/\sqrt2$，其中 $e'_j$ 为 $1024$ 格的归一化指标函数。对整数向量 $x$ 和有理候选 $z$，置

$$
\begin{aligned}
g_z&=\iota_{256}x-\jmath z,&r_z&=Cx-D_{\rm d}z,\\
s_z&=\mathfrak w(g_z),&v_z&=\jmath_2^*\mathcal Lg_z,\\
\epsilon_z&=\eta^{-1}\|r_z\|_2,&
\|Z_{\rm d}x-z\|_2&\le\epsilon_z,\\
x^*S_{\rm d}x&=s_z-r_z^*D_{\rm d}^{-1}r_z\le s_z,\\
\|\jmath_2^*\mathcal R_{\rm d}x-v_z\|_2&\le128\epsilon_z.
\end{aligned}
$$

最后一行只用完整 $1024$ 格压缩的范数小于 $128$；证书以有理系数的绝对行和核对此界，没有对无界的 $\mathcal L$ 作统一范数假设。[固定整数输入、完整程序与有理验收](https://github.com/the-omega-institute/trureturing-books/issues/4109)取 $z$ 的分母为 $10^{12}$，重新包络全部 $1024$ 个系数；Gamma 原函数使用 $8192$ 项及完整余项，全部 $322$ 个有号算术项与 $25,625,15625$ 的本原修正均保留。正交投影与 Young 不等式给出并由有理运算严格核对

$$
\|\mathcal R_{\rm d}x\|_2^2
 \ge\frac{999}{1000}\|v_z\|_2^2
       -999\cdot128^2\epsilon_z^2
 >9s_z>0.
$$

因此，若 $S_{\rm d}-\delta^{-1}\mathcal R_{\rm d}^*\mathcal R_{\rm d}\succeq0$，则必有 $\delta>9$；而 $D_\infty\succeq\delta I$ 在前述固定细节方向上仍要求 $\delta<43/5$。两项要求不可能同时成立。这个障碍已计入有限求解误差，排除的是保留整个细节逆之后的标量修正证书；它没有给出完整 Weil 型的负方向，也没有否定精确的 $S_\infty$。

完整 $512$ 格的正性仍然成立；长度十的完整 Weil 正性，以及一般 Hecke、Dedekind、Artin GRH、零点单重性和独立人类证明仍需各自论证，与 [@thm-ou-ch03-imported-rh] 的既有 RH 和 Dirichlet GRH 验证范围严格区分。下面的奇点模板仍可用于保留 $\mathcal R_{\rm d}$ 与补空间逆之间的方向关系。

**全部耦合列共用一个奇点模板。** 在 $R=10$、$N=256$、$\Delta=5/128$ 上，可以保留每个对数奇点，只近似同一个光滑余项。这给出整个残差 Gram 的统一误差预算，不要求这个分割已有正补空间界。以下仍是手工推导（`ARGUED`）。令

$$
\begin{aligned}
r(v)&=H(v)-\log(4/v)\quad(v>0),\qquad r(0)=0,\\
r(v)&=\sum_{n=1}^\infty\left[
 \log\left(1+\frac{v^2}{[2\pi(2n-1)]^2}\right)
 -\log\left(1+\frac{v^2}{(4\pi n)^2}\right)\right],\\
|r^{(16)}(v)|&\le\frac{2\cdot15!\,\zeta(16)}{(2\pi)^{16}}
 \qquad(v\in\mathbb R).
\end{aligned}
$$

第二式来自 $\cosh(v/4)$ 与 $\sinh(v/4)/(v/4)$ 的 Euler 乘积，也给出 $r$ 的光滑偶延拓。对 $\log(1+v^2/a^2)$ 求 $16$ 阶导数，其绝对值至多 $2\cdot15!/a^{16}$，因为实轴到两个根 $\pm ia$ 的距离均不小于 $a$。对奇数和偶数两组根求和即得第三式，级数可逐项求导。

把 $[0,10]$ 分成十个单位区间。在区间 $[\ell,\ell+1]$ 的节点 $v_{\ell j}=\ell+j/15$（$0\le j\le15$），取分母为 $10^{32}$ 的有理数 $q_{\ell j}$，使 $|q_{\ell j}-r(v_{\ell j})|<10^{-30}$，并令 $P_\ell$ 为这些数的 $15$ 次以内插值多项式。[有理节点数据与完整程序](https://github.com/the-omega-institute/trureturing-books/issues/4061)核对全部 $160$ 个节点条目，其中相邻区间共用端点，共有 $151$ 个不同节点。节点包络用指数 Taylor 余项与对数的反双曲正切级数；$v=0$ 直接用 $r(0)=0$，不在奇点采样。

单位区间内插值余项的节点距离乘积至多 $1$。各 Lagrange 基函数的绝对值之和至多 $30^{15}/15!$：第 $j$ 个分母的绝对值为 $j!(15-j)!/15^{15}$，分子每个因子的绝对值至多 $1$。用 $\pi>3$、$\zeta(16)<2$ 得到

$$
\begin{aligned}
\sup_{\ell\le v\le\ell+1}|r(v)-P_\ell(v)|
 &\le\frac4{16\cdot6^{16}}+\frac{30^{15}}{15!\,10^{30}}
 <\varepsilon,\qquad\varepsilon=10^{-13},\\
\widehat\Phi(t)&=\operatorname{sgn}(t)
 \left[\log\frac4{|t|}+P_\ell(|t|)\right]
 \quad(\ell\le|t|\le\ell+1,\ t\ne0).
\end{aligned}
$$

奇点值仍可任意指定；对 $0<|t|\le10$，核误差严格小于 $\varepsilon$。这里保留的是完整 Gamma 核的解析奇点，没有丢弃高频尾。

令 $\nabla_Nx=(x_0,x_1-x_0,\ldots,x_{N-1}-x_{N-2},-x_{N-1})$，$\Gamma_N=\nabla_N/\sqrt\Delta$。定义 $\mathcal Fz=\sum_{m=0}^Nz_m\Phi(\cdot-t_m)$，以 $\widehat\Phi$ 替换核得到 $\widehat{\mathcal F}$，并置

$$
\begin{aligned}
\mathcal G\iota_N&=\mathcal F\Gamma_N,\\
\widehat B&=Q_N\left[(a_0I+V)\iota_N
                         +\widehat{\mathcal F}\Gamma_N\right],\\
\|B_\infty-\widehat B\|^2
 &\le\frac{4R(N+1)}\Delta\varepsilon^2
 =263168\varepsilon^2<(514\varepsilon)^2.
\end{aligned}
$$

这是逐列 $L^2$ 误差的 Hilbert–Schmidt 界，再用 $\|\nabla_N\|\le2$ 和 $Q_N$ 的压缩性得到的算子界。它同时控制全部列及其任意复系数组合。

Gram 误差还需要耦合本身的范数。对 $0<v\le1$ 有 $H(v)\le\log(5/v)$；对 $v\ge1$，由几何级数和 $e>2$ 得 $H(v)<4e^{-v/2}$。用 $\log5<2$ 积分可得 $\|\Phi\|_{L^2(\mathbb R)}^2<2(10+8)=36$。因此

$$
\begin{aligned}
\|\mathcal G\iota_N\|^2
 &<\frac{4(N+1)\cdot36}\Delta<1000^2,\\
\|B_\infty\|&\le|a_0|+\|V\|+\|\mathcal G\iota_N\|<1030,\\
E_\infty&=B_\infty^*B_\infty,\qquad
 \widehat E=\widehat B^*\widehat B,\\
\|E_\infty-\widehat E\|
 &<(2060+514\varepsilon)514\varepsilon<\frac1{5000000}.
\end{aligned}
$$

这里使用既有长度十界 $|a_0|<3$、$\|V\|<1269/50<26$。$V$ 在 $\widehat B$ 中保持原样，故全部 $322$ 个有号算术项、$25,625,15625$ 处的本原修正及其与 Gamma 核的交叉项均保留；绝对值只用于范数预算。

**正交矩给出完整有号 Gram 包络。** 奇点模板可在正交多项式基中积分，得到一个 $256\times256$ 有理矩阵 $E_{\rm rat}$，其相对于完整 $E_\infty$ 的算子误差小于 $1/80000$。以下仍是手工推导（`ARGUED`）；有限整数与有理区间程序核对积分数据及误差预算，不构成 Lean 证明。

把 $(0,10)$ 分成 $1280$ 个宽 $h=1/128=\Delta/5$ 的细区间，取 $D=32$。令 $\mathsf P_j$ 为 $[0,1]$ 上的平移 Legendre 多项式。Rodrigues 公式与分部积分给出 $\int_0^1(-\log s)\mathsf P_j(s)\,ds=(-1)^j/[j(j+1)]$（$j\ge1$）。由于 $\int_0^1(-\log s)^2ds=2$，再用 $\sum_{j=1}^D(2j+1)/[j^2(j+1)^2]=1-1/(D+1)^2$，得到

$$
\begin{aligned}
\int_0^1\mathsf P_j(s)\mathsf P_k(s)\,ds
 &=\frac{\delta_{jk}}{2j+1},\\
c_0&=1,\qquad
c_j=\frac{(-1)^j(2j+1)}{j(j+1)}\quad(j\ge1),\\
\ell_D(s)&=-\log s-\sum_{j=0}^Dc_j\mathsf P_j(s),\\
\int_0^1\ell_D(s)\mathsf P_j(s)\,ds&=0\quad(0\le j\le D),\qquad
\int_0^1\ell_D(s)^2\,ds=\frac1{(D+1)^2}.
\end{aligned}
$$

右端点的奇点使用 $\ell_D(1-s)$。这些是完整奇点的精确余项；不把它们当作可丢弃的高频尾部。

每个 $t_m=5mh$ 都是细区间端点，每个细区间至多接触一个这样的奇点；原来的单位区间多项式边界也在此网格上。在 $[ih,(i+1)h]$（$i\ge1$）的中点展开光滑的 $\log(4/v)$ 至次数 $32$，展开变量的绝对值至多 $1/(2i+1)\le1/3$，故余项至多 $1/(22\cdot3^{32})$。在首个区间精确保留 $\log(4/h)-\log s$。加上 $P_\ell$ 的误差与对数常数的有理包络误差，核误差仍小于 $\varepsilon$，因为

$$
\frac4{16\cdot6^{16}}+\frac{30^{15}}{15!\,10^{30}}
 +\frac1{22\cdot3^{32}}+10^{-35}<10^{-13}.
$$

令 $\mathsf A_q$ 为局部归一化 Legendre 基中的系数矩阵，共 $42240$ 行、$257$ 列；每个系数舍入到 $q^{-1}$ 的整数倍，其中 $q=2^{52}$，误差小于 $q^{-1}$。在接触奇点的区间，把精确的 $\ell_{32}$ 或其带符号反射补回。由正交性，所定义边界核的 Gram 与匹配的 Gamma 单元压缩满足

$$
\begin{aligned}
\mathsf K_q&=\mathsf A_q^*\mathsf A_q
 +\frac{h}{33^2}\operatorname{diag}(1,2,\ldots,2,1),\\
\mathsf S_{km}&=\sum_{i=5k}^{5k+4}(\mathsf A_q)_{(i,0),m},\\
C_{\gamma,q}&=\frac{\sqrt h}{\Delta}\mathsf S\nabla_N,\\
C_{\gamma,q}^*C_{\gamma,q}
 &=\frac{128}{25}\nabla_N^*\mathsf S^*\mathsf S\nabla_N.
\end{aligned}
$$

内点的对角余项为 $1/69696$；两端各为其一半。所有 Gram 数据均为有理数。压缩使用同一组零次系数，因而没有把一个近似核的平方与另一个核的单元均值混用。系数舍入的 Hilbert–Schmidt 误差小于 $3300/q$，经过跳跃映射后的耦合误差小于 $36300/q$。

算术部分同样保留全部有号项。先在其全部断点上积分阶梯函数乘积，再计算它与多项式投影、端点对数余项的交叉项。阶梯函数与 $\ell_D$ 的积分只需要

$$
J_D(z)=z(1-\log z)-\sum_{j=0}^Dc_j\int_0^z\mathsf P_j(s)\,ds,
\qquad J_D(0)=J_D(1)=0.
$$

其带符号的右端点反射处理其余积分；整段常数与余项正交。位移的有理误差小于 $10^{-34}$，每个平移振幅 $a_r/2$ 的误差小于 $q^{-1}$。零延拓阶梯函数满足 $\|T_r\iota_N-T_s\iota_N\|\le2\sqrt{|r-s|/\Delta}$，而 $\sum_r|a_r|<1288$，故这些输入的算子误差小于 $2576\cdot10^{-16}+644/q$。绝对值仅用于此误差界；积分矩阵保留 $322$ 项的原符号，以及 $25,625,15625$ 的本原修正。标量项 $a_0I$ 在施加 $Q_N$ 后消失。

完整装配使用 $20342$ 个平移区间和 $20343$ 个积分分段。整数系数拆成幅值为 $13$ 位的数位，符号单独保留；所有点积的绝对部分和小于 $2^{53}$，故 $64$ 位整数计算不会溢出；随后用整数重组。平方作用与单元均值的包络始终针对同一近似作用，各自的舍入误差分别计入预算。以 $e_t,e_p,e_u$ 分别界定阶梯积分因子、多项式算术投影、端点对数交叉积分的误差，可得

$$
\begin{aligned}
e_t&=4000/q,\qquad e_p=3300\cdot644/q,\qquad
 e_u=257\cdot644/2^{60},\\
\eta_{\rm int}
 &=\frac{(12+e_t)e_t+402e_p+4e_u}{\Delta}
   +(2060+6e_p)6e_p<\frac1{90000},\\
\eta_B&=514\varepsilon+36300/q+2576\cdot10^{-16}+644/q,\\
\|E_{\rm rat}-E_\infty\|
 &\le\eta_{\rm int}+(2060+\eta_B)\eta_B<\frac1{80000}.
\end{aligned}
$$

这里，未除以 $\sqrt\Delta$ 的算术作用范数小于 $6$，Gamma 多项式投影范数小于 $201$；均值压缩的范数仍小于 $1030$。这分别给出阶梯 Gram、多项式交叉项、对数交叉项和均值平方的四项积分损失。程序逐项核对有理预算、全部矩阵数据与同一压缩，且不以数值特征值作为验收条件。[完整生成程序、输入出处与有理预算](https://github.com/the-omega-institute/trureturing-books/issues/4070)

这个包络控制完整残差 Gram 的每个方向，包括算术平移之间及其与 Gamma 核的交叉耦合。在 $256$ 格上仍未取得正的补空间隙，也未证明 Schur 矩阵非负。因此长度十的完整 Weil 正性仍待证明；本计算不预设 RH 或狄利克雷 GRH。

**截尾只用来包络耦合。** 完整的边界核可以直接积分，也可用有限指数和包络。对整数 $J\ge1$，令 $b=J-1/2$、$(\nabla_Nx)_0=x_0$、$(\nabla_Nx)_m=x_m-x_{m-1}$（$1\le m<N$）、$(\nabla_Nx)_N=-x_{N-1}$。则

$$
\begin{aligned}
\kappa_{J,\Delta}&=\frac{4\log2}{b}+\frac4{b^2\Delta},\\
\| (\mathcal G-\mathcal G_J)\iota_Nx\|_2^2
 &\le\frac{\kappa_{J,\Delta}}\Delta\|\nabla_Nx\|_2^2,\\
\|B_\infty-B_J\|^2
 &\le\frac{16\log2}{b\Delta}+\frac{16}{(b\Delta)^2},
 \qquad B_J=Q_N(a_0I+V+\mathcal G_J)\iota_N.
\end{aligned}
$$

为核对常数，定义 $E_1(s)=\int_1^\infty e^{-sv}\,dv/v$。递减函数的积分比较给出 $0\le H(v)-\sum_{j<J}e^{-\alpha_jv}/\alpha_j\le E_1(bv)$。置 $g(u)=E_1(b|u|)$，则 $\|g\|_1=2/b$、$\|g\|_2^2=4\log2/b$；第二个恒等式来自分部积分 $\int_0^\infty E_1(s)^2ds=2\int_0^\infty e^{-s}E_1(s)ds=2\log2$。各平移残差的 Gram 元绝对值由 $(g*g)((m-n)\Delta)$ 控制。$g*g$ 偶对称且递减于正半轴，这可由把 $g$ 分层表示为中心区间指标函数来证明。因此每行之和不超过 $\|g\|_2^2+\|g\|_1^2/\Delta=\kappa_{J,\Delta}$。Schur 行和界及 $\|\nabla_Nx\|_2\le2\|x\|_2$ 证明所列估计。例如 $b\Delta\ge1024$ 时，用 $\log2<7/10$ 即得 $\|B_\infty-B_J\|<21/200$，不需求采样特征值。

这还给出完全有限的充分条件。置 $M_J=\iota_N^*(a_0I+V+\mathcal G_J)\iota_N$。完整尾在有限块上非负，而上式控制耦合误差；对任意 $\theta>0$，

$$
M_J-\delta_N^{-1}\left[(1+\theta)B_J^*B_J
 +(1+\theta^{-1})\frac{\kappa_{J,\Delta}}\Delta
                 \nabla_N^*\nabla_N\right]\succeq0
\quad\Longrightarrow\quad S_\infty\succeq0.
$$

这是由 $D_\infty^{-1}\preceq\delta_N^{-1}I$ 与向量版 Young 不等式得到的方向矩阵界；补空间始终使用完整型，不能换成已知有负方向的截断补块。$V$ 在全部矩阵中保留原符号，在长度十上包括全部 $322$ 项和 $25,625,15625$ 处的本原修正。尚未证明这里的有限矩阵非负，故长度十的全测试类正性仍未解决。它与下文长度九的证书、经典 RH 与 Dirichlet GRH 的现有证明，以及一般 Hecke、Dedekind、Artin GRH、单重性和独立人类证明的开放边界分别对待。[推导与精确常数核对](https://github.com/the-omega-institute/trureturing-books/issues/4034)

### 完整边界核的有限积分 {#sec-ou-appb-cm-complete-integrals}

计算完整 Schur 约化的有限矩阵时，先积掉边界对数奇点，再给剩余光滑积分加有理误差界，可以保留完整 Gamma 能量。以下仍是手工推导（`ARGUED`）；有限算术核对只负责所列区间，不代替连续证明。

先定义原函数 $A$，并记 $C=\iota_N^*\mathcal G\iota_N$。直接积分边界像得到

$$
\begin{aligned}
A(v)&=\int_0^v H(s)\,ds
 =\frac{\pi^2}{2}-\sum_{j=0}^\infty
       \frac{e^{-(j+1/2)v}}{(j+1/2)^2}\quad(v>0),\qquad A(0)=0,\\
C_{kk}&=\frac{2A(\Delta)}{\Delta},\\
C_{kl}&=\frac{A((d+1)\Delta)-2A(d\Delta)+A((d-1)\Delta)}{\Delta}
 \quad(d=|k-l|\ge1).
\end{aligned}
$$

这里用了 $\sum_{j\ge0}(j+1/2)^{-2}=\pi^2/2$。$A$ 递增且凹，故非对角元为负；它们不是可任意取绝对值的误差项。对 $v>0$，截取 $J$ 项后，未求和的指数级数满足

$$
0\le\sum_{j=J}^\infty\frac{e^{-(j+1/2)v}}{(j+1/2)^2}
\le\frac{e^{-(J+1/2)v}}{(J+1/2)^2(1-e^{-v})}.
$$

因此只需有限指数、$\pi$ 的有理包络和一次几何余项；这里截断的是原函数的求值级数，$C$ 仍然属于完整算子。

**耦合 Gram 的积分分解。** 令 $\mathcal Fz=\sum_{m=0}^Nz_m\Phi(\cdot-t_m)$、$\Gamma_N=\nabla_N/\sqrt\Delta$，并置 $T=(a_0I+V)\iota_N$。则

$$
\begin{aligned}
\mathsf K_{mn}&=\int_0^R\Phi(u-t_m)\Phi(u-t_n)\,du,
 \qquad\mathsf K=\mathcal F^*\mathcal F,\\
\mathcal L\iota_N&=T+\mathcal F\Gamma_N,\\
Y&=T^*T+T^*\mathcal F\Gamma_N
       +\Gamma_N^*\mathcal F^*T+\Gamma_N^*\mathsf K\Gamma_N,\\
E_\infty=B_\infty^*B_\infty&=Y-M_\infty^*M_\infty.
\end{aligned}
$$

$T$ 的各列是有限有号阶梯函数，故 $T^*T$ 只需区间交长。由于 $A(|u-t_m|)$ 的导数为 $\Phi(u-t_m)$，$T^*\mathcal F$ 只需在这些阶梯区间的端点取 $A$ 的差。因而唯一新增的积分类型就是 $\mathsf K_{mn}$。这个恒等式只要求格指标函数属于 $\operatorname{Dom}\mathcal L$，不要求它们属于 $\operatorname{Dom}\mathcal L^2$。长度十的 $V$ 在 $T$、交叉项与 $M_\infty$ 中始终保留全部 $322$ 项及三处本原修正。

**先控制奇点，再作有限积分。** 对 $x>0$ 有

$$
\begin{aligned}
0\le H(x)-\log(4/x)&\le\frac{x^2}{48},\\
|H'(x)|&\le\frac1x,\qquad
0<H''(x)\le\frac1{x^2}+\frac18.
\end{aligned}
$$

第一行由 $1/z\le\coth z\le1/z+z/3$ 得到：令 $b(z)=(1+z^2/3)\sinh z-z\cosh z$，则 $b(0)=0$、$b'(z)=z(z\cosh z-\sinh z)/3\ge0$，再用 $\log(1+y)\le y$。其余界来自 $H'=-1/[2\sinh(x/2)]$、$\sinh y\ge y$ 及 $\cosh y\le1+\sinh^2y/2$。

取 $0<\varepsilon<4$、$L_\varepsilon=\log(4/\varepsilon)$。把奇点单侧邻域的首项解析积分，可得

$$
\begin{aligned}
0\le\int_0^\varepsilon H(x)\,dx
 -\varepsilon(L_\varepsilon+1)&\le\frac{\varepsilon^3}{144},\\
0\le\int_0^\varepsilon H(x)^2\,dx
 -\varepsilon(L_\varepsilon^2+2L_\varepsilon+2)
 &\le\frac{\varepsilon^3}{72}
       \left(L_\varepsilon+\frac13\right)
       +\frac{\varepsilon^5}{11520}.
\end{aligned}
$$

这处理了 $m=n$ 的端点。若两个奇点相距 $D>2\varepsilon$，在任一奇点的邻域，另一因子的绝对值位于 $[H(D+\varepsilon),H(D-\varepsilon)]$；乘以上式的 $H$ 积分包络，并恢复该单侧区间上的符号，即得交叉积分包络。

余下每个闭区间均避开奇点。设其长度为 $\ell$，到两奇点的最小距离为 $a,b>0$，并令 $U_a=\log(1+4/a)$、$U_b=\log(1+4/b)$。乘积的二阶导数绝对值至多

$$
\mathcal B=(a^{-2}+1/8)U_b+\frac2{ab}+U_a(b^{-2}+1/8).
$$

于是中点积分的误差至多 $\ell^3\mathcal B/24$。$H(x)\le\log(1+4/x)$ 来自 $e^{x/2}-1\ge x/2$。所有中点值、误差与奇点积分均可用指数 Taylor 余项和对数的反双曲正切级数作有理包络。先缩小奇点邻域，再细分其余紧区间并提高求值精度，就能把每个积分区间压到任意预定正有理宽度。

**长度十的可复算实例。** 取 $N=256$、$\Delta=5/128$。对原函数取 $J=2048$，有理程序包络了 $C$ 的全部 $256$ 条 Toeplitz 系数，每个宽度小于 $10^{-28}$，并另行重算有号算术项。对边界 Gram 取 $\varepsilon=2^{-20}$，所列每个积分的内部接受宽度小于 $10^{-5}$；以下用稍宽的有理端点呈现。

| 边界指标 $(m,n)$ | $\mathsf K_{mn}$ 的严格区间 |
| --- | --- |
| $(0,0)$ | $(8.41420,\ 8.41423)$ |
| $(0,1)$ | $(6.49947,\ 6.49950)$ |
| $(0,128)$ | $(-1.59155,\ -1.59153)$ |
| $(128,128)$ | $(16.77476,\ 16.77478)$ |

逐项积分精度还不是残差矩阵精度。若只让 $\mathsf K$ 的每个元有绝对误差至多 $\eta$，则

$$
\|\Gamma_N^*(\widehat{\mathsf K}-\mathsf K)\Gamma_N\|
\le\frac{4(N+1)}{\Delta}\eta
=\frac{131584}{5}\eta\qquad(N=256,\ R=10).
$$

证明是 $\|\nabla_N\|\le2$ 与矩阵行和界。因此 $10^{-5}$ 的逐元误差只能给出该项的 $0.263168$ 算子误差上界；$T$、$A$ 与 $M_\infty$ 的误差还须另计。上面的正交矩包络控制完整的 $E_\infty$，但在 $N=524288$ 成立的补空间正界仍未转移到 $N=256$。这些积分给出可验证的有限输入，尚未证明长度十的完整 Schur 矩阵非负。[完整有理程序、区间与误差推导](https://github.com/the-omega-institute/trureturing-books/issues/4044)

## 仿射逆界与未解析残差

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

## 二阶逆界与连续投影误差

标量逆界舍去了残差的方向；保留其一阶、二阶能量矩，可以系统地收紧充分条件。下面仍为手工推导（ARGUED）。把格系数空间与 $\operatorname{ran}P_N$ 等距识别，简记 $B=B_N$、$D=D_N$。上述有理证书还给出 $s<35/2$。由于 Gamma 算子非负，$I/2\preceq D\preceq33I$。对 $m\ge0$ 定义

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

### 用重建 Gram 型统一控制投影误差

指定方向的正值尚不足以认证整个粗格空间。下面仍为手工推导（`ARGUED`）：先对任意有限维候选空间给出误差矩阵，再对一对精确有理方向核对它。保持 $N=4096$、每粗格细分 $32$ 次，以及上述 $R,T,\Pi,D_R,C,D_T$。令 $U:\mathbb C^d\to\operatorname{ran}P_N$ 为任意线性映射，定义

$$
\begin{aligned}
Z&=\Pi WU,&E_R&=Z^*Z,\\
c_*&=\frac{67}{4},&Y_R&=Z^*(D_R-c_*I)^2Z,\\
x^*\mathcal H_Rx&=h_{2,R}(Ux),&
x^*\mathcal Nx&=\|Ux\|_2^2.
\end{aligned}
$$

其中 $Y_R$ 保留残差能量相对谱区间中心的变化，不能只以 $D_R^2$ 的一个最大特征值替代。若 $p=Ux$，令 $q_p$ 在每个粗格中点取 $p$ 的格值，在 $0,9$ 取零，并在相邻节点间作线性插值，再零延拓。记 $x^*Yx=\|q_p'\|_2^2$。逐个半格积分给出精确等式

$$
\|p-q_p\|_2^2=\frac{\Delta^2}{12}\|q_p'\|_2^2,
\qquad \Delta=\frac9{4096}.
$$

记 $k_0=2\sum_{j<2048}(j+1/2)^{-1}$。全实线卷积满足 $\|K\|\le k_0$、$\|K'\|\le2048$，而 $q_p$ 的零延拓属于 $H^1(\mathbb R)$。因此对细格宽 $h=9/131072$，

$$
\begin{aligned}
\|(Kp)'\|_2
 &\le k_0\|q_p'\|_2+2048\|p-q_p\|_2,\\
\|TKp\|_2
 &\le\frac h\pi\left(k_0+\frac{2048\Delta}{3}\right)
          \|q_p'\|_2
 \le\frac1{2000}\|q_p'\|_2.
\end{aligned}
$$

最后一步使用 $\sqrt{12}>3$ 与有理下界包围 $\pi$。它根据候选函数的重建导数控制 Gamma 误差，不把阶跃函数假定为 $H^1$ 函数。用 $\mathcal A$ 表示全实线算术投影误差的 Gram 矩阵，即 $x^*\mathcal Ax=\|(I-R_{\mathbb R})V_{\mathbb R}Ux\|_2^2$。上节的阶跃协方差公式保留所有算术符号，精确给出其元素。限制到 $(0,9)$ 并用平方三角不等式，得到

$$
\|TWUx\|_2^2\le x^*\mathcal Ex,
\qquad \mathcal E=2\mathcal A+\frac{Y}{2000000}.
$$

再利用谱中心减少跨块估计的损失。取 $r_*=65/4$、$\rho=311/20$，由 $\|V\|<31/2$、$2048h/\pi<9/200$ 可得 $\|Cz\|\le\rho\|z\|$。中心化 $D$ 还给出 $\|C\|\le r_*$、$\|D_T-c_*I\|\le r_*$。由于 $\beta-2\gamma c_*=2/33$，

$$
\begin{aligned}
TA_2(D)z
 &=\gamma C(D_R-c_*I)z
   +\gamma(D_T-c_*I)Cz-\frac2{33}Cz,\\
\|TA_2(D)z\|_2
 &\le a_*\rho\|z\|_2+b_*\|(D_R-c_*I)z\|_2,\\
a_*&=\frac{197}{2178},\qquad b_*=\frac{65}{2178}.
\end{aligned}
$$

把此界代入连续二阶误差展开，对两项交叉积分别使用 Young 参数 $12,1/2$。因为 $A_2(D)\preceq2I$，对所有复系数 $x$ 同时成立

$$
\begin{aligned}
\mathcal R&=\frac{29}{2}\mathcal E
 +\left(\gamma\rho^2+\frac{a_*^2\rho^2}{12}\right)E_R
 +2b_*^2Y_R,\\
\langle Ux,H_2Ux\rangle
 &\ge x^*(\mathcal H_R-\mathcal R)x.
\end{aligned}
$$

这是一个矩阵比较，而非逐个采样方向的结论；$\gamma\|Cz\|^2$ 所对应的真实二阶矩遗漏仍计入 $\mathcal R$。任何候选空间上，认证 $\mathcal H_R-\mathcal R\succeq\eta\mathcal N$ 就能将同一 $\eta$ 传到连续 $H_2$。

[整数输入、完整生成器与有理核对结果](https://github.com/the-omega-institute/trureturing-books/issues/3857#issuecomment-7261644693)给出两组整数 $X_{\pm,k}$。在上述粗格正交归一基中取 $p_\pm=10^{-8}\sum_kX_{\pm,k}e_k$，其中 $X_{+,4095-k}=X_{+,k}$、$X_{-,4095-k}=-X_{-,k}$，令 $Ux=x_+p_++x_-p_-$。反射 $f(u)\mapsto f(9-u)$ 与所有涉及的算子及重建映射交换；相反的奇偶性使 $\mathcal N,\mathcal H_R,\mathcal A,Y,E_R,Y_R$ 的非对角元严格为零。因此下面两个有理对角比较控制所有复线性组合：

$$
\begin{aligned}
\mathcal H_R-\mathcal R-10^{-8}I
 &\succ\operatorname{diag}\left(
   \frac{\|p_+\|_2^2}{100000},
   \frac{9\|p_-\|_2^2}{10000}\right),\\
\|B_NUx\|_2^2&<\frac1{10000}\|Ux\|_2^2\qquad(x\ne0).
\end{aligned}
$$

这里 $10^{-8}I$ 吸收所有核与标量包围误差；核算子误差小于 $10^{-20}$。程序重算 $2048$ 个 Gamma 核和全部 $133$ 个有符号算术项，保留 $25,625$ 处的本原修正。整数向量只是候选输入；验收用精确整数卷积与有理区间，不使用数值特征值或求积。上面的连续投影论证仍由手工证明承担，并非 Lean 验证。

该证书也控制一个无限维测试类。若 $P_Nf=p\in\operatorname{span}_{\mathbb C}\{p_+,p_-\}$，写 $f=p+h_0$、$Q_Nh_0=h_0$。精确配方与 $D_N^{-1}\preceq2I$ 给出

$$
\begin{aligned}
\langle f,Lf\rangle
 &\ge\frac{\|p\|_2^2}{100000}
   +\frac12\|h_0+D_N^{-1}B_Np\|_2^2,\\
\|D_N^{-1}B_Np\|_2&\le\frac1{50}\|p\|_2,\\
\|f\|_2^2&\le\frac{1251}{1250}\|p\|_2^2
   +2\|h_0+D_N^{-1}B_Np\|_2^2,\\
\langle f,Lf\rangle&\ge\frac1{100080}\|f\|_2^2.
\end{aligned}
$$

对满足同一粗格均值条件的紧支撑光滑 $f$，加回整个正 Gamma 尾，完整 CM Weil 型也保持此下界。这一条件只允许粗格均值落在指定二维空间，单凭该证书不能覆盖其余 $4094$ 个粗格方向。下面的比较将它们与全部耦合一并控制。任意支撑、一般 Hecke、Dedekind、Artin GRH、零点单重性与独立人工证明仍各需自己的论证。

### 整个粗格空间的证书 {#sec-ou-appb-cm-full-cell}

二维证书的误差界对整个粗格空间仍有效，但它给出的充分下界不能处处为正。对交替粗格系数 $X_k=(-1)^k$，同一有符号协方差公式给出该充分下界矩阵的商小于 $-9/20$。这排除了误差比较，完整 Weil 型本身未受否定。全空间比较必须截住重建损失，并保留实际残差的算术协方差。以下是附有计算证书的手工推导（`ARGUED`），不假设 RH 或 CM 零点定位。

在整个 $4096$ 维粗格空间取 $U=I$，保持上述 $R,T,\Pi,D_R,C$ 及 $Z=\Pi WP_N$。以 $\mathcal A_P$ 表示粗格输入的全实线算术投影误差 Gram 矩阵，以 $\mathcal A_F$ 表示所有细格输入的相应矩阵。两者均用有符号平移协方差公式，零延拓后位于 $(0,9)$ 外的平移也保留。令

$$
g=\frac1{2000},\qquad k=\frac9{200},\qquad
\mathcal G=2k^2g^2Y(k^2I+g^2Y)^{-1}.
$$

对 $F=TK|_{\operatorname{ran}P_N}$，前面的两种 Gamma 估计给出 $F^*F\preceq g^2Y$ 及 $F^*F\preceq k^2I$。将 $p=u+v$ 分解并用平方三角不等式：

$$
\begin{aligned}
\|Fp\|_2^2
 &\le2g^2\langle u,Yu\rangle+2k^2\|v\|_2^2,\\
\min_{u+v=p}\left(2g^2\langle u,Yu\rangle+2k^2\|v\|_2^2\right)
 &=\langle p,\mathcal Gp\rangle.
\end{aligned}
$$

最小值在 $u=k^2(k^2I+g^2Y)^{-1}p$ 取得。这证明一个统一 Gram 界，满足 $\mathcal G\preceq2g^2Y$ 及 $\mathcal G\preceq2k^2I$。定义

$$
\begin{aligned}
\mathcal E_{\rm new}&=2\mathcal A_P+2\mathcal G,\\
\mathcal C_{\rm new}&=2Z^*\mathcal A_FZ+2k^2Z^*Z,\\
K_{\rm new}&=\mathcal H_R-3\mathcal E_{\rm new}
 -(\gamma+2a_*^2)\mathcal C_{\rm new}-2b_*^2Y_R.
\end{aligned}
$$

平方三角不等式给出 $\|TWp\|_2^2\le\langle p,\mathcal E_{\rm new}p\rangle$ 及 $\|CZp\|_2^2\le\langle p,\mathcal C_{\rm new}p\rangle$。特别地，第二个界使用 $Zp$ 自身的有符号算术协方差。在准确的二阶误差展开中，对两项交叉积分别使用 Young 参数 $1/2,1/2$。$\|TWp\|^2$ 的系数变为 $2+1/2+1/2=3$，遗漏的二阶矩则保留在 $\mathcal C_{\rm new}$ 中。因此

$$
H_2\succeq K_{\rm new}.
$$

**有限验收。** [完整生成程序、舍入界及终态证书](https://github.com/the-omega-institute/trureturing-books/issues/3857#issuecomment-7262420935)在两个完整反射空间上认证

$$
K_{\rm new}\succeq\frac1{50000}I
$$

每个空间的维数为 $2048$。全部列都参与核对，低方向与其正交补的耦合完整保留。精确有理核包围重新计算全部 $2048$ 个 Gamma 项与全部 $133$ 个有符号算术项，包括 $25,625$ 处的本原修正；不减去不活跃的 $23$ 处惯性项。验收输入不含数值特征值或求积结果。

有限验收的论证如下。二进制双精度运算在 IEEE 就近舍入假设下使用明确的有理前向误差预算。单位根由有理区间包围的二进制变换提供卷积界，另给标量误差预算覆盖继承的 Euler 常数包围。$\mathcal G$ 中的逆通过有理三对角矩阵 $T_0=k^2I+g^2Y$ 的残差核对。因为 $T_0$ 的非对角元非正、每行和至少为 $k^2$，$\|T_0^{-1}\|_\infty\le k^{-2}$ 给出逆误差界。

对每个奇偶空间，以 $A$ 近似 $K_{\rm new}-I/50000$ 的限制，算子误差至多为 $e$。候选三角因子 $L_0$ 及候选逆 $Q_0$ 只有在核对以下各界后才被接受：

$$
\begin{aligned}
\|A-L_0L_0^*\|_2&\le\varepsilon,\\
\|I-L_0Q_0\|_2&\le\delta<1,\\
\|Q_0\|_F^2&\le M_0,\\
\frac{(1-\delta)^2}{M_0}-\varepsilon-e&>0.
\end{aligned}
$$

两个块均满足以下简短有理界：

$$
\frac{(1-\delta)^2}{M_0}>\frac3{10^6},\qquad
\varepsilon<\frac6{10^{10}},\qquad e<\frac{19}{10^7}.
$$

确实，$L_0^{-1}=Q_0(I-(I-L_0Q_0))^{-1}$，故 $L_0L_0^*\succeq(1-\delta)^2I/M_0$。最后一个严格有理比较证明目标矩阵正定。证书核对矩阵残差与完整舍入预算；仅有 Cholesky 调用成功不足以建立结论。这仍是附有连续手工证明的计算证书，不声称 Lean 验证。

**恢复固定支撑下的整个光滑测试类。** 对任意 $f=p+h_0$，其中 $p=P_Nf$，准确的舒尔配方现在给出

$$
\begin{aligned}
\langle f,Lf\rangle&\ge E,\\
E&=\frac{\|p\|_2^2}{50000}+\frac12\|u\|_2^2,\\
u&=h_0+D_N^{-1}B_Np,\\
\|B_N\|&<\frac{31}2+\frac{2048\Delta}{\pi}<\frac{847}{50},\\
\|D_N^{-1}B_N\|&<\frac{847}{25}=:b_0,\\
\|f\|_2^2&\le\|p\|_2^2+(b_0\|p\|_2+\|u\|_2)^2\\
 &\le\bigl[50000(1+b_0^2)+2\bigr]E=57442722E.
\end{aligned}
$$

全局耦合界由粗格 Poincare 与 $\|K'\|\le2048$ 给出 $\|Q_NK\|\le2048\Delta/\pi$，再结合 $\|V\|<31/2$、$\pi>25/8$ 及 $D_N^{-1}\preceq2I$。最后一个不等式是加权 Cauchy--Schwarz；前面的更强常数 $1/100080$ 仍适用于其指定二维类。加回整个正 Gamma 尾并平移区间，便得到

$$
\begin{aligned}
\mathcal W_{\rho,5}(f)&\ge\frac1{57442722}\|f\|_2^2,\\
f&\in C_c^\infty(\mathbb R;\mathbb C),\qquad
\operatorname{supp}f\subset[a,a+9].
\end{aligned}
$$

这对四个 CM 扭曲认证了固定支撑下的强制性。任意支撑仍需进一步估计，故 Weil 分离判据尚未给出它们的零点定位。一般 Hecke、Dedekind、Artin GRH、零点单重性及独立人工证明，仍是第三章所述已认证 Dirichlet GRH 之外各自独立的前沿。
