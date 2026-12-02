# 球冠在坐标盒中的分辨距离

[原生霍普夫读数](appendix-a-hopf-fiber-clocks.md)

## 读取同一终态的两坐标何时会丢失分辨率？ {#ou-fiber-cap-tangency-box}

同一终态的霍普夫方向落在名义方向周围的球冠内。逐坐标闭误差严格小于两个候选的清洁盒距的一半时，恰能保证区分。两个坐标共用一个球面报告，第三坐标可能把平面盒误差下可以共报的候选分开。球冠接近相切时，可以算出这项差异的次数与系数。

### 不等半径近相切 {#ou-fiber-cap-unequal-tangency}

固定短弧中向 $m$ 和切向 $u$。两个名义方向为 $m\cos\alpha_1-u\sin\alpha_1$ 与 $m\cos\alpha_2+u\sin\alpha_2$，其中 $\alpha_i>0$ 且 $\alpha_1+\alpha_2<\pi$。取半径 $\alpha_i-\nu/2$，记 $k_i=\cot\alpha_i$。充分小的 $\nu>0$ 下，平面盒距为

$$
D_{\rm p}(\nu)=\frac{2\sin(\nu/2)}
{\min_{\lambda\in[-k_1,k_2]}\|u+\lambda m\|_1}.
$$

区间 $[-k_1,k_2]$ 是相切时由 $u$ 正向同时支持两球冠的斜率区间。充分近时，区间内的轴仍支持两个短弧端点。平面对偶极值只须比较两个坐标轴与两个球冠中心轴。区间外的定向候选在相切时有负支持差，故在充分小的邻域内也可排除。分母分段线性，可在端点或区间内的折点取最小值。 [支持差与相切推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295259872)

若 $u$ 的最大绝对坐标唯一，取该轴 $e$ 的符号使 $c=e\cdot u>0$。记 $s=e\cdot m$、$U=ck_1+s$、$V=ck_2-s$。完整三坐标盒距为

$$
D_3(\nu)=c\nu+\frac{c^2}{2}\min\!\left(0,\frac{UV}{U+V}\right)\nu^2+O(\nu^3).
$$

若轴斜率 $s/c$ 落入区间，短弧端点在平面与完整框架内都取等。若斜率在区间外，平面的一次系数严格小于 $c$。为求完整二次项，令 $z_1,z_2$ 为最优球面报告的法向坐标。主坐标差的二次项为 $(Uz_1^2+Vz_2^2)/2$。利用 $U+V>0$ 并对固定法向差完全平方，得最优对满足 $z_i=O(\nu)$。若 $UV<0$，把法向差的大小取到 $c\nu$ 的二次邻域即可达到所列二次系数。对角方向的二次项由两主坐标二次项的最大值决定。 [三坐标二次项及对角分支](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295259872)

### 标架过对角时的提升阈值 {#ou-fiber-cap-diagonal-lift}

写 $u=(c_1,c_2)$、$m=(c_2,-c_1)$，其中 $c_1\ge c_2>0$。令 $d=c_1-c_2$、$t=\nu/2$、$k=k_2\in(-1,1)$。充分接近对角时，平面对偶轴 $u+km$ 的两个坐标均为正，故平面最近对的两个坐标均相差 $D_{\rm p}$。第一报告在单位圆上，第二报告在投影弦上。第二报告提升后，要求法向坐标绝对值至多为 $D_{\rm p}$，给出精确等值条件

$$
\frac{d(\sqrt{2-d^2}-kd)}{1+(1+k^2)d^2}
\le \frac{\sin t}{\cos t-k\sin t}.
$$

左边在 $d=0$ 的导数为 $\sqrt2$。因此平面与完整盒距恰在 $0\le d\le d_*(\nu)$ 时相等，其中 $d_*(\nu)=\nu/(2\sqrt2)+3k\nu^2/(8\sqrt2)+O(\nu^3)$。对角线另一侧交换两个半径。若该侧的 $k_1\ge1$，第二坐标轴支持两个短弧端点，充分近时全段取等。 [近对角的精确提升条件](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295354220)

### 名义方向接近对径时 {#ou-fiber-cap-antipodal-limit}

