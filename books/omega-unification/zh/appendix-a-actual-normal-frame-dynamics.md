# G.12 实际法线时间与相干标架动力学

## 有理赤道钟的正性扩散极限 {#ou-waist-log-diffusion}

`MODEL` 采用旋转圆弧体边界实际反射固定的二维横向赤道。点为射线 $q(\varphi)=[1+v(\varphi)]$，其中 $v(\varphi)=\cos\varphi\,i+\sin\varphi\,j$，体弧长坐标 $s=f_0\varphi$，$f_0=(\sqrt2-1)/2$。归一化旋量为 $(1+v)/\sqrt2$。对有理 $\varepsilon>0$，以各半概率用有理四元数 $1+\varepsilon k$ 或其逆作射影共轭。这是赤道上的可调有理连接门，保持有理射线。角增量为 $\pm\delta$，$\delta=2\arctan\varepsilon$。其归一化带符号端点内积为 $(1+\cos\delta)/2=1/(1+\varepsilon^2)$，故精确对数步钟与体弧长为

$$
\tau=\log(1+\varepsilon^2),\qquad \ell=f_0\delta.
$$

每 $\tau$ 个时间单位独立执行此类指令，初始取均匀方向测度。单步转移 $P_\varepsilon=(T_\delta+T_{-\delta})/2$ 为对称随机转移，其平方在时长 $2\tau$ 的双指令块端点给出精确链反射正性。实际反射逐点固定赤道。对 Fourier 模式 $e^{im\varphi}$，单步乘子为 $\cos(m\delta)$。对每一真实用时 $u\ge0$，含 $2\lfloor u/(2\tau)\rfloor$ 步的偶块转移在该模式趋于 $e^{-2m^2u}$，因为 $\delta^2/\tau\to4$。有限 Fourier 多项式在均匀 $L^2$ 空间稠密，故收缩性将强收敛推广到整个空间。极限 Markov 生成元为 $2\partial_\varphi^2=2f_0^2\partial_s^2$，即该时钟下实际圆赤道上的 Brownian 扩散。

有限有理制备逼近同一平稳律。取 $\varepsilon_n=1/n$，并取 $M_n$ 个相继有理旋转点且 $M_n\delta_n\to2\pi$，均匀抽样。由方向角 Riemann 和知其经验测度趋于均匀方向测度。后续独立步在每个有限指令数时有有限有理支集与二进概率。提升至实角后的有界增量不变原理给出向扩散的圆路径收敛。每用时方差 $\delta_n^2/\tau_n\to4$，独立对称增量的 $j$ 步和有四阶矩界 $3j^2\delta_n^4$。对分段线性角插值，此界及 $\delta_n\to0$ 给出紧性，而有限维特征函数为余弦乘子之积。极限平稳扩散具可逆 Markov 转移，故全位置未来代数的格点反射配对为 $\|\mathbb E[F\mid X_0]\|^2$，相应 Hamilton 量为 $-2\partial_\varphi^2$。

对每个有限步，在对数时钟内沿实际赤道插值具有速率 $f_0\delta/\tau\sim 2f_0/\varepsilon$，在扩散极限中发散。若将步钟改为固定有限弧长速率 $w$，其时长为 $f_0\delta/w$，则每用时方差趋于零。独立对称游走此时有恒定位置连续极限。非平凡扩散有二次变差且几乎必然非局部绝对连续，与全位置反射判据一致。

**联合带标记正模型与 RH 余弦读数。** 保留完整带符号、重数加权 Poisson 出现分布，并合并为绝对纵坐标概率 $p_\lambda$。采用持续标记 $\lambda$ 与固定增益 $\kappa>0$。在两个等内积方向上，共同倾斜 $e^{-\kappa\lambda\tau}$ 在归一化局部转移中消掉。一种指定可逆刷新规则以该概率执行局部步，否则刷新到均匀赤道测度。令 $\Pi$ 为均匀投影，则条件转移为

$$
P_{\varepsilon,\lambda}=e^{-\kappa\lambda\tau}P_\varepsilon+(1-e^{-\kappa\lambda\tau})\Pi.
$$

这是对称随机转移，且有偶块链正性。非恒定 Fourier 模式的单指令乘子为 $e^{-\kappa\lambda\tau}\cos(m\delta)$，故偶幂的用时极限在 $m\ne0$ 为 $e^{-u(2m^2+\kappa\lambda)}$。条件常量的乘子为一。对完整持续标记概率律用有界收敛得到 $L^2(p_\lambda\times\text{uniform})$ 上相应强连续半群。给定标记，此过程为带速率 $\kappa\lambda$ 的均匀刷新事件的平稳赤道扩散。标记与位置未来代数均由条件平方范数取得格点反射正性。非负 Hamilton 量在各非恒定模式上有对角能量 $2m^2+\kappa\lambda$，条件常量能量为零，定义域为能量加权平方可和，实时间延拓幺正。

对单位范数模式 $F_m(\lambda,\varphi)=e^{im\varphi}$（$m\ne0$），实时间系数为 $\langle F_m,e^{-itH}F_m\rangle=e^{-i2m^2t}\sum_\lambda p_\lambda e^{-i\kappa\lambda t}$。去掉已知几何相位得到

$$
\operatorname{Re}\left(e^{i2m^2t}\langle F_m,e^{-itH}F_m\rangle\right)=\sum_\lambda p_\lambda\cos(\kappa\lambda t).
$$

这正是素数平滑章节使用的完整带符号 Poisson 零点余弦读数，其中导入的 RH 定理给出实际临界线零点输入。该刷新机制明确持续零点纵坐标如何进入正欧氏生成元。赤道度规与有理对数内积钟确定几何部分。刷新律及其增益为此模型的动力学输入，实际物理耦合选取仍需导出。

在指令历元上可进一步构造精确平稳的有限有理制备。取 $N\ge5$、$\delta_N=2\pi/N$，选取辐角递增的有理单位方向，其辐角 $\varphi_j$ 满足 $|\varphi_j-j\delta_N|\le\min(\delta_N^4,\delta_N/10)$，且 $\varphi_0=0$、$\varphi_N=2\pi$。有理立体投影点稠密，故这些选择均为有限。每边角度 $\Delta_j=\varphi_{j+1}-\varphi_j$ 的半角参数 $t_j=\det(v_j,v_{j+1})/(1+v_j\cdot v_{j+1})$ 为有理数。四元数 $1+t_j k$ 的共轭完成该精确有理边，反向使用其逆。其时钟 $\tau_j=-2\log\cos(\Delta_j/2)$ 与标称 $\tau_N=-2\log\cos(\delta_N/2)$ 相差 $O(\delta_N^5)$，因为 $\Delta_j=\delta_N+O(\delta_N^4)$，导数为 $\tan(\Delta_j/2)=O(\delta_N)$。两个邻边各以概率 $1/2$ 转移，在有限环上精确平稳可逆，偶数步分块精确为正。每个标称历时至多为 $T$ 的词，因 $\tau_N\asymp\delta_N^2$，其实际累加边时钟与标称时间误差为 $O_T(\delta_N^3)$。由有界增量 Brownian 不变原理及 $\delta_N^2/\tau_N\to4$，标称步时随机游走收敛。角位置嵌入误差统一趋零，确定性的时间替换误差亦趋零，故真实累加边时钟下有相同平稳 Brownian 极限。

