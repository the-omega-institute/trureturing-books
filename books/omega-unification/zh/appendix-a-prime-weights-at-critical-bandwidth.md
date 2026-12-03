# 临界谱带宽上的素数幂权重

这项实验检验截断的零点纵标表如何改变素数幂权重的读数。

**开临界带之外的一个素数幂权重。** 设 $L_2(z)=\zeta(z)(1-2^{-z})$ 为模 $2$ 的主特征 $L$ 函数。附加因子在开临界带内处处非零，所以两套零点连重数也相同。经典黎曼猜想的冻结定理给出这些共同零点的形式 $\rho=1/2+i\gamma$。因此两源在相同滞后和相同谱宽 $\eta>0$ 下，给出同一归一化的中心泊松读数。[经典黎曼猜想的冻结定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [正滞后的显式公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`MODEL` 取 $p_0=(4+2i+2j+k)/5$、$p_1=ip_0i^*$、$p_2=kp_0k^*=jp_1j^*$。从 $p_0$ 到 $p_2$ 可走直达短弧，也可经 $p_1$ 走两条正交短弧。固定 $u=(1+i+j+k)/2$，以 $G(q)=uqu^*$ 的 Hopf 向量 $G(q)kG(q)^*$ 在 $k$ 轴及其正交补上的平方投影作为记忆读数。两路都以 $p_2$ 为终点，读数都是 $(9/25,16/25)$。两路取相同的恒定速度，另行选定共同的仿射时长标定，使直达窗心为 $\log 8$，折路窗心为 $\log 6$。 [原生半转的直折三角形](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-direct-broken-frame-alias)

令 $\ell=\log2$、$d=\ell/64$，用 $g_c(s)=e^{s/2}\max(1-|s-c|/d,0)$ 读取素数幂测度，再除以 $\ell$。直达窗只含 $8=2^3$，折路窗没有素数幂。删去 $2$ 的欧拉因子后，保留读数在两路都为零。若能另取边界项，就把 $\widehat g_c(w)=\int g_c(s)e^{iws}\,ds$ 在复中心坐标 $w=2\pi n/\ell+i/2$ 上求和并除以 $\ell$。周期化 $e^{-s/2}g_c(s)$ 后在 $s=0$ 处取 Fourier 级数，直达窗的边界项为 $1$，折路窗为 $0$。直达窗若只代入实纵标，会把这项多乘 $\sqrt8$。

若制备以固定比例 $t$ 取 $\zeta$，其余取 $L_2$，并能分别取得保留项与边界项的归一化均值，则直达读成 $(t,1-t)$，折路读成 $(0,0)$。对给定的 $t$，逐项绝对误差小于 $\max(t,1-t)/2$ 时，两路可分。在所有混合比例中，最小的容限是 $1/4$。取 $t=1/2$ 并让误差达到 $1/4$，两路就都能报出 $(1/4,1/4)$。两项之和可由共同的全谱与极点、Gamma 背景求得，只保留路线差别。边界项仅保留 $|n|\le128$ 时，两路的总分仍至少相差 $0.94993934$。 [边界项推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7300724382)

接下来在同一个零点谱上设高度上限。在中心 $u$、半宽 $a$ 的带符号零点泊松谱上，三门反转对比是 $\sum_{k=0}^{6} b_k\mathbb E\cos(kt\gamma)$，其中 $16(b_0,\ldots,b_6)=(3,-9,9,-4,3,-3,1)$。前文已求得全谱在小增益下的首项 $At(3/32)\log(65536/28125)$。以下追踪截断丢失的质量。

`ARGUED` 为在小相位增益下读出正的全谱信号，仪器需要多宽的零点带宽？取 $t=\pi h/3>0$、$L=\log(1/t)$，按 $|\gamma|\le H$ 接受标签并将读数重新归一化，记截断对比为 $\Delta_{u,H}(h)$。保持中心 $u$ 与宽度 $a$ 固定。若 $tH/L\to c\in(0,\infty)$，则

$$
\lim_{t\downarrow0}\frac{\Delta_{u,H}(h)}{At}
=\frac{3}{32}\log(65536/28125)-\frac{3}{16\pi c},
\qquad A=a/Z_a(u).
$$

因此当 $c>2/(\pi\log(65536/28125))$ 时，截断谱最终读出正差；当 $0<c<2/(\pi\log(65536/28125))$ 时读出负差。相位带宽 $tH$ 在这个判别尺度上按对数增长。

为计算未接受的贡献，把正负纵标配对。归一化的成对核权为 $2A/\gamma^2+O(\gamma^{-4})$。由正纵标计数公式 $N(x)=x(\log(x/(2\pi))-1)/(2\pi)+O(\log x)$，非振荡尾质量的首项为 $A(\log(H/(2\pi))+1)/(\pi H)$，误差为 $O(\log H/H^2)$。门序对比的常数谐波 $b_0=3/16$ 乘上此质量，就给出公式中的第二项。对每个 $1\le k\le6$，沿平滑密度积分余弦 $\cos(ktx)$ 并分部积分，得界 $O(\log H/(tH^2))$。把计数误差作 Stieltjes 分部积分，边界与导数项合计至多为 $O(\log H/H^2+t\log H/H)$。在所给尺度下两类误差都是 $o(t)$，核权余项也只有 $O(\log H/H^3)$。从前述全谱对比扣去这段尾部，接受质量趋于一，故再次归一化保持所示极限。在临界常数处，该极限为零，单靠这个首项无法判别读数符号。

`ARGUED` 在临界带宽上还要多保留多少零点？沿用 $L=\log(1/t)$，置 $b_0=3/16$、$C=(3/32)\log(65536/28125)$ 与 $c_*=b_0/(\pi C)$。令相位上限 $T=tH=c_*(L+\eta\log L+s)$，其中 $\eta,s$ 固定。记 $W(T)=\sum_{k=1}^6 b_k\sin(kT)/k$。则

$$
\frac{L\Delta_{u,H}(h)}{At}
=C[(\eta-1)\log L+s-1-\log(c_*/(2\pi))]
+\frac{W(T)}{\pi c_*^2}+o(1).
$$

因此直接取 $T=c_*L$ 时，截断读数最终仍为负；若 $\eta>1$ 则最终为正。在 $\eta=1$、$s=1+\log(c_*/(2\pi))$ 的更细尺度，符号随带边相位改变。事实上 $W(\pi/2)=-31/60$、$W(3\pi/2)=31/60$。因为 $T$ 随充分大的 $L$ 连续严格递增且无界，可以选取两列趋零增益，使截断读数分别保持这两个符号。

为核对边缘相位，对每个非零谐波的平滑尾部再作一次分部积分。写 $f(x)=\log(x/(2\pi))/x^2$，则 $\int_H^\infty f(x)\cos(ktx)\,dx$ 的首项为 $-f(H)\sin(kT)/(kt)$。余项由常数乘以 $\log H/(t^2H^3)$ 控制，因为 $f'$ 最终单调且趋于零。除以 $t$ 后该余项为 $O(L^{-2})$，前述零点计数误差及全谱小相位余项在这个归一化后都是 $o(1/L)$。未归一化的接受读数除以 $At$，因而等于

$$
C-\frac{b_0}{\pi}\frac{L+\log T-\log(2\pi)+1}{T}
+\frac{L+\log T-\log(2\pi)}{\pi T^2}W(T)+o(1/L).
$$

上式按原谱的单位总质量计算。截断损失的质量为 $O(t)$，恢复条件归一化只改变高阶余项。

<a id="ou-shared-prime-power-unordered-ports"></a>

**共用素数幂时钟下的无序端口（`MODEL / ARGUED / CERT`）。** 取足够窄的偶窗，逐个隔离 $n=p^k$，其中 $p=2,3,5,7$、$k=1,2$。将两个在这四个素数处均不分歧的本原狄利克雷因子的完备显式公式相加，扣除已知背景，并另给精确的局部行列式。$\zeta$ 与狄利克雷因子的临界线依据分别见 [@thm-ou-ch03-imported-rh]。记局部特征值为 $a,b$，归一化的偶窗余量为 $B_k=\operatorname{Re}(a^k+b^k)$。行列式 $ab$ 给出 $|a+b|^2=2B_1^2-B_2-2\operatorname{Re}(ab)$。因 $|a^2+b^2|^2=(|a+b|^2-2)^2$，每个素数至少有一个正增益地址。各地址取增益 $G=(\log p)^2p^{-k}|a^k+b^k|^2$。沿用等长腰面路线，取一转路线的第二个镜像折角，以 $\beta$ 记终端指针夹角。仪器在各地址给出共用相位 $x=\phi+\tau\log n$。当 $G>0$ 时，将 $x$ 和 $x-\beta$ 代入无序读数 $\{G\cos^2 x,G\sin^2 x\}$，两路读数相同当且仅当 $2x-\beta$ 是 $\pi/2$ 的整数倍。[腰面输运](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

取 $\tau=\gamma_1$ 为 $\zeta$ 的首个正纵标 [@ex-ou-first-two-ordinates-prime-certificate]。来自不同素数的 24 对地址中，$2\gamma_1\log(n/m)$ 与 $(\pi/2)\mathbb Z$ 的距离都大于 $0.024960$ 弧度。每条候选记录可被替换一个整素数组，两条记录的替换位置可以不同。余下仍有两个不同素数的正增益组，共用的 $\phi$ 无法使两组同时失去分辨力。再看一个碰撞例子。用 $\zeta$ 与模 $677$ 的本原二次特征，四个素数都是非平方剩余，这组地址中只有 $4,9,25,49$ 的增益为正。上限为 $48$ 时，比较中去掉 $2,3$ 两组后只剩 $25$，取 $\phi=\beta/2-\tau\log25$ 即可使读数相同。上限为 $49$ 时，若允许连续调钟，取 $\tau=\pi/(8\log(7/5))$，仍令 $\phi=\beta/2-\tau\log25$，则 $25,49$ 两处的两路读数分别相同。若允许两路各自拟合原点，其中一路把原点平移 $\beta$，即可使所有读数重合。[推导与区间证书](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7359668134)

<a id="ou-two-clock-jensen-cutoff-proof"></a>

**混合两种速率的谱读数时，保留多高的零点才能判断与平均速率读数的差？** `MODEL` 两段等时且共用一个速率标尺，速率按等概率取 $(0,1)$ 或 $(1,0)$。抽取其中一段，把该段的速率乘以同一探测延迟 $t>0$，得到参数 $0$ 或 $t$，并读取一次谱响应。另一次实验以两段的平均速率 $1/2$ 读取 $t/2$。固定谱宽 $\eta>0$，成对零点的原始响应为 $Y_H(s)=2\sum_{0<\gamma\le H}\cos(s\gamma)/(\eta^2+\gamma^2)$，按重数计正高度。两实验的期望读差为 $\Delta_H(t)=(Y_H(0)+Y_H(t))/2-Y_H(t/2)$。若用单个相干钟累计整个总延迟 $t$，两种顺序的终点读数均为 $Y_H(t/2)$。当截尾至少保留一个正高度时，按保留质量归一化等于把两实验读数同除以 $Y_H(0)>0$。

`ARGUED` 令 $L=\log(1/t)$，精确取 $H=\kappa L/t$，其中 $\kappa>0$ 固定。当 $t\downarrow0$ 时，
$$
\frac{\Delta_H(t)}{t}=\frac{\log 2}{4}-\frac{1}{2\pi\kappa}
-\frac{\log L}{2\pi\kappa L}+O_{\eta,\kappa}(L^{-1}).
$$
因此在 $\kappa>2/(\pi\log 2)$ 时最终为正，在 $0<\kappa\le 2/(\pi\log 2)$ 时最终为负。等号处的符号使用了给定的精确截高。若只知 $Ht/L\to\kappa$，仍有上述前两项给出的极限。

先看全谱 $Y=Y_\infty$。[宽度一的零延迟展开](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)给出 $Y(s)=Y(0)+s\log(s)/2+B s+O(s^2)$。改变固定宽度只使每个系数改变 $O_\eta(\gamma^{-4})$，改变量的二阶导数级数绝对一致收敛，故此展开仍成立。代入 $t,t/2$，线性项相消，得到 $\Delta_\infty(t)=t\log(2)/4+O_\eta(t^2)$。

记 $R_H(s)=Y(s)-Y_H(s)$。将计重公式 $N(x)=x(\log(x/(2\pi))-1)/(2\pi)+O(\log x)$ 用于 $(H,\infty)$，得到 $R_H(0)=(\log(H/(2\pi))+1)/(\pi H)+O_\eta(\log H/H^2)$。在 $s=t$ 和 $s=t/2$ 两处都可使用[本附录的截尾估计](appendix-a-window-cutoffs-and-path-memory.md#ou-app-window-tail)。对光滑主密度的余弦积分分部一次，得 $O(\log H/(sH^2))$。对计数余项作斯蒂尔切斯分部，边界项与权重导数共为 $O_\eta(\log H/H^2+s\log H/H)$。所以两个振荡尾项各为 $O_{\eta,\kappa}(t/L)$。将 $(R_H(0)+R_H(t))/2-R_H(t/2)$ 从全谱差中扣去，并用 $\log H=L+\log L+\log\kappa$，即得该式。这个阈值可检验上述制备与谱读数的组合，将读数解释为固有时还需另行标定。

同样的尾部估计还可用于转角处的时钟投影。

**转角投影的算例（模型内算例，ARGUED）。** 取门 $143$ 的直达路线 $1\to-j$ 与连续两次门 $210$ 的折路 $1\to k\to-j$，沿用等到达事件、等固有时的速度安排。另带一台与旋量运动独立的相干钟，假定其相位与固有时成正比。由冻结的经典黎曼猜想定理 [@thm-ou-ch03-imported-rh]，非平凡零点的实部为 $1/2$。本实验对每个正零点高度 $\gamma\le\Gamma$ 的正负两侧模各赋权 $m_\gamma/(2Z_\Gamma\gamma^2)$，其中 $m_\gamma$ 为解析重数，$Z_\Gamma=\sum_{0<\gamma\le\Gamma}m_\gamma/\gamma^2$。直达路线在终点投影到初态所在的直线，折路在转角和终点各做一次同样的投影，且投影不改变预定运动。[经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [门与速度安排](ch03-s04-poisson-preparations-and-clock-readouts.md)

记 $F_\Gamma(t)=Z_\Gamma^{-1}\sum_{0<\gamma\le\Gamma}m_\gamma\cos(\gamma t)/\gamma^2$，其中 $t$ 为总相位时间。折路每段用一半固有时，两种未归一化返回振幅分别为 $F_\Gamma(t)$ 和 $F_\Gamma(t/2)^2$。若制备仅保留一对共轭零点，并以 $14.134724\le\gamma\le14.134726$ 为输入，则在 $t=0.01$ 时直达减折路的振幅差为 $-\sin^2(\gamma t/2)$，介于 $-0.0050$ 与 $-0.0049$ 之间。任意固定非空截断在充分短时也给出负差。

令 $D_\Gamma(t)=F_\Gamma(t)-F_\Gamma(t/2)^2$，$Z=\lim_{\Gamma\to\infty}Z_\Gamma$。全谱在短时给出相反的差 $D_\infty(t)\sim t\log2/(4Z)$。若 $\Gamma t/L\to\lambda>0$，则 $ZD_\Gamma(t)/t\to(\log2)/4-1/(2\pi\lambda)$。因此等长两段的首项判别阈值为 $\lambda_*=2/(\pi\log2)\approx0.91845$。这里尾部估计使用谐波 $1-2\cos(v/2)+\cos v$，而两个单段亏损的乘积只贡献 $O(t^2L^2)$。在 $\Gamma t=\lambda_*(L+\kappa\log L+O(1))$ 的尺度上，固定 $\kappa\ne1$ 时最终符号与 $\kappa-1$ 相同。短时的两个返回振幅均为正，以所有初始试验为分母计算两路通过全部投影的概率，平方后差值的符号不变。下面的实验在每次试验中固定两次测量的时刻，改换带符号模的配对，考察连续投影能读出什么。[推导与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7298714079)

<a id="ex-ou-waist-frequency-sign-pairing"></a>

**等长腰面路线上的两次等概率读数（模型内算例，ARGUED）。** 在圆腰面上取 $x=\sin(\pi/8)$、$y=\cos(\pi/8)$、$A=yi+xk$、$D=yj+xk$。沿大圆走 $A\to k\to D$ 或 $A\to i\to j\to D$，分别转一次和两次直角，角长均为 $3\pi/4$。在静态乘积时空中，两路同时出发，以相同的恒定亚光速行进，便在同一事件到达，经历相等的固有时。两路平行输运同一初始指针 $j$，得到正交的抵达方向 $xj-yk$ 和 $-i$。用同一个等距标定将它们分别编码为四模时钟的 $e_1^+$ 和 $e_2^+$。由经典黎曼猜想定理 [@thm-ou-ch03-imported-rh]，两对共轭零点为 $1/2\pm\mathrm i\gamma_j$，其中 $\gamma_1,\gamma_2$ 为最小的两个互异正纵坐标。时钟在相位时延 $h$ 内让 $e_j^\pm$ 乘上 $e^{\pm\mathrm i\gamma_j h}$，两路将固有时换算为相位时间的比例相同。[腰面输运](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [零点纵坐标表值](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-native-real-echo-blind-order)

将 $e_j^+$ 与 $e_{\pi(j)}^-$ 配对，以和、差方向 $(e_j^+\pm e_{\pi(j)}^-)/\sqrt2$ 对应探测器的两个结果。连续做两次同样的理想投影测量，中间让时钟自由演化相位时间 $h$。保留同一次试验的两个符号，舍去高度和频率正负标签。第一次测量把初始正频率模投影到配对两模的叠加态。第二次测量时，它们的相对相位给出同号概率 $(1+\cos((\gamma_j+\gamma_{\pi(j)})h))/2$。单看任何一次测量，两个符号各占一半。自由演化保持正频率平面，两个单次测量效应在这个平面上都是恒等算子的一半。若用同样的固定效应在平面内连续测量，两次符号的四种组合等概率。交叉调换负频率伙伴后，两路都读到频率 $\gamma_1+\gamma_2$，故在任一共用时延下都给出相同的联合分布。在 $h=1/20$ 时，这个共同分布与均匀分布的总变差距离约为 $0.09298$。

`CERT` 采用同高度配对，名义时延 $h_0=1/20$ 时，两路的同号概率相差约 $0.33171$。同号与异号各自等分为两种有序记录，所以只留同号判定位就保留了全部总变差距离。若两路的时延各自偏离名义值至多 $0.001$，且时延的选取与第一次测量的符号无关，距离仍大于 $0.29938$。余弦在所用的相位范围严格递减，两个相位区间最早在 $2\gamma_1(h_0+\varepsilon)=2\gamma_2(h_0-\varepsilon)$ 时相接。因此首次容许两路分布重合的时延误差半径为 $h_0(\gamma_2-\gamma_1)/(\gamma_2+\gamma_1)\approx0.00979515$。在时延误差半径为 $0.001$ 时，每路同号概率的报告绝对误差达到最小概率差的一半时首次容许共用报告，约为 $0.14969017$。[推导与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7346198927)

**共用起点的两次保真度读数（模型内算例）。** 在折路到达转角的同一个坐标时刻比较两路的前缀。以一段弧长除以光速为时间单位，直达路仍在等待，两路此时的固有时依次为 $5/3$ 和 $4/3$。令相干钟的相位时间随固有时按 $3q/5$ 的比例增长，得到时延 $q$ 和 $4q/5$。从同一全谱初态分别制备出发态和两个前缀态，每个带符号模的权重为 $m_\gamma/(2Z\gamma^2)$。在 $|\gamma|\le 12/(5q)$ 内选一个正交投影，两对状态共用它。要求三种制备各有至少一半的接受概率，读数为每对两次都接受后归一化态的平方重叠。

设 $a_1=1$、$a_2=4/5$。从各带内前缀态扣除沿带内出发态的分量，再除以对应全谱缺差（$1$ 减平方重叠）的平方根。在零点计数公式中令 $u=q\gamma$，截取频带后得到 $0\le u\le12/5$ 的积分。全谱归一化使用 $1-\cos(a_i u)$ 的权重，其除以 $u^2$ 后在零点附近有界、在无穷远可积。由此两条余量的归一化 Gram 矩阵随 $q\downarrow0$ 趋于 $B$。若令 $f_i(u)=(e^{ia_i u}-1)/(u\sqrt{a_i})$，则 $B_{ij}=\pi^{-1}\int_0^{12/5}\Re(\overline{f_i(u)}f_j(u))\,du$。分部积分可用 $J(s)=s\operatorname{Si}(sR)-(1-\cos(sR))/R$、$R=12/5$ 计算各元，$B_{ij}=[J(a_i)+J(a_j)-J(|a_i-a_j|)]/(\pi\sqrt{a_i a_j})$，其中 $\operatorname{Si}(v)=\int_0^v(\sin u)/u\,du$。区间复算给出 $B_{12}\simeq0.59637448$，两个对角元约为 $0.65481$ 和 $0.55298$，各自超过 $1/2$，所以分别标定时各对都能精确保留。共用投影还须控制余量的线性组合。记第 $i$ 个前缀的接受概率为 $r_i$。完全保真时，投影后去掉所接受起点的方向，归一化余量的范数平方就是 $r_i$。由于两个输入前缀都趋近出发态，二者的接受概率之差趋于零。输出端的归一化余量范数均至少为 $1/\sqrt{2}$，两者的范数之差趋于零，因而第一条乘 $3$ 减第二条乘 $4$ 的范数平方下极限至少为 $1/2$。正交投影与去除出发方向的操作都不放大范数，而带内同一组合的极限平方范数小于 $0.428$，故共用投影无法同时精确保留两项。

`ARGUED` 现在求最优通过率，允许它低于前例要求的 $1/2$。固定 $R>0$ 和两个相异的正时延比例，取频带 $|\gamma|\le R/q$，把前述积分的上限换为 $R$ 来定义 $B$。允许对每个 $q$、指定的频带与时延重新标定同一个正交投影。以起点和两个前缀中最低的通过率衡量这次标定。记 $B$ 的对角元为 $x,y$，交叉项的模为 $h$，且 $m=\min(x,y)$。在 $q\downarrow0$ 时，秩至多二的投影精确保留两项保真度的最优通过率趋于 $\rho_2=(xy-h^2)/(x+y-2h)$。秩至多三时，若 $h\le m$，极限是 $m$，否则仍是 $\rho_2$。为看出维数的作用，取通过率收敛的子列。三个输入态彼此趋近，因此通过率有共同极限 $r$，两个归一化输出余量的极限 Gram 矩阵 $C$ 的对角元同为 $r$，且 $0\preceq C\preceq B$。扣除起点所占的一维后，秩二要求两个余量共线，故 $|C_{12}|=r$。秩三容许 $0\le |C_{12}|\le r$。把相位对齐 $B_{12}$ 后，$B-C$ 的行列式条件分别为 $(h-r)^2\le(x-r)(y-r)$ 与 $\max(0,h-r)^2\le(x-r)(y-r)$。结合 $r\le m$ 即得两种上界。将最优 $C$ 略微缩小以留出余量，再按实际全谱缺差调整两条余量的长度，就得到精确保真的压缩映射，可利用带内的空余维数实现为正交投影。更高秩亦受上述秩三界约束。取本例的时延比例，$R=12/5$ 时两种极限均约为 $0.42772310$，$R=6$ 时分别约为 $0.87908581$ 和 $0.89118549$。[压缩映射、秩约束与带宽积分](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7320360319) · [多个时延的投影极限](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md#ou-coherent-prefix-many-delays)

回到 $a_1=1$、$a_2=4/5$ 和 $R=12/5$，保留整个频带的谱投影仍能辨路。记 $b(q)=q\log(1/q)/(2Z)$。当 $q$ 充分小时，即使两个时延各偏离至多 $q/20$，且每个平方重叠读数各有至多 $b(q)/100$ 的绝对误差，直达路的报告缺差仍比折路大 $b(q)/16$ 以上。事实上，在归一化时延 $a$ 的这个闭区间上，零点计数渐近式给整带缺差 $b(q)\,2J(a)/\pi+O(q)$，余项一致。由于 $J'(a)=\operatorname{Si}(aR)>0$，噪声前的最差首项差由 $a=19/20,17/20$ 取得，其系数在 $(0.10641304,0.10641306)$ 内。取 $q$ 充分小可把两项余差之和控制在 $b(q)/100$ 内，再扣除两次报告误差便得上述界。两路仍有相同的终点旋量、到达事件和总固有时。[数值系数的区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7320470020) · [联合带宽、误差界与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7307680602)

`ARGUED` 有限谱也可以重新配重以保留指定读数。冻结的经典 RH 定理给出每个非平凡零点的实部为 $1/2$。其纵坐标 $\gamma=\operatorname{Im}\rho$ 按重数计，用 $H(\gamma)=(3\varepsilon/4)\operatorname{sinc}^4(\varepsilon\gamma/4)$ 归一化成概率律 $\mu$，其中 $\varepsilon=1/64$、$\operatorname{sinc} u=\sin(u)/u$，并合并共轭纵坐标。令 $\ell_x=\log 4-\varepsilon/2+x\varepsilon/4$，取 $f_x(\gamma)=\sin(\gamma/2)\sin((\ell_x-1/2)\gamma)$，$x=0,1$。这两个载波的均值各由时延 $\ell_x-1$ 与 $\ell_x$ 的余弦读数给出。 [经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [配对谐波读数](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-paired-harmonic-memory)

用 $S(u)=\sum_\gamma H(\gamma)\cos(u\gamma)$ 表示全谱的余弦读数，则 $\mathbb E f_x=[S(\ell_x-1)-S(\ell_x)]/[2S(0)]$。对这两个均值和总质量作区间线性求解。以数值核对的前四个正纵坐标区间为输入，第 1、2、4 个零点给出正权约 $0.792,0.026,0.182$，第 1、3、4 个给出正权约 $0.734,0.079,0.187$。这三条约束的一个三列行列式非零，故解集是一条仿射直线。两个候选端点各有一个不同的坐标为零，沿直线从任一端点向外延伸，该坐标即为负。因此前四个正零点上的可行概率律恰为两端点之间的线段。线段上每个制备都给出相同的归一化仿射读数 $\mathbb E(c_0+c_1f_0+c_2f_1)$。

`NUM` 两种归一化制备都读取非负函数 $1+f_0f_1$。全谱读数为 $\sum_\gamma H(\gamma)(1+f_0(\gamma)f_1(\gamma))/S(0)$，按重数求和；对已配重的有限概率律 $\nu$，读数为 $\mathbb E_\nu[1+f_0f_1]$。分别减去 $1$ 后，全谱的混合矩在 $0.15627$ 与 $0.15647$ 之间，线段上的混合矩在 $0.04701$ 与 $0.04852$ 之间。用余弦展开计算全谱时，两个一阶矩的素数幂项只来自 $4$，混合矩的素数幂项只来自 $16$。

对两个制备使用相同的高度相关概率 $r=3/4+f_1/4$。每次抽一个高度，以概率 $r$ 让两个公平符号 $\sigma,\tau$ 共用一次抽样，否则独立抽样。给定高度和符号，独立生成均值为 $\sigma\sin(\gamma/2)$ 与 $\tau\sin((\ell_0-1/2)\gamma)$ 的两个 $\pm1$ 读数 $U,V$。乘积 $UV$ 的均值为 $(3/4)\mathbb E f_0+(1/4)\mathbb E(f_0f_1)$。二值读数的总变差等于均值差绝对值的一半，两边的一阶矩又相等。因此全谱与线段上任一制备的乘积分布总变差等于混合矩差的八分之一，均超过 $0.01346$。 [显式公式与数值复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291405279)



返回[截断谱的实验](appendix-a-window-cutoffs-and-path-memory.md#ou-app-window-tail)。
