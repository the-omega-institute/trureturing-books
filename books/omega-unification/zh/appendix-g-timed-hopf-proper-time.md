# 半转环面与霍普夫读数给出的固有时

[原生门路径的标定与时钟](appendix-a-native-gate-calibration-and-clocks.md)

## 两个交换半转的正交条件 {#ou-native-half-turn-corner-factorization}

`ARGUED` 令 $A=(i+k)/\sqrt2$，将带符号旋子写成 $p=Aq$，其中 $q$ 的单位坐标为 $(w,x,y,z)$。原生门词 $(26,1430)$ 与 $(35,1365)$ 给出 $G(p)=i p\bar k$ 与 $H(p)=k p\bar i$。移去共同左因子 $A$ 后，$G$ 翻转 $x,y$，$H$ 翻转 $y,z$。设 $u=p\cdot Gp$、$v=p\cdot Hp$ 和 $d=Gp\cdot Hp$，则正交余量为

$$
d-uv=4(wy-xz)(wy+xz).
$$

在归一化前的 $w=1$ 图上，零集两支为 $y=xz$ 与 $y=-xz$，分别是乘积 $(1+zk)(1+xi)$ 和 $(1+xi)(1+zk)$。两支具有相同的标量重叠。第一个乘积的 $i$ 轴霍普夫输入只依赖 $z$，在共同左标架中与反序乘积的读数弦差为 $4|xz|/[\sqrt{1+x^2}(1+z^2)]$。由[经典 RH 的冻结定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，正纵坐标的零点输入取 $z=-1/(2\gamma)$。第一个环面上的两因子角坐标正交，角速度均为一。

`ARGUED` 齐次零集的两支均为 Clifford 环面，分别由行向量 $(w,x),(z,y)$ 和 $(w,x),(-z,y)$ 的单位 Frobenius 矩阵的行列式定义。与最近单位秩一矩阵的内积等于最大奇异值。若 $d_\pm$ 是到两支的角距离，则 $|d-uv|=\sin(2d_+)\sin(2d_-)$。到其并集的距离不超过 $\frac12\arcsin\sqrt{|d-uv|}$，在 $wxyz=0$ 时取等。对锐角输入，首奇异向量保持最近秩一矩形的两腿为锐角。若最近点有一腿静止，则可用同一环面上的非退化锐角矩形逼近。

`ARGUED` 在归一化前的 $w=1$ 图删去混合坐标 $y$，余量变为 $-4x^2z^2/(1+x^2+z^2)^2$。当 $xz\ne0$，从中点指向两个邻端的单位切向余弦为 $-|xz|/\sqrt{(1+x^2)(1+z^2)}$。当两个坐标一起缩小时，单位切向归一化使四阶重叠余量对应二阶角误差。若 $x^2+z^2<1$、$K>0$，直弧对数钟时比两腿之和多 $K\log[1+4x^2z^2/(1-(x^2+z^2)^2)]$。

`ARGUED` 三个有序重叠由 $(1-u)/2=x^2+y^2$、$(1-v)/2=y^2+z^2$、$(1-d)/2=x^2+z^2$ 恢复四个单位坐标平方。当各坐标非零，$G,H$ 的射影轨道还由 $wxyz$ 的符号确定。有零坐标时，平方已确定轨道。固定平方并记 $a=|xz|$、$b=|wy|$，左标架中 $i$ 轴霍普夫读数的 $k$ 分量绝对值依符号为 $2|a-b|$ 或 $2(a+b)$。因此在 $ab>0$ 时，精确标量重叠与此分量低于 $2\min(a,b)$ 的读数误差可恢复射影轨道，两个读数的中值达到歧义阈值。[代数推导、距离计算与独立复核](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301169749)

## 路长固定时改钟

回到[共轴八分球面路径](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-right-route-variance)。在半径 $R$ 的静态圆球上，令八分体折路使用坐标时长 $T$，原恒速为 $v_0=\pi R/T<c_{\rm light}$。把行程比例钟改为 $t+\epsilon\eta(t)$，光滑函数 $\eta$ 在两端和转折时刻为零。记 $\beta=v_0/c_{\rm light}$。总固有时损失为

$$
 \tau_0-\tau_\epsilon
 =\frac{T\beta^2}{2(1-\beta^2)^{3/2}}\,
   \epsilon^2\int_0^1|\eta'(t)|^2\,dt+O_\eta(|\epsilon|^3).
$$

速度为 $v_0(1+\epsilon\eta')$。由于 $\int_0^1\eta'=0$，固有时积分的一阶项消失。固定直达弧的比例钟后，全程位置读数的两个镜像最坏方向可以有一阶响应。只在 $t=0.2834364\ldots$ 附近使 $\eta=1$，并使其支撑避开其余接触时刻，一个最小值下降 $0.6414260\ldots\,\epsilon+O(\epsilon^2)$，另一个仍为原值。对一阶变分非零的固定改钟形状，两个最小值之差因此按固有时损失的平方根变化。 [改钟、接触导数与锐能量界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295828284)

## 齐钟闭右方的标架输运差 {#ou-closed-right-square-frame-holonomy}

取相互正交的四元数虚轴 $I,J$ 与急角 $\alpha$。在圆球总空间中沿 $1,A,AB,B,1$ 走四条弧，其中 $A=\cos\alpha+I\sin\alpha$、$B=\cos\alpha+J\sin\alpha$。邻边重叠为 $c=\cos\alpha$，对角重叠为 $c^2$，所以每个折角都是直角。回路回到初始旋子，选定的对数重叠时钟为四条腿的正重叠负对数之和，即 $-4\log c$。

在左平移的体标架中写切向。相对四元数为 $r$ 的一腿把初始体切向 $v$ 送到 $r^{-1/2}vr^{1/2}$。沿测地弧，平行分量随弧的切向移动，环境空间中的正交分量保持常量，由此得到共轭公式。令 $P=A^{1/2}$、$Q=B^{1/2}$，四腿主平方根按路线顺序的乘积为

$$
P Q B^{-1} P^{-1} B Q^{-1}=P Q^{-1}P^{-1}Q .
$$

回到根处的标架由这个交换子的逆作共轭。其标量部为 $1-2\sin^4(\alpha/2)$，故对切向标架的作用角为 $4\arcsin(\sin^2(\alpha/2))$。输运标架从恒等连续提升得到旋子 $H$。AXIOM-Ω 对它与恒等的带号比较为 $(1+\operatorname{Re}H)/2$，在此等于 $1-\sin^4(\alpha/2)$。核亏损是 $\alpha^4$ 级，标架转角是 $\alpha^2$ 级。

比较同一方环重复 $m$ 次与把 $J,-J$ 交替使用的 $m$ 个方环。每次回根的到达切向是 $\pm J$，下一次出发切向都是 $I$，所以方环之间也以直角相接。两路具有相同端点与钟。把 $J$ 换为 $-J$ 会反转标架转动的二阶生成元，所以每对交替方环离恒等的算子误差为 $O(\alpha^3)$。当 $\alpha\to0$ 且 $m\alpha^2\to\tau>0$ 时，同向路线绕 $IJ$ 转过模 $2\pi$ 的角 $\tau$，交替路线趋于恒等。两种极限标架恰在 $\tau\notin2\pi\mathbb Z$ 时不同。共同钟趋于 $2\tau$。

## 端点轴向标架读数区分一次与两次直角 {#ou-axial-frame-right-join-separation}

在圆单位旋子球面上，取有号起点和终点相同的两条路线。把起点平移到 $1$，写终点为 $P=\cos d+n\sin d$，其中 $0<d<\pi/2$。每条腿为正角度且角度小于 $\pi/2$ 的最短弧。比较一次直角的两腿路线与两次直角的三腿路线，并令各自总对数重叠钟等于直达端点钟 $-\log\cos d$。两腿路线的直角保证此式。两条路线可以同有号端点且同钟。它们的圆球 Levi-Civita 输运不同。

令各腿的体增量为 $g_1,\ldots,g_m$，以主平方根作 $F=g_1^{1/2}\cdots g_m^{1/2}$。标架作用是由 $\bar F$ 共轭。用直达标架配准后，比较旋子为 $R=P^{1/2}\bar F$。将端点平方根写成 $\cos(d/2)+n\sin(d/2)$，得
$$
n\cdot\operatorname{Im}R
=\frac{\operatorname{Re}F-\operatorname{Re}(\bar F P)}{2\sin(d/2)}.
$$
对两腿路线，$P=gh$、$F=g^{1/2}h^{1/2}$。由标量部的循环不变性，$\operatorname{Re}(\bar F P)=\operatorname{Re}(g^{1/2}h^{1/2})$，故轴向分量为零。

对三腿路线，令 $g=e^{aU}$、$h=e^{bV}$，且 $U\perp V$。第二个直角要求末轴垂直 $V$，齐钟又要求它垂直 $\operatorname{Im}(gh)$。记 $K=UV$，角度为 $c$ 的末增量为 $l=h^{-1/2}e^{\pm cK}h^{1/2}$。令 $A,B,C$ 为三个半角余弦，$X,Y$ 为前两半角正弦，$Z=\pm\sin(c/2)$。此时 $F=g^{1/2}e^{\pm cK/2}h^{1/2}$、$P=ghl$，从而 $\operatorname{Re}F=ABC+XYZ$、$\operatorname{Re}(\bar F P)=ABC-XYZ$。轴向分量为 $XYZ/\sin(d/2)\ne0$，而分量是否为零在旋子整体反号下保持。

取两条有向正交单位输入 $u,v$，使 $u\times v=n$。输运后的两向量给出标量 $k=v\cdot\operatorname{Ad}_R u-u\cdot\operatorname{Ad}_R v=4\operatorname{Re}R\,n\cdot\operatorname{Im}R$。两腿值为零。三腿时由两条标量恒等式得 $\operatorname{Re}R>0$，故 $k\ne0$。若每个报告向量的环境欧氏误差至多 $\varepsilon$，则该标量的误差至多 $2\varepsilon$，两个误差极端都可取到。两个标量误差区间首次相交于 $\varepsilon=|k|/4$。[有向霍普夫读数及提升符号](https://github.com/the-omega-institute/trureturing-books/blob/4979205b804e097d5a65311f8bf96ae3fc5cbb2c/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L13)

在等角 Cayley 标定 $a=b=c=2\arctan(1/(2\gamma))$ 下，令 $t=1/(2\gamma)$。由 $\cos d=\cos^3a$ 得轴向分量绝对值 $t^2/\sqrt{3+t^4}$，实部为 $1/\sqrt{1+3t^4}$。因此 $|k|=4t^2/\sqrt{(3+t^4)(1+3t^4)}\sim1/(\sqrt3\,\gamma^2)$。经典 RH [@thm-ou-ch03-imported-rh] 给出该标定的临界线纵坐标。符号式和有理样例可用 `experiments/ch39-omega-research/replay/right-join-axial-frame-certificate.py` 复算。

## 谱截止何时使一次与两次检查的留存率相等？ {#ou-tapered-survival-crossing}

比较 [G.7 的两种检查日程](appendix-a-native-gate-calibration-and-clocks.md#ou-hopf-clock-equivalence-details)时，取[单位尺度二次预解式钟](ch12-shared-arithmetic-clock.md#def-ou-ch12-shared-clock)的正纵标参考权重，施加下述截止。为测量留存率，再标定相干演化，使每枚纵标的正负两模分别获得相位 $e^{\pm it\gamma}$。两路登记同一端点，另行标定总时长为 $2h$，折路两段各用 $h$。两路共用相干制备和投回制备线的理想秩一探测。中途通过便回到原制备态，失败即终止，留存率以全部试次为分母。写 $C(t)$ 为制备态在时滞 $t$ 上的实重叠，直路留存率为 $C(2h)^2$，折路留存率为 $C(h)^4$。结论适用于端点位置与成败位联合读数。若还保留末端切向，两路即使在留存率相等时也可区分。

`ARGUED` 用临界线定理 [@thm-ou-ch03-imported-rh] 取实纵坐标。对每个正纵坐标 $\gamma$，把 $m_\gamma\Pr(X\ge h(\gamma-H))/\gamma^2$ 平分给 $\pm\gamma$，再归一化，$m_\gamma$ 为解析重数，$H\ge0$ 为截止中心。$C(t)$ 就是 $\cos(t\gamma)$ 在该权重下的均值。取半径为 $\pi/12$ 的光滑偶概率密度，把它平移到 $\pm\pi/2$ 后等权混合，作为 $X$ 的密度。高度渐消宽度为 $7\pi/(6h)$。第一傅里叶矩消失，第二矩为 $-r$，其中 $r$ 是原密度下 $\cos(2x)$ 的均值，$0<r<1$。

记 $Z_{H,h}$ 为归一化前的总质量，$D=1-C(h)$，$S$ 为用未归一化权重求和的 $k(h\gamma)$，其中 $k(u)=1-2\cos u+\cos 2u$。充分小的 $h$ 下两率之差与 $S/Z_{H,h}-D^2$ 同号。对截止求导时，[按重数的黎曼–冯·曼戈尔特计数](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)及其 $O(\log(2+H))$ 余项给出

$$
\partial_H S=\frac{\log(H/(2\pi))}{2\pi H^2}\left[1-r\cos(2hH)+O((hH)^{-1}+h+(\log H)^{-1})\right].
$$

固定充分大的 $M$，取 $H\ge M/h$。微分后的截止核支撑于 $t=H+O_f(1/h)$，其上 $\log(t/(2\pi))/t^2$ 的相对变化为 $O_f(1/(hH))$。记渐消密度为 $f$，核 $hf(h(t-H))k(ht)/t^2$ 的总变差为 $O_f(h/H^2)$，对 $O(\log H)$ 的计数余项分部积分，得到绝对误差 $O_f(h\log H/H^2)$。主因子至少为 $1-r$，归一化与 $D^2$ 的导数修正相对为 $O(h\log(1/h))$，所以 $S/Z_{H,h}-D^2$ 在这段严格递增。在 $0\le H\le M/h$，对渐消窗内各硬截止的核积分求平均，首项为负，因为对每个 $v>0$ 有 $\int_0^v k(u)\,du/u^2=-2\int_v^{2v}(1-\cos u)\,du/u^2<0$。全谱极限的生存差则以 $h\log 2/Z>0$ 为首项，其中 $Z=\sum_{\gamma>0}m_\gamma/\gamma^2$。因此低截止处直路留存率较小，随截止升高恰好反超一次。剩余的第二谐波会移动交点。

在上述居中偶窗类中，使导数主因子在所有相位都严格为正的高度窗宽下确界是 $\pi/h$。一般窗的导数主因子是 $G(\phi)=\mathbb E[k(\phi+X)]$。若相位窗半宽至多 $\pi/2$，则 $G(0)=2\mathbb E[\cos X(\cos X-1)]\le0$。反之，把两峰移窄到任意小的共同半径，并保持中心在 $\pm\pi/2$，仍有严格正裕量。这个下确界针对全相位正裕量。若要求第一、第二谐波同时消失，所需宽度的下确界是 $4\pi/(3h)$。[全高度符号控制与窗宽推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7292792405)

## 带时间的 Hopf 投影与固有时 {#ou-native-timed-projection-proper-time}

`MODEL` 在度量为 $-dT^2+ds_{S^3}^2$ 的静态乘积时空，取单位空间球面和恒定速率上限 $v\in(0,1)$。令 $A=(i+k)/\sqrt2$、$p(\alpha,\beta)=A e^{-k\alpha}e^{i\beta}$，取 $a,b\in(0,\arctan(1/28)]$。两次连续正交的路线经过 $(a,-b)$、$(a,b)$、$(-a,b)$、$(-a,-b)$。直弧保持 $\beta=-b$。所有移动弧以速率 $v$ 行进，直弧在首尾各等候 $2b/v$。两路的带符号起终点相同，实验室总时同为 $(2a+4b)/v$。由于投影仅依赖 $\alpha$，两路每一时刻的 $i$ 轴 Hopf 读数均相同。

`ARGUED` 直弧加等待的固有时多出 $(4b/v)(1-\sqrt{1-v^2})$。对任意带时间的绝对连续 Hopf 迹 $h(T)$ 和已知带符号起点，水平提升满足 $\dot q_0=(h\times\dot h)q_0/2$。全部提升形如 $q_0e^{i\beta(T)}$，速率平方为 $c(T)^2+\dot\beta^2$，其中 $c=|\dot h|/2$。给定带符号末端和绕数，记净相位为 $D$，令 $W=(v^2-c^2)^{1/2}$ 与 $R=(1-c^2)^{1/2}$。当 $c\le v$ 几乎处处且 $|D|\le\int W\,dT$ 时可实现此相位。

最短固有时为实验室总时乘 $\sqrt{1-v^2}$，由满足净相位 $D$ 的 $\dot\beta=\pm W$ 实现。最长固有时选 $\dot\beta=\operatorname{sgn}(D)\min(\lambda R,W)$，以 $\lambda\in[0,v]$ 匹配同一净相位。未饱和处的 $\sqrt{R^2-\dot\beta^2}$ 对相位速度的导数相同，饱和处由 $\dot\beta$ 的上界得到同一支撑斜率的不等式，积分后得到极大值。对可行相位速度作线性插值可实现其间各值。绕数未指定时，绝对值最小的允许净相位给出最长固有时，各个可行绕数的最短固有时相同。

双正交例的容量为 $4b<2\pi$，给定带符号端点时仅 $D=0$ 可行。绕行和直弧加等待分别达到固有时区间的两端。以临界线上正零点的纵坐标 $\gamma$ 制备时，取 $a=\arctan(1/(2\gamma))$，选择初始右相位仍保持同一临界线 Hopf 投影。[推导与独立复核](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301280756)

### 可行最长固有时的稳定性 {#ou-native-timed-projection-stability}

`ARGUED` 取 $a=\arctan(1/(2\gamma))$，从 $A e^{-ka}$ 出发反复执行原生门词 $(35,1365)$，在 $A e^{-ka}$ 与 $A e^{ka}$ 之间沿短弧往返。每次往返在速率 $v$ 下用时 $4a/v$。在实验室总时 $L$ 内做 $\lfloor Lv/(4a)\rfloor$ 次完整往返，其余时间等候。与全程静止相比，带符号起终点一致，计时 Hopf 读数的最大弦差为 $2\sin(2a)$。零点升高时，读数和带符号端点都趋向 $A$ 处的静止路径。移动读数允许的最长固有时趋于 $L\sqrt{1-v^2}$，极限的静止读数允许固有时 $L$。移动时段的水平速度已达上限。

`ARGUED` 设两条绝对连续的计时 Hopf 迹 $h_1,h_2$ 投影起点与投影终点分别相同，并满足 $|\dot h_i|\le2v$。各路径相对于各自水平提升的所需净相位均为零。若两迹的统一弦差至多为 $\epsilon$，且两导数均有有限全变差，则最长固有时满足

$$
|\tau_{\max}(h_1)-\tau_{\max}(h_2)|
\le\frac{\epsilon\,[\operatorname{TV}(\dot h_1)+\operatorname{TV}(\dot h_2)]}{8(1-v^2)^{3/2}}.
$$

函数 $F(z)=\sqrt{1-|z|^2/4}$ 在 $|z|\le2v$ 上的 Hessian 范数至多为 $1/[4(1-v^2)^{3/2}]$。在此球内对两迹导数插值，将梯度配对分部积分。端点项为零，插值上的平均变差至多为两变差之和的一半，得到上界。[重复原生门词构造、解析上界与独立复核](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301423906)

### 给定末端相位时的稳定性 {#ou-native-timed-projection-endpoint-phase}

`ARGUED` 两条计时 Hopf 迹具有相同的带符号起终点和实验室总时 $L$，并可在共同速率上限 $v<1$ 下实现。若两迹的统一弦差为 $\epsilon<2$，且导数全变差之和至多为 $B$，则两条轨迹的最长可行固有时相差至多

$$
\frac{vJ}{2\sqrt{1-v^2}}
+\frac{v}{\sqrt{1-v^2}}
\left(\frac{\epsilon vL}{1-\epsilon^2/4}+2\sqrt{LvJ}\right),
\qquad J=\sqrt{L\epsilon B}.
$$

首项控制水平速率之差。单位 Hopf 连接的曲率绝对值为面积形式的一半。把两条球面曲线作归一化直线插值，其跨越面积的曲率积分把所需相位差控制在 $\epsilon vL/(1-\epsilon^2/4)$。比较可行相位速度时，把一条轨迹的极优解裁到另一条的容量，再调整积分至所需净相位。余下代价由容量改变量绝对值的积分乘二控制。分部积分给出 $\int|\dot h_1-\dot h_2|^2\le\epsilon B$，容量的平方根律再给出容量改变量的上界 $\sqrt{LvJ}$。

固定变差预算时，$\epsilon^{1/4}$ 的指数可取锐。第一单位实验室时间内沿同一大圆，第一迹的水平速率在 $v$ 与 $v-2\delta$ 间作 $n$ 个等周期交替，$\delta=v/(4n)$，第二迹以恒速 $v-\delta$ 行进。后一单位时间两投影均静止。两水平提升的末端相同，投影最大差为 $\delta^2$ 阶。选择共同带符号末端相位，使第一路线用尽容量。第二路线在移动时多出 $\sqrt{\delta}$ 阶的相位容量，可在末段降低相位速率，从而按同阶增加固有时。[末端相位估计、取锐构造与独立复核](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301536721)

## 端点纤维静止时的喉道反演钟率差 {#ou-s-arc-throat-rest-lapse-gap}

**MODEL / ARGUED。** 取[同钟的单位 S 弧和外半圆](appendix-g-s-arc-common-native-readout.md#s-arc-ordered-base-tracks)，共用有号初旋子和弧长站位 $s\in[0,\pi]$，取 $t=s/v$。在静态 Berger 积度规 $-dt^2+g_{a,b}$ 中固定 $av=1/13$、$(b/a)^2=3$，光速为一。主动施加 $J(q)=\bar q i$ 前后都用原度规。S 弧与外路的右纤维速率（每单位 $s$）分别为 $w,o$，满足 $|w|\le1$、$0\le o\le1$，关于 $s$ 均为 $1$-Lipschitz，始末归零。静止条件只施于纤维，末相位自由。极小极大比较仅取反演前在每个同步站位具有相同固有时历史的控制对。经典 RH 提供单位半径，钟率比较只用这项半径标定。

令 $u=\cos^2s$、$C=(1-u)/(1+u)$、$B=1-C^2$、$H=(1+u)^{-2}$、$D=H-1/4$。取 $\sigma=1$ 于 S 弧前半程、$-1$ 于后半程。截面 $q=(1+jz)e^{i\psi}/\sqrt{1+|z|^2}$ 的水平速率平方为 $|z'|^2/(1+|z|^2)^2$，将 $q'$ 投到 $iq$ 得两路的左轴速率 $A=Cw+\sigma B/2$ 与 $1/2$。由于 $J(iq)=-J(q)i$，施加 $J$ 后左轴速率的平方进入原度规的竖直项。以 $(av)^2$ 为单位，反演前两路的速率平方分别为 $H+3w^2$ 与 $1/4+3o^2$，反演后分别为

$$
Y_S=H+w^2+2A^2,\qquad Y_O=3/4+o^2.
$$

速率平方为 $Y$ 时，单位坐标时内的钟率为 $\lambda(Y)=\sqrt{1-Y/169}$。反演前的固有时曲线一致恰当 $o^2=w^2+D/3$。例如 $w=0$、$o=\sqrt{D/3}$ 满足端点约束并配平。取这对剖面在 $s=\pi/4$ 的读数，反演前两路速率平方同为 $4/9$，反演后分别为 $68/81$ 和 $22/27$，给出同钟条件下的精确反例。

若反演后也同钟，则 $A^2=1/4-D/3$。在前半程取 $A=a_*=\sqrt{1/4-D/3}$，置 $x=\cos s$、$U=1+x^2$、$g=\sqrt{(2+x^2)/3}$，解得

$$
w_0=\frac{x(2-5x^2-x^4)}{3U(Ug+2x)},\qquad o_0=\sqrt{w_0^2+D/3}.
$$

将 $w_0$ 关于接点奇反射、$o_0$ 偶反射，便得到端点自由时全程配平的剖面。它满足速率和变速率上限，但 $w_0(0)=-1/6$。若端点纤维静止，则在出发段有 $o\le s$，因此 $|w|\le W=\sqrt{s^2-D/3}$。在 $0\le s\le1/5$ 上取 $w=\max(w_0,-W)$、$o=\min(o_0,s)$，到达段作同样的奇、偶反射，中间保留自由解。端段的 $0\le W'\le1$，且 $o_0(1/5)<1/5$，所以两处接合连续，两路仍为 $1$-Lipschitz，并逐点保持反演前的同钟关系。

在必须截取的出发段内点，$W<-w_0$。固定 $r=|w|\le W$ 时，取 $w=-r$ 使 $Y_S$ 最小，同时 $Y_O$ 不变。此时 $A=B/2-Cr>a_*$，所以 $\lambda(Y_O)-\lambda(Y_S)>0$。对 $r$ 求导，其符号由 $r(1-\lambda(Y_S)/\lambda(Y_O))-2CA$ 决定，在内部截取段为负，故 $r=W$ 达到该站的最小钟率差。到达段由反射得到同样的界，其余站位的差为零。这一对剖面同时达到各站的下界，故其全程最大钟率差就是极小极大值 $2\eta_*$。[变速率界、导数符号与取等推导](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7390187460)

**NUM。** 在同一同步站位，两路可有共同加性偏移，各路另有绝对值至多为 $\eta$ 的确定性误差。偏移在作差时消去，两个误差最多抵消 $2\eta$。在反演前逐点同钟的容许控制对中，存在一对能给出共同的全程反演后报告恰当 $\eta\ge\eta_*$，等号由上述两条理想钟率迹的逐点中点实现。取出发段上 $\sin s=281/2500$ 的站位给出下界，有理区间覆盖全段给出上界，得到 $1.060890\times10^{-6}<\eta_*<1.060901\times10^{-6}$。该阈值针对保留站位和反演标签的瞬时钟率，积分后的到站固有时是另一种读数。[区间包围与数值见证](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7390187460)

### 记忆读数与素数旋子轨道 {#ou-throat-memory-gram-rotor-orbits}

**ARGUED。** 若把端点改用固定记忆轴 $i$ 读取，还须区分读数相等与算术可达性。对单位指针 $v$，记录 $(v_i^2,1-v_i^2)$ 与 $(i,j,v)$ 的实 Gram 秩。另以 $1\pm2i,1\pm2j,1\pm2k$ 的共轭作用定义轨道，每次共轭的分母为四元数范数平方 $5$。取 $j$、$u=(-3j+4k)/5$、$w=(32039j-6840k)/32761$。三者的记忆读数均为 $(0,1)$，Gram 秩依次为 $2,3,3$，因为行列式等于指针的 $k$ 分量平方，依次为 $0,16/25,46785600/1073283121$。

$1+2i$ 一步将 $j$ 送到 $u$，所以同轨道也可改变 Gram 秩。另一方面，$u,w$ 的记忆读数和秩都相同，而从 $j$ 出发的任何有限门词只会产生既约分母为 $5$ 的幂的坐标。$w$ 的两个非零坐标的既约分母都是 $181^2$，故它不在 $u$ 的轨道内。两种等价关系由此互不蕴含。将带标签的平方份额解释为弧体的时间与空间读数，还需给出保持内积的平面对应与固定的记忆线。[两组有理反例](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7391634320)

## 有速率余量时的固有时稳定性 {#ou-native-proper-time-speed-margin}

对相容的带符号端点，沿用[最长固有时问题](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301280756)与[一般变差估计](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301536721)。两条绝对连续的计时 Hopf 迹时长均为 $L$，统一弦差至多为 $\epsilon<2$，导数全变差之和至多为 $B$。

`ARGUED` 保持相同的带符号端点和变差预算 $B$，再要求两迹的水平速率至多为 $v_*<v$。令 $s_v=\sqrt{1-v^2}$，则最长固有时满足

$$
|V_1-V_2|
\le \frac{v^3\epsilon B}{8s_v(v^2-v_*^2)^{3/2}}
+\frac{\epsilon v^2L}{s_v(1-\epsilon^2/4)}.
$$

对 $z=\dot h$，设 $R=\sqrt{1-|z|^2/4}$、$W=\sqrt{v^2-|z|^2/4}$。最长固有时是 $\int\Phi_\mu(z)\,dT-\mu D$ 在 $0\le\mu\le v/s_v$ 上的下确界，其中 $\Phi_\mu=\max_{0\le u\le W}[\sqrt{R^2-u^2}+\mu u]$，$D$ 为绝对值最小的净相位。选取乘子可满足相位的积分约束。$\Phi_\mu$ 的两段分别为 $R\sqrt{1+\mu^2}$ 与 $s_v+\mu W$，两梯度在 $\mu=W/s_v$ 一致。在 $|z|\le2v_*$ 上，其 Hessian 范数均有上界 $v^3/[4s_v(v^2-v_*^2)^{3/2}]$。沿用变差分部积分与曲率界即得线性估计。[对偶公式与独立复核](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301642579)

统一线性界的速度余量必须含 $3/2$ 次幂。交替速率例的移动段改用 $v_*$、$v_*-2\delta$ 与两者均值 $v_*-\delta$，其中 $\delta=v_*/(4n)$。两条路径要求相同的带符号末端相位，导数全变差之和至多为 $8v^2+6v$。固定 $v_*$，相位容量增益渐近 $v^2\delta^2/[2(v^2-v_*^2)^{3/2}]$。将相应固有时增益除以最大投影弦差，极限是 $v_*v^3/[8s_v(v^2-v_*^2)^{3/2}]$，由此得到 $v_*$ 趋近 $v$ 时的发散阶。[饱和条件与锐阶](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301871846)

在速度上限处，四分之一次锐例可在全部周期数上固定同一带符号起终点。取 $0<a<b<v<1/2$ 与 $W(c)=\sqrt{v^2-c^2}$。交替例的首个移动单位之后，两路再用共同水平速率 $a+\xi,b+\delta-\xi$ 各走一个单位，最后一单位投影静止。选 $\xi$ 使 $W(a+\xi)+W(b+\delta-\xi)+\sqrt{v\delta-\delta^2}=W(a)+W(b)$。因 $W'(a)-W'(b)>0$，对 $\sqrt\delta$ 可用隐函数定理。累计水平路长固定为 $v+a+b$，所需相位固定为 $v+W(a)+W(b)$。第一路用尽相位容量，第二路能在末段少用 $\sqrt\delta$ 阶的相位速率，投影弦差仍为 $\delta^2$ 阶。因此固定整个比较序列的带符号端点仍能取得四分之一次下界。[固定端点构造与复核](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301987204)

实验室总时为二，导数变差预算固定且至少为 $8v^2+6v$ 时，两种规律有统一的锐阶。对水平速率上界 $b\in[v/2,v]$，令 $\eta=v^2-b^2$。当弦误差容限 $\epsilon$ 充分小时，两条路径最长固有时的最大差值为下式的量级，且常数对 $b$ 一致。

$$
\frac{\epsilon}{(\eta+\sqrt{\epsilon})^{3/2}}.
$$

上界取线性与四分之一次估计中较小的一项。下界在交替速率构造中取 $b,b-2\delta$ 及两者均值 $b-\delta$，其中 $\delta=b/(4n)$。由 $W$ 的对称二次差分，相位容量增益至少为 $v^2\delta^2/[2(\eta+4v\delta)^{3/2}]$。弦差 $2\sin(\delta/(2n))$ 是 $\delta^2$ 阶，相邻 $n$ 对应的误差容限之比有界，故下界覆盖任意充分小的容限。[统一锐阶与独立复核](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7302153812)
