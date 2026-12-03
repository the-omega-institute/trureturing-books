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

令 $D_\Gamma(t)=F_\Gamma(t)-F_\Gamma(t/2)^2$，$Z=\lim_{\Gamma\to\infty}Z_\Gamma$。全谱在短时给出相反的差 $D_\infty(t)\sim t\log2/(4Z)$。若 $\Gamma t/L\to\lambda>0$，则 $ZD_\Gamma(t)/t\to(\log2)/4-1/(2\pi\lambda)$。因此等长两段的首项判别阈值为 $\lambda_*=2/(\pi\log2)\approx0.91845$。这里尾部估计使用谐波 $1-2\cos(v/2)+\cos v$，而两个单段亏损的乘积只贡献 $O(t^2L^2)$。在 $\Gamma t=\lambda_*(L+\kappa\log L+O(1))$ 的尺度上，固定 $\kappa\ne1$ 时最终符号与 $\kappa-1$ 相同。短时的两个返回振幅均为正。以所有初始试验为分母比较每条路线通过全部投影的概率时，平方后的概率差与对应振幅差同号。以下先比较折路的额外检查时刻，再在每次试验中固定两次测量的时刻，改换带符号模的配对，考察连续投影能读出什么。[推导与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7298714079)

现在把折路的额外检查设在全程的比例 $a$ 处，允许时钟在转角之外检查。两路从同一相干态出发，沿用校准相位和理想投影。每次检查都返回初态所在的直线才计为成功。仅查终点的成功概率是 $F_\Gamma(t)^2$，加查一次则是 $F_\Gamma(at)^2 F_\Gamma((1-a)t)^2$。在充分短的相位时间内，按同一顺序相减，振幅差与概率差同号。

固定 $\Gamma=L/t$，比较加查一次与仅查终点的成功概率。把前者减去后者，以 $t/Z$ 为单位，若在中点加查，差值趋于 $1/\pi-(\log 2)/2\approx-0.02826370$。若在四分之一处加查，差值趋于 $1/\pi-\log 2+(3/8)\log 3\approx0.03714231$。因此在同一截高下，两种检查时刻的效果相反。[检查时刻的推导与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7370271527)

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



## 小频带内的最优正权相位压缩 {#ou-appa-positive-phase-compression-details}

**手工推导。** 令 $\mu$ 为 $[-1,1]$ 上具有无限支撑的偶概率测度。高位 Li–Cayley 零点尾部的极限频率分布给出一例。取 $b>0$，在 $L^2[-1/2,1/2]$ 上用积分核 $\int e^{\mathrm{i}b(x-y)u}\,d\mu(u)$ 定义 $K_{\mu,b}$。用 $K_{\nu,b}$ 近似它，其中 $\nu$ 是 $[-1,1]$ 上至多 $m$ 个节点的非负权概率测度，节点和权重均可随 $b$ 变化。记 $\mu$ 的首一 $m$ 次正交多项式范数平方为 $h_m(\mu)$，记核为 $(x-y)^k$ 的算子为 $H_k$。则

$$
\lim_{b\downarrow0}b^{-2m}\inf_\nu\|K_{\mu,b}-K_{\nu,b}\|_{\rm op}
=\frac{h_m(\mu)}{(2m)!}
\min_{c_1,\ldots,c_{m-1}\in\mathbb R}
\left\|H_{2m}+\sum_{j=1}^{m-1}c_jH_{2j}\right\|_{\rm op}.
$$

$m$ 点 Gauss 规则匹配到 $2m-1$ 阶矩，所以误差为 $O(b^{2m})$。对达到该阶的任意一族，把核展开至 $2m-1$ 阶。连续核若给出零算子就处处为零，所以这个有限和中的 $H_k$ 线性独立，在它们张成空间中取系数对算子范数是有界的。因此每个 $k<2m$ 的矩差为 $O(b^{2m-k})$。至多 $m$ 个原子的概率测度构成弱紧集，任一极限都匹配 $\mu$ 的前 $2m-1$ 阶矩。若节点不足 $m$ 个，其消去的首一节点多项式的平方在 $\mu$ 下有严格正的积分，产生矛盾。恰有 $m$ 个节点时，矩匹配使节点多项式与所有低于 $m$ 次的多项式正交。它的根与相应权重于是给出唯一的 $m$ 点 Gauss 规则。计算该首一多项式平方的积分可知，$2m$ 阶矩差趋于 $h_m(\mu)$。

为证明常数下界，把误差核除以 $b^{2m}$，对有界的放缩系数取子列。最高系数为 $(-1)^m h_m(\mu)/(2m)!$，常数项因质量相同而为零。与时间反射后的算子取平均可消去奇项，且算子范数不增。为取等，在 Gauss 规则附近变动节点与权重。零到 $2m-1$ 阶矩的雅可比可逆。因为权重严格正，若有低于 $2m$ 次的多项式消去所有列，则由 Hermite 插值条件而在 $m$ 个互异节点上均有重零。固定质量后可独立改变其余各矩。以 $b^{2m-2j}$ 阶改变第 $2j$ 阶矩，便能在极限中指定所有低阶偶项。节点仍在区间内部，权重保持正，矩的对称性使这一近似测度保持对称。有限维范数等价也保证极小值存在且严格正。

