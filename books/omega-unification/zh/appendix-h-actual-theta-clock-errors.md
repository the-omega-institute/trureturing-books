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
