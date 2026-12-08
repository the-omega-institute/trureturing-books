# 带端点处的双宽度恢复 {#ou-native-two-width-band-endpoint}

对两个聚并的实际 zeta 目标，当 $s_\theta$ 有固定正下界时，本页确定至多两次确定性自适应查询在每个噪声半径下的尖锐恢复阶。对任意正平面夹角，我们给出一致的上下界，并用实际 zeta 反例否定将同一个仅依赖 $E$ 的量级一致推广到所有夹角。我们还确定任意预先声明互异宽度对的尖锐量级，并求出以 $1$ 为端点的带内最优设计。有限尺度预解式的极小点同时控制左右比较及直至饱和的过渡。

沿用[双标定平面的恢复模型](appendix-g-native-phase-band-quotient.md#ou-native-signed-observer-two-planes)及该页的聚并 zeta 插值论证。下面的结果和证明属于书面推导。谱的识别使用书中冻结的经典 RH [@thm-ou-ch03-imported-rh]，解析估计沿用[实轴预解式](appendix-g-native-tangent-admission-mask.md#ou-native-signed-observer-cutoff-scale)，并在本页保留所需的两阶微分证明。

## 模型与尖锐双宽度量级 {#ou-native-two-width-rate}

令 $\mu$ 为实际非平凡 zeta 零点在平方纵坐标 $x=\gamma_o^2$ 上的计数测度。正负两个纵坐标都计入，保留解析重数，并将同一平方位置的质量合并。取两个互异目标原子 $x_1<x_2$，使
$$
y_i=x_i/X\longrightarrow1,\qquad g=y_2-y_1>0,\qquad
m_X=(y_1+y_2)/2.
$$
固定紧正区间 $K=[r_-,r_+]$，其内部非空。物理平方宽度为 $z=rX$，其中 $r\in K$。写
$$
\begin{aligned}
u_x&=\frac{\sqrt x}{x+1/4},&
S(z)&=\int\frac{d\mu(x)}{x+z},&
S_2(z)&=\int\frac{u_x^2\,d\mu(x)}{x+z},&v(z)&=S_2(z)/S(z),\\
D_i&=u_{x_i}|x_2-x_1|,&D_{\min}&=\min_iD_i,&
B=B_X&=\frac{dD_{\min}}{X^2S(X)},\\
Q_Y(r)&=(r+y_1)(r+y_2),&
F_X(r)&=Q_Y(r)S(rX)/S(X),\\
H_X(r)&=(1-v(rX))F_X(r),&
M_X(r)&=(1+v(rX))F_X(r).
\end{aligned}
$$
合法偏移是相对对称分配的实带符号变化 $d_i$，仅作用于这两个原子，满足 $|d_i|\le d$，其中 $0<d\le\min_i\mu(\{x_i\})$。以仿射多项式 $p$ 表示偏移，令
$$
\begin{aligned}
\rho_i&=\operatorname{sgn}\!\left(\prod_{j\ne i}(x_j-x_i)\right)\frac{D_{\min}}{D_i},&
w_i&=|\rho_i|,\\
\mathcal L_X(p)&=\max_i w_i|p(-y_i)|,&
d_i&=d\rho_i p(-y_i).
\end{aligned}
$$
于是合法盒等价于 $\mathcal L_X(p)\le1$，包含零偏移，且 $w_i\asymp1$、$\max_iw_i=1$。前一比较来自 $u_{x_1}/u_{x_2}\to1$。

两个已知观测平面 $E_1,E_2$ 在共同坐标中观测同一制备，正交投影为 $P_1,P_2$。其法线夹角满足 $0<\theta\le\pi/2$，令 $s_\theta=\sqrt{1-\cos\theta}$ 和 $E=\xi/s_\theta$。未知实向量对 $(n,m)$ 在 $\mathbb R^3$ 中正交且单位化，在所有宽度和两个平面间共享。乘以已知因子后的全均值为
$$
Y(r)=H_X(r)n+2Bp(r)m.
$$
平面 $\ell$ 的真实条件均值为 $P_\ell Y(r)/M_X(r)$。每次读数在乘因子前允许任意欧氏误差，大小至多 $\xi$，逐平面逐宽度约束。同时读取两个平面算一个成对宽度。

预先声明 $R=(r_1,r_2)$，其中 $r_1<r_2$，并令
$$
L=r_2-r_1,\qquad h=h_R=I_RH_X,\qquad W=W_R=\mathcal L_X(h).
$$
记 $\mathfrak R_X(R,\theta,d,\xi)$ 为对全部共享正交标架、上述半径 $d$ 的偏移盒及允许噪声，估计误差 $\min_{s=\pm1}\max_i|\widehat d_i-sd_i|$ 的极小极大值。对充分大的 $X$，每个互异宽度对都满足
$$
\mathfrak R_X(R,\theta,d,\xi)
\asymp d\min\left\{1,\frac{\sqrt{WE/L}}{B}\right\}.
$$
常数依赖固定带及固定谱，对宽度间距、目标间距、合法 $d$、平面夹角和所有 $\xi\ge0$ 一致。节点可依赖已知谱和目标位置，并可随 $X$ 任意接近。$E=0$ 时精确恢复。下面以[尖锐低噪声自适应阶](#ou-native-two-width-endpoint-low-noise)、[夹角一致的立方根窗口](#ou-native-two-width-endpoint-cubic-window)及[全部噪声半径下的夹角有正下界时的量级与一般夹角界](#ou-native-two-width-endpoint-all-noise)补充这个预先声明结果。

## 任意间距的证明 {#ou-native-two-width-proof}

先说明前页插值界在端点带上仍然有效。该页的紧化 Stieltjes 表示给出
$$
H_X(r)=Q_Y(r)\int\frac{1+u}{r+u}\,d\vartheta_X(u),\qquad
d\pi_*(u)=\frac{du}{\pi\sqrt u(1+u)},
$$
这里 $\pi_X$ 是在概率权重 $d\mu(x)/[(x+X)S(X)]$ 下 $u=x/X$ 的分布，$d\vartheta_X(u)=(1-u_{Xu}^2)\,d\pi_X(u)$。前页已证 $\pi_X\Rightarrow\pi_*$，正测度 $\pi_X-\vartheta_X$ 的总质量为 $v(X)=o(1)$。核及其 $r$ 导数在固定正紧区间与 $[0,\infty]$ 的乘积上联合连续且有界。因此 $H_X\to H=(1+r)^2/\sqrt r$ 的 $C^1$ 收敛成立。仿射差商由导数控制，故 $h_R$ 的系数及其负目标区间上的导数一致有界，且对全部互异 $R$ 一致趋于 $h_R^0=I_RH$ 的相应量，包括节点碰撞的 Hermite 极限。

为核对所需的正下界，令 $A_R(r)=(r-r_1)(r-r_2)$、$C_R=(1+r_1)(1+r_2)$ 及 $D_R(u)=(u+r_1)(u+r_2)$。前页的微分恒等式在 $k=2$ 时为
$$
(h_R^0)'(-1)-\frac{A_R'(-1)}{A_R(-1)}h_R^0(-1)
=\frac{C_R}{\pi}\int_0^\infty\frac{u^{-1/2}}{D_R(u)}\,du\ge j_0>0.
$$
共同的可积界和正紧区间给出对 $R$ 一致的 $j_0$。取 $w_*=1$ 的目标。由系数收敛和 $y_*\to1$，有 $|h_R^0(-1)|\le W+o(1)$。若 $W$ 小于足够小的固定阈值，恒等式及 $A_R'/A_R$ 的有界性给出 $h_R'\ge j_0/4$，其中 $X$ 充分大。于是
$$
g\,j_0/4\le|h_R(-y_1)-h_R(-y_2)|\le C W.
$$
若 $W$ 超过该阈值，用 $g\to0$ 得到同一比较。因此对全部互异对，$W\gtrsim g>0$ 且 $W\le C$。这个论证只需正紧带。带包含 $1$ 为内点的假设用于前页构造保持分离的调谐设计。

多项式 $h/W$ 对应最大偏移恰为 $d$ 的合法分配。在两个节点处 $h=H_X$，制备的带符号比值 $t$ 满足
$$
t(r_jX)=\frac{B}{W}(1-v(r_jX)).
$$
正预解式权重给出 $|t|\le\max_i u_{x_i}\lesssim X^{-1/2}$，且 $1-v\to1$ 在带上一致成立。所以
$$
B/W\lesssim X^{-1/2}.
$$
这个物理合法性比较对选定的两节点成立，不要求它们保持分离。$H_X$ 和 $M_X$ 在带上还有一致的正下界和有限上界。

对上界，双平面投影算子的最小奇异值是 $s_\theta$，其左逆从带噪声投影恢复 $Y(r_j)$，误差为 $O(E)$。仿射插值在 $-y_i$ 的两个 Lagrange 系数绝对值都至多为 $C/L$。插值后应用带符号加权求值 $T_iq=\rho_iq(-y_i)$，得向量
$$
Z_i=\rho_i h(-y_i)n+2B\rho_i p(-y_i)m,\qquad
\|\widetilde Z_i-Z_i\|\le CE/L.
$$
其真值范数为 $O(W+B)=O(W)$。写 $a_i=\rho_i p(-y_i)=d_i/d$、$\omega_i=\rho_i h(-y_i)$。正交性使 Gram 校正精确成为
$$
Z_i\cdot Z_j-\omega_i\omega_j=4B^2a_i a_j.
$$
展开带噪声内积，得到
$$
\|\widetilde G-4B^2aa^{\mathsf T}\|_{\mathrm F}
\lesssim WE/L+(E/L)^2.
$$
在紧盒 $[-1,1]^2$ 上拟合偏移外积，真向量可行，所以拟合与真实外积之差至多为该界的两倍。对任意实向量 $a,b$，选择 $b$ 的符号使 $q=a\cdot b\ge0$，并记 $A=\|a\|$、$D=\|b\|$，则
$$
\begin{aligned}
\|a-b\|^2&=(A-D)^2+2(AD-q)\\
&\le|A^2-D^2|+2\sqrt{A^2D^2-q^2}\\
&\le(1+\sqrt2)\|aa^{\mathsf T}-bb^{\mathsf T}\|_{\mathrm F}.
\end{aligned}
$$
最后一步使用 Frobenius 范数平方的展开 $(A^2-D^2)^2+2(A^2D^2-q^2)$。故偏移误差至多为
$$
C\frac dB\left(\sqrt{WE/L}+E/L\right)
$$
并允许一个共同符号。若 $WE/L\le B^2$，则 $E/L\le B^2/W\lesssim W/X$，故线性项可吸收到平方根项中。其余情形输出零，得到 $d$ 的上限。$E=0$ 时 Gram 外积精确相等，以上不等式给出精确恢复，包括零偏移。

对下界，设 $E>0$，固定足够小的 $\varepsilon>0$，取
$$
\ell(r)=r-r_1,\qquad
a=\varepsilon\min\left\{B/W,\sqrt{E/(WL)}\right\},\qquad
t=aW>0,\qquad q=\sqrt{1+a^2}.
$$
令 $e$ 为 $P_1+P_2$ 最弱特征值 $s_\theta^2$ 的单位特征向量，$f\perp e$ 为单位向量。使用两组固定实正交标架和两个多项式
$$
\begin{aligned}
n_\pm&=(e\mp af)/q,&m_\pm&=(\pm ae+f)/q,\\
2Bp_\pm&=\pm ah+t\ell.
\end{aligned}
$$
两模型共享同一个正系数 $t$。由于负目标与正节点处于固定紧区间，$\mathcal L_X(\ell)\asymp1$。因此 $\mathcal L_X(2Bp_\pm)\le CaW\le2B$，两模型均在原来的合法盒内。

在两个节点上 $h=H_X$，直接展开给出
$$
Y_\pm=qH_Xe+\frac{t\ell}{q}f\pm\frac{at\ell}{q}e.
$$
第一节点的共同回答精确。第二节点返回两模型在各平面的均值中点。由 $\|P_\ell e\|\le s_\theta$ 及 $M_X$ 的正下界，乘因子前每个平面的误差至多为
$$
Cs_\theta atL=Cs_\theta a^2WL\le C\varepsilon^2\xi\le\xi.
$$
两偏移向量的差和和的最大范数分别为 $daW/B$ 和 $dt\mathcal L_X(\ell)/B$，都与 $daW/B$ 同阶。因此模去共同符号后的距离也是该阶。同一完整记录使任何估计至少在一个模型下有其一半的误差。这证明下界。$E=0$ 时所述下界为零，上面的精确恢复完成该边界情形。

## 端点带的最优预先声明设计 {#ou-native-two-width-endpoint-optimum}

对每个固定偶数目标数，[端点宽度定理](appendix-g-native-even-target-endpoint-width.md#ou-native-even-target-endpoint-width)给出最优预先声明量级及实际中点尺度上的左右比较。

现在令 $K$ 以 $1$ 为端点，写 $r=1+\sigma s$，其中 $\sigma\in\{-1,1\}$ 指向带内部，$0\le s\le b_K$，$b_K>0$ 固定，且整个带保持为正。令
$$
G_X(r)=\frac{H_X(r)}{r+m_X},\qquad G(r)=\frac{1+r}{\sqrt r}.
$$
在 $1$ 的一个固定正邻域上，$G_X\to G$ 的 $C^2$ 收敛给出唯一的局部临界点 $r_*\to1$。定义
$$
\delta=\bigl(\sigma(r_*-1)\bigr)_+.
$$
对充分大的 $X$，以这个实际有限尺度临界点定义的设计系数满足
$$
\inf_{r_1<r_2,\ r_i\in K}\frac{W_R}{r_2-r_1}
\asymp\min\{1,g/\delta\},
$$
其中 $\delta=0$ 时右边约定为一。由任意间距的量级，最优预先声明双宽度风险为
$$
\inf_R\mathfrak R_X(R,\theta,d,\xi)
\asymp d\min\left\{1,\frac{\sqrt{E\min\{1,g/\delta\}}}{B}\right\}.
$$
这两个比较在每个充分大的有限 $X$ 上使用 $G_X$ 的实际临界点。它们陈述一致的量级，临界点的渐近展开将在下一节求出。

为证明 $C^2$ 收敛，将紧化核论证用于 $1$ 附近稍大的正区间。对 $j=0,1,2$，有
$$
\partial_r^j\frac{1+u}{r+u}=(-1)^j j!\frac{1+u}{(r+u)^{j+1}}.
$$
这些核在紧化乘积上连续有界。弱收敛及移去质量 $v(X)=o(1)$ 先给出逐点导数收敛，有限网再给出一致收敛。结合 $Q_Y\to(1+r)^2$ 及 $m_X\to1$，得到所需的 $C^2$ 收敛。由于 $G'(1)=0$、$G''(1)=1/2$，在一个固定小邻域内曲率有正下界，导数在两端异号。因此 $r_*$ 存在、局部唯一，并趋于 $1$。

对任意互异对，仿射导数上界和 $w_i\le1$ 给出 $W\lesssim g+|h(-m_X)|$。反向利用 $w_i\asymp1$ 及中点求值，得 $|h(-m_X)|\le CW$，而前面已证 $g\lesssim W$。所以
$$
W\asymp g+|h(-m_X)|.
$$
直接作 Lagrange 求值得
$$
h(-m_X)=\frac{(r_1+m_X)(r_2+m_X)}{r_2-r_1}
\bigl[G_X(r_1)-G_X(r_2)\bigr].
$$

记 $\Phi_X(s)=G_X(1+\sigma s)$。若临界点位于带外，在局部邻域从临界点积分正曲率，得 $\Phi_X'(s)\ge cs$。若它位于带内，从 $s=\delta$ 向上或向下积分一致的曲率上下界，得
$$
\Phi_X'(s)\ge cs-C\delta.
$$
离开零附近的小邻域后，由导数的一致收敛及 $\sigma G'(1+\sigma s)>0$，可调小 $c$ 而把此界延伸到整个带。两节点对应的 $s$ 间距仍为 $L$，平均导数至少为 $cL/2-C\delta$。因此 $L\ge C'\delta$ 时 $|h(-m_X)|\gtrsim L$，从而 $W/L\gtrsim1$，包括 $\delta=0$ 的情形。当 $L<C'\delta$ 时，由 $W\gtrsim g$ 得 $W/L\gtrsim g/\delta$。两种情形给出下界。

固定一个保持分离的宽度对便有 $W/L=O(1)$。若 $\delta>0$，取一节点为 $s=0$，在极小点之后寻找另一个满足 $\Phi_X(s)=\Phi_X(0)$ 的节点。在固定小邻域内取 $0<c_0\le\Phi_X''\le C_0$。有 $\Phi_X(\delta)<\Phi_X(0)$ 和 $\Phi_X'(0)\ge-C_0\delta$，而
$$
\Phi_X(s)-\Phi_X(0)\ge-C_0\delta s+c_0s^2/2.
$$
取固定 $M>2C_0/c_0$，在 $s=M\delta$ 右边严格为正。介值定理给出匹配节点 $s\in(\delta,M\delta)$，其与端点距离为 $\asymp\delta$，且当 $X$ 充分大时落在带内。该对满足 $h(-m_X)=0$，所以 $W\asymp g$，$W/L\asymp g/\delta$。在它和固定分离对中选较优者，证明上界及风险公式。

## 实际 zeta 预解式的两阶微分修正 {#ou-native-two-width-zeta-shift}

在本节取 $X=(x_1+x_2)/2$，于是 $m_X=1$，并写 $\Lambda_X=\log X-2\log(2\pi)$。切向准入页已经给出[单目标最优宽度的有限尺度修正](appendix-g-native-tangent-admission-mask.md#ou-native-signed-optimum-width)。下面直接对 $S-S_2$ 作两阶控制，计算当前双目标的临界点。

按上述正负纵坐标及解析重数的约定，Riemann–von Mangoldt 公式给出平方计数函数
$$
N(x)=\mu((0,x])
=\frac{\sqrt x}{\pi}\left(\log\frac{\sqrt x}{2\pi}-1\right)
+O(\log(2+x)).
$$
将显示的光滑项记为 $N_0(x)$，在全部 $x>0$ 上使用。它在零处趋于零，并且
$$
N_0'(x)=\frac{\log x-2\log(2\pi)}{4\pi\sqrt x}
$$
在零附近对预解式核可积。令 $R(x)=N(x)-N_0(x)$。对 $j=0,1,2$，Stieltjes 积分在每个正 $z$ 附近允许求导，因为其导数由常数倍 $(x+z)^{-1}$ 支配且 $S(z)<\infty$。对余项分部积分给出
$$
\begin{aligned}
\frac{d^j}{dz^j}\left(S(z)-\int_0^\infty\frac{N_0'(x)}{x+z}\,dx\right)
&=(-1)^j j!(j+1)\int_0^\infty\frac{R(x)}{(x+z)^{j+2}}\,dx,\\
\left|\frac{d^j}{dz^j}\left(S(z)-\int_0^\infty\frac{N_0'(x)}{x+z}\,dx\right)\right|
&\le C_j\int_0^\infty\frac{\log(2+x)}{(x+z)^{j+2}}\,dx\\
&=O_j\!\left(\frac{\log z}{z^{j+1}}\right).
\end{aligned}
$$
分部积分的零端边界项因 $N(0)=N_0(0)=0$ 消失，无穷端由 $R(x)=O(\log(2+x))$ 消失。最后的估计用 $x=zu$，并利用 $(1+u)^{-j-2}(1+\log(1+u))$ 的可积性，适用于 $z\to\infty$。

同样代换 $x=zu$，光滑密度的积分恰为
$$
\int_0^\infty\frac{N_0'(x)}{x+z}\,dx
=\frac{\log z-2\log(2\pi)}{4\sqrt z}.
$$
这里 $\int_0^\infty du/(\sqrt u(1+u))=\pi$，而带 $\log u$ 的积分在 $u\mapsto1/u$ 下变号，故为零。上述余项界分别控制该等式近似 $S$ 时的零、一、二阶导数。

另外 $u_x^2\lesssim(1+x)^{-1}$ 在 zeta 谱上成立，故 $\int u_x^2\,d\mu(x)<\infty$。积分内求导给出
$$
|S_2^{(j)}(z)|\le C_j z^{-j-1},\qquad j=0,1,2.
$$
令 $z=rX$，对 $r$ 求 $j$ 次导数产生 $X^j$，再除以 $S(X)\sim\Lambda_X/(4\sqrt X)$，得在 $1$ 的固定正邻域上的函数估计
$$
\frac{S(rX)-S_2(rX)}{S(X)}
=r^{-1/2}\left(1+\frac{\log r}{\Lambda_X}\right)
+O_{C^2}(X^{-1/2}).
$$
因此两阶微分所用的误差均由分部积分估计控制。

由 $v=S_2/S$，有 $H_X=Q_Y(S(rX)-S_2(rX))/S(X)$。中点归一化给出 $y_1=1-g/2$、$y_2=1+g/2$，于是
$$
G_X(r)=\left(r+1-\frac{g^2}{4(r+1)}\right)
\frac{S(rX)-S_2(rX)}{S(X)}.
$$
在 $r=1$ 求导，得到
$$
G_X'(1)=\frac{2}{\Lambda_X}+\frac{g^2}{8}
-\frac{g^2}{8\Lambda_X}+O(X^{-1/2})>0
$$
对充分大的 $X$ 成立，其中 $g\to0$。由 $G_X''\to G''$ 在 $1$ 附近一致成立，且 $r_*\to1$、$G''(1)=1/2$，中值定理给出
$$
1-r_*=\left(\frac4{\Lambda_X}+\frac{g^2}{4}\right)(1+o(1)).
$$
误差 $O(X^{-1/2})$ 相对 $1/\Lambda_X+g^2$ 为 $o(1)$，所以这个等价式对任意聚并速率都有效，并保留双目标的 $g^2$ 项。

## 左右端点的风险及适用范围 {#ou-native-two-width-endpoint-risk}

带从 $1$ 向右延伸时，充分大的 $X$ 有 $r_*<1$，故 $\delta=0$。带向左延伸时，$\delta=1-r_*\asymp1/\log X+g^2$。因此
$$
\inf_R\frac{W_R}{L}\asymp
\begin{cases}
1,&K=[1,r_+],\quad r_+>1,\\
\min\{1,g\log X\},&K=[r_-,1],\quad 0<r_-<1.
\end{cases}
$$
若 $g\log X\le1$，则 $g^2=O((\log X)^{-2})$，所以左侧的 $g/\delta$ 与 $g\log X$ 同阶。若 $g\log X\ge1$，则 $\delta/g\lesssim1/(g\log X)+g\lesssim1$，相应的截断系数与一同阶。这证明所有聚并速率下的两侧量级。

最优预先声明双宽度风险相应为
$$
\inf_R\mathfrak R_X(R,\theta,d,\xi)\asymp
\begin{cases}
d\min\{1,\sqrt E/B\},&K=[1,r_+],\\
d\min\{1,\sqrt{E\min\{1,g\log X\}}/B\},&K=[r_-,1].
\end{cases}
$$
当 $g\log X\to0$ 时，左侧设计的 $W_R/L$ 系数相对右侧趋于零，平方根噪声系数改善因子为 $\sqrt{g\log X}$ 的量级。风险保留半径 $d$ 的上限。对 $E>0$ 且 $E/B^2=O(1)$ 的噪声序列，左侧风险与右侧风险之比趋于零。更一般地，$E g\log X/B^2\to0$ 仍保证严格的风险阶改善。达到 $E\min\{1,g\log X\}\gtrsim B^2$ 后，两侧风险均为 $d$ 的量级。

端点公式的设计取决于有限尺度的 $G_X$。其极限 $G$ 的极小点恰在 $1$，两阶微分的计数项决定有限尺度极小点落在左侧及其位移。这里完成的是预先声明的双宽度最优阶。接下来先证明对夹角一致的低噪声与立方根自适应阶，再继续至饱和。对任意夹角均有一致的上下界。当 $s_\theta$ 有正下界时，上下界匹配。最后的实际 zeta 构造调节 $X$ 使极小点与端点重合。中点归一化比较固定 $X=(x_1+x_2)/2$。

## 两侧端点的尖锐低噪声自适应阶 {#ou-native-two-width-endpoint-low-noise}

沿用本页的双目标、确定性、共同实正交标架及半径 $d$ 的合法偏移盒模型，设 $K$ 是以 $1$ 为端点的固定正带。宽度仍写为 $r=1+\sigma s$，$\sigma$ 指向带内。用有限尺度极小点定义带符号位移及相应几何尺度
$$
s_*=\sigma(r_*-1),\qquad
\delta=(s_*)_+,\qquad \lambda=(-s_*)_+,\qquad
w=g+\lambda,\qquad D=g+\lambda+\delta.
$$
因此 $\delta$ 是向内位移，$\lambda$ 是向外位移的大小，且二者至少一个为零。设 $X$、目标及 $E=\xi/s_\theta$ 已知。对充分大的 $X$，至多两次自适应成对查询的极小极大误差满足
$$
\mathfrak R_X^{\mathrm{ad},2}(E)\asymp\frac{d\sqrt{wE}}B,
\qquad 0<E\le wB^2,\qquad
\mathfrak R_X^{\mathrm{ad},2}(0)=0.
$$
这是书面推导。常数只依赖固定带及固定谱，对 $g,\delta,\lambda$ 的相对大小、合法 $d$、平面夹角及整个所示噪声区间一致。特别地，向内位移无论大于、等于还是小于目标间距，均有 $w=g$；向外位移通过 $w=g+\lambda$ 进入尖锐阶。

**一致几何界与一个近宽度对。** [任意间距的证明](#ou-native-two-width-proof)及[端点设计证明](#ou-native-two-width-endpoint-optimum)已对所有互异宽度对给出仿射系数和导数的一致界，以及
$$
W_R=\mathcal L_X(h_R)\asymp g+|h_R(-m_X)|,\qquad
cg\le W_R\le C,\qquad h_R=I_RH_X.
$$
若 $s_*\le0$，写 $s_*=-\lambda$。在零的固定完整邻域上曲率一致为正，故从 $-\lambda$ 积分得 $\Phi_X'(s)\ge c(s+\lambda)$，其中 $\Phi_X(s)=G_X(1+\sigma s)$。在带的其余部分，$C^1$ 一致收敛及极限导数 $\sigma G'(1+\sigma s)>0$ 给出同一界，只需减小 $c$。Lagrange 恒等式使 $|h_R(-m_X)|$ 等于向内坐标下割线斜率的绝对值乘以一致正且有界的因子，故 $W_R\gtrsim g+\lambda=w$。若 $s_*>0$，已有 $W_R\gtrsim g=w$。因而每个互异宽度对都满足
$$
cw\le W_R\le C.
$$

还可使第一宽度为 $1$，并选出一个近宽度对，使
$$
|r_2-1|\asymp D,\qquad W_{\{1,r_2\}}\asymp w.
$$
若 $s_*\le0$，取向内距离 $s=D=g+\lambda$；曲率上界给出 $|\Phi_X'(s)|\le C(s+\lambda)$，故该割线斜率为 $O(w)$。若 $\delta\ge g$，用端点设计证明中的精确等高节点 $\Phi_X(s)=\Phi_X(0)$，其距离为 $\asymp\delta\asymp D$，并有 $h_R(-m_X)=0$ 及 $W_R\asymp g$。若 $0<\delta<g$，取 $s=D=g+\delta$；从 $\Phi_X'(\delta)=0$ 及曲率上界得 $|\Phi_X'(s)|\le C(s+\delta)$，故割线斜率为 $O(g)$。这些节点最终都在带内，覆盖向内、零及向外位移。对该对应用物理合法性界，得到
$$
\frac Bw\lesssim X^{-1/2},\qquad \frac BD=o(1).
$$

后面还需对全部合法拟合控制 $B/g$。由定义及任一目标原子的质量至少为 $d$，直接有
$$
\frac Bg=\frac{d\min_i u_{x_i}}{XS(X)}
\le\min_i u_{x_i}\,(1+\max_i y_i)\lesssim X^{-1/2}.
$$
这里使用 $S(X)\ge d/(x_i+X)$。因此任一合法仿射 $q=2Bp$ 由两个负目标值外推，均满足 $\|q\|_{\infty,K}\lesssim B/g=o(1)$；此结论不要求位移相对 $g$ 有任何大小关系。

**相容拟合的上界，包括符号。** 第一次查询 $r_1=1$。双平面左逆、已知乘子 $M_X$ 及除以 $H_X$ 给出归一化向量 $Z_1=Y(1)/H_X(1)$ 的估计 $\widetilde Z_1$，误差为 $O(E)$。对任意随后选定的 $r_2\ne1$，令
$$
h=I_{\{1,r_2\}}H_X,\qquad
\ell(r)=H_X(r_2)\frac{r-1}{r_2-1},\qquad
q=2Bp=ch+t\ell.
$$
写 $Z_2=Y(r_2)/H_X(r_2)$。每个与同一带噪声记录相容的合法拟合，都在其自身的共同正交标架内满足
$$
Z_1=n+cm,\qquad Z_2-Z_1=tm,\qquad
Z_1\cdot(Z_2-Z_1)=ct.
$$
定义
$$
A=\sqrt{\bigl(\|\widetilde Z_1\|^2-1\bigr)_+}.
$$
归一化真向量一致有界，因为 $H_X,M_X$ 一致正且有界，而 $\|q\|_{\infty,K}=o(1)$。两拟合的向量各距同一重构记录 $O(E)$，所以分别比较平方范数、差向量的范数及上式内积，得
$$
|A^2-c^2|\le CE,\qquad
\bigl||t|-|t'|\bigr|\le CE,\qquad
|ct-c't'|\le CE.
$$
内积界保留了 $c$ 与 $t$ 的相对符号，且适用于任意允许的逐平面、逐查询对抗噪声。

取充分大的固定 $C_0$，令 $T=C_0\sqrt{E/w}$。若 $A\le T$，选上面构造的近宽度对。将每个拟合中的 $q,m$ 同时变号，使 $t\ge0$，包括 $t=0$。于是 $|c|+|c'|\lesssim T$，$|t-t'|\lesssim E$，并由 $\mathcal L_X(\ell)\lesssim1/D$ 得
$$
\mathcal L_X(q-q')\lesssim wT+E/D\lesssim\sqrt{wE},
\qquad
\frac{E/D}{\sqrt{wE}}=\frac{\sqrt{E/w}}D\le\frac BD=o(1).
$$

若 $A>T$，选择任意与 $1$ 保持固定正距离的第二宽度。此时 $W_R,\mathcal L_X(\ell)=O(1)$。因为 $w\to0$，试探界使每个拟合都可取向为 $c>0$，且
$$
c,c'\asymp A,\qquad |c-c'|\lesssim E/A.
$$
若 $t,t'$ 同号，允许其中一个为零，则模长界给出 $|t-t'|\lesssim E$。若它们异号，内积界给出
$$
A(|t|+|t'|)\lesssim |ct-c't'|\lesssim E.
$$
故两种符号情形下都有
$$
\mathcal L_X(q-q')\lesssim E+E/A\lesssim\sqrt{wE},
\qquad E\le B\sqrt{wE},\qquad E/A\le E/T\lesssim\sqrt{wE}.
$$
真实模型与记录相容，所以可选择一个合法拟合。带符号留数映射将上述模共同符号的直径乘以 $d/(2B)$，给出所需上界。$E=0$ 时改用任意固定互异宽度对；[精确 Gram 恢复](#ou-native-two-width-proof)给出零误差，包括零偏移。

**因果自适应下界及退化查询。** 设 $0<E\le wB^2$，在策略开始前固定充分小的绝对常数 $\varepsilon>0$，并令
$$
a=\varepsilon\sqrt{E/w}\le\varepsilon B,\qquad
t=\varepsilon\sqrt{wE}\le\varepsilon wB,\qquad
Q_a=\sqrt{1+a^2}.
$$
取 $P_1+P_2$ 最弱特征方向的单位向量 $e$，使 $\|P_\ell e\|\le s_\theta$，并取单位 $f\perp e$。任意确定性策略第一次查询 $r_1$ 时，返回 $Q_aH_X(r_1)e/M_X(r_1)$ 在两平面的投影。该回答尚不依赖第二宽度。第二宽度选定后，以所选的两个互异节点组成 $R$；若重复首次宽度或在一次查询后停止，则补入一个未读取的互异节点。令 $h=I_RH_X$、$\ell_0(r)=r-r_1$，构造
$$
q_\pm=2Bp_\pm=\pm ah+t\ell_0,\qquad
n_\pm=\frac{e\mp af}{Q_a},\qquad
m_\pm=\frac{\pm ae+f}{Q_a}.
$$
每一标架在所有宽度共享且实正交。正带与负目标区间分离，故 $\mathcal L_X(\ell_0)\asymp1$ 及 $\|\ell_0\|_{\infty,K}\le C$，一致不依赖宽度间距。由 $cw\le W_R\le C$，
$$
\mathcal L_X(q_\pm)\le aW_R+t\mathcal L_X(\ell_0)
\le C\varepsilon B(1+w)\le2B,
$$
所以两模型均合法。在每个查询节点 $h=H_X$，直接展开得
$$
Y_\pm=Q_aH_Xe+\frac{t\ell_0}{Q_a}f
\pm\frac{at\ell_0}{Q_a}e.
$$
首次回答因 $\ell_0(r_1)=0$ 而对两模型都精确。第二次若为互异宽度，返回两均值的逐平面中点；若重复则重用首次回答。两模型的均值差仅在 $e$ 方向，故中点回答的逐平面误差在除以 $M_X$ 后至多为
$$
Cs_\theta at=C\varepsilon^2s_\theta E
=C\varepsilon^2\xi\le\xi.
$$
因此第一次回答、由它决定的第二宽度及完整记录都相容于这两个固定模型。一次查询后停止时，补入节点不产生新读数，首次回答仍精确。若根本不查询，零偏移与一个最大偏移为 $d$ 的合法向量共享空记录，直接给出至少 $d/2$ 的误差下界。

对至少一次查询的情形，多项式之差及之和的加权目标范数分别为 $2aW_R$ 和 $2t\mathcal L_X(\ell_0)$。留数映射给出两偏移向量模共同符号的距离
$$
\frac dB\min\{aW_R,t\mathcal L_X(\ell_0)\}
\gtrsim\frac{d\sqrt{wE}}B.
$$
任意估计在同一完整记录下，至少对其中一个模型有该距离一半的误差。因为 $\sqrt{wE}/B\le w=o(1)$，无查询情形的下界也足够。这证明包括重复查询、提前停止及任意相对目标间距的匹配下界。

**实际 zeta 中点尺度的左右比较。** 取 $X=(x_1+x_2)/2$。由[两阶微分修正](#ou-native-two-width-zeta-shift)，$r_*<1$ 且
$$
1-r_*\asymp\frac1{\log X}+g^2,\qquad
w_{\mathrm L}=g,\qquad
w_{\mathrm R}=g+(1-r_*)\asymp g+\frac1{\log X}.
$$
这里 $g^2=o(g)$。对相同目标、$d$、平面及噪声，仅在共同低噪声区间比较左右固定带的匹配自适应风险，得到
$$
\frac{\mathfrak R_{X,\mathrm L}^{\mathrm{ad},2}(E)}
{\mathfrak R_{X,\mathrm R}^{\mathrm{ad},2}(E)}
\asymp\sqrt{\frac{g}{g+1/\log X}}
\asymp\sqrt{\min\{1,g\log X\}},\qquad 0<E\le gB^2.
$$
特别地，当 $g\log X\to0$ 时，该比值为 $\asymp\sqrt{g\log X}$。$E=0$ 时两侧均精确恢复，不定义此风险比。这个推论将实际 zeta 修正的位移符号与自适应低噪声风险直接联系起来。

## 有利端点带内的两次查询自适应分离 {#ou-native-two-width-endpoint-adaptive}

上面的预先声明公式适用于每个噪声半径。下面在一个半径上给出自适应上界。设 $G_X$ 的局部极小点位于带内，距端点的距离为 $\delta>0$。假设
$$
\delta\longrightarrow0,\qquad g/\delta\longrightarrow0,\qquad B/\delta^2=O(1).
$$
取已知噪声半径
$$
E=\frac{gB^2}{\delta^2},\qquad \xi=s_\theta E.
$$
这属于同一允许噪声族，因为双平面模型及预先声明定理允许所有 $E=\xi/s_\theta\ge0$。记 $\mathfrak R_X^{\mathrm{ad},2}(E)$ 为在已知 $X$ 和 $E$ 时至多两次自适应成对查询的确定性恢复误差，则
$$
\mathfrak R_X^{\mathrm{ad},2}(E)\lesssim d\,\frac g\delta,\qquad
\inf_R\mathfrak R_X(R,\theta,d,\xi)\asymp d\min\left\{1,\frac g{\delta^{3/2}}\right\}.
$$
自适应上界与最优预先声明风险之比趋于零，包括后者达到 $d$ 的截断情形。

记 $r_1=1$ 及 $\Phi_X(s)=G_X(1+\sigma s)$。取充分大的固定 $M$，端点证明中的曲率界给出，当 $L\in[\delta,M\delta]$ 时
$$
\Phi_X(\delta)-\Phi_X(0)\le-\frac c2\delta^2,\qquad
\Phi_X(M\delta)-\Phi_X(0)\ge\left(-CM+\frac c2M^2\right)\delta^2.
$$
令 $r_2=1+\sigma L$。拉格朗日恒等式为
$$
h(-m_X)=\frac{(1+m_X)(r_2+m_X)}{r_2-1}\bigl[G_X(1)-G_X(r_2)\bigr].
$$
所以 $h(-m_X)$ 在 $L$ 区间两端符号相反，且绝对值至少为 $c'\delta$。取满足 $w_*=1$ 的目标 $y_*$。仿射导数界给出 $h(-y_*)=h(-m_X)+O(g)$，故 $h(-y_*)$ 的值域包含 $[-\varepsilon\delta,\varepsilon\delta]$。特别地，有一个选择满足 $h(-m_X)=0$，从而 $W=\mathcal L_X(h)\asymp g$。这个调谐族中的每个选择都满足 $L\asymp\delta$。

估计时令
$$
\ell(r)=H_X(r_2)\frac{r-1}{r_2-1}.
$$
于是 $\ell(1)=0$、$\ell(r_2)=H_X(r_2)$、$\ell(-y_i)$ 的符号为 $-\sigma$，且 $\mathcal L_X(\ell)\asymp1/\delta$。双平面左逆及除以 $H_X$ 后，在两个查询宽度恢复的归一化向量误差为 $O(E)$。对同一记录相容的每个合法拟合，写成
$$
q=2Bp=ch+t\ell,\qquad
\frac{Y(1)}{H_X(1)}=n+cm,\qquad
\frac{Y(r_2)}{H_X(r_2)}-\frac{Y(1)}{H_X(1)}=tm.
$$
在两个负目标处作仿射外推得 $\|q\|_{\infty,K}\lesssim B/g$。调谐设计和上面的物理合法性比较给出 $B/g\lesssim X^{-1/2}$，所以拟合中的所有归一化向量一致有界。由第一次有噪声向量定义
$$
A=\sqrt{\bigl(\|\widetilde Z_1\|^2-1\bigr)_+}.
$$
对每个相容拟合都有
$$
|A^2-c^2|\le CE,\qquad \bigl||t|-|t'|\bigr|\le CE.
$$

取 $T=C_0B/\delta$，其中 $C_0$ 足够大。由于 $\sqrt E=\sqrt g\,B/\delta\ll T$，分两种情形。若 $A\le T$，选择满足 $h(-m_X)=0$ 的中点调谐宽度，并将所有拟合取向为 $t\ge0$。此时 $|c|,|c'|\lesssim T$，且
$$
\mathcal L_X(q-q')\lesssim gT+\frac E\delta.
$$
若 $A>T$，将所有拟合取向为 $c>0$。试探估计给出 $c/A\in[1/2,2]$ 和 $|c-c'|\lesssim E/A$。选择 $r_2$ 使
$$
h(-y_*)=\sigma\kappa\frac BA,\qquad \kappa\ge8.
$$
由于 $B/A<\delta/C_0$，这个选择可行。相同的有限目标约束对每个相容拟合都成立
$$
|q(-y_*)|\le2B.
$$
因为 $ch(-y_*)$ 的符号为 $\sigma$ 且绝对值至少为 $\kappa B/2>2B$，而 $\ell(-y_*)$ 的符号为 $-\sigma$，这个共同约束迫使每个拟合都有 $t>0$。所以
$$
\mathcal L_X(q-q')\lesssim \frac E\delta+\frac{BE}{A^2}+\frac{gE}{A}.
$$
在两种情形中，第二种使用 $A>T$，再代入所选 $E$，得到
$$
\mathcal L_X(q-q')\lesssim\frac E\delta+\frac{gB}{\delta}.
$$
带符号留数映射把它转为至多
$$
C\,d\left(\frac{E}{B\delta}+\frac g\delta\right)=O\left(d\,\frac g\delta\right)
$$
的偏移误差，其中使用了 $B/\delta^2=O(1)$。真实模型可行，所以合法拟合存在。

在同一半径处，预先声明端点公式及 $g/\delta\to0$ 给出
$$
d\min\left\{1,\frac{\sqrt{E(g/\delta)}}B\right\}=d\min\left\{1,\frac g{\delta^{3/2}}\right\}.
$$
因此
$$
\frac{\mathfrak R_X^{\mathrm{ad},2}(E)}{\inf_R\mathfrak R_X(R,\theta,d,\xi)}\lesssim
\frac{g/\delta}{\min\{1,g/\delta^{3/2}\}}=
\begin{cases}
\sqrt\delta,&g/\delta^{3/2}\le1,\\
g/\delta,&g/\delta^{3/2}\ge1,
\end{cases}
$$
在未饱和及饱和两种情形下都趋于零。

对左侧带中的实际 zeta 谱，取中点尺度 $X=(x_1+x_2)/2$，两阶微分修正给出
$$
\delta=1-r_*\asymp\frac1{\log X}+g^2.
$$
沿着每个满足 $g\log X\to0$ 的聚并序列，有 $\delta\sim4/\log X$ 且 $g/\delta\to0$。调谐设计的物理比较给出 $B/g\lesssim X^{-1/2}$，所以
$$
\frac B{\delta^2}=\frac Bg\,\frac g{\delta^2}\longrightarrow0.
$$
同时 $E/B=gB/\delta^2=O(g)\to0$，所以所选半径属于同一允许噪声族的小噪声部分。下一节的立方根窗口改进了上述估计，并给出该半径下匹配的上下界。[全部噪声半径一节](#ou-native-two-width-endpoint-all-noise)则给出更广的恢复规律及其夹角条件。

### 任一带符号端点位移下的尖锐立方根窗口 {#ou-native-two-width-endpoint-cubic-window}

在以 $1$ 为端点的固定正宽度带 $K$ 上，沿用同一双目标确定性模型、共同实正交标架及半径 $d$ 的合法盒。使用[尖锐低噪声定理](#ou-native-two-width-endpoint-low-noise)中的带符号位移及尺度：
$$
s_*=\sigma(r_*-1),\qquad \lambda=(-s_*)_+,\qquad \delta=(s_*)_+,\qquad
w=g+\lambda,\qquad D=w+\delta.
$$
设 $X$、目标、$B=B_X$ 和 $E=\xi/s_\theta$ 已知。当 $w,D\to0$ 时，在闭区间
$$
E_-:=wB^2\le E\le
E_+:=\min\left\{B,\frac{B^2}{w^2},w\sqrt B\,D^{3/2}\right\},
$$
至多两次确定性自适应成对查询的极小极大误差满足
$$
\mathfrak R_X^{\mathrm{ad},2}(E)
\asymp d\left(\frac{w^2E}{B^2}\right)^{1/3}.
$$
这是书面推导。比较常数只依赖固定带及固定谱；当 $X$ 充分大后，对间距与带符号位移的所有相对大小、整个闭窗口、合法 $d$ 及 $0<\theta\le\pi/2$ 一致。在 $E=wB^2$ 处，本量级与尖锐低噪声量级 $d\sqrt{wE}/B$ 均等于 $dw$。原先的向内结果是其特例：若 $s_*=\delta>0$ 且 $g=o(\delta)$，则 $w=g$、$D=g+\delta\sim\delta$，且原先以上端点 $\min\{B,B^2/g^2,g\sqrt B\,\delta^{3/2}\}$ 定义的区间包含在本窗口中。

低噪声证明给出物理合法性界 $B/g\lesssim X^{-1/2}$。由 $D\ge w\ge g$，有
$$
\frac BD\le\frac Bw\le\frac Bg\lesssim X^{-1/2}\longrightarrow0.
$$
窗口最终非空，且 $E_-/E_+\to0$，因为 $E_-$ 与 $E_+$ 中三个候选上端点的比值依次为
$$
\frac{E_-}{B}=wB,\qquad
\frac{E_-}{B^2/w^2}=w^3,\qquad
\frac{E_-}{w\sqrt B\,D^{3/2}}
=\left(\frac BD\right)^{3/2},
$$
都趋于零。又因 $E\le B^2/w^2$，所示立方根量级不超过 $d$。

**上界。** 第一次宽度仍取 $1$。[低噪声证明](#ou-native-two-width-endpoint-low-noise)利用[端点设计的几何](#ou-native-two-width-endpoint-optimum)构造的近宽度对，其第二宽度为 $1+\sigma L_0$，满足 $L_0\asymp D$ 及 $W_{\{1,1+\sigma L_0\}}\asymp w$。在带内固定充分小的 $s_0>0$，与 $X$ 无关，则最终 $L_0<s_0$。对 $r_2=1+\sigma s$、$L_0\le s\le s_0$，令 $h_s=I_{\{1,r_2\}}H_X$ 及 $\Phi_X(s)=G_X(1+\sigma s)$。拉格朗日恒等式给出
$$
h_s(-m_X)=\frac{(1+m_X)(r_2+m_X)}{r_2-1}
\bigl[\Phi_X(0)-\Phi_X(s)\bigr].
$$
从 $0$ 到 $s_0$ 的极限向内割线斜率严格为正。该恒等式将有限尺度割线斜率乘以一致正的因子及符号 $-\sigma$。由 $G_X$ 的一致收敛，得到 $-\sigma h_{s_0}(-m_X)\ge c>0$。选取满足 $w_*=1$ 的目标。一致仿射导数界给出 $h_s(-y_*)=h_s(-m_X)+O(g)$，故存在固定 $c_0>0$ 使
$$
\Phi(s):=-\sigma h_s(-y_*),\qquad
|\Phi(L_0)|\le Cw,\qquad \Phi(s_0)\ge c_0.
$$
对所选宽度令 $h=h_s$ 及
$$
\ell(r)=H_X(r_2)\frac{r-1}{r_2-1}.
$$
这些宽度的间距均至少为 $L_0\asymp D$，故 $\mathcal L_X(\ell)\le C/D$，且 $\ell(-y_i)$ 的符号为 $-\sigma$。

沿用前节的归一化试探向量及试探量 $A$，对每个与记录相容的合法拟合写 $q=2Bp=ch+t\ell$。归一化试探向量为 $n+cm$，两次归一化向量之差为 $tm$，各自误差均为 $O(E)$，故不同共同标架的拟合也满足
$$
|A^2-c^2|\le CE,\qquad \bigl||t|-|t'|\bigr|\le CE.
$$
这里合法性及低噪声证明中的物理界给出 $\|q\|_{\infty,K}\lesssim B/g\lesssim X^{-1/2}$，故用于平方范数估计的均值一致有界。

取充分大的固定 $C_1$，令
$$
T=C_1(BE/w)^{1/3}\ge C_1\max\{B,\sqrt E\}.
$$
最后一个不等式分别来自 $E\ge wB^2$ 和 $E\le B^2/w^2$。若 $A\le T$，选择 $s=L_0$ 的近宽度对，并将每个拟合取向为 $t\ge0$；这也包含 $t=0$。于是 $|c|,|c'|\lesssim T$，且
$$
\mathcal L_X(q-q')\lesssim wT+E/D.
$$
若 $A>T$，将每个拟合取向为 $c>0$。试探界给出 $c/A\in[1/2,2]$ 和 $|c-c'|\lesssim E/A$。固定 $\kappa\ge8$，并选取充分大的 $C_1$ 使 $\kappa/C_1<c_0$。若 $\Phi(L_0)\ge\kappa B/A$，取 $s=L_0$；否则，由 $\kappa B/A<\kappa/C_1<c_0$ 及连续性，存在 $s\in[L_0,s_0]$ 使 $\Phi(s)=\kappa B/A$，取其中最小的 $s$。两种情形均有
$$
\Phi(s)\ge\kappa B/A,\qquad
|\Phi(s)|\lesssim w+B/A,\qquad W_R\lesssim w+B/A.
$$
最后一界使用两个目标间的仿射导数界及 $g\le w$。此时 $ch(-y_*)$ 与 $\ell(-y_*)$ 的符号同为 $-\sigma$，且前者的绝对值至少为 $\kappa B/2>2B$。共同的合法约束 $|q(-y_*)|\le2B$ 因而迫使每个拟合均有 $t<0$，故在同一取向下 $|t-t'|\lesssim E$，并有
$$
\mathcal L_X(q-q')\lesssim
\frac ED+\frac{BE}{A^2}+\frac{wE}{A}
\lesssim\frac ED+wT.
$$
这里 $BE/T^2=wT/C_1^3$ 且 $E/T\le T$。最后一个窗口约束恰好给出
$$
E\le w\sqrt B\,D^{3/2}
\quad\Longrightarrow\quad
\frac ED\le w(BE/w)^{1/3}.
$$
两种情形的拟合直径均为 $O(w(BE/w)^{1/3})$。真实模型相容，故可选取一个合法拟合；带符号留数公式将直径乘以 $d/(2B)$，得到所述模共同符号的上界，包括窗口两端。

**下界的转移。** 使用[“两个聚并目标在全部噪声半径下的尖锐恢复”中的立方根下界构造](appendix-g-native-phase-band-quotient.md#两个聚并目标在全部噪声半径下的尖锐恢复)，并逐项核对其输入。[任意间距证明](#ou-native-two-width-proof)已在本端点带上证明：$w_i\asymp1$ 且 $\max_iw_i=1$；$H_X,M_X$ 一致正且有界；每个互异宽度对的 $h_R$ 系数及导数一致有界，不要求最小宽度间距。[低噪声几何](#ou-native-two-width-endpoint-low-noise)将每个互异宽度对的界加强为 $cw\le W_R\le C$，并给出 $B/g\lesssim X^{-1/2}=o(1)$。带是含至少两个互异宽度的正紧区间。这些就是下面改变尺度后的立方根下界用到的带性质；其证明不使用 $1$ 为带内点或两个宽度分居 $1$ 两侧。本窗口满足
$$
wB^2=E_-\le E\le E_+\le\min\{B,B^2/w^2\}.
$$

为明确自适应转移，取充分小的固定 $\alpha,\eta>0$，令
$$
a=\alpha(BE/w)^{1/3},\qquad z=wa,\qquad Q(c)=\sqrt{1+c^2},
\qquad \alpha B\le a\le\alpha B/w=o(1),\qquad z\le\alpha B.
$$
在策略选择第二宽度前，于首个宽度 $r_1$ 返回 $Q(a)H_X(r_1)e/M_X(r_1)$ 的双平面投影，其中 $e$ 为最弱单位方向，满足 $\|P_\ell e\|\le s_\theta$。第二宽度确定后，令 $h=I_RH_X$、$W=\mathcal L_X(h)$ 及 $\ell(r)=r-r_1$；此处的 $\ell$ 是下界用的未归一化仿射函数，满足 $\mathcal L_X(\ell)\asymp1$。

若 $aW\le B$，原构造在相反标架参数 $\pm a$ 下使用
$$
q_\pm=\pm ah+t\ell,\qquad t=\eta wa>0.
$$
两模型均合法，首答精确相同。多项式的和与差的加权目标范数均为 $\gtrsim wa$，故偏移在模共同符号下相距 $\gtrsim dwa/B$。第二答取两模型均值的中点，误差仅沿最弱方向，且
$$
\frac{wa^2}{E}=\frac{\alpha^3B}{a}\le\alpha^2.
$$
投影后及除以 $M_X$ 后的误差因此不超过 $\xi$。

若 $aW>B$，则 $W>w/\alpha$。取 $w_*=1$ 的目标并记 $h_*=h(-y_*)$、$\ell_*=\ell(-y_*)$。由 $g\le w$，导数界给出 $|h_*|\ge W-Cg\ge W/2$。原构造在该目标抵消，并固定强方向的均值系数：
$$
t_0=-ah_*/\ell_*,\qquad \varepsilon=\eta wa/W,\qquad
q_c=ch+t_0\frac{Q(c)}{Q(a)}\ell,\qquad c\in\{a,a+\varepsilon\}.
$$
该处明确给出的共同标架在所有宽度上固定。抵消及导数界给出 $\mathcal L_X(q_a)\lesssim ag\le z$，并有 $\mathcal L_X(q_{a+\varepsilon}-q_a)\lesssim W\varepsilon=\eta wa$，故两个拟合均合法。又 $q_a(-y_*)=0$ 且 $|q_{a+\varepsilon}(-y_*)|\gtrsim\eta wa$，所以多项式的和与差都给出偏移距离 $\gtrsim dwa/B$。均值只在最弱方向上相差 $O(a\varepsilon)$。第一个模型精确产生已返回的首答；另一模型的完整首答误差及后续中点答的半差误差都允许，因为
$$
\frac{a\varepsilon}{E}=\frac{\eta\alpha^3B}{aW}<\eta\alpha^3.
$$
两个分支都不引入宽度间距的倒数。重复宽度时复用首答；提前停止时仅将插值节点补足为两个互异宽度，不增加读数。若一次也不查询，零偏移与最大范数为 $d$ 的合法偏移已有相同空记录，给出更强的下界。因此每个至多两次查询的确定性策略都有两个合法模型产生同一完整记录，迫使误差至少为其模共同符号距离的一半，即
$$
\mathfrak R_X^{\mathrm{ad},2}(E)\gtrsim\frac{dwa}{B}
\asymp d\left(\frac{w^2E}{B^2}\right)^{1/3}.
$$

**实际 zeta 目标的中点尺度。** 在左侧固定带 $K=[r_-,1]$ 中取 $X=(x_1+x_2)/2$。沿每个满足 $g\log X\to0$ 的实际目标聚并序列，[两阶微分修正](#ou-native-two-width-zeta-shift)给出 $\delta\sim4/\log X$，故 $\delta\to0$ 及 $g/\delta\to0$。对每个固定的 $\nu>0$，调谐设计的物理比较还给出
$$
\frac B{\delta^\nu}\lesssim X^{-1/2}g(\log X)^\nu
=X^{-1/2}(g\log X)(\log X)^{\nu-1}\longrightarrow0.
$$
此时 $w=g$ 且 $D=g+\delta\sim\delta$，故原先的向内窗口是带符号定理的特例。因此这个尖锐窗口适用于这些实际近目标情形，且下端点 $E_-$ 的匹配量级为 $dg$。前节的特殊半径 $E_0=gB^2/\delta^2$ 满足 $E_0/E_-=\delta^{-2}\to\infty$，而
$$
\frac{E_0}{B}=\frac{gB}{\delta^2}\longrightarrow0,\qquad
\frac{E_0}{B^2/g^2}=\frac{g^3}{\delta^2}\longrightarrow0,\qquad
\frac{E_0}{g\sqrt B\,\delta^{3/2}}
=\frac{B^{3/2}}{\delta^{7/2}}\longrightarrow0.
$$
所以 $E_0$ 最终位于扩大后的窗口内，并有尖锐量级
$$
\mathfrak R_X^{\mathrm{ad},2}(E_0)\asymp d\,\frac g{\delta^{2/3}}.
$$
与同一半径的最优预先声明风险相比，
$$
\frac{\mathfrak R_X^{\mathrm{ad},2}(E_0)}{\inf_R\mathfrak R_X(R,\theta,d,s_\theta E_0)}
\asymp\frac{g/\delta^{2/3}}{\min\{1,g/\delta^{3/2}\}}
=\begin{cases}
\delta^{5/6},&g/\delta^{3/2}\le1,\\
g/\delta^{2/3},&g/\delta^{3/2}\ge1,
\end{cases}
\longrightarrow0.
$$
第二支的收敛由 $g/\delta^{2/3}=(g/\delta)\delta^{1/3}\to0$ 得到。前节在 $B/\delta^2=O(1)$ 假设下的单半径上界仍成立。在实际中点尺度下，立方根上下界共同给出更精确的 $d g/\delta^{2/3}$ 量级。

## 直至饱和的自适应恢复 {#ou-native-two-width-endpoint-all-noise}

沿用双目标模型、固定正端点带及已知尺度 $E=\xi/s_\theta$、$w=g+\lambda$ 和 $D=w+\delta$。当 $E\ge wB^2$ 且 $u>0$ 时，定义
$$
Z(E,u)=\min\left\{B,\max\left\{(Bw^2E)^{1/3},
\min\left(\frac uD,(BEu^2)^{1/5}\right)\right\}\right\}.
$$
对充分大的 $X$，下面的书面证明给出
$$
\frac dB\max\{Z(E,\xi),\min(B,E)\}
\lesssim\mathfrak R_X^{\mathrm{ad},2}(E)
\lesssim\frac dB Z(E,E).
$$
常数只依赖固定带与固定谱，对合法半径、间距、带符号位移及 $0<\theta\le\pi/2$ 一致。这两个界不一定匹配。若 $s_\theta\ge s_{\min}>0$，则 $\xi=s_\theta E\asymp E$，从而 $Z(E,\xi)\asymp Z(E,E)$，比较常数还可依赖 $s_{\min}$。因此在这个夹角条件下，每个 $E\ge wB^2$ 的尖锐阶都是 $dZ(E,E)/B$。结合[精确与低噪声恢复](#ou-native-two-width-endpoint-low-noise)，便覆盖全部噪声半径。在 $E=wB^2$ 处，充分大的 $X$ 使 $Z(E,\xi)$ 和 $Z(E,E)$ 都等于 $wB$：立方根项等于 $wB$，而由 $B/D\to0$ 得 $E/D\le wB$。前面的低噪声与立方根匹配界，在各自声明的区间上仍对所有正夹角一致。

在以 $B$ 截断并乘以 $d/B$ 之前，夹角有正下界时的量级为
$$
\begin{cases}
(Bw^2E)^{1/3},&wB^2\le E\le w\sqrt B\,D^{3/2},\\
E/D,&w\sqrt B\,D^{3/2}\le E\le\sqrt B\,D^{5/2},\\
(BE^3)^{1/5},&E\ge\sqrt B\,D^{5/2}.
\end{cases}
$$
令立方根项与线性项相等，得到第一个分界。令线性项与五次根项相等，得到第二个分界。由于 $w\le D$，分界按此顺序出现，各式在交界处相等。第二个分界处的多项式误差为 $\sqrt B\,D^{3/2}$，因此五次根分支具有非空未饱和区间当且仅当 $D^3<B$。求第一次达到截断值的半径，得到饱和量级
$$
E_{\mathrm{sat}}=\min\left\{\frac{B^2}{w^2},\max(BD,B^{4/3})\right\}.
$$

### 宽度几何与自适应上界

对任意互异宽度对 $R$，写 $L=|r_2-r_1|$、$h=I_RH_X$ 及 $W=\mathcal L_X(h)$。前面的证明给出 $cw\le W\le C$、$W\asymp g+|h(-m_X)|$、仿射系数与导数的一致界，以及 $B/g\to0$。为控制较大间距，令 $\Phi_X(s)=G_X(1+\sigma s)$。在零附近，从 $s_*$ 积分正曲率下界，得向内 $s\ge0$ 时 $\Phi_X'(s)\ge cs-C\delta$。在带的其余部分，一致导数收敛和极限向内导数的严格正性给出同一个估计。若向内节点距离为 $s_1<s_2$，则割线斜率至少为 $c(s_1+s_2)/2-C\delta\ge cL/2-C\delta$。拉格朗日恒等式将此变为
$$
L\lesssim D+W.
$$
对向内距离 $s$ 较小的宽度对 $\{1,1+\sigma s\}$，曲率上界给出 $0\le u\le s$ 时 $|\Phi_X'(u)|\lesssim u+\delta+\lambda$，故 $W_s\lesssim D+s$。调谐对的距离为 $L_0\asymp D$，且 $W_{L_0}\asymp w$。在带内固定小的 $s_0>0$，并取权重 $w_*=1$ 的目标。前面的立方根证明给出，记 $h_s=I_{\{1,1+\sigma s\}}H_X$，则
$$
\Psi(s)=-\sigma h_s(-y_*),\qquad \Psi(s_0)\ge c_0>0.
$$

若 $Z(E,E)=B$，输出零。否则令 $z=Z(E,E)<B$ 及 $S=E/z$。若 $S\le D$，取 $v=w$、$s_b=L_0$，则 $E/s_b\lesssim z$ 且 $W_{s_b}=O(v)$。若 $S>D$，取 $v=S$、$s_b=\max(L_0,S)$。此时 $z<E/D$，故 $z$ 的定义迫使 $z\ge(BE^3)^{1/5}$，从而 $E<B^{4/3}$ 且 $S\le B^{1/3}$。所以充分大的 $X$ 有 $s_b<s_0$、$W_{s_b}=O(v)$ 及 $E/s_b\le z$。两种情形都满足
$$
z^3\ge BEv^2,\qquad \frac zv\ge\max(B,\sqrt E).
$$
当 $v=w$ 时，第二个不等式来自 $z\ge(Bw^2E)^{1/3}$、$E\ge wB^2$ 及 $E<B^2/w^2$。当 $v=S$ 时，使用
$$
\frac zv=\frac{z^2}E\ge B^{2/5}E^{1/5}\ge\max(B,\sqrt E),
\qquad wB^2\le E<B^{4/3},\qquad B/w=o(1).
$$

先查询宽度 $1$，沿用相容拟合证明中的归一化先导量 $A$。对选定的第二距离 $s$，任意两个相容合法拟合可写为
$$
q=ch_s+t\ell_s,\qquad q'=c'h_s+t'\ell_s,\qquad
\ell_s(r)=H_X(1+\sigma s)\frac{r-1}{\sigma s},
$$
并满足 $|A^2-c^2|\lesssim E$ 和 $\bigl||t|-|t'|\bigr|\lesssim E$。取 $T=C_0z/v$，其中 $C_0$ 足够大。若 $A\le T$，选择 $s_b$，将各拟合取向为 $t\ge0$。由 $\mathcal L_X(\ell_{s_b})\lesssim1/s_b$，加权直径为 $O(vT+E/s_b)=O(z)$。

若 $A>T$，将每个拟合取向为 $c>0$，得到 $c\asymp A$ 及 $|c-c'|\lesssim E/A$。当 $\Psi(s_b)\ge\kappa B/A$ 时选择 $s_b$。其余情形选择 $[s_b,s_0]$ 中首次满足 $\Psi(s)=\kappa B/A$ 的 $s$。先固定充分大的 $\kappa$，再取充分大的 $C_0$，连续性及 $T\ge C_0B$ 保证其存在。跨两个目标的仿射导数界与 $g\le v$ 给出 $W_s\lesssim v+B/A$。在单位权重目标处，$ch_s(-y_*)$ 与 $\ell_s(-y_*)$ 同号，且 $|ch_s(-y_*)|>2B$。合法性迫使每个拟合的 $t<0$，故 $|t-t'|\lesssim E$。两者直径至多为
$$
C\left(\frac E{s_b}+\frac{vE}T+\frac{BE}{T^2}\right)=O(z).
$$
这里 $E/s_b\lesssim z$。由 $T\ge\sqrt E$ 得 $vE/T\lesssim vT=O(z)$；由 $z^3\ge BEv^2$ 得 $BE/T^2\lesssim z$。真实模型相容，所以存在合法拟合。应用带因子 $d/(2B)$ 的带符号留数映射，即得上界。

### 一致下界与因果观测记录

前面的立方根下界构造在 $wB^2\le E\le B^2/w^2$ 上仍然成立。它使用 $a=\alpha(BE/w)^{1/3}$、$wa\le\alpha B$ 及 $a\ge\alpha B$。这些界和端点几何控制了整个区间内的下界估计。超过 $B^2/w^2$ 后，单调性给出截断下界。这证明 $Z(E,\xi)$ 中被截断的立方根贡献。

为给出直接噪声下界，在同一标架内比较 $q=0$ 与常数 $q=\eta\min(B,E)$，其中 $m=e$ 沿最弱方向，$n\perp e$ 固定。两者合法，而且每个宽度、每个平面的条件均值差至多为 $Cs_\theta\eta\min(B,E)\le C\eta\xi$。逐点中值回答隐藏 $d\min(B,E)/B$ 量级的偏移距离，自适应查询也不例外。上界公式覆盖这个下界：若尚未截断，其构造给出 $E/z\le\max(D,B^{1/3})=o(1)$。

对于剩余贡献，固定充分小的 $\beta>0$，令
$$
z=\beta\min\{B,\xi/D,(BE\xi^2)^{1/5}\},\qquad
a=z^2/\xi,\qquad Q(c)=\sqrt{1+c^2}.
$$
于是 $a\le\beta z/D=o(1)$，且 $ag\le\beta z$。在首次选定的宽度 $r_1$，返回 $Q(a)H_X(r_1)e/M_X(r_1)$ 的两个平面投影，其中 $e$ 是最弱单位方向，$f\perp e$ 为单位向量。第二宽度选定之前，这个回答已经固定。使用共享正交单位标架
$$
n_c=\frac{e-cf}{Q(c)},\qquad m_c=\frac{ce+f}{Q(c)}.
$$
互异节点确定后，令 $h=I_RH_X$、$\ell_0(r)=r-r_1$ 及 $q_c=ch+t_c\ell_0$。在任一节点，
$$
Y_c(r_j)=Q(c)H_X(r_j)e+
\frac{t_c\ell_0(r_j)}{Q(c)}(ce+f).
$$
$\ell_0$ 在目标处的绝对值有正下界，$h,\ell_0$ 的系数与导数一致有界。令
$$
t_0=-\frac{ah(-y_*)}{\ell_0(-y_*)},\qquad q_a=ah+t_0\ell_0.
$$
该多项式在单位权重目标处为零，由导数界知 $\mathcal L_X(q_a)=O(ag)$。

若 $L\le\xi/z$，在同一标架内比较 $q_a$ 与 $q_a+\eta z\ell_0$，其中 $\eta>0$ 为充分小的固定常数。两者都合法，首次均值精确相同，第二次均值差为 $O(\eta zL)\le O(\eta\xi)$。因此中点回答合法。在抵消目标处，两多项式的和与差的绝对值都为 $\asymp z$，给出模去共同符号后的分离。

若 $L>\xi/z\ge D/\beta$，当 $\beta$ 足够小时，宽度不等式给出 $W\gtrsim L$、$L\lesssim W$，并有 $aW\gtrsim z$。当 $aW\le B$ 时，在参数为 $\pm a$ 的两个标架中使用 $q_{\pm a}=\pm ah+\eta z\ell_0$。它们合法，精确给出已发出的首答，且多项式的和与差的加权范数均为 $\gtrsim z$。第二次均值差仅沿 $e$ 方向，大小为 $O(\eta azL)\lesssim\eta zB$。这也是 $O(\eta E)$，因为
$$
\frac{zB}E\le\beta s_\theta\frac BD=o(1).
$$
投影并除以 $M_X$ 后，各平面上的中点回答均合法。

当 $aW>B$ 时，令 $\varepsilon=\eta z/W$，取 $c=a,a+\varepsilon$ 及 $t_c=t_0Q(c)/Q(a)$。此时 $\varepsilon\lesssim\eta a$，又由 $ag\le\beta z\le\beta^2B$ 得 $W\gg g$。所以 $|h(-y_*)|\ge W-Cg\ge W/2$。利用 $|t_0|\lesssim aW$ 及 $|Q(a+\varepsilon)-Q(a)|\lesssim a\varepsilon$，多项式改变量的加权范数为 $O(W\varepsilon)$。在抵消目标处，改变量等于
$$
h(-y_*)\left[\varepsilon-a\left(\frac{Q(a+\varepsilon)}{Q(a)}-1\right)\right],
$$
充分大的 $X$ 下其绝对值至少为 $W\varepsilon/4$。两模型均合法，多项式的和与差的加权范数也都为 $\gtrsim z$。均值的 $f$ 分量精确相同，在任一查询处最弱方向分量之差为 $O(a\varepsilon)$，而
$$
a\varepsilon<\eta\frac{a^2z}B
=\eta\frac{z^5}{B\xi^2}\le\eta\beta^5E.
$$
已发出的首答对 $c=a$ 精确、对 $c=a+\varepsilon$ 合法。第二次查询的中点回答对两者都合法。所有模型均在全部宽度使用同一固定标架。重复查询时重用首答。提前停止时补一个互异但未读取的节点，只保留已经发出的回答。没有查询时，零偏移与最大偏移为 $d$ 的合法向量共享空记录。因此任意至多两次查询的确定性策略都有一个共同完整记录，迫使误差 $\gtrsim dz/B$。将此下界、截断立方根下界及直接噪声下界取最大值，便证明所述夹逼。

### 右侧带饱和时的实际中点比较

若 $B\le w^2D$，则 $B^2/w^2\le w\sqrt B\,D^{3/2}$。线性项开始主导之前，立方根项已经达到截断值。因此上界与截断立方根下界对每个夹角、每个半径均匹配，并与前面的低噪声结果衔接。

现在保留实际中点归一化 $X=(x_1+x_2)/2$。在左右端点带上，
$$
\tau=1-r_*\asymp\frac1{\log X}+g^2,\qquad
D=g+\tau,\qquad w_R=D,\qquad w_L=g.
$$
由于 $B/g=O(X^{-1/2})$ 且 $D\gtrsim1/\log X$，
$$
\frac B{D^3}\lesssim\frac{X^{-1/2}}{D^2}\longrightarrow0.
$$
因此右侧带的饱和半径量级为 $E_R=B^2/D^2$，对夹角一致。在此半径处，左侧带仍位于对夹角一致的立方根窗口内，因为
$$
\begin{aligned}
\frac{E_R}{gB^2}&=\frac1{gD^2}\to\infty,&
\frac{E_R}{B^2/g^2}&=(g/D)^2\le1,\\
\frac{E_R}B&=\frac B{D^2}\to0,&
\frac{E_R}{g\sqrt B\,D^{3/2}}
&=\frac{B^{3/2}}{gD^{7/2}}\lesssim\frac{X^{-3/4}}{D^3}\to0.
\end{aligned}
$$
故对同一个物理噪声 $\xi=s_\theta E_R$，
$$
\frac{\mathfrak R_{X,L}^{\mathrm{ad},2}(E_R)}
{\mathfrak R_{X,R}^{\mathrm{ad},2}(E_R)}
\asymp(g/D)^{2/3}
\asymp\min\{1,(g\log X)^{2/3}\},
$$
且对平面夹角一致。若 $g\log X\to0$，则两侧带都有 $D\sim4/\log X$ 及 $B/D^3\to0$。当夹角有正下界时，对每个 $E\ge wB^2$，其公式简化为
$$
Z(E,E)=\min\{B,\max((Bw^2E)^{1/3},E/D)\}.
$$
确实，当 $E\ge\sqrt B\,D^{5/2}$ 时，$E/D$ 和 $(BE^3)^{1/5}$ 都已至少为 $B$。因此中点归一化的实际 zeta 模型没有未饱和的五次根分支。

### 具有未饱和五次根区间的实际 zeta 目标

存在无穷多个实际目标对及已知尺度 $X$，使 $D=w=g$ 且 $g^3/B\to0$，即使固定合法半径 $d=1$ 也成立。Bui、Conrey 与 Young 的定理 1.1 证明，在按重数计数的全部正纵坐标零点中，临界线上的单零点比例下界为 $0.4058$。[Bui、Conrey 与 Young，*More than 41% of the zeros of the zeta function are on the critical line*，定理 1.1](https://arxiv.org/abs/1002.4127)

记 $N_+(T)$ 为通常的正纵坐标零点计数。由于 $N_+(T/8)/N_+(T)\to1/8<0.4058$，区间 $[T/8,T]$ 内含有 $\gg T\log T$ 个互异的临界线单零点纵坐标。它们相邻间距之和至多为 $T$，故有两个的间距为 $O(1/\log T)$。以 $x_1<x_2$ 表示其平方，令 $A=(x_1+x_2)/2$。当 $X$ 接近 $A$ 时，
$$
g=\frac{x_2-x_1}X=O\!\left(\frac1{\sqrt X\log X}\right).
$$
冻结的经典 RH 仅用于将完整零点谱识别为临界线实纵坐标，作用与本页开头相同。

固定这个目标对，使 $X$ 在 $[A/(1+8/\Lambda_A),A]$ 内变化，其中 $\Lambda_X=\log X-2\log(2\pi)$，$m_X=A/X$。这是改变已知物理尺度，因此 $g$ 也随之变化。两阶微分展开在该区间上一致成立，并给出
$$
\begin{aligned}
G_X(r)&=\left(r+m_X-\frac{g^2}{4(r+m_X)}\right)
\left[r^{-1/2}\left(1+\frac{\log r}{\Lambda_X}\right)
+O_{C^2}(X^{-1/2})\right],\\
G_X'(1)&=\frac{1-m_X}2+\frac{1+m_X}{\Lambda_X}
+O(g^2+X^{-1/2}).
\end{aligned}
$$
在 $X=A$ 处导数为 $(2+o(1))/\Lambda_A$，在另一端点为 $(-2+o(1))/\Lambda_A$。Stieltjes 积分及其宽度导数关于 $X>0$ 连续，因为其核在局部由可积的正预解式控制。介值定理给出某个 $X$ 满足 $G_X'(1)=0$。一致的局部严格凸性随后确定 $r_*=1$，故左右任一带均有 $\delta=\lambda=0$，从而 $D=w=g$。

每个平方目标因正负两个纵坐标而具有至少为二的质量，所以 $d=1$ 合法。由定义，
$$
\frac Bg=\frac{\min_i u_{x_i}}{XS(X)}
\sim\frac4{X\Lambda_X},\qquad
\frac{g^3}B\sim\frac{g^2X\Lambda_X}4
=O(1/\log X)\longrightarrow0.
$$
五次根区间从 $\sqrt B\,g^{5/2}$ 开始，在饱和半径 $B^{4/3}$ 结束。两者之比为
$$
\frac{\sqrt B\,g^{5/2}}{B^{4/3}}=(g^3/B)^{5/6}\longrightarrow0.
$$
当 $s_\theta$ 有正下界时，这给出实际的、渐近非空的未饱和五次根范围。这里通过调节 $X$ 使有限尺度极小点与端点重合。前面的中点比较固定 $X=A$，因而具有不同的位移。

### 否定夹角一致且仅依赖 $E$ 的公式：实际 zeta 各向异性反例

要否定的断言为
$$
\mathfrak R_X^{\mathrm{ad},2}(E)\asymp dZ(E,E)/B,\qquad 0<\theta\le\pi/2,
$$
即比较常数对全部正夹角一致。使用刚构造的实际目标对及极小点与端点重合的尺度，取 $d=1$、$D=w=g$，并令
$$
\rho=\frac{g^3}B\to0,\qquad a_X=\frac Bg\to0,\qquad
E=B^{4/3},\qquad
\eta=\max\{\rho^{1/12},a_X^{1/4},E^{1/4}\}\to0,\qquad
s_\theta=Bg\eta^{12},\qquad \xi=s_\theta E.
$$
充分大的 $X$ 下，这些式子经由 $\theta=\arccos(1-s_\theta^2)$ 确定合法正夹角。此时 $Z(E,E)=B$。下面却证明 $\mathfrak R_X^{\mathrm{ad},2}(E)\lesssim d\eta^{1/10}=o(d)$。

令 $e$ 为双平面算子的最弱奇异方向，$\Pi$ 为到 $e^\perp$ 的投影。另两个奇异值至少为一。因此从成对读数重建归一化向量 $Z_j=Y(r_j)/H_X(r_j)$ 时，$e$ 坐标的误差为 $O(E)$，两个强坐标 $\Pi Z_j$ 的误差为 $O(\xi)$。这些坐标误差界同时成立。每个合法拟合均满足
$$
q=ch+t\ell,\qquad |c|\le Ca_X,\qquad
Z_1=n+cm,\qquad Z_2-Z_1=tm,
$$
其中 $r_1=1$，$\ell=H_X(r_2)(r-1)/(r_2-1)$。以 $x$ 表示重建的首次最弱坐标。

先设 $|x|\le2\eta$。由于 $E\le\eta^4$，所有相容拟合均有 $|(Z_1)_e|\le C\eta$。比较平方范数，便将先导量误差从 $O(E)$ 改进为
$$
|A^2-c^2|\le C(\eta E+E^2+\xi)\le C\eta E=:\epsilon_0.
$$
$t$ 的绝对值比较仍具有 $O(E)$ 的误差。令
$$
z=B\eta^{1/10},\qquad s_b=E/z=B^{1/3}\eta^{-1/10},\qquad
v=s_b,\qquad T=C_0z/v=C_0B^{2/3}\eta^{1/5}.
$$
于是 $s_b/g=\rho^{-1/3}\eta^{-1/10}\to\infty$、$s_b\to0$，且 $W_{s_b}=O(v)$。又有 $T\gg B$、$T^2\gtrsim\epsilon_0$ 及
$$
z^5=B^5\eta^{1/2}\ge B^5\eta=BE^3\eta.
$$
将上界中的选择规则用于这里的 $s_b,T$ 及改进的先导误差 $\epsilon_0$。小先导量分支的直径为 $O(vT+E/s_b)=O(z)$。大先导量分支由符号强制规则给出直径
$$
O\left(E/s_b+v\epsilon_0/T+B\epsilon_0/T^2\right)=O(z).
$$
第一项等于 $z$，第二项由 $vT$ 控制，最后一项来自 $z^5\ge BE^3\eta$。这就证明 $|x|\le2\eta$ 时所需的界。

现在设 $|x|>2\eta$。充分大的 $X$ 下，每个相容标架都有 $|n_e|\ge\eta$，因为 $|c|\le Ca_X$、$a_X\le\eta^4$ 且 $E\le\eta^4$。又由 $n_e^2+m_e^2\le1$，有 $\beta=\|\Pi m\|\ge|n_e|\ge\eta$。对于 $t,t'$ 同号的两个拟合（允许为零），需要下面的改进比较。若 $L\gtrsim g$ 且合法性给出 $|t|/L,|t'|/L\le CB$，则
$$
\frac{|t-t'|}{L}
\le C B\left(\eta+\frac{a_X+E}{\eta^2}\right)
+\frac{C\xi}{g\eta^8}=O(B\eta).
$$
为验证它，对一个拟合写 $a=\Pi Z_1$、$b=\Pi(Z_2-Z_1)=t\Pi m$，另一个拟合的量加撇号。对应的 $a,b$ 相差 $O(\xi)$，首次最弱坐标相差 $O(E)$。令 $\tau_0=Bg\eta^2$。若 $|t|$ 或 $|t'|$ 至少一个不超过 $\tau_0$，比较 $\|b\|=|t|\beta$ 并使用 $\beta,\beta'\ge\eta$，得到 $|t|+|t'|\lesssim(\tau_0+\xi)/\eta$。除以 $L\gtrsim g$ 即得所示界。

否则，使用 $t,t'$ 的共同符号为单位向量 $v=\Pi m/\beta$ 和 $v'=\Pi m'/\beta'$ 定向，则 $\|v-v'\|\lesssim\xi/(\tau_0\eta)$。令 $a_\perp=a-(a\cdot v)v$。正交单位条件给出精确恒等式
$$
k=\sqrt{1-\|a_\perp\|^2}=\frac{|n_e|}{\beta}\ge\eta,\qquad
\beta=\frac{|(Z_1)_e-cm_e|}{k}.
$$
为证明第一式，写 $\Pi n=\alpha v+a_\perp$。由于 $a_\perp$ 垂直于 $\Pi m$，正交性给出 $\alpha\beta+n_em_e=0$，因而
$$
1=\|a_\perp\|^2+\alpha^2+n_e^2
=\|a_\perp\|^2+\frac{n_e^2}{\beta^2}.
$$
故 $|k-k'|\lesssim\xi/(\tau_0\eta^2)$，并有
$$
|\beta-\beta'|
\lesssim\frac{a_X+E}{\eta}+\frac{\xi}{\tau_0\eta^4}.
$$
再用 $\bigl||t|\beta-|t'|\beta'\bigr|\lesssim\xi$、$\beta\ge\eta$ 及 $|t'|/L\le CB$，得到 $|t-t'|/L\lesssim B(a_X+E)/\eta^2+\xi/(g\eta^7)+\xi/(g\eta)$，从而推出所需界。最后的 $O(B\eta)$ 使用 $a_X+E\le2\eta^4$ 及 $\xi=EBg\eta^{12}$。

使用通常的先导量，但取阈值
$$
T=C_0\sqrt E\,\rho^{-1/6},\qquad gT=C_0B\rho^{1/6},\qquad T\gg\sqrt E,\ B.
$$
若 $A\le T$，选择 $L\asymp g$、$W\asymp g$ 的调谐对，将每个拟合取向为 $t\ge0$。若 $A>T$，将每个拟合取向为 $c>0$，并从调谐距离向 $s_0$ 应用前面的符号强制选择。该选择给出 $L\gtrsim g$、$W\lesssim g+B/A$，以及每个拟合都满足 $t<0$。在两分支中，合法性及 $|c|\le Ca_X$ 给出
$$
|t|/L\lesssim B+|c|W\lesssim B.
$$
大先导量分支在这个不等式中还使用 $c\asymp A$。因此可以应用刚证明的改进绝对值比较。小先导量分支的加权直径为 $O(gT+B\eta)=O(B\eta)$，这里用到 $\rho^{1/6}\le\eta^2$。大先导量分支的直径为
$$
O\left(gE/T+BE/T^2+B\eta\right)
=O\left(B\rho^{1/2}+B\rho^{1/3}+B\eta\right)=O(B\eta).
$$
在任一情形下选择相容合法拟合，再应用留数映射。合并 $x$ 的两个范围，得到
$$
\mathfrak R_X^{\mathrm{ad},2}(B^{4/3})
\lesssim d\eta^{1/10}\longrightarrow0,\qquad
\frac dB Z(B^{4/3},B^{4/3})=d=1.
$$
这个实际 zeta 序列否定了所述对夹角一致、仅依赖 $E$ 的等价量级。夹角有正下界时的匹配规律和一般夹角下的夹逼仍然成立。在固定半径 $E=B^{4/3}$ 处，[夹角依赖定理](appendix-g-native-endpoint-angle-transition.md#ou-native-endpoint-angle-rate)在 $D=w=g$ 且 $a_X\lesssim\rho^{10/9}$ 时给出精确替代公式，其中 $\rho=g^3/B$、$a_X=B/g$。[带符号位移的全夹角全半径定理](appendix-g-native-endpoint-angle-transition.md#ou-native-signed-endpoint-all-noise)在本页有限尺度几何、$B/g=o(1)$、$0<\rho=w^3/B\le\rho_0$ 及 $a_w=B/w\le C_a\rho^2$ 下确定每个噪声半径的风险，覆盖两种位移方向且允许 $w/g$ 无界。$D=w=g$ 时化为[端点重合定理](appendix-g-native-endpoint-angle-transition.md#ou-native-aligned-endpoint-all-noise)。这些假设之外，尚未由已有匹配结果覆盖的一般夹角扇区仍然开放。下面的扇区定理给出平面近乎重合时的全半径立方根规律。

### 平面近乎重合时的全噪声恢复 {#ou-native-two-width-endpoint-small-angle}

保持 $D=w=g$，假设
$$g^3=o(B),\qquad B\le Cg^{7/3},\qquad s_\theta\le Cg^2,$$
其中 $d$ 为合法半径。则对所有 $E\ge0$，两次自适应查询的风险为
$$\mathfrak R_X^{\mathrm{ad},2}(E)\asymp \begin{cases} 0,&E=0,\\[2pt] d\sqrt{gE}/B,&0<E\le gB^2,\\[2pt] d\min\{1,(g^2E/B^2)^{1/3}\},&E\ge gB^2. \end{cases}$$
常数依赖固定带、固定谱及常数 $C$。所有误差都按恢复留数向量的一个共同符号理解。两段在 $E=gB^2$ 处相接，此时都等于 $dg$，立方根段在
$$E_c=\frac{B^2}{g^2},\qquad \frac{E_c}{B^{4/3}}=\left(\frac{B}{g^3}\right)^{2/3}$$
处达到上限 $d$。

**利用强坐标比较拟合。** 设 $e$ 为最弱奇异方向，沿用前文的分量误差界。每个拟合可写为 $V=n+cm=\alpha e+u$ 及 $\Delta=tm=xe+v$，其中 $u,v\perp e$。比较两个拟合时选取使 $t,t'$ 同号的取向，允许其中一个为零，并以 $\varepsilon\in\{-1,1\}$ 表示共同符号。由 $V\cdot\Delta=ct$，弱差分坐标满足
$$f(x)=\alpha x+u\cdot v-\varepsilon c\sqrt{x^2+\|v\|^2}=0.$$
平方根项关于 $x$ 是 $1$-Lipschitz 的。因此当 $|\alpha|>|c|$ 时，$|f(x)-f(x')|\ge (|\alpha|-|c|)|x-x'|$。把另一个拟合的 $x'$ 代入，残差为 $O((E+|c-c'|)|t'|+\xi)$，因为 $|x'|\le |t'|$、$|\alpha-\alpha'|=O(E)$，且强坐标差为 $O(\xi)$。若 $|\alpha|\ge 2|c|+c_0\rho$，其中 $\rho=B/g$，由两个差分向量的反三角不等式得
$$|t-t'|\lesssim \rho^{-1}\big((E+|c-c'|)|t'|+\xi\big).$$
在单位权重目标处，由合法性与 $|\ell_s(-y_*)|\asymp 1/L$ 得 $|t'|/L\lesssim B+|c'|W$。

当 $gB^2\le E<E_c$ 时，令 $z=(Bg^2E)^{1/3}$ 和 $S=E/z$。先查询宽度 $1$ 并重建首个向量，记其弱坐标为 $\widetilde\alpha$，平方范数给出的先导量仍记为 $A$。所有合法拟合都满足 $|c|\lesssim\rho$，且 $E/\rho\le\rho=o(1)$。因此，对充分大的固定 $M$，若 $|\widetilde\alpha|>M\rho$，上述根比较适用于每个拟合。否则所有相容拟合都满足 $|\alpha|\lesssim\rho$。

若 $|\widetilde\alpha|>M\rho$，取 $T=C_0z/g\ge C_0\max(B,\sqrt E)$。当 $A\le T$ 时，选择 $L\asymp W\asymp g$ 的匹配宽度对，取向使 $t,t'\ge0$，并用 $|c|+|c'|\lesssim T$。当 $A>T$ 时，从该匹配距离出发选择带符号的穿越宽度。将 $c,c'$ 取为正后，这一宽度给出 $L\gtrsim g$、$W\lesssim g+B/A$、$|c-c'|\lesssim E/A$ 及 $t,t'<0$。两种情形都有 $B+|c'|W=O(B)$，分别由 $gT\lesssim B$ 和 $A=O(\rho)$ 得到。根比较给出的加权直径分别为
$$O(gT+\xi/B)\quad\text{和}\quad O(gE/T+BE/T^2+\xi/B).$$
两者都是 $O(z)$。其中 $BE/T^2\lesssim z$ 来自 $z^3=Bg^2E$。由于 $S$ 随 $E$ 增大且在 $E_c$ 处达到 $B/g^2$，还有 $\xi/(Bz)\lesssim s_\theta/g^2$。

若 $|\widetilde\alpha|\le M\rho$，则 $c^2$ 的先导误差为 $R=O(\xi+\rho E+E^2)=O(\rho E)$，因为 $E\le\rho^2$ 且 $s_\theta\lesssim g^2=o(\rho)$。当 $S\le g$ 时，若 $A\le T$ 则选择匹配宽度对，若 $A>T$ 则选择带符号的穿越宽度。此时 $E/L\lesssim E/g\le z$，对 $t$ 使用通常的模长比较即可。直径的其余项在先导量较小时为 $O(gT)$，较大时为 $O(gE/T+BE/T^2)$。

当 $S>g$ 时，从距离 $S$ 出发，此处由宽度几何知 $W=O(S)$，并取 $T'=C_0z/S$。将 $E/z$ 和 $z^2/E$ 在 $E_c$ 处求值，得到 $S\le B/g^2=o(1)$ 和 $T'/B\ge C_0g^2/B\to\infty$。此外，
$$\frac{B\rho E^3}{z^5}\le\frac{B^3}{g^7}=O(1),$$
所以 $BR/(T')^2\lesssim z$。又因 $z\le B$，取充分大的固定 $C_0$ 可使 $R/(T')^2$ 足够小。若 $A\le T'$，就在距离 $S$ 处查询，取向使 $t,t'\ge0$，得到直径 $O(ST'+E/S)=O(z)$。若 $A>T'$，则从 $S$ 出发选取带符号的穿越宽度，使 $L\ge S$、$W\lesssim S+B/A$，且将 $c,c'$ 取为正后有 $t,t'<0$。改进的先导量给出 $|c-c'|\lesssim R/A$。通常的模长比较于是给出直径 $O(E/S+SR/T'+BR/(T')^2)=O(z)$。

选择相容的合法拟合，再应用因子为 $d/(2B)$ 的留数映射。前面的截断立方根下界在 $gB^2\le E\le E_c$ 上与上界匹配。当 $E\ge E_c$，零估计器给出上限，单调性给出饱和下界。精确恢复与低噪声定理给出其余两段。

最后验证这个扇区确实包含实际且固定半径的 zeta 对。令 $N_+(T)$ 计数正纵坐标。临界线单零点的正比例给出 $[T/8,T]$ 中有 $\gg T\log T$ 个这样的纵坐标。书中[附录 A](appendix-a-native-observer-prime-residues.md) 的 Montgomery 限制带推论给出
$$\sum_{\substack{0<\gamma,\gamma'\le T\\|\gamma-\gamma'|\le c/\log T}}m_\gamma m_{\gamma'}\ll T\log T.$$
将 $[T/8,T]$ 分成长度为 $c/(2\log T)$ 的区间，令 $n_j$ 为第 $j$ 个区间内所选单零点数。则
$$\sum_jn_j\gg T\log T,\qquad \sum_jn_j^2\ll T\log T.$$
柯西--施瓦茨不等式说明被占据区间数为 $\gg T\log T$。其中一个奇偶类仍有同阶的被占据区间，因此其代表点的间隔至少为 $c/(2\log T)$。这些代表点的总跨度至多为 $T$，所以相邻代表中有一对间隔为 $\asymp1/\log T$。对 $x_i=\gamma_i^2$，这给出 $g\asymp1/(\sqrt X\log X)$。

令 $A=(x_1+x_2)/2$，并令已知尺度 $X$ 在 $[A/(1+8/\Lambda_A),A]$ 中变化。上面已经证明的两阶端点展开为
$$G_X'(1)=\frac{1-m_X}{2}+\frac{1+m_X}{\Lambda_X}+O(g^2+X^{-1/2}),\qquad m_X=A/X,$$
且在两个端点符号相反。介值定理给出某个尺度满足 $G_X'(1)=0$。局部严格凸性于是给出 $D=w=g$。每个平方单零点含有正负两个纵坐标，因此 $d=1$ 合法。在这个调谐尺度上
$$\frac Bg\sim\frac4{X\Lambda_X},\qquad \frac{g^3}{B}\asymp(\log X)^{-1},\qquad B\asymp X^{-3/2}(\log X)^{-2}.$$
所以充分大的 $X$ 满足 $B\le Cg^{7/3}$，并且
$$\frac{E_c}{B^{4/3}}\asymp(\log X)^{2/3}.$$
在有界夹角的饱和半径 $E=B^{4/3}$，扇区定理给出匹配的小角风险
$$\mathfrak R_X^{\mathrm{ad},2}(B^{4/3})\asymp d\left(\frac{g^3}{B}\right)^{2/9} \asymp d(\log X)^{-2/9},$$
而小角上限要到 $E_c$ 才达到。这同时证明实际固定 $d$ 的可实现性和所要求的饱和半径分离。

## 自适应选择第二宽度的最大收益 {#ou-native-endpoint-optimal-adaptation-gain}

在确定性双目标端点模型中，设 $\mathfrak R_{\rm ad}(E)$ 为至多两次成对宽度查询的自适应风险，$\mathfrak R_{\rm fix}(E)$ 为最优预先选定宽度对的风险。若 $B^3\lesssim w^4D$，两者之比在 $E>0$ 上的下确界为 $(wD)^{1/3}$ 量级，对全部正夹角一致，并在 $E_f=B^2D/w$ 达到该量级。夹角有正下界时，整个端点模型中这个下确界为 $\max\{(wD)^{1/3},(BD)^{1/4}\}$ 的量级。两种实验使用相同的合法半径 $d$。

[最优固定设计](#ou-native-two-width-endpoint-optimum)中的权重与 $w/D$ 同阶。若 $\delta=0$，则 $w/D=1$。若 $\delta>0$，则 $w=g$，且 $g/(g+\delta)\asymp\min(1,g/\delta)$。因此固定设计的风险为 $(d/B)\min(B,\sqrt{wE/D})$ 的量级，其饱和尺度为 $E_f$。记 $C(E)=(Bw^2E)^{1/3}$、$E_-=wB^2$、$E_c=B^2/w^2$，则 $E_-/E_f=w^2/D\to0$ 且 $E_f/E_c=wD\to0$。

当 $0<E\le E_-$ 时，由[自适应低噪声结果](#ou-native-two-width-endpoint-low-noise)可得风险比为 $\sqrt D$ 的量级，且 $\sqrt D\ge(wD)^{1/3}$。当 $E_-\le E\le E_f$ 时，用[端点一般上下界](#ou-native-two-width-endpoint-all-noise)中的立方根下界除以固定设计的平方根表达式，得到
$$
\frac{C(E)}{\sqrt{wE/D}}=(wD)^{1/3}(E_f/E)^{1/6}.
$$
当 $E\ge E_f$ 时，截断立方根下界至少为它在 $E_f$ 的值，最优固定设计风险至多为 $d$。三段合起来给出对夹角一致的下界。在 $E_f$ 处，自适应上界中的立方根项为 $B(wD)^{1/3}$，角度项至多为 $E_f/D=B^2/w$。若 $B^3\lesssim w^4D$，后者至多为前者的常数倍。该处固定风险为 $d$ 的量级，因此得到匹配的风险比。

更一般地，在自适应风险具有匹配包络时，令 $F_s(E)=(BsE^3)^{1/5}$。夹角有正下界时，比较公式可取 $s=1$。[带符号位移的全夹角定理](appendix-g-native-endpoint-angle-transition.md#ou-native-signed-endpoint-all-noise)在 $\rho=w^3/B\le\rho_0$、$B^3\le C_a w^7$ 的条件下使用 $s=s_\theta$。匹配的高噪声包络由 $C(E)$ 与 $\min(E/D,F_s(E))$ 取最大值后截断给出。

在 $E_f$ 之前，这些自适应项均未截断，因为 $C(E_f)/B=(wD)^{1/3}\to0$，且 $E_f/(BD)=B/w\to0$。除以 $\sqrt{wE/D}$ 后，立方根项对应的比值按 $E^{-1/6}$ 下降，角度项对应的比值是 $E^{1/2}$ 与 $E^{1/10}$ 各乘正系数后取较小值，随 $E$ 上升。角度项首次达到立方根项时，$E/D$ 与 $F_s(E)$ 均已达到立方根项。令
$$
E_\times=\max\{\sqrt B\,wD^{3/2},\sqrt B\,w^{5/2}s^{-3/4}\},\qquad E_*=\min(E_f,E_\times).
$$
这里 $E_\times/E_-\ge(D/B)^{3/2}\to\infty$。结合低噪声比较及 $E_f$ 之后不减的自适应包络，风险比下确界为 $(wD)^{1/3}(E_f/E_*)^{1/6}$ 的量级。当 $s=1$ 时，$E_\times$ 中第一项较大或相等。由比较表达式可得，$E_\times<E_f$ 当且仅当 $B^3>w^4D$。代入可得该情形下风险比为 $(BD)^{1/4}$ 的量级，$E_\times\ge E_f$ 时则为 $(wD)^{1/3}$ 的量级。这两个尺度之比为 $(B^3/(w^4D))^{1/12}$，因此若要求立方根收益在一族参数中对所有正夹角一致成立，$B^3\lesssim w^4D$ 也是必要条件。
