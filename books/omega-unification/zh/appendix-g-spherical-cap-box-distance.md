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

`MODEL` 以经典 RH 为临界线输入，固定正零点纵坐标 $x$，取另一正零点纵坐标 $y$ 趋于无穷。按点对选尺度 $\lambda/2=\sqrt{xy}$，两名义霍普夫方向的夹角为 $\pi-4\arctan\sqrt{x/y}$。对固定 $\rho>0$，取 $\nu=4\arctan\sqrt{x/y}/\rho$，分别按前述两角预算制备候选，就能进入同一双参数极限。 [高度到霍普夫角的标定](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294142701)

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
