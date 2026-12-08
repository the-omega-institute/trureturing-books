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

## 缩放后的谱支撑与固定带宽稳定性

对已知正谱，写 $y_i=x_i/X$，并令 $\pi_X$ 为 $u=x/X$ 在归一化正预解式权重 $d\mu(x)/[(x+X)S(X)]$ 下的分布。记 $d\vartheta_X(u)=(1-u_{Xu}^2)\,d\pi_X(u)$、$Q_Y(r)=\prod_i(r+y_i)$ 和 $G_Y(u)=(1+u)^{-k}\prod_i(u-y_i)$。最后一个式子在 $u=\infty$ 处连续延拓为一。$H_X$ 到次数至多为 $k-1$ 的多项式空间的距离满足
$$
 c_0\int G_Y(u)^2\,d\vartheta_X(u)
 \le \delta_X
 \le C_0\int |G_Y(u)|\,d\vartheta_X(u).
$$
两个常数对 $y_i\in[c,C]$ 一致。此外 $\beta_X\gtrsim\delta_X$。若 $y_i$ 具有一致正间距，则当 $X\to\infty$ 时 $\beta_X\asymp\delta_X$。

由定义得到积分恒等式
$$
 H_X(r)=Q_Y(r)\int\frac{1+u}{r+u}\,d\vartheta_X(u).
$$
在 $K$ 中取 $2k+1$ 个互异的固定节点 $r_j$。线性泛函
$$
 L(f)=\sum_j\frac{Q_Y(r_j)f(r_j)}{\prod_{\ell\ne j}(r_j-r_\ell)}
$$
消去全部次数至多为 $k-1$ 的多项式 $p$。实际上，它在 $p$ 上的值是 $Q_Yp$ 的 $2k$ 次项系数，由插值公式可知该系数为零。$L$ 在 $C(K)$ 上的范数对目标位置一致有界。部分分式恒等式为
$$
 \sum_j\frac{Q_Y(r_j)^2}{(u+r_j)\prod_{\ell\ne j}(r_j-r_\ell)}
 =\frac{Q_Y(-u)^2}{\prod_j(u+r_j)}.
$$
两边在各单极点的留数一致，且在无穷处都趋于零。因此 $L(H_X)$ 等于 $(1+u)Q_Y(-u)^2/\prod_j(u+r_j)$ 对 $\vartheta_X$ 的积分。各比值 $(u+r_j)/(1+u)$ 有固定正下界及上界，故 $L(H_X)\asymp\int G_Y^2\,d\vartheta_X$。由泛函的消去性质，$L(H_X)\le\|L\|\delta_X$。

证明上界时，在 $K$ 中用 $k$ 个互异的固定节点插值 $H_X$。对有限的 $u$，把 $Q_Y(r)/(r+u)$ 写成多项式部分与 $Q_Y(-u)/(r+u)$ 之和。插值精确复现多项式部分，整个被积函数的插值余项为
$$
 (1+u)Q_Y(-u)\frac{(-1)^k\prod_j(r-r_j)}
 {(r+u)\prod_j(r_j+u)}.
$$
验证此式，只需用 $r+u$ 乘以 $(r+u)^{-1}$ 的插值余项。所得多项式在各 $r_j$ 为零，在 $r=-u$ 处取一。显示的余项在 $K$ 上的绝对值至多为 $C_0|G_Y(u)|$，且连续延拓至无穷。将余项积分便得上界。

比较 $\beta_X$ 时，在固定次数的多项式空间中，插值给出 $\|p\|_{\infty,K}\gtrsim\mathcal L_X(p)=1$。由 $H_X$ 的一致上界，若 $\|p-\lambda H_X\|_{\infty,K}$ 小于某个固定正常数，则 $|\lambda|\gtrsim1$。此时误差至少为 $|\lambda|\delta_X$。其余情形直接用 $\delta_X$ 有界。若 $y_i$ 具有一致正间距，则在负目标点插值，并用 $D_{\min}/D_i$ 的一致正下界，得 $\mathcal L_X(p)\gtrsim\|p\|_{\infty,K}$。当 $\delta_X$ 小于 $H_X$ 的一致正下界的一半时，其最佳多项式逼近 $p_*$ 满足 $\mathcal L_X(p_*)\gtrsim1$。将 $(p_*,1)$ 归一化可得 $\beta_X\lesssim\delta_X$。其余情形用 $\beta_X\le1$。

下述一致比较也适用于目标点合并的情形。在 $K$ 内选 $k$ 个固定互异节点，记 $h_X$ 为 $H_X$ 在这些节点上次数至多为 $k-1$ 的插值多项式。则
$$
 \beta_X\asymp\frac{\delta_X}{\delta_X+\mathcal L_X(h_X)} .
$$
对每个有限的 $X$，$\delta_X>0$。插值算子是到该多项式空间的有界投影，因此 $\|H_X-h_X\|_{\infty,K}\le C\delta_X$。对于满足 $\mathcal L_X(p)=1$ 的一对 $(p,\lambda)$，记误差为 $E=\|p-\lambda H_X\|_{\infty,K}$。于是 $|\lambda|\delta_X\le E$，且 $\|p-\lambda h_X\|_{\infty,K}\le(1+C)E$。多项式求值半范数满足一致界 $\mathcal L_X(q)\le C'\|q\|_{\infty,K}$，目标点合并时仍然成立。故 $1\le C''E+E\mathcal L_X(h_X)/\delta_X$。反过来，$\beta_X\le1$；若 $\mathcal L_X(h_X)>0$，取 $(h_X,1)/\mathcal L_X(h_X)$ 即得 $\beta_X\le C\delta_X/\mathcal L_X(h_X)$。这就证明了比较式，其中包含 $\mathcal L_X(h_X)=0$ 的情形。沿任意满足上述条件的序列，$\beta_X\to0$ 当且仅当 $\mathcal L_X(h_X)/\delta_X\to\infty$。

沿某个子列，设 $\pi_X$ 在 $[0,\infty]$ 上弱收敛到概率测度 $\pi_*$，且 $y_i\to y_i^*$。则未知标架的系数在 $K$ 上一致趋于
$$
 H_*(r)=\prod_i(r+y_i^*)\int_{[0,\infty]}\frac{1+u}{r+u}\,d\pi_*(u).
$$
核函数在紧乘积上联合连续，且在无穷处延拓为一。前述一致估计给出 $v(rX)\to0$，故 $1-v(rX)$ 在 $K$ 上一致趋于一。将有限节点界用于 $H_*$，并以 $\pi_*$ 替换 $\vartheta_X$，可知 $H_*$ 到多项式空间的距离为零当且仅当 $\pi_*$ 支撑在有限集合 $\{y_i^*\}$ 上。只要极限测度在该集合外有正质量，$\beta_X$ 就沿此子列保持正下界。若目标极限互异，则极限测度支撑在目标集合上也足以推出 $\beta_X\to0$。

对 zeta 预解式，极限分布在正轴上的密度是 $u^{-1/2}/[\pi(1+u)]$。以 $u=rt^2$ 代换，算得该密度对 $(1+u)/(r+u)$ 的积分为 $r^{-1/2}$，与 zeta 的渐近式一致。此变换确定紧化空间上的概率分布。在 $r=1$ 附近展开得到 $(1+u)^{-1}$ 的全部矩，再用多项式在 $[0,1]$ 的连续函数空间中稠密。该分布在任一有限目标集合外都有正质量，故商范数保持正下界。

## 多项式相容性检验的精确宽度数

令 $Q(r)=\prod_{i=1}^k(r+y_i)$，其中 $y_i>0$，允许重根。记 $o$ 为重数为奇数的不同目标位置数。对 $[0,\infty]$ 上的任意概率测度 $\eta$，记
$$
 H_\eta(r)=Q(r)\int_{[0,\infty]}\frac{1+u}{r+u}\,d\eta(u).
$$
要通过精确读数与次数至多 $k-1$ 的某个多项式是否相容来判定 $\eta$ 是否支撑在目标集合上，所需预定互异正宽度的最小数目是 $k+o+1$。目标互异时为 $2k+1$。在已知谱的平面恢复实验中，干扰列 $H_X$ 事先给定，沿用 $k+1$ 个宽度的设计。

取 $n=k+o+1$ 个宽度 $r_j$，令
$$
 P(u)=\prod_{y:\operatorname{mult}(y)\text{ 为奇数}}(y-u),\qquad
 \frac{P(u)}{\prod_{j=1}^n(u+r_j)}=\sum_j\frac{a_j}{u+r_j}.
$$
左边在无穷远处按 $O(u^{-k-1})$ 衰减，故 $\sum_j a_jr_j^m=0$ 对 $0\le m\le k-1$ 成立。将 $Q(r)$ 除以 $r+u$，消去商多项式后得到
$$
 \sum_j a_jH_\eta(r_j)=\int_{[0,\infty]}
 \frac{(1+u)Q(-u)P(u)}{\prod_{j=1}^n(u+r_j)}\,d\eta(u).
$$
左边对任意次数至多 $k-1$ 的多项式读数取零。右边的被积函数非负，零点恰为不同的目标位置。在零处它严格为正，在无穷远处的连续延拓值为一，因为分子与分母同次且 $k+o$ 为偶数。反过来，测度若支撑在目标集合上，每个原子都消去 $Q$ 的一个因子，$H_\eta$ 本身就是所需多项式。

