# 移动深度上限下的角分支分歧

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

当移动上限 $c=\rho/(1-tW)$ 有定义且落在 $[0,1]$ 内时，取 $d_0=d_*$ 与 $L=Q+\varepsilon t^2$，即得[@thm-app-m-nyman-contact-signed-joint-distribution]所用条件事件的密度。两个分支对二次型阈值的判断可以不同。取单位参考方向 $(1,0)$，在方向分量 $(x,y)$ 上考虑二次型 $2xy$。当 $t=1$、$b=1/2$ 时，两逆像方向的 $y$ 均为 $1/2$，而 $x=\pm\sqrt3/2$，恰有一个方向满足严格阈值 $2xy<0$。锚定 Hessian 的密度公式使用其实际的两个指示函数。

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

## 有符号坐标下的预指定阈值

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

## 固定缩放超额时的分歧体积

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

## 主阶系数的小超额渐近

::: {.theorem #thm-app-m-nyman-contact-branch-small-excess title="分歧体积系数的小超额渐近" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactBranchSmallExcess.moving_cap_branch_disagreement_small_excess"}
令 $K(\varepsilon)$ 为 [@thm-app-m-nyman-contact-branch-disagreement-coefficient] 中的深度积分，沿用同一个径向根以及 $A$、$k$、$G_0$。则
$$
\lim_{\varepsilon\downarrow0}\frac{K(\varepsilon)}{\varepsilon^{3/2}}
=\frac{16k}{3G_0\sqrt{5A}}>0.
$$
:::
::: proof
驻点恒等式 $2Ak^5=3B$ 将 $F$ 的径向部分分解为 $A(r-k)^2$ 乘以 $1+(6kr^2+4k^2r+2k^3)/(3r^3)$。这个因子在 $r>0$ 上至少为一，在 $r\to k$ 时趋于五。由径向根方程，在 $r>0$ 上还有 $|c_0(r,q)|=2Dr|q-k|$。

令 $r=k+\sqrt{\varepsilon}\,u$、$q=k+\sqrt{\varepsilon}\,v$。面积因子为 $\varepsilon$，且 $|q-k|=\sqrt{\varepsilon}\,|v|$。二次下界把缩放后的支撑限制在一个固定矩形中。其示性函数在零面积的椭圆边界外收敛。支配收敛给出的极限是 $8Dk/G_0$ 乘以 $|v|$ 在 $u\le v$、$5Au^2+Dv^2<1$ 上的积分。变换 $(u,v)\mapsto(-u,-v)$ 保持权重并交换椭圆的两半。对整个椭圆先固定 $u$ 沿 $v$ 积分，得到 $(1-5Au^2)/D$。再在 $|u|<1/\sqrt{5A}$ 上积分并取一半，得到 $2/(3D\sqrt{5A})$。
:::

解释为体积极限时，先在每个固定的 $\varepsilon>0$ 下取 $t\downarrow0$，再取 $\varepsilon\downarrow0$。阈值随尺度变化的情形 $\varepsilon=\varepsilon(t)$ 需要联合估计。

## 分歧体积的联合极限

固定超额的系数先取小尺度极限。当超额也随尺度缩小时，实际极小深度到可行边界的距离可以与收缩后的次水平集半径同阶。

::: {.theorem #thm-app-m-nyman-contact-joint-branch-limit title="依赖相对速率的分歧体积" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactBranchJointLimit.nominal_joint_branch_limit"}
沿用同一径向根、名义偏移 $W=k$、权重 $(1,0,t^5)$ 以及有符号坐标中的集合 $E_{t,\varepsilon}$。对所有充分小的正 $t$，参考方向达到 $Q$。设 $s(t)=\sqrt{\varepsilon(t)}>0$ 趋于零，并记接触斜率为 $M=W_*'(0)<0$。若 $t/s(t)\to L<\infty$，则
$$
\lim_{t\downarrow0}\frac{\operatorname{vol}(E_{t,\varepsilon(t)})}{t\,s(t)^3}
=\frac{8Dk}{G_0}\int_{\{5Au^2+Dv^2<1,\ u-v\le(-M)L\}} |v|\,du\,dv.
$$
当 $L=0$ 时，极限为 $16k/(3G_0\sqrt{5A})$。若 $t/s(t)\to+\infty$，或 $(-M)L\ge\sqrt{1/(5A)+1/D}$，则整个椭圆都贡献积分，极限为 $32k/(3G_0\sqrt{5A})$。
:::

::: proof
以实际极小点 $(r_*,q_*)$ 为中心，令 $(r,q)=(r_*,q_*)+s(u,v)$。深度条件 $r\le q$ 化为 $u-v\le(q_*-r_*)/s$，其中 $(q_*-r_*)/t\to-M$。在中心化后的可行深度以参考方向计算 Hessian，减去 $Q$ 后除以 $t^2s^2$，所得商趋于 $5Au^2+Dv^2$。Hessian 混合项在参考深度为零，中心化差商以 $t^2s$ 为分母时趋于 $2Dkv$。

在截断次水平集内，反射分支的精确切片宽度除以 $ts$ 后趋于 $8Dk|v|/G_0$。在该区域及其边界之外，极限为零。缩放后的深度支撑位于固定球内，归一化切片宽度有统一上界，因此可用支配收敛。深度换元的雅可比贡献 $s^2$。在 $L=0$ 时，中心反演平分权重。闭椭圆上的 $u-v$ 最大值为 $\sqrt{1/(5A)+1/D}$，由此得到饱和阈值。极小方向的两个符号给出相同体积。

完整证明由 Lean 内核检查。
:::

联合极限沿用名义偏移 $W=k$。当 $L=0$ 时复现[@thm-app-m-nyman-contact-branch-small-excess]的常数。当超额缩得更快且 $L=+\infty$ 时，常数增为两倍。

## 移动偏移的有限相对速率

让偏移 $W(t)$ 随尺度变化，移动上限为 $c(t)=\rho/(1-tW(t))$。局部接触阈值 $W_*$ 在零点两次连续可微，且 $W_*(0)=k$。对充分接近 $(0,k)$ 的正尺度，Hessian 下确界 $Q$ 可达到，所有极小点共享恢复后的深度对，其中上深度恰在 $W\le W_*(t)$ 时等于 1。

::: {.theorem #thm-app-m-nyman-contact-finite-relative title="接触阈值附近的分歧体积极限" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactBranchFiniteLimit.finite_relative_branch_limit"}
固定同一径向根，取权重 $(1,0,t^5)$，并在有符号坐标中取严格门的阈值为实际下确界 $Q$ 加上超额 $s^2t^2$，并记两支门的分歧集为 $E_{t,s^2}$。设 $W(t)\to k$，$s(t)>0$ 且 $s(t)\to0$，并且 $(W(t)-W_*(t))/s(t)\to L\in\mathbb R$。令 $H=5A$、$a=HD/(H+D)$，记 $x_+=\max(0,x)$。对每个最终达到下确界的参考方向，
$$
\lim_{t\downarrow0}\frac{\operatorname{vol}(E_{t,s^2})}{t\,s^3}
=\frac{8Dk}{G_0}\int_{\{u-v\le L_+,\ Hu^2+Dv^2+2a(-L)_+(v-u)<1\}}|v|\,du\,dv.
$$
体积取自有符号坐标的勒贝格测度。
:::

::: proof
以实际极小深度为中心，取 $(r,q)=(r_*,q_*)+s(u,v)$。深度间隙 $(q_*-r_*)/s$ 趋于 $L_+$，接触乘子 $\mu/s$ 趋于 $2a(-L)_+$。这两个估计对应同一个阈值，因为两处的活跃条件都由实际极小点的上深度等于 1 确定。互补条件 $\mu(q_*-r_*)=0$ 将乘子项化为 $\mu s(v-u)$。混合项的中心化差商除以 $t^2s$ 后趋于 $2Dkv$。在该区域内，精确反射切片的宽度除以 $ts$ 后趋于 $8Dk|v|/G_0$，深度换元再给出面积因子 $s^2$。统一有界的深度支撑和归一化切片宽度保证支配收敛。

完整证明由 Lean 内核检查。
:::

当 $L=0$ 时，积分区域是半椭圆，复现[@thm-app-m-nyman-contact-joint-branch-limit] 中的相应常数。有限 $L>0$ 使截线外移，有限 $L<0$ 则使接触乘子收缩可行侧的次水平区域。

## 移动偏移远高于接触阈值时的分歧体积

::: {.theorem #thm-app-m-nyman-contact-unbounded-inactive title="非活跃区的整椭圆极限" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactBranchInactiveLimit.unbounded_inactive_branch_limit"}
沿用同一径向根、权重 $(1,0,t^5)$、移动上限 $\rho/(1-tW(t))$ 和有符号分歧集 $E_{t,s^2}$。设 $t\downarrow0$，$W(t)\to k$，$s(t)\to0$ 且最终为正。若 $(W(t)-W_*(t))/s(t)\to+\infty$，则对每个最终达到 Hessian 下确界的参考方向，
$$
\lim_{t\downarrow0}\frac{\operatorname{vol}(E_{t,s^2})}{t\,s(t)^3}
=\frac{32k}{3G_0\sqrt H},\qquad H=5A.
$$
两支严格门使用阈值 $Q+s^2t^2$，体积取自有符号坐标的勒贝格测度。
:::

::: proof
实际极小点的深度间隙在 $s$ 单位下趋于正无穷，接触乘子最终为零。以极小点为中心按 $s$ 缩放后，每个固定深度对最终可行。在单位能量边界之外，精确切片的归一化宽度趋于整椭圆 $Hu^2+Dv^2<1$ 上的 $8Dk|v|/G_0$，在椭圆外趋于零。统一支撑和宽度估计允许积分取极限。整椭圆上 $|v|$ 的积分为 $4/(3D\sqrt H)$。

完整证明由 Lean 内核检查。
:::

## 移动偏移远低于接触阈值时的分歧体积

当偏移在接触阈值下方，且回撤远大于 $s$ 时，极小点沿约束边界滑动，法向厚度也需要重新缩放。

::: {.theorem #thm-app-m-nyman-contact-strongly-active title="强活跃区的分歧体积极限" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactBranchActiveLimit.strongly_active_branch_limit"}
沿用同一径向根、权重 $(1,0,t^5)$ 和有符号坐标中的 $E_{t,\varepsilon}$。让 $W(t)\to k$，$s(t)=\sqrt{\varepsilon(t)}>0$ 趋于零，并令 $d(t)=W_*(t)-W(t)$。若 $d(t)/s(t)\to+\infty$，则对每个最终达到下确界的参考方向，令 $H=5A$，有
$$
\lim_{t\downarrow0}\frac{d(t)\operatorname{vol}(E_{t,\varepsilon(t)})}{t\,s(t)^4}
=\frac{2k}{G_0H}.
$$
这里的体积取自有符号坐标的勒贝格测度。
:::

::: proof
最终 $d>0$，所以缩放深度的极小点满足 $r_*=q_*$。令 $a=HD/(H+D)$，接触乘子满足 $\mu/d\to 2a$。取 $r=r_*+su$、$q=q_*+su+(s^2/d)z$，深度换元的面积因子为 $s^3/d$，深度可行条件为 $z\ge0$。参考方向的 Hessian 超额除以 $t^2s^2$ 后趋于 $(H+D)u^2+2az$。旋转后的混合项在参考深度为零，除以 $t^2s$ 后趋于 $2Dku$。

在 $z\ge0$ 且 $(H+D)u^2+2az<1$ 时，精确反射切片的宽度除以 $ts$ 后趋于 $8Dk|u|/G_0$。在该区域闭包外，极限为零。边界的面积为零。两支门的接受条件给出同一个有界支撑，混合项的一致估计给出切片宽度的可积上界。由支配收敛，极限为
$$
\frac{8Dk}{G_0}\int_{\{z\ge0,\ (H+D)u^2+2az<1\}} |u|\,du\,dz
=\frac{2k}{G_0H}.
$$

完整证明由 Lean 内核检查。
:::

这里的法向尺度 $s^2/d$ 小于切向尺度 $s$。当 $d/s$ 保持有限时，截线和乘子的效应由[@thm-app-m-nyman-contact-finite-relative]给出。

## 跨越接触阈值的一致近似

沿同一条移动上限路径，偏移可以随尺度在接触阈值两侧来回变动。每个尺度上的相对偏移同时决定截线的位置与接触项的强度。

::: {.theorem #thm-app-m-nyman-contact-uniform-profile title="有符号分歧体积的一致近似" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactBranchUniformProfile.uniform_contact_branch_profile"}
固定同一径向根与权重 $(1,0,t^5)$。存在局部接触曲线 $W_*$，它在零点具有 $C^2$ 正则性且满足 $W_*(0)=k$。当 $(t,W)$ 充分接近 $(0,k)$ 且 $t>0$ 时，Hessian 下确界可达到。所有达到下确界的参考方向共享同一对恢复深度，其中上深度恰在 $W\le W_*(t)$ 时等于 1。对偏移 $W$ 和正数 $s$，令 $E$ 为两支严格门在阈值 $Q+s^2t^2$ 下的有符号分歧集。记 $\kappa=(W-W_*(t))/s$、$H=5A$、$a=HD/(H+D)$ 与 $x_+=\max(0,x)$，定义
$$
\Phi(L)=\frac{8Dk}{G_0}\int_{\{u-v\le L_+,\ Hu^2+Dv^2+2a(-L)_+(v-u)<1\}} |v|\,du\,dv.
$$
对每个 $\eta>0$，存在 $\delta>0$，使得只要 $0<t,s<\delta$ 且 $|W-k|<\delta$，每个达到 Hessian 下确界的参考方向都满足
$$
(1+(-\kappa)_+)\left|\frac{\operatorname{vol}(E)}{ts^3}-\Phi(\kappa)\right|<\eta.
$$
这里的体积取自有符号坐标的勒贝格测度。
:::

::: proof
积分的可行侧上接触项非负，因此两个二次项将坐标限制在固定矩形内。截线和能量等值线的面积为零，支配收敛给出 $\Phi$ 在有限 $L$ 处的连续性。若 $L\ge\sqrt{1/H+1/D}$，截线已包含整椭圆，故 $\Phi(L)=32k/(3G_0\sqrt H)$。若 $L=-\ell$ 且 $\ell\to+\infty$，代入 $v=u+z/\ell$ 得到极限区域 $z\ge0$、$(H+D)u^2+2az<1$，从而 $\ell\Phi(-\ell)\to2k/(G_0H)$。

若估计失败，可从反例序列中抽取子列，使尺度互异并趋于零，相对偏移趋于有限值或某一端无穷。前三个极限用极小点的上深度刻画同一条接触曲线。在未取样的正尺度取 $s=t^2$。有限极限为 $L$ 时令偏移差为 $Lt^2$，趋于两端无穷时分别取 $\pm t$，并选取达到下确界的参考方向。补全后的路径沿用子列上的取值，并保持同一个相对偏移极限。相应的体积极限与积分极限迫使子列上的加权误差趋于零。负端的两个极限都已含因子 $-\kappa$，剩余因子为 $1+1/(-\kappa)\to1$。

完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-app-m-nyman-centered-finite-scale-rate title="接触阈值附近及其上方的有限尺度误差界" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactBranchActiveRate.centered_finite_scale_comparison"}
沿用上文的径向根、权重、接触曲线、分歧集 $E$ 和剖面 $\Phi$。存在常数 $C\ge0$ 和 $\delta>0$。当 $0<t,s<\delta$、$|W-k|<\delta$ 且 $\kappa=(W-W_*(t))/s\ge-1$ 时，每个达到 Hessian 下确界的参考方向都满足
$$
\left|\frac{\operatorname{vol}(E)}{ts^3}-\Phi(\kappa)\right|
\le C(t+s+|W-k|).
$$
:::

::: proof
在实际极小点处平移深度坐标，再按 $s$ 缩放。实际门和剖面的切片都落在一个固定有界区域内。能量接近阈值时，配方把比较能量的等值带化为圆环，面积由带宽控制。两条可行截线有差异的点也落在面积线性受控的带内。当正相对偏移充分大时，两条截线都在支撑外。两条带之外可直接比较精确角切片宽度，在带内则用一致的宽度上界，最后对深度积分。完整证明由 Lean 内核检查。
:::

对于 $\kappa<-1$，活跃侧估计 [@thm-app-m-nyman-active-finite-scale-rate] 还带有因子 $-\kappa$，对应更窄的法向尺度。

## 负偏移剖面的下一阶

当 $L=-\ell$ 且 $\ell$ 很大时，剖面的支撑集中在截线附近。椭圆在切向的二次项决定主阶，权重沿截面的偏移决定首个修正。

::: {.theorem #thm-app-m-nyman-contact-active-cubic title="倾斜接触剖面的三次修正" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactProfileActiveCubic.contact_profile_active_cubic"}
对 $H,D,G_0>0$ 和 $k\in\mathbb R$，沿用上文的 $\Phi$。则
$$
\lim_{\ell\to+\infty}\ell^3\left(\Phi(-\ell)-\frac{2k}{G_0H\ell}\right)
=\frac{k(H+D)(H-D)}{3G_0H^2D^2}.
$$
当 $H=D$ 时，该系数为零。
:::

::: proof
令 $q=v-u$、$B=H+D$、$m=H/B$。配方后，截面半径满足 $r^2=(1-aq^2-2a\ell q)/B$，权重为 $|x+mq|$。在 $-r<x<r$ 上积分，得到 $r^2+(mq)^2-(mq-r)_+^2$。支撑端点 $Q$ 满足 $aQ^2+2a\ell Q=1$，且 $\ell Q\to1/(2a)$。利用这个恒等式计算多项式部分。末端的扣除项至多为 $(mQ)^2$，其支撑长度至多为 $B(mQ)^2/(2a\ell)$，所以积分为 $O(\ell^{-5})$。

完整证明由 Lean 内核检查。
:::

沿满足 $\kappa=-\ell\to-\infty$ 的尺度路径，要使归一化分歧体积继承同一系数，还需证明该体积与 $\Phi(\kappa)$ 的误差为 $o(\ell^{-3})$。上节的一致估计给出 $o(\ell^{-1})$。

::: {.theorem #thm-app-m-nyman-contact-active-quintic title="倾斜接触剖面的五阶修正" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactProfileActiveQuintic.contact_profile_active_quintic"}
令 $H,D>0$，$k,G_0\in\mathbb R$，按 Lean 的实数除法约定零分母时商为零。记 $c_3=k(H+D)(H-D)/(3G_0H^2D^2)$。则
$$
\lim_{\ell\to+\infty}\ell^5\left(\Phi(-\ell)-\frac{2k}{G_0H\ell}-\frac{c_3}{\ell^3}\right)
=\frac{k(H+D)^2(3D^2-6HD-H^2)}{24G_0H^3D^4}.
$$
:::

::: proof
利用支集方程 $aQ^2+2a\ell Q=1$ 展开剖面的多项式积分。对上端点的截去项作换元 $z=\ell^3(Q-q)$，便得到固定有界区间上的积分。重缩放被积函数趋于 $(m/(2a)-\sqrt{2az/B})_+^2$。该函数的积分为 $Bm^4/(192a^5)$，从多项式项的五阶系数中扣除这一贡献，再乘以 $8Dk/G_0$。

完整证明由 Lean 内核核验。
:::

代入 $H=D$，三阶系数为零，五阶系数化为 $-2k/(3G_0H^3)$。在体积模型中 $G_0>0$。若要沿尺度路径将五阶系数用于归一化分歧体积，体积与剖面之差须为 $o(\ell^{-5})$。

::: {.theorem #thm-app-m-nyman-active-finite-scale-rate title="活跃侧有限尺度分歧体积的一致误差界" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactBranchActiveRate.active_finite_scale_comparison"}
仍取径向根、权重与系数 $H,D,k,G_0$ 如上。存在局部 $C^2$ 接触曲线 $W_*$，满足 $W_*(0)=k$，且在 $(t,W)$ 足够接近 $(0,k)$ 时，正尺度 $t$ 的 Hessian 下确界可达到，极小样本的上深度为 $1$ 当且仅当 $W\le W_*(t)$。令 $W=W_*(t)-d$，$\ell=d/s$。对充分小的正 $t,d$、任意 $0<s\le d$ 与任一达到下确界的参考方向，分歧事件 $E$ 在门槛余量 $s^2$ 处满足
$$
\ell\left|\frac{\operatorname{vol}(E)}{ts^3}-\Phi(-\ell)\right|
\le C(t+d+s),
$$
其中常数 $C$ 可统一选取。
:::

::: proof
以实际极小深度为中心，把切向位移写成 $su$，法向间隙写成 $s^2 z/d$。接触乘子的一致速率 [@thm-app-m-nyman-active-multiplier-rate] 控制法向线性项。二次能量、转轴后的混合项和角向间隔在有界贡献区域内有同阶误差。用于比较的能量为 $Hu^2+D(u+z/\ell)^2+2az$，其中 $a=HD/(H+D)$。剪切 $u\mapsto u+Dz/((H+D)\ell)$ 后，能量对 $z\ge0$ 的导数至少是 $2a$，因此阈值薄层的面积至多为其厚度的常数倍。薄层外用精确角切片宽度比较，薄层内用一致宽度界，积分即得估计。完整证明由 Lean 内核检查。
:::

**手工推导。** 沿 $\ell\to\infty$ 且 $\ell^4(t+d+s)\to0$ 的路径，上式给出 $o(\ell^{-5})$ 的体积误差。因而从归一化体积减去相同的一次和三次项再乘 $\ell^5$，极限就是 [@thm-app-m-nyman-contact-active-quintic] 的系数。比如 $d=t$、$s=t^{1+\beta}$ 且 $0<\beta<1/4$ 满足该条件。

## 上帽面的偶部能量

固定尺度化的参考深度 $x$。对上帽面上的样本 $(r,r)$，记 $E_{\mathrm{face}}(r)$ 为该样本沿参考方向的归一化超额能量。这个能量包含两处深度的极小方向发生变化所产生的修正。

::: {.theorem #thm-app-m-nyman-upper-face-minimum title="接触线上方的局部上帽面极小值" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/UpperFaceMinimum.moving_cap_upper_face_minimum"}
固定前文的径向根和权重 $H=5A$、$D$。存在 $R,\delta>0$、$C\ge 0$ 和局部接触曲线 $W_*$，其中 $W_*(0)=k$，且 $W_*$ 在零处为 $C^2$。当 $0<t<\delta$ 且 $|W-k|<\delta$ 时，加帽 Hessian 的下确界可达到。所有取等点有相同的尺度化深度 $x$，且还原后的上深度等于 $1$ 当且仅当 $W\le W_*(t)$。若 $d=W-W_*(t)>0$，则 $E_{\mathrm{face}}$ 在闭区间 $[k-R,k+R]$ 上有唯一极小点 $r_*\in(k-R,k+R)$，并且
$$
\left|r_*-\frac{Hx_1+Dx_2}{H+D}\right|\le C(t+|W-k|)d,
\qquad
\left|\frac{E_{\mathrm{face}}(r_*)}{d^2}-\frac{HD}{H+D}\right|\le C(t+|W-k|).
$$
:::

::: proof
在参考深度处，约化能量的一阶导数为零，方向变化的平方修正的一阶导数也为零。沿帽面的导数严格递增，在 $x_1$ 与 $x_2$ 之间有一个零点。把这个导数与二次模型的导数比较，得到极小点的位移界。在实际极小点和二次投影处分别比较能量，再代入 $x_2-x_1$ 的相对误差界，得到极小值的估计。完整证明由 Lean 内核检查。
:::

当且仅当 $s^2>E_{\mathrm{face}}(r_*)$ 时，超额为 $s^2$ 的严格偶部次水平集与这段局部帽面相交。等号成立时，极小点的能量等于截断值。精确的反射角向切片还含有混合项。这里的截断值针对固定参考方向的能量。

## 优化方向降低帽面的能量阈值

在同一帽面上的点 $(r,r)$，以 $F_{\mathrm{face}}(r)$ 表示优化样本方向后的归一化超额。它等于 $(r,r)$ 处的约化剖面减去共同参考深度 $x$ 处的约化剖面。

::: {.theorem #thm-app-m-nyman-angular-threshold-shift title="局部面上两个能量阈值之差" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/AngularThreshold.moving_cap_angular_threshold_shift"}
固定同一径向根。存在 $R,\delta>0$、$C\ge0$ 和局部接触曲线 $W_*$，其中 $W_*(0)=k$，且 $W_*$ 在零处为 $C^2$。当 $0<t<\delta$ 且 $|W-k|<\delta$ 时，加帽 Hessian 的下确界可达到。所有取等点具有相同的尺度化深度 $x$，且还原后的上深度等于 $1$ 当且仅当 $W\le W_*(t)$。若 $d=W-W_*(t)>0$，则对每个取等的参考方向，两个帽面能量均在 $I=[k-R,k+R]$ 的内部取到唯一最小值，并满足

$$
\left|
\frac{\min_I E_{\mathrm{face}}-\min_I F_{\mathrm{face}}}{t^2d^2}
-\frac{4D^2k^2H^2}{G_0(H+D)^2}
\right|\le C(t+|W-k|).
$$

:::

::: proof
记两个最小点为 $m_E,m_F$。将每个最小点代入另一能量，得到最小值之差介于 $E_{\mathrm{face}}(m_E)-F_{\mathrm{face}}(m_E)$ 与 $E_{\mathrm{face}}(m_F)-F_{\mathrm{face}}(m_F)$ 之间。样本处的修正为 $t^2G_r c_x(r)^2$，其中 $G_r$ 为样本的特征值间隙，$t^2 c_x(r)$ 为样本极小方向在先、参考方向在后的行列式，两个单位代表都取间隙方向分量为正。在接触点，缩放行列式对第二个样本坐标的导数为 $2Dk/G_0$。行列式在参考深度处为零，故在这两个极小点处，两点展开余项可由样本位移乘以 $C(t+|W-k|)$ 控制。对两个最小点均有 $(m-x_2)/d=-H/(H+D)+O(t+|W-k|)$，且样本间隙满足 $G_r=G_0+O(t+|W-k|)$。代入可得两个最小点处相同的首项修正。完整证明由 Lean 内核检查。
:::

首项系数为正。当 $d>0$ 且 $t+|W-k|$ 充分小时，截断 $\min_I F_{\mathrm{face}}<s^2<\min_I E_{\mathrm{face}}$ 会在局部帽面区间 $I$ 上接受某个样本方向。参考方向的严格次水平集与 $I$ 无交。恰有一个反射方向通过严格截断的样本构成分歧集。

## 优化帽面极小点附近的正体积分歧

两个阈值之间的严格区间适用于反射通关判定。帽面上的优化样本给出一个低于截断的方向，其反射方向可在同一深度处检验。

::: {.theorem #thm-app-m-nyman-positive-face-disagreement title="帽面极小点附近的正坐标体积" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/LocalDisagreement.moving_cap_positive_disagreement_near_face_minimum"}
固定同一径向根。存在 $R,\delta>0$ 和局部接触曲线 $W_*$，其中 $W_*(0)=k$，且 $W_*$ 在零处为 $C^2$。当 $0<t<\delta$ 且 $|W-k|<\delta$ 时，加帽 Hessian 的下确界 $Q$ 可达到。所有取等点具有相同的尺度化深度 $x$。还原后的上深度等于 $1$ 当且仅当 $W\le W_*(t)$。

对每个取等的参考方向，若 $W>W_*(t)$，则两个帽面能量都在 $I=[k-R,k+R]$ 的内部达到最小值，方向优化后的能量 $F_{\mathrm{face}}$ 在 $I$ 上有唯一极小点 $r_F$。若 $s>0$ 且 $\min_I F_{\mathrm{face}}<s^2<\min_I E_{\mathrm{face}}$，在 Hessian 截断 $Q+t^2s^2$ 处取两支严格反射门。对任意 $\eta>0$，两门的对称差限制在 $\|z-(r_F,r_F)\|_\infty<\eta$ 内后，在带符号坐标 $(z,b)$ 中具有正的三维 Lebesgue 体积。
:::

::: proof
在 $(r_F,r_F)$ 处选取样本极小方向的符号，使它与参考方向的夹角余弦为正。此时带符号角坐标落在坐标图内。旋转后的对角能量差为正，两支反射能量的平均值至少等于参考方向的能量。一个值低于截断，另一个值严格高于截断。把第二个尺度化深度向内移动充分小的正量，两条严格不等式仍成立，因而在指定邻域内得到一个可行开集。完整证明由 Lean 内核检查。
:::

## 阈值差尺度下的反射能量

以固定参考方向的实际面极小点 $m$ 为有符号坐标的中心。记 $d=w-W_*(t)>0$、$H=5A$、$a=HD/(H+D)$ 和 $G_0=\operatorname{jointSeparation}(\rho,(0,k,k))$。取样坐标为

$$
r=m+tdu,\qquad z=(r,r+t^2dv),\qquad \beta=tdb .
$$

这里 $v\geq 0$ 从上帽面指向内部。两个反射角依次为 $\arcsin(t\beta)$ 和 $\pi-\arcsin(t\beta)$。记归一化固定参考面能量的最小值为 $E_m$，帽面约束下实际达到的 Hessian 下确界为 $Q$。

::: {.theorem #thm-app-m-nyman-reflected-face-energy-limit title="固定盒上的一致反射能量极限" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/ReflectedEnergyLimit.actual_reflected_face_limit"}
存在局部接触曲线 $W_*$ 和一个闭面区间，使接触线上方的固定参考面极小点在该区间内唯一。固定任意 $B>0$。对满足 $|u|,|v|,|b|\leq B$、$v\geq 0$ 的坐标和所有达到下确界的参考方向，分别从两支 Hessian 值减去 $Q+t^2E_m$，再除以 $t^4d^2$。当 $(t,w)$ 在 $t>0$、$d>0$ 的范围趋于 $(0,k)$ 时，两支分别一致收敛到

$$
(H+D)u^2-2av+G_0b^2-4kab,\qquad
(H+D)u^2-2av+G_0b^2+4kab .
$$

接触曲线和闭面区间可以在选取盒子与误差容限之前固定。

:::

面导数在 $m$ 处为零，沿面超额的首项因此为二次项。样本导数在实际内点参考深度 $x$ 处也为零。$m$ 相对 $x$ 的加权位移给出向内导数除以 $d$ 后的极限 $-2a$。对同一批样本，混合系数除以 $d$ 后趋于 $-2ka$，反射改变其贡献的符号。反转达到极小值的参考方向保持两个 Hessian 值。

这个尺度对应截止值 $Q+t^2E_m+t^4d^2\ell$。因此，严格门的判定在两个极限阈值附近对误差敏感。

## 固定缩放盒内的反射分歧体积

::: {.theorem #thm-app-m-nyman-reflected-box-volume title="固定盒内的体积极限与误差界" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/ReflectedBoxVolume.actual_reflected_box_volume"}
固定 $B>0$，在 $(u,v,b)$ 中取盒 $K_B=[-B,B]\times[0,B]\times[-B,B]$。对 $\ell\in\mathbb R$ 取截止值 $Q+t^2E_m+t^4d^2\ell$。记 $V_{t,w}$ 为 $K_B$ 的像内反射分歧的有符号坐标三维体积。样本映射的雅可比行列式绝对值为 $t^4d^3$。

记 $C_B(s)=\min(B,\max(0,s))$ 以及

$$
c_\pm(u,b)=\frac{(H+D)u^2+G_0b^2\mp4kab-\ell}{2a}.
$$

则 $V_{t,w}/(t^4d^3)$ 收敛到

$$
\int_{[-B,B]^2}|C_B(c_+(u,b))-C_B(c_-(u,b))|\,du\,db .
$$

若盒内两支归一化能量的误差均不超过 $\eta$，归一化体积与该积分之差的绝对值至多为 $8B^2\eta/a$。这个界对每个达到下确界的参考方向成立，同一参数窗口适用于所有 $\ell$。

:::

固定 $(u,b)$ 时，两个模型门分别接纳 $[0,B]$ 中严格大于各自 $c_\pm$ 的部分。分歧切片的长度等于两个截断阈值之差的绝对值。由于模型在 $v$ 方向的斜率为 $-2a$，单支能量的扰动只能在该方向长度至多 $\eta/a$ 的窄带内改变门的判定。把两条窄带在面积为 $4B^2$ 的底面上积分，得到上述误差界。结论适用于有符号坐标中每个固定的有界盒。

指定盒宽随参数增长的速率，需要沿该速率控制误差。整张有符号坐标图的体积还取决于盒外区域。

### 二次模型的体积增长

::: {.theorem #thm-app-m-nyman-growing-model-mass title="截断模型的体积增长" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/ReflectedGrowingBoxVolume.growing_model_mass"}
记 $A_0=H+D$，令 $M_B$ 为上面的截断积分。设 $A_0,G_0,a,k>0$，固定实数截止值 $\ell$。存在 $B_0>0$ 和 $C\geq0$，使每个 $B\geq B_0$ 都满足

$$
\left|M_B-\frac{16k(2a)^{3/2}}{3G_0\sqrt{A_0}}\,B^{3/2}\right|\leq C\sqrt B.
$$

首项系数与 $\ell$ 无关。起始盒宽和余项常数可以依赖于 $\ell$。

:::

令 $c=A_0/(2a)$、$g=G_0/(2a)$、$s=k/g$ 和 $\sigma=\ell/(2a)+gs^2$。固定向内坐标 $v$，配方后得到两个平移椭圆 $cu^2+g(b\mp s)^2<v+\sigma$。当 $B$ 足够大时，所有 $0\leq v\leq B$ 对应的椭圆都落在水平正方形内。椭圆半轴至多按 $\sqrt{B+|\sigma|}$ 的常数倍增长，中心在 $b$ 方向固定于 $\pm s$。

固定 $(u,v)$，记 $r=\sqrt{\max\{0,(v+\sigma-cu^2)/g\}}$。分歧长度为 $4\min(s,r)$。在 $r\geq s$ 的区域积分给出下界，在 $r>0$ 的支集按长度 $4s$ 积分给出上界。先沿 $u$、再沿 $v$ 积分得到

$$
\frac{8s}{\sqrt c}\int_0^B\sqrt{\max(0,v+\sigma-gs^2)}\,dv
\;\leq M_B\leq\;
\frac{8s}{\sqrt c}\int_0^B\sqrt{\max(0,v+\sigma)}\,dv .
$$

对每个固定平移量 $x$，$\sqrt{\max(0,v+x)}$ 从 $0$ 到 $B$ 的积分与 $\tfrac23 B^{3/2}$ 相差 $O(\sqrt B)$。两个界的首项系数都是 $16s/(3\sqrt c)$，代入参数即得所述公式。沿 $b$ 方向平移椭圆时的方向变差也给出同一首项系数。关于方向变差与平移对称差测度的关系，见 Bruno Galerne, “Computation of the Perimeter of Measurable Sets via Their Covariogram. Applications to Random Sets,” *Image Analysis & Stereology* 30 (2011), 39–51，第 45 页引理 12 与定理 13。[doi:10.5566/ias.v30.p39-51](https://doi.org/10.5566/ias.v30.p39-51)

将模型估计转移到实际 Hessian 门，还需要让盒宽随参数增长，同时留在固定盒误差估计成立的窗口内。

### 实际门的扩张盒

::: {.theorem #thm-app-m-nyman-actual-growing-volume title="所选扩张盒内的实际分歧体积" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/ActualGrowingBoxVolume.actual_growing_box_volume"}
对每个径向根，存在 $R,T>0$ 和局部接触曲线 $W_*$。该曲线在零点二阶连续可微，且 $W_*(0)=k$。当 $0<t<T$ 且 $|w-k|<T$ 时，带帽 Hessian 达到下确界 $Q$。所有达到者共享还原深度对，且上深度恰在 $w\leq W_*(t)$ 时等于 $1$。

存在正整数盒宽 $B(t,w)$。当 $(t,w)$ 在 $t>0$ 且 $d=w-W_*(t)>0$ 的范围趋于 $(0,k)$ 时，盒宽趋于无穷。该宽度与达到下确界的参考元和截止值参数无关。每固定一个 $\ell\in\mathbb R$，参数充分靠近接触点时，所选盒的像落在可行的有符号坐标域内。还原深度 $(x_1',x_2')$ 满足 $0<x_1'<x_2'\leq 1$，有符号坐标满足 $|t\beta|<1$。采用严格截止值 $Q+t^2E_m+t^4d^2\ell$，记两支门的对称差在所选盒像上的有符号坐标 Lebesgue 测度为 $V_{t,w}$。则

$$
\frac{V_{t,w}}{t^4d^3 B(t,w)^{3/2}}
\longrightarrow \frac{16k(2a)^{3/2}}{3G_0\sqrt{H+D}} .
$$

固定截止值、误差容许量和盒宽下界后，同一参数窗口适用于所有达到下确界的参考元。每个盒以相应固定参考面能量在 $[k-R,k+R]$ 上的唯一极小点 $m$ 为中心，该极小点位于区间内部。

:::

对每个正整数 $n$，取一个参数窗口，使宽度为 $n$ 的盒可行，且两支归一化能量误差都小于 $a/(8n^2+1)$。固定盒体积估计保证除以 $t^4d^3$ 后，实际体积与模型之差的绝对值小于一。在 $n\leq\lceil1/t\rceil$ 的范围选取满足窗口条件的最大整数，没有符合条件的整数时取宽度一。每个固定宽度最终都满足窗口条件及上界，因此所选宽度发散。再除以 $B^{3/2}$ 后，实际量与模型之间的误差趋于零，固定截止值下模型的归一化余项为 $O(B^{-1})$。下文的定量比较给出盒宽关于接触参数的显式增长速率。

### 可行扩张盒的定量误差

::: {.theorem #thm-app-m-nyman-quantitative-growing-volume title="实盒宽下的误差" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/ActualBoxVolumeRate.actual_localized_box_volume_bound"}
对每个径向根，取局部接触曲线 $W_*$，它在零点二阶连续可微，且 $W_*(0)=k$。存在共同的面区间半径 $R>0$ 和参数窗口 $T>0$。当 $0<t<T$ 且 $|w-k|<T$ 时，带帽 Hessian 达到下确界 $Q$。所有达到者共享同一还原深度对，其上深度恰在 $w\leq W_*(t)$ 时等于 $1$。

记 $d=w-W_*(t)$ 和 $e=t+|w-k|$。对每个固定实截止值 $\ell$，存在 $C,L\geq 0$ 和 $B_0\geq 1$。在一个充分小的接触线上方参数窗口内，每个满足 $B\geq B_0$ 与 $eB<1$ 的实盒宽都对所有达到者可行。盒中心是固定参考面能量在 $[k-R,k+R]$ 上唯一的内部极小点 $m$。在相同的严格截止值下，记 $V_{t,w}(B)$ 为有符号坐标中的分歧体积在 $K_B$ 的上述抽样像内的限制，则

$$
\left|\frac{V_{t,w}(B)}{t^4d^3B^{3/2}}-\frac{16k(2a)^{3/2}}{3G_0\sqrt{H+D}}\right|
\leq \frac{C}{B}+LeB^{3/2}.
$$

:::

在模型的每条阈值带内，二次型的强制性把水平坐标限制在 $\sqrt B$ 的常数倍之内，因此水平面积为 $B$ 阶。竖直长度由能量容许误差除以 $a$ 控制。将两条带与一致能量误差 $O(eB^2)$ 合并，除以雅可比因子 $t^4d^3$ 后的比较误差为 $O(eB^3)$。取任意 $0<q<2/3$ 的规定盒宽 $B=e^{-q}$，归一化误差不超过 $Ce^q+Le^{1-3q/2}$。取 $q=2/5$ 时两项同阶。

::: {.theorem #thm-app-m-nyman-whole-chart-lower-bound title="整图在端点尺度的正下界" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/WholeChartVolumeLowerBound.whole_chart_lower_bound_at_endpoint"}
对每个径向根，采用上述局部二阶连续可微的接触曲线、共同达到窗口及固定参考面区间。对每个固定 $\ell\in\mathbb R$，存在常数 $c>0$ 和一个适用于所有达到者且满足 $d>0$ 的较小窗口。在相同严格截止值和唯一的面内极小点下，整个有符号坐标图上的分歧体积 $V^{\rm chart}_{t,w}$ 满足

$$
eV^{\rm chart}_{t,w}\geq c\,t^4d^3.
$$

:::

取 $B=\lambda e^{-2/3}$，其中 $\lambda>0$ 是小的固定常数。实际量到模型的归一化误差不超过 $L\lambda^{3/2}$，而 $C/B$ 趋于零。$\lambda$ 充分小时，盒内归一化体积至少为正模型系数的一半。对每个 $t>0$，整张图的测度有限并包含这个盒内贡献。同一截止值下整图的渐近式可由下文的一致剖面推出。

### 扩张盒内的矩形局部化

::: {.theorem #thm-app-m-nyman-rectangular-localization title="方盒内的局部化与更强误差界" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/ActualRectangularBoxVolume.actual_rectangular_volume_bound"}
采用上述接触曲线 $W_*$、面区间 $[k-R,k+R]$ 及严格截止值 $Q+t^2E_m+t^4d^2\ell$。先选取与 $\ell$ 无关的 $K\geq 0$ 和 $0<\delta\leq T$。对每个实截止参数 $\ell$，存在 $R_0>0$、$B_0\geq 1$ 与 $C,L\geq 0$。在 $0<t<\delta$、$|w-k|<\delta$ 且 $d>0$ 时，这些常数适用于所有达到者及所有满足 $eB<1$ 的实盒宽 $B\geq B_0$。

以唯一的面内极小点 $m$ 为抽样中心。整个 $K_B$ 的抽样像内，复原深度满足 $0<x'_1<x'_2\leq 1$，有符号坐标满足 $|t\beta|<1$。对每个层级 $s\leq\ell+KB$，两支二次模型在 $K_B$ 内的严格子水平集均包含于下列矩形。

$$
\{(u,v,b): |u|,|b|\leq R_0\sqrt B,\quad 0\leq v\leq B\}.
$$

任一实际门限制在此矩形的抽样像内，所得集合等于它限制在 $K_B$ 抽样像内的集合。分歧集合也满足同样的等式。记其共同体积为 $V_{t,w}(B)$，则

$$
\left|\frac{V_{t,w}(B)}{t^4d^3B^{3/2}}
-\frac{16k(2a)^{3/2}}{3G_0\sqrt{H+D}}\right|
\leq \frac{C}{B}+LeB.
$$

:::

在 $1\leq h\leq B$ 时，两支反射能量比较使用同一个面极小点，在 $|u|,|b|\leq h$ 与 $0\leq v\leq B$ 上的误差均不超过 $KeBh$。取 $h=B$，由 $eB<1$ 可知，若一点落在任一实际严格子水平集中，也落在相应截止值为 $\ell+KB$ 的二次模型子水平集中。二次型的强制性将这两个扩大后的子水平集都限制在矩形内。当 $B$ 充分大时，矩形包含于 $K_B$，因此两个限制后的分歧集合相等。在矩形上，能量误差为 $O(eB^{3/2})$。阈值带的水平面积为 $O(B)$，竖直厚度由能量误差控制。计入抽样雅可比并除以 $B^{3/2}$ 后，实际体积与模型的比较误差为 $O(eB)$。

取 $B=e^{-q}$ 且 $0<q<1$，当 $e$ 充分小时，归一化误差不超过 $Ce^q+Le^{1-q}$。取 $q=1/2$ 得 $O(\sqrt e)$。这些估计适用于图中 $K_B$ 抽样像覆盖的部分。整张图的体积满足下文 $td^3$ 尺度下的渐近式。

## 精确饱和阈值与相对误差

::: {.theorem #thm-app-m-nyman-contact-exact-saturation title="整椭圆平台的精确起点" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactBranchRelativeProfile.contact_profile_eq_iff_saturated"}
对 $H,D,k,G_0>0$，沿用[@thm-app-m-nyman-contact-uniform-profile]的积分 $\Phi$，其中 $a=HD/(H+D)$。若 $L<M$，则
$$
\Phi(L)=\Phi(M)\quad\Longleftrightarrow\quad L\ge\sqrt{1/H+1/D}.
$$
:::

::: proof
可行区域随偏移扩大。若 $L<0$，可取 $u=0$ 和适当的 $v>0$，使两种偏移下的倾斜能量分居 $1$ 的两侧。若 $0\le L<\sqrt{1/H+1/D}$，沿 $(1/H,-1/D)$ 方向取椭圆内且严格介于两道截线之间的一点。两种选法都在较大偏移新增的区域中给出一块密度非零、面积为正的开集。到达截断阈值后，两个积分区域都是整椭圆。

完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-app-m-nyman-contact-relative-error title="有符号分歧体积的一致相对误差" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactBranchRelativeProfile.uniform_contact_branch_relative_error"}
固定同一径向根和权重 $(1,0,t^5)$。存在局部接触曲线 $W_*$，它在零点具有 $C^2$ 正则性且满足 $W_*(0)=k$。当 $(t,W)$ 充分接近 $(0,k)$ 且 $t>0$ 时，Hessian 下确界可达到。每个达到下确界的参考方向都具有同一对恢复深度，其中上深度恰在 $W\le W_*(t)$ 时等于 $1$。对每个实数 $L$，积分 $\Phi(L)$ 均为正。

对每个 $\eta>0$，存在 $\delta>0$，使得只要 $0<t,s<\delta$ 且 $|W-k|<\delta$，每个达到下确界的参考方向都满足
$$
\left|\frac{\operatorname{vol}(E)}{ts^3\Phi(\kappa)}-1\right|<\eta,
\qquad \kappa=\frac{W-W_*(t)}{s}.
$$
这里 $Q$ 是当前 $(t,W)$ 下的 Hessian 下确界。使用阈值 $Q+s^2t^2$ 的两支严格门定义有符号分歧集 $E$，其体积取自有符号坐标的勒贝格测度。
:::

::: proof
每个有限偏移都有密度为正的开区域。偏移有下界时，积分的单调性给出该下界处的正积分值。偏移充分负时，利用 $(-L)\Phi(L)\to2k/(G_0H)$ 得到正下界。这两段给出 $(1+(-L)_+)\Phi(L)$ 的统一正下界。把[@thm-app-m-nyman-contact-uniform-profile]的加权误差除以同一归一化积分，便得到相对误差估计。

完整证明由 Lean 内核检查。
:::

### 面极小值截止处的整图体积

::: {.theorem #thm-app-m-nyman-face-minimum-chart-volume title="面极小值截止处的整图剖面" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/FaceMinimumChartVolume.face_minimum_chart_volume_rate"}
固定径向根。局部接触曲线 $W_*$ 和闭面区间 $[k-R,k+R]$ 满足 [@thm-app-m-nyman-upper-face-minimum] 的性质。记 $d=w-W_*(t)$ 和 $e=t+|w-k|$。设 $E_m$ 为固定参考面能量在该闭区间上唯一的内部极小值，$V^{\rm chart}_{t,w}$ 为严格截止值 $Q+t^2E_m+t^4d^2\ell$ 下的有符号坐标整图分歧体积。

记 $b=E_m/d^2+t^2\ell$，并定义
$$
F(b)=\frac{32k b^{3/2}}{3G_0\sqrt H}
      -\frac{16k\bigl(\max(0,b-a)\bigr)^{3/2}}{3G_0\sqrt{H+D}} .
$$
同一个窗口 $0<t<\delta$、$|w-k|<\delta$、$d>0$ 与常数 $C,K\ge0$ 适用于所有达到者和所有实数 $\ell$。当 $0<b\le H$ 时，
$$
\left|\frac{V^{\rm chart}_{t,w}}{td^3}-F(b)\right|
\le C b^{3/2}(e+d\sqrt b).
$$
当 $|\ell|t^2\le e$ 时，$0<b\le H$，且归一化体积与 $F(a)=32k a^{3/2}/(3G_0\sqrt H)$ 的差至多为 $Ke$。
:::

对于充分小的正 $t$，两条局部接触曲线重合，因为两者都是使达到者的上深度等于 $1$ 的同一个 $w$ 集合的边界。取 $s=d\sqrt b$，则截止值 $Q+t^2s^2$ 与面极小值截止值精确相等。以偏移 $d/s=1/\sqrt b$ 使用居中的有限尺度估计，再乘以 $b^{3/2}$，得到关于 $V^{\rm chart}_{t,w}/(td^3)$ 的估计。当 $b\le a$ 时，偏移在饱和平台上。当 $a<b\le H$ 时，偏移位于 $1/\sqrt H$ 与平台端点之间，被截掉的椭圆帽位于 $v<0$ 一侧，精确缺口给出 $F$ 的第二项。当 $b>H$ 时，椭圆帽可包含 $v>0$ 的点，需要下文的正权重修正。当 $|\ell|t^2\le e$ 时，面极小值的估计给出 $b-a=O(e)$，且 $d=O(e)$。平台项变化为 $O(e)$，缺口项为 $O(e^{3/2})$。

固定 $\ell$ 后，充分小的正 $t$ 满足 $|\ell|t^2\le t\le e$，从而得到固定截止值下的极限。盒内系数给出局部贡献。对固定的 $\ell$，由于 $e\ge t$，整图比值 $eV^{\rm chart}_{t,w}/(t^4d^3)$ 发散。有限尺度比较控制了整图首个余项的大小。一般接触路径下的余项系数仍待确定。

### 截止值差商的一致极限

::: {.theorem #thm-app-m-nyman-fixed-reference-response title="整图截止值响应的一致差商" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/CutoffResponse/FixedReference.moving_cap_fixed_reference_uniform_secant"}
固定径向根，取满足 $W_*(0)=k$ 的局部接触曲线 $W_*$、共同达到窗口和闭面区间 $[k-R,k+R]$。对接触线上方的一对 $(t,w)$，选取一个达到参考。设 $E_m$ 为其面能量在该闭区间唯一内部极小点处的值，记 $d=w-W_*(t)>0$。记 $V(\ell)$ 为严格截止值 $Q+t^2E_m+t^4d^2\ell$ 下整张有符号图的分歧体积。

对每个 $L>0$ 和 $\eta>0$，存在一个参数窗口。在该窗口内，只要 $0<t$、$d>0$，每个达到参考及每对不同的截止值 $\ell_1,\ell_2\in[-L,L]$ 都满足
$$
\left|\frac{V(\ell_2)-V(\ell_1)}{t^3d^3(\ell_2-\ell_1)}
-\frac{16k\sqrt a}{G_0\sqrt H}\right|<\eta .
$$
两次体积测量共用同一个达到参考和同一个面极小值。

:::

$|\ell_2-\ell_1|$ 无须满足正下界。交换两个截止值，差商保持相同。乘回 $\ell_2-\ell_1$ 即得固定截止值对的体积差除以 $t^3d^3$ 后的极限。

两个归一化深度层级相差 $t^2(\ell_2-\ell_1)$。在每个角切片中，先将两项精确宽度修正相减。提出角权重后，误差可由常数乘以 $d^2t^2$ 和归一化深度带宽控制。对两个平移能量层级之间的径向薄层作加权积分，再除以层级间距。径向导数控制薄层厚度。在 $Hq_1^2+Dq_2^2$ 对应的椭圆极坐标中，平移能量的径向导数趋向 $2r$。移动可行性边界趋向直线 $q_1-q_2=1$，与层级 $a$ 的椭圆相切。除切点方向外，薄层最终可行。按单位带宽计的截帽薄层有一致上界，因此即使两个截止值趋于重合，也可以对全角度积分。

::: {.theorem #thm-app-m-nyman-fixed-reference-secant-rate title="整图截止差商的线性误差" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/CutoffResponse/SecantRate.moving_cap_fixed_reference_uniform_secant_rate"}
在 [@thm-app-m-nyman-fixed-reference-response] 的条件下，对每个 $L>0$，存在 $C,\delta>0$。只要 $0<t<\delta$、$|w-k|<\delta$ 且 $d=w-W_*(t)>0$，所有达到参考及所有不同的 $\ell_1,\ell_2\in[-L,L]$ 都满足
$$
\left|\frac{V(\ell_2)-V(\ell_1)}{t^3d^3(\ell_2-\ell_1)}
-\frac{16k\sqrt a}{G_0\sqrt H}\right|\le C(t+|w-k|).
$$
两次体积测量共用同一个参考和同一个面极小值。该界对截止间距及 $d/t$ 一致成立。
:::

若一条射线上的薄层进入可行性边界外的半平面，该射线与实际面的交点处，归一化能量至多比面极小值高 $O(t^2)$。归一化层级为 $E_m/d^2+t^2\ell$，而参与积分的椭圆盘上的角向能量修正也是 $O(t^2)$。面上的二次增长把这些交点限制在以 $d$ 缩放的坐标中离极小点 $O(t)$ 的范围内。交点到原点的距离有正下界，因此被裁剪方向的角度测度为 $O(t)$。

在完整保留的射线上，径向导数与权重给出除以实际能量带宽后的 $O(t+|w-k|)$ 误差。单位带宽下的一致积分界控制被裁剪方向的贡献。角切片比较再贡献 $O(d^2t^2)$ 的误差。

### 单个截止值的裁剪误差

::: {.theorem #thm-app-m-nyman-single-cutoff-clipping title="单个截止值的三次裁剪界" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/CutoffResponse/SingleCutoff.moving_cap_fixed_reference_single_cutoff_clipping"}
沿用 [@thm-app-m-nyman-fixed-reference-response] 的接触曲线上方参数、达到参考和面极小值。给定 $L>0$，选取共同参数窗口和共同椭圆盘 $\mathcal D=\{q:Hq_1^2+Dq_2^2\le S^2\}$。令 $x$ 为深度缩放坐标中的参考点。对样本 $x+dq$，记旋转后的间隔为 $g(q)$，缩放后的旋转混合项再除以 $d$ 为 $c(q)$。令
$$
U(q)=\sqrt{g(q)^2+4t^4d^2c(q)^2},\qquad
b=E_m/d^2+t^2\ell ,
$$
并记 $\mathcal U_\ell$ 为 $\mathcal D\times[0,1]$ 中满足下式的点 $(q,z)$ 所成的集合
$$
 \frac{\mathcal E(x+dq)}{d^2}
 -t^2\frac{2c(q)^2}{U(q)+g(q)}(1-z^2)< b ,
$$
其中 $\mathcal E$ 为固定参考下的归一化样本超额。令 $I_\ell$ 为 $\mathcal U_\ell$ 上权重 $4|c(q)|/U(q)$ 对 $dq\,dz$ 的积分。存在 $C,J\ge0$，使得对所有达到参考和所有 $\ell\in[-L,L]$，$I_\ell$ 中满足 $q_1-q_2>(x_2-x_1)/d$ 的部分至多为 $Ct^3$，且
$$
\left|\frac{V(\ell)}{td^3}-I_\ell\right|\le Ct^3+Jd^2t^2 .
$$
常数对 $d/t$ 一致。
:::

被裁除的次水平点位于射线与实际面交点的外侧。面极小点附近的二次增长把交点限制在长 $O(t)$ 的切向区间内，相应射线的角度测度为 $O(t)$。这些射线在面附近的径向导数有正下界，交点处可用的 $O(t^2)$ 能量超额把径向厚度限制在 $O(t^2)$。共同椭圆盘上的权重与极坐标面积因子均有界，积分给出三次损失。另一个误差项 $Jd^2t^2$ 来自角切片比较。

### 单个截止值的体积一阶展开

::: {.theorem #thm-app-m-nyman-cutoff-first-variation title="有符号分歧体积的一致一阶展开" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/CutoffResponse/FirstVariation/SignedVolume.moving_cap_fixed_reference_first_variation"}
固定径向根，沿用接触曲线 $W$、接触值 $k$、间隙 $d=w-W(t)>0$ 和 [@thm-app-m-nyman-single-cutoff-clipping] 中的有符号分歧体积 $V(\ell)$。令 $a=HD/(H+D)$。存在只依赖于径向根的系数 $A_t,A_w$，使得在 $t>0$、$d>0$ 且 $(t,w)\to(0,k)$ 时，

$$
\frac{V(\ell)}{td^3}
=\frac{32k\,a^{3/2}}{3G_0\sqrt H}
 +A_t t+A_w(w-k)+o\bigl(t+|w-k|\bigr).
$$

对每个固定 $L>0$，余项对 $\ell\in[-L,L]$、所有达到最小值的参考点和所有正的 $d/t$ 一致。每个截止值使用同一参考点对应的面极小值。
:::

令 $p=(t,w)$，$p_0=(0,k)$，并把未裁剪积分视为参数和能量水平的函数 $M(p,b)$。沿每条极坐标射线用 $r=R(p,b,\theta,z)u$ 将径向积分移到 $u\in[0,1]$，其中 $R$ 是严格次水平区间的右端点。接触处 $R=\sqrt a$，混合权重的有符号因子正比于 $u\sin\theta$，其零集的测度为零。对绝对值权重逐点求导后，紧致积分域上的统一界允许把导数移入积分。

令 $B_f$ 为归一化面能量在接触处、面坐标 $D/(H+D)$ 上对 $p$ 的微分。该坐标使接触二次型在面上取最小值。两个系数分别是在 $v=(1,0)$ 和 $v=(0,1)$ 处取值的同一线性泛函

$$
v\longmapsto \mathrm D M(p_0,a)[\,v,B_fv\,].
$$

截止水平中的 $t^2\ell$ 与上界为 $Ct^3+Jd^2t^2$ 的裁剪和切片误差均进入高阶项。

::: {.theorem #thm-app-m-nyman-cutoff-transverse-coefficient title="横向系数的闭式" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/CutoffResponse/FirstVariation/TransverseCoefficient.moving_cap_fixed_reference_transverse_coefficient"}
沿用同一径向根、截止值及余项估计，记 $C_0=32k a^{3/2}/(3G_0\sqrt H)$、$u_*=D/(H+D)$。$w-k$ 的系数为
$$
A_w=-\frac{2C_0}{k}u_*^2 .
$$
:::

在零时间线上，驻点对为 $(k,w)$。面上水平在 $u_*$ 处的横向导数为 $b'=-4Hu_*^3/(3k)$。在极坐标中，记 $r_0=\sqrt a$，径向端点的导数包含常数项 $b'/(2r_0)$ 和一项正比于 $\cos^3\theta$ 的修正。混合权重还贡献一项正比于 $\cos\theta$ 的修正，分离量的横向导数为零。角度旋转半周时，这两项变号，权重 $|\sin\theta|$ 保持相同，因此对应的积分为零。水平斜率贡献 $(3b'/(2a))C_0$，代入 $a=Hu_*$ 即得所示系数。

::: {.theorem #thm-app-m-nyman-cutoff-closed-coefficients title="有符号截止体积的两个闭式系数" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/CutoffResponse/FirstVariation/TimeCoefficient.moving_cap_fixed_reference_closed_coefficients"}
沿用上述径向根、固定参考面极小值和有符号体积的归一化。记 $A(\rho)=\mathrm{anchorScaleCoefficient}(\rho,1)$、$b(\rho)=\mathrm{leadingGap}(\rho,1)$，并令 $\alpha=7A(\rho)-\rho A'(\rho)$、$\gamma=2b(\rho)-\rho b'(\rho)$、$E_{12}=k\alpha-3\gamma/(2k^4)$。接触曲线的斜率为 $W_*'(0)=s=(k^2\alpha+\gamma/k^3)/(2D)-k^2$。上述统一一阶展开的两个系数为
$$
A_t=C_0\left(4k-\frac{3E_{12}}{H+D}+\frac{2s u_*^2}{k}\right),
\qquad A_w=-\frac{2C_0}{k}u_*^2 .
$$
在所述邻域中，余项对有界的截止参数、所有达到最小值的参考点和所有正比值 $d/t$ 一致成立。
:::

::: proof
面的能级对时间的导数为 $B_t=9ka-2E_{12}u_*(1-u_*)+(4H/(3k))s u_*^3$。固定角度时，径向端点的导数等于 $B_t$ 减去该端点处的能量导数，再除以 $2\sqrt a$。能量导数的对角项在接触椭圆上给出 $7ka$。在带权角度积分中，交叉项在反射下抵消，三次项在半转下抵消。乘上接触混合权重的符号后，混合权重的时间导数中，正比于图卡第一坐标的项角平均为零，剩余贡献为 $6kC_0$，分离量贡献 $-5kC_0$。合起来，质量导数为 $C_0[k+3(B_t-7ka)/(2a)]$，化简即得上式。

完整证明由 Lean 内核检查。
:::

### 沿直线接近接触阈值时的体积比较 {#sec-app-m-nyman-cancellation-ray}

固定斜率 $\lambda>s$，沿 $w=k+\lambda t$ 接近接触阈值。由 $W_*'(0)=s$，间隙 $d=w-W_*(t)=(\lambda-s)t+o(t)$ 对充分小的正 $t$ 为正。归一化体积沿这条射线的一阶系数为 $A_t+\lambda A_w$。

::: {.theorem #thm-app-m-nyman-cancellation-ray title="抵消射线及其两侧的符号" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/CutoffResponse/FirstVariation/CancellationRay.moving_cap_fixed_reference_cancellation_ray"}
对径向根，有 $3/2<A_t/(C_0k)<38/25$ 且 $A_w<0$。唯一的抵消斜率为 $\lambda_*=A_t/(-A_w)>s$。对每条固定斜率 $\lambda>s$ 的射线，$\lambda<\lambda_*$ 时，归一化有符号分歧体积 $V(\ell)/(td^3)$ 最终严格大于 $C_0$。$\lambda>\lambda_*$ 时，它最终严格小于 $C_0$。在 $\lambda=\lambda_*$ 时，偏差为 $o(t)$。对每个固定的有界截止参数区间，这些比较与余项在该区间及所有取到最优值的参考点及其面极小值上一致成立。
:::

::: proof
闭式公式给出 $A_t+sA_w=C_0(4k-3E_{12}/(H+D))$。在径向根区间 $(0.82224,0.82225)$ 上作有理区间求值，得 $4k-3E_{12}/(H+D)>0$ 及 $A_t/(C_0k)$ 的上下界。沿射线的一阶系数为 $(\lambda_*-\lambda)(-A_w)$。当系数非零时，将一致余项控制在其绝对值的一半乘以 $t$ 之内。在抵消斜率处，一阶项消失，同一估计给出 $o(t)$。

完整证明由 Lean 内核检查。
:::

截止参数为零时，二阶系数由固定符号的极坐标积分给出。该积分取混合权重在接触处的符号，所用的面水平沿射线与 $E(m)/d^2$ 的光滑延拓一致。

::: {.theorem #thm-app-m-nyman-quadratic-ray title="固定接触射线上的一致二阶展开" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/CutoffResponse/SecondVariation/QuadraticCutoff.actual_cutoff_quadratic_expansion"}
设 $\rho$ 为径向分子的根。沿 $w=k+\lambda t$ 固定 $\lambda>s$，令 $d=w-W_*(t)$，并记零截止光滑面水平上的固定符号极坐标积分为 $M_\lambda(t)$。则 $B_0(\lambda)=M_\lambda''(0)/2$，且
$$
\frac{V(\ell)}{td^3}
=C_0+(A_t+\lambda A_w)t+
\left(B_0(\lambda)+\frac{16k\sqrt a}{G_0\sqrt H}\ell\right)t^2+o(t^2).
$$
对每个固定有界的截止参数区间，余项对该区间、所有取到最优值的参考点及共同面窗口中的全部极小值一致成立。在 $\lambda=\lambda_*$ 时，正比于 $t$ 的项消失。
:::

::: proof
在接触处，归一化面能量对极小化坐标的二阶导数为 $2(H+D)>0$。隐函数定理给出连续可微的驻点分支。沿分支取值时，面方向的偏导数为零，由链式法则得到归一化极小值的二阶连续可微延拓。每个取到最优值的参考点所对应的局部面极小值都与这个驻点一致。

截止方程在 $\sqrt a$ 附近有正则极径。重缩放径向积分区间后，积分域固定且紧。在接触混合权重的每个角度零点处，一阶变分也为零。实际符号与接触符号不同的区域对加权积分只贡献 $o(t^2)$。固定符号的积分沿射线有两个连续的时间导数，通过 Taylor 展开给出零截止的二阶系数。取同一参考点与面极小值的截止割线给出正比于 $\ell$ 的项。

完整证明由 Lean 内核核验。
:::

令 $w(t)=k+\lambda t$、$d(t)=w(t)-W(t)$。极坐标图以参考点 $X(t,w(t))$ 为中心。令 $q=(r\cos\theta/\sqrt H,r\sin\theta/\sqrt D)$，并以 $y_u=X(t,w(t))+ud(t)q$（$0\le u\le1$）参数化样本线段。固定 $t,w$ 和参考点，只对样本深度求导。记 $\mathscr E$ 为该参考点的归一化超额能量，$\mathscr C$ 为缩放后的旋转混合项，$g$ 为终点 $y_1$ 处旋转矩阵的对角差。定义

$$
\mathcal E(t,\theta,r)=\int_0^1(1-u)D_q^2\mathscr E(y_u)\,du,\qquad
c(t,\theta,r)=\int_0^1 D_q\mathscr C(y_u)\,du.
$$

给定面水平 $b(t)$，截止方程取为
$$
U(t,\theta,r)=\sqrt{g(t,\theta,r)^2+4t^4d(t)^2 c(t,\theta,r)^2},
\qquad
F_{\theta,\beta}(t,r)=\mathcal E(t,\theta,r)
-\frac{2t^2c(t,\theta,r)^2}{U(t,\theta,r)+g(t,\theta,r)}(1-\beta^2)-b(t).
$$
将径向积分重缩放到 $[0,1]$，其中 $z\in[0,1]$。振幅为
$$
P_{\theta,z}(t,r)=\frac{4r^2 z c(t,\theta,rz)}{\sqrt H\sqrt D\,U(t,\theta,rz)}.
$$
令 $r_0=\sqrt a$，下式中的偏导均取在 $(0,r_0)$。对每组 $\theta,\beta,z$ 定义
$$
d_1=-\frac{F_t}{2r_0},\qquad
d_2=-\frac{F_{tt}+2d_1F_{tr}+2d_1^2}{2r_0},\qquad
J(\theta,\beta,z)=P_{tt}+2d_1P_{tr}+d_1^2P_{rr}+d_2 P_r.
$$

::: {.theorem #thm-app-m-nyman-quadratic-rule title="固定符号极坐标积分的精确求积" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/CutoffResponse/SecondVariation/Quadrature/FiniteSum.fixed_sign_polar_mass_finite_quadrature_on_ray"}
取上述径向分子的根 $\rho$ 及对应的平衡深度 $k$。设 $W,X,b$ 在接触点二阶连续可微，满足 $W(0)=k$、$X(0,k)=(k,k)$ 及 $b(0)=a$。固定任意斜率 $\lambda$，径向搜索窗为 $[\sqrt a/2,S]$，其中 $S>\sqrt a$。定义
$$
Q(\theta,\beta)=\tfrac9{40}J(\theta,\beta,\tfrac13)+\tfrac9{20}J(\theta,\beta,\tfrac23)+\tfrac{13}{120}J(\theta,\beta,1),\qquad
L(\theta)=\tfrac{2Q(\theta,0)+Q(\theta,1)}3,\qquad
R(x)=\frac{L(\arccos x)-L(-\arccos x)}{\sqrt{1-x^2}}\quad (-1<x<1).
$$
令 $x_\pm=\sqrt{(3\pm 2\sqrt{6/5})/7}$，$\omega_\pm=(18\mp\sqrt{30})/36$。当 $t$ 接近零时，沿搜索窗内满足 $F_{\theta,\beta}(t,r)=0$ 的正则极径取振幅 $P$。令 $M(t)$ 为该振幅乘以接触权重（$\sin\theta>0$ 时取 $1$，否则取 $-1$）后在 $(-\pi,\pi)\times[0,1]^2$ 上的积分。则
$$
M''(0)=\sum_{\sigma\in\{-,+\}}\omega_\sigma\bigl(R(-x_\sigma)+R(x_\sigma)\bigr).
$$
:::

::: proof
对 $F_{\theta,\beta}(t,r(t))=0$ 求两次导数，利用接触处的 $F_r=2r_0$ 和 $F_{rr}=2$ 得到 $d_1,d_2$。振幅沿该根的二阶导数属于 $z^2,z^3,z^4,\beta^2z^2$ 的线性张成，两个内层求积由对应矩给出。$L$ 是 $\cos\theta,\sin\theta$ 的总次数至多七的多项式。反射消去正弦的偶次项。分母消去一个正弦因子后，用 $\sin^2\theta=1-x^2$ 得到与 $R$ 在 $(-1,1)$ 上相等的至多六次多项式。四点 Gauss–Legendre 规则给出其精确积分。 [NIST DLMF §3.5(v)](https://dlmf.nist.gov/3.5#v)

完整证明由 Lean 内核检查。
:::

对上方展开给出的光滑接触曲线、平稳参考点和零截止面水平，$\lambda>s$ 时 $B_0(\lambda)$ 等于该有限和的一半。所需导数可以从三个泰勒多项式读出。

::: {.theorem #thm-app-m-nyman-cutoff-coefficient-series title="由有限泰勒数据得到截断系数" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/CutoffResponse/SecondVariation/QuadraticCutoff.actual_cutoff_quadratic_expansion_with_series"}
取径向根 $\rho$、对应的平衡深度 $k$ 和固定斜率 $\lambda>s$。取一致截断展开中的面水平和极坐标数据。记极坐标截止函数 $F_{\theta,\beta}$ 和权重 $P$ 的二阶泰勒多项式中 $t^i(r-r_0)^j$ 的系数分别为 $f_{ij}$ 和 $p_{ij}$，其中 $r_0=\sqrt a$。对每个 $(\theta,\beta,z)$，令
$$
r_1=-\frac{f_{10}}{2r_0},\qquad
r_2=-\frac{f_{20}+f_{11}r_1+r_1^2}{2r_0},\qquad
I(\theta,\beta,z)=p_{20}+p_{11}r_1+p_{02}r_1^2+p_{01}r_2.
$$
再令
$$
L_2(\theta)=\frac{125}{216}I(\theta,\sqrt{1/3},3/5)+\frac18 I(\theta,\sqrt{1/3},1),
\qquad R_2(x)=\frac{L_2(\arccos x)-L_2(-\arccos x)}{\sqrt{1-x^2}}.
$$
则 $B_0(\lambda)=\sum_{\sigma\in\{-,+\}}\omega_\sigma\bigl(R_2(-x_\sigma)+R_2(x_\sigma)\bigr)$，其中角节点与权重取自 [@thm-app-m-nyman-quadratic-rule]。
:::

::: proof
正则化能量剖面的四阶展开给出平稳梯度的三阶展开。接触处的深度 Hessian 为对角矩阵，对角元为 $2H,2D$。依次作一、二、三次齐次修正，得到平稳深度的多项式。沿接触曲线分解参考点间距，可得接触距离和延拓间距比的二阶系数。两个空间平均给出极坐标系数，以及面坐标移心到 $D/(H+D)$ 后的系数 $a_{ij}$。面平稳值的二阶系数为 $a_{20}-a_{11}^2/(4(H+D))$，它决定极坐标截止函数使用的面水平。

接触处分离度为正。根式的修正项高于二阶，因此权重可使用分离度的二阶泰勒多项式。把 $r=r_0+r_1t+r_2t^2$ 代入截止函数得到两个半径系数，再代入权重得到 $I=J/2$。内层求积使用 $\beta^2$ 的矩 $1/3$，以及 $z^2,z^3,z^4$ 的矩 $1/3,1/4,1/5$。上述取样复现了这四个矩，因此角向求和给出所求系数。完整证明由 Lean 内核检查。
:::

公式给出固定高于接触曲线的射线上的截断系数，也适用于一次项抵消的射线。

::: {.theorem #prob-app-m-nyman-cancelling-cutoff-bound title="抵消射线上的二次系数界" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/CutoffResponse/SecondVariation/CancellationRayCertified.cancellation_ray_certified"}
取径向根及对应的平衡深度。设 $\lambda_*$ 是一次项抵消的斜率，并令 $d=k+\lambda_*t-W(t)$。则 $\lambda_*>W'(0)$，且
$$
95<B_0(\lambda_*)<96.
$$
对固定有界区间内的重标度截断量 $\ell$，归一化体积 $V(\ell)/(td^3)$ 为 $C_0+[B_0(\lambda_*)+16k\sqrt{a}\,\ell/(G_0\sqrt{H})]t^2+o(t^2)$。余项对该区间以及取得最小能量的参考和它们的面极小点一致。
:::

::: proof
由 [@thm-app-m-nyman-cutoff-coefficient-series] 使用同一平稳参考和归一化面水平。用有理区间夹住径向根与平衡深度，再按次数计算平稳深度的三阶系数和面水平的二阶系数。四个余弦节点各取两个正弦符号及两个径向节点。沿径向隐式根计算权重系数，按符号作差，除以 $\sqrt{1-c^2}$，再乘角向权重求和。区间运算逐步给出上下界，因而在 $\ell=0$ 时，充分小的正时间上归一化体积严格大于 $C_0$。
:::

## 饱和前的加权缺口

::: {.theorem #thm-app-m-nyman-contact-ellipse-deficit title="椭圆帽的精确加权缺口" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactProfileEllipseDeficit.contact_profile_ellipse_deficit"}
设 $H,D,G_0>0$ 且 $k\in\mathbb R$，记 $C=\sqrt{1/H+1/D}$、$a=HD/(H+D)$。若 $1/\sqrt H\le L\le C$，则
$$
\Phi(C)-\Phi(L)=\frac{16k}{3G_0\sqrt{H+D}}(1-aL^2)^{3/2}.
$$
:::

::: proof
遗漏的椭圆帽是椭圆中满足 $u-v>L$ 的部分。其中每一点都满足 $v<0$，因为 $v\ge0$ 会推出 $u>L+v\ge1/\sqrt H$，落在椭圆外。令 $p=u-v$、$x=v+Hp/(H+D)$。这组坐标保持面积，椭圆变为 $ap^2+(H+D)x^2<1$。固定 $p$ 后，权重 $|v|=Hp/(H+D)-x$ 在对称切片上的积分为 $2Hp\sqrt{1-ap^2}/(H+D)^{3/2}$。对 $p$ 从 $L$ 积到 $C$，利用 $aC^2=1$，再乘以 $8Dk/G_0$。

完整证明由 Lean 内核检查。
:::

低于 $1/\sqrt H$ 时，遗漏的椭圆帽可以含有 $v>0$ 的点。取 $H=D=1$ 和 $L=3/4$，点 $(u,v)=(7/8,1/16)$ 满足 $u-v=13/16$，且椭圆能量为 $197/256<1$。上述固定符号的切片计算适用于定理给出的区间。

::: {.theorem #thm-app-m-nyman-contact-ellipse-deficit-limit title="趋于饱和的二分之三次幂律" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactProfileEllipseDeficit.contact_profile_ellipse_deficit_limit"}
沿用对 $H,D,G_0,k$ 的假设，有
$$
\lim_{e\downarrow0}\frac{\Phi(C)-\Phi(C-e)}{e^{3/2}}
=\frac{16k}{3G_0\sqrt{H+D}}\left(\frac{2}{C}\right)^{3/2}.
$$
:::

::: proof
当 $e>0$ 充分小时，把 $L=C-e$ 代入精确缺口公式，再用 $1-a(C-e)^2=ea(2C-e)$ 化简商。由连续性和 $aC^2=1$ 得所述极限。

完整证明由 Lean 内核检查。
:::

## 权重换号处的三次修正

::: {.theorem #thm-app-m-nyman-contact-weight-sign-change title="权重换号阈值下方的三次修正" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactProfileEllipseSignChange.contact_profile_sign_change_cubic_limit"}
设 $H,D,G_0>0$ 且 $k\in\mathbb R$，记 $b=1/\sqrt H$、$C=\sqrt{1/H+1/D}$、$a=HD/(H+D)$。令带符号权重对应的公式为 $B(L)=16k(1-aL^2)^{3/2}/(3G_0\sqrt{H+D})$。则
$$
\lim_{\delta\downarrow0}
\frac{\Phi(C)-\Phi(b-\delta)-B(b-\delta)}{\delta^3}
=\frac{8Dk}{3G_0}.
$$
:::

::: proof
在 $0\le L\le C$ 上，带符号权重 $-v$ 对应 $B(L)$。改用 $|v|$ 后，遗漏椭圆帽中 $v>0$ 的部分增加了权重 $2v$。当 $L=b-\delta$ 且 $\delta>0$ 充分小时，这部分位于 $0<v<\delta$，水平切片宽为 $\max\{0,b\sqrt{1-Dv^2}-(b-\delta+v)\}$。由 $1-Dv^2\le\sqrt{1-Dv^2}\le1$，宽度介于 $\delta-bD\delta^2-v$ 和 $\delta-v$ 的正部之间。以 $v\,dv$ 积分，得到下界 $(\delta-bD\delta^2)^3/6$ 和上界 $\delta^3/6$。除以 $\delta^3$ 后，两界都趋于 $1/6$。额外权重 $2v$ 和剖面的归一化共同给出系数因子 $16Dk/G_0$。

完整证明由 Lean 内核检查。
:::

正高度切片也给出整个区间 $0\le L\le b$ 上的误差。切片何时消失由椭圆边界与截线的交点确定。

::: {.theorem #thm-app-m-nyman-contact-exact-weight-correction title="换号阈值下方非负截线的精确修正" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactProfileEllipseExactCorrection.contact_profile_exact_positive_correction"}
沿用 $H,D,G_0>0$、$k\in\mathbb R$ 以及上文的 $a,b,C,B$。对 $0\le L\le b$，记
$$
V=\frac{\sqrt{H+D-HD L^2}-HL}{H+D}.
$$
则
$$
\Phi(C)-\Phi(L)-B(L)
=\frac{16Dk}{G_0}
\left[
\frac{b}{3D}\bigl(1-(1-DV^2)^{3/2}\bigr)-\frac{LV^2}{2}-\frac{V^3}{3}
\right].
$$
:::

::: proof
能量 $H(L+v)^2+Dv^2$ 在 $v\ge0$ 时严格递增，且在 $v=V$ 时等于 $1$。遗漏区域的正高度切片恰在 $0<v<V$ 时有正宽度，其宽为 $b\sqrt{1-Dv^2}-L-v$。将切片宽度乘以 $v$，从 $0$ 积到 $V$，再乘以 $16Dk/G_0$，即得修正项。当 $L=b$ 时，正高度部分为空，修正项为零。当 $L=0$ 时，修正项为 $16k(b-1/\sqrt{H+D})/(3G_0)$，与半椭圆的加权质量相符。公式在 $0\le L\le b$ 上始终使用未倾斜的椭圆。

完整证明由 Lean 内核检查。
:::
