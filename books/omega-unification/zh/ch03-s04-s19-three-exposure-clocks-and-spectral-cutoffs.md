# C.7.3 三次曝光、有限谱窗与时钟共享

[带符号泊松混合的短时延尖点](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)给出相位均值 $F(t)$ 与损失 $D(t)=1-\Re F(t)$。记四个中心的概率为 $p_j$、共同宽度为 $a$、各自的全谱归一化因子为 $Z_j$，则系数 $A=\sum_j p_j a/Z_j$。正零点计数密度的光滑项为 $\log(x/(2\pi))/(2\pi)$。临界线定位采用 [@thm-ou-ch03-imported-rh]。以下实验改变探测频带、曝光次数与零点纵标的抽样方式。

## 弧段选取的零点高度 {#cutoff-arc-selected-heights}

有限弧段也能筛出零点高度。《量子计算的几何直觉》§38.18 的 S 弧在接点两侧各取一点，距接点的弧长都为 $r\beta$，其中 $r=1/4$，$0<\beta<\pi$。两点的初始切向相同。设它们以角速度 $|\Gamma|$ 沿弧长正向行进，到达端点后保持切向。经过角程 $x=t|\Gamma|$，朝外与朝内出发的切向角分别为 $u=\min(\beta+x,\pi)$ 与 $v=\min(|\beta-x|,\pi)$。各自与初始切向比较，保真度之差为 $G_\beta(x)=[\cos(v-\beta)-\cos(u-\beta)]/2$。若零点高度有固定上限，时延充分短时，两次读数逐次相等。

`ARGUED` 对完整的四中心泊松时钟，令 $J_0=\int_0^\infty G_\beta(x)\,dx/x^2$，$J_1=\int_0^\infty G_\beta(x)\log(x/(2\pi))\,dx/x^2$。[泊松制备的配对零点密度](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)给出 $\mathbb E G_\beta(t|\Gamma|)=(At/\pi)[J_0\log(1/t)+J_1]+O_\beta(t^2\log(1/t))$。积分只涉及 $\min(\beta,\pi-\beta)\le x\le\pi+\beta$。恰有一个起点能消去对数项。当 $\beta\le\pi/2$ 时，朝内出发的切向偏角始终较小或相等，故 $J_0>0$。此后，随着起点外移，朝内路线越过接点带来的正贡献严格减小，朝外路线提前停在端点带来的负贡献绝对值严格增大。两者在 $\beta/\pi\approx0.58922149$ 处抵消。此时 $G_\beta$ 先负后正，把对数写成 $\log(x/(3\beta-\pi))$ 不改变 $J_1$，而被积函数处处非负且在一段区间上为正。因此平均读数仍在线性阶区分两处起点。[积分推导、唯一性与区间核验](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7271483542)

在用 §38.18 的门构造的原生直角折线上，直达弧与两段正交弧的累计钟时相同。在接缝处多读一次，能测出什么？在下面的仪器模型中，三次观测共用同一个有符号零点纵坐标 $\Gamma$，其分布取自[四中心带符号泊松制备](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)，临界线位置由冻结定理 [@thm-ou-ch03-imported-rh] 给出。记 $Z_t=e^{it\Gamma}$，取实内积 $\langle X,Y\rangle=\Re\mathbb E(\bar X Y)$。比较读数 $(1+\Re F(t-s))/2$ 非负，共同平移时间后保持不变，而且半正定，因为它就是 $(1,Z_t)/\sqrt2$ 的格拉姆核。这给出了 AXIOM-Ω 第二律中格拉姆正性条款的一个读数实例。

`MODEL` 在 $0,hu,h(u+v)$ 三个时刻读数，其中 $u,v>0$ 固定，$h\downarrow0$。原生等长双弧对应 $u=v=1$，此时 $h$ 是一段弧的钟时乘以标定的相位增益。记 $\rho$ 为 $Z_{hu}-Z_0$ 与 $Z_{h(u+v)}-Z_{hu}$ 的夹角余弦。由极化恒等式，
$$
\rho=\frac{D(h(u+v))-D(hu)-D(hv)}{2\sqrt{D(hu)D(hv)}} .
$$
因此，即使终点读数相同，也能利用中途的观测比较两个增量。令 $L=\log(1/h)$，全配对谱给出
$$
L\rho\longrightarrow-\frac{(u+v)\log(u+v)-u\log u-v\log v}{2\sqrt{uv}} .
$$
`ARGUED` 代入短时延展开后，分子中 $hL$ 项和正比于 $Bh$ 的项都相消。由于 $(u+v)\log(u+v)-u\log u-v\log v>0$，小 $h$ 时分子为负。两段等长时，增量的夹角从钝角一侧趋向直角，且 $L\rho\to-\log2$。

若固定接收频带，记条件矩 $\mu_j=\mathbb E[\Gamma^j\mid |\Gamma|\le H]$ 并要求 $\mu_2>0$，同一组读数的两个增量就趋于同向。将 $D_H(x)=\mu_2x^2/2-\mu_4x^4/24+O(x^6)$ 代入比值得
$$
1-\rho_H=\frac{\mu_4}{8\mu_2}(u+v)^2h^2+O(h^4).
$$
更一般地，置 $Y_t=Z_{ht}-Z_0$。任取有限多个可正可负的时刻 $s,t$，全谱格拉姆矩阵元 $\langle Y_s,Y_t\rangle/[A hL]$ 趋于 $(|s|+|t|-|s-t|)/2$。固定频带后，矩阵元除以 $\mu_2h^2$ 则趋于 $st$。两式都来自 $D(hs)+D(ht)-D(h(t-s))$。这些量是指定仪器的二阶矩。若要解释为物理输运，还需要给出三次测量如何共用零点的测量规律。

### 同一极限 Gram 矩阵下的相干前缀投影 {#ou-coherent-prefix-many-delays}