若 $n\le k$，任何一组读数都有次数至多 $k-1$ 的插值多项式。若 $k<n\le k+o$，任取一个消去多项式读数的线性泛函 $a$。由于 $\sum_j a_jr_j^m=0$ 对 $0\le m\le k-1$ 成立，$\sum_j a_j/(u+r_j)$ 可写成分母为 $D(u)=\prod_{j=1}^n(u+r_j)$、分子次数至多 $n-k-1\le o-1$ 的有理函数。由奇重数的目标位置分出的每个区间中，选一个正点 $b_i$，避开偶重数目标。将所得 $o+1$ 点从小到大排列。$Q(-b_i)$ 的符号交替，差商权重 $w_i=1/\prod_{\ell\ne i}(b_i-b_\ell)$ 的符号也交替。对于任意次数至多 $o-1$ 的多项式 $P_0$，都有 $\sum_iw_iP_0(b_i)=0$。将 $w_iD(b_i)/[(1+b_i)Q(-b_i)]$ 同乘 $(-1)^o$，再归一化，即得各 $b_i$ 处的正概率。对每个泛函 $a$，上面的积分恒等式仍成立，其中 $P$ 换为该泛函对应的分子多项式。积分由差商恒等式等于零。因此这份全部支撑在目标集合外的测度，其读数也属于多项式读数空间。对任意少于 $k+o+1$ 个预定宽度，检验都会有这种歧义。

## 相同的极限谱支撑可有不同的稳定性

取 $k=2$、$M_n=2^{2^n}$ 和 $X_n=M_n^3$。在第 $n$ 组的 $X_n$ 与 $X_n(1+g_n)$ 两点各放置质量 $M_n$，分别取 $g_n=M_n^{-1/4}$ 与 $g_n=M_n^{-1}$，得到两个固定的离散正谱。两者总质量皆无穷，而加权质量 $\int(1+x)^{-1}\,d\mu(x)$ 由 $\sum_n O(M_n^{-2})$ 控制。取 $X=X_n$ 时，目标是第 $n$ 组的两个原子。

在归一化前，目标组在宽度 $X_n$ 下的预解式质量为 $M_n/X_n$ 量级。对 $n\ge2$，此前各组的位置一致为 $o(X_n)$，且其质量之和与 $M_{n-1}$ 同阶，因而此前各组的预解式质量与 $M_{n-1}/X_n$ 同阶。此后各组的预解式质量至多为 $O(M_{n+1}^{-2})$。归一化后，在 $\pi_{X_n}$ 下两个目标各有常数量级的质量，此前各组质量与 $\epsilon_n=M_n^{-1/2}$ 同阶，此后各组质量为 $O(M_n^{-2})$。由于本谱上 $1-u_x^2$ 有一致正下界，这些量级对 $\vartheta_{X_n}$ 也成立。两个目标都趋于一且外部质量趋于零，因此两种构造的 $\pi_{X_n}$ 都弱收敛到 $u=1$ 处的单位点质量。

有限节点证书给出 $\delta_{X_n}\asymp\epsilon_n$。下界来自此前各组，此前各组的缩放位置一致满足 $u=o(1)$，所以 $G_Y(u)^2$ 有正下界。上界使用 $G_Y$ 在目标组上为零、处处一致有界，并且外部质量为 $O(\epsilon_n)$。

令 $a_i=\vartheta_{X_n}(\{y_i\})$。目标组对 $H_{X_n}$ 的贡献为
$$
 T_n(r)=a_1(1+y_1)(r+y_2)+a_2(1+y_2)(r+y_1).
$$
各因子 $1+y_i$ 来自核在 $u=y_i$ 处的分子。核在紧化空间上一致有界，外部谱对干扰列的贡献在 $K$ 上的范数为 $O(\epsilon_n)$。固定插值算子有界且复现 $T_n$，故 $\|h_{X_n}-T_n\|_{\infty,K}=O(\epsilon_n)$。$T_n$ 在两个负目标点的取值绝对值为 $a_1(1+y_1)g_n$ 和 $a_2(1+y_2)g_n$。两个系数都有一致正下界，而求值权重至多为一且其中一个为一，所以 $\mathcal L_{X_n}(T_n)\asymp g_n$。一致求值界给出
$$
 \big|\mathcal L_{X_n}(h_{X_n})-\mathcal L_{X_n}(T_n)\big|
 =O(\epsilon_n).
$$
当 $g_n=M_n^{-1/4}\gg\epsilon_n$ 时，$\beta_{X_n}$ 与 $\epsilon_n/g_n=M_n^{-1/4}$ 同阶，趋于零。当 $g_n=M_n^{-1}\ll\epsilon_n$ 时，$\beta_{X_n}$ 保持正下界。两个例子具有相同的极限谱分布和相同的带重数极限目标。不同的稳定性来自目标间距相对外部谱质量的量级。

## 法向分量幅值未知时的最优恢复界

平面实验中，若法向分量幅值 $\gamma$ 未知，但有固定正下界 $\gamma\ge\gamma_0>0$，仍可使用原来的宽度设计。在完整合法偏移盒上，恢复误差上界仍为 $O_{\gamma_0}(d\xi/(B_X\beta_X))$。在半径为 $d$ 的子盒上，只要允许的法向分量幅值包含 $(0,1/2]$ 中某个固定值，最坏情形误差量级就是 $\min(d,d\xi/(B_X\beta_X))$。下界采用法向分量幅值固定于该值的子族。

设 $W_X=\mathcal L_X(h_X)$，其中 $h_X$ 是前面得到合并判据时所用的固定节点插值多项式。对任意目标间距一致地有
$$
 \delta_X+W_X\gtrsim D_{\min}X^{-(k-3/2)}.                 \tag{1}
$$
由目标间距和 $u_x$ 的界，右边一致有界，故当 $\delta_X$ 大于某个适当的小正常数时即可得到此界。其余情形，记 $b(u)$ 为 $(1+u)Q_Y(r)/(r+u)$ 在 $k$ 个固定正节点 $r_j$ 上的插值多项式的 $r^{k-1}$ 项系数。由多项式除法与 $(r+u)^{-1}$ 的插值首项系数可得
$$
 b(u)=(1+u)\left(1+\frac{(-1)^{k-1}Q_Y(-u)}
                                   {\prod_j(r_j+u)}\right).
$$
固定节点上的函数值一致有界，插值系数线性依赖于这些值，所以 $b$ 在紧化正轴上一致有界。由于 $(1+u)^k/\prod_j(r_j+u)$ 一致有界，取充分小的固定 $\eta>0$，在 $|G_Y(u)|\le\eta$ 上，括号中分式的绝对值至多 $1/2$，故 $b(u)\ge1/2$。由平方证书，补集的 $\vartheta_X$ 质量至多为 $C\delta_X/\eta^2$，而大 $X$ 时总质量 $1-v(X)$ 至少为 $1/2$。因此当 $\delta_X$ 小于充分小的固定阈值时，积分给出 $h_X$ 首项系数的正下界。在有限 $X$ 时互异的负目标点处应用拉格朗日插值公式，首项系数绝对值至多为
$$
 \sum_i\frac{|h_X(-y_i)|}{\prod_{j\ne i}|y_i-y_j|}
 \le W_X\frac{X^{k-1}}{D_{\min}}\sum_i u_{x_i}
 \lesssim W_X\frac{X^{k-3/2}}{D_{\min}}.
$$
由此得到 (1)。

对任意合法偏移，令 $D=\max_i|d_i|$。有 $D\lesssim XS(X)$ 和 $D B_X/d\lesssim D_{\min}X^{-(k-1)}$。结合 (1) 与商范数比较式得到
$$
 \frac{D B_X\beta_X}{d\,\delta_X}\lesssim X^{-1/2}.
$$
用前面的 $k+1$ 节点估计法，$a$ 的估计误差为 $O(\xi/\delta_X)$，各 $d_i m_E$ 的估计误差为 $O(d\xi/(B_X\beta_X))$。将 $a$ 的估计值投影到半径为 $\sqrt{1-\gamma_0^2}$ 的闭圆盘即可。在该圆盘上令 $\gamma(a)=\sqrt{1-\|a\|^2}$ 并取 $T_a=I+aa^{\mathsf T}/[\gamma(a)(1+\gamma(a))]$。此映射有界且满足 Lipschitz 界，两个界的常数只依赖于 $\gamma_0$。由正交性，真实的 $T_a m_E$ 为单位向量。变换后的向量近似 $d_i$ 乘以该公共单位向量，误差为 $O_{\gamma_0}(d\xi/(B_X\beta_X)+D\min(1,\xi/\delta_X))$。上式表明第二项可吸收到第一项中。从最大范数向量确定公共方向，即可将所有偏移恢复到一个整体符号的歧义内。对子盒而言，当误差尺度超过 $d$ 时直接输出零。将两个假设中的法向分量幅值限制为 $(0,1/2]$ 内同一个允许值，即得到下界。

## 紧化谱极限的实现

任给 $[0,\infty]$ 上的概率测度 $\eta$，以及一列允许重复的正目标极限 $y_i$，存在一个固定的离散正谱 $\mu$，其总质量无穷且 $\int(1+x)^{-1}\,d\mu(x)<\infty$，并存在尺度 $X_n\to\infty$，使得每个尺度上都有互异目标原子 $x_i$，满足 $x_i/X_n\to y_i$，且 $\pi_{X_n}\Rightarrow\eta$。$\vartheta_{X_n}$ 具有同样的弱极限。

