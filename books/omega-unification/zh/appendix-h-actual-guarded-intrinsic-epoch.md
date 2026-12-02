# H.2.3 圆弧体内在度量上的正转移

## 穿过锥端的正短弧转移 {#ou-actual-guarded-intrinsic-epoch}

`ARGUED` 采用旋转圆弧体的实际诱导度量
$$
g=b^2\,d\lambda^2+R(\lambda)^2g_{S^2},
\qquad
b=\frac1{\sqrt2},\quad
R(\lambda)=b\cos\lambda-\frac12,\quad |\lambda|<\frac{\pi}{4}.
$$
在完备化中把两端各补成一点，以 $\mu$ 表示归一化黎曼体积。若 $r$ 是自端点向内的子午弧长，则 $R=r/\sqrt2-r^2/2+O(r^3)$。因此两端坐标图中的度量与体积都可与欧氏极坐标作一致比较，完备体上充分小的半径 $h$ 的球，其体积一致地与 $h^3$ 同阶。[实际诱导度量](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-induced-geodesic-matched-orthogonal-clocks)

固定 $1/\sqrt2<c<1$。对规则点定义一步的对称权重
$$
W_h(x,y)=(h^2-d_g(x,y)^2)_+\mathbf1_{\{N(x)\cdot N(y)>c\}},
\quad
d_h(x)=\int W_h(x,y)\,d\mu(y).
$$
这里 $N$ 是 Gauss 法向，两端点的体积为零。逐行归一化得到马尔可夫算子 $A_h$，再令 $P_h=A_h^2$。平稳律为 $d_h\,\mu/\int d_h\,d\mu$。由权重对称，$A_h$ 在该 Hilbert 空间中自伴，故 $\langle F,P_h F\rangle=\|A_hF\|^2\ge0$。反射切口可逆且两侧条件独立，因此每两个弧步记录一次时，位置柱集均有普通反射正性。

两弧步的法向夹角均小于 $\arccos c$，因此首尾法向夹角小于 $2\arccos c<\pi/2$。体积测度无原子，首尾完全相同的事件概率为零。对充分小的 $h$，每个选中的弧步均可沿规则部分的极小诱导测地线实现。在任一端附近，守卫使两条 $S^2$ 方向的夹角小于固定 $\psi_0<\pi/2$。若两点距端点的子午弧长为 $r,s>0$，任何通过端点的路线至少长 $r+s$。另一条路线先走到较小半径，再沿角向球面行进，长度至多 $|r-s|+R(\min(r,s))\psi_0<r+s$，因 $R(v)\le v/\sqrt2$。两端之间的距离也大于充分小的步长。

行和 $d_h(x)$ 一致地与 $h^5$ 同阶。上界来自体积估计。在端部坐标图中，若 $r\ge h/2$，取 $x$ 周围半径 $\varepsilon h$ 的度量球，其中 $\varepsilon>0$ 为充分小的常量。如此短的路径始终位于半径至少 $r-\varepsilon h$ 的区域，角变化不超过常数乘以 $\varepsilon h/r$。球内的 Gauss 守卫因而成立，$W_h$ 也有正的 $h^2$ 比例下界。若 $r<h/2$，取以起点角方向为中心、半径从 $h/8$ 到 $h/4$ 且角开度固定而充分小的环形扇区。其体积与 $h^3$ 同阶，守卫成立。借助完备空间中的过端点路线作距离上界，扇区到起点的距离至多 $3h/4$。紧的规则区直接使用 Gauss 映射的光滑性。各情形均给出行和下界。

在任意紧的规则片上，当 $h$ 充分小时，附加的 Gauss 守卫在权重支集上恒为一。在正规坐标里，径向权重为 $(h^2-|\xi|^2)_+$，归一化协方差的首项为 $h^2 I/7$，因为
$$
\frac{\int_0^1 t^4(1-t^2)\,dt}{3\int_0^1 t^2(1-t^2)\,dt}=\frac17.
$$
体积的零阶曲率项在逐行归一化时相消。对光滑试验函数作 Taylor 展开，在该紧片上有 $A_hF=F+(h^2/14)\Delta_gF+O(h^4)$，从而 $P_hF=F+(h^2/7)\Delta_gF+O(h^4)$。此扩散观测模型以 $h^2/7$ 作为每次双弧步观测的时间间隔。