取正时延并按各自的全谱范数归一化，上式给出相邻时延的相关。另一个具有同一极限 Gram 矩阵的实验把这些方向用作相干钟的前缀态。它在附录 D.9 中自由选取值域包含在频带内的正交投影，起点和各前缀的通过率取最小，再对投影优化。[两前缀的投影与带宽](appendix-a-window-cutoffs-and-path-memory.md#ou-app-window-tail)

若须同时保住更多前缀，两个输出维度能接纳多少制备？固定 $m\ge2$ 与正时延 $a_1<\cdots<a_m$，让所有前缀与同一个起点的保真度分别精确保持。 `ARGUED` 先令 $q\downarrow0$，再将带宽参数 $R$ 送到无穷，归一化残差的 Gram 矩阵趋于 $B_{ij}=\min(a_i,a_j)/\sqrt{a_i a_j}$。写 $d_i=\tfrac14\log(a_{i+1}/a_i)$，记 $\rho_j$ 为秩至多 $j$ 的投影在这两个极限下能取得的最优共同通过率。则 $\rho_2=(1+\sum_i\tanh d_i)^{-1}$，$\rho_m=1-(1+\sum_i\coth d_i)^{-1}$，而 $\rho_{m+1}=1$。例如时延取 $1,4,16$，从两个输出维度增至三个、四个，最优通过率依次为 $3/5,6/7,1$。

原因在于起点占用了一个输出方向。其余方向的残差 Gram 矩阵 $C$ 满足 $0\preceq C\preceq B$，对角元都等于通过率 $r$。令 $c_i=\sqrt{a_i/a_{i+1}}$，则 $z^*B^{-1}z=|z_1|^2+\sum_i |z_{i+1}-c_i z_i|^2/(1-c_i^2)$。只余一个方向时，$C=rzz^*$ 且各 $|z_i|=1$，所有相位相同使这个二次型最小。若余下 $m-1$ 个方向，$C$ 有非零核。令 $H=\max_{|z_i|=1}z^*B^{-1}z$。任意正维复正定矩阵 $B$ 的[相位对偶公式](lean:D5/S3/LinearAlgebra/Matrix/PhaseDualDefect.phase_duality)给出 $H=\max_{x\ne0}(\sum_i|x_i|)^2/(x^*Bx)$。极大相位 $z$ 使非零向量 $B^{-1}z$ 取等。若 $B$ 的对角元同为 $d$，[共同对角元的可行区间](lean:D5/S3/LinearAlgebra/Matrix/PhaseDualDefect.defect_bound)给出全部取值。存在 $0\preceq C\preceq B$，其核非零、对角元均为 $r$，当且仅当 $0\le r\le d-1/H$。此处 $d=1$。逐位交替相位实现最大值，取 $B-C=(1-r)zz^*$ 即可取等。固定首尾时延时，在对数坐标上等距排列使这两种秩限制下的最优通过率都取最小值。[时延间隔、容量与精确矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7332407507)

## 分辨夹角所需的试验次数 {#cutoff-angle-trial-count}

重复采集多少次才能分辨钝角？每次采集在 $0,h,2h$ 三个时刻共用一个纵坐标，$m$ 次采集之间独立抽取。置 $c=\cos(h\Gamma)$、$X=1-c$、$Y=2c(1-c)$，用横线表示样本均值。当 $\bar X>0$ 时，样本夹角余弦为 $\bar Y/(2\bar X)$。若在 $h\downarrow0$ 时反复使用同一组有限多个纵坐标，样本余弦几乎必然趋于 $1$。它是这些 $c$ 以 $1-c$ 为权的平均，而每个抽到的非零纵坐标在足够小的正 $h$ 下都有 $1-c>0$。

`ARGUED` 全谱总体的夹角余弦从负侧趋于零。为测出它的符号，令 $m=m(h)$，并记 $C=A/2$、$L=\log(1/h)$。由短时延尖点和余弦积化和差式，
$$
\begin{aligned}
\mathbb E X&=D(h)\sim ChL,& \mathbb E Y&=D(2h)-2D(h)\sim-2Ch\log2,\\
\mathbb E X^2&=2D(h)-D(2h)/2,&
\mathbb E Y^2&=6D(h)-4D(2h)+2D(3h)-D(4h)/2.
\end{aligned}
$$
于是 $X,Y$ 的方差分别渐近于 $ChL$ 和 $2ChL$。$\bar X$ 的相对均方误差趋于零当且仅当 $mhL\to\infty$。对 $\bar Y$，相应条件为 $mh/L\to\infty$。两种测量所需的采集次数因而相差一个 $L^2$ 量级的因子。

若 $mhL\to\infty$ 且 $mh/L\to\kappa\in[0,\infty)$，那么样本分子为负的概率趋于 $\Phi(\sqrt{2C\kappa}\,\log2)$，其中 $\Phi$ 是标准正态分布函数。中心化的 $Y-\mathbb EY$ 有界，总方差 $m\operatorname{Var}Y$ 发散，故可对三角阵列用中心极限定理。当 $mh/L\to\infty$ 时，由切比雪夫不等式，该概率趋于一。这说明在同一组光滑相位轨迹上细化读数与独立增加谱记录数，对测得的夹角有不同影响。

若采集数处于 $mh\log(1/h)\to\tau\in(0,\infty)$ 的尺度，同一台三次曝光仪器会读出什么？每份记录内共用零点、各份记录独立时，样本夹角余弦具有一个随机极限。在 $w\in(0,2)$ 上取跳幅的泊松点过程，强度为
$$
\nu_\tau(dw)=\frac{C\tau}{\pi w\sqrt{w(2-w)}}\,dw,\qquad C=A/2 .
$$
记 $S_j=\sum w^j$，极限余弦为 $R_\tau=1-S_2/S_1$。这个过程有无穷多个小跳，且几乎必然有 $0<S_1<\infty$。读到锐角与钝角的概率都严格为正。

`ARGUED` 配对零点的尾部满足 $\Pr(|\Gamma|>x)\sim(2C/\pi)\log(x)/x$。令 $y=h|\Gamma|$，则对 $0<a<b$，落在 $(a,b]$ 内的记录数的期望趋于 $(2C\tau/\pi)(1/a-1/b)$。由多项分布，不相交区间上的计数趋于独立泊松变量。至少有一份记录满足 $y>R$ 的概率上极限不超过 $2C\tau/(\pi R)$。对 $y<\varepsilon$，将尾概率与 $y^2$ 分部积分，可知这部分 $1-\cos y$ 之和的期望上极限为 $O_\tau(\varepsilon)$。因 $0\le w=1-\cos y\le2$，同一估计也控制跳幅的平方和。为求映射后的强度，置 $\theta=\arccos(1-w)$。所有正原像的倒数平方之和为 $\sum_{k\in\mathbb Z}(2\pi k+\theta)^{-2}=1/(2w)$，而 $|dw/dy|=\sqrt{w(2-w)}$。将样本余弦的比值应用于极限跳幅和，即得上述分布。

要让余弦取到任一符号，可在 $1$ 的相应一侧选一个远离 $0,2$ 的小区间，要求其中恰有一个跳幅，并且没有别的跳幅超过 $\delta$。这一事件概率为正。其余小跳的总和与该事件独立，其期望随 $\delta$ 趋于零，故总和也以正概率足够小。当 $\tau\downarrow0$ 时，最大跳幅依概率趋于零，由 $S_2/S_1\le\max w$ 得 $R_\tau\to1$。当 $\tau\to\infty$ 时，$\sqrt{2C\tau}\,R_\tau$ 依分布趋于标准正态。事实上，$S_1/(C\tau)$ 依概率趋于一，中心化泊松和 $2(S_1-S_2)$ 的方差为 $2C\tau$。其跳幅有界，对特征指数作展开即得正态极限。这两个极限量化了独立制备的实验之间读数的波动。

## 分辨短时延尖点所需的截断 {#cutoff-cusp-bandwidth}

若仪器只保留有限高度的零点，缩短时延后还能读到上述尖点吗？在同一泊松混合中，只接收 $|\Gamma|\le H$ 的记录并重新归一化。设实际时延为 $tU$，速率 $U$ 与纵坐标独立，分布固定，满足 $0<m\le U\le M$ 和 $\mathbb E U=1$。记 $D_H^U(t)=\mathbb E[1-\cos(tU\Gamma)\mid |\Gamma|\le H]$。固定一个能接收到记录的 $H$，则首项为 $t^2\mathbb E[U^2]\mathbb E[\Gamma^2\mid |\Gamma|\le H]/2$。若 $t\to0$ 且 $H|t|\to\lambda\in(0,\infty)$，主系数随可见频带而变，

$$
\frac{D_H^U(t)}{(A/2)|t|\log(1/|t|)}
\longrightarrow \mathbb E[U K(\lambda U)],\qquad
K(x)=\frac2\pi\int_0^x\frac{1-\cos y}{y^2}\,dy .
$$

`ARGUED` 给定 $U=v$，配对核的尾项为 $2A/\gamma^2$。把正零点计数换成其光滑密度项 $\log(\gamma/(2\pi))/(2\pi)$，令 $y=|t|v\gamma$。乘在 $\log(1/|t|)$ 前的积分上限趋于 $\lambda v$。计数误差经分部积分，除内部余项外只增加截止点处的 $O(H^{-2}\log H)$。这些估计在 $m\le v\le M$ 上一致，接收概率趋于 $1$。若 $H|t|\to\infty$，略去的质量为 $O(\log H/H)$，恢复完整尖点系数 $A/2$。全谱下与匀速钟的损失差为 $-(A/2)|t|\mathbb E[U\log U]+o(|t|)$，这是把上文的短时展开在 $v$ 上平均所得。

`CERT` 取等概率速率 $U=3/4,5/4$。与匀速 $U=1$ 相比，$\lambda=\pi/2$ 时归一化主系数增加 $0.01984$ 至 $0.01985$，$\lambda=3\pi/2$ 时则减少 $0.01785$ 至 $0.01786$。这两个方向可由曲率直接读出。函数 $vK(\lambda v)$ 的二阶导数为 $2\sin(\lambda v)/(\pi v)$，在两个实验各自的整个速率区间上依次为正和负。

频带要多宽，才能分辨两段等长弧的读数增量之间的钝角？沿用 $0,h,2h$ 三次观测共用零点的模型，记 $C=A/2$、$L=\log(1/h)$。两增量的夹角余弦为 $\rho_H=D_H(2h)/(2D_H(h))-1$。由上文的匀速截止公式，当 $Hh\to\lambda\in(0,\infty)$ 时，$\rho_H\to K(2\lambda)/K(\lambda)-1>0$。这是因为定义 $K$ 的被积函数非负，仅在孤立点为零。

`ARGUED` 进一步扩大频带便可分辨符号变化。若 $Hh/L\to\kappa\in(0,\infty)$，则
$$
L\rho_H\longrightarrow-\log 2+\frac1{\pi\kappa}.
$$
因此 $\kappa<1/(\pi\log2)$ 时，两增量在足够小的尺度下成锐角，$\kappa>1/(\pi\log2)$ 时则成钝角。为求此系数，可直接用接收范围内的未归一化测度取比，因为其总质量在分子分母中相消。全谱分子 $D(2h)-2D(h)$ 为 $-2Ch\log2+O(h^2L^2)$。去掉频带外的零点后，分子增加了带外质量 $P_H$ 和两个带外余弦积分的线性组合。将配对谱的尾部对正零点计数求和可得
$$
P_H=\frac{2C}{\pi H}[\log H+O(1)] .
$$
对 $j=1,2$，光滑尾部乘以 $\cos(jh x)$ 的积分经分部积分后为 $O(\log H/(hH^2))$。用零点计数的 $O(\log x)$ 余项与核的导数相乘，再引入 $O(\log H/H^2+h\log H/H)$ 的误差。截止点的零点计入或舍去都满足这两个估计。在所取尺度上，振荡项的总误差为 $O(h/L)$，未归一化分母为 $2ChL+O(h)$，从而得到上式。

若精确取 $Hh=L/(\pi\log2)$，首项相消。将 $\log H=L+\log L-\log(\pi\log2)$ 代回带外质量，可得 $L^2\rho_H/\log L\to\log2$，故临界设定最终也给出锐角。这些比较共用相同的采集时长和滤波前的终点相位律，增量夹角测出了选择不同零点高度的效应。

从仪器读数反推钟速分布，需要测多少种截断？在任意开区间内精确扫描 $C(\lambda)=\mathbb E[UK(\lambda U)]$，即可由其导数恢复速率的余弦变换，进而确定有界正速率的分布。只在预先选定的有限多个截断处取值，仍有不同的均值为一的速率分布给出相同读数。[反演推导与四速率算例](appendix-c.md#sec-ou-cutoff-rate-inversion)

## 共用纵标与独立重抽 {#cutoff-shared-ordinate}

`MODEL` 对同一总延迟 $t\ne0$，沿整条路共用一次抽到的有符号零点时，相位均值始终是 $F(t)$。若在每段独立重采样原生四中心泊松分布，令正的段长占比为 $\alpha_j$，其和为 $1$，则均值为 $\prod_j F(t\alpha_j)$。上述尖点给出一个依赖分割的读数。令 $H=\sum_j\alpha_j\log(1/\alpha_j)$ 为分割的熵，采用自然对数。`ARGUED` 当最大占比趋零时，

$$
\log\left|\prod_j F(t\alpha_j)\right|
=-\frac{A|t|}{2}\,[H+\log(1/|t|)+B]+o(1).
$$

例如分成 $n$ 个等长段时，可见度的衰减因子为 $n^{-A|t|/2}$ 乘以一个只依赖总延迟的正常数，再乘以趋于 $1$ 的因子。还可以直接考察各段的独立零点 $\gamma_j$。只须 $H\to\infty$，加权和 $\sum_j\alpha_j\gamma_j/H$ 便依分布收敛至位置为 $0$、尺度为 $A/2$ 的柯西分布。把 $t$ 换成 $t/H$ 后，每个相位自变量大小至多为 $|t|/H$，余项可一致求和，特征函数趋于 $\exp(-A|t|/2)$。这一极限允许某一段保留固定的正占比。是否在各段共享谱记录是这项观测的实验条件。

`MODEL` 一种分配独立谱记录的方式，是在长度为 $|t|$ 的延迟内，每逢速率 $r_t$ 的齐次泊松钟响一次，重新抽取有符号零点。独立区段数为 $k=1+\mathrm{Poisson}(r_t|t|)$。给定 $k$ 时，各段占比等分布于 $k$ 个独立、均值为一的指数变量除以它们的总和。分割熵的条件均值为 $\sum_{j=1}^k 1/j-1$。当 $r_t|t|\to\infty$ 时，分割熵减去 $\log(r_t|t|)$ 依概率趋于 $\gamma_{\rm E}-1$。

`ARGUED` 令 $t\to0$。若 $r_t|t|\to\infty$ 且 $|t|\log(r_t|t|)\to\lambda$，则相位均值趋于 $\exp(-A\lambda/2)$，在 $\lambda=\infty$ 时极限为零。若 $r_t|t|$ 有界，极限为 $1$。这是因为当 $t\to0$ 时，所有区段的尖点余项之和一致地为 $o(|t|)$，总相位漂移为 $O(|t|)$。即便缩放后分割熵的均值相同，随机选取刷新方式也能留下可测差别。例如以相同比例选用全程共享单个记录或 $\lceil\exp(2\lambda/|t|)\rceil$ 个等长独立区段。在 $0<\lambda<\infty$ 时，所得相位均值趋于 $[1+\exp(-A\lambda)]/2$。

`MODEL` 若由零点谱高决定门选择保持的时间，重复观测许多独立区块，每个区块读取两个符号，它们的联合分布可以区分全程共用同一谱高和中途重抽谱高两种制备。对任一正间隔，两种制备下四组符号对的概率都为正。按 $(1/4+\gamma^2)^{-1}$ 的归一化权重抽取正谱高 $\Gamma$，约定所选时间单位下卦门按速率 $\Gamma$ 的泊松钟重新独立抽取。等概率准备两种正交卦门，使一次门后的带符号二元读数分别恒为 $-1,+1$，两次门后的读数都是公平随机符号。每次测量重新制备输入，两阶段的单次均值都是零。若首尾两次测量间换过门，符号也就失去了相关性。令 $S(u)=\mathbb E e^{-u\Gamma}$。在两个长度为 $t$ 的间隔中，共用一次谱高抽取时，两阶段联合读数的总变差距离为 $S(2t)/2$；在中点独立重抽谱高时，距离为 $S(t)^2/2$。两者相差 $\tfrac12\operatorname{Var}(e^{-t\Gamma})$。固定有限零点表时它按 $t^2$ 缩小，计入全谱后则按 $t\log(1/t)$ 缩小。区别来自高谱尾部。卦门与谱高之间的刷新律是此处的模型输入。[两门设置、零点计数与短时系数](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7267164205)

`MODEL` 两种零点共享方式即使在任意三个时隙上都给出同一联合分布，四个时隙仍可区分它们。把两段路线各分成两个时隙。第一种方式均匀选择三个时隙共享一次抽取，剩下一个独立。第二种方式以 $1/4$ 的概率让四个全共享，其余情况下均匀选择一种两两配对，每对共享，两个对独立。限制到任意三个时隙时，全共享和三个指定的单对共享情形各以 $1/4$ 的概率出现。

记 $\phi(t)=|F(t)|^2$。在四个时隙上的记录为 $\Gamma_j$，用符号 $(+,+,-,-)$ 累积相位并测其余弦。第一种方式的均值是 $\phi(t)$，第二种是 $[3+\phi(2t)]/4$。对两个独立记录 $\Gamma,\Gamma'$，两均值之差恰为 $\tfrac12\mathbb E\{[1-\cos(t(\Gamma-\Gamma'))]^2\}$，这里平方作用于被积函数。`CERT` 取四中心原生制备，记 $\Delta=\gamma_{11831}-\gamma_{11431}$。设 $t=\pi/\widehat\Delta$，且 $|\Delta/\widehat\Delta-1|\le1/100$。仅保留两个中心的交叉配对，便给出差值大于 $0.2602$。因此，即便任意三个时隙的测量已完全吻合，该相位比较仍有可分辨的差别。