取增长至多为线性且趋于无穷的 $L_n>1$，使所有目标极限都落在 $[L_n^{-1},L_n]$ 的内部。在紧化坐标 $t=(1+u)^{-1}$ 中，先把概率截到该区间的像，再以网格尺度至多 $1/n$ 的有限概率近似。所得有限概率弱收敛到 $\eta$。再混入总质量 $1/(n+1)$、均匀分布在 $k$ 个互异点 $y_{i,n}\to y_i$ 上的概率成分。取这些点也位于同一区间。合并重合原子，得到有限概率 $\eta_n=\sum_j w_{n,j}\delta_{u_{n,j}}$，每个目标点都有正质量。

令 $A_n=2^{-2^n}$。前 $n-1$ 个谱块确定后，取充分大的 $X_n$，使区间 $[X_n/L_n,X_nL_n]$ 位于所有此前谱点之上，并满足 $X_n/L_n\ge n$、$A_n X_n\ge 2^n$ 和 $\sum_{m<n}\mu_m((0,\infty))/X_n\le A_n/n$。定义
$$
 \mu_n=\sum_j A_nX_n(1+u_{n,j})w_{n,j}\delta_{X_nu_{n,j}},
 \qquad \mu=\sum_n\mu_n .
$$
每个谱块的质量至少为 $A_nX_n$，所以总质量无穷。由 $1+x\ge x$，第 $n$ 块的加权质量至多为 $A_n(1+L_n)$，所以总加权质量有限。谱块逸向无穷远，谱为局部有限的离散谱。在尺度 $X_n$，本块对 $S(X_n)$ 的贡献恰为 $A_n$，对未归一化缩放预解式测度的贡献恰为 $A_n\eta_n$。此前各块的贡献至多为 $A_n/n$，此后各块的贡献由同样的加权估计控制，至多为 $\sum_{m>n}A_m(1+L_m)=o(A_n)$。因此，归一化后的测度与 $\eta_n$ 的全变差距离为 $o(1)$，从而弱收敛到 $\eta$。

$\pi_{X_n}-\vartheta_{X_n}$ 为正测度，总质量等于 $v(X_n)\to0$。也可直接在本谱块上用 $u_x^2=O(L_n/X_n)$ 的一致界，并用其余各块总质量为 $o(1)$。因此两者具有同样的弱极限。这个构造在固定谱的一个尺度子列上实现了预定极限测度及预定的有限个正目标极限。

## 合法谱在有限尺度的精确相容性

固定 $X>0$、互异的正目标位置 $y_i$ 和 $n$ 个预定互异的正归一化宽度 $r_j$。当 $n\ge 2k+1$ 时，对任意合法的无限质量谱，已知列 $H_X(r_j)$ 都无法与次数至多 $k-1$ 的多项式相容。对于 $n\le2k$ 的任意一组宽度，存在一个包含 $k$ 个目标原子 $x_i=Xy_i$ 的合法离散正谱，总质量无穷，且这些值精确相容。该谱按声明的有限尺度宽度选取。

前一结论由互异目标的正证书给出。$\vartheta_X$ 在目标集合外有正质量，因为删去有限个目标原子和唯一的点 $x=1/4$，不足以耗尽原谱的无限质量。当 $n\le k$ 时任意读数都可以插值。以下设 $k<n\le2k$，令 $m=n-k-1$ 且 $D(u)=\prod_{j=1}^n(u+r_j)$。消去多项式读数空间的线性泛函，其核的分子为次数至多 $m$ 的多项式。因此，只需让测度消去下列 $m+1$ 个有界测试函数
$$
 \psi_\ell(u)=\frac{(1+u)Q(-u)u^\ell}{D(u)},\qquad 0\le\ell\le m .
$$
像任意测度的下界证明那样，取与目标交错的 $k+1$ 个正点 $b_i$，同时避开 $1/(4X)$。同一构造得到正权重 $p_i$，使得 $\sum_i p_i\psi_\ell(b_i)=0$ 对所有 $\ell\le m$ 成立，因为 $m\le k-1$。矩阵 $A_{\ell i}=\psi_\ell(b_i)$ 等于矩形范德蒙德矩阵乘以非零的列因子，因而有满行秩和一个固定的右逆。

取几何增长的点列 $u_j\to\infty$，使其超出所有 $b_i$、目标和 $1/(4X)$。在未归一化的变换测度中加入尾部 $\nu_\varepsilon=\varepsilon\sum_j(1+u_j)^{-1}\delta_{u_j}$。其关于 $\psi_\ell$ 的矩向量为 $O(\varepsilon)$。用右逆将 $p_i$ 调整 $O(\varepsilon)$，使调整后的交错点质量与尾部的总矩向量精确为零。取充分小的正 $\varepsilon$，所有调整后的权重仍严格为正。

对选定支撑上的每个 $u$，将未归一化变换测度的质量乘以 $X(1+u)/(1-u_{Xu}^2)$，恢复位于 $x=Xu$ 的原谱质量。变换后的尾部在每个 $u_j$ 的质量与 $\varepsilon X$ 同阶，因此总质量无穷，且关于 $(1+x)^{-1}$ 的加权质量有限。最后在每个 $x_i$ 加入正的原谱质量。由于 $Q(-y_i)=0$，其变换质量对所有测试函数的贡献为零。即使 $x_i=1/4$，对应变换质量为零，结论仍成立。除以 $S(X)$ 只引入公共正因子。最终所得 $\vartheta_X$ 满足所有消去方程，故 $H_X$ 在这些宽度上精确满足多项式相容性。

## 接近盲测平面时的最优恢复界

令 $0<\gamma_0\le1/4$ 随尺度变化，允许所有满足 $\gamma\in[\gamma_0,1/2]$ 的标架。在固定带宽内确定性恢复半径为 $d$ 的偏移盒时，极小极大误差的一致上界为
$$
 O\!\left(
 d\min\left\{1,\ \xi
  \left(\frac{1}{\gamma_0 B_X\beta_X}
       +\frac{1}{\gamma_0^2\delta_X}\right)
 \right\}\right).
$$
在完整合法偏移盒上，同一构造给出不截断的界，其中第二项的 $d/(\gamma_0^2\delta_X)$ 改为 $D/(\gamma_0^2\delta_X)$，$D=\max_i|d_i|$ 为真实偏移的最大幅值。若带宽区间的 $\beta_X$ 与 $\delta_X$ 都有一致正下界，半径为 $d$ 的偏移盒上，极小极大误差量级为
$$
 \Theta\!\left(
 d\min\left\{1,\ \xi
  \left(\frac{1}{\gamma_0 B_X}+\frac{1}{\gamma_0^2}\right)
 \right\}\right).
$$
固定 $k$ 时，这些常数在充分大的 $X$ 上对 $\gamma_0$ 一致。下界允许在带内自适应选取宽度，其中用于法向分量校准的那一对模型只用到 $\gamma\in[\gamma_0,2\gamma_0]$。

证明上界，使用原来的 $k+1$ 节点恢复法。$a$ 的误差为 $O(\xi/\delta_X)$，各 $z_i=d_i m_E$ 的误差为 $O(d\xi/(B_X\beta_X))$。将 $a$ 的估计投影到 $\gamma(a)\ge\gamma_0$ 的闭圆盘，保持原有误差量级。记投影及其法向分量幅值为 $\widehat a,\widehat\gamma$。$T_{\widehat a}$ 的算子范数至多为 $1/\gamma_0$。令 $f(s)=1/[s(1+s)]$，对真实的 $m_E$ 使用分解
$$
 T_{\widehat a}-T_a
 = f(\widehat\gamma)(\widehat a\widehat a^{\mathsf T}-aa^{\mathsf T})
  +[f(\widehat\gamma)-f(\gamma)]aa^{\mathsf T}.
$$
第一项作用在 $m_E$ 上的范数至多为 $2\|\widehat a-a\|/\gamma_0$。由正交关系得 $|a\cdot m_E|\le\gamma$，由 $f(s)=1/s-1/(1+s)$ 得 $|f(s)-f(t)|\le2|s-t|/(st)$。所以第二项的作用至多为 $C|\widehat\gamma-\gamma|/\widehat\gamma$。又有 $|\widehat\gamma-\gamma|\le2\|\widehat a-a\|/(\widehat\gamma+\gamma)$，从而
$\|(T_{\widehat a}-T_a)m_E\|\lesssim\|\widehat a-a\|/\gamma_0^2$。因此变换后的向量近似 $d_iT_a m_E$，误差量级为 $O(d\xi/(\gamma_0 B_X\beta_X)+D\xi/(\gamma_0^2\delta_X))$。用最大范数向量确定公共方向，可在一个整体符号下恢复全部标量。对小偏移盒结合零估计器即可得到截断上界。

