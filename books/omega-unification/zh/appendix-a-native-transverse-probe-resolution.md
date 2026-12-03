# 原生横向探针的分辨率

这里沿用霍普夫纤维附录的共同制备与探针读数。[霍普夫纤维计时](appendix-a-hopf-fiber-clocks.md)

## 原生标架的稳定性与精确平面投影 {#ou-fiber-native-angle-band}

`ARGUED` 原生探针 $j,k$ 的两个候选转角球，以恒等和绕 $i$ 半转为球心，半径分别为 $\alpha-t,\pi-\alpha-t$。清洁盒距是在两球各取一旋子时，最小化报告坐标差绝对值的最大值。记对三维实验室标架取最优后的盒距为 $D_{\rm nat}$。当实验室有一条轴沿 $i$ 时，也可只保留每次报告的另两个坐标，并测量其平面盒距。

令 $\ell=\alpha-t$、$x=\alpha+t$、$h=\sin\ell$、$K=\cos\ell$、$A=\cos(\ell/2)$、$B=\sin(x/2)$、$\beta=B^2$、$C_0=\sqrt{1-\beta}$、$M=2\sin\alpha\sin t$、$N=2\cos\alpha\sin t$、$\kappa=1+1/\sqrt2$。方程 $2Ba_+-h=(1-\beta-a_+^2)/\sqrt2$ 的正根是 $a_+=\sqrt{1+\beta+\sqrt2 h}-\sqrt{2\beta}$。记 $S_+=1-\beta-a_+^2$ 与 $W=\min(N,\kappa S_+)$。

### 同一个角度邻域覆盖所有允许间隙 {#ou-fiber-native-all-gap-angle-neighborhood}

当 $\alpha$ 在 $\pi/4$ 的一个开邻域内，对任意允许的 $t>0$，绕 $i$ 的方位角为 $\pi/4$ 的标架取得精确最大值

$$
D_{\rm nat}(\alpha,t)=\frac{M+W}{\sqrt2}.
$$

先固定中央间隙 $t_0\in(t_*,\pi/4]$ 来延伸有限交接论证。区间证书表明，当 $\alpha=\pi/4$，最优标架在允许改号换序后唯一。在此标架，平衡值严格小于测地线值。平面约化的取等条件迫使第一提升轴向，第二提升满足 $b_2=B$、$a_2=a_+$。两个平衡相位把全部横向平方量分到较小平面分量。由连续性和紧致性，参数扰动后此标架的最小化对逼近这些见证及其共轭。

在平衡邻域，第一提升的替换保持第二提升可行，因为第二提升的横向平方量为正。每个中央见证处 $a_+/B>\tan(\ell/2)$。当 $\ell=0$ 第一提升已为恒等。在这些邻域，替换使平面目标弱减。在固定 $Y=b_2^2$ 的第二提升中，两条相位分支在平衡根前下降、根后上升，因为 $a_+<B$。在中央点，把 $a=B$ 代入平衡方程，残差为 $1-(2+1/\sqrt2)h>0$，因为 $h<1/4$，从而得到该严格不等式。平衡值随 $Y$ 增大，最小值仍在 $Y=\beta$。由于中央平衡值大于一，轴向项有严格余量。

即使在单点端，小标架扰动的调平方程对第二提升实部和横向相位的导数仍可逆。其横向标架转动导数非零。因为中央平衡值至少是 $(1+\sqrt2)S_+$ 且 $a_+/B\ge\sqrt3-\sqrt2$，轴向系数的分子至少为 $S_+[(4+3\sqrt2)a_+-\sqrt2 B]>0$。选取带符号共轭轨道的见证后，对每个充分小的转动向量 $\omega$，盒距变化有上界 $-c\|\omega\|+O(\|\omega\|^2)$，其中在固定中央间隙附近可统一取 $c>0$。扰动使决定两球约束的两个提升分量仍取各自的边界值。紧致性使最优标架在改号换序后位于这些邻域。于是每个 $t_0>t_*$ 附近对准标架给出完整最优值，包括单点边缘附近仍可行的 $t>\pi/4$。

