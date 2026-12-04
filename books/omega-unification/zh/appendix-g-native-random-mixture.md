# 原生门址与随机制备混合时的编码顺序 {#ou-native-random-mixture}

**MODEL / ARGUED** 通常沿用确定门址、偶尔启用随机制备时，观察顺序仍会改变压缩的风险阶。混合比例为零时，两种顺序完全等价。在正率 Haar–Poisson 实验中，任何固定正比例都保留单侧 $L^{-2/3}$、双侧 $L^{-1/3}$ 的前置阶，以及共同的 $L^{-2}$ 后置阶。更一般地，当 $\Pr(J=1)>0$ 时，要使系数一致地缩为混合比例的平方，必须先保留一标记的最优判别。本页给出该门槛、完整上下界和有限高度转移。原有[纯随机制备](ch15-s05-s01-one-zero-gate-and-seed.md#ou-one-zero-address-rank-risk)的记录表、计数及风险界继续适用。

## 混合实验与零比例端点 {#ou-native-mixture-experiment}

固定 $0<a<1$，仍用 $(2,3,5;7,11,13)$ 六素数、$u_j=\gamma\log p_j\bmod2\pi$、$x_j=\cos u_j$ 和 $\beta=a/6$。确定选择器取 $s_0(u)=\operatorname{sign}x$，零坐标取正号，正是[原生六素数门址](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-3)的约定。每次试验独立抽取同一纵坐标法则和一个隐藏的 $\operatorname{Bernoulli}(t)$ 硬币，$0\le t\le1$。两假设使用相同的硬币法则。硬币为零时均取 $s=s_0(u)$，为一时使用原来的仿射随机制备。因此

$$
P_i(s\mid u)=(1-t)\boldsymbol1_{\{s=s_0(u)\}}
+\frac{t}{64}(1+i\beta s\cdot x),\qquad i=0,1.
$$

仍由正号给除数位 $1$，门为 $(1+A)q(1-B)/4$。右地址符号是 $B$，右乘因子虚部是 $-B$。一次实验固定一个可见记录，取左三元组、右三元组或完整双侧符号组。令其活跃维数为 $d=3$ 或 $6$，$n=2^d$，以下 $x$ 仅含这些活跃坐标。记 $y_0=\operatorname{sign}x$，$z_y=\beta y\cdot x$，则

$$
\begin{aligned}
w_y(x)&=P_0(Y=y\mid x)=(1-t)\boldsymbol1_{\{y=y_0\}}+t/n,\\
r_y(x)&=\frac{P_1(Y=y\mid x)}{P_0(Y=y\mid x)}
=\begin{cases}1+z_y,&y\ne y_0,\\1+h z_y,&y=y_0,\end{cases}\\
h&=\frac{t}{n(1-t)+t}\le t.
\end{aligned}
$$

比值公式先在 $t>0$ 使用。称 $y=y_0(x)$ 为原生匹配，即使该地址由随机分支抽中也算匹配。匹配得分 $z_{y_0}=\beta\sum_j|x_j|\ge0$。编码器和接收者均不读取隐藏硬币。由于条件门址法则只依赖活跃 $x$，可把纵坐标编码核条件平均成 $Q(\ell\mid x)$ 或 $Q(\ell\mid x,y)$，不改变两假设的输出法则。

保留原有独立保留机制和可见计数 $J$。允许 $J\sim\operatorname{Bin}(K,p)$、$Kp\le\Lambda$，或 $J\sim\operatorname{Pois}(\lambda)$、$\lambda\le\Lambda$。计数法则在两假设下相同，并独立于保留的独立同分布标记。逐标记独立使用同一公共编码核及私有随机数。前置和后置核分别在看到 $Y$ 前后编码，接收者总看见 $(Y,\ell)$。所有风险均为等先验最优 Bayes 错误率。完整基准始终是相同 $Y$ 的 $(\gamma,Y)$。用 $\Delta^o_{h,L}(t)$ 和 $\Delta^o_{T,L}(t)$ 表示 Haar 相位和实际截断名册上，最优标签风险减去完整风险。两者使用同一个实际计数法则。下标 $h$ 表示 Haar，标量 $h$ 由上面的似然比公式定义。

在 $t=0$，两假设逐试验相同，所有计数和标签预算的风险均为 $1/2$，风险差均为零。此时两种顺序还可精确模拟。前置编码器从 $\gamma$ 算出 $y_0$ 后调用任意后置核 $Q(\ell\mid\gamma,y_0)$。反向模拟直接忽略提前看到的 $Y$。这对实际名册和 Haar 相位都成立。

在 $t>0$，给定 $x$ 的一标记总变差为

$$
\operatorname{TV}\bigl(P_0(Y\mid x),P_1(Y\mid x)\bigr)
=\frac{t}{2n}\sum_y|z_y|.
$$

这里直接相减得 $P_1-P_0=t z_y/n$，没有对隐藏分支再条件化。完整一标记风险因此是 $1/2-t\,\mathbb E\sum_y|z_y|/(4n)$。任意计数下，张量化总变差给出所有标签风险差的共同上界 $C_a\mathbb E[J]t$。

## 一标记门槛和一致风险界 {#ou-native-mixture-rates}

令 $N_d$ 为中心超平面排列 $y\cdot x=0$，$y\in\{-1,1\}^d$，在 $\mathbb R^d$ 中的开腔室数。每个腔室都与 $(-1,1)^d$ 相交。取每对 $\{y,-y\}$ 中的 $y=(1,b)$，腔室符号向量就是 $d-1$ 个二值输入上的严格仿射阈值真值表。因此 $N_3=14$，$N_6=94572$，计数对应 [OEIS A000609](https://oeis.org/A000609) 的第 $2$ 和第 $5$ 项。这里只把这些数作为已枚举的阈值函数计数使用。

定义

$$
L_*^{\rm pre}=N_d,\qquad L_*^{\rm post}=2,\qquad
q_{\rm pre}=2/d,\qquad q_{\rm post}=2.
$$

**一致估计。** 对固定 $a,d,\Lambda$，存在正常数 $c,C,C_0$，对所有 $0<t\le1$、$L\ge L_*^o$ 同时成立

$$
\begin{aligned}
c\,\Pr(J=2)t^2L^{-q_o}
&\le\Delta^o_{h,L}(t)\le Ct^2L^{-q_o},\\
t^2\Pr(J=2)\bigl(cL^{-q_o}-C\rho_T^2\bigr)
&\le\Delta^o_{T,L}(t)
\le Ct^2\bigl(L^{-q_o}+\rho_TL^{-q_o/2}\bigr),\\
\rho_T&=C_0/\log T.
\end{aligned}
$$

第二行使用原有经典 RH 与 Landau 输入，并要求 $T$ 充分大，大小可独立于 $t,L$ 选取。常数可依赖固定素数和记录，但不依赖编码核、$t,L,K,p$。对 $J\sim\operatorname{Pois}(\lambda)$、$0<\lambda<\infty$，有 $\Pr(J=2)=e^{-\lambda}\lambda^2/2>0$，所以 Haar 风险差一致为 $\Theta_{a,d,\lambda}(t^2L^{-q_o})$。这特别给出每个固定正混合比例的尖锐指数。

门槛是精确保留 Haar 一标记 Bayes 风险所需的最小标签数。固定 $L<L_*^o$ 时，存在 $c_{a,d,L}>0$ 使

$$
c_{a,d,L}\Pr(J=1)t\le\Delta^o_{h,L}(t)\le C_{a,\Lambda}t.
$$

同一低标签下界在充分大有限高度成立，常数可减小。Poisson 的 $\Pr(J=1)=e^{-\lambda}\lambda>0$，故低于门槛的固定预算在 $t\downarrow0$ 时是 $\Theta(t)$，门槛以上则是 $\Theta(t^2L^{-q_o})$。不能把平方系数推广到所有标签预算。计数没有一标记或两标记质量时，所写下界分别可为零。

### 门槛的证明

一标记的最优决策由 $z_y$ 的符号决定，原生匹配也遵守此规则。后置核保留这一符号只需两标签。单标签对任意固定 $y$ 都合并得分正负的开集，严格损失总变差。

前置核记录所在腔室即可同时给出所有 $y$ 的得分符号。边界点选取任意包含该点的腔室闭包。非零得分符号不变，零得分对风险没有贡献。

反之，从 $L+1$ 个不同腔室各取一个闭内小盒，使所有非零得分远离零。每盒有正 Haar 质量。给定任意随机前置核，分别为每个盒选择一个获得该盒至少 $1/L$ 质量的标签。共有 $L+1$ 个盒、至多 $L$ 个标签，因此至少两个盒选中同一标签，且某个 $y$ 的得分在两盒上异号。该输出格的正负有号质量各至少 $c_{a,d,L}t$。三角不等式的严格损失给出相同量级的一标记风险差。后置单标签同理。其他计数的损失非负，再乘实际 $\Pr(J=1)$。有限高度时，把这些盒缩小并使用下文有界抖动，质量仍有统一正下界。

## 上界的完整构造 {#ou-native-mixture-upper}

先证明 Haar 上界。坐标正交象限和原生匹配标志有助于高分辨率编码，但不计入上面的一标记最小门槛。取 $M\ge1$，$\delta=1/M$。对每个得分同时保留符号、宽度至多 $\delta$ 的普通区间，以及下列变换的宽度至多 $\delta$ 的区间

$$
v_h(z)=\frac{z}{h+|z|},\qquad
\frac{d z}{d v_h}=\frac{(h+|z|)^2}{h}.
$$

前置编码还保留坐标正交象限，并对全部 $n$ 个符号行使用这些区间。每个区间边界都是某个仿射超平面 $y\cdot x=c$。共 $O_d(M)$ 个超平面把固定维数空间分成至多 $C_dM^d$ 个格。后置编码只需当前得分和原生匹配标志，共至多 $C_dM$ 格。普通区间控制远离零处的误差，$v_h$ 区间分辨随 $h$ 收缩的零邻域。两个构造均使用相同的逐标记确定核。

在每个格内取可能似然比的下确界 $\underline r$，乘积 $\prod_{j=1}^m\underline r_j\ge1$ 时选择 $H_1$，否则选择 $H_0$。所有比值在 $[1-a,1+a]$。原生匹配格的 $\underline r\ge1$。该规则只会在真实乘积 $P=\prod r_j>1$ 时误选 $H_0$，其相对完整最优规则的风险损失恰为

$$
\frac12\,\mathbb E_0\bigl[(P-1)\boldsymbol1_{\{P>1,\ \prod_j\underline r_j<1\}}\mid J=m\bigr].
$$

在 $m=0,1$ 损失为零。对 $m\ge2$ 按非匹配标记个数分解。

**至少两个非匹配标记。** 普通区间给每个 $\log r$ 至多 $C_a\delta$ 的误差。因此误选要求 $0<\log P\le C_am\delta$，损失被积函数至多 $C_a^m m\delta$。固定一对有序非匹配位置，并对除第一位置外的全部标记条件化，包括第二个指定位置。第一位置的得分必须落在长度 $C_am\delta$ 的区间内。其 $H_0$ 子概率不超过 $C_at\delta m$。这是因为非匹配地址的质量为 $t/n$，去掉非匹配限制后，每个固定符号得分的 Haar 密度有界。至少三个独立 arcsine 变量的卷积有界，证明已在[六素数章节](ch15-s05-s01-one-zero-gate-and-seed.md#ou-one-zero-address-rank-risk)给出。再对其他标记积分，第二个指定非匹配位置的总质量至多 $t$。对至多 $m(m-1)$ 对求和，得到 $C_a^m\operatorname{poly}(m)t^2\delta^2$。

**恰好一个非匹配标记。** 记其得分为 $z$。若 $z\ge0$，所有格下界均至少为一，不会误选。若 $z<0$ 且真实乘积大于一，原生匹配因子给出

$$
0<-z\le C_a m h,\qquad
0<\log P\le C_a m h.
$$

第一式由 $-\log(1+z)<\sum_{\rm match}\log(1+h z_j)\le C_am h$ 及 $-\log(1+z)\ge-z$ 得到。若 $\delta\le c_a/(m+1)$，则在该范围内，与真实 $v_h(z)$ 相邻的区间端点也满足 $1-|v_h|\ge c_a/(m+1)$。上面的逆导数公式使非匹配得分误差至多 $C_ah(m+1)^2\delta$。原生匹配得分的普通区间使其对数误差至多 $C_ah\delta$。因此误选时

$$
0<\log P\le D_m h\delta,\qquad
D_m=C_a(m+1)^4.
$$

若 $\delta>c_a/(m+1)$，直接用 $\log P\le C_am h$，增大 $D_m$ 后仍得同一结论。固定其余标记后，$\log(1+z)$ 的导数在固定正常数之间，所以允许的 $z$ 区间长度至多 $C_aD_mh\delta$。该非匹配位置的 $H_0$ 子质量至多 $C_atD_mh\delta$。损失被积函数至多 $C_a^mD_mh\delta$。对位置求和，得到

$$
C_a^m\operatorname{poly}(m)t h^2\delta^2
\le C_a^m\operatorname{poly}(m)t^2\delta^2.
$$

零个非匹配标记不产生损失。这完成所有情况。Binomial 与 Poisson 都满足 $\mathbb E e^{bJ}\le\exp\{\Lambda(e^b-1)\}$，$b\ge0$，故对 $m$ 求和后上界为 $C_{a,d,\Lambda}t^2\delta^2$。预算允许精细网格时取 $M$ 为 $L^{1/d}$ 或 $L$ 的固定常数倍向下取整，即得所需指数。

还须处理从精确符号门槛到网格可用预算之间的有限多个 $L$。只保留得分符号：前置时用腔室符号，后置时用当前得分符号；任一报告符号为负就选 $H_0$，否则选 $H_1$。在 $x=0$ 处，选一个闭包包含原点、且为全正号行报告正号的腔室。其他 $x\ne0$ 的原生匹配得分 $\beta\sum_j|x_j|$ 严格为正，任何包含该点的腔室闭包都保留这一正号。后置标签把零得分归为非负。因此所有原生匹配的报告符号均非负。腔室边界上的零得分仍可能被前置标签判负。至少两个非匹配标记的总质量至多 $m(m-1)t^2/2$，损失被积函数至多 $C_a^m$。恰好一个非匹配标记且发生误选时，其得分属于闭带 $[-C_a m h,0]$，完整乘积的正余量为 $O_a(mh)$。Haar 下带内子质量为 $O_a(tmh)$，故损失为 $C_a^m\operatorname{poly}(m)t h^2\le C_a^m\operatorname{poly}(m)t^2$。求和给 $Ct^2$。这些预算的 $L^{-q_o}$ 有固定正下界，扩大常数即可衔接。

## 两标记曲率下界 {#ou-native-mixture-lower}

令 $R_2$ 为第二个完整标记的似然比，$\eta_t$ 为 $H_1$ 下 $1/R_2$ 的法则。换测度给出

$$
\Phi_t(r)=\mathbb E_0|rR_2-1|
=\int|r-v|\,d\eta_t(v).
$$

在正正交象限内部，固定一个含正负号的行 $y_*$，并选一个得分 $z_{y_*}=0$ 的内点及其小邻域。这样的点可让正负项的和相等而构造。该行在整个邻域都不是原生匹配。改变一个坐标使得分穿过零，其他坐标留在内区间，得到得分密度在零附近有正下界。其 $H_1$ 权重为 $t(1+z_{y_*})/n$。对倒数换元后，存在与 $t$ 无关的 $I\ni1$，使 $\eta_t$ 在 $I$ 上的密度至少为 $c_at$。于是对 $r,b\in I$，$\Phi_t$ 的 Bregman 余项至少为 $c_at(r-b)^2$。

取很小的固定正坐标盒 $P$，其闭包在正正交象限内，并使所有 $1+z_y(P)$ 落在 $I$ 内部。把第二标记完全公开。第一标记公开是否属于 $P$，在盒外或原生匹配时也完全公开，在盒内非匹配时只保留原来的 $Y$ 和标签。这是标签实验的细化。其损失因而不超过原标签损失。

两标记完整风险为 $1/2-\mathbb E_0|R_1R_2-1|/4$。在细化格内把 $R_1$ 替换成其 $H_0$ 格均值，风险差恰为相应 Jensen 差的四分之一。前置核在 $P$ 内每个非匹配地址上的 $H_0$ 权重都是 $t/n$。故同一标签的条件坐标均值 $c_\ell$ 与该地址无关。记 $y_0=(1,\ldots,1)$，则

$$
\sum_{y\ne y_0}\bigl[z_y(x)-z_y(c_\ell)\bigr]^2
=\beta^2(x-c_\ell)^\top(nI-y_0y_0^\top)(x-c_\ell).
$$

最小特征值为 $n-d>0$。第一标记权重贡献一个 $t$，曲率贡献另一个 $t$。Haar 坐标密度在 $P$ 有正下界，所以即使核随机，损失至少为

$$
c_at^2\int_P\min_{\ell\le L}\|x-c_\ell\|^2\,dx
\ge c_at^2L^{-2/d}.
$$

最后一步取半体积覆盖。$L$ 个半径 $r$ 的球的总体积至多 $Lv_dr^d$，令其等于 $|P|/2$，未覆盖的一半至少贡献 $r^2|P|/2$。随机核的加权平方距离不小于到最近中心的平方距离。

后置时固定一个非匹配行 $y$。在同一小盒上，标量 $1+z_y$ 在某个内区间的密度有正下界。其标签均值可依赖 $y$，但一维覆盖仍给 $c_at^2L^{-2}$。这些下界对一切公共随机编码核成立。其他计数的损失非负，乘实际 $\Pr(J=2)$ 即得 Haar 下界。

## 有限高度的有界抖动转移 {#ou-native-mixture-height}

直接复用[六素数有限高度证明](appendix-g-norm-five-zero-testing.md#ou-six-prime-address-cutoff-proof)的相位耦合。它由原有 RH 与 C.1 输入构造 $U\sim\mu_T$ 和 $V\sim\nu_T$，满足

$$
c\,h_d\le\nu_T\le C\,h_d,\qquad
\|U-V\|_\infty\le\rho_T=C_0/\log T.
$$

这里 $h_d$ 为 $d$ 维角 Haar 测度。该构造只使用相位名册，不依赖 $t$。以下每处只在固定非匹配地址上输运得分，或把盒限制在正交象限内部，不把跨正交象限的原生似然比当作全局 Lipschitz 函数。

对任意固定符号行 $y$ 和区间 $B$，先去掉 $y\ne y_0(U)$ 的限制。得分 $z_y$ 对角变量 Lipschitz，输运后把区间两端扩大 $C_a\rho_T$，并用 $\nu_T\le C h_d$ 与有界 Haar 得分密度，得到

$$
P_{0,T}\{Y=y,\ y\ne y_0(U),\ z_y(U)\in B\}
\le C_at(|B|+\rho_T).
$$

上界证明中的真实格仍保持符号和原生匹配标志。至少两个非匹配位置时，带的长度为 $O_a(m\delta)$，另一位置仍有至多 $t$ 的质量，故损失为 $C_a^m\operatorname{poly}(m)t^2(\delta^2+\rho_T\delta)$。恰好一个时，带长和被积函数分别为 $O_a(D_mh\delta)$ 与 $C_a^mD_mh\delta$，故损失至多

$$
C_a^m\operatorname{poly}(m)t(h\delta+\rho_T)h\delta
\le C_a^m\operatorname{poly}(m)t^2(\delta^2+\rho_T\delta).
$$

对精确符号预算的构造，前置腔室标签可能把真实零得分判负。恰好一个非匹配标记且发生误选时，必须使用包含零的闭带 $[-C_a m h,0]$。上述区间质量界使其非匹配子质量为 $O_a(t(mh+\rho_T))$，损失被积函数为 $O(C_a^m m h)$。因而对非匹配位置求和后的贡献至多

$$
C_a^m\operatorname{poly}(m)t(mh+\rho_T)h
\le C_a^m\operatorname{poly}(m)t^2(1+\rho_T).
$$

至少两个非匹配标记的贡献仍至多 $C_a^m\operatorname{poly}(m)t^2$，而零个时没有损失。这就给出 $\delta=1$ 的估计，也覆盖零得分原子。计数指数矩完成有限高度上界。

下界只用上节的固定混合符号行 $y_*$，并把其第二标记邻域缩小到正交象限内部。若 $V$ 在缩小邻域，充分大 $T$ 时 $U$ 仍在原邻域，该地址必定非匹配。用 $\nu_T\ge c h_d$，把倒数得分区间各端缩去 $C_a\rho_T$，得到对 $B\subset I$

$$
\eta_{T,t}(B)\ge c_at(|B|-C_a\rho_T)_+.
$$

令 $\Phi_{T,t}(r)=\int|r-v|\,d\eta_{T,t}(v)$。对 $r,b\in I$ 和任意支撑斜率 $d_b$，每个绝对值函数的 Bregman 余项非负。位于 $r,b$ 间中间一半的结点各贡献至少 $|r-b|/2$。区间质量界及配平方给出

$$
\Phi_{T,t}(r)-\Phi_{T,t}(b)-(r-b)d_b
\ge c_at|r-b|^2-C_at\rho_T^2.
$$

这也覆盖结点原子。在 $v=b$ 处选 $[-1,1]$ 中对应的支撑斜率，余项仍非负。取实际 $H_0$ 格均值并积分，线性项抵消。第一标记只保留盒内非匹配部分，其总质量至多 $t$，故总误差为 $C_at^2\rho_T^2$，没有 $L$ 因子。

在第一标记盒内取 $P'\Subset P$。$x(V)\in P'$ 保证 $x(U)\in P$，原生地址固定为 $y_0$。令 $\mathcal B$ 为 $P$ 内保留部分的非空标签格的实际 $H_0$ 条件坐标均值 $c_\ell$ 所成的集合，至多有 $L$ 个中心。前置情形继续使用 $nI-y_0y_0^\top$，以及

$$
\operatorname{dist}(x(U),\mathcal B)^2
\ge\tfrac12\operatorname{dist}(x(V),\mathcal B)^2-C_a\rho_T^2.
$$

对 $V$ 的 Haar 下支配和半体积覆盖给出 $t^2(c_aL^{-2/d}-C_a\rho_T^2)$。后置情形在固定非匹配行的内区间上用同一标量平方距离不等式，得到 $t^2(c_aL^{-2}-C_a\rho_T^2)$。乘实际 $\Pr(J=2)$，有限高度下界闭合。

当 $\Pr(J_T=2)$ 有固定正下界，且 $\rho_TL^{q_o/2}$ 足够小时，两端仍为 $t^2L^{-q_o}$ 阶。因而前置 $L\le c(\log T)^d$、后置 $L\le c\log T$ 是充分范围，常数取小且与 $t$ 无关。固定有限 $T$ 时，足够多标签可以记录每个不同纵坐标，风险差归零，这与带负误差项的下界相容。

本页精确记录两侧符号，或在单侧实验中精确记录指定的一侧。已证可逆的有向 Hopf 双侧记录只是双侧符号的换名，故结论原样适用。种子保真度粗化会合并地址，原生匹配得分也可能变负，需要另行分析。这里不对该粗化给出混合渐近阶。所有结果均为上述模型内的手工论证。
