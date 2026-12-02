# D.5 射线目录与镜像对比度

[矩形上的三元比较](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-ternary-rectangle)引出一个更一般的问题。给定一组射线，观察者可以恢复哪些符号，需要多少次运算？答案取决于射线目录、所要求的对比度，以及最终读数所用的参照。

## D.5.1 有符号旋量与射线的次序比较 {#mirror-ou-native-ternary-projective-reading}

`MODEL` 若仪器只读旋量射线，可用射影重叠 $P(U,V)=\langle U,V\rangle^2$ 比较两个终点。三元运算在射线上良定义，因为任一输入变号只会使输出整体变号。用上式两种次序的结果分别与 $C$ 比较，得到

$$
P_\pm=(S\pm D)^2,\qquad P_+-P_-=4SD,\qquad
S=G_{QA}G_{BC}+G_{QB}G_{AC}-G_{QC}G_{AB}.
$$

任意一个代表元变号都会同时翻转 $S,D$，故两个读数及其差均与代表元无关。这一项有序射影检验能区分两种补角当且仅当 $SD\ne0$。例如取 $Q=1,A=i,B=j,C=k$，四个旋量两两正交，$D=1$ 而 $S=0$。两种补角为 $k,-k$，有符号的 AXIOM-Ω 读数为一与零，射影读数都为一。这个例子在保持满秩时仍丢失次序信息。

在上述原生矩形上令 $h=\sin^2a\sin^2b$。正确补角和反向补角的射影读数差的模为 $4h(1-h)$。因此每个严格锐角的非退化矩形都可由此读数辨别两种补角。当 $a=b=\pi/2$ 时，极限矩形的四个顶点两两正交，射影差又降为零。对于两条都很短的边，差的首项为 $4a^2b^2$，给出读出次序所需分辨的尺度。

## D.5.2 射线目录缺少哪些符号？ {#mirror-ou-ray-gram-cycle-signs}

