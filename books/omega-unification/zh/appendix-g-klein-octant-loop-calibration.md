# 克莱因回路、旋量标定与佩尔回流

在周期克莱因条纹上，接缝决定定向变化。八分球比较还记录提起后标架的返回。

<a id="mirror-arc-klein-octant-two-channel-minimality"></a>

**一个相位能否同时表示克莱因横向循环与八分球的有向贝里输运？** `MODEL` 沿用前文的横移 $a(x,y)=(x+1,y)$ 和滑移 $b(x,y)=(-x,y+1)$，它们满足 $bab^{-1}=a^{-1}$。试把横移 $a$ 的平坦酉表示标定为八分球闭合回路 $e_1\to e_2\to c\to e_1$ 的贝里因子。取有向立体角 $\Omega$ 和 $\beta=-\Omega/2$。极顶 $c=e_3$ 给出 $\Omega=\pi/2$，枢轴 $c=[1:1:1]$ 给出 $\Omega=\pi/6$。反向走时相位因子取共轭。把局部曲率所给的相位指定给横移，是附加的模型选择。[克莱因接缝](appendix-g-fixed-clock-shutters.md#mirror-arc-klein-spin-periodic-unfolding-control)；[§30.10 的路径](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/zh/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)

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

## 哪些成对的 Hopf 读数具有共同的有理提升？ {#ou-klein-hopf-octant-lift}

§30.8 已指出，同一 Hopf 方向的两个四元数代表经过克莱因变换，可以得到不同方向。若观察者已知整个原始三角形和八分球时钟份额，能否预知变换后的输运相位？取 §30.8 的克莱因映射和 §30.10 的自旋二分之一回路，约定右手坐标轴 $(e_1,e_2,e_3)=(j,k,i)$。[克莱因变换](https://github.com/the-omega-institute/trureturing-books/blob/9b550f0da68fe89fb7ab467451dfb9ffab09ea6f/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md?plain=1#L323-L337) · [八分球贝里阶梯](https://github.com/the-omega-institute/trureturing-books/blob/9b550f0da68fe89fb7ab467451dfb9ffab09ea6f/books/quantum-geometry/zh/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md?plain=1#L31-L57)

`ARGUED` 对非零有理四元数 $Q$，令 $H(Q)=QiQ^{-1}$、$J(Q)=\bar Q i$。两项读数为 $u=H(Q)$ 和 $v=H(JQ)=Q^{-1}iQ$。将 $Q$ 乘任意非零有理标量保持两项读数。这样的射影有理升元恰好实现所有满足 $u_z=v_z$ 的有理单位向量对。事实上，给定 $Q=w+ai+bj+ck$，两项的共同高度为 $(w^2+a^2-b^2-c^2)/N(Q)$，其中 $N(Q)=Q\bar Q$。反过来，在非极点的共同高度 $z$ 处，将 $u$ 视为纯四元数，取 $Q_0=i+u$。由 $Q_0i=uQ_0$ 及 $Q_0$ 为纯四元数，两个读数均为 $u$。写 $U=u_x+iu_y$、$V=v_x+iv_y$、$h=V/U$。右乘 $R\in\mathbb Q(i)^\times$ 保持 $H(Q_0)$，并将第二读数的横向分量乘以 $\bar R/R$。当 $h\ne-1$ 时取 $R=1+\bar h$，当 $h=-1$ 时取 $R=i$，即得 $v$。在两极，升元 $1$ 和 $j$ 分别给出北极和南极读数。

若要求**单位有理升元**，在非极点处令 $m=(1+z)/2$。充要条件是 $m(1+\Re h)/2$ 和 $m(1-\Re h)/2$ 同为有理平方，允许零。展开有 $U=2(a-iw)(b+ic)$、$V=2(a+iw)(b+ic)$，且 $a^2+w^2=m$。待检两量分别是 $a^2$ 和 $w^2$。反之，选择有理平方根的符号使 $2aw=m\Im h$，再取 $b+ic=U/[2(a-iw)]$。由此 $b^2+c^2=(1-z)/2$，所得四元数的范数为一。两个平方和带符号的乘积确定 $(a,w)$，只差整体符号。由重构公式，非极点处的单位升元也只差整体符号。[联合提升判据](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7370003049)

`ARGUED` 固定变换后的两个顶点 $e_1,e_2$，将所得枢轴记作正八分球中的 $(x,y,z)$，允许边界。对 $0<z<1$，Gram 行列式为 $\det G=z^2$。将 §30.10.1 对称枢轴的时钟份额 $\kappa_{\rm self}=1-\det G$ 延用到这里的任意单位枢轴。固定高度时，份额均为 $1-z^2$，经过枢轴的弧长仍可变化。由 [@thm-ou-octant-ordered-trace]，正向振幅为 $B=\operatorname{tr}(P_{e_1}P_{(x,y,z)}P_{e_2})=(1+x+y-iz)/4$。从 $P_{e_1}$ 的像中取单位旋量，沿闭路依次作归一化投影。三个八分球方向均为单位向量且两两不反极，由[最短门返回相位公式](lean:D5/S3/Quantum/Information/GroupInvariantPsi/ShortestGateHolonomy.shortest_gate_triangle_holonomy) 得单位和乐 $B/|B|$。取其辐角，得到回路 $e_1\to e_2\to(x,y,z)\to e_1$ 的相位为 $-\arctan t$，其中 $t=z/(1+x+y)$。因此，在含有有理起点的固定有理高度上，正有理数 $t$ 能在同一射影 Hopf 纤维施加 $J$ 后实现，当且仅当 $s=z/t-1$ 满足 $2(1-z^2)-s^2=d^2$，其中 $d$ 为有理数且 $s\ge |d|$。解 $x+y=s$、$x^2+y^2=1-z^2$ 即得两个坐标 $(s+d)/2,(s-d)/2$。交换两坐标保持相位。要求单位有理升元时，对每个有序枢轴另用上段判据。

`CERT` 按四元数顺序 $(w,a,b,c)$，固定两端升元 $A=(0,1,1,0)$、$B=(0,1,0,1)$，枢轴取 $Q=(0,2,1,1)$ 与 $Q'=Q(3-i)/2=(1,3,1,2)$。施加 $J$ 前，两次实验的有序 Hopf 方向逐点相同。施加 $J$ 后，两端为 $e_1,e_2$，两枢轴分别为 $(2,2,1)/3$ 与 $(2,14,5)/15$。两者均有 $\det G=1/9$ 和 $\kappa_{\rm self}=8/9$。有序迹分别为 $(7-i)/12$ 与 $(31-5i)/60$。将第二个单位和乐 $B/|B|$ 除以第一个得 $(111-2i)/\sqrt{12325}$。

`ARGUED` 其平方 $(12317-444i)/12325$ 属于 $\mathbb Q(i)$，且异于该域的四个单位根 $\pm1,\pm i$。故相对相位具无限阶，两组实验将各自闭回路重复同样次数，所得相对相位在单位圆上稠密。

`CERT` 重复 174 次时实部小于 $-9999/10000$。[四元数与整数乘方的精确复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7369993029)

`ARGUED` 高度 $1/3$ 的枢轴若有单位升元，则 $w^2+a^2=2/3$。非零有理两平方和在素数 3 处的赋值为偶数，因为清去分母后，$3\mid n^2+k^2$ 必有 $3\mid n,k$。故此枢轴有射影有理升元，而单位归一化需要无理坐标。

`CERT` 另一个例子的**全部升元均有理且范数为一**。取 $A=(-1,1,1,1)/2$、$B=(1,1,1,1)/2$、$Q=(0,7,4,4)/9$ 以及 $Q'=Q(24-7i)/25=(49,168,68,124)/225$。两次实验的原始有序三角形都是 $e_2,e_1,(56,56,17)/81$。施加 $J$ 后，端点为 $e_1,e_2$，两枢轴分别为 $(56,56,17)/81$ 与 $(10696,48328,10625)/50625$。两行列式皆为 $289/6561$，故两次的时钟份额均为 $6272/6561$。相位斜率分别为 $17/193$ 和 $10625/109649$。即使全部升元均为有理单位四元数，原始有序三角形和这个时钟份额仍不足以确定输运相位。[单位升元复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7369993029)
