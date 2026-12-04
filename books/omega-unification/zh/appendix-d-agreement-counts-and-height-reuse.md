# D.8.1 从相符记录辨认共用高度

令 $p$ 依次取 $2,3,5,7,11,13$，逐位比较两组符号并保留每个相符标记的素数标签。第一组符号都用 $\Gamma$，第二组在隐藏子集 $M$ 上复用 $\Gamma$，其余位置使用同一次独立抽取的 $\Gamma'$。两次抽样均从不超过 $T$ 的正零点纵坐标中按重数均匀抽取，$M$ 与两次抽样独立。给定 $M,\Gamma,\Gamma'$，十二个符号独立生成，使用高度 $\gamma$ 的素数 $p$ 位置取均值 $\cos(\gamma\log p)$。

## 有限截高下的带标签读数

有限截高时，各位置仍通过所抽的高度关联。把相符记为 $o_i=+1$，不符记为 $o_i=-1$。对任意位置集 $S$，设 $\chi_S(o)=\prod_{i\in S}o_i$，而 $c_S(h)=\prod_{i\in S}c_i(h)$、$d_S(k)=\prod_{i\in S}d_i(k)$ 分别是两种制备的均值乘积，空积为一。本例两种均值都是 $c_p(h)=d_p(h)=\cos(h\log p)$。

