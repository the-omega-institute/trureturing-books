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

## 用共轭类与纤维探针辨认四分之一转分支 {#resolution-native-component-probes}

<a id="resolution-probe-quarter-class-coherent-query-count"></a>

**若测站以自旋门作用在探针上，要查询多少次才能分出一对已知候选？** `MODEL` 以标准二维酉表示编码两个无噪声单位四元数 $p,q$。已知这两个候选，给出其中一个的黑箱。全局符号不影响对应量子信道，取 $\delta=\arccos|\langle p,q\rangle|\in(0,\pi/2]$。两相对本征相位可取为 $\pm\delta$。允许相干探针、无噪声控制及末端联合测量。

`ARGUED` 最少需要 $N_*=\lceil\pi/(2\delta)\rceil$ 次查询来完美分辨。当 $N<N_*$ 时，等先验最小错误率为 $(1-\sin(N\delta))/2$。对任何单次输入，即使带辅助系统，两输出纯态夹角也至多为 $\delta$，因为相对门的期望是 $e^{i\delta},e^{-i\delta}$ 的凸组合，绝对值至少为 $\cos\delta$。把两种自适应电路逐次替换为对方的门，纯化测量并用射影角的三角不等式，最终夹角至多 $N\delta$。并行使用 $N$ 次时，可在全正与全负两个本征张量上各给一半概率，达到内积 $\cos(N\delta)$。阈值处 $\pi/2\le N_*\delta<\pi$（$\delta=\pi/2$ 时取单次）。两端本征相位的平均实部非正，而中间一对相位的平均实部非负：偶数次时可取零相位，奇数次时取 $\pm\delta$。适当加权可使内积为零。这给出可实施的并行测量。

对于[分母至多为 $B$ 的跨分支候选](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-class-two-station-distance)，令 $O$ 为上限内最大奇数，$T$ 为上限内最大模四余二数。将任意测站换成对跖点保持分支和分母，故最小射影角为 $\delta_B=\arccos(1-1/(OT))$。于是在所有已校准的跨分支二选一问题中，最难一对的查询数为 $\lceil\pi/(2\delta_B)\rceil\sim\pi B/(2\sqrt2)$。例 $B=14$ 时，$\cos\delta_B=181/182$，15 次相干调用可完美分开。若另行限制每次制备独立的最优单次纯探针，$N$ 个输出的内积为 $(181/182)^N$。即使保留末端联合测量，也需要 151 次才能把等先验错误率降至 $5\%$。这些次数适用于已知两候选的实验。

<a id="resolution-probe-quarter-hopf-axis-parity"></a>

**丢弃旋子的纤维相位，只留下它把 $i$ 送往的方向，还能读出正交分支吗？** `ARGUED` 对有符号有理单位四元数 $q$ 读 $v=q i\bar q$。将纯单位 $v=(A i+B j+C k)/D$ 约到最小正公分母。$D$ 必为奇数，$A,B,C$ 中恰有一个奇数：三个平方模四的和不能在有奇项时为零，而范数一又迫使它们中恰一项为奇。在 $i,j,k$ 三个位置出现奇数，分别对应 $q$ 属于[三个正交分支](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-rational-quarter-components)中的 $K,HK,H^2K$。对于 $q\in K$，模二约化后 $q$ 是四个坐标单位之一，其共轭作用固定 $i\bmod2$。再左乘 $H=(1+i+j+k)/2$ 使输出虚坐标循环 $i\to j\to k\to i$。将方向整体取负保持这一判别。这是对精确有理坐标的读数。

哪些方向确实能由这样的旋子产生？写 $v=x i+y j+z k$。若 $v\ne-i$，令 $g=(1-v i)/2$，则 $g i=v g$，$N(g)=(1+x)/2$。所有非零有理解 $q i=vq$ 恰为 $g c$，其中 $c$ 是交换 $i$ 的非零有理复数。范数一的解存在，当且仅当 $(1+x)/2$ 是两个有理平方的和，因为高斯有理数的范数在取逆下封闭。正有理数满足此条件，当且仅当每个模四余三素数的赋值都是偶数；清分母再用整数的两平方和分类即可。$v=-i$ 时直接取 $q=j$。例如 $v=(i+2j+2k)/3$ 是有理单位方向，但 $(1+x)/2=2/3$ 在素数三处的赋值为奇数，从 $i$ 出发没有有理单位提升。[冻结的两平方和分类](lean:D5/S3/PrimeForms/SumTwoSquaresClassification.eq_sq_add_sq_iff_even_factorization)