[射线目录缺少哪些符号？](ch03-s04-s01-finite-signed-hopf-grid.md#hopf-ray-ou-ray-gram-cycle-signs)

## D.5.3 多一次三元运算能提高多少分辨率？ {#mirror-ou-ray-three-step-optimum}

[多一次三元运算能提高多少分辨率？](ch03-s04-s01-finite-signed-hopf-grid.md#hopf-ray-ou-ray-three-step-optimum)

## D.5.4 两个镜像上的联合可达闭包 {#mirror-ou-mirror-joint-reachability}

[两个镜像上的联合可达闭包](ch03-s04-s01-finite-signed-hopf-grid.md#hopf-ray-ou-mirror-joint-reachability)

## D.5.5 只能逼近满幅的有理射线例子 {#mirror-ou-ray-congruence-obstruction}

[只能逼近满幅的有理射线例子](ch03-s04-norm-thirty-ray-contrast.md#hub-ou-ray-congruence-obstruction)。

## D.5.6 平方范数为三十时，读数能精确相差一吗？ {#mirror-ou-norm30-mod-four}

[平方范数为三十时，读数能精确相差一吗？](ch03-s04-norm-thirty-ray-contrast.md#hub-ou-norm30-mod-four)。

## D.5.7 按整数高度计数，哪些中心只能逼近满幅？ {#mirror-integer-hub-height}

[按整数高度计数，哪些中心只能逼近满幅？](ch03-s04-norm-thirty-ray-contrast.md#hub-integer-hub-height)。

## D.5.8 缩短中心弧时，需要多少次操作才能分辨镜像？ {#mirror-shrinking-arc-cost}

[缩短中心弧时，需要多少次操作才能分辨镜像？](ch03-s04-norm-thirty-ray-contrast.md#hub-shrinking-arc-cost)。

## D.5.9 有限次能恰好分辨的中心，也可以任意靠近恒等射线吗？ {#mirror-finite-unit-contrast}

[有限次能恰好分辨的中心，也可以任意靠近恒等射线吗？](ch03-s04-norm-thirty-ray-contrast.md#hub-finite-unit-contrast)。

## D.5.10 原始读数已经相差一时，算术探针能保留多少？ {#mirror-ou-ray-rh-binary-transport}

`MODEL` 让有序旋量比较先生成经典比特 $X$，镜像上其点击概率为 $P_+,P_-$。用同一增益 $g>0$ 把该比特转换为时钟滞后 $gX$，再从全带宽中心泊松谱抽取独立的带符号零点纵坐标 $\Gamma$。探针以概率 $(1-\cos(gX\Gamma))/2$ 输出点击 $Y=1$。只看算术探针时，两种输入的间隔满足

$$
r(g)=\frac{1-F_\eta(g)}2,\qquad
|\Pr_+(Y=1)-\Pr_-(Y=1)|=r(g)|P_+-P_-|.
$$

全谱各零点都有正质量，且任一固定非零增益处零点的相位在圆周均分布，所以 $0<r(g)<1$。因此即使平方范数 $12$ 的三步几何比较给出零与一，经过这一次算术投影后，也有正概率把输入的一读成零。

可以定量控制该损失。每次读出时令 $g$ 独立均匀分布于 $[0,G]$，$G>0$。若 $\gamma_1$ 是最小正零点纵坐标，给定 $X=1$ 的平均点击概率 $r_G$ 满足

$$
r_G=\tfrac12\!\left(1-\mathbb E\,\frac{\sin(G\Gamma)}{G\Gamma}\right),
\qquad |r_G-\tfrac12|\leq\frac{1}{2G\gamma_1}.
$$

在物理上假设同一经典比特可保留。给它作 $k$ 次条件独立读出，出现任一次点击就输出一，所得间隔恰为 $[1-(1-r_G)^k]|P_+-P_-|$。例如 $G\geq2/\gamma_1$ 时，损失比例至多是 $(3/4)^k$。即使几何制备本来就完全可分，这个算术通道的满幅也只能由不断增加的独立读出逼近。

另一种观测次序会改变成本。采用下文[带偏置的算术比较](#mirror-ou-ray-rh-biased-comparison)，将几何概率的预测值先转换为时钟滞后，再作零点探测。设几何读数差为 $\Delta>0$，增益为固定的 $g>0$。按两种预测作中心化并加已知偏置后，候选滞后为 $0,2\lambda$，其中 $\lambda=g\Delta/2$。零滞后从不点击。对另一个候选，每次独立读出的点击概率是 $u=(1-F(2\lambda))/2$；只要 $0<u<1$，要把漏检概率压至 $\alpha\in(0,1)$ 以下或等于它，所需的最少次数是 $\lceil\log(\alpha)/\log(1-u)\rceil$。

`ARGUED` 对前面的素数中心 $h_p$，两次操作的共轭测试给出 $\Delta=16p/(p^2+3)^2$，故 $\lambda\sim8g/p^3$。全带宽中心泊松谱满足 $1-F_\eta(t)\sim c_\eta|t|\log(1/|t|)$。若把谱截在固定带宽 $B$ 内并重新归一化，要求带内有正质量，记二阶矩为 $V_B>0$。有限谱给出 $1-F_B(t)=V_Bt^2/2+O(t^4)$。于是两种探针在固定漏检率下所需的独立读出次数分别满足

$$
M_{\rm full}\sim \frac{\log(1/\alpha)}{24g c_\eta}\frac{p^3}{\log p},
\qquad
M_B\sim\frac{\log(1/\alpha)}{64g^2 V_B}\,p^6 .
$$

若先以 $O(\log p)$ 次可复用的三元操作执行上述乘方测试，则 $\Delta\to1$，全带宽点击概率趋于 $(1-F_\eta(g))/2>0$。此时足够的独立读出次数对 $p$ 有一致上界。有界谱满足 $F_B(g)<1$ 时也有这个结论。这里假设仪器能实现给定的增益和依赖预测值的偏置；所计数的是独立读出，物理时长还取决于制备、标定及每次读出的耗时。

## D.5.11 原生四面体中心的精确满幅读数 {#mirror-ou-ray-native-joint-subgroup}

[原生四面体中心的精确满幅读数](ch03-s04-s01-finite-signed-hopf-grid.md#hopf-ray-ou-ray-native-joint-subgroup)

## D.5.12 哪些四维射线目录确实需要第二次合成？ {#mirror-ou-ray-ternary-depth-classification}

[哪些四维射线目录确实需要第二次合成？](ch03-s04-s01-finite-signed-hopf-grid.md#hopf-ray-ou-ray-ternary-depth-classification)

## D.5.13 成对零点的算术投影能否读出镜像符号？ {#mirror-ou-ray-rh-biased-comparison}

`MODEL` 由 [@thm-ou-ch03-imported-rh]，使用本章全带宽、以零为中心的带符号零点泊松谱 $F_\eta(t)=\mathbb E\cos(t\Gamma)$。在星形目录上，设接口能把有序射影读数相对两种预测平均值的偏差直接转成带符号滞后。增益为 $g>0$，两个镜像给出相反的滞后 $\pm\lambda$，其中 $\lambda=8g|wxyz|$。零点配对使 $F_\eta$ 为偶函数，因此从零开始的这一个谱读数对两个符号完全相同。

若仪器能在投影前加共同且已知的偏置 $b=\lambda>0$，两个待测滞后便成为 $0,2\lambda$。取点击概率 $(1-F_\eta(t))/2$，在零滞后下它为零，在另一镜像下为正。事实上，所有带符号零点都有正质量，若 $F_\eta(2\lambda)=1$，每个正零点纵坐标都须满足 $2\lambda\gamma\in2\pi\mathbb Z$。对任意固定非零 $\lambda$，零点的相位在圆周上均分布，排除了这种可能。[Ford & Zaharescu](https://www.ford126.web.illinois.edu/wwwpapers/fz.pdf)

当 $\lambda\downarrow0$，另一镜像的单次点击概率满足 $p\sim c_\eta\lambda\log(1/\lambda)$，其中 $1-F_\eta(t)\sim c_\eta|t|\log(1/|t|)$。独立试验 $M$ 次全无点击的概率是 $(1-p)^M$。对固定容许漏检率 $0<\alpha<1$，足够的最小整数试次数为 $\lceil\log\alpha/\log(1-p)\rceil$，此式用于 $0<p<1$。以上要求仪器能在抽取零点相位之前施加并校准那个带符号滞后。

`ARGUED` 如果仪器先输出一次射影点击 $X\in\{0,1\}$，再按该记录运行算术程序，则能实现的符号判别有另一个上界。设两个镜像下 $X=1$ 的概率为 $P_+,P_-$。对给定的 $X$，下游可独立抽取零点、选偏置并随机输出 $Y$。其点击条件概率记为 $u=\Pr(Y=1\mid X=1)$、$v=\Pr(Y=1\mid X=0)$，假设同一程序用于两个镜像。由全概率公式，

$$
|\Pr_+(Y=1)-\Pr_-(Y=1)|
=|P_+-P_-|\,|u-v|\le |P_+-P_-|.
$$

对多个独立输入，任一后续检验的两种预测之差也至多为原始记录分布的全变差距离，因为任一输出事件的条件概率在零与一之间。这个限制只用到读数如何传递，适用于任意正概率谱。

在矩形星形例 $h=q_+$ 及其镜像上，$xy=wz$ 给出一种制备的单次概率为 $p=\sin^2a\sin^2b$，另一种为零。$M$ 次原始点击的全变差距离恰为 $1-(1-p)^M$：除全零记录外的每个记录都只可能来自第一种制备。如果要求另一种制备下绝不误报，“至少一次点击”便使漏检概率达到可取的最小值 $(1-p)^M$。因此当 $a=b$ 趋零，固定漏检水平的样本量按 $a^{-4}$ 增长。前段中泊松谱给出的对数因子对应能直接控制连续滞后的仪器；它的增益和该控制精度是额外的物理输入。

<a id="mirror-octahedral-phase-readout"></a>

**配对零点能分辨几种八面体闭路？** `MODEL / ARGUED` 取 §38.18 从 $1$ 可达的六条带符号坐标轴作为顶点。用短大圆弧连接相邻正交顶点，并沿每条弧水平输运。所得八面体球面上的每条整系数闭边链都界定一个整系数面链，两种填充相差整个球面的整数倍。每个有向面的面积为 $\pm\pi/2$，故面积模 $4\pi$ 的类给出恰好八个霍普夫相位 $e^{ik\pi/4}$，$0\le k<8$。取使一个面贡献正相位的绕向，重复寄存器 $42$ 所给的顶点回路即可达到各类。覆盖八个面的有向整球面在相位中回到 $1$。这套输运使用六十四门制备的顶点和另行实施的水平提升。[六轴可达轨道与寄存器 42](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#ou-native-rh-area-hurwitz-orbit)

`CERT` 设仪器将返回相位 $e^{i\phi}$ 的主角大小 $d(\phi)=\arccos(\cos\phi)$ 转为实延迟 $gd(\phi)$，读取对称零点分布的余弦均值。无论采用多少个无偏置增益，$k$ 与 $-k$ 的读数始终相同。取实际第一对零点 $\pm\gamma_1$，标定 $g=1/\gamma_1$ 后单次均值只取 $1,1/\sqrt2,0,-1/\sqrt2,-1$。如需恢复八个方向类，在第二次制备中先接上同向两次面回路，再取主角并测均值。两种制备给出 $(\cos\phi,-\sin\phi)$。枚举正八边形的八个坐标对，最大范数下最小间隔为 $1/\sqrt2$，故每坐标的绝对误差严格小于 $1/(2\sqrt2)$ 即可唯一定类，等号时最近两点的中点可同时相容。若用表值 $\widehat\gamma_1=14.134725142$ 的倒数标定，每坐标额外误差至多为 $\pi(3\times10^{-9})/\widehat\gamma_1<6.7\times10^{-10}$。冻结的临界线声明给出实部，纵标精度取自零点表。[冻结的临界线声明](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1) · [Odlyzko 零点表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

对宽度一的全谱中心泊松权，可用同一个几何参考，取 $g=0.1/\pi$。设 $d_k=\min(k\bmod8,(-k)\bmod8)$。两次延迟为 $(d_k,d_{k+2})/40$。八种整数对依次为 $(0,2),(1,3),(2,4),(3,3),(4,2),(3,1),(2,0),(1,1)$。每对不同类至少有一个坐标相差 $1/40$，且每个延迟都在 $[0,0.10]$ 内。由该区间的斜率界，两个归一均值组成的最大范数间隔大于 $1.34/40$，每坐标绝对误差小于 $1.34/80$ 足够。[全谱斜率的有限零点与谱尾证书](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#ou-native-rh-area-cosine-inversion)

<a id="mirror-s-arc-octant-clock-grid"></a>

**恒速 S 弧能否精确给出一个八分体的返回相位？** `MODEL / ARGUED` 把 §38.18 的平面截面置于以外圆圆心为原点的复坐标中。外半圆半径为 $R$，内侧 S 弧的两段半径为 $pR,(1-p)R$。在同一平面弧速 $v$ 下，两条路径均用时 $\pi R/v$，首段占 S 弧时长的比例为 $p$。现在测量 S 弧的水平提升相对于外弧的纤维相位，取其主角大小。这个测量需要选定霍普夫联络及坐标尺度。对于等分 $p=1/2$，已有通量公式给出 $\Phi_R=\pi R^2/(1+R^2)$。故单位直径截面按原尺度 $R=1/2$ 给出 $\pi/5$，将坐标半径标定为 $1/\sqrt3$ 后精确给出一个八分体的 $\pi/4$。这两种标定下，S 弧与各自的外弧均同时到达。[S 弧的相对通量](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-s-arc-calibration) · [一个八分体的水平提升](#mirror-octahedral-phase-readout)

若改用本章的 Cayley 标定 $R=|(\rho-1)/\rho|=1$，该等式由冻结的临界线声明给出。令 $x=2p-1$，相对角为 $\Phi_1(p)=(\pi/2)(1-\sqrt2\,x/\sqrt{1+x^2})$。在 $0<p<1$ 上严格递减，因此精确匹配 $\pi/4$ 的换向时刻唯一，$p_*=(1+1/\sqrt7)/2$。这匹配的是两个实验的纤维相位幅角，平面恒速是 S 弧实验的时钟约定。[冻结的临界线声明](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1)

`ARGUED` 若控制器在 $N$ 个等时间隔中只能在第 $m$ 拍换向，相应设置两段半径使 $p=m/N$，两路总用时仍相等。设 $e_N=\min_{1\le m<N}|\Phi_1(m/N)-\pi/4|$。每个有限 $N\ge2$ 都有 $e_N>0$，且 $\liminf_{N\to\infty}N^2e_N=7\pi/32$。为见此，令 $j=2m-N$。$N,j$ 同奇偶。两者皆奇时 $N^2-7j^2\equiv2\pmod8$，皆偶时其差被 $4$ 整除，并且无理性排除零。对满足 $m/N\to p_*$ 的序列，
$$
N^2|m/N-p_*|=\frac{|N^2-7j^2|}{2\sqrt7\,|1+\sqrt7 j/N|},\qquad |\Phi'_1(p_*)|=\frac{7\sqrt7\pi}{16}.
$$
任何 $N^2 e_N$ 有界的子序列都要求最优分点趋于 $p_*$，故由分子至少为 $2$ 得下界。取 $N+j\sqrt7=(3+\sqrt7)(8+3\sqrt7)^k$，其范数恒为 $2$，两分量皆奇且 $j/N\to1/\sqrt7$，从而达到极限下界。`CERT` 第 $31$ 拍换向、共 $45$ 拍时，残差约为 $0.000339485$ 弧度。这个二次阶是特定拍数子序列的最优尺度。

- <a id="mirror-s-arc-rational-clock-split"></a>[同一圆弧展度、端点与实验室总时能给出哪些随行钟读数？](ch03-s04-mirror-clock-resolution.md#clock-field-rational-clock-split)
- <a id="mirror-s-arc-fixed-clock-field"></a>[同一对端点的全部 S 弧能测出空间钟速吗？](ch03-s04-mirror-clock-resolution.md#clock-field-fixed-clock-field)
- <a id="mirror-s-arc-translated-clock-field"></a>[分点、半径和朝向都固定，只平移圆弧体，能辨认空间钟速吗？](ch03-s04-mirror-clock-resolution.md#clock-field-translated-clock-field)
- <a id="mirror-s-arc-translated-orthogonal-response"></a>[平移同一圆弧体时，再把装置转一个直角能改善哪些钟场读数？](ch03-s04-mirror-clock-resolution.md#clock-field-translated-orthogonal-response)
- <a id="mirror-s-arc-reunion-gyroscope"></a>[两只钟走不同的太极弧，能否以相同速度重逢、读数相同，而携带的陀螺相差一个直角？](ch03-s04-mirror-clock-resolution.md#clock-field-reunion-gyroscope)
- <a id="mirror-s-arc-proper-speed-budget"></a>[速度方差能将太极回路的固有时亏量夹得多紧？](ch03-s04-mirror-clock-resolution.md#clock-field-proper-speed-budget)
- <a id="mirror-s-arc-reunion-clock-field"></a>[只读重逢时的钟，沿途的哪一项区域差异会消失？](ch03-s04-mirror-clock-resolution.md#clock-field-reunion-clock-field)
- <a id="mirror-s-arc-rindler-reunion"></a>[加速实验室中的两只钟何时给出不同的读数？](ch03-s04-mirror-clock-resolution.md#clock-field-rindler-reunion)
- <a id="mirror-s-arc-local-speed-reunion"></a>[沿途只维持当地静止观察者测得的恒速，怎样在同一事件对钟？](ch03-s04-mirror-clock-resolution.md#clock-field-local-speed-reunion)
- <a id="mirror-s-arc-two-speed-curvature"></a>[同一套圆弧导轨用两个速率各走一遍，怎样区分实验室加速度与潮汐曲率？](ch03-s04-mirror-clock-resolution.md#clock-field-two-speed-curvature)
- <a id="mirror-s-arc-planar-tidal-clock"></a>[只有一个速率时，旋转导轨和保留中途读数能否辨认潮汐曲率？](ch03-s04-mirror-clock-resolution.md#clock-field-planar-tidal-clock)
- <a id="mirror-s-arc-two-speed-all-radii"></a>[如果一缩再缩，每次两路都等时，何时能断定整个截面的钟速相同？](ch03-s04-mirror-clock-resolution.md#clock-field-two-speed-all-radii)
- <a id="mirror-s-arc-finite-radii-rms"></a>[只做有限次缩弧，而且每次读钟都有误差，还能约束空间钟速吗？](ch03-s04-mirror-clock-resolution.md#clock-field-finite-radii-rms)
- <a id="mirror-s-arc-finite-radii-hidden-lapse"></a>[在任意有限组半径上，两种速率都精确等时，能否排除光滑的非恒定钟场？](ch03-s04-mirror-clock-resolution.md#clock-field-finite-radii-hidden-lapse)
- <a id="mirror-s-arc-absolute-ring-lapse"></a>[如果保留两个绝对钟面读数，是否还需要一系列半径？](ch03-s04-mirror-clock-resolution.md#clock-field-absolute-ring-lapse)
- <a id="mirror-s-arc-null-speed"></a>[能否在一个固定半径上找出让两路恰好等时的速度？](ch03-s04-mirror-clock-resolution.md#clock-field-null-speed)
- <a id="mirror-s-arc-rational-equatorial-budget"></a>[极小圆弧体的有理时间—空间分配，何时能由随行钟实际读出？](ch03-s04-mirror-clock-resolution.md#clock-field-rational-equatorial-budget)
- <a id="mirror-s-arc-unmatched-clock-laws"></a>[丢掉逐条配对后，圆弧展度与走钟率还能检验同一组路线吗？](ch03-s04-mirror-clock-resolution.md#clock-field-unmatched-clock-laws)
- <a id="mirror-s-arc-sharp-velocity-dispersion"></a>[一条已配对的钟记录至少需要多少速度变化？](ch03-s04-mirror-clock-resolution.md#clock-field-sharp-velocity-dispersion)
- <a id="mirror-s-arc-unpaired-clock-confidence"></a>[计时有误差、两批样本数不等时，能以多大置信度检出不相容？](ch03-s04-mirror-clock-resolution.md#clock-field-unpaired-clock-confidence)
- <a id="mirror-s-arc-three-preparation-measures"></a>[相同到达时刻能否确定观察者读到的钟率分布？](ch03-s04-mirror-clock-resolution.md#clock-field-three-preparation-measures)
- <a id="mirror-s-arc-preparation-threshold-spacing"></a>[两道不同的钟率阈值是否总能区分三种制备，间距又影响哪种误差？](ch03-s04-mirror-clock-resolution.md#clock-field-preparation-threshold-spacing)
- <a id="mirror-s-arc-observer-window-lune"></a>[转动记忆窗、反转球面月牙和记录路径，会分别改变哪个读数？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-observer-window-lune)
- <a id="mirror-s-arc-lune-gram-width"></a>[知道实 Gram 行列式和手性，还能否把窄月牙误判成宽月牙？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-lune-gram-width)
- <a id="ou-memory-lune-assisted-fringes"></a>[只读记忆窗内的标记，还能测到月牙的相位吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-memory-lune-assisted-fringes)
- <a id="mirror-s-arc-stationary-meridian-pin"></a>[相同到时与驻作用能否一起选出唯一经线？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-stationary-meridian-pin)
- <a id="mirror-s-arc-unread-cut"></a>[终点只读一次，中途多作一次正交标记，什么条件能保证两种读数等价？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-unread-cut)
- <a id="mirror-s-arc-ordered-luders-cuts"></a>[沿两条读出轴各切一次，互换次序能在终点看出来吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-ordered-luders-cuts)
- <a id="mirror-s-arc-retained-clock-angle"></a>[观察者若把两次选择都记下来，能从记录中标定圆弧展度吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-retained-clock-angle)
- <a id="mirror-s-arc-two-cut-transport"></a>[若两次切割之间存在未知输运，记录保留到哪一步才能区分旋转方向？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-two-cut-transport)
- <a id="mirror-s-arc-two-cut-affine-transport"></a>[中间装置也能重置状态时，怎样分清它传递的信息与自身偏置？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-two-cut-affine-transport)
- <a id="mirror-s-arc-fractran-click-memory"></a>[整除门能生成给定的点击频率，连续两次点击会有怎样的关联？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-fractran-click-memory)
- <a id="mirror-s-arc-hexagram-click-memory"></a>[只用六十四卦门改变旋子，一个九次点击的二十五拍周期需要多少记忆？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-hexagram-click-memory)
- <a id="mirror-s-arc-rotor-finite-click-test"></a>[观察多少拍，能排除旋子只凭当前状态生成这条记录？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-rotor-finite-click-test)
- <a id="mirror-s-arc-click-bit-errors"></a>[如果观察者会记错一位，排除无辅助记忆的门表还需要读多久？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-click-bit-errors)
- <a id="mirror-s-arc-reunion-spin-fringe"></a>[等固有时的两条路线会产生多深的干涉条纹？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-reunion-spin-fringe)
- <a id="mirror-s-arc-speed-permutation-spin"></a>[在同一条 S 导轨对调快段的位置，两只钟和矢量陀螺都能相同吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-speed-permutation-spin)
- <a id="mirror-native-cyclic-spin-clock"></a>[读数从门字的哪一拍开始，会改变干涉仪对输运次序的判断吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-native-cyclic-spin-clock)
- <a id="mirror-native-three-axis-clock-semigroup"></a>[若把一次与两次的等价要求放在不同长度的弧上，可以得到哪些连续的三轴读数？](ch03-s04-mirror-clock-resolution.md#clock-cut-native-three-axis-clock-semigroup)
- <a id="mirror-native-cyclic-corner-time"></a>[两种门词对所有输入的末端作用都相同，其较长路线的中点也能成为有限钟时的直角吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-native-cyclic-corner-time)
- <a id="mirror-native-correlated-step-directions"></a>[两步共用一次方向选择时，什么条件能让同一观察者把它们读作一步？](ch03-s04-mirror-clock-resolution.md#clock-cut-native-correlated-step-directions)
- <a id="mirror-native-one-two-random-frames"></a>[只记录一个端点时重合的一步门和两步门，可以用一根坐标轴分辨吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-native-one-two-random-frames)
- <a id="mirror-native-one-two-chiral-readout"></a>[同一个双侧输运若由一门或两门实现，哪一种相位测量还能看出差别？](ch03-s04-mirror-clock-resolution.md#clock-cut-native-one-two-chiral-readout)
- <a id="mirror-native-three-axis-coherent-cut"></a>[两段正交弧与直达弧等时，在接缝读取一次路径标号，会改变末端概率吗？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-axis-coherent-cut)
- <a id="mirror-native-three-mode-prime-visibility"></a>[素数回声能区分谱相位平均和中点记录吗？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-mode-prime-visibility)
- <a id="mirror-native-three-mode-joint-phase"></a>[同一轮内的两枚探针能确定剩余的三者全共享比例吗？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-mode-joint-phase)
- <a id="mirror-native-three-mode-partition-visibility"></a>[若每种分组的可见度都未知，要用几枚探针才能确定共享比例？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-mode-partition-visibility)
- <a id="mirror-native-three-mode-dictionary-tags"></a>[若不同抽取可以相关，观测到相同纵坐标就能确认它们共用一次抽取吗？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-mode-dictionary-tags)
- <a id="mirror-native-paired-heights-at-log-four"></a>[在素数幂延迟上，至少保留几对零点才能辨认共享分组？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-paired-heights-at-log-four)
- <a id="mirror-native-prime-four-independent-drift"></a>[两间实验室各自选择截断高度，还能用同一个概率阈值吗？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-prime-four-independent-drift)
- <a id="mirror-native-two-delay-prime-four"></a>[同一组设置上的两个素数幂回声，能用不同观测切片分开吗？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-two-delay-prime-four)
- <a id="mirror-native-prime-four-square-readout"></a>[有限组延迟设置能检出分离出来的回声吗？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-prime-four-square-readout)
- <a id="mirror-native-fixed-budget-sharing"></a>[固定总延迟时能读出哪些标号共享关系？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-fixed-budget-sharing)
- <a id="mirror-native-fixed-budget-visibility"></a>[同一总延迟能否校准未知可见度？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-fixed-budget-visibility)
- <a id="mirror-native-unordered-delay-splits"></a>[若可按任意顺序寻址源标号，至少要调几种钟时拆分？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-unordered-delay-splits)
- <a id="mirror-native-cutoff-mixture-collision"></a>[固定总预算的四个概率能否分清谱截断变化与共享概率变化？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-cutoff-mixture-collision)
- <a id="mirror-native-cutoff-swap-calibration"></a>[截断高度和可见度都未知时，还能辨认哪种不对称性？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-cutoff-swap-calibration)
- <a id="mirror-native-adjacent-cutoff-resolution"></a>[分辨高处两个相邻截断要付出多少采样代价？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-adjacent-cutoff-resolution)
- <a id="mirror-native-randomized-cutoff-drift"></a>[探测器有漂移时能否区分七对与八对截断？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-randomized-cutoff-drift)
- <a id="mirror-native-sequential-cutoff-stopping"></a>[随机截断检验何时可以提前停止？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-sequential-cutoff-stopping)
- <a id="mirror-native-three-record-phase-mixtures"></a>[即使读到了三条路径的全部记录内积，仅凭一次接缝前后的路径测量，能断定是哪种机制产生了它们吗？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-record-phase-mixtures)
- <a id="mirror-native-three-axis-record-tomography"></a>[两段演化结束后，若返回原端口的概率为 $11/27$，能据此判定观察者在中点保存了路径标号吗？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-axis-record-tomography)
- <a id="mirror-equator-acceleration-limited-clock"></a>[一只真实的钟在赤道刹停再往回走，给定推力能走出多远，又最多能积累多少固有时？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-equator-acceleration-limited-clock)
- <a id="mirror-equator-bounded-clock-range"></a>[在同样的加速度与赤道预算内，旅钟能读出哪些固有时？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-equator-bounded-clock-range)
- <a id="mirror-right-rail-equal-clock-threshold"></a>[同一时刻抵达，直达钟与直角折线钟要等多久才可能同读？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-right-rail-equal-clock-threshold)
- <a id="mirror-right-rail-midtime-clock-rate"></a>[在直达钟和折线钟首次能同读时，另读一次中途的钟能分清路线吗？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-right-rail-midtime-clock-rate)
### D.5.13.1 四面体路径记录及其判别 {#mirror-tetrahedral-path-discrimination}

从[四路见证](#mirror-native-four-path-phase-witness)出发，[三相位可见度阈值](#mirror-tetra-three-phase-threshold)和[可行混合](#mirror-tetra-native-mask-weights)刻画哪些标量相位制备可以重现这些记录。要在实验中区分制备，可把[单次通过](#mirror-tetra-single-use-distance)与[重复二元读出](#mirror-tetra-repeated-binary-readout)相比较。

- <a id="mirror-native-tetra-record-phase-threshold"></a>[同等比例削弱所有路径间的相干性，要削弱多少才能把四面体记录解释为标量相位噪声？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-tetra-record-phase-threshold)
- <a id="mirror-native-four-path-phase-witness"></a>[增加第四条相干参考路径，能否用一个有误差容限的量排除所有随机标量相位模型？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-four-path-phase-witness)
- <a id="mirror-tetra-three-phase-threshold"></a>[如果开关只能选三个等分相位，四条路径在什么可见度下仍能复现四面体记录？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-three-phase-threshold)
- <a id="mirror-native-fiber-slice-phase-threshold"></a>[从同一组旋子沿不同虚轴切出相位圆，哪一刀能复现更高的四路径可见度？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-fiber-slice-phase-threshold)
- <a id="mirror-tetra-native-mask-weights"></a>[四条等时路径的相位读数达到标量上界时，还剩多少种解释？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-native-mask-weights)
- <a id="mirror-tetra-single-use-distance"></a>[只让四条路径经过一次接缝，能以多大把握认出四面体记录？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-single-use-distance)
- <a id="mirror-tetra-repeated-binary-readout"></a>[一次合束的判别优势很小，重复试验要几次才能把平均误判率压到百分之一？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-repeated-binary-readout)

### D.5.13.2 观察窗与六拍输运 {#mirror-observer-window-and-six-beat-transport}

[两个原生方向首次进入同一窗口](#mirror-native-first-overlapping-slices)给出观察窗的宽度。固定窗口后，可比较[每拍都作切口](#mirror-native-sixfold-projection-transport)与[保留全部试次并丢弃中途记录](#mirror-native-sixbeat-unread-all-trials)的读数。

- <a id="mirror-native-first-overlapping-slices"></a>[记忆窗容许多大的正交残差，才会把两种原生方向都收进来？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-first-overlapping-slices)
- <a id="mirror-native-sixfold-projection-transport"></a>[同一串卦门回到恒等时，途中每拍都用记忆窗切一次，末端也会回到原方向吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-native-sixfold-projection-transport)
- <a id="mirror-native-sixbeat-unread-all-trials"></a>[中途确实测量，但保留所有试次、忽略所有中途结果，末端还能看出切割时机吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-native-sixbeat-unread-all-trials)
- <a id="mirror-native-one-two-cut-transport"></a>[在闭合卦门字途中切一次或两次，怎样判定两种切法是否等价？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-native-one-two-cut-transport)
- <a id="mirror-sixbeat-one-bit-memory"></a>[若观察者到最后一段开始时只能留下一个比特，应该记住什么？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-sixbeat-one-bit-memory)
- <a id="mirror-native-luders-gate-process-test"></a>[原生门的随机组合能模拟未读的记忆切割吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-native-luders-gate-process-test)
- <a id="mirror-sixbeat-infer-hidden-cuts"></a>[如果中途两次测量有时没有启用，末端统计能恢复开关的联合分布吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-sixbeat-infer-hidden-cuts)
- <a id="mirror-native-cut-most-sensitive-axis"></a>[观察者把记忆轴转到哪里，三个出口最容易分清切割与随机门词？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-native-cut-most-sensitive-axis)
- <a id="mirror-sixbeat-optimal-final-port"></a>[在同一六拍实验中，换一台更复杂的末端仪器，还能提高区分两种切割时序的把握吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-sixbeat-optimal-final-port)
- <a id="mirror-minimal-arc-clock-transverse-excursion"></a>[只读重逢时的钟，能否限制去程在每个时刻偏离直线多远？](ch03-s04-norm-thirty-ray-contrast.md#hub-scale-minimal-arc-clock-transverse-excursion)
- <a id="mirror-sixbeat-minimal-quantum-memory"></a>[把一位中途记忆换成可取任意方向的量子比特，能提高六拍时序的辨认率吗？](ch03-s04-norm-thirty-ray-contrast.md#hub-sequence-sixbeat-minimal-quantum-memory)
- <a id="mirror-sixbeat-loss-reveals-qubit-advantage"></a>[若末端装置常常漏掉窗外信号，经典一位与量子比特还会同样有效吗？](ch03-s04-norm-thirty-ray-contrast.md#hub-sequence-sixbeat-loss-reveals-qubit-advantage)
- <a id="mirror-minimal-arc-composable-camera-slices"></a>[两张各自符合端点钟的照片，能否来自同一条路线？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-composable-camera-slices)
- <a id="mirror-minimal-arc-simultaneous-peak-radii"></a>[一条路线能在两个时标上同时达到各自的最大绕行半径吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-simultaneous-peak-radii)
- <a id="mirror-minimal-arc-camera-quarter-power"></a>[相机的微小位置误差会把推算的钟时上界改变多少？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-camera-quarter-power)
- <a id="mirror-minimal-arc-clock-compatibility-overlap"></a>[一对方向共用同一钟预算，就能把它们的相干重叠记作一吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-clock-compatibility-overlap)
- <a id="mirror-minimal-arc-sampled-right-turn-defect"></a>[把两段正交位移直连成一步，会怎样改变重逢钟的允许范围？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-sampled-right-turn-defect)
- <a id="mirror-minimal-arc-camera-radius-exclusion"></a>[相机位置要有多准，两张照片与端点钟的冲突才仍可判定？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-camera-radius-exclusion)
- <a id="mirror-minimal-arc-four-marker-loop-phase"></a>[四次相邻方向的条纹测量，能给闭环相位设下界吗？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-four-marker-loop-phase)
- <a id="mirror-minimal-arc-rh-spectral-marker-loop"></a>[给四个方向接上同一套零点频谱，改动观测延迟能否翻转闭环相位？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-rh-spectral-marker-loop)
- <a id="mirror-minimal-arc-rh-spectral-loop-errors"></a>[若四个延迟各有误差，零点谱中还混入少量不对称频率，两种闭环仍能区分吗？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-rh-spectral-loop-errors)
- <a id="mirror-minimal-arc-sharp-spectral-staircase"></a>[四方向都已标定时，任意调节共同频谱，能把闭环实部翻到多大？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-sharp-spectral-staircase)
- <a id="mirror-minimal-arc-closed-lag-moment-disk"></a>[再测一个三角闭环，能否判断几个延迟读数是否来自同一套频谱？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-closed-lag-moment-disk)
- <a id="mirror-minimal-arc-rh-clock-rank-resolution"></a>[一个采样间距能同时显出闭环翻号和四个线性独立的钟态吗？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-rh-clock-rank-resolution)
- <a id="mirror-native-one-two-random-channel"></a>[随机抽一次卦门和独立抽两次，哪些观测能分清？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-one-two-random-channel)
- <a id="mirror-native-one-two-fixed-word-two-probes"></a>[若同一隐藏门字能用两次，还能辨别它由几条指令组成吗？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-one-two-fixed-word-two-probes)
- <a id="mirror-native-optimal-two-query-word-length"></a>[能否给两个探针联合选择输入，提取隐藏字长留下的全部信息？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-optimal-two-query-word-length)
- <a id="mirror-native-three-uses-projective-rotation"></a>[若要读出隐藏门字实施的整个射影旋转，最少需要几次调用？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-three-uses-projective-rotation)
- <a id="mirror-native-estimate-word-reuse"></a>[装置偶尔重新抽门时，能把复用频率和字长混合分开量出吗？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-estimate-word-reuse)
- <a id="mirror-native-singlet-redraw-comparison"></a>[两次抽门可以任意相关时，能以多大把握检出旋转已经改变？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-singlet-redraw-comparison)
- <a id="mirror-native-indistinguishable-redraw-populations"></a>[若把每个槽能做的一次读出都用上，实际改变率的区间还能缩小多少？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-indistinguishable-redraw-populations)
- <a id="mirror-native-unbiased-equal-rotation-rate"></a>[能否不用预设抽门分布，直接估计两旋转相等的比例？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-unbiased-equal-rotation-rate)
- <a id="mirror-native-six-uses-certain-equality"></a>[要在本次试验中确证两条门字实现同一旋转，最少要调用几次？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-six-uses-certain-equality)
- <a id="mirror-native-rh-spectral-gate-score"></a>[两次零点谐波读数能否检验一条相位路径是否仍符合原生旋子的离散重叠值？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-rh-spectral-gate-score)
- <a id="mirror-native-four-uses-overlap-alphabet"></a>[怎样判定一组未知相位路径是否全都符合三个原生重叠值？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-four-uses-overlap-alphabet)
- <a id="mirror-native-body-axis-shared-frame"></a>[几条只差观测方向的三分之一转路径，何时可以用同一套原生门解释？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-body-axis-shared-frame)
- <a id="mirror-native-three-uses-hurwitz-membership"></a>[在已经标定的旋子坐标系内，怎样检验未知输运是否落在原生门集合中？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-three-uses-hurwitz-membership)
- <a id="mirror-native-choi-prime-harmonics"></a>[三次旋子调用的告警概率在哪里读到素数幂？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-choi-prime-harmonics)
- <a id="mirror-native-choi-selecting-harmonics"></a>[一根轴能消去哪几次谐波，怎样读出一次谐波？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-choi-selecting-harmonics)
- <a id="mirror-native-choi-fixed-delay-optimum"></a>[在同一延迟用线性组合恢复基频，最坏误差最小是多少？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-choi-fixed-delay-optimum)
- <a id="mirror-native-complete-common-frame"></a>[半转与三分之一转混在同一份记录时，如何为两手选择一个共同的观测架？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-complete-common-frame)
- <a id="mirror-native-acute-triple-frame-distance"></a>[要把逐对相容的三根轴放进同一个原生坐标架，至少要改动多少观测值？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-acute-triple-frame-distance)
- <a id="mirror-native-cyclic-test-three-path-frames"></a>[观察者能否在没有绝对方向参考时读出三条路径共用坐标架的障碍？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-cyclic-test-three-path-frames)
- <a id="mirror-three-axis-helstrom"></a>[固定原有三个探针时，怎样用三次调用最准确地判别轴的循环积？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-three-axis-helstrom)
- <a id="mirror-native-redrawn-frame-three-path-law"></a>[三条路径没有始终共用同一个观测架时，三个联合读数还能认出内在的三轴关系吗？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-redrawn-frame-three-path-law)
- <a id="mirror-three-axis-serial-bell-return"></a>[让同一个自旋走完三条路径，终点能读出三轴的共同坐标架吗？](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-three-axis-serial-bell-return)
- <a id="mirror-three-axis-adaptive-success"></a>[在三次调用之间控制探针，能把串联自旋读出的成功率提高多少？](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-three-axis-adaptive-success)
- <a id="mirror-three-axis-parallel-success"></a>[把三个并行输入纠缠起来，能否达到串联探针的识别率？](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-three-axis-parallel-success)
- <a id="mirror-three-axis-two-stages"></a>[若只在两批门之间控制一次，应把两个并行门放在前还是放在后？](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-three-axis-two-stages)
- <a id="mirror-serial-bell-prime-aliases"></a>[素数幂重叠能否消除或反转串联 Bell 概率差的斜率跳变？](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-serial-bell-prime-aliases)
- <a id="mirror-serial-bell-spectrum-inversion"></a>[串联 Bell 概率差能否确定原来的零点余弦均值？](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-serial-bell-spectrum-inversion)
- <a id="mirror-serial-bell-three-prime-readings"></a>[有限延迟的测量能否区分向上跳变、向下跳变和零跳变？](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-serial-bell-three-prime-readings)
- <a id="mirror-three-axis-four-call-frame-calibration"></a>[能否用样品自身判定三条路径有多少次共用坐标架？](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-three-axis-four-call-frame-calibration)
- <a id="mirror-three-axis-rare-frame-sample-cost"></a>[三路共架的比例很小时，判定内在三轴关系要观察多少轮？](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-three-axis-rare-frame-sample-cost)
- <a id="mirror-three-axis-fixed-trial-frame-sign"></a>[若实验必须在预定轮数内结束，三种探针该各做多少次？](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-three-axis-fixed-trial-frame-sign)
- <a id="mirror-native-parallel-angle-comparator"></a>[两段短弧的先后次序只产生很小的相对转角时，观察者能否确定地分辨它们？](ch03-s04-norm-thirty-ray-contrast.md#hub-sequence-native-parallel-angle-comparator)
- <a id="mirror-singlet-fejer-harmonic-difference"></a>[同一延迟下，相邻的单态自旋阶数能恢复哪一项零点谐波？](ch03-s04-norm-thirty-ray-contrast.md#hub-test-singlet-fejer-harmonic-difference)
- <a id="mirror-singlet-positive-law-minimax"></a>[相位概率律的正性或非线性处理，能否改善同一延迟的最坏误差？](ch03-s04-norm-thirty-ray-contrast.md#hub-test-singlet-positive-law-minimax)
- <a id="mirror-singlet-fejer-prime-scaling"></a>[提高自旋阶数并缩短每次调用的延迟，素数幂折点怎样变化？](ch03-s04-norm-thirty-ray-contrast.md#hub-test-singlet-fejer-prime-scaling)

<a id="mirror-singlet-first-zero-resonance"></a>

**高阶单态能否在不限定纵坐标之比的条件下分辨零点共振？** `ARGUED` 令 $d=N+1$。围绕固定非零延迟 $s_*$ 取 $s=s_*+x/d$。每个纵坐标的回返概率为 $\{\sin(d s\gamma/2)/(d\sin(s\gamma/2))\}^2$，可去奇点处取连续值。若 $s_*\gamma\notin2\pi\mathbb Z$，其极限为零。若 $s_*\gamma\in2\pi\mathbb Z$，其极限为 $\operatorname{sinc}^2(x\gamma/2)$，其中 $\operatorname{sinc}(t)=\sin(t)/t$、$\operatorname{sinc}(0)=1$。概率由一控制，故总体极限等于在全部共振纵坐标上对后一曲线积分。取 $s_*=2\pi/\gamma_1$ 时，中心 $x=0$ 至少保留第一对带符号零点的质量。在 $x=s_*$ 处，每个共振纵坐标都是 $\gamma_1$ 的非零整数倍，因此回返极限全为零。尾部即使有额外共振高度，这个比较仍然成立。[单态回返与谱权重](#mirror-singlet-fejer-harmonic-difference)

`CERT` 有限阶的两种设置可直接用表值 $\widehat\gamma_1=14.134725142$。取 $N=4095$、$s_0=2\pi/\widehat\gamma_1$、$s_1=(1+1/4096)s_0$。对全泊松零点律，中心回返概率大于 $0.21587$，第二处回返概率小于 $0.00592$。这两个总体概率界使用所给的延迟值。复算时，对表列前 $10142$ 个正纵坐标各取半径 $3\cdot10^{-9}$ 的区间，并用 $\inf Z_{10142}\le Z<0.04614$。在中心只计第一对，令 $y=\pi(\gamma_1/\widehat\gamma_1-1)$，由小自变量的正弦界，其条件回返概率至少为 $(1-(dy)^2/6)^2$。在第二处，其回返概率恰为 $\{\sin((d+1)y)/(d\sin(\pi/d+(1+1/d)y))\}^2$。对其余表列零点对，取上界 $\min\{1,1/(d^2\sin^2(s_1\gamma/2))\}$，分母区间含零时取一。按权重求和，加上遗漏分子的上界 $0.04614-\inf Z_{10142}$，再除以 $\inf Z_{10142}$。有限阶的这个比较已将表值标定误差计入。[纵坐标表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) · [全谱质量界](#mirror-native-paired-heights-at-log-four)

<a id="mirror-native-third-turn-order-reference"></a>

[同一对原生门先后对调，终点何时能读出拼接次序？](ch03-s04-norm-thirty-ray-contrast.md#hub-test-native-third-turn-order-reference)

<a id="mirror-native-order-class-bit-reference"></a>

[若观察者多记一比特，能把反序检出率提高多少？](ch03-s04-norm-thirty-ray-contrast.md#hub-test-native-order-class-bit-reference)

<a id="mirror-inverse-leg-calibrates-order"></a>

### 两条轴都藏起来，怎样标定交换次序的差异？

[推导与观测步骤](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#short-order-inverse-leg-calibrates-order)

<a id="mirror-inverse-leg-prime-diagonals"></a>

[两段弧的延迟共享一个带符号零点时，哪些素数幂可以读出？](ch03-s04-s04-prime-frequency-clock-filters.md#filter-two-delay-inverse-leg-prime-diagonals)

<a id="mirror-two-delay-shifted-prime-crossing"></a>

[两族斜线相交时，能否分开测出两个跳变？](ch03-s04-s04-prime-frequency-clock-filters.md#filter-two-delay-two-delay-shifted-prime-crossing)

<a id="mirror-two-delay-prime-noncancellation"></a>

[在内部素数幂交点，未平移的两个贡献能否严格抵消？](ch03-s04-s04-prime-frequency-clock-filters.md#filter-two-delay-two-delay-prime-noncancellation)

<a id="mirror-two-delay-neighbor-prime-resolution"></a>

[只测有限零点目录时，两个已知素数幂位置可以靠多近？](ch03-s04-s04-prime-frequency-clock-filters.md#filter-two-delay-two-delay-neighbor-prime-resolution)

<a id="mirror-two-delay-primes-thirty-one-thirty-two"></a>

[有限零点目录能否分开相邻的 $31$ 与 $32=2^5$？](ch03-s04-s04-prime-frequency-clock-filters.md#filter-two-delay-two-delay-primes-thirty-one-thirty-two)

<a id="mirror-two-delay-common-reference-height"></a>

[两窗共用同一参考，所需的截断高度可以降低多少？](ch03-s04-s04-prime-frequency-clock-filters.md#filter-two-delay-two-delay-common-reference-height)

<a id="mirror-two-delay-unknown-prime-brackets"></a>

[窗口中心偏离素数幂时，要在哪里再读两次？](ch03-s04-s04-prime-frequency-clock-filters.md#filter-locate-two-delay-unknown-prime-brackets)

<a id="mirror-two-delay-unknown-prime-grid"></a>

[事先不知道两个位置之间的间隔在哪里，怎样从一列窗口中找到它们？](ch03-s04-s04-prime-frequency-clock-filters.md#filter-locate-two-delay-unknown-prime-grid)

<a id="mirror-two-delay-single-arithmetic-window"></a>

**如果素数幂的强度已标定，一处窗口能辨认哪个子集产生了响应吗？** `ARGUED` 取有限候选表，每个 $n=p^k$ 至多出现一次。开启时强度取 $\log p/\sqrt n$，其余已知项从净信号中扣除。对这份候选表，假定仪器可用的扫描范围容许某个中心 $c<\min\log n$、半宽 $h>0$ 和整数 $L>\max n^2$ 满足 $e^{2(c+h)}=L+\sqrt[3]{2}=:D$。整个信号窗口和每个所需的空参考带都须在可测范围内，并满足[时序条件](#mirror-two-delay-neighbor-prime-resolution)。于是每个候选均有 $c<\log n<c+h$。把一处校正读数乘以已知因子 $2e^{c+h}\sinh h$，得到
$$
 \sum_{n=p^k\ {\rm on}} \log p\, (D n^{-3/2}-n^{1/2}).
$$
不同素数的实对数在有理数上线性无关，由贝克定理，它们在代数数上也线性无关。因此若两张开启表读数相同，每个素数都给出 $D\sum_k s_k p^{-3k/2}=\sum_k s_k p^{k/2}$，差系数 $s_k\in\{-1,0,1\}$。两边的和（乘 $D$ 之前）都属于 $\mathbb Q(\sqrt p)$，三次代数数 $D$ 不在其中，故两个和都须为零。在右侧按奇偶指数分开，$1,\sqrt p$ 有理线性无关。每一组的非零最高 $p$ 次幂都大于所有低次幂之和，因此所有 $s_k=0$。这给出有限候选表上一次窗口设置的精确辨认。每次设置包含构成净读数所需的各个原始概率。[贝克《代数数对数的线性形式 II》](https://www.cambridge.org/core/journals/mathematika/article/abs/linear-forms-in-the-logarithms-of-algebraic-numbers-ii/123780AC339E1DAD5460D936F2C863CE)

`CERT` 取 $c=\log28$，$D=1400+\sqrt[3]2$，$h=\tfrac12\log D-c$，参考 $v=0.36$。假定 $29,31,32,37$ 中恰有两项开启。把六个预测净读数从小到大排列，使用各项 $\log p\,(D/n-n)/(\sqrt n\,(D/28-28))$，最小间距落在 $(0.04205024,0.04205026)$。净读数绝对误差小于 $0.02102512$ 时，取最近预测即可辨认两项。这个误差余量属于此候选表和这个窗口。未知的逐项增益会引入[外侧扫查的二义性](#mirror-two-delay-unknown-prime-brackets)。

<a id="mirror-unknown-axis-short-order-budget"></a>

### 两段越来越短时，至少观察多少次才能分辨次序？

[推导与观测步骤](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#short-order-unknown-axis-short-order-budget)

<a id="mirror-short-order-calibration-noise"></a>

[用端点读数预测微小换序差，直接相加要付出多少精度？](ch03-s04-norm-thirty-ray-contrast.md#hub-arc-short-order-calibration-noise)

<a id="mirror-native-unknown-angle-minimax"></a>

[如果只校准了相对转角的范围，观察者该怎样分配不同自旋的权重？](ch03-s04-norm-thirty-ray-contrast.md#hub-arc-native-unknown-angle-minimax)

<a id="mirror-native-angle-band-chebyshev-threshold"></a>

[转角落在连续区间时，多项式的最佳误差界何时真能由自旋制备达到？](ch03-s04-norm-thirty-ray-contrast.md#hub-arc-native-angle-band-chebyshev-threshold)

<a id="mirror-native-narrow-angle-confidence"></a>

[当最小可分辨转角和容许漏报率一起下降时，短弧比较要放大多少倍？](ch03-s04-norm-thirty-ray-contrast.md#hub-arc-native-narrow-angle-confidence)

<a id="mirror-three-rational-clock-fringes"></a>

[一条完整的干涉曲线能告诉观察者，各条等预算路径占多少权重吗？](ch03-s04-norm-thirty-ray-contrast.md#hub-arc-three-rational-clock-fringes)

<a id="mirror-three-rational-clock-phase-inversion"></a>

[只选一个相位设置，怎样同时读出三条路径的权重？](ch03-s04-norm-thirty-ray-contrast.md#hub-arc-three-rational-clock-phase-inversion)

<a id="mirror-three-clock-intensity-inverse"></a>

[只测回返强度，究竟剩下哪些路径分布？](ch03-s04-mirror-clock-resolution.md#reunion-phase-three-clock-intensity-inverse)

<a id="mirror-three-clock-mean-and-fringe"></a>

[从汇合时的干涉曲线，可以读到平均走了多久吗？](ch03-s04-mirror-clock-resolution.md#reunion-phase-three-clock-mean-and-fringe)

<a id="mirror-three-clock-cycle-inverse"></a>

[观察者若只拿到演化后的状态，能在终点恢复三只钟的权重吗？](ch03-s04-mirror-clock-resolution.md#reunion-phase-three-clock-cycle-inverse)

<a id="mirror-three-clock-spectral-cycle"></a>

[让三份弧态共用一个零点钟，能从汇合处读出什么？](ch03-s04-mirror-clock-resolution.md#reunion-phase-three-clock-spectral-cycle)

<a id="mirror-orthogonal-boost-clock-and-frame"></a>

[同一末态速度能否把两次正交变换等同于一次直达变换？](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-reunion-orthogonal-boost-clock-and-frame)

<a id="mirror-reunion-ordered-velocity-triangle"></a>

[若要求在同一事件真正重逢，并把途中走过的钟时也算进去，能否留下次序的痕迹？](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-reunion-reunion-ordered-velocity-triangle)

<a id="mirror-orthogonal-boost-inverse"></a>

[一只末态钟与一根标记轴能反推出两次正交助推各自的钟率吗？](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-reunion-orthogonal-boost-inverse)

<a id="mirror-two-boost-angle-from-reversal"></a>

[若不知道两根助推轴是否正交，能否把轴角与两段钟率分别测出来？](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-reunion-two-boost-angle-from-reversal)

<a id="mirror-three-clock-two-cycle-settings"></a>

[只允许交换两份态和循环三份态时，至少要几种延迟设置才能读全路径权重？](ch03-s04-mirror-clock-resolution.md#reunion-phase-three-clock-two-cycle-settings)

<a id="mirror-smooth-reunion-velocity-triangle"></a>

**用有限推力转弯，两只钟仍能在同一事件重逢、钟面相同而陀螺方向不同吗？** `MODEL` 取[速度三角形](#mirror-reunion-ordered-velocity-triangle)的三个单位未来四速度 $T,U,V$。给定固有加速度上限 $A>0$。把每次从 $u$ 到 $v$ 的切换改成一段固有时长 $d$ 的平滑加速。在单位速度双曲面上令 $\eta=\operatorname{arcosh}\langle u,v\rangle$，取光滑递增的 $f:[0,1]\to[0,1]$，$f(0)=0,\ f(1)=1$，所有正阶导数在两端均为零。例如把 $\exp[-1/(z(1-z))]$ 在 $(0,1)$ 上积分并归一化。以 $\sigma=f(\tau/d)$ 指定四速度

$$
w(\tau)=\frac{\sinh((1-\sigma)\eta)\,u+\sinh(\sigma\eta)\,v}{\sinh\eta}.
$$

`ARGUED` 这条双曲面测地线的固有加速度大小是 $\eta|f'(\tau/d)|/d$。取 $d\ge\|f'\|_\infty\max\eta/A$ 就能在三段加速中都满足上限。第一只钟按 $T,U,V,T$ 的次序运动，并在 $U,V$ 匀速段分别走固有时 $3h/5,4h/5$。总固有时为 $P=3d+7h/5$。给第二只钟规定四速度 $w_2(\tau)=w_1(P-\tau)$。四速度值本身仍指向未来，两只钟都从静止出发又回到静止。换元给出 $\int_0^P w_2\,d\tau=\int_0^P w_1\,d\tau$，故两钟在同一个时空事件重逢，且都读 $P$。加速段的位移已包含在这个共同端点中。

沿每条速度测地线，费米–沃克输运恰由[两速度平面内的助推](#mirror-reunion-ordered-velocity-triangle)给出。取与 $w$ 正交的标记 $E$，在号差 $(+,-,-)$ 下满足 $\dot E=-\langle\dot w,E\rangle w$。在该平面内取随快度变化的单位切向标记，直接求导即满足此式；垂直于整个平面的标记保持恒定，也满足此式。因此改变加速段的历时或速率曲线，并不改变它的末端标记。两条速度三角形的遍历方向相反，重逢时两根陀螺轴之间的余弦仍为 $1081/1369$，有向正弦仍为 $840/1369$。这里相同的钟时与端点依靠的是四速度历程的逆序；方向读数依靠的是逐段输运的拼接。

<a id="mirror-reunion-steering-time-infimum"></a>

**若每次转弯都有推力上限，完成这次等钟重逢至少要多少固有时？** `MODEL` 在[有限加速度重逢实验](#mirror-smooth-reunion-velocity-triangle)中，两只钟须以相反次序依次访问 $U,V$，始末均静止。在 $U,V$ 上规定的匀速固有时分别为 $3h/5,4h/5$，$h>0$。给定固有加速度上限 $A>0$，允许重逢事件的位置和实验室时刻随所选方案而定。此时两只钟共同读数的锐下界为

$$
P_{\inf}=\frac{7h}{5}+\frac1A\log\frac{25+\sqrt{481}}2 .
$$

[推力受限时固有时的锐界](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md)。

<a id="mirror-reunion-path-field-gradient"></a>

[两只钟重逢时，若钟面和陀螺都相同，哪一种局部读数还能区分它们走过的路？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-reunion-path-field-gradient)

<a id="mirror-reunion-gradient-finite-resolution"></a>

[若固定出发点和重逢点，把两条路线切得越来越细，还能测出多大的差异？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-reunion-gradient-finite-resolution)

<a id="mirror-monotone-path-moment-completeness"></a>

[知道端点和每个方向的总步数，哪些场读数足以识别整条路线？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-monotone-path-moment-completeness)

<a id="mirror-reunion-zero-spectrum-field"></a>

[用零点钟标定探针的空间分布时，等钟路线能分辨完整谱与有限截断吗？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-reunion-zero-spectrum-field)

<a id="mirror-hexagram-path-concatenation-census"></a>

[把正交两段的次序反复对换，六十四卦的输运最终会一致吗？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-hexagram-path-concatenation-census)

<a id="mirror-hexagram-executable-prefixes"></a>

[若每一步都要通过整数整除门，何时能从停机时刻直接认出换序？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-hexagram-executable-prefixes)

<a id="mirror-reunion-column-fourier-noise"></a>

[有读数误差时，怎样知道恢复的路线仍然唯一？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-reunion-column-fourier-noise)

- <a id="mirror-reunion-four-strip-zero-sign-test"></a> [上述符号差在一个具体延迟和有限读数精度下能测出来吗？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-reunion-four-strip-zero-sign-test)
- <a id="mirror-reunion-raw-frequency-radius"></a> [若噪声界给在仪器原始端口上，最近的两条路线相差多少？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-reunion-raw-frequency-radius)

- <a id="mirror-four-leg-linear-lapse-clock"></a> [若实验室各处的静止钟率不同，原来的四段换序还给出相同固有时吗？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-four-leg-linear-lapse-clock)
- <a id="mirror-three-station-first-prime-inverse"></a> [三处钟率都未知时，全谱的第一个素数尖点能识别哪只钟？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-three-station-first-prime-inverse)
- <a id="mirror-three-station-origin-and-anchor"></a> [原点读数能省去一次尖点扫描吗？还需保留哪个站点的标签？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-three-station-origin-and-anchor)
- <a id="mirror-three-station-common-drift-resolution"></a> [两只或三只驻留钟怎样在三个有限延迟上消去仪器漂移？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-three-station-common-drift-resolution)
- <a id="mirror-three-station-prime-drift-margin"></a> [三个有限延迟能否可靠地给快、慢钟道标号？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-three-station-prime-drift-margin)
- <a id="mirror-three-station-drift-channel-bounds"></a> [三个曝光的误差和各钟道的漂移曲率不同时，如何检验一组候选钟率？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-three-station-drift-channel-bounds)

- <a id="mirror-resonant-clock-inverse-pair-trace"></a> [等钟共同延续之后，哪些零点探测器读数恰好保留输入的共轭类？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-phase-resonant-clock-inverse-pair-trace)
- <a id="mirror-resonant-clock-order-k-sign"></a> [两条迹相同的实际路径，怎样用同钟控制读出它们相反的旋子分量？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-phase-resonant-clock-order-k-sign)
- <a id="mirror-resonant-clock-shortest-positive-control"></a> [达到指定原始噪声余量，最少需多少个正向三角？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-phase-resonant-clock-shortest-positive-control)

<a id="mirror-resonant-clock-one-calibrated-control"></a>

**若把两次实验用到的三角相加，32 个还能达到同一误差余量吗？** `CERT` 仍区分 $a=LR$ 与 $b=RL$。已标定探测器零点及增益时，只用一次 $C=L^{16}R^{16}$ 的原始实报告即可。精确四元数乘积给出 $\operatorname{Re}(Ca)\in(-0.199953115,-0.199953114)$、$\operatorname{Re}(Cb)\in(-0.181028980,-0.181028978)$。为确定一个固定的判决门槛，采用主线在网格 $35,70$ 上认证的归一化交叉响应 $B\in(0.13284409178549,0.13284409178551)$，原始增益为 $\beta=B\log(35)/\sqrt{35}$。乘上这个增益区间后，两种报告分别位于 $(-0.015963148,-0.015963146)$ 和 $(-0.014452351,-0.014452348)$。若每个原始报告的绝对误差小于 $0.00075539$，固定阈值 $-0.015207748$ 便能把两者分开。[网格及归一化区间](https://github.com/the-omega-institute/trureturing-books/blob/d6f073486c8b5579a60c1b9c2db3288576d645b9/books/omega-unification/zh/appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-rh-resonance-crossed)

因此要达到前述 $0.00075507$ 余量，已标定条件下的最少延续三角总数也是 32。总预算小于 32 时，每条延续都落在[31 个以内的严格下界](#mirror-resonant-clock-shortest-positive-control)中。这里计的是一次配置使用的延续三角数，默认校准已完成，刻度可提供所规定精度的原始读数。每次重新制备输入、统计重复与仪器增益校准需另外记录。若原始实坐标还有任意未知的共同加性零点，一次读数在两个候选下都可由平移拟合。先前的两次相反次序读数用半差消掉该零点，总共用 64 个延续三角。

若每次读数都加上同一未知常数，而记录只包含这些延续报告，则 64 也是达到目标所需的最小总成本。设第 $i$ 个控制的 $k$ 分量为 $k_i$，两候选模板之差是 $\pm2\beta d k_i$，其中符号对所有控制一致。拟合任意公共偏移后，两模板的最大范数距离为 $\beta d(\max k_i-\min k_i)$，正好是模板差极差的一半。两组有界误差可共同承担这个距离，故原始判别余量是 $\beta d(\max k_i-\min k_i)/2$。若控制逐次自适应选择，可先逐问返回两个纯模板的中点。序列结束后，选两个相反的常数偏移使极端误差居中，得到同一记录在两个候选下的实现。

若总长至多 63，达到最大和最小 $k_i$ 的两个不同控制的长度之和也至多 63。复用上节的精确整数搜索直到长度 34。若其中一词长至少 35，另一词长至多 28，极差因此至多 $1+0.94917$。两词均长至多 34 时，逐一比较长度和至多 63 的长度对，其最大可达极差在 $(1.95671784,1.95671785)$，由长度 $31,32$ 且 $k$ 符号相反的两个控制达到。乘 $\beta d/2$ 并用 $\beta<0.0799$，两种情况下的余量都小于 $0.00075491$。总长 64 的镜像次序对达到目标。此下界允许空控制和较短参考，也允许两条路线时长不同，因此也适用于逐腿等钟的配对。

- <a id="mirror-reunion-redshift-acceleration-curvature"></a> [四段重逢在平直加速实验室里也会产生钟差。增加什么读数能检验潮汐曲率？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-reunion-redshift-acceleration-curvature)
- <a id="mirror-static-hidden-rate-bound"></a> [两端钟和加速度计都与匀加速坐标的预言吻合，中间的钟最多还能偏离多少？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-static-hidden-rate-bound)
- <a id="mirror-three-column-finite-clock-inverse"></a> [能从两次重逢的钟差算出两侧站钟走多快吗？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-three-column-finite-clock-inverse)

- <a id="mirror-octant-route-accelerometers"></a> [球面上走一次直角弧，或转折后走两次，端站钟与沿路传回的加速度计各会读到什么？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-octant-route-accelerometers)
- <a id="mirror-two-orthogonal-clock-tidal-vector"></a> [直连一次和沿两个正交方向分段比较，在哪些读数上严格等价？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-two-orthogonal-clock-tidal-vector)
- <a id="mirror-quarter-hop-finite-aperture"></a> [观察窗有有限宽度时，两次正交步有多大比例会落进一次正交步的切片？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-quarter-hop-finite-aperture)
- <a id="mirror-three-clock-affine-spectral-sign"></a> [三个等距站的静止钟率成等差数列。用黎曼零点作频率时，读数也成等差数列吗？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-three-clock-affine-spectral-sign)
- <a id="mirror-four-ray-random-hop-test"></a> [每走一步都用起点作参照测回返概率，能区分四条原生射线和整个四元数球面吗？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-four-ray-random-hop-test)

- <a id="mirror-right-turn-midpoint-vector"></a> [只带一个方向标记，抵达后能读出经过的中点吗？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-right-turn-midpoint-vector)
- <a id="mirror-coherent-midpoint-fourier-modes"></a> [经过不同中点的路线若相干重合，哪些相位能被读出？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-coherent-midpoint-fourier-modes)
- <a id="mirror-midpoint-winding-one-shot"></a> [中点的相位绕数需要积累许多次试验才能知道吗？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-midpoint-winding-one-shot)

- <a id="mirror-midpoint-rh-parity-clock"></a> [怎样把零点钟接入正交中点实验，并用一个二值读数区分短延迟的响应？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-midpoint-rh-parity-clock)
- <a id="mirror-midpoint-aperture-winding-overlap"></a> [观察者放行同样多的中点路径，能保留下多少绕数信息？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-midpoint-aperture-winding-overlap)
- <a id="mirror-rh-midpoint-mode-tail"></a> [方向仪只接受有限个角模式，完整零点钟会漏掉多少试次？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-rh-midpoint-mode-tail)
- <a id="mirror-midpoint-parity-prime-abel"></a> [沿中点圆平均会把素数的信号抹去哪一部分？又能从扫描中恢复什么？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-midpoint-parity-prime-abel)

- <a id="mirror-finite-aperture-right-turn-continuation"></a> [两条路线在观察窗内投影出相同的方向，再走一步还能分辨它们吗？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-finite-aperture-right-turn-continuation)
- <a id="mirror-rh-midpoint-fifty-two-trials"></a> [需要多少次独立试验，才看得出角模式的响应来自第一对零点还是完整谱？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-rh-midpoint-fifty-two-trials)
- <a id="mirror-midpoint-prime-three-sample-noise"></a> [三个有限精度的奇偶读数能检出一个给定的素数幂响应吗？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-midpoint-prime-three-sample-noise)
- <a id="mirror-four-midpoint-prime-corners"></a> [把连续中点圆换成四个方向，素数折点会呈现什么形状？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-four-midpoint-prime-corners)
- <a id="mirror-four-angle-clock-inverse"></a> [从一个固定的四方向观察角连续扫描，能否解开两种延迟的混合？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-four-angle-clock-inverse)
- <a id="mirror-midpoint-rotated-grid-mode-error"></a> [每次把有限采样格转过一个随机角度，能否定量比较它和连续中点圆？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-midpoint-rotated-grid-mode-error)

- <a id="mirror-native-fixed-endpoint-midpoint-circle"></a> [保持起点和终点固定时，§38.18 的 64 个地址可以把中点窗转到哪些方位？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-native-fixed-endpoint-midpoint-circle)
- <a id="mirror-hurwitz-hub-midpoint-rationality"></a> [两个端站都是有理单位旋子，就能选到一条经过有理单位中点的双段路线吗？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-hurwitz-hub-midpoint-rationality)
- <a id="mirror-midpoint-exchanging-endpoints"></a> [如果仪器允许起点和终点交换，原生门能否把中点 $j$ 送到 $k$？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-midpoint-exchanging-endpoints)
- <a id="mirror-hurwitz-hub-midpoint-height"></a> [有理单位中点要用多大的分母，才能把第二段逼近四分之一圆弧？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-hurwitz-hub-midpoint-height)

- <a id="mirror-hurwitz-pell-zero-dark-samples"></a> [用零点钟读 Pell 有理中点时，分母增长会怎样改变样本数？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-hurwitz-pell-zero-dark-samples)
- <a id="mirror-hurwitz-pell-neighbor-counts"></a> [只比较两个可制备的有理中点，需要多少次暗端读数？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-hurwitz-pell-neighbor-counts)
- <a id="mirror-hurwitz-pell-full-spectrum-sample-bracket"></a> [平方延迟很小时，如何认证完整谱的样本需求？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-hurwitz-pell-full-spectrum-sample-bracket)

<a id="mirror-native-register-axis-ambiguity"></a>

**把所有地址的六个素数指数分别相加，能否判定三步后回到原来的轴？** `MODEL` 用 §38.18 的平方自由地址 $N\mid30030$ 代表已选的双侧旋子。这里测量的是 $i,j,k$ 的无向轴。右因子对三个轴的置换总是两个相反三循环中的一个。记 $\chi(N)=(N\mid71)$ 为模 71 的勒让德符号。它在地址素数 $2,3,5,7,11,13$ 上依次为 $+,+,+,-,-,-$。若右卦的三个符号为 $\beta_l$，则 $\chi(N)=-\beta_1\beta_2\beta_3$。直接共轭 $i$ 可见，它流向 $j$ 轴当且仅当 $\beta_1\beta_2\beta_3=1$。因此选定三循环的正向后，字中各步的有向步长为 $\chi(N)$ 或统一取其负号，终轴回返恰当这些步长之和模三为零。

`ARGUED` 按时间次序比较两个地址字 $(1,462,1)$ 与 $(14,33,1)$。它们每个地址的左右卦相同，因此带符号起点 $1$ 全程固定。两个字的地址乘积均为 $462$，六个素数寄存器的累计指数完全相同。第一个字的特征为 $(+,+,+)$，直接共轭得到终点 $-i$。第二个为 $(-,-,+)$，共轭得到 $j$。第一个返回 $[i]$，第二个离开它。在固定字长的一步实验中没有回返，二步回返恰当两个特征异号，而这一条件由地址乘积的特征决定。因此三步是相同总账掩盖不同回返的最短字长。结论比较已选择的地址所实施的旋转。运行按优先级选取首个可整除分式的程序还取决于输入寄存器。

- <a id="mirror-rational-quarter-midpoint-criterion"></a> [给定任意两个有理单位端点，怎样判定是否存在精确有理的双段中点？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-rational-quarter-midpoint-criterion)
- <a id="mirror-native-quarter-midpoint-census"></a> [§38.18 的原生端点中，哪些可以通过两段有理四分之一弧相连？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-native-quarter-midpoint-census)
- <a id="mirror-rational-quarter-path-denominator"></a> [若两个有理端点之间没有精确的有理双段路线，多走几段一定能补上吗？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-rational-quarter-path-denominator)
- <a id="mirror-hurwitz-hub-station-error"></a> [如果终站方位只标定到一个误差角，两段有理正交弧的障碍还能被检出吗？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-hurwitz-hub-station-error)
- <a id="mirror-two-leg-joint-denominator-bound"></a> [允许两段都偏离正交，能否在同样的分母预算下做得更好？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-two-leg-joint-denominator-bound)
- <a id="mirror-rational-quarter-path-three-classes"></a> [除了判定从 $1$ 能走到哪一侧，还能为每个起点标记所有有理正交步必定保持的量吗？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-rational-quarter-path-three-classes)
- <a id="mirror-hub-two-paths-same-transport"></a> [两个端站和全部方向输运都已确定，随身钟还可能区分路线吗？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-hub-two-paths-same-transport)
- <a id="mirror-rational-quarter-components"></a> [同一个标签能保证两个有理测站之间存在有限条正交弧吗？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-rational-quarter-components)
- <a id="mirror-hub-full-transport-mates"></a> [读出整个标架的输运后，中间测站还剩多少种可能？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-hub-full-transport-mates)

- <a id="mirror-quarter-native-bridge-observation"></a> [在相同总时长内，中途记录一次正交连通分支，会改变最后重逢的概率吗？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-bridge-quarter-native-bridge-observation)
- <a id="mirror-quarter-native-zero-clock-three-returns"></a> [同一段钟时能否分辨中途观测与重抽谱纵标？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-bridge-quarter-native-zero-clock-three-returns)
- <a id="mirror-quarter-bridge-mixture-two-times"></a> [只看末端分支，怎样估计三种制备各占多少？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-bridge-quarter-bridge-mixture-two-times)
- <a id="mirror-native-bridge-signed-revival"></a> [任意多次分支读数都相同，两种传播还能在终点分开吗？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-bridge-native-bridge-signed-revival)
- <a id="mirror-quarter-zero-clock-frequent-observation"></a> [在固定总时长内越来越频繁地读出分支，两种零点钟是否都会回到出发分支？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-bridge-quarter-zero-clock-frequent-observation)
- <a id="mirror-quarter-zero-clock-memory-scale"></a> [记录次数增加时，同一个零点钟要保留多少段，才能在终点看出记忆？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-bridge-quarter-zero-clock-memory-scale)
- <a id="mirror-quarter-zero-clock-height-scale"></a> [同样逐段重抽，有限零点表和完整谱为什么会给出不同的返回率？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-bridge-quarter-zero-clock-height-scale)

- <a id="mirror-quarter-class-finite-resolution"></a> [有理正交路径的三个分支，能用有限精度的方向读数分辨吗？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-bridge-quarter-class-finite-resolution)
- <a id="mirror-quarter-class-two-station-distance"></a> [如果出发与到达的有理测站都可选择，哪两个不同正交分支能靠得最近？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-bridge-quarter-class-two-station-distance)
- <a id="mirror-quarter-zero-clock-joint-resolution"></a> [频繁测量时，谱带变窄和同一零点被多次复用，都能增加返回率。怎样区分两者？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-bridge-quarter-zero-clock-joint-resolution)
- <a id="mirror-quarter-zero-clock-calibration-corners"></a> [若相干可见度也有误差，哪些素数幂读数能辨认中途发生了什么？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-bridge-quarter-zero-clock-calibration-corners)
- <a id="mirror-quarter-class-local-resolution"></a> [只考察某个实方向附近的测站，能改善最难区分的两个分支之间的距离吗？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-bridge-quarter-class-local-resolution)

- <a id="mirror-quarter-class-coherent-query-count"></a> [若测站以自旋门作用在探针上，要查询多少次才能分出一对已知候选？](appendix-a-hopf-fiber-clocks.md#hopf-probe-quarter-class-coherent-query-count)
- <a id="mirror-quarter-hopf-axis-parity"></a> [丢弃旋子的纤维相位，只留下它把 $i$ 送往的方向，还能读出正交分支吗？](appendix-a-hopf-fiber-clocks.md#hopf-probe-quarter-hopf-axis-parity)
- <a id="mirror-quarter-hopf-dark-zero-budget"></a> [要做多少次暗端口试验，才能分辨霍普夫轴的小偏转？](appendix-a-hopf-fiber-clocks.md#hopf-probe-quarter-hopf-dark-zero-budget)

<a id="mirror-quarter-hopf-fixed-resolution"></a>

**参考旋子固定为 $1$，只读一根霍普夫轴需要多精细的角度分辨率？** `ARGUED` 比较 $i$ 与 $q i\bar q$ 所在的无向直线，其中 $q=(a+bi+cj+fk)/D$ 属于另外任一正交分支，约分分母 $D\le B$，$B\ge2$。四个分子都是奇数。记两条无向直线的较小夹角为 $\theta\in[0,\pi/2]$，则
$$
\sin^2(\theta/2)=\frac{\min(a^2+b^2,c^2+f^2)}{D^2}.
$$
这是因为两条定向单位向量的内积为 $(a^2+b^2-c^2-f^2)/D^2$。最小值的分子可能为二，下一种可能至少为十。

设 $D_*$ 为上限内满足 $D\equiv2\bmod4$ 且 $D^2-2$ 可写成两个整数平方和的最大 $D$。则最小夹角恰为 $2\arcsin(\sqrt2/D_*)$。用 $D^2-2=a^2+b^2$ 的表示并令 $c=f=1$，即有原始解，且共轭给出另一个分支。这一选择优于所有分子至少为十的候选，证明如下。取 $F_t=2(t^2+t+1)$、$t\ge0$ 整数，则 $(F_t-1)^2+(2t+1)^2+2=F_t^2$。若 $T$ 是上限内最大模四余二数，选 $F_t\le T<F_{t+1}$，便有 $T\le F_t+4t\le5F_t/3$。所以 $10/T^2>2/F_t^2$。最优点必取分子二，继而由 $D_*$ 达到。[可达分支与两平方和检验](#mirror-quarter-hopf-axis-parity)

因 $F_{t+1}-F_t=O(\sqrt{F_t})$，这一最小角距为 $\sqrt8/B+O(B^{-3/2})$。作为同一标定的参照，[完整旋子的角距](#mirror-quarter-class-finite-resolution)具有 $B^{-1/2}$ 的尺度。两种读数都能精确指认分支，但只取一根轴会使不同分支在实角度上更接近。

- <a id="mirror-quarter-hopf-two-station-resolution"></a> [两端测站都可以移动时，单轴读数会把两个不同分支拉得多近？](appendix-a-hopf-fiber-clocks.md#hopf-probe-quarter-hopf-two-station-resolution)
- <a id="mirror-quarter-three-label-universal-probe"></a> [只知道一个自旋门的分母上限，不预先给出两个候选，怎样读出它属于哪个正交分支？](appendix-a-hopf-fiber-clocks.md#hopf-probe-quarter-three-label-universal-probe)
- <a id="mirror-quarter-hopf-rational-orbits"></a> [改变仪器的起始方向，哪些有理切片可以由同一个旋子相连？](appendix-a-hopf-fiber-clocks.md#hopf-probe-quarter-hopf-rational-orbits)
- <a id="mirror-quarter-hopf-two-input-risk"></a> [只有独立制备的自旋态可读时，增加一根正交输入轴能节省多少次重复？](appendix-a-hopf-fiber-clocks.md#hopf-probe-quarter-hopf-two-input-risk)
- <a id="mirror-quarter-hopf-spectrum-band"></a> [把细小的霍普夫轴读数差编码为延迟后，零点钟需要多宽的谱带才能辨认它？](appendix-a-hopf-fiber-clocks.md#hopf-probe-quarter-hopf-spectrum-band)

<a id="mirror-quarter-hopf-fixed-copy-instrument"></a>

**能否只用自旋输出模拟[零点钟暗端口](#mirror-quarter-hopf-dark-zero-budget)，不另外输入延迟？** `MODEL` 给仪器 $m$ 份相同的纯自旋态，$u$ 是它与亮参考态的平方重叠损失。要求在参考态上零误报，且响应不依赖绕参考轴的方位。若只校准一个已知备择 $u>0$，暗概率的最大值是 $1-(1-u)^m$：暗效应在全亮参考张量上为零，故至多是其正交补投影，而该投影可直接达到上界。对 $0<u<1$，模拟指定概率 $0<p(u)<1$ 的最少份数是 $\lceil\log(1-p(u))/\log(1-u)\rceil$；达到上界后按已标定概率随机保留点击即可。完整零点钟的短时式给出 $m\sim\log(1/u)/(4Z)$。

`ARGUED` 若要求同一仪器对未知 $u$ 工作，对参考轴方位取平均后，任意暗效应在对称子空间的激发数基底上对角化。因此可实现的响应恰是
$$
h(u)=\sum_{k=0}^m e_k{m\choose k}u^k(1-u)^{m-k},\quad
0\le e_k\le1,\quad e_0=0.
$$
反过来，测量激发数 $k$ 后以概率 $e_k$ 触发暗端口就得到该式。固定 $m$ 的 $h(u)/u$ 在零点附近有界，完整零点钟的 $p(u)/u$ 却随 $\log(1/u)$ 增长。因此任何固定份数都无法在趋零的一串正损失上精确复现该响应。

对于已知的有限目录 $u_1,\dots,u_r\in(0,1)$，情形不同。假定互异项目的目标值 $p_j$ 都在 $(0,1)$。令 $\Delta$ 为 $\{0,1,u_1,\dots,u_r\}$ 的最小间距，$s=\min_j\min(p_j,1-p_j)$。若 $m\ge(2/\Delta^2)\log(4/s)$，可用同一仪器逐项精确匹配。取互不相交的计数区间 $|k/m-u_j|<\Delta/2$，记 $A_{ij}$ 为真实值 $u_i$ 时落入区间 $j$ 的二项概率。Hoeffding 界给 $1-A_{ii}\le\eta=2e^{-m\Delta^2/2}\le s/2$，故 $\|I-A\|_\infty\le2\eta$。在区间外令暗概率为零，区间内令其为 $c_j$。解 $Ac=p$，则 $\|c-p\|_\infty\le\eta/(1-2\eta)\le s$，所有 $c_j$ 均在 $[0,1]$。这样可同时判读所有目录项并保持参考态零误报。

- <a id="mirror-quarter-equal-clock-onboard-turn"></a> [一次正交与两次正交可以同地、同时、等钟重逢。再给双方同一条行进指令，会走到哪里？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-quarter-equal-clock-onboard-turn)
- <a id="mirror-quarter-rest-to-rest-gyro"></a> [允许每次转弯前停稳，两只等时重逢的真实陀螺还会指向不同方向吗？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-quarter-rest-to-rest-gyro)
- <a id="mirror-quarter-equal-clock-thrust-threshold"></a> [若两条路线遵守同一推力上限，等固有时重逢最早能发生在什么时候？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-quarter-equal-clock-thrust-threshold)
- <a id="mirror-quarter-signed-midpoint-and-two-probes"></a> [若中途经过的点未知，能从两条等钟路线的续行位置把它找回来吗？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-quarter-signed-midpoint-and-two-probes)
- <a id="mirror-quarter-midpoint-three-first-arrivals"></a> [观察者只接收闪光，能读出折线经过了赤道的哪一侧吗？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-quarter-midpoint-three-first-arrivals)
- <a id="mirror-quarter-receiver-first-prime"></a> [两只钟同读之后，怎样把一个可测的路线差接到素数谱上？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-quarter-receiver-first-prime)
- <a id="mirror-arc-same-path-memory-different-clocks"></a> [同一赤道展度、同一记忆标记、同一条纹，是否固定了运动钟走过的时间？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-same-path-memory-different-clocks)

- <a id="mirror-arc-regional-clocks-radar-and-volume"></a> [三座球壳站的静止钟与往返光时都吻合，壳内的空间体积也相同吗？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-regional-clocks-radar-and-volume)
- <a id="mirror-arc-shell-volume-from-grazing-returns"></a> [观测站都设在最外球面时，能否测出两座壳层的体积差？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-shell-volume-from-grazing-returns)
- <a id="mirror-arc-shell-volume-and-local-noise"></a> [同一束光线的计时误差，对体积和局部径向标尺有相同的影响吗？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-shell-volume-and-local-noise)
- <a id="mirror-arc-shell-finite-ray-volume"></a> [把任意有限条掠射光线加到三座径向站，能精确确定壳体积吗？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-shell-finite-ray-volume)
- <a id="mirror-arc-shell-positive-energy"></a> [对同钟球壳加入引力场方程，哪些边界数据足以确定内部？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-shell-positive-energy)
- <a id="mirror-arc-shell-return-order-125"></a> [三座站的静止钟和径向光时都吻合时，绕壳内赤道一圈能区分两种几何吗？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-shell-return-order-125)
- <a id="mirror-arc-shell-positive-density-equal-echoes"></a> [若只给三个站点的钟与往返光时，同时要求正能量密度，还能有不同的壳内体积吗？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-shell-positive-density-equal-echoes)
- <a id="mirror-arc-shell-rh-rotation-period"></a> [用零点钟读出赤道输运时，会不会把某个非零转角误认成精确复原？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-shell-rh-rotation-period)
- <a id="mirror-arc-shell-native-best-turn"></a> [允许读出圈数并重选门字，能把125 阶回转逼近多少？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-shell-native-best-turn)

- <a id="mirror-arc-free-gyro-two-equatorial-laps"></a> [赤道上走一圈与两圈时，一个无力矩陀螺给出什么回转？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-free-gyro-two-equatorial-laps)
- <a id="mirror-arc-free-spin-flat-calibration"></a> [一圈与两圈的自由陀螺在平直参考上也有运动学转动。怎样把它校到零？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-free-spin-flat-calibration)
- <a id="mirror-arc-free-spin-rational-two-speeds"></a> [沿赤道走一圈和两圈，能用全有理的速度与路程份额，同时规定钟差和自旋读数吗？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-free-spin-rational-two-speeds)
- <a id="mirror-arc-free-gyro-bounded-refocus"></a> [去掉瞬时速度脉冲，能让等钟两臂的矢量完全重合、自旋相差一个负号吗？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-free-gyro-bounded-refocus)

<a id="mirror-native-subdivide-one-law"></a>

**如果把一次转动和两次转动使用同一套抽取规则，究竟哪种观测会保持等价？** `MODEL` 取第 38.18 节原生旋子的 24 个带符号 Hurwitz 单位组成的群 $G$。一次操作独立抽取 $g\sim\mu$，两次操作读乘积 $g_2g_1$，分布为 $\mu*\mu$。这里比较的是独立的经典抽取；相干路径求和需要另行指定振幅。

`ARGUED` 若读出完整群元素，一次与两次的分布一致恰在 $\mu$ 为某个子群的均匀分布时成立。因为正概率支撑 $H$ 满足 $HH=H$，有限性使它成为子群。取概率最大处 $x$，则 $\mu(x)=\sum_{h\in H}\mu(h)\mu(h^{-1}x)$ 是最大值的加权平均，因而每个 $h^{-1}x$ 都取到最大值。这些点遍历 $H$，故分布均匀。反向结论直接由群乘法的置换性得到。

具体地，按 $1,i,j,k$ 的坐标顺序，从每一对 $g,-g$ 中取第一个非零坐标为正者，构成 12 个代表的集合 $S$，令 $\mu$ 在 $S$ 上均匀。忽略中心符号的空间标架在一次与两次后都均匀分布于 12 种四面体旋转。有符号记录则只需判断乘积是否落在 $-S$。一次抽取该概率为零，两次为 $50/144=25/72$。可直接枚举：在二倍坐标中，$S$ 由四个正坐标轴向量与八个 $(1,\pm1,\pm1,\pm1)$ 构成；轴向量的非零坐标取 $2$。将两个向量作四元数乘法后除以 $2$，在 $12^2$ 个有序结果中计数。每一对相反结果的计数和为 $12$，故落入 $-S$ 的概率也是两分布的总变差。实际读出此符号需要保留有向旋子记录或相干参考。

<a id="mirror-arc-equal-clock-spin-two-circuits"></a>

**沿同一赤道走一圈与两圈，怎样让时钟相同，却在相干合束时读到圈数？** `MODEL` 取[壳内赤道输运](#mirror-arc-shell-return-order-125)的 $r=3/2$，以 $L$ 表示其周长，并设 $c=1$。第一臂先静止 $9L/4$，再以 $12/13$ 走一圈；第二臂以 $3/5$ 走两圈。两臂都在实验室时刻 $10L/3$ 重逢，固有时同为 $8L/3$。在转入和转出运动时允许理想瞬时变速。使两臂在同一实验室标架中静止重逢，并匹配终端动量。若第 $j$ 臂的自由自旋输运为 $F_j$，目标空间平行输运的连续提升为 $H_j$，静止标架中的补偿器施加 $H_j F_j^{-1}$。对每个重复次数，使用相对自旋作用已知的匹配对照设定零相位。将导轨、等待、脉冲、补偿及可能用于筛选成功试次的测量所引入的两臂标量相位差计入 $\phi$。在保留的试次中，两臂等幅且终端记录态相同。在有向心加速度的圆周上，用自由陀螺执行这个协议还需另行校准运动所产生的转动。

`ARGUED` 令 $\beta=3\pi/125$，以平直参考固定提升的符号。重复 $N$ 次整套历程，再合并等幅的两臂，匹配空间模式并校准导轨相位。设初始自旋沿转轴的极化分量为 $s\in[-1,1]$，按所选轴向令相对自旋幅为 $C_N=\cos(N\beta)+i s\sin(N\beta)$。外加相位 $\phi$ 给出 $P_+(\phi)=[1+\operatorname{Re}(e^{i\phi}C_N)]/2$。故对零相位偏置，端口读数与初始极化无关。到 $N=125$，两路的矢量标架第一次完全复原，而相对自旋为 $-1$，初始亮端口完全变暗；到 $N=250$ 恢复原端口。

无极化制备的条纹可见度为 $|\cos(3\pi N/125)|$。由于分母 $125$ 为奇数，整数圈数无法使条纹完全消失。最小可见度为 $\sin(\pi/250)$，第一次出现在 $N=21$，因为 $3\cdot21=63$ 是离 $125/2$ 最近的整数之一。单看实验室用时与固有时，两路在每次重逢都一致。读取中心符号用到了相干参考和预先规定的自旋输运。

<a id="mirror-native-subdivision-coherent-signed-register"></a>

**把一段演化在中间切开，什么时候真的保留了路径振幅？** `MODEL` 取第 38.18 节的双侧旋子门，按执行顺序，地址字 $(2,455,429)$ 在带符号寄存器上作用为 $I$，而 $(2,286,154)$ 作用为 $J:g\mapsto-g$。由六个地址按左右因子分别相乘即可核对两项作用。从 $+1$ 或 $-1$ 出发，两种字的每一步相邻单位旋子内积都是 $1/2$；在 $-\kappa\log(\text{内积})$ 的时钟下，两路均耗时 $3\kappa\log2$。取 $|+1\rangle,|-1\rangle$ 为两个可区分的寄存器态，另行制备两字的相干系数。若只读在初点、中点和末点的空间旋转，$+1$ 与 $-1$ 投影到同一点。

`ARGUED` 令 $P_\pm=(I\pm J)/2$，$U(t)=P_++e^{-i\omega t}P_-$。这给出严格的拼接律 $U(T/2)^2=U(T)$，取 $T=6\kappa\log2$ 时每一半正好符合三步门的时钟。由 $|+1\rangle$ 出发，最终读到 $|-1\rangle$ 的概率为 $\sin^2(\omega T/2)$。若中点的两个有向态各留下归一化记录 $e_+,e_-$，最后忽略该记录，写 $c=\langle e_-,e_+\rangle$。在两条翻号历史中，中点分别为 $+1,-1$，两项的系数都是 $(1-e^{-i\omega T})/4$。相加后得到
$$
P_{\rm flip}=\tfrac12(1+\operatorname{Re}c)\sin^2(\omega T/2).
$$
当 $\omega T=\pi$，相同记录给出必然翻号；正交记录给出翻号概率 $1/2$。两种设置使用相同门字、半程时长及端点投影，区分它们的是中途记录对相干交叉项的影响。

<a id="mirror-free-shell-pell-calibration"></a>

**两臂各自始终只用一个有理速度参数，和理想标定能相差多少？** `MODEL` 沿用等钟圆周协议，双圈臂取既约分数 $w=p/q\in(0,1/2)$，单圈臂取 $2w$。记 $\gamma(w)=(1+w^2)/(1-w^2)$，$\Delta=2\gamma(w)-\gamma(2w)$。以目标 $\Delta=-1$ 为参照，精确误差为
$$
s_q=\Delta+1=\frac{2(1-7w^2)}{(1-w^2)(1-4w^2)} .
$$
有限分母无法使 $q^2-7p^2$ 为零。若沿一列分母趋于无穷的标定有 $s_q\to0$，必有 $w\to1/\sqrt7$。因此 $q^2|s_q|$ 的下极限至少为 $49/9$，因为分子含非零整数 $|q^2-7p^2|\ge1$，分母趋于 $18/49$。

`ARGUED` 展开 $(8+3\sqrt7)^j=q_j+p_j\sqrt7$。每一对正整数都满足 $q_j^2-7p_j^2=1$，故互素，并从下方逼近 $p_j/q_j\to1/\sqrt7$。在这列有理参数上 $q_j^2s_{q_j}\to49/9$，达到下界。前三个参数为 $3/8,\ 48/127,\ 765/2024$。在径向系数 $A$ 已定的壳上，每次重逢的未折回自旋半角偏差是 $-\pi s_q/A$，连续重复 $N$ 次则累积为 $-N\pi s_q/A$。这一分母界对应每臂恒速的约束；改变速度段会改变可用的标定。

<a id="mirror-free-shell-pell-paired-zero"></a>

**同一个有理标定误差，用几何指针和零点钟去读，会多大？** `MODEL` 取 $q^2-7p^2=1$ 的[佩尔标定](#mirror-free-shell-pell-calibration)，在 $A=125/128$ 的赤道上将单圈与双圈协议重复 $125$ 次。理想标定下整个矢量标架复原。对 $w=p/q$，记误差 $s_q=\Delta+1$。当 $q$ 充分大，实际标架相对于理想标架的主角为 $\theta_q=256\pi s_q$，因为自旋半角每次偏移 $-\pi s_q/A$，矢量转角是其两倍。因此
$$
q^2\theta_q\longrightarrow C=\frac{12544\pi}{9}.
$$

`ARGUED` 指针方案选取垂直于转轴的纯自旋，测量其正交输出，概率 $P_{\rm geom}=\sin^2(\theta_q/2)\sim C^2/(4q^4)$。另一方案记录同一个矢量主角，以单位增益把它送入[共用带符号纵坐标的合束器](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)。按书内[经典临界线声明](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)取有符号 $\gamma$，按重数赋予每条 $(1+\gamma^2)^{-1}/Z$ 的概率。写 $F(u)=\mathbb E\cos(\Gamma u)$。由完整配对谱的原点尖点 $1-F(u)\sim |u|\log(1/|u|)/(2Z)$，暗端概率满足
$$
P_{\rm zero}=\frac{1-F(\theta_q)}2\sim\frac{C}{2Z}\,\frac{\log q}{q^2}.
$$
在无背景、独立制备并逐次记录的实验模型中，到第一次暗端事件的平均次数分别为 $1/P_{\rm geom}$ 与 $1/P_{\rm zero}$。若始终使用同一张有限零点表，余弦和在原点有有限二阶导数，相应概率恢复为 $q^{-4}$ 阶。读数差异取决于谱带与制备，壳上的几何误差是同一个。

- <a id="mirror-orthogonal-signed-endpoint-law"></a> [从同一点出发，走一个象限和连续走两个象限，能给出完全相同的有向端点分布吗？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-orthogonal-signed-endpoint-law)
- <a id="mirror-native-signed-subdivision-recurrence"></a> [每次细分后空间标架都均匀，末端的中心符号又会怎样变化？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-native-signed-subdivision-recurrence)
- <a id="mirror-orthogonal-spin-unknown-endpoint"></a> [若单象限与双象限给出相同的有向端点，还能用一个自旋辨认本次走了哪条路线吗？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-orthogonal-spin-unknown-endpoint)
- <a id="mirror-orthogonal-literal-one-fixed-pointer"></a> [出发前固定一根空间指针，能在所有终点辨认单象限和双象限吗？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-orthogonal-literal-one-fixed-pointer)

- <a id="mirror-arc-native-best-sign-section"></a> [能否重新约定每个四面体空间旋转的正负代表，使一次与两次抽取在带符号端点上也等价？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-native-best-sign-section)
- <a id="mirror-arc-literal-pointer-prime-gains"></a> [能否把单、双象限实验的指针读数接入零点钟，并从中重建初始方向？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-literal-pointer-prime-gains)
- <a id="mirror-orthogonal-spin-repeated-clocks"></a> [用 $k$ 次独立的行程，可以把单次自旋读数改善到什么程度？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-orthogonal-spin-repeated-clocks)
- <a id="mirror-arc-native-unread-two-step-signs"></a> [若观察者只漏掉一些中途读数，带符号的末端还能恢复多少？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-native-unread-two-step-signs)

- <a id="mirror-minimal-arc-time-profile"></a> [固定一条空间圆弧，同时出发、同时经过弧长中点、同时到达，两只随行钟能差多少？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-minimal-arc-time-profile)
- <a id="mirror-arc-omitted-midpoints-prime-corner"></a> [能否用首个素数折点测出遗漏中途观测后的符号偏差？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-omitted-midpoints-prime-corner)

<a id="mirror-arc-literal-pointer-finite-scan"></a>

**只测[零点相位钟](#mirror-arc-literal-pointer-prime-gains)的斜率跳变，增益要扫到多大才能恢复指针的三个平方分量？** `MODEL` 使用全体带重数的正负零点、理想的尖点位置及带符号跳高。设三个亏量按 $d_1\ge d_2\ge d_3$ 排列。每项在 $[0,1]$，且 $\sum d_a=2$。因此 $d_1\ge2/3$，又因 $d_1\le1$ 而有 $d_2\ge1/2$。

`ARGUED` 开区间 $0<g<2\log2$ 足够。第一处跳变给出 $d_1$ 及其重数。从跳变数据中扣去这些通道的全部贡献，包括较高素数幂。若最大值只出现一次且 $d_2>1/2$，第二个亏量的首跳仍在区间内，剩下一个由总和给出。若余下两项在区间内都没有跳变，则二者都至多为 $1/2$。总和迫使三项为 $(1,1/2,1/2)$。这也解释了为何无需测量右端点。

对任何 $0<G<2\log2$，取小量 $0<\epsilon<1/2$ 使 $(1/2+\epsilon)G<\log2$。两组亏量 $(1,1/2,1/2)$ 与 $(1,1/2+\epsilon,1/2-\epsilon)$ 都来自单位指针，在 $0<g<G$ 内只有共同的 $d=1$ 通道可能产生跳变。故二者的跳变记录完全相同。这个下界针对只记录跳变位置和跳高的仪器，光滑区间内的函数值是另一种数据。

- <a id="mirror-arc-rational-travelling-clock-range"></a> [在同一条空间圆弧的两钟实验里，还能读出哪些钟时？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-rational-travelling-clock-range)
- <a id="mirror-arc-clock-delay-and-memory-fringes"></a> [在两只钟沿同一圆弧行走的例子中，如何用干涉读出钟差？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-clock-delay-and-memory-fringes)
- <a id="mirror-clock-stations-invisible-speed-orders"></a> [若观察者在同一条弧上多次切割，同时记录每次到站的坐标时刻与固有时，能够恢复行走次序吗？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-clock-stations-invisible-speed-orders)

<a id="mirror-compact-round-shell-heat-resolution"></a>

**把路径限制在紧致的三维球面上，能自动消去任意细尺度的贡献吗？** `MODEL` 取单位圆球面 $S^3$，把欧氏时间 $s>0$ 的标量扩散作为一种指定的路径加权。热迹 $H(s)=\operatorname{Tr}e^{-s\Delta}$ 对全部闭路的返回热核作空间积分，其中 $\Delta$ 取非负号。次数 $\ell$ 的四维齐次调和多项式限制到球面后，特征值为 $\ell(\ell+2)$，维数为 $\binom{\ell+3}{3}-\binom{\ell+1}{3}=(\ell+1)^2$。这些球谐给出完整的标量谱。[球面热核与标量谱，表 4](https://doi.org/10.1140/epjc/s10052-020-7784-2)

`ARGUED` 令 $n=\ell+1$，则
$$
H(s)=e^s\sum_{n\ge1}n^2 e^{-sn^2},\qquad
\lim_{s\downarrow0}s^{3/2}H(s)=\int_0^\infty x^2e^{-x^2}dx=\frac{\sqrt\pi}{4}.
$$
第一式在每个 $s>0$ 收敛，第二式是网格间距为 $\sqrt s$ 的黎曼和。若观察者只保留对径点 $u,-u$ 取值相同的标量场，则只余偶数 $\ell$、即奇数 $n$，热迹首项减半。空间商 $\mathbb{RP}^3$ 的体积也从 $2\pi^2$ 减半。两空间都齐性，对角热核等于热迹除以体积，故二者在 $s\downarrow0$ 时均渐近于 $(4\pi s)^{-3/2}$。有穷体积与任意小扩散尺度可以并存。要将某个有理门的有限求和解释为连续路径积分，还需指定路径权重、细分方式及极限的意义。

- <a id="mirror-arc-clock-reconstruct-speed-resolution"></a> [从有限站点的读数逼近逐点速率，误差来自哪里？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-clock-reconstruct-speed-resolution)
- <a id="mirror-arc-clock-schedule-hexagram-parity"></a> [各站的两只钟都给出相同读数时，如何记录速率的先后？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-clock-schedule-hexagram-parity)
- <a id="mirror-arc-clock-schedule-spin-lift"></a> [双侧门指针记录快慢次序的奇偶时，还能推测自旋提升的正负吗？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-clock-schedule-spin-lift)

- <a id="mirror-arc-shell-static-clocks-radar"></a> [若把极小圆弧体的有理钟速律直接规定为引力红移，如何检验它对应哪种空间几何？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-shell-static-clocks-radar)

<a id="mirror-arc-clock-cuts-first-prime-ratio"></a>

**在[快慢顺序相反的两次行程](#mirror-clock-stations-invisible-speed-orders)间，能否用书中已核验的 RH 零点钟定位观察切面？** `MODEL` 区间长 $L$，中途站的弧长坐标为 $0<x<L$，记 $m=\min(x,L-x)$。两次首次到站的坐标时差 $d_t=5m/12$，固有时差 $d_\tau=7m/12$。将钟差送入两路等幅相干的暗端口，两路共享一次零点抽样，不留可区分的路径记录。装置将两路的首次到站读数相干存储，补偿抵达时差，以同一增益单位在同一事件合束，并在零增益时标定为全暗。选取完整的带重数正负零点谱，权重为 $1/[Z(1+\gamma^2)]$，记 $F(s)=\mathbb E\cos(\gamma s)$。两种钟各给出 $P_X(g)=[1-F(gd_X)]/2$。此耦合使用[经典 RH 冻结声明](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)所确定的临界线谱。[上游冻结项 GRH.riemannHypothesis](https://github.com/the-omega-institute/trureturing/blob/074c85a26518083daac921bba2e56bbcc98d66e4/Golden/Frozen/state/D5/S3/Zeros/GRH.lean.json)

`ARGUED` 由[显式公式的素数折点](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)，首次正增益跳变的位置与导数跃量为
$$
g_X=\frac{\log2}{d_X},\qquad J_X=-\frac{d_X\log2}{2Z\sqrt2}.
$$
故 $g_t/g_\tau=J_\tau/J_t=7/5$，且两个通道都满足 $g_XJ_X=-(\log2)^2/(2Z\sqrt2)$。固有时通道给出 $m=12\log2/(7g_\tau)$，两个镜像站位 $x,L-x$ 仍给出相同读数。若仪器只在开区间 $0<g<G$ 记录尖点，须有 $m>12\log2/(7G)$ 才能检出这个素数折点。弧长中点最早可检出，条件为 $G>24\log2/(7L)$。有限零点截断给出的光滑曲线需要另行规定有限精度下的检测程序。

- <a id="mirror-shell-finite-echo-volume-blindness"></a> [若在有限多个已知半径测量壳上钟速与径向光回波，两个观测站之间的空间还能怎样变化？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-shell-finite-echo-volume-blindness)
- <a id="mirror-shell-radial-angular-sector-holonomy"></a> [取相同的两个端点，先沿半径再走圆弧，与先走圆弧再沿半径，能否得到同一指针方向？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-shell-radial-angular-sector-holonomy)
- <a id="mirror-shell-echo-distance-volume-region"></a> [固定回波时长，再测得壳层的径向厚度，能给体积多紧的界？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-shell-echo-distance-volume-region)
- <a id="mirror-shell-quarter-and-rational-oblique-sector"></a> [把正交扇区从四分之一圈加到两次四分之一圈，能读出全部输运系数吗？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-shell-quarter-and-rational-oblique-sector)

- <a id="mirror-round-shell-one-two-orthogonal-same-clocks"></a> [能否在同一个紧致三维球面上实际画出一次与两次正交转弯，使两路同长、同钟，末端的普通指针也重合？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-round-shell-one-two-orthogonal-same-clocks)
- <a id="mirror-round-shell-equal-route-aperture-cut"></a> [一次和两次直角转弯的等时算例可以把纬线圆弧扫过的角度缩到半圈以内吗？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-round-shell-equal-route-aperture-cut)
- <a id="mirror-antipodes-great-arc-right-join-classification"></a> [若把过去极点和未来极点指定为 $S^3$ 上的对径点，圆弧的选取怎样改变一次与两次转弯的比较？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-antipodes-great-arc-right-join-classification)
- <a id="mirror-antipodes-right-joins-bisector-spin"></a> [赤道上的两个正交接点能让末端指针看起来恰好走过了哪一条直达半圈？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-antipodes-right-joins-bisector-spin)
- <a id="mirror-pole-clock-spin-circle-of-routes"></a> [知道极点间的末端输运，再加入零点钟，能恢复两个赤道接点吗？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-clock-spin-circle-of-routes)
- <a id="mirror-pole-circle-four-coherent-memory-copies"></a> [在极点间尚未确定的方向圆上，观察者需要保留几份方向记忆？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-circle-four-coherent-memory-copies)
- <a id="mirror-pole-circle-memory-error-exponent"></a> [把同一个中点方向的四份记忆推广到任意 $n$ 份，误判概率会怎样变化？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-circle-memory-error-exponent)
- <a id="mirror-round-one-two-join-detuning-first-prime"></a> [一次与两次正交转弯恰好等钟时，零点相位钟能测出多小的偏离？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-round-one-two-join-detuning-first-prime)

- <a id="mirror-poles-equal-clock-midpoint-transport"></a> [两路若从同一极点出发，在赤道相遇后又在对极相遇，两次相遇时所有固有时相位都相同，中途还能测出什么？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-poles-equal-clock-midpoint-transport)
- <a id="mirror-pole-midpoint-clock-speed-threshold"></a> [在赤道与对极都对表的实验中，加上速限后还能容许多大的赤道绕行？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-midpoint-clock-speed-threshold)
- <a id="mirror-pole-midpoint-pointer-reconstructs-waypoints"></a> [在赤道相遇后又在终点同钟的实验里，一个中途读数能恢复多少路线？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-midpoint-pointer-reconstructs-waypoints)
- <a id="mirror-pole-midpoint-pointer-angular-resolution"></a> [给中途指针一个有限精度，两个路点会被放大多少误差？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-midpoint-pointer-angular-resolution)
- <a id="mirror-pole-midpoint-spin-two-passes"></a> [把有向中途指针换成一颗自旋，单次测量辨认相反接点顺序的概率有多大？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-midpoint-spin-two-passes)
- <a id="mirror-pole-tilted-spin-four-way-record"></a> [若把四方向的相位记忆直接交给空间输运制备，四份读数的正确率会变多少？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-tilted-spin-four-way-record)
- <a id="mirror-pole-midpoint-whichway-visibility"></a> [如果观察者在两钟相遇的赤道事件给自旋留下一份记忆，再让两路相干抵达对极，终点会看到什么？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-midpoint-whichway-visibility)
- <a id="mirror-pole-midpoint-detector-axis-knowledge"></a> [保持终点干涉相同，观察者能否通过改变记忆窗方向，读到更多的路径信息？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-midpoint-detector-axis-knowledge)
- <a id="mirror-pole-marked-clock-two-calibrations"></a> [若中途的记忆标记与钟差同时影响亮度，怎样分开测量？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-marked-clock-two-calibrations)
- <a id="mirror-pole-marker-random-axis-disclosure"></a> [中点自旋的测量轴能随机选择并记入日志时，何时应把测量方向放在横向平面？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-marker-random-axis-disclosure)
- <a id="mirror-pole-complex-marker-phase-disk"></a> [若两种中点记忆只相差一个相位，单看记忆辨不出路径，终点条纹还会变化吗？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-complex-marker-phase-disk)
- <a id="mirror-pole-marker-optimal-finite-axis-catalogue"></a> [随机横向轴若只能从 $K$ 种仪器设置中挑选，最坏情形会损失多少分辨率？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-marker-optimal-finite-axis-catalogue)
- <a id="mirror-pole-marking-hexagram-hours"></a> [若用六十四卦门为中点自旋选择观测轴，一拍与两拍会给出相同的路径信息吗？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-marking-hexagram-hours)
- <a id="mirror-pole-hexagram-minimum-axis-labels"></a> [六十四卦产生的观测轴有六个带符号的结果，能否把日志压缩成更少的标号？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-hexagram-minimum-axis-labels)

- <a id="mirror-hexagram-coherent-path-sum"></a> [若把六十四卦门的标号保持相干，到末端再擦除，一拍和两拍会给出怎样的端点？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-coherent-path-sum)
- <a id="mirror-hexagram-one-two-same-program-ray"></a> [在六十四门的有限路径和中，能否让一次更新与两次更新给出完全相同的程序射线？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-one-two-same-program-ray)
- <a id="mirror-hexagram-signed-lift-parity"></a> [若把旋子 $q$ 与 $-q$ 存入两个可相干比较的标签，一拍与两拍的重合还留下什么？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-signed-lift-parity)
- <a id="mirror-hexagram-one-two-rh-swap-prime"></a> [在一拍与两拍程序射线重合的设置上，若零点钟给负号引入相位差，怎样读出偏离？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-one-two-rh-swap-prime)
- <a id="mirror-hexagram-all-equal-one-two-phase-masks"></a> [给六十四门的均匀控制加相位，哪些设置能让走一拍和两拍的程序态相同？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-all-equal-one-two-phase-masks)
- <a id="mirror-hexagram-signed-phase-fidelity-bound"></a> [在二十四标签程序里，能否重新调整三类门相位，把一拍与两拍的差异消掉？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-signed-phase-fidelity-bound)
- <a id="mirror-hexagram-discrete-haar-endpoint-test"></a> [重复六十四门的路径求和，怎样检验端点能否替代连续旋子平均？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-discrete-haar-endpoint-test)
- <a id="mirror-hexagram-input-odd-weight-optimum"></a> [怎样制备起点的两个符号，使一拍与两拍最容易分辨？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-input-odd-weight-optimum)

- <a id="mirror-hexagram-two-rotor-cuts-seventh-moments"></a> [把同一组端点从两个方位读取，能把连续平均的六次偏差消掉吗？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-two-rotor-cuts-seventh-moments)
- <a id="mirror-hexagram-uniform-two-step-source"></a> [比较两个方位的端点平均需要均匀制备旋子，实际要走几次六十四门？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-uniform-two-step-source)
- <a id="mirror-hexagram-rational-cut-signed-error"></a> [若只能用有理单位旋子逼近第二个观测方位，同一偏角在测量中有多大？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-rational-cut-signed-error)
- <a id="mirror-hexagram-rotor-readout-paired-zero-corners"></a> [若切面的微小转动来自零点钟，怎样从轴向偏差与混合矩读出参考方位？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-rotor-readout-paired-zero-corners)
- <a id="mirror-hexagram-heat-endpoint-positive-time"></a> [从相同的单位旋子出发，要等多久才能分辨有限门路径和与连续扩散？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-heat-endpoint-positive-time)

- <a id="mirror-hexagram-first-equator-26"></a> [把两端都固定为同一对极点，能在第一次穿过赤道时识别六十四门的路径吗？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-first-equator-26)
- <a id="mirror-hexagram-first-equator-least-degree"></a> [第一次穿过赤道时，八次读数一定要这么高吗？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-first-equator-least-degree)
- <a id="mirror-hexagram-antipodal-bridge-first-hit-counts"></a> [七次矩匹配的权重与等概率抽取门地址得到的首次命中分布差多少？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-antipodal-bridge-first-hit-counts)
- <a id="mirror-hexagram-antipodal-two-right-count"></a> [在三拍对极桥中，有多少条路线在两个接点都真的转过直角？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-antipodal-two-right-count)
- <a id="mirror-hexagram-native-semicircle-pointer-gap"></a> [两个直角的门路径有平滑半圈给出相同的末端指针，这条半圈本身能否由原有门走出？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-native-semicircle-pointer-gap)
- <a id="mirror-hexagram-native-semicircle-mixture-gap"></a> [如果每次从可走的平滑半圈里随机挑一条，只看平均指针，能否复现两个直角？](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-native-semicircle-mixture-gap)

- <a id="mirror-hexagram-coherent-pointer-half"></a> [随机选择半圈留下了指针偏差。若到终点才相干擦除路线记录，能否精确复现双直角输运？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-coherent-pointer-half)
- <a id="mirror-hexagram-shared-control-spin-or-pointer"></a> [若同一组平滑路径既要供指针读取，又要允许改用自旋，相干擦除还有效吗？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-shared-control-spin-or-pointer)
- <a id="mirror-hexagram-shared-path-tensor-witness"></a> [观察者让指针和自旋沿同一路线同时穿行，两者任选其一的模拟能否保留全部联合读数？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-shared-path-tensor-witness)
- <a id="mirror-hexagram-coherent-pointer-rh-delay"></a> [相干半圈复现双直角指针时，怎样发现其中一条钟与其他支路失步？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-coherent-pointer-rh-delay)
- <a id="mirror-hexagram-rational-second-catalog-tensor"></a> [同行探针的联合读数区分了原有半圈。若允许同一组门从另一个有理方位实际出发，结论怎样改变？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-rational-second-catalog-tensor)
- <a id="mirror-hexagram-rational-joint-success-supremum"></a> [多加一个有理方位之后，保留联合输运的精确性，能把成功概率推到一吗？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-rational-joint-success-supremum)
- <a id="mirror-hexagram-joint-choi-one-sided"></a> [指针与自旋同行时，能否在一次端点测量中得到一个只在双直角目标上出现的结果？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-joint-choi-one-sided)
- <a id="mirror-hexagram-uniform-address-joint-synthesis"></a> [四条有理方位的精确合成需要怎样的地址资源？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-uniform-address-joint-synthesis)
- <a id="mirror-hexagram-double-catalog-joint-optimum"></a> [在余弦 $3/5$、正弦 $4/5$ 的两组方位中，把体对角半圈也用上，能否提高联合探针的成功率？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-double-catalog-joint-optimum)
- <a id="mirror-hexagram-perfect-one-shot-shared-probe"></a> [若观察者可以改变同行探针的制备，能否把双直角的检出概率从一半推到一？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-perfect-one-shot-shared-probe)
- <a id="mirror-hexagram-unknown-bisector-universal-port"></a> [事先只知道实验台的三条坐标轴，不知道双直角路线是哪条面对角，同行探针一次能有多大把握识别转折？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-unknown-bisector-universal-port)
- <a id="mirror-hexagram-first-hit-pulse-reads-order"></a> [经过 $i,j$ 和经过 $j,i$ 的两条路线具有同一个平分点。一次沿途操作能否辨认先后？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-first-hit-pulse-reads-order)
- <a id="mirror-hexagram-first-hit-rh-order-clock"></a> [两路总固有时完全相同，把首次赤道脉冲接到零点钟上还能辨认接点的次序吗？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-first-hit-rh-order-clock)
- <a id="mirror-hexagram-first-hit-all-ordered-classes"></a> [首次穿越时的相位脉冲能把全部二十四种有序接点分到多细？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-first-hit-all-ordered-classes)
- <a id="mirror-hexagram-two-hit-echo-clock-sharing"></a> [若把零点脉冲施加两次，一次在进入赤道时，一次在离开时，第二次会加强还是擦除次序读数？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-two-hit-echo-clock-sharing)
- <a id="mirror-hexagram-six-bisector-rays"></a> [统一的赤道平分轴探测成功后，保留下来的联合态还能告诉我们是哪条线吗？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-six-bisector-rays)
- <a id="mirror-hexagram-k-successful-bisector-memories"></a> [若同一面对角平分轴在 $k$ 次独立成功的探测中保持固定，记忆可怎样合读？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-k-successful-bisector-memories)
- <a id="mirror-hexagram-one-traversal-unambiguous-label-obstruction"></a> [在一次联合输运后，能否偶尔报出一条具体平分轴，且对所有其他平分轴与所有平滑路线都绝无误报？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-one-traversal-unambiguous-label-obstruction)

- <a id="mirror-hexagram-first-hit-quarter-phase-catalogue"></a> [在十二类有序路线之间辨认，一次穿越时给指针加多少相位最好？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-first-hit-quarter-phase-catalogue)
- <a id="mirror-hexagram-all-inputs-first-hit-bound"></a> [四分之一周脉冲配合最大纠缠输入时正确率为 $3/4$。改用任意参考系统，一次穿越能否做得更好？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-all-inputs-first-hit-bound)
- <a id="mirror-hexagram-two-traversals-exact-order-class"></a> [若允许同一条未知路线独立走两遍，能否突破单次辨认的 $3/4$ 上界，把十二类全部精确认出？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-two-traversals-exact-order-class)

- <a id="mirror-hexagram-two-quarter-pulse-rh-noise"></a> [在两遍精确读出中，两次脉冲若受同一个零点钟扰动，会把目标错认成什么？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-two-quarter-pulse-rh-noise)
- <a id="mirror-hexagram-two-cut-required-input-correlations"></a> [两遍精确辨向使用了相关的输入权重。这种相关性是否为实验所必需？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-two-cut-required-input-correlations)
- <a id="mirror-hexagram-neighbor-rejection-region"></a> [在两次共轭脉冲的实验中，只测一个增益就能核对哪些噪声模型？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-neighbor-rejection-region)
- <a id="mirror-hexagram-controlled-spin-lifts-common-reversal"></a> [两遍指针测量已经识别十二类，如何进一步辨认两个接点同时反向的两条路线？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-controlled-spin-lifts-common-reversal)
- <a id="mirror-hexagram-only-rejection-recovers-zero-clock"></a> [两遍读头若只登记“拒收”，还能查出零点钟的谱吗？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-only-rejection-recovers-zero-clock)

- <a id="mirror-hexagram-rejected-fraction-small-gain"></a> [双遍端点读头在小增益下很少出错。只看出错的尝试，全谱零点钟和有限零点表给出的拒收比例相同吗？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-rejected-fraction-small-gain)

- <a id="mirror-arc-rational-clock-dispersion"></a> [有理极小圆弧分配在每个时刻都满足平方和一。走完整条路后，两项平均读数在什么条件下仍满足同一个等式？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-rational-clock-dispersion)
- <a id="mirror-arc-four-rates-endpoint-clock-match"></a> [同一条导轨、同一实验室总时长、同一终点固有时，能由两套完全不同的有理速率实现吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-four-rates-endpoint-clock-match)
- <a id="mirror-arc-clock-spatial-signed-order-area"></a> [终点钟与路程相等时，怎样从沿途记录中读出两段的先后？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-clock-spatial-signed-order-area)
- <a id="mirror-arc-two-segment-shared-zero-covariance"></a> [快慢两段倒置后，总固有时逐频相等。若观察者在半拍处切开，共用一个零点还能留下什么？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-two-segment-shared-zero-covariance)
- <a id="mirror-arc-palindrome-clock-order-moment"></a> [两条路径若连钟与路程的有向面积都相同，还能记录什么？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-palindrome-clock-order-moment)
- <a id="mirror-arc-hurwitz-finite-path-clock-condition"></a> [要让六十四门中所有同拍数、同端点的路线严格等时，需要逐条检查任意长的历史吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-hurwitz-finite-path-clock-condition)
- <a id="mirror-arc-arbitrary-finite-clock-signature"></a> [保留有向面积及更高阶记录，读到某一固定阶就足以确定所有路径吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arbitrary-finite-clock-signature)
- <a id="mirror-arc-hurwitz-finite-clock-stability"></a> [两步等时检验若每次只精确到 $\epsilon$，怎样把误差传到长路线？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-hurwitz-finite-clock-stability)
- <a id="mirror-arc-native-unitary-flat-transport"></a> [把两步等时比较改为比较整套指针或自旋输运，还能从短路径判定所有长路径吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-native-unitary-flat-transport)
- <a id="mirror-arc-finite-gain-flat-clock-alias"></a> [对两步计时的差值 $D$，在若干个增益上都几乎观测不到暗端口，能给 $|D|$ 一个绝对上界吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-finite-gain-flat-clock-alias)
- <a id="mirror-arc-minimum-native-clock-comparison-bank"></a> [六十四门的同拍等时条件给出了所有边的形式。究竟需要测多少个两步钟差？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-minimum-native-clock-comparison-bank)

- <a id="mirror-hexagram-moving-zero-cutoff-crossover"></a> [有限表和全谱的拒收比例之间，若逐步增高零点表，能否得到一个可计算的过渡？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-moving-zero-cutoff-crossover)

- <a id="mirror-arc-native-address-clock-ranks"></a> [端点钟的 $528$ 项比较把走同一条边的不同门地址合在一起。若每个地址自带一只钟，需要多少比较？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-native-address-clock-ranks)
- <a id="mirror-arc-bounded-switch-clock-moments"></a> [若事先知道一拍最多换速 $s$ 次，有限个矩能否辨认路径上的全部变速时刻？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-bounded-switch-clock-moments)
- <a id="mirror-arc-static-lapse-radar-through-clocks"></a> [所有匀速穿越钟都在终点对时，能据此确定不同区域的时间流速吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-static-lapse-radar-through-clocks)
- <a id="mirror-arc-native-address-flat-phase-characters"></a> [若六十四个地址只给一个不依赖寄存器的单位复相位，同拍同端路线的相位一致，是否也须给每个地址同一个相位？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-native-address-flat-phase-characters)
- <a id="mirror-arc-random-gain-flat-clock-certificate"></a> [怎样消除固定增益的近回归，使暗端口读数可以界定真实钟差？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-random-gain-flat-clock-certificate)
- <a id="mirror-arc-static-lapse-clock-cell-reconstruction"></a> [只能在终点读钟，怎样找出静态时空带里究竟哪一段走钟较慢？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-static-lapse-clock-cell-reconstruction)

- <a id="mirror-arc-native-character-optimal-erased-endpoint"></a> [同端点的相位配平后，哪种观察还能识别门上采用的相位？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-native-character-optimal-erased-endpoint)
- <a id="mirror-arc-antipodal-winding-dark-readout"></a> [从圆的一端走到对径点，两种方向在什么相位下会完全相消？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-antipodal-winding-dark-readout)
- <a id="mirror-arc-static-balanced-observer-clock-isometry"></a> [观察者用线性读数比较一段空间里各地的钟，会怎样改变差异的大小？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-static-balanced-observer-clock-isometry)

- <a id="mirror-arc-free-through-clock-lapse-histogram"></a> [如果让钟自由穿越，反复改变发射能量，两端的观察者能确定哪些区域走时较慢吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-free-through-clock-lapse-histogram)

- <a id="mirror-arc-free-clock-histogram-precision"></a> [自由穿越钟的两条曲线都测得很准时，钟速平方的分布能恢复到多准？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-free-clock-histogram-precision)

- <a id="mirror-arc-return-clock-abel-location"></a> [高能穿越只给出钟速分布。从两端各自发射会折返的自由钟，能定位钟速吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-return-clock-abel-location)

<a id="mirror-arc-hurwitz-minimum-interior-relabels"></a>

**在[带符号的二十四个旋子](#mirror-arc-hurwitz-finite-path-clock-condition)上，两条同端点、同为 $m$ 步的路线最少经几次局部替换才能相互变换？** `MODEL` 每次只换一个内点，并保持左右相邻的两步均可执行。令 $c_i=(-1)^i x_i$，则原规则 $x_{i+1}\ne-x_i$ 正好变成相邻颜色不同。记两条颜色序列为 $a,b$，$D$ 是取值不同的内点集。若相邻两位置的颜色恰好对调，即 $a_i=b_{i+1},\ a_{i+1}=b_i$，便把它们连成一条互换边。设 $\nu$ 是接触每条互换边所需的最少内点数。

`ARGUED` 最少替换次数恰为 $|D|+\nu$。每个不同的内点必须更改；在原本对调的一对中，先动者无法立即改成目标色，故至少有一端需要经过临时色。所有多走一步的点必须覆盖互换边。为达到下界，先把最小覆盖中的点各换一次临时色，避开该点自身的初色与目标色，以及两个邻点的初色、目标色、当前色。二十四种颜色足够。然后规定：若某邻点的当前色挡住本点的目标色，就让邻点先动。沿一条线，这些先后关系形成环只可能是相邻两点互相等待。原有此类边已被临时色打断，也没有引入新的互等。按剩余先后关系逐点换成目标色即完成变换。

有 $m-1$ 个内点时，最坏替换次数为 $(m-1)+\lfloor(m-1)/2\rfloor$。选内点序号的偶数位就能覆盖每条互换边；两个未在端点出现的颜色交替排满内点，再整体互换，达到该数。若每次合法两步替换引起的总钟差至多为 $\epsilon$，则两条指定路线的钟差至多为 $(|D|+\nu)\epsilon$。替换计数是精确的；由三角不等式得到的计时上界还取决于不同局部误差能否同向累积。

- <a id="mirror-arc-rh-first-prime-regional-clock-distances"></a> [把不同导轨安排的终点钟差送入配对零点探针，首个素数拐点能读出哪一段走得更快吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-rh-first-prime-regional-clock-distances)

- <a id="mirror-arc-two-barrier-free-clock-blind-region"></a> [单峰折返实验能找出整条剖面。若有两座等高峰，两端的自由钟还能看见它们之间的钟速排列吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-two-barrier-free-clock-blind-region)

- <a id="mirror-arc-rh-biased-window-signed-clock"></a> [首个素数拐点只依赖延迟绝对值。能否用一次相位扫描同时读出钟差的符号？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-rh-biased-window-signed-clock)

<a id="mirror-arc-antipodal-winding-observer-memory"></a>

**观察者只记住绕数除以 $d$ 的余数，[对径绕行实验](#mirror-arc-antipodal-winding-dark-readout)的半通量暗点还能保留多少？** `MODEL` 写 $p_k=h_k/\sum_l h_l$。把 $k\bmod d$ 可逆地写入 $d$ 个正交记忆态，施加 $\alpha=\pi$ 的相位，把绕数寄存器投回初态，最后忽略记忆。此时各余数类内的振幅相加，不同余数类的概率相加。

`ARGUED` 对每个余数类求和，再用有限傅里叶正交性，得到投回概率
$$
P_d=\sum_{r=0}^{d-1}\left|\sum_{k\equiv r\bmod d}p_k e^{i\pi(k+1/2)}\right|^2
=\frac1d\sum_{j=0}^{d-1}|A_s(\pi+2\pi j/d)|^2 .
$$
所以 $P_1=0$，而只记录奇偶性时，在任意热时间 $s$ 都有 $P_2=1/2$。对任何偶数 $d$，和式含有一个模 $2\pi$ 为零的角，其模方为一，故 $P_d\ge1/d$。当 $s\downarrow0$ 时，两个最短提升 $k=0,-1$ 各占一半，任意 $d\ge2$ 的投回概率均趋于 $1/2$。

当 $s\to\infty$，偶数 $d$ 的极限为 $1/d$，对固定奇数 $d\ge3$ 则有 $P_d\sim(2/d)e^{-s/(2d^2)}$。这是因为高斯泊松求和给出
$$
A_s(\alpha)=
\frac{\sum_{n\in\mathbb Z}(-1)^n e^{-s(\alpha-2\pi n)^2/(4\pi^2)}}
{\sum_{n\in\mathbb Z}(-1)^n e^{-sn^2}} .
$$
奇数 $d\ge3$ 的采样角中恰有两个距最近的 $2\pi$ 倍数为 $\pi/d$，其余距之更远。这里的“观察者记忆”就是与绕数纠缠的正交寄存器，各概率都对应同一个明确指定的最终投影。

- <a id="mirror-arc-high-energy-clock-transport-resolution"></a> [若按搬移钟速值的代价来衡量误差，高能钟的分辨率限制还有多大？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-high-energy-clock-transport-resolution)

- <a id="mirror-arc-native-fractional-clock-gate-law"></a> [一次均匀采样六十四门的更新，能否在相同端点读数下细分成两个半拍？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-native-fractional-clock-gate-law)

- <a id="mirror-arc-half-tick-native-address-information"></a> [在原生门的半拍细分中，若左右三爻各自仍然均匀，两边的抽样至少要有多大关联？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-half-tick-native-address-information)

- <a id="mirror-arc-coherent-half-gates-memory-cut"></a> [把两次半拍改为相干操作，观察者在中点的一次记忆能改变末端读数吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-coherent-half-gates-memory-cut)

- <a id="mirror-arc-coherent-half-gate-clock-input-sign"></a> [在两次相干半拍之间留下可区分的记录，末端成功计数总会减少吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-coherent-half-gate-clock-input-sign)

- <a id="mirror-arc-frequent-marked-native-clock-paths"></a> [在相干半拍实验中，把一拍分成越来越多的片段，并把每个片段的端点都记下来，最终会看到移动吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-frequent-marked-native-clock-paths)

- <a id="mirror-arc-native-clock-continuous-monitor-strength"></a> [在逐步记录的实验中，每次只留下微弱印记，怎样从总保留数读出记录强度？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-native-clock-continuous-monitor-strength)

- <a id="mirror-arc-zero-clock-scale-for-weak-marks"></a> [用零点钟触发微弱观察，该怎样在细分时调节增益？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-zero-clock-scale-for-weak-marks)

- <a id="mirror-arc-shared-zero-clock-clustered-cuts"></a> [若整拍共用同一个零点，观察者的记录会分散到同样多的行程上吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-shared-zero-clock-clustered-cuts)

<a id="mirror-arc-orthogonal-octant-clock-matching"></a>

**在 $S^3$ 上，直接走一个正交弧段与经另一个方向走两个正交弧段，何时能在同一终点对时？** `MODEL` 取超静态时空 $ds^2=-dt^2+R^2d\Omega_3^2$，光速为一。在单位旋子坐标中令 $p=1,\ q=i,\ m=j$。比较直达 $p\to q$ 与绕行 $p\to m\to q$，各腿均沿短大圆弧。每一腿连接内积为零的两点，长 $L=\pi R/2$；绕行在 $m$ 处的两切向也正交。这里的端点互相正交。两钟从同一事件出发，在坐标时间 $T$ 时抵达 $q$。允许原地等待和理想瞬时变速，沿导轨单向行进，速限为 $0<w\le1$。

`ARGUED` 令 $f(v)=v/(1+\sqrt{1-v^2})$，取 $f(0)=0$。在弧长 $\ell$ 上只要 $T\ge\ell/w$，最大固有时为 $T\sqrt{1-(\ell/T)^2}$，由凹性在匀速时取到。钟损为 $\int f(v)\,ds$，所以最小固有时为 $T-\ell f(w)$，由以速限走完全程、其余时间等待取到。在平均速率与速限之间连续改变巡航速率，用等待补足 $T$，可以取到中间各值。因此在绕行可行的条件 $T\ge2L/w$ 下，两路能对时当且仅当
$$
2 f(2L/T)\le f(w).
$$
这是直达钟的最大损失至少等于绕行钟的最小损失。允许光速段、取 $w=1$ 时，阈值是 $T\ge5L/2$，等号需要直达路线包含一段零固有时的光速运动。

纯类时例子可取 $T=10L/3,\ w=12/13$。绕行全程用 $3/5$，直达先等 $9L/4$，再用 $12/13$ 走完，两钟读数都为 $8L/3$。若另按空间圆度规平行输运一个初始指向 $i$ 的单位矢量，则直达后指向 $-1$，经 $j$ 后指向 $-j$。两终端指针的欧氏距离为 $\sqrt2$，初始指向 $k$ 的指针则在两路均保持 $k$。这样就能在相同起讫事件和相同固有时下，逐一指定能区分路线的观测方向。

<a id="mirror-arc-orthogonal-projected-maurer-cartan-phase"></a>

**对[同钟面的正交弧](#mirror-arc-orthogonal-octant-clock-matching)，能否给出一种两路完全相同的输运，又给出另一个可分辨方位的相位读数？** `MODEL` 在 $S^3=SU(2)$ 上固定左不变标架，写 $\omega=x^{-1}dx$。矩阵指针按 $dU=-\omega U$ 输运；另一个可标定的标量相位探针只积分选定方向 $a$ 的实一形式 $\alpha_a=\langle a,\omega\rangle$。对所有从 $p=1$ 到 $q=i$ 的路线，第一种输运都是 $q^{-1}p=-i$，由直接微分 $x^{-1}p$ 可得。

`ARGUED` 一条大圆弧 $x=x_0\exp(un)$ 有 $\omega=n\,du$。直达路的生成方向是 $i$，经 $m=j\cos\phi+k\sin\phi$ 绕行的两段生成方向是 $m$ 和 $-mi$，各段参数长均为 $\pi/2$。先走绕行再反走直达，分量积分组成的矢量为
$$
V=\oint\omega=\frac{\pi}{2}\bigl[-i+(\cos\phi-\sin\phi)j+(\sin\phi+\cos\phi)k\bigr].
$$
沿 $i$ 的积分恒为 $-\pi/2$。分别沿 $j,k$ 读取标量探针的相位 $e^{i\lambda V_j}$、$e^{i\lambda V_k}$，在 $0<\lambda<\sqrt2$ 时两个主辐角都能唯一解包。由 $\cos\phi=(V_j+V_k)/\pi$ 和 $\sin\phi=(V_k-V_j)/\pi$ 即可恢复中点方位。

这里完整联络服从 $d\omega+\omega\wedge\omega=0$。对两个左不变向量场 $X,Y$，标量分量却有 $d\alpha_a(X,Y)=-\langle a,[X,Y]\rangle$，取括号在固定标架中的分量。选定标架并读取一种标量联络，是明确另加的测量操作。它与先完成矩阵输运再看终点指针，给出两种可分别检验的预言。

<a id="mirror-arc-orthogonal-four-native-detour-azimuths"></a>

**两步[正交绕行](#mirror-arc-orthogonal-octant-clock-matching)若都能与直达路对时，终点的指针能看出中途到底有多少种方向吗？** `MODEL` 固定 $p=1,q=i$，在与两者正交的圆中取 $m(\phi)=j\cos\phi+k\sin\phi$。二十四个带符号的赫维茨标签里，此圆上恰有 $\pm j,\pm k$。比较两种制备：均匀选这四个中点，或在整圆均匀选方位。每趟选定一次中点，沿同一绕行输运多枚自旋指针，输入的布洛赫矢量都为 $i$。在终点用直达输运的逆作标定，输出指向 $-m(\phi)$。在以 $i$ 为极轴的基底中，这是方位 $\phi+\pi$ 的赤道纯态。

`ARGUED` $h$ 枚指针的联合密度矩阵中，比特串 $a,b$ 的矩阵元含相位 $e^{i(|a|-|b|)(\phi+\pi)}$，其中 $|a|$ 为一的个数。四个等分方位与连续圆平均在一至三阶傅里叶谐波上全都为零，所以 $h\le3$ 时，任何终点联合测量都给出相同分布。$h=4$ 时，两种平均态相减为
$$
\rho_{\rm native}-\rho_{\rm circle}
=\frac{|0000\rangle\langle1111|+|1111\rangle\langle0000|}{16}.
$$
迹距离为 $1/16$，等先验的一次最优判别正确率为 $17/32$。在这两个比特串的对称和反对称叠加上作投影即可达到。若每枚指针各自重新抽方向，终点态是同一个单枚平均态的张量积，任意份数都给出相同统计。四枚的门槛对应同一方向驱动、同一初始极化的制备。

<a id="mirror-arc-orthogonal-two-entangled-detour-probes"></a>

**把[固定极化的指针](#mirror-arc-orthogonal-four-native-detour-azimuths)换成两枚能联合制备的自旋，同一个中点方向能留下多强的终点差异？** `MODEL` 保留直达路逆输运标定。绕行相对直达路的布洛赫输运为绕赤道轴的一次四分之一转，转轴方位 $\theta$ 比中点方位相差固定的四分之一周。取相应基底使四个原生轴的 $e^{4i\theta}=1$。自旋提升可选为
$$
U_\theta=\frac{I-i(e^{-i\theta}|0\rangle\langle1|+e^{i\theta}|1\rangle\langle0|)}{\sqrt2}.
$$
两枚指针并行经过同一未知中点的输运，可另携外部参照。每种转轴只施加它自己的酉共轭，整体符号不影响概率。

`ARGUED` 对一枚指针的任意输入，共轭至多含第二谐波，四点与整圆平均始终相同。对两枚，只有正负第四谐波保留下两种平均的差。令 $A=|00\rangle\langle11|$，原生减整圆的输出通道差为 $\Delta(X)=(AXA+A^\dagger X A^\dagger)/4$，有参照时各因子在参照上作用为恒等。把输入密度矩阵按两枚指针分块，输出差的迹范数为 $\|X_{11,00}\|_1/2$。正性给出 $\|X_{11,00}\|_1\le\sqrt{p_{11}p_{00}}\le1/2$，其中 $p_{aa}=\operatorname{tr}X_{aa,aa}$。故可达最大迹距离为 $1/8$，等先验最优正确率为 $9/16$。用 $(|00\rangle+|11\rangle)/\sqrt2$ 制备两枚指针即可达到。这个门槛衡量允许选择输入及终点联合测量的两次并行输运。

<a id="mirror-arc-octant-spin-connection-strength"></a>

**对同一组[正交弧段](#mirror-arc-orthogonal-projected-maurer-cartan-phase)，若能改变指针服从的联络，闭路回指会怎样变化？** `MODEL` 写 $\omega=x^{-1}dx$，固定左不变标架，取自旋联络 $A_t=t\omega$，$t\in\mathbb R$ 为标定参数。其曲率为 $t(t-1)\omega\wedge\omega$。在切向量的伴随表示中，左不变场满足 $\nabla_XY=t[X,Y]$，故 $t=1/2$ 给出双不变圆度规的 Levi–Civita 联络。

`ARGUED` 比较 $1\to i$ 和 $1\to j\to i$，用直达输运的逆标定绕行。三腿的正向生成元分别为 $i,j,k$，弧参数长都是 $\pi/2$。记 $c=\cos(\pi t/2),\ s=\sin(\pi t/2)$，则自旋闭路及半迹为
$$
W_t=(c+si)(c-sk)(c-sj),\qquad \tfrac12\operatorname{tr}W_t=c^3+s^3.
$$
将 $j$ 绕 $i$ 轴转动只会共轭这一闭路，故半迹与中点方位无关。在 $0\le t\le1$ 上，$t$ 和 $1-t$ 的半迹相同，唯一最小值 $1/\sqrt2$ 出现在 $t=1/2$，对应矢量指针转过 $\pi/2$。

若只要求矢量回指，须有 $|c^3+s^3|=1$。由 $|c|^3+|s|^3\le1$ 且等号要求 $cs=0$，可知恰为整数 $t$。其中 $t\equiv0,1\pmod4$ 给出 $W_t=+1$，而 $t\equiv2,3\pmod4$ 给出 $W_t=-1$。例如 $t=4$ 时这整个旋转方位族的自旋闭路都回到 $+1$，但该联络的曲率非零。由一类回路推断整个几何，还取决于能检验哪些形状的回路。

<a id="mirror-arc-orthogonal-repeated-turn-query-limit"></a>

**若可以重复输运同一枚指针，并在两次输运间调整它，多久能分辨离散绕行方位？** `MODEL` 沿用[正交绕行的自旋算符](#mirror-arc-orthogonal-two-entangled-detour-probes)，令同一趟实验的全部输运共用 $\theta$。比较已对准参照的 $2r$ 个等分方位和整圆均匀分布，$r\ge1$；原生四方位对应 $r=2$。每次调用都是普通正向输运。可以带辅助系统、作中途测量，并根据已有记录选取与未知角无关的控制。

`ARGUED` 将中途测量保留在辅助寄存器中，末端再读。经过 $k$ 次后振幅的方位傅里叶次数至多为 $k$，输出密度矩阵至多为 $2k$。当 $k<r$ 时，两种方位平均对这些谐波全都相同。在 $k=r$ 时，分辨信息只来自正负 $2r$ 阶，分别由振幅中全取升算符或全取降算符的极端历史配对产生。把这两条历史各自的公共系数 $(-i)^r2^{-r/2}$ 提出，剩余向量记为 $u_+,u_-$。它们的模方分别至多为第一次输入处两种相反极化的概率，因为后续算符与控制均不增加范数。于是输出差为 $2^{-r}(|u_+\rangle\langle u_-|+|u_-\rangle\langle u_+|)$，迹距离至多为 $2^{-r-1}$。

以 $|+\rangle=(|0\rangle+|1\rangle)/\sqrt2$ 开始，相邻两次输运之间翻转比特。这样两条极端历史的模都为 $1/\sqrt2$，末端正交，达到上界。等先验最佳正确率是 $1/2+2^{-r-2}$。对四个赫维茨中点，两次输运加一次中途翻转就有 $9/16$ 的正确率，可与两枚并行指针的结果直接比较。

<a id="mirror-arc-all-hurwitz-holonomy-alias-classes"></a>

**对[同一族自旋联络](#mirror-arc-octant-spin-connection-strength)，把所有原生路径都查一遍，能认证连续空间的平坦性吗？** `MODEL` 在二十四个带符号赫维茨旋子构成的群 $G$ 上，每一步可沿短大圆弧从 $x$ 到任意 $y\ne-x$。令 $h=x^{-1}y$，边输运为 $h^{-t}$，沿短弧选定幂。用校准参照区分自旋回指的 $+1$ 和 $-1$。

`ARGUED` 每条原生闭路都回到 $+1$，恰好等价于
$$
t\equiv0\quad\text{或}\quad t\equiv1\pmod{12}.
$$
八分球闭路先迫使 $t$ 是模四余零或一的整数。此时取各段输运逆并按路径次序相乘，得到增量的普通整数幂 $h^t$。若所有闭路都平凡，从恒等元沿任一路径相乘就定义一个群同态。确实，将一条路径左平移不改变各步增量，故路线拼接给出乘法。对缺少的单步增量 $-1$ 可用 $i^2$，该同态也在此取 $(-1)^t$。

若 $t\equiv0\pmod4$，四元子群 $Q_8$ 全映为恒等。于是 $h$ 和 $uhu^{-1}$ 对每个 $u\in Q_8$ 有相同的像，同时普通幂满足 $(uhu^{-1})^t=uh^tu^{-1}$。因此 $h^t$ 与 $Q_8$ 对易，只能是 $\pm1$。取六阶元 $h=(1+i+j+k)/2$ 得 $3\mid t$。若 $t\equiv1\pmod4$，同态在 $Q_8$ 上恒等，故 $h^t$ 与 $h$ 对 $Q_8$ 作相同共轭，得 $h^{t-1}\in\{\pm1\}$，于是 $3\mid(t-1)$。反过来，群中各元的阶都整除十二；上式的两类参数在原生边上逐条重现 $t=0$ 或 $t=1$ 的输运。这解释了为何 $t=12$ 时全部原生自旋闭路都平凡，而连续联络仍有曲率。

<a id="mirror-arc-zero-clock-finite-memory-blocks"></a>

**每次都重新取零点与[整趟共用一个零点](#mirror-arc-shared-zero-clock-clustered-cuts)之间，可以直接按记忆长度标定吗？** `MODEL` 把 $n$ 个小拍分成长度相同的区块，每块有固定的 $m$ 个小拍，$m\mid n$。每块独立抽一次完整谱的零点纵坐标，块内给定它之后，各触发独立。取 $g_n=b/(n\log n)$，每次触发都在同一陪集基底上作正交标记，并忽略记录。观察三陪集空间中全部地址投影成功的分支。

`ARGUED` 若 $S_m$ 是 $2m$ 个公平 $\pm1/2$ 变量之和，则一块至少触发一次的概率是 $p_m=\mathbb E[1-F(g_nS_m)]$。固定 $m$，用完整谱尖点和二项式给出
$$
n p_m\longrightarrow cb\,\mathbb E|S_m|,\qquad
\mathbb E|S_m|=m\binom{2m}{m}4^{-m}.
$$
后一式可将二项和按 $S_m$ 正负对称后，把 $j\binom{2m}{m+j}$ 写成两个相邻二项系数之差再求和。整拍中，有触发的区块数趋于均值为 $\kappa_m=cb\binom{2m}{m}4^{-m}$ 的泊松分布，尽管所有触发信号的总均值仍趋于 $cb/2$。

区块内只要存在一次标记，忽略各步 $O(m/n)$ 的门演化后，所有标记合起来都等于一次对角投影 $\mathcal D$，因为 $\mathcal D^2=\mathcal D$。有标记区块的概率是 $O(1/n)$，因此这一近似对单块平均演化的误差为 $O(n^{-2})$，常数可依赖固定的 $m$。未标记区块按长度 $m/n$ 的相干门演化，从而连续观察方程中的强度正好是 $\kappa_m$。先对每个固定 $m$ 作细分极限，再令 $m$ 增加，有 $\kappa_m\sim cb/\sqrt{\pi m}$。同一零点留在观察者时钟中越久，独立起作用的记忆标记就越稀疏。

<a id="mirror-arc-shared-unknown-reference-two-detours"></a>

**若原生四方位的零方向没有对准实验室，[重复自旋输运](#mirror-arc-orthogonal-repeated-turn-query-limit)中还能读到格点吗？** `MODEL` 每趟实验的格点整体转过均匀角 $\theta_0$。两条路线分别独立选取四个格点之一，但共享 $\theta_0$。对照制备为两条路线各自独立选取连续均匀方位。允许多次调用同一路线的固定输运，将调用安排预先指定。对任一单独路线取边缘分布，所得方位在两个模型里都是整圆均匀。

`ARGUED` 对两路线的谐波 $e^{i(k\theta_1+l\theta_2)}$，格点平均要求 $k,l$ 各为四的倍数，而共同零方位平均又要求 $k+l=0$。第一次有信息的阶数组合为 $(4,-4)$ 和 $(-4,4)$。若沿每条路线仅送入相同的初始极化 $i$，至少每路四枚指针才能访问它。恰取四枚时，两种两路联合态之差为 $(|1111,0000\rangle\langle0000,1111|+\text{其厄米共轭})/256$，迹距离为 $1/256$。

允许自由选输入和中途控制时，每次正向输运最多为该路线的密度矩阵增加两阶谐波，故至少各需两次调用。各用两次时，仅有每条路线内全升或全降、两路彼此符号相反的两条振幅历史可形成上面的一对谐波。交叉项的公共系数是 $1/16$，两向量在提出振幅系数后，范数乘积至多 $1/2$，由第一次调用前的两种极化概率给出。因此终点迹距离至多 $1/32$。先将一枚 $|+\rangle$ 自旋在第一路用两次，再在第二路用两次。每路的两次调用之间翻转自旋，在转到第二路时直接接续。两条极端历史范数相等且末端正交，得到等先验最优正确率 $33/64$。这项读数只需两条路线在同一观测框架中选定，不需要知道它们共享的零方向。

<a id="mirror-arc-two-rational-triangles-exact-flatness"></a>

**增加一条有理路线，能否排除[原生闭路的平坦假象](#mirror-arc-all-hurwitz-holonomy-alias-classes)？** `MODEL` 仍只检验联络族 $A_t=t\omega$。先测八分球路线 $1\to j\to i$ 相对直达 $1\to i$ 的自旋回指，再允许一个原生目录之外的有理中点 $m=(3+4j)/5=\exp(j\alpha)$，用同一参照测 $1\to m\to i$。有 $\cos\alpha=3/5$，而 $\alpha/\pi$ 无理，否则 $e^{i\alpha}$ 为单位根，其与倒数之和 $2\cos\alpha=6/5$ 会是有理代数整数。

`ARGUED` 第一次准确读到 $+1$ 后，$t$ 必为模四余零或一的整数。第二条绕行的末腿长 $\pi/2$，生成元是 $m^{-1}i=i\cos\alpha+k\sin\alpha$。若 $t\equiv0\pmod4$，直达及末腿输运均为恒等，闭路为 $\exp(-jt\alpha)$。若 $t\equiv1\pmod4$，直达逆与末腿的乘积为 $m$，闭路为 $\exp[-j(t-1)\alpha]$。由 $\alpha/\pi$ 无理，两次同时准确回到 $+1$ 恰好给出 $t=0$ 或 $t=1$。在设定的联络族里，这两者正是曲率为零的全部参数。

有限精度仍须另计。取 $6\alpha/\pi$ 的连分数收敛分母 $q$，令 $t=12q$。全部原生路径读数与 $t=0$ 相同，第二条闭路到恒等的四元数距离却可小至 $2\pi/q$ 以内，因为 $12q\alpha$ 与某个 $2\pi$ 的整数倍相差至多 $2\pi/q$。当 $q$ 增大，曲率系数 $t(t-1)$ 可以无界。两个有理三角形给出精确辨识；要把仪器容差换成曲率上界，还需掌握参数范围或更多测量。

<a id="mirror-arc-rational-waypoint-random-spin-test"></a>

**在[有理中点的检验](#mirror-arc-two-rational-triangles-exact-flatness)中，若观察者每次随机选一个中点，有限精度能否稳定识别所有原生平坦假象？** `MODEL` 已知全部原生回指精确平凡，所以 $t=12k$ 或 $t=1+12k$，$k\in\mathbb Z$。相对直达路，经过 $m=\exp(j\alpha)$ 的绕行在这两类里都有闭路 $\exp(-12kj\alpha)$。相对于标定参照作相干比较，暗端口概率为 $p(\alpha)=[1-\cos(12k\alpha)]/2$。

`ARGUED` 若在 $(0,\pi/6)$ 上连续均匀采样，则 $k=0$ 时暗端口恒零，每个非零 $k$ 却都有 $\mathbb E p=1/2$，因为积分正好覆盖整数个余弦周期。对任意固定的可数离散取样律，包括只支持有理坐标中点的律，存在任意大的 $k$ 使 $\mathbb E p$ 任意接近零。取有限多个中点使剩余概率小于 $\delta$。由有限维环面上的同时逼近，存在任意大的 $k$ 使所有选中相位 $12k\alpha$ 同时接近 $2\pi$ 的倍数；若它们有共同精确周期，取其倍数即可。未选中点对均值的贡献至多为 $\delta$。

若已知 $|k|\le K$，$K\ge1$ 为整数，则可改用有限有理标定。取 $M=K+1$ 个目标角 $\alpha_r=(r+1/2)\pi/(6M)$，$0\le r<M$，等权采样。单位根求和使每个 $1\le|k|\le K$ 的平均暗端口概率为 $1/2$。在同一圆弧上各选一个角度相差至多 $\varepsilon$ 的有理坐标点，两种平均读数之差至多 $6K\varepsilon$。故 $\varepsilon\le1/(24K)$ 即可为所有这些非零参数保证至少 $1/4$ 的暗端口概率。

<a id="mirror-arc-logarithmic-rational-waypoint-bank"></a>

**在[随机中点检验](#mirror-arc-rational-waypoint-random-spin-test)中，已知 $1\le |k|\le K$ 时，要用多少个固定中点才能保证平均暗端口概率至少 $1/4$？** `MODEL` 允许事先选定中点 $\alpha_l$ 及非负归一化权重，端口概率为 $p_k(\alpha_l)=[1-\cos(12k\alpha_l)]/2$。取 $K\ge1$ 为整数。

`ARGUED` 若中点数为 $m$，把每个相位圆分成六个半开等区间。对 $j=0,\ldots,K$，将 $m$ 维相位向量 $(12j\alpha_l\bmod 2\pi)_l$ 投入 $6^m$ 个方盒。若 $K+1>6^m$，有两向量共盒，指标差给出某个 $1\le k\le K$，使每个相位离零均小于 $\pi/3$。该 $k$ 的所有端口概率均小于 $1/4$。所以至少需要 $\log_6(K+1)$ 个中点。

反向取 $m=\lceil32\log(2K)\rceil$ 个角，在 $(0,\pi/6)$ 独立均匀采样、等权使用。对每个正 $k\le K$，均值为 $1/2$，Hoeffding 不等式使样本均值小于 $3/8$ 的概率至多为 $e^{-m/32}$。对 $K$ 个正指标求并，失败概率至多 $1/2$。选一份成功样本，各角用误差至多 $1/(48K)$ 的有理圆点替代，平均读数的改变量至多 $1/8$。因此固定有理中点数的最优量级为 $\log(K+1)$。给定有理圆点，可以用复数有理幂的实部直接验算每个 $k$ 的保证。

<a id="mirror-arc-three-rational-waypoints-thirty-six"></a>

**对 $1\le |k|\le36$，[固定中点的最少数量](#mirror-arc-logarithmic-rational-waypoint-bank)能否精确算出？** `ARGUED` 取三个等权有理圆点
$$
z_1=(35+12i)/37,\qquad z_2=(40+9i)/41,\qquad z_3=(285+68i)/293 .
$$
使用它们的辐角作上一实验的中点参数。平均暗端口概率为 $p_k=(3-\sum_l\operatorname{Re}z_l^{12k})/6$。以下全有理递推可复算证书：对每个 $z_l$ 置 $C_0=1,\ C_1=\operatorname{Re}z_l^{12}$，依次作 $C_{j+1}=2C_1C_j-C_{j-1}$ 至 $j+1=36$，逐列合成 $p_j$。正指标中的唯一最小值出现在 $j=16$，满足 $255/1000<p_{16}<256/1000$，故所有目标指标均超过 $1/4$。若只取两个中点，$37>6^2$ 给出某个正指标让两处读数同时低于 $1/4$。在所指定的加权端口实验里，恰需三个设置。

<a id="mirror-arc-prime-throat-signed-octant-word"></a>

**同样的生成元各用一次，观察者凭什么读出弧段的拼接顺序？** `MODEL` 从信息可生成性沙盘取范数五素数旋子 $1+2i$。此处让它在四元数寄存器上左乘为 $A(q)=(1+2i)q$；原沙盘在空间方向上用旋子共轭。用三次正交切割所得的八分球符号标记空间分量，另保留四个归一化坐标平方。取 $w>0$ 的输出代表元以固定整体符号。[§30.6](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s06-information-generability-and-missing-arc-gaps.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/arc-completeness-missing-gap-sandbox/main.js) · [§30.7](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js)

把咽喉门取为 $J(q)=\bar q i$，即 $J(w,x,y,z)=(x,w,-z,y)$。从 $q=(0,1,1,1)$ 出发，直接用整数计算得到
$$
A(Jq)=(1,2,-3,-1),\qquad J(Aq)=(1,-2,-3,-1).
$$
`ARGUED` 两个输出的模方都为 $15$，全部四个坐标平方份额都为 $(1,4,9,1)/15$。两者却分别落在空间八分球 $(+,-,-)$ 和 $(-,-,-)$。相对共同腰部射线 $(1,1,0,0)$ 的平方投影 $(w+x)^2/(2\|q\|^2)$ 给出 $3/10$ 和 $1/30$。仅多保留这个有理读数，便能看到次序差 $4/15$。[§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/taiji-klein-mobius-reflux-sandbox/main.js)

再在两条指令末尾各接六个相同的 $A$，所得都是七次 $A$ 加一次 $J$。用已知的共同旋转作逆标定，仍给出同一读数差。这个安排借用 Spectre／Mystic 计数矩阵第一列的七与一作为受控字数。Chair44 的七外围加一中心是空间装配规则；判断拼法是否合法及是否非周期，还需分别使用相应拼片的匹配条件。这里检验的是从计数能恢复多少顺序信息。[§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/spectre-chair44-taiji-klein-sandbox/main.js)

<a id="mirror-arc-klein-throat-prime-denominator-gap"></a>

**允许任意插入[咽喉翻转](#mirror-arc-prime-throat-signed-octant-word)，能否替代可生成性沙盘里缺少的素数弧？** `MODEL` 从整数四元数 $q=1$ 出发。每个素数步用 §30.6 的六个范数五旋子之一左乘，其他步骤可任选 $J(q)=\bar q i$ 或整数坐标的带符号置换。以霍普夫方向 $H(q)=qi\bar q/\|q\|^2$ 读终点。目标是沙盘中的 $T=(3,4,12)/13$。[§30.6 正文](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s06-information-generability-and-missing-arc-gaps.md) · [素数旋子与目标的沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/arc-completeness-missing-gap-sandbox/main.js)

`ARGUED` 用过 $d$ 个素数步后，$q=(w,x,y,z)$ 仍为整数，模方为 $n=5^d$，独立于其间的翻转与拼接次序。故 $H(q)=(A,B,C)/n$，其中
$$
A=w^2+x^2-y^2-z^2,\qquad B=2(xy+wz),\qquad C=2(xz-wy).
$$
因 $13\nmid n$，无法精确达到 $T$。还可给出定量检验：$A$ 为奇数，$B,C$ 为偶数，故正整数 $13n-3A-4B-12C$ 至少为二。两个方向都是单位矢量，因此
$$
\|H(q)-T\|\ge\frac{2}{\sqrt{13\cdot5^d}} .
$$
这是固定素数步数的弦距下界，随深度增加趋于零。若两个候选读数的欧氏误差都至多为 $\varepsilon<1/\sqrt{13\cdot5^d}$，两个误差球便分离。开放范数十三的旋子 $(2,2,-1,2)$ 后，从起点一步就有 $H=T$。改变中途观察的符号和开放一种新的素数生成元，对精确可达性产生的效应可以由这个目标直接区分。

<a id="mirror-arc-klein-spin-periodic-unfolding-control"></a>

**克莱因缝合与 $720^\circ$ 自旋复原，能否单独迫使平面展开失去平移周期？** `MODEL` 在整点方格上取 $a(x,y)=(x+1,y)$、$b(x,y)=(-x,y+1)$。沿 $a,b$ 识别得到紧致平坦克莱因瓶，因为 $bab^{-1}=a^{-1}$，且 $b^2$ 是竖直平移二。给第 $r$ 行的格子加两种独立标记。第一种是 [§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) 的咽喉作用 $J^r(1,2,3,4)$，第二种是一个内部自旋参照 $i^r$，表示同轴半周旋转的连续提升。水平一步保持两种标签，跨行滑移使它们各前进一步。

`ARGUED` 两步后横向咽喉坐标换号，自旋标签也取得负号；四步后两种标签都复原。平面覆盖上带完整标签的图形仍有彼此独立的平移周期 $(1,0),(0,4)$。在每格内附上同一套局部八分球标记，并按各行的翻转传送，四行周期仍成立。这里的自旋是附在格子上的内部参照，其变换已明确指定。

[§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) 的 Spectre 与 Chair44 因而给出了另一项可单独检验的要求：在各自的维数中，边界或接触规则究竟排除了哪些全局平移。上面的周期例子没有使用这两套拼片规则。它给出一张可以与非周期展开比较的对照图形，即使观察者已经保留了取向反转和自旋回程也可使用。

<a id="mirror-arc-klein-prime-eight-meridian-words"></a>

**在[素数旋子与咽喉门实验](#mirror-arc-prime-throat-signed-octant-word)里，七次旋转与一次翻转的全部排列都能区分吗？** `MODEL` 把寄存器限制在子午面 $z=w+ix$，以单位长度标定 $A(z)=e^{i\theta}z$，$\tan\theta=2,\ 0<\theta<\pi/2$。咽喉操作为 $J(z)=i\bar z$。取初值 $1$，先作 $h$ 次旋转，再过一次咽喉，最后作 $7-h$ 次旋转，$0\le h\le7$。所有位置均作为抽象门序列开放。[§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/taiji-klein-mobius-reflux-sandbox/main.js) · [§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/spectre-chair44-taiji-klein-sandbox/main.js)

`ARGUED` 子午面上 $J^2=1$ 且 $JAJ=A^{-1}$，故终点为 $z_h=i e^{i(7-2h)\theta}$。因 $\cos(2\theta)=-3/5$，$\theta/\pi$ 为无理数，否则单位根及其倒数之和 $2\cos(2\theta)=-6/5$ 将是有理代数整数。因此八个终点在射影线上也两两不同。只读两个坐标平方，则恰好将 $h$ 与 $7-h$ 配对，留下四个结果。这是因为两指数 $u,v$ 的 $\sin^2(u\theta)$ 与 $\sin^2(v\theta)$ 相等恰需 $u=\pm v$。共同腰部射线的投影是 $[1-\sin(2(7-2h)\theta)]/2$，每一对中的两值严格不同。八分球符号与腰部读数因而可以补回在平方坐标中丢失的手性。

<a id="mirror-arc-klein-word-growth-and-octree"></a>

**第一级数到八个的两种展开，在第二级还能数到同样多吗？** `MODEL` 采用 [§30.9 的替换计数](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md)，令 $(S_d,M_d)^\mathsf T=\left(\begin{smallmatrix}7&6\\1&1\end{smallmatrix}\right)^d(1,0)^\mathsf T$。把这些数用作[子午面门实验](#mirror-arc-klein-prime-eight-meridian-words)的旋转和咽喉门数量，开放具有相同计数的全部指令顺序。固定初始射线 $[1:0:0:0]$。在子午面上读取 $(w^2,x^2)/(w^2+x^2)$，另用斜向窗口 $[1:1:0:0]$ 读取 $(w+x)^2/[2(w^2+x^2)]$。另将 [§30.7 的嵌套](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) 中的八分支规则作比较。原沙盘在 $L_{\max}$ 截止。为比较增长率，这里将该规则形式地延伸到任意深度，第 $d$ 层有 $8^d$ 个空间地址。

`ARGUED` 由于 $J^2=1,\ JA=A^{-1}J$，每个门词可写成 $A^eJ^{M_d\bmod2}$，其中 $e$ 在 $-S_d,-S_d+2,\dots,S_d$ 中。对 $d\ge1$ 至少有一次 $J$，可在两组旋转之间放一次 $J$，把其余 $J$ 放在同一端，因而每个指数都能取到。旋转角与 $\pi$ 之比无理，所以有 $S_d+1$ 条可辨射影射线；坐标平方只读得 $|e|$，结果有 $\lfloor S_d/2\rfloor+1$ 种。每对非零相反指数的 $wx$ 异号，斜向窗口能把两者区分开。第一层 $(7,1)$ 给出八条射线和四个平方读数；第二层 $(55,8)$ 给出五十六条射线、二十八个平方读数，而八叉地址已到六十四。替换矩阵的主特征值为 $4+\sqrt{15}<8$，故 $(S_d+1)/8^d\to0$。

上述计数分别针对指令终点及空间地址。子午面上的咽喉翻转两次复原；离开子午面，$J^2(w,x,y,z)=(w,x,-y,-z)$。检验 $720^\circ$ 自旋复原还需跟踪旋转的连续自旋提升与中心符号。仅凭替换计数，无法判定 Spectre 或 Chair44 拼接的平移周期。

<a id="mirror-arc-norm-five-dense-two-axis-approximation"></a>

**没有范数十三的弧，探测器能分辨多小的空缺？** `MODEL` 沿用[分母为十三的靶方向](#mirror-arc-klein-throat-prime-denominator-gap) $T=(3,4,12)/13$。把 §30.6 的范数五旋子 $1+2i$ 与 $1+2k$ 作用在 Hopf 方向上，所得分别是绕 $x$ 轴和 $z$ 轴的旋转 $R_x(\alpha),R_z(\alpha)$，其中 $\cos\alpha=-3/5,\ \sin\alpha=4/5$。沙盘也给出两者的逆。取初始方向 $e_x$。[§30.6 沙盘的六个旋子](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/arc-completeness-missing-gap-sandbox/main.js#L188)

`ARGUED` 若 $\alpha/(2\pi)$ 为有理数，则 $2\cos\alpha=-6/5$ 是有理代数整数，矛盾。因此整数倍的 $\alpha$ 在圆周上稠密。只需允许两段旋转 $R_x(m\alpha)R_z(n\alpha)e_x$，两个角便各自可逼近任意角。连续映射 $(a,b)\mapsto(\cos b,\sin b\cos a,\sin b\sin a)$ 覆盖整个单位球面，故这些两段指令的终点也在球面上稠密。对本例可取 $\cos b=3/13,\ \sin b>0$ 及 $\tan a=3,\ 0<a<\pi/2$。

有限步实验同时保留精确分母障碍。例如依次左乘 $1+2j,1+2j,1-2k$ 得 $q=(-3,8,4,6)$，其 Hopf 方向为 $(21,28,120)/125$，到靶的弦长平方为 $4/325$。任给正的测量容差，总有一个有限的范数五指令使距离小于该容差；每一个这样的指令又都留下严格正的距离。加入范数十三的旋子可将距离一次降到零。稠密性论证给出存在性，达到给定容差所需的最短指令长度仍是单独的定量问题。

<a id="mirror-arc-identical-endpoint-midpoint-window"></a>

**两条路线对每个终点窗口都等价，赤道上的同一扇窗还能看出先后吗？** `MODEL` 沿用[子午面指令](#mirror-arc-klein-prime-eight-meridian-words)，令初值 $z=1$，$A(z)=(1+2i)z/\sqrt5$，$J(z)=i\bar z$。每条指令各占四分之一全局比较预算。比较两张按执行顺序书写的表 $J,J,A,A$ 与 $A,A,J,J$，只在全局预算 $1/2$ 处额外读取一次 $I(z)=(\operatorname{Re}z)^2/|z|^2$。该模型的预算按门数校准。

`ARGUED` 在这个子午面上 $J^2=1$，故两条路线的终点是同一个带符号单位旋子 $A^2(1)=(-3+4i)/5$，总预算都是 $1$。因此任取依赖终点的仪器，两条路线的读数相同。半拍时，第一条回到 $1$，第二条已经到达 $(-3+4i)/5$。同一窗口给出 $1$ 与 $9/25$，相差 $16/25$。若每次读数的绝对误差都严格小于 $8/25$，两种半拍读数的允许区间仍然互不相交。两条路线在全局预算和带符号终点上均等价。记录中途切割后，观察者能区分两条路线。将预算与物理固有时对应还需要另外指定沿路径计时的规律。

<a id="mirror-arc-seven-rational-endpoint-windows"></a>

**保留四个坐标平方以后，还要从几个固定方向观察，才能区分所有实四元数端点射线？** `MODEL` 对[素数旋子与咽喉的顺序实验](#mirror-arc-prime-throat-signed-octant-word)，给每个非零四元数 $q$ 和每个非零窗口 $v$ 定义读数 $I_v(q)=(v\cdot q)^2/(\|v\|^2\|q\|^2)$。保留四个坐标窗口，再增加三个整数窗口 $v_t=(1,t,t^2,t^3)$，其中 $t=1,2,3$。这三个方向是给寄存器额外校准的终点投影。目标是覆盖实四元数端点射线构成的整个三维实射影空间 $\mathbb{RP}^3$，包括有零坐标的端点。原顺序实验中的那一对终点只用一扇斜窗就可分辨。

`ARGUED` 七个窗口中任取四个都张成 $\mathbb R^4$。若其中有 $k$ 个斜向窗口，垂直于其余 $4-k$ 个坐标窗口的向量至多有 $k$ 个非零坐标。将这些坐标当作次数至多为三的多项式的系数，垂直于所选的 $k$ 个斜向窗口便要求它在 $k$ 个不同正数处为零。当 $k>0$ 时，至多 $k$ 项的非零多项式最多有 $k-1$ 次符号变化。由笛卡尔符号法则，它无法有 $k$ 个不同正根。$k=0$ 时直接由坐标窗口得证。若两个单位端点的七次读数完全相同，每个窗口必垂直于两端点之差或之和。其中至少四个垂直于同一向量，故两端点相等或互为负号。

增加任意两个固定窗口仍会遗漏一对射线。将四个坐标窗口和这两个窗口分成每组三个，各取一个垂直于该组的非零向量 $u,v$。四个坐标窗口分属这两组，故 $u,v$ 的坐标支撑不相交。$u+v$ 与 $u-v$ 因此等长且代表不同射线，每个窗口却给它们同一个读数。这个界针对保留四轴的固定平方投影仪。新窗口能完整区分终点射线。落在同一射线的历史需要路径相关的额外记录才能分辨。例如，[半拍窗口](#mirror-arc-identical-endpoint-midpoint-window)能区分在该窗口给出不同读数的路线。每个终点投影均满足 $I_v(q)=I_v(-q)$。若要在终点比较自旋符号，可以与校准的参照臂相干干涉。若已知初始自旋子并连续追踪整条射影路径，也可由路径提升的唯一性恢复末端符号。[Balan、Casazza 与 Edidin，命题 2.5、推论 2.6](https://math.umd.edu/~rvbalan/PAPERS/MyPapers/AbsValFrame_ACHAarticle.pdf#page=7)

<a id="mirror-arc-regional-clocks-radar-and-volume"></a>

[三座球壳站的钟、雷达回波与体积](ch03-s04-radar-clock-inversion.md#mirror-arc-regional-clocks-radar-and-volume)

<a id="mirror-arc-shell-volume-from-grazing-returns"></a>

[由掠射回波直接测量整个壳层的体积](ch03-s04-radar-clock-inversion.md#mirror-arc-shell-volume-from-grazing-returns)

<a id="mirror-arc-shell-volume-and-local-noise"></a>

[计时误差对体积和局部尺规的影响](ch03-s04-radar-clock-inversion.md#mirror-arc-shell-volume-and-local-noise)

<a id="mirror-s-arc-reunion-spin-reference"></a>

[合束装置有未知的共同相位时，怎样检验一个整圈转动留下的旋子符号？](ch03-s04-norm-thirty-ray-contrast.md#hub-scale-s-arc-reunion-spin-reference)

**各次扫描允许有不同相位漂移时，两个候选转角何时还能区分？** 在[采用两次极化扫描和一次对照扫描的旋子条纹模型](ch03-s04-norm-thirty-ray-contrast.md#hub-scale-s-arc-reunion-spin-reference)中，设共同对比因子的模长至少为 $\eta$。两次极化扫描各允许至多 $b$ 弧度的相位漂移和模长至多 $\epsilon$ 的复加性误差。对照扫描的对应界为 $b_0,\epsilon_0$。各次漂移可在界内分别变化。记
$$
r=\min\{\pi,\,2b+2\arcsin\min(1,\epsilon/\eta)\},\qquad
r_0=\min\{\pi,\,2b_0+2\arcsin\min(1,\epsilon_0/\eta)\}.
$$
`ARGUED` 令 $D\in[0,2\pi]$ 为两个候选转角在模 $4\pi$ 圆上的距离，$\delta=D/2$。同一判决对两种候选的所有允许参数均正确，当且仅当 $r<\delta<2\pi-r-r_0$。两种候选的读数能否相同，取决于它们的共同对比相位差能否落在三个闭圆弧的交集，极化弧的中心为 $\pm\delta$、半宽为 $r$，对照弧的中心为零、半宽为 $r_0$。在对照弧内，两极化距离中较大者的最小值为 $\min(\delta,2\pi-\delta-r_0)$，分别在零点或对照弧边界取到。特别地，两个候选只差旋子符号时，恰在 $r+r_0<\pi$ 时可以区分，等号处存在共报。[闭圆弧判据的推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7341823643)

**若相位随扫描时刻线性漂移，对照应放在哪个位置？** 仍用两次极化和一次对照，但三次扫描等间隔，每次实验的共同相位增量呈线性，每个间隔的相位变化绝对值至多为 $B$。比较向量转动相同、旋子符号相反的两个候选。用上式的 $r,r_0$ 只计加性误差，即取 $b=b_0=0$，另记 $X=2B$ 与 $p=\pi-r_0$。当 $r$ 达到相应顺序的下列阈值时，两种候选可以共报。
$$
m_{\mathrm{middle}}=\min\{\max(\pi-X,0),p\},\qquad
m_{\mathrm{end}}=\max\{p-X,p/3\}.
$$
`ARGUED` 对照置于中间时，漂移之差 $x\in[-X,X]$ 把两个极化相位偏移移到相反方向，折合成间距参数 $\delta=\pi-|x|$（先将 $|x|$ 折到 $[0,\pi]$），故可用前述闭圆弧判据取最小值。对照放在一端时，两个极化相位差分别为 $\theta+x-\pi$ 与 $\theta+2x-\pi$。后者减去前者的两倍，模 $2\pi$ 等于 $\pi-\theta$。若这两个相位差都能落在半宽 $r$ 内，就需 $3r\ge p$，而第一项还要求 $r\ge p-X$。令 $\theta=r_0$、$x=\min(X,2p/3)$ 同时达到阈值。若对照精确且斜率无上界，居中的对照仍会共报，放在一端则可在 $\epsilon<\eta/2$ 时保证区分。[两种顺序的推导与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7342335009)

**怎样消去共同线性漂移，读出完整的有符号转角？** 把对照置于时刻 $0$，两次极化置于 $1,2$，极化符号为 $s_1,s_2=\pm1$。对比因子与漂移斜率 $\beta$ 分别贡献到系数 $C_0=A$、$C_j=Ae^{i(j\beta+s_j\Delta/2)}$，其中 $j=1,2$。于是无误差读数满足
$$
\frac{C_0 C_2}{C_1^2}=e^{i(s_2-2s_1)\Delta/2}.
$$
`ARGUED` 取同一极化两次，可读出模 $4\pi$ 的有符号转角。取相反极化时，读数只确定模 $4\pi/3$ 的转角。若斜率任意，或其每间隔绝对值至多为 $B\ge\pi/2$，两个候选能保证区分恰在 $(s_2-2s_1)(\Delta'-\Delta)/2$ 到零的圆周距离大于 $r_0+3r$ 时。消去两候选的斜率之差后，该相位须等于对照残差加第二次极化残差、再减第一次极化残差的两倍（模 $2\pi$）。三个残差可分别在半宽 $r_0,r,r$ 内取值，故合成区间恰为 $[-r_0-3r,r_0+3r]$，等号处仍可共报。[相位消元与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7342924283)

<a id="mirror-octant-native-endpoint-length"></a>

**八分体闭路的水平输运端点，需要几条原生门指令才能复现？** 从旋量 $1$ 出发，按给定方向绕[八分体三角形](#mirror-octahedral-phase-readout) $m$ 圈。记该方向的返回旋量为 $\exp(im\pi/4)$，反向则取共轭。比较整条指令对这个输入的有符号旋量输出。由 §38.18 的六十四门轨道，在基点 $i$ 上方可达的旋量恰为 $\{1,i,-1,-i\}$。因此 $m$ 为奇数时无法用任意原生门字精确得到目标。$m$ 模八为零时最少需要零条，为二或六时需要一条，为四时需要两条。一条指令从 $1$ 可达的 23 个有符号单位包含 $\pm i$ 且缺少 $-1$；用两条则可到达 $-1$。

`ARGUED` 即使整圈端点可以复现，单条边上的提升也受到距离限制。取正向短弧 $i\to j$，其从 $1$ 出发的水平终点为 $r=(1+k)/\sqrt2$。路径 $\exp(k\theta/2)$ 将 $i$ 共轭转到 $\cos\theta\,i+\sin\theta\,j$，且生成方向与霍普夫纤维垂直。对 24 个可达单位 $p$，其实四维内积为 $\langle p,r\rangle=(p_0+p_3)/\sqrt2\le1/\sqrt2$。坐标单位与半整数单位均满足此界，$p=(1+i+j+k)/2$ 取等且确实投影到 $j$。于是任何原生门字在这一个指定顶点处逼近规定水平旋量，最小球面角误差均为 $\pi/4$，最小弦距为 $\sqrt{2-\sqrt2}$。只记录基底方向 $j$ 时，这项误差完全消失。

## D.5.14 有符号旋量比较的原生参照 {#mirror-ou-native-signed-spinor-reference}

[有符号旋量比较的原生参照](ch03-s04-s01-finite-signed-hopf-grid.md#finite-hopf-native-signed-reference)

### D.5.14.1 带标签卦门的旋子读出 {#mirror-labeled-gate-spinor-readout}

[带标签卦门的旋子读出](ch03-s04-s01-finite-signed-hopf-grid.md#finite-hopf-labeled-gate-spinor)

## D.5.15 用三个标定标架恢复平方读数中的旋转 {#mirror-three-common-calibrations}

[用三个标定标架恢复平方读数中的旋转](ch03-s04-s01-finite-signed-hopf-grid.md#finite-hopf-three-frame-calibration)

### D.5.15.1 恒等旋转附近的误差放大 {#mirror-common-frames-near-identity}

[恒等旋转附近的误差放大](ch03-s04-s01-finite-signed-hopf-grid.md#finite-hopf-calibration-near-identity)

## D.5.16 用四项标量读数辨认门作用 {#mirror-four-projective-continuation-readings}

[用四项标量读数辨认门作用](ch03-s04-s01-finite-signed-hopf-grid.md#finite-hopf-four-scalar-gate)

[带时钟的矩形与观察者读数](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md)。
