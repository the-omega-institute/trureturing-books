# 原生门计时的 RH 谱读数

## 用原生门的首次切换计时

`ARGUED` 沿原来的六段腰部圆弧运行，每段角宽为 $\beta=\pi/3$，门序循环为 $(1,910,462,1,910,462)$。每次独立抽取纵坐标 $\Gamma$ 和均匀起始相位。固定坐标角速度上限 $B>0$，同一次运行始终保留同一个纵坐标，角速度为 $\Omega=\Gamma/\sqrt{1+(\Gamma/B)^2}$。记录坐标时零点后第一次门地址变化的时刻 $T$。这里需要记录切换事件。相隔很远的两个读数可能在经过多次切换后看到同一个地址。

设 $W=\beta/\Omega$ 为走完一整段弧的用时。给定 $W=w$，到下一切换点的角距离在 $[0,\beta]$ 上均匀分布，所以 $T$ 在 $[0,w]$ 上均匀分布。记 $W$ 的分布为 $Q$，设 $a=\beta/B$。经典应用中有纵坐标下界 $\Gamma>10$，可取 $b=\beta/\Omega(10)$。于是 $Q$ 支撑于 $(a,b]$，实际零点支撑上的正重加权也有此界。 [纵坐标下界](https://github.com/the-omega-institute/trureturing/blob/d5dc3ef2a26a8fe862f21dfddf2cef136575ad0e/D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.lean#L796)

观测到的生存函数为
$$
S(t)=\Pr(T>t)=\int(1-t/w)_+\,dQ(w),\qquad t\ge0.
$$
在 $(0,\infty)$ 上按分布求导两次，得到 $S''(dw)=dQ(w)/w$。这是因为折线函数 $(1-t/w)_+$ 的二阶导数为位于 $w$、质量为 $1/w$ 的原子。恢复 $b$ 处的原子时，把 $S$ 在 $b$ 之后延为零。因此 $[0,b]$ 上的一条精确生存曲线确定 $Q$，再由 $\Gamma=\beta/\sqrt{W^2-a^2}$ 恢复完整固有时谱分布。观测用到原生门的地址变化及其坐标时间戳，也能区分在有限固有时窗口内 Gram 数据一致的正谱。

### 存活曲线有一致误差时的恢复

::: {.theorem #thm-ou-first-transition-stability title="由首跳存活曲线控制扇区时间分布误差" lean="D5/S3/Analytic/Interpolation/FirstTransitionStability.tail_area_le"}
设两个扇区时间分布 $Q_1,Q_2$ 均支撑于 $[a,b]$，其中 $0<a\le b$。记 $T_i(t)=Q_i((t,\infty))$。若两个存活曲线在该区间上满足 $\sup_{t\in[a,b]}|S_1(t)-S_2(t)|\le\epsilon$，则
$$
\int_a^b|T_1(t)-T_2(t)|\,dt
\le (b-a)\epsilon+b\sqrt{\frac{2(b-a)\epsilon}{a}}.
$$
:::

左端是一维扇区时间分布的 $1$-Wasserstein 距离。 [Vallender](https://doi.org/10.1137/1118101)

令 $d\nu(w)=w^{-1}\,d(Q_1-Q_2)(w)$，$H(t)=\nu((t,\infty))$。对两个上尾指示函数的乘积作 $t$ 积分，得到核 $\min(w,w')$。由 $\int w\,d\nu(w)=0$ 及 $\min(w,w')=w'-(w'-w)_+$，可得
$$
\int_0^b H(t)^2\,dt=-\int_a^b (S_1-S_2)(w)\,d\nu(w)\le2\epsilon/a.
$$
普通严格上尾之差为 $S_1(t)-S_2(t)+tH(t)$。积分并应用 Cauchy–Schwarz 不等式即得所述误差界。

当 $a<b$ 时，在支撑于 $[a,b]$ 的扇区时间分布类上，误差界的指数 $1/2$ 是锐利的。固定 $a<a'<b'\le b$ 和正整数 $N$，令 $h=(b'-a')/(2N)$。在起点为 $x_i=a'+2ih$ 的每个小区间内，取加权带符号原子 $c(\delta_{x_i}-2\delta_{x_i+h}+\delta_{x_i+2h})$，其中 $c=1/[N(a'+b')]$。将每个原子的质量乘以其位置，即得到两个概率分布之差。存活曲线之差在这些小区间之外为零，在每个小区间内形成高度为 $ch$ 的三角形。严格上尾之差在左半区间为 $-cx_i$，在右半区间为 $c(x_i+2h)$。因此存活误差为 $ch$，上尾面积为 $h$。这些扇区时间均对应有限的固有时谱参数。下文给出实际零点支撑上的最优速率。

将面积误差界迁移到固有时谱分布，还需控制靠近 $a$ 的质量，因为映射 $w\mapsto \beta/\sqrt{w^2-a^2}$ 在该端点奇异。有限同步系数的不稳定性见下文。

### 负阶矩条件下的固有时谱稳定性

::: {.theorem #thm-ou-proper-time-negative-moment title="从首跳存活曲线恢复固有时谱的误差上界" lean="D5/S3/Analytic/Interpolation/ProperTimeMomentStability.proper_time_tail_distance_le"}
设 $0<a<b$、$\beta>0$、$1/2<p<2$。两条扇区时间分布 $Q_i$ 支撑于 $(a,b]$，并满足 $\int(w-a)^{-p}\,dQ_i(w)\le M$。若 $\sup_{[a,b]}|S_1-S_2|\le\epsilon$ 且 $\epsilon\ge0$，则对 $\gamma(w)=\beta/\sqrt{w^2-a^2}$，存在只依赖于 $a,b,\beta,p,M$ 的非负常数 $C$，使得
$$
 \int_a^b |T_1(w)-T_2(w)|\,|\gamma'(w)|\,dw
 \le C\epsilon^{(p-1/2)/(p+1)}.
$$
:::

误差至少为一时，负阶矩直接给出带权尾积分的一致上界。零误差时，两条恢复律相同。两条推前律都有有限一阶矩，因为 $\gamma(a+x)\le\beta(2a)^{-1/2}(b-a)^{p-1/2}x^{-p}$。一维 Wasserstein 公式与单调换元将左端识别为 $W_1(\gamma_\#Q_1,\gamma_\#Q_2)$。递减换元中的非严格尾函数与严格尾函数只在可数个原子处有差别。 [Vallender](https://doi.org/10.1137/1118101) · [Peyré 和 Cuturi，式 (2.37)](https://arxiv.org/abs/1803.00567v4)

写 $D=S_1-S_2$、$d\nu=d(Q_1-Q_2)/w$、$H(t)=\nu((t,b])$。两条逆权测度的一阶矩均为 $1$，所以 $D(a)=-a\nu((a,b])$。在 $a\le l\le r\le b$ 上，截断最小值核给出
$$
 \int_l^r H(t)^2\,dt=D(l)H(l)-D(r)H(r)-\int_{(l,r]}D\,d\nu .
$$
区间 $(l,r]$ 保留右端原子。负阶矩条件给出 $Q_i((a,a+x])\le Mx^p$，故右端至多 $\epsilon(2\epsilon/a+6M(r-a)^p/a)$。

设 $x=w-a$。由 $|\gamma'(a+x)|\le[\beta b/(2a)^{3/2}]x^{-3/2}$，在 $x\le\delta$ 上直接积分尾差的矩上界，贡献至多为常数乘 $\delta^{p-1/2}$。对其余区域采用 $h=2^j\delta$ 的壳层 $h\le x\le\min(2h,b-a)$。利用 $T_1-T_2=D+tH$ 和 Cauchy–Schwarz，每层的贡献至多为常数乘
$$
 \epsilon h^{-1/2}+\epsilon h^{-1}+\sqrt{\epsilon}\,h^{p/2-1}.
$$
当 $p<2$，这三个壳层和都是几何和。取 $\delta=\min(b-a,\epsilon^{1/(p+1)})$，得到定理中的指数。

若 $M>(b-a)^{-p}$，在任意扇区时间分布的模型类中该指数是尖锐的。固定 $0<k<M-(b-a)^{-p}$，对充分小的 $x>0$，两条分布都在 $b$ 保留质量 $1-kx^p$，剩余质量 $kx^p$ 分别放在 $a+x$ 和 $a+2x$。两条负阶矩都至多为 $(b-a)^{-p}+k$。精确存活误差在 $a+x$ 达到 $kx^{p+1}/(a+2x)$，两条谱律的距离为 $kx^p[\gamma(a+x)-\gamma(a+2x)]$，量级为 $x^{p-1/2}$。取 $x=(a\epsilon/k)^{1/(p+1)}$ 即得匹配下界。该下界为书面推导。下节证明该指数在实际零点支撑上同样尖锐。

### 负二阶矩条件下的临界恢复率

::: {.theorem #thm-ou-proper-time-critical-moment title="固有时谱恢复的对数误差界" lean="D5/S3/Analytic/Interpolation/ProperTimeCriticalStability.proper_time_critical_tail_distance_le"}
设 $0<a<b$、$\beta>0$，且 $(a,b]$ 上的两个概率律 $Q_i$ 均满足 $\int(w-a)^{-2}\,dQ_i(w)\le M$。若 $\sup_{[a,b]}|S_1-S_2|\le\epsilon$，其中 $0<\epsilon\le1$，则固有时变换所加权的尾差可积，并且
$$
 \int_a^b |T_1(w)-T_2(w)|\,|\gamma'(w)|\,dw
 \le C\sqrt{\epsilon}\bigl(1+\sqrt{\log(1/\epsilon)}\bigr),
$$
其中 $C$ 仅依赖 $a,b,\beta,M$。
:::

记 $L=b-a$，令 $dV=(dQ_1+dQ_2)/w$。同一局部能量恒等式给出 $E(r)=\int_\delta^r H(a+x)^2\,dx\le 2\epsilon^2/a+3\epsilon V((a,a+r])$。在三角域 $\delta\le x\le r\le L$ 上换序可得
$$
 \int_\delta^L x^{-2}H(a+x)^2\,dx=L^{-2}E(L)+\int_\delta^L2r^{-3}E(r)\,dr.
$$
位于 $w$ 的质量对累计质量项贡献的权重为 $\max(\delta,w-a)^{-2}$，故加权能量至多为 $2\epsilon^2/(a\delta^2)+6M\epsilon/a$。在截点外，Cauchy–Schwarz 不等式用该能量的平方根乘以 $\sqrt{\log(L/\delta)}$ 控制 $\int_\delta^L x^{-3/2}|H(a+x)|\,dx$。由 $T_1-T_2=D+tH$，其中 $D$ 项的贡献至多为常数乘 $\epsilon\delta^{-1/2}$。在截点内，负二阶矩给出 $O(\delta^{3/2})$。取 $\delta=L\epsilon^{1/3}$ 即得上界。由有限一阶矩和一维 Wasserstein 公式，加权积分等于 $W_1(\gamma_\#Q_1,\gamma_\#Q_2)$。

当 $M>L^{-2}$ 时，$\sqrt{\epsilon\log(1/\epsilon)}$ 是任意扇区时间律类上 $\epsilon\downarrow0$ 时的最优量级。设 $J=\lfloor\log_2(1/\epsilon)/8\rfloor$，$h_j=L2^{-j-2}$，其中 $1\le j\le J$。固定 $0<k<M-L^{-2}$，使 $k\sum_{j\ge1}h_j^2<1$。两个概率律在壳层 $[a+h_j,a+2h_j]$ 各放入质量 $m_j=k h_j^2/J$，其余质量共同放在 $b$。把第 $j$ 个壳层分为 $n_j=\lceil\sqrt{m_jh_j/(4a\epsilon)}\rceil$ 个长度为 $2s_j=h_j/n_j$ 的小区间。对左端点为 $u$ 的小区间，取逆加权有符号差
$$
 c_j(\delta_u-2\delta_{u+s_j}+\delta_{u+2s_j}),\qquad
 c_j=\frac{m_j}{n_j(2a+3h_j)}.
$$
各原子乘回它的坐标后得到两个概率律的壳层分量。两者的壳层质量均为 $m_j$，各壳层负矩至多为 $k/J$。每个小区间的逆加权总质量和一阶矩均相消，因此其存活曲线差只在该小区间内形成高 $c_js_j\le\epsilon$ 的三角形。所有小区间的内部互不相交。普通尾差在前半段为 $-c_ju$，后半段为 $c_j(u+2s_j)$，因此第 $j$ 个壳层的绝对尾差面积为 $m_js_j$。

在该壳层内，$|\gamma'|\ge c_*h_j^{-3/2}$，其中 $c_*>0$ 固定。由 $h_J\ge (L/4)\epsilon^{1/8}$，最小的 $m_jh_j/(4a\epsilon)$ 随 $\epsilon\downarrow0$ 趋于无穷，故充分小的 $\epsilon$ 下有 $n_j\le 2\sqrt{m_jh_j/(4a\epsilon)}$。每层对加权积分的贡献至少为常数乘 $\sqrt{k\epsilon/J}$，求和得常数乘 $\sqrt{\epsilon J}$。这是下界的书面证明。下节在实际零点支撑上得到同样的最优量级。

### 实际零点支撑上的最优速率 {#ou-rh-proper-time-fixed-support}

固定 $B,\beta>0$，令 $a=\beta/B$。在 $(a,b]$ 内允许的扇区时间是实际正零点纵坐标经 $w(\gamma)=a\sqrt{1+B^2/\gamma^2}$ 得到的像。固定一个允许的扇区时间 $b_*$，设负矩预算 $M>(b_*-a)^{-p}$。当 $1/2<p<2$ 时，最优速率仍为 $\epsilon^{(p-1/2)/(p+1)}$。当 $p=2$ 时，最优速率仍为 $\sqrt{\epsilon\log(1/\epsilon)}$。前述上界直接适用。以下下界允许满足预算的任意概率权重，也适用于每个允许的纵坐标都分到正质量的情形。

Lean 的短窗计数给出统一常数 $K$，使充分大的 $G$ 下 $(G,G+K\log G]$ 含有实际点。冻结的临界线定理把被计数的临界带零点放在临界线上，因此其正高度属于这里的载体。当目标扇区偏移量与 $h$ 同阶时，对应的纵坐标与 $h^{-1/2}$ 同阶，且 $|w'(\gamma)|$ 至多为常数乘 $h^{3/2}$。所以下文使用的壳层内部目标点在 $O(h^{3/2}\log(1/h))$ 的距离内有实际点。 [短窗计数](lean:D5/S3/Weil/ZeroData/CumulativeRvmError.short_window_count_lower) · [冻结的临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)

在 $1/2<p<2$ 时，分别从 $[G,2G]$ 和 $[4G,8G]$ 各取一个实际纵坐标，把质量 $m=kG^{-2p}$ 放到其中一个，剩余质量 $1-m$ 共同放在 $b_*$。两个扇区偏移量均与 $G^{-2}$ 同阶。取足够小的固定 $k>0$ 即可满足两个负矩预算。存活曲线差至多为常数乘 $mG^{-2}$，谱律距离至少为 $2Gm$。取 $G$ 与 $\epsilon^{-1/(2p+2)}$ 成正比即得所述指数。

在 $p=2$ 时，取 $h\in[\epsilon^{7/24},\epsilon^{13/48}]$ 内的二进壳层宽度。壳层数 $J$ 与 $\log(1/\epsilon)$ 同阶。在每个 $[a+h,a+2h]$ 中放入质量 $m_h=kh^2/J$，再切成 $n_h=\lceil\sqrt{m_hh/(a\epsilon)}\rceil$ 个长度为 $d=h/n_h$ 的小区间。根号内的最小量至少按常数乘 $\epsilon^{-1/8}/J$ 增长。支撑网格距离与 $d$ 的比值至多为常数乘 $h^2\log(1/h)/\sqrt{J\epsilon}$，一致趋零。在各小区间的四分之一处、中点和四分之三处的 $d/16$ 邻域各选一个实际点。两段间隔均至少为 $d/8$，三点的总跨度至多为 $d$。

对每个三点组取质量 $m_h/n_h$，壳层负矩成本取 $h^{-2}$，权重取固有时变换的雅可比绝对值。充分小的 $\epsilon$ 下，各壳层总质量至多为 $k\epsilon^{13/24}<1$。每个小区间的闭包都在 $a$ 上方，因此雅可比绝对值在小区间上可积。有限三点定理构造两个支撑在指定载体上的概率律。两者的总负矩至多为 $(b_*-a)^{-2}+k$。各小区间的存活曲线差至多为 $m_hh/(an_h^2)\le\epsilon$。在壳层内，雅可比绝对值至少为某个正的常数乘 $h^{-3/2}$。该定理给出的每层加权面积下界至少为常数乘 $m_hh^{-1/2}/n_h$，进而至少为正的常数乘 $\sqrt{k\epsilon/J}$。沿各壳层求和即得临界速率。实际点的选择及渐近估计是有限 Lean 下界的书面应用。 [有限三点定理](lean:D5/S3/Analytic/Interpolation/SeparatedTripleRecovery.exists_recovery_pair_of_separated_triples)

若要求每个允许点都有正质量，让两条概率律都按同一个固定小比例混入参照律。参照律在第 $j$ 个相异扇区时间 $w_j$ 的质量正比于 $2^{-j}(w_j-a)^p$，故负矩有限。混合前选取留有统一预算余量的 $k$。存活曲线差和一维 Wasserstein 距离均乘以未混入部分的比例。若进一步要求权重与原修正谱权重之比有统一正下界，则 $p\ge 1/2$ 时逆矩发散，见[下节的二进带估计](#ou-rh-relative-sector-time-recovery)。

### 实际零点支撑上的扇区时间恢复 {#ou-rh-actual-sector-time-recovery}

固定上文的 $B,\beta>0$ 和 $a<b$。允许的扇区时间为实际正零点纵坐标的像 $w(\gamma)\in(a,b]$。对任意两条集中于这些时间的概率律，令 $\epsilon$ 控制存活曲线的一致误差。以扇区时间上的一维 Wasserstein 距离衡量的最坏恢复误差，当 $\epsilon\downarrow0$ 时为 $\epsilon^{3/4}\sqrt{\log(1/\epsilon)}$ 阶。概率权重可任意变化，包括要求每个允许点都有正质量的情形。

取切点 $c=w(G)$，在 $[c,b]$ 插入所有允许的内点作为分割点。若共得到 $N$ 个区间，则每个开区间内两条律的质量均为零。Lean 给出上尾绝对差的积分上界
$$
(c-a)\epsilon+c\sqrt{(c-a)(2\epsilon/a)}+2Nb\epsilon.
$$
在近端 $[a,c]$，局部能量估计控制逆加权上尾。在每个无质量的区间 $[l,r)$ 内，存活曲线差是仿射函数，普通上尾差为常数。存活曲线在两端的差值给出该区间上尾绝对差的积分上界 $(l+r)\epsilon$。累计零点计数给出 $N=O(G\log G)$，变换公式给出 $c-a=O(G^{-2})$。取 $G$ 为 $\epsilon^{-1/4}/\sqrt{\log(1/\epsilon)}$ 的固定倍数，得到所述上界。 [有限间隙上界](lean:D5/S3/Analytic/Interpolation/SectorTimeGapPartition.tail_area_le_of_gap_partition) · [累计计数误差界](lean:D5/S3/Weil/ZeroData/CumulativeRvmError.cumulative_rvm_error)

取 $T=2G$、$L=\log T$。冻结的 $\texttt{riemannHypothesis}$ 将计数中的零点置于临界线上，使其纵坐标属于这里的载体。在 Montgomery 配对关联定理的归一化下，有序对总和以 $(T/(2\pi))\log T$ 归一化。将 $F(\alpha)$ 对 $(1-|\alpha|)_+$ 积分，得一致有界的量。其中 $T^{-2|\alpha|}\log T$ 的积分有界，各有序对带有非负因子 $[\sin(L(\gamma-\gamma')/2)/(L(\gamma-\gamma')/2)]^2$ 以及 Lorentz 权重。两项因子在 $|\gamma-\gamma'|\le1/L$ 上均有正的统一下界。因此 $0<\gamma,\gamma'\le T$ 中这类有序对的总数为 $O(GL)$，重数和重合纵坐标均计入。 [冻结的临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [配对关联定理与归一化](https://arxiv.org/html/2306.04799v1#Thmtheorem1)

将 $(G,2G]$ 划为宽 $1/L$ 的小格，令 $n_i$ 计各格内零点。配对上界给出 $\sum_i n_i^2=O(GL)$，而总计数为 $\Theta(GL)$。由 Cauchy–Schwarz，有 $\Omega(GL)$ 个非空格。保留较多的一组奇数格或偶数格，并从每个保留格取一点，得到间隔至少为 $1/L$ 的点。每 $K$ 格并为一组，其中 $K$ 是充分大的固定整数。若组内没有两段间隔均至少为总跨度四分之一的三点组，则所有点都在该组极端点附近的两个四分之一子区间内。迭代这个分割并用最小间隔，组内至多有 $4\sqrt K$ 点。故至少有 $\Omega(GL)$ 组各含一个满足间隔条件的三点组。

在 $[G,2G]$ 内，$|w'|$ 与 $G^{-3}$ 同阶，且单组内 $|w'|$ 的最大值与最小值之比一致趋于一。三点组映到扇区时间后，跨度 $d_i$ 与 $G^{-3}/L$ 同阶，两段间隔均至少为 $d_i/8$。各组的半开区间互不相交。令每组获得相同质量，应用有限三点定理，取矩函数为零、面积权重为一。存活误差至多为常数乘 $G^{-4}L^{-2}$，上尾积分至少为常数乘 $G^{-3}/L$。将前一量取为 $\epsilon$ 得匹配下界。实际点选择和渐近估计是书面推导。混入同一条在每个允许点上都有正质量的概率律，即可让两条构造拥有全部允许点的正质量，并按同一比例缩放两种误差。 [有限三点定理](lean:D5/S3/Analytic/Interpolation/SeparatedTripleRecovery.exists_recovery_pair_of_separated_triples)

### 固定谱权重比例下的扇区时间恢复 {#ou-rh-relative-sector-time-recovery}

固定 $B,\beta>0$，令 $a=\beta/B$，$w(\gamma)=a\sqrt{1+B^2/\gamma^2}$。令 $Q_0$ 为归一化后的修正谱在扇区时间上的像。每个正纵坐标的每次出现分到质量 $2/[M(\gamma^2+1/4)]$，重合纵坐标的质量合并。固定 $0<q_-<1<q_+$，允许概率律在 $q_-Q_0\le Q_j\le q_+Q_0$ 内变化。当存活曲线的一致误差至多为 $\epsilon$ 时，普通扇区时间 Wasserstein 距离 $W_1$ 的上确界在 $\epsilon\downarrow0$ 时为 $\epsilon^{4/5}(\log(1/\epsilon))^{4/5}$ 阶。

取 $c=w(G)$。参考律在 $c$ 及以下的质量为 $O(\log G/G)$。从 $2^jG$ 开始的二进纵坐标带内，每个零点出现的质量为 $O((2^jG)^{-2})$，计数为 $O(2^jG\log(2^jG))$。对各带求和，并计入存在于阈值上的原子，即得这一估计。由权重比例上界和 $1/x\le1/a$，两条逆加权测度在 $c$ 及以下的总和质量 $H$ 为 $O(\log G/G)$。两测度的一阶矩均为一。在 $a$ 处，存活曲线误差将其总质量差的绝对值控制在 $\epsilon/a$。对 $t\in[a,c]$，从总质量减去 $t$ 及以下的质量，得逆加权上尾差至多为 $\epsilon/a+H$。因此局部能量不等式中的两项边界读数合计至多为 $2\epsilon/a+2H$，两项局部质量读数合计至多为 $H$。由 Cauchy–Schwarz 和普通上尾分解，切点以下的贡献至多为 $(c-a)\epsilon+c\sqrt{(c-a)\epsilon(2\epsilon/a+3H)}$。 [总质量差界](lean:D5/S3/Analytic/Interpolation/ProperTimeMomentStability.centered_mass_bound) · [局部能量](lean:D5/S3/Analytic/Interpolation/ProperTimeMomentStability.local_energy_le)

切点以上沿用前节的间隙估计。普通上尾面积至多为 $2Nb\epsilon$，其中间隙数 $N=O(G\log G)$。由于 $c-a=O(G^{-2})$，取 $G$ 为 $\epsilon^{-1/5}(\log(1/\epsilon))^{-1/5}$ 的固定倍数，使切点以下的 $O(\sqrt\epsilon G^{-3/2}\sqrt{\log G})$ 与切点以上的 $O(\epsilon G\log G)$ 同阶。

下界沿用前节从 Montgomery 近对计数选出三点组的构造。它在 $(G,2G]$ 的互不相交分组中选取互异纵坐标。冻结定理 $\texttt{riemannHypothesis}$ 将计数涉及的临界带零点放在临界线上，因此这些零点的纵坐标都属于所用载体。三点组数为 $\Theta(G\log G)$，跨度 $d_i\asymp G^{-3}/\log G$，两段间隔均至少为 $d_i/8$。固定 $0<\eta<\min(1-q_-,q_+-1)$，每组以固定的 $k>0$ 取质量 $m_i=kG^{-2}$。每个被选中的 $Q_0$ 原子质量至少为 $c_0G^{-2}$，其中 $c_0>0$ 为固定常数。由于两端的系数是概率，叠加的端点与内部点的测度 $P+N$ 在任一所选原子的质量至多为 $m_i$。所以 $k\le\eta c_0$ 即可保证 $P+N\le\eta Q_0$。相对三点定理中的积分权重及其下界皆取一。该定理在共同剩余测度 $Q_0-(P+N)$ 上分别加 $2P$ 与 $2N$。两条律的存活曲线误差为 $O(G^{-5}/\log G)$，普通上尾面积至少为 $\sum_i m_i d_i\asymp G^{-4}$ 乘一个正的常数。令存活误差上界等于 $\epsilon$，即得匹配的量级。 [相对三点定理](lean:D5/S3/Analytic/Interpolation/RelativeTripleRecovery.exists_relative_recovery_pair_of_separated_triples)

有限扰动由 Lean 核验。原子选取、上界和渐近优化是书面推导。对满足权重下界的每条律，当 $p\ge 1/2$ 时，逆矩 $\mathbb E[(W-a)^{-p}]$ 发散。在二进纵坐标带 $(G,2G]$ 中，每次出现的质量至少为 $G^{-2}$ 的常数倍，被积函数为 $G^{2p}$ 阶，零点出现次数为 $\Theta(G\log G)$。该带本身的贡献为 $\Omega(G^{2p-1}\log G)$。

### 零点纵坐标分数次幂的恢复 {#ou-rh-fractional-ordinate-recovery}

仍固定 $B,\beta>0$ 和 $0<q_-<1<q_+$。对满足 $q_-Q_0\le Q_j\le q_+Q_0$ 的扇区时间律，用 $\gamma(w)=\beta/\sqrt{w^2-a^2}$ 恢复纵坐标律 $P_j$，其中 $a=\beta/B$。固定 $0<r<1$。当存活曲线的一致误差至多为 $\epsilon$ 时，两条 $\gamma^r$ 分布的 $W_1$ 距离上确界在 $\epsilon\downarrow0$ 时为 $\epsilon^{(1-r)/3}(\log(1/\epsilon))^{(2+r)/3}$ 阶。当 $r=1$ 时，任意正的存活误差容许量都允许一对律，其纵坐标上尾差绝对值的积分为无穷。

记 $P_0$ 为参考纵坐标律，$D(u)=P_1((u,\infty))-P_2((u,\infty))$。对固定的 $0<c<d$，累积零点计数给出 $(cG,dG]$ 中的出现次数为 $\Theta(G\log G)$。冻结定理 $\texttt{riemannHypothesis}$ 将计数涉及的临界带零点放在临界线上。该带内每次出现的参考质量为 $G^{-2}$ 阶，所以 $(cG,dG]$ 的质量为 $\log G/G$ 阶。二进带求和给出 $P_0((G,\infty))$ 的上界，第一个带给出同阶下界。固定权重比例上界保证 $r<1$ 时的 $r$ 阶矩有限。一维输运公式给出 $W_1=\int_0^\infty r u^{r-1}|D(u)|\,du$。由参考权重比例可知，$u>G$ 的贡献为 $O(G^{r-1}\log G)$。 [纵坐标下界](lean:D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.actual_height_gt_ten) · [累积计数](lean:D5/S3/Weil/ZeroData/CumulativeRvmError.cumulative_rvm_error) · [冻结临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [输运公式，式 (2.37)](https://arxiv.org/pdf/1803.00567v4#page=36)

取 $z=1/a-1/w$，记两条律在此坐标下为 $\mu_j$。当 $t\ge a$ 且 $s=1/a-1/t$ 时，两条止损变换 $\int(z-s)_+\,d\mu_j(z)$ 的差 $L(s)$ 等于 $(S_1(t)-S_2(t))/t$，故 $|L|\le\epsilon/a$。在 $G$ 和 $2G$ 映射所得的区间内，从纵坐标到 $z$ 的映射递减，所以严格上尾差 $H$ 的绝对值与 $|D|$ 只在原子上有差异。两端的 $|H|$ 及两条律在该区间的总质量均为 $O(\log G/G)$。估计端点时，利用两条律的总质量相等，以上尾的补集所对应的高纵坐标质量控制尾差，其中可能包含端点原子。由 $P_0([G,\infty))\le P_0((G/2,\infty))$ 得到所需上界。局部能量不等式把尾差平方的积分控制在 $O(\epsilon\log G/G)$。由 $z(u)=a^{-1}[1-(1+B^2/u^2)^{-1/2}]$ 可知，其导数的绝对值为 $B^2/[a u^3(1+B^2/u^2)^{3/2}]$。因此该区间在 $z$ 坐标中的长度为 $O(G^{-2})$，且 $|d(u^r)/dz|=O(G^{r+2})$。由 Cauchy–Schwarz，带内加权尾差为 $O(\sqrt\epsilon G^{r+1/2}\sqrt{\log G})$。所有实际纵坐标都大于 $10$，所以 $u\le10$ 时 $D(u)=0$。$10$ 以上的有界范围对应远离 $z=0$ 的固定区间，同一局部能量不等式给出 $O(\sqrt\epsilon)$ 的贡献。对尺度不超过 $G$ 的二进带求和，量级由最大尺度的估计控制。取 $G$ 为 $(\log(1/\epsilon)/\epsilon)^{1/3}$ 阶，使近端与远端贡献同阶。 [局部能量](lean:D5/S3/Analytic/Interpolation/ProperTimeMomentStability.local_energy_le)

为得下界，从 $(4G,8G]$ 上的归一化参考限制向 $(G,2G]$ 上的归一化参考限制转移质量。它们分别是扇区时间的左带和右带。取 $\eta=\min(1-q_-,q_+-1)$ 和 $m=\theta\min(P_0((G,2G]),P_0((4G,8G]))$，其中 $0<\theta\le\eta$ 固定。乘以 $m$ 的两条限制律分别以 $\eta Q_0$ 为上界。有限定理从参考律中减去乘以 $m$ 的左带限制律，再加上乘以 $m$ 的右带限制律。存活曲线的增量介于零与 $m[w(G)-w(8G)]/w(G)=O(\log G/G^3)$ 之间。对纵坐标间隙 $[2G,4G)$ 中的阈值，移出质量的带严格位于阈值上方，移入质量的带位于阈值及以下。因此尾差绝对值等于 $m$。该间隙对加权积分的贡献为 $m[(4G)^r-(2G)^r]$，即 $G^{r-1}\log G$ 阶。给上述 $G$ 取足够大的常数因子，可将存活误差压到 $\epsilon$ 以内并得到同阶下界。 [有限带转移](lean:D5/S3/Analytic/Interpolation/RelativeBandRecovery.exists_relative_recovery_law_of_separated_bands)

当 $r=1$ 时，正的权重比例下界迫使每条纵坐标律的一阶矩发散。把转移中的 $(4G,8G]$ 换成 $(4G,\infty)$，取 $a$ 为扇区时间的左端点。扇区时间跨度仍为 $O(G^{-2})$，因此可满足任意正的存活误差容许量。在 $4G$ 以上，尾差绝对值等于参考尾概率乘以 $m/P_0((4G,\infty))$，其积分发散。存活误差为零时，Williamson 精确反演确定原概率律。Lean 核验有限质量转移、存活误差上界和间隙内的精确尾差。纵坐标计数、变量替换与矩结论由书面推导给出。 [精确反演，命题 3.1(ii)](https://arxiv.org/pdf/0908.3750#page=10)

### 对数压低后的零点纵坐标恢复 {#ou-rh-log-ordinate-recovery}

沿用参考律和固定的双边权重比例。固定 $s>0$，当 $u\ge \exp(s+1)$ 时令 $F_s(u)=u/(\log u)^s$，在此阈值以下取非负、严格递增的 Lipschitz 延拓。当 $s>2$ 时，存活误差容许量 $\epsilon$ 趋于零时，$F_s$ 读出律之间的最坏 $W_1$ 误差为 $(\log(1/\epsilon))^{2-s}$ 阶。当 $0<s\le2$ 时，每条可行读出律的一阶矩都发散，且任意正的误差容许量下都存在一对可行律，其读出上尾差绝对值的积分与扩展 $W_1$ 距离均为无穷。存活误差为零时，上文的精确反演确定原概率律。

记 $\nu$ 为正纵坐标上的计数测度。对 $0\le x\le y$，在半开区间 $(x,y]$ 上，$\nu$ 的质量等于零点计数 $N(x,y)$，包含解析重数。以密度 $2/[M(u^2+1/4)]$ 对 $\nu$ 加权得到 $P_0$，其中 $M$ 是配对归一化常数，即第一 Li 系数的两倍。冻结定理 $\texttt{riemannHypothesis}$ 给出这些零点的实部为 $1/2$，从而可用正纵坐标上零阶 Li 核的求和恒等式，把 $P_0$ 的总质量算为 $1$。 [冻结临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)

对充分大的 $G$，实际谱测度定理给出 $\int_{u>G} F_s(u)\,dP_0(u)$ 的上下界。当 $s>2$ 时，两界同为 $(\log G)^{2-s}$ 阶。当 $s\le 2$ 时，严格尾矩发散。尾矩结论由无条件零点计数和密度估计得到。权重比例下界把发散传给每条可行律。 [实际谱测度的归一化与尾矩](lean:D5/S3/Weil/ZetaTail/PositiveOrdinateLaw.referenceLaw_logMomentTail)

这一阶估计还可以细化。固定 $s>2$，记 $W_s(G)=\int_{u>G}u/(\log u)^s\,dP_0(u)$。截点充分大时，它只用到上面定义的高纵坐标读出。主项的两个系数来自零点的累积计数。

::: {.theorem #thm-ou-rh-log-tail-two-terms title="正纵坐标严格尾矩的两项渐近" lean="D5/S3/Weil/ZetaTail/PositiveOrdinateLaw.referenceLaw_logMomentTail_twoTerms"}
对每个实数 $s>2$，存在 $G_0>1$ 和 $C\ge0$，使得每个 $G\ge G_0$ 都满足
$$
\begin{aligned}
W_s(G)&=\frac{1}{\pi M}\left[\frac{(\log G)^{2-s}}{s-2}
-\log(2\pi)\frac{(\log G)^{1-s}}{s-1}\right]+R_s(G),\\
|R_s(G)|&\le C\,\frac{(\log G)^{2-s}}{G}.
\end{aligned}
$$
:::

::: proof
对 $(G,V]$ 上带解析重数的计数测度分部积分。累积计数主项的导数为 $\log(t/(2\pi))/(2\pi)$，它与 $1/[t(\log t)^s]$ 相乘后积分，给出上式的两项。累积计数误差控制端点项和余项积分，分母从 $t^2$ 换回 $t^2+1/4$，修正量至多为未修正尾积分的 $1/(4G^2)$。完整证明由 Lean 内核检查。
:::

分部积分采用严格下端点，即使 $G$ 是零点纵坐标，$W_s(G)$ 也排除该处质量。Brent、Platt 和 Trudgian 的定理 1 与引理 3 采用端点半权重。参考律的尾矩渐近式由无条件计数推出。下面的恢复率还取决于可行律的权重约束与存活误差。 [Brent、Platt 与 Trudgian，定理 1、引理 3](https://arxiv.org/abs/2009.13791v1)

当 $s>2$ 时，把读出截到 $R=F_s(G)$。记 $p_1,p_2$ 为两条纵坐标律相对于 $P_0$ 的密度。两条读出律共享参考律 $(F_s)_\#P_0$。由于 $F_s$ 严格递增，读出密度在其像集上等于 $p_j\circ F_s^{-1}$。参考读出的一阶矩有限。共同参考律的截断定理把原距离控制在截断后距离与下列罚项之和以内
$$
 \int_{u>G}\! |p_1(u)-p_2(u)|[F_s(u)-F_s(G)]\,dP_0(u)
 \le (q_+-q_-)\int_{u>G}[F_s(u)-F_s(G)]\,dP_0(u).
$$
密度之差体现两条律共有质量的相消。截断定理中积分前的系数能在两点分布及其共同参考律上取到。[共同参考测度下的截断估计](lean:D5/S3/Geometry/ProbabilityTransport/DensityClippingCost.coupling_clipping_density_difference)

参考律的严格尾质量也有两项渐近式。沿用上文的 $M$，对充分大的 $G$，
$$
P_0((G,\infty))=\frac{\log(G/(2\pi))+1}{\pi M G}
  +O\left(\frac{(\log G)^2}{G^2}\right).
$$
将 $u^{-2}=\int_u^\infty 2t^{-3}\,dt$ 在限制于 $u>G$ 的计数测度上积分。交换两个非负积分后，对 $2t^{-3}\,dt$ 积分的是严格窗口计数 $N(0,t)-N(0,G)$。光滑部分给出 $(\log(G/(2\pi))+1)/(2\pi G)$。在 $t$ 和 $G$ 处的累积计数误差乘以归一化因子 $2/M$ 后给出所示余项。当 $u>G$ 时，$u^{-2}$ 与 $(u^2+1/4)^{-1}$ 之差至多为 $u^{-2}/(4G^2)$。 [修正参考律的严格尾质量](lean:D5/S3/Weil/ZetaTail/PositiveOrdinateStrictMass.referenceLaw_strictMass_twoTerms)

对固定 $s>2$，从 $W_s(G)$ 减去 $F_s(G)P_0((G,\infty))$，得到截断罚项中的参考超额
$$
\begin{aligned}
\int_{u>G}[F_s(u)-F_s(G)]\,dP_0(u)
={}&\frac{1}{\pi M}\left[
  \frac{(\log G)^{2-s}}{s-2}
  -\left(1+\frac{\log(2\pi)}{s-1}\right)(\log G)^{1-s}
  +(\log(2\pi)-1)(\log G)^{-s}\right]\\
&+O\left(\frac{(\log G)^{2-s}}{G}\right).
\end{aligned}
$$

若 $L$ 为 $F_s$ 的 Lipschitz 常数，则 $v\mapsto F_s(\min(v^2,G))$ 在 $v\ge0$ 上的 Lipschitz 常数至多为 $2L\sqrt G$。因此上文的平方根恢复率把两条截断律的距离控制在 $O(\sqrt G\,\epsilon^{1/6}(\log(1/\epsilon))^{5/6})$。取 $G=\epsilon^{-1/6}$，对每个固定 $s>2$，这一项比 $(\log(1/\epsilon))^{2-s}$ 低阶。共同参考律下的罚项由严格尾矩估计控制在所求量级。

为得下界，沿用上文对 $\eta$ 与 $m$ 的取法，将质量从 $(4G,\infty)$ 上的归一化参考限制移到 $(G,2G]$ 上的归一化参考限制。两段参考质量均为 $\log G/G$ 阶。转移满足权重比例，存活误差为 $O(\log G/G^3)$。对 $u>4G$，纵坐标严格上尾差的绝对值恰为 $\kappa P_0((u,\infty))$，其中 $\kappa=m/P_0((4G,\infty))$ 有与 $G$ 无关的正下界。读出阈值在 $F_s(4G)$ 以上的尾差积分为
$$
 \kappa\int_{u>4G} [F_s(u)-F_s(4G)]\,dP_0(u).
$$
对截点 $F_s(4G)$ 以上的非负超额部分积分其严格上尾，即得这个等式。

令 $L,H$ 分别为这两个带的归一化参考限制，取 $C=P_0-mH$。权重约束保证 $C$ 非负且有限。转移前后两条律为 $C+mH$ 与 $C+mL$。用同一个 $F_s$ 推前这三个分量，再在读出轴上取截点 $c=F_s(4G)$。$L$ 的读出位于 $c$ 左侧，$H$ 的读出位于 $c$ 右侧。有序质量转移定理给出两条读出律的扩展 $W_1$ 距离，等于上式加上
$$
 m\int [F_s(4G)-F_s(u)]\,dL(u).
$$
这里的扩展距离取所有耦合的绝对距离成本下确界，允许值为无穷。附加项非负且有限。 [有序质量转移的精确成本](lean:D5/S3/Geometry/ProbabilityTransport/OrderedTransferCost.ordered_transfer_cost)

对充分大的 $G$，$F_s(G^2)\ge 2F_s(4G)$，所以上式中的参考超额矩至少为 $G^2$ 以上严格参考矩的一半。当 $s\le 2$ 时，该矩发散，因而每个耦合的成本都是无穷。当 $s>2$ 时取 $G=\epsilon^{-1/2}$，在充分小的 $\epsilon$ 下满足存活误差容许量。此时 $\log(G^2)=\log(1/\epsilon)$ 给出同阶下界。从参考尾矩和精确转移成本推出这些恢复率所用的截断、比值及渐近估计为书面推导。

#### 固定权重界下的精确常数 {#ou-rh-log-ordinate-sharp-constant}

固定 $s>2$，记 $\mathcal E_s(\epsilon)$ 为上述概率律对在生存函数容差 $\epsilon$ 下的读出 $W_1$ 上确界。令 $L=\log(1/\epsilon)$、$\Delta=q_+-q_-$、$C_s=\Delta 3^{s-2}/(\pi M(s-2))$。当 $\epsilon$ 趋于零时，
$$
\mathcal E_s(\epsilon)
=C_s L^{2-s}+C_s(2-s)L^{1-s}\log L+O(L^{1-s}).
$$
余项中的常数可以依赖固定模型参数、权重界和 $F_s$ 的延拓。

上界取 $G=(L/\epsilon)^{1/3}$。以 $v=\sqrt u$ 为变量，截断读出 $F_s(\min(v^2,G))$ 的 Lipschitz 常数为 $O(\sqrt G/(\log G)^s)$。在固定有界区间上使用读出的 Lipschitz 延拓。在高纵坐标区间，截断前的导数绝对值至多为 $2v/(\log(v^2))^s$，此上界在 $\log(v^2)>2s$ 后单调增加。超过 $\sqrt G$ 后函数为常数，故全域仍满足该界。平方根读出的恢复估计给出截断距离上界
$$
O\left(\frac{\sqrt G}{(\log G)^s}\epsilon^{1/6}L^{5/6}\right)=O(L^{1-s}).
$$
共同参考律的截断界至多再加 $\Delta W_s(G)$。该上界对所有可容许律对统一成立。

下界取 $H=(G,\infty)$ 和 $J=(cG,2cG]$，其中 $0<c<1/2$ 固定。记 $m=P_0(H)$、$n=P_0(J)$、$k=m/n$、$\alpha=1-q_-$、$b_0=q_+-1$。可将 $c$ 取得足够小，使所有充分大的 $G$ 都满足 $kb_0\le\alpha$ 和 $k\alpha\le b_0$。事实上，累积零点计数和参考权重给出 $P_0(H)\le C\log G/G$，以及充分大的 $x$ 上 $P_0((x,2x])\ge c_0\log x/x$，其中 $C,c_0$ 为与 $G$ 无关的正数。取 $x=cG$，最终有 $m/n\le 2Cc/c_0$。

令两条律在 $H$ 上的密度分别为 $q_-$ 和 $q_+$，在 $J$ 上分别为 $1+k\alpha$ 和 $1-kb_0$，其余处均为一。质量平衡保证两条律均为概率律，关于 $k$ 的两条不等式保证所给权重界。它们的差将质量 $\Delta m$ 从 $J$ 的归一化限制迁移至 $H$ 的归一化限制。Lean 构造给出共同部分和等质量的两个剩余部分。 [非对称权重界的达到构造](lean:D5/S3/Geometry/ProbabilityTransport/AsymmetricBandSaturation.asymmetric_band_saturation)

迁移涉及的扇区时间均在 $a$ 与 $w(cG)$ 之间。对任意阈值，生存核在此区间的取值幅度至多为 $(w(cG)-a)/a$。因而生存函数之差为 $O(mG^{-2})=O(\log G/G^3)$。取 $G=K(L/\epsilon)^{1/3}$，其中固定的 $K$ 足够大，即可保证差至多为 $\epsilon$。读出保留两区间的次序。在 $F_s(G)$ 处应用有序质量迁移的精确代价，得到读出距离下界
$$
\Delta\int_H [F_s(u)-F_s(G)]\,dP_0(u)
=\Delta W_s(G)-O((\log G)^{1-s}),
$$
其中 $m F_s(G)=O((\log G)^{1-s})$。较低区间产生的另一项为非负。 [有序质量迁移的精确代价](lean:D5/S3/Geometry/ProbabilityTransport/OrderedTransferCost.ordered_transfer_cost)

两处所取的 $G$ 均满足 $\log G=(L+\log L)/3+O(1)$。严格参考尾矩给出 $W_s(G)=(\log G)^{2-s}/(\pi M(s-2))+O(L^{1-s})$。展开首项幂即得到所示两个系数。余项界留下 $L^{1-s}$ 的系数待定。Lean 核验了参考尾矩估计、截断不等式、概率律构造和有序迁移恒等式。匹配的截断尺度和上确界展开由上述书面推导给出。

剩余优化可以改写为一个带符号密度的问题。设 $h=p_1-p_2$，两条律都以 $P_0$ 为参考，记 $\Delta=q_+-q_-$。差 $h$ 能由两条可容许律实现，当且仅当
$$
\int h\,dP_0=0,\qquad |h|\le\Delta\quad P_0\text{-几乎处处},
\qquad \int \max(h,0)\,dP_0\le \min(1-q_-,q_+-1).
$$
必要性来自 $h$ 的正部同时受 $p_1-q_-$ 和 $q_+-p_2$ 控制。反过来，记 $m=\int\max(h,0)\,dP_0$。均值为零使负部的积分也等于 $m$，因此 $\int|h|\,dP_0=2m$。几乎处处在区间 $[q_-,q_+-|h|]$ 内按固定比例取共同部分，其积分可取遍从 $q_-$ 到 $q_+-2m$ 的区间。最后一个不等式保证 $1-m$ 落在其中。分别向共同部分加上 $h$ 的正部和负部，即得两条密度。 [共同界下的联合归一化](lean:D5/S3/Geometry/ProbabilityTransport/BoundedDensityDifference.exists_bounded_density_difference_iff)

若 $h$ 支持于 $(G,\infty)$，其正部积分至多为 $\Delta P_0((G,\infty))$。固定的严格界 $q_-<1<q_+$ 给出正的归一化余量。严格尾质量趋于零，因此对充分大的 $G$，此类均值为零且满足 $|h|\le\Delta$ 的可测密度差都能实现。生存函数的容差仍约束 $h\,dP_0$ 的变换。在 $L^{1-s}$ 阶匹配该变换约束和输运积分的最优值仍是开放问题。

为了在固定区间上比较端点附近的密度分布，取高度倒数坐标 $x=G/u$。固定 $A>0$，对 $x\in[0,A]$ 定义 $F_G(x)=(G/\log G)P_0\{u>0:G/u<x\}$。严格尾质量估计给出
$$
F_G(x)=\frac{x}{\pi M}
 +\frac{x(1-\log(2\pi))-x\log x}{\pi M\log G}
 +O_A\!\left(\frac{\log G}{G}\right),
$$
余项在整个 $[0,A]$ 上一致，零点处取 $x\log x=0$。当 $x>0$ 时，事件恰是 $(G/x,\infty)$，截点 $G/x$ 处的原子不计入。严格尾余项经缩放后受 $(x\log G-x\log x)^2/(G\log G)$ 的常数倍控制，而 $x\log x$ 在 $[0,A]$ 上有界。$x=0$ 时事件为空。因此每个固定区间 $[b,c)\subseteq[0,A]$ 的缩放参考质量趋于 $(c-b)/(\pi M)$。 [高度倒数坐标下的一致质量估计](lean:D5/S3/Weil/ZetaTail/InverseOrdinateMass.referenceLaw_inverseOrdinateMass_twoTerms)

在此坐标下，扇区时间为 $w_G(x)=a\sqrt{1+B^2x^2/G^2}$。当 $a>0$、$G\ge1$、$0\le x\le A$ 且 $y\ge0$ 时，首跳存活核满足
$$
\left|G^2(1-w_G(y)/w_G(x))_+-\frac{B^2}{2}(x^2-y^2)_+\right|
\le \frac{B^4A^4}{2G^2}.
$$
当 $y\ge x$ 时，两项正部均为零。当 $y<x$ 时，令 $r(t)=\sqrt{1+B^2t^2/G^2}$。对根式比值作有理化可得缩放后的精确核 $B^2(x^2-y^2)/(r(x)(r(x)+r(y)))$。分母介于 $2$ 与 $2(1+B^2x^2/G^2)$ 之间。 [存活核的一致二次逼近](lean:D5/S3/Weil/ZetaTail/InverseOrdinateSurvivalKernel.scaled_survivalKernel_sub_quadratic_bound)

对 $G>1$，令 $\mu_G=(u\mapsto G/u)_\#((G/\log G)P_0)$。若 $|h_G|\le\Delta$ 在 $[0,A]$ 上关于 $\mu_G$ 几乎处处成立，则用 $h_G\,d\mu_G$ 积分时，绝对误差至多为 $\Delta\,\mu_G([0,A])B^4A^4/(2G^2)$。闭窗口的质量受 $A+1$ 处的严格累积质量控制，因此该误差在充分大的 $G$ 上对密度与阈值一致。

### 更换参考律时迁移可行带符号密度

设 $P,Q$ 分别为 $[0,A]$ 上的均匀概率和支撑于该区间的概率 $\nu$，次序任选。假设 $\sup_{0\le x\le A}|\nu((-\infty,x])-x/A|\le\varepsilon$。固定 $0\le l\le1\le u$，记 $m=\min(1-l,u-1)$。相对于 $P$ 的可行带符号密度 $h$ 须可测、均值为零、几乎处处满足 $|h|\le u-l$，且 $\int h_+\,dP\le m$。对任意这样的 $h$，存在相对于 $Q$ 的一个可行密度 $k$，对窗口内所有 $L$-Lipschitz 测试 $f$ 同时满足
$$
\left|\int fh\,dP-\int fk\,dQ\right|\le 2mLA\varepsilon.
$$
闭射线累积质量比较包括两端的原子。 [双向迁移](lean:D5/S3/Geometry/ProbabilityTransport/CompactSignedProfileTransfer.exists_feasible_transfer_of_uniform_cdf_error)

用共同分位数秩构造的耦合把坐标位移控制在 $A\varepsilon$ 以内。把 $h$ 写成两个取值在 $[l,u]$ 的归一化密度之差，再用这两个密度分别给耦合加权。加权耦合的目标边缘律保留归一化和密度界，两个目标密度之差就是 $k$。积分误差由源密度的绝对积分 $\int|h|\,dP=2\int h_+\,dP\le2m$ 控制。 [Peyré–Cuturi，第 2.6 节，式 (2.35)–(2.36)](https://arxiv.org/pdf/1803.00567#page=35)

在 $[0,A]$ 上，正部是 1-Lipschitz，且 $|x^2-z^2|\le 2A|x-z|$，所以测试 $f_y(x)=\tfrac{B^2}{2}(x^2-y^2)_+$ 的 Lipschitz 常数至多为 $B^2A$。测试误差至多为 $2mB^2A^2\varepsilon$，对所有 $y\ge0$ 一致。若在源律一侧用精确的缩放存活核替换二次测试，将点态逼近误差对 $|h|\,dP$ 积分可知，额外误差至多为 $mB^4A^4/G^2$。

对纵坐标倒数参考律，取充分大的 $G$，令 $\nu=\mu_G|_{[0,A]}/\mu_G([0,A])$。将 $[0,A+1]$ 上严格累积质量估计的自变量从上方降至 $x$，得到闭射线估计，包括 $x=A$。首项为 $x/(\pi M)$，其后的误差一致为 $O_A(1/\log G)$。窗口质量趋于正数 $A/(\pi M)$，归一化后得到 $\varepsilon=O_A(1/\log G)$。比较适用于相对归一化窗口律可行的密度。

### 把窗口内的密度扩展到全局参考律

令 $P$ 为全局参考概率，$S$ 为可测窗口。用 $P$ 的未归一化限制计算窗内正、负部质量 $p=\int_S h_+\,dP$ 和 $n=\int_S h_-\,dP$。固定密度界 $0\le l\le1\le u$。记 $b=P(S^c)$、$\Delta=u-l$、$m=\min(1-l,u-1)$。若可测密度 $h$ 在 $S$ 内几乎处处满足 $|h|\le\Delta$，则它能扩展为全局可行密度的充要条件为
$$
\max(p,n)\le m,\qquad |p-n|\le\Delta b .
$$
任意零均值扩展的全局正部质量与负部质量相等，两者分别至少为 $p$ 和 $n$。补集须承载带符号质量 $n-p$。当 $b>0$ 时，在补集取常数 $(n-p)/b$ 可给出这笔质量，同时满足绝对密度界，并达到最小全局正部质量 $\max(p,n)$。当 $b=0$ 时，判据要求 $p=n$，补集上的常数可取零。这一构造在原参考律上成立，也允许原子。 [扩展的充要条件](lean:D5/S3/Geometry/ProbabilityTransport/RestrictedSignedProfileExtension.extension_characterization)

有界密度差的等价定理将扩展后的密度实现为两个取值在 $[l,u]$ 的归一化密度之差。若测试 $K$ 在补集上可积且 $b>0$，这一扩展的窗外项为 $(n-p)\int_{S^c} K\,dP/b$。要在第三恢复系数所需的尺度上控制该项，还需对带权参考律建立估计。 [有界密度差](lean:D5/S3/Geometry/ProbabilityTransport/BoundedDensityDifference.exists_bounded_density_difference_iff)

### 迁移均值非零的截窗剖面

先把两个窗口分别归一化为概率律。设 $P,Q$ 是这两个概率律，$\pi$ 是它们的一个耦合，在 $P$ 下几乎处处可测的源剖面 $h$ 在 $P$ 下几乎处处满足 $|h|\le\Delta$。沿同一个耦合迁移密度分别为 $h_+$ 与 $h_-$ 的测度，取其目标密度 $p',n'$。两者在 $Q$ 下几乎处处属于 $[0,\Delta]$，并各自保留源质量。差 $k=p'-n'$ 的绝对值至多为 $\Delta$，带符号均值与 $h$ 相等。由 $k_+\le p'$ 与 $k_-\le n'$，$k$ 的正部和负部质量分别不超过 $h$ 的对应质量。 [任意均值的带符号迁移](lean:D5/S3/Geometry/ProbabilityTransport/PairedSignedTransport.exists_paired_signed_transport)

对源侧和目标侧各自可积的测试函数 $f,g$，目标积分 $\int kg\,dQ$ 等于 $\int h(x)g(y)\,d\pi(x,y)$。将它从源积分中减去得到

$$
\left|\int hf\,dP-\int kg\,dQ\right|
\le \int |h(x)|\,|f(x)-g(y)|\,d\pi(x,y).
$$

同一个 $k$ 适用于所有测试对。在紧窗口上，若两侧使用同一个 $[0,A]$ 上的 $L$-Lipschitz 函数，上文的共同秩耦合给出误差界 $LA\varepsilon\int |h|\,dP$。两端点有原子以及 $\Delta=0$ 时也适用。对于二次存活测试，可对所有 $y\ge0$ 统一取 $L=B^2A$。

设 $\lambda,\rho>0$ 分别是两个窗口的原始质量。由迁移保留的均值 $d=\int h\,dP=\int k\,dQ$，恢复未归一化后的带符号积分分别为 $\lambda d$ 与 $\rho d$。原测度下两侧的测试差异至多为

$$
\lambda LA\varepsilon\int|h|\,dP+|\lambda-\rho|\left|\int kf\,dQ\right|.
$$

为优化窗外项，设扇区时间上的未归一化补集测度 $\mu$ 集中在 $[t_1,\infty)$，阈值窗为 $0<t_0<t_1$。对于倒数纵坐标窗 $x\le A$，扇区时间随 $x$ 递增，故取 $t_1=w_G(A)$ 时补集满足该支撑条件。恢复零均值所需的带符号质量为 $d_{\mathrm{out}}=-\rho\int k\,dQ$，余下的两项预算为 $M_+=m-\rho\int k_+\,dQ$ 和 $M_-=m-\rho\int k_-\,dQ$。置 $C=\Delta\mu(\mathbb R)$。可行性等价于 $|d_{\mathrm{out}}|\le C$、$d_{\mathrm{out}}\le M_+$ 和 $-d_{\mathrm{out}}\le M_-$。下文假设这三个可行性不等式均成立。

当 $C>0$ 时，令 $q_\mu$ 为 $1/w$ 在归一化测度 $\mu/\mu(\mathbb R)$ 下所得分布的分位数函数。倒数矩 $r=\int h(w)/w\,d\mu(w)$ 的可达值构成闭区间 $[-U(-d_{\mathrm{out}},M_-,M_+),U(d_{\mathrm{out}},M_+,M_-)]$，其中

$$
\begin{aligned}
p&=\min\{M_+,M_-+d_{\mathrm{out}},(C+d_{\mathrm{out}})/2\},\qquad n=p-d_{\mathrm{out}},\\
U(d_{\mathrm{out}},M_+,M_-)&=C\left(\int_{1-p/C}^{1}q_\mu(v)\,dv-\int_0^{n/C}q_\mu(v)\,dv\right).
\end{aligned}
$$

容量为零时，可行性迫使 $d_{\mathrm{out}}=0$，区间为 $\{0\}$。有界密度的截点比较把正质量配到最大的倒数秩、负质量配到最小的倒数秩。原子上的密度取相应秩区间内贡献的平均，因此有原子的补集也可实现端点，实际正、负部质量可以因抵消而减少。换号得到下端点，凸组合实现其间的所有倒数矩。[可达倒数矩](lean:D5/S3/Geometry/ProbabilityTransport/ReciprocalMomentCorrection.reciprocal_moment_iff)

当 $t\in[t_0,t_1]$ 时，补集对存活函数的贡献恰为 $d_{\mathrm{out}}-tr$。其窗内最大绝对值为 $\max(|d_{\mathrm{out}}-t_0r|,|d_{\mathrm{out}}-t_1r|)$。把 $2d_{\mathrm{out}}/(t_0+t_1)$ 截到可达区间得到 $r_*$。最小一致贡献为 $\max(|d_{\mathrm{out}}-t_0r_*|,|d_{\mathrm{out}}-t_1r_*|)$，同一个补偿剖面在整个阈值窗实现这个界。记此最小值为 $E_*$。倒数矩为 $r$ 的可行剖面在窗内某个阈值处的绝对贡献至少为 $E_*+t_0|r-r_*|$，因此每个最优剖面的倒数矩均为 $r_*$。这个优化针对补集项自身的幅度。窗内项与补集项相加后的误差还取决于迁移剖面的窗内贡献。[窗口最优补偿](lean:D5/S3/Geometry/ProbabilityTransport/ReciprocalMomentCorrection.exists_minimax_correction)

当阈值 $t>t_1$ 时，补集的贡献变为截断质量 $\int_{w>t}h\,d\mu$ 减去 $t$ 倍的截断倒数矩 $\int_{w>t} h(w)/w\,d\mu(w)$。例如，在 $t_1,2t_1,3t_1$ 的单位原子上，零剖面与 $(1/4,-1,3/4)$ 均有 $d_{\mathrm{out}}=r=0$，两者均满足上限为一、两项预算各为一的限制。在 $2t_1$ 处，它们对存活函数的贡献分别为 $0$ 和 $1/4$。

若将补集参考测度换成有限原子测度，阈值超过窗端时仍可用同一个迁移剖面控制误差。记 $K_t(w)=\max(1-t/w,0)$，原参考测度和原子近似分别为 $\mu$ 和 $\nu$。设它们是由 $[a,\infty)$ 承载的有限测度，其中 $a>0$，并有耦合 $\pi$。对 $\mu$ 上任意几乎处处满足 $|h|\le\Delta$ 的可行剖面，存在 $\nu$ 上同样满足上限的剖面 $k$，它保持带符号质量，且正部与负部质量各自不增。对所有 $t\ge0$，同一个 $k$ 满足

$$
\left|\int K_t h\,d\mu-\int K_t k\,d\nu\right|
\le \Delta\int \frac{|w-v|}{\max(w,v)}\,d\pi(w,v).
$$

[全阈值迁移](lean:D5/S3/Geometry/ProbabilityTransport/GlobalSurvivalQuantization.exists_uniform_survival_transport)

对 $w\le v$，核的差值在 $t=w$ 处达到最大值 $(v-w)/v$，对应两个核从同为线性到只有一个为正的分界。耦合两侧可交换，因此对满足相同带符号质量、密度上限和正负部预算的剖面族，加入任意共同的有界残差 $R(t)$ 后，两侧的最优一致误差（对剖面取下确界）之差的绝对值也由右侧控制。[最优误差稳定性](lean:D5/S3/Geometry/ProbabilityTransport/GlobalSurvivalQuantization.infimal_error_stability)要求至少一侧存在可行剖面，且允许下确界未达到。相对成本至多为一，无需一阶矩。若 $|w-v|$ 可积，还可用 $(\Delta/a)\int |w-v|\,d\pi$ 作较粗的上界。

例如把 $1$ 与 $3$ 处的两个单位原子一并映到 $2$，原剖面的两个值取 $1,-1$。目标原子上的值为零，带符号质量仍为零，两个部质量各由一降到零。耦合给出的全阈值误差上界为 $1/2+1/3=5/6$。将这一类估计用于恢复展开式的 $L^{1-s}$ 项，还需为问题中的带权参考测度构造耦合，并在该尺度上验证相对成本和剩余误差。

取 $N\ge1$ 和 $q>1$。在 $[a,B_*]$ 上令 $B_*=a q^{2N}$，并取站点 $v_i=a q^{2i+1}$，其中 $0\le i<N$。区间 $[a q^{2i},a q^{2i+2}]$ 内各点到 $v_i$ 的相对距离至多为 $1-1/q$。把公共端点分给左侧区间，再延伸首尾两段以覆盖截断之外的时间，得到可测映射 $Q$。使用 $N$ 个正站点无法把最坏误差压得更低。若站点 $v$ 到 $w$ 的相对距离严格小于 $1-1/q$，则必须同时有 $w<qv$ 和 $v<qw$。因此每个站点至多能以该严格误差界覆盖 $N+1$ 个点 $a q^{2i}$ 中的一个，站点在截断区间之外时也一样。例如在 $[1,16]$ 上，站点 $2,8$ 实现了最小的最坏相对误差 $1/2$。这一论证对应对数坐标中的覆盖与堆积。[最优半径下界](lean:D5/S3/Geometry/ProbabilityTransport/GeometricSurvivalQuantization.geometric_radius_lower_bound) · [Roman Vershynin，《High-Dimensional Probability》第二版作者稿，§4.2 与引理 4.2.8](https://www.math.uci.edu/~rvershyn/papers/HDP-book/HDP-2.pdf#page=119)

令 $\nu=Q_\#\mu$。每个站点 $v_i$ 的原子质量等于其区间的质量，零质量站点可从有限程序中略去。图耦合 $(\mathrm{id},Q)_\#\mu$ 给出显式比较界
$$
\Delta\left[(1-1/q)\mu([a,B_*])+\mu((B_*,\infty))\right].
$$
截断端点的质量计入第一项。原问题可行且两边使用同一个有界残差、上限、带符号质量和正负部预算时，该式控制两个误差下确界之差。[等比离散化与稳定性](lean:D5/S3/Geometry/ProbabilityTransport/GeometricSurvivalQuantization.geometric_quantization_stability)

对固定有限参考测度，先增大 $B_*$ 以减小尾质量，再在这个截断位置取 $q=(B_*/a)^{1/(2N)}$ 加密网格。恢复问题还需要沿实际带权参考测度族核验定量界，并控制所需尺度上的残差近似误差。

有了原子近似，还可精确求出上面比较所需的原子最优误差。设原子位于互异的正时间 $w_i$，质量为 $m_i>0$。取包含零、所有 $w_i$ 及残差折点的有限阈值网格。假设共同残差 $R$ 在每两个相邻节点构成的闭区间上为仿射函数，并且从最后一个节点起恒等于该节点的函数值。对每个原子引入非负的正、负带符号质量 $p_i,n_i$，与误差变量 $e\ge0$ 一同满足

$$
\begin{aligned}
p_i+n_i&\le\Delta m_i, &\sum_i(p_i-n_i)&=d_{\mathrm{out}},\\
\sum_i p_i&\le M_+, &\sum_i n_i&\le M_-,\\
\left|R(t_j)+\sum_i (p_i-n_i)K_{t_j}(w_i)\right|&\le e &&(\text{每个非负节点 }t_j).
\end{aligned}
$$

每组可行变量给出 $h(w_i)=(p_i-n_i)/m_i$。若同一原子的两项质量同时为正，取差后再分解成正负部会减少两项预算的实际用量。反过来，任何可行剖面的正负部乘以原子质量即可给出这组变量。每个阈值区间内，被估计的有符号误差是仿射函数，绝对值由两个端点控制。最后一个节点处及其后存活贡献为零。故有限约束与全阈值误差上界完全等价。[全阈值上图等价](lean:D5/S3/Geometry/ProbabilityTransport/AtomicSurvivalEpigraph.atomic_sup_epigraph)

按 Chebyshev 逼近的上图写法，将每条绝对值约束拆成一对线性不等式。带符号质量等式也拆成两行，整个问题写为在 $x\ge0$、$Ax\le b$ 下最小化 $c^\mathsf T x=e$。问题可行时，存在达到最优误差的剖面，也存在 $y\ge0$、$-A^\mathsf T y\le c$，使 $-b^\mathsf T y$ 等于该误差。任意满足对偶不等式的 $y$ 都给出下界。[最优值达到与对偶证书](lean:D5/S3/Geometry/ProbabilityTransport/AtomicSurvivalEpigraph.atomic_lp_certificate) ·[Boyd 与 Vandenberghe，§6.1.1](https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf#page=307)

由上面的稳定性界，若原子最优值位于 $[l,u]$，且耦合误差上界为 $C$，则原参考测度的误差下确界位于 $[l-C,u+C]$。若有限程序还用分段仿射残差 $S$ 近似 $R$，网格须包含 $S$ 的全部折点，并从末节点起取 $S$ 的末节点值。若所有 $t\ge0$ 上都有 $|R(t)-S(t)|\le\delta$，则对残差 $S$ 得到的原子最优值区间 $[l_S,u_S]$ 给出原测度在残差 $R$ 下的区间 $[l_S-C-\delta,u_S+C+\delta]$。对任一可行剖面，残差替换使每个阈值的绝对误差变化至多 $\delta$。先取上确界，再在同一可行类上取下确界，所得误差界仍为 $\delta$。

取 $w_1=1,w_2=2$，两个单位质量，$\Delta=1$、$d_{\mathrm{out}}=0$、$M_+=1$、$M_-=1/2$。令 $R$ 在 $0,1,3/2,2$ 的值为 $0,0,1,0$，在各段上仿射，尾部为零。取 $p_1=n_2=1/2$，其余分量为零，节点误差的绝对值依次为 $0,1/4,7/8,0$。将 $3/2$ 处的上侧误差约束 $(p_2-n_2)/4-e\le-1$ 与乘以 $1/4$ 的负部预算约束 $n_1+n_2\le1/2$ 相加，得 $(p_2+n_1)/4-e\le-7/8$。由非负性得 $e\ge7/8$，与上述可行剖面的误差相等。这两行的权重 $1,1/4$ 给出对偶证书。对实际带权参考测度，第三恢复系数仍需原子化误差及残差误差在 $L^{1-s}$ 尺度上的控制。

### 存活曲线与读出的联合逼近

设有限参考测度 $P,Q$ 由正时间承载，耦合为 $\pi$。设读出 $F,G$ 在相应测度下可积。剖面 $h$ 在 $P$ 下几乎处处可测，带符号质量为零。给定 $\Delta\ge0$，在 $P$ 下几乎处处有 $|h|\le\Delta$，且正负部质量各有上界。对任意实读出阈值 $r$，定义带符号尾量 $T_{P,F,h}(r)=\int \mathbf{1}_{r<F(w)}h(w)\,dP(w)$，记 $J_{P,F}(h)=\int_{\mathbb R}|T_{P,F,h}(r)|\,dr$。

成对带符号迁移定理给出同一个可测剖面 $k$，其带符号质量为零，在 $Q$ 下几乎处处有 $|k|\le\Delta$，且正负部质量分别不超过 $h$ 的对应质量。两个严格指标 $\mathbf{1}_{r<F(w)}$ 与 $\mathbf{1}_{r<G(v)}$ 恰在 $[\min(F(w),G(v)),\max(F(w),G(v)))$ 上不同。区间长度为 $|F(w)-G(v)|$，端点是读出律的原子时也成立。对阈值积分并用耦合恒等式可得
$$
\left|J_{P,F}(h)-J_{Q,G}(k)\right|\le \int_{\mathbb R} |T_{P,F,h}(r)-T_{Q,G,k}(r)|\,dr\le \int |h(w)|\,|F(w)-G(v)|\,d\pi(w,v)\le D,\qquad
D=\Delta\int|F(w)-G(v)|\,d\pi(w,v).
$$
带符号质量为零时，严格尾量等于同一阈值处累积带符号质量的相反数。因此，尾量绝对值的积分与一维输运公式中的累积积分形式相同。 [Peyré–Cuturi，第 2.6 节，式 (2.37)–(2.38)](https://arxiv.org/pdf/1803.00567v4#page=36)

带符号质量为零，使每条尾量中常值读出 $0$ 的贡献消失。和该读出比较，得到每条尾量的积分上界为绝对值上限乘以一阶绝对读出矩。同一个 $k$ 在所有非负存活阈值上给出的差异上界是 $C=\Delta\int |w-v|/\max(w,v)\,d\pi(w,v)$。 [联合迁移](lean:D5/S3/Geometry/ProbabilityTransport/JointSurvivalReadout.joint_transport)

例如，将时间 $1,2$ 处的两个单位质量耦合到时间 $1$ 处质量为二的同一个原子。源剖面在两点分别取 $-1,1$，令 $F(w)=w-1$、$G=0$。源尾量在 $[0,1)$ 上等于一，其余位置为零。目标尾量因带符号质量为零而恒为零。绝对值上限取一时，两个积分之差的绝对值和 $D$ 都等于一。

固定绝对值上限和两项预算，记 $V_{P,F}(\epsilon)$ 为 $J_{P,F}$ 的上确界，取遍满足上述可测性、绝对值上限、带符号质量和正负部预算条件，且对每个 $t\ge0$ 都有 $|\int K_t(w)h(w)\,dP(w)|\le\epsilon$ 的剖面。正负部预算和容差非负，因此零剖面在两侧都可行。上述迁移给出 $V_{P,F}(\epsilon)\le V_{Q,G}(\epsilon+C)+D$。交换边缘测度，用相同的 $C,D$ 得到反向比较。 [放宽容差的比较](lean:D5/S3/Geometry/ProbabilityTransport/JointSurvivalReadout.shifted_both)

当 $\epsilon>0$ 时，将在 $\epsilon+C$ 下可行的剖面乘以 $\epsilon/(\epsilon+C)$。其带符号质量仍为零，正负部质量和绝对值均不增，一致存活误差降到至多 $\epsilon$。读出积分按相同比例缩小。将放宽容差的两条比较式乘以同一比例，$D$ 项也按此比例缩小。记 $M_{\mathrm{read}}$ 为绝对值上限乘以两侧较大的一阶绝对读出矩，则
$$
|V_{P,F}(\epsilon)-V_{Q,G}(\epsilon)|
\le \frac{\epsilon}{\epsilon+C}D+\frac{C}{\epsilon+C}M_{\mathrm{read}}.
$$
这里的存活条件对剖面齐次。 [同容差比较](lean:D5/S3/Geometry/ProbabilityTransport/JointSurvivalReadout.same_tolerance)

当 $L=\log(1/\epsilon)$、$M_{\mathrm{read}}=O(L^{2-s})$ 时，若 $D=o(L^{1-s})$ 且 $C=o(\epsilon/L)$，替换这一齐次优化所产生的误差便为 $o(L^{1-s})$。对实际加权参考测度仍需构造同时满足两条速率的耦合，并把含残差的优化误差控制到所需精度。

给定共同的外部残差 \(R(t)\)，记 \(V_{P,F,R}(\epsilon)\) 为将生存约束改为对每个 \(t\ge0\) 有 \(|R(t)+\int K_t h\,dP|\le\epsilon\) 后的同一最优值。假设两个边缘测度各有一个剖面，在容差 \(\epsilon-\delta\) 下满足相同的幅度上界、零带号总质量和两侧质量预算，其中 \(\delta>0\)。记 \(M=\Delta(\int |F|\,dP+\int |G|\,dQ)\)，沿用同一耦合代价 \(C,D\)，则
$$
\bigl|V_{P,F,R}(\epsilon)-V_{Q,G,R}(\epsilon)\bigr|
\le \frac{\delta}{\delta+C}D + \frac{C}{\delta+C}M .
$$

把容差为 \(\epsilon\) 的源剖面输运到目标边缘，所得剖面的容差为 \(\epsilon+C\)。再与目标边缘上容差为 \(\epsilon-\delta\) 的剖面混合，权重分别为 \(\delta/(\delta+C)\) 和 \(C/(\delta+C)\)。两项含有相同残差，混合后恢复原容差。零带号总质量由线性保持，幅度上界与两侧质量预算由凸性保持。带号尾部绝对值积分的反三角不等式，以加入剖面的矩界和原目标值被缩去的比例控制损失。取上确界并交换两个边缘测度，即得双向比较。 [预设残差下的同容差比较](lean:D5/S3/Geometry/ProbabilityTransport/PrescribedSurvivalResidual.same_tolerance_of_slack)

严格尾部的应用中，若可行余量满足 \(\delta\ge\eta\epsilon\)，其中 \(\eta>0\) 固定，则 \(D=o(L^{-2})\)、\(C=o(\epsilon/L)\) 与 \(M=O(L^{-1})\) 给出 \(o(L^{-2})\) 的最优值差。

若校正与残差分居截点两侧，余量可以直接判定。取 $c>0$，设两条校正参考律均支撑于 $(0,c]$，且 $R(t)=\int K_t(w)g(w)\,dQ_*(w)$，其中 $Q_*$ 支撑于 $[c,\infty)$，$g$ 关于 $Q_*$ 可积。校正的总质量为零，因此它在 $t=0$ 的贡献为零。在 $t\ge c$ 时，校正支撑上的核恒为零。反过来，$R$ 在 $[0,c]$ 上是仿射函数，绝对值至多为两端绝对值中的较大者。两个分部预算非负时，零校正于是达到最小一致误差
$$
E_*=\max\left\{|R(0)|,\sup_{t\ge c}|R(t)|\right\}.
$$
给定 $\delta>0$，两条校正参考律都具有余量 $\delta$ 当且仅当 $E_*\le\epsilon-\delta$。特别地，给定固定比例 $\eta>0$，只需检验 $E_*\le(1-\eta)\epsilon$ 即可取得 $\eta\epsilon$ 的正余量。残差测度与校正参考律均可在 $c$ 处有原子。若残差来自时刻 $1,2$ 上系数分别为 $1,-1$ 的两个原子，取 $c=2$，则 $R(0)=0$ 且 $t\ge2$ 时 $R(t)=0$，但 $R(1)=-1/2$。因此残差测度在截点以下有质量时，这些读数可能不足以判定误差。这个例子在密度上限为零时的最小一致误差为 $1/2$。 [分离支撑下的可行性判据](lean:D5/S3/Geometry/ProbabilityTransport/SeparatedSurvivalResidual.admissible_iff_cutoff_tests)

在下文的严格尾部量化中取 $c=w(H)$。只要量化点也满足 $u>H$，原律和量化后的扇区时间律都支撑于 $(0,c]$。若固定残差来自 $u\le H$ 的保留部分，其时间测度支撑于 $[c,\infty)$。这给出了同容差比较所需的余量检验。

#### 非负残差规定校正质量

设有限校正测度 $P$ 集中在 $(0,c]$，有限非负残差测度 $Q_*$ 集中在 $[c,\infty)$，其中 $c>0$。记 $R(t)=\int K_t\,dQ_*$ 与 $d=Q_*(\mathbb R)$。若 $d\le\Delta P(\mathbb R)$，可在所有满足 $0\le h\le\Delta$ 且 $\int h\,dP=d$ 的可测剖面中，选出一个在每个 $t\ge0$ 都使 $|\int K_t h\,dP-R(t)|$ 最小的剖面。它在某个截点 $q\in[0,c]$ 以上取满上限，以下取零，在 $q$ 处取 $[0,\Delta]$ 内使总质量恰为 $d$ 的值。即使截点有原子，这个构造也适用。 [单侧校正的最优截点](lean:D5/S3/Geometry/ProbabilityTransport/OneSidedSurvivalCorrection.exists_optimal_cutoff)

对每个固定阈值，$K_t$ 在正时间上单调不减。将核在零处延拓为零，再减去它在 $q$ 处的值。最优剖面与任一竞争剖面之差和这个中心化的核同号。两个剖面等质量，所以中心化不改变其读出之差。另一方面，每个可行校正的读出至多为 $dK_t(c)$，而 $R(t)\ge dK_t(c)$。因此较大的校正读出给出较小的绝对误差，同一个截点也使所有阈值上的一致误差最小。

此时最优误差可以出现在内部。取 $c=1$，$P$ 为 $1/2$ 处的单位点质量，$Q_*$ 为 $1$ 处的单位点质量，且 $\Delta=1$。总质量条件迫使校正在唯一的原子上取满值。误差在 $t=0$ 及 $t\ge1$ 时为零，在 $t=1/2$ 时为 $1/2$。

#### 带号残差的一致最优截点

仍设有限校正测度 $P$ 集中在 $(0,c]$，其中 $c>0$。现在令 $R(t)=\int K_t(w)g(w)\,dQ_*(w)$，其中 $Q_*$ 集中在 $[c,\infty)$，$g$ 可积且可以变号。设净质量 $d=\int g\,dQ_*$ 满足 $0\le d\le\Delta P(\mathbb R)$。在满足 $0\le h\le\Delta$、$\int h\,dP=d$ 的可测校正中，仍有一个上侧截点剖面达到最小一致误差。截点可以部分填充原子。 [带号残差的一致最优截点](https://github.com/the-omega-institute/trureturing/blob/8d88898953ecc451f899784e60e7f52a6bf1b926/D5/S3/Geometry/ProbabilityTransport/SignedSurvivalUniform.lean#L72)

用集中在 $c$ 的非负质量 $d$ 选出使各非负阈值校正读出最大的剖面 $h_*$。写 $C_h(t)=\int K_t h\,dP$。当 $0\le t\le c$，取 $\theta=t/c$，支撑条件给出 $C_{h_*}(t)\le(1-\theta)d$，且 $R(t)=(1-\theta)d+\theta R(c)$。因此 $R(t)-C_{h_*}(t)\ge\theta R(c)$。任何容差为 $\epsilon$ 的可行校正都满足 $|R(c)|\le\epsilon$，因为校正在 $c$ 及以后为零。这样就得到 $R-C_{h_*}$ 的下界 $-\epsilon$。上界 $\epsilon$ 由 $C_{h_*}$ 逐阈值支配竞争剖面的读出得出。

取 $c=\Delta=1$，在 $1/2,1$ 处各放一个单位校正原子，在 $1,2$ 处分别取残差权重 $3,-2$。净质量为 $1$，上侧截点剖面将质量全部放在 $1$ 处。阈值 $t=1/2$ 时残差为零，上侧截点的绝对误差为 $1/2$，把质量放在 $1/2$ 的可行剖面在同一阈值误差为零。

#### 最大带号亏差出现的阈值

固定一个可行校正 $h$，并设 $h(w)/w$ 对 $P$ 可积。记 $d\rho(w)=(h(w)/w)\,dP(w)$、$m=\rho(\mathbb R)$、$b=\int (g(w)/w)\,dQ_*(w)$。在 $0\le t\le c$ 上，
$$
C_h(t)=\int (w-t)_+\,d\rho(w),\qquad R(t)=d-bt.
$$
最大化 $R(t)-C_h(t)$ 因而等价于最小化 $C_h(t)+bt$。当 $b\le0$ 时取 $q=c$，当 $b>0$ 且 $b\ge m$ 时取 $q=0$。当 $0<b<m$ 时，取概率测度 $\rho/m$ 的 $(1-b/m)$ 分位数。这是把 Rockafellar 和 Uryasev 的止损积分极小化公式用在倒数加权的分布上，分位数约定包含原子。[Rockafellar 和 Uryasev，定理 10](https://doi.org/10.1016/S0378-4266(02)00271-6)

所有非负阈值的绝对误差都不超过 $\epsilon$，当且仅当 $R(q)-C_h(q)\le\epsilon$ 且每个 $t\ge c$ 都满足 $|R(t)|\le\epsilon$。弦界 $C_h(t)\le(1-t/c)d$ 给出窗内下界 $R(t)-C_h(t)\ge(t/c)R(c)$，从而控制误差的另一侧。校正读数在尾部消失。两侧质量相等还给出 $R(0)=C_h(0)$，因此最大带号亏差非负。

取 $c=1$，校正单位原子在 $1/2$，残差单位原子在 $1$，且 $h=g=1$。此时 $m=2$、$b=1$，归一化加权分布为 $1/2$ 处的单位原子，中位数 $q=1/2$ 给出误差 $1/2$。校正读数在 $t\ge1/2$ 时为零，两侧读数在 $t\ge1$ 时都为零。

#### 倒数权重总质量发散时的有限尾部

设 $h$ 非负且对 $P$ 可积，而 $d\rho(w)=(h(w)/w)\,dP(w)$ 的总质量为无穷。对正的 $b$，每个 $a>0$ 对应的尾部 $(a,\infty)$ 都有有限质量，因为那里的密度不超过 $h(w)/a$。随 $a$ 下降到零，这些尾部穷尽 $\rho$ 的支撑。取 $a>0$ 使 $m_a=\rho((a,\infty))>b$。归一化尾测度的 $(1-b/m_a)$ 分位数 $q$ 落在 $(a,c]$，在原测度下满足
$$
\rho((q,\infty))\le b\le\rho([q,\infty)).
$$

[已冻结的 Lean 定理](https://github.com/the-omega-institute/trureturing/blob/61b98d82a087aaf69ee01db124857a035074dd0b/D5/S3/Geometry/ProbabilityTransport/InfiniteReciprocalSurvival.lean#L266).

对 $t\ge0$，校正读数仍等于 $C_h(t)=\int(w-t)_+\,d\rho(w)$。把 $\rho$ 限制到 $(a,\infty)$ 后，$t\ge a$ 的读数相同。对 $0\le t<a$，阈值从 $a$ 降到 $t$ 时，保留的每个铰链函数都增加 $a-t$，其余铰链的增量非负。因此 $C_h(t)-C_h(a)\ge(a-t)m_a$，加入 $bt$ 后最小值仍在 $q$ 达到。精确的一致容差仍由 $q$ 处的带号亏差和 $t\ge c$ 的尾部绝对残差共同决定。

取 $(0,1)$ 上的 Lebesgue 测度并设 $h=1$，校正可积，但倒数权重的总质量无穷。令 $Q_*$ 为 $1$ 处的单位原子且 $g=1$，两侧质量相等，$b=1$。对 $q\in(0,1]$，开尾和闭尾的质量都为 $-\log q$，所以交点为 $q=e^{-1}$。

#### 固定残差至多变号一次时的两点检验

上述绝对残差界须在每个 $t\ge c$ 处成立。设 $c>0$，$Q_*$ 集中在 $[c,\infty)$，可积密度 $g$ 对某个 $a\ge c$ 在 $[c,a]$ 上几乎处处非负，在 $(a,\infty)$ 上几乎处处非正。置 $d\rho(w)=(g(w)/w)\,d(Q_*|_{[c,a]})(w)$，并置 $b=-\int_{(a,\infty)}g(w)/w\,dQ_*(w)$。由于 $w\ge c$，两边的倒数加权质量均有限。

在 $[c,a]$ 上，$R(t)=\int K_t g\,dQ_*$ 的低段贡献化为 $\int(w-t)_+\,d\rho(w)$，高段贡献是斜率为 $b$ 的仿射函数。取 $q\in[c,a]$ 使 $\rho((q,\infty))\le b$，且当 $q>c$ 时有 $b\le\rho([q,\infty))$。这两个不等式给出窗内凸函数的最小点，涵盖 $q$ 处的原子和 $c$ 处的边界最小点。窗内最大值在端点取得。当 $t\ge a$ 时，低段贡献消失，高段给出 $R(a)\le R(t)\le0$，故 $q$ 也是整段尾部的最小点。对 $\epsilon\ge0$，由此得到
$$
\bigl(\forall t\ge c,\ |R(t)|\le\epsilon\bigr)
\quad\Longleftrightarrow\quad R(c)\le\epsilon\ \text{且}\ -R(q)\le\epsilon.
$$
允许分割点 $a=c$，高段的支撑可以无界。若两段符号均反向，可对 $-R$ 使用同一判据。在一致校正判据中，这两项检验替代 $t\ge c$ 上的固定残差界。校正窗内的有符号差仍须单独控制。[Lean 冻结定理](https://github.com/the-omega-institute/trureturing/blob/a7b4df98a7e82986c7101a89942fa4a2b5a10448/D5/S3/Geometry/ProbabilityTransport/SignedResidualTailCheck.lean#L226)

取 $c=1$、$a=2$，并在时刻 $(2,3)$ 上放置带符号权重 $(4,-3)$，则 $q=2$、$R(c)=0$、$R(q)=-1$，尾部容差由 $q$ 处的负值决定。改用权重 $(6,-1)$ 时，同一个 $q$ 给出 $R(c)=7/3$ 和 $R(q)=-1/3$，此时容差由 $c$ 处的值决定。

#### 多个交替符号区间的有限检验

设固定残差尾部的切点为 $c=k_0\le k_1\le\cdots\le k_n$，其中 $c>0$，$Q_*$ 集中在 $[c,\infty)$，且 $g$ 可积。给各开区间 $(k_i,k_{i+1})$ 及最后的开射线 $(k_n,\infty)$ 依次指定交替符号，并要求 $g$ 在每段上几乎处处满足相应的弱符号条件。切点处的原子可以取任意符号。对一个闭区间，时刻不超过左端点的贡献为零，时刻不小于右端点的贡献是仿射函数。其余项的凸凹性由开区间内的密度符号决定。

在每个有界区间内，按指定符号选取 $R$ 的极值点。指定非负时取最小点，指定非正时取最大点。连续性保证这些极值可达，区间退化为单点时也适用。对任意非负容差 $\epsilon$，全尾部条件 $\forall t\ge c,\ |R(t)|\le\epsilon$ 等价于 $|R(c)|\le\epsilon$、各最小点满足 $-R(q_i)\le\epsilon$，且各最大点满足 $R(q_i)\le\epsilon$。同一组点适用于所有容差。相邻区间的极值在公共切点处分别给出上下界，凸函数和凹函数的端点不等式再把这些界延伸至各区间内部。最后一段射线上 $R(t)$ 介于零与 $R(k_n)$ 之间，这一段的符号也给出最后切点上的另一侧界。校正窗内的有符号差仍须单独检验。[Lean 冻结定理](https://github.com/the-omega-institute/trureturing/blob/27713bfacb11247e71ede6ed88c585dbf7cd296b/D5/S3/Geometry/ProbabilityTransport/AlternatingResidualBands.lean#L196)

取切点 $1,5/2,7/2$，在时刻 $2,3,4$ 放置带符号权重 $10,-21,12$。残差在 $1,2,3,4$ 处的值依次为 $0,-1,3,0$，在这些点之间仿射，在 $4$ 之后为零。在 $[1,\infty)$ 上，全局最小值于 $2$ 处取得，和 $R(1)$ 一起检验时可通过容差 $1$。第二个区间在 $3$ 处取得最大值 $3$，因此这项检验无法通过同一容差。

#### 如何选取区间极值点

在有界区间 $[l,r]$ 上，若指定符号为非正，就把 $g$ 换成 $-g$。记所得密度为 $g_*$，残差为 $R_*$。置 $d\mu(w)=(g_*(w)/w)\,d(Q_*|_{(l,r)})(w)$，并置 $b=-\int_{[r,\infty)}g_*(w)/w\,dQ_*(w)$。用于构成 $\mu$ 的密度几乎处处非负。时刻不小于 $r$ 的部分在区间内给出常数加 $bt$，其中包括 $r$ 处的原子。时刻不超过 $l$ 的贡献为零。因此，$R_*$ 的最小点正是 $\int(w-t)_+\,d\mu(w)+bt$ 在 $[l,r]$ 上的最小点。

候选点 $q\in[l,r]$ 取得最小值，当且仅当
$$
(q=r\ \text{或}\ \mu((q,\infty))\le b)
\quad\text{且}\quad
(q=l\ \text{或}\ b\le\mu([q,\infty))).
$$
端点少一个可移动方向，故免去对应的不等式。内部原子不计入开尾，计入闭尾。切点重合时两个方向均免检。斜率取等时，整个区间都可能取得最小值。 [Lean 定理](https://github.com/the-omega-institute/trureturing/blob/4de69953703238650ba971485d2bebdfdf6358bc/D5/S3/Geometry/ProbabilityTransport/StopLossBandCrossing.lean#L230)

当 $x<y$ 时，铰链积分的减量介于 $(y-x)\mu([y,\infty))$ 与 $(y-x)\mu((x,\infty))$ 之间。该割线界给出充分性。从可移动的一侧趋近 $q$ 并取相应尾质量的极限，可得必要性。在全实轴上的概率律情形中，若 $0<b<\mu(\mathbb R)$，归一化后得到 Rockafellar 和 Uryasev 的止损极小化所用的单侧斜率。[Rockafellar 和 Uryasev，定理 10 与公式（31）–（32）](https://doi.org/10.1016/S0378-4266(02)00271-6)

例如，在时刻 $3$ 取单位原子并令 $g_*=1$，考察区间 $[1,2]$。开区间内质量为零，且 $b=-1/3$。残差 $1-t/3$ 递减，在 $2$ 处取得最小值。开尾质量为零且 $b<0$，因此右端点的豁免是这一最小点通过判据的必要条件。

#### 多大的密度误差仍能保住区间最小点

沿用上文的定向密度和闭区间。对同一测度 $Q_*$ 下加到 $g_*$ 的带号可积扰动 $e$，用 $\int |e(w)/w|\,dQ_*(w)\le\rho$ 限制误差，其中 $\rho\ge0$。如果两个可移动方向上的斜率余量都覆盖预算，原阈值 $q$ 对所有这类扰动仍是最小点。$q<r$ 时要求 $\mu((q,\infty))+\rho\le b$。$l<q$ 时要求 $b+\rho\le\mu([q,\infty))$。 [Lean 充分性定理](https://github.com/the-omega-institute/trureturing/blob/0abdc6dde6ce84a2f57b5ea1a32dc6f3dd9bdf84/D5/S3/Geometry/ProbabilityTransport/ResidualBandStability.lean#L161)

这两项保证未扰动残差从 $q$ 到 $t$ 至少增长 $\rho|t-q|$。斜率改为 $b-\rho$ 或 $b+\rho$ 后仍通过最小点检验，分别给出右侧和左侧的增长界。铰链函数关于阈值的 Lipschitz 常数为一，因此扰动至多把增长量减少 $|t-q|\int |e(w)/w|\,dQ_*(w)$。允许扰动改变开区间内的符号。这里的线性增长条件对应尖锐极小值定义中的单点情形。[Burke 和 Ferris，公式（1）与定理 2.6](https://doi.org/10.1137/0331063)

当 $Q_*$ 有限且 $Q_*([r,\infty))>0$ 时，两项不等式也是必要的。把带号常数乘以上侧闭射线的指示函数，只会改动仿射贡献。用该射线上 $1/w$ 的积分归一化常数，便可用预算 $\rho$ 分别实现斜率改变量 $\pm\rho$，再由原来的端点检验得到两个移位后的不等式。$l=r$ 时只有一个阈值，两项检验均豁免。精确界适用于任意带号误差。额外的矩或质量约束可能排除达到界的扰动。 [Lean 充要条件](https://github.com/the-omega-institute/trureturing/blob/0abdc6dde6ce84a2f57b5ea1a32dc6f3dd9bdf84/D5/S3/Geometry/ProbabilityTransport/ResidualBandStability.lean#L209)

在区间 $[1,3]$ 上，给时刻 $2$ 和 $3$ 的两个单位原子分别赋权 $4$ 和 $-3$。$q=2$ 两侧的余量都等于一。在时刻 $3$ 加上权重 $3$ 后，$[2,3]$ 中每一点都取得最小值，因此预算恰取边界时，可保住原阈值而允许出现其他最小点。必要性依赖上侧射线有质量。若区间不变，只在 $q=2$ 处取一个权重为 $4$ 的单位原子，右侧余量为零。预算不超过 $2$ 的误差仍能保住 $q$，因为扰动后唯一原子的权重保持非负，且 $[2,3]$ 上的残差恒为零。

#### 任意有限载体上的精确误差界

设有限测度 $Q_*$ 集中在正射线上，取区间 $[l,r]$ 内的候选最小点 $q$。对竞争阈值 $t\in[l,r]$，令
$$
M_q(t)=\operatorname*{ess\,sup}_{w\sim Q_*}
  \bigl|(w-t)_+-(w-q)_+\bigr|.
$$
采用非负本质上确界，零测度时其值为零。对倒数加权误差预算 $\rho\ge0$，$q$ 在所有带号可积扰动下都保持为最小点，当且仅当
$$
R_g(t)-R_g(q)\ge\rho M_q(t)\qquad(t\in[l,r]).
$$
可积密度 $g$ 在区间内可以取任意符号。比较时使用同一载体，预算取等时也允许极小点并列。 [Lean 等价判据](https://github.com/the-omega-institute/trureturing/blob/4cdfb0dd7519c3d6949eb7802afaa37cbf940750/D5/S3/Geometry/ProbabilityTransport/CarrierResidualRobustness.lean#L145)

对固定的 $t$，扰动至多把残差差值减少 $\rho M_q(t)$。反过来，可在铰链差接近本质上确界的正测度集合上，取倒数加权范数为 $\rho$ 的带号常数密度扰动。选择使差值减小的符号，就能任意接近该界。因此，只要有一项比较失败，就能找到使原点失去极小性的扰动。[与本质有界函数配对积分](https://terrytao.wordpress.com/2009/01/09/245b-notes-3-lp-spaces/)

若大于等于 $r$ 的部分具有正质量，每个竞争点都满足 $M_q(t)=|t-q|$，因而在定向区间上仍由两个斜率余量决定预算。若在 $[1,3]$ 上只有时刻 $2$ 的原子，权重为 $4$ 并取 $q=2$，则 $t\ge2$ 时有 $M_q(t)=0$。当 $t<2$ 时，残差差为 $2(2-t)$，且 $M_q(t)=2-t$，所以允许的精确预算为 $2$。

#### 载体在区间内终止时

设 $Q_*$ 是承载在 $[c,\infty)$ 上的非零有限测度，其中 $0<c\le l$，且 $Q_*([r,\infty))=0$。可积密度 $g$ 在 $(l,r)$ 上几乎处处非负。令 $s$ 为本质上端点，即 $w\le s$ 几乎处处成立，并且每个 $x<s$ 都有 $Q_*((x,\infty))>0$。上射线质量为零蕴含 $s\le r$。铰链差的绝对值随 $w$ 连续且单调不减。因此即使 $s$ 没有原子，该差的本质上确界也等于在 $s$ 处的值。
$$
M_q(t)=|\min(s,t)-\min(s,q)|.
$$

当 $\rho>0$ 时，阈值 $q\in[l,r]$ 在倒数加权预算为 $\rho$ 的所有带号可积扰动下保持为最小点，当且仅当
$$
s\le l\qquad\text{或}\qquad
\left(q\ge s\ \text{且}\ \rho\le\int_{\{s\}}\frac{g(w)}{w}\,dQ_*(w)\right).
$$


[Lean 等价判据](https://github.com/the-omega-institute/trureturing/blob/6d37c2aaaf979a443cb225c32dcca0782f30186e/D5/S3/Geometry/ProbabilityTransport/ResidualSupportEndpoint.lean#L147)
若 $s\le l$，所有阈值的铰链在载体上均为零。若 $q<s$，取 $q<t<s$。未扰动残差在区间上单调不增，而 $\rho M_q(t)>0$，所需的差值界无法成立。若 $q\ge s>l$，余下的比较只涉及 $t<s$，要求 $R_g(t)/(s-t)\ge\rho$。对 $t<s$，归一化铰链 $(w-t)_+/(s-t)$ 几乎处处以一为上界，且当 $t$ 从左趋近 $s$ 时趋于单点集 $\{s\}$ 的示性函数。区间上的非负性保证每个商均包含端点原子的全部贡献，支配收敛给出取等的极限。这对应止损函数导数中的闭尾一侧。[Rockafellar 与 Uryasev，定理 10 及式 (31)–(32)](https://doi.org/10.1016/S0378-4266(02)00271-6)

在 $[1,3]$ 上，若只有 $s=2$ 处的单位原子，权重为 $4$，则区间内每个 $q\ge2$ 的精确预算均为 $2$。若 $s>l$ 且端点无原子，则无法承受任何正预算。这也涵盖上射线质量为零且 $s=r$ 的情形。预算为零时，上述一般判据化为 $R_g$ 的通常极小性条件。例如 $g=0$ 时，所有阈值都是未扰动残差的最小点，包括低于 $s$ 的阈值。

#### 保持倒数加权积分的扰动

设有限载体 $Q_*$ 集中在 $[c,\infty)$ 上，其中 $0<c\le l$。取可积密度 $g$ 和预算 $\rho\ge0$。要求带号可积误差 $e$ 满足
$$
\int \frac{e(w)}{w}\,dQ_*(w)=0,\qquad
\int \frac{|e(w)|}{w}\,dQ_*(w)\le\rho .
$$
对 $q,t\in[l,r]$，记 $F_{q,t}(w)=(w-q)_+-(w-t)_+$。扰动后 $t$ 相对于 $q$ 的残差差值等于原差值减去 $\int(e(w)/w)F_{q,t}(w)\,dQ_*(w)$。差值减少量的锐界为
$$
\frac{\rho}{2}\left(\operatorname*{ess\,sup}_{Q_*}F_{q,t}
                 -\operatorname*{ess\,inf}_{Q_*}F_{q,t}\right).
$$
零载体时该界取零。因此 $q$ 在每个允许的扰动下保持为最小点，当且仅当 $q$ 与每个竞争阈值之间的原残差差值都至少为相应的锐界。 [Lean 等价判据](https://github.com/the-omega-institute/trureturing/blob/012bccd47c12d641010df5dde85145225eeaef7e/D5/S3/Geometry/ProbabilityTransport/ReciprocalMomentRobustness.lean#L167)

从 $F_{q,t}$ 中减去本质上、下界的中点。由于误差的倒数加权积分为零，配对积分不变，且中心化后的绝对值以上、下界之差的一半为上界。为验证锐性，在本质上界和下界附近各取一个正测度集合，分别采用符号相反的常量密度，使各自的倒数加权大小都为 $\rho/2$。有限载体保证两个密度可积。让所取水平分别趋近上、下界，这些误差能使差值减少量任意接近该界。[陶哲轩，$L^1$ 与 $L^\infty$ 的配对积分讲义](https://terrytao.wordpress.com/2009/01/09/245b-notes-3-lp-spaces/)

若 $Q_*=\delta_a$ 且 $a>0$，守恒条件强制 $e(a)=0$。若 $Q_*=\delta_1+\delta_3$、$q=1$ 且 $t=2$，铰链差依次取值 $0$ 和 $1$。令 $e(1)=-\rho/2$、$e(3)=3\rho/2$，倒数加权积分为零，差值恰好减少 $\rho/2$。若 $F_{q,t}$ 几乎处处为常量，则每个满足守恒的误差对差值的影响均为零。这里守恒的是按 $1/w$ 加权的量。若要求 $\int e(w)\,dQ_*(w)$ 守恒，则需另行确定比较式。

#### 保持未加权总质量的扰动

设非零有限载体 $Q_*$ 集中在 $[c,\infty)$ 上，其中 $0<c\le l$。给定可积密度 $g$、候选最小点 $q\in[l,r]$ 和正的倒数加权误差预算 $\rho$。要求每个带号可积误差 $e$ 满足 $\int e(w)\,dQ_*(w)=0$ 和 $\int |e(w)/w|\,dQ_*(w)\le\rho$。对竞争阈值 $t$，记 $F=F_{q,t}$ 为上文的带号铰链差，记 $D=R_g(t)-R_g(q)$。$q$ 在每个允许的扰动下保持为最小点，当且仅当对每个 $t\in[l,r]$，$D\ge0$ 且
$$
\operatorname*{ess\,sup}_{Q_*}\frac{F(w)-D/\rho}{w}
\;\le\;
\operatorname*{ess\,inf}_{Q_*}\frac{F(w)+D/\rho}{w}.
$$

这个不等式等价于存在一个实数 $\lambda$，使 $|F(w)-\lambda w|\le D/\rho$ 在载体上几乎处处成立。从铰链差中减去 $\lambda w$ 后，它与 $e(w)/w$ 的配对积分不变，因为附加项的积分为 $\lambda\int e\,dQ_*=0$。于是统一界给出差值减少量至多为 $D$。 [Lean 等价判据](https://github.com/the-omega-institute/trureturing/blob/8acd90c7a9f10a610677a238ab11a56c6da5c05a/D5/S3/Geometry/ProbabilityTransport/OrdinaryMassRobustness.lean#L249)

若该不等式失败，在右边的本质下确界和左边的本质上确界之间取 $\lambda$。在某个正测度集合上，$(F-\lambda w)/w$ 严格大于 $D/(\rho w)$。在另一个正测度集合上，它严格小于 $-D/(\rho w)$。分别在两个集合上取正、负常量误差，使未加权质量的绝对值相等。这样，差值减少量严格大于倒数加权代价乘以 $D/\rho$，将误差缩放到预算 $\rho$ 后即可超过原差值。若 $D$ 为负，零误差已足以使判据失败。[陶哲轩，$L^1$ 与 $L^\infty$ 的配对积分讲义](https://terrytao.wordpress.com/2009/01/09/245b-notes-3-lp-spaces/)

若 $Q_*=\delta_1+\delta_3$、$q=1$ 且 $t=2$，两个原子处的铰链差分别为 $0$ 和 $1$。由未加权质量守恒可写 $e(1)=-a$ 和 $e(3)=a$。倒数加权代价为 $4|a|/3$，差值减少量为 $a/3$，所以其锐界为 $\rho/4$。零载体时残差恒为零。预算为零时，判据化为区间上的通常极小性条件。

#### 有界载体上的六端点判据

若有限载体还集中在 $[c,s]$ 上，记其拓扑支撑为 $K$。固定候选阈值 $q$ 和竞争阈值 $t$，以两者中较小和较大的值作切点，用三个闭区间覆盖 $K$。每个与 $K$ 相交的区间各保留交集的最小值和最大值，得到至多六个点组成的集合 $E$。空交集不产生端点，重复端点只取一次。这里取的是支撑上的端点，所以允许端点没有原子，也允许两端点之间存在空隙。

对这个固定的 $t$，设 $d=D/\rho$，其中 $\rho>0$。零未加权总质量的误差至多将该残差差值减少 $D$，当且仅当 $D\ge0$ 且对所有 $x,y\in E$ 都有
$$
|yF(x)-xF(y)|\le d(x+y).
$$
对给定斜率 $\lambda$，$F(w)-\lambda w$ 在每个区间上是仿射函数，其绝对值在中间至多为两个端点值中的较大者。连续不等式几乎处处成立，当且仅当它在 $K$ 上成立。于是检验斜率只需同时满足各端点给出的区间 $[(F(x)-d)/x,(F(x)+d)/x]$。每个下端点不大于每个上端点，恰好等价于上式。 [六端点判据的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/fc28e71cd4deaf0cc56fa2a2d6f6348ebb3d7cf3/D5/S3/Geometry/ProbabilityTransport/MassRobustnessEndpoints.lean#L200)

例如 $q=1,t=2$ 时，支撑 $\{1,3\}$ 所需的最小容差是 $1/4$，支撑 $\{1,2,3\}$ 则是 $1/3$，后者由点对 $(1,2)$ 给出。只知道整个支撑的两个外端点不足以决定最小容差。稳健极小性仍须在原闭区间内对每个 $t$ 检验这个条件。

#### 有限支撑载体上的竞争阈值

若载体几乎处处落在有限集 $S$ 中，竞争阈值本身也可缩减到有限集。取 $T=\{l,r\}\cup(S\cap(l,r))$。对任意可积带号密度，$q\in[l,r]$ 在整个区间上给出最小值，当且仅当它的残差值不大于 $T$ 中各阈值的残差值。对每个允许的扰动使用同一集合 $T$，因为它只取决于载体和区间。 [有限竞争阈值的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/de539132c8a0e59461c5bdcc3fd8712cd88a1b46/D5/S3/Geometry/ProbabilityTransport/FiniteCompetitorGrid.lean#L49)

在 $T$ 的两个相邻点之间，载体上的每个时间值都落在该段之外或端点上。因而截断线性核在整段上是仿射函数，残差值就是两个端点残差值的凸组合。与上一节结合后，只需对 $T$ 中的竞争阈值逐个使用六端点判据。

内部支撑点可能决定结果。取 $Q_*=\delta_2+\delta_3$、区间 $[1,3]$，并令两个原子处的密度分别为 $4$ 和 $-3$。残差在 $1$ 和 $3$ 处都为零，在 $2$ 处为 $-1$。仅比较区间两端会误判 $q=1$。

#### 同时守恒两个矩时的三点判据

设载体为 $Q_*=\sum_{x\in S}m_x\delta_x$，其中 $S$ 是有限正时间集合且 $m_x>0$，并同时要求误差守恒未加权质量与倒数矩，令 $u_x=m_x e(x)/x$，可由 $e(x)=xu_x/m_x$ 恢复误差。两条条件分别给出 $\sum_{x\in S}xu_x=0$ 和 $\sum_{x\in S}u_x=0$，预算为 $\sum_{x\in S}|u_x|\le\rho$。固定一对阈值，并沿用其铰链差 $F$。最大残差损失是 $\rho$ 乘以下式在 $S$ 中所有 $x<y<z$ 上的最大值，最大值计算中也纳入零。
$$
\frac12\left|F(y)-\frac{(z-y)F(x)+(y-x)F(z)}{z-x}\right|.
$$
给定容差 $d$，每个时间对仿射拟合系数 $(a,b)$ 施加带状约束 $|F(x)-a-bx|\le d$。在三个点上，把两端点连线平移中间误差的一半，便达到最小容差。系数平面中的 Helly 定理将所有三点拟合合并为一个全局拟合。扣除仿射项不改变配对。达到最大值的三点可取带号权重正比于 $(z-y,-(z-x),y-x)$，两矩同时消去。按预算缩放并选取符号即可取到锐界。少于三个支撑点时最大损失为零。 [Helly (1930)](https://doi.org/10.1007/bf01696777) · [两矩锐界的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/26f47f5db1c8e85b6dfe10be80532f01fcefc048/D5/S3/Geometry/ProbabilityTransport/JointMomentTripleLoss.lean#L262)

对有限个位于正时间的正质量原子，令基准倒数坐标为 $h_x=m_xg(x)/x$，扰动坐标仍为 $u_x=m_xe(x)/x$。非负约束是在每个位置有 $h_x+u_x\ge0$。对预算 $\rho\ge0$，所有满足预算和两个零矩的带号扰动都保持非负，当且仅当每个位置满足 $h_x\ge\rho k_x$。其中 $k_x$ 是位置 $x$ 的最大归一化减量。载体不足三个点时，所有 $k_x$ 均为零。内点的系数为 $1/2$。极端位置的系数为其余各点的跨度除以全跨度，再乘 $1/2$。 [自动保持非负的 Lean 判据](https://github.com/the-omega-institute/trureturing/blob/8442fd47809a63c423f2c7c3c4f69810dc3adcc5/D5/S3/Geometry/ProbabilityTransport/JointPositivityRadius.lean#L288)

位置 $x$ 的减量等于扰动与该位置负指示函数的配对。任取载体中的三点 $a<x<b$，该三点组给出半偏差 $1/2$。在最小位置，端点插值权重的单调性使第二小和最大位置给出最大系数。在最大位置采用最小和第二大位置。取位置 $(1,2,3)$ 与基准倒数坐标 $(1/5,1/2,1/4)$，三个系数是 $(1/4,1/2,1/4)$，自动保持非负的精确预算为 $4/5$。预算为一时，带号向量 $(-1/4,1/2,-1/4)$ 守住两个矩，但会使第一个坐标为负。超出自动保持非负的范围时，优化须纳入每个 $u_x$ 的下界。

对支撑在 $[c,s]$ 上的一般有限载体，其中 $c>0$，取可积带号密度 $u$，以 $e(w)=wu(w)$ 恢复误差。两个约束是 $\int u\,dQ_*=\int wu\,dQ_*=0$，预算为 $\int|u|\,dQ_*\le\rho$。取连续读出 $F$ 及支撑中任意三个依次递增的点，记上方插值偏差公式的值为 $\Delta$，其中已含系数 $1/2$。若 $0\le d<\Delta$ 且 $\rho>0$，就存在误差使 $\int uF\,dQ_*>\rho d$。 [严格下界的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/b625a7aa9fa4750cc0715791de9ad3849451de89/D5/S3/Geometry/ProbabilityTransport/JointMomentLocalization.lean#L227)

分别取三个点的正质量小邻域，将其指示函数归一化到积分为一。记三个局部时间均值为 $a<b<k$。将系数向量 $(k-b,-(k-a),b-a)$ 乘以 $\rho/[2(k-a)]$，用所得系数组合三个归一化指示函数。系数的总和与按时间均值加权的总和均为零。缩放后系数绝对值之和为 $\rho$，从而控制密度绝对值的积分。邻域缩小时，时间均值和读出均值都趋向对应的点值。整体符号取为使配对非负的一侧，邻域充分小时严格不等式成立。

取 $[1,3]$ 上的 Lebesgue 测度与 $F(w)=|w-2|$，三点 $5/4,2,11/4$ 给出 $\Delta=3/8$。预算为一时，存在带号误差使配对超过 $1/4$。对每个 $0\le d<\Delta$，上述构造都给出严格大于 $\rho d$ 的配对。

对实线上一般有限测度 $Q_*$，设基准密度 $h$ 可积且几乎处处非负。若支撑包含 $x<y<z$，且 $Q_*(\{y\})=0$，则对每个 $\rho>0$，存在带号密度 $u$，使 $u$ 与 $wu$ 可积，$\int u\,dQ_*=\int wu\,dQ_*=0$ 且 $\int|u|\,dQ_*\le\rho$，同时 $h+u$ 在一个正测度集上为负。在正时间上取 $h=g/w$、$e=wu$，两个零积分分别表示倒数矩与未加权质量守恒，且 $g+e=w(h+u)$ 与 $h+u$ 同号。 [不能自动保持非负的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/e565f342913af09cd1463112d52e2b41f266b683/D5/S3/Geometry/ProbabilityTransport/JointAtomlessPositivity.lean#L39)

取 $y$ 的一个不含 $x,z$ 的球邻域，使 $h$ 在其中的积分小于 $\rho/4$。球邻域缩至零测单点，而 $h$ 可积，故可这样选取。取连续帐篷函数 $F$，使其在 $y$ 处等于 $-1$、在球外等于零、取值在 $[-1,0]$。此时该三点组的半偏差为 $1/2$。对 $d=1/4$ 使用严格配对构造，得到 $\int uF\,dQ_*>\rho/4$。若 $h+u$ 几乎处处非负，则几乎处处有 $uF\le h|F|$，配对至多为球上 $h$ 的积分。

对限制在 $[1,3]$ 上的 Lebesgue 测度取 $h=1$，支撑点 $5/4,2,11/4$ 满足上述条件。只有预算为零时，每个双矩扰动都保持非负，因为绝对值积分为零迫使 $u$ 几乎处处为零。在施加非负约束后求最大残差损失仍需另外求解。

对实线上支撑无限的有限测度 $Q_*$，任取可积且几乎处处非负的基准密度 $h$，自动保持非负的预算为零。对每个 $\rho>0$，存在带号密度 $u$，使 $u$ 与 $wu$ 可积，$\int u\,dQ_*=\int wu\,dQ_*=0$ 且 $\int|u|\,dQ_*\le\rho$，同时 $h+u$ 在一个正 $Q_*$ 测度集上为负。 [无限支撑情形的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/a509ce9740e0ce81a719ff9010664df2c96b5c4e/D5/S3/Geometry/ProbabilityTransport/JointInfiniteSupportPositivity.lean#L78)

选取依次递增的 $N+2$ 个支撑点，使 $N\rho/4>\int h\,dQ_*$。取所选的两端点为锚，在其余 $N$ 个点周围取两两不交的球，且每个球都避开两锚。各球上的基准积分之和至多为 $\int h\,dQ_*$，故至少有一个球的基准积分低于 $\rho/4$。在该球上取负帐篷函数，严格配对下界就超过非负性所允许的上界。纯原子测度也适用。例如给每个正整数 $n$ 赋质量 $2^{-n}$，并取 $h=1$。所有正整数点都有正质量，破坏非负性所需的绝对值积分代价下确界为零。预算为零时，扰动几乎处处为零。

同一个三点检验也给出全局上界。固定连续读出 $F$、有限载体和正预算 $\rho$。对 $d\ge0$，所有可行配对都至多为 $\rho d$，当且仅当支撑中每个有序三点组的上式半偏差都至多为 $d$。若有三点组违反条件，其邻域构造给出严格下界。上界方向取两个不同的支撑点，将仿射系数限制在一个紧平行四边形内。任取有限族闭拟合带，加入这两个点后应用有限拟合，得到该有限族与平行四边形的交点。由紧性可得一个在整个支撑上绝对残差至多为 $d$ 的仿射函数。两个矩约束保证扣掉该函数不改变配对。支撑至多一个点时可以精确拟合。 [全局判据的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/fecb3211cedd48ef737de4a4db4eb4df98f814d5/D5/S3/Geometry/ProbabilityTransport/JointGlobalFit.lean#L82)

在紧支撑载体上，读出的连续性保证三点偏差有界。配对上确界等于 $\rho$ 乘以所有三点半偏差与零的上确界。只要带号密度及其与时间、读出的乘积可积，这个统一阈值判据也适用于无界支撑。对正时间上的倒数坐标误差，取 $u=e/w$ 并要求这两个乘积可积。该判据针对固定读出，例如两个固定阈值对应的铰链函数之差。精确取到与 $g+e\ge0$ 约束仍各有额外条件。

若带号密度 $u$ 满足两个零矩 $\int u\,dQ_*=\int wu\,dQ_*=0$ 与预算 $\int|u|\,dQ_*\le\rho$，给定仿射上界后可判定何时取等。设 $u$、$wu$ 和 $uF$ 均可积。设 $R(w)=F(w)-a-bw$ 几乎处处满足 $|R(w)|\le d$，其中 $d>0$。两个矩约束给出 $\int uF\,dQ_*=\int uR\,dQ_*$。配对等于 $\rho d$ 当且仅当 $\int|u|\,dQ_*=\rho$，且几乎处处在 $u>0$ 时有 $R=d$，在 $u<0$ 时有 $R=-d$。这是因为 $d|u|-uR$ 非负，取等时它的积分必为零。 [取等判据的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/c10331d17b235b6bdfaa8cb75a67b4496db98943/D5/S3/Geometry/ProbabilityTransport/JointMomentAttainment.lean#L20)

对 $[1,3]$ 上的 Lebesgue 测度与 $F(w)=|w-2|$，常数拟合 $1/2$ 给出上界 $\rho/2$。支撑三点 $1,2,3$ 的一半插值偏差恰为 $1/2$，故严格下界的构造可逼近这个值。余项 $|w-2|-1/2$ 的两个取等水平集为 $\{1,3\}$ 与 $\{2\}$，均为零测集。取等会迫使 $u$ 几乎处处为零，与用满正预算矛盾。因此当 $\rho>0$ 时，上确界为 $\rho/2$，任何带号密度都无法取到。 [严格下界的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/b625a7aa9fa4750cc0715791de9ad3849451de89/D5/S3/Geometry/ProbabilityTransport/JointMomentLocalization.lean#L227)

预算为正时，取等条件可等价地写成均值条件。水平集 $R=d$ 和 $R=-d$ 各自须能承载一个非负、积分为一且时间乘积可积的密度，两个密度的时间均值须相同。由零总量和用满预算可知，取等密度 $u$ 的正负部分各自积分为 $\rho/2$。分别除以 $\rho/2$ 即得所需的单位密度。反过来，将两个单位密度作差后乘以 $\rho/2$，所得密度的两个矩均为零，且配对达到 $\rho d$。 [均值匹配判据的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/f8ea79b99c8d100952b3fbbcc1d237ba5f5bffd6/D5/S3/Geometry/ProbabilityTransport/JointContactMean.lean#L56)

设基准密度 $h$ 几乎处处非负。要求 $h+u\ge0$ 几乎处处成立时，要在时间均值匹配的基础上取到 $\rho d$，还须让负接触水平的单位密度 $n$ 满足 $(\rho/2)n\le h$ 几乎处处成立。取等扰动用满预算，且 $u$ 的负部不能超过 $h$。反过来，若接触水平上的单位密度 $p,n$ 具有共同均值并满足这个上限，则取 $u=(\rho/2)(p-n)$ 可同时守住两个矩与 $h+u\ge0$。绝对余项界、正预算、正容差和接触密度的可积条件仍适用。 [含基准上限的 Lean 判据](https://github.com/the-omega-institute/trureturing/blob/271a732ca61f67952c7ffcb7e489c4dd5317d536/D5/S3/Geometry/ProbabilityTransport/JointCappedContacts.lean#L23)

取 $\{1,3,4,5\}$ 上的计数测度，令 $F$ 在 $3,4$ 处等于 $1$，在 $1,5$ 处等于 $-1$。零仿射拟合给出 $d=1$。在 $1$ 和 $5$ 处分别取基准质量 $9/10$、$1/10$，其余两点取零。只看接触水平，两边都能实现均值 $3$。施加基准上限后，正接触水平的均值至少为 $3$，所以要移走总质量 $\rho/2$，至少须从 $5$ 处移走 $\rho/4$。该处仅有 $1/10$，故取等要求 $\rho\le2/5$。对不超过 $2/5$ 的每个正预算，从 $1,5$ 各移走 $\rho/4$，一并加到 $3$ 即可。对 $2/5<\rho\le2$，负接触水平的总质量仍足以提供 $\rho/2$，但可行时间均值与正接触水平的可行均值无交集。

对依次递增的四点 $a<b<c<d$，在端点给定基准容量 $A,D\ge0$，两内点的基准为零，读出取 $(-1,1,1,-1)$。在非负预算 $\rho$ 下，满足非负约束的最大配对可取到，其值为
$$
2\min\left(\frac{\rho}{2},\,A+D,\,\frac{(d-a)D}{b-a},\,\frac{(d-a)A}{d-c}\right).
$$
扰动在 $b,c$ 加入非负质量。未加权质量与一阶矩守恒迫使 $a,d$ 两端都移出非负质量，其总量 $M$ 等于加入的质量。记从 $d$ 移出的质量为 $y$，则内点的时间均值要求
$$
\frac{(b-a)M}{d-a}\le y\le\frac{(c-a)M}{d-a}.
$$
两端容量另要求 $M-A\le y\le D$。两区间相交当且仅当 $M\le A+D$、$(b-a)M\le(d-a)D$、$(d-c)M\le(d-a)A$。交点给出两端移出量 $M-y,y$，也确定在 $b,c$ 间总质量与一阶矩相同的非负分配。$M=0$ 时四处的分配量均为零。绝对值代价与配对都等于 $2M$，所以取可行的最大 $M$ 即得上式。上面的四点例子的最大配对为 $\min(\rho,2/5)$，也覆盖超出带号取等范围的预算。 [四点锐界可取到的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/d01c2c4daa602ebfcd8dcb47fe4b5a5116d5bdf5/D5/S3/Geometry/ProbabilityTransport/JointFourSiteLoss.lean#L79)

取 $[1,5]$ 上的 Lebesgue 测度。令连续读出在 $[1,2]$ 上为 $+1$，在 $[3,4]$ 上为 $-1$，在 $[2,3]$ 和 $[4,5]$ 上线性连接，并在 $5$ 处取 $+1$。零仿射拟合将配对界在 $\rho$ 以内。三点 $(2,3,5)$ 的一半插值偏差等于 $1$，严格下界的构造因此可逼近 $\rho$。两个取等水平集都有正质量。水平集 $+1$ 等于 $[1,2]\cup\{5\}$，由于单点零测，它所承载的单位密度的时间均值至多为 $2$。水平集 $-1$ 等于 $[3,4]$，其时间均值至少为 $3$。两个水平集无法给出相同的均值，因而锐上界无法取到。

#### 有限支撑上带容量约束的损失线性规划

设站点 $t_1<\cdots<t_n$ 互异，基准质量为 $h_i\ge0$，实数读出为 $F_i$。在有限载体上取各站点的实际质量变化 $u_i$，输入若为密度则乘入载体在该点的质量。要求 $\sum_i u_i=\sum_i t_i u_i=0$、$h_i+u_i\ge0$，且绝对值代价 $\sum_i|u_i|\le\rho$。对每个 $i<j<k$，取三点转移 $v$，其在这三点的分量依次为
$$
\left(-\frac{t_k-t_j}{t_k-t_i},\ 1,\ -\frac{t_j-t_i}{t_k-t_i}\right),
$$
其余分量为零，并纳入反向转移 $-v$。给各带方向的转移分配非负系数 $\lambda_v$。可达到的配对值恰为下列约束下 $\sum_v\lambda_v\sum_i F_i v_i$ 的取值
$$
2\sum_v\lambda_v\le\rho,\qquad
\sum_v\lambda_v\max(0,-v_i)\le h_i\quad\text{对每个 }i.
$$
当 $\rho<0$ 时，两侧的可行域均为空。预算非负时，系数的可行域非空且紧，线性规划取到最大值。在预算非负的范围内，若站点不足三个或预算为零，唯一可达的配对值为零。

满足两矩条件的非零极小支撑方向恰占三个站点。两个互异站点迫使两处变化都为零，任意三个站点都允许上面的方向。中间分量决定方向和尺度。将可行扰动分解为极小支撑方向，使各项的非零分量与原扰动同号。绝对值代价和每个站点的移出量分别等于各项对应读数的和。反过来，任意可行系数组合的带号和保持两矩，三角不等式和站点容量保证可行。此结论适用于互异实数站点构成的有限支撑。 [同号分解，定理 3](https://arxiv.org/pdf/1512.00267v2) · [有限线性规划等价的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/7fa79531ac55d68b13c3e4d8742fb368b8806deb/D5/S3/Geometry/ProbabilityTransport/JointCircuitPacking.lean#L354)

取时间 $(0,1,2,3)$、基准质量 $(1,0,0,1)$、读出 $(-1,1,1,-1)$ 和预算 $4$。用三点 $(0,1,3)$ 与 $(0,2,3)$ 分别向站点 $1,2$ 加入一单位质量。两组重心权重使两端各移出一单位，配对达到预算上界 $4$。可行的单个转移要获得正配对，必须从两端移出并在一个内点加入。它至少在一端消耗系数的 $2/3$，因此系数至多为 $3/2$，配对至多为 $3$。

#### 最大值的仿射证书

对有限族时间 $t_i$、读出 $F_i$、基准质量 $h_i\ge0$ 和预算 $\rho\ge0$，带容量约束的最大配对也等于下列可取到的最小值
$$
\min_{a,b\in\mathbb R,\ \lambda\ge0,\ g_i\le\lambda\ \forall i}
\left(\lambda\rho+\sum_i h_i\max(0,-g_i-\lambda)\right),
\qquad g_i=F_i-a-bt_i.
$$
两矩守恒给出 $\sum_i F_i u_i=\sum_i g_i u_i$。在加入质量的坐标，$g_i\le\lambda$ 将配对贡献界在 $\lambda|u_i|$ 以内。在移出质量的坐标，由 $-u_i\le h_i$，配对贡献至多为 $\lambda|u_i|+h_i\max(0,-g_i-\lambda)$。因此每组可行的证书参数都给出一个上界。

为取到此界，把 $u_i$ 写成 $p_i-n_i$，其中 $p_i,n_i\ge0$、$n_i\le h_i$，且 $\sum_i(p_i+n_i)\le\rho$。取正负部即可表示每个可行扰动，任一可行拆分的差也满足绝对值代价约束。应用有限线性规划对偶，两矩的乘子 $a,b$ 可取任意实数，预算乘子 $\lambda$ 和各坐标的移出容量乘子 $z_i$ 都非负。加入、移出对应的对偶约束分别为 $g_i\le\lambda$ 和 $z_i\ge-g_i-\lambda$。由 $h_i\ge0$，取允许的最小乘子 $z_i=\max(0,-g_i-\lambda)$ 即得上式。此推导允许重复时间，容量仍逐个带标签的坐标施加。 [有限线性规划强对偶](https://arxiv.org/pdf/2409.08119v3) · [Lean 等值与取到定理](https://github.com/the-omega-institute/trureturing/blob/084bc29764b5dc12042c0be48b4d825e38e4c6a4/D5/S3/Geometry/ProbabilityTransport/JointCappedDual.lean#L219)

在时间 $(1,3,4,5)$ 的非对称算例中，证书 $(a,b,\lambda)=(0,0,1)$ 给出 $\rho$。取仿射函数 $t-2$ 和 $\lambda=0$，残差为 $(0,0,-1,-4)$，证书值为 $4/10=2/5$。对任意非负预算，四点计算得到的可行配对 $\min(\rho,2/5)$ 都等于较小的上界。

#### 固定斜率下的最优截点

对非空有限族固定斜率 $b$，置 $r_i=F_i-bt_i$、$R=\max_i r_i$、$d_i=R-r_i$，并记 $M=\rho/2$。非负截点 $\tau$ 给出截距 $a=R-\tau/2$ 和预算乘子 $\lambda=\tau/2$，相应的证书值为
$$
H_b(\tau)=M\tau+\sum_i h_i\max(0,d_i-\tau).
$$
给定此斜率下任意可行的截距与乘子，取 $\tau=\max(0,R-a+\lambda)$。由 $R\le a+\lambda$ 得 $\tau\le2\lambda$，且 $d_i-\tau\le a-\lambda-r_i$。所以按截点构造的证书值至多为原证书值。

截点在固定斜率下使证书值最小，当且仅当
$$
\sum_{d_i>\tau}h_i\le M,\qquad
\tau=0\quad\text{或}\quad M\le\sum_{d_i\ge\tau}h_i.
$$
函数 $H_b$ 的左、右斜率分别是 $M-\sum_{d_i\ge\tau}h_i$ 与 $M-\sum_{d_i>\tau}h_i$，在零截点只需检验右斜率。这一判据覆盖并列差值、零权重和零预算。代价连续且越过 $\max_i d_i$ 后不递减，因此在 $[0,\max_i d_i]$ 上存在最小值。再对斜率与合格截点取最小，便得到可取到的带容量两矩最大配对。 [截点判据与最小值取到的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/ba56bd9292e268d1882648d9de9f0c9c244abee0/D5/S3/Geometry/ProbabilityTransport/JointCappedCutoff.lean#L300)

取差值 $(0,2,5)$、权重 $(7,3,1)$ 和 $M=2$。严格大于 $2$ 的差值权重为 $1$，大于等于 $2$ 的权重为 $4$。截点小于 $2$ 时，严格更大的差值权重至少为 $4$。截点大于 $2$ 时，大于等于截点的差值权重至多为 $1$。所以唯一截点为 $2$，代价为 $7$。

#### 消去未加权总质量的倒数加权代价

设非零有限测度 $Q_*$ 集中在 $[c,\infty)$ 上，其中 $c>0$。可积密度 $e$ 的未加权总质量记为 $a=\int e\,dQ_*$。它到总质量为零的可积密度的倒数加权距离定义为
$$
\inf_{\substack{h\text{ 可积}\\ \int h\,dQ_*=0}}
\int \frac{|e(w)-h(w)|}{w}\,dQ_*(w).
$$
若本质上端点为有限的 $s$，该下确界为 $|a|/s$。若每条上尾开射线均有正质量，下确界为零。 [距离公式的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/dc30e3bb9e2f50fb15f9627b757937f02c203d02/D5/S3/Geometry/ProbabilityTransport/ReciprocalMassDistance.lean#L282)

在有限端点情形，修正项 $u=e-h$ 满足 $\int u\,dQ_*=a$，并且
$$
|a|\le\int |u(w)|\,dQ_*(w)\le s\int\frac{|u(w)|}{w}\,dQ_*(w).
$$
对任意 $0<x<s$，在 $(x,\infty)$ 上取常量并归一化到总质量 $a$，其倒数加权代价至多为 $|a|/x$。让 $x$ 增至 $s$ 即得有限端点结果。无界情形可令 $x$ 任意大。若 $a=0$，取 $h=e$。当 $a\ne0$ 且 $s$ 有限时，第二个不等式取等要求 $u$ 在 $s$ 以下几乎处处为零，因而必须在 $s$ 有原子。若有该原子，在该处归一化常量修正即可达到下确界。若载体无界且 $a\ne0$，下确界零无法取到，因为零倒数加权范数迫使 $u$ 几乎处处为零。

对于无界载体，固定一个可积的基准密度和闭区间 $[l,r]$，其中 $c\le l$，并在该区间内比较 $q$ 与 $t$。该逼近可以保持正预算 $\rho$。若 $e$ 的倒数加权范数至多为 $\rho$，先用范数不超过 $\delta>0$ 的尾部修正消去其总质量，再将所得误差乘以 $\rho/(\rho+\delta)$。新的误差总质量为零，仍在预算内，且与 $e$ 的倒数加权距离至多为 $2\delta$。每个残差差值的变化至多为此距离乘以 $|t-q|$。所以对每个候选阈值，保持未加权总质量的稳定性判据与允许任意带号误差时的判据相同。 [稳健性等价的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/dc30e3bb9e2f50fb15f9627b757937f02c203d02/D5/S3/Geometry/ProbabilityTransport/ReciprocalMassDistance.lean#L220)

#### 保留原始读出的有限近似

设有限测度 $\mu$ 集中在由正时间组成的可测集合 $S$ 上，且读出 $F$ 可测并在 $\mu$ 下可积。取 $N\ge1$ 个时间格，端点为 $a q^{2i}$，其中 $a>0$、$q\ge1$。再取 $M\ge1$ 个读出格，端点为 $b+j\eta$，格宽为 $\eta$。端点严格递增时，内部端点归入从该点开始的格，两侧外端点均纳入。端点重合时，单点窗口归入最后一格。读出格宽为负时，读出窗口为空。记 $A$ 为 $S$ 中时间和读出均落在各自窗口内的点集。

在每个占用的格对中选取一个代表时间。把 $A$ 中的点映到同格代表，窗外交给同一个固定时间 $v\in S$。所得可测映射 $Q$ 给出 $\mu$ 与其像测度 $Q_\#\mu$ 的图耦合。每个像站点的读出沿用其原始 $F$ 值。假设任意两个占用格对的时间编号严格递增时，读出编号都沿同一个方向排序。$F$ 在 $A$ 上单调不减或单调不增时都满足此条件。若读出编号随时间格不增，就将读出格反向编号，使其在不同时间格间不减。两项编号之和因此能区分所有占用格对，且介于零与 $N+M-2$ 之间。中央代表至多 $N+M-1$ 个，计入窗外固定时间后至多 $N+M$ 个站点。

同一时间格内，较小时间与较大时间之比至少为 $q^{-2}$。同一读出格内，读出差的绝对值至多为 $\eta$。于是同一个耦合给出
$$
C_0=\Delta\big[(1-q^{-2})\mu(A)+\int_{A^c}\frac{|w-v|}{\max(w,v)}\,d\mu(w)\big],\qquad
D_0=\Delta\left[\eta\mu(A)+\int_{A^c}|F(w)-F(v)|\,d\mu(w)\right].
$$
在固定正容差 $\epsilon$ 下，齐次存活约束的读出最优值误差至多为 $D_0+\dfrac{C_0}{\epsilon+C_0}\max(M_{\mathrm{read}}-D_0,0)$。在前面的同容差比较中先把 $D$ 增至 $D_0$，将结果改写成 $D_0+\frac{C}{\epsilon+C}\bigl(M_{\mathrm{read}}-D_0\bigr)$，再用 $C\le C_0$ 控制第二项的正部。[原始站点上的有限图耦合](lean:D5/S3/Geometry/ProbabilityTransport/OrderedJointQuantization.exists_geometric_graph)

取时间格 $[1,4)$、$[4,16]$，读出格 $[0,1)$、$[1,2]$。给允许时间 $1,3,16,32$ 分配单位质量，取 $F(w)=\min(2,(w-1)/2)$。前三个时间的读出分别为 $0,1,2$，占用的格对为 $(0,0),(0,1),(1,1)$。要求这三个时间各自留在原格对的映射至少使用三个站点。窗外固定时间取 $3$ 时，三个中央原子留在原位，时间 $32$ 的原子移到 $3$。相对时间成本的积分为 $29/32$，绝对读出成本的积分为 $1$。三个站点的下界适用于保留格对的映射。仍需沿实际加权测度族估计站点预算和两项误差，使之达到所需精度。

#### 单站点映射在严格尾部的读出失真

沿用[对数阻尼高度的恢复](#ou-rh-log-ordinate-recovery)中的参考高度律 $P_0$。固定 $s>2$，设 $S$ 是 $P_0$ 下几乎处处允许的高度集合。把严格尾部 $u>H$ 映到一个站点，读出值取 $r$ 时，尾部代价为 $A_s(H,r)=\int_{u>H}|F_s(u)-r|\,dP_0(u)$。积分沿用 $P_0$ 的原权重。记 $W_s(H)=\int_{u>H}F_s(u)\,dP_0(u)$，$E_s(H)=5(\log H)^{1-s}/(\pi M)$，其中 $M$ 是上文的配对 Li 归一化常数。

::: {.theorem #thm-ou-rh-strict-tail-anchor title="严格参考尾部的单站点绝对读出代价" lean="D5/S3/Weil/ZetaTail/TailAnchorDistortion.referenceLaw_tail_anchor_bounds"}
对所有充分大的 $H$，每个实数 $r$ 都满足 $A_s(H,r)\ge W_s(H)-E_s(H)$。存在允许高度 $v\in S\cap(H,4H]$，使 $A_s(H,F_s(v))\le W_s(H)+E_s(H)$。
:::

::: proof
严格尾质量 $m(H)=P_0((H,\infty))$ 满足 $m(4H)/m(H)\to1/4$。故 $H$ 充分大时，至少一半尾质量落在 $(H,4H]$。读出在该尾部递增。置 $b=F_s(4H)$，将相对 $r$ 的绝对偏差与超额 $(F_s-b)_+$ 比较。若 $r\le b$，绝对偏差逐点不小于超额。若 $r>b$，两者之差在 $F_s\le b$ 处至少为 $r-b$，其余各处至少为 $-(r-b)$。积分并应用半质量界，得到 $A_s(H,r)\ge W_s(H)-b\,m(H)$。带 $(H,4H]$ 的质量为正，因此与 $S$ 相交。所选高度的读出落在 $[0,b]$，三角不等式给出 $A_s(H,F_s(v))\le W_s(H)+b\,m(H)$。对充分大的 $H$，严格尾质量展开给出 $m(H)\le(5/4)\log H/(\pi M H)$。由 $F_s(4H)\le4H/(\log H)^s$，乘积 $b\,m(H)$ 至多为 $E_s(H)$。
:::

令 $d_s(H)$ 为允许站点 $v\in S$ 上 $A_s(H,F_s(v))$ 的下确界，低于高高度范围时沿用 $F_s$ 的延拓。结合上述界与[严格尾矩展开](#thm-ou-rh-log-tail-two-terms)，得
$$
d_s(H)=\frac{(\log H)^{2-s}}{\pi M(s-2)}+O\big((\log H)^{1-s}\big).
$$
记 $L=\log(1/\epsilon)$。若 $H=\epsilon^{-\kappa}$ 且 $\kappa>0$ 固定，则最优代价的量级为 $L^{2-s}$，故该截点下单个尾站点无法把绝对读出失真压至 $o(L^{1-s})$。对任意满足 $H=H(\epsilon)\to\infty$ 的选法，最优单站点代价为 $o(L^{1-s})$ 当且仅当 $\log H/L^{(s-1)/(s-2)}\to\infty$。这是因为主项除以 $L^{1-s}$ 后等于正常数乘以 $\big(\log H/L^{(s-1)/(s-2)}\big)^{-(s-2)}$。上述带内的允许站点可达到同阶上界。估计适用于高度尾部上的正参考测度。联合存活误差、多尾站点和带约束的有符号剖面最优值仍需各自估计。

#### 尾站点数的必要下界

仍固定 $s>2$。对非空有限读出集合 $\Gamma\subset\mathbb R$，记 $n=|\Gamma|$，令 $D_s(H,\Gamma)=\int_{u>H}\min_{r\in\Gamma}|F_s(u)-r|\,dP_0(u)$。逐点选择最近读出使被积函数最小，因此这是尾部使用这些读出所能达到的最小代价。

::: {.theorem #thm-ou-rh-strict-tail-finite-sites title="严格尾部有限读出网格的一致下界" lean="D5/S3/Weil/ZetaTail/TailFiniteSites.referenceLaw_tail_finite_sites_lower"}
存在常数 $C_s>0$，使对所有充分大的 $H$ 和所有非空有限 $\Gamma$，
$$
D_s(H,\Gamma)\ge W_s(H)-C_s n\,(\log H)^{1-s}.
$$
:::

::: proof
对读出 $r$，用 $g_r(u)=(F_s(u)-|F_s(u)-r|)_+$ 表示相对于零读出的正节省量。$r\le0$ 时，$g_r$ 在尾部为零。$r>0$ 时，节省量至多为 $r$，且只有 $F_s(u)>r/2$ 时才可能为正。置 $R=r/2$、$B=\max(H,R)$、$T=\max(H,R(\log B)^s)$。当 $H$ 充分大，由 $(\log u)^s\ge1$，$u>H$ 且 $F_s(u)>R$ 蕴含 $u>R$。因此 $u>B$，进而 $u>R(\log B)^s$，故 $u>T$。严格尾质量界给出 $\int_{u>H}g_r\,dP_0\le r\,m(T)=O(r\log T/T)$。若 $T=H$，用 $R(\log B)^s\le H$ 和 $B\ge H$。否则 $T=R(\log B)^s$，且 $\log T=\log R+s\log\log B\le(1+s)\log B$。两种情形中，节省量均有对 $r$ 一致的上界 $C_s(\log H)^{1-s}$。逐点选择最近读出的节省量至多为各个读出正节省量之和。对该和积分即得所需下界。
:::

置 $a_s=1/(\pi M(s-2))$ 和 $\ell=\log H$。由尾矩展开，$D_s(H,\Gamma)/\ell^{1-s}\ge a_s\ell-C_s n-O(1)$。如果站点预算至少为一且按 $o(\ell)$ 增长，预算内各允许网格的失真下确界渐近于 $a_s\ell^{2-s}$。下界适用于所有网格，前面的单站点构造给出同阶同系数的上界。若 $H=\epsilon^{-\kappa}$ 且 $\kappa>0$ 固定，任何使 $D_s(H,\Gamma)=o((\log(1/\epsilon))^{1-s})$ 的网格都必须满足 $\liminf_{\epsilon\downarrow0}n/\log(1/\epsilon)\ge a_s\kappa/C_s$。

同一估计还可用于更远的尾部。取 $B_s\ge0$ 控制归一化不等式的余项，置
$$
\ell_*=\max\left\{\ell,\ 1+\frac{2(C_s n+B_s)}{a_s}\right\}.
$$
在 $T=\exp(\ell_*)\ge H$ 以上使用同一网格。此时 $C_s n+B_s\le a_s\ell_*/2$，且 $T$ 以下的被积函数非负，故 $D_s(H,\Gamma)\ge(a_s/2)\ell_*^{\,2-s}$。取 $H=\epsilon^{-\kappa}$ 和 $L=\log(1/\epsilon)$，必要条件可加强为 $n/L^{(s-1)/(s-2)}\to\infty$。上述下界除以 $L^{1-s}$ 后，等于正常数乘以 $(\ell_*/L^{(s-1)/(s-2)})^{2-s}$，而定义 $\ell_*$ 的最大值算式中，第二项为 $(2C_s/a_s)n+O(1)$。下一小节给出 $2<s<3$ 时匹配的充分预算。

#### $2<s<3$ 时匹配的站点预算

::: {.theorem #thm-ou-rh-strict-tail-adaptive-sites title="由原始尾部纵坐标组成的自适应网格" lean="D5/S3/Weil/ZetaTail/TailAdaptiveSites.referenceLaw_tail_adaptive_sites_upper"}
固定 $2<s<3$，设允许集合 $S$ 包含 $P_0$ 几乎处处的纵坐标。存在与 $S$ 无关的常数 $K_s>0$。对充分大的 $H$、任意 $Y\ge\log H$ 和 $0<\theta\le1$，存在取值于 $S\cap(H,\infty)$ 中至多 $K_sY/\theta+1$ 个站点的全实线可测映射 $Q$，满足
$$
\int_{u>H}|F_s(u)-F_s(Q(u))|\,dP_0(u)
\le K_s(1+\theta)Y^{2-s}.
$$
:::

$H$ 的阈值可以依赖于 $S$。为使所有站点都是零点纵坐标，可先将 $S$ 与这些纵坐标的集合取交。参考律由这些纵坐标上的点质量加权得到，所以交集仍为全测集。选出的站点都高于正截断点。

::: proof
在对数高度上将带起点 $b_j=2^j\log H$ 逐次加倍，直到第一个终点 $b_N\ge Y$，此时 $b_N\le2Y$。令 $r=(s-1)/2$，把每个带 $(b_j,2b_j]$ 划分成宽度至多 $d_j=\theta(b_j/Y)^r$ 的小区间。小区间左开右闭，即使右端点是原子，它也归入该区间。在每个与 $S$ 相交的小区间选取一个允许的纵坐标。在 $\exp(b_N)$ 以上的严格尾部使用单站点上界给出的锚点。指派在各小区间内为常值，未选到站点的小区间的 $P_0$ 质量为零。外层尾部的锚点误差为 $O_s(Y^{2-s})$。

当 $w\ge s$ 时，$\log F_s(e^w)=w-s\log w$ 的导数介于 $0$ 和 $1$ 之间。在宽度 $d_j\le1$ 的小区间内，读数误差至多为 $(e^{d_j}-1)F_s(u)\le2d_j F_s(u)$。用 $e^{b_j}$ 以上的一阶矩控制整带，得到该带误差为 $O_s(d_jb_j^{2-s})$。由于 $b_j\ge1$，小区间数至多为 $2b_j/d_j$。$b_j/d_j=(Y^r/\theta)b_j^p$ 与 $d_jb_j^{2-s}=(\theta/Y^r)b_j^p$ 使用同一指数 $p=(3-s)/2>0$。对 $b_j^p$ 的有限和为 $O_s(Y^p)$，由此同时得到站点数和误差上界。
:::

取 $H=\epsilon^{-\kappa}$，其中 $\kappa>0$ 固定，并记 $L=\log(1/\epsilon)$。若站点预算 $n$ 满足 $n/L^{(s-1)/(s-2)}\to\infty$，取 $\theta=1$ 及 $Y=n/(2K_s)$。最终有 $Y\ge\log H$ 且 $K_sY+1\le n$。误差除以 $L^{1-s}$ 后至多为 $2K_s(Y/L^{(s-1)/(s-2)})^{2-s}$，因而趋于零。结合更远尾部的下界，这给出了 $2<s<3$ 时绝对读数失真达到目标精度的充要预算条件。下节处理临界指数 $s=3$。联合存活误差和带约束的有符号剖面最优值仍需各自的估计。

#### 临界指数 $s=3$

::: {.theorem #thm-ou-rh-strict-tail-critical-sites title="临界指数的站点预算上界" lean="D5/S3/Weil/ZetaTail/TailCriticalSites.referenceLaw_tail_critical_sites_upper"}
设 $S$ 在 $P_0$ 下有全测度。对充分大的 $H$ 和任意 $Y\ge\log H$，令 $J=\lceil\log_2(Y/\log H)\rceil$。存在可测映射 $Q$，其值至多取遍 $S\cap(H,\infty)$ 中的 $CY(1+J)^2+1$ 个站点，并满足
$$
\int_{u>H}|F_3(u)-F_3(Q(u))|\,dP_0(u)\le C/Y.
$$
常数 $C$ 对 $S,H,Y$ 一致，$H$ 的阈值可依赖 $S$。
:::

与次临界情形一样，若要求所有站点均为原始零点纵坐标，只需将 $S$ 与原始纵坐标集合取交。所得交集在 $P_0$ 下仍有全测度。

::: proof
仍取对数带起点 $b_j=2^j\log H$。前 $J$ 条带的终点是第一个满足 $b_J\ge Y$ 的高度。在第 $j$ 条带取宽度至多 $d_j=b_j/[Y(1+J)]\le1$ 的网格。向上取整后，每条带至多需要 $2Y(1+J)$ 个站点。$\exp(b_j)$ 以上的严格尾部一阶矩为 $O(b_j^{-1})$，而每格内的误差至多为 $2d_jF_3(u)$，所以每条带的积分误差为 $O(1/[Y(1+J)])$。网格左开右闭，代表元从允许集合中选取，$\exp(b_J)$ 以上用一个尾部锚点。锚点误差为 $O(b_J^{-1})$，因而至多为 $O(Y^{-1})$。当 $J=0$ 时，锚点覆盖整个严格尾部。
:::

固定 $\kappa>0$，取 $H=\epsilon^{-\kappa}$、$L=\log(1/\epsilon)$ 和 $q=n/[L^2(\log L)^2]$。若 $q\to\infty$，令 $Y=L^2\min(L,\sqrt q)$。由 $Y\le L^3$ 可知带数为 $O(\log L)$，所需站点数除以 $n$ 为 $O(q^{-1/2})+1/n$。由于 $\min(L,\sqrt q)\to\infty$，失真除以 $L^{-2}$ 后趋于零。要判定这个预算是否必要，需要把多条对数带的误差放在同一站点预算下估计。

#### $s=3$ 时的匹配下界

::: {.theorem #thm-ou-rh-strict-tail-critical-sites-lower title="对数因子的必要性" lean="D5/S3/Weil/ZetaTail/TailCriticalSitesLower.referenceLaw_tail_critical_sites_lower"}
固定 $\kappa,K>0$。存在常数 $c_{\kappa,K}>0$，使得取 $L=\log(1/\epsilon)$ 和 $H=\epsilon^{-\kappa}$ 时，对充分小的 $\epsilon$，任意取值于至多 $K L^2(\log L)^2$ 个严格大于 $H$ 的实数站点的可测映射 $Q$ 都满足下界。

$$
\int_{u>H}|F_3(u)-F_3(Q(u))|\,dP_0(u)\ge c_{\kappa,K}L^{-2}.
$$

这也覆盖所有站点必须为原始纵坐标的情形。
:::

::: proof
记 $M_3(E)=\int_E F_3(u)\,dP_0(u)$。当 $u$ 充分大且 $u\le v\le2u$ 时，带 $O((\log u)^2)$ 余项的累计零点计数给出 $(u,v]$ 内的计数上界，其量级为 $(v-u)\log u+(\log u)^2$。每一单位计数对 $M_3$ 的贡献至多为常数乘 $1/[u(\log u)^3]$。因此在对数高度带 $(b,2b]$ 内，以站点对数高度为中心、半径 $r\le1/4$ 的窗口具有 $O(r/b^2+e^{-b/2}/b)$ 的加权质量。内区间 $(5b/4,7b/4]$ 两端的严格尾部一阶矩之差表明，内区间的加权质量至少为常数乘 $1/b$。

若带内有 $m$ 个站点，就移去这些站点半径 $r=\min(1/4,\eta b/(m+1))$ 的窗口，其中 $\eta>0$ 充分小。宽度项至多移去内区间质量下界的四分之一。由于 $b\ge\kappa L$ 且总预算仅按 $L$ 的多项式增长，充分大的 $L$ 下，计数余项至多再移去四分之一。剩余内区间中的点与每个站点的对数高度至少相差 $r$。带外站点由内区间的边距隔开。对数高度超过 6 时，$\log F_3(e^w)$ 的导数至少为 $1/2$，故剩余内区间上的逐点误差至少为 $rF_3(u)/4$。该带的失真贡献因此至少为常数乘 $1/(b+m+1)$。

取 $J=\lfloor\log_2 L\rfloor$ 条带，起点为 $b_j=\kappa L\,2^j$，其中 $0\le j<J$。各带起点之和至多为 $\kappa L^2$，各带站点数 $m_j$ 之和至多为总预算 $n$。柯西–施瓦茨不等式给出 $1/(b_j+m_j+1)$ 的总和下界 $J^2/(\kappa L^2+n+J)$。在所述预算内，该下界至少为 $L^{-2}$ 的正倍数。完整证明由 Lean 内核检查。
:::

结合上界与下界，$s=3$ 时绝对失真为 $o(L^{-2})$ 的充要预算条件是 $n/[L^2(\log L)^2]\to\infty$。必要性来自预算比有界的子列。在该子列上，归一化失真有严格正下界。下节在临界截断处同时估计读数和存活误差。

#### 临界截断下的联合误差

设扇区时间为 $w(u)=a\sqrt{1+B^2/u^2}$，取 $a,B>0$。同一赋值 $Q$ 把每个尾部纵坐标同时送到站点的读数 $F_3(Q(u))$ 和扇区时间 $w(Q(u))$。因此可在一个图耦合下比较绝对读数失真与存活曲线误差。

::: {.theorem #thm-ou-rh-strict-tail-critical-sites-joint title="一个有限网格满足两项临界误差要求" lean="D5/S3/Weil/ZetaTail/TailCriticalJointSites.referenceLaw_tail_critical_sites_joint"}
取 $\epsilon=e^{-L}$ 和 $H=e^{L/3}$。设允许站点集合 $S$ 在 $P_0$ 下有全测度，整数预算 $n(L)$ 满足 $n(L)/[L^2(\log L)^2]\to\infty$。对每个 $\delta>0$ 和充分大的 $L$，存在一个可测赋值 $Q$，其值取遍 $S\cap(H,\infty)$ 中至多 $n(L)$ 个站点，并同时满足

$$
\int_{u>H}|F_3(u)-F_3(Q(u))|\,dP_0(u)\le\delta/L^2,
\qquad
\int_{u>H}\frac{|w(u)-w(Q(u))|}{\max(w(u),w(Q(u)))}\,dP_0(u)
\le\delta\epsilon/L .
$$

可取 $S$ 为原始纵坐标集合。定理的扇区时间误差界也允许 $B=0$，此时扇区时间恒为 $a$。
:::

::: proof
在 $R=HL$ 切分严格尾部。用宽度不超过 $d=1/[L^2\log L]$ 的左开右闭对数网格覆盖 $(H,R]$，每个有允许点的小区间选一个代表。近段站点数为 $O(L^2(\log L)^2)$，读数误差由同格估计控制为 $O(d/\log H)$。远段 $(R,\infty)$ 用临界读数网格。记 $q=n(L)/[L^2(\log L)^2]$，取 $Y=L^2\min(L,\sqrt q)$，则远段误差为 $O(1/Y)$，两段所用站点数之和最终不超过 $n(L)$。

有理化平方根差可把相对扇区时间误差控制为 $(B^2/2)|u^{-2}-Q(u)^{-2}|$。近段同格误差因而至多为 $B^2d/H^2$，远段误差至多为 $B^2/(2R^2)$。用 $P_0((v,\infty))=O(\log v/v)$ 分别乘以两个误差界，所得和为 $O_B(\epsilon/(L\log L))$。完整证明由 Lean 内核检查。
:::

取保留原质量的严格尾部测度 $\mu=P_0|_{(H,\infty)}$。把 $\mu$ 由 $u\mapsto(w(u),w(Q(u)))$ 推前，两个边缘分别为 $w_\#\mu$ 与 $(w\circ Q)_\#\mu$。对 $B>0$，两边都使用由逆映射 $u=aB/\sqrt{w^2-a^2}$ 得到的读数 $F_3(u)$。在固定幅度上限 $\Delta$ 和非负正负部预算下，同容差比较把两个齐次约束下的最优值之差控制在 $D+(C/\epsilon)M$ 以内，两边的剖面均具有零符号质量。其中 $D,C$ 分别是上式两个积分乘以 $\Delta$，$M$ 是较大的第一绝对读数矩乘以 $\Delta$。源矩为 $O(L^{-1})$，目标矩至多为源矩加上绝对失真，所以 $M=O(L^{-1})$。由两项速率得同一容差 $\epsilon$ 下值差为 $o(L^{-2})$。给定外部余项的约束和更低截断仍需要额外估计。 [同容差比较](lean:D5/S3/Geometry/ProbabilityTransport/JointSurvivalReadout.same_tolerance)

#### 低截断下的扇区时间误差下界

降低截断高度会保留更多扇区时间变化。下界只用尾部的第一个固定比例区间，就能约束同一赋值的联合误差。

::: {.theorem #thm-ou-rh-strict-tail-subcritical-sector-lower title="固定预算倍数留下严格正的归一化扇区时间误差" lean="D5/S3/Weil/ZetaTail/TailSubcriticalSectorLower.referenceLaw_tail_subcritical_sector_lower"}
固定 $1/4<\kappa<1/3$ 及 $a,B,K>0$，设 $H=e^{\kappa L}$，$w(u)=a\sqrt{1+B^2/u^2}$。存在常数 $C>0$，使得对充分大的 $L$，任取满足 $n\le K e^{(1-3\kappa)L}L^2$ 的整数预算，以及到 $[H,\infty)$ 中至多 $n$ 个站点的可测赋值 $Q$，均有

$$
\int_{u>H}\frac{|w(u)-w(Q(u))|}{\max(w(u),w(Q(u)))}\,dP_0(u)
\ge C\,e^{-L}/L .
$$

积分使用保留原质量的严格尾部。允许站点取在原始纵坐标上。
:::

::: proof
区间 $(H,2H]$ 的质量有 $(\log H)/H$ 量级的正下界。在每个站点周围删去半径与 $H/(n+1)$ 成正比的小窗口。短窗计数的离散余项在求和后相对于该区间质量至多为常数乘以 $(n+1)\log H/H$。因为 $4\kappa-1>0$，这个比值在给定预算下趋于零。保留下来的质量仍为 $(\log H)/H$ 量级，且每一点到它所对应的站点都有足够的距离。用倒数平方差和平方根有理化，可将相对扇区时间差逐点下界为 $1/[H^2(n+1)]$ 的正倍数。相乘得到 $(\log H)/[H^3(n+1)]$ 量级的下界。完整证明由 Lean 内核检查。
:::

因此若要求相对扇区时间误差为 $o(e^{-L}/L)$，则 $n/[e^{(1-3\kappa)L}L^2]$ 必须趋于无穷。该结论也约束同时满足绝对读数误差要求的赋值。带给定外部余项的最优值仍有单独的下界问题。

#### 低截断下的联合站点预算

在临界截断以下，扇区时间误差决定所需预算。为控制同一个赋值的两种误差，在有限高度区间对数坐标和倒数平方坐标的网格可以共同细分。

::: {.theorem #thm-ou-rh-strict-tail-subcritical-joint title="低截断下的联合误差预算" lean="D5/S3/Weil/ZetaTail/TailSubcriticalJointSites.referenceLaw_tail_subcritical_sites_joint_iff"}
固定 $1/4<\kappa<1/3$ 和 $a,B>0$，取 $H=e^{\kappa L}$。设允许站点集合 $S$ 在 $P_0$ 下有全测度。对每个 $\delta>0$ 和充分大的 $L$，可找到一个到 $S\cap(H,\infty)$ 中至多 $n(L)$ 个站点的可测赋值，同时使绝对读数失真至多为 $\delta/L^2$，积分相对扇区时间误差至多为 $\delta e^{-L}/L$，当且仅当

$$
\frac{n(L)}{e^{(1-3\kappa)L}L^2}\longrightarrow\infty .
$$

相对扇区时间的被积函数是 $|w(u)-w(Q(u))|/\max(w(u),w(Q(u)))$。两项积分均使用 $P_0$ 的未归一化严格尾部。$S$ 可取原始纵坐标集合。
:::

::: proof
必要性来自低截断扇区时间下界。充分性在 $R=e^{L/3}$ 拆分严格尾部。在 $(H,R]$，用对数宽度 $L^{-2}$ 的网格控制读数，并用 $H^2/u^2$ 的等宽网格控制扇区时间。两套标签都可按高度单调排序，故非空交格数至多与原来格数之和同阶。每个占用交格内选取一个允许点。对数网格只需 $O(L^3)$ 个站点。用 $m$ 格细分倒数平方坐标时，近段时间误差至多为常数乘以 $(\log H)/(mH^3)$。取 $m=\lfloor n(L)/3\rfloor$，这项误差为 $o(e^{-L}/L)$。同格读数的相对误差是 $O(L^{-2})$，乘以近段的第一读数矩给出 $O(L^{-3})$ 的绝对失真。在 $(R,\infty)$ 用临界截断定理，并给它同样的 $m$ 个站点预算。该预算最终也足够覆盖近段对数格，合并后满足总预算。完整证明由 Lean 内核检查。
:::

这一预算同时控制两项耦合代价，适用范围为 $1/4<\kappa<1/3$ 和 $B>0$。

#### 四分之一截断及以下的联合站点预算

在更低的截断下，精确保留较低的实际纵坐标，可以得到对 $L$ 具有不同依赖的充分预算。

::: {.theorem #thm-ou-rh-strict-tail-quarter-joint-upper title="四分之一截断及以下的充分联合预算" lean="D5/S3/Weil/ZetaTail/TailQuarterJointSites.referenceLaw_tail_quarter_sites_joint_upper"}
固定 $0<\kappa\le 1/4$、$a>0$ 和实数 $B$。设允许站点集合 $S$ 可测且在 $P_0$ 下有全测度。若
$$
\frac{n(L)}{e^{L/4}L^{5/4}}\longrightarrow\infty ,
$$
则对每个 $\delta>0$ 和充分大的 $L$，存在一个到 $S\cap(e^{\kappa L},\infty)$ 内至多 $n(L)$ 个站点的可测赋值 $Q$，使绝对读数失真至多为 $\delta/L^2$，积分相对扇区时间误差至多为 $\delta e^{-L}/L$。两项代价沿用上文的被积函数和严格尾部的原质量。
:::

::: proof
记 $H=e^{\kappa L}$、$R=e^{L/4}L^{1/4}$ 和 $m=\lfloor n(L)/9\rfloor$。在 $(H,R]$ 固定每个实际纵坐标。累积零点计数将这些纵坐标的个数控制在 $O(R\log R)=O(e^{L/4}L^{5/4})$。在 $(R,e^{L/3}]$，将对数宽度为 $L^{-2}$ 的网格与 $R^2/u^2$ 的 $m$ 个等宽格共同细分。读数误差为 $O(L^{-3})$，扇区时间误差为 $O((\log R)/(mR^3))$。由 $R^4=e^LL$ 及 $m/(R\log R)\to\infty$，后一项为 $o(e^{-L}/L)$。在 $e^{L/3}$ 以上用 $m$ 个站点应用临界联合定理。三段拼接成一个符合预算的可测赋值。
:::

::: {.theorem #thm-ou-rh-strict-tail-quarter-joint-iff title="实际纵坐标分离条件下的尖锐联合预算" lean="D5/S3/Weil/ZetaTail/TailQuarterJointSites.referenceLaw_tail_quarter_sites_joint_iff"}
固定 $0<\kappa\le1/4$ 和 $a,B>0$。假设存在 $s>0$，使得对充分大的 $R$，$(R,2R]$ 中可选出至少 $sR\log R$ 个实际纵坐标，任意两点距离至少为 $1/\log R$。则上述预算条件是同时达到两项误差的充要条件。允许站点集合可取任意在 $P_0$ 下有全测度的集合。
:::

::: proof
若预算比值在一条无界序列上有界，取 $R=Ae^{L/4}L^{1/4}$，其中 $A$ 为足够大的常数。在 $u^{-2}$ 坐标中，所选纵坐标的两两距离至少为 $R^{-3}/\log R$ 的正倍数。以该间距下界的一半以内为半径，每个站点的邻域至多容纳一个所选纵坐标。因此有固定正比例的所选纵坐标在所有邻域之外。每一点的质量至少为 $R^{-2}$ 的正倍数，相对扇区时间误差至少为 $R^{-3}/\log R$ 的正倍数。求和得 $R^{-4}$ 量级的下界，在该序列上与 $e^{-L}/L$ 同阶。对于充分性，任一全测度集合内含可测的全测度子集，应用上界即可。
:::

下文证明的单位频带一致上界可解除这里的分离前提。记 $L=\log T>0$。在 $[0,1]$ 上，三角权重 $2(1-\alpha)$ 介于 $0$ 和 $2$ 之间。因此指数项 $CLe^{-2L\alpha}$ 对加权积分的贡献至多为 $C(1-e^{-2L})\le C$，三角权重的积分为 $1$，故常数项贡献 $C$。每个 $T\ge2$ 的三角平均因此至多为 $2C$。

取 \(T=2R\)，积分把每个余弦化成非负的平方 sinc。它与 Lorentz 权重之积在 \(|\gamma-\gamma'|\le2/\log R\) 内有一致正下界。因此三角平均将带多重度的近邻有序对数控制在 \(O(R\log R)\)。在 \((R,2R]\) 的纵坐标中取极大的 \(1/\log R\) 分离集，其余纵坐标距某个中心至多 \(1/\log R\)。分到同一中心的两个零点间距至多为两倍。Cauchy–Schwarz 不等式将总多重度的平方控制在中心数与近邻对数的乘积以内。结合倍增区间的零点计数，得到 \(\Omega(R\log R)\) 个不同中心，恰好供给上文所需的分离条件。给定外部余项下的最优值仍需单独估计。[实际纵坐标分离](lean:D5/S3/Weil/ZeroData/MeanSpacingOrdinatePacking.actual_ordinate_packing_of_bounded_triangular_average)

单位频带估计的一个环节可以先由单位高度窗口计数完成。取 $T>1$ 和任意实数 $y$。记 $P_{T,y}(t)=\sum_{0<\gamma_j\le T}m_j e^{iy\gamma_j}p_{\gamma_j}(t)$，其中 $p_\gamma(t)=1/(\pi(1+(t-\gamma)^2))$。在 $[0,T]$ 外，从靠近 $t$ 的端点起按单位长度分箱，再用相邻倒数的差控制各箱的 Cauchy 核。距区间 $d$ 处的范数因此至多为 $O(\log(T+3)/(1+d))$，与 $y$ 无关。平方积分后，完整 Lorentz 对和与 $2\pi\int_0^T|P_{T,y}(t)|^2\,dt$ 的差介于零与 $O(\log^2(T+3))$ 之间。若单位窗口 $(t,t+1]$ 的多重度至多为 $A\log(t+3)$，其中对每个 $t\ge0$ 同用 $A\ge1$，则该差值至多为 $4\pi(4A/\pi)^2\log^2(T+3)$。这一步保留截断的上端点和零点的解析多重度。对 zeta 零点谱，单位窗口计数提供所需的上界，冻结的临界线定理将引理 4 的复分母化为这里的实 Cauchy 分母。[有限截断的 Cauchy 能量](lean:D5/S3/Analytic/Oscillation/MontgomeryCauchyLocalization.montgomery_sub_cauchy_cutoff_energy) · [冻结的临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [原论文引理 3–4](https://arxiv.org/html/2306.04799v1#Thmlem4)

区间内的计算可以使用含正负纵坐标的完整零点和。取 $T\ge2$。对 $T$ 到 $2T$ 之间被截去的正纵坐标，按距 $T$ 的距离分箱。对绝对高度不超过 $2T$ 的负纵坐标，按距 $0$ 的距离分箱。在 $0\le t\le T$ 内，两端近项分别由 $\log(T+3)/(1+T-t)$ 和 $\log(T+3)/(1+t)$ 的常数倍控制。绝对高度更大的纵坐标由反平方尾界控制，贡献为 $O(\log(T+3)/T)$。有限和在区间内一致为 $O(\log(T+3))$。将逐点误差乘以两个范数之和，再积分，得到 $O(\log^3(T+3))$ 的能量误差。两侧可以分别取复系数，条件是每个系数的范数不超过对应的多重度。 [正负纵坐标的 Cauchy 能量比较](lean:D5/S3/Analytic/Oscillation/MontgomeryCauchyInterior.signed_cauchy_cutoff_energy)

应用到 zeta 零点时，共轭配对正负纵坐标并保留解析多重度。取 $x\ge1$ 和 $y=\log x$，冻结的临界线定理令引理 4 中的 $\delta=\Re\rho-1/2$ 为零。因此，原文的完整零点和等于正负纵坐标密度和的 $2\pi$ 倍。若 $L(x,T)$ 是原文完整零点和的平方模在 $[0,T]$ 上的积分，则未归一化的 Lorentz 对和 $\sum_{0<\gamma,\gamma'\le T}m_\gamma m_{\gamma'}\cos((\gamma-\gamma')\log x)\,4/(4+(\gamma-\gamma')^2)$ 与 $L(x,T)/(2\pi)$ 的差的绝对值至多为 $\log^3(T+3)$ 的常数倍，常数与 $x$ 无关。下文以显式公式的四项能量估计 $L(x,T)$。[完整零点和的能量](lean:D5/S3/Analytic/Oscillation/MontgomeryCauchyInterior.actual_montgomery_full_zero_energy) · [冻结的临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [原论文引理 4](https://arxiv.org/html/2306.04799v1#Thmlem4)

算术表达式使用平移后的测试函数 $k_{x,t}(u)=e^{-|u-\log x|}e^{-itu}$，其中 $x\ge1$ 且 $t$ 为实数。在下式用到的条带内，记 $h(z)=\int_{\mathbb R}k_{x,t}(u)e^{izu}\,du$。已冻结的临界线定理将每个非平凡零点的谱参数化为其实纵坐标 $\gamma$，因此 $h(\gamma)=2e^{i(\gamma-t)\log x}/(1+(\gamma-t)^2)$。按解析重数求和后，该表达式与上面的带符号零点和相差公共相位 $e^{-it\log x}$，两者的模平方相同。[冻结的临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)

用 $\psi$ 表示双伽马函数，用 $m_\rho$ 表示非平凡零点的解析重数。精确恒等式为
$$
\sum_\rho m_\rho h(\operatorname{Im}\rho)
=h(i/2)+h(-i/2)
-\sum_{n\ge1}\frac{\Lambda(n)}{\sqrt n}\min(n/x,x/n)e^{-it\log n}
-\sum_{n\ge1}\frac{\Lambda(n)}{xn\sqrt n}e^{it\log n}
+\frac1{2\pi}\int_{\mathbb R}h(r)\bigl(\Re\psi(1/4+ir/2)-\log\pi\bigr)\,dr.
$$
零点级数和两个素数级数都绝对收敛，伽马项的被积函数可积。用紧支撑光滑测试函数逼近时，在固定 $x,t$ 下，测试变量一侧有指数包络，实傅里叶变量一侧有平方倒数包络。这些上界保证紧支撑测试公式可以逐项取极限。要控制算术均方，还需估计右端各项随 $x$ 和 $T$ 的变化。[完整 Montgomery 显式公式](lean:D5/S3/Weil/ZetaExplicit/MontgomeryFullFormula.full_montgomery_explicit_formula) · [引理 1](https://arxiv.org/html/2306.04799v1#Thmlem1)

在单位频带估计的算术一侧，任取自然数截断 $N$、实数 $T\ge2$ 和复系数 $a_n$。有限多项式 $P_N(t)=\sum_{n=1}^N a_n e^{-it\log n}$ 满足
$$
\int_0^T |P_N(t)|^2\,dt\le 32\pi\sum_{n=1}^N(T+n)|a_n|^2.
$$
尺度为 $1/T$ 的 Fejér 核在 $[0,T]$ 上至少为 $1/(8\pi T)$。它的三角形傅里叶变换消去 $|\log m-\log n|>1/T$ 的配对。固定正整数 $n$，有贡献的 $m$ 满足 $|m-n|\le2n/T$，因此这一行最多含 $1+4n/T$ 个整数。配对的对称性与不等式 $2|a_ma_n|\le |a_m|^2+|a_n|^2$ 给出长度权重。[有限 Dirichlet 均方上界](lean:D5/S3/Analytic/Asymptotics/DirichletLengthMeanSquare.length_weighted_mean_square)

若 $\sum_{n\ge1}|a_n|$ 与 $\sum_{n\ge1}(T+n)|a_n|^2$ 都收敛，则第一项和控制 $[0,T]$ 上各部分多项式的模。由支配收敛，有限截断的不等式传到完整级数。

对正向对数素数级数，设 $a_x(n)=\Lambda(n)\min(n/x,x/n)/\sqrt n$，其中 $n\ge1$。有一致上界
$$
\int_0^T\left|\sum_{n\ge1}a_x(n)e^{-it\log n}\right|^2\,dt
\le 288\pi(\log 4+4)(T+x)\log(2x),\qquad x\ge1,\ T\ge2.
$$
有限 Dirichlet 多项式的估计以 $T+n$ 加权 $|a_x(n)|^2$。用切比雪夫的冯·芒戈尔特累积和上界分别控制 $n\le x$ 与各二进区间 $2^k x<n\le2^{k+1}x$，得到带 $k$ 的一次因子的收敛几何级数。由绝对收敛，积分区间上的所有部分和共有一个可积上界，从而把有限截断的估计传给整个级数。当 $T$ 充分大且 $1\le x\le T$ 时，式 (2.19) 给出了完整能量更精细的渐近式。 [正向素数项均方](lean:D5/S3/Weil/ZetaExplicit/MontgomeryForwardPrimeEnergy.positive_prime_mean_square) · [式 (2.19)](https://arxiv.org/html/2306.04799v1#S2.E19)

对伽马积分，记 $g(r)=\Re\psi(1/4+ir/2)-\log\pi$。对每个实数高度 $t$ 和每个尺度 $x\ge1$，有
$$
\left|\frac{1}{2\pi}\int_{\mathbb R}h(r)g(r)\,dr-\frac{g(t)}{x}\right|
\le \frac{1}{\pi}\int_{\mathbb R}\frac{8+\log(1+2|u|)}{1+u^2}\,du.
$$
傅里叶反演将 $h$ 对 $dr/(2\pi)$ 的积分化为 $k_{x,t}(0)=\exp(-|\log x|)=1/x$。在 $x\ge1$ 时，这一步把差 $g(r)-g(t)$ 移入积分。Binet 余项界与双伽马函数两个参数模长的双向比值，把该差的绝对值控制在 $8+\log(1+2|r-t|)$。再用精确模长 $|h(r)|=2/(1+(r-t)^2)$ 并平移 $t$，得到共同的可积上界。余项界与尺度和高度无关。 [中心化伽马项的界](lean:D5/S3/Weil/ZetaExplicit/MontgomeryGammaRemainder.centered_gamma_integral_bound) · [双伽马函数渐近式](https://dlmf.nist.gov/5.11.E2)

两个极点取值 $h(i/2)$ 和 $h(-i/2)$ 的分母分别为 $t^2+3/4-it$ 和 $t^2+3/4+it$。分子振幅分别为 $2x^{-1/2}$ 和 $2x^{1/2}$，两项同乘模长为一的因子 $e^{-it\log x}$。共同的实部为两个分母的模长给出下界。因此，对 $x\ge1$ 和任意实数 $t$，

$$
|h(i/2)+h(-i/2)|
\le \frac{2(\sqrt x+1/\sqrt x)}{t^2+3/4}.
$$

当 $t=0$ 时，两项都是正实数，分母均为 $3/4$，所以等号成立。 [极点对的界](lean:D5/S3/Weil/ZetaExplicit/MontgomeryPoleReflection.pole_pair_bound)

完整显式公式减去反射素数级数。该级数的系数 $\Lambda(n)/(xn\sqrt n)$ 非负，相位为 $e^{it\log n}$。级数的模长至多为系数和，并在 $t=0$ 取到该值。用 $n^{3/2}=n\sqrt n$ 将系数和写成冯·芒戈尔特 Dirichlet 级数，得到 $\Re(-\zeta'(3/2)/\zeta(3/2))/x$。此界适用于任意实数 $t$ 和 $x\ge1$。式 (2.19) 的完整能量还涉及交叉项和更精细的渐近估计。 [反射素数项的界](lean:D5/S3/Weil/ZetaExplicit/MontgomeryPoleReflection.reflected_prime_bound) · [式 (2.19)](https://arxiv.org/html/2306.04799v1#S2.E19)

对实际零点的 Montgomery 对相关函数 \(F(\alpha,T)\)，存在绝对常数 \(C>0\)，使得对所有实数 \(T\ge2\) 和 \(0\le\alpha\le1\)，
$$
F(\alpha,T)\le C\left(1+\log T\,e^{-2\alpha\log T}\right).
$$
取 \(x=e^{\alpha\log T}\)，故 \(1\le x\le T\)。在完整 Weil 公式与 Cauchy 定位公式之间，通过零点的无重复枚举重排全和，两边保留同一解析重数。已冻结的 `riemannHypothesis` 将谱参数识别为实纵坐标。两和只差公共相位 \(e^{-it\log x}\)，所以平方模逐点相同。

四项平方范数在 \([0,T]\) 上可积。平方范数不等式将全零点能量控制为各项能量之和的四倍。正向素数项为 \(O(T\log T)\)，两个极点合计为 \(O(x)\)，反射素数项为 \(O(T/x^2)\)，中心化估计和双伽马函数的增长界给出伽马项为 \(O(T(1+\log^2(T+2)/x^2))\)。完整零点和到有限正纵坐标截断的误差为 \(O(\log^3(T+3))\)，而 \(\log^3(T+3)\le108 T\log T\)。除以定位公式中的 \(T\log T\) 尺度即得上界。[Lean 上界](lean:D5/S3/Weil/ZetaExplicit/MontgomeryUnitBandUpper.actual_montgomery_unit_band_upper) · [临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [引理 4](https://arxiv.org/html/2306.04799v1#Thmlem4)

原论文给出了单位频带上更强的一致渐近式。首项系数和精确的交叉项估计仍待形式化。 [原论文定理 1](https://arxiv.org/html/2306.04799v1#Thmtheorem1)

### 每次用一个时间戳估计坐标曲率

由 $m_2(B)=\beta^2\int w^{-2}\,dQ(w)$ 和生存函数公式可得
$$
m_2(B)=B^2-2B^2S(a)+2\beta^2\int_a^b S(t)t^{-3}\,dt.
$$
给定 $w\ge a$，把 $(1-t/w)t^{-3}$ 从 $a$ 积分到 $w$，得到 $1/(2w^2)+1/(2a^2)-1/(aw)$，再取平均。若两条曲线使用同样的端点界，在 $[a,b]$ 的一致误差至多为 $\epsilon$，则曲率变化至多为 $(3B^2-\beta^2/b^2)\epsilon$。该上界由积分系数的绝对值与 $a$ 处读数的系数相加得到。

每个完整时间戳可直接给出一个估计量
$$
Y(T)=
\begin{cases}
 B^2,&T\le a,\\
 -\beta^2/T^2,&T>a.
\end{cases}
$$
给定 $W=w$，在均匀分布上积分得 $\mathbb E(Y\mid W=w)=\beta^2/w^2$。取 $n$ 次独立运行的平均即为曲率的无偏估计，由 Hoeffding 不等式，误差超过 $e>0$ 的概率不超过 $2\exp(-ne^2/(2B^4))$。以无噪声方式在间距 $\Delta\le a$ 的网格上读地址时，相邻切换间隔至少为 $a$，首次读到不同地址就能检出第一次切换。记录时间向上取整至多 $\Delta$。$T$ 是长度至少为 $a$ 的均匀分布的混合，密度上界为 $1/a$。因此取整使估计量的均值改变至多 $3B^2\Delta/a$，这里使用上面的生存函数恒等式。对取整后的估计量，把积分延到 $b+\Delta$。围绕其均值的集中界相同。

### 同步有限部分的误差敏感性

把实际谱律归一化为概率并固定 $B$。对充分大的 $G$，把 $[G,2G]$ 与 $[4G,8G]$ 的较小质量的四分之一记为 $\delta_G$。从前一段移出这部分概率，在后一段补入，在每一段内沿用已有权重的比例。各点相对权重都在 $[3/4,5/4]$ 内。按重数计数并对 $a_\gamma/M$ 作分部求和，得 $\delta_G\asymp\log G/G$。每个例子的谱权重仅在有限多个点发生变化，保留最前两项尖点项。

涉及的纵坐标都满足 $W=a+O_B(G^{-2})$。对 $w,w'\ge a$，两条折线在较小的段弧用时处达到最大差，所以 $\sup_{t\ge0}|(1-t/w)_+-(1-t/w')_+|\le |w-w'|/a$。对移出与补入的分布作平均，得 $S$ 的一致变化为 $O_B(\log G/G^3)$。$C_B/B$ 的变化是 $\gamma^2/\sqrt{\gamma^2+B^2}$ 对概率变化的积分乘以 $M$。该函数递增且渐近于 $\gamma$，因此对充分大的 $G$，后一段的函数值比前一段至少大一个正的常数乘 $G$。所以 $C_B/B$ 的变化至少为一个正的常数乘 $\log G$。精确生存曲线确定有限部分，在上述相对权重界内，任意小的曲线误差也容许无界的有限部分变化。

同一例子也给出固定次数 $n$ 的精确时间戳所能达到的误差下界。$[0,w]$ 与 $[0,w']$ 上均匀分布的总变差距离等于 $|w-w'|/\max(w,w')$。在两段上取平均，单次运行分布的总变差距离为 $O_B(\log G/G^3)$。用耦合可知 $n$ 次独立运行的乘积分布距离至多为该界的 $n$ 倍。给定任意精度，若两个系数之差超过两倍精度，同一估计量在两种模型下的成功事件便作为数据集合彼此不交。两者中较大的错误概率至少为一减去乘积分布距离再除以二。

### 每次运行记录一次或两次切换

对上述分段重加权，若每次只记录一个精确首次切换时间戳，要把两种谱律的区分错误率控制在固定的 $1/2$ 以下，所需独立运行次数为 $\Theta_B(G^4/\log^2 G)$。在 $[0,a]$ 上，首次切换时间的密度差为 $O_B(\delta_G/G^2)$。在 $a$ 之后，密度差为 $O_B(\delta_G)$，且支撑宽度为 $O_B(G^{-2})$。在高段最大段弧用时与低段最小段弧用时之间，密度差为 $\delta_G$ 阶，且该区间长度为 $G^{-2}$ 阶。对充分大的 $G$，一个固定低纵坐标在整个受影响区间提供正密度下界，两种密度的上界都为 $1/a$。因此平方 Hellinger 距离为 $\delta_G^2/G^2$ 阶。这里该距离指两种密度的平方根之差的平方积分。

若每次记录相邻两次切换的精确时间戳，两者之差就是 $W$，且两次切换均在 $2b$ 内发生。可按读到的不同 $W$ 分解联合分布，给定 $W$ 后，两种谱律下的首次时间戳服从同一个均匀分布。联合分布的平方 Hellinger 距离即两个谱律的平方 Hellinger 距离。在两个改变的段上，相对权重变化等于 $\delta_G$ 除以各段质量，两个质量都是 $\delta_G$ 阶。因此平方 Hellinger 距离为 $\delta_G$ 阶，所需运行次数为 $\Theta(G/\log G)$。

两种观测方式的亲和度都等于一减去一半平方 Hellinger 距离。独立运行时亲和度相乘。用亲和度控制总变差得到样本量下阶，似然比检验的两类错误概率之和不超过乘积分布的亲和度，给出上阶。

若时间网格间距 $\Delta$ 小于 $W(2G)-W(4G)\sim 3aB^2/(32G^2)$ 的一半，记录两次切换仍达到同一运行次数阶。两个向上取整的时间戳之差至多偏离真实段弧用时 $\Delta$。以间隔中点作为阈值，两段经取整后仍落在阈值两侧。记录用时小于阈值的事件包含高段，且只可能来自至少为 $G$ 阶的纵坐标，所以其概率为 $\delta_G$ 阶。重加权使该概率恰好增加 $\delta_G$。这个伯努利读出的平方 Hellinger 距离为 $\delta_G$ 阶，因而在该时间分辨率下达到上述样本阶。