当 $t_0=t_*$，有限交接命题给出两支。当 $0<t_0<t_*$，轴向见证与反对称投影估计给出测地线分支的延续。当 $(\alpha,t)\to(\pi/4,0)$，两条原生探针以有界逆恢复转动。最小报告差为 $O(t)$，使两旋转趋于同一轴向接触。反对称估计在此也可同时使用。由恒等式 $N=S_+[1/\sqrt2+2B/(C_0+a_+)]$，括号内趋于 $1/\sqrt2+\tan(\pi/8)<\kappa$，故小正间隙满足 $N<\kappa S_+$。若有一列反例的角度趋于 $\pi/4$，其间隙有子序列趋于紧致中央区间 $[0,\pi/4]$ 中一点。相应局部结论排除此情形，故同一角度邻域适用于所有间隙。[中央角标架证书](https://github.com/the-omega-institute/trureturing-books/pull/4921) · [有限交接及局部导数](https://github.com/the-omega-institute/trureturing-books/pull/4906)

### 更宽角带内的对角标架平面盒距 {#ou-fiber-native-upper-diagonal-projection}

对每个 $\pi/4\le\alpha\le3\pi/8$、$0<t\le\alpha$，对角标架的精确平面盒距为 $(M+W)/\sqrt2$。轴向和平衡见证分别达到两个候选值。为证下界，记第 $j$ 个提升由实部和沿 $i$ 轴的分量组成的复坐标为 $w_j$，令 $P_j=\operatorname{Re}w_j^2$、$Q_j=\operatorname{Im}w_j^2$、$S_j=1-|w_j|^2$，再令 $p=P_1-P_2$、$q=|Q_2-Q_1|$、$s=|S_2-S_1|$、$Y=b_2^2$。平面范数乘以 $\sqrt2$ 后至少为 $p+q$，且

$$
p=M+S_1+S_2+2(a_1^2-A^2+Y-\beta).
$$

若有严格低于给定值的见证，则 $q<W-2(Y-\beta)\le N\le M\le p$。在该范围内对横向相位取最小化，得到 $p+g(s,q)$。当 $s\le\sqrt2q$，$g=q$，否则 $g=\sqrt{s^2-q^2}$。它随 $s$ 弱增，Lipschitz 常数为 $\sqrt2$。

当 $t\le\pi/4$，直接得到 $W\le2\cos\alpha\cos t$。当 $t>\pi/4$，使用 $W\le\kappa(1-\beta)$ 与 $K+\cos x\ge\kappa(1+\cos x)/2$。后一个不等式在 $[\pi/2,5\pi/8]$ 由 $\ell\le\pi/8$ 及 $\cos(\pi/8)>\kappa/2+(1-\kappa/2)\sin(\pi/8)$ 推出。在 $[5\pi/8,3\pi/4]$，用 $K\ge\cos(3\pi/4-x)$。减掉 $\kappa/2-(1-\kappa/2)\cos x$ 后得到两端值均正的凹函数。因此 $Y_{\max}=\beta+W/2\le A^2$。

先共同共轭使 $a_2\ge0$，固定 $Y$ 与 $Q_2-Q_1$，把第一提升替换为正向轴端。所需新 $Q_2$ 至多为 $h+W-2(Y-\beta)$。函数 $2\sqrt{Y(1-Y)}+2Y$ 为凹函数，在 $\beta$ 时至少为 $h+W+2\beta$，因为 $Y_{\max}\le A^2$，在 $Y_{\max}$ 也至少为此值。故该区间上的替换都可行。平面平均界给出 $a_2^2\ge a_+^2+(3-2\sqrt2)(Y-\beta)$。又有 $a_+/B\ge h/(2\beta)\ge\tan(\ell/2)$。当 $\ell>0$，$Q_1$ 的增加至少为 $S_1\cot(\ell/2)$，因此替换时 $a_2^2$ 的增加 $\Delta$ 至少为 $(\sqrt2-1)S_1$。此时 $p$ 减少至少 $S_1+\Delta$，而 $s$ 增大时至多增大 $S_1-\Delta$。$p$ 的减少可抵消 $g$ 的 $\sqrt2$-Lipschitz 增量。于是第一提升置于轴端后，原严格不等式仍成立。

第一提升固定后，写 $S=1-Y-a^2$、$q=|2\sqrt Y\,a-h|$。目标 $K+2Y-1+S+g(S,q)$ 在各个平衡或不平衡段对 $a$ 为凹函数。当 $a=0$，值至少为 $K+2Y-1+\kappa(1-Y)$，随 $Y$ 增大且在 $\beta$ 已高于 $M+W$。当 $a=\sqrt{1-Y}$，值为 $K+2Y-1+2\sqrt{Y(1-Y)}-h$。该凹函数在 $[\beta,A^2]$ 两端的值为 $M+N$ 与 $2K$，都至少为 $M+W$。最大平衡根处的 $S$ 最小，且根随 $Y$ 下降，所以沿它有 $dS/dY\ge-1$。得到的值随 $Y$ 增大，在 $\beta$ 取得 $M+\kappa S_+$。这些比较排除了严格低于给定值的见证。

### 最优平面方位角与额外轴向读数 {#ou-fiber-native-planar-azimuth-choice}

在同一角带，对方位角取最优的平面盒距为

$$
\max\left\{M,\frac{M+W}{\sqrt2}\right\}.
$$

原生方位角零在完整读数中的精确值为 $M$，因为两个平面对角项的有向平均为 $p\ge M$，测地线见证给出反向界。当 $\phi\in[0,\alpha-\pi/4]$，正向测地线见证给出平面盒距不超过 $M$ 的上界。当 $\phi\in[\alpha-\pi/4,\pi/4]$，它给出至多 $(M+N)/\sqrt2$。在后一区间，固定正向第一轴端与 $b_2=B$，构造一个平衡见证。令 $c=\cos\phi$、$s=\sin\phi$、$U=c+s$、$C=c-s$、$p=M+S$、$q=2Ba-h$，把横向平方量放在实平面分量。平衡条件为 $qU=(1+C)S+MC$，对应值为 $F_\phi=(M+(1+c)S)/U$。由 $NU\ge MC$，正根存在。

隐式求导得 $a'=-(Up+Cq)/(2[BU+a(1+C)])$ 与 $F_\phi'=((1+c)S'-q)/U$。导数为正恰在 $a[(1+c)p-sq]>Bq$ 时成立。方括号中的量为 $M(1+1/U)+S(1+c)/U>M$。同时 $Bq/a\le2\beta N/(h+N)=N\tan((\alpha+t)/2)\le M$。因此平衡见证值不超过它的对角端值。联合测地线和平衡见证的上界，即得所给最优值。

因 $B$ 随 $t$ 增大、$C_0,a_+$ 随之减小，因子 $1/\sqrt2+2B/(C_0+a_+)=N/S_+$ 随 $t$ 严格增大。第二项从 $\tan(\alpha/2)<1$ 开始，在单点端超过 $\tan\alpha\ge1$，故因子穿过 $\kappa$ 一次，给出对角标架的分支交接。当该因子超过 $\kappa\cot\alpha/(\sqrt2-1)$，原生方位角严格胜出。存在这种间隙恰要求 $\cot^2\alpha<9-6\sqrt2$。当 $t=\alpha$，$u=S_+/B^2$ 满足 $u+u^2/8=\cot^2\alpha$，把 $u$ 与 $2(\sqrt2-1)/\kappa$ 比较可得阈值。角度检验取等时，两标架在单点端同值。当 $\alpha=3\pi/8$，两方位角在对角测地线分支同值，并在对角平衡分支较小时改为原生方位角胜出。

在严格平衡一侧 $\kappa S_+<N$，考虑某个取等对。当 $S_1>0$，由 $\sqrt2-1>3-2\sqrt2$，替换第一提升严格改进。当 $S_1=0$ 且第一提升偏离正向轴端，有 $a_1>A$ 或 $Q_1<h$。前者在替换中严格减少 $a_1^2$，后者严格增加 $a_2^2$，都使相位最小值严格下降。随后的严格端点比较和 $Y$ 的单调性遂迫使取 $\beta$ 的平衡根。此时较大平面分量已为 $(M+\kappa S_+)/\sqrt2$，所以横向平方量全部落在较小分量，符号可任取，$v$ 的相位模 $\pi/2$ 为 $\pi/8$。其轴向坐标的最大绝对值为

$$
Z=2\sqrt{S_+}\max\bigl\{|B\cos(\pi/8)-a_+\sin(\pi/8)|,\,
B\sin(\pi/8)+a_+\cos(\pi/8)\bigr\}.
$$

完整对角盒距恰在 $Z\le(M+\kappa S_+)/\sqrt2$ 时等于平面值。若轴向约束不满足，紧致性给出严格较大的完整盒距。取 $\alpha=3\pi/8$、$t=\arctan(7/20)$，平面值、测地线值及平衡见证的轴向值分别落在 $(0.6081,0.6082)$、$(0.6104,0.6105)$、$(0.6376,0.6377)$。代入 $\sin t=7/\sqrt{449}$ 与 $\cos t=20/\sqrt{449}$ 并区间包住各根式即可核对。当方位角最优平面值至少为一，含 $i$ 轴的完整标架最优值等于它，因为上面每对固定第一轴向旋子的见证，其轴向坐标绝对值均至多为一。这覆盖所有单点端 $t=\alpha$，此时 $M\ge1$。

### 两条同钟路径的 Cayley 半径校准 {#ou-fiber-native-cayley-angle-calibration}

同钟 S 弧与外半圆的比较中，所选霍普夫联络给出的端点相对相位是 $e^{-\mathrm{i}\pi R^2/(1+R^2)}$。对 Cayley 校准 $R=|(\rho-1)/\rho|$，经典 RH 输入给出 $R=1$，横向报告因而看到半转。若校准半径可取遍整个区间 $|\log R|\le\eta$，则球心可沿旋转轴移动，带符号角移取遍 $[-\varepsilon,\varepsilon]$，其中 $\varepsilon=\pi\tanh\eta$。报告转角是旋量相位的两倍，且 $(R^2-1)/(1+R^2)=\tanh(\log R)$，因此互反半径给出等幅反向角移。[同钟路径及端点相位](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-2)

若转角预算为 $r_1,r_2$ 且 $r_1+r_2+\varepsilon<\pi$，第二球在移动球心上的并集包含于半径 $r_2+\varepsilon$ 的名义半转球。令 $t'=(\pi-r_1-r_2-\varepsilon)/2$、$\alpha'=r_1+t'$。当 $\alpha'$ 位于前述角度邻域，在双分支公式中用这组参数即得真实并集最优清洁盒距的下界。读数误差盒的半径小于此下界的一半时，所有候选异类盒都不相交。

当 $\varepsilon=0$，并集与扩大球相同。

在测地线分支及两支同值处，第二轴向端点在半转两侧的偏移为 $\pm(r_2+\varepsilon)$，它们与相应偏移 $\pm\varepsilon$ 的球心相距 $r_2$。因此这两个见证对所有标架仍给出同一个上界，扩大球的最优标架给出相应下界。当 $\varepsilon>0$ 且扩大球的平衡分支严格较小，它的所有第二最小化提升在扩大球面上，且有正横向平方量。若真实并集上的点也在该球面，转角三角不等式须在一个极端移动球心处取等。因 $r_2+\varepsilon<\pi$，最短旋转测地线唯一，此时须为轴向线。真实并集因此排除扩大球的平衡最小化对，由紧致性，在该标架下的清洁盒距严格较大。

## 八分球的时钟核与后缀读数

<a id="measurement-arc-eight-octant-clock-metric"></a>

**静止钟和八组符号方向的钟率，能否确定任意分段匀速路线的固有时？** `MODEL` 在同一事件固定实验室坐标和空间轴的标尺。将《量子几何》§30.7 三个正交切割的八个符号用于速度标定：取 $v=s\epsilon$，其中 $\epsilon_i=\pm1$、$s>0$ 已知。另测静止钟。设局部固有时率平方来自洛伦兹度规，写为 $F(v)=(d\tau/dt)^2=A+2b\cdot v-v^\mathsf T C v$，其中 $A>0$、$C$ 对称正定。所有探测速率都取在类时域内，正的实测速率 $d\tau/dt$ 平方后给出 $F$。这个假设给出了钟的物理意义。[§30.7 八分球切割](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)

::: {.theorem #thm-ou-octant-clock-kernel title="八方向平方钟率的不可见扰动" lean="D5/S3/Observer/Tomography/OctantClockKernel.octant_clock_kernel_and_two_axis_recovery"}
在固定坐标中，设两个平方钟率之差为 $\Delta F(v)=a+2b\cdot v-v^{\mathsf T}Cv$，其中 $a\in\mathbb R$，$b\in\mathbb R^3$，$C$ 是实对称三阶矩阵。取 $s\ne0$。静止及八个速度 $v=s(\pm1,\pm1,\pm1)$ 处的读数全为零，当且仅当 $a=0$、$b=0$，且 $C$ 为迹零对角矩阵。在这九个读数之外再要求 $\Delta F(se_1)=\Delta F(se_2)=0$，当且仅当全部十个系数为零。
:::

::: proof
静止读数给出 $a$。对八个角点的读数分别按单个符号及两个符号的乘积加权求和，可依次分离 $b$ 的三个分量和 $C$ 的三个非对角元。无权和确定迹。反过来，角点的三个坐标平方都等于 $s^2$，于是迹零对角扰动在每个角点都给出零。此时两条坐标轴的读数分别为 $-s^2 C_{11}$ 和 $-s^2 C_{22}$。由 $s\ne0$ 和迹零可知，两者同时为零恰好使整个对角线消失。完整证明由 Lean 内核检查。
:::

`ARGUED` 将八个 $F(s\epsilon)$ 作等权符号平均。常数项为 $A-s^2\operatorname{tr}C$；乘 $\epsilon_i$ 后的平均为 $2s b_i$；乘 $\epsilon_i\epsilon_j$（$i\ne j$）后的平均为 $-2s^2 C_{ij}$。乘三符号积后的平均为零，可作一致性检查。静止钟给出 $A$，故尚不可见的恰是对角、迹为零的二维扰动。再测 $v=s e_1,s e_2$ 便得到 $C_{ii}=(A+2s b_i-F(s e_i))/s^2$（$i=1,2$），第三项由迹确定。任一额外的固定速度只对这两个自由度给出一个线性条件；在空间矩阵 $C$ 正定的开集内仍可作小的非零扰动而保持全部已测读数。因此在两个额外选定的速度上测钟率，是恢复局部度规所需的最少补测。

将系数取为常数，可把差别带回有共同起终点的路径。取 $A=1,b=0,C=\operatorname{diag}(1+\delta,1-\delta,1)$，$|\delta|<1$，$0<s<1/\sqrt3$。静止与八个方向的钟率在所有这些度规中逐一相同。选择总实验室时长 $T$，对于只取原有已测速度的分段路线，在这些常系数下，已知各段实验室时长即可将固有时逐段相加。现在引入原八组方向之外的速度。一条路线以 $s e_1$ 行进 $T/2$，再用 $-s e_1$ 返回 $T/2$，另一条沿 $e_2$ 作同样往返。两条钟分别积累 $T\sqrt{1-(1+\delta)s^2}$ 和 $T\sqrt{1-(1-\delta)s^2}$。它们在 $\delta=0$ 相等，$\delta\ne0$ 时分开。端点事件和总实验室时间已经匹配，改变观察方向还能查出原有八个钟读数遗漏的空间各向异性。

- <a id="mirror-arc-common-endpoint-clock-reconstruction"></a> [只读到达终点的钟，能否恢复途中何时沿哪个方向变慢？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-common-endpoint-clock-reconstruction)

- <a id="mirror-arc-octant-clock-optimal-diagonal-recovery"></a> [补测两个方向的钟时，怎样使对角度规误差最小？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-octant-clock-optimal-diagonal-recovery)
- <a id="mirror-arc-prime-clock-octant-design-frequency"></a> [用共轭零点与用一对正交方向补测局部钟，能得到同样的度规信息吗？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-prime-clock-octant-design-frequency)
- <a id="mirror-arc-all-half-route-clock-equivalence"></a> [允许把半段沿第一轴的时间拆成许多段，所有共端点路线合起来还会漏掉什么？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-all-half-route-clock-equivalence)
- <a id="mirror-arc-clifford-common-endpoint-clock-carrier"></a> [共端点的两轴钟实验能否放在克利福德环面上，并回到同一条霍普夫纤维？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-clifford-common-endpoint-clock-carrier)

- <a id="mirror-arc-clifford-one-two-turns-clock-and-transport"></a> [一条路线拐一次直角，另一条拐两次：同钟和同输运能否各自单独成立？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-clifford-one-two-turns-clock-and-transport)

- <a id="mirror-arc-common-endpoint-phase-noise"></a> [相位只有有限精度时，交换两段短圆弧能把局部时程读到多准？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-common-endpoint-phase-noise)

- <a id="mirror-arc-joint-clock-hopf-phase-history"></a> [在同一条霍普夫纤维上会合，同时读随身钟和水平输运，能否确定沿途的整体时程？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-joint-clock-hopf-phase-history)

- <a id="mirror-arc-clifford-two-turn-algebraic-witness"></a> [一次与两次直角转向的钟差、相位差，能给出带单位标定的精确数值吗？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-clifford-two-turn-algebraic-witness)

- <a id="mirror-arc-finite-grid-three-turn-reconstruction"></a> [把一拍切成有限格，怎样从终点相位重建每格的平均度规差？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-finite-grid-three-turn-reconstruction)

- <a id="mirror-arc-clifford-clock-quadratic-invisibility"></a> [共端点时钟与相位能唯一辨认时程时，有限精度能否统一保证辨认？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-clifford-clock-quadratic-invisibility)

- <a id="mirror-arc-three-turn-clock-and-phase-sufficiency"></a> [同端点实验至少要允许几次直角转向，才能辨认每个连续的非恒定度规时程？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-three-turn-clock-and-phase-sufficiency)

- <a id="mirror-arc-prime-square-one-two-turn-holonomy"></a> [可否用一次与两次直角转向的水平相位差，在固定整数频率的高度极限中辨认素数幂？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-prime-square-one-two-turn-holonomy)

- <a id="mirror-arc-three-turn-minimum-dwell-invisible-intervals"></a> [若每次转向后都必须沿选定方向走满一段时间，哪些时刻的度规差还能辨认？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-three-turn-minimum-dwell-invisible-intervals)

- <a id="mirror-arc-three-turn-rational-band-calibration"></a> [三次直角转向都安排在有理时刻时，哪些偶次谐波能被看见？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-three-turn-rational-band-calibration)

- <a id="mirror-arc-complement-recovers-missing-phase-bin"></a> [丢失一条路线的记录，何时还能恢复它的全部终点相位？](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#spectral-complement-recovers-missing-phase-bin)

- <a id="mirror-arc-complementary-visibility-prime-frequency"></a> [对互补路线平均后，单条路线相位的符号消失，怎样还能读出素数幂？](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#spectral-complementary-visibility-prime-frequency)

- <a id="mirror-arc-four-route-fourth-order-prime-harmonic"></a> [只改变允许路线的权重，能否把首次出现的角向素数幂信号从二阶移到四阶？](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#spectral-four-route-fourth-order-prime-harmonic)

- <a id="mirror-arc-native-gate-right-turn-clock-reunion"></a> [在 64 个原生双侧卦门里，能否让一次与两次直角转向在四拍后同钟重逢？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-native-gate-right-turn-clock-reunion)

- <a id="mirror-arc-four-native-ticks-horizontal-hopf-phase"></a> [四拍重逢的两条原生路线，在标准霍普夫联络下相差多少？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-four-native-ticks-horizontal-hopf-phase)

- <a id="mirror-arc-clifford-path-sum-depends-on-route-measure"></a> [同一紧致环面上，等预算、共端点的弧是否唯一确定归一化路径和？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-clifford-path-sum-depends-on-route-measure)

- <a id="mirror-arc-all-diagonal-trigram-right-turn-reunions"></a> [四拍直角重逢在整个连续起点球上还允许哪些三爻？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-all-diagonal-trigram-right-turn-reunions)

- <a id="mirror-arc-same-clock-one-two-turn-spin-readout"></a> [同钟到达的两条直角路线，在怎样的自旋观察下仍等价？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-same-clock-one-two-turn-spin-readout)

- <a id="mirror-arc-native-four-tick-fractran-address-trace"></a> [一次与两次转向的四拍重逢能否由一个整数 FRACTRAN 程序实际读出？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-native-four-tick-fractran-address-trace)

- <a id="mirror-arc-analytic-history-quarter-dwell-threshold"></a> [已知时程只有有限个傅里叶模时，最短停留时间留下的盲区还会破坏精确辨认吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-analytic-history-quarter-dwell-threshold)

- <a id="mirror-arc-phase-grid-sharp-minimax-error"></a> [每格均值相对参考格的最坏误差能否精确算出？](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#spectral-phase-grid-sharp-minimax-error)

- <a id="mirror-arc-native-reunion-sign-tag-visibility"></a> [两条原生弧都保持相干，为什么合并记录后仍可能看不见条纹？](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#spectral-native-reunion-sign-tag-visibility)

- <a id="mirror-arc-four-tick-single-shot-prime-tag"></a> [每个零点只读一次四拍合束器，随机的探测结果还能保留素数幂极限吗？](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#spectral-four-tick-single-shot-prime-tag)

- <a id="mirror-arc-all-bilateral-native-right-turn-reunions"></a> [放开左右三爻相同的限制，64 个地址中哪些门对能在 $S^3$ 上直角重逢？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-all-bilateral-native-right-turn-reunions)

<a id="measurement-arc-eight-suffixes-distinguish-native-operators"></a>

**若事先知道未知算子由原生卦门生成，最少需要几种固定后缀实迹读数？** `MODEL` 在[拼接后缀的迹实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-native-suffix-traces-compose)中，候选为 $U=T(l,r)$，其中 $l,r$ 为带符号 Hurwitz 单位，且同时换号表示同一算子。以 $l$ 的第一个非零坐标为正选代表，共 $12\cdot24=288$ 个。由恒等算子起，每次左乘任一原生卦门并按此约定化简，最短字长 $0,1,2,3$ 的算子数依次为 $1,64,222,1$。各次实验只读取四维实迹，所有后缀在实验前固定。

`ARGUED` 把六个正负号转成 $0,1$（负为零，正为一），按左侧 $i,j,k$ 再右侧 $i,j,k$ 的顺序从最高位读到最低位，以这个二进制序号指代后缀。每个候选在后缀 $(\sigma,\tau)$ 上的整数读数是

$$
v_U(\sigma,\tau)=(l_0-\sigma\cdot\operatorname{Im}l)(r_0-\tau\cdot\operatorname{Im}r).
$$

依次使用序号 $5,12,19,30,32,42,49,63$，所得不同读数向量的数量依次为 $7,27,73,111,161,240,270,288$。因此八个后缀足够。最接近的两个向量在最大坐标差意义下相差一，单项绝对误差严格小于 $1/2$ 时逐项舍入即可恢复全部整数读数。

`ARGUED` 七个后缀的下界可用下列有限整数组合检验复算。对每对不同行 $(U,U')$ 建立 64 位掩码，其第 $j$ 位等于一当且仅当 $v_U(j)\ne v_{U'}(j)$。去重后有 7649 个掩码。删除包含另一个掩码为真子集的项，余 5800 个。一个后缀集合能辨认全部候选，恰当其比特掩码与每个保留掩码的按位与均非零。任一非空集合可将其中一个序号异或平移至零。左右两侧分别翻转固定的虚坐标符号会置换候选行，重新规范 $l$ 时把 $r$ 同时换号即可保持乘积。故只需查含零的七元集合。删除已被零号列区分的项，还剩 2389 个掩码。遍历 $\{1,\ldots,63\}$ 的六元子集，将每个子集加上零号列测试，共 $\binom{63}{6}=67945521$ 次，满足全部掩码者为零。因此八是此仪器对原生算子作非自适应精确辨认的最小设置数。

<a id="measurement-arc-seven-observer-selected-native-suffixes"></a>

**观察者保留上一读数，再决定接上哪个卦门，最坏情况下能节省几次实验？** `MODEL` 采用[原生算子的后缀实迹表](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-eight-suffixes-distinguish-native-operators)。未知的 288 个算子之一在各次重制中保持固定。每次重新制备，接上一个选定后缀，读取一个精确整数。观察者只用已经读到的值来决定下一设置。设置数按完整的实迹实验计，每个实迹仍需要其基准输入。

`ARGUED` 七次足够。第一步使用序号零。此后，对于每个后缀，把当前候选按其读数分组并将各组大小从大到小排列。只考虑能分出至少两组的后缀。选这列组大小字典序最小的后缀，平局取序号最小者。按实际读数保留对应组，直到候选唯一。直接用前面的整数表执行，深度 $1,2,3,4,5,6,7$ 的叶子数依次为 $2,0,30,64,116,60,16$。这合计覆盖全部 288 个算子。在均匀先验下该策略的平均实验数是 $1400/288=175/36$。

下界可用同一张表递推。以 $F(S,d)$ 表示在剩余 $d$ 次内能否区分候选集 $S$。单元素集为真，$d=0$ 且至少有两个候选时为假。其余情形，逐列检查是否存在某个后缀，使该列分成至少两个非空子集，且每个子集的 $F(\cdot,d-1)$ 都为真。每列至多七个整数值，可直接删去 $|S|>7^d$ 的状态。用候选行的位集记忆化即可复算。首列由符号翻转对称性可固定为零。在此首列上，读数 $-4,-2,-1,0,1,2,4$ 的组大小为 $1,16,64,126,64,16,1$。给各组再用五次实验，其递推值依次为真、真、真、假、真、真、真。首读为零的分支已排除总深度六。因此观察者按读数选门的最优最坏成本为七次，比全部预设后缀少一次。