<a id="resolution-probe-quarter-hopf-dark-zero-budget"></a>

**要做多少次暗端口试验，才能分辨霍普夫轴的小偏转？** `MODEL` 取参考旋量 $1$ 和另一制备 $q=(D-1+b i+j+k)/D$，其中 $b$ 为正奇数，$D=(b^2+3)/2$。其范数为一。沿 $i$ 测量布洛赫方向为 $v=q i\bar q$ 的量子位，暗端口概率为 $u=(1-v\cdot i)/2=2/D^2$。另一台仪器接受单独标定的延迟输入，参考制备取零，另一制备取 $u$。每轮独立试验都从指定的宽度一泊松零点谱重抽一个有符号纵坐标。以 $F$ 记其余弦均值，暗端口概率为 $P=(1-F(u))/2$。两种实验的理想参考都只会出亮。两种制备等先验时，只要出现一次暗结果，最优判别便选另一制备。若其暗概率为 $p>0$，固定做 $m$ 轮的平均误判率为 $(1-p)^m/2$。[单轴观测](#resolution-probe-quarter-hopf-axis-parity)

`CERT` 下表给出平均误判率至多 $5\%$ 的最少轮数，区间表示该最少轮数的上下界，含两端。目录按前 10,142 对零点自身的总质量归一化。

| 制备 | 直接测轴 | 目录延迟 | 完整谱延迟 |
|---|---:|---:|---:|
| $b=5$，$D=14$，$u=1/98$ | 225 | 13 | 12 |
| $b=49$，$D=1202$，$u=1/722402$ | 1,663,391 | 10,869,425 | 25,263–25,451 |

将每个已列正纵坐标圈在半径 $3\cdot10^{-9}$ 的区间内，令 $w_\gamma=2/(1+\gamma^2)$，对 $w_\gamma\sin^2(\gamma u/2)$ 求和，再除以前缀质量。完整谱使用 $S=1/8$ 的端点标定和已有的正格林核。令 $C=\cosh S$，对其正则源项 $f$ 使用同一组初等不等式，得到
$$
-1.84<-2\cosh(S/2)+\frac1{4C}-\frac{7SC}{12}
\le f(x)\le-2+\frac{e^{S/2}}4+\frac{SC}{12}<-1.72 .
$$
格林核对 $f$ 的积分因此介于 $-1.84J$ 与 $-1.72J$ 之间，$J$ 为该核对常数一的积分。代入得两行完整谱暗概率依次落在 $(0.1755479,0.1775390)$ 和 $(0.00009047057,0.00009114311)$ 内。用概率区间的原精度计算 $\lceil\log10/[-\log(1-p)]\rceil$，再舍入展示的概率端点。[格林核与端点标定](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-hurwitz-pell-full-spectrum-sample-bracket)

`ARGUED` 固定探测器仅凭一份未知输出量子位，能取得这样的增益吗？令 $E$ 为暗结果的效应算子，$\lvert+i\rangle$ 为亮参考态。参考态的暗概率为零，由正性得 $E\lvert+i\rangle=0$。再由 $0\le E\le I$ 得 $E\le I-\lvert+i\rangle\langle+i\rvert$。故这一量子位上的最大暗概率恰为 $u$，沿轴直接测量即达此界。$D=14$ 时，同一损失 $1/98$ 对应的完整谱暗概率超过 $0.175$。其轮数预算以制备端另行提供延迟为条件。

## 角分辨率、有理轨道与重复霍普夫测量 {#resolution-native-station-resolution}

<a id="resolution-probe-quarter-hopf-two-station-resolution"></a>

**两端测站都可以移动时，单轴读数会把两个不同分支拉得多近？** `ARGUED` 在[单轴夹角公式](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-hopf-fixed-resolution)中以相对旋子 $r=\bar p q=(a+bi+cj+fk)/m$ 代替 $q$。若两端分母的奇数部分为 $d,e$，则 $m\mid M=2de$。四个分子均为奇数，故两条无向轴的最短弦长至少为 $\sqrt8/M$。在两端分母均至多为 $B$ 的条件下，$C_0$ 与任一非平凡类间的最小轴夹角为 $(\sqrt8+o(1))/B^2$，两个非平凡类间则为 $(2\sqrt8+o(1))/B^2$。

为达到首项，取 $b^2+3=4de$，则 $r=(M-1+bi+j+k)/M$ 的范数为一，夹角为 $2\arcsin(\sqrt2/M)$。其实部具有全分母 $M$，故[Hurwitz 整环的因子分解构造](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-class-two-station-distance)可将它分配到指定的两端高度；共轭可交换非平凡的相对分支。两个非平凡类的情形取 $d=n^2+n+1,\ e=n^2-n+1,\ b=2n^2+1$。选最大的 $n$ 使 $2d\le B$，则两端高度均为 $B-O(\sqrt B)$，得到 $M\sim B^2/2$。

在一端分母为奇数的情形，取 $u^2-2v^2=-1$ 的正奇数解，使 $v$ 与 $B^{1/6}$ 同阶。这可从 $(1,1)$ 用递推 $(u,v)\mapsto(3u+4v,2u+3v)$ 完成。因 $u,v$ 互素，$xv-yu=2$ 有奇数解，保持奇性的步幅为 $(2u,2v)$。令
$$
d=(x^2+3u^2)/4,\qquad e=(y^2+3v^2)/4,\qquad b=(xy+3uv)/2 .
$$
它们满足 $4de-b^2=3$，$d,e$ 均为奇数。沿此等差数列取最大正 $x$，使 $d,2e$ 都不超过 $B$。由 $y=(vx-2)/u$ 及 $u^2=2v^2-1$，两高度的差为 $O(B/v^2+\sqrt B/v+1)$。每次推进两高度的改变量均为 $O(v\sqrt B)$，所以两个高度都为 $B-O(B^{2/3})$。这给 $M\sim B^2$。最后用小角弦长与角度之比趋于一即得两种常数。例如 $p=(6-2j+3k)/7,\ q=(5+i-j+3k)/6$ 给出 $r=(41+9i+j+k)/42$，其定向轴内积已达 $440/441$。

<a id="resolution-probe-quarter-three-label-universal-probe"></a>

**只知道一个自旋门的分母上限，不预先给出两个候选，怎样读出它属于哪个正交分支？** `MODEL` 黑箱提供同一个无噪声 $SU(2)$ 门，单位四元数分母不超过 $B\ge2$。给定 $B$ 可以枚举有限目录，符号相反的两站同属一类。[不同分支的最小射影角](#resolution-probe-quarter-class-coherent-query-count)记为 $\delta_B$。先估计门的方向，再输出距估计值最近的目录测站的类别。若角误差小于 $r=\delta_B/2$，返回的类别必正确。

`ARGUED` 每轮并行调用 $2m$ 次，使所有整数自旋 $j=0,\ldots,m$ 都可用。在每个自旋空间取一份不可约表示及同维辅助空间，令 $d_j=2j+1$、$\Phi_j$ 为两者上的归一化最大纠缠态。输入各 $\Phi_j$ 的等幅相干叠加。用 Haar 概率测度在 $SU(2)$ 上作协变读出，其种子向量为 $\sum_j d_j\Phi_j$。群平均消去不同自旋之间的交叉项，并在每个自旋与辅助空间之积上给出单位算子，故这是一项归一化测量。由表示特征标，估计值相对于真门的密度为 $|\sum_{j=0}^m\chi_j(\theta)|^2/(m+1)$，其中 $\chi_j(\theta)=\sin((2j+1)\theta)/\sin\theta$。Haar 径向密度为 $2\sin^2\theta/\pi$。折叠到射影角 $\delta=\min(\theta,\pi-\theta)$，利用奇数频率正弦和可得精确密度
$$
\frac{4\sin^4((m+1)\delta)}{\pi(m+1)\sin^2\delta},\qquad 0<\delta<\pi/2 .
$$
所以 $\Pr(\delta\ge r)\le4\cot r/[\pi(m+1)]$，对所有未知输入成立。选 $m+1\ge16\cot r/\pi$ 可令每轮误判概率至多 $1/4$。独立重复 $K$ 轮并取多数，误判概率至多 $e^{-K/8}$。固定目标误差 $0<\varepsilon<1/2$，查询数上界随 $B$ 线性增长；允许变化的误差时，上界为 $O(B\log(1/\varepsilon))$。反过来，三类判别必须也能区分目录中最近的跨类已知二选一，自适应查询角界给出固定误差下 $\Omega(B)$ 的下界。这里计数的是门的调用，目录枚举和协变读出的实现属于另一项资源。

<a id="resolution-probe-quarter-hopf-rational-orbits"></a>

**改变仪器的起始方向，哪些有理切片可以由同一个旋子相连？** `ARGUED` 对有理纯单位 $w\ne-i$ 定义 $g_w=(1-wi)/2$、$\sigma(w)=N(g_w)=(1+w_i)/2$；取 $g_{-i}=j$、$\sigma(-i)=1$。这里 $N$ 为四坐标的平方和。用 $L(w)$ 记录 $\sigma(w)$ 在模四余三的素数上赋值为奇数的那些素数。给定起始轴 $n$ 和读出轴 $v$，有理单位 $q$ 使 $q n\bar q=v$ 的充要条件就是 $L(n)=L(v)$。事实上 $g_w i=w g_w$，故所有非零有理输运元都是 $g_v z g_n^{-1}$，其中 $z\in\mathbb Q(i)^\times$。将其范数取为一，等价于 $\sigma(n)/\sigma(v)$ 是高斯有理数的范数。这正是[两平方和判据](#resolution-probe-quarter-hopf-axis-parity)。在输运存在时，两读数的奇坐标位置之差按模三给出 $q$ 的分支。每个素数标签的轨道都含有三种奇坐标位置，因为 $H$ 会循环坐标。

所有由模四余三素数组成的有限集合都能出现。令 $M$ 为所选素数的乘积，由四有理平方和表示取有理四元数 $a$ 满足 $N(a)=M$。则 $w=a i a^{-1}$ 是有理纯单位，且 $g_w^{-1}a$ 交换 $i$，从而 $\sigma(w)$ 和 $M$ 相差一个高斯有理范数因子。例如 $(i+2j+2k)/3$ 和 $(-i+2j+2k)/3$ 均有标签 $\{3\}$，有理单位 $(2+j+2k)/3$ 将前者送至后者。[冻结的四有理平方和表示](lean:D5/S3/Quantum/Entanglement/Marginals/RationalQubitMixedEndpoint.four_rational_squares)

若要同时匹配两对非平行输入与输出 $(n_1,v_1),(n_2,v_2)$，还须检验一个平方条件。先核对两对轴的格拉姆矩阵相同，再解有理线性方程 $a n_r=v_r a$，$r=1,2$。格拉姆条件确定一个保定向的实转动，故有非零实解；两个非平行虚四元数的公共交换元只有实标量，解空间维数为一。有理行消元给出非零有理生成元 $a$。共同单位提升存在，当且仅当 $N(a)$ 是有理平方；存在时为 $\pm a/\sqrt{N(a)}$。取 $i\mapsto i$ 和 $j\mapsto(-3j+4k)/5$，两项各自可制备，格拉姆矩阵及奇位置移位也一致。共同生成元却是 $1+2i$，范数为五，故两次读数不能来自同一个有理单位旋子。

<a id="resolution-probe-quarter-hopf-two-input-risk"></a>

**只有独立制备的自旋态可读时，增加一根正交输入轴能节省多少次重复？** `MODEL` 已知两个跨分支候选 $p,q$，等先验。一次使用把指定输入方向的正自旋态送给未知门，保留输出，可在末端联合测量。设相对旋子 $r=(a+bi+cj+fk)/m$ 已约分。输入 $+i$ 时两纯输出的平方重叠为 $F_i=1-(c^2+f^2)/m^2$。输入 $+j$ 时为 $F_j=1-(b^2+f^2)/m^2$。给定 $N$ 个独立的同样探测单元，若单元平方重叠为 $F$，等先验最优错误率为 $(1-\sqrt{1-F^N})/2$。

`ARGUED` 只输入 $+i$ 时，最难一对在高度上限 $B$ 下需要 $\Theta(B^4)$ 份输出才能达到固定的错误率 $0<\varepsilon<1/2$。这是因为[双端单轴构造](#resolution-probe-quarter-hopf-two-station-resolution)使 $1-F_i$ 达到 $B^{-4}$ 量级，而所有跨分支候选均有 $c^2+f^2\ge2$、$m\le B^2$。改用每轮独立制备 $+i,+j$ 各一份，单元平方重叠为 $F_iF_j$。由于 $|a|\le m-1$，
$$
1-F_iF_j\ \ge\ \tfrac12[(1-F_i)+(1-F_j)]
\ \ge\ \frac{b^2+c^2+f^2}{2m^2}
\ \ge\ \frac{2m-1}{2m^2}.
$$
所以 $O(B^2)$ 轮足够。反向取[完整旋子距离的达界对](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-class-two-station-distance)，其 $a=m-1$ 且 $m$ 与 $B^2$ 同阶。对这对候选，$1-F_iF_j\le(1-F_i)+(1-F_j)\le2(2m-1)/m^2$。故两轴所需轮数确为 $\Theta(B^2)$，每轮含两次调用。两项结论都保留了指定输入方向上的单次制备限制。

<a id="resolution-probe-quarter-hopf-spectrum-band"></a>

**把细小的霍普夫轴读数差编码为延迟后，零点钟需要多宽的谱带才能辨认它？** `MODEL` 固定零假阳性的两种已知制备。对[可动测站的单轴例子](#resolution-probe-quarter-hopf-two-station-resolution)，令 $u$ 为正自旋参考端口的失配概率。直接沿参考轴测量时，暗概率为 $u$。另一个实验在制备端把该损失独立地标定为延迟 $u$，用[中心配对零点钟](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-zero-clock-frequent-observation)照射平衡干涉端口。相对于零延迟，暗概率为 $p(u)=[1-F(u)]/2$。每轮重抽零点，零延迟端口理想消光。等先验时 $N$ 轮的最优错误率为 $(1-p)^N/2$。

`ARGUED` 完整谱下 $p(u)\sim u\log(1/u)/(4Z)$，其中 $Z=\sum_{\gamma>0}2/(1+\gamma^2)$ 按重数计。固定非空有限目录、且在目录内重新归一，则 $p_H(u)\sim u^2\mathbb E_H\gamma^2/4$。两端可动时可取 $u$ 与 $B^{-4}$ 同阶；在这族制备上，达到固定错误率的轮数在完整谱下为 $\Theta(B^4/\log B)$，在固定目录下为 $\Theta(B^8)$，直接测轴则为 $\Theta(B^4)$。

将截止高度也随 $u\downarrow0$ 增大。若 $Hu\to0$，余弦展开在目录内一致，$\mathbb E_H\gamma^2\sim H\log H/(\pi Z)$ 给出 $p_H(u)/u\sim uH\log H/(4\pi Z)$。故 $uH\log H\to v$ 时比值趋于 $v/(4\pi Z)$。若 $Hu$ 趋于正数或无穷，取 $0<\alpha<\liminf Hu$ 并只计 $\alpha/(2u)<\gamma<\alpha/u$ 的项，令 $\alpha<1$。此区间零点数与 $\log(1/u)/u$ 同阶，每项质量与 $u^2$ 同阶，且 $1-\cos(u\gamma)$ 有正下界。因此 $p_H(u)/u$ 趋于无穷。比较的是两个已规定输入资源的实验：零点钟的延迟必须由制备端提供，直接测轴只接收自旋输出。
