# 三钟循环、素数斜线与等钟重逢

以下各读数依照母体辨识、素数窗口和标架输运的物理问题归入相应章节。

## 三态母体的重逢读数

- <a id="mirror-three-clock-intensity-inverse"></a> [只测回返强度，究竟剩下哪些路径分布？](ch03-three-state-population-reunion.md#reunion-readout-three-clock-intensity-inverse)
- <a id="mirror-three-clock-mean-and-fringe"></a> [从汇合时的干涉曲线，可以读到平均走了多久吗？](ch03-three-state-population-reunion.md#reunion-readout-three-clock-mean-and-fringe)
- <a id="mirror-three-clock-cycle-inverse"></a> [观察者若只拿到演化后的状态，能在终点恢复三只钟的权重吗？](ch03-three-state-population-reunion.md#reunion-readout-three-clock-cycle-inverse)
- <a id="mirror-three-clock-two-cycle-settings"></a> [只允许交换两份态和循环三份态时，至少要几种延迟设置才能读全路径权重？](ch03-three-state-population-reunion.md#reunion-readout-three-clock-two-cycle-settings)
- <a id="mirror-three-clock-spectral-cycle"></a> [让三份弧态共用一个零点钟，能从汇合处读出什么？](ch03-three-state-population-reunion.md#reunion-readout-three-clock-spectral-cycle)

## 混合素数幂窗口及其分辨率

- <a id="mirror-two-delay-prime-noncancellation"></a> [在内部素数幂交点，未平移的两个贡献能否严格抵消？](ch03-mixed-prime-power-windows.md#reunion-readout-two-delay-prime-noncancellation)
- <a id="mirror-two-delay-neighbor-prime-resolution"></a> [只测有限零点目录时，两个已知素数幂位置可以靠多近？](ch03-mixed-prime-power-windows.md#reunion-readout-two-delay-neighbor-prime-resolution)
- <a id="mirror-two-delay-primes-thirty-one-thirty-two"></a> [有限零点目录能否分开相邻的 $31$ 与 $32=2^5$？](ch03-mixed-prime-power-windows.md#reunion-readout-two-delay-primes-thirty-one-thirty-two)
- <a id="mirror-two-delay-common-reference-height"></a> [两窗共用同一参考，所需的截断高度可以降低多少？](ch03-mixed-prime-power-windows.md#reunion-readout-two-delay-common-reference-height)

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

<a id="mirror-two-delay-single-arithmetic-window"></a>

**如果素数幂的强度已标定，一处窗口能辨认哪个子集产生了响应吗？** `ARGUED` 取有限候选表，每个 $n=p^k$ 至多出现一次。开启时强度取 $\log p/\sqrt n$，其余已知项从净信号中扣除。对这份候选表，假定仪器可用的扫描范围容许某个中心 $c<\min\log n$、半宽 $h>0$ 和整数 $L>\max n^2$ 满足 $e^{2(c+h)}=L+\sqrt[3]{2}=:D$。整个信号窗口和每个所需的空参考带都须在可测范围内，并满足[时序条件](#mirror-two-delay-neighbor-prime-resolution)。于是每个候选均有 $c<\log n<c+h$。把一处校正读数乘以已知因子 $2e^{c+h}\sinh h$，得到
$$
 \sum_{n=p^k\ {\rm on}} \log p\, (D n^{-3/2}-n^{1/2}).
$$
不同素数的实对数在有理数上线性无关，由贝克定理，它们在代数数上也线性无关。因此若两张开启表读数相同，每个素数都给出 $D\sum_k s_k p^{-3k/2}=\sum_k s_k p^{k/2}$，差系数 $s_k\in\{-1,0,1\}$。两边的和（乘 $D$ 之前）都属于 $\mathbb Q(\sqrt p)$，三次代数数 $D$ 不在其中，故两个和都须为零。在右侧按奇偶指数分开，$1,\sqrt p$ 有理线性无关。每一组的非零最高 $p$ 次幂都大于所有低次幂之和，因此所有 $s_k=0$。这给出有限候选表上一次窗口设置的精确辨认。每次设置包含构成净读数所需的各个原始概率。[贝克《代数数对数的线性形式 II》](https://www.cambridge.org/core/journals/mathematika/article/abs/linear-forms-in-the-logarithms-of-algebraic-numbers-ii/123780AC339E1DAD5460D936F2C863CE)

`CERT` 取 $c=\log28$，$D=1400+\sqrt[3]2$，$h=\tfrac12\log D-c$，参考 $v=0.36$。假定 $29,31,32,37$ 中恰有两项开启。把六个预测净读数从小到大排列，使用各项 $\log p\,(D/n-n)/(\sqrt n\,(D/28-28))$，最小间距落在 $(0.04205024,0.04205026)$。净读数绝对误差小于 $0.02102512$ 时，取最近预测即可辨认两项。这个误差余量属于此候选表和这个窗口。未知的逐项增益会引入[外侧扫查的二义性](#mirror-two-delay-unknown-prime-brackets)。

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

<a id="mirror-three-station-first-prime-inverse"></a>

**三处钟率都未知时，全谱的第一个素数尖点能识别哪只钟？** `MODEL` 设两端与中央的常数钟率为 $N_-,N_+,N_c>0$，共用已标定的延迟单位。每一处单独测量同一中心、宽度一的泊松零点谱均值 $M(sN)$，保留带符号的组合 $C(s)=M(sN_-)+M(sN_+)-2M(sN_c)$。这里 $M(t)=Z^{-1}\sum_{\gamma>0}2\cos(\gamma t)/(1+\gamma^2)$，零点按重数计。探测器对驻留时间的相位耦合和各通道的绝对增益属于实验标定。书中冻结的经典 RH 声明给出临界线位置，谱使用零点的实际虚部。[@thm-ou-ch03-imported-rh] · [全谱显式公式的正延迟跃变](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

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

## 重逢中的标架输运与光滑转向

- <a id="mirror-orthogonal-boost-clock-and-frame"></a> [同一末态速度能否把两次正交变换等同于一次直达变换？](ch03-lorentz-reunion-and-smooth-steering.md#reunion-readout-orthogonal-boost-clock-and-frame)
- <a id="mirror-reunion-ordered-velocity-triangle"></a> [若要求在同一事件真正重逢，并把途中走过的钟时也算进去，能否留下次序的痕迹？](ch03-lorentz-reunion-and-smooth-steering.md#reunion-readout-reunion-ordered-velocity-triangle)
- <a id="mirror-orthogonal-boost-inverse"></a> [一只末态钟与一根标记轴能反推出两次正交助推各自的钟率吗？](ch03-lorentz-reunion-and-smooth-steering.md#reunion-readout-orthogonal-boost-inverse)
- <a id="mirror-two-boost-angle-from-reversal"></a> [若不知道两根助推轴是否正交，能否把轴角与两段钟率分别测出来？](ch03-lorentz-reunion-and-smooth-steering.md#reunion-readout-two-boost-angle-from-reversal)
- <a id="mirror-smooth-reunion-velocity-triangle"></a> [用有限推力转弯，两只钟仍能在同一事件重逢、钟面相同而陀螺方向不同吗？](ch03-lorentz-reunion-and-smooth-steering.md#reunion-readout-smooth-reunion-velocity-triangle)
- <a id="mirror-reunion-steering-time-infimum"></a> [若每次转弯都有推力上限，完成这次等钟重逢至少要多少固有时？](ch03-lorentz-reunion-and-smooth-steering.md#reunion-readout-reunion-steering-time-infimum)

<a id="mirror-octant-route-accelerometers"></a>

**球面上走一次直角弧，或转折后走两次，端站钟与沿路传回的加速度计各会读到什么？** `MODEL` 在[八分球面三角形](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-octahedral-phase-readout)上取半径 $R$ 的圆球作空间标尺，时空度规为 $N^2dt^2-R^2d\Omega^2$，光速取一。设 $N=1+\lambda X$，其中 $X$ 为球面点除以 $R$ 后的第一坐标，$0<|\lambda|<1$。用单位径向量标记三个站 $p=e_z,\ q=e_x,\ u=e_y$。直连 $p\to u$ 走一段四分之一大圆；经 $q$ 的路线走两段，且两段在 $q$ 正交。两条路的端站静止钟率比均为 $r=N(u)/N(p)=1$。

`ARGUED` 加速度计的记录是切向量。令 $\mathbf g=\operatorname{grad}\log N$，把终站记录沿指定路线用空间标尺的 Levi-Civita 平行输运移回起站，比较 $\mathbf T_\Gamma=r P_\Gamma^{-1}\mathbf g(u)-\mathbf g(p)$。两端的 $\mathbf g$ 在环境坐标中均为 $\lambda e_x/R$。沿直接的 $yz$ 大圆，常向量 $e_x$ 始终切于球面，移回后仍为 $e_x$。经 $q$ 移回时，$u$ 处的 $e_x$ 在 $q$ 变为 $-e_y$，接着沿 $xz$ 大圆保持 $-e_y$。故

$$
\mathbf T_{\rm direct}=0,\qquad
\mathbf T_{\rm via}=-\frac{\lambda}{R}(e_x+e_y),\qquad
\|\mathbf T_{\rm via}-\mathbf T_{\rm direct}\|=\frac{\sqrt2\,|\lambda|}{R}.
$$

两个旋转顺序在此由实际路线规定。全程只比较端站钟率时，两种行程等价；另外标定沿路传递的空间方向后，可以在同一双端站上测出差值。这个算例使用静态度规与指定的空间平行输运。随旅者的计时还需要给出行程的速度历史。

## 路径场探测与台站钟率比较

<a id="mirror-reunion-path-field-gradient"></a>

**两只钟重逢时，若钟面和陀螺都相同，哪一种局部读数还能区分它们走过的路？** `MODEL` 在平直实验室规定两段运动 $X,Y$，分别沿正 $x$ 轴走 $a>0$、沿正 $y$ 轴走 $b>0$。每段都从静止开始，平滑加速、减速，末尾静止，再把同一速度历程平移到下一处使用。每一段的速度始终共线，故费米–沃克输运在返回静止时对标架的作用为恒等。凡是使用同样数量 $X,Y$ 的两条路径，都在同一时空事件重逢，累计的固有时相同，陀螺也同向。[重逢与标架输运](#mirror-smooth-reunion-velocity-triangle)

另装一只被动相位探针，给定静态阿贝尔联络 $\alpha$，其曲率为 $d\alpha=f(x)\,dx\wedge dy$。假定导轨维持上述运动且探针相干。取 $A_0=XY,\ B_0=YX$，反复拼接 $A_{m+1}=A_m B_m,\ B_{m+1}=B_m A_m$；按字母的书写次序行走。以 $L_m(f)$ 记沿 $A_m$ 与 $B_m$ 所积 $\alpha$ 的差。斯托克斯公式给出 $L_0(f)=b\int_0^a f(x)\,dx$。第 $m$ 对有共同空间位移 $(2^m a,2^m b)$，所以设 $T_d f(x)=f(x+d)$，路径拼接立即给出 $L_{m+1}(f)=L_m(f)-L_m(T_{2^m a}f)$。

`ARGUED` 两条四段路线 $XYYX$ 与 $YXXY$ 对任意常量 $f$ 的读数相同。施加线性梯度 $f(x)=B_0+gx$，两路的积分差恰为 $-g a^2b$。更一般地，每次有限差分让多项式降一次，故 $L_m$ 对低于 $m$ 次的任意多项式均为零，首个可见的幂给出

$$
L_m(x^m)=(-1)^m m!\,2^{m(m-1)/2} a^{m+1}b .
$$

相位仪实际读取的是乘以耦合常数后的角度模 $2\pi$。要辨认上述带符号的积分差，可标定增益并在小相位区读出，或连续扫描增益展开相位。用这个给定的探针，观测者能够检验两条等钟路线对哪一类场分布具有相同响应。

<a id="mirror-four-leg-linear-lapse-clock"></a>

**若实验室各处的静止钟率不同，原来的四段换序还给出相同固有时吗？** `MODEL` 在[四段重逢实验](#mirror-reunion-path-field-gradient)上用静态度规 $d\tau^2=N(x)^2dt^2-dx^2-dy^2$，取 $c=1$，并令 $N(x)=1+gx>0$ 于整个装置。固定每种移动的坐标速度曲线和坐标历时，使每一段均为类时。$XYYX$ 与 $YXXY$ 仍在同一个时空事件重逢，并各横穿两个水平列区间一次。水平贡献因时空度规与 $y,t$ 无关而逐列相等。两条竖直步的放置不同，第一条路线的两步都在 $x=a$，第二条分别在 $x=0,2a$。

`ARGUED` 令一段竖直运动的坐标速度为 $v(t)$，历时 $h$，写 $W(N)=\int_0^h\sqrt{N^2-v(t)^2}\,dt$。第一只钟减第二只钟的读数为 $\Delta\tau=2W(1+ga)-W(1)-W(1+2ga)$。若竖直段实际发生位移且 $ga\ne0$，则 $W''(N)=-\int_0^h v(t)^2/(N^2-v(t)^2)^{3/2}\,dt<0$，所以 $\Delta\tau>0$。在零梯度附近展开得到

$$
\Delta\tau=(ga)^2\int_0^h\frac{v(t)^2}{(1-v(t)^2)^{3/2}}\,dt+O((ga)^3).
$$

例如在理想瞬时启停而途中 $v=3/5$ 的方案中，二次项系数为 $45h/64$。这里的一阶项相消依靠两条路线的竖直段平均位置相同。即使时空平直，也能实现此计时实验：当 $g\ne0$ 时取惯性坐标 $T=(x+1/g)\sinh(gt),\ \xi=(x+1/g)\cosh(gt)-1/g$，原度规就化为 $dT^2-d\xi^2-dy^2$。实验改变了静止观察者及其控制的世界线。单凭这项重逢钟差不能确定时空曲率。

<a id="mirror-reunion-redshift-acceleration-curvature"></a>

**四段重逢在平直加速实验室里也会产生钟差。增加什么读数能检验潮汐曲率？** `MODEL` 沿用[静态四段实验](#mirror-four-leg-linear-lapse-clock)，令 $x$ 是径向固有距离，度规为 $N(x)^2dt^2-dx^2-dy^2$，$N>0$ 二次连续可微。两只钟由 $x_0$ 走到 $x_1>x_0$，采用同一水平速度历程。其中一只在出发前等待坐标时长 $h$，另一只在抵达后等待同样久。两者同事件重逢，后者减前者的累计读数为 $h(N_1-N_0)$。用出发站静止钟对同一段坐标时长的读数 $hN_0$ 作标定，就得到钟率比 $r=N_1/N_0$。再用两处静止加速度计沿共同的正 $x$ 方向测得 $g_i$。

`ARGUED` 静止世界线的单位切向量为 $N^{-1}\partial_t$，其有向固有加速度为 $g=N'/N$。在本度规中定义径向潮汐量 $E=N''/N$。两只自由下落的钟若沿径向相隔无穷小距离，且瞬时相对于各自所在处的静止观察者静止，其径向相对加速度等于 $-E$ 乘以该间距。由微积分基本定理直接得到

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

## 路径计数与可执行前缀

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

## 列探针的符号间隙与读数半径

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

<a id="mirror-reunion-four-strip-zero-sign-test"></a>

**上述符号差在一个具体延迟和有限读数精度下能测出来吗？** 取[四列换序探针](#mirror-reunion-zero-spectrum-field)的 $s=3/20$。经过面积归一化，单个正负纵坐标对的信号为

$$
K(t)=\frac{\sin t-2\sin(3t/4)+2\sin(t/4)}{4t},\qquad t=s|\gamma|.
$$

`CERT` 用 $\gamma_1=14.134725142\pm3\cdot10^{-9}$ 得 $-0.015994<K(s\gamma_1)<-0.015993$。同一延迟下，完整中心谱的读数却在 $(0.02240,0.02549)$。因此给定两种制备之一，归一化读数即使有至多 $0.018$ 的绝对误差，两个可能区间仍然分离。例如以 $0.003$ 作门槛即可分类。

复算时将前 $10142$ 个正纵坐标分别包在表值的 $\pm3\cdot10^{-9}$ 区间，以向外舍入累加 $Z_n=\sum 2/(1+\gamma^2)$ 与 $N_n=\sum 2K(s\gamma)/(1+\gamma^2)$。得到 $0.04586940495<Z_n<0.04586940499$ 与 $0.00110121561<N_n<0.00110121563$。由四列余弦的带符号积分，$|K|\le1/4$。将未列分子的绝对值界为 $(0.04614-\inf Z_n)/4$，再用 $Z\in[\inf Z_n,0.04614]$ 除整个分子区间即可。[完整中心谱的质量界](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

<a id="mirror-reunion-column-fourier-noise"></a>

**有读数误差时，怎样知道恢复的路线仍然唯一？** 在[逐列恢复路线](#mirror-monotone-path-moment-completeness)的实验中，设水平步数 $n\ge3$ 为奇数，竖直步数至少为一。让场依次取 $e^{2\pi i kx/(na)}$ 的实部与虚部，$|k|\le(n-1)/2$。将带方向的相位积分除以 $-abn$，两项读数合成 $Z_k$。在每个宽 $a$ 的小格内积分，恰得

$$
Z_k=e^{\pi ik/n}\operatorname{sinc}(\pi k/n)H_k,\qquad
H_k=\frac{1}{n}\sum_{j=0}^{n-1}h_j e^{2\pi ikj/n}.
$$

`ARGUED` 读数可除去已知的复因子。对正负频率共轭的误差，Parseval 恒等式给出 $\|\Delta h\|_2/\sqrt n=\|\Delta H\|_2$。因此从未经校正的频率误差 $\|\Delta Z\|_2$ 到高度的均方根误差，放大倍数至多为 $1/\operatorname{sinc}(\pi(n-1)/(2n))<\pi/2$。若允许任意实高度扰动，在最高的一对频率上取误差即可达到此界。

再用路径高度均为整数这一条信息。在校正后的频率读数上，任意两条不同路线间的欧氏距离至少为 $1/\sqrt n$。这个距离可以达到，例如全部高度为零与仅最后一列高度为一。于是总读数误差 $\|\Delta H\|_2<1/(2\sqrt n)$ 时，选择最近的可行路线便唯一恢复真实顺序。在等号处，这对路线的中点读数同时符合两种解释。误差范数在全部 $n$ 个频率上计算，负频率由共轭补齐；相位积分使用已标定的展开值。

<a id="mirror-reunion-raw-frequency-radius"></a>

**若噪声界给在仪器原始端口上，最近的两条路线相差多少？** 沿用[频率探针](#mirror-reunion-column-fourier-noise)的单位振幅与归一化。令 $n=2K+1\ge3,\ s_k=\operatorname{sinc}(\pi k/n)$，在正负共轭频率上一起计算误差范数。在未经列宽校正的读数 $Z_k$ 上，最近两条不同路线的距离为

$$
d_1=\frac1n\sqrt{\sum_{k=-K}^K s_k^2}.
$$

`ARGUED` 仅一列高度相差一时，每个归一化傅里叶系数之差的模均为 $1/n$，所以恰得 $d_1$。只要有一个竖直步，这种配对就可实现。其他整数高度差若平方和至少为二，Parseval 恒等式给出原始读数距离平方至少为 $2q/n$，其中 $q=s_K^2$。

比较两界可用 $g(y)=\operatorname{sinc}^2(\sqrt y)=2\int_0^1(1-v)\cos(2v\sqrt y)\,dv$。在 $0\le y\le(\pi K/n)^2$ 上，余弦项关于 $y$ 的二阶导数在内点与 $\sin z-z\cos z$ 同号，其中 $z=2v\sqrt y\in[0,\pi]$，该量从零开始且导数为 $z\sin z\ge0$。故 $g$ 凸，其值在端点连线下方。取 $y=(\pi k/n)^2$ 并对全部频率平均，得到 $\sum s_k^2/n\le1-(1-q)(K+1)/(3K)\le(2+q)/3<2q$；最后一步用 $q>4/\pi^2>2/5$。因此改变多列或增大整数差均不能缩短距离。原始读数误差小于 $d_1/2$ 时真实路线唯一，在等号处取最近两条路线的中点就产生歧义。

## 同钟纬线与空间平行输运

本节沿空间曲线做平行输运。陀螺沿时空世界线的无力矩演化另见[径向钟与自由自旋](ch03-s04-radar-clock-inversion.md#mirror-arc-free-spin-flat-calibration)。

<a id="mirror-round-shell-one-two-orthogonal-same-clocks"></a>

**能否在同一个紧致三维球面上实际画出一次与两次正交转弯，使两路同长、同钟，末端的普通指针也重合？** `MODEL` 在单位 $S^3$ 内取全测地的单位 $S^2$，用余纬 $\chi$ 与经度 $\phi$ 表示。允许走经线和纬线圆弧，接点处连续进行空间平行输运。取
$$
c=\arcsin(3/5),\qquad b=\pi-\arcsin(4/5),\qquad a=c+\pi/7,\qquad \theta=10\pi/7 .
$$
有 $0<c<a<b<\pi$。两路从 $(a,0)$ 出发，以 $(b,\theta)$ 为终点。甲沿经线走到 $b$，再沿纬线扫过 $\theta$，只转一个直角。乙先反向沿经线走到 $c$，再沿纬线扫过 $\theta$，最后沿经线走到 $b$，共转两个直角。两路的初始速度方向可以区分它们。

`ARGUED` 甲的长度是 $b-a+(4/5)\theta$，乙的长度是 $a-c+(3/5)\theta+b-c$，两式都等于 $L=b-c+\pi$。在时间与圆球空间的超静态直积模型内，两路均以 $3/5$ 的速率行进，光速取一，则两只钟同时在 $T=5L/3$ 抵达，固有时同为 $4L/3$。每个只耦合这项固有时的相同零点相位读数也相等。

平行指针沿经线相对极坐标正交标架的转角为零，沿一条纬线则为 $-\cos\chi\,d\phi$。甲减乙的累计转角为 $\theta(\cos c-\cos b)=2\pi$，故有向量标架的整个末端输运相同。此 $S^2$ 在 $S^3$ 内的单位法向沿两路也平行。在覆盖这两路的同一极坐标片上连续提升到自旋标架，一圈的差给出相对符号 $-1$。相干支路参考可测这个符号。这里规定了圆弧、共同速率、接点不额外旋转指针和自旋读出；所得等价精确到指定的观测量。

<a id="mirror-round-one-two-join-detuning-first-prime"></a>

**[一次与两次正交转弯恰好等钟](#mirror-round-shell-one-two-orthogonal-same-clocks)时，零点相位钟能测出多小的偏离？** `MODEL` 固定两条纬线 $c=\arcsin(3/5)$、$b=\pi-\arcsin(4/5)$ 与扫角 $10\pi/7$。因两反正弦互余，有 $b-c=\pi/2$。当出发余纬为 $a_0=c+\pi/7$，两路长度均为 $3\pi/2$；以 $3/5$ 同速行走，共同的抵达时刻为 $5\pi/2$，固有时为 $2\pi$。现把两路的共同起点改到 $a=a_0+\xi$，保留 $c<a<b$。在每次实验内，两路仍共用起终点。

`ARGUED` 甲减乙的弧长变化为 $-2\xi$，因此固有时差为 $-8\xi/3$。纬线及扫角保持原值，所以普通标架输运仍相同，相对自旋符号恒为 $-1$。相干存储首次抵达的读数并补偿抵达时差。消除可区分的路径记录，在整个增益扫描中将两条支路等幅、单位可见度地合束。采用共同标定的相位基准，使相对自旋为正号时的零增益端口全暗。每次试验两路共享一次零点纵坐标抽样，纳入全部带符号纵坐标并计重数，每项权重为 $1/[Z(1+\gamma^2)]$，其中 $Z=\sum_\gamma(1+\gamma^2)^{-1}$。其余相位校准后，令 $F(t)=\mathbb E\cos(\gamma t)$、$D=8|\xi|/3$。相对于正号参考的暗端口现在给出 $P(g)=[1+F(gD)]/2$。恰好等钟时它在所有增益上都全亮；当 $\xi\ne0$，由[显式公式的素数二折点](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)得到
$$
g_*=\frac{3\log2}{8|\xi|},\qquad P'(g_*+)-P'(g_*-)=\frac{4|\xi|\log2}{3Z\sqrt2}.
$$
故只在开区间 $0<g<G$ 找折点时，$|\xi|\le3\log2/(8G)$ 内的偏离均不出现首个素数跳变。这个界针对全谱模型的折点观测。在有限精度实验中，还要计算截断误差与增益分辨率。

<a id="mirror-round-shell-equal-route-aperture-cut"></a>

**[一次和两次直角转弯的等时算例](#mirror-round-shell-one-two-orthogonal-same-clocks)可以把纬线圆弧扫过的角度缩到半圈以内吗？** `MODEL` 沿用同一走法，让两纬线的余纬 $c,b$ 满足 $0<c<b<\pi$、$c+b<\pi$，所以 $\sin b>\sin c$。两路从余纬 $a\in(c,b)$ 出发，纬线正向扫角为 $\theta$。`ARGUED` 等长与末端有向量输运相等分别要求
$$
2(a-c)=\theta(\sin b-\sin c),\qquad
\theta(\cos c-\cos b)=2\pi k .
$$
因为 $\theta>0$ 且 $\cos c>\cos b$，$k$ 必为正整数。两个等式确定 $\theta_k=2\pi k/(\cos c-\cos b)$ 与 $a_k=c+\pi k\cot((b+c)/2)$。因此恰好在 $k<(b-c)\tan((b+c)/2)/\pi$ 时存在这种非退化路线，选用同一速率即同钟。连续自旋提升的相对符号为 $(-1)^k$。

若纬线扫角小于一整圈，另须 $k<\cos c-\cos b<2$，所以只能取 $k=1$，且两纬线须跨越赤道。若把扫角再限为 $\theta\le\pi$，任何容许的余纬都满足 $\theta(\cos c-\cos b)<2\pi$，于是这族路线无法同时满足等长与末端输运相同。允许任意多圈时，可保持 $b-c$ 固定而使 $b+c$ 从下方趋近 $\pi$，这时可实现的整数 $k$ 数目无界。

## 对跖接点、旋量与零点钟

<a id="mirror-antipodes-great-arc-right-join-classification"></a>

**若把过去极点和未来极点指定为 $S^3$ 上的对径点，圆弧的选取怎样改变[一次与两次转弯的比较](#mirror-round-shell-one-two-orthogonal-same-clocks)？** `MODEL` 令两极为 $p,-p$，规定每一段都走长度严格介于 $0$ 与 $\pi$ 的短大圆弧。“正交”指接点处的两条切线正交，另允许用一个平滑的大圆半圈作基准路线。

`ARGUED` 一次直角转弯的路线 $p\to u\to-p$ 不存在。两段同在由 $p,u$ 张成的二维平面与球面的交圆上，到达和离开 $u$ 的切线重合。对于两次直角转弯，写成 $p\to u\to v\to-p$，并令 $x=p\cdot u,\ y=u\cdot v,\ z=p\cdot v$。在 $u$ 处把 $p,v$ 投到球面切空间，两投影正交给出 $z=xy$。同理，在 $v$ 处得到 $x=yz$。中段非退化意味着 $|y|<1$，从而 $x=z=0$。反过来，任选赤道 $p^\perp\cap S^3$ 上两点 $u,v$，只要它们既不重合也不对径，就能给出两个直角。两外段的长度都为 $\pi/2$，全长为 $\pi+\arccos(u\cdot v)$。因此从极点到极点的提问既要指定能走哪些弧，也要区分“走过一个象限”和“在接点转一个直角”。

<a id="mirror-antipodes-right-joins-bisector-spin"></a>

**[赤道上的两个正交接点](#mirror-antipodes-great-arc-right-join-classification)能让末端指针看起来恰好走过了哪一条直达半圈？** `MODEL` 沿用 $p\to u\to v\to-p$，令 $w=(u+v)/\|u+v\|$。在环境四维空间中，两极的切空间都是 $p^\perp$。经赤道点 $w$ 直达的半圈把 $w$ 送到 $-w$，固定与它垂直的切向量，故它的输运写成 $H_w x=x-2(w\cdot x)w$。

`ARGUED` 在折行路线上，初始切向量 $u$ 先变为 $-p$，在中间赤道大圆弧上保持 $-p$，最后变为 $-v$。另取 $y=u\cdot v$，切向量 $(v-yu)/\sqrt{1-y^2}$ 在中段沿切线输运至 $(yv-u)/\sqrt{1-y^2}$，在首尾两段均不变。垂直于 $\operatorname{span}(p,u,v)$ 的向量也全程平行不变。将两极的切空间用同一个环境坐标表示，沿每条路线的输运行列式都是 $-1$，因为两个端点的外法向相反，而内禀输运保持定向。折行路线在 $\operatorname{span}(u,v)$ 上因而是一个把 $u$ 送到 $-v$ 的反射，正是 $H_w$。末端普通标架只把直达半圈限定到 $w,-w$ 两种选择。

若实验有带符号的相干自旋参考，把中段连续缩短到 $v=u$，折行路线与经 $w=u$ 的直达路线重合。沿此连续变形，两种普通标架的输运一直相同，故相对自旋提升恒为 $+1$。换作经 $-w$ 的直达参考，相对符号是 $-1$：在单位四元数对应的左平移标架中，取 $p=1$，沿 $\exp(tw)$ 的切向量输运相对标架绕 $w$ 旋转 $-t$，半圈的自旋因子为 $\exp(-\pi w/2)$；换成 $-w$ 得其负值。例取 $u=i,\ v=(7i+24j)/25$，正向平分点 $w=(4i+3j)/5$ 也有有理坐标。各类指针能读出的区别由此可以逐项计算，折行全长仍比直达半圈多一个赤道弧长。

<a id="mirror-poles-equal-clock-midpoint-transport"></a>

**两路若从同一极点出发，在赤道相遇后又在对极相遇，两次相遇时所有固有时相位都相同，中途还能测出什么？** `MODEL` 在单位 $S^3$ 与时间的超静态直积内，令 $p=1,\ u=i,\ v=j,\ w=(i+j)/\sqrt2$。折行路 $p\to u\to v\to-p$ 以 $3/5$ 的恒速走三段四分之一大圆弧，中间有两个直角接点。直达路走经 $w$ 的平滑大圆半圈，以 $4/5$ 的速率移动，并在距起点弧长 $\pi/4$ 和 $3\pi/4$ 处各停留 $5\pi/8$。光速取一，指针在移动时作空间平行输运，停留和转角都不另加旋转。

`ARGUED` 折行路的赤道中段以 $w$ 为中点。两钟都在 $t=5\pi/4$ 首次到达 $w$，其固有时都是 $\pi$：折行钟按 $4/5$ 的钟速积累，直达钟的前半程累计 $3\pi/8+5\pi/8$。随后两钟在 $t=5\pi/2$ 首次到达 $-p$，固有时同为 $2\pi$。每个只与固有时耦合的零点钟，因而在这两次共同事件上逐频相等。末端任意有向指针与带相干参考的自旋也相同，因为 $w$ 是[正向平分点](#mirror-antipodes-right-joins-bisector-spin)。

但在共同赤道事件 $w$，直达前半程的参考与折行前半程围成球面三角形 $p,u,w$。它的三个内角为 $\pi/4,\pi/2,\pi/2$，所以单位球上的平行输运转角相差 $\pi/4$。在该三角形的切平面内放一根指针，就能在两钟完全一致的时刻分出走法。后半程的反向转角使这项差异在终点抵消。

<a id="mirror-pole-clock-spin-circle-of-routes"></a>

**知道[极点间的末端输运](#mirror-antipodes-right-joins-bisector-spin)，再加入零点钟，能恢复两个赤道接点吗？** `MODEL` 末端普通标架先确定平分轴 $\{\pm w\}$，任选一端 $w_0$ 作直达半圈的参考。记 $\sigma=+1$ 表示真实的有向平分点是 $w_0$，另一端对应 $\sigma=-1$。在超静态直积模型中，两路同速 $3/5$，折行比直达多走中段大圆弧 $\beta\in(0,\pi)$，所以两路首次抵达的固有时差为 $D=4\beta/3$。相干存储首次抵达读数，补偿抵达时差，消除可区分的路径记录；用共同标定相位基准将两路等幅、单位可见度地合束，使 $\sigma=+1$ 时零增益端口为全暗。由 [@thm-ou-ch03-imported-rh]，每个非平凡零点可写为 $1/2+i\gamma$。每次两路共用一个零点纵坐标 $\gamma$，在带重数的正负零点上按 $1/[Z(1+\gamma^2)]$ 抽取，令 $F(t)=\mathbb E\cos(\gamma t)$。[上游冻结的经典 RH 声明](https://github.com/the-omega-institute/trureturing/blob/074c85a26518083daac921bba2e56bbcc98d66e4/Golden/Frozen/state/D5/S3/Zeros/GRH.lean.json)

`ARGUED` 暗端口曲线为 $P(g)=[1-\sigma F(gD)]/2$。零增益的读数确定 $\sigma$，从而选定 $w$。由[显式公式的首个素数折点](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)，全谱曲线的第一个正增益折点在 $g_*=3\log2/(4\beta)$，导数跃量为 $-\sigma\,2\beta\log2/(3Z\sqrt2)$。折点位置确定 $\beta$。由此，给出全部末端读数的有序接点对恰为
$$
u=\cos(\beta/2)w+\sin(\beta/2)h,\qquad
v=\cos(\beta/2)w-\sin(\beta/2)h,\qquad h\in p^\perp\cap w^\perp,\quad \|h\|=1 .
$$
这个平面里的单位圆就是保留下来的自由度。测量 $u$ 在平面内两个已标定正交方向上的分量，就能恢复 $h$。只测一个分量时，一般还剩一对镜像路线。有限零点表会把上面用于反演的尖点平滑掉。

<a id="mirror-pole-circle-four-coherent-memory-copies"></a>

**在[极点间尚未确定的方向圆](#mirror-pole-clock-spin-circle-of-routes)上，观察者需要保留几份方向记忆？** `MODEL` 取 $p=1,\ w=i$，令 $u=(4i+3h)/5,\ v=(4i-3h)/5$，其中 $h=(\cos\phi)j+(\sin\phi)k$。第一种制备等概率选择 $\phi=0,\pi/2,\pi,3\pi/2$，第二种把四个方向都转过 $\theta$，其中 $(\cos\theta,\sin\theta)=(3/5,4/5)$。八个方向互异且坐标有理。两种制备的末端输运、固有时和只耦合固有时的零点钟相同。给已选定的同一经典方向制备 $n$ 份记忆，各为 $|\phi\rangle=(|0\rangle+e^{i\phi}|1\rangle)/\sqrt2$。两种制备先验各半。

`ARGUED` 在计算基底中，$n$ 份记忆的密度矩阵元包含 $e^{i(k-\ell)\phi}$，其中 $k,\ell$ 是两基向量的激发数。四向平均只留下 $4\mid k-\ell$ 的项。$n\le3$ 时便只余 $k=\ell$，两种制备的密度矩阵相同。$n=4$ 时，二者之差只含 $|0000\rangle\langle1111|$ 及其共轭项，单个系数的模为 $|1-e^{4i\theta}|/16$。这个二阶厄米块的本征值正负对称，以最优二元测量读取四份记忆，正确率为
$$
\frac12+\frac{|1-e^{4i\theta}|}{32}=\frac{14}{25}.
$$
若每制备一份记忆前都独立重抽方向，则两种模型都给出 $(I/2)^{\otimes n}$，任意份数的最佳正确率均为 $1/2$。四份读数的差别来自它们共享同一次路径选择。

<a id="mirror-pole-circle-memory-error-exponent"></a>

**把[同一次抽取的接点方向的四份记忆](#mirror-pole-circle-four-coherent-memory-copies)推广到任意 $n$ 份，误判概率会怎样变化？** `MODEL` 仍比较原来的四个等概率方向与整体转过 $\theta$ 的四个方向，共享一次方向抽取并允许对全部记忆作联合测量。依激发数 $k$ 模四分块，记
$$
p_r=2^{-n}\sum_{k\equiv r(4)}\binom nk,\qquad
b_r=2^{-n}\sum_{k\equiv r(4)}\binom nk e^{ik\theta},\qquad 0\le r<4,
$$
其中各和取 $0\le k\le n$。`ARGUED` 每块内两种制备各为一个秩至多一的正算子，向量范数平方均为 $p_r$，向量内积为 $b_r$（至多相差复共轭）。它们的差的迹范数为 $2\sqrt{p_r^2-|b_r|^2}$，所以等先验最优正确率为 $P_n=1/2+(1/2)\sum_r\sqrt{p_r^2-|b_r|^2}$。

四次单位根滤波给 $b_r=(1/4)\sum_{\ell=0}^3 i^{-r\ell}[(1+i^\ell e^{i\theta})/2]^n$。四个括号的模平方依次为 $4/5,1/10,1/5,9/10$。唯一最大项给出 $|b_r|\sim(1/4)(9/10)^{n/2}$，且 $p_r\to1/4$。将 $p_r-\sqrt{p_r^2-|b_r|^2}$ 写成 $|b_r|^2/(p_r+\sqrt{p_r^2-|b_r|^2})$ 再求和，便得
$$
1-P_n\sim \tfrac14(9/10)^n .
$$
这里增长的是对同一条已选行程制备的记忆数。路线的终点和两种钟的读数在两套方向制备下仍然相同。

## 极点路径的赤道时刻与指针

<a id="mirror-pole-midpoint-clock-speed-threshold"></a>

**在[赤道与对极都对表](#mirror-poles-equal-clock-midpoint-transport)的实验中，加上速限后还能容许多大的赤道绕行？** `MODEL` 令折行路长 $L=\pi+\beta$，$0<\beta<\pi$，折行速率恒为 $3/5$。直达半圈长 $\pi$，允许向前行进并停留，最高速率为 $V<1$。对折行钟，坐标时长与固有时之差为 $L/3$。设 $q(v)=v/(1+\sqrt{1-v^2})$，则直达路上相应的钟差为 $\int q(v)\,d\ell$，至多 $\pi q(V)$。

`ARGUED` 必要条件 $q(V)\ge L/(3\pi)$ 也足够让两钟在中点 $w$ 和终点都同时首次到达，并在两处各有相等的固有时。取 $x=L/\pi,\ q=x/3$，令直达钟移动时速率恒为 $v_q=2q/(1+q^2)$。折行路的总坐标时长为 $5L/3$，让直达钟在四分之一及四分之三弧长处均分以下等待时间：
$$
W=\frac{5L}{3}-\frac{\pi}{v_q}=\frac{3\pi}{2}(x-x^{-1}) .
$$
每半程的抵达时刻由对称性相等，钟差都是 $L/6$，故两处的固有时也对齐。最小速限恰为 $v_q$。若取 $V=4/5$，容许的绕行条件正是 $\beta\le\pi/2$，等号由上述安排达到。若要覆盖全部 $0<\beta<\pi$，则须 $V\ge12/13$。这些界来自折行钟的指定速率和允许等待的直达钟。

<a id="mirror-pole-midpoint-pointer-reconstructs-waypoints"></a>

**在[赤道相遇后又在终点同钟的实验](#mirror-poles-equal-clock-midpoint-transport)里，一个中途读数能恢复多少路线？** `MODEL` 在单位三维球面上令 $\alpha=\beta/2\in(0,\pi/2)$，取相互正交的单位向量 $w,h\in p^\perp$。两个赤道接点为 $u=\cos\alpha\,w+\sin\alpha\,h$ 与 $v=\cos\alpha\,w-\sin\alpha\,h$。折行路线从 $p$ 经 $u$ 到中段的中点 $w$，然后再经 $v$ 到 $-p$。把沿 $p\to u\to w$ 的空间平行输运记作 $B$，沿直达大圆弧 $p\to w$ 的输运记作 $D$。用已知直达参考将中途读数还原到出发标架，即测 $R=D^{-1}B$。

`ARGUED` 指向 $u$ 的初始向量沿第一象限变到 $-p$，再沿赤道保持 $-p$，故 $Bu=-p=Dw$。$R$ 固定垂直于 $w,h$ 的那条法线并保持定向，所以在有序平面 $(w,h)$ 中恰好旋转 $-\alpha$。若出发时只布置一根朝 $w$ 的有向指针，则它的校准读数正好是第二个接点：
$$
y=Rw=\cos\alpha\,w-\sin\alpha\,h=v,\qquad
u=2(w\cdot y)w-y,\qquad \beta=2\arccos(w\cdot y).
$$
读者可以把 $\beta$ 当作未知量。这个完整三分量的中途读数确定整对有序接点；在对极才对两套标架作同样的比较，则会失去中间赤道方向。这项推导采用可读取方向的普通指针和已标定的有向平分点 $w$。

<a id="mirror-pole-midpoint-pointer-angular-resolution"></a>

**给[中途指针](#mirror-pole-midpoint-pointer-reconstructs-waypoints)一个有限精度，两个路点会被放大多少误差？** `MODEL` 标定 $w$，先固定 $\alpha=\beta/2\in(0,\pi/2)$。准备指向 $w$ 的单位向量，容许校准读数 $y$ 有至多 $\epsilon$ 的环境欧氏误差，仪器的三分量报告值可偏离单位球。第二接点直接估计为报告值，第一接点估计为 $2(w\cdot y)w-y$。后者是正交线性变换，所以两路点的误差都至多为 $\epsilon$。

`ARGUED` 若要求恢复的是单位横向方向 $h$，方位夹角 $\delta\in[0,\pi]$ 的两条路线在指针上的弦距为 $2\sin\alpha\sin(\delta/2)$。两个半径 $\epsilon$ 的闭误差球相交当且仅当此弦距至多为 $2\epsilon$。因此可能给出同一报告的最大方位差为 $2\arcsin(\min\{1,\epsilon/\sin\alpha\})$。当绕行角趋向零时，接点自身仍能按原精度估计，横向单位方向却会逐渐难以辨认。

还可在出发前比较不同的指针制备。对于同一未预告方向的两种相反顺序 $h,-h$，任意单位初态 $r$ 的中途读数相距 $2\sin\alpha\sqrt{(r\cdot w)^2+(r\cdot h)^2}$。在 $w^\perp$ 的横向平面里可选 $h$ 垂直于 $r$ 的横向投影，故最小间距为 $2\sin\alpha|r\cdot w|$。仅 $r=\pm w$ 使这一保证达到 $2\sin\alpha$。

<a id="mirror-pole-midpoint-spin-two-passes"></a>

**把[有向中途指针](#mirror-pole-midpoint-pointer-reconstructs-waypoints)换成一颗自旋，单次测量辨认相反接点顺序的概率有多大？** `MODEL` 两种等先验制备分别选 $h$ 和 $-h$，以标号 $h$ 定义两种答案。测量时可用这一标号，出发时只须知道 $w$。两种相对于直达参考校准后的中途输运互逆，在平面 $(w,h)$ 中各转 $\mp\alpha$，$\alpha=\beta/2$。

`ARGUED` 制备布洛赫向量为 $w$ 的纯自旋。到达后的两个纯态的布洛赫夹角为 $2\alpha$，故态内积的模为 $\cos\alpha$，最优等先验判别率为 $(1+\sin\alpha)/2$。相对幺正的两个本征值为 $e^{\pm i\alpha}$。对任意输入及保留的辅助量子系统，纯化后两输出态的内积是这两个本征值的凸组合，其模至少为 $\cos\alpha$。因此辅助系统不能提高这里的单次上界。

以 $\beta=\pi/2$ 为例，$\alpha=\pi/4$，单次最优正确率为 $(2+\sqrt2)/4$。若同一条行程的有向选择在两次调用间保持固定，把校准后的自旋相干送回原输入标架，再施加第二次相同的中途输运，即在 $(w,h)$ 中连续转过 $\mp2\alpha$。此时两个输出布洛赫向量是相反的 $h$ 和 $-h$，可由一次末端测量完全辨认。两次调用共用路径标号和可复用的标架校准。

<a id="mirror-pole-tilted-spin-four-way-record"></a>

**若把[四方向的相位记忆](#mirror-pole-circle-four-coherent-memory-copies)直接交给空间输运制备，四份读数的正确率会变多少？** `MODEL` 取 $w=i$ 和 $h=(\cos\phi)j+(\sin\phi)k$。仍比较四个等概率的方位角与整体转过 $\theta$ 的四个方位角，其中 $(\cos\theta,\sin\theta)=(3/5,4/5)$。每次路径制备只抽取一次 $\phi$。每颗自旋都从布洛赫向量 $w$ 出发，经同一中途输运并以直达标架校准。若 $\alpha=\beta/2$，则各自的输出布洛赫向量为 $\cos\alpha\,w-\sin\alpha\,h$。在 $w$ 本征基底中可写纯态 $\cos(\alpha/2)|0\rangle-e^{i\phi}\sin(\alpha/2)|1\rangle$。

`ARGUED` 四向平均仍只留下激发数之差为四的倍数的矩阵元。三颗及以下自旋给出相同的平均态。四颗时，只有 $|0000\rangle\langle1111|$ 及其共轭项发生变化，每个差系数的模为 $(\sin\alpha)^4|1-e^{4i\theta}|/16$。允许联合读取这四颗自旋，等先验最优正确率为
$$
P_4=\tfrac12+\frac{(\sin\alpha)^4|1-e^{4i\theta}|}{32}
=\tfrac12+\tfrac3{50}\sin^4\alpha .
$$
例如 $\beta=\pi/2$ 时得到 $103/200$。固定不同的行程绕角会改变自旋布洛赫圆的横向半径，从而改变这项四阶观测的对比度。这个正确率针对规定的 $w$ 向输入与共享方向抽样。

<a id="mirror-pole-midpoint-whichway-visibility"></a>

**如果观察者在[两钟相遇的赤道事件](#mirror-poles-equal-clock-midpoint-transport)给自旋留下一份记忆，再让两路相干抵达对极，终点会看到什么？** `MODEL` 以直达路线校准中点标架，直达和折行的中途自旋输运分别为 $I,R$，在布洛赫平面 $(w,h)$ 中相对旋转 $-\alpha$。两路的完整带符号输运原本相同。准备 $w$ 向纯自旋，在中点给两路施加同一个标记作用 $M|\pm w\rangle=|\pm w\rangle|m_\pm\rangle$。两份归一化记忆的内积标定为实数 $\kappa\in[0,1]$。两路径等幅，补偿其他相位并使末端模式重合。

`ARGUED` 扣除共同的完整输运后，两臂的联合态由 $M$ 和 $(R^\dagger\otimes I)MR$ 分别作用于 $|+w\rangle$ 得到。令 $p=(1-\cos\alpha)/2$。直达路只留下 $m_+$；在折行路上单独读取记忆，得到权重 $1-p,p$ 的 $m_+,m_-$ 混合。两份记忆态的迹距离为 $D_{\rm mem}=p\sqrt{1-\kappa^2}$。两臂纯联合态的内积则为 $V=1-p(1-\kappa)$：投到初始自旋与 $m_+$ 的联合方向上，折行的两个投影贡献 $1-p$ 和 $p\kappa$。校准暗端口的概率为 $P_{\rm dark}=(1-V)/2$，所以
$$
\left(1-\frac{2P_{\rm dark}}{p}\right)^2+\left(\frac{D_{\rm mem}}{p}\right)^2=1 .
$$
在 $\alpha=\pi/4$ 且两份记忆正交时，$P_{\rm dark}=(1-1/\sqrt2)/4$。这项终点变化来自中途记录，两臂的钟时和无标记时的末端输运已分别对齐。

## 离散门路径的首次赤道交点

<a id="mirror-hexagram-first-equator-26"></a>

**把两端都固定为同一对极点，能在第一次穿过赤道时识别[六十四门的路径](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-coherent-path-sum)吗？** `MODEL` 在单位 $S^3$ 上从 $+1$ 走到 $-1$。门路径的每一步以端点间的短大圆弧连接，原地更新就停留。连续对照取一族连接相同极点的连续路径，其概率律在固定两极的所有空间旋转下不变。两边都记录第一次命中 $q_0=0$ 时的单位方向 $n=(n_1,n_2,n_3)$。

`ARGUED` 一步门从任一赫维茨点 $q$ 可达除 $-q$ 外的所有赫维茨点。事实上卦集合在 $q$ 的共轭下不变，而[从单位点的一拍计数](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-uniform-two-step-source)只在 $-1$ 处为零。故非平凡步的短弧唯一。若首次命中落在门端点，它是六个有向坐标轴之一。若一步从半坐标点直接跨到另一半球的半坐标点，两个首坐标互为相反数，赤道交点的方向由两个空间符号三元组相加并归一化得到。与极点相接的跨越给出体对角线。因此全部首次命中方向是六个轴向、十二个面对角方向和八个体对角方向。反过来，给定任一这样的方向，可取两个空间符号三元组，让它们在目标的非零坐标上同号、其余坐标上异号。依次经过相应的北半点与南半点再到南极，就实现了该方向的首次命中。

连续路径必经赤道。首次命中在旋转下随路径一起转动，所以连续对照的方向在 $S^2$ 上均匀分布。读取
$$
C(n)=n_1^2n_2^2(n_1^2-n_2^2)^2.
$$
在上述二十六个方向上，它逐点为零。在均匀赤道上，两项六二次混合矩各为 $15/945$，四四次混合矩为 $9/945$，所以 $\mathbb E C=4/315$。这个差别发生在同一起终点之间的首次穿越事件上；结论用到了门步的短弧插值和连续对照的旋转不变性。

<a id="mirror-hexagram-first-equator-least-degree"></a>

**[第一次穿过赤道](#mirror-hexagram-first-equator-26)时，八次读数一定要这么高吗？** `MODEL` 想找一个在全部二十六个可能方向上都消失、而在均匀赤道上平均非零的多项式。为检验能否降低次数，暂时容许给不同方向指定任意概率。

`ARGUED` 分别给每个轴向、每个面对角和每个体对角 $1/21,4/105,9/280$ 的概率。这三组各有六、十二和八个方向，总权重为一。它们在坐标变号和置换下对称。直接求和，对不同坐标 $x,y,z$ 得
$$
\mathbb E x^2=\tfrac13,\quad \mathbb E x^4=\tfrac15,\quad
\mathbb E x^2 y^2=\tfrac1{15},\quad
\mathbb E x^6=\tfrac17,\quad \mathbb E x^4 y^2=\tfrac1{35},\quad
\mathbb E x^2 y^2 z^2=\tfrac1{105}.
$$
它们逐项等于均匀赤道的矩；任一含奇数次坐标的单项式则两边都给零。因此一个次数不超过七、在全体门方向上为零的多项式，其均匀赤道平均也只能为零。前面的 $C$ 以八次取得 $4/315$，达到了最低次数。这里选择的方向权重用于证明下界。要预测均匀抽取门地址的真实读数，还应按实际到达每个方向的路径概率求和。

<a id="mirror-hexagram-antipodal-bridge-first-hit-counts"></a>

**[七次矩匹配的权重](#mirror-hexagram-first-equator-least-degree)与等概率抽取门地址得到的首次命中分布差多少？** `MODEL` 从 $+1$ 出发，每拍独立均匀抽取门地址，只接受指定拍数后到达 $-1$ 的桥。沿短大圆弧读取首次赤道命中的方向。

`ARGUED` 设 $N_1$ 为[一拍地址计数](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-uniform-two-step-source)。从当前 $q$ 转到 $b$ 的地址数为 $N_1(bq^{-1})$。计数时同时登记当前点及首次命中的方向类。尚未穿越而下一点首次落在南半球时，将 $q_0 b_{\rm sp}-b_0 q_{\rm sp}$ 的非零坐标数登记为一、二或三，对应轴向、面对角或体对角；首次落在赤道端点则登记轴向。已经登记的类别继续沿用。每项乘以转移地址数并求和，在南极得到下表。

| 桥的拍数 | 轴向门词 | 面对角门词 | 体对角门词 |
| --- | ---: | ---: | ---: |
| 两拍 | 96 | 0 | 48 |
| 三拍 | 6744 | 864 | 2952 |

两拍桥的轴向与体对角概率为 $2/3,1/3$。因此 $\mathbb E n_1^4=7/27$，均匀赤道为 $1/5$；前三次矩由变号与置换对称性全部相符。此处四次已能区分实际分布。三拍桥则每个具体轴向、面对角、体对角各有 $1124,72,369$ 个等权门词。若筛选后要实现七次精度，每个方向取用的门词数可按 $40:32:27$ 配置，分别对应三组规定权重。对这个指定目标，只依赖门词的确定性筛选最多可取两个整倍数，故在 $10560$ 条三拍桥中接受 $1680$ 条，比例 $7/44$。允许独立随机接受时，可用尽每个面对角的 $72$ 条配额，使每个轴向、面对角、体对角的接受质量相当于 $90,72,243/4$ 条门词，条件接受率提高到 $63/352$。

<a id="mirror-hexagram-antipodal-two-right-count"></a>

**在[三拍对极桥](#mirror-hexagram-antipodal-bridge-first-hit-counts)中，有多少条路线在两个接点都真的转过直角？** `MODEL` 从 $p=1$ 走到 $-p$，每拍独立均匀抽取六十四个门地址之一，端点间走短大圆弧。一个直角要求到达和离开的单位切向量存在且正交。令两个中间点依次为 $u,v$。

`ARGUED` 由[两极间的切线条件](#mirror-antipodes-great-arc-right-join-classification)，两个接点必须都在赤道。门可达到的赤道点只有 $\{\pm i,\pm j,\pm k\}$。选定 $u$ 后，$v$ 可选另两条坐标轴上的四个点，故共 $24$ 对有序接点。三段都是四分之一大圆弧，每段的四种门地址给出 $4^3=64$ 条门词。在全部 $10560$ 条三拍对极门词里，恰有 $1536$ 条满足两个直角，条件概率为 $8/55$。

这组路线首次在 $u$ 命中赤道，沿赤道走 $\pi/2$ 后从 $v$ 离开。中段弧长过半处 $w=(u+v)/\sqrt2$ 均匀落在十二个有向面对角方向，每个方向对应两种接点次序。若只读取末端普通指针，其[输运](#mirror-antipodes-right-joins-bisector-spin)为 $H_w=I-2ww^\mathsf T$，只留下六条无向平分轴。

## 重逢实验中的标定、方向和相位

<a id="mirror-three-station-common-drift-resolution"></a>

**两只或三只驻留钟怎样在三个有限延迟上消去仪器漂移？** `MODEL` 在每个标号钟道 $i$ 同步测量 $s_j=u+jh$（$j=-1,0,1$，$u>h>0$）。五项合在一条记录中，$y_{ij}=M(N_i s_j)+d(s_j)+a_i+b_i s_j+e_{ij}$。公共加性漂移 $d$ 在各钟道上相同，$a_i,b_i$ 分别为各道未知的零点和线性漂移，原始读数各有 $|e_{ij}|\le\epsilon$。采用[三站谱均值](#mirror-three-station-first-prime-inverse)的共同增益标定。令 $K_i=y_{i,-1}-2y_{i,0}+y_{i,1}$。差 $K_i-K_l$ 同时消去公共漂移和各道线性项，其误差至多 $8\epsilon$。公共漂移可以任意光滑，三处的值可以由二次多项式插值。若每道还叠加二阶导数绝对值至多为 $L_i$ 的余项，差值误差再加 $(L_i+L_l)h^2$ 即为充分界。

`ARGUED` 对两个指定的钟率配置，以 $F_{ij}$ 记它们理论净读数的差，令 $k_i=F_{i,-1}-2F_{i,0}+F_{i,1}$，$W=\max_i k_i-\min_i k_i$。允许上述公共漂移与各道仿射项后，两个无噪声配置在原始读数最大范数下的最小距离恰为 $W/8$。任意一对行之差再作三点差分，绝对系数和为八，给出下界。取 $m=(\min k_i+\max k_i)/2$，选一条二阶差分为 $m$ 的公共漂移。余下第 $i$ 行有二阶差分 $k_i-m$，减去一条仿射函数就可留下 $(1,-1,1)(k_i-m)/4$，达到下界。因此允许各读数独立取任意有界误差时，保证区分两配置的充要条件为 $W>16\epsilon$。等号时两组最近无噪声记录的中点就是共同记录。一个钟道的任何三点模板都可被公共漂移吸收；只有两个延迟时各道仿射项可吸收任何差异。至少两道和三个同步延迟才可能在此模型下区分速率配置。

<a id="mirror-three-station-prime-drift-margin"></a>

**三个有限延迟能否可靠地给快、慢钟道标号？** `CERT` 只在两个候选速率 $1,2$ 之间裁决。取 $u=\log2/2,\ h=1/8$，使用[同步三次测量](#mirror-three-station-common-drift-resolution)和完整宽度一泊松零点谱。记 $Q_r=M(r(u-h))-2M(ru)+M(r(u+h))$，$D=Q_2-Q_1$。快速通道的自变量在扫描区间穿过 $\log 2$，下一个尖点 $\log3$ 在其外；慢通道的区间整个处在首个素数之前。有限差分也含平滑部分。它判断的是这两种速率模板。

对[表列的前 10142 个正零点高度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)，在每个表值两侧各留 $3\cdot10^{-9}$，用外向舍入累加 $Z_n=\sum w_\gamma$、$P_n=\sum w_\gamma f(\gamma)$，其中 $w_\gamma=2/(1+\gamma^2)$ 且
$$
 f(\gamma)=-4\cos(2u\gamma)\sin^2(h\gamma)+4\cos(u\gamma)\sin^2(h\gamma/2).
$$
这给出 $0.04586940495<Z_n<0.04586940499$ 和 $0.05441077<P_n<0.05441079$。由 $|f|\le8$，未观测分子绝对值至多 $8(0.04614-\inf Z_n)$。用 $Z\in[\inf Z_n,0.04614]$ 除整个分子区间，得 $1.13233<D<1.23341$。只采用此前缀并重新归一时，则有 $1.18620<P_n/Z_n<1.18622$。[完整谱质量上界](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

若两道的速率顺序是 $(2,1)$ 或 $(1,2)$，观测 $K_1-K_2$ 的符号即可标号。各原始读数的绝对误差 $\epsilon<D/8$ 时保证成功，这也是允许任意公共漂移与各道独立仿射漂移时的精确阈值。三道中恰有一只速率为 $2$ 时，选 $K_i$ 最大的一只，同样在 $\epsilon<D/8$ 时保证选对；任意两种快钟位置在边界处均可产生相同记录。若还需区分三钟全为 $1$ 与指定站点为 $2$，精确阈值变为 $D/16$。因此对完整谱，原始误差分别小于 $0.14154$ 和 $0.07077$ 就已足够。此界适用于已给定的两个速率，要求各道同步且增益已经校准。

<a id="mirror-three-station-drift-channel-bounds"></a>

**三个曝光的误差和各钟道的漂移曲率不同时，如何检验一组候选钟率？** `ARGUED` 沿用[同步差分](#mirror-three-station-common-drift-resolution)记号。设每项原始误差分别在 $[-\epsilon_{ij},\epsilon_{ij}]$ 内，每道独立的平滑漂移满足 $|d_i''|\le L_i$，其零点和一阶趋势任意，另有一条任意的公共漂移。给候选速率配置 $A$ 算出理论二阶差分 $Q_i^A$。每道独立误差折算为
$$
 t_i=\epsilon_{i,-1}+2\epsilon_{i,0}+\epsilon_{i,1}+L_i h^2 .
$$
于是记录 $K_i$ 与配置 $A$ 相容，当且仅当各闭区间 $[K_i-Q_i^A-t_i,\ K_i-Q_i^A+t_i]$ 有公共点。公共点就是公共漂移的二阶差分。三点差分对 $d_i''$ 的权为面积 $h^2$ 的三角形，常数二阶导数可实现整段 $[-L_i h^2,L_i h^2]$；独立曝光误差也实现相应整段。各道剩余的零二阶差分由仿射项拟合。这给出原始三个读数的完整相容性检验。

令 $k_i=Q_i^A-Q_i^B$。两种配置可产生共同记录，当且仅当区间 $[k_i-2t_i,k_i+2t_i]$ 共交。实直线的有限个闭区间共交等价于两两相交，故保证区分恰需存在一对 $i,l$ 满足 $|k_i-k_l|>2(t_i+t_l)$。例如用[素数 2 窗口](#mirror-three-station-prime-drift-margin)，测试某指定钟道由慢变快，其余钟作参考。取该道 $t_i=0.30$，两参考道分别为 $0.20,0.60$。前一个参考给出阈值 $1.00$，小于已认证的 $D>1.13233$；单用后一参考的阈值为 $1.80$，大于 $D<1.23341$，容许一组完全相同的记录。额外参考钟的作用可直接由它的独立误差标定判定。

<a id="mirror-two-orthogonal-clock-tidal-vector"></a>

**直连一次和沿两个正交方向分段比较，在哪些读数上严格等价？** `MODEL` 把[径向端站实验](#mirror-reunion-redshift-acceleration-curvature)放到带有平直空间标尺的静态度规 $ds^2=N(x,y)^2dt^2-dx^2-dy^2$ 中，取正的 $C^2$ 钟率 $N$。取光速为一，各站用同一个平行空间轴系记录静止加速度 $\mathbf g=\nabla\log N$。从 $p$ 到 $q$，记录静止钟率比 $r_{pq}=N(q)/N(p)$，从起站发光到终站时，接收频率与发射频率之比为 $1/r_{pq}$。把终站的加速度按钟率比换算后减去起站读数，记为 $\mathbf T_{pq}$。对任意分段光滑路线 $\Gamma$，

$$
\mathbf T_{pq}=r_{pq}\mathbf g(q)-\mathbf g(p)
=\frac{\nabla N(q)-\nabla N(p)}{N(p)}
=\frac{1}{N(p)}\int_{\Gamma}(\operatorname{Hess}N)\,d\mathbf x .
$$

`ARGUED` 于是 $r_{pu}=r_{pq}r_{qu}$，而 $\mathbf T_{pu}=\mathbf T_{pq}+r_{pq}\mathbf T_{qu}$。后一式的权重把第二段读数换算到起站钟。直连与正交折线给出同一对终点数据。取边长 $h$ 的正方形，$p=(0,0),\ q=(h,0),\ u=(h,h)$，并取在正方形上为正的 $N=1+\lambda xy$。第一段的加速度差为 $(0,\lambda h)$，第二段为 $(\lambda h,0)$，而 $r_{pq}=1$。两段之和恰为直连的 $(\lambda h,\lambda h)$。沿 $x$ 方向移站得到 $y$ 分量的变化，正好测出了混合二阶导数。在本度规下潮汐张量取 $\operatorname{Hess}N/N$ 的符号约定，两对角分量均为零，非对角分量为 $\lambda/N$。对初始时相对于局部静止标架静止的自由下落质点，沿 $x$ 方向的无穷小分离 $\xi^x$ 给出测地偏离分量 $(D^2\xi/d\tau^2)^y=-(\lambda/N)\xi^x$。取 $\lambda\ne0$ 即可同时观察到端点比较等价与局部潮汐剪切。这个拼接律适用于静止站之间的校准比较；随身钟沿路线积累的固有时另由世界线积分给出。

<a id="mirror-quarter-hop-finite-aperture"></a>

**观察窗有有限宽度时，两次正交步有多大比例会落进一次正交步的切片？** `MODEL` 在单位四元数球面 $S^3$ 上固定起点 $p$。从 $p^\perp$ 的单位二球均匀抽取中点 $v$，再从 $v^\perp$ 的单位二球均匀抽取终点 $w$。每一步均走四分之一大圆弧。此规则只规定相邻站点正交；若还要求两段弧的切线在中点正交，得到书中另一种[正交转弯制备](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-isotropic-continuations)。

令 $t=p\cdot w$，并将 $w$ 在起点赤道的投影归一化为 $n=(w-tp)/\sqrt{1-t^2}$。因 $p\perp v$，给定 $v$ 后的 $t$ 是均匀二球上沿一条单位轴的坐标，故在 $[-1,1]$ 均匀。给定 $t$ 时，保持 $p$ 的旋转群仍在赤道上可迁，因而 $n$ 在赤道均匀且与 $t$ 独立。$t=\pm1$ 两个例外值的概率为零。

`ARGUED` 对 $0<\varepsilon\le1$，观察窗 $|t|\le\varepsilon$ 恰接受 $\varepsilon$ 比例的试次。只要记录通过者的 $n$，便在任何正开口下准确重现一次正交步的终点分布。若同时记录原始纵向分量，其条件平方均值为 $\varepsilon^2/3$，一次正交步则恒为零。给定一般终点 $w$，中点 $v$ 仍均匀分布在 $p^\perp\cap w^\perp$ 的单位圆上，因为固定 $p,w$ 的旋转保持整个制备，且在该圆上可迁。规定这条圆上的条件测度也给出了零宽切片的几何解释。这里按正概率相加；若要计算量子相干路径和，还需为各条路径指定振幅与相位。

<a id="mirror-three-clock-affine-spectral-sign"></a>

**三个等距站的静止钟率成等差数列。用黎曼零点作频率时，读数也成等差数列吗？** `MODEL` 取正钟率 $A-d,A,A+d$，其中 $0<d<A$。每个站各自用本地静止钟计时，对同一坐标时长 $s$ 读取已标定的余弦均值 $M$。比较 $C(s)=M(s(A-d))+M(s(A+d))-2M(sA)$。零点钟是规定的探测器制备，三处均值可以分次读取。若以非空有限表的正权配对零点为频谱，则余弦展开给出 $C(s)=-\mathbb E(\gamma^2)d^2s^2+O(s^4)$。

`ARGUED` 由[冻结的临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，每个非平凡零点的实部均为 $1/2$。宽度一的完整配对谱有[局部显式公式](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)。正延迟时，$ZM(t)=H(t)+\tfrac12\sinh(t)\log t$，$H$ 在原点解析，$Z$ 为总谱质量。在三站的差中，常数、线性项和 $s\log s$ 项都消去，于是

$$
\lim_{s\downarrow0}\frac{2Z C(s)}{s}
=(A-d)\log(A-d)+(A+d)\log(A+d)-2A\log A>0 .
$$

严格正号来自 $x\log x$ 的严格凸性。在足够短的正延迟下，每一张固定有限表都给出负号，完整谱给出正号。首个正折点位于 $s=(\log2)/(A+d)$。只有最快的站钟触及素数二，其右导数减左导数等于 $(A+d)\log2/(Z\sqrt2)$。

`CERT` 这一差异也可在给定延迟上复算。取 $A=1,\ d=1/2,\ s=2/25$。对纵坐标 $\gamma$，单次谱贡献为 $2\cos(s\gamma)(\cos(s\gamma/2)-1)$。第一对零点给 $-0.1326<C<-0.1325$。取[列出的前 10142 个正纵坐标及总质量界](#mirror-reunion-four-strip-zero-sign-test)，各纵坐标误差至多 $3\cdot10^{-9}$，以权重 $2/(1+\gamma^2)$ 作向外舍入求和。前缀质量大于 $0.04586940$，总质量小于 $0.04614$，故遗漏质量小于 $0.00027060$。遗漏分子的绝对值至多是该遗漏质量的四倍。完整谱给 $0.1423<C<0.1906$。三处均值各有至多 $0.03$ 的绝对误差时，钟差组合的误差至多为 $0.12$，仍可用符号区分第一对零点与完整谱。

<a id="mirror-four-ray-random-hop-test"></a>

**每走一步都用起点作参照测回返概率，能区分四条原生射线和整个四元数球面吗？** `MODEL` 从 $p=1$ 出发。连续制备的下一站均匀取自当前点的正交二球。离散制备在[§38.18 可制备的四条正交射线](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-native-joint-subgroup) $1,i,j,k$ 中，每次等概率选取当前射线以外的一条。设第 $n$ 步终点为 $w_n$，以 $Q_n=|p\cdot w_n|^2$ 为投影成功率。给定当前点，$p$ 在其正交空间内的平方长度为 $1-Q_n$，均匀二球将其平均分给三个正交坐标。离散情形从起点离开时回返率为零，从别处出发则有三个选择之一回到起点。故二者在任意步数都给出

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

`CERT` 第一对的奇模式概率小于 $0.06052$。完整谱的概率大于 $0.21792$，只需用[已列纵坐标与总谱质量界](#mirror-reunion-four-strip-zero-sign-test)的前 32 对即可核对。每个正纵坐标取表值两侧 $3\cdot10^{-9}$ 的闭区间。置 $y=\gamma/20$，以区间算术对 $J_0(y)=\sum_{k\ge0}(-1)^k(y/2)^{2k}/(k!)^2$ 求和至 $k=40$。此段表中 $0<y<7$，余项的绝对值至多为第 41 项的绝对值。把各奇概率以 $2/(1+\gamma^2)$ 加权求和，再除以总质量上界 $0.04614$，所得区间的下端大于 $0.2179254$。前 32 对的质量大于 $0.03470583$，故遗漏质量小于 $0.01143417$。遗漏的每项奇概率均在 $[0,1]$ 内，取下界时可略去其加权贡献。

`ARGUED` 做 52 轮。若至少 7 轮出现奇模式，判为完整谱，否则判为第一对。在第一对制备下，误判概率至多是二项分布 $\operatorname{Bin}(52,0.06052)$ 的上尾 $\Pr(X\ge7)<0.03639$。在完整谱下，误判概率至多是 $\operatorname{Bin}(52,0.21792)$ 的下尾 $\Pr(X\le6)<0.04535$。两界均用有限二项和及其对成功率的单调性得到。它们量化的是独立制备的抽样误差。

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

`ARGUED` 在 $\delta=0$ 方位，$M(R)=2G_{4,0}(R)-1$；在 $\delta=\pi/4$ 方位，读数直接为 $M(R/\sqrt2)$。对宽度为一的中心完整配对谱，显式公式给出以下折点。若 $c>s>0$，首个折点位于 $R=(\log2)/c$，右导数减左导数为 $cJ_2/2$，其中 $J_2=\log2/(Z\sqrt2)$。第二处是 $(\log2)/s$ 与 $(\log3)/c$ 中较早的一处；若重合则两项跃幅相加。例取 $c=4/5,\ s=3/5$，前两处依次为 $5\log2/4$ 和 $5\log2/3$，均来自素数二，第二处跃幅是第一处的 $3/4$。当两速率相等时，首处的完整跃幅为 $cJ_2$。相同的零点输入，连续圆给[二分之三次幂的起始项](#mirror-midpoint-parity-prime-abel)，四个方向给一阶导数跃变。差别可以通过改变同一实验的中点制备来检验。有限零点表的四点均值是解析函数，导数跃幅为零。

<a id="mirror-resonant-clock-one-calibrated-control"></a>

**若把两次实验用到的三角相加，32 个还能达到同一误差余量吗？** `CERT` 仍区分 $a=LR$ 与 $b=RL$。已标定探测器零点及增益时，只用一次 $C=L^{16}R^{16}$ 的原始实报告即可。精确四元数乘积给出 $\operatorname{Re}(Ca)\in(-0.199953115,-0.199953114)$、$\operatorname{Re}(Cb)\in(-0.181028980,-0.181028978)$。为确定一个固定的判决门槛，采用主线在网格 $35,70$ 上认证的归一化交叉响应 $B\in(0.13284409178549,0.13284409178551)$，原始增益为 $\beta=B\log(35)/\sqrt{35}$。乘上这个增益区间后，两种报告分别位于 $(-0.015963148,-0.015963146)$ 和 $(-0.014452351,-0.014452348)$。若每个原始报告的绝对误差小于 $0.00075539$，固定阈值 $-0.015207748$ 便能把两者分开。[网格及归一化区间](https://github.com/the-omega-institute/trureturing-books/blob/d6f073486c8b5579a60c1b9c2db3288576d645b9/books/omega-unification/zh/appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-rh-resonance-crossed)

因此要达到前述 $0.00075507$ 余量，已标定条件下的最少延续三角总数也是 32。总预算小于 32 时，每条延续都落在[31 个以内的严格下界](ch03-s04-radar-clock-inversion.md#orthogonal-phase-resonant-clock-shortest-positive-control)中。这里计的是一次配置使用的延续三角数，默认校准已完成，刻度可提供所规定精度的原始读数。每次重新制备输入、统计重复与仪器增益校准需另外记录。若原始实坐标还有任意未知的共同加性零点，一次读数在两个候选下都可由平移拟合。先前的两次相反次序读数用半差消掉该零点，总共用 64 个延续三角。

若每次读数都加上同一未知常数，而记录只包含这些延续报告，则 64 也是达到目标所需的最小总成本。设第 $i$ 个控制的 $k$ 分量为 $k_i$，两候选模板之差是 $\pm2\beta d k_i$，其中符号对所有控制一致。拟合任意公共偏移后，两模板的最大范数距离为 $\beta d(\max k_i-\min k_i)$，正好是模板差极差的一半。两组有界误差可共同承担这个距离，故原始判别余量是 $\beta d(\max k_i-\min k_i)/2$。若控制逐次自适应选择，可先逐问返回两个纯模板的中点。序列结束后，选两个相反的常数偏移使极端误差居中，得到同一记录在两个候选下的实现。

若总长至多 63，达到最大和最小 $k_i$ 的两个不同控制的长度之和也至多 63。复用上节的精确整数搜索直到长度 34。若其中一词长至少 35，另一词长至多 28，极差因此至多 $1+0.94917$。两词均长至多 34 时，逐一比较长度和至多 63 的长度对，其最大可达极差在 $(1.95671784,1.95671785)$，由长度 $31,32$ 且 $k$ 符号相反的两个控制达到。乘 $\beta d/2$ 并用 $\beta<0.0799$，两种情况下的余量都小于 $0.00075491$。总长 64 的镜像次序对达到目标。此下界允许空控制和较短参考，也允许两条路线时长不同，因此也适用于逐腿等钟的配对。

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

**保持起点和终点固定时，§38.18 的 64 个地址可以把中点窗转到哪些方位？** `MODEL` 有符号的端点取 $1,i$，[中点圆](#mirror-right-turn-midpoint-vector)为 $m=j\cos\theta+k\sin\theta$。在固定外部标架内比较[原生双侧旋子](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-native-joint-subgroup)的地址作用。每一步为 $x\mapsto u_s x\bar u_t$，$u_s=(1+s_1i+s_2j+s_3k)/2$，三个符号各取 $\pm1$。合成后仍为 $x\mapsto Lx\bar R$，$L,R$ 在由 24 个 Hurwitz 单位构成的群中。

`ARGUED` 保持 $1$ 强制 $L=R$，再保持 $i$ 强制 $Ri=iR$。单位中只有 $\pm1,\pm i$ 位于 $\operatorname{span}(1,i)$。因此有符号中点只会保持或变成 $-m$。若两个端点只按带标签的射线保持，则 $L=\pm R$，且 $Ri\bar R=\pm i$。与 $i$ 反对易的单位位于 $\operatorname{span}(j,k)$，只有 $\pm j,\pm k$。允许的 $R$ 于是恰在八元四元数群内。它们在 $j,k$ 平面上的作用是两坐标分别取号；对中点射线，即 $\theta$ 模 $\pi$，只剩 $\theta$ 与 $-\theta$ 两种作用。

这些作用均可由合法地址实现。以 $u_{+++}$ 左乘 $u_{+-+},u_{++-},u_{-++}$，依次得到 $i,j,k$。在两侧同步选取同样的两个因子即可分别实现这三种共轭。恒等变换可用一个因子与其逆元配对合成。单步若保持射线 $[1]$，正实部要求两因子相同，而每个这种因子的共轭都把 $i$ 轴送到另一个坐标轴。故没有单个地址同时保持这两条带标签射线。即使任意多步，固定两端的门字也不能把中点 $j$ 送到射线 $[k]$。实验中额外旋转一个观察窗，需要标定实施该旋转的操作。

<a id="mirror-hurwitz-hub-midpoint-rationality"></a>

**两个端站都是有理单位旋子，就能选到一条经过有理单位中点的双段路线吗？** `MODEL` 取起点 $p=1$，终点为[原生中心旋子](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-native-joint-subgroup) $H=(1+i+j+k)/2$。要求两段都是四分之一大圆弧，因此单位中点 $m$ 必须同时正交于 $p,H$。在实数球面上，所有解组成圆。例如 $(i-j)/\sqrt2$ 是其中一点。此处约束的是每段的圆心角。由于 $p\cdot H=1/2$，两段在中点的入射与出射切向内积是 $-1/2$。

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
在 $S$ 只需一次谱校准。用前 10142 个正高度的 $Z_n,P_n(S)$ 区间和 $Z<0.04614$，遗漏暗端分子在 $[0,Z-Z_n]$ 中，所以 $P_n(S)/0.04614\le p(S)\le1-(Z_n-P_n(S))/0.04614$，外向舍入给出 $0.59428546<p(S)<0.60015014$。[完整质量界](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

`CERT` 取平方延迟 $s=1/(4D_r^2)$ 和等先验风险 $5\%$，在上式代入 $\inf Z_n\le Z\le0.04614$ 后，以 $\lceil\log10/[-\log(1-p)]\rceil$ 转成记录预算。对 $D_r=17,99,577$，完整谱的最少记录数分别位于闭区间 $[85,87]$、$[1801,1824]$、$[44231,44724]$。对 $D_r=99$，$p(s)$ 位于 $(0.00126161,0.00127822)$。相比之下，该分母的同一前缀单独归一时需要 32,075 次。该区间估计同时使用谱质量及显式方程，适用于按所给零点律独立采样的探测器。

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

用 $G_2$ 表示哈密顿四元数在 $\mathbb Q_2$ 上的范数一群。这里可用 Margulis 的正规子群定理，取原定理中的有限指数子群为 $G$ 本身。唯一的有限分歧素数是 $2$。在 $\mathbb Q_2$ 上，若四平方和为零，清分母并约去公因子后有奇坐标。模四迫使四项全奇，模八的和便为四，矛盾。在奇素数 $\ell$ 处，平方剩余集合与负一减平方剩余集合各有 $(\ell+1)/2$ 个元素，必有交点。方程 $x^2+y^2=-1$ 在模 $\ell$ 下有解且有非零偏导，由 Hensel 引理可提升，给出范数的非零迷向量。故这些处的代数分裂。Margulis 的定理遂给出 $N=G\cap W$，其中 $W$ 是 $G_2$ 的开子群。开子群也是闭集，所以 $N=G\cap\overline N$，闭包取在 $G_2$ 中。[Margulis，定理 1](https://www.mathnet.ru/eng/dan43603) · [Segev 关于数域除代数的推论](https://arxiv.org/abs/math/9901151)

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