## 带守卫短弧时刻的 Friedrichs 极限 {#ou-actual-guarded-friedrichs-limit}

`ARGUED` 沿用上文的对称守卫权重 $W_h$、单步转移 $A_h$ 和平方转移 $P_h$。令 $Z_h=\int d_h\,d\mu$、$\rho_h=d_h/Z_h$、$\tau_h=h^2/14$。体积与行和的界保证 $\rho_h$ 及其倒数一致有界。在每个规则点，由于 Gauss 守卫最终不截去该点的小球，正规坐标中的积分使 $d_h/h^5$ 趋向同一个正常数。控制收敛给出 $Z_h/h^5$ 的同一极限，因此 $\rho_h\to1$ 几乎处处成立。

用 $v=\sqrt{\rho_h}f$ 将平稳空间上的 $f$ 等距移到公共空间 $L^2(\mu)$。单步非负差分算子的二次型为
$$
\mathcal E_h(v)=
\frac{1}{2\tau_h Z_h}\iint W_h(x,y)|f(y)-f(x)|^2\,d\mu(y)d\mu(x).
$$
这些二次型收敛到 Friedrichs 能量 $\int|\nabla_g v|^2\,d\mu$。

先证下界。若 $v_h$ 弱收敛且能量有界，则 $f_h=v_h/\sqrt{\rho_h}$ 具有同一弱极限。只需用固定函数测试，并利用有界密度乘子的强收敛。在紧的规则坐标片内，以局部正交标架写 $y=\exp_x(h\xi)$。缩放后的二次型把差商平方按单位球上的归一化极限权重 $(1-|\xi|^2)_+$ 积分，正规坐标体积因子为 $1+O(h^2)$。对紧支集光滑测试 $\varphi(x,\xi)$，在差商首项中以 $x\mapsto\exp_x(h\sum_j\xi_j e_j(x))$ 换元。其一阶 Jacobian 公式给出沿向量场 $\sum_j\xi_j e_j(x)$ 的分布导数。再按各坐标 $\xi_j$ 测试，识别全部弱一阶导数。弱下半连续与规则坐标片的穷尽给出能量下界。归一化协方差为 $I/7$，而系数 $h^2/(2\tau_h)=7$，故极限能量的系数恰为一。

为构造恢复列，先取远离端点的紧支集光滑 $f$，令 $v_h=\sqrt{\rho_h}f$。Taylor 展开使其能量达到极限。此类函数在有限能量空间稠密。先截断函数值，再乘以距端点不超过 $\varepsilon$ 时为零而在 $2\varepsilon$ 处为一的截断。体积为 $O(\varepsilon^3)$，截断梯度平方为 $O(\varepsilon^{-2})$，故附加的梯度平方代价为 $O(\varepsilon)$。随后在规则部分光滑化，并以对角选取得到完整恢复列。下界与恢复列推出单步差分算子强预解式收敛到 $-\Delta_F$，例如可由预解式的二次型变分极小化得到。

实际反射重建使用 $P_h$ 的正谱部分，并取观测时长 $2\tau_h$。若单步差分谱值为 $s$，其重建能量为
$$
-\frac{\log((1-\tau_h s)^2)}{2\tau_h}.
$$
它在任意固定有界能区上一致收敛到 $s$。用连续谱截断与强预解式收敛处理每个固定向量的有界能量部分，再用收缩或酉算子范数界控制其余部分，后者按极限谱投影的尾质量可以任意减小。$P_h$ 的零模在反射 Hilbert 空间中被商掉。在公共空间比较酉群时，也可在其上取恒等算子，因为这些零模的差分能量为 $1/\tau_h$。因此欧氏幂与重建实时间群分别强收敛到 $\exp(t\Delta_F)$ 与 $\exp(it\Delta_F)$。

