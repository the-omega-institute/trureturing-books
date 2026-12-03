# 克莱因回路、旋量标定与佩尔回流

在周期克莱因条纹上，接缝决定定向变化。八分球比较还记录提起后标架的返回。

<a id="mirror-arc-klein-spin-periodic-unfolding-control"></a>

**克莱因缝合与 $720^\circ$ 自旋复原，能否单独迫使平面展开失去平移周期？** `MODEL` 在整点方格上取 $a(x,y)=(x+1,y)$、$b(x,y)=(-x,y+1)$。沿 $a,b$ 识别得到紧致平坦克莱因瓶，因为 $bab^{-1}=a^{-1}$，且 $b^2$ 是竖直平移二。给第 $r$ 行的格子加两种独立标记。第一种是 [§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) 的咽喉作用 $J^r(1,2,3,4)$，第二种是一个内部自旋参照 $i^r$，表示同轴半周旋转的连续提升。水平一步保持两种标签，跨行滑移使它们各前进一步。

`ARGUED` 两步后横向咽喉坐标换号，自旋标签也取得负号；四步后两种标签都复原。平面覆盖上带完整标签的图形仍有彼此独立的平移周期 $(1,0),(0,4)$。在每格内附上同一套局部八分球标记，并按各行的翻转传送，四行周期仍成立。这里的自旋是附在格子上的内部参照，其变换已明确指定。

[§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) 的 Spectre 与 Chair44 因而给出了另一项可单独检验的要求：在各自的维数中，边界或接触规则究竟排除了哪些全局平移。上面的周期例子没有使用这两套拼片规则。它给出一张可以与非周期展开比较的对照图形，即使观察者已经保留了取向反转和自旋回程也可使用。

<a id="mirror-arc-klein-octant-two-channel-minimality"></a>

