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
