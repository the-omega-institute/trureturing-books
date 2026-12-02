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

<a id="mirror-reunion-four-strip-zero-sign-test"></a>

**上述符号差在一个具体延迟和有限读数精度下能测出来吗？** 取[四列换序探针](#mirror-reunion-zero-spectrum-field)的 $s=3/20$。经过面积归一化，单个正负纵坐标对的信号为

$$
K(t)=\frac{\sin t-2\sin(3t/4)+2\sin(t/4)}{4t},\qquad t=s|\gamma|.
$$

`CERT` 用 $\gamma_1=14.134725142\pm3\cdot10^{-9}$ 得 $-0.015994<K(s\gamma_1)<-0.015993$。同一延迟下，完整中心谱的读数却在 $(0.02240,0.02549)$。因此给定两种制备之一，归一化读数即使有至多 $0.018$ 的绝对误差，两个可能区间仍然分离。例如以 $0.003$ 作门槛即可分类。

复算时将前 $10142$ 个正纵坐标分别包在表值的 $\pm3\cdot10^{-9}$ 区间，以向外舍入累加 $Z_n=\sum 2/(1+\gamma^2)$ 与 $N_n=\sum 2K(s\gamma)/(1+\gamma^2)$。得到 $0.04586940495<Z_n<0.04586940499$ 与 $0.00110121561<N_n<0.00110121563$。由四列余弦的带符号积分，$|K|\le1/4$。将未列分子的绝对值界为 $(0.04614-\inf Z_n)/4$，再用 $Z\in[\inf Z_n,0.04614]$ 除整个分子区间即可。[完整中心谱的质量界](#mirror-native-paired-heights-at-log-four)

<a id="mirror-reunion-raw-frequency-radius"></a>

**若噪声界给在仪器原始端口上，最近的两条路线相差多少？** 沿用[频率探针](#mirror-reunion-column-fourier-noise)的单位振幅与归一化。令 $n=2K+1\ge3,\ s_k=\operatorname{sinc}(\pi k/n)$，在正负共轭频率上一起计算误差范数。在未经列宽校正的读数 $Z_k$ 上，最近两条不同路线的距离为

$$
d_1=\frac1n\sqrt{\sum_{k=-K}^K s_k^2}.
$$

`ARGUED` 仅一列高度相差一时，每个归一化傅里叶系数之差的模均为 $1/n$，所以恰得 $d_1$。只要有一个竖直步，这种配对就可实现。其他整数高度差若平方和至少为二，Parseval 恒等式给出原始读数距离平方至少为 $2q/n$，其中 $q=s_K^2$。

比较两界可用 $g(y)=\operatorname{sinc}^2(\sqrt y)=2\int_0^1(1-v)\cos(2v\sqrt y)\,dv$。在 $0\le y\le(\pi K/n)^2$ 上，余弦项关于 $y$ 的二阶导数在内点与 $\sin z-z\cos z$ 同号，其中 $z=2v\sqrt y\in[0,\pi]$，该量从零开始且导数为 $z\sin z\ge0$。故 $g$ 凸，其值在端点连线下方。取 $y=(\pi k/n)^2$ 并对全部频率平均，得到 $\sum s_k^2/n\le1-(1-q)(K+1)/(3K)\le(2+q)/3<2q$；最后一步用 $q>4/\pi^2>2/5$。因此改变多列或增大整数差均不能缩短距离。原始读数误差小于 $d_1/2$ 时真实路线唯一，在等号处取最近两条路线的中点就产生歧义。

<a id="mirror-four-leg-linear-lapse-clock"></a>

**若实验室各处的静止钟率不同，原来的四段换序还给出相同固有时吗？** `MODEL` 在[四段重逢实验](#mirror-reunion-path-field-gradient)上用静态度规 $d\tau^2=N(x)^2dt^2-dx^2-dy^2$，取 $c=1$，并令 $N(x)=1+gx>0$ 于整个装置。固定每种移动的坐标速度曲线和坐标历时，使每一段均为类时。$XYYX$ 与 $YXXY$ 仍在同一个时空事件重逢，并各横穿两个水平列区间一次。水平贡献因时空度规与 $y,t$ 无关而逐列相等。两条竖直步的放置不同，第一条路线的两步都在 $x=a$，第二条分别在 $x=0,2a$。

`ARGUED` 令一段竖直运动的坐标速度为 $v(t)$，历时 $h$，写 $W(N)=\int_0^h\sqrt{N^2-v(t)^2}\,dt$。第一只钟减第二只钟的读数为 $\Delta\tau=2W(1+ga)-W(1)-W(1+2ga)$。若竖直段实际发生位移且 $ga\ne0$，则 $W''(N)=-\int_0^h v(t)^2/(N^2-v(t)^2)^{3/2}\,dt<0$，所以 $\Delta\tau>0$。在零梯度附近展开得到

$$
\Delta\tau=(ga)^2\int_0^h\frac{v(t)^2}{(1-v(t)^2)^{3/2}}\,dt+O((ga)^3).
$$

例如在理想瞬时启停而途中 $v=3/5$ 的方案中，二次项系数为 $45h/64$。这里的一阶项相消依靠两条路线的竖直段平均位置相同。即使时空平直，也能实现此计时实验：当 $g\ne0$ 时取惯性坐标 $T=(x+1/g)\sinh(gt),\ \xi=(x+1/g)\cosh(gt)-1/g$，原度规就化为 $dT^2-d\xi^2-dy^2$。实验改变了静止观察者及其控制的世界线。单凭这项重逢钟差不能确定时空曲率。

<a id="mirror-three-station-first-prime-inverse"></a>

**三处钟率都未知时，全谱的第一个素数尖点能识别哪只钟？** `MODEL` 设两端与中央的常数钟率为 $N_-,N_+,N_c>0$，共用已标定的延迟单位。每一处单独测量同一中心、宽度一的泊松零点谱均值 $M(sN)$，保留带符号的组合 $C(s)=M(sN_-)+M(sN_+)-2M(sN_c)$。这里 $M(t)=Z^{-1}\sum_{\gamma>0}2\cos(\gamma t)/(1+\gamma^2)$，零点按重数计。探测器对驻留时间的相位耦合和各通道的绝对增益属于实验标定。书中冻结的经典 RH 声明给出临界线位置，谱使用零点的实际虚部。[冻结声明](https://github.com/the-omega-institute/trureturing/blob/ff409e59b8acf5f6afc39e42e69426c07693a0bf/D5/S3/Zeros/GRH.lean#L18) · [全谱显式公式的正延迟跃变](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`ARGUED` 将相同速率 $r$ 的权重相加，记 $w_r=\mathbf1_{N_-=r}+\mathbf1_{N_+=r}-2\mathbf1_{N_c=r}$。若仍有非零权，令 $R$ 为其中最大速率。曲线第一个正延迟斜率跃变必在 $u=\log 2/R$，因为其余项的自变量均小于 $\log2$。以右导数减左导数，跃幅为 $J=w_R R\log 2/(\sqrt2 Z)$。位置给出 $R$，带符号的跃幅给出整数 $w_R$。扣除整条 $w_R M(sR)$ 后，再从余曲线取第一个正尖点。对每个非零权做一次便恢复全部可见速率。如果只记录每次余曲线的首个尖点位置和跃幅，三个互异速率在最坏情况下确需三次。固定两个较高速率及其权重，较低的第三速率可在下方连续移动，前两条记录保持原值。一次尖点记录需要能读取单侧斜率的总体延迟扫描。任何有限零点表的余弦和都是光滑函数。

三速率互异时，权重 $-2$ 标出中央，两端以无序对出现。两端速率相等而中央不同，权重为 $+2,-2$。中央与一端相等而另一端不同，权重为 $-1,+1$，其中 $-1$ 标出中央与重合端。三者全相等时 $C$ 恒为零，每个共同正速率都相容。原曲线上的其他素数尖点可能完全抵消。例如取 $N_-=N_+=2,\ N_c=4$，在 $s=\log2$ 处遇到 $4$ 和 $16$。由于 $2\Lambda(4)/\sqrt4=4\Lambda(16)/\sqrt{16}=\log2$，总跃幅为零。逐次扣除法依旧从 $\log2/4,\log2/2$ 识别两种速率。

<a id="mirror-three-station-origin-and-anchor"></a>

**原点读数能省去一次尖点扫描吗？还需保留哪个站点的标签？** `ARGUED` 对[三站带符号读数](#mirror-three-station-first-prime-inverse)，完整零点谱在原点的 $M(t)=1+t\log t/(2Z)+O(t)$ 给出一个速率读数
$$
 S=2Z\lim_{s\downarrow0}\frac{C(s)}{s\log s}=N_-+N_+-2N_c=\sum_r w_r r .
$$
三种速率互异时，从前两个余曲线尖点得到 $(r_1,w_1),(r_2,w_2)$。第三个权重是 $w_3=-w_1-w_2$，其速率是 $(S-w_1r_1-w_2r_2)/w_3$。若前两个权重之和为零，则三钟的权重模式已经穷尽，无需第三个速率。对仅有两种不同速率的已知情形，首个尖点和 $S$ 已足够。三个互异时，一个尖点加 $S$ 在一般情形仍有二义。例如中央速率为 $4$，端点为 $1,3$ 或 $3/2,5/2$，两个配置的首个尖点及 $S=-4$ 完全相同。这里计数的是总体曲线的特征，各特征本身都需要一组延迟测量。[原点的对数展开](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)

完整 $C$ 对交换两端始终不变。另行保留有标签的负端通道 $M(sN_-)$ 的一个首尖点 $u_-$，即得 $N_-=\log2/u_-$，从而确定端点顺序。若 $C\equiv0$，这也给出三只钟共有的速率。在有界先验 $N_-\le B$ 下，甚至可以只保留一次有标签的总体均值。局部显式公式的解析余项给出 $M'(t)=\log t/(2Z)+O(1)$，故存在 $t_0>0$ 使 $M$ 在 $(0,t_0)$ 上严格递减。选择 $0<s<t_0/B$，即可在已知的单调区内由 $M(sN_-)$ 反演。对两个候选端速率 $a,b$，该单点读数绝对误差小于 $|M(sa)-M(sb)|/2$ 即足以辨别。仅保留 $C$ 时，任何精度都无法定出不同端率的排列。

即使三站的绝对钟率及标签均已确定，中间的场仍有自由度。在静态空间弧长坐标 $x=-h,0,h$，已刊例中的正钟率函数 $1+z/4$ 与 $1+z/4+z^2(1-z^2)/8$（$z=x/h$）在三站逐点一致。在 $-N^2dt^2+dx^2$ 中，它们在中央的标量曲率分别为零与 $-1/(2h^2)$，所以本节的所有驻留谱均值及尖点都一致。这些观测检验站点钟率，沿路径的固有时还依赖中间的度规与世界线。[三只静止钟的曲率例](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-static-three-clock-curvature)

<a id="mirror-three-station-common-drift-resolution"></a>

**两只或三只驻留钟怎样在三个有限延迟上消去仪器漂移？** `MODEL` 在每个标号钟道 $i$ 同步测量 $s_j=u+jh$（$j=-1,0,1$，$u>h>0$）。五项合在一条记录中，$y_{ij}=M(N_i s_j)+d(s_j)+a_i+b_i s_j+e_{ij}$。公共加性漂移 $d$ 在各钟道上相同，$a_i,b_i$ 分别为各道未知的零点和线性漂移，原始读数各有 $|e_{ij}|\le\epsilon$。采用[三站谱均值](#mirror-three-station-first-prime-inverse)的共同增益标定。令 $K_i=y_{i,-1}-2y_{i,0}+y_{i,1}$。差 $K_i-K_l$ 同时消去公共漂移和各道线性项，其误差至多 $8\epsilon$。公共漂移可以任意光滑，三处的值可以由二次多项式插值。若每道还叠加二阶导数绝对值至多为 $L_i$ 的余项，差值误差再加 $(L_i+L_l)h^2$ 即为充分界。

`ARGUED` 对两个指定的钟率配置，以 $F_{ij}$ 记它们理论净读数的差，令 $k_i=F_{i,-1}-2F_{i,0}+F_{i,1}$，$W=\max_i k_i-\min_i k_i$。允许上述公共漂移与各道仿射项后，两个无噪声配置在原始读数最大范数下的最小距离恰为 $W/8$。任意一对行之差再作三点差分，绝对系数和为八，给出下界。取 $m=(\min k_i+\max k_i)/2$，选一条二阶差分为 $m$ 的公共漂移。余下第 $i$ 行有二阶差分 $k_i-m$，减去一条仿射函数就可留下 $(1,-1,1)(k_i-m)/4$，达到下界。因此允许各读数独立取任意有界误差时，保证区分两配置的充要条件为 $W>16\epsilon$。等号时两组最近无噪声记录的中点就是共同记录。一个钟道的任何三点模板都可被公共漂移吸收；只有两个延迟时各道仿射项可吸收任何差异。至少两道和三个同步延迟才可能在此模型下区分速率配置。

<a id="mirror-three-station-prime-drift-margin"></a>

**三个有限延迟能否可靠地给快、慢钟道标号？** `CERT` 只在两个候选速率 $1,2$ 之间裁决。取 $u=\log2/2,\ h=1/8$，使用[同步三次测量](#mirror-three-station-common-drift-resolution)和完整宽度一泊松零点谱。记 $Q_r=M(r(u-h))-2M(ru)+M(r(u+h))$，$D=Q_2-Q_1$。快速通道的自变量在扫描区间穿过 $\log 2$，下一个尖点 $\log3$ 在其外；慢通道的区间整个处在首个素数之前。有限差分也含平滑部分。它判断的是这两种速率模板。

对[表列的前 10142 个正零点高度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)，在每个表值两侧各留 $3\cdot10^{-9}$，用外向舍入累加 $Z_n=\sum w_\gamma$、$P_n=\sum w_\gamma f(\gamma)$，其中 $w_\gamma=2/(1+\gamma^2)$ 且
$$
 f(\gamma)=-4\cos(2u\gamma)\sin^2(h\gamma)+4\cos(u\gamma)\sin^2(h\gamma/2).
$$
这给出 $0.04586940495<Z_n<0.04586940499$ 和 $0.05441077<P_n<0.05441079$。由 $|f|\le8$，未观测分子绝对值至多 $8(0.04614-\inf Z_n)$。用 $Z\in[\inf Z_n,0.04614]$ 除整个分子区间，得 $1.13233<D<1.23341$。只采用此前缀并重新归一时，则有 $1.18620<P_n/Z_n<1.18622$。[完整谱质量上界](#mirror-native-paired-heights-at-log-four)

若两道的速率顺序是 $(2,1)$ 或 $(1,2)$，观测 $K_1-K_2$ 的符号即可标号。各原始读数的绝对误差 $\epsilon<D/8$ 时保证成功，这也是允许任意公共漂移与各道独立仿射漂移时的精确阈值。三道中恰有一只速率为 $2$ 时，选 $K_i$ 最大的一只，同样在 $\epsilon<D/8$ 时保证选对；任意两种快钟位置在边界处均可产生相同记录。若还需区分三钟全为 $1$ 与指定站点为 $2$，精确阈值变为 $D/16$。因此对完整谱，原始误差分别小于 $0.14154$ 和 $0.07077$ 就已足够。此界适用于已给定的两个速率，要求各道同步且增益已经校准。

<a id="mirror-three-station-drift-channel-bounds"></a>

**三个曝光的误差和各钟道的漂移曲率不同时，如何检验一组候选钟率？** `ARGUED` 沿用[同步差分](#mirror-three-station-common-drift-resolution)记号。设每项原始误差分别在 $[-\epsilon_{ij},\epsilon_{ij}]$ 内，每道独立的平滑漂移满足 $|d_i''|\le L_i$，其零点和一阶趋势任意，另有一条任意的公共漂移。给候选速率配置 $A$ 算出理论二阶差分 $Q_i^A$。每道独立误差折算为
$$
 t_i=\epsilon_{i,-1}+2\epsilon_{i,0}+\epsilon_{i,1}+L_i h^2 .
$$
于是记录 $K_i$ 与配置 $A$ 相容，当且仅当各闭区间 $[K_i-Q_i^A-t_i,\ K_i-Q_i^A+t_i]$ 有公共点。公共点就是公共漂移的二阶差分。三点差分对 $d_i''$ 的权为面积 $h^2$ 的三角形，常数二阶导数可实现整段 $[-L_i h^2,L_i h^2]$；独立曝光误差也实现相应整段。各道剩余的零二阶差分由仿射项拟合。这给出原始三个读数的完整相容性检验。

令 $k_i=Q_i^A-Q_i^B$。两种配置可产生共同记录，当且仅当区间 $[k_i-2t_i,k_i+2t_i]$ 共交。实直线的有限个闭区间共交等价于两两相交，故保证区分恰需存在一对 $i,l$ 满足 $|k_i-k_l|>2(t_i+t_l)$。例如用[素数 2 窗口](#mirror-three-station-prime-drift-margin)，测试某指定钟道由慢变快，其余钟作参考。取该道 $t_i=0.30$，两参考道分别为 $0.20,0.60$。前一个参考给出阈值 $1.00$，小于已认证的 $D>1.13233$；单用后一参考的阈值为 $1.80$，大于 $D<1.23341$，容许一组完全相同的记录。额外参考钟的作用可直接由它的独立误差标定判定。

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

<a id="mirror-reunion-redshift-acceleration-curvature"></a>

**四段重逢在平直加速实验室里也会产生钟差。增加什么读数能检验潮汐曲率？** `MODEL` 沿用[静态四段实验](#mirror-four-leg-linear-lapse-clock)，令 $x$ 是径向固有距离，度规为 $N(x)^2dt^2-dx^2-dy^2$，$N>0$ 二次连续可微。两只钟由 $x_0$ 走到 $x_1>x_0$，采用同一水平速度历程。其中一只在出发前等待坐标时长 $h$，另一只在抵达后等待同样久。两者同事件重逢，后者减前者的累计读数为 $h(N_1-N_0)$。用出发站静止钟对同一段坐标时长的读数 $hN_0$ 作标定，就得到钟率比 $r=N_1/N_0$。再用两处静止加速度计沿共同的正 $x$ 方向测得 $g_i$。

`ARGUED` 静止世界线的单位切向量为 $N^{-1}\partial_t$，其有向固有加速度为 $g=N'/N$。在本度规中定义径向潮汐量 $E=N''/N$，其符号取为瞬时共动的自由钟之间的径向相对加速度等于 $-E$ 乘以无穷小间距。由微积分基本定理直接得到

$$
r g_1-g_0=\frac{N'(x_1)-N'(x_0)}{N_0}
=\int_{x_0}^{x_1}\frac{N(x)}{N_0}\,E(x)\,dx .
$$

若左侧非零，这段区间内必有非零潮汐曲率。它在每个子区间都为零恰当且仅当 $N$ 为仿射函数，此时该时空平直。在已知 $E$ 不变号的区间，一次零读数也足以推出 $E$ 在区间内处处为零。对可变号的曲率，一对端点会遗漏内部差异。例如在 $[0,L]$ 上将 $N=1+gx$ 换为 $1+gx+\varepsilon x^2(x-L)^2$，取 $\varepsilon\ne0$ 足够小以保持 $N>0$。两端钟率与加速度完全相同，中间的 $E$ 却有非零值。

<a id="mirror-static-hidden-rate-bound"></a>

**两端钟和加速度计都与匀加速坐标的预言吻合，中间的钟最多还能偏离多少？** `MODEL` 在[端站对钟实验](#mirror-reunion-redshift-acceleration-curvature)中固定钟率的归一化，以径向固有距离 $x\in[0,L]$ 为尺。设正的仿射参考钟率为 $b(x)$，实测的 $N,N'/N$ 在两端都与它相符。还需一项独立的先验界 $|N''|\le K$。两端数据由此保证

$$
\max_{0\le x\le L}|N(x)-b(x)|\le \frac{KL^2}{16}.
$$

`ARGUED` 令 $u=N-b$，则两端都有 $u=u'=0$。取 $|u|$ 的内部最大点 $z$，此处 $u'(z)=0$。在 $[0,z]$，导数的绝对值至多为 $K\min(x,z-x)$。积分得 $|u(z)|\le Kz^2/4$。从右端倒着积分又得 $K(L-z)^2/4$，取两界中较小的一项即可。取 $u''$ 在首尾各四分之一段为 $K$、中间半段为 $-K$，从 $u(0)=u'(0)=0$ 积分。得到 $u(L)=u'(L)=0$，而 $u(L/2)=KL^2/16$。此轮廓的一阶导数为 Lipschitz 函数。把轮廓缩进区间内部，按长度比例的平方缩放高度，向外补零，再作光滑化，便得到保持导数界与四个端点读数的光滑逼近。

若端站只测钟率，抛物线包络给出锐界 $KL^2/8$，$u=Kx(L-x)/2$ 取得等号。增设加速度计把最大隐蔽偏差减半。若若干站都符合同一仿射参考，只需把 $L$ 替换为最大站距。若输入的是潮汐界 $|N''/N|\le\kappa$，已标定的上界 $N\le U$ 给出可用的 $K=U\kappa$。

<a id="mirror-three-column-finite-clock-inverse"></a>

**能从两次重逢的钟差算出两侧站钟走多快吗？** `MODEL` 沿用[四段换序](#mirror-four-leg-linear-lapse-clock)的路线，允许一般正的静态钟率 $N(x)$。每次实验中的两条路线重逢，两次实验的重逢事件可以不同。中站的静止钟率 $N_c$ 已相对坐标钟标定。一次令两段横向运动各以恒定坐标速率 $v>0$ 行走时长 $T$，另一次把两段各换成同长的静候。两次实验均以中站双段的钟读数减去两侧站各一段的读数。各次内部的径向运动相消。设三站钟率都大于 $v$，记 $f(N)=\sqrt{N^2-v^2}$。若所得钟差分别为 $\Delta_v,\Delta_0$，则可直接读出两个均值

$$
A=N_c-\frac{\Delta_0}{2T}=\frac{N_-+N_+}{2},\qquad
B=f(N_c)-\frac{\Delta_v}{2T}=\frac{f(N_-)+f(N_+)}{2}.
$$

`ARGUED` 把较大的端站钟率写作 $A+d$，较小的写作 $A-d$，并令 $B\pm e=f(A\pm d)$。比较平方的和与差，得到 $Be=Ad$，以及 $B^2+e^2=A^2+d^2-v^2$。消去 $e$ 得

$$
d^2=\frac{B^2(A^2-B^2-v^2)}{A^2-B^2}.
$$

$f$ 严格凹，故 $B\le f(A)$，分母至少为 $v^2$。例如 $v=3/5,\ N_c=1$，若 $\Delta_0/T=1/4,\ \Delta_v/T=7/20$，便有 $A=7/8,\ B=5/8,\ d=1/8$。两端钟率是 $3/4$ 与 $1$。在三个等距站点上，中站钟率有别于两端均值，因此本例要求非仿射钟率。交换端站会保留两次读数，一次带站名的端钟比较即可确定次序。两站之间的钟率曲线仍可取无穷多种形状。

<a id="mirror-octant-route-accelerometers"></a>

**球面上走一次直角弧，或转折后走两次，端站钟与沿路传回的加速度计各会读到什么？** `MODEL` 在[八分球面三角形](#mirror-octahedral-phase-readout)上取半径 $R$ 的圆球作空间标尺，时空度规为 $N^2dt^2-R^2d\Omega^2$，光速取一。设 $N=1+\lambda X$，其中 $X$ 为球面点除以 $R$ 后的第一坐标，$0<|\lambda|<1$。用单位径向量标记三个站 $p=e_z,\ q=e_x,\ u=e_y$。直连 $p\to u$ 走一段四分之一大圆；经 $q$ 的路线走两段，且两段在 $q$ 正交。两条路的端站静止钟率比均为 $r=N(u)/N(p)=1$。

`ARGUED` 加速度计的记录是切向量。令 $\mathbf g=\operatorname{grad}\log N$，把终站记录沿指定路线用空间标尺的 Levi-Civita 平行输运移回起站，比较 $\mathbf T_\Gamma=r P_\Gamma^{-1}\mathbf g(u)-\mathbf g(p)$。两端的 $\mathbf g$ 在环境坐标中均为 $\lambda e_x/R$。沿直接的 $yz$ 大圆，常向量 $e_x$ 始终切于球面，移回后仍为 $e_x$。经 $q$ 移回时，$u$ 处的 $e_x$ 在 $q$ 变为 $-e_y$，接着沿 $xz$ 大圆保持 $-e_y$。故

$$
\mathbf T_{\rm direct}=0,\qquad
\mathbf T_{\rm via}=-\frac{\lambda}{R}(e_x+e_y),\qquad
\|\mathbf T_{\rm via}-\mathbf T_{\rm direct}\|=\frac{\sqrt2\,|\lambda|}{R}.
$$

两个旋转顺序在此由实际路线规定。全程只比较端站钟率时，两种行程等价；另外标定沿路传递的空间方向后，可以在同一双端站上测出差值。这个算例使用静态度规与指定的空间平行输运。随旅者的计时还需要给出行程的速度历史。

<a id="mirror-two-orthogonal-clock-tidal-vector"></a>

**直连一次和沿两个正交方向分段比较，在哪些读数上严格等价？** `MODEL` 把[径向端站实验](#mirror-reunion-redshift-acceleration-curvature)放到带有平直空间标尺的静态度规 $ds^2=N(x,y)^2dt^2-dx^2-dy^2$ 中，取正的 $C^2$ 钟率 $N$。取光速为一，各站用同一个平行空间轴系记录静止加速度 $\mathbf g=\nabla\log N$。从 $p$ 到 $q$，记录静止钟率比 $r_{pq}=N(q)/N(p)$，从起站发光到终站时，接收频率与发射频率之比为 $1/r_{pq}$。把终站的加速度按钟率比换算后减去起站读数，记为 $\mathbf T_{pq}$。对任意分段光滑路线 $\Gamma$，

$$
\mathbf T_{pq}=r_{pq}\mathbf g(q)-\mathbf g(p)
=\frac{\nabla N(q)-\nabla N(p)}{N(p)}
=\frac{1}{N(p)}\int_{\Gamma}(\operatorname{Hess}N)\,d\mathbf x .
$$

`ARGUED` 于是 $r_{pu}=r_{pq}r_{qu}$，而 $\mathbf T_{pu}=\mathbf T_{pq}+r_{pq}\mathbf T_{qu}$。后一式的权重把第二段读数换算到起站钟。直连与正交折线给出同一对终点数据。取边长 $h$ 的正方形，$p=(0,0),\ q=(h,0),\ u=(h,h)$，并取在正方形上为正的 $N=1+\lambda xy$。第一段的加速度差为 $(0,\lambda h)$，第二段为 $(\lambda h,0)$，而 $r_{pq}=1$。两段之和恰为直连的 $(\lambda h,\lambda h)$。沿 $x$ 方向移站得到 $y$ 分量的变化，正好测出了混合二阶导数。在本度规下潮汐张量取 $\operatorname{Hess}N/N$ 的符号约定，两对角分量均为零，非对角分量为 $\lambda/N$。在此约定下，瞬时共动的自由质点沿 $x$ 分离会产生沿 $y$ 的相对加速度，等于 $-\lambda/N$ 乘以分离量。取 $\lambda\ne0$ 即可同时观察到端点比较等价与局部潮汐剪切。这个拼接律适用于静止站之间的校准比较；随身钟沿路线积累的固有时另由世界线积分给出。

<a id="mirror-quarter-hop-finite-aperture"></a>

**观察窗有有限宽度时，两次正交步有多大比例会落进一次正交步的切片？** `MODEL` 在单位四元数球面 $S^3$ 上固定起点 $p$。从 $p^\perp$ 的单位二球均匀抽取中点 $v$，再从 $v^\perp$ 的单位二球均匀抽取终点 $w$。每一步均走四分之一大圆弧。此规则只规定相邻站点正交；若还要求两段弧的切线在中点正交，得到书中另一种[正交转弯制备](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-isotropic-continuations)。

令 $t=p\cdot w$，并将 $w$ 在起点赤道的投影归一化为 $n=(w-tp)/\sqrt{1-t^2}$。因 $p\perp v$，给定 $v$ 后的 $t$ 是均匀二球上沿一条单位轴的坐标，故在 $[-1,1]$ 均匀。给定 $t$ 时，保持 $p$ 的旋转群仍在赤道上可迁，因而 $n$ 在赤道均匀且与 $t$ 独立。$t=\pm1$ 两个例外值的概率为零。

`ARGUED` 对 $0<\varepsilon\le1$，观察窗 $|t|\le\varepsilon$ 恰接受 $\varepsilon$ 比例的试次。只要记录通过者的 $n$，便在任何正开口下准确重现一次正交步的终点分布。若同时记录原始纵向分量，其条件平方均值为 $\varepsilon^2/3$，一次正交步则恒为零。给定一般终点 $w$，中点 $v$ 仍均匀分布在 $p^\perp\cap w^\perp$ 的单位圆上，因为固定 $p,w$ 的旋转保持整个制备，且在该圆上可迁。规定这条圆上的条件测度也给出了零宽切片的几何解释。这里按正概率相加；若要计算量子相干路径和，还需为各条路径指定振幅与相位。

<a id="mirror-three-clock-affine-spectral-sign"></a>

**三个等距站的静止钟率成等差数列。用黎曼零点作频率时，读数也成等差数列吗？** `MODEL` 取正钟率 $A-d,A,A+d$，其中 $0<d<A$。每个站各自用本地静止钟计时，对同一坐标时长 $s$ 读取已标定的余弦均值 $M$。比较 $C(s)=M(s(A-d))+M(s(A+d))-2M(sA)$。零点钟是规定的探测器制备，三处均值可以分次读取。若以非空有限表的正权配对零点为频谱，则余弦展开给出 $C(s)=-\mathbb E(\gamma^2)d^2s^2+O(s^4)$。

`ARGUED` 采用书中经典 RH 输入，宽度一的完整配对谱有[局部显式公式](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)。正延迟时，$ZM(t)=H(t)+\tfrac12\sinh(t)\log t$，$H$ 在原点解析，$Z$ 为总谱质量。在三站的差中，常数、线性项和 $s\log s$ 项都消去，于是

$$
\lim_{s\downarrow0}\frac{2Z C(s)}{s}
=(A-d)\log(A-d)+(A+d)\log(A+d)-2A\log A>0 .
$$

严格正号来自 $x\log x$ 的严格凸性。在足够短的正延迟下，每一张固定有限表都给出负号，完整谱给出正号。首个正折点位于 $s=(\log2)/(A+d)$。只有最快的站钟触及素数二，其右导数减左导数等于 $(A+d)\log2/(Z\sqrt2)$。

这一差异也可在给定延迟上复算。取 $A=1,\ d=1/2,\ s=2/25$。对纵坐标 $\gamma$，单次谱贡献为 $2\cos(s\gamma)(\cos(s\gamma/2)-1)$。第一对零点给 $-0.1326<C<-0.1325$。取[列出的前 10142 个正纵坐标及总质量界](#mirror-reunion-four-strip-zero-sign-test)，各纵坐标误差至多 $3\cdot10^{-9}$，以权重 $2/(1+\gamma^2)$ 作向外舍入求和。遗漏分子的绝对值至多是余下谱质量的四倍。完整谱给 $0.1423<C<0.1906$。三处均值各有至多 $0.03$ 的绝对误差时，钟差组合的误差至多为 $0.12$，仍可用符号区分第一对零点与完整谱。

<a id="mirror-four-ray-random-hop-test"></a>

**每走一步都用起点作参照测回返概率，能区分四条原生射线和整个四元数球面吗？** `MODEL` 从 $p=1$ 出发。连续制备的下一站均匀取自当前点的正交二球。离散制备在[§38.18 可制备的四条正交射线](#mirror-ou-ray-native-joint-subgroup) $1,i,j,k$ 中，每次等概率选取当前射线以外的一条。设第 $n$ 步终点为 $w_n$，以 $Q_n=|p\cdot w_n|^2$ 为投影成功率。给定当前点，$p$ 在其正交空间内的平方长度为 $1-Q_n$，均匀二球将其平均分给三个正交坐标。离散情形从起点离开时回返率为零，从别处出发则有三个选择之一回到起点。故二者在任意步数都给出

$$
\mathbb E(Q_{n+1}\mid Q_n)=\frac{1-Q_n}{3},\qquad
\mathbb E Q_n=\frac14+\frac34(-1/3)^n .
$$

`ARGUED` 两步后单份制备的回返概率均为 $1/3$。若同一次抽到的终点制备成两份乘积态，分别投影到 $p$，两次都成功的概率为 $\mathbb E Q_2^2$。连续球面上，第二步的 $p\cdot w_2$ 在 $[-1,1]$ 均匀，故其四次矩为 $1/5$。离散射线只给 $Q_2=0,1$，故二次矩为 $1/3$。共享一个终点时，两种制备的双成功率相差 $2/15$。两次独立重抽终点会让双成功率在两者中都变成 $1/9$。这个差异可以用同一仪器检验，改变的是两份样本如何制备。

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

<a id="mirror-native-register-axis-ambiguity"></a>

**把所有地址的六个素数指数分别相加，能否判定三步后回到原来的轴？** `MODEL` 用 §38.18 的平方自由地址 $N\mid30030$ 代表已选的双侧旋子。这里测量的是 $i,j,k$ 的无向轴。右因子对三个轴的置换总是两个相反三循环中的一个。记 $\chi(N)=(N\mid71)$ 为模 71 的勒让德符号。它在地址素数 $2,3,5,7,11,13$ 上依次为 $+,+,+,-,-,-$。若右卦的三个符号为 $\beta_l$，则 $\chi(N)=-\beta_1\beta_2\beta_3$。直接共轭 $i$ 可见，它流向 $j$ 轴当且仅当 $\beta_1\beta_2\beta_3=1$。因此选定三循环的正向后，字中各步的有向步长为 $\chi(N)$ 或统一取其负号，终轴回返恰当这些步长之和模三为零。

`ARGUED` 按时间次序比较两个地址字 $(1,462,1)$ 与 $(14,33,1)$。它们每个地址的左右卦相同，因此带符号起点 $1$ 全程固定。两个字的地址乘积均为 $462$，六个素数寄存器的累计指数完全相同。第一个字的特征为 $(+,+,+)$，直接共轭得到终点 $-i$。第二个为 $(-,-,+)$，共轭得到 $j$。第一个返回 $[i]$，第二个离开它。在固定字长的一步实验中没有回返，二步回返恰当两个特征异号，而这一条件由地址乘积的特征决定。因此三步是相同总账掩盖不同回返的最短字长。结论比较已选择的地址所实施的旋转。运行按优先级选取首个可整除分式的程序还取决于输入寄存器。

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