手工推导（`ARGUED`）。取秩五的 Ω 比量 $(1+\Re q)/2$，怎样比较一段直行与两段直角转动？在同一正零点纵坐标 $\gamma$ 上，两段分别给出 $e^{i\gamma t}$ 和 $e^{j\gamma t}$，乘积的实部是 $\cos^2(\gamma t)$。把直行转角标定为 $\sqrt2\gamma t$，两条路线的一阶位移相同。在固定 $\gamma$ 上，折线路线的读数比直行高 $(\gamma t)^4/12+O((\gamma t)^6)$。若每个正零点按 $1/[W(\gamma^2+1/4)]$ 加权，$W$ 取归一化常数，则平均差渐近为 $(\sqrt2-1)t\log(1/t)/(8W)$。任意固定的一张有限零点表都保留四次律。全谱中不断增加的高频项改变了短时读数的阶。[谱尾推导与有限表复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7266865342)

要检验四时隙的相位差是否来自分块共享，可同时读取两时隙相关。在一个有限制备例中，设固定滞后 $t$ 处的相位因子 $Z_j=e^{it\Gamma_j}$ 各自服从分布 $\nu$，在 $(1,i,-1,-i)$ 上的概率依次为 $(33,3,2,1)/39$。记 $Y_j=Z_j-\mathbb E_\nu Z$、$R=\Re\mathbb E[Y_1\overline{Y_2}]$，以及 $D=\Re\mathbb E[Y_1Y_3\overline{Y_2Y_4}-Y_1Y_2\overline{Y_3Y_4}]$。若制备先随机选取一个分割，再在各块间从 $\nu$ 独立抽取、块内共享，则枚举四时隙的分割给出 $D\le\kappa R$，其中 $\kappa=492/1807$。另取联合分布 $\nu^{\otimes4}+(396/39^4)(\delta_i-\delta_1)^{\otimes2}\otimes(\delta_{-1}-\delta_1)^{\otimes2}$，其中 $\delta_z$ 是位于 $z$ 的点质量。对任一时隙求和都会消去修正项，因此任意三个时隙相互独立，$R=0$，但 $D=d=3168/39^4$。若边缘均值已精确校准，且展开式所用的各个未中心化复相位均值的绝对误差至多为 $d/100$，则以 $d/2$ 为阈值可区分这两种制备：测得的 $D-\kappa R$ 高于阈值时排除分块共享，至多等于阈值时排除上述指定耦合。

