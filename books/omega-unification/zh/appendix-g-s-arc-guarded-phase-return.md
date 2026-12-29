# S 弧的守卫相位回返

## 匹配 S 弧上的首个原生守卫 {#ou-s-arc-native-first-guard}

**模型 / 已论证。** 取[等时校准](appendix-g-s-arc-common-native-readout.md#s-arc-clock-rest-cap)中的单位零 π S 弧和外半圆。标记纤维轴为 $i$，取 $av=1/3$ 及 $b/a=\sqrt3$。经典 RH 输入给出单位 Cayley 半径。以 $s\in[0,\pi]$ 记平面弧长，令 $D(s)=(1+\cos^2s)^{-2}-1/4$。纤维端点静止的匹配提升采用 $x_{\rm S}=-\lambda\sin s$ 和 $x_{\rm O}=\sqrt{D+\lambda^2\sin^2s}$，其中 $x_R=-\sqrt3\,\chi'_R$。相对通量 $\pi^{-1}\int_0^\pi(x_{\rm O}-x_{\rm S})\,ds=\sqrt3/2$ 使两路带符号的终点提升相等。因为内部有 $D>0$，故 $x_{\rm O}-x_{\rm S}>2\lambda\sin s$，从而 $0<\lambda<\sqrt3\,\pi/8$。

**直接取样。** 对注册的单位四元数，守卫值 $1/2$ 要求圆球距离为 $\pi/3$。外路提升对参数 $s$ 的圆球速度平方是 $1/4+(D+\lambda^2\sin^2s)/3$。其圆球长度 $L$ 满足

$$
\frac{L^2}{\pi^2}\leq \frac16+\frac{1}{4\sqrt2}+\frac{\lambda^2}{6}<\frac{27}{64}<\left(\frac{13}{20}\right)^2 .
$$

第一步用柯西–施瓦茨不等式。对 $a>0$，作正切代换可得 $(a+\cos^2s)^{-1}$ 的弧长均值为 $(a(a+1))^{-1/2}$。在 $a=1$ 处求导得到 $(1+\cos^2s)^{-2}$ 的均值 $3/(4\sqrt2)$。严格上界用到 $1/\sqrt2<17/24$ 和 $\pi^2<10$。任取三个按时间排列的标记点，两个相邻圆球距离中至少一个小于 $13\pi/40$，其重叠的实部大于 $\cos(13\pi/40)>1/2$。所以在这条指定外路提升上，任意移动标记点或重新参数化，均无法直接取样两步回程的两个守卫。每个取样点受至多 $\pi/240$ 的圆球距离扰动时，结论仍成立。

**相对原生动作。** 以 $Q_R(s)$ 记任一条指定提升，在随动左标架中将实际四元数写成 $Q_R(s)r$。保持其指定 Hopf 底点 $H(q)=qi\bar q$ 要求 $ri\bar r=i$。相对寄存器从 $r=1$ 出发。施加在相对寄存器上的固定双侧 Ω-FRACTRAN 字母把 $1$ 送到 $q'=u_a\bar u_b$，其中 $u_a=(1+a_1i+a_2j+a_3k)/2$，$a,b\in\{-1,1\}^3$。注册重叠是 $(1+a\cdot b)/4$，恰在两组符号只有一个坐标不同时等于 $1/2$。此时 $a-b-a\times b$ 的变号坐标由差向量给出 $\pm2$，另外两个坐标由叉积各给出 $\pm2$。因此 $q'$ 的四个坐标绝对值都是 $1/2$。记坐标为 $(w,x,y,z)$，则 $H(q')\cdot i=w^2+x^2-y^2-z^2=0$。注册守卫准入的 24 个首字母全都使单位 Hopf 底点产生长度 $\sqrt2$ 的弦位移，左输运 $Q_R(s)$ 保持这段弦长。辅助纯化上的酉操作无法消除注册载体的这一步位移。 [原生字母定义与汉明分类](https://github.com/the-omega-institute/trureturing-books/blob/a4262b48e42f1613c835db19dcc560659c8f2d52/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3)

即便另行校准的相对驱动始终留在标记纤维内，保持每条指定的固有时历史和两路带符号终点相等仍会锁定纤维相位。将调整后的提升写为 $Q_R(s)e^{i\phi_R(s)}$，取 $\phi_R(0)=0$。在同一参数下保持固有时历史要求 $(\chi_R'+\phi_R')^2=(\chi_R')^2$。两个原相位导数在 $(0,\pi)$ 内均处处非零。因此对于连续可微控制，每一路的相位速度在整个内部区间保持原符号或处处反号。记 $A=\chi_{\rm S}(\pi)=2\lambda/\sqrt3\in(0,\pi/4)$，则外路原相位为 $A-\pi/2$。两路都反号时，外路减 S 路的相位差为 $\pi/2$。只反转一路时，相位差为 $2A-\pi/2$ 或 $\pi/2-2A$。带符号的水平提升终点要求相位差模 $2\pi$ 等于 $-\pi/2$，只有原控制满足。在这一模型内，两条附加纤维驱动都只能是平凡的。实现完整校准记录需要改用另一种注册守卫实现，或独立输运原生载体并计入其时间成本。

## 独立原生载体的时间成本 {#ou-s-arc-native-product-clock}

**模型 / 已论证。** 加入可独立控制的注册载体 $N$，其圆球度量尺度为 $c>0$。取乘积时空度量 $-dt^2+g_{a,b}(Q)+c^2g_{\rm round}(N)$。纯化辅助和相位控制进入端点守卫和相干读出，时钟度量计入两种载体运动。记几何提升对 $s$ 的共同 Berger 速度为 $h(s)$。原实验室时长为 $T_0=\pi/v$，原固有时密度为 $\tau_0'(s)=\sqrt{v^{-2}-h(s)^2}$。

使用[带守卫的纯化控制](appendix-a-native-quotient-sections.md#ou-native-purifier-phase-control)，两路重复同一注册门对 $(g,g^\dagger)$。用恒等回程补齐后，所有相位统一采用 $m$ 个守卫步。每段圆球短测地线的长度是 $\pi/3$。完整带符号门可沿该段实现。把门分解为 $AS$，其中 $A$ 为沿该段的平面旋转，$S$ 固定起始载体。从恒等元分别插值至两因子，得到 $A(u)S(u)$，注册轨迹正是 $A(u)$ 作用于起始载体所得。两路注册时序相同，辅助操作可随目标相位变化。记 $w(s)=c\|N'(s)\|$ 及 $\ell=\int_0^\pi w(s)\,ds\ge cm\pi/3$。

若要逐点保留以 $s$ 为参数的原固有时历史，令 $t'(s)=\sqrt{v^{-2}+w(s)^2}$。两路的新固有时密度都恰为 $\tau_0'(s)$。积分三角不等式给出 $T\ge\sqrt{T_0^2+\ell^2}\ge\sqrt{T_0^2+(cm\pi/3)^2}$。沿短测地线作等速运动可达到后一界。只要 $m>0$，实验室时长就增加。

若固定原实验室时钟 $t=s/v$，记 $P=\tau_0(\pi)$。严格类时性要求 $w<\tau_0'$，故 $\ell<P$。反过来，当 $\ell=cm\pi/3<P$ 时，两路都取 $w=(\ell/P)\tau_0'$，按 $\tau_0$ 的等间隔设标记，使每个时间槽内的原生长度都是 $c\pi/3$。两条调整后的固有时历史相同，共同时长为 $\sqrt{P^2-\ell^2}$。以 $\tau_0'(s)\,ds/P$ 为测度，对 $z\mapsto\sqrt{1-z^2}$ 应用 Jensen 不等式，可得在固定实验室时钟下的最优性。若要求在标记点平滑停住，可用两路相同、端点平坦且积分保持的速度剖面逼近两种情形的锐界。取 $c=a$ 及 $av=1/3$ 时，两路几何提升在实验室时间下的速度平方至多为 $(1+\lambda^2)/9<47/288<17/81$，故 $(8/9)T_0<P<T_0$，而 $cm\pi/(3T_0)=m/9$。八步可行，九步不可行。

原生载体闭合返回，几何载体的带符号终点相等。连续电荷是路径积分，在改变计时后保持原值。纯化控制补足该电荷与目标联合标量之间的相位差。两路联合终态仅差一个标量，因而交叉执行实际伴随时仍保持严格守卫。补齐后的统一时序给每个零点纵坐标相同的耗时。令联合相位为 $\gamma\log(p^r)$，保留以高度归一化的 RH 输入 Landau 系数 $-\log p/(2\pi p^{r/2})$。若对串行曝光按总耗时归一化，则需将该读数乘以趋于零的 $Y/(TN(Y))$。在原端口应用这一构造，还需实现第二载体及其独立控制。[Landau 公式及归一化](ch03-riemann-zeros-fejer-and-landau.md)

## 八个守卫步实现任意相对相位 {#ou-s-arc-eight-guarded-steps}

**模型 / 已论证。** 取纯化控制中的地址 $2$ 和秩三密度 $\rho$。用前三个正主元作 Cholesky 分解 $\rho=LL^*$。秩三使第四个 Schur 补为零。矩阵 $M=L^*S_2L$ 在等距坐标 $L=\sqrt\rho J$ 中表示压缩重叠算子。转置后的纯化变量 $V$ 的准入条件是 $\operatorname{tr}(MV)=1/2$。给定 $\theta\in[-\pi,\pi]$，令 $t=\theta/4$，求 $V=e^{it}W$，使得 $W^4=I$ 且 $\operatorname{tr}(MW)=e^{-it}/2$。

令 $P$ 投影到非零向量 $v$ 的张成空间，取 $F=I-P$。把单位四次根 $r_0,r_1,r_2$ 分别赋给 $P$ 和 $F$ 上无迹厄米对合 $X$ 的两条特征线。此时迹为 $z_0+\operatorname{tr}(CX)$，其中 $z_0=r_0\operatorname{tr}(PM)+(r_1+r_2)\operatorname{tr}(FMF)/2$，$C=(r_1-r_2)FMF/2$。从 $C$ 中减去 $\operatorname{tr}(C)F/2$，以 $A,B$ 分别记结果的厄米实部和虚部。用 Pauli 基展开 $X$ 得到从单位二球面到迹的两个实坐标的线性映射。其 Gram 矩阵为 $G=2\bigl(\begin{smallmatrix}\operatorname{tr}(A^2)&\operatorname{tr}(AB)\\\operatorname{tr}(AB)&\operatorname{tr}(B^2)\end{smallmatrix}\bigr)$。当 $G$ 正定时，像是实心椭圆 $d^\mathsf{T}G^{-1}d\le1$。最小范数原像的范数平方是 $d^\mathsf{T}G^{-1}d$，添加核方向分量即可达到单位范数。

取 $u=\tan(t/2)$。目标坐标为 $((1-u^2)/(2(1+u^2)),-u/(1+u^2))$。下表的区间端点以 $1/120$ 为单位，最后一列为定义 $(r_0,r_1,r_2)$ 的 $i$ 的幂指数。

| 区间 | $v$ | 幂指数 |
|---|---|---|
| $[-50,-36]$ | $(-1+i,-3+3i,3+3i)$ | $(2,0,1)$ |
| $[-36,-20]$ | $(-3-2i,1-i,1+i)$ | $(0,1,2)$ |
| $[-20,0]$ | $(-3-2i,1-i,1+i)$ | $(0,1,3)$ |
| $[0,6]$ | $(-1+i,2i,-3+3i)$ | $(1,0,3)$ |
| $[6,20]$ | $(-1,-3-3i,-1-2i)$ | $(1,0,3)$ |
| $[20,50]$ | $(0,-2-3i,-2-i)$ | $(1,0,3)$ |

区间证书使用密度的代数根区间作 Cholesky 运算，证明每行都有 $G>0$，且对每个单位子区间上的全部目标，$d^\mathsf{T}G^{-1}d$ 的上界小于 $0.992$。这些区间覆盖 $|u|\le\sqrt2-1$，所以每个相位都有合法的 $V$ 满足 $V^4=e^{i\theta}I$。四次回程都施加实际纯化因子 $V^\mathsf{T}$，即得所需标量。比较支使用相同八个原生字母，纯化操作取恒等。由此，全部相位都能落在 $c=a$ 时的八步乘积时钟预算内。两路保持原实验室时间，调整后的固有时历史相同，并保留高度归一化的原带符号 Landau 系数。

重复同一因子的控制方案允许对已编程的相位逐点选取因子。若存在绕整个单位相位圆的连续选取 $V(z)$，就有 $(\det V(z))^4=z^3$，因而绕数必须满足 $4\operatorname{wind}(\det V)=3$，无整数解。允许分别选择四个因子时能否连续控制仍是开放问题。

## 四个原生守卫步的连续相位 {#ou-s-arc-four-step-continuous-phase}

**模型 / 已论证。** 从注册提升 $1$ 出发，取同一秩三辅助密度，使用地址 $g=7$ 和它的实际逆门。左右卦仅相差一爻，注册重叠为 $1/2$。记 Cholesky 纯化坐标中的压缩重叠为 $M=L^*S_gL=ADB^*$，其中 $A,B$ 为酉矩阵，$D$ 为正对角矩阵。在转置后的纯化变量中，$g$ 和 $g^\dagger$ 的辅助守卫分别为 $\operatorname{tr}(MV)=1/2$ 和 $\operatorname{tr}(M^*V)=1/2$。满足 $\operatorname{tr}(DX)=1/2$ 的矩阵 $X$ 可产生正向因子 $BXA^*$ 或反向因子 $AXB^*$。每次回程的两步都编程纯化。

选取实旋转 $X_1,X_2,X_3$ 使 $\operatorname{tr}(DX_j)=1/2$。令 $R_0=I$、$R_j=X_1\cdots X_j$，按顺序取到 $e_2,e_3,e_1$ 的坐标投影 $Q_j$，并令 $P_j=R_{j-1}^*Q_jR_{j-1}$。区间证书给出一组旋转，同时满足 $\operatorname{tr}(DP_jX_j)=0$。复算用行列式变号隔离 $M$ 的三个奇异值，再用 Cayley 坐标求旋转。在半径 $10^{-5}$ 的球内，六个实方程的预条件映射为压缩映射。导数范数小于 $0.017$，中心位移小于 $1.48\cdot10^{-6}$。

对任意单位相位 $z$，令前三个因子为 $X'_j=(I+(z-1)P_j)X_j$，第四个因子固定取 $X_4=X_1$。三个迹为零的方程使守卫仍等于 $1/2$。把三个插入通过固定前缀移到左边，得到

$$
X'_1X'_2X'_3X_4=\bigl(I+(z-1)Q_1\bigr)\bigl(I+(z-1)Q_2\bigr)\bigl(I+(z-1)Q_3\bigr)R_3X_4=zR_3X_4.
$$

转置坐标中的总纯化因子是 $A X'_1X'_2X'_3X_4 A^*$。把四个转置因子逆序还原，配给实际门序列 $g,g^\dagger,g,g^\dagger$。若已有纯化前缀 $P$，实际相对更新用 $P$ 共轭，守卫仍用起始纯化坐标计算。比较支取 $z=1$，使用相同原生字母及固定的编程纯化。两次回程均复位带符号载体与原辅助操作，所以相位支相对比较支恰产生 $z$。这些因子关于 $z$ 连续且周期闭合，交叉执行实际伴随时标量相消，守卫保持。

若仪器提供标记谱酉 $Z$ 及其到三个秩一纯化子空间的受控作用，用 $I\otimes(I-P_j)+Z\otimes P_j$ 代替每个标量插入。每个谱纤维的压缩守卫均为 $1/2$，所以整个谱寄存器上的守卫是 $(1/2)I$。相对输出为 $Z$，各中间操作都与 $Z\otimes I$ 交换。相干谱输入下，交叉执行实际伴随仍通过相同守卫。取 $Z=e^{i\log(p^r)\Gamma}$ 并补偿已校准的几何相位，即保留按高度归一化的 RH Landau 读出。

在乘积时钟模型下，原实验室时长能容纳这四个原生步。取 $c=a$ 时长度成本为 $4a\pi/3$，令原生速度与原固有时密度成比例，共同固有时时长为 $\sqrt{P^2-(4a\pi/3)^2}$。也可共用原寄存器，在两路共同实际回程恢复注册提升 $1$ 后接上四步，给两路增加相同的时钟段。原生端口的实现仍需受控纯化和相干谱参考。[完整证明与区间复算](https://github.com/the-omega-institute/trureturing-experiments/tree/2f3d2b804e1edbda521832e38e263be01294f0e8/experiments/ch39-omega-research)

## 同一载体保持原总时长 {#ou-s-arc-four-step-same-carrier}

**模型 / 已论证。** 让两条前向提升共用新的参数化，计量采用 $b/a=\sqrt3$ 的一只 Berger 时钟。原实验室总时长为 $T_0=3\pi a$。记前向共同长度为 $L$。带符号终点条件确定通量

$$
\frac2\pi\left(\lambda+\int_0^1\sqrt{\lambda^2+\frac{3+u^2}{4(1+u^2)^2}}\,du\right)=\frac{\sqrt3}{2}.
$$

取 $\lambda=27/50$，将递减被积函数在四个右端点的值向下舍入到百分位，所得总和为 $342/100$。通量严格递增，而 $27/50+342/400>\sqrt3\pi/4$，故 $\lambda<27/50$。前向速度公式与柯西–施瓦茨不等式给出 $(L/a)^2\le\pi^2[3/(4\sqrt2)+\lambda^2/2]<(13/5)^2$。

出发和抵达的 Hopf 底点互为对跖点，所以共同带符号终点的相对四元数是垂直于 $i$ 的纯虚单位。两路可以共用四元数角为 $\pi/2$ 的水平回程，长度为 $a\pi/2$。其终端左作用是两条前向终端左作用的逆，恢复原辅助标架。该段给两路相位电荷添加相同的贡献。

令地址 7 首步的末态为 $e^X$，其中 $X=(\pi/3)n$，$n$ 是相应的单位体对角轴。取 $\delta=\operatorname{sgn}(n\cdot i)/3$，以 $q(u)=e^{(u-1)\delta i}e^{uX}e^{-(u-1)\delta i}$ 连接注册端点，$0\le u\le1$。从本体速度中去掉绕标记轴的共轭，得到 $X+\delta(\operatorname{Ad}_{e^{-uX}}i-i)$。括号内向量垂直于 $X$，其 $i$ 分量为 $B(u)=\tfrac23(\cos(2\pi u/3)-1)$，圆球范数平方为 $-2B(u)$。因此 Berger 速度平方除以 $a^2$ 等于

$$
\frac{5(\pi/3)^2}{3}+B(u)\left(\frac{4|X\cdot i|}{3}-\frac29+\frac{2B(u)}9\right).
$$

用 $B\in[-1,0]$ 和 $\pi>157/50$，可得括号内大于 $7/20$，而 $-B$ 的均值大于 $29/75$。该步长度 $\ell_7$ 满足 $(\ell_7/a)^2\le 5(\pi/3)^2/3-(7/20)(29/75)<(131/100)^2$。在连续插值中加入固定初始向量的稳定子因子，可同时实现完整端点算子。两对实际正向与反向路径的总长为 $4\ell_7$，两路用相同载体路径配上各自的四步纯化。

两路的全程长度均满足 $(L+a\pi/2+4\ell_7)/a<13/5+11/7+4(131/100)<3\pi$。在 $T_0$ 内采用共同 Berger 等速即严格类时。两条前向提升共用平面弧长到 Berger 弧长的换算，后续各段相同，故两路固有时历史精确相等。重排时间保持相位读出及端点守卫。模型采用重排后的前向计时、一条共同水平回程、一只标记 Berger 时钟，以及对连续门路径和纯化的相干控制。原前向两只带标签时钟另有独立的匹配障碍。

## 原前向时长内的两只带标签时钟 {#ou-s-arc-fixed-duration-dual-clock}

**模型 / 已论证。** 以 $s$ 记 S 路的平面弧长，实验室时间取 $t=3as$，外路的平面弧长记为 $f(s)$。在 $b^2/a^2=3$ 下令 $C=\sin^2s/(1+\cos^2s)$、$B=1-C^2$、$H=(1+C)^2/4$，并以 $\sigma$ 记所在半弧的符号。S 路纤维速率 $w$ 对应的两项归一化读数是 $U=H+3w^2$ 和 $V=H+w^2+2A^2$，其中 $A=Cw+\sigma B/2$。外路读数为 $U_O=1/4+3w_O^2$ 和 $V_O=3/4+w_O^2$。由 $3V_O-U_O=2$，可以如下求解 $U=f'^2U_O$ 和 $V=f'^2V_O$。

$$
R=f'=\sqrt{H+3A^2},\qquad W=\sqrt{H/4+w^2-A^2/4},\qquad w_O(f(s))=-W/R.
$$

终点弧长与带符号终点条件为 $\int_0^\pi R\,ds=\pi$ 和 $\int_0^\pi(W+w)\,ds=\pi/2$。取 $w=\sin s(\eta+\xi\cos s)$。在前半弧记 $p=\sin s$、$q=\cos s$，以 $k_\sigma=\eta+\sigma\xi q$ 配对计算两个半弧，则

$$
W_\sigma=p\sqrt{\frac{(1+C)^3(2-C)}{32}+\left(1-\frac{C^2}{4}\right)k_\sigma^2-\frac{\sigma pB}{4(1+q^2)}k_\sigma}.
$$

常数项至少为 $1/16$，二次项系数至少为 $3/4$，一次项系数的绝对值至多为 $1/4$。配方后，根号内至少为 $1/24$，故两端的纤维速率归零且接缝处连续。在半弧的 8192 个区间上对归一化积分残差与导数作外包计算，验证以 $(0.2785054594795,-0.2430655541703)$ 为中心、半径 $0.004$ 的盒内存在压缩映射。导数范数小于 $0.087$，中心位移小于 $0.0008$，两个终点积分因此精确成立。实验室空间速度平方分别为 $U/9$ 与 $V/9$。参数盒给出 $|w|<0.53$ 和 $|A|<1.03$，故均严格类时。原前向时长内，两只带标签的固有时历程分别在两路间逐时相等，带符号终点和辅助左输运也相同。

## 串行四步接续的双钟时长预算 {#ou-s-arc-dual-clock-four-step-budget}

**模型 / 已论证。** 对从恒等元出发并到达体对角首步末态的路径，写 $q=z_1+z_2j$，其中 $z_1=\cos\eta\,e^{i\phi}$、$z_2=\sin\eta\,e^{i\psi}$。带符号末态满足 $\eta=\pi/4$，而 $\phi$ 模 $2\pi$ 为 $\pm\pi/4$。两只 Berger 时钟的各向异性项使用 $\cos^2\eta\,\phi'\pm\sin^2\eta\,\psi'$ 的平方。将两项平方取平均并加入圆球速度后，两项空间速度的最大值除以 $a$ 至少为 $\sqrt{\eta'^2+k(\eta)^2\phi'^2}$，其中 $k(\eta)^2=\cos^2\eta(1+2\cos^2\eta)$。

若沿最大速度积分的长度小于 $5\pi a/12$，最大径向偏移 $M$ 须满足 $\pi/4\le M<\pi/3$，因为径向总变差至少为 $2M-\pi/4$。此时 $\phi$ 有连续实值提升。对任意 $0<m<k(M)$，归一化速度至少为 $m|\phi'|+g(\eta)|\eta'|$，其中 $g(\eta)=\sqrt{1-m^2/k(\eta)^2}$。其积分至少为 $m\pi/4+\int_0^{\pi/4}g+2\int_{\pi/4}^M g$。把从 $1/4$ 到 $1/3$ 的 $M/\pi$ 分成 48 个区间，每段选小于右端点 $k$ 值的 $m$，用右端点和估计两个积分，并以左端点替代最后一个积分的上限。区间复算给出每段的下界均大于 $1.3219$，所以地址 7 的正向一步和反向一步各至少耗用 $5\pi a/12$ 的双钟长度。

由 $V_O\ge3/4$，外路前向至少耗用 $\sqrt3\pi a/2$。共同回程的圆球距离至少耗用 $\pi a/2$。加上四个串行守卫步，双钟时长严格大于 $a\pi(3\sqrt3+13)/6>3\pi a$。该界适用于固定总时长下串行执行的两次回程控制。前向异步匹配与单钟串行构造分别满足上文给出的时长条件。

## 每路一次守卫回程 {#ou-s-arc-one-return-dual-clock}

**模型 / 已论证。** 用同一个地址 7 重叠矩阵 $M=ADB^*$ 和相位插入构造。选取实旋转 $X_1,X_2,X_3$，令 $\operatorname{tr}(DX_j)=1/2$ 及 $\operatorname{tr}(DP_jX_j)=0$，三个全局坐标投影按 $e_3,e_2,e_1$ 排列。再要求 $\operatorname{tr}(D X_1 X_2 X_3)=1/2$。外包区间运算用奇异值变号隔离 $D$，并在 Cayley 坐标下求解这七个实方程。在半径 $3\cdot10^{-5}$ 的参数盒内，预条件映射的导数范数小于 $0.049$，中心位移小于 $3.31\cdot10^{-6}$。取 $X_4=(X_1 X_2 X_3)^*$，它也满足同一实迹守卫。

把相位 $z$ 插入前三个前缀投影，得乘积 $X'_1X'_2X'_3X_4=zI$。S 路和外路分别选用转置纯化 $A X'_1X'_2 A^*$ 和 $A X_4^* X_3'^* A^*$。前者是后者的 $z$ 倍。每个形如 $A X Y A^*$ 的乘积只用一次回程。实际步骤 $g,g^\dagger$ 的纯化更新依次是 $B Y A^*$ 和 $A X B^*$ 的转置。取伴随保持实迹守卫。两路均使用同样两个原生字母，两项逐步守卫均为 $1/2$，载体带符号终点一致。按外路、S 路的次序比较得到相位 $z$。在秩一插入上使用给定的受控谱酉，得到相对算子 $Z$ 以及谱寄存器上的压缩守卫 $(1/2)I$。$Z$ 与各受控因子交换，所以相干谱输入下两路交叉执行实际伴随仍满足守卫。

在匹配的前向双钟构造中，$|w|<53/100$，且 $|A|=|Cw+\sigma(1-C^2)/2|\le(1+w^2)/2$。两只时钟的归一化空间速度平方均小于 $(29/20)^2$。共同水平回程在两种度量中的长度均为 $\pi a/2$。每个原生步可沿带符号体对角圆球弧行进，在两种度量中的长度均为 $(\pi/3)\sqrt{5/3}\,a$。把各段的最大时钟速度积分相加，严格小于 $(169/60)\pi a<3\pi a$。按该最大速度在原总时长内等速重排，两只带标签的固有时历程分别在两路间精确相等，且均严格类时。两路共用载体、带符号终点和精确原生回程。前向时钟使用新的计时安排。RH Landau 相位仍使用给定的相干谱操作与高度归一化。

## 双钟计时内的平衡谱耦合 {#ou-s-arc-balanced-spectral-timing}

**模型 / 已论证。** 在纯化寄存器添加空模 $P_0$，并设可对原秩三支撑中的选定秩一投影 $P$ 施加平衡脉冲 $e^{ix t(P-P_0)}$，其中 $x$ 为实谱标记。它在占据支撑上施加相位 $e^{ixt}$，在完整四维空间上的行列式为一。原先的固定酉 $U$ 在空模上以 $(\det U)^{-1}$ 扩张。这样保持占据支撑和精确守卫。若只有三个占据模，且各门行列式与标记无关，则无法产生精确相对相位 $e^{ihx}$ 所要求的行列式比 $e^{3ihx}$。

保留纵坐标模型已给出有符号 Pauli 暴露。让它在另一量子位上取恒等作用，在 $(P,P_0,R_1,R_2)$ 基中将生成元定向为 $H_1=\operatorname{diag}(1,-1,1,-1)$。固定交换 $R_1,R_2$ 后，得到 $H_2=\operatorname{diag}(1,-1,-1,1)$。两者交换，平均恰为 $P-P_0$，所以两次半脉冲精确实现平衡脉冲，绝对作用量之和相同。固定交换与换基计入校准时长。 [保留纵坐标模型](appendix-g-fixed-loop-phase-production.md#ou-actual-balanced-coherent-overlap-reflections)

将每个相对纯化更新写成固定酉 $C_k$ 乘有符号秩一脉冲 $D_k$，允许脉冲取恒等。在列向量约定下，实际两步为 $G_1=C_1D_1$ 和 $G_2=C_1D_1C_2D_2D_1^*C_1^*$，故 $G_2G_1=U_1U_2$。S 路用四个脉冲，外路的第二个相对脉冲为恒等，共用三个。两路可共用四个时间槽，外路留一个空槽。以强度 $\Lambda$ 运行时，脉冲共占 $4|h|/\Lambda$。两路在这些操作期间同时暂停载体，因此两只时钟所得的静止段分别相等。守卫仍在原字面端点检查。

区间证书将前向双钟最大速度积分控制在 $3.018404a$ 以下。加上 $\pi a/2$ 的共同水平回程和总长 $(2\pi/3)\sqrt{5/3}\,a$ 的两个原生步后，在原时长 $3\pi a$ 内尚有严格多于 $2a$ 的时间可用于静止操作。于是当 $\tau_{\rm fix}+4|h|/\Lambda\le2a$ 时可完成整个程序，其中 $\tau_{\rm fix}$ 是补齐后的固定校准时长。该构造使用两只带标签的载体时钟和给定的平衡相互作用。显式程序的绝对作用量之和至多 $7|h|$，在该支撑不变的接口下，精确程序至少需要 $3|h|$。即便精确性只要求在所有正 RH 零点上，固定频率 Landau 平均仍使带符号作用量之差等于 $3h$。

## 由原生半转实现平衡谱相位 {#ou-s-arc-native-balanced-masks}

::: {.theorem #thm-ou-native-balanced-mask-compilation title="每个坐标半转由两个原生字母实现" lean="D5/S3/Quantum/AURICOmega/Hurwitz/NativeBalancedMask.action_pair D5/S3/Quantum/AURICOmega/Hurwitz/NativeBalancedMask.action_probe_ne D5/S3/Quantum/AURICOmega/Hurwitz/NativeBalancedMask.reflect_left"}
对每个 $u\in\{i,j,k\}$，存在有序的一对原生对角 Hurwitz 门，其复合在所有有理四元数 $q$ 上都是 $q\mapsto u q\bar u$。固定有理探针 $(1,2,3,4)$ 能区分这三个半转中的任意一个与所有单字母原生门。另外，若 $J(q)=-\bar q$，则对任意有理四元数 $b,q$，有 $J(bJ(q))=q\bar b$。这些是精确的带符号作用，尚未加入相干控制电路及其时间代价。
:::

**模型 / 已论证。** 把四模纯化寄存器配准到四元数基，标量线 $P_0$ 为空，虚部的三条线 $P_i,P_j,P_k$ 被占据。取满足 $rs=u$ 的循环虚轴 $r,s,u$，令 $a'=(1+r+s-u)/2$、$a=(1-r+s+u)/2$。两个字面因子 $(a,a)(a',a')^{-1}$ 的乘积是绕 $u$ 的四元数共轭。它反转 $r,s$ 的符号，并固定 $1,u$。若能在纯化寄存器上对该有符号字相干选通，在控制比特上用 Hadamard 共轭即可得到条件翻转 $W_Q=(I-Q)\otimes I+Q\otimes X$，其中 $Q=P_r+P_s$。

取 $Q=P_i+P_j$、$Q'=P_i+P_k$，在自己的净比特上使用保留标记驱动 $D(t)=e^{-it\Gamma Z/2}$。乘积 $W_{Q'}D(t)W_{P_j+P_k}D(t)W_Q$ 在每一模上都使驱动比特回到零态，并在纯化寄存器上精确给出 $e^{it\Gamma(P_i-P_0)}$。逆序执行实际逆门可得其伴随。两次脉冲的总生成元作用量为 $|t|$，选定线上的标记导数给出同一下界。若可直接相干选通双侧字，三个翻转合计六次受控字母调用。 [保留标记驱动](appendix-g-fixed-loop-phase-production.md#ou-actual-balanced-coherent-overlap-reflections)

反射模型中的标量线反射 $J(q)=-\bar q$ 满足 $JL_bJ=R_{\bar b}$。因此两次有符号受控左乘与两次无条件 $J$ 给出受控双侧共轭。用已校准的选择器制备实现四元数共轭，可在虚部上得到任意固定实旋转。对占据空间的复校准 $U$，实正交地同时对角化 $U^{\mathsf T}U$ 的实虚部，即可将 $U$ 分解为两个实旋转和对角相位。对角相位仍使用同一翻转电路，只把带标记驱动换为普通比特相位。这样得到 $U$ 的四模平衡扩张及其实际逆门。 [标量线反射](appendix-g-fixed-loop-phase-production.md#ou-actual-balanced-native-reflector) · [校准选择器制备](appendix-g-fixed-loop-phase-production.md#ou-native-three-shutter-midpoint)

编译后的因子保持两个带符号守卫和交叉实际伴随。若驱动暴露速率满足 $|\dot t|\le\kappa$，一次受控字母至多用时 $\lambda$，其余补齐后的固定校准用时 $\tau_{\rm fix}$，则 $8|h|/\kappa+24\lambda+\tau_{\rm fix}\le2a$ 足以满足共同静止时段。使用标量线反射实现时，按实际测得的反射和受控左乘用时替换受控字母项。该计时要求选择器、反射和驱动在同一个已配准的辅助纯化寄存器工作。若选择器只控制左乘，即使允许固定的无条件双侧门，两个回返标记的相对操作仍是左乘。保持实空线的左乘必为标量，无法只对一条占据线施加所需相位。

[半转编译证明](https://github.com/the-omega-institute/trureturing-experiments/blob/503e87d8e6c791337d41c29386950d211db3c1c5/experiments/ch39-omega-research/replay/s-arc-native-balanced-mask-proof.txt) · [四元数与电路精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/503e87d8e6c791337d41c29386950d211db3c1c5/experiments/ch39-omega-research/replay/s-arc-native-balanced-mask-replay.py) · [实端口尖锐误差](https://github.com/the-omega-institute/trureturing-experiments/blob/503e87d8e6c791337d41c29386950d211db3c1c5/experiments/ch39-omega-research/replay/s-arc-native-real-port-sharp-error-proof.txt)

### 两路各用四次标记驱动

**模型 / 已论证。** S 路的两条输运标记线正交，所以终端平衡纯化算子可写成 $e^{ihx(A-2P_0)}K_S$，其中 $A$ 的秩为二。实际第一次更新是 $e^{ihx(B-P_0)}K_1$，其中 $B$ 的秩为一。固定校准保持 $P_0$。因此第二次实际更新与下式相等

$$
e^{ihx(A-I/2)}K_S K_1^*e^{ihx((I-B-P_0)-I/2)}.
$$

将空模相位与 $K_SK_1^*$ 交换后，可把全部空模指数放到右侧。把得到的两个秩二投影以 $I/2$ 为中心，标量相位相消。右侧再取占据空间内的互补对，使两项使用同一脉冲约定。外路的首次更新与终端各有一次负插入，它们的空模相位相消。因此可以先让两个秩一投影各加 $P_0$，再中心化。两路的第二次更新各用两次驱动，第一次也各用两次。中间的带符号守卫更新和两个交叉实际伴随均得以保持。

每路使用七个掩码。设暴露速率上限为 $\kappa$、受控字母时长为 $\lambda$、补齐后的固定校准时长为 $\tau_{\rm fix}$，则 $4|h|/\kappa+14\lambda+\tau_{\rm fix}\le2a$ 足以满足静止时段。S 路标记作用量为 $2|h|$，完整平衡扩张的空模相位 $e^{-2ihx}$ 由导数给出同一下界。若只可相干选通地址 $30030$ 的辅助循环 $C$，它与无条件坐标半转 $B$ 的受控对易子在活动支路给出 $CBC^*B^*$，在空闲支路取恒等。三种 $B$ 生成所需掩码。此时以十四次受控循环和二十八次无条件字母替换受控字母时长项。

[实际顺序作用量证明](https://github.com/the-omega-institute/trureturing-experiments/blob/bad49a0592c00684ae6fe302e95b830d51ae6690/experiments/ch39-omega-research/replay/s-arc-centered-mask-clock-optimum-proof.txt) · [相位精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/bad49a0592c00684ae6fe302e95b830d51ae6690/experiments/ch39-omega-research/replay/s-arc-centered-mask-clock-optimum-replay.py) · [单地址掩码](https://github.com/the-omega-institute/trureturing-experiments/blob/bad49a0592c00684ae6fe302e95b830d51ae6690/experiments/ch39-omega-research/replay/s-arc-single-address-coherent-masks-proof.txt)

实际交叉读数中，先从前向暴露去掉标量钟相位，再记 $W=E_+^*E_-$。若残余钟差为 $C_+-C_-=D/2$，所测干涉是 $e^{-iD\gamma}\langle R,W^2R\rangle$。谱回返精确时，$W$ 在标记 $\gamma$ 的参照上作用为 $e^{ih\gamma}$，故所测频率为 $2h-D$。若要读出 $m=p^r$ 对应的正向素数幂频率，在校准后的控制器取 $h=(\log m+D)/2$。此时中心化排程的 S 路标记作用量为 $|\log m+D|$。 [交叉钟读数](appendix-g-calibrated-path-noise.md)

### 深度一空间查询实现相干掩码

**模型 / 已论证。** 将四元数基 $(1,i,j,k)$ 编成 $(00,01,10,11)$。三个带符号坐标半转分别为 $Z\otimes I$、$I\otimes Z$、$Z\otimes Z$。在深度一取布尔叶数据 $D(0)=0,D(1)=1$。空间查询的初始化作用把地址与总线基态 $|d,b\rangle$ 送到 $|d,b\oplus d\rangle$ 并恢复工作寄存器。以一条纯化位为地址、同一个带标记驱动位为总线，可直接实现条件翻转。乘积掩码用两条纯化位依次做两次净查询。该作用保持完整相干态，包括与保留标记的纠缠。所需端口须把纯化位和驱动位接到这些地址与总线角色。在每个静止掩码时段计入实际查询与逆向输运时间。 [已核验空间查询](https://github.com/the-omega-institute/trureturing-books/blob/456be146fcc5f6e78394744f6a7388196dada1a6/books/quantum-geometry/zh/ch38-s01-s01-routing-and-query.md#thm-ch38-spatial-qutrit-qram-correctness)

即使允许自由选择空模，指定的 S 路顺序更新仍需标记作用量 $2|h|$。第一次更新在一条选中的占据线上给出范数为 $|h|$ 的标记导数。第二次更新在占据空间上，$e^{ihx}$ 的系数为 $AK(I-B)$，其中 $A$ 秩二、$B$ 秩一。$K(I-B)$ 的秩为二，而 $A$ 在占据空间中的核只有一维，故系数非零。矩阵元的整函数指数型界再给出 $|h|$ 的下界。

[空间查询证明](https://github.com/the-omega-institute/trureturing-experiments/blob/ac06c5e8c2a844fdb4b467db4d7f11c84a0b580c/experiments/ch39-omega-research/replay/s-arc-spatial-routing-purifier-mask-proof.txt) · [精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/ac06c5e8c2a844fdb4b467db4d7f11c84a0b580c/experiments/ch39-omega-research/replay/s-arc-spatial-routing-purifier-mask-replay.py) · [占据空间下界](https://github.com/the-omega-institute/trureturing-experiments/blob/ac06c5e8c2a844fdb4b467db4d7f11c84a0b580c/experiments/ch39-omega-research/replay/s-arc-centered-active-action-lower-bound.txt)

### 固定 Hurwitz 壳上的精确相位

**已论证。** 设两个控制块各自保持 24 个带符号的 Hurwitz 单位，且允许两块交换。壳自同构群阶为 $1152$，在四个实坐标上以有理矩阵作用。若本征值的阶为 $n$，则 $n\mid1152$ 且 $\varphi(n)\le4$。带符号坐标循环给出八次单位根，$q\mapsto(1+i+j+k)q\bar i/2$ 给出十二次单位根，故全壳本征相位为 $\mu_8\cup\mu_{12}$。交换两块后平方，在两个块上得到壳自同构的乘积，所以允许为每个目标选择回返向量时，单控制位模型的相位集合恰为 $\mu_{16}\cup\mu_{24}$。若要求固定乘积控制态与整个秩三纯化支撑回返，平方在该支撑上的标量相位只能为实数，故原相位属于 $\mu_4$。固定参照 $(1,i)/\sqrt2$ 配合带符号恒等块及交换可实现四种相位。由 RH 的素数幂相位稠密性，该放宽模型中精确回返的最坏复相位误差趋于 $2\sin(\pi/8)$。

[有限相位证明](https://github.com/the-omega-institute/trureturing-experiments/blob/2154e3650d3fa6542022f34189af6d0bf555ca01/experiments/ch39-omega-research/replay/hurwitz-shell-exact-phase-menu-proof.txt) · [壳自同构精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/2154e3650d3fa6542022f34189af6d0bf555ca01/experiments/ch39-omega-research/replay/hurwitz-shell-exact-phase-menu-replay.py)

## 相干相位副本提供的操作 {#ou-s-arc-coherent-phase-program}

**模型 / 已论证。** 相位副本接口提供量子位 $c(z)=(|0\rangle+z|1\rangle)/\sqrt2$ 和固定酉控制。控制器访问相位副本及固定辅助态，零点标签对控制器不可访问。$n$ 个相同副本在 Dicke 层上写为 $p_z=\sum_{k=0}^n b_k z^k|k\rangle$，其中 $b_k^2=2^{-n}\binom nk$。令 $b=\sum_{k=0}^{n-1}b_kb_{k+1}$。对完整回返程序上的相对酉 $W$，实现标量 $z$ 的最坏范数误差至少为 $\sqrt{2-2b}$。这是因为 $\operatorname{Re}(\bar z\langle p_z,Wp_z\rangle)$ 的圆周均值是 $\operatorname{Re}\sum_k b_kb_{k+1}W_{k,k+1}\le b$。RH 和固定频率 Landau 平均给出的实际素数相位集合稠密，同一下界成立。循环置换 $|k\rangle\mapsto|k-1\rangle$（$k\ge1$）、$|0\rangle\mapsto|F\rangle$ 及 $|F\rangle\mapsto|n\rangle$ 达到该界，其中标志层 $F$ 初始为空。重叠恰为 $bz$。由二项分布的均值与方差可得 $2-2b\le 2/(n+1)+2^{1-n}$。

若副本携带素数相位 $z=e^{ih\gamma}$，可在单回程电路中用该固定置换替代谱酉。算子守卫在置换的每个谱纤维上仍成立，相干输入也保持两个字面守卫与交叉伴随。高度归一化的 Landau 重叠恰乘以 $b$。一个量子位和一个空程序层已给出 $b=1/2$，而完整程序的回返仍具有上面的误差。此构造需要给定素数相位副本和对固定置换的相干控制。 [相位副本模型](appendix-g-finite-li-phase-access.md)

在四元数程序辅助寄存器中取 $|1\rangle=i$、$|0\rangle=j$、$|F\rangle=k$，地址 $30030$ 的共轭循环 $i,j,k$，正好给出这个单副本置换。受守卫载体仍执行地址 $7$，电路需要对辅助置换进行相干选路。 [地址作用](appendix-a-hopf-fiber-clocks.md#ou-fiber-clock-gradient)

若副本仅携带 Cayley 角 $\theta(\gamma)=2\arctan(1/(2\gamma))$，目标仍为 $e^{ih\gamma}$。对高度 $T$ 以下的正零点，用与实际标记无关的酉控制使完整回返误差一致趋零，当且仅当 $n/T^4\to\infty$。由 RH 的计数余项，可在 $[T/2,T]$ 内取两个间隔为 $\pi/|h|+o(1)$ 的实际零点纵坐标。它们的目标相位趋于对跖，Cayley 角之差为 $O_h(T^{-2})$。若 $n/T^4$ 有界，两程序的重叠保持为正。分别用目标输出计算 $\langle v_x,Wv_y\rangle$，得两误差至多 $\epsilon$ 时有 $|e^{ihx}-e^{ihy}|\,|\langle v_x,v_y\rangle|\le2\epsilon$。

充分性使用维数 $n+2$ 的离散傅里叶基。相邻指标正交给出傅里叶格点概率的一阶圆矩 $b e^{i\theta}$，故平均弦误差平方是 $2-2b$。在已知 Cayley 弧上定义 $g_T(\theta)=\exp(ih/(2\tan(\theta/2)))$，在补弧上线性插值实相位，可作 Lipschitz 常数为 $O_h(T^2)$ 的周期延拓。在傅里叶基上施加固定的对角算子 $g_T$ 后，弦误差界给出 $O_h(T^2/\sqrt n)$ 的完整回返误差，所以 $n/T^4\to\infty$ 足够。该门槛计量的是指定相干模型的副本数。原端口能否实现固定傅里叶控制，以及它需要的时间，仍需另行确定。 [证明与区间复算](https://github.com/the-omega-institute/trureturing-experiments/tree/312948c5930c89a5718738d718702970d6de82ad/experiments/ch39-omega-research)

## 分段执行的原生程序循环 {#ou-s-arc-staged-prime-phase-copy}

**模型 / 已论证。** 两路的两个地址 7 守卫步均使用 $z=1$ 的纯化程序。素数相位副本 $c(z)=(|0\rangle+z|1\rangle)/\sqrt2$ 在这两步期间保存在独立程序寄存器中。在载体共同静止的时间槽中，只在 S 路对这一辅助寄存器使用地址 $30030$。它的四元数作用循环 $i,j,k$。令 $|1\rangle=i$、$|0\rangle=j$、$|F\rangle=k$，相对程序作用 $C$ 给出 $\langle c(z),Cc(z)\rangle=z/2$。完成带符号比较的校准后，将复重叠乘以二，即得到精确的高度归一化素数幂 Landau 值。程序本身保留在两路的测量输出中，完整回返误差为一。

新增程序作用与两路交叉实际伴随中的守卫载体操作及纯化操作交换。每个字面步上的程序重叠因子为一。空闲支路补齐相同的静止时长。区间界为该时间槽和固定校准留下严格多于 $2a$ 的时间，所以两项成本之和至多 $2a$ 时可保持原总时长。这个校准重叠使用给定素数相位副本及固定辅助选路。

### 交叉读数取二阶矩

上面的一次通过重叠与交叉读数使用不同的算子乘积。在交叉协议中，令 $W=E_+^*E_-$，其中两路校准后的前向暴露已去掉标量钟相位。若钟差为 $C_+-C_-=D/2$，两个交叉输出的干涉是 $e^{-iD\gamma}\langle R,W^2R\rangle$。共同的基准回返固定输入，所以前向程序施加 $C$ 时，二阶矩为 $\langle c,C^2c\rangle=\bar z/2$。当 $D=0$ 时，两者的带符号实 Landau 系数相同。若 $z=e^{ih\gamma}$ 且有残余钟相位，复振幅为 $e^{-i(D+h)\gamma}/2$。

在前向阶段使用该程序循环的实际逆门即可选取另一取向。端点 $C^{-1}=C^2$ 对应字面地址 $1$，因为取共轭会反转地址 $30030$ 双侧提升的六个符号。此时交叉干涉为 $e^{i(h-D)\gamma}/2$。辅助时段须提供带符号校准的相干逆门。按目标相位对齐后，两路交叉输出的完整程序误差为一。 [交叉钟读数](appendix-g-calibrated-path-noise.md) · [双侧符号和地址编码](appendix-a-hopf-fiber-clocks.md)

## 比较前的相干 Cayley 查询 {#ou-s-arc-cayley-query-preparation}

**模型 / 已论证。** 设标记由 Cayley 查询 $\operatorname{diag}(1,e^{i\theta})$ 提供，其中 $\theta=2\arctan(1/(2\gamma))$。用至多 $n$ 次查询制备并保留相干程序，随后对程序施加固定相对酉。比较只能访问已制备的程序和固定辅助态，实际标记标签不可访问。以 $e^{ih\gamma}$ 为目标，要在高度 $T$ 以下使完整回返误差一致趋零，当且仅当 $n/T^2\to\infty$。

对下界，将查询逐项相减得到程序范数距离至多 $n|\theta(\gamma)-\theta(\gamma')|$。若子序列上有 $n/T^2\le B$，用 RH 零点计数在 $3T/4$ 和 $3T/4+s$ 附近选取实际标记，其中固定 $s>0$ 满足 $4Bs<1/4$ 与 $|h|s<\pi$。在 $[T/2,T]$ 上，Cayley 导数的绝对值至多 $4/T^2$。两程序的重叠有正下界，而目标素数相位相差固定正量。固定相对酉的双向量不等式给出最坏误差的正下界。

对上界，在 $0\le k\le n$ 上取归一化正弦权重 $b_k=\sqrt{2/(n+2)}\sin((k+1)\pi/(n+2))$。第 $j$ 次查询先把固定谓词 $k\ge j$ 计算到量子位，施加查询后再擦除谓词。所得程序为 $\sum_k b_ke^{ik\theta}|k\rangle$，由正弦递推得到相邻重叠 $\cos(\pi/(n+2))$。使用同一个 $n+2$ 维傅里叶控制和上文的周期函数 $g_T$。一阶圆矩给出弦误差平方 $2-2\cos(\pi/(n+2))$，因此完整范数误差为 $O_h(T^2/(n+2))$。这一资源计数计入相干制备的查询数。固定正弦制备及傅里叶控制仍需各自的物理计时。

## 双钟静止余量中的可逆壳移位 {#ou-s-arc-signed-shell-shift-clock}

**模型 / 已论证。** $M$ 个分支的 Hurwitz 壳相位菜单是 $1\le\ell\le M$ 的 $8\ell$ 次与 $12\ell$ 次单位根之并。固定乘积参考并要求完整秩三纯化支撑回返时，尖锐极限最坏复误差为 $2\sin(\pi/(4M))$，近似回返也满足此界。 [相位菜单证明](https://github.com/the-omega-institute/trureturing-experiments/blob/1f31b715694d394b51ebd93a02fd9c65bc922d11/experiments/ch39-omega-research/replay/hurwitz-shell-multibranch-phase-menu-proof.txt)

令 $M=2^m$、$\omega=e^{\pi i/M}$、$k=\delta+Mw$，其中 $0\le\delta<M$。在选中的纯化线上，将分支 $b$ 送到 $(b+\delta)\bmod M$，并乘符号 $(-1)^{w+\lfloor(b+\delta)/M\rfloor}$。系数为 $\omega^{-b}/\sqrt M$ 的固定参考因此获得 $\omega^k$。可逆进位用 $4m$ 个 Toffoli 门、$4m$ 个 CNOT 门、一个 $Z$ 门和一个受控 $Z$ 门实现此脉冲，令参考和所有辅助位回返，并保留相干指标的基标签，同时施加所需的相对相位。 [电路及时钟证明](https://github.com/the-omega-institute/trureturing-experiments/blob/1f31b715694d394b51ebd93a02fd9c65bc922d11/experiments/ch39-omega-research/replay/hurwitz-shell-signed-shift-clock-proof.txt) · [整数复算](https://github.com/the-omega-institute/trureturing-experiments/blob/1f31b715694d394b51ebd93a02fd9c65bc922d11/experiments/ch39-omega-research/replay/hurwitz-shell-signed-shift-clock-replay.py)

当 $\tau_{\mathrm{fix}}+\tau_{\mathrm{index}}+4[4m(\tau_T+\tau_{\mathrm{XOR}})+\tau_Z+\tau_{\mathrm{CZ}}]\le2a$ 时，四个共用脉冲槽适配原双钟时长，门时长包含实际逆门。最近网格选择使带符号 $2\pi/T$ 高度归一化零点和改变 $O(\log T/M)$。对交叉读数 $z^2e^{-i\gamma D}$，令 $h=(\log(p^r)+D)/2$ 并量化 $z=e^{i\gamma h}$，此读数至多使相位误差加倍。排程需要相干指标来源及同一静止纯化寄存器的门时长实测。

### 有限 Cayley 指标与暴露成本 {#ou-s-arc-cayley-grid-exposure}

**模型 / 已论证。** 对有限个不同 Cayley 角可相干地消去候选端点。长度为 $r$ 的阶段使用当前两端点的精确探针并保留记录。令 $d_r$ 为任意连续 $r$ 个角的最小跨度，共用补齐的制备至多需要 $\sum_{r=2}^J\lceil\pi/d_r\rceil$ 次查询。最终标签与保留的历史分离。可逆计算相位网格指标，执行带守卫的有符号移位，再逆算查表和制备。参考与辅助位回返。两向查询、固定控制及同一纯化寄存器的时长均计入。 [相干指标构造](https://github.com/the-omega-institute/trureturing-experiments/blob/53b2fd3898c3fa69c8352372bc036848484170fc/experiments/ch39-omega-research/replay/hurwitz-shell-cayley-index-return-proof.txt) · [精确有限复算](https://github.com/the-omega-institute/trureturing-experiments/blob/53b2fd3898c3fa69c8352372bc036848484170fc/experiments/ch39-omega-research/replay/cayley-endpoint-elimination-replay.py)

固定非零程序频率时，Littlewood 的 RH 零点计数在网格边界两侧给出相距 $O(1/\log\log T)$ 的真实零点。若不同网格标签要求完整程序精确回返，则在普通 Cayley 查询模型中至少需要 $\Omega(T^2\log\log T)$ 个查询槽。若 $M/\log T\to\infty$，借助 Montgomery 已证明的受限频带估计，按零点重数计量聚类可找到间隔与 $1/\log T$ 同阶的一对。对其中 $a<b$，完整 Cayley 角差为 $2\arctan(2(b-a)/(1+4ab))$。量化后的目标相位仍相差 $1/\log T$ 量级。完整向量回返误差为 $o(1/\log T)$ 时，在固定相对比较模型中仍需 $\Omega(T^2\log T)$ 次查询。线性带标记哈密顿量模型的联合生成元谱直径积分也须达到同阶，并行查询层可以在给定钟时间内增大该直径。 [查询与暴露界](https://github.com/the-omega-institute/trureturing-experiments/blob/53b2fd3898c3fa69c8352372bc036848484170fc/experiments/ch39-omega-research/replay/hurwitz-shell-cayley-grid-query-lower-bound.txt) · [网格与重数复算](https://github.com/the-omega-institute/trureturing-experiments/blob/53b2fd3898c3fa69c8352372bc036848484170fc/experiments/ch39-omega-research/replay/hurwitz-shell-cayley-grid-replay.py)