纯局部插值的物理历时平稳律须采用按长度偏置的平稳边律，选取有向边的概率正比于时长，并在该边上均匀选取已经过的时间。由 $\tau_j/\tau_N=1+O(\delta_N^3)$，其边律以全变差收敛到均匀历元边律，位置与对应顶点相距至多 $O(\delta_N)$，得到同一平稳极限。每个有限网格的纯局部插值路径为非常数局部绝对连续路径，故物理截面处的全位置多项式反射形式违反前述判据。精确历元正性与 Brownian 极限的全位置正性是两个不同性质。有限等角有理环本身也不能有大阶数。若有理平面单位旋转的阶为 $m$，则由递推 $T_0=2,T_1=X,T_{m+1}=XT_m-T_{m-1}$，$2\cos\delta$ 满足首一整数方程 $T_m(X)-2=0$，故其属于 $\{-2,-1,0,1,2\}$，正弦有理排除 $\pm1$。可能的阶为 $1,2,4$。上述依边变化的有理连接子使任意角精度与精确历元平稳性共存。

对每个保留标记 $\lambda$，用与其精确刷新概率相差至多 $\tau_N^2$ 的有理概率，并在有限环上均匀刷新。得到精确有理对称随机转移。耦合每步选择所用的均匀随机数，在时段 $T$ 内任一刷新选择不一致的概率至多为 $O_T(\tau_N)$。取收敛于实际标记律的有限归一化有理制备，由截断及支配收敛得到有界柱观测期望收敛。局部邻边事件仍用其实际边时长，刷新事件以标称时长作为独立动力学规则。固定标记下刷新事件收敛为速率 $\kappa\lambda$ 的 Poisson 过程，时间替换保持固定时刻的极限，因为有界缩小区间中的跳跃概率趋零。

而且共同全模式谱律在旋转等变对称 Markov 半群中刻画此刷新机制。若每个 $m\ne0$ 的非恒定 Fourier 能量为 $2m^2+\kappa\lambda$，则在全部特征函数上相等推出半群为热半群乘以 $e^{-\kappa\lambda u}I+(1-e^{-\kappa\lambda u})\Pi$。对于总质量 $M$ 的有限对称角跳测度 $\nu$，共同位移要求对全部非零 $m$ 有 $\int(1-\cos m\theta)d\nu=\kappa\lambda$，由 Fourier 唯一性得 $\nu=\kappa\lambda\,\text{Haar}+(M-\kappa\lambda)\delta_0$。非负性要求 $M\ge\kappa\lambda$，零点原子对位置无影响。仅第一模式读数也可由速率 $\kappa\lambda/2$ 的反点跳跃得到，其仅使奇模式能量移动，或由条件 Brownian 系数 $2+\kappa\lambda$ 得到，其使模式 $m$ 移动 $m^2\kappa\lambda$。这些可逆正模型有相同第一模式 RH 余弦而有不同高模式预测。

## 有理法线输运与实际累积几何扩散时钟 {#ou-actual-normal-frame-diffusion}

`MODEL` 取正则体边界带 $[-L,L]\times S^{d-1}$，其中 $0<L<\pi/(4\sqrt2)$、边界维数 $d=2,3$。实际度规为 $du^2+f(u)^2g_S$，$f=(\sqrt2\cos(\sqrt2u)-1)/2$。记 $m=d-1$、$p(u)=f(u)^m$。三维时有向标架可表示为环境 $F\in SO(4)$，首列 $F e_0=N(u,v)$，其余列为有向切标架。法线为 $N=(\sin(\sqrt2u),\cos(\sqrt2u)v)$，精确法线旋转在 $S=\operatorname{diag}(-1,1,1,1)$ 下满足 $C(SP,SN)=SC(P,N)S^T$。

取 $2n$ 个径向单元中心 $u_j=-L+(j+1/2)h$、$h=L/n$。每反射对选取误差为 $O(h^5)$ 的有理斜率注册点，并以精确斜率反射得到对侧点。取近似 $w_j=hp(u_j)$ 的正质量与近似 $c_{j+1/2}=p(u_j+h/2)/h$ 的径向电导，有理近似相对误差为 $O(h^4)$，反射对取相同值。反射边界外无径向边。三维时保持完整角向单位球面，令 $X_i(v)=e_i\times v$（$i=1,2,3$），取绕三轴的六个角度 $\pm\delta$ 旋转，其中 $\delta=2\arctan t$，$t$ 为与 $h$ 同阶的正有理数。每步坐标均为有理数，其正有理速率近似 $1/(f(u_j)^2\delta^2)$，相对误差 $O(h^4)$。径向速率为相应行的 $c_{j+1/2}/w_j$。角向旋转保持球面 Haar 测度并成反向配对。二维时角向圆采用一个旋转对，径向质量取 $m=1$；亦可用标称间距与 $h$ 同阶的有限有理角环。

将每步 $x\to y$ 提升为 $F\mapsto C(N_y,N_x)F$。反向边为精确逆，且速率与进入的标架无关。每个旋转双射两个配准有向切标架纤维并保持均匀 Haar 测度。结合径向细致平衡，得到正比于 $w_j$ 乘球面 Haar 和条件标架 Haar 的精确平稳可逆律。从有理角向制备开始，一切有限词具有有理点及有理旋转矩阵。一种有向标架的实际反射约定为 $(x,F)\mapsto(Rx,SFJ)$，其中 $J=\operatorname{diag}(1,-1,1,1)$，以保持行列式一及规定首列。旋子等变性给出提升生成元的反射对称性。商过程的实际反射未来柱观测配对为当下条件期望的平方范数，因而为正。若有理指令历元 $\Delta$ 满足 $\Delta\,\sup_x(-G_{xx})\le1/2$，由可逆能量估计，自伴随机转移 $I+\Delta G$ 非负，偶次幂亦非负。

法线旋转与光滑坐标曲线的实际度规输运二阶相合。若 $P=N(t+s)$，记 $A=N'N^T-N(N')^T$。三阶导数有界时，Taylor 展开给出 $B=PN^T-NP^T=sA+s^2A'/2+O(s^3)$、$1+N\cdot P=2+O(s^2)$、$B^2=s^2A^2+O(s^3)$。故