当 $m=1$ 时，锐常数为 $h_1(\mu)(1/24+1/(8\sqrt5))$。在常数及二次归一 Legendre 多项式组成的偶块中，$H_2$ 的对角条目为 $1/6,0$，非对角项为 $1/\sqrt{180}$。奇块特征值为 $-1/6$。当 $m\ge2$ 时，移动节点可严格减小固定 Gauss 规则的领先常数。$H_{2m}$ 的核在对角线之外为正，取绝对值的二次型不等式给出简单的最大正特征值，正的特征函数，且其模严格超过其余特征值。沿 $-H_{2m-2}$ 微扰，这个最大特征值的一阶导数严格为负。

当 $m=2$ 时，记 $t=1/10+c_1/6$。在 $0,2,4$ 次的偶块中，$H_4+c_1H_2$ 对角为 $(t-1/30,1/30,0)$。位置 $(0,2)$ 和 $(0,4)$ 的非对角项分别为 $(6t+4/35)/\sqrt{180}$、$1/210$，余下一项为零。在 $1,3$ 次的奇块中，对角为 $(-t,0)$，非对角项为 $-1/(10\sqrt{21})$。使范数最小的 $t$ 是下式在 $(0,1/1000)$ 内的唯一根。

$$
264600t^3-34020t^2+1596t-1=0 .
$$

在该点，偶块特征值为 $t$ 和 $\pm\sqrt{1/(1323000t)}$，奇块范数严格较小。偶块的两个极端特征值在根附近均随 $t$ 增加。对负根 $\lambda$，导数符号由 $1+2BB'/(\lambda-1/30)$ 决定，其中 $B=(6t+4/35)/\sqrt{180}$，且此范围 $2BB'<1/30$。正根用同一公式也得正导数。两个范数分支相交时斜率异号，由凸性得到全局最小值。除以 $4!$ 后约为 $0.001437408310$，再乘 $h_2(\mu)$。

**限制到真实零点。** 由 [@thm-ou-ch03-imported-rh]，每个非平凡 $\zeta$ 零点都可写为 $1/2+i\gamma$，其中 $\gamma$ 为实数。对固定整数 $r\ge1$，记 $p=2r-1$。尾律 $\mu_T$ 在每个正零点高度 $\gamma>T$ 对应的两个频率 $u=\pm Ta(\gamma)$ 分别赋与 $(\gamma^2+1/4)^{-r}$ 成正比的相同权重，计重数，其中 $a(t)=2\arctan(1/(2t))$。两种符号一起归一。取 $b=n/T$ 并令 $T\to\infty$、$b\to0$。Riemann–von Mangoldt 公式与 Stieltjes 分部积分给出每个固定 $j$ 的 $\int u^{2j}\,d\mu_T\to p/(p+2j)$。代入光滑计数密度并换元到 $T/t$，未归一偶矩渐近为 $T^{-p}\log T/[\pi(p+2j)]$。奇矩恒为零。极限概率律 $\mu_\infty$ 在 $[-1,1]$ 上的密度为 $(p/2)|u|^{p-1}$，所有固定阶矩 Gram 行列式严格为正。

每个 $T$ 都对当期 $\mu_T$ 的矩做拟合。由矩 Gram 行列式为正、根互异且在区间内部，以及权重的 Vandermonde 公式，$m$ 次 Gauss 多项式及权重收敛到 $\mu_\infty$ 的对应量。极限 Gauss 规则处的矩雅可比中，带权 Hermite 列线性独立。在该点应用逆函数定理，得到一个逆导数有界的共同邻域。因此对所有充分大的 $T$，最优拟合所需的低阶偶矩改动均可一致实现，并保持偶性、正权与内部节点分离。最高阶矩差趋于 $h_m(\mu_\infty)$。对于误差为 $O(b^{2m})$ 的任意序列，取系数的有界性与 $T$ 无关，逼近测度的任一弱极限都必须是 $\mu_\infty$ 的 Gauss 规则。再用同一奇偶反射论证，即得取 $\mu_\infty$ 的上式常数作为下界。两向论证都用当期矩，无需低阶矩的收敛速率。

计数公式保证高处每个足够大的固定长度高度窗至少有一个零点。拟合所得的各非零频率统一远离零和区间端点，所以在同一符号支路均有距离 $O(T^{-1})$ 的实际频率。若 $m=2k$，用这类实际频率替换 $k$ 个正节点，再取对应负节点。调整各对的总权重，使偶矩与连续拟合规则匹配至 $2k-2$ 阶。平方节点的极限互异，Vandermonde 矩阵的逆一致有界，故权重改动为 $O(T^{-1})$ 且仍为正。低于 $d=m$ 的偶矩均相同，奇矩均消失。若 $m=2k+1$，取 $d=m+1$。以单个正实际频率 $u_*$ 替换中央零节点，并令 $0<u_*\le b^{d-1}/T$，这可由零点高度无上界实现。其余节点仍取正负对。包含 $u_*^2$ 的平方节点 Vandermonde 矩阵的逆仍然一致有界，故匹配至 $2k$ 阶偶矩的权重改动仍为 $O(T^{-1})$。未配对中央节点的奇部核由 $b u_*\le b^d/T$ 控制。

在两种情形中，由节点与权重界及 $u^\ell$ 在 $[-1,1]$ 上的导数界，各阶未匹配偶矩的差为 $O((1+\ell)/T)$。从第 $d$ 阶起求和 Taylor 级数，额外算子误差为 $O(b^d/T)$。因此条件 $Tb^{2m-d}\to\infty$ 使额外误差成为 $o(b^{2m})$，取真实零点仍保留连续节点的最优首常数。

