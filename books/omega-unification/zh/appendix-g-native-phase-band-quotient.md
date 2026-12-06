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

## 固定带宽区间内的精确恢复

在已知正谱的实验中，若 $\gamma>0$，则在任一固定且有内部的正尺度区间中，适当选取 $k+1$ 档确定性带宽，可将整组谱簇的符号改变量恢复到一个共同符号。这里使用两方向的精确平面均值，无须规定正的检测阈值。反过来，当 $X$ 足够大时，任何预先声明的至多 $k$ 档确定性正带宽，对任一合法正阈值 $d$，都存在对称分配与合法备择精确不可区分的情形。两标架可以有同一个规定的 $\gamma\in(0,1/2]$。

在使 $H_X,1,r,\ldots,r^{k-1}$ 的求值矩阵可逆的 $k+1$ 个节点，应用逆矩阵可恢复 $a=n_E$ 以及向量多项式 $2B_Xp(r)m_E$ 的各个系数。此处 $d$ 可取任一固定正数作归一化。读数给出 $\gamma^2=1-\|a\|^2$。若所有向量系数都为零，由 $\gamma>0$ 知 $m_E\ne0$，故 $p=0$。否则取非零系数共同所在直线的任一单位定向 $e$。由 $n\cdot m=0$ 将两法分量联系起来，得到
$$
 \|m_E\|=\left(1+\frac{(a\cdot e)^2}{\gamma^2}\right)^{-1/2}.
$$
将每个向量系数投影到 $e$，再除以 $2B_X\|m_E\|$，可得只差一个共同符号的标量多项式。在 $x_i$ 处的符号改变量为 $dD_{\min}p(-x_i/X)/(u_{x_i}\prod_{j\ne i}(x_j-x_i))$。将 $m$ 反向并同时反转所有改变量会保留读数，所以共同符号确实不可区分。