## 三次曝光能否消去随时间漂移的相位零点？ {#ou-exposure-affine-phase-calibration}

`MODEL` 对同一种联络重复制备三次正交折路，首段方向依次取 $+i,-i,+i$，角长均为 $h$，第二段角长相同。设 $\theta=(1-2\lambda)h$。对于曝光时刻 $0,rT,T$，其中 $0<r<1$，仪器的理想单位相位 $z_0,z_1,z_2$ 分别有几何相位 $\theta,-\theta,\theta$，另叠加零点漂移 $\chi(t)$。先让 $\chi(t)=\alpha+vt$，截距和斜率都未知，拟合每个候选联络时均可选取。

`ARGUED` 若 $r=p/q$ 是既约分数，则三次读数给出完整的漂移不变量
$$
z_0^{\,q-p}z_1^{-q}z_2^{\,p}=e^{2q\mathrm i\theta}.
$$
三个整数系数之和与它们对时间的加权和都为零。反过来，若两个记录在这个乘积上相等，用一条仿射相位先对齐两端。改变末端的整周绕数 $k$ 可使中间时刻 $rT$ 处的修正增加 $2\pi kp/q$。因 $p,q$ 互素，这些修正遍历全部 $q$ 个剩余类，乘积相等保证中间记录也可对齐。

记实测相位为 $\widetilde z_j=z_j e^{i\epsilon_j}$，其中 $|\epsilon_j|\le\delta$。若两个候选在无漂移时的不变量相位相距 $L\in[0,\pi]$，允许每个原始相位各有角误差 $\delta$，首次共同报告的半径恰为 $L/(4q)$。系数绝对值之和为 $2q$，每组报告可把不变量移动至多 $2q\delta$。令两组都到达短弧中点，每组内按系数符号分配等大的原始角误差，便取到该界。比如等时距 $r=1/2$ 且 $h=\pi/6$ 时，两种平坦输运和 Levi-Civita 输运对应的三个不变量相位等距，半径为 $\pi/12$。

若允许零点有曲率 $|\chi''|\le A$，线性插值余项使不变量增加的角度至多为 $K=qAT^2r(1-r)/2$。每个介于 $-K$ 和 $K$ 的值均可由二次零点函数取到，其上还可叠加任意仿射项。允许两个候选各自选取容许的漂移时，临界半径为 $(L-2K)_+/(4q)$。若两者共用同一个曲率余项，两个不变量的相位同时转过相同角度，间隔仍为 $L$。时刻比例的精确性也有作用。若 $r$ 无理且斜率无界，对齐两端后，改变末端绕数使中间相位转过 $2\pi kr$，这些角在圆上稠密。于是对于任意给定的两种输运，任意正的误差半径都允许一组共同的实测报告。误差为零时能否精确相合还取决于两种几何相位。

`ARGUED` 若仪器给出斜率上界 $|v|\le V$，无理曝光比例也有可计算的辨别半径。设两个候选的几何角之差为 $D$，令 $B=2VT$。相对斜率在两端之间积累的相位 $x$ 可取 $[-B,B]$ 中任一值。去掉共同可调的常量后，三次理想记录的相位差为 $0,rx-2D,x$。记 $W(x)$ 为覆盖这三点的最短圆弧长。两组原始读数各有角误差 $\delta$ 时，能给出同一报告恰当且仅当 $W(x)\le4\delta$ 对某个容许 $x$ 成立。事实上，相对截距可把覆盖弧的中点移到零，两组读数可平分余下的逐点差异。

求最小弧长只须检查 $x=\pm B$ 以及区间内的整周 $x=2\pi k$。为此将两个角分别提升到实轴。写 $y=x-2\pi k$、$a=2\pi(kr-m)-2D$，则三个提升值的极差为
$$
\max\{|y|,\ |a+ry|,\ |a-(1-r)y|\}.
$$
它关于 $y$ 凸，且在 $y=0$ 取最小值 $|a|$，因为后两项绝对值内的量以权重 $1-r,r$ 平均恰为 $a$。对每种提升取容许区间中距离零最近的 $y$，再对提升取最小值，即得上述有限搜索。当 $B=2\pi N$、$N$ 为非负整数时，端点也是整周，首次歧义的原始角误差半径恰为
$$
\delta_N=\frac{\pi}{2}\min_{\substack{|k|\le N\\m\in\mathbb Z}}|kr-m-D/\pi|.
$$

例如取 $r=(\sqrt5-1)/2$、$h=\pi/6$。三种候选输运的成对差异可取 $D/\pi=j/6$，$j=1,2$。取最近的 $m$，令 $b=6kr-6m-j$，则 $|b|\le3$。它与二次共轭 $b'$ 的积为非零整数，且 $|b'|\le3+6\sqrt5N$，所以每对都有 $\delta_N\ge\pi/[12(3+6\sqrt5N)]$。反向上界可由 $r$ 的斐波那契连分数收敛分数 $p/q$ 求出。取 $q\le N+1$ 最大的斐波那契分母，$kp/q$（$0\le k<q$）在圆周上遍历间距 $1/q$ 的格点，且 $|r-p/q|<1/q^2$，于是 $\delta_N\le3\pi/(4q)$。`CERT` 对 $N=20$ 枚举整周，$j=1,2$ 的半径分别为 $0.021478$ 与 $0.011145$ 弧度（取六位小数）。可见在这组观测切片中，有限斜率使不同输运的理想记录保持正距离，允许的相对绕数增大时该距离逐渐缩小。

<a id="ou-exposure-signed-window"></a>

`MODEL` 三次曝光也能检验两次抽取是否保留同一条零点记录。在上面的有理时刻模型中，固定 $p/q$ 和几何角 $\theta$，令两个非零时刻另积累相位 $rT\Gamma_1$ 与 $T\Gamma_2$。两次抽取使用相同的边缘分布，其权重来自[三角窗](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-triangular-window)。由 [@thm-ou-ch03-imported-rh]，将每个非平凡零点写成 $1/2+\mathrm i\gamma$，在有符号纵坐标 $\gamma$ 上赋概率 $\pi_\gamma=m_\gamma H(\gamma)/Z$，其中 $m_\gamma$ 为重数，$H(y)=\frac1{20}\operatorname{sinc}^2(y/40)$，$Z=\sum_\gamma m_\gamma H(\gamma)$ 对不同纵坐标求和。采用仿射仪器漂移，除去三次曝光不变量中已标定的 $e^{2q\mathrm i\theta}$。剩下的因子恰为 $e^{\mathrm is(\Gamma_2-\Gamma_1)}$，其中 $s=pT$。

`ARGUED` 设扫描 $s$ 时两次抽取的联合分布固定，归一化因子的均值记为 $G(s)$。将 $\operatorname{Re}G(s)$ 在 $0\le s\le R$ 上积分并除以 $R$。对于每个非零差 $d$，对应的平均为 $\sin(Rd)/(Rd)$，在 $d=0$ 时为一。由有界收敛，极限恰为 $\Pr(\Gamma_1=\Gamma_2)$。若以概率 $\rho$ 沿用原抽样，其余情况独立重抽，写 $F(s)=\sum_\gamma\pi_\gamma e^{\mathrm is\gamma}$，则 $G(s)=\rho+(1-\rho)|F(s)|^2$，平均的极限为 $\rho+(1-\rho)Q$，其中 $Q=\sum_\gamma\pi_\gamma^2$ 是独立抽样偶然取到相同值的概率。

