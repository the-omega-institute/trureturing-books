# G.12 实际法线时间与相干标架动力学

## 有理赤道钟的正性扩散极限 {#ou-waist-log-diffusion}

`MODEL` 采用旋转圆弧体边界实际反射固定的二维横向赤道。点为射线 $q(\varphi)=[1+v(\varphi)]$，其中 $v(\varphi)=\cos\varphi\,i+\sin\varphi\,j$，体弧长坐标 $s=f_0\varphi$，$f_0=(\sqrt2-1)/2$。归一化旋量为 $(1+v)/\sqrt2$。对有理 $\varepsilon>0$，以各半概率用有理四元数 $1+\varepsilon k$ 或其逆作射影共轭。这是赤道上的可调有理连接门，保持有理射线。角增量为 $\pm\delta$，$\delta=2\arctan\varepsilon$。其归一化带符号端点内积为 $(1+\cos\delta)/2=1/(1+\varepsilon^2)$，故精确对数步钟与体弧长为 $\tau=\log(1+\varepsilon^2),\qquad \ell=f_0\delta.$

每 $\tau$ 个时间单位独立执行此类指令，初始取均匀方向测度。单步转移 $P_\varepsilon=(T_\delta+T_{-\delta})/2$ 为对称随机转移，其平方在时长 $2\tau$ 的双指令块端点给出精确链反射正性。实际反射逐点固定赤道。对 Fourier 模式 $e^{im\varphi}$，单步乘子为 $\cos(m\delta)$。对每一真实用时 $u\ge0$，含 $2\lfloor u/(2\tau)\rfloor$ 步的偶块转移在该模式趋于 $e^{-2m^2u}$，因为 $\delta^2/\tau\to4$。有限 Fourier 多项式在均匀 $L^2$ 空间稠密，故收缩性将强收敛推广到整个空间。极限 Markov 生成元为 $2\partial_\varphi^2=2f_0^2\partial_s^2$，即该时钟下实际圆赤道上的 Brownian 扩散。

有限有理制备逼近同一平稳律。取 $\varepsilon_n=1/n$，并取 $M_n$ 个相继有理旋转点且 $M_n\delta_n\to2\pi$，均匀抽样。由方向角 Riemann 和知其经验测度趋于均匀方向测度。后续独立步在每个有限指令数时有有限有理支集与二进概率。提升至实角后的有界增量不变原理给出向扩散的圆路径收敛。每用时方差 $\delta_n^2/\tau_n\to4$，独立对称增量的 $j$ 步和有四阶矩界 $3j^2\delta_n^4$。对分段线性角插值，此界及 $\delta_n\to0$ 给出紧性，而有限维特征函数为余弦乘子之积。极限平稳扩散具可逆 Markov 转移，故全位置未来代数的格点反射配对为 $\|\mathbb E[F\mid X_0]\|^2$，相应 Hamilton 量为 $-2\partial_\varphi^2$。

对每个有限步，在对数时钟内沿实际赤道插值具有速率 $f_0\delta/\tau\sim 2f_0/\varepsilon$，在扩散极限中发散。若将步钟改为固定有限弧长速率 $w$，其时长为 $f_0\delta/w$，则每用时方差趋于零。独立对称游走此时有恒定位置连续极限。非平凡扩散有二次变差且几乎必然非局部绝对连续，与全位置反射判据一致。

**联合带标记正模型与 RH 余弦读数。** 保留完整带符号、重数加权 Poisson 出现分布，并合并为绝对纵坐标概率 $p_\lambda$。采用持续标记 $\lambda$ 与固定增益 $\kappa>0$。在两个等内积方向上，共同倾斜 $e^{-\kappa\lambda\tau}$ 在归一化局部转移中消掉。一种指定可逆刷新规则以该概率执行局部步，否则刷新到均匀赤道测度。令 $\Pi$ 为均匀投影，则条件转移为

$$
P_{\varepsilon,\lambda}=e^{-\kappa\lambda\tau}P_\varepsilon+(1-e^{-\kappa\lambda\tau})\Pi.
$$

这是对称随机转移，且有偶块链正性。非恒定 Fourier 模式的单指令乘子为 $e^{-\kappa\lambda\tau}\cos(m\delta)$，故偶幂的用时极限在 $m\ne0$ 为 $e^{-u(2m^2+\kappa\lambda)}$。条件常量的乘子为一。对完整持续标记概率律用有界收敛得到 $L^2(p_\lambda\times\text{uniform})$ 上相应强连续半群。给定标记，此过程为带速率 $\kappa\lambda$ 的均匀刷新事件的平稳赤道扩散。标记与位置未来代数均由条件平方范数取得格点反射正性。非负 Hamilton 量在各非恒定模式上有对角能量 $2m^2+\kappa\lambda$，条件常量能量为零，定义域为能量加权平方可和，实时间延拓幺正。

单位模式 $F_m(\lambda,\varphi)=e^{im\varphi}$（$m\ne0$）的实时间系数为 $e^{-i2m^2t}\sum_\lambda p_\lambda e^{-i\kappa\lambda t}$。乘回几何相位 $e^{i2m^2t}$ 后取实部，就得到 $\sum_\lambda p_\lambda\cos(\kappa\lambda t)$。

这正是素数平滑章节使用的完整带符号 Poisson 零点余弦读数，其中导入的 RH 定理给出实际临界线零点输入。该刷新机制明确持续零点纵坐标如何进入正欧氏生成元。赤道度规与有理对数内积钟确定几何部分。刷新律及其增益为此模型的动力学输入，实际物理耦合选取仍需导出。

在指令历元上可进一步构造精确平稳的有限有理制备。取 $N\ge5$、$\delta_N=2\pi/N$，选取辐角递增的有理单位方向，其辐角 $\varphi_j$ 满足 $|\varphi_j-j\delta_N|\le\min(\delta_N^4,\delta_N/10)$，且 $\varphi_0=0$、$\varphi_N=2\pi$。有理立体投影点稠密，故这些选择均为有限。每边角度 $\Delta_j=\varphi_{j+1}-\varphi_j$ 的半角参数 $t_j=\det(v_j,v_{j+1})/(1+v_j\cdot v_{j+1})$ 为有理数。四元数 $1+t_j k$ 的共轭完成该精确有理边，反向使用其逆。其时钟 $\tau_j=-2\log\cos(\Delta_j/2)$ 与标称 $\tau_N=-2\log\cos(\delta_N/2)$ 相差 $O(\delta_N^5)$，因为 $\Delta_j=\delta_N+O(\delta_N^4)$，导数为 $\tan(\Delta_j/2)=O(\delta_N)$。两个邻边各以概率 $1/2$ 转移，在有限环上精确平稳可逆，偶数步分块精确为正。每个标称历时至多为 $T$ 的词，因 $\tau_N\asymp\delta_N^2$，其实际累加边时钟与标称时间误差为 $O_T(\delta_N^3)$。由有界增量 Brownian 不变原理及 $\delta_N^2/\tau_N\to4$，标称步时随机游走收敛。角位置嵌入误差统一趋零，确定性的时间替换误差亦趋零，故真实累加边时钟下有相同平稳 Brownian 极限。

纯局部插值的物理历时平稳律须采用按长度偏置的平稳边律，选取有向边的概率正比于时长，并在该边上均匀选取已经过的时间。由 $\tau_j/\tau_N=1+O(\delta_N^3)$，其边律以全变差收敛到均匀历元边律，位置与对应顶点相距至多 $O(\delta_N)$，得到同一平稳极限。每个有限网格的纯局部插值路径为非常数局部绝对连续路径，故物理截面处的全位置多项式反射形式违反前述判据。精确历元正性与 Brownian 极限的全位置正性是两个不同性质。有限等角有理环本身也不能有大阶数。若有理平面单位旋转的阶为 $m$，则由递推 $T_0=2,T_1=X,T_{m+1}=XT_m-T_{m-1}$，$2\cos\delta$ 满足首一整数方程 $T_m(X)-2=0$，故其属于 $\{-2,-1,0,1,2\}$，正弦有理排除 $\pm1$。可能的阶为 $1,2,4$。上述依边变化的有理连接子使任意角精度与精确历元平稳性共存。

对每个保留标记 $\lambda$，用与其精确刷新概率相差至多 $\tau_N^2$ 的有理概率，并在有限环上均匀刷新。得到精确有理对称随机转移。耦合每步选择所用的均匀随机数，在时段 $T$ 内任一刷新选择不一致的概率至多为 $O_T(\tau_N)$。取收敛于实际标记律的有限归一化有理制备，由截断及支配收敛得到有界柱观测期望收敛。局部邻边事件仍用其实际边时长，刷新事件以标称时长作为独立动力学规则。固定标记下刷新事件收敛为速率 $\kappa\lambda$ 的 Poisson 过程，时间替换保持固定时刻的极限，因为有界缩小区间中的跳跃概率趋零。

而且共同全模式谱律在旋转等变对称 Markov 半群中刻画此刷新机制。若每个 $m\ne0$ 的非恒定 Fourier 能量为 $2m^2+\kappa\lambda$，则在全部特征函数上相等推出半群为热半群乘以 $e^{-\kappa\lambda u}I+(1-e^{-\kappa\lambda u})\Pi$。对于总质量 $M$ 的有限对称角跳测度 $\nu$，共同位移要求对全部非零 $m$ 有 $\int(1-\cos m\theta)d\nu=\kappa\lambda$，由 Fourier 唯一性得 $\nu=\kappa\lambda\,\text{Haar}+(M-\kappa\lambda)\delta_0$。非负性要求 $M\ge\kappa\lambda$，零点原子对位置无影响。仅第一模式读数也可由速率 $\kappa\lambda/2$ 的反点跳跃得到，其仅使奇模式能量移动，或由条件 Brownian 系数 $2+\kappa\lambda$ 得到，其使模式 $m$ 移动 $m^2\kappa\lambda$。这些可逆正模型有相同第一模式 RH 余弦而有不同高模式预测。

## 哪些法向大圆弧仍是实际弧体的测地线？ {#ou-body-normal-geodesic-class}

