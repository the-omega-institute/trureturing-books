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

## 原生 Hurwitz 门的角度精度

<a id="mirror-arc-octant-hurwitz-angular-leakage-law-detail"></a>

**在全部可见的互素边地址上，原生门平均有多少强度留在标量端口外？** `MODEL / ARGUED` 在第一象限 $p,q\ge1,\ p^2+q^2\le R^2$ 内等权采样所有互素对。用[最优原生门](appendix-g-octant-gate-area.md#mirror-arc-octant-native-hurwitz-bright-floor)后，令 $\ell$ 为互补端口强度。随 $R\to\infty$，对 $0\le a\le1/2$，有
$$
\Pr(\ell\ge a)\longrightarrow\frac{2}{\pi}\arcsin(1-2a),\qquad
\mathbb E\,\ell\longrightarrow\frac12-\frac1\pi.
$$
从空间角 $\theta=\arg(p+iq)$ 来看，$\ell=(1-|\cos4\theta|)/2$。角宽 $\Delta$ 的一个固定扇区内，全格点数量为 $\Delta R^2/2+O(R+1)$，因只有边界带中的单位格会影响面积计数。按公因数作 Möbius 反演，互素格点数为 $\Delta R^2/(2\zeta(2))+O(R\log(2R))$。故 $\theta$ 渐近均匀，$4\theta$ 走遍整周，积分即得两式。特别地，$a=1/4$ 时极限比例为 $1/3$。

`CERT` 固定闭圆盘的有限证书取 $p,q\in\mathbb Z_{\ge1}$、$\gcd(p,q)=1$ 且 $p^2+q^2\le1000^2$。按 $p=1,\dots,999$ 增序枚举，对每个 $p$ 再按 $q=1,\dots,\lfloor\sqrt{1000^2-p^2}\rfloor$ 增序枚举，只保留互素对。写 $N=(p^2+q^2)^2$，用整数判据

$$
2\left|N-8p^2q^2\right|\le N
$$

筛选 $\ell\ge1/4$ 的地址，等价地比较 $2\left|p^4-6p^2q^2+q^4\right|$ 与 $(p^2+q^2)^2$。该枚举给出 $477443$ 个互素地址，其中 $159148$ 个通过阈值。

`NUM` 在同一枚举中计算 $\ell=(N-\left|p^4-6p^2q^2+q^4\right|)/(2N)$。先以整数得到每项的分子和分母，再作 IEEE 754 双精度（binary64）除法，从零起按上述顺序逐项累加，最后除以样本数。所得浮点均值为 $0.18168106987945665$，舍入到小数点后七位为 $0.1816811$。

`ARGUED` 亮端口与互补端口的极限平均强度给出[未归一边界矩的实极点](appendix-g-octant-gate-area.md#mirror-arc-octant-rim-zeta-collision)的留数比例。对扇区的误差估计在扇区角上一致，因圆弧和两条半径的总长度有统一上界。对 $\ell$ 的超水平集作层积分时，每个超水平集由有界个扇区组成，故加权和也有 $O(R\log(2R))$ 误差。以 $u=3s/2$ 作分部求和，误差项对应的函数在 $\Re u>1/2$ 全纯。于是 $s=2/3$ 的总留数中，最优亮端口占 $1/2+1/\pi$，互补端口占 $1/2-1/\pi$。有限根角和三处边上共同的解析因子均与此留数比例相容。这两项是实极点上的比例。

<a id="mirror-arc-octant-hurwitz-pell-envelope-detail"></a>

**哪些有理地址最接近原生门的半强度极限？** `MODEL / ARGUED` 在[固定标量端口](appendix-g-octant-gate-area.md#mirror-arc-octant-native-hurwitz-bright-floor)上令 $\ell(p,q)$ 为选出最优原生门后落在互补端口的强度。利用根边反射取 $p\ge q\ge 1$，记 $N=p^2+q^2$。该地址与极限 $1/2$ 间的差满足
$$
\frac12-\ell(p,q)\ \ge\ \frac{\sqrt{2N^2-1}}{2N^2}.
$$
等号恰在 $|(p-q)^2-2q^2|=1$ 时成立。写 $x=(p^2-q^2)/N,\ y=2pq/N$，则 $x,y\ge0$。因 $1+\sqrt2$ 无理，整数 $p^2-2pq-q^2$ 非零，故 $d=|x-y|\ge1/N$。由 $x^2+y^2=1$ 得 $2(1/2-\ell)=|x^2-y^2|=d\sqrt{2-d^2}$。右边在 $0\le d\le1$ 严格递增，代入 $1/N$ 即得结论。

从 $(2,1)$ 起反复取 $(p,q)\mapsto(2p+q,p)$，二次式 $p^2-2pq-q^2$ 每次变号，互素性保持。这给出无穷多个取等地址。前四个范数 $N=5,29,169,985$ 对应的二倍差恰为 $7/25,41/841,239/28561,1393/970225$。因此沿这一路径 $1/2-\ell\sim1/(\sqrt2\,N)$。观测最难分辨的两端口平衡点具有明确的算术逼近速率。

<a id="mirror-arc-octant-native-parity-priority-detail"></a>

**固定的“首条可整除门”能否选出每个边地址的最亮结果？** `MODEL / ARGUED` 用四个整数寄存器编码输入，以输出仍在 $\mathbb Z^4$ 作为 §38.18 双侧门的可用条件。取[最优标量读出](appendix-g-octant-gate-area.md#mirror-arc-octant-native-hurwitz-bright-floor)中的地址，令 $A=p^2-q^2,\ C=2pq,\ d=\gcd(A,C)$，用最简整数载荷 $V=(A,C,0,0)/d$。此处方向用归一化后的载荷读出，整除性在整数载荷上检查。

对任一整数四元数 $V$，按两组三爻符号的 Hamming 距离分类。距离偶数的 $8+24=32$ 个门始终可用。距离奇数的其余 32 个门恰在四个输入坐标之和为偶数时可用。事实上写 $H(V)=(u_\alpha V\bar u_\alpha)(u_\alpha\bar u_\beta)$。共轭先对三个虚坐标作带符号排列。后一因子在偶距时为带符号的坐标轴单位，故整个门是带符号排列。奇距时后一因子四个坐标均为 $\pm1/2$，四个输出都是输入四坐标某种带符号和的一半。这给出同一个模二条件。只要输出为整数，平方范数不变，坐标和的奇偶性也在以后的各帧保持。归纳可得整条门字逐步合法的判别。初始坐标和为偶数时，每一字的每个前缀都能在整数寄存器上运行；初始坐标和为奇数时，当且仅当字中的每一个门都属偶距离类，每个前缀才合法。对含奇距门 $H$ 的 $H^{-1}H$，合成端点总是初始输入，但奇坐标和输入的第一步已不合法。[整数门的端点与前缀](ch03-s04-s11-composable-smoothing-windows.md#ou-window-integer-gate-fusion) 逐个检查 64 个门和 16 种模二输入可复算此判别。

最简边载荷的坐标和总是奇数。若 $p,q$ 异奇偶，则 $d=1$；若均为奇数，则 $d=2$ 且 $A/2$ 偶、$C/2$ 奇。没有奇素数能同时整除 $A,C$，因为 $p,q$ 互素。故恰有上述 32 个门通过整除检查，其中包含把实轴或 $\mathbf i$ 轴送入标量端口的两种选择。允许按地址重排优先级时，只需比较 $A^2$ 与 $C^2$ 的一位结果即可取到最优亮度。若预先固定一份门表，只执行首个可用门，则所有最简边地址都会选择同一个门。若门表可随预定帧数变动，但列表及停机步数均与地址无关，同样的归纳使每个输入执行同一串带符号排列。固定终端标量读头于是总拉回同一条轴。取地址 $(2,1)$ 与 $(4,1)$，最简整数载荷的前两项分别为 $(3,4)$、$(15,8)$，甚至有相同的逐坐标模二余数；前者的严格最优轴是 $\mathbf i$，后者的严格最优轴是实轴。所以本模型至少需要两种可区分的优先选择，上述比较位在单帧中即达到下界。把载荷整体乘二会开放另外 32 个门，因此整除模型要同时指定射线与整数寄存器的归一方式。

<a id="mirror-arc-octant-priority-bit-angular-precision-detail"></a>

**输出只有一位优先选择，读出这一位需要多少角精度？** `MODEL / ARGUED` 取 $p\ge q\ge1$，在固定实轴与 $\mathbf i$ 轴上测量边方向 $g=(x,y)$ 的角度 $\phi$，然后把更靠近的轴送入标量端口。噪声模型允许任意不超过 $\eta$ 的角误差，且仪器只由报告的角度作比较。对一个给定地址，其到两种选择边界的角距离为
$$
d(p,q)=\arcsin\frac{|p^2-2pq-q^2|}{\sqrt2\,N}
\ \ge\ \arcsin\frac{1}{\sqrt2\,N}.
$$
这是因为 $\sin|\phi-\pi/4|=|x-y|/\sqrt2$。$\eta<d(p,q)$ 时最优轴可稳健判定；误差达到 $d$ 时允许刚好报告平局。[Pell 等号地址](#mirror-arc-octant-hurwitz-pell-envelope-detail)交替位于边界两侧，因此任意固定正精度都能在足够深处容纳两个严格最优轴相反的地址。若已知 $N\le X$，则 $\eta<\arcsin(1/(\sqrt2 X))$ 对所有这些地址都够用。

此量级对于只凭角报告、要求每个地址严格判对的仪器也是必要的。取连续的两条 Pell 等号射线，其范数之比趋于 $(1+\sqrt2)^2$，二者隔着边界，角间距为各自 $d$ 之和。对较大的范数 $N\le X$ 取不超过 $X$ 的最后一项，两个范数均与 $X$ 同阶。于是用 $O(1/X)$ 的角误差就能把两个报告合到同一点。若均匀角度量化的分辨率按 $2^{-b}$ 计，并用相应的最坏角误差检验，所需精度为 $b=\log_2 X+O(1)$ 位。最终控制输出始终只有二选一；保存有理坐标并做整数比较则使用另一种输入模型。

## 一次与两次正交的有向旋量读数

<a id="mirror-arc-octant-one-two-cyclic-frame-orientation-detail"></a>

**同一原生门走一次与走两次，换观测角能对齐多少路径信息？** `MODEL / ARGUED` 取 §38.18 的等卦门 $C(h)=u h\bar u$，$u=(1+\mathbf i+\mathbf j+\mathbf k)/2$。在固定基上 $C$ 顺次把 $\mathbf i,\mathbf j,\mathbf k$ 循环置换，固定标量。对[根边输入](appendix-g-octant-gate-area.md#mirror-arc-octant-native-hurwitz-bright-floor) $g=x+y\mathbf i$，一次与两次分别到达 $x+y\mathbf j$ 和 $x+y\mathbf k$。两者的标量强度同为 $x^2$，共同坐标系内的欧氏内积为 $x^2$，故射影重叠（欧氏内积的平方）为 $x^4$。例如 $(x,y)=(3/5,4/5)$ 给出 $81/625$。若外钟为单门分配一拍、为两门各分配半拍，则外部经过时间相等。这一时间表需单独给定。[《量子几何》§38.18.3 双侧门原定义](https://github.com/the-omega-institute/trureturing-books/blob/e0fa824cf815d4315a0159c20b2ba1c3524b0fe2/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#L247)

允许保持定向的有理正交标尺 $T$ 固定实轴与 $\mathbf i$，并把 $\mathbf j\mapsto\mathbf k,\ \mathbf k\mapsto-\mathbf j$，便能在整条根边上满足 $Tg=g$ 和 $T(Cg)=C^2g$。加入下一次拼接时，$T(C^2g)=x-y\mathbf j$，而 $(C^2)^2Tg=x+y\mathbf j$。对上面的有理输入，这两个端点的射影方向也不同。原生双侧门的任何字若逐点固定实轴与 $\mathbf i$，则它由一个与 $\mathbf i$ 交换的 Hurwitz 单位作共轭，只有 $\pm1,\pm\mathbf i$ 可选。这些操作都把 $\mathbf j$ 保持在同一直线上，达不到 $T$ 的单次端点校准。

若要求同一线性正交标尺 $J$ 逐点固定输入面，即 $J(1)=1$ 且 $J(\mathbf i)=\mathbf i$，并对任意拼接满足 $JC=C^2J$，取实基逐项计算迫使 $J\mathbf j=\mathbf k,\ J\mathbf k=\mathbf j$。这个交换保持范数，行列式为 $-1$，并且确实对任意拼接成立。因此允许观测标尺翻转定向与否，给出了可检验的差别。同一标量切片、同一外部计时、单个端点的重新校准、对全部路径字的统一校准在这个模型中各有明确条件。

<a id="mirror-arc-octant-one-two-signed-spinor-witness-detail"></a>

**把翻向标尺带到旋量层后，一次门与两次门的符号还相同吗？** `MODEL / ARGUED` 沿用[固定输入面、交换 $\mathbf j,\mathbf k$ 的标尺](#mirror-arc-octant-one-two-cyclic-frame-orientation-detail) $J$ 和基本旋子 $u=(1+\mathbf i+\mathbf j+\mathbf k)/2$。在三维虚部上，$J$ 与 $-J$ 对旋转群给出相同的共轭作用。后者是绕 $\mathbf j-\mathbf k$ 轴的半转，可用有理四元数 $n=\mathbf j-\mathbf k$ 实现 $S(h)=nhn^{-1}$，其中 $n^{-1}=(-\mathbf j+\mathbf k)/2$。这里的 $S$ 给旋转标尺间的变换提供了保持单位元的旋量表示。

$S$ 把虚向量 $\mathbf i+\mathbf j+\mathbf k$ 变为其负，因而 $S(u)=\bar u$。由直接相乘可得 $u^3=-1,\ u^6=1$。若每步固定用同一带符号旋子 $u$ 实现 $C$，则对任意 $m\ge0$， $S(u^m)=u^{-m}=(-1)^m\,u^{2m}$。

旋转端点的比较对所有 $m$ 都通过；带符号路径在奇数次拼接时相差负号。最短的共同投影闭环取 $m=3$，两路带符号端点为 $-1,+1$。这给 §30.8 的旋量闭环讨论一对具体的有理旋子字。

普通的重叠平方会消去这个符号。若另设一个相位锁定、已知为单位元的等幅参考臂，并规定亮端口为 $\|(1+h)/2\|^2=(1+\Re h)/2$，则 $m=1$ 时两路读数为 $3/4,1/4$，$m=3$ 时为 $0,1$。此读数要求保留相对符号与参考臂。若只观测共轭作用或射影方向，则两路已在 $J$ 标定下对齐。

## 从钟读数恢复绕数与旋量符号

<a id="mirror-arc-octant-three-clock-spectral-signs"></a>

**配对零点留下钟差的余弦后，恢复先后顺序最少要读几次正弦？** `MODEL / ARGUED` 取[三轴轮换比钟](appendix-g-octant-gate-area.md#mirror-arc-octant-chair-orbit-clock-offsets)中的一条三点轨道。设三处实值钟的均值 $m$ 已经独立校准。固定一个正零点高度 $\gamma$，每条边的钟差都满足 $|\Delta t|<\pi/\gamma$。读出三个带地址的 $\cos(\gamma(t_j-t_i))$ 后，取反余弦除以 $\gamma$ 就得到三个无向距离 $d_{ij}=|t_j-t_i|$。令 $D_{ij}=d_{ij}^2$，$H=I-\mathbf1\mathbf1^\mathsf T/3$，$x=t-m\mathbf1$。展开 $D_{ij}=x_i^2+x_j^2-2x_ix_j$ 得 $-HDH/2=xx^\mathsf T$。对一条非常值轨道，余弦读数恰好留下 $m\mathbf1+x$ 与 $m\mathbf1-x$ 两组可能的读数。即使补录每个正零点的全部余弦，这两组仍给出相同数据。

选取 $d_{ij}$ 最大的一条边，按预定端点顺序读一次 $\sin(\gamma(t_j-t_i))$。在上述区间内该正弦与钟差同号，两组候选给出相反的非零符号。若所有距离为零，三个钟已经由均值确定。于是有 $K$ 条非常值轨道且各轨道均值已知时，允许看过余弦再指定地址的仪器，在最坏情形恰需 $K$ 次单边符号。每条未查询轨道都能独立反射，给出下界。

若正弦读数的地址必须在测量前固定，要覆盖任意钟场，每条三点轨道就需预留两条不同的边。若该轨道只预留一条边，令它的两端都读 $m-a$、第三点读 $m+2a$，取 $0<3\gamma a<\pi$。反射前后预留边的正弦同为零，全部余弦也相同。任意两条预留边连接三个点，其余弦和正弦符号可恢复两条有向钟差，加上均值即可恢复三个钟。对一帧球面和 Chair44，这给出最坏情形自选地址分别 21、20 次，预定地址分别 42、40 次。这里假定各轨道均值已知，计数只涉及有向相位读数。

<a id="mirror-arc-octant-triplet-clock-wrap-gap"></a>

**比较一条直达边与两段接续边，三个余弦能否检出一次整周回绕？** `MODEL / ARGUED` 在[三点轨道的零点相位实验](#mirror-arc-octant-three-clock-spectral-signs)中，先允许三个钟相位只在圆上给出。沿三角形的三个有向短边取主辐角，令 $d_1,d_2,d_3$ 为三个角的绝对值，均小于 $\pi$。这些数可由三个边余弦取主反余弦读出。相位在圆上闭合，故有向主辐角之和是 $2\pi n$，其中 $n\in\{-1,0,1\}$。记 $L=\max_i d_i$，$T$ 为其余两数之和。若 $n=0$，正负角互抵，$T=L$，包括全零的情形。若 $|n|=1$，三角必须同号，故 $T=2\pi-L$。相应地，$T<\pi$ 表示实值钟差按短边可加，$T>\pi$ 表示短边接续积累了一次整周。每条边取反号会保留余弦并将 $n$ 变号。举例来说，三个角长都为 $2\pi/3$ 时，每条边的余弦都是 $-1/2$，有向主辐角绕行一周后回到初始相位。

若仪器已知每条边都有裕量 $d_i\le\pi-\delta$，其中 $0<\delta\le\pi/3$，则零绕数的 $T\le\pi-\delta$，一次回绕的 $T\ge\pi+\delta$。给每个角长加入绝对值至多 $\epsilon$ 的误差后，取三个实测值中最小两项之和。这个量是三个两两和的最小值，各分量误差至多 $\epsilon$ 时它的变化至多 $2\epsilon$，即使误差改变了大小次序也成立。只要 $\epsilon<\delta/2$，以 $\pi$ 为分界即可判对。

误差半径 $\delta/2$ 可精确达到。分别取三边角长 $(\pi-\delta,(\pi-\delta)/2,(\pi-\delta)/2)$ 与 $(\pi-\delta,(\pi+\delta)/2,(\pi+\delta)/2)$。两组由相应的带符号边依次拼接即可在圆上实现。前一组三边的带符号和为零，后一组同向之和为 $2\pi$，两组都满足裕量条件。逐项取中点给出同一份可观测记录，其对各组的最大误差都是 $\delta/2$。因而在这个误差半径上，任何只读三项角长的规则都可能把两种情形混淆。这里的误差以弧度计，作用在取反余弦之后。

<a id="mirror-arc-octant-three-clock-raw-cosine-gap"></a>

**如果误差加在探测器的原始余弦读数上，多大误差会掩盖一次整周回绕？** `MODEL / ARGUED` 沿用[三条短边的绕数实验](#mirror-arc-octant-triplet-clock-wrap-gap)。每条相位边长至多为 $\pi-\delta$，其中 $0<\delta\le\pi/3$。对三个有地址的余弦分别加入绝对值至多 $\eta$ 的实数误差。在最大分量距离下，零绕数与一次回绕的真实余弦记录之间的最短距离为 $D=\cos\delta-\cos(2\delta)$。每边的误差严格小于 $D/2$ 时，可以保证判对。到达 $D/2$ 时，两个不同绕数可以给出相同读数。

将零绕数的角长排为 $a\le b\le c$，一次回绕的排为 $A\le B\le C$。排序不会增大两个余弦三元组的最大分量距离，因此对排序后数组成立的下界也适用于任何原标签配对。两种角长分别满足 $a+b=c\le\pi-\delta$ 以及 $A+B=2\pi-C\ge\pi+\delta$。于是 $A-a$ 和 $B-b$ 至少一项大于或等于 $\delta$。一次回绕的每个角长 $x$ 均落在 $[2\delta,\pi-\delta]$，因为其余两角之和至多为 $2(\pi-\delta)$。对应项的余弦差至少为
$$
\cos(x-\delta)-\cos x
=2\sin(\delta/2)\sin(x-\delta/2)
\ \ge\ 2\sin(\delta/2)\sin(3\delta/2)=D.
$$
取零绕数组 $(\delta,\pi-2\delta,\pi-\delta)$，一次回绕组 $(2\delta,\pi-\delta,\pi-\delta)$。两组都可由短边在圆上拼接得到。前两个对应余弦的差都恰为 $D$，第三个相同。两份余弦记录逐项取中点，实现半距离处的混淆。

可直接用仪器误差上界判别。将三个实测余弦各加 $\eta$，截入 $[-1,1]$ 后取反余弦，得到每条真实角长的下界。若两个最小下界之和超过 $\pi-\delta$，判为一次回绕。零绕数样本的这项和至多为 $\pi-\delta$。若 $2\eta<D$，一次回绕样本的每个角长下界都严格大于其真值减 $\delta$，故两项之和严格超过 $\pi-\delta$。例如 $\delta=\pi/6$ 时，原始余弦的临界误差为 $(\sqrt3-1)/4$。窄裕量下 $D/2=3\delta^2/4+O(\delta^4)$，同一实验用角度记录时的临界误差则是 $\delta/2$。误差施加在哪个测量量上会改变可辨尺度。

<a id="mirror-arc-octant-lift-error-checkpoints"></a>

**同一空间旋转闭合后，要以多高的精度保存每条边的旋量，才能读出一次绕行？** `MODEL / ARGUED` 将[三个主相位边](#mirror-arc-octant-triplet-clock-wrap-gap)作为绕同一轴 $I$ 的转角，$I^2=-1$。从恒等元沿短边连续提升，转过 $\alpha$ 的单位四元数为 $q(\alpha)=\cos(\alpha/2)+I\sin(\alpha/2)$。若有向主转角之和为 $2\pi n$，则乘积是中心符号 $(-1)^n$。两段提升的乘积与直达短边提升相差的正是这一符号。对空间向量作四元数共轭时两符号给出同一旋转，保留有符号旋量的仪器能读出差别。这里选用共同的连续旋量坐标，并将谱相位解释为绕固定轴的空间转角。 [§30.8 的旋量闭环](https://github.com/the-omega-institute/trureturing-books/blob/971209d083bfbacec979abf4887688076eaea8d2/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) · [§38.18 的双侧旋子](https://github.com/the-omega-institute/trureturing-books/blob/971209d083bfbacec979abf4887688076eaea8d2/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

现允许各边绕不同轴。设 $k\ge3$ 条有序提升的乘积已知为 $+1$ 或 $-1$，仪器对每条边记录一个单位四元数，误差按单位三球上的弧距 $d(p,q)=\arccos\operatorname{Re}(\bar p q)$ 计。该弧距在左右乘同一个单位四元数时均保持。逐项替换因子并用三角不等式，乘积误差至多为各边误差之和，即使因子互不交换也成立。若每边误差严格小于 $\pi/(2k)$，实测乘积落在真实中心符号的开半球内，取其实部的正负号即可恢复真实符号。

临界值可在同轴子群内达到。第一组把每条边都取为 $1$，第二组把每条边都取为 $\exp(I\pi/k)$，两组乘积为 $+1,-1$。第二组对应的空间转角均为 $2\pi/k<\pi$。若仪器对每条边都返回 $\exp(I\pi/(2k))$，两组均符合每边 $\pi/(2k)$ 的误差上界，任何判别器都可能误判。三边的临界误差因此为旋量弧距 $\pi/6$。若 $r$ 帧中每三条边的空间旋转都独立闭合，逐帧恢复中心符号再相乘，在任意帧数仍只需每边误差严格小于 $\pi/6$。若只知道全部 $3r$ 条边的空间旋转最终闭合，对该较大模型类的统一保证则要求每边误差小于 $\pi/(6r)$。

## 黎曼零点上的绕数与素数钟

<a id="mirror-arc-octant-zero-winding-prime-clock-density"></a>

**在正黎曼零点上逐个比钟，复用同一素数步长会改变整周回绕的频率吗？** `MODEL / ARGUED` 依次使用三个钟位置 $0,a,a+b$，在每个正零点纵坐标 $\gamma$ 记录三条主相位边 $u=\operatorname{Arg}e^{i\gamma a}$、$v=\operatorname{Arg}e^{i\gamma b}$ 与 $\operatorname{Arg}e^{-i\gamma(a+b)}$。每条边长都不超过 $L=\pi-\delta$ 时纳入[短边绕数实验](#mirror-arc-octant-triplet-clock-wrap-gap)，其中 $0<\delta\le\pi/3$。下述密度均以全部正零点为分母，按重数及高度计数。

书中冻结的经典 RH 给出 $\rho=1/2+i\gamma$。对固定的非零整数组合 $\lambda$，取 $X=e^{|\lambda|}>1$，兰道显式公式给出 $\sum_{0<\gamma\le H}X^\rho=O_X(H)$，包括 $X$ 为素数幂时的线性主项。除以 $\sqrt X$ 并在需要时取共轭，得到 $\sum e^{i\lambda\gamma}=O_\lambda(H)$。零点计数满足 $N(H)\sim H\log H/(2\pi)$，故每个非平凡字符的平均趋于零。若 $a=b=\log2$，相位沿对角圆均匀分布。若 $a=\log2,b=\log3$，唯一分解保证 $ka+\ell b\ne0$ 对每个非零整数对成立，Weyl 判据给出整张二维环面上的均匀分布。以下区域的边界测度均为零。 [本书引用的 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [兰道公式及其素数幂项](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf)

当两步相同，$u=v$，通过裕量检查且绕数为零的条件为 $|u|\le L/2$。通过检查且绕行一周的条件为 $(\pi+\delta)/2\le |u|\le L$。两类在全部零点中的极限频率分别为 $L/(2\pi)$ 和 $(\pi-3\delta)/(2\pi)$。当两步取 $\log2,\log3$，平面上通过检查且绕数为零的区域为 $|u|,|v|,|u+v|\le L$，面积 $3L^2$。一次回绕对应 $[-L,L]^2$ 内 $|u+v|\ge\pi+\delta$ 的两块角三角形，每块直角边长为 $\pi-3\delta$。除以环面面积 $4\pi^2$，得到极限频率 $3L^2/(4\pi^2)$ 和 $(\pi-3\delta)^2/(4\pi^2)$。

取 $\delta=\pi/6$，两步都取 $\log2$ 时一次回绕的极限频率为 $1/4$，改取 $\log2,\log3$ 后为 $1/16$。在 Odlyzko 表的前十万个正零点上，按“零绕数、一次回绕、超出裕量”的顺序，实际计数分别为 $(37997,26501,35502)$ 与 $(48181,7086,44733)$。可将 $\gamma a,\gamma b,-\gamma(a+b)$ 各自折回主区间，先检查 $5\pi/6$ 门限，再将通过的三个角相加除以 $2\pi$ 并取绝对值。表中最近的一条边距离门限超过 $1.3\times10^{-6}$ 弧度，大于表列纵坐标误差乘以最大频率 $\log6$。这个实验比较同一零点取样下两种观察时刻的算术关系。 [零点表及精度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="mirror-arc-octant-zero-winding-fejer-prime-bias"></a>

**把探测窗平滑后，哪两个素数决定绕行读数的首项偏差？** `MODEL / ARGUED` 取[双素数绕行实验](#mirror-arc-octant-zero-winding-prime-clock-density)的 $(a,b)=(\log2,\log3)$ 与 $\delta=\pi/6$。在两个相位增量上独立加入圆周扰动，每项相对归一化圆周测度的密度为 $1+\cos t$。用扰动后的两步重算第三条闭合边。令 $P(u,v)$ 为通过裕量并绕行一周的概率。这里的卷积使用非负且积分为一的一阶 Fejér 核，保留的正负频率只有 $0,\pm1$，其中 $\pm1$ 的乘子均为 $1/2$。环面均值保持为 $1/16$。

令 $L=5\pi/6,h=\pi/2$。正向回绕三角形可以写为 $u=L-x,v=L-y$，其中 $x,y\ge0,\ x+y\le h$。负向三角形是其关于原点的反射。对两三角形上的轴向、同向对角和反向对角余弦积分，分别得到系数
$$
c_{10}=c_{01}=c_{11}=c=\frac{\pi/4-(\sqrt3+1)/2}{2\pi^2},
\qquad c_{1,-1}=d=\frac{1}{2\pi^2}.
$$
例如计算 $c_{10}$ 时，取 $\int_{2\delta}^L(u-2\delta)\cos u\,du/(2\pi^2)$。另外两项取 $\int_0^h s\cos(2L-s)\,ds/(2\pi^2)$ 及 $\int_0^h\sin s\,ds/(2\pi^2)$。乘上 Fejér 权重并配对正负频率后，
$$
P(u,v)=1/16+c(\cos u+\cos v)+(c/2)\cos(u+v)+(d/2)\cos(u-v).
$$

设 $E(H)=\sum_{0<\gamma\le H}(P(\gamma a,\gamma b)-1/16)$，按重数计。在本书采用的经典 RH 下，对每个固定 $X>1$，兰道公式给出的 $\sum\cos(\gamma\log X)$ 为 $-H\Lambda(X)/(2\pi\sqrt X)+O_X(\log H)$，其中 $\Lambda(X)$ 仅在整数素数幂上非零。这里四个基数为 $2,3,6,3/2$。后两项没有线性主项，故
$$
\frac{2\pi E(H)}H=-c\left(\frac{\log2}{\sqrt2}+\frac{\log3}{\sqrt3}\right)+O\!\left(\frac{\log H}{H}\right).
$$
右边常数约 $0.03307452$，为正。用前一实验的同一零点表，将截止高度分别取为第 10000 和第 100000 个纵坐标，直接代入四个余弦得到 $2\pi E(H)/H$ 约 $0.03308021$ 和 $0.03305788$，平滑读数的样本均值约 $0.06770053$ 和 $0.06644183$。这个首项针对上述非负核，与硬门限计数使用的观测量不同。 [兰道显式公式](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf) · [零点表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="mirror-arc-octant-growing-winding-window"></a>

**能否随零点高度不断收窄探测窗，同时保留可计算的素数偏差？** `MODEL / ARGUED` 对[双素数绕行窗](#mirror-arc-octant-zero-winding-fejer-prime-bias)在两个相位坐标上分别作 $K$ 阶 Fejér 卷积。记所得概率为 $P_K$，其平均仍为 $1/16$。取 $L=5\pi/6,h=\pi/2$。由三角形垂直切片积分，硬窗在 $(k,0)$ 及 $(0,k)$ 上的傅里叶系数为
$$
c_k=\frac{h\sin(kL)/k+(\cos(kL)-\cos(k\pi/3))/k^2}{2\pi^2},\qquad k\ge1.
$$
令 $t_k=-2c_k[(\log2)2^{-k/2}+(\log3)3^{-k/2}]$。任一混合模态的基数取大于一的方向后仍同时含有两个素数的非零指数，因此它的素数幂主项为零。轴上模态的 Fejér 乘子为 $1-k/(K+1)$。故固定 $K$ 时，高度 $H$ 以下的中心化和乘以 $2\pi/H$ 后趋于 $B_K=\sum_{k=1}^K(1-k/(K+1))t_k$。由 $|c_k|\le(h/k+2/k^2)/(2\pi^2)$，令 $K$ 增大得到绝对收敛的 $B=\sum_{k\ge1}t_k\approx0.07569115$。例如 $B_2\approx0.05445503$，$B_8\approx0.06788261$。

高度和阶数可以同时增大。令 $Q=6^K$。每个非平凡模态的基数或其倒数可写成最简正分数 $X=A/J>1$，其中 $A,J\le Q$。它距任一异于自身的整数素数幂至少为 $1/J$，而 $1/\log X\le A/(A-J)\le Q$。Gonek 的一致显式公式将本书 RH 下单个余弦和去除主项后的误差控制为
$$
O\!\left(Q\log(2HQ)\log(3Q)\right).
$$
具体地，公式中的三个因子 $X$、$X/\langle X\rangle$ 和 $1/\log X$ 均至多为 $Q$，其中 $\langle X\rangle$ 是距最近的异于自身的素数幂的距离。转为余弦读数还要除以 $\sqrt X$。共有 $O(K^2)$ 个模态，每个平滑系数的绝对值至多为一。于是对任意固定 $0<\epsilon<1$，只要 $K=K(H)\to\infty$ 且 $K\le(1-\epsilon)\log H/\log6$，误差总和除以 $H$ 后趋于零，并有
$$
\frac{2\pi}{H}\sum_{0<\gamma\le H}\left[P_{K(H)}(\gamma\log2,\gamma\log3)-1/16\right]\ \longrightarrow\ B .
$$
这个极限适用于按上述速率收窄的正卷积核。若直接读取不连续的硬门限，还需要将边界附近零点造成的总差控制到 $o(H)$，普通等分布只给出相对于 $N(H)$ 的控制。 [Gonek 的一致公式，定理 1](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf)

<a id="mirror-arc-octant-fixed-total-clock-winding"></a>

**逐个零点保持相同的终点相位与总钟差，能否只靠中途切分改变回绕读数？** `MODEL / ARGUED` 固定起点 $0$、终点 $s=\log6$，比较内部读点 $s/2$ 与 $\log2$。每个正零点 $\gamma$ 在两条记录上的有向总钟差都等于 $s$，直达相位都等于 $e^{i\gamma s}$。两种切分在[绕行实验](#mirror-arc-octant-zero-winding-prime-clock-density)中分别取 $a=b=s/2$ 和 $(a,b)=(\log2,\log3)$。同一个 $5\pi/6$ 裕量下，闭合短边绕行一周的极限频率分别为 $1/4$ 和 $1/16$。Odlyzko 前十万个正零点上，等分的实际计数为 25014，按两个不同素数切分的计数为 7086。

沿等分对角线写 $t=\gamma s/2$。前节[一阶 Fejér 读数](#mirror-arc-octant-zero-winding-fejer-prime-bias)在此化为 $P(t,t)=1/16+d/2+2c\cos t+(c/2)\cos(2t)$。均值为 $1/16+1/(4\pi^2)$。两个非恒定项的基数是 $\sqrt6$ 与 $6$，其素数幂系数均为零。因此等分读数扣去自身均值后，对高度 $H$ 以下零点求和为 $O(\log H)$。按 $\log2,\log3$ 切分并扣去该读数自己的均值，则有前节的非零 $H$ 阶首项。前十万个零点上等分的平滑均值约 $0.08783024$。若两实验共用同一次双增量扰动，扰动后的总相位也逐次相同。

更一般地，以互素整数 $0<p<q$ 在 $ps/q$ 处切分同一总钟差。任一固定的双变量三角多项式限制到这条圆上，所有非恒定频率的基数都是 $6^{|j p+k(q-p)|/q}$。一个这样的基数若是整数素数幂，对等式两边取 $q$ 次幂，就会要求一个素数的幂等于同时含有 $2$、$3$ 的正整数，产生矛盾。故扣去圆周均值后，任何这种固定有限傅里叶读数都给出 $O_{p,q,P}(\log H)$ 的和。这里比较的是对同一总量进行中途观测时，相位路径是否闭合成整周及其算术偏差。 [零点表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)


<a id="mirror-arc-octant-zero-lift-berry-visibility"></a>

**同一条八分球贝里回路怎样区分几何相位与谱钟的绕行符号？** `MODEL / ARGUED` 使一臂由 $e_1$ 直达 $e_2$，另一臂经 $e_3$ 到达 $e_2$。在单位 Bloch 球上沿短大圆弧作 Hopf 水平输运，取直达臂前进、折线臂返回的定向。相对几何相位为 $e^{-i\Omega/2}$，其中根八分球的立体角为 $\Omega=\pi/2$。另设一个共同轴的谱钟寄存器，直达臂连续提升一条主相位边，折线臂依次提升两条主相位边。两臂使用同一正零点 $\gamma$ 和[相同总钟差](#mirror-arc-octant-fixed-total-clock-winding)。每条钟边提升半角，故两钟臂的相对因子为中心符号 $(-1)^{n_\gamma}$。规定干涉器相乘读取两个寄存器，补偿其余相位，单次的相对幅因此为 $(-1)^{n_\gamma}e^{-i\Omega/2}$。这是两个独立校准寄存器的仪器模型。 [八分球水平输运](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-octahedral-phase-readout)

各次试验以相等权重取高度截止以内的正零点。只保留钟相位三条边均通过 $5\pi/6$ 门限的试验，然后合并它们的端口计数。设通过且零绕数、通过且一次回绕的无条件频率为 $p_0,p_1$。扫描参考相位 $\chi$ 时，平衡端口的点击概率为 $[1+\operatorname{Re}(e^{i\chi}V)]/2$，其中
$$
V=e^{-i\Omega/2}\frac{p_0-p_1}{p_0+p_1}.
$$
总钟差为 $\log6$。在中点等分时，极限频率为 $5/12,1/4$，因而可见度为 $1/4$。在 $\log2$ 处分割时，极限频率为 $25/48,1/16$，可见度为 $11/14$。两种切分得到相同的条纹相位 $-\pi/4$。前十万个零点上，对应的可见度为 $16649/66677$ 和 $41095/55267$，分母只计通过门限的试验。若保存每次的绕数奇偶并依此给一臂补偿一个符号，每次的相对幅都变成 $e^{-i\Omega/2}$，理想可见度恢复到一。预测的条纹计数来自模型，有限样本中的绕数来自零点表。

<a id="mirror-arc-octant-fixed-clock-prime-resonances"></a>

**固定总钟差 $\log6$，哪些中途切分留下素数偏差，移动多少会使它变号？** `MODEL / ARGUED` 在[同端点的两步实验](#mirror-arc-octant-fixed-total-clock-winding)中令 $a=\log R,\ b=\log(6/R)$，其中 $1<R<6$。对一阶 Fejér 概率 $P$ 扣去该切分自己的零点极限均值，求高度 $H$ 以下的和 $E_R(H)$。交换两步给出相同读数。记 $c<0,d>0$ 为[绕行三角形的傅里叶系数](#mirror-arc-octant-zero-winding-fejer-prime-bias)。当 $R\ne\sqrt6$，四个余弦频率均非零，均值为 $1/16$。其基数取大于一的方向后分别为 $R,6/R,6$ 和 $D=\max(R^2/6,6/R^2)$。除了恒定的 $6$，这些数都在 $(1,6)$，其中仅 $2,3,4,5$ 携带素数幂权。

因此交换两步视为同一切分时，恰有七种切分使 $2\pi E_R(H)/H$ 的极限非零。三种正极限来自无序对 $\{R,6/R\}=\{2,3\},\{4,3/2\},\{5,6/5\}$，轴向系数为 $c$。四种负极限分别满足 $D\in\{2,3,4,5\}$，每种对应无序对 $\{\sqrt{6D},\sqrt{6/D}\}$，系数为 $d/2$。四组都有无理数端点基数，故与前三组不同。在等分点，差频为零，其常数已计入均值。其余切分的中心化和均为 $O_R(\log H)$。

固定 $x\in\mathbb R$，将第一步改为 $a_H=\log2+x/H$，第二步相应取 $\log6-a_H$。记 $C=-c[(\log2)/\sqrt2+(\log3)/\sqrt3]$。以 $1/16$ 居中的和满足
$$
\frac{2\pi}{H}\sum_{0<\gamma\le H}(P(\gamma a_H,\gamma(\log6-a_H))-1/16)
=C\,\frac{\sin x}{x}+O_x(\log H/H),
$$
在 $x=0$ 取连续值。对任一固定非零基频 $\lambda$，兰道公式给出复相位和 $S_\lambda(u)=A_\lambda u+O_\lambda(\log(2+u))$，主系数为实数。以 $e^{iyu/H}$ 分部求和，除以 $H$ 后主项为 $A_\lambda\int_0^1 e^{iyt}dt$，余项为 $O_{\lambda,y}(\log H/H)$。两个轴向素数分别取 $y=x,-x$，实部的因子相同。总频与差频在原切分处均无素数幂主项。故当 $x=\pi$ 时偏差首项消失，在 $x=3\pi/2$ 处变为负值。用前十万个零点复算，$x=0,\pi,3\pi/2$ 的归一化读数约为 $0.03305788,-0.00000915,-0.00701539$。此处变号的是扣去均值后的偏差，卷积所得的概率始终非负。 [零点表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

## 带符号旋量的替换计数与素数钟

<a id="mirror-arc-octant-spectre-chair-signed-leaf-count"></a>

**在 §30.9 的两种层级上，叶胞的拼接数能否保留旋量负号？** `MODEL / ARGUED` 给叶胞赋予同轴的基本旋子字，然后顺序拼接整层所有叶胞。由[一次与两次门的符号比较](appendix-g-octant-gate-area.md#mirror-arc-octant-one-two-signed-spinor-witness)，若总共计 $m$ 个基本步，两路标定后的差异是中心符号 $(-1)^m$，带符号的总旋子由 $m\bmod6$ 决定。这是一种额外给定的观察读数。

在 §30.9 的 Spectre 二类替换中，以列向量 $(s_r,b_r)$ 记录 $S$ 与双砖 Mystic 复合元的数目，按 $\left(\begin{smallmatrix}7&6\\1&1\end{smallmatrix}\right)$ 更新。每个 $S$ 计一步，每个 Mystic 计两步，故 $m_r=s_r+2b_r$。替换矩阵模六等于 $\left(\begin{smallmatrix}1&0\\1&1\end{smallmatrix}\right)$，其 $r$ 次幂的左下项为 $r\bmod6$。从一个 $S$ 根出发，$m_r\equiv1+2r\pmod6$，旋子依次取 $u,u^3,u^5$，每级都有负号差异。从一个 Mystic 根出发，$m_r\equiv2\pmod6$，两路带符号端点每级都一致。对 §30.9 的八子椅载体，若每个叶椅计一步，$m_r=8^r$。当 $r\ge1$，其模六值按 $2,4$ 交替，带符号的两路也一致。

这里使用的是替换计数和特定的同轴步数赋值；居中子椅的实际朝向、界面接触以及平铺的空间非周期性需要保留其他数据。特别地，带符号读数有周期只能说明这个有限观测忘掉了一部分层级信息。

<a id="mirror-arc-octant-cyclic-spin-prime-landau"></a>

**黎曼零点上的素数钟怎样读出一次门与两次门的带符号差别？** `MODEL / ARGUED` 在[旋量符号见证](appendix-g-octant-gate-area.md#mirror-arc-octant-one-two-signed-spinor-witness)的参考臂设定中，给信号臂加一个外部复相位 $e^{im\gamma\log P}$，$P$ 为固定素数，$\gamma$ 为黎曼零点的正纵坐标。这里将实四维振幅复化，参考臂在实标量坐标。对实单位四元数 $h$，此时归一化亮强度为 $(1+\Re(h)\cos(m\gamma\log P))/2$。定义 $D_m$ 为 $S(u^m)$ 的亮度减去 $u^{2m}$ 的亮度，$\overline D_m(Y)$ 为 $0<\gamma\le Y$ 上按重数等权的平均。则
$$
D_1(\gamma)=\tfrac12\cos(\gamma\log P),\qquad
D_3(\gamma)=-\cos(3\gamma\log P),\qquad
\frac{\overline D_3(Y)}{\overline D_1(Y)}\longrightarrow-\frac2P .
$$
前两式只用四元数实部与固定的相位表。调用书中[冻结的经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)与兰道显式公式，对固定 $X=P^m$ 有 $\sum_{0<\gamma\le Y}\cos(\gamma\log X)=-Y\log(P)/(2\pi\sqrt{P^m})+o_P(Y)$，这里 $m=1,3$。两个平均共用的计数 $N(Y)$ 消去，便得比值。若把素数钟换为底 $6$，底与三次幂均无 von Mangoldt 项，两路按高度 $Y$ 归一的和均趋零。

用前十万个已列出的正纵坐标重算，$P=2$ 时两路平均约为 $-0.02920885,+0.02922620$，比值 $-1.00059$。$P=5$ 时分别为 $-0.04290343,+0.01716039$，比值 $-0.39998$。零点表误差至多 $3\cdot10^{-9}$，每个余弦项的改变量至多 $m\log(P)$ 乘该误差。该比较需要固定的相干参考、素数钟与明确的观测权重。[零点表及其精度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

## 带标号旋量的手性与替换树的标记

<a id="mirror-arc-octant-four-quaternion-loop-reconstruction"></a>

**把四条独立闭环的记忆升为旋量后，要拼接几条路径才能识别手性？** `MODEL / ARGUED` 在[六顶点历史图](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-free-four-spinor-loop)选一棵树，把各基本闭环都接回同一基点。给四条有向生成环赋单位四元数 $q_j=s_j+v_j$，其中 $v_j\in\mathbb R^3$。该附加记忆按行进次序右乘，用归一化旋量迹 $\mathrm{Re}\,q$ 读数。树边归一后，基点参考的变换对四个 $q_j$ 同时共轭。四个单环读数给出 $s_j$，六个双环读数给出 $v_j\cdot v_k=s_js_k-\mathrm{Re}(q_jq_k)$；对角项为 $1-s_j^2$。所得格拉姆矩阵把所有 $v_j$ 确定到同一个正交变换。

若秩至多为二，可在像空间的正交补中再施一次反射，把任一反向等距延拓为同样作用于这四向量的正向旋转。若秩为三，选格拉姆子式非零的三项 $i,j,k$，补测一次有序三重拼接。下式决定有向体积的符号：
$$
\mathrm{Re}(q_iq_jq_k)=s_is_js_k-s_i v_j\cdot v_k-s_jv_i\cdot v_k-s_kv_i\cdot v_j-\det(v_i,v_j,v_k).
$$
单位四元数的共轭作用给出全部三维正向旋转，因此至多十一次迹读数便确定带标签输运的共同共轭类。取两组 Hurwitz 单位 $(i,j,k,1)$ 与 $(i,j,-k,1)$，所有单环与双环实迹逐项相同，按前三环顺序拼接却分别得到 $-1$ 与 $+1$。合环后的旋量符号可由单个实数端口观测；原生门的端点动作仍由原模型定义。

<a id="mirror-arc-octant-width-and-spectre-period"></a>

**在六比特计数窗中，§30.9 的 Spectre 读数最小周期是多少，Chair44 从第几代起恒为零？** `MODEL / ARGUED` 用[有符号叶计数](#mirror-arc-octant-spectre-chair-signed-leaf-count)的步数赋值，从一枚 $S$ 开始。令 $A=\left(\begin{smallmatrix}7&6\\1&1\end{smallmatrix}\right)$，初始列 $e=(1,0)^t$。在第 $r$ 代存入一个 $b$ 位无符号计数器的是 整数步数 $a_r=(1,2)A^re$ 的余数 $m_r=a_r\bmod2^b$。Chair44 的每枚叶计一步，等宽窗口记录 $8^r\bmod 2^b$。后者从第 $\lceil b/3\rceil$ 代起恒为零。前者从第零代开始就是周期序列，最小周期为
$$
p_b=\begin{cases}1,&b=1,\\4,&2\le b\le4,\\2^{b-2},&b\ge5.\end{cases}
$$

因 $A^2=8A-I$，有 $A^4-I=16A(4A-I)$，商模二同余于 $A$，且 $A$ 模二可逆。平方迭代给 $A^{4\cdot2^k}=I+2^{4+k}U_k$，其中 $U_k\equiv A\bmod2$。事实上若 $I+2^sU$ 平方，除去 $I$ 再除以 $2^{s+1}$ 得 $U+2^{s-1}U^2$。而 $(1,2)U_k e$ 是奇数，故上述各步在标量读数中也恰好只增加一个二进位精度。模二有 $m_r\equiv1$。在模四时，整数 $a_2=71$ 存为 $m_2=3$，与 $m_0=1$ 不同，模八和模十六也因此排除二步返回。给出的候选周期均是二的幂，最小周期必须整除候选周期；在候选周期的一半处与初值不符就排除了所有真因子。对更大位宽，这个不符正由上面的精确二进位阶给出。据此在一个六比特窗中 Spectre 读数每十六代完整重复，Chair44 读数从第二代起为零。这里测量的是指定叶计数器的复归；六比特寄存器逐一增量会由 $63$ 回到 $0$。逐代读取时 Spectre 从第十五代的 $63$ 变到第十六代的 $1$，Chair44 则从 $1,8,0$ 起步，之后保持零。两者仅在第零代读数相同。空间拼贴的平移周期须从几何放置另行判定。

## 替换历史与五进制记忆

<a id="mirror-arc-octant-spectre-two-readout-prime-order"></a>

**同样的单端口连续读两代，什么时候能复原 §30.9 的两种叶计数？** `MODEL / ARGUED` 对[叶计数步数](#mirror-arc-octant-spectre-chair-signed-leaf-count)写 $A=\left(\begin{smallmatrix}7&6\\1&1\end{smallmatrix}\right)$，$v_0=e=(1,0)^t$，$v_r=A^re$，$w=(1,2)$，$m_r=wv_r$。向量 $v_r$ 依次记录单片 Spectre 数和双片 Mystic 复合叶数。观察者获得在所选模数下的相邻两代余数 $(m_r,m_{r+1})$，这对读数正好是观察矩阵 $O=\left(\begin{smallmatrix}1&2\\9&8\end{smallmatrix}\right)$ 作用于 $v_r$。它的行列式是 $-10$，所以在模数与十互素时，可从两代读数唯一复原完整状态。$e,Ae$ 也是行列式为一的整基，故 $A^te=e$ 已蕴含 $A^t=I$。在这些模数上，从一片 $S$ 出发的标量序列最小周期等于矩阵 $A$ 的阶。

对素数 $p\nmid30$，$A$ 的不同特征值为 $\alpha=4+\sqrt{15}$ 与其逆。若 $15$ 在 $\mathbb F_p$ 中为平方，周期就是 $\alpha$ 在 $\mathbb F_p^\times$ 的阶，整除 $p-1$。否则 Frobenius 将 $\sqrt{15}$ 送到其负数，$\alpha^p=\alpha^{-1}$。在分裂域对角化可知，模 $p$ 叶数及标量余数序列的最小周期都恰等于 $\alpha$ 的阶。在不分裂情形它落入二次扩域乘法群的范数一子群，故周期整除 $p+1$。例如模 $7$ 时两根为 $3,5$，阶均为六；模 $13$ 时特征多项式不可约，有 $A^3=\left(\begin{smallmatrix}4&1\\11&3\end{smallmatrix}\right)$ 和 $A^4=\left(\begin{smallmatrix}3&12\\2&4\end{smallmatrix}\right)\bmod13$。两者乘积为 $I$，而 $A\ne I\bmod13$，故周期七。观察矩阵的例外确实可见：模 $5$ 时 $wA=-w$，标量仅有周期二；$A=-I+N$，其中 $N^2=0$ 且 $Ne\ne0$，完整状态的周期为十。这里的素数决定观察者可以保留多少级替换记忆。

<a id="mirror-arc-octant-spectre-five-memory-defect"></a>

**提高五进计数精度能填补单端口丢掉的那一层替换记忆吗？** `MODEL / ARGUED` 在[两代叶计数模型](#mirror-arc-octant-spectre-two-readout-prime-order)中，取模数 $5^b$，$b\ge1$。完整列状态 $A^re$ 的最小周期为 $2\cdot5^b$，单端口序列 $wA^re$ 的最小周期为 $2\cdot5^{b-1}$。因此在一整个状态轨道内，即使记住从某一代起的全部标量读数，仍有五个完整态对应同一列后续观测。

直接乘方给出模 $125$ 的证书
$$
A^{10}\equiv\begin{pmatrix}71&15\\65&56\end{pmatrix},\qquad
w(A^{10}-I)\equiv(75,0)\pmod {125}.
$$
令 $D_k=A^{10\cdot5^k}-I$。起点的列 $D_0e$ 中最小五进位阶为一，行 $wD_0$ 的最小位阶为二，且归一后第一项模五非零。因 $D_0$ 每项被五整除，二项展开给出 $D_{k+1}=5D_k V_k$，其中 $V_k\equiv I\bmod5$ 且与 $D_k$ 交换。因此 $D_ke$ 的最小位阶为 $1+k$，$wD_ke$ 的位阶为 $2+k$，整行 $wD_k$ 都被 $5^{2+k}$ 整除。模五的完整态周期为十，标量周期为二，而 $w(A^2-I)e=70$ 排除模 $25$ 时的二步返回。此后每提升一位，给出的周期乘五即可令所有代的读数回归；上述位阶同时排除了前一级周期。模 $25$ 时已经可见完整态五十代返回、单端口十代返回。

<a id="mirror-arc-octant-one-missing-quinary-digit"></a>

**跨帧时额外保留哪一位，才能恢复五个读数完全相同的完整态？** `MODEL / ARGUED` 在[五进观察窗](#mirror-arc-octant-spectre-five-memory-defect)中，令 $q=5^b$，状态为 $(s,c)$，其中 $c$ 是 Mystic 复合叶计数。相邻两代读数 $u=s+2c,\ v=9s+8c\bmod q$ 满足 $9u-v=10c\bmod q$。因而两读数共同的核恰为
$$
(\Delta s,\Delta c)=(-2,1)\,k5^{b-1}\pmod q,\qquad 0\le k<5 .
$$
用 $A^2=8A-I$ 可知此后所有标量读数都由最初两个读数递推确定。核中五种状态差由此对任意长的单端口记忆都不可见。

取 $c$ 的标准代表 $0\le c<q$。当 $b\ge2$ 时，从 $(9u-v)/5$ 乘二的模 $5^{b-1}$ 逆元，可读出 $c$ 的低 $b-1$ 位；替换 $u,v$ 的整数代表只会改变 $5^{b-1}$ 的整倍数。若跨帧时再保留最高位 $\lfloor c/5^{b-1}\rfloor$，便可复原 $c$ 与 $s=u-2c\bmod q$。$b=1$ 时该额外数字就是 $c$ 本身。前文的轨道周期表明，同一无限输出记录在指定轨道上确有五个原像，因此附加标记至少要有五个值。一位五进数字即可取到这个下界，固定宽度的二进制标记需要三位。

<a id="mirror-arc-octant-spectre-pell-zero-clock"></a>

**Spectre 的层级展开能否自带一个在经典零点处可校准的四弦时钟？** `MODEL / ARGUED` 取 Spectre 替换矩阵的扩张特征值 $\alpha=4+\sqrt{15}$。另一实嵌入送它到 $4-\sqrt{15}=\alpha^{-1}$，范数乘积恒为一。该替换取自保存版本的《量子几何》§30.9.2。[原版替换规则](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md#L94)

对四条弦预定整数速率 $h=(1,4,7,10)$，在每个正零点纵坐标 $\gamma$ 施加已知因子 $\alpha^{ih_\ell\gamma}$，记录[四步总迹](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-rh-phase-recovery) $t(\gamma)$。则每条未知弦相位 $z_\ell$ 满足更强的按高度余差式
$$
\lim_{Y\to\infty}\frac1Y\sum_{0<\gamma\le Y}
\left(\tfrac14 t(\gamma)\alpha^{-ih_\ell\gamma}-z_\ell\right)=0 .
$$
九个有向方形的整数频率依次为 $1,4,7,10,3,3,6,6,0$，逆向取负。乘以第 $\ell$ 条弦的共轭参考后，只有那条弦的正向项成为常数。其余项的底数为 $\alpha^k$，其中 $k$ 是非零整数。若 $\alpha^k$ 为有理数，两种实嵌入便给出 $\alpha^k=\alpha^{-k}$，与 $\alpha>1$ 矛盾。因此每个非常数频率及其倒数都是无理数，均无素数幂项。书中冻结 RH 下对固定实频率的兰道公式给出各项的纵坐标和都是 $o(Y)$。用 $N(Y)$ 替代 $Y$ 并加回信号，即从一个层级时钟的同一列实读数恢复四个带标签的复相位。

## 反向标架与有序旋量路径

<a id="mirror-arc-octant-reversal-frame-classification"></a>

**“两条路径只差观察角度”对多少种双步顺序交换成立？** `MODEL / ARGUED` 取[原生十种等端点双步表示](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-ten-replacements-read-backwards)。观察者用同一个正向三维旋转同时校准左右三元符号。记 $S_i$ 为保留坐标 $i$ 并反转另外两轴的半周转动。对每个目标 $(a,b)$，倒序后一个读数保持原门，其余九个目标为 $(S_i a,S_j b)$。以下计数遍历全部 $640$ 条有序表示。

* $64$ 条在固定标架内已相等。
* $192$ 条改变端点算子，但同一个 $S_i$ 可以将新旧标签双向交换。这对应 $i=j$，每个目标三条。
* $192$ 条容许正向标架把旧标签送到新标签，该标架须施三次才返回，连续施两次仍达不到双向交换。
* 其余 $192$ 条改变了左右符号的内积，单一正交标架无法同时对齐两侧。

当 $i\ne j$ 时，若要双向交换，半周轴须同时平行于非零向量 $a+S_i a$ 和 $b+S_j b$，但这两向量分别沿坐标轴 $i,j$。只要求单向对齐时，格拉姆条件减为 $a_i b_i+a_j b_j=0$。此时 $a,b$ 不平行。将数据按需要同时以 $-b,-S_jb$ 代替 $b,S_jb$，使四个点处在同一个符号乘积固定的正四面体中。四面体的十二个正向对称自由且传递地作用于十二条有向边，故有唯一对齐旋转。它既非恒等也非二阶，因此是三阶。$64$ 个目标中，$16$ 个满足 $a=\pm b$，没有异轴单向解；其余 $48$ 个各有四个异轴有序选择使上式为零。若允许左右使用独立标架，则 $S_i,S_j$ 对全部九个目标都有效。由此，共用一套空间坐标是可检验的观察者约束。

<a id="mirror-arc-octant-spinor-lift-of-frame-exchange"></a>

**若观察者以同一个参考系交换两条带标签的环，同步交换所有拼接需要什么条件？** `MODEL / ARGUED` 在[旋量记忆模型](#mirror-arc-octant-four-quaternion-loop-reconstruction)中给两条环赋不交换的单位四元数 $U=s+\mathbf u$、$V=t+\mathbf v$。换轴需满足 $J U J^{-1}=V$ 且 $J V J^{-1}=U$。因共轭保持实部，必有 $s=t$。反过来，若 $s=t$，则虚部等长且不平行。唯一可同时交换这两个向量的正向旋转是绕 $\mathbf u+\mathbf v$ 的半周转动。它固定和、反转差，并反转叉积，故在一组基上已完全确定。其两个单位四元数提升为
$$
J=\pm\frac{\mathbf u+\mathbf v}{\|\mathbf u+\mathbf v\|},\qquad J^2=-1 .
$$
换轴会逐字交换任意拼接词中的两种标签。两次换轴后参考标架回到原位，而连续采用同一提升的参考臂记下中心负号，四次才回到 $+1$。

若 $U,V$ 坐标有理，不归一的纯虚四元数 $\mathbf u+\mathbf v$ 已能以共轭给出有理正交变换。其单位提升有理当且仅当 $\|\mathbf u+\mathbf v\|^2$ 是有理平方，这可由任一非零坐标除以归一后相应坐标看出。对 $U=i,V=j$，该平方范数是 $2$，故换轴的矩阵有理而两个单位提升均含 $\sqrt2$。取 $U=(1+i+j+k)/2$ 和 $V=(1+i-j-k)/2$，平方范数为 $1$，$J=i$ 就是 Hurwitz 单位提升。两个赋值属于这里的附加旋量记忆。它们与《量子几何》§30.8.3 共有的计算是固定轴上两次同向半周转动给出 $-1$，四次给出 $+1$。[固定轴闭环](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md?plain=1#L179)

<a id="mirror-arc-octant-ordered-spinor-path-readout"></a>

**两条闭环交换顺序后，带正反两向读数的观察者能看见差别吗？** `MODEL / ARGUED` 取[四元数历史记忆](#mirror-arc-octant-four-quaternion-loop-reconstruction)中同一基点的两条环，对每条环指定固定时长，按顺序右乘输运 $U=u_0+\mathbf u$ 和 $V=v_0+\mathbf v$。两种顺序有相同基点、末点和总时长。单个实迹满足 $\mathrm{Re}(UV)=\mathrm{Re}(VU)$，走反向取逆也保持实部。给观察者加一条锁相单位参考臂 $W=w_0+\mathbf w$，把合束亮强度定义为 $I_W(Q)=\|W+Q\|^2/4$，便有
$$
I_W(UV)-I_W(VU)=\mathbf w\cdot(\mathbf u\times\mathbf v).
$$
因为 $UV-VU=2\mathbf u\times\mathbf v$，而 $I_W(Q)=(1+\mathrm{Re}(\bar W Q))/2$。该次序差在所有单位参考中能达到的最大绝对值是 $\|\mathbf u\times\mathbf v\|$。取 $U=i,V=j,W=k$，两次读数恰为 $1$ 与 $0$。

若一组预定参考必须检测任意一对不交换的单位四元数，它们的虚部必须张成三维空间，也就至少需要三条。若张不满，选一对正交纯虚单位，使其叉积沿着参考张成空间的某个法向，所有参考的次序差都会消失。反之，选 $i,j,k$ 作参考时，三次差读数逐项给出叉积的三个坐标。这个判据给定了观察窗口、所需参考以及可消失的方向，时长则由外加的行程表规定。

## 有限次查询怎样分辨原生门

<a id="mirror-arc-octant-three-uses-all-native-labels"></a>

**观察者要无误报出整个 64 门地址，最少需要让同一个未知门作用几次？** `MODEL / ARGUED` 使用普通黑箱门调用，观察者可另配任意有限参考、固定控制和读出，未知门在每次调用中保持相同。要求对每一个地址都能正确回答。最少需要三次，且三次可以并行。先对两枚载荷预备[可直接读出左右符号乘积的态](appendix-g-native-phase-readouts.md#mirror-arc-octant-entangled-two-midpoint-payloads)。第三枚载荷与参考预备 $\Omega$。两位符号指定一个十六门正交基，按此基测量第三个输出便确定具体地址。若允许整个装置空闲，前两枚载荷还给出单独的空闲标签。

两次调用的下界来自输入门表本身的线性张成维数。每个门矩阵的元素双线性依赖于左右旋量坐标 $u_a,u_b$。因此双份门系数向量可由 $u_a^{\otimes2}\otimes u_b^{\otimes2}$ 经固定线性映射生成。在单侧，每种符号乘积有四个两两正交的 $u_a^{\otimes2}$。两组三元符号乘积之间的交叉内积全部是 $1/4$。两组基的归一化和相同，因为各是同一个恒等矩阵的向量化除以二；各自垂直于该和的三维空间互相正交。因此单侧八个二次向量的张成维数为七，两侧合计至多 $7^2=49$。

即使两次调用间插入控制，纯化后每个最终态的坐标仍然是未知门矩阵元素的齐次二次式。中间操作和参考只改变这些式子的固定系数。故全部 $64$ 个输出态的张成维数至多四十九，容不下六十四条正交射线。若允许提前停止，剩余调用可送到另备载荷并保留辅助系统。结论使用同一固定门的普通调用。

<a id="mirror-arc-octant-two-call-optimal-gate-label"></a>

**若只有两次调用且必须猜一个完整门号，最佳正确率是多少？** `MODEL / ARGUED` 对[同一个未知原生门的普通调用](#mirror-arc-octant-three-uses-all-native-labels)，两次调用的全部输出维数至多四十九。将任何判别测量压缩到这些输出的张成空间，在 $64$ 个标签等权时，正确概率的平均值至多为 $49/64$。可以用同一个实验在每个标签上都达到这个值。

用正交基 $\operatorname{vec}(K_{s,t})/2$ 表示两枚载荷，其中 $s,t\in\{1,i,j,k\}$ 且 $K_{s,t}q=sq\bar t$。在这一坐标中，$H_{a,b}^{\otimes2}$ 分别对左右指标作用为 $D_a=1\oplus R_a,D_b=1\oplus R_b$，$R_a$ 是三维旋转 $v\mapsto u_a v\bar u_a$。对每个指标用参考纯化对角态 $\mathrm{diag}(1,2,2,2)/7$，把两个纯化态取乘积。八种单侧输出 $\phi_a$ 的内积为 $(1+2\,\mathrm{tr}(R_a^tR_c))/7$。旋转迹为 $4\langle u_a,u_c\rangle^2-1$，故同标签的内积为一，同符号乘积的不同标签为 $-1/7$，异符号标签为 $1/7$。

若 $s_a=\prod_i a_i$，格拉姆矩阵即 $G=(8I-ss^t)/7$，其七个非零特征值均为 $8/7$。因此在输出空间用正算子 $(7/8)|\phi_a\rangle\langle\phi_a|$ 作测量，它们之和为单位，每个单侧标签的正确率恰为 $7/8$。左右取乘积测量，恰得 $49/64$，既达到等先验平均界也达到最坏标签界。由此一次、两次、三次调用的最优门号正确率依次为 $1/4,49/64,1$。

## 克莱因喉道的半线性复用与整除留存

<a id="mirror-arc-octant-semilinear-klein-throat"></a>

**若克莱因喉道翻转的是相位图的定向，一条复数通道能保留多少旋量历史？** `MODEL / ARGUED` 在八分球上取有向闭路相位 $\xi=e^{i\pi/4}$，令横向平移 $A$ 乘以 $\xi$。先前的[双通道构造](#mirror-arc-klein-octant-two-channel-minimality)用复线性算子表达缝合。现在允许反向图之间的换坐标作复共轭。任取实数 $\beta$，单通道的缝合 $S_\beta(z)=e^{i\beta}\bar z$ 就满足 $S_\beta A S_\beta^{-1}=A^{-1}$。它能记录平移方向与八分球相位，同时 $S_\beta^2=I$。所以仅看克莱因关系，无法推出同一喉道连过两次后得到旋量负号。[§30.8 的闭合路径](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md?plain=1#L179)

若要求同一翻转 $S$ 的平方在整个有限维复纤维上都是标量 $\lambda I$，有一个维数检验。反线性给出 $S S^2=\bar\lambda S$，而 $S^2S=\lambda S$。相等且保范迫使 $\lambda=\pm1$。写 $S=UC$，其中 $U$ 酉、$C$ 是逐坐标共轭，则 $\det S^2=\det(U\bar U)=1$。因此 $\lambda=-1$ 要求复维数为偶数。最小实现是两维的 $S(z_1,z_2)=(-\bar z_2,\bar z_1)$ 与 $A=\xi I$。此时 $S^2=-I$、$S^4=I$，两次与四次过缝在射影端点相同，与恒等路线用等幅同相参考合束时，亮口概率依次为 $0,1$。

实验必须能复用同一缝合。两个不同的单通道换图就可给出 $S_\pi S_0=-I$，尽管每个自平方都是 $I$。分别走 $S_0^2$、$S_\pi^2$、$S_\pi S_0$ 并保留共同参考，才可查出第三条的负号来自两套缝合之间的相位差。这里反线性描述定向图之间的坐标规则。与参考干涉的偶次闭路输运是复线性的。

<a id="mirror-arc-octant-finite-projective-equivalence-tests"></a>

**在八个实坐标上，需要多少个有理观察切面，才能确定两条路线的中点对全部射影观测等价？** `MODEL / ARGUED` 固定两条无干预时有同一带符号终端算子的路线，令 $T$ 是从第一路中点到第二路中点的实正交变换。每个试验把第一路中点制备为一个已知有理单位向量 $v$。在两路上都用同一新二值指针读向直线 $\mathbb R v$ 的吕德斯投影，最后在等幅同相端口合束。记 $P=vv^\mathsf{t}$ 及 $Q=T^\mathsf{t}PT$。将两种匹配的指针结果分别合束并求和，得

$$
P_+(v)=\tfrac14\big(\|(P+Q)v\|^2+\|(2I-P-Q)v\|^2\big) =\tfrac12\big(1+(v^\mathsf{t}Tv)^2\big).
$$

所以单位亮度精确检出 $Tv=\pm v$。这里比较的是理想概率，各实验使用相同的指针相位约定。[带符号缝合与参考](#mirror-arc-octant-semilinear-klein-throat)

若已知 $\det T=1$，**七个**这样的切面必要且充分。取 $v_1=e_1$，$v_j=(3e_1+4e_j)/5$，$2\le j\le7$。它们线性独立且两两内积为正。若各自亮度为一，正交变换保持内积，因而七个特征符号相同，设为 $\varepsilon$。在正交补的一维上记特征符号为 $\delta$。由 $\varepsilon^7\delta=1$ 得 $\delta=\varepsilon$，于是 $T=\pm I$。少于七个固定探针时，在其张成空间的正交补中选一个二维平面，让 $T$ 在该平面取 $-I$、在其余方向取 $I$。这是非标量的正定向正交变换，却能通过全部探针。固定探针为有理时，可选有理平面并用有理正交投影实现此例。

若只知 $T\in O(8)$，同样添加 $v_8=(3e_1+4e_8)/5$ 可得八个充分的切面。七个或更少时，仍可在一个未测试的正交方向取反，通过所有切面，故八个必要。在两类试验中，完全通过使全部实射影观察一致。若任务还要分辨 $+I$ 与 $-I$，可将其中一次中点输运接到相干相位参考上。有限次数的实验估计上述概率，其误差需另计。

对任意未足额的有理探针组，把其行向量叠成矩阵，在有理数上行消元。由公共核中线性独立的有理列构成 $U$，正定向反例用两列，未知定向的反例用一列，则 $T=I-2U(U^\mathsf{t}U)^{-1}U^\mathsf{t}$ 就是上述保持探针的显式有理矩阵。必要性也涵盖按理想亮度确定性选取下一有理探针的协议。先在 $T=I$ 时沿全亮分支列出所选探针；按此表构造的 $T$ 给同一串亮度，所有后续选择和判决也相同。这里计数的操作限于上述制备一条直线并测其亮度的试验。

<a id="mirror-arc-octant-sharp-seven-window-stability"></a>

**若七个切面只做到接近全亮，未测方向的输运误差最大能有多大？** `MODEL / ARGUED` 对[七个有理探针](#mirror-arc-octant-finite-projective-equivalence-tests)取 $T\in SO(8)$，令 $\epsilon=\max_j(1-P_+(v_j))$，以算子范数计相对射影误差 $d(T)=\min_{\sigma=\pm1}\|T-\sigma I\|$。对 $0\le a\le1/2$ 有最优的全局界

$$
\sup_{\epsilon\le a}d(T)=\min\{2,\ 5\delta\},\qquad
\delta=\sqrt{2(1-\sqrt{1-2a})}.
$$

当 $5\delta\le2$，每个探针可选一个符号，使 $\|Tv_j-\sigma_jv_j\|\le\delta$。若 $v_1,v_j$ 选了相反符号，利用 $Tv_1,Tv_j$ 保持内积，对单位向量作两次三角估计可得 $2|\langle v_1,v_j\rangle|\le2\delta$。但探针内积为 $3/5$，而 $\delta\le2/5$，所以七个符号一致，记为 $\sigma$。

置 $D=(T-\sigma I)^\mathsf{t}(T-\sigma I)$。若 $D\ne0$，其最大特征值至少出现两次。理由是 $\sigma T\in SO(8)$，非实特征值成共轭对，特征值 $-1$ 的重数也为偶数。故可在最大特征空间中取单位向量 $u\perp e_8$。设 $t=\max_j|\langle v_j,u\rangle|$。由 $e_j=(5v_j-3v_1)/4$（$2\le j\le7$），$u$ 的前七个坐标分别至多为 $t,2t,\ldots,2t$ 的绝对值，因而 $1\le25t^2$。对取到 $t$ 的探针，有 $\delta^2\ge v_j^\mathsf{t}Dv_j\ge\|T-\sigma I\|^2/25$。任意 $T$ 到标量符号的距离另有平凡上界 $2$。

精确取等可用单个旋转平面。取 $u=(1,-2,-2,-2,-2,-2,-2,0)/5$，它与七个探针的内积绝对值均为 $1/5$。让 $T$ 只在 $\operatorname{span}(u,e_8)$ 中旋转，在正交补上恒等。若 $d=\|T-I\|$，则 $0\le d\le2$、$\|T+I\|=2$，且全部七个探针都满足 $v_j^\mathsf{t}Tv_j=1-d^2/50$。所以可取 $d=5\delta$ 直到 $a=48/625$；其后半转已给 $d=2$。当七个探针的理想亮口概率亏损均不超过 $a$ 时，此式给出了相对射影算子误差的最大可能值。

<a id="mirror-arc-octant-isotropic-rational-random-windows"></a>

**任意方向的同一平面旋转，怎样用全有理探针以相同概率检出？** `MODEL / ARGUED` 在[八维单线切面实验](#mirror-arc-octant-finite-projective-equivalence-tests)中，设相对输运 $T$ 在未知二维平面 $W$ 内旋转 $\theta$，在其正交补上恒等。一轮独立试验随机制备有理单位探针 $v$，记录同相合束器是否落入暗口。以概率 $1/15$ 均匀选一个坐标轴；以概率 $14/15$ 均匀选四个不同坐标，在这些坐标各赋独立符号 $\pm1/2$，其余坐标为零。各设置均为单位有理向量。

记 $p=\|\Pi_Wv\|^2$。该取样与均匀实单位球有相同的二阶及四阶矩。各坐标二阶矩为 $1/8$，由符号对称性含奇数次幂的混合矩为零。轴分支与四坐标分支给出的 $\mathbb E v_i^4$ 分别为 $1/8,1/32$，$i\ne j$ 时的 $\mathbb E v_i^2v_j^2$ 分别为 $0,3/224$。混合后得到 $3/80,1/80$。因此对任意秩二正交投影都有 $\mathbb Ep=2/8$、$\mathbb E p^2=((\operatorname{tr}\Pi_W)^2+2\operatorname{tr}\Pi_W^2)/80=1/10$。由 $v^\mathsf{t}Tv=1-(1-\cos\theta)p$，对每个平面均得同一单次暗口概率

$$
\mu(d)=\frac{d^2}{8}-\frac{d^4}{80},\qquad d=\|T-I\|=2|\sin(\theta/2)|.
$$

这是给定旋转角、未知平面时单线探针取样的最优最坏检出率。对任何探针分布，再把 $W$ 按旋转不变概率均匀平均，则每个固定单位探针面对这批平面也有上述 $p,p^2$ 均值，故平均暗口率必为 $\mu(d)$；至少一个平面的读数不超过此值。所给有理分布使所有平面同时取等。在同一平面上独立重抽探针、重新制备载荷且读出无噪声时，$n$ 次均无暗事件的概率为 $(1-\mu(d))^n$。半转给 $d=2$、$\mu=3/10$，连续九次读数便使漏检率为 $(7/10)^9<5\%$。恒等输运从不产生暗事件。

<a id="mirror-arc-octant-120-equal-window-code"></a>

**用原胞的等权六位地址，怎样精确抽到无方向偏差的有理观察窗？** `MODEL / ARGUED` 沿用[四阶矩探针](#mirror-arc-octant-isotropic-rational-random-windows)的坐标字母表，每个探针是一条坐标轴，或在四个不同坐标上取 $\pm1/2$ 的直线。有一个恰含 $120$ 项的等权表。以 $\mathbb F_2^3$ 标记八个坐标，先收入全部八个坐标轴。对每个非零 $n\in\mathbb F_2^3$ 和 $b=0,1$，取四点平面 $n\cdot x=b$；在每个平面上收入全部八个不同的射影符号选择，相反的整体符号表示同一条线。总数为 $8+14\cdot8=120$。每点落于七个平面；任意两点共同落于三个平面，因为 $n$ 必须是与它们之差正交的非零向量。于是 $\mathbb E v_i^4=(1+7\cdot8/16)/120=3/80$，对 $i\ne j$ 有 $\mathbb E v_i^2v_j^2=(3\cdot8/16)/120=1/80$。含奇数坐标幂的二阶和四阶矩因符号平均而为零，各坐标二阶矩为 $1/8$。

在这套字母表内，任何等权表如要精确匹配均匀单位球的二阶及四阶矩，长度 $M$ 必为 $120$ 的倍数。令 $a_i$ 为轴 $i$ 的出现次数，$b_i$ 为其余探针中含坐标 $i$ 的次数。两条矩方程 $a_i+b_i/4=M/8$、$a_i+b_i/16=3M/80$ 强迫 $a_i=M/120$。因此上表最短；一次等权的 $64$ 门选择无法按这套字母表完成精确匹配。

若每次喉道翻转供给一个独立均匀的 $64$ 进制数字，则可在下一帧继续寻址。任意确定上限 $n$ 都不能精确均匀抽取 $120$ 项，因为 $120\nmid64^n$。允许可变长度，最小平均帧数为 $8207/4095$。对任意精确抽样树，把已停的前缀补齐到深度 $n$，每个输出至多占 $\lfloor64^n/120\rfloor$ 个地址。因此未停概率至少为 $(64^n\bmod120)/64^n$。可同时达到各级下界：初有一个未分配状态，读下一数字后把每组 $120$ 个等权子状态分别配给全部输出，余数留给下一拍。第 $1,2,3,4,\ldots$ 级留下的状态数交替为 $64,16,64,16,\ldots$。将未停概率从第零层起求和，得到 $1+(4096+16)/4095=8207/4095$，且本算法几乎处处停机。平均值是生成一个方向标签的代价，尚不包括载荷制备或探测。

<a id="mirror-arc-octant-zero-clock-rational-frame-selector"></a>

**可否让经典零点驱动六位寻址，同时核对实际表值在哪一拍停机？** `MODEL / ARGUED` 对每个正零点纵坐标 $\gamma$ 取 $u_\gamma=\{\gamma\log2/(2\pi)\}\in[0,1)$，读其标准六十四进制数字，端点采用半开区间。用[120 项等权探针表](#mirror-arc-octant-120-equal-window-code)寻址。初置残余状态 $v=0,r=1$。每个新数字 $b$ 令 $v\leftarrow64v+b$、$K=64r$、$A=120\lfloor K/120\rfloor$。若 $v<A$，输出 $v\bmod120$ 并停机；否则置 $v\leftarrow v-A,\ r\leftarrow K-A$ 继续。该排序把第 $n$ 拍的全部未停输入集中在顶部区间 $[1-r_n/64^n,1)$，其中 $r_n=64^n\bmod120$。其长度趋零，因此每个 $u<1$ 都会停机。

据书中[冻结的经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)，固定频率的兰道公式使每个非零整数 $k$ 的字符 $e^{ik\gamma\log2}$ 按正纵坐标计重的平均值趋零。因此 $u_\gamma$ 等分布，每个有限前缀及每个有限截止的停机事件都以其区间长度为极限频率。到第 $n$ 拍，每个输出恰占 $\lfloor64^n/120\rfloor$ 个六十四进地址。用未停区间夹逼并令 $n\to\infty$，各探针的无限制输出频率皆为 $1/120$。固定拍数上限的截断平均成本同样收敛，随后去掉上限得到均匀模型的 $8207/4095$。若直接对每个零点的**未截断**成本取平均，还需控制极小尾区间内的贡献，等分布单独给出的只是相应下极限界。

`CERT / NUM` 取 Odlyzko 表前 $100000$ 个正纵坐标，各自用半径 $3\cdot10^{-9}$ 的输入区间包住。以区间算术逐拍乘 $64$、取整并舍去整数部分。第 $2,3,4$ 拍停机的个数分别为 $99783,204,13$，平均成本恰为 $2.00230$ 拍。两项的第二拍标号不能由该精度唯一判定。按从一计的表序，第 $25961$ 项的两位整数为 $551$ 或 $552$，第 $80110$ 项为 $854$ 或 $855$；四个整数都小于 $4080$，停机拍数确定。可能的零基输出分别为 $\{71,72\}$ 与 $\{14,15\}$。由此同一份有限精度数据可以严格确定运行成本，同时将两个输出地址的歧义原样保留。[零点表与输入精度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) [128 比特复算](https://github.com/the-omega-institute/trureturing-books/pull/6921#issuecomment-7387858523)

<a id="mirror-arc-octant-fejer-selector-landau-deficit"></a>

**为什么第二区块之后等待下个喉道的零点偏少？如何检验这个偏差的符号？** `MODEL / ARGUED` 在[六位寻址的零点时钟](#mirror-arc-octant-zero-clock-rational-frame-selector)上，第 $n$ 拍后仍未停止恰对应相位落在 $I_h=[1-h,1)$，其中 $h=(64^n\bmod120)/64^n$，第 $2$ 拍有 $h=1/256$。令仪器响应为单位积分的周期费耶尔核与该区间指示函数的卷积 $F_{K,h}$，采用频率 $|m|\le K$、权重 $1-|m|/(K+1)$。它取值于 $[0,1]$，均值为 $h$。用 $u_\gamma=\{\gamma\log2/(2\pi)\}$，按正纵坐标计重，定义 $D_K(Y)=Y^{-1}\sum_{0<\gamma\le Y}(F_{K,h}(u_\gamma)-h)$。

先固定 $K$。第 $m>0$ 个余弦的实系数为 $(1-m/(K+1))\sin(2\pi mh)/(\pi m)$，正弦项的高度主项为零。书中[冻结的经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)与兰道公式在频率 $2^m$ 给 $\lim_{Y\to\infty}Y^{-1}\sum\cos(m\gamma\log2)=-(\log2)2^{-m/2}/(2\pi)$。再令 $K$ 增大，几何因子使所得频率和绝对收敛。写 $r=2^{-1/2}$，取 $-\log(1-r e^{2\pi ih})$ 的虚部，得到

$$
\lim_{K\to\infty}\lim_{Y\to\infty}D_K(Y)
=-\frac{\log2}{2\pi^2}\arctan\!\frac{r\sin(2\pi h)}{1-r\cos(2\pi h)} .
$$

故当 $0<h<1/2$，这个依次取极限的平滑亏量严格为负。它给出素数 $2$ 的各次幂共同造成的可检验方向。直接在硬阈值上取高度主项涉及另一个极限问题。[零点相位分布](https://www.ford126.web.illinois.edu/wwwpapers/fz.pdf)

例如 $h=1/256$ 时，上式约为 $-0.00207656$。实际设 $K=16$，固定频宽的极限约为 $-0.00166188$。

`CERT / NUM` 在前 $100000$ 个 Odlyzko 正纵坐标上，以最后一项为分母，可得同一平滑读数介于 $-0.00165517$ 与 $-0.00165515$。复算时令 $w_m=1-m/17$，代入余弦系数 $w_m\sin(2\pi mh)/(\pi m)$ 与正弦系数 $-w_m(1-\cos(2\pi mh))/(\pi m)$。对表值各取半径 $3\cdot10^{-9}$ 的区间，或用导数绝对值上界控制每项取整误差。 [128 比特复算](https://github.com/the-omega-institute/trureturing-books/pull/6921#issuecomment-7387858523)

<a id="mirror-arc-octant-selector-calibration-all-depths"></a>

**校准观察者的一次相位偏移，能消去所有喉道深度的兰道亏量吗？** `MODEL / ARGUED` 采用[先增加零点高度、再增加费耶尔频宽的读数](#mirror-arc-octant-fejer-selector-landau-deficit)。写 $r=2^{-1/2}$、$P_r(t)=(1-r^2)/(1-2r\cos(2\pi t)+r^2)$。对长度 $h$ 的尾窗，把右端由相位零移至 $t$。高度漂移是 $[t-h,t]$ 上的密度 $g=-(\log2)(P_r-1)/(2\pi)$ 的积分，区间按圆周理解。对 $0<h<1$，这个积分等于零恰当

$$
\cos(2\pi t-\pi h)=r\cos(\pi h).
$$

事实上对傅里叶级数逐项积分后，相角由 $(1-r e^{2\pi i(t-h)})(1-r e^{-2\pi it})$ 决定。其虚部为 $2r\sin(\pi h)[\cos(2\pi t-\pi h)-r\cos(\pi h)]$，虚部为零时实部为 $1-r^2>0$。一次偏移可校准一个非平凡深度。若同一 $t$ 消去两个不同的 $0<h<1/2$，展开左侧并除以 $\cos(\pi h)$，得 $\cos(2\pi t)+\sin(2\pi t)\tan(\pi h)=r$，迫使 $\sin(2\pi t)=0$ 且 $\cos(2\pi t)=r$，与 $0<r<1$ 不相容。

更一般地，每轮按不依深度的概率分布 $\mu$ 抽一个校准端点 $t$。若要**精确**消去全部六位寻址尾长 $h_n=(64^n\bmod120)/64^n$ 的上述高度漂移，$\mu$ 必须是圆上的均匀分布。证明是把 $\int\int_{t-h}^t g(x)\,dx\,d\mu(t)$ 看作 $h$ 的实解析函数；$g$ 的傅里叶系数几何衰减保证解析性。因不同的 $h_n>0$ 趋于零，全部为根就迫使函数恒零。对 $h$ 求导，得到 $\int g(t-h)d\mu(t)=0$，而 $g$ 在每个非零频率的系数都非零，故 $\mu$ 的所有非常数傅里叶系数都为零。由三角多项式稠密性，唯有均匀分布满足。均匀平移还使每个固定零点的硬区间通过概率精确等于 $h$。

有限校准表可给出可计算的近似。给 $L$ 个等间距相位等权，只有 $L$ 的倍频留下。于是任意长度 $h$ 的尾窗都有 $|\text{漂移}|\le(\log2/\pi)\,h\,r^L/(1-r^L)$，对 $L=64$ 即为 $(\log2/\pi)h/(2^{32}-1)$。这里的 $64$ 项是外部时钟的均匀相位标定；它们能否由具体门字合成，需要指定时钟接口。

<a id="mirror-arc-octant-indexed-zero-window-anisotropy"></a>

**前十万个零点实际给不同观测平面分了多少权重？** `MODEL / ARGUED` 对[六十四进制寻址](#mirror-arc-octant-zero-clock-rational-frame-selector)中两处跨标签的表值，用 FLINT 的按序号零点隔离函数直接重算。

`CERT / NUM` 取 $128$ 比特精度，令 $t_n=4096\{\gamma_n\log2/(2\pi)\}$。外包区间给 $551.99999900516<t_{25961}<551.99999900518$ 和 $854.99999975362<t_{80110}<854.99999975365$。因此两位整数分别为 $551,854$，模 $120$ 的标签唯一为 $71,14$。将这两项代回，其余区间沿用原表，便确定全部十万个标签，各标签的出现次数在 $743$ 到 $951$ 之间。[按序号严格包住经典零点](https://flintlib.org/doc/acb_dirichlet/index.html#zeros-of-the-riemann-zeta-function) [128 比特复算](https://github.com/the-omega-institute/trureturing-books/pull/6921#issuecomment-7387858523)

`MODEL / ARGUED` 规定坐标轴按 $0,\ldots,7$ 编成前八个标签，随后按三比特法向量的整数值 $n=1,\ldots,7$、再按 $b=0,1$ 排列四点平面 $n\cdot x=b$，点积取模二。每个支撑连续占八个符号标签；以下坐标平面实验与这八个符号的次序无关。在坐标平面 $W_{ij}$ 内作半转，单个探针 $v$ 的暗口概率为 $2p(1-p)$，其中 $p=v_i^2+v_j^2$。

`CERT / NUM` 按实际标签次数加权，在 $28$ 个坐标平面中，最小值为 $59863/200000=0.299315$，在 $(1,7)$ 处达到；最大值为 $12059/40000=0.301475$，在 $(0,5)$ 处达到。等权表的每一平面都给 $3/10$。这些数是确定寻址日程下的平均 Born 概率；每次实际探测还会引入取样波动。 [128 比特复算](https://github.com/the-omega-institute/trureturing-books/pull/6921#issuecomment-7387858523)

`MODEL / ARGUED` 再固定一个坐标平面，但允许把同一批次数重新分配给 $120$ 条探针。每个坐标属于七个四点支撑，一对坐标共属于三个，故恰有 $24$ 条探针给暗口分数 $1/2$、$64$ 条给 $3/8$、其余 $32$ 条给零。记标签计数的递增排列为 $h_1\le\cdots\le h_{120}$，分数也递增排列为 $f_j$。若 $120$ 条探针等权，每个坐标平面的均值均为 $(64\times3/8+24\times1/2)/120=3/10$。固定前述实测标签次数，将这些次数在探针间重新分配，重排不等式给出最小与最大加权概率 $\sum h_{121-j}f_j/10^5,\ \sum h_jf_j/10^5$。

`CERT / NUM` 计算所得两界为 $235099/800000=0.29387375$、$24469/80000=0.3058625$。前面的 $28$ 个结果使用规定标定；此处的两个界量化改换标定能产生的最大变化。 [128 比特复算](https://github.com/the-omega-institute/trureturing-books/pull/6921#issuecomment-7387858523)

<a id="mirror-arc-octant-native-paired-gate-address-stability"></a>

**两个四元数通道各自走一个合法的六位门，合起来还能保全全部 120 个有理观察方向吗？** `MODEL / ARGUED` 将[八个坐标](#mirror-arc-octant-120-equal-window-code)按最高位拆成两个四元数块，每块的低两位 $0,1,2,3$ 对应 $1,i,j,k$。投影直线中，有 $24$ 条完全落在一个块内，每块恰给十二条赫尔维茨单位直线。另 $96$ 条跨块，每块恰有两个非零坐标，其值为 $\pm1/2$。两对支撑的低位下标异或须相等，取值 $d=1,2,3$。这是四个点组成仿射平面的条件：四个三位地址按位相加为零。每种 $d$ 有两种左支撑、两种右支撑及八种射影符号，给 $32$ 条。

对原生门 $H_{a,b}:q\mapsto u_aq\bar u_b$，$u_a=(1+a_1i+a_2j+a_3k)/2$，写 $p_a=a_1a_2a_3$，并用循环顺序 $(1,2,3)$ 标记支撑类型。单门将类型整体移位 $(p_a+p_b)/2$ 步。可用如下有限乘法检验这条规律：遍历 $a,b\in\{\pm1\}^3$，对六对 $x<y$ 和四组符号 $\epsilon,\eta$ 计算 $u_a(\epsilon e_x+\eta e_y)\bar u_b$。结果总有两个 $\pm1$ 坐标，其下标异或给输出类型。按 $(p_a,p_b)=(-,-),(-,+),(+,-),(+,+)$ 分组，输入 $1,2,3$ 的输出三元组依次为 $(3,1,2),(1,2,3),(1,2,3),(2,3,1)$。因此 64 门中移位为零、有向前一步、向后一步的门数依次为 $32,16,16$。

两块分别施门时，纯块直线总留在表内。对跨块直线，两门移位相等时全部保留，移位不等时全部离表。故在 $64^2=4096$ 个有序门对中恰有 $32^2+16^2+16^2=1536$ 对保全整表。其余 $2560$ 对仍各保留那 $24$ 条纯块线。若每拍在两块上独立等权抽门，起于任一跨块线，则相对移位在三元循环群上的一步分布为 $(3/8,5/16,5/16)$，两个非常数傅里叶特征值皆为 $1/16$。第 $n$ 拍终点重新落在表内的概率为 $(1+2\cdot16^{-n})/3$，而直到该拍每个中间点都留表的概率为 $(3/8)^n$。两种概率给“端点返回”和“全程合法”设置了各自的观测量。这里的合法性指是否仍属这份有限观察表，每一步本身都是定义好的有理正交输运。

<a id="mirror-arc-octant-native-double-step-address-invariant"></a>

**一步与两步原生门的带符号终点完全相同，哪些中点信息也必然相同？** `MODEL / ARGUED` 在[两四元数块的表内检验](#mirror-arc-octant-native-paired-gate-address-stability)中，固定一对目标门，要求两块的循环移位相等。每块可一步实施目标门，也可任选一个带符号终点完全相同的有序两门词。设单门的支撑移位为 $\sigma\in\mathbb Z/3$。在它的每个两门分解中，**第一门和第二门的移位都等于 $-\sigma$**。于是两块分别选取任意这样的分解，所有跨块输入在中点仍属同一份 $120$ 条线的表，终点也相同。一拍方案可在中点前停等以共用实验计时。该等价性检验了表内资格和终端输运。

可用单块的精确有限计算验证。按符号三元组的字典序 $(-1<+1)$ 编号 $0,\dots,7$，门号为 $8a+b$。依次试全部 $64^2$ 个门词，若先取 $(L_1,R_1)$ 后取 $(L_2,R_2)$，则比较 $(L_2L_1,R_2R_1)$ 与目标因子对，允许同时取负号。对每个目标，匹配数恰为十。按首门的移位 $0,+1,-1$ 计数，目标移位为 $0,+1,-1$ 时三元组依次为 $(10,0,0),(0,0,10),(0,10,0)$。移位按模三相加，这也决定第二门移位。这个计数使用四元数有理乘法。

若装置另外在中点读具体直线，差别重新出现。两块都取目标号 $63$ 并从 $v=(1,1,0,0,1,1,0,0)/2$ 出发。上面枚举所得十个首门编号为 $0,27,29,30,43,45,46,51,53,54$。将它们独立施于 $v$ 的两块，且只识别整体相反的方向，共 $100$ 条两步历史得到 $28$ 条不同的中点直线。其中 $14,8,5,1$ 条线分别出现 $2,4,6,10$ 次，没有一条等于等待中的原线。若只用原线作为普通二值投影，$68$ 条历史的通过概率为 $1/4$，另 $32$ 条为零，等权平均为 $17/100$。等待路线的通过概率为一。于是全体历史都通过的粗粒度资格检验，与这次可定量区分路线的细切面，在同一装置中可并列定义。

<a id="mirror-arc-octant-reused-window-golden-tilt"></a>

**单次观察对平面方向完全等效，为什么复用同一个观察切面后会出现黄金斜率？** `MODEL / ARGUED` 从[120 条等权有理直线](#mirror-arc-octant-120-equal-window-code)抽一个标签，在同一半转平面 $W$ 上独立制备两次载荷并测量暗口。给定探针 $v$，单次暗口概率为 $f=2p(1-p)$，其中 $p=\|\Pi_Wv\|^2$。若两次独立抽标签，同时为暗的概率恒为 $(3/10)^2$。若两次复用同一标签，该概率变成 $\mathbb E f^2$。这项读数区分同一平面相对于有限观察表的方向。

取 $W=\operatorname{span}(c e_0+s e_1,e_2)$，$c^2+s^2=1$，记 $z=c^2s^2$。该表的六阶偶矩按幂次 $6$、$4+2$、$2+2+2$ 依次为 $1/64,1/320,1/960$。三种计数分别用到每点属于七个支撑、每点对属于三个支撑、每个相异三点组恰属于一个支撑。这些矩与均匀实单位球一致，故 $\mathbb E p^2=1/10$、$\mathbb E p^3=1/20$。展开 $4p^2(1-p)^2$，前两项抵消，得到 $\mathbb E f^2=4\mathbb E p^4$。写 $p=(cv_0+sv_1)^2+v_2^2$。消去奇幂后，所需八阶矩按幂次 $8$、$6+2$、$4+4$、$4+2+2$ 分别为 $13/1280,1/1280,1/1280,1/3840$。代入得

$$
\Pr(\text{两次均暗}\mid\text{复用标签})=\frac18-\frac{z}{20}+\frac{z^2}{8}
=\frac3{25}+\frac18\left(z-\frac15\right)^2 .
$$

同一标签测两次，当 $W$ 为坐标平面时给 $1/8$；在这族转动中最小值为 $3/25$，在 $z=1/5$ 达到。若 $c,s>0$，此时斜率 $s/c$ 为 $(\sqrt5-1)/2$ 或其倒数。于是改变参考架和是否复用注意力标签，便可在每次单独测量均给 $3/10$ 的实验中，检出一个确定的双次极值。这里的黄金比陈述只针对指定平面族与等权观察表。

<a id="mirror-arc-octant-target63-optimal-midpoint-readout"></a>

**在两条同端点路线之间只准观察一次，中点的 $120$ 条有理直线能达到理论最优判别率吗？** `MODEL / ARGUED` 沿用[两块的目标门 $63$](#mirror-arc-octant-native-double-step-address-invariant)和单位输入 $v=(1,1,0,0,1,1,0,0)/2$。待判两类各占一半先验：直接路线在中点停等，或两块分别均匀抽取十种双步分解之一。后者的 $100$ 条路线作经典混合，写中点单位态为 $w_h$，$\rho=\sum_h w_hw_h^\mathsf{t}/100$，$P=vv^\mathsf{t}$、$\Delta=P-\rho$。若用效应 $0\le M\le I$ 宣布“直接路线”，成功率就是 $(1+\operatorname{tr}(M\Delta))/2$，最大值取在 $\Delta$ 的正谱投影。

该问题可全用小整数矩阵复算。对每个候选首门对，将它们作用到 $2v$ 得整数列 $z_h=2w_h$，形成 $A=\sum_h z_hz_h^\mathsf{t}=400\rho$ 和 $D=100(2v)(2v)^\mathsf{t}-A=400\Delta$。其特征多项式为

$$
\det(xI-D)=(x+40)^3(x^2+96x+1600)(x^3-216x^2-35840x-1088000).
$$

因 $P$ 秩一且 $\rho\ge0$，$\Delta$ 至多有一个正特征值。上述三次式在 $333.31788,333.31790$ 两端异号，故其间的根 $\lambda$ 给出最优成功率 $1/2+\lambda/800\approx0.91664736$。只准读表中的一条线 $u$、命中即判直接时，可依次代入全部 $120$ 个整数列 $2u$。$(2u)^\mathsf{t}D(2u)$ 的最大值为 $1328$，唯一取于原线 $\mathbb Rv$；成功率为 $183/200=0.915$。两种观测能力在该实验中的最优成功率差约为 $0.00164736$。

若要求“直接”的判决绝无误报，还要检查候选混合是否有零模。这里 $\det(xI-A)=(x-40)^4(x^2-144x+4800)(x^2-96x+1600)$，故 $\rho$ 满秩，满足 $\operatorname{tr}(M\rho)=0$ 的正效应只有 $M=0$。相反，要求绝不把直接路线误判成双步时，用 $I-P$ 宣告“双步”可在双步类中以 $83/100$ 的概率得出确定结论，并已最优，因为一切这样的效应都被 $I-P$ 控制。

<a id="mirror-arc-octant-reused-history-unambiguous-idle"></a>

**一次无法无误确认等待路线，两次复用同一条双步历史能否做到？** `MODEL / ARGUED` 在[目标 $63$ 的中点实验](#mirror-arc-octant-target63-optimal-midpoint-readout)中，直接路线给 $v=(1,1,0,0,1,1,0,0)/2$。双步路线的 $28$ 条可能中点直线各有正概率，记单位代表为 $w_i$。每次独立制备载荷，允许对多份中点一起读。若替代实验每次独立抽取双步分解，则 $m$ 次的替代态为 $\rho^{\otimes m}$。单份 $\rho$ 满秩，故任意有限 $m$ 都无法在绝无误报的前提下报出“等待”。

若只在每一组实验开始时抽一次分解，并在组内复用它，替代态的支撑变为 $\mathcal S_m=\operatorname{span}\{w_i^{\otimes m}\}$。两份就出现了一个显式的无误见证。在第一四元数块内，双步中点的两个坐标支撑只可能属于低位异或 $3$ 的类型，所以任一 $w_i$ 均有 $(w_i)_0(w_i)_1=0$。投影到 $(e_0\otimes e_1+e_1\otimes e_0)/\sqrt2$，在每个复用的双步历史上通过率都为零，在等待输入 $v\otimes v$ 上通过率为 $1/8$。

最优的无误等待报告率是 $\|\Pi_{\mathcal S_m^\perp}v^{\otimes m}\|^2$，因为所有允许的正效应均被该正交补投影控制。以下有限有理计算给出前三个值。对 $z_i=2w_i$，以 $(z_i^\mathsf{t}z_j)^m$ 为元素建立 Gram 矩阵，从独立列索引抽出主子矩阵 $G$，以相同索引取 $b_i=(z_i^\mathsf{t}(2v))^m$。所求值为 $1-b^\mathsf{t}G^{-1}b/4^m$。在 $m=1,2,3$ 时，矩阵秩依次为 $8,23,28$，无误等待报告率依次为 $0,3/8,6/7$。三份已使所有重复历史的方向线性独立。两种抽取方式有完全相同的单份读数；能否把多个读数归到同一个注意力地址，直接决定多份联合观察的能力。

<a id="mirror-arc-octant-throat-divisibility-retention-law"></a>

**把一个 $L=3$ 子胞作为新 $L'=0$ 时，保存上一层的整数地址会留下什么读数？** `MODEL / ARGUED` 使用[原胞边缘的加权范数分布](appendix-g-octant-gate-area.md#mirror-arc-octant-rim-divisibility-correlation)。选两个互素整除门 $d,e>1$，要求 $P(d)P(e)>0$，并记 $C=P(d)P(e)-P(de)>0$。先按边缘分布抽一个地址。给一次完整实验选定保留率 $R\in[0,1]$，与地址独立。每过一次喉道，以概率 $R$ 复制整数地址，否则从同一分布独立重抽。给定 $R$ 后，各次开关独立。这里只指定上下层传递哪个整数，深三几何本身不指定这个概率核。

根层只读 $d\mid N_0$，第 $n$ 次过喉道后只读 $e\mid N_n$。在这两个读数之间，全部复制时联合概率为 $P(de)$，发生过任何一次重抽时为 $P(d)P(e)$。于是实测的整除概率亏量恰为
$$
P(d)P(e)-\Pr(d\mid N_0,\ e\mid N_n)=C h_n,\qquad h_n=\mathbb E[R^n],\quad h_0=1 .
$$
这使同地址的乘积整除不等式成为跨尺度探针。一次过缝只能读到平均保留率；两次给出 $h_2-h_1^2=\operatorname{Var}(R)$。在这一模型内该差为零恰好等价于每次实验共用一个确定保留率。不同实验之间可重复抽样以估计上述概率。

比较恒取 $R=1/2$ 与每次完整实验开始时均匀抽取 $R\in[0,1]$。两者一次过缝读数相同，两次时 $h_2$ 依次为 $1/4,1/3$。用每个标准帧的 $64$ 个末端门把深度标成 $64^n$，考察非负系数的级数 $D(s)=\sum_{n\ge0}h_n64^{-ns}$。令 $x=64^{-s}$，两个模型分别给出 $D=1/(1-x/2)$ 和 $D=-\log(1-x)/x$，后者在 $x=0$ 取连续值。沿实轴从右侧接近，前者在 $s=-1/6$ 有简单极点，后者在 $s=0$ 以对数发散。相同的一层整除亏量由此兼容两种不同的深层记忆规律。这里的兰道单侧正性直接来自正系数，两种边界由求和式算得。

<a id="mirror-arc-octant-throat-aperiodic-divisibility-boundary"></a>

**若每两次喉道翻转才读一次地址，能否把非周期展开误读成周期过程？** `MODEL / ARGUED` 在[边缘整除实验](#mirror-arc-octant-throat-divisibility-retention-law)里改用由层数给定的复制概率 $q_j$，开关独立。第 $n$ 层对根层的归一整除亏量为 $h_n=\prod_{j=1}^n q_j$，且 $h_0=1$。周期对照让 $1/2,2/3$ 交替出现。另一套规则取 $t_k=(-1)^{s_2(k)}$，其中 $s_2(k)$ 为非负整数 $k$ 的二进制数位和，并令 $q_{j}=(7-t_{j-1})/12$。因 $t_{2k}=t_k$、$t_{2k+1}=-t_k$，每对复制率的乘积都等于 $1/3$。两个模型在**所有偶数层**的整除亏量完全相同，都是 $h_{2k}=3^{-k}$。奇数层的比值 $h_{2k+1}/h_{2k}$ 则逐项读回哪一个复制率在前。这是一维喉道地址的对照；§30.9 中 Spectre 和 Chair44 的铺砌另有各自的空间拼接规则。[§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md)

这种漏读也改变了复解析边界。写 $x=64^{-s},\ y=x^2/3$。全层生成函数 $D=\sum_{n\ge0}h_n x^n$ 在 $|x|<\sqrt3$ 内分别为
$$
D_{\rm per}=\frac{1+x/2}{1-y},\qquad
D_{\rm TM}=\frac{1+7x/12}{1-y}-\frac{x}{12}\prod_{j\ge0}(1-y^{2^j}).
$$
按整数二进制展开每个因子中选中的幂，便有 $\sum_{k\ge0}t_k y^k=\prod_{j\ge0}(1-y^{2^j})$。第一式是有理函数，第二式则在 $|x|=\sqrt3$ 有自然边界。为见后者，取任意二进单位根 $\omega^{2^m}=1$。沿 $y=r\omega$，前 $m$ 个因子的模乘积至多 $2^m$，后续各因子介于零和一之间，其中 $1-r^{2^m}$ 趋零。因此乘积在稠密的二进单位根处径向趋零。若能跨过任何圆弧全纯延拓，恒等定理将使延拓恒零，与在 $y=0$ 取值 $1$ 矛盾。映射 $x\mapsto x^2/3$ 在边界上局部可逆，添回有理项也无法跨过任何一段圆弧。故全层读数有天然的非周期性检验：最终周期的非零复制率序列会使 $h_{n+P}/h_n$ 从某处起恒定，产生有理生成函数。仅保留偶数层就会把这一差异完全抹去。

<a id="mirror-arc-octant-throat-three-crossing-bounds"></a>

**能否用前两层的整除读数，给第三次喉道翻转划出一个可证伪的区间？** `MODEL / ARGUED` 用[整除亏量除以同地址总亏量](#mirror-arc-octant-throat-divisibility-retention-law)读得 $h_1=a$、$h_2=b$。若每次完整实验有一个贯穿各层的保留率 $R$，则 $h_n=\mathbb E R^n$。设 $0<a<1$，因 $0\le R\le1$ 有 $a^2\le b\le a$。第三层所有且仅有的可能读数为
$$
\frac{b^2}{a}\le h_3\le b-\frac{(a-b)^2}{1-a}.
$$
对 $R(R-b/a)^2$ 取期望即得下界，等号可由取值于 $\{0,b/a\}$ 的保留率达到，其中 $b/a$ 的概率为 $a^2/b$。对 $(1-R)(R-(a-b)/(1-a))^2$ 取期望得到上界。令 $c=(a-b)/(1-a)$，以概率 $(a-c)/(1-c)$ 取 $1$，其余取 $c$，即达上界。两个极端分布有相同的 $a,b$，混合可得整个区间。若 $a=0$ 或 $1$，则 $R=a$ 几乎处处成立。

具体地，$a=1/2,\ b=1/3$ 给出 $2/9\le h_3\le5/18$，均匀保留率的 $h_3=1/4$ 位于其中。同样地每层都可作复制或重抽，但若前三次过喉道预设不同的保留率 $1/2,2/3,1/2$ 且开关独立，就得到完全相同的 $h_1,h_2$ 和越出下界的 $h_3=1/6$。实际联合整除概率换算时应采用 $P(d)P(e)-C h_3$，上下界的次序随之反转。因而一次三层试验的统计量可检验“各层观察服从同一保留率”这一额外假设，单凭每层都能执行相同的几何归一不足以确定它。

<a id="mirror-arc-octant-rational-klein-phase-dimension"></a>

**要同时保存八分球的八次单位根相位和同一喉道的旋量负号，最少需要几个有理坐标？** `MODEL / ARGUED` 把[反向定向图的缝合](#mirror-arc-octant-semilinear-klein-throat)写成有限维有理向量空间上的可逆线性变换。横向输运 $A$ 满足 $A^8=I$ 并有本原八次单位根特征值。要求同一缝合 $S$ 满足 $SAS^{-1}=A^{-1}$ 和 $S^2=-I$。这三个代数条件所需的最小有理维数是八。这里的维数界针对带符号的全输运；单个切线门在规定端点标定下的系数域另见[原生输运的系数域计算](https://github.com/the-omega-institute/trureturing-books/pull/6872)。

取 $E=\ker(A^4+I)$。它非零且被 $S$ 保持，因为 $A^{-4}=A^4$。多项式 $X^4+1=\Phi_8(X)$ 在有理数上不可约，所以 $E$ 是 $K=\mathbb Q(\zeta_8)$ 上的向量空间，$\zeta_8$ 作用为 $A$。若有理总维数小于八，则 $\dim_K E=1$。对任一 $K$ 基 $v$ 写 $Sv=av$；克莱因关系给 $S(kv)=\bar k av$。于是 $S^2v=a\bar a v$。在复嵌入 $\zeta_8=e^{i\pi/4}$ 下 $a\bar a>0$，与 $S^2v=-v$ 矛盾。加入不带本原八次相位的其他坐标也无法解除这个子空间上的障碍。

上界甚至能只用带符号置换实现。在 $K^2$ 上令 $A(z,w)=(\zeta_8z,\zeta_8 w)$，$S(z,w)=(-\bar w,\bar z)$。每个 $K$ 块按 $1,\zeta_8,\zeta_8^2,\zeta_8^3$ 排列，则乘 $\zeta_8$ 把坐标 $(a,b,c,d)$ 变为 $(-d,a,b,c)$；复共轭变为 $(a,-d,-c,-b)$。故两个操作在八个有理坐标上都正交，且 $A^4=S^2=-I$。两次过缝的射影端点与四次一致；共同相位参考可读出其符号。这是指定输运的精确编码维数，所需物理空间维数仍由独立的测量模型规定。

<a id="mirror-arc-octant-native-two-channel-spin-clock"></a>

**§38.18 的 64 门能否原生走出一个有向八分球相位的八拍闭环？** `MODEL / ARGUED` 先固定单个有理四元数载荷。一个原生门为 $q\mapsto u_a q\bar u_b$，其中 $u_a=(1+a_1i+a_2j+a_3k)/2$，$a_i=\pm1$。任意有限门字仍为 $q\mapsto Lq\bar R$，$L,R$ 均为 24 个赫尔维茨单位之一。其标量部只能为 $1,-1,0,1/2,-1/2$，各自的阶依次为 $1,2,4,6,3$。每个门字的十二次幂因此都是恒等。单通道重放同一个门字不能产生阶八输运。闭路投影测得的贝里八次单位根与此处“一个固定门字的阶”是两种观测操作。[§38.18 的门表](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

增加一个可相干交换的路径标签，载荷是直和 $\mathbb H_{\mathbb Q}\oplus\mathbb H_{\mathbb Q}$，允许在两个分支上编排不同的原生门字。三个左乘 $L_i,L_j,L_{-k}$ 都能编译为两门：对所需的 $v=i,j,-k$，选 $u_c$ 使 $vu_c$ 的实部为 $1/2$，即在 $c$ 的相应虚坐标取与 $v$ 相反的号。于是 $u_a=vu_c$ 仍在八卦表内，固定任意右因子 $b$ 便有 $H_{a,b}H_{c,b}^{-1}=L_v$。原生门的逆同样在表内，因为 $(\bar u_c,\bar u_b)$ 的虚部符号同时取反。

在共同通道坐标中，新增的保相交换为 $P(z,w)=(w,z)$，两个分支都不额外乘相位。先交换再在第一通道执行编译出的 $L_i$，给 $B=\operatorname{diag}(L_i,I)P$；两通道分别执行刚才编译的 $L_j,L_{-k}$，给 $S=\operatorname{diag}(L_j,L_{-k})$。坐标式为

$$
B(z,w)=(iw,z),\qquad S(z,w)=(jz,-kw).
$$

直接计算得 $B^2(z,w)=(iz,iw)$、$B^4=S^2=-I$，以及 $SB=B^{-1}S$，后一个等式两边均把 $(z,w)$ 送到 $(-kw,-kz)$。由此 $B$ 的阶恰为八；两通道达到了[有理维数下界](#mirror-arc-octant-rational-klein-phase-dimension)。新加入的能力是相干交换与按路径标签实施门字。每次在单通道内实施的四元数旋转仍来自原有 64 门。 比较这里的周期须固定带符号提升。若要在装置中分辨 $B^4$ 与 $I$，或分辨 $S^2$ 与 $S^4$，让操作臂和相干恒等参考臂携带同一归一化载荷，以相同的正振幅进入经过同相标定的平衡合束器。符号为负时亮口概率为 $0$，符号为正时为 $1$。孤立载荷的射影读数在这几次返回时完全一致。

<a id="mirror-arc-octant-signed-arc-duration-invariant"></a>

**四次横向输运与两次喉道翻转到达同一带符号终点，沿圆弧走时也一样吗？** `MODEL / ARGUED` 对[有理双通道旋量](#mirror-arc-octant-native-two-channel-spin-clock)，取 $B(z,w)=(iw,z)$、$S(z,w)=(jz,-kw)$，于是 $B^4=S^2=-I$。额外指定计时模型：在实单位球 $S^7$ 上保留带符号的态，依次访问每一个门后状态，以最短大圆弧连接相邻状态，运动角速率至多为 $\omega>0$。允许为指定输入选择弧段。给定单位输入 $x$，两次 $S$ 的每段圆心角都是 $\pi/2$，因为 $S^\mathsf{t}=-S$。四次 $B$ 的每一段角度都是 $\theta=\arccos(x^\mathsf{t}Bx)$，由 $B$ 保持内积可知。故两路最短过点时长为 $T_S=\pi/\omega$ 与 $T_B=4\theta/\omega$。

置 $H=(B+B^\mathsf{t})/2$。由 $B^{-2}=-B^2$ 得 $H^2=I/2$，且 $\operatorname{tr}H=0$。实单位向量的 $x^\mathsf{t}Hx$ 取遍 $[-1/\sqrt2,1/\sqrt2]$，故 $T_B/T_S$ 取遍 $[1,3]$。等时恰在 $Hx=x/\sqrt2$ 时实现。$H$ 是有理矩阵，所以任何非零有理输入都不能精确落在这个特征空间中；有理单位点在球面稠密，仍可任意逼近等时。两路若要共用预先指定的时钟，可以等到较长路线到达；此时等候也占用时钟。

若输入限定为八条坐标轴与十四个四点仿射平面上的 $112$ 条有理符号线，可直接枚举 $x^\mathsf{t}Bx$。按 $0,1,2,3$ 对应 $1,i,j,k$，前四个坐标在左块，每个支撑以全部八种射影符号等权使用，结果 $1/2,0,-1/2$ 的重数依次为 $24,72,24$。于是表内的时长比分别为 $4/3,2,8/3$。即使终端输运严格相等，加入这个连续弧速率标定后，表中每一项都能读到时间差。该时长是规定状态空间轨迹的最短实验时长，物理固有时还需要独立度量。

<a id="mirror-arc-octant-pell-arc-clock-resolution"></a>

**以有理射影地址的平方范数计成本，四段与两段圆弧的时长能接近到何种精度？** `MODEL / ARGUED` 沿用[访问全部门后状态的弧速时钟](#mirror-arc-octant-signed-arc-duration-invariant)。令非零本原整数向量 $w\in\mathbb Z^8$ 标记一条输入直线，地址成本取 $N=w^\mathsf{t}w$，以 $x=w/\sqrt N$ 计算球面夹角。该直线的投影矩阵 $ww^\mathsf{t}/N$ 为有理。记 $K=w^\mathsf{t}Bw$ 及 $D=N^2-2K^2$，其中 $B(z,u)=(iu,z)$。由 $J=B+B^\mathsf{t}$ 满足 $J^2=2I$ 且 $J$ 有理，非零有理向量无法达到无理的极端特征值。因此 $D$ 是正整数。若 $K\ge0$，则 $\theta=\arccos(K/N)\in[\pi/4,\pi/2]$，且 $\cos(2\theta)=-D/N^2$，从而有精确误差式

$$
\frac{T_B}{T_S}-1=\frac2\pi\arcsin\frac{D}{N^2}\ \ge\ \frac2\pi\arcsin\frac1{N^2}.
$$

当 $K<0$ 时比值大于二，所列下界仍成立。用整数更新 $w\mapsto (I+J)w$ 即可在无穷多个实际地址成本上取等。因为 $(I+J)(J-I)=I$，本原性被保留。恒等式 $J^2=2I$ 推出 $(N,K)\mapsto(3N+4K,\,2N+3K)$，故佩尔差 $N^2-2K^2$ 不变。以坐标向量 $e_0$ 为种子依次得 $(1,0),(3,2),(17,12),(99,70)$，每次均有 $D=1$。故在该序列上 $N^2(T_B/T_S-1)\to2/\pi$。在全部本原地址上，这也给出同一量在 $N\to\infty$ 的下极限。$N$ 衡量描述输入直线的整数地址，递推是选取实验输入的规则；各次实验仍依原门字及统一弧速计时。

<a id="mirror-arc-octant-same-arcs-phase-clock"></a>

**若在完全相同的圆弧上同时读时钟和相位，趋于等时的两条路线还能保留半转相差吗？** `MODEL / ARGUED` 对[逐输入的最短圆弧时钟](#mirror-arc-octant-signed-arc-duration-invariant)，沿实际计时的每一段弧平行输运。用复结构 $C=(B-B^\mathsf{t})/\sqrt2$ 和球面联络 $\mathcal A_y(v)=\langle Cy,v\rangle_{\mathbb R}$。单位输入为 $x$，每个 $B$ 门的端点夹角均为 $\theta=\arccos\langle x,Bx\rangle\in[\pi/4,3\pi/4]$。以 $u=B^j x$ 为某段起点，单位切向量为 $v=(Bu-u\cos\theta)/\sin\theta$，最短弧为 $y(s)=u\cos s+v\sin s$、$0\le s\le\theta$。沿弧的联络值恒为 $\langle Cu,v\rangle$。由 $B=H+C/\sqrt2$、$H=(B+B^\mathsf{t})/2$ 对称且与 $C$ 对易，有 $\langle Cu,Hu\rangle=0$，所以该值恰为 $1/(\sqrt2\sin\theta)$。两段 $S$ 弧均沿 $u\cos s+Su\sin s$，由于 $SC=-CS$，其联络值为零。

两条路线都以 $-x$ 为终点。在圆周相位上各自扣除沿路联络积分，得到四段 $B$ 弧与两段 $S$ 弧的读数

$$
\Phi_B=\exp\!\left[C\left(\pi-\frac{2\sqrt2\,\theta}{\sin\theta}\right)\right],\qquad \Phi_S=-1,\qquad \frac{T_B}{T_S}=\frac{4\theta}{\pi}.
$$

取[佩尔地址](#mirror-arc-octant-pell-arc-clock-resolution) $N^2-2K^2=1$、$K\ge0$。此时 $\theta=\pi/4+\tfrac12\arcsin(N^{-2})$。实相角 $\beta_B=\pi-2\sqrt2\,\theta/\sin\theta$ 在 $\theta=\pi/4$ 取零，并且 $2\sqrt2\,\theta/\sin\theta$ 在该点的导数为 $4-\pi$。故 $N^2\beta_B\to-(4-\pi)/2$，同时 $N^2(T_B/T_S-1)\to2/\pi$。因此同一对实走弧线的时钟比趋于一，两路贝里相位的圆周距离却趋于 $\pi$。例如 $N=17$ 时，读者只需将 $\theta=\pi/4+\arcsin(1/289)/2$ 代入上式，就能在同一次路径选择下复算两个读数。这个实验采用给定的霍普夫相位联络与恒角速率。

<a id="mirror-arc-octant-clock-phase-resolution-readout"></a>

**观察者读到的偏差究竟按 $N^{-2}$ 还是 $N^{-4}$ 衰减？** `MODEL / ARGUED` 在[同路径相位实验](#mirror-arc-octant-same-arcs-phase-clock)中，令 $c=(4-\pi)/2$。佩尔输入上四段弧的微小几何相位为 $\beta_N=-c/N^2+o(N^{-2})$，两段弧的相位恒为半转。假定两臂到达同一时空波包模式、等幅平衡、可相干叠加，并允许在读出端加入已知相位 $\delta$。一次实验的和端口概率是 $p_\delta=(1-\cos(\beta_N+\delta))/2$。取 $\delta=0$ 时，该端口在零偏差参考上全暗，$N^4p_0\to c^2/4$。取 $\delta=\pi/2$ 时，$N^2(p_{\pi/2}-1/2)\to-c/2$。同一条路径因探测相位的选择而显出不同阶数；正交相位读数还保留了偏差的正负号。

在理想独立重复实验中，以全暗参考为零假设，报告“至少探到一次”可保持零误报。备择地址 $N$ 下，该事件在 $n$ 次后的概率是 $1-(1-p_0)^n$。要达到固定检出概率 $s\in(0,1)$，最小次数为 $\lceil\log(1-s)/\log(1-p_0)\rceil$，除以 $N^4$ 后趋于 $4\log(1/(1-s))/c^2$。若接口允许[同一模态的相干多轮拼接](#mirror-arc-octant-phase-reset-depth-pell)，选择最接近 $\pi/|\beta_N|$ 的奇数 $m$，则 $m\sim\pi N^2/c$，且 $m\beta_N\to-\pi$。奇数深度上的零偏差参考仍是暗端口，而备择输入的和端口概率趋于一。这里分别计数独立制备次数与一次相干保持期间的路线遍历次数。探测器暗计数、相干性衰减或未补偿的波包到达时差均需要另设模型。

<a id="mirror-arc-octant-shortest-arc-transcendental-phase-match"></a>

**最短弧的两种贝里输运能在哪里完全吻合，该输入能否用代数坐标精确制备？** `MODEL / ARGUED` 对[同一条实际弧上的时钟与输运](#mirror-arc-octant-same-arcs-phase-clock)，相位相同等价于 $2\sqrt2\,\theta/\sin\theta$ 是 $2\pi$ 的整数倍。该函数在 $[\pi/4,3\pi/4]$ 的端点取值 $\pi,3\pi$，严格递增，因为 $\sin\theta-\theta\cos\theta$ 从 $\theta=0$ 开始具有正导数 $\theta\sin\theta$（在该正角范围内）。故相位完全吻合只在唯一的角度 $\theta_0$ 发生，满足 $\sin\theta_0=\sqrt2\,\theta_0/\pi$。连续实输入可以取遍 $H=(B+B^\mathsf{t})/2$ 的整个瑞利商区间，故这个角度确有实输入实现。二分计算给出 $\theta_0\approx2.01031143$、$\cos\theta_0\approx-0.42550071$，两路此时的耗时比约为 $2.55960801$。

令 $a=\theta_0/\pi$。若 $a$ 为代数数，则 $\sin(\pi a)=\sqrt2 a$ 与 $\cos(\pi a)$ 都是代数数，从而 $e^{i\pi a}$ 也是代数数。盖尔丰德–施奈德定理应用于 $(-1)^a$、对数取 $i\pi$，迫使 $a$ 为有理数。于是 $e^{2\pi i a}$ 是单位根，$2\cos(2\pi a)=2-8a^2$ 是有理代数整数，必为 $-2,-1,0,1,2$ 之一。相应的 $a^2$ 只能是 $1/2,3/8,1/4,1/8,0$。在 $1/4\le a\le3/4$ 内，唯一有理候选 $a=1/2$ 与 $\sin(\pi a)=\sqrt2 a$ 不符。故 $a$ 为超越数。若 $\cos\theta_0$ 为代数数，$\sin\theta_0$ 也是代数数，则 $a=\sin\theta_0/\sqrt2$ 为代数数，矛盾。[盖尔丰德–施奈德定理的独立形式化](https://arxiv.org/abs/2603.24823)

任一非零实代数坐标向量 $w$ 的瑞利商 $w^\mathsf{t}Bw/(w^\mathsf{t}w)$ 均是代数数，故这个相位匹配切片无法用这样的坐标精确命中。稠密的有理地址可以逼近它。这里的唯一角由所选门、最短圆弧与霍普夫联络定义。与本书自指注意力参数的联系尚需另外的方程。

<a id="mirror-arc-octant-phase-reset-depth-pell"></a>

**把第三级输出交给下一级的第零层，单次几乎相等的时间与输运怎样随深度累积？** `MODEL / ARGUED` 在一个可复算的喉道接口上，令每次归一重整保留同一输入射线、相位参考与角速率 $\omega$，并沿[同一对圆弧同时计时和输运](#mirror-arc-octant-same-arcs-phase-clock)。把四步路线连续走 $m$ 轮作为一臂，把两步路线连续走 $m$ 轮作为另一臂。一次终点 $-x$ 使下一轮从同一射线起步，整体变号也保持联络；因此各臂的总时间相加，水平输运因子相乘。取佩尔地址代价 $N$，写 $\beta_N=\pi-2\sqrt2\,\theta_N/\sin\theta_N$、$\theta_N=\pi/4+\arcsin(N^{-2})/2$。两臂的绝对时间差与相对相位因子恰为

$$
\Delta T_m=\frac{2m}{\omega}\arcsin(N^{-2}),\qquad Z_m=(-1)^m e^{Cm\beta_N}.
$$

若 $N\to\infty$ 且 $m/N^2\to\lambda<\infty$，则 $\Delta T_m\to2\lambda/\omega$。沿固定奇偶性的深度序列，相对相位满足 $Z_m\to(-1)^m\exp[-C(4-\pi)\lambda/2]$。特别在 $m=o(N^2)$ 区域，绝对钟差趋零，但奇数次拼接保留半转，偶数次拼接趋于零相差。在 $m$ 与 $N^2$ 同阶时，每次趋零的计时误差累积到一个有限可测的时差。

上述 $\Delta T_m$ 测量两臂实际走弧的时间，止于任何额外补偿之前。若要比较相干端口，还需一台使波包同时到达且处于同一时空模式的平衡重合装置。例如相干缓冲较快的一臂，将补偿引入的相位测出并抵消，使耦合器处的相对因子仍为 $Z_m$。两臂等幅且出入口相位已标定时，和端口的概率是 $(1+\operatorname{Re}Z_m)/2$。在同一平衡读出中，若重整留下了持续存在且能完全区分两臂的正交记录，忽略记录就使交叉项为零，和端口概率为 $1/2$。这些读数分别需要相位保持与保留可区分记录的接口约定。仅给出 $L=3$ 接到 $L'=0$ 的地址等价，还需说明重整对相位和记录做什么。

<a id="mirror-arc-octant-paired-zero-throat-phase-port"></a>

**零点配对后，能从一个始终非负的端口读数辨认跨喉道的几何相位吗？** `MODEL / ARGUED` 对[拼接了 $m$ 次的两条圆弧路线](#mirror-arc-octant-phase-reset-depth-pell)，取相对相位 $Z_m=(-1)^m e^{im\beta_N}$，在选定的复坐标里以 $i$ 表示 $C$ 的作用。给一臂额外接入频标 $X>1$，对每个共轭零点对 $\tfrac12\pm i\gamma$ 分别加入相位 $\pm\gamma\log X$。等幅相干重合后，取两个和端口概率的算术平均，得到

$$
P_{m,N,X}(\gamma)=\frac{|1+Z_m X^{i\gamma}|^2+|1+Z_m X^{-i\gamma}|^2}{8}
=\frac12+\frac{\operatorname{Re} Z_m}{2}\cos(\gamma\log X).
$$

左边的平方和直接给出 $0\le P\le1$。配对使相位的实部成为唯一系数。对正纵坐标按重数计，使用[书中引用的经典 RH 冻结定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)与[固定频率兰道公式](#mirror-arc-octant-pell-prime-landau-readout)，$X=2$ 时按零点数取平均所得极限为 $1/2$。 对任意固定 $X>1$，令 $\Lambda(X)=\log p$ 当 $X=p^k$、$p$ 为素数且 $k$ 为正整数，其他 $X$ 取零。固定基数兰道公式给出 $\sum_{0<\gamma\le Y}X^\rho=-Y\Lambda(X)/(2\pi)+O_X(\log Y)$。经典临界线定理给出 $X^\rho=\sqrt X\,X^{i\gamma}$，取实部并代入端口概率，得到

$$
\frac{1}{Y}\sum_{0<\gamma\le Y}(P_{m,N,X}(\gamma)-1/2)
=-\frac{\Lambda(X)}{4\pi\sqrt X}\operatorname{Re}Z_m+O_X(\log Y/Y).
$$

任意 $m,N$ 下有限和就能提出系数 $\operatorname{Re}Z_m/2$，其绝对值不超过 $1/2$。故对固定频标，余项关于地址与拼接深度一致。在 $Y,N\to\infty$、$m/N^2\to\lambda<\infty$ 和固定深度奇偶性时，主项中的 $\operatorname{Re}Z_m$ 趋于 $(-1)^m\cos((4-\pi)\lambda/2)$。换成佩尔频标 $X=3+2\sqrt2$ 时，固定基数不是整数素数幂，故相同高度漂移为零。这样，正性由两臂的平方和保证，去均值后读到的漂移却随素数幂频标与喉道相位而改变符号或消失。实验另行规定了频标与平衡重合装置。

<a id="mirror-arc-octant-thue-morse-landau-clock-drift"></a>

在零点配对端口，反转读出极性会改变信号符号。利用这一性质安排切换顺序，可以将素数信号与探测器的背景漂移分开。

**六位观察地址能在多大程度上区分兰道素数信号与探测器自身的漂移？** `MODEL / ARGUED` 对[配对零点端口](#mirror-arc-octant-paired-zero-throat-phase-port)，固定两臂相位 $Z$ 与底数 $X>1$，理想的去均值信号为 $a_\gamma=(\operatorname{Re}Z/2)\cos(\gamma\log X)$。在同一纵坐标 $\gamma$ 上重复制备，按地址 $0\le j<2^r$ 的二进制数位和取符号 $s_j=(-1)^{s_2(j)}$。用已校准的参考相位 $0$ 或 $\pi$ 实现这个符号。设第 $j$ 个期望读数为 $q_{\gamma,j}=b_\gamma(jh)+s_j a_\gamma$，其中 $h>0$ 是相邻读数的时间间隔。加性背景 $b_\gamma$ 可随零点改变，在同一帧中独立于参考符号。六位地址给出 $r=6$ 的外部读出顺序。

把读数乘回 $s_j$ 再取帧平均。信号 $a_\gamma$ 完整保留，背景变为 $2^{-r}\prod_{k=0}^{r-1}(I-T_{2^kh})b_\gamma(0)$，其中 $T_d b(u)=b(u+d)$。每个差分使多项式降一次，因此次数小于 $r$ 的背景精确消去。若帧内 $|\partial_u^r b_\gamma|\le M_r$，逐个差分积分可得余量的锐上界

$$
|\widehat a_\gamma-a_\gamma|\le M_r h^r\,2^{r(r-1)/2-r}.
$$

模型中的背景取 $M_r u^r/r!$ 时可取等。六十四次读数消去所有至多五次的多项式漂移，余量至多 $512M_6h^6$；四次读数的对应常数是 $M_2h^2/2$。所有结论针对期望读数，光子计数噪声另行进入误差。

按重数计正纵坐标，记个数为 $N(Y)$。将去背景信号求和并除以高度 $Y$，则仪器偏差至多为单帧误差上界的 $N(Y)/Y$ 倍。因为 $N(Y)/Y\sim(\log Y)/(2\pi)$，对固定 $r$ 和统一的导数界，$M_r h^r\log Y\to0$ 足以保留固定底数兰道公式的极限；若各帧背景取上述同号取等多项式，此条件在该误差类中也是最坏情形所需的。读出标签只规定相位的切换时刻。要由具体旋子门合成这些相位切换，还需给定门与仪器的接口。

在固定高度 $Y$ 上可以实际否证这一校准。独立标定 $Z$ 和导数上界 $M_6$，从区间包络的零点表计算参考量 $S_Y=(\operatorname{Re}Z/2Y)\sum_{0<\gamma\le Y}\cos(\gamma\log X)$。将信号测量与 $S_Y$ 的参考区间比较，将该区间两端各扩宽 $512M_6h^6N(Y)/Y$。若独立重复制备得到的测量置信区间与扩宽区间不交，则该置信水平的观察挑战了所标定的加性漂移模型；估计 $Z$ 或 $M_6$ 产生的误差也须计入联合覆盖。兰道极限与有限和的差另有高度截断误差。一个随相位开关同步变化的偏置 $c s_j$ 会在解调后完整保留为 $c$，仅凭这一帧无法将它与真实信号分开。 另做空白对照，只将理想配对端口对比度独立校准至零（例如取 $\operatorname{Re}Z=0$）。实际的 $0/\pi$ 相位切换、数位和顺序、脉冲间距、探测读出与解调均与信号实验一致。取重复制备的空白读数的置信区间，与以零为中心、包含空白自身允许漂移和校准误差的参考范围比较。两区间不交才在所报置信水平下挑战空白模型；若误差限本身由数据估计，使用测量与误差限的联合覆盖概率。若由空白推断信号实验中的开关偏置，还须独立核实两次运行具有相同的仪器耦合。

<a id="mirror-arc-octant-gray-three-tap-phase-readout"></a>

**六十四格观察帧若每次只换一个地址位，怎样在硬件地址上实现五次漂移消除？** `MODEL / ARGUED` 让时刻 $j=0,\ldots,63$ 访问反射格雷码 $g(j)=j\mathbin{\mathrm{xor}}\lfloor j/2\rfloor$。相邻地址只差一位，最后的 $100000_2$ 也只差一位就可回到起点。记最低位为编号零。在地址线上施加一个奇偶掩码 $w$，符号为 $(-1)^{w\cdot g(j)}$，点积按模二计算。其在时间索引的二进制位上的掩码是 $v_i=w_i\mathbin{\mathrm{xor}}w_{i-1}$，其中 $w_{-1}=0$。解调系数的生成多项式为

$$
\sum_{j=0}^{63}(-1)^{w\cdot g(j)}z^j=\prod_{i=0}^{5}(1+(-1)^{v_i}z^{2^i}).
$$

在 $z=1$ 处零点的阶数恰为 $v$ 中的 $1$ 的个数 $k$。因为 $(z\partial_z)^n z^j=j^n z^j$，恰好能消去所有低于 $k$ 次的时间多项式。逐位求逆可知唯一实现 $k=6$ 的奇偶掩码是 $w=010101_2=21$，即只取格雷位 $0,2,4$ 的异或。于是这个三输入相位开关复现[按时间索引数位和的六阶消除](#mirror-arc-octant-thue-morse-landau-clock-drift)。取全部六个格雷位反而得到 $v=000001_2$，其符号只是逐拍交替。

在无状态布尔读出中，三个地址位也是最少的。只读取两个位时，消去常数项就要求四行布尔值中两正两负，因为格雷码遍历全部地址。这样的六种符号表全是某个非空位子集的奇偶函数或其取反。故对应掩码最多有两个 $1$，而 $v$ 最多有四个 $1$，不足以得到六阶零点。这个最小性针对等间隔访问、等权解调且仅由当拍格雷位决定开关的接口；若仪器自带时钟状态，需要重新核算输入成本。

<a id="mirror-arc-octant-randomized-polarity-prime-clock"></a>

**保持脉冲间距固定，还能抑制高度归一化读数中的残余漂移吗？** `MODEL / ARGUED` 沿用[数位和相位切换](#mirror-arc-octant-thue-morse-landau-clock-drift)。按重数将高度 $Y$ 以内的正零点逐次编号为 $\gamma_i$，$1\le i\le N(Y)$；纵坐标相同的两次出现也使用两帧。以第 $i$ 帧为单位投掷符号 $\epsilon_i$，发送 $\epsilon_i s_j$ 并以同一符号解调。令 $e_i=2^{-r}\sum_j s_j b_i(jh)$ 且 $|e_i|\le B$，则解调的条件平均端口读数为 $a_i+\epsilon_i e_i$。固定基线时，使用独立同分布的公平符号。容许基线依赖以往记录时，把全部以往记录和本次余量 $e_i$ 都纳入本轮掷签前的信息 $\mathcal F_{i-1}$，要求 $\Pr(\epsilon_i=1\mid\mathcal F_{i-1})=\Pr(\epsilon_i=-1\mid\mathcal F_{i-1})=1/2$。

对任意实数 $\lambda$，逐帧都有 $\mathbb E[\exp(\lambda\epsilon_i e_i)\mid\mathcal F_{i-1}]=\cosh(\lambda e_i)\le\exp(\lambda^2B^2/2)$。按时间顺序反复取条件期望，总矩母函数至多为 $\exp(N(Y)\lambda^2B^2/2)$。对正负两侧分别用指数界并优化 $\lambda$，在 $0<\delta<1$ 时以至少 $1-\delta$ 的概率得到

$$
\left|\frac1Y\sum_{i=1}^{N(Y)}\epsilon_i e_i\right|
\le\frac{B}{Y}\sqrt{2N(Y)\log(2/\delta)}.
$$

各帧条件均值为零，其交叉二阶矩为零，所以均方根至多为 $B\sqrt{N(Y)}/Y$，固定 $B$ 时随高度趋零。六十四拍确定性切换可先将光滑漂移压到 $B=512M_6h^6$。取 $Y=\gamma_{100000}\approx74920.827498994$ 包含前 $100000$ 个正纵坐标，在至少 $95\%$ 概率下误差上界约为 $0.011465B$。这项误差来自随机参考符号，光子计数另外引入采样误差。[零点表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

若背景直接响应本轮参考符号，可在零背景上构造 $b_i(jh)=\epsilon_i s_j b_*$，其中 $0<|b_*|\le B$。则 $e_i=\epsilon_i b_*$ 仍满足同一余量界，解调后每帧误差却恒为 $b_*$，累积的高度归一化偏移精确等于 $b_*N(Y)/Y$。按相同开关次序运行的空白参考可用于检验这种响应。独立掷签是另设的仪器资源。

<a id="mirror-arc-octant-finite-photon-prime-sign"></a>

**前十万个正零点的有限读数，在多大背景偏差与计数噪声下还能分辨一次和两次过喉道？** `MODEL / ARGUED` 对[每个零点独立随机反转读出相位](#mirror-arc-octant-randomized-polarity-prime-clock)的帧，令 $L=2^r$，其中 $r\ge1$ 为整数，$K$ 为正整数。第 $j$ 个位置记录 $K$ 次条件独立的伯努利点击，概率为 $1/2+b_{\gamma j}+\epsilon_\gamma s_j a_\gamma$。假定这些概率在两种符号下都合法，并且给定帧设置与此前记录后，本帧所有 $LK$ 次点击条件独立。帧内整个背景数组在本次公平硬币揭晓前选定，解调后的背景系数 $e_\gamma=L^{-1}\sum_j s_j b_{\gamma j}$ 满足 $|e_\gamma|\le B$。以每个位置的平均点击代替期望，形成解调值 $\widehat a_\gamma$。因为 $\sum_js_j=0$，常数 $1/2$ 消去。

给定硬币和历次记录后，$LK$ 个带符号的有界点击按 $1/(LK)$ 加权。赫夫丁矩母函数界给出中心化计数误差的方差代理 $1/(4LK)$。再对硬币取期望，背景项 $\epsilon_\gamma e_\gamma$ 的方差代理至多 $B^2$。依次对条件矩母函数取期望，任意 $0<\delta<1$ 下得到至少 $1-\delta$ 置信水平的误差界

$$
\left|\frac1Y\sum_{0<\gamma\le Y}(\widehat a_\gamma-a_\gamma)\right|
\le\frac{\sqrt{2N(Y)\log(2/\delta)}}{Y}\sqrt{B^2+\frac1{4LK}}.
$$

在地址代价 $17$ 的佩尔实验中，将素数底 $X=2$ 的相干对比度用已校准因子 $1/2$ 衰减，取 $a_\gamma=\operatorname{Re}Z_m\cos(\gamma\log2)/4$。允许每个 $|b_{\gamma j}|\le1/8$，故 $B=1/8$ 可用。取奥德里兹科表前 $100000$ 个正零点，对每行施加 $3\cdot10^{-9}$ 半径，以最后纵坐标作分母，区间运算给出一次和两次路线的理想高度读数分别在 $[0.019493124,0.019493126]$ 与 $[-0.019493061,-0.019493059]$。每个路线取 $L=64$、$K=1$，在两项各分配失败概率 $0.025$ 后，误差半径均小于 $0.001747$。因此在给定仪器模型下，两次读数同时取得上述正负符号的概率至少为 $95\%$，每个路线使用 $6{,}400{,}000$ 次制备。区间值来自零点表，置信界描述假想仪器的采样。[零点表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

<a id="mirror-arc-octant-gaussian-mode-visibility"></a>

**如果两条弧线的到达时差没有补偿，有限脉宽会遮掉多少相位读数？** `MODEL / ARGUED` 沿用[喉道拼接的实际遍历时差与霍普夫相位](#mirror-arc-octant-phase-reset-depth-pell)。额外指定一个理想探测模型，两臂波包有相同实高斯包络，归一化振幅为 $f(u)=(2\pi\sigma^2)^{-1/4}e^{-u^2/(4\sigma^2)}$，强度的时间标准差为 $\sigma>0$。除几何相位以外的载波相位已校准。两臂等幅进入平衡重合器，探测器积分全部到达时刻。配方积分给出平移 $d$ 后两包络的内积 $V(d)=e^{-d^2/(8\sigma^2)}$。因此经过 $m$ 轮时，和端口的精确概率为

$$
p_m=\tfrac12\left[1+(-1)^m e^{-\Delta T_m^2/(8\sigma^2)}\cos(m\beta_N)\right].
$$

取佩尔输入，记 $c=(4-\pi)/2$。已知 $N^2\beta_N\to-c$ 且 $N^2\Delta T_1\to2/\omega$。一次通过后，$N^4p_1\to c^2/4+1/(4\omega^2\sigma^2)$。因而仅凭一个固定脉宽的弱暗端口信号，几何相位与到达时差会进入同阶系数。采用两个已知脉宽并保持其余制备相同，可从对 $\sigma^{-2}$ 的直线读出截距与斜率。

沿奇数深度并令 $m/N^2\to\lambda$，和端口的极限变为 $[1-e^{-\lambda^2/(2\omega^2\sigma^2)}\cos(c\lambda)]/2$。最高可见的该端口概率出现在 $\pi/(2c)<\lambda<\pi/c$ 中，唯一解满足 $\tan(c\lambda)=-\lambda/(c\omega^2\sigma^2)$。在此区间正切严格递增、右侧严格递减。第一段负余弦瓣的后半段中衰减和余弦绝对值均递减，后续负瓣在同相位处的包络更小。这个最优深度由波包模型与角速率共同决定。

<a id="mirror-arc-octant-three-probabilities-route-identification"></a>

**三次端口概率读数能否分清到达时差、相位与路径记录？** `MODEL / ARGUED` 用[高斯到达模式](#mirror-arc-octant-gaussian-mode-visibility)比较两臂。令未读路径记录的重叠模为 $0<h\le1$，其相角和相干参考的相角均已标定。对两种已知脉宽 $0<\sigma_1<\sigma_2$，设记录重叠和时差 $d$ 均保持不变。将已知的深度奇偶符号吸收入参考相位，记待测路线相位为 $\beta$。在参考偏移 $\delta$ 下，从和端口的准确概率 $p$ 形成对比度 $D=2p-1$。于是 $D_j(\delta)=A_j\cos(\beta+\delta)$，其中 $A_j=h\exp[-d^2/(8\sigma_j^2)]$。

先取 $D_1(0)$ 和 $D_1(-\pi/2)$，它们组成复数 $z_1=D_1(0)+iD_1(-\pi/2)=A_1e^{i\beta}$，可读出 $\beta$ 模 $2\pi$ 和 $A_1=|z_1|$。再用第二个脉宽，按前一次结果选择 $\delta=-\arg z_1$，第三个读数即为 $A_2$。因此

$$
d^2=\frac{8\log(A_2/A_1)}{\sigma_1^{-2}-\sigma_2^{-2}},\qquad h=A_1\exp[d^2/(8\sigma_1^2)].
$$

这是三种设置各自的概率，估计每个概率需要重复制备。对这个三参数模型，从两个**预先固定**的概率读数无法在参数开集上连续且一一地编码 $(\beta,|d|,h)$。在一个局部相角坐标中将两个读数组成映射，再补第三坐标零。若此连续映射在三维开集上单射，区域不变性定理要求其像在三维中开，与像落在平面中矛盾。所有时宽下的可见度都只依赖 $d^2$，若要恢复延迟符号还要引入到达时间顺序参考。若 $h=0$，所有设置的对比度都为零，路线相位也无法由此读出。

<a id="mirror-arc-octant-temporal-mode-uncertainty-dark-port"></a>

**在相同脉冲时宽下，哪种波形能把到达时差引入的暗端口计数压到最低？** `MODEL / ARGUED` 保留[有限脉宽实验](#mirror-arc-octant-gaussian-mode-visibility)的角速率 $\omega$、平衡探测与全时间积分。令两臂共用归一化包络 $f\in H^1(\mathbb R)$，其强度时间方差为 $0<\sigma^2<\infty$。采用核为 $e^{-iku}$ 的幺正傅里叶变换，以每单位时间的弧度为频率单位。将频谱密度 $|\widehat f(k)|^2$ 的平均频率 $\mu$ 标定出去，取方差 $v=\int(k-\mu)^2|\widehat f(k)|^2\,dk$。对相对到达延迟 $d$，校准后的重叠为

$$
V(d)=\int e^{-i(k-\mu)d}|\widehat f(k)|^2\,dk=1-vd^2/2+o(d^2).
$$

频谱二阶矩有限就可两次对特征函数求导。在佩尔地址 $N$ 上，记 $c=(4-\pi)/2$，则 $N^2\beta_N\to-c$、$N^2d\to2/\omega$。代入单轮和端口概率 $p_1=(1-\operatorname{Re}(e^{i\beta_N}V(d)))/2$，得

$$
\lim_{N\to\infty}N^4p_1=\frac{c^2}{4}+\frac{v}{\omega^2}
\ \ge\ \frac{c^2}{4}+\frac{1}{4\omega^2\sigma^2}.
$$

为核对锐性，将时间均值移到零并除去载波，记所得包络为 $g$。普朗歇尔等式给出 $\|g'\|^2=v$，分部积分给出 $2\operatorname{Re}\langle g',ug\rangle=-1$，可先用光滑截断再取极限。因此对实数 $a$ 有 $0\le\|g'+aug\|^2=v-a+a^2\sigma^2$。取 $a=1/(2\sigma^2)$ 即得所示下界。等号要求 $g'+ug/(2\sigma^2)=0$，归一化解正是无啁啾高斯包络，容许整体相位、时间平移与已标定的载频。时宽约束因而给出所有这些准备的同一锐误差底。

<a id="mirror-arc-octant-delay-resolution-record-visibility"></a>

**有限计数下，残留的路径记录怎样改变微小时差的可分辨尺度？** `MODEL / ARGUED` 采用[两种高斯脉宽的观测模型](#mirror-arc-octant-three-probabilities-route-identification)，已知并补偿路线相位。每次独立制备给出一个伯努利端口读数。允许根据已读结果选择参考相位与脉宽，但所有可用脉宽均大于某个固定的 $\sigma_{\min}>0$。先令未知的记录可见度 $h$ 位于已知紧区间 $[h_0,h_1]\subset(0,1)$，并在各设置间保持不变。用延迟为 $d$ 的分布与相同 $h$、延迟零的分布比较，任一设置的点击概率之差不超过 $h_1d^2/(16\sigma_{\min}^2)$，因为 $1-e^{-x}\le x$。两种概率都在 $(1-h_1)/2$ 与 $(1+h_1)/2$ 之间。伯努利相对熵上界 $D(p\Vert q)\le(p-q)^2/[q(1-q)]$ 和条件相对熵链式法则表明，$n$ 次观测的总相对熵为 $O(nd^4)$，对上述自适应设置也成立。因此若 $nd^4\to0$，品斯克不等式给出总变差距离趋零，两个假设无法以固定的成功优势区分。

取两个固定且不同的脉宽，用已校准的同相读出，每个脉宽各占一半样本。两个期望概率在零延迟时相等，其差在 $d\to0$ 时的绝对值为 $h|\sigma_1^{-2}-\sigma_2^{-2}|d^2/16+O(d^4)$。样本均值之差的标准差为 $O(n^{-1/2})$，故已指定备择延迟下，若 $nd^4\to\infty$，依据 $h_0$ 取阈值就可使两类错误趋零。这样，未知的固定可见度也允许分辨阶 $n^{-1/4}$ 的局部阈值尺度。

在 $h=1$ 的另一种已校准制备中，零延迟处可以设一个完全暗端口。此时 $p_d=(1-e^{-d^2/(8\sigma^2)})/2\sim d^2/(16\sigma^2)$，至少一次点击的概率为 $1-(1-p_d)^n$。固定检出概率仅需 $n$ 与 $d^{-2}$ 同阶。上述指数对应固定时宽范围、独立制备、理想探测及已知相位；它们把小延迟本身与探测概率对小延迟的灵敏度分别量化。

<a id="mirror-arc-octant-zero-sign-memory-route-test"></a>

**把观察者的零点记忆缩成一位，还能保住多少辨路能力？** `MODEL / ARGUED` 从高度 $Y$ 内按重数列出的正纵坐标中等概率抽取一个 $\gamma$，令 $x_\gamma=\cos(\gamma\log2)$。在[两种拼接深度的配对零点端口](#mirror-arc-octant-paired-zero-throat-phase-port)上采用已标定的半对比度，假设单次点击的条件概率为 $\Pr(D=1\mid \gamma,m)=1/2+u_m x_\gamma$，其中 $u_m=\operatorname{Re}Z_m/4$，$m=1,2$ 等先验。用横线表示所选有限表的算术平均。只留点击位时，两种伯努利分布的总变差距离是 $|u_1-u_2||\overline{x}|$。保留完整纵坐标与点击位时，总变差距离为 $|u_1-u_2|\overline{|x|}$。两个等先验假设的最优成功率各为 $(1+\mathrm{TV})/2$。

要在单次读数达到后一成功率，观察者只需在读取纵坐标时标记 $x_\gamma$ 的正负。当 $x_\gamma<0$ 就翻转点击位，随后只存这一位。给定路线 $m$，输出位的边际点击概率恰为 $1/2+u_m\overline{|x|}$。因此该一位记录达到完整标签的单次最优成功率。这里比较的是等先验的单次辨路；多次读数的似然还取决于 $|x_\gamma|$。

固定地址使 $u_1,u_2$ 不随 $Y$ 改变。冻结的经典 RH 与固定底数兰道公式给出 $\overline{x}\sim-\log2/(\sqrt2\log Y)$，零点相位按计数等分布给出 $\overline{|x|}\to2/\pi$。若 $u_1\ne u_2$，丢弃标签时成功率趋于 $1/2$，保留上述翻转位则趋于 $1/2+|u_1-u_2|/\pi$。在佩尔地址 $N=17$ 的前十万个正零点表上，取 $\theta=\pi/4+\arcsin(1/289)/2$、$\beta=\pi-2\sqrt2\,\theta/\sin\theta$、$u_m=(-1)^m\cos(m\beta)/4$。对表中各纵坐标给 $3\cdot10^{-9}$ 半径，区间运算把两种成功率分别包在 $[0.514604385,0.514604388]$ 与 $[0.655138142,0.655138145]$，并核实所有余弦的符号都确定。这是给定读出模型的最优成功率；真实辨路还须具有已标定的频标与端口。[零点表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

<a id="mirror-arc-octant-all-prior-likelihood-register"></a>

在等先验权重下，一位即可记录最优判决。若观察者在读数之后再选先验，寄存器就要保留决定新判决阈值的似然比。

**如果路线先验在记录封存之后才指定，前十万个零点的一次观测究竟要留多少位？** `MODEL / ARGUED` 保留[等先验单次辨路实验](#mirror-arc-octant-zero-sign-memory-route-test)的同一物理观测，只改变读出任务。令 $z=(2D-1)\cos(\gamma\log 2)$。两条路线的单次似然比为 $L(z)=(1+2u_2z)/(1+2u_1z)$，其中 $u_2>u_1$，且 $|u_m|\le1/4$。其导数为 $2(u_2-u_1)/(1+2u_1z)^2>0$。对任意非退化先验 $\pi_1,\pi_2$ 和零一损失，完整记录的最优决策是比较 $L(z)$ 与 $\pi_1/\pi_2$。

若两个不同的 $z$ 被编码为同一条记录，可把先验赔率严格选在两个似然比之间。两结果在两条路线下均有正概率，完整数据上的最优决定相反，合并后就产生严格正的贝叶斯损失。允许随机编码时，两个值的输出支撑仍须互不相交，否则对共同输出可作相同论证。反之，存下 $z$ 的排序编号就能在事后履行任意先验阈值。因此最小记录字母数恰为不同 $z$ 的个数。这一结论假定封存后只能访问编码结果；观测时已经给定先验，就只需存该先验的决定。

`CERT / NUM` 对奥德里兹科表各行先取 $3\cdot10^{-9}$ 输入半径，以 128 位 Arb 算术求 $|\cos(\gamma_j\log2)|$。全部区间严格为正。按下端点排序，用扫描线比较当前下端点与所有尚未结束的区间上端点，得到 $30$ 对重叠，涉及 $60$ 个索引。仅对这 $60$ 个一基索引用 FLINT 的 `acb.zeta_zero(j).imag` 重算纵坐标，逐项核对新旧纵坐标区间相交，然后重新计算绝对余弦并扫描。最终全部 $100000$ 个绝对值区间两两分离。两种点击都可发生，故共有 $200000$ 个有符号似然层级，定长无损决策记录的锐下界为 $\lceil\log_2 200000\rceil=18$ 位。这里的“无损”要求同一份记录对事后指定的每个先验都保留完整观测的最优成功率。[零点表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1) · [FLINT 编号零点](https://flintlib.org/doc/acb_dirichlet/zeta-zeros.html#acb_dirichlet_zeta_zero)

<a id="mirror-arc-octant-six-bit-all-prior-risk-bound"></a>

**只留一个六位门地址，能将事后选先验的辨路损失控制到多少？** `MODEL / ARGUED` 使用[需要保留全部似然阈值的单次观测](#mirror-arc-octant-all-prior-likelihood-register)。在 $200000$ 个有符号读数 $z$ 上取均匀参考分布 $Q$，则路线 $m$ 的分布相对于 $Q$ 的密度为 $1+2u_mz$。事后给定先验时，两条加权密度之差是 $w(z)=\pi_2-\pi_1+bz$，其中 $b=2(\pi_2u_2-\pi_1u_1)$，且 $|b|\le1/2$。把 $z$ 编入连续区间，完整读数与只读区间号的最优成功率之差为

$$
\tfrac12\sum_I Q(I)\big(\mathbb E_I|w|-|\mathbb E_I w|\big).
$$

空区间可省略。因为 $w$ 是一次函数，至多一个区间同时含有严格异号的 $w$。若该区间宽为 $d$，其条件均值记为 $\mu=\mathbb E_I z$，由三角不等式，上述括号至多为 $|b|\mathbb E_I|z-\mu|$。区间支撑给出 $\operatorname{Var}_I(z)\le d^2/4$，从而 $\mathbb E_I|z-\mu|\le d/2$。因此总损失至多是该区间的 $|b|Q(I)d/4$。

取 $K=32$，先将 $[-1,1]$ 等分为 $K$ 段，再把有序的 $200000$ 个读数每 $6250$ 项分为一组，各组之间选一个切点。合用两套切点至多得到 $2K-1=63$ 段，每段宽至多 $2/K$，参考质量至多 $1/K$。封存时用六位数记录段号，事后按段内两条路线的总概率应用所指定的先验。于是对所有先验，成功率相对完整读数的损失均不超过 $1/(4K^2)=1/4096$，即约 $0.02442$ 个百分点。该数是保证上界；实际损失可按上式逐段计算。一次等先验任务、任意先验完全无损任务与允许这一误差的任务，对同一物理记录提出了三种不同的存储要求。

<a id="mirror-arc-octant-worst-prior-bin-calibration"></a>

**六位压缩最容易在哪个先验下损失辨路率？** `MODEL / ARGUED` 对[按区间宽度和质量共同划分的六位记录](#mirror-arc-octant-six-bit-all-prior-risk-bound)，设 $\Delta=u_2-u_1>0$、$s=u_1+u_2$。当路线先验的决策阈值为 $t\in[-1,1]$ 时，$\pi_2=(1+2u_1t)/(2+2st)$，加权密度之差为 $\Delta(z-t)/(1+st)$。设阈值所在的区间为 $I$、其 $Q$ 条件均值为 $\mu$。若 $t\le\mu$，压缩损失是 $\Delta Q(I)\mathbb E_I[(t-z)_+]/(1+st)$；若 $t\ge\mu$，把正部换成 $(z-t)_+$。在第一种情形每个非零项随 $t$ 递增，在第二种情形每个非零项随 $t$ 递减，因为决定导数符号的因子 $1+sz$ 始终为正。因此该段最坏先验的阈值可直接取在 $\mu$，总损失的精确上确界为

$$
\max_{I:Q(I)>0}\frac{\Delta\,Q(I)}{2(1+s\mu_I)}\,\mathbb E_I|z-\mu_I|.
$$

完全在读数范围之外的阈值产生零损失。该公式对任何已知的连续区间分割都成立，可以用它核对某个特定编码的性能。

`CERT / NUM` 对同一份 $200000$ 个有符号层级，先用编号零点消除全部区间排序歧义，再按从零起算的排名 $i$ 与取值共同归类为 $(\lfloor i/6250\rfloor,\lfloor16(z+1)\rfloor)$，在端点处将第二指标限制在 $0,\ldots,31$。128 位 Arb 核验每个点的第二指标唯一。共得 $62$ 个非空组。各组分别求 $\mu_I$、绝对偏差之和与上式的区间包络，再分别取最大上端点和最大下端点，给出的最坏成功率损失在 $[0.00010600266,0.00010600271]$ 内，约 $0.01060027$ 个百分点。该结果衡量的是此六位编码相对完整标签的损失，对同一物理探测器适用。

<a id="mirror-arc-octant-minimax-sixty-four-contiguous-gates"></a>

**如果观察者能移动六十四个门的判别边界，最坏先验下还要损失多少？** `MODEL / ARGUED` 在[前述双路线单次读出](#mirror-arc-octant-worst-prior-bin-calibration)中，把 $n=200000$ 个等参考权重的有符号读数按大小排序。允许观测前设定至多 $64$ 个连续排名区间，由六位地址记录所属区间，观测后才指定先验。对固定先验，单段 $I$ 的辨路损失为

$$
\min\left\{\frac1n\sum_{i\in I}(w_i)_+,\frac1n\sum_{i\in I}(-w_i)_+\right\},
\qquad w_i=\pi_2(1+2u_2z_i)-\pi_1(1+2u_1z_i).
$$

两项均随区间扩展而不减。对先验取上确界，单段代价 $C(I)$ 仍随包含关系单调。由于同一先验只有一处符号阈值，整套编码的最坏损失等于各段 $C(I)$ 的最大值。给定容差 $\varepsilon$，从最左侧未编码排名开始，取满足 $C(I)\le\varepsilon$ 的最长连续前缀，重复直到覆盖全表。每走一步，贪心所及至少与任一可行分段一样远。这由归纳得到，因为可行方案下一段去掉已经覆盖的前缀后，剩余部分仍可行。故此算法同时给出可用的编码和门数不足的判据。

`CERT / NUM` 沿用已核序的零点表与 $N=17$ 的端口标定，令 $D=2^{40}$，将 $z_i,u_1,u_2$ 的区间中点舍入为 $Z_i/D,U/D,V/D$。逐项核验整数序列非降、读数误差小于 $5\cdot10^{-9}$、端口系数误差小于 $2\cdot10^{-12}$。对任一先验，每个 $w_i$ 的变化小于 $3\cdot10^{-9}$，因为 $|u_m|\le1/4$、$|Z_i/D|\le1$。正、负部和取小值均保持这个逐点误差界，按参考质量加权后，全编码损失及其极小极大值的误差也至多 $3\cdot10^{-9}$。

下面的整数运算可复核门数判据。设段内元素数为 $m$、整数和为 $S$；统计 $mZ_i\le S$ 的项数 $k$ 与对应整数和 $A$。由段内均值处的最坏损失公式，网格上的单段代价为 $(V-U)(kS-mA)/[n(mD^2+(U+V)S)]$。用整数前缀和计算此式并对最长前缀作二分搜索。容差 $2861942/10^{11}$ 时，六十四步只覆盖前 $199999$ 项；将分子加一便覆盖全部 $200000$ 项。计入上述输入误差，真实有限表上最优的最坏损失介于 $0.002861642$ 与 $0.002862243$ 个百分点。这个范围对应按似然排序、确定性地分配连续区间的六位观察者。

<a id="mirror-arc-octant-two-zero-record-comparison"></a>

**第二个零点标签何时改变最优辨路决定？** `MODEL / ARGUED` 在[一次读数的符号校正](#mirror-arc-octant-zero-sign-memory-route-test)模型中，对同一路线 $m$ 有放回地独立抽两枚零点，各测一次。令 $t_i=|\cos(\gamma_i\log2)|$，用 $y_i=+1,-1$ 表示经过符号校正的点击，条件概率为 $(1+2u_m y_it_i)/2$。给定两枚标签，记 $\Delta=|u_2-u_1|$、$s=u_1+u_2$。将两个路线的联合似然相减，再对四种 $(y_1,y_2)$ 取绝对值求和，得到等先验最优成功率

$$
P_*=\tfrac12+\tfrac{\Delta}{4}\big[t_1+t_2+\max(|t_1-t_2|,2|s|t_1t_2)\big].
$$

事实上两路线概率之差等于 $(u_2-u_1)(y_1t_1+y_2t_2+2s y_1y_2 t_1t_2)/2$。同号的两项绝对值相加消去乘积修正，因为 $2|s|t_1t_2\le t_1+t_2$；异号的两项给出式中的最大值。若只比较两枚标签的绝对余弦大小并听取较大者的符号校正位，成功率为 $1/2+\Delta\max(t_1,t_2)/2$。该规则对称时 $s=0$ 恰好最优，对一般 $s$ 的损失至多 $\Delta |s|/2$。可能需要额外似然信息的情形只出现在 $|t_1-t_2|<2|s|t_1t_2$ 的窄带内。

在前十万个正零点上，将绝对余弦各自按上下端点分别排序。对任一精确排序 $t_{(1)}\le\cdots\le t_{(n)}$，两次独立抽取的较大值之期望为 $n^{-2}\sum_{j=1}^{n}(2j-1)t_{(j)}$。分别代入排序后的区间端点给出有保证的包络，无须判定接近值的精确次序。对上述佩尔地址 $17$ 与半对比度，单听较大者的平均成功率在 $[0.698756298,0.698756302]$ 内，与完整两标签最优值的差至多 $2.074\cdot10^{-7}$。这里的概率均属于已标定的两次独立制备模型。

<a id="mirror-arc-octant-rational-amplitude-pell-lift"></a>

**佩尔路径的归一化含有平方根，能否仍用完全有理的单位态复现实验时长？** `MODEL / ARGUED` 取[等时逼近的佩尔序列](#mirror-arc-octant-pell-arc-clock-resolution)。写 $(1+\sqrt2)^n=a+b\sqrt2$，则 $a,b$ 为互素整数、$a$ 为奇数，$a^2-2b^2=(-1)^n$。取双块四元数输入 $w=(a,b(1-i))$，其平方范数为 $N=a^2+2b^2$，且 $w^\mathsf{t}Bw=2ab$。将 $w$ 直接除以 $\sqrt N$ 得到有理的投影矩阵，但单位振幅可能含根号。为制备全有理的单位振幅，取右乘四元数 $h=a+bi+bj$，它的平方范数恰为 $N$，并置

$$
y=\frac{(ah,\,b(1-i)h)}{N}.
$$

于是 $\|y\|=1$，各分量全为有理数。因为两个输运 $B,S$ 只用左乘和分块交换，对两块同时右乘单位四元数 $h/\sqrt N$ 是与两者对易的实正交变换。原归一化的 $w$ 和 $y$ 所走的全部检查点弧角逐项相同，给 $T_B/T_S-1=(2/\pi)\arcsin(1/N^2)$。这是保持时长的输入变换，两个输入一般具有不同的射影地址。

这个有理制备的最小公分母 $Q$ 恰为 $N$。第一个实坐标为 $a^2/N$，而 $\gcd(a,N)=\gcd(a,2b^2)=1$。因此在单位振幅的分母 $Q=3,17,99,\ldots$ 上能以 $(2/\pi)\arcsin(1/Q^2)$ 的误差逼近等时。例如 $a=b=1$ 时 $y=(1,1,1,0,2,0,1,-1)/3$。若对任意有理振幅要求统一下界，写本原向量 $Qy$ 的平方范数为 $Q^2$，上一节只给 $(2/\pi)\arcsin(1/Q^4)$ 的下界。两种成本的区别在这里可以直接复算。

<a id="mirror-arc-octant-universal-gate-clock"></a>

**同一台连续装置必须对所有输入实现同一门时，四拍与两拍最少各需多久？** `MODEL / ARGUED` 沿用[逐输入实验的同一组带符号检查点](#mirror-arc-octant-signed-arc-duration-invariant)，将控制模型改为共同算子曲线。在相邻检查点之间，各输入允许沿该算子曲线给出的任意分段光滑球面轨迹运行。最短球面距离在此用作单个输入时长的下界。每拍装置实施同一条实正交算子曲线 $U(t)\in SO(8)$，起于恒等，按门字在全部输入上经过指定带符号检查点。对几乎所有时刻限制角速率 $\|\dot U(t)U(t)^\mathsf{t}\|_{\rm op}\le\omega$，允许分段光滑的控制。于是每个固定单位输入的球面速度也不超过 $\omega$。单次 $B$ 有实输入的端点夹角为 $3\pi/4$，故通用装置至少用 $3\pi/(4\omega)$；单次 $S$ 至少用 $\pi/(2\omega)$。

两界均能同时照顾所有输入。令 $H=(B+B^\mathsf{t})/2$、$C=(B-B^\mathsf{t})/\sqrt2$、$P_\pm=(I\pm\sqrt2H)/2$。因为 $B^2+B^{-2}=0$，可得 $C^\mathsf{t}=-C$、$C^2=-I$，且 $C$ 与两个正交投影对易。取

$$
A=C\left(\frac{\pi}{4}P_++\frac{3\pi}{4}P_-\right).
$$

在两个特征空间分别取对应角度的正弦、余弦，即得 $\exp A=B$，且 $\|A\|_{\rm op}=3\pi/4$。$S$ 的生成元为 $\pi S/2$。分别沿这些生成元等速运行，在各门的真实检查点重新开始相应段落，四次 $B$ 和两次 $S$ 的通用最短时长就是 $3\pi/\omega$ 与 $\pi/\omega$。下界逐段相加合法，因为共同端点算子相乘或求逆保持这一速度界。

若实验只规定共同的末端 $-I$，任选满足 $C_0^2=-I$ 的实正交复结构，沿 $t\mapsto\exp(tC_0)$ 走到 $t=\pi$ 即达最优时长 $\pi/\omega$，下界由任意一对反极点给出。同一签名终点、同一速度标定，在是否逐拍核验和装置能否依输入选轨这两项规定上，因而给出不同可检验的时长。这里允许的是 $SO(8)$ 中的连续控制；检查点 $I,B,B^2,B^3,-I$ 和 $I,S,-I$ 属于增加了保相交换及按块寻址的双通道模型。六十四门表提供块内的四元数词；此模型给整个 $B,S$ 步骤计时。

<a id="mirror-arc-octant-observer-rms-universal-timing"></a>

**把共同运动预算改为观察者实际制备输入的均方速度，两条路线的通用时长比是多少？** `MODEL / ARGUED` 沿用[逐拍实施全部输入的共同装置](#mirror-arc-octant-universal-gate-clock)。观察者的输入有二阶矩阵 $G=\mathbb E[xx^\mathsf{t}]\ge0$，$\operatorname{tr}G=1$；同一条算子曲线使这些输入同时运动。令预算为 $\operatorname{tr}(G\dot U^\mathsf{t}\dot U)\le\omega^2$，并设 $G$ 与 $B$ 对易。不妨固定初始输入的标签贯穿全程。更新各段相对坐标时，四段 $B$ 通过对易性保留 $G$；两段 $S$ 上每个输入都走过一个正交角。记 $P_-$ 为 $H=(B+B^\mathsf{t})/2$ 的负特征投影，$t=\operatorname{tr}(GP_-)$。在该装置内复现四次 $B$ 与两次 $S$ 的最短时长比恰为 $\sqrt{1+8t}$。

为证下界，取 $G$ 的一组单位特征输入 $v_i$、权重 $g_i$。因 $G$ 与 $H$ 对易，可使其同时对角化。每段 $B$ 的初末夹角 $\theta_i$ 在正负子空间分别为 $\pi/4,3\pi/4$。令该段中这些输入的瞬时速率为 $s_i(t')$。各自的弧长下界与加权欧氏范数的积分三角不等式给
$$
\left(\sum_i g_i\theta_i^2\right)^{1/2}
\le\left(\sum_i g_i\left[\int s_i(t')dt'\right]^2\right)^{1/2}
\le\int\left(\sum_i g_i s_i(t')^2\right)^{1/2}dt'\le\omega T .
$$
取 $B$ 在两子空间中的定速对数曲线可同时取等，每段时间为 $\pi\sqrt{1+8t}/(4\omega)$。每段 $S$ 的同一论证给 $\pi/(2\omega)$，且由其定速复结构曲线取到，不要求 $G$ 与 $S$ 对易。相加得到所列比值。

等权的有理 $120$ 线观察表给 $G=I/8$、$t=1/2$，最短时长比为 $\sqrt5$。若以有理 $\lambda$ 指定 $G_\lambda=(I+\lambda(B+B^\mathsf{t}))/8$，其中 $|\lambda|<1/\sqrt2$，则矩阵正定、迹一，时长比为 $\sqrt{5-4\sqrt2\,\lambda}$。后式指定二阶矩阵，具体制备方案须能实现该矩阵。这样在同一签名输运上，改变预算所平均的输入分布，会产生可计算的计时差。

<a id="mirror-arc-octant-hopf-phase-pell-clock"></a>

**两条路线到达同一有符号端点，圆弧时钟又能任意接近，沿途的贝里相位也会接近吗？** `MODEL / ARGUED` 对[两通道的连续门实现](#mirror-arc-octant-universal-gate-clock)，明确选取一个相位读出。令 $C=(B-B^\mathsf{t})/\sqrt2$ 充当虚数单位，采用圆周作用 $y\mapsto e^{C\alpha}y$ 的霍普夫纤维化 $S^7\to\mathbb{CP}^3$。单位球上的联络取 $\mathcal A_y(v)=\langle Cy,v\rangle_{\mathbb R}$。给定单位输入 $x$，对四步 $B$ 走前述常生成元曲线 $y(s)=e^{sA}x$、$0\le s\le4$，其中 $A=C(\pi P_+/4+3\pi P_-/4)$。对两步 $S$ 走 $z(u)=e^{uS}x$、$0\le u\le\pi$，在 $u=\pi/2$ 通过第一个门。两条球面曲线都从 $x$ 到 $-x$，投影均为闭路。

记 $t=\|P_-x\|^2$。第一条曲线的联络积分为 $\pi(1-t)+3\pi t=\pi+2\pi t$，因为两个谱分量的范数沿曲线不变。水平提升由原曲线乘上累计联络积分的负相位得到，故投影闭路的完整输运因子为 $e^{-2\pi Ct}$。第二条曲线上，$SBS^{-1}=B^{-1}$ 给出 $SC=-CS$，所以 $CS$ 反对称，进而 $\langle Cz,Sz\rangle_{\mathbb R}=0$。该曲线本来就是水平提升，终点相位是 $-1$。因此两路的贝里输运恰在 $t=1/2$ 时相同。指定连续插值在这里很重要，$x,Sx$ 作为复射线正交，单靠这对端点的复内积取不到相角。

在[佩尔整数地址](#mirror-arc-octant-pell-arc-clock-resolution) $x=w/\sqrt N$ 上，$2t=1-\sqrt2 K/N$。取 $D=N^2-2K^2=1$、$K\ge0$ 的序列，则 $B$ 路线的水平相位角可以取为 $-\pi(1-\sqrt{1-N^{-2}})$，乘上 $N^2$ 后趋于 $-\pi/2$。$S$ 路线始终给出半转。因此在同一组输入与门检查点上，逐输入最短弧的持续时间之比趋于一，而这里选定的两条连续门实现，其霍普夫相位差的圆周距离趋于 $\pi$。前一项测量以各输入的最短弧定时，后一项沿明确指定的控制曲线输运相位。物理干涉读数还需要与此复结构和联络相匹配的相干参考。

<a id="mirror-arc-octant-four-rational-directions-clock"></a>

**一个最省方向数的有理观察者，能把两条路线的钟差压到多小？** `MODEL / ARGUED` 采用[共用设备的均方速度时钟](#mirror-arc-octant-observer-rms-universal-timing)。取一个本原整数地址 $w\in\mathbb Z^8$，令 $N=w^\mathsf{t}w$、$K=w^\mathsf{t}Bw$。制备台以相同概率选择四条输入线 $w,Bw,B^2w,B^3w$，在线上使用单位代表。四个投影都具有有理系数。由于 $B^4=-I$，$B$ 循环置换这四个投影，故其平均 $G$ 与 $B$ 对易。四条线有独立代表。若有有理线性关系，就有次数不超过三的非零有理多项式 $p$ 满足 $p(B)w=0$，而 $B^4+I=0$ 且 $X^4+1$ 在有理数域不可约，贝祖恒等式随即给出 $w=0$。这同时证明了最小性。任何非零有理、与 $B$ 对易的二阶矩，其像都是有理的 $B$ 不变空间，取像中任一非零有理向量就得到上述四个独立向量。用有限个纯方向混合来制备这样的二阶矩至少需要四个方向。

在四条线上，单位输入对 $H=(B+B^\mathsf{t})/2$ 的期望均为 $K/N$。故负谱权重 $t=(1-\sqrt2 K/N)/2$，四步 $B$ 路线与两步 $S$ 路线的最短均方时钟读数之比为 $R=\sqrt{5-4\sqrt2 K/N}$。[整数地址的佩尔余量](#mirror-arc-octant-pell-arc-clock-resolution) $D=N^2-2K^2\ge1$ 给出

$$
R\ge\sqrt{5-4\sqrt{1-N^{-2}}}.
$$

从 $w=e_0$ 反复施加 $I+B+B^\mathsf{t}$ 可在 $N=1,3,17,99,\ldots$ 精确取到该界，因为沿途 $D=1$ 且 $K\ge0$。因此在这类四方向轨道制备中，$N\to\infty$ 时 $N^2(R-1)$ 的全局下极限为 $1$。在同一列整数地址上，逐输入最短弧时钟的相应极限是 $2/\pi$。两个系数量化了同一有符号端点、同一组中间门在两种已指定计时操作下的差异。$N$ 计量轨道种子地址的平方范数。

<a id="mirror-arc-octant-pell-prime-landau-readout"></a>

**佩尔弧时钟与素数时钟由同一个经典零点驱动，哪一种频率会贡献高度漂移？** `MODEL / ARGUED` [等时逼近的整数递推](#mirror-arc-octant-pell-arc-clock-resolution)使 $N+\sqrt2 K$ 每步乘以 $\eta=3+2\sqrt2$。规定外部读出器在正零点纵坐标 $\gamma$ 处记录两角 $\theta=\gamma\log2$、$\phi=\gamma\log\eta$，角度取模 $2\pi$。这是额外的读出规则。对任意整数频率 $(k,m)$，相应底数是 $X=2^k\eta^m$。若 $m\ne0$，将 $\sqrt2$ 共轭为 $-\sqrt2$ 后有 $X'=2^k\eta^{-m}\ne X$，故 $X$ 及其倒数均为无理数。若 $m=0$ 且 $k\ne0$，将底数取至大于一的一侧得到素数幂 $2^{|k|}$。

按正纵坐标计重，用书中[冻结的经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)及固定频率兰道公式，两个角的计数极限是环面上的独立均匀分布。更细一阶，取有限傅里叶多项式 $F(\theta,\phi)=\sum_{k,m}c_{k,m}e^{i(k\theta+m\phi)}$，有

$$
\lim_{Y\to\infty}\frac1Y\sum_{0<\gamma\le Y}(F(\theta,\phi)-c_{0,0})
=-\frac{\log2}{2\pi}\sum_{k\ne0}2^{-|k|/2}c_{k,0}.
$$

这里计数平均除以 $N(Y)$，高度漂移除以 $Y$。上式表明在这一级精度上，先对佩尔角作均匀平均、再计算素数钟的漂移，与直接作双角计算完全等价。它适用于指定的有限傅里叶读出；含有硬停机阈值的应用还需控制极限次序。

例如可取两个非负读数 $F_\pm=(1+\cos\theta)(1\pm\cos\phi)/4$。二者都以 $1/4$ 为计数极限，且有共同的高度漂移 $-\log2/(8\pi\sqrt2)\approx-0.01950162$。

`CERT / NUM` 以 Odlyzko 表前十万个正纵坐标为样本，表值半径取 $3\cdot10^{-9}$，减去每项的 $1/4$ 后除以最后一项纵坐标，区间算术给 $F_+$ 的结果介于 $-0.01948073$ 与 $-0.01948071$，$F_-$ 的结果介于 $-0.01950559$ 与 $-0.01950557$。有限高度上仍可分辨两组读数。[零点表与精度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) [128 比特复算](https://github.com/the-omega-institute/trureturing-books/pull/6921#issuecomment-7387858523)

<a id="mirror-arc-octant-seam-two-read-memory"></a>

**同一条路径标签读两次，为什么会分别得到亮口概率 $1,\ 1/2,\ 0$？** `MODEL / ARGUED` 在[两通道有理输运](#mirror-arc-octant-native-two-channel-spin-clock)上用等幅外部控制相干选择两条路线。第一路在四个节拍各走一次 $B$；第二路在第 $2,4$ 拍各走一次 $S$，其余拍停等。两路都从内部通道 $0$ 的同一单位四元数出发，带符号终点相同，因为 $B^4=S^2=-I$。经过第 $1,2,3,4$ 拍后，第一路的内部通道依次是 $1,0,1,0$，第二路四次都是 $0$。只在第 $2$ 拍读通道，两路便写下同一标签。现在改在第 $1,3$ 拍各读一次。

记忆位初态为 $|0\rangle$，通道 $0$ 时不动，通道 $1$ 时执行受控写入。若为两次读数各给一个新位，用 $X|0\rangle=|1\rangle$ 写入，最终两份记录为 $|11\rangle$ 和 $|00\rangle$。等幅路线同相合束而不再读取记忆，亮口概率为 $1/2$。若复用同一个记忆位，并用 $X|1\rangle=|0\rangle$，则 $X^2=I$，两路都留下 $|0\rangle$，亮口概率回到 $1$。第三种装置也复用一个记忆位，采用 $J|0\rangle=|1\rangle$、$J|1\rangle=-|0\rangle$。两次受控写入给 $J^2=-I$。两路记忆单独读出都确定为 $0$，同相亮口概率却为 $0$。三种数值都由 $P_+=(1+\operatorname{Re}\langle m_S,m_B\rangle)/2$ 得到。

对可调的有理旋转 $U|0\rangle=c|0\rangle+s|1\rangle$、$U|1\rangle=-s|0\rangle+c|1\rangle$，$c^2+s^2=1$，两次用新位时 $P_+=(1+c^2)/2$，复用同一位时 $P_+=c^2$。因此只公布每次写入的经典翻转概率 $s^2$，尚不能在未指定记忆复用与相干写入规则的装置之间比较终点。这里的写入可逆，两次之间从未把原始标签交给外界。若一份正交路标已被外界永久保存，末端亮口仍须把这份记录计入内积。

<a id="mirror-arc-octant-two-write-landau-orientation"></a>

**两次写入的方向在终点直方图中消失后，素数频率还能读回它吗？** `MODEL / ARGUED` 在[双读数相干记忆实验](#mirror-arc-octant-seam-two-read-memory)中，外部读出器按每个正零点纵坐标 $\gamma$ 设置两个旋转角 $\alpha=\gamma\log2$、$\beta=\gamma\log(3/2)$。旋转角由读出器供给。复用同一记忆位时，让第二次写入与第一次同向或反向；两个亮口概率分别为

$$
P_+=\tfrac12(1+\cos(\gamma\log3)),\qquad
P_-=\tfrac12(1+\cos(\gamma\log(4/3))).
$$

若为两次写入各取一个新位，$P_f=(1+\cos\alpha\cos\beta)/2=(P_++P_-)/2$。按正纵坐标计重、除以样本数 $N(Y)$，$P_+$ 与 $P_-$ 的极限直方图完全一致，都是 $[0,1]$ 上的反正弦分布。事实上 $3$ 与 $4/3$ 乘法独立，因 $3^a(4/3)^b=2^{2b}3^{a-b}=1$ 迫使 $a=b=0$。据书中[冻结的经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)及固定频率兰道公式，每个非常数整频字符的零点计数平均为零。两个角在环面极限下于是独立均匀。故两种复用读数的极限方差都为 $1/8$，各用新位的读数为 $1/16$。

要读回第二次写入方向，保留截至同一高度 $Y$ 的总和，将中心化读数除以高度。由于 $3$ 是素数而 $4/3$ 是非整数，

$$
\lim_{Y\to\infty}\frac1Y\sum_{0<\gamma\le Y}(P_+-1/2)
=-\frac{\log3}{4\pi\sqrt3},\qquad
\lim_{Y\to\infty}\frac1Y\sum_{0<\gamma\le Y}(P_--1/2)=0 .
$$

新位读数的极限为两者的均值。

`CERT / NUM` 用 Odlyzko 表前 $100000$ 个正纵坐标，以最后一个纵坐标为分母；给每个表值加半径 $3\cdot10^{-9}$ 的区间，再按两条余弦公式累加。同向、反向的有限高度读数分别落在 $[-0.05047206,-0.05047204]$ 和 $[0.000029779,0.000029781]$。这里只需记录样本数、总强度和高度；计数的主阶掩盖了可由高度归一读出的方向差。[零点表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1) · [区间复算](https://github.com/the-omega-institute/trureturing-books/pull/6910#issuecomment-7386107504)

<a id="mirror-arc-octant-real-cut-rank-parity"></a>

**为什么奇数实维的记忆窗总能区分这两条喉道路线的某个输入？** `MODEL / ARGUED` 在[八个有理坐标的两通道模型](#mirror-arc-octant-native-two-channel-spin-clock)中，比较 $B^4$ 与 $S^2$；两条路线总算子均为 $-I$。四拍中点的输运分别为 $V=B^2=\operatorname{diag}(L_i,L_i)$ 与 $W=S=\operatorname{diag}(L_j,L_{-k})$。用第一条路线的中点为坐标，第二条路线的状态就是 $Tx$，其中 $T=WV^{-1}=\operatorname{diag}(L_k,L_j)$，因而 $T^2=-I$、$T^\mathsf{t}=-T$。在共同装置中用同一个实正交投影 $P$ 读“在窗内或窗外”，取新的二值吕德斯指针。两路等效投影为 $P$ 与 $Q=T^\mathsf{t}PT$。

对任一单位实输入中点 $x$，把两种标签分别合束后再加概率，得到
$$
P_+(x)=1-\tfrac12\|(P-Q)x\|^2 .
$$
事实上，正确配对的“窗内”与“窗外”振幅分别为 $(P+Q)x/2$ 与 $(2I-P-Q)x/2$，共同的终端正交变换不改范数。故所有输入都保持单位亮度，恰好等价于 $PT=TP$，也即记忆窗为 $T$ 不变的实子空间。把 $T$ 看作乘以虚数单位，即知这样的窗总为偶数实维。此处的 $T$ 为带符号置换，沿坐标向量及其 $T$ 像成对选取，即得到每一种可能偶数维数的有理不变窗。

若 $P$ 的秩为奇数，压缩算子 $PTP$ 在窗内是奇数阶实反对称矩阵，故有单位核向量 $x$ 属于该窗。第一路对这个 $x$ 确定读“在内”，而 $PTx=0$ 使第二路确定读“在外”。于是对每个奇秩实窗，都存在输入达到 $P_+=1/2$。任意输入都满足这个下界，因为 $-I\le P-Q\le I$。这给“改变观察切面”一个可检验的判据：某些偶秩窗对所有输入都隐藏路线差，每个奇秩窗都容许一个完全区分两路的探针。该秩结论依赖所给实正交结构和此处明确的相对输运。