在任一端，径向体积在常数因子外为 $R^2\,dr$。在角次数 $\ell$ 内乘以 $R$，径向算子化为 $-\partial_r^2+R''/R+\ell(\ell+1)/R^2$，反平方项系数为 $2\ell(\ell+1)$。当 $\ell\ge1$ 时，端点为极限点。对于 $\ell=0$，两个零能径向解为常数及 $\int dr/R^2$。二者在原径向体积下都局部平方可积，但后一支的 Dirichlet 能量发散。Friedrichs 型在两端选出 $Rf\to0$ 的分支。双短弧时刻由二次型极限选定了端点条件。

## 素数幂钟在固定正能量模态上的精度 {#ou-actual-positive-prime-power-clock}

`ARGUED` 取上文的内在 Friedrichs 算子 $H=-\Delta_F$，固定质量 $m>0$。用正的算术速率给热转移 $e^{-sH}$ 配置随机历时。对整数网格 $N\ge2$，跳长为 $n/N$，其中 $2\le n\le N^2$，速率为

$$
\nu_N(n/N)=\frac{\Lambda(n)e^{-m^2n/N}(n/N)^{-3/2}}{2\sqrt{\pi}\,N}.
$$

von Mangoldt 权重 $\Lambda(n)$ 只在素数幂上为正。加上质量衰减 $e^{-tm}$ 后，有限复合 Poisson 钟在能量 $\lambda$ 上产生指数

$$
\Phi_N(\lambda)=m+\sum_n\nu_N(n/N)(1-e^{-\lambda n/N}).
$$

因此 $e^{-t\Phi_N(H)}$ 是热转移的非负加权平均再乘以质量衰减。把网格上的算术测度换成 Lebesgue 测度便得到 $\sqrt{m^2+\lambda}$。这是因为对 $f_\lambda(s)=e^{-m^2s}(1-e^{-\lambda s})s^{-3/2}$，积分 $\int_0^\infty f_\lambda(s)\,ds$ 等于 $2\sqrt\pi(\sqrt{m^2+\lambda}-m)$。可先对 $\lambda$ 求导，再从 $0$ 积回。

### 临界线给出的误差阶 {#ou-actual-prime-power-critical-line-error}

令 $F_\lambda(z)=\int_0^\infty f_\lambda(s)s^{z-1}\,ds$。在 $\operatorname{Re}z>1/2$ 它等于

$$
F_\lambda(z)=\Gamma(z-3/2)\big((m^2)^{3/2-z}-(m^2+\lambda)^{3/2-z}\big).
$$

先在 $\operatorname{Re}z>3/2$ 分别积分两项，再解析延拓。$z=3/2$ 处可去，$z=1/2$ 处的留数是 $\lambda$，由 $f_\lambda(s)\sim \lambda s^{-1/2}$ 得到。在 $\operatorname{Re}z>1$ 用 $-\zeta'/\zeta$ 的 Dirichlet 级数做 Mellin 反演。算术钟的无穷和部分等于 $-F_\lambda(z)(\zeta'/\zeta)(z)N^{z-1}$ 的反演积分再除以 $2\sqrt\pi$。省去 $n>N^2$ 的误差按 $N$ 指数衰减。

