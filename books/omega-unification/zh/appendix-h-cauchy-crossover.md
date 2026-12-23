# 有限宽度—间距乘积下的二阶 Cauchy 对照

当窗宽参数 $A$ 增大、对数深度间距 $\ell$ 缩小时，乘积 $A\ell$ 决定全线参考态的分格扰动。极细间距下，参考态和越界亏损态各贡献两个单位的全迹范数扰动。有限正乘积下，参考态的贡献随距端点的距离而变，亏损态的贡献仍趋于二。见 [@thm-ou-order-two-ultrafine-contrast]。

在使 Cauchy 核的宽度等于一的坐标中，距端点 $d$ 处的普通格趋于长度 $cd/4$，其中 $c=\lim A\ell$。等长格间的平移给出 Bloch 相位。在每一相位上减去单格压缩，再对全迹范数取相位平均，就得到该处的参考态扰动系数。沿窗内的距离取平均，便得到整个窗的贡献。

## 精确模型与 Bloch 纤维 {#sec-ou-cauchy-crossover-model}

在固定 $A$ 与固定窗中心时先移除 Gaussian 截断，并消去单一全权重载波。以窗中心为原点，此时协方差在 $L^2((-A,A),dy/(2A))$ 上相对于 $dy'/(2A)$ 的核恰为 $(1-i(y-y')/2)^{-1}$。以下所有极限均从这个协方差出发。对数取自然对数，复 Hilbert 空间的内积对第二个变量线性。记 $\|Z\|_1=\operatorname{Tr}|Z|$ 为全迹范数，$\|L\|_2$ 为 Hilbert–Schmidt 范数，半迹范数取 $\tfrac12\|Z\|_1$。采用酉 Fourier 变换及其逆变换

$$
\begin{aligned}
\widehat f(\xi)&=(2\pi)^{-1/2}\int_{\mathbb R}e^{-i\xi v}f(v)\,dv,\\
f(v)&=(2\pi)^{-1/2}\int_{\mathbb R}e^{i\xi v}\widehat f(\xi)\,d\xi .
\end{aligned}
$$

这两个变换延拓到 $L^2$。令 $H=\log A\ge6$，$a=2/A$，$I=(-1,1)$，并令 $P=P_I$ 为 $L^2(\mathbb R)$ 上乘以 $I$ 的示性函数的投影。输入空间与态空间均为 $L^2(I,dv)$，通过零延拓视为全线空间的子空间。

$$
\begin{aligned}
K_A&=\mathcal F^{-1}M_{\mathbf1_{\xi>0}e^{-a\xi}}\mathcal F,
& k_A(v-w)&=\frac1{2\pi(a-i(v-w))},\\
B&=PK_AP, & L_0&=K_AP,\qquad C=(1-P)K_AP,\\
X&=L_0^*L_0,\qquad G=C^*C, &
W&=\operatorname{Tr}X,\qquad g=\operatorname{Tr}G,\qquad T_2=\operatorname{Tr}B^2 .
\end{aligned}
$$

参考态、亏损态与二阶对照分别为

$$
\sigma=X/W,\qquad \eta=G/g,\qquad D=\sigma-B^2/T_2.
$$

二阶的对照除数是 $2-1=1$。取 $0<\ell\le1$，采用下列任一普通格数，并令 $T=n\ell$。

$$
n=\left\lfloor\frac{H-\log 2}{\ell}\right\rfloor
\qquad\text{or}\qquad
n=\left\lfloor\frac H\ell\right\rfloor .
$$

在 $I$ 的每一半上，令 $d(v)=1-|v|$，$s=-\log d(v)$。普通格为 $j\ell\le s<(j+1)\ell$（$0\le j<n$），每一半各有一格尾部 $s\ge T$。格端点的归属可以相差零测集。记 $P_J$ 为乘以格 $J$ 的示性函数的投影，分格压缩与其全迹范数扰动为

$$
\Pi Z=\sum_J P_J Z P_J,\qquad \Delta_Z=\|(1-\Pi)Z\|_1 .
$$

令 $b>0$，以 $C_0(b)$ 表示核 $k(t-t')=(1-i(t-t'))^{-1}$ 在 $L^2(0,b)$ 上的压缩。记 $e_\xi(t)=e^{i\xi t}$，并记 $(f\otimes p)u=f\langle p,u\rangle$。在长度为 $b$ 的格上，$\|e_\xi\|^2=b$。相位的概率测度为 $d\mu(\theta)=d\theta/(2\pi)$，Bloch 符号是 $2\pi$ 周期的。

$$
\begin{aligned}
\xi_j&=(\theta+2\pi j)/b,\\
F_b(\theta)&=\frac{2\pi}{b}\sum_{j\in\mathbb Z:\,\xi_j>0}
e^{-\xi_j}(e_{\xi_j}\otimes e_{\xi_j}),\\
q(b)&=\frac1b\int_0^{2\pi}\|F_b(\theta)-C_0(b)\|_1\,d\mu(\theta),\\
Q(c)&=\int_0^1 q(cd/4)\,dd\quad(0<c<\infty),\qquad Q(0)=2,\qquad Q(\infty)=0.
\end{aligned}
$$

亏损态使用乘子 $m_{\mathrm d}(\xi)=1/(4\cosh^2(\pi\xi))$。其卷积核记作 $k_{\mathrm d}$，满足 $k_{\mathrm d}(0)=1/(4\pi^2)$。令 $C_{\mathrm d,\ell}$ 为卷积在 $L^2(0,\ell)$ 上的压缩，并写 $\omega_j=(\theta+2\pi j)/\ell$。

$$
\begin{aligned}
F_{\mathrm d,\ell}(\theta)&=\frac1\ell\sum_{j\in\mathbb Z}m_{\mathrm d}(\omega_j)
(e_{\omega_j}\otimes e_{\omega_j}),\\
d_\ell&=\frac1{\ell k_{\mathrm d}(0)}
\int_0^{2\pi}\|F_{\mathrm d,\ell}(\theta)-C_{\mathrm d,\ell}\|_1\,d\mu(\theta).
\end{aligned}
$$

## 输入区间变换下的稳定性 {#sec-ou-cauchy-slab-gram}

