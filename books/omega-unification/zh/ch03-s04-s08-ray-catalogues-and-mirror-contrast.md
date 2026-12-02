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

<a id="mirror-hexagram-coherent-pointer-half"></a>

**[随机选择半圈](#mirror-hexagram-native-semicircle-mixture-gap)留下了指针偏差。若到终点才相干擦除路线记录，能否精确复现双直角输运？** `MODEL` 把三分量指针制备成可相干读出的三维态，固定共同端点参考系，校准各支路的时钟、相位及辅助记录。控制寄存器一次选择一条原有平滑半圈。制备和末端成功投影分别是单位向量，成功分支作用为 $K=\sum_n z_n H_n$，其中 $\sum_n|z_n|\le1$ 来自柯西不等式。

`ARGUED` 取 $w=(i+j)/\sqrt2$、$n_\pm=(i+j\pm k)/\sqrt3$。代入 $H_n=I-2nn^\mathsf T$ 得
$$
H_w=\tfrac34(H_{n_+}+H_{n_-})-\tfrac12 H_k.
$$
按概率 $3/8,3/8,1/4$ 的平方根制备三条路线，在 $k$ 支路加负号，再投影回原控制态。由上式 $K=H_w/2$，每个指针输入的成功率都为 $1/4$。成功后，连同与指针纠缠的参考态在内，所得输运与双直角目标完全一致。

这个成功率可从两个矩阵元直接限制。令 $L(X)=X_{kk}-X_{ij}$，每个原有轴向或体对角半圈都有 $|L(H_n)|\le1$，目标则有 $L(H_w)=2$。若 $K=cH_w$，便有 $2|c|\le\sum_n|z_n|\le1$。所以在一次受控选路、一次秩一成功投影的实验中，$1/4$ 已经最优。逐次登记成功旗标仍可辨认这种制备。

<a id="mirror-hexagram-shared-control-spin-or-pointer"></a>

**若同一组平滑路径既要供指针读取，又要允许改用自旋，[相干擦除](#mirror-hexagram-coherent-pointer-half)还有效吗？** `MODEL` 固定书中[左不变自旋参考](#mirror-antipodes-right-joins-bisector-spin)。有向半圈的自旋输运为 $S_n=-n$，反向选择 $-n$ 使自旋矩阵变号。探针可处于指针与自旋两个可区分扇区的直和，目标在两个扇区分别为 $H_w,S_w$。两者的参考相位均已校准。

`ARGUED` 只用自旋时，对 $n_\pm=(i+j\pm k)/\sqrt3$ 等幅制备和擦除，成功自旋算子为 $(S_{n_+}+S_{n_-})/2=\sqrt{2/3}\,S_w$。对任意允许半圈有 $|n\cdot w|\le\sqrt{2/3}$，因此将成功算子的自旋系数投向 $w$ 即知 $2/3$ 已是最佳成功概率。

现在要求一个控制在两个扇区都给相同的成功振幅。沿用[指针实验](#mirror-hexagram-coherent-pointer-half)在三条无向线上的概率 $3/8,3/8,1/4$ 和第三条线的负号。每条体对角线上正、反方向的条件概率之差取 $\sqrt{2/3}$，在 $k$ 线上则各半。指针不受方向翻转影响。自旋的 $k$ 分量相消，而两体对角线给出 $(3/8)\sqrt{2/3}(S_{n_+}+S_{n_-})=S_w/2$。同一个成功操作于是为 $(H_w\oplus S_w)/2$，对任意扇区叠加成功率都是 $1/4$。指针扇区已经给出同样的上界。

<a id="mirror-hexagram-shared-path-tensor-witness"></a>

**观察者让指针和自旋沿同一路线同时穿行，[两者任选其一的模拟](#mirror-hexagram-shared-control-spin-or-pointer)能否保留全部联合读数？** `MODEL` 两件探针同时存在，每条受控平滑半圈对它们施行 $H_n\otimes S_n$。终点可相干比较过程振幅。一次选路后擦除地址所得算子属于这些张量积的复线性张成空间。仍取 $w=(i+j)/\sqrt2$。

`ARGUED` 对指针算子 $A$ 取矩阵元之差 $h(A)=A_{kk}-A_{ii}$。对自旋算子 $B$ 取其四元数 $j$ 系数的负值 $s(B)$，对复振幅线性延拓。用已标定的过程参考可读取线性泛函 $h\otimes s$。在一条半圈上它等于
$$
h(H_n)s(S_n)=2(n_i^2-n_k^2)n_j.
$$
对任一原有轴向，该式为零；对每条体对角线，$n_i^2=n_k^2$，也为零。任意相干权重求和都保留这个零。双直角目标 $H_w\otimes S_w$ 却给出 $1/\sqrt2$。因此使用同一个平滑路线标号输运两件探针时，没有任何非零成功振幅可精确复制整个联合输运。

若改成两件探针各用独立选路控制，[指针成功率](#mirror-hexagram-coherent-pointer-half) $1/4$ 和[自旋成功率](#mirror-hexagram-shared-control-spin-or-pointer) $2/3$ 给出同时成功的概率 $1/6$。两次实验的差别可以追溯到一个具体操作：两件探针是否必须同行。

<a id="mirror-hexagram-coherent-pointer-rh-delay"></a>

**[相干半圈复现双直角指针](#mirror-hexagram-coherent-pointer-half)时，怎样发现其中一条钟与其他支路失步？** `MODEL` 取单位球面与时间的超静态直积，光速为一。双直角路长 $3\pi/2$，以 $3/5$ 匀速在 $T=5\pi/2$ 到达，固有时为 $2\pi$。两条体对角半圈以 $4/5$ 行进，在到达前各停留 $5\pi/4$，两项计时都与折行路相同。第三条 $k$ 半圈改为以 $3/5$ 行进并停留 $5\pi/6$，同时抵达，固有时为 $13\pi/6$。故只有第三支多出 $D=\pi/6$ 的固有时。抹去其余可区分记录，让共同的零点钟在该支保留相位 $e^{i\delta}$，其中 $\delta=g\gamma D$。

`ARGUED` 成功操作变成 $K(\delta)=H_w/2+(1-e^{i\delta})H_k/4$。在两次制备中分别把指针对准 $w=(i+j)/\sqrt2$ 和 $v=(i-j)/\sqrt2$。按[归一化的配对零点钟](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)求平均，每次尝试的成功率为
$$
P_w=\frac{1+F_\eta(gD)}8,\qquad
P_v=\frac{5-3F_\eta(gD)}8,\qquad
P_v-P_w=\frac{1-F_\eta(gD)}2.
$$
在零增益处，两种制备都给 $1/4$。增益增大后，显式公式使成功率之差的全谱曲线在 $g=6\log2/\pi$ 遇到首个正素数折点，右导数减左导数为 $-\pi\eta\log2/(12Z\sqrt2)$。这次测量只需分别登记两种指针输入下的控制成败数。

<a id="mirror-hexagram-rational-second-catalog-tensor"></a>

**[同行探针的联合读数](#mirror-hexagram-shared-path-tensor-witness)区分了原有半圈。若允许同一组门从另一个有理方位实际出发，结论怎样改变？** `MODEL` 折行目标和观测坐标都固定。再给实验台一个绕 $k$ 主动旋转的门设置，余弦 $3/5$、正弦 $4/5$。连同原设置，可选的平滑赤道方向包含
$$
n_1=i,\quad n_2=j,\quad n_3=(3i+4j)/5,\quad n_4=(-4i+3j)/5 .
$$
每个分支都让两件探针沿同一条路线，并在同一已校准的末端参考系中相干擦除。

`ARGUED` 置 $a=(7,-7,35,5)/(24\sqrt2)$。分别展开 $i,j$ 平面内的四个独立三次系数，得 $\sum_r a_r n_r^{\otimes3}=w^{\otimes3}$，其中 $w=(i+j)/\sqrt2$。缩并两个指标还给出 $\sum_r a_r n_r=w$。由于 $H_n=I-2nn^\mathsf T$、$S_n=-n$，这两个恒等式合起来即有 $\sum_r a_r H_{n_r}\otimes S_{n_r}=H_w\otimes S_w$。令 $L=\sum_r|a_r|=9/(4\sqrt2)$。制备、读出均使用幅值 $\sqrt{|a_r|/L}$，各支再加 $a_r$ 的符号，则成功率为 $1/L^2=32/81$，对所有联合输入相同。

这一精确输运还能与单一路线的可达性直接比较。任意有理正交变换若把一条坐标轴或一条体对角线送到 $w$ 所在线，就须把相应整向量送到 $(\lambda,\lambda,0)$，其中 $\lambda$ 为有理数。保范性要求 $2\lambda^2=1$ 或 $3$，两者均无有理解。这里四条有理方位的振幅相加，仍足以精确给出目标的联合读数。

<a id="mirror-hexagram-rational-joint-success-supremum"></a>

**[多加一个有理方位](#mirror-hexagram-rational-second-catalog-tensor)之后，保留联合输运的精确性，能把成功概率推到一吗？** `MODEL` 固定面对角目标 $w=(i+j)/\sqrt2$，允许有限多个有理空间旋转实际改变门的可选方位。控制只选一路，末端只读一个相干成功端口。先选四条半圈，方向依次是 $i,j,ci+sj,-si+cj$，其中 $c,s>0$ 为有理数且 $c^2+s^2=1$。

`ARGUED` 展开四个三阶张量。将它们合成为 $w^{\otimes3}$ 的一组系数为
$$
(a_1,a_2,a_3,a_4)=\frac{(s^2-c^2,\ c^2-s^2,\ c+s,\ s-c)}{2\sqrt2\,cs}.
$$
照前节合成指针与自旋的联合输运，成功率为 $L^{-2}$，其中 $L=\sum_r|a_r|=(\max(c,s)+|s^2-c^2|)/(\sqrt2\,cs)$。令有理参数 $r$ 趋于 $\sqrt2-1$，取 $c=(1-r^2)/(1+r^2),\ s=2r/(1+r^2)$，则 $L\to1$。每个设置在成功支路上都精确给出目标，逐渐趋于一的是成功率。

若某个有限设置真的成功率为一，记各支的联合酉算子为 $U_n=H_n\otimes S_n$，相干系数为 $z_n$。由 $\sum|z_n|\le1$ 及所有 $U_n$ 的希尔伯特–施密特范数相同，三角不等式的等号要求每个非零支路仅差一个相位就等于 $U_w$。简单张量相等使相应的指针反射成比例；它们的迹均为一，故反射相等并要求 $n=\pm w$。由[有理方位的保范条件](#mirror-hexagram-rational-second-catalog-tensor)，这样的单一路线不可达。因此一是此类精确模拟成功率的上确界，任一有限有理设置的成功率都严格小于一。

<a id="mirror-hexagram-joint-choi-one-sided"></a>

**[指针与自旋同行](#mirror-hexagram-shared-path-tensor-witness)时，能否在一次端点测量中得到一个只在双直角目标上出现的结果？** `MODEL` 将六维联合探针与六维参考制成最大纠缠态。沿方向 $n$ 输运后，归一化过程向量为 $v_n=\operatorname{vec}(H_n\otimes S_n)/\sqrt6$。在端点测量原有平滑半圈过程向量张成空间的正交补。所有原有平滑路线及其相干组合在这一端口的计数都为零。

`ARGUED` 设 $d=m\cdot n$。两过程向量的内积为 $d(4d^2-1)/3$，因为指针矩阵积的迹为 $4d^2-1$，自旋矩阵内积为 $2d$。为用整数方向计算，记 $V_a=\|a\|^3 v_{a/\|a\|}$。其格拉姆内积为
$$
G(a,b)=\frac{4(a\cdot b)^3-(a\cdot b)\|a\|^2\|b\|^2}{3}.
$$
取目标方向向量 $a=i+j$，$\|V_a\|^2=8$。令 $b_\pm=i+j\pm k$。将
$$
B=(V_i+V_j)/2+(V_{b_+}+V_{b_-})/4
$$
和 $V_a$ 分别与三个坐标轴及四个无向体对角代表取内积。按上述公式，各读数逐项相同：在 $i,j$ 上均为 $2/3$，在 $b_+,b_-$ 上均为 $20/3$，其余为零。故 $B$ 是正交投影，且 $\|B\|^2=4$。双直角目标在所测端口出现的概率为 $(8-4)/8=1/2$。若某个测量结果对所有平滑半圈零误报，它的正效应算子必须消去这些向量的整个张成空间，故在上述固定制备下，检出概率至多为 $1/2$。

<a id="mirror-hexagram-uniform-address-joint-synthesis"></a>

**[四条有理方位的精确合成](#mirror-hexagram-rational-second-catalog-tensor)需要怎样的地址资源？** `MODEL` 制备并投影回 $N=64^m$ 个地址串上的均匀态，$m\ge1$。为每个地址设置一个译码结果：选择前述四条实际半圈之一，并附 $+1$ 或 $-1$。这个读头以六十四为地址基数，具体的地址到路径映射由实验给定。设第 $j$ 条路线所得正负地址数之差为 $d_j$，成功算子为 $N^{-1}\sum_j d_j U_j$，$U_j=H_{n_j}\otimes S_{n_j}$。

`ARGUED` 四个 $U_j$ 线性独立。对指针取部分迹可以读出一次系数，因 $\operatorname{tr}H_n=1$；再从原矩阵元扣除一次项，就能读出 $n^{\otimes3}$。四条平面方向的三阶张量线性独立，可由四个不同斜率的齐次三次范德蒙德矩阵验证。故精确合成所需的净地址数只能是 $(7,-7,35,5)$ 的倍数。四个整数互素，该倍数也必须为整数。每用一个正倍数消耗至少 $54$ 个地址，所以可用最大倍数 $t=\lfloor N/54\rfloor$。所余 $N-54t$ 为偶数，分为正负相反、指向同路的地址对即可相消。由此最佳成功率为
$$
P_m=\frac{1152}{N^2}\left\lfloor\frac{N}{54}\right\rfloor^2 .
$$
一层六十四地址给 $P_1=9/32$。随着控制位数增加，$P_m$ 趋于 $32/81$；因 $54$ 含素因子三，有限的 $64^m$ 都不能让余数消失。

<a id="mirror-hexagram-double-catalog-joint-optimum"></a>

**在[余弦 $3/5$、正弦 $4/5$ 的两组方位](#mirror-hexagram-rational-second-catalog-tensor)中，把体对角半圈也用上，能否提高联合探针的成功率？** `MODEL` 每次控制可从两组设置的全部轴向与体对角方向中选择一条平滑半圈，让指针与自旋同行。读出一个相干成功端口，要求对每个输入都精确施行 $U_w=H_w\otimes S_w$。

`ARGUED` 写 $n=(x,y,z)$，取三次多项式
$$
f(n)=x^3+\tfrac92x^2y-y^3.
$$
它是联合过程振幅上的线性读数：对指针取部分迹先得到自旋的一次系数，从联合矩阵元中消去一次项即可得到 $n^{\otimes3}$ 的各项。在 $i,j,(3i+4j)/5,(-4i+3j)/5$ 四个平面方向上，$f$ 依次为 $1,-1,1,1$；在 $k$ 上为零。取体对角线未归一化的平面坐标 $(\pm1,\pm1)$ 或其旋转像，代入三次式得到 $\pm9/2$ 或 $\pm5/2$。还原单位向量再除以 $3\sqrt3$，绝对值至多 $\sqrt3/2$。方向反转只改变符号。

因此每个可选半圈都有 $|f(n)|\le1$，折行目标却有 $f(w)=9/(4\sqrt2)$。若控制给出成功算子 $cU_w=\sum_n z_n U_n$，则 $|c| f(w)\le\sum_n|z_n|\le1$。成功概率的上界是 $32/81$，[四轴构造](#mirror-hexagram-rational-second-catalog-tensor)已经达到。在任何达到上界的控制中，体对角半圈的参与权重都必须为零。

<a id="mirror-hexagram-perfect-one-shot-shared-probe"></a>

**若观察者可以改变[同行探针的制备](#mirror-hexagram-joint-choi-one-sided)，能否把双直角的检出概率从一半推到一？** `MODEL` 已知目标的有向平分点 $w=(i+j)/\sqrt2$，令 $t=(i-j)/\sqrt2$。在同一方向 $d$ 上制备一个自旋一相干态作为三分量指针，并制备一个同向的自旋二分之一态。对 $d=+k,-k,+t,-t$ 四种制备分别取权 $1/6,1/6,1/3,1/3$，用四个正交的参考标签保存其相干纯化，记整个输入为 $\Psi$。终点测量投到已知目标输出 $(U_w\otimes I)\Psi$ 的概率。

`ARGUED` 设 $a=w\cdot n$，相对自旋旋子为 $g=(-w)^\dagger(-n)=-wn=a-w\times n$。它的三维旋转 $R(g)$ 正是相对指针输运，因为 $R(-n)=-H_n$。故联合相对输运是 $R(g)\otimes g$。自旋一相干态可写成两个同向自旋二分之一态的对称积。对同向的三份自旋因子，矩阵元因而是一次因子 $a\pm i(w\times n)\cdot d$ 的三次方，正负号取决于自旋约定。把相反方向成对求和会消去虚部。设 $b=t\cdot n,\ c=k\cdot n$，目标输出与试探输出的内积化为
$$
\langle\Psi|(U_w^\dagger U_n\otimes I)|\Psi\rangle
=a(a^2-b^2-2c^2).
$$
对轴向 $i,j$，有 $a^2=b^2,c=0$；对轴向 $k$ 有 $a=0$；在体对角线上，要么 $a=0$，要么 $b=0$ 且 $a^2=2c^2$。所有原有平滑半圈的内积均为零，其相干组合也为零。双直角目标的内积为一。故这项理想端点测量一次就能分辨指定目标与这些平滑路线。实验用到了已知平分方向、同行输运以及保留至读出的相干参考标签。

<a id="mirror-hexagram-unknown-bisector-universal-port"></a>

**事先只知道实验台的三条坐标轴，不知道双直角路线是哪条面对角，[同行探针](#mirror-hexagram-joint-choi-one-sided)一次能有多大把握识别转折？** `MODEL` 六条无向面对角线中任一条都可能是平分轴。指针与自旋一同走一次，允许携带参考系统。要求同一成功端口对每条原有平滑半圈都零误报，评价六种目标中最低的检出概率。

`ARGUED` 实验台的立方体旋转将六种目标彼此交换。把任意策略在这些转动下平均并保留设置标号，其每个目标的检出率都是原策略的平均值。还可将所得输入纯化。六维探针分解为自旋 $3/2$ 和 $1/2$ 两个扇区，它们在立方体的二重覆盖群上仍不可约且互不等价。可用特征标复核：在恒等、六个四分之一转、八个三分之一转和九个半转上，自旋 $3/2$ 的特征标绝对值为 $4,0,1,0$，自旋 $1/2$ 为 $2,\sqrt2,1,0$，两个特征标的内积为零。因此对称化的探针约化密度矩阵由一个数 $p$ 确定，即自旋 $3/2$ 扇区的权重，两个扇区内都均匀。

记 $d=m\cdot n$。比较两种归一化输运输出时，两扇区分别给出 $2d^3-d$ 和 $d$，总内积为 $G_p(d)=2p\,d^3+(1-2p)d$。令 $v_n$ 为单位方向的输出，记 $V_a=\|a\|^3 v_{a/\|a\|}$。对 $a=i+j$ 作[平滑方向的正交投影](#mirror-hexagram-joint-choi-one-sided)，仍得 $B=(V_i+V_j)/2+(V_{i+j+k}+V_{i+j-k})/4$：将 $G_p$ 分别代入与七条原有方向的内积便可验证。残差满足 $\|V_a-B\|^2=6p$，而 $\|V_a\|^2=8$。零误报端口须消去整个平滑输出空间，故最高检出率为 $3p/4$。取纯化的均匀自旋 $3/2$ 输入及该空间正交补的投影，同一个端口就在六条线上都达到 **$3/4$**。

<a id="mirror-hexagram-first-hit-pulse-reads-order"></a>

**经过 $i,j$ 和经过 $j,i$ 的两条路线具有同一个平分点。一次沿途操作能否辨认先后？** `MODEL` 两路从 $p=1$ 到 $-p$，都以 $3/5$ 走三段四分之一大圆，坐标时长为 $5\pi/2$、固有时为 $2\pi$。它们的末端指针、自旋及只读总固有时的零点钟分别一致。设置一个首次到达赤道即触发的理想脉冲，对指针沿 $p$ 的分量翻转相位，作用为 $I-2pp^\mathsf T$。在赤道的每一点，$p$ 都是单位切向量，这个操作无须先知道触发点是 $i$ 还是 $j$。

`ARGUED` 设 $u$ 为第一个接点，$P_u$ 为北极到 $u$ 的平行输运。首段使 $P_uu=-p$，故把脉冲拉回输入参考系得到 $P_u^{-1}(I-2pp^\mathsf T)P_u=I-2uu^\mathsf T$。在末端除去两路共有的已知输运 $H_w$，剩下的正是这一操作。取初态 $x=(i+k)/\sqrt2$：若先到 $i$，得到 $(-i+k)/\sqrt2$；若先到 $j$，得到 $(i+k)/\sqrt2$。两态正交，故一次理想读出便足以区分这对次序。这里新加入的可观测量来自在首次穿越点实施的脉冲。 这个脉冲在实切空间中的行列式为负一。若改用绕极方向的空间半转，算子相差一个总负号，两种末态射线仍正交。

<a id="mirror-hexagram-first-hit-rh-order-clock"></a>

**两路总固有时完全相同，把[首次赤道脉冲](#mirror-hexagram-first-hit-pulse-reads-order)接到零点钟上还能辨认接点的次序吗？** `MODEL` 比较先 $i$ 后 $j$ 与先 $j$ 后 $i$ 两条路。取 $\delta=g\gamma$，依[采用冻结经典 RH 的零点钟](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)抽取带符号纵坐标，其归一特征函数为 $F_\eta$。在首次穿越赤道时，把沿极方向的指针分量乘以 $e^{i\delta}$。两路长度、行速、总固有时及末端校准均相同。输入取 $x=(i+k)/\sqrt2$，在校准输出中探测 $y=(-i+k)/\sqrt2$。

`ARGUED` 若先到 $i$，校准后的输出为 $(e^{i\delta}i+k)/\sqrt2$；若先到 $j$，输出恒为 $x$。配对谱使 $F_\eta(g)$ 为实数。对隐藏的 $\gamma$ 平均，前一条路的密度矩阵在 $x,y$ 基底上有权重 $(1+F_\eta(g))/2,(1-F_\eta(g))/2$。因此 $y$ 端口从不将先 $j$ 误报为先 $i$，在先 $i$ 时以 $[1-F_\eta(g)]/2$ 检出。这也是该输入下的最佳零误报检出率，因为任何零误报效应都须消去 $x$。若两种次序等概率并要求每次给出猜测，最优正确率为 $(3-F_\eta(g))/4$。在全谱读出的第一个正素数折点 $g=\log2$，$y$ 端口概率右导数减左导数为 $-\eta\log2/(2Z\sqrt2)$。产生差异的是脉冲作用的位置，原路径之间的总钟差为零。

<a id="mirror-hexagram-first-hit-all-ordered-classes"></a>

**[首次穿越时的相位脉冲](#mirror-hexagram-first-hit-pulse-reads-order)能把全部二十四种有序接点分到多细？** `MODEL` 每次首次命中时将极方向分量乘以同一个已知 $z=e^{i\delta}$。对同一条未知路线反复制备，测定完整的三维指针过程到总相位。以 $i,j$ 平面为例，记两个有向接点的坐标符号之积为 $s=\pm1$，第三轴 $k$ 固定不动。

`ARGUED` 末端算子为 $H_w[I+(z-1)uu^\mathsf T]$，其中 $u$ 是第一个接点。以 $k$ 分量归一化总相位，在 $i,j$ 平面中先走 $i$ 轴与先走 $j$ 轴分别给出
$$
-s\begin{pmatrix}0&1\\z&0\end{pmatrix},\qquad
-s\begin{pmatrix}0&z\\1&0\end{pmatrix}.
$$
唯一非零的对角元位于旁观轴，故三个坐标平面可直接分开。在每个平面上，$z\ne\pm1$ 时两处非对角元唯一决定 $s$ 和先经过哪条轴，三平面合计十二种不同过程，每种只剩接点同时反向的二重简并。若 $z=1$，每平面只剩符号积可见；若 $z=-1$，翻转符号积并交换先后会使矩阵相同。两者都只给六种过程。单独区分一对已知顺序时最鲜明的半周相位，在全目录辨认中反而重新合并了不同路线。

<a id="mirror-hexagram-two-hit-echo-clock-sharing"></a>

**若把[零点脉冲](#mirror-hexagram-first-hit-rh-order-clock)施加两次，一次在进入赤道时，一次在离开时，第二次会加强还是擦除次序读数？** `MODEL` 在 $u$ 首次到达赤道，在 $v$ 开始离开赤道。两个事件都对沿极方向 $p$ 的分量加相位。沿 $u$ 到 $v$ 的整段，$p$ 是同一个平行切向量。因此把两次脉冲拉回初始参考系，都作用在 $u$ 上，只需将相位相加。仍读取先 $i$ 路线的 $y$ 端口，先 $j$ 的该端口恒暗。

`ARGUED` 若共用同一 $\gamma$ 且两次增益同号，端口概率为 $[1-F_\eta(2g)]/2$；若使用相反增益，全部相位逐试次抵消。若各自独立抽取零点，无论增益是否同号，概率均为 $[1-F_\eta(g)^2]/2$。令 $\alpha$ 为共钟同号的试次份额，$\beta$ 为共钟反号的份额，剩余份额 $q=1-\alpha-\beta$ 独立抽样，便有
$$
P(g)=\frac{1-\alpha F_\eta(2g)-\beta-qF_\eta(g)^2}{2}.
$$
全谱曲线在 $g=(\log2)/2$ 处的右导数减左导数为 $-\alpha\eta\log2/(Z\sqrt2)$，因为独立项在此光滑。用此跃量定出 $\alpha$，再选一个 $F_\eta(g)^2\ne1$ 的增益，将测得的 $2P(g)-\alpha[1-F_\eta(2g)]$ 除以 $1-F_\eta(g)^2$ 就得到 $q$。从而三种份额都可辨认。这个比较需要确知是同一条先 $i$ 路线，并在两处按规定施加相位。

<a id="mirror-hexagram-six-bisector-rays"></a>

**[统一的赤道平分轴探测](#mirror-hexagram-unknown-bisector-universal-port)成功后，保留下来的联合态还能告诉我们是哪条线吗？** `MODEL` 六条轴先验等概率，以 $i+j,i-j,i+k,i-k,j+k,j-k$ 为代表，除以 $\sqrt2$ 后作为单位方向。在自旋 $3/2$ 实验的成功端口，记归一化残差为 $r_1,\ldots,r_6$。探测成功率对六条线相同，故没有改变先验。

`ARGUED` 用上一节的 $G_1$ 减去平滑分量，再除以残差范数，得六个方向的格拉姆矩阵
$$
G=\frac12\begin{pmatrix}
2&0&-1&-1&-1&-1\\0&2&-1&-1&1&1\\-1&-1&2&0&-1&1\\-1&-1&0&2&1&-1\\-1&1&-1&1&2&0\\-1&1&1&-1&0&2
\end{pmatrix}.
$$
逐项相乘得 $G^2=2G$，且迹为六，所以六个态张成三维空间，满足 $\sum_a|r_a\rangle\langle r_a|=2I$。取六个测量效应 $|r_a\rangle\langle r_a|/2$，每个输入正确辨向的概率都是 $1/2$。任何六结果测量的平均正确率至多为各效应迹之和除以六，即 $3/6$。这就给出成功读出后的最佳正确率。把检出和辨向合并计数，每次尝试既确认转折、又正确猜中目标线的概率为 $3/8$；各接点的先后次序仍由同一条线共享。

<a id="mirror-hexagram-k-successful-bisector-memories"></a>

**若[同一面对角平分轴](#mirror-hexagram-six-bisector-rays)在 $k$ 次独立成功的探测中保持固定，记忆可怎样合读？** `MODEL` 六条线先验等概率，每次成功后保留一份纯态 $r_a$。令 $t=2^{-k}$。联合记忆 $r_a^{\otimes k}$ 的格拉姆矩阵 $G_k$ 是单份矩阵的逐项 $k$ 次方。

`ARGUED` 当 $k$ 为奇数，非对角的符号保留，$G_k$ 的特征值为 $1+2t,1-2t$，各重三。当 $k$ 为偶数，只剩三对相互正交的方向，其他非对角项都为 $t$。由三个二点组的邻接矩阵得特征值 $1+4t,1-2t,1$，重数分别为一、二、三。以 $X$ 表示由六个输入列向量组成的矩阵。平方根测量的列为 $XG_k^{-1/2}$，逆在支撑上取。对称性使 $\sqrt{G_k}$ 的对角元同为 $h=\operatorname{tr}\sqrt{G_k}/6$，故猜中概率为 $h^2$。上界也相同：在输入支撑上取对偶算子 $Y=h\sqrt{XX^\dagger}/6$，每个输入 $x$ 都有 $\langle x|Y^{-1}|x\rangle=6$，从而 $Y\ge |x\rangle\langle x|/6$；其迹为 $h^2$。

若要求给出的线标号永远正确并允许报告“不确定”，可在立方体旋转下平均实验，使每条线的确定率相同。以概率 $s$ 输出六个正交标号，失败支路的格拉姆矩阵必须为 $G_k-sI\ge0$；反过来，任何这样的半正定余量都给出一个等距实现。因此最佳确定率为 $1-2^{1-k}$。一份成功记录只允许猜测，两份成功记录已有一半概率无误认出方向。这些是条件概率。若从头独立尝试 $k$ 次，则全部 $k$ 个转折探测端口都成功的概率还要计入 $(3/4)^k$。

<a id="mirror-hexagram-one-traversal-unambiguous-label-obstruction"></a>

**在一次联合输运后，能否偶尔报出一条具体平分轴，且对所有其他平分轴与所有平滑路线都绝无误报？** `MODEL` 未知路线在[六条面对角线](#mirror-hexagram-six-bisector-rays)和原有平滑半圈之间取值。允许任意输入、参考系统与端点测量。每次只让指针和自旋同行一次。

`ARGUED` 先用完整六维最大纠缠输入把过程算子写为向量。这种向量化是单射。对每条面对角减去它在平滑空间上的投影，所得归一化残差的格拉姆矩阵仍为[六线矩阵](#mirror-hexagram-six-bisector-rays)：把 $G_p(d)$ 中的 $p$ 取为 $2/3$，残差内积按同一因子缩放。故残差满足 $\sum_b |r_b\rangle\langle r_b|=2I$。将此式作用在 $r_a$ 并扣去自身一项，得 $r_a=\sum_{b\ne a}r_b\langle r_b|r_a\rangle$。于是每个目标**过程算子**都在其余五个目标与平滑过程的线性张成空间内。这个线性关系对任意输入与参考仍成立。某个端点效应若对其余所有过程都零误报，也必消去所要标记的目标。

当同一路线可走两次，[双份成功记忆](#mirror-hexagram-k-successful-bisector-memories)给出一种具体办法。每次转折检测以 $3/4$ 成功，两次都成功后，六个方向以 $1/2$ 的条件概率无误标出。因此对任一目标，每对尝试能以 $9/32$ 的概率报出正确平分轴，对平滑路线和其他方向均无误报。

<a id="mirror-hexagram-first-hit-quarter-phase-catalogue"></a>

**在[十二类有序路线](#mirror-hexagram-first-hit-all-ordered-classes)之间辨认，一次穿越时给指针加多少相位最好？** `MODEL` 十二类先验相等。把指针与三维参考制成最大纠缠态，首次到达赤道时加 $z=e^{i\delta}$。输出中的三个坐标平面有互不相交的矩阵元支撑，可以准确读出平面。每个平面的四个归一化过程向量可写为 $(1,-s,-sz)/\sqrt3$ 和 $(1,-sz,-s)/\sqrt3$，其中 $s=\pm1$。

`ARGUED` 置 $c=\cos\delta$。任意两种不同制备的内积绝对值只可能是 $1/3,|1+2c|/3,|1-2c|/3$。选 $c=0$ 使最大重叠最小，此时每对同平面过程态的迹距离为 $2\sqrt2/3$。四个态的框架算子，也就是四个秩一态投影之和，其三个本征值为 $4/3,4(1+c)/3,4(1-c)/3$。交换两个非对角坐标、或同时翻转它们的符号，都会置换输入。因此[对称平方根测量](#mirror-hexagram-k-successful-bisector-memories)达到最佳猜测概率
$$
P(\delta)=\frac{\bigl(1+\sqrt{1+c}+\sqrt{1-c}\bigr)^2}{12}.
$$
四分之一周相位 $z=\pm i$ 给出 $P=3/4$。每个平面的四个过程态在三维子空间内形成等角紧框架。同一个赤道切口用不同相位照明，读出的次序信息会随之改变。 在 $z=1$ 或 $z=-1$ 时，十二个等概率路线标号只对应六个不同的过程，式中的正确率也计入同一过程代表两个标号所带来的歧义。

<a id="mirror-hexagram-all-inputs-first-hit-bound"></a>

**[四分之一周脉冲](#mirror-hexagram-first-hit-quarter-phase-catalogue)配合最大纠缠输入时正确率为 $3/4$。改用任意参考系统，一次穿越能否做得更好？** `MODEL` 仍以首次赤道相遇为唯一触发点，对沿极点方向的分量施加一个预设相位。十二种路线类等概率，观察者须猜出一个完整的类标号。允许事先制备任意指针与参考的联合态。

`ARGUED` 即使额外告诉观察者目标属于哪个坐标平面，这个平面的四个完整过程矩阵也都在同一个三维算子空间内：一个基元是旁观轴的对角项，另外两个是平面内的正向与反向矩阵元。把四个矩阵作用在任意一个纯化输入上，只能产生至多三维的输出线性空间。四个标签的平均正确率至多为四个测量效应在该空间上的迹之和除以四，即至多 $3/4$。辅助系统的维数不会改变这个上界。[已构造的读头](#mirror-hexagram-first-hit-quarter-phase-catalogue)在每个类别上都达到 $3/4$，也就同时解决了最佳平均与最佳最坏情形的辨认问题。接点共同反向的两条轨迹仍共享一个过程标签。

<a id="mirror-hexagram-two-traversals-exact-order-class"></a>

**若允许同一条未知路线独立走两遍，能否突破[单次辨认的 $3/4$ 上界](#mirror-hexagram-all-inputs-first-hit-bound)，把十二类全部精确认出？** `MODEL` 各让一根三维指针在首次到赤道时受控相移，第一遍用 $+i$，第二遍用 $-i$。为避免与坐标轴混淆，这里的 $i$ 表示复数虚单位。联合输入与参考制备为 $\sum_{a,b}\sqrt{W_{ab}}\,|a,b\rangle|a,b\rangle_R$，其中 $a,b$ 遍历三条坐标轴。每个对角权重 $W_{aa}=1/12$，六个非对角权重均为 $1/8$，总和为一。保持参考直到末端合读。

`ARGUED` 固定一个坐标平面，给两条平面轴赋值 $e=1,-1$，给旁观轴赋值零。对照[两种次序的矩阵](#mirror-hexagram-first-hit-all-ordered-classes)，四个类别相对于同平面一个基准类的输入相位可依次写成 $\mathrm i^{m e(a)}$，其中 $m=0,1,2,3$。第二遍脉冲共轭，两遍合起来的相位为 $\mathrm i^{m(e(a)-e(b))}$。差值模四均匀分布：三个对角格合计给余数零以 $1/4$，两条平面轴之间的两个有序格合计给余数二以 $1/4$，另外四格将余数一与三各分到 $1/4$。四个特征标的正交性使同平面的四个联合输出两两正交。

若两类的坐标平面不同，它们执行不同的轴交换，在每个同名输入基向量上的输出标签都不相同；保留参考便使两类联合态也正交。因此在承诺两次使用同一未知类别、相位和参考均已校准的实验中，一次末端投影测量能精确读出十二类。两接点同时反向仍代表同一类。

<a id="mirror-hexagram-two-quarter-pulse-rh-noise"></a>

**在[两遍精确读出](#mirror-hexagram-two-traversals-exact-order-class)中，两次脉冲若受同一个零点钟扰动，会把目标错认成什么？** `MODEL` 保持理想的权重与末端投影，改用一对共轭脉冲 $\mathrm i e^{i\delta}$ 与 $-\mathrm i e^{-i\delta}$，$\delta=g\gamma$。以[全谱泊松权](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)抽取一个带符号零点。相位不改变各平面的支撑，平面间始终无串扰。

`ARGUED` 以先过 $i$ 轴为例。把九个输入格按 $e(a)-e(b)$ 模四分组，各组带噪振幅之和为
$$
\frac14,\qquad \frac{1+e^{i\delta}}8,\qquad \frac{\cos\delta}4,\qquad \frac{1+e^{-i\delta}}8 .
$$
同平面四个读出振幅是这四项的离散傅里叶变换。距离原标号两个位置的项逐次为零，因为偶数组与奇数组的和相等。正负零点配对使另外两个邻类等概率。记 $F_1=F_\eta(g),F_2=F_\eta(2g)$，则每次尝试的四类标号与拒收端口齐为
$$
P_{\rm 正确}=(3+4F_1+F_2)/8,\quad
P_{\rm 两个邻类各自}=(1-F_1)/8,\quad
P_{\rm 对类}=0,\quad P_{\rm 拒收}=(3-2F_1-F_2)/8 .
$$
这些概率总和为一。正确与拒收概率的首个正素数折点均在 $g=(\log2)/2$，导数跃量分别为 $+\eta\log2/(4Z\sqrt2)$ 与其相反数。邻类概率的第一个正折点则在 $\log2$。这些增益位置来自全谱显式公式；有限零点表只能给出平滑读数。

<a id="mirror-hexagram-two-cut-required-input-correlations"></a>

**[两遍精确辨向](#mirror-hexagram-two-traversals-exact-order-class)使用了相关的输入权重。这种相关性是否为实验所必需？** `MODEL` 保持首次赤道相遇的两次共轭四分之一周脉冲，使用一般的并行输入。将它与参考一起纯化，记两根指针在坐标基底上的联合概率为 $W_{ab}$。要对十二类无误判读，同一平面的四个联合输出必须正交。

`ARGUED` 这一平面的相对过程在输入基底上是对角的，故正交条件只约束 $W$。四个特征标内积为零，等价于 $e(a)-e(b)$ 在模四意义下均匀。对平面轴 $i,j$ 与旁观轴 $k$，余数零给 $\sum_aW_{aa}=1/4$，余数二给 $W_{ij}+W_{ji}=1/4$，余数一给 $W_{ik}+W_{kj}=1/4$。三个平面都须满足这些等式。若令 $D_{ab}=W_{ab}-1/8$（$a\ne b$），前两类条件给出 $D_{ab}=-D_{ba}$。其余等式要求 $D_{ik}=D_{jk}$、$D_{ij}=-D_{jk}$ 及 $D_{ij}=D_{ik}$，所以所有非对角格都恰为 $1/8$。三个对角格只须非负且合计 $1/4$；为每个输入对保留正交参考标签时，这些权重也足够。

若两遍独立制备，则 $W_{ab}=p_aq_b$。每个非对角格相等且为正，迫使两个边缘都均匀，格权重变为 $1/9$，与所需的 $1/8$ 矛盾。这给出此并行读法所需的跨遍关联约束。

<a id="mirror-hexagram-neighbor-rejection-region"></a>

**在[两次共轭脉冲](#mirror-hexagram-two-quarter-pulse-rh-noise)的实验中，只测一个增益就能核对哪些噪声模型？** `MODEL` 容许任意对称校准相位 $\delta$。记 $N$ 为两个邻类的总概率，$R$ 为拒收概率，另置 $X=1-\cos\delta\in[0,2]$。由端口公式，
$$
\mathbb E X=4N,\qquad \mathbb E X^2=4(3N-R).
$$

`ARGUED` 由 $(\mathbb EX)^2\le\mathbb EX^2\le2\mathbb EX$ 得全部可行读数落在
$$
0\le N\le\tfrac12,\qquad N\le R\le3N-4N^2 .
$$
每个边界都可实现。下界令相位只取零和 $\pi$，取 $\pi$ 的概率为 $2N$。上界令余弦固定为 $1-4N$，相位对称取相反两值。以同一个 $N$ 混合这两个分布可填满上下界之间的每一点。故端口直接读出余弦亏量的方差 $4(3N-R-4N^2)$，而同一对内部概率允许多个不同的相位分布。配对零点钟在每个增益都须满足这项可行性检验。

<a id="mirror-hexagram-controlled-spin-lifts-common-reversal"></a>

**[两遍指针测量](#mirror-hexagram-two-traversals-exact-order-class)已经识别十二类，如何进一步辨认两个接点同时反向的两条路线？** `MODEL` 共同反向保持脉冲指针输运，却使有向平分点从 $w$ 变为 $-w$。在固定的自旋参考系里，两条路的自旋算子 $S_w=-w$ 和 $S_{-w}=-S_w$ 相差一个总负号。若只调用端点的量子通道，任意固定次数的调用与辅助系统都给出相同统计，因为通道对算子总相位不敏感。

`ARGUED` 在第一遍加一个校准过的自旋旁路。控制为零时自旋经单位参考支路，为一时自旋随未知路线输运；两种情况下指针都照常走指定路线并接受脉冲。将控制制备成等幅叠加并对齐支路时钟与所有附带记录。对于任意自旋输入 $\psi$，末端多保留的态为 $(|0\rangle\psi+|1\rangle S_w\psi)/\sqrt2$，与两遍指针读数可分别保存。解出十二类后，在其中选定一个约定方向 $w_0$，在控制为一的支路施以 $S_{w_0}^\dagger$。若路线采用该方向，控制读为正叠加；若路线共同反向，则读为负叠加。两者正交，故同样两遍即可在此参考设置下分出二十四条有向路线。若旁路另有未知固定相位，改动该相位 $\pi$ 和共同反向会给出同一记录，因而校准属于这项结论的条件。

<a id="mirror-hexagram-only-rejection-recovers-zero-clock"></a>

**[两遍读头](#mirror-hexagram-two-quarter-pulse-rh-noise)若只登记“拒收”，还能查出零点钟的谱吗？** `MODEL` 各增益沿用相同的对称相位频率分布。记 $D(g)=1-F(g)$。拒收概率 $R(g)=[2D(g)+D(2g)]/8$ 对十二个真实路线标号相同，不需要登记哪一个邻类被误报。

`ARGUED` 解出 $D(g)=4R(g)-D(2g)/2$ 并迭代，得
$$
D(g)=4\sum_{j=0}^{m-1}(-1/2)^j R(2^jg)+(-1/2)^m D(2^m g).
$$
最后一项绝对值至多 $2^{1-m}$。若每个拒收率测得的绝对误差至多 $\epsilon$，略去末项所得估计误差不超过 $8(1-2^{-m})\epsilon+2^{1-m}$，所需增益最高为 $2^{m-1}g$。精确知道所有正增益的拒收概率，便可还原 $F$；对称概率分布由其特征函数唯一确定。

对书中[全谱泊松零点钟](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)，取整数 $n\ge2$。在 $g=\log n$ 处，基频与倍频分别读取 $n$ 与 $n^2$。拒收曲线右导数减左导数为 $-\eta[\Lambda(n)/\sqrt n+\Lambda(n^2)/n]/(4Z)$。两项均可由同一个算术函数核对；若 $n$ 不是素数幂，此处导数连续。

<a id="mirror-hexagram-rejected-fraction-small-gain"></a>

**[双遍端点读头](#mirror-hexagram-two-quarter-pulse-rh-noise)在小增益下很少出错。只看出错的尝试，全谱零点钟和有限零点表给出的拒收比例相同吗？** `MODEL` 令 $N$ 为报出任一邻类的概率，$R$ 为拒收概率，记 $D(g)=1-F(g)$。由四个读出口的概率有 $N=D(g)/4$ 和 $R=[2D(g)+D(2g)]/8$。在 $D(g)>0$ 时，出错样本中被拒收的份额为
$$
\frac{R}{R+N}=\frac{2+r}{4+r},\qquad r=\frac{D(2g)}{D(g)} .
$$

`ARGUED` 对任何对称的相位抽样，$1-\cos(2x)=2(1-\cos x)(1+\cos x)$ 给出 $0\le r<4$。严格上界来自 $D(g)>0$：在有正贡献的样本上 $\cos x<1$。对于固定的有限零点表，二阶矩 $V>0$，故 $D(g)=Vg^2/2+O(g^4)$，增益趋零时拒收份额趋于 $3/4$。对于完整泊松配对谱，小增益尖点给出 $D(g)\sim c_\eta |g|\log(1/|g|)$，故 $r\to2$，同一拒收份额趋于 $2/3$。两类钟的总错误率都趋于零，但从错误样本内部仍可读出截断与全谱的差别。

<a id="mirror-arc-rational-clock-dispersion"></a>

**[有理极小圆弧分配](#mirror-s-arc-rational-equatorial-budget)在每个时刻都满足平方和一。走完整条路后，两项平均读数在什么条件下仍满足同一个等式？** `MODEL` 采用书中的随行钟标定，取光速为一。令 $r=2\nu/(1+\nu^2)$ 为沿导轨的空间速率，$q=(1-\nu^2)/(1+\nu^2)$ 为钟速，其中 $0\le\nu\le1$。按实验室时长 $T$ 均匀抽样。设 $M=(Q,R)=(\tau/T,\ell/T)=\mathbb E(q,r)$，分别由沿途固有时与路程得到。

`ARGUED` 在两个独立均匀时刻读取参数 $u,v$。将有理分式通分，得到
$$
\Delta=1-Q^2-R^2
=2\,\mathbb E\frac{(u-v)^2}{(1+u^2)(1+v^2)}.
$$
这是两时刻单位圆读数的平均平方弦长的一半。故平均读数仍在单位圆上，当且仅当分配几乎处处恒定。还有 $\operatorname{Var}(\nu)\le\Delta\le4\operatorname{Var}(\nu)$：分母介于一与四，两次独立抽样的平方差均值是方差的两倍。用集中于一或零附近的两个不同有理值可分别逼近两端的系数。

若一条路先后使用两段，时长占比为 $p,1-p$，段内平均向量和亏量分别记为 $M_j,\Delta_j$。将两段合起来恰得
$$
\Delta=p\Delta_1+(1-p)\Delta_2+p(1-p)\|M_1-M_2\|^2 .
$$
末项只需两段的钟面读数与路程就能算出，给出了拼接时用一个恒速步骤替代两段所遇到的偏差。

<a id="mirror-arc-four-rates-endpoint-clock-match"></a>

**同一条导轨、同一实验室总时长、同一终点固有时，能由两套完全不同的[有理速率](#mirror-s-arc-rational-equatorial-budget)实现吗？** `MODEL` 在平直惯性实验室取总时长一、光速一，只固定两个端点事件，中途经过各处的时刻由速率调度决定。两钟从同一起点向前行进，瞬时读数 $(r,q)$ 分别为空间速率和固有时速率，满足 $r^2+q^2=1$。以下时间份额均按实验室时钟计。

| 路线 | 第一段 $(r,q)$ 与时间份额 | 第二段 $(r,q)$ 与时间份额 |
| --- | --- | --- |
| 甲 | $(5/13,12/13)$，$13/48$ | $(4/5,3/5)$，$35/48$ |
| 乙 | $(3/5,4/5)$，$35/48$ | $(12/13,5/13)$，$13/48$ |

`ARGUED` 对两行分别求加权和，路程与固有时都为 $11/16$，故两钟在同一导轨上同时到达同一点。若将同一个零点频率只耦合到总固有时，终点相位逐频相同。若另记速率平方的时间平均，甲比乙大 $7/520$。两路线异速的时间分布由此可以区分。

为何四个速率已经足够？若所有可能速率预先给定且至多有三个，则对应的三个不同圆点不共线。总时长、路程与固有时唯一决定这三点的时间份额。圆上四个不同点的四个时间份额只有三个独立线性约束，恰有一个可能的差分方向。表中的两行在这个方向上给出了非负、归一且支撑互不相交的具体解。时间份额本身仍容许重新排列分段。

<a id="mirror-arc-clock-spatial-signed-order-area"></a>

**[终点钟与路程](#mirror-arc-four-rates-endpoint-clock-match)相等时，怎样从沿途记录中读出两段的先后？** `MODEL` 在同一导轨上记累积路程 $X$ 和累积固有时 $\Theta$，均从零开始。在 $(X,\Theta)$ 读数平面记录有向面积 $A=\tfrac12\int(X\,d\Theta-\Theta\,dX)$。用直线弦把终点接回原点，这段弦在积分中贡献零。实验所需输入是随时间登记的两个读数。

`ARGUED` 若一段 $P$ 的终点读数向量为 $D_P$，再走 $Q$ 时须把第二段记录平移 $D_P$。因此
$$
A(PQ)=A(P)+A(Q)+\tfrac12\det(D_P,D_Q).
$$
对两个恒速段，每段自身的面积为零。互换次序保留总路程和总固有时，把面积变为相反数。例取两段 $(r,q)=(3/5,4/5),(4/5,3/5)$，各走半拍。两种顺序的终点均为 $(7/10,7/10)$，先慢后快的面积是 $-7/200$，先快后慢则是 $7/200$。以终点的线性和替代路径拼接时，丢失的正是这个有向行列式项。

<a id="mirror-arc-two-segment-shared-zero-covariance"></a>

**[快慢两段倒置](#mirror-arc-clock-spatial-signed-order-area)后，总固有时逐频相等。若观察者在半拍处切开，共用一个零点还能留下什么？** `MODEL` 两个半段的钟速分别为 $4/5,3/5$，两路的施行顺序相反。甲减乙的分段钟差为 $D_1=1/10,D_2=-1/10$。用同一带符号纵坐标 $\gamma$ 对这两个差值分别做带参考的相位测量，每段的正交分量读数 $Y_j$ 取 $\pm1$，其条件均值为 $\sin(g\gamma D_j)$。两件探针在给定 $\gamma$ 后独立制备。总路程和总固有时相同，合并路径的相对相位恒为一。

`ARGUED` 配对使两项单独的均值为零。共用纵坐标时，乘积的均值却是
$$
\mathbb E(Y_1Y_2)=-\mathbb E\sin^2(g\gamma/10)
=-\frac{1-F_\eta(g/5)}2 .
$$
若各段独立抽取零点，乘积均值为零。依[全谱显式公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)，共用零点的协方差在 $g=5\log2$ 遇到首个正素数折点，右导数减左导数为 $\eta\log2/(10Z\sqrt2)$。检验需要保留每次实验的两段配对记录；只留下两份独立的均值会丢失这项关联。

<a id="mirror-arc-palindrome-clock-order-moment"></a>

**两条路径若连[钟与路程的有向面积](#mirror-arc-clock-spatial-signed-order-area)都相同，还能记录什么？** `MODEL` 取一拍时长为一，使用 $a=(r,q)=(3/5,4/5)$ 与 $b=(4/5,3/5)$。甲依次走四分之一拍 $a$、半拍 $b$、四分之一拍 $a$；乙把 $a,b$ 全部交换。两条路每种速率各用半拍，终点都是 $(X,\Theta)=(7/10,7/10)$。两个速率调度都关于半拍对称，拼接行列式中每项都有一个倒序项，故有向面积均为零。

`ARGUED` 令 $U(t)=5[X(t)-\Theta(t)]$。实验室时间也能由 $t=5[X(t)+\Theta(t)]/7$ 复原。在甲上，$U'$ 在三段分别是 $-1,+1,-1$；乙上的值逐点取反。当场积累一个带时间权的数 $C=\int_0^1 t\,U(t)\,dt$。因为 $U(0)=U(1)=0$，分部积分给出
$$
C=-\tfrac12\int_0^1 t^2 U'(t)\,dt.
$$
甲的积分结果为 $C=1/32$，乙为 $-1/32$。所以总路程、总固有时、速率出现的时间份额与有向面积全都相同时，一个保留先后权重的沿途读数仍能分出两种调度。

<a id="mirror-arc-hurwitz-finite-path-clock-condition"></a>

**要让[六十四门](#mirror-hexagram-uniform-two-step-source)中所有同拍数、同端点的路线严格等时，需要逐条检查任意长的历史吗？** `MODEL` 用二十四个带符号赫维茨旋子作顶点。一次门从 $x$ 可到除 $-x$ 外的每个点，也可停在 $x$。规定一步计时 $W(x,y)$ 只依赖这两个标签，连续行走的计时可加。实验要求任意两个相同起终点的两步走法总计时相等。

`ARGUED` 比较 $x,x,y$ 与 $x,y,y$，可知每处等待都耗同样的时间 $c$。将每一步减去 $c$ 得 $d$。比较等待和往返得 $d(x,y)=-d(y,x)$；若直边 $x\to z$ 存在，比较经 $y$ 的两步路与先在 $x$ 等待再至 $z$，得 $d(x,y)+d(y,z)=d(x,z)$。固定北极 $p$，取 $\phi(x)=d(p,x)$（$x\ne-p$）。对南极置 $\phi(-p)=d(p,t)+d(t,-p)$，其中任取 $t\ne\pm p$；两步条件保证这个值与 $t$ 无关。三角关系给出非南极端点间的边值，经过南极的边由定义和反对称性确定。于是所有可走的边都满足
$$
W(x,y)=c+\phi(y)-\phi(x).
$$
反过来，每条 $m$ 步路径的总时长都等于 $mc+\phi(\mathrm{终})-\phi(\mathrm{始})$。这给出两步实验充分且必要的理由。若还要求反向走同一条边耗时相同，顶点势只能为常数，所有边就等时。若再要求同一条边走一步与插入一次等待走两步也等时，则 $c=0$；在每步计时非负的条件下，正反两步均只能为零。比较一次与两次正交转弯时，必须明确一次转弯占用的拍长与本实验中的一步门如何对应。

<a id="mirror-arc-arbitrary-finite-clock-signature"></a>

**保留[有向面积及更高阶记录](#mirror-arc-palindrome-clock-order-moment)，读到某一固定阶就足以确定所有路径吗？** `MODEL` 时长一，以 $a=(3/5,4/5)$、$b=(4/5,3/5)$ 作为两种恒定的 $(r,q)$。第零对调度 $P_0,Q_0$ 各用一个设置 $a,b$。构造下一对时，各把原调度压入半拍且保持速率，按 $P_m Q_m$ 与 $Q_m P_m$ 拼接。记录由 $dX,d\Theta$ 依时序组成的各阶迭代积分；第零阶约定为一。

`ARGUED` 切分有序积分域可知，拼接的积分序列按张量乘法相乘。压入半拍使第 $j$ 阶分量乘 $2^{-j}$。若两序列 $S,T$ 至 $m$ 阶相同，则倒序拼接之差 $ST-TS=(S-T)(T-1)-(T-1)(S-T)$ 至 $m+1$ 阶都为零。归纳可知 $P_m,Q_m$ 在所有不高于 $m$ 阶的读数上一致。

要找到实际有别的下一项，取 $u=5(r-q)$，在 $P_m$ 的第 $j$ 个等长小格上它等于 $-(-1)^{b(j)}$，其中 $b(j)$ 为二进制一的个数。利用 $\sum_{j<2^m}(-1)^{b(j)}z^j=\prod_{k=0}^{m-1}(1-z^{2^k})$ 在 $z=1$ 处的 $m$ 重零点，逐格积分得到
$$
\int_0^1 t^m u_{P_m}(t)\,dt=(-1)^{m+1}m!\,2^{-m(m+3)/2}.
$$
$Q_m$ 给出相反数。这里 $dt=5(dX+d\Theta)/7$、$u\,dt=5(dX-d\Theta)$，故该积分是 $m+1$ 阶读数的线性组合。每给定一个有限读出阶数，都能用有理速率和二进制分点造出一对到该阶完全相同的走法。

<a id="mirror-arc-hurwitz-finite-clock-stability"></a>

**[两步等时检验](#mirror-arc-hurwitz-finite-path-clock-condition)若每次只精确到 $\epsilon$，怎样把误差传到长路线？** `MODEL` 假设相同起终点的任何两条两步路径，真实总计时之差的绝对值至多为 $\epsilon$。固定 $p$ 和一处 $t\ne\pm p$。取 $c=W(p,p)$、$\phi(x)=W(p,x)-c$（$x\ne-p$），并置 $\phi(-p)=W(p,t)+W(t,-p)-2c$。

`ARGUED` 对端点均非南极的每条边，比较 $p,x,y$ 与 $p,p,y$，直接得到 $|W(x,y)-c-\phi(y)+\phi(x)|\le\epsilon$。对进入南极的非等待边，比较 $p,x,-p$ 与 $p,t,-p$，同样得到 $\epsilon$。对离开南极的非等待边，将 $t,-p,y$ 与 $t,p,y$ 比较，再用 $|W(p,t)+W(t,p)-2c|\le\epsilon$，给出 $2\epsilon$。对南极等待边，把 $p$ 与 $t$ 的等待、$t$ 与 $-p$ 的等待分别沿公共边比较，总误差至多 $2\epsilon$。故每步都满足
$$
|W(x,y)-c-\phi(y)+\phi(x)|\le2\epsilon .
$$
沿整条路相加，势差望远镜相消。一条 $m$ 步路的钟与标定值 $mc+\phi(\mathrm{终})-\phi(\mathrm{始})$ 相差至多 $2m\epsilon$，两条同端同拍路线相差至多 $4m\epsilon$。这些界直接使用两步实验的容差。

<a id="mirror-arc-native-unitary-flat-transport"></a>

**把[两步等时比较](#mirror-arc-hurwitz-finite-path-clock-condition)改为比较整套指针或自旋输运，还能从短路径判定所有长路径吗？** `MODEL` 每顶点的探针空间维数相同，每一步 $x\to y$ 有一个酉矩阵 $U_{xy}$。以标定的参考相位比较两条两步路线的完整乘积，从 $x$ 经 $y$ 到 $z$ 按 $U_{yz}U_{xy}$ 记。保留等待步。

`ARGUED` 在参考点 $p$ 定义 $C=U_{pp}$，取 $G_x=U_{px}C^\dagger$（$x\ne-p$），故 $G_p=I$。对南极取 $G_{-p}=U_{t,-p}U_{pt}(C^\dagger)^2$，其中 $t\ne\pm p$。两步乘积相等保证它与 $t$ 无关。比较 $p,x,y$ 与 $p,p,y$，可得不涉及南极的边满足 $U_{xy}=G_y C G_x^\dagger$。进入南极的边由 $G_{-p}$ 的定义给出。比较 $t,-p,y$ 与 $t,p,y$，并用 $U_{tp}U_{pt}=C^2$，即得从南极出发的非等待边；最后用 $-p,-p,t$ 与 $-p,t,t$ 确定南极的等待矩阵。

沿路径依次相乘，中间的 $G_x^\dagger G_x$ 全部消去。因此任意 $m$ 步路线从 $x$ 到 $y$ 的输运都恰为 $G_y C^m G_x^\dagger$。反过来这个形式直接通过每项两步试验。判据适用于所比较的完整算子；只读普通指针时看不见的自旋总负号，需要相干参考单独读出。

<a id="mirror-arc-finite-gain-flat-clock-alias"></a>

**对[两步计时](#mirror-arc-hurwitz-finite-path-clock-condition)的差值 $D$，在若干个增益上都几乎观测不到暗端口，能给 $|D|$ 一个绝对上界吗？** `MODEL` 取配对泊松零点钟，端口概率为 $p_g(D)=[1-F_\eta(gD)]/2$。每个零点有正权重。在一个非零增益上精确测得零，要求每个 $\gamma gD$ 都是整周。对任何非零 $gD$，按高度计数的零点相位在圆上均分布，故这个精确条件迫使 $D=0$。

`ARGUED` 现在只规定有限个增益 $g_1,\dots,g_k$ 与任意正容差。先截取有限多个零点使剩余概率质量小于容差的一半。对保留的所有数 $g_j\gamma/(2\pi)$ 同时作整数逼近，便有任意大的整数 $D$ 使全部相位同时接近整周。若这些数有共同整周期，可直接取其倍数；否则同时逼近给出无界的回归序列。截断内各暗端口概率可以任意小，尾项对每个端口至多贡献尾质量。

此效应也能发生在整个带正计时的门图中。给一条原有边的时长增加 $D$，其余边共用一个正拍长。两步比较的差值只会是 $0,\pm D,\pm2D$。将原增益和它们的两倍一起纳入同时逼近，所有被测暗端口可共同小于容差，而某个真实的两步钟差仍达 $D$。有限精度固定增益的实验若要作全局计时推断，需要额外的延迟范围或另一种增益采样。

<a id="mirror-arc-minimum-native-clock-comparison-bank"></a>

**[六十四门的同拍等时条件](#mirror-arc-hurwitz-finite-path-clock-condition)给出了所有边的形式。究竟需要测多少个两步钟差？** `MODEL` 每条可行有向边（含等待）有一个未知实计时，允许比较两个同起终点的两步行程，每次得到一个标量差值。二十四个旋子各有二十三条出边，因此共有 $552$ 个未知量。

`ARGUED` 等时模型用一个拍长 $c$ 和二十四个顶点势表示，势的共同平移无影响，故模型维数为 $24$。要在线性比较下刻画这个子空间，至少需要 $552-24=528$ 个独立钟差。即使要求每边时长非负，在严格正的常数钟附近仍可沿未受约束的方向小幅扰动。

确实只需 $528$ 个。固定两极 $p,S=-p$ 与第三点 $t$。自由读取从 $p$ 出发的二十三条边，再加 $t\to S$。对其余每条边，只用下列一个同端比较：

| 待定边 | 第一条两步路 | 第二条两步路 |
| --- | --- | --- |
| $x\to y$，两端均非 $S$ 且 $x\ne p$ | $p,x,y$ | $p,p,y$ |
| $x\to S$，$x\notin\{p,t,S\}$ | $p,x,S$ | $p,t,S$ |
| $S\to y$，$y\notin\{p,S\}$ | $t,S,y$ | $t,p,y$ |
| $S\to S$ | $S,S,t$ | $S,t,t$ |

按表的顺序，每个等式唯一确定一个新的边值。它们同时通过便强制所有计时符合顶点势公式，证明下界可达。各比较容差若为 $\epsilon$，[相同的分步估计](#mirror-arc-hurwitz-finite-clock-stability)给出同端 $m$ 步路线之间的 $4m\epsilon$ 上界。

<a id="mirror-hexagram-moving-zero-cutoff-crossover"></a>

**[有限表和全谱的拒收比例](#mirror-hexagram-rejected-fraction-small-gain)之间，若逐步增高零点表，能否得到一个可计算的过渡？** `MODEL` 正负纵坐标保留到高度 $H$ 并以总质量 $Z_H$ 归一化，固定泊松宽度 $\eta>0$。令 $g\downarrow0$，同时 $gH\to a$，其中 $0<a<\infty$。比较 $g$ 与 $2g$ 时使用同一张表。定义
$$
J(a)=\int_0^a\frac{1-\cos u}{u^2}\,du .
$$

`ARGUED` 配对后，$D_H(g)=1-F_{\eta,H}(g)$ 为 $2\eta/Z_H$ 乘上正纵坐标的和 $\sum_{\gamma\le H}(1-\cos(g\gamma))/(\eta^2+\gamma^2)$。黎曼–冯·曼戈尔特计数的主项是 $T\log T/(2\pi)$。把 $u=g\gamma$ 限在 $[\epsilon,a]$ 内，缩放后的计数测度 $g\,dN(u/g)/\log(1/g)$ 弱趋于 $du/(2\pi)$。靠近原点的剩余项由 $1-\cos(g\gamma)\le g^2\gamma^2/2$ 控制，对 $g\log(1/g)$ 归一后其上极限为 $O(\epsilon)$。先令 $g$ 趋零，再令 $\epsilon$ 趋零，并用 $Z_H\to Z$，得
$$
\frac{D_H(g)}{g\log(1/g)}\ \longrightarrow\ \frac{\eta}{\pi Z}J(a),\qquad
\frac{D_H(2g)}{D_H(g)}\ \longrightarrow\ r(a)=\frac{2J(2a)}{J(a)} .
$$
于是错读中被拒收的份额趋于 $(2+r(a))/(4+r(a))$。当 $a\downarrow0$，有 $J(a)\sim a/2$，份额趋于 $3/4$；当 $a\to\infty$，因 $J(\infty)=\pi/2$，份额趋于 $2/3$。每个有限 $a>0$ 都给出严格介于两者之间的份额。

<a id="mirror-arc-native-address-clock-ranks"></a>

**[端点钟的 $528$ 项比较](#mirror-arc-minimum-native-clock-comparison-bank)把走同一条边的不同门地址合在一起。若每个地址自带一只钟，需要多少比较？** `MODEL` 登记带符号的起始旋子 $x$ 与门地址 $g=(l,r)$，终点为 $T_gx=l x r^{-1}$。每个寄存器有 $64$ 种地址，所以总共有 $24\cdot64=1536$ 个局部时长。仍要求同拍数、同端点的所有地址历史等时。

`ARGUED` 任一条有向边上，先选一个地址作代表，分别与落到同一终点的其余地址比较。若只允许两步比较，可在两路之后接同一个等待地址。把每边地址的计时合并需要 $1536-552=984$ 个独立差值。再做端点层的 $528$ 个比较，总计 $1512$。平坦计时模型仍只有 $24$ 个自由度，故在每次测一个标量线性差值的约定下，这个数恰好最小。

另有一种仪器只按地址给时长 $w_g$，同一个 $g$ 在所有寄存器上读数相同。若它通过全路径比较，则 $w_g=c+\phi(T_gx)-\phi(x)$。每个 $T_g$ 都是有限集上的置换，沿它的一整条周期求和可得 $w_g=c$。反向显然成立。因此六十四个地址在该仪器下都须等时。把前面的比较限制到地址计时的 $64$ 维空间，零空间维数为一，可从中选出 $63$ 个独立比较。这两种计数对应于实验中实际登记的变量。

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