由 Alpöge 的经典 RH，非平凡零点为 $\rho=1/2+i\gamma$。把反演直线移到任意固定的 $0<a<1/2$。$z=1$ 处的极点给出连续极限，$z=1/2$ 处的极点给出 $-\lambda(\zeta'/\zeta)(1/2)$，非平凡零点逐个给出 $-F_\lambda(\rho)e^{i\gamma\log N}$。后两部分都带公因子 $N^{-1/2}/(2\sqrt\pi)$。Stirling 公式给出 $F_\lambda$ 在固定竖直带中的指数衰减，选取与零点高度保持对数级间隔的水平边即可利用 $\zeta'/\zeta$ 的局部部分分式估计。剩余直线积分为 $O(N^{a-1})$，零点和绝对收敛并按重数计。这给出每个有界能量区间上的 $O(N^{-1/2})$ 误差，系数是 $\log N$ 的有界振荡。沿着同一空间特征模态，量化的是钟的能量读数。 [Alpöge 的经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)

### 一个模态的反向判据 {#ou-actual-prime-power-one-mode-converse}

固定任意 $\lambda>0$，例如圆弧体的第一个正径向特征值。若在整数网上，对每个 $\varepsilon>0$ 都有 $\Phi_N(\lambda)-\sqrt{m^2+\lambda}=O_\varepsilon(N^{-1/2+\varepsilon})$，则推出 RH。令实网格的无穷和为

$$
A(X)=X^{-1}\sum_{n\ge2}\Lambda(n)f_\lambda(n/X).
$$

逐项求导后括号内为 $f_\lambda(s)+sf_\lambda'(s)$，乘在 $-X^{-2}\Lambda(n)$ 上。用 $\Lambda(n)\le\log n$，分别在 $n\le X$ 使用 $O(s^{-1/2})$、在 $n>X$ 使用指数衰减，得 $A'(X)=O(\log(2X)/X)$。整数网格的假设因而给出实网格上的同阶估计 $A(X)-F_\lambda(1)$。

在 $\operatorname{Re}z>1$，交换绝对收敛的和积分并令 $s=n/X$，得到

$$
\int_0^\infty A(X)X^{-z}\,dX=-F_\lambda(z)\frac{\zeta'(z)}{\zeta(z)}.
$$

零附近的积分对 $z$ 是整函数。在 $X\ge1$ 减去 $F_\lambda(1)$ 后，假设使该积分在 $\operatorname{Re}z>1/2$ 全纯。加回 $F_\lambda(1)/(z-1)$ 恢复原式。于是该半平面中只有 $z=1$ 能成为极点。若存在非平凡零点 $\rho$ 且 $\operatorname{Re}\rho>1/2$，$F_\lambda(\rho)$ 中两个幂的模不同，且 Gamma 因子非零。零点处的极点无法消去，产生矛盾。函数方程排除左半边的非平凡零点。固定正观测时间的模态读数 $e^{-t\Phi_N(\lambda)}$ 也给出同一判据，因为在其正的极限值附近，$-\log(y)/t$ 有有界导数。

## 正 θ 尺度混合如何平滑素数幂钟 {#ou-actual-positive-theta-clock}

`ARGUED` 对网格 $X$ 使用 $Xe^t$，再对所得的钟指数作正权平均。这相当于叠加各个网格的跳跃速率，保留每个速率的非负性。若 $t$ 由有界区间内的分布给出，并按 $e^{t/2}$ 重新加权，则某一临界线频率 $\gamma$ 的误差项按原分布的特征函数 $\chi(\gamma)$ 缩减。令 $t$ 为若干独立公平二点位移之和，第 $j$ 个位移取 $0$ 或 $\pi/\gamma_j$，便可精确消去指定的有限组频率。对 $\operatorname{Re}z>1/2$，每个乘子 $1+e^{(z-1/2)\pi/\gamma_j}$ 仍非零。因此这种有限消频保留前节的单模态 RH 判据。

固定的有界尺度区间容纳不了所有频率。设区间长度为 $L$，把它平移到零的两侧。$\chi$ 是整函数，满足 $\chi(0)=1$ 及 $\log|\chi(z)|\le L|\operatorname{Im}z|/2$。若消去了高度 $R$ 以下的 $D(R)$ 个不同正频率，Jensen 公式在半径 $eR$ 的圆上给出 $2D(R)\le LeR/\pi$。RH 下的零点计数余项 $O(\log R/\log\log R)$ 限制了各个零点的重数，联合主项 $R\log R/(2\pi)$ 得到 $D(R)\gg R\log\log R$。因此固定 $L$ 至少留下一个非零的前导 Fourier 系数。这个系数排除了固定正能量上全序列的 $o(N^{-1/2})$ 误差。 [Carneiro、Chandee 与 Milinovich，*A note on the zeros of zeta and $L$-functions*，定理 1](https://arxiv.org/pdf/1503.00955)

采用第 3 章的正偶 Jacobi θ 密度可在无界尺度区间中实现全频消除。令 $K$ 为归一化前的偶核，取其 Mellin 表示为 $\int_{\mathbb R}K(t)e^{(z-1/2)t}dt=\xi(z)$。具体写法是 $K=Q''-Q/4$，其中 $Q(t)=e^{t/2}\sum_{n\ge1}e^{-\pi n^2e^{2t}}$。θ 倒换使 $K$ 为偶函数。在 $t\ge0$，$K$ 的逐项系数为 $4b^2-6b$，其中 $b=\pi n^2e^{2t}\ge\pi$，所以核为正且两端双指数衰减。对 $\operatorname{Re}z>1$ 做两次分部积分并令 $x=e^{2t}$ 直接得到 $\xi(z)$，再延拓到全平面。 [第 3 章的正 θ 位移](ch03-s04-s11-composable-smoothing-windows.md#ou-fejer-exponential-clock-stability) · [已冻结的 Fourier 恒等式](lean:D5/S3/Analytic/Fourier/XiThetaTransform.source_theta_fourier_eq_xi)

用密度 $e^{t/2}K(t)/\xi(1)$ 对网格 $Xe^t$ 的钟指数取平均。代换 $Y=Xe^t$ 表明 Mellin 被积函数多出 $\xi(z)/\xi(1)$。它消去 $-\zeta'/\zeta$ 在所有非平凡零点处的极点。竖直带中的衰减可直接用恒等式

$$
\xi(z)\frac{\zeta'(z)}{\zeta(z)}
=\frac{z(z-1)}2\pi^{-z/2}\Gamma(z/2)\zeta'(z)
$$

和 Stirling 公式。$z=1$ 给出的连续极限保持原值。令 $C=(\zeta'/\zeta)(1/2)>0$，由 $\xi'(1/2)=0$ 可得 $C=(\log\pi-\psi(1/4))/2$，这里 $\psi$ 是 digamma 函数。在每个网格 $Y$ 的跳跃钟上加正热漂移 $C\lambda/(2\sqrt{\pi Y})$。混合后的漂移正好消去 $z=1/2$ 的留数。消除临界带内极点只用 $\xi$ 包含这些零点。将反演直线继续左移到 $\operatorname{Re}z=-3/4$。$f_\lambda(s)$ 的 $s^{1/2}$ 系数是 $-\lambda(m^2+\lambda/2)$，给出 $F_\lambda$ 在 $-1/2$ 处的留数。在有界能量区间上，补偿后的钟指数相对连续极限的超量为

$$
\frac{\lambda(m^2+\lambda/2)\xi(-1/2)(\zeta'/\zeta)(-1/2)}{2\sqrt\pi\,\xi(1)}X^{-3/2}+O(X^{-7/4})。
$$

对固定 $\lambda>0$，该系数为正。$\xi(-1/2)=\xi(3/2)>0$，函数方程给出 $(\zeta'/\zeta)(-1/2)=\log(2\pi)-\pi/2-\psi(3/2)-(\zeta'/\zeta)(3/2)>0$。前三项用 $\log(2\pi)>7/4$、$\pi/2<11/7$ 和 $\psi(3/2)=2-\gamma_{\rm E}-2\log2<1/6$，最后一项由 Mangoldt 级数为正。

在整数版实现中，把尺度位移截到 $|t|\le L_X$，其中 $L_X=\log\log X+O(1)$。双指数尾可使重归一化造成的误差小于任意预定逆幂。对每个保留的 $Y=Xe^t$，用它两侧的整数网格作正线性内插，权重使平均网格仍为 $Y$。原无穷素数和的二阶导数为 $O(\log(2Y)/Y^2)$，由前节求导估计同样分开 $n\le Y$ 与 $n>Y$ 得到。积分内插误差是 $O(X^{-2}\log(2X))$，因为 θ 位移具有全部指数矩。最小网格为 $Xe^{-L_X}$ 量级，每个整数网格再在平方处截断素数幂，截断误差仍低于上述幂率。有限个整数网格上的正权混合保持该系数和余项。
