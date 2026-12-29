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

对正时延，把各增量按全谱范数归一化，上式给出相邻时延的相关。相干钟的前缀态也能得到同一个极限 Gram 矩阵。这个实验分别制备起点和各前缀。沿用附录 D.9，在值域包含于频带的正交投影中，选取使这些态的最小通过率最高的投影。[两前缀的投影与带宽](appendix-a-window-cutoffs-and-path-memory.md#ou-app-window-tail)

**对同一钟态连续检验（模型内算例）。** 在端点纬度为 $\pi/8$ 的等时腰面路线中，一次转弯与两次转弯可以送来互相垂直的指针。假设用一个标定好的等距映射，把它们编码为两个正交谱扇区内同一个相干到达态 $\psi$ 的两份副本。采用经典 RH，取前两个简单正零点的纵坐标 $a,b$，将逆平方谱权分配给 $\pm a,\pm b$。同一探测器在第一扇区投影到到达态直线，在第二扇区作恒等映射。两个到达态都被保留，谱权也相同，所以径向刻度一致。以 $U(d)$ 自由演化后，未经归一化的重叠均为 $\langle\psi,PU(d)\psi\rangle=C(d)$。若条件在探测成功上并将投影态归一化，在 $d=1/40$ 时，与到达态的重叠在直线扇区为 $1$，在恒等扇区为 $C(d)\approx0.91543$。[@thm-ou-ch03-imported-rh] · [前两个零点的证书](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate)

在无量纲时长 $T=1/5$ 内做八次理想投影检验，固定首尾时刻，每个内部时刻可偏移至多四分之一个标称步长。第一扇区每次通过后都回到到达态直线。记实际间隔为 $d_j$，则全通过概率为 $\prod_{j=1}^8 C(d_j)^2$，其中 $C(d)=[b^2\cos(ad)+a^2\cos(bd)]/(a^2+b^2)$。允许的间隔内 $\log C$ 严格凹。等距使全通过概率最大，且严格小于 $0.24323659$。逐次交替提前和推迟四分之一步使全通过概率最小，介于 $0.17449515$ 与 $0.17449516$ 之间。第二扇区恒以概率 $1$ 全通过。每条路线的概率报告即使各有至多 $0.01$ 的绝对误差，两份报告仍相差超过 $0.73676$。

保持总时长与相对调时幅度。若始终只用这两对零点，加密检验使第一扇区的全通过概率趋于 $1$。若检验 $n$ 次时改用截断高度 $R_n=2\pi n/\log n$，并在每次设定截断后重新归一化谱权，按重数计，纳入的正零点数渐近于 $n$。此时全通过概率的最小值与最大值分别趋于 $e^{-1/(20Z)}$ 和 $e^{-1/(25Z)}$，其中 $Z=\sum_{\gamma>0}m_\gamma/\gamma^2$，$m_\gamma$ 是零点重数。[累计零点计数](lean:D5/S3/Weil/ZeroData/CumulativeRvmError.cumulative_rvm_error) · [投影、谱截断与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7354046643)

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

### 固定导频与四分之一转的误判率 {#ou-quarter-turn-pilot-bias}

`MODEL / ARGUED` 两列同乘一个单位复数时，任意样本上的 Gram 矩阵都相同。用一列固定导频与它们作交叉读数，可以比较已标定的方位 $w_0$ 与 $iw_0$，两者等先验且 $r=|w_0|>0$。由 [@thm-ou-ch03-imported-rh] 取临界线上的正纵坐标 $0<\gamma\le T$，将第 3.2 节含重数的调和权 $w_\gamma$ 乘 $1-x^2$ 后归一化，其中 $x=\gamma/T$。独立有放回抽取 $n$ 次，两档和投影使用同一批样本。用样本平均定义复内积 $\langle v,z\rangle_n=n^{-1}\sum_j\overline{v_j}z_j$。置 $h=\sin x$、$f=e^{i\gamma\log 2}$，令 $Q$ 为 $\operatorname{span}\{1,f\}$ 的正交补投影，固定导频为 $Qh$。[倒高度时标的相位 Gram 矩阵](appendix-a-core-replay-certificates.md#sec-ou-appa-reciprocal-three-times) · [第 3.2 节的调和权](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)

$$
Y_\pm=\Re\langle Qh,wQ(hfe^{\pm iax})\rangle_n+\eta_\pm,\qquad
a=a_T>0,\quad a_T\to0 .
$$

两种方位共用同一对固定偏差 $|\eta_\pm|\le\delta_T$。取 $L=\log T$、$A=-\log 2/\sqrt2$、$d\nu=(1-x^2)dx/x$，记 $I_j=\int_0^1 x^jh^2\,d\nu$ 及 $J_j=\int_0^1 x^jh^4\,d\nu$。对两档均值与差分 $(Y_+-Y_-)/(2a)$ 乘 $L^2$。尖截断陆道和在 $2$ 处给出均值，在 $4$ 处控制二次谐波。投影造成的修正为 $o_{\mathbb P}(L^{-2})$，有界抽样量的中心极限定理给出当 $n/L^3\to\tau>0$ 时的高斯均值 $(2AI_0\Re w,-2AI_1\Im w)$ 和协方差 $(r^2/\tau)\operatorname{diag}(J_0,J_2)$，另在第二坐标加上差分偏差。均值通道的偏差趋于零，因为 $L^2\delta_T/a_T$ 有界。[尖截断的陆道和](appendix-c.md#尖截断的陆道和)

取 $\tau=J_2/(2A^2I_1^2)\approx4.34935$、$\sigma=r\sqrt{J_2/\tau}$，并令 $L^2\delta_T/a_T\to B\sigma$。区间计算给出 $I_0^2/J_0>I_1^2/J_2$，所以把噪声变为单位方差后，最短的半弦长为 $1$，在方位弦平行于差分轴时达到。对任意其他已知方位，可投影到弦方向，再缩小并补入独立高斯噪声，使半间距与噪声方差恢复到 $1$，同时偏差幅度至多为 $B$。最坏方位的极小极大误判率于是等于标量读数 $X=\pm1+b+Z$ 的值，其中 $Z$ 为标准正态变量。先等权平均两种误判概率，再对同一个 $|b|\le B$ 取最坏值。

以 $\Phi$ 记标准正态分布函数，中点判别的风险为 $[\Phi(b-1)+\Phi(-b-1)]/2$，随 $|b|$ 递增。若两种假设允许各自选偏差，$B=1$ 时可给 $+1$ 加 $-1$、给 $-1$ 加 $+1$，使两种读数的分布完全相同。将 $b=\pm B$ 等权混合可给出贝叶斯风险下界。对 $B>1$，两种混合密度在 $x>0$ 的差号由 $\sinh((B+1)x)-e^{2B}\sinh((B-1)x)$ 决定。两项双曲正弦的比从 $(B+1)/(B-1)$ 严格递增。因此中点规则恰在 $B\le B_c$ 时最优，其中 $B_c$ 是 $\log[(B_c+1)/(B_c-1)]=2B_c$ 的唯一 $B_c>1$ 解。超过 $B_c$ 时，在零点两侧的小区间反判能严格降低两个端点的风险，与原规则以足够小的正概率混用即可降低最坏风险。

`NUM` 当 $B=1$，最优风险为 $1/4+\Phi(-2)/2\approx26.14\%$。临界值 $B_c\approx1.19967864$。当 $B=1.2$，端点混合的贝叶斯规则在 $0<|X|<0.05130336\ldots$ 反判。区间半宽 $t$ 满足 $2t<e^{-(1+B^2)/2}$，故成对风险在 $[0,B]$ 上仍递增。端点的最坏风险约为 $0.2965814703$，略低于中点规则的 $0.2965815785$。这里的最优性针对极限高斯实验。有限样本中，这些规则的风险可取极限，要比较所有有限样本规则则还需更强的收敛论证。[极限推导、密度界与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7267431462)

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

当每条路径都能拟合自己的原点分布时，两条标定读数仍可用差值的符号区分路径。所需的截断高度由要保证的增益前裕量决定。[两行读数的高度界与构造](appendix-a-prime-weights-at-critical-bandwidth.md#ou-registered-two-row-height)

从仪器读数反推钟速分布，需要测多少种截断？在任意开区间内精确扫描 $C(\lambda)=\mathbb E[UK(\lambda U)]$，即可由其导数恢复速率的余弦变换，进而确定有界正速率的分布。只在预先选定的有限多个截断处取值，仍有不同的均值为一的速率分布给出相同读数。[反演推导与四速率算例](appendix-c.md#sec-ou-cutoff-rate-inversion)

## 两条高度带的正交分量 {#ou-two-height-band-quadratures}

**在两条高度带上补取正交分量（模型算例）。** 取腰球面上同端点的单转路线 $(3\pi/8,3\pi/8)$ 与同向双转路线 $(\pi/8,\pi/2,\pi/8)$。沿各腿平行移动标架，接点处不加转动，用同一条直达弧闭合，取两路闭合转角 $\alpha_1,\alpha_2$ 同为正的取向。在超静态乘积时空中以同一恒定亚光速走完，两路的坐标时与固有时均相等。[腰球面的平行移动](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

取 $H=2^{64}$、$v=(\gamma-H)/288$。由[经典 RH 定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)，用实纵坐标 $\gamma$ 标记非平凡零点。在 $(H-108,H-36]\cup(H+36,H+108]$ 内按解析重数及两核 $\operatorname{sinc}^6((\gamma-H\pm72)/17)$ 的权重之和抽样。制备端用 $\gamma$ 施加相位，并将高度带符号 $b=\operatorname{sgn}v$ 与载波符号 $\kappa=\pm1$ 交给计分器。

用支座 $(1+i+j+k)/2$、$(1+i-j-k)/2$ 与 $j$ 轴旋转。倍相位 $\psi$ 下的重叠模平方为 $u=(1-\cos\psi)/2$，点击概率取 $8(1+3u-4u^2)/15$。理想情况下两端的四分之一相位命令 $q_d,q_a\in\{1,i,-1,-i\}$ 独立均匀，给定制备与两端命令后，两次点击独立，且各只依赖本端命令。闭合标定后令 $Z=Y_dY_a q_d\overline{q_a}e^{-i(\alpha_1+\alpha_2)}$，其中 $Y_d,Y_a$ 是 $\pm1$ 点击。两端未计命令的倍相位之差取 $2\alpha_j+\kappa(\gamma\log2+\delta v)$。载波公平时，取 $X=\Im Z$、$Y=-\kappa b\Re Z$ 的总体均值。

在理想模型下，只读 $\mathbb E X$ 时，两路在 $(2\pi-1,2\pi+1)$ 内至少有一处同读。两核的素数 $2$ 项分别带相位 $\pm\delta/4$。沿 $(\cos(\delta/4),\sin(\delta/4))$ 投影两个均值，按带符号把这两个主项转回同向。每条带内仍含有另一核的权重，其未归一化总量小于 $0.0052$。

在每路、每个与高度独立的斜坡分支内，令与高度无关的正载波概率 $p$ 满足 $|2p-1|\le1/512$，两载波实际失谐各偏离标称值至多 $1/32$ 弧度。端点调时表与恒等表的最大偏差至多 $2^{-13}$，倍相位滑移以 $\kappa e_\kappa$ 加到相位差中，其中 $|e_\kappa|\le\pi/2048$、$|e_+-e_-|\le2^{-12}$。在给定标称设置下，每个载波有与高度和命令无关的倍相位差偏置，绝对值至多 $1/512$。给定制备后，两端命令独立，各自分布离均匀律的总变差至多 $10^{-6}$。给定制备与两端命令后，两次点击独立，且各自只依赖本端命令，点击概率偏差至多 $10^{-6}$。在整个 $0\le\delta\le4\pi$ 上，单转得分低于 $-2.2\times10^{-5}$，双转高于 $2.2\times10^{-5}$。两个均值组成的向量即使有至多 $2.2\times10^{-5}$ 的欧氏误差，仍可按得分符号判别。最终报告保留两个均值和粗读数，擦去逐次标签。两路粗读数相同，包括有序端点、两种历时以及零点测度在实轴上的推前 $\delta_{1/2}$。[截断余项与独立验算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7355416008)

## 宽窗内四个素数读数的标定 {#ou-wide-window-four-prime-calibration}

四个素数地址的读数可能在同一标定规则下给出相同的路线分布。取共同的大高度窗，先展开三个相对相位，再把它们的条件分布依次映到均匀分布，即可估计每档平方份额所需的改动。[四素数条件分布构造与误差界](appendix-a-prime-weights-at-critical-bandwidth.md#ou-wide-window-four-prime-calibration-calculation)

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

`MODEL` 设仪器只报告两路钟相位差的余弦。在零偏移的算例中，参考纵坐标 $Y$ 与比较纵坐标 $A_1,A_2$ 独立。按每个正零点纵坐标的权重 $e^{-(\gamma-T)^2/(2T)}$ 抽样，计入重数，临界线定位采用 [@thm-ou-ch03-imported-rh]。以概率 $p$ 让两路 $A_j$ 共用一次抽取，其余情况独立抽取。取 $u_1=4\log(3/2)$、$u_2=4\log(4/3)$ 与 $Q_j=s^4e^{iu_j(A_j-Y)}E_j$。Fejér 相位因子 $E_j$ 的矩为 $(1-|m|/3)_+$，各因子彼此独立，也与抽样及复用选择独立。在等长腰球路线的共同标定下，$s$ 取 $1$ 或 $(180-19i)/181$。共同因子 $s^4$ 在 $R=Q_1\overline{Q_2}$ 中消去，交换两路相位则把 $R$ 变为其共轭。$p=1$ 与 $p=1/3$ 时，每路钟的分布和 $A_j-Y$ 的完整有向差分布均相同。[腰球旋量标定](appendix-g-waist-spin-calibration.md)

`ARGUED` 观察者保留 $X=\Re R$。$R$ 的前两个矩的实部可分别读取为 $X$ 与 $2X^2-1$ 的均值。记 $F(f)=\mathbb E e^{ifY}$，对于 $m=1,2$，置 $a=mu_1$、$b=mu_2$、$v=a-b$。两种制备的矩之差为

$$
\frac23(1-m/3)^2\Re\!\left[|F(v)|^2-F(a)\overline{F(b)F(v)}\right].
$$

第一项来自共用比较抽样。第二项的乘积来自三次独立抽样。

在这个窗下，$(a,b,v)$ 最近的素数幂在 $m=1$ 时是 $(5,3,2)$，在 $m=2$ 时是 $(25,11,3)$。两行均由独立抽样的乘积主导。将相应素数幂记为 $(q_a,q_b,q_v)$，三个对数偏移的平方和除以二便是乘积的衰减指数。相乘后剩下的相位为 $T\log(q_bq_v/q_a)$。当 $T\log(33/25)$ 为 $2\pi$ 的整数倍时，二次谐波的实部差给出较慢的衰减，指数约为 $0.0171812$。在其间二次谐波实部差为零的窗中心，一次谐波给出较快的衰减，指数约为 $0.0260805$。素数 $11$ 只出现在 $33/25$ 中，所以 $\log(6/5)$ 与 $\log(33/25)$ 的非零整数线性组合不可能为零。对数线性型下界确保两个余弦的绝对值至少有一个大于 $cT^{-C}$（某些固定 $c,C>0$），排除了两项同时呈指数消失。Fejér 噪声消去更高阶谐波，因此总变差与这两个实部差绝对值中的较大者同阶。记两种 $X$ 分布的总变差为 $D(T)$，则这两个指数分别是 $-\log D(T)/T$ 的下极限与上极限。[高斯窗推导与算术复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7365301716)

`MODEL` 上面的双钟实验中，各路单独读数的分布相同。若设四个时隙，两种共享规则即使在任意三个时隙上都给出同一联合分布，合看四个时隙仍可区分。把两段路线各分成两个时隙。第一种方式均匀选择三个时隙共享一次抽取，剩下一个独立。第二种方式以 $1/4$ 的概率让四个全共享，其余情况下均匀选择一种两两配对，每对共享，两个对独立。限制到任意三个时隙时，全共享和三个指定的单对共享情形各以 $1/4$ 的概率出现。

记 $\phi(t)=|F(t)|^2$。在四个时隙上的记录为 $\Gamma_j$，用符号 $(+,+,-,-)$ 累积相位并测其余弦。第一种方式的均值是 $\phi(t)$，第二种是 $[3+\phi(2t)]/4$。对两个独立记录 $\Gamma,\Gamma'$，两均值之差恰为 $\tfrac12\mathbb E\{[1-\cos(t(\Gamma-\Gamma'))]^2\}$，这里平方作用于被积函数。`CERT` 取四中心原生制备，记 $\Delta=\gamma_{11831}-\gamma_{11431}$。设 $t=\pi/\widehat\Delta$，且 $|\Delta/\widehat\Delta-1|\le1/100$。仅保留两个中心的交叉配对，便给出差值大于 $0.2602$。因此，即便任意三个时隙的测量已完全吻合，该相位比较仍有可分辨的差别。

手工推导（`ARGUED`）。取秩五的 Ω 比量 $(1+\Re q)/2$，怎样比较一段直行与两段直角转动？在同一正零点纵坐标 $\gamma$ 上，两段分别给出 $e^{i\gamma t}$ 和 $e^{j\gamma t}$，乘积的实部是 $\cos^2(\gamma t)$。把直行转角标定为 $\sqrt2\gamma t$，两条路线的一阶位移相同。在固定 $\gamma$ 上，折线路线的读数比直行高 $(\gamma t)^4/12+O((\gamma t)^6)$。若每个正零点按 $1/[W(\gamma^2+1/4)]$ 加权，$W$ 取归一化常数，则平均差渐近为 $(\sqrt2-1)t\log(1/t)/(8W)$。任意固定的一张有限零点表都保留四次律。全谱中不断增加的高频项改变了短时读数的阶。[谱尾推导与有限表复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7266865342)

要检验四时隙的相位差是否来自分块共享，可同时读取两时隙相关。在一个有限制备例中，设固定滞后 $t$ 处的相位因子 $Z_j=e^{it\Gamma_j}$ 各自服从分布 $\nu$，在 $(1,i,-1,-i)$ 上的概率依次为 $(33,3,2,1)/39$。记 $Y_j=Z_j-\mathbb E_\nu Z$、$R=\Re\mathbb E[Y_1\overline{Y_2}]$，以及 $D=\Re\mathbb E[Y_1Y_3\overline{Y_2Y_4}-Y_1Y_2\overline{Y_3Y_4}]$。若制备先随机选取一个分割，再在各块间从 $\nu$ 独立抽取、块内共享，则枚举四时隙的分割给出 $D\le\kappa R$，其中 $\kappa=492/1807$。另取联合分布 $\nu^{\otimes4}+(396/39^4)(\delta_i-\delta_1)^{\otimes2}\otimes(\delta_{-1}-\delta_1)^{\otimes2}$，其中 $\delta_z$ 是位于 $z$ 的点质量。对任一时隙求和都会消去修正项，因此任意三个时隙相互独立，$R=0$，但 $D=d=3168/39^4$。若边缘均值已精确校准，且展开式所用的各个未中心化复相位均值的绝对误差至多为 $d/100$，则以 $d/2$ 为阈值可区分这两种制备：测得的 $D-\kappa R$ 高于阈值时排除分块共享，至多等于阈值时排除上述指定耦合。 在[共用高度的批次校准](appendix-d-agreement-counts-and-height-reuse.md#ou-reset-calibration-hidden-height)中，同一批现场读数共用一次未观测的高度抽样，校准读数则各自重抽。两个高度的算例给出了共同的预备记录，并分别算出在每条路线自身的效率下，把指令从 $1/2$ 提到 $1$ 时，独立重抽校准的平均点击率增加多少。

### 两路抽到不同零点幅值的概率是多少？ {#ou-random-gain-magnitude-mismatch}

`ARGUED` 在等增益换序实验中，设 $X=|\Gamma_1|$ 和 $Y=|\Gamma_2|$ 有任意固定的联合分布，两个幅值均严格为正。为求失配概率 $p=\Pr(X\ne Y)$，在 $[0,H]$ 上以密度 $2(1-h/H)/H$ 抽取两路共用的增益 $h$，其中 $H>0$，且 $h$ 与幅值对独立。对标定后的总体亏量取平均，得到 $M_H=2\mathbb E_h\Delta(h)=\mathbb E[(\cos(hX)-\cos(hY))^2]$。两路配对扫描的增益上限为 $H$。若采用单路读数进行标定，$D_j(2h)$ 项所需的有效增益上限为 $2H$。将 $\cos(hz)$ 按增益密度积分，得到 $F_H(z)=(\sin(Hz/2)/(Hz/2))^2$，并取 $F_H(0)=1$。展开平方可得给定幅值对的增益平均读数

$$
k_H(x,y)=1+\tfrac12 F_H(2x)+\tfrac12 F_H(2y)-F_H(x-y)-F_H(x+y).
$$

两路幅值相同时，所有带宽下的读数均为零。两个正幅值不同时，式中 $F_H$ 的四个自变量都非零，故 $H\to\infty$ 时 $k_H(x,y)\to1$。余弦之差的平方至多为四，由支配收敛定理得到 $M_H\to p$。这项读数统计高度不同的情形，无需观测纵坐标的符号。同一高度重复出现时，其幅值相同。[标定后的等增益实验](appendix-a-cayley-label-information.md#ou-cayley-joint-magnitude-scan)

`ARGUED` 在有限带宽下，沿用本书的临界线输入，并令两路均服从半宽 $1/2$ 的完整中心有符号泊松边际分布。令 $g_i$ 为按序计数的前 $513$ 个正高度，$s$ 为相邻高度的最小间距，$\tau=\Pr(X>g_{512})=\Pr(Y>g_{512})$。对于幅值不同且至少一路落在前 $512$ 个高度内的样本，都有 $|x-y|\ge s$，包括跨过截点的一对高度。置 $a=(Hg_1)^{-2}$、$d=1-4/(Hs)^2-a$。当 $z\ne0$ 时，$0\le F_H(z)\le4/(Hz)^2$，故幅值不同的样本都有 $k_H\le1+a$，其中至少一路落在前缀内的还有 $k_H\ge d$。两路同时超过截点的概率至多为 $\tau$。若计入测量和标定误差的总体读数区间为 $[L,U]$，则在 $d>0$ 时有

$$
\max\{0,L/(1+a)\}\le p\le\min\{1,\tau+U/d\}.
$$

`CERT` 取 $H=20$ 时，$512$ 个相邻间距中最小的是第 $453$、$454$ 个高度之间的间距，满足 $0.31043070452<s<0.31043070454$，给出 $d>0.8962177$。再由 $\tau<0.04896728$，若总体读数经核验满足 $M_{20}\le0.01$，则 $p<0.06013$。[增益平均与间距计算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7342051020) · [完整边际分布的尾质量计算](https://github.com/the-omega-institute/trureturing-experiments/blob/c194e86aaf7e10f6ee4ba2bd1e9bbef14ce5c41b/experiments/ch39-omega-research/replay/native-axis-order/equal-gain-magnitude-mismatch.py)

<a id="ou-marked-swap-lag"></a>

**用随机增益分辨两份相干样本的时延。** `MODEL` 上面的增益扫描统计抽到不同幅值的概率。若要辨认相干样本之间的时延，可在每份样本上把纵坐标模与单位标记 $\chi_\gamma$ 耦合，再丢弃各自的标记寄存器。两份样本从同一制备出发，各有一半权重在正模。令 $p_\gamma$ 为给定正模后的高度概率。两份样本的相位时间为 $s$ 和 $s+Gq$，其中 $q$ 是名义时延。每对样本共用一次增益 $G$，取三次 $[0,4]$ 均匀独立抽样的最小值，独立于路线、制备与标记。仅当两份样本都落在正模且换位测量给出反对称结果才记一次点击。

`ARGUED` 对不同正高度 $\gamma,\mu$，交换两模的振幅有相同的总起始相位，故 $s$ 在干涉项中消去。丢弃标记只留下重叠因子 $K_{\gamma\mu}=|\langle\chi_\gamma,\chi_\mu\rangle|^2$。以全部记录为分母，点击率为

$$
P(q)=\frac{1-\sum_{\gamma,\mu>0}p_\gamma p_\mu K_{\gamma\mu}\,\phi(q(\gamma-\mu))}{8},
\qquad \phi(x)=\mathbb E\cos(Gx).
$$

最小值的密度为 $(3/4)(1-g/4)^2$，积分给出 $\phi(x)=6(y-\sin y)/y^3$，其中 $y=4x$，且 $\phi(0)=1$。对 $y>0$，导数的符号与 $y(2+\cos y)-3\sin y$ 相反。该表达式从零开始，在 $0<y\le3$ 上严格递增，因为其导数为 $4\sin(y/2)[\sin(y/2)-(y/2)\cos(y/2)]>0$。在 $y>3$ 时它至少为 $y-3$。因此只要有一对不同的带权高度的标记不正交，$P(q)$ 就随 $|q|$ 严格递增。若给每个高度各配一条互相正交的标记射线，点击率恒定。

`ARGUED / NUM` 取等权合成谱 $\pm1,\pm2,\pm3$，令高度 $1,3$ 共用标记，高度 $2$ 用正交标记。一段弧的光行时记为 $b$。在坐标时刻 $5b/3$，直达路仍在等待，折路已到转角，两路的固有时为 $5b/3,4b/3$。以 $\pi/(3b)$ 共用标定，名义时延为 $5\pi/9,4\pi/9$。固定 $G=1$ 时，唯一随时延变化的交换项来自高度 $1,3$，而 $\cos(10\pi/9)=\cos(8\pi/9)$，两路精确同报。改用随机增益后，直达减折路的平均点击率为 $[\phi(8\pi/9)-\phi(10\pi/9)]/36$，介于 $0.00065894$ 与 $0.00065895$ 之间。共同终点的固有时都是 $8b/3$，所以终点仍同读。[固有时与速度安排](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes)

`ARGUED` 对实际全谱，经典 RH 定理 [@thm-ou-ch03-imported-rh] 给出正负纵坐标，取 $p_\gamma=m_\gamma/(Z\gamma^2)$，其中 $m_\gamma$ 为解析重数，$Z=\sum_{\gamma>0}m_\gamma/\gamma^2$。无限多个高度在有限维标记空间内必有一对标记不正交，因此总体点击率可辨认绝对时延。固定 $0<r<1$，令 $k_r(v)=\phi(rv)-\phi(v)$。由计重零点计数律，$\sum_\gamma p_\gamma k_r(q\gamma)\sim (1-r)q\log(1/q)/(4Z)$。其积分常数来自 $\int_0^\infty k_r(v)\,dv/v^2=\pi(1-r)/2$ 和 $\mathbb E G=1$。在成对求和中，用 $k_r(q\gamma)+k_r(q\mu)$ 替换 $k_r(q(\gamma-\mu))$ 的总误差为 $O(q^2\log^4(1/q))$。于是标记的作用是以 $\langle\chi_\gamma,M\chi_\gamma\rangle$ 加权该单和，其中 $M=\sum_\mu p_\mu\chi_\mu\chi_\mu^*$。在固定标记的张成空间上，$M$ 的最小特征值 $\lambda_{\min}$ 为正，因此

$$
\frac{\lambda_{\min}(1-r)}{16Z}
\le\liminf_{q\downarrow0}\frac{P(q)-P(rq)}{q\log(1/q)}
\le\limsup_{q\downarrow0}\frac{P(q)-P(rq)}{q\log(1/q)}
\le\frac{1-r}{16Z}.
$$

下界常数依赖标记分配。例如在三维标记空间中，把某个高度以上的标记全放在与有限前缀正交的同一射线上，极限系数就按该尾部的质量缩小。若两个名义时延各偏离至多 $\eta q$ 且 $2\eta<1-r$，单调性保留至少 $P((1-\eta)q)-P((r+\eta)q)$ 的概率差。若每个总体概率的报告还有绝对误差半径 $e$，两个闭报告区间恰在实际概率差大于 $2e$ 时分离。有限样本的抽样误差另计。[计重零点计数](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2) · [有限算例与全谱推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7315154145)

### 加权余数报告怎样恢复带符号谱权？ {#ou-twelve-bin-signed-spectral-weights}

**模型与手工推导（`MODEL / ARGUED`）。** 一条记录中的路线比特和参考比特分别有 $R$、$F$ 次成功。例如 $(R,F)=(5,4)$ 和 $(7,2)$ 的总数同为九，加权总数 $R+2F$ 模十二却分别为一和十一。对三块共用一个纵标的制备，这样区分两类计数足以恢复十个带符号权重。

由经典黎曼猜想 [@thm-ou-ch03-imported-rh] 和凯莱判据 [@thm-ou-ch03-fejer-gap]，取 $Z=4\gamma^2/(1+4\gamma^2)$。按已知概率 $\mu_\gamma=m_\gamma/[\lambda_1(\gamma^2+1/4)]$ 抽取互异正纵标 $\gamma$，其中 $m_\gamma$ 是解析重数，$\lambda_1$ 是第一 Li 系数。控制量 $c(Z)$ 的绝对值至多为一，支撑在大于 $14$ 的前十个互异正纵标上，不要求单根。待恢复的是 $w_i=\mu_{\gamma_i}c(Z_i)$。[Li 权的归一化](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-calibration-ou-right-spectral-orientations)

每条记录的三个六位块共用 $Z$、均匀抖动 $J\in[-1,1]$ 和离散钟变量 $Y$，三者独立。置 $b=1/1000$、$d=9/250000$、$r=\sqrt3/2$、$M=4r-2$，并令 $p=Z(b+dJ)$、$e=dZ$。每块的两个参考比特均值为 $p\pm\sqrt{1+r}\,e$。一次转弯模型的两个路线比特对都取均值 $p$ 和协方差 $-re^2$。两次转弯模型的两对均值分别为 $p+e,p-e$，协方差分别为 $(r-M)e^2,re^2$，当块符号 $\sigma_i=-1$ 时互换这两个协方差。三块符号的条件概率为 $(1+c(Z)\sigma_1\sigma_2\sigma_3)/8$。给定共用变量和符号，各比特对和各参考比特独立。这些探测律可以赋给等长、同速的腰球面路线。[腰球面路线](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

钟变量 $Y$ 取 $-1/2,2$，概率分别为 $4/5,1/5$。记 $s=1-2b$、$T=2h/s$、$a=b+s(TY+KT^2)/2$。以概率 $f=a(1-Z)/(1-2aZ)$ 条件独立地翻转每位。在充分小的已知 $h>0$ 下，这给出合法的翻转概率。令 $x_i=sZ_i/(1-2bZ_i)$、$K_*=35-18\sum_i x_i$，限制 $|K-K_*|\le1$。报告保留翻转后的总体均值 $\mathbb E[(R+F)/18]$ 和 $(R+2F)\bmod 12$ 的总体分布。均值与 $c$ 无关，对 $K$ 的导数为正且为 $\Theta(h^2)$，所以反求 $K$ 的最坏误差增益为 $\Theta(h^{-2})$。

取 $R+2F$ 模十二，归一化后的直方图在整个钟标定区间都能区分十个谱权。至多十档时缺少独立坐标，若保留同一均值，十一档的每种固定整数线性余数编码都在区间内某个标定值失秩。[十二档加权余数的秩与误差](appendix-d-agreement-counts-and-height-reuse.md#ou-twelve-bin-signed-spectral-weights-rank)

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

例如取 $r=(\sqrt5-1)/2$、$h=\pi/6$。三种候选输运的成对差异可取 $D/\pi=j/6$，$j=1,2$。取最近的 $m$，令 $b=6kr-6m-j$，则 $|b|\le3$。它与二次共轭 $b'$ 的积为非零整数，且 $|b'|\le3+6\sqrt5N$，所以每对都有 $\delta_N\ge\pi/[12(3+6\sqrt5N)]$。反向上界可由 $r$ 的斐波那契连分数收敛分数 $p/q$ 求出。取 $q\le N+1$ 最大的斐波那契分母，$kp/q$（$0\le k<q$）在圆周上遍历间距 $1/q$ 的格点，且 $|r-p/q|<1/q^2$，于是 $\delta_N\le3\pi/(4q)$。`CERT` 对 $N=20$ 枚举整周，$j=1,2$ 的半径分别为 $0.021478$ 与 $0.011145$ 弧度（取六位小数）。有限斜率使理想记录保持正距离，允许的相对绕数增大时该距离趋于零。

把相对斜率固定为零，三次曝光只剩两个不同目标。改用周数，目标是 $0,c,0$，其中 $c=-D/\pi$ 按一周取模。把公共原点放在两目标之间一条最短弧的中点，最远残差就是弧长的一半。若 $D=\pi/6$，一次拟合至少相差 $1/12$ 周，即 $\pi/6$ 弧度。两份原始记录各自分担一半差异，首次歧义的角误差半径为 $\pi/12$，与上式的 $N=0$ 一致。哪些可调的预测形状仍服从同一中点公式？ <a id="ou-two-settings-reused-noisy-references"></a> 在直达和折行两路上，一个带噪参考既校正同档的两项标记，也决定两档参考的有向差。在所设误差和载相范围内，若两路可各自拟合校准，原始标记误差到 $30^\circ$ 时首次同读。共用理想参考、载相和滑移则要到 $37.5^\circ$。[参考复用如何决定首次同读阈值](appendix-g-fixed-clock-shutters.md#ou-reused-noisy-reference-thresholds)

::: {.theorem #thm-ou-two-level-circle-fit title="两水平相位拟合的输运与端点判据" lean="D5/S3/Observer/Conditioning/TwoLevelContrastRadius.two_level_fit_radius_endpoints"}
在单位周长圆上记 $\|s\|_{\mathbb T}=\min_{k\in\mathbb Z}|s-k|$。一次试验 $t$ 有有限个地址，各自的角色选择目标 $0$ 或 $c\bmod 1$，其中 $c\in\mathbb R$。各地址的预测相位等于公共原点加上该处的形状值。记 $E(t)$ 为保留地址处的最大圆距离，空集取零。将目标间隔改为实数 $d$，并将原点增加 $(d-c)/2$，所得试验记为 $U_d t$。则 $|E(U_d t)-E(t)|\le\|(d-c)/2\|_{\mathbb T}$。对每对 $c,d$，都有一个初始误差为零的单地址试验，使误差的增量取到右端。

固定角色表与容许的（形状，保留地址集）对，原点自由。若间隔 $s$ 下某个容许试验的误差至多为 $e$，称半径 $e$ 可行。对每个实数 $s$，最小可行半径恰为 $\|s\|_{\mathbb T}/2$ 且可以达到，当且仅当在间隔 $0$ 处半径 $0$ 可行，并且在间隔 $1/2$ 处每个可行半径都至少为 $1/4$。
:::

::: {.proof #pf-ou-two-level-circle-fit}
两种角色的残差沿圆向相反方向移动相同距离，三角不等式给出每个地址的误差变化界，取最大值仍保留此界。仅保留一个目标为零、预测为零的地址即可取等。把 $s$ 代表为 $r\in[-1/2,1/2]$。从零误差试验移至 $r$ 得上界 $|r|/2$。从 $r$ 再走到同一侧的半周端点，误差至多增加 $(1/2-|r|)/2$，因此端点的四分之一周下界迫使原误差至少为 $|r|/2$。反过来，将全圆公式代入 $0$ 与 $1/2$ 即得端点条件。完整证明由 Lean 内核检查。
:::

`MODEL` 现在将圆相位距离换成余弦平方强度的绝对读数误差。第四个检偏方向会改变两份读数误差盒能否重合。取 [@thm-ou-ch03-imported-rh] 给出的临界线零点，保留 $B/2\le H\gamma_i\le B$ 的不同正纵坐标及其重数 $m_i$，其中 $B=\pi/4$、$H=hye^{-y/2}$、$h>0$。每个拟合在 $|v_i-\gamma_i|\le\pi/[4\log\max(2,\gamma_i)]$ 中选同一个 $v_i$ 用于该标签的四次曝光。四个相位依次为 $(y-H)v_i$、$(y+H)v_i$、$yv_i+(Hv_i-B)/2+\beta\sqrt\delta/2$、$yv_i+\psi$。每项读数是相位的余弦平方加 $a$，无裁剪，绝对误差至多 $\delta$。偏移 $a$ 和漂移 $\beta$ 各有一个固定的非退化闭区间，在每个拟合内跨标签共用，两个拟合可各自选值。以 $\nu_i=4\pi m_i/[yH(\gamma_i^2+1/4)]$ 加权，要估计的亏量是 $\sum_i\nu_i[1-\cos^2(yv_i)\cos^2(Hv_i)]$。

`CERT` 在下述合成强度算例中，把两项相位坐标作为独立的模型输入。固定慢相位在 $b=B-z$，独立选取两种倍角向量。真实零点模型中，同一标签的两项相位均由同一个 $v_i$ 产生。其慢相位的误差满足 $|Hv_i-H\gamma_i|\le\pi H/[4\log\max(2,\gamma_i)]$。窗内 $\log\gamma_i=y/2-\log y+O(1)$ 一致成立，故此误差为 $O(e^{-y/2})$。在下文 $y\to\infty$、$\delta\to0$ 且 $e^{-y/2}=o(\delta)$ 的极限中，它才可在 $\delta$ 的尺度上略去。对合成算例取 $(\cos z,\sin z)=(24,7)/25$。两份制备在倍角单位圆上的坐标是 $(\pm V,U)$，其中 $(U,V)=(9999,200)/10001$。取 $D=3V/4=2\delta$、偏移 $\pm D/8$。第三个检偏方向由 $(\cos z,\sin z)$ 分别转过 $\mp\arctan(V/U)$，表示制备的单位向量 $p$ 与检偏方向 $q$ 给出强度 $(1+p\cdot q)/2$。第三次曝光的两次投影相等。第四个检偏方向取 $(-4/5,3/5)$ 时，四项读数差除以 $D$ 依次是 $2417/2500,2417/2500,1/4,-49/60$。逐项取中点即可得到共同报告。第四次改成互补曝光 $\psi=\pi/2$ 时，末项变成 $-13/12$，超过允许的差值。

`ARGUED` 对上述实际零点带，在 $y\to\infty$、$\delta\to0$、$e^{-y/2}=o(\delta)$ 时，以 $R_\psi$ 记最坏绝对估计误差的最小值，互补角是使 $\liminf R_\psi/\delta$ 最小的唯一角度（模 $\pi$）。先在固定 $\psi$ 下取极限，再将角度偏离互补角 $\epsilon$ 弧度。该系数增加 $A|\epsilon|+o(|\epsilon|)$，其中 $0.3151<A<0.3172$。 [读数模型、最优角推导与有理数复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7370753499)

`MODEL` 上面的两个零和条件也能消去按素数地址变化的相位偏移。取同端点、等时的一次与两次直角转向路线，在共同标架中把运输后的两条正交线分别标定为角度 $b\pi/2$（$b=0,1$）。共同旋子走一步后，两路的归一化平方分量分别为 $(9/25,16/25)$ 和 $(16/25,9/25)$，无序喉道分数同为 $1/2+\sqrt{(9/25)(16/25)}=49/50$。另设一台可相干相乘各路相位的仪器，以共同的相位约定报告复子式。素数地址 $P=(3,5,7,11,13,19)$ 对应谐波 $h=(2,2,2,1,1,1)$。每次试验在参考与信号档之间等概率选择，所有地址共用这一次选择，且仪器不记录档位。参考档取 $X_p^2=1$，信号档取 $X_p^2=\exp(2\mathrm i(\alpha+\beta p+2\gamma\log p+h_pb\pi/2))$。由 [@thm-ou-ch03-imported-rh]，实际零点写作 $1/2+\mathrm i\gamma$。

对递增三元组 $T=(p,q,r)$，令 $a=(q-r,r-p,p-q)/\gcd(q-p,r-p)$，$L_T=\sum_{s\in T}a_s\log s$，$K_T=\sum_{s\in T}a_sh_s$。由 $\sum a_s=\sum s a_s=0$ 消去 $\alpha,\beta$，而只用平方让 $X_s$ 的符号无关。于是 $Y=\prod_{s\in T}(X_s^2)^{a_s}$ 等概率取 $1$ 或 $c=\exp(\mathrm i(4\gamma L_T+\pi bK_T))$。从矩阵 $G_{jk}=\mathbb E Y^{j-k}$ 取第 $0,1$ 行与第 $0,2$ 列的子式。写 $c=x+\mathrm i y$，则这项复读数为
$$
M=G_{12}-G_{02}G_{10}=\frac{y^2}{2}+\mathrm i\,\frac{y(x-1)}{2}.
$$

`CERT` 保留 $K_T$ 为奇数的三元组，删去 $(3,5,11),(3,7,19),(3,11,13)$，共报告十二项，每项保留实部与虚部。每个候选允许一个素数通道故障，触及该素数的子式可任意失真。取前两个正零点及其共轭零点，两条路线共八个标签。若两个候选分别把故障归于 $7$ 和 $13$，双方共同无故障的三元组仅有 $(3,5,19)$ 和 $(3,11,19)$。一次转向路线在 $+\gamma_2$ 的两项读数分别约为 $0.00263+0.00010\mathrm i$ 和 $0.10038-0.02375\mathrm i$。改取 $-\gamma_2$ 时，两项读数各自取共轭，因此只保留实部会把这两个标签合在一起。允许每项有复模误差时，两个候选可以各自移到这两对读数的中点。较宽的一对决定首次共同报告的容差。用[前两个正纵标的区间](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate)遍历八个标签的配对及共同无故障的四素数组，得到最小容差 $0.02374824<R<0.02374826$，由这对候选达到。[子式公式、故障模型与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7360304699)

### 未知高度截断下的三次实读数 {#ou-three-exposure-hidden-height-cutoff}

`MODEL` 等时距三读数也可消去实值报告上的加性仿射项。在[共用首弧的八分体标定](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294833904)中，比较 $e_3\to e_1$ 的四分之一大圆与续行到 $e_2$ 的两段大圆。两路等速，在拐点不停留。按同一比例把用时标成延迟 $s=0.29635$ 与 $t=0.59270$。由 [@thm-ou-ch03-imported-rh] 取临界线，并以目录区间、单性及前六枚的计数完备性为独立输入。截断高度 $32.9$ 和 $37$ 分别保留前四、五对共轭零点。对正纵坐标 $\gamma_j$ 取 $w_j=2\operatorname{sinc}^4(0.062\gamma_j)\operatorname{sinc}^4(0.005\gamma_j)$，其中 $\operatorname{sinc}(u)=\sin(u)/u$。截断后保留原权重，定义 $F_n(x)=\sum_{j\le n}w_j\cos(\gamma_j x)$。同样的窗权也可用于归一化的功率读数。[纵坐标区间与三窗功率](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings) · [Platt 的有限高度计数与单性](https://research-information.bris.ac.uk/ws/files/78836669/platt_zeta_submitted.pdf#page=9)

取相邻读数间距 $a=0.006$，公用的指令平移为 $|q|\le a$。在偏移 $u=-a,0,a$ 处，名义延迟 $x=s$ 或 $t$ 的原始报告为 $F_n(x+q+d+u)+A+Bu+e_u$。每个候选拟合可独立选 $n\in\{4,5\}$、整组共用的漂移 $|d|\le h=0.001$ 以及任意实数 $A,B$。各项绝对误差 $|e_u|\le\varepsilon=0.0001$。

`ARGUED` 二阶差分 $C(y)=y_--2y_0+y_+$ 的核恰是仿射项的三点取值，故它给出完整的仿射商。若两组无误差记录的差分相差 $c$，从两记录之差减去 $(c/4)(1,-1,1)$ 便只余仿射项。让两组各承担一半修正，每项只需 $|c|/8$ 的误差。反过来，每组差分最多移动 $4\varepsilon$，所以两组共报恰在其无误差差分区间相距至多 $8\varepsilon$ 时可行。

`NUM` 把无误差差分写成 $D_n(x)=-4\sum_{j\le n}w_j\sin^2(\gamma_j a/2)\cos(\gamma_j x)$。有理区间给出两个延迟带内 $D_n'>0$，因而差分区间的端点是 $D_n(x+q\pm h)$。两种共用截断在整个 $[-a,a]$ 内都可分；直达选五对、折路选四对时，在 $[-a,0]$ 内也可分。直达选四对、折路选五对时，差分之差的下端

$$
G(q)=D_4(s+q-h)-D_5(t+q+h)
$$

严格递减，且其上端在整个区间为正。故允许各自拟合截断时，恰在 $q<q_*$ 两路可分，其中 $G(q_*)=8\varepsilon$，且 $-0.004491<q_*<-0.004488$。等号处用上述半修正可构造同一份原始报告。$q=0$ 时，直达四对与折路五对即使都取 $d=0$，差分之差也小于 $8\varepsilon$。$q=-a$ 时，折路五对、直达四对、折路四对、直达五对的差分区间依次排列，计入误差后的两路间隔仍大于 $0.00011245$。$q=a$ 时，允许的漂移可使差分完全相等，仿射项就足以对齐报告。这是有限谱的确定性辨识界。[单调性、区间界与共报构造](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294833904)

<a id="ou-exposure-signed-window"></a> `MODEL` 在另一项计时实验中，三次曝光可检验两次抽取是否保留同一条零点记录。在上面的有理时刻模型中，固定 $p/q$ 和几何角 $\theta$，令两个非零时刻另积累相位 $rT\Gamma_1$ 与 $T\Gamma_2$。两次抽取使用相同的边缘分布，其权重来自[三角窗](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-triangular-window)。由 [@thm-ou-ch03-imported-rh]，将每个非平凡零点写成 $1/2+\mathrm i\gamma$，在有符号纵坐标 $\gamma$ 上赋概率 $\pi_\gamma=m_\gamma H(\gamma)/Z$，其中 $m_\gamma$ 为重数，$H(y)=\frac1{20}\operatorname{sinc}^2(y/40)$，$Z=\sum_\gamma m_\gamma H(\gamma)$ 对不同纵坐标求和。采用仿射仪器漂移，除去三次曝光不变量中已标定的 $e^{2q\mathrm i\theta}$。剩下的因子恰为 $e^{\mathrm is(\Gamma_2-\Gamma_1)}$，其中 $s=pT$。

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

<a id="ou-exposure-double-delay"></a> `CERT` 这个方差可由素数侧核算。令 $t=2s_*=\log 64+v$，其中 $0.04178<v<0.04180$。窗内仅有两个素数幂 $64$ 与 $67$。取[三角窗 $g(x)=(1-|x|/\eta)_+$](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-triangular-window)，则 $S(t)=B(t)-(\log 2)g(v)/8-(\log67)g(\log67-t)/\sqrt{67}$。取 $\eta=1/20$、$H(i/2)=8(\cosh(\eta/2)-1)/\eta$，用 $\eta A(t+\eta)$ 与 $\eta A(t-\eta)$ 夹住背景的积分项，再用上面的截断质量及尾界夹住 $Z$，得到 $-0.0471<F(t)<-0.0466$。故方差分子小于 $1.000005$。例如做 $100$ 次独立试验，若以 $U_{100}\ge0.04382$ 判定有复用，单侧切比雪夫不等式给出纯重抽下误报概率至多 $5\%$。这个判据使用准确的窗零点以及三次曝光的理想复读数。

在[镜像谱实验](appendix-d-agreement-counts-and-height-reuse.md#ou-exposure-mirror-sampling)中，等距的三个时隙消去共同的仿射相位漂移。三个独立抽样块的乘积均值可以分辨镜像谱，三个时隙共用一次抽样时乘积恒为一。

<a id="ou-two-folded-exposures-independent-origin"></a>[同一零位下的两次折叠曝光及误差界](appendix-g-fixed-clock-shutters.md#ou-two-folded-exposures-independent-origin)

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

`MODEL` 在制备侧插入原生门字，并在 $D_4$ 上允许全部地址。沿用四路带标号读数和三个等间距相位，公共起相未知。记种子的霍普夫方向为 $u=R_{q_*}i$。称门字保留时钟等价，是指在任意一对原本同读的门前插入同一门字后，两门仍能给出同一条十二项记录。三次采样确定每路的常值与一次谐波，换起相只给四路复振幅乘同一个单位相位。[相位采样设置](ch03-s04-s01-finite-signed-hopf-grid.md#ou-finite-hopf-phase-sample-identification)

`ARGUED` 对三个绝对坐标非零且两两不同的校准种子，保留等价只要求右因子返回无向 $i$ 轴。若 $u$ 恰有一个零坐标，则左右两侧的循环移位都必须返回。右侧条件来自共同半转。把零坐标循环送到 $i$ 行后，单位门与左因子 $\operatorname{diag}(-1,-1,1)$、右因子 $\operatorname{diag}(1,-1,-1)$ 的门原本同读。任一非平凡左循环把非零坐标送到原先恒零的 $(i,i)$ 读数，使这两门给出相反的常值。两侧都只剩偶对角符号时，零位、振荡位置及两门的相对符号均保持，因而这两个条件也充分。[校准种子的插入判据](appendix-a-native-gate-calibration-and-clocks.md#ou-hopf-clock-equivalence-details) · [单零方向和整数复算（CERT）](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7334086279)

`ARGUED` 理想均匀门字的两侧循环相互独立，各侧每拍等概率移向另外两轴。单侧返回率为 $p_0=1$、$p_{d+1}=(1-p_d)/2$，即 $p_d=[1+2(-1/2)^d]/3$（[@thm-ou-iid-hurwitz-side-law]）。因此校准种子的保留率为 $p_d$，单零方向为 $p_d^2$。两种制备的一拍保留率严格为零。在 $4096$ 个有序双门词中，两者分别保留 $2048$ 和 $1024$ 个。零点编码的对应概率误差均至多 $\Delta_{T,d}$，两拍因而分别为 $1/2+O(1/\log T)$ 和 $1/4+O(1/\log T)$。

任意取值在 $[0,1]$ 且仅由门字决定的读数，其均值也有至多 $\Delta_{T,d}$ 的加性误差。例如对校准种子的保留双门，以固定输入和秩二观察面作条件平均，记忆份额为 $1/2+O(1/\log T)$，其中理想的条件事件概率为 $1/2$。同时读取 $\gamma$ 就能逐条核对 $W_d=W_d(x(\gamma))$。若独立均匀抽取门字，这项核对仅以 $64^{-d}$ 的概率通过。物理路径的固有时还需给定门执行的轨迹及其时钟耦合。

当 $\log T\ge C2^d$ 时，任一指定深度 $d$ 门词在高度 $T$ 内的频率相对误差为 $O(2^d/\log T)$。只取一步时，完整门词分布决定任意地址标签的分箱质量。下面用双零点窗看箱内的标量分布怎样随安装方向变化。[逐词频率与相位稳定性](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words)

**用一位地址标签分辨两条等时路线。** `MODEL / CERT` 在到达平面选定共用的定向标架，两条单位方向写成 $q=xj+yk$ 与 $Jq=-yj+xk$。单步地址 $w=(a,b,c,d,e,f)$ 的带符号读数为 $\Re(u_{abc}q\bar u_{def})=r(w)\cdot(x,y)/4$，其中 $u_{abc}=(1+ai+bj+ck)/2$，$r(w)=(e-b+af-cd,f-c+bd-ae)$。保留一位标签，将 $1$ 赋给行向量为 $(4,0),(-2,2)$ 的地址以及额外的单个门词 $(-,-,-,-,+,+)$。比较两组总体读数时，以标量位移的绝对值为输运代价，把各箱内的 $W_1$ 距离按箱质量加权求和。若到达方向的符号可以逐次变化，也可依赖地址，则两种读数分布的最小距离等于绝对值分布的距离。取绝对值只能缩小距离，而两种制备都取与地址独立的等概率正负号时可达到这个下界。[腰球上的等时路线与原生预转](https://github.com/the-omega-institute/trureturing-books/blob/cf841bddc0154337e79f812b438905cd9e1bf7b6/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md#sec-ch30-8-3)

在 $T=22$ 时，两枚正零点给出门词 $(-,-,-,-,-,+)$ 与 $(-,-,-,-,+,-)$，分别给标签 $1$ 与 $0$ 等量的质量，绝对读数依次为 $(|x-y|/2,|x+y|/2)$。四分之一转交换这两项。在 $(x,y)=(1,0)$ 时两项均为 $1/2$，故等概率取正负号会使两条路线的读数分布相同。共同施加一次原生预转后，$(x,y)=(-3,4)/5$，两项变为 $(7/10,1/10)$。逐箱排序可得 $T=22$ 的距离为 $3/5$，均匀地址的距离为 $3/20$。此时两路喉部保真度仍同为 $49/50$。[首两枚正纵标的区间](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate) · [正零点计数](appendix-a-window-cutoffs-and-path-memory.md#ou-app-two-axis-weight-recovery) · [精确输运及符号证书](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7366776043)

**用泊松制备生成增长的门字时，窗宽可缩到什么量级？** 按解析重数和与 $P_a(\gamma-U)$ 成正比的权重抽取一个实际的带符号零点纵坐标，其中 $P_a(t)=a/[\pi(a^2+t^2)]$。整条六素数门字沿用同一纵坐标。设 $T\le U\le2T$、$a\le\sqrt T$，取 $H=\lfloor\log(a/(48\log\log T))/\log 30030\rfloor$。当 $H\ge2$ 且 $T$ 充分大时，整条门字的总变差误差为

$$
O\!\left(\frac{2^d}{H}+\frac1{\log T}\right).
$$

所以窗宽可以仅满足 $a/\log\log T\to\infty$，而门长只要满足 $2^d=o(\log(a/\log\log T))$，门字分布仍收敛到独立均匀抽样。

对 $0<\|k\|_\infty\le H$ 的整数模式选取符号使 $\lambda=\sum_p k_p\log p>0$。把 $X=e^\lambda=A/B$ 写成既约分数，则 $AB\le30030^H\le a/(48\log\log T)$ 且 $\lambda\ge1/A$。对 $h(t)=P_a(t-U)e^{i\lambda t}$ 使用 Guinand–Weil 公式。充分大的 $T$ 下，它在 $|\Im t|\le3/4<a$ 中解析，且在该带的每条水平线上按二次衰减。用角频率 $s$ 时，傅里叶变换为 $e^{-a|s-\lambda|}e^{iU(\lambda-s)}$。因此 $n=X$ 处恰好出现素数幂共振时，贡献为 $-\Lambda(X)/(2\pi\sqrt X)$。在 $X/2\le n\le2X$ 的其余正频率处，$|\log(n/X)|\ge|n-X|/(2X)$。最近的非共振整数至少距 $X$ 为 $1/B$，同一侧相邻整数相隔一。由于 $\log(2X)/\sqrt X$ 有界且 $a/(2X)\ge24\log\log T$，几何尾和为 $O(e^{-a/(2A)})$。对于更远的素数项，提出公因子 $2^{-a/2}$ 后对余下幂次求和，得 $O(2^{-a/2}\sqrt X\log(2X))$。负频率素数项为 $O(2^{-a/2})$。

对无穷处项令 $D(t)=\Re\psi(1/4+it/2)-\log\pi$，其常值部分 $D(U)\widehat h(0)$ 为 $O(\log T\,e^{-a/A})$。加权差值 $D(t)-D(U)$ 的绝对积分为 $O((a/T)[1+\log(1+T/a)])$。在 $|t-U|\le U/2$ 上用 $D'(t)=O(1/T)$，在外侧置 $t=Uv$，积分由 $(1+|\log|v||)/(v-1)^2$ 控制。极点项为 $O(a\sqrt X/T^2)$。对 $\lambda=0$ 应用同样的估计，得到总权重 $Z=\log T/(2\pi)+O(1)$。

归一化后，非零模式等于 $-\Lambda(X)/(2\pi Z\sqrt X)$ 加上一致余项，其绝对值在截断立方内之和为 $o(1/\log T)$。这里 $e^{-a/(2A)}\le(\log T)^{-24}$，且无穷处误差归一化前为 $O(T^{-1/2}\log T)$。只有单素数轴上的主项非零，且其几何级数绝对可和。因此上文的平方费耶平滑与闭条带耦合适用于这个 $H$。对已标定门模型中的固定单位输入，误差界适用于仅由门字决定的均值，包括制备侧保留时钟等价的比例。同时使用所保留的纵坐标与门字时，需要联合分布的估计。 稳定门词的不同纵坐标可以在同一个泊松宽度内选取。 [一个泊松宽度内的稳定门词](ch03-s04-s16-individual-gate-word-frequencies.md#ou-poisson-stable-words-in-finite-window)

### 尖截断陆道估计的显式常数 {#ou-appc-landau-sharp-cutoff-proof}

`ARGUED` 上面的原生门词抽样用到了[附录 C.1 的尖截断陆道和](appendix-c.md#尖截断的陆道和)。沿用该式的记号，以下逐项估计给出常数 $10^6$。

令 $\lambda=\log x$、$\sigma=1+1/\log(3x)$、$s=\sigma+it$。完备化 zeta 函数的 Hadamard 乘积给出

$$
\sum_{\rho}\frac{\sigma-\beta}{(\sigma-\beta)^2+(t-\gamma)^2}
=\Re\left(\frac1s+\frac1{s-1}-\frac{\log\pi}{2}
 +\frac12\psi(s/2)+\frac{\zeta'}{\zeta}(s)\right).
$$

乘以 $e^{i\lambda t}$，在 $[0,T]$ 上积分，再乘 $x^\sigma/\pi$。左边每个核的全线 Fourier 积分为 $\pi e^{-(\sigma-\beta)\lambda}e^{i\lambda\gamma}$。对区间内零点，以全线积分替代有限积分。对其余零点，以零替代有限积分。由显式总零点计数界，任一以 $u$ 为中心的单位区间中，含正负高度的零点数至多 $50\log(3+|u|)$。对 $|\gamma|\le2T$，Poisson 核的尾积分给出单点误差至多 $8/(1+|\gamma|)+8/(1+|\gamma-T|)$，也覆盖 $\gamma=T$。按到两个端点的整数距离分组，合计至多 $1600\log(8T)(1+\log(4T))$。对 $R<|\gamma|\le2R$、$R=2^{j+1}T$，单点误差至多 $8T/R^2$，点数至多 $200R\log(4R)$。再求和得至多 $1600(\log(8T)+\log2)$。在乘 $x^\sigma/\pi$ 之前，两项之和小于 $10^5\log^2(2T)$。[显式总计数，推论 1.2](https://doi.org/10.1016/j.jnt.2021.06.032)

右边的两个极点项实部在 $t\ge0$ 单调递减。$\psi$ 项的实部单调递增。由 $\Re\psi(u+iv)-\psi(u)=\sum_{m\ge0}v^2/((m+u)((m+u)^2+v^2))$，在 $1/2\le u\le1$、$0\le v\le T/2$ 时，把和式在 $\lceil T\rceil$ 处分开，可把变差界在 $5+\log(2T)$ 内，且 $|\psi(u)|<3$。分部积分把这些项和常数项的积分界在 $30(\log(3x)+\log(2T))/\lambda$ 内。

展开 $\Re(\zeta'/\zeta)$ 后，对每个整数 $n\ge2$，得到系数为 $-\Lambda(n)(x/n)^\sigma/(2\pi)$ 的 $J_T(\lambda\pm\log n)$。所有加号项及 $n\notin[x/2,2x]$ 的减号项用 $|J_T(v)|\le2/|v|$ 控制，再用 $\sum_{n\ge2}\log n/n^\sigma\le(\sigma-1)^{-2}+(\log2)/(\sigma-1)$ 求和。后一界可逐个区间 $[n-1,n]$ 积分 $\log(t+1)t^{-\sigma}$ 得到。 在 $[x/2,2x]$ 内保留最近的素数幂 $q$。其余素数幂中，第 $j$ 近的距 $x$ 至少 $j/2$。由 $|\log(x/n)|\ge|x-n|/(2x)$ 和 $(x/n)^\sigma\le4$，这些项合计至多 $32x\log(2x)(1+\log(2x+1))$。由 $|(x/q)^\sigma-1|\le8|\log(x/q)|$，把保留项的系数替换为 $-\Lambda(q)/(2\pi)$ 至多再花费 $16\log(2x)$。最后用 $x^\sigma\le ex$ 合并各项即得尖截断估计。文献式 (1.6) 给出带大 O 余项的统一公式。上面的数值常数来自本节的逐项估计。[Ford、Soundararajan 与 Zaharescu，第 4 页式 (1.6)](https://arxiv.org/pdf/0805.2745#page=4) 这条公式还给出一个对仪器安装原点一致的结论。固定素数 $p$，按重数取 $0<\gamma\le T$ 的全部零点相位 $\{\gamma\log p/(2\pi)\}$。对固定整数 $m\ge1$，令 $x=p^m$。由[冻结的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)，第 $m$ 个傅里叶均值是 $\sum x^\rho/(\sqrt{x}\,N(T))$；固定 $x$ 的陆道主项为 $-T\Lambda(x)/(2\pi)$，而 $N(T)\sim T\log T/(2\pi)$。所有非零次平均因此趋于零，Weyl 判别给出圆弧差异度 $D_T\to0$。在等终端的腰球曝光算例中，计圈与连续往返快门的时刻分布函数都由转动后的圆弧求值，两路各自的分位偏差至多为 $D_T$。取 $0<e\le1/8$，按[一转和两转的腰球路线与回闭后相同的终端旋子](https://github.com/the-omega-institute/trureturing-books/blob/f7eadafaf566c1717c8ab6ee21b38eecd0d61796/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4)以相同恒速曝光。此时第一路活动段的读数密度大于 $0.4802$，第二路两段各大于 $1.0268$ 和 $0.2793$。各段归一化前缀的斜率为相应密度的倒数，平台上为零，连续拼接后分别以 $2.1$ 和 $3.6$ 为 Lipschitz 上界。[三段密度的区间证明](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7366617343) 因此经验共律误差半径与均匀曝光半径相差至多 $(2.1+3.6)D_T/2=2.85D_T$，对两路原点同时成立。取 $e_T=\arctan(\log2/T)$，均匀曝光半径趋于 $1/8$，经验半径也有此极限。 [快门分位界与实际相位差异](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7367149219) 这个极限还有无条件的收敛阶。星差异 $D^*$ 以一端固定在零点的区间定义，所以任意圆弧的差异至多 $2D^*$。对每个固定 $p$，Fujii 给出无条件界 $D^*=O_p(\log\log T/\log T)$，将前引经典 RH 冻结定理代入 Hlawka 的估计，得到 $O_p(1/\log T)$。均匀半径为 $1/8-(1+\sqrt2)e^2/16+O(e^4)$，所以经验半径对 $1/8$ 的误差分别具有同样的上界，且对所有安装一致。 [两项差异估计的文献与半径展开](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7367293468) 对右闭频带和相应开频带作[相干场差分](appendix-g-fixed-clock-shutters.md#ou-coherent-landau-endpoint-multiplicity)，可以用共同载波消去带内各项。利用上述临界线定位，若截断位置已配准、端点相位已知，且参考场与功率误差、载波失配满足所引计算的界，六项功率读数可在上升锥窗上恢复端点重数。 读数的另一个变体见[已配对素数钟端口的无序互补份额](ch03-mixed-prime-power-windows.md#ou-three-clock-erased-ports)。 同样利用临界线定位，带 $2^{207}<\gamma\le2^{208}$ 的两个截高之差还给出复相位矩的误差界。对圆周均值为一、次数至多 $22$ 的固定非负快门，平均三个等距平移后，可由[八个相位的实读数估计载波虚部](appendix-g-fixed-clock-shutters.md#ou-three-shift-carrier)。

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

<a id="ou-four-sign-shared-draw"></a>

**只记录正负号时，第四次该复用哪一枚？（`MODEL`）** 取同一霍普夫端点的直达弧 $i\to k$ 和折路 $i\to j\to k$。采用 [@thm-ou-ch03-imported-rh]，将带符号纵坐标按重数以 $H_h(\gamma)=h\operatorname{sinc}^2(h\gamma/2)$ 加权，再除以全谱总权 $N$，其中三角窗半宽 $h=2^{-24}$。令 $C(t)=\mathbb E\cos(t\Gamma)$，取 $\log2,\log3$ 右窗沿的消零延迟 $\delta,\tau$。前三次按与纵坐标独立的随机分组抽样，每组独立抽一枚，用同一延迟 $\delta$。第四次用 $\tau$，且复用第一次的抽取。探测器增益 $0<L\le1$ 已知，同一路线的带符号可见度 $g=\pm2\sqrt{w(1-w)}$ 固定，路线符号另经标定。给定抽取和路线，四个符号 $X_i$ 独立，延迟 $t$ 下的条件均值为 $Lg\cos(t\Gamma)$。

`ARGUED` 记 $z=\cos(\delta\Gamma)$、$y=\cos(\tau\Gamma)$，令 $A=\mathbb Ez^2$、$B=\mathbb Ez^3$、$K=\mathbb Ezy$、$J=\mathbb Ez^2y$。四个边缘符号各自公平，而乘积均值 $m_{14}=L^2g^2K$ 给出 $|g|$。令 $p_{ij}$ 为前三次中对应两次同组的概率，$q$ 为三次全同组的概率。可见度非零时，由 $m_{ij}=(Lg)^2 A p_{ij}$（$i,j\le3$）和 $|m_{123}|=|Lg|^3 B q$ 恢复分组。五份概率为 $q$、三项 $p_{ij}-q$ 和 $1-\sum_{i<j\le3}p_{ij}+2q$。又有 $m_{124}=(Lg)^3Jp_{12}$、$m_{134}=(Lg)^3Jp_{13}$，故当且仅当 $p_{12}+p_{13}>0$ 时能辨认非零 $g$ 的符号。若两项都为零，$q=0$，所有奇阶矩消失。若 $g=0$，四符号联合律均匀。

`CERT` 右窗沿上唯一素数幂项移出窗口时，正的平滑项给出两个消零点；$2\delta,3\delta$ 的窗不含素数幂，故 $A>1/2,B>0$。在四个混合频率 $|\tau-\delta|,\tau+\delta,|2\delta-\tau|,2\delta+\tau$ 的窗内用平滑密度的端点界，得到 $1.504686<NK/h<1.504687$ 与 $0.875830<NJ/h<0.875831$。例如在单位可见度下，半数试验仅 $1,2$ 共用，其余独立。两路线的前三符号分布完全相同，四符号分布的总变差距离为 $L^3J/2$。把共用的一对改为 $2,3$，四符号分布也完全相同，$m_{14}$ 仍能读出可见度。固定同一个路线符号，可见度 $3/5$ 且前三次总共用的制备，也与单位可见度下分组质量 $(44,18,18,18,27)/125$ 的制备给出相同前三符号。这里依次列各自独立、三种仅一对共用、三次全共用。第四次加入后，两者的 $m_{14}$ 分别是 $(9/25)L^2K$ 与 $L^2K$。这些是已标定模型中的总体矩。[矩公式与窗口端点证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7301812852)

### 各对零点的比较能否来自同一次联合制备？ {#ou-signed-ordinate-joint-partitions}

`MODEL` 令 $n\ge2$ 个通道具有同一带符号零点高度分布 $\mu$，以 $p_{ij}$ 表示第 $i,j$ 个通道读到不同带符号值的总体概率。若各对通道分别测量，需要判断能否构造一个联合分布，使整个元组同时满足给定的配对概率与边缘分布。对通道位置的任一分割，同块的配对记零，异块的配对记一。记这些向量的凸包为 $P_n$，即用不相等指标表示的团分割多面体。上一小节的模型中，同块通道共用一次抽取，各块独立抽取。这里允许任意联合分布，并按每份记录中带符号读数是否相等来分块。只要一对通道的联合分布在改变延迟时保持固定，三次曝光归一化相位因子的均值实部对延迟取平均便趋于 $1-p_{ij}$。这一恒等式适用于先前三角窗实验的边缘分布，也适用于下文的中心泊松边缘分布。[用三次曝光得到带符号高度的重合信息](#ou-exposure-signed-window)

`ARGUED` 可实现的向量填满 $P_n$ 当且仅当 $\mu$ 的每个原子质量都至多为 $1/n$。每个元组按取值是否相等分块，故概率向量属于此凸包。如果每对通道以概率一取不同值，任一值 $x$ 在每个元组中至多出现一次，于是 $n\mu\{x\}\le1$。反过来，固定有 $k$ 个块的分割，均匀抽取 $U\in[0,1)$，将 $U+j/k$ 的小数部分送入 $\mu$ 的分位数函数，赋给第 $j$ 块，$0\le j<k$。各通道的边缘分布均为 $\mu$。两个不同参数若取到同一分位值，必落在一个原子的区间中。各原子区间长至多 $1/n\le1/k$，几乎必然至多包含一个抽样点。可数多个原子区间的端点被抽中的概率为零。混合这些构造即可实现任意凸组合。

`ARGUED` 取半宽为 $1/2$ 的全谱中心泊松制备。由冻结的经典黎曼猜想定理 [@thm-ou-ch03-imported-rh]，所有非平凡零点均在临界线上。对 $\xi$ 的配对阿达马乘积取对数导数，得到归一化常数 $W=\xi'(1)/\xi(1)=1+\gamma_{\rm E}/2-\log(4\pi)/2$，其中 $\gamma_{\rm E}$ 是欧拉常数。重数为 $m_g$ 的正高度 $g$ 在每个符号上的质量为 $m_g/[2W(g^2+1/4)]$。

`CERT` 用 $144$ 位 Arb 球算术求出按重数编号的前 $513$ 个正纵坐标 $g_j$ 的包围区间。相邻区间严格分离，故前 $512$ 个零点的重数均为一。以这些区间和 $W$ 的区间为输入，算得 $\pm g_1$ 处每个带符号原子的质量均在 $(0.10822,0.10823)$ 内。全谱中 $|\Gamma|>g_{512}$ 的总概率为 $1-W^{-1}\sum_{j=1}^{512}(g_j^2+1/4)^{-1}<0.048968$，计入截止高度以上的所有重数。[编号零点间距与全谱尾质量](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7342051020)

`ARGUED` 在前 $512$ 个高度内，带符号原子的质量随高度递减。尾部总质量小于首个带符号原子的质量，所以最大原子质量介于 $1/10$ 与 $1/9$ 之间。由上述耦合判据，至多九个通道时可实现整个多面体，十个通道无法几乎必然全部互异。[边缘质量计算与耦合证明](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7343164648)

四通道给出一个可以用配对观测推翻的条件。任何共同元组均满足

$$
p_{12}+p_{13}+p_{23}-p_{14}-p_{24}-p_{34}\le1.
$$

前三个标签取一、二、三种不同值时，其互异配对数依次为零、二、三。第四个标签与前三者相异的个数分别至少为零、一、二。相减后取期望即得此式。现在要求前三个通道两两互异的概率均为一，前三个通道分别与第四个通道相异的概率均为 $1/2$。任取三通道都能保持完整的泊松边缘并达到相应要求。对前三个通道用三个块的分割构造三个互异值，在其余每个三元组中令第四个通道等概率地取两个互异伙伴之一的值。但六项要求使左端等于 $3/2$。若有同时有效的总体概率区间，可用正项的下界与负项对应概率的上界检验此式。带符号的和也能检验重叠的零点秩记录能否共用校准。

`CERT` 由 [@thm-ou-ch03-imported-rh] 取临界线上的正零点纵坐标 $\gamma_i$，按重数从小到大编号。每块取两个纵坐标，块均值为 $A_j(i)=(\gamma_{i+2j}+\gamma_{i+2j+1})/2$。令 $\Delta A_j=A_j-A_{j+1}$。把从 $i$ 和 $i+1$ 开始的三项六阶差分分别平均，前两项与后两项分配给两路读数。两路之差是 $X_i=(C_i,C_{i+2})$，其中 $C_i=(\Delta^7 A_0(i)+\Delta^7 A_0(i+1))/2$。每个不同纵坐标共用一个 $[-1/4,1/4]$ 内的加性误差，保留重数并重新排序。在窗口 $(68,115]$ 内，无论怎样选误差，只有秩 $17$ 和 $18$ 能让记录所需的全部 $19$ 个纵坐标都落在窗内。加误差前，两向量在每个坐标上相差不到 $3$。

若以最大范数不超过 $5$ 为通过条件，两条记录各自都能选到使其通过的误差。若共用一套误差，从秩 $18$ 的第一项读数减去秩 $17$ 的第二项读数。共用误差在这个差值中的系数绝对值之和是 $128$，因此最多把差值减小 $32$。即便如此，差值的一半仍大于 $6.59$，故至少一条记录的最大范数大于 $6.59$。在同一条含误差的序列上，恰可让两个起点中的一个通过。[零点包围区间与带符号差值的复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7380974982)

### 两个通道读到同一带符号高度的概率至少是多少？ {#ou-signed-channel-collision-bound}

`ARGUED` 令 $n$ 个通道各自服从上文的全谱带符号泊松边缘分布，允许任意联合制备。至少一对通道读到同一带符号高度时，就算发生碰撞。令 $M_k$ 为质量最大的 $k$ 个带符号值的总质量，取 $M_0=0$。所有读数互异的最大可达概率为

$$
s=\min_{0\le k<n}\frac{n(1-M_k)}{n-k}.
$$

在所有读数互异的一次抽取中，对于任意固定的 $k$ 个值，至少有 $n-k$ 个通道读到集合外的值。取质量最大的 $k$ 个值，集合外的通道数期望为 $n(1-M_k)$，即得上界。在取到最小值的 $k$ 处，与相邻项比较，可知前 $k$ 个原子的质量均至少为 $s/n$，其余每个原子的质量至多为 $s/n$。当 $k=n-1$ 时，全部剩余质量恰为 $s/n$。从前 $k$ 个原子各取 $s/n$，其余原子的质量全部取入，所得子测度的总质量为 $s$。归一化后，每个原子的质量至多为 $1/n$。使用上文的分位数构造，在圆周上对 $n$ 个等距点施加同一个均匀随机偏移，即可用读数互异的元组实现这个分布。以剩余概率 $1-s$ 从归一化的剩余测度中抽取一个值，赋给所有通道。$s=1$ 时只需第一部分。这样每个通道都具有原边缘分布，碰撞概率恰为 $1-s$。[耦合证明](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7345818217)

`CERT` 对半宽 $1/2$ 的中心泊松分布，144 位 Arb 区间分离了前 2,049 个按重数编号的正高度。第 2,048 个正高度以外，每个符号的全部遗漏质量小于 $0.009416$，这也给出了单个遗漏值计入重数后的质量上界。程序对每个 $2\le n\le48$ 检验取到最小值的 $k$。至多九个通道时，最小碰撞概率为零。10、24、32 个通道时分别约为 $0.02055831$、$0.17807500$、$0.24130000$。48 个通道时，最小碰撞概率位于 $(0.33449181,0.33449182)$。质量最大的十二个带符号值的边缘质量均严格大于 $s/48$。在全部读数互异的子测度中，它们各占 $s/48$。因此，在最优耦合下，条件于读数全部互异，这十二个值几乎必然各出现一次。[区间复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/f621c1e0b4fa88f7dd34a87ef0de8467692c75b3/experiments/ch39-omega-research/replay/native-axis-order/signed-channel-collision.py)

[返回泊松钟制备。](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)

### 对数分辨尺度上的配对原生距离 {#ou-native-paired-critical-smooth-detector}

对[同一零点的 XYZ 与 XYX 标架](appendix-a-native-population-stability.md#ou-native-prime-paired-orbit-tolerance)，令 $D$ 为原生双侧作用下的最小转角距离，$D_I$ 为只用右作用的最小距离。置 $L=\log T$。取任意实径向 Schwartz 函数 $K(z)=k(|z|)$，令其傅里叶支撑在 $\mathbb R^2$ 内充分小的固定球中。对含重数的实际正零点及精确截止，冻结的临界线输入给出

$$
\mathbb E_T k(LD)
=\frac{\sqrt2}{\pi L}\int_{\mathbb R} k(|v|)\,dv
+\frac{\sqrt2\log L}{\pi^3L^2}\int_{\mathbb R^2} K(z)\,dz
+o(L^{-2}\log L).
$$

右作用项来自四个末端四分之一转。距每个中心角偏移 $\delta$ 时，$D_I=\sqrt2|\delta|+O(|\delta|^3)$。周期化轮廓 $k(\sqrt2 L|\delta|)$ 位于 Landau 盒内，因为 $K$ 的一维限制的傅里叶支撑在原支撑的投影内。利用 Schwartz 衰减及长度 $1/L$ 的任意区间的 $O(1/L)$ 质量界，距离误差在期望中代价为 $O(L^{-3})$。记 $a_T=T/(2\pi N(T))$。末端角的素数幂密度为 $1+a_T\log p_3(1-P_{p_3^{-1/2}}(c))$，其中 $P$ 为圆周 Poisson 核。四个四分之一转处的平均只保留四的倍数频率。故 $k(LD_I)$ 的期望等于首项乘以 $1-2a_T\log p_3/(p_3^2-1)$，误差为 $O(L^{-3})$。

为控制两项限制的交集，记 $E=\{d_{UV}\le r,\ c\in J\}$，其中 $J$ 是任意末端区间或区间并。取 $M\asymp L$ 在可用盒内，以 $K_M$ 表示三个次数 $M$ 的归一化 Fejér 核之积。它在半径 $1/(M+1)$ 的立方体内有固定的正质量 $b_0$。令 $E^+=\{d_{UV}\le r+C/(M+1),\ \operatorname{dist}(c,J)\le1/(M+1)\}$。由 $d_{UV}$ 的 Lipschitz 性，$b_0^{-1}1_{E^+}*K_M$ 逐点给出非负上界。其傅里叶支撑在盒内，Haar 积分及每个系数均为 $O(m(E^+))$。修正密度有界，总系数误差为 $O(M^3T^{-3/4}m(E^+))$，故实际零点积分为 $O(m(E^+))$。对相切情形，令 $R=r+C/(M+1)$，在扩大后的每个 $c\in J^+$ 上应用均匀球冠界，得 $m(E^+)\ll\int_{J^+\cap\{|\delta|\ll\sqrt R\}}R^2/(|\delta|+R)\,dc$。

另一项来自配对距离的八个半转相切情形。其余作用的均匀角体积为 $O(r^2)$，故用 $J$ 为整圆的上界得到实际质量 $O((r+1/L)^2)$。按二进半径求和，它们对光滑读数的影响为 $O(L^{-2})$。对一个相切情形，记 $\delta=c-c_0$，目标轴距相应极点的极角为 $\alpha(c)$。其实部为 $O(\delta^2)$，且 $\sin\alpha=|\delta|/\sqrt2+O(|\delta|^3)$。固定 $0<\eta<1/4$，在两侧分别取支撑于 $L^{-1+\eta}\le|\delta|\le L^{-1/2-\eta}$ 的光滑截断 $\chi$，离两端相差固定倍数时取一。对二进半径 $r=2^j/L$，在扩大后的上、下略去区间上积分上述联合界，得到 $O(r^2[1+\eta\log L+j])$。固定 $\eta$ 并取充分大的 $L$ 时，边界扩大 $1/(M+1)$ 至多改变固定倍数。按 Schwartz 权重求和给出 $O((1+\eta\log L)/L^2)$，常数对 $\eta$ 一致。

在 $c_0=0,\pi/2,\pi,3\pi/2$ 处，$V^{-1}$ 的提升分别取 $j,(1+i+j-k)/2,1,(1-i+j+k)/2$。左乘 $\cos(c/2)+i\sin(c/2)$ 再右乘 $\cos(c/2)-k\sin(c/2)$，四处都得到同一形式的目标四元数

$$q=\left(\sin^2(\delta/2),-\tfrac12\sin\delta,\cos^2(\delta/2),\tfrac12\sin\delta\right).$$

对一般的 $w$，乘积按实部在前的顺序具有四个分量

$$
\begin{aligned}
(x^2w_0+y^2w_2)+xy(w_3-w_1),&\quad (x^2w_1+y^2w_3)+xy(w_0-w_2),\\
(x^2w_2+y^2w_0)+xy(w_1-w_3),&\quad (x^2w_3+y^2w_1)+xy(w_2-w_0),
\end{aligned}
$$

其中 $x=\cos(c/2)$、$y=\sin(c/2)$。特别地，$ik=-j$ 给出 $w=1$ 时的乘积 $x^2+xyi+y^2j-xyk$。

记其实部为 $h$，单位虚轴为 $\widehat q$。共轭后的两个左轴为 $W_j(a,b)=\cos(a)j+\sin(a)(\sin(b)i-\cos(b)k)$ 与 $W_k(a,b)=W_j(a-\pi/2,b)$。两者绕 $j$ 的极角均匀，给定极角后方位角也均匀。判据 $\left|W\cdot\widehat q\right|\sqrt{1-h^2}\ge\cos(R/2)$ 给出 $|\delta|\ll\sqrt R$，并将 $W$ 限制在以 $\widehat q$ 的两个符号为中心、角半径 $R/2$ 的球冠中。每个球冠内的极角区间长 $O(R)$。当 $\alpha\ge2R$ 时，球面弦长将方位角区间限制在 $O(R/\sin\alpha)$。当 $\alpha<2R$ 时可取整个方位角圆。由此得到上文所用的固定 $c$ 球冠界 $O(R^2/(|\delta|+R))$。

每个目标符号对应两个原像，因为内点极角给出两个 $a$ 值，且各自唯一确定模 $2\pi$ 的方位角参数 $b$。每个原像满足 $a=a_*(c)$、$b=b_*$，其中 $a_*$ 为常数加或减 $\alpha(c)$，$b_*$ 在选定的 $c_0$ 一侧恒定。记 $u=a-a_*(c)$、$v=b-b_*$。局部坐标范围取 $|u|<\alpha/4$、$|v|<v_0$，其中 $v_0>0$ 为固定小常数。同号原像的 $a$ 相隔 $2\alpha$，异号原像分属相反的极点。两条左轴分别要求 $|\cos a|$ 或 $|\sin a|$ 接近一，对应的 $a$ 区间互不相交。其他相切右作用的实部在此远离零。在保留区间中，只用右作用的距离为 $\gg L^{-1+\eta}$。因此减掉只用右作用的读数后，各相切局部轮廓可相加。

在一个坐标范围内，记到带符号的目标轴的球面弦长为 $s$。两个精确恒等式为

$$
s^2=4\sin^2(u/2)+4\sin\alpha\sin(\alpha\pm u)\sin^2(v/2),\qquad
4\sin^2(d_{UV}/4)=2(1-\sqrt{1-h^2})+\sqrt{1-h^2}\,s^2 .
$$

坐标范围外，极角误差至少为 $\alpha/4$，或方位角项给出弦长至少为常数乘 $\alpha$。在坐标范围内，$d_{UV}$ 与 $\sqrt{h^2+u^2+\sin^2\alpha\,v^2}$ 一致可比。置 $z=(2Lu,2L\sin\alpha\,v)$。当 $|z|\le L^{\eta/4}$ 时，$|u|/\alpha$ 与 $|v|$ 均为 $O(L^{-3\eta/4})$，且 $L|h|=O(L^{-2\eta})$。对两个恒等式作带一致余项的正弦展开，得到 $|Ld_{UV}-|z||\ll L^{-\eta/2}(1+|z|)^3$。结合其余坐标范围内的距离比较和 Schwartz 衰减，局部轮廓 $K(z)$ 的误差为 $O_{N,\eta}(L^{-c_1\eta}(1+|z|)^{-N})$，其中 $c_1>0$ 为绝对常数。实际相切次水平集的界给出期望误差 $o(L^{-2}\log L)$。

将局部轮廓在 $(a,b)$ 上周期化。固定 $c$ 的 $(k_1,k_2)$ 系数为

$$
\frac{\chi(c)e^{-i(k_1 a_*(c)+k_2 b_*)}}{(2\pi)^2\,4L^2\sin\alpha(c)}
\widehat K\!\left(\frac{k_1}{2L},\frac{k_2}{2L\sin\alpha(c)}\right).
$$

小支撑使这两个频率在半宽 $M\asymp L$ 的 Landau 盒内，且 $|k_1a_*'(c)|\le M/2$。第三频率 $|n|>M$ 时，相位 $nc+k_1a_*(c)$ 的导数绝对值至少为 $|n|/2$。振幅的 $m$ 阶导数为 $O_m(L^{-2}|\delta|^{-1-m})$。分部积分 $A$ 次后，系数至多为 $O_A(L^{-2}\log L\,|n|^{-A}L^{A(1-\eta)})$。对盒外频率求和为 $O_A(L^{1-A\eta}\log L)$，取充分大的固定 $A$ 即可忽略。盒内利用轮廓的 $L^1$ 范数 $O(L^{-2}\log L)$，Landau 系数误差与密度修正都为 $o(L^{-2}\log L)$。

每个均匀角积分等于 $(2\pi)^{-3}(4L^2)^{-1}\int K\int \chi/\sin\alpha$。末项积分为 $\sqrt2(1/2-2\eta)\log L+O(1)$。四个中心、两侧、两个左半转及四个角原像给出 $L^{-2}\log L$ 的系数 $(1-4\eta)(\sqrt2/\pi^3)\int K$。先取高度极限，再用略去范围的界令 $\eta$ 趋于零，得到 $\mathbb E_T[k(LD)-k(LD_I)]$ 的二阶项。

半径 $\lambda/L$ 的硬区间需要同一傅里叶盒之外的信息。取充分小的固定 $b>0$ 和 $m_L\sim\omega L$，使 $4m_L>M$，对修正后的均匀密度加上 $\pm b\cos(4m_Lc)$。两密度保留盒内全部系数。扰动在四个只用右作用的区间上的积分为 $\sin(4m_Lw_L)/(\pi m_L)$，其中 $w_L=\lambda/(\sqrt2L)+O(L^{-3})$。取 $\sin(2\sqrt2\omega\lambda)\ne0$，两个硬区间计数相差 $1/L$ 同阶。在两个有界密度下，其他作用对计数的影响都至多为 $O(L^{-2}\log L)$。因而盒内数据足以处理上述光滑读数，同尺度的实际零点硬计数仍需更强输入。

## 下偏差事件与剩余混合能量估计 {#ou-three-clock-residual-mixed-energy}

取三个固定的不同素数作为钟的标签。记 $L=\log T$，取 $0<\epsilon<1/2$ 及 $D^{1-2\epsilon}\asymp L$，令 $\delta=D^{-1-\epsilon}$、$n=\lceil1/\delta\rceil-1$。对每个 $0<\gamma\le T$ 的正零点纵坐标，钟 $r$ 的相位以圈计为 $x_r=\gamma\log r/(2\pi)\bmod 1$。在读取纵坐标前，为每只钟预设一个至多有 $CD$ 个中心的集合，常数 $C$ 与 $D$ 无关。下偏差事件 $E_{\rm lower}$ 是三只钟的相位都在各自中心集合的闭 $\delta$ 邻域内，距离为 $\|x-y\|=\min_{j\in\mathbb Z}|x-y-j|$。 对任意一对素数钟 $p,q$，将混合频率 $\lambda=k\log p+\ell\log q$（$1\le |k|,|\ell|\le n$）按 $L$ 和 $W_A=2L-A\log L$ 分段。精确高度截断的 Landau 公式控制较低的频段。余下能量可由零点差在增长尺度上的协方差均值估计。实际零点是否满足所需均值界仍然开放。[Fejér 上界、Landau 估计与协方差逆式](appendix-a-prime-weights-at-critical-bandwidth.md#ou-three-clock-residual-mixed-energy-calculation)

### 用三次 Montgomery 读数控制一条素数轴 {#ou-three-clock-montgomery-three-point}

三钟同时命中必然包含所选素数钟 $p$ 的命中。只用这一轴时，Fejér 上方多项式的常数项和 Fourier 系数平方和仍为 $O(D^{-\epsilon})$。令 $v_k=k\log p$。在 $0<v_k\le L$，精确高度 Landau 公式的素数幂主项按 $p^{-k/2}$ 衰减，这段也只有 $O_p(L)$ 个模式可累加误差。合计贡献为 $O(D^{-\epsilon})$。在 $L<v_k\le W_A$，两项能量界沿这一条等差数列求和为 $O_p(T^{-1}+L^{2-A})$。充分大的固定 $A$ 使这段的贡献也为 $O(D^{-\epsilon})$。记剩余正频率指标为 $R_p=\{1\le k\le n:v_k>W_A\}$。

用同一精确截断 $(0,T]$，记 $A_T(u)=\sum_j m_je^{iu t_j}$ 和 $S_T(u)=|A_T(u)|^2/N$，其中 $N=\sum_jm_j$。归一化 Montgomery 二次型为

$$
G_T(v)=\int_{\mathbb R} e^{-2|u-v|}S_T(u)\,du
=\frac{1}{N}\sum_{i,j}\frac{4e^{iv(t_i-t_j)}}{4+(t_i-t_j)^2}m_im_j .
$$

取 $0<w\le1$，则三次读数的组合恰好截取宽度 $2w$ 内的频谱质量。

$$
C_w(v)=2\cosh(2w)G_T(v)-G_T(v-w)-G_T(v+w)
=\int_{-w}^w 2\sinh(2(w-|x|))S_T(v+x)\,dx .
$$

将平移的指数核代入即可核对恒等式。它们在 $|x|\ge w$ 完全抵消，余下的核在 $|x|\le w/2$ 至少是 $2w$。取 Schwartz 函数 $\kappa$，使 $\int\kappa(x)e^{isx}\,dx=1$ 对 $s\in[0,1]$ 成立。由于 $t_j/T\in[0,1]$，$A_T(v)=\int T\kappa(Tx)A_T(v+x)\,dx$。作加权 Cauchy–Schwarz。在 $|x|\le w/2$ 使用正核给出的质量界，在其余处使用 $|A_T|\le N$ 和 Schwartz 衰减。对每个固定整数 $J\ge2$ 得到

$$
\left|\frac{A_T(v)}{N}\right|^2
\ll_J \frac{T}{Nw}C_w(v)+(1+Tw)^{1-J}.
$$

记 $c_w$ 为 $C_w(v_k)$ 在 $R_p$ 上的均值，空集时取零。利用 $N\asymp TL$，求和后对 Fejér 系数作 Cauchy–Schwarz，得到三钟下偏差事件的比例上界

$$
\mathbb P_T(E_{\rm lower})
\ll_J D^{-\epsilon}+\sqrt{\frac{D c_w}{Lw}}
 +\sqrt D\,(1+Tw)^{(1-J)/2}.
$$

只需在一条素数轴上、一个满足 $T^{-1/2}\le w\le1$ 的宽度上证明 $c_w=o(wL/D)$，就可使实际零点的下偏差比例趋于零。例如取 $w=o(L/D)$，则常数基线 $G_T=1$ 只贡献 $2\cosh(2w)-2=O(w^2)$。此时只需控制三点带符号误差的均值，无须估计三个误差的绝对值。反过来，若下偏差比例沿一列截断有正下界，则每条轴都满足 $c_w\gg wL/D$，对上述宽度一致成立。对于下文的构造谱，低条带只给到 $L$，将剩余轴改为 $v_k>L$ 即得相同的必要界。实际 ζ 零点在剩余轴上的三点均值仍待估计。

### 同时控制低条带混合矩与固定核的反例 {#ou-three-clock-montgomery-low-mixed-counterexample}

`MODEL` 固定互异素数 $p,q$、$0<\epsilon<1/2$ 及实数 $A$。沿用 $L=\log T$、$D=L^{1/(1-2\epsilon)}$ 与 $n=\lceil D^{1+\epsilon}\rceil-1$。记 $v_{k,l}=k\log p+l\log q$、$\lambda_0=\log p+\log q$，并令 $R_A$ 为 $1\le|k|,|l|\le n$ 中满足 $|v_{k,l}|>2L-A\log L$ 的指标集。对每个充分大的实数截断 $T$，存在由 $(0,T]$ 内 $N$ 个互异纵坐标组成的有限样本，每个点的质量为一。累计计数在 $0\le t\le T$ 一致为黎曼–冯·曼戈尔特光滑主项加 $O(\log(2+t))$。单位区间节点数为 $O(\log(2+t))$。固定 Montgomery 二次型 $G_T(v)=N^{-1}\sum_{i,j}e^{iv(t_i-t_j)}4/(4+(t_i-t_j)^2)$ 在盒中 $|v|\ge L$ 的全部混合模式上一致为 $O(1)$。记 $\mu_T(k,l)=N^{-1}\sum_j e^{iv_{k,l}t_j}$。在盒中 $|v|\le2L$ 的混合模式上，$\sum |\mu_T(k,l)|=O_M(L^{-M})$ 对每个固定 $M$ 成立。剩余能量满足 $\sum_{R_A}|\mu_T(k,l)|^2\gg n/(L\log L)\gg D^{2\epsilon}$。下文还构造一个无限谱，使其在每个充分大的实截断都满足这些界。实际 $\zeta$ 谱还有素数轴主项。

### 带精确低频空档的正密度

先处理固定 $T$。取 $K=\lceil3L/\lambda_0\rceil$、$Q=2n$ 与 $J=\lceil C K\log K\rceil$，其中 $C$ 足够大。独立均匀抽 $J$ 个角相位 $\theta_i$，记 $c_m=J^{-1}\sum_i e^{-im\theta_i}$。经验相位律与 $Q$ 次 Fejér 核卷积得到非负多项式 $Z$，其系数为 $f_mc_m$，这里 $f_m=1-|m|/(Q+1)$。令 $P$ 为 $Z$ 的 $0<|m|\le K$ 部分。

对固定相位，$P$ 是独立零均值实变量的平均，每项绝对值至多 $2K$、方差至多 $2K$。以 Bernstein 概率不等式和并集界，在间隔至多 $1/(2K)$ 弧度的圆周网格上可同时得 $|P|\le1/4$，失败概率为 $o(1)$。再用 $\|P'\|_\infty\le K\|P\|_\infty$ 得 $\|P\|_\infty\le1/2$。Hoeffding 与对 $Q$ 个模式的并集界给出 $\max_{1\le |m|\le Q}|c_m|\ll\sqrt{\log Q/J}\ll L^{-1/2}$。同时，$|c_m|^2$ 的期望为 $1/J$，方差至多 $J^{-2}$，不同正模式的平方互不相关。将中心化的平方写作 $J^{-2}\sum_{i\ne j}e^{-im(\theta_i-\theta_j)}$ 即可核对。两对指标不同就出现一个仅一次的随机相位。两对指标相同时，两处指数都消失要求同频率、反次序。故 Chebyshev 给出 $\sum_{K<m\le n}|c_m|^2\gg n/J$，失败概率为 $O(1/n)$。可同时选到三个性质。

令 $w=(Z+1-P)/2$。此密度均值为一、处处至少为 $1/4$，低系数 $w_m$ 在 $0<|m|\le K$ 精确为零，其他非零系数模长至多 $O(L^{-1/2})$，并因 $f_m\ge1/2$ 而有 $\sum_{K<m\le n}|w_m|^2\gg n/J$。

### 分层抽样与均值界

用 $g(t)=\max(0,\log(t/(2\pi)))/(2\pi)$ 作基本密度，将强度取为 $g(t)w(\lambda_0t)$。函数 $w(\lambda_0t)-1$ 的零均值周期原函数一致有界，因为非负 $w$ 在每周期有固定积分。对 $g$ 分部积分所得累计强度与 $\int_0^t g$ 相差 $O(\log(2+t))$。一个单位区间可由有界个数的整周期覆盖，故局部强度也有该界。缩放总强度到下取整的整数后，按质量一分层，各层独立抽一个点。对每组抽样，计数再产生至多常数的误差，且节点几乎必然互异。

令 $H(\omega)=\int_0^T g(t)e^{i\omega t}\,dt$。有 $H(0)\asymp TL$ 与 $|H(\omega)|\ll L\min(T,|\omega|^{-1})$。均值 Fourier 和 $M(u)$ 是 $\sum_m w_m H(u+m\lambda_0)$ 乘以趋于一的强度缩放因子。令 $m_*(u)$ 是离 $-u/\lambda_0$ 最近的整数。其他项合计 $O(L)$，因为常数项至多 $O(L)$，其余项由 $\sqrt L$ 乘 $O(\log Q)$ 的调和和界住。在 $|u|\le2L$，最近项只可能是 $w_0 H(u)$，故对 $u\ne0$ 得 $|M(u)|\ll L(1+|u|^{-1})$。

### 一致固定核界、低混合矩与大对角能量

在最近整数 $m$ 对应的区间 $|u+m\lambda_0|\le\lambda_0/2$，积分权重 $e^{-2|u-v|}\ll_{p,q} e^{-2|v+m\lambda_0|}$，而截断积分 $\int |H(u+m\lambda_0)|^2du\ll TL^2$，在 $1/T$ 处分割即可。归一化均值平方积分由此界为
$$\frac1N\int e^{-2|u-v|}|M(u)|^2du\ll L/T+Le^{-2|v|}+\sum_{m\in\mathbb Z}e^{-2|v+m\lambda_0|}=O(1)\quad(|v|\ge L).$$

独立性使抽样平方和的期望至多 $N+|M(u)|^2$。以每行核权重和 $O(L)$ 得到有界差分 $O(L/N)$。对所有混合模式取并集界，得固定核同时有界。Hoeffding 同时给出原 Fourier 和离均值至多 $O(N^{2/3})$。由两个固定对数的线性形式下界，混合网格上 $|v|^{-1}\le L^{O(1)}$，故低模式的归一化绝对值总和小于任意 $L^{-M}$。在 $K<m\le n$ 的对角模式，$M(m\lambda_0)$ 的主项为 $w_{-m}H(0)$ 乘强度缩放因子。归一化后，其余项和抽样误差的向量范数为 $O(\sqrt n(L/N+N^{-1/3}))=o(\sqrt{n/J})$。故这些高于 $3L$ 的模式能量为 $\gg n/J$。

`ARGUED` 在这个固定截高样本上，取 $E_h(i,j)=e^{-|t_i-t_j|/h}$（含对角元 $1$）及 $z_v(j)=e^{iv t_j}$，并定义

$$
B_h=\frac1{N|R_A|}\sum_{(k,l)\in R_A}z_{v_{k,l}}^*E_h z_{v_{k,l}}.
$$

将前文的逆二次型用于这些互异节点的 $E_h$，得 $\mathbf1^*E_h^{-1}\mathbf1\le1+T/(2h)$。用 Cauchy–Schwarz 界住 $|\mathbf1^*z_v|^2$，除以 $N^2$ 再求和。因为 $N\asymp TL$、$|R_A|\le4n^2$，得到下式。[指数协方差界](appendix-a-prime-weights-at-critical-bandwidth.md#ou-three-clock-residual-mixed-energy-calculation)

$$
\sum_{R_A}|\mu_T|^2\le \left(1+\frac{T}{2h}\right)\frac{|R_A|B_h}{N}
\ll \frac{n^2 B_h}{hL}\qquad(0<h\le T).
$$

上面的对角模式都在 $R_A$ 内，给出 $\sum_{R_A}|\mu_T|^2\gg n/(L\log L)$。比较两式，同一个样本对所有 $0<h\le T$ 都满足 $B_hD^2/(hL)\gg D^2/(nL\log L)\asymp D^\epsilon/\log L$。因此，固定 Montgomery 核界加上这里的低混合矩界，仍不足以推出这条混合能量路线所需的增长尺度控制。

### 具有低混合矩界的同一无限谱

取周期 $a=2\pi/\lambda_0$，高度段 $I_j=[a2^j,a2^{j+1})$ 和 $L_j=\log(a2^j)$。令 $B=(1+\epsilon)/(1-2\epsilon)>1$、$K_j=\lceil3L_j/\lambda_0\rceil$、$Q_j=\lceil4L_j^B\rceil$、$J_j=\lceil C K_j\log K_j\rceil$。各段共用同一无限均匀相位流的前 $J_j$ 项，同时对 $K_j<m\le\lfloor L_j^B/2\rfloor$ 要求能量下界。低系数界与最大系数界的失败概率可用充分大的常数使其在 $j$ 上可求和。能量下界的失败概率为 $O(L_j^{-B})$，也可求和。由第一 Borel–Cantelli 引理可选定一个相位流，使全部条件从固定 $j_0$ 起恒成立。以 $\rho(t)=g(t)w^{(j)}(\lambda_0t)$ 作固定无限强度，依次按质量一分层。每段由整周期组成，分段减去一后的周期原函数可在每个段界为零，故累计计数与局部密度界适用于整条高度轴。

先固定选定的相位流，再独立抽样各层节点。在整数截断 $r$，把完整分层的 Fourier 均值依高度段拆成 $M_j$，最后一层至多再贡献一个点。分段积分的 $H_j$ 满足 $|H_j(u)|\ll L_j\min(2^j,|u|^{-1})$。非零最近谐波的系数模平方为 $O(L_j^{-1})$，故加权平方贡献为 $O(2^jL_j\sum_m e^{-2|v+m\lambda_0|})$。常数系数的贡献为 $O(2^jL_j^2 e^{-2|v|})$。加上非最近项可得
$$\left(\int e^{-2|u-v|}|M_j(u)|^2du\right)^{1/2}\ll L_j+\sqrt{2^j L_j}+2^{j/2}L_j e^{-|v|}.$$
用三角不等式对 $j$ 求和。后一两项按几何级数求和，第一项之和为 $O(L^2)$。归一化后使 $|v|\ge L$ 时的平方均值贡献仍为 $O(1)$。对每个整数 $r$ 检验截至 $n(r+1)$ 的全部混合模式，固定核部分取 $|v|\ge\log r$。有界差分给出的并集失败概率为 $O(n(r+1)^2)e^{-cr/\log r}$，可求和。原 Fourier 和的 Hoeffding 界同样可求和。另加至多一个未满层节点，只影响原和 $O(1)$，影响归一化核量 $O(L/N)$。从 $r$ 到 $T\in[r,r+1]$ 增加的节点为 $O(\log r)$，均值增量也为 $O(\log r)$。行和界保证归一化核量变动 $O(\log r/r)$，故同一抽样在所有充分大的真实截断成立。

对 $0<|v|\le2L$，起点满足 $L_j<3L/4$ 的段总质量为 $O(T^{3/4}L)$。在其余段 $K_j\lambda_0>2L+\lambda_0/2$，故最近项始终只有常数系数可能非零。后段均值合计至多 $O(L^2(1+|v|^{-1}))$。两对数下界、抽样误差及前段质量界在除以 $N$ 后使低条带绝对值和小于任意 $L^{-M}$。

若 $T\in I_j$，在 $K_j<m\le\lfloor L_j^B/2\rfloor$ 上检验对角模式。设 $s=\lceil10\log_2 L\rceil$，在 $j-s$ 以前的各段总贡献至多 $O(TL2^{-s})$。对 $j-s\le i\le j$ 的各段，共用相位流使 $|c_{-m,i}-c_{-m,j}|\le2(J_j-J_i)/J_j=O(s/L)$，Fejér 系数也只差 $O(s/L)$。这里 $m>K_j\ge K_i$，故各段的低频删项均不影响这些系数。故最近项的归一化均值是 $w^{(j)}_{-m}\int^\tau g/N$ 加逐模式误差 $O(s/L+2^{-s})$，$\tau$ 为最后完整层端点。非最近项归一化误差为 $O(L^2/N)$，再加 $O(N^{-1/3})$ 的抽样误差。它们合计为 $o((L\log L)^{-1/2})$，故向量能量仍为 $\gg n/(L\log L)$。这些模式满足 $m\lambda_0>3L_j$。因为 $0\le L-L_j<\log 2$，对任意固定 $A$，充分大时有 $3L_j>2L-A\log L$，故它们都属于 $R_A$。

对这一个无限谱的每个充分大的实截断，用该截断内的节点定义与固定截高段相同的 $B_h$。上述协方差界与该截断的能量下界再次给出 $B_hD^2/(hL)\gg D^\epsilon/\log L$，对 $0<h\le T$ 一致成立。实际 $\zeta$ 零点的增长尺度均值仍待估计。

### 锐计数与完整低方向条带容许持续的有理匹配 {#ou-three-clock-infinite-directional-obstruction}

固定三个不同素数 $p_j$，置 $\alpha_j=\log p_j$、$L=\log T$、$D=L^{1/(1-2\epsilon)}$、$r=D^{-1-\epsilon}$ 和 $n=\lceil1/r\rceil-1$。当 $0<\epsilon<1/24$ 时，存在一条由互异正实纵标组成的递增序列，计数满足 $N(T)=\int_0^T\rho(t)\,dt+O(1)$，其中 $\rho(t)=\max(0,\log(t/(2\pi)))/(2\pi)$。三相位同时落在约分分母至多为 $D$ 的有理单位圆点的弦距 $r$ 邻域内，其比例下极限为正。在整条 $0<|k\cdot\alpha|\le L$、$\|k\|_\infty\le n$ 的条带上，纯坐标矩 $k=\pm m e_j$ 为
$$
-\frac{T\log p_j}{2\pi N(T)}p_j^{-m/2}+\text{误差}.
$$
所有混合主项为零。条带内的绝对误差和对每个固定 $M$ 均为 $O_M(L^{-M})$。因此带符号低方向矩和锐计数容许这些有理中心对应的下偏差比例不趋零。高频 Montgomery 控制及实际 ζ 零点分布仍各需相应输入。

#### 有理相位集的短时加厚

取角 $2\arctan(a/q)$ 对应的相位，其中 $Q/2\le q\le Q=\lfloor\sqrt{D/2}\rfloor$、$0\le a<q$ 且 $(a,q)=1$。约分后分母至多为 $D$。欧拉函数求和给出约 $D$ 个中心，Farey 间距给出不同中心间的角距离 $\gg D^{-1}$。这些中心的弦距 $r$ 邻域互不相交，其并集 $U$ 的 Haar 测度为 $u\asymp D^{-\epsilon}$。将 $r$ 缩小为固定比例，以下估计照样成立。

令 $C r\le s\le2\tau$，其中 $C$ 只依赖各钟，$\tau\asymp L^{-1}$。对 $U\cap(U+s\alpha_j)$ 的一对重合邻域，其中心正角差与 $s\alpha_j$ 至多相差 $O(r)$。记前一中心的分数为 $x=a/q$，并令 $m=a'q-aq'>0$。半角正切为 $m/[qq'(1+x^2)+xm]$，所以 $m\ll Ds$。固定 $q,m$ 时，容许的 $q'$ 与
$$
\frac{m[\cot(s\alpha_j/2)-x]}{q(1+x^2)}
$$
至多相差 $O(Qr/s)$。中心式对 $x$ 的导数为 $O(Q)$。把 $[0,1]$ 等分为 $J=\lceil s/r\rceil$ 段。每段将 $q'$ 限于含 $O(Qr/s+1)$ 个整数的区间，并满足 $a q'\equiv-m\pmod q$。

若 $I,B$ 为剩余类区间，则其中 $a\in I$、$q'\in B$ 且 $a$ 为单位的解数至多为
$$
\frac{|I||B|}{q}+O_\delta(q^{1/2+\delta}(m,q)^{1/2}).
$$
对两个区间指示函数作有限 Fourier 展开，使用 Weil 界 $|S_q(v,-mw)|\le d(q)q^{1/2}(v,mw,q)^{1/2}$。当 $v\ne0$，以 $(v,q)$ 界定公因子，并对未归一化系数使用 $\sum_{v\ne0}|\widehat{1_I}(v)|(v,q)^{1/2}\ll_\delta q^{1+\delta}$。该式由几何和界 $O(q/\min(v,q-v))$ 沿 $q$ 的各个因子的倍数求和得到。当 $v=0,w\ne0$，用 $(mw,q)\le(m,q)(w,q)$，对 $w$ 作同样估计。零频项至多为 $|I||B|/q$。

固定 $q,m$ 后对各段求和，主项为 $O(Qr/s+1)$。误差用 $\sum_{m\le M}(m,q)^{1/2}\le M\sum_{d\mid q}d^{-1/2}$。再对 $q\asymp Q$ 与 $m\ll Ds$ 求和，配对数至多为
$$
O_\delta(D^2r+D^{3/2}s+JQ^{3/2+2\delta}Ds)
 = O(D^{1-\epsilon}).
$$
末项为 $O_\delta(D^{3/4+5\epsilon+\delta})$，而 $\epsilon<1/24$ 容许选择正 $\delta$。每对重合的测度为 $O(r)$，故该范围内 $A_j(s)=m_{\rm Haar}(U\cap(U+s\alpha_j))\ll D^{-2\epsilon}$。当 $0\le s<C r$，用 $A_j(s)\le u$。对 Haar 分布的 $\theta$，轨道 $\theta+t\alpha$ 在 $|t|\le\tau$ 间停留于 $U^3$ 的时长，均值为 $2\tau u^3$，二阶矩至多为 $4\tau\int_0^{2\tau}\prod_j A_j(s)\,ds\ll\tau^2u^6$，其中 $r u^3\asymp\tau u^6$。因此 $U^3+[-\tau,\tau]\alpha$ 的 Haar 测度有正下界。 [Kloosterman 和的 Weil 界](https://doi.org/10.1090/coll/053)

#### 移动质量并保持低频矩

充分高处令 $g(t)=1-2\sum_j\beta_j(t)\sum_{m\ge1}p_j^{-m/2}\cos(m\alpha_j t)$，其中 $\beta_j(t)=\log p_j/(2\pi\rho(t))$。在有界高度延拓到 $1/2\le g\le3/2$。在二进区间 $I_j=[2^j,2^{j+1}]$，记 $L_j=\log(2^j)$，使用相应的分母界 $D_j$ 和四分之一半径 $r_j$。若共同轨道能在绝对值至多 $c/(2L_j)$ 的位移内进入三邻域，则在固定的有理数枚举中取第一个可用位移。位移保持在原区间内，区间外取零。

每个充分高的区间都有正比例的高度可移动。把较小固定半径的角加厚指标与支撑在 $r_j$ 的充分小固定比例内的光滑概率核卷积。所得函数被可移动指标控制，均值有严格正下界。固定素数对数的线性形式界，给出非零频率关于 $\|k\|_\infty$ 的固定逆幂下界。沿共同轨道对 Fourier 展开积分，时均值与均值的差至多为 $2^{-j}$ 乘 $r_j^{-1}$ 的一个固定幂，趋于零。

记 $\lambda_j$ 为整条实线上的位移对 $g(t)\,dt$ 的推前。穿过一点的有符号质量通量 $J_j$ 满足 $\lambda_j-g\,dt=-J_j'$，且 $\|J_j\|_\infty\ll c/L_j$。沿每段位移积分试验函数的导数即得此式。令 $K_j$ 为实偶 Schwartz 核，由固定核缩放得到，其 Fourier 变换在 $|v|\le2L_j$ 上为一。置
$$
\mu_j=\tfrac12\bigl[\lambda_j+(g+J_j*K_j')\,dt\bigr].
$$
因 $\|K_j'\|_1=O(L_j)$，固定充分小的 $c$ 即得正测度。它至少保留一半被移动的质量，且 $\mu_j-g\,dt=-\tfrac12(J_j-J_j*K_j)'$。

在任何区间 $I$ 上，以 $e^{ivt}$ 对该差积分，在 $|v|\le2L_j$ 时一致为 $O(1/L_j)$。分部积分的端点项由通量界控制。另一项使用 $v$ 处的乘子恒等式和 $|I\triangle(I+s)|\le2|s|$，得到
$$
\bigl\|1_I e^{iv\cdot}-K_j*(1_I e^{iv\cdot})\bigr\|_1
\le 2\int |sK_j(s)|\,ds=O(1/L_j).
$$
乘以 $|v|\|J_j\|_\infty$ 即得所需界。再乘 $\rho$ 后在完整或部分二进区间上分部积分，Fourier 误差和累计质量误差均为 $O(1)$。把各区间质量精确归一为 $\int_{I_j}\rho$ 后拼接。有界检验函数只多出 $O(1)$ 的误差，每个区间仍有正比例同时命中，累计质量误差保持 $O(1)$。

取截止 $T$，起点低于 $\sqrt T$ 的区间合计质量为 $O(\sqrt T\log T)$。其余区间的修正带宽至少为 $L$，总 Fourier 误差为 $O(L)$。在 $\rho g$ 中，频率 $\pm m\alpha_j$ 的纯坐标系数为 $-(\log p_j)p_j^{-m/2}/(2\pi)$。共振项给出所述主项。对 $m\le C L$ 的非共振项，由分部积分和同一线性形式界得到 $L$ 的固定幂界，其中取 $C>1/\min_j\alpha_j$。$m>C L$ 的系数和随 $L$ 指数衰减，其时积分至多为此尾和乘 $T$。

最后，将拼接后的测度按质量一分成连续层，并从各层独立取一点。位移只取可数个值，推前仍绝对连续。因此抽样几乎必然互异，随机计数与累计测度相差至多一。对二进高度块 $[X/2,X]$ 内所有层前缀和多对数数量的频率应用 Hoeffding 界及并集界，波动至多为 $O(\sqrt X\log X)$，失败概率可求和。区间两端的部分层只贡献常数误差。完整二进区间上的命中数也有可求和的失败概率。由此得到一个对所有充分高的截止都满足所述结论的实现。当 $T\in[2^j,2^{j+1}]$ 时，前一完整区间贡献固定比例的纵标，其分母界至多为 $D(T)$，且 $r_{j-1}/4\le r(T)$。

### 近距对数界仍容许三条高频素数轴集中 {#ou-three-clock-sharp-comb-full-strip}

在上述无限谱的计数、完整有符号低条带和正下限三钟命中比例之外，可以同时要求每个长度 $1/L$ 的区间只含 $O(1)$ 个节点。即便如此，三条素数轴上的高频三点均值仍可同时满足 $c_w\asymp w$。这里每条轴取 $k\log p_j>2L-B\log L$，$B$ 固定，且 $T^{-1/2}\le w\le\min(1,\log p_j/3)$。以下构造对所有充分大的实数截断成立。

记 $P_j=2\pi/\alpha_j$、$\lambda=1/8$，取整数 $K=64$。对每条轴，在每组从 $s=qKP_j$ 出发的高度段中，令 $m=\lfloor\lambda P_j\rho(s)\rfloor$。这组分成 $K$ 个长 $P_j$ 的块。在第 $\ell$ 块放置阶段偏移为 $\ell/K$ 的 $m$ 个等距点，

$$
t=P_j\left(qK+\ell-1+\frac{h+\ell/K}{m}\right),
\quad \ell=1,\ldots,K,\quad h=0,\ldots,m-1 .
$$

每条栅格从充分大的固定高度开始。其计数与分段常数密度 $d_j=m/P_j$ 的积分处处相差至多一。相邻格点在高度 $T$ 以下的间距至少是 $1/L$ 的常数倍。不同轴的格点互异，因为同一正高度不能同时是两种不成有理比的 $P_j$ 的有理倍数。

在本轴频率 $k\alpha_j$ 上，先对 $h$ 再对 $\ell$ 求单位根和。一个完整组的贡献在 $Km$ 整除 $k$ 时为 $Km$，否则为零。当组起点在 $\sqrt T$ 以上时，$Km\alpha_j\ge4L-O(1)$，故本轴的低频贡献至多来自低于 $\sqrt T$ 的早期组和末尾不完整组。对于不在该轴上的方向频率 $v=k\cdot\alpha$，将相同 $m$ 的连续组合并成段。段数为 $O(L)$。每段是乘上同一个组内和的等比级数，分母是 $1-e^{ivKP_j}$。固定素数对数的线性形式下界使这个分母的模至少为 $L$ 的某个固定负幂，因为 $Kv-z\alpha_j$ 对每个整数 $z$ 非零，且最接近的 $z$ 只为 $L$ 的多项式大小。因此每条栅格在非本轴方向上只贡献 $L^{O(1)}$。

用 $\mu$ 表示上一构造在分层抽样以前的正测度，用 $g_{\rm osc}$ 表示带符号的素数幂余弦密度，其轴上每项系数为 $-\alpha_j p_j^{-m/2}/(2\pi)$。取足够小的固定 $\eta>0$，补充强度为

$$
\eta\mu+\left((1-\eta)\rho-\sum_j d_j+(1-\eta)g_{\rm osc}\right)dt .
$$

初始有界区间可作有界修正。其余处 $d_j\le\lambda\rho$，而 $g_{\rm osc}$ 一致有界，故括号内密度非负。三条栅格的精确分段计数与 $g_{\rm osc}$ 的有界原函数给出总计数主项加 $O(1)$。补充强度在任一高度区间 $I$ 上的质量为 $O(1+L|I|)$，其中 $\mu$ 项由它的锐计数控制。对补充强度按质量一分层独立抽样，在每个二进高度段对全部相关前缀和方向频率用 Hoeffding 界，得到同一实现上的一致小误差。计数再增加至多一个误差，任何长度 $1/L$ 的区间都只含有界个样本，因而近距有序对数是 $O(N)$。

由有界变差积分，$(1-\eta)\rho-\sum_jd_j$ 的非零频率积分界为 $O(L/|v|)$。素数幂共振则恢复剩余的 $1-\eta$ 倍带符号主项，非共振误差由对数线性形式下界和系数几何衰减控制。三条栅格在低条带的误差和抽样误差在归一化后都小于任意 $L$ 的固定负幂。三钟命中率仍有正下限，因为 $\eta\mu$ 保留上一构造在前一个完整高度段的命中质量，抽样保持其正比例，而该段使用的较小半径使这些命中在下一段的截断下仍然有效。

对每条轴，在 $[T/\sqrt{p_j},T]$ 中的完整组里，取整前的实数计数变化至多 $\lambda/2$。因此某个 $m\asymp L$ 至少出现于正比例的组。剩余高频中有 $\gg n/L$ 个 $Km$ 的倍数，每个在该栅格上同相贡献 $\gg N$。另两条栅格只有多项式误差，补充密度在这些频率的素数幂共振贡献至多 $O_B(L^{B/2})$。$\eta\mu$ 在任何频率的幅值不超过其总质量，所以足够小的 $\eta$ 保持 $N$ 量级的高频峰。傅里叶和的导数至多 $TN$，故峰在宽约 $1/T$ 的窗口内仍存在。三点积分核在这些窗口中至少为常数倍 $w$，每个频率贡献 $\gg wL$，平均后得到 $c_w\gg w$。

为证上界，用同宽的 Gaussian 上界替代任一半径 $V\ge L$ 的角频区间。展开它与 $S_T$ 的积分，得到一致于区间中心的上界 $(V/N)\sum_{i,j}\exp(-V^2(t_i-t_j)^2/4)$ 的常数倍。围绕每个纵标，每段宽 $1/L$ 的间距格只含有界个邻点。在这些格上求和使双和为 $O(N)$。$c_w$ 中互不相交的素数轴窗口落在长度 $O(n)$ 的宽频段内，双曲正弦核上确界是 $O(w)$，所以除以模式数后得到 $c_w=O(w)$。

窄周期差管也保留重复偏移。在 $[T/\sqrt{p_j},T]$ 内按长度约 $h$ 组织栅格组，同一个局部段中至少有常数比例的有序组对具有相同的 $m$。匹配组内指标的点差全在 $P_j\mathbb Z$ 上。若用 $\exp(-|d|/h)$ 加权并除以 $N$，对所有 $h\to\infty$ 且 $h=o(T)$，这些点对已贡献 $\gg h$，即使周期管宽为零。真实 ζ 零点的带符号高频估计因此需要近距对数界之外的算术信息。

### 将高频三点判据化为有限素数窗矩 {#ou-three-clock-sharp-prime-window-moment}

沿用包含上端点的零点截断 $(0,T]$。固定一根素数轴，令 $a=\log p$，保留三点判据中的下标集 $R=\{1\le k\le n:ka>2L-A\log L\}$。输入临界线定理后，宽度 $w=T^{-1/2}$ 的判据等价于一个有限的素数计数偏差加权二阶矩。

以角频率取 $J_T(s)=\int_0^T e^{ist}\,dt$。令 $F$ 为偶三次样条，正半轴在 $[0,1/2]$ 上等于 $1-6r^2+6r^3$，在 $[1/2,1]$ 上等于 $2(1-r)^3$，在 $[1,\infty)$ 上为零。对 $u>b>0$ 定义
$$
P_{T,b}(u)=
\int_{e^{u-b}}^{e^{u+b}}
\frac{F((\log x-u)/b)J_T(u-\log x)}{\sqrt{x}}\,d(\psi(x)-x),
\qquad
\psi(x)=\sum_{m\le x}\Lambda(m).
$$
两端的系数都为零。原子项是有限素数幂和，连续项用同一个核对 $dx$ 积分。

当 $T^{-1/2}\le b\le1$ 且 $u\ge L$ 时，尖截断零点和满足
$$
A_T(u)=-\frac{P_{T,b}(u)}{2\pi}+O(L/b).
$$
将 $1_{(0,T]}$ 与 $\phi_b(t)=b\phi(bt)$ 卷积，其中 $\phi(t)=3\operatorname{sinc}^4(t/4)/(8\pi)$ 的角频率变换为 $F$。将卷积乘以 $e^{iut}$ 得检验函数 $h$。其变换 $F((r-u)/b)J_T(u-r)$ 为紧支集 $C^2$ 函数，可代入 Weil 公式。变换支集在正半轴，只有正素数频率有贡献。极点 $-i/2$ 经 $x=e^r$ 换元恰好给出 $dx$ 积分。用 $|J_T(s)|\le\min(T,2/|s|)$ 得极点 $i/2$ 的贡献为 $O(e^{-(u-b)/2}L)$。

伽马因子积分为 $O(L/u)$。其中慢变因子 $\Re\psi_0(1/4+it/2)-\log\pi$ 的大小为 $O(\log(2+|t|))$，导数为 $O((1+|t|)^{-1})$，这里 $\psi_0$ 为伽马函数的对数导数。平滑示性函数的导数是 $\phi_b(t)-\phi_b(t-T)$。利用核的衰减，乘积总变差为 $O(L)$，分部积分即得所需界。每个实际纵标的平滑误差由 $O((1+b|t|)^{-3}+(1+b|t-T|)^{-3})$ 控制。由单位区间零点计数求和得到 $O(L/b)$，其中包含 $t=T$ 时的全部截断差。 [Weil 显式公式](lean:D5/S3/Weil/ZetaExplicit/Main.EF_lit_zetaZeroConfig) · [Sinc 核与尖计数](appendix-c.md)

对三点精确正核 $K_w$ 定义
$$
V_{w,b}=\frac{1}{4\pi^2 |R|N}
\sum_{k\in R}\int_{-w}^w K_w(x)|P_{T,b}(ka+x)|^2\,dx.
$$
加权三角不等式与 $\int K_w=4\sinh^2w$ 给出
$$
\bigl|\sqrt{c_w}-\sqrt{V_{w,b}}\bigr|
\ll \frac{wL}{b\sqrt N}.
$$
将误差平方除以 $wL/D$ 得 $O(wD/(b^2T))$。取 $b=w=T^{-1/2}$ 时，该比值趋于零。在正核中换元 $x=z/\sqrt T$ 可知，此宽度下 $c_w=o(wL/D)$ 等价于
$$
\sum_{k\in R}\int_{-1}^1(1-|z|)
 |P_{T,T^{-1/2}}(ka+z/\sqrt T)|^2\,dz
   =o(|R|N\sqrt T\,L/D).
$$
这一有限素数幂偏差矩的估计仍待证明。在任意一根素数轴上证明它，即足以推出收缩邻域的三钟同时命中率趋于零。

### 缩窄观测窗可降低充分矩阶 {#ou-three-clock-narrow-window-moment}

保留含右端点的截断 $(0,T]$ 和同一组剩余素数幂 $X_k=p^k$。取 $w=T^{-\alpha}$、$b=T^{-\sigma}$，其中 $0<\alpha,\sigma<1$。[三读数估计](#ou-three-clock-montgomery-three-point)在 $[-w/2,w/2]$ 上使用的核下界适用于每个 $0<w\le1$。对固定的 $J\ge2$，再生公式的尾项 $\sqrt D(1+Tw)^{(1-J)/2}$ 在所选窗宽下趋于零，故仍可用 $c_w=o(wL/D)$ 作为充分条件。[尖锐 Weil 转移](#ou-three-clock-sharp-prime-window-moment)可扩展到 $T^{-1}\le b\le1$。端点尾和为 $O(b^{-1}[\log(3+T)+\log(2+1/b)])$，伽马项变差为 $O(\log(2+T+b^{-1}))$。导数积分的远端部分为 $O(Tb^{-3}/(T+b^{-1})^4)=O(1)$。转移误差的平方除以 $wL/D$ 得 $O(DT^{2\sigma-1-\alpha})$。

记 $E_s(x)=\psi(xe^{s/T})-\psi(x)-x(e^{s/T}-1)$ 及 $B=Tb$。对 $r>2$，假设下列归一化全局矩在剩余 $k$ 上的平均一致满足 $O(T^\eta [(1+|s|)/T]^{r/2}L^C)$，其中 $|s|\le B$，$\eta\ge0$ 和 $C$ 固定。

$$
M_k(s)=X_k^{-1-r/2}\int_{X_k/2}^{2X_k}|E_s(x)|^r\,dx.
$$

取 $u=k\log p+wz$，记 $Q_u(s)=e^{-u/2}E_s(e^u)$。作代换 $x=X_k e^{wz}$ 后，$|Q_u(s)|^2$ 的三角权平均被 $O((wX_k^2)^{-1}\int_{X_ke^{-w}}^{X_ke^w}|E_s(x)|^2\,dx)$ 控制。Hölder 不等式将其界为 $O(w^{-2/r}M_k(s)^{2/r})$。幂函数 $t^{2/r}$ 的凹性允许对全局矩仅假设 $k$ 平均界。

在 $P_{T,b}(u)$ 的 Stieltjes 公式中，$dQ_u(s)$ 的权为 $T e^{-s/(2T)}F(s/B)g(s)$，其中 $g(s)=\int_0^1e^{-isy}\,dy$。权在两端点为零。除去因子 $T$ 后，对 $g$ 和 $g'$ 分部积分，得到权的导数为 $O((1+|s|)^{-1})$。再用 Cauchy–Schwarz 不等式控制平方。

$$
|P_{T,b}(u)|^2
\ll T^2\log(2+B)\int_{-B}^{B}\frac{|Q_u(s)|^2}{1+|s|}\,ds.
$$

因此在 $k,z$ 上取三角权平均后得 $O(T^{2-\sigma+(2\alpha+2\eta)/r}L^{C+1})$。由 $K_w(wz)\asymp w(1-|z|)$，所需平均界为 $o(NL/(wD))$。以下条件使素数矩和转移误差都得到幂次节省。

$$
1-\alpha+\frac{2\alpha+2\eta}{r}<\sigma<\frac{1+\alpha}{2}.
$$

取 $r=4$、$w=T^{-3/4}$、$b=T^{-4/5}$ 时，任意 $\eta<7/20$ 均充分。素数变换获得 $T^{-7/40+\eta/2}$ 的节省，转移误差平方的幂次为 $-3/20$。在 $\eta=0$ 时，每个固定的 $r>2$ 都允许在 $(r/(3r-4),1)$ 中选取 $\alpha$，再选取相应 $\sigma$。所需全局矩仍须覆盖实际素数幂数列上的全比例步长范围。接近最大的 $k$ 时，步长 $X_k/T$ 超过每个固定上界 $X_k^{1-\delta}$。Montgomery 与 Soundararajan 的加法区间定理需要一致的素数元组估计，对偶数 $r$ 阶矩其范围为 $H\le N^{1/r}$。Chan 在固定幂次范围之间转移已假设的渐近式。这里实际素数矩的估计仍开放。[Montgomery 与 Soundararajan，定理 3](https://arxiv.org/abs/math/0409258) · [Chan，定理 1.1](https://arxiv.org/abs/math/0409530)

[下文由互异单位质量点构成的谱](#ou-three-clock-infinite-small-alpha-obstruction)在这些窄窗上也给出障碍。于其二进截断取 $\lambda=(L/D)^{1/4}$。每条轴上至少有 $\gg n/L$ 个好谐波在距离 $c\lambda/T$ 内保持 $\gg\lambda N$ 的振幅。由中央半窗的下界 $K_w\ge2w$，得到 $c_w\gg w\lambda^2\min(Tw,\lambda)$。对每个固定的 $\alpha<1$，取 $w=T^{-\alpha}$ 时此下界为 $\gg w(L/D)^{3/4}$。

**实际零点差的有限判据。** 取 $w=T^{-3/4}$、$b=T^{-4/5}$、$B=T^{1/5}$。对 $s\in[0,B]$，记 $\delta=s/T$、$h=\log 2$、$a_s(\gamma)=(e^{(1/2+i\gamma)\delta}-1)/(1/2+i\gamma)$ 及 $S_{Y,s}(u)=\sum_{|\gamma|\le Y}a_s(\gamma)e^{i\gamma u}$。辅助和包括正负两侧及重数。令

$$
H_0(v)=e^{3v}1_{[-h,h]}(v),\qquad H_s(v)=H_0(v)+e^{\delta}e^{3v}1_{[-h-\delta,h-\delta]}(v).
$$

右连续的素数增量满足 $Q_u(-s)=-e^{-\delta/2}Q_{u-\delta}(s)$，在素数幂端点亦成立。代换 $y=v-\delta$ 后，$M_k(s)+M_k(-s)$ 恰为 $|Q_{k\log p+v}(s)|^4$ 对 $H_s(v)\,dv$ 的积分。von Mangoldt 公式在这些窗口的连续点给出 $Q_u(s)=-S_{\infty,s}(u)+O(\delta e^{-5u/2})$。定义

$$
F_Y(s)=\frac{1}{|R|}\sum_{k\in R}\int_{\mathbb R}H_s(v)|S_{Y,s}(k\log p+v)|^4\,dv,\qquad
I_{T,Y}=\frac{T^2}{B}\int_0^B\frac{F_Y(s)}{(1+s)^2}\,ds.
$$

按 $\widehat H(\Delta)=\int H(v)e^{iv\Delta}\,dv$ 的约定，$\widehat H_s(\Delta)=(1+e^{-(2+i\Delta)\delta})\widehat H_0(\Delta)$，且 $|\widehat H_s(\Delta)|\ll(1+|\Delta|)^{-1}$ 对 $s$ 一致。在二进壳层 $U<|\gamma|\le 2U$ 上展开四次方。前三个纵坐标有 $O((U\log(2U))^3)$ 种选择。固定三元组后，按单位区间划分 $\Delta=\gamma_1+\gamma_2-\gamma_3-\gamma_4$。每个区间中第四个纵坐标有 $O(\log(2U))$ 种选择，$O(U)$ 个区间的傅里叶权之和为 $O(\log(2U))$。结合壳层上的 $|a_s(\gamma)|\ll U^{-1}$，四次方积分为 $O(U^{-1}\log^5(2U))$。同一估计也适用于部分壳层。沿壳层使用 Minkowski 不等式可控制 $Y$ 以上全尾和的加权四次范数。显式公式给出所用窗口上的几乎处处极限，且由 $k\log p>2L-A\log L$ 得平凡零点项的加权四次范数为 $o(1)$。

对 $s$ 使用 Cauchy–Schwarz 不等式，结合上文的局部矩估计及 Weil 转移，得

$$
\frac{c_w}{wL/D}\ll \frac DL T^{-7/40}
\sqrt{I_{T,Y}+T^{9/5}(\log(2Y))^5/Y+1}+D T^{-3/20}.
$$

因此，若某个 $\eta<7/20$ 满足 $I_{T,T^{3/2}}=O(T^\eta L^C)$，即得到单轴充分条件。观测截断为包含右端点的 $(0,T]$。辅助截断 $Y$ 用于控制显式公式的尾项。

**全局 sinc 权中的小素数跳跃。** 若沿用 $H(v)=C\operatorname{sinc}^2(dv/2)$，其中 $0<d<\min(1,\pi/\log p)$，则以临界线定理为输入，同样定义的量满足 $I^{\mathrm{sinc}}_{T,T^{3/2}}\gg T^{4/5}/|R|$。事实上，对 $r=2,3$，在 $\log r-\delta<u<\log r$ 上，充分小的 $\delta$ 使素数增量恰为 $\log r$，其主项与平凡零点余项均为 $O(\delta)$，故 $|S_{\infty,s}(u)|\gg1$。对每个 $k$，$v=\log r-k\log p$ 处的两个正弦相位相差固定的 $d\log(3/2)/2\in(0,\pi)$。因此 $T$ 足够大时，至少一个正弦在对应的整个区间内有一致的正下界（取绝对值）。取 $K=\lceil3L/\log p\rceil$。$K\le k\le2K$ 的指标都在 $R$ 中，每个中心的贡献至少为常数倍的 $\delta/L^2$。对 $1\le s\le B$ 积分得到 $I^{\mathrm{sinc}}_{T,\infty}\gg (T/B)\log B/(L|R|)\gg T^{4/5}/|R|$。sinc 权的傅里叶变换有紧支集，壳层估计少一个对数因子。$Y=T^{3/2}$ 时，对 $s$ 积分后的尾项四次方为 $O(T^{3/10}L^4)$。反三角不等式给出有限截断上的下界。[von Mangoldt 公式](appendix-c.md)

**分离后的带符号和。** 展开 $F_Y$，记 $(\xi_1,\xi_2,\xi_3,\xi_4)=(\gamma_1,\gamma_2,-\gamma_3,-\gamma_4)$、$\Delta=\sum_j\xi_j$。权中包含 $\widehat H_s(\Delta)|R|^{-1}\sum_{k\in R}e^{ik\log p\,\Delta}$。取 $Y=T^{3/2}$，有某一对满足 $|\xi_i+\xi_j|\le W$ 的项对 $I_{T,Y}$ 的绝对贡献为 $O((W+1)L^5)$。证明时用 $b_\delta(\xi)=\min(\delta,(1+|\xi|)^{-1})$ 控制系数。对任意固定长度的对和区间，每个纵坐标至多有 $O(\log(2Y))$ 个搭档。由 $2ab\le a^2+b^2$ 和单位区间零点计数知，区间内的对权重之和为 $O(\delta\log(2Y)\log(2+1/\delta))$。将小对和分入 $O(W+1)$ 个单位区间，再将 $|\Delta|\le4Y$ 分箱。每组选择把另一对和限制在长度为二的区间。相乘两个对权界，再求和 $\Delta$ 分箱的调和权并按上式对 $s$ 积分，即得所述界。取 $W=T^{7/20-\nu}$、$0<\nu<7/20$ 固定，尚待估计的是六个带符号对和的模全都大于 $W$ 的四元组。

分离后的部分带符号和已有超过目标尺度的正贡献。对 $1\le s\le B$，令 $U=T/s$、$V=1+\max_{k\in R}k\log p\asymp |R|$。由 $[U/4,U/2]$ 内两个正纵坐标组成的有序对和有 $\asymp U^2L^2$ 个，将其分入 $O(UV)$ 个宽度为 $1/(8V)$ 的箱。对箱计数用 Cauchy–Schwarz，至少有常数倍的 $U^3L^4/V$ 个同箱四元组。若其中某个交叉差不超过 $W$，一个纵坐标须在另一纵坐标的 $W$ 邻域内，且同箱约束把第四个纵坐标限制在单位区间内。四类交叉差合计至多剔除 $O(U^2(W+1)L^4)$ 个四元组。由 $(W+1)V=o(U)$，该比例趋于零。两组同号的对和本就超过 $W$。

对剩余四元组，由 $a_s(\gamma)=\int_0^{1/U}e^{t/2+i\gamma t}dt$，四个系数的乘积之模至少为常数倍的 $U^{-4}$，辐角在 $[-1,1]$ 内。在每个观测中心和 $H_s$ 支集上的每个 $v$，$e^{i(k\log p+v)\Delta}$ 增加的辐角绝对值至多为 $1/8$。$H_s$ 非负且质量有固定正下界，故每项积分的实部至少为常数倍的 $U^{-4}$。交换两对纵坐标得到共轭项，仍在所选集合内。对 $s$ 积分后，这些项的带符号贡献至少为常数倍的 $T^{4/5}L^5/|R|$。目标估计需要集合外的项与此子和相消。

**原窗口上的中心化素数相关。** 取 $X=p^k$、$q=e^{s/T}$、$c(m)=\Lambda(m)-1$，令 $D_s(x)=\sum_{x<m\le qx}c(m)$。中心化素数增量恰为 $D_s(x)+\{x\}-\{qx\}$。对允许重复整数的有序四元组，记最小及最大项为 $m_-,m_+$。在区间 $[l,u]$ 内，四项都落在 $(x,qx]$ 中的长度为 $K(l,u;q;m)=[\min(u,m_-)-\max(l,m_+/q)]_+$。故加权四次矩的精确算术形式为

$$
A_T=\frac{T^2}{B|R|}\sum_{k\in R}\int_0^B\frac{X^{-3}}{(1+s)^2}
\sum_{m_1,m_2,m_3,m_4}\prod_i c(m_i)
\left[K(X/2,2X;q;m)+qK(X/(2q),2X/q;q;m)\right]ds.
$$

在两个精确窗口中作代换 $x=Xe^v$ 后，余下的 $x$ 幂相消。小数部分修正有界，支集上 $x\gg T^2L^{-A}$，加权测度总质量为 $O(T^2/B)$，故修正的四次范数为 $O(T^{-11/20}L^{A/2})$。由 Minkowski 不等式及前述显式公式尾界，$|I_{T,T^{3/2}}^{1/4}-A_T^{1/4}|\ll T^{3/40}L^{5/4}+o(1)$。两个矩中，一个能取严格低于 $7/20$ 的幂次上界，当且仅当另一个也能取这样的上界。[精确重叠长度复演](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/prime-four-zero-arithmetic-overlap.py)

**消去短整数差。** 当 $H\ge0$ 时，有某对满足 $|m_i-m_j|\le H$ 的四元组对 $A_T$ 的合计带符号贡献为 $O((H+1)^2L^C)$。令 $\delta=s/T$、$h=\delta X$，取上式中的任一 $x$ 窗口。若 $h\ge1$，同一局部显式公式给出 $\int |D_s(x)|^2dx\ll X^2\delta\log^2(2+1/\delta)$。直接证明时，先以对数窗口上的紧支集光滑上界函数积分辅助零点和的平方。由其傅里叶衰减及单位区间零点计数，每个纵坐标与另一纵坐标的绝对傅里叶权之和为 $O(\log(2+|\gamma|))$。用 $2ab\le a^2+b^2$ 得 $\sum_\gamma\min(\delta,(1+|\gamma|)^{-1})^2\log(2+|\gamma|)\ll\delta\log^2(2+1/\delta)$。Fatou 不等式及半密度的变量代换给出 $X^2$ 因子。取整误差多出 $O(X)$，在 $h\ge1$ 时可吸收。

对六个对差约束作容斥。任一非空约束集在四个带标签的位置上构成一幅图，按连通分量分别求和。孤立点贡献带符号的 $D_s(x)$。令 $D=\min(H+1,C_0 h)$、$Z=\log(2X)$，对大小为 $r\ge2$ 的连通分量沿生成树选整数，绝对值之和为 $O(hD^{r-1}Z^r)$。四种分量大小 $2+1+1$、$2+2$、$3+1$、$4$ 的上界依次为 $O(hDZ^2D_s(x)^2)$、$O(h^2D^2Z^4)$、$O(hD^2Z^3|D_s(x)|)$、$O(hD^3Z^4)$。由二次矩与 Cauchy–Schwarz 不等式及 $D\le C_0h$，各项积分除以 $X^3$ 后均为 $O((H+1)^2\delta^2(Z+\log(2+1/\delta))^4)$。$h<1$ 时，每个 $x$ 对应的整数个数有固定上界，任一整数对应的 $x$ 区间长为 $O(\delta X)$，故归一化后的全部贡献为 $O(\delta Z^4/X)$。$\log X$ 为 $T$ 的多对数阶且 $X>T^2L^{-A}$，按上式权对 $s$ 积分即得所述界。

取 $H=0$ 即消去所有重复整数指标。取 $H=\lfloor T^{7/40-\nu}\rfloor$、$0<\nu<7/40$ 时，只需证明其余四个互异整数、六个对差均超过 $H$ 的带符号和有严格低于 $7/20$ 的幂次上界。余下估计沿用原重叠长度和观测截断。

**较大的聚集截断。** 除成对截断外，还可消去含三个位置跨度不超过 $D_3$ 或四项跨度不超过 $D_4$ 的贡献。三项连通分量及带符号孤立点的图在步长平均前为 $O((D_3+1)^2\delta^{3/2}X^{-1/2}(Z+\log(2+1/\delta))^4)$。边长上界不超过 $D_4+D_3+H$ 的四项连通图贡献 $O((D_4+D_3+H+1)^3\delta Z^4/X)$。这是上面生成树计数尚未用 $h\ge1$ 化简的形式。步长平均分别给出因子 $T^{1/2}/\sqrt{BX}\ll T^{-3/5}L^C$、$T/(BX)\ll T^{-6/5}L^C$，后者的步长积分再给一个对数。对成对、三项及四项跨度约束作容斥时仍只出现这些分量类型。因此 $D_3=T^{19/40-\nu}$、$D_4=T^{31/60-\nu}$ 也可在严格低于 $7/20$ 的幂次内消去。

**积分后的端点权。** 重叠权只依赖两端 $n,m$。令 $J_B(y)=[(1+y)^{-1}-(1+B)^{-1}]_+$，其中 $y\ge0$。把 $K+qK$ 对 $s$ 按 $(1+s)^{-2}$ 积分，恰得

$$
\int_{X/2}^{\min(2X,n)} J_B(T\log(m/x))\,dx+\int_{\max(X/2,m)}^{2X}J_B(T\log(x/n))\,dx,
$$

空区间贡献为零。第一个窗口中 $x\le n$，步长下界为 $T\log(m/x)$。平移窗口按 $q$ 缩放后有 $x\ge m$，步长下界为 $T\log(x/n)$。当端点位于固定内部子区间且 $s_0=T\log(m/n)\le B$ 时，精确权为 $T^{-1}\int_{s_0}^B(m e^{-y/T}+n e^{y/T})J_B(y)\,dy$。故 $s_0$ 趋于 $B$ 时内部权二次消失。余下带符号和只需对两个极值整数和其间两项求和，系数中的步长积分已经消去。

**两组对差的加法方差。** $2+2$ 型的带符号项为 $P_H(x)^2$，其中 $P_H(x)=\sum_{n,m\in(x,qx],\,|m-n|\le H}c(n)c(m)$。同一临界线输入下，所需加法方差可由显式公式得到。对 $1\le u\le X/4$，在 $V=X/u$ 处分割 $\psi(x+u)-\psi(x)-u$ 的零点项。低项为 $(x+t)^{-1/2+i\gamma}$ 对 $0\le t\le u$ 的积分。固定 $t$，$dx/(x+t)$ 变为对数测度，紧支集光滑上界函数与单位区间计数给出 $O(V\log^2(2V))$ 的平方积分。Minkowski 不等式给出 $O(u^2 V\log^2(2V))$。高项分别估计两个端点，在对数坐标中二阶矩为 $O(X^2\sum_{|\gamma|>V}\log(2+|\gamma|)/(1+|\gamma|)^2)=O(X^2V^{-1}\log^2(2V))$。因此在固定比例窗口内，加法方差为 $O(Xu\log^2 X)$。先取有限对称截断再用 Fatou 不等式，即得真实增量的估计。

对 $H+1\le X/8$ 的整数 $H$，令 $U_H(n)=\sum_{|m-n|\le H}c(m)$。长 $2H+1$ 的加法增量在单位格 $[n-H-1,n-H)$ 上恰为 $U_H(n)$，故相关固定比例区间中有 $\sum_n U_H(n)^2\ll X(H+1)Z^2$，其中 $Z=\log(2X)$。当 $h=\delta X\ge1$，$\sum_{n\in(x,qx]}c(n)U_H(n)$ 与 $P_H(x)$ 的差仅来自端点，界为 $O((H+1)^2Z^2)$。由 Cauchy–Schwarz 不等式及每个 $n$ 被覆盖的 $x$ 集合测度 $O(h)$，得

$$
\int |P_H(x)|^2dx\ll X h^2(H+1)Z^4+X(H+1)^4Z^4.
$$

取 $B=T^{1/5}$，按原步长权平均后，两项为 $O((H+1)L^C)$ 与 $O((H+1)^4T^{-11/5}L^C)$。单个受限对同样给出 $O((H+1)L^C)$。其余交集由前面的三项与四项分量估计覆盖。因此原带宽下的算术成对截断可增至 $H=T^{7/20-\nu}$。

**对数边界上的辅助带宽。** 沿用观测窗 $w=T^{-3/4}$、包含端点的观测截断和原有理相位事件。写 $D=L^\kappa$，取固定 $K>\kappa/2$，令辅助样条带宽 $b=T^{-7/8}L^K$、$B=Tb$。沿用 Stieltjes 与三点比较，得到

$$
\frac{c_w}{wL/D}\ll \frac{D}{L} T^{-3/8}B\sqrt{W_T}+\frac{D T^{1/4}}{B^2},
$$

其中 $W_T$ 是两段精确窗口中实际增量按 $T^2/[B(1+s)^2]$ 加权的四次矩。归一化前变换估计为 $O(TB w^{-1/2}L\sqrt{W_T})$，尖截断误差平方为 $O(wD/(b^2T))$。故末项趋零，只需某个固定 $\eta<1/2$ 满足 $W_T=O(T^\eta L^C)$。取 $Y=T^{3/2}$，辅助对称尾和的四次方为 $O(T^2\log^5(2Y)/(BY))=O(T^{3/8}L^{5-K})$。令 $X_* =\min_{k\in R}p^k>T^2L^{-A}$，整数中心化误差贡献 $O(T^2/(BX_*^2))$，二者均低于 $1/2$ 的严格阈值。此辅助带宽下，同一判据也可用有限零点和或中心化算术重叠来表述。

在算术约化中，两组对差端点项的系数为 $T^{-17/8}$ 乘 $(H+1)^4$ 及对数幂。三项加孤立点的因子为 $T^{-9/16}(H+D_3+1)^2$，四项连通因子为 $T^{-9/8}(H+D_3+D_4+1)^3$，均省略对数幂。故对充分小的固定 $\nu>0$，可消去 $T^{1/2-\nu}$ 内的对差、$T^{17/32-\nu}$ 内的三项跨度及 $T^{13/24-\nu}$ 内的总跨度。余下要求是对分离的中心化素数元组在精确重叠权下证明低于 $1/2$ 的带符号界。

**用加法方差扩大簇截断。** 对长度为 $M$ 的整数块 $J$，令 $U_J(a)$ 为 $a+J$ 各子区间上中心化和的最大绝对值。若 $a$ 在 $X$ 附近的固定比例窗口内，且 $J$ 中各点距零为 $o(X)$，则 $\sum_a U_J(a)^2\ll XM\log^2(2M)Z^2$。将 $J$ 补到下一个二次幂长度。每个子区间可写成两个前缀之差，每个前缀由至多 $O(\log(2M))$ 个互不交叠的二进块组成。用柯西–施瓦茨不等式，再对每个平移块使用加法方差。每层块长总和至多 $2M$，得到所述估计。

对近配对、近三元组和总跨度事件的并集做容斥。每个交集对若干边施加间距上界。同一条边有多个上界时取最小值。对含一个孤立位置的连通三元图，选标签 $a,b,c$ 使 $ab,ac$ 都是边，并写 $d=\max(H,D_3)$。固定 $a,b,x$ 后，可选的 $c$ 在 $a+[-d,d]$ 的一个子区间内。因此三元带符号和 $P(x)$ 满足 $|P(x)|\ll (d+1)Z^2\sum_{a\in(x,qx]}U_{[-d,d]}(a)$。当 $h=\delta X\ge1$ 时，覆盖固定 $a$ 的 $x$ 集合测度为 $O(h)$，窗口含 $O(h)$ 个整数。最大方差界给出 $\int |P|^2\ll Xh^2(d+1)^3Z^C$。孤立位置的带符号和的平方范数为 $O(Xh\log^2(2+1/\delta))$。用柯西–施瓦茨并除以 $X^3$，得到 $(d+1)^{3/2}\delta^{3/2}X^{-1/2}$ 乘对数因子。

对四位置连通图，令 $D_0=\max(H,D_3,D_4)$，固定两个有标签的位置 $a,b$。其余位置和 $b$ 距 $a$ 均至多 $3D_0$。用另外两个位置相对 $a$ 的偏移作坐标，来自 $a,b$ 与 $(x,qx]$ 的限制只截短各自的坐标区间。若两个自由位置之间有边，只剩一个额外的对角带 $|u-v|\le d_{uv}$。从边长 $N=O(D_0+1)$ 的二进方格出发，递归细分跨越带边界的方格。每个边长 $m$ 的层上，这些方格的中心在两条边界对角线的 $O(m)$ 邻域内，因此至多 $O(N/m)$ 个。保留方格的边长总和为 $O(N\log(2N))$，其中单位方格按格点归属精确判定。若两个自由位置之间无边，使用整个初始方格。

在保留的方格 $I\times J$ 内，两个坐标分别截成子区间，其带符号和的乘积绝对值至多 $U_I(a)U_J(a)$。对 $b$ 的 $O(D_0+1)$ 个可能位置求和，用 $O(Z^2)$ 控制 $|c(a)c(b)|$。对 $x$ 积分时，固定 $a$ 的覆盖测度为 $O(h)$。由最大方差与柯西–施瓦茨，$\sum_a U_I(a)U_J(a)\ll X|I|\log^2(2|I|)Z^2$，其中 $|I|=|J|$。汇总方格边长并除以 $X^3$，四位置连通项至多为 $(D_0+1)^2\delta X^{-1}$ 乘对数因子。

在 $B=T^{1/8}L^K$ 的精确步长权重下，三元项为 $(H+D_3+1)^{3/2}T^{-9/16}$ 乘对数因子，四位置项为 $(D_0+1)^2T^{-9/8}$ 乘对数因子。两项的步长积分分别给出 $T^{1/2}/\sqrt{BX_*}$ 和 $T/(BX_*)$，另有对数因子。其他交集沿用纯配对估计及 $h<1$ 的直接估计。于是可在固定小于 $1/2$ 的幂次代价下去除间距至 $T^{1/2-\nu}$ 的配对、跨度至 $T^{17/24-\nu}$ 的三元组及总跨度至 $T^{13/16-\nu}$ 的四元组。余下元组在精确重叠核下的带符号协方差仍待估计。

**扣除只依赖跨度的项。** 若 $|F_X(0)|$、初始离散斜率及该斜率在所用跨度上的总变差都至多为对数的固定次幂，则端点系数 $F_X(m-n)$ 在同一精确核下的带符号贡献也至多为对数的固定次幂。记 $I=(x,qx]\cap\mathbb Z$，每个斜坡项满足

$$
\sum_{n<m\in I}c(n)c(m)(m-n-r)_+
=\sum_{j\in\mathbb Z}\left(\sum_{n\in I,\ n\le j}c(n)\right)
\left(\sum_{m\in I,\ m>j+r}c(m)\right)\qquad(r\in\mathbb Z_{\ge0}).
$$

当 $h\ge1$ 时，至多 $O(h)$ 个切分产生非零贡献。两因子都由从 $\lfloor x\rfloor+1$ 开始、长度 $O(h)$ 的块内最大中心化和控制。用平移后的最大方差对其平方积分，除以 $X^3$ 前，斜坡项至多为 $Xh^2$ 乘对数因子。常数项由整个窗口和的平方与对角平方和给出同一上界。将 $F_X(d)$ 展开为初始常数、初始斜率乘 $d$ 及斜坡 $(d-r)_+$，后者的系数为离散二阶差分。在两个窗口中分别得到 $O(\delta^2L^C)$。当 $h<1$ 时直接计数给出 $O(\delta X^{-1}L^C)$。经精确步长权重平均，贡献至多为对数的固定次幂。这一估计适用于端点二重和：当已归组的端点系数含有上述 $F_X(m-n)$ 时，可扣去这一项。对四个互异的指标按端点 $n,m$ 归组，内层还要对满足间距限制的 $n<u<v<m$ 求和，带标号时因子为 $24\sum c(u)c(v)$。若在归组前从四元核中减去跨度项，带此内点因子的四元估计仍是开放问题。

### Montgomery 低频带仍允许三个素数轴的高频聚集 {#ou-three-clock-infinite-small-alpha-obstruction}

输入临界线定理和经典 Montgomery 定理，可以构造同一条由互异单位质量纵标组成的递增序列。它保留尖计数、带符号的全低向量频带和 $|v|/L<1$ 内任一固定紧带上的 Montgomery 渐近式。在每个充分大的二进截高，三根素数轴都满足 $c_w\gg w(L/D)^{3/4}$，对 $T^{-1/2}\le w\le1$ 一致。它与所需尺度 $wL/D$ 的比值趋于无穷。实际 ζ 零点的高频三点判据仍待估计。

**各截高共用一个加权测度。** 在 $I_r=(X,2X]$、$X=2^r$ 上，令 $L_r=\log X$，$D_r=L_r^{1/(1-2\epsilon)}$，$\eta_r=(L_r/D_r)^{1/4}$，$M_r=N_\zeta(2X)-N_\zeta(X)$。将区间里的实际零点测度乘以 $1-3\eta_r$，再以系数 $\eta_r$ 加入三个各有质量 $M_r$ 的格点测度。在 $p_j$ 轴取 $a_j=\log p_j$、$b=a_j\lceil16L_r/a_j\rceil$、格距 $\Delta=2\pi/b$。每个完整格取一点 $X+(m+\theta)\Delta$，同一网格共用偏移 $0<\theta<1$。点权正比于该高度的 $\Delta(\rho+g)$，其中 $\rho$ 为平滑密度，且
$$
g(t)=-\frac1\pi\sum_j a_j\sum_{m\ge1}p_j^{-m/2}\cos(ma_jt).
$$
从充分大的固定高度开始替换，点权为正。由单调性，$\rho$ 的矩形求和在任意前缀上与积分相差 $O(1)$。对 $g$ 将 $ma_j\le4L_r$ 的项作几何求和，其分母与 $\Delta ma_j$ 同阶。其余项用绝对衰减控制。归一化前的质量与平滑区间质量相差 $O(1)$，归一化因子为 $1+O(X^{-1})$，在前缀上增添 $O(L_r)$ 误差。每个整段仍有质量 $M_r$，故尖计数为 $M(t)+O(\log(2+t))$。每个格点测度在高度 $T$ 以下任意长度 $2/L$ 的区间中只有 $O(1)$ 质量。实际零点之间的近间距对数由 Montgomery 界为 $O(N)$，含格点因子的配对和也由局部质量界得出相同上界。

**受限频带的配对型。** 在截高 $T$ 以 $N=N_\zeta(T)$ 归一化傅里叶平方范数，频率权为 $e^{-2|u-v|}$。固定 $0<a<1$ 和 $\max(a,3/4)<\beta<1$，取 $|v|\le aL$。起点低于 $T^\beta$ 的各段总质量为 $O(T^\beta L)$。单位区间质量为 $O(L)$，故配对核 $4/(4+d^2)$ 的绝对行和为 $O(L)$。早期差值的平方范数于是为 $O(T^{\beta-1}L)$。在每个较晚段及末段前缀，实际零点项是两个尖前缀之差。此时 $|v|/\log X\le a/\beta<1$，Montgomery 界给出范数上界
$$
C\sqrt{XL_r/N}\sqrt{Le^{-2|v|}+1}.
$$
每个后期格点测度也满足此界。在 $|u|\le L$，平滑项振幅为 $O(\min(XL_r,L_r/|u|))$。在 $|u|\le1$，归一化振幅平方的积分为 $O(XL_r^2/N)$，卷积再乘 $O(e^{-2|v|})$。在 $1\le|u|\le L$，归一化平滑振幅的平方为 $O(L_r^2/N)$。当 $ma_j\le4L_r$，每个带符号项的振幅除了系数外受 $O(\min(X,|u\pm ma_j|^{-1}))$ 控制。其未归一化平方积分为 $O(X)$，所有系数绝对可和，高阶尾项的振幅为 $O(1)$。中心为 $z$ 的单位频率区间上，归一化振幅平方的积分至多为 $z$ 处指数配对型的 $e$ 倍，由行和界得 $O(XL_r^2/N)$。在 $|u|>L$ 按这些单位区间求和，额外得到 $O(e^{-2(1-a)L})$。于是得到所列范数界。各二进段的 $\sqrt{XL_r/N}$ 之和有界，后期段的 $\eta_r$ 一致趋零。和实际前缀的差值范数为 $o(1)\sqrt{Le^{-2|v|}+1}$。平方后可在每个固定紧带上保留 $Le^{-2|v|}(1+o(1))+|v|/L+o(1)$。

**带符号低频矩与高频中心。** 对 $0<v=k\cdot a\le L$，可在任意较早截高 $Y\le T$ 使用尖陆道公式。公式中的 $x=e^v>1$ 与 $Y\ge2$ 相互独立，计入恰在 $Y$ 的纵标。由 RH 除以 $\sqrt{x}$ 后，在多对数规模的系数盒上余项一致为 $O(\sqrt T L^C)$，主项仅保留最近的素数幂 $q$。若 $q\le L^K$ 且 $q\ne e^v$，对固定素数的对数和额外的整数 $q$ 使用线性形式下界，得 $|v-\log q|\ge\exp(-O_K((\log L)^2))$。若 $q>L^K$，由 $q$ 与 $e^v$ 同阶，归一化后的保留项为 $O(TL^{1-K/2})$。任取充分大的 $K$，对较早截高一致地得到小于 $T$ 乘任意固定负次 $L$ 幂的总误差。精确共振时，纯轴主项为 $-Y a_j p_j^{-|k_j|/2}/(2\pi)$。后期格点段按单位高度给出同一个主项，非共振余项为 $L$ 的固定幂。取掉 $O(T^{3/4})$ 以下的高度只损失 $O(T^{3/4}L)$ 振幅。求和后除以 $N$，带符号低频矩仍保持原误差阶。 [尖陆道公式](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff)

逐段选择偏移。在截高 $2X$，第 $j$ 轴的谐波 $v=lb$ 从本轴格点得到振幅 $M_r e^{ivX}e^{2\pi i l\theta}$。固定另两个偏移后，其余振幅固定。任意半径为 $d\eta_rM_r$ 的圆盘在半径为 $\eta_rM_r$ 的圆上至多截出 $O(d)$ 比例的弧。取小的固定 $d$，求平均后对三轴取并集界，得同一组三个偏移，使每轴至少一半所选谐波的振幅 $\ge d\eta_rM_r$。此截高上每轴有 $\gg n/L$ 个所选谐波。后续各段对这一截高的选择和振幅都没有影响。

**整数采样。** 在每段把原子标签按高度排列，实际零点的重数分作不同标签，在累计质量轴上以连续小区间表示。按整数质量 $q=\lceil\eta_r^{-1/2}\rceil$ 分块，最后一块可为更小的整数。在每一块独立抽取一个均匀偏移，以平移的整数格对质量坐标逐点采样。完整块的计数精确，任一前缀的计数变化至多一。记完整块的中心化有符号误差为 $\xi_b$，则一整段内 $\mathbb E\|\xi_b\|_{\rm TV}^2$ 的和为 $O((\eta_r q+q^{-1})M_r+1)$。整块内每个完整实际标签的质量为 $1-3\eta_r$，取整绝对误差的期望是 $O(\eta_r)$。完整格点标签在整段内总质量为 $3\eta_rM_r$。各类绝对误差都可乘块内确定上界 $2q$ 来控制平方。每块两端至多切到两个标签，平方代价为 $O(1)$。若截高切入一个未满块，先从集中估计中剔除它，付出 $O(q)$ 的总变差代价。

完整块的误差独立且中心化，故归一化指数平方范数的期望为 $o(1)$。改变一块大小为 $q_b$ 的偏移，由相同配对行和界知归一化二次型变化 $O(q_b L/N)$。设截高以下最大块长为 $q_R$，各平方变动之和为 $O(q_R L^2/N)$。用有界差分不等式在偏差 $T^{-1/4}$ 上控制 $O(L)$ 个整数频率中心与一个二进区间内 $O(TL)$ 个候选前缀，失败概率可和。相距至多一的频率中心的指数核只差固定倍数。对带符号矩和所选谐波，用 Hoeffding 不等式在偏差 $T^{3/4}$ 上同时控制所有前缀及多对数规模的频率清单，失败概率也可和。故存在一个实现最终同时满足各项估计。再在各自原段内将相等高度分开，每点位移至多 $(1+t)^{-10}$。位移绝对和有限，任一大截高至多有 $O(L)$ 个节点穿越，故振幅误差为 $O(|u|+L)$，受限频带的归一化误差范数趋零。按 $1/L$ 分箱并对相邻箱用 Cauchy–Schwarz，近间距对数界仍成立。低于 $\sqrt T$ 的点由单位区间计数最多贡献 $O(\sqrt T L^2)$ 对，其余点的扰动为 $O(T^{-5})$。

在二进截高，取整和位移后，所选谐波仍有 $\gg\eta_r N$ 的振幅。由 $|A_T'|\le TN$，在各中心距 $c\eta_r/T$ 范围内保持此阶。每个窗在三点型中贡献 $\gg w\eta_r^3N/T$。对 $\gg n/L$ 个中心取平均得到 $c_w\gg w\eta_r^3$，同一条无限序列同时适用于三根素数轴。
