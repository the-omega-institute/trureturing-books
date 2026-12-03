# 等时路线输运读数的新鲜调用数

`MODEL / ARGUED` [G.12 的平均读数](appendix-a-actual-normal-frame-dynamics.md#ou-body-holonomy-ternary-readout)已把实际等时路线的曲率分离传入 TFT 三次信道。这里求区分同一对路线所需的新鲜普通调用数。结论是 $\Theta(a_T^{-6}\eta^{-4})$，校准两备择参数后还能得到精确的渐近常数。证明使用实际信道的精确公共模拟，只需原有的平均分离条件 $e_T=o(a_T^3\eta^2)$。

## 连续自旋输运与两端登记 {#ou-body-holonomy-spin-timing}

`MODEL` 先给出一次完整前向复合的理想实现。沿用 G.12 的超静态时空、实际路线与 Pauli 取向：$\sigma_a=iU(e_a)$，其中 $e_a=i,j,k$，矩阵前的 $i$ 是复单位。因此 $\sigma(u)\sigma(v)=(u\cdot v)I_2+i\sigma(u\times v)$。在包含两路线及共同返回的强凸邻域选光滑有向正交标架 $E_a$；起始登记仍由腰部标架径向平行输运得到。对分段光滑路径 $\gamma(t)$ 定义

$$
\Omega_{ab}(t)=\langle E_a,\nabla_{\dot\gamma}E_b\rangle,
\qquad \Omega(t)r=\omega(t)\times r.
$$

`ARGUED` 向量平行输运满足 $\dot r+\Omega r=0$。其连续自旋提升 $V_\gamma(0)=I_2$ 满足局部协变方程

$$
\left(\frac d{dt}-\frac i2\sigma(\omega(t))\right)\psi=0,
\qquad \dot V_\gamma=\frac i2\sigma(\omega(t))V_\gamma.
$$

确实，$[i\sigma(\omega)/2,\sigma(r)]=-\sigma(\omega\times r)$，故 $V_\gamma\sigma(r)V_\gamma^\dagger$ 正好提升该向量方程。在每个接合处连续延续同一个 $V_\gamma$；速度可以跳变，但光滑标架的联络沿路径只有分段有界系数，没有脉冲自旋旋转。静止等待时系数为零。这里规定自旋接口遵循空间 Levi–Civita 输运；这不是从实际加速自旋装置推出的动力学定律。

把已登记的 $A,D$ 两端标架相对 $E$ 的分量矩阵记作 $R_A,R_D\in SO(3)$，并取提升 $Q_A,Q_D$，满足 $Q_x\sigma(r)Q_x^\dagger=\sigma(R_xr)$。若 $P_j^E$ 是路径 $j:A\to D$ 在 $E$ 中的向量输运，则两端登记后的向量和自旋输运分别为

$$
\widehat P_j=R_D^{\mathsf T}P_j^E R_A,
\qquad \widehat S_j=Q_D^\dagger V_jQ_A,
\qquad \widehat S_j\sigma(r)\widehat S_j^\dagger=\sigma(\widehat P_jr).
$$

同样登记共同直达路径 $0:A\to D$。沿路线 $j$ 去、沿路径 $0$ 返回，得到 $G_j=\widehat P_0^{-1}\widehat P_j$ 与 $S_j=\widehat S_0^\dagger\widehat S_j=Q_A^\dagger V_0^\dagger V_jQ_A$，正是 G.12 在共同起始切空间的约定。两端登记只是固定基的识别，不在 $D$ 额外施加自旋脉冲。一次前向 $S_j$ 包含去程和这一次共同返回；$V_0^\dagger$ 来自实际反向行程，不要求调用未知 $S_j^{-1}$。已登记右子系统留在 $A$，在左载体旅行期间按模型保持恒等演化。

## 精确逆中槽与统一原生门时隙 {#ou-body-holonomy-native-timing}

`ARGUED` [第 15 章的原生相位律](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#ou-zero-ternary-cubic-bias)已足以构造有限截止下的逆中槽。记六相位为 $\phi$，相应双侧标签律为 $\mu_{T,\phi}$，符号为 $s_p(\phi_p)=\operatorname{sgn}_+\cos(\gamma\log p+2\pi u_p+\phi_p)$。保持同一次抽样的零点及偏移，把全部六相位加 $\pi$。除概率为零的余弦零点外，六个符号逐一变号；而 $u_s=(1+s_1i+s_2j+s_3k)/2$ 满足 $u_{-s}=\bar u_s$。因此对每个允许的有限 $T$，在原生投影过程群上精确有

$$
\mu_{T,\phi+\pi\mathbf1}(g)=\mu_{T,\phi}(g^{-1})=\mu_{T,\phi}^{\vee}(g).
$$

这是精确概率律，不依赖 Landau 渐近式。可先抽出中槽 $Y$ 再私下合成其逆，也可用整体移相直接生成逆标签；两种方式都保持中槽与 $X,Z$ 独立。原先右相位 $\pi/2$ 在逆槽变为 $3\pi/2$，同样必须移相。

`MODEL / ARGUED` 统一时长还需要控制规定。对每个原生双侧标签 $(s,t)\in\{\pm1\}^3\times\{\pm1\}^3$，用 [D.6 的双侧 Choi 编码](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-twelve-native-rh-readout)，令 $n_s=s/\sqrt3$，并规定在同一静止时隙 $\delta_{\rm nat}>0$ 内施加常值 Hamilton 算子

$$
H_{s,t}=\frac{\hbar\pi}{3\delta_{\rm nat}}
\left(\sigma(n_s)\otimes I_2-I_2\otimes\overline{\sigma(n_t)}\right).
$$

两项对易，且 $U(u_s)=\exp[-i\pi\sigma(n_s)/3]$，故

$$
e^{-i\delta_{\rm nat}H_{s,t}/\hbar}
=U(u_s)\otimes\overline{U(u_t)}.
$$

它在编码态上恰好实现 $q\mapsto u_s q\bar u_t$。同一时隙也适用于每个原生 Hurwitz 对 $(a,b)$：把单位代表写作 $a=\cos\theta_a+n_a\sin\theta_a$、$b=\cos\theta_b+n_b\sin\theta_b$，其中 $n_a,n_b$ 是单位虚轴，中心代表的轴任取。使用 $H_{a,b}=\hbar[\theta_a\sigma(n_a)\otimes I_2-\theta_b I_2\otimes\overline{\sigma(n_b)}]/\delta_{\rm nat}$，其指数即为 $U(a)\otimes\overline{U(b)}$。代表的符号在过程信道中消失。逆标签用 $H_{-s,-t}=-H_{s,t}$，占用相同 $\delta_{\rm nat}$。由此 $Z,Y^{-1},X$ 每个操作均有与标签和路线无关的同一时长。该 Hamilton 控制、切换和静止存储是理想接口规定；这里的指数计算验证其模型内作用，没有建立实际硬件接口。

### 用素数选择闭路的重装方位 {#ou-body-holonomy-prime-frame}

`MODEL / ARGUED` 同一枚正零点既可给闭路定尺度，也可供卦门选址。这里把两个角色分开抽样。几何取[实际腰部的等时一次与两次正交路线](appendix-a-actual-normal-frame-dynamics.md#ou-body-intrinsic-equal-time)，每圈沿同一短直达线返回。控制器在每圈重新抽一枚零点，用它在素数二、三、五选择原生左旋转 $R_s$；在已登记的实际切标架中执行该旋转及其逆，使闭路信道受到共轭，并保留探针的相干性。各圈独立抽样，抽样记录与门签由控制器保留。判别者每圈只能访问重新抽样后的平均前向信道。令第一轴为腰部经向。沿用第 15 章的圆偏移模型，各素数的偏移彼此独立，也独立于零点，密度均为 $1+\cos(2\pi u)$，在三和五的分析相位上各独立随机加半周，使它们的符号条件公平。取 $\mu=E(2^{i\gamma})$，将二的分析相位调到使其符号均值为 $m=2|\mu|/\pi$。原生左旋转公式给出 $E R_s=m[e_1]_\times/2$。若 $\mu=0$，分析相位可任取。

两条完整闭路输运的主转角不同。这里选择卦门方位后，只有经向垂直平面内的旋转分量进入平均首项。令 $\eta$ 为腰部的路线尺度，$x$ 为一次正交的极限末腿长。两条路线的平均首项角幅度分别为 $m\eta^2 K_m M x/4$ 和 $m\eta^2 K_m M\sqrt{X^2+Y^2}/4$。在书中的两种纬向镜像下，系数相同。每圈平均信道与它的平均生成元所给酉信道相差 $O(\eta^4)$。当 $m/\eta^2\to\infty$ 时，对同一 Bell 对的一半连续调用足够多圈，使第二路累计角趋于 $\pi$，第一路仍有明显返回概率。若偏置更小，用逐圈 Bell 损失仍能读取原主角。在上述隐藏门签的接口中，固定可信度的最佳调用数为 $\Theta(1/(m\eta^2+\eta^4))$。每次平均调用与恒等信道在钻石范数下相差 $O(m\eta^2+\eta^4)$，逐次替换便给出下界。若提前公开逐圈门签，判别者可撤销每次共轭并相干累积裸输运，即使 $m=0$ 也只需 $O(\eta^{-2})$ 圈。在前 11 个正零点均匀抽样时，$m\simeq0.205568$。若按重数均匀抽取高度 $H$ 以内的正零点，第三章的冻结经典 RH 定理 [@thm-ou-ch03-imported-rh] 给出 $\rho=1/2+i\gamma$，故 $2^\rho=\sqrt2\,2^{i\gamma}$。结合附录 C.1 的尖截断 Landau 和与零点计数，得到 $m\asymp1/\log H$。[尖截断的 Landau 和](appendix-c.md#尖截断的陆道和)取几何零点高度 $\Gamma$ 及 $H=\Gamma^\alpha$，其中 $\alpha>0$ 固定，调用数便为 $\Theta(\Gamma^2\log\Gamma)$。[有限零点的符号偏置与相干读出](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7338405476)

也可让三个单符号全部公平，同时保留两素数的相关。取素数二的前两阶矩均为零的五站正权，二与三在每圈共用抽到的零点，各素数仍独立抽取圆偏移。对二、三施加同一枚公平的半周翻相，再用另一枚公平硬币翻转五的标志。两枚硬币彼此独立，也独立于零点和偏移。令 $Z_p=p^{i\gamma}$，二、三的分析方位可以分别设定。两符号的最大相关为 $\kappa=2(|E Z_2 Z_3|+|E Z_2\bar Z_3|)/\pi^2\simeq0.20667538$，因为两项的相位分别取决于两个分析角的和与差，可以同时对齐。若二、三独立抽站，则两项都因素数二的零均值而消失。

原生左旋转均值为 $\kappa(e_1e_2^\mathsf{T}+e_2e_1^\mathsf{T})/2$。令前两轴依次为已登记的经向和第一纬向。平均主转角的 $\eta^2$ 系数在一次正交的两种镜像下约为 $0.251774,0.251765$，在两次正交下约为 $0.120511$。连续走圈，使第二路累计平均角趋于 $\pi$，此时 $k\eta^2\simeq26.068951$。两种镜像下的 Bell 返回概率差在小尺度极限中均超过 $0.980$。这里需要每圈有相干的物理共轭、两素数共用零点，以及实际经纬与卦轴的相对登记。[五站配对、镜像分支与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7338236286)

仪器也可沿未知方向安装。装好后在三个素数对中等概率选一对，连续走一组闭路。组内固定素数对与安装方向，每圈沿用相同的独立偏移与翻相规则，共用的零点逐圈重抽。分别调节各对的两个分析相位，得到符号相关 $\kappa_{23},\kappa_{25},\kappa_{35}$ 约为 $0.206675,0.070990,0.176091$。记 $H_1,H_2$ 为两条路线几何旋转系数的模，$n$ 为旋转的单位轴在仪器内的坐标，取 $z=1.29$。对素数对 $a,b$，取最接近 $4z/(\kappa_{ab}H_1\eta^2)$ 的整圈数。若该平面遗漏第 $i$ 轴，路线 $j$ 的极限 Bell 非返回概率为 $\sin^2((zH_j/H_1)\sqrt{1-n_i^2})$。单位向量在三个坐标平面上的投影长度平方和为二。对 $0<d\le\pi/2$，函数 $s\mapsto\sin^2(d\sqrt s)$ 在单位区间上为凹，故一次正交的平均非返回概率至少为 $2\sin^2(z)/3$，两次正交至多为 $\sin^2(\sqrt{2/3}\,zH_2/H_1)$。即使两套安装各自任意，极限概率差仍超过 $0.36$。这里先安装、再随机选素数对；若允许按抽到的素数对改变安装，每次都能把旋转轴放在遗漏的方向。[三对素数、最坏方位与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7338817238) [高截断下的未知安装方位](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-waist-high-zero-unmounted)

## 一次完整前向复合的两种时间 {#ou-body-holonomy-full-forward-time}

`MODEL` 每次调用的三个零点及全部偏移、原生标签在计时前生成，控制器私有；各槽独立，几何路线选择独立于这些抽样。固定登记、相位和校准数据之后，从探针制备开始计时，到最终读出结束。规定制备和读出分别在 $A$ 静止进行，共同确定时长为 $t_{\rm p},t_{\rm r}\ge0$，与路线、标签及读出结果无关；零时长是允许的理想极限。制备后的顺序为：在 $A$ 施加 $Z$，左载体沿路线 $j$ 到 $D$ 再沿共同直达线回到 $A$，随后在 $A$ 施加 $Y^{-1},X$ 并读出。旅行中右子系统空闲；三个原生操作中两子系统均静止。

`ARGUED` 记共同去程长度为 $\ell(\eta)$，共同返回长度为 $\ell_0(\eta)$。去程以共同速率 $0<V<c$ 运行，返回以共同速率 $0<V_0<c$ 运行。理想瞬时转向和启停占零时间，并按上述连续输运规定不产生自旋脉冲。对两条路线 $j=1,2$，完整坐标时间及移动左载体积累的固有时间精确为

$$
\begin{aligned}
t_{\rm full}^{(j)}&=t_{\rm p}+3\delta_{\rm nat}
+\frac{\ell(\eta)}V+\frac{\ell_0(\eta)}{V_0}+t_{\rm r},\\
\tau_{\rm full}^{(j)}&=t_{\rm p}+3\delta_{\rm nat}
+\frac{\ell(\eta)}V\sqrt{1-V^2/c^2}
+\frac{\ell_0(\eta)}{V_0}\sqrt{1-V_0^2/c^2}+t_{\rm r}.
\end{aligned}
$$

这由 $d\tau=dt\sqrt{1-|\dot\gamma|_{g_B}^2/c^2}$ 逐段积分得到；静止段有 $d\tau=dt$。共同返回只计一次，$S_j$ 不再另加一项调用时长。留在 $A$ 的右时钟积累 $t_{\rm full}^{(j)}$。若 $V_0=V$，两个行程项可合并为总长度 $\ell+\ell_0$ 对应的一项。因而共同长度、去返速率、三个固定原生时隙及共同制备和读出时长共同实现完整前向等时。

观察者仅得到复合信道及其规定的读出，不得到标签、抽样记录、控制场或路线轨迹。计时前的私有抽样和校准成本不含在上述时间中；若纳入它们，须另给共同日程。上述等式适用于同一设置的一次调用，也适用于相同预定调用数的重复块。后面的预算允许自适应停止；不同停止次数及策略自身处理时间不由此获得等时保证。

## 在实际测地回路上光滑停稳的陀螺实现 {#ou-body-holonomy-stopped-fermi-walker}

`MODEL / ARGUED` G.12 的实际回路本身可以承载无力矩的经典陀螺，且精确保留原空间输运。沿每条实际测地腿只作纵向加减速，在所有转向处光滑停稳；方向在共同静止端标架中比较。这里沿用超静态度量 $g=-c^2dt^2+g_B$，并规定引导力不对陀螺施加力矩。以下论证结合[共同停稳剖面](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-induced-geodesic-smooth-traversal)与[圆球圆角回路的静止向量计算](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-rounded-gyroscope-words)，但保持 G.12 的原测地腿、顶点和共同直达返回。

### 任意纵向速率下的精确输运

取一条单位速率空间测地线 $\gamma(s)$，切向为 $T$。令 $e_0=c^{-1}\partial_t$，$v=ds/dt\in[0,c)$，$\chi=\operatorname{artanh}(v/c)$，$\Gamma=\cosh\chi$，并以 $u$、$a=\nabla_u u$ 记四速度、四加速度。对任意沿空间腿平行的向量 $w=w_\perp+qT$，$q=\langle w,T\rangle$ 为常数。将它作无旋助推得到陀螺四向量

$$
u=c(\cosh\chi\,e_0+\sinh\chi\,T),\qquad
\mathcal S=w_\perp+q(\sinh\chi\,e_0+\cosh\chi\,T).
$$

$e_0,T,w_\perp$ 沿该时空腿平行，因此以点表示对固有时间求导，有

$$
\begin{aligned}
a&=c\dot\chi(\sinh\chi\,e_0+\cosh\chi\,T),\\
\nabla_u\mathcal S&=q\dot\chi\,u/c
=\frac{g(a,\mathcal S)}{c^2}u,\qquad g(u,\mathcal S)=0.
\end{aligned}
$$

这正是无力矩 Fermi–Walker 方程；采用 $g(u,u)=-c^2$ 的约定，参见 [Klein–Collas，第 2 节式 (1)](https://arxiv.org/html/0712.3838#S0.E1)。该线性输运方程的初值唯一性给出反向结论：任意初始静止向量的 Fermi–Walker 解，去除上述助推后，精确为空间 Levi–Civita 平行向量。这里没有恒速或低速近似，任意光滑亚光速纵向剖面均适用。

在每个腿端令 $v$ 及其全部时间导数为零。虽然空间多边形的切向改变，按时间参数化的空间路径仍为 $C^\infty$；助推在接合点为恒等，四加速度为零。故同一个 $\mathcal S$ 连续穿过停点，不需旋转脉冲，也不将来向切向人为对齐到去向切向。静止等待时 $a=0$，方向不变。逐腿应用初值唯一性，去程给出 $P_j$，沿共同直达线反向实际旅行给出 $P_0^{-1}$。整次往返的经典静止向量映射因而恰为 $G_j=P_0^{-1}P_j$。这也处理了 $D$ 处的掉头以及在 $A$ 的最终停稳；无需额外掉头旋转。

### 有限固有加速度与共同完整时间

固定速度上限 $0<V_*<c$ 和固有加速度上限 $0<A_*<\infty$，均独立于尺度 $\eta$。记完整空间长度 $L_\eta=\ell(\eta)+\ell_0(\eta)$。在共同去程弧长轴上取两路全部内顶点的并集，加入 $A,D$，再接上共同返回。这样得到至多 $m\le5$ 个正长度区间 $h_k$，满足 $\sum_k h_k=L_\eta$；同一弧长处即使另一条路线没有顶点，也一起停稳。无须假设不同停点之间有统一的相对间距。

在上述停稳构造中，具体取 $\rho(z)=C_\rho\exp[-1/(z(1-z))]$ 于 $0<z<1$，其余处为零，以 $C_\rho>0$ 归一化积分为一。令 $\sigma(z)=\int_0^z\rho(y)\,dy$、$K_1=\|\sigma'\|_\infty$、$K_2=\|\sigma''\|_\infty$ 及 $\Gamma_*=(1-V_*^2/c^2)^{-1/2}$。对长度 $h_k$ 的区间取共同持续时间

$$
d_k=\max\left\{\frac{K_1h_k}{V_*},
\sqrt{\frac{\Gamma_*^3K_2h_k}{A_*}}\right\},\qquad
s(t)=a_k+h_k\sigma\!\left(\frac{t-t_k}{d_k}\right).
$$

这里 $a_k,t_k$ 是该区间的起始累计弧长和时间。于是 $v\le K_1h_k/d_k\le V_*$，$|dv/dt|\le K_2h_k/d_k^2$。在超静态测地腿上，上述四加速度公式精确给出 $|a|_g=\Gamma^3|dv/dt|\le A_*$，在停点也成立。两个回路使用同一个 $s(t)$，故在每个坐标时刻速率相同，包含整次共同返回。若另插共同静止等待总长 $W\ge0$，定义

$$
\begin{aligned}
T_{\rm mov}&=\sum_kd_k,\qquad
\tau_{\rm mov}=\int_0^{T_{\rm mov}}\sqrt{1-v(t)^2/c^2}\,dt,\\
t_{\rm full}^{(j)}&=t_{\rm p}+3\delta_{\rm nat}+T_{\rm mov}+W+t_{\rm r},\\
\tau_{\rm full}^{(j)}&=t_{\rm p}+3\delta_{\rm nat}+\tau_{\rm mov}+W+t_{\rm r}.
\end{aligned}
$$

两式对 $j=1,2$ 精确相同，且 $T_{\rm mov}/\Gamma_*\le\tau_{\rm mov}\le T_{\rm mov}$。右子系统留在 $A$，其钟读 $t_{\rm full}^{(j)}$。这给出前面瞬时启停日程的光滑替代，保持原有三个正时长原生槽、私有预抽样和仅复合信道观测的合同。

移动时间的阶也可以双边确定。对任何满足这些上限、完整往返初末静止的日程，纵向速率满足 $|dv/dt|\le A_*$。由两端积分，$v(t)\le\min\{V_*,A_*t,A_*(T_{\rm mov}-t)\}$，故 $L_\eta\le A_*T_{\rm mov}^2/4$ 且 $L_\eta\le V_*T_{\rm mov}$。对刚构造的日程，用 $\max(a,b)\le a+b$ 与 Cauchy–Schwarz 得到

$$
\max\left\{\frac{L_\eta}{V_*},2\sqrt{\frac{L_\eta}{A_*}}\right\}
\le T_{\rm mov}
\le\frac{K_1L_\eta}{V_*}
+\sqrt{\frac{\Gamma_*^3K_2mL_\eta}{A_*}}.
$$

G.12 给出 $\ell(\eta)/\eta\to6/5$，强凸邻域中的共同返回有 $\ell_0(\eta)=O(\eta)$，因而 $L_\eta=\Theta(\eta)$。所以在充分小的正尺度、固定上述正上限及有限停点数下，该日程及最短可行移动时间的下确界均为 $\Theta(\sqrt\eta)$；没有声称最优常数或下确界的光滑达到性。有限加速度和端点静止排除了 $O(\eta)$ 的移动时间：若强行令 $T_{\rm mov}\le C\eta$，上式要求 $A_*\ge4L_\eta/(C^2\eta^2)=\Omega(\eta^{-1})$。取 $W=0$ 且固定制备、读出和门时隙时，完整调用趋于 $t_{\rm p}+3\delta_{\rm nat}+t_{\rm r}$，而不是零。

### 共同观测几何与量子接口的条件

两个载体在同一 $A$ 出发并静止重逢于同一事件，使用同一径向登记的空间标架；在 $D$ 也共同停稳。原顶点、实际测地线与正法向重叠保持不变，故 G.12 的去程法向钟 $-\log(N_A\cdot N_D)$ 及曲率分离原样适用。它是去程端点几何钟；沿返回作带符号积分会抵消，不能用它代替上述正的往返固有时间。对 G.12 的制备轴、分析轴 $v,w$，经典读数仍为 $\langle w,G_jv\rangle$，不读取控制器的路线记录。

若携带的是相干二维内部自旋空间，还须另行规定其在共同静止 Pauli 标架中的传播，除标量相位外，正是[连续空间自旋提升](#ou-body-holonomy-spin-timing)的局部方程；输运和静止存储不引入退相干、额外非标量旋转或与运动自由度的残留纠缠，右子系统保持恒等。此条件给出对任意输入及辅助系统的信道 $\operatorname{Ad}(S_j)\otimes\operatorname{id}_R$，其中 $S_j=\widehat S_0^\dagger\widehat S_j$；其整体符号和标量相位在该信道中消失。于是原 $Z,S_j,Y^{-1},X$ 构造、三阶总体读数和新鲜调用数论证精确复用，且每次仍只有一次前向 $S_j$。经典陀螺方向相等本身不推出这一相干量子接口，也不校准路径叠加实验的相对标量相位。这里建立的是实际停稳测地回路的经典精确实现及所述接口下的条件性复用；圆球圆角回路的结果仍针对其自己的曲线和速度处方，实际量子比特装置仍需独立动力学依据。

## 等钟、等回返的路径次序 {#ou-body-holonomy-path-order}

`ARGUED / MODEL` 正则腰球上的两个实际闭路可以拼出终点、完整时钟剖面和带符号 $\operatorname{Spin}(3)$ 回返都相同的路径。在固定空间一形式的迭代积分中，$AB$ 与 $BA$ 最早在二阶分开，$ABBA$ 与 $BAAB$ 最早在三阶分开。

### 实际几何、共同日程与带符号回返

采用[腰部全测地面及平行子午方向](appendix-a-arc-body-transport.md#ou-actual-off-waist-controls)的正则度量

$$
g_B=du^2+f(u)^2g_{S^2},\quad |u|<\frac{\pi}{4\sqrt2},\qquad
f(u)=\frac{\sqrt2\cos(\sqrt2u)-1}{2}>0,\qquad
r=f(0)=\frac{\sqrt2-1}{2}.
$$

反射 $u\mapsto-u$ 使腰球 $u=0$ 全测地，且 $f'(0)=0$ 使 $e_0=\partial_u$ 沿腰球平行。在方向球取正交单位向量 $v_0,v_1,v_2$，固定 $0<\epsilon<\pi/4$。以 $P=(0,v_0)$ 为共同注册基点，令 $A$ 依次沿腰球短测地线经过

$$
v_0,\quad q=\cos\epsilon\,v_0+\sin\epsilon\,v_1,
\quad z=\cos\epsilon\,v_0+\sin\epsilon\,v_2,\quad v_0.
$$

令 $Jv_0=v_0,Jv_1=-v_1,Jv_2=-v_2$，取 $B=JA$，方向与腿序由 $J$ 推送。字母表示实际体路径，按时间从左到右读。两三角形除 $P$ 外互不相交，均处于 $v_0\cdot v>0$ 的小凸球帽内。三腿的法向角依次为 $(\epsilon,b,\epsilon)$，其中 $b=\arccos(\cos^2\epsilon)<\pi/2$；实际腿长为 $h=(r\epsilon,rb,r\epsilon)$。它们是实际空间测地线，腰球上的单位外法向为 $N=(0,v)$。腰球的内在曲率为 $r^{-2}$。取其定向使 $A$ 的平行输运角为 $\Omega>0$，Gauss–Bonnet 给出 $\Omega=r^{-2}\operatorname{Area}(A)$。$J$ 保向并固定 $P$，故两回返都固定 $e_0$，并在同一个注册切平面旋转同一角 $\Omega$。

还须确定提升的符号。在同一正则坐标邻域选定适配子午方向的自旋标架，把两回路随 $\epsilon\downarrow0$ 连续缩到常值路径，并从 $+1$ 提升。在腰球上联络保持平行的 $e_0$，所以提升位于同一轴的 $\operatorname{Spin}(2)$ 子群。两条提升投影相同，且连续从同一 $+1$ 出发，因而精确有

$$
G_A=G_B=G_0,\qquad S_A=S_B=S_0,
\qquad G_W=G_0^m,\quad S_W=S_0^m\quad(|W|=m).
\tag{PO1}
$$

各字的回返映射统一写在 $P$ 的同一个参考标架中。

`MODEL / ARGUED` 对每个字母的三腿复用光滑停稳日程。第 $k$ 腿以 $s_k(t)=h_k\sigma((t-t_k)/d_k)$ 行进，沿用其中的 $\sigma,K_1,K_2,V_*,A_*,\Gamma_*$，取

$$
d_k=\max\{K_1h_k/V_*,\sqrt{\Gamma_*^3K_2h_k/A_*}\},
\qquad D=\sum_{k=1}^3d_k.
$$

每个顶点与字母接头都平滑停稳，速度和各阶导数为零，故时间参数化的路径光滑，空间像分段正则。纵向加速满足原来的速度和固有加速度界。无力矩陀螺的静止端映射仍精确为 (PO1)。 [光滑停稳日程](#ou-body-holonomy-stopped-fermi-walker)在超静态模型 $-c^2dt^2+g_B$ 中，任意两个长度为 $m$ 的正字，在 $0\le t\le mD$ 的每个共同时间具有同一速率 $v(t)$，故其参考钟和移动钟的完整剖面分别为

$$
t_{\rm ref}(t)=t,\qquad
\tau(t)=\int_0^t\sqrt{1-v(a)^2/c^2}\,da.
\tag{PO2}
$$

法向钟也逐时刻匹配。依序列出全部腿，设当前腿为 $k$，已走法向角为 $\theta_k(t)$，完整腿角为 $\theta_j\in\{\epsilon,b\}$。每腿重置并累加的钟和固定基点势分别为

$$
C_{\rm leg}(t)=\sum_{j<k}-\log\cos\theta_j
-\log\cos\theta_k(t),\qquad
U_P(t)=-\log\bigl(N_P\cdot N_{\gamma_W(t)}\bigr).
\tag{PO3}
$$

$J$ 保留弧长、每腿起点的法向内积及 $N_P$，且两字在同一时间处于同一字母内位置，故 (PO3) 中两条剖面对任意同长字都相同。全部内积为正。每完成一个字母，$C_{\rm leg}$ 增加 $-4\log\cos\epsilon>0$，$U_P$ 回到零。

### 归一化顺序积分与四维记录器

在 $A$ 一条腿的内部取一个与 $B$ 不交的小管状邻域，选沿该腿正向坐标 $\xi$ 与非负光滑截断 $\chi$，使 $\int_A\chi\,d\xi>0$，并将 $\widetilde\alpha=\chi\,d\xi$ 零延拓到空间邻域。在 $B$ 的私有腿段同样取 $\widetilde\beta$。一次固定

$$
\alpha=\frac{\widetilde\alpha}{\int_A\widetilde\alpha},\qquad
\beta=\frac{\widetilde\beta}{\int_B\widetilde\beta},\qquad
\int_A(\alpha,\beta)=(1,0),\quad
\int_B(\alpha,\beta)=(0,1).
$$

各候选字共用这组无量纲标定。对固定光滑空间一形式 $\omega_1,\ldots,\omega_d$ 定义

$$
I_{i_1\cdots i_k}(\gamma)=
\int_{0<t_1<\cdots<t_k<T}
\omega_{i_1}(\dot\gamma(t_1))\cdots
\omega_{i_k}(\dot\gamma(t_k))\,dt_1\cdots dt_k,
\qquad I_\varnothing=1.
\tag{PO4}
$$

把这些系数按非交换字组成级数 $\mathcal S_\omega(\gamma)$，则分割积分单纯形得 Chen 拼接式 $\mathcal S(\gamma\delta)=\mathcal S(\gamma)\mathcal S(\delta)$。对已固定的 $(\alpha,\beta)$，记其形式字母为 $X,Y$。由于另一形式在整块上为零，单变量积分给出 $\mathcal S(A)=e^X,\mathcal S(B)=e^Y$，其中同字重复 $k$ 次的系数是 $1/k!$。于是 $I_{\alpha\beta}(AB)=1$、$I_{\alpha\beta}(BA)=0$，虽然这两路径的全部上述钟与完整回返相同。任意固定形式的一次积分只按加法累积，仍无法分辨 $AB/BA$。

$ABBA$ 与 $BAAB$ 对任意固定的空间一形式族都匹配第一、第二阶。对任意上述有限形式族，写两块级数为 $1+a+a_2+\cdots$ 与 $1+b+b_2+\cdots$，下标为齐次次数。$ABBA$ 与 $BAAB$ 的一次项同为 $2(a+b)$，二次项同为

$$
2(a_2+b_2)+a\otimes a+b\otimes b
+2(a\otimes b+b\otimes a).
\tag{PO5}
$$

这是对任意固定形式的恒等式，保留了块内二次积分。用所选局部形式，级数为 $e^Xe^{2Y}e^X$ 与 $e^Ye^{2X}e^Y$，故精确有

$$
I_{\alpha\beta\alpha}(ABBA)=2,\qquad
I_{\alpha\beta\alpha}(BAAB)=0.
\tag{PO6}
$$

`MODEL / ARGUED` 用 $E_{ij}$ 表示 $4\times4$ 矩阵单位，置 $M_\alpha=E_{12}+E_{34}$、$M_\beta=E_{23}$。数学记录器取 $H(0)=I_4$、右乘方程

$$
dH=H(M_\alpha\alpha+M_\beta\beta),\qquad
H_{14}(T)=I_{\alpha\beta\alpha}(\gamma).
$$

因所有四次矩阵积为零，且唯一非零的三次积为 $M_\alpha M_\beta M_\alpha=E_{14}$，这里没有高阶余项。两块输出分别为 $I_4+M_\alpha,I_4+M_\beta$。按时间从左到右相乘得到

$$
H_{ABBA}=\begin{pmatrix}1&2&2&2\\0&1&2&2\\0&0&1&2\\0&0&0&1\end{pmatrix},\qquad
H_{BAAB}=\begin{pmatrix}1&2&2&0\\0&1&2&2\\0&0&1&2\\0&0&0&1\end{pmatrix}.
\tag{PO7}
$$

记录器沿途取样 $\alpha,\beta$。如果允许在 $P$ 重设起点，循环移位两个字母就会交换 $ABBA$ 与 $BAAB$。式 (PO7) 固定起始事件、初值和空间注册。

### 无界字长下没有固定充分的截断阶

取正 Thue–Morse 字 $U_0=A,V_0=B$，递归 $U_{n+1}=U_nV_n,V_{n+1}=V_nU_n$。以 $[w]F$ 表示级数 $F$ 中字 $w$ 的系数，$[a,b]=ab-ba$ 表示交换子。对每个 $n\ge1$，两字长均为 $2^n$，任意固定有限空间形式族的全部迭代积分到次数 $n$ 都相同；对所选 $(\alpha,\beta)$，第一次分离恰在次数 $n+1$，且

$$
[X^nY]\bigl(\mathcal S(U_n)-\mathcal S(V_n)\bigr)
=(-1)^{n-1}2^{(n-1)(n-2)/2}\ne0.
\tag{PO8}
$$

给出保留块内积分的证明。记 $P_n=\mathcal S(U_n),Q_n=\mathcal S(V_n),D_n=P_n-Q_n$。拼接式给出

$$
D_{n+1}=P_nQ_n-Q_nP_n=D_nQ_n-Q_nD_n.
$$

$D_1$ 没有一次项，二次项为 $[a,b]$，若 $D_n$ 的最低次数至少为 $n+1$，则上式中的常数项抵消，其余乘积的次数至少为 $n+2$。这证明对任意固定形式族的共同低阶部分。对局部形式，$(Q_n)_1=2^{n-1}(X+Y)$。若 $d_n=(D_n)_{n+1}$，则

$$
d_1=[X,Y],\qquad d_{n+1}=2^{n-1}[d_n,X+Y].
$$

两字各含 $2^{n-1}$ 个 $A$，故纯 $X$ 系数相同。设 $c_n=[X^nY]d_n$，则右乘产生的纯 $X^{n+1}$ 项为零，左乘只贡献 $-2^{n-1}c_n$。从 $c_1=1$ 得 (PO8)，也证明此前各次相同而该次非零。因而对任意固定阶 $k$，取 $n\ge\max(1,k)$，便有实际不同的路径同时匹配端点、(PO1)–(PO3) 及全部至 $k$ 阶的固定形式积分。路径留在同一个球帽内。长度与历时都是单块值的 $2^n$ 倍。该障碍也适用于矩阵积超过 $k$ 次即为零的记录器。

### 等价范围、出处与 TFT 接口

换元表明保向重参数化保持 (PO4)，静止区间的贡献为零。给定指标序列 $i_1,\ldots,i_k$，可用联络 $\sum_{j=1}^k E_{j,j+1}\omega_{i_j}$ 的输运矩阵第 $(1,k+1)$ 项读取该积分。唯一有贡献的乘积依次使用 $k$ 个相邻矩阵单位。若光滑同伦的微分秩至多为一，拉回到同伦矩形的联络曲率为零。矩形上的平坦输运与常值端点轨迹使两条路径的该项相同。因而 (PO6) 和 (PO8) 的非零差也区分各自的固定端点薄同伦类。

Chen 拼接与有界变差路径的签名背景见 Hambly–Lyons，*Uniqueness for the signature of a path of bounded variation and the reduced path group*，*Annals of Mathematics* **171** (2010), 109–167，[DOI:10.4007/annals.2010.171.109](https://doi.org/10.4007/annals.2010.171.109)。相关的 $k$-二项 Thue–Morse 分离归于 Ochsenschläger，见 Lejeune–Leroy–Rigo，[arXiv:1812.07330，Lemma 30](https://arxiv.org/abs/1812.07330)，*JCTA* **176** (2020), 105284，[DOI:10.1016/j.jcta.2020.105284](https://doi.org/10.1016/j.jcta.2020.105284)。该引理计数散布子序列。式 (PO8) 还包含带阶乘分母的块内积分。

与[逐段等钟的地址 55 闭路](appendix-g-s-arc-common-native-readout.md#ou-actual-rational-loop-order-address)、[四顶点五边的最小非交换回返图](appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-theta-minimal-spin-carrier)相比，这里的回返矩阵本身已相同。[相干中心转移](appendix-a-actual-normal-frame-dynamics.md#ou-actual-central-transfer)保留投影标架遗漏的符号，本节连该符号也匹配。[有限 Stokes 的有向传递检验](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-right-bend-redshift-potential)读取一形式的闭路周期；(PO5) 进一步令任意固定一形式的一、二阶读数同时相同。

在后面的[精确旗标 TFT 恒等式 (FP3)](#ou-body-holonomy-finite-phase-parity)中，在原相干自旋接口下保持同一个算术基础律、校准、槽目标与注册基，等长字的共同 $G=G_0^m$ 给出相同的整个 $\Theta_G$，包括任意辅助系统上的作用。其 $R_G=[x]_\times[y]_\times^{\mathsf T}G[z]_\times/8$ 通过 $G$ 依赖路径。故即使[全局七个线性均值](#ou-body-holonomy-seven-linear-global)恢复完整带增益矩阵，也不能区分本节的两条历史；(PO7) 增加的是沿途记录。冻结经典临界线定理 [@thm-ou-ch03-imported-rh] 为算术律提供 $\operatorname{Re}\rho=1/2$。式 (PO1)–(PO8) 使用实际度量、腰球对称性和指定日程。 [共同 RH 算术问题](https://github.com/the-omega-institute/trureturing-books/issues/3967)

[三标记读数](#ou-body-holonomy-path-fed-parity)把这里的局部形式直接用于设置三个槽，将 (PO6) 转成仅公开总旗标的精确有限实验。[首个可见顺序阶与原生槽最优值](appendix-a-ordered-mark-native-optimum.md)给出 PO8 全族的完整标记律、中央秩最优设置与精确自适应风险。[固定标记与二维迹](appendix-a-ordered-mark-native-optimum.md#ou-ordered-free-cut-trace)进一步给出允许自由切点、反向和环境等距变换后的自由薄同伦分离，以及忘掉切点的标记律首次不同的次数。

### 用同一对钟测量输运定律 {#ou-body-holonomy-torsion-clocks}

`MODEL / ARGUED` 取[腰部实际测地路线](appendix-a-actual-normal-frame-dynamics.md#ou-body-intrinsic-equal-time)，令 $X=1,\;M=Y=1/10$。两路都沿同一条短路返回。记 $K_a,K_m$ 为腰部的纬向与经向截面曲率，$x\simeq0.212702$ 为一次正交路线末腿的极限长度系数。两只钟和路径给出的信息是否足以选定探针的输运？保留同一度量，让一只理想指针按 $\nabla^\tau_XY=\nabla_XY+\tau X\times Y$ 传递方向，其中 $\nabla$ 为 Levi–Civita 联络，$\tau$ 为常数。叉积算子斜自伴，且 $X\times X=0$，故所有带原参数的测地线和两路的钟时均相同。对腰部曲率算子，常数叉积项的交换子使两个截面曲率均减去 $u=\tau^2$。因此一次与两次正交的主转角首项相等，当且仅当 $A(K_a-u)^2=B(K_m-u)^2$，其中 $S=X^2+Y^2$，$A=(X^2-x^2)(x^2-Y^2)$，$B=M^2(S-x^2)$。两个正根为 $u\simeq17.56476149,42.31624477$。在每个根的两侧，首项转角平方差异号。输运连续，故对每个足够小的给定尺度及选定镜像，均可在每个根附近调节一个常数，使两个实际闭路的主转角精确相等。独立转动各自标架即可使两个旋转重合。若在根处固定常数，转角平方差的下一项系数正比于 $\tau(K_m-\tau^2)^2M^3XY/6$，在两根处均非零。随标定尺度趋零，精确配平须调节该常数。沿腰部纯纬向微小三角形测量单位面积转角，两个根的极限读数分别约为 $5.748947,19.002536$，而原来的 Levi–Civita 指针给 $23.313708$。这提供了一项可独立区分三种输运的测量。[挠率的两个根、有限尺度量词与独立曲率检验](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7339357289)

若两只指针在同一标架中比较，旋转轴也进入读数。允许上述探针的系数随点变化，写 $g=\nabla\tau(o)$，$L=\operatorname{diag}(K_a,K_m,K_m)$，$v=A_1-A_2$ 为两路极限有向面积之差。曲率额外多出梯度项，完整的首项差由 $(L-uI)v+g\times v$ 给出。沿 $v$ 与垂直于它分解，配平要求 $u=(v\cdot Lv)/\|v\|^2$ 与 $g=-v\times Lv/\|v\|^2+\lambda v$。因此可为一个选定镜像配平全部三个分量。对足够小的给定尺度，还可在正规坐标中微调系数的值及两个横向导数，使两路返回旋转精确相同。这三个参数对极限旋转差的微分可逆，缩放的小回路展开在紧参数球上一致，故小尺度精确旋转差仍有零点。换用另一镜像就能检验同一项输运定律。两种镜像所需的 $u$ 分别约为 $15.530092,21.436049$；任意保度量且共有上述带仿射参数测地线的固定光滑联络至少在一个镜像上留下模不小于 $0.30388$ 的首项系数。这项双镜像检验使用同一物理标架和实际旋转轴。[空间挠率、完整旋转与双镜像下界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7339459289)

## 固定路线对与调用数定理 {#ou-body-holonomy-call-theorem}

沿用 G.12 的实际一次、两次正交路线及共同直达返回，固定 $X=1$、$M=Y=1/10$。在每个尺度 $\eta$ 固定登记的两备择 $G_1,G_2$。选已知正交单位向量 $v,w$，使 $n=v\times w=L^{-1}d/\|L^{-1}d\|$。固定容许的 $\lambda>0$，在前向复合 $XY^{-1}(S_jZ)$ 中取 $y_0=v,z_0=w$，即左系数 $x=\lambda w$、$y=\lambda v$、$z=\lambda w$，中槽标签求逆前的右相位仍全为 $\pi/2$。这些相位对两备择相同。设

$$
c_T=\frac{\lambda^3a_T^3}{8},\qquad b_j=w\times G_j^{\mathsf T}w,\qquad
\Delta_T=c_T\|b_2-b_1\|,\qquad u=\frac{b_2-b_1}{\|b_2-b_1\|}.
$$

每次调用独立重抽三个槽内的零点及偏移，返回一个已构造复合的作用。隐藏路线 $j\in\{1,2\}$ 在所有调用间不变。每个复合按 $Z,S_j,Y^{-1},X$ 构造，含一次前向自旋调用；上述整体移相精确提供 $Y^{-1}$，观察者的接口仍是该复合信道。在登记基 $e_i$ 中，$(G_j^{\mathsf T}w)_i=\langle w,G_je_i\rangle$，故前向系数读数即可校准 $b_j$，无需逆输运调用。预算 $n$ 允许任意辅助系统、跨调用纠缠、自适应操作和至多 $n$ 次调用的停止规则。两备择参数的校准与隐藏路线身份的判别是两个实验，以下精确常数把校准视作已给数据，其成本在调用预算之外。

**定理（模型内书面推导）。** 当 $T\to\infty$、$\eta\downarrow0$ 且 $e_T=o(a_T^3\eta^2)$ 时，$\Delta_T=\Theta(a_T^3\eta^2)$。实际信道对有一个精确公共模拟，其独立隐藏符号的均值为 $\mp\Delta_T/(2s_T)$，其中 $s_T\to1$。它给出任意上述策略的有限样本成功率上界。

若校准了 $b_1,b_2$，令 $p_n$ 为最优等先验成功率，$\Phi_{\rm N}$ 为标准正态分布函数，则

$$
p_n\longrightarrow
\begin{cases}
1/2,&n\Delta_T^2\to0,\\
\Phi_{\rm N}(\sqrt\tau/2),&n\Delta_T^2\to\tau\in(0,\infty),\\
1,&n\Delta_T^2\to\infty.
\end{cases}
$$

固定 $0<\delta<1/2$ 时，等先验平均错误至多 $\delta$ 的最小预算满足

$$
n_{\min}(T,\eta,\delta)\sim
\frac{4[\Phi_{\rm N}^{-1}(1-\delta)]^2}{\Delta_T^2}.
$$

固定几何输入轴 $n$ 和输出分析轴 $v$ 已能达到同阶预算，无需校准 $u$。上述最优常数由输入轴 $u$ 及精确到 $o(\Delta_T)$ 的两均值中点达到。这里 $\Delta_T$ 是前向构造的间隙，不与第三槽共轭构造的范数间隙作数值等同。所有结论均采用上述理想登记输运与完整前向日程。预算计数独立重抽的复合普通调用，每个复合构造含一次前向自旋访问；它不计算完整物理耗时，也不比较直接路线或原始自旋观测的资源成本。

### 实际等时闭路的主转角 {#ou-body-holonomy-principal-angle}

`ARGUED` 将[实际一次与两次正交等时路线](appendix-a-actual-normal-frame-dynamics.md#ou-body-intrinsic-equal-time)沿共同的短直达测地线闭合。 实际截面曲率给出两路的输运差。腰部的经向平面曲率为 $K_m=\sqrt2/r_0$，纬向平面曲率为 $K_a=1/r_0^2$。经 Hodge 星，作用于有向面积的曲率算子化为作用于转轴向量的正自伴算子 $L$。令分析轴沿 $L^{-1}d$ 并归一化，其中 $d=(M,-X,Y)$ 是线性化端点方向。短测地多边形沿直达测地线返回后，其输运反对称部分的首项是 $\epsilon^2L$ 作用于极限多边形的有向面积向量。它由正规坐标中线性联络的积分及腰部曲率得出。故分析器首项把面积向量与 $d$ 收缩。一次接合三角形的收缩为零。两次折线的收缩幅度为 $XMY/2$，来自独立腿方向的混合积。一次接合的信号为 $o(\epsilon^2)$，两次接合的信号幅度为 $\epsilon^2XMY/(2\|L^{-1}d\|)+o(\epsilon^2)$。

令去程为 $P_j$、共用回程为 $R$。起、终点分别换标架 $H_A,H_D$ 时，去程变成 $H_DP_jH_A^{-1}$，回程变成 $H_ARH_D^{-1}$。因此复合 $RP_j$ 只被起点标架共轭，主转角和迹都保留。若只测开路去程而让两端标架独立且不受约束，任一去程旋转都能通过末端换架表示为给定旋转。

如果两套仪器可以分别旋转观测标架，还能从实际路线读出差异吗？仍将两路沿同一条短直达线闭合。记各自的主转角为 $\theta_1,\theta_2$。若允许独立转动标架，两次输运之间最小的相对转角恰为 $|\theta_1-\theta_2|$。三角不等式给出下界，把两根有向轴对齐即可取等。这个读数只需在同一条物理回程上闭合两次实验。

令 $S=X^2+Y^2$，上述一次接合的末腿在极限中为纬向 $q$，满足 $|q|=x$ 和 $d\cdot q=x^2$。其三角形的有向面积向量为 $d\times q/2$。两次接合的三条极限腿依次为 $(0,-X,0),(M,0,0),(0,0,Y)$，对按顺序选出的三对腿取叉积并求和，除以二，即得第二个面积向量。令 $\theta_j=c_j\epsilon^2+o(\epsilon^2)$。用上述曲率算子分别作用于两个面积向量并取范数，得到

$$
4c_1^2=K_a^2x^2(S-x^2)+K_m^2M^2x^2,\qquad 4c_2^2=K_a^2X^2Y^2+K_m^2M^2S.
$$

在所取的等长区间内，唯一的极限末腿长为 $x\simeq0.212702$。沿用 $X=1$、$M=Y=1/10$，可得 $c_1\simeq2.436433$ 和 $c_2\simeq1.215137$。即使两台仪器各自选择最佳观察方向，两路仍有 $1.221296\ldots\,\epsilon^2+o(\epsilon^2)$ 的主转角差。若理想自旋接口将闭路提升施加到 Bell 对的一半，回到初态的概率为 $(1+\operatorname{tr}G_j)/4$，其中 $G_j$ 是第 $j$ 条路线的闭路旋转。两次接合比一次接合的留存概率高 $1.114912\ldots\,\epsilon^4+o(\epsilon^4)$。也可在各自的本地标架内对三根正交指针分别测返回内积，求和得到同一个迹。[面积计算、主转角与概率系数](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7337408588)

### 物理标架能保持多少圈？ {#ou-body-holonomy-frame-memory}

若接口可直接相干地调用闭路自旋输运，观测标架能保持多久会改变调用数。以相同先验概率给出[实际的一次与两次正交等时路线](appendix-a-actual-normal-frame-dynamics.md#ou-body-intrinsic-equal-time)。在一轮内固定一个未知方位，将同一闭路连续作用于 Bell 对的一半 $k$ 次。用本地的 Bell 测量读出返回概率 $\cos^2(k\theta_j/2)$。取最接近 $\pi/(c_2\eta^2)$ 的整数 $k$，一次正交的返回率接近一，两次正交的返回率趋零，单次测读的极限判错率约为 $0.0000317$。任意自适应策略还须能处理两备择的轴彼此对齐，此时每次前向调用的信道距离至多为 $|\theta_1-\theta_2|/2$（半钻石范数），逐次替换给出相同的 $\eta^{-2}$ 调用阶数下界。

若每次调用都把接口的物理方位在完整四面体旋转群内均匀重抽，并隐藏所抽标签，一次 Bell 测量看见非单位误差的概率为 $p_j=\sin^2(\theta_j/2)$，三个非单位 Pauli 标签各占三分之一。即使向观察者提供所有误差标签也只能统计损失次数，新的 Bell 对逐次测量即可读到这些标签。因此任意 $n$ 次自适应策略的最优错误率由两个二项分布完全决定。当 $n\eta^4\to s$ 时，它们趋于均值为 $sc_j^2/4$ 的 Poisson 律；五个百分点的极限判错率对应 $s\simeq7.093519$。均匀抽取全部十二个方位需要有相应的物理共轭操作。原生 64 个地址的一拍左作用只覆盖八个三分之一转，三项误差标签的均分须另行检验。[标架保持时间与调用预算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7337846935)

若隐藏的物理标架连续保持 $B$ 次调用、随后独立重装，固定判错率所需的最少前向调用数为 $\Theta(\max\{\eta^{-2},1/(B\eta^4)\})$。这里每个新块的轴向量条件均值为零，块边界已知，并允许在最后一块中提前读出。对一包 $m$ 次相干走圈，新制备 Bell 对的非返回概率为 $\sin^2(m\theta_j/2)$。令 $m=\min(B,\lfloor\eta^{-2}\rfloor)$，两种伯努利律的 Bhattacharyya 系数为 $\cos(m|\theta_1-\theta_2|/2)$。重复整包就能达到此阶。反过来，对每个含 $k$ 次调用的自适应块，将转角从零连续增大。对隐藏轴平均后，一阶项为零。含任意辅助记忆的输出对转角的二阶导数迹范数至多为 $k^2$，因为每次调用的一、二阶导数钻石范数均至多为一。合计这个界和逐次替换的线性界，便得到相同阶数的下界。以 Cayley 重叠选尺度后，调用数为 $\max(\gamma^2,\gamma^4/B)$ 阶。[分块重装标架的证明与调用数计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7337802088)

### 同一个空间耦合能否配平两个镜像？ {#ou-body-holonomy-one-spatial-coupling}

`MODEL / ARGUED` 若实际腰部尺度持续改变，用同一件材料能让三条路线的钟时和完整返回旋转同时相等吗？取[实际腰部等钟族](appendix-a-actual-normal-frame-dynamics.md#ou-body-intrinsic-equal-time)中一次正交路线的两种镜像以及两次正交路线。令 $\eta$ 为腰部的几何尺度，探针按保度量联络 $\nabla_XY+\tau X\times Y$ 传递方向。沿每条测地腿，单位切向在 Levi–Civita 平行标架内恒定，因此额外输运恰是绕该切向旋转，角度等于标量耦合沿腿积分的负值。对两个一次正交镜像的四条腿，以及两次正交路线的中腿和末腿，共用六个控制。令各腿积分形如 $\eta^2|v_i|a_i(\eta)$，其中 $v_i$ 是极限腿向量。把两个相对旋转的对数除以 $\eta^2$ 后，在零尺度处关于六个控制的微分可逆。隐函数定理给出六个随尺度光滑变化的函数，使两项相对旋转精确为单位。

中腿从腰点径向出发，实际长度 $l(\eta)$ 在零处导数为正。要使该腿积分等于指定的 $s(\eta)$，就在其方向的窄锥中放置径向密度 $(s\circ l^{-1})'(r)$，再从相邻末腿的目标中扣掉这项径向场对它的贡献。其余五条腿各自在一处避开其他路线的角窗通过。在此窗内，观测半径和一个角坐标可以恢复路线尺度及沿腿位置。在窗内布置光滑密度，就能在每个尺度上给出尚需的沿腿积分。六处密度均为半径乘上一个随半径和方向光滑变化的函数，总和在腰点局部 Lipschitz，在腰点以外光滑。同一固定系数在每个充分小腰部尺度同时配平两个镜像，因而覆盖按每枚充分高的正纵坐标零点选取的尺度。若系数在腰点可微，则一项共同仿射近似已足以保留双镜像障碍。径向原函数和五个角窗指定的是探针耦合模型。[精确沿腿积分、角窗坐标与正则性分界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7340753345)

在给定尺度 $\eta$，要在同一标架中同时配平两个镜像，探针的耦合需要变化得有多快？取[实际腰部的等钟路线](appendix-a-actual-normal-frame-dynamics.md#ou-body-intrinsic-equal-time)，用保度量联络 $\nabla^\tau_XY=\nabla_XY+\tau X\times Y$。令 $E_\eta$ 为两个镜像的相对旋转角中较大者，$H_\eta$ 为标量场 $\tau$ 在腰点半径 $3\eta$ 的球内的协变 Hessian 范数上界。设场值和梯度有界。一项仿射近似至少在一个镜像上留下 $0.30388\eta^2+o(\eta^2)$ 的差。用仿射近似代替原场，沿任一路线场值改变至多 $9\eta^2H_\eta/2$。相对旋转的改变以两条路线上的角生成元差的积分为界，每条路线长至多 $2\eta$。故 $E_\eta+18\eta^3H_\eta\ge(0.30388-o(1))\eta^2$。

这一阶可以达到。在两个一次正交路线的四条腿以及两次正交路线的中腿和末腿上各选一段，布置六个互不干扰的光滑局部控制。支撑按 $\eta$ 缩小，振幅按 $\eta$ 缩小。两个相对旋转向量的六个首项分量形成六个振幅的可逆仿射函数。在其零点周围取球，实际缩放旋转在球上一致趋近该仿射函数。映射度给出有界振幅，使每个足够小的给定尺度上的两个镜像同时精确配平。这些场有 $H_\eta=O(1/\eta)$。若可按几何零点高度 $\gamma$ 分别制备材料，且场值与梯度的容许界足够大并保持固定，则所需 Hessian 的最小阶为 $\Theta(\gamma)$。[六处空间控制与分辨率下界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7341130746)

即使三条路线的返回旋转相同，两只额外的标定三角形仍保留一项有符号读数。在同一腰点，分别在纬向与经向切平面内制备微小直角三角形。各取有向正交轴 $p,q$，令 $n=p\times q$，记短测地三角形面积为 $A$。若返回旋转为 $G$，近单位对数向量为 $h$，测得的两投影半差为 $(q\cdot Gp-p\cdot Gq)/2=(n\cdot h)\sin(|h|)/|h|$。对任何在腰点连续的标量耦合，此读数与面积之比趋于 $K(P)-\tau(o)^2$。把耦合冻结为腰点处的值，其空间变化的首项是平面内切向量的线积分。沿已登记法线测量时只剩更高阶余项，对这些固定形状的三角形，余项除以面积趋零。两个归一读数之差因而为 $K_a-K_m=8+6\sqrt2$。每台仪器都需登记本平面的法线和手性。只测迹时读到的是转角的大小，可能包含更大的面内分量。[有向法线读数、连续性估计与输运数值复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7341328176)

若安装法线可偏转 $\delta$，多准才够？写 $[v]_\times=(G-G^T)/2$，将 $v=Nn+v_T$ 分解为真实法向与面内分量。仪器倾斜会把至多 $\sin\delta\,\|v_T\|$ 的面内信号混入读数。设 $w(\eta)$ 是三角形附近耦合偏离腰点值的上界。一阶扰动沿三边累积，故面内分量除以面积为 $O(\eta+w(\eta)/\eta)$。对每一固定连续材料，$\delta=O(\eta)$ 即足够。对有共同 Hölder 常数、指数 $0<\alpha<1$ 的材料，要保证归一读数收敛，锐条件是 $\delta=o(\eta^{1-\alpha})$。例如选局部面内坐标 $y$，耦合随 $(\max(y,0))^\alpha$ 增长，面内主项的量值为 $\eta^{1+\alpha}/(1+\alpha)$。若安装偏角恰与边界阶成比例，这项会留下有限偏差。对共同 Lipschitz 上界，偏角趋零就够。每台仪器的原始角度误差还须为 $o(\eta^2)$，相对面积误差须趋零。[法线安装容差与实验读数区间](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7342191346)

## 从实际几何得到秩一差值 {#ou-body-holonomy-call-scale}

**证明。** 实际 Riemann 法坐标中的联络系数为 $O(\eta)$，回路长度为 $O(\eta)$，沿回路积分给出 $G_j-I=O(\eta^2)$。由正交性，

$$
G_j+G_j^{\mathsf T}-2I=-(G_j-I)^{\mathsf T}(G_j-I)=O(\eta^4).
$$

因此 $\langle w,G_jv\rangle=A_{v,w}(G_j)+O(\eta^4)$。由 $(v\times w)\cdot(w\times G_j^{\mathsf T}w)=-v\cdot G_j^{\mathsf T}w$，G.12 的曲率展开给出已知常数 $k=XMY/(2\|L^{-1}d\|)>0$，并且

$$
\begin{aligned}
n\cdot(b_2-b_1)&=-\langle w,(G_2-G_1)v\rangle,\\
|n\cdot(b_2-b_1)|&=k\eta^2+o(\eta^2),\qquad
\|b_2-b_1\|=O(\eta^2).
\end{aligned}
$$

这同时给出范数的下界和 $\Delta_T$ 的阶。由 $[w]_\times[v]_\times^{\mathsf T}=-vw^{\mathsf T}$、$-w^{\mathsf T}G_j[w]_\times=b_j^{\mathsf T}$，有 $R_{G_j}=\lambda^3vb_j^{\mathsf T}/8$。记实际两量子比特平均信道为 $\Phi_j=\overline\Phi_{T,G_j}$，$\mathcal D_4=\mathcal D\otimes\mathcal D$。G.12 的一致公式化为

$$
\Phi_j=\mathcal D_4+c_T(\mathscr L_{v b_j^{\mathsf T}}\otimes\mathcal D)+\mathcal E_j,
\qquad
\sup_{A,\omega}\|(\mathcal E_j\otimes\operatorname{id}_A)(\omega)\|_1\le Ce_T.
$$

这里 $\mathscr L_R(I_2)=0$、$\mathscr L_R(\sigma(r))=\sigma(Rr)$，上确界遍历有限维辅助系统和输入态。故只需 $e_T=o(\Delta_T)$。

## 实际信道的精确公共模拟 {#ou-body-holonomy-call-simulator}

令 $\mathcal M=(\Phi_1+\Phi_2)/2$、$\mathcal B=(\Phi_2-\Phi_1)/\Delta_T$。对四维输入用归一化最大纠缠态定义 $J(\mathcal F)=(\mathcal F\otimes\operatorname{id})(|\Omega_4\rangle\langle\Omega_4|)$，其中 $|\Omega_4\rangle=\frac12\sum_{r=1}^4|r\rangle|r\rangle$，输出在前。于是 $J(\mathcal D_4)=I_{16}/16$。差值的主项在任意输入算子 $Z$ 上为

$$
(\mathscr L_{v u^{\mathsf T}}\otimes\mathcal D)(Z)
=\frac{\sigma(v)\otimes I_R}{4}
\operatorname{Tr}[(\sigma(u)\otimes I_R)Z].
$$

把最大纠缠态代入一致余项界，并用算子范数不超过迹范数，得到

$$
\begin{aligned}
J(\mathcal B)&=\frac{(\sigma(v)\otimes I_R)\otimes(\sigma(u)\otimes I_R)^{\mathsf T}}{16}
+O(e_T/\Delta_T),\\
\|J(\mathcal B)\|_{\rm op}&=1/16+o(1),\qquad
J(\mathcal M)=I_{16}/16+o(1).
\end{aligned}
$$

第一个矩阵的张量因子均为自伴酉矩阵。对充分小的尺度，定义

$$
s_T=\min\left(1,\frac{\lambda_{\min}(J(\mathcal M))}{\|J(\mathcal B)\|_{\rm op}}\right)>0,
\qquad \mathcal Q_\pm=\mathcal M\pm s_T\mathcal B.
$$

因此 $s_T\to1$，且 $J(\mathcal Q_\pm)\ge0$。$\mathcal M$ 保迹，$\mathcal B$ 的输出迹恒为零，故 $\mathcal Q_\pm$ 都是完全正保迹信道。令 $q_T=\Delta_T/(2s_T)<1$，$h_1=-1$、$h_2=1$，有精确恒等式

$$
\Phi_j=\frac{1+h_jq_T}{2}\mathcal Q_+
+\frac{1-h_jq_T}{2}\mathcal Q_-.
$$

在任意策略中逐次代入此模拟。给定 $n$ 个独立符号，所有后续量子操作、测量记录和最终态都由同一个与 $j$ 无关的信道产生。停止规则可补入未使用的符号。由迹距离收缩和二元判别公式，

$$
p_n\le\frac12\left[1+\operatorname{TV}\left(\operatorname{Bin}\left(n,\frac{1-q_T}{2}\right),
\operatorname{Bin}\left(n,\frac{1+q_T}{2}\right)\right)\right].
$$

序列给定正号数后的条件分布在两备择下都均匀，故可写成二项分布。此式对每个满足上述正性条件的有限 $(T,\eta,n)$ 精确成立，对任意 $n$ 都无需 $ne_T\to0$。其有限样本结论是上界，从一次实际调用恢复模拟符号需要额外的可提取性。公共模拟和自适应数据处理采用 [Wilde、Berta、Hirche 与 Kaur，§VII.2，式 (239)–(249) 及图 4](https://arxiv.org/html/1808.01498#S7.SS2)的环境参数化信道方法。

## 校准读出与正态极限 {#ou-body-holonomy-call-power}

每次在左边输入 $(I_2+\sigma(u))/2$，右边输入任意固定态，再测量 $\sigma(v)\otimes I_R$。实际独立符号的均值为

$$
m_j=c_T b_j\cdot u+O(e_T)\to0,\qquad
m_2-m_1=\Delta_T+O(e_T)=\Delta_T(1+o(1)).
$$

因此对两个参数 $(1+m_j)/2$ 的二项分布，最优计数检验给出 $p_n$ 的下界。校准的 $b_j$ 预测中点 $c_T(b_1+b_2)\cdot u/2$，误差为 $O(e_T)=o(\Delta_T)$。以该中点为样本均值阈值即可达到以下极限。

为同时处理上、下界，考虑符号均值为 $m\pm d/2$ 的一般一对分布，其中 $m\to0$、$d\to0$、$d>0$。单个符号 $b\in\{-1,1\}$ 的对数似然比为

$$
\log\frac{1+(m+d/2)b}{1+(m-d/2)b}
=\frac{d(b-m)}{1-m^2}+O(d^3).
$$

余项在 $|m|\le1/2$、充分小的 $d$ 上一致。若 $nd^2\to\tau\in(0,\infty)$，则 $nd^3\to0$。独立有界符号的中心极限定理使总对数似然比分别趋于 $N(-\tau/2,\tau)$ 和 $N(\tau/2,\tau)$。阈值零的两个条件错误都趋于 $1-\Phi_{\rm N}(\sqrt\tau/2)$。该论证也给出中点阈值的相同极限，$o(d)$ 的中点误差在标准化后趋于零。这是[第 15 章重复普通调用的 Bernoulli 证明](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#ou-zero-ternary-cubic-bias)在移动中点下的应用。

当 $nd^2\to0$，单次分布的 $\chi^2$ 散度为 $d^2/[1-(m-d/2)^2]$，乘积分布的散度为 $(1+\chi^2)^n-1\to0$，故最优成功率趋于 $1/2$，包括有界 $n$。模拟符号的均值差为 $2q_T=\Delta_T/s_T\sim\Delta_T$，实际读出均值差也为 $\Delta_T(1+o(1))$。两个二项界遂给出零及有限正 $n\Delta_T^2$ 极限。

当 $n\Delta_T^2\to\infty$，对任意固定 $A>0$，只用前 $\lfloor A/\Delta_T^2\rfloor$ 次实际读出，成功率趋于 $\Phi_{\rm N}(\sqrt A/2)$。令 $A\to\infty$ 得到成功率趋于一。最后取 $C_\delta=4[\Phi_{\rm N}^{-1}(1-\delta)]^2$，在 $\lfloor(C_\delta\pm\varepsilon)/\Delta_T^2\rfloor$ 两预算处应用有限正极限，其中 $0<\varepsilon<C_\delta$。较小预算不能达到目标，较大预算的固定读出能够达到。由最优成功率随预算单调及 $\varepsilon\downarrow0$，得到所述最小预算。

对 $\delta\ge1/2$，零次调用足够。对 $\delta=0$，在上述有限尺度模拟成立且 $q_T<1$ 时，每个有限符号序列在两备择下都有正概率，其总变差严格小于一，故任何有限预算都不足。正态曲线及常数描述联合渐近极限，有限样本保证由两个二项界给出。

## 固定几何分析轴达到同阶预算 {#ou-body-holonomy-call-fixed-axis}

把输入轴改为已知 $n=v\times w$，仍测量 $v$。令 $g_T=c_Tk\eta^2=\Theta(\Delta_T)$。由已证的横向投影和一次接合的 $A_{v,w}(G_1)=o(\eta^2)$，实际均值满足

$$
\mu_1=-c_T\langle w,G_1v\rangle+O(e_T)=o(g_T),\qquad
|\mu_2|=g_T+o(g_T).
$$

若样本均值的绝对值大于 $g_T/2$，判为两次接合，否则判为一次接合。对充分小的尺度，$|\mu_1|\le g_T/4$ 且 $|\mu_2|\ge3g_T/4$。符号的 Hoeffding 界把每个条件错误控制在 $2\exp(-ng_T^2/32)$ 以内，故固定 $\delta>0$ 时 $O(\Delta_T^{-2})$ 次调用足够。公共模拟给出任意策略的 $\Omega(\Delta_T^{-2})$ 下界。此检验仅用已知几何幅度，无需两均值中点或 $u$ 的校准。

这里的增量是对 G.12 的实际等时信道构造 Choi 正的精确公共模拟，进而在平均分离条件下得到自适应下界。环境参数化模拟、Bernoulli 正态极限与第 15 章的预算夹逼提供已有方法。结合零点计数 $a_T\asymp1/\log T$，本读数的调用阶为 $(\log T)^6\eta^{-4}$。上述理想日程给出每个复合的时长；调用数定理不为校准、私有标签生成或自适应处理赋予物理成本。

## 一个总相位旗标给出有限高度的精确三次读数 {#ou-body-holonomy-finite-phase-parity}

**MODEL / ARGUED** 给同一次前向实验增加一个公开的总奇偶符号，就能在固定可行截高 $T$ 下精确选出三次项，去掉加性的 Landau 读出余项。控制器仍私下保存零点、偏移、原生标签、相位开关和各槽符号。下面规定这个独立的观察接口，并证明它的校准域、算子恒等式与新鲜调用下界；前面固定相位、无旗标的接口和预算条件保持原义。

**有限校准与有界随机符号。** 沿用 $N(T)>0$、$a_T$ 和六素数次序。每槽先按 G.12 抽取一个零点及六个独立偏移，三槽的全部基础抽样相互独立。取基础左相位为 $0$、右相位为 $\pi/2$，记基础六符号为 $b_p$。有限目录给出精确左边际

$$
m_p(T)=\mathbb E_T b_p
=\frac{2}{\pi N(T)}\sum_{0<\gamma\le T}
\cos(\gamma\log p),\qquad p\in\mathcal P_L,
$$

其中和按解析重数计数。再独立抽取六个公平开关 $\varepsilon_p\in\{\pm1\}$，在 $\varepsilon_p=-1$ 时把该相位加 $\pi$。实际门符号为 $s_p=\varepsilon_pb_p$，余弦零点仍为零概率事件。对目标左向量 $c$，取

$$
\theta_p=\frac{a_Tc_p}{m_p(T)},\qquad
h_c(\varepsilon)=\sum_{p\in\mathcal P_L}\theta_p\varepsilon_p,
\qquad
\Pr(F_\tau=f\mid\text{全部基础抽样},\varepsilon)
=\frac{1+fh_c(\varepsilon)}2 .
$$

用独立于全部基础抽样及开关的私有均匀随机数实现最后一次抽签；不同槽的随机数相互独立。此处 $F_\tau$ 是槽 $\tau$ 的私有符号。这个线性选择规则可实现的充要条件是

$$
c_p=0\ \text{若 }m_p(T)=0,\qquad
\sum_{p:m_p(T)\ne0}\frac{a_T|c_p|}{|m_p(T)|}\le1.
\tag{FP1}
$$

零坐标处规定 $\theta_p=0$，不作除法。确实，$\max_\varepsilon|h_c(\varepsilon)|=\sum_p|\theta_p|$，所以 (FP1) 恰好使每个条件概率落在 $[0,1]$，也包括等号边界。全零目标可取独立公平符号。这个加权 $\ell^1$ 域是上述选择规则的精确校准域；G.12 的坐标盒约束本身不保证 (FP1)。

**一个或多个单坐标字符的精确选择。** 对六坐标子集 $A$，开关的 Walsh 正交性给出

$$
\mathbb E_\varepsilon\!\left[
h_c(\varepsilon)\prod_{p\in A}\varepsilon_p\right]
=
\begin{cases}
\theta_p,&A=\{p\},\ p\in\mathcal P_L,\\
0,&\text{其余情形}.
\end{cases}
$$

也可直接固定全部基础抽样：给定 $s$ 后只有开关 $\varepsilon_p=s_pb_p$ 会产生它。因此积分私有随机数和基础抽样后，完整双侧标签与槽符号的联合律恰为

$$
\Pr(s,F_\tau=f)=2^{-7}\left(1+f a_T
\sum_{p\in\mathcal P_L}c_ps_p\right).
\tag{FP2}
$$

这一步不要求同一槽内六个基础符号独立；它保留原来的共享零点。只选一个非零坐标或同时选多个坐标都成立。特别地 $F_\tau$ 公平，忽略它时六个门符号均匀。沿用双侧作用 $U(u_s)\otimes\overline{U(u_t)}$ 和 $\sigma_a=iU(e_a)$，其中 $s,t$ 是左右三符号，$\mathcal D(A)=\operatorname{Tr}(A)I_2/2$。均匀平均为 $\mathcal D_4=\mathcal D\otimes\mathcal D$，而符号加权平均为 $a_T\mathcal K_c\otimes\mathcal D$，其中 $\mathcal K_c(I_2)=0$，$\mathcal K_c(\sigma(r))=\sigma(c\times r)/2$。右侧共轭约定没有改变。

中槽先按目标 $y$ 生成 $(Y,F_Y)$，再把全部六个实际相位加 $\pi$，实现 $Y^{-1}$。因为 $u_{-s}=\bar u_s$，这是[精确逆中槽律](#ou-body-holonomy-native-timing)在同一次抽样上的实现。相对于逆标签 $s'=-s$，(FP2) 的线性项变成 $-f a_Ty\cdot s'_L$；$F_Y$ 仍按逆转前的开关定义。故其中槽加权平均是 $a_T\mathcal K_y^\dagger\otimes\mathcal D$，Bloch 块为 $[y]_\times^{\mathsf T}/2=-[y]_\times/2$，无需再给 $F_Y$ 变号。六相位中的右侧三个也必须逆转。

**只条件于总旗标的完整算子恒等式。** 三槽目标为 $x,y,z$，分别满足 (FP1)，执行次序仍为 $Z,S,Y^{-1},X$。仅公开
$F=F_XF_YF_Z$。三槽独立，无权平均的复合是 $\mathcal D_4$；以 $F$ 加权的平均是三个加权槽均值按同一次序的复合。用 $\mathcal C_S\mathcal D=\mathcal D$，得到对任意输入算子 $A$ 的精确旗标信道

$$
\begin{aligned}
\Theta_G(A)&=\frac12\sum_{f=\pm1}|f\rangle\langle f|\otimes
\left[\mathcal D_4(A)+f a_T^3
(\mathscr L_{R_G}\otimes\mathcal D)(A)\right],\\
R_G&=\frac{[x]_\times[y]_\times^{\mathsf T}G[z]_\times}{8},
\qquad \mathscr L_R(I_2)=0,\quad
\mathscr L_R(\sigma(r))=\sigma(Rr).
\end{aligned}
\tag{FP3}
$$

因为 $\mathbf1_{\{F=f\}}=(1+fF)/2$，每个块的迹是 $\operatorname{Tr}(A)/2$，所以 $F$ 对任意输入均公平，方括号就是条件于 $F=f$ 的信道。恒等式也可张量任意辅助系统。它没有加性余项，也没有对 $T$ 取极限；丢弃 $F$ 则精确只剩 $\mathcal D_4$。总符号与读数的相关性承载信号，个别槽符号和所有开关均不公开。

冻结经典 RH [@thm-ou-ch03-imported-rh] 提供实际零点的临界线输入；[固定频率 Landau 公式](appendix-c.md#尖截断的陆道和)随后给
$m_p(T)=a_T\ell_p+O(e_T)$。因此充分高截窗的三个左校准坐标均非零，且 $|m_p(T)|\asymp a_T\asymp1/\log T$。例如固定 $0<\lambda<\min_{p\in\mathcal P_L}|\ell_p|/\sqrt3$ 后，充分高的 $T$ 对每个单位方向 $q$ 都允许 $c=\lambda q$，因为 $\sum_p|q_p|\le\sqrt3$。在某个具体有限 $T$，仍须用 (FP1) 校准，不能用渐近主项替代 $m_p(T)$。非零性和尺度来自算术估计；(FP2)–(FP3) 的消去是有限概率代数。第 15 章的[共享三槽零点反例](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#ou-zero-ternary-cubic-bias)与[原生地址的 Walsh 压缩](appendix-a-native-frame-return-tests.md#ou-native-prime-walsh-compression)分别改变槽间依赖或记录地址字符；这里保留独立基础槽，新增的是控制相位后仅记录一个总符号的精确选择。

### 三个沿途标记驱动三槽读数 {#ou-body-holonomy-path-fed-parity}

`ARGUED / MODEL` 将 (PO6) 的三阶顺序积分接入 (FP3) 的槽系数，可在 $ABBA/BAAB$ 的等钟、等完整自旋回返对上精确读出其最早分离的固定空间形式阶数。这里采用共同校准的私有局部传感器和固定在 $P$ 的双比特自旋寄存器。沿途传感器保存三个按时间排序的标记，回返后依次设置 $Z,Y^{-1},X$，仅公开总旗标及最终量子输出。

**共同抽样与顺序矩。** 在 (PO4) 中选择互为 $J$ 镜像的 $\alpha,\beta$，沿各自路径均非负。对任一长度为 $m$ 的正字 $W$，令 $a_W(t)=\alpha(\dot\gamma_W(t))$、$b_W(t)=\beta(\dot\gamma_W(t))$。共同逐字日程使 $a_W+b_W$ 是与字无关的同一个函数，且积分为 $m$。独立抽取三个时刻，使用共同密度 $\rho(t)=(a_W(t)+b_W(t))/m$，再排序为 $t_1<t_2<t_3$。密度连续，重合事件概率为零。在 $a_W>0$ 处标 $A$，在 $b_W>0$ 处标 $B$。零密度点任意赋标。对排序后的标记 $L_1,L_2,L_3$，置 $r_1=\mathbf1_{L_1=A}$、$r_2=\mathbf1_{L_2=B}$、$r_3=\mathbf1_{L_3=A}$，则

$$
q_W=\mathbb E(r_1r_2r_3)
=\frac{6}{m^3}I_{\alpha\beta\alpha}(\gamma_W),
\qquad q_{ABBA}=\frac3{16},\quad q_{BAAB}=0.
\tag{PF1}
$$

排序密度为 $6\prod_i\rho(t_i)$。乘上三个标记指示函数后，其分子依次变为 $a_W(t_1)b_W(t_2)a_W(t_3)$，故 (PF1) 直接由 (PO4) 得出。$ABBA$ 中首尾两个 $A$ 各贡献 $1$，中间两个 $B$ 总共贡献 $2$，给出 (PO6) 的 $2$。同一传感器、归一化、时间密度与起点用于两条路径。

**条件槽与完整信道。** 固定左素数 $p$ 及其注册轴 $e$，记 $\mu=m_p(T)$，两条路径使用同一有限基础律与校准。在第 $i$ 个槽令

$$
\Pr(F_i=f\mid\varepsilon,L_1,L_2,L_3)
=\frac{1+f\operatorname{sgn}(\mu)r_i\varepsilon_p}{2},
\qquad \operatorname{sgn}(0)=0.
\tag{PF2}
$$

这就是 (FP1) 的单坐标目标 $c_i=|\mu|r_i e/a_T$。当 $\mu\ne0,r_i=1$ 时恰取可行域边界，条件概率为 $0$ 或 $1$。$r_i=0$ 或 $\mu=0$ 时用私有公平符号。零点、偏移、开关和辅助随机数在各槽独立抽取，并独立于路径、时刻和输入。给定三个标记后，各槽满足 (FP3) 的条件独立律。中槽先定义 $F_2$ 再逆转全部六相位。寄存器在路径运行期间保持恒等演化，回返后以共同正时长 $\delta_{\rm nat}$ 执行三个原生槽。

由 (FP2)，每槽符号加权 Bloch 块为 $|\mu|r_i[e]_\times/2$，中槽取其转置。因为 $[e]_\times[e]_\times^{\mathsf T}[e]_\times=[e]_\times$，条件于标记和总旗标 $F=F_1F_2F_3=f$ 的信道为

$$
\mathcal C_{r,f}(A)=\mathcal D_4(A)
+f\frac{|\mu|^3r_1r_2r_3}{8}
(\mathscr L_{[e]_\times}\otimes\mathcal D)(A).
\tag{PF3}
$$

先条件于标记使用槽独立性，再平均 (PF1)，便得到任意输入及辅助系统上的完整输出

$$
\begin{aligned}
\Upsilon_W(A)&=\frac12\sum_{f=\pm1}|f\rangle\langle f|\otimes
\left[\mathcal D_4(A)+f d_W
(\mathscr L_{[e]_\times}\otimes\mathcal D)(A)\right],\\
d_W&=\frac{|\mu|^3q_W}{8}
=\frac{3|\mu|^3}{4m^3}I_{\alpha\beta\alpha}(\gamma_W),\\
d_{ABBA}&=d=\frac{3|m_p(T)|^3}{128},\qquad d_{BAAB}=0.
\end{aligned}
\tag{PF4}
$$

总旗标对任意输入公平，丢弃它后得到 $\mathcal D_4$。三个时刻的联合律与路径无关，(PO1)–(PO3) 的回返与完整钟剖面也分别相同。(FP2) 还使给定标记的原生标签均匀。寄存器的总固有时和参考时均为 $t_{\rm p}+mD+3\delta_{\rm nat}+t_{\rm r}$，载体的固有时为 $t_{\rm p}+\int_0^{mD}\sqrt{1-v(t)^2/c^2}\,dt+3\delta_{\rm nat}+t_{\rm r}$。这些时间均独立于标记和原生标签。模型规定私有传感、缓存与设置在该共同日程内完成，观察者只取得总旗标和最终输出。共同固定调用数保留总时间相等。

**一个可精确提取的三值实验。** 取单位轴 $a,b$ 使 $e\times a=b$，令已知 $Q$ 的 Bloch 旋转为绕 $e$ 转 $\pi/2$。左寄存器在 $f=+1$ 时的条件信道是 $Q\circ\Psi_d$，其中 $\Psi_d$ 在 $(a,b,e)$ 上的 Bloch 矩阵为 $\operatorname{diag}(d,d,0)$。它是 Pauli 混合，$I,\sigma(e),\sigma(a),\sigma(b)$ 的概率依次为 $1/4+d/2,1/4-d/2,1/4,1/4$。$f=-1$ 时在输出额外共轭 $\sigma(e)$。因此按分布 (PF5) 抽取符号

$$
P_d(+)=\frac14+\frac d2,\qquad
P_d(-)=\frac14-\frac d2,\qquad P_d(0)=\frac12
$$

即可用与路径无关的处理精确模拟 (PF4)。$+$、$-$ 选择前两个 Pauli 操作，$0$ 时公平选择后两个，再产生公平旗标、作相应共轭并施加 $Q$ 与右侧退极化。这里 $0\le d\le3/(16\pi^3)<1/2$，因为 $|m_p(T)|\le2/\pi$，所有概率合法。反过来，每次制备左寄存器与辅助比特的 Bell 态，使用公开旗标撤销共轭和 $Q$，作 Bell 测量，并把 $\sigma(a),\sigma(b)$ 的两项合并为 $0$，便精确取得 (PF5)。右寄存器可制备为 $I_2/2$。这一制备和读出给出实际可访问的三值变量。

**任意有限调用数的最优风险。** 每次重新独立抽取三个时刻和全部算术随机量，保持未知路径固定。模拟器把至多 $n$ 次调用的任意辅助系统、纠缠、适应性操作与停止规则化成 $P_d^{\otimes n}$ 或 $P_0^{\otimes n}$ 的共同处理，停止后可填入未使用的样本。Bell 实验逐次取得全部三值样本，故数据处理界达到等号。最优等先验平均错误率恰为

$$
\begin{aligned}
R_n^*&=\frac{1-\operatorname{TV}(P_d^{\otimes n},P_0^{\otimes n})}{2}\\
&=\frac12\sum_{k_++k_-+k_0=n}
\frac{n!}{k_+!k_-!k_0!}\,4^{-(k_++k_-)}2^{-k_0}
\min\{1,(1+2d)^{k_+}(1-2d)^{k_-}\}.
\end{aligned}
\tag{PF6}
$$

特别地 $R_0^*=1/2$、$R_1^*=1/2-d/4$。将三值变量记为 $+1,-1,0$ 后，两种均值为 $d,0$。以 $d/2$ 为样本均值阈值，Hoeffding 给出 $R_n\le\exp(-nd^2/8)$。另一方面 $\chi^2(P_d\Vert P_0)=2d^2$，所以 $\operatorname{TV}\le\tfrac12\sqrt{(1+2d^2)^n-1}$。对固定 $0<\delta<1/2$，后一个界要求 $n\ge\log(1+4(1-2\delta)^2)/\log(1+2d^2)$，前一个界给出充分预算 $n\ge8\log(1/\delta)/d^2$。故 $d\downarrow0$ 时所需调用数恰为 $\Theta(d^{-2})$。$d=0$ 时每个预算的风险均为 $1/2$，$d>0$ 时任意有限预算的两种律仍有共同支撑，零错误需无限预算，$\delta\ge1/2$ 时零调用即足。

**有限算术起点与尺度。** [正零点证书](appendix-a-window-cutoffs-and-path-memory.md#ou-app-two-axis-weight-recovery)给出前两个简单零点并穷尽 $285$ 以下的正零点，故 $N(15)=1$。用[首个零点的区间](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate) $14.134725139<\gamma_1<14.134725145$，取 $p=2$，得到 $m_2(15)=(2/\pi)\cos(\gamma_1\log2)\approx-0.59292196$、$d\approx0.00488544$，均四舍五入至所示位数。冻结经典 RH [@thm-ou-ch03-imported-rh] 提供临界线输入，[固定频率 Landau 公式](appendix-c.md#尖截断的陆道和)与[零点计数及归一化](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#ou-zero-ternary-cubic-bias)给出 $m_p(T)=a_T\ell_p+O(e_T)$，其中 $\ell_p=-2\log p/(\pi\sqrt p)\ne0$、$e_T=o(a_T)$、$a_T\sim1/\log T$。固定 $p$ 和路径对时，$d\sim3|\ell_p|^3a_T^3/128$，固定目标错误率的调用阶数为 $(\log T)^6$。某坐标恰有 $m_p(T)=0$ 时，该坐标的信道就是基线。

这项推导把[路径顺序结果](https://github.com/the-omega-institute/trureturing-books/pull/5786)的显式顺序矩与[三槽旗标恒等式](https://github.com/the-omega-institute/trureturing-books/pull/5674)复合。[终端矩阵的七均值恢复](https://github.com/the-omega-institute/trureturing-books/pull/5756)读取共同终端旋转，这里的槽系数则由沿途标记提供。精确模拟与提取属于环境参数化信道方法，见 Wilde、Berta、Hirche 与 Kaur，*Amortized Channel Divergence for Asymptotic Quantum Channel Discrimination*，[第 VII.2 节，式 (239)–(249)](https://arxiv.org/html/1808.01498#S7.SS2)，[DOI 10.1007/s11005-020-01297-7](https://doi.org/10.1007/s11005-020-01297-7)。TFT 工作稿 [*Ordered Rotor Attention on Lifted Affine Triples*，第 3–4 节](https://github.com/the-omega-institute/ternion-field-transformer/blob/abf01150ec56e2dd57547e9f79a4cd697df868dc/paper/main.tex#L103)研究监督学习中的有序旋子更新。本节的量子寄存器、私有传感器、存储和共同日程属于明确的 `MODEL` 假设，(PF1)–(PF6) 给出这些假设下的数学结论。[共同研究问题](https://github.com/the-omega-institute/trureturing-books/issues/3967)

### 一个注册恒等参考校准全部九个矩阵元 {#ou-body-holonomy-single-reference}

**MODEL / ARGUED** 无须把三个精确单坐标均值交给控制器，也能读出注册旋转 $G$ 的全部矩阵元。每槽直接用一个左坐标的私有相位开关作槽符号；三槽始终选三个不同坐标，于是所有设置共用一个未知乘积。另作一次已知注册恒等作用的参考实验，便能在总体均值层面消去该乘积。下面给出有限样本误差，而不是把有限读数当作精确均值。

**不含未知参数的选择规则。** 令 $(p_1,p_2,p_3)=(2,3,5)$，$m_a=m_{p_a}(T)$，$e_1,e_2,e_3$ 是 G.12 的注册左坐标轴。沿用前述基础相位与抽样律。槽内选坐标 $a$ 后，直接置 $F_\tau=\varepsilon_{p_a}$，故

$$
\Pr(s,F_\tau=f)=2^{-7}(1+f m_a s_{p_a}).
$$

这是 (FP2) 的同一个开关积分：固定基础符号时 $F_\tau=s_{p_a}b_{p_a}$，平均后只留下 $m_a$。规则对 $m_a=0$ 也有定义。更一般地，已知 $|t|\le1$ 时取 $\Pr(F_\tau=f\mid\varepsilon)=(1+ft\varepsilon_{p_a})/2$，即得到系数 $tm_a$；这里取 $t=1$，条件概率在边界仍合法。控制器只需坐标、开关和这些有界概率。中槽仍在定义 $F_Y$ 后逆转全部六相位。所有基础抽样、开关、原生标签与槽符号保密，只公开 $F_XF_YF_Z$。

令 $X,Y,Z$ 分别选坐标 $a,b,c$，且三者互异。三槽独立，在 (FP3) 中直接代入三个加权槽均值，得到信号的 Bloch 块

$$
\kappa_T[e_a]_\times[e_b]_\times^{\mathsf T}G[e_c]_\times,
\qquad \kappa_T=\frac{m_1m_2m_3}{8}.
\tag{FR1}
$$

这里的单坐标向量由真实均值描述，但没有用于编程。三槽、参考组、全部探针设置及重复调用须采用同一基础零点分布、截高、偏移律和基础相位；槽间及调用间重新独立抽样。仅有相同截高并不足以保证这些分布相同。同槽六符号仍可共享零点。这个共同律假设使坐标在槽间的排列不改变乘积。

**九个有效设置和一个参考。** 要读 $G_{ad}=e_a^{\mathsf T}Ge_d$，选 $c\ne a,d$，再令 $b$ 为剩余坐标；$a=d$ 时任选 $c\ne a$。取 $r=e_d\times e_c$，制备左态 $(I_2+\sigma(r))/2$、右态 $I_2/2$，测量 $\sigma(-e_b)\otimes I_2$，其结果记为 $B\in\{\pm1\}$。下表给出一套完全固定的选择；槽栏按 $X,Y,Z$ 排列，实际执行顺序仍是 $Z,S,Y^{-1},X$。

| 矩阵元 | 槽坐标 $(a,b,c)$ | 左探针 $r$ | 分析轴 |
| :--- | :--- | :--- | :--- |
| $G_{11}$ | $(1,3,2)$ | $e_3$ | $-e_3$ |
| $G_{12}$ | $(1,2,3)$ | $e_1$ | $-e_2$ |
| $G_{13}$ | $(1,3,2)$ | $-e_1$ | $-e_3$ |
| $G_{21}$ | $(2,1,3)$ | $-e_2$ | $-e_1$ |
| $G_{22}$ | $(2,1,3)$ | $e_1$ | $-e_1$ |
| $G_{23}$ | $(2,3,1)$ | $e_2$ | $-e_3$ |
| $G_{31}$ | $(3,1,2)$ | $e_3$ | $-e_1$ |
| $G_{32}$ | $(3,2,1)$ | $-e_3$ | $-e_2$ |
| $G_{33}$ | $(3,2,1)$ | $e_2$ | $-e_2$ |

因为 $[e_a]_\times[e_b]_\times^{\mathsf T}=-e_be_a^{\mathsf T}$ 且 $e_c\times(e_d\times e_c)=e_d$，乘积读数的均值恰为

$$
\mu_{ad}(G)=\mathbb E(FB)=\kappa_TG_{ad}.
$$

增加的可信操作是：在相同注册坐标中，将 $S$ 换为已知恒等作用 $S_0=I$。它是原生 Hurwitz 对 $(1,1)$，在前面的[原生控制规定](#ou-body-holonomy-native-timing)中可由 $H_{1,1}=0$ 实现。用表中 $G_{11}$ 的设置作这一参考组，则 $\mu_0=\kappa_T$。所以同律的目标组与参考组给出

$$
G_{ad}=\frac{\mu_{ad}(G)}{\mu_0}\qquad(\mu_0\ne0).
\tag{FR2}
$$

同一个参考设置可供九组共用；无须逐矩阵元重选参考。已知的是参考在注册坐标中的作用，以及探针和分析轴。参考是独立校准实验；目标组继续使用一次前向运输和原有等时路线规定。制备、原生槽及读出须服从上述共同设置时长假设。参考可在起点静止执行，它与路线实验没有相同固有时的要求。

若任一 $m_a=0$，(FR1) 的全部九组及参考组都只有 $\mathcal D_4$ 和公平独立旗标，不能识别 $G$。未知的、随设置或槽变化的增益也不受 (FR2) 保护。对充分高的实际零点截窗，前述 RH 与 Landau 输入给 $m_a=a_T\ell_{p_a}+O(e_T)$，其中各 $\ell_{p_a}\ne0$ 且 $e_T=o(a_T)$，故 $|\kappa_T|\asymp a_T^3\asymp(\log T)^{-3}$。这给出非零性与样本尺度；某个有限截窗的参考仍须通过下述分母检查。

**用测得的参考给出置信保证。** 预先固定 $n\ge1$ 和 $0<\delta<1$，参考组和九个目标组各作恰好 $n$ 次独立新鲜调用，总计 $10n$ 次。记十个 $FB$ 样本均值为 $\widehat\mu_0,\widehat\mu_{ad}$，置

$$
r_n=\sqrt{\frac{2\log(20/\delta)}n},\qquad
L=|\widehat\mu_0|-r_n.
$$

对每组 $\{\pm1\}$ 读数，Hoeffding 不等式给偏差超过 $r_n$ 的概率至多 $2e^{-nr_n^2/2}$；十组取并集后，总概率至多 $\delta$。因此以至少 $1-\delta$ 的概率，十个误差同时不超过 $r_n$。在该事件且 $L>0$ 时，$|\kappa_T|\ge L$，并且逐项截断到 $[-1,1]$ 的估计满足

$$
\widehat G_{ad}=\operatorname{clip}_{[-1,1]}
\frac{\widehat\mu_{ad}}{\widehat\mu_0},\qquad
\max_{a,d}|\widehat G_{ad}-G_{ad}|
\le\frac{2r_n}{|\widehat\mu_0|}\le\frac{2r_n}{L}.
\tag{FR3}
$$

确实，分子 $\widehat\mu_{ad}-G_{ad}\widehat\mu_0$ 的绝对值至多 $r_n+|G_{ad}|r_n\le2r_n$；截断不增加到真实矩阵元的距离。若 $L\le0$，本保证不给比值精度。上述概率对预先固定样本量成立。对 $0<\epsilon\le1$，充分条件

$$
n\ge\frac{32}{|\kappa_T|^2\epsilon^2}\log\frac{20}{\delta}
$$

使高概率事件上 $L\ge|\kappa_T|/2$ 且 (FR3) 的误差至多 $\epsilon$。这是一个充分常数。由此得到每组 $O((\log T)^6\epsilon^{-2}\log(1/\delta))$ 的尺度；算术增益虽从总体比值中消去，测量成本仍含其平方倒数。

**漂移、几何分离与校准范围。** 若参考的真实增益为 $\kappa_0\ne0$，各目标组增益为 $\kappa_{ad}$，并有已知绝对界 $|\kappa_{ad}-\kappa_0|\le d$，同样证明将 (FR3) 的分子界改为 $2r_n+d$。总体比值的系统偏差至多 $d/|\kappa_0|$。没有这样的匹配或误差界，参考无法消去未知漂移。[有限零窗的带符号读数与载频校准](appendix-a.md#sec-ou-appa-finite-sine-mask)已展示共同制备、带符号参考及载频失配的作用；这里将同律校准接入 G.12 的实际旗标运输，而不是从参考推断未给定的谱。[原有校准例](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7278372190)

对实际路线对 $G_1,G_2$，共同非零增益保留每个线性对比：$\mu_{ad}(G_2)-\mu_{ad}(G_1)=\kappa_T(G_2-G_1)_{ad}$。令 $n_0=v\times w$，前述几何给 $|n_0\cdot(b_2-b_1)|=|w^{\mathsf T}(G_2-G_1)v|=k\eta^2+o(\eta^2)$。若同时估计十八个矩阵元并共用一组参考，每组仍取 $n$ 次，把 $r_n$ 中的 $20$ 换成 $38$，总计 $19n$ 次。逐项误差 $E$ 给任意单位 $v,w$ 的成对对比误差至多 $6E$，因为每个矩阵误差的算子范数至多 $3E$。取足够小的 $E=O(\eta^2)$ 可分辨该几何差，得到 $O(|\kappa_T|^{-2}\eta^{-4}\log(1/\delta))$ 的充分每组预算；恢复领先系数还要求 $E=o(\eta^2)$。漂移误差 $d/|\kappa_0|$ 也须至多为 $\eta^2$ 的充分小常数倍；保留领先系数则须为 $o(\eta^2)$。该保证不继承下文已知成对校准时的最优常数。

参考提供增益的独立测量，不分别识别三个 $m_a$。与直接给定精确 $m_a$ 的校准相比，它增加参考样本及分母误差。若九个总体均值组成精确矩阵 $M=\kappa_TG$，且已知 $G\in SO(3)$，则 $\det M=\kappa_T^3$ 本已确定带符号增益 $\kappa_T=\sqrt[3]{\det M}$；恒等参考提供独立校准，而非在此完整总体模型中首次建立可识别性。以上均为所规定接口中的书面推导。

### 四个固定标量同时恢复旋转与带符号增益 {#ou-body-holonomy-four-scalar-inverse}

**MODEL / ARGUED** 若只需单位阵附近的完整旋转，可省去独立恒等参考。沿用上表的四个固定设置 $G_{11},G_{21},G_{31},G_{32}$，每个设置只保留一个总体均值。共同基础律、独立槽与新鲜调用、先定义中槽符号再反转全部六个相位的要求不变。记

$$
y=(a,b,c,d)=\kappa(G_{11},G_{21},G_{31},G_{32}),\qquad
\kappa=\kappa_T=m_1m_2m_3/8\ne0,
\qquad \mathcal U=\{G\in SO(3):G_{11}>0,\ G_{33}>0\}.
\tag{FS1}
$$

这是 [#5709 的同增益设置](https://github.com/the-omega-institute/trureturing-books/pull/5709)的局部逆：第一列的单位长度给出增益大小，两项正号选择增益符号与剩余旋转分支。增益由数据估计，控制器不输入其值，也不分别恢复三个 $m_a$。

**精确像与双向恢复。** 先把非零增益作为独立参数，允许它取任意给定集合 $K\subset\mathbb R\setminus\{0\}$。映射 (FS1) 在 $\mathcal U\times K$ 上恰好一一对应到

$$
\mathcal Y_K=\{(a,b,c,d):a\ne0,\ d^2<a^2+b^2,
\ \operatorname{sgn}(a)\sqrt{a^2+b^2+c^2}\in K\}.
$$

物理均值模型要求 $|\kappa|\le1/8$；固定基础律更把 $K$ 限为单点 $\{\kappa_T\}$。上述较大的代数像不声称每种增益都由某个实际有限零点目录实现。对像中任意 $y$，定义

$$
\begin{aligned}
h&=\sqrt{a^2+b^2+c^2},&\quad \kappa&=\operatorname{sgn}(a)h,\\
u&=(u_1,u_2,u_3)=(a,b,c)/\kappa,& t&=d/\kappa,\\
D&=1-u_3^2,& q&=\sqrt{1-u_3^2-t^2}>0,\\
v&=\left(\frac{-u_1u_3t-u_2q}{D},
\frac{-u_2u_3t+u_1q}{D},t\right),& G&=(u,\ v,\ u\times v).
\end{aligned}
\tag{FS2}
$$

这里括号内三项为矩阵的列。条件 $d^2<a^2+b^2$ 给 $q>0$ 与 $D>0$，而 $u_1=|a|/h>0$。直接代入有 $u\cdot v=0$、$\|u\|=\|v\|=1$、$(u\times v)_3=q$，所以所得 $G\in\mathcal U$，四个均值精确等于原 $y$。反过来，任意 $G\in\mathcal U$ 的第一列给 $h=|\kappa|$，$a$ 的符号给带符号增益。令第二列为 $v$，则 $v_3=t$、$u\cdot v=0$，且 $u_1v_2-u_2v_1=G_{33}>0$；正交单位列还给 $G_{33}^2=1-u_3^2-t^2$。这两个线性方程唯一解出 (FS2)，第三列由保向性确定。由此证明两个方向，而不需猜测平方根的符号。所有公式在所述开域上光滑。

两个正号是分支信息。令 $H_1=\operatorname{diag}(-1,-1,1)$，则 $(G,\kappa)$ 与 $(GH_1,-\kappa)$ 的四个均值相同，但 $G_{11}$ 异号；第二分支是在 (FS2) 中把 $q$ 换成 $-q$；它保留第一列与 $v_3$，并使 $G_{33}<0$。在 $q=0$ 处两支相接，逆的导数可发散。$\kappa=0$ 时所有均值均为零，旋转不可恢复。

**用实测第一列长度给出置信证书。** 预先固定 $n\ge1$、$0<\delta<1$，四组各作 $n$ 次独立新鲜调用，共 $4n$ 次；每次分数仍为 $FB\in\{\pm1\}$。设四个样本均值为 $\widehat y$，并定义

$$
r=\sqrt{\frac{2\log(8/\delta)}n},\qquad
\widehat h=\sqrt{\widehat a^2+\widehat b^2+\widehat c^2},\qquad
L=\widehat h-\sqrt3r.
$$

Hoeffding 不等式给每组失败概率至多 $2e^{-nr^2/2}$，四组合界给同时事件 $\|\widehat y-y\|_\infty\le r$ 的概率至少为 $1-\delta$。假设真实旋转属于明确的小邻域 $\|G-I\|_F\le1/4$。仅当

$$
|\widehat a|>r,\qquad L>0,\qquad
\widehat u_3^2+\widehat t^2\le1/4
\tag{FS3}
$$

时接受 (FS2) 的插值估计 $\widehat\kappa,\widehat G$，其中带帽变量按同一公式计算。以至少 $1-\delta$ 的概率，凡接受的输出同时满足

$$
\begin{aligned}
|\widehat\kappa-\kappa|&\le\sqrt3r,&
|\kappa|&\ge L,\\
\operatorname{sgn}\widehat\kappa&=\operatorname{sgn}\kappa,&
\|\widehat G-G\|_F&\le\frac{60r}{\widehat h},\qquad
\frac{|\widehat\kappa-\kappa|}{|\kappa|}\le\frac{\sqrt3r}{L}.
\end{aligned}
\tag{FS4}
$$

这是预定样本数下的同时置信保证，不是以接受事件为条件重新归一化的概率；未通过 (FS3) 就不出具精度证书。

常数可逐步核对。置 $E=r/\widehat h$。符号由 $|\widehat a|>r$ 保证，归一化第一列给 $\|\widehat u-u\|\le2\sqrt3E\le4E$，除法给 $|\widehat t-t|\le(1+\sqrt3)E\le3E$。真实与估计的 $(u_3,t)$ 均在半径 $1/2$ 的圆盘内，所以 $D,\widehat D\ge3/4$、$q,\widehat q\ge\sqrt3/2$，平方根的梯度范数至多 $1/\sqrt3$，从而 $|\widehat q-q|\le5E$。写 $p=(u_1,u_2)$、$Jp=(-u_2,u_1)$、$N=qJp-u_3tp$。利用 $\|p\|\le1$、$|u_3t|\le1/8$ 得 $\|\widehat N-N\|\le13E$，且 $|\widehat D-D|\le4E$。因 $N/D$ 是单位第二列的水平分量，水平误差至多 $(4/3)(13+4)E$；加上竖直误差得 $\|\widehat v-v\|\le26E$。叉积误差至多两列误差之和，故 Frobenius 误差至多 $2(4+26)E=60E$。

当 $r\le|\kappa|/128$ 时，以上同时事件还保证 (FS3) 自动通过：$G_{11}\ge3/4$，$\widehat h\ge|\kappa|/2$，且
$\| (\widehat u_3,\widehat t)\|\le\sqrt2/4+14/128<1/2$。于是 $\|\widehat G-G\|_F\le120r/|\kappa|$。对目标误差 $0<\epsilon\le1$，充分规则为 $r\le|\kappa|\min(1/128,\epsilon/120)$；实用证书仍是观测量 (FS3)–(FS4)。这给充分预算 $O(|\kappa|^{-2}\epsilon^{-2}\log(1/\delta))$。冻结 RH 与固定频率 Landau 输入只用于此前的 $|\kappa_T|\asymp(\log T)^{-3}$，故高截高族的充分预算为 $O((\log T)^6\epsilon^{-2}\log(1/\delta))$。在单位阵，令 $G=I+[\omega]_\times+O(\|\omega\|^2)$，四均值的一阶变化是 $(d\kappa,\kappa\omega_3,-\kappa\omega_2,\kappa\omega_1)$；旋转恢复的逆增益 $1/|\kappa|$ 因而已在微分中出现。

**何种意义下四是最少？** 在包含单位阵的旋转开邻域与独立非零增益开区间 $J$ 上，任何固定的 $k$ 个连续标量均值，若允许同时精确恢复这两个参数，就必须是单射。局部旋转坐标与 $J$ 的乘积是 $\mathbb R^4$ 的开集。若 $k<4$，把输出补零嵌入 $\mathbb R^4$，便得到从该开集到 $\mathbb R^4$ 的连续单射。定义域不变定理要求其像是开集，但像包含在真线性子空间中，矛盾。[Hatcher, *Algebraic Topology*, §2.B, Theorem 2B.3, p. 172](https://pi.math.cornell.edu/~hatcher/AT/AT.pdf#page=181)。结合 (FS2)，四在这个独立增益的开放参数模型中恰好足够。

固定算术目录的 $\kappa_T$ 是一个数，并不自动形成上述开区间；只辨别已知两条路线也不是四维重建问题。下界不涵盖自适应设置、跨调用相关观测或完整向量／联合分布所携带的信息；一个三维向量不是一个标量。相邻的[固定夹角探针](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-five-fixed-angular-probes)恢复旋转到取逆等价类，其观测函数不同；[双原生探针的标架校准](appendix-a-native-frame-return-tests.md#frame-ou-native-independent-and-shared-calibration)使用自身的报告与漂移假设。这里的用途是将同增益奇偶接口中的完整局部旋转恢复压到四个预选总体均值，不改变那些观测模型的最少数结论。

实际 G.12 族已有 $G_j-I=O(\eta^2)$，所以充分小的 $\eta$ 自动落在上述小邻域与正号分支；本文不赋予全部旋转这个保证。固定可行有限 $T$ 仍须 $m_1m_2m_3\ne0$，共同基础律不能由相同截高替代，(FP1) 的多坐标选择域也保持原义。每次仍只有一次前向路线输运，四个设置按上表改变各槽所选的单坐标、已登记探针与分析轴；[完整前向日程](#ou-body-holonomy-full-forward-time)、中槽逆门哈密顿量与[平滑停点的自旋条件](#ou-body-holonomy-stopped-fermi-walker)原样保留。预选相同调用数时两路总时钟仍相等；这里没有额外参考输运，也不据此推断硬件标定或物理成本。

### 七个固定线性均值的全局恢复 {#ou-body-holonomy-seven-linear-global}

**MODEL / ARGUED；手工推导，未在本书形式化。** 去掉局部正号分支后，问题变为：对 $M=gG$、$G\in SO(3)$ 与独立未知的 $g\in\mathbb R\setminus\{0\}$，最少需要几个固定齐次线性标量 $L_i(M)$ 才能全局恢复 $(g,G)$？答案是七个。下面先分类全部差值，再给出避开差值的二维核，最后证明三维核不可能。这里计数的是报告的总体标量均值；原生设置数与有限样本成本另计。

**差值的完整分类。** 记 $\mathcal S=\{gG:g\ne0,\ G\in SO(3)\}$，矩阵奇异值按 $s_1\ge s_2\ge s_3\ge0$ 排序。则

$$
(\mathcal S-\mathcal S)\setminus\{0\}
=\{A\ne0:s_1(A)=s_2(A)\ \text{或}\ s_2(A)=s_3(A)\}.
\tag{GL1}
$$

先证必要性。若 $A=gR-hS$，令 $Q=R^{\mathsf T}S\in SO(3)$。在其旋转轴与垂直平面上，$(gI-hQ)^{\mathsf T}(gI-hQ)$ 的特征值分别为 $(g-h)^2$ 与重数为二的 $g^2+h^2-2gh\cos\theta$，故两个奇异值相等。$g,h$ 可以异号；此时重复值可以是较小的一对。

反过来，若 $A\ne0$ 有重复奇异值 $b\ge0$，保向奇异值分解给出

$$
A=U\operatorname{diag}(b,b,a)V^{\mathsf T},\qquad U,V\in SO(3),\quad a\in\mathbb R.
$$

具体地，先把重复的一对排列到前两个位置，再把普通奇异值分解的两个正交因子的行列式符号吸收到第三个对角元；因此 $|a|$ 是余下的奇异值，秩不足时也成立。令 $H=\operatorname{diag}(-1,-1,1)\in SO(3)$。当 $a\ne\pm b$ 时，

$$
\operatorname{diag}(b,b,a)=gI-hH,
\qquad g=(a+b)/2,\quad h=(b-a)/2,
$$

两个增益都非零，乘上 $U,V^{\mathsf T}$ 就得到两个保向旋转之差。这包含秩一的 $b=0,a\ne0$ 和秩二的 $a=0,b>0$；秩二且两个非零奇异值不同的矩阵不在差值集中。剩下 $a=\pm b$ 时必有 $b>0$：对角阵分别为 $bI$ 或 $-bH$，都是某个 $sR$，再写成 $2sR-sR$ 即可。故三个奇异值全相等的非零矩阵也在差值集中，(GL1) 两向均成立。

**七个可直接取均值的形式。** 定义

$$
\begin{aligned}
L(M)&=(M_{13},M_{23},M_{31},M_{32},M_{33},L_6,L_7),\\
L_6&=(M_{11}-2M_{22})/3,\qquad
L_7=(M_{21}+2M_{12})/3.
\end{aligned}
\tag{GL2}
$$

它的核恰为二维平面

$$
K=\left\{\begin{pmatrix}2a&-b&0\\2b&a&0\\0&0&0\end{pmatrix}:a,b\in\mathbb R\right\}.
\tag{GL3}
$$

令 $r=\sqrt{a^2+b^2}$；前两列正交，长度为 $2r,r$，故每个非零核元的奇异值为 $2r,r,0$，严格互异。(GL1) 因而保证 $L$ 在 $\mathcal S$ 上单射。恢复 $M$ 后，$g=\sqrt[3]{\det M}$ 是实立方根，$G=M/g$，没有正分支承诺。

**为何六个固定齐次线性标量不够？** 若线性映射 $\mathbb R^{3\times3}\to\mathbb R^k$ 在 $\mathcal S$ 上单射，其核的每个非零矩阵必须有三个互异奇异值。假设核含三维子空间 $W$，在 $P(W)\simeq\mathbb{RP}^2$ 上令 $\lambda$ 为典范线丛。由于 $A^{\mathsf T}A$ 的三个特征值处处互异，归一化后的谱投影连续，故它的三条连续特征线丛 $V_1,V_2,V_3$ 分解平凡三维丛；改变代表 $A$ 为非零倍数不改变这些线。前两个奇异值处处正，故 $U_i=A(V_i)$（$i=1,2$）也是连续线丛，令 $U_3=(U_1\oplus U_2)^\perp$，它们同样分解平凡三维丛。即使 $s_3=0$，这些定义仍有效。

所用文献事实为 [Hatcher, *Vector Bundles & K-Theory*, Theorem 3.1（自然性、Whitney 乘法公式与典范线丛的 $w_1$），Proposition 3.10（实线丛按 $w_1$ 分类、张量积对应加法）](https://pi.math.cornell.edu/~hatcher/VBKT/VB.pdf)，以及 [*Algebraic Topology*, Theorem 3.19](https://pi.math.cornell.edu/~hatcher/AT/AT.pdf)：

$$
H^*(\mathbb{RP}^2;\mathbb F_2)=\mathbb F_2[x]/(x^3),\qquad w_1(\lambda)=x.
$$

这些事实怎样产生矛盾？任何把平凡三维丛分成三条实线丛的分解，若各线的 $w_1$ 为 $a_ix$、$a_i\in\{0,1\}$，乘法公式都要求

$$
\prod_{i=1}^3(1+a_ix)=1,
\qquad \sum_i a_i=0,\qquad\sum_{i<j}a_ia_j=0.
$$

第一式的一次系数要求 $1$ 的个数为零或二；二次系数排除二，故三个 $a_i$ 全为零。对 $V_i$ 与 $U_i$ 两个分解分别应用，得到它们的 $w_1$ 全为零。但取值映射 $A\otimes v\mapsto Av$ 给出线丛同构 $\lambda\otimes V_1\simeq U_1$，因为最大奇异值从不为零。于是 $w_1(U_1)=x+w_1(V_1)=x\ne0$，矛盾。所有丛都在紧致 CW 空间 $\mathbb{RP}^2$ 上，满足所引定理的条件。故核维数至多二，而秩–零度公式给 $k\ge9-2=7$。(GL2) 达到这个界。

**全局稳定性与增益零点。** 用 Frobenius 范数与输出的欧氏范数。对任意两个允许的 $M,N$，上述归一化满足尖锐不等式

$$
\frac{1}{3\sqrt2}\|M-N\|_F
\le\|L(M)-L(N)\|_2\le\|M-N\|_F.
\tag{GL4}
$$

给出常数的推导。含零的重复奇异值集合记作 $\mathcal C$；对任意 $A,B$，有序奇异值满足

$$
\sum_i(s_i(A)-s_i(B))^2\le\|A-B\|_F^2.
$$

这是把两边平方展开并用迹不等式 $\operatorname{Tr}(A^{\mathsf T}B)\le\sum_i s_i(A)s_i(B)$ 得到的；在奇异值分解中，两个正交变换的交叉系数绝对乘积组成行列和至多一的非负矩阵（Cauchy–Schwarz），再由重排不等式给出这个迹界。对 (GL3) 的 $B$，最近的重复有序三元组把相邻一对平均，故 $\operatorname{dist}(B,\mathcal C)=r/\sqrt2=\|B\|_F/\sqrt{10}$。下界来自上式，上界可取相同奇异向量，把 $(2r,r,0)$ 改为 $(3r/2,3r/2,0)$。

令 $A=M-N\in\mathcal C$、$B=P_KA$，其中 $P_K$ 为正交投影。对每个实数 $t$，

$$
\|A-tB\|_F^2\ge\frac{t^2}{10}\|B\|_F^2.
$$

取 $t=10/9$ 并用 $\langle A,B\rangle=\|B\|_F^2$，得 $\|B\|_F^2\le(9/10)\|A\|_F^2$，因此 $\|P_{K^\perp}A\|_F\ge\|A\|_F/\sqrt{10}$。$K^\perp$ 的七个正交单位坐标是前五个矩阵元以及 $3L_6/\sqrt5,3L_7/\sqrt5$。所以

$$
\|L(A)\|_2\ge\frac{\sqrt5}{3}\|P_{K^\perp}A\|_F
\ge\frac{\|A\|_F}{3\sqrt2}.
$$

各坐标缩放至多一也给出 (GL4) 上界。$A=\operatorname{diag}(1,1,0)=\tfrac12I-\tfrac12H$ 是合法差值，$L(A)$ 只有第六项 $-1/3$ 非零，故下界常数不能提高。

(GL4) 统一控制矩阵恢复，旋转恢复还需远离零增益。例如两个候选 $M=gG,N=hR$ 均有 $|g|,|h|\ge g_0>0$，且 $e=\|M-N\|_F<g_0$ 时，连接它们的线段可逆（相对 $M$ 的算子扰动小于 $|g|$），故行列式同号，$gh>0$。恒等式

$$
e^2=3(g-h)^2+gh\|G-R\|_F^2
$$

给出 $|g-h|\le e/\sqrt3$、$\|G-R\|_F\le e/g_0$。若观测向量误差至多 $\epsilon$，任一可行拟合的残差不大于真实参数的残差，则 (GL4) 给 $e\le6\sqrt2\epsilon$；若只对真增益已知 $|g|\ge g_0$，$e<g_0/2$ 仍先保证同号，再由该恒等式得到 $|h|\ge g_0/2$ 与 $\|G-R\|_F\le\sqrt2e/g_0$。这描述稳定性，不另设控制器或优化算法。$g\to0$ 时不同旋转的均值一起趋零，故没有跨越零增益的统一旋转误差界。

**由现有原生设置实现有界分数。** 在共同基础律与独立新鲜调用下，上表每个条目分数 $S_{ad}=FB\in\{\pm1\}$ 都有均值 $M_{ad}=\kappa_TG_{ad}$。前五组直接使用对应设置。第六组在每次调用前独立以概率 $1/3$ 选 $11$ 设置并报告 $S_{11}$，以概率 $2/3$ 选 $22$ 设置并报告 $-S_{22}$；第七组以概率 $1/3$ 选 $21$、以概率 $2/3$ 选 $12$，均报告原分数。条件期望恰为 (GL2)，每次报告仍是一个 $\{\pm1\}$ 分数。混合选择可保密；除七个组的身份与最终分数外，原生标签、相位开关与各槽符号仍隐藏。不必先估计再相减九个条目均值，也不必知道 $\kappa_T$ 来编程这些概率。

因此七是这个固定齐次线性模型中的标量均值数；上述实现的原始菜单仍用到九个条目设置。每次仍只有一次前向输运，且保留定义中槽符号后逆转全部六相位、共同制备／门／读出时长与相干自旋接口。相同预定调用数保持实际两路等时。预定每组 $n$ 次调用时，Hoeffding 不等式与七组合界以概率至少 $1-\delta$ 把输出误差控制在 $\sqrt{14\log(14/\delta)/n}$ 内；结合 (GL4) 给出充分的旋转精度预算 $O(|\kappa_T|^{-2}\epsilon^{-2}\log(1/\delta))$（固定组数、远离零增益）；实际 RH／Landau 输入仍只负责 $\kappa_T\ne0$ 及其高截高尺度 $|\kappa_T|\asymp(\log T)^{-3}$。同一截高不能替代同一基础律；某个固定算术目录也不自动实现任意独立增益。

**与已有旋转表示的范围比较。** 已知增益符号时，前两列的六个线性条目已足够：列长给 $|g|$，符号给 $g$，归一化后叉积补第三列；已知非零增益时也如此。若允许两种符号，$(g,G)$ 与 $(-g,G\operatorname{diag}(-1,-1,1))$ 的前两列相同，六个条目不再单射。[Zhou 等，*On the Continuity of Rotation Representations in Neural Networks*, §4.2，Cases 3–4](https://arxiv.org/html/1812.07035#S4.SS2) 的六维表示使用两列与正交化，五维缩减还使用非线性投影；它们不提供全带符号增益域的五或六个齐次线性均值。这里衔接的是[九条目共同增益接口](#ou-body-holonomy-single-reference)与[局部四均值分支](#ou-body-holonomy-four-scalar-inverse)：七的下界仅针对所述全域固定线性总体均值，不是硬件设置、自适应实验、一般非线性观测或所有物理接口的下界。

### 已校准方向的实际分离与调用预算 {#ou-body-holonomy-calibrated-parity-budget}

**固定可行 $T$ 的实际秩一分离。** 取前面实际等时路线的 $v,w,n=v\times w$ 与 $G_j$。固定某个 $T$ 和 $\lambda>0$，要求 $x=z=\lambda w$、$y=\lambda v$ 均满足 (FP1)，并仍记

$$
c_T=\lambda^3a_T^3/8,\qquad
b_j=w\times G_j^{\mathsf T}w,\qquad
\Delta_T=c_T\|b_2-b_1\|,\qquad
u=(b_2-b_1)/\|b_2-b_1\|.
$$

由 $[w]_\times[v]_\times^{\mathsf T}=-vw^{\mathsf T}$，(FP3) 的条件信道精确为
$\mathcal D_4+f c_T(\mathscr L_{v b_j^{\mathsf T}}\otimes\mathcal D)$。[实际几何的秩一分离](#ou-body-holonomy-call-scale)给 $G_j-I=O(\eta^2)$，以及
$|n\cdot(b_2-b_1)|=k\eta^2+o(\eta^2)$，其中 $k=XMY/(2\|L^{-1}d\|)>0$。所以固定此可行 $T$ 时，$\Delta_T=\Theta(c_T\eta^2)>0$。两设置反对称读数的差也精确具有渐近式

$$
|S^{F}_{v,w}(G_2)-S^{F}_{v,w}(G_1)|
=c_T k\eta^2+o(c_T\eta^2),
$$

其中 $S^{F}$ 用旗标乘测量符号的均值代替原始均值。不再要求 $e_T=o(a_T^3\eta^2)$；几何的 $o(\eta^2)$ 仍保留。

**新鲜旗标调用的自适应下界与锐常数。** 对这个新接口重新构造公共模拟。令 $\bar b=(b_1+b_2)/2$、$r_0=c_T\bar b$、$r_\perp=r_0-(r_0\cdot u)u$，并取

$$
s_*=\sqrt{1-\|r_\perp\|^2}-|r_0\cdot u|.
$$

在固定可行 $T$、充分小正 $\eta$ 时，$s_*>0$、$s_*\to1$ 且 $q_*=\Delta_T/(2s_*)<1$。把 (FP3) 中的条件块替换为
$\mathcal D_4+f(\mathscr L_{v(r_0\pm s_*u)^{\mathsf T}}\otimes\mathcal D)$，定义两个与未知 $j$ 无关的旗标信道 $\Xi_\pm$。向量范数 $\|r_0\pm s_*u\|\le1$：展开平方后，较大值为 $\|r_\perp\|^2+(|r_0\cdot u|+s_*)^2=1$。对任意向量 $r$，条件块的归一化 Choi 矩阵是

$$
\frac1{16}\left[I_{16}
+f(\sigma(v)\otimes I_R)\otimes
(\sigma(r)\otimes I_R)^{\mathsf T}\right],
$$

其特征值为 $(1\pm\|r\|)/16$。因此 $\Xi_\pm$ 完全正且保迹，并精确满足

$$
\Theta_{G_j}=\frac{1+h_jq_*}{2}\Xi_+
+\frac{1-h_jq_*}{2}\Xi_-,
\qquad h_1=-1,\quad h_2=1.
\tag{FP4}
$$

各调用独立抽取模拟符号，按前面的[公共模拟与数据处理论证](#ou-body-holonomy-call-simulator)，任意辅助、纠缠、自适应及最多 $n$ 次调用的停止策略均满足有限样本界

$$
p_n^{F}\le\frac12\left[1+\operatorname{TV}\left(
\operatorname{Bin}\!\left(n,\frac{1-q_*}{2}\right),
\operatorname{Bin}\!\left(n,\frac{1+q_*}{2}\right)\right)\right].
$$

直接准备左 Bloch 向量 $u$ 并测量 $\sigma(v)\otimes I_R$，将结果 $B$ 记为分数 $FB$。每个新鲜分数精确为均值 $m_j=c_Tb_j\cdot u$ 的 Bernoulli 符号，满足 $m_j\to0$、$m_2-m_1=\Delta_T$。同时，差映射的秩一部分为
$(\sigma(v)\otimes I_R)\operatorname{Tr}[(\sigma(u)\otimes I_R)A]/4$。测量输入的 $\sigma(u)$，按结果制备同号或反号的 $\sigma(v)$ 本征态，并将右侧置为 $I_R/2$，给出两个完全正保迹信道；此秩一映射是两者之差的一半，故 diamond 范数至多为一。输入 $+u$ 达到一；公平旗标的两个正交块的迹范数相加。因此两旗标信道之差的 diamond 范数恰为 $\Delta_T$，单调用最优等先验成功率为 $1/2+\Delta_T/4$。

模拟符号的均值差为 $\Delta_T/s_*\sim\Delta_T$，直接分数的均值差为 $\Delta_T$，两者的中点均趋零。因此[已有正态极限证明](#ou-body-holonomy-call-power)的独立有界符号、消失中点与消失均值差假设逐项成立。固定可行 $T$、$\eta\downarrow0$，最优成功率 $p_n^{F}$ 具有同一三段极限：$n\Delta_T^2\to0,\tau\in(0,\infty),\infty$ 时分别趋于 $1/2,\Phi_{\rm N}(\sqrt\tau/2),1$。校准两备择并将读数中点确定到 $o(\Delta_T)$ 后，对 $0<\delta<1/2$，

$$
n_{\min}^{F}(T,\eta,\delta)\sim
\frac{4[\Phi_{\rm N}^{-1}(1-\delta)]^2}{\Delta_T^2}.
\tag{FP5}
$$

这在固定 $T$ 时给 $\Theta(\eta^{-4})$。沿一致可行且 $\lambda$ 固定的截高族，则写成 $\Theta(a_T^{-6}\eta^{-4})$；(FP5) 的常数用实际 $\|b_2-b_1\|$，不把轴向下界 $k$ 当成该范数的极限。固定几何输入 $n$ 的分数均值为 $-c_T\langle w,G_jv\rangle$，故[固定分析器证明](#ou-body-holonomy-call-fixed-axis)仍给每个条件错误至多 $2\exp[-n(c_Tk\eta^2)^2/32]$，在充分小尺度取得同阶预算。$\delta\ge1/2$ 时零调用足够；$q_*<1$ 时每个有限模拟符号序列在两备择下均有正概率，故 $\delta=0$ 无有限预算。

**完整等时日程与适用范围。** 在[完整前向日程](#ou-body-holonomy-full-forward-time)开始前，控制器预生成基础抽样、全部相位开关、私有随机数、槽符号和总符号。三个原生门仍各占 $\delta_{\rm nat}$，逆中槽仍占同一时隙。将最终总符号的处理与公开放入共同的读出时段；若另需固定静止时长 $t_F\ge0$，就在两路完整坐标时与固有时中同时加 $t_F$。该时长与路线、标签、开关、符号及测量结果无关。[实际测地线的平滑停点日程](#ou-body-holonomy-stopped-fermi-walker)也原样适用：它的经典陀螺读数仍为 $\langle w,G_jv\rangle$，原有速度、固有加速度界与相干自旋接口条件均保留。固定相同调用次数时完整时钟严格相同；自适应停止后的总耗时仍需另计。

这里的误差率和下界针对每次重新抽取全部私有随机量、保留同一未知路线的旗标信道，并把精确有限校准与备择校准作为已给数据。它们与前面无旗标接口在其原有分离条件下的预算并存。重复使用一个已保留复合、未识别的校准或实际硬件不在 (FP4)–(FP5) 的结论内；直接几何或原始自旋观察的资源比较仍未由这些调用数给出。