返回[截断谱的实验](appendix-a-window-cutoffs-and-path-memory.md#ou-app-window-tail)。

<a id="grouped-prime-power-tail-proof"></a>

**分组带宽与闭端点（`ARGUED`）。** 这里沿用 C.9.7 的 $g, H, X, h, T$ 和全谱公式 $S_\infty=P-C+I$，取 $U=T/32$。 [固定版测试数据](https://github.com/the-omega-institute/trureturing-books/blob/ec641113b65f8428f8901395dd8f69f5c6fd8fb5/books/omega-unification/zh/ch03-s04-s09-s01-prime-jump-calibration.md#jump-signed-prime-power-test-data)

按素数幂的指数拆成 $g=\sum_{r=1}^{12}g_r$。记 $H_r=\widehat g_r$、$A_r=\sum_p|a_{p^r}|$、$P_r=\sum_p\epsilon_p E_{p^r}/r$，所以全谱公式中有 $\sum_r P_r=C$。取 $n_r=279857^r$ 和 $b_r=1/[2(n_r+1)]$。较低的幂次有较宽的对数间隔，可以选较大的 $b_r$。这样高度端的平均核更窄，扩张后的凸起仍避开相邻整数对数。取偶的单位质量核 $K_b(v)=(3b/8\pi)\operatorname{sinc}^4(bv/4)$，其中 $\operatorname{sinc}x=\sin x/x$，在零处取 $1$。其傅里叶变换 $Q_b=\widehat K_b$ 支撑于 $[-b,b]$。$\operatorname{sinc}(bv/4)$ 的变换与 $[-b/4,b/4]$ 的示性函数成正比，其四重卷积的支撑为 $[-b,b]$。对 $\operatorname{sinc}^2 x$ 的三角形变换用 Parseval 等式，得 $\int_{\mathbb R}\operatorname{sinc}^4 x\,dx=2\pi/3$，故 $K_b$ 的质量为 $1$。积分 $\operatorname{sinc}^4 x\le\min(1,|x|^{-4})$ 得

$$
\int |v|K_b(v)\,dv<6/b,\qquad
\int_{|v|\ge w}K_b(v)\,dv\le \frac{64}{\pi(bw)^3}\quad(w>0).
$$

令 $\chi=1_{[-U,U]}$，$M_r=1-\chi*K_{b_r}$。用 $d=1-|x|$ 积分 C.9.7 的 Cauchy 估计中的 $2e\,d^{-2}e^{-1/(4d)}$，得 $\|\phi''\|_1<96$。因此 $t\ne0$ 时有 $|H_r(t)|\le\min(4hA_r,192A_r/(ht^2))$，第一项在零处也适用。以 $V=1/h$ 分拆，$|\gamma|\le V$ 的部分用 $4hA_r N(V)$，$|\gamma|>V$ 时用 $(384A_r/h)\int_V^\infty N(v)v^{-3}\,dv$。由 C.9.7 的全局计数和 $\log V<\log(2U)<161$，得 $\sum_\gamma m_\gamma |H_r(\gamma)|<10^6 A_r$。

为细化近区界，在 $0<x<1$ 上，$|\phi'|$ 的对数导数分子为 $1-3x^4$，分母为 $x(1-x^2)^2$。所以 $|\phi'|$ 是单峰的，且 $\|\phi''\|_1=4\max_{0<x<1}|\phi'(x)|\le32/e<12$。最后一个不等式由 $z=(1-x^2)^{-1}$ 代入 $|\phi'(x)|\le2e z^2e^{-z}$ 得到。若 $|v|\le U/2$ 时某个示性函数发生变化，相应零点必满足 $h|\gamma|\ge125/4$，包括闭端点上的零点。令

$$
H_r(t)=2h\,\widehat{\phi}(ht)\sum_p a_{p^r}\cos\bigl(t\log(p^r)\bigr),
$$

作两次分部积分，得 $|\widehat{\phi}(h\gamma)|\le12/(125/4)^2=192/15625$。与 $\|\phi\|_1\le2$ 相比，近区平移界可乘以 $96/15625$。

以 $M_r$ 替换 $1-\chi$ 的误差，是平移窗误差对核的平均。若 $|v|\le U/2$，$\chi(\gamma)$ 与 $\chi(\gamma-v)$ 只可能在距 $U$ 或 $-U$ 不超过 $|v|$ 的位置不同。这两个闭区间合计至多用 $|v|+2$ 个长度为 $4$ 的闭窗覆盖。从每个长 $2|v|$ 区间的左端开始逐窗覆盖，$v=0$ 时各用一窗。窗中心 $y$ 满足 $U-|v|-2\le |y|\le U+|v|+2$，故 $|y|\ge8$ 且 $|y|+4<2U$。每窗解析重数之和至多为 $(256/41)\log(|y|+4)<1100$。例如 $v>0$ 时，$-U$ 原属闭窗，但 $-U-v$ 已出窗。$v<0$ 时，$U$ 有对称情形。两个闭区间都计入各自端点的全部解析重数。若 $|v|>U/2$，则用全谱绝对和的界。对 $K_{b_r}$ 积分，得两部分误差的上界。 [闭窗重数界](lean:D5/S3/Weil/Mertens/Cryptids/VonMangoldtCount/Integral.sum_analyticOrderNatAt_fourWindow_le_of_riemannHypothesis)

$$
4hA_r\,1100(6/b_r+2)\frac{96}{15625},\qquad
\frac{64\cdot10^6 A_r}{3(b_r U/2)^3}.
$$

傅里叶反演给出 $f_r=g_r-g_r*L_r$，其中 $L_r(u)=Q_{b_r}(u)\sin(Uu)/(\pi u)$，在零处取连续延拓值，且 $\widehat f_r=H_r M_r$。$f_r$ 是实偶光滑紧支测试函数。由 $h+b_r<1/(n_r+1)$，扩张后的凸起仍只在原来的整数对数处被取样，并且 $f_r(0)=0$。在各凸起的中心计算卷积，同一个 Weil 公式给出素数项 $D_rP_r$，其中

$$
D_r=1-\frac{2}{\pi}\int_0^1\phi(x)Q_{b_r}(hx)\frac{\sin(125x/2)}{x}\,dx .
$$

这里 $hU=125/2$。在积分中令 $Q_{b_r}(hx)=1$ 所得的系数记为 $D$。由 $K_{b_r}$ 的一阶绝对矩得 $|Q_{b_r}(u)-1|\le6|u|/b_r$，故素数项的替换误差至多为 $4h|P_r|/b_r$。在支撑 $1<|u|\le\log(n_r+1)$ 上，C.9.7 的极点与无穷处两核的绝对值之和小于 $4\sqrt{n_r+1}$。由 $|Q_{b_r}|\le1$ 和 $b_rU>1$，在 $[-b_r,b_r]$ 上积分 $\min(U,1/|u|)/\pi$，得 $\|L_r\|_1\le(2/\pi)(1+\log(b_rU))<108$。所以第 $r$ 组连续项的绝对值至多为 $4\sqrt{n_r+1}\cdot4hA_r\cdot109$。对每组的 $f_r$ 应用 C.9.7 的冻结 Weil 公式。其傅里叶变换快速衰减，因此零点和与无穷处积分都绝对收敛。合并四类误差，就得到以 $-DC$ 为中心的 $R_U$ 区间。

`CERT` 对同一个测试函数和闭截止，细化后的有理区间为

$$
R_U\in [2731879038729397618745629725385244796,
          2731879038729397618745629725385253362]\times10^{-66}.
$$

区间宽为 $8566\times10^{-66}=8.566\times10^{-63}<10^{-62}$。复算使用 $10^{58}$ 的四次根夹逼尺度、$10^{72}$ 的组权重外舍入尺度，以及 $1{,}200$ 个每板 $36$ 节点的面板。闭窗端点仍计入。

<a id="grouped-prime-power-tail-replay"></a>

**闭窗带符号尾和的有理复算（`CERT`）。** 用 Python 3 运行下列代码。它由固定素数、符号与系数方程重建十二组权重，并验证尾和与闭窗和的外舍入。

复算程序汇总十二组的四类上界，核对总和小于 $6\times10^{-61}$。程序以 $10^{58}$ 的尺度用整数四次幂夹住 $p^{-1/4}$，再用 $1{,}200$ 个面板、每板 $36$ 个对称节点的有理插值计算 $D$ 所需积分。近区平移项带有 $96/15625$ 因子，组权重以 $10^{72}$ 的尺度向外舍入。对 $F(x)=\phi(x)\sin(125x/2)/x$，取 Cauchy 半径 $\min(1-x,48/125)$。由 $\sin(125z/2)/z=\int_0^{125/2}\cos(tz)\,dt$，圆盘中正弦因子的界为 $(125/2)e^{24}$。令 $d=1-x$。当 $d\le48/125$ 时，用凸起的界 $e\,e^{-1/(4d)}$，并在 $1/(4d)=36$ 处得到 $d^{-36}e^{-1/(4d)}$ 的最大值 $(144/e)^{36}$。当 $d>48/125$ 时，Cauchy 界至多为 $(125/2)e^{25}(125/48)^{36}$。两种情形均给出 $|F^{(36)}(x)|/36!<(375/2)144^{36}$。正弦因子的积分式在 $x=0$ 仍成立，凸起在 $x=1$ 平坦延拓。在归一化面板 $[-1,1]$ 上把相反节点成对相乘，$36$ 个节点因子乘积的绝对值至多为 $1$。于是积分插值余项至多为 $(375/2)(144/2400)^{36}$。程序把这一余项加入向外舍入的 Taylor 求值区间。对 $z=x^2/(1-x^2)$，先把指数 $-z$ 缩小 $256$ 倍，再平方八次。若 $z\ge200$，直接用 $0\le e^{-z}<10^{-70}$。正弦与余弦的角先缩小 $64$ 倍，再倍角六次。缩小后的自变量绝对值小于 $1$，交错级数的余项由首个略去的项控制。用 Machin 公式给出 $\pi$ 的有理区间。最后沿用同一素数权和上文 $P,I$ 的界，从全谱区间减去尾和区间。 [固定版测试数据](https://github.com/the-omega-institute/trureturing-books/blob/ec641113b65f8428f8901395dd8f69f5c6fd8fb5/books/omega-unification/zh/ch03-s04-s09-s01-prime-jump-calibration.md#jump-signed-prime-power-test-data)

```python
"""Replay the grouped prime-power certificate at U = T/32 using Python 3."""

from fractions import Fraction as F
from math import factorial, isqrt

PRIMES = (150001, 150011, 160001, 160009, 194483,
          194507, 234259, 234271, 279847, 279857)
SIGNS = (1, -1, -1, 1, 1, -1, -1, 1, 1, -1)
X = 300000**12
H = F(1, 4 * (X + 1))
U = 250 * (X + 1)
SCALE = 10**70


def bracket(value):
    lower = value.numerator // value.denominator
    upper = -(-value.numerator // value.denominator)
    return lower, upper


def coefficients():
    def weight(k, j):
        return sum(F(m, k**m - 1) for m in (8 + j, 12 + j))

    original = [[weight(k, j) for j in range(5)] for k in range(20, 24)]
    rows = [row[:4] + [-row[4]] for row in original]
    for j in range(4):
        pivot = next(i for i in range(j, 4) if rows[i][j])
        rows[j], rows[pivot] = rows[pivot], rows[j]
        rows[j] = [entry / rows[j][j] for entry in rows[j]]
        for i, row in enumerate(rows):
            if i != j:
                rows[i] = [entry - row[j] * value
                           for entry, value in zip(row, rows[j])]
    result = [row[-1] for row in rows] + [F(1)]
    assert all(sum(a * b for a, b in zip(row, result)) == 0 for row in original)
    return result


def prime_groups():
    weights = coefficients()
    root_scale, output_scale = 10**58, 10**72
    lo, hi, absolute, pole = ([0] * 12 for _ in range(4))
    for p, sign in zip(PRIMES, SIGNS):
        s = isqrt(p)
        assert p > 1 and all(p % d for d in range(2, s + 1))
        radicand = p * root_scale**4
        root = isqrt(isqrt(radicand))
        assert root**4 <= radicand < (root + 1)**4
        x_lo, x_hi = F(root_scale, root + 1), F(root_scale, root)
        for i in range(12):
            r = i + 1
            terms = [sorted((c * x_lo**(r * m), c * x_hi**(r * m)))
                     for j, c in enumerate(weights) for m in (8 + j, 12 + j)]
            lower, upper = map(sum, zip(*terms))
            assert 0 < lower <= upper
            p_lo, p_hi = sorted((sign * lower / r, sign * upper / r))
            lo_i, _ = bracket(output_scale * p_lo)
            _, hi_i = bracket(output_scale * p_hi)
            lo[i] += lo_i
            hi[i] += hi_i
            absolute[i] += bracket(output_scale * upper * (s + 1)**r / (22 * r))[1]
            pole[i] += bracket(output_scale * upper * p**r / (22 * r))[1]
    return tuple([F(entry, output_scale) for entry in row]
                 for row in (lo, hi, absolute, pole))


def add(x, y):
    return x[0] + y[0], x[1] + y[1]


def negate(x):
    return -x[1], -x[0]


def multiply(x, y):
    products = [a * b for a in x for b in y]
    return min(products) // SCALE, -(-max(products) // SCALE)


def scale(x, factor):
    a, b = sorted(factor * entry for entry in x)
    return bracket(a)[0], bracket(b)[1]


def fixed(value):
    return bracket(SCALE * value)


def series(x, start, terms, stride):
    # Evaluate the alternating Taylor series on the input interval.
    term = (SCALE, SCALE) if start == 0 else x
    total = term
    power = x if stride == 1 else multiply(x, x)
    for degree in range(start + stride, start + stride * terms, stride):
        divisor = degree if stride == 1 else degree * (degree - 1)
        term = scale(multiply(power, term), F(-1, divisor))
        total = add(total, term)
    # The first omitted term has magnitude below one fixed-point unit.
    return total[0] - 1, total[1] + 1


def integrand(x):
    z = x*x / (1 - x*x)
    if z >= 200:
        return scale((-1, 1), 1 / x)
    exponential = series(fixed(z / 256), 0, 65, 1)
    for _ in range(8):
        exponential = multiply(exponential, exponential)
    angle = fixed(F(125, 128) * x)
    sine = series(angle, 1, 33, 2)
    cosine = series(angle, 0, 33, 2)
    for _ in range(6):
        sine, cosine = (scale(multiply(sine, cosine), 2),
                        add(multiply(cosine, cosine), negate(multiply(sine, sine))))
    return scale(multiply(exponential, sine), 1 / x)


def quadrature():
    order, panels = 36, 1200
    nodes = [F(2*j + 1 - order, order) for j in range(order)]
    weights = []
    for node in nodes:
        # Integrate the Lagrange basis polynomial exactly.
        basis = [F(1)]
        for other in nodes:
            if node != other:
                basis = [-other * a + b
                         for a, b in zip(basis + [F(0)], [F(0)] + basis)]
        integral = sum(2 * basis[i] / (i + 1) for i in range(0, order, 2))
        denominator = sum(a * node**i for i, a in enumerate(basis))
        weights.append(integral / denominator)
    for i in range(order):
        moment = F(2, i + 1) if i % 2 == 0 else F(0)
        assert sum(w * x**i for w, x in zip(weights, nodes)) == moment
    result = (0, 0)
    for i in range(panels):
        for node, weight in zip(nodes, weights):
            x = (2*i + 1 + node) / (2 * panels)
            result = add(result, scale(integrand(x), weight / (2 * panels)))
    remainder = F(375, 2) * F(144, 2 * panels)**order
    return F(result[0], SCALE) - remainder, F(result[1], SCALE) + remainder


def pi_interval():
    def arctangent(k):
        terms = 64
        lower = sum(F((-1)**j, (2*j + 1) * k**(2*j + 1)) for j in range(terms))
        return lower, lower + F(1, (2*terms + 1) * k**(2*terms + 1))

    a, b = arctangent(5), arctangent(239)
    return 16*a[0] - 4*b[1], 16*a[1] - 4*b[0]


def main():
    e_lo = F(1359, 500)
    assert e_lo < sum(F(1, factorial(k)) for k in range(7))
    assert sum(F(1, factorial(k)) for k in range(5)) + F(1, 100) < F(11, 4)
    assert F(11, 4)**11 < min(PRIMES)
    assert 2*U < e_lo**161 and e_lo**200 > SCALE and H*U == F(125, 2)
    assert all(factorial(n) > SCALE for n in (65, 66, 67))

    p_lo, p_hi, absolute, pole = prime_groups()
    # Translation on the near and far regions, prime coefficient, continuous terms.
    errors = [F(0)] * 4
    for r, (lower, upper, mass) in enumerate(zip(p_lo, p_hi, absolute), 1):
        largest = max(PRIMES)**r
        band = F(1, 2 * (largest + 1))
        assert H + band < F(1, largest + 1)
        assert band*U > 1 and U - 4 >= 16 and 3*U + 12 < 4*U
        errors[0] += F(96, 15625) * 4 * H * mass * 1100 * (6 / band + 2)
        errors[1] += F(64, 3) * 10**6 * mass / (band*U/2)**3
        errors[2] += 4 * H * max(abs(lower), abs(upper)) / band
        errors[3] += 4 * (isqrt(largest + 1) + 1) * 4 * H * mass * 109
    limits = (F(5733, 10**64), F(7158, 10**67), F(4343, 10**68), F(2690, 10**80))
    assert all(error < limit for error, limit in zip(errors, limits))
    assert sum(errors) < F(6, 10**61)

    q_lo, q_hi = quadrature()
    pi_lo, pi_hi = pi_interval()
    assert q_lo > 0 and pi_lo > 3
    factor_lo, factor_hi = 1 - 2*q_hi/pi_lo, 1 - 2*q_lo/pi_hi
    assert factor_hi < 0 and sum(p_lo) > 0
    lower = -factor_hi * sum(p_lo) - sum(errors)
    upper = -factor_lo * sum(p_hi) + sum(errors)
    refined_lo = F(2731879038729397618745629725385244796, 10**66)
    refined_hi = F(2731879038729397618745629725385253362, 10**66)
    assert refined_hi - refined_lo == F(8566, 10**66)
    assert refined_lo < lower <= upper < refined_hi
    tail_lo = F(2731879038729397618745629725382, 10**60)
    tail_hi = F(2731879038729397618745629725389, 10**60)
    assert tail_lo < lower <= upper < tail_hi
    continuous = 16 * H * sum(pole) + 8 * H * sum(absolute)
    closed_lo = -sum(p_hi) - continuous - tail_hi
    closed_hi = -sum(p_lo) + continuous - tail_lo
    assert F(-9070752, 10**31) < closed_lo <= closed_hi < F(-9070751, 10**31)
    print("Tail endpoints at scale 10^66:", bracket(lower * 10**66)[0],
          bracket(upper * 10**66)[1])
    print("Closed-window endpoints at scale 10^37:", bracket(closed_lo * 10**37)[0],
          bracket(closed_hi * 10**37)[1])


if __name__ == "__main__":
    main()
```

## 登记高度箱的功率读数与素数 2 附近的相位读数 {#ou-registered-height-four-shutters-details}

**从登记高度箱读取四次功率（算例）。** 直达弧 $e_3\to e_2$ 与折线 $e_3\to e_1\to e_2$ 在极轴及其正交补上的端点投影权重均为 $(0,1)$。独立标定两条路线，分别配上升权重 $w_+(u)=2u$ 与下降权重 $w_-(u)=2(1-u)$。取 $H=2^{64}$。在素数 $2$ 处，$2H$ 与 $5H/2$ 的带符号和之差的主项大于两项余差之和。因此，高于 $2H$ 的第一枚零点纵坐标落在该段内。取它的向上取整值为 $b$，登记高度箱 $(a,b]=(b-5,b]$ 的绝对高度。令 $U=b+1/2$、$L=U-H$、$m=(a+b)/2$、$\alpha=\log 2$、$a_2=\alpha/(2\pi\sqrt2)$。 [素数 $2$ 的尖截断陆道和](appendix-c.md#尖截断的陆道和)

让 $q$ 分别在 $[a-1/2,a]$、$[m-1/4,m+1/4]$、$[b,U]$ 上均匀变化，对含端点的截断 $\mathbf1_{\gamma\le q}$ 取平均，得到三道快门 $G_0,G_1,G_2$。令 $u_\gamma=(\gamma-H)/L$，对正零点纵坐标按解析重数 $m_\gamma$ 计，读取功率
$$
P_{w,k}(z)=\left|-\frac{1}{a_2L}\sum_{H<\gamma\le U}m_\gamma w(u_\gamma)G_k(\gamma)e^{i\alpha\gamma+iz(u_\gamma-1/2)}\right|^2 .
$$

两段快门增量的支撑中心为 $c_1=m-11/8$、$c_2=m+11/8$，半宽均为 $13/8$。对 $j=1,2$，在 $[-2\pi,2\pi]$ 上选 $z_j^*$，使 $C(z_j^*)e^{i\alpha c_j}$ 为实数，其中 $C(z)=\int_0^1 2(1-t)e^{izt}\,dt$。这样一来，每段增量内各零点的实部投影同号，并留有角度余量。若两个失谐绝对值相差小于 $1/4$，将较大的绝对值增大 $1/4$，相等时任选一档。记所得设置为 $z_1,z_2$，令 $D_0=\big||C(z_1)|^2-|C(z_2)|^2\big|$。在第 $j$ 档仅读快门 $j-1,j$，记报告为 $Y_{j,-},Y_{j,+}$。

每种候选解释的四份报告共用正增益 $g$ 和加性背景。每一对报告共用实际失谐，与标称值相差至多 $1/64$。每份报告还可有至多 $d$ 的额外失谐漂移和至多 $g\eta$ 的加性误差。两对报告同时给出快门差和增益标尺。
$$
S=D_0L\,\frac{\max_j|Y_{j,+}-Y_{j,-}|}{|Y_{1,-}-Y_{2,-}|}.
$$

在误差预算 $\eta+(101/100)d\le1/(5L)$ 下，由经典临界线结果 [@thm-ou-ch03-imported-rh] 与上面的带符号截断估计，实测分母非零。此时上升权重给出 $S>8/13$，下降权重给出 $S<41/74$。即使两种解释各自拟合标定参数，阈值 $3/5$ 也能区分两条路线。快门差只涉及六单位高的支撑区间，上升权重在那里接近 $2$，下降权重则至多为 $12/L$。[有限高度估计与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7299824208)

**半档频率的相位读数（算例）。** 沿用两条路线的权重。取 $H\ge2^{64}$，按解析重数 $m_\gamma$ 对 $H<\gamma\le2H$ 的正零点求和，记 $\sum_{H<\gamma\le2H}m_\gamma w((\gamma-H)/H)e^{i\gamma[\log 2+(d+2\pi j)/H]}$ 的有向相位为 $\theta_j$，其中 $|d|\le2\pi$，$j=0,1/2,1,2$。在 $d=2\pi$ 的素数 $2$ 连续主项中，三个整数档的相位只需平移一个常数就能重合。加入半档后，$\theta_0-2\theta_{1/2}+\theta_1$ 在直达路线上约为 $-0.41821$ 弧度，在折线路线上约为 $+0.41821$ 弧度。将它与 $2\theta_1-\theta_0-\theta_2$ 一起按模 $2\pi$ 读取。取经典 RH 为输入，即使两种解释各自拟合失谐 $d$、仿射相位零点 $a+bj$ 及各路正增益，且每路允许至多 $1.8$ 毫弧度的圆周误差，这两项组合仍能在整个失谐范围内区分路线。[带符号陆道估计与相位分离的推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7312075312)

## 移窗后的配对零点、单素数项与全谱误差

<a id="mirror-arc-paired-zero-quarter-shift"></a>

**把观察中心移动四分之一拍，能用同一组黎曼零点辨认时间反射吗？** `MODEL` 两条四步记录的强度分别为 $(1,0,1,1/5,1)$ 和 $(1,1/5,1,0,1)$。以半拍为原点，五个取样时刻是 $u=-1/2,-1/4,0,1/4,1/2$。第一条减第二条给出带符号测度 $D=(\delta_{1/4}-\delta_{-1/4})/5$。书中冻结的[经典 RH 声明](lean:D5/S3/Zeros/GRH.riemannHypothesis)给出非平凡零点的实部 $1/2$。利用共轭对称，选取非空有限组正零点纵坐标 $0<\gamma\le H$，每个共轭对的总权重为 $w_\gamma>0$，在正负纵坐标间平分，所有对的总权重之和为一。以 $g>0$ 校准增益，定义实探测核 $C(u)=\sum_\gamma w_\gamma\cos(g\gamma u)$。

`ARGUED` 关于半拍对称的观测严格给出 $\int C(u)\,dD(u)=0$。把同一探测器的参考时刻从 $u=0$ 移到 $u=+1/4$，即向后一整个采样间隔，差分读数变为

$$
\int C(u-1/4)\,dD(u)=\frac15\sum_\gamma w_\gamma[1-\cos(g\gamma/2)]
=\frac25\sum_\gamma w_\gamma\sin^2(g\gamma/4).
$$

若 $0<g\le4/H$，则所有正弦自变量都在 $(0,1]$ 中。由该区间上 $\sin x\ge x\sin 1$ 可得差分至少为 $g^2\sin^2(1)\sum_\gamma w_\gamma\gamma^2/40>0$。同一对路径在中心读数下等价，在移窗读数下可区分。RH 在此确定谱的位置，路径样本和仪器增益另由模型指定。

<a id="mirror-arc-calibrated-prime-window-smoothing"></a>

**在相同带宽下，给旋子路径读数加平滑窗，能把素数项的一阶校准误差消掉吗？** `MODEL` 半拍镜像路径给出移窗因子 $(1-\cos(at))/5$，取 $a=\log2+\delta$。令 $K_W(x)=(1-|x|/W)_+$，比较两种用于显式公式的频窗 $F_1=K_{2L}$ 和 $F_2=(K_L*K_L)/(2L/3)$，星号表示卷积。二者中心值为一，支集都是 $[-2L,2L]$。取 $L>0,\ |\delta|+2L<\log(3/2)$。移窗后的正素数幂中只有 $2$ 能贡献，在 $|\delta|\le L$ 时其系数为 $[\log2/(10\pi\sqrt2)]F_j(\delta)$。这里所比的是[显式公式](appendix-a-two-shape-tangent-clocks.md#ou-native-bridge-weil-prime-trace)中的素数项。

`ARGUED` 写 $r=|\delta|/L\le1$。三角窗的相对损失为 $1-F_1(\delta)=r/2$。求卷积时把 $y$ 换成 $y/L$，在两个分段线性因子的折点分段积分，得到 $(K_L*K_L)(\delta)=L(2/3-r^2+r^3/2)$。于是

$$
1-F_2(\delta)=\frac32r^2-\frac34r^3 .
$$

两种窗的逆傅里叶权重均非负，因为三角窗对应平方 sinc，卷积对应这些权重的平方乘正常数。以 $r=1/10$ 为例，相同支持宽度下，前一窗损失 $1/20$，平滑窗损失 $57/4000$。对全部 $0<r<1-1/\sqrt3$，平滑窗的损失严格更小。对完整谱读数的误差评估还须计入极点项与伽马项对校准的响应。

<a id="mirror-arc-quarter-shift-one-prime-weil"></a>

**四分之一拍的移窗差能否在显式公式的素数项中只选中一个素数？** `MODEL` 在[移窗实验](#mirror-arc-paired-zero-quarter-shift)中，用强度序列 $(1,0,1,1/5,1)$ 减去 $(1,1/5,1,0,1)$。其移窗差在零点纵坐标 $t$ 上为 $(1-\cos(at))/5$，其中 $a$ 等于增益的一半。取 $a=\log 2$，选 $0<L<\log(3/2)$。令 $K_L(x)=(1-|x|/L)_+$，并用它的傅里叶逆变换 $b_L(t)=L\,\operatorname{sinc}^2(Lt/2)/(2\pi)$ 对各频率加权，这里 $\operatorname{sinc}(y)=\sin(y)/y$，在零点连续延拓。记 $h(t)=b_L(t)(1-\cos(at))/5$。按[本书采用的显式公式和变换约定](appendix-a-two-shape-tangent-clocks.md#ou-native-bridge-weil-prime-trace)，$\widehat h(x)=\int h(t)e^{-ixt}\,dt$。

`ARGUED` 调制使 $\widehat h(x)=[K_L(x)-(K_L(x-a)+K_L(x+a))/2]/5$。在正素数幂的对数中，只有 $\log 2$ 落入支集，其值是 $\widehat h(\log 2)=-1/10$。基带止于 $\log 2$ 之前，正向移窗止于 $\log 3$ 之前。由书中[冻结的经典 RH 声明](lean:D5/S3/Zeros/GRH.riemannHypothesis)，在实纵坐标上对全部非平凡零点按重数求和，得到

$$
\sum_\gamma h(\gamma)=h(i/2)+h(-i/2)+\frac1{2\pi}\int_{\mathbb R}h(t)\bigl[\Re\psi(1/4+it/2)-\log\pi\bigr]\,dt+\frac{\log2}{10\pi\sqrt2},
$$

其中 $\psi=\Gamma'/\Gamma$。函数 $h$ 是整函数，在任一固定水平带中按 $O((1+|t|)^{-2})$ 衰减，零点和及积分绝对收敛。左端是未归一化、非负的谱读数。最后一项是这个带宽下的全部素数幂贡献，完整读数还含极点与伽马项。

<a id="mirror-arc-full-zero-trace-symmetric-error"></a>

**把增益向两侧各偏移一次，能否直接控制整份零点读数的误差？** `MODEL` 对记录 $(1,0,1,1/5,1)$ 减去 $(1,1/5,1,0,1)$，把半拍置于零，得到 $D=(\delta_{1/4}-\delta_{-1/4})/5$。将实余弦探测中心移至 $+1/4$ 后，单频差为 $(1-\cos(a\gamma))/5$，这里 $a$ 是增益的一半。取 $L>0$，令 $B(t)=\operatorname{sinc}^4(Lt/2)$，其中 $\operatorname{sinc}(y)=\sin(y)/y$ 并在 $0$ 取 $1$。采用书中[冻结的经典 RH 声明](lean:D5/S3/Zeros/GRH.riemannHypothesis)，对所有有符号零点纵坐标按重数求和，定义 $S(a)=\sum_\gamma B(\gamma)(1-\cos(a\gamma))/5$ 和 $M_2=\sum_\gamma B(\gamma)\gamma^2$。利用 $N(T)=O(T\log T)$ 及 $B(t)=O((1+|t|)^{-4})$，按倍增区间求和可得 $M_2<\infty$。

`ARGUED` 在 $a+\eta$ 和 $a-\eta$ 分别取一次读数并做等权平均，其偏离 $S(a)$ 的量为

$$
\frac{S(a+\eta)+S(a-\eta)}2-S(a)=\frac15\sum_\gamma B(\gamma)\cos(a\gamma)[1-\cos(\eta\gamma)].
$$

因此任意实数 $a,\eta$ 均有绝对误差上界 $M_2\eta^2/10$。在 $a=0$ 处用支配收敛可得该差除以 $\eta^2$ 趋于 $M_2/10$，给出全域常数的锐性。若装置只取一次 $S(a+\eta)$，一般仍有 $S'(a)\eta$ 这一项。同样的扫描可选在 $a=\log2$，但此处上界已经覆盖全部谱贡献。双侧方案使用相对目标大小相等、方向相反的半增益偏移，使两次读数的一阶项相消。在 $a=0$ 处，偶性给出 $S(-\eta)=S(\eta)$，只取其中一次也足够。