令平面单位向量 $n,l$ 正交，给定 $\alpha\in(0,\pi)$，记 $s=\sin\alpha$、$c=\cos\alpha$。第二名义方向离 $-n$ 的角为 $\rho\nu$，朝 $l$ 偏移。取半径 $\alpha-\nu/2$ 与 $\pi-\alpha-(\rho+1/2)\nu$，剩余角隙为 $\nu$。在极限接触圆 $C=\{p_0\in S^2:n\cdot p_0=c\}$ 上，令 $H(p_0)=\max\{n\cdot w:p_0\cdot w=0,\ \|w\|_\infty\le1\}$。于是

$$
\begin{aligned}
\lim_{\nu\downarrow0}\frac{D_3(\nu)}{\nu}
&=\min_{p_0\in C}\frac{s+\rho(s-l\cdot p_0)}{H(p_0)},\\
\lim_{\nu\downarrow0}\frac{D_{\rm p}(\nu)}{\nu}
&=\frac{s}{\|n\|_1}.
\end{aligned}
$$

两球冠的高度条件给出沿 $n$ 的首阶间隙 $s+\rho(s-l\cdot p_0)$。单位长度条件要求报告差切于所取接触点的球面。给定最优切向，沿大圆反演高度，取两个球冠的边界点，便能达到完整系数。平面坐标则可以从接触弦内点出发，让省略的第三坐标满足单位长度约束。 [双参数极限及证明](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295421244)

若 $n=e_1,l=e_2$ 且 $0<s<|c|/\sqrt2$，完整系数为 $|c|(\sqrt{\rho^2+4\rho+2}-\rho)/2$，从恰对径时的 $|c|/\sqrt2$ 连续增长至 $|c|$，平面系数始终为 $s$。一般恰对径时，平面盒距在充分小的 $\nu>0$ 下等于完整盒距，当且仅当 $s\ge\|n\|_1/\sqrt3$。可用三坐标盒角的位移检查可行的球面中点高度。先让 $\nu$ 趋零，再让 $s$ 趋零，完整与平面盒距的一次系数之比可任意大。 [对径球冠的分段系数与等值阈值](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295354220)

