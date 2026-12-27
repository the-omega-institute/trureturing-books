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

在必须截取的出发段内点，$W<-w_0$。固定 $r=|w|\le W$ 时，取 $w=-r$ 使 $Y_S$ 最小，同时 $Y_O$ 不变。此时 $A=B/2-Cr>a_*$，所以 $\lambda(Y_O)-\lambda(Y_S)>0$。对 $r$ 求导，其符号由 $r(1-\lambda(Y_S)/\lambda(Y_O))-2CA$ 决定，在内部截取段为负，故 $r=W$ 达到该站的最小钟率差。到达段由反射得到同样的界，其余站位的差为零。这一对剖面同时达到各站的下界，故其全程最大钟率差就是极小极大值 $2\eta_*$。[变速率界、导数符号与取等推导](https://github.com/the-omega-institute/trureturing-experiments/blob/0d4848d3cedda9779069d365d304e065bc9a6233/experiments/omega-unification/endpoint-rest-clock/README.md#pointwise-minimizing-controls)

**NUM。** 在同一同步站位，两路可有共同加性偏移，各路另有绝对值至多为 $\eta$ 的确定性误差。偏移在作差时消去，两个误差最多抵消 $2\eta$。在反演前逐点同钟的容许控制对中，存在一对能给出共同的全程反演后报告恰当 $\eta\ge\eta_*$，等号由上述两条理想钟率迹的逐点中点实现。取出发段上 $\sin s=281/2500$ 的站位给出下界，有理区间覆盖全段给出上界，得到 $1.060890\times10^{-6}<\eta_*<1.060901\times10^{-6}$。该阈值针对保留站位和反演标签的瞬时钟率，积分后的到站固有时是另一种读数。[区间包围与数值见证](https://github.com/the-omega-institute/trureturing-experiments/blob/0d4848d3cedda9779069d365d304e065bc9a6233/experiments/omega-unification/endpoint-rest-clock/README.md#continuous-bound-and-replay)

### 记忆读数与素数旋子轨道 {#ou-throat-memory-gram-rotor-orbits}

**ARGUED。** 若把端点改用固定记忆轴 $i$ 读取，还须区分读数相等与算术可达性。对单位指针 $v$，记录 $(v_i^2,1-v_i^2)$ 与 $(i,j,v)$ 的实 Gram 秩。另以 $1\pm2i,1\pm2j,1\pm2k$ 的共轭作用定义轨道，每次共轭的分母为四元数范数平方 $5$。取 $j$、$u=(-3j+4k)/5$、$w=(32039j-6840k)/32761$。三者的记忆读数均为 $(0,1)$，Gram 秩依次为 $2,3,3$，因为行列式等于指针的 $k$ 分量平方，依次为 $0,16/25,46785600/1073283121$。

$1+2i$ 一步将 $j$ 送到 $u$，所以同轨道也可改变 Gram 秩。另一方面，$u,w$ 的记忆读数和秩都相同，而从 $j$ 出发的任何有限门词只会产生既约分母为 $5$ 的幂的坐标。$w$ 的两个非零坐标的既约分母都是 $181^2$，故它不在 $u$ 的轨道内。两种等价关系由此互不蕴含。将带标签的平方份额解释为弧体的时间与空间读数，还需给出保持内积的平面对应与固定的记忆线。[两组有理反例](appendix-g-waist-spin-calibration.md#ou-waist-gram-rank-rotor-orbits)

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

## 由两条 S 弧钟锐利恢复带符号纤维速度 {#ou-s-arc-clock-label-inverse}

固定单位 S 弧、已标记的行进方向、共同的带符号初始旋量、Berger 标定 $(b/a)^2=3$ 与 $av=1/3$，令 $x=s/\pi$。带符号纤维速度 $w=\langle dq/ds,qi\rangle$ 的绝对值至多为一，对 $x$ 的 Lipschitz 常数至多为一，且在两端为零。两条钟同步读出 $q$ 与其喉部映像 $\bar q i$ 的瞬时空间速度平方，并除以 $(av)^2$。钟对记录的偏差至多 $\varepsilon$ 时，保留标签的最坏一致误差，速度为 $\varepsilon^{1/3}$ 阶，累积相位为 $\varepsilon^{2/3}$ 阶。若每一站只报告排序后的两值，锐利阶数分别变为 $\varepsilon^{1/4}$ 和 $\varepsilon^{1/2}$。两类精确记录都唯一决定速度。下界的两种制备共享带符号端点，且端点纤维速度均为零。[钟公式与近接缝例子](appendix-g-s-arc-common-native-readout.md#s-arc-clock-rest-cap)

令 $C=\sin^2(\pi x)/(1+\cos^2(\pi x))$、$B=1-C^2$、$H=(1+C)^2/4$，并令 $\sigma$ 在接缝前为 $1$、之后为 $-1$。读数为 $U=H+3w^2$ 和 $V=H+w^2+2(Cw+\sigma B/2)^2$。由 $C+B/2\le1$，两者都在 $[0,4]$，故换成固有时速率 $\sqrt{1-U/9}$ 与 $\sqrt{1-V/9}$ 只改变误差中的常数。对两个候选速度 $w_1,w_2$，令 $\delta=|w_1-w_2|$。保留标签时有
$$
(V_1-V_2)-\frac{1+2C^2}{3}(U_1-U_2)=2\sigma CB(w_1-w_2),
$$
故 $CB\delta\le\varepsilon$。记 $d(x)=\operatorname{dist}(x,\{0,1/2,1\})$。利用正弦的弦下界及 $B=1-C^2$，有 $C\ge 2d^2$、$B\ge4d^2$、$CB\ge d^2$。取 $r=\varepsilon^{1/3}$，在 $J_r=\{x:d(x)\ge r\}$ 上有 $\delta\le r$，再用 Lipschitz 界得到全程 $\delta\le3r$。在 $J_r$ 上积 $\varepsilon/d(x)^2$，在其余部分积 $3r$，得到 $\int_0^1\delta\,dx\le4\varepsilon/r+12r^2$。到任一站为止的实值累积相位差至多为 $\pi\int_0^1\delta\,dx$。

站点排序允许两个标签原位配对或交叉配对。原位配对沿用上一界。令
$$
m=-\frac{\sigma CB}{2(2+C^2)},\qquad
D^2=\frac{B(4-C^2)}{4(2+C^2)^2},\qquad
h=(w_1+w_2)/2-m.
$$
读数和的偏差至多 $2\varepsilon$，因式分解在 $\delta>0$ 时给出 $|h|\le\varepsilon/(4\delta)$。交叉配对时，两个带标签的读数差之和的绝对值也至多 $2\varepsilon$，其精确表达式为
$$
(U_1-V_1)+(U_2-V_2)=4B\left[h^2+(2m-\sigma C)h+\delta^2/4-D^2\right].
$$
由 $|h|\le5/4$、$|2m-\sigma C|\le3/2$ 和 $D^2\ge B/12$，在 $0<\delta\le D$ 时，交叉配对须满足
$$
\frac{B}{16}\le \frac{3\varepsilon}{4\delta}+\frac{\varepsilon}{2B}.
$$

取 $\varepsilon=r^4/4$ 且 $r\le1/32$。在 $J_r$ 上 $B\ge4r^2$、$CB\ge r^2$、$D\ge r/\sqrt3$。若 $\delta=D$，原位配对需要 $\varepsilon\ge r^3/\sqrt3$，交叉配对则要求 $r^2/4\le3\sqrt3 r^3/16+r^2/32$。两式都矛盾。在 $r$ 与 $1-r$ 两站，$C\le\pi^2r^2<1/100$，从而 $D^2\ge B/12>4r^2$。端点静止给出 $\delta\le2r<D$。由连续性，$J_r$ 的两段上始终有 $\delta<D$。相同的两条不等式排除 $r\le\delta<D$，再用 Lipschitz 界得到全程 $\delta\le3r$。在 $J_r$ 上 $B^2\ge64\varepsilon$，故交叉配对还给出 $\delta\le14\varepsilon/B$。任一配对下，$J_r$ 上均有 $\delta\le14\varepsilon/d(x)^2$，从而得到 $\int_0^1\delta\,dx\le56\varepsilon/r+12r^2$，即 $\varepsilon^{1/2}$ 阶。

为证锐利性，令 $t=x-1/2$，取 $w_\pm=m\chi\pm p$，其中 $\chi=\max(0,\min(1,2-|t|/\ell))$、$p=\operatorname{sgn}(t)\max(0,\min(|t|,\ell-|t|))/4$。接缝附近 $m=O(t^2)$ 且两边导数各为 $O(|t|)$，故充分小的 $\ell$ 使两条速度满足幅值和斜率限制。它们关于接缝为奇函数，积分均为零。速度的最大差为 $\ell/4$，接缝处的实值累积相位差为 $\pi\ell^2/8$。在 $p$ 非零处，两速度的中点恰为 $m$，读数和相同，带标签的偏差为 $12|mp|=O(\ell^3)$，交叉配对的偏差为 $2B|p^2-D^2|=O(\ell^4)$。其余位置两速度相同。这给出所述钟模型下四个指数的下界。冻结的 RH 输入提供几何使用的单位 Cayley 半径。

### 有限站点上的同步采样

设站点包括 $0,1$，在归一化弧长坐标中的最大间距为 $h_0$。带标签时速度与相位的误差界变为 $O(\varepsilon^{1/3}+h_0)$ 与 $O(\varepsilon^{2/3}+h_0)$。排序数据的对应误差界为 $O(\varepsilon^{1/4}+h_0)$ 与 $O(\varepsilon^{1/2}+h_0)$。即便钟读数完全精确，均匀网格上的间距项仍为锐利阶。

排序时取 $r=\max((4\varepsilon)^{1/4},32h_0)\le1/32$。在 $J_r$ 的站点，用上述两条读数条件排除整个区间 $D/2\le\delta\le D$。此处 $\delta\ge r/(2\sqrt3)$，交叉配对不等式的右端至多为 $3\sqrt3 r^3/8+r^2/32$，小于 $r^2/4$。当 $r$ 充分小时，$r$ 后第一个站点和 $1-r$ 前最后一个站点都由端点静止条件给出 $\delta<D/2$。函数 $D$ 的 Lipschitz 常数至多为十。把它写成 $|\cos(\pi x)|/(1+\cos^2(\pi x))$ 与 $\sqrt{4-C^2}/(2+C^2)$ 的乘积。第一项在 $[0,1/2]$，Lipschitz 常数至多为 $\pi$。第二项在 $[0,1]$，对 $C$ 的导数绝对值至多为二，且 $|C'|\le2\pi$。跨相邻站点，$\delta-D/2$ 的增量至多为 $7h_0$，小于到达站点处禁区的宽度 $D/2\ge r/(2\sqrt3)$。因此从两端逐站递推，$J_r$ 的站点始终满足 $\delta<D/2$。

这些站点的原位或交叉配对不等式同时给出 $\delta<r$ 和 $\delta\le14\varepsilon/d(x)^2$。对带标签的数据直接使用 $CB\delta\le\varepsilon$，取 $r=\max(\varepsilon^{1/3},32h_0)$。由 Lipschitz 插值，全程 $\delta=O(r)$，而 $J_{2r}$ 上有 $\delta=O(\varepsilon/d(x)^2+h_0)$，因为 $h_0$ 内的近邻站点距端点和接缝至少 $d(x)/2$。积分给出实值累积相位误差 $O(\varepsilon/r+r^2+h_0)$，即所述误差界。

为证明间距项的下界，使用偶数个等长区间。每个区间内放置斜率依次为 $1,-1$、两端为零的帐篷函数。一条速度在前半段取正帐篷、后半段取负帐篷，另一条速度把符号全部反转。两者所有站点读数相同，带符号终点也相同。最大速度差为 $h_0$，接缝处的累积相位差为 $\pi h_0/4$。前述近接缝构造在同样的网格上给出独立的噪声项下界。

### 直接读取带标签的累积固有时

现在记录两条带标签的累积固有时曲线，并用坐标时长归一化。两曲线的导数为 $p_U=\sqrt{1-U/9}$ 与 $p_V=\sqrt{1-V/9}$。累积读数的一致偏差为 $\eta$ 时，带符号速度和累积纤维相位的锐利阶数分别是 $\eta^{1/4}$ 与 $\eta^{1/2}$。

对两个候选令 $\nu=w_1-w_2$、$F=2\sigma CB\nu$。利用 $U_1-U_2=-9(p_{U,1}+p_{U,2})(p_{U,1}-p_{U,2})$ 与 $V$ 的对应公式，上述恒等式把 $F$ 写成两条固有时速率差各乘 Lipschitz 系数之和。由于速率至少为 $\sqrt5/3$ 且几何函数与纤维速度都满足 Lipschitz 界，系数有共同上界。在任一区间分部积分均得 $|\int F|=O(\eta)$。

令 $M=\|\nu\|_\infty$。在取到 $M$ 的站点两侧取半径 $M/8$ 的区间，速度差同号且绝对值至少 $3M/4$。由端点静止，该区间距两端至少 $3M/8$。删掉半径 $M/32$ 的接缝邻域，尚有一段长度至少为 $M/16$ 的子区间，其上 $CB\ge M^2/1024$ 且 $\sigma$ 恒定。$F$ 的区间积分绝对值至少为 $3M^4/32768$，由此得到速度界。

为恢复相位，从退化站点各去掉半径 $r$ 的邻域。在每侧余下的区间上，$1/(2\sigma CB)$ 的上确界和总变差为 $O(r^{-2})$。这是因为 $C$ 在每侧单调，且 $C(1-C^2)$ 作为 $C$ 的函数仅有一个内部临界点。再用分部积分，每段截去端点后的相位积分界为 $O(\eta/r^2)$。被剪除邻域贡献 $O(rM)$，取 $r=\eta^{1/4}$ 即得相位界。相同的中心帐篷在长度 $2\ell$ 的支撑上给出 $O(\ell^3)$ 的带标签钟速率差，故累积固有时差为 $O(\ell^4)$。其速度差恰为 $\ell/4$，接缝处相位差恰为 $\pi\ell^2/8$，且共享带符号终点，因而得到两个下界。

### 传递到带符号的零点频率和

设一个相干端口在接缝处产生标量相位 $n\phi_\gamma$。这里 $n\ne0$ 为固定整数，而 $\phi_\gamma=\pi\int_0^{1/2}w_\gamma(x)\,dx$ 是每个零点纵坐标标记的右纤维累积相位。模型允许在各标记独立选取合法控制，已知水平相位可以纳入登记标定。固定 $D>0$，考察
$$
L_T=\frac1T\sum_{0<\gamma\le T}e^{-i\gamma D+i n\phi_\gamma}.
$$
在上述均匀网格上，对同一个有误差的时钟记录，所有相容历史给出的 $L_T$ 的最坏歧义阶为 $(N(T)/T)(\varepsilon^\alpha+h_0)$，带标签时 $\alpha=2/3$，排序时 $\alpha=1/2$。上界由相位误差和 $|e^{iu}-e^{iv}|\le|u-v|$ 得到。

下界取前述任一对接缝相位为 $\phi_0\pm A$ 的历史。其时钟记录中点在给定误差内是共同读数。逐标记依 $\sin(\gamma D-n\phi_0)$ 的符号安排两种历史的先后，所得实部差的绝对值为 $2|\sin(nA)|T^{-1}\sum_{0<\gamma\le T}|\sin(\gamma D-n\phi_0)|$。把 RH 作为输入，固定底数的 Landau 估计对每个非零整数 $j$ 给出 $\sum_{0<\gamma\le T}e^{ij\gamma D}=O_{j,D}(T)$。由 Weyl 判别与 $N(T)/T\sim\log T/(2\pi)$，绝对正弦的均值为 $2/\pi+o(1)$，对相位平移一致。可先以三角多项式一致逼近绝对正弦，再平移该多项式。近接缝例给出 $\varepsilon^\alpha$ 阶的 $A$，离散例给出 $h_0$ 阶的 $A$。因此在此模型中，歧义一致趋于零的充要条件为 $\varepsilon^\alpha+h_0=o(1/\log T)$。相位耦合 $n\phi_\gamma$ 是几何钟方程之外的相干端口假设。

[钟恒等式与网格精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/09b61b9d8d96d20a8357ac3a90c4c57689784375/experiments/ch39-omega-research/replay/s-arc-clock-label-inverse-replay.py)

### 非零标量电荷所需的方向寄存器

已通过守卫的程序 $(231,715,2)$ 在四模载体上实现 $D=Z\otimes Z$，并固定带符号登记旋量。右纤维旋转 $R(t)$ 为 $q\mapsto qe^{it}$。由于 $D$ 共轭四元数轴 $i$ 为 $-i$，有 $DR(t)D^\dagger=R(-t)$。设端口保持复合关系，同一个带符号算子总实现为同一算子，并且纤维旋转相对原生载体只附加标量 $e^{int}$。$D$ 的标量与其实际伴随相消。此时 $R(-t)$ 的两种处方是 $e^{int}R(-t)$ 与 $e^{-int}R(-t)$，算子范数距离为 $2|\sin(nt)|$。若要求在一个角度区间相等，必有 $n=0$。

允许因子化的方向寄存器时，令 $C(t)$ 为圆的作用，$J$ 为随 $D$ 施加的对合。协变关系要求 $JC(t)J^\dagger=C(-t)$。若初态的电荷为 $n$，$J$ 将它送到电荷 $-n$。非零 $n$ 时两态正交，因此单次 $D$ 无法返回初始方向态。两个扇区足以实现标记的圆及反转。取 $C(t)=\operatorname{diag}(e^{int},e^{-int})$，由 $J$ 交换两扇区。完整共轭路线中的两次 $D$ 返回方向态，平方残差也返回方向态。若实际端口具备连续纤维驱动和相干方向寄存器，该构造给出一致的相干电荷约定。

[守卫与电荷关系复算](https://github.com/the-omega-institute/trureturing-experiments/blob/c356053a65e6d0c35743ed2dcbb83855d5cf2116/experiments/ch39-omega-research/replay/native-hopf-oriented-charge-replay.py)

### 扩展双侧群的最小电荷维数

以完整右纤维圆 $R(t)$ 扩展带符号原生代数。地址 $231$ 的左因子为 $(1-i+j-k)/2$、右因子为 $(1+i+j-k)/2$。右因子将 $i$ 共轭为 $-k$，两个垂直轴的圆生成整个 $SU(2)_R$。消去右因子后余下左半单位与 $k$。该左半单位把 $k$ 共轭为 $i$，再把 $i$ 共轭为 $-j$，从而生成四元数群 $Q_8$ 及 24 元 Hurwitz 群 $H$ 的三个循环陪集。扩展的带符号算子群为 $(H\times SU(2)_R)/\{(1,1),(-1,-1)\}$。

在因子化的辅助表示上，电荷 $n$ 需要一个与 $n$ 同奇偶且最高权 $d\ge|n|$ 的右不可约表示，其维数为 $d+1$。左 $H$ 与右群对易，因此作用在重数空间上。左右中心符号同时反转在商群中是恒等作用，故左侧 $-1$ 须作用为 $(-1)^d$。奇数 $d$ 时，由 $[i,j]=-1$，左侧标量表示无法满足此条件。因此最小辅助维数在偶数 $n$ 时为 $|n|+1$，在奇数 $n$ 时为 $2(|n|+1)$。取次数 $|n|$ 的右对称幂，偶数情形配左平凡作用，奇数情形配 $H$ 的二维基本作用，即可达到界。右极端权实现所需电荷，对角中心符号作用为恒等。

扩展中的连续右纤维驱动是物理输入。通过守卫的整数门字给出有限群因子及中心相容条件。

[Hurwitz 生成元复算](https://github.com/the-omega-institute/trureturing-experiments/blob/acc779e49d182ec41296ea812d2b772f62cdafcc/experiments/ch39-omega-research/replay/native-hopf-full-charge-dimension-replay.py)

## 有限站点累计钟的锐利误差界 {#ou-s-arc-sampled-cumulative-clock-inverse}

沿用[钟反演](#ou-s-arc-clock-label-inverse)的带符号纤维速度及 S 弧与喉部两条带标签的钟。采样站包含两端，归一化弧长的最大站距为 $h$。各站记录两只钟的累计固有时，并按坐标时长归一化。若两条允许的历史在站点读数的差至多为 $\eta$，则全程的速度差与实值累积相位差分别满足
$$
O(\eta^{1/4}+h),\qquad O(\eta^{1/2}+h^2\log(1/h)).
$$
偶数等距网格上，两阶都可达到，下界例也共享带符号终点。

令 $p_U=\sqrt{1-U/9}$、$p_V=\sqrt{1-V/9}$，对 $j=U,V$ 令 $W_j=p_{j,1}+p_{j,2}$、$\Delta p_j=p_{j,1}-p_{j,2}$。速度差 $\nu=w_1-w_2$ 满足
$$
b\nu=K\Delta p_U-\Delta p_V,\qquad b=\frac{2\sigma CB}{9W_V},\qquad K=\frac{(1+2C^2)W_U}{3W_V}.
$$
记 $d$ 为到两端或接缝的最短距离。在任一半弧上，$|b|\asymp d^2$、$|b'|+|K'|=O(d)$，且 $|\Delta p_U|+|\Delta p_V|=O(|\nu|)$。两端附近由端点静止得 $w_j=O(d)$，故两种空间速度平方的导数均为 $O(d)$。接缝附近有 $V-U=B(-2w^2+2\sigma Cw+B/2)$，其中 $B=O(d^2)$。除以非零的速率之和后，$W_U-W_V$ 也等于 $B$ 乘以每半弧上有界的 Lipschitz 函数。这些关系给出导数界。

在距退化站点至少 $2h$ 的连续整格上，用各格左节点的 $K$ 代替其格内值。对累计读数差作离散 Abel 求和得到 $O(\eta)$ 项，余项给出
$$
\left|\int b\nu\right|\le C\eta+Ch\int d|\nu|.
$$
若 $\nu$ 同号且 $d$ 大于适当的 $h$ 倍数，最后一项可吸收进左侧。若全程峰值 $M=\|\nu\|_\infty$ 大于适当的 $h$ 倍数，则在它的同号邻域可选出长度与 $M$ 同阶的整格区间，距退化站点至少为 $M$ 的固定倍数。由此得 $M^4=O(\eta)$。在 $d\ge r=K_0(\eta^{1/4}+h)$ 的点，若 $K_0$ 充分大，局部高度 $m$ 同样给出长度与 $\min(m,d)$ 同阶的整格区间。于是或者 $m=O(h)$，或者 $d^2m\min(m,d)=O(\eta)$。在该剪除尺度下，后者排除 $m\ge d$，故 $|\nu|=O(h+\sqrt\eta/d)$。

再对完整的保留网格用权重 $A=1/b$ 和 $AK$ 作 Abel 求和。由 $|A'|=O(d^{-3})$，两权重的上确界和总变差为 $O(r^{-2})$，读数项因而为 $O(\eta/r^2)$。由 $|A'b|+|AK'|=O(d^{-1})$，逐格冻结系数的余项为 $O(h\int |\nu|/d)$。代入局部速度界得到 $O(h^2\log(1/r)+h\sqrt\eta/r)$，而剪除区间和边界残格的贡献为 $O(rM)$。合并即得相位界。

精确采样的下界取接缝前距离在 $K_1h$ 与小常数 $d_0$ 之间的网格。每格前半放斜率绝对值为 $1/4$ 的正三角瓣 $p$，后半放平移后的负瓣 $-\lambda p$。比较速度 $w$ 与 $-w$，两条 $U$ 钟速率完全相同，$V$ 钟速率差为 $-4CBw/[9(p_V(w)+p_V(-w))]$。权重 $CB/[2p_V(0)]=(3\pi^2/\sqrt2)d^2+O(d^4)$，对 $d$ 的导数为 $d$ 阶。对称分母在 $|w|=O(h)$ 时造成的权重变化为 $O(d^2h^2)$。取 $\lambda=1$，前瓣的加权量至少多 $c h^3d$。取 $\lambda=2$，因配对权重的相对差为 $O(h/d)$，后瓣的加权量较大。加权量对 $\lambda$ 的 Lipschitz 常数为 $O(d^2h^2)$，故存在抵消值并满足 $\lambda-1\ge c h/d$。每格仍留下同号且绝对值至少为 $c h^3/d$ 的无权积分。关于接缝作奇反射，利用 $V(1-x,-w)=V(x,w)$ 保证所有站点的累计钟精确相同，两条速度的总积分为零也保证同一个带符号终点。速度差为 $h$ 阶，接缝相位差的下界由逐格相加得到 $c h^2\log(1/h)$。连续累计钟的例子在同一网格上给出独立的噪声项下界。

[钟速对称与网格权重复算](https://github.com/the-omega-institute/trureturing-experiments/blob/d12db360857de642a973b05eca7222d25d466d48/experiments/ch39-omega-research/replay/s-arc-sampled-cumulative-clock-inverse-replay.py)

## 累计钟排序保留两条钟的标签 {#ou-s-arc-cumulative-clock-order}

在单位斜率的 Berger 标定中，每个正站点的原始 S 弧累计钟都严格大于其喉部映像的累计钟。因此每站按累计值排序只施加同一个标签置换，连续与有限网格的累计钟反演在排序后仍有相同的锐利误差阶。

令 $a=\min(x,1-x)$，由端点静止和斜率界得 $|w|\le a$。任一半弧上，空间速度平方之差满足
$$
V-U=B(B/2-2w^2+2\sigma Cw)\ge g=B(B/2-2a^2-2Ca).
$$
固有时速率差为 $(V-U)/(9(p_U+p_V))$，分母在 $6\sqrt5$ 与 $18$ 之间。取下包络 $L$，在 $g\ge0$ 时取 $g/18$，在 $g<0$ 时取 $5g/67$。它关于接缝为偶函数。前半弧的因子 $B/2-2a^2-2Ca$ 严格下降，在 $\xi$ 变号一次。因此 $L$ 在 $\xi$ 前为正，在 $\xi$ 和 $1-\xi$ 之间除接缝处的零点外为负，在 $1-\xi$ 后为正。

令 $P,N$ 分别为 $L$ 的正部、负部在前半弧的积分。有理包围给出
$$
P-2N\ge\frac{336191397913}{1326011023097856}>\frac1{5000}.
$$
复算将前半弧分成 128 格，用 $C$、$B$ 的单调性、Machin 级数和余弦的 Taylor 余项得到每格 $g$ 的下界。$L$ 的原函数在 $\xi$ 前为正，在 $[\xi,1]$ 上的最小值为 $1-\xi$ 处的 $P-2N$。积分固有时速率差即得严格钟序。两只钟在起点同读零。

### 分块共享相位控制对 RH 频率和的影响

固定 $D>0$，将高度不超过 $T$ 的零点纵坐标分入各块 $B_j$。同一块共用一条允许的速度历史，不同块可独立选择。校准的标量电荷为 $n\ne0$ 时，第 $j$ 块的相位 $\phi_j$ 对复数频率和贡献 $S_j e^{in\phi_j}/T$，其中 $S_j=\sum_{\gamma\in B_j}e^{-i\gamma D}$。令 $\Delta=\sqrt\eta+h^2\log(1/h)$ 为有限采样累计钟的相位误差阶。在上述偶数等距网格上，同一组时钟记录相容的复数和的最坏直径为
$$
\Theta\!\left(\frac{\Delta}{T}\sum_j|S_j|\right).
$$
上界由钟反演和相位指数的 Lipschitz 界得出。下界取同读数、接缝相位为 $\phi_0\pm A$ 的两条历史，在噪声尺度与网格尺度中取较强者。每个块可按任一顺序把这两条历史赋给两个候选世界，得到和差 $2i e^{in\phi_0}\sin(nA)T^{-1}\sum_j s_jS_j$，其中 $s_j=\pm1$。对 $\theta$ 平均 $\sum_j|\operatorname{Re}(e^{-i\theta}S_j)|$，结果为 $(2/\pi)\sum_j|S_j|$。在最大化角度选择符号使投影同号。固定非零 $n$ 且 $\eta,h$ 充分小时，即得下界。累计钟排序施加同一个置换，保持共同读数。

取连续高度块 $B_j=(t_{j-1},t_j]$，其中 $t_0=0$、$t_M=T$。以 RH 为输入的固定底数 Landau 估计给出 $\sum_{0<\gamma\le t}e^{-i\gamma D}=c_Dt+O_D(\log^2(2+t))$，其中 $c_D=-\Lambda(e^D)/(2\pi e^{D/2})$。在各块两端作差，再用反三角不等式，得到
$$
\left|\frac1T\sum_j|S_j|-|c_D|\right|
\le O_D\!\left(\frac{M\log^2(2+T)}{T}\right).
$$
素数幂底数且全体共用一个相位时，放大因子趋于 $|c_D|$。每个不同高度各为一块时，重零点的每个计数贡献同一个单位相位，因此放大因子为 $N(T)/T\sim\log T/(2\pi)$。相干相位耦合和共享控制方式属于端口假设。

[累计钟固定顺序精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/1a979735631d0361dcbdcc942dc0a402dbb124a2/experiments/ch39-omega-research/replay/s-arc-cumulative-clock-order-replay.py)

## 带标记 S 弧站点的干净电荷返回 {#ou-s-arc-clean-charge-return}

沿用带符号扩展双侧群 $G=(H\times SU(2)_R)/\{(1,1),(-1,-1)\}$。令 $f$ 为右 $i$ 圆上具有非零电荷 $n$ 的归一化电荷寄存器状态。比较两条带符号载体起终点分别相同的程序，并要求电荷输出在同一射线上。相对元素 $(L,R)$ 固定输入载体 $q$，故 $L=qR\bar q$，并在 $f$ 上作用为标量。

右 $i$ 圆及其由 $(L,R)$ 共轭得到的圆都保持 $f$ 的射线，并在其上诱导同一特征。若两轴不平行，就生成整个右 $SU(2)$，而它的标量特征必平凡。若两轴方向相反，则非零圆特征会反转。因此 $R$ 必与 $i$ 对易，左因子 $L$ 位于有向轴 $qi\bar q$ 的圆上。该圆与 Hurwitz 单位相交，在坐标轴方向有四元、体对角方向有六元、其余方向只有两个标量符号。取同时符号商后，相对元素的阶分别整除二、三或一，干净相位也依次限制在两个符号、三次单位根或恒等。

在单位 S 弧上令 $u=\cos^2s$，Hopf 坐标的绝对值为 $(2u,2\sqrt{u(1-u)},1-u)/(1+u)$。首末分量相等须有 $u=1/3$，此时中间分量的绝对值不同。因此 S 弧没有体对角站点，坐标轴只出现在接缝和两端。外半圆在赤道面，坐标轴只出现在两端和中点。所有其他站点的干净相对相位只能为一，在该表示下若要求 $e^{in\phi}$ 并保持精确返回，单位复振幅的偏差为 $2|\sin(n\phi/2)|$。

接缝登记为 $q=1$ 时，对上述两个最优参考态的原生比较，交叉实际伴随还给出更强结论。登记重叠守卫拉回后成为 24 个单符号不配对的三符门，生成 96 个带符号作用，稳定子为 $\{I,D_i,D_j,D_k\}$，其中 $D_s$ 的双侧因子为 $(s,s)$。辅助守卫允许六个共同首门 $\mathcal C$。若相对作用为 $D_s$，把另一程序后合法的实际伴随倒读，要求原正向程序的首门落在 $\mathcal C\cap D_s\mathcal C D_s^\dagger$。精确枚举得到三个交集的大小依次为 $0,0,4$。余下的 $D_k$ 反转右 $i$ 电荷，无法返回其射线。因此在标记接缝、非零电荷、所述两种参考和严格交叉伴随下，干净相对作用只能是恒等。此结论采用带符号返回以及完整终点算子的相干表示。

[严格接缝与有向稳定子复算](https://github.com/the-omega-institute/trureturing-experiments/blob/b777c5a06ff9ba1b39245cf6a40c602f91d61b91/experiments/ch39-omega-research/replay/s-arc-clean-charge-return-replay.py)

### 带标签匹配字的电荷一定向回返

取由两个基本因子构成的四维电荷一表示。在已配准提升 $1$ 处，匹配原生字的两个 Hurwitz 因子相等，允许同时改符号。因此字在辅助表示上作用为 $U\otimes U$。

设 $s$ 为归一化单态，令 $t_j=-(\sigma_j\otimes I)s$ 对应三个 Pauli 轴。这四个态正交归一。态 $f=(s+t_1)/\sqrt2$ 在标记约定下具有右电荷一与相反的左权。单态保持不变，三个 $t_j$ 按 Pauli 轴的伴随作用变换。因此，Hurwitz 对角字将 $f$ 送到 $(s+\epsilon t_j)/\sqrt2$，恰有六种带符号轴。

以 $s$ 作为一个分析器矢量，在三重态空间使用三点傅里叶分析器，取 $\xi=e^{2\pi i/3}$。三重态重叠为 $\epsilon\xi^{-k(j-1)}/\sqrt6$，其中 $k=0,1,2$。单态重叠为 $1/\sqrt2$。因此各字的四结果分布均为 $(1/2,1/6,1/6,1/6)$，相对于初始参考的重叠比均在六相位网格上。

调用该分析器测量，并按保留的字标签补偿已知相位，各结果给出同一个补偿后映射，整体振幅由共同分布决定。这保持字标签的任意相干叠加。也可以由字标签控制，以对角相位在分析器基中相干执行同一补偿。它把每种定向都送回 $f$，直接返回辅助参考态。实际 S 弧端口的实现需要访问该分析器基和相干字控制。

在严格双重门条件下，48 个射影类由 16 个坐标对和 32 个卦符号积相反的半单位对组成。带符号回返到 $1$ 要求两个因子相等，因此只有四个对角坐标类。它们在辅助态上的像为 $(s\pm t_1)/\sqrt2$。取垂直于标记轴的对角坐标反转，它在 $s$ 上的本征值为 $+1$，在 $t_1$ 上为 $-1$。对两个定向，该辅助本征空间观测的两种结果均以概率 $1/2$ 出现。补偿奇分量的已知符号即可返回参考态。相干控制同一奇分量符号也能直接回返。此严格构造需要访问定向因子上的反转可观测量。

每个最优原生参考态都有一个局部 Bloch 向量，其坐标绝对值为 $a,3a,a$ 的某种排列，其中 $a=2m_*/\sqrt3$。保持带符号已配准提升的共同双侧恢复字有相等的 Hurwitz 因子。每个非中心因子使该局部向量位移至少 $2\sqrt2\,a$。非平凡循环置换将绝对值为 $3a$ 的坐标移位，非平凡偶数符号翻转则使两个坐标至少各变化 $2a$。由偏迹收缩性，原生参考态的迹距离变化至少为 $\sqrt2\,a$。若共同恢复字的混合中非中心部分权重为 $p$，将局部位移投影到原向量即得下界 $2ap/\sqrt{11}$。中心因子保持定向。因此要同时精确恢复定向和原生参考态，需要可独立作用的恢复操作。

[电荷一定向复算](https://github.com/the-omega-institute/trureturing-experiments/blob/f6f1458a719b63248621c594a87a2e95a491829d/experiments/ch39-omega-research/replay/native-hopf-charge-one-orientation-return.py)

### 带符号右圆的等钟坐标图

设端口可执行转轴连续可调的定角纯右旋转。令 $v$ 为重叠约定中的带符号右 Bloch 向量。对于相对四元数 $h=\tfrac12+\tfrac{\sqrt3}{2}n$，已配准重叠为 $1/2$，辅助态虚部正交分量正比于 $n\cdot v$。因此位于 $v^\perp$ 的单位转轴满足两道门条件，反向段也满足。若当前前缀为 $P$，实际门 $PhP^{-1}$ 将两个重叠拉回这些相对门条件。转角仍为 $\pi/3$，故各段以固定速率运行时等时。

在定向门平面内令 $n(\theta)=e_1\cos\theta+e_2\sin\theta$ 及 $k=e_1\times e_2$。配对 $g(\theta,s)=h(\theta+s)h(\theta)^{-1}$ 在 $s=0$ 的切向量为 $\sqrt3\,n'(\theta)/4+3k/4$。取间隔 $2\pi/3$ 的三个基角，三组配对的虚部端点雅可比矩阵满足 $JJ^\mathsf T=\operatorname{diag}(9/32,9/32,27/16)$，故 $\|J^{-1}\|<2$。利用因子单位范数及配对一、二阶导数范数 $\sqrt3/2$，可将三组配对映射的二阶导数范数界为小于 $3$。在半径 $1/16$ 的参数球内，固定雅可比的 Newton 映射的 Lipschitz 常数至多 $3/8$。若目标虚部范数至多 $1/64$，原点位移至多 $1/32$，所以该映射在球内收缩。端点实部保持为正，固定了带符号四元数。将 $[-\pi,\pi]$ 内的角度等分为 256 个子角，可用共 1536 段覆盖整个带符号右圆。将扰动置零得到等时的恒等排程。

对任一固定带符号轴 $u$，近恒等处四段即可。取两个基角，使平面切向量沿 $u$ 的平面投影方向相反。选两组配对的切权 $x_0,x_1$，使其和为 $u$。至少一个切权非零。在两组配对的端点虚部除以目标角 $t$ 的方程中，令两组偏差为 $t x,t y$，并改变一个具有非零切权的基角。零点处，$x,y$ 的导数张成两个配对切向量所在的平面。基角导数为非零切权乘以 $\sqrt3 n''/4$，横截该平面。对目标 $(\sin t/t)u$ 使用隐函数定理，得解析解，因而对足够小的带符号 $t$，端点恰为 $e^{tu}$。两组互逆配对给出同钟参照。

在每个严格最优参考态的标记坐标轴上，四段是近带符号恒等的下界。单段标量部为 $1/2$。若两段转轴点积为 $c$，积的标量部为 $1/4-3c/4$。当它趋于恒等时，虚部沿 $k$ 的平方比例趋于 $3/4$。在最优态上，该标记轴的平方比例为 $1/3$、$1/11$ 或 $9/11$。三段无法相乘为恒等，因为前两段若有 $c=-1/3$，则其积有非零出平面分量，而第三段的逆留在门平面内。由紧致性，三段排除恒等的一个邻域。连续倾斜转轴为物理端口的输入。若只提供标记轴，由于这些最优态的轴向 Bloch 分量非零，纯右轴向段无法通过严格门条件。

### 在固定圆速下匹配两只 Berger 钟

对四元数载体及其喉部像 $p=\bar q i$ 使用倾斜轴右旋坐标图。纯右段 $q(s)=q_0e^{sn}$ 对应 $p(s)=e^{-sn}p_0$。两种空间度量的竖直投影平方为 $(n\cdot i)^2$ 和 $(n\cdot p_0 i p_0^{-1})^2$，沿该段恒定。固定圆速 $v_{\rm round}$ 及共同槽长 $S=(\pi/3)/v_{\rm round}$，竖直比例为 $z$ 时的固有时损失为

$$
D(z)=S\left(1-\sqrt{1-(a v_{\rm round})^2(1+\lambda z)}\right),
\qquad \lambda=(b/a)^2-1>0.
$$

在 $(a v_{\rm round})^2(1+\lambda)<1$ 的亚光速条件下，$D'(z)>0$。

追加闭合四段绕行。先取相对轴 $a(\theta),b(\varphi)$，再反序经过两段逆弧。写 $i=\alpha k+\beta d$，其中 $k$ 是门平面的法向且 $\beta>0$，令 $e=k\times d$。严格最优态的 $\alpha,\beta$ 均非零。令 $a(\theta)=d\cos\theta+e\sin\theta$ 及 $b(\varphi)=e\cos\varphi+d\sin\varphi$。各段均满足两道端点门条件。当前面的坐标图回到带符号恒等时，两外段在两只钟上的竖直投影均为 $\beta\cos\theta$，中间两段的喉部投影为 $\beta\sin\varphi$。在 $\theta=\varphi=0$，中间两段的实体投影取适当段符号后为 $\sqrt3\,\alpha/2$，其 $\varphi$ 导数为 $\beta$，故投影平方的 $\varphi$ 导数非零。

固定充分小的 $\theta_0>0$ 及 $\varphi_0=0$。第二只钟的损失对 $\theta$ 的导数为 $-2D'(\beta^2\cos^2\theta_0)\beta^2\sin(2\theta_0)$，非零，对 $\varphi$ 的导数为零。第一只钟的损失对 $\varphi$ 的导数保持非零。因此两种总固有时损失关于绕行双角的雅可比可逆。把绕行接在四段右旋坐标图之后，用隐函数定理调整双角，使两种固有时都等于 $t=0$ 时的固定恒等参照。两个排程都是八段，采用同一圆速与固定坐标时长，带符号端点分别为 $e^{ti}$ 和 $1$。绕行保持右旋端点，同时提供两个计时调节自由度。此构造要求实际 S 弧端口提供这些转轴连续可调的右旋驱动。

[右旋坐标图复算](https://github.com/the-omega-institute/trureturing-experiments/blob/465c84d6b046931a0867c8b31a764f290e91a275/experiments/ch39-omega-research/replay/native-continuous-right-guard-chart-replay.py) · [双钟绕行复算](https://github.com/the-omega-institute/trureturing-experiments/blob/465c84d6b046931a0867c8b31a764f290e91a275/experiments/ch39-omega-research/replay/native-right-dual-clock-trim-replay.py)

### 回到实际原生标架后施加纯化相位

在规范初始提升 $1$ 处，连续左输运 $q(s)$ 将原生左卦 $n$ 送到 $\operatorname{Ad}_{q(s)}n$。若它仍是实际卦 $m$，便有 $N(s)\cdot m=i\cdot n\in\{1,-1\}$，其中 $N(s)=q(s)i\bar q(s)$。在实际 S 弧上令 $u=\cos^2 s$。按固定坐标约定，带符号 Hopf 分量的大小为 $(2u,2\sqrt{u(1-u)},1-u)/(1+u)$。将符号吸收到卦中，得到必要方程

$$
(2e_1-e_3-c)u+(e_3-c)+2e_2\sqrt{u(1-u)}=0,
\qquad e_1,e_2,e_3,c\in\{1,-1\}.
$$

平方并回查原式符号，仅有 $u\in\{0,1/5,1/2,1\}$。对固定纤维历史，它们是候选站点。在满足点积等式的站点，适当的标记纤维相位将原卦旋到选定目标。若两个不平行的左卦都需保持实际字母，则约束更强。24 个正定向带符号坐标置换在点积为 $1$ 或 $-1$ 的有序立方体顶点对上分别传递。固定两个不平行向量的旋转为恒等，故左输运须将标记轴送到坐标轴。在该 S 弧上，两卦构造只剩接缝及端点。

在同寄存器上拼接时，取带符号终点相同的前向 S 弧和外弧。设两路均按左输运约定作用于原生载体，纯化寄存器在此期间保持空闲。两路对原辅助态的末端算子相同。随后在两条臂上应用同一固定 S 路径的实际逆程。这恢复比较开始时的已配准提升及精确纯化辅助态，并给两臂增加同一段钟历史。

随后使用固定长度的纯化相位控制，重复实际门 $g=2$ 及其逆门。两条臂采用相同的载体字，一臂以相干纯化控制编译标量相位，另一臂使用恒等更新。各原生槽内的两道半重叠门均成立，已配准钟相同，末态共用射线并取得所编相位。相位可由带标记的几何积分和保留的谱标签编程。在所述补偿前向路径上，几何电荷贡献 $-n\pi/2$。原生部分从真实回返的标架开始，比较逆程使用各实际逆操作。此拼接的物理条件为连续左输运、保留相干控制及可独立寻址的纯化寄存器。

### 前向双钟障碍与终值匹配

令单位 S 弧与外半圆采用共同固定平面速率。对归一化 Berger 读数，令 $C=\sin^2s/(1+\cos^2s)$、$B=1-C^2$、$H=(1+C)^2/4$，以 $\sigma$ 表示两侧符号。S 臂的两读数为 $H+k^2w_S^2$ 和 $H+w_S^2+(k^2-1)(Cw_S+\sigma B/2)^2$，其中 $k=b/a$。外弧的 Hopf 轴在赤道上以单位基速运行。它的空间四元数角速度为 $N\times N'/2+w_O N$，故喉部竖直速率的绝对值为 $1/2$。外弧两读数为 $1/4+k^2w_O^2$ 和 $1/4+w_O^2+(k^2-1)/4$。

在 $k\ne1$ 时，逐点匹配双钟历史给出

$$
(Cw_S+\sigma B/2)^2=\tfrac14-(H-\tfrac14)/k^2.
$$

若 $k^2<3$，右侧在接缝处为负。若 $k^2>3$，右侧处处为正。有界端点率固定两侧相反的开方符号，使接缝两侧极限不相容。故非各向同性情况下，只有 $k^2=3$ 允许有界连续匹配。此时 $w_S$ 的两个端点极限为 $-\sigma/6$，关于接缝反对称且积分为零。

令 $A=\sqrt{(1-H)/3}$。在 $0<C<1$ 时，不等式 $(1-C)A<B/2<(1+C)A$ 给出 $|w_S|<A$ 和 $|w_O|<1/2$。两端各长 $\pi/6$ 的区间上有 $C\le1/7$，且 $(1/2-C/4)^2\le A^2\le (B/2)^2$，因此 $|w_S|\le1/4$、$|w_O|\le3/10$。从而 $|\int w_O|\le13\pi/30$。水平提升的带符号终点相差 $\pi/2$，所以即使放开端点静止，两条前向路径的带符号终点角差仍至少为 $\pi/15$。

若允许转轴连续调节，终值可匹配。从带符号终点相同的已知单钟前向对出发，在两臂执行同一实际逆程。回到共同标架后，固定速率闭合绕行的双钟损失像包含基准值的一个开邻域。将剩余有限钟差除以充分大的整数，在一臂每次绕行实现该小损失差，另一臂重复基准绕行。每次绕行恢复同一已配准态和辅助态。两臂的坐标时长与两只 Berger 钟的总固有时相同，随后可在回返标架上运行实际原生纯化相位字。

### 独立平面计时下的逐点双钟匹配

取 $k^2=3$，允许 S 弧和外弧的瞬时平面速率独立变化，并要求坐标总时长相同。记 S 弧纤维率为 $w$，令 $Q=Cw+\sigma B/2$、$r=H+3Q^2$、$K=w^2+H/4-Q^2/4$。令外弧弧长对 S 弧弧长的导数为 $\sqrt r$，外弧纤维率为 $-\sqrt{K/r}$。此时外弧两只钟的平方速率乘以 $r$ 后恰等于 S 弧的对应读数。$K$ 对 $w$ 的最小值非负，因为 $H(4-C^2)-B^2=(1+C)^2 C(2-5C/4)$。在端点 $K=w^2$ 且 $r=1$，故 $w=0$ 也给出外弧纤维静止。两条实际路径走完且补偿带符号水平端点差，恰需

$$
\int_0^\pi\sqrt r\,ds=\pi,\qquad
\int_0^\pi(w+\sqrt K)\,ds=\pi/2.
$$

从前一节的有界共同速率轮廓出发。它满足 $r=1$，第二个积分至多为 $13\pi/30$。在充分短的两端区间将它截断为端点静止。用内区间的非负凸起 $b$ 微调第一个积分。当支集位于 $Q>0$ 的前半段时，导数 $\int 3 C Q b/\sqrt r$ 为正。再在与 $b$ 不交的首端长度 $\ell$ 区间内加面积 $A\in[0,\pi]$ 的非负凸起。由于该处 $C=O(\ell^2)$，它对第一个积分的改变量一致为 $O(\ell^2)$。若峰值为 $O(\ell^{-1})$，对 $r$ 的逐点改变量为 $O(\ell)$。因此内区间修正可随 $A$ 连续地恢复第一个积分。当 $A=0$ 时，第二个积分仍小于 $\pi/2$。当 $A=\pi$ 时，$\int w$ 增加 $\pi$，且凸起区间内 $\int\sqrt K$ 的可能损失很小。因此某个 $A$ 使第二个积分也精确匹配。

此轮廓使两条弧在同一坐标时间走完，双钟历史逐点相同，带符号终点也相同。缩短首末区间可使速率比 $\sqrt r$ 一致趋近一。取足够慢的整体时间尺度可使这个有界轮廓保持亚光速。构造采用独立平面计时，速率比趋近一时所需纤维峰值可增加。

### 标准 S 弧速率下的有界排程

在标准平面尺度 $av_S=1/3$ 下，独立计时方程有形如 $w(s)=A\sin s+B\sin s\cos s$ 的解。在以 $(0.2785,-0.2431)$ 为中心、半径 $0.005$ 的系数盒内，此形的解唯一。前半段取半角坐标 $x=\tan(s/2)$，后半段取 $x=\tan((\pi-s)/2)$。两段均有 $C=2x^2/(1+x^4)$。将 $w$ 写为 $xW$ 可得 $K=x^2\widetilde K$，其中有理函数 $\widetilde K$ 在盒内为正，因此相位积分在端点保持正则。

每半段将 $x$ 等分为 8192 个小区间，用向外整数舍入包围两个积分及其系数导数。记弧长与相位方程的残差为 $F$，取两行为 $(0.2987,0.2836)$ 和 $(2.8810,-0.6089)$ 的有理 Newton 矩阵 $M$。映射 $p\mapsto p-MF(p)$ 的无穷范数 Lipschitz 常数小于 $0.111$，中心位移小于 $0.002030$，故在盒内收缩。区间回放还给出 $|w_S|<0.36$、$|w_O|<0.68$ 及 $0.80<\sqrt r<1.14$。按物理时间计，两项空间平方速率都小于 $1.30/9$。在该 S 弧速率下，独立计时使前向双钟历史、纤维端点静止和带符号终点同时匹配，外弧瞬时速率为 $v_S\sqrt r$。

[移动卦的站点复算](https://github.com/the-omega-institute/trureturing-experiments/blob/a3456b4f59dbd95c89923e15e98421577470249e/experiments/ch39-omega-research/replay/s-arc-literal-purifier-splice-replay.py) · [共同速率障碍复算](https://github.com/the-omega-institute/trureturing-experiments/blob/a3456b4f59dbd95c89923e15e98421577470249e/experiments/ch39-omega-research/replay/s-arc-outer-dual-clock-obstruction-replay.py) · [独立计时复算](https://github.com/the-omega-institute/trureturing-experiments/blob/a3456b4f59dbd95c89923e15e98421577470249e/experiments/ch39-omega-research/replay/s-arc-independent-speed-dual-clock-replay.py)

### 大纤维速率上限下的尖锐速率比代价

要求前向双钟、带符号终点和纤维端点静止匹配，允许调整整体时标，并施加 $|w_S|,|w_O|\le M$。记 $\|r-1\|_\infty$ 的下确界为 $e(M)$。取有界共同速率基准 $A=\sqrt{(1-H)/3}$、$w_{\rm eq}=\sigma(A-B/2)/C$，并令 $J_{\rm eq}=\int_0^\pi \sqrt{K(s,w_{\rm eq})}\,ds$、$\Delta=\pi/2-J_{\rm eq}>0$。则

$$
\lim_{M\to\infty} M e(M)=\frac{3\Delta^2}{128}.
$$

为证下界，设 $M\|r-1\|_\infty\to\lambda$。在两端分别以 $y/M$ 表示端点距离。由 $C\sim y^2/(2M^2)$、$Q+\sigma A\to\sigma$ 及恒等式 $r-1=3C(w-w_{\rm eq})(Q+\sigma A)$，极限中 $|w|/M$ 受 $\min(1,2\lambda/(3y^2))$ 控制。在该伸缩区间，$K/M^2-(w/M)^2$ 一致趋零。两端给纤维积分绝对值的增量至多为 $8\sqrt{2\lambda/3}$。随伸缩区间扩大，区间外的误差趋零。端区用 $O(\|r-1\|_\infty/s^2)$ 的速率界，内区用固定开方支的连续性。带符号终点相同要求增量至少为 $\Delta$。

若 $\lambda>3\Delta^2/128$，可取严格低于端点包络、积分大于 $\Delta/4$ 的光滑紧支正轮廓。将其用于两端的 $w/M$，共同振幅从零连续调至一。内区凸起的弧长导数为正，故用小修正恢复外弧弧长。速率比扰动为 $O(M^{-1})$ 且仅占 $O(M^{-1})$ 长度，因此修正为 $O(M^{-2})$。纤维积分连续跨过 $\pi/2$，轮廓的严格裕量保证两条臂的速率上限。区间回放给出常数介于 $0.0094158$ 和 $0.0094287$。

[标准速率区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/85479a491f54de25b9f67a4e56f9b0f2e44aa00b/experiments/ch39-omega-research/replay/s-arc-bounded-independent-clock-replay.py) · [尖锐常数证明](https://github.com/the-omega-institute/trureturing-experiments/blob/7bc45b81ebe2dcd79028ad2292a24bd2f8df20b5/experiments/ch39-omega-research/replay/s-arc-sharp-speed-ratio-cap-proof.txt) · [有理包围复算](https://github.com/the-omega-institute/trureturing-experiments/blob/7bc45b81ebe2dcd79028ad2292a24bd2f8df20b5/experiments/ch39-omega-research/replay/s-arc-sharp-speed-ratio-cap-replay.py)

## 相干带标记回返所需的谱作用量

沿用回返后的双臂比较。设带符号高度 $x$ 以有界厄米项 $xA_j(t)$ 进入第 $j$ 臂的 Hamiltonian，其余程序和参照态跨高度固定。令 $E=\sum_j\int\|A_j(t)\|\,dt$。完整参照态重叠 $f(x)$ 可延拓为整函数。相互作用绘景级数和范数演化给出 $|f(x+iy)|\le e^{E|y|}$，实轴上的 Duhamel 微分给出 $|f'(x)|\le E$。

若在每个正黎曼零点纵坐标处，两臂的完整输出只差相位，令 $f^\#(z)=\overline{f(\bar z)}$。整函数 $1-ff^\#$ 在每个互异纵坐标处为零。由 Jensen 公式，同指数界的非零整函数在半径 $T$ 的圆盘内至多有 $O(T)$ 个零点。临界线输入与 Littlewood 界给出 $[T/2,T]$ 上的重数上界 $O(\log T/\log\log T)$，而 Riemann–von Mangoldt 公式计入重数给出 $T\log T$ 阶的计数。因此该整函数恒为零。由 $f^{-1}=f^\#$，$f$ 的整函数对数的实部绝对值至多为 $E|\operatorname{Im}z|$。此实部为调和函数，圆盘上的二阶导数估计说明它是仿射函数，且在实轴为零。因此 $f(x)=e^{i(b+dx)}$，其中 $b,d$ 为实数且 $|d|\le E$。

程序可随截止高度重选。对目标 $e^{iDx}$，固定一致预算 $E<|D|$。将矩形积分路径移到衰减半平面，得任意实区间上的 $f(x)e^{-iDx}$ 积分模至多为 $2/(|D|-E)$。对光滑零点密度及 Littlewood 计数余项分别分部求和，得到

$$
\left|\frac1{N(T)}\sum_{0<\gamma\le T} f(\gamma)e^{-iD\gamma}\right|
=O\!\left(\frac{1+E+|D|}{\log\log T}+\frac1{T(|D|-E)}\right).
$$

因此逐个纵坐标的均方误差下极限至少为一。若在每个采样标记上精确回到同一射线，最坏复振幅误差趋于二。$[T/2,T]$ 内每点距离一个采样纵坐标至多为 $O(1/\log\log T)$，导数界于是使整个区间上的 $|f|$ 一致趋近一。由 $|\partial_x\arg f|\le E/|f|$，连续相对相位 $\arg f(x)-Dx$ 经过一个奇数倍 $\pi$，其附近的精确回返采样点给出该误差。

相互作用模型中，在双臂分别施加斜率为 $\pm D/2$ 的标量相位可达到作用量阈值 $|D|$。若臂的时长为 $\tau$、相互作用范数至多为 $\Lambda$，则需要 $2\Lambda\tau\ge|D|$。当 $D=\log(p^r)$，这给出带标记酉算子逐个实现素数幂相位所需的作用量。这里各高度共用同一套控制，误差针对各标记的单独振幅。按高度归一化的 Landau 总和仍可发生算术抵消。

### 由 Cayley 副本构造有限频带相干控制

设正频带 $[T/2,T]$ 中唯一随高度变化的输入是 $n$ 份相同的 Cayley 态 $|\psi_\gamma\rangle=(|0\rangle+(2\gamma)^{-1}|1\rangle)/\sqrt{1+(2\gamma)^{-2}}$。此资源可在给定统一容差内相干施加相位 $e^{iD\gamma}$，并联合返回副本。对固定 $D\ne0$ 及小于 $1/2$ 的固定迹距离容差，所需 $n$ 的尖锐阶为 $T^4$。

下界取接近 $3T/4$ 和 $3T/4+\pi/|D|$ 的实际正纵坐标。临界线输入与 Littlewood 界保证两处偏差趋于零。路径输入 $|+\rangle$ 对应的两个理想输出趋于正交。Cayley 夹角为 $\alpha(\gamma)=\arctan(1/(2\gamma))$，且 $\alpha'=-2/(4\gamma^2+1)$。因此单份平方重叠 $s^2$ 满足 $1-s^2=O_D(T^{-4})$。固定操作无法增大输入迹距离 $\sqrt{1-s^{2n}}$。对两个理想控制输出使用三角不等式，得到 $n=\Omega_{D,\epsilon}(T^4)$。

上界取各副本的 $X$ 基，符号均值为 $m(\gamma)=4\gamma/(4\gamma^2+1)$。将样本均值截到带内 $m$ 的取值区间，再作反演。对 $T\ge2$，带内有 $|m'|\ge1/(2T^2)$，故高度估计的均方根误差至多为 $2T^2/\sqrt n$。在副本 $X$ 基中用对角酉算子在路径一分量施相位，转角由符号和决定。旋转后可反算可逆计数寄存器。相对于理想相位及原副本的联合向量误差至多为 $2|D|T^2/\sqrt n$，统一覆盖带旁观寄存器纠缠的路径输入。此估计对各高度共用固定控制，需提供对应副本和计数受控相位操作。

### 作用量阈值附近的精确回返过渡

设 $E_T\le |D|$，两臂在 $T$ 以下的每个采样纵坐标处回到同一射线。若 $T(|D|-E_T)\to c\in[0,\infty)$，则最优最坏复振幅误差趋于 $2\sin(\min(c,2\pi)/4)$。

对亏量 $g_T=1-f_T f_T^\#$，中心位于 $[0,T]$ 的半径 $T$ 圆盘覆盖 $T$ 以下全部 $K_T$ 个互异正纵坐标。由同心半径 $2T$ 圆盘的 Jensen 公式，实区间上有 $|g_T|\le 2e^{4E_T T}2^{-K_T}$。由 $K_T\gg T\log\log T$，此界一致呈指数衰减。对任意固定 $\eta>0$，相位导数界给出 $[\eta T,T]$ 上连续相对相位经过长度至少为 $c(1-\eta)-o(1)$ 的角区间。实际纵坐标在此区间的覆盖半径趋零，故采样最坏误差至少逼近该角区间居中时的圆周距离。再令 $\eta$ 趋零。上界取斜率绝对值为 $E_T$、符号同目标的标量相位，并在 $T/2$ 处居中相对角。这在所假定的相互作用模型内达到极限误差。

### 精度与两地址守卫比较

对联合向量误差容差 $\epsilon$，分别在两个控制分支上使用 Cayley 程序对的内积保持。若每一标记的理想环境回返态在两臂相同，则

$$
|\langle p_\gamma,p_{\gamma'}\rangle|\,|1-e^{iD(\gamma'-\gamma)}|\le4\epsilon .
$$

共用环境态可以随标记而变。若实际纵坐标在带内的覆盖半径至多为 $\epsilon/|D|$ 且 $\epsilon\le1/64$，可选相位差介于 $14\epsilon$ 和 $18\epsilon$ 的两个标记。其程序重叠必须小于 $1/2$。单份夹角差为 $O_D(\epsilon T^{-2})$，故需 $\Omega_D(T^4/\epsilon^2)$ 份，与相干上界匹配。当 $\epsilon$ 至少为 $1/\log\log T$ 的适当常数倍时，Littlewood 界给出所需覆盖条件。

将副本上精确的符号计数对角酉算子作为两地址比较的谱算子。在副本基的每个字符串上，原有标量守卫计算使用该字符串的本征相位。因此各字符串任意叠加时，两道实际守卫、共同钟排程及交叉实际伴随均成立。对实际 Cayley 输入，与目标相位的差仍受前述联合向量界控制。实现需要把固定计数相位相干受控地作用于纯化寄存器。

[谱作用量证明](https://github.com/the-omega-institute/trureturing-experiments/blob/85479a491f54de25b9f67a4e56f9b0f2e44aa00b/experiments/ch39-omega-research/replay/s-arc-spectral-exposure-rigidity-proof.txt) · [Cayley 程序证明](https://github.com/the-omega-institute/trureturing-experiments/blob/85479a491f54de25b9f67a4e56f9b0f2e44aa00b/experiments/ch39-omega-research/replay/s-arc-cayley-coherent-copy-budget-proof.txt) · [临界窗证明](https://github.com/the-omega-institute/trureturing-experiments/blob/7bc45b81ebe2dcd79028ad2292a24bd2f8df20b5/experiments/ch39-omega-research/replay/s-arc-spectral-action-critical-window-proof.txt) · [相干精度证明](https://github.com/the-omega-institute/trureturing-experiments/blob/7bc45b81ebe2dcd79028ad2292a24bd2f8df20b5/experiments/ch39-omega-research/replay/s-arc-cayley-copy-precision-proof.txt)

### 从有限个低于阈值的排程中按高度选择

固定 $E<|D|$，供应 $K$ 个作用量至多为 $E$ 的排程。读数器可按高度选择排程，所选排程须在该标记处联合回到同一射线。即使每个截止高度都可重选这组排程，最优最坏复振幅误差也趋于 $2\sin(\pi/(2K))$。

对每个排程取闭单位圆盘上的 $z=f(\gamma)e^{-iD\gamma}$。对 $f^m$ 使用矩形积分与零点计数论证，得 $z$ 的每个固定正整数矩在计数归一化后均值趋零，且对排程一致。当误差至多为 $\epsilon$ 且精确回返时，$z$ 落在单位圆弧 $|z-1|\le\epsilon$ 上，归一化弧长为 $(2/\pi)\arcsin(\epsilon/2)$。取均值任意接近该弧长的非负三角多项式上界，并作圆盘内调和延拓。其数据均值趋近常数 Fourier 系数，故每个排程最多覆盖相应弧长比例的标记。对 $K$ 个排程相加即得下界。取斜率绝对值为 $E$、符号与目标一致的标量相位，并给出 $K$ 个均匀偏移的校准相位，按最近角选择即可达到该界。

[有限排程证明](https://github.com/the-omega-institute/trureturing-experiments/blob/503e87d8e6c791337d41c29386950d211db3c1c5/experiments/ch39-omega-research/replay/s-arc-spectral-menu-exact-return-proof.txt)

### 高纵坐标下的增益校准

**模型 / 已论证。** 设驱动仅感知 $x=(1+d)\gamma$，其中未知增益误差满足 $|d|\le\eta_T<1$。目标为 $e^{ih\gamma}$，并要求程序在每个允许的标记和增益下回到同一射线。若 $T\eta_T\to c$，最优最坏误差趋于 $2\sin(\min(|h|c,\pi)/2)$。标称脉冲给出上界。对下界，同一个有效驱动高度 $(1-\eta_T)T$ 可对应 $(1-\eta_T)T/(1+\eta_T)$ 与 $T$ 间的真实纵坐标。由 RH，靠近 $T$ 的固定区间内网距趋零。这些目标相位填充角长趋于 $2|h|c$ 的圆弧，或填满圆周。回返的单个相位须覆盖全体可能值。

若漂移 $d_T$ 在整个目录中相同，令 $\lambda_T=h d_T T$。固定频率 Landau 求和为 $A_h u+O_h(\log^2(2+u))$，其中 $h=\log(p^r)$ 时 $A_h=-\log(p)/(2\pi p^{r/2})$。对 $e^{i\lambda_T u/T}$ 分部求和，得主项 $A_h\int_0^1e^{i\lambda_T v}\,dv$，误差为 $O_h((1+|\lambda_T|)\log^2(2+T)/T)$。若 $\lambda_T\to\lambda$，带符号复系数乘以 $e^{i\lambda/2}\sin(\lambda/2)/(\lambda/2)$，其实际实部乘以 $\sin(\lambda)/\lambda$。两者在零处均取连续值。

[增益校准证明](https://github.com/the-omega-institute/trureturing-experiments/blob/bad49a0592c00684ae6fe302e95b830d51ae6690/experiments/ch39-omega-research/replay/s-arc-marked-gain-critical-window-proof.txt)
