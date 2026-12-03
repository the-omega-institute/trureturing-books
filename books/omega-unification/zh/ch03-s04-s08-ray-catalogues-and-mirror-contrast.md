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

### 粗刻度能保留高度阈值吗？ {#ou-gate-spread-rounded-grid}

`MODEL / ARGUED` 为了从射线读数恢复个别零点的高度，在六素数高斯射线实验中按重数等权抽取一个正 ζ 零点纵坐标，在整数截止 $n$ 处记 $U=\gamma/n$，只读取格号 $\lfloor(S_b(\gamma)-D_n)/h_n\rfloor$。在截高 $n$，风险是根据格号预测 $U$ 的最小期望平方误差。估计者知道截高、按重数加权的目录、格宽及该实验的偏移律；在记录实际偏移量的实验中，估计者也能读取它。格宽 $h_n$ 趋于零，且 $nh_n$ 趋于无穷。已知原点 $D_n=0$ 时，遍取这种刻度，恢复 $U$ 的最优均方风险所能达到的最小极限为 $1/12-24025/829952$，最大为 $1/12$。两种刻度都可取 $h_n\sim1/(5\sqrt n)$。 [高斯展开度与六素数门字频率](ch03-s04-s16-individual-gate-word-frequencies.md#ou-gate-selected-projective-spread)

`ARGUED` 在每个固定高区间 $U\ge\varepsilon>0$，中、高两组都满足 $S_g=\ell_g-a_g/(nU)+O_\varepsilon(n^{-2})$，其中 $(\ell_m,a_m)=(4/125,22/125)$，$(\ell_h,a_h)=(1/5,2/5)$。对于渐近均匀的组内高度，位于 $\ell_g-d/n$ 的格线在 $d>a_g$ 时给出阈值 $r_g=a_g/d$。每组在这个高区间至多占相邻两格，其余格线在 $1/n$ 尺度上远离读数。阈值 $r$ 使组内方差下降 $r(1-r)/4$。取零原点时，若中、高两组都出现切分，由 $25\ell_m=4\ell_h$ 与 $nh_n\to\infty$ 必有 $r_m=11r_h/4$。按 $26/64,6/64$ 的组权重最大化方差降幅，得到 $r_h=310/1621$。偶数组的展开度 $1/(1+4\gamma^2)$ 在高区间落入零号格。舍去的低区间质量趋于 $\varepsilon$，最后可令它趋于零。[取到上下界的刻度与有限目录风险](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7344638181)

`ARGUED` 允许共同原点移动。取 $K_n=25\lfloor\sqrt n/25\rfloor$，在充分大的 $n$ 上用上述最优 $r_h$ 令 $h_n=(\ell_h-a_h/(nr_h))/K_n$。将原点从零移至 $1/n^2$，中、高两组的极限阈值保持，偶数组又在 $U\to1/2$ 处切分，多得的方差降幅为 $1/32$。这给出了所有已知确定性原点和粗格宽上的最小风险极限。事实上，偶数组若保留一个切分，则沿所取子列，离零最近的格线位于 $c/n^2+o(n^{-2})$，$c>1/4$。当另外两组也切分时，这个位移保持它们的极限阈值比。只有两组切分时，总降幅至多 $58/(64\cdot16)$，三组同时切分可以超过此值。若改在任意给定中心周围独立均匀抽取半宽为 $a_n$ 的原点偏移，且 $na_n\to\infty$，即使同时记录了实际偏移量，风险仍趋于 $1/12$。在高区间，格线落在展开度与其极限原子之间的概率为 $O_\varepsilon((nh_n)^{-1}+(na_n)^{-1})$。[移动原点的锐误差与 $1/n$ 尺度的极限律](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7344889876)

`MODEL / ARGUED` 相同的格号频率可以伴随不同的高度联合分布。保持上述调好的格宽，将原点移至 $v/n$ 并隐去 $v$。用上述最优 $r_h$ 记 $v(r)=a_h/r_h-a_h/r$。一种模型固定取 $v(1/2)$，另一种依已知的等权二点分布，在 $v(1/3)$ 与 $v(2/3)$ 之间独立于所抽零点地选取位移。两者的高组在极限下都等概率占两格，另两组各自集中在两种模型共有的一个格号。两个整数格号分布的总变差距离趋于零，其高度恢复风险却分别趋于 $119/1536$ 与 $17/216$。在第二种模型中，一并记录偏移量可把极限风险降至 $5/64$。[给定格号的条件均值与记录偏移量的收益](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7345237780)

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

- <a id="mirror-native-third-turn-order-reference"></a> [同一对原生门先后对调，终点何时能读出拼接次序？](ch03-s04-norm-thirty-ray-contrast.md#hub-test-native-third-turn-order-reference)
- <a id="mirror-native-order-class-bit-reference"></a> [若观察者多记一比特，能把反序检出率提高多少？](ch03-s04-norm-thirty-ray-contrast.md#hub-test-native-order-class-bit-reference)

<a id="mirror-inverse-leg-calibrates-order"></a>

### 两条轴都藏起来，怎样标定交换次序的差异？

[推导与观测步骤](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#short-order-inverse-leg-calibrates-order)

- <a id="mirror-inverse-leg-prime-diagonals"></a> [两段弧的延迟共享一个带符号零点时，哪些素数幂可以读出？](ch03-s04-s04-prime-frequency-clock-filters.md#filter-two-delay-inverse-leg-prime-diagonals)
- <a id="mirror-two-delay-shifted-prime-crossing"></a> [两族斜线相交时，能否分开测出两个跳变？](ch03-s04-s04-prime-frequency-clock-filters.md#filter-two-delay-two-delay-shifted-prime-crossing)
- <a id="mirror-two-delay-prime-noncancellation"></a> [在内部素数幂交点，未平移的两个贡献能否严格抵消？](ch03-s04-s04-prime-frequency-clock-filters.md#filter-two-delay-two-delay-prime-noncancellation)
- <a id="mirror-two-delay-neighbor-prime-resolution"></a> [只测有限零点目录时，两个已知素数幂位置可以靠多近？](ch03-s04-s04-prime-frequency-clock-filters.md#filter-two-delay-two-delay-neighbor-prime-resolution)
- <a id="mirror-two-delay-primes-thirty-one-thirty-two"></a> [有限零点目录能否分开相邻的 $31$ 与 $32=2^5$？](ch03-s04-s04-prime-frequency-clock-filters.md#filter-two-delay-two-delay-primes-thirty-one-thirty-two)
- <a id="mirror-two-delay-common-reference-height"></a> [两窗共用同一参考，所需的截断高度可以降低多少？](ch03-s04-s04-prime-frequency-clock-filters.md#filter-two-delay-two-delay-common-reference-height)
- <a id="mirror-two-delay-unknown-prime-brackets"></a> [窗口中心偏离素数幂时，要在哪里再读两次？](ch03-s04-s04-prime-frequency-clock-filters.md#filter-locate-two-delay-unknown-prime-brackets)
- <a id="mirror-two-delay-unknown-prime-grid"></a> [事先不知道两个位置之间的间隔在哪里，怎样从一列窗口中找到它们？](ch03-s04-s04-prime-frequency-clock-filters.md#filter-locate-two-delay-unknown-prime-grid)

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

- <a id="mirror-short-order-calibration-noise"></a> [用端点读数预测微小换序差，直接相加要付出多少精度？](ch03-s04-norm-thirty-ray-contrast.md#hub-arc-short-order-calibration-noise)
- <a id="mirror-native-unknown-angle-minimax"></a> [如果只校准了相对转角的范围，观察者该怎样分配不同自旋的权重？](ch03-s04-norm-thirty-ray-contrast.md#hub-arc-native-unknown-angle-minimax)
- <a id="mirror-native-angle-band-chebyshev-threshold"></a> [转角落在连续区间时，多项式的最佳误差界何时真能由自旋制备达到？](ch03-s04-norm-thirty-ray-contrast.md#hub-arc-native-angle-band-chebyshev-threshold)
- <a id="mirror-native-narrow-angle-confidence"></a> [当最小可分辨转角和容许漏报率一起下降时，短弧比较要放大多少倍？](ch03-s04-norm-thirty-ray-contrast.md#hub-arc-native-narrow-angle-confidence)
- <a id="mirror-three-rational-clock-fringes"></a> [一条完整的干涉曲线能告诉观察者，各条等预算路径占多少权重吗？](ch03-s04-norm-thirty-ray-contrast.md#hub-arc-three-rational-clock-fringes)
- <a id="mirror-three-rational-clock-phase-inversion"></a> [只选一个相位设置，怎样同时读出三条路径的权重？](ch03-s04-norm-thirty-ray-contrast.md#hub-arc-three-rational-clock-phase-inversion)
- <a id="mirror-three-clock-intensity-inverse"></a> [只测回返强度，究竟剩下哪些路径分布？](ch03-s04-mirror-clock-resolution.md#reunion-phase-three-clock-intensity-inverse)
- <a id="mirror-three-clock-mean-and-fringe"></a> [从汇合时的干涉曲线，可以读到平均走了多久吗？](ch03-s04-mirror-clock-resolution.md#reunion-phase-three-clock-mean-and-fringe)
- <a id="mirror-three-clock-cycle-inverse"></a> [观察者若只拿到演化后的状态，能在终点恢复三只钟的权重吗？](ch03-s04-mirror-clock-resolution.md#reunion-phase-three-clock-cycle-inverse)
- <a id="mirror-three-clock-spectral-cycle"></a> [让三份弧态共用一个零点钟，能从汇合处读出什么？](ch03-s04-mirror-clock-resolution.md#reunion-phase-three-clock-spectral-cycle)
- <a id="mirror-orthogonal-boost-clock-and-frame"></a> [同一末态速度能否把两次正交变换等同于一次直达变换？](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-reunion-orthogonal-boost-clock-and-frame)
- <a id="mirror-reunion-ordered-velocity-triangle"></a> [若要求在同一事件真正重逢，并把途中走过的钟时也算进去，能否留下次序的痕迹？](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-reunion-reunion-ordered-velocity-triangle)
- <a id="mirror-orthogonal-boost-inverse"></a> [一只末态钟与一根标记轴能反推出两次正交助推各自的钟率吗？](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-reunion-orthogonal-boost-inverse)
- <a id="mirror-two-boost-angle-from-reversal"></a> [若不知道两根助推轴是否正交，能否把轴角与两段钟率分别测出来？](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-reunion-two-boost-angle-from-reversal)
- <a id="mirror-three-clock-two-cycle-settings"></a> [只允许交换两份态和循环三份态时，至少要几种延迟设置才能读全路径权重？](ch03-s04-mirror-clock-resolution.md#reunion-phase-three-clock-two-cycle-settings)

- <a id="mirror-smooth-reunion-velocity-triangle"></a> [用有限推力转弯，两只钟仍能在同一事件重逢、钟面相同而陀螺方向不同吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-smooth-reunion-velocity-triangle)
- <a id="mirror-reunion-steering-time-infimum"></a> [若每次转弯都有推力上限，完成这次等钟重逢至少要多少固有时？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-reunion-steering-time-infimum)
- <a id="mirror-reunion-path-field-gradient"></a> [两只钟重逢时，若钟面和陀螺都相同，哪一种局部读数还能区分它们走过的路？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-reunion-path-field-gradient)
- <a id="mirror-reunion-gradient-finite-resolution"></a> [若固定出发点和重逢点，把两条路线切得越来越细，还能测出多大的差异？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-reunion-gradient-finite-resolution)
- <a id="mirror-monotone-path-moment-completeness"></a> [知道端点和每个方向的总步数，哪些场读数足以识别整条路线？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-monotone-path-moment-completeness)
- <a id="mirror-reunion-zero-spectrum-field"></a> [用零点钟标定探针的空间分布时，等钟路线能分辨完整谱与有限截断吗？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-reunion-zero-spectrum-field)
- <a id="mirror-hexagram-path-concatenation-census"></a> [把正交两段的次序反复对换，六十四卦的输运最终会一致吗？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-hexagram-path-concatenation-census)
- <a id="mirror-hexagram-executable-prefixes"></a> [若每一步都要通过整数整除门，何时能从停机时刻直接认出换序？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-hexagram-executable-prefixes)
- <a id="mirror-reunion-column-fourier-noise"></a> [有读数误差时，怎样知道恢复的路线仍然唯一？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-reunion-column-fourier-noise)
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
- <a id="mirror-native-register-axis-ambiguity"></a> [把所有地址的六个素数指数分别相加，能否判定三步后回到原来的轴？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-native-register-axis-ambiguity)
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
- <a id="mirror-quarter-hopf-fixed-resolution"></a> [参考旋子固定为 $1$，只读一根霍普夫轴需要多精细的角度分辨率？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-quarter-hopf-fixed-resolution)
- <a id="mirror-quarter-hopf-two-station-resolution"></a> [两端测站都可以移动时，单轴读数会把两个不同分支拉得多近？](appendix-a-hopf-fiber-clocks.md#hopf-probe-quarter-hopf-two-station-resolution)
- <a id="mirror-quarter-three-label-universal-probe"></a> [只知道一个自旋门的分母上限，不预先给出两个候选，怎样读出它属于哪个正交分支？](appendix-a-hopf-fiber-clocks.md#hopf-probe-quarter-three-label-universal-probe)
- <a id="mirror-quarter-hopf-rational-orbits"></a> [改变仪器的起始方向，哪些有理切片可以由同一个旋子相连？](appendix-a-hopf-fiber-clocks.md#hopf-probe-quarter-hopf-rational-orbits)
- <a id="mirror-quarter-hopf-two-input-risk"></a> [只有独立制备的自旋态可读时，增加一根正交输入轴能节省多少次重复？](appendix-a-hopf-fiber-clocks.md#hopf-probe-quarter-hopf-two-input-risk)
- <a id="mirror-quarter-hopf-spectrum-band"></a> [把细小的霍普夫轴读数差编码为延迟后，零点钟需要多宽的谱带才能辨认它？](appendix-a-hopf-fiber-clocks.md#hopf-probe-quarter-hopf-spectrum-band)
- <a id="mirror-quarter-hopf-fixed-copy-instrument"></a> [能否只用自旋输出模拟零点钟暗端口，不另外输入延迟？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-quarter-hopf-fixed-copy-instrument)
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
- <a id="mirror-native-subdivide-one-law"></a> [如果把一次转动和两次转动使用同一套抽取规则，究竟哪种观测会保持等价？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-native-subdivide-one-law)
- <a id="mirror-arc-equal-clock-spin-two-circuits"></a> [沿同一赤道走一圈与两圈，怎样让时钟相同，却在相干合束时读到圈数？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-equal-clock-spin-two-circuits)
- <a id="mirror-native-subdivision-coherent-signed-register"></a> [把一段演化在中间切开，什么时候真的保留了路径振幅？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-native-subdivision-coherent-signed-register)
- <a id="mirror-free-shell-pell-calibration"></a> [两臂各自始终只用一个有理速度参数，和理想标定能相差多少？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-free-shell-pell-calibration)
- <a id="mirror-free-shell-pell-paired-zero"></a> [同一个有理标定误差，用几何指针和零点钟去读，会多大？](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-free-shell-pell-paired-zero)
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

[只测[零点相位钟](#mirror-arc-literal-pointer-prime-gains)的斜率跳变，增益要扫到多大才能恢复指针的三个平方分量？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-zero-literal-pointer-finite-scan)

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

[在[快慢顺序相反的两次行程](#mirror-clock-stations-invisible-speed-orders)间，能否用书中已核验的 RH 零点钟定位观察切面？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-zero-clock-cuts-first-prime-ratio)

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
- <a id="mirror-arc-hurwitz-minimum-interior-relabels"></a> [在带符号的二十四个旋子上，两条同端点、同为 $m$ 步的路线最少经几次局部替换才能相互变换？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-hurwitz-minimum-interior-relabels)
- <a id="mirror-arc-rh-first-prime-regional-clock-distances"></a> [把不同导轨安排的终点钟差送入配对零点探针，首个素数拐点能读出哪一段走得更快吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-rh-first-prime-regional-clock-distances)
- <a id="mirror-arc-two-barrier-free-clock-blind-region"></a> [单峰折返实验能找出整条剖面。若有两座等高峰，两端的自由钟还能看见它们之间的钟速排列吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-two-barrier-free-clock-blind-region)
- <a id="mirror-arc-rh-biased-window-signed-clock"></a> [首个素数拐点只依赖延迟绝对值。能否用一次相位扫描同时读出钟差的符号？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-rh-biased-window-signed-clock)
- <a id="mirror-arc-antipodal-winding-observer-memory"></a> [观察者只记住绕数除以 $d$ 的余数，对径绕行实验的半通量暗点还能保留多少？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-antipodal-winding-observer-memory)
- <a id="mirror-arc-high-energy-clock-transport-resolution"></a> [若按搬移钟速值的代价来衡量误差，高能钟的分辨率限制还有多大？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-high-energy-clock-transport-resolution)
- <a id="mirror-arc-native-fractional-clock-gate-law"></a> [一次均匀采样六十四门的更新，能否在相同端点读数下细分成两个半拍？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-native-fractional-clock-gate-law)
- <a id="mirror-arc-half-tick-native-address-information"></a> [在原生门的半拍细分中，若左右三爻各自仍然均匀，两边的抽样至少要有多大关联？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-half-tick-native-address-information)
- <a id="mirror-arc-coherent-half-gates-memory-cut"></a> [把两次半拍改为相干操作，观察者在中点的一次记忆能改变末端读数吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-coherent-half-gates-memory-cut)
- <a id="mirror-arc-coherent-half-gate-clock-input-sign"></a> [在两次相干半拍之间留下可区分的记录，末端成功计数总会减少吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-coherent-half-gate-clock-input-sign)
- <a id="mirror-arc-frequent-marked-native-clock-paths"></a> [在相干半拍实验中，把一拍分成越来越多的片段，并把每个片段的端点都记下来，最终会看到移动吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-frequent-marked-native-clock-paths)
- <a id="mirror-arc-native-clock-continuous-monitor-strength"></a> [在逐步记录的实验中，每次只留下微弱印记，怎样从总保留数读出记录强度？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-native-clock-continuous-monitor-strength)
- <a id="mirror-arc-zero-clock-scale-for-weak-marks"></a> [用零点钟触发微弱观察，该怎样在细分时调节增益？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-zero-clock-scale-for-weak-marks)
- <a id="mirror-arc-shared-zero-clock-clustered-cuts"></a> [若整拍共用同一个零点，观察者的记录会分散到同样多的行程上吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-shared-zero-clock-clustered-cuts)
- <a id="mirror-arc-orthogonal-octant-clock-matching"></a> [在 $S^3$ 上，直接走一个正交弧段与经另一个方向走两个正交弧段，何时能在同一终点对时？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-orthogonal-octant-clock-matching)
- <a id="mirror-arc-orthogonal-projected-maurer-cartan-phase"></a> [对同钟面的正交弧，能否给出一种两路完全相同的输运，又给出另一个可分辨方位的相位读数？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-orthogonal-projected-maurer-cartan-phase)
- <a id="mirror-arc-orthogonal-four-native-detour-azimuths"></a> [两步正交绕行若都能与直达路对时，终点的指针能看出中途到底有多少种方向吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-orthogonal-four-native-detour-azimuths)
- <a id="mirror-arc-orthogonal-two-entangled-detour-probes"></a> [把固定极化的指针换成两枚能联合制备的自旋，同一个中点方向能留下多强的终点差异？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-orthogonal-two-entangled-detour-probes)
- <a id="mirror-arc-octant-spin-connection-strength"></a> [对同一组正交弧段，若能改变指针服从的联络，闭路回指会怎样变化？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-octant-spin-connection-strength)
- <a id="mirror-arc-orthogonal-repeated-turn-query-limit"></a> [若可以重复输运同一枚指针，并在两次输运间调整它，多久能分辨离散绕行方位？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-orthogonal-repeated-turn-query-limit)
- <a id="mirror-arc-all-hurwitz-holonomy-alias-classes"></a> [对同一族自旋联络，把所有原生路径都查一遍，能认证连续空间的平坦性吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-all-hurwitz-holonomy-alias-classes)
- <a id="mirror-arc-zero-clock-finite-memory-blocks"></a> [每次都重新取零点与整趟共用一个零点之间，可以直接按记忆长度标定吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-zero-clock-finite-memory-blocks)
- <a id="mirror-arc-shared-unknown-reference-two-detours"></a> [若原生四方位的零方向没有对准实验室，重复自旋输运中还能读到格点吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-shared-unknown-reference-two-detours)
- <a id="mirror-arc-two-rational-triangles-exact-flatness"></a> [增加一条有理路线，能否排除原生闭路的平坦假象？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-two-rational-triangles-exact-flatness)
- <a id="mirror-arc-rational-waypoint-random-spin-test"></a> [在有理中点的检验中，若观察者每次随机选一个中点，有限精度能否稳定识别所有原生平坦假象？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-rational-waypoint-random-spin-test)
- <a id="mirror-arc-logarithmic-rational-waypoint-bank"></a> [在随机中点检验中，已知 $1\le |k|\le K$ 时，要用多少个固定中点才能保证平均暗端口概率至少 $1/4$？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-logarithmic-rational-waypoint-bank)
- <a id="mirror-arc-three-rational-waypoints-thirty-six"></a> [对 $1\le |k|\le36$，固定中点的最少数量能否精确算出？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-three-rational-waypoints-thirty-six)
- <a id="mirror-arc-prime-throat-signed-octant-word"></a> [同样的生成元各用一次，观察者凭什么读出弧段的拼接顺序？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-prime-throat-signed-octant-word)
- <a id="mirror-arc-klein-throat-prime-denominator-gap"></a> [允许任意插入咽喉翻转，能否替代可生成性沙盘里缺少的素数弧？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-klein-throat-prime-denominator-gap)
- <a id="mirror-arc-klein-spin-periodic-unfolding-control"></a> [克莱因缝合与 $720^\circ$ 自旋复原，能否单独迫使平面展开失去平移周期？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-klein-spin-periodic-unfolding-control)
- <a id="mirror-arc-klein-prime-eight-meridian-words"></a> [在素数旋子与咽喉门实验里，七次旋转与一次翻转的全部排列都能区分吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-klein-prime-eight-meridian-words)
- <a id="mirror-arc-klein-word-growth-and-octree"></a> [第一级数到八个的两种展开，在第二级还能数到同样多吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-klein-word-growth-and-octree)
- <a id="mirror-arc-norm-five-dense-two-axis-approximation"></a> [没有范数十三的弧，探测器能分辨多小的空缺？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-norm-five-dense-two-axis-approximation)
- <a id="mirror-arc-identical-endpoint-midpoint-window"></a> [两条路线对每个终点窗口都等价，赤道上的同一扇窗还能看出先后吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-identical-endpoint-midpoint-window)
- <a id="mirror-arc-seven-rational-endpoint-windows"></a> [保留四个坐标平方以后，还要从几个固定方向观察，才能区分所有实四元数端点射线？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-seven-rational-endpoint-windows)
- <a id="mirror-arc-reflected-block-sampling"></a> [如果全拍终点和半拍都相同，观察者至少要保存哪些信息才能还原四步的先后？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-reflected-block-sampling)
- <a id="mirror-arc-paired-zero-quarter-shift"></a> [把观察中心移动四分之一拍，能用同一组黎曼零点辨认时间反射吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-paired-zero-quarter-shift)
- <a id="mirror-arc-calibrated-prime-window-smoothing"></a> [在相同带宽下，给旋子路径读数加平滑窗，能把素数项的一阶校准误差消掉吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-calibrated-prime-window-smoothing)
- <a id="mirror-arc-native-hexagram-reflected-orders"></a> [能用 §38.18 的六十四个原生门在整数寄存器上实现同端点、同半拍的时间反射吗？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-native-hexagram-reflected-orders)
- <a id="mirror-arc-quarter-shift-one-prime-weil"></a> [四分之一拍的移窗差能否在显式公式的素数项中只选中一个素数？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-quarter-shift-one-prime-weil)

<a id="mirror-arc-full-zero-trace-symmetric-error"></a>

[把增益向两侧各偏移一次，能否直接控制整份零点读数的误差？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-zero-full-zero-trace-symmetric-error)

- <a id="mirror-arc-native-prime-tag-controller"></a> [同一部确定性的整数机器怎样在半拍显示同一旋子，却接着走不同的门？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-native-prime-tag-controller)

- <a id="mirror-arc-rational-clock-and-speed-square-match"></a> [走两倍长的正交弧，能否同时匹配固有时和低增益下的首个计时响应？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-rational-clock-and-speed-square-match)
- <a id="mirror-arc-length-double-evades-finite-clock-gains"></a> [预先选定有限种速率读数，能否保证区分一次与两次正交的弧长？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-length-double-evades-finite-clock-gains)
- <a id="mirror-arc-fixed-duration-finite-separator"></a> [实验时长在选仪器之前已经固定，一组有限读数能否分清单弧与双弧？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-fixed-duration-finite-separator)
- <a id="mirror-arc-regional-clocks-radar-and-volume"></a> [三座球壳站的钟、雷达回波与体积](ch03-s04-radar-clock-inversion.md#mirror-arc-regional-clocks-radar-and-volume)
- <a id="mirror-arc-shell-volume-from-grazing-returns"></a> [由掠射回波直接测量整个壳层的体积](ch03-s04-radar-clock-inversion.md#mirror-arc-shell-volume-from-grazing-returns)
- <a id="mirror-arc-shell-volume-and-local-noise"></a> [计时误差对体积和局部尺规的影响](ch03-s04-radar-clock-inversion.md#mirror-arc-shell-volume-and-local-noise)
- <a id="mirror-arc-relative-detour-finite-order-trigram"></a> [两条绕行的完整速率记录都相同，哪几类有理中点会使相对平行输运在有限次后复原？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-relative-detour-finite-order-trigram)
- <a id="mirror-arc-one-clock-complete-range-threshold"></a> [在给定时长和速限下，一只可调速率仪什么时候就足以辨认绕行？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-one-clock-complete-range-threshold)
- <a id="mirror-arc-finite-gain-speed-reconstruction-bound"></a> [固定实验时长后，怎样实际选取一组有限增益，并把读数误差换算为弧长误差？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-finite-gain-speed-reconstruction-bound)

<a id="mirror-arc-clock-optimal-single-gain-gap"></a>

[面对有误差的速率读数，一只仪器应调到哪个增益？](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-zero-clock-optimal-single-gain-gap)

- <a id="mirror-arc-klein-prime-endpoint-history-multiplicity"></a> [每条指令历程等权时，同一投影端点收到多少条路径？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-klein-prime-endpoint-history-multiplicity)
- <a id="mirror-arc-klein-prime-zero-pair-quadrature"></a> [把同一素数钟读在一对共轭零点上，还能读出喉口次序的方向偏差吗？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-klein-prime-zero-pair-quadrature)
- <a id="mirror-arc-klein-three-history-phase-port"></a> [三条历程时长相等，某个端点的探测概率能否降到零？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-klein-three-history-phase-port)
- <a id="mirror-klein-two-primes-detect-every-nonreal-zero"></a> [固定两只素数钟，能否保证每对非实零点都有一只有方向读数？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-klein-two-primes-detect-every-nonreal-zero)
- <a id="mirror-arc-orthogonal-area-uniform-detour"></a> [中间点的方位完全未知时，一个固定面积读数能辨出一次正交和两次正交吗？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-orthogonal-area-uniform-detour)
- <a id="mirror-prime-two-offsets-gate-hand-zero-sign"></a> [把门方向反过来，与把零点换成共轭零点，可以用同一组观测分辨吗？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-prime-two-offsets-gate-hand-zero-sign)

- <a id="mirror-arc-area-midpoint-tolerance"></a> [折线路线的转接点只近似正交时，端点平面的面积判别能容忍多大偏差？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-area-midpoint-tolerance)
- <a id="mirror-detour-area-sharp-midpoint-gap"></a> [中间点的两个点积都容许误差 $d$ 时，面积仪需要多准？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-detour-area-sharp-midpoint-gap)
- <a id="mirror-orthogonal-snapshot-count-by-wait"></a> [若两张快照之间允许停等，多少次中途观测才能保证看到正交绕行？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-orthogonal-snapshot-count-by-wait)
- <a id="mirror-orthogonal-equal-proper-time-hidden-gap"></a> [若两只钟还必须积累相同固有时，至少要有多长的观测空档，才能把一次和两次正交藏在里面？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-orthogonal-equal-proper-time-hidden-gap)
- <a id="mirror-arc-proper-time-prime-snapshot-probability"></a> [对一对事先固定、固有时相同的路线，用一个零点来安排多张快照，有多大机会拍到绕行？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-proper-time-prime-snapshot-probability)
- <a id="mirror-arc-area-phase-optimal-coupling"></a> [面积只通过一个周期相位显现时，怎样设定仪器增益？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-area-phase-optimal-coupling)
- <a id="mirror-orthogonal-single-scheduled-position-sample"></a> [只能在一个预先选定的实验室时刻拍一张投影，怎样保证认出绕行？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-orthogonal-single-scheduled-position-sample)
- <a id="mirror-arc-finite-prime-catalogue-worst-start"></a> [在书中已有的有限纵标表上，最难观察的绕行会被多少行拍到？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-finite-prime-catalogue-worst-start)
- <a id="mirror-orthogonal-clock-matched-band-dwell"></a> [若照片只能分辨离端点圆周较远的位置，钟匹配还能保证多长的可见时段？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-orthogonal-clock-matched-band-dwell)
- <a id="mirror-arc-two-prime-shared-trigger"></a> [两只素数钟共用一台触发器，能多识别多少次正交绕行？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-two-prime-shared-trigger)
- <a id="mirror-arc-all-starts-even-readout"></a> [同一个末端读数，什么时候在每个起点都看不出多走了一次正交弧？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-all-starts-even-readout)
- <a id="mirror-arc-first-128-zero-shutter-jitter"></a> [快门有计时误差时，前 128 个零点还能识别多少次绕行？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-first-128-zero-shutter-jitter)
- <a id="mirror-arc-two-moments-all-starts"></a> [若同一只表既记平均值也记波动，一次和两次正交还会处处等价吗？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-two-moments-all-starts)
- <a id="mirror-arc-one-two-orthogonal-inverse-gain"></a> [正交平均在哪个方向压低误差，反过来重建时又会把误差放大多少？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-one-two-orthogonal-inverse-gain)
- <a id="mirror-arc-native-tick-readout-law-gap"></a> [六十四门的仪表要保留哪些标签，才分得出一拍和两拍？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-native-tick-readout-law-gap)
- <a id="mirror-arc-two-blind-cuts-same-endpoint"></a> [两位观察者各自看不出走了一拍还是两拍，把同一终点的读数对齐以后能看出吗？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-two-blind-cuts-same-endpoint)
- <a id="mirror-arc-prime-clocks-reused-trigram-returns"></a> [同一个黎曼零点驱动两拍六十四门时，交换左右卦能使什么返回原位？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-prime-clocks-reused-trigram-returns)
- <a id="mirror-arc-swapped-gates-dark-port"></a> [每条路径都走两拍时，64 种门地址能在同一个探测端口完全相消吗？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-swapped-gates-dark-port)
- <a id="mirror-arc-rotor-prime-power-height-contrast"></a> [能否从同一套双侧门的两种观测设置直接读出素数幂权重？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-rotor-prime-power-height-contrast)
- <a id="mirror-arc-prime-gram-joined-leg-defect"></a> [两段素数钟各自有实的相位读数，把它们相乘能否得到完整路径的读数？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-prime-gram-joined-leg-defect)
- <a id="mirror-arc-zero-index-at-shutter-threshold"></a> [要保证在前 128 个零点上识别至少 100 次绕行，快门最多可以差多少？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-zero-index-at-shutter-threshold)
- <a id="mirror-arc-two-native-address-negative-lift-bit-cost"></a> [两拍原生门在射影上闭合、在旋子上却差一个负号，第二个地址至少要改几爻？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-two-native-address-negative-lift-bit-cost)
- <a id="mirror-arc-depth-four-missing-prime-exact-gap"></a> [缺少范数十三的弧时，走四枚范数五旋子，最近能把霍普夫方向送到哪里？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-depth-four-missing-prime-exact-gap)
- <a id="mirror-arc-zero-catalogue-dephasing-invisible-total"></a> [有限零点表上，所有相干性都丢掉了，总点击率还能与完全相干时一模一样吗？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-zero-catalogue-dephasing-invisible-total)
- <a id="mirror-arc-smooth-gate-prime-square-bias"></a> [平滑地选取三爻符号时，黎曼显式公式能预测两拍旋子返回率的偏差吗？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-smooth-gate-prime-square-bias)
- <a id="mirror-arc-swapped-prime-conjugate-optimal-probe"></a> [两拍交换地址后，哪一根探针最能读出共轭零点留下的方向差？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-swapped-prime-conjugate-optimal-probe)
- <a id="mirror-arc-dark-port-best-memory-bit"></a> [记录哪一位路径信息，才能使六十四门的全暗端口最亮？](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-dark-port-best-memory-bit)

<a id="mirror-arc-eight-octant-clock-metric"></a>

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

- <a id="mirror-arc-native-suffix-traces-compose"></a> [同端点、同钟而末标架不同的两条路，拼接同一个卦门后还能怎样比较？](appendix-g-native-population-clock-calibration.md#population-clock-native-suffix-traces-compose)

- <a id="mirror-arc-four-tick-reunion-resolution-law"></a> [仪器把距离不超过 $\epsilon$ 的两个末端读作重合时，会登记多少次重逢？](appendix-g-native-population-clock-calibration.md#population-clock-four-tick-reunion-resolution-law)

- <a id="mirror-arc-native-reunion-preparation-measure"></a> [两次均匀选择卦门，直角重逢的频率如何随起点的制备方式改变？](appendix-g-native-population-clock-calibration.md#population-clock-native-reunion-preparation-measure)

- <a id="mirror-arc-rational-equal-speed-approach"></a> [在两路已经精确同钟的条件下，有理起点能否让两个方向也逐段等速？](appendix-g-native-population-clock-calibration.md#population-clock-rational-equal-speed-approach)

- <a id="mirror-arc-native-eighth-chord-prime-frequency"></a> [每行内共用一个起点、各行可取不同起点时，四拍弦长的哪个偶次矩首次反映这一选择？](appendix-g-native-population-clock-calibration.md#population-clock-native-eighth-chord-prime-frequency)

<a id="mirror-arc-eight-suffixes-distinguish-native-operators"></a>

**若事先知道未知算子由原生卦门生成，最少需要几种固定后缀实迹读数？** `MODEL` 在[拼接后缀的迹实验](#mirror-arc-native-suffix-traces-compose)中，候选为 $U=T(l,r)$，其中 $l,r$ 为带符号 Hurwitz 单位，且同时换号表示同一算子。以 $l$ 的第一个非零坐标为正选代表，共 $12\cdot24=288$ 个。由恒等算子起，每次左乘任一原生卦门并按此约定化简，最短字长 $0,1,2,3$ 的算子数依次为 $1,64,222,1$。各次实验只读取四维实迹，所有后缀在实验前固定。

`ARGUED` 把六个正负号转成 $0,1$（负为零，正为一），按左侧 $i,j,k$ 再右侧 $i,j,k$ 的顺序从最高位读到最低位，以这个二进制序号指代后缀。每个候选在后缀 $(\sigma,\tau)$ 上的整数读数是

$$
v_U(\sigma,\tau)=(l_0-\sigma\cdot\operatorname{Im}l)(r_0-\tau\cdot\operatorname{Im}r).
$$

依次使用序号 $5,12,19,30,32,42,49,63$，所得不同读数向量的数量依次为 $7,27,73,111,161,240,270,288$。因此八个后缀足够。最接近的两个向量在最大坐标差意义下相差一，单项绝对误差严格小于 $1/2$ 时逐项舍入即可恢复全部整数读数。

`ARGUED` 七个后缀的下界可用下列有限整数组合检验复算。对每对不同行 $(U,U')$ 建立 64 位掩码，其第 $j$ 位等于一当且仅当 $v_U(j)\ne v_{U'}(j)$。去重后有 7649 个掩码。删除包含另一个掩码为真子集的项，余 5800 个。一个后缀集合能辨认全部候选，恰当其比特掩码与每个保留掩码的按位与均非零。任一非空集合可将其中一个序号异或平移至零。左右两侧分别翻转固定的虚坐标符号会置换候选行，重新规范 $l$ 时把 $r$ 同时换号即可保持乘积。故只需查含零的七元集合。删除已被零号列区分的项，还剩 2389 个掩码。遍历 $\{1,\ldots,63\}$ 的六元子集，将每个子集加上零号列测试，共 $\binom{63}{6}=67945521$ 次，满足全部掩码者为零。因此八是此仪器对原生算子作非自适应精确辨认的最小设置数。

使用 Python 3.10 或更高版本，在书库根目录运行 `python3 books/omega-unification/replay/native-fixed-suffix-traces.py` 即可用整数重建 288 行读数。程序把含零号设置的其余六项分为两个三元组，对 39,711 个首组三元组逐一检验是否存在能区分全部算子的搭配。

- <a id="mirror-arc-two-labelled-native-chords-determine-zero-phase"></a> [知道每条弦来自哪个地址，能否找回无标签统计中丢失的零点相位方向？](appendix-g-native-population-clock-calibration.md#population-clock-two-labelled-native-chords-determine-zero-phase)

<a id="mirror-arc-rational-seeds-preserve-prime-frequency"></a>

**只允许有理单位旋子作为起点，还能得到四拍弦长的素数幂极限吗？** `MODEL` 在[八次弦长矩实验](#mirror-arc-native-eighth-chord-prime-frequency)中固定整数 $m\ge2$。每行把 $\gamma\log m$ 化为主角 $\theta\in[-\pi,\pi]$，取 $t=\tan(\theta/4)$。对整数精度参数 $Q\ge1$，以最近整数 $b$ 近似 $Qt$，平局任选其一。实际制备如下有理旋子。

$$
q_{Q,b}=\frac{Q^2-b^2+2Qb\,k}{Q^2+b^2}.
$$

其范数恰为一，两个非零坐标的公分母至多 $2Q^2$。所有卦门因子均有有理坐标，所以转移后的四个拍末状态和弦长平方也都是有理数。

`ARGUED` 制备角为 $\widehat\theta=4\arctan(b/Q)$。由于 $\arctan$ 的导数绝对值至多一，$|\widehat\theta-\theta|\le2/Q$。每行的实际读数 $2\mathbb E D^8-71=\cos(4\widehat\theta)$ 与目标余弦最多相差 $8/Q$。若 $N(X)$ 为高度 $X$ 以下计入重数的正零点数，则在原有显式公式误差之外，高度归一化和只增加至多 $8N(X)/(XQ)$ 的绝对误差。取 $Q=\lceil(\log X)^2\rceil$，由 $N(X)=O(X\log X)$ 得到与连续制备相同的固定频率极限 $-\Lambda(m)/(2\pi m^2)$。这里的[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)用于确定零点项，而门的有理坐标负责每一行的精确执行。

在 $X=284,\ Q=32$ 时，用 128 位球算术将首 128 个正零点对应的 $b$ 各自确定为唯一整数，再用有理切比雪夫恒等式计算 $\cos(4\widehat\theta)$。得到的高度归一化和在 $m=2,4,6$ 时分别为 $-0.01122,-0.03115,-0.06458$（五位小数）。同一批行与连续制备之差的绝对值分别小于 $0.00070,0.00165,0.00213$。

<a id="mirror-arc-axial-rational-height-sharp-law"></a>

**沿一条固定坐标轴调节起点，局部等速的精度要付出多少分母？** `ARGUED` 沿用[右侧三爻反转实验](#mirror-arc-rational-equal-speed-approach)，把初态限制为围绕 $k$ 轴的有理单位旋子 $q=(a+bk)/H$。取 $H>0$ 为最小公分母，于是 $a^2+b^2=H^2$。用两条轴向速度的平方差定义无量纲读数 $E=|v_B^2-v_A^2|/(4\mu^2)$。转轴保留 $k$ 分量，在赤道平面上的旋转余弦为 $(a^2-b^2)/H^2$，给出

$$
E=\left|1+2\frac{a^2-b^2}{H^2}\right|=\frac{|4a^2-H^2|}{H^2}\ \ge\ \frac{2H-1}{H^2}.
$$

本原勾股三元组的斜边 $H$ 为奇数，两个直角边有一个为零时也成立。因此偶数 $2|a|$ 与 $H$ 至少相差一。小于 $H$ 时，它的平方最大为 $(H-1)^2$，大于 $H$ 时，平方最小为 $(H+1)^2$。两侧较小的平方差正是 $2H-1$。

无穷多个分母能取等。令 $Q+P\sqrt3=(2+\sqrt3)^{2m+1}$，$m\ge0$。二项式展开给出 $Q\equiv2\pmod3$。取 $a=(Q-2)/3$、$b=P$、$H=2a+1$。将 $Q^2-3P^2=1$ 代入可得 $b^2=3a^2+4a+1$，从而 $a^2+b^2=H^2$。又因 $\gcd(a,H)=1$，$H$ 确为最小分母。前两个非平凡初态为 $(8+15k)/17$ 与 $(120+209k)/241$。所以在该固定轴的全部有理制备中，随分母趋于无穷，$HE$ 的下极限恰为 $2$。该精度限制作用于局部速度读数，两条四拍路线在每次实验中的端点和总钟读数仍然严格相合。

<a id="mirror-arc-seven-observer-selected-native-suffixes"></a>

**观察者保留上一读数，再决定接上哪个卦门，最坏情况下能节省几次实验？** `MODEL` 采用[原生算子的后缀实迹表](#mirror-arc-eight-suffixes-distinguish-native-operators)。未知的 288 个算子之一在各次重制中保持固定。每次重新制备，接上一个选定后缀，读取一个精确整数。观察者只用已经读到的值来决定下一设置。设置数按完整的实迹实验计，每个实迹仍需要其基准输入。

`ARGUED` 七次足够。第一步使用序号零。此后，对于每个后缀，把当前候选按其读数分组并将各组大小从大到小排列。只考虑能分出至少两组的后缀。选这列组大小字典序最小的后缀，平局取序号最小者。按实际读数保留对应组，直到候选唯一。直接用前面的整数表执行，深度 $1,2,3,4,5,6,7$ 的叶子数依次为 $2,0,30,64,116,60,16$。这合计覆盖全部 288 个算子。在均匀先验下该策略的平均实验数是 $1400/288=175/36$。

下界可用同一张表递推。以 $F(S,d)$ 表示在剩余 $d$ 次内能否区分候选集 $S$。单元素集为真，$d=0$ 且至少有两个候选时为假。其余情形，逐列检查是否存在某个后缀，使该列分成至少两个非空子集，且每个子集的 $F(\cdot,d-1)$ 都为真。每列至多七个整数值，可直接删去 $|S|>7^d$ 的状态。用候选行的位集记忆化即可复算。首列由符号翻转对称性可固定为零。在此首列上，读数 $-4,-2,-1,0,1,2,4$ 的组大小为 $1,16,64,126,64,16,1$。给各组再用五次实验，其递推值依次为真、真、真、假、真、真、真。首读为零的分支已排除总深度六。因此观察者按读数选门的最优最坏成本为七次，比全部预设后缀少一次。

<a id="mirror-arc-one-prime-speed-resolution-frequency"></a>

**§30.6 的一条素数弧，能以多高的频率通过局部等速检测？** `MODEL` 在[固定转轴实验](#mirror-arc-axial-rational-height-sharp-law)中，只保留[§30.6 的范数五旋子](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s06-information-generability-and-missing-arc-gaps.md) $1+2k$。把其归一化后连用两次，得到单位旋子 $z=(-3+4k)/5$。第 $m$ 次实验从 $q_m=z^m$ 出发，$m=1,2,\ldots$。以 $E_m=|v_B^2-v_A^2|/(4\mu^2)$ 读取同一对四拍路线的局部速度差。若 $\alpha=\arg z$，则 $E_m=|1+2\cos(2m\alpha)|$。

`ARGUED` 对检测阈值 $0\le e\le1$，通过检测的实验占有自然密度

$$
\lim_{N\to\infty}\frac{\#\{1\le m\le N:E_m\le e\}}{N}
=\frac{\arccos((-1-e)/2)-\arccos((-1+e)/2)}{\pi}.
$$

在平面 $\mathbb Z[k]$ 上，$z=(1+2k)/(1-2k)$ 的分子与分母是互不相伴的高斯素数，因此 $z$ 的任意正整数次幂都不等于一。对任意非零整数 $h$，把 $z^{2hm}$ 从 $m=1$ 加到 $N$ 是公比异于一的有限几何级数，除以 $N$ 后趋于零。由圆周等分布判据，$2m\alpha$ 的极限分布均匀。阈值约束给出 $(-1-e)/2\le\cos(2m\alpha)\le(-1+e)/2$，两段圆弧的总长度除以整圆长度即得上式。$e$ 趋于零时，密度与 $2e/(\pi\sqrt3)$ 之比趋于一。每个正阈值都能被无穷多次达到；精确等速受有理起点的奇偶性排除。这里在固定轴轨道上按实验序号计频。

<a id="mirror-arc-native-suffix-trace-error-distance"></a>

**读错或漏掉几项，观察者还能唯一恢复输运算子？** `ARGUED` 在[固定后缀实验](#mirror-arc-eight-suffixes-distinguish-native-operators)中，对同一算子独立制备，依次读完全部 64 个后缀。把 288 行整数读数视作码字。两个码字的汉明距离是同一设置给出不同读数的项数。为复算，按前文分式生成所有行，对每个无序行对 $(a,b)$ 累加 $\sum_{j=0}^{63}\mathbf1_{a_j\ne b_j}$。在 $41\,328$ 个行对中最小距离为 $20$，有 $1\,152$ 对达到。一个可直接核查的最近对为 $T(1,-t),T(i,-t)$，其中 $t=(1+i+j+k)/2$。左侧因子在四种左三爻上不同，右侧因子在五种右三爻上非零，乘积有 $4\cdot5=20$ 项不同。

若观察者知道哪些设置被漏掉，漏掉 $s$ 项并另有至多 $e$ 项任意错读时，所有算子都能唯一恢复的充要条件为 $2e+s<20$，这里 $e,s$ 为允许的非负整数上限。删掉坐标至多把最近距离降低 $s$，其余错误最多把读数从真行移开 $e$ 步。反过来，在最近对不同的项里先删去最多 $s$ 项，若余下至多 $2e$ 项，就能在两行之间分派这些位置，得到双方都可能产生的同一记录。因此全部设置可以保证纠正九次任意错读，或十九次已标记的漏读。

只使用书中顺序固定的八个设置时，最小汉明距离降为一，共有 $160$ 对只有一项不同。例子为 $T(i,-t)$ 和 $T(1,t)$，唯一差异在后缀编号 $12$。八项在精确读数下足以辨认全部算子；这个具体选择丢掉一项便可能无法辨认。

<a id="mirror-arc-pell-sharp-full-rational-speed-gap"></a>

**改变初始旋子的转轴，能在任意大的精度分母上达到局部速差的下界吗？** `ARGUED` 在[双侧反转门实验](#mirror-arc-rational-equal-speed-approach)中写 $\ell=(1,1,1)$、$q=(a+bi+cj+dk)/H$，$H>0$ 为最小公分母。定义带符号的读数 $F=\ell\cdot R_q\ell$。两段速度平方之差的绝对值为 $4\mu^2|F|$。用 $a^2+b^2+c^2+d^2=H^2$ 展开共轭，有

$$
H^2 F=6a^2+2(b+c+d)^2-3H^2 .
$$

已有奇偶性下界 $|F|\ge1/H^2$。当分子绝对值为一时，模三余数为 $2(b+c+d)^2$，故只能取 $-1$。

下面构造无穷多种取等的分母。从 $(s,H)=(1,1)$ 出发，迭代 $(s,H)\mapsto(5s+6H,4s+5H)$。直接展开可见 $2s^2-3H^2=-1$ 保持不变，$H$ 为严格递增的奇数。取 $S=\pm s$ 使 $S\equiv1\pmod3$，并令

$$
z=(S-1)/3,\qquad x+y=(2S+1)/3,\qquad x-y=H .
$$

右侧给出的和与差均为奇数，所以 $x,y,z$ 为整数。它们的和为 $S$，平方和为 $H^2/2+(2S^2+1)/6=H^2$。若有公共素因子同时整除 $H,x,y,z$，它也整除 $H,S$，这与 Pell 恒等式矛盾。因此纯单位旋子 $q=(xi+yj+zk)/H$ 的最小分母就是 $H$，代入首式精确给出 $F=-1/H^2$。开头的两个非平凡起点是 $(i-8j-4k)/9$ 与 $(81i-8j+36k)/89$。沿这族制备 $H^2|F|$ 恒等于一，固定坐标轴制备则有[一阶精度下限](#mirror-arc-axial-rational-height-sharp-law)。共同拍长取 $D>2\pi/3$ 时，两条四拍路线在每个起点都有同一端点和同一总固有时。

<a id="mirror-arc-rational-height-prime-obstruction"></a>

**能达到 $1/H^2$ 的分母有无穷多个，哪些分母一定错过？** `ARGUED` 在[有理旋子速差实验](#mirror-arc-pell-sharp-full-rational-speed-gap)中，设 $H$ 为奇数，$s=b+c+d$，记 $N=H^2F$。则

$$
s^2+3a^2=(3H^2+N)/2,\qquad N\equiv3\ \text{或}\ 11\pmod{12}.
$$

模四结论来自四个分子恰有一个奇数，所以 $a,s$ 的奇偶性相反；模三有 $N\equiv2s^2$。对任意奇素数 $p\equiv2\pmod3$，若 $p\mid s^2+3a^2$，则 $p$ 同时整除 $a,s$。否则 $s/a$ 在模 $p$ 下给出 $-3$ 的平方根，$(-1+s/a)/2$ 将是非平凡三次单位根，与 $3\nmid(p-1)$ 矛盾。因此右侧出现这种素数的一次赋值就排除该 $N$。

取 $N=-1$、$p=11$。奇分母 $H\equiv\pm2\pmod{11}$ 时分子 $3H^2-1$ 被 11 整除。每一类有 11 个模 121 的提升，因为导数 $6H$ 模 11 非零，其中恰有一个被 $121$ 整除。故在全部奇数分母中，至少 $20/121$ 的自然相对密度由此一条规则排除取等。

例如 $H=13$ 时，绝对值小于 11 的容许分子只有 $-1,3,-9$。相应右侧分别是 $253=11\cdot23$、$255=3\cdot5\cdot17$、$249=3\cdot83$，均含上述类型的一次素因子。取 $(a,b,c,d)=(-9,-6,-4,6)$，平方和为 $169$，最小分母为 $13$，得到 $N=11$。所以此分母的最小归一化速差恰为 $11/169$。

<a id="mirror-arc-native-clock-spectrum-height-doubling"></a>

**把起点的最小分母从奇数 $h$ 翻倍，能获得新的局部钟读数吗？** `ARGUED` 沿用[双侧反转实验](#mirror-arc-pell-sharp-full-rational-speed-gap)的带符号读数 $F(q)=\ell\cdot(q\ell q^{-1})$，其中 $\ell=i+j+k$。令 $\mathcal F_H$ 为最小分母恰为 $H$ 的所有有理单位旋子的 $F$ 值集合。对每个奇数 $h$ 都有

$$
\mathcal F_{2h}=\mathcal F_h .
$$

取原生 Hurwitz 单位 $t=(1+i+j+k)/2$。它与 $\ell$ 可交换，因此右乘 $t$ 或 $\bar t$ 保留完整向量 $q\ell q^{-1}$。若 $q=(a+bi+cj+dk)/h$，四个整数的平方和等于奇数平方，模四可知恰有一个为奇数。将 $qt$ 写到分母 $2h$ 上，四个分子各为这四个数的带符号和，均为奇数。若某个整除 $h$ 的奇素数整除全部新分子，右乘共轭并清去二的幂，旧分子也均被它整除，违背最小分母。因此 $qt$ 恰有高度 $2h$。

反过来，设 $q$ 最小分母为偶数 $H$。四个分子模四的平方和为零，最小性迫使它们全为奇数；模八再知 $H=2h$ 且 $h$ 为奇数。把 $qt,q\bar t$ 都写到分母 $4h$ 上。对第一组，标量分子为 $a-b-c-d$，其余三个与它的差依次为 $2(b+c),2(c+d),2(b+d)$，均被四整除。又有 $qt+q\bar t=q$，所以第二组每一项与第一组对应项之和为原奇分子的两倍。两组中恰有一组的四个分子全被四整除。所得旋子最小分母恰为 $h$，因为再出现的公因子只能是一个奇素因子，而逆乘保轴单位后它也会约去原始分母。这种简并由旋子制备的对称性决定。沿 Pell 取等族，分母为 $2h$ 时可达到的最小绝对读数同样是 $1/h^2$。

<a id="mirror-arc-octant-prime-fourth-clock-measure"></a>

**三个正交切口的八个方向在长期采样中等频，能确定起点制备分布吗？** `MODEL` 在[单条范数五弧的实验](#mirror-arc-one-prime-speed-resolution-frequency)中加上[§30.7 的八分体切割](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)。对每个正整数 $m\le N$，为固定的一对路线各取四个起点 $q=h z^m$，$h=1,i,j,k$；四个起点等权。对全部 $4N$ 次制备取平均，再令 $N\to\infty$。取单位半径和单位光速，所有制备共用拍长 $D>2\pi/3$，所以两段速度都小于一。记 $\ell=(1,1,1)$、$X=R_q\ell$，局部速差的无量纲读数为 $E=|\ell\cdot X|$。另一组按 $S^3$ 上归一化 Haar 测度制备起点。

`ARGUED` 第一组的 $X$ 总在高度 $+1,-1$ 的两条纬圈上。固定 $h$ 后，绕轴的素数旋转使平面角等分布。四个 $h$ 保留或翻转坐标符号，两个保留高度，两个翻转高度，因此极限分布可写作 $X=(\sqrt2\cos\phi,\sqrt2\sin\phi,\epsilon)$，其中 $\phi$ 均匀、$\epsilon=\pm1$ 各半且独立。Haar 组的 $X$ 均匀覆盖半径 $\sqrt3$ 的整球面。两组都在每个开八分体给出 $1/8$ 的权重，并满足 $\mathbb E[XX^{\mathsf T}]=I_3$。

在每拍内分别测得速度后，由两段速度平方之差计算 $E$。纬圈上的 $E$ 与 $|1+2\cos\phi|$ 同分布，利用 $\mathbb E[\cos^2\phi]=1/2$、$\mathbb E[\cos^4\phi]=3/8$ 及奇次矩消失，得 $\mathbb E[E^4]=19$。在均匀球面上，等厚球带面积相同，因此沿 $\ell$ 的有符号投影 $\ell\cdot X$ 均匀分布于 $[-3,3]$，有 $\mathbb E[E^4]=81/5$。四次矩相差 $14/5$。所以八分体的极限频率和二阶矩只能约束起点制备在 $X$ 上诱导的分布。即使用每条路线累计的固有时也能检验这个差别。每条路线在两种速度下各走两拍，平方速度的无序对为 $\{\mu^2(6-2E),\mu^2(6+2E)\}$，故同一制备下两条路线的总钟读数都为

$$
\tau(E)=2D\bigl(\sqrt{1-\mu^2(6-2E)}+\sqrt{1-\mu^2(6+2E)}\bigr).
$$

在 $0<E\le3$ 上，第一项的导数为正且绝对值比第二项的负导数小，因此 $\tau$ 在 $[0,3]$ 上严格递减。两种制备有不同的 $E$ 分布，故也有不同的总钟读数分布。

<a id="mirror-arc-three-windows-test-hidden-prime-axis"></a>

**若实验者不知道两条纬圈的共同转轴，几个预设方向一定能把它们与均匀球面区分？** `MODEL` 让[范数五弧的两纬圈分布](#mirror-arc-octant-prime-fourth-clock-measure)绕一个未知但固定的空间旋转整体转向。每个单位方向 $a$ 提供一个标量观测，即 $(a\cdot X)^4$ 的系综均值。均匀球面半径为 $\sqrt3$，此量恒为 $9/5$。

`ARGUED` 记纬圈轴为单位向量 $n$，$w=(a\cdot n)^2$。纬圈上横向角均匀且高度为独立的公平符号。在选定窗内，横向项的振幅为 $\sqrt{2(1-w)}$，纵向项的大小为 $\sqrt w$。展开四次幂并取平均，得到相对均匀球面的偏差

$$
p(w)=\frac{-3+30w-35w^2}{10},\qquad
\alpha,\beta=\frac{15\mp2\sqrt{30}}{35}.
$$

这里 $\alpha,\beta$ 是仅有的两个零点。任选两个不同且不平行的窗，把其中一个的方向号取到 $a\cdot b\ge0$，不影响四次读数。取 $n_0=\sqrt\alpha(a+b)/(1+a\cdot b)$，它在两窗上的投影均为 $\sqrt\alpha$，平方长度至多 $2\alpha<1$。加上垂直两窗的分量即可补成单位轴。因此两个窗可以同时失明，平行窗也只提供同一读数。

三个正交窗则足够。其 $w_1+w_2+w_3=1$。从 $\alpha,\beta$ 任取三个数，所得和到一的最小距离为 $g=(2\sqrt{30}-10)/35>0$，可由取 $\beta$ 的个数 $0,1,2,3$ 直接比较。至少一个 $w_i$ 到最近零点的距离为 $g/3$ 或更大，到另一零点的距离至少为 $(\beta-\alpha)/2$。由 $|p(w)|=(7/2)|w-\alpha||w-\beta|$，至少一个窗的绝对四次矩差达到 $(12-2\sqrt{30})/105$。这个保证适用于预设窗口与系综矩的比较。

<a id="mirror-arc-two-tick-prime-direction-lift-signs"></a>

**若每一拍记录的钟读数都相同，两拍记忆能区分哪些变化？** `MODEL` 保留[纬圈实验](#mirror-arc-octant-prime-fourth-clock-measure)的四支初态，用 [§30.8 讨论的旋子双覆盖](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md)区分两个符号。一步取 $g=\sigma z^\delta$，其中 $\delta=\pm1$ 选转动方向，$\sigma=\pm1$ 选同一空间转动的两个旋子原像。记 $q_m=hg^m$、$X_m=q_m\ell q_m^{-1}$。

`ARGUED` 写 $c+ks=z^{2m}$。正向的四个单拍读数构成多重集 $\{|1+2c|,|1-2c|,|1+2s|,|1-2s|\}$。反向只将 $s$ 换成 $-s$，中心符号又在共轭时抵消。故四种一步操作在每个 $m$ 给出完全相同的无标签单拍记录。

::: {.theorem #thm-ou-two-beat-prime-rotor title="范数五素数旋子的两拍读数" lean="D5/S3/Geometry/UnitQuaternions/PrimeRotorTwoBeat.two_beat_sign_readings"}
在有理哈密顿四元数中，令 $z=(-3+4k)/5$、$\ell=i+j+k$。固定 $h\in\{1,i,j,k\}$ 和 $\sigma,\delta\in\{-1,1\}$，置 $g=\sigma z^\delta$。对任意 $m\in\mathbb N$，取相邻两拍 $q_r=hg^r$ 与空间位置 $X_r=q_r\ell\overline{q_r}$，其中 $r=m,m+1$。在固定的 $(i,j,k)$ 有向坐标系内，第一拍的横向半径平方、第一拍高度乘两拍横向有向行列式、相对旋子的实部分别为
$$
\begin{aligned}
 X_{m,x}^2+X_{m,y}^2 &= 2,\\
 J_m=X_{m,z}(X_{m,x}X_{m+1,y}-X_{m,y}X_{m+1,x}) &= -48\delta/25,\\
 L_m=\operatorname{Re}(\overline{q_m}q_{m+1}) &= -3\sigma/5 .
\end{aligned}
$$
:::

::: proof
写 $g^m=a+bk$、$g=c+dk$，令 $w=a^2+b^2$。单位旋子相乘仍为单位旋子，故从 $g^0=1$ 归纳得到 $w=1$。四元数乘法给出三个读数 $2w^2,4cdw^3,cw$。对四种 $h$，横向平面的定向号与高度号相同，故两者在 $J_m$ 中抵消。代入 $c=-3\sigma/5$、$d=4\sigma\delta/5$ 即得结论。完整证明由 Lean 内核检查。
:::

$J_m$ 的符号确定旋转方向。若两拍的旋子共享符号参照，$L_m$ 的符号还确定相对步进的中心符号。同时翻转两帧保留 $L_m$，只翻转其中一帧则使它变号。

<a id="mirror-arc-rational-clock-phase-sign-decoder"></a>

**只看两个局部速度的差距大小，能知道哪一段更快吗？** `ARGUED` 在[原生反转门实验](#mirror-arc-native-clock-spectrum-height-doubling)中，带符号差为 $v_B^2-v_A^2=4\mu^2F$。对任意有理单位旋子，若把测得的无量纲绝对差写成最简正分数 $|F|=u/v$，则 $u,v$ 均为奇数，并有

$$
F=+u/v\quad\Longleftrightarrow\quad u\equiv-v\pmod4 .
$$

确实，每个制备都有产生相同向量的奇数高度表示。设该高度为 $h$，带符号分子 $N=h^2F$ 满足 $N\equiv3\bmod4$。当 $F>0$ 时，$h^2u=Nv$，故 $u\equiv-v\bmod4$；当 $F<0$ 时则 $u\equiv v\bmod4$。既约分母整除奇平方 $h^2$，分子也是奇数，两个判据不能同时成立。解码仅用精确绝对差，连制备分母也无需提供。

若观察者知道奇高度 $h$，各可能绝对差为奇数除以 $h^2$，不同值间隔至少 $2/h^2$。误差绝对值严格小于 $1/h^2$ 即可按最近值解码。以 $h=3$ 为例，$N=-9$ 与 $N=11$ 都可实现，在误差半径 $1/9$ 时存在兼容两者的中点读数。若完全放开高度，则正负两种读数的绝对值都在 $(0,3)$ 中稠密。因为有理球极参数在单位旋子球面上稠密，而连续函数 $q\mapsto\ell\cdot R_q\ell$ 的值域为 $[-3,3]$。所以精确有理表现恢复的顺序，在分母无界时没有统一的正误差容限。

<a id="mirror-arc-zero-density-sharp-rational-heights"></a>

**按分母高度取样，达到最优局部速差的制备高度有多常见？** `ARGUED` 从所有不超过 $X$ 的正奇数中等权取 $H$。称 $H$ 可取等，若有最小分母恰为 $H$ 的有理单位旋子给出 $|F|=1/H^2$。用[惰性素数障碍](#mirror-arc-rational-height-prime-obstruction)可证明：可取等高度有无穷多个，但在全部奇数中自然密度为零。

对每个素数 $p\equiv11\pmod{12}$ 都有 $p\equiv2\pmod3$，而二次互反律给出 $(3/p)=1$。故 $3H^2-1$ 模 $p$ 有两个非零单根，每个根的 $p$ 个模 $p^2$ 提升中恰有一个仍为根。取等要求 $H^2F=-1$，因此 $H$ 必须避开模 $p^2$ 下使 $v_p(3H^2-1)=1$ 的 $2(p-1)$ 个剩余类。对任一有限的这类素数集 $P$，中国剩余定理给出所有初筛条件同时满足的奇数相对密度

$$
\prod_{p\in P}\left(1-\frac{2(p-1)}{p^2}\right).
$$

可取等高度的上密度至多是这项乘积。固定模数 $12$ 的等差数列 Mertens 公式给出 $\sum_{p\le y,\ p\equiv11\bmod12}1/p=\tfrac14\log\log y+O(1)$，见 [Languasco 与 Zaccagnini 的公式](https://arxiv.org/abs/0906.2132)。因此令 $P$ 逐渐包含该剩余类的全部素数时，乘积趋于零。此处先对固定有限 $P$ 令 $X\to\infty$。前述 Pell 序列给出的每个高度仍精确取等，密度描述的是按高度等权取样的结果。

<a id="mirror-arc-fixed-quadratic-speed-precision-density"></a>

**若允许常数倍的误差，会有正比例的分母达到二次精度吗？** `ARGUED` 固定实数 $B>0$。在所有正奇数高度 $H$ 中，存在最小分母为 $H$ 的有理单位旋子且 $|F|\le B/H^2$ 的高度，仍具有相对自然密度零。这个结论把[精确取等的零密度](#mirror-arc-zero-density-sharp-rational-heights)扩展到每个固定精度常数。

只需考察有限多个非零整数 $N=H^2F$，满足 $|N|\le B$ 且 $N\equiv3$ 或 $11\pmod{12}$。它们均非有理平方，因为两种余数都等于 $3\bmod4$。固定一个这样的 $N$。我们需要一条既满足 $p\equiv2\pmod3$ 又使 $-3N$ 成为非零平方剩余的素数等差数列，从中略去有限多个整除 $6N$ 的素数。

若 $-3N$ 是整数平方，任取 $p\equiv5\pmod6$ 即可。其余情形取 $\mathbb Q(\sqrt{-3N})$ 的二次特征 $\chi$ 与 $\mathbb Q(\sqrt{-3})$ 的二次特征 $\psi$。在两基本判别式绝对值的最小公倍数的单位群上，它们都是非平凡特征，而且不同，因为两个平方类之比 $N$ 不是有理平方。因此 $\ker\chi$ 中存在 $\psi=-1$ 的单位剩余类，否则两个指数二的核必相等，特征也相等。在选定的素数类上，$\psi(p)=-1$ 给出 $p\equiv2\bmod3$，而 $\chi(p)=1$ 给出所需的平方剩余。

对其中每个素数，$3H^2+N\equiv0\bmod p$ 有两个单根，因为 $(3H)^2\equiv-3N\bmod p$。若 $p$ 恰整除 $3H^2+N$ 一次，恒等式 $s^2+3a^2=(3H^2+N)/2$ 即不可能成立。沿这条固定等差数列的素数倒数之和发散，前文的有限中国剩余筛于是给出固定 $N$ 的上密度零。最后对允许的有限个 $N$ 取并集。Pell 初态仍给出无穷多个 $H$ 上的精确 $1/H^2$ 读数，而对高度等权取样时，任何固定 $B$ 的成功比例都趋于零。

<a id="mirror-arc-two-tick-substitution-mixtures"></a>

**同为七加一的展开，在第几层能用两拍记忆区分？** `MODEL` 从[§30.9 的两种清单](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md)为[两拍旋转实验](#mirror-arc-two-tick-prime-direction-lift-signs)指定制备次数。在 Spectre 清单中，每个单体 $S$ 选正转，每个 Mystic 复合体 $M$ 选反转；每个复合体只计一次。取正深度 $d\ge1$，在 Chair44 地址树中按末一级地址选方向，七个外围子地址正转，一个中心子地址反转。每个对象都等权运行全部四支 $h$。这些是用几何清单指定的实验权重。

`ARGUED` 每一拍的四读数多重集对正反转完全相同。因此将各自的对象总数归一化后，两种展开在任意正深度的单拍钟记录相同。相邻拍读数 $J$ 却满足 $-25\mathbb E[J]/48=p_+-p_-$。在 Chair44 地址树的任一正深度，此量都为 $3/4$。从一个 $S$ 开始，Spectre 计数递推为 $(S,M)\mapsto(7S+6M,S+M)$。第一层为 $(7,1)$，第二层为 $(55,8)$。第二层两种展开的方向差读数为 $47/63$ 和 $3/4$，均值 $\mathbb E[J]$ 首次分离，绝对差为 $4/525$。

递推矩阵的特征值为 $4\pm\sqrt{15}$。占优向量给出 $S/M\to3+\sqrt{15}$，所以 Spectre 的归一化有向读数趋于 $(2+\sqrt{15})/(4+\sqrt{15})=2\sqrt{15}-7$。这个极限与 $3/4$ 的差可由带次序的两拍坐标测出。平移周期与拼接合法性仍由各铺砌的匹配规则决定。

<a id="mirror-arc-native-speed-cubic-prime-readout"></a>

**同一对四拍路线能用局部钟速读出素数幂频率吗？** `MODEL` 取[原生双侧反转实验](#mirror-arc-rational-clock-phase-sign-decoder)的有符号读数 $F=(v_B^2-v_A^2)/(4\mu^2)$。拍长固定为 $D>2\pi/3$。给定一个单位旋子，把它四个实坐标的全部 $24$ 种排列和 $16$ 种符号选择作为等权初始制备，每次都运行相同的两条路线。某些制备在坐标上可以重复。用 $\mathbb E$ 表示这 $384$ 次制备的平均。

`ARGUED` 令 $p_j=\sum_{r=0}^3 q_r^{2j}$，所以 $p_1=1$。上述制备给出

$$
\mathbb EF=0,\qquad \mathbb EF^2=3,\qquad
\mathbb EF^3=30-120p_2+96p_3.
$$

为检验公式，把本次排列的坐标记为 $(a,b,c,d)$。有 $F=4a^2-1+4K$，其中 $K=bc+bd+cd$。先固定四个坐标的绝对值和标量位置，按符号取平均。$K$ 的前三个矩依次为 $0$、$b^2c^2+b^2d^2+c^2d^2$、$6b^2c^2d^2$。将它们代入 $F$ 的前三次幂，再对四种标量位置等权平均，即得上式。对轴向种子 $q=\cos(\theta/2)+k\sin(\theta/2)$，令 $u=\cos^2(\theta/2)\sin^2(\theta/2)$，则 $p_2=1-2u$、$p_3=1-3u$，因此 $\mathbb EF^3=6\cos(2\theta)$。

固定整数 $m\ge2$，在每个正零点纵坐标 $\gamma$ 所在的实验行上预设 $\theta=\gamma\log(m)/2$，按解析重数计数。结合[仓库冻结的经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)与[附录 C.1 的显式公式](appendix-c.md)，得到

$$
\frac1T\sum_{0<\gamma\le T}\frac{\mathbb E_\gamma F^3}{6}
=-\frac{\Lambda(m)}{2\pi\sqrt m}+O_m\!\left(\frac{\log^2 T}{T}\right).
$$

这里每次两条路线的累计固有时相同。测量使用拍内分段平方速差，零点纵坐标和制备角由外部给定。

<a id="mirror-arc-exact-sharp-height-factorization"></a>

**给定一个奇分母，能只用整数运算判定是否达到局部分段速度平方差的下界，并给出制备吗？** `ARGUED` 设 $H$ 为正奇数，令 $n=(3H^2-1)/2$。在[双侧反转读数](#mirror-arc-rational-height-prime-obstruction)中，用 $|F|=|v_B^2-v_A^2|/(4\mu^2)$ 表示归一化分段速差。两条四拍路线在每次类时实验中的累计固有时相同。存在一个最小分母为 $H$ 的起点达到 $|F|=1/H^2$，当且仅当 $n$ 的分解中每个 $p\equiv2\pmod3$ 的素因子指数都是偶数。

先把制备条件化成 $n=S^2+3a^2$。取等强制 $H^2F=-1$，故这个表示必要。反过来，给定表示，用 $S$ 的符号使 $S\equiv1\pmod3$（因 $n\equiv1\bmod3$）。取 $d=(S-1)/3$、$b+c=(2S+1)/3$、$b-c=H$。和与差都是奇数，故 $b,c,d$ 均为整数，且 $b+c+d=S$。直接求平方和得 $b^2+c^2+d^2=H^2/2+(2S^2+1)/6=H^2-a^2$。于是 $(a+bi+cj+dk)/H$ 是单位旋子且读数为 $-1/H^2$。若有公因子同时约去分母与四个分子，它的平方将整除 $H^2F=-1$ 的整数展开式，故此制备具有所求最小分母。

再检验这个二元表示。$n$ 为奇数且 $3\nmid n$。前文的模素数论证表明，$p\equiv2\bmod3$ 出现时须同时整除 $S,a$，迭代即知其指数为偶数。

对充分性，使用欧几里得环 $\mathbb Z[\omega]$，其中 $\omega^2+\omega+1=0$。若 $p\equiv1\bmod3$，取模 $p$ 的非平凡三次单位根 $r$，则 $\gcd(p,r-\omega)$ 的范数为 $p$。事实上，两者都在代入 $\omega\mapsto r\bmod p$ 的核中，因此最大公因子非单位；同时 $p$ 不整除 $r-\omega$，所以这个因子的范数是 $p^2$ 的非平凡真因子。把这些范数为 $p$ 的因子按指数相乘，对指数 $2e$ 的惰性素数则乘入整数 $p^e$，得到范数为 $n$ 的元素。模二商环为四元域，$1,\omega,\omega^2$ 枚举其全部非零剩余类。乘一个单位即可使所得 $x+y\omega$ 模二为一，于是 $y$ 为偶数，$n=(x-y/2)^2+3(y/2)^2$。这给出了上一步要求的 $S,a$。在 $1\le H\le999$ 的 500 个奇数中，判据选出 299 个可取等高度。

<a id="mirror-arc-cubic-clock-sharp-axial-trough"></a>

**在上一实验中，波形的正峰和负峰都能用有理起点精确制备吗？** `ARGUED` 对[三次钟读数](#mirror-arc-native-speed-cubic-prime-readout)写 $C=\mathbb EF^3/6$、$y_i=q_i^2$。四个 $y_i$ 非负且和为一，$C=5-20\sum_i y_i^2+16\sum_i y_i^3$。其值域为 $[-1,1]$。正峰出现在坐标平方为 $(1,0,0,0)$ 或 $(1/4,1/4,1/4,1/4)$ 的排列上，具有有理制备。负峰只出现在 $(1/2,1/2,0,0)$ 的排列上，其中非零旋子坐标的绝对值为 $1/\sqrt2$。

为核查端点，在每个单纯形面的相对内部施加拉格朗日乘数。每个正坐标都满足同一方程 $48y^2-40y=\lambda$。若 $k$ 个正坐标相等，$k=1,2,3,4$ 时 $C$ 分别为 $1,-1,1/9,1$。若出现两种不同值，其和为 $5/6$。结合总和为一及重数，可能的正坐标只有 $(2/3,1/6,1/6)$ 和 $(3/4,1/12,1/12,1/12)$ 的排列，分别给出 $-1/9,1/9$。连续性给出完整值域。

对轴向有理种子 $q=(a+bk)/H$，取 $H$ 为最小分母并记 $d=\bigl||a|-|b|\bigr|$。本原勾股制备有一奇一偶的两个直角边，故 $1\le d\le H$。倍角公式给出

$$
1+C=\frac{2(a^2-b^2)^2}{H^4}=\frac{2d^2(2H^2-d^2)}{H^4}\ \ge\ \frac4{H^2}-\frac2{H^4}.
$$

右侧由 $d^2(2H^2-d^2)$ 在此范围单调得出。无穷多个高度取等：令 $s+H\sqrt2=(1+\sqrt2)(3+2\sqrt2)^n$，取 $a=(s+1)/2$、$b=(s-1)/2$。$s^2-2H^2=-1$ 给出 $a^2+b^2=H^2$，相邻整数互素，$d=1$。前三个非平凡高度为 $5,29,169$。因此即使连续目标波形在负峰取到 $-1$，有理轴向实验在每个有限高度仍有可量化的偏差。

<a id="mirror-arc-two-unsigned-speed-reads-prime-signal"></a>

**取绝对值的观察者，最少需要哪些制备来读出同一轴角的素数幂信号？** `MODEL` 在[三次矩实验](#mirror-arc-native-speed-cubic-prime-readout)中取 $q=a+bk$，$a=\cos(\theta/2)$、$b=\sin(\theta/2)$。令 $x=\cos\theta$、$y=\sin\theta$。把两非零位置之一移到标量位置，得到带符号的分段平方速差 $1+2x$ 或 $1-2x$。把两者都放入虚部并选择相对符号，则得到 $-1+2y$ 或 $-1-2y$。即使有零坐标或取值重合，按制备重数计，这四种结果各占四分之一。可分别采用 $a+bk$、$b+ak$、$ai+bj$、$ai-bj$。

`ARGUED` 若仪器只给无符号的归一化局部速差，保留前两个设置，记 $E_1=|1+2x|$、$E_2=|1-2x|$。则

$$
\cos(2\theta)=\frac{E_1^2+E_2^2-6}{4}.
$$

所以即使丢失两个数之间的次序，也可重建高度和中的每一项。若各读数受绝对值不超过 $\eta$ 的扰动，因 $E_1+E_2\le4$，上式的绝对误差至多 $2\eta+\eta^2/2$。这对所有实轴角成立，解码时无需输入 $\theta$。

在只准从上述四个设置中预选一个、仪器只读大小、角度未知且可连续变化时，一次读数不足。对设置 $|1+2x|$，$x=0,-1$ 都给出一，而目标 $\cos(2\theta)$ 分别为 $-1,1$。对 $|1-2x|$ 取 $x=0,1$；对 $|-1\pm2y|$ 可类似取 $y=0,\pm1$。故在这个仪器范围内，两次是最少的。若已知起点有理且读数精确，则[模四判据](#mirror-arc-rational-clock-phase-sign-decoder)可从 $E_1$ 恢复带符号的 $1+2x$，一个设置即能算出目标。

<a id="mirror-arc-native-clock-divisor-multiplicity"></a>

**能从素数分解算出指定钟读数的全部制备数吗？** `ARGUED` 把[奇分母取等判据](#mirror-arc-exact-sharp-height-factorization)扩展到带符号读数 $F=N/H^2$。固定奇数 $H>0$，取 $|N|<3H^2$、$N\equiv3$ 或 $11\bmod12$。定义 $M=(3H^2+N)/2$、$K=(3H^2-N)/4$。令 $f(t)=\sum_{d\mid t}\chi_{-3}(d)$，其中 $\chi_{-3}$ 对剩余类 $0,1,2\bmod3$ 分别取 $0,1,-1$。先计所有平方和为 $H^2$ 的有符号整数四元数组，允许有公因子。给出该读数的数量为

$$
C(H,N)=
\begin{cases}
12f(M)f(K),&3\mid N,\\
6f(M)f(K),&3\nmid N .
\end{cases}
$$

令 $s=b+c+d$、$u=b-c$、$v=c-d$。读数与归一化条件化成 $s^2+3a^2=M$ 及 $u^2+uv+v^2=K$。逆向重建只需 $c=(s-u+v)/3$ 为整数，此时 $b=c+u$、$d=c-v$。两个范数方程保证 $s^2\equiv(u-v)^2\bmod3$。若 $3\mid N$，余数均为零，所有配对都可用；否则 $(u,v)\mapsto(-u,-v)$ 使每个 $s$ 恰有一半配对可用。

由 Eisenstein 整数唯一分解，正整数 $t$ 的范数表示数为 $6f(t)$。六个单位给出因子六，分裂素数指数 $e$ 在两个共轭因子间有 $e+1$ 种分法，惰性素数须有偶指数，分歧素数三只有一种分法。第二个方程直接有 $6f(K)$ 个解。$M$ 为奇数，模二恰有三种非零单位类，取元素模二为一的那一类正好对应 $s^2+3a^2=M$ 的有符号解，因此第一个方程有 $2f(M)$ 个解。合并并施加模三条件即得上式。

取不满足上述同余条件的读数时，约定 $C=0$。若只取最小分母恰为 $H$ 的制备，数量为 $\sum_{e\mid H,\,e^2\mid N}\mu(e)\,C(H/e,N/e^2)$，此处 $\mu$ 为算术 Möbius 函数。四个分子同时含因子 $e$ 时，除去它使高度除以 $e$、整数读数分子除以 $e^2$，故可反演计数。例如 $H=3,N=-1$ 给出 $24$ 个有符号制备，$H=13,N=11$ 给出 $48$ 个。若观察者把 $q$ 与 $-q$ 识别为同一旋转，每一项计数都除以二。

<a id="mirror-arc-unsigned-axial-phase-collision"></a>

**从钟速大小能否重建整个轴向角？** `MODEL` 沿用[四种无符号读数](#mirror-arc-two-unsigned-speed-reads-prime-signal)。令 $x=\cos\theta,\ y=\sin\theta$，先记录带有设置标签的一对数 $U=|1+2x|,\ V=|1+2y|$。相位按 $2\pi$ 取模。

`ARGUED` 除了 $(-1,0)$ 和 $(0,-1)$ 同给 $(U,V)=(1,1)$，这对读数唯一决定圆上的点。事实上，同一 $U$ 要求 $x'=x$ 或 $x'=-1-x$，同一 $V$ 要求 $y'=y$ 或 $y'=-1-y$。只在一个坐标取第二种值且仍在单位圆上，必有该坐标不变。两个坐标都取第二种值时，两单位圆方程相减得 $x+y=-1$，再代回得到 $xy=0$。因此只在读到 $(1,1)$ 时补测 $|1-2x|$ 即可，它在两点分别为 $3$ 和 $1$。

即使第二次设置允许根据第一次的数值选择，在连续角的全域上，最坏情形仍需三次。由坐标和符号对称性，第一次可取 $U$。若 $U=1$，候选有 $(-1,0),(0,-1),(0,1)$ 三点。余下三种设置在这三点上各只给出两个不同的值。若已知轴向单位旋子 $a+bk$ 的 $a,b$ 都有理，则 $x=a^2-b^2$ 不能等于零，因为这将给出 $a^2=1/2$。上述二读数在这一域上处处唯一。此精确辨认仍有精度限制。轴向有理单位旋子在单位圆上稠密，故其倍角能任意接近缺失方向 $(0,-1)$。所得读数任意接近可实现方向 $(-1,0)$ 的读数，而两方向的欧氏距离趋于 $\sqrt2$。即使两次局部读数都有同一对误差界，也没有随该误差界趋零而对整个有理域一致趋零的方向恢复误差保证。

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
