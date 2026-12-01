# 实际法线时间与相干标架动力学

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