`CERT` 对于这里的窗，$0.01385<Q<0.01392$。复算可截在 $T_0=74000$，[Odlyzko 的序号表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)给出半径 $3\times10^{-9}$ 的区间，第 $98625$、$98626$ 项分别低于和高于截点。[Platt 定理 5.1 及其图灵计数](https://research-information.bris.ac.uk/ws/files/78836669/platt_zeta_submitted.pdf#page=9)验证了这段有限高度内零点的单性与计数的完备性。累加 $Z_0=2\sum_{0<\gamma\le T_0}H(\gamma)$ 与 $B_0=2\sum_{0<\gamma\le T_0}H(\gamma)^2$，以 $96$ 位球算术得到 $1.66637813<Z_0<1.66637816$、$0.03863275<B_0<0.03863276$。[三角窗的零点尾界](ch03-s04-s04-prime-frequency-clock-filters.md)给出遗漏总权重 $D\le U(T_0)<0.003571$。共轭配对使正负两侧各占 $D/2$，即使高处有重零点，按相同坐标分组后的平方和也至多为 $D^2/2$。故
$$
\frac{B_0}{(Z_0+U(T_0))^2}\le Q\le
\frac{B_0+U(T_0)^2/2}{Z_0^2}.
$$
用上述复用与独立重抽的混合模型解释长扫描时，应把这项偶合率计入读数。[零点表及精度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) · [零点尾界](https://doi.org/10.1090/mcom/3652)

`ARGUED` 有限扫描也可给出相同纵坐标概率的上下界。设 $D_0=\Pr(\Gamma_1=\Gamma_2)$，在理想的均值曲线上取三角加权平均
$$
J_R=\frac{2}{R}\int_0^R(1-s/R)\operatorname{Re}G(s)\,ds .
$$
对于差 $d$，这项积分给出 $\operatorname{sinc}^2(Rd/2)$。相同纵坐标贡献一，其他差值贡献在零与 $\min(1,4/(R^2d^2))$ 之间。对前 $98625$ 个正纵坐标，令 $g_j$ 为第 $j$ 个到其他任一有符号纵坐标的距离下界。[有限区间的单性与计数完备性](https://research-information.bris.ac.uk/ws/files/78836669/platt_zeta_submitted.pdf#page=9)保证相邻序号确实对应相邻零点。对左右间距各扣除两端的[表列误差](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)就可得到 $g_j$。在第一个正纵坐标左边取其负伴侣，在最后一个右边多读一行表。负纵坐标用相同距离界。

按第一次抽到的纵坐标求和。它位于已查高度内且第二次抽到不同值时，核贡献至多 $4/(R^2g_j^2)$。落在已查范围以外时，核至多为一，其边缘概率至多为 $U(T_0)/(Z_0+U(T_0))$。于是对具有上述边缘分布的任何固定联合分布，都有
$$
0\le J_R-D_0
\le\frac{U(T_0)}{Z_0+U(T_0)}
+\frac{4}{R^2Z_0}\sum_{j=1}^{98625}\frac{2H(\gamma_j)}{g_j^2}
<0.002138+\frac{1.969}{R^2}.
$$
`CERT` 计算右端时，把每行纵坐标扩为误差半径 $3\times10^{-9}$ 的区间，在相邻两间隔的下界中取较小者。由此得到表中最小间隔大于 $0.01470146$，但求和保留每行各自的 $g_j$。例如扫描至 $R=100$，偶合率就在 $[J_R-0.002335,J_R]$ 内。该界量化有限扫描长度造成的系统偏差，有限样本估计 $G$ 时的抽样误差还需按实际制备评估。[Odlyzko 零点表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="ou-exposure-zero-calibration"></a>

`ARGUED` 在“以概率 $\rho$ 复用，否则独立重抽”的制备下，只用一个延迟也可读出 $\rho$。在各次试验中固定几何角 $\theta$，允许每次试验有各自的仿射时钟漂移。记三次曝光给出的单位复数为 $I$。由上式，$|\mathbb E I|=\rho+(1-\rho)|F(s)|^2$。有符号零点的权重对称，故 $F(s)=S(s)/Z$。取 $s_*=pT=\log 8+d_*$，其中 $0.02089<d_*<0.02090$ 是中心在 $\log 8$ 的窗向右移动时的首个变号偏移。此时 $S(s_*)=0$，所以 $|\mathbb E I|=\rho$。计算时要先平均复读数再取模。固定的未知几何相位在取模后消去。独立重抽有时也会碰到同一纵坐标，它的整个复均值在这个延迟恰好为零。[素数幂窗的变号点](ch03-s04-s04-prime-frequency-clock-filters.md)

若把延迟设在 $s_0=\log 8+0.020895$，则 $|s_0-s_*|<5\times10^{-6}$。在 $|s-s_0|\le10^{-4}$ 内只有 $8$ 的素数幂项有贡献。其斜率是 $20\log 2/\sqrt 8$。取[背景项 $B$ 及其核 $A(x)=e^{-x/2}/(1-e^{-2x})$](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-background-kernel)，由 $s<2.101$、$s-\eta>2$ 和 $-A'(x)=A(x)(1/2+2/(e^{2x}-1))$ 得 $0<B'(s)<0.08$，故 $|S'(s)|<5$。再用 $Z>1.6663$，
$$
0\le|\mathbb E I|-\rho\le (1-\rho)\left(\frac{5|s-s_*|}{1.6663}\right)^2 .
$$
`CERT` 在标称设置 $s_0$，偏差小于 $2.26\times10^{-10}$。再容许 $10^{-4}$ 的总延迟误差，偏差小于 $10^{-7}$。若时长抖动与抽样及复用选择独立，且每次试验均满足 $|pT-s_0|\le10^{-4}$、三次曝光保持 $0,pT/q,T$ 的比例、$\theta$ 跨试验固定，则后一偏差界同样成立。对应的总时长误差条件为 $|T-s_0/p|\le10^{-4}/p$。

`ARGUED` 在准确延迟 $s_*$ 重复 $n\ge2$ 次独立试验，记 $\bar I=n^{-1}\sum_{j=1}^n I_j$。即便完全独立重抽，$|\bar I|^2$ 的期望也有 $1/n$ 的底数。将每条记录与其他记录配对，可得到固定几何相位下 $\rho^2$ 的无偏估计
$$
U_n=\frac{n|\bar I|^2-1}{n-1}
=\binom n2^{-1}\sum_{j<k}\operatorname{Re}(I_j\overline{I_k}).
$$
不同次试验独立，故每项的期望都是 $|\mathbb E I|^2=\rho^2$。当 $\rho=0$ 时，$\mathbb E I=0$，两对的指标即使有一个相同，其乘积的期望仍为零，只需在共有读数上取条件期望。单项平方的期望为 $(1+|\mathbb E I^2|^2)/2$，而独立重抽给出 $|\mathbb E I^2|=|F(2s_*)|^2$。因此
$$
\operatorname{Var}_{\rho=0}(U_n)=\frac{1+|F(2s_*)|^4}{n(n-1)} .
$$

<a id="ou-exposure-double-delay"></a>

`CERT` 这个方差可由素数侧核算。令 $t=2s_*=\log 64+v$，其中 $0.04178<v<0.04180$。窗内仅有两个素数幂 $64$ 与 $67$。取[三角窗 $g(x)=(1-|x|/\eta)_+$](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-triangular-window)，则 $S(t)=B(t)-(\log 2)g(v)/8-(\log67)g(\log67-t)/\sqrt{67}$。取 $\eta=1/20$、$H(i/2)=8(\cosh(\eta/2)-1)/\eta$，用 $\eta A(t+\eta)$ 与 $\eta A(t-\eta)$ 夹住背景的积分项，再用上面的截断质量及尾界夹住 $Z$，得到 $-0.0471<F(t)<-0.0466$。故方差分子小于 $1.000005$。例如做 $100$ 次独立试验，若以 $U_{100}\ge0.04382$ 判定有复用，单侧切比雪夫不等式给出纯重抽下误报概率至多 $5\%$。这个判据使用准确的窗零点以及三次曝光的理想复读数。

## 按零点纵标抽样原生门词 {#ou-poisson-ordinate-gate-sampling}

由[已引入的临界线定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)，以下两种制备所取的零点均可写为 $1/2+i\gamma$。

**一个零点高度能为多少步门提供均匀抽样？** `ARGUED` 沿用《量子计算的几何直觉》§38.18 的标定。从 $0<\gamma\le T$ 的非平凡零点 $\rho=1/2+i\gamma$ 中按解析重数等权抽取一个，记总数为 $N(T)$。对 $p=2,3,5,7,11,13$，将 $x_p=\gamma\log p/(2\pi)\bmod 1$ 保留至整条门字结束。第 $j$ 步取 $\cos(2\pi 2^j x_p)$ 的符号，恰为零时取正，$0\le j<d$。每步按素数顺序将前三位和后三位分别读成左右原生三爻。所得门字记为 $W_d(x)$。若 $x$ 服从六维环面上的 Haar 概率，单个坐标平移半圈几乎处处只翻转首位，倍增又保持均匀分布。对余下各位归纳，再用六坐标独立性，得到 $d$ 个独立均匀卦门的分布 $U_d$。对零点相位分布 $\mu$，以下手工推导给出

$$
\Delta_{T,d}=\sup_E\left|\Pr_\mu(W_d\in E)-U_d(E)\right|
\ll \frac{2^d+1}{\log T}.
$$

这里取遍所有深度 $d\ge1$ 的门字事件，常数与 $d,T$ 无关。因此 $2^d=o(\log T)$ 时整条门字的总变差趋于零。

对充分大的 $T$，取 $H=\lfloor\log T/(2\log 30030)\rfloor$。对 $0<\|k\|_\infty\le H$，酌取共轭，使 $X=\exp|\sum_p k_p\log p|=A/B>1$ 为既约分数。唯一分解给出 $AB=\prod_p p^{|k_p|}\le30030^H\le\sqrt T$。与 $2$ 的幂比较可知，最近素数幂 $q\le2X$，故 $\log X\ge1/A$，且 $q\ne X$ 时 $|\log(X/q)|\ge1/(2A)$，因为 $|A-Bq|\ge1$。在附录 C.1 的尖截断公式中，振荡积分在非共振处至多为 $2/|\log(X/q)|$，在共振处等于 $T$。由临界线定理，零点项中的 $X^\rho$ 除以 $\sqrt X$ 后成为纯相位 $X^{i\gamma}$。归一化后的余项连同非共振项一致为 $O(\sqrt{AB}\log^2(3T))$，其中用到 $A/\sqrt X=\sqrt{AB}$。再除以 $N(T)\sim T\log T/(2\pi)$，即得

$$
\widehat\mu(k)=M_k+O(T^{-3/4}\log T),\qquad
M_{\pm n e_p}=-\frac{T\log p}{2\pi N(T)p^{n/2}}\quad(1\le n\le H).
$$

其余非零模式均有 $M_k=0$，因为 $X$ 恰为素数幂只可能在单一素数轴上。六个几何级数给出 $\sum_{k\ne0}|M_k|\ll1/\log T$（求和限于上述频带），而 $O(H^6)$ 项余量之和为 $o(1/\log T)$。[附录 C.1 的尖截断估计](appendix-c.md#尖截断的陆道和)

为控制舍入边界，取 $m=\lfloor H/2\rfloor+1$ 及圆上的费耶核 $F_m(u)=m^{-1}(\sin(\pi m u)/\sin(\pi u))^2$，在零点取连续值。平方归一化核 $K_m=F_m^2/\int F_m^2$ 的次数为 $2m-2\le H$。由 $\int F_m^2=(2m^2+1)/(3m)$ 与正弦界，$K_m(u)\ll\min(m,m^{-3}\|u\|^{-4})$，其中 $\|u\|$ 是到最近整数的距离。在 $\|u\|\le1/(4m)$ 上 $F_m\ge4m/\pi^2$，故该区间的核质量有固定正下界。独立扰动 $Z$ 取乘积密度 $K=K_m^{\otimes6}$，则 $\Pr(\|Z\|_\infty\le1/H)\ge c>0$，对上界积分有 $\mathbb E\|Z\|_\infty\ll1/H$。由于 $|\widehat K|\le1$，以上傅里叶绝对和给出 $\mu*K$ 相对于 Haar 概率的密度 $1+O(1/\log T)$，逐点一致。

每个坐标的分界点是 $(2\ell+1)/2^{j+2}\bmod1$，共 $\sum_{j=0}^{d-1}2^{j+1}=2^{d+1}-2$ 个。设 $B_r$ 为至少一个坐标离分界点不超过 $r$ 的**闭**条带之并，其 Haar 体积至多为 $12(2^{d+1}-2)r$。从 $B_r$ 出发，长度至多 $1/H$ 的扰动必落在 $B_{r+1/H}$ 内，因此

$$
c\,\mu(B_r)\le(\mu*K)(B_{r+1/H})\ll 2^d(r+1/H).
$$

给定扰动 $Z=z$，任何一位发生改变都要求出发点在 $B_{\|z\|_\infty}$ 内，两端恰落在边界时也包括在内。由独立性，整条门字改变的概率至多为 $\mathbb E\,\mu(B_{\|Z\|_\infty})\ll2^d/H$。再用平滑密度对任意门字事件的原像积分，误差至多为 $O(1/\log T)$，两项相加即得上式。

沿用[相位采样设置](ch03-s04-s01-finite-signed-hopf-grid.md#ou-finite-hopf-phase-sample-identification)中的未知公共相位与已标号读数，在制备侧插入门字，并在 $D_4$ 上执行全部原生门。保留时钟等价恰要求右因子保持无向 $i$ 轴。理想情形下，该轴每步等概率移向其余两轴之一，故返回概率满足 $p_0=1$、$p_{d+1}=(1-p_d)/2$，即 $p_d=[1+2(-1/2)^d]/3$。零点编码的保留概率与 $p_d$ 相差至多 $\Delta_{T,d}$，一步严格为零，两步为 $1/2+O(1/\log T)$。任何取值在 $[0,1]$ 且仅由门字决定的读数，其均值也有同一加性误差。例如固定输入和秩二观察面，在保留等价的双门上作条件平均，记忆份额为 $1/2+O(1/\log T)$，因为理想条件事件的概率为 $1/2$。同时读取 $\gamma$ 就能逐条核对 $W_d=W_d(x(\gamma))$，若独立均匀抽取门字，这项核对仅以 $64^{-d}$ 的概率通过。把这项有限门统计用于物理计时，还需另行标定轨迹与钟的耦合。

当 $\log T\ge C2^d$ 时，任一指定深度 $d$ 门词在高度 $T$ 内的频率相对误差为 $O(2^d/\log T)$。[逐词频率与相位稳定性](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words)

**用泊松制备生成增长的门字时，窗宽可缩到什么量级？** 按解析重数和与 $P_a(\gamma-U)$ 成正比的权重抽取一个实际的带符号零点纵坐标，其中 $P_a(t)=a/[\pi(a^2+t^2)]$。整条六素数门字沿用同一纵坐标。设 $T\le U\le2T$、$a\le\sqrt T$，取 $H=\lfloor\log(a/(48\log\log T))/\log 30030\rfloor$。当 $H\ge2$ 且 $T$ 充分大时，整条门字的总变差误差为

$$
O\!\left(\frac{2^d}{H}+\frac1{\log T}\right).
$$

所以窗宽可以仅满足 $a/\log\log T\to\infty$，而门长只要满足 $2^d=o(\log(a/\log\log T))$，门字分布仍收敛到独立均匀抽样。

对 $0<\|k\|_\infty\le H$ 的整数模式选取符号使 $\lambda=\sum_p k_p\log p>0$。把 $X=e^\lambda=A/B$ 写成既约分数，则 $AB\le30030^H\le a/(48\log\log T)$ 且 $\lambda\ge1/A$。对 $h(t)=P_a(t-U)e^{i\lambda t}$ 使用 Guinand–Weil 公式。充分大的 $T$ 下，它在 $|\Im t|\le3/4<a$ 中解析，且在该带的每条水平线上按二次衰减。用角频率 $s$ 时，傅里叶变换为 $e^{-a|s-\lambda|}e^{iU(\lambda-s)}$。因此 $n=X$ 处恰好出现素数幂共振时，贡献为 $-\Lambda(X)/(2\pi\sqrt X)$。在 $X/2\le n\le2X$ 的其余正频率处，$|\log(n/X)|\ge|n-X|/(2X)$。最近的非共振整数至少距 $X$ 为 $1/B$，同一侧相邻整数相隔一。由于 $\log(2X)/\sqrt X$ 有界且 $a/(2X)\ge24\log\log T$，几何尾和为 $O(e^{-a/(2A)})$。对于更远的素数项，提出公因子 $2^{-a/2}$ 后对余下幂次求和，得 $O(2^{-a/2}\sqrt X\log(2X))$。负频率素数项为 $O(2^{-a/2})$。

对无穷处项令 $D(t)=\Re\psi(1/4+it/2)-\log\pi$，其常值部分 $D(U)\widehat h(0)$ 为 $O(\log T\,e^{-a/A})$。加权差值 $D(t)-D(U)$ 的绝对积分为 $O((a/T)[1+\log(1+T/a)])$。在 $|t-U|\le U/2$ 上用 $D'(t)=O(1/T)$，在外侧置 $t=Uv$，积分由 $(1+|\log|v||)/(v-1)^2$ 控制。极点项为 $O(a\sqrt X/T^2)$。对 $\lambda=0$ 应用同样的估计，得到总权重 $Z=\log T/(2\pi)+O(1)$。

归一化后，非零模式等于 $-\Lambda(X)/(2\pi Z\sqrt X)$ 加上一致余项，其绝对值在截断立方内之和为 $o(1/\log T)$。这里 $e^{-a/(2A)}\le(\log T)^{-24}$，且无穷处误差归一化前为 $O(T^{-1/2}\log T)$。只有单素数轴上的主项非零，且其几何级数绝对可和。因此上文的平方费耶平滑与闭条带耦合适用于这个 $H$。对已标定门模型中的固定单位输入，误差界适用于仅由门字决定的均值，包括制备侧保留时钟等价的比例。同时使用所保留的纵坐标与门字时，需要联合分布的估计。 稳定门词的不同纵坐标可以在同一个泊松宽度内选取。 [一个泊松宽度内的稳定门词](ch03-s04-s16-individual-gate-word-frequencies.md#ou-poisson-stable-words-in-finite-window)

## 分辨逐渐缩小的弧需要多少次零点谱读数？ {#ou-exposure-shrinking-arc-counts}

`ARGUED` 取[有符号纵坐标的三角窗制备](#ou-exposure-signed-window)，窗宽 $\eta=1/20$，总质量为 $Z$，特征函数为 $F$。本书引用的临界线定理给出每个非平凡零点的表示 $1/2+i\gamma$，其中 $\gamma$ 是该零点的纵坐标。当 $s\downarrow0$ 时，全谱满足
$$
1-F(s)=\frac{s}{\eta Z}
 \left[\log(1/s)+1-\gamma_{\rm E}-\log(2\pi)\right]
 +O_\eta\!\left(s^2\log(1/s)\right),
$$
其中 $\gamma_{\rm E}$ 是欧拉常数。由共轭配对，将 $s$ 换为 $|s|$ 即可得到负延迟一侧的展开。[冻结的临界线声明](https://github.com/the-omega-institute/trureturing/blob/a19094368d5f93838c5f275a589d5846b7818580/D5/S3/Zeros/GRH.lean#L18)

为求出系数，取 $f(x)=(1-\cos x)/x^2$，连续延拓 $f(0)=1/2$，并令 $k_s(y)=s^2f(sy)$。按重数对正纵坐标求和，得到 $1-F(s)=4(\eta Z)^{-1}\sum_{\gamma>0}(1-\cos(\eta\gamma))k_s(\gamma)$。零点计数满足 $N(y)=(y/(2\pi))[\log(y/(2\pi))-1]+O(\log(2+y))$。由于 $1<e^\eta<2$，朗道固定自变量公式中的冯·曼戈尔特项为零，再代入临界线结论便有 $\sum_{0<\gamma\le y}\cos(\eta\gamma)=O_\eta(\log(2+y))$。对 $k_s$ 作斯蒂尔切斯分部积分，两个对数误差均只贡献 $O_\eta(s^2\log(1/s))$，因为 $f'(x)$ 在零点附近为 $O(x)$，在无穷远为 $O(x^{-2})$。剩下的主积分为 $s(2\pi)^{-1}\int_0^\infty f(x)[\log(1/s)+\log x-\log(2\pi)]\,dx$。分部积分给出 $\int_0^\infty x^z f(x)\,dx=\Gamma(z)\sin(\pi z/2)/(1-z)$，其中 $0<z<1$。由控制收敛，积分及其导数都可延至 $z=0$，其值为 $\pi/2$，导数为 $\pi(1-\gamma_{\rm E})/2$，代回即得所示展开。[朗道固定自变量公式和零点计数，式 (1.1)、(1.6)](https://www.ford126.web.illinois.edu/wwwpapers/fz.pdf)

`MODEL` 每次独立试验在两臂共用一个有符号纵坐标，规定正差值 $\Delta$ 以条件概率 $(1-\cos(g\Gamma\Delta))/2$ 产生计数，增益 $g>0$ 固定。理想仪器在差值为零时从不计数。若 $\Delta\sim a c^m$，要求以 $1-\alpha$ 的概率至少计数一次，$0<\alpha<1$，所需试验数 $n_\alpha$ 满足
$$
n_\alpha\sim\frac{2\eta Z\log(1/\alpha)}
 {mga\,c^m\log(1/c)} .
$$
这是因为单次计数概率为 $p=(1-F(g\Delta))/2$，$n$ 次均无计数的概率为 $(1-p)^n$。[镜像折路](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-mirrored-right-arcs)的初始方位对应 $(m,a)=(1,1)$，相对平行输运对应 $(2,1/2)$，四分之一程投影弦差对应 $(2,1/4)$。比较折路与直路的投影长度，对应 $(3,1/12)$。各项增益须分别按对应单位标定。若用具有正二阶矩 $\mu_2$ 的固定有限谱制备，同一仪器的单次计数概率渐近为 $\mu_2g^2a^2c^{2m}/4$。带宽和跨试验独立制备都是这里的仪器条件。

`ARGUED` 探测器的纵坐标截止高度 $T$ 也可能随弧缩小而提高。设 $F_T$ 为只保留 $|\gamma|\le T$ 并按保留质量 $Z_T$ 重新归一化的特征函数，令 $s\downarrow0,T\to\infty$。若 $sT\to b\in(0,\infty)$，则有
$$
\frac{1-F_T(s)}{1-F(s)}
\longrightarrow \frac2\pi\int_0^b\frac{1-\cos x}{x^2}\,dx .
$$
沿用上面的分部积分，在高度 $T$ 截止时增加的边界误差为 $O_\eta(s^2\log(2+T))$，因为 $k_s(T)=O(s^2)$。主积分以 $sT$ 为上限，$Z_T\to Z$，故其对数主项的系数是所示积分。若 $sT\to\infty$，高度 $T$ 以上未归一化读数的绝对损失为 $O_\eta(\log T/T)$，来自 $H(y)=O_\eta(y^{-2})$ 和零点计数。该损失除以 $s\log(1/s)$ 趋于零，故比值趋于一。

若 $sT\to0$，全带内一致有 $1-\cos(s\gamma)=(s\gamma)^2(1+O((sT)^2))/2$。因 $\sum_{0<\gamma\le T}(1-\cos(\eta\gamma))\sim T\log T/(2\pi)$，此时
$$
1-F_T(s)\sim \frac{s^2T\log T}{\pi\eta Z}.
$$
相对全谱的比值趋于零。在上面的仪器模型内，若取 $T=c^{-2}$，初始方位的 $s=g\Delta$ 落在全谱极限。相对输运与四分之一程弦差分别保留过渡函数在 $b=g/2$ 和 $b=g/4$ 的比例。投影长度差则落在 $sT\to0$ 的区域。同一频带对不同观测量保留的分辨能力，由它们各自的尺度决定。

`ARGUED` 若指定要保留全谱计数概率的比例 $0<\lambda<1$，上式给出仪器的渐近截止高度。分部积分得
$$
J(b)=\frac2\pi\left[\operatorname{Si}(b)-\frac{1-\cos b}{b}\right],
\qquad \operatorname{Si}(b)=\int_0^b\frac{\sin x}{x}\,dx.
$$
因 $J'(b)=2(1-\cos b)/(\pi b^2)$ 且只在孤立点为零，$J$ 从零严格增至一，方程 $J(b_\lambda)=\lambda$ 唯一可解。沿 $\Delta\sim a c^m$ 的路线，取 $T\sim b_\lambda/(ga c^m)$ 就保留所求比例。这里的比例针对小弧极限，$T$ 计有符号零点的最大纵坐标绝对值。

`CERT` 以 $128$ 位球算术计算 $\operatorname{Si}$，从 $[0,128]$ 开始二分，每步用区间上下端判定 $J(b)$ 与目标比例的大小。得到 $1.69957004<b_{1/2}<1.69957005$、$5.33147663<b_{0.9}<5.33147664$ 和 $13.02469127<b_{0.95}<13.02469128$。例如对 $T=c^{-2}$ 和按各量本身的单位取 $g=1$，镜像路线的输运角保留全谱信号约 $15.81\%$，四分之一程弦差保留约 $7.94\%$。这两个数分别来自 $J(1/2)$ 与 $J(1/4)$。

`ARGUED` 同样是取三个延迟的读数，可以区分三角窗边缘与素数幂频率。设 $D_t(s)=F(t+s)+F(t-s)-2F(t)$，并定义
$$
K_v(s)=\sum_{\gamma>0}\cos(v\gamma)\frac{1-\cos(s\gamma)}{\gamma^2},
\qquad A(v)=e^{-|v|/2}\Lambda(e^{|v|})\quad(v\ne0),
$$
约定非整数处 $\Lambda(x)=0$。固定 $v\ne0$ 后，在已冻结的临界线上，朗道公式给出截至高度 $T$ 的余弦和 $-A(v)T/(2\pi)+O_v(\log(2+T))$。沿用上面对 $k_s$ 的分部积分，当 $s\downarrow0$ 时，$K_v(s)=-A(v)s/4+O_v(s^2\log(1/s))$。系数 $1/4$ 来自 $\int_0^\infty k_s(y)\,dy=\pi s/2$。

在窗边缘 $t=\eta$ 处，积化和差给出
$$
D_\eta(s)-[1-F(s)]=\frac{4}{\eta Z}\,[K_{2\eta}(s)-K_\eta(s)] .
$$
由于 $e^\eta,e^{2\eta}$ 均严格介于一和二之间，边缘二阶差分与中心亏量的 $s\log(1/s)$ 项及 $s$ 项均相同。固定 $t>\eta$，展开相同的余弦乘积则得
$$
\lim_{s\downarrow0}\frac{D_t(s)}s
=\frac{2}{\eta Z}\left[A(t)-\frac{A(t+\eta)+A(t-\eta)}2\right].
$$
因此 $t=\log8$ 的极限斜率是 $2\log 2/(\eta Z\sqrt 8)$，而 $t=\log6$ 的斜率为零。在三个延迟上对有符号均值取中心差分，平滑背景的一阶变化消去。素数幂 $8$ 留下的正斜率与窗边缘的对数项具有不同的小延迟尺度。

`MODEL` 同次试验是否共用一个纵坐标会改变差分的精度。在 $t-s,t,t+s$ 三个延迟上共用一次抽取的 $\Gamma$，跨试验独立重抽。单次试验的三读数差分是 $X=-2\cos(t\Gamma)(1-\cos(s\Gamma))$，均值为 $D_t(s)$。设 $B_u=-D_u(s)+D_u(2s)/4$。由 $(1-\cos z)^2=2(1-\cos z)-(1-\cos2z)/2$ 得
$$
\mathbb E X^2=2(B_0+B_{2t}),\qquad
B_0=2[1-F(s)]-[1-F(2s)]/2 .
$$
在 $t=\eta$ 和 $t=\log8$ 两个窗口都有 $2t>\eta$，故 $B_{2t}=O(s)$。信号均值的平方 $D_t(s)^2$ 比 $s\log(1/s)$ 更低阶。由此两窗单次试验方差都渐近为 $2s\log(1/s)/(\eta Z)$。

`ARGUED` 对 $n$ 次独立试验取均值，要求其均方根误差至多为 $\epsilon |D_t(s)|$，其中 $\epsilon>0$ 固定。满足条件的最小 $n$ 是 $\operatorname{Var}(X)/(\epsilon^2D_t(s)^2)$ 向上取整。在 $\log8$ 处，写 $L_8=2\log2/(\eta Z\sqrt8)$，所需次数渐近为 $2\log(1/s)/(\epsilon^2\eta Z L_8^2s)$。在窗边缘则渐近为 $2\eta Z/(\epsilon^2s\log(1/s))$。若同次试验的三个读数分别独立抽取纵坐标，由有界收敛，单次方差趋于 $6\operatorname{Var}(\cos(t\Gamma))$。前两个正纵坐标的权重为正，在两个设置上各自给出不同的余弦，所以该极限严格为正。在 $\log8$ 处达到同样精度便需 $s^{-2}$ 阶的试验数。这里使用理想余弦读数和约定的同次抽样方式。

`MODEL` 只记录“复用失败”，还会丢掉究竟哪些曝光共用纵坐标的信息。将系数为 $(1,-2,1)$ 的三次曝光分组。每组取一个纵坐标，各组独立抽取，分组本身与纵坐标独立。设 $p_d$ 为三次分别独立抽取的概率，$p_e$ 为仅首尾两次共用的概率，$p_l,p_r$ 分别为仅前两次或仅后两次共用的概率。四者之和 $q=q(s)$ 是三次未能全部共用的概率。每种分组的条件均值均为 $D_t(s)$。

`ARGUED` 固定 $t=\eta$ 或 $t=\log8$，记 $V_t=\operatorname{Var}(\cos(t\Gamma))>0$，$v(s)=2s\log(1/s)/(\eta Z)$。在 $s=0$ 处先对每组系数求和，再将各组的系数和平方相加。由组间独立，上述四种失败的方差依次为 $6V_t,8V_t,2V_t,2V_t$。由有界收敛，$s\downarrow0$ 时方差分别趋于这些值。因失败分组只有四种，即使其概率随延迟改变，加权余项也是 $o(q)$。总方差为
$$
(1-q)v(s)(1+o(1))+
V_t(6p_d+8p_e+2p_l+2p_r)+o(q).
$$
保留完全共用时的方差首项系数，当且仅当 $q=o(v(s))$。方差保持 $v(s)$ 的阶，当且仅当 $q=O(v(s))$，因为每单位失败概率贡献的方差介于 $2V_t+o(1)$ 与 $8V_t+o(1)$ 之间。仅首尾共用时的极限方差是仅相邻两次共用时的四倍。

`ARGUED` 能否用读数确定全部五种分组的概率？在下面几种已标定的探针间保持分组规律不变。在[已标定的零点延迟 $s_*$，即 $F(s_*)=0$](#ou-exposure-zero-calibration) 上，分别测量三对曝光的均值 $\ell_{ij}=\mathbb E e^{is_*(\Gamma_j-\Gamma_i)}$。共用时贡献一，分别独立抽取时贡献 $|F(s_*)|^2=0$，故 $\ell_{ij}$ 恰为两处同组的概率。设 $a$ 为三次全部共用的概率。仅凭成对测量，下面区间内的每个 $a$ 都可行。
$$
\max\!\left(0,\frac{\ell_{12}+\ell_{13}+\ell_{23}-1}{2}\right)
 \le a\le \min(\ell_{12},\ell_{13},\ell_{23}).
$$
因为仅某一对共用的概率是相应的 $\ell_{ij}-a$，三次各自独立的概率是 $1-\ell_{12}-\ell_{13}-\ell_{23}+2a$。例如三个 $\ell_{ij}$ 均为 $1/3$，则 $a=0$ 与 $a=1/3$ 均可行。任意固定延迟上的三余弦差分方差也只用到单次和成对分布，展开平方即可看出。

再引入一次联合相位测量。记 $f=|F(2s_*)|^2$，测量标定后的均值 $H=\mathbb E e^{is_*(\Gamma_1-2\Gamma_2+\Gamma_3)}$。三次共用时相位恒为一。若仅首尾共用，条件均值是 $f$。其余分组都含有一个系数为一的独立单点，带来零因子 $F(s_*)$。因而
$$
H=a+(\ell_{13}-a)f,\qquad a=\frac{H-\ell_{13}f}{1-f}.
$$
[双倍延迟的区间界](#ou-exposure-double-delay)给出 $f<0.00223$。在这个制备模型中，三份成对均值与一份联合均值可恢复全部五个概率，独立抽取偶然得到相同纵坐标的情形也已计入。

[返回泊松钟制备。](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)
