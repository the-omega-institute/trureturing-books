# 固定深度上限下弱间距权重的尖锐曲率渐近

纯锚定计算给出了间距权重为零时的最优曲率下界。间距总权重为正时，深度重合会产生奇异代价。纯锚定极小点可以位于具有非零斜率的上限端点、临界端点或内部。这三种情形中，锚定曲率与奇异项的平衡各有不同。[纯锚定下确界](appendix-m-nyman-weighted-sampling.md#thm-app-m-nyman-fixed-cap-radial-threshold)

::: {.theorem #thm-app-m-nyman-fixed-cap-weak-gap title="间距权重趋零时的尖锐曲率修正" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/FixedCapWeakGap.fixed_cap_weak_gap_asymptotic"}
固定 $0<c<1$，将锚权归一为一。对充分接近零的每个 $\varepsilon>0$，给内、外间距项分配权重 $\varepsilon s(\varepsilon)$ 和 $\varepsilon(1-s(\varepsilon))$，其中 $s(\varepsilon)\in[0,1]$。令 $Q_c(\varepsilon)$ 为归一化成本 Hessian 在 $0<u<v\le1$ 和欧氏单位方向上的下确界。这里 $(u,v)$ 是变换后深度除以 $c$ 得到的坐标，归一化成本为 $c^3F(cu,cv)$。

令 $\rho$ 为 $P(x)=40-76x+53x^2-24x^3$ 在 $(0.82224,0.82225)$ 中的根，设 $m_*=\min(1,\rho/c)$ 和 $x=cm_*$，并记
$$
q_c(m)=\frac{8-7cm+6(cm)^2}{2(1-cm)m^5}.
$$

间距系数 $b$ 与锚定二次项系数 $A$ 为
$$
b=\frac{x^2-2x+4}{4m_*^2(2-x)(1-x)},
\qquad
A=\frac{30x^2-33x+36}{(1-x)m_*^7}.
$$
阶数 $n$ 与有效锚定系数 $a$ 满足
$$
(n,a)=
\begin{cases}
(1,P(c)/(2(1-c)^2)),& c<\rho,\\
(2,A+c(76-106c+72c^2)/(4(1-c)^2)),& c=\rho,\\
(2,A),& c>\rho .
\end{cases}
$$
此时 $a,b>0$。令 $k=(3b/(na))^{1/(n+3)}$，则
$$
\lim_{\varepsilon\downarrow0}
\frac{Q_c(\varepsilon)-q_c(m_*)}{\varepsilon^{n/(n+3)}}
=\left(1+\frac n3\right)ak^n.
$$
:::

::: proof
在曲率接近下确界的水平集上，锚定 Hessian 使较小深度远离零。锚定下界的等号条件迫使两深度都趋于 $m_*$，且单位方向两坐标之和趋零。记 $g=(v-u)/2$，内外间距 Hessian 分别乘以 $g^3$ 后趋于同一个系数 $b$。沿方向限制的分子光滑，分母为沿该直线变化的间距。由此得到的共同系数允许份额没有极限。

当 $c<\rho$ 时，均值 $m=(u+v)/2$ 满足 $1-m\ge g$，向内斜率贡献 $ag$。当 $c=\rho$ 时，斜率消失，径向二次项在半间距项上再贡献 $q_c''(1)g^2/2$。当 $c>\rho$ 时，恢复样本可保持均值 $m_*$，只需付出半间距项。在临界值及其上方，清分母后的混合项一次系数在 $x=\rho$ 处消失，因此优化方向后仍保留该二次系数。

令 $g=y\varepsilon^{1/(n+3)}$，比较化为在 $y>0$ 上求 $ay^n+b/y^3$ 的最小值。乘以正的三次幂将下界化为多项式不等式。试探样本取 $y=k$ 与反对角单位方向。其均值在 $c>\rho$ 时取 $m_*$，在 $c\le\rho$ 时取 $1-g$。完整证明由 Lean 内核检查。
:::

曲率超额在临界值以下为 $\varepsilon^{1/4}$ 阶，在临界值及其上方为 $\varepsilon^{2/5}$ 阶。对于每个固定的 $c\in(0,1)$，份额可以取区间两端。 [弱间距与小上限的联动曲率](appendix-m-nyman-weighted-sampling.md#thm-app-m-nyman-joint-curvature-limit)

## 上限随间距权重移动

固定上限的公式分别处理临界值两侧。若上限到临界值的距离与最优半间距同阶，重复深度的自由最优点到边界的距离也进入极限系数。

::: {.theorem #thm-app-m-nyman-moving-cap-weak-gap title="移动上限穿过径向临界值时的曲率极限" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap.moving_cap_weak_gap_asymptotic"}
令 $\rho$ 为 $P(\rho)=0$ 的唯一实根，它位于 $(0,1)$。取 $t=\varepsilon^{1/5}\downarrow0$，设 $w(t)=(1-\rho/c(t))/t\to w\in\mathbb R$。这推出 $c(t)\to\rho$。锚定权重为一，内外间距权重分别为 $t^5s(t)$ 和 $t^5(1-s(t))$，其中 $s(t)$ 最终落在 $[0,1]$。令 $Q(t)=Q_{c(t)}(t^5)$，并设
$$
A=\frac{30\rho^2-33\rho+36}{1-\rho},\qquad
b=\frac{\rho^2-2\rho+4}{4(2-\rho)(1-\rho)},\qquad
D=\frac{\rho(76-106\rho+72\rho^2)}{4(1-\rho)^2}.
$$
写 $x_+=\max(0,x)$。在同一个移动上限处扣除纯锚定下确界，得到
$$
\lim_{t\downarrow0}
\frac{Q(t)-q_{c(t)}(\min(1,\rho/c(t)))}{t^2}
=\inf_{y>0}\left[Ay^2+\frac b{y^3}
+D\big((y-w)_+^2-(-w)_+^2\big)\right].
$$
:::

::: proof
以 $ty$ 为半间距、$1-tr$ 为平均深度，可行性给出 $r\ge y$。自由纯锚定最优平均深度对应 $r=w(t)$，所以径向比较取到 $r=\max(y,w(t))$，而其纯锚定基线取到 $r=\max(0,w(t))$。对趋近下确界的样本，锚定海森矩阵在消去方向混合项后给出二次半间距下界。两种间距海森项乘以半间距的三次方后联合趋于 $b$，因此份额本身可以不收敛。正部平方的统一估计控制所有可行的 $y$。试探点取上述平均深度和反对角单位方向，给出相同的极限。完整证明由 Lean 内核核验。
:::

当 $w=0$ 时，系数由 $(A+D)y^2+b/y^3$ 的最小值给出。若 $w\ge (3b/(2A))^{1/5}$，$Ay^2+b/y^3$ 的最优点已满足 $y\le w$，因此径向项在最优点为零。定理适用于有限 $w$，也包含份额取零或一的情形。

## 上限给最优半间距留下足够空间

有限偏移公式中，一旦径向最优点为最优半间距留下足够空间，系数就取内部情形的值。有些振荡或发散的偏移也给出相同系数。

::: {.theorem #thm-app-m-nyman-saturated-moving-cap-weak-gap title="逼近径向临界值时的内部曲率" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/SaturatedMovingCapWeakGap.saturated_moving_cap_weak_gap_asymptotic"}
令 $t=\varepsilon^{1/5}\downarrow0$，且 $c(t)\to\rho$。锚定权重为一，两个间距权重为 $t^5s(t)$ 和 $t^5(1-s(t))$，其中 $s(t)$ 最终位于 $[0,1]$。令 $Q(t)=Q_{c(t)}(t^5)$、$k=(3b/(2A))^{1/5}$ 及 $W(t)=(1-\rho/c(t))/t$，其中 $A,b$ 取自有限偏移公式。若对每个 $r<k$，最终都有 $W(t)>r$，则最终 $c(t)>\rho$，并且
$$
\lim_{t\downarrow0}\frac{Q(t)-q_{c(t)}(\rho/c(t))}{t^2}
=\min_{y>0}\left(Ay^2+\frac b{y^3}\right)=\frac53 Ak^2.
$$
:::

::: proof
对趋近下确界的样本，锚定项有半间距的二次下界，对角径向超额非负。两个间距项缩放后给出相同的极点系数 $b$。恢复样本取半间距 $tk$、平均深度 $1-t\max(k,W(t))$ 和反对角单位方向。径向位移除以 $t$ 后为 $(k-W(t))_+$，趋于零。其余两项给出内部最小值。完整证明由 Lean 内核核验。
:::

偏移条件允许 $W(t)$ 从下方逼近 $k$，也涵盖零点附近的 $c(t)=\rho/(1-\sqrt{t})$，此时 $W(t)=1/\sqrt{t}$ 发散。若偏移收敛到小于 $k$ 的值，有限偏移公式中仍保留径向项。


## 从临界值下方较慢逼近

若上限从临界值下方逼近，且偏移远大于 $\varepsilon^{1/5}$，边界处的径向斜率主导锚定曲率超额。

::: {.theorem #thm-app-m-nyman-subcritical-joint-weak-gap title="从临界值下方逼近时的联合曲率极限" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/SubcriticalJointWeakGap.subcritical_joint_weak_gap_asymptotic"}
令 $\varepsilon\downarrow0$。设 $c(\varepsilon)\to\rho$，且最终 $c(\varepsilon)<\rho$。以 $\delta=\rho/c(\varepsilon)-1$ 记正的径向偏移，并假定 $\varepsilon/\delta^5\to0$。锚定权重为一，内外间距权重为 $\varepsilon s(\varepsilon)$ 和 $\varepsilon(1-s(\varepsilon))$，其中 $s(\varepsilon)$ 最终落在 $[0,1]$。令 $Q(\varepsilon)$ 为该上限和权重下的归一化曲率下确界。取上一节的 $b,D$，则
$$
\lim_{\varepsilon\downarrow0}
\frac{Q(\varepsilon)-q_{c(\varepsilon)}(1)}
     {\delta^{3/4}\varepsilon^{1/4}}
=\frac{8D}{3}\left(\frac{3b}{2D}\right)^{1/4}.
$$
:::

::: proof
对逼近下确界的样本，平均深度 $m$ 趋于一。用中值定理把径向割线斜率写成介于 $m$ 与一之间的某个 $x$ 处导数的相反数，并因式分解径向多项式。径向损失含因子 $\delta+1-x\ge\delta$。以 $\ell=(\varepsilon/\delta)^{1/4}$ 为半间距尺度，试探点取半间距 $\ell y$、平均深度 $1-\ell y$ 和反对角单位方向。此时 $(1-x)/\delta\to0$，所以径向下界可达。两种间距项有同一极限系数 $b$，而试探点上锚定项中余下的二次半间距贡献趋零。最后在 $y>0$ 上最小化 $2Dy+b/y^3$。完整证明由 Lean 内核核验。
:::

在这一尺度上，径向斜率还决定了近极小样本距离边界有多远。

::: {.theorem #thm-app-m-nyman-subcritical-localization title="径向阈值下方的 Hessian 样本定位" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/SubcriticalSampleLocalization.subcritical_near_minimizers_localize"}
沿用 [@thm-app-m-nyman-subcritical-joint-weak-gap] 的上限路径、权重及 $\varepsilon/\delta^5\to0$ 条件。令 $\ell=(\varepsilon/\delta)^{1/4}$，$k_-=(3b/(2D))^{1/4}$。对任意最终可行的样本路径，其深度为 $0<u<v\le1$，方向为欧氏单位向量，记该样本的归一化方向 Hessian 为 $H$。若 $(H-Q)/(\delta\ell)\to0$，则
$$
\frac{v-u}{2\ell}\longrightarrow k_-,
\qquad
\frac{1-(u+v)/2}{\ell}\longrightarrow k_-.
$$
:::

::: proof
径向割线下界保留了整个均值退量。令 $y=(v-u)/(2\ell)$、$r=(1-(u+v)/2)/\ell$，则 $r\ge y>0$。缩放样本能量的极限下界由标量剖面 $2Dy+b/y^3$ 和非负余量 $2D(r-y)$ 给出。值极限与近极小条件使标量剖面趋于其最小值，同时迫使 $r-y\to0$。完整证明由 Lean 内核检查。
:::

因而上端深度满足 $1-v=o(\ell)$，下端深度满足 $(1-u)/\ell\to2k_-$。当 $\delta$ 与 $\varepsilon^{1/5}$ 同阶且归一化偏移收敛时，应使用上节的有限偏移公式。对固定的 $c<\rho$，第一节给出依赖于 $c$ 的系数。

## 逼近临界值时的统一相对公式

上限逼近临界值时，归一化偏移可以在三种情形之间往返。将当前偏移代入扣除基线后的标量轮廓，就能得到适用于整条路径的相对渐近式。

::: {.theorem #thm-app-m-nyman-all-path-weak-gap title="径向临界值处的弱间距相对曲率" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/AllPathWeakGap.all_path_weak_gap_relative_asymptotic"}
令 $t=\varepsilon^{1/5}\downarrow0$，且 $c(t)\to\rho$。锚定权重为一，两个间距权重分别为 $t^5s(t)$ 和 $t^5(1-s(t))$，其中 $s(t)$ 最终位于 $[0,1]$。令 $Q(t)=Q_{c(t)}(t^5)$、$W(t)=(1-\rho/c(t))/t$。用 $P_{\mathrm{gap}}(w)$ 表示 [@thm-app-m-nyman-moving-cap-weak-gap] 右侧在 $w$ 处的正标量下确界。则
$$
\lim_{t\downarrow0}
\frac{Q(t)-q_{c(t)}\bigl(\min(1,\rho/c(t))\bigr)}
     {t^2P_{\mathrm{gap}}(W(t))}=1.
$$
:::

::: proof
标量下确界在每个有限偏移处连续。偏移达到最优缩放半间距后，它就等于内部情形的值。若 $w=-z^4$ 且 $z>0$，代换 $y=x/z$ 得到主项 $z^3\min_{x>0}(2Dx+b/x^3)$。把极小点 $x$ 代回可将超额控制在 $(A+D)x^2/z^2$ 以内。对任意趋于零的时间序列，取一条偏移在扩展实数中收敛的子列。保留这些时刻的上限，并把其余时刻的上限补成属于同一情形的路径。有限偏移、内部和临界值下方的公式在三种情形中给出同一个相对极限。完整证明由 Lean 内核核验。
:::

例如，对 $n=0,1,\ldots$，在 $t=1/(2n+1)$ 处令 $W(t)=-1/\sqrt{t}$，在其他正时刻令 $W(t)=1/\sqrt{t}$。上限 $c(t)=\rho/(1-tW(t))$ 趋于 $\rho$。沿 $1/(2n+1)$ 与 $1/(2n+2)$ 的偏移分别趋于负无穷和正无穷，而相对公式适用于整条路径。

上限必须逼近 $\rho$。由固定上限公式，若取常值 $c>\rho$，同一比值的极限为 $(c/\rho)^5$。份额条件保证两个间距权重都非负。例如，在 $c=\rho$ 时取 $s(t)=-2/t^5$，内侧权重为 $-2$。固定 $v=1/2$，令 $u\downarrow0$，则沿 $(1,0)$ 的方向 Hessian 无下界。

## 最优缩放半间距

令 $A,b,D$ 为 [@thm-app-m-nyman-moving-cap-weak-gap] 中的正临界系数。下面的定理适用于任意三个正系数。

::: {.theorem #thm-app-m-nyman-optimal-profile-half-gap title="最优半间距及其锐利偏移界" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/ProfileHalfGap.centered_profile_optimizer"}
设 $k=(3b/(2A))^{1/5}$。对每个实偏移 $w$，轮廓
$$
F_w(y)=Ay^2+b/y^3+D\big((y-w)_+^2-(-w)_+^2\big),\qquad y>0,
$$
在唯一的点 $z(w)\in(0,k]$ 取得下确界，且
$$
2z(w)^4\big(Az(w)+D(z(w)-w)_+\big)=3b.
$$
对每个 $y>0$ 均有 $F_w(y)-F_w(z(w))\ge A(y-z(w))^2$。当 $y\le k$ 时，系数可提高至 $5A$。当 $w\ge k$ 时，$z(w)=k$。当 $w<k$ 时，$\max(0,w)<z(w)<k$。对每一对 $w_1\le w_2$，
$$
0\le z(w_2)-z(w_1)\le \frac{D}{5A+D}(w_2-w_1).
$$
$D/(5A+D)$ 是整个实偏移轴上的最小 Lipschitz 常数。
:::

::: proof
驻点表达式随正半间距连续严格递增，在零与 $k$ 处的取值夹住 $3b$。逆立方项与平方正部项扣去切线后，得到全域二次下界。在 $(0,k]$ 内，逆立方项对二次系数再贡献 $4A$。驻点式中的极点项 $3b/z^4$ 的下降量至少是两根距离的 $8A$ 倍。比较两根得到偏移界。在活跃段将 $w$ 表成 $z$ 的函数，并使割线从左侧趋近 $z=k$，得到常数的锐利性。完整证明由 Lean 内核核验。
:::

标量试探点的轮廓值若超出最小值至多 $E$，则 $|y-z(w)|\le\sqrt{E/A}$。对方向 Hessian 样本使用此估计，需要在相同归一化下用标量轮廓给出带可控误差的下界。切线支撑不等式见 Boyd 与 Vandenberghe。 [Convex Optimization, §3.1.3](https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf#page=83)

## 近极小 Hessian 样本的深度定位

标量最优点还决定实际近极小方向样本的深度。沿用 [@thm-app-m-nyman-moving-cap-weak-gap] 的权重与有限偏移条件 $W(t)\to w\in\mathbb R$。

::: {.theorem #thm-app-m-nyman-finite-offset-localization title="有限偏移下 Hessian 样本的定位" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/FiniteOffsetLocalization.finite_offset_near_minimizers_localize"}
记 $H(t,p)$ 为归一化方向 Hessian，$Q(t)$ 为它在可行样本上的下确界。取任意最终可行的样本路径 $p(t)$，其深度满足 $0<u(t)<v(t)\le1$，方向为单位向量。若
$$
\frac{H(t,p(t))-Q(t)}{t^2}\longrightarrow 0,
$$
则
$$
\frac{v(t)-u(t)}{2t}\longrightarrow z(w),
\qquad
\frac{1-(u(t)+v(t))/2}{t}\longrightarrow \max(w,z(w)),
$$
其中 $z(w)>0$ 是 [@thm-app-m-nyman-optimal-profile-half-gap] 中的唯一极小点。
:::

::: proof
有限偏移的值渐近确定缩放样本值的极限，纯锚项下界先迫使两个深度都趋于一。记 $y=(v-u)/(2t)$、$r=(1-(u+v)/2)/t$，可行性给出 $r\ge y>0$。局部下界包含正二次项、逆立方项和正的径向平方项。样本值有界使 $y,r$ 有界并让 $y$ 远离零，因此可以用极限替换各系数。标量二次差值控制 $y-z(w)$。当 $r\ge y$ 时，径向超额 $(r-w)^2-(y-w)_+^2$ 控制 $(r-\max(w,y))^2$，从而给出均值退量的极限。完整证明由 Lean 内核检查。
:::

偏移低于切换值 $k$ 时，缩放半间距和均值退量具有相同的极限。$w=k$ 时二者都趋于 $k$。$w>k$ 时半间距趋于 $k$，均值退量趋于 $w$。这是有限偏移下的近极小点收敛。相关的一般结论见 Rockafellar 与 Wets。 [Variational Analysis，第 7.33 定理](https://sites.math.washington.edu/~rtr/papers/rtr169-VarAnalysis-RockWets.pdf#page=274)

进入饱和区间后，以自由径向深度 $\rho/c(t)$ 为中心，就可以容纳归一化偏移发散的路径。

::: {.theorem #thm-app-m-nyman-saturated-localization title="饱和区间内 Hessian 样本的定位" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/SaturatedSampleLocalization.saturated_near_minimizers_localize"}
沿用 [@thm-app-m-nyman-saturated-moving-cap-weak-gap] 的权重和上限条件。取任意最终可行的方向样本路径 $p(t)$，其深度为 $0<u(t)<v(t)\le1$。若 $(H(t,p(t))-Q(t))/t^2\to0$，则
$$
\frac{v(t)-u(t)}{2t}\longrightarrow k,\qquad
\frac{\rho/c(t)-(u(t)+v(t))/2}{t}\longrightarrow 0.
$$
:::

::: proof
饱和值公式给出缩放样本能量的极限 $Ak^2+b/k^3$。局部下界中的正二次项与逆立方项把缩放半间距限制在远离零的有界区间，径向平方项控制相对自由中心的误差。以极限替换系数后，标量最优值差和径向平方分别迫使两个坐标收敛。完整证明由 Lean 内核检查。
:::

该结论涵盖 $W(t)\to+\infty$，也涵盖 $W(t)$ 从下方趋于 $k$。当 $W(t)\to-\infty$ 时，阈值下方的定理 [@thm-app-m-nyman-subcritical-localization] 给出尺度 $\ell=(t^5/\delta)^{1/4}$ 上的定位，其中 $\delta=-tW(t)$。两条定理分别在各自区间的尺度上给出定位。

### 移动上限的精确接触曲线

在切换偏移 $k$ 处，近极小点的缩放半间距和均值退量趋于同一个极限。正尺度下的精确接触由时间与偏移平面中的一条曲线判定。

::: {.theorem #thm-app-m-nyman-moving-cap-contact title="移动上限的精确接触" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactCurve.moving_cap_contact_curve"}
设 $\rho$ 为径向阈值，$A,b$ 沿用 [@thm-app-m-nyman-optimal-profile-half-gap]。令 $k=(3b/(2A))^{1/5}$，取权重 $(1,0,t^5)$，上限 $c=\rho/(1-tW)$。存在函数 $W_*$，在零处为 $C^2$，且 $W_*(0)=k$。每当 $(t,W)$ 充分接近 $(0,k)$ 且 $t>0$ 时，Hessian 在归一化深度 $0<u<v\le1$ 与欧氏单位方向上的下确界可达。所有极小点具有同一个深度对，其方向恰为一对相反的单位向量。上端深度满足
$$
v=1\quad\Longleftrightarrow\quad W\le W_*(t).
$$
:::

::: proof
写成 $u=1-tq-tr$、$v=1-tq+tr$，则 $v\le1$ 等价于 $q\ge r$。减去碰撞深度 $\rho/c=1-tW$ 处的基准，在单位圆上最小化，再除以 $t^2$。所得目标在 $(r,q,W)=(k,k,k)$ 附近可作跨过 $t=0$ 的 $C^3$ 延拓。零尺度剖面为
$$
Ar^2+\frac{b}{r^3}+D(q-W)^2.
$$
该点的深度 Hessian 对角元为 $10A,2D$，混合项为零。无约束驻点分支在 $t=0$ 时等于 $(k,W)$，其均值退量与半间距之差对 $W$ 的导数在切换点等于一。隐函数定理给出两坐标相等的曲线，并确定曲线两侧的符号。

原目标低于下确界加 $t^5$ 的整个次水平集落在紧致可行邻域内，约化目标在那里严格凸。紧致性给出全局极小点，严格凸性确定其深度。若极小点在内部，它必为驻点。若邻近的无约束驻点严格满足 $q>r$，它就是唯一的约束极小点。方向等号条件给出一对相反的单位向量。完整证明由 Lean 内核核验。
:::

接触判据包含 $W=W_*(t)$ 的等号情形，适用于 $(t,W)$ 的所述局部范围和给定权重。带仿射约束的凸比较可参见 Boyd 与 Vandenberghe。 [Convex Optimization，第 5.5.3 节](https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf#page=258)

### 接触曲线在零尺度的斜率

在名义偏移 $W=k$ 处，零尺度剖面的驻点恰好落在约束边界。判断正尺度的最优深度是否接触上限，需要比较 $W_*(t)$ 与 $k$。记 $A_m$ 与 $b_m$ 为固定上限 $\rho$ 时两个碰撞系数关于均值深度 $m$ 在 $m=1$ 的导数。

::: {.theorem #thm-app-m-nyman-moving-cap-slope title="接触曲线的精确斜率" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactSlope.moving_cap_contact_slope"}
在 [@thm-app-m-nyman-moving-cap-contact] 的径向根、权重与局部范围下，接触阈值满足
$$
W_*'(0)=-k^2-\frac{k^2A_m+b_m/k^3}{2D}<0.
$$
因此，对充分小的正 $t$，有 $W_*(t)<k$，在 $W=k$ 时唯一的最优深度对满足 $v<1$。
:::

::: proof
先对约化剖面取时间导数。正则化的外围项在间距为零处没有一阶间距项，方向极小化产生的修正也没有一阶时间项。交换时间与深度的导数后，剖面深度梯度在 $(t,W,r,q)=(0,k,k,k)$ 的时间导数为
$$
\left(10Ak^2,\ -k^2 A_m-\frac{b_m}{k^3}\right).
$$
沿接触曲线有 $q=r$。深度 Hessian 为 $\mathrm{diag}(10A,2D)$，梯度对 $W$ 的导数为 $(0,-2D)$。对两条驻点方程求导，第一条得到 $r'(0)=-k^2$，第二条给出所述斜率。利用 $3b=2Ak^5$，其负号归结为 $2D+A_m+(2A/3)b_m/b>0$。将系数代入并清去正分母，可在含径向根的有理区间 $[4/5,5/6]$ 上逐项界定所得多项式。严格凸性和次水平集定位把同一驻点分支给出的阈值接回全局最优解。完整证明由 Lean 内核检查。
:::


### 最优深度离开上限的幅度

记 $W_*(t)$ 为接触阈值，$v_*(t,W)$ 为全局最优深度对的上深度，并写 $x_+=\max(0,x)$。

::: {.theorem #thm-app-m-nyman-moving-cap-deficit title="接触阈值附近的统一上深度亏量" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactDeficit.moving_cap_contact_deficit"}
沿用 [@thm-app-m-nyman-moving-cap-slope] 的径向根、移动上限与权重。对每个 $0<\epsilon<1$，存在 $(0,k)$ 的邻域，使得邻域内的正尺度 $t$ 满足
$$
\begin{aligned}
(1-\epsilon)t\bigl(W-W_*(t)\bigr)_+
&\le 1-v_*(t,W) \\
&\le (1+\epsilon)t\bigl(W-W_*(t)\bigr)_+ .
\end{aligned}
$$
若 $t\downarrow0$ 时 $\bigl(W(t)-k\bigr)/t\to\lambda$，则
$$
\frac{1-v_*(t,W(t))}{t^2}\longrightarrow
\bigl(\lambda-W_*'(0)\bigr)_+ .
$$
:::

::: proof
接触侧的全局最优上深度为 $1$，其中包含阈值等号情形。在内点侧，定位结论将全局最优解的缩放深度放入约化剖面的邻域。方向上的精确极小化将最优性传给约化剖面。此时仿射深度约束严格成立，因此约化梯度为零。局部唯一性给出定义接触曲线时的同一驻点分支 $s(t,W)=(r(t,W),q(t,W))$。

令 $g=q-r$。由零尺度截面 $s(0,W)=(k,W)$ 得 $\partial_Wg(0,k)=1$，且在阈值处有 $g(t,W_*(t))=0$。横向导数的连续性和均值定理把阈值上方的 $g(t,W)$ 夹在 $(1-\epsilon)(W-W_*(t))$ 与 $(1+\epsilon)(W-W_*(t))$ 之间。代入该侧的 $1-v_*=t(q-r)$，再取正部即可覆盖接触侧。沿所述路径，两条割线的斜率之差趋于 $\lambda-W_*'(0)$。对其取正部并应用双侧估计，即得极限。
:::

估计也涵盖 $W-W_*(t)=o(t)$ 的偏移。取 $W=k$ 时，极限系数为正数 $-W_*'(0)$。若 $\lambda=W_*'(0)$，则 $1-v_*=o(t^2)$。此时接触与否取决于更小尺度上 $W(t)-W_*(t)$ 的符号。

### 上限造成的最小值损失

令 $Q(t,W)$ 为全局最小的方向 Hessian 值。使用同一个上限 $c=\rho/(1-tW)$，把光滑延拓的约化剖面在局部无约束驻点 $s(t,W)$ 处求值，乘以 $t^2$ 后加回公共对角基线，得到比较值 $Q_{\mathrm{stat}}(t,W)$。驻点越过上限时，这个比较值仍由延拓给出。

::: {.theorem #thm-app-m-nyman-moving-cap-value-loss title="上限接触附近的统一最小值损失" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactValueLoss.moving_cap_contact_value_loss"}
沿用径向根、权重 $(1,0,t^5)$ 和接触阈值 $W_*(t)$。记 $A=A(\rho,1)$、$D=D(\rho,\rho,1)$、$C=5AD/(5A+D)$。对每个 $0<\epsilon<1$，在 $(0,k)$ 的充分小邻域内，正尺度 $t$ 满足
$$
(1-\epsilon)Ct^2\bigl(W_*(t)-W\bigr)_+^2
\le Q(t,W)-Q_{\mathrm{stat}}(t,W)
\le (1+\epsilon)Ct^2\bigl(W_*(t)-W\bigr)_+^2 .
$$
若 $t\downarrow0$ 时 $(W(t)-k)/t\to\lambda$，则
$$
\frac{Q(t,W(t))-Q_{\mathrm{stat}}(t,W(t))}{t^4}
\longrightarrow C\bigl(W_*'(0)-\lambda\bigr)_+^2 .
$$
:::

::: proof
精确方向约化和定位把全局最小值化为局部约化剖面在 $r\le q$ 上取得的最小值。剖面在零尺度的深度 Hessian 是 $\operatorname{diag}(10A,2D)$。从驻点沿线段作二阶 Taylor 估计。梯度为零，Hessian 的连续性和正定性给出相对于 $5A(\Delta r)^2+D(\Delta q)^2$ 的双侧估计。

设 $d=(r_s-q_s)_+$ 为驻点的约束违反量。把驻点移到可行域的加权最小代价是 $Cd^2$。当 $d>0$ 时，最优增量为 $(-Dd/(5A+D),5Ad/(5A+D))$，其深度恰在边界。当 $d=0$ 时，零增量已可行。由横向导数和阈值处的等式，$d$ 在阈值下方等价于 $W_*(t)-W$，并可取得任意小的相对误差。乘回 Hessian 值中的 $t^2$ 即得一致估计。沿给定路径，$(W_*(t)-W(t))/t$ 趋于 $W_*'(0)-\lambda$，取正部和平方即得极限。
:::

当 $W\ge W_*(t)$ 时，$Q=Q_{\mathrm{stat}}$。阈值等号同时属于上深度接触情形。损失比较始终在同一移动上限和同一权重下进行。

### 最优深度对的位移

沿用最小值损失估计的移动上限参数。记 $s(t,W)$ 为同一上限下约化剖面的局部驻点，$z_*(t,W)$ 为一个全局 Hessian 极小解的缩放深度对。令
$$
b=\frac{(-D,5A)}{5A+D},\qquad d_*=(W_*(t)-W)_+ .
$$
两个坐标分别是缩放半间隙 $r$ 和缩放均值亏量 $q$。

::: {.theorem #thm-app-m-nyman-moving-cap-displacement title="最优深度对的统一位移估计" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactDisplacement.moving_cap_contact_displacement"}
阈值 $W_*$ 在零尺度处为 $C^2$。正尺度 $t$ 在接触附近时，所有全局极小解都取得同一深度对，且上深度等于一当且仅当 $W\le W_*(t)$。

对每个 $\epsilon>0$，在 $(0,k)$ 的充分小邻域内，正尺度 $t$ 的每个全局极小解都满足
$$
\|z_*-s-d_*b\|_\infty\le \epsilon d_* .
$$
若 $t\downarrow0$ 时 $(W(t)-k)/t\to\lambda$，则
$$
\frac{z_*(t,W(t))-s(t,W(t))}{t}\longrightarrow (W_*'(0)-\lambda)_+ b .
$$
:::

::: proof
记 $d=(r_s-q_s)_+$、$P=s+db$，令二次型 $R(u,v)=5Au^2+Dv^2$。展开二次型并利用可行性 $r\le q$，得到 $R(z-s)\ge R(P-s)+R(z-P)$。最优深度与可行投影处都适用相对 Taylor 估计，再利用极小性，得到 $R(z_*-P)\le 2\delta R(P-s)/(1-\delta)$，其中比较误差 $\delta>0$ 可任取充分小。由 $R(P-s)=Cd^2$ 及二次型对最大范数平方的控制，投影误差任意小于 $d$ 的给定正倍数。横向估计允许以任意小的相对误差将 $d$ 换成 $d_*$。沿给定路径有 $d_*/t\to (W_*'(0)-\lambda)_+$，归一化误差趋于零。
:::

阈值处及以上的缩放深度对等于同一上限下的驻点。阈值以下的主导修正使缩放半间隙减小、缩放均值亏量增大。估计适用于所述径向根模型和权重。

### 接触乘子与局部最小值的敏感性

沿用同一上限和权重。记 $F=F_{t,W}$ 为约化剖面，$z_*=(r_*,q_*)$ 为最优的缩放深度对，并设 $C=5AD/(5A+D)$、$d_*=(W_*(t)-W)_+$。对充分靠近 $(0,k)$ 的每个固定 $(t,W)$，取 $t>0$，在 $(k,k)$ 附近的固定开球内对 $r-q\le u$ 取 $F$ 的下确界 $V(u)$。

::: {.theorem #thm-app-m-nyman-moving-cap-multiplier title="接触乘子与约束松弛的敏感性" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactMultiplier.moving_cap_contact_multiplier"}
最优深度处的梯度为 $\nabla F(z_*)=(-\mu,\mu)$，其中 $\mu\ge0$，且 $\mu(r_*-q_*)=0$。对每个 $\epsilon>0$，在充分小的邻域内且 $t>0$ 时，
$$
|\mu-2C d_*|\le\epsilon d_* .
$$
可以选取开球使得 $V(0)=F(z_*)$ 且 $V'(0)=-\mu$。在接触阈值处及阈值以上，该导数为零。
:::

::: proof
两个可行切向 $\pm(1,1)$ 上的方向导数均非负，因此两个梯度分量相加为零。沿内向 $(0,1)$ 的导数给出 $\mu$ 的符号，严格可行时两个分量均为零。驻点对的梯度为零，接触附近的深度 Hessian 趋于 $\operatorname{diag}(10A,2D)$。结合统一位移估计可得 $\mu=2D(5A/(5A+D))d_*+o(d_*)$，余项满足所述估计。

由凸支撑平面与互补条件得到 $F(z_*)-\mu u\le V(u)$。当 $u$ 充分接近零时，无论正负，$z_*+u(1,0)$ 均在开球内且满足扰动后的约束。该点的值为 $F(z_*)-\mu u+o(|u|)$，从而得到双侧导数。
:::

这里仅扰动仿射约束。实际深度上限也进入剖面，对该上限求导还需剖面对参数的导数。乘子的这一解释对应 Boyd 与 Vandenberghe 第 5.6.3 节的局部敏感性关系。 [《凸优化》](https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf#page=266)

### 实际上限变化时的最小值导数

固定正尺度 $t$，沿用权重 $(1,0,t^5)$，令上限 $c=\rho/(1-tW)$ 变化。记 $\widehat Q(t,c)$ 为归一化方向 Hessian 在深度 $0<u<v\le1$ 与欧氏单位方向上的下确界，并记 $Q(t,W)=\widehat Q(t,\rho/(1-tW))$。约化剖面记作 $F_{t,W}$，对角曲率记作 $D_0(c,m)$。

::: {.theorem #thm-app-m-nyman-moving-cap-value-derivative title="达到的最小值对实际上限的导数" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactCapDerivative.moving_cap_hessian_value_derivative"}
在径向根处，当 $(t,W)$ 充分靠近 $(0,k)$ 且 $t>0$ 时，下确界可达到，所有达到它的样本共享同一缩放深度对 $z_*$。固定 $t$ 后，双侧导数满足
$$
\partial_W Q(t,W) =
\frac{5tD_0(\rho,1)}{(1-tW)^6}
+t^2\partial_W F_{t,W}(z_*),
\qquad
\partial_c\widehat Q(t,c)=\frac{\rho}{tc^2}\,\partial_W Q(t,W).
$$
对剖面求偏导时固定 $z_*$。在 $W=W_*(t)$ 处，两个导数同样存在。
:::

::: proof
定位与约化把相邻偏移的最优深度放在 $r\le q$ 的同一个紧子集 $K$ 内。光滑剖面在其中严格凸，紧致性和唯一性给出最优深度对的连续性。用 $z_w$ 表示偏移 $w$ 处的最优深度对，剖面最小值从 $W$ 到 $w$ 的增量夹在 $F_{t,w}(z_w)-F_{t,W}(z_w)$ 和 $F_{t,w}(z_W)-F_{t,W}(z_W)$ 之间。偏导的联合连续性给出两界相同的一阶项，误差均为 $o(|w-W|)$。这是 Milgrom 与 Segal 推论 4 中紧选择集的包络论证。 [《任意选择集上的包络定理》](https://milgrom.people.stanford.edu/wp-content/uploads/2002/03/Envelope-Theorems.pdf#page=11)

精确约化式为剖面最小值乘 $t^2$，再加上 $D_0(c,1-tW)=D_0(\rho,1)/(1-tW)^5$。对该式求导，再用 $W=(1-\rho/c)/t$ 得到两个公式。
:::

改变上限时，归一化约束 $r\le q$ 固定，剖面和对角曲率随之变化。上一条定理的约束松弛导数则固定剖面并改变 $r-q\le u$。这里的上限导数适用于固定正尺度处的径向根局部区间。

### 接触点的二阶导数

记 $W_*(t)$ 为接触阈值，$s(t,W)$ 为自由驻点的深度对，$Q(t,W)$ 为上一条定理中的 Hessian 最小值。在 $W=W_*(t)$ 处计算剖面 $F_{t,W}$ 的深度 Hessian $H=(h_{ij})$ 与自由支的导数 $v=\partial_W s$。

::: {.theorem #thm-app-m-nyman-moving-cap-curvature-jump title="Hessian 最小值的二阶导数跳跃" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactCapCurvature.moving_cap_curvature_jump_at_contact"}
在径向根处，对充分小的 $t>0$，$\partial_W Q$ 在 $W_*(t)$ 的左、右导数 $L(t)$ 与 $R(t)$ 均存在，且
$$
L(t)-R(t)=t^2\frac{h_{11}h_{22}-h_{12}^2}{h_{11}+2h_{12}+h_{22}}(v_1-v_2)^2>0.
$$
当 $t\downarrow0$ 时，$(L(t)-R(t))/t^2\to 10AD/(5A+D)$，其中 $A$ 和 $D$ 分别是接触剖面的锚点尺度系数与径向系数。故接触点有一阶导数，而一阶导数在该点的两个单侧导数不同。
:::

::: proof
局部最优点在 $W\le W_*(t)$ 时沿光滑的对角驻点支变化，在阈值以上沿光滑的自由驻点支变化。两支在接触点重合。设 $e=(1,1)^\mathsf{T}$，$g=\partial_W\nabla_z F$ 在该点取值，对角支的导数为 $de$。对驻点方程求导得到 $Hv+g=0$ 和 $e^\mathsf{T}(Hde+g)=0$，即等式约束最优性条件的线性化。 [Boyd 与 Vandenberghe，第 10.1.1 节](https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf#page=536)

在两支上分别对一阶导数公式求导，得到 $L-R=t^2g^\mathsf{T}(de-v)$。对角基准项与对 $W$ 的二阶偏导项相消。代入上述两个驻点方程得到分式。深度 Hessian 趋于 $\operatorname{diag}(10A,2D)$，自由支导数趋于 $(0,1)$。由 $A,D>0$ 可知归一化极限为正。 完整证明由 Lean 内核检查。
:::

跳跃是在固定正尺度 $t$ 时对偏移 $W$ 求导得到的，结论适用于径向根模型的局部接触区间。

### 实际最优深度附近的误差

在正尺度下，标量试探点的深度可以与实际最优深度不同。在径向根的接触区间固定权重 $(1,0,t^5)$，记 $z_*=(r_*,q_*)$ 为实际最优点的缩放深度，$Q$ 为联合 Hessian 下确界，$\mu$ 为 [@thm-app-m-nyman-moving-cap-multiplier] 的接触乘子。对可行缩放深度 $z=(r,q)$，记 $\widehat H(z)$ 为在该深度对上遍历单位方向所得的 Hessian 最小值。沿用接触剖面的系数 $A,D$。

::: {.theorem #thm-app-m-nyman-actual-depth-error title="达到 Hessian 最小值的深度附近的有限尺度误差" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactNearMinimizer.moving_cap_near_minimum_depth_error"}
对每个 $\eta>0$，存在 $(k,k)$ 的深度邻域和 $\alpha>0$，使得 $(t,W)$ 充分接近 $(0,k)$ 且 $t>0$ 时有如下结论。对深度邻域内的可行 $z$，$\widehat H(z)$ 可以达到，且
$$
\left|\frac{\widehat H(z)-Q}{t^2}-\mu(q-r)-5A(r-r_*)^2-D(q-q_*)^2\right|
\le\eta\big((r-r_*)^2+(q-q_*)^2\big).
$$
对任意单位方向的可行样本，如果 Hessian 值 $H<Q+\alpha t^2$，则
$$
\frac{H-Q}{t^2}\ge \mu(q-r)+(5A-\eta)(r-r_*)^2+(D-\eta)(q-q_*)^2.
$$
:::

::: proof
方向的精确约化把 $(\widehat H(z)-Q)/t^2$ 写成约化剖面之差。约束切向的驻点条件与互补松弛给出一阶项 $\mu(q-r)$。深度 Hessian 趋于 $\operatorname{diag}(10A,2D)$，故两深度对之间整条线段上的 Hessian 偏差给出统一的泰勒余项。 [Boyd 与 Vandenberghe，第 9.1.2 节](https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf#page=473)

有限尺度定位把低超额样本放入该深度邻域。接触附近的标量最小值有正下界，因而可固定充分小的 $\alpha$。用单位方向上的最小值给原样本作下界，即得任意方向的估计。完整证明由 Lean 内核检查。见 [@thm-app-m-nyman-finite-scale-localization]。
:::

取 $\eta<\min(5A,D)$，归一化的 Hessian 超额便直接控制深度误差平方。上限有效且 $\mu>0$ 时，乘子项还控制内侧松弛量 $q-r$。沿有效边界移动时乘子项为零，二次项仍控制切向位移。结论适用于指定权重下径向根附近的接触区间。

### 深度与方向的联合误差

在同一上限和正尺度下，取一组联合最优解，记其缩放深度为 $z_*=(r_*,q_*)$，单位方向为 $d_*$。对样本方向 $d$，设 $b=\det(d_*,d)/t$。$b^2$ 是样本方向与最优直线的夹角正弦平方除以 $t^2$。记 $G_0$ 为接触处方向 Hessian 的均值与半间隙两条对角项之差在零尺度下的正极限。

::: {.theorem #thm-app-m-nyman-actual-joint-error title="达到 Hessian 最小值时的深度与方向联合误差" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactJointDirection.moving_cap_joint_depth_direction_error"}
对每个 $\eta>0$，存在 $R,\alpha>0$，深度邻域取 $\max(|r-k|,|q-k|)<R$。当 $(t,W)$ 充分接近 $(0,k)$ 且 $t>0$ 时，存在达到最小值的 $(z_*,d_*)$，其接触乘子为 $\mu$。对邻域内满足 $r\le q$ 的 $z=(r,q)$，还原所得深度 $(1-t(q+r),1-t(q-r))$ 可行。对任意单位方向 $d$，该处的实际 Hessian 值 $H$ 满足
$$
\left|\frac{H-Q}{t^2}-\mu(q-r)-5A(r-r_*)^2-D(q-q_*)^2-G_0b^2\right|
\le\eta\big((r-r_*)^2+(q-q_*)^2+b^2\big).
$$
每个满足 $H<Q+\alpha t^2$ 的可行样本，其缩放深度均在同一邻域内，并满足上述估计。
:::

::: proof
固定深度时，方向 Hessian 超出方向最小值的部分，等于特征值间隔乘以样本方向与该深度处最优直线的夹角正弦平方。混合项是光滑函数的 $t^2$ 倍，特征值间隔趋于 $G_0>0$。最优单位方向可以选为反对角单位方向加上光滑修正的 $t^2$ 倍。固定 $(t,W)$ 时，把参考方向从 $z_*$ 移到 $z$，它与 $d$ 的原始行列式改变量至多为 $Ct^2\|z-z_*\|$。除以 $t$ 后该改变量至多为 $Ct\|z-z_*\|$，据此控制在 $z_*$ 计算角度平方项时的误差。深度估计和有限尺度阈值来自 [@thm-app-m-nyman-actual-depth-error]。见 [Zhu、Argentati 与 Knyazev，公式 (3.1)](https://arxiv.org/abs/1207.3240)。
:::

取 $\eta<\min(5A,D,G_0)$，归一化超额就同时控制深度误差平方和除以 $t^2$ 的角度正弦平方。同一上限乘子还给出 $\mu(q-r)$ 的界。结论适用于权重 $(1,0,t^5)$ 的径向根接触区间，最优单位方向的两个符号都适用。

### 近最优样本的体积

联合误差估计也控制低于给定 Hessian 阈值的样本体积。沿用径向根 $\rho$、上限 $c=\rho/(1-tW)$ 和权重 $(1,0,t^5)$。记 $V_{t,W}(\varepsilon)$ 为满足 $H<Q+\varepsilon t^2$ 的可行样本体积。原始有序深度对采用普通 Lebesgue 测度，单位圆采用总长为 $2\pi$ 的弧长测度。

::: {.theorem #thm-app-m-nyman-contact-sublevel-volume title="跨越上限接触时的近最优体积" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactSublevelVolume.moving_cap_sublevel_volume"}
对任意相对容差 $\eta>0$，存在 $\beta>0$。当 $(t,W)$ 充分接近 $(0,k)$ 且 $t>0$ 时，可按 [@thm-app-m-nyman-actual-joint-error] 选取一个达到最小值的样本。记其余量为 $s=q_*-r_*\ge0$，上限乘子为 $\mu\ge0$，且 $\mu s=0$。令 $a=5AD/(5A+D)$。对每个 $0<\varepsilon<\beta$，令 $w=\sqrt{\varepsilon/a}$、$\lambda=\mu w/\varepsilon$、$\sigma=s/w$。则
$$
\begin{aligned}
V_{\rm ref}
  &=\frac{4\pi t^3\varepsilon w}{\sqrt{(5A+D)G_0}}\,
    J(\lambda,\sigma),&
J(\lambda,\sigma)&=\int_{-\sigma}^{\infty}(1-v^2-\lambda v)_+\,dv,\\
(1-\eta)_+ V_{\rm ref}&\le V_{t,W}(\varepsilon)
  \le (1+\eta)V_{\rm ref}.
\end{aligned}
$$
:::

::: proof
在缩放深度中取中心化法向位移 $u=q-r-s$，对切向位移配方。这一换元保持面积，法向二次项系数化为 $a$。固定 $u$ 后，切向和角度变量构成椭圆，其面积为 $\pi(\varepsilon-\mu u-au^2)_+/\sqrt{(5A+D)G_0}$。在 $u\ge-s$ 上代入 $u=wv$。

深度重建的行列式绝对值为 $2t^2$。以最优方向为基准，角度坐标 $b=\sin(\theta)/t$ 覆盖两段圆弧，合计密度为 $2t/\sqrt{1-t^2b^2}$。在次水平集所在区域，这个密度与 $2t$ 的比一致接近一。联合误差估计把实际次水平集夹在两个相对阈值接近的模型次水平集之间。向最优解收缩保持可行半空间，三维体积乘以收缩比例的立方。这使阈值变化的相对影响在乘子和余量变化时仍能得到统一控制。完整证明由 Lean 内核检查。
:::

上限活跃时 $\sigma=0$。设 $u_0>0$ 满足 $u_0^2+\lambda u_0=1$，在 $0<v<u_0$ 积分得到 $J(\lambda,0)=u_0/2+u_0^3/6$。当 $\lambda\to\infty$ 时，$u_0\to0$ 且 $\lambda u_0=1-u_0^2\to1$，故 $J(\lambda,0)\sim1/(2\lambda)$。上限不活跃时 $\lambda=0$，令 $m=\min(\sigma,1)$，在 $-m<v<1$ 积分得到 $J(0,\sigma)=2/3+m-m^3/3$。接触处取值 $2/3$，当 $\sigma\ge1$ 时，对完整法向区间上的椭圆截面积分所得的取值为 $4/3$。这些因子都适用于同一个径向根接触模型。估计允许 $t$、$W-k$ 和 $\varepsilon$ 同时趋于零。

### 松弛量的条件分布

次水平集体积给出可供采样的总质量。要描述这部分质量集中在哪里，沿用同一测度，并以 $H<Q+\varepsilon t^2$ 为条件。对采样深度 $0<u_1<u_2\le1$，缩放后的松弛量为 $q-r=(1-u_2)/t$。

::: {.theorem #thm-app-m-nyman-contact-slack-distribution title="跨越上限接触时的条件松弛量分布" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactSlackDistribution.moving_cap_slack_distribution"}
沿用 [@thm-app-m-nyman-contact-sublevel-volume] 的径向根、上限、权重和样本测度。对每个 $\eta>0$，存在 $\beta>0$，使得当 $(t,W)$ 充分接近 $(0,k)$ 且 $t>0$ 时，可选取一个达到下确界的极小点，适用于所有 $0<\varepsilon<\beta$。记 $s=q_*-r_*$，以 $\mu$ 表示约化剖面在该点对缩放平均亏量 $q$ 的偏导数，则 $s,\mu\ge0$ 且 $\mu s=0$。对每个这样的 $\varepsilon$，在此极小点按 [@thm-app-m-nyman-contact-sublevel-volume] 定义 $a,w,\lambda,\sigma$。令 $P$ 为条件样本测度下 $v=(q-r-s)/w$ 的分布。令 $P_{\rm ref}$ 的密度为
$$
\frac{(1-v^2-\lambda v)_+\mathbf 1_{\{v>-\sigma\}}}{J(\lambda,\sigma)}.
$$
两种分布的归一化质量均有限且为正。对任意 Borel 集 $E\subseteq\mathbb R$，都有
$$
|P(E)-P_{\rm ref}(E)|\le\eta.
$$
:::

::: proof
将上下两个比较次水平集都与同一事件 $E$ 的原像相交。角向截面仍然关于原点对称，因此角向雅可比的上下界继续适用。对参考次水平集，给定松弛量时的椭圆截面积给出其边缘密度。用下比较测度除以上比较测度的总质量，所得测度同时受两个归一化分布支配。在 $E$ 及其补集上使用这一界。即使 $J(\lambda,\sigma)$ 很小，相对体积估计仍保证该共同测度的总质量接近一。完整证明由 Lean 内核检查。
:::

估计适用于给定上限与权重在接触点的两侧，事件可以随参数变化。参考剖面保留了变化的乘子和松弛量，因此分布形状可以随阈值减小而变化。

### 深度与有符号方向的联合分布

松弛量只记录深度对的一个组合。要控制同时依赖深度和方向的事件，保留两个缩放深度，并用极小方向作为角度原点。

::: {.theorem #thm-app-m-nyman-contact-signed-joint-distribution title="接触附近深度与有符号方向的联合分布" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/SignedJointDistribution.moving_cap_signed_joint_distribution"}
沿用 [@thm-app-m-nyman-contact-sublevel-volume] 的径向根、上限、权重和样本测度。对每个 $\eta>0$，存在 $\beta>0$，使得在 $(0,k)$ 附近每个 $t>0$ 的参数点，都可选取一个达到下确界 $Q$ 的极小点，适用于所有 $0<\varepsilon<\beta$。记其缩放深度为 $(r_*,q_*)$，单位方向为 $d_*$，乘子为 $\mu$，满足 $\mu\ge0$、$q_*-r_*\ge0$ 和 $\mu(q_*-r_*)=0$。

以 $H<Q+\varepsilon t^2$ 为条件，观测样本的缩放深度 $(r,q)$ 和坐标 $b=\det(d_*,d)/t$，其中 $d$ 是样本的单位方向。令 $P$ 为此条件联合分布，令 $P_{\rm ref}$ 为以下集合上的归一化 Lebesgue 测度。

$$
\left\{(r,q,b)\colon r\le q,\quad
\mu(q-r)+5A(r-r_*)^2+D(q-q_*)^2+G_0b^2<\varepsilon\right\}.
$$

两种归一化质量均有限且为正。对每个 Borel 事件 $E\subseteq\mathbb R^3$，都有 $|P(E)-P_{\rm ref}(E)|\le\eta$。
:::

::: proof
在 $|tb|<1$ 内，反射 $\theta\mapsto\pi-\theta$ 保持有符号正弦。因此，只通过 $b$ 表达的角度条件在两段逆像圆弧上具有相同的弧长。将任意联合事件的原像与上下比较次水平集相交，再由深度和角度的雅可比得到共同的上下测度界。向极小点收缩可控制两个总质量的比率，因此即使条件事件的总质量趋于零，归一化误差也保持一致可控。完整证明由 Lean 内核检查。
:::

联合事件可以依赖 $b$ 的符号。参考集合随极小点、乘子与阈值变化，结论适用于指定的上限和权重在接触点两侧的局部范围。

当 $|tb|<1$ 时，有符号正弦读数在整个圆周上有两个不同的逆像角。在有限阈值处，Hessian 条件逐一检验这两个角。每个分支仅在还原后的样本满足原来的深度与 Hessian 条件时贡献密度。

::: {.theorem #thm-app-m-nyman-contact-signed-density title="有限阈值下的精确有符号密度" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactSignedDensity.moving_cap_contact_signed_density"}
取 $t>0$、权重 $(1,0,t^5)$、上限 $c\in[0,1]$ 和单位参考方向 $d_0$。把原始深度与角度测度限制到 $H<L$，其中 $L$ 为实数阈值，读出缩放深度 $(r,q)$ 以及 $b=\det(d_0,d)/t$，其中 $d$ 是样本方向。在 $|tb|<1$ 上，把深度还原为 $u=1-t(q+r)$、$v=1-t(q-r)$。在两个逆像角 $\arcsin(tb)$ 和 $\pi-\arcsin(tb)$ 处，若 $0<u<v\le1$ 且 $H<L$，则分别把 $I_+$ 和 $I_-$ 置为一，否则置为零。未归一化推前测度相对于 $(r,q,b)$ 上的 Lebesgue 测度，在 $|tb|<1$ 上的密度为

$$
\frac{2t^3}{\sqrt{1-(tb)^2}}(I_++I_-)
$$

在该范围之外密度为零。条件事件的质量有限且为正时，除以该质量即得条件密度。
:::

::: proof
深度逆变换的雅可比绝对值为 $2t^2$。在 $|\sin\theta|=1$ 的两个端点处分开圆周，端点的角度测度为零。每段开弧都双射到 $|tb|<1$，对应的逆导数绝对值均为 $t/\sqrt{1-(tb)^2}$。分别对两段弧施加条件，再把所得测度相加。完整证明由 Lean 内核检查。
:::

当移动上限 $c=\rho/(1-tW)$ 有定义且落在 $[0,1]$ 内时，取 $d_0=d_*$ 与 $L=Q+\varepsilon t^2$，即得上文联合分布所用条件事件的密度。两个分支对二次型阈值的判断可以不同。取单位参考方向 $(1,0)$，在方向分量 $(x,y)$ 上考虑二次型 $2xy$。当 $t=1$、$b=1/2$ 时，两逆像方向的 $y$ 均为 $1/2$，而 $x=\pm\sqrt3/2$，恰有一个方向满足严格阈值 $2xy<0$。锚定 Hessian 的密度公式使用其实际的两个指示函数。

移动上限模型中的 Hessian 本身也会给出不同的分支判定。给定参考方向，从两个严格可行的深度对中选一个即可构造见证。

::: {.theorem #thm-app-m-nyman-contact-branch-disagreement title="逆像角在正体积集合上的判定分歧" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactBranchDisagreement.moving_cap_contact_branches_disagree"}
沿用移动上限定律的径向根 $\rho$ 与接触半间距 $k$。取 $W=k$、上限 $c=\rho/(1-tk)$ 和权重 $(1,0,t^5)$。对任意固定的 $h>0$，所有充分小的 $t>0$ 对每个单位参考方向 $d_0$ 都有下述性质。

在两个缩放深度对 $(k,k+h)$ 与 $(k,k+2h)$ 中，至少可选一对。取两个逆像角 $\arcsin(t)$ 与 $\pi-\arcsin(t)$ 的方向 Hessian 值的中点 $L$。这两个逆像角都对应 $b=1$。此时 $L>Q$，且恰有一个分支满足阈值 $L$ 所对应原始深度与 Hessian 条件的缩放样本集合具有正 Lebesgue 测度。
:::

::: proof
令 $D_i$ 为第 $i$ 个深度处 Hessian 的均值方向对角元减去间距方向对角元，$B_i$ 为混合项。两个 $D_i$ 均趋于 $G_0>0$。缩放行列式 $t^{-2}(D_1 B_2-D_2 B_1)$ 的极限为
$$
\frac{G_0kh\rho(-76+106\rho-72\rho^2)}{2(1-\rho)^2}<0.
$$
若两个反射角在两个深度处均给出相等的值，则参考方向在均值与间距基中的坐标 $(u,v)$ 必须满足 $uv=v^2-u^2=0$，这与 $u^2+v^2=1$ 矛盾。中点在严格可行的样本处分开两个 Hessian 值。两个严格不等式在一个开邻域中仍成立，该邻域的体积为正。完整证明由 Lean 内核检查。
:::

$L$ 的选取依赖尺度、参考方向和所选深度。

### 有符号坐标下的预指定阈值

有符号密度按给定的条件阈值计算两个分支的判定。在名义偏移 $W=k$ 的移动上限模型中，只要同一深度处的两个单位方向值严格夹住阈值，就能保证分支判定发生分歧。

::: {.theorem #thm-app-m-nyman-contact-prescribed-branch-disagreement title="预指定阈值下的正体积分歧" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactPrescribedBranchDisagreement.moving_cap_contact_prescribed_branch_disagreement"}
固定径向根与接触半间距 $k$。取 $W=k$、上限 $c=\rho/(1-tk)$ 和权重 $(1,0,t^5)$。存在 $\beta>0$ 及一个共同的充分小正尺度范围，使每个单位参考方向 $d_0$ 都有以下性质。

给定阈值 $L$。若在同一个可行深度对 $0<u<v\le1$ 处，两个单位方向给出的 Hessian 值分别严格低于与高于 $L$，则在 $|tb|<1$ 的有符号样本 $(r,q,b)$ 中，恰有一个逆像角 $\arcsin(tb)$ 或 $\pi-\arcsin(tb)$ 通过深度与 Hessian 条件的集合具有正 Lebesgue 测度。每个 $0<\varepsilon<\beta$ 对应的 $L=Q+\varepsilon t^2$ 也满足此结论。
:::

::: proof
将深度对移到严格可行域内，两个 Hessian 严格不等式仍成立。固定上限后，方向 Hessian 对深度实解析。前面的中点定理给出一处非零反射差，所以由解析恒等定理，在夹住阈值的开深度集合内也有一处反射差非零。

在该深度处，两个分支在参考标架中的值为 $A+B\cos(2\theta)\pm C\sin(2\theta)$，其中 $C\ne0$。记 $S=B^2+C^2$ 与 $\ell=L-A$，严格夹逼给出 $\ell^2<S$。取 $x=\ell B/S$、$y=\sqrt{1-x^2}$，则 $C^2 y^2-(\ell-Bx)^2=C^2(1-\ell^2/S)>0$。令 $x=\cos(2\theta)$、$y=\sin(2\theta)$，其中 $0<\theta<\pi/2$。对应读数 $b=\sin(\theta)/t$ 处，阈值严格分开两个分支，且在该点的一个开邻域内仍严格分离。

在达到下确界的深度处，极小方向的值低于 $Q+\varepsilon t^2$。其垂直方向的 Hessian 超额有严格为正的统一下界，所以在共同的小尺度范围内也给出高于阈值的方向。完整证明由 Lean 内核检查。
:::

结论覆盖严格介于 $Q$ 与达到下确界的深度处较大方向特征值之间的所有阈值。

### 固定缩放超额时的分歧体积

::: {.theorem #thm-app-m-nyman-contact-branch-disagreement-volume title="角分支判定分歧的线性体积界" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactBranchDisagreementVolume.moving_cap_contact_branch_disagreement_volume"}
沿用径向根、名义偏移 $W=k$、上限 $c=\rho/(1-tk)$ 和权重 $(1,0,t^5)$。对每个充分小的固定 $\varepsilon>0$ 和任意充分小的 $t>0$，上限模型的下确界 $Q$ 可达到。对每个达到下确界的参考方向，令 $E_{t,\varepsilon}$ 为有符号坐标 $|tb|<1$ 中、恰有一个逆像角通过阈值 $L=Q+\varepsilon t^2$ 所对应深度与 Hessian 条件的集合。深度条件为 $0<r\le q$ 和 $t(r+q)<1$，对应实际深度 $(1-t(q+r),1-t(q-r))$。其在 $(r,q,b)$ 中的 Lebesgue 体积满足 $c_\varepsilon t\le\operatorname{vol}(E_{t,\varepsilon})\le C_\varepsilon t$，其中 $c_\varepsilon,C_\varepsilon>0$。
:::
::: proof
固定深度，减去 $Q$ 后除以 $t^2$。公共偶项为 $P(b)=a+d b^2$，在局部化的深度内 $d$ 有统一正下界。相反的奇项为 $t b\sqrt{1-(tb)^2}$ 乘以有界系数。分歧点到 $P(b)=\varepsilon$ 的根的距离为 $O(t)$，无实根时到零的距离为 $O(t)$。在一块严格可行的深度区域内，余量 $\varepsilon-P(0)$ 和奇项系数的绝对值有正下界，$d$ 有有限上界。正交点与零隔开，且附近有长度下界为 $t$ 的正倍数的分歧区间。沿深度积分得到体积界。极小方向取两个符号时给出相同的分支判定。
:::

::: {.theorem #thm-app-m-nyman-contact-branch-disagreement-coefficient title="分歧体积的主阶系数" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactBranchDisagreementCoefficient.moving_cap_contact_branch_disagreement_coefficient"}
沿用同一模型，对每个充分小的 $t$ 任取一个达到下确界的参考方向。令 $A=\operatorname{anchorScaleCoefficient}(\rho,1)$、$D=\operatorname{radialCoefficient}(\rho,\rho,1)$、$B=\operatorname{leadingGap}(\rho,1)$ 和 $G_0=\operatorname{jointSeparation}(\rho,(0,k,k))$。记 $F(r,q)=A(r^2-k^2)+D(q-k)^2+B/r^3-B/k^3$，$c_0(r,q)=-r\rho(q-k)(-76+106\rho-72\rho^2)/(2(1-\rho)^2)$。对每个充分小的固定 $\varepsilon>0$，所有这样的选择给出同一严格为正的极限
$$
\lim_{t\downarrow0}\frac{\operatorname{vol}(E_{t,\varepsilon})}{t}
=\int_{\{0<r\le q,\ F(r,q)<\varepsilon\}}\frac{4|c_0(r,q)|}{G_0}\,dr\,dq>0.
$$
若 $f_{t,\varepsilon}(r,q)$ 是集合 $\{b:(r,q,b)\in E_{t,\varepsilon}\}$ 的 Lebesgue 测度除以 $t$，$f_\varepsilon$ 是将上式被积函数在积分域外置零后的函数，则 $f_\varepsilon$ 可积，$f_{t,\varepsilon}$ 在充分小的 $t>0$ 时可积，且 $\int |f_{t,\varepsilon}-f_\varepsilon|\,dr\,dq\to0$。
:::
::: proof
极限余量 $\varepsilon-F$ 为正时，将阈值方程平方得到关于 $b^2$ 的二次方程。两个端点的正平方根之差给出正半轴上的宽度，反射给出另一半。总宽度除以 $t$ 后趋于 $4|c_0|/G_0$。极限余量为负时，两个检验最终都不通过。由于 $D>0$，等值集 $F=\varepsilon$ 在每个 $r>0$ 上至多有两个 $q$ 值，所以深度测度为零。统一的局部化估计和线性宽度界使切片长度与绝对误差都可用支配收敛积分。体积下界给出严格正性。
:::

取 $t\downarrow0$ 时固定 $\varepsilon$，体积按有符号坐标中的 Lebesgue 测度计算。

### 活跃侧的三角分布极限

在接触曲线下方，乘子决定了能观察到松弛量的尺度。用 $d=W_*(t)-W$ 表示偏移坐标上的正距离。

::: {.theorem #thm-app-m-nyman-active-contact-slack-distribution title="上限活跃时松弛量的三角分布近似" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ActiveContactSlackDistribution.moving_cap_active_slack_distribution"}
沿用 [@thm-app-m-nyman-contact-slack-distribution] 的径向根、上限、权重和样本测度。令 $a=5AD/(5A+D)>0$。存在一条在零点为 $C^2$ 的曲线 $W_*$，满足 $W_*(0)=k$。对每个 $\eta>0$，存在 $\beta>0$，使得 $(t,W)$ 充分接近 $(0,k)$ 且 $t>0$、$d>0$ 时，可选同一个达到下确界的极小点，适用于所有 $0<\varepsilon<\beta$ 的阈值。该极小点的松弛量为零，乘子满足 $\mu\ge ad$。以 $H<Q+\varepsilon t^2$ 为条件限制原样本测度，并观测 $z=\mu(1-u_2)/(t\varepsilon)$，其中 $u_2$ 是样本的上深度。令 $\lambda=\mu/\sqrt{a\varepsilon}$。当 $\lambda\ge1$ 时，条件事件的质量有限且为正。对任意 Borel 事件 $E$，都有
$$
\left|\Pr(z\in E\mid H<Q+\varepsilon t^2)
-\int_{E\cap(0,1)}2(1-z)\,dz\right|
\le \eta+\frac{2}{3\lambda^2}.
$$
条件 $\varepsilon\le ad^2$ 保证 $\lambda\ge1$，并将误差控制在 $\eta+2\varepsilon/(3ad^2)$ 以内。
:::

::: proof
对同一个极小深度对，[@thm-app-m-nyman-moving-cap-multiplier] 的乘子估计给出 $\mu\ge ad$。若 $\varepsilon\le ad^2$，由此得 $\lambda\ge1$ 且 $\lambda^{-2}\le\varepsilon/(ad^2)$。对任意 $\lambda\ge1$，用 $z=\lambda v$ 换元后，[@thm-app-m-nyman-contact-slack-distribution] 的参考分布在 $z>0$ 上的高度正比于 $(1-z-z^2/\lambda^2)_+$。这个高度由 $(1-z)_+$ 从上方控制，两个积分相差至多 $1/(3\lambda^2)$。上方高度的质量为 $1/2$，故归一化后两种分布对任意事件的概率相差至多 $2/(3\lambda^2)$。用同一换元变换实际分布，保留其 $\eta$ 误差。完整证明由 Lean 内核检查。
:::

三角分布极限适用于逼近接触点且 $\varepsilon/d^2\to0$ 的活跃侧路径。对于跨越接触点的一般路径，参考密度仍由乘子和松弛量决定。

### 活跃侧的联合分布极限

三角分布给出了松弛量的边缘分布。联合分布还描述松弛量与有符号角坐标、深度加权中心之间的关系。松弛量越大，后两个坐标所占的圆盘截面越小。

::: {.theorem #thm-app-m-nyman-contact-active-joint-distribution title="活跃侧的完整联合分布" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ActiveContactJointDistribution.moving_cap_active_joint_distribution D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ActiveContactJointDistribution.active_joint_reference_distance"}
沿用 [@thm-app-m-nyman-contact-signed-joint-distribution] 的径向根、上限、权重、样本测度及条件事件。存在一条在零点二阶连续可微的接触曲线 $W_*$，满足 $W_*(0)=k$。在 $(0,k)$ 附近且 $t>0$ 时，达到下确界的极小点共有同一个深度对，其较大深度恰在 $W\le W_*(t)$ 时等于 $1$。记 $d=W_*(t)-W$、$C=5A+D$、$a=5AD/C$。对每个 $\eta>0$，可选取 $(0,k)$ 的一个邻域和一个上界 $\beta>0$。在该邻域每个 $t>0$ 且 $d>0$ 的参数点，可选取一个极小点，使 $r_*=q_*$、$\mu\ge ad$，且适用于所有 $0<\varepsilon<\beta$。

沿用有符号联合分布的方向坐标 $b=\det(d_*,d_{\rm sample})/t$。用下列坐标读出样本。
$$
Z=\frac{\mu(q-r)}{\varepsilon},\qquad
X=\sqrt{\frac C\varepsilon}\left(r-r_*+\frac D C(q-r)\right),\qquad
Y=\sqrt{\frac{G_0}{\varepsilon}}\,b.
$$
令 $K_\alpha=\{(Z,X,Y):Z\ge0,\ X^2+Y^2+Z+\alpha Z^2<1\}$，其中 $\alpha=a\varepsilon/\mu^2$。该仿射坐标变换是双射，体积因子为 $J=(\mu/\varepsilon)\sqrt{C/\varepsilon}\sqrt{G_0/\varepsilon}$。移动参考测度经此变换推前后，等于 $K_\alpha$ 上 Lebesgue 测度的 $J^{-1}$ 倍。对任意 Borel 事件，实际分布与 $K_\alpha$ 上归一化 Lebesgue 测度的概率差绝对值至多为 $\eta$，与 $K_0$ 上归一化 Lebesgue 测度的概率差绝对值至多为 $\eta+\alpha s^2(3-s)/3$，其中 $s=2/(1+\sqrt{1+4\alpha})$。实际分布和两种参考分布的归一化质量均有限且为正。在 Borel 事件 $S=K_0\setminus K_\alpha$ 上，截断参考概率为零，固定参考概率为 $\Delta=\alpha s^2(3-s)/3$，实际概率落在 $[0,\min(1,\eta)]$ 内。固定参考概率减去实际概率所得的有符号差介于 $\Delta-\min(1,\eta)$ 与 $\Delta$。差的绝对值介于 $\max(0,\Delta-\eta)$ 与 $\max(\Delta,\min(1,\eta)-\Delta)$。概率误差还以 $\eta+2\alpha/3$ 和 $\eta+2\varepsilon/(3ad^2)$ 为上界。若记 $\lambda=\mu/\sqrt{a\varepsilon}$，则 $\alpha=\lambda^{-2}$，而 $\lambda\ge1$ 等价于 $\varepsilon\le\mu^2/a$。因此 $\varepsilon\le ad^2$ 蕴含 $\lambda\ge1$。
:::

::: proof
仿射坐标变换把移动参考区域映到 $K_\alpha$，常数雅可比在归一化时约去。在高度 $Z=z$ 处，$K_\alpha$ 的截面为圆盘，在 $0\le z\le s$ 时面积为 $\pi(1-z-\alpha z^2)$，在 $s$ 以上面积为零。对截面积积分得到 $\pi s(4-s)/6$。两种参考分布的最大概率差由差集 $K_0\setminus K_\alpha$ 取得。该差集在固定参考分布下的概率为 $\alpha s^2(3-s)/3$，它与 $\alpha$ 的比值在 $\alpha\downarrow0$ 时趋于 $2/3$。对每个联合事件的原像应用有符号联合分布比较，再加上这一参考误差。完整证明由 Lean 内核检查。
:::

### 跨越接触点的联合分布

到接触曲线的有符号偏移可以与 Hessian 阈值的平方根同阶。考虑其缩放值趋向有限常数的路径。活跃侧的乘子压缩圆盘截面，内侧的松弛量在中心平面下方增添截面。

::: {.theorem #thm-app-m-nyman-contact-offset-joint-distribution title="有限接触偏移下的有符号联合分布" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactOffsetJointDistribution.moving_cap_contact_offset_joint_distribution D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactOffsetJointDistribution.contact_offset_reference_distance D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactOptimizerInvariantLaw.moving_cap_contact_observation_independent D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactOptimizerInvariantLaw.moving_cap_contact_offset_law_every_optimizer"}
沿用有符号联合分布的权重、上限和条件样本测度。记 $C=5A+D$、$a=5AD/C$，并记 $s_*=q_*-r_*$ 为达到下确界的深度对的松弛量。接触曲线 $W_*$ 在零点二阶连续可微，满足 $W_*(0)=k$。在 $(0,k)$ 附近且 $t>0$ 时，极小点的深度对相同，其较大深度恰在 $W\le W_*(t)$ 时等于 $1$。

沿一条满足 $(t,W,\varepsilon)\to(0,k,0)$ 且最终有 $t,\varepsilon>0$ 的路径，设 $(W-W_*(t))/\sqrt{\varepsilon}\to\kappa\in\mathbb R$。对有序样本深度 $u,v$，取 $r=(v-u)/(2t)$、$q=(1-(u+v)/2)/t$，极小点的深度采用同样缩放。在下列坐标中读出样本。
$$
U=\sqrt{a/\varepsilon}(q-r-s_*),\qquad
X=\sqrt{C/\varepsilon}\,\frac{5A(r-r_*)+D(q-q_*)}{C},\qquad
Y=\sqrt{G_0/\varepsilon}\,b.
$$
给定任意容差 $\eta>0$，路径上充分靠近极限的每一点都存在达到下确界的极小点。在这些点上，对每个这样的极小点和每个 Borel 事件，其条件概率与下列区域上的均匀概率相差至多 $\eta$。
$$
R(c)=\{U\ge-\max(c,0),\quad X^2+Y^2+U^2+2\max(-c,0)U<1\},
\qquad c=\sqrt a\,\kappa .
$$
在 $(0,k)$ 附近且 $t>0$ 时，所有极小方向均落在同一条直线上。对任意阈值，在上述坐标中得到的未归一化样本测度与所选择的极小点无关。比较所需的归一化质量均有限且为正。$R(c)$ 与 $R(0)$ 上两种分布的最大概率差绝对值由两层区域的差集取得。对 $c\le0$，令 $\ell=-2c$、$h=(\sqrt{\ell^2+4}-\ell)/2$，该差为 $1-h(3+h^2)/4$。对 $c\ge0$，令 $m=\min(c,1)$，该差为 $(3m-m^3)/(2+3m-m^3)$。因此接触处的误差为零，$c\ge1$ 时等于 $1/2$，而 $c$ 从任一侧趋于零时，误差与 $|c|$ 的比值趋于 $3/2$。
:::

::: proof
对两个深度配方得到上述坐标。常数雅可比在参考测度归一化时约去。乘子和松弛量在此坐标中变成 $\ell_\varepsilon=\mu/\sqrt{a\varepsilon}$ 与 $\delta_\varepsilon=s_*\sqrt{a/\varepsilon}$，满足 $\ell_\varepsilon\delta_\varepsilon=0$，所以移动区域为 $R(\delta_\varepsilon-\ell_\varepsilon/2)$。一致乘子估计和深度亏损估计给出该参数的极限 $\sqrt a\,\kappa$。沿轴向积分圆盘面积，得到两侧的体积公式。区域嵌套且体积连续为正，所以归一化概率在所有事件上一致收敛。取极限前应用有符号实际分布比较。在共同的极小深度处，正的角向分离系数迫使两个极小方向的行列式为零。若参考方向取反，同一圆周参数对应的样本方向也取反，方向 Hessian 和有符号行列式都保持原值。因此同一个条件事件和同一个坐标读数给出相同的推前测度。若 $c<0$，换元 $Z=(-2c)U$ 得到活跃侧的参考区域，其中 $\alpha=(-2c)^{-2}$。完整证明由 Lean 内核检查。
:::

## 任意上限路径下的深度定位

沿用 [@thm-app-m-nyman-all-path-weak-gap] 的 $W(t)$、$P_{\mathrm{gap}}$ 和权重。令 $z(w)$ 为 [@thm-app-m-nyman-optimal-profile-half-gap] 中的标量最优点。

::: {.theorem #thm-app-m-nyman-all-path-localization title="任意上限路径下的 Hessian 样本深度" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/AllPathSampleLocalization.all_path_near_minimizers_localize"}
设 $t\downarrow0$ 且 $c(t)\to\rho$。取任意最终可行的样本路径，其深度满足 $0<u<v\le1$，方向为欧氏单位向量。令 $H(t)$ 为该样本的归一化方向 Hessian，$Q(t)$ 为同一上限下的下确界。若 $(H(t)-Q(t))/(t^2P_{\mathrm{gap}}(W(t)))\to0$，则
$$
\frac{v-u}{2t z(W(t))}\longrightarrow1,
\qquad
\frac{1-(u+v)/2-t\max(W(t),z(W(t)))}{t z(W(t))}
\longrightarrow0.
$$
:::

::: proof
取一条偏移在扩充实数中收敛的子列。在所选时刻之外，用同一区间的上限和可行的近极小样本延拓路径。有限偏移处的标量最优点为正且连续。偏移趋正无穷时，最优点最终为常数。当 $w<0$ 时，驻点方程给出 $(-w)z(w)^4=3b/(2D)-(A+D)z(w)^5/D$。因而当 $w\to-\infty$ 时，$(-w)^{1/4}z(w)\to(3b/(2D))^{1/4}$。所以 $t z(W(t))$ 在阈值下方等价于该区间的尺度乘以最优点系数。三个区间的定位定理都给出相同的相对极限。完整证明由 Lean 内核核验。
:::

这些极限适用于相对值定理中的振荡上限，也适用于反复回到某个有限偏移的路径。下文的有限尺度定位定理用上限、尺度和 Hessian 超额显式控制样本误差。见 [@thm-app-m-nyman-finite-scale-localization]。

## 标量试探点的相对误差

::: {.theorem #thm-app-m-nyman-relative-profile-stability title="标量半间距的尖锐相对稳定性" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/RelativeProfileStability.sharp_relative_profile_stability"}
沿用 [@thm-app-m-nyman-optimal-profile-half-gap] 中的剖面 $F_w$ 和正最优点 $z(w)$，其中 $A,b,D>0$。令 $P(w)=F_w(z(w))>0$、$r=y/z(w)$、$e=(F_w(y)-P(w))/P(w)$。对任意实数 $w$ 和 $y>0$，
$$
e \ge \frac{r^{-3}+3r-4}{4},
\qquad
(r-1)^2\le\frac{16}{9}e(1+e).
$$
对任意固定的 $r>0$，取 $y=r z(w)$。当 $w\to-\infty$ 时，相对超额趋于 $(r^{-3}+3r-4)/4$。取任意固定的 $r\ne1$ 即得系数 $1/4$ 的尖锐性。
:::

::: proof
在最优点减去逆立方项的切线，余项为 $(b/z^3)(r^{-3}+3r-4)$。其余切线余项非负。最优点的中心化径向项至多为 $2Dz(z-w)_+$，结合驻点方程得到 $P(w)\le4b/z^3$。恒等式 $r^{-3}+3r-4=(r-1)^2(3/r+2/r^2+1/r^3)$ 给出 $3(r-1)^2\le4re$。再用 $3r-4\le4e$ 得到平方误差界。当 $w<0$ 时，精确分子与分母除以 $b/z^3$ 后的修正项均与 $z^5$ 成正比，因此趋于零。完整证明由 Lean 内核核验。
:::

取 $A=b=D=1$，$r=1/2$ 与 $r=2$ 分别给出 $e\ge11/8$ 与 $e\ge17/32$。两条不等式在 $w\to-\infty$ 时都趋于等号。条件 $b>0$ 保证相对归一化所用的最小值为正。当 $b=0$ 且 $w=0$ 时，下确界为零且无法取得。条件 $D>0$ 使最优半间距在尖锐性极限中趋于零。当 $D=0$ 时，剖面与 $w$ 无关，$r=2$ 时的相对超额恒为 $29/20$。若要在有限尺度下控制 Hessian 样本误差，还需在相应归一化下估计实际 Hessian 与标量剖面之间的误差。

## 径向项的有限尺度误差

::: {.theorem #thm-app-m-nyman-finite-scale-radial title="中心化径向曲率的相对比较" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/FiniteScaleRadialComparison.finite_scale_radial_comparison"}
令 $\rho\in(0,1)$ 满足 $40-76\rho+53\rho^2-24\rho^3=0$。对 $0<c<1$ 和 $0<m\le1$，记 $d=\rho/c$、$z=\min(1,d)$。设
$$
f_c(m)=\frac{8-7cm+6c^2m^2}{2(1-cm)m^5},
\qquad R=(m-d)^2-(z-d)^2,
\qquad D=\frac{\rho(76-106\rho+72\rho^2)}{4(1-\rho)^2},
$$
则存在常数 $C\ge0$ 和 $\eta>0$，使得只要 $|c-\rho|+1-m<\eta$，就有
$$
R\ge0,\qquad |f_c(m)-f_c(z)-DR|\le C(|c-\rho|+1-m)R.
$$
:::

::: proof
$f_c(x)$ 与 $(x-d)^2$ 的导数含有共同因子 $x-d$。当 $m$ 与 $z$ 不同时，这个因子在两者之间的开区间内非零。柯西中值定理在同一个中间点比较两项的差值。所得系数在 $(c,x)=(\rho,1)$ 附近光滑，并在该点取值 $D$。中间深度与一的距离至多为 $\max(1-m,1-z)$，且 $1-z\le |c-\rho|/c$。局部 Lipschitz 界给出所述误差。当 $m=z$ 时，两项差值均为零。完整证明由 Lean 内核核验。
:::

代入 $m=1-tr$、$d=1-tw$，参照差值除以 $t^2$ 后为 $(r-w)^2-(-w)_+^2$。即使两个平方项近乎相消，误差仍由这一差值控制。取 $c=\rho/(1+s)$、$t=s^2$、$m=1-s^2$，偏移量为 $w=-1/s$，且 $R=s^3(2+s)$。

## 锚项的半隙与方向控制

::: {.theorem #thm-app-m-nyman-finite-scale-anchor title="锚 Hessian 的有限尺度双边估计" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/FiniteScaleAnchorComparison.finite_scale_anchor_comparison"}
令 $\rho$ 为上面三次方程的实根。该根唯一，且属于 $(0,1)$。取 $0<c<1$，令 $m$ 为平均深度，$g$ 为半隙，满足 $0\le g<m$ 与 $m+g\le1$。设 $E=|c-\rho|+1-m$，$A=(30\rho^2-33\rho+36)/(1-\rho)$，并用 $H_{\mathrm a}(c,m,g;d)$ 表示深度 $(m-g,m+g)$ 处沿方向 $d$ 的纯锚归一化直线 Hessian。存在对上述帽参数和深度统一的 $C\ge0$、$\kappa>0$ 和 $\eta>0$，使 $E<\eta$ 时，对每个欧氏单位方向 $d=(d_1,d_2)$ 都有
$$
H_{\mathrm a}(c,m,g;d)\ge f_c(m)+(A-CE)g^2+\kappa(d_1+d_2)^2.
$$
沿单位反对角方向 $d_-=(1,-1)/\sqrt{2}$，还有
$$
H_{\mathrm a}(c,m,g;d_-)\le f_c(m)+(A+CE)g^2.
$$
:::

::: proof
在正交归一的平均方向和半隙方向上，两个对角系数在参考点有严格正的差。配方后保留局部差的一半。混合项含因子 $g$，其系数在参考点为零。局部 Lipschitz 界和 $g\le1-m$ 控制半隙系数的误差。上界直接取反对角方向。完整证明由 Lean 内核核验。
:::

减去 $f_c(z)$ 后，径向比较与锚项估计给出纯锚中心化 Hessian 的主项 $DR+Ag^2$，系数误差至多为常数乘 $E(R+g^2)$。任意单位方向的下界还保留 $\kappa(d_1+d_2)^2$，上界用反对角方向取得。

## 碰撞附近的逆立方项

::: {.theorem #thm-app-m-nyman-finite-scale-gap title="逆立方 Hessian 的一致有限尺度估计" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/FiniteScaleGapComparison.finite_scale_gap_comparison"}
固定 $\rho\in(0,1)$，令 $b=(\rho^2-2\rho+4)/(4(2-\rho)(1-\rho))$。取 $0<c<1$、$0<u<v\le1$ 和 $s\in[0,1]$，令 $g=(v-u)/2$，$E=|c-\rho|+1-u$。用 $H_s(c,u,v;d)$ 表示沿方向 $d$ 的纯内项和纯外项归一化直线 Hessian 按 $s$ 与 $1-s$ 加权后的值。存在只依赖 $\rho$ 的 $C\ge0$ 和 $\eta>0$，使 $E<\eta$ 时，对每个欧氏单位方向 $d=(d_1,d_2)$ 都有
$$
\left|g^3 H_s(c,u,v;d)-b\left(1-\frac{(d_1+d_2)^2}{2}\right)\right|\le CE.
$$
:::

::: proof
把纯内项和纯外项的代价各写成光滑分子除以深度差。沿直线求二阶导并乘 $g^3$ 后，分子的二阶导数带因子 $g^2$，一阶导数带因子 $g$。剩余项为分子乘 $((d_2-d_1)/2)^2$。两种分子在碰撞点的值均为 $2b$。局部 Lipschitz 界和导数的算子范数界给出两种纯权重共有的误差界，凸组合保留此界。完整证明由 Lean 内核核验。
:::

逆三次方估计给出了方向损失的大小。低超额样本的锚项均值惩罚可以吸收这一损失。

## 方向控制与最优剖面试探

::: {.theorem #thm-app-m-nyman-finite-scale-weighted title="加权 Hessian 的有限尺度界" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/FiniteScaleWeightedComparison.finite_scale_weighted_comparison"}
令 $\rho$ 满足锚三次方程，并沿用上面的系数 $A$、$D$ 和 $b$。给定 $0<c<1$，取权重 $(1,\varepsilon s,\varepsilon(1-s))$，其中 $\varepsilon\ge0$、$0\le s\le1$。在半隙 $g>0$ 的可行深度 $(m-g,m+g)$ 处，令 $H$ 为归一化方向 Hessian 减去 $f_c(z)$ 的值，其中 $z=\min(1,\rho/c)$。设 $E=|c-\rho|+1-(m-g)$，$R=(m-\rho/c)^2-(z-\rho/c)^2$。存在仅依赖于 $\rho$ 的 $C\ge0$、$\kappa>0$ 和 $\eta>0$。若 $E<\eta$ 且 $H\le\kappa/4$，则对该欧氏单位方向 $d$ 有
$$
H\ge(1-CE)\left(Ag^2+DR+\frac{\varepsilon b}{g^3}\right)
  +\frac{\kappa}{2}(d_1+d_2)^2.
$$

取 $\varepsilon=t^5$，其中 $t>0$。设 $W=(1-\rho/c)/t$，令 $y(W)$ 为中心化标量剖面的最优点，$P(W)$ 为其最小值。取 $g=t y(W)$、$m=1-t\max(W,y(W))$。当 $|c-\rho|+t$ 足够小时，这两个深度可行。沿单位反对角方向，有统一常数 $C'\ge0$ 使
$$
H\le \bigl(1+C'(|c-\rho|+t)\bigr)t^2P(W).
$$
:::

::: proof
两种纯隙 Hessian 都非负。总超额小时，锚项下界同时控制平均分量和非负的隙贡献。正则化估计再控制方向损失的系数，吸收该损失至多消耗一半的锚项罚量。对于上界，标量最优点有统一上界，所以正负帽偏移下的试探深度都靠近参考深度。该试探的径向项和逆立方项按精确比例缩放。完整证明由 Lean 内核核验。
:::

## Hessian 下确界的一致误差界

中心化剖面描述了径向阈值两侧的曲率。有限尺度下，只要证明低超额样本落入局部估计的适用范围，就能把局部 Hessian 下界推广到整个可行域。

::: {.theorem #thm-app-m-nyman-finite-scale-infimum title="弱隙 Hessian 下确界的一致相对误差" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/FiniteScaleWeakGapInfimum.finite_scale_weak_gap_infimum"}
令 $\rho$ 为锚三次方程的实根。给定 $0<c<1$、$t>0$ 和 $s\in[0,1]$，以 $Q(c,t,s)$ 表示权重为 $(1,t^5s,t^5(1-s))$ 的归一化 Hessian 在 $0<u<v\le1$ 及欧氏单位方向上的下确界。置 $z=\min(1,\rho/c)$ 和 $W=(1-\rho/c)/t$。用阈值系数 $A$、$b$、$D$ 代入 [@thm-app-m-nyman-optimal-profile-half-gap] 的中心化标量剖面，记其最小值为 $P(W)$。存在 $C\ge0$ 和 $\eta>0$，使得当 $|c-\rho|+t<\eta$ 时，$P(W)>0$ 且
$$
\left|\frac{Q(c,t,s)-f_c(z)}{t^2P(W)}-1\right|\le C(|c-\rho|+t).
$$
:::

::: proof
固定一个标量试探，可将 $t^2P(W)$ 控制在 $(|c-\rho|+t)^2$ 的常数倍以内。低于这一能量的样本，其加权隙项非负，因而锚项超额落入局部估计的适用范围。局部估计控制半隙平方和平均深度相对 $z$ 的位移平方，从而将较低深度的亏量控制在 $|c-\rho|+t$ 的常数倍以内。任一可行平均深度的径向项都不小于同一半隙下的标量径向项。取下确界得到下界，可行的最优剖面试探给出上界。完整证明由 Lean 内核检查。
:::

该估计覆盖任意实数偏移 $W$ 及两种纯权重。它控制下确界的数值。

## 近极小样本的有限尺度定位

::: {.theorem #thm-app-m-nyman-finite-scale-localization title="近极小样本的一致有限尺度定位" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/FiniteScaleWeakGapLocalization.finite_scale_weak_gap_localization"}
沿用 [@thm-app-m-nyman-finite-scale-infimum] 中的上限、权重和可行域。记 $y_*=y(W)>0$ 为中心化剖面的最优半隙比，最小值为 $P(W)>0$。对 Hessian 值为 $H$ 的任一可行样本，令
$$
g=(v-u)/2,\qquad m=(u+v)/2,\qquad m_*=1-t\max(W,y_*),
\qquad \Delta=|c-\rho|+t+\frac{H-Q(c,t,s)}{t^2P(W)} .
$$
存在 $C\ge0$ 和 $\eta>0$，使得当 $\Delta<\eta$ 时，
$$
\left|\frac{g}{t y_*}-1\right|+\frac{|m-m_*|}{t y_*}\le C\sqrt{\Delta},
\qquad \frac{(d_1+d_2)^2}{t^2P(W)}\le C\Delta .
$$
常数对所有偏移和权重拆分一致。Lean 陈述同时给出上文的下确界估计。
:::

::: proof
低能量下的局部 Hessian 比较保留三个非负项，分别是 $g/t$ 处的标量剖面超额、把 $\rho/c$ 投影到 $m\le 1-g$ 后的径向损失，以及平均方向分量的平方。$Q$ 的有限尺度估计将三项之和控制在 $\Delta t^2P(W)$ 的常数倍以内。由标量剖面的相对稳定性即可控制半隙比。

令 $m_g=\min(\rho/c,1-g)$、$x=|m-m_g|/(t y_*)$ 和 $k=(-W)_+/y_*$。径向损失在 $t^2y_*^2$ 尺度下控制 $x^2+2kx$。最优点方程将 $P(W)/y_*^2$ 控制在 $1+k$ 的常数倍以内，得到 $x^2+2kx\le C_1\Delta(1+k)$。当 $k\le1$ 时用二次项。当 $k\ge1$ 时，线性项给出 $x\le C_1\Delta$，因而在小 $\Delta$ 下也有 $O(\sqrt{\Delta})$ 界。最后，最大值函数的 Lipschitz 性质给出 $|m_g-m_*|\le |g-t y_*|$。完整证明由 Lean 内核检查。
:::

该估计适用于任意接近下确界的实际样本，包含上限约束切换点和两种纯权重。

## 深度误差指数的最优性

::: {.theorem #thm-app-m-nyman-finite-scale-depth-exponent title="达到平方根尺度深度误差的可行样本族" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/FiniteScaleDepthSharpness.finite_scale_depth_exponent_witness"}
固定 $c=\rho$ 和 $s=0$。令 $z=y(0)>0$ 为 $F_0(y)=(A+D)y^2+b/y^3$ 的最优点，并设 $P(0)=F_0(z)$。对所有充分小的 $\varepsilon>0$，取
$$
t=\varepsilon^3,\qquad g=t z(1+\varepsilon),\qquad
m=1-g,\qquad d=(1,-1)/\sqrt2 .
$$
深度 $u=m-g$ 和 $v=m+g$ 给出可行样本。记该样本的实际 Hessian 为 $H$，下确界为 $Q(\rho,t,0)$，则存在常数 $C\ge0$，使得
$$
0<\Delta=t+\frac{H-Q(\rho,t,0)}{t^2P(0)}\le C\varepsilon^2,qquad
\left|\frac{g}{t z}-1\right|=\frac{|m-(1-t z)|}{t z}=\varepsilon .
$$
:::

::: proof
标量最优点满足 $2(A+D)z^5=3b$。代入 $r=1+\varepsilon$，得到
$$
\frac{F_0(rz)-P(0)}{P(0)}
=(r-1)^2\frac{3r^3+6r^2+4r+2}{5r^3}
\le 3\varepsilon^2 .
$$
在扰动后的半隙处使用反对角方向上界，并与实际下确界的下界比较。两项相对有限尺度误差均为 $t$ 阶。代入 $t=\varepsilon^3$ 后，这两项误差均可纳入二次上界。两个深度等式由样本的明确表达式直接得到。Lean 核验该样本的可行性和所述不等式。
:::

对任意 $\alpha>1/2$，任一深度误差除以 $\Delta^\alpha$ 后，均不小于 $C^{-\alpha}\varepsilon^{1-2\alpha}$，并在 $\varepsilon\downarrow0$ 时无界。这证明 [@thm-app-m-nyman-finite-scale-localization] 中深度指数的最优性。该样本的反对角方向分量和为零。

## 平方方向误差指数的最优性

固定深度在未扰动的标量最优试样处，只改变单位方向。

::: {.theorem #thm-app-m-nyman-finite-scale-direction-exponent title="达到平方方向误差尺度的可行样本族" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/FiniteScaleDirectionSharpness.finite_scale_direction_exponent_witness"}
固定 $c=\rho$ 和 $s=0$。取上节的标量最优点 $z>0$，且 $P(0)=F_0(z)>0$。对所有充分小的 $\varepsilon>0$，令 $t=\varepsilon^3$，取深度 $(u,v)=(1-2tz,1)$。存在与 $\varepsilon$ 无关的常数 $C\ge0$，使得对每个这样的 $\varepsilon$，都可选取欧氏单位方向 $d$，使样本满足 $0<u<v\le1$ 和下式。这里 $H$ 是归一化成本在该样本处的方向 Hessian，$Q$ 是其在同一上限与权重下取遍所有 $0<u<v\le1$ 的深度对和欧氏单位方向的下确界。
$$
0<\Delta=t+\frac{H-Q(\rho,t,0)}{t^2P(0)}\le C\varepsilon^2,\qquad
\frac{(d_1+d_2)^2}{t^2P(0)}=\frac{2\varepsilon^2}{P(0)} .
$$
:::

::: proof
在同一深度点，写 $d_-=(1,-1)/\sqrt2$、$d_+=(1,1)/\sqrt2$，令 $a=t\varepsilon$。取 $\sqrt{1-a^2}d_-\pm a d_+$ 中 Hessian 较小的方向。两者都是单位方向，分量和的平方均为 $2a^2$。两者的 Hessian 取平均时，交叉项相消，得到 $(1-a^2)H(d_-)+a^2H(d_+)$。

反对角方向相对下确界的归一化超额为 $O(t)$。纯均值方向的锚项在深度趋于 $(1,1)$ 时有统一上界，间隙 Hessian 的逆立方首项在该方向消失。余项为 $O((tz)^{-2})$，乘外侧权重 $t^5$ 后为 $O(t^3)$。纯锚项给 $Q$ 提供了统一下界，因此 $H(d_+)-Q$ 有统一上界。乘上 $a^2$ 再除以 $t^2P(0)$，该项为 $O(\varepsilon^2)$。完整证明由 Lean 内核检查。
:::

对任意 $\alpha>1$，归一化平方方向误差与 $\Delta^\alpha$ 的比值至少为 $2\varepsilon^{2-2\alpha}/(P(0)C^\alpha)$，随 $\varepsilon\downarrow0$ 而无界。这一样本族固定上限 $c=\rho$ 与权重拆分 $s=0$，外侧权重 $t^5$ 随尺度而变，足以证明 [@thm-app-m-nyman-finite-scale-localization] 的统一平方方向指数 $1$ 最优。

## 固定恢复深度下的最优方向

::: {.theorem #thm-app-m-nyman-signed-directional-gain title="固定恢复深度下的有符号偏移与四阶增益" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/SignedDirectionGain.signed_directional_gain"}
固定 $c=\rho$、$s=0$，其中 $N(\rho)=0$，$N(c)=40-76c+53c^2-24c^3$。对任意固定 $z>0$，取深度 $(1-2tz,1)$ 和权重 $(1,0,t^5)$。令 $H_t(d)$ 为这对深度处帽归一化代价的方向 Hessian。在标准正交基 $e_m=(1,1)/\sqrt2$、$e_g=(-1,1)/\sqrt2$ 下写成
$$
H_t(ae_m+be_g)=A_ta^2+2B_tab+Q_tb^2 .
$$
这里 $A_t=H_t(e_m)$，$Q_t=H_t(e_g)$，$B_t=(H_t((0,1))-H_t((1,0)))/2$，$\lambda_t$ 为指定深度处 $a^2+b^2=1$ 上的下确界。令 $G$ 为 $(1,1)$ 处纯锚 Hessian 沿 $e_m$ 与沿 $e_g$ 的取值之差，取 $K=\rho N'(\rho)z^2/[2(1-\rho)^2]$。则 $G>0$，$K<0$，且当 $t\downarrow0$ 时，
$$
A_t-Q_t\to G,\qquad \frac{B_t}{t^2}\to K,\qquad
\frac{Q_t-\lambda_t}{t^4}\to\frac{K^2}{G}.
$$
存在实函数 $a_t,b_t$，使得对充分小的 $t>0$，深度可行，且 $a_te_m+b_te_g$ 达到 $\lambda_t$，其中 $a_t^2+b_t^2=1$、$b_t>0$。这一选择满足 $a_t/t^2\to-K/G$。
:::

::: proof
外层 Hessian 沿两条坐标方向的逆立方主项相同，两者之差为 $O((tz)^{-2})$，乘上 $t^5$ 后给出 $O(t^3)$ 的混合项。锚项使用多项式展开
$$
-\frac{N(\rho(1-g))}{g}
=\rho N'(\rho)-(53-72\rho)\rho^2g-24\rho^3g^2,\qquad g=tz .
$$
由此得到极限 $K$。由 $N'(\rho)=-72(\rho-53/72)^2-2663/72$ 可知 $K<0$。加权外层 Hessian 的对角项趋于零，锚项的对角项趋于碰撞点的取值，且两者之差 $G$ 为正。

对 $D_t=A_t-Q_t>0$，令 $E_t=2B_t^2/(\sqrt{D_t^2+4B_t^2}+D_t)$。由 $E_t(D_t+E_t)=B_t^2$，单位圆上的方向 Hessian 减去 $Q_t-E_t$ 等于 $(\sqrt{D_t+E_t}\,a+B_tb/\sqrt{D_t+E_t})^2$。与 $(-B_t,D_t+E_t)$ 同向的单位向量使平方项为零，且间隙方向分量为正。取极限即得所述增益与方向偏移。完整证明经 Lean 内核检查。
:::

四阶增益比较的是同一深度对 $(1-2tz,1)$ 处的方向。两边都优化深度时的比较见 [@thm-app-m-nyman-global-directional-gain]。

## 同时优化深度后的方向增益

::: {.theorem #thm-app-m-nyman-global-directional-gain title="深度优化后两个下确界的四阶差" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/GlobalDirectionGain.global_directional_gain"}
固定 $c=\rho$、$s=0$，权重为 $(1,0,t^5)$。令 $I_g(t)$ 为实际方向 Hessian 固定方向 $e_g=(-1,1)/\sqrt2$ 后，在所有深度 $0<u<v\le1$ 上的下确界。令 $I(t)=Q(\rho,t,0)$ 为同一深度域与全部欧氏单位方向上的下确界。取标量剖面 $F_0$ 的正最小点 $z=y(0)$，并以该 $z$ 按 [@thm-app-m-nyman-signed-directional-gain] 定义 $G$ 和 $K$。则 $G>0$、$K<0$，且
$$
\lim_{t\downarrow0}\frac{I_g(t)-I(t)}{t^4}=\frac{K^2}{G}.
$$
:::

::: proof
对两个下确界分别选取误差至多 $t^5$ 的可行样本。反对角恢复样本与 $I(t)$ 的下界给出 $I_g(t)-I(t)=O(t^3)$，所以两样本的归一化超额都趋于零。定位估计使两条深度路径同时满足 $g/t\to z$ 和 $(1-m)/t\to z$。

锚混合项含一个半间隙因子 $g$ 和一个关于均值缺额 $1-m$ 的一阶因子。其乘积除以 $t^2$ 后趋于 $z^2$。外层混合项的共同逆立方主项相消，有限尺度估计将余项控制在 $(1-u)/g^3$ 的常数倍。乘上 $t^5$ 后，两条路径均给出 $o(t^2)$。对角差趋于 $G$。代入二维最小值的有理化公式，两条路径上除以 $t^4$ 的增益都趋于 $K^2/G$。

在为 $I_g$ 选出的样本处，逐点方向增益减去 $t^5$ 给出 $I_g-I$ 的下界。在为 $I$ 选出的样本处，逐点增益加上 $t^5$ 给出上界。除以 $t^4$ 后，两界有共同极限。Lean 验证了基于近似最小点的比较。
:::

## 两个下确界具有相同的三阶修正

::: {.theorem #thm-app-m-nyman-cubic-depth-infima title="径向阈值处的共同三阶修正" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/CubicDepthInfima.cubic_depth_infima"}
沿用 [@thm-app-m-nyman-global-directional-gain] 的临界上限 $\rho$、权重 $(1,0,t^5)$ 与两个下确界。记 $f(m)$ 为重合深度 $m$ 处的锚点反对角曲率，$a(m)$ 为该处的半间隙平方系数，$d(m)$ 为精确分解 $f(m)-f(1)=(m-1)^2d(m)$ 的径向系数，$b(m)$ 为外层 Hessian 的逆三次主系数。对应的 Lean 函数为 anchorScaleCoefficient、radialCoefficient 和 leadingGap。三者的上限均取 $\rho$，径向系数的参考阈值也取 $\rho$。令 $z>0$ 在 $y>0$ 上最小化 $F_0(y)=(a(1)+d(1))y^2+b(1)/y^3$，并令 $P=F_0(z)$。对每个 $J\in\{I_g,I\}$，
$$
\lim_{t\downarrow0}\frac{J(t)-f(1)-t^2P}{t^3}
=-z^3\bigl(a'(1)+d'(1)\bigr)-\frac{b'(1)}{z^2}.
$$
:::

::: proof
沿局部化的深度路径令 $r=g/t$、$q=(1-m)/t$，则 $r,q\to z$。锚点 Hessian 由 $f(m)$ 与 $g^2$ 乘以 $(m,g^2)$ 的光滑函数相加得到。后一个函数在零间隙处等于 $a(m)$。扣除各自的二阶主项并除以 $t^3$ 后，径向项和半间隙项分别趋于 $-z^3d'(1)$ 和 $-z^3a'(1)$。

将外层代价写为 $R/(2g)$，并把其反对角 Hessian 乘以 $g^3$。$R/2$ 中半间隙的一阶变化为 $g\,DR(1,1)[(-1,1)]/2$，梯度项贡献其相反数，二阶导数项带有因子 $g^2$。一阶只剩 $R(m,m)/2=b(m)$ 的均值方向变化。乘回权重 $t^5$、扣除 $t^2 b(1)/r^3$ 并除以 $t^3$ 后，外层项趋于 $-b'(1)/z^2$。

对 $I_g$ 取误差小于 $t^5$ 的可行近似最小点。局部化给出 $r,q\to z$，可行性给出 $q\ge r>0$。由 $d(1)>0$，主项 $a(1)r^2+d(1)q^2+b(1)/r^3$ 至少为 $P$，而在恢复深度 $(1-2tz,1)$ 上恰等于 $P$。两条路径分别给出归一化下确界的上下界，且极限相同。相对四阶增益给出 $(I_g-I)/t^3\to0$，故联合下确界具有同一三阶系数。
:::

## 两个下确界各自的四阶系数

::: {.theorem #thm-app-m-nyman-quartic-depth-infima title="两个下确界的四阶系数" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/QuarticDepthInfima.quartic_depth_infima"}
沿用 [@thm-app-m-nyman-cubic-depth-infima] 的径向阈值、权重 $(1,0,t^5)$、最小点 $z$ 以及系数 $P$ 和 $L$。正最小点 $z$ 唯一，满足 $2(a(1)+d(1))z^5=3b(1)$。当 $t,r>0$ 且 $2tr<1$ 时，将深度 $(1-2tr,1)$ 处的反对角 Hessian 扣除 $f(1)$ 并除以 $t^2$。记 $S$ 为所得函数的延拓。对每个 $r>0$，$S$ 在 $(0,r)$ 附近为 $C^3$，且 $S(0,r)=F_0(r)$。令 $U(r)=\partial_tS(0,r)$、$V(r)=\tfrac12\partial_{tt}S(0,r)$，有 $U(z)=L$。对 $r>0$，关于 $t$ 的一次系数及其在 $z$ 处的导数为
$$
U(r)=-r^3\bigl(a'(1)+d'(1)\bigr)-\frac{b'(1)}{r^2},\qquad
M=U'(z)=-3z^2\bigl(a'(1)+d'(1)\bigr)+\frac{2b'(1)}{z^3}.
$$
四阶系数为
$$
Q=V(z)-\frac{M^2}{2F_0''(z)},\qquad
F_0''(z)=2(a(1)+d(1))+\frac{12b(1)}{z^5}>0.
$$
当 $t\downarrow0$ 时，商 $(J(t)-f(1)-t^2P-t^3L)/t^4$ 对 $J=I_g$ 趋于 $Q$，对 $J=I$ 趋于 $Q-K^2/G$，其中 $K<0$ 与 $G>0$ 沿用 [@thm-app-m-nyman-global-directional-gain]，故联合下确界的四阶系数严格小于受限下确界的系数。
:::

::: proof
令 $r=g/t$、$q=(1-m)/t$。锚点的精确分解和去除极点后的外层 Hessian 给出了 $(t,r,q)=(0,z,z)$ 附近光滑的归一化 Hessian。它在零时刻取值 $a(1)r^2+d(1)q^2+b(1)/r^3$，故在 $(0,z,z)$ 处关于 $q$ 的偏导数为 $2zd(1)>0$。固定 $t,r$ 后，目标在该点附近随 $q$ 增大。可行性给出 $q\ge r$。对足够小的正 $t$ 和 $z$ 附近的 $r$，取 $q=r$ 仍可行。

固定边界上的 $r>0$，三阶路径公式给出 $S(t,r)$ 在零处的右斜率。由 $S$ 的光滑性，该斜率等于 $U(r)$。对 $U$ 关于 $r$ 求导并取 $r=z$，得到 $M$。

在这条边界上，驻点方程 $\partial_rS(t,y(t))=0$ 有光滑解 $y(0)=z$。对 $r$ 的二阶导数为正，保证该分支局部最小，且 $y'(0)=-M/F_0''(z)$。在分支上取可行试值，为 $I_g$ 给出上界。误差小于 $t^5$ 的可行近似最小点位于 $(0,z,z)$ 附近。先将它移到边界，再移到驻点分支，两步都不会增大目标。因此试值 Hessian 与 $I_g$ 的差至多为 $t^5$。

设 $W(t)=S(t,y(t))$。由驻点方程得 $W'(t)=\partial_tS(t,y(t))$，再求导得到 $W''(0)/2=Q$。共同三阶极限给出 $W'(0)=L$。比较误差除以 $t^4$ 后趋于零，相对方向增益给出 $I$ 的四阶系数。
:::

## 反对角方向的下确界由唯一深度对达到

::: {.theorem #thm-app-m-nyman-restricted-depth-attainment title="唯一的受限深度最小点" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/RestrictedDepthAttainment.restricted_depth_attainment"}
沿用 [@thm-app-m-nyman-quartic-depth-infima] 的径向阈值、权重 $(1,0,t^5)$ 与反对角方向的归一化 Hessian。存在在零处为 $C^2$ 的深度比例 $y$，满足
$$
y(0)=z,\qquad y'(0)=-\frac{M}{F_0''(z)}.
$$
同一分支在零的双侧邻域内满足 $\partial_rS(t,y(t))=0$。对每个足够小的 $t>0$，可行深度对 $x_t=(1-2ty(t),1)$ 达到 $I_g(t)$。所有其他可行深度对在该方向的 Hessian 都严格更大。因此最优半间隙为 $tz-t^2M/F_0''(z)+o(t^2)$。
:::

::: proof
有限尺度的深度估计适用于所有取值低于 $I_g(t)+t^5$ 的可行深度对。它们相对联合下确界的归一化超额受
$$
t+\frac{I_g(t)-I(t)+t^5}{t^2P}
$$
所控制。由 [@thm-app-m-nyman-global-directional-gain]，该上界趋于零。因此对固定的足够小正 $t$，整个次水平集的 $(g/t,(1-m)/t)$ 一致接近 $(z,z)$。

在此子水平集内，若 $q=(1-m)/t>r$，固定 $r=g/t$ 并将 $q$ 降到可行边界 $q=r$ 会严格降低 Hessian。归一化边界 Hessian 在 $(0,z)$ 附近关于 $r$ 的二阶导数为正，所以驻点分支 $y(t)$ 的取值严格小于其他邻近边界点。对 $\partial_rS(t,y(t))=0$ 隐式求导即得 $y'(0)$ 的公式。

取值任意接近下确界的可行深度对都落在上述次水平集内。比较给出 $H_t(x_t)\le I_g(t)$，可行性给出反向不等式。次水平集内仅 $q=r=y(t)$ 能取等，集外的取值至少为 $I_g(t)+t^5$。
:::

这个结论适用于径向阈值处足够小的正尺度和固定反对角方向。

## 联合最小点与深度位移

若方向也参与最小化，深度对仍落在同一条端点边界上。变化发生在单位方向及沿边界的最优深度比例。

::: {.theorem #thm-app-m-nyman-joint-depth-direction title="联合最小点与反对角最小点的位移" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/JointDepthDirection.joint_depth_direction_attainment"}
沿用 [@thm-app-m-nyman-quartic-depth-infima] 的径向阈值、权重 $(1,0,t^5)$ 和归一化。允许深度取 $0<u<v\le 1$，方向取欧氏单位圆。令 $e_m=(1,1)/\sqrt2$，$e_g=(-1,1)/\sqrt2$。对每个充分小的 $t>0$，联合下确界 $I(t)$ 由唯一深度对 $(1-2ty_J(t),1)$ 达到，达到最小值的方向恰为 $d_t$ 和 $-d_t$。取 $d_t=a(t)e_m+\beta(t)e_g$，其中 $\beta(t)>0$。若 $y_g$ 是 [@thm-app-m-nyman-restricted-depth-attainment] 的实际反对角最优分支，则 $y_J,y_g$ 在零处均为 $C^2$，并满足

$$
y_J(0)=y_g(0)=z,\qquad
y_J'(0)=y_g'(0)=-\frac{M}{F_0''(z)}.
$$

以 [@thm-app-m-nyman-global-directional-gain] 的混合项系数 $K$ 和碰合时的对角差 $G$ 记号，当 $t\downarrow 0$ 时有

$$
\frac{a(t)}{t^2}\longrightarrow -\frac{K}{G},
\qquad
\frac{y_J(t)-y_g(t)}{t^2}\longrightarrow
\frac{4K^2}{z G F_0''(z)}.
$$
:::

::: proof
在联合下确界加 $t^5$ 以下的整个次水平集，两个缩放后的深度坐标一致趋于 $z$。此处方向 Hessian 的对角差保持为正，混合项可写成 $t^2$ 乘一个光滑函数。对单位圆精确最小化得到两个相反的方向，并从反对角 Hessian 中减去 $t^4$ 乘一个光滑函数。除以 $t^2$ 后，这项修正保留了零尺度的亏量导数和径向驻点方程的一阶导数。因此在该次水平集内，比较把最优深度推到端点边界，再由沿边界的正二阶导数确定唯一径向最小点。

零尺度的方向增益系数在边界上随半间隙比例 $r$ 按 $K^2(r/z)^4/G$ 变化。比较两条驻点方程，并在它们之间应用中值定理，得到位移的极限系数。完整证明由 Lean 内核检查。
:::

两条分支对应的上深度都等于 $1$。联合最小点的下深度比受限最小点的下深度小 $8K^2t^3/(zGF_0''(z))+o(t^3)$。这项比较适用于有帽 $1$、径向阈值和上述权重路径下的充分小正尺度。
