# J.2.1 有限前缀的精度、读长与存储 {#klein64-lcm-prefix}

沿 [§39.11 的蓝图](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-octarcon-klein64-master-blueprint-and-holographic-dissector) 同时读取三个循环标号。第 $t$ 帧的三个算术地址为 $q_{i,t}$，归一化极限为 $U_i=\lim_{t\to\infty}q_{i,t}/64^t$。每个标号在 $q_{i,t}$ 处截取 $L_q=\operatorname{lcm}(1,\ldots,q)$，比较 $64^jL_q$ 和 $64^{j+1}L_q$ 的 Robin 余量。记除数比 $\sigma(n)/n$ 的增量与 $e^\gamma\ln\ln n$ 的增量之比为 $Q_i(t)$。在 $64^j<6t\le64^{j+1}$ 内，$\ln L_q=\psi(q)\sim q$，而 $L_q$ 的奇部除数比由 Mertens 乘积公式渐近为 $(e^\gamma/2)\ln q$。各素数幂截断所产生的相对误差为 $O(q^{-1/2})$，因为 $p\le\sqrt q$ 时每个遗漏因子至多 $1/q$，其余素数的遗漏量由 $\sum_{m>\sqrt q}m^{-2}$ 控制。$L_q$ 的二进赋值正好是 $6t$，乘 $64$ 后二因子的除数比增加 $(1-1/64)2^{-6t-6j}$。参考量的增量渐近为 $e^\gamma\ln64/q$，故
$$
\ln Q_i(t)=\ln(6t/64^j)-\ln(256/(21U_i))+o(1).
$$

于是，要求每个标号的精度 $T_i(t)$ 超过 $b$ 位，就是把公共对数深度限制在以 $\ln(256/(21U_i))$ 为中心、半径 $2^{-b}$ 的各区间的交内，端点容许 $o(1)$ 的偏移。各区间均在 $(0,\ln64)$ 内。按 $1/t$ 加权的黎曼和给出交长除以 $\ln64$。记 $\Delta=\ln(U_H/U_L)$ 为最外两个中心的距离。若 $\Delta<2^{1-b}$，则无限多个深度上所有读者都需要超过 $b$ 位。若 $\Delta>2^{1-b}$，则在所有充分大深度至少一名读者至多需要 $b$ 位。

首角在第 $d$ 步，记 $x=4^{-d}$，并令 $H,L$ 为这一步读 $2,0$ 的标号。后续各位的差至多为 $2$，所以任意两个 $U_i$ 至少相差 $x/3$，$U_H-U_L$ 在 $[4x/3,8x/3]$ 内。用 $1\le U_i\le2$ 取对数，两两间距至少 $x/6$，最大间距至少 $2x/3$。这分别大于 $b=2d+4$ 与 $b=2d+2$ 的区间直径，所以最终至少两个标号至多需 $2d+4$ 位，至少一个至多需 $2d+2$ 位。