第一项下界取平面内单位向量 $e$，用同一标架，其投影为 $a=\sqrt{1-\gamma_0^2}\,e$ 及 $m_E=\gamma_0e$。它们来自正交单位向量 $n=\sqrt{1-\gamma_0^2}\,e+\gamma_0e_\perp$ 和 $m=\gamma_0e-\sqrt{1-\gamma_0^2}\,e_\perp$，其中 $e_\perp$ 是平面的单位法向量。比较零偏移与多项式 $p=s$ 对应的偏移。由 $\mathcal L_X(1)=1$，第二个偏移向量的半径恰为 $sd$，其中 $0\le s\le1$。由于已知测量乘子有一致正下界，两组条件均值相差至多 $O(\gamma_0 B_Xs)$。用逐点中点作公共扰动响应，得到下界 $d\min(1,\xi/(\gamma_0 B_X))$ 的量级。

第二项下界采用同样方式构造法向分量幅值为 $\gamma_0$ 和 $(1+h)\gamma_0$ 的两个标架，其中 $0\le h\le1$。分别取 $p=1$ 和 $p=1/(1+h)$，使两组 $p\,m_E$ 在所有宽度相同。乘以已知乘子后的平面均值只剩 $H_X(a_1-a_0)$ 的差，且因两个法向分量幅值都至多为 $1/2$，有 $\|a_1-a_0\|\lesssim h\gamma_0^2$。两个偏移半径为 $d$ 和 $d/(1+h)$，按整体符号取商后的距离为 $dh/(1+h)$。仍取公共的中点响应，令 $h$ 与 $\min(1,\xi/\gamma_0^2)$ 同阶。两个下界的最大值与截断后的和同阶。在 $\beta_X$ 和 $\delta_X$ 有正下界时，上界中这两个量只贡献固定常数，故上下界同阶。

## 两个已标定平面的恢复 {#ou-native-signed-observer-two-planes}

沿用固定带宽和半径为 $d$ 的偏移盒，其中 $0<d\le\min_i\mu(\{x_i\})$、$\mathcal L_X(p)\le1$。在每个选定宽度，两个已知观测平面 $E_1,E_2$ 在共同坐标中给出条件均值的投影。两个平面观测同一制备。未知向量对 $(n,m)$ 可取 $\mathbb R^3$ 中任意一对正交单位向量，并在所有宽度保持固定。标定的是共同坐标中的两个平面投影。乘以共同的已知因子 $M_X(r)=(1+v(rX))F_X(r)$ 后，观测是
$$
Y(r)=H_X(r)n+2B_Xp(r)m
$$
的两个投影。两个平面在同一宽度的测量合计为一个成对宽度。设两条法线的无向夹角为 $0<\theta\le\pi/2$，记 $s_\theta=\sqrt{1-\cos\theta}$。噪声大小 $\xi$ 指乘以已知因子前，每个平面的条件均值向量允许至多 $\xi$ 的欧氏误差。

恰需 $k$ 个互异的成对宽度即可精确恢复 $k$ 个带符号偏移，允许一个整体符号。即使确定性地自适应选取宽度，少于 $k$ 个也无法保证精确恢复。为给出这 $k$ 个宽度的精确稳定量级，设 $R=(r_1,\ldots,r_k)$ 在数据产生前声明，且 $r_j\in K$，当 $j\ne\ell$ 时有 $|r_j-r_\ell|\ge\kappa>0$。允许根据已知谱和目标位置随 $X$ 调整节点，分离常数 $\kappa$ 保持不变。记 $I_R$ 为到 $\mathcal P_{k-1}$ 的节点插值算子，并令
$$
h_R=I_RH_X,\qquad W_R=\mathcal L_X(h_R).
$$
这里 $W_R$ 对应当前声明的设计，前文 $W_X$ 仍指其原来固定设计的插值量。记 $\mathfrak R_X(R,\theta,d,\xi)$ 为在这些节点、所有共享实正交单位标架、半径为 $d$ 的合法偏移盒及规定噪声上，模去一个共同符号后的最优最坏情形最大偏移误差。对充分大的 $X$，本节的书面论证给出
$$
\mathfrak R_X(R,\theta,d,\xi)
\asymp d\min\left\{1,\frac{\sqrt{W_R\xi/s_\theta}}{B_X}\right\}.
$$
常数只依赖 $K,\kappa,k,c,C$ 和固定谱，对目标间距、平面几何、合法 $d>0$ 及 $\xi\ge0$ 一致。对每个有限尺度的互异目标都有 $W_R>0$。当 $k=1$ 时 $W_R=H_X(r_1)\asymp1$，故恢复原来的单宽度平方根量级。一般的自适应策略使用 $k$ 个带噪声成对宽度时，完整的最优误差量级仍是开放问题。下面的聚并 zeta 奇偶性分析给出若干自适应尖锐范围，这里的 $k$ 宽度公式针对预先声明的设计。

使用 $k+1$ 个固定的成对宽度时，误差至多为 $C d\min(1,\xi/(s_\theta B_X\beta_X))$。当 $\beta_X$ 有正下界时，包括上文的合并 zeta 谱簇，最优误差量级为
$$
\Theta\!\left(d\min\left(1,\frac{\xi}{s_\theta B_X}\right)\right).
$$
在上述标架类下，这个线性量级的下界允许在带内自适应选取任意多个成对宽度。这些噪声估计适用于充分大的 $X$，常数对平面夹角、目标间距和允许的半径 $d$ 一致。最优线性恢复率所用的谱条件是 $\beta_X$ 的正下界。

以 $P_\ell$ 表示 $E_\ell$ 的正交投影。给单位法向量 $u_1,u_2$ 选取取向，使点积为 $\cos\theta$。由 $P_1+P_2=2I-u_1u_1^{\mathsf T}-u_2u_2^{\mathsf T}$，法向量的和、差及公共正交线分别对应特征值 $1-\cos\theta$、$1+\cos\theta$ 和 $2$。所以算子 $Y\mapsto(P_1Y,P_2Y)$ 的最小奇异值为 $s_\theta$。利用左逆恢复全向量的误差至多为 $C\xi/s_\theta$，这里用到 $M_X$ 有上界。若 $\theta=0$，可令 $m$ 为重合平面的单位法向量，令 $n$ 位于平面内。此时所有合法 $p$ 给出相同数据。

对互异节点 $r_1,\ldots,r_k$ 的精确读数，从 $Y(r_i)\cdot Y(r_j)$ 中减去 $H_X(r_i)H_X(r_j)$。由 $n,m$ 的正交单位条件，所得 Gram 矩阵是 $(2B_Xp(r_i))_{i=1}^k$ 与自身的外积。非零外积确定该向量，允许一个整体符号，零矩阵则给出零向量。对多项式插值，再应用带符号的留数公式，得到偏移。为证明宽度数不能减少，跟随固定标架下零偏移产生的记录。若使用的宽度少于 $k$，就存在次数至多为 $k-1$ 的非零多项式在这些宽度取零。将它归一化到 $\mathcal L_X(p)=1$，沿用同一个标架。由此得到不同的偏移向量和相同的观测记录。

改进的系数来自先作带符号的加权留数求值，再形成校正后的 Gram 矩阵。写 $y_i=x_i/X$，定义
$$
\begin{aligned}
\rho_i&=\operatorname{sgn}\!\left(\prod_{j\ne i}(x_j-x_i)\right)\frac{D_{\min}}{D_i},&
T_iq&=\rho_iq(-y_i),\\
\omega_i&=T_ih_R,& a_i&=T_ip=d_i/d.
\end{aligned}
$$
于是 $\|\omega\|_\infty=W_R$、$\|a\|_\infty\le1$，且 $\max_i|\rho_i|=1$。在每个有限尺度，$T$ 是多项式空间到 $\mathbb R^k$ 的同构。由于 $h_R(r_j)=H_X(r_j)>0$，$h_R$ 非零，故 $W_R>0$。正节点的一致分离使 $I_R$ 的系数及其在 $[-C,-c]$ 上的求值算子一致有界。结合 $H_X$ 的一致上界，得到 $W_R\le C_1$，不要求目标之间分离。

还需一个物理合法性比较。多项式 $p=h_R/W_R$ 对应最大偏移恰为 $d$ 的合法分配。在声明的节点，由 $B_Xp=F_Xt$ 得
$$
t(r_jX)=\frac{B_X}{W_R}(1-v(r_jX)).
$$
正预解式权重给出 $|t|\le\max_i u_{x_i}\lesssim X^{-1/2}$，而 $1-v$ 在带内一致趋于一。因此
$$
\frac{B_X}{W_R}\lesssim X^{-1/2}.
$$
此比较对当前全部设计及合法半径一致。

从两个平面的有噪声读数先恢复全向量 $\widetilde Y(r_j)$，再对其插值并应用 $T_i$。记所得向量为 $\widetilde Z_i$。精确向量及误差满足
$$
\begin{aligned}
Z_i&=\omega_i n+2B_Xa_i m,\\
\max_i\|\widetilde Z_i-Z_i\|&\le E,\qquad E=C_2\xi/s_\theta.
\end{aligned}
$$
对每对指标形成 $\widetilde G_{i\ell}=\widetilde Z_i\cdot\widetilde Z_\ell-\omega_i\omega_\ell$。精确矩阵是 $4B_X^2aa^{\mathsf T}$。由 $\|Z_i\|\le W_R+2B_X\lesssim W_R$，逐项展开内积可得
$$
\|\widetilde G-4B_X^2aa^{\mathsf T}\|_{\mathrm F}
\lesssim W_RE+E^2.
$$
这一步把直接在正节点形成 Gram 矩阵时的干扰列大小，换成了它在加权负目标点上的大小 $W_R$。

