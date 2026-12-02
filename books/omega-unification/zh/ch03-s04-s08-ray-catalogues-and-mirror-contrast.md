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

<a id="mirror-resonant-clock-inverse-pair-trace"></a>

**等钟共同延续之后，哪些零点探测器读数恰好保留输入的共轭类？** `MODEL` 在四顶点有理图上，给定已配准的单位旋子 $q=w+\boldsymbol v$ 以及延续控制 $C=c+\boldsymbol u$。用首个零点附近的有理调谐和交叉网格 $N=35$，根探测器的原始实读数为 $Y_C=\beta\operatorname{Re}(Cq)$，其中 $0.0798<\beta<0.0799$。这是该图已校准的标量响应。[正向三角及反向路径](https://github.com/the-omega-institute/trureturing-books/blob/d6f073486c8b5579a60c1b9c2db3288576d645b9/books/omega-unification/replay/rational-spin-shared-triangles.py) · [检测器标定与等钟输运](https://github.com/the-omega-institute/trureturing-books/blob/d6f073486c8b5579a60c1b9c2db3288576d645b9/books/omega-unification/zh/appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-equal-clock-trace-basis)

`ARGUED` 以已知概率选择已标定、等钟的延续，只保留原始读数的算术均值。写 $\mathbb EC=\bar c+\bar{\boldsymbol u}$，则总体读数为 $\beta(\bar c w-\bar{\boldsymbol u}\cdot\boldsymbol v)$。对全部单位旋子，此读数在每个输入共轭类上恒定，当且仅当 $\bar{\boldsymbol u}=0$。若平均虚部非零，取沿其正反方向的两个纯单位旋子，同属一个共轭类而读数不同。平均虚部为零时，若还满足 $\bar c\ne0$，一次总体均值就确定整类，因为 $2w$ 是 $\mathrm{SU}(2)$ 迹，$w$ 完全标记共轭类。若平均虚部与平均实部均为零，则总体读数恒为零。这里比较固定在仪器上的延续控制，对输入单独实施共轭。

把根、共享顶点、左尖、右尖依次标为 $0,1,2,3$。走六条边的路线 $0120310$，再测其原路反向 $0130210$。交换 $2,3$ 的反射将前一路线各边依次映到后一路线的对应边，保持实际长度与法线端点重叠。因此以相同实际恒速行进时，逐腿用时也相等。若正向三角的回返为 $L,R$，两种控制给出 $C=R^{-1}L$ 及 $C^{-1}=L^{-1}R$，实部同为 $L\cdot R=2009/2025$。对这两次报告取半和。两读数的半和等于 $\beta(2009/2025)w$；若各原始误差至多为 $\epsilon$，半和误差也至多为 $\epsilon$。在独立取得 $\widehat\beta$ 且 $|\widehat\beta-\beta|\le\eta<0.0798$ 时，按 $\widehat w=(Y_C+Y_{C^{-1}})/(2\widehat\beta\,(2009/2025))$ 估计，有
$$
 |\widehat w-w|\le\frac{2025\epsilon/2009+\eta}{0.0798-\eta}.
$$
若只辨 $q$ 的中心符号与 $-q$（二者先验已知且 $w\ne0$），正增益无需精确求值。$\epsilon<0.0798(2009/2025)|w|$ 保证读数半和的符号正确。对 $w=0$，$q$ 与 $-q$ 本身共轭，任何仅保留此共轭类的测量都给出同一结果。

<a id="mirror-resonant-clock-order-k-sign"></a>

**两条迹相同的实际路径，怎样用同钟控制读出它们相反的旋子分量？** `CERT` 在[四顶点图的正向三角](https://github.com/the-omega-institute/trureturing-books/blob/d6f073486c8b5579a60c1b9c2db3288576d645b9/books/omega-unification/replay/rational-spin-shared-triangles.py)上，取 $L=(403,40,-4,0)/405$，$R=(403,4,-40,0)/405$。右因子先作用。输入 $a=LR$ 和 $b=RL$ 共轭，标定标架下的 $k$ 分量分别为 $-1584/164025$ 与 $+1584/164025$。测试两种延续 $C=L^n R^n$、$D=R^n L^n$，$n$ 为正整数。每条延续都由 $2n$ 个正向三角组成，两种三角的边长及钟序逐腿相等。两读都取[同一调谐和根增益](#mirror-resonant-clock-inverse-pair-trace)，$Y_C=\beta\operatorname{Re}(Cq)$。

令 $\theta=\arccos(403/405)$。两单位轴的叉积是 $-(99/101)\boldsymbol k$。交换两块次序只改变乘积的 $k$ 分量，故对任何 $q$ 都有
$$
 \frac{Y_C-Y_D}{2}=\beta\,\kappa_n q_k,
 \qquad \kappa_n=\frac{99}{101}\sin^2(n\theta).
$$
对命题“输入是 $a$ 或 $b$”，两份有标号的原始报告在两种输入下逐项互换。各报告绝对误差至多为 $\epsilon$ 时，半差的符号能保证识别的充要条件是 $\epsilon<\beta\kappa_n(1584/164025)$。在等号处，取逐项平均即得两种输入都相容的记录。若抹掉两次控制的标签，只保留无序报告对，这两个输入即使在零误差下也无法区分。

取 $n=16$。由 $x_0=403/405,\ x_{j+1}=2x_j^2-1$ 精确算得 $\kappa_{16}=(99/101)(1-x_4^2)\in(0.97980,0.97982)$。已认证的 $\beta>0.0798$ 给出充分原始误差 $\epsilon<0.00075507$。与每种三角各走一圈的同类半差相比，检测余量扩大 $101.46$ 倍以上，每条延续由两个三角增加到三十二个。此读数给出所选标架的 $k$ 分量；两条输入的本征迹仍相同。

<a id="mirror-resonant-clock-shortest-positive-control"></a>

**达到指定原始噪声余量，最少需多少个正向三角？** `CERT` 用[次序探针](#mirror-resonant-clock-order-k-sign)的两个候选 $a=LR,b=RL$，设 $d=1584/164025$。每种控制 $C$ 只用正向 $L,R$，每次原始实读数的误差分别至多为 $\epsilon$。同长度的词逐腿物理等钟。两个无噪声读数的距离恰为 $2\beta d|C_k|$，因为 $a,b$ 只在 $k$ 坐标上不同。给定任意一组已标号控制，已知增益时其精确判别阈值为 $\epsilon<\beta d\max_C |C_k|$。在边界及其以上，逐项取两预测的中点就是共同记录。同样的中点可以逐问返回给自适应选择控制的实验。

对每个长度 $0\le n\le32$ 作了有限整数穷举。每个长度的最大 $|C_k|$ 都由两块词 $L^{\lfloor n/2\rfloor}R^{\lceil n/2\rceil}$ 达到。以下规则可复算这个有限证书。取整四元数生成元 $A=(403,40,-4,0),B=(403,4,-40,0)$，递推 $P_0=\{1\},\ P_{j+1}=\{pA,pB:p\in P_j\}$，每项保留四个整数。令 $m=\lfloor n/2\rfloor$，对每个后缀 $q=(w,x,y,z)\in P_{n-m}$ 取 $t=(z,y,-x,w)$，在 $P_m$ 上求最大的 $p\cdot t$。它正是未归一化乘积的 $k$ 坐标。逆序写字会只翻转 $k$ 坐标，因为 $k$ 反射是固定 $A,B$ 的反自同构，故求正的最大值即可。为加速，对前缀集逐次按坐标跨度最大的方向排序并从中间分半。设一簇的各坐标端点为 $l_j,u_j$，则 $\sum_j\max(t_j l_j,t_j u_j)$ 是整数上界。以两块词的绝对值为现有下界，只剪除上界不超过它的簇，其余簇分至八项以内逐点比较。最后除以 $405^n$。算法覆盖每一对前后缀，所有剪枝都用整数比较。

在 $n\le31$ 内最优值由 $15+16$ 个三角达到，在 $(0.97690995,0.97690996)$ 内。即使用增益上界 $\beta<0.0799$，可耐受的原始误差也小于 $0.00075379$。在 $n=32$，$16+16$ 个三角配上 $\beta>0.0798$ 给出大于 $0.00075507$ 的余量。因此对这个二选一实验，要保证处理所有 $\epsilon<0.00075507$ 的读数，按每次延续的最坏长度计，**32 个正向三角已经最短**。上述两块词的最优性只逐长度核验到 32；更长的预算及其他控制字母需要各自的分析。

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

<a id="mirror-quarter-class-coherent-query-count"></a>

**若测站以自旋门作用在探针上，要查询多少次才能分出一对已知候选？** `MODEL` 以标准二维酉表示编码两个无噪声单位四元数 $p,q$。已知这两个候选，给出其中一个的黑箱。全局符号不影响对应量子信道，取 $\delta=\arccos|\langle p,q\rangle|\in(0,\pi/2]$。两相对本征相位可取为 $\pm\delta$。允许相干探针、无噪声控制及末端联合测量。

`ARGUED` 最少需要 $N_*=\lceil\pi/(2\delta)\rceil$ 次查询来完美分辨。当 $N<N_*$ 时，等先验最小错误率为 $(1-\sin(N\delta))/2$。对任何单次输入，即使带辅助系统，两输出纯态夹角也至多为 $\delta$，因为相对门的期望是 $e^{i\delta},e^{-i\delta}$ 的凸组合，绝对值至少为 $\cos\delta$。把两种自适应电路逐次替换为对方的门，纯化测量并用射影角的三角不等式，最终夹角至多 $N\delta$。并行使用 $N$ 次时，可在全正与全负两个本征张量上各给一半概率，达到内积 $\cos(N\delta)$。阈值处 $\pi/2\le N_*\delta<\pi$（$\delta=\pi/2$ 时取单次）。两端本征相位的平均实部非正，而中间一对相位的平均实部非负：偶数次时可取零相位，奇数次时取 $\pm\delta$。适当加权可使内积为零。这给出可实施的并行测量。

对于[分母至多为 $B$ 的跨分支候选](#mirror-quarter-class-two-station-distance)，令 $O$ 为上限内最大奇数，$T$ 为上限内最大模四余二数。将任意测站换成对跖点保持分支和分母，故最小射影角为 $\delta_B=\arccos(1-1/(OT))$。于是在所有已校准的跨分支二选一问题中，最难一对的查询数为 $\lceil\pi/(2\delta_B)\rceil\sim\pi B/(2\sqrt2)$。例 $B=14$ 时，$\cos\delta_B=181/182$，15 次相干调用可完美分开。若另行限制每次制备独立的最优单次纯探针，$N$ 个输出的内积为 $(181/182)^N$。即使保留末端联合测量，也需要 151 次才能把等先验错误率降至 $5\%$。这些次数适用于已知两候选的实验。

<a id="mirror-quarter-hopf-axis-parity"></a>

**丢弃旋子的纤维相位，只留下它把 $i$ 送往的方向，还能读出正交分支吗？** `ARGUED` 对有符号有理单位四元数 $q$ 读 $v=q i\bar q$。将纯单位 $v=(A i+B j+C k)/D$ 约到最小正公分母。$D$ 必为奇数，$A,B,C$ 中恰有一个奇数：三个平方模四的和不能在有奇项时为零，而范数一又迫使它们中恰一项为奇。在 $i,j,k$ 三个位置出现奇数，分别对应 $q$ 属于[三个正交分支](#mirror-rational-quarter-components)中的 $K,HK,H^2K$。对于 $q\in K$，模二约化后 $q$ 是四个坐标单位之一，其共轭作用固定 $i\bmod2$。再左乘 $H=(1+i+j+k)/2$ 使输出虚坐标循环 $i\to j\to k\to i$。将方向整体取负保持这一判别。这是对精确有理坐标的读数。

哪些方向确实能由这样的旋子产生？写 $v=x i+y j+z k$。若 $v\ne-i$，令 $g=(1-v i)/2$，则 $g i=v g$，$N(g)=(1+x)/2$。所有非零有理解 $q i=vq$ 恰为 $g c$，其中 $c$ 是交换 $i$ 的非零有理复数。范数一的解存在，当且仅当 $(1+x)/2$ 是两个有理平方的和，因为高斯有理数的范数在取逆下封闭。正有理数满足此条件，当且仅当每个模四余三素数的赋值都是偶数；清分母再用整数的两平方和分类即可。$v=-i$ 时直接取 $q=j$。例如 $v=(i+2j+2k)/3$ 是有理单位方向，但 $(1+x)/2=2/3$ 在素数三处的赋值为奇数，从 $i$ 出发没有有理单位提升。[冻结的两平方和分类](lean:D5/S3/PrimeForms/SumTwoSquaresClassification.eq_sq_add_sq_iff_even_factorization)

<a id="mirror-quarter-hopf-dark-zero-budget"></a>

**要做多少次暗端口试验，才能分辨霍普夫轴的小偏转？** `MODEL` 取参考旋量 $1$ 和另一制备 $q=(D-1+b i+j+k)/D$，其中 $b$ 为正奇数，$D=(b^2+3)/2$。其范数为一。沿 $i$ 测量布洛赫方向为 $v=q i\bar q$ 的量子位，暗端口概率为 $u=(1-v\cdot i)/2=2/D^2$。另一台仪器接受单独标定的延迟输入，参考制备取零，另一制备取 $u$。每轮独立试验都从指定的宽度一泊松零点谱重抽一个有符号纵坐标。以 $F$ 记其余弦均值，暗端口概率为 $P=(1-F(u))/2$。两种实验的理想参考都只会出亮。两种制备等先验时，只要出现一次暗结果，最优判别便选另一制备。若其暗概率为 $p>0$，固定做 $m$ 轮的平均误判率为 $(1-p)^m/2$。[单轴观测](#mirror-quarter-hopf-axis-parity)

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
格林核对 $f$ 的积分因此介于 $-1.84J$ 与 $-1.72J$ 之间，$J$ 为该核对常数一的积分。代入得两行完整谱暗概率依次落在 $(0.1755479,0.1775390)$ 和 $(0.00009047057,0.00009114311)$ 内。用概率区间的原精度计算 $\lceil\log10/[-\log(1-p)]\rceil$，再舍入展示的概率端点。[格林核与端点标定](#mirror-hurwitz-pell-full-spectrum-sample-bracket)

`ARGUED` 固定探测器仅凭一份未知输出量子位，能取得这样的增益吗？令 $E$ 为暗结果的效应算子，$\lvert+i\rangle$ 为亮参考态。参考态的暗概率为零，由正性得 $E\lvert+i\rangle=0$。再由 $0\le E\le I$ 得 $E\le I-\lvert+i\rangle\langle+i\rvert$。故这一量子位上的最大暗概率恰为 $u$，沿轴直接测量即达此界。$D=14$ 时，同一损失 $1/98$ 对应的完整谱暗概率超过 $0.175$。其轮数预算以制备端另行提供延迟为条件。

<a id="mirror-quarter-hopf-fixed-resolution"></a>

**参考旋子固定为 $1$，只读一根霍普夫轴需要多精细的角度分辨率？** `ARGUED` 比较 $i$ 与 $q i\bar q$ 所在的无向直线，其中 $q=(a+bi+cj+fk)/D$ 属于另外任一正交分支，约分分母 $D\le B$，$B\ge2$。四个分子都是奇数。记两条无向直线的较小夹角为 $\theta\in[0,\pi/2]$，则
$$
\sin^2(\theta/2)=\frac{\min(a^2+b^2,c^2+f^2)}{D^2}.
$$
这是因为两条定向单位向量的内积为 $(a^2+b^2-c^2-f^2)/D^2$。最小值的分子可能为二，下一种可能至少为十。

设 $D_*$ 为上限内满足 $D\equiv2\bmod4$ 且 $D^2-2$ 可写成两个整数平方和的最大 $D$。则最小夹角恰为 $2\arcsin(\sqrt2/D_*)$。用 $D^2-2=a^2+b^2$ 的表示并令 $c=f=1$，即有原始解，且共轭给出另一个分支。这一选择优于所有分子至少为十的候选，证明如下。取 $F_t=2(t^2+t+1)$、$t\ge0$ 整数，则 $(F_t-1)^2+(2t+1)^2+2=F_t^2$。若 $T$ 是上限内最大模四余二数，选 $F_t\le T<F_{t+1}$，便有 $T\le F_t+4t\le5F_t/3$。所以 $10/T^2>2/F_t^2$。最优点必取分子二，继而由 $D_*$ 达到。[可达分支与两平方和检验](#mirror-quarter-hopf-axis-parity)

因 $F_{t+1}-F_t=O(\sqrt{F_t})$，这一最小角距为 $\sqrt8/B+O(B^{-3/2})$。作为同一标定的参照，[完整旋子的角距](#mirror-quarter-class-finite-resolution)具有 $B^{-1/2}$ 的尺度。两种读数都能精确指认分支，但只取一根轴会使不同分支在实角度上更接近。

<a id="mirror-quarter-hopf-two-station-resolution"></a>

**两端测站都可以移动时，单轴读数会把两个不同分支拉得多近？** `ARGUED` 在[单轴夹角公式](#mirror-quarter-hopf-fixed-resolution)中以相对旋子 $r=\bar p q=(a+bi+cj+fk)/m$ 代替 $q$。若两端分母的奇数部分为 $d,e$，则 $m\mid M=2de$。四个分子均为奇数，故两条无向轴的最短弦长至少为 $\sqrt8/M$。在两端分母均至多为 $B$ 的条件下，$C_0$ 与任一非平凡类间的最小轴夹角为 $(\sqrt8+o(1))/B^2$，两个非平凡类间则为 $(2\sqrt8+o(1))/B^2$。

为达到首项，取 $b^2+3=4de$，则 $r=(M-1+bi+j+k)/M$ 的范数为一，夹角为 $2\arcsin(\sqrt2/M)$。其实部具有全分母 $M$，故[Hurwitz 整环的因子分解构造](#mirror-quarter-class-two-station-distance)可将它分配到指定的两端高度；共轭可交换非平凡的相对分支。两个非平凡类的情形取 $d=n^2+n+1,\ e=n^2-n+1,\ b=2n^2+1$。选最大的 $n$ 使 $2d\le B$，则两端高度均为 $B-O(\sqrt B)$，得到 $M\sim B^2/2$。

在一端分母为奇数的情形，取 $u^2-2v^2=-1$ 的正奇数解，使 $v$ 与 $B^{1/6}$ 同阶。这可从 $(1,1)$ 用递推 $(u,v)\mapsto(3u+4v,2u+3v)$ 完成。因 $u,v$ 互素，$xv-yu=2$ 有奇数解，保持奇性的步幅为 $(2u,2v)$。令
$$
d=(x^2+3u^2)/4,\qquad e=(y^2+3v^2)/4,\qquad b=(xy+3uv)/2 .
$$
它们满足 $4de-b^2=3$，$d,e$ 均为奇数。沿此等差数列取最大正 $x$，使 $d,2e$ 都不超过 $B$。由 $y=(vx-2)/u$ 及 $u^2=2v^2-1$，两高度的差为 $O(B/v^2+\sqrt B/v+1)$。每次推进两高度的改变量均为 $O(v\sqrt B)$，所以两个高度都为 $B-O(B^{2/3})$。这给 $M\sim B^2$。最后用小角弦长与角度之比趋于一即得两种常数。例如 $p=(6-2j+3k)/7,\ q=(5+i-j+3k)/6$ 给出 $r=(41+9i+j+k)/42$，其定向轴内积已达 $440/441$。

<a id="mirror-quarter-three-label-universal-probe"></a>

**只知道一个自旋门的分母上限，不预先给出两个候选，怎样读出它属于哪个正交分支？** `MODEL` 黑箱提供同一个无噪声 $SU(2)$ 门，单位四元数分母不超过 $B\ge2$。给定 $B$ 可以枚举有限目录，符号相反的两站同属一类。[不同分支的最小射影角](#mirror-quarter-class-coherent-query-count)记为 $\delta_B$。先估计门的方向，再输出距估计值最近的目录测站的类别。若角误差小于 $r=\delta_B/2$，返回的类别必正确。

`ARGUED` 每轮并行调用 $2m$ 次，使所有整数自旋 $j=0,\ldots,m$ 都可用。在每个自旋空间取一份不可约表示及同维辅助空间，令 $d_j=2j+1$、$\Phi_j$ 为两者上的归一化最大纠缠态。输入各 $\Phi_j$ 的等幅相干叠加。用 Haar 概率测度在 $SU(2)$ 上作协变读出，其种子向量为 $\sum_j d_j\Phi_j$。群平均消去不同自旋之间的交叉项，并在每个自旋与辅助空间之积上给出单位算子，故这是一项归一化测量。由表示特征标，估计值相对于真门的密度为 $|\sum_{j=0}^m\chi_j(\theta)|^2/(m+1)$，其中 $\chi_j(\theta)=\sin((2j+1)\theta)/\sin\theta$。Haar 径向密度为 $2\sin^2\theta/\pi$。折叠到射影角 $\delta=\min(\theta,\pi-\theta)$，利用奇数频率正弦和可得精确密度
$$
\frac{4\sin^4((m+1)\delta)}{\pi(m+1)\sin^2\delta},\qquad 0<\delta<\pi/2 .
$$
所以 $\Pr(\delta\ge r)\le4\cot r/[\pi(m+1)]$，对所有未知输入成立。选 $m+1\ge16\cot r/\pi$ 可令每轮误判概率至多 $1/4$。独立重复 $K$ 轮并取多数，误判概率至多 $e^{-K/8}$。固定目标误差 $0<\varepsilon<1/2$，查询数上界随 $B$ 线性增长；允许变化的误差时，上界为 $O(B\log(1/\varepsilon))$。反过来，三类判别必须也能区分目录中最近的跨类已知二选一，自适应查询角界给出固定误差下 $\Omega(B)$ 的下界。这里计数的是门的调用，目录枚举和协变读出的实现属于另一项资源。

<a id="mirror-quarter-hopf-rational-orbits"></a>

**改变仪器的起始方向，哪些有理切片可以由同一个旋子相连？** `ARGUED` 对有理纯单位 $w\ne-i$ 定义 $g_w=(1-wi)/2$、$\sigma(w)=N(g_w)=(1+w_i)/2$；取 $g_{-i}=j$、$\sigma(-i)=1$。这里 $N$ 为四坐标的平方和。用 $L(w)$ 记录 $\sigma(w)$ 在模四余三的素数上赋值为奇数的那些素数。给定起始轴 $n$ 和读出轴 $v$，有理单位 $q$ 使 $q n\bar q=v$ 的充要条件就是 $L(n)=L(v)$。事实上 $g_w i=w g_w$，故所有非零有理输运元都是 $g_v z g_n^{-1}$，其中 $z\in\mathbb Q(i)^\times$。将其范数取为一，等价于 $\sigma(n)/\sigma(v)$ 是高斯有理数的范数。这正是[两平方和判据](#mirror-quarter-hopf-axis-parity)。在输运存在时，两读数的奇坐标位置之差按模三给出 $q$ 的分支。每个素数标签的轨道都含有三种奇坐标位置，因为 $H$ 会循环坐标。

所有由模四余三素数组成的有限集合都能出现。令 $M$ 为所选素数的乘积，由四有理平方和表示取有理四元数 $a$ 满足 $N(a)=M$。则 $w=a i a^{-1}$ 是有理纯单位，且 $g_w^{-1}a$ 交换 $i$，从而 $\sigma(w)$ 和 $M$ 相差一个高斯有理范数因子。例如 $(i+2j+2k)/3$ 和 $(-i+2j+2k)/3$ 均有标签 $\{3\}$，有理单位 $(2+j+2k)/3$ 将前者送至后者。[冻结的四有理平方和表示](lean:D5/S3/Quantum/Entanglement/Marginals/RationalQubitMixedEndpoint.four_rational_squares)

若要同时匹配两对非平行输入与输出 $(n_1,v_1),(n_2,v_2)$，还须检验一个平方条件。先核对两对轴的格拉姆矩阵相同，再解有理线性方程 $a n_r=v_r a$，$r=1,2$。格拉姆条件确定一个保定向的实转动，故有非零实解；两个非平行虚四元数的公共交换元只有实标量，解空间维数为一。有理行消元给出非零有理生成元 $a$。共同单位提升存在，当且仅当 $N(a)$ 是有理平方；存在时为 $\pm a/\sqrt{N(a)}$。取 $i\mapsto i$ 和 $j\mapsto(-3j+4k)/5$，两项各自可制备，格拉姆矩阵及奇位置移位也一致。共同生成元却是 $1+2i$，范数为五，故两次读数不能来自同一个有理单位旋子。

<a id="mirror-quarter-hopf-two-input-risk"></a>

**只有独立制备的自旋态可读时，增加一根正交输入轴能节省多少次重复？** `MODEL` 已知两个跨分支候选 $p,q$，等先验。一次使用把指定输入方向的正自旋态送给未知门，保留输出，可在末端联合测量。设相对旋子 $r=(a+bi+cj+fk)/m$ 已约分。输入 $+i$ 时两纯输出的平方重叠为 $F_i=1-(c^2+f^2)/m^2$。输入 $+j$ 时为 $F_j=1-(b^2+f^2)/m^2$。给定 $N$ 个独立的同样探测单元，若单元平方重叠为 $F$，等先验最优错误率为 $(1-\sqrt{1-F^N})/2$。

`ARGUED` 只输入 $+i$ 时，最难一对在高度上限 $B$ 下需要 $\Theta(B^4)$ 份输出才能达到固定的错误率 $0<\varepsilon<1/2$。这是因为[双端单轴构造](#mirror-quarter-hopf-two-station-resolution)使 $1-F_i$ 达到 $B^{-4}$ 量级，而所有跨分支候选均有 $c^2+f^2\ge2$、$m\le B^2$。改用每轮独立制备 $+i,+j$ 各一份，单元平方重叠为 $F_iF_j$。由于 $|a|\le m-1$，
$$
1-F_iF_j\ \ge\ \tfrac12[(1-F_i)+(1-F_j)]
\ \ge\ \frac{b^2+c^2+f^2}{2m^2}
\ \ge\ \frac{2m-1}{2m^2}.
$$
所以 $O(B^2)$ 轮足够。反向取[完整旋子距离的达界对](#mirror-quarter-class-two-station-distance)，其 $a=m-1$ 且 $m$ 与 $B^2$ 同阶。对这对候选，$1-F_iF_j\le(1-F_i)+(1-F_j)\le2(2m-1)/m^2$。故两轴所需轮数确为 $\Theta(B^2)$，每轮含两次调用。两项结论都保留了指定输入方向上的单次制备限制。

<a id="mirror-quarter-hopf-spectrum-band"></a>

**把细小的霍普夫轴读数差编码为延迟后，零点钟需要多宽的谱带才能辨认它？** `MODEL` 固定零假阳性的两种已知制备。对[可动测站的单轴例子](#mirror-quarter-hopf-two-station-resolution)，令 $u$ 为正自旋参考端口的失配概率。直接沿参考轴测量时，暗概率为 $u$。另一个实验在制备端把该损失独立地标定为延迟 $u$，用[中心配对零点钟](#mirror-quarter-zero-clock-frequent-observation)照射平衡干涉端口。相对于零延迟，暗概率为 $p(u)=[1-F(u)]/2$。每轮重抽零点，零延迟端口理想消光。等先验时 $N$ 轮的最优错误率为 $(1-p)^N/2$。

`ARGUED` 完整谱下 $p(u)\sim u\log(1/u)/(4Z)$，其中 $Z=\sum_{\gamma>0}2/(1+\gamma^2)$ 按重数计。固定非空有限目录、且在目录内重新归一，则 $p_H(u)\sim u^2\mathbb E_H\gamma^2/4$。两端可动时可取 $u$ 与 $B^{-4}$ 同阶；在这族制备上，达到固定错误率的轮数在完整谱下为 $\Theta(B^4/\log B)$，在固定目录下为 $\Theta(B^8)$，直接测轴则为 $\Theta(B^4)$。

将截止高度也随 $u\downarrow0$ 增大。若 $Hu\to0$，余弦展开在目录内一致，$\mathbb E_H\gamma^2\sim H\log H/(\pi Z)$ 给出 $p_H(u)/u\sim uH\log H/(4\pi Z)$。故 $uH\log H\to v$ 时比值趋于 $v/(4\pi Z)$。若 $Hu$ 趋于正数或无穷，取 $0<\alpha<\liminf Hu$ 并只计 $\alpha/(2u)<\gamma<\alpha/u$ 的项，令 $\alpha<1$。此区间零点数与 $\log(1/u)/u$ 同阶，每项质量与 $u^2$ 同阶，且 $1-\cos(u\gamma)$ 有正下界。因此 $p_H(u)/u$ 趋于无穷。比较的是两个已规定输入资源的实验：零点钟的延迟必须由制备端提供，直接测轴只接收自旋输出。

<a id="mirror-quarter-hopf-fixed-copy-instrument"></a>

**能否只用自旋输出模拟[零点钟暗端口](#mirror-quarter-hopf-dark-zero-budget)，不另外输入延迟？** `MODEL` 给仪器 $m$ 份相同的纯自旋态，$u$ 是它与亮参考态的平方重叠损失。要求在参考态上零误报，且响应不依赖绕参考轴的方位。若只校准一个已知备择 $u>0$，暗概率的最大值是 $1-(1-u)^m$：暗效应在全亮参考张量上为零，故至多是其正交补投影，而该投影可直接达到上界。对 $0<u<1$，模拟指定概率 $0<p(u)<1$ 的最少份数是 $\lceil\log(1-p(u))/\log(1-u)\rceil$；达到上界后按已标定概率随机保留点击即可。完整零点钟的短时式给出 $m\sim\log(1/u)/(4Z)$。

`ARGUED` 若要求同一仪器对未知 $u$ 工作，对参考轴方位取平均后，任意暗效应在对称子空间的激发数基底上对角化。因此可实现的响应恰是
$$
h(u)=\sum_{k=0}^m e_k{m\choose k}u^k(1-u)^{m-k},\quad
0\le e_k\le1,\quad e_0=0.
$$
反过来，测量激发数 $k$ 后以概率 $e_k$ 触发暗端口就得到该式。固定 $m$ 的 $h(u)/u$ 在零点附近有界，完整零点钟的 $p(u)/u$ 却随 $\log(1/u)$ 增长。因此任何固定份数都无法在趋零的一串正损失上精确复现该响应。

对于已知的有限目录 $u_1,\dots,u_r\in(0,1)$，情形不同。假定互异项目的目标值 $p_j$ 都在 $(0,1)$。令 $\Delta$ 为 $\{0,1,u_1,\dots,u_r\}$ 的最小间距，$s=\min_j\min(p_j,1-p_j)$。若 $m\ge(2/\Delta^2)\log(4/s)$，可用同一仪器逐项精确匹配。取互不相交的计数区间 $|k/m-u_j|<\Delta/2$，记 $A_{ij}$ 为真实值 $u_i$ 时落入区间 $j$ 的二项概率。Hoeffding 界给 $1-A_{ii}\le\eta=2e^{-m\Delta^2/2}\le s/2$，故 $\|I-A\|_\infty\le2\eta$。在区间外令暗概率为零，区间内令其为 $c_j$。解 $Ac=p$，则 $\|c-p\|_\infty\le\eta/(1-2\eta)\le s$，所有 $c_j$ 均在 $[0,1]$。这样可同时判读所有目录项并保持参考态零误报。

<a id="mirror-quarter-equal-clock-onboard-turn"></a>

**一次正交与两次正交可以同地、同时、等钟重逢。再给双方同一条行进指令，会走到哪里？** `MODEL` 取静态乘积时空 $dt^2-R^2ds^2_{S^3}$，$c=1$、$R=2/\pi$，所以每条大圆的四分之一弧长为一。沿用[两条路线的等钟标定](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes)，从 $1$ 前往 $i$。直接路线先静止 $9/4$，再以速率 $12/13$ 走一段。折线经 $j$，以速率 $3/5$ 走两段，允许在转角瞬时换向。双方都在实验室时刻 $10/3$ 抵达。直接钟记录 $9/4+(13/12)(5/13)=8/3$，折线钟记录 $(10/3)(4/5)=8/3$。这些等式规定了速率与等待时间。

`ARGUED` 先用随空间 Levi-Civita 连接平行输运的有向指针。沿一段正交弧 $x\to y$，初始切向 $y$ 变为 $-x$，与 $x,y$ 都垂直的方向保持固定。若初始指针是 $j$，直接路线把它送为 $j$；折线第一段把它送为 $-1$，第二段仍为 $-1$。令双方从重逢点 $i$ 出发，沿各自指针走相同圆心角 $\theta$。两个末端是
$$
x_{\rm direct}=i\cos\theta+j\sin\theta,\qquad
x_{\rm via}=i\cos\theta-1\sin\theta .
$$
再走一个象限，双方分别到 $j$ 和 $-1$，其方向点的内积为零。若由外部标架直接指向同一目标 $j$，两者都到 $j$。指令所用的参照系是这里可检验的差别。

任意单位初始指针 $a i+b j+d k$ 在两条路线后分别为 $-a+bj+dk$ 和 $-b-aj+dk$，二者内积恰为 $d^2$。同样续行后，两末端内积为 $\cos^2\theta+d^2\sin^2\theta$。当 $\sin\theta=0$ 时，一切指针都给出相同位置。其余角度恰有 $+k,-k$ 两个有向指针给出相同位置。沿 $j$ 的指针给出上面的直角结果。这里计算的是圆球的平行输运。两路的几何末端不同时，要复现两个末端，确定性控制器就必须能区分在 $i$ 的两个状态，例如读取随身指针或一位路线记录。固定的原生门字以 $i$ 为输入时，只给出一个带符号的输出。初始指针为 $j$ 且续行一个象限时，直达分支选用原生地址 $65$，折行分支选用地址 $10$，即可分别复现带符号的末端 $j$ 与 $-1$。从 $i$ 出发，原生门字的末端限于 24 个带符号的 Hurwitz 单位。连续圆弧及其计时由几何模型给出。

<a id="mirror-quarter-rest-to-rest-gyro"></a>

**允许每次转弯前停稳，两只等时重逢的真实陀螺还会指向不同方向吗？** `MODEL` 沿用[一段与两段的比较](#mirror-quarter-equal-clock-onboard-turn)，让质点沿无挠矩导轨作纵向加速，弧间换向时速度为零。在静态时空中，$e_0$ 为静止观察者的单位时间向量，$e$ 为按空间弧长归一的大圆切向。以快度 $\eta$ 表示四速度，则
$$
U=\cosh\eta\,e_0+\sinh\eta\,e,\qquad
E=\sinh\eta\,e_0+\cosh\eta\,e.
$$
由于 $e$ 沿大圆平行，$\nabla_U U=\dot\eta E$、$\nabla_U E=\dot\eta U$，导数取固有时。垂直于该弧的空间平行轴沿途也为 Fermi–Walker 输运轴。每段起讫均静止时，纵轴 $E$ 在两端都回到相应的空间切向。因此一段的自由陀螺在起讫静止标架之间实现空间平行输运。在静止点换轨且不给陀螺施加冲量矩，可以逐段拼接这个结论。

`ARGUED` 有一个有限推力的等钟时程。对每条单位弧，先以恒定固有加速度 $a$ 加速至快度 $\eta>0$，再以相同大小减速至静止。取 $a=2(\cosh\eta-1)$ 便使路程为一。实验室用时为 $\coth(\eta/2)$，固有时为 $2\eta/a$，两者之差为
$$
d(\eta)=\frac{\sinh\eta-\eta}{\cosh\eta-1}.
$$
此函数严格递增，因为其导数的符号与 $\eta-2\tanh(\eta/2)>0$ 相同。折线的两段均取 $\eta=\log2$，每段用三个实验室时间单位，$a=1/2$。直接路线选唯一满足 $d(\eta_*)=2d(\log2)$ 的快度。它在 $\log4$ 与 $\log5$ 之间，运动时间小于 $5/3$，其余时间静止等待。两钟在 $T=6$ 时均读出 $8\log2$，沿途固有加速度大小均小于 $16/5$，速度连续。加速度允许分段跳变。初始轴 $j$ 到达 $i$ 时仍分别为 $j$ 与 $-1$，两者可在共同静止标架内直接比较。

<a id="mirror-quarter-equal-clock-thrust-threshold"></a>

**若两条路线遵守同一推力上限，等固有时重逢最早能发生在什么时候？** `MODEL` 在[逐段静止进出的大圆实验](#mirror-quarter-rest-to-rest-gyro)中，限制固有加速度大小至多 $A>0$，每段向前走一单位长度，允许静止等待。令 $b=1+4/A,\ w_A=1/\sqrt b$。以 $0<w\le w_A$ 表示巡航快度的半角双曲正切。先以 $A$ 加速、再巡航、最后以 $A$ 减速的单段时长及钟损失分别为
$$
t(w)=\tfrac12(w^{-1}+bw),\qquad L(w)=bw-(b-1)\operatorname{atanh}w.
$$
写 $D=L(w_A)$，定义 $w_*$ 为 $(0,w_A)$ 中满足 $L(w_*)=D/2$ 的唯一解。最早的等钟重逢时刻为 $T_*=w_*^{-1}+bw_*$。例如 $A=1/2$ 时，两段都以最快方式走完需时 $6$；要与单段路线上的钟读数一致，至少需时约 $9.52780$。

`ARGUED` 在长一的弧上用弧长 $x$ 参数化。快度 $\eta$ 满足 $|d\cosh\eta/dx|\le A$，两端静止给出 $\cosh\eta(x)\le1+A\min(x,1-x)$。沿此包络行驶使运动时间最短、钟损失最大，所得分别为 $\sqrt b$ 和 $D$。为求给定时长下的最小损失，置 $g=1/v$。运动时长为 $\int g\,dx$，钟损失为 $\int h(g)\,dx$，其中 $h(g)=g-\sqrt{g^2-1}$ 严格凸且递减。给定正乘子 $\lambda$，逐点最小化 $h(g)+\lambda g$，解为包络所需的 $1/v$ 与常值 $1/v_{\rm cruise}$ 两者之大。各段取同一乘子，使全部运动时间用尽，即得全局最小损失。对巡航快度 $\eta$，两加速段总长度为 $2(\cosh\eta-1)/A$，实验室时间为 $2\sinh\eta/A$，固有时为 $2\eta/A$；加上余下的巡航距离得到上式。

给定总时长 $T\ge n\sqrt b$，$n$ 段的最小损失是 $nL(w)$，其中 $t(w)=T/n$。最大值为 $nD$。连续调高 $w$ 至 $w_A$，把节省的时间用于静止，即达到中间所有损失。两段路线的最小损失从 $2D$ 严格降至零，首次与单段损失区间相交时恰为 $D$。在阈值处，单段采用最大损失并等待，两段采用相同的最小损失巡航。此后给两条路线增加相同的等待即可。

<a id="mirror-quarter-signed-midpoint-and-two-probes"></a>

**若中途经过的点未知，能从两条等钟路线的续行位置把它找回来吗？** `MODEL` 在[等钟标定](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes)中，以 $m=bj+ck$ 代替中途点 $j$，其中 $b^2+c^2=1$。初始指针取 $+i$，双方从 $i$ 沿随身指针续行一个象限。直接路线到 $-1$，折线到 $-m$。因为 $i$ 在第一段 $1\to m$ 恒定，在第二段 $m\to i$ 从初始切向 $i$ 转为 $-m$，读取折线的有向末端就恢复了 $b,c$ 的符号。

`ARGUED` 若装置只读两末端的内积，令 $n=i\times m=bk-cj$，取初始单位指针 $a$。相对输运绕 $n$ 旋转一个直角，因此续行角 $\theta$ 给出
$$
D_a=\cos^2\theta+\sin^2\theta\,(a\cdot n)^2 .
$$
任意次数的这种读数对 $m,-m$ 都相同。已知 $j,k$ 平面的标架时，只需两支平面内的探针即可恢复无向直线。写 $n=j\cos\phi+k\sin\phi$，取 $\sin\theta\ne0$，令 $u_a=2(D_a-\cos^2\theta)/\sin^2\theta-1$。对 $a=j$ 与 $q=(3j+4k)/5$ 有
$$
\cos(2\phi)=u_j,\qquad \sin(2\phi)=(25u_q+7u_j)/24 .
$$
单支探针有镜面对称歧义；再加一支与它垂直的探针仍只得到同一倍角余弦的相反数。上述有理探针测到了第二个独立分量。

- <a id="mirror-reunion-study-station-spectrum"></a> [三站钟率的标定与谱漂移](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-field-three-station-rate-inversion)
- <a id="mirror-reunion-study-tidal-shear"></a> [沿途静止钟率与潮汐剪切](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-field-clock-rate-and-curvature)
- <a id="mirror-reunion-study-orthogonal-readouts"></a> [正交孔径、回返与输运方向](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-field-accelerometers-and-aperture)
- <a id="mirror-reunion-study-coherent-winding"></a> [中点相干振幅与绕数](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-midpoint-direction-and-winding)
- <a id="mirror-reunion-study-parity-loss"></a> [谱奇偶、模式漏失与有限次观测](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-midpoint-zero-clock-spectrum)
- <a id="mirror-reunion-study-prime-responses"></a> [圆周和四个方向上的素数幂信号](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-midpoint-window-and-sampling)

<a id="mirror-quarter-midpoint-three-first-arrivals"></a>

**观察者只接收闪光，能读出折线经过了赤道的哪一侧吗？** `MODEL` 在静态圆球乘积时空中，半径为 $R$，取 $c=1$。折线的中点为 $m=bj+ck$。携初始指针 $+i$，在重逢点 $i$ 沿随身方向续行已知角 $0<\theta\le\pi/2$，在 $x=i\cos\theta-m\sin\theta$ 发出一次闪光。接收站位于 $j,-j,k$，共享时钟零点，发射时刻未知。最早光信号走最短大圆弧。令 $s=\sin\theta$，$t_0$ 为发射时刻加 $R\pi/2$，则三个首达时刻分别为
$$
t_j=t_0+R\arcsin(bs),\quad t_{-j}=t_0-R\arcsin(bs),\quad t_k=t_0+R\arcsin(cs).
$$
从前两站的平均值读出 $t_0$。于是 $b=\sin((t_j-t_0)/R)/s$，$c=\sin((t_k-t_0)/R)/s$。同一次闪光就确定有向中点。

`ARGUED` 对整个实赤道圆，未知公共时移使两座固定接收站只留下一个连续的到时差 $D(m)$。函数 $D(m)-D(-m)$ 在半圈后变号，故至少一对对径点无法区分。上述三站达到了最少站数。若每个时间戳的绝对误差至多 $\eta$，两个扣除基准后的时间误差 $u,v$ 满足 $|u|\le\eta,\ |u|+|v|\le2\eta$，因为前两站的半差绝对值与半和绝对值之和至多 $\eta$。正弦函数为 $1$-Lipschitz，故原始重建在 $(b,c)$ 平面的欧氏误差至多 $2\eta/(R\sin\theta)$。续行角趋于零时，同一时间分辨率对应更大的方向误差。

<a id="mirror-quarter-receiver-first-prime"></a>

**两只钟同读之后，怎样把一个可测的路线差接到素数谱上？** `MODEL` 仍取 $R=2/\pi$。从 $i$ 沿两条路线带来的 $j,-1$ 指针各走同一角 $\theta\in[0,\pi/2]$，两端在同一实验室时刻发光。静止于 $j$ 的接收站与两个光源的圆心角分别为 $\pi/2-\theta$ 和 $\pi/2$，测得首达时差 $\delta=R\theta$。保存两个时间戳，再用共用相位参考制备两个等幅、同时到达合束器的相干通道。把两时间戳之差按单位增益转成相位差 $\Gamma\delta$。这是由读出装置施加的耦合。

`ARGUED` 用书中[经典临界线声明](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)给出的有符号零点纵坐标 $\gamma$。每次独立抽取一个 $\Gamma$，两通道共用此次抽样。按重数给每个条目概率 $1/[Z(1+\gamma^2)]$，$Z=\sum_\gamma(1+\gamma^2)^{-1}$。写 $F(u)=\mathbb E\cos(\Gamma u)$，则平衡合束器的暗端概率为 $P(\theta)=(1-F(R\theta))/2$。[显式公式的斜率跳跃](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)给出 $F'(\log m+)-F'(\log m-)=\Lambda(m)/(Z\sqrt m)$。扫描覆盖 $0\le R\theta\le1$，而 $\log2<1<\log3$，故内部只有一处素数幂折点：
$$
\theta_0=\tfrac{\pi}{2}\log2,\qquad P'(\theta_0+)-P'(\theta_0-)=-\frac{R\log 2}{2Z\sqrt2}.
$$
任意有限零点表产生光滑的余弦和。观测到有限差分时，要判定折点还需给出尾项与测量误差界。

<a id="mirror-arc-same-path-memory-different-clocks"></a>

**同一赤道展度、同一记忆标记、同一条纹，是否固定了运动钟走过的时间？** `MODEL` 在平直实验室中，从同一事件同时发出两只钟，让它们沿互为镜像的路线运动，在实验室时间 $T/2$ 到达坐标 $\pm d$，其中 $d=(3/5)cT/2$，再于 $T$ 返回原点。考虑两种速度安排。第一种在前半程以 $3c/5$ 匀速向外，后半程原路返回。第二种在前半程用 $7/8$ 的时间以 $4c/5$ 向外，再用 $1/8$ 的时间以相同速率向内，后半程按相反顺序折返。两者都满足中点条件，因为 $(7/8-1/8)(4/5)=3/5$。允许理想瞬时换向。每种安排内两只钟读数相等。用始终留在实验室的钟作参考，第一种的固有时为 $4T/5$，第二种为 $3T/5$。

`ARGUED` 单独用两路相干制备读取记忆。在两种速度安排中都指定等幅和纯标记 $d_0=(1,0)$、$d_1=(3/5,4/5)$，匹配其他自由度并扫描已标定的相对相位 $\phi$。平衡合束的亮端概率都是 $(1+(3/5)\cos\phi)/2$。若对每一轮的两路取相同先验，只读标记，最佳识路成功率为 $(1+\sqrt{1-|\langle d_0,d_1\rangle|^2})/2=9/10$。每种安排内与固有时成比例的共同相位在两路相减时消失。实验室比钟能读出两种安排相差的 $T/5$；条纹与这对标记给出同样的统计。这里的钟、路线标记和末端合束是三个独立指定的观测步骤。

<a id="mirror-arc-regional-clocks-radar-and-volume"></a>

**三座球壳站的静止钟与往返光时都吻合，壳内的空间体积也相同吗？** `MODEL` 在 $1\le r\le3$ 上取静态度规 $N(r)^2dt^2-A(r)^2dr^2-r^2d\Omega^2$，令 $c=N(1)=1$。球面积 $4\pi r^2$ 标定站的位置。固定与静止观察者正交的切片，其壳层体积是 $V=4\pi\int_1^3 A r^2\,dr$。源站 $r=1$ 的钟测得径向反射的往返时间 $T(r)=2\int_1^r A/N\,dr$。这是纯运动学比较；未指定应力能量或引力场方程。

`ARGUED` 写 $p=(r-1)(r-2)(r-3)$，$P=p^2$，$W=1+P'/8$。令 $u=r-2$，则 $p=u^3-u$，故此壳层上 $|p|\le1$、$|p'|\le2$、$W\ge1/2$。比较 $(N,A)=(1,1)$ 与 $(1,W)$。所有静止钟的速率均为一。两种往返时间相差 $P(r)/4$，故三座站 $r=1,2,3$ 的光时数据也吻合。但在 $r=3/2$，往返时间分别为 $1$ 与 $265/256$。由分部积分，第二种模型相对于第一种的体积差是
$$
\tfrac{\pi}{2}\int_1^3 r^2P'(r)\,dr=-\pi\int_1^3 rP(r)\,dr=-32\pi/105 .
$$
再取 $(N,A)=(1+P,1+P)$，则每个半径的往返时间都恢复为 $2(r-1)$，而 $r=3/2$ 的静止钟速率为 $73/64$。因此要把圆弧体的单位预算解释为区域钟速与空间体积之间的物理定律，还需给出决定 $N,A$ 的条件。

<a id="mirror-arc-shell-volume-from-grazing-returns"></a>

**观测站都设在最外球面时，能否测出两座壳层的体积差？** `MODEL` 取超静态模型 $dt^2-A(r)^2dr^2-r^2d\Omega^2$，$A>0$ 连续，$a\le r\le B$，$a>0$。外球面的时钟同步，按发射光线相对于径向的夹角 $\alpha$ 标记角动量参数 $b=B\sin\alpha$。记录光线向内发射后首次返回整个外球面的时刻，可以由另一座站接收。选取 $a\le b<B$，在转向处 $r=b$。由角动量守恒和零线元，两程总用时为
$$
T(b)=2\int_b^B\frac{A(r)r}{\sqrt{r^2-b^2}}\,dr .
$$
令 $x=b^2$、$y=r^2$，此式就是阿贝尔变换。再作一次同核积分得
$$
Q(x)=\int_x^{B^2}\frac{T(\sqrt z)}{\sqrt{z-x}}\,dz
=\pi\int_x^{B^2} A(\sqrt y)\,dy ,
$$
因为在 $x<z<y$ 上两个平方根核的乘积积分为 $\pi$。

`ARGUED` 直接要壳体积时可以保留积分形式。将 $V=2\pi\int_{a^2}^{B^2}\sqrt{x}\,A(\sqrt x)\,dx$ 分部积分，再交换积分次序，得到
$$
V=\int_a^B 4b\left[\frac{a}{\sqrt{b^2-a^2}}+\arccos(a/b)\right]T(b)\,db .
$$
权重为正，在内端虽发散却可积。若整个扫描的计时误差至多 $\epsilon$，体积误差至多 $[2B^2\arccos(a/B)+2a\sqrt{B^2-a^2}]\,\epsilon$，括号内就是权重的总积分。这一实验指定了超静态度规和光线的发射角；只读有限个站点的径向光时所获得的数据较少。[球对称几何中的阿贝尔变换](https://arxiv.org/abs/1702.07625)

<a id="mirror-arc-shell-volume-and-local-noise"></a>

**同一束光线的计时误差，对体积和局部径向标尺有相同的影响吗？** `MODEL` 在[掠射回程实验](#mirror-arc-shell-volume-from-grazing-returns)中取 $1\le r\le3$，令 $x=b^2$、$f(x)=A(\sqrt x)$，把回程曲线记为 $Y(x)=T(\sqrt x)$。设所有 $x\in[1,9]$ 的绝对计时误差至多 $\epsilon$。壳体积由可积的正权重直接作用于 $Y$，故其误差随 $\epsilon$ 线性变化。局部标尺则来自 $Q(x)=\int_x^9 Y(z)/\sqrt{z-x}\,dz$ 的导数 $f=-Q'/\pi$。

`ARGUED` 若有 $|f(x)-f(y)|\le M|x-y|^\alpha$，$0<\alpha\le1$，在 $[x,x+h]$ 上以 $[Q(x)-Q(x+h)]/(\pi h)$ 估计 $f(x)$。靠近右端改用后向区间。对 $0<h\le4$，总误差至多
$$
\frac{M h^\alpha}{\alpha+1}+\frac{4\epsilon}{\pi\sqrt h}.
$$
首项由区间平均得到。噪声项的有符号核在左端长 $h$ 的区间上为正，其积分为 $2\sqrt h$；在余段上为负，绝对积分至多 $2\sqrt h$，最后再除以 $\pi h$。选 $h=(\epsilon/M)^{1/(\alpha+1/2)}\le4$，得到局部读数的一致误差阶 $M^{1/(2\alpha+1)}\epsilon^{2\alpha/(2\alpha+1)}$。

小噪声下，此阶不能对所有容许标尺同时改进。在常数标尺 $f=1$ 上叠加内部扰动 $Mh^\alpha(1-|x-x_0|/h)_+^\alpha$。它保留正性和规定的 Hölder 常数。其光时改变量至多 $2\sqrt{2h}\,Mh^\alpha$，由在长度 $2h$ 的区间上积分平方根核即得。选择 $h$ 使此值等于 $2\epsilon$，两条回程曲线的中点读数同时容许两种标尺，而两标尺在 $x_0$ 处相差 $Mh^\alpha$。因此，即使两个读出都使用线性运算，误差放大率也由所求的观测量决定。

<a id="mirror-arc-shell-finite-ray-volume"></a>

**把任意有限条掠射光线加到三座径向站，能精确确定壳体积吗？** `MODEL` 仍取超静态球壳 $1\le r\le3$。测量有限个 $1\le b\le3$ 的发射参数对应的回程时间，并允许任意有限组径向反射面；每个面都以面积半径标定。所有静止钟的速率已知为一。目标是对全部光滑正标尺 $A(r)$ 判定体积。

`ARGUED` 在 $1$ 与所有严格大于 $1$ 的给定发射参数、反射半径之间，选一个内部开区间 $I$，其闭包也位于这个空隙内。只在 $I$ 扰动 $A$。若没有这样的给定半径，以 $3$ 为上界。$b>1$ 的给定掠射光线都在到达 $I$ 前转向；径向往返仅感受扰动的积分。即使给定 $b=1$，其权重也只有 $w(r)=r/\sqrt{r^2-1}$，差一个已知常数因子。令 $\chi$ 为在 $I$ 内有紧支撑、在某个开子区间为正的光滑非负函数。在权重 $\chi\,dr$ 下，把 $r^2$ 正交投影到 $\mathrm{span}(1,w)$，记残差为 $g$。函数 $1,w,r^2$ 在任何这类开区间上线性无关：若有恒等式，它会解析延拓到 $r>1$，先令 $r\downarrow1$ 排除 $w$ 项，即得矛盾。因此
$$
\int \chi g\,dr=\int w\chi g\,dr=0,\qquad
\int r^2\chi g\,dr=\int \chi g^2\,dr>0 .
$$
将 $A=1$ 改为 $1+\lambda\chi g$，取充分小的 $\lambda>0$ 保持正性。上述每条已测光线的用时都严格相同，而体积增加 $4\pi\lambda\int\chi g^2\,dr$。这里的有限测量只读取按发射角标记的回程时间；连续发射角扫描能得到[体积的积分公式](#mirror-arc-shell-volume-from-grazing-returns)。

<a id="mirror-arc-shell-positive-energy"></a>

**对[同钟球壳](#mirror-arc-regional-clocks-radar-and-volume)加入引力场方程，哪些边界数据足以确定内部？** `MODEL` 取光滑静态球对称度规，$G=c=1$，宇宙常数为零。$\rho$ 与 $p_r$ 是静止正交标架中的能量密度和径向压强。令 $m(r)=r(1-A^{-2})/2$，爱因斯坦方程给出
$$
m'=4\pi r^2\rho,\qquad (\log(NA))'=4\pi r A^2(\rho+p_r).
$$
第二式由质量方程与 $N'/N=A^2(m/r^2+4\pi r p_r)$ 相加得到。[静态球对称场方程](https://arxiv.org/abs/0905.3546)

`ARGUED` 设两个边界的面积半径为 $a,B$。若边界局部标定得 $A(a)=A(B)=1$，且整个壳层上 $\rho\ge0$，则 $m$ 单调不减、两端均为零，故 $m=0$ 且 $A=1$。若又量得 $N(a)=N(B)$，并且径向零能量条件 $\rho+p_r\ge0$ 成立，第二式使 $\log(NA)$ 单调不减，两端相等，只能处处恒定。以源站钟定单位即得 $N=1$。这些条件使该静态区域平直。

$A$ 的边界标定在实验中有独立含义。令源钟处 $N(a)=1$，由相邻反射面的面积半径与往返光时斜率可得 $T'(r)=2A(r)/N(r)$，再由静止钟频比给出 $N(r)$。几个相隔站点的往返时刻仅给出 $A/N$ 的区间积分。前面的多项式例子在两端确有 $A=1$，内部却有 $A\ne1$；若把它代入上述场方程，$m'$ 必在某处为负，一切测量站的数据吻合也无法替代这一能量条件。

<a id="mirror-arc-shell-return-order-125"></a>

**三座站的静止钟和径向光时都吻合时，绕壳内赤道一圈能区分两种几何吗？** `MODEL` 取[三座球壳站](#mirror-arc-regional-clocks-radar-and-volume)中 $N=1$ 的两种度规，在面积半径 $r=3/2$ 的赤道上沿 $\phi$ 增大方向平行输运空间指针。在随圆周转动的单位标架 $(e_r,e_\phi)$ 中，
$$
\nabla_{\partial_\phi} e_r=A^{-1}e_\phi,\qquad
\nabla_{\partial_\phi} e_\phi=-A^{-1}e_r .
$$
故指针相对该标架的角度每走一圈改变 $-2\pi/A$。起点标架随路径闭合。在平直模型中指针回到原向。另一模型在这里有 $p=3/8,\ p'=-1/4$，从而 $A=1+pp'/4=125/128$。相对于平直模型，指针的有向主转角是 $-6\pi/125$。

`ARGUED` 若以输运整个切向标架作为读数，绕 $k$ 圈与绕 $\ell$ 圈等价恰在 $125\mid(k-\ell)$，因为 $3$ 与 $125$ 互素。只读旋转轴本身，绕多少圈都读到同一方向。若比较自旋提升，可沿 $A$ 从 $1$ 到 $125/128$ 的连续变形，以平直模型的恒等输运固定符号。这一提升的半角为 $-3\pi/125$，在 $125$ 圈时是 $-1$，在 $250$ 圈时回到 $+1$。比较这个中心符号须保留相干参考。在带符号的原生端点 $q=1$，第 38.18 节的 64 门所生成的门字在切空间上作用为四面体旋转群，群元素的阶为 $1,2,3$。因此任何非恒等的上述整圈输运都超出该固定点门字的精确切向作用。这个阶数检验针对标架；仅要求一次门字复现某个位置给出另一种实验。

<a id="mirror-arc-shell-positive-density-equal-echoes"></a>

**若只给三个站点的钟与往返光时，同时要求正能量密度，还能有不同的壳内体积吗？** `MODEL` 取上一项[静态球对称爱因斯坦方程](#mirror-arc-shell-positive-energy)，保留 $\rho>0$ 及径向零能量条件。给 $r=1,2,3$ 的径向标尺 $A$ 依次指定 $17/16,5/4,2$。在每个单位区间上，令 $a,b$ 为相邻的这两个标尺值。定义两个从 $a$ 光滑单调升到 $b$ 的函数。$A$ 在最后 $\delta=1/16$ 段上升，$H$ 在最先的 $\delta$ 段上升，其他地方取对应常数。上升段与常数段在端点的各阶导数都相接。于是 $H\ge A>1$。

`ARGUED` 取 $K_\lambda=(1-\lambda)A+\lambda H$，设 $N=K_\lambda/A$。由于 $NA=K_\lambda$ 单调不减，场方程给出 $\rho+p_r\ge0$。而 $2m'=1-A^{-2}+2rA'/A^3>0$，故 $\rho>0$。每一段的径向单程用时由 $\int A^2/K_\lambda\,dr$ 给出。在 $\lambda=0$ 时它大于一。在 $\lambda=1$ 时，将区间分为最先的上升段、中段与最后的上升段，积分至多为
$$
\delta(a+b)+(1-2\delta)a^2/b .
$$
两个单位区间的上界分别为 $2393/2560$、$227/256$，均小于一。由连续性，可在每个区间分别选一个 $0<\lambda<1$ 使单程时间恰为一。拼接的 $N,A$ 光滑。三座站都测得 $N=1$，源站到 $r=2,3$ 的往返时间仍为 $2,4$。但区间内某处有 $N>1$，体积也因 $A>1$ 大于平直壳层。这里的边界径向标尺与平直值不同。这个构造只对密度与径向压强给出了能量不等式。

<a id="mirror-arc-shell-rh-rotation-period"></a>

**用零点钟读出赤道输运时，会不会把某个非零转角误认成精确复原？** `MODEL` 对[壳内赤道指针](#mirror-arc-shell-return-order-125)，令 $m_k$ 为 $3k$ 模 $125$ 的最小非负余数。整圈数为 $k$ 时，测得的无符号主转角为 $\theta_k=(2\pi/125)\min(m_k,125-m_k)$。按书中的[经典临界线定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)读取有符号零点纵坐标。同一次制备的两臂使用同一抽样值 $\Gamma$。按重数，以 $(1+\gamma^2)^{-1}/Z$ 为每个条目的概率，$Z=\sum_\gamma(1+\gamma^2)^{-1}$。装置把已测转角乘以增益 $g$ 来编码相对相位，暗端概率是 $D_k(g)=[1-F(g\theta_k)]/2$，其中 $F(x)=\mathbb E\cos(\Gamma x)$。

`ARGUED` 若 $F(u)=1$，因每一项的权重严格为正，所有 $\gamma u$ 都必须是 $2\pi$ 的整数倍，故 $F(x+u)=F(x)$。然而原点处有 $1-F(x)\sim |x|\log(1/|x|)/(2Z)$。对每个正的 $x$，[显式公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)在其邻域只给出光滑背景和有限个素数幂导数跳跃，故 $F$ 在该邻域为 Lipschitz 函数。偶性给出负半轴上的同一性质。非零周期会把原点的无界差商移到这样的点，产生矛盾。因此，只要 $g\ne0$，精确暗端概率为零当且仅当 $125\mid k$。这一推导使用完整零点谱及显式公式。

若 $\theta_k>0$ 且扫描 $g>0$，第一个素数幂折点出现在 $g=\log 2/\theta_k$，其斜率右极限减左极限为 $-\theta_k\log 2/(2Z\sqrt2)$。这个位置可还原无符号主转角；$k$ 与 $-k$ 有相同读数。有限次未见暗端事件仍允许正的小概率，有限零点表的余弦和也没有这个导数跳跃。

<a id="mirror-arc-shell-native-best-turn"></a>

**允许读出圈数并重选门字，能把[125 阶回转](#mirror-arc-shell-return-order-125)逼近多少？** `MODEL` 固定带符号的原生端点 $q=1$，采用第 38.18 节的原生双侧门字 $q\mapsto aqb^{-1}$。闭合要求 $a=b$，在切向坐标上的作用为 $y\mapsto byb^{-1}$。所得旋转组成四面体群。以相对旋转的主角作误差，外部实验室可一次性标定壳层轴相对于四面体的方向。对每一圈数 $k$，几何目标是已知轴上的回转，有向角遍历 $2\pi m/125$。

`ARGUED` 若每次可按 $k$ 选择门字，最小的最坏误差为 $124\pi/375$。将目标轴对准一根三重轴，舍入到 $0,\pm2\pi/3$ 中最近的角。因 $3m$ 模 $125$ 遍历所有余数，最大舍入距离就是 $(2\pi/3)(62/125)$。反过来，取目标主角 $42\pi/125$。四面体每个元素距恒等的主角都在 $\{0,2\pi/3,\pi\}$ 中。由反三角不等式，目标距其中任一元素至少 $2\pi/3-42\pi/125=124\pi/375$，适用于每种轴标定。

若每圈必须重复同一个固定门字，最小的最坏误差升至 $124\pi/125$。该字的切向阶 $d$ 为 $1,2,3$ 之一。在 $d$ 的倍数圈，门作用已回到恒等，而目标仍遍历全部 $125$ 个转角，因为 $\gcd(d,125)=1$。恒等字就在所有圈数上达到此界。两种数值的差来自控制器能否保留圈数并据此选择指令。

<a id="mirror-arc-free-gyro-two-equatorial-laps"></a>

**赤道上走一圈与两圈时，一个无力矩陀螺给出什么回转？** `MODEL` 取静止钟同速的球壳度规 $dt^2-A(r)^2dr^2-r^2d\Omega^2$。固定一条周长 $L=2\pi r$ 的赤道，以下 $A$ 表示该处的径向系数。以无力矩导轨提供向心力，出发、重逢均静止。允许固定位置的理想纵向速度脉冲，脉冲中没有额外的轴向旋转。以 $\phi$ 表示沿行进方向增大的方位角。

`ARGUED` 静止基底为 $e_0,e_r,e_\phi$，令 $v$ 为实验室速率，$\gamma=(1-v^2)^{-1/2}$。四速度和共动纵轴分别为 $U=\gamma(e_0+v e_\phi)$ 与 $E=\gamma(ve_0+e_\phi)$。沿路线有 $\nabla_U e_r=(\gamma v/rA)e_\phi$，且 $e_\phi=\gamma(E-vU)$。于是 $e_r$ 的空间转动率是 $\gamma^2v/(rA)$，而 $d\phi/d\tau=\gamma v/r$。按 Fermi–Walker 方程，无力矩指针在 $(e_r,E)$ 中的角 $\alpha$ 满足 $d\alpha/d\phi=-\gamma/A$。随半径线绕一整圈，比对起终标架时要计入标架自身的一周；固定平直慢速极限为恒等的自旋提升，每圈对应有向半角 $\pi(1-\overline{\gamma}/A)$，其中横线是沿方位角的平均。[圆轨道的时钟与 Fermi–Walker 输运](https://arxiv.org/abs/gr-qc/0202085)

令单圈臂先等 $9L/4$ 再以 $12/13$ 行进，双圈臂以 $3/5$ 行进。两臂的实验室用时均为 $10L/3$，固有时均为 $8L/3$。它们的 $\gamma$ 分别为 $13/5$ 和 $5/4$，故双圈臂相对于单圈臂的矢量转角为 $\pi/(5A)$ 模 $2\pi$。平直壳上已有 $\pi/5$ 的运动学转动。在 $A=125/128$ 的壳上，主转角为 $128\pi/625$，整个矢量标架在 $625$ 次后首次复原。这个比较使用陀螺自身的运动方程；匀速沿圆行进也有向心加速度。

<a id="mirror-arc-free-spin-flat-calibration"></a>

**一圈与两圈的自由陀螺在平直参考上也有运动学转动。怎样把它校到零？** `MODEL` 沿用[赤道上的无力矩输运](#mirror-arc-free-gyro-two-equatorial-laps)。以 $w=\tanh(\eta/2)$ 表示双圈臂的半快速度参数。每单位路程的时钟损失为 $w$，故要在共同实验室时长下配平两臂固有时，只须令单圈臂的参数为 $2w$，并在较早到达的臂上补足静止等待。要求 $0<w<1/2$。

`ARGUED` 记 $\gamma(w)=(1+w^2)/(1-w^2)$，$\Delta=2\gamma(w)-\gamma(2w)$。设 $A$ 为赤道的径向系数，则两臂自旋提升的相对半角为 $\pi(1-\Delta/A)$。若要求 $\Delta=-1$，平直参考 $A=1$ 给出自旋恒等，曲壳上保留刚好相反定向的空间回转。取 $z=w^2$，有
$$
\Delta+1=\frac{2(1-7z)}{(1-z)(1-4z)} .
$$
因此唯一合格的速度配对为 $w=1/\sqrt7$，双圈速率 $v_B=\sqrt7/4$、单圈速率 $v_A=4\sqrt7/11$，对应 $\gamma_B=4/3,\ \gamma_A=11/3$。单圈臂等待 $21L/(4\sqrt7)$，两臂的实验室时间和固有时分别为 $8L/\sqrt7$ 与 $6L/\sqrt7$。

在 $A=125/128$ 的壳上，相对半角模 $2\pi$ 为 $3\pi/125$。矢量标架经过 $125$ 次协议回到同一取向，此时自旋的相对作用为 $-I$。若用自旋无关的参考相位校准路径并相干合束，这一符号使初始亮端口转暗。无力矩输运、理想切向速度脉冲和相干合束分别是本实验的模型条件。

<a id="mirror-arc-free-spin-rational-two-speeds"></a>

**沿赤道走一圈和两圈，能用全有理的速度与路程份额，同时规定钟差和自旋读数吗？** `MODEL` 在静止钟同速、赤道周长为 $L$ 的球壳上，用 $w\in(0,1)$ 表示半快速度的双曲正切。取 $c=1$，则 $v=2w/(1+w^2)$、$\gamma=(1+w^2)/(1-w^2)$。每单位路程消耗的实验室时间与固有时之差是 $(1-1/\gamma)/v=w$。无力矩陀螺的旋转则由 $\gamma$ 的沿路平均决定。两臂在同一静止标架中起停，各速度切换均采用切向理想脉冲。

双圈臂始终取 $w_B=3/11$，对应 $v_B=33/65,\ \gamma_B=65/56$。单圈臂前 $4/5$ 圈取 $w_1=5/11$，末 $1/5$ 圈取 $w_2=10/11$，对应速率 $55/73,\ 220/221$，洛伦兹因子 $73/48,\ 221/21$。按路程加权得到
$$
\overline w_A=6/11=2w_B,\qquad
\overline\gamma_A=93/28=2\gamma_B+1 .
$$
单圈臂在出发处等待 $803L/300$。两臂均在实验室时刻 $130L/33$ 重逢，固有时同为 $112L/33$。

`ARGUED` 设赤道的径向系数为 $A$。每圈无力矩自旋提升的有向半角为 $\pi(1-\overline\gamma/A)$，以平直壳慢速极限的恒等输运定号。上式给出双圈与单圈之差 $\pi[1-(2\gamma_B-\overline\gamma_A)/A]=\pi(1+1/A)$。这在平直壳上是 $2\pi$，在 $A=125/128$ 时则为 $2\pi+3\pi/125$。实验室的路程标记和两只钟都可以用精确分数标定；重复 $125$ 次后，自旋提升相差中心符号 $-1$。此符号可在匹配路径模式和导轨相位的相干合束器中读出。

<a id="mirror-arc-free-gyro-bounded-refocus"></a>

**去掉瞬时速度脉冲，能让等钟两臂的矢量完全重合、自旋相差一个负号吗？** `MODEL` 在[无力矩赤道输运](#mirror-arc-free-gyro-two-equatorial-laps)中，以 $x\in[0,1]$ 表示一圈的路程份额。取 $h(x)=[4x(1-x)]^{2/3}$。双圈臂每圈取半快速度参数 $w_B=s h(x)$，单圈臂取 $w_A=2s h(x)$，其中 $0<s<1/2$。两条路线的总时钟损失都是 $2Ls\int_0^1 h(x)\,dx$。因 $\int_0^1 h^{-1}\,dx$ 有限，走完一圈的实验室时间有限；让单圈臂静止等待以便同时重逢，两只固有时钟就严格相等。

`ARGUED` 写 $\gamma(w)=(1+w^2)/(1-w^2)$，令
$$
D(s)=\int_0^1[2\gamma(sh)-\gamma(2sh)]\,dx .
$$
它从 $D(0)=1$ 连续严格递减，因为 $\gamma'$ 在正轴上严格递增。$h$ 在中点有二阶极大。令 $s\uparrow1/2$，$\gamma(2sh)$ 趋向的函数在中点有不可积的二阶极点，而 $\gamma(sh)$ 一致有界。因此 $D(s)$ 趋于负无穷。$D=0,-1$ 各有唯一解，分别约为 $0.383749,\ 0.432756$。在径向标尺 $A>0$ 的壳上，双圈与单圈的相对自旋半角为 $\pi(1-D/A)$。当 $D=0$ 时，它对所有这样的 $A$ 都等于 $\pi$；相对矢量输运为恒等，相对自旋作用为 $-I$。$D=-1$ 则恢复对 $A$ 敏感的标定。

两臂在每圈的首尾都静止。沿单位路程 $\ell=Lx$，相切固有加速度为 $d\gamma/d\ell$，法向分量大小为 $(\gamma^2-1)/(rA)$。$h h'$ 在端点趋于零，且各处速度严格小于光速，所以两个分量都有限，端点均趋于零。这一构造使等待与运动可以在零加速度下接合。读取负号时，另须相干参考及路径相位标定。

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

<a id="mirror-orthogonal-signed-endpoint-law"></a>

**从同一点出发，走一个象限和连续走两个象限，能给出完全相同的有向端点分布吗？** `MODEL` 在单位四元数球面从 $1$ 出发，取六个方向 $D=\{\pm i,\pm j,\pm k\}$。单步均匀抽取 $u\in D$，沿最短大圆弧到 $u$。双步先均匀抽 $m\in D$，再从与 $m$ 不同轴的四个方向中均匀抽 $h$，沿 $1\to m\to mh$ 行进。这里的乘法次序是右乘。两段都是象限，在接点 $m$ 的入切向为 $-1$，出切向为 $mh$，二者正交。

`ARGUED` $24$ 个有序选择中，每个有向端点恰有四种来源。事实上，固定 $u$ 后，$m$ 可取与 $u$ 垂直的四个有向坐标轴，而 $h=-mu$ 随之唯一确定。因此两条协议把概率 $1/6$ 赋给完全相同的六个带符号端点。若采用等钟实验的速度与静止等待，两条协议还可共享抵达事件的时刻和随行钟读数。几何路程分别仍是一个与两个象限。若第二步放开转角限制，独立均匀地从全部 $D$ 抽取，则 $+1,-1$ 各得 $1/6$，六个方向各得 $1/9$。与单步分布的总变差变为 $1/3$。

轴的均匀性还有一个必要条件。对始终转直角的双步，若规定第一步、第二步、末端三者的无向轴都有同一边缘分布 $p$，每次行进的三个轴必是 $i,j,k$ 的一个排列。按轴计数再取期望，便有 $3p_i=3p_j=3p_k=1$。这一结论只涉及轴；符号的联合抽取仍由所选协议规定。

<a id="mirror-native-signed-subdivision-recurrence"></a>

**每次细分后空间标架都均匀，末端的中心符号又会怎样变化？** `MODEL` 每步独立均匀抽取[十二个正代表](#mirror-native-subdivide-one-law)。商群上的标架从第一步起始终均匀。令 $B_n$ 是 $12^n$ 个有序字中落在正代表与负代表的计数之差。正代表的概率为 $1/2+B_n/(2\cdot12^n)$，其中空字的 $B_0=1$。

`ARGUED` 递推可用整数复核。按 $1,i,j,k$，随后按后三坐标符号的字典序，从 $(-,-,-)$ 到 $(+,+,+)$，列出八个实部为正的半整单位。对这十二项中的 $h$，令 $d_n(h)$ 为末端 $h$ 和 $-h$ 的计数之差。初值 $d_0$ 只在 $1$ 处为一。每遇右乘 $s$ 后 $hs=\varepsilon t$，就在 $d_{n+1}(t)$ 累加 $\varepsilon d_n(h)$。四步直接相乘给出
$$
\begin{aligned}
d_1&=(1,1,1,1,1,1,1,1,1,1,1,1),\\
d_2&=(6,2,2,2,-2,2,2,6,2,6,6,10),\\
d_3&=(32,24,24,24,-24,0,0,24,0,24,24,48),\\
d_4&=8d_3-12d_2-16d_1-112d_0 .
\end{aligned}
$$
同一个线性更新作用于最后一式，可将这个递推推到所有后续步数。分量求和即得 $B_n$，前四值为 $1,12,44,200$。第六步 $B_6=-3776$，正代表概率第一次低于一半。特征多项式为 $(x^2-10x+28)(x^2+2x+4)$。初值不满足第二个二阶因子单独给出的递推，故模长 $\sqrt{28}$ 的共轭根确有贡献。于是 $|B_n/(2\cdot12^n)|^{1/n}$ 的上极限是 $\sqrt7/6$。这是此符号读数在连续独立细分下的精确渐近衰减率。

<a id="mirror-orthogonal-spin-unknown-endpoint"></a>

**若[单象限与双象限](#mirror-orthogonal-signed-endpoint-law)给出相同的有向端点，还能用一个自旋辨认本次走了哪条路线吗？** `MODEL` 令两种路线先验各半。自旋在出发前制备，末端 $u$ 在抵达后公布，中途点隐藏。对每个已知 $u$，用直达路线的逆输运校准末端标架。取空间平行输运的自旋提升。在 $u=i$ 的试次中，折线的四种中途点等概率，其相对回转绕 $\pm j,\pm k$ 轴各转直角。对四种旋子作用取平均，所得通道为
$$
\mathcal E_i(\rho)=\tfrac12\rho+\tfrac14\sigma_j\rho\sigma_j+\tfrac14\sigma_k\rho\sigma_k .
$$
直达路线给出恒等通道。其余端点由坐标置换得到对应通道。

`ARGUED` 若只能制备一份单自旋，取其单位 Bloch 向量 $r$。对 $u=i$，折线将它送至 $(0,r_j/2,r_k/2)$，最优二元测量的成功率为 $1/2+\sqrt{1+3r_i^2}/8$。对三个端点轴取平均。由平方根的凹性和 $r_i^2+r_j^2+r_k^2=1$，最优平均成功率为 $1/2+\sqrt2/8$，可由体对角线方向的自旋达到。混合初态不能提高此上界。

若另外保存一个不随路线行进的参考比特，可在出发处制备最大纠缠对。直达后两比特仍在原 Bell 态；折线中恒等分量占 $1/2$，两种非恒等 Pauli 分量把状态送至与原态正交的 Bell 态。因此投影到原 Bell 态及其正交补，等先验下成功率为 $3/4$。任何制备都受折线中那一半恒等分量所限，故此值最优。两种成功率的差来自一个可保留的量子参考，及端点只能在制备后获知这一条件。

<a id="mirror-orthogonal-literal-one-fixed-pointer"></a>

**出发前固定一根空间指针，能在所有终点辨认[单象限和双象限](#mirror-orthogonal-signed-endpoint-law)吗？** `MODEL` 令指针初向为单位向量 $a=(a_i,a_j,a_k)$，沿路线作圆球 Levi-Civita 平行输运。抵达后公布有向端点 $u$，以直达路线在该处的指针为参照。若实际经过隐藏中点 $m$，两路线的相对输运是绕 $n=u\times m$ 的四分之一转。指针与参照的内积为 $(a\cdot n)^2$；直达时该内积恒为一。

`ARGUED` 在所有可能的 $u,m$ 上，转轴 $n$ 遍历三个无向坐标轴。故折线与直达的最小指针夹角是 $\arccos(\max_\ell a_\ell^2)$。三个分量的平方和为一，其最大值至少为 $1/3$。体对角线使最小可见夹角达到 $\arccos(1/3)$。如果每次内积读数的绝对误差至多 $\eta$，对体对角线，直达与折线的读数区间对所有终点都分离，恰当 $\eta<1/3$；取等时两区间共享中点 $2/3$。若指针沿某个坐标轴，随机折线有 $1/3$ 的概率绕这根轴转动，此时读数和直达完全相同。

当仪器要求单位向量的三个坐标皆为有理数时，可取 $(1,2,2)/3$，保证折线内积至多 $4/9$。实单位球上的最优值要使三个坐标的绝对值均为 $1/\sqrt3$，有理单位指针可以逼近这一取向。若装置只须登记一条直线，整数坐标 $[1:1:1]$ 已精确给出最优方向。

<a id="mirror-arc-native-best-sign-section"></a>

**能否重新约定每个四面体空间旋转的正负代表，使一次与两次抽取在带符号端点上也等价？** `MODEL` 对群 $G=2T$ 到 $A_4$ 的二重覆盖，给十二个空间旋转各选一个带符号提升，要求恒等旋转的代表是 $+1$。每步从选出的十二个代表中独立均匀抽取。两步的空间端点始终均匀。令 $D$ 为 $144$ 个有序乘积中落在所选代表集合之外的个数。一份代表最多得到十二个有序乘积，因此单步与双步带符号端点分布的总变差恰为 $D/144$。

`ARGUED` 用 $1,i,j,k$ 加八个实部为正的半整单位作为初始代表 $q_0,\dots,q_{11}$，后三坐标按符号的字典序排列。先由四元数乘法记下 $q_iq_j=(-1)^{c_{ij}}q_{t_{ij}}$。任意规范化选择可写成 $(-1)^{e_i}q_i$，其中 $e_0=0$。因此
$$
D(e)=\sum_{i,j}\big[(e_i+e_j+e_{t_{ij}}+c_{ij})\bmod 2\big].
$$
对整数 $0$ 到 $2047$，依次以它的十一位二进制数字取 $e_1,\ldots,e_{11}$，所得完整计数为
$$
\begin{array}{c|rrrrrrr}
D&50&54&58&62&66&70&74\\\hline
\text{选择数}&40&168&312&848&600&72&8
\end{array}
$$
故最小总变差是 $25/72$，最大是 $37/72$。全部 $e_i=0$ 达到最小值。相应地，即使观察者能为每个空间方向自由选定提升，这个规范化的逐步独立抽取实验仍留下正的带符号差异。

<a id="mirror-arc-literal-pointer-prime-gains"></a>

**能否把[单、双象限实验](#mirror-orthogonal-signed-endpoint-law)的指针读数接入零点钟，并从中重建初始方向？** `MODEL` 初始单位指针为 $r$，末端同已知直达参照比较。对折线路线，随机相对转轴在三个无向坐标轴中均匀选取。以 $d_a=1-r_a^2$ 表示绕轴 $a$ 时指针内积相对一的损失。给读出装置输入该损失。以书中[经典临界线声明](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)的带符号零点纵坐标为 $\Gamma$，按重数取概率 $(1+\gamma^2)^{-1}/Z$。设 $F(t)=\mathbb E\cos(\Gamma t)$，两条相干通道共用同一次抽样。折线在增益 $g$ 上的理想暗端概率为
$$
P(g)=\tfrac16\sum_{a=i,j,k}[1-F(gd_a)] .
$$
直接路线有 $d=0$，故暗端概率恒为零。相位耦合由装置施加。

`ARGUED` 若 $d_{\max}$ 是最大非零损失，恰出现 $s$ 次，则第一个正增益折点在 $g_*=\log2/d_{\max}$。因为每一非零通道的[第一个素数幂折点](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)均来自素数二，且各通道斜率跳跃同号，在这里有
$$
P'(g_*+)-P'(g_*-)
=-\frac{s\,d_{\max}\log2}{6Z\sqrt2}.
$$
位置给出 $d_{\max}$，幅度给出重数 $s$。从全曲线扣除这些通道的已知贡献，包含其所有后续素数幂折点，再对余项重复。用已知的通道总数三补齐零损失，即恢复三个 $r_a^2$ 的无标号集合。

若保留末端轴标签，则给定 $u=i$ 的折线只会绕另外两根轴相对转动，各占一半；同理可测其余两种条件曲线。三条带标签的曲线成对相加并减去第三条，即可分离各轴通道。这一操作保留了轴的名字。分量的符号仍在平方时消失。有限零点表会把上述折点平滑化，实际反演还需要谱尾与斜率误差的控制。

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
