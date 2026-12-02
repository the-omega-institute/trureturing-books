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

<a id="mirror-right-turn-midpoint-vector"></a>

**只带一个方向标记，抵达后能读出经过的中点吗？** `MODEL` 在圆度规的单位四元数球面上取带符号的起点 $p=1$ 与终点 $u=i$。直连沿四分之一大圆。经 $m$ 的两段路线若每段均为四分之一大圆，则 $m\perp p,u$，所以中点遍历圆 $m=j\cos\theta+k\sin\theta$，两段在中点正交。沿每条路线将起点处的同一单位切向量 $u$ 用圆球的 Levi-Civita 联络平行输运。

`ARGUED` 直接弧可写为 $p\cos t+u\sin t$。它的单位切向量从 $u$ 变为 $-p$。折线路线的首段在 $\operatorname{span}(p,m)$ 中，常向量 $u$ 垂直于该平面，故输运至 $m$ 仍为 $u$。第二段写成 $m\cos t+u\sin t$，它把初始切向量 $u$ 带至 $-m$。于是到站后把输运向量记为 $V$，直连给 $|\langle V,p\rangle|^2=1$，所有经中点的路线均给零，两种向量的距离恒为 $\sqrt2$。再读取带方向的完整 $V$，即可由 $m=-V$ 恢复所经中点。若仪器只记录一条无定向直线，则恢复的是中点射线。终点位置在整族路线中完全相同；比较方向需要一个沿路输运的参照。

<a id="mirror-coherent-midpoint-fourier-modes"></a>

