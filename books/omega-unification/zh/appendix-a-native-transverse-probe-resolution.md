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

## 从八分体的钟份额到三转区间重构

<a id="mirror-arc-eight-octant-clock-metric"></a>

**静止钟和八组符号方向的钟率，能否确定任意分段匀速路线的固有时？** `MODEL` 在同一事件固定实验室坐标和空间轴的标尺。将《量子几何》§30.7 三个正交切割的八个符号用于速度标定：取 $v=s\epsilon$，其中 $\epsilon_i=\pm1$、$s>0$ 已知。另测静止钟。设局部固有时率平方来自洛伦兹度规，写为 $F(v)=(d\tau/dt)^2=A+2b\cdot v-v^\mathsf T C v$，其中 $A>0$、$C$ 对称正定。所有探测速率都取在类时域内，正的实测速率 $d\tau/dt$ 平方后给出 $F$。这个假设给出了钟的物理意义。[§30.7 八分球切割](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)

`ARGUED` 将八个 $F(s\epsilon)$ 作等权符号平均。常数项为 $A-s^2\operatorname{tr}C$；乘 $\epsilon_i$ 后的平均为 $2s b_i$；乘 $\epsilon_i\epsilon_j$（$i\ne j$）后的平均为 $-2s^2 C_{ij}$。乘三符号积后的平均为零，可作一致性检查。静止钟给出 $A$，故尚不可见的恰是对角、迹为零的二维扰动。再测 $v=s e_1,s e_2$ 便得到 $C_{ii}=(A+2s b_i-F(s e_i))/s^2$（$i=1,2$），第三项由迹确定。任一额外的固定速度只对这两个自由度给出一个线性条件；在空间矩阵 $C$ 正定的开集内仍可作小的非零扰动而保持全部已测读数。因此在两个额外选定的速度上测钟率，是恢复局部度规所需的最少补测。

将系数取为常数，可把差别带回有共同起终点的路径。取 $A=1,b=0,C=\operatorname{diag}(1+\delta,1-\delta,1)$，$|\delta|<1$，$0<s<1/\sqrt3$。静止与八个方向的钟率在所有这些度规中逐一相同。选择总实验室时长 $T$，对于只取原有已测速度的分段路线，在这些常系数下，已知各段实验室时长即可将固有时逐段相加。现在引入原八组方向之外的速度。一条路线以 $s e_1$ 行进 $T/2$，再用 $-s e_1$ 返回 $T/2$，另一条沿 $e_2$ 作同样往返。两条钟分别积累 $T\sqrt{1-(1+\delta)s^2}$ 和 $T\sqrt{1-(1-\delta)s^2}$。它们在 $\delta=0$ 相等，$\delta\ne0$ 时分开。端点事件和总实验室时间已经匹配，改变观察方向还能查出原有八个钟读数遗漏的空间各向异性。

<a id="mirror-arc-common-endpoint-clock-reconstruction"></a>

**只读到达终点的钟，能否恢复途中何时沿哪个方向变慢？** `MODEL` 在[八分球钟实验](#mirror-arc-eight-octant-clock-metric)的固定实验室标架上取空间均匀、随时间变化的度规：$A=1,b=0,C(t)=\operatorname{diag}(1+d(t),1-d(t),1)$。设 $d$ 连续、以 $T$ 为周期、$|d|<1$，$0<s<1/\sqrt3$。在时长 $T$ 的每次重复制备中，用速度 $s e_1$ 走一个长为 $T/2$ 的可移动时间窗，窗外用 $s e_2$；时间窗在模 $T$ 的圆上从 $c$ 开始。若窗跨过零点，就在同一次实验的开头和末尾沿第一轴走。所有路线从原点出发并到达同一事件 $(T,sT/2,sT/2,0)$。记末钟总固有时为 $R(c)$。实验需要可重现的度规时程和标定过的实验室切换时刻。

`ARGUED` 置 $a=1-s^2$，两轴钟率为 $f_1(t)=\sqrt{a-s^2d(t)}$ 和 $f_2(t)=\sqrt{a+s^2d(t)}$，记 $r=f_1-f_2$。则

$$
R(c)=\int_0^T f_2(t)\,dt+\int_c^{c+T/2}r(t)\,dt,\qquad
R'(c)=r(c+T/2)-r(c).
$$

若各向异性每半周期反号，即 $d(t+T/2)=-d(t)$，则 $r(c)=-R'(c)/2$。由 $f_1^2+f_2^2=2a$ 和 $f_1^2-f_2^2=-2s^2d$ 可直接反解

$$
d(c)=\frac{R'(c)}{2s^2}\sqrt{a-\frac{R'(c)^2}{16}}.
$$

