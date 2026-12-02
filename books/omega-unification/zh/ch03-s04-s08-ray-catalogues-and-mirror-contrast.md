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

`ARGUED` 对原生中心 $H=(1+i+j+k)/2$ 还可精确描述全部成对输出。在射线群中令 $K=\{1,i,j,k\}$，整体符号按同一射线识别，则 $K$ 是克莱因四元群。四面体旋转群是 $G=K\rtimes\langle H\rangle$，商 $G/K$ 为三阶循环群。每个种子对在两个商分量中互逆，因此成对输出落在

$$
\{(g_1,g_2)\in G^2:\ g_1K=(g_2K)^{-1}\}.
$$

反过来，种子包含对角的 $(v,v)$，其中 $v\in K$。以 $(H,H^{-1})$ 共轭得到 $(\sigma v,\sigma^{-1}v)$，其中 $\sigma$ 循环置换三个非平凡元。后面这组与对角子群只在单位元相交，因为 $\sigma v=\sigma^{-1}v$ 要求 $\sigma^2v=v$。两组都在交换群 $K\times K$ 中，故一起生成全部 $16$ 对。再乘以中心对的三个幂即得上式所有 $48$ 对。两个镜像各有 $12$ 个单独可达的输出，商条件精确规定哪些可以在同一程序中共同到达。

`CERT` 从同一个输入 $1$ 出发，§38.18 的地址 $(1,6,15,10,42)$ 分别单独制备出 $1,i,j,k,H$ 的射线。以这些带标签的射线及其镜像为种子，精确四元数遍历给出上述 $48$ 对。特别地，$K\times K$ 的每一对都精确可达，可在标量读数上得到一与零的完全分离。

## D.5.12 哪些四维射线目录确实需要第二次合成？ {#mirror-ou-ray-ternary-depth-classification}

`ARGUED` 固定有限个带标签的射线，并将重复射线合为一个顶点。比较这个目录与其指定的镜像，允许对已有制备执行三元运算并与原目录中的射线比较。若张成空间为四维且镜像属于不同的保定向等价类，那么一次运算足够，唯一的例外形状是**一条中心射线连向三条或四条彼此正交的叶射线**。在例外形状中恰需两次。这里的“连向”指实内积非零。

先看不连通的图。镜像可分要求所有分量的秩均为偶数；因此只能有两个秩二分量。各从中选取一对有边相连的不同射线，两对分属正交子空间，合起来给出有匹配的基，一次运算足够。再看满秩连通图。对每条边取其端点张成的二维平面。若有两个平面只有零交点，它们的端点也给出有匹配的基。否则所有这些平面两两相交于非零向量。

取两个不同平面，它们交于一条直线 $L$，共同张成三维空间 $E$。边平面的并张成四维，故还有一个不含于 $E$ 的边平面。它与上述两个平面的交线必相同，否则会被这两条交线张成并落入 $E$。因此它与 $E$ 相交恰为 $L$。同理，每个不含于 $E$ 的边平面都含 $L$；每个含于 $E$ 的边平面为了与外面的边平面相交，也必含 $L$。

将 $L$ 以外的射线按它们与 $L$ 张成的平面分组。不同组之间的射线必正交，否则它们的边平面必须包含 $L$，两组便重合。由满秩可知至少有两个组，连通性遂要求 $L$ 本身是目录中的射线。若某组有两条不同射线，它们就张成包含 $L$ 的整个平面，其他组都将垂直于 $L$，与连通性矛盾。因此每组只含一条叶射线，且都与 $L$ 非正交。四维满秩要求有三条或四条这样的叶射线。把任三条叶射线用保定向变换送到 $1,i,j$，中心在这三个方向上的分量非零，其第四分量由满秩或第四条叶射线的非零重叠保证。上文的两次共轭合成遂给出严格正的分离量。保定向的四维坐标变换均可写成左右单位旋子作用，因而保三元运算和射影读数。

`CERT` 作为有限复算，取全部 $12$ 条 Hurwitz 单位射线，四条来自坐标轴，八条来自模整体符号的半整数单位。逐一检查所有子集，满秩子集中有 $3410$ 个只需一次，$120$ 个恰需两次，另有 $3$ 个与其镜像保定向等价。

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

<a id="mirror-s-arc-rational-clock-split"></a>