**经过不同中点的路线若相干重合，哪些相位能被读出？** `MODEL` 固定[正交路线的两端与输运标记](#mirror-right-turn-midpoint-vector)。给中点圆用归一化测度 $d\theta/(2\pi)$。额外制备一个可相干控制的中点标签；它和方向标记的联合态在角度 $\theta$ 的波函数为 $\Psi_d(\theta)=-e^{\mathrm i d\theta}(j\cos\theta+k\sin\theta)$，其中 $d$ 是设定的整数。这里 $\mathrm i$ 是复相位单位，$j,k$ 是方向空间中两个正交单位向量。联合态的范数为一。在共同标定的 $j,k$ 定向标架下，对整数 $\ell$ 沿圆的正交模式 $e^{\mathrm i\ell\theta}$ 读出标签时，方向标记的未归一化振幅为

$$
V_\ell=\int_0^{2\pi}e^{-\mathrm i\ell\theta}\Psi_d(\theta)\frac{d\theta}{2\pi}.
$$

`ARGUED` 将正弦与余弦各展开为两个指数，得 $V_{d+1}=-(j-\mathrm i k)/2$，$V_{d-1}=-(j+\mathrm i k)/2$，其余均为零。模式的无条件概率为 $\|V_\ell\|^2$，两个模式各占一半。若只读出方向标记，其约化态是在 $j,k$ 两方向各占一半的混合态，与 $d$ 无关。因此相位绕行数是联合读数能测到的信息。若把中点限制到 $\theta=0,\pi/2,\pi,3\pi/2$ 四个已标定的带符号方向，以四个采样值的平均 $\tfrac14\sum$ 代替上式的归一化积分，四点离散傅里叶读数只保留 $d\pm1$ 的模四剩余类，各占一半。将 $d$ 加四会保留四点制备的全部振幅，连续圆上的两条模式各平移四格。若只保留四点的模式概率，$d$ 与 $d+2$ 也重合。每条折线的空间弧长都等于 $\pi$，若要比较沿途固有时，还需指定时空度规和运动。此处可计算的路径和来自指定的测度、相位与读出操作。

<a id="mirror-midpoint-winding-one-shot"></a>

**中点的相位绕数需要积累许多次试验才能知道吗？** `MODEL` 在[中点圆的相干制备](#mirror-coherent-midpoint-fourier-modes)中，同时测量路径标签的傅里叶模式 $\ell$ 和标记的两个圆偏振方向 $h_\pm=(j\mp\mathrm i k)/\sqrt2$。这两个标记态在复内积下正交。设制备绕数为整数 $d$。

`ARGUED` 联合读数只会是 $(d+1,h_+)$ 或 $(d-1,h_-)$，两种概率各为一半。一次试验即可从 $\ell$ 按偏振标签分别减一或加一，求出 $d$。若只有四个等距中点，完全相同的规则给出 $d\bmod4$。读数所需的相位基准已包括在制备与偏振测量中。

丢弃方向标记后，连续圆上的路径标签是两个相邻于 $d$ 的正交模式的等权混合。若只允许 $d$ 与 $d+2$ 两个等先验候选，共用的模式 $d+1$ 占一半概率，只在另外一半试验中能确定候选；最优单次成功率是 $3/4$。因两种约化态在模式基底都对角化，其他仅作用于标签的测量也满足这个界。在四点制备中，这两个候选的两个模式完全重合，标签只给出绕数的奇偶性。保留方向后，四点联合读数仍能准确区分它们。

<a id="mirror-midpoint-rh-parity-clock"></a>

**怎样把零点钟接入正交中点实验，并用一个二值读数区分短延迟的响应？** `MODEL` 在[中点圆的联合制备](#mirror-coherent-midpoint-fourier-modes)上固定整数绕数 $d$。一次试验抽取一个带符号零点纵坐标 $\gamma$，让这一频率作用于所有中点的相干分量。给角度 $\theta$ 的分量设定延迟 $T+a\cos\theta$，其中 $T\ge a>0$。共同相位 $e^{\mathrm i\gamma T}$ 不影响概率。若读到傅里叶模式 $\ell$ 和圆偏振符号 $\sigma=\pm1$，记 $n=\ell-d-\sigma$。去掉已知的模式平移后，$n$ 的条件分布是单位相位函数 $e^{\mathrm i a\gamma\cos\theta}$ 的傅里叶系数模方，即[圆周自相关](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-hopf-observer)中的 $J_n(a\gamma)^2$。这里 $J_n$ 为第一类贝塞尔函数。

`ARGUED` 半周平移使模式 $n$ 取得因子 $(-1)^n$。对相位函数作这一平移，再与原函数取内积，得到一个能直接计数的奇模式概率。记 $M(t)=\mathbb E\cos(\gamma t)$，则

$$
P_{\rm odd}(a)=\frac12\left(1-\frac1{2\pi}\int_0^{2\pi}M(2a\cos\theta)\,d\theta\right).
$$

固定非空有限零点表给出 $P_{\rm odd}(a)=a^2\mathbb E(\gamma^2)/2+O(a^4)$。对采用书中经典 RH 的宽度一完整谱，归一化总质量为 $Z$。[原点展开](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)为 $M(t)=1+|t|\log|t|/(2Z)+O(|t|)$。用 $|\cos\theta|$ 的均值 $2/\pi$ 得 $P_{\rm odd}(a)=a\log(1/a)/(\pi Z)+O(a)$。对单个频率，相位函数的角导数经 Parseval 恒等式给 $\mathbb E(n^2\mid\gamma)=a^2\gamma^2/2$。完整谱中每对零点的权重正比于 $2/(1+\gamma^2)$，故任意 $a>0$ 都有 $\mathbb E(n^2)=\infty$，上述奇偶概率仍有定义。

<a id="mirror-midpoint-aperture-winding-overlap"></a>

**观察者放行同样多的中点路径，能保留下多少绕数信息？** `MODEL` 在[相干中点圆](#mirror-coherent-midpoint-fourier-modes)上，比较两个整数绕数 $d$ 与 $d+k$，其中 $k\ne0$。观察窗以实振幅 $\sqrt{w(\theta)}$ 相干透过路径，$0\le w\le1$。只记录通过，不记录通过的位置。对两种制备，通过概率均为 $\alpha=\int w(\theta)\,d\theta/(2\pi)>0$。方向标记在每个中点处归一化，所以通过后两联合态的内积为

$$
F_k=\frac{1}{2\pi\alpha}\int_0^{2\pi}w(\theta)e^{\mathrm i k\theta}\,d\theta,\qquad
0\le |F_k|\le\frac{\sin(\pi\alpha)}{\pi\alpha}.
$$

`ARGUED` 将复平面旋转到 $F_k$ 的方向后，只需在总权重固定时最大化 $\cos(k\theta-\beta)$ 的加权积分。把权重从余弦较低的点移到较高的点会增大积分。取 $w=1$ 恰在 $\cos(k\theta-\beta)\ge\cos(\pi\alpha)$ 处，其余取零，即得上界。因整数 $k\ne0$，相位在圆周上均匀，积分给出同一个正弦因子。常量窗 $w=\alpha$ 给内积零；在两种窗之间作凸组合可实现中间的所有模长。两种制备等先验时，通过一次后的最优辨认概率为 $(1+\sqrt{1-|F_k|^2})/2$。

四个等距中点给出一个极端例子。取 $k=2$，只通过四个中点中的两个。相邻两点的相位因子 $e^{2\mathrm i\theta}$ 异号，归一化内积为零，可以完全区分。对径两点的相位因子相同，内积模为一，最优成功率为 $1/2$。两扇窗的通过率均为一半，差别只在放行了哪些方向。

<a id="mirror-rh-midpoint-mode-tail"></a>

**方向仪只接受有限个角模式，完整零点钟会漏掉多少试次？** `MODEL` 在[中点相位读数](#mirror-midpoint-rh-parity-clock)中固定 $0<2a<\log2$。完整宽度一配对谱的角模式概率记作 $p_n=\mathbb E J_n(a\gamma)^2$。由[圆周自相关](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-hopf-observer)，$p_n$ 是 $H(\phi)=\mathbb E_\theta M(a x\cos\theta)$ 的第 $n$ 个傅里叶系数，其中 $x=2|\sin(\phi/2)|$，$\theta$ 均匀。

`ARGUED` 取总谱质量 $Z$。[显式公式在零处的解析分解](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)给 $H(\phi)$ 的首个对数项 $[a/(\pi Z)]x\log x$。系数来自 $\mathbb E|\cos\theta|=2/\pi$。减去这一项，余项的一阶导数具有有界变差。具体地，在原点邻域，先把解析部分按 $x$ 展开，再平均 $\sinh(a x|\cos\theta|)\log(a x|\cos\theta|)$，下一对数项为 $O(x^3\log x)$；线性项在原点只带一个有限的折角。其余角度上，延迟均低于首个素数，函数光滑。因此余项的傅里叶系数为 $O(n^{-2})$。对 $n\ge1$，圆周幂 $x^\alpha$ 在 $\alpha=1$ 附近的系数为

$$
-\frac{\Gamma(\alpha+1)\sin(\pi\alpha/2)}{\pi}\,
\frac{\Gamma(n-\alpha/2)}{\Gamma(n+1+\alpha/2)} .
$$

它由余弦积分的贝塔公式得到。对 $\alpha$ 求导并用伽马函数比值的渐近式，$x\log x$ 的系数为 $(\log n+O(1))/(\pi n^2)$。所以，对固定的 $a$ 和趋于无穷的整数 $B$，

$$
p_n=\frac{a}{\pi^2Z}\frac{\log|n|}{n^2}+O(n^{-2}),\qquad
\Pr(|n|>B)\sim\frac{2a}{\pi^2Z}\frac{\log B}{B}.
$$

取两侧角模式求和还给出 $\mathbb E[|n|\mathbf1_{|n|\le B}]\sim a(\log B)^2/(\pi^2 Z)$。正阶绝对矩 $\mathbb E|n|^r$ 恰在 $0<r<1$ 时有限。这些是完整谱在指定角度范围内的解析结论。

<a id="mirror-midpoint-parity-prime-abel"></a>

**沿中点圆平均会把素数的信号抹去哪一部分？又能从扫描中恢复什么？** `MODEL` 令 $R=2a$，用[奇模式的总体概率](#mirror-midpoint-rh-parity-clock)定义 $G(R)=1-2P_{\rm odd}(R/2)$。因 $M$ 为偶函数，将圆周上的余弦变量换为延迟 $t$ 得

$$
G(R)=\frac{2}{\pi}\int_0^R\frac{M(t)}{\sqrt{R^2-t^2}}\,dt,\qquad
\int_0^s\frac{R\,G(R)}{\sqrt{s^2-R^2}}\,dR=\int_0^s M(t)\,dt .
$$

`ARGUED` 交换两次积分后，内层积分为 $\int_t^s R\,dR/\sqrt{(s^2-R^2)(R^2-t^2)}=\pi/2$，可令 $R^2=t^2+(s^2-t^2)y$ 验证。因 $|M|\le1$，绝对可积。故连续精确扫描经一次求导便能恢复 $M(s)$。若 $G$ 的一致误差至多 $\delta$，恢复的**累积读数** $\int_0^s M$ 的误差至多 $s\delta$。这个积分界适用于求导前的量。

设 $b=\log(p^k)>0$，完整谱的[显式公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)在 $b$ 给出 $M$ 的导数跃幅 $J=\log(p)/(Z\sqrt{p^k})$。把 $M$ 的光滑背景扣除后，向右的新增项以 $J(t-b)$ 起始。令 $R=b+h$，在积分中代入 $t=b+hy$。因 $\int_0^1y/\sqrt{1-y}\,dy=4/3$，得到奇偶读数 $G$ 的新增项为

$$
\frac{8J}{3\pi\sqrt{2b}}\,h_+^{3/2}+O(h_+^{5/2}),\qquad h_+=\max(h,0).
$$

来自远低于 $b$ 的延迟项在此处光滑，原点的对数也可积。因此 $G$ 的一阶导数在 $b$ 连续，而以 $b$ 为中心的二阶差分除以 $h^{3/2}$ 收敛到上述系数。仪器参数 $a$ 的首个素数位置为 $(\log2)/2$。

<a id="mirror-finite-aperture-right-turn-continuation"></a>

**两条路线在观察窗内投影出相同的方向，再走一步还能分辨它们吗？** `MODEL` 沿用[有限开口的中点路径实验](#mirror-quarter-hop-finite-aperture)。两步路线从 $p$ 经 $v$ 到 $w$，通过条件为 $|t|\le\varepsilon$，其中 $t=p\cdot w$，$0<\varepsilon\le1$。仪器显示 $w$ 在 $p^\perp$ 内的归一化投影，旅者实际仍在 $w$。从实际终点再走一段四分之一大圆，要求转向与来路切线正交。新终点 $z$ 均匀取自 $v^\perp\cap w^\perp$ 的单位圆。一条直接路线的前站是 $p$，用同一续接规则得到 $p\cdot z=0$。

`ARGUED` 对两步路线，$p\perp v$，故 $p$ 在续接平面内的投影长为 $\sqrt{1-t^2}$。设 $\phi$ 为均匀圆周角，则 $p\cdot z$ 条件于 $t$ 的分布是 $\sqrt{1-t^2}\cos\phi$。在通过者中 $t$ 均匀分布于 $[-\varepsilon,\varepsilon]$，所以

$$
\mathbb E\!\left[(p\cdot z)^2\,\middle|\,|t|\le\varepsilon\right]
=\frac12\left(1-\frac{\varepsilon^2}{3}\right).
$$

完全放开观察窗时该读数为 $1/3$。把开口收窄到零时，通过率趋于零，条件读数趋于 $1/2$。因此即使投影方向在任意开口下都与直接路线同分布，一次共同续接仍能测出路线记忆。这里必须保留旅者的实际终点和来路，才能规定下一步所用的平面。

<a id="mirror-rh-midpoint-fifty-two-trials"></a>

**需要多少次独立试验，才看得出角模式的响应来自第一对零点还是完整谱？** `MODEL` 在[中点零点钟](#mirror-midpoint-rh-parity-clock)上令 $a=1/40$。每轮独立制备，读出一个模式的奇偶性。假定仪器已正确标定，候选是第一对零点或完整的宽度一配对谱。以 $\gamma$ 为频率时，奇模式概率为 $[1-J_0(\gamma/20)]/2$。

`ARGUED` 第一对的奇模式概率小于 $0.06052$。完整谱的概率大于 $0.21792$，只需用[已列纵坐标与总谱质量界](#mirror-reunion-four-strip-zero-sign-test)的前 32 对即可核对。每个正纵坐标取表值两侧 $3\cdot10^{-9}$ 的闭区间。置 $y=\gamma/20$，以区间算术对 $J_0(y)=\sum_{k\ge0}(-1)^k(y/2)^{2k}/(k!)^2$ 求和至 $k=40$。此段表中 $0<y<7$，余项的绝对值至多为第 41 项的绝对值。把各奇概率以 $2/(1+\gamma^2)$ 加权求和，再除以总质量上界 $0.04614$，所得区间的下端大于 $0.2179254$。遗漏谱对的贡献均非负。

做 52 轮。若至少 7 轮出现奇模式，判为完整谱，否则判为第一对。在第一对制备下，误判概率至多是二项分布 $\operatorname{Bin}(52,0.06052)$ 的上尾 $\Pr(X\ge7)<0.03639$。在完整谱下，误判概率至多是 $\operatorname{Bin}(52,0.21792)$ 的下尾 $\Pr(X\le6)<0.04535$。两界均用有限二项和及其对成功率的单调性得到。它们量化的是独立制备的抽样误差。

<a id="mirror-midpoint-prime-three-sample-noise"></a>

**三个有限精度的奇偶读数能检出一个给定的素数幂响应吗？** `MODEL` 使用[角平均](#mirror-midpoint-parity-prime-abel)后的量 $G=1-2P_{\rm odd}$，在 $b-h,b,b+h$ 三处采样，其中 $b=\log(p^k)$，$0<h<b$，窗口内没有其他素数幂位置。比较两个标定好的仪器模型，其中一个含有幅度 $J=\log(p)/(Z\sqrt{p^k})$ 的响应，另一个将这一已知响应扣除。显式公式的局部算子为 $\partial_t^2-1$，故单位导数跃变对应从 $b$ 开始的 $\sinh(t-b)$。三个位置只有最后一个得到新增读数 $JL_b(h)$，其中

$$
L_b(h)=\frac2\pi\int_b^{b+h}\frac{\sinh(t-b)}{\sqrt{(b+h)^2-t^2}}\,dt
\ \ge\ \frac{8h^{3/2}}{3\pi\sqrt{2(b+h)}}.
$$

下界使用 $\sinh(t-b)\ge t-b$ 和 $b+h+t\le2(b+h)$。每个模型允许独立拟合一个背景 $B$，其常数项和线性项未知，外部标定给出 $|B''|\le K$。若每个 $G$ 读数的绝对误差至多为 $\epsilon$，在这个加性误差模型下，对所有允许的背景和误差保证区分的充要条件是

$$
J L_b(h)>2Kh^2+8\epsilon .
$$

`ARGUED` 三点二阶差分消去常数与线性项。背景差分落在 $[-Kh^2,Kh^2]$，用二次函数即可取遍。读数误差在差分上落在 $[-4\epsilon,4\epsilon]$，也能取遍。因此两个模型的全部差分区间恰相隔上述平移量。若区间相交，任取共同差分，两组三点数组余下的差是仿射函数，可由背景吸收。等号处也有共同记录。以 $p^k=2,\ h=(\log3-\log2)/4$ 为例，用 $Z<0.04614$ 得 $JL_b(h)>0.230848$。若已标定 $K\le10$ 且每个 $G$ 读数误差至多 $0.00316$，则三点足以区分。换成原始奇模式概率，每处误差至多 $0.00158$ 即可。

<a id="mirror-four-midpoint-prime-corners"></a>

**把连续中点圆换成四个方向，素数折点会呈现什么形状？** `MODEL` 在[零点钟的奇偶读数](#mirror-midpoint-rh-parity-clock)中，均匀相干制备四个带符号的中点角 $\theta_j=\delta+j\pi/2$，$j=0,1,2,3$。标定各点的延迟 $T+a\cos\theta_j$，测量四点傅里叶模式与圆偏振，再去掉已知的绕数和偏振模式平移。模四读数仍能判定余下模式的奇偶性。记 $R=2a$，$c=\cos\delta,\ s=\sin\delta$，取 $0\le\delta\le\pi/4$。半周平移交换两对相对中点，故

$$
G_{4,\delta}(R)=1-2P_{\rm odd}(R/2)=\tfrac12\bigl(M(cR)+M(sR)\bigr).
$$

`ARGUED` 在 $\delta=0$ 方位，$M(R)=2G_{4,0}(R)-1$；在 $\delta=\pi/4$ 方位，读数直接为 $M(R/\sqrt2)$。若 $c>s>0$，第一个素数折点位于 $R=(\log2)/c$，对应的右导数减左导数为 $cJ_2/2$，其中 $J_2=\log2/(Z\sqrt2)$。第二处是 $(\log2)/s$ 与 $(\log3)/c$ 中较早的一处；若重合则两项跃幅相加。例取 $c=4/5,\ s=3/5$，前两处依次为 $5\log2/4$ 和 $5\log2/3$，均来自素数二，第二处跃幅是第一处的 $3/4$。当两速率相等时，首处的完整跃幅为 $cJ_2$。相同的零点输入，连续圆给[二分之三次幂的起始项](#mirror-midpoint-parity-prime-abel)，四个方向给一阶导数跃变。差别可以通过改变同一实验的中点制备来检验。

<a id="mirror-four-angle-clock-inverse"></a>

**从一个固定的四方向观察角连续扫描，能否解开两种延迟的混合？** `MODEL` 在[四中点制备](#mirror-four-midpoint-prime-corners)中取 $0<s<c$，设 $q=s/c$，重新标定横轴得 $D(t)=G_{4,\delta}(t/c)=[M(t)+M(qt)]/2$。若 $M$ 在原点连续且 $M(0)=1$，逐次代入可得

$$
M(t)-1=2\sum_{j=0}^{m-1}(-1)^j[D(q^jt)-1]+(-1)^m[M(q^mt)-1].
$$

`ARGUED` 令 $m\to\infty$，余项消失，因而精确的扫描唯一确定 $M$。若 $D$ 的绝对误差至多 $\epsilon$，又已标定 $|M(u)-1|\le\omega(u)$，截断到 $m$ 次给出误差界 $2m\epsilon+\omega(q^mt)$。

一般正权频谱给出反演放大的明确例子。取 $q=1/3$，两套制备分别从 $3^j$ 中的偶数号和奇数号 $j=0,\ldots,2m-1$ 等概率抽频率，并各自等概率配上正负号。两均值之差是 $\Delta M(t)=m^{-1}\sum_j(-1)^j\cos(3^jt)$。在 $t=\pi/4$，余弦按 $\sqrt2/2,-\sqrt2/2$ 交替，故 $\Delta M(\pi/4)=\sqrt2$。而在混合读数中所有内部频率都抵消，$\Delta D(t)=[\cos(t/3)-\cos(3^{2m-1}t)]/(2m)$，全轴上模至多 $1/m$。由此可见，若允许任意有限偶对称频谱，单凭正权性无法给出与频率范围无关的反演误差保证。若选定书中的 RH 谱，则其原点展开另行提供 $\omega$。

<a id="mirror-midpoint-rotated-grid-mode-error"></a>

**每次把有限采样格转过一个随机角度，能否定量比较它和连续中点圆？** `MODEL` 在[中点零点钟](#mirror-midpoint-rh-parity-clock)中，每次选择 $N\ge3$ 个角 $\delta+2\pi j/N$，$0\le j<N$。偏移量 $\delta$ 在 $[0,2\pi/N)$ 均匀，与本轮频率 $\gamma$ 独立。每次仍在所选的 $N$ 个中点间作相干制备和离散傅里叶测量。按偏振读数去除绕数和方向标记带来的模式平移。设 $b_k(\gamma)$ 是连续相位 $e^{\mathrm i a\gamma\cos\theta}$ 的傅里叶系数。

`ARGUED` 在给定的 $\gamma,\delta$ 下，余数 $r$ 的概率为 $\big|\sum_j b_{r+jN}(\gamma)e^{\mathrm i(r+jN)\delta}\big|^2$，其中 $j$ 遍历整数。这由有限格上的指数正交性得到，各项对固定 $\gamma$ 绝对收敛。对 $\delta$ 平均，所有不同 $j$ 间的交叉项为零。对频率再平均，用各项非负性求和，便有

$$
Q_r=\sum_{j\in\mathbb Z}p_{r+jN},\qquad p_k=\mathbb E|b_k(\gamma)|^2.
$$

令 $N=2B+1$，把余数报告成 $[-B,B]$ 内的代表元。所报分布在窗口内每处均至少为 $p_r$，在窗外为零。因此它与完整角模式分布的总变差距离恰为 $\sum_{|k|>B}p_k$。据[完整配对谱的窗口尾部](#mirror-rh-midpoint-mode-tail)，当 $0<2a<\log2$ 固定时，此距离渐近为 $2a\log B/(\pi^2 ZB)$。同一公式量化两个测量的总体分布差。若每次固定同一采样方位，则相干交叉项会保留。

<a id="mirror-native-fixed-endpoint-midpoint-circle"></a>

**保持起点和终点固定时，§38.18 的 64 个地址可以把中点窗转到哪些方位？** `MODEL` 有符号的端点取 $1,i$，[中点圆](#mirror-right-turn-midpoint-vector)为 $m=j\cos\theta+k\sin\theta$。在固定外部标架内比较[原生双侧旋子](#mirror-ou-ray-native-joint-subgroup)的地址作用。每一步为 $x\mapsto u_s x\bar u_t$，$u_s=(1+s_1i+s_2j+s_3k)/2$，三个符号各取 $\pm1$。合成后仍为 $x\mapsto Lx\bar R$，$L,R$ 在由 24 个 Hurwitz 单位构成的群中。

`ARGUED` 保持 $1$ 强制 $L=R$，再保持 $i$ 强制 $Ri=iR$。单位中只有 $\pm1,\pm i$ 位于 $\operatorname{span}(1,i)$。因此有符号中点只会保持或变成 $-m$。若两个端点只按带标签的射线保持，则 $L=\pm R$，且 $Ri\bar R=\pm i$。与 $i$ 反对易的单位位于 $\operatorname{span}(j,k)$，只有 $\pm j,\pm k$。允许的 $R$ 于是恰在八元四元数群内。它们在 $j,k$ 平面上的作用是两坐标分别取号；对中点射线，即 $\theta$ 模 $\pi$，只剩 $\theta$ 与 $-\theta$ 两种作用。

这些作用均可由合法地址实现。以 $u_{+++}$ 左乘 $u_{+-+},u_{++-},u_{-++}$，依次得到 $i,j,k$。在两侧同步选取同样的两个因子即可分别实现这三种共轭。恒等变换可用一个因子与其逆元配对合成。单步若保持射线 $[1]$，正实部要求两因子相同，而每个这种因子的共轭都把 $i$ 轴送到另一个坐标轴。故没有单个地址同时保持这两条带标签射线。即使任意多步，固定两端的门字也不能把中点 $j$ 送到射线 $[k]$。实验中额外旋转一个观察窗，需要标定实施该旋转的操作。

<a id="mirror-hurwitz-hub-midpoint-rationality"></a>

**两个端站都是有理单位旋子，就能选到一条经过有理单位中点的双段路线吗？** `MODEL` 取起点 $p=1$，终点为[原生中心旋子](#mirror-ou-ray-native-joint-subgroup) $H=(1+i+j+k)/2$。要求两段都是四分之一大圆弧，因此单位中点 $m$ 必须同时正交于 $p,H$。在实数球面上，所有解组成圆。例如 $(i-j)/\sqrt2$ 是其中一点。此处约束的是每段的圆心角。由于 $p\cdot H=1/2$，两段在中点的入射与出射切向内积是 $-1/2$。

`ARGUED` 若 $m$ 是有理单位旋子，写成 $(Xi+Yj+Zk)/D$，其中 $D>0$ 且四个整数无公因子。两条条件给出 $X+Y+Z=0$ 和 $X^2+Y^2+Z^2=D^2$，从而 $D^2=2(X^2+XY+Y^2)$。所以 $D$ 为偶数，$X^2+XY+Y^2$ 亦为偶数。模二检查表明这要求 $X,Y$ 都为偶数，再由 $Z=-X-Y$ 知 $Z$ 为偶数，矛盾。有理射线 $[i-j]$ 的归一化需要 $\sqrt2$。读射影方向的仪器与要求有理单位制备的仪器在这里给出不同的可行性条件。

保持两个带符号端点的原生门字必为与 $H$ 交换的 Hurwitz 单位的共轭。其虚部必须平行于 $i+j+k$，这样的单位只有 $\pm1,\pm H,\pm H^2$。共轭作用在中点圆上留下三个转动。用左、右因子相同且取 $H$ 或 $\bar H$ 的单个合法地址就能实现两个非平凡转动。

<a id="mirror-midpoint-exchanging-endpoints"></a>

**如果仪器允许起点和终点交换，原生门能否把中点 $j$ 送到 $k$？** `MODEL` 在[固定两端的中点实验](#mirror-native-fixed-endpoint-midpoint-circle)中，取 $p=1,\ u=i$，中点位于 $j,k$ 平面的单位圆。先保留端点符号，只允许把两端还原到原来的位置或对调。写门字为 $T(x)=Lx\bar R$。若 $T(1)=i$ 且 $T(i)=1$，就有 $L=iR$ 和 $Ri\bar R=-i$，所以 $R=\pm j,\pm k$。取 $(L,R)=(k,j)$，直接计算得到 $j\mapsto k,\ k\mapsto j$。取 $R=k$ 得到这两个输出的相反数。合上逐点保持端点的两种作用，整个有符号中点圆上恰有 $I,-I,S,-S$，其中 $S$ 交换 $j,k$。

`ARGUED` 若仪器对端点只保留无序的两条射线，逐点保持射线允许两坐标分别换号。再加交换两端的作用 $S$，便得到平面内全部八个带符号的坐标置换。对中点也只读射线时，整体负号不可见，只剩四种变换。所有作用至多需要两个原生地址，因为两个八分体因子的乘积可以分别实现 $1,i,j,k$，左右两侧可独立选择。任一负的轴单位也可由正轴单位的分解取逆得到。单个地址无法把端点射线对保持为同一对：若它固定或交换两条射线，必须有 $Ri\bar R=\pm i$，而每个单步右因子都把 $i$ 轴送到另一个坐标轴。因此 $j\mapsto k$ 可以在两步中实现，此时两端的有序标记也随之改变。

<a id="mirror-hurwitz-hub-midpoint-height"></a>

**有理单位中点要用多大的分母，才能把第二段逼近四分之一圆弧？** `MODEL` 对[原生中心旋子](#mirror-hurwitz-hub-midpoint-rationality) $H=(1+i+j+k)/2$，让首段从 $1$ 到 $m=(Xi+Yj+Zk)/D$，这段严格为四分之一圆弧。设 $D>0$ 且四个整数无公因子。单位条件给 $X^2+Y^2+Z^2=D^2$。若 $D$ 偶，模四看三个平方都必须为偶数的平方，与既约性矛盾。故 $D$ 奇，且 $X+Y+Z$ 奇。于是第二段的重叠与偏离直角的角度满足

$$
|\langle m,H\rangle|=\frac{|X+Y+Z|}{2D}\ge\frac1{2D},\qquad
\left|\arccos\langle m,H\rangle-\frac{\pi}{2}\right|\ge\arcsin\frac1{2D}.
$$

`ARGUED` 令 $D_r+X_r\sqrt2=(3+2\sqrt2)^r$，$r\ge1$。佩尔等式 $D_r^2-2X_r^2=1$ 保证 $m_r=(X_ri-X_rj+k)/D_r$ 恰为单位旋子，$k$ 分量的分子为一保证既约。每一项都有 $\langle m_r,H\rangle=1/(2D_r)$，分母从 $3,17,99$ 开始且无界。中点收敛到 $(i-j)/\sqrt2$。因此误差以 $1/D$ 为最优阶，系数 $1/2$ 在无穷多个分母处精确取到。仪器若报告平方重叠，下界相应为 $1/(4D^2)$。

<a id="mirror-hurwitz-pell-zero-dark-samples"></a>

**用零点钟读 Pell 有理中点时，分母增长会怎样改变样本数？** `MODEL` 对[有理中点](#mirror-hurwitz-hub-midpoint-height) $m_r=(X_ri-X_rj+k)/D_r$，给探测器增加一个已标定的耦合，将 $s=|\langle m_r,H\rangle|^j=(2D_r)^{-j}$ 作为相位延迟，$j=1$ 或 $2$。每次独立抽取宽度一泊松谱的一个零点纵坐标 $\gamma$，只保留平衡干涉仪的暗端点击，条件概率为 $\sin^2(\gamma s/2)$。增益取一，暗计数为零。通过把参考臂的延迟设为零制备对照。这样两种制备都可实施，零延迟是仪器设置。几何路线自身并未给出从内积到相位延迟的转换。

给定等先验风险 $0<\alpha<1/2$，记 $A=\log(1/(2\alpha))$。把本制备代入[最优暗端检验](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-stopped-dark-port)，完整谱所需的最少独立记录数满足
$$
 N_{\rm full}\sim\frac{4ZA(2D_r)^j}{j\log(2D_r)},\qquad
 N_{\rm prefix}\sim\frac{4A(2D_r)^{2j}}{\mathbb E_n\gamma^2}.
$$
第一个式子用完整泊松质量 $Z$ 及首素数前的对数展开，第二个固定一个非空有限前缀，在该前缀内归一。将仪器耦合从内积换为平方时，所需样本数的比值在完整谱下渐近于 $D_r$，在固定有限谱下渐近于 $4D_r^2$。

`CERT` 取 $\alpha=0.05$，用[前 10142 个正高度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)配上负高度，每个高度读作表值两侧各 $3\cdot10^{-9}$ 的闭区间。以下是重新归一的有限谱在两种耦合下的**精确最少记录数**。将 $P_n=\sum_{\gamma>0}2\sin^2(s\gamma/2)/(1+\gamma^2)$ 和 $Z_n=\sum_{\gamma>0}2/(1+\gamma^2)$ 用区间算术累加。取 $p=P_n/Z_n$，用 $\lceil A/[-\log(1-p)]\rceil$ 检验每个整数门槛。

| Pell 分母 $D_r$ | 内积延迟 | 平方延迟 |
|---|---:|---:|
| 3 | 3 | 6 |
| 17 | 6 | 98 |
| 99 | 21 | 32,075 |

<a id="mirror-hurwitz-pell-neighbor-counts"></a>

**只比较两个可制备的有理中点，需要多少次暗端读数？** `ARGUED` 比较相邻的 Pell 中点 $m_r,m_{r+1}$，沿用[已标定的相位延迟](#mirror-hurwitz-pell-zero-dark-samples) $s_r=(2D_r)^{-j}$。在等先验下记 $p_r$ 为 $m_r$ 的暗端概率。由于 $D_{r+1}/D_r\to3+2\sqrt2$，令 $v=3-2\sqrt2$，则 $p_{r+1}/p_r\to c$，完整谱取 $c=v^j$，固定非空零点表取 $c=v^{2j}$。前者来自 $s\log(1/s)$ 的首项，后者来自 $s^2$。两种制备都使用其几何残余提供的非零延迟。

取 $n$ 个独立单比特记录，点击总数对这组二选一实验充分。当 $r\to\infty$ 且 $np_r\to\lambda>0$，两个二项分布在总变差意义下分别趋于均值 $\lambda,c\lambda$ 的泊松分布。逐个计数概率收敛，尾部由有界均值控制。令 $k=\lceil\lambda(1-c)/\log(1/c)\rceil$，泊松似然比在 $k$ 处跨过一。因此最优风险趋于
$$
 R_c(\lambda)=\tfrac12\{\Pr_{\lambda}(K<k)+\Pr_{c\lambda}(K\ge k)\}.
$$
该函数从 $1/2$ 连续降到零。固定 $k$ 时其导数为 $(-\Pr_{\lambda}(K=k-1)+c\Pr_{c\lambda}(K=k-1))/2$，在每段内部严格为负；整阈值处的平局保持连续。趋零也可由相对于两个均值中点的集中性得到。因此若 $R_c(\lambda_c)=0.05$，借助增加样本不会提高最优风险，用 $\lambda_c$ 两侧的固定值夹逼，得最少记录数 $n_{\min}p_r\to\lambda_c$。

| 概率比极限 $c$ | $\lambda_c$ 的区间 | 判向 $m_r$ 的最少点击数 $k$ |
|---|---|---:|
| $v$ | $(7.5435,7.5436)$ | 4 |
| $v^2$ | $(3.9716,3.9717)$ | 2 |
| $v^4$ | $(2.3228,2.3230)$ | 1 |

用 $\Pr_\lambda(K<k)=e^{-\lambda}\sum_{a=0}^{k-1}\lambda^a/a!$ 检验每个区间端点即可复算。表给的是以 $p_r$ 缩放的渐近常数。例如完整谱、内积延迟在风险 $5\%$ 时要约 $7.5435/p_r$ 次记录，明显区别于零延迟参考的 $\log10/p_r$。

<a id="mirror-hurwitz-pell-full-spectrum-sample-bracket"></a>

**平方延迟很小时，如何认证完整谱的样本需求？** `ARGUED` 对[Pell 中点暗端实验](#mirror-hurwitz-pell-zero-dark-samples)，记完整谱 $Y=ZM$、$p=(1-M)/2$。取 $S=1/8$，在 $0<s<S$ 用[首个素数之前的显式方程](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)。写 $V(x)=Y(x)-\tfrac12\sinh x\log x$，则 $V(0)=Z$，且 $V''-V=f$，其中
$$
 f(x)=-2\cosh(x/2)+\frac{e^{x/2}}{2\sinh x}
             -\frac{\cosh x}{x}+\frac{\sinh x}{2x^2}.
$$
在 $(0,S]$ 上 $-2<f<-3/2$。可先消去 $1/(2x)$，再用 $x\le\sinh x\le x\cosh S$、$0\le\sinh x-x\le x^3\cosh S/6$、$0\le\cosh x-1\le x^2\cosh S/2$ 及 $x/2\le e^{x/2}-1\le x e^{S/2}/2$ 夹逼各差项。

令 $r=\sinh s/\sinh S$，$J=1-\cosh s+r(\cosh S-1)$。区间上 $-\partial_x^2+1$ 的零边值格林核 $G(s,x)$ 非负，其对 $x$ 的积分为 $J$，因为 $J$ 两端为零且 $-J''+J=1$。将解写成两端值的齐次插值减去 $\int Gf$，得到
$$
 p(s)=\frac J2+rp(S)+
 \frac{\tfrac12\sinh s\log(S/s)+E}{2Z},
 \qquad -2J\le E=\int_0^S G(s,x)f(x)\,dx\le-3J/2 .
$$
在 $S$ 只需一次谱校准。用前 10142 个正高度的 $Z_n,P_n(S)$ 区间和 $Z<0.04614$，遗漏暗端分子在 $[0,Z-Z_n]$ 中，所以 $P_n(S)/0.04614\le p(S)\le1-(Z_n-P_n(S))/0.04614$，外向舍入给出 $0.59428546<p(S)<0.60015014$。[完整质量界](#mirror-native-paired-heights-at-log-four)

`CERT` 取平方延迟 $s=1/(4D_r^2)$ 和等先验风险 $5\%$，在上式代入 $\inf Z_n\le Z\le0.04614$ 后，以 $\lceil\log10/[-\log(1-p)]\rceil$ 转成记录预算。对 $D_r=17,99,577$，完整谱的最少记录数分别位于闭区间 $[85,87]$、$[1801,1824]$、$[44231,44724]$。对 $D_r=99$，$p(s)$ 位于 $(0.00126161,0.00127822)$。相比之下，该分母的同一前缀单独归一时需要 32,075 次。该区间估计同时使用谱质量及显式方程，适用于按所给零点律独立采样的探测器。

<a id="mirror-native-register-axis-ambiguity"></a>

**把所有地址的六个素数指数分别相加，能否判定三步后回到原来的轴？** `MODEL` 用 §38.18 的平方自由地址 $N\mid30030$ 代表已选的双侧旋子。这里测量的是 $i,j,k$ 的无向轴。右因子对三个轴的置换总是两个相反三循环中的一个。记 $\chi(N)=(N\mid71)$ 为模 71 的勒让德符号。它在地址素数 $2,3,5,7,11,13$ 上依次为 $+,+,+,-,-,-$。若右卦的三个符号为 $\beta_l$，则 $\chi(N)=-\beta_1\beta_2\beta_3$。直接共轭 $i$ 可见，它流向 $j$ 轴当且仅当 $\beta_1\beta_2\beta_3=1$。因此选定三循环的正向后，字中各步的有向步长为 $\chi(N)$ 或统一取其负号，终轴回返恰当这些步长之和模三为零。

`ARGUED` 按时间次序比较两个地址字 $(1,462,1)$ 与 $(14,33,1)$。它们每个地址的左右卦相同，因此带符号起点 $1$ 全程固定。两个字的地址乘积均为 $462$，六个素数寄存器的累计指数完全相同。第一个字的特征为 $(+,+,+)$，直接共轭得到终点 $-i$。第二个为 $(-,-,+)$，共轭得到 $j$。第一个返回 $[i]$，第二个离开它。在固定字长的一步实验中没有回返，二步回返恰当两个特征异号，而这一条件由地址乘积的特征决定。因此三步是相同总账掩盖不同回返的最短字长。结论比较已选择的地址所实施的旋转。运行按优先级选取首个可整除分式的程序还取决于输入寄存器。

<a id="mirror-rational-quarter-midpoint-criterion"></a>

**给定任意两个有理单位端点，怎样判定是否存在精确有理的双段中点？** `ARGUED` 给定 $p,q\in S^3(\mathbb Q)$，记 $c=\langle p,q\rangle=A/B$ 为既约分数，$B>0$。若 $|c|<1$，则两段四分之一大圆弧有有理单位中点，当且仅当正整数 $B^2-A^2$ 的每个模四余三的素因子都出现偶数次。

左乘 $\bar p$ 保持有理坐标、单位长度和内积，把端点化为 $1$ 与 $(c,v)$，其中 $v\in\mathbb Q^3$ 满足 $|v|^2=1-c^2$。所需中点便是 $v^\perp$ 中的有理单位向量。若有这样的向量 $m$，用有理正交反射把 $m$ 送到 $e_3$，$v$ 随之落在坐标平面中，所以 $1-c^2$ 是两个有理平方之和。反之，若 $a^2+b^2=1-c^2$，用反射把 $(a,b,0)$ 送到 $v$，同一反射便把 $e_3$ 送到所需的中点。将等长有理向量 $u$ 送到 $v$ 的反射有公式 $z\mapsto z-2\langle z,u-v\rangle(u-v)/|u-v|^2$，两者重合时用恒等变换。

最后 $1-c^2=(B^2-A^2)/B^2$。若它是有理两平方和，清除分母给出某个平方倍的 $B^2-A^2$ 是整数两平方和。平方倍保持所有素因子指数的奇偶性。[冻结的自然数两平方和分类](lean:D5/S3/PrimeForms/SumTwoSquaresClassification.eq_sq_add_sq_iff_even_factorization)于是给出上述判据，也保证反向构造所需的平方表示。若 $q=\pm p$，可直接选 $p\,i$ 为中点。比如 $c=1/2$ 留下素因子 $3$ 的奇指数，得到[中心旋子障碍](#mirror-hurwitz-hub-midpoint-rationality)。对 $p=1,\ q=(2+i+2j)/3$，$B^2-A^2=5$，$k$ 就是一个有理单位中点。

<a id="mirror-native-quarter-midpoint-census"></a>

**§38.18 的原生端点中，哪些可以通过两段有理四分之一弧相连？** `ARGUED` 将起点 $p$ 和终点 $q$ 取自 24 个有符号 Hurwitz 单位，左乘 $\bar p$ 即化为从 $1$ 到相对单位 $\bar p q$。若该单位为 $\pm1$，原生中点有六个，即三个虚坐标轴的两种符号。若终点为带符号的虚坐标轴，中点有四个，即另两轴的两种符号。其余 16 个半整单位均由[中心旋子的奇偶性论证](#mirror-hurwitz-hub-midpoint-rationality)排除。改变分量符号保持该论证。因此 $24^2=576$ 个有序端点对中，有 $24\cdot 8=192$ 个容许有理单位中点。若端点只认射线，则 $12^2=144$ 对中有 $48$ 对。

`CERT` 每个起点的 64 个单地址有不同的权重。以 $p=1$ 为例，输出 $1$ 的有 8 个，各个虚轴单位有 4 个，实部 $+1/2$ 的各单位有 3 个，实部 $-1/2$ 的各单位有 1 个。故一步地址中有 32 个的端点可以用两个有理四分之一弧连接。复算可将每个符号三元组 $s$ 写为 $u_s=(1+s_1i+s_2j+s_3k)/2$，对八种 $s$ 与八种 $t$ 各取一遍，统计 $u_s p\bar u_t$ 的四个倍整坐标。在任一原生起点，相对的一步分布相同，因为原生单位的共轭会置换八个单侧因子。

对均匀选择的两条地址，第一步恰走四分之一弧有 24 种，第二步也有 24 种，合计 $576$ 个有序字，占 $4096$ 个字的 $9/64$。每个可行的有向几何中点与终点组合有 $4\cdot4=16$ 个字。返回 $p$ 和到达 $-p$ 各有 96 个字，到达与 $p$ 正交的六个原生终点各有 64 个字。最后这 $384$ 个字的两条切线还在中点正交，因为入射与出射切线的内积为 $-\langle p,q\rangle$。

<a id="mirror-rational-quarter-path-denominator"></a>

**若两个有理端点之间没有精确的有理双段路线，多走几段一定能补上吗？** `ARGUED` 这里每一站均须是有理单位旋子，相邻两站的实内积为零。对于一步 $x\to y$，相对旋子 $\bar x y$ 是有理纯虚单位。在既约表示中，三个虚分量分子的平方和等于分母的平方。偶分母会由模四同余强制三个分子全偶，故既约分母必奇。任意有限条这样的路线从 $p$ 走到 $q$，其各步相对旋子依次相乘恰为 $\bar p q$。四元数乘法只用整系数，奇分母的乘积约分后仍有奇分母。

因此从 $1$ 经此类步进，任意有限步都到不了 $H=(1+i+j+k)/2$。这与[实球面上的中点圆](#mirror-hurwitz-hub-midpoint-rationality)及有理近似并存。也有端点在多走一步后就能精确相连。取 $u=(3+4i)/5,\ w=(1+2j+2k)/3$，则 $\langle u,w\rangle=1/5$，所以单段不可行。由[两平方和判据](#mirror-rational-quarter-midpoint-criterion)，$5^2-1=24$ 的素因子 $3$ 具有奇指数，双段亦不可行。三段路线 $u\to j\to i\to w$ 各相邻端点恰好正交。这个端点对在上述有理路径规则下所需的最少段数是三。

<a id="mirror-hurwitz-hub-station-error"></a>

**如果终站方位只标定到一个误差角，两段有理正交弧的障碍还能被检出吗？** `MODEL` 首站固定为 $1$，名义终站为 $H=(1+i+j+k)/2$，中点限于[分母至多 $B$ 的有理纯单位](#mirror-hurwitz-hub-midpoint-height)。对给定的 $m$，真实终站 $H'$ 若与它正交，所需的最小方位偏移为 $\arcsin|\langle m,H\rangle|$。这是 $H$ 到单位球上 $m^\perp$ 截面的球面距离。把 $H-\langle m,H\rangle m$ 归一化便得到最近的实单位终站。

`ARGUED` 因 $|\langle m,H\rangle|\ge1/(2B)$，小于 $\delta_B=\arcsin(1/(2B))$ 的标定误差排除所有这样的中点。若 $B=3,17,99,\ldots$ 为佩尔族分母，该族中点恰有重叠 $1/(2B)$。因此允许实单位终站时，偏移恰等于 $\delta_B$ 即可实现两段精确正交。

若真实终站也限为有理单位，临界点的结论会改变。在这些佩尔分母处，达到临界角要求投影的归一化因子为 $2B/\sqrt{4B^2-1}$。由于 $4B^2-1$ 严格位于相邻整数平方 $(2B-1)^2$ 与 $(2B)^2$ 之间，非零有理投影的归一化不是有理点。另一方面，截面 $S^3\cap m^\perp$ 包含有理点 $1$。穿过该点的有理直线与单位球的第二交点为有理点，用这些直线逼近实直线表明有理点在截面上稠密。因此在佩尔分母处，允许的角度只要严格大于 $\delta_B$，便能找到满足标定精度的有理终站。

<a id="mirror-two-leg-joint-denominator-bound"></a>

**允许两段都偏离正交，能否在同样的分母预算下做得更好？** `MODEL` 保持端点 $1,H=(1+i+j+k)/2$，取既约有理单位中点 $m=(W+Xi+Yj+Zk)/D$。把两段端站重叠的最大绝对值作为误差

$$
E(m)=\max\left\{\frac{|W|}{D},\frac{|W+X+Y+Z|}{2D}\right\}.
$$

`ARGUED` 四平方之和为 $D^2$。若 $D$ 奇，则四个分子的和为奇数，故 $E(m)\ge1/(2D)$。若 $D$ 偶，模四的约束和既约性强制四个分子全奇，继而模八可知 $D$ 是奇数的两倍。于是 $|W|\ge1$，故 $E(m)\ge1/D$。

两界都有无穷多个取等例。令 $D_0^2-2X^2=1$ 为[纯中点族](#mirror-hurwitz-hub-midpoint-height)中的佩尔解，$D_0$ 奇。在分母 $D_0$ 取 $m=(Xi-Xj+k)/D_0$，首段严格正交而第二段的重叠为 $1/(2D_0)$。将它用法向量 $1-H$ 的欧氏反射交换两个端点，得到

$$
m'=\frac{1+(2X-1)i-(2X+1)j+k}{2D_0}.
$$

此时第二段严格正交，首段的重叠为 $1/(2D_0)$。分子含一，故新分母 $2D_0$ 已既约。这个反射的行列式为 $-1$，原生双侧门的行列式为 $+1$。若只需把给定的纯中点 $m$ 变为 $m'$，单个合法地址 $x\mapsto\bar H x\bar H$ 就够了。对纯虚 $x$，直接展开可得它与上述反射在 $x$ 上的值相同。该地址把 $1$ 送到 $-H$，把 $H$ 送到 $\bar H$。

<a id="mirror-rational-quarter-path-three-classes"></a>

**除了判定从 $1$ 能走到哪一侧，还能为每个起点标记所有有理正交步必定保持的量吗？** `ARGUED` 记 $\mathbb Z_{(2)}$ 为能够用奇分母表示的有理数。单位四元数群 $S^3(\mathbb Q)$ 中，四个坐标均在 $\mathbb Z_{(2)}$ 的元素组成子群 $K$。乘法和共轭取逆都保持这一性质。[每条有理四分之一弧的相对旋子](#mirror-rational-quarter-path-denominator)属于 $K$。

取 $H=(1+i+j+k)/2$。共轭 $x\mapsto Hx\bar H$ 循环置换三个虚坐标，故保持 $K$。设有理单位旋子 $x$ 的既约分母为偶数。由模四与模八的平方余数，该分母是奇数的两倍，四个分子全奇。因此 $2x=(a,b,c,d)$ 的四坐标在 $\mathbb Z_{(2)}$ 中为奇数，取模四时按奇分母的逆元计算。$\bar H x$ 与 $H x$ 的实部分别是

$$
\frac{a+b+c+d}{4},\qquad \frac{a-b-c-d}{4}.
$$

两个分子均偶，其和为 $2a\equiv2\bmod4$，故恰有一个分子是四的倍数。每个乘积的其他分量，其分子均与该实部分子模四相同或相反。相应符号和只在偶数个位置变号，或整体取负。因而 $\bar Hx,Hx$ 恰有一个在 $K$。由于 $H^3=-1\in K$ 而 $H,H^2\notin K$，得到三个互异陪集 $K,HK,H^2K$。$H$ 规范化 $K$ 且这三个陪集覆盖全群，所以 $K$ 正规，陪集在乘法下构成三阶循环群。

每一步的相对旋子都在 $K$，故沿有理正交步的路径这个三值标签恒定。在 24 个原生单位内，每类恰有 8 个。同类两点的相对旋子在八元四元数群中，可以用至多两段原生四分之一弧连接。对于全部有理单位旋子，这里的论证给出标签相同这一必要条件。

<a id="mirror-hub-two-paths-same-transport"></a>

**两个端站和全部方向输运都已确定，随身钟还可能区分路线吗？** `MODEL` 在单位圆球 $S^3$ 取 $p=1,\ q=H=(1+i+j+k)/2$。用 $m=i$ 或 $m'=-(i+2j+2k)/3$ 作中点，每段沿短大圆弧行走。两条首段都是四分之一弧。第二段的端点重叠分别为 $1/2$ 与 $-5/6$，所以两条总弧长分别是 $L=\pi/2+\pi/3$ 和 $L'=\pi/2+\arccos(-5/6)$。

`ARGUED` 在非对径端点 $x,y$ 间，圆度规的平行输运为 $P_{xy}(v)=v-\langle v,y\rangle(x+y)/(1+\langle x,y\rangle)$，其中 $v\perp x$。将首段和第二段各代入一次，两种中点在起站切向基 $i,j,k$ 上都给出同一个矩阵。按 $1,i,j,k$ 的环境坐标书写，它的三列是

$$
\frac16
\begin{pmatrix}
-5 &-1 &-1\\
3 &-3 &-3\\
1 &5 &-1\\
1 &-1 &5
\end{pmatrix}.
$$

因此携带任意多个初始方向并在终站读取，都得到相同的平行输运。在静态乘积时空 $dt^2-ds_{S^3}^2$ 中另作计时实验。规定共同的出发和重逢时刻，实验室总时长 $T>L'$，每条路线分别以恒定空间速率走完，转角处允许瞬时改变方向。两只钟分别累计 $\sqrt{T^2-L^2}$ 与 $\sqrt{T^2-(L')^2}$，后者更小。这个钟差来自明确给定的度规、行程和速度协议。

<a id="mirror-rational-quarter-components"></a>

**同一个标签能保证两个有理测站之间存在有限条正交弧吗？** `ARGUED` 可以。[三个标签](#mirror-rational-quarter-path-three-classes)给出的就是连通分支。这里允许所有有理单位四元数作为有符号测站。令 $G=S^3(\mathbb Q)$，令 $N$ 为全体有理纯单位四元数生成的子群。从 $1$ 起逐次右乘这些生成元，恰好遍历从 $1$ 经有限步可达的点，因为 $\langle p,q\rangle=\operatorname{Re}(p^{-1}q)$。共轭保持实部和范数，所以 $N$ 正规，又因它含有 $i,j$ 而非中心。

用 $G_2$ 表示哈密顿四元数在 $\mathbb Q_2$ 上的范数一群。这里可用 Margulis 的正规子群定理，取原定理中的有限指数子群为 $G$ 本身。唯一的有限分歧素数是 $2$。在 $\mathbb Q_2$ 上，若四平方和为零，清分母并约去公因子后有奇坐标。模四迫使四项全奇，模八的和便为四，矛盾。在奇素数 $\ell$ 处，平方剩余集合与负一减平方剩余集合各有 $(\ell+1)/2$ 个元素，必有交点。方程 $x^2+y^2=-1$ 在模 $\ell$ 下有解且有非零偏导，由 Hensel 引理可提升，给出范数的非零迷向量。故这些处的代数分裂。Margulis 的定理遂给出 $N=G\cap W$，其中 $W$ 是 $G_2$ 的开子群。开子群也是闭集，所以 $N=G\cap\overline N$，闭包取在 $G_2$ 中。[Margulis，定理 1](https://www.mathnet.ru/eng/dan43603)

现在计算这个闭包。令 $K_2$ 为四坐标均在 $\mathbb Z_2$ 的范数一子群。纯有理单位的分母为奇数，故 $\overline N\subset K_2$。对 $x\in K_2$，模四恰有一个奇坐标。左乘 $\{\pm1,\pm i,\pm j,\pm k\}\subset N$ 中的元素可将它移到实部并使其为 $1\bmod4$。模八的范数条件表明，三个虚坐标中为 $2\bmod4$ 的有零个或两个。单位元、$((i+2j+2k)/3)i$ 及后者在 $H,H^2$ 下的共轭给出全部四种情形。因此 $N$ 命中 $K_2$ 在模四下的每一种剩余类。

设已逼近到模 $2^r$，$r\ge2$。置 $t=2^{r-1}$。对 $e=i,j,k$ 有

$$
C_e=\frac{1-t^2+2te}{1+t^2}\equiv 1+2^r e\pmod{2^{r+1}}.
$$

取与 $e$ 垂直的坐标单位 $f$，则 $f^{-1}C_e$ 是纯单位，故 $C_e\in N$。剩余因子 $1+2^rz$ 的范数为一给出 $\operatorname{Re}z=-2^{r-1}\lVert z\rVert^2$。下一位实部已定，三个 $C_e$ 的乘积能校正三个虚部的任意下一位。由归纳，$\overline N=K_2$，再取全局交集得 $N=G\cap K_2=K$。于是同标签的两个测站之间必有一条有限有理正交路径。逐位逼近在证明中确定的是闭包；有限路径的存在还用到了正规子群定理。此论证没有给出所需步数的上界。

<a id="mirror-hub-full-transport-mates"></a>

**读出整个标架的输运后，中间测站还剩多少种可能？** `ARGUED` 在[两路同输运](#mirror-hub-two-paths-same-transport)的实验中取 $p=1$，$q=H=1/2+h$，$h=(i+j+k)/2$。每段都沿短大圆弧。把纯有理单位测站写成 $m=(4t/3)h+v$，其中 $t=m\cdot h$，$v\perp h$。将实测输运接上从 $q$ 直返 $p$ 的公共弧，在 $T_pS^3$ 得旋转 $U$。用有序基 $i,j,k$ 取叉积。把前节的逐弧输运公式依次用于三条边，得 $U$ 的 Cayley 向量

$$
w=\frac{m\times h}{3/2+t},\qquad
U=(I+[w]_\times)(I-[w]_\times)^{-1},\qquad [w]_\times a=w\times a.
$$

因此完整的定向输运给出 $w$。设 $u=1+t>0$，则 $\lVert w\rVert^2=-1+3u/(u+1/2)^2$。两条路线有相同的 $w$ 时，比较其平方长度，可得 $u'=u$ 或 $uu'=1/4$。给定 $u$ 后，向量 $v=(4/3)(u+1/2)(h\times w)$ 唯一。于是另一中点由下式给出：

$$
u'=\frac1{4u},\qquad v'=\frac v{2u},\qquad
m'=\frac{4(u'-1)}3 h+v'.
$$

这个变换保持有理性。由 $3/4-(u'-1)^2=(3/4-(u-1)^2)/(4u^2)$ 得 $m'$ 仍是单位，又由 $u'+1/2=(u+1/2)/(2u)$ 得它产生同一 $w$。再施一次返回 $m$。所以每个可达输运恰有两个有理测站，固定纬度 $t=-1/2$ 上恰有一个。平行于 $h$ 的两个实单位点的坐标含 $1/\sqrt3$，不属于有理测站。

[Pell 路径](#mirror-hurwitz-hub-midpoint-height)给出一个可以计时的区别。若一条路有 $t=1/(2D)$，另一条路便有 $t'=-(3D+2)/(2(2D+1))$。增大 $D$ 时，第一条的第二段趋于四分之一大圆，另一条的第二段趋于 $\arccos(-3/4)$，约 $138.6^\circ$。每一对的全标架输运都相同。测量第二段端点的有符号内积或已校准的弧长，就能区分两路。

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
