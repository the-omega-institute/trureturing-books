# 实际 θ 素数幂钟的精确误差

## 补偿 θ 素数幂钟的精确观测误差 {#ou-actual-theta-clock-sharp-errors}

固定 $m>0$。设 $H$ 为紧极小圆弧体的非负内禀 Friedrichs 算子，$\Omega=(m^2+H)^{1/2}$，$E_X=B_X(H)$ 为补偿后的正 θ 钟，也包括其正权整数网格实现。记
$$
 \kappa=\frac{\xi(-1/2)(\zeta'/\zeta)(-1/2)}{4\sqrt\pi\,\xi(1)}>0,\qquad
 a=\sqrt{m^2+\lambda},\qquad b=B_X(\lambda).
$$
对 $0\le\lambda\le M X$，θ 围道计算给出
$$
 b-a=\kappa\lambda(\lambda+2m^2)X^{-3/2}
    +O_m\big((1+\lambda)^{9/4}X^{-7/4}\big)+O_{m,M}(X^{-3/2}).
$$
求和项的 Mellin 变换为 $\Gamma(z-3/2)[(m^2)^{3/2-z}-(m^2+\lambda)^{3/2-z}]$。在 $\operatorname{Re}z=-3/4$ 上，方括号内的差为 $O_m((1+\lambda)^{9/4})$，乘入 θ 因子和对数导数后，积分在竖直方向指数衰减。$-1/2$ 处的留数给出所示多项式。对整数钟，连续求和项及其前两阶导数乘以相应的变量幂后，均由 $C_m s^{-3/2}e^{-m^2s/2}$ 控制。对网格求和式求二阶导数得到 $O_m(Y^{-3/2})$，漂移项的二阶导数为 $O(\lambda Y^{-5/2})$。相邻整数间正权插值再取 θ 平均，误差为 $O_m(X^{-3/2}+\lambda X^{-5/2})$。截断 θ 位移与素数幂只产生更小的误差。因此，对充分小的固定 $b_0>0$，在 $\lambda\le b_0X$ 内有 $b\ge a/2$。$a,b$ 都随 $\lambda$ 递增。[θ 补偿指数与留数](appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-positive-theta-clock)

每个充分大的目标能量 $\lambda_0$ 附近都有距离 $O(\sqrt{\lambda_0})$ 的内禀谱值。在内部正则径向区间，共轭后的径向算子为 $-\partial_r^2+V(r)$，其中 $V$ 光滑。取范数为一的光滑紧支撑函数 $\psi$，则 $\psi(r)e^{ikr}$ 在能量 $k^2$ 的残差范数为 $O(k+1)$。谱定理保证该距离内有谱值。这个估计对每个充分大的 $k$ 都适用。

### 有界实时间

对每个 $T>0$，
$$
 \lim_{X\to\infty} X^{3/8}\sup_{0\le t\le T}
 \left\|E_X^{-1}\sin(tE_X)-\Omega^{-1}\sin(t\Omega)\right\|
 =2(\kappa T/2)^{1/4}\frac{\sin z_*}{z_*^{1/4}},
 \qquad z_*\cot z_*=\frac14,\quad 0<z_*<\frac\pi2.
$$
在 $\lambda=cX^{3/4}$ 且 $c$ 位于正的紧区间时，一致有 $b-a=\kappa c^2+O(X^{-1/16})$。两个标量传播子之差为
$$
 \frac{2}{a}\cos\!\left(\frac{t(a+b)}2\right)\sin\!\left(\frac{t(b-a)}2\right)
 +\left(\frac1b-\frac1a\right)\sin(tb).
$$
末项乘尺度因子后一致趋零。在 $\lambda\le\epsilon X^{3/4}$ 内，由 $\sin(tv)/v$ 的导数和围道估计，归一化误差至多为 $C_T\epsilon^{3/2}+o(1)$。在 $\lambda\ge M X^{3/4}$ 内，由截点处的单调性，至多为 $(2+o(1))/\sqrt M$。故极限的上界是 $2c^{-1/2}|\sin(t\kappa c^2/2)|$ 的最大值。代入 $z=t\kappa c^2/2$ 后，得到 $2(\kappa T/2)^{1/4}$ 乘以 $\max_{z>0}|\sin z|/z^{1/4}$。在 $(0,\pi/2)$ 内，$z\cot z$ 从一严格降至零。超过 $\pi/2$ 后，包络至多为 $(\pi/2)^{-1/4}$，严格小于首个内部极大值。

为了达到下界，取 $\lambda=(2z_*/(\kappa T))^{1/2}X^{3/4}+O(X^{3/8})$ 的实际谱值。令 $t$ 为不超过 $T$ 的最大 $2\pi/(a+b)$ 整数倍。于是 $t\to T$，余弦的绝对值恰为一。每个充分大的网格都能达到同一极限。

### 对同一个输入连续观测

将 $\mathcal A_X f(t)=[E_X^{-1}\sin(tE_X)-\Omega^{-1}\sin(t\Omega)]f$ 看作从圆弧体 Hilbert 空间到 $[0,T]$ 上取值于该空间的 $L^2$ 算子。由谱定理和时间积分，其范数平方是各 $\lambda\in\sigma(H)$ 上标量差平方的时间积分之上确界。于是
$$
 \lim_{X\to\infty}X^{3/4}\|\mathcal A_X\|^2
 =\kappa^{1/2}T^{3/2}\max_{z>0}\frac{1-\sin z/z}{\sqrt z}.
$$
在 $c=\lambda/X^{3/4}$ 的正紧区间上，标量公式中快速余弦的平方平均为 $1/2$。振荡项的频率为 $a+b$，其慢正弦平方振幅和一阶导数一致有界，故分部积分的误差为 $O((a+b)^{-1})$。极限积分是 $2c^{-1}\int_0^T\sin^2(t\kappa c^2/2)\,dt$。代入 $z=T\kappa c^2$ 即得所示常数。前述时间一致估计控制能量两端，径向谱在极大点对应的 $cX^{3/4}$ 附近给出下界。

极大点唯一，位于 $(\pi,2\pi)$，满足 $3\sin z=z(1+2\cos z)$。导数的分子 $3\sin z-z(1+2\cos z)$ 在该区间严格递减。在 $(0,\pi)$ 内，该分子的导数为 $2\sin(z/2)[2z\cos(z/2)-\sin(z/2)]$。由于 $\tan(z/2)/z$ 严格递增，导数只从正变负一次，而分子两端的值分别为零和 $\pi$，故其在内部为正。当 $z\ge2\pi$ 时，包络 $(1+1/(2\pi))/\sqrt{2\pi}$ 小于在 $\pi$ 处的值。

### 零附近的欧氏时间

记正 θ 位移律为 $w(t)\,dt=e^{t/2}K(t)\,dt/\xi(1)$。在 $\lambda=Xy$ 的能量尺度上，钟的归一化极限为
$$
 Q(y)=\frac{1}{2\sqrt\pi}\int_{\mathbb R}
 \left[e^{t/2}\sum_{n\ge2}\frac{\Lambda(n)}{n^{3/2}}
                 (1-e^{-ny e^{-t}})
       +(\zeta'/\zeta)(1/2)\,y e^{-t/2}\right]w(t)\,dt .
$$
质量项除以 $\sqrt X$ 后趋零，素数和中 $e^{-m^2 n/(Xe^t)}$ 趋于一。素数权重的绝对可和性与 θ 位移的双指数衰减使收敛在 $y$ 的紧区间上一致。整数插值的归一化误差在此也趋零。记 $g_s(v)=e^{-sv}/(2v)$，以及
$$
 D(s)=\sup_{y>0}|g_s(Q(y))-g_s(\sqrt y)|.
$$
则 $\sqrt X\,\|g_{s/\sqrt X}(E_X)-g_{s/\sqrt X}(\Omega)\|\to D(s)$ 对 $s\ge0$ 一致成立。在 $\epsilon\le y\le M$ 上，利用 $|g_s'(v)|\le1/(2v^2)$ 与两个归一化能量的一致收敛。径向谱估计使 $\lambda/X$ 在该区间的逼近误差为 $O(X^{-1/2})$。同一导数界使极限标量差对 $y$ 等度连续，并对 $s$ 一致。对 $\lambda\le\epsilon X$，围道估计和 $b\ge a/2$ 给出 $O(\epsilon+\epsilon^{5/4})+o(1)$。对 $\lambda\ge M X$，单调性给出 $O(1/Q(M)+M^{-1/2})+o(1)$，正漂移又保证 $Q(M)\gg M$。极限曲线两端也有这些界。每个标量差的绝对值随 $s$ 增大而减小，因为 $e^{-sv}$ 随 $v$ 递减。因此 $D(0)>0$ 给出全部欧氏时间上确界的精确常数。

在时间尺度 $X^{-1/2}$ 与固定正时间之间还有相对误差的极限。设 $\tau_X\to0$ 且 $\sqrt X\,\tau_X\to\infty$。则
$$
 \lim_{X\to\infty}X^{3/2}\tau_X^2
   \big\|g_{\tau_X}(E_X)-g_{\tau_X}(\Omega)\big\|
 =\frac{\kappa}{2}r_*^2(1+r_*)e^{-r_*},
 \qquad r_*=1+\sqrt3 .
$$
取 $\lambda=(r/\tau_X)^2$，让 $r$ 在正的紧区间中变化。围道余项与能量误差首项之比为 $O((\lambda/X)^{1/4})+o(1)$，所以 $b-a\sim\kappa\lambda^2 X^{-3/2}$ 且 $b/a\to1$，均一致成立。中值定理给出归一化标量极限 $\kappa r^2(1+r)e^{-r}/2$。在频率 $r/\tau_X$ 处用径向残差即可取到逼近该值的实际谱点。在 $\lambda\le b_0X$ 内，令 $u=\tau_X\sqrt{1+\lambda}$，归一化误差由 $C u^2(1+u)e^{-c u}$ 控制。高于 $b_0X$ 时由 $O(X\tau_X^2e^{-c\sqrt X\,\tau_X})$ 控制。由此排除两端的损失。$r^2(1+r)e^{-r}$ 的导数仅在 $r_*$ 有一个正零点，因而所示值即为最大值。

### 输入正则性与空间分辨率

记 $\mathcal D_X(t)=E_X^{-1}\sin(tE_X)-\Omega^{-1}\sin(t\Omega)$，对固定 $s\ge0$ 在输入端加权 $\Omega^{-2s}$。当 $0\le s<3/2$ 时，令 $\alpha=(1+2s)/4$。则
$$
 \lim_{X\to\infty}X^{3/8+3s/4}\sup_{0\le t\le T}
          \|\mathcal D_X(t)\Omega^{-2s}\|
 =2(\kappa T/2)^\alpha\max_{z>0}\frac{|\sin z|}{z^\alpha}.
$$
在主能量带中，加权并调整归一化后，标量曲线多出因子 $c^{-s}$。沿用围道界和单调性，$c\le\epsilon$ 与 $c\ge M$ 的归一化贡献分别至多为 $O(\epsilon^{3/2-s})+o(1)$ 和 $O(M^{-1/2-s})+o(1)$。在极大点对应的 $c$ 附近取实际谱值，并按前文调整观测时刻，即可达到此界。唯一极大点在 $(0,\pi/2)$ 内，满足 $z\cot z=\alpha$。

当 $s\ge3/2$ 时，误差阶为 $X^{-3/2}$，精确常数为
$$
 \lim_{X\to\infty}X^{3/2}\sup_{0\le t\le T}
          \|\mathcal D_X(t)\Omega^{-2s}\|
 =\kappa\sup_{\substack{\lambda\in\sigma(H)\\0\le t\le T}}
  \lambda(\lambda+2m^2)\,a^{-2s}
     \left|\frac{\partial}{\partial a}\frac{\sin(ta)}a\right|.
$$
在有界能量带上，精确留数给出一致极限。此时整数网格插值误差为 $O(X^{-2}\log X)$。求和项的前两阶导数各乘相应的变量幂后，由关于变量 $s_0$ 的 $O(s_0^{-1/2}e^{-m^2s_0/2})$ 控制，求和给出网格二阶导数界 $O(Y^{-2}\log(2Y))$。漂移项更小。若沿序列有 $\lambda\to\infty$ 且 $\lambda/X\to0$，围道余项相对主项为 $o(1)$，且 $b/a\to1$。由中值估计，归一化加权误差至多为 $(\kappa T+o(1))a^{3-2s}$。若 $\lambda$ 至少为 $X$ 的某个固定正倍数，$B_X$ 的单调性及传播子的逆能量振幅给出 $O(X^{1-s})$。在 $s=3/2$ 的边界，右侧上确界已含聚点值 $\kappa T$。取趋于无穷的谱值，并令 $t$ 为不超过 $T$ 的最大 $\pi/a$ 整数倍，即可趋近该值。

特别地，在固定正则坐标图内，把固定光滑截断函数缩放到空间尺度 $h$ 并归一化为单位输入 $f_h$，则 $\|\Omega^3 f_h\|=O(h^{-3})$。直接在坐标图内应用 $(m^2+H)^2$ 得 $O(h^{-4})$，再作谱插值得到所需的三阶界。故对任意单位输出探针，传播误差为 $O_T(X^{-3/2}h^{-3})$。若某个连续信号已核验有 $h^2$ 阶的间隔，则在 $hX^{3/10}\to\infty$ 时误差小于该间隔。

## 正 θ 素数幂钟的局部带符号输运读数 {#ou-actual-theta-clock-local-transport}

取实际等钟的一次与两次直角接点路径，共用已配准的末端标架。记 $L$ 为非负内禀联络 Friedrichs 算子。在末端的正则坐标图中，选定支撑于单位球的非恒定光滑截断函数，缩放到半径 $h$ 并归一化为单位 $L^2$ 范数。在同一正交标架下，将末端纤维向量乘以此函数，得到等距注入 $J_h$。在尺度 $X$ 和 $2X$ 使用原补偿 θ 钟 $B_X$。设 $h\to0$ 且 $h\sqrt X\to\infty$。取固定 $c>0$ 和 $t=ch$，定义
$$
 A_{X,h}=J_h^*\big[e^{-tB_{2X}(L)}-e^{-tB_X(L)}\big]J_h.
$$
存在正常数 $C_1,C_2$，使每个充分大的 $X$ 满足
$$
 C_1 X^{-3/2}h^{-3} I\preceq A_{X,h}\preceq C_2 X^{-3/2}h^{-3} I .
$$
[配准双尺度极化与实际直角路径](appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-paired-theta-transport)

对末端纤维单位向量 $v$，记 $L$ 在 $J_hv$ 上的谱测度为 $\nu_{h,v}$。其一阶矩至少为 $c_0h^{-2}$，二阶矩至多为 $C_0h^{-4}$，常数对 $v$ 一致。联络能量的主项来自缩放函数的导数，标架导数与度量变化给出较低阶项。对缩放函数施加二阶联络算子即得二阶矩上界。这些截面光滑且紧支撑于正则图内，属于 Friedrichs 算子域。令 $q=h^2\lambda$，则 $\int q\,d\nu\ge c_0$、$\int q^2\,d\nu\le C_0$。$q<c_0/2$ 部分对一阶矩最多贡献 $c_0/2$。Cauchy–Schwarz 给出 $q\ge c_0/2$ 的质量至少为 $c_0^2/(4C_0)$。二阶矩又将大 $q$ 尾的质量界为 $C_0/q^2$。故某个固定区间 $a\le h^2\lambda\le b$ 有一致的正质量，其中 $a>0$。

在该区间内有 $\lambda\to\infty$、$\lambda/X\to0$。[θ 钟估计](#ou-actual-theta-clock-sharp-errors)的精确留数和有限网格余项给出
$$
 B_X(\lambda)-B_{2X}(\lambda)
 =\big(\kappa(1-2^{-3/2})+o(1)\big)\lambda^2 X^{-3/2}.
$$
两种能量在此均与 $\sqrt{\lambda}$ 同阶。对指数函数用中值定理，得到正的传递差下界，阶为 $t\lambda^2X^{-3/2}\asymp X^{-3/2}h^{-3}$。

固定充分大的 $\Lambda$ 与充分小的 $b_0>0$。在 $\Lambda\le\lambda\le b_0X$ 内，留数控制两个余项，传递差非负。$\Lambda$ 以下的传递差绝对值为 $O(tX^{-3/2})$。高于 $b_0X$ 时由单调性，两种传递都至多为 $e^{-c_1h\sqrt X}$，其中 $c_1>0$。这两端都为 $o(X^{-3/2}h^{-3})$。求上界时，对 $\lambda\le b_0X$，两种能量都至少为 $\sqrt{1+\lambda}$ 的固定正倍数，传递差的绝对值由
$$
 C t X^{-3/2}(1+\lambda)^2e^{-c_2t\sqrt{1+\lambda}}
$$
控制，其上确界为 $O(X^{-3/2}t^{-3})$。对 $\nu_{h,v}$ 积分得到矩阵界。

对配准路径的回返 $R_i$，在每个网格执行两次半时长平方范数读数，制备分别为 $J_h(a+R_i b)$ 与 $J_h(a-R_i b)$。取极化差并比较两个尺度，即得矩阵元 $a^T A_{X,h}R_i b$。同一制备下的恒等回返读出 $A_{X,h}$，故可用有限尺度矩阵校准并恢复 $R_i$。若合成后的校准矩阵与路径矩阵各有至多 $\eta<\sigma_{\min}(A_{X,h})$ 的误差，恢复的回返误差至多为 $2\eta/(\sigma_{\min}(A_{X,h})-\eta)$。

对路径尺度为 $h$ 的实际一次与两次直角接点小路径，共同闭合弦给出 $h^2$ 阶的旋转间隔。因此两次配准制备的原始矩阵差为 $X^{-3/2}h^{-1}$ 阶。若观测误差为 $o(X^{-3/2}h^{-1})$，校准后仍可保持 $h^2$ 阶的区分。制备可用配准切向标架，也可用相干带符号旋量标架及相应联络算子。[实际闭合标架区分](appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-paired-theta-frame-orbits)

### 从路径矩阵恢复旋转 {#ou-actual-theta-clock-polar-return}

令 $A=A_{X,h}$，以 $B_i=AR_i$ 表示任一条实际等时钟路径的极化矩阵。当 $A$ 正定时，一条路径的完整矩阵就能直接给出已配准的回返。其左极分解满足
$$
 (B_i B_i^*)^{1/2}=A,\qquad (B_i B_i^*)^{-1/2}B_i=R_i .
$$
所用的钟和极化制备仍取自上面的协议，因而可省去单独的恒等路径测量。两条路径的矩阵采用共同的正交归一标架。共同换标架以共轭作用于两个回返，保持它们的算子范数差。旋量回返用完整的相干有符号旋量标架，两个提升在其中给出互为相反数的矩阵。

设算子范数误差至多为 $\eta<a=\lambda_{\min}(A)$，并把报告矩阵左极分解为 $\widetilde B=H\widetilde R$。此时 $\lambda_{\min}(H)\ge a-\eta$。令 $U=\widetilde R R_i^*$ 和 $E=(\widetilde B-B_i)R_i^*=HU-A$。由 $E$ 减去 $UE^*$ 得到
$$
 H(U-I)+(U-I)A=E-UE^*,\qquad
 \|\widetilde R-R_i\|\le\frac{2\eta}{2a-\eta}.
$$
事实上，将 $e^{-sH}(E-UE^*)e^{-sA}$ 在 $s\ge0$ 上积分即得 $U-I$。两项指数的范数给出分母。这个估计适用于响应正定的每个尺度。当 $h\sqrt X\to\infty$ 时，上面对 $a$ 的下界表明 $\eta=o(X^{-3/2}h^{-1})$ 给出 $o(h^2)$ 的恢复误差，从而保留实际路径的闭合标架差距。

若只比较两条切向回返是否相等，且它们共用 $A$，两个独立输入方向就足够。令 $P:\mathbb R^2\to\mathbb R^3$ 为到输入平面的等距嵌入。将两个三维保向旋转之差写成 $R_1(I-R_1^*R_2)$，可见其奇异值为 $d,d,0$，其中 $d=\|R_1-R_2\|$。输入平面和相对旋转轴的垂直平面至少相交于一维，故 $\|(R_1-R_2)P\|=d$，从而
$$
 a d\le\|(B_1-B_2)P\|\le\|A\|d .
$$
若两份限制矩阵各有至多 $\eta$ 的加性误差，差分读数的变化至多为 $2\eta$。当 $ad>4\eta$ 时，读数范围与回返相等的范围不相交。单个输入方向可能恰为相对旋转的固定方向。对以四个实维度表示的相干左四元数回返，两个单位四元数之差的左乘按它们的四元数距离伸缩任意输入的范数。在这个模型里，共用正响应时一个非零相干输入即可作同样的比较。

在有向三维标架中，标量模型 $B=gR$、$R\in SO(3)$ 同样可以只使用完整的路径矩阵。对任意实数 $g\ne0$，
$$
 g=\sqrt[3]{\det B},\qquad R=\operatorname{sgn}(\det B)(BB^*)^{-1/2}B .
$$
若 $\|\widetilde B-B\|\le\eta<|g|$，从 $B$ 到 $\widetilde B$ 的线段上处处可逆。因此行列式符号恒定，校正符号后仍由 $a=|g|$ 的极分解误差界控制。在增益为零的节点，任意旋转都给出相同的 $B=0$。在四个实维度的相干旋量表示中，未知有符号标量使 $(g,R)$ 和 $(-g,-R)$ 给出相同矩阵。双网格协议的正响应消除了这一歧义。

#### 正响应不同时的双方向读出

在同一配准正交归一标架中，设两个切向矩阵为 $B_i=A_iR_i$，其中 $R_i\in SO(3)$，$aI\preceq A_i\preceq bI$、$0<a\le b$，且 $\|A_1-A_2\|\le\delta$。对二维等距嵌入 $P$ 和给定旋转差距 $d=\|R_1-R_2\|$，这个响应类内 $\|(B_1-B_2)P\|$ 的最小可能值为
$$
 \left[\min_{0\le t\le w}\left\{d(a+t)-c\min\bigl(\delta,2\sqrt{t(w-t)}\bigr)\right\}\right]_+,
 \qquad w=b-a,\qquad c=\sqrt{1-d^2/4},
$$
其中 $[z]_+=\max(0,z)$。这是仅用两个谱界和响应漂移上界所得的尖锐界。若用于分别制备的两个图响应，需要对实际响应矩阵建立这些界。

当 $0<d<2$ 时，在观测平面内取垂直于相对旋转轴的单位输入 $v$。令 $\xi=R_1v$、$\zeta=R_2v$，并取正交单位向量 $n=(\xi-\zeta)/d$ 和 $m=(\xi+\zeta)/(2c)$。向量 $B_1v-B_2v$ 沿 $n$ 的分量为
$$
 d\,n^*\tfrac12(A_1+A_2)n+c\,n^*(A_1-A_2)m .
$$
令 $t_i=n^*A_i n-a$。由正算子 $(A_i-aI)(bI-A_i)$ 在 $n$ 上的二次型，将 $A_i n$ 沿 $n$ 的分量分离出来，可得 $|n^*A_i m|^2\le t_i(w-t_i)$。对 $\sqrt{t(w-t)}$ 用凹性，取 $t=(t_1+t_2)/2$，可将交叉项之差的绝对值界为 $2\sqrt{t(w-t)}$，它也至多为 $\delta$。对所得分量下界取最小值和正部，即得结论。

对任意固定输入平面，可将相对旋转轴选在该平面内，取另一正交单位输入为 $v$。在旋转轴的共同像上令两份响应均为 $a$。在 $\operatorname{span}(n,m)$ 上取相同对角元 $a+t,b-t$，交叉元分别取 $-q/2,+q/2$。令 $q=\min(\delta,2\sqrt{t(w-t)})$。若所得分量为负，就把 $q$ 降至 $d(a+t)/c$。下、上移位矩阵的行列式给出两个谱界，响应之差的范数为 $q$。旋转轴上的输入给出零差值，$v$ 的读出差值则沿 $n$ 且达到所给界。$d=0$ 时取相同响应达到零。$d=2$ 时在下界中取 $\zeta=-\xi$，并取 $A_1=A_2=aI$ 达到等号。

正部括号内的量在 $\delta\ge wc$ 时为 $d(a+b)/2-w$。否则为
$$
 d\left(a+\frac{w-\sqrt{w^2-\delta^2}}{2}\right)-c\delta .
$$
漂移上界未生效时，极小点为 $t=w(1-d/2)/2$，此处 $2\sqrt{t(w-t)}=wc$。若漂移上界更小，则第一个相交点给出极小值。相交前，无上界的目标函数单调下降。相交后，套用漂移上界所得的线性函数是下界，且单调增加。因此只限制谱范围时，两列读出可隐藏任何 $d\le 2(b-a)/(a+b)$ 的旋转差距。使用完整路径矩阵时，两份正响应可以各自通过左极分解恢复各自回返。

若观测平面预先固定且垂直于相对旋转轴，即使有响应漂移，该构型的尖锐下界也是 $ad$。在横向输出坐标中，两个旋转在该平面上的矩阵为 $cI\pm(d/2)J$，其中 $J$ 是平面内的四分之一转。读出差值的横向投影为 $d S J+cD$，其中 $S$ 和 $D$ 分别是 $(A_1+A_2)/2$ 和 $A_1-A_2$ 的对称压缩。与 $J$ 作迹配对消去对称项 $D$，剩下 $d\operatorname{tr} S\ge2ad$。迹配对的绝对值至多为算子范数的两倍。取 $A_i=aI$ 即达到下界。

### 校准矩阵的精确首项

设 $\phi$ 为正交法坐标下单位范数的欧氏截断函数，使用酉 Fourier 变换。矩阵界可精确为
$$
 X^{3/2}h^3 A_{X,h}\longrightarrow C_\phi(c)I,\qquad
 C_\phi(c)=c\kappa(1-2^{-3/2})
     \int_{\mathbb R^3}|\xi|^4e^{-c|\xi|}|\widehat\phi(\xi)|^2\,d\xi>0 .
$$
以 $q=h^2\lambda$ 为谱变量，归一化传递差对 $q\ge0$ 一致收敛到
$$
 F(q)=c\kappa(1-2^{-3/2})q^2e^{-c\sqrt q}.
$$
留数给出正紧区间上的收敛。对 $\lambda\le b_0X$，前述上界经归一化后为 $C(q+h^2)^2e^{-c_3\sqrt{q+h^2}}$。高于 $b_0X$ 的部分由 $O((h\sqrt X)^3e^{-c_1h\sqrt X})$ 控制。这两个界控制谱的两端，因此收敛一致。

局部谱极限可用预解算子证明。对支撑于固定欧氏球的输入，令 $U_h$ 将该球缩放到以末端点为中心的坐标图，并乘上体积雅可比因子以保持范数。在局部标架中，对每个紧支撑光滑输入 $u$，
$$
 \|(\alpha+h^2L)U_hu-U_h(\alpha-\Delta_{\mathbb R^3})u\|_2\longrightarrow0
 \qquad(\alpha>0).
$$
主部系数及其导数在固定球上一致趋于欧氏系数，缩放后的低阶项趋零。对 $f=\phi v$，用紧支撑光滑函数在 $H^2$ 中逼近 $(\alpha-\Delta_{\mathbb R^3})^{-1}f$。由 $U_h$ 在每个固定支撑上等距，且预解算子的范数不超过 $1/\alpha$，得到 $(\alpha+h^2L)^{-1}$ 在 $U_h\phi v$ 与 $U_h\phi w$ 间的矩阵元趋于欧氏对应值。函数 $(\alpha+q)^{-1}$ 的线性张成在 $C_0([0,\infty))$ 中稠密。由部分分式及 $\alpha$ 的极限，其一致闭包是代数，且这些函数分离各点、无共同零点。因此矩阵元收敛可延伸到 $F$。原制备 $J_h$ 的归一化截断函数与含密度因子的截断函数在范数中只差 $o(1)$，极限相同。作 Fourier 变换便得到所示常数，对任意一对纤维向量都成立，因而得到矩阵范数收敛。由于 $\phi$ 非零，而乘子在零频率以外为正，积分严格为正。

由此，路径原始读数差满足 $\|A_{X,h}(R_1-R_2)\|/[X^{-3/2}h^{-3}\|R_1-R_2\|]\to C_\phi(c)$。该极限对路径差的方向一致。

### 算术网格尺度上的读数

当 $h\sqrt X\to r\in(0,\infty)$ 时，仍可使用同一正读出协议。取总时间 $t=ch$，局部谱极限给出 $A_{X,h}\to a_{r,c}I$，其中
$$
 a_{r,c}=\int_{\mathbb R^3}
 \left[
 e^{-c\sqrt2\,r Q(|\xi|^2/(2r^2))}
 -e^{-cr Q(|\xi|^2/r^2)}
 \right]|\widehat\phi(\xi)|^2\,d\xi .
$$
对固定 $q=h^2\lambda>0$，在 $y=q/r^2$ 使用 $B_X(Xy)/\sqrt X$ 的紧区间收敛。正漂移下界使大 $q$ 处的指数一致趋小。在小 $q$ 处，单调性与 $Q(y)\to0$ 使两种传递都接近一。因此谱乘子一致收敛，可应用前述预解算子证明。

取非负且非零的截断函数 $\phi$。对每个 $r>0$，总有充分大的固定 $c$ 使 $a_{r,c}>0$。小 $y$ 的围道估计给出 $Q(y)=\sqrt y+\kappa y^2+O(y^{9/4})$。令 $\eta=c\xi$，固定 $\eta$ 展开两个指数，得到
$$
 \lim_{c\to\infty} c^6 a_{r,c}
 =\kappa(1-2^{-3/2})r^{-3}|\widehat\phi(0)|^2
       \int_{\mathbb R^3}|\eta|^4e^{-|\eta|}\,d\eta>0 .
$$
在 $|\xi|^2\le\delta r^2$ 内，对传递差用中值估计得 $C c r^{-3}|\xi|^4e^{-c_0 c|\xi|}$。换元后，这给出归一化被积函数的可积上界。在 $|\xi|^2>\delta r^2$ 内，$Q$ 的单调性使贡献关于 $c$ 指数变小。上述界可对 $r$ 的正紧区间一致取定。因此在 $h\asymp X^{-1/2}$ 处，选取这样的观测时间便使校准一致可逆，同一实际路径对的原始读数间隔为 $h^2\asymp X^{-1}$ 阶。

### 短圆弧图的联合细化

局部谱极限也适用于带守卫圆弧步行的有限采样，并有一个定量的充分细化条件。设 $\delta$ 为短圆弧步长。把完备圆弧体分成直径至多 $\epsilon$ 的正体积单元，在每个单元取正则代表 $x_i$，记体积权为 $\mu_i$。使用实际对称权 $W_\delta(x_i,x_j)$ 与互逆边输运 $U_{x_i x_j}$，并保留恒等自环。定义
$$
 d_i=\sum_j\mu_jW_\delta(x_i,x_j),\qquad
 A_{\delta,\epsilon} f(x_i)=d_i^{-1}\sum_j\mu_jW_\delta(x_i,x_j)U_{x_i x_j}f(x_j),
 \qquad L_{\delta,\epsilon}=14\delta^{-2}(I-A_{\delta,\epsilon}).
$$
平稳内积可用权 $\mu_i d_i/(c_\mu\delta^5)$，其中 $c_\mu$ 是所选体积测度的局部行和首项常数。对称权与逆边输运使 $A_{\delta,\epsilon}$ 自伴且收缩，$L_{\delta,\epsilon}$ 非负。设
$$
 \frac{\delta}{h}\to0,\qquad \frac{\epsilon h}{\delta^2}\to0.
$$
于是 $\epsilon/\delta\to0$ 且 $\epsilon/h\to0$。对紧支撑缩放输入作用的非零行，在充分小的 $h$ 下都位于紧正则图内。此处 Gauss 守卫不活跃。由法坐标体积展开与球帽权的 $O(\delta)$ Lipschitz 界，局部行和为 $c_\mu\delta^5(1+O(\delta^2+\epsilon/\delta))$。

对局部预解证明中的欧氏紧支撑光滑函数 $u$，令 $f_h=U_hu$，并在各代表点取值。局部支撑上其 $j$ 阶坐标导数的上确界为 $O_u(h^{-3/2-j})$。在精确积分步行中，法坐标下的行 Taylor 展开具有协方差 $\delta^2 I/7$。奇的线性项在主阶平均为零。输运与光滑坐标变化在除以 $\delta^2$ 后只贡献一阶、零阶项。除法前的三阶余项逐点为 $O_u(\delta^3h^{-9/2})$。乘上 $h^2$ 后，利用 $O(h^3)$ 的支撑体积和光滑主部系数，得积分生成元在代表点处与 $U_h(-\Delta_{\mathbb R^3})u$ 的离散范数差为 $O_u(h+\delta/h)$。

采样误差由 $I-A$ 的分子直接比较。其被积函数为
$$
 W_\delta(x_i,y)\,[f_h(x_i)-U_{x_i y}f_h(y)].
$$
在球帽及相交单元内，方括号是 $O_u(\delta h^{-5/2})$，而权的上确界和 Lipschitz 常数分别为 $O(\delta^2)$ 与 $O(\delta)$，故乘积的 Lipschitz 常数为 $O_u(\delta^2h^{-5/2})$。由于 $\epsilon=o(\delta)$，相交单元总体积为 $O(\delta^3)$。分子误差为 $O_u(\epsilon\delta^5h^{-5/2})$。相对行归一化误差是 $O(\epsilon/\delta)$，乘以至多 $O_u(\delta h^{-5/2})$ 的行差。因此 $I-A$ 的归一化逐点误差为 $O_u(\epsilon h^{-5/2})$。局部行质量是 $O(h^3)$，离散范数多出因子 $O(h^{3/2})$。再作生成元缩放得到 $O_u(\epsilon h/\delta^2)$。

因此采样后的局部预解比较，对每个紧支撑试验函数的误差为 $O_u(h+\delta/h+\epsilon h/\delta^2)$。由行和极限及 $\epsilon/h\to0$，这些函数的离散内积趋于欧氏内积。用预解算子收缩性、$H^2$ 中的紧支撑逼近和标量预解函数的一致逼近，得到同一局部谱极限。归一化采样后的截断函数即可得到有限维末端纤维的等距注入。算术乘子的收敛在整个谱半轴上一致，所以前述两个尺度都适用这些图生成元。局部校准的精确首项与网格尺度的正校准因而在该联合细化下都成立。

### 低于算术网格尺度时缩短读出时间

设 $h\sqrt X\to0$。保持同一条路径比较，选取总观测时间 $t=c\sqrt X\,h^2$，其中 $c>0$ 固定。使用分解 $B_X(\lambda)=m+d_X\lambda/\sqrt X+R_X(\lambda)$。由网格正权平均及热漂移的 θ 矩，有 $d_X\to d=(\zeta'/\zeta)(1/2)\xi(1/2)/(2\sqrt\pi\,\xi(1))>0$。利用 $1-e^{-n\lambda/N}\le1$ 与网格因子 $\sqrt N$ 的 θ 矩，得素数项在全部 $\lambda$ 上满足 $0\le R_X(\lambda)\le C\sqrt X$。令 $q=h^2\lambda$，则
$$
 tB_X(\lambda)=cd_Xq+O(Xh^2)+mt,\qquad
 tB_{2X}(\lambda)=cd_{2X}q/\sqrt2+O(Xh^2)+mt .
$$
该界对全部 $\lambda\ge0$ 成立。由于 $Xh^2\to0$、$t\to0$，传递乘子在 $q$ 的紧区间上一致收敛。正漂移用关于 $q$ 衰减的固定指数控制尾部，所以收敛在整个谱半轴上一致。局部预解证明给出
$$
 A_{X,h}\longrightarrow
 \left(\int_{\mathbb R^3}
   \big[e^{-cd|\xi|^2/\sqrt2}-e^{-cd|\xi|^2}\big]
   |\widehat\phi(\xi)|^2\,d\xi\right)I .
$$
对每个非零单位截断函数，系数为正。相同结论适用于联合细化的有限采样图。在此观测窗口内，原始读数间隔仍为 $h^2$ 阶，校准一致可逆。

### 次网格区的固定比例观测时间 {#ou-actual-theta-clock-fixed-submesh}

设 $r=h\sqrt X\to0$，保持 $t=ch$，其中 $c>0$ 固定。在实际一次和两次正交路径共用的终点标架中，使用相同的正则坐标注入 $J_h$。设 $\phi$ 是正交归一坐标中实值、单位 $L^2$ 范数的制备函数。对连续联络 Friedrichs 算子 $L$，压缩后的两尺度传递满足
$$
 r^{-3/2}A_{X,h}\longrightarrow C_{\phi,c}I,\qquad
 C_{\phi,c}=\left|\int_{\mathbb R^3}\phi(z)\,dz\right|^2
 (4\pi cd)^{-3/2}(2^{3/4}-1).
$$
这里 $d>0$ 是较短观测窗中热漂移的极限。非负且非零的制备函数使 $C_{\phi,c}>0$。在这一制备下，
$$
 \frac{\|A_{X,h}(R_1-R_2)\|}{r^{3/2}\|R_1-R_2\|}\longrightarrow C_{\phi,c}.
$$
实际旋转差为 $h^2$ 阶，故原始读数差为 $h^2r^{3/2}$ 阶。制备函数的积分为零时，该阶系数为零。[实际闭合标架的区分](appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-paired-theta-frame-orbits)

沿用较短时间的分解 $B_Y(\lambda)=m+d_Y\lambda/\sqrt Y+R_Y(\lambda)$，其中 $d_Y\to d$，且 $0\le R_Y(\lambda)\le C\sqrt Y$。对 $Y=X,2X$ 设 $s_Y=td_Y/\sqrt Y$。由 $1-e^{-tR_Y(\lambda)}\le tR_Y(\lambda)$ 和标量函数演算，
$$
 0\preceq e^{-s_Y L}-e^{tm}e^{-t B_Y(L)}
 \preceq C' r\,e^{-s_Y L}.
$$
因此压缩后的替换误差由压缩后热传递的范数乘以 $C'r$ 控制。

将终点附近一块固定正则邻域内的度量和联络延拓到光滑紧流形。制备函数的支集与共同邻域的边缘保持固定正距离。由波动方程的局部唯一性和有限传播速度，两边的余弦波算子在制备函数上的矩阵元在 $|u|<D$ 时相同，其中 $D>0$ 固定。用高斯权对余弦波算子积分得到 $e^{-sL}$。余弦波算子范数至多为一，故两个压缩热传递的差为 $O(e^{-D^2/(Cs)})$。两个尺度均满足 $s=s_Y\asymp h^2/r=r/X$，所以该误差为 $o(r^{3/2})$。

紧流形上的短时热核展开在两个制备支集上成立，余项一致。在正交标架中，首项为 $(4\pi s)^{-3/2}(I+o(1))$。这是因为两点距离平方除以 $s$ 为 $O(h^2/s)=O(r)$，且平行输运趋于恒等。热核按黎曼体积积分。若 Hilbert 空间使用乘了常数的体积，热核乘该常数的倒数，归一化注入乘该常数平方根的倒数。用两个归一化坐标制备函数积分，得
$$
 J_h^*e^{-s_Y L}J_h
 =h^3(4\pi s_Y)^{-3/2}
 \left(\left|\int_{\mathbb R^3}\phi(z)\,dz\right|^2 I+o(1)\right).
$$
将一致的热核余项与两个制备函数的绝对值相乘后积分，即得误差界。特别地，各压缩热传递的范数为 $O(r^{3/2})$。于是函数演算给出的素数幂余项为 $O(r^{5/2})$。共同的质量因子是 $e^{-tm}=1+o(1)$。最后代入 $s_X=cd_Xh^2/r$ 与 $s_{2X}=cd_{2X}h^2/(\sqrt2 r)$，两项相减便得到所述首项系数。

#### 采样短弧图上的相对精度 {#ou-actual-theta-clock-fixed-submesh-graph}

在紧正则坐标邻域内，径向弧帽使同一有限图权重、联络输运和平稳内积具有二阶一致性。若
$$
 \left(\frac{\delta}{h}\right)^2+\frac{\epsilon h}{\delta^2}=o(r^{3/2}),
$$
则归一化采样制备下具有相同的固定时间首项系数。先比较 $s_Y\asymp h^2/r$ 时的两次短时热演化，再恢复算术乘子。

设 $\widetilde L$ 是连续模型中使用的光滑紧延拓。对单位纤维向量 $v$，写 $f=J_hv$，$u_s=\chi e^{-s\widetilde L}f$，其中截断函数 $\chi$ 在终点附近为一，且支集包含在共同坐标邻域内。用 $S$ 表示在各代表点取值。$\delta$ 和 $\epsilon$ 足够小时，对 $Su_s$ 有非零作用的行都严格位于正则坐标邻域内。沿用同一张图的 Taylor 展开与采样单元估计，逐行得到
$$
 \big|[L_{\delta,\epsilon}Su_s-S(Lu_s)]_i\big|
 \le C\delta^2\|u_s\|_{C^4(B(x_i,C\delta))}
       +C\frac{\epsilon}{\delta^2}\|u_s\|_{C^1(B(x_i,C\delta))}.
$$
对第一项，沿一段物理短测地线取平行标架。已知的一阶联络项给出该标架中的边输运 $U(a,a+z)=I+C(a)z^2+O(z^3)$。正交性给出 $C(a)^*=-C(a)$。反向边取伴随后，二次项系数为 $C(a)^*$。从 $a+z$ 直接展开同一条反向边，二次项系数为 $C(a+z)=C(a)+O(z)$。令 $z	o0$ 得 $C(a)=0$。所以实际边输运与测地平行输运吻合至二阶。在行中心的法坐标写 $y=\exp_x(v)$。此处短弧均通过高斯护栏，弧帽权重在 $v$ 中恰为径向。在同步标架中将 $f(x)-U_{xy}f(y)$ 展开到三阶。由输运的二阶吻合，二次项为 $-\nabla^2_{v,v}f(x)/2$。体积密度的展开为 $1+J_2(v)+O(|v|^3)$，其中 $J_2$ 为二次齐次项。一阶、三阶以及一阶项与 $J_2$ 的乘积都是奇函数，在径向弧帽上积分为零。由协方差 $\delta^2I/7$ 和行质量的相对 $O(\delta^2)$ 体积修正，归一化二次积分是 $-\delta^2\sum_i\nabla^2_{e_i,e_i}f(x)/14$，余项为 $O(\delta^4\|f\|_{C^4})$。生成元缩放后得到所述二阶行误差。[实际短弧输运](appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-positive-connection-transfer)

对采样单元内的估计，输运差由 $C\delta\|u_s\|_{C^1}$ 控制，其导数由 $C\|u_s\|_{C^1}$ 控制。结合弧帽权重界，在行归一化与生成元缩放后即得第二项。截断方程还产生 $S[L,\chi]e^{-s\widetilde L}f$。截断函数导数的支集与制备支集保持固定正距离，故这一项的采样范数为 $O(e^{-c_0/s})$。

对 $0\le s\le\max_Y s_Y$ 设 $a_s=h+\sqrt s$。对每个 $0\le j\le4$，在坐标邻域内有
$$
 |\nabla^j u_s(x)|\le C_j h^{3/2}a_s^{-3-j}
      e^{-c_1{\rm dist}(x,p)^2/a_s^2},
$$
其中 $p$ 表示共同终点。$s\ge h^2$ 时，对 $L^1$ 范数为 $O(h^{3/2})$ 的输入用光滑热核的导数高斯界。$s<h^2$ 时，在距制备中心 $2h$ 内，由光滑系数热方程的短时 $C^j$ 估计得一致界 $O(h^{-3/2-j})$。在距中心超过 $2h$ 处，到制备支集的距离与到中心的距离同阶。从导数高斯界中取部分指数衰减吸收 $(h/\sqrt s)^{3+j}$，即得同一估计。固定截断函数的导数也满足此估计。

由 $\delta=o(h)$ 及 $\epsilon=o(\delta)$，逐行取邻域内的上确界只需调整常数与高斯指数。在正则坐标邻域内，平稳行权重至多是单元体积的常数倍。将高斯界从代表点延至其单元内各点再积分，各阶导数界的采样范数至多为 $C_j h^{3/2}a_s^{-3/2-j}$。对 $j=1,4$，
$$
 \int_0^{s_Y} h^{3/2}(h+\sqrt s)^{-3/2-j}\,ds
 \ \ll\ h^{2-j}.
$$
代换 $s=h^2u^2$ 后，$u(1+u)^{-3/2-j}$ 可积。由于 $a_s$ 小，各行范数内的低阶项也由其最高阶的界控制。对收缩的采样热演化用 Duhamel 公式，得到
$$
 \big\|e^{-s_Y L_{\delta,\epsilon}}Sf-Su_{s_Y}\big\|_{\delta,\epsilon}
 \ll \left(\frac{\delta}{h}\right)^2+\frac{\epsilon h}{\delta^2}
      + e^{-c_2/s_Y}=o(r^{3/2}).
$$

对制备函数的平方使用行权重与单元求积估计，采样归一化因子与一相差 $O(\delta^2+\epsilon/\delta+\epsilon/h)$。在 $s_Y$ 时刻，热核导数界在制备支集上给出 $u_{s_Y}$ 的上确界 $O(h^{-3/2}r^{3/2})$ 和一阶导数界 $O(h^{-5/2}r^{3/2})$。它与输入制备函数的乘积的上确界为 $O(h^{-3}r^{3/2})$，一阶导数为 $O(h^{-4}r^{3/2})$，支集体积为 $O(h^3)$。因此内积的行权重与单元求积误差是 $O(r^{3/2}(\delta^2+\epsilon/\delta+\epsilon/h))$。这为 $o(r^{3/2})$，采样归一化对终点矩阵的修正也是此量级。截断函数在制备支集上为一，故所比较的矩阵就是紧延拓的热矩阵。于是两项采样热传递均有与连续模型相同的首项。非负图算子同样满足热传递与算术传递之间的算子序界，压缩误差为 $O(r^{5/2})$。两尺度相减得到相同的 $C_{\phi,c}$ 与同阶的原始路径区分。

若单元直径上界 $\epsilon$ 已给定，取 $\delta=(\epsilon h^3)^{1/4}$ 平衡两个细化项。作此选择时，$\epsilon/h=o(r^3)$ 即为充分条件。

若正则坐标邻域内的单元在坐标下为凸集，可将代表点取为按物理体积加权的坐标质心。这类单元需覆盖截断函数的支集，并在正则区域内留出固定余量。各单元关于代表点的一阶坐标矩为零，因此同一弧帽权重和边输运具有更小的单元误差。

对完全位于弧帽内的单元，由质心公式，分子误差至多为单元体积乘以 $C\epsilon^2(\delta\|f\|_{C^1}+\delta^2\|f\|_{C^2})$，其中导数范数均在对应行的局部邻域上取值。弧帽权重为 $O(\delta^2)$，一阶导数为 $O(\delta)$，二阶导数为 $O(1)$。输运差为 $O(\delta\|f\|_{C^1})$，一阶导数为 $O(\|f\|_{C^1})$，二阶导数为 $O(\|f\|_{C^2})$。这些界在同一固定光滑坐标邻域内成立。横跨弧帽边界的单元位于体积为 $O(\delta^2\epsilon)$ 的带中。由权重连续及其与输运差乘积的 Lipschitz 界 $O(\delta^2\|f\|_{C^1})$，此带的总误差为 $O(\epsilon^2\delta^4\|f\|_{C^1})$。这仍受前式乘以内部体积界 $O(\delta^3)$ 控制。对分母的弧帽权重单独应用同样方法，误差为 $O(\epsilon^2\delta^3)$。它的相对误差为 $O(\epsilon^2/\delta^2)$，再乘以行缺损 $O(\delta\|f\|_{C^1})$。

行缩放后，单元误差至多为
$$
 C\frac{\epsilon^2}{\delta^3}\|f\|_{C^1}
 + C\frac{\epsilon^2}{\delta^2}\|f\|_{C^2}.
$$
对 $j=1,2$ 使用采样热核导数界，两项的时间积分分别为 $O(\epsilon^2h/\delta^3)$ 和 $O(\epsilon^2/\delta^2)$。由 $\delta=o(h)$，后一项更小。前述终点配对误差仍适用。因此在
$$
 \left(\frac{\delta}{h}\right)^2+\frac{\epsilon^2h}{\delta^3}=o(r^{3/2})
$$
下保留同一固定时间读数系数。取 $\delta/h\asymp(\epsilon/h)^{2/5}$ 时，这类单元只需满足 $\epsilon/h=o(r^{15/8})$。

## 在带符号零点上使用同一素数窗口校准 {#ou-actual-full-prime-signed-zero-transport}

令 $x_0=\log 2$、$d=\log(3/2)$，取 $0<b\le d/4$。记 $G_v$ 为方差 $v$ 的归一化高斯，$P_v$ 为完整的双侧素数幂窗口，$R_v=-2\sum_{\gamma>0}m_\gamma e^{-v\gamma^2/2}\cos(\gamma\,\cdot)$ 为带符号零点残差。冻结的 RH 定理给出实的零点纵坐标。定义中心差与峰高
$$
 D_b f=f(x_0)-\tfrac12[f(x_0+b)+f(x_0-b)],\qquad
 A_v=\frac{\log 2}{\sqrt{4\pi v}},\qquad g=1-e^{-b^2/(2v)}.
$$
在此 $b$ 范围内，当 $v\downarrow0$ 时一致有
$$
 \frac{D_b P_v}{A_vg}=1+O(e^{-c/v}),\qquad
 \frac{D_b R_v}{A_vg}=1+O\big(\sqrt v\,(v+b^2)\big)+O(e^{-c/v}).
$$
两式使用同一素数中心。[完整素数窗口与带符号残差](ch03-s04-s04-prime-frequency-clock-filters.md)

$x_0$ 处正原子恰贡献 $A_vg$。其他各素数幂原子与镜像距离中心差区间至少 $3d/4$。它们的二阶导数之和在该区间由 $O(v^{-M}e^{-c_1/v})$ 控制，其中 $M$ 固定。双侧测度在 $[-s,s]$ 内的质量为 $O((1+s)e^{s/2})$，这是将 $\Lambda(n)$ 界为 $\log n$ 再对 $n^{-1/2}$ 求和得到的。高斯的导数是多项式乘高斯，按对数地址的单位区间求和即得尾界。中心差至多消耗 $b^2/2$ 乘二阶导数上确界。由 $1-e^{-u}\asymp\min(u,1)$ 知 $b^2/g\le C(v+b^2)$。

在显式公式中写 $B_v=P_v-R_v$。极点项 $2e^{v/8}\cosh(t/2)$ 在峰附近具有一致有界的二阶导数。对 gamma 项用角频率约定及 digamma 差式
$$
 \operatorname{Re}\psi(1/4+iu/2)-\psi(1/4)
 =2\int_0^\infty \frac{e^{-s/2}}{1-e^{-2s}}\,[1-\cos(us)]\,ds .
$$
其高斯平滑后的 Fourier 逆变换是 $G_v(t)$ 的常数倍，加上 $2G_v(t)-G_v(t-s)-G_v(t+s)$ 的加权积分。为界定峰附近的前两阶导数，在小于该区间到零距离一半的固定位置光滑截断权重。小 $s$ 部分由 $s^2$ 乘远离零处的高斯导数控制，与 $G_v$ 项一同一致有界。大 $s$ 部分权重光滑可积且导数有界，可将平移高斯上的导数移到该权重上。因此背景二阶导数一致有界，从而 $|D_b B_v|\ll b^2$，归一化后即得转移误差。[角频率显式公式约定](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate)

有限高度的实际零点仍可完成校准。固定 $\varepsilon>0$，对充分小的 $v$ 取
$$
 H(v)=v^{-1/2}\sqrt{2(1+\varepsilon)\log\log(1/v)}.
$$
记 $R_{v,H}$ 为包括重数、截到 $H$ 的正纵坐标之和，则 $D_b R_{v,H}/(A_vg)\to1$ 对 $0<b\le d/4$ 一致成立。由 $|1-\cos(b\gamma)|\le C\min(1,b^2/v)(1+v\gamma^2)$，且第一个因子与 $g$ 同阶，对任意固定 $0<\theta<1$，单位区间零点计数使相对尾误差至多为
$$
 C_\theta\sqrt v\,e^{-(1-\theta)vH^2/2}
     \sum_{\gamma>0}m_\gamma(1+v\gamma^2)e^{-\theta v\gamma^2/2}
 \ \ll_\theta\ \log(2+1/v)e^{-(1-\theta)vH^2/2}.
$$
按单位区间的 $O(\log(2+t))$ 计数求和，再用 $\sqrt v$ 缩放变量即得。取满足 $(1-\theta)(1+\varepsilon)>1$ 的 $\theta$ 即可。

实际配准的一次与两次直角接点路径共用时长 $T_h$ 和闭合弦。此处记 $R_i$ 为第 $i$ 条路径的切向旋转。制备单位输入轴 $u$，沿单位轴 $a$ 分析末端旋量。二值测量的正结果概率为 $(1+a^\mathsf{T}R_i u)/2$。按到达后的结果选择探针延迟。正结果加延迟 $b$，负结果等概率加延迟 $0$ 或 $2b$。将观察中心设为 $T_h+b+x_0$。两种结果的平均附加延迟均为 $b$，且所有延迟非负。将轴 $a$ 的期望减去轴 $-a$ 的期望。对 $P_v,R_v,R_{v,H}$ 中的每个核，结果恰为 $(D_b f)a^\mathsf{T}R_i u$。这里的读数来自配准旋量测量及随后指定的延迟探针。[配准实际路径与闭合标架比较](appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-paired-theta-frame-orbits)

这些带符号对比的矩阵是 $R_i$ 乘以共同标量，恒等制备可校准该标量。对实际小尺度等钟路径对，有 $\|R_1-R_2\|\asymp h^2$。所以三种矩阵的原始路径读数差都为 $A_vg h^2$ 阶。在 $v\asymp h^2$ 且 $b\asymp h$ 时，该差为 $h$ 阶。在恒等校准前，完整素数增益和完整零点增益在该尺度的相对差为 $O(h^3)$。指定的有限零点截断再引入相对 $o(1)$ 的误差。

### 用正延迟律提高校准阶数

固定整数 $m\ge1$。令 $L_b=I-(T_b+T_{-b})/2$，其中 $T_a f(x)=f(x+a)$，并取 $(L_b^m f)(x_0)$ 为带符号校准。设 $0<mb\le d/4$。素数 $2$ 的正原子贡献 $A_vg_m$，其中
$$
 g_m=\mathbb E\!\left[(1-\cos((b/\sqrt v)Z))^m\right],
 \qquad Z\sim N(0,1).
$$
这由高斯的 Fourier 变换得出。Jensen 不等式给出 $g_m\ge(1-e^{-b^2/(2v)})^m$。上界使用 $1-\cos x\le\min(2,x^2/2)$ 及有限的高斯矩 $\mathbb E Z^{2m}$。因此 $g_m\asymp_m\min(1,(b^2/v)^m)$。

每个 $L_b$ 都是中心二阶差分的负半倍。迭代中心差分的积分式，其 $m$ 次幂由 $2^{-m}b^{2m}$ 乘扩展区间内 $2m$ 阶导数上确界控制。前述 gamma 分解给出这一阶的一致导数界，因为小 $s$ 部分取得 $s^2$ 及远离零处的高斯导数。峰外高斯仍给出指数小的界。故
$$
 \frac{(L_b^mP_v)(x_0)}{A_vg_m}=1+O_m(e^{-c_m/v}),\qquad
 \frac{(L_b^mR_v)(x_0)}{A_vg_m}
 =1+O_m\big(\sqrt v\,(v+b^2)^m\big)+O_m(e^{-c_m/v}).
$$
在零点和内，$L_b^m$ 将每项余弦乘以 $(1-\cos(b\gamma))^m$。在前面的截断证明中将 $1+v\gamma^2$ 换成 $(1+v\gamma^2)^m$。尾界中保留固定高斯因子后，加权零点计数仍为 $O_m(v^{-1/2}\log(2+1/v))$。故同一 $H(v)$ 足够。在匹配尺度 $b\asymp\sqrt v$，完整零点增益与 $A_vg_m$ 的相对差为 $O_m(v^{m+1/2})$。在此尺度，余弦乘子至多为 $2^m$，且 $g_m$ 有正常数下界。当 $vH^2\ge1$ 且 $vH\le1$ 时，单位区间零点计数给出更精细的相对尾界
$$
 O_m\!\left(\frac{\log(2+H)}{\sqrt v\,H}e^{-vH^2/2}\right).
$$
将零点按从 $H+j$ 开始的单位区间分组，其中 $j\ge0$。提取 $e^{-vH^2/2}$ 后，余下高斯权至多为 $e^{-vHj}$，且 $\log(2+H+j)\le\log(2+H)+j/(2+H)$。两个几何级数合计为 $O(\log(2+H)/(vH))$，最后乘以 $\sqrt v$。记 $\ell=\log(1/v)$。取 $H=v^{-1/2}\sqrt{2\log\ell}$，相对误差为 $o(1)$。若直接用孤立峰校准并要求每条路径的相对误差为 $o(v)$，固定 $\varepsilon>0$，取 $H=v^{-1/2}\sqrt{2\ell+(1+\varepsilon)\log\ell}$。此时截断的相对误差为 $O_m(v\ell^{-\varepsilon/2})$，完整零点增益的相对差也为 $o(v)$。

延迟仍可由非负概率律采样。令 $J$ 服从参数 $(2m,1/2)$ 的二项分布。分析器结果为正时，按 $J-m$ 为偶数的条件律采样。结果为负时，按 $J-m$ 为奇数的条件律采样。附加延迟为 $Jb$，观察中心取 $T_h+mb+x_0$。反射 $J\mapsto2m-J$ 保持两个条件律，因此两者的均值均为 $mb$。$L_b^m$ 在位移 $kb$ 的系数为 $(-1)^k2^{-m}\binom{2m}{m+k}$。两个奇偶集合各占一半的二项质量，所以相减两个相反分析轴的读数，得到
$$
 2^{1-m}(L_b^m f)(x_0)\,a^\mathsf{T}R_i u .
$$
固定 $m$，取 $b\asymp h$ 与 $v\asymp h^2$，带符号路径差在原始单位中仍为 $h$ 阶。完整零点与完整素数增益相对于素数峰的偏差，提高到 $O_m(h^{2m+1})$。各项权重均由所示正条件延迟律实现。

### 素数二峰处的带符号高度截断 {#ou-actual-signed-zero-landau-cutoff}

在匹配尺度 $b=\beta\sqrt v$，令 $\beta$ 属于 $(0,\infty)$ 中一个固定紧区间，且 $m$ 固定。设 $R=H\sqrt v$，记
$$
 G_m(R,\beta)=\mathbb E\!\left[(1-\cos(\beta Z))^m{\bf1}_{\{|Z|\le R\}}\right],
 \qquad Z\sim N(0,1).
$$
按重数计入上端点的有限高度带符号零点校准满足
$$
 \frac{(L_b^m R_{v,H})(\log 2)}{A_v}
 =G_m(R,\beta)+O_m\!\big(\sqrt v\log(2+1/v)\big),
$$
对 $H\ge0$ 一致。以下常数允许依赖 $\beta$ 的紧区间。特别地，若 $H\sqrt v$ 趋于任意正的有限值，校准相对于 $A_v$ 保持正常数下界。以相同有限高度的恒等制备校准，原两条路径在 $v\asymp h^2$ 下的未归一化带符号读数差仍为 $h$ 阶。

利用[经典黎曼猜想的冻结定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)给出的临界线定位，对固定频率 $\log 2$ 使用 Landau 公式，得到
$$
 S(t)=\sum_{0<\gamma\le t}m_\gamma\cos(\gamma\log 2)
     =-a t+E(t),
 \qquad a=\frac{\log 2}{2\pi\sqrt2},\qquad E(t)=O(\log(2+t)).
$$
[Landau 固定频率公式，式（1）](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf#page=1) · [冻结的临界线定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

令 $W(t)=e^{-vt^2/2}(1-\cos(bt))^m$。有限零点增益为 $-2\int_{(0,H]} W\,dS$。分部求和后主项为 $2a\int_0^H W(t)\,dt$，误差至多为
$$
 2|E(H)W(H)|+2\int_0^H |E(t)W'(t)|\,dt .
$$
换元 $u=t\sqrt v$ 并除以 $A_v$，主项在正半轴上的系数为 $\sqrt{2/\pi}$。缩放权重由 $C_m e^{-u^2/2}$ 控制，其导数由 $C_m(1+u)e^{-u^2/2}$ 控制。积分和端点两项给出上述一致误差。

若 $H\to\infty$ 且 $R\to0$，同一区间给出更精细的相对估计
$$
 \frac{(L_b^m R_{v,H})(\log 2)}{A_v}
 =\frac{\sqrt{2/\pi}\,\beta^{2m}R^{2m+1}}{2^m(2m+1)}
 \left[1+O_m\!\left(R^2+\frac{\log(2+H)}{H}\right)\right].
$$
在 $[0,H]$ 上，权重为 $2^{-m}(bt)^{2m}(1+O_m(R^2))$，导数的绝对值至多为 $C_m b^{2m}(t^{2m-1}+vt^{2m+1})$。故 Landau 余项的相对误差为 $O_m(\log(2+H)/H)$。有限校准仍为正，匹配几何下的原始路径差为 $hR^{2m+1}$ 阶。

对 $R\ge1$，在 $(H,\infty)$ 上分部求和，得到完整零点与有限零点增益相对于峰值的差
$$
 \sqrt{\frac2\pi}\int_R^\infty e^{-u^2/2}(1-\cos(\beta u))^m\,du
  +O_m\!\left(\sqrt v\,\log(2+H)e^{-R^2/2}\right).
$$
当 $u\ge R$，Landau 余项中的对数可由 $\log(2+H)+(u^2-R^2)/(2R^2)$ 控制。在导数积分中代换 $(u^2-R^2)/2$ 即得该界。主项为 $O_m(e^{-R^2/2}/R)$。因此 $H\sqrt v\to\infty$ 足以让有限截断恢复完整增益，相对误差为 $o(1)$。记 $\ell=\log(1/v)$，固定 $\varepsilon>0$，取 $R^2=2\ell-(1-\varepsilon)\log\ell$ 即得相对 $o(v)$。完整素数幂增益与完整零点增益之差相对于 $A_v$ 已为 $o(v)$。

调节延时可进一步降低第二个截断高度。令 $\beta R\in2\pi\mathbb Z$，并使 $\beta$ 与任一给定正极限值仅相差 $O(R^{-1})$。在上端点之后，余弦权的 $m$ 次幂由 $C_m(u-R)^{2m}$ 控制，且 $e^{-u^2/2}\le e^{-R^2/2}e^{-R(u-R)}$。主项因此为 $O_m(e^{-R^2/2}R^{-(2m+1)})$。调节后的高度取
$$
 R^2=2\ell-(2m+1-\varepsilon)\log\ell
$$
即可在任意固定 $\varepsilon>0$ 下给出相对 $o(v)$。此范围内 Landau 余项为更小量。

延时保持在紧的匹配范围时，系数 $2m+1$ 在上述对数阶上是尖锐的。在 $[R,R+1/R]$ 上，高斯权仍至少为 $e^{-R^2/2}$ 的常数倍。相位区间长度与 $1/R$ 同阶，其中至少固定比例与 $2\pi\mathbb Z$ 的距离不小于 $1/R$ 的常数倍。因而主尾项一致地至少为 $e^{-R^2/2}R^{-(2m+1)}$ 阶。若 $R^2=2\ell-\alpha\log\ell+O(1)$，Landau 尾项误差小于该下界。当 $\alpha\ge2m+1$ 时，该高度上的有限增益无法以相对 $o(v)$ 逼近完整素数幂增益。

在过渡范围 $R^2=2\ell+O(\log\ell)$ 还可求尾项的最小首项系数。固定延时的极限 $\beta_*>0$，令 $d_R\in[-\pi,\pi]$ 为 $\beta R$ 模 $2\pi$ 的主相位，并设 $c_R=-Rd_R/\beta$。若 $c_R\to c$、$\beta\to\beta_*$，换元 $z=R(u-R)$ 后，上述主积分在乘 $\sqrt{2/\pi}$ 之前等价于
$$
 \frac{\beta_*^{2m}}{2^m}e^{-R^2/2}R^{-(2m+1)}
 J_m(c),\qquad
 J_m(c)=\int_0^\infty (z-c)^{2m}e^{-z}\,dz.
$$
在 $c_R$ 有界时，由 $e^{-z}$ 乘 $z$ 的固定多项式控制被积函数并取极限。若 $|c_R|\to\infty$，该积分除以 $e^{-R^2/2}R^{-(2m+1)}$ 后趋于无穷。在 $0\le z\le1$ 上，距最近 $2\pi$ 整数倍的距离至少为 $|d_R|-\beta/R$，比相位尺度 $R^{-1}$ 大出趋于无穷的倍数。

严格凸的多项式 $J_m$ 有唯一极小点 $c_m>0$，满足 $\int_0^\infty (z-c_m)^{2m-1}e^{-z}\,dz=0$。分部积分给出 $J_m(c_m)=c_m^{2m}$。选 $\beta=2\pi k/(R+c_m/R)$，将 $k$ 舍入使 $\beta\to\beta_*$，即可达到这一系数。$m=1$ 时，最近的相位零点位于 $R+1/R$。该范围内 Landau 余项低于共同尾项尺度，故同一个最小系数适用于带符号有限高度的增益损失。

### 被截去的高斯零点和在哪里变号？ {#ou-gaussian-arithmetic-tail-nodes}

固定 $X>1$，保留截至正高度 $H\ge1$ 的零点，含端点。由[冻结的临界线结论](lean:D5/S3/Zeros/GRH.riemannHypothesis)，窗心为 $\log X+y/H$ 时，高斯残差中被截去的部分是
$$
D(y)=-2\operatorname{Re}\sum_{\gamma>H}m_\gamma e^{-(w\gamma)^2/2}e^{i\gamma(\log X+y/H)}.
$$
这里 $w$ 是高斯窗标准差，$m_\gamma$ 是解析重数。记 $L=wH\ge1$、$a_X=\Lambda(X)/(\pi\sqrt X)$、$\eta=wL\log(2+H)$，并把 $\Lambda$ 在素数幂以外延拓为零。

当 $X$ 是素数幂时，令 $L\to\infty$、$\eta\to0$。在端点避开 $\cos y$ 零点的任一固定扫描区间内，每个 $y_0=(k+1/2)\pi$ 附近恰有一个零点，且这些是区间内的全部零点。其位置满足
$$
y=y_0(1-L^{-2}+3L^{-4})+O(L^{-6}+\eta).
$$
第一个正零点到 $\log X$ 的距离渐近于 $\pi/(2H)$。当 $\eta=o(L^{-4})$ 时，两阶位移均可分辨。在素数幂以外的固定尺度上，有界扫描中的遗漏量及其对 $y$ 的一阶导数均为 $O(e^{-L^2/2}\log(2+H))$。

`ARGUED` 含端点的复 Landau 和至高度 $t$ 等于 $-a_Xt/2+E(t)$，其中 $E(t)=O_X(\log(2+t))$。令 $W(t)=e^{-(wt)^2/2+iyt/H}$，在 $(H,\infty)$ 作 Stieltjes 分部积分，得到下端点项 $-E(H)W(H)$ 与积分项 $-\int_H^\infty E(t)W'(t)\,dt$。对 $y$ 求一阶导数时把 $W$ 换成 $(it/H)W$。用 $z=t/H$ 和 $r=L^2(z^2-1)/2$ 换元，有 $z\le1+r$ 和 $\log(2+t)\le\log(2+H)+r$。在 $|y|\le Y$ 上提出 $e^{-L^2/2}$ 后，换元所得导数权重至多为 $(2+Y+r)e^{-r}$，因此两种余项均为 $O_{X,Y}(e^{-L^2/2}\log(2+H))$。[固定频率 Landau 余项，公式 (1)](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf#page=1)

主项积分改用 $u=wL(t-H)$，并记 $p=L^{-2}$。提出 $e^{-L^2/2+iy}/(wL)$ 后，被积函数为 $e^{-u}\exp[p(-u^2/2+iyu)]$。展开到 $p^2$，再用 $\int_0^\infty u^j e^{-u}\,du=j!$，得到
$$
e^{L^2/2}wL\,D(y)=a_X\operatorname{Re}\{e^{iy}[1+(iy-1)p+(3-3iy-y^2)p^2]\}+O_{X,Y}(p^3+\eta).
$$
指数的实部非正，故可用可积的多项式矩控制 $C^1$ 余项。除以 $a_X>0$ 后，曲线在 $C^1$ 中趋于 $\cos y$。各简单零点附近严格单调，余下区间内的极限曲线与零分离，所以零点数确定。代入 $y_0(1-p+3p^2)$ 后，$p$ 和 $p^2$ 阶项相消，剩余位移由导数下界控制。把已平滑的残差乘以 $e^{-(\log X+y/H)/2}$ 保留其零点。

若扫描范围扩到 $|y|\le BL^2$，其中 $B$ 固定，则把 $\beta=py$ 保留在相位中，置 $z=1-i\beta$。归一化尾项为
$$
a_X\operatorname{Re}\{e^{iy}(z^{-1}-p z^{-3}+3p^2 z^{-5})\}+O_{X,B}(p^3+\eta),
$$
余项在 $C^1$ 中有界。Stieltjes 界中相位导数的因子为 $|y|/L^2\le B$。主积分中只展开 $e^{-pu^2/2}$，再由 $u^j e^{-zu}$ 的积分得到 $j!z^{-j-1}$。主项振幅为 $a_X/\sqrt{1+\beta^2}$，相位为 $y+\arctan\beta$。在素数幂处，这个振幅有正下界，相位严格递增。当 $L\to\infty$ 且 $\eta\to0$ 时，$C^1$ 误差保证远离扫描端点的每个半奇数倍 $\pi$ 相位附近恰有一个零点。当 $\beta$ 趋于固定非零值时，相位偏移也趋于非零值。

若仪器能在对数窗心及相对它的 $\pm\pi/H$ 两处读数，可给中心权重 $1/2$、两侧各 $1/4$。把[三次定时读数的权重](ch03-s02-real-part-weights-and-phase-cancellation.md#sec-ou-timed-readings-and-triangular-sweep)用在这个尺度上，使二重零点落在截断高度。令 $z=\gamma/H$，等效的谱因子是 $f(z)=(1+\cos(\pi z))/2$。在以失谐量计的 $[-\pi,\pi]$ 上，这是唯一能在 $z=1$ 给出二重零点的对称概率律。任一概率律 $\mu$ 的余弦变换在 $1$ 处的导数为 $-\int s\sin s\,d\mu(s)$。导数为零把支集限制在 $0,\pm\pi$，变换值为零再确定权重。因此半宽 $\pi$ 已是最小值。

同一积分给出滤波后的归一化尾项 $a_X(\pi^2/2)p^2\cos y+O_{X,Y}(p^3+\eta p^2)$，余项在 $C^1$ 中有界。Stieltjes 的端点项为零。积分中有 $0\le f(z)\le(\pi^2/4)p^2r^2$、$|f'(z)|\le(\pi^2/2)pr$ 和 $dz/dr=p/z$，所以 Landau 误差多一个 $p^2$ 因子。主项中 $f(1+pu)=(\pi^2/4)p^2u^2+O(p^4u^4)$，而二阶指数矩为 $2$。在残差单位下，此正权平均对一致读数误差的范数为一。若读数采用密度单位，先去掉三个对数窗心 $S_i$ 各自的因子 $e^{-S_i/2}$，平均后再乘回中心的因子。密度单位下的精确误差范数是 $(1+\cosh(\pi/(2H)))/2$。

若要求整个复特征函数有二重零点，最小跨度本身就迫使权重对称。把支集区间的中点移到原点，保留两个复零条件。在 $[-\pi,\pi]$ 上，实部导数仍把支集限制在 $0,\pm\pi$。虚部导数等于两端质量之差乘以 $-\pi$，所以两端质量相等。最小的对数尺度跨度是 $2\pi/H$，按时间顺序读数时，中间一次给出窗心。

#### 高重数消去时的高斯尾项 {#ou-gaussian-binomial-cutoff-tail}

[正权采样定理](appendix-a.md#sec-ou-appa-midpoint-cancellation)给出在截断频率 $H$ 处实现 $m\ge1$ 重零点所需的最小钟跨度。用对数钟偏移 $(j-m/2)\pi/H$ 和权重 $2^{-m}\binom mj$，其中 $0\le j\le m$。跨度为 $m\pi/H$，达到最小跨度的概率律在平移意义下唯一。令 $z=\gamma/H$，居中的频率因子是 $f_m(z)=\cos^m(\pi z/2)$。

对实际高斯算术尾项，可求出这种消去的首项系数。沿用上节记号，固定 $m,X,Y$ 时，$|y|\le Y$ 上归一化的滤波尾项为
$$
(-1)^m a_X m!(\pi/2)^m p^m\cos y
    +O_{m,X,Y}(p^{m+1}+\eta p^m),
$$
余项在 $C^1$ 中有界。在固定素数幂的中心读数 $y=0$ 处，令 $L\to\infty$ 且 $\eta\to0$，滤波后与原尾项的绝对值之比渐近于 $m!(\pi/2)^m L^{-2m}$。

`ARGUED` Landau 分部积分的端点项为零，积分多出 $p^m$ 因子。前述导数积分中有 $z-1\le pr$ 和 $dz/dr=p/z$。由 $|f_m(z)|\le(\pi/2)^m(pr)^m$、$|f_m'(z)|\le m(\pi/2)^m(pr)^{m-1}$ 提出 $p^m$ 后，只留下多项式乘 $e^{-r}$ 的可积项。在主积分中 $z=1+pu$，$f_m(1+pu)$ 的首项为 $(-\pi pu/2)^m$，余项是 $O_m(p^{m+2}u^{m+2})$。其余指数因子在 $C^1$ 中给出相对 $p$ 阶的矩误差，再由 $\int_0^\infty e^{-u}u^m\,du=m!$ 得到首项系数和余项。

正权平均在带符号残差单位下的误差范数恰为一。若读数采用密度单位，沿用三次读数滤波中的逐点去权和中心复权。由二项式公式，误差范数恰为 $\cosh^m(\pi/(4H))$。

### 在素数二峰内移动观测窗 {#ou-actual-signed-zero-moving-window}

将公共观测窗的中心从 $\log2$ 移到 $\log2+\alpha\sqrt v$，使用同一正延时制备。在 $b=\beta\sqrt v$ 下，以 $A_v$ 计的有限零点增益变为
$$
 \mathbb E\!\left[(1-\cos(\beta Z))^m\cos(\alpha Z)
                      {\bf1}_{\{|Z|\le R\}}\right]
       +O_m\!\big(\sqrt v\log(2+1/v)\big).
$$
在 $\alpha,\beta$ 的紧范围内，误差及其对 $\alpha$ 的一阶导数均满足此界，对 $H\ge0$ 一致。用 $\log2$ 处的复 Landau 和，将 $e^{i\alpha t\sqrt v}$ 乘入分部求和的权重。对 $\alpha$ 求导引入一个因子 $u=t\sqrt v$。新的缩放权重及其导数仍由高斯乘固定多项式控制。

完整素数幂与完整零点共有的极限增益是
$$
 F_m(\alpha,\beta)
 =\mathbb E[(1-\cos(\beta Z))^m\cos(\alpha Z)]
 =L_\beta^m e^{-\alpha^2/2}.
$$
对每个固定的 $\beta>0$，它恰有 $2m$ 个实零点，且均为单零点。将平移高斯的组合乘以 $e^{\alpha^2/2}$，可写成 $2m+1$ 个实指数互异且系数非零的指数函数之和。除以首个指数函数后求导，反复用 Rolle 定理，可得计重数的零点至多有 $2m$ 个。另一方面，平移组合在 Lebesgue 积分下自伴，其 $m$ 次幂消去所有次数小于 $2m$ 的多项式。故对 $j<2m$ 有 $\int_{\mathbb R}\alpha^jF_m(\alpha,\beta)\,d\alpha=0$。若变号点少于 $2m$，以这些点为根构造多项式并选择整体符号，它与 $F_m$ 乘积的积分非零，与上述矩条件矛盾。由对称性，中心两侧各有 $m$ 个零点。$m=1$ 时正零点为 $\beta^{-1}\operatorname{arcosh}(e^{\beta^2/2})$。

离峰高斯与显式公式光滑背景的估计也适用于对 $\alpha$ 的一阶导数。在紧区间内，完整素数幂增益对上述剖面的误差指数小，完整零点增益的误差为 $O_m(v^{m+1/2})$。在每个极限零点附近，两种实际增益均有一个相邻单零点，其移动量由各自误差控制。在避开零点的紧区间内，匹配几何下的原始带符号路径差仍为 $h$ 阶。观测窗通过零点时使用同一对已登记旋转。

上述相邻零点的差也有可计算的首项。令 $B_v=P_v-R_v$。在 $\log2$ 附近的固定区间内，由前述伽马项分解，$B_v$ 连同各固定阶导数收敛到
$$
 B_0(t)=2\cosh(t/2)-\frac{e^{-t/2}}{1-e^{-2t}}.
$$
平滑的伽马项中，靠近频率零点的部分、镜像高斯和以零为中心的高斯在该固定区间均指数小。余下积分是上述密度乘光滑截断后的高斯卷积。[显式公式的背景密度](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-background-kernel)

因此在 $\alpha$ 的紧区间上，归一化的素数幂增益减完整零点增益为 $K_m(\beta)v^{m+1/2}+o(v^{m+1/2})$，其中
$$
 K_m(\beta)=\frac{2\sqrt\pi}{\log 2}\left(-\frac{\beta^2}{2}\right)^m
                    B_0^{(2m)}(\log 2).
$$
迭代中心差分的积分式在收缩的延时支集上对该导数积分，给出这个极限。将密度展开为指数级数，得
$$
 B_0^{(2m)}(\log 2)
  =\frac{2^{-2m}}{\sqrt2}\left[3-\sum_{k\ge0}(4k+1)^{2m}4^{-k}\right]<0.
$$
当 $m\ge1$ 时，仅 $k=0,1$ 两项之和已大于 $3$。在极限单零点 $\alpha_*$ 附近，$\alpha_{\rm zero}-\alpha_{\rm prime}$ 因此等价于 $K_m(\beta)v^{m+1/2}/\partial_\alpha F_m(\alpha_*,\beta)$。在精确的素数幂零点处，完整零点增益的符号为 $(-1)^m$，归一化前为 $v^m$ 阶。当 $v\asymp h^2$ 时，公共登记标架中的原始路径差为 $h^{2m+2}$ 阶。

有限高度也可保住完整素数幂零点处的符号。当 $\alpha$ 有界时，Landau 权重中的移动相位在缩放变量中的导数有界，尾项余界与中心处相同。含 $\cos(\alpha u)$ 的主尾项由无相位的主尾项控制。令 $\beta R\in2\pi\mathbb Z$ 且 $\beta$ 趋于固定正值，固定 $\varepsilon>0$ 并取 $R^2=(2m+1)\ell-(2m+1-\varepsilon)\log\ell$。于是以 $A_v$ 为单位，截断在素数幂零点处带来的误差为 $o(v^{m+1/2})$。有限零点读数保留完整零点增益的符号 $(-1)^m$ 和 $h^{2m+2}$ 阶实际路径差。

固定 $0<R<\infty$ 时，有限截断的极限剖面随 $\alpha$ 有无穷多次变号。将其写为 $\sqrt{2/\pi}\int_0^R w(u)\cos(\alpha u)\,du$，其中 $w(u)=e^{-u^2/2}(1-\cos(\beta u))^m$。若 $\beta R\notin2\pi\mathbb Z$ 令 $j=0$，否则令 $j=2m$。此时 $w^{(j)}(R)>0$，且在 $j=2m$ 的情形，端点的低阶导数均为零。由 $w$ 在零点处为偶函数，反复分部积分，首项为 $\sqrt{2/\pi}(-1)^{j/2}w^{(j)}(R)\sin(\alpha R)/\alpha^{j+1}$，误差为 $O(\alpha^{-j-2})$。因此截断高度的硬边界改变了校准剖面的零点。

固定 $0<R<\infty$，两个延时足以在任意紧中心区间内始终保有共同可用的校准。先固定缩放延时 $\beta_1>0$。完整与截断极限增益作为 $\alpha$ 的整函数在 $\alpha=0$ 处均为正，故在紧区间内，两者的零点并集有限。对其中每个 $\alpha$，两种增益作为 $\beta$ 的函数均不恒为零。对完整剖面，在有限个平移高斯的组合中令 $\beta\to\infty$，只留下非零的中心项。对截断剖面，$(1-\cos z)^m$ 在每个偶数次数 $2k\ge2m$ 上的系数均非零。代入 $z=iy$ 后，$(\cosh y-1)^m$ 在所有偶数次数 $2k\ge2m$ 上的系数严格为正。若截断增益恒为零，则对所有 $k\ge m$ 都有 $\int_0^R u^{2k}e^{-u^2/2}\cos(\alpha u)\,du=0$。以 $u^{2m}e^{-u^2/2}$ 为密度，对 $u^2$ 用多项式逼近，即迫使 $\cos(\alpha u)$ 在 $(0,R)$ 上为零，矛盾。

第二个延时 $\beta_2$ 可任意接近 $\beta_1$，只需避开两种剖面在上述有限中心各自的离散异常集合。在每个中心，两个延时中至少有一个使两种极限增益均非零。对每个延时取两种增益绝对值的较小者，再在两个延时中取较大者。这个量在紧区间上有正的统一下界。由一致收敛，$v$ 充分小时，实际的完整素数幂、完整零点和有限零点读数也有共同可用的延时。两次恒等制备可共用中心和登记标架。
