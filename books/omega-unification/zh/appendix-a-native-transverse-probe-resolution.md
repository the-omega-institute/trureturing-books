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

## 四项读数能多精确地恢复高度？ {#resolution-four-exposure-box-height}

`ARGUED` 取临界线坐标 $W(h)=((h^2-p)/(h^2+p),2h\sqrt p/(h^2+p))$，其中 $p=(\lambda/2)^2>0$。在地址 $1,30,1001,30030$ 各作一次单门曝光，四项读数共享未知右相位。校准已知符号后，记录为 $uW(h)^{\mathsf T}$，其中 $u$ 是单位相位向量。每项报告的绝对误差至多为 $\epsilon$。制备取实际零点时，冻结定理 [@thm-ou-ch03-imported-rh] 给出 $\rho=1/2+ih$。代入已标定的霍普夫读数即得 $W(h)$。 [临界线高度读数](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)

对候选高度 $x,y$，设 $D=W(y)-W(x)$、$S=W(y)+W(x)$、$A=\|D\|_2$、$B=\|S\|_2$。高度 $y$ 的相位向量 $u$ 和高度 $x$ 的相位向量 $v$ 可以不同。写成 $u=ce+sf$、$v=ce-sf$，其中 $e,f$ 为正交单位向量，$c,s\ge0$ 且 $c^2+s^2=1$。记录之差可写为 $ceD^{\mathsf T}+sfS^{\mathsf T}$。每列的最大绝对坐标至少为其欧氏范数除以 $\sqrt2$。令 $t=c^2$，则最大的列范数平方是两个仿射函数 $tD_i^2+(1-t)S_i^2$ 的最大值。其最小值在端点或平衡点 $t=B^2/4$ 取得。由于 $D,S$ 正交且 $A^2+B^2=4$，平衡点的两列正交且等长，长度为 $AB/2$。在端点，各非零列同向或反向。两种情况下，旋转 $e,f$ 使各列沿对角线，即可实现逐项下界。若 $A$ 或 $B$ 为零，取相同或相反的相位即可得到相同记录。因此最小盒距离为

$$
\frac{1}{\sqrt2}\min\{\|D\|_\infty,\ \|S\|_\infty,\ AB/2\}.
$$

对互反高度 $xy=p$，取 $W(x)=(-k,j)$、$W(y)=(k,j)$，其中 $k,j>0$。盒距离为 $\sqrt2\,kj$。距离不超过 $2\epsilon$ 时，两份闭误差盒相交。等号处可共享一对最近记录的中点。 [一般盒距离](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7289645403) · [互反高度的推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7288512255)

在高度带 $[H,2H]$ 上给定目标高度差 $Hd$，其中 $0<d\le1$，令 $t=d/(4-d)$。任一点对的弦长满足 $A\le2(y-x)/(y+x)\le2/3$。第一项界由 $(p+x^2)(p+y^2)-p(x+y)^2=(p-xy)^2$ 给出，两个高度不同时恰在 $p=xy$ 取等。一般盒距离不超过 $A\sqrt{1-A^2/4}/\sqrt2$，而此式在 $A\le2/3$ 的范围严格递增。因此顶端对 $H(2-d),2H$ 把可保证的距离限制在 $\sqrt2\,t\sqrt{1-t^2}$，只有在 $p=H^2(4-2d)$ 才能达到该界。

取该尺度，临界线 $k$ 坐标的割线界给出每一对合格高度的 $\|D\|_\infty\ge2t$，也给出 $A\ge2t$。由 $A\le2/3$，和向量满足 $\|S\|_\infty\ge B/\sqrt2\ge4/3$。距离公式的三项都达到所需下界，顶端对实现等号。高度差大于 $Hd$ 时，由 $k$ 坐标的严格单调性，割线界也严格，故盒距离严格更大。 [割线界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7285122865)

当 $0<\epsilon\le2/9$ 时，令 $t_\epsilon=\sqrt{(1-\sqrt{1-8\epsilon^2})/2}$、$d_\epsilon=4t_\epsilon/(1+t_\epsilon)$。相差 $Hd_\epsilon$ 的顶端对在任何尺度都可共享报告，因为其最佳盒距离等于 $2\epsilon$。选取 $d_\epsilon$ 对应的最佳尺度后，与同一报告兼容的紧高度集合不能含距离更远的点对。取极端兼容高度的中点，即达到最坏误差 $Hd_\epsilon/2$。零噪声时可以精确恢复高度。当 $\epsilon\ge2/9$ 时，带端点在任一尺度均可共享报告，返回带中心达到误差 $H/2$。 [连续高度的推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7289894566)