证明反向结论时，固定谱满足 $1-\sup_{z>0}v(z)>0$。在无穷远处 $v\to0$。在零附近，若 $S(0)=\int x^{-1}\,d\mu(x)$ 有限，则由支配收敛及谱在唯一能使 $u_x^2=1$ 的点 $x=1/4$ 外有正质量，得 $v(0)<1$。若 $S(0)=\infty$，则 $z\downarrow0$ 时 $S(z)\to\infty$，而 $S_2(z)\le\int(x+1/4)^{-2}\,d\mu(x)\le16\int(1+x)^{-1}\,d\mu(x)$，故 $v\to0$。再用正轴上的连续性和严格不等式 $v<1$，即得一致间隔。在声明的带宽处以次数至多为 $k-1$ 的多项式插值 $H_X$，归一化为 $\mathcal L_X(p)=1$。在这些节点，合法备择满足 $t(z)=\tau(1-v(z))/2$，其中 $\tau>0$ 固定。正预解式权重又给出 $|t(z)|\le\max_i u_{x_i}=O(X^{-1/2})$。因此由一致间隔可知，$X$ 足够大时 $\tau<1$，且这个结论对声明带宽集合和合法阈值 $d$ 一致。于是可令两标架具有同一法分量大小，并使各带宽的所有平面读数相同。[等法分量构造](appendix-g-native-tangent-admission-mask.md#ou-native-signed-observer-cluster-widths)

## zeta 谱的固定带宽参数

对聚并 zeta 谱簇及固定正区间 $K$，令 $H(r)=(1+r)^k/\sqrt r$。有
$$
 \beta_X\longrightarrow
 \inf_{\deg p\le k-1,\ |p(-1)|=1}\inf_{\lambda\in\mathbb R}
       \|p-\lambda H\|_{\infty,K}>0 .
$$
zeta 预解式的渐近式给出 $S(rX)/S(X)\to r^{-1/2}$ 在 $K$ 上一致成立，且此处 $v(rX)\to0$，故 $H_X$ 一致趋于 $H$。此外，在系数有界集合中 $\mathcal L_X(p)$ 一致趋于 $|p(-1)|$。后一结论来自全部求值点趋于 $-1$、各权重至多为一且至少一个权重等于一。由于 $H$ 在 $K$ 上不是次数至多为 $k-1$ 的多项式，系数对上的极限范数正定。各范数在系数单位球面上一致收敛，故目标有界且满足归一化的最小值点具有一致系数界。任一子列极限满足 $|p(-1)|=1$，给出下极限。反之，把极限问题的极值对除以趋于一的 $\mathcal L_X(p)$，即得上极限。正定范数和闭归一化约束也保证极限值严格为正。

## 带符号恢复的稳定性

固定已知法分量大小 $\gamma\in(0,1/2]$，沿用求值行列式最大的带宽设计。令 $\delta_X=\operatorname{dist}_{\infty,K}(H_X,\mathcal P_{k-1})$，即 $H_X$ 到次数至多为 $k-1$ 的多项式空间的正距离。若在所选带宽，乘以已知因子之前的各平面条件均值向量的欧氏误差至多为 $\xi$，则可构造符号改变量的估计，使
$$
 \min_{s=\pm1}\max_i|\widehat d_i-sd_i|
 \lesssim
 \frac{d\,\xi}{B_X\beta_X}
 +\left(\max_i |d_i|\right)\min(1,\xi/\delta_X).
$$
隐含常数可依赖固定谱、带宽区间、尺度界、$k$ 和 $\gamma$。其中 $d>0$ 是 $B_X$ 所用的任一参考归一化。

乘以已知因子后，将有噪声的读数插值为 $H_X\widetilde a+\widetilde g$。精确插值为 $H_Xa+g$，其中 $g=2B_Xp\,m_E$。求值节点的范数界使向量函数在 $K$ 上的误差至多为 $E=O(\xi)$。对任一平面单位向量 $f$，由 $\delta_X$ 的定义，沿 $f$ 的分量给出 $|f\cdot(\widetilde a-a)|\delta_X\le E$。多项式误差的商范数不等式给出 $\beta_X\mathcal L_X(f\cdot(\widetilde g-g))\le E$。对 $f$ 取最大值，得到
$$
 \|\widetilde a-a\|\le E/\delta_X,\qquad
 \max_i\frac{D_{\min}}{D_i}\|(\widetilde g-g)(-x_i/X)\|\le E/\beta_X.
$$
记 $\sigma_i=\operatorname{sgn}(\prod_{j\ne i}(x_j-x_i))$，则 $\widetilde v_i=\frac{d}{2B_X}\sigma_i\frac{D_{\min}}{D_i}\widetilde g(-x_i/X)$ 对 $d_i m_E$ 的估计误差至多为 $d E/(2B_X\beta_X)$。

将 $\widetilde a$ 投影到半径 $\sqrt{1-\gamma^2}$ 的圆上，记为 $\widehat a$。若 $\widetilde a=0$，取圆上任一点。由最近点不等式及圆的直径，$\|\widehat a-a\|\lesssim\min(1,\xi/\delta_X)$。对圆上的 $a$，令 $T_a=I+aa^{\mathsf T}/[\gamma(1+\gamma)]$。它在平行及垂直于 $a$ 的方向上特征值分别为 $1/\gamma$ 和 $1$，故 $T_a^2=I+aa^{\mathsf T}/\gamma^2$。由 $n$ 和 $m$ 正交得 $\|T_a m_E\|=1$。此外 $a\mapsto T_a$ 在圆上是 Lipschitz 的。因此，$w_i=T_{\widehat a}\widetilde v_i$ 与 $d_i u$ 的误差至多为 $\varepsilon$，其中 $u=T_a m_E$ 是共同单位向量，$\varepsilon$ 的量级由所述上界右侧给出。

取与长度最大的某个非零 $w_i$ 同向的单位向量 $e$，令 $\widehat d_i=e\cdot w_i$。若全为零，则输出零。对非零读数，令 $D=\max_i|d_i|$。当 $D\le2\varepsilon$ 时，选择使 $s(e\cdot u)\ge0$ 的符号 $s$，得误差至多为 $\varepsilon+D$。当 $D>2\varepsilon$ 时，选中的 $w_j$ 的范数至少为 $D-\varepsilon$，且相应的 $d_j\ne0$。此时 $\|e-\operatorname{sgn}(d_j)u\|\le2\varepsilon/(D-\varepsilon)$。把各向量投影到 $e$，在同一个符号下误差至多为 $\varepsilon+2D\varepsilon/(D-\varepsilon)\le5\varepsilon$。

## 固定法分量大小时的最优确定性稳定界

沿用固定带宽区间内的正谱实验，法分量大小 $\gamma\in(0,1/2]$ 已知。恢复问题允许的改变量满足 $|d_i|\le\mu(\{x_i\})$，包括全零向量。取参考大小 $0<d\le\min_i\mu(\{x_i\})$ 定义 $B_X$。设各平面条件均值向量在乘上已知因子前，都受到欧氏范数至多为 $\xi$ 的确定性误差。在求值行列式最大的 $k+1$ 档带宽拟合合法模型，当 $X$ 足够大时可得
$$
 \min_{s=\pm1}\max_i|\widehat d_i-sd_i|\lesssim
 \frac{d\,\xi}{B_X\beta_X}.
$$
此式适用于各条件均值向量的误差至多为 $\xi$ 的情形，无须假定任何非零改变量具有正下界。常数可依赖上一节的固定参数。在 $\max_i|d_i|\le d$ 的子类上，任意误差半径所对应的最优最坏情形误差均为 $\min(d,d\,\xi/(B_X\beta_X))$ 的量级。下界允许在整个区间内自适应地选择平面测量带宽。

先比较两个法分量大小相同的合法模型。记其乘后均值函数为 $H_Xa_j+2B_Xp_jm_E^j$，其中 $j=0,1$。设函数之差在 $K$ 上的上确界范数至多为 $E$。由商范数不等式和带符号的留数公式，
$$
 \max_i\|d_i^1m_E^1-d_i^0m_E^0\|\le\varepsilon,
 \qquad \varepsilon=C\,dE/(B_X\beta_X).
$$
令 $D=\max_{i,j}|d_i^j|$。若 $D\le2\varepsilon/\gamma$，由三角不等式直接得所需的标量界。否则选取一个指标，必要时交换模型编号，使 $|d_i^1|=D$。因 $\|m_E^1\|\ge\gamma$，模型 $0$ 在该指标的向量也非零。若有需要，将 $m^0$ 和它的全部符号改变量一起反转。将所选指标的两个符号向量归一化，即知可使 $e_j=m_E^j/\|m_E^j\|$ 满足 $\|e_1-e_0\|=O_\gamma(\varepsilon/D)$。

令 $e=e_1$、$\ell_j=\|m_E^j\|$。在 $K$ 中任一固定节点，取乘后均值沿 $e^\perp$ 的分量，可得
$$
 |(a_1-a_0)\cdot e^\perp|\lesssim E+X^{-1/2}\|e_1-e_0\|.
$$
这是因为 $H_X$ 有正下界，且合法分配给出 $|t|\le\max_i u_{x_i}=O(X^{-1/2})$，故 $B_X|p_0|$ 在 $K$ 上也是这个量级。两者的法分量大小相同，因此 $\|a_1\|=\|a_0\|$，于是
$$
 |(a_1\cdot e)^2-(a_0\cdot e)^2|
 =|((a_1-a_0)\cdot e^\perp)((a_1+a_0)\cdot e^\perp)|.
$$
代入 $\ell_j=(1+(a_j\cdot e_j)^2/\gamma^2)^{-1/2}$。将 $e_0$ 换为 $e$ 的误差为 $O_\gamma(\varepsilon/D)$，再用上述平方差恒等式，得 $D|\ell_1-\ell_0|\lesssim_\gamma DE+\varepsilon$。由于 $D\le\max_i\mu(\{x_i\})\lesssim XS(X)$ 且 $D_{\min}=O(X^{k-3/2})$，有 $DB_X/d=O(X^{-1/2})$。结合 $\beta_X\le1$，可将 $DE$ 吸收到 $\varepsilon$ 中。将符号向量估计沿 $e$ 投影，再分别将 $e_0$ 和 $\ell_0$ 换为 $e$ 和 $\ell_1$，两次替换的误差均为 $O_\gamma(\varepsilon)$。除以 $\ell_1\ge\gamma$ 后得到所选共同符号下的标量界。

合法标架与合法改变量构成紧集，故有噪声的节点均值与模型之间的最大偏差可取到最小。该模型和真实模型的节点均值之差至多为 $2\xi$。有界的已知乘子及节点范数不等式给出 $E=O(\xi)$。对最大改变量至多为 $d$ 的子类，当 $\xi\ge B_X\beta_X$ 时输出零，即可把误差限制在 $d$ 以内。

对于下界，取使 $\beta_X$ 达到最小值的一对 $(p,\lambda)$，必要时同时反转两者符号使 $\lambda\ge0$。把符号改变量与待消去的标架位移 $\tau=2B_X\lambda$ 同乘 $s\in[0,1]$。用位移 $s\tau$ 作等法分量构造，得到对称零假设和最大改变量为 $sd$ 的备择。若 $s\tau=0$，则两模型取同一投影。两者的条件均值函数在整个区间的差至多为 $C s B_X\beta_X$。取 $s=\min(1,\xi/(C B_X\beta_X))$，两条曲线逐点取中值，在任一模型下都是允许的带误差响应，对自适应选取的带宽也成立。即使允许整体反号，两组改变量的最大范数距离仍为 $sd$，故至少一个模型的恢复误差不小于 $sd/2$。