::: {.lemma #lem-ou-cauchy-slab-gram title="小变形下的 Cauchy 区间 Gram 稳定性" lean="D5/S3/Analytic/Fourier/CauchySlabGram.cauchy_slab_gram"}
固定 $a>0$、$\epsilon<1$ 和输入区间 $J=[l,h]$。设 $\varphi,j:\mathbb R\to\mathbb R$，其中 $j$ 可测，并满足

$$
 |j(x)-1|\le\epsilon,\qquad
 |\varphi(x)-\varphi(y)-(x-y)|\le\epsilon|x-y|
 \quad(x,y\in\mathbb R).
$$

取积分核

$$
 K(x,y)=\frac{\mathbf 1_J(y)}{a-i(x-y)},\qquad
 L(x,y)=\frac{\mathbf 1_J(y)\sqrt{j(x)j(y)}}{a-i(\varphi(x)-\varphi(y))}.
$$

两核均属于 $L^2(\mathbb R^2)$。它们在复空间 $L^2(\mathbb R)$ 上的积分算子 $U,V$ 满足

$$
 \|V-U\|_2^2\le\left(\frac{2\epsilon}{1-\epsilon}\right)^2\|U\|_2^2.
$$

差 $V^*V-U^*U$ 为迹类。若 $\|V\|_2^2\le\|U\|_2^2$，则

$$
 \|V^*V-U^*U\|_1\le\frac{4\epsilon}{1-\epsilon}\|U\|_2^2.
$$
:::

::: {.proof #pf-ou-cauchy-slab-gram}
权重界蕴含 $\epsilon\ge0$，并保证 $j$ 为正。位移误差界给出 $\varphi$ 的 Lipschitz 常数 $1+\epsilon$。分子的变化与两分母倒数之差分别由 $\epsilon|K(x,y)|/(1-\epsilon)$ 控制。对核的模平方界积分，即得 Hilbert–Schmidt 估计。利用恒等式 $V^*V-U^*U=V^*(V-U)+(V-U)^*U$ 和 Hilbert–Schmidt 算子的乘积不等式，即得迹类性质与迹范数界。完整证明由 Lean 内核检查。
:::

## 交叉极限与端点判据 {#sec-ou-cauchy-crossover-theorem}

有限窗中如何使用这一极限，可见[二阶 Cauchy 对照的有限窗误差](appendix-h-cauchy-finite-window.md)。该节给出实际乘积 $x=A\ell$ 的一致误差界。局部系数还满足[严格递减定理](appendix-h-cauchy-finite-window.md#thm-ou-cauchy-cell-strict-decrease)，在每个正格宽紧区间上的下降量都有统一的正线性下界。

::: {.theorem #thm-ou-order-two-cauchy-crossover title="二阶 Cauchy 对照的有限乘积交叉极限" status="written-proof" proof="pf-ou-order-two-cauchy-crossover" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H, Crossover Limit and Endpoint Criteria and its proof" request="https://github.com/the-omega-institute/trureturing-requests/issues/1989"}

在上述先移除截断的模型中，令 $x=A\ell$。当 $H\ge6$、$0<\ell\le1$ 时，下列估计的常数对两种取整方式均为绝对常数。

$$
\begin{aligned}
|\Delta_\eta-d_\ell|&=O(H^{-1}),\qquad d_\ell\longrightarrow 2\quad(\ell\downarrow0),\\
0\le \Delta_\eta+\Delta_\sigma-\Delta_{\eta-\sigma}
&=O\!\left(\sqrt{\frac{\log(eH)}H}\right),\\
0\le \Delta_\sigma&\le C_*\frac{1+\log x}{\sqrt x}
\quad(x\ge1),\\
0\le 2-\Delta_\sigma&\le C_*\bigl[x\log(e/x)+A^{-1}\bigr]
\quad(0<x\le1).
\end{aligned}
$$

单格函数 $q$ 在 $(0,\infty)$ 上连续、单调不增，满足 $0<q(b)<2$，在零处的极限为 $2$，在无穷远处的极限为 $0$。沿任意满足 $A\to\infty$、$\ell\to0$、$A\ell\to c\in[0,\infty]$ 的序列，两种取整方式可任意交替，且

$$
\begin{aligned}
\Delta_\sigma&\longrightarrow Q(c),\\
\frac AH\Delta_D&\longrightarrow \Phi(c)=\frac2\pi[2+Q(c)],\\
\frac AH\,\frac12\Delta_D&\longrightarrow \frac1\pi[2+Q(c)].
\end{aligned}
$$

$\sigma$ 与 $\eta$ 的半迹范数扰动分别趋于 $Q(c)/2$ 和 $1$。全迹范数的极限曲线 $\Phi$ 在 $[0,\infty]$ 上连续，在 $(0,\infty)$ 上严格递减，两个端点值为 $8/\pi$ 和 $4/\pi$。在 $A\to\infty$、$\ell\to0$ 的序列中，$\frac AH\Delta_D\to8/\pi$ 当且仅当 $A\ell\to0$，而 $\frac AH\Delta_D\to4/\pi$ 当且仅当 $A\ell\to\infty$。半迹范数的对应判据使用 $4/\pi$ 和 $2/\pi$。
:::

::: {.proof #pf-ou-order-two-cauchy-crossover}
证明由 loning 给出。设 $H=\log A\ge6$，$0<\ell\le1$，$a=2/A$，$I=(-1,1)$，取

$$
n=\left\lfloor\frac{H-\log 2}{\ell}\right\rfloor
\qquad\text{or}\qquad n=\left\lfloor\frac H\ell\right\rfloor,\qquad T=n\ell .
$$

在 $I$ 的两半分别以 $s=-\log(1-|v|)$ 为深度，每半取普通格 $j\ell\le s<(j+1)\ell$（$0\le j<n$）及各自的尾格 $s\ge T$。对这些格的分格压缩记作 $\Pi$。全文用 $\Delta_Z=\|(1-\Pi)Z\|_1$，其中 $\|Z\|_1=\operatorname{Tr}|Z|$。

从 $L^2((-A,A),dy/(2A))$ 到 $L^2(I,dv)$ 的酉映射为 $f\mapsto f(A\,\cdot)/\sqrt2$。归一化前，给定协方差变为 Lebesgue 测度下的核

$$
\tfrac12(1-iA(v-w)/2)^{-1}=(2\pi/A)k_A(v-w),
\qquad k_A(v-w)=[2\pi(a-i(v-w))]^{-1}.
$$

按酉 Fourier 约定反演单侧乘子 $\mathbf1_{\xi>0}e^{-a\xi}$ 即得 $K_A$ 的核 $k_A$。在归一化平方中，公因子 $2\pi/A$ 抵消。写 $P=P_I$，$L_0=K_AP$，$B=PK_AP$，$C=(1-P)K_AP$，$X=L_0^*L_0$，$G=C^*C$。相应归一化是 $\sigma=X/W$，$\eta=G/g$，$D=\sigma-B^2/T_2$，其中 $W=\operatorname{Tr}X$，$g=\operatorname{Tr}G$，$T_2=\operatorname{Tr}B^2$。

### 迹与两种态的空间分离 {#sec-ou-cauchy-crossover-separation}

两个输出投影正交，故 $X=B^2+G$。对全线输出，平方核积分在每一输入点 $v$ 上相同。对 $I$ 内输出，积分使用 $I$ 与其平移在位移 $0\le z\le2$ 下的重叠长度 $2-z$。这两次平方积分也说明相应 Gram 算子属于迹类。

$$
\begin{aligned}
W&=\frac2{4\pi^2}\int_{\mathbb R}\frac{dz}{a^2+z^2}=\frac{A}{4\pi},\\
T_2&=\frac1{2\pi^2}\int_0^2\frac{2-z}{a^2+z^2}\,dz
=\frac{A\arctan A-\frac12\log(1+A^2)}{2\pi^2},\\
g&=\frac{A\arctan(1/A)+\frac12\log(1+A^2)}{2\pi^2}
=\frac{H+1+O(A^{-2})}{2\pi^2}.
\end{aligned}
$$

由此 $g\ge H/(2\pi^2)$。限制第二个积分到 $0<z<a$ 给出 $T_2\gtrsim A$。下文的 $\lesssim$ 表示只差一个绝对乘法常数的不等式。由 $g/W=O(H/A)$ 与 $H/A=O(H^{-1})$，得到

$$
D=\frac g{T_2}(\eta-\sigma),\qquad r_A=\frac AH\frac g{T_2}=\frac2\pi+O(H^{-1}).
$$

对同一输出空间的 Hilbert–Schmidt 因子有 $\|R^*S\|_1\le\|R\|_2\|S\|_2$。对有限秩因子，将乘积与有界收缩算子作迹配对，再用 Hilbert–Schmidt 的 Cauchy–Schwarz 不等式及迹范数对偶性即得。由有限秩逼近和迹类的完备性可推广到一般因子。在差中加减 $R^*S$，得到

$$
\|R^*R-S^*S\|_1\le(\|R\|_2+\|S\|_2)\|R-S\|_2 .
$$

对各格独立取符号，把相应对角酉算子的共轭作平均，就得到 $\Pi$。因此 $\Pi$ 在迹范数下收缩，且由迹的循环性保迹。它与任意格并集的压缩可交换，$1-\Pi$ 的范数至多为 $2$，故对 $Z\ge0$ 有 $\Delta_Z\le2\operatorname{Tr}Z$。

两个尾格各有长度 $\beta=e^{-T}$。按两种取整的顺序，取整误差给出

$$
T=H+O(1),\qquad \beta/a\in[1,e^\ell)\quad\text{or}\quad [1/2,e^\ell/2).
$$

对任意可测输入区域 $S$，Gram 算子在该区域的迹是 $\operatorname{Tr}(P_S L^*L)=\|LP_S\|_2^2$。$L_0$ 的平方核在全线输出上的积分为 $W/2$，故 $\operatorname{Tr}(P_S\sigma)=|S|/2$。对 $C$ 的两个外侧射线作积分，得到 $G$ 的输入密度

$$
\rho_G(v)=\frac1{4\pi^2}\left(\int_{1+v}^\infty\frac{dz}{a^2+z^2}
+\int_{1-v}^\infty\frac{dz}{a^2+z^2}\right)\lesssim (a+d(v))^{-1}.
$$

最后的界用到 $(a^2+z^2)^{-1}\le2(a+z)^{-2}$。令 $r=\ell\lceil(\log H)/\ell\rceil$，令 $E$ 投影到两侧 $s\ge r$ 的区域。因 $r<\log H+1\le H-\log 2-1<T$，该区域是整格的并。由密度界和 $g\gtrsim H$，

$$
\begin{aligned}
\epsilon_\eta&=\operatorname{Tr}((1-E)\eta)
\lesssim H^{-1}\int_{e^{-r}}^1\frac{dd}{a+d}\le C_*r/H,\\
\epsilon_\sigma&=\operatorname{Tr}(E\sigma)=e^{-r}\le H^{-1}.
\end{aligned}
$$

对任一态 $Z$ 与投影 $R$，设 $\epsilon=\operatorname{Tr}((1-R)Z)$。将 $Z$ 分成四块。被删的对角块迹为 $\epsilon$，而交叉块 $RZ(1-R)$ 经 $Z^{1/2}$ 分解后，由 Hilbert–Schmidt 乘积界知其迹范数至多为 $\sqrt{\epsilon(1-\epsilon)}$。因此

$$
\|Z-RZR\|_1\le\epsilon+2\sqrt{\epsilon(1-\epsilon)} .
$$

对 $\eta$ 取 $R=E$，对 $\sigma$ 取 $R=1-E$，再施加 $1-\Pi$，每项误差至多加倍。所得两个压缩后的扰动分别支撑在正交的空间上，故其差的迹范数等于各自迹范数之和。由三角不等式与反三角不等式，$\Delta_\eta+\Delta_\sigma-\Delta_{\eta-\sigma}$ 非负，且至多为 $O(\sqrt{\log(eH)/H})$。

### Bloch 系数与迹范数有限截面 {#sec-ou-cauchy-crossover-fibers}

设 $m$ 为有界、可积的非负乘子。其卷积算子在有限区间 $J$ 上的压缩是 $m(\xi)(e_\xi\otimes e_\xi)/(2\pi)$ 关于 $d\xi$ 的 Bochner 积分。被积算子的迹范数为 $|J|m(\xi)/(2\pi)$，可积。计算弱积分核即得该压缩，其迹为 $|J|(2\pi)^{-1}\int_{\mathbb R}m$。对长度为 $b$ 的格，定义

$$
F_{m,b}(\theta)=\frac1b\sum_{j\in\mathbb Z}m(\xi_j)(e_{\xi_j}\otimes e_{\xi_j}),
\qquad \xi_j=(\theta+2\pi j)/b .
$$

指数向量在单格上随频率在 $L^2$ 中连续，故每项在迹类中强可测。以 $\theta=b\xi-2\pi j$ 换元，各混叠区间铺满频率轴。各项迹范数之和对 $\mu$ 的积分为 $b\int_{\mathbb R}m/(2\pi)$。因此该级数几乎处处在迹范数下收敛，也在 Bochner $L^1$ 中收敛。这里的两个乘子都有指数衰减，故逐相位收敛。$b^{-1/2}e_{\xi_j}$ 构成带相位扭转的 Fourier 正交基，对应特征值为 $m(\xi_j)$。取 $m(\xi)=2\pi\mathbf1_{\xi>0}e^{-\xi}$ 得到卷积核 $k$ 与符号 $F_b$。

约定 $\widehat F(p)=\int e^{-ip\theta}F(\theta)\,d\mu(\theta)$。对 $F_{m,b}$ 作同一换元，利用整数 $p$ 下的相位因子 $e^{-ip\theta}=e^{-ipb\xi}$，可知第 $p$ 个系数的核为

$$
\frac1{2\pi}\int_{\mathbb R}m(\xi)e^{i\xi(u-v-pb)}\,d\xi,\qquad 0<u,v<b.
$$

在 $(0,Nb)$ 上，第 $i$ 行第 $j$ 列的格内坐标差为 $(ib+u)-(jb+v)$，故块为 $\widehat F_{m,b}(j-i)$，第零系数恰为单格压缩。参考态的系数在迹范数下不可绝对求和。事实上，对于单格上的单位常函数 $e=b^{-1/2}\mathbf1$，

$$
p\langle e,\widehat F_b(p)e\rangle
=\frac1b\int_0^b\int_0^b\frac{p}{1-i(u-v-pb)}\,du\,dv
\longrightarrow -i\qquad (|p|\to\infty).
$$

分式一致趋于 $1/(ib)$，故大 $|p|$ 的系数有迹范数下界 $1/(2|p|)$。为此可直接在 Bochner $L^1$ 中控制有限截面。令 $\mathcal U$ 为单格空间，$S$ 为取值于 $\mathcal S_1(\mathcal U)$ 的 Bochner $L^1(d\mu)$ 函数，并令 $T_N(S)_{ij}=\widehat S(j-i)$（$0\le i,j<N$）。对于 $v_N(\theta)=(e^{ij\theta})_{j=0}^{N-1}$，逐块计算得

$$
\begin{aligned}
T_N(S)&=\int(v_N(\theta)\otimes v_N(\theta))\otimes S(\theta)\,d\mu(\theta),\\
\|T_N(S)\|_1&\le N\int\|S(\theta)\|_1\,d\mu(\theta).
\end{aligned}
$$

外层张量积是秩一矩阵与 $S(\theta)$ 的算子张量积。矩阵的 $(i,j)$ 项含因子 $e^{i(i-j)\theta}$，唯一非零特征值为 $N$，故被积算子的迹范数为 $N\|S(\theta)\|_1$。

先取三角多项式 $S=\sum_{|p|\le M}e^{ip\theta}S_p$，且 $N>2M$。把从行 $i$ 取列 $i+p$ 的截断移位换成模 $N$ 的循环移位。差矩阵恰有 $|p|$ 个回绕项，分别位于不同的行与列，故有 $|p|$ 个等于一的奇异值。更换的迹范数代价至多为 $\sum_{|p|\le M}|p|\|S_p\|_1$。在相位 $\theta_l=2\pi l/N$ 下，列向量 $(N^{-1/2}e^{ij\theta_l})_{j=0}^{N-1}$ 是该循环移位的特征向量，特征值为 $e^{ip\theta_l}$。循环算子于是分解为 $S(\theta_l)$ 的直和。其迹范数除以 $N$ 是连续函数 $\|S(\theta)\|_1$ 的 Riemann 和，替换误差除以 $N$ 后趋于零。

对一般 $S$，用 Fejér 核 $K_M(\alpha)=M^{-1}|\sum_{j=0}^{M-1}e^{ij\alpha}|^2$。该核非负、对 $\mu$ 的积分为一，且在到零的圆周距离至少为 $\delta$（$0<\delta<\pi$）处，由几何求和式知 $K_M\le 1/(M\sin^2(\delta/2))$。Bochner $L^1$ 中平移连续。具体地，可用简单函数逼近可积函数，再由 Lebesgue 测度正则性，用有限个弧的并集逼近各简单函数的可测集合。这些弧的并集与其平移的对称差测度趋于零，平移等距性将结论传递给 $S$。

卷积 $S_M=\int K_M(\alpha)S(\cdot-\alpha)\,d\mu(\alpha)$ 因而在 Bochner $L^1$ 中存在。由 Fubini 定理及核的有限 Fourier 展开，$S_M$ 是系数为 $(1-|p|/M)\widehat S(p)$（$|p|<M$）的多项式。此外

$$
\|S_M-S\|_{L^1}\le
\int K_M(\alpha)\|S(\cdot-\alpha)-S\|_{L^1}\,d\mu(\alpha)\longrightarrow0 .
$$

零附近的平移误差一致小，其余区域用 $2\|S\|_{L^1}$ 与趋于零的核质量控制。$\|S_M-S\|_{L^1}$ 同时控制范数积分之差与除以 $N$ 的有限截面迹范数之差，于是

$$
\lim_{N\to\infty}\frac1N\|T_N(S)\|_1=\int\|S(\theta)\|_1\,d\mu(\theta).
$$

令 $q_N(b)$ 为核 $k$ 在 $(0,Nb)$ 上按 $N$ 个等长格分格的扰动，除以其迹 $Nb$。对 $S=F_b-C_0(b)$ 应用有限截面公式即得 $q_N(b)\to q(b)$。为使格长可以随 $N$ 变化，将区间酉伸缩到 $(0,N)$，迹归一化后的核是 $N^{-1}k(b(u-v))$。该核来自如下秩一平均

$$
\frac1N\int_0^\infty p_b(\omega)(e_\omega\otimes e_\omega)\,d\omega,
\qquad p_b(\omega)=b^{-1}e^{-\omega/b}.
$$

此处 $\|e_\omega\|^2=N$，且单位格分格固定。以迹范数估计两状态之差，再用 $1-\Pi$ 的范数界，得

$$
|q_N(b)-q_N(b')|\le2\int_0^\infty |p_b(\omega)-p_{b'}(\omega)|\,d\omega.
$$

当 $b'$ 在 $b>0$ 的紧邻域内时，这些密度有共同的可积指数控制函数。由控制收敛和有限截面公式，$q$ 连续，且只要 $N\to\infty$ 与 $b_N\to b>0$，便有 $q_N(b_N)\to q(b)$。又因 $0\le q_N\le2$，可得 $0\le q\le2$。

Lean 由同一迹归一化相位平均的对数界验证了 [$q$ 在每个正格宽处连续](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellPhase.profile_continuousAt)。

### 亏损态的一致比较 {#sec-ou-cauchy-crossover-defect}

对 $m=m_{\mathrm d}$、$b=\ell$，上面的系数计算给出块核 $k_{\mathrm d}(u-v-p\ell)$。这些是对数深度定理中的同一组块。该定理的证明把越界卷积因子 $h(z)=1/(4\pi\cosh(z/2))$ 的乘子平方，得到 $m_{\mathrm d}$ 以及核 $k_{\mathrm d}(z)=z/(8\pi^2\sinh(z/2))$ 的连续延拓。因此本文的 $F_{\mathrm d,\ell}-C_{\mathrm d,\ell}$ 与该定理的非对角符号有相同的 Fourier 系数。Fejér 逼近给出它们在 Bochner $L^1$ 中相等，单格迹均为 $\ell k_{\mathrm d}(0)$，所以两处定义的 $d_\ell$ 相同。见 [@thm-ou-order-two-critical-depth-disturbance]。

一致有限宽度比较使用相同的核、态归一化与两个取整方式，直接给出 $|\Delta_\eta-d_\ell|\lesssim H^{-1}$。小间距展开给出 $d_\ell\to2$。参见 [@thm-ou-order-two-uniform-width-small-spacing] 与 [@thm-ou-order-two-small-spacing-expansion]。结合两态的空间分离和迹比 $r_A$，得到

$$
\frac AH\Delta_D=\frac2\pi(d_\ell+\Delta_\sigma)
+O\!\left(\sqrt{\frac{\log(eH)}H}\right).
$$

### 从等长格到物理坐标中的变长格 {#sec-ou-cauchy-crossover-slabs}

令 $t=Av/4$，$J_A=(-A/4,A/4)$。相应酉变换为 $f\mapsto(4/A)^{1/2}f(4\,\cdot/A)$。对 $K_A$ 的乘子平方，得到 $X$ 在 $v$ 坐标下的核 $[2\pi(2a-i(v-w))]^{-1}$。因 $2a=4/A$，连同积分的 Jacobian $4/A$，此核在 $t$ 坐标下化为 $(2\pi)^{-1}k(t-t')$。再除以 $W=A/(4\pi)$，$\sigma$ 的核就是 $(2/A)k(t-t')$。记 $\mathcal K_J$ 为核 $k$ 在任意区间 $J$ 上的压缩，其迹为 $|J|$。每一半的普通格长为 $(A/4)(1-e^{-\ell})e^{-j\ell}$。

先沿 $J_A$ 内的一个实际格边界切分。右侧输出、左侧输入的交叉块以到切口的距离 $x,y\ge0$ 为坐标，其核为 $k(x+y)$。取 $\zeta=e^{i\pi/4}$，有

$$
k(x+y)=\zeta\int_0^\infty e^{-\zeta u}
e^{-\bar\zeta xu}e^{-\bar\zeta yu}\,du .
$$

积分为 $\zeta/[\zeta+\bar\zeta(x+y)]$，而 $\bar\zeta/\zeta=-i$。两个距离指数函数的 $L^2$ 范数之积由 $C_*\min(A,1/u)$ 控制，因为各自的平方模为 $e^{-\sqrt2 xu}$ 或 $e^{-\sqrt2 yu}$。把输入指数函数共轭后作为秩一算子的输入向量。由 $L^2$ 中的连续性，被积算子强可测，其迹范数由 $C_*e^{-u/\sqrt2}\min(A,1/u)$ 控制。在 $1/A$ 与 $1$ 处分段积分，得 $O(1+\log A)$。在两个有限区间上作弱配对并用 Fubini 定理，可识别积分核。反向块为伴随，范数相同。

对固定有限个切口，相应二块分格相互交换，乘积恰为分区间的压缩。将乘积作望远镜展开并用收缩性，$\mathcal K_{J_A}$ 的迹范数变差至多是各切口代价之和。乘上 $2/A$ 后为 $o(1)$，再施加 $1-\Pi$ 至多加倍。各切口都位于格边界，所以分区间后的扰动是各区间扰动之和。

现取一个长为 $L$ 的区间 $J$，按 $t$ 的递增方向由 $N$ 个相邻格组成，格长为 $l_1,\dots,l_N$。令 $b=L/N$，$\epsilon=\max_j|l_j/b-1|\le1/2$。令 $\varphi:J\to J$ 逐格仿射地把等长格依序送到给定格，并延拓为全线上的递增双射，在两条外侧射线上斜率为 $1$。酉变换 $U_\varphi f(x)=\sqrt{\varphi'(x)}f(\varphi(x))$ 在输入空间的限制把给定分格变为等长分格。

核 $k$ 的全线卷积算子有平方根乘子 $\sqrt{2\pi}\,\mathbf1_{\xi>0}e^{-\xi/2}$，其核与平方积分为

$$
l(z)=\frac1{\sqrt{2\pi}(1/2-iz)},\qquad
\int_{\mathbb R}|l(z)|^2\,dz=1.
$$

令 $L_J$ 为该平方根取 $J$ 内输入、全线输出的因子，则 $\mathcal K_J=L_J^*L_J$。在输出与输入两端施加上述酉变换，得到 $L_J^\varphi$，其核为

$$
\sqrt{\varphi'(x)\varphi'(y)}\,l(\varphi(x)-\varphi(y)),
\qquad x\in\mathbb R,\quad y\in J .
$$

在各仿射段内部取 $j=\varphi'$，在各段端点取 $j=1$。于是 $j$ 可测，且处处有 $|j(x)-1|\le\epsilon$。在 $x$ 与 $y$ 之间对 $j-1$ 积分，得 [@lem-ou-cauchy-slab-gram] 所用的位移界。两因子的 Hilbert–Schmidt 范数均为 $\sqrt L$。对全线输出与区间 $J$ 内的输入积分 $|l|^2$，得到原因子的范数。输入端和输出端的酉变换保持变换后因子的范数。在引理中取 $a=1/2$，并将两核均乘以 $1/\sqrt{2\pi}$。Hilbert–Schmidt 范数的平方和 Gram 差的迹范数界均乘以同一因子 $1/(2\pi)$，因此

$$
\|(L_J^\varphi)^*L_J^\varphi-L_J^*L_J\|_1
\le \frac{4\epsilon}{1-\epsilon}L .
$$

由分格在酉变换下的对应、$1-\Pi$ 的范数界及平移不变性，原区间未归一化的扰动与 $Lq_N(b)$ 之差为 $O(\epsilon L)$。

设 $A\to\infty$、$A\ell\to c\in(0,\infty)$。固定 $0<\delta<1$，将 $[\delta,1]$ 作网格大小为 $h$ 的有限分割，取 $h$ 远小于 $\delta$。在每一半窗内，将分点 $d_i$ 改为实际格边界 $d_i'=e^{-\ell\lfloor-\log(d_i)/\ell\rfloor}$。当 $A$ 足够大时，这些点各不相同，深度至多为 $-\log\delta$，而 $T\to\infty$，所以它们都是普通格边界，包括窗中心的 $d_i'=1$。各分点移动 $O(\ell)$。沿中心与各分点切开，两端留下 $d\le\delta+O(\ell)$ 的区间。每单位 $t$ 长度的归一化迹为 $2/A$，故两端合计迹至多为 $\delta+O(\ell)$，切开后合计扰动至多为 $2\delta+O(\ell)$。

对一半窗内对应于 $[d_-,d_+]\subset[\delta,1]$ 的区间，相减两个整数深度指标，并用分点的移动界，得到

$$
\begin{aligned}
N&=\frac{\log(d_+/d_-)}{\ell}+O(1),\\
L&=\frac A4(d_+-d_-+O(\ell)),\\
b=\frac LN&\longrightarrow b_*=\frac c4\frac{d_+-d_-}{\log(d_+/d_-)} .
\end{aligned}
$$

对数平均 $(d_+-d_-)/\log(d_+/d_-)$ 位于 $d_-$ 与 $d_+$ 之间，因为对数差为 $\int_{d_-}^{d_+}d^{-1}\,dd$。区间内普通格的外侧距离均在 $d_--O(\ell)$ 与 $d_++O(\ell)$ 之间，格长等于这些距离乘以同一个正因子。平均格长在最短格长与最长格长之间，故两半窗上均有 $l_j/b=1+O(h/\delta)+o(1)$。固定分割后，这一界对所有普通格一致。取 $h/\delta$ 充分小即可使用 Gram 比较。将误差乘上 $2/A$ 后相加，因总 $t$ 长不超过 $A/2$，得 $O(h/\delta)+o(1)$。

每个区间的格数都趋于无穷，故 $q_N(b)\to q(b_*)$。每半窗的权重 $(2/A)L$ 趋于 $(d_+-d_-)/2$。计入切口与两端的误差后，$\Delta_\sigma$ 与有限和 $\sum(d_+-d_-)q(b_*)$ 之差的绝对值，其上极限至多为 $C_*h/\delta+2\delta$。固定 $\delta$ 令 $h\to0$，由 $q$ 的连续性与对数平均的位置，该和趋于 $\int_\delta^1 q(cd/4)\,dd$。再令 $\delta\downarrow0$，由 $0\le q\le2$，得到 $\Delta_\sigma\to Q(c)$。这些估计对两种取整都成立。

### 参考态的一致界与单格极限 {#sec-ou-cauchy-crossover-reference}

先在 $v$ 坐标中处理 $x=A\ell\ge1$。对每个输入格 $J$，在 $L_0=K_AP$ 中只保留同一个格 $J$ 内的输出，令 $L_{\mathrm{in}}=\sum_J P_J L_0 P_J$。各保留因子的输出空间正交，故 $L_{\mathrm{in}}^*L_{\mathrm{in}}$ 按格分块对角。长为 $h_0$ 的格所删去的平方核积分为

$$
\frac1{4\pi^2}\int_0^{h_0}\left[
\int_t^\infty\frac{dz}{a^2+z^2}+
\int_{h_0-t}^\infty\frac{dz}{a^2+z^2}
\right]dt\le C_*\log(1+h_0/a).
$$

这个积分包括整个窗口外的输出。上界由 $(a^2+z^2)^{-1}\le2(a+z)^{-2}$ 得出。每个尾格的代价为 $O(1)$，普通格长 $h_j=(1-e^{-\ell})e^{-j\ell}\le\ell e^{-j\ell}$。对递减函数 $s\mapsto\log(1+xe^{-s})$，其在 $j\ell$（$j\ge0$）处的和至多为首项加上积分除以 $\ell$。故

$$
\begin{aligned}
\frac{\|L_0-L_{\mathrm{in}}\|_2^2}{W}
&\lesssim\frac{1+\log(1+x)}{A}
+\frac1x\int_0^\infty\log(1+xe^{-s})\,ds\\
&\lesssim\frac{(1+\log x)^2}{x}\qquad(x\ge1).
\end{aligned}
$$

最后一界用到 $x\le A$，积分在 $s\le\log x$ 时至多为 $\log x\,\log(1+x)$，余下部分由 $xe^{-s}$ 的积分控制，至多为 $1$。因 $\|L_{\mathrm{in}}\|_2\le\sqrt W$ 且 $1-\Pi$ 消去其 Gram 算子，乘积界给出 $\Delta_\sigma\le4\|L_0-L_{\mathrm{in}}\|_2/\sqrt W$，即所求的大乘积界。

在等长格上对平方根核 $l$ 作同样的截取。此时全因子平方范数为 $Nb$，每格被删的平方核积分至多为 $C_*\log(1+b)$，由同一个两射线积分取 $a=1/2$ 并代入 $|l|^2$ 的系数即得。因此对所有 $N$ 有 $q_N(b)\lesssim\sqrt{\log(1+b)/b}$，取有限截面极限，得 $q(b)\to0$（$b\to\infty$）。

对 $0<x\le1$，将 $I$ 等分为 $\lceil A\rceil$ 段，各段长度至多为 $a$。令 $J_m$ 为次数低于整数 $m\ge1$ 的分段多项式投影，其秩至多为 $m\lceil A\rceil$。全线输出的 $L_0$ 满足共用输入投影引理的条件。应用 [@lem-ou-cauchy-input-projection] 得

$$
\operatorname{Tr}((1-J_m)\sigma)=\|L_0(1-J_m)\|_2^2/W\le4^{-m}.
$$

两个尾格合计迹为 $\beta=O(A^{-1})$。普通格的正块算子范数不超过块迹 $h_j/2\le\ell/2$，故 $\operatorname{Tr}(J_m\Pi\sigma)\lesssim xm+A^{-1}$。用自伴酉算子 $2J_m-1$ 与 $\sigma-\Pi\sigma$ 作迹配对，得到

$$
2-\Delta_\sigma\le2\bigl[\operatorname{Tr}((1-J_m)\sigma)
+\operatorname{Tr}(J_m\Pi\sigma)\bigr].
$$

取 $m=\max(1,\lceil\log(1/x)/\log4\rceil)$，则 $4^{-m}\le x$，$xm\lesssim x\log(e/x)$，即得小乘积界。

对 $0<\theta<2\pi$，参考符号的迹是一个几何级数。记

$$
f_b(\theta)=\operatorname{Tr}F_b(\theta)=
\frac{2\pi e^{-\theta/b}}{1-e^{-2\pi/b}},\qquad
\int f_b\,d\mu=b=\operatorname{Tr}C_0(b).
$$

迹之差给出 $q(b)\ge b^{-1}\int|f_b-b|\,d\mu>0$，因为 $f_b$ 在开相位区间上严格变化。该下界也等于 $2-2\int\min(1,f_b/b)\,d\mu$。当 $b\downarrow0$，$f_b/b$ 对每个 $\theta>0$ 都趋于零，故由控制收敛和 $q\le2$ 得 $q(b)\to2$。

单格压缩 $C_0(b)$ 是单射。若 $\langle u,C_0(b)u\rangle=0$，由正的秩一积分可知 $u$ 的零延拓之 Fourier 变换几乎处处在正频率上为零。零延拓有紧支撑，故其变换可在积分号下求导，延至整函数。连续性与恒等定理给出变换恒为零，再由 Plancherel 定理知 $u=0$。

对正迹类算子 $U,V$，若 $\|U-V\|_1=\operatorname{Tr}U+\operatorname{Tr}V$，则其支撑正交。事实上，令 $S=\operatorname{sign}(U-V)$，取等要求 $\operatorname{Tr}((1-S)U)$ 与 $\operatorname{Tr}((1+S)V)$ 两个非负量均为零。这两个量是 $(1-S)^{1/2}U^{1/2}$ 与 $(1+S)^{1/2}V^{1/2}$ 的平方 Hilbert–Schmidt 范数，故支撑分别落在 $S$ 的 $1$ 与 $-1$ 特征空间。取 $U=F_b(\theta)$、$V=C_0(b)$。在 $0<\theta<2\pi$ 上，$U$ 非零而 $V$ 有全支撑，因此三角不等式处处严格，积分即得 $q(b)<2$。

Lean 验证了迹归一化后的单位格相位平均[严格为正](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellPhase.profile_pos)、[严格小于二](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellPhase.profile_lt_two)，以及[格宽趋零时的右极限](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellPhase.profile_tendsto_two)。形式证明把一个别名项与其邻近频率上的连续混合项作比较，得到严格上界。

### Schur 收缩与严格端点判据 {#sec-ou-cauchy-crossover-endpoints}

在 $(0,N)$ 的单位格坐标中，取 $b_2>b_1>0$，令 $\alpha=b_1/b_2$。通分可得

$$
\frac1{1-ib_2z}=\frac1{1-ib_1z}
\left(\alpha+\frac{1-\alpha}{1-ib_2z}\right).
$$

令 $M_su(y)=e^{ib_2sy}u(y)$，并定义

$$
\mathcal A(Z)=\alpha Z+(1-\alpha)\int_0^\infty e^{-s}M_s ZM_s^*\,ds.
$$

调制酉算子的强连续性给出秩一算子共轭的迹范数连续性，再由有限秩逼近与酉等距性推广到迹类。因此 Bochner 积分存在，$\mathcal A$ 作为概率平均在迹范数下收缩。调制和各单位格投影交换，故 $\mathcal A$ 与分格交换。在有限区间上作弱配对并用 Fubini 定理，$\mathcal A$ 将积分核乘以上式括号中的因子。因此它把 $N^{-1}k(b_1(u-v))$ 变为 $N^{-1}k(b_2(u-v))$，得到 $q_N(b_2)\le q_N(b_1)$。有限截面极限给出 $q$ 单调不增。

对 $c>0$，换元与连续性给出

$$
Q(c)=\frac4c\int_0^{c/4}q(b)\,db,\qquad
Q'(c)=\frac{q(c/4)-Q(c)}{c}.
$$

在 $0<b<c/4$ 上，$q(b)\ge q(c/4)$。因 $q(b)\to2>q(c/4)$（$b\downarrow0$），靠近零的一段正长度区间上是严格不等式。故平均值 $Q(c)$ 严格大于 $q(c/4)$，即 $Q'(c)<0$。由 $0\le q\le2$、单格的两个极限及控制收敛，$Q$ 在 $0$ 与 $\infty$ 处连续，值分别为 $2$ 与 $0$。对正的有限 $c$ 则有 $0<Q(c)<2$。

分区间比较已证明有限正乘积的参考极限，而参考态的两个一致界给出 $c=0$ 与 $c=\infty$ 的极限。将这些极限与 $d_\ell\to2$ 代入 $\frac AH\Delta_D$ 的估计，便得到全迹范数曲线 $\Phi$ 及其半迹范数版本。每项估计对两个取整均成立，故也适用于两种取整交替的序列。

最后，在任意 $A\to\infty$、$\ell\to0$ 的序列上，$A\ell$ 的每一子序列都有进一步子序列在 $[0,\infty]$ 中收敛，这可由变换 $x\mapsto x/(1+x)$ 后的紧性得到。若全迹范数的缩放扰动趋于 $8/\pi$，则由曲线的严格性，所有这样的乘积极限都必须为零，故 $A\ell\to0$。若缩放扰动趋于 $4/\pi$，同理所有乘积极限都为无穷，故 $A\ell\to\infty$。反向含义已经由乘积极限得到。整体除以二就是半迹范数判据。
:::

## 小乘积端点的展开 {#sec-ou-cauchy-small-product-expansion}

[高阶展开](appendix-h-cauchy-finite-window.md#thm-ou-cauchy-small-product-cubic)给出小乘积亏差的后两项。

沿用[精确模型与 Bloch 纤维](#sec-ou-cauchy-crossover-model)中的先移除截断、全权重单载波 Cauchy 模型。在固定 $A$ 和窗口中心时，先移除 Gaussian 截断，再移除载波。所得精确协方差在 $(-A,A)$ 上相对于测度 $dy'/(2A)$ 的核为 $(1-i(y-y')/2)^{-1}$。所有对数均为自然对数，复 Hilbert 空间的内积对第二个变量线性。全迹范数为 $\|Z\|_1=\operatorname{Tr}|Z|$，半迹范数为 $\tfrac12\|Z\|_1$。

令 $v=y/A$、$I=(-1,1)$、$a=2/A$，并记 $P=P_I$ 为乘以 $I$ 的示性函数的投影。全线卷积算子 $K_A$ 的核为 $k_A(z)=[2\pi(a-iz)]^{-1}$，在正变换相位为 $e^{-i\xi v}$ 的酉 Fourier 约定下，其乘子为 $\mathbf1_{\xi>0}e^{-a\xi}$。变换到 $L^2(I,dv)$ 后，协方差是 $B=PK_AP$ 的正标量倍数。参考态与二阶对照采用同一归一化

$$
X=PK_A^2P,\qquad
\sigma=\frac{X}{\operatorname{Tr}X},\qquad
D=\sigma-\frac{B^2}{\operatorname{Tr}B^2}.
$$

取 $H=\log A\ge6$、$0<\ell\le1$。普通格数 $n$ 采用下列任一取整方式。

$$
n=\left\lfloor\frac{H-\log 2}{\ell}\right\rfloor
\qquad\text{or}\qquad
n=\left\lfloor\frac H\ell\right\rfloor .
$$

在 $I$ 的每一半，令 $d=1-|v|$、$s=-\log d$，取普通格 $j\ell\le s<(j+1)\ell$（$0\le j<n$）和各自的尾格 $s\ge n\ell$。记 $P_J$ 为乘以格 $J$ 的示性函数的投影。分格压缩为 $\Pi Z=\sum_J P_J Z P_J$，其全迹范数扰动为 $\Delta_Z=\|Z-\Pi Z\|_1$。

对 $b>0$，先把上述 Bloch 符号 $F_b(\theta)$ 和单格压缩 $C_0(b)$ 酉变换到单位格，再除以格迹 $b$。记 $P_\alpha$ 为 $L^2((0,1),du)$ 中到单位向量 $f_\alpha(u)=e^{i\alpha u}$ 所张成直线的正交投影。对 $0<\theta<2\pi$，取相位概率测度 $d\mu(\theta)=d\theta/(2\pi)$，则同一个单格函数 $q$ 可写成

$$
\begin{aligned}
S_b(\theta)&=\frac{2\pi}{b}\sum_{j=0}^{\infty}
e^{-(\theta+2\pi j)/b}P_{\theta+2\pi j},\\
B_b&=\int_0^\infty e^{-s}P_{bs}\,ds,\\
q(b)&=\int_0^{2\pi}\|S_b(\theta)-B_b\|_1\,d\mu(\theta).
\end{aligned}
$$

酉映射 $f\mapsto b^{1/2}f(b\,\cdot)$ 把频率为 $\xi$ 的平面波变为 $b^{1/2}e^{ib\xi u}$，故其秩一外积变为 $bP_{b\xi}$。代入混叠频率 $(\theta+2\pi j)/b$ 得到 $S_b$。由核的表示 $(1-i(z-z'))^{-1}=\int_0^\infty e^{-s}e^{is(z-z')}\,ds$，作同样的变换并除以 $b$，即得 $B_b$。几何权重与指数权重保证级数和积分在迹范数下收敛。

有限乘积交叉定理 [@thm-ou-order-two-cauchy-crossover] 给出沿 $A\to\infty$、$\ell\to0$、$A\ell\to c\in[0,\infty]$ 的极限

$$
\begin{aligned}
\Delta_\sigma&\longrightarrow Q(c),\\
\frac AH\Delta_D&\longrightarrow\Phi(c)=\frac2\pi\bigl(2+Q(c)\bigr),\\
Q(c)&=\int_0^1 q(cd/4)\,dd\qquad(0<c<\infty),
\end{aligned}
$$

其中 $Q(0)=2$、$Q(\infty)=0$。两种取整方式可沿序列任意交替。

::: {.theorem #thm-ou-cauchy-small-product-expansion title="二阶 Cauchy 对照的小乘积端点展开" status="written-proof" proof="pf-ou-cauchy-small-product-expansion" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H, Small-Product Endpoint Expansion and its proof" request="https://github.com/the-omega-institute/trureturing-requests/issues/1992"}

在上述归一化下，单格亏量满足

$$
2-q(b)=\frac b\pi\left(\log\frac{2\pi}{b}+1\right)
+O\!\left(b^3\log^3(e/b)\right)
\qquad (b\downarrow0).
$$

对每个固定的 $c>0$，先沿 $A\to\infty$、$\ell\to0$、$A\ell\to c$ 取交叉极限，每一步均可采用任一种取整方式。再令 $c\downarrow0$，所得全迹范数极限曲线满足

$$
\frac8\pi-\Phi(c)=
\frac{c}{4\pi^2}\left(\log\frac{8\pi}{c}+\frac32\right)
+O\!\left(c^3\log^3(e/c)\right).
$$

半迹范数下经同样缩放的极限曲线为 $\Phi(c)/2$，它距端点值的亏量为

$$
\frac4\pi-\frac{\Phi(c)}2=
\frac{c}{8\pi^2}\left(\log\frac{8\pi}{c}+\frac32\right)
+O\!\left(c^3\log^3(e/c)\right).
$$

:::

::: {.proof #pf-ou-cauchy-small-product-expansion}
证明由 loning 给出。

### 高阶混叠项与均值频率处的投影 {#sec-ou-cauchy-small-product-aliases}

对正迹类算子 $U,V$，令 $G(U,V)=\operatorname{Tr}U+\operatorname{Tr}V-\|U-V\|_1$。由三角不等式与 $|\operatorname{Tr}(U-V)|\le\|U-V\|_1$，有 $0\le G(U,V)\le 2\min(\operatorname{Tr}U,\operatorname{Tr}V)$。

令 $M=2\pi/b$、$y=\theta/b$、$t=M e^{-y}$。此时 $y\in(0,M)$，且 $d\mu=b\,dy/(2\pi)$。写成 $S_b(\theta)=tP_\theta+R_\theta$，其中 $R_\theta\ge0$ 由 $j\ge1$ 的混叠项组成。区间 $(jM,(j+1)M)$ 将正半轴分割到只差端点，故

$$
\begin{aligned}
\int_0^{2\pi}\operatorname{Tr} S_b(\theta)\,d\mu
&=\int_0^\infty e^{-y}\,dy=1,\\
\int_0^{2\pi}\operatorname{Tr}R_\theta\,d\mu
&=\int_M^\infty e^{-y}\,dy=e^{-M}.
\end{aligned}
$$

由于 $\operatorname{Tr}B_b=1$，亏量恰为 $\int G(S_b(\theta),B_b)\,d\mu$。对正算子 $R$，反三角不等式给出

$$
|G(U+R,V)-G(U,V)|\le\operatorname{Tr}R+\|R\|_1=2\operatorname{Tr}R.
$$

所以略去 $R_\theta$ 对亏量造成的误差至多为 $2e^{-M}$。

在单位格上，令 $X$ 为 $L^2(0,1)$ 上乘以 $u$ 的算子。由 $P_\alpha=e^{i\alpha X}P_0e^{-i\alpha X}$ 和 $X$ 的有界性，可在算子范数下对指数求导，得到 $P_\alpha$ 在迹范数下的两阶导数 $P_\alpha'=i[X,P_\alpha]$ 和 $P_\alpha''=-[X,[X,P_\alpha]]$。由 $\|P_\alpha\|_1=1$、$\|X\|=1$ 和迹类理想不等式，得 $\|P_\alpha''\|_1\le4\|X\|^2=4$。带积分余项的 Taylor 公式给出

$$
\|P_{bs}-P_b-b(s-1)P_b'\|_1\le 2b^2(s-1)^2.
$$

对 $e^{-s}\,ds$ 积分时，$\int_0^\infty (s-1)e^{-s}\,ds=0$ 使一次项消去。又因 $\int_0^\infty (s-1)^2e^{-s}\,ds=1$，得 $\|B_b-P_b\|_1\le2b^2$。

$B_b$ 和 $P_b$ 的迹均为一，由反三角不等式，$G(tP_\theta,B_b)$ 与 $G(tP_\theta,P_b)$ 之差的绝对值至多为 $2b^2$。两者也都在 $[0,2\min(t,1)]$ 内，故差的绝对值至多为 $2\min(b^2,t)$。当 $b$ 足够小时，令 $y_0=\log(M/b^2)>0$。把非负的上界延伸到 $y\in(0,\infty)$，在 $y_0$ 处分段，所得积分误差至多为

$$
\begin{aligned}
\frac b\pi\left(b^2y_0+\int_{y_0}^\infty M e^{-y}\,dy\right)
&=\frac{b^3}{\pi}\left(\log(M/b^2)+1\right)\\
&=O\!\left(b^3\log(e/b)\right).
\end{aligned}
$$

### 权重相等处的秩一比较 {#sec-ou-cauchy-small-product-crossing}

设 $v,w$ 为单位向量，$P_v,P_w$ 为相应的秩一投影，$\lambda,\nu$ 为非负权重。则

$$
\|\lambda P_v-\nu P_w\|_1
=\sqrt{(\lambda-\nu)^2+4\lambda\nu\bigl(1-|\langle v,w\rangle|^2\bigr)}.
$$

任一权重为零时，两侧都等于另一权重。若两向量共线，投影相同，两侧都等于 $|\lambda-\nu|$。其余情形下，两权重均为正，且 $v,w$ 张成二维子空间。写 $w=\alpha v+\delta w_\perp$，其中 $w_\perp$ 是与 $v$ 正交的单位向量，$\alpha=\langle v,w\rangle$，$\delta^2=1-|\alpha|^2>0$。在此基下，差算子的两个对角元为 $\lambda-\nu|\alpha|^2$ 和 $-\nu\delta^2$，非对角元的模为 $\nu|\alpha|\delta$。矩阵的迹为 $\lambda-\nu$，行列式为 $-\lambda\nu\delta^2$。两个特征值异号，故其绝对值之和等于较大特征值减去较小特征值，即上式根号所给的值。算子在正交补上为零。

对 $tP_\theta-P_b$ 应用上式，记 $\delta=(1-|\langle f_b,f_\theta\rangle|^2)^{1/2}$。由正交投影的最小距离性质和 $|e^{ix}-1|\le|x|$，得

$$
\delta=\|(1-P_b)f_\theta\|_2
\le\|f_\theta-f_b\|_2\le|\theta-b|=b|y-1|.
$$

因此 $G(tP_\theta,P_b)=2\min(t,1)-E$，其中

$$
E=\sqrt{(t-1)^2+4t\delta^2}-|t-1|\ge0.
$$

由 $\sqrt{x^2+z^2}\le |x|+|z|$，处处有 $E\le2\sqrt t\,\delta$。当 $t\ne1$ 时，乘以共轭根式以消去分子中的根号差，所得分母至少为 $2|t-1|$，故 $E\le2t\delta^2/|t-1|$。当 $t=1$ 时，$E=2\delta$。

令 $L=\log M$、$h=\log 2$。当 $b$ 足够小时，$0<L-h<L+h<M$。在 $t\ge2$ 的区间上，$t/(t-1)\le2$，故 $E\le4b^2(y-1)^2$。以 $d\mu=b\,dy/(2\pi)$ 在 $0\le y\le L-h$ 上积分，得到 $O(b^3(1+L)^3)$。在 $t\le1/2$ 的区间上，由 $1/(1-t)\le2$ 得 $E\le4t b^2(y-1)^2$。令 $z=y-L$，则 $t=e^{-z}$，从而 $L+h\le y\le M$ 上的积分至多为

$$
\frac{2b^3}{\pi}\int_h^\infty e^{-z}(L+z-1)^2\,dz
=O\!\left(b^3(1+L)^2\right).
$$

在权重相等点附近的区间 $|z|\le h$ 上，令 $r=b(1+L+h)$，则 $\delta\le r$ 且 $1/2\le t\le2$。对 $e^{-z}$ 应用中值定理得 $|t-1|\ge |z|/2$。因此全区间上有 $E\le 2\sqrt{2}\,r$，且当 $z\ne0$ 时有 $E\le 8r^2/|z|$。当 $b$ 足够小时，$0<r<h$。在包含权重相等点的 $|z|\le r$ 上用线性界，在 $r<|z|\le h$ 上用二次界。相位积分为

$$
\begin{aligned}
O\!\left(b r^2\left[1+\log(h/r)\right]\right)
&=O\!\left(b r^2\log(e/r)\right)\\
&=O\!\left(b^3\log^3(e/b)\right).
\end{aligned}
$$

最后一步用了 $b\le r=O(b\log(e/b))$。计入两侧区间后，$\int E\,d\mu=O(b^3\log^3(e/b))$。

标量项在 $y=L$ 处切换，其积分的精确值为

$$
\begin{aligned}
2\int_0^{2\pi}\min(t,1)\,d\mu
&=\frac b\pi\left(L+\int_L^M M e^{-y}\,dy\right)\\
&=\frac b\pi(L+1)-2e^{-M}.
\end{aligned}
$$

两项指数误差、用 $P_b$ 代替 $B_b$ 的误差与 $E$ 的积分均为 $O(b^3\log^3(e/b))$，由此得到 $2-q(b)$ 的展开。

### 在物理距离坐标下积分 {#sec-ou-cauchy-small-product-physical-cells}

在坐标 $Av/4$ 下，$\sigma$ 的核为 $(2/A)k$，其中 $k(z)=(1-iz)^{-1}$。普通格位于 $s=j\ell$ 的边缘在 $v$ 坐标下距相邻的窗口端点 $d=e^{-j\ell}$。该格在坐标 $Av/4$ 下的宽度为 $(A/4)(1-e^{-\ell})d$。在固定 $c$ 的交叉极限中，这给出局部宽度 $cd/4$。由迹密度 $2/A$ 可知，两半窗口在距离坐标下各贡献测度 $dd/2$，合起来就是 $Q(c)$ 中的 $dd$。因此

$$
\frac8\pi-\Phi(c)=\frac2\pi\int_0^1 [2-q(cd/4)]\,dd .
$$

当 $c$ 足够小时，单格余项的界以同一个常数适用于 $b=cd/4$、$0<d\le1$。由 $\log(e/b)=\log(4e/c)+\log(1/d)$ 以及对非负 $x,y$ 成立的 $(x+y)^3\le4(x^3+y^3)$，余项积分为 $O(c^3\log^3(e/c))$。这里的两个矩 $\int_0^1 d^3\,dd$ 和 $\int_0^1 d^3\log^3(1/d)\,dd$ 均有限，后者可用 $d=e^{-z}$ 换元看出。

主项积分用到 $\int_0^1 d\,dd=\tfrac12$ 和 $\int_0^1 d\log(1/d)\,dd=\tfrac14$，第二式由分部积分得到。于是

$$
\begin{aligned}
\frac{2}{\pi}\frac{c}{4\pi}
\int_0^1 d\left[\log\frac{8\pi}{c}+1+\log\frac1d\right]\,dd
&=\frac{c}{4\pi^2}\left[\log\frac{8\pi}{c}+\frac32\right].
\end{aligned}
$$

这就得到全迹范数极限曲线的展开。将整个亏量连同余项乘以 $\tfrac12$，即得半迹范数版本。

:::

## 大乘积端点的展开 {#sec-ou-cauchy-large-product-asymptotic}

当有限乘积参数 $c$ 增大时，参考态的扰动趋于零。其衰减率来自两个相邻格之间的 Cauchy 核。每个相位上的相邻格贡献具有相同的对数首项，对窗内距离取平均后，得到含对数平方的修正项。

沿用先移除截断、全权重单载波的 Cauchy 模型。在每个固定的 $A$ 和窗中心处，先移除 Gaussian 截断，再移除载波。令 $H=\log A\ge6$，$I=(-1,1)$，并沿用模型中的参考态 $\sigma=X/\operatorname{Tr}X$、亏损态 $\eta=G/\operatorname{Tr}G$ 和二阶对照 $D=\sigma-B^2/\operatorname{Tr}B^2$。算子 $X$、$G$ 和 $B$ 的定义见[精确模型与 Bloch 纤维](#sec-ou-cauchy-crossover-model)。

取 $0<\ell\le1$，普通格数 $n$ 采用下列任一种取整方式。

$$
n=\left\lfloor\frac{H-\log 2}{\ell}\right\rfloor
\qquad\text{or}\qquad
n=\left\lfloor\frac H\ell\right\rfloor .
$$

在 $I$ 的每一半上，令 $d=1-|v|$，$s=-\log d$。普通格为 $j\ell\le s<(j+1)\ell$（$0\le j<n$），每一半各有一格尾部 $s\ge n\ell$。若 $P_J$ 为乘以格 $J$ 示性函数的投影，则分格压缩为 $\Pi Z=\sum_J P_JZP_J$，其扰动为 $\Delta_Z=\|Z-\Pi Z\|_1$。全迹范数取 $\|Z\|_1=\operatorname{Tr}|Z|$，半迹范数取 $\tfrac12\|Z\|_1$。所有对数均为自然对数。

令 $\mathcal H_b=L^2((0,b),dx)$（$b>0$），并令 $C_0(b)$ 为该空间上核为 $k(x-y)$ 的算子，其中 $k(s)=(1-is)^{-1}$。内积对第二个变量线性，秩一算子 $(f\otimes g)u=f\langle g,u\rangle$ 的迹范数为 $\|f\otimes g\|_1=\|f\|_2\|g\|_2$，右端为向量的 $L^2$ 范数。记 $e_\xi(x)=e^{i\xi x}$，则模型中 $2\pi$ 周期的 Bloch 符号及相位概率测度为

$$
\begin{aligned}
\xi_j&=(\theta+2\pi j)/b,\qquad d\mu(\theta)=\frac{d\theta}{2\pi},\\
F_b(\theta)&=\frac{2\pi}{b}\sum_{j\in\mathbb Z:\,\xi_j>0}
  e^{-\xi_j}(e_{\xi_j}\otimes e_{\xi_j}).
\end{aligned}
$$

在相位接缝 $\theta=0\pmod{2\pi}$ 处也采用严格条件 $\xi_j>0$。定义单格函数及其距离平均为

$$
\begin{aligned}
q(b)&=\frac1b\int_0^{2\pi}\|F_b(\theta)-C_0(b)\|_1\,d\mu(\theta),\\
Q(c)&=\int_0^1 q(cd/4)\,dd=\frac4c\int_0^{c/4}q(b)\,db,\\
\Phi(c)&=\frac2\pi[2+Q(c)]\quad(0<c<\infty).
\end{aligned}
$$

端点值为 $q(0)=2$、$Q(0)=2$ 和 $Q(\infty)=0$，故 $\Phi(0)=8/\pi$、$\Phi(\infty)=4/\pi$。对每个固定的 $0<c<\infty$，先沿 $A\to\infty$、$\ell\to0$、$A\ell\to c$ 取物理交叉极限。两种取整可沿序列任意交替，所得极限由有限乘积交叉定理给出。见 [@thm-ou-order-two-cauchy-crossover]。

$$
\Delta_\eta\longrightarrow 2,\qquad
\Delta_\sigma\longrightarrow Q(c),\qquad
\frac AH\Delta_D\longrightarrow\Phi(c).
$$

::: {.theorem #thm-ou-cauchy-large-product-asymptotic title="二阶 Cauchy 对照的大乘积端点展开" status="written-proof" proof="pf-ou-cauchy-large-product-asymptotic" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H, Large-Product Endpoint Expansion and its proof" request="https://github.com/the-omega-institute/trureturing-requests/issues/1993"}

对每个 $b\ge1$，下式成立，其中 $C=\pi+6+8\sqrt2$。

$$
\sup_{\theta\in\mathbb R}
  \left|\|F_b(\theta)-C_0(b)\|_1-\log(1+b)\right|\le C .
$$

特别地，当 $b\to\infty$ 时，$q(b)=(\log b+O(1))/b$。先按上述顺序对每个固定的正 $c$ 取交叉极限，再令 $c\to\infty$，得到

$$
\begin{aligned}
Q(c)&=\frac{2\log^2(c/4)}{c}
    +O\!\left(\frac{\log c}{c}\right),\\
\Phi(c)-\frac4\pi&=\frac{4\log^2(c/4)}{\pi c}
    +O\!\left(\frac{\log c}{c}\right).
\end{aligned}
$$

半迹范数使所有扰动及其展开除以二。缩放后的半迹范数曲线为 $\Phi(c)/2$，端点值为 $2/\pi$，且

$$
\frac{\Phi(c)}2-\frac2\pi=\frac{2\log^2(c/4)}{\pi c}
  +O\!\left(\frac{\log c}{c}\right).
$$

:::

::: {.proof #pf-ou-cauchy-large-product-asymptotic}
证明由 loning 给出。

### Bloch 符号的 Fourier 系数 {#sec-ou-cauchy-large-product-fourier}

由控制收敛，$\xi\mapsto e_\xi$ 在 $\mathcal H_b$ 中连续，秩一范数公式随即给出 $\xi\mapsto e_\xi\otimes e_\xi$ 在迹范数下的连续性。在 $0<\theta<2\pi$ 内，求和指标为 $j\ge0$。因为 $\|e_\xi\|_2^2=b$，含前因子的第 $j$ 项的迹范数为 $2\pi e^{-(\theta+2\pi j)/b}$，由几何上界 $2\pi e^{-2\pi j/b}$ 控制。

将各项连续延拓到闭区间后，$j\ge0$ 的级数在迹范数下一致收敛。因此 $F_b$ 强可测，在开区间上连续，并在两端有单侧极限。在 $\theta=0$ 处，严格的正频率条件只取 $j\ge1$。将 $2\pi^-$ 处的级数指标平移一位，得到同一组项，故 $F_b(0)=F_b(2\pi^-)$。

代换 $\xi=(\theta+2\pi j)/b$ 将各积分区间拼成正频率轴，区间端点为零测集。各项的正性使和的迹范数等于各项迹范数之和，因而

$$
\int_0^{2\pi}\|F_b(\theta)\|_1\,d\mu(\theta)
=b\int_0^\infty e^{-\xi}\,d\xi=b .
$$

因此该符号在迹类中 Bochner 可积。系数积分采用正号，按本章的 Fourier 记号即 $C_n=\widehat F_b(-n)$。积分的迹范数界允许逐项积分。每段上都有 $e^{in\theta}=e^{inb\xi}$。

$$
\begin{aligned}
C_n&=\int_0^{2\pi} e^{in\theta}F_b(\theta)\,d\mu(\theta)\\
   &=\int_0^\infty e^{-\xi}e^{inb\xi}(e_\xi\otimes e_\xi)\,d\xi,
\qquad n\in\mathbb Z .
\end{aligned}
$$

用两个 $\mathcal H_b$ 中的向量与该积分配对，再由 Fubini 定理得到核 $\int_0^\infty e^{-\xi}e^{i\xi(nb+x-y)}\,d\xi=k(nb+x-y)$。于是 $C_0=C_0(b)$、$C_{-n}=C_n^*$，而 $C_0(b)$ 为迹等于 $b$ 的正算子。

### 高阶 Fourier 项与相位接缝 {#sec-ou-cauchy-large-product-seam}

令 $P$ 为到常值单位向量 $b^{-1/2}\mathbf1_{(0,b)}$ 所张成子空间的投影，$M$ 为乘以 $x/b-1/2$ 的算子。记 $\alpha_n=b^{-1}-in$，则

$$
\alpha_n C_n-i[M,C_n]=P .
$$

左端在核上乘以 $(1-i(nb+x-y))/b$，由 $(1-is)k(s)=1$ 得到 $P$ 的常数核 $1/b$。将秩一范数公式用于奇异值分解，得到 $\|MC_n\|_1,\|C_nM\|_1\le\|M\|_{\rm op}\|C_n\|_1$。由 $\|M\|_{\rm op}\le1/2$ 可得 $\|[M,C_n]\|_1\le\|C_n\|_1$。利用 $|\alpha_n|\ge |n|$ 和 $\|P\|_1=1$，对 $|n|\ge2$ 有

$$
\|C_n\|_1\le\frac1{|n|-1},\qquad
E_n=C_n-\frac{i}{n}P,\qquad
\|E_n\|_1\le\frac{1+b^{-1}}{|n|(|n|-1)} .
$$

后一界来自 $-in E_n=i[M,C_n]-b^{-1}C_n$。分母的倒数可写成望远镜差，故当 $b\ge1$ 时，$\sum_{|n|\ge2}\|E_n\|_1\le4$。

令 $\psi(\theta)=\pi-\theta$（$0<\theta<2\pi$），并在接缝处取周期值 $\psi(0)=-\pi$。其均值为零。对 $n\ne0$，分部积分给出系数 $\int_0^{2\pi} e^{in\theta}\psi(\theta)\,d\mu(\theta)=i/n$。指标 $1$ 和 $-1$ 的两项之和为 $ie^{-i\theta}-ie^{i\theta}=2\sin\theta$。令

$$
S_b(\theta)=(\psi(\theta)-2\sin\theta)P+
   \sum_{|n|\ge2} e^{-in\theta}E_n .
$$

余项级数在迹范数下关于相位一致收敛。当 $b\ge1$ 时，$\sup_\theta\|S_b(\theta)\|_1\le\pi+6$。其 $|n|\ge2$ 的 Fourier 系数为 $C_n$，其余三个系数为零。

差 $F_b-C_0(b)-e^{-i\theta}C_1-e^{i\theta}C_1^*-S_b$ 是有界迹类值函数，且所有 Fourier 系数都为零。用 Fejér 核对它作卷积。

$$
K_m(t)=\frac1m\left|\sum_{j=0}^{m-1}e^{ijt}\right|^2 .
$$

核的有限 Fourier 展开使每个卷积均为零。$K_m$ 非负，对 $\mu$ 的积分为一。当 $t$ 到零的圆周距离至少为 $\delta$（$0<\delta<\pi$）时，$K_m(t)\le1/(m\sin^2(\delta/2))$。在差函数的每个连续点，局部连续性控制 $\delta$ 邻域内的迹范数误差，有界性和核的上界控制补集上的误差，故卷积收敛到该点的函数值。差函数因而在 $0<\theta<2\pi$ 上为零。各项在接缝上的取值均为其 $2\pi^-$ 极限，所以对所有相位都有

$$
F_b(\theta)-C_0(b)=e^{-i\theta}C_1+e^{i\theta}C_1^*+S_b(\theta).
$$

### 相邻格算子块的迹范数 {#sec-ou-cauchy-large-product-adjacent-blocks}

令 $R=b/2$、$\lambda=e^{-i\pi/4}$ 和 $\rho=1/\sqrt2$。$\lambda$ 与 $i\lambda$ 的实部均为 $\rho$。对 $s\ge0$，直接积分得到

$$
k(s)=i\lambda\int_0^\infty e^{-\lambda r(s+i)}\,dr,\qquad
\frac1{1+s}=\lambda\int_0^\infty e^{-\lambda r(s+1)}\,dr .
$$

$C_1$ 的核为 $k(b+x-y)$。反射输入坐标 $v=b-y$ 后，核变为 $k(x+v)$。将 $x$ 和 $v$ 的区间各在 $R$ 处分成两半。在所得矩形 $J_x\times J_v$ 上，核 $e^{-\lambda r(x+v)}$ 给出一个秩一算子，其两个向量分别为 $J_x$ 上的 $e^{-\lambda rx}$ 和 $J_v$ 上的 $e^{-\lambda rv}$ 的复共轭。迹范数是两向量的 $L^2$ 范数之积。

在 $(0,R)^2$ 以外的三个矩形上，至少一个坐标不小于 $R$，两个区间的长度均为 $R$。计入标量因子 $e^{-i\lambda r}$ 后，每个矩形上的 Bochner 积分的迹范数至多为

$$
R\int_0^\infty e^{-\rho r(1+R)}\,dr
=\frac{R}{\rho(1+R)}\le\frac1\rho .
$$

在原坐标中，$(0,R)^2$ 对应由右半区间到左半区间的算子块。用酉算子 $U:\mathcal H_b\to\mathcal H_R\oplus\mathcal H_R$，令 $(Uf)(x)=(f(x),f(b-x))$（$0<x<R$），可写成

$$
UC_1U^*=\begin{pmatrix}0&T_R\\0&0\end{pmatrix}+L_b,
\qquad \|L_b\|_1\le 3/\rho ,
$$

其中 $T_R$ 在 $(0,R)^2$ 上的核为 $k(x+v)$。反射保持迹范数，将其余三个块嵌入直和也保持各自的迹范数，因此可将三个界相加。

令 $B_R$ 在 $(0,R)^2$ 上的核为 $(1+x+v)^{-1}$。它有如下实 Laplace 表示。由 $\|h_r\|_2^2\le R$，积分在迹范数下收敛，并给出正算子。

$$
B_R=\int_0^\infty e^{-r}(h_r\otimes h_r)\,dr,\qquad h_r(x)=e^{-rx}.
$$

取迹并应用 Tonelli 定理，得到

$$
\begin{aligned}
\operatorname{Tr}B_R
&=\int_0^\infty e^{-r}\int_0^R e^{-2rx}\,dx\,dr\\
&=\int_0^R\frac{dx}{1+2x}=\tfrac12\log(1+b).
\end{aligned}
$$

$T_R$ 和 $iB_R$ 的复 Laplace 表示具有共同的秩一核 $e^{-\lambda r(x+v)}$。固定 $R$ 时，该核的迹范数至多为 $R$。两个标量权重的模均为 $e^{-\rho r}$，因而两个积分都在迹范数下收敛。沿着连接 $i\lambda$ 和 $\lambda$ 的线段对指数函数积分，得到

$$
|e^{-i\lambda r}-e^{-\lambda r}|
\le |i\lambda-\lambda|\,r e^{-\rho r}=2\rho r e^{-\rho r}.
$$

当 $r>0$ 时，共同的秩一核的迹范数为 $\int_0^R e^{-2\rho rx}\,dx\le(2\rho r)^{-1}$。于是

$$
\|T_R-iB_R\|_1\le\int_0^\infty e^{-\rho r}\,dr=\frac1\rho .
$$

将相邻格分解代入相位公式，并将 $T_R$ 换成 $iB_R$，得到下列矩阵。它与 $U(F_b(\theta)-C_0(b))U^*$ 的迹范数距离至多为 $\pi+6+8/\rho$。其中 $S_b$ 至多贡献 $\pi+6$，其余误差由 $L_b$、$T_R-iB_R$ 及两者的伴随给出。

$$
\begin{pmatrix}
0 & i e^{-i\theta}B_R\\
-i e^{i\theta}B_R & 0
\end{pmatrix}.
$$

两个非对角块互为伴随，矩阵的平方为 $\operatorname{diag}(B_R^2,B_R^2)$。由 $B_R$ 的正性，矩阵的绝对值为 $\operatorname{diag}(B_R,B_R)$，故其迹范数恰为 $2\operatorname{Tr}B_R=\log(1+b)$。反三角不等式给出定理中的一致界及常数 $C=\pi+6+8\sqrt2$。

### 对距离取平均 {#sec-ou-cauchy-large-product-distance}

对一致界按概率测度 $\mu$ 取平均，得到 $|bq(b)-\log(1+b)|\le C$。当 $b\ge1$ 时，$0\le\log(1+b)-\log b\le\log 2$，由此得到 $q(b)=(\log b+O(1))/b$。

由正性及 $F_b$ 的相位平均迹与 $C_0(b)$ 的迹均为 $b$，对每个 $b>0$ 有 $0\le q(b)\le2$。$q$ 在 $(0,\infty)$ 上连续。事实上，酉伸缩 $f(x)\mapsto \sqrt b\,f(bu)$（$0<u<1$）把 $e_\xi$ 送到 $\sqrt b\,e^{ib\xi u}$。在 $(0,\infty)$ 中任一紧的宽度区间上，伸缩后 $b^{-1}F_b$ 的级数有对相位一致的几何迹范数上界，$b^{-1}C_0(b)$ 的积分则由 $e^{-\xi}$ 控制。各项在迹范数下依赖于 $b$ 连续，故可逐项应用控制收敛，并再用于相位积分。

在 $0<\theta<2\pi$ 上，记归一化的相位迹为

$$
a_b(\theta)=\frac1b\operatorname{Tr}F_b(\theta)
=\frac{2\pi e^{-\theta/b}}{b(1-e^{-2\pi/b})}.
$$

当 $b\downarrow0$ 时，$a_b(\theta)$ 逐点趋于零，且其相位平均恒为一。由差的迹得到下界 $q(b)\ge\int |a_b-1|\,d\mu=2-2\int\min(1,a_b)\,d\mu$。控制收敛和上界 $q(b)\le2$ 给出 $q(b)\to2$。结合大格极限 $q(b)\to0$，再对 $d$ 应用控制收敛，得到 $Q$ 的两个端点值。

对 $c>4$，$q$ 在 $(0,1)$ 上的积分至多为 $2$，其余部分满足

$$
\begin{aligned}
\int_1^{c/4}q(b)\,db
&=\int_1^{c/4}\frac{\log b}{b}\,db
 +O\!\left(\int_1^{c/4}\frac{db}{b}\right)\\
&=\tfrac12\log^2(c/4)+O(\log(c/4)).
\end{aligned}
$$

乘以 $4/c$ 即得 $Q(c)$ 的展开。用 $\Phi(c)-4/\pi=(2/\pi)Q(c)$ 得到全迹范数曲线的展开。将端点值、首项和余项各除以二，即得半迹范数的结果。

:::
