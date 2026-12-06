# 固定带宽区间内的平面检验 {#ou-native-signed-observer-band-quotient}

设 $\mu$ 是已知的固定正离散谱，总质量无穷且 $\int(1+x)^{-1}\,d\mu(x)<\infty$。对已知成功因子 $P_*>0$，固定 $k$ 并取互异的目标平方纵坐标 $x_i\in[cX,CX]$，其中 $0<c<C<\infty$ 固定。比较对称分配与仅改变这些点的符号分配、最大改变量至少为 $d$ 的备择，其中 $0<d\le\min_i\mu(\{x_i\})$。固定已知法分量大小 $\gamma\in(0,1/2]$，平面标架的其余部分未知。令 $K=[r_-,r_+]$ 为有内部的紧正区间，每次试验可依据此前的经典记录选择平方带宽 $z\in XK$ 和平面内的 Pauli 方向。实验定义见[正谱读数](appendix-g-native-tangent-admission-mask.md#ou-native-signed-observer-positive-resolvent)。

写
$$
 \begin{aligned}
 B_X &= \frac{dD_{\min}}{X^kS(X)},&
 F_X(r)&=\frac{S(rX)}{S(X)}\prod_i(r+x_i/X),\\
 H_X(r)&=(1-v(rX))F_X(r),&
 \mathcal L_X(p)&=\max_i\frac{D_{\min}}{D_i}|p(-x_i/X)|.
 \end{aligned}
$$
当 $X\to\infty$ 时，将两类错误均控制在 $1/4$ 所需的极小极大试验次数为
$$
 \Theta\!\left(\frac{1}{P_* B_X^2\beta_X^2}\right),\qquad
 \beta_X =
 \inf_{\deg p\le k-1,\ \mathcal L_X(p)=1}
 \inf_{\lambda\in\mathbb R}\|p-\lambda H_X\|_{\infty,K}.
$$
上界只需区间内的 $k+1$ 档确定性带宽，采样前即可根据已知的谱与目标位置选定。固定 $K,c,C,k,\gamma$ 和谱测度后，量级常数对谱点间隙、$X$ 及合法阈值 $d$ 一致。

这里 $D_i=u_{x_i}\prod_{j\ne i}|x_j-x_i|$、$D_{\min}=\min_iD_i$，制备系数为 $u_x=\sqrt{x}/(x+1/4)$。

## 条件均值与商范数

条件均值乘以 $(1+v)F_X$ 后为 $y(r)=H_X(r)a+2B_Xp(r)m_E$。对备择有 $\mathcal L_X(p)\ge1$。逐点比较预解式核，并用 $v(rX)$ 在 $K$ 上一致趋于零，可给出 $H_X$ 和测量乘子的统一正下界及上界。将预解式核在正点附近展开为等比级数并逐项积分，得 $S$ 和 $S_2$ 在正轴上实解析。固定 $X$ 并令 $r\to\infty$ 时，因 $zS(z)\to\infty$ 和 $v(z)\to0$，有 $H_X(r)/r^{k-1}\to\infty$。因此 $H_X$ 在 $K$ 上不能与次数至多为 $k-1$ 的多项式相同。

所以 $(p,\lambda)\mapsto\|p-\lambda H_X\|_{\infty,K}$ 是 $k+1$ 维系数空间上的范数。固定 $X$ 时，它的有界下水平集紧，而闭的归一化约束排除零。$\beta_X$ 的下确界因而可达且为正。取 $p=1,\lambda=0$ 可知 $\beta_X\le1$。

## 上界

在 $H_X$ 与次数至多为 $k-1$ 的单项式张成的空间中，选取 $K$ 中 $k+1$ 个节点，使相应求值行列式的绝对值最大。由紧性及这些函数的线性无关性，此最大值可达且非零。在 $K$ 内，每个基本插值函数的绝对值都至多为一。因为在求值矩阵中以任意 $r\in K$ 处的求值行替换对应节点行，得到的行列式之比就是该基本函数在 $r$ 处的值。故对空间内任意 $f$，
$$
 \|f\|_{\infty,K}\le(k+1)\max_j |f(r_j)|.
$$

在所选节点中固定一处 $r_0$，将 $y(r_j)$ 减去 $H_X(r_j)y(r_0)/H_X(r_0)$。所得为 $2B_Xm_Ef(r_j)$，其中
$$
 f=p-\frac{p(r_0)}{H_X(r_0)}H_X.
$$
由 $\beta_X$ 的定义及齐次性，$\|f\|_{\infty,K}\ge\beta_X\mathcal L_X(p)\ge\beta_X$。因此某个残差的范数至少为 $2B_X\gamma\beta_X/(k+1)$。零假设下所有残差为零。在各节点沿两条正交方向用普通有符号估计，方差为 $O(1/(NP_*))$。已知乘子及参考项系数有界，故残差估计保持该方差量级。取与分离量成比例的精度和阈值，即得上界。

## 下界

取使 $\beta_X$ 达到最小值的一对 $(p,\lambda)$，得到最大改变量恰为 $d$ 的合法备择。若有需要同时反转两者的符号，使 $\lambda\ge0$。在任一固定内部节点，合法改动保证 $|t(z)|\le\max_i u_{x_i}=O(X^{-1/2})$，由乘子关系得 $B_X|p(r)|=O(X^{-1/2})$。于是由 $H_X$ 的正下界、$\beta_X\le1$ 和 $B_X=O(X^{-1/2})$，有 $\tau=2B_X\lambda=O(X^{-1/2})$。

当 $X$ 足够大时，$\tau<1$，可选允许的备择标架，使 $a_0=a+\tau m_E$ 与 $a$ 的范数相同，零假设则取投影 $a_0$。$\tau=0$ 时直接取 $a_0=a$。等法分量的提升见[带宽数下界](appendix-g-native-tangent-admission-mask.md#ou-native-signed-observer-cluster-widths)。两组乘后均值之差为 $2B_X(p-\lambda H_X)m_E$，范数至多为 $2B_X\beta_X$。还原至实际条件均值时，乘子有正下界，故保持同一量级。成功概率相同，且任一零假设的条件平面均值满足 $1-\mu_0^2\ge\gamma^2$。每档和每个方向上的单次试验卡方散度均为 $O(P_*B_X^2\beta_X^2)$。用[自适应 KL 散度的链式论证](appendix-g-native-tangent-admission-mask.md#ou-native-signed-observer-planar-trials)，得匹配下界。

## 单原子情形

当 $k=1$ 时，常数一由 $\lambda H_X$ 逼近的最优值使$H_{\min}$ 与 $H_{\max}$ 处的误差等大，故
$$
 \beta_X=\frac{H_{\max}-H_{\min}}{H_{\max}+H_{\min}}.
$$
[稀疏谱例子](appendix-g-native-tangent-admission-mask.md#ou-native-signed-observer-lacunary-band)给出了这个差值趋于零的精确量级。