::: {.theorem #ou-agreement-finite-walsh-moment title="固定共享位置时的相符矩" lean="D5/S3/TotalVariation/SharedHeightAgreement.agreement_walsh_moments"}
给定共享集合 $M$，令高度 $h,k$ 独立地取有限多个值。给定高度后，各处的符号币独立。第一组在各处的均值为 $c_i(h)$。第二组在 $i\in M$ 处的均值为 $c_i(h)$，其余处为 $d_i(k)$。相符记录的矩满足
$$
\mathbb E[\chi_S(o)\mid M]=\mathbb E_h[c_S(h)c_{S\cap M}(h)]\,\mathbb E_k[d_{S\setminus M}(k)].
$$
:::

::: {.proof #proof-ou-agreement-finite-walsh-moment}
给定两个高度和复用集合后，每一位的相符符号是两次独立抛币的乘积。把 $S$ 中各位的条件均值相乘，依高度 $h$、$k$ 分组；两个高度独立，故平均可拆为所示两因子。 完整证明由 Lean 内核检查。
:::

::: {.theorem #ou-agreement-finite-cell-recovery title="由相符矩恢复逐格概率" lean="D5/S3/TotalVariation/SharedHeightAgreement.agreement_cell_reconstruction"}
在同一设置中，若共有 $n$ 个位置，则每个指定记录 $r\in\{-1,+1\}^n$ 的条件概率为
$$
\Pr(o=r\mid M)=2^{-n}\sum_{S\subseteq\{1,\ldots,n\}}\chi_S(r)\,\mathbb E_h[c_S(h)c_{S\cap M}(h)]\,\mathbb E_k[d_{S\setminus M}(k)].
$$
:::

::: {.proof #proof-ou-agreement-finite-cell-recovery}
记录恰为 $r$ 的指示函数等于 $\prod_i(1+r_i o_i)/2^n$。展开乘积，每选取一个子集 $S$ 就得到一项 $\chi_S(r)\chi_S(o)$，再取条件平均并代入前一式即可。 完整证明由 Lean 内核检查。
:::

以 $M$ 为列、$r$ 为行，此式给出实际有限截高信道的每一项。

在哪些截高上，记录能确定每种复用掩码的概率？记抽到的两个高度为 $z=(h,k)$。由于高度抽样独立于掩码，每个掩码共用同一归一化概率律 $w_z$。在素数位置 $i$，重抽时相符符号的条件均值为 $x_i(z)=c_i(h)d_i(k)$，复用时为 $y_i(z)=c_i(h)^2$。以 $S$ 为行、$M$ 为列的矩阵 $B$ 给出每个掩码下 $\chi_S$ 的条件矩。行列采用相同的子集顺序时，行列式分解为
$$
 \det B=\prod_{S}\delta_S,\qquad
 \delta_S=\sum_z w_z\prod_{i\in S}(y_i(z)-x_i(z)).
$$
空集因子为一。在全部掩码的概率单纯形上，矩映射为单射当且仅当每个非空子集的因子都非零。Walsh 反演说明同一判据也适用于观测词的分布。[已冻结的行列式分解](lean:D5/S3/TotalVariation/HeightReuseIdentifiability.mask_moment_determinant) · [已冻结的概率单纯形判据](lean:D5/S3/TotalVariation/HeightReuseIdentifiability.mask_moment_identifiability)

只取第一枚正零点时，重抽与复用给出同一条件均值，所有非空因子均为零。加入第二枚正零点后，直接计算得其中 $28$ 个为负，其余为正。因此包含端点的截高最早在第二枚正零点处就能识别全部掩码概率。对这里的六个素数，$T=200$（79 个纵坐标）与 $T=600$（341 个纵坐标）时所有因子均严格为正。两次都是取全六个素数时因子最小，分别约为 $0.003100$ 与 $0.004218$。因此这两个有限实验都能区分任意两种不同的掩码概率律。[有限截高校准](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7311628417)

`ARGUED` 由 [@thm-ou-ch03-imported-rh]，$x^\rho/\sqrt{x}$ 给出相位 $x^{i\gamma}$。[附录 C.1 的尖截断估计](appendix-c.md#尖截断的陆道和)使六个不同素数的相位在极限中具有乘积均匀分布。因此给定 $M$ 后六位相符标记在极限中独立。按“不符、相符”排列行，按“重抽、复用”排列列，单位置的信道及其逆为
$$
K=\begin{pmatrix}1/2&1/4\\1/2&3/4\end{pmatrix},\qquad
K^{-1}=\begin{pmatrix}3&-1\\-2&2\end{pmatrix}.
$$
六位极限信道为 $K^{\otimes6}$。在充分大的有限截高，实际信道收敛至这个可逆矩阵。校准实际矩阵后，带标签记录的联合分布就确定全部 $64$ 项混合权重。

读数需要多精确？对有限实矩阵 $L$，令 $\|e\|_{\mathrm{TV}}=\tfrac12\sum_i|e_i|$。总质量为零且范数为一的误差 $e$ 是两个概率向量之差，$Le$ 因而是列差的凸组合。反过来，任意两列的差都可由两个点质量之差产生。故对 $C\ge0$，所有零和误差都满足 $\|Le\|_{\mathrm{TV}}\le C\|e\|_{\mathrm{TV}}$，恰当且仅当任意两列间的总变差都至多为 $C$。[冻结的列距判据](lean:D5/S3/TotalVariation/HeightReuseInverseGain.signed_gain_iff_columns)

::: {.theorem #ou-agreement-tensor-inverse-gain title="相符记录的张量逆增益" lean="D5/S3/TotalVariation/HeightReuseInverseGain.height_reuse_tensor_gain"}
对 $n+1$ 个位置取 $V=(K^{-1})^{\otimes(n+1)}$，其中 $n\ge0$ 为整数。给定 $C\ge0$，对所有零和实误差 $e$ 有 $\|Ve\|_{\mathrm{TV}}\le C\|e\|_{\mathrm{TV}}$ 的充要条件为 $4\cdot5^n\le C$。
:::

::: {.proof #proof-ou-agreement-tensor-inverse-gain}
含 $k$ 个相符的逆列的绝对值和为 $5^{n+1-k}3^k$。全不符列与仅一处相符的列逐行异号，且两者的列质量最高，故任意两列的总变差距离至多为 $(5^{n+1}+3\cdot5^n)/2=4\cdot5^n$，这对列恰好取等。 完整证明由 Lean 内核检查。
:::

六个位置时，含 $k$ 个相符标记的逆矩阵列其 $\ell^1$ 范数为 $5^{6-k}3^k$。取没有相符标记的列 $v_0$ 和仅在素数 $13$ 处相符的列 $v_1$，它们的对应项异号，给出 $(5^6+3\cdot5^5)/2=12500$。从均匀混合 $u$ 出发，$u+(v_0-v_1)/10^5$ 的最小权重为 $1181/200000$，两种混合的总变差为 $1/8$，记录分布仅差 $10^{-5}$。这个增益是极限值，实际标定信道的增益随截高增大而趋于它。对上面两个有限截高，逐对比较实际逆矩阵的列，最坏放大倍数约为 $87890.55$ 与 $49121.21$。两次均由全不符与仅在素数 $13$ 相符的记录唯一达到。 [六位信道推导与精确算例](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7306051951)

回到给定复用掩码后各门独立的极限实验，保留六个门的标签。有限截高时应把逐门翻转施加在前面标定的联合信道上。设第 $i$ 门的相符位独立地以标定概率 $\eta_i\in[0,1]$ 翻转，翻转也与掩码和相位独立。新抽样门报告相符的概率仍为 $1/2$，复用门则为 $3/4-\eta_i/2$。当 $\eta_i=1/2$ 时两列相同，无法恢复此门的复用状态。当 $\eta_i>1/2$ 时将报告位取反，所得误报率为 $1-\eta_i$。在处理后的各率均小于 $1/2$ 时，令 $t_i=2/(1-2\eta_i)$、$w_i=1+2t_i$。按不符、相符排列两列，单门逆矩阵的新抽样行为 $(1+t_i,1-t_i)$，复用行为 $(-t_i,t_i)$。取达到最高误报率的一门 $j$，乘积逆矩阵对零和误差的锐总变差放大倍数为 $\prod_i w_i-\prod_{i\ne j}w_i$。全不符与仅在门 $j$ 相符的两份记录达到此界。若每门均有一成误报，放大倍数由 $12500$ 增至 $6^6-6^5=38880$。[冻结的单门反演](lean:D5/S3/TotalVariation/HeterogeneousHeightReuseNoise.inverse_gate_cancels_flips) · [冻结的锐增益](lean:D5/S3/TotalVariation/HeterogeneousHeightReuseNoise.heterogeneous_reporting_gain)

## 十二档加权余数的秩与误差 {#ou-twelve-bin-signed-spectral-weights-rank}

在[共用谱高度的三块实验](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md#ou-twelve-bin-signed-spectral-weights)中，目标是从路线与参考成功次数的加权余数恢复前十项带符号谱权。下面沿用该实验的翻转率与时钟标定，计算各权重在报告直方图中的响应。

用 $1+u,1+v$ 分别作路线与参考计数的生成变量。翻转后以 $m=f+(1-2f)p$、$e'=(1-2f)e$ 代替 $p,e$。一个均值为 $m$、协方差为 $\nu$ 的比特对给出 $(1+mu)^2+\nu u^2$。两种协方差排列的路线多项式的半差为 $2M(1+mu)(e'u)^3$，其平均等于一次转弯的多项式。对三个符号取平均后，控制量只乘在三个半差与参考多项式的乘积上。取 $u=t-1$、$v=t^2-1$，再模 $t^{12}-1$ 归并系数，得到直方图对 $w_i$ 的线性映射。

十个互异的 $x_i$ 允许把列变换到插值多项式基。五个偶次方向在 $h=0$ 时即有响应，四个低次奇方向从 $h^2$ 起有独立响应。余下方向的二次项正比于 $K_*-K$，在 $K=K_*$ 处消失。对模十二、参考系数为二的读数，精确证书把一个三次行列式在 $[-146,-143]$ 上的四个 Bernstein 系数都夹在 $(-7\cdot10^{27},-6\cdot10^{27})$ 内。这个区间覆盖 $|K-K_*|\le1$。行列式处处非零，结合 $\mathbb E Y^3=3/2$ 即得独立的三次响应。最小奇异值在整个标定区间内为 $\Theta(h^2(|K-K_*|+h))$。直方图对 $K$ 的导数为 $O(h^2)$，所以用均值校准后，权重在总体报告的欧氏误差下仍有最坏逆增益 $\Theta(h^{-3})$。

至多十档的直方图在归一化后至多给出九个线性坐标。十一档时，路线系数或参考系数为零会使响应降秩。其余情形可重排档号，使路线系数为一而参考系数为 $1$ 至 $10$。这十种选择的五个奇次列各除以 $T^2$ 后，行列式的极限都有一个随 $K$ 穿过 $K_*$ 变号的因子，故充分小的正 $h$ 下，区间内各有一个精确的秩损失。把核向量缩放到 $|w_i|\le\mu_{\gamma_i}$，便得到非零控制量与零控制量的共同报告。十二是保留同一均值时固定整数线性余数的最少档数。零控制量下两条路线依然可以同报，即使将共同记忆线取为一次转弯的末端指针，且两末端指针的弦距平方取 $1764/48841$，使正交补份额相差 $85377600/2385443281$。[多项式、Bernstein 系数的精确符号与合成高度复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7338262119)

## 三个独立抽样块怎样分辨镜像谱？ {#ou-exposure-mirror-sampling}

`MODEL` 仍取等距曝光，让三个时刻各有一个谱标签。沿单位四元数球面从 $1$ 绕 $j$ 转到 $q_+=(3+j)/\sqrt{10}$，折路再左乘 $(1+k)/\sqrt2$ 到 $q_-=(1+k)(3+j)/\sqrt{20}$。两条路线的霍普夫指针 $v=qkq^{-1}$ 分别为 $(3,0,4)/5$ 和 $(0,3,4)/5$，都给出轴向读数 $4/5$。在已配准的横轴上用 $\sigma=5(v_x-v_y)/3$ 选取谱制备的符号。

由经典 RH [@thm-ou-ch03-imported-rh] 取带符号纵标，按解析重数计入全谱或闭截断 $|\gamma|\le T$。设 $B=1/16$、$h(\gamma)=(3B/4)\operatorname{sinc}^4(B\gamma/4)$，其中 $\operatorname{sinc}(u)=\sin(u)/u$ 在零处取一。以 $N=\sum_\gamma h(\gamma)$ 归一化，令 $p_0=h/N$、$p_\sigma(\gamma)=p_0(\gamma)[1-\sigma\sin(B\gamma)/2]$，每项对应一个零点副本。反射配对保持重数，故两律互为镜像，特征函数互为共轭，裸梅林功率相等。[反射恒等式](lean:D5/S3/Zeros/CompletedZeta.xi_reading_reflection)

在 $t_1=\log 2$、$t_2=t_1+1/32$、$t_3=t_1+1/16$ 保持共同的复平面定向。每次试验的 $P_j=e^{\mathrm i(t_j\Gamma_j+\alpha+\beta t_j)}$ 共用截距和斜率，先在该次试验内算 $U=P_1P_3\overline{P_2}^{\,2}$ 再取平均。等距消元逐次成立，容许 $\alpha,\beta$ 随试验变化。

`ARGUED` 先按分块制备抽样。每块从同一路线的 $p_\sigma$ 独立抽一次，并在块内复用。一块时 $U=1$。任一固定两块分法的指数角都形如 $a(\Gamma-\Gamma')$，交换两次独立抽样即反号，因此反射谱给出同一乘积分布。混用这些一块或两块分法时，只要两路使用相同的分法权重，仍然同分布。

三块时，以 $F_\sigma(t)=\mathbb E_{p_\sigma}e^{\mathrm it\Gamma}$ 记特征函数，乘积均值为 $F_\sigma(t_1)F_\sigma(t_3)\overline{F_\sigma(t_1+t_3)}$。其余弦和的傅里叶窗只遇到素数幂 $2,4$。显式公式计入平滑项，四次 sinc 衰减控制截外权重。对全谱或任意 $T\ge8192$ 的闭截断，区间界给出三块均值的虚部在直路小于 $-9.5\times10^{-6}$，在折路大于 $9.5\times10^{-6}$。因此各有一半试验三次独立抽样、另一半只抽一次时，总体虚部均值的异号裕量各超过 $4.75\times10^{-6}$。每项相位的误差若至多为 $10^{-6}$ 弧度，乘积角误差至多为 $4\times10^{-6}$ 弧度，虚部总体均值的偏移至多为 $4\times10^{-6}$。这给出总体读数的符号保证。有限样本的误差还取决于试验的抽样方式。[显式公式、截尾界与有理区间计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291965784)

同样的三个单处边际允许精确碰撞。仍各用一半试验，但三块时改从 $p_0$ 独立抽取，一块时改从 $2p_\sigma-p_0=p_0[1-\sigma\sin(B\gamma)]$ 共抽一次。后一律非负且总质量为一，混合后每个位置的边际仍是 $p_\sigma$。三块分支在两路使用同一制备，一块分支总给出 $U=1$，所以整个乘积分布完全相同。

## 盲时延处的定向参照 {#ou-blind-delay-shared-reference}

`MODEL` 比较圆四元数球面上的四分之一圆弧 $1\to j$ 与两段四分之一圆弧 $1\to i\to j$。它们都到达 $j$，末段入射单位切向分别为 $-1,-i$，在记忆线 $\operatorname{span}(1)$ 上的投影平方为 $1,0$。记路线标签为 $\sigma=+1,-1$。从各自抵达时刻起标定同一延迟。信号与固定取向的参照各用一个正零点纵标，按重数以 $h(\gamma)=(3B/4)\operatorname{sinc}^4(B\gamma/4)$ 加权，$B=1/16$，取全谱或闭截高 $0<\gamma\le T$、$T\ge1024$。以概率 $p$ 共用纵标，其余情况独立重抽。该选择独立于纵标和分析器指令。

取独立的公平符号 $A,J$，信号与参照分别用分析器指令 $A,JA$。每对各有独立均匀相位 $\phi$ 与公平符号 $\tau$。给定这些量和纵标后，四个符号独立。对于指令 $a$、取向 $b$ 和延迟 $t$，一对的两个条件均值为 $\tfrac12\cos\phi$ 和 $\tfrac12\cos(\phi+\tau\gamma t)+\tfrac14ab\tau\sin(\phi+\tau\gamma t)$。信号用 $b=\sigma$，参照用 $b=+1$。平均相位与 $\tau$ 后，该对的乘积均值为 $\cos(\gamma t)/8+ab\sin(\gamma t)/16$，单个符号均值为零。

`ARGUED` 用经典 RH 的实纵标。加权正弦和在 $t=\log 2-1/128$ 为正，在 $t=\log 2$ 为负。显式公式的正弦积分与截尾界给出两端的符号，连续性给出其中的盲时延 $t_T$，此处 $\mathbb E\sin(\gamma t_T)=0$。两路的单对符号同分布。合读时只保存 $J$ 与四个符号的乘积 $Z$。平均掉 $A$ 后，$\Pr_\sigma(J=j,Z=z)=[1+z(e+j\sigma m)]/4$，其中偶项 $e$ 两路相同，而

$$
\mathbb E_\sigma[JZ]=\sigma m,\qquad
m=\frac{p}{256}\mathbb E\sin^2(\gamma t_T).
$$

独立重抽的正弦乘积项是零均值的平方。共用时，$\sin^2 x=(1-\cos 2x)/2$ 把下界化为双倍时延的余弦窗，窗内唯一的素数幂是 $4$。计入平滑项与截尾，得到 $\mathbb E\sin^2(\gamma t_T)>103/200$。四格概率给出总变差恰为 $m$。全共用时它大于 $103/51200$，独立重抽时两路完全同分布。抹去 $J$ 也会消掉方向项。这里的间隔针对相同标定下的总体联合律。若直接估计 $\mathbb E[JZ]$，绝对误差严格小于 $m$ 就保留其符号。[经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [盲时延、闭截尾界与有理区间计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7305349129)

## 真标签有误报时怎样重新配重？ {#ou-noisy-tag-refitted-height-reuse}

`MODEL` 取共同法线钟读数的直达与正交接合路线，在已配准的输运输出之差方向上装探测器，得到相反投影 $\pm a$。用经典 RH 的带符号纵标，闭截断 $|\gamma|\le T$ 并计入重数。令 $Y=\gamma^2$、$L=\log 2$、$\tau=L/T$。两档热律 $P_1,P_2$ 以 $e^{-\tau Y/16},e^{-\tau Y}$ 加权，归一化和为 $Z_1,Z_2$。先从 $P_1$ 抽 $Y_1$，独立取公平真标签 $H=\pm1$。给定 $H=h$，以概率 $\alpha_h e^{-15\tau Y_1/16}$ 把 $Y_1$ 复制给 $Y_2$，否则从 $P_2$ 独立重抽。复制成功的未归一化律为 $\alpha_h(Z_2/Z_1)P_2$，因此 $Y_2$ 仍服从 $P_2$。第三档沿用 $Y_2$，第四档以概率 $\beta=0.2239\varepsilon$ 沿用 $Y_2$，其余情况独立重抽，其中 $\varepsilon=\tau/Z_2$。[法线钟与路线](appendix-a-arc-body-transport.md#ou-body-normal-right-join-transport) · [经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

取 $x=\pm4$，载波 $W_x(y)=\sum_{j=1}^3 c_j2^{j/2}\cos((jL+\tau x)\sqrt y)/4000$，$c=(638,-995,357)$。两路可各自按真标签拟合 $x,V_2,V_3,V_4$ 的联合律，增益 $V_i\in[1,32]$，给定标签后独立于高度和复制开关。四个符号给定全部这些量后独立，均值为 $\pm\lambda(W_x(Y_1),V_2W_x(Y_2),V_3W_x(Y_2),V_4W_x(Y_4))$，其中 $\lambda=aG>0$，固定 $G\le1/32$。

为定出复制率，写 $A_x=\mathbb E_1W_x$、$B_x=\mathbb E_2W_x$、$D_x=\mathbb E_2W_x^2$、$C_x=\mathbb E_2W_x^3$ 及 $J_x=(Z_2/Z_1)(B_xD_x-C_x)$。下标 $\pm$ 对应 $x=\pm4$。令 $u=-A_-/(A_+-A_-)$、$k=-(1-u)B_-/(u B_+)$，并取

$$
\alpha_h=\frac{uk^2A_+D_++(1-u)A_-D_-}{uk^2J_++(1-u)J_-}+\frac{h\varepsilon}{200}.
$$

`ARGUED` 报告标签由共同的已知通道产生，给定 $H$ 后独立于四符号，误报率分别为 $p=\Pr(+\mid-)$ 与 $q=\Pr(-\mid+)$，均至多 $1/2$。令 $U,V$ 为负、正真标签下两路符号条件律的差，$d_-,d_+$ 为两个报告标签下的联合概率差。由公平先验，

$$
2d_-=(1-p)U+qV,\qquad 2d_+=pU+(1-q)V.
$$

故 $2[(1-q)d_--qd_+]=(1-p-q)U$。令 $\delta=\min\|U\|_1/2$，三角不等式给出报告联合律的总变差至少为 $\delta(1-p-q)/[2(1-q)]$。

热谱标定在充分大截高下使该下界可达。各格概率对每档增益分别仿射，故只需混合端点增益。对调两路并反转全部符号，再交换中间两槽并取平均。令 $S=(X_2+X_3)/2$，六个奇阶坐标是 $X_1,S,X_4,X_1X_2X_3,X_1SX_4,X_2X_3X_4$。在负标签，将 $(x,v,w,z)$ 按字典序从零编号，其中 $v,w,z\in\{1,32\}$ 且 $v\le w$。编号 $0,3,4,7,10,11$ 的六列张成支撑面，删去 $X_1SX_4$ 行后解出的六个权重严格为正。行列式的支撑评分在取到最大值的符号格及其交换轨道上达到对偶界，两路实际的条件律分别来自六列混合及其反号镜像，在十六个符号格上都有正质量。它们的有符号差等于 $\delta$ 乘以最大格轨道与反射轨道上两个均匀律之差，故总变差达到 $\delta$。

正标签取相同六列并添入第 $6$ 列。完整有理计算给出，在 $\beta/\varepsilon=0.2239$ 时，零补偿与全补偿两个极限配重端点的七个重心坐标都大于 $1/2500$。凸组合覆盖整段，热矩收敛使正裕量在充分大截高下延续。因为 $p/(1-q)\in[0,1]$，可取 $V=-pU/(1-q)$，也可取 $V=0$。六个奇阶坐标决定符号反射后的概率差，沃尔什反演遂使正报告标签的十六格逐格相消。在忠实标签下可取 $V=0$，最优距离为 $\Delta_0=\delta/2$。因此重新拟合的精确通道因子是 $(1-p-q)/(1-q)$。当 $p=q=0.49$ 时它等于 $2/51$。沿用忠实标签的任一最优配重则有 $V=0$，通道只在两份报告格之间按非负比例分配 $U$，总距离保持 $\Delta_0$。

`NUM` 在 $p=q=0.49$ 时，最小距离除以 $\lambda^3\varepsilon^2$ 的极限约为 $4.4421123013\times10^{-5}$。有理计算核查极限系数和合成的三十二格概率表。实际零点的有限截高结论来自经典 RH、热平滑和配重裕量向充分大截高的转移。若允许两路的总体报告各有总变差误差，共同报告首次出现的半径是最小距离的一半。该误差与标签通道误报是两种不同的扰动。[复制率、可行配重与有理计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7310171164)

## 只留无序箱号时怎样读出复制项？ {#ou-unordered-heat-bin-copy-moment}

`MODEL` 沿用上文两档热律、平方高度 $Y$ 与载波 $W_x$，只取前三个符号。给定设定 $x=\pm4$、方向 $\sigma=\pm1$ 和固定增益 $v,w\in[1,32]$，从 $P_1$ 抽 $Y_1$。以概率 $\alpha e^{-15\tau Y_1/16}$ 复制为 $Y_2$，其中 $0\le\alpha\le1$，令复制指示量 $I=1$。否则令 $I=0$，从 $P_2$ 独立重抽 $Y_2$。给定制备后，三个符号 $X_1,X_2,X_3$ 独立，均值为 $\sigma\lambda(W_x(Y_1),vW_x(Y_2),wW_x(Y_2))$，其中 $0<\lambda\le1/32$。将平方高度分进同一组箱，记 $p_x(j)$ 为归一化的 $P_2 W_x^2$ 在第 $j$ 箱的质量。

`ARGUED` 先手算一组五箱的概率。取 $p_\pm=(A\pm B)/32$，其中 $A=(12,5,5,5,5)$、$B=(0,1,-1,1,-1)$。依次给五箱配单位向量

$$
\begin{aligned}
&(0,0,1),\quad (4/5,0,-3/5),\quad (0,4/5,-3/5),\\
&(-4/5,0,-3/5),\quad (0,-4/5,-3/5).
\end{aligned}
$$

按 $A$ 加权时，水平方向相消，竖直方向的和为 $12-4\cdot5\cdot3/5=0$。按 $B$ 加权时，两对相向向量的和相抵，故两种权重都有零重心。对无序箱号 $\{i,j\}$，以概率 $(1+M_{ij})/2$ 生成比较符号 $F=+1$，其余报 $-1$，其中 $M_{ij}=u_i\cdot u_j$。比较币在给定制备时独立于三个符号。当无序箱号为 $\{1,2\}$ 时，报 $+1$ 的概率为 $1/5$。

令 $U=X_1X_2X_3$。复制时必同箱，$M_{ii}=1$，故 $FU=U$。独立重抽时，给定第一高度，第二高度在乘积中带权 $W_x^2$，所以它对 $\mathbb E[FU]$ 的贡献含有因子 $\sum_j M_{ij}p_x(j)=u_i\cdot\sum_jp_x(j)u_j=0$。这个和含有重抽恰好同箱的事件。于是 $\mathbb E[FU]=\mathbb E[IU]$，且等式在各个固定设定下成立。若只用箱号是否相同作比较，在第一箱固定时重抽仍有 $3/8$ 的平方振幅加权质量落在第一箱，不能逐行抵消。格拉姆矩阵的向量只用来标定比较币，路线则提供符号 $\sigma$。

`ARGUED` 取分箱前的两个原子分布 $p_+,p_-$，令 $p=(p_++p_-)/2$、$z=(p_+-p_-)/\|p_+-p_-\|_1$。记 $s(y)=\operatorname{sgn}z(y)$、$m=\sum_y p(y)s(y)$，将原子 $y$ 以权重 $[A_j+B_j(s(y)-m)]/32$ 分给第 $j$ 箱。利用 $\sum_yz(y)=0$ 和 $\sum_yz(y)s(y)=1$，两列总量恰为 $A/32,B/32$。前四个箱各有两个独立质量约束，极点分配至多拆开八个原子。每个拆分原子选定一箱后，放大 32 倍的两列逐项误差至多为 $256\max_y\max\{p(y),|z(y)|\}$。取 $t=\sqrt{\tau}$。由零点计数和尖截断陆道界，$\max_y p(y)=O(t)$，两分布的 $\ell^1$ 距离与 $ct$ 渐近等价，其中 $c>0$，而逐点差的最大值为 $O(t^2)$。归一化后 $\max_y|z(y)|=O(t)$，故舍入误差随 $t\to0$ 趋于零。

令 $V$ 的行是五个向量，沿用后三行，按扰动后的两列解出前两行，使两个加权重心为零。列误差至多 $\eta=10^{-4}$ 时，二阶系数行列式与 $12$ 相差至多 $18\eta+2\eta^2$，两个向量逐项改动至多 $10\eta$。取对称矩阵 $H$ 且 $H_{xy}=0$，每行 $(x,y,z)$ 给出一个长度方程，系数为 $(x^2,y^2,z^2,2xz,2yz)$，右端为 $1$。原系数矩阵的逆的最大绝对行和是 $17/8$，相对扰动小于 $1/25$，故 $\|H-I\|_\infty<1/8$。于是 $H$ 正定，$VHV^\top$ 有单位对角，逐行消去两套权重。两个设定共用这组箱，箱中高度可以不连续。实际零点的结论适用于充分大的截高。[经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [闭截断陆道包络](lean:D5/S3/Weil/ZetaExplicit/LandauUniformCutoff.actual_cutoff_landau_envelope)

四个预定箱则可能在任意小的扰动下失去对称比较的全部增益。取权重 $p_\pm=(1,2,2,1)/6\pm(-2+e,-1-e,1,2)/48$。在 $e=0$ 时，对称比较矩阵可取单位对角，令 $M_{12}=M_{34}=-4/5$、$M_{14}=3/5$、$M_{23}=-3/5$、$M_{13}=M_{24}=0$。对 $0<e\le1/32$，记两列分子为 $A,B$。以 $R$ 的两列为 $A,B$ 的共同正交补的一组基，令两个中间行为 $(1,0),(0,1)$，两个外行为 $-(5+e,3)/(4-e)$、$-(3-3e,5-2e)/(4-e)$。逐行消去两列的每个对称矩阵都可写成 $RHR^\top$。若其对角恒为 $a$，中间两行给出 $H_{11}=H_{22}=a$，两个外箱则分别给出 $H_{12}=-3(1+e)a/(5+e)$ 和 $H_{12}=-(3-2e)a/(5-2e)$。两系数的差的分子绝对值为 $4e(4-e)>0$。所以 $a=H_{12}=0$，从而 $H=0$。这些扰动后的预定箱不能取单位对角。这一障碍针对预定箱与逐行消除。实际零点能否经自适应选四箱达到满增益，仍是开放问题。[五箱扰动界、四箱方程与有限格表](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7314491246)

## 只保留相符总数时

若只记录六门中共有多少门相符，记 $p_k$ 为恰有 $k$ 门相符的概率。在同质、给定掩码后各门独立且逐门误报率 $\eta_i=0$ 的极限实验中，求出多项式 $\sum_{k=0}^6 p_k(3-2X)^{6-k}(2X-1)^k$ 即得复用数的分布，其 $X^j$ 系数为恰好复用 $j$ 门的概率。每个新抽样门平均给因子 $1$，每个复用门平均给因子 $X$，所以这条反演允许任意带标签掩码的初始分布。两个只在不同素数处复用一门的掩码有相同的计数读数。对计数分布的零和误差，逆变换的锐总变差放大仍为 $4\cdot5^5=12500$，在零个与一个相符两列的差上达到。有限截高共用纵坐标的实验须沿用其标定信道。[计数分布的冻结反演](lean:D5/S3/TotalVariation/HeightReuseCountReadout.count_law_reconstruction) · [计数误差的冻结锐增益](lean:D5/S3/TotalVariation/HeightReuseCountReadout.count_inverse_gain)

`MODEL` 有限截高时，舍去素数标签会怎样？按前述有放回的抽样方式取最初 $N$ 个正零纵标，所有门均使用原始相符位。`NUM` 在 $1\le N\le341$ 的每个截断，都有两种掩码分布给出完全相同的相符总数分布，一种总复用偶数个门，另一种总复用奇数个门。即使精确给出相符总数的总体分布，这两种复用数分布的总变差距离仍为 $1$。两侧的非负权重若有相同的正质量，且偶侧减奇侧的加权观测列之和为零，则分别归一化就得到同读的两种概率律。此时偶复用事件的概率分别为 $1$ 和 $0$。对这两种律，估计该事件概率的最小最坏绝对误差恰为 $1/2$，恒报 $1/2$ 即达到界限。估计整个复用数分布的总变差误差也至少有一次达到 $1/2$。[平衡权重与事件概率误差](lean:D5/S3/TotalVariation/AffineClassIdentifiability.signed_collision) $T=200$ 和 $T=600$ 都在这组截断之内，先前保留标签的读数在这两处能恢复全部掩码权重。

还能认出复用数的哪些期望？若观察到 $k$ 门相符，六个相符符号的各阶基本对称函数是 $(1+t)^k(1-t)^{6-k}$ 的系数。七个这样的多项式线性无关，故一至六阶系数的总体均值可作计数分布的六个坐标。任取掩码分布时，要从计数识别 $\mathbb E f(|M|)$，这六个坐标上必须有一个仿射函数，在每个掩码 $M$ 的条件读数处取值 $f(|M|)$。归一化观察矩阵的非零核向量，其正、负两部分经归一化给出相同的观察律。若某一类的条件读数仿射张成全部条件读数，则期望可识别的充要条件，是所有实际出现的类取同一得分。[仿射张成的识别判据](lean:D5/S3/TotalVariation/AffineClassIdentifiability.spanning_class) `NUM` 对上述 $N\ge2$ 的每个截断，有七种同样只复用三门的掩码，其条件读数仿射张满六维空间。仿射函数在这七点同取 $f(3)$，于是 $f(0),\ldots,f(6)$ 只能相等。$N=1$ 时两次抽样总给出同一纵标，各掩码本来就无法区分。192 位区间算术在 $N=2,\ldots,341$ 的 340 个截断逐一验证了秩和奇偶碰撞所需的正权重。[有限截高的区间计算与推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7329883825)

若采样员能改变截高，并分别保留每个设置的总数分布，还能恢复哪些信息？这里各次实验须共用同一个未知掩码分布。对第 $N$ 个截断，第一阶对称读数是
$$
\sum_i(\mathbb E_N c_i)^2+\sum_{i\in M}\big(\mathbb E_N c_i^2-(\mathbb E_N c_i)^2\big),\qquad c_i(\gamma)=\cos(\gamma\log p_i).
$$
设六门中有 $K$ 门相符，令相符记 $+1$、相异记 $-1$，则符号之和为 $K-(6-K)=2K-6$。在掩码上取平均，令 $r_i=\Pr(i\in M)$、$b_N=\sum_i(\mathbb E_N c_i)^2$，便有 $2\mathbb E_N K-6-b_N=\sum_i V_{Ni}r_i$。六种设置的方差矩阵 $V_{Ni}=\operatorname{Var}_N(c_i)$ 可逆时，这六个概率由均值线性决定。少于六种设置时，两组不同的内部边缘可沿零空间方向给出相同均值。最初六个非平凡截断 $N=2,\ldots,7$ 即可反演。在 $N=2,\ldots,13$ 中选六种，共有 924 种选择。若每个均值误差的绝对值至多 $\eta$，锐的最坏单门误差是 $2\lVert V^{-1}\rVert_\infty\eta$，其中矩阵范数取最大绝对行和。取达到最大绝对行和的第 $j$ 行，令各设置的计数均值误差为 $e_N=\eta\,\operatorname{sign}((V^{-1})_{jN})$，第 $j$ 个边缘的误差便达到此界。在内部边缘向量附近，可将误差取得足够小，使扰动后的各概率仍在单位区间内。在这组选择中，$N=2,5,6,7,8,10$ 唯一地使放大因子最小，约为 $39.004$。[六门边缘标定的区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7330312362)

`ARGUED` 若计数器的零点和刻度也未知，可以让同一台仪器在几个截高上自行标定。设它报出 $y_N=a+g\,\mathbb E_N K$，其中偏置 $a$ 与正增益 $g$ 在各设置共用。令 $B_N=3+b_N/2$，则每个设置的行 $(1,B_N,V_{N1}/2,\ldots,V_{N6}/2)$ 作用在八个未知量 $(a,g,gr_1,\ldots,gr_6)$ 上。可逆时，后六项除以恢复的增益就是六个边缘。七行总有非零核向量，它无法只移动偏置。若它改变增益，可取一个内部边缘向量，使某个 $gr_i$ 的改变量与 $r_i$ 倍的增益改变量不同；若增益固定，至少一个 $gr_i$ 会变。沿此方向略动即得两组合法边缘，显示值却完全相同。

`NUM` 在最初十三个截断中任取八个，1,287 个设计矩阵都可逆。若各显示值的误差至多 $\eta$，对直接反演，最坏的局部边缘误差以 $\eta/g$ 为单位，在 $N=1,2,4,5,6,7,10,12$ 唯一最小，系数约为 $67.594$。取 $\eta/g=0.001$，共用八个读数误差使增益和六个分子同时移动；在八维误差立方体的顶点检查它们的比值，所得最大边缘误差约为 $0.06912$。[八个设置的增益标定与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7334234307)

`ARGUED` 计数器若有已知的增益下限 $g_0>0$，还可以利用边缘概率的可行范围。对每个边缘，取与所见读数相容的最小值和最大值的中点；只要两套仪器与总体的理想显示值逐个相差不超过 $2\eta$，它们就能报出同一组读数。因此任一估计法的最优最坏误差，恰为最大单门相容范围的一半。

`NUM` 在上述八个设置，$\eta/g_0=0.001$ 时该值介于 $0.06473929$ 和 $0.06473930$ 之间。取 $\eta/g_0=0.01$，则有两套标定使素数 7 的复用概率分别为 0 与 1，八个理想显示的最大差仅为 $0.01999197\,g_0$（取近似值）。同一观测的最坏误差此时达到 $1/2$。[相容总体、十二个线性规划与显式碰撞](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7334372063)

`NUM` 最优截高也随噪声而变。在最初十三个截断的全部八设置设计中，$\eta/g_0=1/200$ 和 $1/100$ 时，用 $N=3$ 替换 $N=1$ 分别使最坏误差降至约 $0.27914$ 和 $0.47859$，且这两个水平上均只有这组截高最优。各水平上，在素数 7 处达到最坏误差的一对相容总体仍满足其余五个读数的误差约束，故用足十三个截高也得到同一误差。$\eta/g_0=1/1000$ 时，原八个设置在八设置设计中最优，用足十三个则可使误差降至约 $0.06454$。[截高设计的比较](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7334623572)

若目标是掩码的全部联合权重，实验还可使用计数分布的高阶系数。连同归一化行，任意多个设置的第一阶行所占维数至多为七。每个设置其余五阶各增加至多一个维数，故十一种设置合起来秩至多为 $62$，不能恢复 $64$ 个标号掩码权重。十二种设置即可达到目的。在 $N=2,3,\ldots,13$ 分别收集总体计数律，合并的对称读数具有一个严格非零的 $64$ 阶子式。这种方案区分哪些门倾向于共同复用高度，但会放大观测误差。若每个设置的总变差误差均至多 $\varepsilon$，对堆叠的计数概率矩阵作最小二乘线性反演，可证权重误差至多 $38\,349\,471\varepsilon$。改选 $N=2,3,4,6,8,10,12,16,20,25,35,79$，同一解码方法的上界降为 $2\,301\,533\varepsilon$。[十二个截高的构造与误差界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7329967586)

回到给定掩码后各门独立的极限。若各门的误报率不同，只读总数会丢掉哪些信息？记 $M$ 为复用门集合，$K$ 为报告的相符总数，$\delta_i=(1-2\eta_i)/4$。两个门的误报率分别为 $0,1/10$ 时，总是只复用第二门给出计数概率 $(3/20,1/2,7/20)$。以 $4/5$ 概率只复用第一门、其余情形两门均重新抽样，也给出同一计数分布。若各门的 $\delta$ 相同且非零，计数仍可恢复整个复用数分布。在解码多项式中，将不符、相符报告对应的因子 $3-2X,2X-1$ 分别改为 $1+t(1-X),1-t(1-X)$，其中 $t=1/(2\delta)$。新抽样门的因子期望为 $1$，复用门的因子期望为 $X$。

用一个多项式记下计数分布。对复用集合 $R\subseteq I$，令 $F_R(z)=\prod_{i\in I}[B(z)+\mathbf 1_{i\in R}\delta_i(z-1)]$，其中 $B(z)=(1+z)/2$。给各集合分配实权重 $w_R$，再取 $G_w=\sum_R w_R F_R$。权重是概率时，$G_w$ 就是乘积极限下报告总数 $K$ 的生成函数。

::: {.lemma #ou-raw-count-parity title="计数奇偶性给出的全复用权重" lean="D5/S3/TotalVariation/HeterogeneousCountIdentifiability.observed_parity"}
对有限门集 $I$、任意实对比 $\delta_i$ 与实权重 $w_R$，有 $G_w(-1)=w_I\prod_{i\in I}(-2\delta_i)$。
:::

::: {.proof #proof-ou-raw-count-parity}
代入 $z=-1$，任一新抽样门的因子 $B(-1)$ 都为零。只有全复用一项可能留下。完整证明由 Lean 内核检查。
:::

::: {.theorem #ou-raw-count-identifiability title="相符总数可识别的复用数统计量" lean="D5/S3/TotalVariation/HeterogeneousCountIdentifiability.count_identifiability"}
令 $d=|I|$、$f:\mathbb N\to\mathbb R$。对任意两种掩码概率律，只要 $G_w$ 相同就有相同的 $\mathbb E f(|M|)$，当且仅当 $f$ 满足以下分类。若某个 $\delta_i=0$，则 $f(0)=\cdots=f(d)$。若所有对比非零且彼此相等，则任意 $f$ 均可。若所有对比非零但有两门对比不同，则 $f(0)=\cdots=f(d-1)$，而 $f(d)$ 可自由选取。
:::

::: {.proof #proof-ou-raw-count-identifiability}
零对比门的复用与重抽给出相同因子，逐一比较掩码便有 $f(r+1)=f(r)$。共同非零对比的情形用前面的解码多项式恢复复用数分布。对不同对比的两门 $i,j$，取不含它们的 $R$，展开生成函数可得 $\delta_j F_{R\cup\{i\}}-\delta_i F_{R\cup\{j\}}+(\delta_i-\delta_j)F_R=0$。三个系数之和为零，正负两组各自归一化给出同一计数分布，故对 $0\le r\le d-2$ 须有 $f(r+1)=f(r)$。反过来，奇偶等式从 $\mathbb E[(-1)^K]$ 恢复全复用概率，足以计算上述期望。完整证明由 Lean 内核检查。[精确算例与推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7315911855)
:::

在上述条件乘积模型中，考虑 $d\ge1$ 个门。若每个门仍能利用标签分别标定，最后只报告各门输出位的和，能否保住完整的复用数分布？要求每个二元随机化把公平位仍送到公平位，各门的随机选择独立。这就只能以某个概率 $b_i$ 翻转第 $i$ 位，所得相符对比为 $(1-2b_i)\delta_i$。由原始计数的判据，各有效对比同为非零 $\delta$ 恰是完全反演的条件。取 $\delta=\min_i|\delta_i|>0$、$b_i=(1-\delta/\delta_i)/2$ 可实现最强的共同对比。令 $t=1/(2\delta)$。报告 $k$ 个相符的逆列由 $(1+t-tX)^{d-k}(1-t+tX)^k$ 的系数组成，故列质量是 $(1+2t)^{d-k}(2t-1)^k$。前两列逐项异号且质量最大，给出锐增益 $2t(1+2t)^{d-1}$，其余可行对比的增益不小于此值。以四门率 $0,1/10,1/5,3/4$ 为例，在记录前分别以 $1/4,3/16,1/12,1$ 翻转，锐放大为 $5832$。若某门原始对比为零，任何此类平衡随机化都保留其零对比。[预处理、锐增益与精确例](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7316985524)

若各门独立使用任意本地二元随机化，最小锐增益仍取上述值。记各门输入为零和为一时输出一的概率分别为 $a_i,b_i$。新抽样门的输出均值为 $p_i=(a_i+b_i)/2$，复用门的增量为 $c_i=(b_i-a_i)\delta_i$。若计数分布决定完整的复用数分布，计数信道的核必包含于按复用数分组的映射之核。后一映射的秩已是 $d+1$，前一信道也只有 $d+1$ 行，故两核相同。只复用一门的各个掩码必须给出相同计数分布。比较仅复用 $i$ 与仅复用 $j$ 的生成多项式，约去其余门因子后得到 $c_i[1+p_j(z-1)]=c_j[1+p_i(z-1)]$，其中 $z$ 是生成多项式的变量。比较常数项及 $z-1$ 的系数可知，所有 $c_i$ 同为非零值、所有 $p_i$ 同为 $p$。零增量的门可自由翻转而不留读数。反之，若各门同时具有相同的新抽样输出概率 $p$ 和相同的非零增量 $c$，则得到同质可逆的计数信道。必要时把全部输出取反，使共同增量 $c>0$。这时解码的锐增益为 $\max(1+2p/c,\,2(1-p)/c-1)^{d-1}/c$。二元转移概率要求 $c\le 2\min(p,1-p)\min_i|\delta_i|$，代入即得前述最优值，且取等须令 $p=1/2$。[任意逐门编码的证明与有理核对](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7317689270)

## 同二点统计的短窗如何用四击分辨？ {#ou-homometric-four-click-window}

`MODEL / ARGUED` 取独立的 $U,A,B$，分别均匀分布在 $[0,1]$、$\{0,1,4\}$ 和 $\{0,5,20\}$。用 $U+\varepsilon(A+B)$ 和 $U+\varepsilon(A+20-B)$ 的密度 $f_1,f_2$ 作两条等时腰面路线各自的频率占据。每个密度都是九个单位区间的指标函数的平均，故 $0\le f_i\le1$ 且积分为一。其傅里叶积分 $k_i(t)=\int f_i(p)e^{2\pi i pt}\,dp$ 定义强度为一的平稳标量行列式点过程。每个点击独立平移 $-1/2,0,1/2$，概率为 $1/4,1/2,1/4$。时间单位为平移前的平均间距，观察窗 $[0,L]$ 的选取独立于过程。[腰面路线](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

两次独立抽取的 $B$ 之差关于零对称，所以两种频率占据的自相关完全相同。其二点密度 $1-|k_i(t)|^2$ 因而相同，独立地按同一分布平移各点击后仍相同。完整报告是窗内所有时间戳，压缩报告只留事件 $E=\{N([0,L])=4\}$。这里的四击来自连续时间窗。[固定四次曝光的读数](appendix-a-window-cutoffs-and-path-memory.md#ou-four-click-shared-preparation)

用 $\varepsilon=0$ 作基准。对平移后的阶乘密度，两路之差低于 $\varepsilon^6$ 的各阶系数都消失，三点密度的六阶系数也被三点平移消去。四点基准密度和四点差的六阶系数在短窗内分别为 $(\alpha+O(L^2))T_4$ 和 $(\beta+O(L^2))T_4$，其中 $T_4=\sum_{i<j}(x_i-x_j)^2$，且

$$
\alpha=\frac{8}{\pi^4}-\frac{7}{8\pi^2}-\frac{19}{96}+\frac{\pi^2}{48}>0,
\qquad \beta=\frac{2143750\pi^4}{729}.
$$

四个同刻报告只能用三个平移值，其中必有重复，故同刻的行列式为零。展开重复时刻旁的行和列得到上述二次项。对阶乘密度用容斥并按 $dx^n/n!$ 积分，得到恰好 $n$ 击的概率。由于 $T_4$ 在单位四维立方体上的积分为 $1$，$E$ 的基准概率是 $\alpha L^6/24+O(L^8)$，二转减一转的 $\varepsilon^6$ 系数是 $\beta L^6/24+O(L^8)$。

对每个固定 $L$，先取 $\varepsilon\to0$，以一减亲和度定义平方 Hellinger 距离。若 $S$ 是恰有 $n$ 击的密度差之六阶系数除以基准密度，完整报告的 $\varepsilon^{12}$ 系数为 $\mathbb E_0 S^2/8$，而压缩为 $E$ 后用 $\mathbb E_0(S\mid E)$ 取代 $S$。再令 $L\to0$，两者的首项均为 $\beta^2 L^6/(192\alpha)$。损失等于 $\mathbb E_0\operatorname{Var}_0(S\mid E)/8$，为 $\Theta(L^9)$。其正下界来自恰有三击的记录。容斥在这个扇区留下负的四点积分项，按窗宽缩放后，其平方积分含非零因子 $37/30$。因此一位报告保留完整报告系数的 $1-\Theta(L^3)$。[阶乘密度、可求和界及系数复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7338665419)

第 3.2 节用经典 RH 和蒙哥马利公式比较真实零点在单位频带内的加权二点统计。若要用短窗四击概率解释真实零点，还需独立的抽样和点击律标定。[算术二点比较](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)

## 从三个概率恢复六个素数时钟的固定分组 {#ou-six-clock-partition-three-rates}

`MODEL` 对带标签的六个时钟 $2,3,5,7,11,13$，设未知分组 $P$ 在所有试验中固定。每组独立地从前两个正零点纵标 $g,h$ 中等概率抽一个。组内的时钟共用所抽纵标，两个独立组在个别试验中也可能抽到同一个高度。偏移向量 $v$ 独立于这些纵标，按归一化 Haar 测度上的密度 $1+\epsilon\cos(n\cdot v)$ 抽取，振幅 $0<\epsilon\le1$ 已知。每个总相位 $t_i$ 给出 $\cos(2^jt_i)$ 在 $j=0,1,2,3$ 时的四个符号，在零点取正号。按上述素数顺序，前三轴驱动左侧门字 $L$，后三轴驱动右侧门字 $R$。两侧的后续因子均按[双侧门构造](appendix-d-finite-gate-depth-and-return.md#ou-even-depth-four-phase-orthogonality-detail)逐次左乘。从固定而未知的射影 Hurwitz 射线 $F$ 出发，将所抽映射 $G(x)=Lx\bar R$ 作用两次。令 $Y_F(t)$ 为 $F,G(F),G^2(F)$ 两两正交的指示函数，观测它的总体均值。每种设定在左右两侧各调制两个时钟，其余两个时钟的偏移相互独立且均匀。

`ARGUED` 在总相位 $t_i=v_i+g_i\log p_i$ 下，对归一化 Haar 测度 $\mu$ 取 $C_{F,n}=\int Y_F(t)\cos(n\cdot t)\,d\mu(t)$，并令 $u_D=\sum_{i\in D} n_i\log p_i$。由反射对称性，正弦系数为零。分别对各组的独立纵标取平均，概率为

$$
\frac{75}{512}+\epsilon C_{F,n}\cos\!\left(\frac{g+h}{2}\sum_D u_D\right)\prod_D\cos\!\left(\frac{h-g}{2}u_D\right).
$$

此式只取决于 $P$ 在四个受调制时钟上的限制。从六个单元素组出发，任取两种这样的设定，所覆盖的时钟对在十五对中至多占十二对。把一对未覆盖的时钟合入一组，两次限制都保持相同。即使按第一次的回报确定下一设定，第一次回报相同也会导致第二次选择相同。因此仅用两种设定无法辨认所有分组。

`CERT` 取三个模式 $(5,3,0,-1,-2,0)$、$(0,5,3,0,-1,-2)$ 和 $(3,0,5,-2,0,-1)$。每个概率都能区分十二个标架与四个受调制时钟的十五种分组所成的全部 180 种组合。每一对时钟至少在一个设定中同时出现，所以三个限制就能恢复整个等价关系。203 种分组与十二个标架给出 2436 个不同的概率向量。任意两个不同向量间的最大坐标差，其最小值为 $\epsilon D$，其中 $D\simeq2.27916115761852\times10^{-10}$。若每个概率的绝对读数误差至多为 $\eta$，则各假设对应的闭盒两两不交，当且仅当 $\eta<\epsilon D/2$。取等时，距离最近的一对向量都可报告二者的中点。若只允许一个高度，所有分组都给出相同的相位律。这些总体概率所辨认的是跨试验固定的高度抽样规则。[整数四元数与区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/41d131e20b05a0d6dd19ec33aaa8d2a52d927b7c/experiments/ch39-omega-research/replay/native-axis-order/three-readout-height-partition.py) · [推导与间距界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7355550608)

## 从带标签的高度记录恢复随机分组律 {#ou-batched-random-height-partitions}

`MODEL` 六个素数时钟的高度共享方式可以逐批改变。每批从未知概率律抽取一个分组 $P$，在整批中保留它。批内每次试验，各组独立等概率抽取 $q$ 个已知高度之一，各次重新抽取。记录每个高度，保留时钟和试验标签。在双高度实验中，若六个复相位的偏移已知，扣除偏移即可解码。高度 $g,h$ 在素数 $p$ 对应的弦距为 $2|\sin((h-g)\log p/2)|$。取前两个正黎曼零点纵标时，六个素数上的最小弦距约为 $0.811615193428034$。[`main()` 的弦距区间计算](https://github.com/the-omega-institute/trureturing-experiments/blob/d95be1e5b6f913048679c7a537e34c5ceb48fd50/experiments/ch39-omega-research/replay/native-axis-order/repeated-height-partition-laws.py#L68-L76)复平面上的绝对误差严格小于该值的一半时，每个高度标签均可读出。下面讨论已知这些标签阵列的总体分布时能恢复什么。

`ARGUED` 一般地，令 $n\ge1$ 个时钟各有标签。经过 $k$ 次试验，每组得到一个均匀的高度序列，共有 $m=q^k$ 种可能。给定一张具体的记录阵列，将序列完全相同的时钟归在一起，得到分组 $Q$。若 $P$ 细分 $Q$，则在 $P$ 下得到该阵列的条件概率为 $m^{-|P|}$，否则为零。每个至多有 $m$ 组的相等模式给出一个不同的矩阵行。每种模式取一行，同时取这些分组所对应的列，两者均按组数递减排序。各列乘以正数后得到对角元全为一的三角矩阵。它与完整观测矩阵的秩都是 $\sum_{j=1}^{\min(n,m)} S(n,j)$，其中 $S(n,j)$ 是把 $n$ 个标签分为 $j$ 组的方法数。若 $m\ge n$，在细分偏序上反演可得整个混合律。若 $m<n$，则存在非零零空间向量。由于各列所给的阵列概率之和为一，该向量各项之和为零。把它的正负部分分别归一化，即得两个产生相同观测分布的不同概率律。[四时钟的反演与非等概率高度的影响](appendix-a-window-cutoffs-and-path-memory.md#ou-app-three-heights-clock-partitions)

`CERT` 对六个时钟和两个等概率高度，做一、二、三次试验时的秩依次为 $32,187,203$。两次试验有一对概率律在每张阵列上都相同。固定一个把六个标签分为五组的分组 $U$，给每个比它粗的分组 $P$（含 $U$ 自身）赋有符号权 $4^{|P|}\mu(U,P)$，其中 $\mu$ 是分组格的莫比乌斯函数。每个可观测的 $Q$ 都给出零加权行和。若 $U$ 细分 $Q$，它是区间 $[U,Q]$ 上 $\mu(U,P)$ 之和，而 $|Q|\le4$ 保证 $Q\ne U$。其余情形区间为空。正负两侧的支撑分别有 27 和 25 个分组，权的绝对值各合计 3360。第三次试验使 $Q=U$ 成为可观测模式，两个支撑中只有 $P=U$ 能产生这个模式。若每次试验连分组也重新独立抽取，得到的只是单次边缘分布的独立重复。[Loning 的精确整数复算 `main()`](https://github.com/the-omega-institute/trureturing-experiments/blob/d95be1e5b6f913048679c7a537e34c5ceb48fd50/experiments/ch39-omega-research/replay/native-axis-order/repeated-height-partition-laws.py#L44-L67) · [推导与同分布实例](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7356094547)

## 同一复乘积可以同均值而异分布 {#ou-waist-harmonic-product-law}

`MODEL / ARGUED` 取实际边界上一转与二转的路线。沿用其静态乘积度规、速度和等待日程，使两路的端点、到达时刻与固有时相同。选深度使 $J=2\arctan(1/20000)$。这样的深度存在，因为 $\sin J=r^2/f(a)^2-1$ 随深度连续严格递增，且这个转角小于已有的 $\arcsin(1/10000)$。两路都从 $e_1$ 制备指针，将有向终点标架的第一轴装在两根输运指针的角平分线上。两路相对该轴的有符号角依次为 $\psi=-\theta,+\theta$，$\theta=J/2$。两项带标签的平方投影同为 $(400000000,1)/400000001$。[两钟与实际边界标架的标定](appendix-a-actual-normal-frame-dynamics.md#ou-actual-boundary-joined-clock-calibration)

取两对实际零点纵标 $\pm\gamma_a,\pm\gamma_b$，其中 $0<\gamma_a<\gamma_b$，由 [@thm-ou-ch03-imported-rh] 知都位于临界线。完成 ζ 函数的梅林重构给出 $\xi(1-s)=\xi(s)$，在该线上配对 $\gamma$ 与 $-\gamma$。两路线共用谱权，每对的总质量依次为 $1/4,3/4$，正负平分。每次抽取谱对 $(\Gamma,\Gamma')$ 时，以概率 $1/3$ 保留 $\Gamma'=\Gamma$，其余独立重抽。置 $X=\sin(\pi\Gamma/\gamma_b)$、$X'=\sin(\pi\Gamma'/\gamma_b)$ 和 $W=XX'/\mathbb E X^2$。较高的一对纵标落在正弦零位，所以 $W=0,4,-4$ 的概率依次为 $7/8,5/48,1/48$。[完成 ζ 函数的梅林重构](lean:D5/S3/Analytic/CompletedZetaMellinReconstruction.completed_zeta_mellin_reconstruction)

读头在第 $n$ 次谐波上给出 $A_n(W)=We^{in(\phi+\psi\operatorname{sgn}W)}$。对乘积 $V=A_1A'_1\overline{A_2}$，三个相位系数之和为零，故每组的公共原点 $\phi$ 逐组抵消。反转 $\psi$ 使 $V$ 共轭。令 $a=\mathbb E W=1/3$、$b=\mathbb E|W|=1/2$，记 $Z(q)=a\cos q+ib\sin q$、$Z_2(q)=4(b\cos q+ia\sin q)$。在 $+\theta$ 路线上，三份谱对全新独立时，均值为 $Z(\theta)^2\overline{Z(2\theta)}$。仅前两个因子复用同一谱对时，均值为 $Z_2(2\theta)\overline{Z(2\theta)}$。二者的虚部分别为

$$
\begin{aligned}
F&=2b(b^2-a^2)\cos\theta\sin^3\theta,\
P&=-4(b^2-a^2)\cos(2\theta)\sin(2\theta).
\end{aligned}
$$

两项在小正角下分别以三阶正项和一阶负项起头。两路线逐组独立采用同一日程，以概率 $F/(F-P)=1/3199999993$ 选部分复用，其余三份独立。此时虚部均值为零，故两路复均值完全相同。在 $+\theta$ 路线的全新抽样中，符号组 $(+,-,-)$ 与 $(-,+,-)$ 都给出 $64e^{2i\theta}$，有正概率。在 $-\theta$ 路线上，各相位偏移的绝对值至多为 $4\theta<\pi/4$，故要得到这个原子需正振幅与相位乘数 $-2$。全新抽样中乘数为 $-2$ 时，前两符号相反、第三个为正，振幅为负。部分复用只给出 $0,\pm4$ 的相位乘数，故该原子的概率为零。三个因子全复用时，逐组读数为实数 $W^3$，两路完整分布相等。

在任何固定日程中，若两路虚部总体均值为 $\pm I$，有界绝对误差 $E$ 下的两个闭报告区间恰在 $E<|I|$ 时分离。上述混合日程有 $I=0$，可改估独有原子的频率。单组也可能在任一路上报零，频率判别需要重复独立制备。[乘积推导与精确枚举](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7324591873)

## 两组同步点击如何恢复三段零点计数？ {#ou-paired-click-bin-count-recovery}

`MODEL / ARGUED` 在有理等长腰面路线中，取较小镜像角 $\alpha$，其余弦为 $1886941919/1895470369$。用共同短弧闭合两路，在静态乘积时空中以同一恒定亚光速行进并理想接合。以两圈二转路线为参照，换入 $\ell=0,1,2$ 圈一转路线。三种制备的终点及两钟历时都相同，投影至参照指针直线及其正交补的较小平方份额为 $\sin^2(\ell\alpha)$，严格递增。[有理腰面路线与镜像](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

令 $N$ 按解析重数计正零点纵坐标，从 $(H,2H]$ 的 $D=N(2H)-N(H)>0$ 个零点出现项中等概率抽取。由 [@thm-ou-ch03-imported-rh]，对应零点在临界线上。固定单位 $X=\gamma/H$，两个内切点 $t_1=d+a,\ t_2=d+2a$ 将 $X$ 分成有序三档 $K=0,1,2$，恰在切点时归入高一档。两组探测器在同一次抽样共用 $K$，在带标签的第 $j$ 槽使用 $(K+j)\bmod3$ 圈。第 $i$ 组的点击 $Y_{ij}$ 的条件均值为 $p_{i,(K+j)\bmod3}$，其中各组未知的响应满足 $p_{i0}<p_{i1}<p_{i2}$。

令 $\omega=e^{2\pi i/3}$、$U_i=\sum_jY_{ij}\omega^{-j}/3$、$v_i=\sum_jp_{ij}\omega^{-j}/3$，以及 $W=\mathbb E\omega^K$。只要求 $\mathbb E(U_1U_2\mid K)=\mathbb E(U_1\mid K)\mathbb E(U_2\mid K)$，给定 $K$ 后两组独立即可，组内点击可相关。循环移位给出

$$
A_i=\mathbb E U_i=v_iW,\qquad C=\mathbb E(U_1U_2)=v_1v_2\overline W.
$$

交叉矩 $C$ 的两个因子都取原值。若 $A_1=0$，三段权重都是 $1/3$。否则 $A_1A_2/C=W^2/\overline W$ 的模长给出 $|W|$，相位给出相隔 $2\pi/3$ 的三个候选。由 $3v_i=-(p_{i1}-p_{i0})+(p_{i2}-p_{i1})\omega$，恰有一个候选使 $\arg(A_1/W)\in(2\pi/3,\pi)$。带标签的第零槽固定了这个分支。反演得 $w_k=[1+2\operatorname{Re}(W\omega^{-k})]/3$，两切点左侧的窗内累计计数为 $Dw_0$ 与 $D(w_0+w_1)$。

若两份拟合的相邻响应间隔均至少为 $s>0$，且总体矩差为 $\epsilon_i=|A_i-A_i'|$ 和 $\epsilon_C=|C-C'|$，则

$$
|W-W'|\le \frac{4\sqrt3}{s}(\epsilon_1+\epsilon_2)+\frac{3}{s^2}\epsilon_C.
$$

这里 $|v_i|\ge s/\sqrt3$。若某个一阶矩差已达到较大 $|W|$ 那份拟合的相应 $|A_i|/2$，直接用 $|W-W'|\le2|W|$。其余情形中，响应的相位区间与一阶矩的误差使两个 $W$ 的夹角不超过 $\pi/2$。将角度乘三而保留模长，在这个范围内不会缩短两点的弦距，再对 $CF(W)=A_1A_2$ 作差，其中 $F(W)=W^2/\overline W$。

**单组全表同读的精确算例。** 取权重 $(12,36,12)/60$ 与 $(13,34,13)/60$。第一份制备的两组响应为 $1/2+x_i$，其中 $x_1=b(-1,0,1),\ x_2=2x_1$；第二份用 $x_i'=8x_i/7$，其中 $0<b\le1/32$。给定 $K=k$，各组独立地按 $1/8+\sum_j(2y_j-1)x_{i,(k+j)\bmod3}/4$ 报三位串 $y$，第二份相应用 $x_i'$。每组各自的八格概率完全相同。配对总变差为 $(60/49)b^2$，$|C-C'|=(4/105)b^2$，中段权重仍相差 $1/30$。取 $b=1/32$，配对总变差恰为 $15/12544$。让 $b=s$ 趋零即见交叉矩误差的 $s^{-2}$ 放大量级为锐。三项总体矩也可能对应不同的完整六位报告律。在第一组的条件概率上加 $(-1)^{\sum_j y_j}/128$，保持两组条件独立，权重与三项矩均相同，而完整报告的总变差为 $1/32$。[反演、锐界及概率表](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7341267125)

`NUM` 在 $H=10^{12}$，把两份切点分别放在平滑计数的 $(1/5,4/5)$ 和 $(13/60,47/60)$ 分位处。换成实际零点抽样，显式计数包络使配对总变差与 $15/12544$ 相差不到 $1/31250000000$。两份中段宽度 $a=t_2-t_1$ 在固定单位 $X$ 下至少相差 $5/168$。切点的精确反演只能确定 $N(Ht_j-)$ 对应的计数平台。改变高度单位会连同 $a,d$ 一起重标定而保留档位。样本中估计三项总体矩还需要试验的抽样误差界。[第 12.4 节的计数包络](ch12-shared-arithmetic-clock.md#rem-ou-ch12-windowed-rate) · [零点计数与宽度界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7341267125)

## 多少个正交比特可以恢复随机分组律？ {#ou-repeat-orthogonality-partitions}

`MODEL` 每批从一个未知概率律抽取六个带标签素数时钟的分组。起始射线已知。每次试验重置这条射线，各组重新独立等概率抽取两个高度之一，并按已知正调制幅度重新抽取偏移。只记录三条射线是否两两正交。对上文的三个四时钟设置，令 $p_j(P)$ 表示给定分组 $P$ 时设置 $j$ 的成功概率。设能取得观测记录的总体分布。

`ARGUED` 预先确定设置序列和选取的试验子集。也可用独立于分组和试验噪声的随机性作此选择。给定这个选择，若子集中设置 $j$ 出现 $a_j$ 次，则所选试验全部成功的概率等于矩 $\mathbb E_P\prod_{j=1}^3 p_j(P)^{a_j}$。将部分试验边缘化可得较低次的矩。反过来，给定 $P$，每条带设置标签的记录的概率正比于若干 $p_j(P)$ 和 $1-p_j(P)$ 的乘积，每个观测比特贡献一个因子。即使根据之前的比特选择设置，固定与 $P$ 独立的公开随机种子后，沿记录指定的分支仍得到这样的乘积。因此每批至多记录 $k$ 个比特时，可观测概率都是总次数至多 $k$ 的多项式在分组律下的期望。若有非零向量消去这些多项式，它的分量之和为零，因为常数可观测。分别归一化其正负部分，就得到两个在所有这类协议下观测同分布的分组律。

`CERT` 对十二种已知起始射线中的每一种，每个 $p_j$ 都是上文公式中相应分组余弦乘积的可逆仿射函数。在 203 种分组上，总次数至多八、至多九的单项式取值矩阵的秩分别为 165、203。若各批可使用不同的设置序列且保留设置标签，每批九个比特是充要的。例如，每次独立抽取设置，三个设置各有正概率，并保留标签。每个带标签设置序列的总体分布就给出相应的矩。这里数的是每批测量次数，取得记录的总体分布需要重复多批。

若每批都使用同一确定的设置序列，并对三个设置分别测量 $(s_1,s_2,s_3)$ 次，可取得的幂次满足 $0\le a_j\le s_j$。对每个 $j$，都有七种分组在另两个设置下的限制完全相同。在这七种分组上，所有可观测函数只依赖 $p_j$，次数至多为 $s_j$。恢复任意概率律需要 $s_j\ge6$。取 $(6,6,6)$ 时秩为 203，所以这类固定序列的最短长度为十八次。[Loning 的秩与纤维复算 main()](https://github.com/the-omega-institute/trureturing-experiments/blob/288c513fdcda9d50a775eda7eeeb835bde8aaffa/experiments/ch39-omega-research/replay/native-axis-order/repeated-orthogonality-partition-law.py#L64) · [记录分布与次数下界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7356530045)

### 调制较弱时需要多少个独立批次？ {#ou-weak-modulation-batch-cost}

在同一三个设置的实验中，让已知的正调制幅度 $\epsilon$ 趋向零。固定总变差误差 $0<\delta<1/2$、成功概率 $1/2<s<1$ 和已知起始射线 $F$。各设置的成功概率为 $b+\epsilon v_j(P)$，其中 $b=75/512$，已标定的 $v_j$ 取决于分组 $P$ 与起始射线。对于 203 种分组上的任意概率律，每批至多九次试验并保留可变设置标签时，所需独立批次数的极小极大阶为 $\Theta_{F,\delta,s}(\epsilon^{-18})$。若每批按同一固定序列在三个设置各测六次，则为 $\Theta_{F,\delta,s}(\epsilon^{-20})$。

`ARGUED` 对同批不同次试验取 $d$ 个中心化比特 $Y-b$ 的乘积。给定分组，其期望等于 $\epsilon^d$ 乘以 $v(P)$ 的相应单项式。可变设置下，矩阵在九次单项式处首次达到秩 203。固定序列中，各坐标的幂次至多为六。总次数至多九的 190 个可用单项式给出秩 190，总次数至多十的 226 个给出秩 203。在首次可识别的次数 $d$ 上，对这些矩应用固定的线性左逆，再投影至概率单纯形，就能估计各分组的权重。为每种所需序列分配正比例的批次，取有界乘积的样本平均，$O_{F,\delta,s}(\epsilon^{-2d})$ 批就足以用至少 $s$ 的概率把误差控制在 $\delta$ 以内。

证明下界时，取一个非零带符号向量，消去次数至多 $d-1$ 的全部可用单项式。其正部和负部的质量相等，分别归一化，可得总变差距离为一的两种分组律。把任一带标签的单批比特记录概率按 $\epsilon$ 展开，两种规律直到 $d-1$ 阶的系数完全相同。在弱调制下，给定公开随机种子和以往的观测，每个可达的单批结果都具有一致的正概率下界。单批记录集有限，故其 KL 散度为 $O_F(\epsilon^{2d})$。即使九次试验按此前的观测选择设置，对应的决策树也满足此界。各批独立抽取分组，用 KL 链式法则和两点检验界即得相同阶的下界。其中常数取决于精度、置信度和标定。[固定序列的区间秩证书](https://github.com/the-omega-institute/trureturing-experiments/blob/353f48c45464a635ac83c609fd70a7b4084c6127/experiments/ch39-omega-research/replay/native-axis-order/weak-modulation-orthogonality-ranks.py) · [弱调制推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7357106518)

### 调制幅度也未知时需要几次试验？ {#ou-ten-uncalibrated-partition-trials}

仍取同一个已知标架与三个设置，让共同幅度 $0<\epsilon\le 1$ 未知。在设置 $j$ 下，将一次观测的比特减去 $75/512$，再除以该设置已知的非零响应系数。给定分组 $P$，所得均值为 $\epsilon x_{P,j}$，其中 $x_{P,j}$ 为各组余弦的乘积。让不同批次采用不同的带标签序列，便可取得 $\epsilon x_P$ 的矩，总次数可达每批试验次数。

`ARGUED / CERT` 从总体观测概率同时识别幅度和任意分组律，每批十次试验是充要的。每批九次时，复算程序构造了两种归一化的分组律，各自的 203 个权重全为正。分别取幅度 $1/2$ 与 $101/200$，两者至九阶的全部矩都相等，但未乘幅度的第三坐标均值相差超过 $0.0042663$。即使按已观测的比特选择下一个设置，它们仍给出相同的记录概率，因为沿每条指定路径的似然是总次数至多为九的多项式。

证明十次足够时，把 203 个已标定的点记为 $X$。将两个候选幅度同时除以较大者，所得支撑集为 $X$ 与 $tX$，其中 $0<t<1$。把 $[0,1]$ 四等分，证书在每段上构造一个总次数至多为十、在 $X$ 上恒为零的多项式 $F$。对每个 $x\in X$，商 $F(tx)/(1-t)$ 可按多项式延拓到 $t=1$。它在所选区间上的十个 Bernstein 系数严格为正。每段共核验 2,030 个系数，从而对所有较小正幅度和所有候选点都有 $F(tx)>0$。因此可观测的 $F$ 的期望能区分任意两个不同的幅度，即使分组律集中在单个分组上。在幅度相等时，已验证非奇异的 203 阶子式可以恢复全部权重。该结论使用精确的总体观测概率和固定的已知标架。[Loning 的碰撞见证核验 verify_collision()](https://github.com/the-omega-institute/trureturing-experiments/blob/b930196a1326d25a02d184c2532c78904a747c29/experiments/ch39-omega-research/replay/native-axis-order/uncalibrated-partition-inverse.py#L54) · [分离多项式核验 verify_separators()](https://github.com/the-omega-institute/trureturing-experiments/blob/b930196a1326d25a02d184c2532c78904a747c29/experiments/ch39-omega-research/replay/native-axis-order/uncalibrated-partition-inverse.py#L85) · [有理数见证数据](https://github.com/the-omega-institute/trureturing-experiments/blob/b930196a1326d25a02d184c2532c78904a747c29/experiments/ch39-omega-research/replay/native-axis-order/uncalibrated-partition-witnesses.json) · [完整推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7358100247)