[同一圆弧展度、端点与实验室总时能给出哪些随行钟读数？](ch03-s04-mirror-clock-resolution.md#clock-field-rational-clock-split)

<a id="mirror-s-arc-fixed-clock-field"></a>

[同一对端点的全部 S 弧能测出空间钟速吗？](ch03-s04-mirror-clock-resolution.md#clock-field-fixed-clock-field)

<a id="mirror-s-arc-translated-clock-field"></a>

[分点、半径和朝向都固定，只平移圆弧体，能辨认空间钟速吗？](ch03-s04-mirror-clock-resolution.md#clock-field-translated-clock-field)

<a id="mirror-s-arc-translated-orthogonal-response"></a>

[平移同一圆弧体时，再把装置转一个直角能改善哪些钟场读数？](ch03-s04-mirror-clock-resolution.md#clock-field-translated-orthogonal-response)

<a id="mirror-s-arc-reunion-gyroscope"></a>

[两只钟走不同的太极弧，能否以相同速度重逢、读数相同，而携带的陀螺相差一个直角？](ch03-s04-mirror-clock-resolution.md#clock-field-reunion-gyroscope)

<a id="mirror-s-arc-proper-speed-budget"></a>

[速度方差能将太极回路的固有时亏量夹得多紧？](ch03-s04-mirror-clock-resolution.md#clock-field-proper-speed-budget)

<a id="mirror-s-arc-reunion-clock-field"></a>

[只读重逢时的钟，沿途的哪一项区域差异会消失？](ch03-s04-mirror-clock-resolution.md#clock-field-reunion-clock-field)

<a id="mirror-s-arc-rindler-reunion"></a>

[加速实验室中的两只钟何时给出不同的读数？](ch03-s04-mirror-clock-resolution.md#clock-field-rindler-reunion)

<a id="mirror-s-arc-local-speed-reunion"></a>

[沿途只维持当地静止观察者测得的恒速，怎样在同一事件对钟？](ch03-s04-mirror-clock-resolution.md#clock-field-local-speed-reunion)

<a id="mirror-s-arc-two-speed-curvature"></a>

[同一套圆弧导轨用两个速率各走一遍，怎样区分实验室加速度与潮汐曲率？](ch03-s04-mirror-clock-resolution.md#clock-field-two-speed-curvature)

<a id="mirror-s-arc-planar-tidal-clock"></a>

[只有一个速率时，旋转导轨和保留中途读数能否辨认潮汐曲率？](ch03-s04-mirror-clock-resolution.md#clock-field-planar-tidal-clock)

<a id="mirror-s-arc-two-speed-all-radii"></a>

[如果一缩再缩，每次两路都等时，何时能断定整个截面的钟速相同？](ch03-s04-mirror-clock-resolution.md#clock-field-two-speed-all-radii)

<a id="mirror-s-arc-finite-radii-rms"></a>

[只做有限次缩弧，而且每次读钟都有误差，还能约束空间钟速吗？](ch03-s04-mirror-clock-resolution.md#clock-field-finite-radii-rms)

<a id="mirror-s-arc-finite-radii-hidden-lapse"></a>

[在任意有限组半径上，两种速率都精确等时，能否排除光滑的非恒定钟场？](ch03-s04-mirror-clock-resolution.md#clock-field-finite-radii-hidden-lapse)

<a id="mirror-s-arc-absolute-ring-lapse"></a>

[如果保留两个绝对钟面读数，是否还需要一系列半径？](ch03-s04-mirror-clock-resolution.md#clock-field-absolute-ring-lapse)

<a id="mirror-s-arc-null-speed"></a>

[能否在一个固定半径上找出让两路恰好等时的速度？](ch03-s04-mirror-clock-resolution.md#clock-field-null-speed)

<a id="mirror-s-arc-rational-equatorial-budget"></a>

[极小圆弧体的有理时间—空间分配，何时能由随行钟实际读出？](ch03-s04-mirror-clock-resolution.md#clock-field-rational-equatorial-budget)

<a id="mirror-s-arc-unmatched-clock-laws"></a>

[丢掉逐条配对后，圆弧展度与走钟率还能检验同一组路线吗？](ch03-s04-mirror-clock-resolution.md#clock-field-unmatched-clock-laws)

<a id="mirror-s-arc-sharp-velocity-dispersion"></a>

[一条已配对的钟记录至少需要多少速度变化？](ch03-s04-mirror-clock-resolution.md#clock-field-sharp-velocity-dispersion)

<a id="mirror-s-arc-unpaired-clock-confidence"></a>

[计时有误差、两批样本数不等时，能以多大置信度检出不相容？](ch03-s04-mirror-clock-resolution.md#clock-field-unpaired-clock-confidence)

<a id="mirror-s-arc-three-preparation-measures"></a>

[相同到达时刻能否确定观察者读到的钟率分布？](ch03-s04-mirror-clock-resolution.md#clock-field-three-preparation-measures)

<a id="mirror-s-arc-preparation-threshold-spacing"></a>

[两道不同的钟率阈值是否总能区分三种制备，间距又影响哪种误差？](ch03-s04-mirror-clock-resolution.md#clock-field-preparation-threshold-spacing)

<a id="mirror-s-arc-observer-window-lune"></a>

[转动记忆窗、反转球面月牙和记录路径，会分别改变哪个读数？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-observer-window-lune)

<a id="mirror-s-arc-lune-gram-width"></a>

[知道实 Gram 行列式和手性，还能否把窄月牙误判成宽月牙？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-lune-gram-width)

<a id="ou-memory-lune-assisted-fringes"></a>

[只读记忆窗内的标记，还能测到月牙的相位吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-memory-lune-assisted-fringes)

<a id="mirror-s-arc-stationary-meridian-pin"></a>

[相同到时与驻作用能否一起选出唯一经线？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-stationary-meridian-pin)

<a id="mirror-s-arc-unread-cut"></a>

[终点只读一次，中途多作一次正交标记，什么条件能保证两种读数等价？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-unread-cut)

<a id="mirror-s-arc-ordered-luders-cuts"></a>

[沿两条读出轴各切一次，互换次序能在终点看出来吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-ordered-luders-cuts)

<a id="mirror-s-arc-retained-clock-angle"></a>

[观察者若把两次选择都记下来，能从记录中标定圆弧展度吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-retained-clock-angle)

<a id="mirror-s-arc-two-cut-transport"></a>

[若两次切割之间存在未知输运，记录保留到哪一步才能区分旋转方向？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-two-cut-transport)

<a id="mirror-s-arc-two-cut-affine-transport"></a>

[中间装置也能重置状态时，怎样分清它传递的信息与自身偏置？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-two-cut-affine-transport)

<a id="mirror-s-arc-fractran-click-memory"></a>

[整除门能生成给定的点击频率，连续两次点击会有怎样的关联？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-fractran-click-memory)

<a id="mirror-s-arc-hexagram-click-memory"></a>

[只用六十四卦门改变旋子，一个九次点击的二十五拍周期需要多少记忆？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-hexagram-click-memory)

<a id="mirror-s-arc-rotor-finite-click-test"></a>

[观察多少拍，能排除旋子只凭当前状态生成这条记录？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-rotor-finite-click-test)

<a id="mirror-s-arc-click-bit-errors"></a>

[如果观察者会记错一位，排除无辅助记忆的门表还需要读多久？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-click-bit-errors)

<a id="mirror-s-arc-reunion-spin-fringe"></a>

[等固有时的两条路线会产生多深的干涉条纹？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-reunion-spin-fringe)

<a id="mirror-s-arc-speed-permutation-spin"></a>

[在同一条 S 导轨对调快段的位置，两只钟和矢量陀螺都能相同吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-speed-permutation-spin)

<a id="mirror-native-cyclic-spin-clock"></a>

[读数从门字的哪一拍开始，会改变干涉仪对输运次序的判断吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-native-cyclic-spin-clock)

<a id="mirror-native-three-axis-clock-semigroup"></a>

[若把一次与两次的等价要求放在不同长度的弧上，可以得到哪些连续的三轴读数？](ch03-s04-mirror-clock-resolution.md#clock-cut-native-three-axis-clock-semigroup)

<a id="mirror-native-cyclic-corner-time"></a>

[两种门词对所有输入的末端作用都相同，其较长路线的中点也能成为有限钟时的直角吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-native-cyclic-corner-time)

<a id="mirror-native-correlated-step-directions"></a>

[两步共用一次方向选择时，什么条件能让同一观察者把它们读作一步？](ch03-s04-mirror-clock-resolution.md#clock-cut-native-correlated-step-directions)

<a id="mirror-native-one-two-random-frames"></a>

[只记录一个端点时重合的一步门和两步门，可以用一根坐标轴分辨吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-native-one-two-random-frames)

<a id="mirror-native-one-two-chiral-readout"></a>

[同一个双侧输运若由一门或两门实现，哪一种相位测量还能看出差别？](ch03-s04-mirror-clock-resolution.md#clock-cut-native-one-two-chiral-readout)

<a id="mirror-native-three-axis-coherent-cut"></a>

[两段正交弧与直达弧等时，在接缝读取一次路径标号，会改变末端概率吗？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-axis-coherent-cut)

<a id="mirror-native-three-mode-prime-visibility"></a>

[素数回声能区分谱相位平均和中点记录吗？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-mode-prime-visibility)

<a id="mirror-native-three-mode-joint-phase"></a>

[同一轮内的两枚探针能确定剩余的三者全共享比例吗？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-mode-joint-phase)

<a id="mirror-native-three-mode-partition-visibility"></a>

[若每种分组的可见度都未知，要用几枚探针才能确定共享比例？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-mode-partition-visibility)

<a id="mirror-native-three-mode-dictionary-tags"></a>

[若不同抽取可以相关，观测到相同纵坐标就能确认它们共用一次抽取吗？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-mode-dictionary-tags)

<a id="mirror-native-paired-heights-at-log-four"></a>

[在素数幂延迟上，至少保留几对零点才能辨认共享分组？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-paired-heights-at-log-four)

<a id="mirror-native-prime-four-independent-drift"></a>

[两间实验室各自选择截断高度，还能用同一个概率阈值吗？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-prime-four-independent-drift)

<a id="mirror-native-two-delay-prime-four"></a>

[同一组设置上的两个素数幂回声，能用不同观测切片分开吗？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-two-delay-prime-four)

<a id="mirror-native-prime-four-square-readout"></a>

[有限组延迟设置能检出分离出来的回声吗？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-prime-four-square-readout)

<a id="mirror-native-fixed-budget-sharing"></a>

[固定总延迟时能读出哪些标号共享关系？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-fixed-budget-sharing)

<a id="mirror-native-fixed-budget-visibility"></a>

[同一总延迟能否校准未知可见度？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-fixed-budget-visibility)

<a id="mirror-native-unordered-delay-splits"></a>

[若可按任意顺序寻址源标号，至少要调几种钟时拆分？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-unordered-delay-splits)

<a id="mirror-native-cutoff-mixture-collision"></a>

[固定总预算的四个概率能否分清谱截断变化与共享概率变化？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-cutoff-mixture-collision)

<a id="mirror-native-cutoff-swap-calibration"></a>

[截断高度和可见度都未知时，还能辨认哪种不对称性？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-cutoff-swap-calibration)

<a id="mirror-native-adjacent-cutoff-resolution"></a>

[分辨高处两个相邻截断要付出多少采样代价？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-adjacent-cutoff-resolution)

<a id="mirror-native-randomized-cutoff-drift"></a>

[探测器有漂移时能否区分七对与八对截断？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-randomized-cutoff-drift)

<a id="mirror-native-sequential-cutoff-stopping"></a>

[随机截断检验何时可以提前停止？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-sequential-cutoff-stopping)

<a id="mirror-native-three-record-phase-mixtures"></a>

[即使读到了三条路径的全部记录内积，仅凭一次接缝前后的路径测量，能断定是哪种机制产生了它们吗？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-record-phase-mixtures)

<a id="mirror-native-three-axis-record-tomography"></a>

[两段演化结束后，若返回原端口的概率为 $11/27$，能据此判定观察者在中点保存了路径标号吗？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-axis-record-tomography)

<a id="mirror-equator-acceleration-limited-clock"></a>

[一只真实的钟在赤道刹停再往回走，给定推力能走出多远，又最多能积累多少固有时？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-equator-acceleration-limited-clock)

<a id="mirror-equator-bounded-clock-range"></a>

[在同样的加速度与赤道预算内，旅钟能读出哪些固有时？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-equator-bounded-clock-range)

<a id="mirror-right-rail-equal-clock-threshold"></a>

[同一时刻抵达，直达钟与直角折线钟要等多久才可能同读？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-right-rail-equal-clock-threshold)

<a id="mirror-right-rail-midtime-clock-rate"></a>

[在直达钟和折线钟首次能同读时，另读一次中途的钟能分清路线吗？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-right-rail-midtime-clock-rate)

### D.5.13.1 四面体路径记录及其判别 {#mirror-tetrahedral-path-discrimination}

从[四路见证](#mirror-native-four-path-phase-witness)出发，[三相位可见度阈值](#mirror-tetra-three-phase-threshold)和[可行混合](#mirror-tetra-native-mask-weights)刻画哪些标量相位制备可以重现这些记录。要在实验中区分制备，可把[单次通过](#mirror-tetra-single-use-distance)与[重复二元读出](#mirror-tetra-repeated-binary-readout)相比较。

<a id="mirror-native-tetra-record-phase-threshold"></a>

[同等比例削弱所有路径间的相干性，要削弱多少才能把四面体记录解释为标量相位噪声？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-tetra-record-phase-threshold)

<a id="mirror-native-four-path-phase-witness"></a>

[增加第四条相干参考路径，能否用一个有误差容限的量排除所有随机标量相位模型？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-four-path-phase-witness)

<a id="mirror-tetra-three-phase-threshold"></a>

[如果开关只能选三个等分相位，四条路径在什么可见度下仍能复现四面体记录？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-three-phase-threshold)

<a id="mirror-native-fiber-slice-phase-threshold"></a>

[从同一组旋子沿不同虚轴切出相位圆，哪一刀能复现更高的四路径可见度？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-fiber-slice-phase-threshold)

<a id="mirror-tetra-native-mask-weights"></a>

[四条等时路径的相位读数达到标量上界时，还剩多少种解释？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-native-mask-weights)

<a id="mirror-tetra-single-use-distance"></a>

[只让四条路径经过一次接缝，能以多大把握认出四面体记录？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-single-use-distance)

<a id="mirror-tetra-repeated-binary-readout"></a>

[一次合束的判别优势很小，重复试验要几次才能把平均误判率压到百分之一？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-repeated-binary-readout)


### D.5.13.2 观察窗与六拍输运 {#mirror-observer-window-and-six-beat-transport}

[两个原生方向首次进入同一窗口](#mirror-native-first-overlapping-slices)给出观察窗的宽度。固定窗口后，可比较[每拍都作切口](#mirror-native-sixfold-projection-transport)与[保留全部试次并丢弃中途记录](#mirror-native-sixbeat-unread-all-trials)的读数。

<a id="mirror-native-first-overlapping-slices"></a>

[记忆窗容许多大的正交残差，才会把两种原生方向都收进来？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-first-overlapping-slices)

<a id="mirror-native-sixfold-projection-transport"></a>

[同一串卦门回到恒等时，途中每拍都用记忆窗切一次，末端也会回到原方向吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-native-sixfold-projection-transport)

<a id="mirror-native-sixbeat-unread-all-trials"></a>

[中途确实测量，但保留所有试次、忽略所有中途结果，末端还能看出切割时机吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-native-sixbeat-unread-all-trials)

<a id="mirror-native-one-two-cut-transport"></a>

[在闭合卦门字途中切一次或两次，怎样判定两种切法是否等价？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-native-one-two-cut-transport)

<a id="mirror-sixbeat-one-bit-memory"></a>

[若观察者到最后一段开始时只能留下一个比特，应该记住什么？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-sixbeat-one-bit-memory)

<a id="mirror-native-luders-gate-process-test"></a>

[原生门的随机组合能模拟未读的记忆切割吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-native-luders-gate-process-test)

<a id="mirror-sixbeat-infer-hidden-cuts"></a>

[如果中途两次测量有时没有启用，末端统计能恢复开关的联合分布吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-sixbeat-infer-hidden-cuts)

<a id="mirror-native-cut-most-sensitive-axis"></a>

[观察者把记忆轴转到哪里，三个出口最容易分清切割与随机门词？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-native-cut-most-sensitive-axis)

<a id="mirror-sixbeat-optimal-final-port"></a>

[在同一六拍实验中，换一台更复杂的末端仪器，还能提高区分两种切割时序的把握吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-sixbeat-optimal-final-port)

<a id="mirror-minimal-arc-clock-transverse-excursion"></a>

[只读重逢时的钟，能否限制去程在每个时刻偏离直线多远？](ch03-s04-norm-thirty-ray-contrast.md#hub-scale-minimal-arc-clock-transverse-excursion)

<a id="mirror-sixbeat-minimal-quantum-memory"></a>

[把一位中途记忆换成可取任意方向的量子比特，能提高六拍时序的辨认率吗？](ch03-s04-norm-thirty-ray-contrast.md#hub-sequence-sixbeat-minimal-quantum-memory)

<a id="mirror-sixbeat-loss-reveals-qubit-advantage"></a>

[若末端装置常常漏掉窗外信号，经典一位与量子比特还会同样有效吗？](ch03-s04-norm-thirty-ray-contrast.md#hub-sequence-sixbeat-loss-reveals-qubit-advantage)

<a id="mirror-minimal-arc-composable-camera-slices"></a>

[两张各自符合端点钟的照片，能否来自同一条路线？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-composable-camera-slices)

<a id="mirror-minimal-arc-simultaneous-peak-radii"></a>

[一条路线能在两个时标上同时达到各自的最大绕行半径吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-simultaneous-peak-radii)

<a id="mirror-minimal-arc-camera-quarter-power"></a>

[相机的微小位置误差会把推算的钟时上界改变多少？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-camera-quarter-power)

<a id="mirror-minimal-arc-clock-compatibility-overlap"></a>

[一对方向共用同一钟预算，就能把它们的相干重叠记作一吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-clock-compatibility-overlap)

<a id="mirror-minimal-arc-sampled-right-turn-defect"></a>

[把两段正交位移直连成一步，会怎样改变重逢钟的允许范围？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-sampled-right-turn-defect)

<a id="mirror-minimal-arc-camera-radius-exclusion"></a>

[相机位置要有多准，两张照片与端点钟的冲突才仍可判定？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-camera-radius-exclusion)

<a id="mirror-minimal-arc-four-marker-loop-phase"></a>

[四次相邻方向的条纹测量，能给闭环相位设下界吗？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-four-marker-loop-phase)

<a id="mirror-minimal-arc-rh-spectral-marker-loop"></a>

[给四个方向接上同一套零点频谱，改动观测延迟能否翻转闭环相位？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-rh-spectral-marker-loop)

<a id="mirror-minimal-arc-rh-spectral-loop-errors"></a>

[若四个延迟各有误差，零点谱中还混入少量不对称频率，两种闭环仍能区分吗？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-rh-spectral-loop-errors)

<a id="mirror-minimal-arc-sharp-spectral-staircase"></a>

[四方向都已标定时，任意调节共同频谱，能把闭环实部翻到多大？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-sharp-spectral-staircase)

<a id="mirror-minimal-arc-closed-lag-moment-disk"></a>

[再测一个三角闭环，能否判断几个延迟读数是否来自同一套频谱？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-closed-lag-moment-disk)

<a id="mirror-minimal-arc-rh-clock-rank-resolution"></a>

[一个采样间距能同时显出闭环翻号和四个线性独立的钟态吗？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-rh-clock-rank-resolution)

<a id="mirror-native-one-two-random-channel"></a>

[随机抽一次卦门和独立抽两次，哪些观测能分清？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-one-two-random-channel)

<a id="mirror-native-one-two-fixed-word-two-probes"></a>

[若同一隐藏门字能用两次，还能辨别它由几条指令组成吗？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-one-two-fixed-word-two-probes)

<a id="mirror-native-optimal-two-query-word-length"></a>

[能否给两个探针联合选择输入，提取隐藏字长留下的全部信息？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-optimal-two-query-word-length)

<a id="mirror-native-three-uses-projective-rotation"></a>

[若要读出隐藏门字实施的整个射影旋转，最少需要几次调用？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-three-uses-projective-rotation)

<a id="mirror-native-estimate-word-reuse"></a>

[装置偶尔重新抽门时，能把复用频率和字长混合分开量出吗？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-estimate-word-reuse)

<a id="mirror-native-singlet-redraw-comparison"></a>

[两次抽门可以任意相关时，能以多大把握检出旋转已经改变？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-singlet-redraw-comparison)

<a id="mirror-native-indistinguishable-redraw-populations"></a>

[若把每个槽能做的一次读出都用上，实际改变率的区间还能缩小多少？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-indistinguishable-redraw-populations)

<a id="mirror-native-unbiased-equal-rotation-rate"></a>

[能否不用预设抽门分布，直接估计两旋转相等的比例？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-unbiased-equal-rotation-rate)

<a id="mirror-native-six-uses-certain-equality"></a>

[要在本次试验中确证两条门字实现同一旋转，最少要调用几次？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-six-uses-certain-equality)

<a id="mirror-native-rh-spectral-gate-score"></a>

[两次零点谐波读数能否检验一条相位路径是否仍符合原生旋子的离散重叠值？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-rh-spectral-gate-score)

<a id="mirror-native-four-uses-overlap-alphabet"></a>

[怎样判定一组未知相位路径是否全都符合三个原生重叠值？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-four-uses-overlap-alphabet)

<a id="mirror-native-body-axis-shared-frame"></a>

[几条只差观测方向的三分之一转路径，何时可以用同一套原生门解释？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-body-axis-shared-frame)

<a id="mirror-native-three-uses-hurwitz-membership"></a>

[在已经标定的旋子坐标系内，怎样检验未知输运是否落在原生门集合中？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-three-uses-hurwitz-membership)

<a id="mirror-native-choi-prime-harmonics"></a>

[三次旋子调用的告警概率在哪里读到素数幂？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-choi-prime-harmonics)

<a id="mirror-native-choi-selecting-harmonics"></a>

[一根轴能消去哪几次谐波，怎样读出一次谐波？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-choi-selecting-harmonics)

<a id="mirror-native-choi-fixed-delay-optimum"></a>

[在同一延迟用线性组合恢复基频，最坏误差最小是多少？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-choi-fixed-delay-optimum)

<a id="mirror-native-complete-common-frame"></a>

[半转与三分之一转混在同一份记录时，如何为两手选择一个共同的观测架？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-complete-common-frame)

<a id="mirror-native-acute-triple-frame-distance"></a>

[要把逐对相容的三根轴放进同一个原生坐标架，至少要改动多少观测值？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-acute-triple-frame-distance)

<a id="mirror-native-cyclic-test-three-path-frames"></a>

[观察者能否在没有绝对方向参考时读出三条路径共用坐标架的障碍？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-cyclic-test-three-path-frames)

<a id="mirror-three-axis-helstrom"></a>

[固定原有三个探针时，怎样用三次调用最准确地判别轴的循环积？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-three-axis-helstrom)

<a id="mirror-native-redrawn-frame-three-path-law"></a>

[三条路径没有始终共用同一个观测架时，三个联合读数还能认出内在的三轴关系吗？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-redrawn-frame-three-path-law)

<a id="mirror-three-axis-serial-bell-return"></a>

[让同一个自旋走完三条路径，终点能读出三轴的共同坐标架吗？](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-three-axis-serial-bell-return)

<a id="mirror-three-axis-adaptive-success"></a>

[在三次调用之间控制探针，能把串联自旋读出的成功率提高多少？](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-three-axis-adaptive-success)

<a id="mirror-three-axis-parallel-success"></a>

[把三个并行输入纠缠起来，能否达到串联探针的识别率？](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-three-axis-parallel-success)

<a id="mirror-three-axis-two-stages"></a>

[若只在两批门之间控制一次，应把两个并行门放在前还是放在后？](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-three-axis-two-stages)

<a id="mirror-serial-bell-prime-aliases"></a>

[素数幂重叠能否消除或反转串联 Bell 概率差的斜率跳变？](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-serial-bell-prime-aliases)

<a id="mirror-serial-bell-spectrum-inversion"></a>

[串联 Bell 概率差能否确定原来的零点余弦均值？](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-serial-bell-spectrum-inversion)

<a id="mirror-serial-bell-three-prime-readings"></a>

[有限延迟的测量能否区分向上跳变、向下跳变和零跳变？](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-serial-bell-three-prime-readings)

<a id="mirror-three-axis-four-call-frame-calibration"></a>

[能否用样品自身判定三条路径有多少次共用坐标架？](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-three-axis-four-call-frame-calibration)

<a id="mirror-three-axis-rare-frame-sample-cost"></a>

[三路共架的比例很小时，判定内在三轴关系要观察多少轮？](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-three-axis-rare-frame-sample-cost)

<a id="mirror-three-axis-fixed-trial-frame-sign"></a>

[若实验必须在预定轮数内结束，三种探针该各做多少次？](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-three-axis-fixed-trial-frame-sign)

<a id="mirror-native-parallel-angle-comparator"></a>

[两段短弧的先后次序只产生很小的相对转角时，观察者能否确定地分辨它们？](ch03-s04-norm-thirty-ray-contrast.md#hub-sequence-native-parallel-angle-comparator)

<a id="mirror-singlet-fejer-harmonic-difference"></a>

[同一延迟下，相邻的单态自旋阶数能恢复哪一项零点谐波？](ch03-s04-norm-thirty-ray-contrast.md#hub-test-singlet-fejer-harmonic-difference)

<a id="mirror-singlet-positive-law-minimax"></a>

[相位概率律的正性或非线性处理，能否改善同一延迟的最坏误差？](ch03-s04-norm-thirty-ray-contrast.md#hub-test-singlet-positive-law-minimax)

<a id="mirror-singlet-fejer-prime-scaling"></a>

[提高自旋阶数并缩短每次调用的延迟，素数幂折点怎样变化？](ch03-s04-norm-thirty-ray-contrast.md#hub-test-singlet-fejer-prime-scaling)

<a id="mirror-singlet-first-zero-resonance"></a>

**高阶单态能否在不限定纵坐标之比的条件下分辨零点共振？** `ARGUED` 令 $d=N+1$。围绕固定非零延迟 $s_*$ 取 $s=s_*+x/d$。每个纵坐标的回返概率为 $\{\sin(d s\gamma/2)/(d\sin(s\gamma/2))\}^2$，可去奇点处取连续值。若 $s_*\gamma\notin2\pi\mathbb Z$，其极限为零。若 $s_*\gamma\in2\pi\mathbb Z$，其极限为 $\operatorname{sinc}^2(x\gamma/2)$，其中 $\operatorname{sinc}(t)=\sin(t)/t$、$\operatorname{sinc}(0)=1$。概率由一控制，故总体极限等于在全部共振纵坐标上对后一曲线积分。取 $s_*=2\pi/\gamma_1$ 时，中心 $x=0$ 至少保留第一对带符号零点的质量。在 $x=s_*$ 处，每个共振纵坐标都是 $\gamma_1$ 的非零整数倍，因此回返极限全为零。尾部即使有额外共振高度，这个比较仍然成立。[单态回返与谱权重](#mirror-singlet-fejer-harmonic-difference)

`CERT` 有限阶的两种设置可直接用表值 $\widehat\gamma_1=14.134725142$。取 $N=4095$、$s_0=2\pi/\widehat\gamma_1$、$s_1=(1+1/4096)s_0$。对全泊松零点律，中心回返概率大于 $0.21587$，第二处回返概率小于 $0.00592$。这两个总体概率界使用所给的延迟值。复算时，对表列前 $10142$ 个正纵坐标各取半径 $3\cdot10^{-9}$ 的区间，并用 $\inf Z_{10142}\le Z<0.04614$。在中心只计第一对，令 $y=\pi(\gamma_1/\widehat\gamma_1-1)$，由小自变量的正弦界，其条件回返概率至少为 $(1-(dy)^2/6)^2$。在第二处，其回返概率恰为 $\{\sin((d+1)y)/(d\sin(\pi/d+(1+1/d)y))\}^2$。对其余表列零点对，取上界 $\min\{1,1/(d^2\sin^2(s_1\gamma/2))\}$，分母区间含零时取一。按权重求和，加上遗漏分子的上界 $0.04614-\inf Z_{10142}$，再除以 $\inf Z_{10142}$。有限阶的这个比较已将表值标定误差计入。[纵坐标表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) · [全谱质量界](#mirror-native-paired-heights-at-log-four)

<a id="mirror-native-third-turn-order-reference"></a>

[同一对原生门先后对调，终点何时能读出拼接次序？](ch03-s04-norm-thirty-ray-contrast.md#hub-test-native-third-turn-order-reference)

<a id="mirror-native-order-class-bit-reference"></a>

[若观察者多记一比特，能把反序检出率提高多少？](ch03-s04-norm-thirty-ray-contrast.md#hub-test-native-order-class-bit-reference)

<a id="mirror-inverse-leg-calibrates-order"></a>

### 两条轴都藏起来，怎样标定交换次序的差异？

`MODEL` 给两段固定旋子 $A,B$ 各标上已知的空间转角 $t_1,t_2\in[0,\pi]$。观察者看不到轴 $n,m$，但能重复实现 $AB$ 和把第二段反走的 $AB^{-1}$。记 $p_+,p_-$ 为这两个操作作用于最大纠缠比特对的一半后，投回原 Bell 态的概率。每种操作都须在各次试验中保持同一对轴。两项读数能标定正走时两种拼接次序的有符号重叠

$$
 r=\tfrac12\operatorname{tr}((AB)^\dagger BA)
   =p_++p_--\cos t_1\cos t_2 .
$$

$r$ 对给任一基本旋子换升举符号保持不变。作为通常的量子通道，两种拼接的相对半角是 $\theta=\arccos |r|$。这项标定预测它们能分开多远。要判断一次未知拼接实际取了哪种次序，还需与带次序标签的参照比较。

`ARGUED` 写 $C=\cos(t_1/2)\cos(t_2/2)$，$S=\sin(t_1/2)\sin(t_2/2)$，$d=n\cdot m$。正走与反走的标量部为 $C-Sd,C+Sd$，各自平方即 $p_+,p_-$。交换两段时，两四元数仅在叉积分量上相差 $2S(n\times m)$。两个单位四元数的内积因此为 $1-2S^2(1-d^2)$。消去 $d^2$，再用 $2(C^2+S^2)=1+\cos t_1\cos t_2$，即得上式。

若 $t_1+t_2\le\pi$，正走的标量部 $x$ 落在 $[l,u]=[\cos((t_1+t_2)/2),\cos((t_1-t_2)/2)]\subset[0,1]$，只测正走即可取 $x=\sqrt{p_+}$，从而 $r=1-2(u-x)(x-l)$。跨过这个符号边界，一次读数可能对应两种不同的通道间距。例如 $t_1=t_2=2\pi/3$ 时，$x=1/4$ 与 $x=-1/4$ 都给 $p_+=1/16$，相应 $r$ 却为 $-1/8$ 与 $3/8$。这个例子允许轴在单位球上连续变化。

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

**窗口中心偏离素数幂时，要在哪里再读两次？** `MODEL` 沿用[两延迟窗口](#mirror-two-delay-neighbor-prime-resolution)的空参考带，扣除其他已校准的项。在两个未知正响应的模型中，中心 $c$ 的净读数为 $g(c)=\sum_{j=1}^2 a_jW_h(x_j-c)/\sinh h$。这里 $x_1<x_2$，$a_j>0$ 是观测强度。完整显式公式规定 $x_j=\log n_j$ 和 $a_j=\Lambda(n_j)/\sqrt{n_j}$。允许未知透射率或位置标定误差时，逆问题才需要分别估计它们。

先让每个窗口同时覆盖两个位置。中心在二者左侧时，其读数 $g_L(c)$ 满足
$$
 2\sinh h\,g_L(c)=e^{h+c}B-e^{-h-c}A,\qquad
 A=\sum_j a_je^{x_j},\quad B=\sum_j a_je^{-x_j}.
$$
中心在二者右侧时也只读到 $A,B$。即使把外侧中心连续扫描，仍有确切的二义性。例如取两组素数幂候选 $(m,n)=(29,37),(31,32)$，位置均取整数的对数。对每组设 $b_m=(n^2-1000)/(n^2-m^2)$，$b_n=1-b_m$，取强度 $(m b_m,n b_n)$，则两组都给出 $(A,B)=(1000,1)$，且强度全正。例子比较的是两项有效信号，可共同缩小强度以实现衰减。

两个不同的左侧中心先确定 $A,B$。若两处位置各有已校准的范围，且中间留有开区间，就在间隔内再读两个不同中心。把上式的 $g_L$ 延拓至间隔，可得
$$
 D(c)=\frac{g_L(c)-g(c)}{2\coth h}=a_1\sinh(c-x_1).
$$
于是 $2D(c)=e^c b-e^{-c}d$，其中 $b=a_1e^{-x_1},\ d=a_1e^{x_1}$。两行系数矩阵的行列式绝对值为 $2\sinh|c_2-c_1|$。由此得到 $x_1=\tfrac12\log(d/b)$、$a_1=\sqrt{bd}$，余下的 $(B-b,A-d)$ 给出第二项。只测一个内部中心时，若两个真位置均在各自连续标定范围的内部，窗口也与所用分支及支撑边界留有正裕量，就可小幅移动 $x_1$，取 $a_1=D(c)/\sinh(c-x_1)$，再由余下的两个正矩恢复 $x_2,a_2$。原有严格位置次序与正性在小扰动下保持，故这样的三次读数仍容许一族解。

对有界误差，把四次净读数写成 $g=Mq$，$q=(b_1,d_1,b_2,d_2)$，其中 $b_j=a_je^{-x_j},\ d_j=a_je^{x_j}$。在 $2\sinh h\,M$ 的每行，对位于中心右方的一项取系数 $(e^{h+c},-e^{-h-c})$，左方的一项取 $(-e^{c-h},e^{h-c})$。若各读数绝对误差至多为 $\eta_i$，则 $\widehat q=M^{-1}\widehat g$ 的逐项误差至多为 $|M^{-1}|\eta$（逐元素取绝对值）。把[截断、概率误差](#mirror-two-delay-neighbor-prime-resolution)和背景扣除误差计入 $\eta_i$；中心误差 $J_i$ 另加 $J_i\coth h\sum_j a_j$，所需总强度可用标定上界。若由此得到的 $b\in[b_-,b_+]$、$d\in[d_-,d_+]$ 下端点为正，位置落在 $\tfrac12\log(d_-/b_+)$ 与 $\tfrac12\log(d_+/b_-)$ 之间，强度落在 $\sqrt{b_-d_-}$ 与 $\sqrt{b_+d_+}$ 之间。若位置区间与先验范围的交集只覆盖一个素数幂对数，离散候选的位置就已鉴定。

<a id="mirror-two-delay-unknown-prime-grid"></a>

**事先不知道两个位置之间的间隔在哪里，怎样从一列窗口中找到它们？** `ARGUED` 在[两项净读数](#mirror-two-delay-unknown-prime-brackets)模型中按等距中心 $c_j=c_0+j\delta$ 取样。扫描区覆盖两处候选的相邻格点，并向两端各多取一个样点。要求用于差分的区间 $[c_j-\delta,c_j+\delta]$ 内没有核的外边缘 $x_i\pm h$。记
$$
 L_j=\frac{2\cosh\delta\,g(c_j)-g(c_j-\delta)-g(c_j+\delta)}{2\coth h}.
$$
双曲正弦在每一条光滑分支上满足三点递推。跨过核中心时两条分支之差为 $2\coth h\,\sinh|c-x_i|$，故每项对 $L_j$ 的贡献恰为 $a_i\sinh((\delta-|x_i-c_j|)_+)$。若两位置相距超过 $3\delta$，两簇非零格点之间至少有一个零格点。单个非零格点标出正落在其上的项。对落在格间 $x=c_j+r$ 的一项，相邻正读数 $(L,R)=(L_j,L_{j+1})=a(\sinh(\delta-r),\sinh r)$，所以
$$
 V_\pm=\frac{L+e^{\pm\delta}R}{\sinh\delta}=a e^{\pm r},\qquad
 r=\tfrac12\log(V_+/V_-),\quad a=\sqrt{V_+V_-}.
$$

若每个净读数的绝对误差至多为 $e$，每个 $L_j$ 的误差至多为 $b=(1+\cosh\delta)\tanh h\,e$。正格点的真值均大于 $2b$ 时，以 $b$ 为门槛可找到两簇。已知所在格间且 $a\ge a_{\min}>0$ 时，设 $q=e^\delta(1+e^\delta)b/(a_{\min}\sinh\delta)<1$。两个 $V_\pm$ 的相对误差都至多为 $q$，故位置误差至多为 $-\log(1-q)$，强度相对误差至多为 $q$。把[有限谱与概率误差](#mirror-two-delay-neighbor-prime-resolution)计入 $e$。校准后的两项净信号在中心误差 $J$ 下另贡献至多 $J\coth h\sum_i a_i$，因为移窗核的 Lipschitz 常数为 $\coth h$。

`CERT` 取 $h=0.06$，从 $3.41$ 至 $3.49$ 每隔 $\delta=0.01$ 读一次，扣除已知的其他项。用 $31,32$ 的算术强度时，正读数位于 $3.43,3.44$ 和 $3.46,3.47$，最小值大于 $0.000522$。若每个净读数经校准有 $e\le10^{-6}$，则 $b<1.20\cdot10^{-7}$，上述位置误差小于 $0.000199$ 个对数单位。这里的精度是对测量的要求；共同的未知中心偏移与两处位置同时平移，在净信号内给出完全相同的读数。绝对位置需要外部延迟标定。

<a id="mirror-unknown-axis-short-order-budget"></a>

### 两段越来越短时，至少观察多少次才能分辨次序？

`MODEL` 每段的空间转角均为 $0<t\le\pi/3$，两轴夹角为 $\beta$。在整个实验中，两段门与轴均固定。观察者持有带标签的 $AB$ 参照，另有重复调用的样本，承诺为 $AB$ 或 $BA$。目标是在相同次序时从不误报，在交换次序时漏报概率至多为固定的 $0<\delta<1$。若已知 $|\sin\beta|\ge b>0$，记 $\theta_L=2\arcsin(b\sin^2(t/2))$。设 $k$ 为使用未知样本的次数，则

$$
 k\ge\frac{\arccos\sqrt{\delta}}{\theta_L},
 \qquad
 (k+1)\sin\theta_L\ge\delta^{-1/2}
 \ \Longrightarrow\ \text{存在使用各 }k\text{ 次样本与参照的检验。}
$$

对固定的 $b,\delta$，两界给出相同的 $t^{-2}$ 次数尺度。若只知道两轴不平行也不反平行，却允许 $|\sin\beta|$ 任意接近零，任何有限次数的无误报检验，其最坏漏报概率的上确界都是 $1$。

`ARGUED` 两种次序的内积为 $1-2\sin^4(t/2)\sin^2\beta$，相对半角 $\theta=2\arcsin(\sin^2(t/2)|\sin\beta|)$ 在所取短弧范围内小于 $\pi/2$。相对门的两个特征值为 $e^{\pm i\theta}$。在任意输入及辅助系统上，将一次 $AB$ 换成 $BA$ 所产生的纯态射线距离 $\arccos|\langle\psi|\phi\rangle|$ 至多为 $\theta$，因为相对门的期望值位于连接两特征值的线段上。把中途读数连同记录一起纯化，从头到尾逐次替换，三角不等式给出最终距离至多 $k\theta$。无误报要求“相同”效应在零假设输出上取值一，故要使另一输出以至多 $\delta$ 通过，距离至少须为 $\arccos\sqrt\delta$。取允许的最小夹角读数 $\theta_L$ 即得下界。给观察者额外提供任何与所选次序无关的标定操作，此论证仍成立。

上界用两个自旋 $k/2$ 系统组成单态，一侧并行送入 $k$ 次参照，另一侧并行送入 $k$ 次样本。相同次序必回返。交换次序时的回返概率等于归一化特征标的平方 $[\sin((k+1)\theta)/((k+1)\sin\theta)]^2$，至多为 $[(k+1)\sin\theta_L]^{-2}$。这里计量的是辨认未知输运次序所需的门调用次数。将观测次数换算成物理钟时，还需给定每次调用的持续时间及并行条件。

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

`ARGUED` 固有加速度的大小是四速度在单位未来双曲面上的运动速率。每段切换时长至少为两端双曲距离除以 $A$。对 $T,U,V,T$ 依次得到距离 $\operatorname{arcosh}(5/3),\operatorname{arcosh}(25/12),\operatorname{arcosh}(5/4)$；其和为上式中的对数。允许加速度分段连续时，在三条最短测地线上以恒定双曲速率 $A$ 行进，即可同时达到三个下界。给另一只钟取逆序的四速度历程，它就以同一固有时重逢并保留上述方向差。

若要求整个速度历程光滑，在每段正时长匀速运动的边界，加速度须连续降到零，故无法处处以 $A$ 完成最短切换。把恒定加速的首尾各换成越来越短的光滑过渡并保持速率不超过 $A$，再调整历时使积分恰好等于该段双曲距离，总历时就能任意逼近上式。因此同一个数对分段连续的加速度是最小值，对光滑历程是下确界。

<a id="mirror-reunion-path-field-gradient"></a>

**两只钟重逢时，若钟面和陀螺都相同，哪一种局部读数还能区分它们走过的路？** `MODEL` 在平直实验室规定两段运动 $X,Y$，分别沿正 $x$ 轴走 $a>0$、沿正 $y$ 轴走 $b>0$。每段都从静止开始，平滑加速、减速，末尾静止，再把同一速度历程平移到下一处使用。每一段的速度始终共线，故费米–沃克输运在返回静止时对标架的作用为恒等。凡是使用同样数量 $X,Y$ 的两条路径，都在同一时空事件重逢，累计的固有时相同，陀螺也同向。[重逢与标架输运](#mirror-smooth-reunion-velocity-triangle)

另装一只被动相位探针，给定静态阿贝尔联络 $\alpha$，其曲率为 $d\alpha=f(x)\,dx\wedge dy$。假定导轨维持上述运动且探针相干。取 $A_0=XY,\ B_0=YX$，反复拼接 $A_{m+1}=A_m B_m,\ B_{m+1}=B_m A_m$；按字母的书写次序行走。以 $L_m(f)$ 记沿 $A_m$ 与 $B_m$ 所积 $\alpha$ 的差。斯托克斯公式给出 $L_0(f)=b\int_0^a f(x)\,dx$。第 $m$ 对有共同空间位移 $(2^m a,2^m b)$，所以设 $T_d f(x)=f(x+d)$，路径拼接立即给出 $L_{m+1}(f)=L_m(f)-L_m(T_{2^m a}f)$。

`ARGUED` 两条四段路线 $XYYX$ 与 $YXXY$ 对任意常量 $f$ 的读数相同。施加线性梯度 $f(x)=B_0+gx$，两路的积分差恰为 $-g a^2b$。更一般地，每次有限差分让多项式降一次，故 $L_m$ 对低于 $m$ 次的任意多项式均为零，首个可见的幂给出

$$
L_m(x^m)=(-1)^m m!\,2^{m(m-1)/2} a^{m+1}b .
$$

相位仪实际读取的是乘以耦合常数后的角度模 $2\pi$。要辨认上述带符号的积分差，可标定增益并在小相位区读出，或连续扫描增益展开相位。用这个给定的探针，观测者能够检验两条等钟路线对哪一类场分布具有相同响应。

<a id="mirror-reunion-gradient-finite-resolution"></a>

**若固定出发点和重逢点，把两条路线切得越来越细，还能测出多大的差异？** 沿用[正交两段的拼接](#mirror-reunion-path-field-gradient)，固定共同空间端点 $(X,Y)$，令 $N=2^m,\ a=X/N,\ b=Y/N$。两条路各包含 $N$ 次水平和 $N$ 次竖直移动。再给场的空间分辨率一个明确约束，设 $|f^{(m)}|\le M$ 于 $[0,X]$。则以整个包围矩形的面积作单位，有锐界

$$
\frac{|L_m(f)|}{XY}\le M X^m\,2^{-m(m+5)/2}.
$$

`ARGUED` 将每个差分 $f(x)-f(x+d)$ 写成 $-\int_0^d f'(x+y)\,dy$。迭代后得到 $m$ 重积分，移距依次是 $a,2a,\ldots,2^{m-1}a$，最外层仍对一个宽 $a$ 高 $b$ 的小格积分。乘起这些长度并代入 $a,b$ 即得上界，$f(x)=Mx^m/m!$ 达到等号。若只给幅度界 $|f|\le C$，由 $N$ 个列内小格的有符号和立得 $|L_m|/(XY)\le C/N$。让每个列区间的场分别逼近相应符号乘 $C$，用越来越窄的光滑过渡连接，就能任意逼近此幅度界。

还可分别施加正弦场与余弦场来测复响应。对 $f(x)=e^{i\kappa x}$ 写 $\operatorname{sinc}u=\sin(u)/u$，$\operatorname{sinc}0=1$，则

$$
\frac{|L_m(f)|}{XY}=\frac{1}{N^2}
\left|\operatorname{sinc}\frac{\kappa X}{2N}\right|
\prod_{\ell=0}^{m-1}2\left|\sin\frac{2^\ell\kappa X}{2N}\right|.
$$

第一个因子来自单个小格内的积分，每次交换顺序再引入一个正弦因子。例如 $m\ge1$ 时，若 $\kappa X$ 为 $4\pi$ 的整数倍，最长移距 $X/2$ 对应的因子即为零。于是两条不同的路线在整个这组场上都给相同读数；改变空间频率则可检验差异是否重新出现。

<a id="mirror-monotone-path-moment-completeness"></a>

**知道端点和每个方向的总步数，哪些场读数足以识别整条路线？** `MODEL` 在[正交移动实验](#mirror-reunion-path-field-gradient)中容许全部单调路线，每条含 $n$ 个宽 $a$ 的水平步和 $m$ 个高 $b$ 的竖直步，$n\ge2$。从零起计，路线横穿第 $j$ 列时的高度是 $b h_j$，其中 $0\le h_0\le\cdots\le h_{n-1}\le m$ 为整数。这组高度给出全部转弯的位置。取探针联络 $\alpha=-yf(x)\,dx$，并以先水平走完再竖直走完的路线作参照。相对积分为

$$
-b\sum_{j=0}^{n-1} h_j\int_{ja}^{(j+1)a}f(x)\,dx .
$$

`ARGUED` 依次设置 $f(x)=1,x,\ldots,x^{n-1}$。对幂 $x^k$，列积分是关于 $j$ 的 $k$ 次多项式，首项系数为 $a^{k+1}$。这些多项式构成一组基，在 $n$ 个相异列上取值的矩阵可逆。因此这组已展开的相位读数能逐列恢复高度。

如果只测到 $n-2$ 次，两条不同路线能否把所有读数都藏起来，取决于竖直步数。两组高度之差 $d_j$ 必为 $\lambda(-1)^j\binom{n-1}{j}$，因为这个有限差分向量消去所有较低阶幂，而相应矩阵只有一维零空间。由此非零的 $\lambda=d_0$ 为整数。补上 $d_{-1}=d_n=0$，所有正增量的和不能超过单条路线的竖直步数 $m$。由于 $d_j$ 交替变号，正增量之和恰为 $\sum_j|d_j|=2^{n-1}|\lambda|$。反过来，将 $d$ 的各正增量给第一条路线，各负增量的绝对值给第二条，剩余相同的竖直步在终列后补齐，即得所求的一对。因此存在这样的两路当且仅当 $m\ge2^{n-1}$。下一项 $x^{n-1}$ 给出的读数差绝对值为 $b|\lambda|a^n(n-1)!$。例如 $n=3,m=4$ 时，高度 $(1,1,4)$ 与 $(0,3,3)$ 对常量场和线性场读数相同，二次场的积分差绝对值为 $2ba^3$。

<a id="mirror-reunion-zero-spectrum-field"></a>

**用零点钟标定探针的空间分布时，等钟路线能分辨完整谱与有限截断吗？** `MODEL` 在[固定端点的场探针](#mirror-reunion-gradient-finite-resolution)上作两次拼接换序，四列小格的符号为 $+,-,-,+$。对已标定的 $s>0$，规定静态曲率密度 $f(x)=M(sx/X)$，其中 $M(t)=\mathbb E\cos(\gamma t)$ 为同一中心零点制备的归一化余弦读数。记 $C(s)=L_2(f)/(XY)$，$J(t)=\int_0^t M(v)\,dv$。逐列积分得到

$$
4sC(s)=J(s)-2J(3s/4)+2J(s/4).
$$

`ARGUED` 写 $r=x/X$，以 $\mathcal L(g)=\tfrac14\int_0^1 e(r)g(r)\,dr$ 表示四列符号 $e(r)$ 的作用。它消去 $1,r$，且 $\mathcal L(r^2)=1/64$。对任一固定的非空有限零点截断，$C(s)=-\mathbb E(\gamma^2)s^2/128+O(s^4)$。对书中以经典 RH 为输入的、宽度为一的完整谱，[局部显式公式](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)给出的非解析项为 $\sinh(t)\log t/(2Z)$，其中 $Z$ 为归一化质量。代入 $t=sr$ 时，$sr\log s$ 也被消去，留下

$$
C(s)=\frac{s}{128Z}\left(16\log2-9\log3\right)+O(s^2).
$$

括号为正，因为 $2^{16}>3^9$。因此对充分小的正 $s$，完整谱与每个固定有限截断的读数符号相反；可用的 $s$ 的范围依赖截断。完整谱在 $s=\log2$ 还留下一项可定位的特征：只有 $J(s)$ 到达首个素数幂，$C$ 与 $C'$ 连续，$C''$ 的右极限减左极限为 $1/(4Z\sqrt2)$。这个信号取决于所规定的场分布与相位读出。

<a id="mirror-hexagram-path-concatenation-census"></a>

**把正交两段的次序反复对换，六十四卦的输运最终会一致吗？** `MODEL` 将[场探针](#mirror-reunion-path-field-gradient)的两段移动 $X,Y$ 分别配上一个固定的[§38.18 双侧门](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner)。每个门作用为 $q\mapsto u_s q u_t^{-1}$，其中 $u_s=(1+s_1i+s_2j+s_3k)/2$，左右各自独立取八个符号三元组。这里只比较选定门的旋子作用；若作带优先级的整除程序，还须另行规定输入寄存器与门的启用条件。按算子乘法写 $P_0=XY,\ Q_0=YX$，随后取 $P_{m+1}=P_mQ_m,\ Q_{m+1}=Q_mP_m$。表中“相等”指作用于所有初态都相等。

| 换序层数 | 单侧相同、相反、其余（共 64 对） | 双侧在带符号旋子上相等（共 4096 对） | 双侧在射线上相等（共 4096 对） |
| --- | --- | --- | --- |
| $0$ | $16,0,48$ | $256$ | $256$ |
| $1$ | $16,24,24$ | $832$ | $1600$ |
| $m\ge2$ | $40,0,24$ | $1600$ | $1600$ |

`ARGUED` 可用整数复算整张表。单侧先枚举八个 $s$ 与八个 $t$。存储二倍坐标 $(r,v)=2u$（$v$ 为三维向量），每次乘法用 $((r w-v\cdot z),\,r z+w v+v\times z)/2$；输出仍为二倍坐标。对每对分别由 $(u_su_t,u_tu_s)$ 开始迭代。符号三元组有零个或三个位置不同时，两因子对易，共 $16$ 对。仅有一个位置不同时，$24$ 对在第 $1$ 层两积互为负数，下一层起相同。有两个位置不同时，$24$ 对的有序积在第 $4$ 层逐对回到第 $0$ 层，且前四层均不互为正负。检查这四次迭代即验证全部层数。带符号双侧作用相等要求左右两侧各自相同或各自相反，且两侧符号一致；在射线上比较时，两侧符号独立。从这两个条件得到表的后两列。

例如给 $X,Y$ 的左侧分别取 $(1+i+j+k)/2$ 与 $(1+i-j-k)/2$，右侧取相同的旋子。第 $1$ 层的两个左侧积恰为原来的第二、第一旋子。相同的右侧输运不能消去它们的差别。随层数增长，低阶静态阿贝尔场读数可全部相等，而这两个固定卦门仍能辨认次序。

<a id="mirror-hexagram-executable-prefixes"></a>

**若每一步都要通过整数整除门，何时能从停机时刻直接认出换序？** `MODEL` 对[六十四卦的成对门字](#mirror-hexagram-path-concatenation-census)，以实际执行顺序从头读指令，每步只尝试该字指定的门，记录首次失败前执行了几步。两个字都有相同数量的 $X,Y$，而且开头两步分别为 $XY$ 与 $YX$（互换两字名不影响计数）。用[整数门的陪集准则](ch03-s04-s11-composable-smoothing-windows.md)，坐标和为偶数的输入在每一步都可执行。坐标和为奇数时，一个门可执行恰当且仅当左右三爻属于 $Q_8$ 的同一陪集；若可执行，输出仍为奇坐标和。六十四门中有 $32$ 个满足此条件。

`ARGUED` 对奇坐标和输入，在 $4096$ 个有序门对中，有 $1024$ 对使两条路线都完成，$1024$ 对使两条都立即停下，其余 $2048$ 对在一臂走一步、另一臂走零步后停下。对两条都完成的 $1024$ 对，再比较末端输运。下表分别要求对所有奇坐标和输入带符号值相同，或实四元数射线 $[q]=\{q,-q\}$ 相同（在固定范数上）。

| 换序层数 | 带符号输出相同 | 实射影输出相同 |
| --- | --- | --- |
| $0$ | $64$ | $64$ |
| $1$ | $352$ | $544$ |
| $m\ge2$ | $544$ | $544$ |

要复算，按单侧两组三爻间的 Hamming 距离分奇偶。从前一表的单侧分类看，偶距离的 $32$ 对在每一层有 $8$ 对相同、$24$ 对非中心。奇距离在第 $0$ 层也如此，第 $1$ 层变成 $8$ 对相同、$24$ 对相反，从第 $2$ 层起全部相同。两门都可执行要求左右距离奇偶相同，还须左右第一个三爻的陪集相同；给定距离类别时后一条件恰好保留一半配对，因为同时翻转一侧两组三爻的全部符号会互换两个陪集并保留上述分类。例如第 $1$ 层的带符号计数为 $(8^2+8^2+24^2)/2=352$。测试整数基向量及 $e_i+2e_j$ 足以使逐输入的射影符号一致。这些结论固定了每步要尝试的门；改为在多条指令中按优先级选出首个可整除门，还需给出具体指令表。

<a id="mirror-reunion-column-fourier-noise"></a>

**有读数误差时，怎样知道恢复的路线仍然唯一？** 在[逐列恢复路线](#mirror-monotone-path-moment-completeness)的实验中，设水平步数 $n\ge3$ 为奇数，竖直步数至少为一。让场依次取 $e^{2\pi i kx/(na)}$ 的实部与虚部，$|k|\le(n-1)/2$。将带方向的相位积分除以 $-abn$，两项读数合成 $Z_k$。在每个宽 $a$ 的小格内积分，恰得

$$
Z_k=e^{\pi ik/n}\operatorname{sinc}(\pi k/n)H_k,\qquad
H_k=\frac{1}{n}\sum_{j=0}^{n-1}h_j e^{2\pi ikj/n}.
$$

`ARGUED` 读数可除去已知的复因子。对正负频率共轭的误差，Parseval 恒等式给出 $\|\Delta h\|_2/\sqrt n=\|\Delta H\|_2$。因此从未经校正的频率误差 $\|\Delta Z\|_2$ 到高度的均方根误差，放大倍数至多为 $1/\operatorname{sinc}(\pi(n-1)/(2n))<\pi/2$。若允许任意实高度扰动，在最高的一对频率上取误差即可达到此界。

再用路径高度均为整数这一条信息。在校正后的频率读数上，任意两条不同路线间的欧氏距离至少为 $1/\sqrt n$。这个距离可以达到，例如全部高度为零与仅最后一列高度为一。于是总读数误差 $\|\Delta H\|_2<1/(2\sqrt n)$ 时，选择最近的可行路线便唯一恢复真实顺序。在等号处，这对路线的中点读数同时符合两种解释。误差范数在全部 $n$ 个频率上计算，负频率由共轭补齐；相位积分使用已标定的展开值。

<a id="mirror-s-arc-reunion-spin-reference"></a>

[合束装置有未知的共同相位时，怎样检验一个整圈转动留下的旋子符号？](ch03-s04-norm-thirty-ray-contrast.md#hub-scale-s-arc-reunion-spin-reference)

**各次扫描允许有不同相位漂移时，两个候选转角何时还能区分？** 在上述模型中，设共同对比因子的模长至少为 $\eta$。两次极化扫描各允许至多 $b$ 弧度的相位漂移和模长至多 $\epsilon$ 的复加性误差。对照扫描的对应界为 $b_0,\epsilon_0$。各次漂移可在界内分别变化。记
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