在紧盒 $[-1,1]^k$ 中选取 $\widehat a$，使 $\|4B_X^2\widehat a\widehat a^{\mathsf T}-\widetilde G\|_{\mathrm F}$ 最小。真实 $a$ 可行，故拟合外积与真实外积之差至多为上述误差的两倍。对任意 $a,b\in\mathbb R^k$，选择 $b$ 的符号使 $a\cdot b\ge0$。记 $A=\|a\|$、$D=\|b\|$、$q=a\cdot b$，则
$$
\|a-b\|^2=(A-D)^2+2(AD-q)
\le |A^2-D^2|+2\sqrt{A^2D^2-q^2}
\le(1+\sqrt{2})\|aa^{\mathsf T}-bb^{\mathsf T}\|_{\mathrm F}.
$$
最后一步用到 Frobenius 范数的平方等于 $(A^2-D^2)^2+2(A^2D^2-q^2)$。令 $\widehat d_i=d\widehat a_i$，得到误差上界 $C d(\sqrt{W_RE}+E)/B_X$。若 $W_RE\ge B_X^2$，改为输出零即可。其余情形有 $E<B_X^2/W_R\lesssim W_R/X$，故 $E\lesssim\sqrt{W_RE}$。这就用合法性比较消去了加法中的线性噪声项，并给出所述截断界。整个构造对零偏移同样适用。$\xi=0$ 时外积完全相等，该不等式给出精确恢复，真实外积为零时拟合向量也必为零。

匹配下界在全部 $k$ 个节点使用两个固定的实正交标架。取 $P_1+P_2$ 对应 $s_\theta^2$ 的单位特征向量 $e$，再取与之正交的单位向量 $f$。给定 $0\le\eta\le1$，令
$$
\begin{aligned}
\alpha&=\arctan(B_X\eta/W_R),\\
p_0&=\frac{\eta}{2}(1+h_R/W_R),&
p_1&=\frac{\eta}{2}(1-h_R/W_R),\\
n_0&=\cos\alpha\,e-\sin\alpha\,f,&
m_0&=\sin\alpha\,e+\cos\alpha\,f,\\
n_1&=\cos\alpha\,e+\sin\alpha\,f,&
m_1&=-\sin\alpha\,e+\cos\alpha\,f.
\end{aligned}
$$
两对向量各自正交且单位化，均不随宽度改变。由 $\mathcal L_X(1)=1$ 及 $\mathcal L_X(h_R)=W_R$，两个多项式都满足 $\mathcal L_X(p_j)\le\eta$。在节点处 $h_R=H_X$，$f$ 分量因 $\tan\alpha=B_X\eta/W_R$ 精确抵消，故
$$
Y_1(r_j)-Y_0(r_j)=-2B_X\eta\sin\alpha\,e.
$$
每个平面上乘因子前的差至多为 $C s_\theta B_X^2\eta^2/W_R$。这里用到 $\|P_\ell e\|\le s_\theta$ 及 $M_X$ 的正下界。另一方面，$p_0-p_1=\eta h_R/W_R$、$p_0+p_1=\eta$，所以两组偏移在取差和取和时的最大范数都恰为 $d\eta$。模去共同符号后的距离也是 $d\eta$。取 $\eta$ 为 $\min(1,\sqrt{W_R\xi/s_\theta}/B_X)$ 的充分小固定倍数，各平面逐节点的中点在两模型下都是合法噪声响应。任何估计至少在其中一模型上有 $d\eta/2$ 的误差。这证明下界，并说明平方根系数来自干扰插值多项式与常数多项式的平衡。

使用 $k+1$ 个宽度时，取 $H_X,\mathcal P_{k-1}$ 的范数控制节点，对恢复的全向量应用商范数不等式。带符号的留数公式给出 $d_i m$ 的估计，最大向量误差至多为 $C d\,\xi/(s_\theta B_X\beta_X)$。因 $m$ 为单位向量，上文最长向量法在相同误差量级下恢复偏移，允许一个整体符号。证明下界时，在同一个标架中取 $m$ 沿最弱方向，比较 $p=0$ 与 $p=t$，其中 $0\le t\le1$。在任一宽度，两个投影读数的偏差至多为 $C s_\theta B_Xt$。逐点中值在两种模型下都可作为同一噪声回应，也适用于自适应观测记录。因为 $\mathcal L_X(1)=1$，两个偏移向量模去整体符号后相距 $td$。取 $t$ 为 $\min(1,\xi/(s_\theta B_X))$ 量级，得到下界。

<a id="ou-native-coalescing-target-parity"></a>

### 聚并 zeta 目标的带宽奇偶性

现在取固定 $k$ 个实际 zeta 目标原子，令 $y_i=x_i/X\to1$，每个有限尺度的 $y_i$ 仍互异。沿用上述共享正交标架类、两个已标定平面和确定性有界投影噪声。对 $K$ 内任意互异的宽度组 $R$，仍记 $h_R=I_RH_X$ 和 $W_R=\mathcal L_X(h_R)$。本节所有量级都适用于充分大的 $X$，常数依赖固定的 $k,K,c,C$，对宽度和目标间距、平面夹角、合法半径 $d$ 及噪声半径一致。

