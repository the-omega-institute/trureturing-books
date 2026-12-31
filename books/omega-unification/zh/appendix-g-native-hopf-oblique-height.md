# 精确 Hopf 匹配的高度界与最大转角

固定一个原生右因子对径类，以 $\sigma\in\{-1,1\}^3$ 表示。设 $P=n^\perp$，且 $\|n\|=1$。选定 $n$ 的方向，使 $b=n\cdot\sigma\ge0$，并令 $A=3-b^2$。下文使用尖锐角度定理的带符号模型。该模型采用正的滞后一目标、23 个冻结掩码及滞后、周期上限 41、实数平稳概率、原始首个通过规则和完整整数状态高度。角度下确界为 $\alpha_*=\arccos c_*$，其中 $c_*=-\nu_*$，$\nu_*=(b-1)^2/[4(2-b)]$。以 $H_\delta(P,\sigma)$ 表示在严格角度预算 $\alpha_*+\delta$ 下，对所有冻结跨度均有精确平稳律的表所需的最小高度界的下确界。[尖锐角度定理与固定表模型](https://github.com/the-omega-institute/trureturing-books/blob/a9a1f96b1d67b01400b81b100e305c1be4d64c25/books/omega-unification/zh/appendix-g-native-hopf-lift-infimum.md)

## 角度阈值与高度律 {#ou-native-hopf-oblique-height-law}

::: {.theorem #thm-ou-native-hopf-oblique-height title="精确斜向 Hopf 匹配的高度界" status="written-proof" proof="pf-ou-native-hopf-oblique-height" repository="https://github.com/the-omega-institute/trureturing-books" source="The angle threshold and height law" request="https://github.com/the-omega-institute/trureturing-requests/issues/4633"}

原生单步最大转角 $2\pi/3$ 决定两种高度行为。

1. 在同一张 711 行表上，只需至多七组二元初态对，就能覆盖固定右因子类中的每个实观测平面及每个冻结跨度。最大采样角为 $2\pi/3$，完整状态高度至多为 $725\sqrt{132}$。因此，只要严格角度预算大于 $2\pi/3$，便能以统一有界的高度覆盖全部平面。
2. 当 $0<b<\sqrt3$ 且 $0<\delta\le1$（弧度）时，存在普适常数使得
   $$
   H_\delta(P,\sigma)\le C\max\{A^{-1/2},\sqrt A/\delta\}.
   $$
   若严格预算满足 $\alpha_*+\delta\le 2\pi/3$，任意原始单类表在任一冻结跨度上的精确平稳律，其高度至少为 $\sqrt{3(2-b)}/(4\sqrt A)$。特别地，当 $\delta$ 与 $A$ 同阶且预算严格排除 $2\pi/3$ 时，高度的精确阶为 $A^{-1/2}$。这包括 $b$ 从下方趋于 $\sqrt3$ 时取 $\delta=2\pi/3-\alpha_*$ 的情形。

:::

这些上界衡量保持读出完全精确时所需的带符号角度余量。在 $b=0$ 处，垂直平面的高度定理给出更精确的阶 $\delta^{-1/2}$。下文还估计近最优斜向平稳律与两个最优接触点之间的距离。[垂直平面的高度定理](https://github.com/the-omega-institute/trureturing-books/blob/db079cea51004071ff8f3fb32ea5aaff1a0366d1/books/omega-unification/zh/appendix-g-native-hopf-perpendicular-height.md)

::: {.proof #pf-ou-native-hopf-oblique-height}

## 矩恒等式与整数实现

对相邻归一化状态，记其带符号相对四元数为 $q=c+w$。若产生贡献的门行采用负的右符号，则反转 $w$，使 $\sigma\cdot w=c-1$。此符号约定保持滞后一的二次型读出。设 $\beta$ 是将有贡献的相邻对按 $(1-c)/d_1$ 加权后的概率律，记 $\nu=-\mathbb E_\beta c$ 和 $M=\mathbb E_\beta ww^{\mathsf T}/(1-c)$。全平面的精确匹配给出

$$
M\succeq0,\qquad \operatorname{tr}M=1-\nu,\qquad
M|_P=(1/2-\nu)I_P,\qquad \sigma^{\mathsf T}M\sigma=1+\nu,
\qquad \nu_*\le\nu\le 1/2.
$$

此处 $M|_P$ 表示压缩。这些等式来自尖锐角度定理中的滞后一矩条件。带符号约束平方后给出 $(1-c)^2\le3(1-c^2)$，因此每个有贡献的相邻对满足 $c\ge-1/2$。令 $t=w/(1-c)$，则 $t$ 属于仿射平面 $\mathcal H=\{t:\sigma\cdot t=-1\}$。将 $(1-c)\beta$ 归一化为概率，得到权重 $\theta$ 和二阶矩 $Q=M/(1+\nu)$。反过来，设非负实权重 $\theta_i$ 之和为一，有限点列 $t_i\in\mathcal H$ 实现 $Q=\sum_i\theta_i t_it_i^{\mathsf T}$，且 $(1+\nu)Q$ 满足上述等式。取

$$
q(t)=\frac{\|t\|^2-1+2t}{1+\|t\|^2},\qquad
\beta_i=\theta_i\frac{1+\|t_i\|^2}{1+\operatorname{tr}Q}.
$$

于是 $\sum_i\beta_i=1$、$\mathbb E_\beta c=-\nu$、$\mathbb E_\beta[(1-c)tt^{\mathsf T}]=M$。对每个单位向量 $u\in P$，Hopf 亏量与带符号亏量之比的 $\beta$ 加权平均为 $2(1-\nu-u^{\mathsf T}Mu)=1$。

若有理点 $t\in\mathcal H$ 的分母整除 $N$，则存在一对等范数的本原整数载荷，其加标签前的高度至多为 $N\sqrt{2(1+\|t\|^2)}$。固定范数为 $\sqrt2$ 的整数纯四元数 $B\perp\sigma$，令 $r=(1+\sigma)/2$，并取 $G(X)=rX\bar r$。由 $rB=B\bar r$ 和 $\bar r(1+t)\bar r=t-1$ 得到 $G(B(1+t))=B(t-1)=B(1+t)q(t)$。夹乘恒等式可由 $\sigma t+t\sigma=2$ 和 $\sigma t\sigma=3t+2\sigma$ 展开 $(1-\sigma)(1+t)(1-\sigma)/4$ 得到。用 $N$ 清除分母，再除以各坐标的最大公因数，仍得到相对四元数 $q(t)$。$G$ 作用于虚部坐标的矩阵为 $(-I+\sigma\sigma^{\mathsf T}+[\sigma]_\times)/2$，其中 $[\sigma]_\times v=\sigma\times v$。此矩阵是整数正交矩阵，保持载荷的本原性。

以下构造都取 $\|t_i\|^2<1$，因此 $c_i<0$。对于冻结跨度 $T$，把总循环权重 $\mu_j(T)\beta_i/(1-c_i)$ 赋给掩码 $j$ 与初态对 $i$ 的组合，并均匀分到各相位。这里 $\mu(T)=D^{-1}d(T)$ 沿用尖锐角度定理中的正掩码权重。掩码权重之和小于 $9/10$，因此单位保持态分到正的质量。两个比特相同的样本贡献零亏量。比特相反时，两种顺序给出相同的带符号亏量与 Hopf 亏量。此前的比值恒等式因此对每个冻结滞后和每个单位向量 $u\in P$ 实现精确匹配。在原表中，源标签为 $g$ 的门行能通过标签为 $a$ 的本原状态，当且仅当 $g$ 整除 $a$。这是因为相邻相位的标签互素，且 $G^{\pm1}$ 保持本原性。按源标签递减排列，首个通过的就是指定门行。这保证完整冻结周期，并使最大载荷高度至多乘以 725。[固定表、门控证明与掩码概率律](https://github.com/the-omega-institute/trureturing-books/blob/a9a1f96b1d67b01400b81b100e305c1be4d64c25/books/omega-unification/zh/appendix-g-native-hopf-lift-infimum.md)

## 七组通用初态对

当 $A>0$ 时，令 $s=\sigma/\sqrt3$、$g=(n-bs/\sqrt3)/\sqrt{A/3}$，并取垂直于 $s,g$ 的单位向量 $f$。于是 $n=(b/\sqrt3)s+\sqrt{A/3}\,g$，而 $P$ 的一组标准正交基为 $f,k$，其中 $k=\sqrt{A/3}\,s-(b/\sqrt3)g$。记 $d=1/2-\nu$，在有序基 $s,f,g$ 下取对角矩阵 $M$，其对角元为 $(1+\nu)/3,d,d/3$。它的迹与 $\sigma$ 方向上的矩满足所需条件。它在 $P$ 上的压缩等于 $dI_P$ 当且仅当 $A(1+\nu)+b^2d=9d$，故取

$$
d=\frac{3A}{4(6-b^2)},\qquad \nu=\frac12-d.
$$

特别地，$d\ge0$ 且 $\nu\ge1/8$。对于 $A=0$，取 $M=ss^{\mathsf T}/2$，并任取一对标准正交向量 $f,g\in s^\perp$。记 $Q=M/(1+\nu)$ 和 $E=\sigma^\perp$。两种情形均有

$$
Q=\frac{ss^{\mathsf T}}3+m\left(\frac{\Pi_E}4+\frac{ff^{\mathsf T}}2\right),\qquad
m=\operatorname{tr}(Q|_E)=\frac{4A}{3(9-b^2)}\le\frac49.
$$

令 $d_i$ 为对 $(1,-1,0),(1,0,-1),(0,-1,1)$ 分别施加 $\sigma$ 的逐坐标符号变换所得到的三个向量，记 $e_i=d_i/\sqrt2$。垂直平面证明中的三方向恒等式给出 $\sum_i\lambda_i e_i e_i^{\mathsf T}=\Pi_E/4+ff^{\mathsf T}/2$，其中 $\lambda_i=2(e_i\cdot f)^2/3$ 非负且和为一。将三个方向写为 $(1,0),(1/2,\sqrt3/2),(1/2,-\sqrt3/2)$，直接展开矩阵各项即得此式。

取七个有理参数 $t_0=-\sigma/3$ 和 $t_0\pm d_i/2$。中心点权重取 $1-2m$，方向 $i$ 上的两个点各取权重 $m\lambda_i$。相反的偏移抵消交叉项，所得二阶矩为 $ss^{\mathsf T}/3 + m\sum_i\lambda_i e_i e_i^{\mathsf T}=Q$。在 $A=0$ 处，只有中心点具有正权重。在所有情形中，中心权重至少为 $1/9$。中心的平方半径为 $1/3$，外点的平方半径为 $5/6$。相应的标量重叠为 $-1/2$ 和 $-1/11$，故最大采样角恰为 $2\pi/3$。在上述整数提升中取公分母 $N=6$，最大载荷范数至多为 $\sqrt{132}$。结合掩码概率律，同一组七对初态便对所有 $n,T$ 给出第一项结论。

## 排除中心点时的高度下界

记 $q_0=-r=q(t_0)$。施加前述符号约定之前，设有贡献的门行实际采用右符号 $\tau=\pm\sigma$，相应中心为 $q_{0,\tau}=-(1+\tau)/2$。若 $V$ 是实际整数源状态，$G_\mathrm{row}$ 是不含缩放的门变换，则带符号相对四元数到中心的距离为

$$
\|q-q_0\|=\frac{\|G_\mathrm{row}(V)-Vq_{0,\tau}\|}{\|V\|}.
$$

负号情形反转虚部，距离保持不变。分子中的两个向量均为半整数坐标。对于 $G_\mathrm{row}$，这是因为左右半单位乘法矩阵的元素均为 $\pm1/2$，乘积中每一项都是四个带符号的四分之一之和。若严格预算排除 $2\pi/3$，每个有贡献的 $q$ 均异于 $q_0$，故距离至少为 $1/(2H)$。立体投影坐标给出

$$
\|q(t)-q(t_0)\|=\frac{2\|t-t_0\|}{\sqrt{(1+\|t\|^2)(1+\|t_0\|^2)}}\le2\|t-t_0\|.
$$

在矩权重 $\theta$ 下，关于 $t_0$ 的二阶矩为 $\operatorname{tr}Q-1/3$，因为 $t-t_0\perp\sigma$。利用 $\nu\ge\nu_*$ 和 $1/2-\nu_*=A/[4(2-b)]$，得到

$$
\frac1{16H^2}\le \mathbb E_\theta\|t-t_0\|^2
=\frac{4(1/2-\nu)}{3(1+\nu)}\le\frac{A}{3(2-b)}.
$$

所述下界由此对任意原始表成立，也允许采用不同的标签布局。由 $1/2-\nu_*=A/[4(2-b)]$，以及 $\arccos$ 的导数绝对值在 $[-1/2,0]$ 上介于 $1$ 与 $2/\sqrt3$ 之间，可知角度差 $2\pi/3-\alpha_*$ 与 $A$ 在普适常数意义下同阶。

## 斜向平面的高度上界与精确有理原子

设 $0<b<\sqrt3$ 且 $0<\delta\le1$。令 $\eta=\delta/4$。尖锐角度行列式条件的第二个根 $\nu^+$ 满足 $\Delta=\nu^+-\nu_*=bA/[2(4-b^2)]$。取 $l=\min(\eta/2,\Delta/2)$ 和 $\nu=\nu_*+l$。在有序标准正交基 $e=(\sigma-bn)/\sqrt A, f=n\times e,n$ 下，依照尖锐角度定理的式（11）取 $M$。其对角元为 $d,d,\nu$，其中 $d=1/2-\nu$，唯一可非零的非对角位置是 $e,n$ 的对称项 $h(\nu)/(2b\sqrt A)$，这里 $h(\nu)=(b^2-1)/2+(4-2b^2)\nu$。该矩阵满足全部矩条件，且 $e,n$ 子块的迹为 $1/2$，行列式为

$$
\frac{l}{2b}\left(1-\frac{l}{\Delta}\right)\ge\frac{l}{4b}.
$$

又有 $d\ge A/16$，因为 $\Delta/(1/2-\nu_*)=2b/(2+b)$ 且 $l\le\Delta/2$。记 $Q=M/(1+\nu)$。令 $S$ 在 $\mathbb R\sigma$ 上为恒等变换，在 $E=\sigma^\perp$ 上乘以 $A^{-1/2}$。记 $\widetilde Q=SQS$ 和 $\rho=\min(1,\delta/A)$。缩放后的矩仍满足 $\sigma^{\mathsf T}\widetilde Q\sigma=1$。由 $l/b\ge \min(\delta,A)/16$、$\det(S)^2=A^{-2}$、$1+\nu\le3/2$，其行列式至少为 $\rho/3456$。用上一节的界可得其迹为 $1/3+(\operatorname{tr}Q-1/3)/A<2$。因此 $\lambda_{\min}(\widetilde Q)\ge\rho/13824$。

原参数需落在以下球壳内。

$$
L<\|t\|^2<1,\qquad L=\frac{1-\nu_*-\eta}{1+\nu_*+\eta}.
$$

所得标量均为负且大于 $-\nu_*-\eta$。由 $\nu_*+\eta\le3/4$，相应角度比 $\alpha_*$ 高出的量小于 $2\eta<\delta$。记 $R^2=\operatorname{tr}Q=(1-\nu)/(1+\nu)$。我们有 $R^2-L\ge(32/49)(\eta-l)\ge4\delta/49$，又有 $1-R^2\ge\min(\delta,A)/24$。当 $b\ge1/2$ 时用 $l\ge\min(\delta,A)/32$，当 $b<1/2$ 时用 $\nu_*\ge1/32$。经过 $S$，$\mathcal H$ 上一点的平方半径由 $u$ 变为 $1/3+(u-1/3)/A$。因此，缩放后的矩阵迹与球壳两端边界的间隔均至少为 $\rho/24$。

在 Frobenius 内积下，为满足 $\sigma^{\mathsf T}F\sigma=0$ 的五维对称扰动空间 $F$ 取一组标准正交基。由 $|\operatorname{tr}F_i|\le\sqrt3$，十个顶点 $\widetilde Q\pm(\rho/30000)F_i$ 都正定，且其迹落在缩放后的开区间内。它们的凸包在仿射矩空间中含有以 $\widetilde Q$ 为中心、半径为 $\rho/(30000\sqrt5)$ 的 Frobenius 球。固定迹和 $\sigma$ 方向上的矩并逐步降秩，可将每个顶点表示为至多四个秩一矩 $\widetilde t\widetilde t^{\mathsf T}$ 的混合，其中 $\widetilde t\in\mathcal H$，且平方半径等于顶点的迹。事实上，秩为 $r\ge2$ 时，支撑在该子空间上的对称矩阵空间维数为 $r(r+1)/2>2$，因此可沿一个迹为零且保持 $\sigma$ 方向矩的非零扰动在两个方向上降秩。每次降秩保持两个仿射约束，且每个分支的秩严格降低。[固定半径下的降秩分解](https://github.com/the-omega-institute/trureturing-books/blob/a9a1f96b1d67b01400b81b100e305c1be4d64c25/books/omega-unification/zh/appendix-g-native-hopf-lift-infimum.md)

将每个原子映回 $t=S^{-1}\widetilde t$。把前两个坐标舍入到分母为 $N=\lceil 2000000/(\rho\sqrt A)\rceil$ 的格点，再由 $\sigma\cdot t'=-1$ 精确解出第三个坐标。于是 $t'\in\mathcal H$ 为有理点，且 $\|t'-t\|<2/N$。误差属于 $E$，故其缩放范数至多为 $\rho/10^6$。舍入前，缩放原子的范数小于 $\sqrt2$。这是因为它的平方范数等于顶点的迹，而该顶点与一个迹至多为 $1/3+1/[3(2-\sqrt3)]$ 的矩阵相距不超过 $\rho/30000$。因此，缩放后的平方半径误差以及秩一矩误差均不超过 $3\rho/10^6$。每个原子仍严格落在球壳内，各替代顶点的移动量也小于内切半径的一半。于是对每个单位方向，至少有一个替代顶点相对 $\widetilde Q$ 的投影为正。若该点在有限凸包之外，凸分离就会与此性质矛盾。因此 $\widetilde Q$ 仍是舍入后的缩放矩的精确凸组合。施加 $S^{-1}$，得到 $Q$ 由至多四十个有理原子组成的精确表示。

线性整数提升给出至多 $2N$ 的载荷高度，通用掩码表给出至多 $1450N$ 的完整状态高度。由 $(\rho\sqrt A)^{-1}=\max(A^{-1/2},\sqrt A/\delta)$ 且右端至少为 $1/\sqrt3$，所述上界成立。特别是对 $0<b\le b_1<\sqrt3$，当 $b\to0$ 时，常数仍可统一选取。

## 两个斜向接触点的稳定性

继续使用亏量加权概率律 $\beta$，并设 $0<b<\sqrt3$。假设每个有贡献的重叠都满足 $c\ge c_*-\varepsilon$，其中 $\varepsilon$ 为标量余量。定义

$$
z=\frac{(1-b)e+\sqrt A\,n}{\sqrt{4-2b}},\qquad
w_\pm=\frac{3-b}{4(2-b)}\bigl(n-\sigma\pm n\times\sigma\bigr).
$$

向量 $z$ 是最优接触平面的单位法向量。对于任何原始表及其滞后一全平面精确平稳律，下面的等式成立。

$$
\mathbb E_\beta\frac{(z\cdot w)^2}{1-c}=z^{\mathsf T}Mz=\frac{\nu-\nu_*}{b}\le\frac{\varepsilon}{b}.
$$

事实上，通分后 $z^{\mathsf T}Mz$ 的分子为 $(1-b)^2(1/2-\nu)+A\nu+(1-b)h(\nu)/b$，其中常数项为 $-(1-b)^2/(2b)$，一次项系数为 $4/b-2$。上界随即由 $\mathbb E_\beta c=-\nu$ 得到。此式只用到 $M$ 中精确固定的矩阵元，因而允许该矩阵的 $f,n$ 元任意取值。

为估计对接触点的集中程度，令 $v=(n-\sigma)/\sqrt{4-2b}$ 并写成 $w=a v+p f+g z$。这些坐标轴标准正交。由 $\sigma\cdot v\ne0$ 与 $\sigma\cdot f=0$，带符号约束给出 $|a-a_*|\le C_b(|c-c_*|+|g|)$，其中 $a_*$ 为两接触点共有的 $v$ 坐标。范数等式给出 $|p^2-p_*^2|\le C_b'(|c-c_*|+|g|)$，其中 $p_*=\sqrt A(3-b)/[4(2-b)]>0$ 是接触点 $f$ 坐标的绝对值。除以 $|p|+p_*$，放大常数后，同样的上界适用于 $||p|-p_*|$。由此可按 $p$ 的符号选择较近的接触点，到该点的距离平方由常数乘以 $(c-c_*)^2+g^2$ 控制。

由 $\mathbb E_\beta(c-c_*)\le0$ 及 $c-c_*\ge-\varepsilon$，可得 $\mathbb E_\beta|c-c_*|\le2\varepsilon$ 和 $\mathbb E_\beta(c-c_*)^2\le4\varepsilon$。法向矩恒等式还给出 $\mathbb E_\beta g^2\le2\varepsilon/b$。因此，到 $\{w_+,w_-\}$ 的距离平方在亏量加权下的均值为 $O_b(\varepsilon)$。按 $p$ 的符号分组，两组的概率之差是 $O_b(\sqrt\varepsilon)$。因为 $w_e w_f/(1-c)$ 在两个接触点取互为相反数的非零值，且由 $M_{ef}=0$ 知该函数的均值为零。在 $c\le1/2$ 的区域，用前述距离界及 Cauchy–Schwarz 不等式控制函数与较近接触点取值之差。在 $c>1/2$ 的区域，由 $\|w\|^2=1-c^2$，函数绝对值至多为一，该区域的概率至多为 $4\varepsilon$。因此当 $\varepsilon$ 充分小时，每组至少占四分之一的亏量权重，并有一个实际贡献对到相应接触点的距离至多为 $O_b(\sqrt\varepsilon)$。在 $0<b<\sqrt3$ 的任一紧子区间，可统一选取这些稳定性常数。

:::