因此只要知道精确的全体末钟读数 $R(c)$，就可逐点恢复这种反号的时程。所有八分球方向 $s\epsilon$ 的瞬时平方钟率却始终是 $1-3s^2$，与 $d$ 无关。

半周反号是一项实质性条件。任取 $0<d_0<1$，两种时程 $d(t)=\pm d_0\sin(4\pi t/T)$ 具有半周期 $T/2$。每个移动窗都包括 $r$ 的一个完整周期，而两种时程在这个周期上只相差一次平移，故两者的 $R(c)$ 完全相同且不随 $c$ 改变。这个对照把已知端点、终点钟读数与中途速率的可辨识范围分开了。

<a id="mirror-arc-clifford-common-endpoint-clock-carrier"></a>

**共端点的两轴钟实验能否放在克利福德环面上，并回到同一条霍普夫纤维？** `MODEL` 在单位球面 $S^3\subset\mathbb C^2$ 上取 $q=(e^{i\alpha},e^{i\beta})/\sqrt2$，初态 $q_0=(1,1)/\sqrt2$。取 $0<s<1/\sqrt3$。在 $S\subset[0,T]$ 的各时段，令 $(\dot\alpha,\dot\beta)=(\sqrt2s,0)$；在补集令其为 $(0,\sqrt2s)$，两个集合各占总时长的一半。每一段均为环面坐标圆上的弧。时空度规取 $-dt^2+h_t$，其中 $h_t$ 是 $(1+d(t))|dz_1|^2+(1-d(t))|dz_2|^2$ 在球面切空间上的限制，$d$ 连续且 $|d|<1$。[§38.18 的克利福德与霍普夫几何](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

`ARGUED` 置 $\theta=sT/\sqrt2$。每条路线的两个相位角都增加 $\theta$，旋子精确到达同一末态 $e^{i\theta}q_0$。在 $H(q)=(2\Re(z_1\bar z_2),2\Im(z_1\bar z_2),|z_1|^2-|z_2|^2)$ 下，投影在赤道，其相位 $\alpha-\beta$ 有零净增量，闭合且绕数为零。标准圆球霍普夫联络 $A_0=\Im(\bar z_1dz_1+\bar z_2dz_2)$ 在环面上等于 $(d\alpha+d\beta)/2$。因此 $A_0(\dot q)=s/\sqrt2$ 在每个运动段恒定，积分为 $\theta$。两种圆弧方向的瞬时固有时率分别为 $\sqrt{1-s^2-s^2d(t)}$ 和 $\sqrt{1-s^2+s^2d(t)}$，按其运行时段积分即得到[共同终点的钟记录](#mirror-arc-common-endpoint-clock-reconstruction)。

还可以用 $h_t$ 来指定另一种水平输运。取纤维生成元 $V=(iz_1,iz_2)$，在空间方向置 $A_d=h_t(V,\cdot)/h_t(V,V)$，在实验室时间方向置 $A_d(\partial_t)=0$。环面上 $h_t(V,V)=1$，因而沿路径有

$$
\int A_d=\theta+\frac{s}{\sqrt2}\int_0^T(2\mathbf1_S(t)-1)d(t)\,dt .
$$

从 $q_0$ 出发沿同一投影的水平提升在 $e^{-i\int A_d}q(T)$ 结束。在这个模型中，可以比较旋子端点、投影绕数、所选联络给出的水平提升相位，以及随身钟沿路线积累的固有时。实验若要读取水平相位，还需一个标定过的相位参照以及与其比较的操作。

<a id="mirror-arc-joint-clock-hopf-phase-history"></a>

**在同一条霍普夫纤维上会合，同时读随身钟和水平输运，能否确定沿途的整体时程？** `MODEL` 采用[克利福德环面的双圆弧路线](#mirror-arc-clifford-common-endpoint-clock-carrier)，对每个长度为 $T/2$ 的有限区间并 $S$ 测量两项数据：末钟 $R_d(S)$ 和度规所定联络的水平末端相位 $U_d(S)\in U(1)$。允许相位只读到模 $2\pi$。实验室时程和标定速度 $s$ 在每次制备中复现。令 $\sigma_S=2\mathbf1_S-1$、$a=1-s^2$、$g(x)=\sqrt{a-s^2x}-\sqrt{a+s^2x}$。连续时程 $d$ 的值在 $(-1,1)$ 内。

`ARGUED` 给出相同全部两类记录的两个时程若有一个非常数，两者必逐时刻相等。证明可用短区间的交换。令两条设置除等长小区间 $I,J$ 的一次互换之外完全相同，比较两时程各自的水平相位之比。依据环面上的联络公式，若两时程 $d,\tilde d$ 数据相同，则

$$
\sqrt2s\left(\int_I(d-\tilde d)\,dt-\int_J(d-\tilde d)\,dt\right)
 \ \in\ 2\pi\mathbb Z .
$$

区间长度趋零时左侧趋零，足够短时它只能为零。除以长度取极限可知 $\tilde d=d+k$，$k$ 为常数。对同两条设置相减末钟读数，完全相同的交换论证又给出 $g(\tilde d)-g(d)$ 为常数。

非常数连续 $d$ 的值域包含一段具有内点的区间，因而 $g'(x+k)=g'(x)$ 在该区间的内点成立。这里 $g'(x)=-s^2[(a-s^2x)^{-1/2}+(a+s^2x)^{-1/2}]/2$ 随 $|x|$ 严格递减。在整段上 $|x+k|=|x|$ 只能有 $k=0$。若 $d$ 恒定，各半程对输运贡献的各向异性项抵消，末钟之和由 $\sqrt{a-s^2d}+\sqrt{a+s^2d}$ 确定，其值随 $|d|$ 严格下降。此时 $d$ 与 $-d$ 给出完全相同的联合记录，除此之外没有别的时程。辨识结果要求能改变路线、获取全部这些精确读数；其中一项是角相位，论证直接处理了它的缠绕。

<a id="mirror-arc-three-turn-clock-and-phase-sufficiency"></a>

**同端点实验至少要允许几次直角转向，才能辨认每个连续的非恒定度规时程？** `MODEL` 在[克利福德环面的钟与相位实验](#mirror-arc-joint-clock-hopf-phase-history)中，每条路共走实验室时间 $T$，沿两条正交坐标线各走 $H=T/2$。取 $0<s<1/\sqrt2$、连续 $|d(t)|<1$，令 $S$ 为走第一轴的时间集。只数出发和到达之间的转向。实验员可以在各次重复中改变转向的时刻，读取终点固有时及有共同相位基准的水平输运。三次是精确读数下的最小转向上限。

`ARGUED` 设 $d,\tilde d$ 的全部读数相同。对相位取 $f=\tilde d-d$，对钟取 $f=g(\tilde d)-g(d)$，其中 $g(x)=\sqrt{1-s^2-s^2x}-\sqrt{1-s^2+s^2x}$。在任一连续改变的路径族内，两次设置的读数相减，给出 $\int_S f(t)\,dt$ 与设置无关。相位的比例系数绝对值为 $\sqrt2s$，模 $2\pi$ 的读数足以推出该结论，因为连续变化的整数绕数只能恒定。沿第一轴连续走 $[b,b+H]$ 最多转两次。对起点 $0<b<H$ 求导得到 $f(b+H)=f(b)$。故任一盲区时程差在整个观测区间内以 $H$ 为周期延拓。

取 $0<a<H$，再走三次转向的路径

$$
S(a,b)=[0,a]\cup[b,b+H-a],\qquad a<b<a+H .
$$

对 $b$ 求导得 $f(b+H-a)=f(b)$。此处 $b$ 走过完整的半周期，故周期延拓后的 $f$ 对每个 $0<a<H$ 都具有周期 $H-a$，连续性给出 $f$ 恒定。相位因此确定 $\tilde d=d+k$，钟又给出 $g(d+k)-g(d)$ 恒定。若 $d$ 非恒定，其值域含有开区间，在该区间上 $g'(x+k)=g'(x)$。$g'$ 随 $|x|$ 严格递减，故 $k=0$。常值时程仅余 $d$ 与 $-d$ 的符号歧义，终点钟确定其绝对值。

为何两次仍不够？取 $d_\pm(t)=\pm\epsilon\sin(4\pi t/T)$，$0<\epsilon<1$。至多两次转向时，$S$ 或其补集总是一段长度 $H$ 的区间。两个时程的相位修正均为零，钟读数也相同，因为完整半周期内积分的两种轴向速率在换号时正好互换。改用 $S=[0,T/4]\cup[T/2,3T/4]$，两时程对度规联络积分的修正分别为 $\pm\sqrt2s\epsilon T/\pi$。取 $\epsilon$ 足够小便能在圆值相位上读出差别。此结果给出每条路径的转向数上限，恢复任意连续时程仍使用一族精确实验。

<a id="mirror-arc-three-turn-minimum-dwell-invisible-intervals"></a>

**若每次转向后都必须沿选定方向走满一段时间，哪些时刻的度规差还能辨认？** `MODEL` 在[至多三次转向的同端点实验](#mirror-arc-three-turn-clock-and-phase-sufficiency)中，令每条直线方向的运动段，包括首段和末段，都至少持续 $h>0$。每轴总时长仍为 $H=T/2$，取 $h<H/2$。对第一轴起步的三转向路线，四段时长依次是 $a,c,H-a,H-c$，其中 $a,c$ 可在 $[h,H-h]$ 内独立变化。沿另一轴起步只交换轴名。

`ARGUED` 设两连续时程的终点相位在所有允许路线上相同，记其差为 $f$。第一轴时间集为 $[0,a]\cup[a+c,H+c]$。在参数矩形内连续变动时，模 $2\pi$ 的相位等式使下式保持恒定。

$$
F(a,c)=\int_0^a f(t)\,dt+\int_{a+c}^{H+c}f(t)\,dt .
$$

两偏导为零给出 $f(a)=f(a+c)=f(H+c)$。由于 $a,c$ 可独立选择，在所有能发生转向的时刻

$$
K_h=[h,H-h]\ \cup\ [2h,2H-2h]\ \cup\ [H+h,2H-h]
$$

上，$f$ 都取同一个常数。端点处用连续性。滑动半窗的两次转向和单独的中点转向已落在此并集内。因此相位确定 $K_h$ 上各时刻之间的度规差。当 $h\le T/6$ 时三个区间首尾相接或重叠，得到完整的 $[h,T-h]$。当 $T/6<h<T/4$ 时，中间又出现两个开隙 $(H-h,2h)$ 和 $(2H-2h,H+h)$。

每条允许路线在 $K_h$ 的每个补区间内始终沿同一轴运动。在任一这样的开隙内选一个有紧支撑的非对称光滑脉冲 $d$，把脉冲在该隙内作时间反转，并在其余时间保持相同。新旧时程逐点有差异，但该隙上的 $\int d$ 和两轴固有时率各自的积分均保持不变。于是全部相位读数和全部终点钟都相同。任意正的最短停留时间都会在出发和抵达附近留下这种歧义。

<a id="mirror-arc-finite-grid-three-turn-reconstruction"></a>

**把一拍切成有限格，怎样从终点相位重建每格的平均度规差？** `MODEL` 在[同端点环面实验](#mirror-arc-clifford-common-endpoint-clock-carrier)中，把 $T$ 等分为 $2N$ 格，$N\ge2$，格长 $\Delta=T/(2N)$。从零编号，以 $D_i$ 记第 $i$ 格内 $d(t)$ 的平均值。各次实验共享一个未知的相位零点，观测量取两次终点相位之差。选定相位方向使交换第一轴时间格 $i\to j$ 所得角增量为 $\sqrt2s\Delta(D_j-D_i)$。若每个相位的角误差至多 $\eta$，且 $2\sqrt2s\Delta\max_i|D_i|+2\eta<\pi$，每次交换的主值都能读出正确的实数分支。

`ARGUED` 做两组实验，每次在指定格走第一轴，其余时间走第二轴。第一组为滑动半窗 $W_k=\{k,\ldots,k+N-1\}$，$0\le k\le N$。从 $W_i$ 移到 $W_{i+1}$ 测得 $D_{i+N}-D_i$。第二组以 $r=N-1$ 为参考格，取 $Q_j=(W_0\setminus\{r\})\cup\{N+j\}$，$0\le j<N-1$。从 $W_0$ 移到 $Q_j$ 测得 $D_{N+j}-D_r$。这里每个角差都除以 $\sqrt2s\Delta$。两组共 $2N$ 个设置，每条路线至多三次转向，与原来路径有同一旋子终点和同一实验室总时间。

把格当作顶点，所测的 $2N-1$ 个差构成一棵树。每个后半拍顶点都直接连到 $r$，其中末格通过第一组的最后一次交换连到 $r$。每个其余的前半拍顶点都连到自己的后半拍对应点。因此从 $r$ 最多经过两条边便能恢复每个 $D_i-D_r$，逐格误差至多 $4\eta/(\sqrt2s\Delta)$。在只读相位差的实验中，$K$ 个设置至多给出 $K-1$ 个独立实对比，而全部格平均差有 $2N-1$ 维。在任何可局部解缠的开集内至少需要 $2N$ 个设置。取 $N=32$ 得到一项具体的 64 格设计，任意格内波形只通过其平均值进入读数。

## 素数读出、有理密度与换序窗口

<a id="mirror-arc-two-rational-isochrones-read-primes"></a>

**只切换两条严格等时的有理路径，能从端口计数读出哪项素数信号？** `MODEL` 使用[最小分母重合中的两条路线](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-first-rational-same-duration-pair)。它们的角长均为 $\arccos(-1/9)$。在相同角速度下走完正向中转路线，再沿直达弧返回，或反向走完整个闭路，两种制备有相同的总用时。暗端口概率分别为 $p_+=1/50$、$p_-=961/97682$。记 $\Delta=p_+-p_->0$，$\bar p=(p_++p_-)/2$。

`ARGUED` 固定整数 $m\ge2$。按升序输入外部给定的正零点纵坐标 $\gamma_j$，计解析重数。置 $A_0=K_0=0$，更新 $A_j=A_{j-1}+(1+\cos(\gamma_j\log m))/2$、$K_j=\lfloor A_j+1/2\rfloor$。增量 $b_j=K_j-K_{j-1}$ 只取零或一。一时制备 $p_+$ 路，零时制备 $p_-$ 路。于是对每个前缀，$\sum_{j\le n}(2b_j-1)-\sum_{j\le n}\cos(\gamma_j\log m)=2(K_n-A_n)$ 的绝对值至多为一。以 $T=284$ 为界，共有 $128$ 行；对于 $m=2,4,6$，选取正路的次数分别为 $54,56,64$。

每行只做一次独立端口试验，记暗端口点击为 $Y_j=1$，否则 $Y_j=0$。在 $N=N(T)$ 个输入上构造

$$
S_T=\frac{2}{\Delta T}\left(\sum_{j=1}^{N}Y_j-N\bar p\right).
$$

因为 $\mathbb E Y_j=p_-+\Delta b_j$，确定性舍入使 $\mathbb E S_T$ 与 $T^{-1}\sum\cos(\gamma_j\log m)$ 之差至多为 $1/T$。由独立性和伯努利方差上界，$\operatorname{Var}S_T\le N/(\Delta^2T^2)$。[书库的经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)与[附录 C.1 的固定频率显式公式](appendix-c.md)给出均值极限 $-\Lambda(m)/(2\pi\sqrt m)$。因 $N(T)=O(T\log T)$，$S_T$ 也均方收敛到这一极限。素数幂频率通过外部零点与路径选择程序进入实验；时钟在每一行给出相同读数。

<a id="mirror-arc-octant-fixed-clock-elliptic-density"></a>

**在第一次有理重合的总用时上，干涉概率只有两种吗？** `MODEL` 保持[等时有理路径实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-first-rational-same-duration-pair)的速度、端点与复合约定，固定 $H=-\cos\ell=1/9$。按 $0\le x\le y$ 表示每个无序中转点，记 $u=x+y,\ v=y-x$。

`ARGUED` 所有有理路径的暗端口概率在下列闭区间中稠密，右端可精确达到，左端可任意逼近：

$$
\left[\frac{9-4\sqrt5}{18},\ \frac1{50}\right].
$$

由单位球约束和 $z^2=H^2+2Hxy$ 有 $45u^2+36v^2=80$、$z^2=u^2/8-1/9$。用下式参数化从中线 $v=0$ 到边界 $x=0$ 的实曲线：

$$
u=\frac{4(1-5t^2)}{3(1+5t^2)},\quad
v=\frac{20t}{3(1+5t^2)},\quad
Z=3z(1+5t^2),\qquad
Z^2=25t^4-30t^2+1 .
$$

此处 $0\le t\le(\sqrt{45}-5)/10$，取 $Z>0$。在 $t>0$ 时令 $b=2(Z+1)/t^2,\ X=b-10,\ Y=t(b^2-100)/2$，代入得椭圆曲线 $Y^2=X^3-400X$。逆变换为 $b=X+10,\ t=2Y/(b^2-100),\ Z=bt^2/2-1$。分母为 $147$ 的那条路径对应点 $S=(180,2400)$。切线斜率为 $121/6$，故倍点 $2S$ 的横坐标为 $1681/36$。Nagell–Lutz 定理给出整系数非奇异短 Weierstrass 方程上有理挠点的坐标为整数，因此 $S$ 的阶无限。[整性定理](https://math.mit.edu/classes/18.783/2025/ProblemSet3.pdf)

实曲线上包含无穷远点的连通分支是圆群，在本例包含 $X>20$ 的支。上述全部 $t>0$ 的八分球弧均满足 $X>20$，因为 $t<1/5$ 且 $Z>0$。无穷阶点 $S$ 的整数倍在这一分支中稠密。对参数区间的每一内点取其小邻域，逆变换连续且保有 $0<x<y,\ z>0$，所以有理倍点给出的有理中转点稠密填入实弧。[实椭圆曲线的群结构](https://abel.math.harvard.edu/~elkies/M223.24/index.html)

最后，$\tan^2(|\Omega|/2)=(u^2/8-1/9)/(1+u)^2$ 随 $u$ 严格增加，而 $P=\tan^2(|\Omega|/2)/(1+\tan^2(|\Omega|/2))$。中线点 $(2,2,1)/3$ 达到 $1/50$。另一端的点是 $(0,4\sqrt5/9,1/9)$，其概率为 $(9-4\sqrt5)/18$，其中转点坐标含无理数。因而在给定总用时下，限制制备为有理数仍能逼近两端之间每一个输运读数。

<a id="mirror-arc-octant-swap-shutter-time"></a>

**总时钟和干涉仪都认不出两段弧的先后，何时拍一张位置照片最有效？** `MODEL` 在[八分球路径反演实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-octant-recover-two-leg-lengths)中比较 $w=(x,y,z)$ 和 $w'=(y,x,z)$，其中 $0<x<y,\ z>0$。已知两种备选制备，使用同一个固定坐标架和无停等的恒速时钟。令 $a=\arccos x>b=\arccos y$、$\ell=a+b$、$H=-\cos\ell$，以角时间 $t=\omega T$ 对齐同步位置。记两位置的欧氏弦距为 $D(t)$。

`ARGUED` 两个最优观察时刻恰好是 $b$ 和 $a$，即两种候选各自到达中转点的时刻。令 $C=\ell/2,\ d=(a-b)/2$，则

$$
D(C)=\frac{\sqrt2\,H\sin d}{\sin a},\qquad
D(a)=D(b)=D(C)\sqrt{1+\frac{z^2}{H^2}}.
$$

在 $0\le t\le b$，两路都从 $e_1$ 沿大圆出发，弦距是两初速度方向之差的范数乘以 $\sin t$，严格增加。交换首尾与两坐标即得最后一段严格减少。在 $b\le t\le a$，两位置分别为

$$
\left(\cos t,\frac{y\sin t}{\sin a},\frac{z\sin t}{\sin a}\right),\qquad
\left(\frac{y\sin(\ell-t)}{\sin a},\cos(\ell-t),\frac{z\sin(\ell-t)}{\sin a}\right).
$$

用 $H\cos(a-b)=z^2$（由两角和差的余弦相乘可得）展开平方，得到 $D(t)^2=2[H^2\sin^2d+z^2\sin^2(t-C)]/\sin^2a$，故中段距中点越远，弦距越大。若同步照片的位置误差限于半径 $\eta$ 的球，两候选的误差球恰在 $D(t)>2\eta$ 时分离。固定非中线的底面方位 $0<x/\sqrt{1-z^2}<y/\sqrt{1-z^2}$，令 $z\downarrow0$。此时 $d$ 有非零极限，$H$ 按 $z^2$ 的量级趋零，最佳快门的弦距为 $z$ 的量级，在全程中点拍摄则只有 $z^2$ 的量级。
