# 互补角校准设置的选择

仪器报告原生霍普夫探针的最优盒距。第一、第二制备球心的独立轴向偏移预算分别为 $2v$ 和 $2u$，共同偏移由 $e$ 控制。记 $P=u+v$、$d=v-u$、$Q_+=e+2v$、$Q_-=e+2u$。中央严格平衡支的最优盒距 $\mathscr B(P,Q)$ 对应对角实验室标架中两个取到最小值的球心角 $Q$ 和 $\pi+Q-2P$。制备角 $\pi/4$、$3\pi/4$ 的平衡读数分别是 $\mathscr B(P,Q_+)$、$\mathscr B(P,Q_-)$。中央测地线间隔满足 $0<t_g<t_*$，中央平衡间隔满足 $t_*<t_b\le\pi/4$。[互补制备角反演](https://github.com/the-omega-institute/trureturing-books/pull/5006)

## 极点附近的对称探针如何比较 Gram 块？ {#ou-near-pole-sorted-gram-contrast}

**近极点的 Gram 对比量（`MODEL / ARGUED / CERT`）。** 两种制备共用八个选定的正零点纵标，令 $T_i=(\gamma_i/\gamma_0)^2$。固定两个低点 $t_0=1$、$t_1=T_1$。每种制备在六条尾带 $[T_i-1/100,T_i+1/100]$（$i=2,\ldots,7$）中各选一点。每种制备的质量满足 $X_i\ge0$、$\sum_i X_i=1$、$X_0+X_1\ge\delta^2$。一转制备还须满足 $X_0\ge3X_1$，两转制备还须满足 $X_1\ge3X_0$。对低点 $j=0,1$ 和每个 $\sigma=\pm1$，取三个探针 $h_j+\sigma(\sqrt{t_j}-m\delta)$，其中 $m=1,2,3$。每种制备各自选取 $|h_j|\le\delta/2$。每块测量核 $K(x,y)=\sum_p w_p/[(x-p)(y-p)]$ 的六个不同矩阵元，其中 $w_{\pm\sqrt{t_i}}=X_i/2$。同一站的两块共用增益 $g_j\in[G,18G]$，其中 $G>0$。每块有各自的常数背景，增益之后每个矩阵元可叠加绝对值至多为 $\varepsilon$ 的任意误差。[正零点纵标的包围区间](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings)

取 $c=(1,-2,1)$，在每个带标签的站点将两块实测矩阵的 $c^{\mathsf T}Kc$ 对比量排序。六个矩阵元的系数之和为零，绝对值之和为 $16$。所以若两份无误差报告排序后的最大逐项差为 $D_{\rm read}$，逐矩阵元误差只需 $D_{\rm read}/32$ 就能使报告在中点重合。

令 $s=T_1$、$a=T_2-1/100$、$b=T_7+1/100$、$V=24875/7424$。平方高度为 $t$ 的一对极点，在平方高度为 $r$ 的另一站，按单位质量和增益计，对比量的首项为 $\delta^4 k(r,t)$，其中 $k(r,t)=2[(\sqrt r-\sqrt t)^{-6}+(\sqrt r+\sqrt t)^{-6}]$。记 $(A,B,C,D)=(k(1,a),k(1,b),k(s,a),k(s,b))$，并置 $q=VD-3B$。对一转制备 $P$ 与两转制备 $Q$，将 $(g_0^Q/g_0^P)(g_1^P/g_1^Q)$ 限在 $[\kappa^{-1},\kappa]$ 内，取 $\kappa=9-[216(3VC-A-q/6)+24]\delta^4$。

在上述增益约束和确定性误差模型下，两路排序报告相容所需的最小逐矩阵元误差除以 $G\delta^4$，极限为 $(1/9+q/6)/[32(1+V/3)]$，在包围区间中心约为 $0.002510665$。最优拟合的低点总质量首项分别为 $\delta^2$ 和 $3\delta^2$。第 $0$ 站的两个增益和 $Q$ 在第 $1$ 站的增益都可趋于 $G$，其余一个趋于 $9G$。第 $0$ 站在首阶居中，第 $1$ 站的 $|h_1|/\delta\to1/2$。[渐近界与逐矩阵元独立复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7378957517)

**两项混合核值与一个对角均值（`MODEL / CERT`）。** 在超静态乘积度量中，以相同恒定亚光速同步走完两条同端点等长路线的测地线段，直角转弯瞬时完成，中途不停留。平行输运同一单位指针，在终点平分轴标架中，两路的平方份额同为 $48400/48841$ 和 $441/48841$。仪器须固定横向正向，用 $-21/221$、$21/221$ 两个分量分别触发一转制备 $P$、两转制备 $Q$。[有理腰面路线](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

由经典 RH，黎曼 $\zeta$ 函数的非平凡零点都在临界线上。从半宽 $\delta=10^{-6}$ 的包围区间中共用 $\gamma_0,\gamma_1,\gamma_2,\gamma_7$，置 $p_j=\gamma_j/\gamma_0$。在 $(p_0,p_1,p_2)$ 上给 $P$ 配质量 $(L(1-z),Lz,1-L)$，在 $(p_0,p_1,p_7)$ 上给 $Q$ 配质量 $(Lz,L(1-z),1-L)$。每项质量在 $\pm p_j$ 之间平分，由仪器设定。两路独立选择 $L\in[662\delta^2,1]$、$z\in[0,1/4]$。[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [正零点纵标的包围区间](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings)

每路各取 $t\in[2.17530,2.17532]$、$\eta\in[-\delta,\delta]$，令 $x_m=1+(u+t+\eta-m)\delta$、$y_m=p_1+(v+t+\eta-m)\delta$，其中 $P$ 取 $(u,v)=(-1/2,3/8)$，$Q$ 取 $(1/2,-1/4)$。用上面的核，读出 $A_{\rm mix}=K(x_3,y_3)$、$B_{\rm mix}=K(x_h,y_h)$，其中 $h=53/29+13\delta/2$，另取两个对角核值 $K(x_2,x_2)$、$K(y_2,y_2)$ 的均值 $U$。四项读数共用一个增益 $g\ge g_{\min}>0$ 与同一加性偏置。取差值之比作为报告。

$$
O=\frac{2(U-A_{\rm mix})}{10^5(A_{\rm mix}-B_{\rm mix})}
$$

这个比值消去这两项标定量，对角核值互换也给出同一读数。

在包围区间中心，取 $t=2.17530$、$\eta=0$、$L=662\delta^2$、$z=1/4$，两路的无误差读数约为 $7.388000629$ 和 $89.972139858$。在整个参数盒内，实测分母保持为正。增益后每项绝对误差至多为 $0.0015429\,g_{\min}$ 时，$P$ 的实测比值低于 $55.4815$，$Q$ 的高于该阈值。保持两个混合核值的深度不变，把对角均值移到深度 $5$，在中心例中固定 $z_P=1/1000$，可使无误差读数精确重合，所需的 $z_Q$ 约为 $0.244941098$。[误差界与深度对比的有理复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7387700652) [四端口核亏量的比值](appendix-g-native-relative-rotation.md#ou-four-port-deficit-ratio-collision)给出了另一个有限谱的校准例子。

## 三个原生直角回路的相位怎样确定同一根 Hopf 轴？ {#calibration-three-scale-corner-axis}

`MODEL` 三次独立制备都使用同一根有向单位轴 $n$，以四元数左平移确定共同的 $i,j,k$ 坐标，并使用一致的相位符号。令两直角边的弧长分别在三次试验中取 $h,2h,3h$。每次从 $q_t=(1+ti+tj+t^2k)/(1+t^2)$ 出发，其中 $t$ 为本次弧长的一半的正切。用 $W_i=(1,33)$、$W_j=(1,65)$ 的词端点确定两条短弧，再沿 $W_k=(1,14)$ 确定的直达弧反向闭合。取联络 $\langle q^{-1}dq,n\rangle$。对边长为 $s$ 的试验，有符号相位积分为 $J_n(s)=V(s)\cdot n$，其中
$$
V(s)=(f-s\cos s,\ f\cos s-s,\ s\sin s),\qquad
f=\frac{\arccos(\cos^2 s)}{\sqrt{1+\cos^2 s}} .
$$
即使仪器只能记录复相位 $e^{-iJ_n}$，充分小的 $h$ 也使三个积分对所有单位 $n$ 都落入 $(-\pi,\pi)$，因而可以用主辐角还原符号和数值。[回路、联络与逐边计算](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner)

`ARGUED` 令 $A_h$ 的三行为 $V(mh)^\mathsf{T}$，$m=1,2,3$。于是三读数组成 $A_hn$。记 $v_r=(1,2^r,3^r)^\mathsf{T}$。按 $k,(2i-j)/\sqrt5,(i+2j)/\sqrt5$ 排列三个正交单位方向，前述逐边公式给出矩阵三列
$$
h^2v_2+O(h^4),\qquad
\frac{\sqrt5}{3}h^3v_3+O(h^5),\qquad
-\frac{1}{5\sqrt5}h^5v_5+O(h^7).
$$
由 $v_2\times v_3=(36,-18,4)$ 和 $(v_2\times v_3)\cdot v_5=432$ 得 $|\det A_h|\sim144h^{10}/5$。前两列的叉积为五阶，其余两对列的叉积为更高阶。故二阶外幂的算子范数，即两大奇异值的乘积，等价于 $(\sqrt5/3)\|v_2\times v_3\|h^5$。由行列式除以这个乘积得到
$$
\sigma_{\min}(A_h)\sim\frac{216}{5\sqrt{2045}}\,h^5 .
$$

对所有充分小的正 $h$，三读数因此唯一确定 $n$。若三个相位积分的误差向量的欧氏范数至多为 $\varepsilon$，线性反演给出轴向量误差上界 $\varepsilon/\sigma_{\min}(A_h)$。单位长度先验也无法一致改善此误差阶。取最小奇异值的右奇异向量 $v$ 和与它正交的单位向量 $w$，则两根单位轴 $\sqrt{1-r^2}\,w\pm rv$ 的读数距离恰为 $2r\sigma_{\min}(A_h)$。令 $r=\min(1,\varepsilon/\sigma_{\min}(A_h))$，两根轴就允许同一份带噪记录，任何估计的最坏误差至少为 $r$。于是当 $h\to0$ 时，一致恢复轴方向恰需 $\varepsilon=o(h^5)$。若只留任意两种尺度 $a h,b h$，两行的叉积首项是 $(\sqrt5/3)a^2b^2(b-a)h^5(i+2j)/\sqrt5$，故它们在充分小的正 $h$ 上线性独立。其正交方向为 $V(ah)\times V(bh)$。沿这条线的两根单位轴给出相同的两个零读数。这条线在 $h\to0$ 时趋向 $i+2j$ 所在的直线。

`MODEL` 若基本尺度满足 $t=\tan(h/2)\in\mathbb Q$ 且 $0<t<2-\sqrt3$，则三次有理制备分别使用 $t$、$2t/(1-t^2)$ 和 $(3t-t^3)/(1-3t^2)$，三者均落在 $(0,1)$。例如 $t=1/20$ 给出另两个参数 $40/399$ 和 $1199/7940$。有理性保证三个初态、门端点及它们的内积可以精确构造。三次初态由制备提供，积分值则由所选联络和逐边相位读出确定。

### 同一尺度的十二个原生回路能从平方相位恢复轴线吗？ {#calibration-tetrahedral-squared-phase-axis}

`MODEL` 固定探测轴 $n$，在同一边长 $h$ 下分别制备上述直角回路的十二个共轭。门址 $30030$ 循环置换 $i,j,k$，门词 $W_i=(1,33)$ 和 $W_j=(1,65)$ 绕对应轴转半周，产生偶数个坐标换号。它们的十二种组合写成 $P$。对选定的原生共轭 $q\mapsto u q\bar u$，制备共轭后的初态和各词端点，沿共轭后的短弧行进。共轭是等距变换，保留弧长、端点内积和对数钟时。它把 $q^{-1}dq$ 变为 $u(q^{-1}dq)\bar u$，故回路积分向量变为 $PV(h)$。若原初态坐标有理，这些原生共轭的端点也都有理。十二次试验只转动回路，探测器的坐标标定在各次试验间保持一致。若连探测轴也一起转动，每次内积都会回到原值。[原生共轭与逐边约定](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner)

设探测器报告实相位积分的平方 $y_P=(n\cdot PV)^2$，其中 $V=(a,b,c)=V(h)$。具有标定增益的余弦探测器在小相位也可给出这一记录。令 $x=J^2$，则 $2(1-\cos J)=2(1-\cos\sqrt{x})=x+O(x^2)$，在零附近可平滑反演。以上记录要求探测器具有指定的响应。[七条固定射线的标架读出](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-periodic-so3-extension)

`ARGUED` 以 Frobenius 范数比较对称矩阵，以欧氏范数比较十二项原始读数。令 $(\mathcal L_h D)_P=(PV)^\mathsf T D(PV)$。对每个循环置换，按四种偶换号取平均，就得到平方分量 $a^2,b^2,c^2$ 的循环排列对 $D$ 对角元的作用。设这三行为矩阵 $C$，则从对角元到十二项读数的奇异值是 $2C$ 的奇异值。因为 $a\sim2h^3/3$、$b\sim-h^3/3$、$c\sim h^2$，故 $C/h^4$ 趋于一个置换矩阵，三个奇异值都等价于 $2h^4$。

在每组四个读数中，三种交叉项的符号函数两两正交，且与常量正交。对非对角方向 $(E_{ij}+E_{ji})/\sqrt2$，设 $E_{ij}$ 为矩阵单位，其系数为 $\sqrt2(PV)_i(PV)_j$。在十二次读数上平方求和，非对角三列得到相同的长度
$$
\lambda_h=\sqrt{8(a^2b^2+b^2c^2+c^2a^2)}
\sim \frac{2\sqrt{10}}{3}\,h^5 .
$$
三列相互正交，也与全部对角列正交。因此对于所有充分小的 $h>0$，最小奇异值恰为 $\lambda_h$。十二个读数确定 $nn^\mathsf T$，其正负两种单位代表给出同一记录。

这个最弱增益可以用真正的轴线达到。沿 $(i+j)/\sqrt2$、$(i-j)/\sqrt2$ 的两根轴线，其投影矩阵之差只有非对角元，Frobenius 长度为 $\sqrt2$，读数距离恰为 $\sqrt2\lambda_h$。更一般地，$\cos\beta\,i\pm\sin\beta\,j$ 的投影矩阵距离为 $\sqrt2|\sin(2\beta)|$，其读数距离恰为该值乘以 $\lambda_h$。若总测量误差至多为 $\varepsilon$，线性反演所得矩阵误差至多为 $\varepsilon/\lambda_h$。对于读数距离至多 $2\varepsilon$ 的一对轴线，二者的读数中点都可能被观测到。因此在 $h\to0$ 时，一致恢复轴线的充要精度是 $\varepsilon=o(h^5)$。这是十二个实际收缩回路在绝对平方相位误差下的界。

<a id="ou-great-circle-three-point-orders-details"></a><a id="ou-two-settings-round-waist-pointers"></a>沿同一大圆作三点读数后，还可以用两个已知门设置检验圆腰指针的配准。 [大圆三点读数与两设置指针](appendix-a-native-calibration-inversion.md#ou-great-circle-three-point-orders-details)

## 两圈以后，哪些轴向读数能分辨正交回路的方位？ {#ou-heading-projections-two-laps}

`MODEL` 从 $j$ 出发，每圈读出输运后单位向量在 $j$ 上的有符号投影 $Y_m$。在两种原生正交回路中独立等概率选取回路和正反方向，相当于从 $i,k,-i,-k$ 四个有向轴中抽取一个，转动同一角度，其余弦与正弦分别为 $c=15/17$、$s=8/17$。另设一个对照实验，每次独立地从 $i,k$ 平面整圆上均匀抽取有向轴，约定每步用相同钟时 $\tau$、转过相同角度。两圈后都读到 $2\tau$。对照实验的连续方位是观察模型的选择。[原生回路及其转角](ch02-quaternion-clocks-and-haar-zeros.md#ou-norm17-corner-decoding)

`ARGUED` 设头两步轴方位为 $\phi_1,\phi_2$。第一步后 $Y_1=c$，第二步旋转的投影为 $Y_2=c^2-s^2\cos(\phi_2-\phi_1)$。同向连走两步给 $2c^2-1$，反向折返给 $1$，两轴正交给 $c^2$。令 $U=(c^2-Y_2)/s^2$。原生回路中 $U=-1,0,1$ 的概率依次为 $1/4,1/2,1/4$。对照实验中 $U$ 是均匀圆角的余弦。因此 $T_4(U)=8U^4-8U^2+1$ 在原生回路中总取 $1$，在对照中均值为零。原始投影的四阶矩之差为 $s^8/8$。

即使多设几个整圈读数时刻，总次数至多三的联合多项式均值也完全相同。给定上一单位向量 $(x,y,z)$，下一次投影形如 $cy+s(x\sin\phi-z\cos\phi)$。对总次数至多三的多项式，四个方位的平均精确积分了其中的各个角频率。线性横向项及其三次幂均值为零，平方的均值为 $(x^2+z^2)/2=(1-y^2)/2$。一步取均值因此得到同次数以内的 $y$ 的多项式。在最后一个观察时刻先取条件均值，再乘上前一时刻的因子，逐步向前回推，即得联合矩结论。

两圈观测能鉴定哪些方位制备？若各圈从同一分布 $\mu$ 独立抽取，切比雪夫恒等式 $T_h(\cos v)=\cos(hv)$ 给出
$$
\mathbb E T_h(U)=\left|\int e^{ih\phi}\,d\mu(\phi)\right|^2 .
$$
若 $\mathbb E T_4(U)=1$，则 $e^{4i\phi}$ 几乎处处为同一常数，方位集中在四个等间隔方向上。若 $\mathbb E T_1(U)=\mathbb E T_2(U)=0$，一阶条件给出两对相反方向各自等权，二阶条件给出两对总权相同，故各方向权重都是 $1/4$。反过来，旋转后的等权四方向制备确实给出这三个均值。故三项总体均值把原生制备鉴定到整体转角。

一般制备会有更大的歧义。把圆周等分为 $24$ 格，在 $\{0,1,4,6\}+\{0,12\}$ 上等概率取向，或在 $\{0,1,3,7\}+\{0,12\}$ 上等概率取向。模 $12$ 的两个四元组中，无序点对的圆周距离 $1$ 到 $6$ 都各出现一次。提升到 $24$ 格时，每个模 $12$ 的有向差的两个提升获得相同次数。两种制备遂有完全相同的 $Y_2$ 分布。但第一组相邻方向的最大空档为六格，第二组为五格，旋转与反射都无法把它们重合。[Amiot 与 Sethares，例 9，圆周上有相同差分计数的点集](https://sethares.engr.wisc.edu/paperspdf/AlgofScales.pdf)

### 三项读数有误差时，方位分布离均匀正方形有多远？ {#ou-heading-projections-square-noise}

`MODEL` 在[两圈方位试验](#ou-heading-projections-two-laps)中，两圈各自独立从同一分布 $\mu$ 抽取方位。写 $m_k=\int e^{ik\phi}\,d\mu$、$t_k=\mathbb E T_k(U)=|m_k|^2$。假设三个总体均值满足 $t_4\ge1-\delta$、$t_1\le\varepsilon_1$、$t_2\le\varepsilon_2$，误差参数都在 $[0,1]$ 内。用圆周最短弧长为搬运代价定义 $W_1$，所有角均以弧度计。记 $\sigma_\theta$ 为在 $\theta+j\pi/2$、$j=0,1,2,3$ 上的均匀分布。则某个方位 $\theta$ 满足
$$
W_1(\mu,\sigma_\theta)\le a+\frac{\pi}{2}
\sqrt{2(\sqrt{\varepsilon_1}+a)^2+(\sqrt{\varepsilon_2}+2a)^2},
\qquad a=\frac{\pi}{4\sqrt2}\sqrt{1-\sqrt{1-\delta}} .
$$

`ARGUED` 取 $\theta=\arg(m_4)/4$，若 $m_4=0$ 则任选。把每个方位移到最近的正方形顶点，记移动弧长为 $r\le\pi/4$。因为 $1-\cos(4r)\ge32r^2/\pi^2$ 且其均值为 $1-|m_4|$，平均移动代价至多为 $a$。所得四点权重为 $p_j$，其傅里叶系数为 $b_k$。函数 $e^{ik\phi}$ 的 Lipschitz 常数为 $k$，故 $|b_k|\le\sqrt{\varepsilon_k}+ka$，$k=1,2$。四点 Parseval 恒等式给出 $4\sum_j(p_j-1/4)^2=2|b_1|^2+|b_2|^2$。把多余权重移到不足的顶点，每单位质量的代价至多为 $\pi$，由柯西不等式便得上界。两圈读数只给 $|m_4|$，这个界认证到某个旋转正方形的距离。

三个平方根误差阶分别能达到。先把 $\sigma_t,\sigma_{-t}$ 等量混合，$0<t\le\pi/8$。此时 $m_1=m_2=0$、$\delta=\sin^2(4t)$，到最近均匀正方形的距离恰为 $t$。事实上，在模 $\pi/2$ 的圆上两个方位相距 $2t$，到任一单点的平均距离至少为 $t$，移回原正方形即取等。再固定正方形顶点，取 $0<t<1/4$。权重 $(1/4+t,1/4,1/4-t,1/4)$ 仅有 $|m_1|=2t$ 的低阶偏差。交替权重 $1/4+(-1)^jt$ 仅有 $|m_2|=4t$ 的低阶偏差。任一均匀旋转正方形的前两系数为零，由 Lipschitz 界，两例的距离分别至少为 $|m_1|$、$|m_2|/2$。

若用 $N$ 条相互独立的两圈记录估计总体均值，设 $c=15/17$、$s=8/17$ 已标定，每条 $Y_2$ 的绝对读数误差至多为 $e$。把 $(c^2-Y_2)/s^2$ 截到 $[-1,1]$。由于 $\max_{[-1,1]}|T_k'|=k^2$，仪器给第 $k$ 项均值带来的误差至多为 $k^2e/s^2$。给定 $0<\alpha<1$，Hoeffding 不等式及并集界给出至少 $1-\alpha$ 的同时置信度，各项样本均值到真实均值的误差至多为 $k^2e/s^2+\sqrt{2\log(6/\alpha)/N}$。先将各置信区间与 $[0,1]$ 相交，再用第一、二项上限和第四项下限代入距离界。

### 接上两个参照回路，能否恢复两圈观测丢失的方位信息？ {#ou-heading-projections-reference-pair}

`MODEL` 在 $i,k$ 平面采用可重复制备的未知方位 $\phi$。从 $j$ 出发，绕 $(\cos\phi,0,\sin\phi)$ 走第一圈后得到 $r=(-s\sin\phi,c,s\cos\phi)$，其中 $c=15/17$、$s=8/17$。再接两个已知原生回路，测终态的有符号 $j$ 坐标。在第一种设置中，后两圈的合成旋转为 $W_1=A^{-2}$，第二种为 $W_2=(AB)^{-1}$，$A,B$ 分别是上述绕 $i,k$ 的旋转，最右因子先作用。两种设置分别对同一制备重复采样，按模型约定，都在 $3\tau$ 结束。[两圈轴向读数](#ou-heading-projections-two-laps)

`ARGUED` 把探头方向逆推到参照回路之前，分别得到 $W_\ell^{-1}j=(0,161,240)/289$ 和 $(-136,225,120)/289$。把其中一个写作 $(u,v,w)$。标量读数就是它与 $r$ 的内积，减去 $cv$ 再除以 $s\sqrt{u^2+w^2}$，得到 $\cos(\phi-\beta_\ell)$。两个有效观察角分别为 $\beta_1=0$ 和 $\beta_2=\beta=\arg(15+17i)$。

把未知分布 $\mu$ 的傅里叶系数记为 $a_h+i b_h=\int e^{ih\phi}\,d\mu$。对归一化读数取 $T_h$ 再求均值，第一种设置给出 $a_h$，第二种给出 $a_h\cos(h\beta)+b_h\sin(h\beta)$。这里 $2\cos(2\beta)=-64/257$。若 $\beta/\pi$ 为有理数，右边就应为有理代数整数，从而为整数。因此对每个整数 $h\ge1$ 都有 $\sin(h\beta)\ne0$。两份读数分布给出全部傅里叶系数，从而唯一确定圆周上的任意方位概率测度，点质量也包括在内。[Gröchenig 与 Jaming 关于二次曲面上两个投影的定理](https://www.cambridge.org/core/journals/journal-of-the-institute-of-mathematics-of-jussieu/article/abs/cramerwold-theorem-on-quadratic-surfaces-and-heisenberg-uniqueness-pairs/39E037579DBAC3760E33444900D054E0)

例如均匀方位与密度 $(1+\lambda\sin(2\phi))/(2\pi)$（$0<|\lambda|\le1$）在第一种设置下因反射对称给出相同的读数分布。在第二种设置下，两者的 $T_2$ 均值分别为 $0$ 和 $255\lambda/514$。若两种设置对某一阶 $T_h$ 的均值误差都不超过 $\epsilon$，则 $b_h$ 的误差不超过 $(1+|\cos(h\beta)|)\epsilon/|\sin(h\beta)|$。分母有保守下界 $17/514^{h/2}$，因为 $(15+17i)^h$ 的虚部是能被 $17$ 整除的非零整数。精确鉴定用到了总体分布，有限实验的误差界适用于实际测得的各阶矩。

### 两组参照只读到有限阶时，整圆方位律能确定到什么精度？ {#ou-heading-projections-finite-spectrum}

`MODEL` 沿用[等时参照试验](#ou-heading-projections-reference-pair)的两个方向 $0,\beta=\arg(15+17\mathrm i)$，两组试验具有相同的未知方位律 $\mu$。只保留 $1\le h\le H$ 的切比雪夫均值。设第 $\ell$ 组、第 $h$ 阶真实均值与报告值相差至多 $e_{\ell h}$。用圆周最短弧长（弧度）为代价，定义 Wasserstein 距离 $W_1$。取任一满足全部区间的概率律 $\nu$，记
$$
D_h=2\sqrt{e_{1h}^2+
\left(\frac{e_{2h}+|\cos(h\beta)|e_{1h}}{|\sin(h\beta)|}\right)^2}.
$$
则其与真实方位律的距离满足
$$
W_1(\mu,\nu)\le 2\pi\sin\frac{\pi}{2(H+2)}
+\left(2\sum_{h=1}^H\frac{D_h^2}{h^2}\right)^{1/2}.
$$

`ARGUED` 第一参照给出傅里叶系数的实部，第二参照给出实部乘 $\cos(h\beta)$ 与虚部乘 $\sin(h\beta)$ 的和。两份可行律在各组均值上的差不超过相应区间半径的两倍，第 $h$ 个复系数之差因而至多为 $D_h$。为控制更高阶，取 $c_j=\sqrt{2/(H+2)}\sin((j+1)\pi/(H+2))$，$0\le j\le H$。相对圆上概率 Haar 测度，$K(t)=|\sum_{j=0}^H c_j e^{ijt}|^2$ 是次数 $H$ 的概率密度。正弦递推给出 $\int\cos t\,K(t)\,dt/(2\pi)=\sum_{j=0}^{H-1}c_jc_{j+1}=\cos(\pi/(H+2))$。对主值 $|t|\le\pi$ 有 $|t|\le\pi|\sin(t/2)|$。向方位加上按 $K$ 抽取的扰动，平均角代价因此至多为 $\pi\sin(\pi/(2(H+2)))$。分别平滑两份律后，剩余差只含前 $H$ 阶，每一阶的差至多为 $D_h$。对一切实值、Lipschitz 常数为一的检验函数 $f$，Parseval 给出 $\sum_{h\in\mathbb Z}h^2|\widehat f_h|^2\le1$。在 Wasserstein 对偶公式中用柯西不等式，再加上两次平滑的代价，便得到上界。

即使前 $H$ 阶完全精确，截断仍可留下 $1/H$ 阶的不确定性。两个均匀正 $(H+1)$ 边形相差 $\pi/(H+1)$ 的转角，两组前 $H$ 阶均值全相同。它们的距离恰为 $\pi/(H+1)$，因为每个顶点到另一组的最近距离就等于此值。对给定 $h\le H$，密度 $(1\pm t\sin(h\phi))/(2\pi)$ 也揭示小分母的影响。第一参照均值全同，第二参照只有第 $h$ 阶均值不同，分别为 $\pm t\sin(h\beta)/2$。取 $t=\min(1,2e_{2h}/|\sin(h\beta)|)$，两份律允许同一记录，而由检验函数 $\sin(h\phi)/h$ 得其距离至少为 $t/h$。

实验中，若第 $\ell$ 组每次折叠方位角的绝对误差至多为 $\eta_\ell$ 弧度，则第 $h$ 阶余弦读数的仪器误差至多为 $h\eta_\ell$。若仪器标定的是归一化余弦读数，截到 $[-1,1]$ 后其误差至多为 $\xi_\ell$，则可用 $h^2\xi_\ell$。每组使用 $N_\ell$ 次独立试验，在相应仪器界上加 $\sqrt{2\log(4H/\alpha)/N_\ell}$，由 Hoeffding 不等式及并集界得到至少 $1-\alpha$ 的同时置信度。取这样得到的 $e_{\ell h}$ 代入，即可为整圆方位律给出置信半径。

## 最少标量设置与极限增益下确界 {#ou-native-complementary-design}

`ARGUED` 在这组已标定的设置中，两条精确标量读数无法局部确定三个预算，即使第二个设置由第一条读数按确定规则选出。在正预算的开扇区内，第一条读数连续，选定分支后局部解析。若它在开集上恒定，其等值集包含一个圆盘。否则由隐函数定理，正则等值集包含一个二维圆盘。取圆盘中的小圆，第二个设置在圆上固定，第二条读数连续。若它非常值，极小点与极大点之间的任一中间值都会在连接两点的两段弧上各出现一次。因此有两个不同的预算三元组共报。两个互补平衡读数与一个测地线读数达到最少读数数目。

在严格分支的互补角方案中，最大极限噪声系数为 $L_e$。对平衡间隙 $t_b$，令 $h=\sin(\pi/4-t_b)$、$B=\sqrt{(1-h)/2}$、$K=\sqrt{1-h^2}$、$r=\sqrt2$ 和 $\kappa=1+1/r$。再写 $a=\sqrt{1+B^2+rh}-rB$、$S=1-B^2-a^2$ 和 $D_0=(K+2B^2-1+\kappa S)/r$。轴向导数和合预算 $P$ 的导数分别为

$$
c_b=\frac{-H'(D_0-S)-L'D_0}{L'-H'},\qquad
p_b=-\frac{a}{r}\bigl[4B-2\kappa(B+a\,a_B)\bigr],
$$

其中 $L'=r(B-a)$、$H'=-r(B+a)-2a$、$a_B=-(ra+B)/(rB+a)$。对 $P$ 求导时取 $u=P$ 且 $v=e=0$，故 $Q=0$。球边界方程 $b\cos P+a_+(b)\sin P=B$ 在零点给出 $b_P=-a$，第一球与方位角固定。

令 $z_g=1/(2\cos t_g)$。因 $p_b<0<c_b$，$L_e=(1-p_b/c_b)z_g+1/c_b$ 大于其余各行。在同时以三个预算的最大绝对误差计分时，这也是极限系数。各坐标的中点给出上界，$e$ 坐标给出下界。

将 $0\le h\le996/4096$ 等分为 996 个小区间。用精确有理区间算术与外舍入的 192 位平方根端点包围各区间内所列公式的导数，得到 $c_b'>0.46$、$p_b<-0.167$ 和 $\partial_h L_e<-0.11$。因对 $h$ 的导数关于 $z_g$ 为仿射式，只需代入 $z_g=1/2$ 和 $z_g=1/(2\cos t_*)$。令 $y=\tan(t_*/2)$ 为 $(\sqrt2+1)y^2+2(\sqrt2-1)y+1-\sqrt2=0$ 的正根，并用 $h_*=(1-y^2-2y)/[\sqrt2(1+y^2)]<996/4096$。

最大增益随任一间隙严格递增。其下确界在 $(3.34141,3.34142)$ 内，由 $t_g\downarrow0$ 与从平衡侧的 $t_b\downarrow t_*$ 逼近。每个增益都先固定设计，再取小预算极限。随着两个间隙趋近各自端点，严格测地线分支与严格平衡分支仍约束可用的预算。

## 四分之一转角全部间隙的最优原生实验室标架 {#calibration-native-all-frame-quarter-turn}

`ARGUED` 固定 $\alpha=\pi/4$ 及两条原生横向探针 $j,k$。从以恒等、绕 $i$ 半转为球心，转角半径分别为 $\pi/4-t$、$3\pi/4-t$ 的两球各取一条旋转。两条旋转后的探针都在实验室三条正交轴上报告。把六个坐标差的绝对值的最大值对候选对最小化，再对标架取最大。对每个 $0<t\le\pi/4$，横向平面绕 $i$ 转 $\pi/4$ 的标架都取得最大值。

写 $h=\sin(\pi/4-t)$、$\beta=(1-h)/2$、$B=\sqrt\beta$、$m=\sqrt{1-h^2}-h$、$\kappa=1+1/\sqrt2$。令

$$
a_*=\sqrt{1+\beta+\sqrt2h}-\sqrt{2\beta},
\qquad S=1-\beta-a_*^2,\qquad F=\frac{m+\kappa S}{\sqrt2}.
$$

最优盒距为 $\min(2\sin t,F)$。平面切向对准计算已经证明取等。测地线见证对所有标架给出 $2\sin t$ 的上界。为在有限阈值 $t_*$ 以上给出 $F$ 的上界，下面的证书覆盖 $0\le h\le1/4$。当 $h=1/4$，由 $\sqrt{15}>1+2\sqrt2$ 得 $\sqrt2\cos t-(\sqrt2-1)\sin t>1$。此式对 $t$ 严格下降，因此 $h_*=\sin(\pi/4-t_*)<1/4$。在 $t\ge t_*$，离开对准标架的见证给出严格上界，所以最优标架在允许改号换序后唯一。左乘半转交换两球，把结果转到 $\alpha=3\pi/4$。[切向对准时的精确盒距](https://github.com/the-omega-institute/trureturing-books/pull/4873) · [平衡见证的标架导数](https://github.com/the-omega-institute/trureturing-books/pull/4906)

### 约化实验室标架空间 {#calibration-native-frame-cover-chart}

改一条实验室轴的符号可把标架变成正向，盒范数保持不变。相对于切向对准标架，把其旋转提升到单位四元数。在保持正向的所有实验室坐标改号换序中，选取使四元数实部 $q_0$ 的绝对值最大者，再取 $q_0>0$ 的提升。乘以绕任一坐标轴的带符号四分之一转都不能增大 $q_0$，故对任一虚部坐标 $q_j$ 都有 $|q_0\pm q_j|/\sqrt2\le q_0$。形如

$$
q=\frac{(1,r_1,r_2,r_3)}{\sqrt{1+\|r\|^2}}
$$

的坐标因此满足 $|r_j|\le\sqrt2-1$。用绕 $j$ 的半转或绕 $i$ 的四分之一转作共轭，两个球保持，探针和切向对准实验室轴只改号或换序。坐标 $r$ 也作相同的空间转动。半转允许取 $r_3\ge0$，四分之一转可把前两个分量放进第一象限。证书覆盖更大的立方体 $0\le r_j\le27/64$。

### 远离对准标架的区间见证 {#calibration-native-frame-cover-outer}

对四个变量 $h,r_1,r_2,r_3$ 的每个通过盒，使用一族固定形式的见证。第一旋子是符号固定的轴向边界旋子。第二旋子的轴向分量为 $B$，实部为 $\xi\sqrt{1-\beta}$，其中 $\xi\in[-1,1]$ 是保存的二进制分数。横向半径为 $\sqrt{(1-\beta)(1-\xi^2)}$，方向由另两个保存的二进制分数归一化给出。这样对盒中每个 $h$ 都得到严格满足约束的提升。

候选检索用普通浮点数选常数。接受步骤用外舍入区间包住六个报告差和 $F$。每个差必须严格落在以 $F$ 的区间下界为半径的对称区间内。标架坐标的报告转动可由 $r$ 的有理式精确写出。若标准标架读数为 $v$，倾斜标架读数为

$$
v+\frac{2[r\times(r\times v)-r\times v]}{1+\|r\|^2}.
$$

二分时保留两个闭半盒。每个外部盒都通过上述检查，或者完整落入局部立方体 $|r_j|\le1/512$。

### 局部立方体的导数界 {#calibration-native-frame-cover-local}

在 $r=0$，正向平衡见证的平面报告差为 $\left(\begin{smallmatrix}2S-F&-F\\ F&-F\end{smallmatrix}\right)$。两个非对角项和右下项达到范数，轴向读数有严格余量。记两个非对角绝对项对第二提升实部的共同导数为 $L'$，右下绝对项的导数为 $H'$。两者异号，$L'>0>H'$。横向平方相位的变化使两个非对角项的绝对值以速率 $S>0$ 朝相反方向改变。

使用能在零点调平三个取等项导数的实部与横向平方相位的线性变化。若所需相位变化为 $\delta\theta$，重放程序用精确的复因子 $(1-\tau^2+2\mathrm{i}\tau)/(1+\tau^2)$ 转动横向提升，其中 $\tau=\delta\theta/4$。这样同时给出平方相位所需的首阶变化并保持因子模长为一。设三个共同的物理转动向量导数为 $\ell$，则在零点的四元数坐标梯度均为 $2\ell$。

共轭轨道使 $\ell_\perp$ 转过四个直角，并可反转 $\ell_3$。因此对每个 $r$，有一个轨道见证的线性变化至多为 $-2\min(\|\ell_\perp\|/\sqrt2,\ell_3)\|r\|$，其中正向见证有 $\ell_3>0$。在 $h$ 的 1024 个区间上，重放程序验证这个正系数，并把三个取等项各自的梯度误差的欧氏范数验证为严格小于该系数。它也验证整个局部立方体中的第二提升横向平方量为正，其余三个读数有严格余量。于是沿从零点到所取坐标点的线段积分区间梯度，得到盒距至多为 $F$ 的见证。

重放使用 binary64 就近舍入，并在每次算术运算后用 `nextafter` 外舍入。接受步骤所用的三角函数数据仅用于选择可行见证方向。已核对的运行有 446,554 个通过的外部盒、9,081 个局部盒，待处理列表为空，局部梯度比较余量大于 $0.1982$。在实验仓库根目录，用支持 binary64 的 C++17 工具链运行。

```sh
c++ -std=c++17 -O2 -fno-fast-math -ffp-contract=off \
  experiments/ch39-omega-research/replay/native-quarter-turn-frame-certificate.cpp \
  -o /tmp/native-quarter-turn-frame-certificate
/tmp/native-quarter-turn-frame-certificate
```

### 两条原生轴在有限间隙的等式延续 {#ou-frame-quarter-turn-native-persistence-derivation}

对任意固定 $0<t_0<t_*$，在 $(\pi/4,t_0)$ 附近，两条原生探针 $j,k$ 对所有实验室标架取最优所得盒距仍为 $2\sin t\cos(\alpha-\pi/4)$。这里 $t_*$ 是方程 $\sqrt2\cos t_*-(\sqrt2-1)\sin t_*=1$ 的根。先在方位角 $\pi/4$ 的标架中刻画中央角的取等对。把提升的实部、轴向分量记为 $a_j,b_j$，横向平方量为 $S_j=1-a_j^2-b_j^2$。本小节令 $\ell=\pi/4-t_0$、$A=\cos(\ell/2)$、$\beta=\sin^2((\pi/4+t_0)/2)$、$Y=b_2^2$、$K=\cos\ell$、$h=\sin\ell$、$m=\sqrt2\sin t_0$、$\kappa=1+1/\sqrt2$，其中 $Y\ge\beta$。写 $S_Y(a)=1-Y-a^2$，正侧平衡根 $a_+(Y)$ 满足 $2\sqrt Y\,a_+(Y)-h=S_Y(a_+(Y))/\sqrt2$。

缩放后的平衡值 $m+\kappa S_\beta(a_+(\beta))$ 大于 $2m$。取到 $2m$ 的候选对满足 $\kappa S_2+2(Y-\beta)\le m<\kappa S_\beta(a_+(\beta))$。在弱上界下使用有限间隙的第一提升替换。如有需要先用绕 $j$ 的半转共同共轭。保持 $Y$ 和有符号差 $2a_2b_2-2a_1b_1$，把第一提升替换为正向轴端边界提升。这使 $s=|S_2-S_1|$ 弱减，且除非第一提升本来就在该轴端，否则 $p=(a_1^2-b_1^2)-(a_2^2-b_2^2)$ 严格减少。严格减少与缩放平面目标 $p+g(s,|2a_2b_2-2a_1b_1|)$ 的取等矛盾。[平面约化及第一提升替换](https://github.com/the-omega-institute/trureturing-books/pull/4873)

第一提升固定后，平衡点及 $a_2=0$ 端点严格大于 $2m$。另一端点 $a_2=\sqrt{1-Y}$ 的凹函数在 $\beta$ 的值为 $2m$，在 $A^2$ 的值为 $2K>2m$，故必取 $Y=\beta$。各段凹性排除所有非端点处的最小化对。中央角的最小化对只有正向和负向的两对轴向测地线见证，二者也使完整盒距最小。

由连续性和紧致性，邻近参数在方位角 $\pi/4$ 下的最小对必落在这两个邻域。在正向邻域，把探针 $j,k$ 的平面报告作为两列，取左下项减右上项后除以二，消去反线性项。两个报告的这一读数之差是 $F_2-F_1$，其中 $F_j=F(a_j,b_j)$、$F(a,b)=\sqrt2 ab-(a^2-b^2)/\sqrt2$。由于两组极限提升都满足 $a>b>0$，有 $\partial_b F>0$、$\partial_a F<0$。固定 $a_1$ 去掉第一横向部分可增大 $F_1$，固定 $b_2$ 去掉第二横向部分可减小 $F_2$。由轴向转角约束，其差至少为 $\sin(\alpha+t-\pi/4)-\sin(\alpha-t-\pi/4)$。共同共轭处理负向邻域。结合测地线上界即得等式，取有限覆盖可使它对 $(0,t_*)$ 内任意紧子区间上的 $t_0$ 一致。当 $(\alpha,t)\to(\pi/4,0)$，两条不平行的原生探针也能把最小对局域化到接触点，因此同一导数论证给出原生联合极限。

### 两条原生轴的有限间隙分支交接曲线 {#ou-frame-quarter-turn-native-transition-derivation}

令 $(\alpha,t)$ 接近 $(\pi/4,t_*)$，仍取两条原生轴 $j,k$，先把方位角定为 $\phi=\pi/4$。设 $B=\sin((\alpha+t)/2)$、$\beta=B^2$、$h=\sin(\alpha-t)$、$M=2\sin\alpha\sin t$、$N=2\cos\alpha\sin t$。令 $S_+=1-\beta-a_+^2$，其中 $2Ba_+-h=S_+/\sqrt2$。平面标架的盒距为

$$
\frac{M+\min(N,\kappa S_+)}{\sqrt2}.
$$

在中央参数，取等论证改用 $m=\kappa S_+$。因为 $a_+/B\ge h/(2\beta)$ 与 $\sqrt2-1$ 都严格大于 $\tan((\alpha-t)/2)$，弱不等式仍支持第一提升的替换。平面最小化的端点比较此时保留轴向和平衡两类见证，均取 $Y=\beta$。平衡见证的横向平方量全部落在较小的平面分量，符号可任取。轴向分量差的绝对值至多为一。因此由紧致性，附近最小化对必在轴向或平衡邻域。轴向邻域由反对称投影估计给出测地线值 $(M+N)/\sqrt2$。

在平衡邻域，缩放后的平面最小值仍为 $p+g(s,q)$，且 $p>q>0$、$q=2a_2b_2-2a_1b_1$。固定 $Y$、$q$ 的第一提升替换仍可行，因为中央平衡见证的第二提升横向平方量严格为正，且 $a_2/\sqrt Y>\tan((\alpha-t)/2)$。替换使 $p,s$ 弱减。保持第一提升在轴上，令 $S=1-Y-a_2^2$。在平衡点下方，由 $S'<0$、$q'>0$，$S+\sqrt{S^2-q^2}$ 随 $a_2$ 下降。在平衡点上方，由 $a_2<\sqrt Y$，$S+q$ 在邻域内上升。中央根满足此不等式，因为把 $a_2=B$ 代进平衡方程并用 $h<1/3$，得到方程左侧大于右侧。正侧平衡根随 $Y$ 下降，故沿根有 $dS/dY\ge-1$。完整缩放平衡值对 $Y$ 的上升速率至少为 $2-\kappa$，在 $\beta$ 取最小。邻域内平衡见证的轴向坐标仍小于平面值。

对所有实验室标架取最优时，测地线上界 $(M+N)/\sqrt2$ 恰在下式成立时可取。

$$
(\cos\alpha+\sin\alpha)\cos t-
[\sin\alpha-(\sqrt2-1)\cos\alpha]\sin t\ge1 .
$$

在平面标架中，令 $\gamma=1/\kappa$，把 $a_2=\sqrt{1-\beta-\gamma N}$ 代入平衡方程。平衡值小于测地线值，等价于 $2B\sqrt{1-\beta-\gamma N}<\sin(\alpha+t)-\gamma N$。两边在交接附近均为正。平方后化为 $4\beta-2\sin(\alpha+t)+\gamma N>0$，即上式取反。

允许改变标架时，令 $\delta=|\alpha-\pi/4|$。两对轴向见证都须取得标架上界。若二者使用同一条实验室轴，两条见证切向的射影角为 $2\delta$，该轴必须在横向中点。若使用不同的实验室轴，两条切向相距 $\pi/2-2\delta$，两条正交实验室轴间的三角不等式必须取等，故它们在横向圆上，把切向弧两端各延伸 $\delta$。这些位置给出上述两条标准横向轴。若只有中点轴横向，而实验室正交补倾斜，则在正向接触只有一个报告坐标饱和。固定第二提升的轴向部分，通过横向相位可使该饱和项的二次变化系数为 $\sin\phi-\cos\phi\tan((\alpha+t)/2)-1<0$。其他坐标保有严格余量，故范数下降。$\delta=0$ 的单饱和情形也可作同样扰动。因此取上界的标架在允许改号、换序后必须为上述平面标架。由标架空间紧致，平衡分支较小时最佳值严格低于上界。

上式左侧在交接点对 $t$ 的导数为负，因此取等边界是光滑函数 $t_c(\alpha)$，且 $t_c(\pi/4)=t_*$。其斜率为

$$
t_c'(\pi/4)=-\frac{\sin t_*}{\sqrt2\sin t_*+(\sqrt2-1)\cos t_*}
=-0.4750152029\ldots .
$$

### 平衡分支上平面标架的最优性 {#calibration-frame-balance-local-optimum}

局部参数及两分支的相等条件见[原生跃迁曲线](appendix-a-native-frame-return-tests.md#ou-frame-quarter-turn-native-transition)。

`ARGUED` 固定两条原生探针 $j,k$。在 $(\alpha,t)=(\pi/4,t_*)$ 的充分小邻域内，对所有实验室标架取最优也得到同一个双分支公式。对正向平衡见证，写 $F=(M+\kappa S_+)/\sqrt2$、$S=S_+$，令实验室坐标中的横向平方量为正实数。平面报告差矩阵为 $\left(\begin{smallmatrix}2S-F&-F\\ F&-F\end{smallmatrix}\right)$。轴向行为 $(z_p,z_q)$，欧氏范数是 $2\sqrt{S(1-S)}>0$。轴向行与左上项都有严格余量。

固定 $b_2=B$ 时，两个取等的非对角项的绝对值对 $a_2$ 的导数是 $L'=\sqrt2(B-a_+)>0$。取等对角项的绝对值的导数是 $H'=-\sqrt2(B+a_+)-2a_+<0$。改变横向平方的相位时，两个非对角项的绝对值以速率 $S$ 朝相反方向变化，对角项的一阶变化为零。因此使三个取等项相等的两个方程，对 $a_2$ 与相位的导数可逆。由隐函数定理，邻近标架存在可行的三项平衡见证，其余项仍有余量。

若实验室在标准有向标架中作微小转动 $\omega$，报告的行受到 $-[\omega]_\times$ 的作用。两个非对角绝对项的有向变化平均值和取等对角绝对项的有向变化分别为

$$
L_{\rm fr}=(F-S)\omega_3+(z_p\omega_1+z_q\omega_2)/2,\qquad
H_{\rm fr}=-F\omega_3-z_q\omega_1 .
$$

调平后的见证变化为 $\ell(\omega)=(-H'L_{\rm fr}+L'H_{\rm fr})/(L'-H')$。因为 $(z_p,z_q)\ne0$，其横向部分非零。在交接点 $F=(1+\sqrt2)S$，轴向系数的分子为 $S[(4+3\sqrt2)a_+-\sqrt2 B]>0$。由 $h\ge0$、$\beta\le1/2$ 的平衡方程可得 $a_+/B\ge\sqrt3-\sqrt2$。这两个非零分量在交接附近保持非零。

用绕 $i$ 的四分之一转共轭见证，候选球不变，探针与实验室坐标只改号或换序。四个共轭见证转动 $\ell$ 的横向部分而保持轴向部分。用绕 $j$ 的半转共轭可反转轴向部分。当 $\omega_3\ne0$，选轴向符号与 $\omega_3$ 相反的一组，其四个见证的平均严格为负。当 $\omega_3=0$，四个转动后的横向部分中至少一个在 $\omega$ 上为负。因此在单位球面上，轨道中最小的线性泛函有一个负的统一上界。随标架光滑变化的见证由此给出盒距上界 $F-c\|\omega\|+O(\|\omega\|^2)$，其中交接附近可统一取 $c>0$。

由连续性和中央角的取等标架刻画，参数趋向交接时，任何最优标架在改号与换序后都接近上述平面标架。测地线分支较小时，由其上界即得最优。平衡分支较小时，由平衡见证上界的局部严格下降也得到最优。因此整个邻域对标架取最大值的精确公式为 $(M+\min(N,\kappa S_+))/\sqrt2$。

## 对径球冠何时满足精确的正弦距离律？ {#frame-test-antipodal-exact-box}

[见完整推导](appendix-g-spherical-cap-box-distance.md#ou-fiber-antipodal-exact-box)

### 统一锐阈值 {#frame-test-antipodal-sine-sharp}

[见完整推导](appendix-g-spherical-cap-box-distance.md#ou-fiber-antipodal-sine-sharp)

### 有限角隙的中点检验 {#frame-test-antipodal-midpoint-box}

[见完整推导](appendix-g-spherical-cap-box-distance.md#ou-fiber-antipodal-midpoint-box)

### 轴向与体对角标架 {#frame-test-antipodal-frame-comparison}

[见完整推导](appendix-g-spherical-cap-box-distance.md#ou-fiber-antipodal-frame-comparison)

## 实旋子射线上的标定 {#calibration-ou-return-real-spinor-ray-calibration}

<a id="ou-complementary-real-ray-calibration"></a>

`ARGUED` 若探测器只能比较实旋子射线 $[q]=\{q,-q\}$，哪些制备可以检验双侧标架？采用[原生门标定的三条混合四门回路](appendix-a-native-gate-calibration-and-clocks.md#ou-protocol-four-body-diagonals)及其[第四条体对角线回路与双侧反演式](appendix-a-native-frame-return-tests.md#ou-native-four-word-bilateral-bound)。所有负分量门共用同一个双侧坐标变换，正分量门沿用参考标定。取三个独立标定的初态

$$
x_1=1,\qquad x_2=(1+i+j+k)/2,\qquad x_3=(1+i-j-k)/2 .
$$

在参考标架中，后两者分别是原生地址 $165,10010$ 作用于 $1$ 的结果。实际制备须具有已知的相对射线，不宜从待测标架推定它们。三个向量线性无关，而且 $\langle x_1,x_2\rangle=\langle x_1,x_3\rangle=1/2$。若一个混合回路的实作用 $T\in SO(4)$ 使这三条射线分别返回自身，即有 $Tx_j=s_j x_j$，正交性便迫使三个符号 $s_j$ 一致。其三维张成空间的正交补上也必须取同一个符号，因为 $\det T=1$。所以 $T=I$ 或 $T=-I$。

对这里的四门交换子，负恒等作用实际不可能。若 $K_L q\overline{K_R}=-q$ 对一切 $q$ 成立，则由 $q=1$ 得 $K_L=-K_R$，再用全部四元数得知这两个单位因子只能是符号相反的实标量。它们当中有一个到 $1$ 的弦长为 $2$，超过原生交换子上界 $3/2$。因此这三个射影制备逐个通过一条回路就足以推出该回路在所有有符号输入上恒等。对上述三条不同体对角线的混合回路都通过时，前面的交换子判据就约束了两个固定标架。相反，四个互相正交的基射线 $[1],[i],[j],[k]$ 都不能看见[实际共轭回路](appendix-a-native-frame-return-tests.md#ou-native-bilateral-conjugation-example) $q\mapsto jq\bar j$ 的符号翻转。

`ARGUED` 若待测闭路本身由参考标架的 64 枚原生门生成，只报绝对迹的读头能分辨哪些作用？两侧旋子都属于由 24 个 Hurwitz 单位组成的群 $2T$。每侧独立忽略整体符号，得到 $(2T/\{\pm1\})^2$ 中的 $144$ 个射线作用。对后接的三爻对 $(a_s,a_t)$ 和待测的 $(u,v)$，读数为 $4|\operatorname{Re}(a_su)|\,|\operatorname{Re}(a_tv)|$。单侧的四个射线 $1,\mathbf i,\mathbf j,\mathbf k$ 都给八个相同的 $1/2$；其余八个射线则各在自己的逆三爻处出现唯一峰值 $1$。遍历全部后续指令后，仍有一个包含 $16$ 个作用的平表类，还有 $16$ 个四元类与 $64$ 个单元素类。平表类中的每个作用都在所有地址报 $1$。

`CERT` 按升序用前十二个素数在同一正零点选取两步的地址位，经区间定号，第三与第六个正零点分别给出射线因子 $(\mathbf j,\mathbf i)$ 与 $(\mathbf i,\mathbf k)$。这两种作用都落在平表类里。给它们后接同一条第三零点的两步词，绝对迹分别成为 $4$ 和 $0$。

`ARGUED` 在上述有限群中，每个射线作用的逆都有两步原生表示，接上候选作用的逆时，绝对迹 $4$ 唯一标记该候选。若已知落在平表类，行与列各做三个测试即可认出其中一格。两步后续在此类中只能标记一行、一列、单独一格，或给出常数；任意五项固定设置至多产生 $12$ 份不同报告。因此在这个类内，六项附加设置是最少的。[真实零点的两步见证与射线分组的整数复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7314670038)

有限精度下仍有一个简明的符号同步检验。设各射影弦长 $\min_{s=\pm1}\|Tx_j-sx_j\|$ 至多为 $\eta<1/2$，取最接近的各符号。用单位向量内积的三角不等式，$|\langle Tx_1,Tx_j\rangle-s_1s_j\langle x_1,x_j\rangle|\le2\eta$。对 $j=2,3$，异号要求左边等于 $1$，故这一误差窗内三个符号仍须一致。此有限误差结论只同步符号，转角的定量反演另需约束测得的回返大小。

`ARGUED` 上述三个射影输入也能给出带误差的有符号回返界。任选上述四个混合交换子词中的一个，设三个输入在这个词上的真实射影弦长均不超过 $\eta$。对带误差报告，可取最大报告值加上单项绝对误差上界作为 $\eta$。记 $\lambda=1-1/\sqrt2$，$C=\sqrt{3/\lambda}$。若 $\eta<\sqrt{7\lambda/12}$，则该词在所有有符号单位输入上的回返弦长都不超过 $C\eta$。

三个初态的 Gram 矩阵对角元为 $1$，第一个初态与后两个的内积都为 $1/2$，后两个互相正交。其最小特征值为 $\lambda$。所要求的 $\eta$ 小于 $1/2$，故三个最接近的符号已经同步为某个 $s$。设 $U$ 为三态张成的空间，$\Pi_U$ 为其正交投影，$A=T-sI$。由 $\sum_j x_jx_j^\mathsf T\ge\lambda\Pi_U$ 得

$$
3\eta^2\ge\sum_j\|Ax_j\|^2\ge\lambda\,\operatorname{tr}(\Pi_U A^\mathsf T A)\ge\lambda\|A\|_{\rm op}^2 .
$$

最后一步来自四维保向旋转的两个主平面。$sT$ 仍为保向旋转，所以 $A$ 的最大奇异值至少出现两次，删去一个方向的贡献后仍保留其平方。若 $s=-1$，左右交换子实部 $a,b\in[-1/8,1]$ 蕴含 $\|T+I\|_{\rm op}^2\ge2(1+ab)\ge7/4$，其中中间项是正交基上的平均平方弦长。此值与 $C^2\eta^2<7/4$ 冲突。故三个射影观测选定正号，得到所给的有符号误差界。

若四条回路的三个射影输入都满足 $\eta<\sqrt{2\lambda/9}$，则 $C\eta<\sqrt{2/3}$。在[双侧标架的角度公式](appendix-a-native-frame-return-tests.md#ou-native-four-word-bilateral-bound)中取 $D$ 的上界 $C\eta$，就可同时约束两侧转角。这样共有 $12$ 个射影读数，并且允许实际仪器分不清一条射线上的两个符号。这些有限误差阈值是充分条件。

`CERT` 用同样的三个输入，可以选到对测量误差更有利的原生射线。保留 $x_1=1$ 和 $x_2=(1+i+j+k)/2$，把第三态改为 $x_3'=(1+i+j-k)/2$。在独立参考标定下，地址 $165$ 和 $3$ 分别从 $1$ 制备后两态。三对内积全为 $1/2$。Gram 矩阵的特征值为 $2,1/2,1/2$。

`ARGUED` 代入上一段的误差界，系数变为 $C=\sqrt6$。对上述四个交换子词中的任一个，只要三个真实射影弦长都不超过 $\eta<1/3$，便有 $C\eta<\sqrt{2/3}$。这样对四个词的 $12$ 个报告采用同一真实误差上界，就能用前面的双侧公式约束两个转角。

`ARGUED` 在 $24$ 个 Hurwitz 单位确定的 $12$ 条实射线中，这个选择使三输入符号同步法所用的 Gram 最小特征值达到最大。这里要求初态内积非零的边将三个顶点连通。任意两条不同的原生射线，其绝对内积只能为 $0$ 或 $1/2$，可由坐标基与半整数符号向量直接核对。连通三元组至少有一对绝对内积为 $1/2$，那一对的二阶 Gram 子矩阵最小特征值为 $1/2$。把这两个坐标上的最小特征向量补零，在三阶矩阵中代入瑞利商，就得 $\lambda_{\min}\le1/2$。上述三元组达到上界。该最优性针对这一个 Gram 误差估计；双侧标架的实际测量容差还受各回路结构影响。

### 如何给十二条原生射线分配观测权重？ {#ou-twelve-hurwitz-probe-weights}

`MODEL` 在同一个已标定的实四维标架中，从标量种子制备探针射线 $s$。每次指定一个有序地址 $(a,b)$，施加一步 $G_{a,b}(q)=h_aq\bar h_b/4$，其中左右各有八种 $h=(1,\pm1,\pm1,\pm1)$。对可重复准备的单位输入 $u$ 读保真度 $\kappa_s(u)=(s\cdot u)^2$，其中 $s$ 取单位代表。在四条坐标射线 $e_0,\dots,e_3$ 和八条半整射线 $(1,\pm1,\pm1,\pm1)/2$ 上分配权重 $w_s\ge0$，总和为一。比较两个输入的理想读数时，用加权均方差 $L_w(u,v)=\sum_s w_s(\kappa_s(u)-\kappa_s(v))^2$，其平方根是均方根读数差。下文取遍所有实正交单位输入对，求 $L_w$ 的最小值。[探针与一步制备](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7359328706)

`ARGUED` 由已有的等权距离公式，在每条射线占 $1/12$ 时，$L_w(u,v)=[1-(u\cdot v)^2]/6$。因此每个正交对的均方差都是 $1/6$，均方根差为 $1/\sqrt6$。任意权重的最坏分离量也至多是 $1/6$。以 $1/3$ 的概率均匀抽取六个无序坐标轴对中的一对，以 $2/3$ 的概率取 $(e_0+e_1)/\sqrt2$ 与 $(e_0-e_1)/\sqrt2$。在两类测试中，坐标探针的平均平方差分别为 $1/2$ 与 $0$，半整探针的平均平方差分别为 $0$ 与 $1/4$，所以混合后每个探针的平均平方差都是 $1/6$。任何归一权重下，这个平均值都给最小值一个上界。[十二参考的等权距离公式](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-twelve-native-rh-readout) · [两类正交测试](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7359478077)

`CERT` 为判定等号，取 $35$ 对有有理代表的正交射线作行，十二条固定探针作列。矩阵 $M$ 的元素是将输入代表单位化后所得的保真度差的平方。四组输入依次为六个轴对、一个 $e_0\mathbin{\pm}e_1$ 对、$24$ 个 $5e_i\mathbin{\pm}(3e_j+4\epsilon e_k)$ 对（$i,j,k$ 互异，$j<k$，$\epsilon=\pm1$），以及四个 $(1,a,1,b),(1,a,-1,-b)$ 对（$a,b=\pm1$）。各组总概率依次为 $1/3,2/9,2/9,2/9$，组内均分。精确有理复算得到列秩 $12$，各行概率严格为正，各列的加权均值均为 $1/6$。[第二条评论的 Python 代码块，见四组输入、列均值断言与秩循环（正文第 21–56 行）](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7359478077) [固定版本复算源码](https://github.com/the-omega-institute/trureturing-experiments/blob/4d66c9a4af7496cc3b5c72cc105d2910a66b7d8f/experiments/ch39-omega-research/replay/native-hurwitz-probe-weights.py)

`ARGUED` 若某个权重使所有实正交单位输入对的分离量至少为 $1/6$，上述 $35$ 行也都至少为 $1/6$。由于行概率全为正且加权平均恰为 $1/6$，每一行都必须取等。列满秩使方程 $Mw=\mathbf 1/6$ 至多有一个解，故等射线权重是这十二探针下的唯一最优解。[从有限见证判定等号](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7359478077)

`CERT` 沿用门步数检验的原样整数种子 $(2,0,0,0)$。对上述 $64$ 个显式地址只执行一道门，$64$ 次都通过模四整除。按门后射线汇总，四条坐标射线各有八个地址，八条半整射线各有四个地址。[书内的整数制备](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-gate-identification) · [第一条评论的 Python 代码块，见模四断言与地址计数（正文第 26–34 行）](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7359328706) [固定版本复算源码](https://github.com/the-omega-institute/trureturing-experiments/blob/4d66c9a4af7496cc3b5c72cc105d2910a66b7d8f/experiments/ch39-omega-research/replay/native-hurwitz-probe-distance.py)

`ARGUED` 同一射线上的地址给出相同的保真度，故最优地址权重恰是使这 $64$ 个可显式指定的一步地址在每条射线上的总权重为 $1/12$ 的分配。若在每条射线内均分，坐标射线的每个地址权重为 $1/96$，半整射线的每个地址权重为 $1/48$。[按输出射线汇总](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7359478077) · [已有的均分配权](appendix-a-native-haar-moment-denominators.md#ou-native-projective-sixth-moment)

### 何时两次保真度读数足以确定范数的二次特征？ {#ou-rational-gram-character-probes}

`MODEL` 前面的格拉姆矩阵用于分析实射线标定。这里固定同一个非零有理四元态 $q$，每条探针射线以非零有理向量 $a$ 为代表，报告精确有理数 $\kappa_a=(a\cdot q)^2/(N(a)N(q))$，其中 $N(q)=q\cdot q$。对奇素数 $\ell$，以 $c_\ell(r)$ 记非零有理数 $r$ 的单位部分 $\ell^{-v_\ell(r)}r$ 模 $\ell$ 的二次特征。目标 $c_\ell(N(q))$ 对非零有理缩放不变。若有整代表的平方范数为 $p^k$，其中 $p\ne\ell$ 为素数且 $k\ge1$，目标便是 $\chi_\ell(p)^k$。

`ARGUED` 任一非零报告即给出 $c_\ell(N(q))=c_\ell(N(a))c_\ell(\kappa_a)$。坐标探针可能遇到零报告。模七时，任取三轴足够，三报皆零时落在剩余坐标轴上，平方范数是有理平方。若只取两轴，未测坐标上的 $(1,1)$ 和 $(1,2)$ 同报双零，平方范数 $2$ 和 $5$ 的 $c_7$ 值相反。由单位四元数左乘和右乘定义的 64 个双侧门都保持平方范数，故在门字前后读到相同的符号。[坐标读数与范数守恒](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7358930381)

`ARGUED` 两个固定且线性独立的有理探针对全部非零有理输入都能判定符号，恰当于其格拉姆行列式 $g=N(a)N(b)-(a\cdot b)^2$ 满足 $v_\ell(g)$ 为奇数且 $c_\ell(g)=1$。双零读数把未知态限制在公共正交补。在那里选有理正交基，范数化为 $As^2+Bt^2$。令 $M$ 的列为两根探针及这两根核基向量，则其格拉姆矩阵分块，给出 $gAB=\det(M)^2$。若两个系数的赋值同奇偶，按 $\ell$ 的整数次幂重标定一根基向量使赋值相同，再除去共同的 $\ell$ 幂，得到单位系数 $A_0,B_0$。对任意非零目标 $h$，在 $\mathbf F_\ell$ 中，$A_0\{x^2\}$ 与 $h-B_0\{y^2\}$ 各有 $(\ell+1)/2$ 个元素，必相交。取整数代表即可在双零核上实现两种符号。若赋值异奇偶，则赋值最小的非零项决定符号，两根基向量又分别实现 $c_\ell(A)$ 与 $c_\ell(B)$。因此在赋值异奇偶时，双零读数可以判定符号恰当于 $c_\ell(A)=c_\ell(B)$，此时用任一基向量预先算出答案。由 $gAB$ 为有理平方即得格拉姆判据。单根探针或两根共线探针的三维核总有两个同奇偶系数，因此在全体非零有理态上，零读数不能区分两种符号。[逐素数格拉姆判据](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7359104591)

`ARGUED` 模七时可取相互正交的 $(0,2,-1,0)$ 和 $(0,3,6,-5)$。双零核上的范数为 $s^2+14t^2$，非零态的单位符号恒正；因此两根探针已经达到下界。这里假定可以选用指定射线并读取精确值。[有理正交标定](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7359008898)

`CERT` 在十二条 Hurwitz 单位射线中，66 对不同探针给出 18 个 $g=1$ 和 48 个 $g=3/4$。[全部配对的有理复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7359104591)

`ARGUED` 因为 $1$ 的赋值总为偶数，而 $3/4$ 仅在 $\ell=3$ 时赋值为奇数且 $c_3(3/4)=+1$，原生字典中恰有这 48 个非正交配对在模三时充分。

### 知道切面方向，可以少读几项？ {#ou-registered-and-hidden-native-cut-probes}

`MODEL` 要从保真度读数辨认一条四维实射线，观察者能否在取数前用到切面的方向？仪器有四条坐标轴探针和八条由 $(1,\pm1,\pm1,\pm1)/2$ 给出的半整探针。每条单位探针 $s$ 对单位输入 $u$ 读出 $(s\cdot u)^2$。一次切割要求输入垂直于一条原生锚射线，两次切割要求它同时垂直于两条不同的原生锚。仪器按已知的制备信息预选探针，随后要能辨认每一个容许输入。

| 输入满足的约束 | 切面锚已告知 | 仅告知约束类别 |
| --- | ---: | ---: |
| 一道切面 | 5 | 9 |
| 两道切面，两锚互相正交 | 2 | 9 |
| 两道切面，两锚彼此非正交 | 2 | 6 |

`ARGUED` 表中各数为能保证恢复射线的最少探针数。已知一道切面时，可把锚取为第一坐标轴。其余三轴取两条，用归一化补齐第三个轴读数。半整探针在切面内给出四种体对角读数，取三种就能恢复投影矩阵的三个非对角元。缺少所需轴或对角方向时各有一对射线给出相同读数。已知两锚时，输入被限定在二维平面内。选两条投影到该平面后既不平行也不垂直的探针，可由双角的两个分量恢复方向模 $\pi$。单次平方读数留下一组镜像歧义。[一次切面的判据](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7360256766) · [两次切面的判据](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7360301527)

`ARGUED` 隐去锚标签后，若只承诺一道切面，或承诺两锚互相正交，则需要九条探针。三组原生正交基各取三条即可恢复全部报告。若某基缺两条，这两条本身就是不可区分的候选，同基另外两条可作它们共同的隐藏锚。若承诺两锚非正交，在两个半整基各取三条就够。补全其余两项后，八个符号方向给出全部坐标两两乘积。至少三个坐标非零时，这些乘积确定射线。只有两个时，锚约束迫使其绝对值相等。只有一个非零坐标的输入不满足该约束。[隐藏锚下的恢复](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7360437163)

`CERT` 检验最后一行的下界，只需枚举坐标绝对值至多三、首个非零坐标取正的本原整数向量。取其中垂直于某对非正交原生锚的 $156$ 条射线。对每个五探针集合，比对这些射线的五项保真度，有理数判等只需整数交叉乘法。全部 $792$ 个集合都出现了两个不同输入具有同一报告，每个输入都带有满足约束的锚对。故任何五探针方案都有反例。将这里的读数个数换算为时间步长，还须另给时钟的演化律。[整数复算与锚见证](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7360543897)

### 恢复同一截面后，双侧门能交换两个镜像报告吗？ {#ou-bilateral-registered-chair-observer}

`MODEL` 前面的标定比较实旋子射线。这次在纯虚三维截面 $V=\mathrm{span}(i,j,k)$ 中比较两种铺砌。取 Chair44 的未刻面七格骨架，由一个 $2\times2\times2$ 立方体去掉正角单元得到。每套铺砌用同一朝向的平移副本，平移格分别取 $L_+=\ker(x+2y+4z\bmod7)$ 与 $L_-=\ker(x+4y+2z\bmod7)$。用瓷片的三条面法向线作坐标轴，选取在缺角对角线 $d=i+j+k$ 上投影为正的方向，并固定空间取向。轴名因此可循环换用。取任一瓷片的包围盒中心作原点，在闭球内逐点记录其他包围盒中心的完整位移，同时保留原点。半径以小立方体边长为单位。[七格骨架与面板接合](https://github.com/the-omega-institute/trureturing-books/blob/9cb52c0a96d77a929470ed3131a4190ed0b996d0/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md#sec-ch30-9-3) · [两个格的中心采样](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7357482199)

`ARGUED` 七个单元原点在两种商下都恰好取遍七类，所以两格各给一个平移铺砌。三个轴向七步平移是独立周期。交换后两轴的反射 $S(x,y,z)=(x,z,y)$ 互换两个格，也保持单块瓷片。要求整块瓷片对应时，面法向迫使刚体运动的线性部分为带符号的轴置换，缺角方向再迫使各轴符号为正。保向的选择只剩循环置换，分别保持两个不同的格，因而无法互换两种整砖铺砌。[整砖等距与周期的推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7357509971)

`MODEL` 允许从 64 枚双侧几何门中任意选取有限字，包括空字。每步作用为 $X\mapsto u_\epsilon X\bar u_\eta$，其中 $u_\epsilon=(1+\epsilon_1i+\epsilon_2j+\epsilon_3k)/2$，两组三符号独立选取。中间可离开 $V$，末态须送回整个 $V$ 并固定有向向量 $d$。固定优先级与逐步整除会进一步限制实际可走的字。[门的定义](https://github.com/the-omega-institute/trureturing-books/blob/9cb52c0a96d77a929470ed3131a4190ed0b996d0/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3) · [末态标定](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7357578004)

`ARGUED` 任一字的作用为 $T(X)=UX\bar W$。因 $V^\perp=\mathbb R1$，末态保留 $V$ 当且仅当 $U\bar W=s\in\{\pm1\}$，此时 $T|_V=s\,\mathrm{Ad}_U$，其中 $\mathrm{Ad}_U(X)=UX\bar U$。每个左生成元的共轭矩阵对角元为零，非对角元为 $(\epsilon_a\epsilon_b\pm\epsilon_c)/2$，其中 $c$ 是余下的轴。它的条目都是整数，正交性迫使每行每列恰有一个 $\pm1$，所以它是带符号的坐标三轮换。乘积的置换为偶，且三个符号之积为正。若还要求 $T(d)=d$，三个最终坐标符号均为正，故 $s=1$。所得作用恰为循环群 $C_3$。空字给出恒等，左右都取 $u=(1+(i+j+k))/2$ 或都取 $u=(1-(i+j+k))/2$ 的一步门给出两个相反方向的三轮换。循环换轴只将每组同余权重乘以模七单位，因而两个格各自保留。[任意有限字的推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7357578004)

`ARGUED` 闭球半径小于 $\sqrt5$ 时，两格都只含原点和落在球内的 $\pm(1,1,1)$。平方范数为 $1$ 或 $4$ 的轴向位移和平方范数为 $2$ 的两轴带号单位和都不满足同余式。平方范数为 $3$ 时，三项带号权重之和只有在同号时才是七的倍数。平方范数为 $5$ 的整数向量都是 $(\pm2,\pm1,0)$ 的置换。对 $L_+$，系数 $2$ 使权重 $1,2,4$ 依次变为 $2,4,1\pmod7$。这三个余数与它们的负数不重合，故单位项必须用相反符号配上同余的权重。同余式于是留下 $(2,-1,0)$ 的三个循环置换及其负向量，$S$ 把它们送到 $L_-$ 的另一组六点，两组互不相交。因此在上述有向瓷片标架下，首次可辨的闭球半径恰为 $\sqrt5$。[半径下界与壳层推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7357482199)

`CERT` 对每个格，只输入平方范数为 $5$ 的上述六个整数位移，逐点计算 $(v_x-v_y)(v_y-v_z)(v_z-v_x)(v_x+v_y+v_z)$。在 $L_+$ 中，代表点 $(2,-1,0)$ 给 $3(-1)(-2)(1)=6$，循环换轴和整体取负保持项值。交换后两轴给相反项值。六项和依次为 $36$ 和 $-36$。[六点公式与代表点的精确复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7357482199)

`ARGUED` 换一种采样方式，结论也会改变。$S$ 是保距双射，所以在任意半径内只记录距离和重数会得到相同报告。去掉标架后，两格的中心对称性使保向旋转 $-S$ 也互换两格。若把闭球内的中心位移正交投影到 $y=z$ 平面，投影 $P$ 满足 $PS=P$，所以任意相同半径下的投影点及其重数都相同。[径向读数的保距配对](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7357482199)

[续读在一个初态上重合的门作用。](appendix-a-rational-orthogonal-gates.md#sec-ou-gate-coincidences)

#### 六点镜像壳层的精确投影计数 {#ou-seven-chair-shadow-integer-replay}

`CERT` 取上节 $L_+,L_-$ 中平方范数恰为 $5$ 的整数点，分别记为 $A,B$，每壳六点。对全部 $36$ 个 $a-b$（$a\in A,\ b\in B$），除以坐标绝对值的最大公约数，并选取首个非零坐标为正的代表 $n$。每个法向下，以整数向量 $K_n(a)=(n\cdot n)a-(a\cdot n)n$ 作为壳点 $a$ 的计数键。对每个键取两壳计数的较小值，再把这些最小值相加。下表给出跨壳差产生的全部法向和各自的共享份数，适用于这对固定壳层的共标定精确正交投影。

| 法向代表 | 每个方向的共享份数 |
| --- | ---: |
| $(1,-1,0),(1,0,-1),(0,1,-1)$ | 6 |
| $(1,1,0),(1,0,1),(0,1,1)$ | 2 |
| $(4,-1,-1),(1,-4,1),(1,1,-4)$ | 2 |
| $(1,1,-1),(1,-1,1),(1,-1,-1)$ | 2 |

[原始叉积复算代码](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7358807476) · [模七素数幂制备与总变差](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-mod-seven-mirror-shell-projections)

#### 隐藏标尺后，两个坐标还能给出哪些素数信息？ {#ou-hidden-frame-prime-residues}

`MODEL` 在模七商上取四种带名缺陷位置 $(0,2,6),(0,6,4),(0,6,2),(0,4,6)$ 之一。取 $X\ge2$，在 $p^j\le X$、$j\ge1$、$p\ne7$ 的素数幂中按 $\log p$ 抽样，记 $N=p^j\bmod7$、$k_s=\Pr(N=s)$。制备者可依 $N$ 选种子，随后另行均匀抽取同一仿射标尺 $t\mapsto at+b$（$a\ne0$），作用于全部三个坐标。最后只将 $N$ 加到第三个读数，得到 $(x,y,z')$。观察者知道坐标名称，镜像与标尺隐藏。

`ARGUED` 单个坐标是均匀的。若读 $(x,z')$，给定 $N=n$，差 $d=z'-x$ 均匀遍历 $n$ 以外的六个余数。因此总体直方图 $q_s=\Pr(d=s)$ 满足 $k_s=1-6q_s$。对任何按 $\chi(0)=0$ 延拓的非主模七特征，$-6\,\mathbb E\chi(d)=\sum_s k_s\chi(s)$。这给出了由两个坐标的重复抽样估计五个复特征和的方法。[条件分布与逐项反演](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362683427)

校准仪器时允许任意非零输入 $N$，对它和所有容许的隐藏制备策略取最坏情形。若已掌握特定截高的先验，可以利用这项额外信息，例如 $X=2$ 时输入恒为 $2$。要在一次制备中辨认输入，可保留三个坐标并计算 $z'-x-c(y-x)$，其中 $c=3,5$。两个结果构成无序对 $\{N,J\}$，因为恰有一个线性形式消去种子，而另一个加入均匀的非零差。去掉零后，若有两个候选就等概率猜一个，最坏正确率为 $7/12$。取均匀非零输入并公平重抽镜像时，两个非零候选的完整报告似然相同，给出最优性。[单次判别与总变差界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362767258)

整个试验只抽一次 $N$。每轮三坐标查询前，制备者可依 $N$ 与历史重选种子，随后独立均匀抽取 $(a,b)$，标定三个坐标，再给第三个读数加 $N$。将各轮无序对取交并去零。$t$ 轮后仍有歧义的概率恰为 $5/6^t$，因为所有干扰值必须等于同一个错误的非零余数。两轮的最优最坏正确率为 $67/72$。等到交集只剩一个再停，零错辨认的最优最坏平均开销为两次三坐标查询。若输入均匀非零且镜像逐轮独立公平抽取，尚余两项时完整历史在两个候选下等似然。此时零错辨认必须继续，这也给出两轮正确率与平均开销的最优性。[独立标尺与停止规则](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362806391)

#### 每张坐标方格都为负时，七格铺砌与边符号的最小共同周期胞有多大？ {#ou-seven-chair-negative-face-period}

`MODEL` 给上面同朝向的七格骨架铺砌加入一项独立规定的边符号读数。固定标号坐标轴和瓷片原点格 $L=L_+$ 或 $L_-$，给整数立方格每条无向单位边赋一个符号，要求每张基本坐标方格的四边乘积为 $-1$。允许的共同周期须同时保留边符号和瓷片原点。模型只使用骨架占据和边号。带浮雕的 Chair44 另由其面板几何约束接触。[符号模型](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7361951272) · [Chair44 的面板与周期，§1.2–2](https://arxiv.org/html/2609.19214v1)

`ARGUED` 原来七格的胞无法容纳这样的符号。在七点商群上取全部七张平行方格，边积中每条对应方向的边出现两次，乘积应为 $+1$；七张负方格的乘积却为 $-1$。共同周期格包含于 $L$，所以体积必须是七的倍数。将原点格加倍就能达到下一个可能体积。令 $\ell(x,y,z)=x+y\pmod2$、$h(x,y,z)=y+z\pmod2$，从 $v$ 沿正 $i$ 轴出发的边取 $(-1)^{\ell(v)h(e_i)}$。互换任意两个不同轴的单位步时，边积相差 $(-1)^{\ell(e_i)h(e_j)+\ell(e_j)h(e_i)}=-1$。所有 $L\cap\ker\ell$ 平移都保留上述赋值。因此两种原点格的最小共同周期胞体积均为 $14$。[七格阻碍与十四格构造](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7361951272)

`ARGUED` 因为 $L$ 的指数为七，每个 $v\in\mathbb Z^3$ 都满足 $7v\in L$ 且 $7v\equiv v\pmod2$，所以坐标模二化简给出 $L/2L\cong\mathbb F_2^3$。因此 $L$ 的每个指数二子格都形如 $P=L\cap\ker\ell$，其中 $\ell$ 是一个非零的模二线性形式。

`CERT` 复算对三轴模七权重 $(1,2,4)$、$(1,4,2)$ 分别枚举七个非零 $\ell$。在每个 $\mathbb Z^3/P\cong\mathbb Z/7\times\mathbb Z/2$ 上，第 $i$ 轴的增量为 $(w_i,\ell(e_i))$。每个顶点和每根轴对应一条边号变量，每个顶点和每对轴对应一条方格方程。对 $42$ 个变量与 $42$ 条要求四边异或为一的方程作二元消元。每个 $L$ 恰有三个相容候选，分别为 $\ell=x+y,x+z,y+z$。每个相容系统的秩为 $26$，留下 $16$ 个自由符号位。 [原评论的 `replay()` 代码块](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7361951272)

`ARGUED` 在十四点商图上，各顶点可独立选择符号基准。每条边的符号乘以两个端点的基准符号。每张方格的角点基准号各出现两次，方格边积不变。商图连通，只有两个常值选择固定所有边号，所以每个等价轨道有 $2^{13}$ 个赋值。因此在每个最小胞上，恰有八个顶点换号等价类。

`MODEL / ARGUED` 若坚持七格原点周期，可改问最少要容许几张方格的四边乘积为正。以正 $x$ 轴单位步校准商群的模七标号，用每张正坐标方格的起点标记位置。同一法向的七个边积相乘为正，其正方格数必为奇数。因此三个法向各至少有一张缺陷。 `CERT` 对每个法向恰取一处位置 $(d_x,d_y,d_z)$，逐一检验 $7^3$ 组方程，每个原点格均有十四组解得出边符号，因此三处可达。平移令 $d_x=0$。轴步长 $(1,2,4)$ 给出的 $(d_y,d_z)$ 恰为 $(2,6),(6,4)$，步长 $(1,4,2)$ 给出 $(6,2),(4,6)$。 `ARGUED` 只报一处缺陷时，平移可使其出现在任一点。若报 $y,z$ 两法向的相对位置 $d_z-d_y$，所得模七数在前一种格为 $4,5$，在后一种格为 $2,3$。因而在缺陷数最少、正 $x$ 向已校准的条件下，两处就可区分两个镜像格。[七格缺陷方程与复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362117270)

## 同一个素数幂在两道切面上留下什么关联？ {#ou-paired-prime-octant-characters}

`MODEL` 从与 $105$ 互素且 $n=p^j\le X$ 的素数幂中按 $\log p$ 抽取一个输入，其中 $j\ge1$、$X\ge2$。总权 $A(X)$ 是这些 $\log p$ 之和。取勒让德符号 $x_i=(n/\ell_i)$，其中 $\ell_i=3,5,7$。从固定带向轴出发，沿八面体边的短弧作水平输运，每条边耗时一拍。在三个坐标大圆上各删一边。设置 $e\in\{\pm1\}^3$ 指定第 $i$ 轴两条入射删边使用同一端点（$e_ix_i=1$）或相反端点（$e_ix_i=-1$）。仪器报告最短负号返回的有向路线条数 $M_e$。[素数幂制备与删边设置](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7363376739)

`CERT` 对每个删边配置及带向起点，首次负号返回恰需六拍。若至多一轴使用相反端点，则 $M_e=2$，否则 $M_e=6$。因此 $b_e=(4-M_e)/2$ 是三个 $e_ix_i$ 的多数符号。[六拍路线的整数递推](#ou-paired-prime-octant-route-replay)

`ARGUED` 取 $e^0=(+,+,+)$，令 $e^i$ 只翻转第 $i$ 轴。保持同一输入 $n$，在设置 $0,i$ 上分别读 $b_0,b_i$。若另外两轴同号，翻转 $i$ 后多数不变。若异号，多数翻转。因此 $b_0b_i=x_jx_k$，其中 $j,k$ 为另两轴。三种成对设置给出三个二次特征的均值。把 $2b_e=\sum_i e_ix_i-(\prod_i e_i)(\prod_i x_i)$ 用于四个边际均值，四行互相正交，因而可反演三个一次及一个三次乘积均值。七项经 Walsh 反演给出八种符号三元组的总体概率。中国剩余定理给出每组对应的六个模 $105$ 单位类。点质量张成输入分布所在的向量空间，因此在八种点质量上成立的反演恒等式，由线性推广到任意输入律。[成对读数与反演](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7363455581)

`CERT` 有限复算枚举模 $105$ 的 $48$ 个单位类，并对八种符号输入的点质量核对反演。[单位类枚举的 `replay()`](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7363376739) · [点质量反演的 `replay()`](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7363455581)

`MODEL` 如果仪器只比较抽到的路线，在两种设置间保持同一个 $n$。给定 $n$ 和两个删边配置，各设置从自己的 $M_e$ 条最短有向负号回返路线中均匀有放回抽两次，四次抽样相互独立。每个设置只报告两条路线是否相同。[匿名路线采样协议](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7363510385)

`ARGUED` 同一设置中的相同指示量 $I$ 满足 $\Pr(I=1\mid M)=1/M$，故 $6I-2$ 对 $b=(4-M)/2$ 无偏。给定输入及两个删边配置，两设置的指示量独立，所以两个估计量的乘积对 $b_0b_i$ 无偏。[碰撞率与符号关联](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7363510385)

`ARGUED` 令 $\Delta(X)$ 为八项总体概率到均匀律的总变差距离。第三章的狄利克雷 GRH 定理为模 $105$ 及其约数提供文献定理 3 所需的零点条件。定理 3 给出每个模 $105$ 单位类的素数幂权重为 $X/48+O(\sqrt X\log^2X)$。每个符号类合并六项，总权 $A(X)=X+O(\sqrt X\log^2X)$。归一化后得到 $\Delta(X)=O(X^{-1/2}\log^2X)$。[@thm-ou-ch03-imported-rh] · [既约剩余类估计，定理 3](https://arxiv.org/pdf/2003.01925v4#page=2)

`ARGUED` 反向对每个非空轴集 $J$，其勒让德符号乘积的期望绝对值至多为 $2\Delta(X)$。若对每个 $\epsilon>0$ 在所有充分大实截高上有 $\Delta(X)=O_\epsilon(X^{-1/2+\epsilon})$，乘回 $A(X)\le X\log X$ 并吸收对数，给出七个非主二次特征的未归一化 Mangoldt 和界 $O_\eta(X^{1/2+\eta})$，其中 $\eta>0$ 任意。换成本原特征时，每个需补回的底素数至多贡献 $\log X$。随后对本原和作 Mellin 积分，结合 Euler 乘积和函数方程，得导子 $3,5,7,15,21,35,105$ 的相应实本原 $L$ 函数的非平凡零点均在临界线上。归一化的主特征期望恒为一。[解析反推与七支特征](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7363562790) · [Euler 乘积与函数方程](https://dlmf.nist.gov/25.15)

### 六拍路线的整数递推 {#ou-paired-prime-octant-route-replay}

`ARGUED` 相邻顶点 $u,v$ 是正交的单位纯虚四元数。沿短弧的水平提升绕 $u\times v$ 转四分之一圈，对应左乘 $(1+u\times v)/\sqrt2$。旋转轴垂直于弧上的点，故该提升没有绕当前轴的纤维分量。[八面体短弧与水平提升](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-octahedral-phase-readout)

`CERT` 枚举各坐标大圆的四条边中删去哪一条，再取六个带向起点中的任一个，共 $4^3\cdot6$ 种输入。起点和四元数 $1$ 的状态计数置一。每一拍沿每条保留边 $u\to v$，把当前四元数分子 $Q$ 变为 $(1+u\times v)Q$，并将计数加到新状态 $(v,(1+u\times v)Q)$。第 $t$ 拍的公共分母是 $(\sqrt2)^t$，偶数拍用起点处的分子 $-2^{t/2}$ 读取负号返回次数，奇数拍的整数分子无法等于 $-(\sqrt2)^t$。依次迭代到第六拍。按使用相反端点的轴数 $0,1,2,3$ 分组，四组分别有 $48,144,144,48$ 种输入，各组在第六拍的返回次数依次为 $2,2,6,6$，之前均为零。此复算枚举的是每个大圆缺一边的八面体及其带向起点。[删边同异与路线数的对应](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7363376739)

<a id="ou-noisy-radial-clock-gaps-calculation"></a>若参考谱在某个原子两侧留出空隙，快门读数需要多大的误差才会混淆两个支持？ [径向支持空隙与快门校准](appendix-g-fixed-clock-shutters.md#ou-noisy-radial-clock-gaps-calculation) <a id="ou-reference-click-scale-efficiency"></a><a id="ou-waist-cubic-slip-reading-details"></a><a id="ou-waist-four-origin-free-chords"></a><a id="ou-folded-clock-drifting-references"></a>已知谱目录时，两臂参考点击可校准效率。下列算例比较三次滑移、缺少原点的弦长与参考漂移怎样影响识别。 [两个参考臂如何分别标定尺度与效率？](appendix-a-waist-design-corrections.md#ou-reference-click-scale-efficiency) · [均值重合时还能辨路吗？](appendix-a-waist-design-corrections.md#ou-waist-cubic-slip-reading-details) · [失去读数原点的四通道算例](appendix-a-waist-design-corrections.md#ou-waist-four-origin-free-chords) · [参考点漂移下的折叠时钟](appendix-a-waist-design-corrections.md#ou-folded-clock-drifting-references)

## 探测器的共同增益与偏差 {#ou-native-complementary-affine-detector}

`ARGUED` 允许每条分辨率读数共用一个未知乘性增益 $a>0$。取两个严格测地线间隙 $0<t_1<t_2<t_*$，并在 $t_b$ 取一对互补平衡设置。令 $W=\max(Q_+,Q_-)-P$，测得 $g_j=2a\sin(t_j-P)\cos W$，其中 $j=1,2$，以及 $b_\pm=a\mathscr B(P,Q_\pm)$。比值 $g_1/g_2=\sin(t_1-P)/\sin(t_2-P)$ 随 $P$ 严格递减。其导数为 $-\sin(t_2-t_1)/\sin^2(t_2-P)$。

已知 $P$ 后，因 $\mathscr B$ 在第二坐标上递减，较小的平衡读数对应 $M=\max(Q_+,Q_-)$。比值 $g_2/\min(b_+,b_-)$ 等于 $2\sin(t_2-P)\cos(M-P)/\mathscr B(P,M)$。它在零预算处对 $M$ 的导数为 $2\sin t_2\,c_b/\mathscr B(0,0)^2>0$，故对小预算可以恢复 $M$。用 $2\sin(t_2-P)\cos(M-P)$ 除 $g_2$ 得到 $a$。两条带标签的平衡读数各除以 $a$ 后反演，得到 $Q_+,Q_-$。同一反演适用于 $u=v$。固定间隙且增益取自正数的紧区间时，分母和单调导数的绝对值都远离零，所以反演局部为 Lipschitz。

若还含有共同的加性偏差，用第五个设置 $t=0$ 读出。名义两球有公共轴向点。独立偏移取零，再施加任一允许的共同偏移，即可构造重合的可行对。该设置的无误差分辨率为零，所以读数就是偏差。四个非零间隙读数减去此读数后，沿用增益反演。若原始读数每项误差至多为 $\xi$，每项修正读数误差至多为 $2\xi$。作两条平衡读数之差时，共同零间隙读数的误差会抵消。

共同的含噪零间隙读数进入全部四个修正读数。用原始坐标中逆矩阵各行的绝对值之和，可将其作用计入锐局部误差系数。在名义增益 $a_0$ 处，写 $B_0=\mathscr B(0,0)$、$s_j=\sin t_j$、$c_j=\cos t_j$、$\Delta=\sin(t_2-t_1)$。记原始读数增量为 $z_0,z_1,z_2,z_+,z_-$，令 $\widehat z_i=z_i-z_0$。逆线性化为

$$
\begin{aligned}
\Delta b&=z_0,\\
\Delta P&=\frac{s_1\widehat z_2-s_2\widehat z_1}{2a_0\Delta},&
\Delta a&=\frac{c_1\widehat z_2-c_2\widehat z_1}{2\Delta},\\
\Delta d&=\frac{z_--z_+}{2a_0c_b},\\
\Delta e&=(p_b/c_b-1)\Delta P+
\frac{B_0}{a_0c_b}\Delta a-\frac{\widehat z_++\widehat z_-}{2a_0c_b},\\
\Delta u&=(\Delta P-\Delta d)/2,&\Delta v&=(\Delta P+\Delta d)/2.
\end{aligned}
$$

因此 $P,a,d$ 的原始误差系数分别为 $s_2/(a_0\Delta)$、$c_1/\Delta$ 和 $1/(a_0c_b)$。若 $R_1,R_2$ 是 $e$ 行中 $z_1,z_2$ 的系数，则该行的误差系数为 $|R_1|+|R_2|+1/(a_0c_b)+|1/(a_0c_b)-R_1-R_2|$。末项是 $z_0$ 的贡献。在半径为 $\rho$ 的参数邻域内，正向和反向余项的相对 Lipschitz 量级均为 $O(\rho)$。因此可行范围的中点与内部点的原始坐标相反扰动给出匹配的极小极大极限。极限次序沿用三条标定读数的比较。

## 仪器增益与偏差未知时的最少设置数 {#ou-native-affine-minimum-settings}

`ARGUED` 同时恢复三个正预算和仪器增益、偏差至少需要五个标量设置。允许下一设置由此前的精确读数任意确定。沿用原生探针的最优盒距，制备角和间隔可取使旋转球有定义的任意固定值。固定设置的标量读数是 $\tan u,\tan v,\tan(e/2),a,b$ 的半代数函数。用单位圆上的余弦和正弦编码每次轴向旋转。三类短弧偏移分别满足 $\cos\delta_v\ge\cos(2v)$、$\cos\delta_u\ge\cos(2u)$、$\cos\delta_e\ge\cos e$，三个余弦阈值都是所列正切坐标的有理函数。单位四元数、固定半径的旋转球与正交实验室标架均为半代数集。两个探针列之差的盒范数是有限个绝对值的最大值。把紧集上的内层极小与外层极大写成带量词的条件，实量词消去即给出半代数性。仪器用仿射映射 $y\mapsto ay+b$ 作用于此最优值。

从预算和增益为正的五维开集开始。给定此前全部读数，在仍相容的半代数参数流形上取一个相对开、且当前标量读数可微的胞腔。若读数局部常值，保留同维开片。若读数在满维连通可微胞腔上变化，则某点的微分非零，正则水平集局部只降一维。把该水平集限制在足够小的半代数邻域。水平集上各点对应的下一设置相同。至多四次读数以后，仍有一个正维参数集产生同一串读数。即使选择设置的规则不连续，下界仍成立。五设置解码器在其局部严格支达到该下界。

## 五设置的最小极限预算误差系数 {#ou-native-affine-optimal-gaps}

`ARGUED` 每条原始读数的绝对误差至多 $\xi$，以 $u,v,e$ 中最大的绝对误差计量反演损失。固定标称增益 $a_0>0$。对一个严格平衡间隔 $t_b$ 和两个严格测地线间隔 $0<t_1<t_2<t_*$，记 $A=1-p_b/c_b$、$m=B_0/c_b$、$N(t)=m\cos t-A\sin t$。最大的极限预算误差系数来自 $e$。
$$
L_e=\frac1{a_0}\left[\frac2{c_b}+\frac{N(t_2)}{\sin(t_2-t_1)}\right].
$$

其逆矩阵行的两个测地线系数为 $R_1=-N(t_2)/(2a_0\sin(t_2-t_1))$ 和 $R_2=N(t_1)/(2a_0\sin(t_2-t_1))$。记 $\mu=(t_1+t_2)/2$、$\nu=(t_2-t_1)/2$，两系数之和为 $(A\cos\mu+m\sin\mu)/(2a_0\cos\nu)$。代入前述 $p_b,c_b$ 及 $B_0=D_0$，996 个有理区间给出
$$
m\cos t_*-(A+1/2)\sin t_*>0.5,\qquad
\frac1{c_b}-\frac{A+m\sin t_*}{2\cos(t_*/2)}>0.4.
$$

这些界给出 $R_1<0<R_2$，且零间隔读数的系数为正。把 $e$ 行各项的绝对值相加即得所列 $L_e$。第一个界也给出 $N(t_2)>\sin t_2/2$，因此 $L_e$ 大于 $u,v$ 的共同系数 $\sin t_2/[2a_0\sin(t_2-t_1)]+1/(2a_0c_b)$。各取相容坐标范围的中点便得到联合上界，由 $e$ 坐标给出下界。

由于 $N(t_2)>0$，该系数随 $t_1$ 严格增加。它对 $t_2$ 的导数为 $-N(t_1)/(a_0\sin^2(t_2-t_1))<0$。固定 $t_b$ 时，下确界由 $t_1\downarrow0$、$t_2\uparrow t_*$ 逼近，值为 $a_0^{-1}[2/c_b+m\cot t_*-A]$。同一组区间以外向二进有理数包住平方根，给出方括号内表达式对 $h=\sin(\pi/4-t_b)$ 的导数严格为负。因此让 $t_b\downarrow t_*$ 从平衡侧逼近，下确界落在 $(6.00979,6.00980)/a_0$。先在各个固定严格支设计下取噪声系数的极限，再让设计间隔逼近各端点。

## 所有间隔均为正时的变化 {#ou-native-affine-positive-geodesic-gaps}

`ARGUED` 保留两个互补严格平衡设置，以第三个中央严格测地线正间隔替换零间隔设置。正测地线间隔的线性化读数为 $\Delta b-2a_0\cos t\,\Delta P+2\sin t\,\Delta a$。三个不同间隔确定这三个增量，因为一条直线与单位圆至多相交两点。$e$ 的反演行给两个平衡读数各分配权重 $-1/(2a_0c_b)$。以 $1/a_0$ 为单位的三个测地线权重 $W_j$ 必须满足
$$
\sum_j W_j=1/c_b,\qquad
\sum_j W_j\cos t_j=A/2,\qquad
\sum_j W_j\sin t_j=m/2.
$$

记 $s=t_*/2$、$C=\cos s$、$S_s=\sin s$、$X=(AC+mS_s)/2$、$Y=(-AS_s+mC)/2$。函数 $[1+C-2\cos(t-s)]/(1-C)$ 在 $[0,t_*]$ 上的绝对值至多为一。将其与各权重相乘并求和，即得到 $\sum_j|W_j|$ 的下界。再计入两个平衡读数权重的绝对值，得到
$$
a_0 L_e\ge\frac{2(1/c_b-X)}{1-C}.
$$

固定任意多个正测地线设置时，同一个下界仍成立。在切模型中取 $\Delta b=(1+C)/(1-C)$、$\Delta P=C/[a_0(1-C)]$、$\Delta a=-S_s/(1-C)$、$\Delta d=0$。每个测地线增量都等于上述测试函数。再取 $\Delta e=2(1/c_b-X)/[a_0(1-C)]$，使两条平衡读数的增量都等于 $-1$。沿此方向作相反扰动，可以产生同一带噪读数。因此下界也适用于非线性反演。

令三个测地线间隔分别逼近 $0,s,t_*$，即可在极限中达到该下界。两端点权重之和为 $(1/c_b-X)/(1-C)$，右端权重减左端权重为 $Y/S_s$。中点权重为 $(X-C/c_b)/(1-C)$。同一组有理区间给出两个正端点权重和一个负中点权重，与测试函数的符号一致。在这些极限测地线节点，$u,v$ 的共同系数乘以 $a_0$ 后等于 $C/[2(1-C)]+1/(2c_b)$，小于 $e$ 系数。该下界对 $h$ 的导数在 996 个区间严格为负。再优化平衡间隔后，下确界落在 $(46.15693,46.15694)/a_0$。

逐个固定正测地线间隔计算时，所列 $P$ 导数随间隔趋零而趋向 $-2a_0$。实际零间隔设置的可行集合已相交，其读数对三个预算的导数均为零。两种设置由此给出不同的极限误差系数。 <a id="ou-waist-affine-exact-gain-derivation"></a><a id="ou-waist-catalogue-exact-gain-derivation"></a><a id="ou-waist-affine-unmatched-moment-gain-derivation"></a><a id="ou-waist-multivariate-free-moment-gain-derivation"></a><a id="ou-waist-affine-gain-growth-derivation"></a><a id="ou-waist-affine-spectral-deficit-derivation"></a>对有限制备表，仿射反演的误差放大取决于可变的谱矩和探针方向。 [仿射制备反演的精确误差增益](appendix-a-native-calibration-inversion.md#ou-waist-affine-exact-gain-derivation) · [固定制备表上的精确增益](appendix-a-native-calibration-inversion.md#ou-waist-catalogue-exact-gain-derivation) · [低阶矩同时变化时的最高矩增益](appendix-a-native-calibration-inversion.md#ou-waist-affine-unmatched-moment-gain-derivation) · [多参数制备的误差增益](appendix-a-native-calibration-inversion.md#ou-waist-multivariate-free-moment-gain-derivation) · [基准概率何时提高反演增益？](appendix-a-native-calibration-inversion.md#ou-waist-affine-gain-growth-derivation) · [秩一修正造成多大的谱缺口？](appendix-a-native-calibration-inversion.md#ou-waist-affine-spectral-deficit-derivation)

## 观测轴与门读数的依赖段落

<a id="mirror-arc-prime-throat-signed-octant-word"></a>

**同样的生成元各用一次，观察者凭什么读出弧段的拼接顺序？** `MODEL` 从信息可生成性沙盘取范数五素数旋子 $1+2i$。此处让它在四元数寄存器上左乘为 $A(q)=(1+2i)q$；原沙盘在空间方向上用旋子共轭。用三次正交切割所得的八分球符号标记空间分量，另保留四个归一化坐标平方。取 $w>0$ 的输出代表元以固定整体符号。[§30.6](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s06-information-generability-and-missing-arc-gaps.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/arc-completeness-missing-gap-sandbox/main.js) · [§30.7](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js)

把咽喉门取为 $J(q)=\bar q i$，即 $J(w,x,y,z)=(x,w,-z,y)$。从 $q=(0,1,1,1)$ 出发，直接用整数计算得到
$$
A(Jq)=(1,2,-3,-1),\qquad J(Aq)=(1,-2,-3,-1).
$$
`ARGUED` 两个输出的模方都为 $15$，全部四个坐标平方份额都为 $(1,4,9,1)/15$。两者却分别落在空间八分球 $(+,-,-)$ 和 $(-,-,-)$。相对共同腰部射线 $(1,1,0,0)$ 的平方投影 $(w+x)^2/(2\|q\|^2)$ 给出 $3/10$ 和 $1/30$。仅多保留这个有理读数，便能看到次序差 $4/15$。[§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/taiji-klein-mobius-reflux-sandbox/main.js)

再在两条指令末尾各接六个相同的 $A$，所得都是七次 $A$ 加一次 $J$。用已知的共同旋转作逆标定，仍给出同一读数差。这个安排借用 Spectre／Mystic 计数矩阵第一列的七与一作为受控字数。Chair44 的七外围加一中心是空间装配规则；判断拼法是否合法及是否非周期，还需分别使用相应拼片的匹配条件。这里检验的是从计数能恢复多少顺序信息。[§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/spectre-chair44-taiji-klein-sandbox/main.js)

## 沿路标记、轴信息与卦门抽样

<a id="mirror-pole-midpoint-detector-axis-knowledge"></a>

**保持[终点干涉](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-pole-midpoint-whichway-visibility)相同，观察者能否通过改变记忆窗方向，读到更多的路径信息？** `MODEL` 仍以 $w$ 向纯自旋出发。直达与折行在中点给出的布洛赫向量为 $w$ 与 $v=\cos\alpha\,w-\sin\alpha\,h$。让两份记忆记录自旋沿单位方向 $n$ 的正负本征态，记录内积为固定的 $\kappa\in[0,1)$。两路的记忆混合只有权重不同，因此迹距离为
$$
D_n=\tfrac12 |n\cdot(w-v)|\sqrt{1-\kappa^2}.
$$

`ARGUED` 若已标定 $h$，取 $n$ 平行于 $w-v$，便达到最大值 $\sin(\alpha/2)\sqrt{1-\kappa^2}$。若须在 $h$ 未告知时选定单一固定轴，记 $n_\parallel=n\cdot w$、$n_\perp=n-n_\parallel w$。让 $h$ 遍历横向平面，$|n\cdot(w-v)|$ 的最小值为 $\max\{0,(1-\cos\alpha)|n_\parallel|-\sin\alpha\|n_\perp\|\}$。故只有 $n=\pm w$ 把最坏情形的迹距离提高到 $\sin^2(\alpha/2)\sqrt{1-\kappa^2}$。

在给定 $h$ 的同一实验内，上述两种轴都位于 $(w,h)$ 平面。把标记写成记忆和态乘 $I$ 加记忆差态乘泡利矩阵 $\sigma_n$，两个记忆分量因 $\kappa$ 实而正交。两臂的联合态重叠为 $\big[(1+\kappa)+(1-\kappa)\cos\alpha\big]/2$，因为 $n$ 与逆旋转后的轴相差 $\alpha$，两轴的叉积垂直于初始布洛赫向量 $w$。因此这两种轴给出相同的终点条纹，同时能在记忆中留下不同数量的可辨路径信息。例如 $\cos\alpha=3/5,\ \sin\alpha=4/5,\ \kappa=3/5$ 时，事先知道方位与预先固定纵轴的迹距离分别为 $4/(5\sqrt5)$ 与 $4/25$，两者的可见度同为 $23/25$。

<a id="mirror-pole-marked-clock-two-calibrations"></a>

**若[中途的记忆标记](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-pole-midpoint-whichway-visibility)与钟差同时影响亮度，怎样分开测量？** `MODEL` 固定已知绕角 $\alpha$，让记忆只标记 $w$ 向自旋。令 $p=(1-\cos\alpha)/2$，则两臂的标记重叠给出可见度 $V=1-p(1-\kappa)>0$。再引入与自旋及记忆独立的标量相位延迟 $d$，在同一事件合束，匹配存储状态并校准其余相位。例如在赤道绕角为 $\pi/2$ 的等钟方案中，保持前半程与标记不变。直达钟后半程以 $v$ 走 $\pi/2$，另停留 $5\pi/4-\pi/(2v)$。首次到达仍对齐，直达减折行的固有时差为 $d=\pi/4-(\pi/2)q(v)$，其中 $q(v)=v/(1+\sqrt{1-v^2})$。速率 $3/5,4/5,12/13$ 分别给出 $+\pi/12,0,-\pi/12$。两路共享一次临界线零点抽样，用完整的正负零点谱、重数和 $1/[Z(1+\gamma^2)]$ 权重，记 $F(t)=\mathbb E\cos(\gamma t)$。可控增益 $g$ 下，暗端口读数为 $P(g)=[1-VF(gd)]/2$。[上游冻结的经典 RH 声明](https://github.com/the-omega-institute/trureturing/blob/074c85a26518083daac921bba2e56bbcc98d66e4/Golden/Frozen/state/D5/S3/Zeros/GRH.lean.json)

`ARGUED` 先测零增益，就有 $V=1-2P(0)$、$\kappa=1-2P(0)/p$。当 $d\ne0$ 时，[显式公式的第一个素数折点](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)给出 $g_*=\log2/|d|$ 与导数跃量 $J=-V|d|\log2/(2Z\sqrt2)$。两次测量合在一起满足
$$
\frac{g_*J}{1-2P(0)}=-\frac{(\log2)^2}{2Z\sqrt2}.
$$
这分别读出了标记重叠与延迟大小。对称的零点谱使 $d$ 与 $-d$ 等读。若只在 $0<g<G$ 找尖点，首跳须满足 $|d|>\log2/G$；$d=0$ 时曲线为常量。零增益亮度上的绝对误差 $\epsilon$ 给 $\kappa$ 带来至多 $2\epsilon/p$ 的绝对误差，故短小绕角会降低标记重叠的反演精度。若能在零增益附近精确读取连续曲线，还可用短延迟式 $ZF(t)=Z+(|t|/2)\log|t|+O(|t|)$，直接得到 $\lim_{g\downarrow0}[P(g)-P(0)]/[g\log(1/g)]=V|d|/(4Z)$。这解释了只找素数尖点与测量整个曲线拥有不同的分辨能力。有限零点表的平滑响应还需单独校准。[短延迟推导](https://github.com/the-omega-institute/trureturing-books/blob/eb0754d540818334186b8b7bf522c16d4735b32f/books/omega-unification/zh/ch03-s04-s09-prime-power-local-recovery.md#prime-local-clock-law-local-logarithm)

<a id="mirror-pole-complex-marker-phase-disk"></a>

**若两种中点记忆只相差一个相位，单看记忆辨不出路径，终点条纹还会变化吗？** `MODEL` 沿用[等钟路线的中点自旋标记](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-pole-midpoint-whichway-visibility)，现在允许等距标记作用中的 $\kappa=\langle m_+|m_-\rangle$ 为复数，$|\kappa|\le1$。相对的受控相位属于装置的标定。只给出两条记忆射线还不足以固定这个相位。令 $p=(1-\cos\alpha)/2$，其中 $0<\alpha<\pi/2$。

`ARGUED` 两臂联合态重叠为 $\zeta=1-p+p\kappa$，记忆单独可见的迹距离为 $D_{\rm mem}=p\sqrt{1-|\kappa|^2}$。两者满足
$$
D_{\rm mem}^2+|\zeta-(1-p)|^2=p^2 .
$$
在二维记忆中任意容许的 $\kappa$ 都可实现，故 $\zeta$ 填满以 $1-p$ 为圆心、$p$ 为半径的圆盘，且 $|\zeta|\ge\cos\alpha>0$。例如 $\kappa=-1$ 时两份记忆为同一射线，$D_{\rm mem}=0$，而 $\zeta=\cos\alpha$，零参考相位下的暗端口概率为 $p$。标记作用在两个自旋分量间留下的相位可以在终点测得。

若同时有[独立的零点相位延迟](#mirror-pole-marked-clock-two-calibrations)，调节参考相位 $\vartheta$ 可测 $P_\vartheta(g)=[1-\mathrm{Re}(e^{i\vartheta}\zeta)F(gd)]/2$。于是 $(1-2P_0(g))+i(2P_{\pi/2}(g)-1)=\zeta F(gd)$。取零增益即可读出 $\zeta$ 的两个分量；再将各增益的复读数除以零增益读数，就得到与标记相位无关的 $F(gd)$。

<a id="mirror-pole-marker-random-axis-disclosure"></a>

**[中点自旋的测量轴](#mirror-pole-midpoint-detector-axis-knowledge)能随机选择并记入日志时，何时应把测量方向放在横向平面？** `MODEL` 未知行程方向 $h$ 先固定，测量者随后独立抽取轴 $n$ 并保留轴标号。制备记忆后，解码者获知 $h$，再判别等先验的直达与折行。令 $A=1-\cos\alpha,\ B=\sin\alpha$。给定 $h$，带轴标号的记忆态迹距离是 $\sqrt{1-\kappa^2}\,\mathbb E_n|n\cdot(Aw+Bh)|/2$。

`ARGUED` 将轴的选择绕 $w$ 随机旋转可使各 $h$ 的性能一致，达到原策略对所有方位的平均值。只需在固定极角 $\delta\in[0,\pi/2]$ 上取均匀方位，再选最佳极角。写 $a=A\cos\delta,\ b=B\sin\delta$，待最大化的是 $|a+b\cos\phi|$ 对均匀 $\phi$ 的均值。$a\ge b$ 时该均值为 $a$。$0\le t=a/b\le1$ 时，积分为
$$
\frac{2AB}{\pi}\frac{\sqrt{1-t^2}+t\arcsin t}{\sqrt{A^2+B^2t^2}} .
$$
导数的符号由 $A^2\arcsin t-B^2t\sqrt{1-t^2}$ 给出。令 $x=\arcsin t$，则 $t\sqrt{1-t^2}/\arcsin t=\sin(2x)/(2x)$ 严格递减，内部临界点只可能为极小值。比较纵轴与横向平面两个端点，最优的最坏情形迹距离是 $\sqrt{1-\kappa^2}\max\{A/2,B/\pi\}$。分界为 $\tan(\alpha/2)=2/\pi$，小绕角时选横向随机轴。

若解码者始终收不到 $h$，以均匀方位作先验便给最坏情形判别率一个上界。此时横向分量平均为零，任意已记入日志的轴分布都有迹距离至多 $\sqrt{1-\kappa^2}\,A/2$；选 $n=w$ 对每个 $h$ 都能取到。路径标签何时进入记忆，决定了随机选轴能否带来增益。

<a id="mirror-pole-marker-optimal-finite-axis-catalogue"></a>

**[随机横向轴](#mirror-pole-marker-random-axis-disclosure)若只能从 $K$ 种仪器设置中挑选，最坏情形会损失多少分辨率？** `MODEL` 仍在标记后公开 $h$。用概率 $p_j$ 抽取横向平面中无向单位轴 $n_j$，并把轴标号写入日志。允许自行选择方向和概率，设置数至多 $K\ge2$。带日志的最坏情形迹距离是 $\sin\alpha\sqrt{1-\kappa^2}/2$ 乘以 $\min_{\|h\|=1}\sum_j p_j|n_j\cdot h|$，其中 $h$ 在横向平面中。

`ARGUED` 后一个因子是平面线段和 $Z=\sum_j p_j[-n_j,n_j]$ 以原点为心的内切圆半径。轴共线时它为零。其余情形 $Z$ 的周长为 $4\sum_jp_j=4$，边数 $m\le2K$，因为每条生成线段沿边界各正反走一遍。若它包含半径 $r$ 的圆，将各边的支撑线平移到与圆相切，所得多边形包含在原图形内。相邻外法线的夹角 $\delta_j$ 之和为 $2\pi$，新周长为 $2r\sum_j\tan(\delta_j/2)\ge2mr\tan(\pi/m)$。$m\tan(\pi/m)$ 随 $m\ge3$ 递减，故
$$
r\le \frac1K\cot\!\left(\frac{\pi}{2K}\right).
$$
等角间隔的 $K$ 条无向轴配等概率，给出正 $2K$ 边形并取等号。两条正交轴时，最坏迹距离是 $\sin\alpha\sqrt{1-\kappa^2}/4$；设置数趋于无穷时，它趋于 $\sin\alpha\sqrt{1-\kappa^2}/\pi$。

<a id="mirror-pole-marking-hexagram-hours"></a>

**若用六十四卦门为中点自旋选择观测轴，一拍与两拍会给出相同的路径信息吗？** `MODEL` 取 $w=i,\ q_0=1$。每拍独立均匀选取左右卦旋子 $l,r\in\{(1\pm i\pm j\pm k)/2\}$，更新 $q\mapsto l q r^{-1}$，以 $n=q i q^{-1}$ 为有向标记轴。解码者保留轴标号，并在标记后获知 $h=h_jj+h_kk$。[《量子几何》§38.18 的双侧门](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

`ARGUED` 首拍的六十四种组合在 $+i,-i$ 各有 16 种，在 $+j,-j,+k,-k$ 各有 8 种。忽略正负后，每枚卦旋子把三条坐标轴线循环移一位，正向和反向各有四枚。左右指数之差在三元循环群的非平凡特征标上均值为 $1/4$。因此独立更新 $m$ 拍后的轴线概率为 $P_i=(1+2\cdot4^{-m})/3$、$P_j=P_k=(1-4^{-m})/3$。对 $m\ge1$，每条线上正负等概率：每类四枚旋转的坐标符号模式遍历保持定向的四种对角符号变换，与独立旋转相乘仍在相应类内均匀。

令 $A=1-\cos\alpha,\ B=\sin\alpha$。由[带轴标号的记忆读数](#mirror-pole-marker-random-axis-disclosure)，固定 $h$ 的迹距离为 $\sqrt{1-\kappa^2}[A P_i+B P_j(|h_j|+|h_k|)]/2$。最坏方位使括号中的绝对值之和为一。增加拍数会在 $B>2A$ 时提高最坏迹距离，在 $B<2A$ 时降低它。恰好 $\tan(\alpha/2)=1/2$ 时，$(\cos\alpha,\sin\alpha)=(3/5,4/5)$，每一拍数的最坏迹距离都等于 $\sqrt{1-\kappa^2}/5$。若有向轴标号全部丢弃且仪器保持原来的正负记忆标号，任意 $m\ge1$ 时，正负对称使两路径给出相同的记忆混合。

<a id="mirror-pole-hexagram-minimum-axis-labels"></a>

**[六十四卦产生的观测轴](#mirror-pole-marking-hexagram-hours)有六个带符号的结果，能否把日志压缩成更少的标号？** `MODEL` 取至少一拍，每个 $n\in\{\pm i,\pm j,\pm k\}$ 的概率 $\mu_n$ 均为正。限定为经典日志的确定性压缩，只改变轴标号，不改变已制备的记忆。设 $0\le\kappa<1$，$0<\alpha<\pi/2$，$A=1-\cos\alpha,\ B=\sin\alpha$。若把若干轴归进同一个日志类 $b$，则给定 $h$ 时，可取得的记忆迹距离是
$$
\frac{\sqrt{1-\kappa^2}}2\sum_b\left|\sum_{n\in b}\mu_n\,n\cdot(Ai+Bh)\right|.
$$

`ARGUED` 要在事先未知的每个 $h$ 上保留六种标号的全部分辨力，须在每个类中都使绝对值的三角不等式取等。六个带符号项分别正比于 $\pm A,\ \pm B h_j,\ \pm B h_k$。任取其中两种不同标号，总能找到某个单位方位 $h$ 使它们严格异号。因此只要合并任意两种标号，某个方位的分辨力便会损失。全方位保真所需的最少日志类数是六。

若在压缩前已获知本次 $h$，只需保存一位：按 $n\cdot(Ai+Bh)$ 的正负归类，零项任意分配，即可在这个 $h$ 上取等。若一个轴标号也不保留，两种记忆混合由正负对称完全一致。六个标号与一位日志对应两种不同的披露时序。

## 半圈路线上的指针与自旋观测

<a id="mirror-hexagram-native-semicircle-pointer-gap"></a>

**[两个直角的门路径](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-hexagram-antipodal-two-right-count)有平滑半圈给出相同的末端指针，这条半圈本身能否由原有门走出？** `MODEL` 取 $u=i,v=j$，故 $w=(i+j)/\sqrt2$。比较路线须由门的短大圆弧组成，并沿同一平滑大圆半圈首次到达南极。两极切空间沿用同一组环境坐标。

`ARGUED` 一步门不能从北极直达南极，因此半圈内部至少有一个赫维茨端点。如果它在赤道，它是有向坐标轴；若其四个坐标均为 $\pm1/2$，它确定的赤道方向是单位体对角线。每个这样的方向都能借相应中间点用两步实现。面对角 $w$ 所在的直达半圈内部没有这样的门端点。记合法平滑半圈的方向为 $n$，其末端输运为 $H_n=I-2nn^\mathsf T$。面对角 $w$ 与各 $n$ 的最大绝对内积为 $\sqrt{2/3}$，在 $n_\pm=(i+j\pm k)/\sqrt3$ 处达到。因此
$$
\min_n\|H_n-H_w\|_{\rm op}
=\min_n 2\sqrt{1-(w\cdot n)^2}=\frac{2}{\sqrt3}.
$$
把初始指针对准 $w$，两种输运所得向量之间的距离就等于式中的算子范数。让两条路线在终点对准时钟也保留这个差别。这个正下界来自门可提供的中间点。

<a id="mirror-hexagram-native-semicircle-mixture-gap"></a>

**如果每次从[可走的平滑半圈](#mirror-hexagram-native-semicircle-pointer-gap)里随机挑一条，只看平均指针，能否复现两个直角？** `MODEL` 折行目标的平分方向固定为 $w=(i+j)/\sqrt2$。将方向为 $n$ 的平滑半圈以概率 $p_n$ 混合，在相同端点参考系中读取三分量指针的均值。平均输运为 $\overline H=\sum_n p_n H_n$。

`ARGUED` 把初始指针和读出轴都设为 $w$，所得偏差满足
$$
w^\mathsf T(\overline H-H_w)w=2\bigl(1-\mathbb E(n\cdot w)^2\bigr)\ \ge\ 2/3.
$$
在 $n_\pm=(i+j\pm k)/\sqrt3$ 两条线上等概率取样，二阶矩为 $(2/3)ww^\mathsf T+(1/3)kk^\mathsf T$。故 $\overline H-H_w=(2/3)(ww^\mathsf T-kk^\mathsf T)$，算子范数恰为 $2/3$。若想达到这一界，所有概率须放在这两条线上；两线权重不等会留下横向分量，此时沿 $w$ 的输入已给出更大的向量偏差。最优等权混合因而由读数确定到每条线的总概率。

<a id="mirror-hexagram-coherent-pointer-half"></a>

**[随机选择半圈](#mirror-hexagram-native-semicircle-mixture-gap)留下了指针偏差。若到终点才相干擦除路线记录，能否精确复现双直角输运？** `MODEL` 把三分量指针制备成可相干读出的三维态，固定共同端点参考系，校准各支路的时钟、相位及辅助记录。控制寄存器一次选择一条原有平滑半圈。制备和末端成功投影分别是单位向量，成功分支作用为 $K=\sum_n z_n H_n$，其中 $\sum_n|z_n|\le1$ 来自柯西不等式。

`ARGUED` 取 $w=(i+j)/\sqrt2$、$n_\pm=(i+j\pm k)/\sqrt3$。代入 $H_n=I-2nn^\mathsf T$ 得
$$
H_w=\tfrac34(H_{n_+}+H_{n_-})-\tfrac12 H_k.
$$
按概率 $3/8,3/8,1/4$ 的平方根制备三条路线，在 $k$ 支路加负号，再投影回原控制态。由上式 $K=H_w/2$，每个指针输入的成功率都为 $1/4$。成功后，连同与指针纠缠的参考态在内，所得输运与双直角目标完全一致。

这个成功率可从两个矩阵元直接限制。令 $L(X)=X_{kk}-X_{ij}$，每个原有轴向或体对角半圈都有 $|L(H_n)|\le1$，目标则有 $L(H_w)=2$。若 $K=cH_w$，便有 $2|c|\le\sum_n|z_n|\le1$。所以在一次受控选路、一次秩一成功投影的实验中，$1/4$ 已经最优。逐次登记成功旗标仍可辨认这种制备。

<a id="mirror-hexagram-shared-control-spin-or-pointer"></a>

**若同一组平滑路径既要供指针读取，又要允许改用自旋，[相干擦除](#mirror-hexagram-coherent-pointer-half)还有效吗？** `MODEL` 固定书中[左不变自旋参考](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-antipodes-right-joins-bisector-spin)。有向半圈的自旋输运为 $S_n=-n$，反向选择 $-n$ 使自旋矩阵变号。探针可处于指针与自旋两个可区分扇区的直和，目标在两个扇区分别为 $H_w,S_w$。两者的参考相位均已校准。

`ARGUED` 只用自旋时，对 $n_\pm=(i+j\pm k)/\sqrt3$ 等幅制备和擦除，成功自旋算子为 $(S_{n_+}+S_{n_-})/2=\sqrt{2/3}\,S_w$。对任意允许半圈有 $|n\cdot w|\le\sqrt{2/3}$，因此将成功算子的自旋系数投向 $w$ 即知 $2/3$ 已是最佳成功概率。

现在要求一个控制在两个扇区都给相同的成功振幅。沿用[指针实验](#mirror-hexagram-coherent-pointer-half)在三条无向线上的概率 $3/8,3/8,1/4$ 和第三条线的负号。每条体对角线上正、反方向的条件概率之差取 $\sqrt{2/3}$，在 $k$ 线上则各半。指针不受方向翻转影响。自旋的 $k$ 分量相消，而两体对角线给出 $(3/8)\sqrt{2/3}(S_{n_+}+S_{n_-})=S_w/2$。同一个成功操作于是为 $(H_w\oplus S_w)/2$，对任意扇区叠加成功率都是 $1/4$。指针扇区已经给出同样的上界。

<a id="mirror-hexagram-shared-path-tensor-witness"></a>

**观察者让指针和自旋沿同一路线同时穿行，[两者任选其一的模拟](#mirror-hexagram-shared-control-spin-or-pointer)能否保留全部联合读数？** `MODEL` 两件探针同时存在，每条受控平滑半圈对它们施行 $H_n\otimes S_n$。终点可相干比较过程振幅。一次选路后擦除地址所得算子属于这些张量积的复线性张成空间。仍取 $w=(i+j)/\sqrt2$。

`ARGUED` 对指针算子 $A$ 取矩阵元之差 $h(A)=A_{kk}-A_{ii}$。对自旋算子 $B$ 取其四元数 $j$ 系数的负值 $s(B)$，对复振幅线性延拓。用已标定的过程参考可读取线性泛函 $h\otimes s$。在一条半圈上它等于
$$
h(H_n)s(S_n)=2(n_i^2-n_k^2)n_j.
$$
对任一原有轴向，该式为零；对每条体对角线，$n_i^2=n_k^2$，也为零。任意相干权重求和都保留这个零。双直角目标 $H_w\otimes S_w$ 却给出 $1/\sqrt2$。因此使用同一个平滑路线标号输运两件探针时，没有任何非零成功振幅可精确复制整个联合输运。

若改成两件探针各用独立选路控制，[指针成功率](#mirror-hexagram-coherent-pointer-half) $1/4$ 和[自旋成功率](#mirror-hexagram-shared-control-spin-or-pointer) $2/3$ 给出同时成功的概率 $1/6$。两次实验的差别可以追溯到一个具体操作：两件探针是否必须同行。

<a id="mirror-hexagram-coherent-pointer-rh-delay"></a>

**[相干半圈复现双直角指针](#mirror-hexagram-coherent-pointer-half)时，怎样发现其中一条钟与其他支路失步？** `MODEL` 取单位球面与时间的超静态直积，光速为一。双直角路长 $3\pi/2$，以 $3/5$ 匀速在 $T=5\pi/2$ 到达，固有时为 $2\pi$。两条体对角半圈以 $4/5$ 行进，在到达前各停留 $5\pi/4$，两项计时都与折行路相同。第三条 $k$ 半圈改为以 $3/5$ 行进并停留 $5\pi/6$，同时抵达，固有时为 $13\pi/6$。故只有第三支多出 $D=\pi/6$ 的固有时。抹去其余可区分记录，让共同的零点钟在该支保留相位 $e^{i\delta}$，其中 $\delta=g\gamma D$。

`ARGUED` 成功操作变成 $K(\delta)=H_w/2+(1-e^{i\delta})H_k/4$。在两次制备中分别把指针对准 $w=(i+j)/\sqrt2$ 和 $v=(i-j)/\sqrt2$。按[归一化的配对零点钟](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)求平均，每次尝试的成功率为
$$
P_w=\frac{1+F_\eta(gD)}8,\qquad
P_v=\frac{5-3F_\eta(gD)}8,\qquad
P_v-P_w=\frac{1-F_\eta(gD)}2.
$$
在零增益处，两种制备都给 $1/4$。增益增大后，显式公式使成功率之差的全谱曲线在 $g=6\log2/\pi$ 遇到首个正素数折点，右导数减左导数为 $-\pi\eta\log2/(12Z\sqrt2)$。这次测量只需分别登记两种指针输入下的控制成败数。

<a id="mirror-hexagram-rational-second-catalog-tensor"></a>

**[同行探针的联合读数](#mirror-hexagram-shared-path-tensor-witness)区分了原有半圈。若允许同一组门从另一个有理方位实际出发，结论怎样改变？** `MODEL` 折行目标和观测坐标都固定。再给实验台一个绕 $k$ 主动旋转的门设置，余弦 $3/5$、正弦 $4/5$。连同原设置，可选的平滑赤道方向包含
$$
n_1=i,\quad n_2=j,\quad n_3=(3i+4j)/5,\quad n_4=(-4i+3j)/5 .
$$
每个分支都让两件探针沿同一条路线，并在同一已校准的末端参考系中相干擦除。

`ARGUED` 置 $a=(7,-7,35,5)/(24\sqrt2)$。分别展开 $i,j$ 平面内的四个独立三次系数，得 $\sum_r a_r n_r^{\otimes3}=w^{\otimes3}$，其中 $w=(i+j)/\sqrt2$。缩并两个指标还给出 $\sum_r a_r n_r=w$。由于 $H_n=I-2nn^\mathsf T$、$S_n=-n$，这两个恒等式合起来即有 $\sum_r a_r H_{n_r}\otimes S_{n_r}=H_w\otimes S_w$。令 $L=\sum_r|a_r|=9/(4\sqrt2)$。制备、读出均使用幅值 $\sqrt{|a_r|/L}$，各支再加 $a_r$ 的符号，则成功率为 $1/L^2=32/81$，对所有联合输入相同。

这一精确输运还能与单一路线的可达性直接比较。任意有理正交变换若把一条坐标轴或一条体对角线送到 $w$ 所在线，就须把相应整向量送到 $(\lambda,\lambda,0)$，其中 $\lambda$ 为有理数。保范性要求 $2\lambda^2=1$ 或 $3$，两者均无有理解。这里四条有理方位的振幅相加，仍足以精确给出目标的联合读数。

## 单目录与双目录的联合制备

<a id="mirror-hexagram-rational-joint-success-supremum"></a>

**[多加一个有理方位](#mirror-hexagram-rational-second-catalog-tensor)之后，保留联合输运的精确性，能把成功概率推到一吗？** `MODEL` 固定面对角目标 $w=(i+j)/\sqrt2$，允许有限多个有理空间旋转实际改变门的可选方位。控制只选一路，末端只读一个相干成功端口。先选四条半圈，方向依次是 $i,j,ci+sj,-si+cj$，其中 $c,s>0$ 为有理数且 $c^2+s^2=1$。

`ARGUED` 展开四个三阶张量。将它们合成为 $w^{\otimes3}$ 的一组系数为
$$
(a_1,a_2,a_3,a_4)=\frac{(s^2-c^2,\ c^2-s^2,\ c+s,\ s-c)}{2\sqrt2\,cs}.
$$
照前节合成指针与自旋的联合输运，成功率为 $L^{-2}$，其中 $L=\sum_r|a_r|=(\max(c,s)+|s^2-c^2|)/(\sqrt2\,cs)$。令有理参数 $r$ 趋于 $\sqrt2-1$，取 $c=(1-r^2)/(1+r^2),\ s=2r/(1+r^2)$，则 $L\to1$。每个设置在成功支路上都精确给出目标，逐渐趋于一的是成功率。

若某个有限设置真的成功率为一，记各支的联合酉算子为 $U_n=H_n\otimes S_n$，相干系数为 $z_n$。由 $\sum|z_n|\le1$ 及所有 $U_n$ 的希尔伯特–施密特范数相同，三角不等式的等号要求每个非零支路仅差一个相位就等于 $U_w$。简单张量相等使相应的指针反射成比例；它们的迹均为一，故反射相等并要求 $n=\pm w$。由[有理方位的保范条件](#mirror-hexagram-rational-second-catalog-tensor)，这样的单一路线不可达。因此一是此类精确模拟成功率的上确界，任一有限有理设置的成功率都严格小于一。

<a id="mirror-hexagram-uniform-address-joint-synthesis"></a>

**[四条有理方位的精确合成](#mirror-hexagram-rational-second-catalog-tensor)需要怎样的地址资源？** `MODEL` 制备并投影回 $N=64^m$ 个地址串上的均匀态，$m\ge1$。为每个地址设置一个译码结果：选择前述四条实际半圈之一，并附 $+1$ 或 $-1$。这个读头以六十四为地址基数，具体的地址到路径映射由实验给定。设第 $j$ 条路线所得正负地址数之差为 $d_j$，成功算子为 $N^{-1}\sum_j d_j U_j$，$U_j=H_{n_j}\otimes S_{n_j}$。

`ARGUED` 四个 $U_j$ 线性独立。对指针取部分迹可以读出一次系数，因 $\operatorname{tr}H_n=1$；再从原矩阵元扣除一次项，就能读出 $n^{\otimes3}$。四条平面方向的三阶张量线性独立，可由四个不同斜率的齐次三次范德蒙德矩阵验证。故精确合成所需的净地址数只能是 $(7,-7,35,5)$ 的倍数。四个整数互素，该倍数也必须为整数。每用一个正倍数消耗至少 $54$ 个地址，所以可用最大倍数 $t=\lfloor N/54\rfloor$。所余 $N-54t$ 为偶数，分为正负相反、指向同路的地址对即可相消。由此最佳成功率为
$$
P_m=\frac{1152}{N^2}\left\lfloor\frac{N}{54}\right\rfloor^2 .
$$
一层六十四地址给 $P_1=9/32$。随着控制位数增加，$P_m$ 趋于 $32/81$；因 $54$ 含素因子三，有限的 $64^m$ 都不能让余数消失。

<a id="mirror-hexagram-double-catalog-joint-optimum"></a>

**在[余弦 $3/5$、正弦 $4/5$ 的两组方位](#mirror-hexagram-rational-second-catalog-tensor)中，把体对角半圈也用上，能否提高联合探针的成功率？** `MODEL` 每次控制可从两组设置的全部轴向与体对角方向中选择一条平滑半圈，让指针与自旋同行。读出一个相干成功端口，要求对每个输入都精确施行 $U_w=H_w\otimes S_w$。

`ARGUED` 写 $n=(x,y,z)$，取三次多项式
$$
f(n)=x^3+\tfrac92x^2y-y^3.
$$
它是联合过程振幅上的线性读数：对指针取部分迹先得到自旋的一次系数，从联合矩阵元中消去一次项即可得到 $n^{\otimes3}$ 的各项。在 $i,j,(3i+4j)/5,(-4i+3j)/5$ 四个平面方向上，$f$ 依次为 $1,-1,1,1$；在 $k$ 上为零。取体对角线未归一化的平面坐标 $(\pm1,\pm1)$ 或其旋转像，代入三次式得到 $\pm9/2$ 或 $\pm5/2$。还原单位向量再除以 $3\sqrt3$，绝对值至多 $\sqrt3/2$。方向反转只改变符号。

因此每个可选半圈都有 $|f(n)|\le1$，折行目标却有 $f(w)=9/(4\sqrt2)$。若控制给出成功算子 $cU_w=\sum_n z_n U_n$，则 $|c| f(w)\le\sum_n|z_n|\le1$。成功概率的上界是 $32/81$，[四轴构造](#mirror-hexagram-rational-second-catalog-tensor)已经达到。在任何达到上界的控制中，体对角半圈的参与权重都必须为零。

## 单次联合探测与多个平分轴记忆

<a id="mirror-hexagram-joint-choi-one-sided"></a>

**[指针与自旋同行](#mirror-hexagram-shared-path-tensor-witness)时，能否在一次端点测量中得到一个只在双直角目标上出现的结果？** `MODEL` 将六维联合探针与六维参考制成最大纠缠态。沿方向 $n$ 输运后，归一化过程向量为 $v_n=\operatorname{vec}(H_n\otimes S_n)/\sqrt6$。在端点测量原有平滑半圈过程向量张成空间的正交补。所有原有平滑路线及其相干组合在这一端口的计数都为零。

`ARGUED` 设 $d=m\cdot n$。两过程向量的内积为 $d(4d^2-1)/3$，因为指针矩阵积的迹为 $4d^2-1$，自旋矩阵内积为 $2d$。为用整数方向计算，记 $V_a=\|a\|^3 v_{a/\|a\|}$。其格拉姆内积为
$$
G(a,b)=\frac{4(a\cdot b)^3-(a\cdot b)\|a\|^2\|b\|^2}{3}.
$$
取目标方向向量 $a=i+j$，$\|V_a\|^2=8$。令 $b_\pm=i+j\pm k$。将
$$
B=(V_i+V_j)/2+(V_{b_+}+V_{b_-})/4
$$
和 $V_a$ 分别与三个坐标轴及四个无向体对角代表取内积。按上述公式，各读数逐项相同：在 $i,j$ 上均为 $2/3$，在 $b_+,b_-$ 上均为 $20/3$，其余为零。故 $B$ 是正交投影，且 $\|B\|^2=4$。双直角目标在所测端口出现的概率为 $(8-4)/8=1/2$。若某个测量结果对所有平滑半圈零误报，它的正效应算子必须消去这些向量的整个张成空间，故在上述固定制备下，检出概率至多为 $1/2$。

<a id="mirror-hexagram-perfect-one-shot-shared-probe"></a>

**若观察者可以改变[同行探针的制备](#mirror-hexagram-joint-choi-one-sided)，能否把双直角的检出概率从一半推到一？** `MODEL` 已知目标的有向平分点 $w=(i+j)/\sqrt2$，令 $t=(i-j)/\sqrt2$。在同一方向 $d$ 上制备一个自旋一相干态作为三分量指针，并制备一个同向的自旋二分之一态。对 $d=+k,-k,+t,-t$ 四种制备分别取权 $1/6,1/6,1/3,1/3$，用四个正交的参考标签保存其相干纯化，记整个输入为 $\Psi$。终点测量投到已知目标输出 $(U_w\otimes I)\Psi$ 的概率。

`ARGUED` 设 $a=w\cdot n$，相对自旋旋子为 $g=(-w)^\dagger(-n)=-wn=a-w\times n$。它的三维旋转 $R(g)$ 正是相对指针输运，因为 $R(-n)=-H_n$。故联合相对输运是 $R(g)\otimes g$。自旋一相干态可写成两个同向自旋二分之一态的对称积。对同向的三份自旋因子，矩阵元因而是一次因子 $a\pm i(w\times n)\cdot d$ 的三次方，正负号取决于自旋约定。把相反方向成对求和会消去虚部。设 $b=t\cdot n,\ c=k\cdot n$，目标输出与试探输出的内积化为
$$
\langle\Psi|(U_w^\dagger U_n\otimes I)|\Psi\rangle
=a(a^2-b^2-2c^2).
$$
对轴向 $i,j$，有 $a^2=b^2,c=0$；对轴向 $k$ 有 $a=0$；在体对角线上，要么 $a=0$，要么 $b=0$ 且 $a^2=2c^2$。所有原有平滑半圈的内积均为零，其相干组合也为零。双直角目标的内积为一。故这项理想端点测量一次就能分辨指定目标与这些平滑路线。实验用到了已知平分方向、同行输运以及保留至读出的相干参考标签。

<a id="mirror-hexagram-unknown-bisector-universal-port"></a>

**事先只知道实验台的三条坐标轴，不知道双直角路线是哪条面对角，[同行探针](#mirror-hexagram-joint-choi-one-sided)一次能有多大把握识别转折？** `MODEL` 六条无向面对角线中任一条都可能是平分轴。指针与自旋一同走一次，允许携带参考系统。要求同一成功端口对每条原有平滑半圈都零误报，评价六种目标中最低的检出概率。

`ARGUED` 实验台的立方体旋转将六种目标彼此交换。把任意策略在这些转动下平均并保留设置标号，其每个目标的检出率都是原策略的平均值。还可将所得输入纯化。六维探针分解为自旋 $3/2$ 和 $1/2$ 两个扇区，它们在立方体的二重覆盖群上仍不可约且互不等价。可用特征标复核：在恒等、六个四分之一转、八个三分之一转和九个半转上，自旋 $3/2$ 的特征标绝对值为 $4,0,1,0$，自旋 $1/2$ 为 $2,\sqrt2,1,0$，两个特征标的内积为零。因此对称化的探针约化密度矩阵由一个数 $p$ 确定，即自旋 $3/2$ 扇区的权重，两个扇区内都均匀。

记 $d=m\cdot n$。比较两种归一化输运输出时，两扇区分别给出 $2d^3-d$ 和 $d$，总内积为 $G_p(d)=2p\,d^3+(1-2p)d$。令 $v_n$ 为单位方向的输出，记 $V_a=\|a\|^3 v_{a/\|a\|}$。对 $a=i+j$ 作[平滑方向的正交投影](#mirror-hexagram-joint-choi-one-sided)，仍得 $B=(V_i+V_j)/2+(V_{i+j+k}+V_{i+j-k})/4$：将 $G_p$ 分别代入与七条原有方向的内积便可验证。残差满足 $\|V_a-B\|^2=6p$，而 $\|V_a\|^2=8$。零误报端口须消去整个平滑输出空间，故最高检出率为 $3p/4$。取纯化的均匀自旋 $3/2$ 输入及该空间正交补的投影，同一个端口就在六条线上都达到 **$3/4$**。

<a id="mirror-hexagram-six-bisector-rays"></a>

**[统一的赤道平分轴探测](#mirror-hexagram-unknown-bisector-universal-port)成功后，保留下来的联合态还能告诉我们是哪条线吗？** `MODEL` 六条轴先验等概率，以 $i+j,i-j,i+k,i-k,j+k,j-k$ 为代表，除以 $\sqrt2$ 后作为单位方向。在自旋 $3/2$ 实验的成功端口，记归一化残差为 $r_1,\ldots,r_6$。探测成功率对六条线相同，故没有改变先验。

`ARGUED` 用上一节的 $G_1$ 减去平滑分量，再除以残差范数，得六个方向的格拉姆矩阵
$$
G=\frac12\begin{pmatrix}
2&0&-1&-1&-1&-1\\0&2&-1&-1&1&1\\-1&-1&2&0&-1&1\\-1&-1&0&2&1&-1\\-1&1&-1&1&2&0\\-1&1&1&-1&0&2
\end{pmatrix}.
$$
逐项相乘得 $G^2=2G$，且迹为六，所以六个态张成三维空间，满足 $\sum_a|r_a\rangle\langle r_a|=2I$。取六个测量效应 $|r_a\rangle\langle r_a|/2$，每个输入正确辨向的概率都是 $1/2$。任何六结果测量的平均正确率至多为各效应迹之和除以六，即 $3/6$。这就给出成功读出后的最佳正确率。把检出和辨向合并计数，每次尝试既确认转折、又正确猜中目标线的概率为 $3/8$；各接点的先后次序仍由同一条线共享。

<a id="mirror-hexagram-k-successful-bisector-memories"></a>

**若[同一面对角平分轴](#mirror-hexagram-six-bisector-rays)在 $k$ 次独立成功的探测中保持固定，记忆可怎样合读？** `MODEL` 六条线先验等概率，每次成功后保留一份纯态 $r_a$。令 $t=2^{-k}$。联合记忆 $r_a^{\otimes k}$ 的格拉姆矩阵 $G_k$ 是单份矩阵的逐项 $k$ 次方。

`ARGUED` 当 $k$ 为奇数，非对角的符号保留，$G_k$ 的特征值为 $1+2t,1-2t$，各重三。当 $k$ 为偶数，只剩三对相互正交的方向，其他非对角项都为 $t$。由三个二点组的邻接矩阵得特征值 $1+4t,1-2t,1$，重数分别为一、二、三。以 $X$ 表示由六个输入列向量组成的矩阵。平方根测量的列为 $XG_k^{-1/2}$，逆在支撑上取。对称性使 $\sqrt{G_k}$ 的对角元同为 $h=\operatorname{tr}\sqrt{G_k}/6$，故猜中概率为 $h^2$。上界也相同：在输入支撑上取对偶算子 $Y=h\sqrt{XX^\dagger}/6$，每个输入 $x$ 都有 $\langle x|Y^{-1}|x\rangle=6$，从而 $Y\ge |x\rangle\langle x|/6$；其迹为 $h^2$。

若要求给出的线标号永远正确并允许报告“不确定”，可在立方体旋转下平均实验，使每条线的确定率相同。以概率 $s$ 输出六个正交标号，失败支路的格拉姆矩阵必须为 $G_k-sI\ge0$；反过来，任何这样的半正定余量都给出一个等距实现。因此最佳确定率为 $1-2^{1-k}$。一份成功记录只允许猜测，两份成功记录已有一半概率无误认出方向。这些是条件概率。若从头独立尝试 $k$ 次，则全部 $k$ 个转折探测端口都成功的概率还要计入 $(3/4)^k$。

<a id="mirror-hexagram-one-traversal-unambiguous-label-obstruction"></a>

**在一次联合输运后，能否偶尔报出一条具体平分轴，且对所有其他平分轴与所有平滑路线都绝无误报？** `MODEL` 未知路线在[六条面对角线](#mirror-hexagram-six-bisector-rays)和原有平滑半圈之间取值。允许任意输入、参考系统与端点测量。每次只让指针和自旋同行一次。

`ARGUED` 先用完整六维最大纠缠输入把过程算子写为向量。这种向量化是单射。对每条面对角减去它在平滑空间上的投影，所得归一化残差的格拉姆矩阵仍为[六线矩阵](#mirror-hexagram-six-bisector-rays)：把 $G_p(d)$ 中的 $p$ 取为 $2/3$，残差内积按同一因子缩放。故残差满足 $\sum_b |r_b\rangle\langle r_b|=2I$。将此式作用在 $r_a$ 并扣去自身一项，得 $r_a=\sum_{b\ne a}r_b\langle r_b|r_a\rangle$。于是每个目标**过程算子**都在其余五个目标与平滑过程的线性张成空间内。这个线性关系对任意输入与参考仍成立。某个端点效应若对其余所有过程都零误报，也必消去所要标记的目标。

当同一路线可走两次，[双份成功记忆](#mirror-hexagram-k-successful-bisector-memories)给出一种具体办法。每次转折检测以 $3/4$ 成功，两次都成功后，六个方向以 $1/2$ 的条件概率无误标出。因此对任一目标，每对尝试能以 $9/32$ 的概率报出正确平分轴，对平滑路线和其他方向均无误报。

## 原生路径钟的有限校准与稳定性

两条等深路径是否等时，可以先比较它们的两步片段。这些判据列在原生门的路径钟附录中。

- <a id="mirror-arc-hurwitz-finite-path-clock-condition"></a>[两步校准条件](appendix-g-native-clock-angles.md#native-clock-hurwitz-finite-path-clock-condition)
- <a id="mirror-arc-hurwitz-finite-clock-stability"></a>[长路线上误差的累积](appendix-g-native-clock-angles.md#native-clock-hurwitz-finite-clock-stability)
- <a id="mirror-arc-native-unitary-flat-transport"></a>[指针和旋量的输运](appendix-g-native-clock-angles.md#native-clock-native-unitary-flat-transport)
- <a id="mirror-arc-finite-gain-flat-clock-alias"></a>[有限增益下的读数歧义](appendix-g-native-clock-angles.md#native-clock-finite-gain-flat-clock-alias)
- <a id="mirror-arc-minimum-native-clock-comparison-bank"></a>[校准所有端点钟所需的比较次数](appendix-g-native-clock-angles.md#native-clock-minimum-native-clock-comparison-bank)
- <a id="mirror-arc-native-address-clock-ranks"></a>[按地址区分路径钟](appendix-g-native-clock-angles.md#native-clock-native-address-clock-ranks)

## 原生地址相位、标号与闭路校准

- <a id="mirror-arc-native-address-flat-phase-characters"></a>[端点相位与地址标号](appendix-g-native-clock-angles.md#native-clock-native-address-flat-phase-characters)
- <a id="mirror-arc-random-gain-flat-clock-certificate"></a>[随机增益和钟差](appendix-g-native-clock-angles.md#native-clock-random-gain-flat-clock-certificate)
- <a id="mirror-arc-native-character-optimal-erased-endpoint"></a>[从端点读出地址相位](appendix-g-native-clock-angles.md#native-clock-native-character-optimal-erased-endpoint)
- <a id="mirror-arc-hurwitz-minimum-interior-relabels"></a>[路径中间标号的最少改动](appendix-g-native-clock-angles.md#native-clock-hurwitz-minimum-interior-relabels)
- <a id="mirror-arc-native-fractional-clock-gate-law"></a>[把一次更新分成两个半拍](appendix-g-native-clock-angles.md#native-clock-native-fractional-clock-gate-law)

## 半拍门与连续标记

<a id="mirror-arc-half-tick-native-address-information"></a>

**在[原生门的半拍细分](#mirror-arc-native-fractional-clock-gate-law)中，若左右三爻各自仍然均匀，两边的抽样至少要有多大关联？** `MODEL` 左右三爻地址分别记为 $L,R$，各自均匀取八个值。它们在两个非恒等陪集中的标签都是公平比特。要实现拍长 $t$ 的端点转移，两比特相等的概率必须为 $s_t=(1+2\cdot4^{-t})/3$。

`ARGUED` 两个均匀边缘使同类的两格联合概率均为 $s_t/2$，异类的两格均为 $(1-s_t)/2$。由数据处理不等式，完整地址的互信息至少为

$$
I(L;R)\ \ge\ \log 2-h(s_t),\qquad h(s)=-s\log s-(1-s)\log(1-s).
$$

给定两端的陪集标签后，将各自的四个内部地址独立均匀抽取，便达到下界并实现所需的完整转移。整拍时关联可以为零，半拍时最小值为 $(5/3)\log2-\log3$，约 $0.0566$ 奈特。

若把整拍切成 $n$ 个独立抽取新地址的等长小拍，完整左右地址序列的最小互信息是 $n[\log2-h(s_{1/n})]$。每小拍的最小值趋于 $\log2$，但一整拍内左右陪集不同的次数服从参数为 $n$ 与 $2(1-4^{-1/n})/3$ 的二项分布，趋于均值 $(2/3)\log4$ 的泊松分布。这两笔开销分别计量两端用多少关联来选门，以及沿途在三陪集之间实际改变了几次位置。

<a id="mirror-arc-coherent-half-gates-memory-cut"></a>

**把[两次半拍](#mirror-arc-native-fractional-clock-gate-law)改为相干操作，观察者在中点的一次记忆能改变末端读数吗？** `MODEL` 在每一步，用振幅 $\sqrt{p_{lr}}$ 制备地址控制，执行受控旋子门，再把控制投回同一制备。成功分支上，程序的未归一化算符为 $K_t=\sum p_{lr}U_{lr}$。于是两次半拍均成功的算符 $K_{1/2}^2$ 与一次整拍成功的算符 $K_1$ 完全相同。对任意输入，包括与外部参照纠缠的输入，两条路线有相同的保留概率与未归一化终态。

`ARGUED` 从恒等程序出发，令 $|j\rangle$ 为每个陪集的归一化均匀叠加。第一次半拍成功后的未归一化向量为 $(2/3,1/6,1/6)/2$，模方为 $1/8$。在这三个基矢上，第二次半拍的矩阵对角元为 $2/3$，非对角元为 $1/6$，故每列模方为 $1/2$。若在两拍之间把陪集 $j$ 写进正交记忆态并忽略这一记录，三条分支的概率相加，两次投影均成功的概率是 $(1/8)(1/2)=1/16$。原先不作记录时，该概率为 $3/32$。

更一般地，把 $|j\rangle$ 关联到单位记忆态 $|m_j\rangle$，不同记忆态间取同一实重叠 $\lambda$。对角贡献仍为 $1/16$，各干涉项乘以 $\lambda$，两次均成功的概率变成 $(2+\lambda)/32$。三态 Gram 矩阵的特征值为 $1+2\lambda,1-\lambda,1-\lambda$，所以全部 $-1/2\le\lambda\le1$ 都可实现。中间记录怎样区分路径，直接决定了整拍与两次半拍的等价性可以在哪个末端计数上被打破。

<a id="mirror-arc-coherent-half-gate-clock-input-sign"></a>

**在[两次相干半拍](#mirror-arc-coherent-half-gates-memory-cut)之间留下可区分的记录，末端成功计数总会减少吗？** `MODEL` 设 $A=K_{1/2}$。程序空间分成三块：十二标签的均匀叠加、三个陪集均匀态之间的二维零和子空间，以及各个陪集内的九维零和子空间。它们的正交投影分别记为 $\Pi_0,\Pi_1,\Pi_2$；$A$ 在其上的特征值分别为 $1,1/2,0$。实验只计两次控制投影都成功的试验。

`ARGUED` 无中途记录时，成功效应为 $A^4$。若用正交记忆记录中途的陪集，记陪集投影为 $P_j$，则成功效应为 $A(\sum_j P_j A^2 P_j)A=A^2/2$，因为 $A^2$ 在每个归一化陪集均匀态上的对角读数均为 $1/2$。于是“无记录减去有记录”的概率差对应效应

$$
A^4-\tfrac12 A^2=\tfrac12\Pi_0-\tfrac1{16}\Pi_1.
$$

制备十二标签的均匀态时，成功概率从 $1$ 降至 $1/2$。制备陪集均匀态之间的任一归一化零和叠加时，则从 $1/16$ 升至 $1/8$。任意混合制备的概率差都落在 $[-1/16,1/2]$ 中，两端均可达到；旁置一份参照系统也保留这一区间。若三个记忆态间取相同实重叠 $\lambda$，对应概率差再乘以 $1-\lambda$。该界描述同一个末端成功计数对中间记录的响应。

<a id="mirror-arc-frequent-marked-native-clock-paths"></a>

**在[相干半拍](#mirror-arc-coherent-half-gates-memory-cut)实验中，把一拍分成越来越多的片段，并把每个片段的端点都记下来，最终会看到移动吗？** `MODEL` 从一个陪集的归一化均匀态出发，把整拍分成 $n$ 个等长的相干小拍。每步把地址控制投回初态，并把该步终点的陪集复制到新的正交记忆。仅保留全部控制投影都成功的试验。三个陪集上的每步振幅矩阵对角元为 $s=(1+2a)/3$，非对角元为 $u=(1-a)/3$，其中 $a=4^{-1/n}$。

`ARGUED` 从每个陪集出发，该步保留概率都是 $d=s^2+2u^2=(1+2a^2)/3$。一条带记录的路径按各步矩阵元的模方相乘，整拍保留概率为

$$
d^n=\left(\frac{1+2\cdot16^{-1/n}}{3}\right)^n\longrightarrow 16^{-2/3}.
$$

在保留样本中，每步换陪集的概率都是 $p_n=2u^2/d$，与此前的记录无关，因而换陪集次数服从 $\mathrm{Binomial}(n,p_n)$。令 $\ell=\log4$，展开 $u=\ell/(3n)+O(n^{-2})$，得到

$$
\Pr(\text{至少换一次陪集}\mid\text{全部保留})
=1-(1-p_n)^n\sim\frac{2\ell^2}{9n}.
$$

频繁的正交记录使保留路径在原陪集停留的概率趋于一，但整批试验仍只有上述比例保留。两项读数使用不同的分母，也分别检验了路径记录与控制投影。

<a id="mirror-arc-native-clock-continuous-monitor-strength"></a>

**在[逐步记录](#mirror-arc-frequent-marked-native-clock-paths)的实验中，每次只留下微弱印记，怎样从总保留数读出记录强度？** `MODEL` 在三个陪集均匀态张成的空间中，令 $P$ 为全均匀态的投影，$\ell=\log4$。长度为 $h$ 的相干门成功算符是 $K_h=\exp[-h\ell(I-P)]$。每次写入新的单位记忆态，不同陪集的记忆态间重叠均为 $e^{-\kappa h}$，$\kappa\ge0$。忽略记忆的操作为 $e^{-\kappa h}\mathrm{Id}+(1-e^{-\kappa h})\mathcal D$，其中 $\mathcal D$ 只保留陪集基底上的对角元。

`ARGUED` 对固定总拍长取小步极限，有限矩阵每步的一阶展开给出未归一化成功态 $X$ 的方程

$$
X'=-\ell\{I-P,X\}+\kappa(\mathcal D X-X).
$$

这里 $\{A,X\}=AX+XA$。令 $T=\operatorname{tr}X$ 为保留概率，$b=\operatorname{tr}(PX)$ 为均匀态的未归一化权重。每个陪集与全均匀态的重叠模方均为 $1/3$，因此 $T'=-2\ell(T-b)$，$b'=\kappa(T/3-b)$。若输入为一个陪集的均匀态，则

$$
T''+(2\ell+\kappa)T'+\tfrac43\ell\kappa T=0,\qquad T(0)=1,\quad T'(0)=-4\ell/3 .
$$

在 $\kappa=0$ 时得 $T(t)=(1+2e^{-2\ell t})/3$。当 $\kappa\to\infty$ 时，方程的两个特征根中一个趋于 $-4\ell/3$，另一个趋于负无穷；由这两个初值，快项系数趋于零，故固定 $t$ 时 $T(t)\to e^{-4\ell t/3}$。取 $t=1$ 即恢复逐步作完全正交标记所得的保留概率。

<a id="mirror-arc-zero-clock-scale-for-weak-marks"></a>

**用零点钟触发[微弱观察](#mirror-arc-native-clock-continuous-monitor-strength)，该怎样在细分时调节增益？** `MODEL` 每个小拍独立抽取一个有符号零点纵坐标 $\gamma$，采用书中由[经典 RH 的冻结声明](https://github.com/the-omega-institute/trureturing/blob/a19094368d5f93838c5f275a589d5846b7818580/D5/S3/Zeros/GRH.lean#L18)支持的完整配对零点谱与固定宽度的泊松权重，或从一张归一化的有限配对表取样。以 $\sin^2(g\gamma/2)$ 的概率触发一条正交陪集记录，随后忽略记录。触发器独立于程序。未读记忆的平均操作为 $(1-p)\mathrm{Id}+p\mathcal D$，其中 $p=[1-F(g)]/2$，$F(g)=\mathbb E\cos(g\gamma)$。

`ARGUED` 把整拍细分为 $n$ 段。若 $np_n\to\kappa<\infty$，每段成功演化与标记的乘积在一阶上给出强度 $\kappa$ 的连续观察方程。完整谱具有 $1-F(g)\sim c|g|\log(1/|g|)$，$c>0$；固定有限表具有 $1-F(g)=Vg^2/2+O(g^4)$，$V=\mathbb E\gamma^2>0$。[全谱尖点与有限表的误差比例](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-rejected-fraction-small-gain)

固定 $b>0$。取 $g_n=b/(n\log n)$ 时，完整谱给出 $np_n\to cb/2$，有限表给出 $np_n\to0$。若改取 $g_n=b/\sqrt n$，则有限表给出 $np_n\to Vb^2/4$，而完整谱的平均触发次数 $np_n$ 发散。此处统计的是预备好的独立触发信号；在成功后的子样本中数记忆记录，需要另外计入门投影的保留概率。

<a id="mirror-arc-shared-zero-clock-clustered-cuts"></a>

**若整拍共用同一个零点，观察者的记录会分散到同样多的行程上吗？** `MODEL` 采用[完整谱的小拍增益](#mirror-arc-zero-clock-scale-for-weak-marks) $g_n=b/(n\log n)$。一趟实验只抽一次 $\gamma$。给定它，各次触发相互独立，概率均为 $\sin^2(g_n\gamma/2)$。预先生成 $n$ 个触发信号，记 $N_n$ 为总触发数，包括最终没有通过控制投影的行程。与每小拍重新抽样时一样，$\mathbb E N_n=n[1-F(g_n)]/2\to cb/2$。

`ARGUED` 令 $S_n$ 为 $2n$ 个独立公平 $\pm1/2$ 步的和。由于 $\mathbb E e^{ixS_n}=\cos^{2n}(x/2)$，

$$
\Pr(N_n>0)=\mathbb E[1-F(g_n S_n)]\sim\frac{cb}{2\sqrt{\pi n}},\qquad
\mathbb E[N_n\mid N_n>0]\sim\sqrt{\pi n}.
$$

确实，所有非零自变量都满足 $0<g_n|S_n|\le b/\log n$，因而可以一致使用尖点式 $1-F(x)\sim c|x|\log(1/|x|)$。中心极限定理与有界二阶矩给出 $\mathbb E|S_n|/\sqrt n\to1/\sqrt\pi$。把对数拆成 $\log[1/(g_n\sqrt n)]+\log(\sqrt n/|S_n|)$；后一项乘以 $|S_n|/\sqrt n$ 的绝对平均有界，前一项与 $(\log n)/2$ 等价。由此得到第一式，再用总期望得到第二式。

若每个小拍重新独立抽零点，$N_n$ 反而趋于均值 $cb/2$ 的泊松分布。共用同一零点时，总触发均值由越来越少、每次触发越来越密的行程承担。对任一介于零与一的末端计数，共用零点的策略与完全不标记的策略只会在 $N_n>0$ 的行程上产生差别，故总体概率差至多为上述趋零的概率。

## 共享零点钟与有限记忆

<a id="mirror-arc-zero-clock-finite-memory-blocks"></a>

**每次都重新取零点与[整趟共用一个零点](#mirror-arc-shared-zero-clock-clustered-cuts)之间，可以直接按记忆长度标定吗？** `MODEL` 把 $n$ 个小拍分成长度相同的区块，每块有固定的 $m$ 个小拍，$m\mid n$。每块独立抽一次完整谱的零点纵坐标，块内给定它之后，各触发独立。取 $g_n=b/(n\log n)$，每次触发都在同一陪集基底上作正交标记，并忽略记录。观察三陪集空间中全部地址投影成功的分支。

`ARGUED` 若 $S_m$ 是 $2m$ 个公平 $\pm1/2$ 变量之和，则一块至少触发一次的概率是 $p_m=\mathbb E[1-F(g_nS_m)]$。固定 $m$，用完整谱尖点和二项式给出

$$
n p_m\longrightarrow cb\,\mathbb E|S_m|,\qquad
\mathbb E|S_m|=m\binom{2m}{m}4^{-m}.
$$

后一式可将二项和按 $S_m$ 正负对称后，把 $j\binom{2m}{m+j}$ 写成两个相邻二项系数之差再求和。整拍中，有触发的区块数趋于均值为 $\kappa_m=cb\binom{2m}{m}4^{-m}$ 的泊松分布，尽管所有触发信号的总均值仍趋于 $cb/2$。

区块内只要存在一次标记，忽略各步 $O(m/n)$ 的门演化后，所有标记合起来都等于一次对角投影 $\mathcal D$，因为 $\mathcal D^2=\mathcal D$。有标记区块的概率是 $O(1/n)$，因此这一近似对单块平均演化的误差为 $O(n^{-2})$，常数可依赖固定的 $m$。未标记区块按长度 $m/n$ 的相干门演化，从而连续观察方程中的强度正好是 $\kappa_m$。先对每个固定 $m$ 作细分极限，再令 $m$ 增加，有 $\kappa_m\sim cb/\sqrt{\pi m}$。同一零点留在观察者时钟中越久，独立起作用的记忆标记就越稀疏。

## 素数喉道的分母间隔与端点观测

<a id="mirror-arc-klein-throat-prime-denominator-gap"></a>

**允许任意插入[咽喉翻转](#mirror-arc-prime-throat-signed-octant-word)，能否替代可生成性沙盘里缺少的素数弧？** `MODEL` 从整数四元数 $q=1$ 出发。每个素数步用 §30.6 的六个范数五旋子之一左乘，其他步骤可任选 $J(q)=\bar q i$ 或整数坐标的带符号置换。以霍普夫方向 $H(q)=qi\bar q/\|q\|^2$ 读终点。目标是沙盘中的 $T=(3,4,12)/13$。[§30.6 正文](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s06-information-generability-and-missing-arc-gaps.md) · [素数旋子与目标的沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/arc-completeness-missing-gap-sandbox/main.js)

`ARGUED` 用过 $d$ 个素数步后，$q=(w,x,y,z)$ 仍为整数，模方为 $n=5^d$，独立于其间的翻转与拼接次序。故 $H(q)=(A,B,C)/n$，其中

$$
A=w^2+x^2-y^2-z^2,\qquad B=2(xy+wz),\qquad C=2(xz-wy).
$$

因 $13\nmid n$，无法精确达到 $T$。还可给出定量检验：$A$ 为奇数，$B,C$ 为偶数，故正整数 $13n-3A-4B-12C$ 至少为二。两个方向都是单位矢量，因此

$$
\|H(q)-T\|\ge\frac{2}{\sqrt{13\cdot5^d}} .
$$

这是固定素数步数的弦距下界，随深度增加趋于零。若两个候选读数的欧氏误差都至多为 $\varepsilon<1/\sqrt{13\cdot5^d}$，两个误差球便分离。开放范数十三的旋子 $(2,2,-1,2)$ 后，从起点一步就有 $H=T$。改变中途观察的符号和开放一种新的素数生成元，对精确可达性产生的效应可以由这个目标直接区分。

<a id="mirror-arc-norm-five-dense-two-axis-approximation"></a>

**没有范数十三的弧，探测器能分辨多小的空缺？** `MODEL` 沿用[分母为十三的靶方向](#mirror-arc-klein-throat-prime-denominator-gap) $T=(3,4,12)/13$。把 §30.6 的范数五旋子 $1+2i$ 与 $1+2k$ 作用在 Hopf 方向上，所得分别是绕 $x$ 轴和 $z$ 轴的旋转 $R_x(\alpha),R_z(\alpha)$，其中 $\cos\alpha=-3/5,\ \sin\alpha=4/5$。沙盘也给出两者的逆。取初始方向 $e_x$。[§30.6 沙盘的六个旋子](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/arc-completeness-missing-gap-sandbox/main.js#L188)

`ARGUED` 若 $\alpha/(2\pi)$ 为有理数，则 $2\cos\alpha=-6/5$ 是有理代数整数，矛盾。因此整数倍的 $\alpha$ 在圆周上稠密。只需允许两段旋转 $R_x(m\alpha)R_z(n\alpha)e_x$，两个角便各自可逼近任意角。连续映射 $(a,b)\mapsto(\cos b,\sin b\cos a,\sin b\sin a)$ 覆盖整个单位球面，故这些两段指令的终点也在球面上稠密。对本例可取 $\cos b=3/13,\ \sin b>0$ 及 $\tan a=3,\ 0<a<\pi/2$。

有限步实验同时保留精确分母障碍。例如依次左乘 $1+2j,1+2j,1-2k$ 得 $q=(-3,8,4,6)$，其 Hopf 方向为 $(21,28,120)/125$，到靶的弦长平方为 $4/325$。任给正的测量容差，总有一个有限的范数五指令使距离小于该容差；每一个这样的指令又都留下严格正的距离。加入范数十三的旋子可将距离一次降到零。稠密性论证给出存在性，达到给定容差所需的最短指令长度仍是单独的定量问题。

<a id="mirror-arc-identical-endpoint-midpoint-window"></a>

**两条路线对每个终点窗口都等价，赤道上的同一扇窗还能看出先后吗？** `MODEL` 沿用[子午面指令](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#mirror-arc-klein-prime-eight-meridian-words)，令初值 $z=1$，$A(z)=(1+2i)z/\sqrt5$，$J(z)=i\bar z$。每条指令各占四分之一全局比较预算。比较两张按执行顺序书写的表 $J,J,A,A$ 与 $A,A,J,J$，只在全局预算 $1/2$ 处额外读取一次 $I(z)=(\operatorname{Re}z)^2/|z|^2$。该模型的预算按门数校准。

`ARGUED` 在这个子午面上 $J^2=1$，故两条路线的终点是同一个带符号单位旋子 $A^2(1)=(-3+4i)/5$，总预算都是 $1$。因此任取依赖终点的仪器，两条路线的读数相同。半拍时，第一条回到 $1$，第二条已经到达 $(-3+4i)/5$。同一窗口给出 $1$ 与 $9/25$，相差 $16/25$。若每次读数的绝对误差都严格小于 $8/25$，两种半拍读数的允许区间仍然互不相交。两条路线在全局预算和带符号终点上均等价。记录中途切割后，观察者能区分两条路线。将预算与物理固有时对应还需要另外指定沿路径计时的规律。

<a id="mirror-arc-seven-rational-endpoint-windows"></a>

**保留四个坐标平方以后，还要从几个固定方向观察，才能区分所有实四元数端点射线？** `MODEL` 对[素数旋子与咽喉的顺序实验](#mirror-arc-prime-throat-signed-octant-word)，给每个非零四元数 $q$ 和每个非零窗口 $v$ 定义读数 $I_v(q)=(v\cdot q)^2/(\|v\|^2\|q\|^2)$。保留四个坐标窗口，再增加三个整数窗口 $v_t=(1,t,t^2,t^3)$，其中 $t=1,2,3$。这三个方向是给寄存器额外校准的终点投影。目标是覆盖实四元数端点射线构成的整个三维实射影空间 $\mathbb{RP}^3$，包括有零坐标的端点。原顺序实验中的那一对终点只用一扇斜窗就可分辨。

`ARGUED` 七个窗口中任取四个都张成 $\mathbb R^4$。若其中有 $k$ 个斜向窗口，垂直于其余 $4-k$ 个坐标窗口的向量至多有 $k$ 个非零坐标。将这些坐标当作次数至多为三的多项式的系数，垂直于所选的 $k$ 个斜向窗口便要求它在 $k$ 个不同正数处为零。当 $k>0$ 时，至多 $k$ 项的非零多项式最多有 $k-1$ 次符号变化。由笛卡尔符号法则，它无法有 $k$ 个不同正根。$k=0$ 时直接由坐标窗口得证。若两个单位端点的七次读数完全相同，每个窗口必垂直于两端点之差或之和。其中至少四个垂直于同一向量，故两端点相等或互为负号。

增加任意两个固定窗口仍会遗漏一对射线。将四个坐标窗口和这两个窗口分成每组三个，各取一个垂直于该组的非零向量 $u,v$。四个坐标窗口分属这两组，故 $u,v$ 的坐标支撑不相交。$u+v$ 与 $u-v$ 因此等长且代表不同射线，每个窗口却给它们同一个读数。这个界针对保留四轴的固定平方投影仪。新窗口能完整区分终点射线。落在同一射线的历史需要路径相关的额外记录才能分辨。例如，[半拍窗口](#mirror-arc-identical-endpoint-midpoint-window)能区分在该窗口给出不同读数的路线。每个终点投影均满足 $I_v(q)=I_v(-q)$。若要在终点比较自旋符号，可以与校准的参照臂相干干涉。若已知初始自旋子并连续追踪整条射影路径，也可由路径提升的唯一性恢复末端符号。[Balan、Casazza 与 Edidin，命题 2.5、推论 2.6](https://math.umd.edu/~rvbalan/PAPERS/MyPapers/AbsValFrame_ACHAarticle.pdf#page=7)

## 四拍反射路线的定时采样与隐藏控制

<a id="mirror-arc-reflected-block-sampling"></a>

**如果全拍终点和半拍都相同，观察者至少要保存哪些信息才能还原四步的先后？** `MODEL` 沿用[子午面四步实验](#mirror-arc-identical-endpoint-midpoint-window)的 $A(z)=(1+2i)z/\sqrt5$、$J(z)=i\bar z$ 和窗口 $I(z)=(\operatorname{Re}z)^2/|z|^2$。从 $1$ 出发，每一块含四个等预算指令。允许两种按执行顺序书写的块 $P=(J,J,A,A^{-1})$ 和 $Q=(A,A^{-1},J,J)$。每次执行完一条指令后取样，初值另记。

`ARGUED` 两块在初始、半程和终点的带符号状态都是 $1$。按四分之一拍排列，五个强度读数分别是

$$
P:(1,0,1,1/5,1),\qquad Q:(1,1/5,1,0,1).
$$

两者相差一次时间反射。任何关于半拍对称加权的线性和都相等，四分之一拍的单次读数却相差 $1/5$。读数误差严格小于 $1/10$ 即可分辨这一块。

把 $n$ 块独立串接，任意一块都以同一状态开始并返回它。全部 $2^n$ 种历史的逐块起点、半程、终点、门数及门的总用量一致。若观察者只允许在已列的时刻逐点取样 $I$，要在最坏情形辨认整段历史，每一块都须选取至少一个奇数步位置。遗漏一块时，只需翻转该块的选择，所有已取的读数便完全相同。这一论证也允许根据先前读数选择下一次采样。每块读一次四分之一拍即可达到 $n$ 次的下界。这个界的适用范围是指定的逐点观察协议，预算单位由门数给定。

<a id="mirror-arc-native-hexagram-reflected-orders"></a>

**能用 §38.18 的六十四个原生门在整数寄存器上实现同端点、同半拍的时间反射吗？** `MODEL` 记 $G_{l,r}(q)=lq\bar r$。取三个原生卦旋子 $a=(1+i+j+k)/2,\ b=(1-i+j+k)/2,\ c=(1-i-j+k)/2$，令 $U=G_{a,b},\ V=G_{a,c}$。逆门为 $G_{\bar l,\bar r}$，也在同一张表中。按给定次序施门，每门占同样的比较预算，并检查每步整除。这里的选择次序是输入。单个固定优先表如何自动产生这个次序另需控制器。[§38.18 双侧旋子](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md) · [沙盘门表](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/taiji-clifford-hopf-hexagram-fractran-sandbox/main.js)

`ARGUED` 从正整数标量 $q=2$ 出发，$U(2)=(1,1,1,-1)$，$V(2)=(0,0,2,0)$。各自紧随逆门就回到 $2$。两条四步记录 $V,V^{-1},U,U^{-1}$ 与 $U,U^{-1},V,V^{-1}$ 的半程和终点都是同一个带符号整数四元数 $2$。读窗口 $I(q)=(\Re q)^2/\|q\|^2$，在四分之一拍与四分之三拍分别得到 $(0,1/4)$ 和 $(1/4,0)$。种子 $1$ 在执行 $U$ 时产生半整数，故 $2$ 是让这两个完整程序均可执行的最小正整数标量种子。

该种子也允许逐一测试全部六十四个首门。每个 $2l\bar r$ 的坐标都是四个带符号单位的和除以二，故为整数。若两卦三条符号中有 $k$ 条不同，则 $\Re(l\bar r)=1-k/2$。固定左卦时，有 $\binom 3k$ 个相应右卦。遍历门表后，强度 $0,1/4,1$ 分别出现 $24,32,8$ 次。这是在同一初值和同一观察窗下可以直接复算的全表计数。

<a id="mirror-arc-native-prime-tag-controller"></a>

**同一部确定性的整数机器怎样在半拍显示同一旋子，却接着走不同的门？** `MODEL` 取 $G_{l,r}(q)=lq\bar r$，$a=(1+i+j+k)/2,\ b=(1-i+j+k)/2,\ c=(1-i-j+k)/2$，记 $U=G_{a,b}, V=G_{a,c}$。从负载 $q=2$ 出发，$U(2)=(1,1,1,-1)$，$V(2)=(0,0,2,0)$。为执行次序增加素数标签 $p$，编码单一整数四元数 $\Psi=pq$。一条标记为 $p\to r$、负载门为 $G$ 的指令，尝试输出 $(r/p)G(\Psi)$，四个坐标均为整数时可执行。把两行一共八条指令放进同一张固定的优先表。

| 初始标签及后续标签 | 按执行顺序作用的负载门 |
| --- | --- |
| $3\to5\to7\to11\to29$ | $V,V^{-1},U,U^{-1}$ |
| $13\to17\to19\to23\to29$ | $U,U^{-1},V,V^{-1}$ |

`ARGUED` 在每个可达阶段负载的平方范数都是 $4$，指定的门和它的逆都给出整数负载。对一条错误指令，设其分母标签为 $s$。当前标签与 $s$ 是不同奇素数，故 $\Psi$ 模 $s$ 非零。双侧门 $G$ 的矩阵系数以四为公分母，$G$ 在模 $s$ 下可逆，因为其逆门也只有二的幂作分母。该指令自身的分子标签亦与 $s$ 互素。因此错误指令至少留下一个不能被 $s$ 整除的坐标。正确指令恰好唯一，终止标签 $29$ 处无指令可用。

两种输入在半拍均显示负载 $2$，完整寄存器分别为 $14$ 和 $38$，最后都到达 $58$ 并停机。若半拍的完整状态也相等，确定性更新会给出相同的后续负载，但这两条路线的第三步读数不同。因此半拍至少需要两个可区分的控制状态，即一个二元选择。表中在同一程序阶段恰好用了两个标签。比较预算约定为每条成功指令一单位。素数比负责控制，负载部分使用原生双侧门。

## 缺少范数十三弧时的最小四步弦距

<a id="mirror-arc-depth-four-missing-prime-exact-gap"></a>

**缺少范数十三的弧时，走四枚范数五旋子，最近能把霍普夫方向送到哪里？** `MODEL` 在[缺弧生成实验](#mirror-arc-klein-throat-prime-denominator-gap)中，目标为 $T=(3,4,12)/13=H(t)$，其中 $t=(2,2,-1,2)$，$H(v)=vi\bar v/\|v\|^2$。从 $1$ 开始，恰用 $d$ 次范数五的原生左乘，期间及末端允许任意既定的咽喉门和带符号坐标置换。所得整数四元数 $v$ 的模方仍为 $5^d$。观测量是单位二球上 $H(v)$ 到目标的弦距。

`ARGUED` 写 $\bar t v=(a,b,c,e)$，$k=c^2+e^2$。用 $t/\sqrt{13}$ 的逆旋转同时作用于两方向，目标变成 $i$。由霍普夫公式，另一方向在 $i$ 轴上的分量是 $1-2k/(13\cdot5^d)$。故弦距平方恰为 $4k/(13\cdot5^d)$，并且 $13\cdot5^d-k=a^2+b^2$。精确到达要求 $13\mid5^d$，故 $k>0$。若 $d\equiv0,4\pmod6$，$13\cdot5^d-1$ 模九分别为三或六。平方和被三整除时，两个整数都须被三整除，其平方和因而被九整除。故这些深度无法达到 $k=1$。

深度四时可以给出精确最小值。此时 $13\cdot5^4=8125$。小于八的正两平方和只有 $1,2,4,5$。去掉 $1$ 或 $4$ 后得到 $8124,8121$，各只含一次因子三。去掉 $2$ 后得到 $8123\equiv3\pmod4$。去掉 $5$ 后得到 $8120=7\cdot1160$，其中 $7\nmid1160$；因 $-1$ 模七不是平方，七若整除两个平方之和，就同时整除其两项的底数。四种余数均不能作为 $a^2+b^2$。另一方面，先左乘 $1-2i$ 两次，再左乘 $1-2j$ 两次，得到 $(9,12,12,-16)$。施以允许的带符号置换得 $v=(-12,16,12,9)$，则 $\bar t v=(14,89,-2,2)$，确有 $k=8$。深度四的最短弦距因此为 $4\sqrt{2}/(25\sqrt{13})$。这个例子在同一观察球面上量出了缺少生成弧所留下的有限深度间隙。