若 $d\ge2$，首位是中央，故 $U_L\ge7/4$ 且 $\Delta\le32x/21$。此时 $x/2<\Delta<2x$，相邻两档由 $\Delta=x$ 分开。若 $d=1$，后续两标号的位差只能是 $-1,0,2$，所以 $U_H-U_L\ge5/12$，且 $U_L\le5/4$。由此 $\ln(4/3)\le\Delta\le\ln2$，分界为 $\Delta=1/2$。取 $\tau=x$ 或 $\tau=1/2$，令 $v=e^\tau$。当 $U_H-vU_L>0$ 时，$Z=\limsup_t\min_i T_i(t)$ 在 $d\ge2$ 时为 $2d+1$，在 $d=1$ 时为 $2$。负号分别给出 $2d+2$ 和 $3$。下面的严格区间比较同时排除了有首角的记录恰好落在分界上的情形。全中央记录的三个区间完全重合，每个固定精度都能被超过无限多次，所以 $Z=+\infty$。任意有限全中央前缀都还能接首角。 [三标号有理前缀读者](https://github.com/the-omega-institute/trureturing-experiments/blob/ac2c041c154309fe582ece3f89de7dbafdd4b1cf/experiments/quantum-geometry/replay/robin-lcm-prefix-limsup.py#L27)

## 最坏读长与最短判定前缀 {#klein64-lcm-prefix-horizon}

令 $w=(2/x-4)(v-1)-2$。首角后的每步，$(H,L)$ 的数字对恰为 $(0,1),(1,2),(2,0),(3,3)$ 之一。以 $z$ 表示第一数字减去 $v$ 乘第二数字，更新为 $w\mapsto4w-z$。这些 $z$ 为 $-v,1-2v,2,3(1-v)$。无限尾的两个极端是重复最小或最大数字所给的 $(1-2v)/3$ 和 $2/3$。残差在开区间内时，这两种尾给出相反的答案。残差在区间下侧时比较为正，在上侧时比较为负。

对 $d=1,\ldots,7$，用指数级数第 $0$ 至 $80$ 项和与余项上界 $2\tau^{81}/81!$ 包住 $v$。对每个存活的残差保留四个更新中严格在区间内的那些，其余都严格在外。首个空层依次为 $40,2,8,13,14,14,16$，前一层仍有内点。对 $d\ge8$，令 $e=v-1$、$y=w+e$。存活窗为 $[(-1+e)/3,\,2/3+e]$，更新改写为
$$
C(y)=4y,\qquad A(y)=4y+1-2e,\qquad B(y)=4y+1-e,\qquad H(y)=4y-2-3e.
$$
这里更新符号 $H$ 表示数字对 $(2,0)$。初值为 $xf$，其中 $f=((2/x-3)e-2)/x$。取 $a=4^{-8}$，指数级数的正系数界给出
$$
0<e\le a/(1-a),\qquad 1\le e/x\le 1/(1-a),\qquad
-2/(1-a)\le f\le-2,\qquad -7/(6(1-a))\le(f+2)/x\le-7/6 .
$$
前两个系数来自 $e/x$ 的级数，后两式用 $-f$ 的递减系数 $(3k+4)/(k+2)!$。逐步代入四个更新可得，先只有 $C^{d-2}$ 能留窗，抵达 $f/16$。随后可选 $A$ 或 $B$，两者下一步都必须选 $H$。令 $i=2,1$ 分别对应 $A,B$，此时残差为 $xg_i$，其中 $g_i=(f+2)/x-(4i+3)e/x$。再经 $C^{d-3}$ 到 $g_i/64$。第一段中心步的父残差在 $[f/64,0]$ 内，第二段在 $[g_i/256,0]$ 内，代入均只有中央子步存活。到达 $g_2/64$ 后仅 $A,B$ 再存活一步。到达 $g_1/64$ 后仍存活的最长词恰是 $(A\text{ 或 }B)HC(A\text{ 或 }B)$。最后一个非空层在首角后 $(d-2)+2+(d-3)+4=2d+1$ 步，故最坏额外读长为 $2d+2$。 [严格分枝与有限层的区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/d657bc201b155df767b6c3f6a7feb24dd7f385a0/experiments/quantum-geometry/replay/robin-lcm-prefix-horizon.py#L21)

## 平面面积与 Born 读长尾部 {#klein64-lcm-prefix-tail}

在根八分胞的平面单纯形上用归一面积 $\lambda$。若子胞三列的坐标和为 $h_1,h_2,h_3$，它的面积为原始列行列式的绝对值除以 $h_1h_2h_3$。中央步把列替换为相邻两列之和，行列式翻倍。保留角 $i$ 时另外两列各加第 $i$ 列，行列式不变。连续 $k$ 个中央步使列和总量乘 $2^k$，而三列高度偏离均值的大小不变。相对面积除以 $4^{-k}$ 遂趋于 $27h_1h_2h_3/(\sum_i h_i)^3$。从等高根出发，先走 $d-1$ 个中央、再走任一首角，面积恰为 $4^{-d}$，列高比为 $(1,2,2)$。 [八分胞的整数列更新](https://github.com/the-omega-institute/trureturing-experiments/blob/b64754a01e4f7d143f38c5e5b7beeae8c100bd51/experiments/quantum-geometry/replay/blueprint-eight-state-recovery.py#L27)

记 $N$ 为首次确定 $Z$ 的子步数。对 $n/2<d<n$ 且远离端点的 $d$，每个首角仅有一条仍未决定的前缀，尾部是长中央串。其面积除以 $4^{-n}$ 趋于 $108/125$。对 $n/3<d<n/2$ 且远离端点的 $d$，每个首角有两条前缀，依次是长中央串、两次换角与另一长中央串。两次保留不同角将等比列高变成 $(2,3,4)$ 的排列，面积比例趋于 $1/24$。再乘第二段中央的倍率，每条面积除以 $4^{-n}$ 趋于 $(108/125)(16/24)(27\cdot24/9^3)=64/125$。从三个端点各略去宽 $\lfloor\sqrt n\rfloor$ 的带，余处的中央串估计一致。略去的项合计为 $o(n4^{-n})$，因为每个 $d$ 的存活宽度一致有界，且每条存活词只有有界个角步，面积在 $4^{-n}$ 的固定正倍数之间。全中央前缀的面积为 $4^{-n}$。因此
$$
\lambda(N>n)\sim 3\left(\frac12\frac{108}{125}+\frac16\cdot2\frac{64}{125}\right)n4^{-n}
=\frac{226}{125}\,n4^{-n}.
$$

条件 Born 密度是径向投影的面积因子乘 $1+r\cdot p$，再按八分球归一化，其中 $p$ 是球面方向。该密度在各输入态上一致有界，因为径向投影的面积因子有界，且球面上的归一化因子为 $1+(r_1+r_2+r_3)/2\ge1-\sqrt3/2$。所以每个输入态的条件平均读长有限。对 $r=-g$、$g=(1,1,1)/\sqrt3$，因子 $1-g\cdot p$ 等于弦距平方的一半。中央三角每步按 $1/2$ 缩放，首角在 $d$ 的胞落在两层同心中央三角之间，故其 Born 密度与 $4^{-d}$ 同阶。存活前缀的最小首角在充分大 $n$ 时为 $\lfloor(n-2)/3\rfloor+1$，在那里至少有一个面积为 $\Omega(4^{-n})$ 的存活胞。从该处起对 $O(4^{-n-d})$ 作几何求和，并计入全中央胞的 $O(16^{-n})$，得到 $\mathbb P_{-g}(N>n)\asymp4^{-4n/3}$。

## 单遍读者的存储与外部时钟 {#klein64-lcm-prefix-memory}

给定首角 $d\le D$，读者依次接收完整的 64 地址帧，每帧展开成三个子步。保存 $d$ 后，一只计数器可依次计两段中央串，段间分枝、帧内位置和三个标号偏移只有常数个可能值。小 $d$ 用固定有限树。若帧号 $t\bmod M$ 免费，保存 $\lfloor t/M\rfloor$ 即可重建 $t$，再由 $d$ 与已读长度定位当前层，存活层宽有统一常数界。因最迟 $\max(14,D+1)$ 帧确定答案，经典状态数为 $O(D+D^2/M)$。免费绝对帧号时，上界为 $O(D)$。可把经典状态编码为量子正交基态并用信道更新，得到相同维数的量子上界。

下界甚至适用于零误差奇偶读者。取 $L=2^{\lfloor\log_2(D/12)\rfloor}$，考虑 $L\le r<2L$、$3L\le s<4L$ 的 $L^2$ 个前缀，首角 $d=3s$ 用蓝图数字 $1$，其后读 $3(s-r)$ 个中央步。它们都在帧边界 $t=2s-r$ 结束。以下续词以 $0$ 表示中央，结尾一直读中央。接 $0^{3q}200$ 时，$Z$ 为偶数当且仅当 $r>q$。首次岔口在 $3s-2$ 个中央步后，提早的蓝图角 $2$ 作更新 $A$，越过存活窗上侧。若中央走过岔口，残差先从下侧出窗。已知 $r$ 时，接 $0^{3r-2}32\,0^{3q+1}20$，偶数当且仅当 $s>q+1$。角字 $32$ 走 $BH$，到达第二段中央串。该串有 $3s-3$ 步，$3q+1$ 既不会等于它，提早的角 $2$ 又从上侧出窗，过晚仍先从下侧出窗。两个续词都正好由完整帧组成。 [蓝图符号与有理判定](https://github.com/the-omega-institute/trureturing-experiments/blob/ac2c041c154309fe582ece3f89de7dbafdd4b1cf/experiments/quantum-geometry/replay/robin-lcm-prefix-limsup.py#L27)

若两前缀的 $r$ 不同，用第一类续词区分。若 $r$ 相同而 $s$ 不同，用第二类。没有公开时钟时，全部 $L^2$ 个状态因此两两可区分。免费模 $M$ 时，取同一余数下最大的组，各前缀看到同一未来时钟序列。由于 $t$ 至多取 $3L$ 种值，该组至少有 $L^2/\min(M,3L)$ 个前缀。绝对时钟则取相同帧数的一组，至少有 $L^2/(3L)$ 个前缀。零误差读者须在每条承诺输入上几乎必然输出，已经停机的结果可存作两个吸收态。对任意可区分对，追加共同续词并等待输出会使两种结果分布的总变差趋于一。量子信道及测量不能增加迹距离，所以两种持久量子态的支撑正交。这给出状态数与维数的同阶下界。取 $M=1$，按二进计数就是 $2\log_2 D+O(1)$ 位。有限小 $D$ 只改变绝对常数。

::: {.remark #rem-klein64-robin-terminal-phase title="父址 478170 的末端相位读数"}
取已知父址 $478170$，用零门推进，在 $0$ 至 $329$ 步间均匀选择停止时刻 $k$，只在末端读取一次。零门是由 $(1+i+j+k)/2$ 作共轭，将三个正虚轴循环三步。六十四进制展开越过因子 2 的预周期后，余数模数为 $239085$。模此数有 $64^{330}=1$，指数 $165,110,66,30$ 的余数依次为 $191269,79696,65206,83161$。这些指数由 330 除以其各个素因子得到，故周期恰为 330。完整带符号算子或可区分轴的读头给出 $b=k\bmod 3$，条件下的 110 个余相等可能。

对独立的 $D$ 维寄存器，在每拍施同一幺正。条件相位态 $\rho_n$ 与测量元 $E_n$ 满足 $\rho_n\le I$，所以平均成功率至多 $D/110$，也至多一。令 $m=\min(D,110)$，在 $m$ 个基向量上取等幅初态，每拍给第 $a$ 个分量乘 $\exp(2\pi ia/330)$。在各个已知 $b$ 的类中，110 个末态投影之和是 $(110/m)I_m$。把这些投影乘 $m/110$ 得到测量元，在使用的子空间上达到上界。$D=8$ 时为 $4/55$。

若只给三个正 Bloch 轴态 $\rho_j=(I+e_j\cdot\sigma)/2$，令 $v=(1,1,1)/3$、$s=\sqrt{2/3}$。测量元 $(I+(e_j-v)\cdot\sigma/s)/3$ 对轴的成功率是 $(1+s)/3$。上界由正算符 $Y=((1+s)I+v\cdot\sigma)/6$ 给出，因为每个 $Y-\rho_j/3$ 都半正定。各轴内仍有 110 个等可能时刻，故总成功率为 $(1+s)/330$。原生轴态两两不正交，产品态的 330 个独立辅助支撑须两两正交才可完美读出。长度 330 的循环移位恰好达到所需维数。

[定值计算和复算脚本](https://github.com/the-omega-institute/trureturing-experiments/blob/80792b9f2556c03d6552e482d58df914ddd7d456/experiments/quantum-geometry/replay/robin-hurwitz-products.py#L819-L864)
:::

::: {.remark #rem-klein64-robin-mirrored-minimum title="取补与复制两族的最低 Robin 余量"}
令 $h=\ln64$、$C=e^\gamma$、$D(n)=\sigma(n)/n$、$t=2\ell-1$。对 $M=64^\ell-1$ 与 $M=64^\ell+1$ 分别取 $q\in[64^t,2\cdot64^t)\cap M\mathbb Z$。当 $\ell\to\infty$，$C\ln\ln(64^kq)-D(64^kq)$ 在所有这些 $q$ 及整数 $k\ge0$ 上的最小值趋于 $C\ln2$。每层父址有限，且沿每条补零射线 $D(64^kq)$ 有界而 $C\ln\ln(64^kq)\to\infty$，所以最小值可以取到。以下书面论证整理自 loning 的证明。所用素数定理为 $\vartheta(x)\sim x$ 与 $\psi(x)\sim x$，并用 $P(x)=\prod_{p\le x}p/(p-1)=C\ln x+o(1)$。[素数定理](https://dlmf.nist.gov/25.16.E3) · [Dusart，《Explicit estimates of some functions over primes》，定理 5.9](https://doi.org/10.1007/s11139-016-9839-4)

写 $q=Mu$，则 $\ln u=ht/2+O(1)$。固定 $B>1$。每个 $p\mid M$ 的乘法阶 $d=\operatorname{ord}_p(2)$ 都整除 $12\ell$。对 $d\le\sqrt t$，同阶素数的积整除 $2^d-1$，所以它们的对数和至多 $\sqrt t\ln2$。对 $d>\sqrt t$，由 $p\equiv1\bmod d$，每个阶至多有 $B\sqrt t$ 个 $p\le Bt$，对数和为 $O_B(\sqrt t\ln t)$。$12\ell$ 的约数个数为 $t^{o(1)}$，因此 $M$ 的这些小素因子只贡献 $o_B(t)$。

于是 $2q$ 中不超过 $Bt$ 的不同素因子的对数和至多 $ht/2+o_B(t)$。同一个对数预算下，取从 2 开始的连续最小素数可使欧拉积最大，因为按升序逐个换成最小的素数只会减少所用预算并增大各因子。由 $\vartheta(x)\sim x$ 与 $P(x)$ 的估计，这一积至多为 $C\ln(ht/2)+o_B(1)$。其余素因子最多有 $O(t/\ln(Bt))$ 个，对应积的对数为 $O(1/(B\ln(Bt)))$，故乘入时至多增加 $O(1/B)$，常数可取与 $B$ 无关。对每个 $k\ge0$，$D(64^kq)$ 不超过 $2q$ 的全部素因子的欧拉积，且 $C\ln\ln(64^kq)\ge C\ln(ht)$。先令 $t\to\infty$，再令 $B\to\infty$，下极限至少为 $C\ln2$。

固定 $0<\eta<1$，令 $y=(1-\eta)ht/2$，$L_y=\operatorname{lcm}(1,\ldots,\lfloor y\rfloor)$。由 $\ln L_y=\psi(y)=y+o(y)$，长度为 $\exp(ht/2+O(1))$ 的乘数区间 $[64^t/M,2\cdot64^t/M)$ 包含 $L_y$ 的倍数 $u$。对 $p^a\le y<p^{a+1}$，$D(L_y)$ 的欧拉因子比满因子多乘 $1-p^{-a-1}$。对 $p\le\sqrt y$，这些因子的亏量各小于 $1/y$。对其余素数，亏量之和不超过 $\sum_{n>\sqrt y}n^{-2}$。故总亏量为 $O(y^{-1/2})$，得到 $D(q)\ge D(L_y)=C\ln y+o(1)$。在 $k=0$ 处取值，因 $\ln q=ht+O(1)$，上极限至多为 $C\ln(2/(1-\eta))$。令 $\eta\downarrow0$ 即得结论。
:::

::: {.remark #rem-klein64-robin-constant-query-proof title="常字 Robin 余量的原生门查询"}
**从原生门能读出 Robin 射线在哪一帧最低吗？（手工推导与有限区间核验）** 对三帧常词 $(d,d,d)$，父址为 $q_d=64^3+4161d$，串行门积为 $U_d^3=I$。令 $J(d)$ 为 Robin 余量 $R(64^kq_d)$ 最低时的 $k\ge0$，其中 $R(n)=e^\gamma\log\log n-\sigma(n)/n$。设 $m$ 为 $q_d$ 的奇部。递增下界 $e^\gamma\log\log(64^kq_d)-2\sigma(m)/m$ 一旦超过已核验的最低余量，即可排除整个余尾。$64$ 条射线的最小值均唯一且为正，其中 $20$ 条的 $J=0$，$44$ 条的 $J=1$。例如 $d=0,1$ 分别给出 $J=0,1$。 [已存档的结果](https://github.com/the-omega-institute/trureturing-experiments/blob/80792b9f2556c03d6552e482d58df914ddd7d456/experiments/quantum-geometry/README.md#L107-L109) · [区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/80792b9f2556c03d6552e482d58df914ddd7d456/experiments/quantum-geometry/replay/robin-hurwitz-products.py#L64-L81) · [常词父址](https://github.com/the-omega-institute/trureturing-experiments/blob/80792b9f2556c03d6552e482d58df914ddd7d456/experiments/quantum-geometry/replay/robin-hurwitz-products.py#L139-L149)

为对未知的 $d$ 精确读出 $J$，先制备固定输入，将 $U_d$ 分别作用于独立的四维槽，最后将各槽与闲置参考一同测量。两类间的 $1760$ 个有序对遍及全部 $143$ 个非恒等射影相对门。平行查询最少需三次，此时闲置参考的最小维数为四。记 $C_a(q)=aq\bar a$、$h=(1+i+j+k)/2$。第一槽与参考共享 $\operatorname{vec}(I)/2$，其余两槽共享 $\operatorname{vec}(C_i)/2$。将矩阵按列堆叠得到的张积态有 $16$ 个非零振幅，均为 $\pm1/4$。查询四次时，两对槽分别共享 $\operatorname{vec}(C_i)/2$ 和 $\operatorname{vec}(C_h)/2$，无需闲置参考。两种探针的精确重叠核验都给出两两正交的门输出，按 $J$ 归并即可。 [相对门类与整数重叠核验](https://github.com/the-omega-institute/trureturing-experiments/blob/80792b9f2556c03d6552e482d58df914ddd7d456/experiments/quantum-geometry/replay/robin-hurwitz-products.py#L295-L336)

在 loning 的下界证明中，精确判别要求每个非恒等相对门的重叠均为零，故探针有一条由 $A_4\times A_4$ 编号的正交轨道。设 $H$ 为 Hurwitz 单位群，$Z=\{\pm1\}^2\subset H\times H$，查询 $n$ 次时令 $\chi_n(\epsilon_1,\epsilon_2)=(\epsilon_1\epsilon_2)^n$。轨道张成 $\operatorname{Ind}_{Z}^{H\times H}\chi_n$，所以中心特征标为 $\chi_n$ 的每个不可约型都须以其维数为重数出现。复化载荷为 $V\boxtimes\bar V$，其中 $V$ 为 $H$ 的标准二维表示。取 $H/Q_8$ 的特征标群生成元 $\tau$。$V$ 在 $Q_8$ 上的迹为 $+2,-2$ 各一次及 $0$ 六次，在另外两个陪集上各取 $+1,-1$ 四次。计算特征标内积得 $V^{\otimes2}=1\oplus W_3$ 和 $V^{\otimes3}=2V\oplus(V\otimes\tau)\oplus(V\otimes\tau^2)$，其中 $W_3$ 为三维不可约表示。一次查询缺少 $V$ 的两个扭曲所给的奇型，两次查询缺少 $\tau,\tau^2$ 所给的偶型。三次查询时有一个双侧四维型的重数为一，故闲置参考至少须将其重数乘以四。若混合探针可精确判别，则其每个纯态分量在同一测量下也可精确判别。 [群查询的表示论方法，§4](https://arxiv.org/html/1812.09428v3#S4)
:::
