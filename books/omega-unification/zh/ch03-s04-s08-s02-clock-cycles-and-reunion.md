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

## 重逢中的标架输运与光滑转向

- <a id="mirror-orthogonal-boost-clock-and-frame"></a> [同一末态速度能否把两次正交变换等同于一次直达变换？](ch03-lorentz-reunion-and-smooth-steering.md#reunion-readout-orthogonal-boost-clock-and-frame)
- <a id="mirror-reunion-ordered-velocity-triangle"></a> [若要求在同一事件真正重逢，并把途中走过的钟时也算进去，能否留下次序的痕迹？](ch03-lorentz-reunion-and-smooth-steering.md#reunion-readout-reunion-ordered-velocity-triangle)
- <a id="mirror-orthogonal-boost-inverse"></a> [一只末态钟与一根标记轴能反推出两次正交助推各自的钟率吗？](ch03-lorentz-reunion-and-smooth-steering.md#reunion-readout-orthogonal-boost-inverse)
- <a id="mirror-two-boost-angle-from-reversal"></a> [若不知道两根助推轴是否正交，能否把轴角与两段钟率分别测出来？](ch03-lorentz-reunion-and-smooth-steering.md#reunion-readout-two-boost-angle-from-reversal)
- <a id="mirror-smooth-reunion-velocity-triangle"></a> [用有限推力转弯，两只钟仍能在同一事件重逢、钟面相同而陀螺方向不同吗？](ch03-lorentz-reunion-and-smooth-steering.md#reunion-readout-smooth-reunion-velocity-triangle)
- <a id="mirror-reunion-steering-time-infimum"></a> [若每次转弯都有推力上限，完成这次等钟重逢至少要多少固有时？](ch03-lorentz-reunion-and-smooth-steering.md#reunion-readout-reunion-steering-time-infimum)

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