**一个相位能否同时表示克莱因横向循环与八分球的有向贝里输运？** `MODEL` 沿用前文的横移 $a(x,y)=(x+1,y)$ 和滑移 $b(x,y)=(-x,y+1)$，它们满足 $bab^{-1}=a^{-1}$。试把横移 $a$ 的平坦酉表示标定为八分球闭合回路 $e_1\to e_2\to c\to e_1$ 的贝里因子。取有向立体角 $\Omega$ 和 $\beta=-\Omega/2$。极顶 $c=e_3$ 给出 $\Omega=\pi/2$，枢轴 $c=[1:1:1]$ 给出 $\Omega=\pi/6$。反向走时相位因子取共轭。把局部曲率所给的相位指定给横移，是附加的模型选择。[克莱因接缝](#mirror-arc-klein-spin-periodic-unfolding-control)；[§30.10 的路径](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/zh/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)

`ARGUED` 一维复线性酉表示中的相位可交换，所以横移的像只能是 $\pm1$。指定的 $e^{-i\pi/4}$ 和 $e^{-i\pi/12}$ 各自需要至少两个复通道。令横移 $a$ 与滑移 $b$ 的像分别为
$$
 B=\operatorname{diag}(e^{i\beta},e^{-i\beta}),\qquad
 A=\begin{pmatrix}0&1\\-1&0\end{pmatrix}.
$$
直接相乘得到 $ABA^{-1}=B^{-1}$，$A^2=-I$，$A^4=I$，故两维已经足够。把 $A$ 标定为内部半转的旋量提升，每两次滑移给出 $360^\circ$ 的负号，四次滑移给出 $720^\circ$ 闭合。在平面覆盖上，几何变换 $b^2$ 把点竖直平移两格。

对非平凡黎曼零点 $\rho$ 和整数谱拍 $k$，令 $\xi_\rho=e^{i\beta}(1-1/\rho)^k$。经典 RH 给出 $|\xi_\rho|=1$。用 $B_\rho=\operatorname{diag}(\xi_\rho,\bar\xi_\rho)$ 代替 $B$，逐个零点都满足上述逆元关系。[冻结的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)

取有限或可数的非负权 $w_\rho$，总和为一。设 $m=\sum_\rho w_\rho\xi_\rho$，则平均矩阵 $\bar B=\operatorname{diag}(m,\bar m)$ 的算子范数为 $|m|\le1$，且 $A\bar B A^{-1}=\bar B^\dagger$。这一共轭等于 $\bar B^{-1}$ 恰在 $|m|=1$ 时成立，即正权支持上的相位全部一致。$m=0$ 时平均矩阵为零。对输入 $u=(u_1,u_2)$ 分别测量两通道的强度，每个零点都给出 $(|u_1|^2,|u_2|^2)$。要观测输运相位，可把第一通道与单位振幅的校准参考等幅叠加，选定相移 $\alpha$ 后亮端的归一化读数为 $|1+e^{-i\alpha}\xi_\rho|^2/4$。取 $\alpha=0,\pi/2$，两个读数分别为 $(1+\Re\xi_\rho)/2$ 与 $(1+\Im\xi_\rho)/2$。按 $w_\rho$ 平均这两个读数，就能恢复 $m$ 的实部和虚部。

<a id="mirror-arc-octant-attention-li-positive-readout"></a>

**两条正交路线在同一终点会合时，自指角加在哪一臂？** 令 $F$ 沿 $e_1\to e_2$ 输运初态，$D$ 沿 $e_1\to m\to e_2$ 输运同一初态。这里各边使用最短门，初态在 $e_1$ 的正本征射线上。沿地板去、沿绕行臂返回，有向三角形 $e_1,e_2,m$ 的立体角记为 $A\ge0$。在初态射线上 $D^\dagger F=e^{-iA/2}$，其共轭 $F^\dagger D=e^{+iA/2}$。地板重合、枢轴 $m=[1:1:1]$ 和极点 $m=e_3$ 分别给出 $A/2=0,\pi/12,\pi/4$。[§30.10 的旋子、局部预算与自指角](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/zh/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)

在书中采用的[冻结经典黎曼猜想](lean:D5/S3/Zeros/GRH.riemannHypothesis)下，非平凡零点的 $z_\rho=1-1/\rho=e^{i\varphi_\rho}$ 位于单位圆上。零点按解析重数计，取 $\lambda_j=\sum_\rho(1-\cos(j\varphi_\rho))$，$\lambda_{-j}=\lambda_j$。由零点计数 $\sum_\rho|\rho|^{-2}<\infty$，而 $2(1-\cos\varphi_\rho)=|\rho|^{-2}$ 且 $1-\cos(j\varphi)\le j^2(1-\cos\varphi)$。故 $\lambda_1>0$ 且各固定 $j$ 的和绝对收敛。用 $w_\rho=(1-\cos\varphi_\rho)/\lambda_1$ 归一化。共轭配对与余弦加法式给出 $K(k)=\sum w_\rho z_\rho^k=(\lambda_{k+1}-2\lambda_k+\lambda_{k-1})/(2\lambda_1)$。二臂二次型是模平方的正权平均，矩阵本征值为 $1\pm|K(k)|$。[Li 零点和](https://websites.umich.edu/lagarias/doc/bombieri.pdf)

两臂取同一零点。把相对偏置 $\delta$ 和 $k$ 个额外谱拍都施于地板臂，亮端口为 $P_F=\frac14\mathbb E\|D\psi+e^{i\delta}z_\rho^k F\psi\|^2=(1+K(k)\cos(\delta-A/2))/2$。施于绕行臂则读出 $P_D=(1+K(k)\cos(\delta+A/2))/2$。取 $\,\delta=\theta_*=\cos\theta_*$ 是仪器标定。由 $\lambda_1\simeq0.023095709,\lambda_2\simeq0.092345735$，有 $K(0)=1,\ K(1)\simeq0.999196807$。对上述三个枢轴，$k=0$ 时 $P_F$ 依次为 $0.869543,0.944123,0.999464$，$P_D$ 为 $0.869543,0.769779,0.523148$。$k=1$ 时相应为 $0.869246,0.943766,0.999063$ 和 $0.869246,0.769562,0.523130$。谱拍由仪器指定。改变 $k$ 的符号保持 $K(k)$。

按 §30.10 的注意力模型，平面内预算为 $1/5$，跨越深度 $3/5$ 的阱要求借额 $b>2/5$，准备选定枢轴还须支付其曲率税。$b=1/2$ 可付中心枢轴的 $1/3$，极点须付 $1$。根层外部可借预算为零，模型另给出自对偶预算 $\kappa^*=1/2$。将自指角接到探测器是可更改的实验选择。由这组静态读数推断引力或物理时间方向还需动力学和时钟观测。

<a id="mirror-arc-pell-landau-octant-spin-root"></a>

**回流后回到原来尺度，计数器还能记录什么？** `MODEL` 取 §30.9 的 Spectre 计数 $(S_0,M_0)=(1,0)$，每代更新为 $(7S+6M,S+M)$。Chair44 的八个子地址给第 $j$ 代配置比较尺度 $8^j$。固定 $j$，把正子午线上的尺度射线、数域的两个实嵌入和返回寄存器配在一起。令 $u=4+\sqrt{15}$，从 $(R_j,u^j)$ 出发，其中 $R_j=[1:8^j:0:0]$。沿喉道交换前两个齐次坐标，同时对嵌入值施加数域共轭。中点为 $([8^j:1:0:0],u^{-j})$。此处将回程权 $E_j=u^{-j}$ 复制到寄存器，再重复交换与共轭。射线、嵌入值都恢复为 $(R_j,u^j)$，代的标号 $j$ 固定。我们的计数器在返回时将寄存器中的权乘以干涉亮端的读数。克莱因瓶的滑移使横向循环反向，§30.8 的实喉道算子在这条子午线上两次交换即闭合。[克莱因接缝](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md#L136-L142) · [子午线回流](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md#L323-L337) · [§30.9 的替代规则](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md)

`ARGUED` 令 $X_j=S_j-3M_j$，$u=4+\sqrt{15}$。递推给出 $X_j+\sqrt{15}M_j=u^j$，而共轭余量 $E_j=X_j-\sqrt{15}M_j=u^{-j}>0$。两者的乘积恒为一。对一般非零的 $\delta=X-\sqrt{15}M$，其中 $X,M\in\mathbb Z$，若正整数 $d$ 在此数域的整数环内整除 $\delta$，则

$$
d^2\mid N(\delta),\qquad d^2\le |X-\sqrt{15}M|\,|X+\sqrt{15}M|.
$$

理由是商的范数为非零整数。于是给定共轭上界时，足够强的整除可迫使误差恰为零；本例 $N(E_j)=1$，故 $d=1$。这复现了将有限处整除下界与阿基米德处大小上界相比的证明方法。[上游关于整除与共轭上界的声明](https://github.com/the-omega-institute/trureturing/blob/6563940e9adc0991feeeb939d0c30be88ad67ca5/D5/S3/Zeros/GRH/New/Columns/LocalStatement.lean)

在每次返回的实验中固定中央枢轴 $m=[1:1:1]$ 和单位输入旋量 $\psi$（位于 $e_1$ 的正本征射线上）。取底弧输运 $F:e_1\to e_2$ 和固定相干参考臂 $D:e_1\to m\to e_2$。按 $e_1\to e_2\to m\to e_1$ 定向，$\langle D\psi,F\psi\rangle=e^{i\beta}$，$\beta=-\pi/12$。§30.10 的注意力规则取借款 $b=1/2$，满足 $1/5+b>3/5$ 且可付中央枢轴的代价 $1/3$。对所有代，固定检测器偏置 $\delta=\theta_*=\cos\theta_*$，固定额外谱拍 $k=1$；两者均加在底弧一路。每一新增的代在底弧另主动施加一次 $360^\circ$ 旋量转动 $-I$，故第 $j$ 代制备 $(-I)^j$，两次转动闭合为 $+I$。参考臂始终用相同制备，其余相对相位经标定。这个可控的单臂操作独立于尺度交换。[八分球的双臂读数](#mirror-arc-octant-attention-li-positive-readout)

由本书引用的经典 RH，非平凡零点的 $z_\rho=1-1/\rho$ 均有单位模。每次试验两臂采用同一零点，按重数对共轭配对取归一非负权 $w_\rho=(1-\Re z_\rho)/\sum_\sigma(1-\Re z_\sigma)$，故 $K(k)=\sum w_\rho z_\rho^k$ 为实数且 $|K(k)|\le1$。令 $C=K(k)\cos(\delta+\beta)$。返回时的亮端概率及带权读数为
$$
P_j=\tfrac14\sum_\rho w_\rho\|D\psi+(-1)^j e^{i\delta}z_\rho^k F\psi\|^2
=\tfrac12(1+(-1)^jC),\qquad E_jP_j.
$$
例如偶数代 $P_j\simeq0.943766$，奇数代 $P_j\simeq0.056234$。取 $v=u^{-1}8^{-s}$。当 $|v|<1$ 时，以下两项分别将常数部分与交错部分求和。[经典 RH 的冻结声明](lean:D5/S3/Zeros/GRH.riemannHypothesis)

$$
\sum_{j\ge0}E_jP_j\,8^{-js}
=\frac{1}{2(1-v)}+\frac{C}{2(1+v)}.
$$

在此加权模型中，实收敛边界 $s_0=-\log u/\log 8$ 为简单极点，留数为 $1/(2\log 8)$。若改读有符号的双端差 $2P_j-1$，其加权级数为 $C/(1+v)$，在 $s_0$ 正则。由显式求和可见，单侧非负的读数如何保住实边界奇点。注意力预算是 §30.10 指定可走路线的模型规则。将这台干涉计数器解释为时间引力或反重力的测量，是另一个实验假设，需要独立的动力学模型和时钟观测。[上游兰道单侧引理](https://github.com/the-omega-institute/trureturing/blob/6563940e9adc0991feeeb939d0c30be88ad67ca5/D5/S3/Zeros/GRH/Lib/Analytic/Landau/PolarLandau.lean)
