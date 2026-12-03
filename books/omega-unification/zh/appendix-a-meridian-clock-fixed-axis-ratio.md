# 未知固定轴比下的时钟层析

[子午时钟层析中的固定轴比问题](appendix-a-meridian-clock-tomography.md#ou-forward-clock-lorentz-fixed-axis-ratio)

`MODEL / ARGUED` 令 $\tau=s+t$、$A=z(\tau)(1+\lambda)$、$B=z(\tau)(1-\lambda)$、$D=dzw$，其中未知常数 $|\lambda|\le\lambda_0<1$，$z,w$ 保持前述范围及光滑性。以 $h_z=(\eta/(d^2L))^{1/(\beta+1)}$、$h_w=(\eta/(dL))^{1/(\beta+1)}$ 为两个尺度。三个长比较和两个短比较可达到原来的最优误差 $R_z,R_w$，并给出常数 $\lambda$ 的 $O(R_w)$ 估计。

在方向比例 $t$ 处写 $q_t=1+\lambda(2t-1)$、$x_t=t(1-t)$、$U_t=G_t/(dx_t)$。每个小段比较直行与轴向路线，轴向开关 $\chi$ 以 $t$ 为目标占空比并匹配至 $k$ 阶矩。两条路线在小段端点会合。乘上有符号中心权重，实报告包含 $G_t$ 的积分和 $(t-\chi)(A-B)$ 的积分。总宽度为 $h$、最长小段为 $h/m$ 时，后一项至多为 $O(Lh(h/m)^\beta)$。因此长比较取 $m=\lceil d^{-2/\beta}\rceil$，短比较取 $m=\lceil d^{-1/\beta}\rceil$。

在 $t=1/4,1/2,3/4$ 处取共同长宽度，记 $\ell$ 为这三点的二阶差分，$Q_i=1/U_i$。恒等式 $wQ_i=q_i+dx_iU_i/(2z)$ 给出
$$
zw=\frac{\ell(xU)}{2\ell(Q)/d},\qquad
z=(zw)Q_2-\frac{d\,x_2U_2}{2}.
$$
由直折缺陷的严格凹性，$\ell(Q)/d$ 在参数范围内有远离零的界。重要的是三点共用同一中心权重。写 $U_i=w/q_i+dV_i$，其中 $V_i$ 在 $d$ 趋零时仍有一致的光滑界。设横线表示有符号平均，则
$$
\frac{1}{\overline U_i}
=\frac{q_i}{\overline w}
-d\frac{q_i^2\overline V_i}{\overline w(\overline w+dq_i\overline V_i)} .
$$
二阶差分精确消去第一项。其余平均值的偏差是 $O(Lh_z^\beta)$，在差分除以 $d$ 后仍是同阶。再计入开关余项与观测误差，恢复 $z$ 的误差为 $O(Lh_z^\beta+\eta/(d^2h_z))$。

在两个外侧方向做短比较，得到点值 $U_1,U_3$ 至精度 $O(R_w)$。由 $w-\lambda(2t_i-1)U_i=U_i+dx_iU_i^2/(2z)$ 解出 $w,\lambda$。两行中 $\lambda$ 的系数符号相反且有正下界，$z$ 的误差传递乘上 $O(d)$，所以两项误差都是 $O(R_w+dR_z)=O(R_w)$。取 $\lambda=0$ 的子类即给出 $z,w$ 的原下界。