`MODEL` 由[临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，非平凡零点的实部为 $1/2$。固定正零点纵坐标 $x$，取另一正零点纵坐标 $y$ 趋于无穷。按点对选尺度 $\lambda/2=\sqrt{xy}$，两名义霍普夫方向的夹角为 $\pi-4\arctan\sqrt{x/y}$。对固定 $\rho>0$，取 $\nu=4\arctan\sqrt{x/y}/\rho$，分别按前述两角预算制备候选，就能进入同一双参数极限。 [高度到霍普夫角的标定](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294142701)

## 对径球冠何时满足精确的正弦距离律？ {#ou-fiber-antipodal-exact-box}

取单位球面上对径的名义方向 $n,-n$，球冠半径为 $\alpha-t,\pi-\alpha-t$，其中 $0<t\le\min(\alpha,\pi-\alpha)$。两候选的角间隙为 $2t$。记 $s=\sin\alpha$。在固定三坐标标架里，令 $\sigma_i>0$ 为各坐标的误差单位，盒范数为 $\|x\|_{\infty,\sigma}=\max_i|x_i|/\sigma_i$。定义 $B_\sigma=\prod_i[-\sigma_i,\sigma_i]$、$S=\|\sigma\|_2$，并取

$$
h_*=\max\{n\cdot w:w\in B_\sigma,\ 0\le n\cdot w\le s\|w\|_2\}.
$$

### 统一锐阈值 {#ou-fiber-antipodal-sine-sharp}

当 $\sin t\le\min_i\sigma_i/S$，完整盒距恰为 $D=2s\sin t/h_*$。阈值含等号。超过阈值时，有允许的半径分配与名义方向使公式失效。等误差单位下，阈值为 $1/\sqrt3$。

交换两候选可令 $\alpha\le\pi/2$。将单位球面报告差写成 $2\sin\ell\,v$，其中 $v$ 是单位方向且 $n\cdot v=\sin\beta>0$，$\beta,\ell\in[0,\pi/2]$。中点在 $v^\perp$，长度为 $\cos\ell$。它的可达高度区间和球冠限定的高度区间相交，恰当且仅当 $\sin\beta\sin\ell\ge s\sin t$ 且 $|\beta-\ell|\le\alpha-t$。若 $\sin\beta\le s$，把 $v$ 放缩进 $B_\sigma$ 就得到盒距下界。若 $\sin\beta>s$，转角 $\delta=\beta-\alpha$ 达到高度 $s$。设 $a=\min_i\sigma_i/S$，转后与转前的盒范数之比至多为 $\cos\delta+\sqrt{a^{-2}-1}\sin\delta$，适用于 $\delta\le\arccos a$。更大转角使用下界 $\|v\|_{\infty,\sigma}\ge1/S$ 给出的比值上界 $1/a$。可行的 $\ell$ 至少为 $t+\delta$。若 $\sin t\le a$，正弦增长比 $\sin(t+\delta)/\sin t$ 支配相应盒范数增益。

若 $h_*<\sum_i|n_i|\sigma_i$，最优盒点处的锥约束取等，其单位方向和 $\ell=t$ 可实现距离。若最优高度已经达到 $\sum_i|n_i|\sigma_i$，取最高盒角。其单位高度 $r$ 介于 $\sin t$ 和 $s$，令 $\sin\ell=s\sin t/r$ 同样可达。锐性来自靠近盒角的名义轴。选最窄误差坐标使盒范数旋转的一次增益为 $\sqrt{a^{-2}-1}$。若 $\cot t$ 小于这个量，则高度略大于 $s$ 的可行报告差优于锥内候选。 [异权锐阈值](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296135853) · [等权阈值的证明与反例](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295924532)

### 有限角隙的中点检验 {#ou-fiber-antipodal-midpoint-box}

也可把球冠写为 $n\cdot p\ge A$ 和 $n\cdot q\le B$，其中 $-1\le B<A\le1$。测试盒距是否至多 $\tau>0$ 时，写 $p-q=\tau w$ 并设 $h=n\cdot w$、$R=\|w\|_2^2$。只需检查 $h\ge(A-B)/\tau$ 的盒切片。若 $R\le4/\tau^2$，中点正交于 $w$，长度平方为 $1-\tau^2R/4$。它在 $n$ 方向的最大可达高度为

$$
P=\sqrt{(1-\tau^2R/4)(1-h^2/R)}.
$$

球冠条件给中点高度区间的中心 $(A+B)/2$，半宽为 $(\tau h-A+B)/2$。两个区间相交即可恢复球面报告。固定 $h$ 时，盒切片上的平方长度填满一个闭区间。把其上端裁到 $4/\tau^2$ 后，$P$ 在离 $2h/\tau$ 最近的允许平方长度取得最大值。最大平方长度来自盒切片的顶点。最小值由 $w_i=\operatorname{sgn}(n_i)\min(\sigma_i,\mu|n_i|)$ 给出，$\mu\ge0$ 由高度方程确定。对实代数输入，消去正平方根后每支至多需要判定四次多项式的符号。 [精确中点判定与最大长度反例](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295662701)

### 轴向与体对角标架 {#ou-fiber-antipodal-frame-comparison}

等误差单位下，交换候选可令 $\alpha\le\pi/2$。名义轴对准坐标轴时，完整盒距在整个角域为 $2\sin t\max(s,\cos\alpha/\sqrt2)$。若名义轴对准体对角，定义 $\mu(s)=\sqrt{(1-3s^2)/2}$（$s\le1/3$）与 $\mu(s)=s/\sqrt3+\sqrt{1-s^2}/\sqrt6$（$s\ge1/3$）。当 $s\le1/3$，距离是 $2\sin t\,\mu(s)$。当 $s\ge1/3$，两项 $2\sin t\,\mu(s)$ 与 $2\cos(\alpha-t)/\sqrt3$ 取小值。后一比较来自沿允许报告差方向的对数凹性，所以只需比较高度为 $s$ 的方向与名义轴。 [两种标架的全角域计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296041567)

例如 $s=1/2$ 时，体对角标架把盒距除以 $2\sin t$ 的系数从 $\sqrt6/4$ 提到 $(3\sqrt2+2\sqrt3)/12$，增幅约 $4.88\%$。角预算相同，变化来自逐坐标误差单位所定义的盒。 [两种标架的系数交叉区间](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295654466)

## 终点球冠的投影保留多少分辨率？ {#ou-fiber-cap-projection-distances}

设同一终态的名义霍普夫方向位于一个平面，各候选的清洁报告在名义方向周围填满半径 $\delta$ 的球冠。名义方向都在宽度 $L<\pi$ 的圆弧上，指定点对的最小半角为 $g>\delta$。完整方向的最小欧氏间距为 $2\sin(g-\delta)$。选择与原弧中向垂直的平面探测轴时，最好的单标量读数至少保留该间距的 $\cos(L/2-g)$。每个半角为 $\gamma$ 的弦，其中点离原弧中向至多 $L/2-\gamma$，且缩短弦长度至少为 $2\sin(g-\delta)$。同样半角的弦沿整段滑动时，弦方向的最短覆盖半径是 $L/2-g$，给出锐性。 [标量与完整方向的锐比例](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294536510)

若固定尺度且名义弧宽至多 $\pi/2$，把最佳标量间距除以完整方向间距，则该比例随 $\delta$ 非减。对第 $i$ 对，归一化缩短弦长度为 $\sin(\gamma_i-\delta)/\sin(g-\delta)$。最短弦的长度恒为一，其余长度增大。最短弦的极端方向间隔 $w$ 决定平台值 $\cos(w/2)$。对这些方向的中线 $u_*$，当所有其它归一化投影都达到平台值，最优比例便保持在该值。十零点目录的完整半角最优尺度约 $\lambda=103.9218409663$，此时比例从 $\delta=0$ 起恒为约 $0.9976296363908173$。 [平台阈值与十零点复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294672688)

### 同一终态的两个平面坐标 {#ou-fiber-cap-planar-coordinate-distance}

设两个名义方向的半角是 $\gamma>\delta$，名义有向弦的单位方向为 $u$。读取同一终态的两个平面坐标，球冠投影是单位圆盘与相应半平面的交集。沿 $u$ 的标量支持线给出下界，名义短弧上最接近的两个球冠端点达到该下界。因此两个平面坐标的清洁欧氏间距等于完整方向的间距 $D_0=2\sin(\gamma-\delta)$。对固定正交坐标用最大绝对值计量误差时，令 $\beta\in[0,\pi/4]$ 为 $u$ 与最近坐标轴的夹角，$t_0=\pi/2-\gamma$。精确盒距离为

$$
D_\infty=
\begin{cases}
D_0\cos\beta,&\beta\le t_0,\\
2\sin\gamma\cos(\beta+\delta),&\beta>t_0,\ \beta+\delta\le\pi/4,\\
\dfrac{D_0\sin\gamma}{\cos(\beta-t_0)+\sin(\beta-t_0)},&\beta>t_0,\ \beta+\delta>\pi/4 .
\end{cases}
$$

这个式子在前两支由坐标方向的对偶支持线给出，第三支由球冠中心方向的对偶支持线给出。若逐项闭误差上界为 $\epsilon$，$\epsilon<D_\infty/2$ 才能保证区分。对任一 $\gamma\le\pi/4$ 的点对，第一支适用于任意平面正交坐标架。 [两坐标的欧氏间距和三支盒距](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294673170)

若所有合格点对均满足该半角上界，可把弦方位 $\alpha_i$ 折到周长 $\pi/2$ 的方向圆上。对给定的目标盒距离，按各对的完整间距在这条圆上取允许轴的闭弧。共同探测架能够达到目标，当且仅当这些闭弧有公共点。若完整间距均为 $D$，最大相邻空档为 $G$，则最优盒距为 $D\cos((\pi/2-G)/2)$。 [探测架覆盖](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294721255)

### 异半径与三坐标盒误差 {#ou-fiber-cap-asymmetric-and-full-box}

设两个球冠的半径为 $\delta_1,\delta_2$，名义中心夹角为 $a>\delta_1+\delta_2$。平面投影保留完整欧氏间距的充要条件是 $a+|\delta_1-\delta_2|\le\pi$。超过此界时，二维与三维间距之比是 $\sin((a+|\delta_1-\delta_2|)/2)$。半径较大的球冠的最近平面点可以落在投影弦段内部。对平面坐标盒距，支持函数只须比较两个坐标轴和两个名义方向上的归一化支持差，取四者的最大值。 [异半径欧氏间距](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294779301) · [异半径的两坐标盒距](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294820110)

若 $0<a<\pi$，正的平面盒距 $D$ 何时也等于完整三坐标盒距？取达到 $D$ 的平面对偶方向 $v$，使 $\|v\|_1=1$。任一平面最近对 $p,q$ 同时达到两个支持值，因为有向支持差给出 $D\le v\cdot(q-p)\le\|q-p\|_\infty=D$。两个支持面各为圆点或弦，且弦要求 $v$ 与相应名义中心平行，因此至多有一条弦。若两者均为圆点，它们本身就在球面上。若一边是弦 $F$、另一边是圆点 $q$，平面最近对中来自弦的点落在线段 $F\cap\{p:\|p-q\|_\infty\le D\}$。这样的 $p$ 提升回球面时，法向差的绝对值是 $\sqrt{1-\|p\|_2^2}$。因此两个盒距相等恰当且仅当该线段至少一个端点满足 $\|p\|_2^2\ge1-D^2$，因为范数平方在该线段的最大值可在端点取得。 [平面与完整盒距的等值判据](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294996851)

在同半径情形，若 $\pi/2-\gamma<\beta<\pi/4$，令 $\nu=\gamma-\delta$、$A=\cos\beta\cot\gamma$、$B=\sin\beta$。当 $\nu$ 趋零时，完整三个坐标的最小盒距离为

$$
2\nu\cos\beta-\frac{(B^2-A^2)\cos^2\beta}{A}\nu^2+O(\nu^3).
$$

第三坐标的误差限制使两个最近报告的法向差与盒距同阶。故即使欧氏间距在平面中精确保留，两个平面坐标的盒距离也可能已有严格更小的一次系数。 [三坐标一次比较](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294820656) · [二次修正](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294853333)

对任意两个球冠，检验三维盒距是否至多给定 $b$ 时，可取盒 $[-b,b]^3$ 内的报告差 $d$。单位球面上的两个报告有中点 $m$，必须满足 $m\cdot d=0$ 和 $\|m\|^2=1-\|d\|^2/4$。当 $0<\|d\|<2$，两个球冠条件在此中点圆上给出两条允许弧。闭弧相交即能由 $m\mp d/2$ 恢复候选报告。零位移和对径位移可直接代入中点条件。这个判据也可在实代数输入下精确求验。 [完整盒距的中点判据](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294937882)

## 同一球面报告怎样选坐标标架和探针？ {#ou-fiber-antipodal-optimal-observation}

### 对径报告的最优三坐标标架 {#ou-fiber-antipodal-optimal-frame}

取对径方向 $n,-n$ 的两个球冠，半径为 $\alpha-t,\pi-\alpha-t$。写 $s=\sin\alpha$。使用等误差单位，且 $\sin t\le1/\sqrt3$ 时，固定标架的盒距除以 $2\sin t$ 等于 $s/h_*(n,s)$，其中 $h_*$ 是立方盒上满足 $0\le n\cdot w\le s\|w\|_2$ 的最大高度。 [固定标架的精确距离](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295924532)

固定 $0\le h\le1$，各标架的盒切片都有顶点。若 $M_n(h)$ 是切片上的最大平方长度，则 $R_n(h)=\sqrt{M_n(h)-2}$ 是顶点未饱和坐标的最大绝对值。取所有标架的最小值，得到

$$
R_{\min}(h)=\min\{h,\ |\sqrt2h-1|,\ R_{\rm body}(h)\},
\qquad
R_{\rm body}(h)=
\begin{cases}
\sqrt3h,&h\le1/\sqrt3,\\
2-\sqrt3h,&h\ge1/\sqrt3.
\end{cases}
$$

三个候选分别由坐标轴、面对角、体对角实现。检验全局下界时，把 $n$ 的坐标符号和次序固定为 $a\ge b\ge c\ge0$。若切片经过盒角，$R_n(h)=1$。其余情况按高于切片的盒角数分类。若有一个，平行于第三坐标的交边给出 $R_n(h)\ge2-\sqrt3h$。若有两个，穿过切片的横向盒边给出 $(1-R_n(h))/\sqrt2\le h\le(1+R_n(h))/\sqrt2$。若有三个或四个，平行于第一坐标的交边给出 $R_n(h)\ge h$。 [交边不等式与退化切片](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296531560)

令 $F(h)=h/\sqrt{2+R_{\min}(h)^2}$。三个候选标架的高度与最长长度之比均严格增加，所以 $F$ 也严格增加。取 $h_s$ 为 $F(h_s)=s$ 的解，若 $s>F(1)$ 则取 $h_s=1$。每个标架都在高度 $h_s$ 取得一个锥内盒点，选对称标架则其最大高度恰为 $h_s$。因此最佳盒距为 $2s\sin t/h_s$。随 $s$ 增加，依次可选坐标轴、面对角、体对角、坐标轴。切换值为 $F(\sqrt2-1)$、$F(3/(\sqrt3+\sqrt2))$ 和 $F(1)$。在切换值处两侧的标架均取等。面对角的全角域公式另由允许弦长的两端比较得到。 [面对角全角域](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296481758)

### 同钟太极路径的最优探针倾角 {#ou-fiber-taiji-optimal-probe-tilt}

`MODEL` 《量子几何》§38.18 中，内 S 弧与外半圆等长，同速时钟量相同。由[临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，凯莱因子的模为一。取该节的霍普夫联络，两个终点旋子相差右乘 $-i$。按序右乘 $\bar g_1,\bar g_2$ 即实现，因为 $g_2g_1=i$。读出 $i$ 方向时两端同报，读出 $j$ 方向时两端对径。令 $n=H_j(q)$、$l=H_i(q)$。同一探针从 $j$ 朝 $i$ 转过 $\lambda\nu/2$，得到两个名义方向 $\pm n\cos(\lambda\nu/2)+l\sin(\lambda\nu/2)$。保持两个制备半径 $\alpha-\nu/2,\pi-\alpha-\nu/2$ 不变，其中 $0\le\lambda<1$。 [两路径与两门实现](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7264712398)

在 $C=\{p_0\in S^2:n\cdot p_0=\cos\alpha\}$ 中取极限接触点，令 $H(p_0)=\max\{n\cdot w:p_0\cdot w=0,\|w\|_\infty\le1\}$。完整盒距的一次系数为

$$
\lim_{\nu\downarrow0}\frac{D_3(\nu,\lambda)}{\nu}
=\min_{p_0\in C}\frac{s-\lambda l\cdot p_0}{H(p_0)}.
$$

两球冠约束给出沿 $n$ 的这个首阶间隙，单位球约束要求相近报告的差为切向。沿最优切向按相反方向移动两份报告，位移尺度为 $\nu$。归一化并让角约束的余量趋零，便可达到此系数。若只取含 $n,l$ 的两个平面坐标，首阶系数是 $(1-\lambda)s/\|n\|_1$。在投影接触弦的内点沿 $n$ 的坐标符号移两份报告，再取内点趋向弦端，即可达成。 [固定角预算的上下界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296639991)

一个可解的标架取 $n=(a,b,0)$、$l=(b,-a,0)$，$a>b>0$ 且 $a^2+b^2=1$。若 $\tan\alpha\le\min(b/a,(a-b)/\sqrt{1+(a+b)^2})$ 且 $0<\alpha<\pi/2$，完整系数的唯一最优值在 $\lambda_*=sb/(a\cos\alpha)$ 达到。写接触点为 $p_0=n\cos\alpha+s(xl+y e_3)$，则 $x^2+y^2=1$。消去切向盒向量的第一坐标，另外两个坐标可取完整的单位盒。令 $A=a\cos\alpha,B=sb,u=|x|$，对 $x$ 的符号取小值，得分子 $A-|B-A\lambda|u-B\lambda u^2$，分母为 $u+a\sqrt{1-u^2}$。最优 $u>0$。该分子逐点严格增加至 $\lambda=B/A$，随后严格减小，因此完整系数亦然。

例如 $a=4/5,b=3/5,s=4/(5\sqrt{177})$ 时，$\lambda_*=3/\sqrt{4409}\approx0.04518$。从零开始增加倾角时，完整三坐标的系数上升，两个平面坐标的系数下降。两种报告都使用同一角预算。 [唯一最优值与算例](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296701999)

只许共同原生门字时，读出的探针是 $\bar B jB$，其中 $B$ 为右 Hurwitz 因子。它只取带符号坐标轴，而左因子的伴随保持等误差盒。由此探针给出同报或对径。若另有原生标定使 $q$ 本身为 Hurwitz 单位，最佳原生标架为轴向。以 $s=1/2$ 为例，其系数是 $\sqrt6/4$。可另选几何标架时，面对角的全局最优系数是 $1/\sqrt2$。中间倾角需独立的探针标定。 [共同原生门字的换轴范围](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296867001)