`ARGUED` 用弧体 Gauss 映射拉回一条正则单位法向大圆弧。其逆 Gauss 像恰在经线和腰部赤道时为内在测地线。写 $N=(\sin\lambda,\cos\lambda\,v)$、$r(\lambda)=(\sqrt2\cos\lambda-1)/2$。大圆的虚部方向留在固定平面，因此非经向弧位于一个经纬截面。法向和实际截面度量分别是 $d\lambda^2+\cos^2\lambda\,d\varphi^2$ 与 $d\lambda^2/2+r(\lambda)^2d\varphi^2$。[实际法向旋子与正则带](appendix-a-arc-body-transport.md#ou-body-normal-bilateral-rotor-transport)

按单位法向速率参数化，记法向 Clairaut 常数为 $p=\cos^2\lambda\,\varphi'$，并令 $z=\cos\lambda$。逆像路径的实际速度平方为 $v_B^2=\frac12+\frac{p^2(1-2\sqrt2 z)}{4z^4}.$
实际 Clairaut 读数的平方为
$$
\left(r^2\frac{d\varphi}{d\ell_B}\right)^2
=\frac{p^2(\sqrt2 z-1)^4}{16[z^4/2+p^2(1-2\sqrt2 z)/4]}.
$$
当 $p\ne0$ 且 $z$ 变化时，该表达式无法在区间上保持常数。分子对 $z$ 的三次项和二次项均非零，分母中两项均为零。恒定纬度的法向大圆位于腰部，因为其第一坐标关于法向弧长满足单位圆简谐方程。$p=0$ 时，方向固定且逆像路径是经线。经线和腰部赤道都满足实际测地线方程。

若法向弧在纬度 $\lambda$ 以纬向切向出发，规定纬度增加为正，则初始实际测地曲率为 $k_g=-\frac{\sin\lambda}{2r(\lambda)^2}.$
该点的法向纬度加速度为 $-\tan\lambda$，法向速率到实际速率的换算为 $r(\lambda)/\cos\lambda$。按实际弧长计，实际测地线方程要求纬度加速度为 $2r'(\lambda)/r(\lambda)$。从换算后的加速度减去此量，再乘纬度坐标向量的长度 $1/\sqrt2$，得到所列曲率。分类和曲率针对正则度量。指定的逆 Gauss 弧仍实现精确法向旋子和法向钟比较。

## 实际边界上的一次与两次直角折行 {#ou-actual-boundary-joined-clock-calibration}

`ARGUED` 从同一点出发，一条路线斜行至腰部中央再折回，另一条沿子午线抵达腰部，沿腰部横走一段，再沿子午线折回。取实际边界 $g_B=du^2+f(u)^2g_{S^2}$ 的全测地大圆截面，宽度 $f(u)=(\sqrt2\cos(\sqrt2u)-1)/2$。在出发点和到达点都用同一规则定标架 $e_1=\partial_u,\ e_2=f^{-1}\partial_\varphi,\ e_3=k$，其中 $k$ 垂直于大圆平面且沿截面平行。记 $r=f(0),\ p=r/\sqrt2$。在 $0<a\le1/100$ 上有 $f(-a)>1/5>p$，定义半程的方位角和两端点

$$
\Phi(u)=\int_{-a}^{u}\frac{p\,dt}{f(t)\sqrt{f(t)^2-p^2}},\qquad
b=2\Phi(0),\qquad A=(-a,0),\quad B=(-a,b).
$$

**两条路线的直角。** $\Gamma_1$ 沿 $\varphi=\Phi(u)$ 到达 $C=(0,b/2)$，再沿 $\varphi=b-\Phi(u)$ 回到 $u=-a$ 的 $B$。第一段按弧长的速度满足 $\dot u=\sqrt{1-p^2/f^2},\ f^2\dot\varphi=p$，代入即得截面的测地线方程 $\ddot u=ff'\dot\varphi^2$。第二段是第一段反向后的方位角镜像 $\varphi\mapsto b-\varphi$，也是测地线。在 $C$，入射与出射单位切向量为 $(e_1+e_2)/\sqrt2$ 和 $(-e_1+e_2)/\sqrt2$，内积为零。$\Gamma_2$ 依次经过 $A,(0,0),(0,b),B$。两条子午线都是测地线，腰部大圆因 $f'(0)=0$ 也是测地线。两个接头依次将 $e_1$ 转到 $e_2$、将 $e_2$ 转到 $-e_1$，经过 $C$ 时保持直行。各段均在正则带内，每条完整路线都可在直角处局部缩短。[实际边界的标架与联络](appendix-a-arc-body-transport.md#ou-actual-body-holonomy-transport)

两条路线的长度分别为 $L_1=2\int_{-a}^0 f(u)\,du/\sqrt{f(u)^2-p^2}$ 和 $L_2=2a+rb$。在第一条路线的上行段，$du,d\varphi>0$，故 $ds=\sqrt{du^2+f^2d\varphi^2}<du+r\,d\varphi$。积分并加上镜像段即得 $L_1<L_2$。

**两只钟的标定。** 在静态乘积时空 $-c^2dt^2+g_B$ 中，$t$ 是外加时间，体的纵坐标是空间坐标。允许瞬时转向与静止等待，两路同时从 $A$ 出发。令 $\ell=L_1/c$、$h=L_2/L_1$。$\Gamma_1$ 以 $4c/5$ 行进，在 $C$ 停留 $W=\ell(h^2-1)$；$\Gamma_2$ 以 $ch/(h^2+1/4)$ 匀速行进。

前者的到达时刻为 $5\ell/4+W=\ell(h^2+1/4)=T$，固有时为 $3\ell/4+W=\ell(h^2-1/4)$。后者的行程时间也为 $T$，固有时 $\sqrt{T^2-(L_2/c)^2}$ 恰等于前者。

若两路都匀速且不停留，同时抵达将给出不同的 $\sqrt{T^2-(L_i/c)^2}$。这里的等价涵盖端点、到达事件、总固有时及用相同端点输入计算的 AXIOM-Ω 输出（例如端点堆平移）。太极 S 分界弧的恒速律有其自己的弧长标定。[S 弧的恒速标定](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-s-arc-calibration)

令 $t=\sqrt2\,a$、$x=b/2$。端点法线给出 $N_A\cdot N_C=N_C\cdot N_B=\cos t\cos x$ 及 $N_A\cdot N_B=\sin^2 t+\cos^2 t\cos(2x)$，故 $N_A\cdot N_B-(N_A\cdot N_C)(N_C\cdot N_B)=\sin^2 t-\cos^2 t\sin^2 x.$

在 $0<a\le1/100$ 时，$1/5<f(u)\le r$ 给出 $1/r\le\Phi'(u)<6$，故 $4a<x<6a\le0.06$。于是 $\sin x>x/2>2a>\tan t$，上式严格为负。三个内积均为正，取负对数得 $\tau_N(A,B)>\tau_N(A,C)+\tau_N(C,B)$。[法线重叠钟的定义](appendix-a-arc-body-transport.md#ou-body-normal-right-join-transport)

**沿两路输运同一支探针。** 平行向量角满足 $d\theta=-f'(u)d\varphi$。接头处连续复合输运，静止等待贡献恒等映射。$\Gamma_2$ 每段均有 $d\varphi=0$ 或 $f'=0$，故 $P_2=I$。$\Gamma_1$ 两段贡献相等，在共同端点标架中 $P_1=\operatorname{diag}(R(-J),1)$，其中 $R(J)e_1=\cos J\,e_1+\sin J\,e_2$。利用 $\arccos(p/f)$ 的导数得到

$$
J=2\int_{-a}^0 f'(u)\Phi'(u)\,du=\pi/2-2\arccos(p/f(a)),\qquad
\sin J=r^2/f(a)^2-1.
$$

取唯一满足 $f(a)=100r/\sqrt{10001}$ 的深度。宽度在正半带严格递减，而 $r-f(1/100)>1/80000>r-100r/\sqrt{10001}$（用 $1-\cos x\ge x^2/4$，$0\le x\le1$）。故 $0<a<1/100$，$J=\arcsin(1/10000)$。从 $A$ 沿 $\Gamma_2$ 去、逆 $\Gamma_1$ 回，比较算子为 $H=P_1^{-1}P_2=\operatorname{diag}(R(+J),1)$。用单位宽度梯度 $X=\nabla f/|\nabla f|=e_1$ 制备，沿 $e_2$ 读取，得 $\langle e_2,HX\rangle=+1/10000$，原路往返读零。实际过去—未来反射 $(u,\varphi)\mapsto(-u,\varphi)$ 将 $A$ 送至 $(a,0)$。反射处的自然标架中转角变为 $-J$，梯度变为 $-e_1$，沿 $e_2$ 的读数仍为 $+1/10000$。

**在 64 个门地址上读取该转角。** 把 $A$ 处的 $(e_1,e_2,e_3)$ 依次对准门立方体的 $(i,j,k)$，以 $H$ 的提升 $\cos(J/2)+k\sin(J/2)$ 作种子，对照种子为 $1$。记 $d=\cos J,\ s=\sin J$。遍历源、靶单位体对角线 $v=-u_b,\ w=u_a$，在隐去标签前记录 $w\cdot Hv$。展开前两坐标，若两对坐标的符号乘积相同，余弦项贡献 $\pm2d/3$，反之正弦项贡献 $\pm2s/3$。第三坐标贡献 $\pm1/3$。由此八个值 $(\pm2d\pm1)/3,\ (\pm2s\pm1)/3$ 各出现八次。恒等种子的分数 $1,1/3,-1/3,-1$ 的重数依次为 $8,24,24,8$。[无标签转角谱](appendix-a-hopf-fiber-clocks.md#ou-anonymous-gate-turn-spectrum)

按序匹配这两个谱，最大逐项差为 $2s/3$，最高八项均值差为 $2(1-d)/3$。两种种子允许相同的确定性闭误差半径时，完整余弦谱能保证区分当且仅当逐项误差半径小于 $s/3=1/30000$，单读均值时则须小于 $(1-d)/3$。在各自临界值，两份精确报告的中点可由任一种子产生。固定转角容差 $\delta=1/10$ 弧度，自身匹配的转角至多为 $J$，其余至少为 $\arccos(1/3)-J$。两种种子恰好通过同一组八个 $u_a=-u_b$ 标签，在任一共用地址分布下通过率都精确相等。

冻结定理 [@thm-ou-ch03-imported-rh] 给出实际非平凡零点的 $\operatorname{Re}\rho=1/2$，从而提供固定深度六素数估计所用的经典 RH 输入。先固定种子与容差，再按解析重数在高度 $Z$ 以内抽取正零点纵坐标，深度一时每个固定标签的权重为 $(1+O(1/\log Z))/64$。这个权重仅用于按地址抽样。完整谱要求在同一种子上遍历所有地址，单个零点只选出一个地址。要让 64 门原生执行这两条实际路线，还须给出端点制备、沿各段的门指令及其空间轨迹和时序。在原环境坐标中还有一个精确障碍：$e_2(A)=j$，而 $Hj$ 的 $j$ 分量是 $\cos J=\sqrt{99999999}/10000$，为无理数。原生双边门的四元数因子均为半整坐标，任何有限门词都会把 $j$ 送到有理坐标。[固定门词的六素数地址律](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words)

## 腰球面上的等长路线与转弯数 {#ou-waist-turn-count-by-transport}

两条路线若连起同一对端点，长度又相等，输运还分得清它们吗？边界反射 $u\mapsto-u$ 的不动球面是全测地的，半径为 $r_0=f(0)=(\sqrt2-1)/2$。用单位方向表示球面上的点，弧段角乘 $r_0$ 即为实际长度。取充分小的 $b>0$，记 $c=\cos b$、$s=\sin b$，沿大圆依次连接 $A=ci+sk$、$B=i$、$C=\cos(5b)i+\sin(5b)j$、$D=cC+\sigma sk$，其中 $\sigma=\pm1$。三腿的角长为 $b,5b,b$，两处都转直角。端点余弦为 $H=A\cdot D=c^2\cos(5b)+\sigma s^2$。若在同一对端点之间只转一次直角，可令两腿角长 $p,q$ 满足 $p+q=7b$、$\cos(p-q)=2H-\cos(7b)$。对充分小的 $b$ 有 $\cos(7b)<H<(1+\cos(7b))/2$，故可取 $0<p,q<\pi/2$ 且 $\cos p\cos q=H$。以它们为直角边的球面三角形具有所需的端点张角，旋转即可将首末点分别放到 $A,D$。两条路线的实际长度都是 $7br_0$，端点法向钟均为 $-\log H$。在静态乘积时空中以相同恒速行进，经过的坐标时间与固有时间也分别相等。

换到[两腿均钝时的反演及误差界](ch03-s04-s02-four-leg-orthogonal-routes.md#thm-ou-obtuse-clock-inverse)，可用零点高度标定单弯参考路线。另作一条同样遵循球面直角三角关系的钝弧路线。取素数 $p_0<q_0$ 与正零点高度 $\gamma>\log q_0$，则两腿均为钝弧。以此标定 $P=\pi-2\arctan(\log p_0/\gamma)$、$Q=\pi-2\arctan(\log q_0/\gamma)$，总角长为 $L=P+Q$，端点夹角为 $\eta=\arccos(\cos P\cos Q)$。固定此 $L$ 时每单位中心角误差的局部放大率是 $\sin\eta/\sin(P-Q)$，每单位端点内积误差的放大率是 $1/\sin(P-Q)$。取 $p_0=2,q_0=3$，在第 256 个正零点，前者约为 $3.20372$。[角度与内积的误差推导及算例](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7334526376)

沿实际走过的每一腿平行输运出发单位切向，再与抵达单位切向取内积。一转路线在拐角处正交，读数为零。三腿路线上，输运向量到 $B$ 时为 $-k$，沿中腿保持不变，最后一腿从 $C$ 沿 $\sigma k$ 出发，故读数为 $-\sigma$。即使只读取绝对值，闭加性误差半径小于 $1/2$ 时仍能辨别两条路线。若腰球面切平面中每个直角的角误差至多为 $\epsilon$，且各腿仍是测地线，则在 $0\le\epsilon\le\pi/4$ 时，一转读数绝对值至多为 $\sin\epsilon$，二转至少为 $\cos(2\epsilon)$。在平行标架中相加各次有向转角即得这两个界。当 $\epsilon<\pi/6$ 时，两类读数分离。仪器若改读沿途的径向法线，可在另一对同端点等长路线中比较[单个阈值位被抹去的界](appendix-g-fixed-clock-shutters.md#ou-waist-radial-bit-erasure)与[五次曝光解除配对后的判别界](appendix-g-fixed-clock-shutters.md#ou-waist-radial-unpaired-five-shutters)。

**用零点纵坐标触发快门（MODEL / ARGUED）。** 取两外腿同侧、角长依次为 $(\epsilon,2w,\epsilon)$ 的二转路线，其中 $\epsilon=\arctan(1/5)$、$w=\arctan((1+\sqrt2)/5)$、$P=\epsilon+w$。端点内积为 $\cos^2 P$，所以角长为 $(P,P)$ 的一转直角路线可以匹配两端点，并在同一恒速下等时走完。令四元数轴 $i$ 垂直于端点平面。对瞬时径向单位法线 $q$，用 $U=(1+i+j+k)/2$、$V=(1-i-j+k)/2$ 作双侧门，取 $Uq\bar V$ 的标量部与向量部平方范数中的较小值作为记忆份额。由临界线定理 [@thm-ou-ch03-imported-rh]，每个非平凡零点的实部为 $1/2$。取 $Y=10^{12}$。对 $Y<\gamma\le2Y$ 的每次零点出现等权，二转路线在相位 $s=\gamma/Y-1$ 曝光，一转路线在 $\phi(s)$ 曝光。严格递增快门 $\phi$ 固定两端，偏移至多 $0.28$，利普希茨常数至多 $0.07Y$。由零点计数，快门穿越 $\phi(s)=1/2$ 的内点距某次触发至多 $7/(2Y)$，故该次曝光的实际相位距行程中点至多 $0.245$。记 $K=(1+\cos^2 P)/2$，沿大圆插值得一转路线的这次份额至少为 $\sin^2(0.51P)/(2K)$，二转路线的最大份额至多为 $1/(26K)$。即使两路每次曝光各有至多 $0.001$ 的加性读数误差，所报最大值仍相差 $0.015$ 以上。擦去曝光标签后，两份完整的份额直方图仍可区分路线。[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [零点计数界](https://doi.org/10.1016/j.jnt.2021.06.032) · [算例推导与快门界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7349223361)

还可以让两次实验从同一根指针出发。在腰球面的同一起始切平面中选定一个单位向量，比较它沿两路抵达同一端点后的方向。将每条路线沿同一条直达测地线闭合，按 Gauss–Bonnet 公式，围成的有向球面面积除以 $r_0^2$ 就是指针的额外转角。更一般地，设二转路三腿的角长 $A_1,B_1,C_1$ 均正，总和 $L<\pi$，并且存在同端点、同总长的一转路。依次记一转、二转路额外转角的绝对值为 $E_1,E_2$，则严格有 $E_1>E_2$。记端点张角为 $D$，取 $F(E)=\cos(D/2)[\cos(E/2)-\sin(E/2)]$。两腿的旋子乘积给出 $F(E_1)=\cos(L/2)$。三腿乘积给出的差 $F(E_2)-\cos(L/2)$ 有两种取值，分别是 $2\cos(B_1/2)\sin(A_1/2)\sin(C_1/2)$ 和 $\sin(B_1/2)[\sin((A_1+C_1)/2)-|\sin((A_1-C_1)/2)|]$。两式均严格为正，而 $F$ 在这些转角的范围内严格递减。将一转路取镜像，指针可得的两种夹角为 $E_1-E_2$ 与 $E_1+E_2$。在上例中，较小夹角在 $\sigma=+1$ 时为 $b^2+O(b^4)$，在 $\sigma=-1$ 时为 $5b^2+O(b^4)$。[旋子乘积推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7313026427) · [独立球面面积计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7313113855)

把每段角长除以二，可把上述转角比较写成两个实分量的不等式。记 $\Phi(x,y)=2\arctan(y/x)$，$S=(\cos p\cos q,\sin p\sin q)$。二转路同向转弯时取 $\sigma=+1$、$T=(\cos b\cos(a-c),\sin b|\sin(a+c)|)$，异向转弯时取 $\sigma=-1$、$T=(\cos b\cos(a+c),\sin b|\sin(a-c)|)$。

::: {.theorem #thm-ou-waist-spin-angle-order title="等半径旋子与两条路线的转角" lean="D5/S3/Geometry/WrappedGyroscope/WaistSpinGap.equal_radius_angle_order D5/S3/Geometry/WrappedGyroscope/WaistSpinGap.waist_spin_strict"}
设 $s=(x,y)$、$t=(u,v)$，其中 $x,u>0$、$y,v\ge0$、$x^2+y^2=u^2+v^2$。则 $\Phi(t)<\Phi(s)$ 当且仅当 $x-y<u-v$。对于上述 $S,T$，若 $a,b,c>0$，$p,q<\pi/2$，$p+q=a+b+c$ 且 $\cos(2p)\cos(2q)=\cos(2a)\cos(2b)\cos(2c)+\sigma\sin(2a)\sin(2c)$，则 $\Phi(T)<\Phi(S)$。
:::

::: proof
在同一半径的第一象限中，分量差越小，斜率越大。端点等式给出两个旋子半径相同，等长条件和正弦、余弦的加法公式给出所需的分量差次序。完整证明由 Lean 内核检查。
:::

若两路使用同一条腿，能否用同一套有理刻度匹配总长与端点？设三腿半角正切依次为 $a,b,c$。记 $C(x)=(1-x^2)/(1+x^2)$、$S(x)=2x/(1+x^2)$，以 $\sigma=\pm1$ 记录两次同向或异向转弯。写 $C_a=C(a)$、$S_a=S(a)$，其余下标同理。三腿的端点余弦是 $T=C_a C_b C_c+\sigma S_a S_c$。等长两腿路若保留第一条外腿，其端点余弦为 $U=C_a(C_bC_c-S_bS_c)$；若保留中腿，则为 $V=C_b(C_aC_c-S_aS_c)$。

::: {.theorem #thm-ou-cayley-shared-leg-gap title="共用一腿时的端点余弦差" lean="D5/S3/Geometry/WrappedGyroscope/CayleySharedLegGap.shared_leg_criterion D5/S3/Geometry/WrappedGyroscope/CayleySharedLegGap.equal_setting_gap"}
设 $a,b,c\in\mathbb Q$、$0<a\le1$、$b>0$、$c\ne0$。则 $U-T=-S_c(C_aS_b+\sigma S_a)$，$V-T=-(C_b+\sigma)S_aS_c\ne0$。$U=T$ 当且仅当 $\sigma=-1$ 且 $S_a=C_aS_b$；此时存在面积为一的正有理直角三角形。等参数恒等式的代数定义域更广。对任意 $p\in\mathbb Q$，取 $a=b=c=p^{-1}$、$\sigma=-1$，令 $g(p)=U-T$，约定 $0^{-1}=0$。则 $g(p)=8p^2/(p^2+1)^3$，且对任意 $q\in\mathbb Q$、$q^2\ge p^2$，有 $\frac{8}{q^2+1}\le 8-q^4g(q)\le\frac{24}{p^2+1}$。
:::

::: proof
展开两个端点差。在外腿匹配时，$t=S_b>0$、$X=1/C_a$、$Y=|C_b|$ 满足 $X^2=1+t^2$、$Y^2=1-t^2$。两条直角边 $(X+Y)/t,(X-Y)/t$ 与斜边 $2/t$ 给出所需三角形。取相同刻度时，令 $s=q^2/(1+q^2)$，则 $8-q^4g(q)=8(1+s+s^2)/(q^2+1)$，其中 $0\le s\le1$。完整证明由 Lean 内核检查。
:::

费马的面积定理排除上述有理三角形，因而排除有理刻度下的外腿精确匹配。取 $p=5$ 时两路余弦仍相差 $25/2197$；当 $|p|$ 增大，差值的四阶系数趋于 $8$。[费马的有理直角三角形定理](https://kconrad.math.uconn.edu/blurbs/ugradnumthy/congnumber.pdf)

随机输入也能标定相对自旋。素数壳的四阶矩给出末端线保真度，带符号的次序差还能约束共同输入的朝向。[素数壳标定与原生门读数](appendix-g-waist-spin-calibration.md) 推导了这些读数的分辨界。

这个角差也有一个全程可按分数核对的算例。取三腿角的半角正切为 $(1/18,1/21,11/24)$，两外腿伸向同侧。取两腿角的半角正切为 $(1/3,3/14)$，两条路线的总角半角正切均为 $23/39$，端点内积均为 $748/1025$。在上文的 $i,j,k$ 坐标中，从两路共同的初始单位指针 $j$ 出发。两腿路线选取端点两侧的两个镜像折点时，与三腿路线的终端指针弦距平方分别为 $17056900/1895470369$ 和 $1764/48841$。取后一个折点，两个角向指针的内积为 $c=1-(1764/48841)/2=47959/48841$。[有理顶点与逐腿输运](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7314121004) · [用闭合路径的球面面积核对弦距](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7314184348)

`MODEL / ARGUED` **共用续程上的子午份额。** 起点把指针改为 $(m+j)/\sqrt2$，其中 $m$ 是沿带符号子午弧长 $r$ 增大的单位方向。腰面上 $f'(0)=0$，两路都保持子午分量，故会合时子午分量的平方同为 $1/2$。若要实际记录该读数，可用相同制备另做一轮，让用于续程的全指针保持完整。以单转路线到达时的单位角向分量定一次共用方向 $a$。两路从会合点沿子午线到 $r=-\arcsin(3/5)/\sqrt2$，沿 $a$ 指定的大圆方向在该纬面走过角距 $5\pi/12$，再沿子午线回腰面。[弧体联络](appendix-a-arc-body-transport.md#ou-actual-body-holonomy-transport)

该纬面上 $f'(r)=3/5$，故 $(m,a)$ 平面内的平行输运转角为 $-\pi/4$。终点取同一条子午记忆直线，读数为 $(x_m+x_a)^2/2$，其中 $x_m,x_a$ 是会合时在共用标架中的分量。代入两路的 $x_m=1/\sqrt2$ 和各自的 $x_a=1/\sqrt2,c/\sqrt2$，得到子午份额 $1$ 和 $(48400/48841)^2$。按同一恒定实际速率通过原路线和共用续程时，两路仍同时到达。在静态乘积时空中，取共同速率低于光速，两路固有时也相等。`NUM` 若把共用方位从单转路线的角向指针改到两路角向指针内角平分线朝二者之差偏转约 $60.05006^\circ$ 的方向，在原纬面上走过相同角距，这对固定指针的份额差就从约 $0.01797707$ 增到约 $0.12325192$。这是固定角距下该对指针的最大差。对共用等距续程 $T$，取会合时的子午直线为第一条线，把终点子午直线用 $T^{-1}$ 拉回为第二条线。在上述纬面算例中，两线夹角是 $\pi/4$。若在会合点制备 $(m+a)/\sqrt2$ 与 $(m-a)/\sqrt2$，两者初始份额同为 $1/2$，终点份额恰为 $1$ 和 $0$，达到了上界。[共用方位标定](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7333204833) · [续程推导与有理数复核](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7329961579)

::: {.theorem #thm-ou-equal-share-continuation title="同读指针在共用续程后的最大份额差" lean="D5/S3/Geometry/ProjectionRange/EqualShareContinuation.equal_share_gap"}
在三维实欧氏空间中，单位指针在线上的份额是其正交投影的平方范数。取两条直线，无向夹角为 $\beta\in[0,\pi/2]$。在第一条线上份额相同的所有单位指针对中，第二条线上份额之差的绝对值有可达最大值。当 $0\le\beta\le\pi/4$ 时为 $\sin(2\beta)$，当 $\pi/4\le\beta\le\pi/2$ 时为 $1$。每对同读指针都保持同读，当且仅当 $\beta=0$。
:::

::: proof
取两条直线的单位方向 $m,n$。把一根指针反向不改变两次份额，所以可令 $m\cdot x=m\cdot y$。平行指针的份额差为零。其余情形将 $x-y,x+y$ 归一化，得到相互正交的单位向量 $q,p$，且 $q\perp m$。由 $\|x-y\|\|x+y\|\le2$，终份额差至多为 $2t\sqrt{1-t^2}$，其中 $t=|n\cdot q|\le\sin\beta$。此式在 $t=1/\sqrt2$ 之前递增、之后递减。要取到上界，在 $m^\perp$ 内选单位向量 $q$ 使 $n\cdot q=\min(\sin\beta,1/\sqrt2)$，沿 $n$ 在 $q^\perp$ 上的投影取单位向量 $p$，再令 $x=(p+q)/\sqrt2$、$y=(p-q)/\sqrt2$。两者初份额相同，终份额差达到所给最大值。完整证明由 Lean 内核检查。
:::

`MODEL / ARGUED` 若只知道初始两个真实份额之差的绝对值至多为 $e\in[0,1]$，令 $k=\cos(2\beta)$。当 $e<k$ 时，可达的最大终份额差为 $ek+\sqrt{1-e^2}\sin(2\beta)$。当且仅当 $e\ge k$ 时最大值为 $1$。[有初始容差的锐界](lean:D5/S3/Geometry/ProjectionRange/ProjectionToleranceEnvelope.tolerance_envelope) 两个仪器各自的绝对误差至多为 $\delta$ 并报告同一数值时，可以取 $e=\min(1,2\delta)$。反过来，若真实份额相差至多 $2\delta$，报告两者中点即可同读。取 $\cos\beta=12/13$、$\sin\beta=5/13$、$\delta=7/50$，最大终份额差从精确同读时的 $120/169$ 变为 $3713/4225$。[误差模型和有理算例](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7333112356) 现在回到从 $(m+j)/\sqrt2$ 出发、分别沿单转和双转路线到达的两根指针。在会合点以单转路线的单位角向分量为 $a$，取同时垂直于 $m,a$ 的单位向量 $b$，用共用正交标架 $(m,a,b)$ 读两路。两指针沿 $a$ 的分量分别为 $1/\sqrt2$ 和 $c/\sqrt2$。由经典 RH，零点 $\rho=1/2+i\gamma$ 的凯莱相位 $z_\gamma=1-1/\rho$ 在单位圆上。设仪器在两路上采用相同的标定，沿测量行 $(\Re z_\gamma,\Im z_\gamma,0)$ 取分量的平方，并对首对共轭零点等权平均。正负纵标抵消交叉项，单转减双转的平均读数差为 $(1-c^2)(\Im z_{\gamma_1})^2/2$。`NUM` 用首个正纵标的区间传播该式，所得差介于 $0.00008934780$ 与 $0.00008934783$ 之间。[经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [凯莱判据](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-fejer-gap) · [首个正纵标的区间](appendix-a-window-cutoffs-and-path-memory.md#ou-app-two-axis-weight-recovery) · [谱读数复核](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7329961579)共用续程也可以由抵达后的控制来实现。若仍只在最后测量，同一根完整指针上的[两次凯莱转动](appendix-g-zero-pis-signed-pointer.md#ou-waist-pointer-reused-cayley-sign)能读出复用的共轭符号所留下的相关。

现在回到腰面，保持一转路线与初始角向指针作为参照，分别观测两种镜像的两转路线。把每种镜像的末端单位角向分量与参照路线的末端单位角向分量比较，取这两个夹角中的较小者。在上面的几何中，两种一转参照给出的两项原始夹角约为 $(0.09489745,0.19033241)$ 弧度和次序相反的一对。任选一个固定的一转参照，反演读数都是较小值 $\delta\approx0.09489745$。前文固定三段路线与第二拐角参照的单次比较给出较大值，其余弦 $47959/48841$ 供延拓读数使用。较小角能确定两转弯路线的哪段长度？固定一转弯参考的角长 $P,Q>0$、总角长 $L=P+Q<\pi$ 与端点余弦 $H=\cos P\cos Q$。用同一初始指针读两种镜像的较小端点夹角 $\delta=E_1-E_2$，其中 $E_1=2\arctan(\tan(P/2)\tan(Q/2))$。令 $c=\cos(L/2)$，$f=\sqrt{(1+H)/2}$，$x=f\cos((E_1-\delta)/2)$，$y=f\sin((E_1-\delta)/2)$。设三段角长为 $A,B,C$，外段同侧取 $\sigma=+1$、异侧取 $\sigma=-1$。旋量乘积给出 $\cos(B-L/2)=c+2g$，其中同侧取 $g=y$、异侧取 $g=x-c$。这给每种符号至多两个 $0<B<L$ 的根。对同侧根取 $d=2\arccos(x/\cos(B/2))$，对异侧根取 $d=2\arcsin(y/\sin(B/2))$。保留实数解 $0\le d<L-B$，两外段由 $(L-B\pm d)/2$ 配成一对。代回旋量坐标即可验证每个保留解都能实现。[四支重建与可行性条件](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7317908150)

$\tan(P/2)=1/3$、$\tan(Q/2)=1/8$、$\delta=E_1/500$ 时，按递增次序得到 $B=0.24791204,0.24874327,0.64346783,0.64429906$ 弧度，外段符号依次为 $+,-,-,+$。这个歧义可用另一纬面上的读数解决。把四条角路线放在同一正则纬面 $0<t=f'(u)<1/\sqrt2$，配准角向和子午线标架，以腰面输运 $U(0)$ 为基准读 $U(0)^{-1}U(t)$。在从恒等元连续选取的四元数提升中，量标量部 $W$ 及沿起点子午线的向量分量绝对值 $Z$。逐段相乘得 $W=\cos(tB/2)\cos(t(A-\sigma C)/2)$、$Z=\sin(tB/2)|\sin(t(A+\sigma C)/2)|$。当四根互异且 $0<\delta<E_1$ 时，$W_4>W_1>W_2=W_3$ 且 $Z_3>Z_2$。在上例的 $t=1/2$，三处严格差分别约为 $4.8182,2.8720,4.7816$ 个 $10^{-7}$。所以中段被确定，两外段的交换和整体镜像仍被保留。[全体正则斜率的比较](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7318134443) · [空间旋转矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7318636254)

端点情形 $\delta=E_1$ 意味着两转弯路线与端点间的劣大圆弧有相同的腰面输运。要按零点高度校准参考路线，用 [@thm-ou-ch03-imported-rh] 的正零点纵坐标 $\gamma$，取素数 $p,q$，令 $a=\log p$、$b=\log q$、$P=2\arctan(a/\gamma)$、$Q=2\arctan(b/\gamma)$，并要求 $\gamma^2>ab$。两外段须异侧且等长。中段方程 $f=\cos(B/2)\cos((L-B)/2)$ 有解恰在 $2\sqrt2\,|a-b|(\gamma-ab/\gamma)+(a-b)^2-4ab\ge0$ 时。严格大于零时有互补两根 $B$ 和 $L-B$，两根的 $W$ 相同且 $Z=0$。改量相对旋转轴与直接大圆弧转轴的锐夹角，两根给出不同的方位。在 $(p,q)=(2,3)$ 的第 256 个正零点、$t=1/2$ 时，方位差约为 $1.7865754\times10^{-7}$ 弧度。[素数校准的零旋转判据](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7317995071) · [端点轴方位的严格比较](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7318239629) 固定腰面有向闭路角后，定向极投影可在一个标定纬面上逐路辨认八条候选。[八路算例及零旋转对照](appendix-a-waist-design-corrections.md#ou-waist-signed-latitude-readout)

在球腰上，取两条外段角长相同的路线。对素数 $p\ge5$，取 $A=2\arctan(1/p)$、$B=\arcsin(\tan A)$，比较一次直角转弯的 $(A,A+B)$ 与两次异向直角转弯的 $(A,B,A)$。这里 $A$ 的半角正切为有理数，$B$ 由实数关系 $\sin B=\tan A$ 标定。此关系使两条路线的起终点夹角余弦相同。固定起点后，绕其径向轴旋转其中一条路线，即可使终点重合，其短弧也随整条路线转动。两条路线的总角长均为 $2A+B$，用相同恒定速率走完便有相同的行进时间。两转弯路线的外腿相等，腰面输运与直接大圆弧一致。一次转弯多出的指针角为 $E_p=2\arctan[\tan(A/2)\tan((A+B)/2)]=4p^{-2}+O(p^{-4})$。

把到达切指针记为单位纯虚四元数 $u$，在 64 个等权双侧门上测 $F_{ab}(u)=\operatorname{Re}(A_a u\overline{B_b})^2$，其中 $A_a=(1+a_1 i+a_2j+a_3k)/2$，$B_b$ 同理，各符号均取 $\pm1$。忽略地址时，每条路线的一次二元点击成功率都是 $1/4$。保留标签则可比较同一门的两种条件成功率。令 $M=uu^{\mathsf T}-vv^{\mathsf T}$，逐门计算平方差的均值 $K=(\|M\|_F^2+\sum_i M_{ii}^2)/16$，因此 $\sin^2(E_p)/8\le K\le\sin^2(E_p)/4$。取两条门坐标轴张成的切平面，以第一轴为角度零点、朝第二轴为正向，把两指针登记为 $\theta,\theta+E_p$，得 $K_p=\sin^2(E_p)[1+\sin^2(2\theta+E_p)]/8$。在各素数处使用同一登记角，由素数定理 $\sum_{p\le x}\log p=x+o(x)$ 分部求和，可得 $X^3\sum_{X<p\le2X}(\log p)K_p\to7(1+\sin^2(2\theta))/12$。这里比较每个地址的条件概率，需要多次点击才能估计平方差。[球腰输运、64 门恒等式与素数窗](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7320436559)

若仪器能单独保留一个门地址，还可问最大的概率差至少有多大。把对称无迹实矩阵 $M$ 的对角元记为 $x,y,z$，其余三个独立元记为 $a=M_{12},b=M_{13},c=M_{23}$。这些地址在矩阵元上定义八种不同的线性形式。给定 $M$ 时，它们的取值可以重合。八种形式为 $0,x,y,z$ 及 $(a+b+c)/2,(a-b-c)/2,(-a+b-c)/2,(-a-b+c)/2$，各占八个地址。记 $P$ 为这八项绝对值的最大值、$K$ 为平方均值、$D=x^2+y^2+z^2$、$H=\lVert M\rVert_F^2$。

::: {.theorem #thm-ou-eight-waist-readout-peak title="八种读数的能量与峰值" lean="D5/S3/Geometry/WrappedGyroscope/EightRowWaistFrame.readout_energy_peak D5/S3/Geometry/WrappedGyroscope/EightRowWaistFrame.block_extremizer"}
对每个这样的 $M$，有 $K=(H+D)/16$ 且 $H\le10P^2$。后一式取等当且仅当对角元是 $(P,0,-P)$ 的排列、$(|a|,|b|,|c|)$ 是 $(2P,0,0)$ 的排列。对任意实数 $t$，左上角块为 $\bigl(\begin{smallmatrix}t&2t\\2t&-t\end{smallmatrix}\bigr)$、其余元为零的矩阵满足 $H=10t^2$、$P=|t|$；每个满足 $H=10t^2$ 的无迹对称矩阵均有 $P\ge|t|$。
:::

::: proof
四个带号和平方相加，混合项消去。由对角元和为零可得 $D\le2P^2$，四个带号读数则给出 $|a|+|b|+|c|\le2P$，故 $H=D+2(a^2+b^2+c^2)\le10P^2$。追踪两处等号得到上述排列，代入给定矩阵即可达到界。完整证明由 Lean 内核检查。
:::

若安装方向也未知，让八个地址对同一对探针与指针各提供一个精确的有符号实数。由这些读数可同时恢复两者，保留共同改号的歧义。记 $n,P$ 为两个单位纯虚四元数，$M=nP^\mathsf T$。按符号三元组 $(+,+,+),(+,+,-),\ldots,(-,-,-)$ 依次将八个单位门旋子 $(1\pm i\pm j\pm k)/2$ 编为 $0,\ldots,7$，让 $(a,b)$ 号门报告 $\langle n,h_aP\bar h_b\rangle$。[联合观测的物理制备](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7325631799)

::: {.theorem #thm-ou-hopf-joint-unknown-probe title="未知探针与指针的八个联合读数" lean="D5/S3/Geometry/UnitQuaternions/HopfBilinearEight.joint_readout_law"}
取地址 $(0,3),(2,7),(5,0),(5,2),(6,1),(6,6),(7,5),(7,6)$。两对单位向量的八个读数全部相等，当且仅当其外积矩阵相等，也当且仅当两对相同或同时改号。这八个线性读数在所有实 $3\times3$ 矩阵上的核由行向量依次为 $(-1,1,1),(1,1,-1),(1,0,1)$ 的矩阵张成，其行列式为 $-4$。一般地，任意 $m$ 个实双线性标量读数能分辨所有单位外积，当且仅当其矩阵线性映射的核仅含零这一个奇异矩阵。若 $m<8$，必有两个不同的单位外积得到相同读数。
:::

::: proof
若两个观测相同，两个外积之差落在核内。两个秩一矩阵之差的秩至多为二，而此核的每个非零矩阵均可逆，所以两个外积相等。单位长度将其因子的不确定性缩为共同改号。反向判据利用任意非零奇异三阶实矩阵都与两个单位外积之差成比例。少于八个读数时，核至少二维；在核中取一个二维平面的单位圆，三阶行列式在对径点取相反数，故有非零奇异矩阵。完整证明已经过 Lean 内核检查。
:::

逐腿相加的时钟给出更小的信号。令 $P=c^2\cos(5b)$，三腿累加钟减端点钟为 $\log(H/P)=\log(1+\sigma\tan^2 b/\cos(5b))=\sigma b^2+O(b^4)$。当这项钟差趋于零时，随路输运的切向读数绝对值仍相差一。[路线构造与有限高度校准](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7311543372)

**共用采样步长的圆角路线。** 逐腿读数也可改为每隔同一段角长 $h$ 读一次。用分别与入、出大圆相切的小圆弧修去直角。在两弯路线的两个角各截去角长 $d$，在单弯路线选另一截长以保持两路等长。后者为 $2d+O(d^3)$。两路以同一速度行进时连续钟仍同读数。离散钟把相邻采样方向 $n,m$ 的 $-\log(n\cdot m)$ 相加。两路都从共同起点起算并包含末端，故相同步长的直弧基准和末尾不足一步的读数在求差时抵消。固定 $\lambda=h/d>0$，让 $d$ 趋零。把两弯钟减单弯钟再除以 $h^2$，极限只取决于三个圆角中心在网格内的位置。

在以 $h$ 为单位的切平面中，半径为 $r/\lambda$ 的四分之一圆前后各接一根切线。若圆角中心相位为 $q$，记 $E_r(q)$ 为各受影响网格段的 $(1-|\Delta x|^2)/2$ 之和，$\Delta x$ 是该段的平面位移。两弯路线用 $r=1$，单弯路线用 $r=2$。圆角导致的三项损失给出钟差 $E_2(q_3)-E_1(q_1)-E_1(q_2)$。对 $0<\lambda\le2.958$，所有相位的差都严格为负。$\lambda=2.959$ 时，全为零的前两相位配上 $q_3=58/125$ 已给正值，$(1/2,1/2,0)$ 给负值。于是允许正极限的步长比之集，其下确界在 $[2.958,2.959]$ 内。[平面极限与相位区间证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7315780331)

可以固定同一对球面路线来实现全部相位。记三腿的角长为 $A,B,C$，两腿为 $P,Q$，总和均为 $L$。令 $v=(A/L,(A+B)/L,P/L)=(1/7+\sqrt2/10^4,6/7+\sqrt3/10^4,23/40+\sqrt5/10^4)$。两外腿同侧时，等端距方程 $\cos A\cos B\cos C+\sin A\sin C=\cos P\cos Q$ 在 $0.30<L<0.35$ 内有一根。旋转单弯路线可使其两端与另一条重合。对正零点纵标 $\gamma$，取 $h=2\pi L/(c\gamma)$、$d=h/\lambda$，其中 $c>0$ 固定。三相位等于 $c\gamma v/(2\pi)$ 加一常向量与 $O(\gamma^{-2})$ 误差。分别变换三个平方根的符号可知 $k\cdot v\ne0$ 对所有非零整数向量 $k$ 成立。由临界线定理 [@thm-ou-ch03-imported-rh]、固定频率 Landau 公式及 Weyl 判据，在 $(T,2T]$ 按解析重数计的三相位趋于环面上的均匀分布。故在 $\lambda=2.959$ 时，同一路对也能达到两种符号。

正钟差究竟有多常见？把每个对称折叠后的相位均分成等长区间，逐格用端值与二阶导数界围住 $E_r$。严格正盒和无法排除正值的盒分别夹住正钟差比例的下极限与上极限。$\lambda=2.959$ 时，这两个界为 $356038/4096^3$ 与 $383625/4096^3$，约合每百万个纵标中五至六个。$\lambda=8$ 时，界为 $88549195/1024^3$ 与 $89407092/1024^3$，约为 $8.25\%$ 至 $8.33\%$。采用 $c=\log2/v_1$ 的三维球面直接计算，在 $\lambda=8$ 时，于 $(200,400]$ 与 $(600,1200]$ 分别得到 $7/123$ 和 $35/472$ 个正钟差；这两个有限窗口在 $\lambda=2.958$ 时全部为负。[零点采样构型](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7315854785) · [相位体积与球面点积复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7316010469)

在这两种步长比下，正钟差的比例都存在极限。将 $q$ 折入 $[0,1/2]$，令 $a=\pi/(4\lambda)$。当 $q>a$ 时，同一格含有整个单位圆角，其损失是非常数二次式。在零与 $a$ 之间损失解析，其两端值之差在 $\lambda=2.959$ 时大于 $0.074$，在 $\lambda=8$ 时大于 $0.042$。因此每个水平集的长度为零。给定另外两个均匀相位可知，极限钟差取零的概率也为零。上述相位盒的上下界于是夹住各自的通常极限。[解析分段与端值证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7316103582)

能否在所有起始相位下都判定相同的次序？使用两个步长同为 $h$、彼此错开 $h/2$ 的网格。各自用完整的步长读钟，再把两次读数取平均。对每个固定 $\lambda>0$，极限的两弯钟减单弯钟均严格为负。在尖角极限，损失为 $[0,1]$ 上的 $S(q)=q(1-q)$ 作周期延拓。允许 $N$ 个相位设置并以总和为一的非负权取平均，最大的两弯减单弯差能压到的最小值为 $-1/6+5/(12N^2)$。各相位若平均损失的最小值、最大值分别为 $m,M$，单转角与另两个转角可独立取相位，故最坏差值为 $M-2m$。等间距、等权时，在格点有 $m=N^{-1}\sum_{k=0}^{N-1} S(k/N)=1/6-1/(6N^2)$；间隙中点给出 $M=m+1/(4N^2)$。这组设置达到下界，两种设置时 $M-2m=-1/16$。其理由是，各平移的 $S$ 加权后，在每个相位间隙内都是二阶导数为 $-2$ 的抛物线。间隙上的积分比端点线性插值的积分多出间隙长度立方的六分之一，最大间隙的中点又给出振幅的下界。等间隙与等导数跳跃恰能同时取等号。[双网格的全步长比符号](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7316253223) · [粗网格的最优相位设置](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7316299799)

## 内在测地线上的等时路线 {#ou-body-intrinsic-equal-time}

`ARGUED` 在弧体自身的短测地线上，可以构造实际一次与两次正交接合，保持实际弧长相等、端点相同，并满足全程法向钟乘积。在腰部附近取实际 Riemann 正规坐标，以经向为第一轴。令 $r_0=(\sqrt2-1)/2$。由经纬 Gauss 尺度，腰部的法向微分平方为 $G=\operatorname{diag}(2,r_0^{-2},r_0^{-2})$。以 $N_i$ 表示实际坐标为 $\epsilon x_i$ 的顶点的 Gauss 法向。[实际直角接合处的 Gauss 尺度](appendix-a-arc-body-transport.md#ou-body-normal-right-join-transport)

对以 $j$ 为中心的接合，把$j$ 点两条实际测地线对数的内积和法向误差 $N_i\cdot N_k-(N_i\cdot N_j)(N_j\cdot N_k)$ 都除以 $\epsilon^2$。记两项为 $B_{ijk},G_{ijk}$。每个投影法向差及测地线对数都至少一阶消失，故两式都光滑穿过 $\epsilon=0$。其极限形式分别是 $x_i-x_j$ 与 $x_k-x_j$ 在实际腰部度量和 $G$ 下的内积。

令 $x_B=0$、$x_A=u$、$x_C=v$、$x_D=v+r$。令 $B_{ABC},G_{ABC},B_{BCD},G_{BCD}$ 为零，施加两个实际和两个法向直角；第五个条件令全程端点误差 $J=\epsilon^{-2}[N_A\cdot N_D-(N_A\cdot N_B)(N_B\cdot N_C)(N_C\cdot N_D)]$ 为零。
在 $J$ 中减去 $G_{ABC}+G_{BCD}$ 后，极限形式为 $u^{\mathsf T}Gr$。取 $u=(u_0,X,0)$、$v=(M,v_1,v_2)$、$r=(r_m,r_1,Y)$，其中 $M,X,Y>0$。在五个变量全为零的参考点，前两条线性化方程为 $Mu_0+Xv_1$ 和 $2Mu_0+r_0^{-2}Xv_1$。随后两条是 $-Mr_m-Yv_2$ 和 $-2Mr_m-r_0^{-2}Yv_2$。末条是 $r_0^{-2}Xr_1$。因两种 Gauss 尺度不同，两个成对方程都可逆，末条系数非零。隐函数定理给出实际顶点，足够小的 $\epsilon>0$ 时五项误差都为零。三条内在腿长除以 $\epsilon$ 后趋向 $X,M,Y$。

在每个尺度固定此族的实际端点。在切平面极限中，令一次接合路线的末腿为角向向量 $q$，且 $|q|=x$。正交要求 $|q|^2=d_{\rm ang}\cdot q$，其中 $d_{\rm ang}$ 是 $x_D-x_A$ 的角向部分。长度和除以 $\epsilon$ 后趋向 $x+\sqrt{M^2+X^2+Y^2-x^2}$。取 $X=1$、$M=Y=1/10$，沿 $1/10\le x\le1/2$ 的连续纬向族。令 $G_a=r_0^{-2}$，差 $G_{AKD}-G_a B_{AKD}$ 对接合点经向坐标的导数非零，因为首腿的经向分量幅度为 $M$。$B_{AKD}$ 在纬向平面内的导数垂直于圆 $|q|^2=d_{\rm ang}\cdot q$，在所取区间处处非零。由隐函数定理，小正尺度时得到满足两种直角条件的连续精确族。其两个区间端点的极限长度和为 $(1+\sqrt{101})/10$ 和 $(5+\sqrt{77})/10$，分列 $6/5$ 两侧。由连续性得到实际精确等长解。所有弧均为强凸正则邻域内唯一的短测地线。

因此两条路线的端点法向钟、以同一恒定实际速率遍历的坐标时间，以及静态乘积时空中的固有时间都相同。[比较闭路输运的方向、主转角与 Bell 返回率](appendix-a-holonomy-fresh-calls.md#ou-body-holonomy-principal-angle)

该三腿族的端点法向重叠从一开始下降，其二次项严格为负。光滑展开给出小正尺度下重叠严格递减。对足够高的正零点选定 Cayley 重叠 $w_\gamma=\gamma/\sqrt{\gamma^2+1/4}$ 时，尺度为 $\gamma^{-1}$ 阶，输运分离量为 $\gamma^{-2}$ 阶。[冻结的经典 RH 陈述](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

### 用 TFT 三次信道读取等时路线的实际输运 {#ou-body-holonomy-ternary-readout}

`MODEL / ARGUED` 上述等时族提供实际几何，[第 15 章的三次素数偏置](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#ou-zero-ternary-cubic-bias)提供算术输入。在第三槽 $Z$ 之后左乘一次登记的实际输运 $S$，构成 $XY^{-1}(SZ)$，就能以已知制备和分析轴读取未知输运的任意指定矩阵元。接口提供固定未知 $G\in SO(3)$ 在左量子比特上的理想登记自旋提升 $S$；每个复合只调用一次前向 $S$，无需 $S^{-1}$。中槽 $Y^{-1}$ 可由原生相位整体加 $\pi$ 精确合成，完整控制与计时见[前向复合的理想日程](appendix-a-holonomy-fresh-calls.md#ou-body-holonomy-spin-timing)。$G$ 作用于同一起始切空间，独立于三个槽的零点和偏移抽样。把有向实际切标架与左 Pauli 标架登记在一起。沿用 [Choi 编码的 $U(q)$](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-twelve-native-rh-readout)，取 $\sigma_1=iU(i)$、$\sigma_2=iU(j)$、$\sigma_3=iU(k)$，其中矩阵前的 $i$ 是复单位。

写 $\sigma(v)=\sum_jv_j\sigma_j$。Pauli 乘法为 $\sigma(u)\sigma(v)=(u\cdot v)I_2+i\sigma(u\times v)$，登记输运则满足 $S\sigma(v)S^\dagger=\sigma(Gv)$。

提升的整体符号在酉信道中消失。一般 $G$ 把第三槽的原生 $A_4$ 支撑左移到陪集 $GA_4$，下面的公式因此在两量子比特算子空间中计算。原生 $144$ 标签上的概率律保留其原有适用范围。

**一致的三次信道公式。** 使用所引章节相同的独立抽样、冻结经典 RH 输入及固定频率 Landau 估计。截止 $T$ 至少保留一个正零点，$N(T)$ 计入重数。记主项尺度 $a_T=T/(2\pi N(T))$、余项尺度 $e_T=\log^2(3T)/N(T)$，素数系数为 $\ell_p=-2\log p/(\pi\sqrt p)$。左、右素数表分别为 $\mathcal P_L=(2,3,5)$、$\mathcal P_R=(7,11,13)$。

每槽独立均匀抽取 $0<\gamma\le T$ 的一个零点出现，并对六个素数独立抽取密度为 $1+\cos(2\pi u_p)$ 的圆偏移。符号为 $s_p=\operatorname{sgn}_+\cos(\gamma\log p+2\pi u_p+\phi_p)$，其中零值取正号，同槽共享 $\gamma$。在每槽的左边指定向量 $x,y,z$，各坐标满足 $|c_p|\le|\ell_p|$。已知相位 $\phi_p=\arccos(c_p/\ell_p)$ 实现这些系数，中槽标签求逆前，右边三个相位都取 $\pi/2$。所引固定频率估计给出

$$
\Pr_T(s)=2^{-6}\left(1+a_T\sum_{p\in\mathcal P_L}c_p s_p\right)+R_T(s),\qquad
\sum_s|R_T(s)|\le C e_T.
$$

记 $\mathcal D(A)=\operatorname{Tr}(A)I_2/2$，定义线性算子 $\mathcal K_v(I_2)=0$、$\mathcal K_v(\sigma(r))=\sigma(v\times r)/2$。原生左旋转为 $\rho_s r=-r/2+s(s\cdot r)/2+(s\times r)/2$。对八个符号平均得到零，以 $(v\cdot s)/8$ 加权则得到 $[v]_\times/2$。右边均匀平均也为 $\mathcal D$，故参数为 $v$ 的槽平均为 $\mathcal D\otimes\mathcal D+a_T\mathcal K_v\otimes\mathcal D+O(e_T)$。第一槽取 $v=x$；中槽求逆则将 $\mathcal K_y$ 换成其伴随 $\mathcal K_y^\dagger$。

这里 $\dagger$ 是 Hilbert–Schmidt 伴随，其中间 Bloch 块为 $[y]_\times^{\mathsf T}/2$，$[v]_\times r=v\times r$。令 $\mathcal C_S(A)=SAS^\dagger$，第三槽改为 $(\mathcal C_S\otimes\operatorname{id}_R)\circ\Phi_Z$。因 $\mathcal C_S\mathcal D=\mathcal D$，其平均值为 $\mathcal D\otimes\mathcal D+a_T\mathcal K'_z\otimes\mathcal D+O(e_T)$，其中 $\mathcal K'_z=\mathcal C_S\mathcal K_z$ 的 Bloch 块为 $G[z]_\times/2$。它在单位矩阵上为零，输出迹恒为零，故 $\mathcal D\mathcal K'_z=\mathcal K'_z\mathcal D=0$。按 $XY^{-1}(SZ)$ 复合，即依次执行 $Z,S,Y^{-1},X$，$S$ 只作用于左子系统。独立性使平均值等于平均信道的复合；结合原有 $\mathcal K_v$ 及其伴随的双侧零化关系，一次与二次项消去，故

$$
\begin{aligned}
\overline\Phi_{T,G}&=\mathcal D\otimes\mathcal D
+a_T^3(\mathscr L_{R_G}\otimes\mathcal D)+\mathcal E_{T,G},\\
R_G&=\frac{[x]_\times[y]_\times^{\mathsf T}G[z]_\times}{8},\qquad
\mathscr L_R(I_2)=0,\quad\mathscr L_R(\sigma(r))=\sigma(Rr),\\
\| (\mathcal E_{T,G}\otimes\operatorname{id}_A)(\omega)\|_1&\le C e_T.
\end{aligned}
$$

末式对所有 $G$、所有有限维辅助系统 $A$ 和输入态 $\omega$ 一致成立。每槽余项是总绝对权 $O(e_T)$ 的有限酉信道有符号和。后接酉信道保留此界，逐槽替换并用其余有限有符号和的有界范数，给出上式，常数独立于 $G$ 和辅助维数。相位 Haar 基线每槽恰为 $\mathcal D\otimes\mathcal D$，后接 $S$ 及复合后仍如此。作为比较，第三槽共轭 $SZS^{-1}$ 的块为 $R_GG^{\mathsf T}$，因为 $[Gz]_\times=G[z]_\times G^{\mathsf T}$；两者相差输入坐标的 $G^{\mathsf T}$ 旋转，前向构造本身不调用此旋转。

**一个矩阵元与两次设置的反对称分析器。** 给定已知单位向量 $v,w$，选已知单位 $y_0\perp w$、$z_0\perp v$，令 $m=v\times z_0$。固定 $0<\lambda\le\min_{p\in\mathcal P_L}|\ell_p|$，编程 $x=\lambda w,\qquad y=\lambda y_0,\qquad z=\lambda z_0.$

左边制备 $(I_2+\sigma(m))/2$，其 Bloch 向量为 $+m$，右边制备任意态，测量 $\sigma(y_0)\otimes I_2$。记相对于其零值相位 Haar 基线的期望为 $M_{v,w}(G)$。由 $[w]_\times[y_0]_\times^{\mathsf T}=-y_0w^{\mathsf T}$ 及 $z_0\times(v\times z_0)=v$，有 $R_Gm=-\lambda^3y_0\langle w,Gv\rangle/8$，故 $M_{v,w}(G)=-\lambda^3a_T^3\langle w,Gv\rangle/8+O(e_T)$。将读数乘以 $-8/(\lambda^3a_T^3)$，即可在误差 $O(e_T/a_T^3)$ 内恢复矩阵元。

取 $v,w$ 为登记坐标轴便读出指定矩阵元。交换 $v,w$，按同一规则重新选择已知 $y_0,z_0$，得到第二次设置。两次读数的半差为

$$
\begin{aligned}
S_{v,w}(G)&=\frac{M_{v,w}(G)-M_{w,v}(G)}2
=-\frac{\lambda^3}{8}a_T^3 A_{v,w}(G)+O(e_T),\\
A_{v,w}(G)&=\left\langle w,\frac{G-G^{\mathsf T}}2v\right\rangle.
\end{aligned}
$$

对正交单位 $v,w$，$A_{v,w}$ 就是反对称输运沿 $n=v\times w$ 的有向转轴分量。把回路反向使 $G$ 变为 $G^{\mathsf T}$，此分量变号。所有相位、制备与分析轴只依赖已知登记及 $v,w$，无需未知 $G$ 的矩阵元。

**用于实际一次与两次正交接合。** 以上述族的尺度 $\eta=\epsilon$，固定 $X=1$、$M=Y=1/10$。从共同起点 $A$ 到共同终点 $D$，记两条实际切向平行输运为 $P_1,P_2$，共同短直达测地线的输运为 $P_0$，取 $G_j=P_0^{-1}P_j$。用腰部标架沿径向平行输运登记起始标架，两条回路都沿路线去、沿直达线返回。两路线的共同实际长度记作 $\ell(\eta)$，有 $\ell(\eta)/\eta\to6/5$，全程法向钟均为 $-\log(N_A\cdot N_D)$。在超静态乘积 $-c^2dt^2+g_B$ 中，以共同恒定实际速率 $0<V<c$ 遍历，并采用理想瞬时接合，坐标时间同为 $\Delta t=\ell(\eta)/V$，固有时间同为 $\Delta\tau=\Delta t\sqrt{1-V^2/c^2}$。

共同返回的时间与三个静止原生操作、制备和读出一起，在[完整前向计时公式](appendix-a-holonomy-fresh-calls.md#ou-body-holonomy-full-forward-time)中各计一次。[光滑停稳的 Fermi–Walker 实现](appendix-a-holonomy-fresh-calls.md#ou-body-holonomy-stopped-fermi-walker)在有限速度和固有加速度上限下精确保留同一经典 $G_j$ 与完整等时；量子信道复用另需所述相干自旋接口。用前述已知曲率算子 $L$ 及 $d=(M,-X,Y)$，在有向正交腰部标架中有 $L=\operatorname{diag}(K_a,K_m,K_m)$。选 $n=L^{-1}d/\|L^{-1}d\|$，再选已知正交单位 $v,w$ 满足 $v\times w=n$。前述有向面积展开于是给出

$$
A_{v,w}(G_1)=o(\eta^2),\qquad
|A_{v,w}(G_2)|=\frac{XMY}{2\|L^{-1}d\|}\eta^2+o(\eta^2).
$$

此处采用几何推导给出的幅度，符号随回路取向约定。取三槽算术截止 $T\to\infty$，同时令 $\eta\downarrow0$，满足 $e_T=o(a_T^3\eta^2)$，便得到

$$
|S_{v,w}(G_2)-S_{v,w}(G_1)|
=\frac{\lambda^3XMY}{16\|L^{-1}d\|}a_T^3\eta^2
+o(a_T^3\eta^2).
$$

由零点计数，$e_T/a_T^3\asymp(\log T)^4/T$，故可取 $T\eta^2/(\log T)^4\to\infty$。若用前述 Cayley 重叠在几何零点 $\gamma_\ast$ 处设定 $\eta=\Theta(\gamma_\ast^{-1})$，则任意固定 $\nu>0$ 的 $T=\gamma_\ast^{2+\nu}$ 都满足要求。几何零点独立于三个槽各自抽取的零点及偏移。对足够小的尺度，两次设置的平均读数因此区分实际等钟路线。结论是每个 TFT 算术复合内部的一次前向输运访问；后续普通读出和完整日程耗时分别计数。直接以 Bloch 向量 $v$ 输入 $S$、测量 $\sigma(w)$ 也得到 $\langle w,Gv\rangle$，因此此桥接不提供物理加速结论。连续登记自旋输运与统一原生时隙的理想控制给出模型内完整等时日程；实际装置的实现及资源成本仍待确定。

### 区分等时路线需要多少次新鲜调用？ {#ou-body-holonomy-fresh-call-budget}

在同一隐藏路线下独立重抽已构造的三槽复合，只需上述平均分离条件，就有精确的自适应判别下界。校准两备择后，最小固定置信度预算有阶 $a_T^{-6}\eta^{-4}$ 及精确渐近常数，固定几何分析轴也达到同阶。[定理与完整证明](appendix-a-holonomy-fresh-calls.md#ou-body-holonomy-call-theorem)

另一个观察接口只增加一个公开的总相位奇偶符号，在精确有限校准的加权 $\ell^1$ 域内给出无加性 Landau 余项的同一次前向三次信道。其固定可行 $T$ 的实际路线分离、新鲜调用下界与完整等时控制见[有限高度的精确旗标读数](appendix-a-holonomy-fresh-calls.md#ou-body-holonomy-finite-phase-parity)。

### 速度扫描有测量误差时，两种钟速分布能相差多远？ {#ou-clairaut-speed-noise}

[阅读推导](appendix-a-clock-rate-inversion.md#ou-lapse-speed-noise)

### 固定亚临界速度窗上，钟速分布的恢复精度 {#ou-clairaut-speed-log-stability}

[阅读推导](appendix-a-clock-rate-inversion.md#ou-lapse-speed-log-stability)

### 钟速至多取 $r$ 个值时，需要测几个速度？ {#ou-clairaut-finite-speed-sparse-rates}

[阅读推导](appendix-a-clock-rate-inversion.md#ou-lapse-finite-speed-sparse-rates)

### 钟速可以任意接近时，有限次测量能把分布确定到什么精度？ {#ou-clairaut-sparse-speed-noise}

[阅读推导](appendix-a-clock-rate-inversion.md#ou-lapse-sparse-speed-noise)

### 固定次数的终点读钟能分辨多细的沿途次序？ {#ou-clairaut-finite-budget-order}

[阅读推导](appendix-a-clock-rate-inversion.md#ou-lapse-finite-budget-order)

## 从有理高度证书标定法线钟阈值 {#ou-certified-cayley-clock-thresholds}

`MODEL / ARGUED` [实际零点标定](appendix-a-arc-body-transport.md#ou-equal-clock-route-frame-details)用 Cayley 半角作为法线角网格的间距。若仪器只得到有理高度区间 $[A,B]$，且 $0<A\le B$，已冻结的经典 RH [@thm-ou-ch03-imported-rh] 仍给出半角 $h(\gamma)=\arctan(1/(2\gamma))$。令 $e\ge0$ 为 $G$ 读数之差的上限，$p\ge0$ 为整数。归一化读数差先乘共同的 $\nu T$。要让 $p=\lfloor 2e/h(\gamma)\rfloor$ 对所有相容高度成立，充要条件是 $\frac{p h(A)}2\le e<\frac{(p+1)h(B)}2 .$
因为 $h$ 递减，左端约束在 $A$ 最强，右端约束在 $B$ 最强。故共同误差限存在恰当 $p[h(A)-h(B)]<h(B)$。

写 $x_A=1/(2A)$、$x_B=1/(2B)$。对 $1-t^2\le(1+t^2)^{-1}\le1$ 积分得到 $x-x^3/3\le\arctan x\le x$，所以可直接用有理数取 $\frac{p x_A}{2}\le e<\frac{p+1}{2}\left(x_B-\frac{x_B^3}{3}\right).$
若 $p>0$ 固定且 $B-A$ 有界，这个有理区间的宽度为 $1/(4A)+O(A^{-2})$。在足够细的二进制网格上把下端点向上取整即可得到可行误差限。任一正的 $m/2^d$ 若落在精确区间，都满足 $2^{-d}\le e=O(A^{-1})$。因此所需的最少分母位数为 $\log_2 A+O(1)$。在 $p=0$ 时可取 $e=0$。

取首个正零点的区间 $[14.134724,14.134726]$ 和 $p=2$。有理不等式验证 $3/64$ 在充分区间内。另有 $x_A-x_A^3/3>1/32$ 和 $3x_B/2<1/16$，故精确区间夹在 $1/32$ 与 $1/16$ 之间，分母整除 $32$ 时没有可行值。[正零点证书](appendix-a-transfer-spectrum.md#sec-ou-appa-blind-plane-gram)

若参考角速度 $\nu>0$ 有理，令 $t_0(z)=0$、$t_{k+1}(z)=(t_k(z)+z)/(1-z t_k(z))$。对满足 $k h(A)<\pi/2$ 的非负整数 $k$，正切加法给出 $t_k(z)=\tan(k\arctan z)$。模型的第 $k$ 个速度阈值 $\nu\tan(kh(\gamma))$ 因而夹在两个有理值 $\nu t_k(x_B)$ 与 $\nu t_k(x_A)$ 之间。条件 $k x_A<1$ 可完全用有理数检验，并足以保证递推分母为正。

`ARGUED` 当两路已配平总时间和端点重叠时，共用的角度阈值若有误差，累计读数差最多会变多少？设两路各有 $n\ge2$ 条正锐角腿，角长和与余弦乘积都相等。令 $F=G_B-G_A$。在角长拐点以外，$F'$ 等于 $B$ 与 $A$ 中超过阈值的角长个数之差。角长和相等排除了差为 $n$。若差为 $n-1$，两个计数只能为 $(n,1)$ 或 $(n-1,0)$。在第一种情况下，$A$ 中除了最大角以外的所有角都比 $B$ 中的角小，因而按降序比较的每个真前缀和在 $A$ 中都更大。第二种情况下，$B$ 中最大的 $n-1$ 个角比 $A$ 中所有角都大，反过来是 $B$ 的真前缀和更大。两种情况都与角长和不变时 $\log\cos t$ 的严格凹性以及余弦乘积相等矛盾。交换两路线处理负斜率，故 $F$ 的 Lipschitz 常数至多为 $n-2$。当 $n=2$ 时，$F$ 恒为零。

每个 $n\ge3$ 都能取到这个斜率。取正数 $\theta,\eta$ 和足够小的 $0<\epsilon<\theta$，记 $\mu=\theta+\eta$。第一组取 $n-2$ 个 $\theta-\epsilon$ 和两个 $\theta+[n\eta+(n-2)\epsilon]/2$。第二组取 $n-1$ 个 $\mu-u$ 和一个 $\mu+(n-1)u$，其中 $0\le u\le\eta$。两组均值为 $\mu$。第一组离均差平方和为 $n(n-2)(\eta+\epsilon)^2/2$，第二组的值从零增至 $n(n-1)\eta^2$，后者严格更大。把各角一并乘以小正数 $s$。由 $\log\cos(sx)=-s^2x^2/2+O(s^4)$，两组对数余弦和之差在 $u=0,\eta$ 异号。连续性给出一个内点 $u$，使余弦乘积相等。在阈值 $s\theta$ 附近，第一组恰有两个角在其上方，第二组的所有角都在其上方。按前缀余弦乘积构造，可在同一正则逆 Gauss 图内配准端点。

于是只知高度位于 $[A,B]$ 时，共同的第 $k$ 个角度阈值从 $kh(B)$ 移到 $kh(A)$，使两路累计读数差最多变化 $(n-2)k[h(A)-h(B)]$。这条界比较的是两条路线在同一个阈值上的读数。

## 四锚法线钟的反演与标定 {#ou-four-anchor-normal-clock-calibration}

[实际直角接合与端点法线钟](appendix-a-arc-body-transport.md#ou-body-normal-right-join-transport)

`ARGUED` 一个固定起点的法线钟给出末态在一个方向上的投影。要恢复完整法线，在反射腰取参考法线 $e_0=i$，用 $e_1=1,e_2=j,e_3=k$ 排列切向标架。取四个满足 $\epsilon_1\epsilon_2\epsilon_3=1$ 的符号三元组，定向原生赫维茨锚点 $a_\epsilon=(e_0+\sum_{j=1}^3\epsilon_j e_j)/2$。每个锚在正则带内。任两组三爻恰差两位，所以四锚成正交单位基。在共同正域 $q_i=a_i\cdot N>0$ 上，四个端点法线钟 $\tau_i=-\log q_i$ 恢复 $N=\sum_i e^{-\tau_i}a_i$。给两末态分别做这一读出，便得到法线内积 $\sum_i e^{-\tau_i-\tau_i'}$。对锚点和末态施加同一个原生双侧旋转，内积读数保持。省掉一锚后，翻转其坐标符号保留其余三个读数，且能选取正则带内的一对不同末态 $e_0$ 与 $e_0-a_k$，其中 $a_k$ 是省掉的锚。若预先知道缺项的符号，三个读数与单位范数已可确定该缺项。

将带误差的钟值 $s_i$ 解码为 $\widehat N(s)=\sum_i a_i e^{-s_i}/\sqrt{\sum_i e^{-2s_i}}$，即可消去共同的加性钟差。记 $p_i=e^{-2s_i}/\sum_j e^{-2s_j}$，则扰动 $w$ 所致的弦距变化率平方等于 $w_i$ 在权重 $p_i$ 下的方差。方差至多是极差平方的四分之一，而极差至多是 $\sqrt2\|w\|_2$，故 $\|\widehat N(s)-\widehat N(s')\|_2\le \|s-s'\|_2/\sqrt2 .$
当两锚的权重趋于 $1/2,1/2$、其余趋于零，并取扰动方向 $(1,-1,0,0)/\sqrt2$，导数达到该常数的极限。参考腰点四钟平衡时，零和扰动的弦距变化率恰为 $\|w\|_2/2$。对于锚内积均至少为 $\eta>0$ 的两末态，反向误差界为 $\|\tau-\tau'\|_2\le\|N-N'\|_2/\eta$。单钟的斜率绝对值为 $1/q_i$，所以读出方向在正域边界处发散。

`MODEL` 用[已冻结的经典黎曼猜想](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)把非平凡零点写作 $1/2+i\gamma$，取已标定的 $\gamma>0$ 并读 $z_i=e^{i\gamma\tau_i}$。若每对候选钟值均有已知的共同区间，长度至多 $\pi/\gamma$，则 $\|N-N'\|_2\le\pi\|z-z'\|_2/(2\sqrt2\,\gamma)$。若只读 $y_i=\cos(\gamma\tau_i)$，在各区间满足 $|\sin(\gamma\tau)|\ge\sigma>0$ 时，误差界为 $\|N-N'\|_2\le\|y-y'\|_2/(\sqrt2\,\gamma\sigma)$。若 $\gamma\log2\in\pi\mathbb Z$，交换 $q_1=e^t/2$ 与 $q_2=e^{-t}/2$，其余两坐标共同补足单位范数，可得到参考点附近任意接近而四项余弦完全相同的一对末态。[四锚重建、精确误差界与相位推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7322001732)

`MODEL` 若单锚读出用到整个正零点谱，可先减去参考钟 $\log2$，取 $u=\tau-\log2$。沿用第一 Li 权重 $w_\gamma=m_\gamma/[W(\gamma^2+1/4)]$，其中 $m_\gamma$ 为重数，$W=1+\gamma_{\rm E}/2-\log(4\pi)/2$ 为归一化常数。仪器读有符号正弦 $S(u)=\sum_{\gamma>0}w_\gamma\sin(\gamma u)$。当四项 $|u_i|\le1/H$ 时，有限标定保留 $\gamma\le H$ 的原权重。设 $S_H$ 为保留项的和，在标定曲线上补入光滑零点计数密度给出的尾积分
$$
F_H(u)=S_H(u)+\frac1{2\pi W}\int_H^\infty\frac{\sin(tu)}{t^2}\log\frac{t}{2\pi}\,dt .
$$

`ARGUED` 对黎曼–冯·曼戈尔特计数的 $O(\log t)$ 余项分部积分，得全窗的标定误差 $R_H=\sup_{|u|\le1/H}|S(u)-F_H(u)|=O(\log H/H^2)$。有限和的斜率至少为 $\cos(1)\sum_{\gamma\le H}w_\gamma\gamma$，量级为 $\log^2H$。将尾积分的导数在无量纲相位 $1$ 处分段。低相位段给非负贡献，高相位段由分部积分控制，得到整个窗的增量斜率下界 $m_H\ge c\log^2H$，其中常数 $c>0$，且 $H$ 充分大。把读数投影到标定曲线的值域，再逐项反求钟值。四锚法线弦距误差至多为 $(\|e\|_2+2R_H)/(\sqrt2\,m_H)$，其中 $e$ 为四项测量误差。无测量噪声时，补尾后的系统误差上界为 $O(1/(H^2\log H))$。 例如取 $H=65536$，可仅凭显式计数界证得 $Wm_H>0.18$ 和 $WR_H<9.5\cdot10^{-9}$，所以此模型的无噪声弦距误差小于 $8\cdot10^{-8}$。 [高度 65536 的有理证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7322859624)

`ARGUED` 若四项非线性读数共享未知的加性零偏，可在反求每个钟之前一并求出这个偏移。设连续标定 $F$ 在钟窗内的增量斜率至少为 $m>0$，并在两端以斜率 $m$ 线性延拓。对读数 $y$，求 $\sum_i\exp[-2F^{-1}(y_i-\beta)]=4$ 的唯一实根 $\beta$，再取 $q_i=\exp[-F^{-1}(y_i-\beta)]/2$。方程左侧随 $\beta$ 从零严格递增到无穷。四项同加一个偏移时，根平移同一数值，重建的法线保持。

比较两组读数，令 $d_i=y'_i-y_i$、$r=(\max_i d_i-\min_i d_i)/m$。单位范数保证各钟差的最大值非负、最小值非正。把标定斜率下界用于这两个分量，得到钟差的极差至多为 $r$。若两组锚坐标之比介于 $A$ 与 $B$，则 $B/A\le e^r$；将 $(q'_i/q_i-A)(q'_i/q_i-B)\le0$ 按 $q_i^2$ 求和并用两次单位范数，得 $N\cdot N'\ge(1+AB)/(A+B)\ge\operatorname{sech}(r/2)$。因此弦距至多为 $\sqrt{2(1-\operatorname{sech}(r/2))}\le r/2$。
在线性标定下，反射腰上的两组四锚坐标分别与 $(v,v,1,1)$ 和 $(1,1,v,v)$ 成比例，其中 $v=e^{r/2}$，每组相等坐标所对应的两个锚取相反的子午首坐标。此时第一个弦距上界取等。对补尾标定，$r$ 至多为四项测量误差的极差加 $2R_H$，再除以 $m_H$。在 $H=65536$ 时，若四项测量误差为同一个常数，则弦距误差小于 $5.3\cdot10^{-8}$。[共同偏移反演与锐界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7323787381)

`MODEL / ARGUED` 若已知末态在反射腰，可以在有效线性标定 $y_i=a u_i+b$ 下同时检查共同正增益 $a$ 与零偏 $b$。前文四枚锚的首个子午法线坐标均为 $\pm1/2$，两正两负。将四项依此分为两组，腰部条件 $N\cdot1=0$ 就是两组的锚坐标和相等。令 $\lambda=1/a$，单位范数使 $q_i=e^{-\lambda y_i}/Z$，其中 $Z=(\sum_j e^{-2\lambda y_j})^{1/2}$。把原读数写为 $p\pm r$ 和 $s\pm t$，其中 $r,t\ge0$。腰部条件化成一维方程
$$
p-s=\frac{\log\cosh(\lambda r)-\log\cosh(\lambda t)}{\lambda}
=\int_t^r\tanh(\lambda v)\,dv .
$$
若 $r\ne t$，右侧严格在零与 $r-t$ 之间单调变化，故恰在 $p-s$ 严格介于这两个极限时有唯一正增益。若 $r=t$ 且 $p=s$，每个正增益都相容，四项全相同则法线仍固定在平衡点。其余情形无相容解。给定增益后 $b=a\log(2/Z)$。例如两组读数为 $(0,-\log4)$ 与 $(-\log2,-\log3)$，唯一增益为一，对应齐次锚坐标 $(1,4,2,3)$。

给定 $r\ne t$ 的参照数据，比较另一组相容读数。若两个反增益都至多为 $\Lambda$，则其差的绝对值至多为四项读数误差的极差除以 $\tfrac12|r^2-t^2|\operatorname{sech}^2(\Lambda\max(r,t))$。分母来自对上式积分求导。两组的对数指数和各自的变化都夹在组内误差的最小值与最大值之间，因此共同偏移不进入此界。[增益可辨识性、退化情形与法线误差](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7324357184)

`ARGUED` 若真法线稍离反射腰，令 $P_\pm$ 为两组锚坐标和、$P=P_++P_-$、$h=(P_+-P_-)/2=N\cdot1$。对真反增益 $\lambda$，记前式的积分为 $\Psi_y(\lambda)$、左侧为 $D=p-s$。指数和的比值给出精确失配 $D-\Psi_y(\lambda)=-\frac{2}{\lambda}\operatorname{artanh}(2h/P).$
无测量噪声、$r\ne t$ 且腰部估计存在时，反增益偏差的符号是 $-\operatorname{sgn}(h)\operatorname{sgn}(r-t)$。单位范数给 $P\ge\sqrt{2-4h^2}$，故当 $|h|<1/2$ 时可用这一下界代替 $P$ 来估计失配的绝对值。只用 $h$ 的界在正锚域的闭包上可取等。

若测量还含四项误差 $e$，令 $E=\operatorname{osc}e+(2/\lambda)\operatorname{artanh}(2|h|/P)$，其中 $\operatorname{osc}e=\max_i e_i-\min_i e_i$。在 $0<\ell<\lambda<\Lambda$ 的标定区间，以上一段的斜率下界 $\kappa=\tfrac12|r^2-t^2|\operatorname{sech}^2(\Lambda\max(r,t))>0$ 计，若 $E<\kappa\min(\lambda-\ell,\Lambda-\lambda)$，则按腰部估计有唯一根，且 $|\widehat\lambda-\lambda|\le E/\kappa$。退化附近可以有 $h\to0$ 而估计误差固定。令 $r\downarrow t$，用两个不同的固定反增益分别生成真归一化法线和腰部方程。两组和之比趋于一，两个反增益仍相差固定值。[离腰失配、噪声界与退化算例](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7324748842)

`ARGUED` 全谱第一 Li 正弦读数在真末态位于反射腰时也可能不满足线性腰部方程。令 $0<d\ll1$，取 $a_d=\sqrt{1-2d^2}/2$，两组锚坐标分别为 $(a_d+d,a_d-d)$ 和 $(a_d,a_d)$。这四项的平方和为一，两组和相等。相应钟值为 $u_\pm=\pm2d+3d^2+O(d^3)$ 及 $u_0=d^2+O(d^4)$。

固定前述截止高度 $H$，记 $C=1/(4\pi W)$。从光滑尾积分得 $F_H'(u)=C\log^2(1/u)+O_H(\log(1/u))$。全谱 $S$ 与 $F_H$ 的差在 $u=0$ 附近为 $O_H(u)$。在 $u$ 约为 $2d$、步长 $\delta=O(d^2)$ 的短增量上，对计数余项分部积分又给出两者增量之差 $O_H(d^2+d^3\log^2(1/d))$。结合奇性，两种标定的首组均值都以 $3C d^2\log^2(1/d)$ 为首项，第二组均值都以 $4C d^2\log^2(1/d)$ 为首项。因此充分小的 $d>0$ 给 $p-s<0$，而两组半宽满足 $r>t=0$。线性腰部方程此时没有正增益解。[全谱与光滑补尾的短增量推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7325156568)

用直接截断的 $S_H$ 反求时，钟值 $x/H$ 的主偏差是 $2J(x)/(H\log H)$，其中 $J(x)=\int_1^\infty\sin(xv)v^{-2}\,dv$，$|x|<1$。取四锚坐标与 $(e^{s/H},e^{-s/H},1,1)$ 成比例，$s>0$ 固定且充分小。两项相反的钟差使法线弦距误差达到 $1/(H\log H)$ 阶。这里使用冻结的经典黎曼猜想识别第一 Li 分母 $\rho(1-\rho)=\gamma^2+1/4$，尾积分使用正零点计数的显式界。[计数余量、统一逆界与达到截断误差阶的算例](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7322504963)

## 有理法线输运与实际累积几何扩散时钟 {#ou-actual-normal-frame-diffusion}

`MODEL` 取正则体边界带 $[-L,L]\times S^{d-1}$，其中 $0<L<\pi/(4\sqrt2)$、边界维数 $d=2,3$。实际度规为 $du^2+f(u)^2g_S$，$f=(\sqrt2\cos(\sqrt2u)-1)/2$。记 $m=d-1$、$p(u)=f(u)^m$。三维时有向标架可表示为环境 $F\in SO(4)$，首列 $F e_0=N(u,v)$，其余列为有向切标架。法线为 $N=(\sin(\sqrt2u),\cos(\sqrt2u)v)$，精确法线旋转在 $S=\operatorname{diag}(-1,1,1,1)$ 下满足 $C(SP,SN)=SC(P,N)S^T$。

取 $2n$ 个径向单元中心 $u_j=-L+(j+1/2)h$、$h=L/n$。每反射对选取误差为 $O(h^5)$ 的有理斜率注册点，并以精确斜率反射得到对侧点。取近似 $w_j=hp(u_j)$ 的正质量与近似 $c_{j+1/2}=p(u_j+h/2)/h$ 的径向电导，有理近似相对误差为 $O(h^4)$，反射对取相同值。反射边界外无径向边。三维时保持完整角向单位球面，令 $X_i(v)=e_i\times v$（$i=1,2,3$），取绕三轴的六个角度 $\pm\delta$ 旋转，其中 $\delta=2\arctan t$，$t$ 为与 $h$ 同阶的正有理数。每步坐标均为有理数，其正有理速率近似 $1/(f(u_j)^2\delta^2)$，相对误差 $O(h^4)$。径向速率为相应行的 $c_{j+1/2}/w_j$。角向旋转保持球面 Haar 测度并成反向配对。二维时角向圆采用一个旋转对，径向质量取 $m=1$；亦可用标称间距与 $h$ 同阶的有限有理角环。

将每步 $x\to y$ 提升为 $F\mapsto C(N_y,N_x)F$。反向边为精确逆，且速率与进入的标架无关。每个旋转双射两个配准有向切标架纤维并保持均匀 Haar 测度。结合径向细致平衡，得到正比于 $w_j$ 乘球面 Haar 和条件标架 Haar 的精确平稳可逆律。从有理角向制备开始，一切有限词具有有理点及有理旋转矩阵。一种有向标架的实际反射约定为 $(x,F)\mapsto(Rx,SFJ)$，其中 $J=\operatorname{diag}(1,-1,1,1)$，以保持行列式一及规定首列。旋子等变性给出提升生成元的反射对称性。商过程的实际反射未来柱观测配对为当下条件期望的平方范数，因而为正。若有理指令历元 $\Delta$ 满足 $\Delta\,\sup_x(-G_{xx})\le1/2$，由可逆能量估计，自伴随机转移 $I+\Delta G$ 非负，偶次幂亦非负。

法线旋转与光滑坐标曲线的实际度规输运二阶相合。若 $P=N(t+s)$，记 $A=N'N^T-N(N')^T$。三阶导数有界时，Taylor 展开给出 $B=PN^T-NP^T=sA+s^2A'/2+O(s^3)$、$1+N\cdot P=2+O(s^2)$、$B^2=s^2A^2+O(s^3)$。故 $C(P,N)=I+sA+\frac{s^2}{2}(A'+A^2)+O(s^3),$
正是实际平行输运方程 $Q'=AQ$ 的二阶展开。使用光滑径向标架配准 $W=C(N(0,v),N(u,v))F$。其法线列为 $(0,v)$，径向边完全保持 $W$，因为该法线在同一子午大圆上移动。剩余变量属于紧致光滑空间 $\{(v,W):W\in SO(4),We_0=(0,v)\}$。令 $H_i(u)$ 为此标架中的 $X_i$ 水平提升。每对角向步对光滑测试函数相当于 $H_i(u)$ 的 $\pm\delta$ 时间流，统一误差为 $O(\delta^3)$。故配对角差分一致趋于 $f^{-2}\sum_i H_i(u)^2$。由叉积展开得 $\sum_i X_i\otimes X_i=I-vv^T$、$\sum_i\nabla^S_{X_i}X_i=0$，后者因为 $e_i\times(e_i\times v)$ 的切向投影为 $v_i e_i-v_i^2v$，求和为零。故基空间角向算子为 $\Delta_S$。二维的有向标架角 $\psi$ 中，相应提升角场为 $\partial_\varphi-f'\partial_\psi$。

对光滑测试函数，中心径向通量差分给出 $\partial_u^2+(p'/p)\partial_u+O(h^2)$。在下切口 $b=-L$ 的 Neumann 测试 $q$ 上，唯一向内差分为 $[q(b+3h/2)-q(b+h/2)]/h^2=q''(b)+(13/24)h q'''(b)+O(h^2)$。乘以 $p(b+h)/p(b+h/2)=1+(h/2)(p'/p)(b)+O(h^2)$，减去 $b+h/2$ 的目标值后剩余 $(h/24)q'''(b)+O(h^2)$。上切口取向内反射。$O(h^4)$ 的相对速率误差及 $O(h^5)$ 的顶点误差保持一致性。因此在径向标架中极限水平生成元为

$$
\mathcal L_H=\partial_u^2+m(f'/f)\partial_u+f^{-2}\sum_i H_i(u)^2,
$$

径向边界测试满足 Neumann 条件。其基空间投影即实际 Laplace–Beltrami 生成元。

对路径收敛，将紧致标架载体嵌入 $(\sin(\pi u/(2L)),v,W)$ 并用各坐标作为光滑 Neumann 测试。由一致性其漂移有界，且因顶点度有界、速率 $O(h^{-2})$、跳长 $O(h)$，鞅括号速率亦有界。对有界停时后长至多 $\eta$ 的增量，其二阶矩为 $O(\eta+\eta^2)$。Aldous 判据给出紧性且跳长趋零使极限连续。一致的生成元收敛传递每个光滑 Neumann 测试的鞅等式。反射极限是漂移 $m f'/f$、扩散系数 $\sqrt2$ 的径向 Skorokhod 方程，以及由独立 Brownian 运动通过光滑场 $\sqrt2 H_i(u)/f(u)$ 驱动的角向／标架 Stratonovich 方程的唯一解。径向与角向 Brownian 交叉变差为零。角场切于紧致光滑载体。Lipschitz 径向漂移与向内反射调节项通过平方差估计给出路径唯一性，角向方程在紧致载体上具有光滑有界系数。验证 Neumann 鞅问题规定此反射可用 $\epsilon^2\chi((u+L)/\epsilon)$ 测试，其中 $\chi'(0)=0$、$\chi''(0)=1$，得到极限的边界占用时间为零。再将切口向内导数为一的径向测试的导数在宽 $\epsilon$ 内平滑收至零，可得到支撑于切口的非减调节项。用积测试得鞅括号及上述 Brownian 协方差，故识别唯一反射连续随机平行输运。图的不变律收敛到实际体积 $p(u)du\,d\sigma$ 与 Haar 标架，时间反向和实际反射对称性传至平稳极限。

图的实际累加时钟可直接取每边精确的法线时长 $\tau_N(x,y)=-\log(N_x\cdot N_y)$，沿原辅助度规时间跳跃图累加 $C_n(t)=\sum_{s\le t}\tau_N(X_{s-},X_s)$。零时长自环可略去。定义 $a_n(x)=\sum_y G_n(x,y)\tau_N(x,y)$。补偿后的时钟为鞅，其括号速率为 $O(h^2)$，因为各时长为 $O(h^2)$，速率为 $O(h^{-2})$。其有界辅助时段上的最大值在 $L^2$ 中趋零。由法线局部展开 $2\tau_N=\|N_y-N_x\|^2+O(h^4)$ 得 $a(u)=\|dN\|_g^2=2+\frac{m(2f+1)^2}{2f^2}.$

内行每个径向步对 $a_n$ 贡献 $1+O(h)$，配对角向步贡献 $m(2f+1)^2/(2f^2)+O(h)$。故内行 $a_n=a+O(h)$，两个外行差值仍有界。对所有初始律，时段 $T$ 前的两外行辅助占用时间期望至多 $O(h(1+T))$。确实，有界径向测试 $b(u)=(L^2-u^2)/(2L)$ 在两切口向内导数均为一。两外行唯一向内差分为 $h+O(h^2)$，向内速率下界正比于 $h^{-2}$，内行中心通量有统一下界。故 $G_n b\ge c h^{-1}1_{\rm outer}-C$，由 Dynkin 等式得占用界。因而 $C_n$ 与提升路径联合收敛到连续严格递增时钟 $C(t)=\int_0^t a(U_s)ds$。单调逆时钟在紧区间收敛，重参数化的连续极限路径亦收敛。若每个有限边按实际逆 Gauss 弧以所规定时长插值，提升状态误差至多为 $O(h)$。

实际法线时间下的提升生成元遂为 $a(u)^{-1}\mathcal L_H$，基空间为 $a^{-1}\Delta_g$。平稳法线时间律密度正比于 $a(u)p(u)$，具有同样 Haar 标架纤维。有限阶段，可逆辅助图的平稳有向边通量为 $\mu_n(dx)G_n(x,dy)$，以 $\tau_N(x,y)$ 偏置并在边内均匀选已经过的时间，得到平稳可逆的历时悬挂过程。其边起点律相对 $\mu_n$ 的密度正比于 $a_n$，边内位移统一趋零。两外行质量为 $O(h)$ 且内行密度收敛于 $a$，由此得上述平稳法线时间极限。因 $a$ 为偶函数，实际反射商仍可逆并具有截面反射正性。有限的局部绝对连续插值在物理截面处的正性服从前述全位置判据。

该局部归一化对同样精确法线边时钟计时的各向同性小跳律也是必要的。以切向位移 $\xi_e$、正权 $w_e$ 为输入，每期望历时的二阶张量为 $T=\sum_e w_e\xi_e\xi_e^T/(2\sum_e w_e\tau_e)$。正则带上正二次分母使高阶误差相对趋零，统一法线展开迫使最大位移趋零时 $\operatorname{Tr}((dN)^*dN\,T)\to1$。若 $T=cI$ 为各向同性，则 $c=1/a(u)$。故精确标量法线时钟本身决定随宽度变化的时间尺度，一个全局常数转换无法在整个变宽体上给出同一各向同性度规扩散系数。这实际旋子路径记录及导出的时钟为后续谱模型给出共同几何域。

### 实际法线时间基过程的两尖端完备化 {#ou-global-normal-time-base}

`MODEL / ARGUED` 固定带上的基扩散能否延伸到整个实际圆弧体？答案由原来的累积法线时钟决定：内部路径在有限时间内到不了尖端，而从尖端起步的连续 Feller 极限是常值路径。下面构造这一全局律，并证明原微观网格在带宽与网格同时变化时直接趋于它；固定带的连续极限与带穷尽也保留。

取 $I=[-u_*,u_*]$、$u_*=\pi/(4\sqrt2)$，球面测度 $\sigma$ 归一化为一。实际紧体为

$$
\begin{aligned}
q(u,v)&=\left(\frac{1+\sqrt2\sin(\sqrt2u)}2,f(u)v\right),\\
K&=q(I\times S^2),\qquad p_\pm=q(\pm u_*,v).
\end{aligned}
$$

$q$ 恰将两个端点球面分别压成两点，内部单射，故紧到 Hausdorff 的商映射给出其锥尖拓扑。以下距离取这个欧氏嵌入的距离。三维时 $\Delta_g=\partial_u^2+2(f'/f)\partial_u+f^{-2}\Delta_S$，原时钟为 $a=2+(2f+1)^2/f^2$；消去其尖端发散后，令 $D=af^2=6f^2+4f+1$，得到内部算子 $\mathcal L=D^{-1}[\partial_u(f^2\partial_u)+\Delta_S]$。

**全局结论。** 在 $K$ 上存在唯一保守、连续路径的 Feller Markov 族 $Q_x$，在内部解 $\mathcal L$ 的局部鞅问题；它是强 Markov 的。两尖端从内部不可达，作为起点则吸收。唯一性范围是上述连续保守 Feller 族，并非所有形式算子或 $L^2$ 扩张。对每个 $0\le T<\infty$、每列 $0<\ell_n<u_*$ 趋于 $u_*$，以及每列支撑在 $q([-\ell_n,\ell_n]\times S^2)$ 上且在 $K$ 上弱收敛到 $\eta$ 的概率 $\eta_n$，原 Neumann 反射带过程的路径律都收敛到 $Q_\eta$，空间为 $C([0,T],K)$，度量为上述环境距离的时间上一致距离。此量词包括切口、奇异角向制备及任意趋近两尖端的初始质量。

**微观网格的直接联合极限。** 对前述三维有理法线网格，固定同一个有限误差常数 $C$ 与 $0<c_\delta\le C_\delta<\infty$：所有有理弦顶点误差至多 $Ch^5$，正质量、电导及角向速率的相对误差至多 $Ch^4$，且 $c_\delta h\le\delta\le C_\delta h$；保持原精确反向配对、反射匹配与完整 $S^2$。对每列 $L_k\to u_*$（$0<L_k<u_*$）、$n_k\to\infty$、$h_k=L_k/n_k$ 及满足这些共同常数的所有选择，原微观基路径在每个有限 $T$ 上直接收敛到同一个 $Q_\eta$，无须限制 $h_k/(u_*-L_k)$。初态可以是等待按原核选边的端点，也可以是任一已选非零有向边、其任意容许进入标架及实际年龄 $s\in[0,\tau_N]$；它先走完原弧剩余的 $\tau_N-s$，再恢复原选边核。允许这些状态上的任意概率，只要求其**当前实际体位置**律弱收敛到 $\eta$。这包括奇异角向、外行、任意边向和年龄、趋尖端初态与任意混合；不要求角向提升、标架或相位律收敛。所指路径空间仍为上述环境一致度量的 $C([0,T],K)$。粗网格须满足原锐角钟定义域；下证每列的充分细尾部自动合法。

带平稳律的极限和全部全局不变概率分别为

$$
\begin{aligned}
\mu&=q_\#(Z^{-1}D\,du\,d\sigma),\qquad Z=\frac{\pi-1/2}{\sqrt2},\\
\rho&=c\mu+c_-\delta_{p_-}+c_+\delta_{p_+},\quad c,c_-,c_+\ge0,\quad c+c_-+c_+=1.
\end{aligned}
$$

每个 $\rho$ 都可逆；$\mu$ 无尖端原子，恰为不向尖端赋质量的不变概率中的唯一一个。实际空间反射 $Rq(u,v)=q(-u,v)$ 与半群对易，而 $\rho$ 空间反射不变恰当 $c_-=c_+$。普通平稳时间反向与空间反射复合的时间反向，具有下述不同的观测代数范围。

**构造与端点。** 在 $I$ 上，$f\ge0$，只有两个简单零点，$f'(\pm u_*)=\mp1/\sqrt2$，且 $1\le D\le7/2-\sqrt2$。令 $b=2ff'/D$、$s=\sqrt2f/\sqrt D$。以相互独立的一维及三维 Brownian 运动 $B,W$ 解

$$
\begin{aligned}
dU_t&=b(U_t)dt+s(U_t)dB_t,\\
dV_t&=\sqrt{2/D(U_t)}(I_3-V_tV_t^{\mathsf T})dW_t-2V_tD(U_t)^{-1}dt.
\end{aligned}
$$

径向系数在端点光滑且为零。事实上三角延拓满足 $D=6(f+1/3)^2+1/3>0$；角向系数在单位球邻域外作光滑截断后，整个方程具有有界 Lipschitz 系数。初态有有限二阶矩，故全局 Lipschitz SDE 的存在、路径唯一性与平方最大值稳定估计适用，参见 [Shalizi §19.4，定理 259 及其后多维版本，页 151–153](https://www.stat.cmu.edu/~cshalizi/754/notes/lecture-19.pdf)。具体地，Picard 相邻项的平方最大值满足 $A_{n+1}(t)\le C\int_0^t A_n(r)dr$，阶乘界使其平方根可求和；同一估计与 Gronwall 给出唯一性及连续依赖。对 $r=|V|^2$ 用 Itô 公式，噪声为 $2\sqrt{2/D}(1-r)V\cdot dW$，漂移为 $2(r-1)(r-3)/D$；局部唯一性使 $r\equiv1$。径向端点为常值解，连续路径与唯一性使 $U$ 留在 $I$。零交叉括号和球面投影给出内部生成元 $\mathcal L$。

投影 $X=q(U,V)$。端点处无论辅助 $V$ 如何运动，$X$ 都是同一个常值尖端路径，因此转移在压缩纤维上恒定，确实下降为 $K$ 上的 Markov 族。辅助球面变量并未指定可观测的尖端方向或切标架。

从内部出发，令 $r_+=u_*-U$。$b/r_+$ 与 $s/r_+$ 有界，直至端点，因而

$$
d\log r_+=\left(-\frac b{r_+}-\frac{s^2}{2r_+^2}\right)dt-\frac s{r_+}dB.
$$

停在 $r_+=\epsilon$ 或时间 $T$：漂移绝对值至多 $CT$，鞅括号至多 $CT$。鞅最大值不等式使到达 $\epsilon$ 的概率至多 $CT/(|\log(\epsilon/r_+(0))|-CT)^2$，当 $|\log(\epsilon/r_+(0))|>CT$ 时成立；固定 $T$ 时，对足够小的 $\epsilon$ 该条件成立，且此界随 $\epsilon\downarrow0$ 趋零。对 $r_-=u_*+U$ 同样计算，在 $|\log(\epsilon/r_-(0))|>CT$ 时得到相应的界；固定 $T$ 时，该条件也对足够小的 $\epsilon$ 成立，且界趋零，故两尖端均不能在有限时间内到达。与常值端点解同步耦合，又有 $\mathbb E\sup_{t\le T}|U_t\mp u_*|^2\le C_T|U_0\mp u_*|^2$。嵌入满足 $|q(u,v)-p_\pm|\le C|u\mp u_*|$，一致于 $v$，所以任意内部点趋于尖端时，整条路径律趋于该常值路径。

内部的逆坐标连续，SDE 稳定性及刚才一致于角向的尖端估计证明 $x\mapsto Q_x$ 在每个上述路径空间上弱连续。另由有界系数与 Lipschitz 的 $q$，有 $\sup_x\mathbb E_x\sup_{s\le t}|X_s-x|^2\le C(t+t^2)$。对 $C(K)$ 上的一致连续函数，这给出半群强连续；路径保守且连续，故得到 Feller 族。在其自然滤过的通常右连续增广下，将停时从上用二进网格逼近，利用路径和 $P_th$ 的连续性传递离散 Markov 等式，即得强 Markov 性；亦见 [Shalizi 定理 194，页 105–106](https://www.stat.cmu.edu/~cshalizi/754/notes/lecture-14.pdf)。

其他连续保守完备化在每个紧内部带上由局部光滑 SDE 唯一性确定停止律。上述停时对数估计适用于其局部鞅问题，阻止有限时间从内部流失；穷尽带宽即得相同内部律。Feller 连续性再强迫 $P_th(p_\pm)=\lim_{x\to p_\pm}P_th(x)=h(p_\pm)$，所以吸收是推得的。用一维术语核对，径向尺度密度为 $f^{-2}$，速度密度为 $D$；离任一端点距离 $r$ 时 $f^2\sim r^2/2$、$D\sim1$，尺度发散如 $2/r$。入口检验的被积量为端点侧速度质量乘 $f^{-2}$，渐近 $2/r$，积分亦发散，故开放径向区间的端点是自然边界。特别地，它既不能从内部退出，也不能从端点进入内部；在紧体上伴随的是刚证明的吸收 Feller 值。

**一致的反射带逼近。** 原带过程由同一方程、径向增加向内调节 $dK^- -dK^+$ 表示，调节分别只在 $U^\ell=-\ell,+\ell$ 时增长。区间反射映射存在唯一、保持连续输入且对一致范数 Lipschitz，见 [Kruk–Lehoczky–Ramanan–Shreve，*An explicit formula for the Skorokhod map on [0,a]*（2007），定义 1.2、定理 1.4、推论 1.6，页 5–7](https://arxiv.org/pdf/0710.2977)。将 $[0,2\ell]$ 平移到 $[-\ell,\ell]$；初态在该区间，驱动连续，$b,s$ 为 Lipschitz。对此映射作 Picard 迭代及上述积分估计得到唯一反射 SDE，Neumann 测试消去调节项，故与原带过程一致，包括从切口起步。

以相同 $(u,v),B,W$ 耦合带解与全局解，记 $\delta=u_*-\ell$、$Z_t=U_t^\ell-U_t$、$\psi(z)=(|z|-\delta)_+^2$。在上切口 $Z\ge-\delta$，于是 $-\psi'(Z)dK^+\le0$；下切口 $Z\le\delta$，于是 $\psi'(Z)dK^-\le0$。$\psi'$ 连续且绝对连续，故广义 Itô 公式无局部时项，或以光滑凸逼近取得同式。由 Lipschitz 系数与 $|Z|^2\le2\psi(Z)+2\delta^2$，漂移至多 $C(\psi+\delta^2)$，鞅 $M$ 满足 $d\langle M\rangle\le C\psi(\psi+\delta^2)dt$。因此鞅最大值不等式及 Young 不等式给出

$$
\begin{aligned}
\mathbb E\sup_{r\le t}\psi(Z_r)&\le\tfrac12\mathbb E\sup_{r\le t}\psi(Z_r)\\
&\quad+C_T\int_0^t\left(\mathbb E\sup_{r\le s}\psi(Z_r)+\delta^2\right)ds,\\
\mathbb E\sup_{t\le T}|U_t^\ell-U_t|^2&\le C_T\delta^2.
\end{aligned}
$$

第二式由吸收第一项、Gronwall 及 $Z_0=0$ 得出。球面方程在紧载体上的联合 Lipschitz 稳定性进一步给出 $\mathbb E\sup_{t\le T}|V_t^\ell-V_t|^2\le C_T\delta^2$。$q$ 为 Lipschitz，遂有相同阶的实际体路径平方距离界，常数与 $\ell$ 及带内初态无关。该统一耦合先把任意 $\eta_n$ 的带路径律与 $Q_{\eta_n}$ 比较；再由已证的路径律连续性，对每个有界连续路径测试 $F$，$x\mapsto Q_xF$ 属于 $C(K)$，故 $Q_{\eta_n}\Rightarrow Q_\eta$。不需要角向提升收敛，尖端估计已一致消去该坐标。这证明全部所述初始律的路径极限。

**统一微观几何。** 以下令 $p=f^2$、$\epsilon=u_*-L$，$\widehat u_j$ 为实际有理弦顶点的纬度，$u_j$ 仍为标称中心；常数只依赖共同误差界、角步比较常数与固定体几何。闭子午弦图 $x=2t/(1+t^2),y=(1-t^2)/(1+t^2)$ 在 $0\le t\le1$ 上角导数的绝对值为 $2/(1+t^2)$，故 $|\widehat u_j-u_j|\le C_0h^5$ 一致至两端。$f(u)$ 与 $u_*-|u|$ 一致可比，因此 $f(u_j)\ge c(\epsilon+h/2)\ge ch$，且 $f(\widehat u_j)/f(u_j)=1+O(h^4)$；相邻实际纬度差为 $h+O(h^5)$，有序且仍位于切口内。

径向边的法线内积为 $\cos(\sqrt2(\widehat u_{j+1}-\widehat u_j))$，故 $\tau_{\rm rad}=h^2+O(h^4)$。第 $i$ 轴的任一角向边精确满足

$$
N_x\cdot N_y=1-\cos^2(\sqrt2\widehat u_j)(1-\cos\delta)(1-v_i^2).
$$

所以所有非恒等边最终锐角，$0<\tau_N\le C_1h^2$；角向钟为零恰在旋转轴上的恒等边，可略去。径向法线短弧在两端纬度之间。角向法线短弧的夹角记为 $\beta=O(h)$，其比例位置 $t\in[0,1]$ 的第一分量为 $\sin(\sqrt2\widehat u_j)\cos((t-1/2)\beta)/\cos(\beta/2)$。逆正弦在该带一致光滑，故纬度鼓出至多 $C_2h^2$，小于外行至切口的 $h/2+O(h^5)$ 距离。整条弧因而仍在原切口内，离任一尖端至少 $\epsilon+h/4$。闭法线带上的逆 Gauss 体映射为 $\Psi(z,Z)=(1/2+z/\sqrt2,(1/\sqrt2-1/(2|Z|))Z)$，其中 $|Z|\ge1/\sqrt2$；其导数一致有界，每条原实际弧的环境直径遂至多 $C_3h$。这些估计只用原弧迹、连续性与规定总时长，未改变弧内速度。

**消去奇异速率。** 令 $G$ 为原辅助生成元，略去恒等自环，$\lambda(x)=\sum_yG(x,y)$，$P(x,dy)=G(x,dy)/\lambda(x)$。实际边选择正是 $P$，每次仍累加目的地相关的原 $\tau_N$，不另加辅助指数等待。定义 $a_n=\sum_yG\tau_N$、$D_n(j,v)=p(u_j)a_n(j,v)$。每个现存径向邻边对 $D_n$ 的贡献为 $p(u_j\pm h/2)(1+O(h^2))$。角向项由上式、$-\log(1-z)=z+O(z^2)$ 及 $\sum_i(1-v_i^2)=2$ 得 $2\cos^2(\sqrt2u_j)+O(h^2)$，一致于 $v$，包括旋转轴。内行两径向项之和为 $2p(u_j)+O(h^2)$，外行恰少去 $p(L)$。从而

$$
D_n=D-p(L)1_{\rm outer}+O(h^2),\qquad
\|D_n-D\|_\infty\le C_4(h^2+\epsilon^2),\qquad 0<c\le D_n\le C_5.
$$

允许的质量与速率误差只增加上述统一余项；没有对误差求导。角向钟项还给出 $a_n\ge c/p(u_j)$。对每个固定网格，有限行与紧球面上的原速率有界，辅助过程无爆炸，且 $a_n$ 有正上下界。

**同一路径上的精确钟比较。** 在原辅助路径 $X(s)$ 上保留 $C(s)=\sum_{r\le s}\tau_N(X(r-),X(r))$，令 $A(s)=\int_0^s a_n(X(r))dr$、$\theta=A^{-1}$，只为证明引入 $Y(t)=X(\theta(t))$、$R_n(t)=C(\theta(t))$。$A$ 连续严格递增且趋于无穷。$Y$ 的生成元为 $B_n=G/a_n$，但它不是替换实际等待律的新模型；实际路径稍后仍由 $R_n$ 与原弧恢复。精确补偿恒等式给出 $R_n(t)-t$ 为鞅，且

$$
\frac{d\langle R_n-\operatorname{id}\rangle_t}{dt}
=\frac{\sum_yG(Y_t,y)\tau_N(Y_t,y)^2}{a_n(Y_t)}\le C_1h^2,
\qquad
\mathbb E\sup_{t\le H}|R_n(t)-t|^2\le4C_1h^2H.
$$

这保留了边与钟的相关性。固定网格时，在二进时段用此最大值界及 Borel–Cantelli 得 $R_n(t)/t\to1$ 几乎处处，故 $C(s)\to\infty$，原实际时间没有 Zeno 累积。统一钟界是在此证明坐标中成立；未将固定带的辅助时间括号界冒充为全局统一界。

**移动反射切口的鞅闭合。** 在 $Y$ 中使用标称径向坐标 $U=u_j$ 和原 $V=v$。现存径向速率为 $p(u_j\pm h/2)/(h^2D_n)(1+O(h^4))$，角向速率为 $1/(\delta^2D_n)(1+O(h^4))$；总速率至多 $C_6h^{-2}$，两坐标的跳长至多 $C_7h$。令 $\ell_h=L-h/2$，在上、下外行分别令 $k_n^\pm=p(L)/(hD_n)$，其他处为零，并设 $K_n^\pm(t)=\int_0^t k_n^\pm(Y_r)dr$。这是原单向外行漂移的代数分解，没有添加边或改变速率。其形式为 $U_t=U_0+\int_0^t b_n(Y_r)dr+M_t^u+K_n^-(t)-K_n^+(t)$，其中 $b_n=B_nU-k_n^-+k_n^+$。所有行均有 $b_n=[p(u+h/2)-p(u-h/2)]/(hD_n)+O(h^3)\to p'/D$ 一致收敛。径向括号速率是现存径向速率之和乘 $h^2$，一致趋于 $2p/D$；外行缺项仅为 $p(L)/D_n=O(\epsilon^2)$。

角向旋转展开及 $\sum_iX_iX_i^{\mathsf T}=I_3-vv^{\mathsf T}$、$\sum_i e_i\times(e_i\times v)=-2v$ 给出角向漂移 $-2v/D_n+O(h^2)$、括号速率 $2(I_3-vv^{\mathsf T})/D_n+O(h^2)$。相对 $O(h^4)$ 的配对误差即使只按一次差分估计，也至多为 $O(h^3)$。径向／角向交叉括号为零，因为每次端点跳跃只改变其中一项。故所有这些特征在全载体上一致趋于上述全局 SDE 的特征。

径向驱动 $U_0+\int b_n+M^u$ 及角向坐标具有统一有界漂移与括号速率、$O(h)$ 跳长；有界停时后长 $\eta$ 的鞅增量二阶矩至多 $C\eta$，漂移增量至多 $C\eta$，也可直接验证一致模量：跳鞅的四阶展开及最大值不等式给出 $\mathbb E\sup_{s\le r\le s+\eta}|M_r-M_s|^4\le C(\eta^2+h^2\eta)$；将 $[0,T]$ 分成长度 $\eta$ 的区间并作并集界，固定模量阈值时的概率至多 $C_T(\eta+h^2)$，先令网格趋细、再令 $\eta\downarrow0$ 即得紧性及连续极限。径向分解恰为区间 $[-\ell_h,\ell_h]$ 上的 Skorokhod 问题：$K_n^\pm$ 非减且只在相应端点增长。前引区间映射的显式 $\Gamma_{[0,a]}=\Lambda_a\Gamma_{[0,\infty)}$ 公式由上确界、下确界、最小值与正部组成，因而对一致范数 Lipschitz，且当 $a$ 趋于正数时连续；平移即适用于此处 $2\ell_h\to2u_*>0$ 的移动区间。它把驱动的连续极限紧性传给 $U$ 及净调节项。单侧调节项也可联合取极限：在驱动振幅小于半区间宽的时段不能交替触及两端，各调节增量由驱动振幅控制；区间公式遂给出两者的连续极限与端点支撑条件。

有界括号与 $O(h)$ 跳长还给出 $\mathbb E\sup_{t\le T}|M_t|^4\le C_T$，故鞅及积鞅恒等式一致可积；一致特征收敛将它们的恒等式传给每个联合子列极限。径向驱动极限的括号为 $2p(U)/D(U)\,dt$，角向括号为 $2(I_3-VV^{\mathsf T})/D(U)\,dt$，交叉为零。补加球面法向的独立 Brownian 分量，并在径向系数为零处补加独立分量，连续鞅的 Brownian 表示给出上述相互独立的 $B,W$。所得方程正是前述全局 SDE 加端点向内调节。它的解唯一且调节实际为零：原无调节 SDE 已留在 $I$，因而是一个反射解；两反射解同步驱动时，平方差中的每个调节项非正，Lipschitz 估计与 Gronwall 给出径向唯一性，再给出角向唯一性。因此极限是既定 $Q$，没有新增边界规则。

尖端控制也可在微观层直接量化。对上尖端写 $r=u_*-u$、$r_0=u_*-\ell_h=\epsilon+h/2$，取 $F_h(u)=(\ell_h-u)^2+r_0^2$，则 $r^2/2\le F_h\le r^2$。内行记 $d=\ell_h-u$、$p_\pm=p(u\pm h/2)$，则 $B_nF_h=[2d(p_--p_+)/h+p_-+p_+]/D_n$，加上原相对速率误差。由 $p_\pm=O(r^2)$、$p_--p_+=O(hr)$、$d\le r$ 及 $h\le2r$，得 $B_nF_h\le CF_h$；上外行唯一向内差为 $h^2$，同界仍成立；下外行该差非正。角向差为零，原相对误差保持此界。于是 $e^{-Ct}F_h(U_t)$ 为非负超鞅，在首次 $r\ge\rho$ 停止，得 $\Pr(\sup_{t\le H}r(U_t)\ge\rho)\le2e^{CH}r(U_0)^2/\rho^2$。下尖端由精确反射同证。结合钟比较与弧直径界，此估计也控制原实际路径的趋尖端制备，且不含网格／尖端间隙比。

**恢复原弧及全部初始律。** 在 $[0,T+1]$ 上若 $\sup|R_n-\operatorname{id}|\le\zeta<1/2$，单调广义逆 $E_n(t)=\inf\{s:R_n(s)>t\}$ 在 $[0,T]$ 上与恒等相差至多 $\zeta$。$Y(E_n(t))$ 为跨越该实际钟值的原边端点；实际弧位置与它至多相差 $C_3h$，换回实际纬度另有 $O(h^5)$。已经证明 $Y$ 具有连续极限，故其在趋零时间窗内的环境模量依概率趋零；精确钟最大值界遂使原连续弧与证明坐标具有同一路径极限。初始已选边的剩余时长至多 $C_1h^2$，当前点与目的端点距离至多 $C_3h$；走完此边后，基选择核仍为原 $P$，与进入标架无关。以同一后续抽样耦合，从端点起步的路径与相位路径只差这个趋零时间平移和首弧直径，连续极限紧性使此误差一致消失。

最后，对任意给定的当前初始律序列，将目的端点的 $(U,V)$ 律沿子列提升。紧空间 $I\times S^2$ 使其总有进一步弱极限；其 $q$ 像必为 $\eta$，因为当前点与目的端点一致相近。上面的反射鞅识别对每个这样的提升律均适用，投影后的未来律只依赖 $q$ 像：内部 $q$ 单射，两端整条纤维都给相同的吸收路径。因此每个子列极限都是 $Q_\eta$，证明所有弱当前位置律的直接联合收敛。这里没有先取固定带网格极限，也没有选取适宜的对角序列。

**平稳律及其穷尽。** 精确带密度为 $D\,du\,d\sigma/\int_{-\ell}^{\ell}D$。$D$ 连续正且有界，支配收敛给出极限 $\mu$，无端点原子。以 $x=\sqrt2u$ 展开 $D=3\cos^2x-\sqrt2\cos x+1/2$，积分于 $[-\pi/4,\pi/4]$ 得 $Z=(\pi-1/2)/\sqrt2$。在刚证的全初态路径收敛中取带平稳律，对连续单时及双时测试传递平稳性与双时对称性，故 $\mu$ 平稳且可逆。两个吸收点质量及其与 $\mu$ 的凸组合也如此。

反之，内部与两尖端不交换质量，不变概率的内部限制仍是不变有限测度；若质量非零，将其归一化为 $\rho_0$。其径向边际记为 $\rho_U$，令 $\nu=D^{-1}\rho_U$。紧支撑径向测试的平稳等式为 $\int(f^2\phi')'d\nu=0$，即分布意义的 $(f^2\nu')'=0$。因此 $f^2\nu'=C$，再积分得 $\nu=(A+CS(u))du$，$S'=f^{-2}$。$S$ 在两端分别趋于负、正无穷，非负性迫使 $C=0$；归一化给 $\rho_U=Z^{-1}Ddu$。

若球谐函数 $Y$ 满足 $-\Delta_SY=\lambda Y$、$\lambda>0$，则对有界紧支撑 $g$，独立的角向 Brownian 运动给出

$$
P_t(gY)(u,v)=Y(v)\,\mathbb E_u\left[g(U_t)\exp\left(-\lambda\int_0^tD(U_s)^{-1}ds\right)\right].
$$

条件于径向路径，角向只是生成元 $\Delta_S$ 的球面 Brownian 运动按所示时钟运行，故此式由球谐本征方程得到。其绝对值至多 $\|g\|_\infty\|Y\|_\infty e^{-\lambda t/\max D}$。对 $\rho_0$ 积分并用不变性，令 $t\to\infty$，得所有非恒定球谐矩均为零。球谐多项式稠密于 $C(S^2)$，紧支撑径向测试穷尽内部，因此 $\rho_0=Z^{-1}Ddu\,d\sigma$，证得上述全部不变概率分类。这一步识别不变测度，并未断言全局混合或速率。

**反射与正性。** $f,D,s$ 偶而 $b$ 奇，将 $(U,B)$ 换成 $(-U,-B)$，保持 $(V,W)$，方程不变，带调节项互换。因此 $R$ 与全局半群对易，并交换两尖端，给出所述等权判据。对任一可逆不变 $\rho$ 的双侧平稳过程，取有界未来柱函数 $F$，写 $G(x)=\mathbb E[F\mid X_0=x]$。过去与未来给定 $X_0$ 条件独立，时间反向可逆，故普通时间反射配对为 $\int|G|^2d\rho$。若 $\rho$ 还满足 $R$ 不变，时间反射再复合 $R$ 的配对为 $\int\overline{G(Rx)}G(x)d\rho$。在由 $R$ 不变状态观测生成的未来代数，即 $K/R$ 的未来柱代数上，半群对易使 $G\circ R=G$，所以仍为条件平方范数。不能扩到完整位置代数：取 $F=u(X_0)$，它在锥尖也连续，则在 $\mu$ 下复合配对为 $-\int u^2d\mu<0$。

原微观平稳相位律也有同一极限。确切地，未归一辅助律为 $\mu_n(j,dv)=\widehat w_jd\sigma$，平稳边／年龄律为 $Z_n^{-1}\mu_n(dx)G(x,dy)\,ds$、$0\le s<\tau_N(x,y)$。其边起点边际为 $Z_n^{-1}\mu_na_n$；由 $\widehat w_ja_n=hD_n(1+O(h^4))$ 及上述统一估计，Riemann 和给出 $Z_n\to Z$ 和起点律趋于 $\mu$。原弧内位移至多 $C_3h$，故实际当前位置律也趋于 $\mu$，全初态联合定理再给出平稳路径极限。此处没有从辅助可逆性推断有限物理读出的反向；后者仍须实际弧剖面与相位反向的交织证据。

该结论完备化一个已构造的实际法线时间基过程。固定正则带上的密度及双时分离论证保留原范围；全局尖端起步有原子且路径恒定，故不继承全初态密度或分离结论。直接联合极限只针对三维基路径，未给出尖端标架、标架／刷新算子极限或全局混合速率。有限 $A_{70}$ 原生弧、光滑椭圆的带符号 $S^3$ 配准障碍与本节退化时钟有不同生成元及观测合同。此基过程没有选定物理制备、RH 能量耦合或正交一次／两次的物理等价；冻结 RH 仍是其原算术输入。

## 实际反射法线时间标架过程上的 RH 能量 {#ou-marked-normal-frame-rh}

`MODEL / ARGUED` 保持原累积法线时间和水平输运。先保留固定正则带的构造，再回答三维子午模式在两切口趋于尖端时是否保留完整归一化。答案是肯定的：其极限为唯一正偶单位基态，能量严格介于零与 $1/4$ 之间；相应奇异标量算子的本质谱从 $9/8$ 开始。下面分别证明标量定义域、原 Neumann 模式极限以及平稳内部标架上的读数，不用基过程的尖端完备化代替标架证明。

记 $a(u)=\|dN\|_g^2$、$p=f^m$，使用基密度正比于 $ap$ 且条件标架为 Haar 的平稳律 $\mu_e$。其正自伴 Hamilton 算子为 $H_0=-a^{-1}\mathcal L_H$；全局三维实现的闭形式在下文给出。令 $\Pi$ 为切标架纤维上的条件 Haar 平均。实际水平输运以等距变换将进入标架送到最终标架，且基空间转移独立于进入标架，因此保持条件 Haar 并给出 $\Pi e^{-tH_0}=e^{-tH_0}\Pi$。精确有理旋子转移也直接满足此式。实际标架反射对易于这两个算子。

使用[导入的 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)提供的临界线零点。固定宽度 $w>0$，每个带符号纵坐标出现 $\gamma$ 保持原概率 $A/(w^2+\gamma^2)$，其中 $A$ 由完整出现律归一化，所有解析重数逐项计入。将该律按 $\lambda=|\gamma|$ 推前得到 $p_\lambda$。条件于持续标记 $\lambda$ 与独立指定的固定增益 $\kappa>0$，以每单位实际累积法线时间速率 $\kappa\lambda$ 加入标架 Haar 刷新，保持实际基路径。其转移精确为

$$
P_{\lambda,t}=e^{-tH_0}\big[e^{-\kappa\lambda t}I+(1-e^{-\kappa\lambda t})\Pi\big].
$$

对易与投影恒等式使其为保持 $\mu_e$ 的强连续对称 Markov 半群。等价地，在独立 Poisson 标架重置事件之间沿实际随机平行输运运动。各纤维的非负 Hamilton 算子为 $H_\lambda=H_0+\kappa\lambda(I-\Pi)$；记完整直积分为 $H_{\rm RH}$，它保持实际反射商。故其平稳未来商观测的截面反射配对是平方条件范数。

此直积分采用最大图定义域：各 $\Psi_\lambda\in\mathcal D(H_0)$，且 $\sum_\lambda p_\lambda\|H_\lambda\Psi_\lambda\|^2<\infty$，同时 $\sum_\lambda p_\lambda\|\Psi_\lambda\|^2<\infty$。每个有限标记纤维只是有界自伴扰动，故其定义域确为 $\mathcal D(H_0)$。热与幺正演化由有界谱函数给出；对任一向量，删去标记尾部造成的演化误差至多为该尾部向量范数的两倍。因而完整概率律足够，不要求标记矩。特别地，对标记恒定的单位模式可以属于 Hilbert 空间而不属于直积分生成元定义域。

有一个特定反射几何模式给出精确读数。令 $E_u$ 为单位子午场、$h_f=f'/f$。对标架观测 $F_g(x,F)=\langle g(u)E_u(x),Fe_j\rangle$（$e_j$ 为切列），实际水平生成元等于在标架上计算粗联络 Laplacian。在正交单位扭积标架中选取给定点处球面联络为零的角场 $E_i$。有 $\nabla_{E_u}E_u=\nabla_{E_u}E_i=0$、$\nabla_{E_i}E_u=h_f E_i$，且 $\nabla_{E_i}E_i$ 的子午部分为 $-h_f E_u$。对 $gE_u$，各角向二阶协变导数加方向修正贡献 $(h_f g'-h_f^2g)E_u$，径向贡献 $g''E_u$。因此 $H_0F_g=F_{\mathscr H_mg}$，其中 $\mathscr H_mg=a^{-1}(-g''-mh_fg'+mh_f^2g)$。

几何特征模式方程及反射边界条件为

$$
-(p g')'+m p h_f^2 g=E a p g,\qquad g'(\pm L)=0.
$$

因权在正则带上光滑且有正上下界，在质量约束 $\int ap g^2=1$ 下由紧 $H^1$ 嵌入，带权最小化存在极小者。Rayleigh 值 $E$ 为正，因为零能量要求 $g$ 恒定且 $h_fg=0$，故 $g=0$。最低特征函数为正且偶：取绝对值保持能量，ODE 唯一性排除非负解的零点，Neumann 初值唯一性给出单重性，径向系数的反射对称性给出偶性。取有向约定 $J$ 翻转的切列 $e_j$。实际反射将 $E_u$ 送至反射点的负子午场，且 $SFJ$ 的所选携带列也换号，故观测为偶。若直接反射一个物理向量，则取奇特征函数以得到同样偶性。用条件 Haar 切列协方差 $I/d$ 将 $F_g$ 归一至单位范数。其纤维均值为零且 $H_0F_g=EF_g$。

**全局标量形式与结论。** 以下只取三维、$m=2$，以 $I^\circ=(-u_*,u_*)$ 区分开放内部与前节的闭区间。令 $p=f^2$、$D=ap=6f^2+4f+1$、$V=2(f')^2$。在 $\mathcal H=L^2(I^\circ,Ddu)$ 上定义

$$
\begin{aligned}
\mathfrak q[g]&=\int_{I^\circ}(p|g'|^2+V|g|^2)du,\\
\mathcal D(\mathfrak q)&=\{g\in AC_{\rm loc}(I^\circ):\|g\|_{\mathcal H}^2+\mathfrak q[g]<\infty\}.
\end{aligned}
$$

这是紧支撑光滑测试形式的闭包。其唯一自伴算子是 $Hg=D^{-1}[-(pg')'+Vg]$ 的最大 $L^2$ 实现；两端均为 limit point，$pg'\to0$ 自动成立，不另施端点值或经典 Neumann 导数。其本质谱为 $[9/8,\infty)$，预解算子不紧。原切口 Neumann 最低能量 $E_L$ 严格递增到正的单重孤立特征值

$$
0<E<\frac{\pi-2}{2\pi-1}<\frac14.
$$

按 $\int_{I^\circ}Dg^2du=1$ 归一的正偶基态 $g$ 唯一，在 $0<u<u_*$ 严格递减。原正单位 $g_L$ 的零延拓在 $L^2(Ddu)$ 强收敛、在每个内部紧集上按任意有限阶 $C^k$ 收敛，并在闭区间上一致收敛到 $g$ 的零尖端延拓；常值延拓还在加权形式范数中强收敛。零延拓在有限切口有跳跃，故不冒充形式域元素。

**奇异定义域。** 在任一端点令 $r$ 为向内距离。直接展开原宽度得到 $f=r/\sqrt2-r^2/2+O(r^3)$、$p=r^2/2-r^3/\sqrt2+O(r^4)$、$V=1-2\sqrt2r+O(r^2)$，而 $D=1+O(r)$。取 Liouville 坐标 $x(u)=\int_0^u\sqrt{D(v)}/f(v)\,dv$ 及因子 $s=(pD)^{1/4}$。令 $(\mathcal Ug)(x)=s(u)g(u)$，则

$$
\mathcal U H\mathcal U^{-1}=-\partial_x^2+Q(x),\qquad Q=V/D+s_{xx}/s.
$$

$x$ 将 $I^\circ$ 映到整条实线，且 $s^2dx=Ddu$，所以 $\mathcal U$ 幺正；代入 $g=y/s$ 并微分，交叉一阶项恰好抵消。两端 $|x|=-\sqrt2\log r+O(1)$、$s=c r^{1/2}(1+O(r))$，因而 $Q\to1+1/8=9/8$，且 $Q$ 为光滑有界实函数。实线上的 $-\partial_x^2$ 由 Fourier 变换在 $H^2(\mathbb R)$ 自伴；有界实乘法扰动仍自伴，截断与磨光在 $H^2$ 中稠密，故 $C_c^\infty$ 是算子核。若 $y$ 及 $-y''+Qy$ 在 $L^2$，有界 $Q$ 使 $y''\in L^2$，Fourier 变换遂给出 $y\in H^2$。所以 $\mathcal D(H)=\mathcal U^{-1}H^2(\mathbb R)$：原坐标中恰要求 $g\in\mathcal H$、$g,pg'\in AC_{\rm loc}$，且上式微分表达式 $Hg\in\mathcal H$。

有界实 $Q$ 的半线端点为 limit point：两个平方可积解的局部截断能量估计给出其导数在尾部平方可积，Wronskian 沿一列趋无穷点趋零；其常值因而为零，解线性相关。这在两端排除额外自伴边界参数。原坐标中 $(pg')'=Vg-DHg\in L^1$，故通量有有限极限；若非零，由 $p\sim r^2/2$ 积分得 $g$ 有非零 $r^{-1}$ 主项，违反平方可积，故自动零通量。

形式域的完备性由局部加权 $H^1$ 完备性与 Fatou 得到。取端点宽 $\epsilon$ 的截断 $\chi_\epsilon$，在其导数支撑上 $p\le C\epsilon^2$、$|\chi_\epsilon'|\le C/\epsilon$，于是新增的导数能量至多 $C\int_{r<2\epsilon}|g|^2du\to0$。其余尾能量由可积性趋零，内部磨光证明所述核闭包等于最大有限能量形式。常数 $1$ 属于算子域，因 $H1=V/D$ 有界；另一方面，靠一端取光滑截断乘 $r^{-1/4}$ 也在最大算子域中。故一般域元素无需有有限端点值。

**阈值与最低模式。** 因 $Q\to9/8$，在足够远的两尾上 $Q\ge9/8-\epsilon$。于固定两点作 Neumann 分割后，中间紧区间只有有限多个低于 $9/8-\epsilon$ 的能量，两尾没有；极小极大原理排除阈值以下的本质谱。对每个 $k\ge0$，将归一光滑波包 $\ell^{-1/2}\chi((x-R)/\ell)e^{ikx}$ 放在 $R\to\infty$、$\ell\to\infty$ 的互不相交尾区，取支撑上 $Q\to9/8$，其能量残差范数趋零，且弱趋零。这给出所有 $9/8+k^2$ 的 Weyl 序列，也直接否定形式嵌入及预解算子紧性。

以下直接证明最低值的取得及原带归一化，避免从预解收敛推断特征向量收敛。写 $W=V/D=(1-4f-4f^2)/(1+4f+6f^2)$。它在正半区严格从零增至一。正偶带基态满足 $(pg_L')'=D(W-E_L)g_L$，且两端通量为零。积分右侧得 $0<E_L<W(L)$；$W-E_L$ 只有一次变号，所以 $pg_L'$ 先降后升，在 $0<u<L$ 严格为负。对归一化 Rayleigh 等式随切口求导，内部项由本征方程抵消，Neumann 边界项给出

$$
\begin{aligned}
\frac{dE_L}{dL}&=2D(L)g_L(L)^2[W(L)-E_L]>0,\\
E_L&\le\frac{\int_{-L}^L Vdu}{\int_{-L}^L Ddu}
<\frac{\int_{I^\circ}Vdu}{Z}=\frac{\pi-2}{2\pi-1}.
\end{aligned}
$$

所用带本征对随 $L$ 光滑：将区间缩放为固定区间，系数光滑且最低根单重，归一化常微分方程的隐函数定理适用。严格的常数试函数比值比较来自 $W$ 随 $|u|$ 严格递增。固定 $0<u_0<u_*$，带质量及 $\int p|g_L'|^2\le1/4$ 在 $u_0$ 附近给出统一 $H^1$ 值界；严格递减性使 $g_L(u)\le C_{u_0}$ 对所有 $u_0\le u\le L$ 成立。故两端均有 $\int_{r<\epsilon,\ |u|<L}Dg_L^2du\le C\epsilon$。这是独立的双尾紧性估计。

内部 ODE 估计和对角选列给出局部任意有限阶 $C^k$ 极限 $g$ 与能量极限 $\bar E$。双尾界使其完整质量为一；Fatou 给出有限形式能量，分布方程与最大域识别给出 $Hg=\bar E g$。每个紧支撑测试最终属于所有带的 Neumann 形式域，故 $\bar E\le\inf\mathfrak q/\|\cdot\|^2=E$，反向由所得单位特征向量给出，因而 $\bar E=E$。零能量会同时迫使 $g$ 为常数且 $Vg=0$，所以 $E>0$。常数的全局 Rayleigh 值是上式右端，但常数不满足本征方程，因为 $W$ 非常数，故该上界严格。阈值之下的谱离散，所得 $E$ 因而孤立。

取绝对值保持极小值，内部 ODE 唯一性使非负基态处处正。两最低解的 Wronskian 恒定，limit-point 端使其为零，故单重；偶系数与正单位归一化给出偶性及唯一性，所有子列于是收敛到同一个 $g$。原端点方程是解析正则奇点方程，指标根为 $\alpha=(\sqrt{9-8E}-1)/2\in((\sqrt7-1)/2,1)$ 与 $-1-\alpha$，并给出

$$
g=c_\pm r^\alpha(1+O(r)),\qquad c_\pm>0.
$$

将 $g=r^\beta\sum_{n\ge0}a_nr^n$ 代入，首项为 $\beta(\beta+1)=2(1-E)$；两根之差在 $(\sqrt7,3)$，不是整数。递推的主分母为 $n(n+2\beta+1)$，对正整数 $n$ 非零且按 $n^2$ 增长；其余系数在零点解析，以几何级数作主级数即得正收敛半径，给出两 Frobenius 解。负根解不在 $L^2$，正解的首系数不能为零，故上式以及 $|g'|\sim c_\pm\alpha r^{\alpha-1}$ 成立。基态值趋零而经典导数发散。通量积分与 $W-E$ 的一次变号还给出 $g'<0$ 于正半区。给定接近端点的固定 $u_0$，$\sup_{u\ge u_0}g_L(u)\le g_L(u_0)\to g(u_0)$，再令 $u_0\uparrow u_*$，并在另一端反射，得到两种延拓的一致收敛。常值延拓 $\bar g_L$ 的尾导数为零，且 $\mathfrak q[\bar g_L]=E_L+\int_{|u|>L}Vg_L(L)^2du\to E$；其质量趋一。形式弱收敛及范数收敛于是给出加权形式强收敛。

**原带算子的比较。** 令 $R_L$ 为限制到 $(-L,L)$、$J_L$ 为零延拓。$J_L$ 是 $L^2(Ddu)$ 空间之间的等距嵌入，$R_L=J_L^*$、$J_LR_L\to I$。对非实 $z$ 和任意 $\phi\in C_c^\infty(I^\circ)$，充分大的 $L$ 使 $\phi$ 在切口附近恒零。因而 $R_L(H-z)\phi=(H_L-z)R_L\phi$，应用带预解并零延拓即得 $J_L(H_L-z)^{-1}R_L(H-z)\phi=\phi$。

$C_c^\infty$ 是 $H$ 的算子核，故 $(H-z)C_c^\infty$ 稠密；预解范数至多 $|\operatorname{Im}z|^{-1}$，上式遂推广到每个固定 Hilbert 向量的强预解收敛。在尾空间补零算子可将这些算子置于同一空间。谱截断后用连续谱函数的一致逼近，得 $J_Le^{-tH_L}R_L\to e^{-tH}$（$t\ge0$）及 $J_Le^{-itH_L}R_L\to e^{-itH}$，对每个向量在紧时间段上一致强收敛。具体地，紧支撑核向量具有一致有界的 $\|H_LR_L\phi\|$，先控制高能谱尾，再用这些向量的稠密性及演化的收缩性推广；这同时处理 $t=0$。固定有界实径向乘法 $r$ 保持同一算子核和统一谱下界，故此证明也给出 $H_L+r$ 到 $H+r$ 的上述极限。这里没有范数预解收敛结论。

**实际平稳内部标架。** 取此前径向规范的紧光滑角向／标架载体，以 $\nu$ 表示球面 Haar 乘条件标架 Haar，均归一化；只在 $I^\circ$ 上考虑实际法线 $N$ 和标架。平稳测度为 $d\mu_e=Z^{-1}Ddu\,d\nu$。在紧支撑光滑函数上取水平形式

$$
\mathcal E(B)=\frac1Z\int\left(p|\partial_u B|^2+\sum_i|H_i(u)B|^2\right)du\,d\nu.
$$

各 $H_i$ 的流在基空间保持球面 Haar，在纤维上是保持 Haar 的等距输运，故对 $\nu$ 无散度。分部积分使其导数可闭，局部穷尽使上述和形式可闭；Lipschitz 截断的链式法则给出 Markov 性。常数由径向端点截断逼近，其新增能量为 $O(\epsilon)$，而质量损失趋零，故 $1$ 在闭形式域且能量零，半群保守。其局部生成元确为原 $a^{-1}\mathcal L_H$。内部光滑 SDE 的局部唯一性、前节径向对数非击中估计和紧纤维排除有限时爆炸，将闭形式扩散与实际内部随机输运识别；不存在需填入的尖端初始标架。右纤维作用与水平输运交换并保持此形式，故其闭包的预解与各右作用及其 Haar 平均 $\Pi$ 对易；实际反射也保持形式，给出同样的对易关系，随后由谱演算传给半群。

对所选切列定义 $Tg=\sqrt{3Z}\langle gE_u,Fe_j\rangle$。条件 Haar 协方差 $I_3/3$ 给出 $\|Tg\|_{L^2(\mu_e)}^2=\int D|g|^2du$ 和 $\Pi Tg=0$；此前逐点联络计算在紧支撑核上给出 $H_0T\phi=TH\phi$。闭性先将它延伸到 $\mathcal D(H)$，再以 $(H-z)^{-1}$ 证明 $\operatorname{ran}T$ 在两个共轭预解下均不变，因此是约化扇区。于是 $F_g=Tg$ 是偶、单位、纤维均值零的精确能量 $E$ 模式。完整标架空间中的常数另有零能量，此处 $E$ 指子午扇区最低值。

带概率空间的真实等距嵌入为 $B_LB=\sqrt{Z/Z_L}\,1_{|u|<L}B$，其中 $Z_L=\int_{-L}^LDdu$。其归一带模式 $\sqrt{3Z_L}\langle g_LE_u,Fe_j\rangle$ 恰映到 $TJ_Lg_L$，所以前述模式和算子极限在此扇区保留概率归一化。$gE_u$ 作为环境向量场在 $K$ 两尖端取零后连续；$|F_g|\le\sqrt{3Z}g$ 使标量尖端极限一致于方向、标架及规范。相反，$N$ 在正尖端沿方向 $v$ 趋于 $(1/\sqrt2,v/\sqrt2)$，不同方向不相容；这个零标量极限不选出连续的物理尖端法线或标架。

对于正 Laplace 观测 $L_{\rm RH}(s)=\sum_\lambda p_\lambda e^{-s\lambda}$，该模式的平衡振幅为 $e^{-Et}L_{\rm RH}(\kappa t)$。重构的幺正振幅为

$$
\left\langle F_g,e^{-itH_{\rm RH}}F_g\right\rangle
=e^{-iEt}\sum_\lambda p_\lambda e^{-i\kappa\lambda t}.
$$

移去已确定的几何相位取实部，精确得到原书完整带符号零点余弦 $\sum_\lambda p_\lambda\cos(\kappa\lambda t)$。模式及其特征值采用实际体几何、随机法线输运和累积时钟。谱输入为完整临界线零点律。附加的刷新规则是物理动力学条件，其精确选取可由下列测试检验。

这些式子同时适用于原带模式及刚证明的全局平稳内部模式。$E_L\to E$ 与归一模式强收敛给出带振幅极限，在紧时间段上一致。对一般约化扇区乘标记空间中的向量，先保留有限标记，应用原带的热／幺正极限，再用尾向量范数界去掉截止；对上述标记恒定的单位模式，概率尾 $\epsilon_Q$ 的归一截止振幅误差至多 $2\epsilon_Q$。此界一致于时间、带宽和所有模长至多一的热或幺正因子，故两种极限可任意联合趋近。它使用完整出现律，无需任一正阶标记矩，也不由标量振幅反推全标架算子极限。

在固定标记下，令法线历时中的有界非负偶局部强度 $r_\lambda(u)$ 替换均匀速率。在纤维均值为零的扇区，新 Hamilton 算子为 $H_0+r_\lambda$。对归一特征模式记 $M_\lambda(t)=\langle F_g,\exp[-t(H_0+r_\lambda)]F_g\rangle$。若 $\nu$ 为其正谱概率测度，则每个 $t>0$ 满足 $M_\lambda(2t)-M_\lambda(t)^2=\operatorname{Var}_{\nu}(e^{-t\xi})\ge0.$

仅一个正 $t$ 的取等便迫使谱测度为一点，因为指数在有限非负能量上单射。故 $F_g$ 为 $H_0+r_\lambda$ 的特征向量，进而 $(r_\lambda-c)F_g=0$，其中 $c$ 为常数。全局 Haar 平均的径向概率恰为 $d\eta=Dg^2du$，在整个开放内部严格为正；在带上使用其相应归一版本。故单个 $t>0$ 的两个标记条件测试 $M_\lambda(t)=e^{-(E+\kappa\lambda)t}$、$M_\lambda(2t)=M_\lambda(t)^2$ 精确刻画 $r_\lambda=\kappa\lambda$ 于内部几乎处处，反之亦然。尖端无平稳质量且模式值零，不受此判据约束。辅助度规 Brownian 时间的正恒定速率在法线时间中正比于 $1/a(u)$，在内部非常数，故不满足第二测试。更局部地，$F_g\in\mathcal D(H_0+r_\lambda)$ 使谱二阶矩有限；用 $|e^{-tx}-1+tx|\le t^2x^2/2$ 及支配收敛 Taylor 展开得 $M_\lambda(2t)-M_\lambda(t)^2=t^2\operatorname{Var}_{\eta}(r_\lambda)+o(t^2)$。只需 $r_\lambda$ 有界可测，无需其导数。

这里方差由 $\|(H_0+r_\lambda)F_g\|^2-(\langle F_g,(H_0+r_\lambda)F_g\rangle)^2=\operatorname{Var}_\eta(r_\lambda)$ 得出。相同初始斜率仍不能测出此方差。

上述等号检验条件于完整的持续标记状态。即使每个纤维均已校准为常数 $\kappa\lambda$，非退化标记混合仍在 $E+\kappa\lambda$ 上有谱分散，正时间差一般严格为正；全律也可能没有展开所需的二阶矩。因此不能用无条件混合的零方差来刻画空间速率。这个平稳子午结果不转移到相干 Spin 扇区，不给出全初态物理尖端标架，也不选定物理 RH 增益、耦合或一次／两次正交的物理等价。

隔离的刷新操作本身也有一次／两次作用判据。设紧致标架旋转群上的协变刷新为概率测度右卷积 $R_\nu b=\int U_g b\,d\nu(g)$。它是 Haar $L^2$ 上的收缩算子。若 $R_\nu^2=R_\nu$，Hilbert 空间的收缩投影为正交投影：对像向量 $y$ 与核向量 $z$，收缩性使任意标量 $c$ 均满足 $\|y\|\le\|y+cz\|$，故正交。对像向量 $b$，有 $\int\|b-U_g b\|^2d\nu(g)=2(\|b\|^2-\operatorname{Re}\langle b,R_\nu b\rangle)=0$。强连续性给出对每个支撑平移及支撑生成的闭子群 $G_\nu$ 的不变性。反之每个 $G_\nu$ 不变向量在像中。故 $R_\nu$ 是 $G_\nu$ 的 Haar 平均投影，在恒等元处测试连续函数即可识别测度。若支撑生成整个紧标架群，则幂等刷新精确为全 Haar。有限群载体亦适用。故完整隔离刷新一次／两次等式及生成支撑，连同模式的法线时钟一次／两次测试，给出了选取标记正动力学的显式条件。

## 实际法线时钟与 RH 谱的正路径 Gram {#ou-normal-path-rh-gram}

`MODEL` 取具有共同配准起点和终点的实际法线时钟路径 $\gamma_i$。令 $t_i\ge0$ 为各锐角法线边对数时钟之和，$T_i$ 为由度规联络所得实际切空间等距变换。使用共同已校准的 $d$ 维切标架。中心化完整带符号 Poisson 出现律宽度为 $b>0$，每个带符号零点纵坐标出现 $\gamma$ 的概率为 $A/(b^2+\gamma^2)$，其中 $A=b/Z_b(0)$，计入重数。令 $\Gamma$ 为此带符号标记、$\Lambda=|\Gamma|$、$C(s)=\mathbb E e^{i\Gamma s}=\mathbb E\cos(\Gamma s)$、$L(s)=\mathbb E e^{-s\Lambda}$。对共同正增益 $\kappa$ 定义

$$
K_{ij}=C(\kappa(t_j-t_i))\,\frac{\operatorname{tr}(T_i^*T_j)}{d},
\qquad
K^E_{ij}=L(\kappa(t_i+t_j))\,\frac{\operatorname{tr}(T_i^*T_j)}{d}.
$$

两者均半正定。在复化 Hilbert–Schmidt 矩阵空间上，取 $\|M\|_{\rm HS}^2=\operatorname{tr}(M^*M)/d$；精确特征分别为 $e^{i\kappa\Gamma t_i}T_i$ 与 $e^{-\kappa\Lambda t_i}T_i$，按相应完整标记律积分。对共同均匀制备单位切向量 $V$，两次观测共享同一抽样标记时，由 $\mathbb E VV^T=I/d$，输运向量的内积均值也给出这些 Gram。路径复合将历时因子及有序切矩阵相乘。实际同时反射以同一环境等距变换搬运两端校准并保持法线时间，因此两个核均不变。

在内积为 $24/25$、$23/41$、$552/1025$ 的有理实际直达／折行正交接头中，时钟均为 $t=\log(1025/552)$。相对切向旋转余弦为 $1559/1577$，三维不变迹读数为 $1565/1577$。故两实时特征距离由 Gram 元 $K_{DF}=1565/1577$ 决定，平方距离为 $\|\Phi_D-\Phi_F\|^2=24/1577$。Euclidean 特征距离平方为 $L(2\kappa t)\,24/1577>0$。旋转平面内的固定单位探针差为 $6/\sqrt{1577}$。标量历时等价与路径相关标架差别由此在显式正谱代数上共存。

`ARGUED` **分别未知增益下的自标定。** 上述几何见证还可比较两路的有效延时，而无需先知道各自的固定探测幅度。一般地，固定配准切空间等距变换 $T_1,T_2$，令已校准几何因子 $r=\operatorname{tr}(T_1^*T_2)/d$ 满足 $0<r\le1$。两路时钟 $t_i>0$ 已知，正时钟增益 $\kappa_i$ 与正探测幅度 $a_i$ 分别未知，不要求相等。令有效延时 $s_i=\kappa_i t_i$。两路绝对标记 $\Lambda_1,\Lambda_2$ 具有相同的非退化概率边际 $\mu$，支撑于有限正实数，允许任意耦合；此处 $L(u)=\int e^{-u\lambda}d\mu(\lambda)$。指定仪器输出为 $Z_i=a_i e^{-s_i\Lambda_i}T_i$；$\kappa_i,a_i,T_i$ 在各记录间固定，输出中不另加噪声或偏置。使用未减均值的总体二阶读数

$$
\rho=\frac{\mathbb E\operatorname{tr}(Z_1^*Z_2)/d}
{\sqrt{\mathbb E\|Z_1\|_{\rm HS}^2\,\mathbb E\|Z_2\|_{\rm HS}^2}}
=r\,\frac{\mathbb E e^{-s_1\Lambda_1-s_2\Lambda_2}}
{\sqrt{L(2s_1)L(2s_2)}}.
$$

两个正指数变量的二阶矩有限且非零，归一化消去 $a_1,a_2$，Cauchy–Schwarz 给出 $0<\rho\le r$。取等当且仅当 $e^{-s_1\Lambda_1}=c e^{-s_2\Lambda_2}$ 几乎处处，其中 $c>0$，即 $s_1\Lambda_1=s_2\Lambda_2-\log c$。共同边际的分位数 $Q(p)$（$0<p<1$）在正仿射变换下满足 $s_1Q(p)=s_2Q(p)-\log c$。非退化且有限的标记有两个不同的有限分位数，相减得 $s_1=s_2$，继而 $c=1$、$\Lambda_1=\Lambda_2$ 几乎处处。反之，这两个条件直接给出 $\rho=r$，故饱和恰好等价于有效延时相等且标记持久，无需标记的一阶或二阶矩。

对有理直达／折行见证，代入 $r=1565/1577$ 和共同 $t=\log(1025/552)>0$，单次总体饱和值便同时认证 $\kappa_D=\kappa_F$ 与两路绝对标记的持久性。一般情形认证的是 $\kappa_1t_1=\kappa_2t_2$，即相对增益 $\kappa_1/\kappa_2=t_2/t_1$；该饱和值本身不能确定共同绝对增益或探测幅度。即使饱和，见证的两输运仍不同，因为 $r<1$。这补充了 [G.2 的等标量钟例](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-gram)：新增可读量是正指数输出的归一化交叉二阶矩。

共同非退化边际是等价式的必要限制。若两标记恒为同一 $\lambda_0>0$，则任意正 $s_1,s_2$ 都有 $\rho=r$；若允许不同边际，取 $\Lambda_2=(s_1/s_2)\Lambda_1$ 也可在 $s_1\ne s_2$ 时饱和。$r=0$ 时读数恒零，故已排除。饱和判据使用精确总体读数。所用临界线输入是 [导入 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)：它使本书完整零点出现律的频率为实数；零点计数提供其归一化和非退化性。等价式本身适用于任意上述 $\mu$。正指数响应、固定探测幅度、共同边际与配准输运是独立仪器假设，RH 不推出这些假设，也不辨认零点符号。

`ARGUED` **锐上限与近饱和稳定性。** 沿用上述总体模型。对固定 $s_1,s_2>0$，令 $K=\sqrt{L(2s_1)L(2s_2)}>0$、$C=L(s_1+s_2)/K$。所有共同边际耦合中 $\rho/r$ 的最大值恰为 $C\le1$。将总亏损写成 $1-\rho/r=(1-C)+(C-\rho/r)$：前项来自不等延时，后项恰为 $[L(s_1+s_2)-\mathbb E e^{-s_1\Lambda_1-s_2\Lambda_2}]/K$。

两项均非负。第一项由 $L$ 的对数凸性得出。第二项为[不等延时的有向差值](#ou-rh-mark-persistence-stability)，其定量证明如下。记 $F(u)=\mathbb P(\Lambda_i\le u)$、$H(u,v)=\mathbb P(\Lambda_1\le u,\Lambda_2\le v)$。由恒等式 $e^{-sx}=\int_x^\infty s e^{-su}du$ 和 Tonelli 定理，有

$$
L(s_1+s_2)-\mathbb E e^{-s_1\Lambda_1-s_2\Lambda_2}
=\int_0^\infty\!\int_0^\infty
s_1s_2e^{-s_1u-s_2v}\big[\min(F(u),F(v))-H(u,v)\big]du\,dv.
$$

因 $H(u,v)\le\min(F(u),F(v))$，方括号内非负。对每个有限 $M>0$，将方括号内的量在 $[0,M]^2$ 上不加权积分，得到截断标记之差的均方的一半。事实上，令 $A_i=(M-\Lambda_i)_+=\int_0^M\mathbf1_{\{\Lambda_i\le u\}}du$。由共同边际，该积分等于 $\mathbb E A_1^2-\mathbb E A_1A_2=\tfrac12\mathbb E(A_1-A_2)^2$。再由 $A_i=M-\min(\Lambda_i,M)$，可得

$$
C-\frac{\rho}{r}
\ge\frac{s_1s_2e^{-(s_1+s_2)M}}{2K}
\mathbb E\big[(\min(\Lambda_1,M)-\min(\Lambda_2,M))^2\big].
$$

共享同一标记可达到 $C$。反之，若 $\rho/r=C$，则对每个正整数 $M$，截断标记几乎处处相等。取这可数多个满概率事件的交集，再用两标记均有限，即得 $\Lambda_1=\Lambda_2$ 几乎处处。因此该上限取等恰好对应标记持久的耦合。

为得到一致控制，假设 $0<a\le s_i\le b<\infty$。令 $h=\log L$、$d\mu_u(\lambda)=e^{-u\lambda}d\mu(\lambda)/L(u)$。在每个正的紧 $u$ 区间上，指数支配允许逐项求导，无需原标记矩，并给出 $h''(u)=\operatorname{Var}_{\mu_u}(\Lambda)$。该方差连续且严格为正，因为 $\mu_u$ 与非退化的 $\mu$ 具有相同的零测集。故 $m=\min_{u\in[2a,2b]}h''(u)>0$。对 $h(u)-mu^2/2$ 应用中点凸性不等式，得到 $C\le\exp\!\left[-\frac m2(s_1-s_2)^2\right].$

记 $\delta=1-\rho/r\in[0,1)$，由两个非负亏损项可得

$$
|s_1-s_2|\le\sqrt{\frac{-2\log(1-\delta)}m},
\qquad
\mathbb E\big[(\min(\Lambda_1,M)-\min(\Lambda_2,M))^2\big]
\le\frac{2e^{2bM}}{a^2}\,\delta.
$$

第二个界使用 $C-\rho/r\le\delta$、$K\le1$ 与 $s_1s_2\ge a^2$。若两路配准时钟同为 $t>0$，将第一个界除以 $t$ 即控制 $|\kappa_1-\kappa_2|$。当 $s_1=s_2=c$ 时，耦合项正是[已校准等时钟稳定性结果](#ou-rh-mark-persistence-stability)中的 $G(c)/L(2c)$。此处估计还允许未知且不等的增益，并将其上限损失与耦合损失分开。这些界是上述仪器假设下的总体不等式，不要求尾部矩。有限样本结论需要另行指定抽样模型。

两种机制可以产生同一正亏损。固定 $c>0$。持久标记配以 $s_1=c+d$、$s_2=c-d$，在 $0<d<c$ 时读数为 $C(d)<1$，由连续性与严格对数凸性，$d\downarrow0$ 时 $C(d)\to1$。若两延时均为 $c$，以权重 $\theta\in[0,1]$ 采用对角耦合，以权重 $1-\theta$ 采用独立标记，则读数为 $\rho/r=\theta+(1-\theta)L(c)^2/L(2c)$。非退化性给出 $L(c)^2/L(2c)<1$，故对每个充分小的 $d>0$，都能选取混合权重使读数恰好等于 $C(d)$。两种实现中探测幅度均被消去。

延时的紧区间限制不可忽略。当 $s_1=s_2\downarrow0$ 时，由有界收敛，任意固定耦合均有 $\rho/r\to1$，其中包括截断标记均方差为正的独立耦合。对完整绝对 RH 律，最小纵坐标 $\lambda_0$ 的质量为 $p_0>0$，由有界收敛，$u\to\infty$ 时 $e^{\lambda_0u}L(u)\to p_0$。持久标记配以 $s_2=ks_1$，其中固定 $k>0$、$k\ne1$，则 $s_1\to\infty$ 时 $\rho/r\to1$，尽管 $|s_1-s_2|\to\infty$。

`ARGUED` **每路一次参考平移可区分两种机制。** 沿用上述总体模型，另设 $L$ 已知，并能对每路施加独立校准、以有效单位计量的加性延时 $d>0$，保持探测幅度、标记边际与几何不变。每个试次保留同一标记，将原响应乘以 $e^{-d\Lambda_i}$；不同设置可独立取样，但须复现同一制备。未知增益下的指令路径时间平移仍需另行校准。除两路基线范数平方及交叉矩外，每路新增一个总体范数平方读数 $Q_i(d)=\mathbb E\|e^{-d\Lambda_i}Z_i\|_{\rm HS}^2=a_i^2L(2s_i+2d)$。幅度消去后，$Q_i(d)/Q_i(0)=R_d(s_i)$，其中 $R_d(s)=L(2s+2d)/L(2s)$。

已证 $h=\log L$ 的二阶导数连续且严格正。对这个比值求对数导数，得 $(\log R_d)'(s)=2[h'(2s+2d)-h'(2s)]=2\int_{2s}^{2s+2d}h''(u)du>0$。

每个比值在其值域内唯一确定 $s_i$，继而恢复 $\kappa_i=s_i/t_i$ 与 $a_i=\sqrt{Q_i(0)/L(2s_i)}$。直接应用已证锐上限的取等刻画：$\rho/r=C(s_1,s_2)$ 当且仅当 $\Lambda_1=\Lambda_2$ 几乎处处，无需两延时相等。对 $0<a\le s,\widehat s\le b<\infty$，令 $m_d=\min_{u\in[2a,2b+2d]}h''(u)>0$。导数至少为 $4dm_d$，故 $|\log R_d(\widehat s)-\log R_d(s)|\le\eta$ 蕴含 $|\widehat s-s|\le\eta/(4dm_d)$。

在此实验族内，两个新增读数为最少。固定 $c>0$，由非退化性有 $J=L(c)^2/L(2c)\in(0,1)$。模型 A 采用持久标记，令 $s_1=c$、$s_2=c+e$。对充分小的 $e>0$，连续性与严格对数凸性给出 $J<C(c,c+e)<1$。模型 B 令两延时均为 $c$，以权重 $\theta=(C(c,c+e)-J)/(1-J)\in(0,1)$ 混合对角耦合与独立耦合。其归一化读数同为 $C(c,c+e)$。独立部分权重为正且边际非退化，故标记不持久。对任意共同基线范数平方 $q_i>0$，各模型取 $a_i=\sqrt{q_i/L(2s_i)}$，便同时匹配两范数及交叉矩 $rC(c,c+e)\sqrt{q_1q_2}$。第一路在两模型中还对每个新增有效延时 $x>0$ 给出相同的 $Q_1(x)=q_1L(2c+2x)/L(2c)$，故只在该路增加任意多个范数读数仍不足。交换路标即得第二路的反例。由于 $q_i$ 可任取且 $C$ 对称，即使读取基线后才选择唯一新增测量所在路线，同一反例仍适用。这个最小读数计数适用于上述总体边际范数平方实验族。

`ARGUED` **完整 RH 边际下的固定指令时长倍乘。** 沿用上述正响应总体模型，设指令将路径时长乘以 $k$，保持未知增益、探测幅度、配准几何与完整绝对纵坐标 Poisson 边际不变。各设置复现同一制备，可独立取样；每个试次全程保留其标记，响应为 $Z_i^{(k)}=a_i e^{-ks_i\Lambda_i}T_i$。其范数比记为 $R_k^{\rm mult}(s)=L(2ks)/L(2s)$。存在仅依赖该已知边际的整数 $k>1$，使此比值在整个 $(0,\infty)$ 上连续严格递减且满射到 $(0,1)$。

以下给出这样的 $k$ 的存在判据。冻结的 [RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) 提供实纵坐标。按解析重数计入全部带符号纵坐标 $\gamma$，仍取本节的固定宽度 $b>0$ 与归一量 $A=b/Z_b(0)$，使每次出现的权重为 $A/(b^2+\gamma^2)$，并令 $\Lambda=|\gamma|\ge\lambda_0>0$。这里 $\lambda_0$ 是前述最小绝对纵坐标。记 $N(x)=\#\{\gamma\mid0<|\gamma|\le x\}$。Riemann–von Mangoldt 计数给出 $N(x)\lesssim x\log(2+x)$ 及 $N(2R)-N(R)\sim R\log R/\pi$。对倾斜律 $d\mu_t(\lambda)=e^{-t\lambda}d\mu(\lambda)/L(t)$，记 $m(t)=\mathbb E_t\Lambda$、$f(t)=tm(t)$。正 $t$ 处的指数支配允许求导，得到 $m'(t)=-\operatorname{Var}_t\Lambda$ 和 $f'(t)=m(t)-t\operatorname{Var}_t\Lambda.$

充分大的二进壳层 $R<|\gamma|\le2R$ 含有渐近为 $R\log R/\pi$ 的出现数，每项未倾斜加权一阶矩为 $A|\gamma|/(b^2+\gamma^2)\gtrsim1/R$，故整层贡献至少为常数乘以 $\log R$。取 $2R\le1/t$，指数因子至少为 $e^{-1}$。对这些互不相交的二进壳层求和得到 $\gtrsim\log^2(1/t)$，再除以 $L(t)\le1$ 保留下界。另一方面，$\gamma^2/(b^2+\gamma^2)\le1$，且 $L(t)\to1$。Stieltjes 分部求和遂给出，当 $t\downarrow0$ 时

$$
\mathbb E_t\Lambda\gtrsim\log^2(1/t),
\qquad
t\mathbb E_t\Lambda^2
\lesssim t\sum_\gamma e^{-t|\gamma|}
=t^2\int_0^\infty e^{-tx}N(x)dx
=O(\log(1/t)).
$$

因此 $f'(t)>0$ 在某个 $(0,B]$ 上成立，其中 $0<B<1$。由 $0\le t\Lambda e^{-t\Lambda}\le1/e$、逐点趋零及 $L(t)\to1$，有界收敛给出 $f(t)\to0$。选取 $0<\epsilon<B$ 使 $f(\epsilon)<\lambda_0B$，再选整数 $k>\max(1,m(\epsilon)/\lambda_0)$。若 $0<t\le\epsilon$ 且 $kt\le B$，局部严格递增给出 $f(kt)>f(t)$。若 $0<t\le\epsilon$ 且 $kt>B$，则 $f(kt)\ge\lambda_0kt>\lambda_0B>f(\epsilon)\ge f(t)$。若 $t\ge\epsilon$，则 $m(t)\le m(\epsilon)<k\lambda_0$，仍有 $f(kt)\ge k\lambda_0t>tm(t)=f(t)$。这覆盖全部 $t>0$，故 $\frac{d}{ds}\log R_k^{\rm mult}(s)=[f(2s)-f(2ks)]/s<0$，无需 $f$ 全局递增。

倾斜律还给出 $R_k^{\rm mult}(s)=\mathbb E_{2s}e^{-2(k-1)s\Lambda}\le e^{-2(k-1)s\lambda_0}$，故无穷端极限为零；控制收敛给出零端极限为一。两路范数比 $\mathbb E\|Z_i^{(k)}\|_{\rm HS}^2/\mathbb E\|Z_i\|_{\rm HS}^2=R_k^{\rm mult}(s_i)$ 消去幅度，反演即可恢复 $s_i$、$\kappa_i$ 与 $a_i$，再用已证锐上限判定持久性。最少仍需两个新增总体范数平方：在前述两备选模型中令受控路延时均为 $c$，则每个倍乘 $\ell>1$ 都给出相同均值 $q_1L(2\ell c)/L(2c)$；交换路标及基线后选路的论证不变。这里 $k$ 的存在与全部未知延时无关，指令须在同一配准模型中精确实现 $s_i\mapsto ks_i$；读数及反演均为精确总体量。

这些核直接连接原书素数平滑。令 $P_v(s)$ 为在 $\pm\log n$ 的双侧素数幂权重的方差 $v$ Gaussian 平滑，按可复合平滑窗口的约定去除极点与 gamma 项，得余项 $R_v(s)=-\sum_\gamma e^{-v\gamma^2/2}\cos(s\gamma)$。导入 RH 给出实频率。由 $(b^2+\gamma^2)^{-1}=\frac12\int_0^\infty e^{-v(b^2+\gamma^2)/2}dv$ 和 Poisson 归一量，零点和对整体余项的积分提供绝对控制，得到下式；在路径 Gram 中取 $s=\kappa(t_j-t_i)$，几何输运因子保持不变：

$$
C(s)=-\frac{A}{2}\int_0^\infty e^{-b^2v/2}R_v(s)\,dv .
$$

两路径 Gram 还具有完全相同的零空间。对系数向量 $z$，将相同历时合并为不同值 $s$ 并令 $M_s=\sum_{i:t_i=s}z_i T_i$。若实时特征组合平方范数为零，则每个正权实际零点出现满足 $\sum_s e^{i\kappa\gamma s}M_s=0$。对不同时间，在固定数 $x=\exp(\kappa|s-r|)>1$ 应用 Landau 公式。由临界线 RH，$\sum_{0<\gamma\le Q}e^{i\kappa\gamma(s-r)}=O_x(Q)$，而正纵坐标出现数渐近于 $Q\log Q/(2\pi)$。展开平方范数并对这些出现取平均，不同时钟的交叉项皆趋零，对角项给出 $\sum_s\|M_s\|^2$，故每个 $M_s=0$。对 Euclidean 特征组合，将 $\sum_s e^{-\kappa\lambda s}M_s=0$ 除以最小时间的指数因子，令无界实际纵坐标趋于无穷，迫使最小时间的系数为零，归纳得所有 $M_s=0$。两 Gram 的逆向均直接成立。其秩遂为各不同时间组输运矩阵所张复空间维数之和。特别在任意非零实滞后 $\ell$，完整余弦满足 $|C(\ell)|<1$，因为取等要求全部带符号相位相同，与固定数 Landau 均值矛盾。

有限出现高度证书使用 $N_+(Q)$ 和不同时钟的相位和模除以 $N_+(Q)$ 的最大值的任意上界 $D_Q$，例如来自 [锐截断 Landau 估计](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff)。若有 $j$ 个不同时钟，未加权正纵坐标 Gram 对角为一，非对角模至多为 $D_Q$。由非对角行和界，在方括号为正时有

$$
z^*Kz\ \ge\ \frac{A N_+(Q)}{b^2+Q^2}\,[1-(j-1)D_Q]\sum_s\|M_s\|_{\rm HS}^2 ,
$$

其中 Hilbert–Schmidt 范数平方除以 $d$。该不等式仅保留截至 $Q$ 的正纵坐标出现。固定数估计保证对每个固定有限时间集总有某有限 $Q$ 使方括号为正。再由每组输运列映射单独验明的最小非零奇异值可得对应系数空间界，将时钟分离与标架校准条件数量化。

若截断完整带符号零点律并重新归一，遗漏概率为 $\epsilon_Q$，任一 Gram 元改变至多 $2\epsilon_Q$，因为各被积量的模至多为一。截断矩阵作为有限特征和仍半正定。由零点计数及分部求和，固定 Poisson 宽度下带权尾为 $O(\log Q/Q)$。在等时钟实时直达／折行实例中，每个保留零点的谱因子精确为一，故归一后的谱截断不会改变 $1565/1577$。路径到制备的映射、共同校准及携带标记规定所测量的谱或几何比较。

原始出现律上的实时分离还有锐的统一首项系数。对跨度至多为固定 $B$ 的 $j\ge2$ 个不同有效时钟 $b_i=\kappa t_i$，令 $\delta=\min_{i\ne k}|b_i-b_k|\downarrow0$，保持 $j,B$ 固定。定义 $\beta(u)=(\sin(u/2)/(u/2))^2$、$\tau(x)=(1-|x|)_+$。则 $\beta(u)=\int_{-1}^1\tau(x)e^{iux}dx$ 且 $0\le\beta\le1$、$u^2\beta(u)\le4$。令 $Q_H(\nu)=\sum_\gamma\beta(\gamma/H)\cos(\nu\gamma)$。逐出现比较权重，得到正形式不等式 $[C(b_i-b_k)]\succeq A[Q_H(b_i-b_k)]/(b^2+4H^2)$：所需标量界为 $\beta(\gamma/H)(b^2+\gamma^2)\le b^2+4H^2$，它由刚给出的两个界直接相加得出。因此比较对标量和 Hilbert 值分组系数均成立。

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

### 相对时钟未知的相干参照 {#ou-coherent-rank-unknown-relative-clock}

`MODEL / ARGUED / CERT` [边界上的直达与折行路线](appendix-a-arc-body-transport.md#ou-actual-body-holonomy-transport)分别给出分析器得分 $0$ 和 $\sin J$。取[零点包络](appendix-a-transfer-spectrum.md)中以 $14.134725,21.022040,25.010858,30.424876$ 为中心、半径 $10^{-6}$ 的四个正纵标，由 [@thm-ou-ch03-imported-rh] 知零点在临界线上。置 $a_i=\gamma_i/64$，下标循环。两段在 $\{\pm a_i\}$ 上均取均匀边缘分布。对八条带符号谱线 $D_i=a_{i+1}-a_i$、$S_i=a_{i+1}+a_i$，分别从有序格 $(-a_i,a_{i+1})$、$(a_i,a_{i+1})$ 与各自的转置中二选一，每个所选格及其同时反号格各放质量 $1/16$。另定制备规则，分析器得分低于 $1/400000$ 时全选正向格，高于该阈值时反转 $D_1,S_2,S_3,S_4$。这两条边界路线的 $J$ 界使直达与折行的返回得分落在阈值两侧。

对概率律 $P$ 记 $U_P(\sigma,h)=\sum_{x+y=\sigma}P(x,y)e^{ih(y-x)/2}$。两种制备在 $0$ 及 $0<h\le0.01$ 的带标签功率 $|U_P(\sigma,h)|^2$ 完全相同。在 $L^2(P)$ 中以常数为记忆线，每个归一化单段指标函数投影到该线的平方范数均为 $1/8$，但中心化指标函数的格拉姆秩分别为 $11,13$。满足这些精确功率、均匀边缘与同时反号对称的概率律共有十八种。在两个带标签阶段的二分支撑图上，每个连通分量给出两组指示量之间的一条独立关系。图有十六个顶点和 $c$ 个连通分量，移除常数后秩为 $15-c$。其中十种制备的秩为 11，八种为 13。

将各系数与参照 $i e^{i\sigma\tau}U_Q(\sigma,h)$ 作等增益相干相加，对反号谱线取共轭正交相位。允许每种报告解释独立拟合相对钟差 $|\tau|\le2$。按 $(D_1,\ldots,D_4,S_1,\ldots,S_4)$ 顺序取 $Q$ 的带符号谱线质量 $(0.56503,0.68893,1.31107,0.68893,0.74604,0,0,0)/8$，反号谱线质量相同，各转置格均分。所列谱线的混合功率为 $|(U_P+i e^{i\sigma\tau}U_Q)/2|^2$。对于上述双路，$S_1$ 的制备相位相同，它的读数约束了两种拟合时钟之差。当 $0<h\le0.01$ 时，混合功率的最大绝对误差低于 $0.000448h$ 即可判别秩。在同一允许支撑、均匀边缘及同时反号对称的全部参照中优化，最优误差半径除以 $h$ 的极限介于 $0.000449099$ 与 $0.000449102$，由仅支撑于四条差频及 $S_1$（含反号谱线）的固定参照在极限中达到。这里的界以总体系数的相干相加、稳定的增益与正交相位及精确原始功率为前提。达到极限最优值的各线质量依赖于实际选取的四个纵坐标。[时钟极小化、秩枚举与有理区间界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7309232036) 也可以在延迟扫描内自取相位参照。[三对纵标的算例](ch03-s04-s09-two-leg-clock-sharing.md#ou-six-ordinate-delayed-power-rank)中，两档精确功率容许的秩差至多为二，所选三条谱线的复三重积可以区分该算例中达到此界的那两种制备。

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

### 一次等分能掩盖多少低频错配？ {#ou-equal-split-low-frequency-certificate}

用定向比较器测量直达弧及其直角替换。每次联合抽取直达段的频率 $G$ 和折线两段的频率 $H,K$。三者在按重数排序的正零点纵标 $a_i$ 上具有同一边缘律。前五个高度互异，且都严格低于第六个高度。将两段等分，并在 $[0,1/100]$ 上独立均匀选取两路共用的对数钟读数。在同一已标定的相位标架下，二元测量的平均拒绝率为 $W=\mathbb E r(G,H,K)$，其中 $m=(H+K)/2$，$r=(1-\operatorname{sinc}((G-m)/100))/2$。令 $E$ 表示三段至少有一段取前五个高度之一，且三个高度不全相等。[两种分时比较与时钟标定](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-shared-frequency-right-corner)

`CERT` **事件 $E$ 的概率至多为 $123440W$。** 给前十六个高度赋值 $v$，其余高度的赋值为零。三个边缘律相同，故 $\mathbb E[v(G)-(v(H)+v(K))/2]=0$。只需逐点验证
$$1_E+v(G)-(v(H)+v(K))/2\le 123440\,r(G,H,K).$$
证书列出了这十六个有理数。它们均非负，在前五个高度上均至少为二。若 $G\ge a_{17}$ 且发生 $E$，则两条折线中至少一条取前五个高度，其赋值除以二后仍至少为一。于是只要 $G\ge a_{17}$，上式左端至多为零。若 $G\le a_{16}$ 且有一段折线取不低于 $a_{65}$ 的高度，则 $m-G\ge(a_{65}+a_1)/2-a_{16}$。用 $1-\operatorname{sinc}$ 的全域下界可将这部分尾项的比值界在 $3187$ 以下。对剩下的三元组，区间算术逐项核对了正分子除以 $r$ 均小于 $123440$。

`ARGUED / CERT` 即使固定为 RH 逆平方参考边缘，对所有耦合成立的系数也必须大于 $104977$。有限例子使用 97 个带正整数质量的三元组，等概率互换两条折线的角色。在每个高度上，直达段的质量乘以二等于两条折线在此的质量之和。这样三个角色具有同一边缘律 $\nu$，且 $\Pr(E)/W$ 介于 $104977.40$ 和 $104977.42$ 之间。参考边缘的权重记为 $w_i$，有限例子所用的每个高度都有正概率。取 $0<\eta\le\min_{i:\nu_i>0}w_i/\nu_i$，给有限例子分配总质量 $\eta$，再用对角三元组 $(a_i,a_i,a_i)$ 填满每个序号的剩余边缘质量。所得比值完全相同。最优系数处在这两个已认证的界之间。[有理数赋值、有限例子与区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/f342c6e8f6087edc6c8d8e12f63b07d9147b7feb/experiments/ch39-omega-research/replay/ch39-half-time-five-frequency-bound.py)

例如，在该模型中独立重复 3700 万次，若一次也未出现拒绝，则 $W$ 的单侧 95% 置信上限为 $1-0.05^{1/37000000}$。乘以 $123440$ 后，错配概率的上限低于百分之一。此计算采用已标定的拒绝概率，统计的是高度差异。不同序号如对应同一高度，会给出相同相位。

### 怎样分时最容易检出涉及前五个高度的错配？ {#ou-optimal-split-low-frequency-certificate}

沿用上述时窗、频率、事件 $E$ 与定向读数。固定每段允许的最小时间占比 $0<a\le1/3$。实验者可以按 $[a,1-a]$ 内的任意分布选取第一段时间占比 $s$，其选取独立于三个频率和均匀抽取的对数钟读数。记 $r(d)=(1-\operatorname{sinc}(d/100))/2$ 为频差 $d$ 的拒绝率，$D=a_5-a_4$ 为第五与第四个正高度的间距。**等概率选取 $a$ 和 $1-a$，可使 $\Pr(E)$ 对平均拒绝率 $W$ 的最坏上界系数最小，锐值为 $2/(r(aD)+r((1-a)D))$。** 当 $a=1/4$ 时，系数为 $60943.39\ldots$。当 $a=1/3$ 时，为 $68561.02\ldots$。三段频率可任意相依。固定其共同边缘为 RH 逆平方分布时，仍能达到该锐值。

`ARGUED` 同一个联合制备即可给全部分时设计定界。直达段等概率取 $a_4,a_5$，折线两段各取一个，并独立地随机决定两段的顺序。三个角色有同一边缘，事件 $E$ 必然发生。固定分时 $s$ 时，平均拒绝率为 $T(s)=(r(sD)+r((1-s)D))/2$，这是 $[0,1]$ 上的对称严格凸函数。因为 $r(d)$ 是 $0\le U\le1/100$ 上 $(1-\cos(Ud))/2$ 的平均，且 $D/100<\pi/2$，所以在所用频差范围内二阶导数为正。于是对任意允许的分时律，平均值至多为 $T(a)$。按正比例缩小这一制备，再用对角三元组填足 RH 边缘，可保留相同的比值。

使最坏拒绝率最大的分时设计是唯一的。严格凸性迫使最优设计只选两个端点。为检验端点的选取概率，让 $G=K$ 等概率取两个高度之一，并令 $H$ 取另一个高度。这个共同边缘律在每个设置下给出 $r(sD)$，交换两腿则给出 $r((1-s)D)$。由于 $r$ 在 $[0,D]$ 上严格递增，若两端选取概率不相同，两种设计平均值中较小者严格低于 $T(a)$。两种制备均可用对角三元组填足参考边缘。

`CERT` 对等概率的两端分时，给定 $(g,h,k)$ 时的平均拒绝率为 $(r(A)+r(B))/2$，其中 $A=g-ah-(1-a)k$，$B=g-(1-a)h-ak$。若发生 $E$ 且其中一段达到或超过 $a_9$，则极差 $b=\max(g,h,k)-\min(g,h,k)$ 至少为 $a_9-a_5$。由两项线性差反解，在 $a\le1/3$ 时有 $b\le3(|A|+|B|)$。对 sinc 用截断平方下界，得平均拒绝率至少为 $(19/480)\min(2(b/600)^2,1)>0.00004994$，超过 $T(0)$。其余三元组仅涉及前八个高度，所有频差除以 $100$ 的绝对值均小于 $\pi/2$。每个三元组的条件平均都是分时比例的对称凸函数，在 $[0,1/3]$ 上单调不增。将该区间六等分。对发生 $E$ 的其余 263 个无序腿三元组，每个右端点上的条件平均都超过对应左端点的 $T$，区间核验给出的最小余量大于 $0.00000265$。三元组 $(a_4,a_4,a_5)$、$(a_5,a_4,a_5)$ 以及交换两腿所得的三元组在全区间上取等。由此得到对整个正谱逐点成立的锐界。[有序高度、区间端点及等号算例](https://github.com/the-omega-institute/trureturing-experiments/blob/115bcc72f0091f1f320a3634c74f2504a85700a2/experiments/ch39-omega-research/replay/ch39-sharp-two-split-design.py)

### 抽取三路比较，能否检验四个部门是否共用频率？ {#ou-four-sector-shared-frequency-test}

`MODEL` 假设每次制备在 $n\ge3$ 个寄存器中各提供一个正零点高度，联合律允许任意相依。选三个不同寄存器分别作为直达段、折线第一段和第二段。角色分配与第一段时间占比 $s\in[a,1-a]$ 的联合选取须独立于这些高度，其中 $0<a\le1/2$。另在 $[0,1/100]$ 上独立均匀抽取共用的对数钟读数 $U$，采用已标定的定向比较器。给定三段高度 $g,h,k$ 和分时 $s$，平均拒绝率为 $r(g-sh-(1-s)k)$，其中 $r(d)=(1-\operatorname{sinc}(d/100))/2$。令 $E_n$ 表示某个寄存器取前五个高度之一，且至少两个寄存器的高度不同。[共享频率测量](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-shared-frequency-right-corner)

`ARGUED` 均匀无放回抽取有序的三个寄存器，并取 $s=a$。对全部允许的角色和分时联合设计，若以 $W$ 表示平均拒绝率，则 $\Pr(E_n)\le C\,W$ 的**最小锐系数**为
$$C=\frac{n}{r(D)+r(aD)+r((1-a)D)},\qquad D=a_5-a_4.$$
这里 $a_j$ 为第 $j$ 个正零点纵标。五个间距 $a_{j+1}-a_j$（$1\le j\le5$）中最小的是 $D$。取等号的制备只在均匀选中的一个寄存器内放入 $a_5$，其余全部放入 $a_4$。给定全部设置，这个特殊寄存器占据三个所选角色中任何一个的概率均为 $1/n$。固定分时下平均拒绝率为 $[r(D)+r(sD)+r((1-s)D)]/n$，它在 $[0,1]$ 上对称且凸，故至多等于 $s=a$ 时的值。各寄存器在此制备下的边缘相同，按正比例缩小制备后用全体寄存器同高度的对角项填充，可在固定的 RH 正纵标逆平方边缘下实现相同比值。

为证明上界，固定满足 $E_n$ 的配置，记最高与最低高度之差为 $b$。若 $b/100\le\pi/2$，由平均余弦可知 $r$ 在 $[-b,b]$ 上凸。设 $m$ 个寄存器取最小高度 $x$，其余高度的平均为 $y$，则 $y-x\ge D$。给定抽出的三个位置中哪些取到最低高度，其余每个位置的条件均值都是 $y$。由 Jensen 不等式，条件平均拒绝率至少为把各高度换成 $m$ 个 $x$、$n-m$ 个 $y$ 后的值。在这个二值总体中，三个角色里任意指定的一个与另外两个不同的概率为 $m(n-m)/(n(n-1))\ge1/n$。三个角色各自与其余两路不同时，频差绝对值依次为 $y-x$、$a(y-x)$、$(1-a)(y-x)$。函数 $r$ 在 $[0,b]$ 上递增，因而拒绝率至少为 $1/C$。若 $b/100>\pi/2$，高度范围的一个闭半区至少容纳半数寄存器。选定相对一端的一个极值寄存器作直达段，并让权重 $1-a$ 的折线段取该半区的寄存器。这一事件出现的概率至少为 $1/(2n)$，此时频差绝对值至少为 $b/4$。由 sinc 下界，给定该配置的拒绝率乘以 $n$ 至少为 $(19/480)(\pi/8)^2$。因 $D<3$ 且 $r(d)\le(d/100)^2/12$，此值超过等号制备的三个拒绝率之和。[前五个间距、四寄存器枚举与系数](https://github.com/the-omega-institute/trureturing-experiments/blob/e55bf1b30c9e0c7f284e3540817fe46675df71a9/experiments/ch39-omega-research/replay/ch39-four-frequency-roles.py)

当 $n=4$ 时，每段至少用四分之一的时间给出 $C=46879.97\ldots$。两段严格等分、均匀选取直达寄存器时，$C=50786.53\ldots$。在第十二章的共用算术钟模型中，此试验需要能在各部门的筛选之前读取同一回合制备的四个频率寄存器，并共同标定时钟、相位参照和设置。原章的预解式读数，包括按 $d\nu=\eta\,dp/\mathbb E_p\eta$ 求得的味平均，给出的是各自的边缘期望。上述比较还用到同一回合的联合制备。[第十二章算术钟与味重赋权](ch12-shared-arithmetic-clock.md#def-ou-ch12-shared-clock)

## 等时钟块时刻的实际有符号中心转移 {#ou-actual-central-transfer}

`ARGUED` 采用[相干环路实验](appendix-a-actual-body-transport.md#ou-waist-central-refinement)的两条有理腰部路径，共同法线钟时长为 $\tau=2\log(625/63)$。两者的终点位置、标量时长和终端投影切标架相同。令随路径携带的相干中心状态为 $\sigma\in\{-1,1\}$，中心符号为 $\chi$ 的路径使其更新为 $\sigma\mapsto\chi\sigma$。从完整临界零点 Poisson 出现律选取持续的绝对纵坐标 $\Lambda$，条件负号路径概率指定为 $p_\Lambda=\tfrac12(1-e^{-\kappa\Lambda\tau}),\qquad \kappa>0.$

这是给出经校准单块符号幅 $e^{-\kappa\Lambda\tau}$ 的唯一负号路径概率。在同一 $\Lambda$ 条件下，各块独立选取路径。中心初态公平时，条件转移矩阵对角元为 $1-p_\Lambda$，非对角元为 $p_\Lambda$，特征值为 $1,e^{-\kappa\Lambda\tau}$。它对称、随机且正。给定共同切口状态，点切反射形式为条件范数平方，链切形式由该正矩阵给出。对持续标记积分仍保持正性。条件于 $\Lambda$，连续 $n$ 块的符号相关为 $e^{-\kappa n\tau\Lambda}$；平均后即为 $\mathbb E[\sigma_0\sigma_n]=L_{\mathrm{RH}}(\kappa n\tau)$。

此转移的非负谱对数在符号模态上能量为 $\kappa\Lambda$，其重建酉演化的余弦给出所有实谱时间的完整带符号 RH 余弦律。纵坐标无界时，直积分上的谱对数一般无界。校准的路径选择律、持续标记、共同符号参考及块时刻确定了这一物理制备。上述正性适用于块切口观测代数。若包含指定路径的内部位置，还需可逆桥律与各切口正性检验。

对于 Regge 共切口扇区实验，在所选缝绕行上通过共同符号参考令经校准的相对符号 $Q_n=S_1(z_n)\operatorname{sgn}T_n$ 等于携带的中心状态 $\sigma_n$。每块先独立抽取公平符号 $s$，从 $S_1(z_n)=s$ 的扇区抽原生中点，再在符号为 $\sigma_n s$ 的 Regge 共切口扇区按既定律抽局部切片。于是 $\operatorname{sgn}T_n=\sigma_n s$，且 $Q_n=\sigma_n$ 逐次成立。给定整条中心状态路径与 $\Lambda$，不同块的联合观测独立。对同一切口扇区的两侧使用相同的条件核，逐块条件积分在站点反射形式中给出模方，在跨键形式中给出上文正转移矩阵的二次型。再对标记和切口扇区取正权平均，得到块切口正性。相对缝相关精确为 $L_{\mathrm{RH}}(\kappa n\tau)$。固定曲联络扇区有 $T_n=t_*S_1(z_n)Q_n$，$t_*=(31+3/\sqrt{10})/32$，故校准迹乘积 $\mathbb E[(S_1(z_0)T_0)(S_1(z_n)T_n)]$ 为 $t_*^2 L_{\mathrm{RH}}(\kappa n\tau)$。在指定的独立公平原生符号下，未经校准的迹乘积在 $n\ge1$ 时均值为零。

在选定绕行上，若两扇区的 Wilson 矩阵比较采用同一底层曲联络，且相差指定的平坦中心扭曲，则此注册给出 $H_sH_{\mathrm{ref}}^{-1}=\chi I$。两个矩阵需使用同一基点旋量标架。真实负号腰部环路在规则带中可缩，而平坦相对中心特征在可缩环路上恒为 $+1$，所以此特征所给的整体对应受到阻碍。有限的共同符号实验精确指定了可向相对 Regge 缝注册的曲率敏感几何比特。每个块上的纯中心转移保持 Spin 纤维的偶表示，对奇表示乘以 $e^{-\kappa\Lambda\tau}$。具有相同奇表示特征值的全 Haar 刷新也改变非常数偶模态，可用伴随表示矩阵系数区分。

## 反射偶的相干 Spin 模态与精确 RH 能量平移 {#ou-coherent-spin-rh-mode}

`ARGUED` 在反射对称的三维圆弧体紧规则带上，记 $\rho=\sqrt2u$、$N=\sin\rho+v\cos\rho$、$f(u)=(\sqrt2\cos\rho-1)/2$，法线时钟速率 $a=2+2\cos^2\rho/f^2$。令 $S_v=\exp[(\pi/2-\rho)v/2]$，于是 $S_v^2=N$。每个注册的有符号标架对有唯一全局形式 $(A,B)=(S_vq,\bar qS_v)$，$q\in\operatorname{Spin}(3)$。修正定向的空间反射作用为 $(A,B)\mapsto(\bar B i,i\bar A)$，是严格对合，在此规范中为 $(u,v,q)\mapsto(-u,v,-vqi).$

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

由于 $u\mapsto-u$ 交换两算子，Neumann 条件下两正基态 $g_-,g_+$ 具有共同的严格正能量 $E$。规则紧区间的形式嵌入紧性给出基态存在性，标量常微分方程保证其正性。取 $g_+(u)=g_-(-u)$。四元数值观测量 $F_{\mathrm{spin}}=g_-q-g_+vqi$
为反射偶，关于 $q\mapsto-q$ 为奇，Haar 纤维均值为零。它是精确能量 $E$ 的非零模态，两个扇区正交来自 $\bar qvq$ 的 Haar 均值为零。其逐点符号分辨范围也可精确给出。当 $u>0$ 时，Wronskian $W=f^2(g_-'g_+-g_-g_+')$ 满足 $W'=-2\sin\rho\,g_-g_+<0$，且正径向边界 $W(L)=0$。故 $(g_-/g_+)'=W/(f^2g_+^2)>0$，而在零点比值为一。腰部之外两项模长不同。腰部上此观测量恰在 $q^{-1}vq=-i$ 时为零，此时反射本身将两个有符号状态等同，任何反射偶的状态观测均将其混叠。

给定持续的绝对纵坐标律 $\Lambda$ 及条件速率 $\kappa\Lambda$ 的全有符号 Haar 刷新，因 Haar 投影消除此模态且与水平扩散交换，其模态能量精确增加 $\kappa\Lambda$。条件欧氏标量为 $e^{-(E+\kappa\Lambda)t}$。在重建的实时间酉标量中消去几何相位即可得到完整 RH 余弦律。此结论使用指定的实际可逆法线时间扩散及独立规定的标记速率校准。

同一相干模态还给出精确的速率量化检验。归一化 $F_{\mathrm{spin}}$，取有界非负偶径向刷新速率 $r\in H^1$。在它的两个约化径向扇区中置 $K=H-E\ge0$，以 $d\eta$ 表示归一径向权重 $af^2(g_-^2+g_+^2)du$。由于 $KF_{\mathrm{spin}}=rF_{\mathrm{spin}}$，对基态常微分方程使用检验函数 $r^2g_\pm$，可得平移谱矩 $S_1=\int r\,d\eta$、$S_2=\int r^2d\eta$ 及 $S_3=\int [r^3+|r'|^2/a]d\eta.$

设 $M(t)$ 为未平移的归一模态振幅，$\Delta=M(2t)-M(t)^2$。用平移模态谱律的两个独立样本 $X,Y$ 表示，有 $e^{2Et}\Delta=\frac12\mathbb E(e^{-tX}-e^{-tY})^2$。比较积分斜率 $\int_Y^X e^{-ts}ds$ 与 $X-Y$ 得

$$
0\le \operatorname{Var}_{\eta}(r)-e^{2Et}\Delta/t^2
\le t(S_3-S_1S_2)\le tS_3.
$$

中间误差除以 $t$ 在 $t\downarrow0$ 时由控制收敛趋于 $S_3-S_1S_2$。对 $R>0$ 按 $\max(X,Y)\le R$ 分割，又得 $\operatorname{Var}_\eta(r)\le e^{2t(E+R)}\Delta/t^2+S_3/R$。任何正时长的精确等式 $\Delta=0$ 强制点谱律及常数速率。以上矩估计在固定已记录标记或明确有限矩预算下成立。对完整未截断 Poisson 纵坐标混合，即使空间速率为正比于纵坐标的常数，高阶矩也发散。

## 有限次数下的带符号精确识别 {#ou-rank-five-rational-native-counts}

固定带符号标架，用 $1,i,j,k$ 作为秩五的四个参考点。在保留同一个带符号端点 $g$ 的条件下，对每个参考点做 $K$ 次独立伯努利测量，成功概率为 $(1+g_\ell)/2$。四个计数的联合分布给出每个坐标次数至多 $K$ 的全部多项式积分，因为计数的条件概率组成张量 Bernstein 基。

**有理端点的精确歧义。** 固定 $x\in[0,1)$，令 $N=4K+1$。在 $(1,i)$ 坐标圆上，取阶数为 $N$ 和 $2N$ 的循环群均匀律作平方根。两种律从第一阶至第 $2K$ 阶的傅里叶系数都为零。将节点微扰到有理单位圆上，再解权重方程保持全部这些矩。矩阵满行秩，因为次数至多 $2K$ 的三角多项式只要有至少 $4K+1$ 个不同零点就恒为零。把满秩子矩阵外的权重固定，其余权重由有理方程求得，并因连续性保持严格为正。与反演后的律取平均也保持所需的矩。这样得到的两个有理根律 $R,S$ 可以任意逼近各自的循环群均匀律。

取 $\sqrt{x}\,\delta_1+(1-\sqrt{x})R$ 与 $\sqrt{x}\,\delta_1+(1-\sqrt{x})S$ 的卷积平方。由于根律对反演对称，所有带符号卷积算子均为正。两个平方律在第一至第 $2K$ 阶的傅里叶系数都是 $x$，所以带符号基本均值都是 $x$。圆上的四参考点计数概率最高只涉及第 $2K$ 阶，因而两种律给出完全相同的全部计数概率。理想的两个平方律由质量为 $x$ 的共同单位元原子及质量为 $1-x$ 的各自循环群均匀律组成。将共同节点配对并把其余质量移至最近节点，得到弦距 Wasserstein 距离 $(1-x)\sin(\pi/(2N))$。卷积平方对这一距离是二倍 Lipschitz 的，故充分小的有理微扰仍保留至少一半的距离。有理端点上的歧义因此仍有 $(1-x)/K$ 的量级。在 RH 制备中，$x$ 取固定潜在标记的校准读数，有限计数的论证对上述范围内每个 $x$ 都成立。

**由 64 卦实现双侧动作。** 八个正实部的 Hurwitz 半单位组成对共轭封闭的集合 $O$。原章的汉明分层给出 $OO=H\setminus\{-1\}$。按同时变号取商后，除对径动作外，每个带符号动作都可由两卦实现。对径动作可由三卦实现。一侧同一个正实部半单位的三次幂给出 $-1$。另一侧选两个乘积仍为正实部半单位的因子，再乘其乘积的共轭，得到 $1$。因此全部 288 个动作都可由这 64 卦实现。

**已知原生轨道的识别。** 设 $H$ 为 24 个 Hurwitz 单位，种子 $q$ 已知，直接双侧轨道为 $F(q)=\{aqb^{-1}:a,b\in H\}$。对参考点 $e\in\{1,i,j,k\}$，相应坐标为 $\Re(e^{-1}aqb^{-1})=\Re(b^{-1}e^{-1}aq)$，至多取 24 个值。逐坐标 Lagrange 插值表明，每处 23 次足以恢复这个已寻址轨道上的任意律。进一步用各坐标次数至多 $K$ 的全体单项式评估矩阵。对有理种子 $(2,5,10,20)/23$ 的 288 个不同端点，$K=4$ 时整数分子矩阵模 $65521$ 满行秩。把同一子式看成种子坐标多项式，可知在开稠密集合上同样满秩。$K=3$ 时列数 $4^4<288$，故一般位置的直接轨道恰需每个参考点四次，才可恢复任意端点律。$q=1$ 时，$K=1,2$ 的秩分别为 16 和 24，恰需两次。这些次数针对直接端点观测。

**逆乘积支集的识别。** 当 $g,h$ 属于 $F(q)$ 时，$g h^{-1}$ 的全支集是由 $qaq^{-1}$ 生成的一族双侧轨道，其中 $a$ 取遍 $H$ 除以整体正负号。一般位置共有 $24+11\cdot288=3192$ 个点。单位元给出 24 个中心类轨道点，三个纯坐标轴与八个正实部半整数四元数给出其余十一条轨道。若同一双侧等距变换固定某元素的每个共轭像，则它固定整个纯虚空间，因而是恒等。两条不平行轴的轨道若恒相交，沿固定其中一根轴的旋转改变共轭就会破坏相交。反平行的正实部半整数轴若恒相交，则要求保向转动在整个纯虚空间上等于负恒等，同样不可能。

对 $(2,5,10,20)/23$，$K=9$ 的整数矩阵模 65521 的秩为 3192。满秩子式同样推出一般位置的满秩。$K=8$ 时，反演与偶数坐标变号共同给出全部坐标变号。任一个坐标变号就反号的观测分量，在一般位置至少有 181 维，因为显式种子有 181 个四个坐标全非零且平方坐标组不同的点类。属于这一分量的可观测多项式写为 $g_0g_1g_2g_3P(g_0^2,g_1^2,g_2^2,g_3^2)$，其中 $P$ 对每个变量的次数至多三。用球面约束乘上逐变量次数至多二的单项式，可知其像的维数至多 $4^4-3^4=175$。因此识别一般位置全支集上的任意律，恰需每个参考点九次。概率平方对权重添加了约束，其最少次数仍待确定。

**反演对称的输出。** 对满足 $g\mapsto g^{-1}$ 不变的律，一般位置的 3192 个端点分成 1597 个反演类，包含两个自反端点。$K=7$ 时，反演偶的单项式在施加球面方程前有 $8^4/2$ 维。球面方程乘以逐变量次数至多五的反演偶单项式，给出 $6^4/2$ 个独立消失式，故秩至多 1400。对同一个有理种子，$K=8$ 时按反演类得到的整数评估矩阵模 65521 满秩 1597。因此这类对称律的一般位置最少次数恰为八。对实际正自相关 $UV^{-1}$，其中 $U,V$ 从同一个原生律独立采样，按字典序排列原生分子并取与 $1+(i^3\bmod101)$ 成比例的根权重，其 Jacobian 给出至少 276 维的局部输出。固定一个共同基本均值后仍有 275 维，而 $K=4$ 的反演偶读数的仿射维数至多 272。因此实际校准自相关至少需要五次，八次足够。

秩计算可以通过枚举带符号 Hurwitz 单位重放。取八个带符号坐标单位及十六个半坐标符号向量，将它们乘二得到整数分子。在 $(2,5,10,20)$ 两侧相乘并去重，得到直接支集。将结果逐一乘以其共轭分子再去重，得到逆乘积支集。评估矩阵的列取逐坐标指数在 0 至 $K$ 之间的所有单项式，再模素数 65521 做高斯消元。归一化只在实数域对每列作非零倍缩放。反演对称情形仅保留反演偶列及每个反演类的一行。计算 Jacobian 时，对每列所对应的根分子，按带共轭乘积所在的反演类求和所有配对根权重。从其他列减去一列固定列，施加根律总质量不变的条件，所得矩阵的模素数秩为 276。

## 实际微观法线闭路产生两种有符号标架极限 {#ou-actual-microloop-spin-limits}

`MODEL` 在紧致正则法线带上，保留实际法线时钟 $-\log(N\cdot P)$ 与相干有符号标架。在 $N$ 的局部定向切平面中，取 $c=(1-r^2)/(1+r^2)$、$s=2r/(1+r^2)$，构造法线三角形 $N\to P=cN+su\to Q=cN+sv\to N$，其中 $u,v$ 为正交单位切向量。

当 $r$ 足够小时，三条最短法线弧均位于略大的正则带内，逆 Gauss 映射给出相应的实际体边界路径。在将 $N$ 送到 $1$ 的四元数规范中，按时间顺序相乘的左旋子分子为 $(1+\bar Q)(1+Q\bar P)(1+P)=2[(1+c)^2+s^2 uv].$

以正模长归一化得 $\exp(uv\,\phi_r)$，其中 $\phi_r=\arctan(r^2)$。反向路径给出精确的有符号逆旋子。将三条法线大圆弧各分为 $M$ 个等角子弧。沿同一法线大圆弧细分保持完整有符号输运，但其实际累计时钟变为

$$
\tau(r,M)=M[-2\log\cos(\alpha_r/M)-\log\cos(\beta_r/M)],\quad
\alpha_r=2\arctan r,\quad\beta_r=\arccos(c^2).
$$

特别地，$\tau=(8r^2/M)(1+O(r^2)+O(r^2/M^2))$。

**连续有符号纤维扩散。** 固定持续的有限绝对零点标记 $\lambda>0$ 与增益 $\kappa>0$。每次闭路在当前定向标架的三个坐标平面及两个方向中均匀选取，概率各为 $1/6$。给定扩散系数 $D>0$，取 $M=\max(1,\lceil48D/r^2\rceil)$，于是 $\phi_r^2/(6\tau)\to D$。令 $X_j$ 为单位虚四元数右平移所生成的向量场，任一光滑测试的转移增量除以闭路时钟满足

$$
\frac{T_r-I}{\tau} f=\frac{\phi_r^2}{6\tau}\sum_{j=1}^3 X_j^2 f+O(\phi_r^4/\tau).
$$

嵌入四元数空间的增量具有 $O(\tau)$ 的漂移和二阶矩，最大增量为 $O(\phi_r)$。长度为 $u$ 的停时后区间的增量二阶矩以 $C(u+\tau+(u+\tau)^2)$ 为上界。由鞅过程紧性及生成元 $D\sum X_j^2$ 的紧流形光滑扩散的唯一性，得到连续路径收敛。当 $D=\kappa\lambda/3$ 时，由 $\sum X_j^2 q=-3q$，基本有符号表示的能量为 $\kappa\lambda$。次数为 $m$ 的高阶不可约表示的能量为 $D m(m+2)$。

这些路径允许精确的有理顶点近似。水平网格与闭路顶点须取自同一有理法线范数类。在有理单位法线图中取 $N=(z,\rho v)$，有理数 $z,\rho$ 满足 $\rho>0$ 及 $z^2+\rho^2=1$，$v$ 为有理单位方向。对应实际体射线为 $[(\rho-z)+(\rho+z)v]$，$z$ 可取两种符号。稠密的有理圆坐标和球坐标使每个细分顶点可在 $r^8$ 范围内近似，保留精确有理基点。急角紧集上相邻相干有符号旋子与对数时钟具一致 Lipschitz 界，故每条闭路的旋子及时间误差为 $O(Mr^8)=o(\tau)$。精确反向路径给出有符号逆旋子。经 $O(\tau^{-1})$ 条闭路累积的误差趋零。有理切空间矩阵以及带正归一化标签的整数四元数分子也规定了在实标架上的作用。

基点移动时，将原水平网格的名义径向单元中心替换为误差 $O(h^5)$ 的对称有理圆坐标，并采用相同的有理角向旋转。原质量及导通率近似保持上述水平极限。在 $O(h^{-2})$ 的转移率下，每个提升边测试值与时钟的扰动使生成元及漂移产生 $O(h^3)$ 误差。有界累计时钟内离开顶点的次数为 $O_{\mathbb P}(1+h^{-2})$，因为每次离开都有一致正概率选择时钟至少为 $c h^2$ 的径向边。相容的有符号提升由连续双覆盖的路径提升性质收敛。两个有理法线图 $\mathbb Q^4$ 与 $(\mathbb Q/\sqrt2)^4$ 均稠密，但有理矩阵无法把其中一个的非零向量送到另一个。每条有限有理边都须满足图的相容性。

将累计时钟的比例 $\alpha\in(0,1)$ 分给水平扩散。每条记录时钟为 $\sigma_j$ 的水平边之后，接入 $\lfloor(1-\alpha)\sigma_j/(\alpha\tau)\rfloor$ 条竖直闭路，取 $D=\kappa\lambda/[3(1-\alpha)]$ 及 $\tau=o(h^2)$。由离开顶点次数的界，累计取整时钟损失为 $o_{\mathbb P}(1)$。竖直闭路依当前定向标架选取，故理想右作用与水平左输运交换，并具有独立的竖直随机游走。前述乘积误差界使实际旋子及时钟误差趋零，每条闭路内部的位移为 $O(r)$。有界时段内时间分配一致收敛，从而实际完整连续位置及标架过程趋于水平生成元 $\alpha\mathcal L_H^N$ 与竖直生成元 $(\kappa\lambda/3)\Delta_{\mathrm{Spin}(3)}$ 之和。

**由实际闭路产生有符号 Haar 跳跃。** 对每个小有理 $r$，取惰性的双三角形字分布。三角形及其反向连续执行的质量为 $1/2$，六个坐标定向中同轴同向连续两三角形的质量各为 $1/12$。六个非中心增量为 $\exp(\pm2\phi_r e_j)$。对足够小的非零有理 $r$，$2\cos(2\phi_r)$ 为严格介于一与二之间的有理数。有限阶角会使其成为有理代数整数，故这些旋转生成稠密的轴向圆群，进而生成整个 $\mathrm{Spin}(3)$。任一非平凡不可约表示上，惰性对称平均的谱位于 $[0,1)$，因为单位特征值要求存在所有生成元共同不变的向量。由 Peter–Weyl 定理，足够长的有限卷积字弱趋于有符号 Haar。每次抽样具有相同数目的初始急角法线弧。

选取混合误差趋零的字，充分细分其中每条法线弧，使整个字的累计时钟趋零。在相容有理法线图中近似顶点，使整体旋子及时间误差趋零。实际路径的法线偏移维持在 $O(r)$。对每个固定有限 $\lambda$，在独立强度 $\kappa\lambda$ 的 Poisson 时钟到达后，于下一个水平顶点接入这样一条独立实际闭路字，保留全部到达事件及顺序。有界时段内事件数几乎必然有限，追加时钟及顶点吸附时间误差趋零，有条件端点分布在紧群度量下趋于 Haar。每个字的闭路完成时刻记为相应跳跃，得 Skorokhod $J_1$ 拓扑下的完成路径收敛。连续插值的物理标架具有相同的确定时刻有限维极限，以及按序闭路的前后标架状态与时间收敛。因此极限生成元为 $\mathcal L_H^N+\kappa\lambda(\Pi_{\mathrm{Haar}}-I)$，由原水平运动与独立 Haar 跳跃组成。

两种极限相对于法线时钟平稳基点分布与条件有符号 Haar 均可逆，平稳极限的普通时间反射配对非负。对基本有符号模态，额外能量均为 $\kappa\lambda$。完整持续 RH 零点出现律随即给出精确的欧氏时间因子 $\mathbb E e^{-\kappa\Lambda t}$，去除几何能量后谱重构恢复实时间余弦。扩散与跳跃两种模型的高阶表示能量不同。依标记制定的方差与事件强度属于给定的制备律，实际法线度量和对数重叠时钟确定每条实现路径的几何输运。两种构造随分辨率增加具有发散的物理路径总变差。例如固定有限标记时，Brownian 微闭路每条长为 $r$ 阶，时钟为 $r^4$ 阶，固定正竖直时段的总微边数为 $r^{-6}$ 阶。固定有限物理弧长速率无法实现同一竖直极限。

## 一次与两次时钟读数等价的稳定性 {#ou-rh-mark-persistence-stability}

设 $\Lambda_1,\Lambda_2$ 都服从完整 RH 零点高度出现律 $\mu$，允许任意耦合。正的对数时钟校准量 $c$ 对应以下一次与两次读数的差值
\[
G(c)=\mathbb E e^{-2c\Lambda_1}-\mathbb E e^{-c(\Lambda_1+\Lambda_2)}
=\tfrac12\mathbb E(e^{-c\Lambda_1}-e^{-c\Lambda_2})^2.
\]
精确相等迫使 $\Lambda_1=\Lambda_2$ 几乎处处成立。用 $D=\mathbb E\min(1,|\Lambda_1-\Lambda_2|)$ 衡量原速率中的近似相等。完整 Poisson 加权律满足 $\mu(\Lambda>R)\asymp \log R/R$。计入重数的 Riemann–von Mangoldt 计数还表明，$[R,2R]$ 内每个长度为充分大固定常数的区间，其质量至少为常数倍的 $\log R/R^2$。

只给定一个固定校准 $c>0$，若 $G(c)\le\epsilon$，则 $D=O(\log\log(1/\epsilon)/\log(1/\epsilon))$。在两个速率都不大于 $R$ 的事件上使用反指数，Lipschitz 常数为 $e^{cR}/c$，再应用 Cauchy–Schwarz。不在该事件上的质量至多 $2\mu(\Lambda>R)$。取 $R=\log(1/\epsilon)/(4c)$。为达到此量级，在 $[R,2R]$ 和 $[3R,4R]$ 之间交换量级为 $\log R/R$ 的相同质量，其余质量沿对角线耦合。时钟差值至多为交换质量乘上 $e^{-2cR}$，而交换速率相距超过一个单位。

若对同一个潜在耦合，所有校准差值都至多为 $\epsilon$，有限个二倍尺度就给出更强的界
\[
D=O\big(\epsilon^{1/3}\log^{2/3}(1/\epsilon)\big).
\]
在 $h\le\min(\Lambda_1,\Lambda_2)<2h$ 上，截断后的速率差不超过 $C h|e^{-\Lambda_1/h}-e^{-\Lambda_2/h}|$。由该尺度区间的概率和 $G(1/h)$ 应用 Cauchy–Schwarz，再将 $O(\sqrt{\epsilon h\log(2h)})$ 对 $h\le R$ 的二倍尺度求和。余下尾部为 $O(\log R/R)$。在 $R\asymp(\log(1/\epsilon)/\epsilon)^{1/3}$ 取得平衡。为构造匹配下界，把 $[R,2R]$ 分成固定长度区间，每个区间内在两个彼此分开的固定宽度子区间之间交换相同质量。总交换质量为 $\log R/R$ 量级，速率差有固定上界，因而对所有 $c>0$，指数之差至多为 $Cce^{-cR}\le C/R$。时钟差值为 $O(\log R/R^3)$，截断后的速率差达到所述量级。

对不等的正对数校准 $c,d>0$，相同边缘律的任意耦合也满足精确持续性。令 $X_i=e^{-c\Lambda_i}$、$\Phi(x)=x^{1+d/c}/(1+d/c)$。有向差值 $\mathbb E e^{-(c+d)\Lambda_1}-\mathbb E e^{-c\Lambda_1-d\Lambda_2}$ 等于严格凸散度 $\Phi(X_1)-\Phi(X_2)-\Phi'(X_2)(X_1-X_2)$ 的均值。沿速率差的第一个单位积分指数导数，可将二倍尺度估计推广到任意固定正比例 $d/c$。前述有界距离的交换构造对全部正校准量仍给出 $O(\log R/R^3)$ 的有向差值，故在同一精度下测量所有不等校准对也保持这一锐量级。

### 加权合读与固定标定分布 {#ou-rh-mark-weighted-calibrations}

`ARGUED` 沿用上节的同边缘耦合模型。冻结的 RH 定理 [@thm-ou-ch03-imported-rh] 给出零点在临界线上的位置。交换构造所用的固定宽度高度窗质量下界还使用 Riemann–von Mangoldt 计数。锐误差阶可以用测量差的一个加权均值取得。取二倍尺度 $h_j=2^j h_0$，其中固定的 $h_0\ge2$ 低于首个高度，记 $R=h_J$。当较小速率位于 $[h_j,2h_j)$ 时，该带对 $D$ 的贡献至多为 $C a_j\sqrt{G(1/h_j)}$，其中 $a_j=\sqrt{h_j\log(2h_j)}$。两种时钟在每次测量中共享一次抽取的标定，且抽取独立于潜在速率对。

令 $w_j=a_j/\sum_{i=0}^J a_i$，只测 $\bar G_R=\sum_{j=0}^Jw_jG(1/h_j)$。加权 Cauchy–Schwarz 不等式与边缘尾界给出

$$
D\lesssim\sqrt{R\log(2R)\,\bar G_R}+\frac{\log(2R)}{R}.
$$

这组权重使分带估计的平方系数 $\sum_j a_j^2/w_j$ 最小，极值为 $(\sum_j a_j)^2=O(R\log(2R))$。若 $\bar G_R\le\epsilon$，取 $R$ 与 $(\log(1/\epsilon)/\epsilon)^{1/3}$ 同阶，即得 $D=O(\epsilon^{1/3}\log^{2/3}(1/\epsilon))$。上节在固定有界距离内交换子质量的构造对全部正标定同时成立，所以任意标定概率混合都有同阶下界。

连续设计可在 $[1/(2R),1/h_0]$ 上取正比于 $c^{-3/2}$ 的密度。标定区间 $[1/(2h_j),1/h_j]$ 的质量与 $\sqrt{h_j/R}$ 同阶。在对应速率带和该标定区间内，指数报告差至少为常数乘以 $\min(1,|\Lambda_1-\Lambda_2|)/h_j$。各带的 Cauchy–Schwarz 平方系数为 $h_j\log(2h_j)/\sqrt{h_j/R}$ 阶。其和为 $O(R\log(2R))$，各标定区间除端点外互不交叠，从而得到同一估计。

考察整个实验使用与 $\epsilon$ 无关的固定分布。设 $H$ 在 $[1,\infty)$ 上为正且非减，并在某个常数 $B$ 下满足 $H(2u)\le B H(u)$。记 $Q=\log(1/\epsilon)$。当加权差至多为 $\epsilon$ 时，存在固定分布使 $D=O\!\left(\epsilon^{1/3}Q^{2/3}H(Q)^{1/3}\right)$
的充要条件是 $\sum_{j\ge1}1/H(j)<\infty$。上界取固定权重 $w_j\propto1/H(j+1)$，截止于 $R$ 的平方系数之和为 $O(R\log(2R)H(\log(2R)))$。若 $R$ 为 $(Q/(\epsilon H(Q)))^{1/3}$ 阶，倍增条件给出 $\log R\sim Q/3$ 及 $H(\log R)\asymp H(Q)$。平方根项与尾部均为 $O(Q/R)$。

对任一固定标定分布 $\nu$，在 $R=2^j$ 处做同一构造，得到 $D_R\gtrsim\log R/R$ 和 $\bar G_\nu\lesssim(\log R)R^{-3}I_j$，其中 $I_j=\int (2^jc)^2e^{-2\,2^jc}\,d\nu(c)$。对所有 $c>0$，$2^jc\le1$ 的部分由几何级数控制，超过一的部分指数衰减，所以 $I_j$ 可和。若倒数级数发散，则有子列满足 $I_jH(j)\to0$。以交换估计给出的常数取 $\epsilon_j=C(\log R)R^{-3}I_j$。写 $b=\log R$、$a=-\log I_j$、$Q_j=\log(1/\epsilon_j)$。$D_R$ 与所求上界的比的立方由常数倍 $b^2 e^a/(Q_j^2 H(Q_j))$ 从下方控制。若 $a\le b$，则 $Q_j\asymp j$，由 $I_jH(j)\to0$ 得比值发散。若 $a>b$，则 $Q_j=O(a)$，倍增条件使分母至多按多项式增长，比值仍发散。例如 $H(u)=u(\log u)^\gamma$ 在大 $u$ 时给出迭代对数因子 $[\log\log(1/\epsilon)]^{\gamma/3}$，恰当且仅当 $\gamma>1$ 才能达到相应误差界。

### 用有界高度标签标定时钟 {#ou-rh-mark-cayley-calibration-cutoff}

`ARGUED` 下述截高最优阶由手工推导。冻结的经典 RH 定理 [@thm-ou-ch03-imported-rh] 给出零点在临界线上的位置。Riemann–von Mangoldt 计数及其 $O(\log T)$ 余项保证宽度取为合适常数后，每个充分高的窗口都包含零点。耦合模型设定标定高度独立于潜在速率对抽取。

下述标定和反演采用单位旋子的归一化对数时钟。对临界线上高度 $\gamma>0$，射影主转角为 $\alpha_\gamma=2\arctan(1/(2\gamma))$，旋子重叠为 $\cos(\alpha_\gamma/2)$，因而 $c_\gamma=-\log\cos(\alpha_\gamma/2)=\tfrac12\log(1+1/(4\gamma^2)).$

实际腰线采用端点共轭时，重叠为 $\cos^2(\alpha_\gamma/2)$，标定为单位旋子标定的两倍。

给出 $1/h$ 的连续高度为 $\gamma_\ast(h)=[2\sqrt{e^{2/h}-1}]^{-1}\sim\sqrt{h/8}$。按重数的零点计数保证在某个固定 $A$ 下，每个充分高的区间 $[T,T+A]$ 都含有一个零点。计数主项增量为 $(A/(2\pi))\log T+O_A(1)$，取足够大的 $A$ 即可超过余项之差。由 $c'_\gamma=-1/[\gamma(4\gamma^2+1)]$，选取 $\gamma_\ast(h)$ 处或其上方的第一个零点，得到 $c_\gamma=1/h+O(h^{-3/2})$。因此在大 $h$ 时，可用标定位于 $[1/(2h),1/h]$。在速率带 $[h,2h)$，指数报告差仍给出与二倍尺度证明同阶的截断距离下界。少数初始带可用固定的正标定，相应放大常数。

记 $R_\ast=(\log(1/\epsilon)/\epsilon)^{1/3}$。按精度选权重时，最高标定标签取 $O(R_\ast^{1/2})$ 就能达到原来的锐误差阶。固定权重的构造也可沿这些标签实现。取保留至少一个正零点纵坐标的有限截高，令 $a$ 为保留下来的最小单位旋子标定，取 $U=aR_\ast$。若 $U$ 有界，最优误差仍与 $\log R_\ast/R_\ast$ 同阶。若 $U$ 很大，误差阶为 $\frac{a}{\log U}\log\!\left(\frac{\log U}{a}\right).$

大 $U$ 的下界在速率尺度 $R=2(\log U)/a$ 上交换质量。所有允许的 $c$ 都满足 $c\ge a$，核在 $aR\ge1$ 时递减，故交换给出的测量差最多为 $C(\log R)R^{-3}(aR)^2e^{-2aR}=O(\epsilon/(U\log U))$。此时截断速率差具有 $\log R/R$ 阶。

上界取 $R=(\log U)/(2a)$，一半标定质量放在 $a$，另一半使用二倍尺度的最优权重，截止于最后一个起点 $h\le1/a$ 的速率带。此时最高许可零点至少为 $\gamma_\ast(h)$，取其处或其上方的第一个零点即可遵守截高。低段误差为 $O(\sqrt{\epsilon\log(2/a)/a})$。较小速率 $u$ 位于 $[1/a,R]$ 时，若 $v\ge u$，标定 $a$ 的指数差至少为常数乘以 $a e^{-aR}\min(1,v-u)$。此段质量为 $O(a\log(2/a))$。Cauchy–Schwarz 给出 $O(e^{aR}\sqrt{\epsilon\log(2/a)/a})=O(\log R_\ast/R_\ast)$ 的误差，尾部为 $O(\log R/R)$，故得到所求上界。要使锐误差阶一致成立，最高标签的尺度须至少为常数倍的 $R_\ast^{1/2}$。
