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

当 $a<b$ 时，在支撑于 $[a,b]$ 的扇区时间分布类上，误差界的指数 $1/2$ 是锐利的。固定 $a<a'<b'\le b$ 和正整数 $N$，令 $h=(b'-a')/(2N)$。在起点为 $x_i=a'+2ih$ 的每个小区间内，取加权带符号原子 $c(\delta_{x_i}-2\delta_{x_i+h}+\delta_{x_i+2h})$，其中 $c=1/[N(a'+b')]$。将每个原子的质量乘以其位置，即得到两个概率分布之差。存活曲线之差在这些小区间之外为零，在每个小区间内形成高度为 $ch$ 的三角形。严格上尾之差在左半区间为 $-cx_i$，在右半区间为 $c(x_i+2h)$。因此存活误差为 $ch$，上尾面积为 $h$。这些扇区时间均对应有限的固有时谱参数。固定算术支撑上的锐性仍是开放问题。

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

若 $M>(b-a)^{-p}$，在任意扇区时间分布的模型类中该指数是尖锐的。固定 $0<k<M-(b-a)^{-p}$，对充分小的 $x>0$，两条分布都在 $b$ 保留质量 $1-kx^p$，剩余质量 $kx^p$ 分别放在 $a+x$ 和 $a+2x$。两条负阶矩都至多为 $(b-a)^{-p}+k$。精确存活误差在 $a+x$ 达到 $kx^{p+1}/(a+2x)$，两条谱律的距离为 $kx^p[\gamma(a+x)-\gamma(a+2x)]$，量级为 $x^{p-1/2}$。取 $x=(a\epsilon/k)^{1/(p+1)}$ 即得匹配下界。该下界为书面推导。固定算术支撑上的尖锐性仍开放。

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

在该壳层内，$|\gamma'|\ge c_*h_j^{-3/2}$，其中 $c_*>0$ 固定。由 $h_J\ge (L/4)\epsilon^{1/8}$，最小的 $m_jh_j/(4a\epsilon)$ 随 $\epsilon\downarrow0$ 趋于无穷，故充分小的 $\epsilon$ 下有 $n_j\le 2\sqrt{m_jh_j/(4a\epsilon)}$。每层对加权积分的贡献至少为常数乘 $\sqrt{k\epsilon/J}$，求和得常数乘 $\sqrt{\epsilon J}$。这是下界的书面证明。固定算术支撑上的最优量级仍开放。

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
