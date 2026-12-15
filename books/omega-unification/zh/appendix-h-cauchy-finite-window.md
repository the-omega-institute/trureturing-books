# 二阶 Cauchy 对照的有限窗误差 {#sec-ou-cauchy-finite-window-rate}

上一章给出了交叉曲线在小乘积和大乘积端点的展开。在有限窗中，参考态的比较系数取实际乘积 $x=A\ell$ 处的 $Q(x)$，给定间距下的亏损态则保留 $d_\ell$。从等长格的有限截面入手，可以对这两项在二阶对照中的贡献给出一致误差界。在有限窗的迹范数估计之后，本章先讨论等切口处的有限端点展开和移动切口的左侧射流变分，再回到实际格边的切割代价。

本章沿用[有限乘积交叉定理的模型与 Bloch 纤维](appendix-h-cauchy-crossover.md#sec-ou-cauchy-crossover-model)中的记号。

::: {.lemma #lem-ou-cauchy-corner-trace title="矩形 Cauchy 跨区间算子的迹范数" lean="D5/S3/Analytic/Fourier/CauchyCornerTrace.cauchy_corner_trace"}
设 $a>0$，且 $L,R\ge0$ 有限。在复 Lebesgue 空间 $L^2(\mathbb R)$ 上，令 $C_{a,L,R}$ 为积分核

$$
\frac{\mathbf 1_{(0,L)}(u)\mathbf 1_{(0,R)}(v)}{a-i(u+v)}
$$

对应的算子。该核属于 $L^2(\mathbb R^2)$，算子为迹类，且

$$
\|C_{a,L,R}\|_1
\le \frac{1}{\sqrt 2}
 \sqrt{\log(1+2L/a)\log(1+2R/a)} .
$$
:::

::: {.proof #pf-ou-cauchy-corner-trace}
把 Laplace 参数旋转 $\pi/4$，可将跨区间算子分解成两个 Hilbert–Schmidt 积分算子的乘积，再乘以一个模为一的复数。两个因子的 Hilbert–Schmidt 范数平方分别为 $\log(1+2L/a)/\sqrt2$ 和 $\log(1+2R/a)/\sqrt2$。应用迹范数的乘积估计即得所示上界。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ou-cauchy-finite-window-rate status="written-proof" proof="pf-ou-cauchy-finite-window-rate" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H, Finite-Window Error in the Order-Two Cauchy Contrast and its proof" request="https://github.com/the-omega-institute/trureturing-requests/issues/1997" title="二阶 Cauchy 对照的有限窗误差界"}

沿用先移除截断、全权重单载波的精确 Cauchy 模型及其 $q,Q,d_\ell,\sigma,\eta,D,\Pi$。对正整数 $N$ 和 $b>0$，令 $\mathcal K_J$ 为核 $k(t-t')=(1-i(t-t'))^{-1}$ 在 $J$ 上的卷积压缩，并令 $\Pi_{N,b}$ 将 $(0,Nb)$ 分为 $N$ 个等长格。记

$$
L=Nb,\qquad q_N(b)=\frac{\|(1-\Pi_{N,b})\mathcal K_{(0,Nb)}\|_1}{Nb}.
$$

存在绝对常数 $C$，使得对所有这样的 $b,N$，

$$
0\le L[q(b)-q_N(b)]\le C\log(1+L),\qquad
q(b)\le\min\left(2,\frac{C\log(1+b)}b\right).
$$

令 $H=\log A\ge6$，$0<\ell\le1$，并取 $n=\lfloor(H-\log 2)/\ell\rfloor$ 或 $n=\lfloor H/\ell\rfloor$。记 $h=\sqrt{\log(eA)/A}$、$R_H=\log(eH)/H$。对两种取整方式，以及整个乘积范围 $0<x=A\ell\le A$，均有

$$
\begin{aligned}
|\Delta_\sigma-Q(x)|&\le Ch,\\
0\le\Delta_\eta+\Delta_\sigma-\Delta_{\eta-\sigma}&\le C R_H,\\
0\le 2-d_\ell&\le C\ell\log(e/\ell).
\end{aligned}
$$

这里 $\Delta_Z=\|(1-\Pi)Z\|_1$ 采用全迹范数。二阶对照在全迹范数和半迹范数下分别满足

$$
\begin{aligned}
\left|\frac AH\Delta_D-\frac2\pi[d_\ell+Q(x)]\right|&\le C R_H,\\
\left|\frac AH\frac{\Delta_D}{2}-\frac1\pi[d_\ell+Q(x)]\right|&\le \frac C2 R_H .
\end{aligned}
$$

分别改用 $\Phi(x)=\frac2\pi[2+Q(x)]$ 和 $\Phi(x)/2$ 作比较曲线时，误差上界至多分别增加 $\frac2\pi(2-d_\ell)$ 和 $\frac1\pi(2-d_\ell)$。特别地，使用 $\Phi(x)$ 时，全迹范数下的误差至多为 $C[R_H+(x/A)\log(eA/x)]$，半迹范数下的误差至多为此界的一半。等长格与两态估计的半迹范数版本也将所有扰动量、比较系数及误差界减半，包括 $q_N,q,Q,d_\ell$ 及比较曲线中的常数项 $2$。所有 $O(\cdot)$ 与 $\lesssim$ 中的隐含常数均为绝对常数。

:::

::: {.proof #pf-ou-cauchy-finite-window-rate}

loning 给出了此定理的书面证明。以下沿用[精确模型与 Bloch 纤维](appendix-h-cauchy-crossover.md#sec-ou-cauchy-crossover-model)中的 Fourier 约定与态的归一化。

## Cauchy 切口与等长格 {#sec-ou-cauchy-finite-window-cuts}

正秩一积分 $k(u)=\int_0^\infty e^{-\xi}e^{i\xi u}\,d\xi$ 给出 $\operatorname{Tr}\mathcal K_J=|J|$。任意有限分格都是对各格赋予独立符号后作酉共轭的平均，故它在迹范数下为收缩，$1-\Pi$ 的范数至多为二。这给出 $0\le q_N(b)\le2$，也给出正算子的扰动上界 $2\operatorname{Tr}Z$。

对任意预解式参数 $a>0$，考虑切口右侧长为 $L$ 的输出区间与左侧长为 $R$ 的输入区间。在到切口的距离坐标 $u,v$ 下，令 $C_{a,L,R}$ 为核 $(a-i(u+v))^{-1}$ 对应的算子。设 $\zeta=(1+i)/\sqrt2$、$\rho=\operatorname{Re}\zeta=1/\sqrt2$，则

$$
\frac1{a-i(u+v)}
=\zeta\int_0^\infty e^{-a\zeta w}e^{-\bar\zeta uw}e^{-\bar\zeta vw}\,dw .
$$

这是因为 $\bar\zeta/\zeta=-i$，且积分中指数衰减率的实部为正。令 $U_L:L^2(0,L)\to L^2(0,\infty)$ 的核为 $e^{-(a\bar\zeta/2+\zeta u)w}$，令 $V_R:L^2(0,R)\to L^2(0,\infty)$ 的核为 $e^{-(a\zeta/2+\bar\zeta v)w}$。在 $U_L^*V_R$ 中第一个指数取共轭，故 $C_{a,L,R}=\zeta U_L^*V_R$。取平方模后对 $w$ 先积分，得

$$
\begin{aligned}
\|U_L\|_2^2
&=\int_0^L\int_0^\infty e^{-\rho(a+2u)w}\,dw\,du\\
&=\int_0^L\frac{du}{\rho(a+2u)}
=\frac1{2\rho}\log(1+2L/a)=\frac1{\sqrt2}\log(1+2L/a).
\end{aligned}
$$

$\|V_R\|_2^2$ 同理，式中的 $L$ 换成 $R$。有限的平方积分保证两因子都是 Hilbert–Schmidt 算子。也可把乘积写成关于 $w$ 的秩一积分，其中输出向量是 $U_L$ 核的共轭，输入向量是 $V_R$ 核的共轭。对两向量的范数之积在 $w$ 上用 Cauchy–Schwarz，所得上界的平方正是上述两个平方积分之积。两个向量随 $w$ 在 $L^2$ 中连续，故被积算子强可测。积分在迹范数下收敛，作弱配对并用 Fubini 定理即可识别其核，且

$$
\|C_{a,L,R}\|_1\le\|U_L\|_2\|V_R\|_2
=\frac1{\sqrt2}\sqrt{\log(1+2L/a)\log(1+2R/a)} .
$$

二块分格去掉该块及其伴随。所去掉的自伴块矩阵平方为 $\operatorname{diag}(C_{a,L,R}^*C_{a,L,R},C_{a,L,R}C_{a,L,R}^*)$，故其迹范数为单个交叉块迹范数的两倍。对于多处切口，可依次在当前区间内部切分并相加各切口代价。

将由 $2N$ 个等长格构成的有限截面在中点切开。中点的二块分格作用于原扰动，所得算子是两个 $N$ 格扰动的直和，因为中点与格边界对齐。分格收缩给出扰动范数之差的下界零。两扰动算子之差恰为中点去掉的交叉块及其伴随。在 [@lem-ou-cauchy-corner-trace] 中取 $a=1$、两边长均为 $L=Nb$，得到

$$
0\le 2L[q_{2N}(b)-q_N(b)]\le\sqrt2\log(1+2L).
$$

在[迹范数有限截面公式](appendix-h-cauchy-crossover.md#sec-ou-cauchy-crossover-fibers)中，块行 $i$、列 $j$ 取 $F_b-C_0(b)$ 的第 $j-i$ 个 Fourier 系数，固定 $b$ 时有 $q_M(b)\to q(b)$。沿 $M=2^jN$ 取极限先得 $0\le q_N(b)\le q(b)\le2$。对 $L\ge1$，沿同一序列将上界作望远镜求和，得

$$
0\le L[q(b)-q_N(b)]
\le\frac1{\sqrt2}\sum_{j\ge0}2^{-j}\log(1+2^{j+1}L)
\le C\log(1+L).
$$

末步用了 $\log(1+2^{j+1}L)\le\log(1+L)+(j+1)\log 2$。对 $L<1$，直接用 $2L\le4\log(1+L)$ 控制差。取 $N=1$ 时 $q_1(b)=0$，得到 $q(b)$ 的长度界。

同一有限截面公式的伸缩表示还给出 $|q_N(b)-q_N(b')|\le2\|p_b-p_{b'}\|_{L^1(0,\infty)}$，其中 $p_b(\omega)=b^{-1}e^{-\omega/b}$。单位格分格固定，且该密度所平均的秩一态均有迹一。密度对 $\log b$ 的导数为 $(\omega/b-1)p_b(\omega)$，其 $L^1$ 范数为 $\int_0^\infty |y-1|e^{-y}dy=2/e$。沿 $\log b$ 积分后在两端分别取固定格长的极限，得到

$$
|q(b)-q(b')|\le(4/e)|\log(b/b')|.
$$

## 平方根距离网格与参考态误差 {#sec-ou-cauchy-finite-window-reference}

在 $t=Av/4$ 下，参考态是 $(2/A)\mathcal K_{J_A}$，其中 $J_A=(-A/4,A/4)$。这是因为 $X$ 在 $v$ 坐标下的核为 $[2\pi(4/A-i(v-v'))]^{-1}$，换元的积分 Jacobian 为 $4/A$，再除以 $W=A/(4\pi)$ 即得因子 $2/A$。任一物理格边界两侧长度均至多 $A/2$。在 [@lem-ou-cauchy-corner-trace] 中取 $a=1$，并计入两个交叉块和归一化，得到每个切口的代价 $O(\log(eA)/A)$。沿实际格边界切分后施加 $1-\Pi$，误差至多再乘二。切分后的扰动按各区间的直和相加。

设某区间 $J$ 由 $N$ 个格组成，格长为 $l_i$，总长为 $L$，平均格长为 $b=L/N$，并设 $\varepsilon=\max_i|l_i/b-1|\le1/2$。从等长格到实际格的递增逐段仿射映射 $\varphi$ 固定 $J$ 的两个端点，在 $J$ 外取恒等。令 $j$ 为各段内部斜率，在拐点令 $j=1$。于是 $|j-1|\le\varepsilon$，对 $j-1$ 积分给出 $|\varphi(u)-\varphi(v)-(u-v)|\le\varepsilon|u-v|$。酉变换 $U_\varphi f=\sqrt j\,f\circ\varphi$ 把实际格投影送到等长格投影。

核 $k$ 的平方根卷积因子以 $J$ 为输入、全线为输出，核为 $\mathbf1_J(v)\lambda(u-v)$，其中

$$
\lambda(z)=\frac1{\sqrt{2\pi}(1/2-iz)},\qquad
\int_{\mathbb R}|\lambda(z)|^2\,dz=1 .
$$

其 Gram 为 $\mathcal K_J$，因为平方根乘子为 $\sqrt{2\pi}\mathbf1_{\xi>0}e^{-\xi/2}$。将因子在输出端和输入端作酉共轭，得到核 $\mathbf1_J(v)\sqrt{j(u)j(v)}\,\lambda(\varphi(u)-\varphi(v))$。其 Gram 为 $U_\varphi\mathcal K_J U_\varphi^*$。原核和变换后核的平方积分都等于 $L$，分别由全线积分与酉不变性得到。在 [@lem-ou-cauchy-slab-gram] 中取预解式参数 $1/2$，并将两个核乘以 $1/\sqrt{2\pi}$。这使因子平方能量与 Gram 差的范数均按 $1/(2\pi)$ 缩放。因此 Gram 差的迹范数至多为 $4\varepsilon L/(1-\varepsilon)$。再用分格的酉对应、$1-\Pi$ 的范数界与平移不变性，得到未归一化的实际扰动与 $Lq_N(b)$ 之差至多为 $8\varepsilon L/(1-\varepsilon)$。

若 $10h\ge1$，两项都在 $[0,2]$，所以 $|\Delta_\sigma-Q(x)|\le2\le20h$。以下设 $10h<1$。令 $T=n\ell$、$\beta=e^{-T}$，并取 $z=\sqrt d$。现有格边界为 $z_j=e^{-j\ell/2}$，$0\le j\le n$。在原模型的 $a=2/A$ 下，两种取整分别给出 $\beta/a\in[1,e^\ell)$ 与 $[1/2,e^\ell/2)$，故 $z_n=\sqrt\beta\le\sqrt{2e/A}<10h$。每一半保留从 $z_0=1$ 到最后一个满足 $z_*\ge10h$ 的边界之间的格。其下一个边界低于 $10h$，所以 $z_*<10e^{\ell/2}h$。切开后舍去 $z<z_*$ 的两端，其合计迹为 $z_*^2$，合计扰动与 $Q(x)$ 中对应的积分各至多为 $2z_*^2=O(h^2)$。若 $z_*=1$，保留格为空，此界仍适用。

每一半先将所有 $z$ 减量大于 $h$ 的保留格各自隔成一个区间。减量 $(1-e^{-\ell/2})z_j$ 随 $j$ 递减，故这些单格先于其余格出现，数目至多为 $1/h$。对其余格依序取总减量不超过 $h$ 的最长连续组。相邻两组的合计减量大于 $h$，否则后一组的首格仍能放入前一组。将相邻组两两配对，组数至多为 $2/h+1$。计入中心和舍去部分的边界，切口总数为 $O(1/h)$，总代价为 $O(\log(eA)/(Ah))=O(h)$。

对保留区间的端点 $z_-<z_+$，令 $d_\pm=z_\pm^2$，并记 $\delta=z_+-z_-$。此区间包含 $N$ 个格，故 $N\ell=\log(d_+/d_-)$，从而

$$
L=\frac A4(d_+-d_-),\qquad
b=\frac x4\frac{d_+-d_-}{\log(d_+/d_-)},\qquad
\frac{2L}{A}=\frac{d_+-d_-}{2}.
$$

$b$ 中的对数平均介于 $d_-$ 和 $d_+$ 之间，因为对数差为 $\int_{d_-}^{d_+}d^{-1}\,dd$。当 $\delta\le h$ 时，几何格长的最大值与最小值之比至多为 $d_+/d_-$。由 $z_-\ge10h$ 得

$$
\varepsilon\le (z_+/z_-)^2-1
\le(2+1/10)\delta/z_-\le1/2,\qquad
|\log((xd/4)/b)|\le2\delta/z_-\quad(d_-\le d\le d_+).
$$

后一个界用到了 $\log(d_+/d_-)=2\log(1+\delta/z_-)$。由 Gram 比较，把实际区间的扰动换成 $(2L/A)q_N(b)$ 的误差为 $O((d_+-d_-)\delta/z_-)=O(\delta^2)$。把 $q_N(b)$ 换成 $q(b)$，代价至多为 $(2C/A)\log(1+L)$。再由 $q$ 的对数连续模，把 $(2L/A)q(b)$ 换成 $\tfrac12\int_{d_-}^{d_+}q(xd/4)\,dd$，误差仍为 $O(\delta^2)$。每一半有 $\sum\delta\le1$ 且各组 $\delta\le h$，故平方误差的和为 $O(h)$。每组的有限截面误差至多为 $C\log(eA)/A$，任意短的组也适用。

对于减量大于 $h$ 的单格，切分后内部扰动为零，而 $b=L$。因为 $d_+/d_-=e^\ell\le e$，有 $xd/4\in[L/e,eL]$。用 $N=1$ 得到的长度界控制这一格的积分，

$$
\frac12\int_{d_-}^{d_+}q(xd/4)\,dd
\le\frac{2L}{A}\sup_{L/e\le w\le eL}q(w)
\le\frac C A\log(1+L).
$$

末步用 $L/w\le e$ 及 $\log(1+eL)\le e\log(1+L)$。单格误差也各为 $O(\log(eA)/A)$。两半窗带有权重 $1/2$ 的积分合起来给出 $Q(x)$ 的保留部分。将切口、舍去区间和各保留区间的界相加，即得 $|\Delta_\sigma-Q(x)|\le Ch$。

## 两态的分离与亏损态系数 {#sec-ou-cauchy-finite-window-contrast}

沿用[迹公式](appendix-h-cauchy-crossover.md#sec-ou-cauchy-crossover-separation)。由 $X=B^2+G$ 和 $T_2=W-g$ 得到

$$
\begin{aligned}
g&=\frac{A\arctan(1/A)+\tfrac12\log(1+A^2)}{2\pi^2}
=\frac{H+1+O(A^{-2})}{2\pi^2},\\
D&=\frac g{T_2}(\eta-\sigma),\qquad
\frac AH\frac g{T_2}=\frac2\pi+O(H^{-1}).
\end{aligned}
$$

其中 $g\ge H/(2\pi^2)$，$T_2\gtrsim A$。令 $\widetilde G$ 为对数深度坐标下两份核 $k_{\mathrm d}(u)=u/(8\pi^2\sinh(u/2))$ 在 $(0,T)$ 上的卷积压缩的直和，在尾格上作零延拓。一致有限宽度比较的证明给出 $\|G-\widetilde G\|_1\le C$ 及 $\Delta_G=2Tk_{\mathrm d}(0)d_\ell+O(1)$。由 $T=H+O(1)$、$k_{\mathrm d}(0)=1/(4\pi^2)$ 和 $0\le d_\ell\le2$ 得 $|\Delta_\eta-d_\ell|\le C/H$。参见 [@thm-ou-order-two-uniform-width-small-spacing]。

令 $r=\ell\lceil(\log H)/\ell\rceil$，以 $E$ 投影到两半窗中满足 $s\ge r$ 的部分。由 $\log H\le r<\log H+1\le H-\log 2-1\le T$，该部分由整格组成。$\sigma$ 在 $v$ 坐标下单位长度的迹为 $1/2$，而 $G$ 的迹密度满足 $\rho_G(v)\lesssim (a+d)^{-1}$，其中 $a=2/A$。此界来自对两个外侧射线积分 $(4\pi^2)^{-1}(a^2+z^2)^{-1}$，用 $(a^2+z^2)^{-1}\le2(a+z)^{-2}$ 即得。于是

$$
\operatorname{Tr}(E\sigma)=e^{-r},\qquad
\operatorname{Tr}((1-E)\eta)\le\frac C H\int_{e^{-r}}^1\frac{dd}{a+d}\le Cr/H .
$$

在深度 $r$ 处沿两个实际格边界切分，所得参考态在 $E$ 与 $1-E$ 之间的块为零。取切分误差的对应块，得 $\|E\sigma(1-E)\|_1\le C\log(eA)/A$。在 $\widetilde G$ 的每个深度区间上，改用到切口的距离 $u,v$，交叉块的核为

$$
k_{\mathrm d}(u+v)=\frac1{4\pi^2}\sum_{j\ge0}(u+v)e^{-(j+1/2)(u+v)}.
$$

这是 $1/\sinh((u+v)/2)$ 的几何级数展开。令 $\alpha=j+1/2$，第 $j$ 项是由 $e^{-\alpha u}$ 和 $u e^{-\alpha u}$ 组成的两个秩一项。它们在半线上的 $L^2$ 范数分别为 $(2\alpha)^{-1/2}$ 和 $1/(2\alpha^{3/2})$，故迹范数由可求和的 $C\alpha^{-2}$ 控制。在开半线上以紧支撑函数配对，识别该迹范数收敛级数的核，再压缩到实际区间。两半合计得 $\|E\widetilde G(1-E)\|_1\le C$。计入 $\|G-\widetilde G\|_1$ 并除以 $g$，得 $\|E\eta(1-E)\|_1\le C/H$。

把各自舍去的对角块的迹与两个交叉块的迹范数相加，得到

$$
\begin{aligned}
\|\eta-E\eta E\|_1&\le C(1+r)/H,\\
\|\sigma-(1-E)\sigma(1-E)\|_1&\le e^{-r}+C\log(eA)/A .
\end{aligned}
$$

令 $U=(1-\Pi)\eta$、$V=(1-\Pi)\sigma$，并令 $U_0,V_0$ 分别为上述压缩所得的扰动。因 $E$ 对应整格，$U_0,V_0$ 支撑正交，于是 $\|U_0-V_0\|_1=\|U_0\|_1+\|V_0\|_1$。三角与反三角不等式给出

$$
0\le\|U\|_1+\|V\|_1-\|U-V\|_1
\le2(\|U-U_0\|_1+\|V-V_0\|_1).
$$

用 $1-\Pi$ 的范数界，以及 $e^{-r}\le H^{-1}$ 和 $\log(eA)/A=(1+H)e^{-H}=O(H^{-1})$，得到上式右端为 $O(R_H)$。

为估计 $2-d_\ell$，令 $\delta_\theta=\operatorname{dist}(\theta,2\pi\mathbb Z)$。亏损态的正混叠和满足 $m_{\mathrm d}(\xi)\le e^{-2\pi|\xi|}$。每个指数向量的平方范数为 $\ell$，与符号中的 $1/\ell$ 抵消。按两个方向对混叠频率求几何和，得

$$
\frac{\operatorname{Tr}F_{\mathrm d,\ell}(\theta)}{\ell k_{\mathrm d}(0)}
\le\frac{2e^{-2\pi\delta_\theta/\ell}}{\ell k_{\mathrm d}(0)(1-e^{-4\pi^2/\ell})}
\le\frac C\ell e^{-2\pi\delta_\theta/\ell}.
$$

混叠频率铺满频率轴，因此相位平均迹等于单格压缩的迹 $\ell k_{\mathrm d}(0)$。对正算子 $S_1,S_2$，有 $\|S_1-S_2\|_1\ge|\operatorname{Tr}S_1-\operatorname{Tr}S_2|$，故迹之和减去差的迹范数至多为两迹较小值的两倍。于是 $2-d_\ell$ 非负，且至多为 $\min(1,(C/\ell)e^{-2\pi\delta_\theta/\ell})$ 的相位平均的两倍。$\delta_\theta$ 在 $(0,\pi)$ 的密度为 $1/\pi$。取 $C\ge1$，将积分延至半线，在 $\delta=\ell\log(C/\ell)/(2\pi)$ 处分段，得

$$
\int_0^\infty \min\left(1,\frac C\ell e^{-2\pi\delta/\ell}\right)d\delta
=\frac{\ell}{2\pi}[1+\log(C/\ell)] .
$$

这给出 $0\le 2-d_\ell\le C\ell\log(e/\ell)$。由两态的加性误差、亏损态比较和参考态误差，以及 $h=\sqrt{(1+H)e^{-H}}\lesssim H^{-1}$，得到 $\Delta_{\eta-\sigma}=d_\ell+Q(x)+O(R_H)$。乘以 $(A/H)g/T_2$ 并用 $0\le d_\ell,Q(x)\le2$，即得全迹范数的对照界。除以二得到半迹范数界。将 $d_\ell$ 改成 $2$ 时，全迹范数下的比较曲线恰增加 $(2/\pi)(2-d_\ell)$，半迹范数下增加其一半。

:::

## 分离 Cauchy 核的坐标与微分交织 {#sec-ou-cauchy-chart-intertwining}

等切口的端点展开源于分离的实 Cauchy 模型。取 $a,d,m>0$，物理核为 $-2\pi i/(d+x-u+2a)$，其中 $0<u<a$ 是输出坐标的范围，$0<x<m$ 是输入坐标的范围。令 $w=d+2a+x$，再取 $p=2-u/a$ 和 $y=(w-2a)^{-1}$。这把两个区间化为 $(1,2)$ 与 $((d+m)^{-1},d^{-1})$。换元时在输出侧乘以 $\sqrt a$、在输入侧乘以 $y^{-1}$，给出 $L^2$ 酉变换。变换后的积分核是 $-2\pi i\sqrt a\,K_a(p,y)$，其中 $K_a(p,y)=(1+apy)^{-1}$。

令 $D_{P,V}$ 表示散度形式的微分表达式，其在变量 $z$ 上的作用为

$$
(D_{P,V}f)(z)=(P f')'(z)+V(z)f(z).
$$

输出与输入两侧的首项系数写成四个因子的乘积，与相应的势一并列为

$$
\begin{aligned}
P_{\mathrm{out}}(z)&=(z-1)(z-2)(d+az)(d+m+az),\\
P_{\mathrm{in}}(z)&=(dz-1)((d+m)z-1)(1+az)(1+2az),\\
V_{\mathrm{out}}(z)&=a(2d+m)(z-3/4)+2a^2(z-3/4)^2,\\
V_{\mathrm{in}}(z)&=3a\bigl(d(d+m)z-(2d+m)/4\bigr)\\
&\quad+a^2\bigl(4d(d+m)z^2-2(2d+m)z+9/8\bigr).
\end{aligned}
$$

在物理矩形上，同一个微分表达式分别变换到这两套坐标中，再各减去标量 $2((2d+m)/4)^2$，便得到上述系数，其中保留了公共因子 $d(d+m)$。将两侧各除以该因子，就得到首项系数分别以 $(p-1)(p-2)$ 和 $(y-(d+m)^{-1})(y-d^{-1})$ 为端点因子的表达式。

::: {.theorem #thm-ou-cauchy-chart-kernel-intertwining title="归一化 Cauchy 坐标中的逐点微分交织" lean="D5/S3/Analytic/Fourier/CauchyDifferentialKernel.chartKernel_intertwines"}
对任意实数 $a,d,m,p,y$，只需 $1+apy\ne0$，便有逐点恒等式

$$
\bigl(D_{P_{\mathrm{out}},V_{\mathrm{out}}}K_a(\cdot,y)\bigr)(p)
=\bigl(D_{P_{\mathrm{in}},V_{\mathrm{in}}}K_a(p,\cdot)\bigr)(y).
$$

当 $y=0$ 时，分母为 $1$，恒等式仍成立。
:::

::: {.proof #pf-ou-cauchy-chart-kernel-intertwining}
固定其中一个坐标时，核是另一个坐标的仿射函数的倒数。求导后将两侧通分到 $(1+apy)^3$，代入上述系数即得相同的多项式分子。

完整证明由 Lean 内核检查。
:::

从逐点恒等式推到零通量定义域上的积分算子交织，需要用端点条件 $P f'\to0$ 消去格林公式的边界项，并验证积分算子及其伴随将各自的源定义域映入目标定义域。待形式化的还有输出侧 Gram 算子在该侧定义域上的交换关系、秩为 $k$ 的主左奇异子空间的不变性，以及该子空间在前 $k$ 个 Legendre 模态上所成的图的解析性。有限带状 Riccati 递推对该图泰勒系数的唯一确定、次数差超过泰勒阶数时系数为零的支撑界，以及比较结论向物理算子的转移，也属于[形式化请求 #2084](https://github.com/the-omega-institute/trureturing-requests/issues/2084)。

下面的等切口端点指派讨论相应有限展开中各项的孔径次数。

## 等切口的有限端点指派 {#sec-ou-cauchy-endpoint-assignment}

在分离的实 Cauchy 模型中，等切口处的有限端点展开给出一组指派项，本节求这些项的最小孔径次数。

在解析等切口上，有限子式的端点展开按孔径参数 $t$ 的幂次分级。每个指派项从互异的通道中选取一组，再将所选通道分别配给行偏移和列偏移。通道按分母层级排列，每层依次为 $L_m,U_m,O_m$。编号 $i\ge0$ 的层级与约化斜率分别为 $m(i)=\lfloor i/3\rfloor$ 和 $g(i)=\lfloor 2i/3\rfloor$，所以第 $m$ 层的斜率依次为 $2m,2m,2m+1$。

令外幂阶数 $n$ 为非负整数，取严格递增的自然数列 $S,R,C$，分别记录所选通道编号、行偏移和列偏移。三个序列均以 $0\le a<n$ 为下标。置换 $\sigma,\tau$ 分别把行偏移和列偏移的位置映到 $S$ 中的位置，两者独立选取。单个指派项的孔径次数为

$$
\begin{aligned}
\mathcal A(S,R,C,\sigma,\tau)
&=2\sum_{a<n}m(S_a)
 +\sum_{a<n}R_a\bigl(1+g(S_{\sigma(a)})\bigr)\\
&\quad+\sum_{a<n}C_a\bigl(1+g(S_{\tau(a)})\bigr).
\end{aligned}
$$

两侧因子 $1+g$ 中的 $1$ 计入外置偏移因子的孔径次数。以 $I_a=a$ 记长度为 $n$ 的初始序列，偏移超额和层级超额为

$$
E(R,C)=\sum_{a<n}\bigl((R_a-a)+(C_a-a)\bigr),
\qquad
B(S)=\sum_{a<n}m(S_a)-\sum_{a<n}m(a).
$$

减法按自然数截断。令 $n=3j+s$，其中 $j=\lfloor n/3\rfloor$，$s\in\{0,1,2\}$，并定义

$$
N(n)=
\begin{cases}
3j(j+1)(2j-1), & s=0,\\
j(6j^2+9j+1), & s=1,\\
6j^3+15j^2+9j+2, & s=2.
\end{cases}
$$

::: {.theorem #thm-ou-cauchy-equal-cut-assignment-minimum title="等切口端点指派的最小孔径次数" lean="D5/S3/Analytic/Fourier/CauchyEqualCutEndpointAssignment.endpoint_assignment_minimum"}
记 $\rho$ 为反序置换，$\rho(a)=n-1-a$。对上述任意严格递增的 $S,R,C$ 和任意两个置换 $\sigma,\tau$，

$$
N(n)+E(R,C)+2B(S)
\le \mathcal A(S,R,C,\rho,\rho)
\le \mathcal A(S,R,C,\sigma,\tau).
$$

规范通道前缀与两侧初始偏移取到全局最小值，即 $\mathcal A(I,I,I,\rho,\rho)=N(n)$。当 $n=0$ 时，序列为空，置换是空集上的唯一置换，次数与超额均为零。
:::

::: {.proof #pf-ou-cauchy-equal-cut-assignment-minimum}
约化斜率随通道编号弱增。由重排不等式，两侧各自把递增的偏移与弱减的权重配对，得到反序指派的最小值。严格递增的自然数列逐项不小于 $I$，所以反序后的权重逐项不小于前缀对应的权重。权重至少为一，故偏移每超出一单位，次数至少增加一。层级总和每超出一单位，次数增加二。

记规范指派的次数为 $P(n)$。加入下一个通道时，原有通道在两侧的偏移都增加一，新通道的偏移为零。因此 $P(n+1)-P(n)=2\bigl(m(n)+n+\sum_{a<n}g(a)\bigr)$。从 $P(0)=0$ 起，按层将斜率 $2m,2m,2m+1$ 分组求和，得到 $N(n)$ 的三个式子。

完整证明由 Lean 内核检查。
:::

## 移动切口正射线上的有限通道指派 {#sec-ou-cauchy-positive-ray-channel-assignment}

等切口模型用一个编号记录通道族与分母层级，按编号反排就能得到弱减的斜率。沿移动切口的正射线 $\varepsilon=tw$（$t\downarrow0$，$w>0$），区间平均的正交多项式展开为每一族、每一层再引入一个次数指标。两块右端窄条的半宽为 $wt^2$，左端窄条的半宽为 $wt/2$，因此同一次数在两类窄条上贡献的孔径幂次不同。

以 $L_{m,h}$、$U_{m,h}$ 表示对应两个倒数端点的右侧通道族，以 $O_{m,h}$ 表示左侧窄条通道族。两个指标 $m,h\in\mathbb N$ 分别是分母展开层级和区间正交多项式次数。通道 $\gamma$ 的基项 $\beta(\gamma)$ 是与偏移无关的孔径次数，斜率 $q(\gamma)$ 是每单位行偏移或列偏移的完整孔径次数，包含等切口模型中外置因子所贡献的单位次数。

| 通道 $\gamma$ | 基项 $\beta(\gamma)$ | 斜率 $q(\gamma)$ |
| --- | --- | --- |
| $L_{m,h},\,U_{m,h}$ | $2m+4h$ | $2m+1$ |
| $O_{m,h}$ | $2m+2h$ | $2m+2$ |

给定长度为自然数 $n$ 的通道表 $\gamma=(\gamma_a)_{0\le a<n}$，用严格递增的自然数列 $R,C$ 记录行偏移和列偏移。置换 $\pi,\tau$ 分别把两侧偏移的位置映到通道表中的位置。沿用初始偏移 $I_a=a$ 与上节的偏移超额 $E(R,C)=\sum_{a<n}((R_a-a)+(C_a-a))$。指派代价为

$$
\begin{aligned}
\mathcal W_\gamma(R,C;\pi,\tau)
&=\sum_{a<n}\beta(\gamma_a)+\sum_{a<n}R_a q(\gamma_{\pi(a)})\\
&\quad+\sum_{a<n}C_a q(\gamma_{\tau(a)}).
\end{aligned}
$$

记 $p$ 为斜率至少为三的通道数，$s$ 为斜率等于二的通道数，其余 $d=n-p-s$ 个通道的斜率均为一。对任意满足 $p+s\le n$ 的自然数 $p,s$，定义计数下界

$$
\begin{aligned}
B_n(p,s)={}&2p+3p(p-1)\\
&+s(s-1)+2s(2p+s-1)\\
&+4\sum_{j<d}\left\lfloor\frac j2\right\rfloor+d(n+p+s-1).
\end{aligned}
$$

减法按自然数截断，空和为零。

::: {.theorem #thm-ou-cauchy-positive-ray-weighted-assignment-bound title="正射线上的加权指派下界" lean="D5/S3/Analytic/Fourier/CauchyPositiveRayChannelGrading.weighted_assignment_bound"}
对任意 $n\in\mathbb N$，设 $\gamma$ 中的通道两两不同，$R,C$ 严格递增，$\pi,\tau$ 是任意两个置换。若置换 $\sigma$ 使 $a\mapsto q(\gamma_{\sigma(a)})$ 弱减，则有

$$
\begin{aligned}
B_n(p,s)&\le \mathcal W_\gamma(I,I;\sigma,\sigma),\\
\mathcal W_\gamma(I,I;\sigma,\sigma)+E(R,C)
&\le \mathcal W_\gamma(R,C;\sigma,\sigma),\\
\mathcal W_\gamma(R,C;\sigma,\sigma)&\le \mathcal W_\gamma(R,C;\pi,\tau).
\end{aligned}
$$

第三个不等式取等当且仅当 $a\mapsto q(\gamma_{\pi(a)})$ 与 $a\mapsto q(\gamma_{\tau(a)})$ 都弱减。同一斜率的通道可在两侧各自重排。
:::

::: {.proof #pf-ou-cauchy-positive-ray-weighted-assignment-bound}
在任一侧，若较大的偏移配到严格较大的斜率，交换这两个通道会使代价减少，减少量是偏移差与斜率差的乘积。因此两侧分别按斜率弱减指派时，恰好取到该偏移下的最小值。严格递增的自然数列逐项不小于 $I$，而每个斜率至少为一，所以从初始偏移改用 $R,C$ 至少增加 $E(R,C)$。

排序后的位置分成三个连续区段，斜率依次为至少三、等于二、等于一。第一组的每个基项至少为二，斜率至少为三。第二组只有 $O_{0,h}$，互异通道的最低基项依次为 $0,2,\ldots,2(s-1)$。第三组在每个基项 $4h$ 上恰有两个通道，故其基项和至少为 $4\sum_{j<d}\lfloor j/2\rfloor$。把各组的基项下界和两侧初始偏移带来的斜率贡献相加，得到 $B_n(p,s)$。

完整证明由 Lean 内核检查。
:::

因而，在固定外幂阶数下寻找最小代价，可以先比较两类斜率的计数，再检验相应的通道能否占据这些位置。

::: {.theorem #thm-ou-cauchy-positive-ray-exterior-assignment-minima title="六至十阶外幂的正射线指派最小值" lean="D5/S3/Analytic/Fourier/CauchyPositiveRayChannelGrading.exterior_assignment_minima"}
令 $n\in\{6,7,8,9,10\}$。记 $M_n$ 及其对应的计数对如下。

| 外幂阶数 $n$ | $M_n$ | 取等的 $(p,s)$ |
| ---: | ---: | --- |
| 6 | 42 | $(0,2),\ (1,1)$ |
| 7 | 60 | $(1,2)$ |
| 8 | 82 | $(1,2)$ |
| 9 | 106 | $(1,2)$ |
| 10 | 134 | $(1,3),\ (2,2)$ |

1. 对任意自然数 $p,s$，若 $p+s\le n$，则 $M_n\le B_n(p,s)$，且 $B_n(p,s)=M_n$ 当且仅当 $(p,s)$ 在表中该阶数的行内。
2. 对任意两两不同的通道表 $\gamma$、严格递增的自然数偏移列 $R,C$ 和置换 $\pi,\tau$，有 $M_n+E(R,C)\le\mathcal W_\gamma(R,C;\pi,\tau)$。
3. 对表中每个计数对，都存在一个长度为 $n$ 的通道表 $\gamma$，其中通道两两不同，斜率弱减，斜率至少为三和等于二的通道数分别为 $p,s$，并且 $\mathcal W_\gamma(I,I;\mathrm{id},\mathrm{id})=M_n$。
:::

::: {.proof #pf-ou-cauchy-positive-ray-exterior-assignment-minima}
固定 $u=p+s$，在整数中将 $B_n(p,s)$ 写成关于 $p$ 的二次式。其依赖 $p$ 的项为 $2p(p+1-u)$，在 $0\le p\le u$ 中最接近 $(u-1)/2$ 的整数处取到最小值。对 $p$ 取最小值后，关于 $u$ 的相邻差为 $4u-2\lfloor u/2\rfloor-4\lfloor(n-u-1)/2\rfloor$，随 $u$ 严格递增。差分在最小点两边由负转正，五个阶数的最小点依次为 $u=2,3,3,3,4$。代回计数下界得到表中各行。对任意指派先按斜率排序，再用上一条下界，即得含偏移超额的估计。

对表中每个 $(p,s)$，从 $(L_{1,0},U_{1,0})$ 取前 $p$ 项，接上 $O_{0,0},\ldots,O_{0,s-1}$，再从 $(L_{0,0},U_{0,0},L_{0,1},U_{0,1},\ldots)$ 取前 $d=n-p-s$ 项。所得序列的三个通道组分别具有斜率三、二、一。各组恰取到证明中的基项下界，故两侧使用初始偏移与恒等置换时，代价恰为 $B_n(p,s)=M_n$。

完整证明由 Lean 内核检查。
:::

这些冻结结论给出有限指派项的孔径次数界及其取等实例。实际移动算子的通道展开、带符号的首项系数、算子范数展开与奇异子空间投影仍由更广的形式化请求跟踪。 [形式化请求 #2090](https://github.com/the-omega-institute/trureturing-requests/issues/2090)

## 左侧 Legendre 射流的一阶变分 {#sec-ou-cauchy-left-jet-variation}

端点指派确定了孔径次数，还要计算沿移动切口的一阶系数。对两侧共用同一偏移元组的斜率二左块，中心移动使每一列的射流升一阶。连续阶的列中，只有末列的替换可能留下非零行列式。

令 $m=n+1$，其中 $n\in\mathbb N$，并以 $0,\ldots,m-1$ 为行列下标。对节点元组 $x=(x_i)_{0\le i<m}$，记

$$
F_h(x)=\frac{1}{h!}\prod_{v=0}^{h-1}\bigl(x-v(v+1)\bigr)
\quad(h\in\mathbb N),\qquad E(x)_{ih}=F_h(x_i).
$$

以 $E(x)[h\gets y]$ 记将第 $h$ 列原位换成列向量 $y$ 后的矩阵。

::: {.theorem #thm-ou-cauchy-left-jet-det-replace-last title="连续射流行列式的末列替换" lean="D5/S3/Analytic/Fourier/CauchyCompound/LeftJetVariation.det_replace_last"}
对每个 $n\in\mathbb N$ 和任意 $x\in\mathbb R^m$，其中 $m=n+1$，有

$$
\det\bigl(E(x)[m-1\gets (F_m(x_i))_i]\bigr)
=\left(\frac{1}{m}\sum_i x_i-\frac{m^2-1}{3}\right)\det E(x).
$$

节点可以重复。
:::

::: {.proof #pf-ou-cauchy-left-jet-det-replace-last}
从 $m!F_m$ 中减去节点多项式 $\prod_i(X-x_i)$，再除以 $m!$。所得多项式在各节点上的取值与 $F_m$ 相同，次数至多为 $m-1$。其 $m-1$ 次项的系数为 $(\sum_i x_i-\sum_{v=0}^{m-1}v(v+1))/m!$。低于 $m-1$ 次的部分只贡献已有列的线性组合，$F_{m-1}$ 的首项系数为 $1/(m-1)!$。比较该阶系数即得等式，整个推导允许 $\det E(x)=0$。

完整证明由 Lean 内核检查。
:::

给定实数 $k,w$ 和同一个实偏移元组 $j=(j_i)_{0\le i<m}$，行、列节点分别为

$$
x_i^+=(k+j_i)(k+j_i+1),\qquad x_i^-=(k-1-j_i)(k-j_i).
$$

记 $B_k(j)=\det E(x^+)\det E(x^-)$。对实速度 $a$，记单侧变分为 $V(x,a)=\sum_h\det\bigl(E(x)[h\gets (a F_{h+1}(x_i))_i]\bigr)$，其中 $0\le h<m$。相反速度下的乘积变分为

$$
M_{k,w}(j)=V(x^+,w/2)\det E(x^-)+\det E(x^+)V(x^-,-w/2).
$$

::: {.theorem #thm-ou-cauchy-left-midpoint-variation title="相反中点速度下的左块变分" lean="D5/S3/Analytic/Fourier/CauchyCompound/LeftJetVariation.left_midpoint_variation"}
对每个 $n\in\mathbb N$、$k,w\in\mathbb R$ 和任意 $j\in\mathbb R^m$，其中 $m=n+1$，有

$$
M_{k,w}(j)=\frac{w}{2m}\left(\sum_i(x_i^+-x_i^-)\right)B_k(j).
$$

此乘积恒等式也适用于奇异块。
:::

::: {.proof #pf-ou-cauchy-left-midpoint-variation}
替换非末列所得的列是下一列的倍数，故只剩两个末列项。对两项应用 [@thm-ou-cauchy-left-jet-det-replace-last]，两侧相同的 $(m^2-1)/3$ 乘以相反的速度后抵消。

完整证明由 Lean 内核检查。
:::

沿 $\varepsilon=tw$ 令 $b(t)=1-wt$。左窄区间的 $v$ 中点为 $(1+b)/2$。行坐标为 $q=v/b$，列坐标为 $q=v$，因此两侧的精确中心与速度为

$$
\begin{aligned}
c_+(t)&=\frac{1+b(t)}{2b(t)}, & c_+'(0)&=w/2,\\
c_-(t)&=\frac{1+b(t)}2, & c_-'(0)&=-w/2.
\end{aligned}
$$

在 $b(t)=0$ 处按 Lean 的约定取 $c_+(t)=0$。对自然数次数元组 $d=(d_i)_i$，取去相位的轮廓 $f_d(q)=P_d(2q-1)=(-1)^dP_d(1-2q)$，其中 $P_d(1)=1$。记射流矩阵 $G(d,c)_{ih}=f_{d_i}^{(h)}(c)$。这里固定 Legendre 标架，并提出投影矩、孔径及行因子，只让中心随 $t$ 变化。

::: {.theorem #thm-ou-cauchy-moving-left-midpoint-derivative title="精确左侧中心处的射流乘积导数" lean="D5/S3/Analytic/Fourier/CauchyCompound/LeftJetVariation.moving_left_midpoint_derivative"}
取任意 $n,k\in\mathbb N$、$w\in\mathbb R$ 及 $m=n+1$ 个自然数偏移 $j_i<k$。令 $d_i^+=k+j_i$，$d_i^-=k-1-j_i$，其中减法按自然数截断。实变量 $t$ 的函数

$$
t\longmapsto \det G(d^+,c_+(t))\,\det G(d^-,c_-(t))
$$

在 $t=0$ 可导，导数为 $M_{k,w}(j)$，其中 $k$ 和各偏移均从自然数视为实数。
:::

::: {.proof #pf-ou-cauchy-moving-left-midpoint-derivative}
两中心在零点都等于 $1$。端点恒等式 $f_d^{(h)}(1)=F_h(d(d+1))$ 由 Legendre 多项式的端点展开得到。链式法则把第 $h$ 阶射流的导数写成中心速度乘以第 $h+1$ 阶射流。行列式的列多线性给出两侧的单列替换和，再对乘积求导即得 $M_{k,w}(j)$。

完整证明由 Lean 内核检查。
:::

为计入给定的速率，设 $\ell_j=-(k+j+\tfrac12)w-\tfrac{3S}{2}(2j+1)$ 为式 (11) 的奇异因子比的对数变分。在原模型中，$S=L+U$ 是两个倒数端点之和。给定的对角标架、行伸缩与两侧密度分摊速率分别贡献 $Sm^2/2$、$wm(m-1)/2$ 和 $wm/2$。用这些输入定义中心化系数

$$
C_{k,S,w}(j)=M_{k,w}(j)+
\left(\sum_i\ell_{j_i}+\frac{(S+w)m^2}{2}\right)B_k(j).
$$

::: {.theorem #thm-ou-cauchy-surviving-left-block-variations title="三射流与二射流左块的变分" lean="D5/S3/Analytic/Fourier/CauchyCompound/LeftJetVariation.surviving_left_block_variations"}
对任意 $k,S,w\in\mathbb R$，令 $J_3=(1,2,3)$、$J_2=(2,3)$，有

$$
\begin{aligned}
M_{k,w}(J_3)&=5kw\,B_k(J_3),\\
M_{k,w}(J_2)&=6kw\,B_k(J_2),\\
C_{k,S,w}(J_3)&=\bigl(-18S+(2k-3)w\bigr)B_k(J_3),\\
C_{k,S,w}(J_2)&=\bigl(-16S+(4k-4)w\bigr)B_k(J_2).
\end{aligned}
$$
:::

::: {.proof #pf-ou-cauchy-surviving-left-block-variations}
节点差为 $2k(2j_i+1)$。在两个元组上，$2j_i+1$ 的均值分别为 $5$ 和 $6$，代入 [@thm-ou-cauchy-left-midpoint-variation] 得到中点项。把给定的速率和分别加到两项上，得到两个中心化系数。

完整证明由 Lean 内核检查。
:::

这些恒等式给出式 (10)–(11) 中斜率二左块的一部分输入。完整的外幂系数、消去射线与奇异模态属于更广的形式化问题。 [形式化请求 #2092](https://github.com/the-omega-institute/trureturing-requests/issues/2092)

## 有限窗中实际格边的切割代价 {#sec-ou-cauchy-true-cell-edge-costs}

沿用先移除截断的精确二阶模型，窗宽参数为 $A>0$。令 $I=(-1,1)$，$P$ 为乘以 $I$ 的示性函数的投影，$K_A$ 为符号 $\mathbf1_{\{\xi>0\}}e^{-2\xi/A}$ 的全线协方差乘子。参考态是 $\sigma=X/W$，其中 $X=(K_AP)^*(K_AP)=PK_A^2P$，$W=\operatorname{Tr}X$。在 $v$ 坐标的 Lebesgue 测度下，酉 Fourier 约定给出 $X$ 在 $I$ 上的核。 [精确模型与 Bloch 纤维](appendix-h-cauchy-crossover.md#sec-ou-cauchy-crossover-model)

$$
\frac1{2\pi}\int_0^\infty e^{-4\xi/A}e^{i\xi(v-v')}\,d\xi
=\frac1{2\pi(4/A-i(v-v'))}.
$$

这是正秩一积分，向量 $v\mapsto e^{i\xi v}$ 在 $L^2(I,dv)$ 上连续依赖于 $\xi$，平方范数为 $2$。因此被积算子的全迹范数为 $(1/\pi)e^{-4\xi/A}$，积分即得 $W=A/(4\pi)$。作坐标变换 $t=Av/4$，对应的酉映射为 $f(v)\mapsto\sqrt{4/A}\,f(4t/A)$。核乘上 Jacobian 因子 $4/A$ 并除以 $W$，得到 $\sigma$ 在宽度归一化坐标中的核

$$
\frac2A\,\frac1{1-i(t-t')},\qquad t,t'\in J_A=(-A/4,A/4).
$$

在 $J_A$ 的一个子区间内于 $t=c$ 切割。令右侧长度为 $L$、左侧长度为 $R$。对右侧输出取 $u=t-c$，对左侧输入取 $v=c-t'$。平移和反射保持 Lebesgue 测度，且 $t-t'=u+v$。因此右上块除去系数 $2/A$ 后为 $C=C_{1,L,R}$。由参考态的自伴性，另一块是它的伴随。在右、左子空间组成的直和上，切割所删去的算子为

$$
\frac2A
\begin{pmatrix}0&C\\ C^*&0\end{pmatrix}.
$$

不带系数的矩阵的平方为 $\operatorname{diag}(CC^*,C^*C)$。取正平方根再取迹，得该次切割在参考态上的全迹范数代价恰为 $(4/A)\|C\|_1$，一侧长度为零时代价为零。 [Cauchy 切割与等长格](#sec-ou-cauchy-finite-window-cuts)

有限窗证明先在中心切开，再在一个半窗中选取舍弃端点区域的实际格边。令 $d=1-|v|$、$z=\sqrt d$、$h=\sqrt{\log(eA)/A}$。当 $0<\ell\le1$ 时，普通格的边界为 $z_j=e^{-j\ell/2}$（$0\le j\le n$），其中采用以下任一种取整。

$$
n=\left\lfloor\frac{\log A-\log 2}{\ell}\right\rfloor
\qquad\text{或}\qquad
n=\left\lfloor\frac{\log A}{\ell}\right\rfloor .
$$

充分大的 $A$ 满足 $z_0=1>10h$，且两种取整均给出 $z_n\le\sqrt{2e/A}<10h$。沿 $z_j$ 递减的顺序，记最后一个满足 $z_j\ge10h$ 的边界为 $z_*$。它的下一格边低于 $10h$，故 $10h\le z_*<10e^{\ell/2}h$。端点一侧 $z<z_*$ 的 $t$ 长度为 $m=Az_*^2/4$，半窗其余部分的长度为 $M=A(1-z_*^2)/4$。当 $A$ 充分大时，两者分别为短边与长边，且对 $0<\ell\le1$ 一致有

$$
25\log(eA)\le m<25e\log(eA),\qquad M\sim A/4 .
$$

由 [@thm-ou-cauchy-unequal-corner] 中的不等长角块估计，这次半窗切割的全迹范数代价为

$$
\frac4A\|C_{1,L,R}\|_1
=\frac2A\log(1+2m)+O(A^{-1})
=\frac2A\log\log A+O(A^{-1}).
$$

也可在同一个半窗内取 $\ell=A^{-2}$，于首个普通格边 $d=e^{-\ell}$ 切割。充分大的 $A$ 下，两种取整均包含这条格边。与中心相邻的格长度为 $m=(A/4)(1-e^{-A^{-2}})$，半窗其余长度为 $M=(A/4)e^{-A^{-2}}$。由指数的 Taylor 展开，$m=(4A)^{-1}(1+O(A^{-2}))$，且 $M\sim A/4$。令 $r=m$、$s=M$，使用长边趋于无穷的短边估计，得到全迹范数代价

$$
\frac4A\|C_{1,L,R}\|_1
=\sqrt{2\pi}\,A^{-3/2}\bigl(1+O(A^{-1})\bigr).
$$

这两个代价均针对参考态的一次格边切割。有限窗整体误差还涉及其余切割及交叉证明中的其他逼近误差。 [平方根距离网格与参考态误差](#sec-ou-cauchy-finite-window-reference)

两侧长度均有限时，还可使用[有限矩形的几何平均界](#lem-ou-cauchy-corner-trace)。

## 等长格 Cauchy 曲线的严格递减 {#sec-ou-cauchy-cell-strict-decrease}

有限窗估计在同一格长 $b$ 下比较有限截面的 $q_N(b)$ 与相位平均后的 $q(b)$。改变格长时，可以在取空间平均 $Q(x)=\int_0^1 q(xd/4)\,dd$ 之前，直接比较 $q(b_1)$ 和 $q(b_2)$。将同一组 Bloch 纤维缩放到单位格后，相位平移与调制的联合平均在每个相位都产生严格的迹范数损失，由此得到格长变化的局部双侧界。[精确模型与 Bloch 纤维](appendix-h-cauchy-crossover.md#sec-ou-cauchy-crossover-model)

::: {.theorem #thm-ou-cauchy-cell-strict-decrease lean="D5/S3/Quantum/Analysis/Hankel/CauchyCellPhaseL1.phaseAverageL1_apply_ae D5/S3/Quantum/Analysis/Hankel/CauchyCellPhaseL1.phaseAverageL1_contraction D5/S3/Quantum/Analysis/Hankel/CauchyCellScaleMixture.modulatedPhaseSample_exponential_integrable D5/S3/Quantum/Analysis/Hankel/CauchyCellScaleMixture.equalCellCircleField_scale_mixture D5/S3/Quantum/Analysis/Hankel/CauchyCellWidthStrict.incoming_exponential_strict D5/S3/Quantum/Analysis/Hankel/CauchyCellWidthModulus.phaseTriangleGap_pos D5/S3/Quantum/Analysis/Hankel/CauchyCellWidthModulus.phaseGap_joint_continuous D5/S3/Quantum/Analysis/Hankel/CauchyCellWidthModulus.profile_drop_bounds D5/S3/Quantum/Analysis/Hankel/CauchyCellWidthModulus.profile_quantitative" title="精确等长格 Cauchy 曲线的严格递减与斜率界"}

在 $H=L^2(0,1)$ 上取 Lebesgue 测度，内积对第二个变量线性。记 $\mathcal S_1(H)$ 为迹类，$\|\cdot\|_1$ 为全迹范数。在相位圆 $\mathbb T=\mathbb R/(2\pi\mathbb Z)$ 上取代表元 $\theta\in[0,2\pi)$ 和概率测度 $d\mu(\theta)=d\theta/(2\pi)$。对算子场，记 $\|S\|_{L^1}=\int_{\mathbb T}\|S(\theta)\|_1\,d\mu(\theta)$。

令 $P_t$ 为到单位向量 $u\mapsto e^{itu}$ 所张成直线的正交投影，令 $M_tf(u)=e^{itu}f(u)$。对 $b>0$，取 $p_b(t)=b^{-1}e^{-t/b}$（$t>0$），并约定 $p_b(t)=0$（$t\le0$）。精确等长格曲线有如下单位格表示。

$$
\begin{aligned}
R_b(\theta)&=2\pi\sum_{j\in\mathbb Z}p_b(\theta+2\pi j)P_{\theta+2\pi j},\\
C_b&=\int_{\mathbb R}p_b(t)P_t\,dt,\\
S_b&=R_b-C_b,\qquad q(b)=\|S_b\|_{L^1}.
\end{aligned}
$$

对 $c>0$，按指数密度 $p_c$ 平均，在 $L^1(\mathbb T;\mathcal S_1(H))$ 上定义一个范数至多为一的有界实线性算子 $T_c$。对任意可积代表元 $S$，下式的 Bochner 积分在几乎每个相位给出 $T_c S$。

$$
(T_c S)(\theta)=\int_0^\infty p_c(t)M_t S(\theta-t\bmod 2\pi)M_t^*\,dt .
$$

采用上述算子场的典范取值时，该积分在每个相位都有定义。对所有 $b,c>0$ 和每个 $\theta\in\mathbb T$，包括相位接缝 $\theta=0$，都有

$$
\|(T_c S_b)(\theta)\|_1
<\int_0^\infty p_c(t)\|S_b(\theta-t\bmod 2\pi)\|_1\,dt .
$$

因此，本节记作 $G(b,c)=q(b)-\|T_c S_b\|_{L^1}$ 的损失严格为正，且关于 $(b,c)$ 联合连续。

对 $0<b_1<b_2$，记 $\alpha=b_1/b_2$。精确恒等式 $S_{b_2}=\alpha S_{b_1}+(1-\alpha)T_{b_2}S_{b_1}$ 在每个相位都成立，且

$$
0<\frac{b_2-b_1}{b_2}G(b_1,b_2)
\le q(b_1)-q(b_2)
\le \frac4e\log\frac{b_2}{b_1}.
$$

对任意 $0<a<B<\infty$，令 $m_{a,B}=\min_{(b,c)\in[a,B]^2}G(b,c)>0$。当 $a\le b_1<b_2\le B$ 时，

$$
\frac{m_{a,B}}{B}(b_2-b_1)
\le q(b_1)-q(b_2)
\le\frac{4}{ea}(b_2-b_1).
$$

因此，$q$ 在 $(0,\infty)$ 上局部绝对连续，且

$$
\frac{m_{a,B}}{B}\le -q'(b)\le\frac{4}{ea}
\qquad\text{a.e. } b\in(a,B).
$$

:::

::: {.proof #pf-ou-cauchy-cell-strict-decrease}
Haar 测度的平移不变性与 Bochner 积分给出相位平均的收缩性。标准有符号算子场若取等号，反复出现的平衡相位样本就必须共用同一个取到迹范数的收缩算子。傅里叶分离排除了这一点。有符号的尺度混合把严格损失转为下界，密度随尺度的变化给出上界和局部斜率估计。

完整证明由 Lean 内核检查。
:::


本证明由 loning 给出。

### 单位格缩放与相位接缝 {#sec-ou-cauchy-cell-strict-seam}

在原格 $L^2(0,b)$ 上记 $e_\xi(x)=e^{i\xi x}$，并用 $f\otimes g$ 表示 $h\mapsto f\langle g,h\rangle$。单格压缩与精确 Bloch 符号分别为

$$
\begin{aligned}
C_0(b)&=\int_0^\infty e^{-\xi}(e_\xi\otimes e_\xi)\,d\xi,\\
F_b(\theta)&=\frac{2\pi}{b}\sum_{\xi_j>0}e^{-\xi_j}(e_{\xi_j}\otimes e_{\xi_j}),\\
\xi_j&=\frac{\theta+2\pi j}{b},\qquad j\in\mathbb Z .
\end{aligned}
$$

对 $e^{-\xi}e^{i\xi(x-y)}$ 积分，得到单格压缩相对于 $dy$ 的核 $(1-i(x-y))^{-1}$。每个 $e_\xi\otimes e_\xi$ 的迹和迹范数均为 $b$，故该压缩是迹类中的 Bochner 积分，且 $\operatorname{Tr}C_0(b)=b$。原曲线为 $b^{-1}\int_{\mathbb T}\|F_b(\theta)-C_0(b)\|_1\,d\mu(\theta)$。

酉算子 $U_b f(u)=\sqrt b\,f(bu)$ 将 $e_\xi\otimes e_\xi$ 共轭为 $bP_{b\xi}$。将 $F_b$ 酉共轭后除以 $b$，即得 $R_b$。对 $C_0(b)$ 作同样的操作，并代入 $t=b\xi$、$d\xi=dt/b$，即得 $C_b$。由迹范数的酉不变性，这给出定理中的归一化。

由 $0<u<1$ 得 $\|M_s-M_t\|_{\mathrm{op}}\le |s-t|$。结合迹类算子理想不等式与酉不变性，映射 $(t,A)\mapsto M_t A M_t^*$ 关于迹范数联合连续，因而 $P_t=M_tP_0M_t^*$ 连续。混叠和的每一项都是 Borel 可测的。在 $[0,2\pi)$ 上，负指标项为零，$j\ge0$ 的各项迹范数至多为 $(2\pi/b)e^{-2\pi j/b}$。级数一致收敛，且

$$
\sup_\theta\|R_b(\theta)\|_1\le\frac{2\pi/b}{1-e^{-2\pi/b}},
\qquad
\|C_b\|_1=\operatorname{Tr}C_b=1.
$$

和式在开弧 $(0,2\pi)$ 上关于迹范数连续，对整数指标重新编号则给出周期性。由于 $p_b(0)=0$，接缝 $\theta=0$ 处的零频项为零。由同一几何级数控制，令 $\theta\uparrow2\pi$ 并将指标 $j\ge0$ 改为 $j+1\ge1$，得到左极限 $R_b(0)$。令 $\theta\downarrow0$，得到右极限 $R_b(0)+(2\pi/b)P_0$。采用接缝处的级数值，所得周期场为 Borel 可测。

用区间 $[2\pi j,2\pi(j+1))$ 铺满频率轴，再逐项积分，得到 $\int_{\mathbb T}R_b\,d\mu=C_b$。各项的迹范数积分之和为 $\int_{\mathbb R}p_b(t)\,dt=1$，所以该等式在 Bochner 积分意义下成立。由此有 $\int_{\mathbb T}\operatorname{Tr}R_b\,d\mu=1$，结合 $R_b,C_b$ 的正性得到 $q(b)\le2$。

### 相位与调制平均 {#sec-ou-cauchy-cell-strict-averaging}

这里的迹类空间可分，Bochner $L^1$ 中的场可在相位零测集上修改以选取 Borel 代表元。由圆周减法的可测性和酉共轭的连续性，$T_c$ 的被积函数联合强可测。由 $p_c$ 的概率归一化、迹范数的酉不变性及 Haar 测度的平移不变性，有

$$
\int_{\mathbb T}\int_0^\infty p_c(t)\|S(\theta-t\bmod 2\pi)\|_1\,dt\,d\mu(\theta)
=\|S\|_{L^1}.
$$

Bochner 版 Fubini 定理给出几乎处处定义的可测积分场，三角不等式给出收缩性。将同一估计用于两个代表元的差，所得 $L^1$ 元素相同。典范场 $R_b,C_b,S_b$ 一致有界，因而对每个 $\theta$ 的积分均存在。共轭和积分保持正性，且由 Haar 测度和迹的不变性，相位积分后的迹也保持不变。

对任意正格宽和任意调制频率概率测度，Lean 验证了典范带符号场[在乘积测度下 Bochner 可积](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellPhaseAveraging.modulatedPhaseSample_integrable)、[样本迹范数在相位和频率上积分等于原曲线值](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellPhaseAveraging.phaseAverage_integral_norm)，以及[平均场的相位平均迹范数上界](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellPhaseAveraging.phaseAverage_norm_le_profile)。

对 $b_2>b_1>0$ 及 $r>0$，在频率轴上计算卷积。

$$
\begin{aligned}
(p_{b_2}*p_{b_1})(r)
&=\frac{e^{-r/b_2}}{b_1b_2}\int_0^r e^{-s(1/b_1-1/b_2)}\,ds\\
&=\frac{e^{-r/b_2}-e^{-r/b_1}}{b_2-b_1}.
\end{aligned}
$$

两个密度都只在正半轴非零，因此 $r\le0$ 时卷积为零，包括 $r=0$。代入 $\alpha=b_1/b_2$，在整条实轴上逐点得到

$$
p_{b_2}=\alpha p_{b_1}+(1-\alpha)(p_{b_2}*p_{b_1}).
$$

固定 $\theta\in[0,2\pi)$ 和 $t>0$，取整数 $k$ 使 $\phi=\theta-t-2\pi k\in[0,2\pi)$。此时

$$
\begin{aligned}
\phi+2\pi j&=\theta+2\pi(j-k)-t,\\
M_tP_{\phi+2\pi j}M_t^*&=P_{\theta+2\pi(j-k)} .
\end{aligned}
$$

当 $j$ 遍历 $\mathbb Z$，$j-k$ 也遍历 $\mathbb Z$。对固定的 $\theta$，输入相位等于接缝 $\phi=0$ 的那些 $t$ 构成可数零测集，重新编号在这些点仍然成立，因为零输入频率在两种编号下的系数都是 $p_b(0)=0$。在 $t=0$，权重 $p_c(0)$ 也为零。因此

$$
(T_c R_b)(\theta)
=2\pi\sum_{j\in\mathbb Z}(p_c*p_b)(\theta+2\pi j)P_{\theta+2\pi j}.
$$

各项的系数非负，所以积分前各项的迹范数之和至多为 $\sup_\phi\|R_b(\phi)\|_1$。该上界关于 $p_c(t)\,dt$ 可积，允许在每个目标相位按迹范数交换求和与积分。目标相位 $\theta=0$ 处的零频系数为 $(p_c*p_b)(0)=0$。对常值场，$M_tP_sM_t^*=P_{t+s}$，且可用 $p_c(t)p_b(s)$ 控制二重积分的迹范数。Bochner 版 Fubini 定理遂给出

$$
T_c C_b=\int_{\mathbb R}(p_c*p_b)(r)P_r\,dr.
$$

在 $R_b$ 和 $C_b$ 的公式中分别代入标量密度的混合恒等式，再相减，即得定理所述的逐相位混合恒等式。

### 迹相等的相位 {#sec-ou-cauchy-cell-strict-crossing}

当 $0<\phi<2\pi$ 时，几何级数给出

$$
\operatorname{Tr}R_b(\phi)=\frac{(2\pi/b)e^{-\phi/b}}{1-e^{-2\pi/b}}.
$$

此函数连续且严格递减，相位均值为一。开弧上的值严格介于两个端点极限之间，所以左端极限严格大于一，右端极限严格小于一。于是存在唯一的 $\phi_*\in(0,2\pi)$，使 $\operatorname{Tr}S_b(\phi_*)=0$。

Lean 验证了[混叠质量的几何级数公式](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellMass.aliasMass_eq_geometric)、[等迹相位的显式方程](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellMass.aliasMass_eq_one_iff)和[开弧内等迹相位的唯一性](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellMass.exists_unique_aliasMass_eq_one)。

在该相位，$R_b(\phi_*)$ 和 $C_b$ 的核都连续延拓到 $[0,1]^2$。对前者，各混叠核 $e^{i(\phi_*+2\pi j)(u-v)}$ 的模为一，且权重可求和，故核级数一致收敛。对后者，积分给出核 $(1-ib(u-v))^{-1}$。在 $(u,v)=(1,0)$，所有混叠项的相位因子都是 $e^{i\phi_*}$，权重之和为一，故两个核在该点的值分别为

$$
e^{i\phi_*},\qquad (1-ib)^{-1}.
$$

Lean 验证了[连续核的变换公式](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellMass.integral_density_exp_I)和[单位滞后处的严格模长不等式](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellMass.equalMass_kernel_separation)。

当 $b>0$ 时，两者模长不同。若两算子相等，则其 Hilbert–Schmidt 核几乎处处相等，由连续性在开方形上处处相等，再取极限也会在闭方形上相等。由此可知 $A_*=S_b(\phi_*)$ 是非零、迹为零的自伴迹类算子，其正部 $(A_*)_+$ 和负部 $(A_*)_-$ 的迹均为正。

Lean 核对了任意实相位下的[带符号迹](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellOscillation.trace_equalCellOscillation_eq)、[自伴性](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellOscillation.equalCellOscillation_selfAdjoint)和[算子非零性](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellEndpointProbe.equalCellOscillation_ne_zero)。在等迹相位，带符号迹为零。

对任意可测集 $E\subset(0,1)$，令 $Q_E$ 为乘以 $\mathbf 1_E$ 的算子，则 $\operatorname{Tr}(Q_E P_t)=\langle e^{it\cdot},Q_Ee^{it\cdot}\rangle=|E|$。将此式用于混叠和与压缩积分，得到 $\operatorname{Tr}(Q_E A_*)=|E|(\operatorname{Tr}R_b(\phi_*)-1)=0$。

Lean 也验证了任意可测集上的[局部化迹公式](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellLocalizedTrace.localized_trace_equalCellOscillation)。

令 $f_j,g_k$ 分别为正部与负部对应严格正特征值 $\lambda_j,\nu_k$ 的正交归一特征向量。特征值之和有限，故两个谱级数均在迹范数下收敛，可逐项与 $Q_E$ 作迹配对。由 Tonelli 定理，对角密度

$$
\rho_+(u)=\sum_j\lambda_j|f_j(u)|^2,\qquad
\rho_-(u)=\sum_k\nu_k|g_k(u)|^2
$$

可积，且 $\int_E\rho_\pm=\operatorname{Tr}(Q_E(A_*)_\pm)$。任意 $E$ 上的两个局部化迹相等，因而 $\rho_+=\rho_-$ 几乎处处成立。共同密度的积分为正，所以它在一个正测度集上取正值。除去零测集，这一集合由可数个交集 $\{|f_j|>0\}\cap\{|g_k|>0\}$ 覆盖，其中至少有一个交集的测度为正。取相应的 $f=f_j$、$g=g_k$。由 Cauchy–Schwarz 不等式，$h=\overline f\,g$ 属于 $L^1(0,1)$，并且在该空间中非零。

### 每个目标相位的严格损失 {#sec-ou-cauchy-cell-strict-phase-loss}

固定 $b,c>0$ 和任意 $\theta\in\mathbb T$，令 $A(t)=M_t S_b(\theta-t\bmod 2\pi)M_t^*$、$X=(T_c S_b)(\theta)$，两者都自伴。假设 $\|X\|_1=\int_0^\infty p_c(t)\|A(t)\|_1\,dt$。取固定的自伴收缩算子 $D=\operatorname{sign}(X)$，令其在 $\ker X$ 上取零，则 $\operatorname{Tr}(DX)=\|X\|_1$。对任意自伴迹类算子 $A=A_+-A_-$，

$$
\|A\|_1-\operatorname{Tr}(DA)
=\operatorname{Tr}((I-D)A_+)+\operatorname{Tr}((I+D)A_-)\ge0.
$$

由迹的循环性，右侧各项分别是 $(I-D)^{1/2}A_+^{1/2}$ 和 $(I+D)^{1/2}A_-^{1/2}$ 的 Hilbert–Schmidt 范数的平方。等号因此迫使 $D$ 在 $A_+$ 的值域闭包上为 $I$，在 $A_-$ 的值域闭包上为 $-I$。将 $D$ 与定义 $X$ 的 Bochner 积分作迹配对，按假设，此非负差值关于 $p_c(t)\,dt$ 的积分为零。由于 $p_c(t)>0$ 对所有 $t>0$ 成立，该差值对 Lebesgue 几乎处处的 $t>0$ 为零。

取 $t_0\in(0,2\pi]$ 使 $\theta-t_0\equiv\phi_*\pmod{2\pi}$。当 $\theta=\phi_*$ 时取 $t_0=2\pi$。每个 $t_n=t_0+2\pi n$（$n\ge0$）的输入相位都是 $\phi_*$。在 $t_n$ 的一个正半轴邻域内，输入相位留在开弧 $(0,2\pi)$ 中。由 $R_b$ 和酉共轭的连续性，$A(t)$ 在该邻域内关于迹范数连续。上述差值也连续，故其几乎处处为零蕴含它在 $t_n$ 处为零。

对每个 $t_n$，由等号条件可知 $M_{t_n}f$ 属于同一个 $D$ 的 $+1$ 特征空间，$M_{t_n}g$ 属于其 $-1$ 特征空间。自伴性使这两个空间正交。因此，对任意 $n,m\ge0$，

$$
0=\langle M_{t_n}f,M_{t_m}g\rangle
=\int_0^1 e^{2\pi i(m-n)u}h(u)\,du.
$$

差 $m-n$ 遍历所有整数，所以 $h$ 在 $\mathbb R/\mathbb Z$ 上的全部 Fourier 系数均为零。每个 Fejér 平均都是这些系数的有限 Fourier 和，因而恒为零。由 $L^1$ 中平移的连续性和归一化 Fejér 核在零点的集中性，Fejér 平均在 $L^1$ 中收敛到 $h$。故 $h=0$ 几乎处处，与 $f,g$ 在正测度集上同时非零矛盾。

因此，每个目标相位的三角不等式都有严格损失。由 Fubini 定理与场范数的可测性，该标量损失可测。利用 Haar 平移不变性对其积分，得 $q(b)-\|T_c S_b\|_{L^1}=G(b,c)>0$。

### 定量界与几乎处处的导数 {#sec-ou-cauchy-cell-strict-bounds}

由精确混合恒等式和 Bochner $L^1$ 的三角不等式，

$$
\begin{aligned}
q(b_2)
&\le \alpha q(b_1)+(1-\alpha)\|T_{b_2}S_{b_1}\|_{L^1}\\
&=q(b_1)-\frac{b_2-b_1}{b_2}G(b_1,b_2).
\end{aligned}
$$

为估计密度变化的影响，在混叠差的积分中用各相位区间铺满频率轴，在压缩差的积分中取迹范数上界。两处均用到 $\|P_t\|_1=1$，得到下列第一个估计。第二个估计来自积分下的三角不等式和 Haar 平移不变性。

$$
\begin{aligned}
\|S_b-S_{b'}\|_{L^1}
&\le 2\|p_b-p_{b'}\|_{L^1(\mathbb R)},\\
\|(T_c-T_{c'})S\|_{L^1}
&\le \|p_c-p_{c'}\|_{L^1(\mathbb R)}\|S\|_{L^1}.
\end{aligned}
$$

当 $t>0$ 时，$\partial_b p_b(t)=b^{-2}e^{-t/b}(t/b-1)$。当 $t\le0$ 时，导数为零。在任一紧参数区间 $[a,B]\subset(0,\infty)$ 上，其绝对值在 $t>0$ 时由 $a^{-2}e^{-t/B}(1+t/a)$ 控制。对局部差商用此可积上界作控制收敛，便可在 $L^1(\mathbb R)$ 中求导。代入 $x=t/b$，得到

$$
\|\partial_b p_b\|_{L^1(\mathbb R)}
=\frac1b\int_0^\infty e^{-x}|x-1|\,dx=\frac{2}{eb}.
$$

在 $x=1$ 处分段，分别积分 $xe^{-x}$ 和 $-xe^{-x}$ 的导数，两段积分各为 $1/e$。由标量微积分基本定理及 Tonelli 定理，$\|p_{b_2}-p_{b_1}\|_{L^1(\mathbb R)}\le(2/e)\log(b_2/b_1)$。再用反三角不等式和第一个密度估计，得 $q(b_1)-q(b_2)$ 的对数上界。

Lean 验证了[相位平均的场距离界](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellPhase.circleField_density_dist_le)、[密度的对数界](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellDensityVariation.density_L1_scale_bound)，以及相位平均的[有序](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellPhase.profile_log_dist_le)与[对称](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellPhase.profile_log_dist_le_abs)对数界。

由收缩性和反三角不等式，

$$
|G(b,c)-G(b',c')|
\le 2\|S_b-S_{b'}\|_{L^1}
+q(b')\|p_c-p_{c'}\|_{L^1(\mathbb R)}.
$$

由密度估计及 $q(b')\le2$，当 $(b',c')\to(b,c)$ 时，右端趋于零。于是 $G$ 联合连续，且在紧集 $[a,B]^2$ 上达到严格为正的最小值 $m_{a,B}$。在下界中用 $b_2\le B$，在上界中用 $\log(b_2/b_1)=\int_{b_1}^{b_2}db/b\le(b_2-b_1)/a$，即得两侧的线性界。

上界表明 $q$ 在每个此类区间上都是 Lipschitz 的，因而在该区间上绝对连续，在其内部几乎处处可导。在可导点对两侧差分界取极限，即得 $-q'$ 的上下界。


## 小乘积端点的高阶项 {#sec-ou-cauchy-small-product-cubic}

以 $y=\theta/b$ 表示相位坐标时，第一混叠项的标量权重在 $y=L=\log(2\pi/b)$ 处降到 $1$。远离交叉点时，秩一比较中由向量重叠产生的修正含有权重差的倒数。靠近交叉点时，精确根式把这一增长截在宽度约为 $bL$ 的区域上。主体区间和交叉点两侧都贡献三阶项，而两侧的对数积分还给出 $\log L$ 项。见[前章的小乘积端点证明](appendix-h-cauchy-crossover.md#pf-ou-cauchy-small-product-expansion)。

沿用前章先移除截断、全权重单载波的二阶 Cauchy 模型。在固定 $A$ 和窗口中心时，先移除 Gaussian 截断，再移除载波。记 $H=\log A$，普通格数 $n$ 取 $\lfloor(H-\log 2)/\ell\rfloor$ 或 $\lfloor H/\ell\rfloor$。沿用前章的 Fourier 正变换相位 $e^{-i\xi v}$、相位概率测度 $d\mu=d\theta/(2\pi)$ 和单位格迹归一化，即 $q(b)=\int_0^{2\pi}\|R_b(\theta)-C_b\|_1\,d\mu$。内积对第二个变量线性，$\|Z\|_1=\operatorname{Tr}|Z|$ 为全迹范数，半迹范数为 $\tfrac12\|Z\|_1$。所有对数均为自然对数。见[小乘积端点的模型与记号](appendix-h-cauchy-crossover.md#sec-ou-cauchy-small-product-expansion)。

::: {.theorem #thm-ou-cauchy-small-product-cubic title="Cauchy 小乘积端点的含对数三阶项" status="written-proof" proof="pf-ou-cauchy-small-product-cubic" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H, Higher-Order Terms at the Small-Product Endpoint and its proof" request="https://github.com/the-omega-institute/trureturing-requests/issues/2000"}

令 $L=\log(2\pi/b)$。当 $b\downarrow0$ 时，单格亏量满足

$$
\begin{aligned}
2-q(b)
&=\frac b\pi(L+1)-\frac{7b^3L^3}{36\pi}
  +\frac{b^3L^2\log L}{6\pi}+O(b^3L^2).
\end{aligned}
$$

对每个固定的 $c>0$，先沿 $A\to\infty$、$\ell\to0$、$A\ell\to c$ 取交叉极限，两种取整可沿序列任意交替。记参考态扰动的极限为 $Q(c)$，经 $A/H$ 缩放的全迹范数对照扰动的极限为 $\Phi(c)$。再令 $c\downarrow0$，取 $L_c=\log(8\pi/c)$，参考态及全、半迹范数对照曲线的端点亏量分别为

$$
\begin{aligned}
2-Q(c)
&=\frac{c}{8\pi}\left(L_c+\frac32\right)
  -\frac{7c^3L_c^3}{9216\pi}
  +\frac{c^3L_c^2\log L_c}{1536\pi}+O(c^3L_c^2),\\
\frac8\pi-\Phi(c)
&=\frac{c}{4\pi^2}\left(L_c+\frac32\right)
  -\frac{7c^3L_c^3}{4608\pi^2}
  +\frac{c^3L_c^2\log L_c}{768\pi^2}+O(c^3L_c^2),\\
\frac4\pi-\frac{\Phi(c)}2
&=\frac{c}{8\pi^2}\left(L_c+\frac32\right)
  -\frac{7c^3L_c^3}{9216\pi^2}
  +\frac{c^3L_c^2\log L_c}{1536\pi^2}+O(c^3L_c^2).
\end{aligned}
$$

:::

::: {.proof #pf-ou-cauchy-small-product-cubic}
证明由 loning 给出。

### 第一混叠项的精确修正 {#sec-ou-cauchy-small-product-cubic-reduction}

沿用 $M=2\pi/b$、$y=\theta/b$、$t=Me^{-y}$ 和 $z=y-L$，于是 $t=e^{-z}$，且 $d\mu=b\,dy/(2\pi)$。对正迹类算子沿用 $\mathcal G(U,V)=\operatorname{Tr}U+\operatorname{Tr}V-\|U-V\|_1$。由于 $\int\operatorname{Tr}R_b\,d\mu=\operatorname{Tr}C_b=1$，$2-q(b)$ 等于 $\int \mathcal G(R_b,C_b)\,d\mu$。保留第一混叠项 $tP_\theta$ 的积分误差至多为 $2e^{-M}$。再用均值频率处的投影 $P_b$ 代替 $C_b$，逐相位误差至多为 $2\min(b^2,t)$，积分后为 $O(b^3L)$。这两个界均来自[前章的混叠项与均值投影估计](appendix-h-cauchy-crossover.md#sec-ou-cauchy-small-product-aliases)。

记 $f_\alpha(u)=e^{i\alpha u}$，$P_\alpha$ 为相应的单位格秩一投影，并令 $\delta=(1-|\langle f_b,f_\theta\rangle|^2)^{1/2}$。沿用前章的秩一公式 $\mathcal G(tP_\theta,P_b)=2\min(t,1)-E$，其中 $E=\sqrt{(t-1)^2+4t\delta^2}-|t-1|$，且 $\delta\le b|y-1|$、$0\le E\le2\sqrt t\,\delta$。标量项的积分为 $(b/\pi)(L+1)-2e^{-M}$，相位接缝的单点不影响积分。见[权重相等处的秩一比较](appendix-h-cauchy-crossover.md#sec-ou-cauchy-small-product-crossing)。

保留精确修正可得

$$
2-q(b)=\frac b\pi(L+1)-\frac b{2\pi}\int_0^M E\,dy+O(b^3L).
$$

令 $\beta=\theta-b=b(y-1)$。对内积直接积分得 $\langle f_b,f_\theta\rangle=e^{i\beta/2}\operatorname{sinc}(\beta/2)$，其中 $\operatorname{sinc}(x)=\sin(x)/x$ 在零点延拓为 $1$。将重叠模平方写成单位正方形上的余弦积分，可得

$$
\begin{aligned}
\delta^2
 &=\int_0^1\int_0^1[1-\cos(\beta(u-v))]\,du\,dv\\
 &=\frac{\beta^2}{12}+R(\beta),\qquad
 |R(\beta)|\le\frac{|\beta|^4}{360}.
\end{aligned}
$$

这是因为 $1-\cos x$ 的二次 Taylor 余项由 $|x|^4/24$ 控制，而单位正方形上 $|u-v|$ 的二阶、四阶矩依次为 $1/6$、$1/15$。此外，$\sqrt{1+x}$ 在 $x\ge0$ 上的二阶导数介于 $-1/4$ 和 $0$ 之间。对 $t\ne1$，以 $x=4t\delta^2/(t-1)^2$ 展开，得到带误差的二次近似

$$
0\le \frac{2t\delta^2}{|t-1|}-E
\le\frac{2t^2\delta^4}{|t-1|^3}.
$$

### 主体区间与交叉点两侧 {#sec-ou-cauchy-small-product-cubic-crossing}

取 $r=bL$。对充分小的 $b$，有 $L>2$、$r<1$、$L+1<M$。以下各误差界的常数均可取为绝对常数。在主体区间 $0\le y\le L-1$，有 $t\ge e$，因而 $t/(t-1)=1+O(e^{y-L})$，且 $t^2/(t-1)^3=O(e^{y-L})$。这里 $\delta\le r$，而 $\int_0^{L-1}e^{y-L}\,dy\le1$。上式中的二次近似误差积分为 $O(r^4)$，将 $t/(t-1)$ 换成 $1$ 的误差为 $O(r^2)$。重叠的 Taylor 余项积分为 $O(b^4L^5)=O(r^2)$，因为 $b=2\pi e^{-L}$。所以

$$
\int_0^{L-1}E\,dy
=\frac{b^2}{6}\int_0^{L-1}(y-1)^2\,dy+O(r^2)
=\frac{b^2L^3}{18}+O(r^2).
$$

在交叉点内区间 $|z|<r$，$t$ 有界且 $\delta=O(r)$。用根式的界 $E\le2\sqrt t\,\delta$，可知 $E=O(r)$，在 $t=1$ 处也成立。内区间宽 $2r$，故积分贡献为 $O(r^2)$。

在左侧 $-1\le z\le-r$ 和右侧 $r\le z\le1$，由指数函数的 Taylor 展开及 $|e^z-1|\ge e^{-1}|z|$，可得

$$
\begin{aligned}
\frac{t}{|t-1|}
 &=\frac1{|e^z-1|}=\frac1{|z|}+O(1),\\
\delta^2
 &=\frac{r^2}{12}+O(r^2/L+r^4).
\end{aligned}
$$

第二式来自 $y-1=L+z-1$ 和重叠展开。这里 $t$ 有界，且由中值定理有 $|t-1|\ge e^{-1}|z|$。因此二次近似的误差在每侧积分至多为 $O(r^4\int_r^1 s^{-3}\,ds)=O(r^2)$。在主项中将权重比换成 $1/|z|$ 的积分误差为 $O(r^2)$。再将 $\delta^2$ 换成 $r^2/12$，每侧误差为 $O((r^2/L+r^4)\log(1/r))=O(r^2)$，因为 $\log(1/r)=L-\log L-\log(2\pi)$ 且 $r^2L\to0$。每侧于是贡献 $(r^2/6)\log(1/r)+O(r^2)$，两侧合计 $(r^2/3)\log(1/r)+O(r^2)$。

在上尾 $L+1\le y\le M$，由 $1-t\ge1-e^{-1}$、$\delta\le b|y-1|$ 及二次上界，有

$$
\int_{L+1}^{M}E\,dy
 \le C b^2\int_1^\infty e^{-z}(L+z-1)^2\,dz=O(r^2).
$$

指数权重的零阶与二阶矩有限，故此界在整个上尾成立。合计各区间，得到

$$
\begin{aligned}
\int_0^M E\,dy
 &=\frac{b^2L^3}{18}+\frac{b^2L^2}{3}\log(1/r)+O(b^2L^2)\\
 &=\frac{7b^2L^3}{18}-\frac{b^2L^2}{3}\log L+O(b^2L^2).
\end{aligned}
$$

在单格亏量公式中，该积分的系数为 $-b/(2\pi)$。代入即得两个三阶项的系数和 $O(b^3L^2)$ 余项，前面沿用的 $O(b^3L)$ 误差也被这个余项吸收。

### 按物理距离取平均 {#sec-ou-cauchy-small-product-cubic-average}

在固定正乘积 $c$ 的交叉极限中，$\Delta_\sigma\to Q(c)$，$(A/H)\Delta_D\to\Phi(c)=(2/\pi)(2+Q(c))$。距相邻窗口端点 $d=1-|v|$ 处的普通格在坐标 $Av/4$ 下宽为 $(A/4)(1-e^{-\ell})d$，极限为 $cd/4$。该坐标中的迹密度 $2/A$ 给每半窗的距离测度 $dd/2$，合起来得到 $dd$。所以 $2-Q(c)=\int_0^1[2-q(cd/4)]\,dd$。这里使用 [@thm-ou-order-two-cauchy-crossover] 和[前章的距离坐标归一化](appendix-h-cauchy-crossover.md#sec-ou-cauchy-small-product-physical-cells)。

对 $0<d\le1$，代入 $b=cd/4$，令 $w=\log(1/d)$，则 $L=L_c+w$。$c$ 充分小时，整个距离区间共用同一单格余项常数，故余项除以 $c^3L_c^2$ 后由 $C d^3(1+w)^2$ 控制。若 $L_c\ge1$，二项式展开给出 $|(L_c+w)^3-L_c^3|\le C L_c^2(w+w^2+w^3)$。对 $F(x)=x^2\log x$，在 $x\ge1$ 时有 $0\le F'(x)\le3x^2$，故 $|F(L_c+w)-F(L_c)|\le3L_c^2w(1+w)^2$。乘上 $b^3=c^3d^3/64$ 后，这两项替换误差的积分都是 $O(c^3L_c^2)$，因为 $d^3\,dd$ 在换元并颠倒积分上下限后成为 $e^{-4w}\,dw$。又因 $\int_0^1 d^3\,dd=1/4$，距离平均将两个单格三阶项的系数均乘以 $1/256$。

主项用 $\int_0^1 d\,dd=1/2$ 和 $\int_0^1 d\log(1/d)\,dd=1/4$ 精确积分，得

$$
\frac{c}{4\pi}\int_0^1 d\left(L_c+1+\log\frac1d\right)\,dd
=\frac{c}{8\pi}\left(L_c+\frac32\right).
$$

这给出 $2-Q(c)$ 的展开。由 $8/\pi-\Phi(c)=(2/\pi)(2-Q(c))$ 得到全迹范数对照的亏量，再把整个展开乘以 $1/2$，即得半迹范数对照的亏量。两者均在固定 $c>0$ 的交叉极限完成后令 $c\downarrow0$。
:::
