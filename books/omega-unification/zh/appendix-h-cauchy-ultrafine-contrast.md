# 极细间距的二阶 Cauchy 对照

对数深度的分格会同时改变归一化越界亏损态 $\eta_2$ 和全线参考态 $\sigma_2$。当 $A\ell$ 很小时，每个普通格在物理坐标上的长度都短于 Cauchy 核的宽度。此时两个态在分格前都能由一个有限维输入空间近似。分格把它们的迹分散到许多小块。兼顾端点与内部的符号算子，可以同时测出两个态在分格前后的变化。

## 共用的多项式子空间 {#sec-ou-cauchy-common-input-projection}

::: {.lemma #lem-ou-cauchy-input-projection title="Cauchy 核各输出限制的共用输入投影" lean="D5/S3/Analytic/Fourier/CauchyInputProjection.cauchy_input_projection"}
取 $a>0$ 和输入区间 $[l,h]$。设 $n$ 个可测集合 $I_j$ 几乎处处分割该区间，且在每个 $I_j$ 上有 $|v-c_j|\le a/2$。在 $L^2(\mathbb R;\mathbb C)$ 中令 $J$ 正交投影到由 $\mathbf 1_{I_j}(v)(v-c_j)^k$（$0\le k<m$）张成的子空间，其中 $m$ 是自然数。则 $\operatorname{rank}J\le mn$。

对任意输出集合 $O$，若核

$$
K_O(u,v)=\frac{\mathbf 1_{O\times[l,h]}(u,v)}{2\pi[a-i(u-v)]}
$$

平方可积，令 $L_O$ 为其积分算子。上述同一个投影满足

$$
\|L_O(1-J)\|_2^2\le 4^{-m}\|L_O\|_2^2,
$$

其中 $\|\cdot\|_2$ 是 Hilbert–Schmidt 范数。
:::

::: {.proof #pf-ou-cauchy-input-projection}
固定输出点 $u$ 和格中心 $c_j$，令 $D_0=a-i(u-c_j)$、$q=-i(v-c_j)/D_0$。因为 $|q|\le1/2$，截到 $m$ 项的几何级数只留下原核乘 $q^m$。对每个输入截面，正交投影的误差至多为这个多项式误差。对子空间作复共轭仍得到同一子空间，因此此估计也适用于表示积分算子截面的共轭核向量。对输入和输出积分给出相对的平方范数界。完整证明由 Lean 内核检查。
:::

## 两个态的分格扰动 {#sec-ou-order-two-ultrafine-contrast}

令 $H=\log A$、$a=2/A$、$I=(-1,1)$，并将物理区间缩放到 $I$。在此处使用[分数阶迹距离与端点深度](appendix-h-gaussian-fractional-distance.md#sec-ou-gaussian-tail-critical-depth-lattice)的截断次序和算子记号。设 $P$ 是区间投影，$K_A$ 的卷积核为 $[2\pi(a-iw)]^{-1}$。写 $L_0=K_AP$、$C=(1-P)K_AP$、$X=L_0^*L_0$、$G=C^*C$，并记 $W=\operatorname{Tr}X$、$g=\operatorname{Tr}G$、$T_2=W-g$。于是 $\eta_2=G/g$、$\sigma_2=X/W$、$D_2=(g/T_2)(\eta_2-\sigma_2)$。以 $\Pi_{A,\ell}$ 表示端点深度分格后的对角块压缩，以 $\Delta_Y=\|(1-\Pi_{A,\ell})Y\|_1$ 表示完整迹范数扰动。

::: {.theorem #thm-ou-order-two-ultrafine-contrast title="极细间距的二阶对照与一致偏差" status="written-proof" proof="pf-ou-order-two-ultrafine-contrast" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.2.3, Ultrafine order-two contrast and uniform discrepancy" request="https://github.com/the-omega-institute/trureturing-requests/issues/1988"}
在单一全权重的正 Cauchy 模型中，先在固定窗口移除 Gaussian 截断和载波。设 $H\ge6$，两侧各取 $n=\lfloor(H-\log 2)/\ell\rfloor$ 或 $n=\lfloor H/\ell\rfloor$ 个普通深度格，以及一个尾格。令 $d_\ell$ 为 [@thm-ou-order-two-uniform-width-small-spacing] 的亏损态系数。两种取整都满足以下估计，其中 $c$ 是绝对常数。若 $x=A\ell\in(0,1]$，则

$$
\left|\frac AH\Delta_{D_2}-\frac8\pi\right|
\le c\left[\frac{\log(eH)}H+x\log\frac e x\right].
$$

在全间距范围内，

$$
\begin{aligned}
\frac4\pi-c\frac{\log(eH)}H
&\le \sup_{0<\ell\le1}\left|\frac AH\Delta_{D_2}-\frac2\pi d_\ell\right|\\
&\le \frac4\pi+\frac cH .
\end{aligned}
$$

因此 $A\ell\to0$ 时，随 $A\to\infty$ 的极限为 $8/\pi$。若先令 $A\to\infty$、再令 $\ell\downarrow0$，极限为 $4/\pi$。半迹范数约定使两个极限、上下界以及误差同时减半。
:::

::: {.proof #pf-ou-order-two-ultrafine-contrast}
本证明由 loning 提供。设 $H=\log A\ge6$、$0<\ell\le1$，取 $n=\lfloor(H-\log 2)/\ell\rfloor$ 或 $n=\lfloor H/\ell\rfloor$，记 $T=n\ell$、$b=e^{-T}$。在 $I=(-1,1)$ 的左右两半分别按深度 $s=-\log(1-|v|)$ 分格。每半各有 $n$ 个普通格 $j\ell\le s<(j+1)\ell$（$0\le j<n$），并把该半上 $s\ge T$ 的部分归入该半的尾格。

令 $\Pi=\Pi_{A,\ell}$ 为对应这些格的对角块压缩，并用完整迹范数扰动 $\Delta_Y=\|(1-\Pi)Y\|_1$。记 $\eta=\eta_2$、$\sigma=\sigma_2$。所有比较常数均为绝对常数。核的平方在全线输出上的积分对每个输入点相同。区间内输出的积分可以按位移 $w$ 分组，重叠长度为 $2-|w|$。因此

$$
\begin{aligned}
W&=\frac A{4\pi},\qquad
T_2=\frac{A\arctan A-\tfrac12\log(1+A^2)}{2\pi^2},\\
g&=\frac{A\arctan(1/A)+\tfrac12\log(1+A^2)}{2\pi^2}
 =\frac{H+1+O(A^{-2})}{2\pi^2},\\
r_A&=\frac AH\frac g{T_2}=\frac2\pi+O(H^{-1}).
\end{aligned}
$$

**迹质量在端点与普通格中的分布。** 记 $d(v)=1-|v|$。对输入集合 $S$ 的投影 $P_S$，迹循环给出 $\operatorname{Tr}(P_SG)=\|CP_S\|_2^2$ 和 $\operatorname{Tr}(P_S\sigma)=|S|/2$。将平方核在两个外部半直线上积分，得到 $G$ 的输入密度

$$
\rho_G(v)=\frac{1}{4\pi^2}
\left[\int_{1+v}^\infty\frac{dw}{a^2+w^2}
     +\int_{1-v}^\infty\frac{dw}{a^2+w^2}\right]
\lesssim\frac1{a+d(v)} .
$$

令 $r=\ell\lceil\log H/\ell\rceil$，并令 $E$ 为 $d(v)\le e^{-r}$ 的乘法投影。由于 $H\ge6$ 且 $\ell\le1$，两种取整均有 $r<T$、$b\le ea$。所以 $E$ 由完整格组成，$\Pi$ 保持 $E$ 及 $1-E$ 的迹质量。密度界和 $g\ge H/(2\pi^2)$ 给出 $\operatorname{Tr}((1-E)\eta)\lesssim r/H$，并且 $\operatorname{Tr}(E\sigma)=e^{-r}\le H^{-1}$。

下端端点距离为 $d_{\min}$ 的普通格长为 $(e^\ell-1)d_{\min}$。该格的 $\eta$ 块的迹至多为 $O(\ell/H)$，$\sigma$ 块的迹至多为 $O(\ell)$。每个正块的算子范数至多为它的迹。两尾格的 $\eta$ 迹质量为 $O(H^{-1}\log(1+b/a))=O(H^{-1})$，$\sigma$ 的为 $b=O(A^{-1})$。因此任意有限秩正交投影 $J$ 都满足

$$
\begin{aligned}
\operatorname{Tr}(J\Pi(\eta+\sigma))&\lesssim\ell\operatorname{rank}J+H^{-1},\\
\operatorname{Tr}(J\Pi\sigma)&\lesssim\ell\operatorname{rank}J+A^{-1}.
\end{aligned}
$$

**同时检测四个正算子。** 把 $I$ 均分为 $\lceil A\rceil$ 段，再沿 $E$ 的两个内部边界点细分。取 [@lem-ou-cauchy-input-projection] 的分段多项式投影 $J=J_m$。各段长度不超过 $a$，所以同一个 $J$ 适用于 $L_0$ 和 $C$，因为两个限制的核都平方可积。忽略区间零测端点，区间上的 $J$ 是零延拓空间中该投影的限制。$E$ 在各段上恒定，故 $EJ=JE$。另外 $\operatorname{rank}J\le m(\lceil A\rceil+2)$。对两个 Gram 算子用迹循环，得到

$$
\operatorname{Tr}((1-J)(\eta+\sigma))\le2\cdot4^{-m} .
$$

置 $M=EJ+(1-E)(1-J)$ 和 $V=\eta+\Pi\sigma-\sigma-\Pi\eta$。$M$ 是正交投影，四个正项的迹各为一。三角不等式给出 $\|V\|_1\le4$，用自伴酉算子 $2M-1$ 作迹对偶测试得到

$$
\begin{aligned}
4-\|V\|_1&\le 2w,\\
w&=\operatorname{Tr}((1-M)\eta)+\operatorname{Tr}((1-M)\Pi\sigma)\\
 &\qquad+\operatorname{Tr}(M\sigma)+\operatorname{Tr}(M\Pi\eta).
\end{aligned}
$$

在 $E,J$ 的四个联合子空间上，这四项中的测试投影依次由 $(1-E)+(1-J)$、$E+J$、$E+(1-J)$、$(1-E)+J$ 控制。对各正项取迹并用 $\Pi$ 保持深度质量，得到

$$
\begin{aligned}
w&\le 2\operatorname{Tr}((1-E)\eta)+2\operatorname{Tr}(E\sigma)\\
&\qquad+\operatorname{Tr}((1-J)(\eta+\sigma))
          +\operatorname{Tr}(J\Pi(\eta+\sigma))\\
&\lesssim\frac{\log(eH)}H+4^{-m}+xm.
\end{aligned}
$$

取 $m=\max(1,\lceil\log(1/x)/\log4\rceil)$，则 $4^{-m}\le x$ 且 $m\le 1+\log(1/x)/\log4$。代入 $(A/H)\Delta_{D_2}=r_A\|V\|_1$ 即得极细间距的界。只对 $\sigma-\Pi\sigma$ 用 $2J-1$ 作同样的迹对偶测试，还得 $0\le2-\Delta_\sigma\lesssim x\log(e/x)+A^{-1}$。

**全间距的偏差。** 由 [@thm-ou-order-two-uniform-width-small-spacing]，$0\le d_\ell\le2$ 且 $|\Delta_\eta-d_\ell|\lesssim H^{-1}$。反三角不等式给出 $|(A/H)\Delta_{D_2}-r_A\Delta_\eta|\le r_A\Delta_\sigma\le2r_A$，于是全间距的偏差至多为 $4/\pi+O(H^{-1})$。取 $\ell=A^{-2}$，极细间距估计给出 $(A/H)\Delta_{D_2}\ge 8/\pi-O(\log(eH)/H)$，同时 $(2/\pi)d_\ell\le4/\pi$，所以得到下界。固定 $\ell$ 时，同一个一致比较定理给出宽度极限 $(2/\pi)d_\ell$。再用 [@thm-ou-order-two-small-spacing-expansion] 中 $d_\ell\to2$ 的结论，得到迭代极限。
:::