$$
C(P,N)=I+sA+\frac{s^2}{2}(A'+A^2)+O(s^3),
$$

正是实际平行输运方程 $Q'=AQ$ 的二阶展开。使用光滑径向标架配准 $W=C(N(0,v),N(u,v))F$。其法线列为 $(0,v)$，径向边完全保持 $W$，因为该法线在同一子午大圆上移动。剩余变量属于紧致光滑空间 $\{(v,W):W\in SO(4),We_0=(0,v)\}$。令 $H_i(u)$ 为此标架中的 $X_i$ 水平提升。每对角向步对光滑测试函数相当于 $H_i(u)$ 的 $\pm\delta$ 时间流，统一误差为 $O(\delta^3)$。故配对角差分一致趋于 $f^{-2}\sum_i H_i(u)^2$。由叉积展开得 $\sum_i X_i\otimes X_i=I-vv^T$、$\sum_i\nabla^S_{X_i}X_i=0$，后者因为 $e_i\times(e_i\times v)$ 的切向投影为 $v_i e_i-v_i^2v$，求和为零。故基空间角向算子为 $\Delta_S$。二维的有向标架角 $\psi$ 中，相应提升角场为 $\partial_\varphi-f'\partial_\psi$。

对光滑测试函数，中心径向通量差分给出 $\partial_u^2+(p'/p)\partial_u+O(h^2)$。在下切口 $b=-L$ 的 Neumann 测试 $q$ 上，唯一向内差分为 $[q(b+3h/2)-q(b+h/2)]/h^2=q''(b)+(13/24)h q'''(b)+O(h^2)$。乘以 $p(b+h)/p(b+h/2)=1+(h/2)(p'/p)(b)+O(h^2)$，减去 $b+h/2$ 的目标值后剩余 $(h/24)q'''(b)+O(h^2)$。上切口取向内反射。$O(h^4)$ 的相对速率误差及 $O(h^5)$ 的顶点误差保持一致性。因此在径向标架中极限水平生成元为

$$
\mathcal L_H=\partial_u^2+m(f'/f)\partial_u+f^{-2}\sum_i H_i(u)^2,
$$

径向边界测试满足 Neumann 条件。其基空间投影即实际 Laplace–Beltrami 生成元。

对路径收敛，将紧致标架载体嵌入 $(\sin(\pi u/(2L)),v,W)$ 并用各坐标作为光滑 Neumann 测试。由一致性其漂移有界，且因顶点度有界、速率 $O(h^{-2})$、跳长 $O(h)$，鞅括号速率亦有界。对有界停时后长至多 $\eta$ 的增量，其二阶矩为 $O(\eta+\eta^2)$。Aldous 判据给出紧性且跳长趋零使极限连续。一致的生成元收敛传递每个光滑 Neumann 测试的鞅等式。反射极限是漂移 $m f'/f$、扩散系数 $\sqrt2$ 的径向 Skorokhod 方程，以及由独立 Brownian 运动通过光滑场 $\sqrt2 H_i(u)/f(u)$ 驱动的角向／标架 Stratonovich 方程的唯一解。径向与角向 Brownian 交叉变差为零。角场切于紧致光滑载体。Lipschitz 径向漂移与向内反射调节项通过平方差估计给出路径唯一性，角向方程在紧致载体上具有光滑有界系数。验证 Neumann 鞅问题规定此反射可用 $\epsilon^2\chi((u+L)/\epsilon)$ 测试，其中 $\chi'(0)=0$、$\chi''(0)=1$，得到极限的边界占用时间为零。再将切口向内导数为一的径向测试的导数在宽 $\epsilon$ 内平滑收至零，可得到支撑于切口的非减调节项。用积测试得鞅括号及上述 Brownian 协方差，故识别唯一反射连续随机平行输运。图的不变律收敛到实际体积 $p(u)du\,d\sigma$ 与 Haar 标架，时间反向和实际反射对称性传至平稳极限。

图的实际累加时钟可直接取每边精确的法线时长 $\tau_N(x,y)=-\log(N_x\cdot N_y)$，沿原辅助度规时间跳跃图累加 $C_n(t)=\sum_{s\le t}\tau_N(X_{s-},X_s)$。零时长自环可略去。定义 $a_n(x)=\sum_y G_n(x,y)\tau_N(x,y)$。补偿后的时钟为鞅，其括号速率为 $O(h^2)$，因为各时长为 $O(h^2)$，速率为 $O(h^{-2})$。其有界辅助时段上的最大值在 $L^2$ 中趋零。由法线局部展开 $2\tau_N=\|N_y-N_x\|^2+O(h^4)$ 得

$$
a(u)=\|dN\|_g^2=2+\frac{m(2f+1)^2}{2f^2}.
$$

内行每个径向步对 $a_n$ 贡献 $1+O(h)$，配对角向步贡献 $m(2f+1)^2/(2f^2)+O(h)$。故内行 $a_n=a+O(h)$，两个外行差值仍有界。对所有初始律，时段 $T$ 前的两外行辅助占用时间期望至多 $O(h(1+T))$。确实，有界径向测试 $b(u)=(L^2-u^2)/(2L)$ 在两切口向内导数均为一。两外行唯一向内差分为 $h+O(h^2)$，向内速率下界正比于 $h^{-2}$，内行中心通量有统一下界。故 $G_n b\ge c h^{-1}1_{\rm outer}-C$，由 Dynkin 等式得占用界。因而 $C_n$ 与提升路径联合收敛到连续严格递增时钟 $C(t)=\int_0^t a(U_s)ds$。单调逆时钟在紧区间收敛，重参数化的连续极限路径亦收敛。若每个有限边按实际逆 Gauss 弧以所规定时长插值，提升状态误差至多为 $O(h)$。

实际法线时间下的提升生成元遂为 $a(u)^{-1}\mathcal L_H$，基空间为 $a^{-1}\Delta_g$。平稳法线时间律密度正比于 $a(u)p(u)$，具有同样 Haar 标架纤维。有限阶段，可逆辅助图的平稳有向边通量为 $\mu_n(dx)G_n(x,dy)$，以 $\tau_N(x,y)$ 偏置并在边内均匀选已经过的时间，得到平稳可逆的历时悬挂过程。其边起点律相对 $\mu_n$ 的密度正比于 $a_n$，边内位移统一趋零。两外行质量为 $O(h)$ 且内行密度收敛于 $a$，由此得上述平稳法线时间极限。因 $a$ 为偶函数，实际反射商仍可逆并具有截面反射正性。有限的局部绝对连续插值在物理截面处的正性服从前述全位置判据。

该局部归一化对同样精确法线边时钟计时的各向同性小跳律也是必要的。以切向位移 $\xi_e$、正权 $w_e$ 为输入，每期望历时的二阶张量为 $T=\sum_e w_e\xi_e\xi_e^T/(2\sum_e w_e\tau_e)$。正则带上正二次分母使高阶误差相对趋零，统一法线展开迫使最大位移趋零时 $\operatorname{Tr}((dN)^*dN\,T)\to1$。若 $T=cI$ 为各向同性，则 $c=1/a(u)$。故精确标量法线时钟本身决定随宽度变化的时间尺度，一个全局常数转换无法在整个变宽体上给出同一各向同性度规扩散系数。这实际旋子路径记录及导出的时钟为后续谱模型给出共同几何域。

## 实际反射法线时间标架过程上的 RH 能量 {#ou-marked-normal-frame-rh}

`MODEL` 保持前述累积法线时间下的水平扩散。记 $a(u)=\|dN\|_g^2$、$p=f^m$，使用基密度正比于 $ap$ 且条件标架为 Haar 的平稳律 $\mu_e$。其正自伴 Hamilton 算子为 $H_0=-a^{-1}\mathcal L_H$。令 $\Pi$ 为切标架纤维上的条件 Haar 平均。实际水平输运以等距变换将进入标架送到最终标架，且基空间转移独立于进入标架，因此保持条件 Haar 并给出 $\Pi e^{-tH_0}=e^{-tH_0}\Pi$。精确有理旋子转移也直接满足此式。实际标架反射对易于这两个算子。

使用完整带符号出现律及导入 RH 定理所得绝对 Poisson 零点纵坐标律 $p_\lambda$。条件于持续标记 $\lambda$ 与固定增益 $\kappa>0$，以每单位实际累积法线时间速率 $\kappa\lambda$ 加入标架 Haar 刷新，保持实际基路径。其转移精确为

$$
P_{\lambda,t}=e^{-tH_0}\big[e^{-\kappa\lambda t}I+(1-e^{-\kappa\lambda t})\Pi\big].
$$

对易与投影恒等式使其为保持 $\mu_e$ 的强连续对称 Markov 半群。等价地，在独立 Poisson 标架重置事件之间沿实际随机平行输运运动。对标记律作直积分得非负 Hamilton 算子 $H_\lambda=H_0+\kappa\lambda(I-\Pi)$，保持实际反射商。故其平稳未来商观测的截面反射配对是平方条件范数。

有一个特定反射几何模式给出精确读数。令 $E_u$ 为单位子午场、$h_f=f'/f$。对标架观测 $F_g(x,F)=\langle g(u)E_u(x),Fe_j\rangle$（$e_j$ 为切列），实际水平生成元等于在标架上计算粗联络 Laplacian。在正交单位扭积标架中选取给定点处球面联络为零的角场 $E_i$。有 $\nabla_{E_u}E_u=\nabla_{E_u}E_i=0$、$\nabla_{E_i}E_u=h_f E_i$，且 $\nabla_{E_i}E_i$ 的子午部分为 $-h_f E_u$。对 $gE_u$，各角向二阶协变导数加方向修正贡献 $(h_f g'-h_f^2g)E_u$，径向贡献 $g''E_u$。故

$$
H_0 F_g=\left\langle a^{-1}(-g''-m h_f g'+m h_f^2g)E_u,Fe_j\right\rangle.
$$

几何特征模式方程及反射边界条件为

$$
-(p g')'+m p h_f^2 g=E a p g,\qquad g'(\pm L)=0.
$$

因权在正则带上光滑且有正上下界，在质量约束 $\int ap g^2=1$ 下由紧 $H^1$ 嵌入，带权最小化存在极小者。Rayleigh 值 $E$ 为正，因为零能量要求 $g$ 恒定且 $h_fg=0$，故 $g=0$。最低特征函数为正且偶：取绝对值保持能量，ODE 唯一性排除非负解的零点，Neumann 初值唯一性给出单重性，径向系数的反射对称性给出偶性。取有向约定 $J$ 翻转的切列 $e_j$。实际反射将 $E_u$ 送至反射点的负子午场，且 $SFJ$ 的所选携带列也换号，故观测为偶。若直接反射一个物理向量，则取奇特征函数以得到同样偶性。用条件 Haar 切列协方差 $I/d$ 将 $F_g$ 归一至单位范数。其纤维均值为零且 $H_0F_g=EF_g$。

对于正 Laplace 观测 $L_{\rm RH}(s)=\sum_\lambda p_\lambda e^{-s\lambda}$，该模式的平衡振幅为 $e^{-Et}L_{\rm RH}(\kappa t)$。重构的幺正振幅为

$$
\left\langle F_g,e^{-itH}F_g\right\rangle
=e^{-iEt}\sum_\lambda p_\lambda e^{-i\kappa\lambda t}.
$$

移去已确定的几何相位取实部，精确得到原书完整带符号零点余弦 $\sum_\lambda p_\lambda\cos(\kappa\lambda t)$。模式及其特征值采用实际体几何、随机法线输运和累积时钟。谱输入为完整临界线零点律。附加的刷新规则是物理动力学条件，其精确选取可由下列测试检验。

在固定标记下，令法线历时中的有界非负偶局部强度 $r_\lambda(u)$ 替换均匀速率。在纤维均值为零的扇区，新 Hamilton 算子为 $H_0+r_\lambda$。对归一特征模式记 $M_\lambda(t)=\langle F_g,\exp[-t(H_0+r_\lambda)]F_g\rangle$。若 $\nu$ 为其正谱概率测度，则每个 $t>0$ 满足

$$
M_\lambda(2t)-M_\lambda(t)^2=\operatorname{Var}_{\nu}(e^{-t\xi})\ge0.
$$

仅一个正 $t$ 的取等便迫使谱测度为一点，因为指数在有限非负能量上单射。故 $F_g$ 为 $H_0+r_\lambda$ 的特征向量，进而 $(r_\lambda-c)F_g=0$，其中 $c$ 为常数。Haar 条件 $|F_g|^2$ 平均正比于 $g^2/d$，在正则带上严格为正，故速率几乎处处为空间常数。单个 $t>0$ 的两个标记条件测试 $M_\lambda(t)=e^{-(E+\kappa\lambda)t}$、$M_\lambda(2t)=M_\lambda(t)^2$ 精确刻画强度 $r_\lambda=\kappa\lambda$。反之恒定该速率给出两式。此一次／两次历时等式区分实际法线历时中的速率。辅助度规 Brownian 时间的恒定速率在法线时间中正比于 $1/a(u)$，故不满足第二测试。更局部地，对原模式 $H_0 F_g=E F_g$ 定义 $d\eta=|F_g|^2d\mu_e$。因 $F_g$ 属于有界扰动 Hamilton 算子的定义域，谱二阶矩有限，由支配收敛 Taylor 展开得

$$
M_\lambda(2t)-M_\lambda(t)^2=t^2\operatorname{Var}_{\eta}(r_\lambda)+o(t^2).
$$

这里方差由 $\|(H_0+r_\lambda)F_g\|^2-(\langle F_g,(H_0+r_\lambda)F_g\rangle)^2=\operatorname{Var}_\eta(r_\lambda)$ 得出。相同初始斜率仍不能测出此方差。

隔离的刷新操作本身也有一次／两次作用判据。设紧致标架旋转群上的协变刷新为概率测度右卷积 $R_\nu b=\int U_g b\,d\nu(g)$。它是 Haar $L^2$ 上的收缩算子。若 $R_\nu^2=R_\nu$，Hilbert 空间的收缩投影为正交投影：对像向量 $y$ 与核向量 $z$，收缩性使任意标量 $c$ 均满足 $\|y\|\le\|y+cz\|$，故正交。对像向量 $b$，有 $\int\|b-U_g b\|^2d\nu(g)=2(\|b\|^2-\operatorname{Re}\langle b,R_\nu b\rangle)=0$。强连续性给出对每个支撑平移及支撑生成的闭子群 $G_\nu$ 的不变性。反之每个 $G_\nu$ 不变向量在像中。故 $R_\nu$ 是 $G_\nu$ 的 Haar 平均投影，在恒等元处测试连续函数即可识别测度。若支撑生成整个紧标架群，则幂等刷新精确为全 Haar。有限群载体亦适用。故完整隔离刷新一次／两次等式及生成支撑，连同模式的法线时钟一次／两次测试，给出了选取标记正动力学的显式条件。

## 实际法线时钟与 RH 谱的正路径 Gram {#ou-normal-path-rh-gram}

`MODEL` 取具有共同配准起点和终点的实际法线时钟路径 $\gamma_i$。令 $t_i\ge0$ 为各锐角法线边对数时钟之和，$T_i$ 为由度规联络所得实际切空间等距变换。使用共同已校准的 $d$ 维切标架。中心化完整带符号 Poisson 出现律宽度为 $b>0$，每个带符号零点纵坐标出现 $\gamma$ 的概率为 $A/(b^2+\gamma^2)$，其中 $A=b/Z_b(0)$，计入重数。令 $\Gamma$ 为此带符号标记、$\Lambda=|\Gamma|$、$C(s)=\mathbb E e^{i\Gamma s}=\mathbb E\cos(\Gamma s)$、$L(s)=\mathbb E e^{-s\Lambda}$。对共同正增益 $\kappa$ 定义

$$
K_{ij}=C(\kappa(t_j-t_i))\,\frac{\operatorname{tr}(T_i^*T_j)}{d},
\qquad
K^E_{ij}=L(\kappa(t_i+t_j))\,\frac{\operatorname{tr}(T_i^*T_j)}{d}.
$$

两者均半正定。在范数平方为 $\operatorname{tr}(M^*M)/d$ 的复化 Hilbert–Schmidt 矩阵空间上，其精确特征分别为 $e^{i\kappa\Gamma t_i}T_i$ 与 $e^{-\kappa\Lambda t_i}T_i$，按相应完整标记律积分。对共同均匀制备单位切向量 $V$，两次观测共享同一抽样标记时，由 $\mathbb E VV^T=I/d$，输运所得向量的内积均值也给出这些 Gram。带标记路径的复合将历时因子及有序切矩阵相乘。实际同时反射以同一环境等距变换搬运输入及输出校准并保持每个法线时间，因此两个核均不变。

在内积为 $24/25$、$23/41$、$552/1025$ 的有理实际直达／折行正交接头中，时钟均为 $t=\log(1025/552)$。相对切向旋转余弦为 $1559/1577$，三维不变迹读数为 $1565/1577$。故两实时特征距离由 Gram 元 $K_{DF}=1565/1577$ 决定，平方距离为 $\|\Phi_D-\Phi_F\|^2=24/1577$。Euclidean 特征距离平方为 $L(2\kappa t)\,24/1577>0$。旋转平面内的固定单位探针差为 $6/\sqrt{1577}$。标量历时等价与路径相关标架差别由此在显式正谱代数上共存。

这些核还直接连接原书素数平滑。令 $P_v(s)$ 为在 $\pm\log n$ 的双侧素数幂权重的方差 $v$ Gaussian 平滑，按可复合平滑窗口一节的约定去除极点与 gamma 项，得余项 $R_v(s)=-\sum_\gamma e^{-v\gamma^2/2}\cos(s\gamma)$。导入 RH 使频率为实数。由 $(b^2+\gamma^2)^{-1}=\frac12\int_0^\infty e^{-v(b^2+\gamma^2)/2}dv$，Poisson 律的绝对可和性允许对该整体余项积分，得到

$$
C(s)=-\frac{A}{2}\int_0^\infty e^{-b^2v/2}R_v(s)\,dv .
$$

在路径 Gram 中取 $s=\kappa(t_j-t_i)$。这是去除所述背景后与同一素数幂热平滑的精确连接，保持几何输运因子。积分作用于整体余项，其绝对控制由零点和及 Poisson 归一量给出。

两路径 Gram 还具有完全相同的零空间。对系数向量 $z$，将相同历时合并为不同值 $s$ 并令 $M_s=\sum_{i:t_i=s}z_i T_i$。若实时特征组合平方范数为零，则每个正权实际零点出现满足 $\sum_s e^{i\kappa\gamma s}M_s=0$。对不同时间，在固定数 $x=\exp(\kappa|s-r|)>1$ 应用 Landau 公式。由临界线 RH，$\sum_{0<\gamma\le Q}e^{i\kappa\gamma(s-r)}=O_x(Q)$，而正纵坐标出现数渐近于 $Q\log Q/(2\pi)$。展开平方范数并对这些出现取平均，不同时钟的交叉项皆趋零，对角项给出 $\sum_s\|M_s\|^2$，故每个 $M_s=0$。对 Euclidean 特征组合，将 $\sum_s e^{-\kappa\lambda s}M_s=0$ 除以最小时间的指数因子，令无界实际纵坐标趋于无穷，迫使最小时间的系数为零，归纳得所有 $M_s=0$。两 Gram 的逆向均直接成立。其秩遂为各不同时间组输运矩阵所张复空间维数之和。特别在任意非零实滞后 $\ell$，完整余弦满足 $|C(\ell)|<1$，因为取等要求全部带符号相位相同，与固定数 Landau 均值矛盾。

有限出现高度证书使用 $N_+(Q)$ 和不同时钟的相位和模除以 $N_+(Q)$ 的最大值的任意上界 $D_Q$，例如来自 [锐截断 Landau 估计](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff)。若有 $j$ 个不同时钟，未加权正纵坐标 Gram 对角为一，非对角模至多为 $D_Q$。由非对角行和界，在方括号为正时有

$$
z^*Kz\ \ge\ \frac{A N_+(Q)}{b^2+Q^2}\,[1-(j-1)D_Q]\sum_s\|M_s\|_{\rm HS}^2 ,
$$

其中 Hilbert–Schmidt 范数平方除以 $d$。该不等式仅保留截至 $Q$ 的正纵坐标出现。固定数估计保证对每个固定有限时间集总有某有限 $Q$ 使方括号为正。再由每组输运列映射单独验明的最小非零奇异值可得对应系数空间界，将时钟分离与标架校准条件数量化。

若截断完整带符号零点律并重新归一，遗漏概率为 $\epsilon_Q$，任一 Gram 元改变至多 $2\epsilon_Q$，因为各被积量的模至多为一。截断矩阵作为有限特征和仍半正定。由零点计数及分部求和，固定 Poisson 宽度下带权尾为 $O(\log Q/Q)$。在等时钟实时直达／折行实例中，每个保留零点的谱因子精确为一，故归一后的谱截断不会改变 $1565/1577$。路径到制备的映射、共同校准及携带标记规定所测量的谱或几何比较。

原始出现律上的实时分离还有锐的统一首项系数。对跨度至多为固定 $B$ 的 $j\ge2$ 个不同有效时钟 $b_i=\kappa t_i$，令 $\delta=\min_{i\ne k}|b_i-b_k|\downarrow0$，保持 $j,B$ 固定。定义 $\beta(u)=(\sin(u/2)/(u/2))^2$、$\tau(x)=(1-|x|)_+$。则 $\beta(u)=\int_{-1}^1\tau(x)e^{iux}dx$ 且 $0\le\beta\le1$、$u^2\beta(u)\le4$。令未归一光滑零点和 $Q_H(\nu)=\sum_\gamma\beta(\gamma/H)\cos(\nu\gamma)$，原始 Poisson 不同时钟特征 Gram 具有正形式比较

$$
[C(b_i-b_k)]\succeq\frac{A}{b^2+4H^2}[Q_H(b_i-b_k)].
$$

确实由标量界，每个出现的权至少为 $A\beta(\gamma/H)/(b^2+4H^2)$。该比较也适用于 Hilbert 值分组系数。

偶显式公式给出精确局部素数词典。对 $H>1/\log2$、$\nu>1/H$ 取测试 $h(t)=\beta(t/H)\cos(\nu t)$。按 Fourier 变换 $\hat h(v)=\int h(t)e^{-ivt}dt$，有 $\hat h(v)=\pi H[\tau(H(v-\nu))+\tau(H(v+\nu))]$。测试在每个固定水平带上整且二次衰减，$\hat h(0)=0$。在显式公式中插入实 digamma 项的积分表示，常数部分消失，振荡部分为 $-(2\pi)^{-1}\int_0^\infty e^{-u/4}\hat h(u/2)/(1-e^{-u})du$。由 $u=0$ 附近 $1-\cos(ut/2)\le\min(2,u^2t^2/8)$，绝对交换受 $\int |h(t)|(1+\log(2+|t|))dt<\infty$ 控制。在剩余积分中作替换即得精确公式

$$
Q_H(\nu)=2\beta(i/(2H))\cosh(\nu/2)
-\int_{-1}^1\tau(v)\frac{e^{-(\nu+v/H)/2}}{1-e^{-2(\nu+v/H)}}dv
-H\sum_{n\ge2}\frac{\Lambda(n)}{\sqrt n}\tau(H(\log n-\nu)).
$$

在对角项上指定 $H$ 使素数和消失。由 Stirling 公式，Archimedean 权在无穷处为 $\operatorname{Re}\psi(1/4+it/2)-\log\pi=\log(|t|/(2\pi))+O(t^{-2})$，其差在零点附近也可积。对尺度变化的对数积分用 $\int\beta=2\pi$ 得 $Q_H(0)=H\log H+O(H)$。取 $H=(1+\eta)/\delta$，其中 $\eta=(\log(1/\delta))^{-1/2}$。每个非对角正滞后满足 $\nu-1/H\ge\eta/H$，因此极点贡献在固定跨度上有界，digamma 积分为 $O_B(H/\eta)$，仅 $n\le e^{B+1}$ 贡献使素数和为 $O_B(H)$。固定 $j,B$ 时非对角算子范数为 $o(H\log H)$，故

$$
\lambda_{\min}[C(b_i-b_k)]\ge (A/4-o(1))\,\delta\log(1/\delta).
$$

作为对每个固定有限 $j$ 有效的常数，系数 $A/4$ 为锐。取等间隔有效时钟及原书尖点 $C(t)=1-(A/2)|t|\log(1/|t|)+o(|t|\log(1/|t|))$。令 $u_0=u_j=0$、$u_k=(-1)^k$（$1\le k<j$），$z_k=u_k-u_{k-1}$，则此向量和为零、平方范数为 $4j-6$，且通过相邻指标间切口求和有 $-\sum_{k,l}\bar z_k|k-l|z_l=2(j-1)$。其 Rayleigh 首项系数为 $A(j-1)/(4j-6)$，随 $j$ 增大趋于 $A/4$。在固定通常赤道点重复趋短有理锐角法线弧及其逆路，可实现这样的等间隔正时钟差。每次往返具有恒等相干输运及精确有理内积总时长，故同一锐性实例可位于实际路径载体。该界针对分组输运范数，系数空间条件数另含前述有限奇异值因子。

对固定非零滞后 $\nu$，当 $H$ 增大且窗口隔离该滞后时，最后求和若 $e^\nu$ 为素数幂则精确保留该共振，否则消失。对实际有理法线时钟，$e^\nu=X^{p/q}$，其中 $X>1$ 为约化正有理数，增益 $p/q>0$ 为约化有理数。它为素数幂整数当且仅当 $X$ 为单一素数的整数幂且指数被 $q$ 整除，由取 $q$ 次幂后的整数素因子赋值即得。因此精确乘法时钟为光滑观测 Gram 携带算术共振词典。这里采用指定路径特征上的同一完整 RH 出现律。

## 由实际标量路径等式选取持续零点标记 {#ou-normal-mark-persistence}

`ARGUED` 取正腿时 $t_1,t_2$ 的实际法线时钟可加双腿接头。存在腿时精确相等的通常有理坐标图实例。在 $A,B$ 取方向 $i$，旋量径向坐标为

$$
(x_A,y_A)=(20013224,10642257)/22666865,\quad
(x_B,y_B)=(3904,2697)/4745.
$$

在 $C$ 取 $(x_C,y_C)=(231,160)/281$，方向 $(287,24,24)/289$。令 $a=4745/4777$、$s=552/4777$，则 $a^2+s^2=1$。放大法线 $n_X=(-h_X,M_Xv_X)$ 的平方模均为二。精确有理算术给出 $N_A\cdot N_B=N_B\cdot N_C=a$ 及 $N_A\cdot N_C=a^2$。差 $n_C-a n_B=(0,0,s,s)$ 在 $B$ 纯横向，另一腿为子午方向。三个端点 $|h_X|<1/2$，故锐角大圆弧上正权弦组合归一后的单位法线第一坐标绝对值小于 $1/2$，处于正则带中。逆 Gauss 路径为真实体路径并在度规下正交接合。两条精确腿时均为 $t=\log(4777/4745)$，直达时为 $2t$。

使用实际完整绝对零点纵坐标 Poisson 律 $\mu$ 作为两腿制备 $\Lambda_1,\Lambda_2$ 与直达制备 $\Lambda$ 的边缘律，两腿间允许任意耦合。固定 $\kappa>0$，记 $b=\kappa t_1$、$c=\kappa t_2$ 及 $L(d)=\mathbb E e^{-d\Lambda}$。正直达振幅为 $L(b+c)$，折行振幅为 $\mathbb E e^{-b\Lambda_1-c\Lambda_2}$。令 $w=b/(b+c)$、$h(z)=e^{-(b+c)z}$。边缘律相同使其差精确为

$$
D=L(b+c)-\mathbb E e^{-b\Lambda_1-c\Lambda_2}
=\mathbb E[w h(\Lambda_1)+(1-w)h(\Lambda_2)-h(w\Lambda_1+(1-w)\Lambda_2)].
$$

严格凸性给出 $D\ge0$，取等当且仅当 $\Lambda_1=\Lambda_2$ 几乎必然。等腿实例中也有 $D=\frac12\mathbb E(e^{-b\Lambda_1}-e^{-b\Lambda_2})^2$。从非退化边缘独立抽样给出严格正缺差。因而一个可加接头的正标量一次／两次等价在该校准仪器内识别绝对纵坐标的持续性。对任意正 $M,d$，在 $\Lambda_i\le M$ 事件上由凸性下界 $h''\ge(b+c)^2e^{-(b+c)M}$，Jensen 缺差至少为 $(bc/2)e^{-(b+c)M}(\Lambda_1-\Lambda_2)^2$，故

$$
\Pr(|\Lambda_1-\Lambda_2|\ge d)\le
2\mu((M,\infty))+\frac{2D e^{(b+c)M}}{bc d^2}.
$$

固定宽度的实际 Poisson 尾为 $O(\log M/M)$，由此得到无需最小零点间距假设的有限精度测试。反之持续标记给出每个可加法线时钟接头的乘法标量振幅。

绝对持续性建立后，令带符号谱标记 $\Gamma_i=S_i\Lambda$、$S_i\in\{-1,+1\}$。在等腿实例上取 $b=\kappa t$，则折行余弦减直达余弦为

$$
D_R=\mathbb E[\cos(b\Gamma_1+b\Gamma_2)-\cos(2b\Lambda)]
=2\mathbb E[1_{S_1\ne S_2}\sin^2(b\Lambda)].
$$

在一个使所有支撑纵坐标满足 $b\lambda\notin\pi\mathbb Z$ 的增益上，余弦取等迫使带符号持续性。被排除增益构成可数集。对同一耦合制备采用两个比值无理的校准增益也足够，因为无正纵坐标同时共振。实时标量相位随后在任意可加接头的每条记录上相等。一个共振原子允许相反符号而仍有该余弦相等。正 Euclidean 测试及带符号去相位比较确定已校准标记耦合的两种性质。

完整隔离刷新等式还可通过单一有理对评分的三个精确总体期望测试。对 $SO(3)$ 有向标架取 $s(g,h)=(1+\operatorname{tr}(g^Th))/4\in[0,1]$，以及有理 $0<\eta<1$ 时的 $k_\eta=(1-\eta)s/(1-\eta s)$。评分在共同正交配准下保持且对有理旋转为有理量。对一次刷新律 $\nu$ 与两次刷新卷积 $\nu*\nu$，取独立配对 $X,X'\sim\nu$、$Y,Y'\sim\nu*\nu$，计算

$$
D_\eta=\mathbb E k_\eta(X,X')+\mathbb E k_\eta(Y,Y')-2\mathbb E k_\eta(X,Y).
$$

令实单位向量 $v(g)=(1,\operatorname{vec}g)/2$，满足 $v(g)\cdot v(h)=s(g,h)$。一致几何级数展开使 $D_\eta$ 等于 $(1-\eta)\sum_{r\ge1}\eta^{r-1}\|\int v(g)^{\otimes r}d(\nu-\nu*\nu)(g)\|^2$。故非负，取零迫使全部坐标多项式矩相等。紧群上这些多项式分离点，Stone–Weierstrass 给出两测度相等，逆向直接成立。结合生成支撑，由前述收缩投影证明，幂等刷新为全 Haar。对于相干带符号单位四元数群，同一论证使用 $s=(1+g\cdot h)/2$ 及 $v(g)=(1,g)/\sqrt2$，保持中心符号。该对评分为完整总体判据。有限个多项式矩本身不能识别 Haar 幂等性，因为在未测不可约次数上取正 Haar 密度扰动 $1+\epsilon\chi_l$ 可保持低次多项式矩，其卷积乘子却非幂等。有理评分通过收敛展开同时测试各次。

结合条件法线历时模式的两时刻测试，这些给出在所述实际体标架动力学中选取携带标记、隔离 Haar 刷新与标记速率的精确观测条件。实际的非交换路径切向输运仍是同一配准实验中的观测量。

## 等时钟块时刻的实际有符号中心转移 {#ou-actual-central-transfer}

`ARGUED` 采用[相干环路实验](appendix-a-actual-body-transport.md#ou-waist-central-refinement)的两条有理腰部路径，公共给定法线钟时长为 $\tau>0$。两者的终点位置、标量时长和终端投影切标架相同。令随路径携带的相干中心状态为 $\sigma\in\{-1,1\}$，中心符号为 $\chi$ 的路径使其更新为 $\sigma\mapsto\chi\sigma$。从完整临界零点 Poisson 出现律选取持续的绝对纵坐标 $\Lambda$，条件负号路径概率指定为

$$
p_\Lambda=\tfrac12(1-e^{-\kappa\Lambda\tau}),\qquad \kappa>0.
$$

这是给出经校准单块符号幅 $e^{-\kappa\Lambda\tau}$ 的唯一负号路径概率。在同一 $\Lambda$ 条件下，各块独立选取路径。中心初态公平时，条件转移矩阵对角元为 $1-p_\Lambda$，非对角元为 $p_\Lambda$，特征值为 $1,e^{-\kappa\Lambda\tau}$。它对称、随机且正。给定共同切口状态，点切反射形式为条件范数平方，链切形式由该正矩阵给出。对持续标记积分仍保持正性。块时刻的符号相关为

$$
\mathbb E[\sigma_0\sigma_n]=\mathbb E e^{-\kappa n\tau\Lambda}=L_{\mathrm{RH}}(\kappa n\tau).
$$

此转移的非负谱对数在符号模态上能量为 $\kappa\Lambda$，其重建酉演化的余弦给出所有实谱时间的完整带符号 RH 余弦律。纵坐标无界时，直积分上的谱对数一般无界。校准的路径选择律、持续标记、共同符号参考及块时刻确定了这一物理制备。上述正性适用于块切口观测代数。若包含指定路径的内部位置，还需可逆桥律与各切口正性检验。

对于 Regge 共切口扇区实验，在所选缝绕行上通过共同符号参考令经校准的相对符号 $Q_n=S_1(z_n)\operatorname{sgn}T_n$ 等于携带的中心状态 $\sigma_n$。每块先独立抽取公平符号 $s$，从 $S_1(z_n)=s$ 的扇区抽原生中点，再在符号为 $\sigma_n s$ 的 Regge 共切口扇区按既定律抽局部切片。于是 $\operatorname{sgn}T_n=\sigma_n s$，且 $Q_n=\sigma_n$ 逐次成立。给定整条中心状态路径与 $\Lambda$，不同块的联合观测独立。对同一切口扇区的两侧使用相同的条件核，逐块条件积分在站点反射形式中给出模方，在跨键形式中给出上文正转移矩阵的二次型。再对标记和切口扇区取正权平均，得到块切口正性。相对缝相关精确为 $L_{\mathrm{RH}}(\kappa n\tau)$。固定曲联络扇区有 $T_n=t_*S_1(z_n)Q_n$，$t_*=(31+3/\sqrt{10})/32$，故校准迹乘积 $\mathbb E[(S_1(z_0)T_0)(S_1(z_n)T_n)]$ 为 $t_*^2 L_{\mathrm{RH}}(\kappa n\tau)$。在指定的独立公平原生符号下，未经校准的迹乘积在 $n\ge1$ 时均值为零。

在选定绕行上，若两扇区的 Wilson 矩阵比较采用同一底层曲联络，且相差指定的平坦中心扭曲，则此注册给出 $H_sH_{\mathrm{ref}}^{-1}=\chi I$。两个矩阵需使用同一基点旋量标架。真实负号腰部环路在规则带中可缩，而平坦相对中心特征在可缩环路上恒为 $+1$，所以此特征所给的整体对应受到阻碍。有限的共同符号实验精确指定了可向相对 Regge 缝注册的曲率敏感几何比特。每个块上的纯中心转移保持 Spin 纤维的偶表示，对奇表示乘以 $e^{-\kappa\Lambda\tau}$。具有相同奇表示特征值的全 Haar 刷新也改变非常数偶模态，可用伴随表示矩阵系数区分。

## 反射偶的相干 Spin 模态与精确 RH 能量平移 {#ou-coherent-spin-rh-mode}

`ARGUED` 在反射对称的三维圆弧体紧规则带上，记 $\rho=\sqrt2u$、$N=\sin\rho+v\cos\rho$、$f(u)=(\sqrt2\cos\rho-1)/2$，法线时钟速率 $a=2+2\cos^2\rho/f^2$。令 $S_v=\exp[(\pi/2-\rho)v/2]$，于是 $S_v^2=N$。每个注册的有符号标架对有唯一全局形式 $(A,B)=(S_vq,\bar qS_v)$，$q\in\operatorname{Spin}(3)$。修正定向的空间反射作用为 $(A,B)\mapsto(\bar B i,i\bar A)$，是严格对合，在此规范中为

$$
(u,v,q)\mapsto(-u,v,-vqi).
$$

法线平面旋子的微分方程 $dA=(dN\bar N/2)A$ 给出 $dq=b(v\times dv)q$，$b=(1-\sin\rho)/2$。对三个坐标单位方向令 $X_i=e_i\times v$、$Y_i=e_i-v_i v$，水平场为 $H_i=(X_i,bY_iq)$。恒等式 $\sum_i X_i(Y_i)=0$、$\sum_iY_i^2=-2$、$vY_i=-X_i$、$\sum_i X_i^2(v)=-2v$ 及 $\sum_iX_iY_i=2v$（最后一项为四元数乘积）给出

$$
\sum_iH_i^2 q=-2b^2 q,\qquad
\sum_iH_i^2(vq)=-2(1-b)^2vq.
$$

对径向边界反射的可逆法线时间水平扩散，两正交径向扇区在 $L^2(af^2\,du)$ 中的 Hamiltonian 为

$$
H_-=-\frac{1}{af^2}\partial_u(f^2\partial_u)+\frac{2b^2}{af^2},\qquad
H_+=-\frac{1}{af^2}\partial_u(f^2\partial_u)+\frac{2(1-b)^2}{af^2}.
$$

由于 $u\mapsto-u$ 交换两算子，Neumann 条件下两正基态 $g_-,g_+$ 具有共同的严格正能量 $E$。规则紧区间的形式嵌入紧性给出基态存在性，标量常微分方程保证其正性。取 $g_+(u)=g_-(-u)$。四元数值观测量

$$
F_{\mathrm{spin}}=g_-q-g_+vqi
$$

为反射偶，关于 $q\mapsto-q$ 为奇，Haar 纤维均值为零。它是精确能量 $E$ 的非零模态，两个扇区正交来自 $\bar qvq$ 的 Haar 均值为零。其逐点符号分辨范围也可精确给出。当 $u>0$ 时，Wronskian $W=f^2(g_-'g_+-g_-g_+')$ 满足 $W'=-2\sin\rho\,g_-g_+<0$，且正径向边界 $W(L)=0$。故 $(g_-/g_+)'=W/(f^2g_+^2)>0$，而在零点比值为一。腰部之外两项模长不同。腰部上此观测量恰在 $q^{-1}vq=-i$ 时为零，此时反射本身将两个有符号状态等同，任何反射偶的状态观测均将其混叠。

给定持续的绝对纵坐标律 $\Lambda$ 及条件速率 $\kappa\Lambda$ 的全有符号 Haar 刷新，因 Haar 投影消除此模态且与水平扩散交换，其模态能量精确增加 $\kappa\Lambda$。条件欧氏标量为 $e^{-(E+\kappa\Lambda)t}$。在重建的实时间酉标量中消去几何相位即可得到完整 RH 余弦律。此结论使用指定的实际可逆法线时间扩散及独立规定的标记速率校准。

同一相干模态还给出精确的速率量化检验。归一化 $F_{\mathrm{spin}}$，取有界非负偶径向刷新速率 $r\in H^1$。在它的两个约化径向扇区中置 $K=H-E\ge0$，以 $d\eta$ 表示归一径向权重 $af^2(g_-^2+g_+^2)du$。由于 $KF_{\mathrm{spin}}=rF_{\mathrm{spin}}$，对基态常微分方程使用检验函数 $r^2g_\pm$，可得平移谱矩 $S_1=\int r\,d\eta$、$S_2=\int r^2d\eta$ 及

$$
S_3=\int [r^3+|r'|^2/a]d\eta.
$$

设 $M(t)$ 为未平移的归一模态振幅，$\Delta=M(2t)-M(t)^2$。用平移模态谱律的两个独立样本 $X,Y$ 表示，有 $e^{2Et}\Delta=\frac12\mathbb E(e^{-tX}-e^{-tY})^2$。比较积分斜率 $\int_Y^X e^{-ts}ds$ 与 $X-Y$ 得

$$
0\le \operatorname{Var}_{\eta}(r)-e^{2Et}\Delta/t^2
\le t(S_3-S_1S_2)\le tS_3.
$$

中间误差除以 $t$ 在 $t\downarrow0$ 时由控制收敛趋于 $S_3-S_1S_2$。对 $R>0$ 按 $\max(X,Y)\le R$ 分割，又得 $\operatorname{Var}_\eta(r)\le e^{2t(E+R)}\Delta/t^2+S_3/R$。任何正时长的精确等式 $\Delta=0$ 强制点谱律及常数速率。以上矩估计在固定已记录标记或明确有限矩预算下成立。对完整未截断 Poisson 纵坐标混合，即使空间速率为正比于纵坐标的常数，高阶矩也发散。