若 $k$ 为奇数，或 $K\subset(0,1)$ 或 $K\subset(1,\infty)$，则对所有互异宽度组都有 $W_R\asymp1$，即使宽度任意接近。至多使用 $k$ 个成对宽度的确定性自适应极小极大误差为
$$
\Theta\!\left(d\min\left\{1,\frac{\sqrt{\xi/s_\theta}}{B_X}\right\}\right).
$$
若 $k$ 为偶数且 $1\in\operatorname{int}K$，令
$$
w_i=|\rho_i|=\frac{D_{\min}}{D_i},\qquad
\Delta_w=\min_{t\in\mathbb R}\max_i w_i|y_i-t|.
$$
这些 $w_i$ 是前文带符号留数系数的绝对值。对所有预先声明的互异设计取下确界，有
$$
\inf_R W_R\asymp\Delta_w,\qquad
\inf_R\mathfrak R_X(R,\theta,d,\xi)
\asymp d\min\left\{1,\frac{\sqrt{\Delta_w\xi/s_\theta}}{B_X}\right\}.
$$
两式的最优阶都由一组保持固定正分离的设计达到，下界覆盖全部互异设计。每个有限尺度的 $W_R$ 和 $\Delta_w$ 都严格为正。在偶数 $k\ge2$ 且 $1\in\operatorname{int}K$ 时，记 $B=B_X$、$\Delta=\Delta_w$、$E=\xi/s_\theta$，并记 $\mathfrak R_X^{\mathrm{ad}}$ 为至多 $k$ 次确定性自适应成对查询的极小极大误差。存在只依赖固定模型常数的 $c_0>0$，使
$$
\mathfrak R_X^{\mathrm{ad}}\asymp\frac{d\sqrt{\Delta E}}{B}
\quad\text{当 }0<E\le c_0\Delta B^2.
$$
在 $E=0$ 时可精确恢复。所有 $E\ge0$ 还满足单调下界
$$
\mathfrak R_X^{\mathrm{ad}}\gtrsim d\max\left\{\min\left(\Delta,\frac{\sqrt{\Delta E}}B\right),\min\left(1,\frac EB\right)\right\}.
$$
[任意固定偶数 $k$ 的尖锐全噪声自适应规律](appendix-g-native-even-target-adaptive-width.md#ou-native-even-target-adaptive-width)在 $1\in\operatorname{int}K$ 时补全这一结论，给出立方根中间范围、线性项和精确饱和尺度。下面的双目标证明保留其直接构造。对端点带内的两个目标，[一般端点上下界](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-all-noise)覆盖全部噪声半径，并在夹角有正下界时匹配。[带符号位移的全夹角定理](appendix-g-native-endpoint-angle-transition.md#ou-native-signed-endpoint-all-noise)在其尺度扇区内给出匹配界，[实际 ζ 零点构造](appendix-g-native-endpoint-angle-transition.md#ou-native-signed-endpoint-actual-three-regimes)实现三个恢复区间。[端点风险比较](appendix-g-native-width-band-endpoint.md#ou-native-endpoint-optimal-adaptation-gain)给出自适应相对于预先选宽度的最优收益。

这些恢复结论和下面的积分恒等式是书面证明。实际 zeta 谱的输入沿用前文的[实轴预解式渐近式](appendix-g-native-tangent-admission-mask.md#ou-native-signed-observer-cutoff-scale)及本页的紧化 Stieltjes 极限。书中冻结的经典 RH [@thm-ou-ch03-imported-rh] 用于将完整非平凡零点谱识别为临界线上的实纵坐标，实轴渐近式和下述奇偶性计算仍需各自的解析论证。

先说明为何宽度碰撞不破坏已知干扰列的插值估计。由前面的积分表示及 zeta 极限，
$$
H_X(r)=Q_Y(r)\int\frac{1+u}{r+u}\,d\vartheta_X(u),\qquad
\pi_X\Rightarrow\pi_*,\qquad
d\pi_*(u)=\frac{du}{\pi\sqrt u(1+u)}.
$$
正测度 $\pi_X-\vartheta_X$ 的总质量为 $v(X)\to0$。对每个固定 $m\ge0$，核的导数为
$$
\partial_r^m\frac{1+u}{r+u}
=(-1)^m m!\frac{1+u}{(r+u)^{m+1}}.
$$
在 $K\times[0,\infty]$ 上它联合连续且有界，无穷端的值在 $m=0$ 时为一，在 $m\ge1$ 时为零。这些界允许积分内求导。弱收敛和总变差估计先给出各个 $r$ 处的导数收敛，联合连续性再用 $K$ 上有限网把它提升为一致收敛。结合 $Q_Y\to(1+r)^k$，可得 $H_X\to H=(1+r)^k/\sqrt r$ 的 $C^{k-1}(K)$ 收敛。

牛顿差商满足 $|f[r_1,\ldots,r_{m+1}]|\le\|f^{(m)}\|_{\infty,K}/m!$。节点属于固定紧集，故牛顿基的系数一致有界。因此 $I_RH_X$ 的系数一致有界，并且在所有互异 $R$ 上一致趋于 $I_RH$ 的系数。其在固定负区间上的求值和导数也一致收敛。差商的积分表示给出节点碰撞时的连续 Hermite 延拓。这些界用于已知光滑函数的插值，任意有界节点噪声的插值算子仍可能随节点间距缩小而放大。

下面计算极限插值。写
$$
A_R(r)=\prod_j(r-r_j),\qquad C_R=\prod_j(1+r_j),\qquad
D_R(u)=\prod_j(u+r_j),\qquad h=I_RH.
$$
由 $H(r)=\pi^{-1}\int_0^\infty u^{-1/2}(1+r)^k/(r+u)\,du$，单个预解式核的插值多项式是
$$
Q_u(r)=\frac{(1+r)^k-(1-u)^kA_R(r)/A_R(-u)}{r+u}.
$$
分子在 $r=-u$ 为零，所以 $Q_u$ 是次数至多 $k-1$ 的多项式，并在各 $r_j$ 复现 $(1+r_j)^k/(r_j+u)$。将牛顿差商界用于这个光滑核，可知它的系数乘以 $u^{-1/2}$ 在零端为 $O(u^{-1/2})$，在无穷端为 $O(u^{-3/2})$，且这些界对 $R\in K^k$ 一致。故可逐系数积分，并在 $r=-1$ 求值或求导。由 $A_R(-1)/A_R(-u)=C_R/D_R(u)$ 得
$$
F(R):=h(-1)=\frac{C_R}{\pi}\int_0^\infty
\frac{u^{-1/2}(1-u)^{k-1}}{D_R(u)}\,du.
$$
对 $k\ge2$，分子中 $(1+r)^k$ 在 $-1$ 处的值和一阶导数都为零，于是
$$
h'(-1)-\frac{A_R'(-1)}{A_R(-1)}F(R)
=J(R):=\frac{C_R}{\pi}\int_0^\infty
\frac{u^{-1/2}(1-u)^{k-2}}{D_R(u)}\,du.
$$
两式在零端都可积，在无穷端分别为 $O(u^{-3/2})$ 和 $O(u^{-5/2})$。原来 $r+u$ 在 $r=-1,u=1$ 处造成的表面奇点已消去。共同的可积支配函数也允许节点参数求导，并使两式在节点碰撞时一致连续延拓。

若 $k$ 为奇数，$F$ 的被积函数非负。在固定区间 $u\in[1/4,1/2]$ 上，$C_R/D_R(u)$ 有统一正下界，所以 $F(R)\ge c_0>0$。共同的可积上界给出 $F(R)\le C_0$。若 $k$ 为偶数，在 $u=1$ 处分开积分，再对上半段作倒数代换，得
$$
F(R)=\frac{C_R}{\pi}\int_0^1 u^{-1/2}(1-u)^{k-1}
\left(\frac1{D_R(u)}-\frac1{\prod_j(1+r_ju)}\right)du.
$$
当所有 $r_j<1$ 时，由 $u+r_j<1+r_ju$ 可知 $F>0$。当所有 $r_j>1$ 时不等式反向，$F<0$。若 $K$ 严格位于一侧，紧性给出 $|F|$ 的统一正下界，包括节点碰撞的边界。又因 $w_i\le1$ 且某个权重为一，插值系数的一致收敛给出
$$
\sup_{R\text{ 互异}}\bigl|W_R-|F(R)|\bigr|\longrightarrow0.
$$
这证明奇数及严格单侧情形的 $W_R\asymp1$，不需要目标原子的定量间距。若偶数 $k$ 的带只在端点接触 $1$，同一符号比较表明，极限消去只能发生在所有节点都等于 $1$ 时。因此保持分离的设计没有极限消去，随尺度变化的消去设计必须使所有节点趋于 $1$。对 $k=2$，[双宽度端点分析](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-optimum)将碰撞节点的有限尺度调谐与显式噪声放大结合，证明最优预先声明设计的量级。

设 $k$ 为偶数且 $1\in\operatorname{int}K$。在 $1$ 附近选取 $k/2$ 对互异倒数宽度，得到内部的固定分离组 $R^0$。它满足 $D_R(u)=\prod_j(1+r_ju)$，故 $F(R^0)=0$。在任意偶数 $k$ 的零点处，改变一个节点 $r_j$，对积分求导并减去 $F/(1+r_j)=0$，有
$$
\partial_{r_j}F(R)
=-\frac{C_R}{\pi}\int_0^\infty
\frac{u^{-1/2}(1-u)^{k-1}}{D_R(u)}
\left(\frac1{r_j+u}-\frac1{r_j+1}\right)du<0.
$$
括号等于 $(1-u)/[(r_j+u)(r_j+1)]$，所以它与 $(1-u)^{k-1}$ 的乘积在 $u\ne1$ 时严格为正。

给定任意已知 $t_X\to1$，固定 $R^0$ 中的其余节点，把 $r_j=b$ 限制在其原值 $b_0$ 附近的小闭区间。该区间保持节点互异、内部性和固定正分离。上述严格负导数使 $F(R(b))$ 在此区间有唯一根 $b_0$，且两端异号。插值系数的一致收敛给出
$$
\Phi_X(b):=(I_{R(b)}H_X)(-t_X)\longrightarrow F(R(b))
$$
的一致收敛。介值定理因此给出有限尺度的精确根 $b_X$，唯一的极限根又保证 $b_X\to b_0$。这里只需极限根局部唯一，无须断言有限尺度根唯一。

函数 $\max_iw_i|y_i-t|$ 连续，且在 $|t|\to\infty$ 时趋于无穷，故加权中心存在。将任一中心投影到 $[\min_i y_i,\max_i y_i]$ 不增大目标，所以可取最优 $t_X$ 在此区间，且 $t_X\to1$。使用刚才的精确调谐设计 $R_X$，有 $h_{R_X}(-t_X)=0$。插值多项式的统一导数上界给出
$$
W_{R_X}\le C\max_iw_i|y_i-t_X|=C\Delta_w.
$$

对任意互异设计证明反向不等式。偶数 $k$ 时 $J(R)\ge j_0>0$，因为其被积函数非负，且在 $[1/4,1/2]$ 上有统一正下界。取 $w_*=1$ 的目标 $y_*$。插值系数和求值的一致收敛给出 $|F(R)|\le W_R+o(1)$，其中 $o(1)$ 对 $R$ 一致。由于 $A_R'(-1)/A_R(-1)$ 一致有界，当 $W_R$ 小于某个固定阈值且 $X$ 充分大时，导数恒等式给出 $h'(-1)\ge j_0/2$。再用系数收敛与多项式的统一导数界，得 $h_R'\ge j_0/4$ 在整个短负目标区间成立。因此
$$
w_i|y_i-y_*|
\le \frac4{j_0}w_i|h_R(-y_i)-h_R(-y_*)|
\le\frac8{j_0}W_R.
$$
以 $y_*$ 为候选中心便得 $\Delta_w\le C W_R$。若 $W_R$ 大于该阈值，$\Delta_w$ 的统一上界给出同一结论。故每个设计都有 $W_R\gtrsim\Delta_w$，而调谐设计达到反向界。有限尺度的全部权重为正，互异目标不能同为一个中心，所以 $\Delta_w>0$。固定设计的双标架下界不使用宽度分离。将 $W_R\gtrsim\Delta_w$ 代入该下界，再用调谐分离设计的上界，就得到所述对全部预先声明设计的尖锐风险。

<a id="ou-native-even-target-low-noise"></a>

证明偶数情形的低噪声自适应下界。上面的估计对全部互异组一致给出 $c\Delta\le W_R\le C$，包括宽度趋于碰撞的组，而调谐分离设计给出匹配上界。在选定策略前，取充分小的固定 $c_1>0$ 并固定
$$
a=c_1\sqrt{E/\Delta},\qquad t=c_1\sqrt{\Delta E},\qquad q=\sqrt{1+a^2},
$$
以及满足 $\|P_\ell e\|\le s_\theta$ 的最弱单位方向 $e$ 和单位向量 $f\perp e$。现在固定任意至多 $k$ 次的确定性策略。第 $k$ 次查询前，每次查询 $r$ 都返回 $qH_X(r)e$ 的两个平面投影除以 $M_X(r)$。第 $k$ 次查询发出而尚未回答时，或策略提前停止时，令 $S$ 为已经回答的互异宽度集，并取
$$
\ell(r)=\prod_{u\in S}(r-u).
$$
空积为一。把全部已选宽度补成 $k$ 个互异点 $R$，令 $h=I_RH_X$。由于 $|S|\le k-1$，有 $\ell\in\mathcal P_{k-1}$。若在 $j<k$ 次查询后停止，全部已回答宽度都作根，这也包含 $j=0$。由于根在固定正带内、负目标在固定负区间内且某个 $w_i=1$，一致有
$$
\mathcal L_X(\ell)=\max_i w_i\prod_{u\in S}(y_i+u)\asymp1,\qquad
\|\ell\|_{\infty,K}\le C.
$$
在整个宽度带上使用同一个实标架，构造
$$
p_\pm=\frac{\pm a h+t\ell}{2B},\qquad
n_\pm=\frac{e\mp a f}{q},\qquad
m_\pm=\frac{\pm a e+f}{q}.
$$
两对标架各自正交且单位化。由 $E\le c_0\Delta B^2$、$W_R\le C$ 和 $\Delta\le C$，取固定常数足够小便有
$$
aW_R+t\mathcal L_X(\ell)\le2B,
$$
所以 $\mathcal L_X(p_\pm)\le1$，两模型均合法。在每个已选宽度上 $h=H_X$，直接展开给出
$$
Y_\pm=qH_Xe+\frac{t\ell}{q}f\pm\frac{at\ell}{q}e.
$$
先前回答因 $\ell=0$ 而精确。若发出了第 $k$ 次查询，返回两模型在该宽度的平面读数中点。每个平面在乘因子前的误差至多为 $C s_\theta at=Cc_1^2\xi\le\xi$。若该次重复先前宽度，则 $\ell=0$，返回的仍是先前回答。提前停止时无须补发回答。确定性策略因此在两模型下有同一完整记录。带符号留数公式给出两偏移向量模去共同符号后的距离
$$
\frac dB\min\{aW_R,t\mathcal L_X(\ell)\}\gtrsim\frac{d\sqrt{\Delta E}}B.
$$
同一记录上的估计至少在一个模型下达到该距离的一半，证明下界。调谐分离设计的上界证明匹配量级，其精确 Gram 恢复给出 $E=0$ 的结论。最后，允许的噪声集合随 $E$ 增大而嵌套。在 $E=c_0\Delta B^2$ 固定低噪声下界，并沿用前面覆盖全带任意自适应查询的线性下界 $d\min(1,E/B)$，便得到所述对所有 $E$ 的单调下界。

当 $k=2$ 时可保留精确的倒数和中点公式。对互异极限宽度 $a,b$，
$$
(I_{a,b}H)(-1)=\frac{(1+a)(1+b)}{b-a}
\left(\frac{1+a}{\sqrt a}-\frac{1+b}{\sqrt b}\right).
$$
括号等于 $(\sqrt a-\sqrt b)(1-1/\sqrt{ab})$，所以消去当且仅当 $ab=1$。设 $y_1<y_2$、$g=y_2-y_1>0$ 和 $m_X=(y_1+y_2)/2$。当 $1\in\operatorname{int}K$ 时，固定内部的 $a<1$，使 $1/a$ 也在内部，再取 $t_X=m_X$ 调谐另一个节点，得
$$
h_{R_X}(r)=A_X(r+m_X),\qquad
A_X=\frac{H_X(a)}{a+m_X}\asymp1,\qquad
W_{R_X}=\frac{A_Xg}{2}.
$$
最后一个等式用到 $\max_iw_i=1$。此外 $\Delta_w=w_1w_2g/(w_1+w_2)\asymp g$，因为两目标的 $u_{x_i}$ 之比趋于一。故所有互异双宽度设计都有 $W_R\gtrsim g$，这个精确中点调谐达到间距量级，其风险为 $d\min\{1,\sqrt{g\xi/s_\theta}/B_X\}$ 的量级。有限尺度根来自上述介值论证，无须规定 $g$ 趋于零的速率。

最后证明奇数及严格单侧情形的自适应下界。取 $e$ 为前面 $P_1+P_2$ 最弱特征值的单位特征向量，$f\perp e$ 为单位向量。选定覆盖所有互异宽度组的常数 $C_0\ge1$，使 $W_R\le C_0$，并在算法开始前固定
$$
\eta=c\min\left\{1,\frac{\sqrt{\xi/s_\theta}}{B_X}\right\},\qquad
\lambda=\eta/C_0,\qquad \alpha=\arctan(B_X\lambda),
$$
其中 $c>0$ 是充分小的固定常数。每次查询 $r$ 时，返回 $Y_{\mathrm{mid}}(r)$ 的两个投影除以 $M_X(r)$，其中
$$
Y_{\mathrm{mid}}(r)=H_X(r)\sec\alpha\,e+B_X\eta\cos\alpha\,f.
$$
这一响应函数在算法运行前已选定。记录结束后，把已查询的互异宽度补到 $k$ 个，令 $h_R=I_RH_X$，并在前面的对称旋转标架中使用
$$
p_0=\frac{\eta+\lambda h_R}{2},\qquad
p_1=\frac{\eta-\lambda h_R}{2}.
$$
由 $\mathcal L_X(p_j)\le(\eta+\lambda W_R)/2\le\eta\le1$，两分配都合法。对实际查询节点，$h_R=H_X$ 和 $\tan\alpha=B_X\lambda$ 给出
$$
\frac{Y_0(r)+Y_1(r)}2=Y_{\mathrm{mid}}(r),\qquad
Y_1(r)-Y_0(r)=-2B_X\eta\sin\alpha\,e.
$$
由 $\|P_\ell e\|\le s_\theta$ 及 $M_X$ 的正下界，真实条件平面差为 $O(s_\theta B_X^2\eta^2)$。取 $c$ 足够小，固定记录在两模型下都落入允许的噪声球。偏移向量的差和和的最大范数分别为 $d\lambda W_R$ 和 $d\eta$，所以模去整体符号后的距离是 $d\min(\lambda W_R,\eta)\asymp d\eta$。这给出所有至多 $k$ 次确定性自适应查询的下界，固定分离的 $k$ 宽度设计给出匹配上界。

<a id="ou-native-two-target-all-noise"></a>

### 两个聚并目标在全部噪声半径下的尖锐恢复

当 $k=2$ 且 $1\in\operatorname{int}K$ 时，至多两次自适应成对宽度查询的尖锐确定性极小极大误差为
$$
\mathfrak R_X^{\mathrm{ad}}\asymp
d\min\left\{1,\max\left\{\frac EB,
\min\left(\frac{\sqrt{gE}}B,\left(\frac{g^2E}{B^2}\right)^{1/3}\right)\right\}\right\},
\qquad E=\xi/s_\theta\ge0.
$$
其中 $g=y_2-y_1>0$、$B=B_X>0$。这是同一共享正交标架模型及合法半径 $d$ 偏移盒上的书面结果。对充分大的 $X$，其常数按上文一致，包括对 $d,g,\theta,E$ 一致。$E=0$ 时可精确恢复。平方根项和立方根项在 $E=gB^2$ 相交，饱和点为 $E_{\mathrm{cap}}=\min(B,B^2/g^2)$。若 $E=g\sqrt B$ 位于饱和点之前，立方根项与线性项在那里相交。

先列出证明使用的有限尺度事实。两个权重满足 $w_i\asymp1$ 和 $\max_iw_i=1$。任意互异宽度对都有 $cg\le W_R\le C$，其仿射插值多项式 $h_R$ 的导数一致有界，即使宽度任意接近。中点设计满足 $W_R\asymp g$。将物理合法性比较用于该设计，得 $B/g\lesssim X^{-1/2}=o(1)$。此外 $H_X$ 和 $M_X$ 在 $K$ 上有一致的正下界及上界。

固定内部的 $a<1$，使其倒数也在内部。前面的调谐论证给出 $1/a$ 附近一段固定闭区间，其内所有第二宽度 $b>a$ 都与 $a$ 保持固定分离。取精确有限尺度中满足 $w_*=1$ 的目标 $y_*$，连续函数 $b\mapsto h_{a,b}(-y_*)$ 在区间两端的值异号，且绝对值有固定正下界。这来自其一致趋于 $F(a,b)$ 及倒数根处的严格负导数。因此其值域包含某个固定的 $[-\varepsilon,\varepsilon]$，其中 $\varepsilon>0$。同一区间也允许精确中点消去。对其中任意 $b$，记
$$
h=h_{a,b},\qquad
\ell(r)=\frac{H_X(b)(r-a)}{b-a},\qquad
q(r)=2Bp(r)=c h(r)+t\ell(r).
$$
于是 $\ell(a)=0$、$\ell(b)=H_X(b)$，且一致有 $-C\le\ell(-y_i)\le-c_1<0$。合法性给出 $\mathcal L_X(q)\le2B$。由 $w_i\asymp1$，在两个负目标处插值得 $\|q\|_{\infty,K}\le CB/g=o(1)$，故对这些固定分离的正宽度，$c,t$ 一致有界。

在 $0<E\le E_{\mathrm{cap}}\le B=o(1)$ 下证明上界时，先用前面的双投影左逆恢复全向量，再在各节点除以 $H_X$，误差为 $O(E)$。第一次在 $a$ 查询，从恢复的归一化向量 $\widetilde Z_a$ 构造先导量
$$
A=\sqrt{\max(0,\|\widetilde Z_a\|^2-1)}.
$$
第二次查询后，在紧的合法模型类上极小化最大的平面读数偏差。真实模型在偏差 $\xi$ 下可行。因此真实模型及偏差至多为 $\xi$ 的每个合法拟合均满足
$$
Z_a=n+cm,\qquad Z_b=n+(c+t)m,\qquad
|c^2-A^2|\le CE,\qquad
\bigl||t|-|t'|\bigr|\le CE.
$$
撇号表示任意另一个拟合。第一个不等式使用 $\|n+cm\|^2=1+c^2$ 和合法均值的有界性。第二个来自 $Z_b-Z_a=tm$ 及反三角不等式。这些估计覆盖所有拟合，不要求其标架一致。

当 $0\le E\le gB^2$ 时，使用固定中点设计及已证平方根上界。现在设 $gB^2\le E\le E_{\mathrm{cap}}$，并令
$$
T=L(BE/g)^{1/3}.
$$
取固定常数 $L$ 足够大。由 $E\ge gB^2$ 和 $E\le B^2/g^2$，有 $T\ge L\max(B,\sqrt E)$。若 $A\le T$，采用中点调谐，并用共同符号变换 $(q,m)\mapsto(-q,-m)$ 将每个拟合定向为 $t\ge0$。于是 $|c|\le CT$、$|t-t'|\le CE$，且
$$
\mathcal L_X(q-q')\le C(gT+E).
$$
此定向也覆盖 $t=0$。

若 $A>T$，将每个拟合定向为 $c>0$。当 $L$ 足够大时，先导量不等式给出 $c/A\in[1/2,2]$ 和 $|c-c'|\le CE/A$。选择第二宽度，使
$$
h(-y_*)=\kappa B/A,
$$
其中固定 $\kappa\ge8$。因 $B/A<1/L$，同一区间内可以达到此值。在这个精确目标处，$ch(-y_*)\ge\kappa B/2>2B$ 且 $|q(-y_*)|\le2B$，所以 $\ell(-y_*)<0$ 迫使每个拟合都有 $t>0$。残差不等式因此在与 $c>0$ 相同的定向下给出 $|t-t'|\le CE$。导数界给出 $W_R\le C(B/A+g)$，故
$$
\mathcal L_X(q-q')\le C\left(E+\frac{BE}{A^2}+\frac{gE}{A}\right)
\le C(E+gT).
$$
这里 $BE/T^2=gT/L^3$，且 $E/A\le E/T\le T$。在两个分支中，带符号留数公式都将此界转为模去一个共同符号后的偏移误差 $Cd(E+gT)/B$。不等式 $\sqrt{gE}/B\le(g^2E/B^2)^{1/3}$ 当且仅当 $E\le gB^2$。在此范围，充分大的 $X$ 还满足 $E/B\le\sqrt{gE}/B$。在中间范围，$(E+gT)/B$ 与线性项和立方根项的最大值同阶，且两项在 $E_{\mathrm{cap}}$ 之前均不超过一。当 $E\ge E_{\mathrm{cap}}$ 时输出零，便得到全部噪声半径下的所述上界。

证明下界时，已有低噪声自适应结果结合 $\Delta_w\asymp g$，给出截至 $gB^2$ 某个固定倍数的 $d\sqrt{gE}/B$ 下界。利用噪声类的单调性，此量级跨过固定倍数的过渡区间而延伸到 $E=gB^2$。此前的 $d\min(1,E/B)$ 下界允许任意多次自适应查询。因此只需在
$$
gB^2\le E\le E_{\mathrm{cap}}
$$
证明立方根下界。在固定策略之前，取充分小的正常数 $\alpha,\eta$，并令
$$
a_0=\alpha(BE/g)^{1/3},\qquad z=ga_0,\qquad Q(c)=\sqrt{1+c^2}.
$$
于是 $\alpha B\le a_0\le\alpha B/g=o(1)$ 且 $z\le\alpha B$。取满足 $\|P_\ell e\|\le s_\theta$ 的最弱单位方向 $e$，以及单位向量 $f\perp e$。第一次查询 $r_1$ 时，返回 $Q(a_0)H_X(r_1)e/M_X(r_1)$ 的两个平面投影。此回答在第二宽度选定前已固定。策略选定第二宽度后，如有必要，将已查询的互异宽度补成两个互异节点 $R$。若在一次查询后停止，就取 $r_1$ 和任意另一合法节点。令
$$
h=I_RH_X,\qquad W=\mathcal L_X(h),\qquad \ell(r)=r-r_1,\qquad
n(c)=\frac{e-cf}{Q(c)},\qquad m(c)=\frac{ce+f}{Q(c)}.
$$
这些正交单位标架在整个宽度带上固定，且 $\mathcal L_X(\ell)\asymp1$、$\|\ell\|_{\infty,K}\le C$。若策略不发出查询，零偏移与任一范数为 $d$ 的合法偏移向量产生相同空记录，已给出更强的下界。

若 $a_0W\le B$，取标架参数为 $c=\pm a_0$ 的两个模型，并令
$$
q_\pm=\pm a_0h+t\ell,\qquad t=\eta z>0.
$$
两个模型使用同一个系数 $t$。由 $\mathcal L_X(q_\pm)\le B+C\eta z\le2B$，两模型均合法。已选节点处乘因子后的全均值为
$$
Y_\pm=Q(a_0)H_Xe+\frac{t\ell}{Q(a_0)}f
\pm\frac{a_0t\ell}{Q(a_0)}e.
$$
因 $\ell(r_1)=0$，第一次回答在两模型下都精确。第二节点返回两模型的中点，误差仅沿最弱方向，投影前大小至多为 $Ca_0t$。由
$$
\frac{a_0z}{E}=\frac{\alpha^3B}{a_0}\le\alpha^2,
$$
除以 $M_X$ 并投影后，误差落在噪声半径 $\xi$ 内。由 $q_+,q_-$ 的差和和，模去共同符号后的偏移距离为
$$
\frac dB\min\{a_0W,t\mathcal L_X(\ell)\}\ge c_2 dz/B,
$$
其中使用了 $W\ge cg$。

若 $a_0W>B$，则 $W>g/\alpha$。在满足 $w_*=1$ 的有限尺度目标处，记 $h_*=h(-y_*)$、$\ell_*=\ell(-y_*)$。仿射函数的统一导数界给出 $|h_*|\ge W-Cg\ge W/2$，其中取 $\alpha$ 足够小。令
$$
t_0=-a_0h_*/\ell_*,\qquad \delta=\eta z/W,\qquad
q_c=c h+t_0\frac{Q(c)}{Q(a_0)}\ell,
\qquad c\in\{a_0,a_0+\delta\}.
$$
每个模型使用标架 $(n(c),m(c))$。这里 $|t_0|\le Ca_0W$、$\delta/a_0=\eta g/W<\eta\alpha$ 且 $a_0=o(1)$。多项式 $q_{a_0}$ 在 $-y_*$ 为零，导数为 $O(a_0)$，故 $\mathcal L_X(q_{a_0})\le Cz$。又由 $|Q(a_0+\delta)-Q(a_0)|\le Ca_0\delta$，得 $\mathcal L_X(q_{a_0+\delta}-q_{a_0})\le CW\delta$。取固定常数充分小，两模型都合法。在同一目标处，
$$
q_{a_0+\delta}(-y_*)
=h_*\left[\delta-a_0\left(\frac{Q(a_0+\delta)}{Q(a_0)}-1\right)\right],
\qquad |q_{a_0+\delta}(-y_*)|\ge c_3\eta z.
$$
由于 $q_{a_0}(-y_*)=0$，两模型的和与差在该目标处都有这个下界。因此模去一个共同符号后的偏移距离至少为 $c_4 dz/B$。

在每个已选节点，直接展开得
$$
Y_c=\left[Q(c)H_X+\frac{ct_0\ell}{Q(a_0)}\right]e
+\frac{t_0\ell}{Q(a_0)}f.
$$
两个均值只在 $e$ 方向不同，差至多为 $Ca_0\delta$。第一次查询处，$c=a_0$ 的模型精确给出此前已发出的回答。另一个模型的完整首次偏差，以及第二节点中点回答的半偏差，满足
$$
\frac{a_0\delta}{E}=\frac{\eta\alpha^3B}{a_0W}<\eta\alpha^3.
$$
投影并除以 $M_X$ 后，两个回答因而都合法。若第二宽度重复 $r_1$，再次返回首次回答。若在一次回答后停止，则无须补发回答。这些规则适用于两个分支，使两个合法模型产生同一完整确定性记录，即使模型是在自适应第二宽度选定后才构造的。任何估计至少在一个模型下有该模符号距离一半的误差，所以在中间范围有 $\mathfrak R_X^{\mathrm{ad}}\gtrsim dz/B\asymp d(g^2E/B^2)^{1/3}$。

当 $E_{\mathrm{cap}}=B$ 时，线性下界为 $d$ 的量级。当 $E_{\mathrm{cap}}=B^2/g^2\le B$ 时，立方根下界为 $d$ 的量级。单调性给出此后的饱和下界。结合低噪声与线性下界，便证明全部 $E\ge0$ 的公式。整个论证使用 $1\in\operatorname{int}K$ 及两个目标。