另见 [任意带宽的四项读数与闭误差反演](appendix-g-native-phase-readouts.md#ou-four-exposure-wide-band)与[制备之间的右相位重置](appendix-g-native-phase-readouts.md#ou-fiber-clock-exposure-resets)。

[实际圆弧体注册与切标架输运](appendix-a-actual-body-transport.md#ou-revolved-projective-reflection) 延续几何构造与精确法线时钟。

## 两条闭路测出纤维钟的梯度 {#resolution-fiber-clock-gradient}

`ARGUED` 从同一条霍普夫纤维上取两个初态 $w\pm ri$。它们投到同一点 $i$，沿闭路行进时却从两侧采样基球。要测纤维钟在哪个方向变快，分别连续使用三次门 $30030$ 与三次门 $910$。前者把虚轴按 $i,j,k,i$ 排列，后者按 $i,k,-j,i$ 排列。沿用上面的短大圆路径、公共度量速率 $v$ 与水平尺度 $a$，记基球上的正纤维比为 $\kappa=f/a$，在极点的值为 $\kappa_0$。令 $B_m^\pm=vT_m^\pm/(a\alpha)$，$D_m=(B_m^+-B_m^-)/(2r)$。若 $\kappa$ 在极点附近为 $C^3$，则

$$
(D_{30030},D_{910})=
\frac{\kappa_0}{\sqrt{2(1+\kappa_0^2)}}
\bigl(\partial_j\kappa-\partial_k\kappa,\,\partial_j\kappa+\partial_k\kappa\bigr)_i+O(r^2).
$$

两次归一化读数的均值为 $1+\sqrt{2(1+\kappa_0^2)}+O(r^2)$。先由均值定标，再把两路差分相加、相减，即可测出两个独立方向的导数。

沿首尾两边，纤维方向的平方权都趋于 $1/2$，中间边的平方权为 $O(r^2)$。在正初态的缩小路径上写 $q=1+rV+O(r^2)$，则 $H(q)=i+2r(V\times i)+O(r^2)$。第一套闭路首尾两边的平均位移系数之和为 $j-k$，第二套为 $j+k$。换负初态使奇次项变号，归一化弧参量在有符号半径上光滑，故中心差分余项为 $O(r^2)$。若每次计时的绝对误差至多 $\eta$，在 $a/v$ 固定时，差分误差另有 $O(\eta/r^2)$。有限精度下缩小闭路有其代价。

## 原生词与半拍词的六个精确算术状态 {#resolution-fiber-six-state-native-continuation}

`ARGUED` 在 64 个双侧原生门之外，加入有理半拍连接门 $1+i,1+j$ 的左乘、右乘及其有理逆。对非零有理四元数 $q$，令 $N(q)=q\cdot q$，两个层由 $s=v_2(N(q))\bmod2$ 编号。用二的幂缩放代表使其模平方阶恰为 $s$。剩余的奇清分母 $D$ 与余类无关，可取使以下坐标为整数的任意正奇数。在层零写 $2Dq=B(X)$，在层一写 $2Dq=(1+i)B(X)$，其中

$$
B(a,b,c,d)=(2a+d,2b+d,2c+d,d),\qquad X=(a,b,c,d)\in\mathbb Z^4.
$$

为证此坐标图，将归一化四元数写为整分子除以 $2^jD$，分子至少一项奇。由平方模八，分子分别有一、二、三、四个奇坐标时，模平方的二阶依次为 $0,1,0,2$。故层零为一个奇分母上的奇模整数，或奇分母上的四个严格半整数坐标。层一恰为奇分母上的两个奇整数坐标。后一情形将整数分子乘 $1+i$ 的共轭，在倍增坐标图中四坐标同奇偶。上述 $B$ 正是两情形的同奇偶整数坐标图，其逆取 $d=B_z$ 以及三个偶差 $(B_l-d)/2$。

$B(X)/2$ 的模平方为 $a^2+b^2+c^2+d(a+b+c)+d^2$。模二为 $r+rd+d$，其中 $r=a+b+c\pmod2$。其为奇数当且仅当 $(r,d\bmod2)\ne(0,0)$。将三种可能 $(1,0),(0,1),(1,1)$ 依次标记为 $k=0,1,2$。奇缩放保持这些余数，故 $(s,k)$ 为有理射线的内在数据。等价地，它记录去除层一因子 $1+i$ 后的整数或两种严格半整数 Hurwitz 余类。

对于原生门 $q\mapsto a q\bar b$，令 $A,B\in\{1,-1\}\subset\mathbb Z/3$ 分别为其倍增三爻旋子 $(1,\pm1,\pm1,\pm1)$ 的三个符号之积。精确续接律为

| 门 | 由 $(s,k)$ 出发的输出 |
|:--|:--|
| 原生 $(a,b)$ | $(s,k+(-1)^s A-B)$ |
| 左乘 $1+i$ | $(1-s,k)$ |
| 左乘 $1+j$ | $(1-s,k+(-1)^s)$ |
| 右乘 $1+i$ | $(1-s,-k)$ |
| 右乘 $1+j$ | $(1-s,1-k)$ |

第二坐标皆模三，逆门采用逆排列。归一化连接因子恰在源层为一时除以二。逆连接门的字面实现另有本身的分母二，实际执行须另行保留。

`CERT` 任意输入律有有限整数证书。定义 $Q_0(X)=B(X),Q_1(X)=(1+i)B(X)$。原生门的分子矩阵 $M$ 为 $Y\mapsto(2a)Y\overline{2b}$，清分母 $E=4$。连接门为指定的整数左或右乘，$E=2^s$。对每个门及源层，把每个坐标基向量 $e_l$ 的整数输出除入目标坐标图并验证 $M Q_s(e_l)=E Q_{s'}(v_l)$。四个解码列向量定义整数线性图 $C$，因线性分配得任意整数 $X$ 的恒等式。余数 $(a+b+c,d)\bmod2$ 的核由 $e_0+e_1,e_0+e_2$ 及所有整数向量的两倍生成。测试两个生成元及三个余类代表 $(1,0,0,0),(0,0,0,1),(-1,0,0,1)$ 即证任意 $X$ 的输出律。对全部 64 原生地址及八个正逆连接门，遍历两层，精确复算给出 576 个列恒等式、288 个核检查及 432 个代表检查，均为有限清分母整数等式及余数比较。随后由对字母归纳得到任意词定理。

更明确地，令 $P$ 为始于 $Q_s(X)$、含 $n$ 个原生门和 $m$ 个任一方向连接门的某前缀未约分整数输出。置 $s'=(s+m)\bmod2,e=\lfloor(s+m)/2\rfloor$。反复坐标图恒等式给出 $P=4^n2^e Q_{s'}(X')$。层零取 $T=P$，层一取 $T=\overline{(1+i)}P$，并置 $L=4^n2^{e+s'}$。于是 $T=L B(X')$。若 $k'=0$，全部坐标模 $2L$ 为零。若 $k'=1,2$，全部坐标模 $2L$ 为 $L$，且四坐标和模 $4L$ 分别为零或 $2L$。由此无需实数归一化即可恢复每一前缀的精确余类。

六状态是预测全部原生续接下归一化余类测试 $k=0$ 的最小数目。按 $(0,0),(0,1),(0,2),(1,0),(1,1),(1,2)$ 次序，六代表的整数输入 $Q_s(R_k)$ 为 $(2,0,0,0),(1,1,1,1),(-1,1,1,1),(2,2,0,0),(0,2,0,2),(-2,0,0,2)$。依次测试各单地址 $(2,1,14,7)$ 后，四比特签名为 $0110,1000,0001,1001,0100,0010$，两两不同。故任何更小确定性商均无法预测全部测试。特别地，地址 1 与 30030 在层零移位相同，在层一不同。在输入 $1$ 上先左乘 $1+i$ 再施这两个原生门，输出分别为 $1+k$ 与 $1+j$，后续原生余类测试能够区分。

两层上的四种原生移位对为 $(0,\pm1),(\pm1,0)$，各由十六个地址给出。故原生词生成两层独立的 $C_3$ 平移。左 $1+i$ 连接交换两层，左扩展排列群阶为 18，同构于 $S_3\times C_3$。右 $1+i$ 连接交换两层并取余类负号。两交换对合在独立平移坐标 $(A,B)$ 上分别翻转符号，给出阶 36 的 $S_3\times S_3$，这是对应 $S_4\times S_4$ 射影连接动作的精确算术商（核为两个 Klein 四元群）。加入半拍菱形 Householder 得到保持或交换两个三元素集的 72 阶群。这些动作使用指定归一化射影余类。

**字面整数前缀还读取尺度。** 对固定非零有理提升值保留 $h=v_2(N(q))$ 本身。正连接门将 $h$ 加一、逆连接门减一，原生门保持之。坐标均属二进有理数的性质在这些可逆二进矩阵下保持。若某一坐标约分后有奇分母，则每一字面整数门禁失败。对二进输入，由上述整数模平方图可知端点为整数当且仅当 $h>0$ 或 $h=0,k=0$。对包含初始值的每个前缀使用此判据即可确定字面全前缀执行。在正逆连接门下，阶与 $k$ 对任意端点续接均必要：用若干 $1+i$ 连接门或逆门将两个同阶状态调至阶零（保持 $k$），再用原生移位将恰一个余类送至零。若阶不同，将较高阶调至零，较低阶变为负。故有限射影商与字面积分性由精确可计算尺度计数连接。连续四个左 $1+i$ 连接门为 $-4I$，其射线动作恒等。对输入 $1$ 在此词后追加逆连接门得 $-2+2i$，而在空词后追加则得 $(1-i)/2$，仅前者通过整数门禁。当实际整数前缀属于物理执行的一部分时，64 门词代数保留额外算术数据。

## 收缩的三门闭路 {#resolution-fiber-clock-shrinking}

`ARGUED` 能否只用极小闭路读出纤维计时尺度？从 $q_0=w+ri$ 出发，其中 $w=\sqrt{1-r^2}$，$0<r<1$，连续执行地址 $30030$ 三次。三个顶点依次为 $w+ri,w+rj,w+rk$，再回到起点。用处方中的短轮圆大弧连接，三段的体角相同，为 $\alpha=\arccos(1-r^2)$。每段体轴是 $\bar q_{\rm start}q_{\rm end}$ 虚部的单位向量。其竖直分量平方依次为 $u,h,u$，其中 $u=(1-r^2)/(2-r^2)$、$h=r^2/(2-r^2)$。

在齐性 Berger 钟中，把总用时 $T_3$ 除以一段水平弧的标称用时 $a\alpha/v$，便得

$$
\frac{vT_3}{a\alpha}
=2\sqrt{1+((b/a)^2-1)u}+\sqrt{1+((b/a)^2-1)h}
\ \longrightarrow\ 1+\sqrt{2(1+(b/a)^2)} .
$$

极限取 $r\downarrow0$。随 $b/a>0$ 严格递增的极限读数可反演出该比值。在纤维尺度连续变化的模型中，三段弧均收缩到 $q=1$，于是同一极限给出 $b=f(i)$ 处的值。由于归一化时除以 $\alpha$，使用有误差的绝对时钟来取得这个精确极限，需要计时误差为 $o(\alpha)$（时间单位固定）。这里的预设圆弧在非轮圆度量中可以作为规定的实验路径。

取 $r^2=1/2$ 则三段权重都为 $1/3$，而 $\alpha=\pi/3$。用前述水平半圈时间 $T_H=\pi a/v$ 对照，在齐性模型中单次闭路的精确反演为 $b/a=\sqrt{3(T_3/T_H)^2-2}$。这提供了无需趋向零半径的独立标定。

## 读出后缀与观测窗口 {#suffix-observers-four-tick-measurements}

<a id="suffix-observers-eight-suffixes-distinguish-native-operators"></a>

**若事先知道未知算子由原生卦门生成，最少需要几种固定后缀实迹读数？** `MODEL` 在[拼接后缀的迹实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-native-suffix-traces-compose)中，候选为 $U=T(l,r)$，其中 $l,r$ 为带符号 Hurwitz 单位，且同时换号表示同一算子。以 $l$ 的第一个非零坐标为正选代表，共 $12\cdot24=288$ 个。由恒等算子起，每次左乘任一原生卦门并按此约定化简，最短字长 $0,1,2,3$ 的算子数依次为 $1,64,222,1$。各次实验只读取四维实迹，所有后缀在实验前固定。

`ARGUED` 把六个正负号转成 $0,1$（负为零，正为一），按左侧 $i,j,k$ 再右侧 $i,j,k$ 的顺序从最高位读到最低位，以这个二进制序号指代后缀。每个候选在后缀 $(\sigma,\tau)$ 上的整数读数是

$$
v_U(\sigma,\tau)=(l_0-\sigma\cdot\operatorname{Im}l)(r_0-\tau\cdot\operatorname{Im}r).
$$

依次使用序号 $5,12,19,30,32,42,49,63$，所得不同读数向量的数量依次为 $7,27,73,111,161,240,270,288$。因此八个后缀足够。最接近的两个向量在最大坐标差意义下相差一，单项绝对误差严格小于 $1/2$ 时逐项舍入即可恢复全部整数读数。

`ARGUED` 七个后缀的下界可用下列有限整数组合检验复算。对每对不同行 $(U,U')$ 建立 64 位掩码，其第 $j$ 位等于一当且仅当 $v_U(j)\ne v_{U'}(j)$。去重后有 7649 个掩码。删除包含另一个掩码为真子集的项，余 5800 个。一个后缀集合能辨认全部候选，恰当其比特掩码与每个保留掩码的按位与均非零。任一非空集合可将其中一个序号异或平移至零。左右两侧分别翻转固定的虚坐标符号会置换候选行，重新规范 $l$ 时把 $r$ 同时换号即可保持乘积。故只需查含零的七元集合。删除已被零号列区分的项，还剩 2389 个掩码。遍历 $\{1,\ldots,63\}$ 的六元子集，将每个子集加上零号列测试，共 $\binom{63}{6}=67945521$ 次，满足全部掩码者为零。因此八是此仪器对原生算子作非自适应精确辨认的最小设置数。

使用 Python 3.10 或更高版本，在书库根目录运行 `python3 books/omega-unification/replay/native-fixed-suffix-traces.py` 即可用整数重建 288 行读数。程序把含零号设置的其余六项分为两个三元组，对 39,711 个首组三元组逐一检验是否存在能区分全部算子的搭配。

- <a id="mirror-arc-two-labelled-native-chords-determine-zero-phase"></a> [知道每条弦来自哪个地址，能否找回无标签统计中丢失的零点相位方向？](appendix-g-native-population-clock-calibration.md#population-clock-two-labelled-native-chords-determine-zero-phase)

<a id="suffix-observers-seven-observer-selected-native-suffixes"></a>

**观察者保留上一读数，再决定接上哪个卦门，最坏情况下能节省几次实验？** `MODEL` 采用[原生算子的后缀实迹表](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-eight-suffixes-distinguish-native-operators)。未知的 288 个算子之一在各次重制中保持固定。每次重新制备，接上一个选定后缀，读取一个精确整数。观察者只用已经读到的值来决定下一设置。设置数按完整的实迹实验计，每个实迹仍需要其基准输入。

`ARGUED` 七次足够。第一步使用序号零。此后，对于每个后缀，把当前候选按其读数分组并将各组大小从大到小排列。只考虑能分出至少两组的后缀。选这列组大小字典序最小的后缀，平局取序号最小者。按实际读数保留对应组，直到候选唯一。直接用前面的整数表执行，深度 $1,2,3,4,5,6,7$ 的叶子数依次为 $2,0,30,64,116,60,16$。这合计覆盖全部 288 个算子。在均匀先验下该策略的平均实验数是 $1400/288=175/36$。

下界可用同一张表递推。以 $F(S,d)$ 表示在剩余 $d$ 次内能否区分候选集 $S$。单元素集为真，$d=0$ 且至少有两个候选时为假。其余情形，逐列检查是否存在某个后缀，使该列分成至少两个非空子集，且每个子集的 $F(\cdot,d-1)$ 都为真。每列至多七个整数值，可直接删去 $|S|>7^d$ 的状态。用候选行的位集记忆化即可复算。首列由符号翻转对称性可固定为零。在此首列上，读数 $-4,-2,-1,0,1,2,4$ 的组大小为 $1,16,64,126,64,16,1$。给各组再用五次实验，其递推值依次为真、真、真、假、真、真、真。首读为零的分支已排除总深度六。因此观察者按读数选门的最优最坏成本为七次，比全部预设后缀少一次。

<a id="suffix-observers-native-suffix-trace-error-distance"></a>

**读错或漏掉几项，观察者还能唯一恢复输运算子？** `ARGUED` 在[固定后缀实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-eight-suffixes-distinguish-native-operators)中，对同一算子独立制备，依次读完全部 64 个后缀。把 288 行整数读数视作码字。两个码字的汉明距离是同一设置给出不同读数的项数。为复算，按前文分式生成所有行，对每个无序行对 $(a,b)$ 累加 $\sum_{j=0}^{63}\mathbf1_{a_j\ne b_j}$。在 $41\,328$ 个行对中最小距离为 $20$，有 $1\,152$ 对达到。一个可直接核查的最近对为 $T(1,-t),T(i,-t)$，其中 $t=(1+i+j+k)/2$。左侧因子在四种左三爻上不同，右侧因子在五种右三爻上非零，乘积有 $4\cdot5=20$ 项不同。

若观察者知道哪些设置被漏掉，漏掉 $s$ 项并另有至多 $e$ 项任意错读时，所有算子都能唯一恢复的充要条件为 $2e+s<20$，这里 $e,s$ 为允许的非负整数上限。删掉坐标至多把最近距离降低 $s$，其余错误最多把读数从真行移开 $e$ 步。反过来，在最近对不同的项里先删去最多 $s$ 项，若余下至多 $2e$ 项，就能在两行之间分派这些位置，得到双方都可能产生的同一记录。因此全部设置可以保证纠正九次任意错读，或十九次已标记的漏读。

只使用书中顺序固定的八个设置时，最小汉明距离降为一，共有 $160$ 对只有一项不同。例子为 $T(i,-t)$ 和 $T(1,t)$，唯一差异在后缀编号 $12$。八项在精确读数下足以辨认全部算子；这个具体选择丢掉一项便可能无法辨认。

<a id="suffix-observers-three-windows-test-hidden-prime-axis"></a>

**若实验者不知道两条纬圈的共同转轴，几个预设方向一定能把它们与均匀球面区分？** `MODEL` 让[范数五弧的两纬圈分布](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-octant-prime-fourth-clock-measure)绕一个未知但固定的空间旋转整体转向。每个单位方向 $a$ 提供一个标量观测，即 $(a\cdot X)^4$ 的系综均值。均匀球面半径为 $\sqrt3$，此量恒为 $9/5$。

`ARGUED` 记纬圈轴为单位向量 $n$，$w=(a\cdot n)^2$。纬圈上横向角均匀且高度为独立的公平符号。在选定窗内，横向项的振幅为 $\sqrt{2(1-w)}$，纵向项的大小为 $\sqrt w$。展开四次幂并取平均，得到相对均匀球面的偏差

$$
p(w)=\frac{-3+30w-35w^2}{10},\qquad
\alpha,\beta=\frac{15\mp2\sqrt{30}}{35}.
$$

这里 $\alpha,\beta$ 是仅有的两个零点。任选两个不同且不平行的窗，把其中一个的方向号取到 $a\cdot b\ge0$，不影响四次读数。取 $n_0=\sqrt\alpha(a+b)/(1+a\cdot b)$，它在两窗上的投影均为 $\sqrt\alpha$，平方长度至多 $2\alpha<1$。加上垂直两窗的分量即可补成单位轴。因此两个窗可以同时失明，平行窗也只提供同一读数。

三个正交窗则足够。其 $w_1+w_2+w_3=1$。从 $\alpha,\beta$ 任取三个数，所得和到一的最小距离为 $g=(2\sqrt{30}-10)/35>0$，可由取 $\beta$ 的个数 $0,1,2,3$ 直接比较。至少一个 $w_i$ 到最近零点的距离为 $g/3$ 或更大，到另一零点的距离至少为 $(\beta-\alpha)/2$。由 $|p(w)|=(7/2)|w-\alpha||w-\beta|$，至少一个窗的绝对四次矩差达到 $(12-2\sqrt{30})/105$。这个保证适用于预设窗口与系综矩的比较。

## 八分球观测的时钟、方位与精度 {#octant-inversion-four-tick-measurements}

<a id="octant-inversion-octant-equal-clock-phase-interval"></a>

**在八分球中，知道钟份额以后，几何相位还有多少自由？** `MODEL` 在《量子几何》§30.7 的闭球面八分体取 $e_1,e_2$ 为两端点。把 §30.10 中线上的中转点推广到任意单位向量 $w=(x,y,z)$，其中 $x,y,z\ge0$。走最短大圆弧 $e_1\to w\to e_2$，沿直达弧折返。比较仪记录 $\det G(e_1,w,e_2)=z^2$ 及按该模型定义的底面钟份额 $1-z^2$。把这份额换算为随行钟的秒数仍需给出时空度规和行进时程。[八分球的定义](https://github.com/the-omega-institute/trureturing-books/blob/2c1bff7593f8085ff5ac9667624e4c8f0c0c2b7d/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) · [中线实验](https://github.com/the-omega-institute/trureturing-books/blob/2c1bff7593f8085ff5ac9667624e4c8f0c0c2b7d/books/quantum-geometry/zh/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)

`ARGUED` 设 $\Omega$ 为闭路所围的有向立体角，$t=\tan(|\Omega|/2)$，$r=\sqrt{1-z^2}$。球三角形公式给出 $t=z/(1+x+y)$，其中分子为三个顶点行列式的绝对值，分母为一加三个两两内积之和。固定 $0<z<1$ 时，八分球内可取得的全部值为

$$
\frac{z}{1+\sqrt2\,r}\ \le\ t\ \le\ \frac{z}{1+r}.
$$

因为 $x^2+y^2=r^2$，$x+y$ 在四分之一圆上连续取遍 $[r,\sqrt2\,r]$。中线 $x=y$ 取得最小相位幅度，边界 $xy=0$ 取得最大相位幅度。反过来，由 $z,t$ 可求和 $s=x+y=z/t-1$ 及积 $xy=(s^2-r^2)/2$，所以这两个读数把中转点确定到交换 $x,y$ 为止。

::: {.theorem #thm-ou-octant-ordered-trace title="有序三投影迹的 Bloch 公式" lean="D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.triple_bargmann_bloch"}
对任意 $u,v,w\in\mathbb R^3$，令 $P_u=(I+u\cdot\sigma)/2$，其中 $\sigma$ 为三个泡利矩阵。则
$$
\operatorname{tr}(P_uP_vP_w)=\frac{1+u\cdot v+v\cdot w+w\cdot u+i\,u\cdot(v\times w)}{4}.
$$
当三个向量都是单位向量时，这三个矩阵是量子比特的纯态投影。
:::

::: proof
将三个矩阵代入乘积并取迹。实部含三个两两内积，虚部是依赖次序的标量三重积，各项共用因子 $1/4$。完整证明由 Lean 内核检查。
:::

`MODEL` 在 $e_1$ 处相干复合同一闭路的正、反向振幅，取相同振幅增益并匹配动力学相位。设 $a=c\operatorname{tr}(P_{e_1}P_wP_{e_2})$、$b=c\operatorname{tr}(P_{e_1}P_{e_2}P_w)$，其中 $c\ne0$ 是两臂共同的复增益。平衡差端口记录功率份额 $D=|a-b|^2/[2(|a|^2+|b|^2)]$。在自旋半几何相位为 $\pm\Omega/2$ 的模型中，它等于 $\sin^2(\Omega/2)=t^2/(1+t^2)$。

`ARGUED` 令 $w=(x,y,z)$。上述有序迹的正、反向值分别为 $(1+x+y-iz)/4$ 与 $(1+x+y+iz)/4$。共同因子 $|c|^2$ 消去，得到 $D=z^2/[(1+x+y)^2+z^2]$。取 $w_0=(4/5,0,3/5)$ 与 $w_1=(12/25,16/25,3/5)$。两处 $1-\det G=1-z^2=16/25$，但相位斜率 $t$ 分别为 $1/3$ 和 $15/53$，暗端口概率分别为 $1/10$ 和 $225/3034$。因此在这一相干制备下，相同钟份额容许两种输运读数。

<a id="octant-inversion-octant-recover-two-leg-lengths"></a>

**总用时与几何相位合起来，能认出哪条路线？** `MODEL` 在[八分球的中转实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-octant-equal-clock-phase-interval)中，从 $e_1$ 经 $w=(x,y,z)$ 到 $e_2$，两段角长为 $a=\arccos x,\ b=\arccos y$。规定两段采用同一已知恒定角速度 $\omega>0$，途中和端点均不停等。实验室时钟给出总角长 $\ell=\omega T=a+b$。另做已标定的正反向干涉实验读出暗端口概率 $P=\sin^2(\Omega/2)$。

`ARGUED` 若中转点离开底边，即 $z>0$，这两个数已能重建无序的一对角长 $\{a,b\}$。令

$$
A=\cos(\ell/2),\qquad B=\cos((a-b)/2),\qquad K=\sqrt{2(1-P)}.
$$

由 $z^2=1-x^2-y^2$ 和 $\tan(|\Omega|/2)=z/(1+x+y)$，
$K=(1+x+y)/\sqrt{(1+x)(1+y)}=(1+2AB)/(A+B)$。
因 $z>0$，有 $\sin a\sin b>\cos a\cos b$，故 $\ell>\pi/2$ 且 $K-2A=(1-2A^2)/(A+B)>0$。于是 $B=(1-KA)/(K-2A)$，两段角长是 $\ell/2\pm\arccos B$。仅凭总用时和干涉读数，交换 $x,y$ 仍是同一读数；再记中转时刻 $a/\omega$，即可确定次序。当 $z=0$ 时所有底边中转点都给出 $\ell=\pi/2,\ P=0$。在恒速走过同一条直达弧的过程中，单靠这两项终点数据无法辨认在哪一处做过标记。

<a id="octant-inversion-quarter-turn-detector-resolution"></a>

**一次和两次正交的平均读数只差一点，观察切面可以有多大的方向差异？** `MODEL` 在[全起点赤道采样实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-all-starts-even-readout)中，每个起点 $p\in S^3$ 都产生两个平均数。令 $g$ 为同一端点读数的偶部减去球面均值，令 $Dg=(P-P^2)g$ 为两次实验的均值之差。以下的误差取所有起点上的归一化均方根。以 $g_d$ 表示 $g$ 的 $d$ 次球谐分量，记 $\|g\|_{H^{-1}}^2=\sum_{d\ge2}\|g_d\|_2^2/(d+1)^2$。这是单位三维球面上由 $1-\Delta$ 定出的标准范数。

`ARGUED` 均值差恰好控制一个负阶导数范数，最佳上下界为

$$
\frac45\|g\|_{H^{-1}}\ \le\ \|Dg\|_2\ \le\ \frac43\|g\|_{H^{-1}}.
$$

事实上，在 $d=2r$ 阶，令 $n=d+1$，一步采样的乘子是 $\lambda=(-1)^r/n$，故 $D$ 的乘子绝对值为 $(1-\lambda)/n$。在所有正偶阶，$1-\lambda$ 的最小值为 $4/5$，最大值为 $4/3$，分别在四阶和二阶取到。对正交分量平方求和即得双界。若只限制 $\|g\|_2=1$，可逐次选取越来越高阶的单个偶球谐，使 $\|Dg\|_2$ 趋零。

若仪器限定最高偶阶，[有限带宽的反演界](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-one-two-orthogonal-inverse-gain)给出该频带内从均值差恢复偶部的最佳误差放大系数。

<a id="octant-inversion-octant-small-excess-fringe"></a>

**总用时调成完全相同，靠近直达弧时需要多高的干涉精度？** `MODEL` 沿用[恒速、无停等的八分球钟与干涉实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-octant-recover-two-leg-lengths)。把中转点写为 $w=(\sqrt{1-z^2}\cos h,\sqrt{1-z^2}\sin h,z)$，其中 $0<h<\pi/2$。记 $\varepsilon=\omega T-\pi/2$ 为走完全程相对于直达弧多出的角长，$P$ 为正反向干涉的暗端口概率。

`ARGUED` 固定底面方位 $h$，令 $s=\cos h+\sin h$。当 $z$ 趋于零时，

$$
\varepsilon=\frac{z^2}{\sin(2h)}+O_h(z^4),\qquad
P=\frac{z^2}{(1+s)^2}+O_h(z^4).
$$

第一式由两段角长 $\arccos w_x+\arccos w_y$ 对 $z^2$ 在零处展开得到，两项的一阶系数分别是 $(\cot h)/2$ 和 $(\tan h)/2$。第二式来自 $P=z^2/[(1+w_x+w_y)^2+z^2]$。由于第一式对 $z^2$ 的导数在零处严格为正，对每个足够小的正 $\varepsilon$，该方位有唯一邻近底面的高度使总角长恰等于 $\pi/2+\varepsilon$。用 $\sin(2h)=s^2-1$ 消去高度，得

$$
P=\frac{s-1}{s+1}\,\varepsilon+O_h(\varepsilon^2).
$$

取两个底面方位 $(\cos h,\sin h)=(3,4)/5$ 和 $(5,12)/13$，分别调节高度至同一总用时。两路的暗端口概率依次为 $\varepsilon/6+O(\varepsilon^2)$ 和 $2\varepsilon/15+O(\varepsilon^2)$。它们之间的差为 $\varepsilon/30+O(\varepsilon^2)$。若总用时已知，每次概率读数的绝对误差至多为 $\eta$，两种预测区间互不相交当且仅当 $2\eta<|P_1-P_2|$。这两条路线的底面方位相隔一个固定角度，辨认它们所容许的概率误差却随多出的角长趋于零。

<a id="octant-inversion-octant-clock-error-one-ninth"></a>

**若时钟只报一个误差区间，干涉仪还能认出底面方位吗？** `MODEL` 在[两个固定底面方位的实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-octant-small-excess-fringe)中，读出的额外角长为 $e>0$，真实额外角长 $\varepsilon$ 可在 $[(1-\delta)e,(1+\delta)e]$ 内取值，其中 $0\le\delta<1$。这是相对于超出直达弧的角长的误差。对两个候选方位分别允许区间内的任意真实用时。先假定能精确读出暗端口概率。

`ARGUED` 令 $H=\sin\varepsilon$、$v=\sin(2h)$、$s=\cos h+\sin h$。给定真实用时和底面方位，所需离面高度满足精确公式

$$
z^2=\frac{H(H+v)}{1+Hv}.
$$

事实上，$-\cos(a+b)=\sqrt{(1-x^2)(1-y^2)}-xy=H$，两边移项平方得 $z^2=H^2+2Hxy$，而 $2xy=(1-z^2)v$。于是 $z^2=v\varepsilon+(1-v^2)\varepsilon^2+O_h(\varepsilon^3)$。代入精确概率 $P=z^2/[(1+s\sqrt{1-z^2})^2+z^2]$ 可得

$$
P_h(\varepsilon)=\frac{s-1}{s+1}\varepsilon+
\frac{-s^3+3s-1}{(s+1)^2}\varepsilon^2+O_h(\varepsilon^3).
$$

两方位 $(3,4)/5$ 和 $(5,12)/13$ 的一阶系数依次为 $1/6,2/15$，二阶系数为 $19/240,503/3900$。两条概率曲线在零附近都严格递增。故当 $e$ 充分小时，两预测区间之间的有符号间隔是 $P_1((1-\delta)e)-P_2((1+\delta)e)=(1-9\delta)e/30+O(e^2)$；正值表示可分，负值表示有重叠。在 $\delta=1/9$ 时一阶项消失，二阶项为 $-509e^2/5265$，仍有重叠。因此对固定的 $\delta$，在所有充分小的正 $e$ 上，精确概率读数能保证辨认方位的充要条件是 $\delta<1/9$。若概率本身还有绝对误差 $\eta$，应从该有符号间隔再减去 $2\eta$，才得到实测区间之间的间隔。
