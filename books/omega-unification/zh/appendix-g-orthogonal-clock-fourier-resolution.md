# 正交时钟联合回放的傅里叶分辨率 {#sec-ou-orthogonal-clock-fourier-resolution}

要确定联合回放的最优认证概率，需要公共相位的多少个傅里叶矩？固定分母素数数目 $p\ge2$，令 $k=p-1$。在最优首阶 Hopf 中点预算下，截至 $H$ 阶的频带对所有具有指定矩的相位律均能确定均匀相位的最优极限，当且仅当 $H/n^k\to\infty$。对于总回返次数至多为 $k$ 的事件，该频带留下的概率不确定性为 $\min(1,n^k/H)$ 的数量级，即使把比较限制在统一有界的正密度之中也是如此。在对数高度边界，两个比较相位律可以与 Landau 估计控制的频带内实际傅里叶系数完全一致。

## 相位模型与结果

采用[正交时钟联合回放模型](https://github.com/the-omega-institute/trureturing-books/blob/c6bda2256ce54e401f83d716261865a0cc7ae8b7/books/omega-unification/zh/appendix-g-joint-clock-replay.md#sec-ou-joint-clock-replay)和[随机 Hopf 中点预算定理](https://github.com/the-omega-institute/trureturing-books/blob/90b04495b7eb26e9870090d8d57ce854620921b8/books/omega-unification/zh/appendix-g-random-hopf-midpoint-budget.md#thm-ou-random-hopf-midpoint-budget)。共有 $m=n+2$ 个配对增量，选定初始有序轴对后作 $L=2m-2$ 个细决策。六种有序轴对把圆周等分为半开区间。每次决策把当前柱区间前部的比例 $r$ 指定为回返，其余比例 $s=1-r$ 为切换。设 $nr\to\lambda\in(0,\infty)$，令 $F_k=\Pr\{\operatorname{Pois}(2\lambda)\le k\}$。沿用中点定理中报告严格可分、种子独立私有及两路时钟使用同一张固定规则表的条件。

设 $w_n$ 为 $\mathbb R/\mathbb Z$ 上的概率密度，满足 $\epsilon_n=\|w_n-1\|_\infty\to0$。记 $\widehat\nu(j)=\int e^{-2\pi i j x}\,d\nu(x)$，令整数 $H_n\ge1$ 为频带上限。称相位律匹配频带，是指对所有 $|j|\le H_n$ 有 $\widehat\nu(j)=\widehat{w_n}(j)$。

::: {.theorem #thm-ou-orthogonal-clock-fourier-resolution title="正交时钟联合回放的傅里叶分辨率" status="written-proof" proof="pf-ou-orthogonal-clock-fourier-resolution" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4846"}

存在一张固定规则表和逐路径预算为 $\lceil m/8\rceil$ 的策略，对所有匹配频带的相位律序列及所有允许的回答，认证概率都趋于 $F_k$，当且仅当 $H_n/n^k\to\infty$。

在匹配频带的相位律中，总回返次数至多为 $k$ 的事件的概率上确界减下确界，以 $\min(1,n^k/H_n)$ 的正的常数倍为上下界。其中下界可以在对 $n,H_n$ 统一有正上下界的密度内达到相应数量级。

在满足 $H_n\le A n^k$ 的任一子序列上，其中 $A$ 为固定常数，可选两个这样的相位律，其密度上下均有正的常数界，相对于 $w_n\,dx$ 的圆周区间差异度为 $O(n^{-k})$，而认证概率相差一个正的常数量级。这两个相位律的选取与规则表、查询和种子无关。在精确回答下，该分离适用于每一张固定规则表及每一个在 Haar 相位与精确回答下达到 $F_k$ 的策略，查询预算任意。

:::

::: {.proof #pf-ou-orthogonal-clock-fourier-resolution}

**充分性与实测矩**

设 $\Delta=\sup_I|\nu(I)-\int_I w_n(x)\,dx|$，其中 $I$ 为半开圆周区间。对任意 $H\ge1$，[Ford、Soundararajan 和 Zaharescu 第 2 节的区间上下界多项式](https://arxiv.org/html/0805.2745v3#S2.p2)次数为 $H$，其平均值较区间长度增加或减少 $1/(H+1)$，非零阶傅里叶系数绝对值至多为 $1/|j|$。由连续性从区间端点两侧取极限，上界多项式在端点不小于一，下界多项式在端点不大于零，所以该不等式也适用于半开区间和含原子的相位律。分别对 $\nu$ 和 $w_n\,dx$ 积分得到

$$
\Delta\le\frac{\|w_n\|_\infty}{H+1}
    +2\sum_{j=1}^{H}\frac{|\widehat\nu(j)-\widehat w_n(j)|}{j}.
$$

可以直接消除光滑参照律，无须逐区间修改回放证明。令 $\epsilon=\|w_n-1\|_\infty$，构造概率测度

$$
\widetilde\nu=\frac{\nu+(1+\epsilon-w_n)\,dx}{1+\epsilon}.
$$

新增密度非负，总质量为 $\epsilon$。$\widetilde\nu$ 相对于 Haar 的圆周区间差异度恰为 $\Delta/(1+\epsilon)$。对每个介于零和一之间的可测认证概率 $a$，均有 $|\int a\,d\widetilde\nu-\int a\,d\nu|\le\epsilon/(1+\epsilon)$。因此可在两种相位律下使用同一策略和回答机制并应用中点定理。该定理的统一界也适用于两种律下各自的任意允许的条件回答机制。

总回返次数至多为 $k$ 的集合是至多 $6\sum_{j=0}^k\binom Lj=O(n^k)$ 个互不相交的半开区间的并。因此在矩精确匹配的条件下，其质量与参照质量之差为 $O(n^k/(H_n+1))$。任意两个概率之差至多为一，得到了事件概率不确定性的上界。

取 $K=\lceil m/8\rceil$ 时，中点缺口 $(m-1-\lceil m/2\rceil-2-4K)_+$ 为零。此时中点定理要求 $n^k\Delta\to0$。当 $H_n/n^k\to\infty$ 时，矩的精确匹配满足这个条件。更一般地，若对满足 $H_n/n^k\to\infty$ 的整数序列，有

$$
n^k\sum_{j=1}^{H_n}
   \frac{|\widehat\nu(j)-\widehat w_n(j)|}{j}\longrightarrow0 ,
$$

则同一论证给出实际相位律的转移。

**少回返集合的跳跃点**

令 $f_n$ 为全部 $L$ 个细决策中回返次数至多为 $k$ 的事件的指示函数。选取所有在第 $k$ 次回返时停止的前缀，要求这次回返发生在决策 $q\le\lfloor L/2\rfloor$。这类前缀有 $6\binom{\lfloor L/2\rfloor}{k}\ge b n^k$ 个，其中 $b>0$。它们的柱区间互不相交。在每个柱区间内，不再发生回返的唯一延续是最后一个子区间，其长度为 $\ell=r^k s^{L-k}/6$。该子区间之前的部分长度为 $\ell(s^{-(L-q)}-1)$，其中的词均有多于 $k$ 次回返。在所选前缀中，这两个长度均有统一下界 $d n^{-k}$，其中 $d>0$。因为 $r^k$ 与 $n^{-k}$ 同数量级，$s^{L-k}\to e^{-2\lambda}$，且 $s^{-(L-q)}\ge e^{r(L-q)}$，其中 $r(L-q)$ 有正下界。

每个最后子区间的起点都是 $f_n$ 从零跳到一的点，其左右距该点 $d n^{-k}$ 的范围内函数分别为常数。不同前缀给出的这类邻域内部互不相交。

**具有相同矩而认证概率分离的正相位律**

取实偶函数 $\chi\in C^3(\mathbb R)$，值域在 $[0,1]$ 内，在 $[-1,1]$ 上等于一，在 $[-2,2]$ 之外等于零。令

$$
V_M(x)=\sum_{j\in\mathbb Z}\chi(j/M)e^{2\pi i jx}.
$$

其积分为一。在 $M\ge1$ 上有统一界 $|V_M(x)|\le C M(1+M\|x\|_{\mathbb T})^{-3}$，其中 $\|x\|_{\mathbb T}$ 是距最近整数的距离。当 $\|x\|_{\mathbb T}$ 较小时，利用和式只含 $O(M)$ 项即可。远离零点时，将和式乘 $(1-e^{2\pi i x})^3$ 并移动求和指标，得到系数 $\chi(j/M)$ 的三阶差分。由 $\chi'''$ 有界，每项为 $O(M^{-3})$，非零项仅有 $O(M)$ 个。除以 $|1-e^{2\pi i x}|^3$，合并两个范围的界。对导数系数应用同一论证，利用 $j\chi(j/M)=M\psi(j/M)$，其中 $\psi(t)=t\chi(t)$。于是 $|V'_M(x)|\le C' M^2(1+M\|x\|_{\mathbb T})^{-3}$。特别有 $\|V_M\|_1=O(1)$、$\|V'_M\|_1\le C_1 M$ 和 $\int\|x\|_{\mathbb T}|V_M(x)|\,dx=O(M^{-1})$。

令 $M_n=\max(H_n,n^k)$、$P_n=V_{M_n}*f_n$、$g_n=f_n-P_n$。则 $\|g_n\|_\infty\le1+\|V_{M_n}\|_1$，且从零阶至 $M_n$ 的所有傅里叶系数均为零。又有 $\|P'_n\|_\infty\le C_1M_n$。在每个所选跳跃点，$P_n$ 与 $f_n$ 的至少一个单侧值之差不小于 $1/2$。令 $c=\min(d,1/(4\max(1,C_1)))$。由导数界，在该侧长度 $c/M_n$ 的整个区间内，$|f_n-P_n|$ 至少为 $1/4$，而这些区间互不相交。故 $\|g_n\|_2^2\ge bc n^k/(16M_n)$。又因 $0\le\chi\le1$，Parseval 等式给出

$$
\int f_n g_n\,dx
=\sum_{j\in\mathbb Z}(1-\chi(j/M_n))|\widehat f_n(j)|^2
\ge\|g_n\|_2^2
\ge \frac{bc\,n^k}{16M_n}.
$$

对每个区间 $I$，有 $\int_I g_n=\int V_{M_n}(y)(\int_I f_n-\int_{I-y} f_n)\,dy$。$I$ 与 $I-y$ 的对称差的测度至多为 $2\|y\|_{\mathbb T}$，因而 $\sup_I|\int_I g_n|=O(M_n^{-1})=O(n^{-k})$。取充分小的固定常数 $\theta>0$，对于所有充分大的 $n$，密度 $w_n\pm\theta g_n$ 均正且统一有界，总质量为一，匹配截至 $H_n$ 的矩，并具有所述区间差异度。它们给此事件的概率相差 $2\theta\int f_n g_n\,dx$，这证明了对每个 $H_n$ 的下界。

对每一张分母素数数目为 $p$ 的固定规则表，[停止回放记录给出的 Haar 上界](https://github.com/the-omega-institute/trureturing-books/blob/c6bda2256ce54e401f83d716261865a0cc7ae8b7/books/omega-unification/zh/appendix-g-joint-clock-replay.md#pf-ou-joint-clock-resolution)把总回返次数至多为 $k$ 的集合之外的射影成功概率压到 $O(n^{-1})$。这里在三个多回返区间覆盖的上界中取 $D=0$。无论查询预算如何，认证都要求射影回放成功。如果策略在 Haar 相位及精确回答下达到 $F_k$，且 $a_n$ 是对私有种子取平均后的认证概率，则 $\int a_n\,dx\to F_k$，且 $\int a_n(1-f_n)\,dx=O(n^{-1})$。根据 $L$ 次决策的二项分布极限，$\int f_n\,dx\to F_k$。故 $\|a_n-f_n\|_1\to0$。再由 $g_n$ 的统一有界性得到

$$
\int a_n (w_n\pm\theta g_n)\,dx
=F_k\ \pm\ \theta\int f_n g_n\,dx+o(1).
$$

沿上述子序列，两项分别在 $F_k$ 两侧保持正的距离。在其余尺度使用 $w_n$ 即可。由于前面的 $\widetilde\nu$ 构造也给出 $w_n\,dx$ 与 Haar 的总变差比较，对所有匹配频带的相位律都能转移的策略必须在精确回答和 Haar 相位下达到 $F_k$。上述分离的两个相位律于是证明了普适转移的必要性。

对显式的 $11p-8$ 条规则表，每个总回返次数至多为 $k$ 的良好细词都满足存在相容见证的认证条件。[良好细词计数](https://github.com/the-omega-institute/trureturing-books/blob/c6bda2256ce54e401f83d716261865a0cc7ae8b7/books/omega-unification/zh/appendix-g-joint-clock-replay.md#pf-ou-joint-clock-critical)表明，每个固定层 $1\le j\le k$ 只排除 $O(n^{j-1})$ 个区间，每个长度为 $O(n^{-j})$。结合停止记录界，对于显式中点构造有 $\|a_n-f_n\|_1=O(n^{-1})$。因此两个相位律的认证概率之差至少为 $c_2\min(1,n^k/H_n)-C_2/n$，其中 $c_2,C_2$ 均为正常数。特别地，对这一策略，该下界在整个 $H_n=o(n^{k+1})$ 的范围内保持数量级。

:::

## 匹配实际素数 2 的频带

设 $\mu_T$ 为 $0<\gamma\le T$ 的 $\{\gamma\log2/(2\pi)\}$ 经验律，按解析重数计数。沿用冻结的经典 RH 前提并令

$$
w_T(x)=1+\frac{T}{N(T)}\frac{\log2}{2\pi}
     (1-P_{2^{-1/2}}(2\pi x)),
$$

其中 $P_\rho(t)=(1-\rho^2)/(1-2\rho\cos t+\rho^2)$。当 $T$ 充分大时，取 $H_T=\lfloor 2(\log T-3\log\log T)/\log2\rfloor$。在 $x=2^j$ 处，[Ford、Soundararajan 和 Zaharescu 的显式公式估计 (1.6)](https://arxiv.org/html/0805.2745v3#S1.E6) 的主项为 $-T\log2/(2\pi)$。在 RH 下除以 $\sqrt{x}N(T)$ 后取共轭，以符合负频率约定。由泊松核展开，主项成为 $\widehat w_T(j)$。由于 $N(T)\asymp T\log T$ 且 $x\le T^2/(\log T)^6$，对余项及其负频率求和得到

$$
\sum_{0<|j|\le H_T}|\widehat\mu_T(j)-\widehat w_T(j)|
\ll (\log T)^{-2}.
$$

第一项余量使用 $2^{j/2}$ 的几何和。在该频带内，这个和为 $O(T/(\log T)^3)$，且 $\log(Tx)=O(\log T)$。第二项余量归一化后求和为 $O(T^{-1})$。将傅里叶系数为相应差值、常数项为零的实三角多项式加到 $w_T$，得到在频带内与实际经验律的矩精确一致的密度 $w_T^*$，且 $\|w_T^*-w_T\|_\infty=O((\log T)^{-2})$。

若 $n^k\asymp\log T$，沿相应高度序列对 $w_n=w_T^*$ 和 $H_n=H_T$ 应用上述构造。两个所得正密度精确匹配该频带内的所有实际系数，且相对于 $w_T\,dx$ 的剩余圆周区间差异度均为 $O(1/\log T)$。它们的认证概率在充分大尺度下仍相差至少一个正常数。经验零点律本身在这个边界上的表现仍是一个待解决的算术问题。

## 通过零点差给出的一个充分高频估计

令 $\mathcal L=\log T$、$h=H_T$ 为显式公式频带，并记 $x_\gamma=\{\gamma\log 2/(2\pi)\}$。设 $K_b(u)=(b+1)^{-1}|\sum_{j=0}^b e^{2\pi i j u}|^2$ 为次数 $b$ 的 Fejér 核。对于满足 $B/\mathcal L\to\infty$ 的整数 $B=B_T$，若有

$$
\frac{1}{N(T)^2}\sum_{0<\gamma,\gamma'\le T}
   K_{2B}(x_\gamma-x_{\gamma'})
     = 1+o(\mathcal L^{-1}),
$$

则在 $n^k\asymp\mathcal L$ 的实际零点律上可以转移最优极限。

求和遍历所有有序的零点出现次数对，包含对角项。为证明这个推论，记 $e_j=\widehat\mu_T(j)-\widehat w_T(j)$ 和 $a_j=(1-|j|/(2B+1))_+$。由 $K_{2B}$ 的傅里叶展开，条件左边等于 $\sum_j a_j|\widehat\mu_T(j)|^2$，常数项为一。因为 $\sum_{j\ne0}|\widehat w_T(j)|^2=O(\mathcal L^{-2})$，上述条件推出

$$
E_B:=\sum_{j\ne0}a_j|e_j|^2
   \le 2\left(\sum_{j\ne0}a_j|\widehat\mu_T(j)|^2+
                  \sum_{j\ne0}a_j|\widehat w_T(j)|^2\right)
   =o(\mathcal L^{-1}).
$$

反过来，若 $E_B=o(\mathcal L^{-1})$，在同一不等式中交换 $\widehat\mu_T$ 与 $e$ 即得所述条件。当 $h<j\le B$ 时有 $a_j\ge1/2$。根据两种相位律的傅里叶系数的共轭对称性及 Cauchy–Schwarz 不等式，

$$
\sum_{j=h+1}^{B}\frac{|e_j|}{j}
 \le \sqrt{E_B}\left(\sum_{j>h}j^{-2}\right)^{1/2}
 \le \sqrt{E_B/h}.
$$

前面的算术界给出阶数 $1\le j\le h$ 的贡献至多为 $O(\mathcal L^{-2})$。由于 $h\asymp\mathcal L$、$n^k\asymp\mathcal L$，乘以 $n^k$ 后总贡献趋于零，并且 $B/n^k\to\infty$。这正是次数为 $B$ 的实测矩充分条件。该推论把所需估计化为同一批零点纵坐标之差按相位周期 $2\pi/\log 2$ 取模后的统计量。这个统计量的所需渐近估计仍待解决。

等价地，可对每个固定的 $A\ge1$ 分别在 $B=\lfloor A\mathcal L\rfloor$ 处要求上述配对平均条件。配对平均超过一的部分是一个权重随 $B$ 增长的非负和，所以增长频带上的估计推出每个固定倍数下的估计。反过来，对每个整数 $a\ge1$ 取一个高度阈值，使得超过该高度时，$B=\lfloor a\mathcal L\rfloor$ 对应的超额乘 $\mathcal L$ 至多为 $1/a$。令这些阈值严格递增，在相邻阈值间取频带 $\lfloor a\mathcal L\rfloor$，就有 $B/\mathcal L\to\infty$，且超额满足所需的消失率。
