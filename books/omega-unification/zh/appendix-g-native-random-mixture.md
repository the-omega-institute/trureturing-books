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

前述估计精确记录两侧符号，或在单侧实验中精确记录指定的一侧。已证可逆的有向 Hopf 双侧记录只是双侧符号的换名，故这些估计原样适用。一侧连同种子保真度的记录则有带符号的原生得分，下面证明其不同的混合比例系数。所有结果均为上述模型内的手工论证。

## 一侧连同种子保真度的混合风险 {#ou-native-mixture-fidelity}

**MODEL / ARGUED** 只把可见记录改为 $Y=(A,C)$，其中 $C=(1-d_H(A,B)/2)^2$。六素数顺序、固定振幅 $0<a<1$、独立标记、公共逐标记编码核和可见计数均沿用本页实验。每个风险差都与使用相同 $Y$、相同计数的完整 $(\gamma,Y)$ 基准比较。右侧连同 $C$ 的情形由交换左右坐标得到。这里不沿用精确符号记录的非负原生得分假设。

### 原生得分与一致估计

在均匀的 64 个符号地址上，[种子保真度的条件平均](ch15-s05-s01-one-zero-gate-and-seed.md#ou-one-zero-address-rank-risk)给出

$$
\begin{aligned}
b_y&=(A,\rho_C A),\qquad (\rho_1,\rho_0,\rho_{1/4})=(1,-1/3,0),\\
(\pi_{A,1},\pi_{A,0},\pi_{A,1/4})&=(1,3,4)/64,\qquad
K=\sum_y\pi_yb_yb_y^\top=\operatorname{diag}(I_3,I_3/6).
\end{aligned}
$$

令 $y_0=f(\operatorname{sign}x)$、$z_y=\beta b_y\cdot x$。对 $t>0$，两假设的条件权重为 $w_y$ 和 $w_y+t\pi_yz_y=w_yr_y$，其中

$$
\begin{aligned}
w_y&=(1-t)\boldsymbol1_{\{y=y_0\}}+t\pi_y,\\
r_y&=1+z_y\quad(y\ne y_0),\qquad
r_{y_0}=1+h_{y_0}z_{y_0},\\
h_y&=\frac{t\pi_y}{1-t+t\pi_y},\qquad \pi_y t\le h_y\le t.
\end{aligned}
$$

所有比值仍在 $[1-a,1+a]$。条件平均仍把编码约化为 $Q(\ell\mid x)$ 或 $Q(\ell\mid x,y)$。原生匹配是可见单元 $y=y_0$，不要求随机分支抽到同一个完整地址。

取严格正交象限内的

$$
x=(e,e,e,9/10,-e,-e),\qquad 0<e<1.
$$

原生符号是 $(+,+,+,+,-,-)$，所以 $y_0=((+,+,+),0)$，且

$$
\frac{z_{y_0}}{\beta}=\frac{11e}{3}-\frac3{10}
=\begin{cases}-19/100,&e=3/100,\\0,&e=9/110,\\1/15,&e=1/10.\end{cases}
$$

这直接保留了第四坐标的系数 $-1/3$。原生得分在同一象限内穿过零，其原生方向因此也承担判别曲率。

令 $d=6$，并定义

$$
\alpha_{\rm post}=L^{-1},\qquad
\alpha_{\rm pre}=\max\{L^{-1},t^{5/12}L^{-1/6}\}.
$$

**风险估计及量词。** 对每个固定 $a\in(0,1)$ 和有限 $\Lambda$，存在正常数 $c,C,C_0$，对所有 $0<t\le1$、整数 $L\ge1$，以及独立于标记的共同计数 $J\sim\operatorname{Bin}(K,p)$、$Kp\le\Lambda$，或 $J\sim\operatorname{Pois}(\lambda)$、$\lambda\le\Lambda$，同时有

$$
\begin{aligned}
c\Pr(J=2)t\alpha_o^2&\le\Delta^o_{h,L}(t)\le Ct\alpha_o^2,\\
\Pr(J=2)t(c\alpha_o^2-C\rho_T^2)
&\le\Delta^o_{T,L}(t)\le Ct(\alpha_o^2+\rho_T\alpha_o),\qquad
\rho_T=C_0/\log T.
\end{aligned}
$$

有限高度一行使用下文指定的算术输入，要求 $T\ge T_0$，其中 $T_0$ 与 $t,L$ 无关。常数可依赖固定素数与记录，不依赖编码核、$t,L,K,p$。对每个固定正率 Poisson 计数，Haar 阶为

$$
\Delta^{\rm post}_{h,L}(t)=\Theta_{a,\lambda}(tL^{-2}),\qquad
\Delta^{\rm pre}_{h,L}(t)=\Theta_{a,\lambda}
\bigl(\max\{tL^{-2},t^{11/6}L^{-1/3}\}\bigr).
$$

交叉尺度为 $L\asymp t^{-1/2}$。仅有任意计数律的均值上界不足以断言这些双边阶，此处使用了指定计数族的指数矩和两标记质量。$t=0$ 时风险差仍精确为零，$t=1$ 则恢复本记录的纯随机制备结论。

### 适应原生方向的有限标签上界

先给出 Haar 与有限高度共用的编码。取 $\varepsilon>0$，置 $\delta=\varepsilon/\sqrt t$。在每个固定坐标象限中，以宽度至多 $\varepsilon$ 的区间编码唯一原生得分 $z_{y_0}$。对每个非匹配行的 $Z_y=\log(1+z_y)$，使用宽度至多 $\delta$ 的普通分箱，并在 $[-\sqrt t,\sqrt t]$ 内加上宽度至多 $\varepsilon$ 的细分箱。将 $\pm\sqrt t$ 加入边界。每行所需切面数为 $O(1+\sqrt t/\varepsilon)$，因为对数的全值域有界。每个切面在 $x$ 中都是仿射超平面。

记 $N=O(1+\sqrt t/\varepsilon)$。固定象限内，非匹配切面至多产生 $O(N^6)$ 格。原生切面彼此平行，每增加一个只在其五维截面上增加 $O(N^5)$ 格。因此包括全部象限的前置标签数至多

$$
C(1+\varepsilon^{-1})(1+\sqrt t/\varepsilon)^5.
$$

后置只保留匹配标志、当前原生得分箱或当前非匹配对数箱，至多 $C(1+\varepsilon^{-1})$ 标签。切面上的点分配给其象限内某个相邻格的闭包，零坐标继续取正号。闭包分配不增加标签数，且所有误差界继续成立。在每个非空格或分箱中选代表值，接收者对代表对数之和作阈值零的检验。原生对数的误差至多 $Ct\varepsilon$，其绝对值至多 $Ct$。

对充分大的 $L$，前置取 $\varepsilon=C_1\alpha_{\rm pre}$，后置取 $\varepsilon=C_1/L$，$C_1$ 为足够大的固定常数。由

$$
\varepsilon^{-1}\le L/C_1,\qquad
t^{5/2}\varepsilon^{-6}\le L/C_1^6
$$

以及 $(1+v)^5\le C(1+v^5)$，前置标签数不超过 $L$，后置同理。这里可先固定 $C_1$，再固定一个与 $t$ 无关的最低适用预算 $L_0$。

为估计误判风险，固定一行并去掉象限限制。其得分包含三个独立、系数绝对值为 $\beta$ 的 arcsine 项，其卷积密度有界，其余独立项只作卷积。因此非匹配对数的 $H_0$ 子密度至多 $Ct$。对每个原生行使用固定公式 $\log(1+h_yz_y)/t$，它对得分的导数有一致的正下界和有限上界，去掉原生匹配限制并对有限行求和后，密度至多 $C$。

有限高度使用[原有有界抖动](#ou-native-mixture-height)。固定行的上述变换对角变量全局 Lipschitz，原生式除以 $t$ 后仍有一致常数。先去掉源端的匹配或非匹配限制，再把区间扩大 $C\rho_T$ 并用 Haar 上支配，得到对任意闭区间 $I$

$$
\begin{aligned}
P_{0,T}\{\text{匹配},\ \log r_Y/t\in I\}&\le C(|I|+\rho_T),\\
P_{0,T}\{\text{非匹配},\ \log r_Y\in I\}&\le Ct(|I|+\rho_T),\\
P_{0,T}\{\text{非匹配}\}&\le t.
\end{aligned}
$$

Haar 时取 $\rho_T=0$。这些估计没有把跨象限的原生得分当作 Lipschitz 函数。

给定 $J=m$，记真实对数总和为 $W$。代表检验与完整检验分歧时，超额风险恰为 $\frac12\mathbb E_0[|e^W-1|\boldsymbol1_{\{\text{分歧}\}}\mid J=m]$。所有 $|W|\le Cm$，所以宽度为 $D$ 的零邻域内，被积量至多 $C^mD$。按非匹配标记个数分三种情况。

零个非匹配时，对数总误差至多 $Cmt\varepsilon$。固定其余标记，对一个匹配标记使用归一化区间界，分歧带的质量至多 $C(m\varepsilon+\rho_T)$。故损失至多 $C^m\operatorname{poly}(m)t(\varepsilon^2+\rho_T\varepsilon)$。

至少两个非匹配时，总误差至多 $Cm\delta$。固定一对非匹配位置，并对除第一个以外的所有标记条件化，第一个位置落入分歧带的子质量至多 $Ct(m\delta+\rho_T)$。第二个指定位置仍提供至多 $t$ 的质量。对位置求和后，损失至多

$$
C^m\operatorname{poly}(m)t^2(\delta^2+\rho_T\delta)
\le C^m\operatorname{poly}(m)t(\varepsilon^2+\rho_T\varepsilon).
$$

恰有一个非匹配时，记其真实对数为 $Z$，其余原生对数之和的相反数为 $S$，代表值给出 $\widehat S$。有 $|S-\widehat S|\le Cmt\varepsilon$ 和 $|\widehat S|\le Cmt$。先把阈值 $S$ 换成 $\widehat S$，再把 $Z$ 换成其代表值。第一步改变决策只可能有 $|W|\le Cmt\varepsilon$。第二步改变决策则非匹配分箱的闭包包含 $\widehat S$。若 $|\widehat S|<\sqrt t$，该箱宽度至多 $\varepsilon$。否则 $m\ge c/\sqrt t$，从而普通箱宽度 $\delta\le Cm\varepsilon$。两步的分歧均有 $|W|\le Cm\varepsilon$。给定原生标记后，非匹配区间界使带内子质量至多 $Ct(m\varepsilon+\rho_T)$，仍得同一损失上界。使用闭箱也覆盖 $|\widehat S|=\sqrt t$ 及有限名册的原子。

在 $m=0$ 时检验精确。对所有其他 $m$，Binomial 与 Poisson 的 $\mathbb E e^{bJ}\le\exp\{\Lambda(e^b-1)\}$ 使上述指数乘多项式可求和，给 $Ct(\varepsilon^2+\rho_T\varepsilon)$。对 $L<L_0$，直接用 $P_1-P_0=t\pi_yz_y$ 和总变差张量化得 $C\mathbb E[J]t$。由于 $\alpha_o\ge L^{-1}\ge L_0^{-1}$，扩大常数即覆盖这些预算。这完成所有整数 $L\ge1$ 的上界。

### 两种曲率与加权失真下界

仍令 $\eta_t$ 是第二完整标记的 $1/R_2$ 在 $H_1$ 下的律，$\Phi_t(r)=\int|r-v|\,d\eta_t(v)$。上面的零得分见证在严格象限内部。将其余五个坐标限制在小区间，改变一个坐标使 $z_{y_0}$ 穿过零，得到得分在零附近的正密度下界。匹配的 $H_1$ 权重 $w_{y_0}r_{y_0}$ 一致有正下界，且 $h_{y_0}\asymp t$。倒数换元给

$$
d\eta_t(v)\ge(c/t)\,dv\quad\text{在 }|v-1|\le c_1t.
$$

另取全正象限中的非匹配行 $y_*=((+,-,+),1)$。其得分为 $\beta(x_1-x_2+x_3+x_4-x_5+x_6)$，在点 $(q,2q,q,q,2q,q)$ 为零，其中固定 $0<q<1/2$。同样的小盒变化和倒数换元，加上其 $H_1$ 权重 $t\pi_{y_*}(1+z_{y_*})$，给某个固定 $I\ni1$ 上 $d\eta_t(v)\ge ct\,dv$。因此 $\Phi_t$ 在原生窄带的 Bregman 余项至少为 $(c/t)(r-b)^2$，在 $I$ 内至少为 $ct(r-b)^2$。

把原生零得分见证向原点缩放，保留其象限与零得分，再取一个固定小盒 $P$。可使 $r_{y_0}(P)$ 在原生窄带内部，且所有非匹配 $r_y(P)$ 在 $I$ 内部，均对全部 $0<t\le1$ 成立。公开第二标记全部信息及第一标记是否在 $P$ 内，盒外也完全公开第一标记。盒内只保留原有 $Y$ 和标签。这一细化的损失下界原标签损失。

在 $P$ 内每行的 $H_0$ 权重是常数。前置核的标签坐标均值 $c_\ell$ 因而对所有行相同，即使核随机化也成立。两标记 Jensen 差的四分之一给出风险差。写 $v=x-c_\ell$，原生行的权重、曲率与似然斜率的平方明确相乘为

$$
w_{y_0}\frac{c}{t}h_{y_0}^2\beta^2(b_{y_0}\cdot v)^2
=\frac{c\beta^2t\pi_{y_0}^2}{w_{y_0}}(b_{y_0}\cdot v)^2
\ge c't(b_{y_0}\cdot v)^2.
$$

非匹配行相应贡献至少 $c\beta^2t^2\sum_{y\ne y_0}\pi_y(b_y\cdot v)^2$。同质量的反号行 $(-A,C)$ 仍是非匹配，且其向量是 $-b_{y_0}$，故

$$
\sum_{y\ne y_0}\pi_yb_yb_y^\top
=K-\pi_{y_0}b_{y_0}b_{y_0}^\top\succeq K/2.
$$

Haar 坐标密度在 $P$ 有正下界。于是前置损失至少是常数倍的 $\int_P\min_{\ell\le L}(x-c_\ell)^\top D_t(x-c_\ell)\,dx$，其中

$$
D_t=t b_{y_0}b_{y_0}^\top+t^2I_6,\qquad
\det D_t=t^{11}(\|b_{y_0}\|^2+t)\asymp t^{11},\qquad
\|D_t\|\le Ct.
$$

$D_t$ 距离半径 $r$ 的椭球体积为 $v_6r^6/\sqrt{\det D_t}$。令 $L$ 个此种椭球的总体积为 $|P|/2$，未覆盖部分给出 $ct^{11/6}L^{-1/3}$。再只保留原生项，$b_{y_0}\cdot x$ 在某个固定内区间有正密度下界，一维覆盖给 $ctL^{-2}$。随机核的加权距离不小于到最近中心的距离，所以两项下界同时成立。后置时固定原生行，仅用同一标量覆盖，中心可依赖 $y$，仍给 $ctL^{-2}$。对其他计数使用损失非负，再乘实际 $\Pr(J=2)$，即得 Haar 下界。

### 有限高度的符号切面、原子与分辨率

算术依赖固定为[经典 RH 的冻结声明](lean:D5/S3/Zeros/GRH.riemannHypothesis)、[C.1 的尖锐截断 Landau 估计](appendix-c.md#尖截断的陆道和)以及[六素数频率盒与截断平方 Fejér 核的证明](appendix-g-norm-five-zero-testing.md#ou-six-prime-address-cutoff-proof)。后者在原顺序 $(2,3,5,7,11,13)$ 上给出 $U\sim\mu_T$、$V\sim\nu_T$，满足 $c h_6\le\nu_T\le C h_6$ 和 $\|U-V\|_\infty\le\rho_T$。上界已用固定行区间估计完成转移。这里补全下界，不能仅由 Haar 下界或平均位移推出有限名册下界。

将第二标记的两个见证邻域各缩入其严格象限内部。若 $V$ 在较小邻域，充分大 $T$ 时 $U$ 仍在原邻域，匹配类型不变。固定原生行的倒数比值位移至多 $Ct\rho_T$，固定非匹配行的位移至多 $C\rho_T$。对区间两端作相应内缩，用 $\nu_T\ge c h_6$ 及上述局部密度下界，分别得到

$$
\begin{aligned}
\eta_{T,t}(B)&\ge(c/t)(|B|-Ct\rho_T)_+
&&\bigl(B\subset[1-c_1t,1+c_1t]\bigr),\\
\eta_{T,t}(B)&\ge ct(|B|-C\rho_T)_+
&&\bigl(B\subset I\bigr).
\end{aligned}
$$

区间可取闭区间。令 $\Phi_{T,t}(r)=\int|r-v|\,d\eta_{T,t}(v)$，并在 $b$ 取任意支撑斜率 $d_b$。位于 $r,b$ 间中间一半的结点，每个给至少 $|r-b|/2$ 的 Bregman 余项，其他结点贡献非负。区间估计与配平方因而分别给出

$$
\begin{aligned}
\Phi_{T,t}(r)-\Phi_{T,t}(b)-d_b(r-b)
&\ge(c/t)|r-b|^2-Ct\rho_T^2
&&\text{在原生窄带},\\
\Phi_{T,t}(r)-\Phi_{T,t}(b)-d_b(r-b)
&\ge ct|r-b|^2-Ct\rho_T^2
&&\text{在 }I.
\end{aligned}
$$

结点在 $b$ 有原子时，其支撑斜率取 $[-1,1]$ 中相应值，非负性仍成立。对实际 $H_0$ 标签格取真实条件均值，线性项积分为零。原生第一标记的总质量至多一，非匹配第一标记的总质量至多 $t$，所以曲率误差合计至多 $Ct\rho_T^2$，没有标签数因子。

在第一标记盒内取 $P'\Subset P$。当 $x(V)\in P'$ 时，$x(U)\in P$ 且原生行固定。对任意至多 $L$ 个实际标签均值组成的中心集 $\mathcal B$，由 $\|D_t\|\le Ct$ 有

$$
\operatorname{dist}_{D_t}(x(U),\mathcal B)^2
\ge\tfrac12\operatorname{dist}_{D_t}(x(V),\mathcal B)^2-Ct\rho_T^2.
$$

用 $V$ 的 Haar 下支配和 $P'$ 上的椭球覆盖，得到 $ct^{11/6}L^{-1/3}-Ct\rho_T^2$。只用原生投影的相同平方距离不等式，前置与后置均得 $ctL^{-2}-Ct\rho_T^2$。取前置两项的较大者，再乘 $\Pr(J=2)$，即为所述有限高度下界。所有输运均在固定行上进行或留在严格象限内部，符号切面与名册原子不需要额外连续性假设。

若实际 $\Pr(J_T=2)$ 有固定正下界，取 $\rho_T/\alpha_o$ 足够小即可保留 Haar 阶。具体的充分范围是

$$
L\le c\log T\quad\text{后置},\qquad
L\le c\max\{\log T,t^{5/2}(\log T)^6\}\quad\text{前置},
$$

其中 $c>0$ 充分小，可与 $t$ 无关。这里同时控制了固定振幅、实际计数和分辨率，未断言这一范围必要。固定有限 $T$ 时，标签足以记录全部不同纵坐标便使风险差归零，与带 $-Ct\rho_T^2$ 的下界一致。
