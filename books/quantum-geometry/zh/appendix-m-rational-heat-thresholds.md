# 有理热阈值与逃向无穷的碰撞 {#sec-appm-rational-heat-thresholds}

[正文的热流讨论](ch34-s31-arc-calculus-riemann-and-hermite-biehler.md#rem-ch34-heat-flow-strip)把两个问题分开：零点何时全部落在实轴上，以及到达临界时刻的零点是否单重。两个余弦已经足以说明，有理周期模型的临界碰撞不能直接传给无理频率极限。这里给出完整的手工分类；它既不是算术热族 $H_t$ 的替代物，也不解决真实黎曼零点的单重性。

## 两个频率，一张阈值表

::: {.remark #rem-appm-rational-heat-thresholds title="有理与无理频率的完整热阈值比较（手工推导）"}
**手工推导，未在本书形式化。** 对 $0<\alpha<1$，令

$$
F_\alpha(t,z)=e^t\cos z+e^{\alpha^2t}\cos(\alpha z),\qquad
d=1-\alpha^2,\qquad c=e^{-dt}.
$$

这是满足 $\partial_tF_\alpha=-\partial_z^2F_\alpha$ 的实整函数族。其零点全部为实数，当且仅当 $t\ge\Lambda_\alpha$。表中有理数 $\alpha=p/q$ 均已约分，$0<p<q$；重零点数按 $z$ 的一个周期 $2\pi q$ 计算，其余零点均单重。

| 频率 | 阈值 $\Lambda_\alpha$ | 临界时刻的重零点 |
| :--- | :--- | :--- |
| $p,q$ 奇偶相反 | $0$ | 一个二重零点，$z=q\pi\pmod{2\pi q}$ |
| $p,q$ 均奇，$q-p=2$ | $-\log(q/p)/d$ | 两个三重零点，$z=q\pi/2\pmod{\pi q}$ |
| $p,q$ 均奇，$q-p\ge4$ | $-\log c_*/d$ | 四个二重零点 |
| $\alpha$ 无理 | $0$ | 无；所有临界零点均单重 |

第三行的参数由唯一的 $a_*\in(0,\pi/2)$ 确定：

$$
\begin{aligned}
f_\alpha(a_*)&=\frac\pi q,&
f_\alpha(a)&=a-\alpha\arctan(\alpha\tan a),\\
c_*&=(1-d\sin^2a_*)^{-1/2},&1&<c_*<q/p.
\end{aligned}
$$

当约分后的奇／奇比值 $p/q$ 位于任意固定紧集 $K\subset(0,1)$ 且 $q\to\infty$ 时，正的后退余量 $\tau_*=-\Lambda_{p/q}$ 有一致展开

$$
\tau_*=
\frac{\pi^2}{2d^2q^2}
+\frac{(1+\alpha^2)\pi^4}{12d^4q^4}
+O_K(q^{-6}).
$$

若这些比值趋向无理数 $\alpha_0\in(0,1)$，则 $\Lambda_{p/q}\to0$，而每一个临界重零点都逃出每个固定有界区域。极限的临界零点却全部单重。以下证明只使用这个两频率模型；算术热族 $H_t$ 的单重性和逃逸速率需要各自的算术论证。
:::

## 有限周期为何强迫一次碰撞

先除去非零因子 $e^t$。对任意 $0<\alpha<1$ 和 $0<c\le1$，$\cos z+c\cos(\alpha z)$ 没有非实零点。否则写 $z=x+iy$，$y\ne0$，分别比较实部、虚部，再平方相加，得到

$$
1=\cos^2x\left(\frac{\cosh y}{c\cosh(\alpha y)}\right)^2
+\sin^2x\left(\frac{\sinh y}{c\sinh(\alpha y)}\right)^2>1.
$$

两个比值的绝对值均大于一。若 $c<1$，零点与导数同时为零还会给出 $1=c^2[\cos^2(\alpha x)+\alpha^2\sin^2(\alpha x)]<1$，故所有零点单重。

现在令 $\alpha=p/q$，$w=z/q$，则

$$
\begin{aligned}
G_c(w)&=\cos(qw)+c\cos(pw),\\
2v^qG_c(w)&=R_c(v)
=v^{2q}+cv^{q+p}+cv^{q-p}+1,\qquad v=e^{iw}.
\end{aligned}
$$

多项式 $R_c$ 的常数项为一，因而没有零根；每个非零复数都可写成 $e^{iw}$。所以 $G_c$ 的所有零点为实数，等价于 $R_c$ 的全部 $2q$ 个根（计重数）位于单位圆。指数映射局部导数非零，也保留零点重数。在 $c$ 的紧区间上，$R_c$ 及其倒数多项式的根界排除了根从零或无穷处出入。实系数与倒数对称把根 $v$ 映到 $1/\bar v$；单位圆上的单根在小的实参数扰动下仍留在圆上，因为其隔离邻域中只有一个根。离开单位圆必须经过实轴上的重零点。

在 $c=1$，有

$$
G_1(w)=2\cos\frac{(q+p)w}{2}\cos\frac{(q-p)w}{2}.
$$

若 $p,q$ 奇偶相反，则 $q+p,q-p$ 是互素奇数；两个因子的公共零点恰为 $w=\pi\pmod{2\pi}$，且恰为二重。对每个 $c>1$，$w=\pi+iy$ 的零点方程化为 $\cosh(qy)/\cosh(py)=c$。这个比值在 $y>0$ 上从一严格增加到无穷，因为其对数导数 $q\tanh(qy)-p\tanh(py)>0$。故总有非实零点，第一行得证。

若 $p,q$ 都奇，$c=1$ 没有重零点：零点与导数方程强迫 $\sin(pw)=\sin(qw)=0$，而互素性给出 $w\in\pi\mathbb Z$，此时两个余弦同号。有限多项式的单根稳定性于是给出一个严格正的后退余量。

## 相位方程、重数与禁止重新进入

对奇／奇情形，先考虑 $\cos(pw)\ne0$ 的实重零点。唯一写成

$$
a=pw-k\pi\in(-\pi/2,\pi/2),\qquad
b=qw-l\pi\in(-\pi/2,\pi/2).
$$

零点方程强迫 $k,l$ 奇偶相反；零点与导数方程一起给出

$$
\begin{aligned}
\cos b&=c\cos a,&\sin b&=c\alpha\sin a,\\
b&=\arctan(\alpha\tan a),&
f_\alpha(a)&=\frac{(pl-qk)\pi}{q},\\
c&=(1-d\sin^2a)^{-1/2},&
f_\alpha'(a)&=\frac{d}{1+\alpha^2\tan^2a}>0.
\end{aligned}
$$

整数 $pl-qk$ 为奇数。$f_\alpha$ 为奇函数，其在 $a\uparrow\pi/2$ 时的极限是 $(1-\alpha)\pi/2$；$c$ 随 $|a|$ 严格增加。因此首次可能的常规碰撞对应 $|pl-qk|=1$，它在开区间内有解恰当 $q-p>2$。这也确实可达：选取满足 $pl-qk=1$ 的贝祖整数，置 $a=a_*$、$b=\arctan(\alpha\tan a_*)$ 和 $w=(k\pi+a_*)/p$。相位方程给出 $qw=l\pi+b$，整数的奇偶性保证原零点与导数方程成立。

这些贝祖解相差 $(k,l)\mapsto(k+p,l+q)$，对应 $w\mapsto w+\pi$；负号给出反射点。因此每周期恰有四个首次常规碰撞点。它们不会重合：反射点若模 $\pi$ 重合，就会有 $w\in(\pi/2)\mathbb Z$，那里两个余弦或同号非零，或同时为零，都不属于此常规情形。在每个常规碰撞处，

$$
\partial_w^2G_c=c(q^2-p^2)\cos(pw)\ne0,
$$

故重数恰为二。

剩余情形是两个余弦同时为零。互素性给出 $w=\pi/2\pmod\pi$；导数在正参数处消失恰当 $q-p\equiv2\pmod4$，此时 $c=q/p$。除去一个非零实符号，局部函数为 $\sin(qh)-c\sin(ph)$。在 $c=q/p$，其线性项为零，三次项为 $-q(q^2-p^2)h^3/6$，故零点恰为三重。$q-p=2$ 时没有更早的常规碰撞，因而它是首次碰撞，每周期有两个；$q-p\ge4$ 时，这类碰撞或不存在，或晚于 $c_*$。

还须排除较晚重新全部实根的可能。在常规碰撞处，局部解出的参数曲线满足

$$
c(w)=-\frac{\cos(qw)}{\cos(pw)},\qquad
c'(w_0)=0,\qquad c''(w_0)=-c_0(q^2-p^2)<0.
$$

所以随 $c$ 增加，两个实根合并后成为一对非实根。在三重碰撞处，固定根 $h=0$ 保留，而

$$
\frac{\sin(qh)}{\sin(ph)}
=\frac qp\left(1-\frac{q^2-p^2}{6}h^2+O(h^4)\right)
$$

也使另外两个实根消失。这里列出了所有可能的实碰撞。令 $T_n$ 为第一类切比雪夫多项式，则 $G_c(w)=P_c(\cos w)$，$P_c=T_q+cT_p$。在奇／奇情形，$P_c(\pm1)\ne0$；其判别式是 $c$ 的多项式，且在 $c=1$ 非零，所以只有有限多个碰撞参数。每次跨过这些参数时，每周期的实根数只能减少；计入重数后，碰撞时的根数等于此前一侧。因而首次损失以后，不会出现全部实根的区间或孤立参数。根连续性也保证首次碰撞时仍全部实根。这证明了表中的精确半直线，而不预设半直线性质。

三个可手算的端点为

$$
\begin{aligned}
T_3(x)+3T_1(x)&=4x^3,\\
T_5(x)+\tfrac54T_1(x)&=16x(x^2-\tfrac58)^2,\\
T_5(x)+\tfrac53T_3(x)&=\tfrac83x^3(6x^2-5).
\end{aligned}
$$

它们分别给出 $\alpha=1/3,1/5,3/5$ 的阈值 $-(9/8)\log3$、$-(25/24)\log(5/4)$、$-(25/16)\log(5/3)$，以及三重、二重、三重的临界碰撞。

## 碰撞位置由模逆决定

阈值告诉我们碰撞发生在什么时刻，却没有给出碰撞离原点多远。继续取互素的正奇数 $p<q$。在正则情形令 $b_*=\arctan(\alpha\tan a_*)$；当 $q-p=2$ 时令 $b_*=\pi/2$。取 $p$ 模 $q$ 的逆元 $\ell\in\{1,\ldots,q-1\}$，并定义

$$
(r,\sigma)=
\begin{cases}
(\ell,1),&\ell<q/2,\\
(q-\ell,-1),&\ell>q/2.
\end{cases}
\qquad
Z_{p,q}=\pi r+\sigma b_*.
$$

这里 $Z_{p,q}$ 恰是全部临界重零点到原点的最短距离。这个手工公式把两种尺度分开了：阈值裕度由分母控制，碰撞位置还取决于中心化的模逆 $r$。

为证明公式，置 $k=(p\ell-1)/q$。相位方程给出 $z_+=\pi\ell+b_*$ 与 $\alpha z_+=\pi k+a_*$，而 $k,\ell$ 奇偶相反，所以函数与导数均在 $z_+$ 消失。前面的完整相位分类说明，正则临界重零点恰为

$$
\{\pi\ell+b_*+m\pi q,\ -\pi\ell-b_*+m\pi q:m\in\mathbb Z\}.
$$

由于 $0<b_*<\pi/2$，最短距离为 $\min(\pi\ell+b_*,\pi(q-\ell)-b_*)$。当 $\ell<q/2$ 时，两项之差由 $\pi(q-2\ell)>2b_*$ 确定；另一侧相反，正好得到上式的符号。当 $q-p=2$ 时，$\ell=(q-1)/2$，公式给出 $Z_{p,q}=\pi q/2$。此时两组点模 $\pi q$ 重合，是前面已分类的三重零点，不能重复计为两个双重零点。所有情形都满足 $Z_{p,q}\le\pi q/2$，并有整数 $s$ 满足

$$
pr-qs=\sigma,\qquad
1\le r<q/2,\qquad
r-s\text{ 为奇数},\qquad
\alpha r-s=\sigma/q.
$$

其中 $s$ 允许为零。原频率是奇／奇分数，但定位碰撞的整数关系给出了一个异奇偶有理影子。

## 分母尺度与无理极限

令 $s=\pi/q$。对 $\alpha\in K\subset(0,1)$，泰勒展开及一致的局部反函数给出

$$
\begin{aligned}
f_\alpha(a)&=da-\frac{\alpha^2d}{3}a^3+O_K(a^5),\\
a_*&=\frac{s}{d}+\frac{\alpha^2s^3}{3d^3}+O_K(s^5),\\
\log c(a)&=\frac d2a^2+\frac{d(1-3\alpha^2)}{12}a^4+O_K(a^6).
\end{aligned}
$$

一致性来自 $d$ 在 $K$ 上有正下界，故可在共同小邻域使用解析反函数定理。将第二式代入第三式，再除以 $d$，得到上面的两项展开。另有适用于每个奇／奇分数的精确下界。由 $(\log c)'=f_\alpha'\tan a$、$f_\alpha'\le d$ 及 $\tan a\ge a$，换元 $u=f_\alpha(a)$ 得到

$$
\log c_*\ge\int_0^{\pi/q}\frac{u}{d}\,du
=\frac{\pi^2}{2dq^2},\qquad
\tau_*\ge\frac{\pi^2}{2d^2q^2}.
$$

$q-p=2$ 时取 $a\uparrow\pi/2$ 的极限即可。

无理频率的精确阈值也可直接证明。对每个 $c>1$，取正数 $y$ 使 $\cosh y/\cosh(\alpha y)=c$。由于 $\alpha$ 无理，可选整数 $n_j$ 使 $2\pi\alpha n_j\to\pi\pmod{2\pi}$；例如圆周上无理旋转的稠密性由抽屉原理得到任意小的非零步长，再用其倍数覆盖圆周。于是

$$
\cos(z+2\pi n_j)+c\cos(\alpha(z+2\pi n_j))
\longrightarrow\cos z-c\cos(\alpha z)
$$

在紧集上一致收敛。极限在 $z=iy$ 有单零点，因为 $\sinh y-c\alpha\sinh(\alpha y)>0$，这等价于上述双曲余弦比值严格增加。在不交实轴的小圆周上应用儒歇定理，就得到原函数的非实零点。结合 $c\le1$ 的证明，阈值恰为零。此时

$$
F_\alpha(0,z)
=2\cos\frac{(1+\alpha)z}{2}\cos\frac{(1-\alpha)z}{2}
$$

的全部零点为实数；若两个因子有公共零点，则 $z=\pi(k+l+1)$、$\alpha z=\pi(k-l)$，迫使 $\alpha$ 有理，矛盾。因此所有临界零点均单重。

最后，令约分后的奇／奇分数 $p_n/q_n\to\alpha_0$ 无理；这样的逼近可用奇分母上的最近奇分子构造，约分只除去奇因子。必有 $q_n\to\infty$，一致展开给出 $\Lambda_n\to0$。模逆公式直接说明碰撞如何逃逸：若某子列的 $r_n$ 有界，$\alpha_nr_n-s_n=\sigma_n/q_n$ 也使整数 $s_n$ 有界。再取子列使 $r,s,\sigma$ 固定，极限给出 $\alpha_0r=s$，矛盾。因此 $r_n\to\infty$，且 $Z_n\ge\pi r_n-\pi/2\to\infty$。对每个 $R>0$，充分后面的模型的所有临界重零点都满足 $|z|>R$。局部一致收敛只控制有界区域；有限周期中的碰撞见证可以离开这些区域，单重极限与有限模型的重端点因此完全相容。

进一步，前面的相位展开给出 $b_*=\alpha\pi/(dq)+O_K(q^{-3})$。将它与阈值展开、$r/q<1/2$ 合并，得到一致公式

$$
Z_{p,q}\sqrt{\tau_*}
=\frac{\pi^2}{\sqrt2\,d}\frac rq+O_K(q^{-2}).
$$

平方根的相对误差为 $O_K(q^{-2})$，乘以有界的 $r/q$ 后仍同阶；相位修正 $b_*\sqrt{\tau_*}$ 也同阶。因此单知道 $\tau_*\asymp q^{-2}$，还不能确定碰撞高度的增长率。

## 连分数揭示两种不同的逃逸尺度

设 $P_n/Q_n$ 是固定无理数 $\alpha_0\in(0,1)$ 的普通连分数渐近分数。取 $P_{-1}=1,P_0=0,Q_{-1}=0,Q_0=1$，两组整数均满足 $X_n=a_nX_{n-1}+X_{n-2}$。在充分大的奇／奇指标上，行列式恒等式给出

$$
\begin{aligned}
P_nQ_{n-1}-P_{n-1}Q_n&=(-1)^{n-1},\\
r_n&=\min(Q_{n-1},Q_n-Q_{n-1}),\\
Z_n&=\pi\min(Q_{n-1},Q_n-Q_{n-1})+O_{\alpha_0}(Q_n^{-1}).
\end{aligned}
$$

两个候选余数之和是奇数 $Q_n$，所以不会并列。若 $a_n\ge2$，则 $r_n=Q_{n-1}$；若 $a_n=1$ 且 $n\ge3$，则 $r_n=Q_{n-2}$。因此一个很大的 $a_n$ 能使归一化高度趋零，却不是必要条件：$a_n=1$ 而前一部分商很大也能做到。

**逼近质量受控时的下界。** 若固定 $\alpha_0$ 满足 $|\alpha_0r-s|\ge c/r$，其中 $c>0$，且对所有整数 $r\ge1,s$ 成立，令 $\epsilon=|p/q-\alpha_0|$。整数关系给出 $c\le\epsilon r^2+r/q$。额外假定 $\epsilon q^2\le M$，其中固定 $M>0$，则对 $x=r/q\ge0$ 解二次不等式，得到

$$
r\ge Lq,\qquad
L=\frac{2c}{1+\sqrt{1+4Mc}}>0,\qquad
\pi Lq-\pi/2\le Z_{p,q}\le\pi q/2.
$$

沿趋于 $\alpha_0$ 的这类无限逼近列，$Z_{p,q}$ 因而与 $\tau_*^{-1/2}$ 同阶。逼近质量界是独立前提；不能只由坏逼近性推得任意选取分数的质量。渐近分数满足 $M=1$，但这里不假定奇／奇渐近分数一定有无限多个。

## 频率精度决定完整的碰撞指数谱

上面的平方根尺度对应二次逼近精度。若精度降低，碰撞究竟能慢多少？关键是始终固定同一个无理极限，而允许选择不同的有理逼近列。

::: {.remark #rem-appm-rational-collision-spectrum title="固定无理极限下的精度与碰撞指数谱（手工推导）"}
**手工推导，未在本书形式化。** 固定无理数 $\alpha_0\in(0,1)$。对任意趋于它的约分奇／奇分数列 $p_n/q_n$，记最近临界碰撞高度为 $Z_n$、正的向后阈值裕度为 $\tau_n$，并定义

$$
E_n=\frac{\log Z_n}{\log(1/\tau_n)}.
$$

只取 $Z_n>1$、$0<\tau_n<1$ 的最终尾列。所有可达到的 $(\liminf E_n,\limsup E_n)$ 恰为

$$
\mathcal S_0=\{(L,U):0\le L\le U\le\tfrac12\}.
$$

若 $\alpha_0$ 还满足前述坏逼近下界，固定 $0<\kappa\le2$，并只考虑存在一个有限常数 $C>0$ 使 $|p_n/q_n-\alpha_0|\le Cq_n^{-\kappa}$ 最终成立的序列，则可达到的对子恰为

$$
\mathcal S_\kappa=\{(L,U):\kappa/4\le L\le U\le\tfrac12\}.
$$

当 $0<\kappa<2$ 时，每一对甚至可对任意预先指定的 $C>0$ 实现；当 $\kappa=2$ 时，只断言存在某个有限 $C$，并不保证任意指定常数。坏逼近极限不容许 $\kappa>2$ 的这类无限逼近列。
:::

**从碰撞位置到指数。** 已证 $r_n\to\infty$，且最终频率落在某个固定紧区间 $K\subset(0,1)$ 内。模逆公式与一致阈值展开给出

$$
\begin{aligned}
\log Z_n&=\log r_n+O_K(1),\\
\log(1/\tau_n)&=2\log q_n+O_K(1),\\
E_n&=\frac{\log r_n}{2\log q_n}+o(1).
\end{aligned}
$$

最后一步使用 $0\le\log r_n\le\log q_n$。这立即把任意序列的上下极限限制在 $[0,1/2]$。

若再有坏逼近下界及误差 $\epsilon\le Cq^{-\kappa}$，由 $c\le\epsilon r^2+r/q$ 分两种情形：$r/q\ge c/2$ 时直接下界 $r$；否则第一项至少为 $c/2$。于是

$$
r\ge A q^{\kappa/2},\qquad
A=\min\left(\frac c2,\sqrt{\frac{c}{2C}}\right)>0.
$$

这里用到 $\kappa\le2$。取对数即得 $\liminf E_n\ge\kappa/4$。若 $\kappa>2$，直接把坏逼近下界用于 $p/q$，得到 $c/q^2\le\epsilon\le C/q^\kappa$，与 $q\to\infty$ 矛盾。

**指定碰撞模逆的奇／奇提升。** 取互素的异奇偶整数 $0<s<r$，固定 $\sigma\in\{-1,1\}$。Bezout 恒等式的全部解为

$$
pr-qs=\sigma,\qquad
(p,q)=(p_0+ks,q_0+kr),\quad k\in\mathbb Z.
$$

模二时，$(s,r)$ 是 $(0,1)$ 或 $(1,0)$。行列式为奇数，故 $(p_0,q_0)$ 既不是零向量，也不是 $(s,r)$；剩余两个非零向量恰有一个是 $(1,1)$，加上 $(s,r)$ 就交换它们。因此恰有一类 $k\pmod2$ 使 $p,q$ 同为奇数，其分母构成步长 $2r$ 的算术级数。对任意实数 $T>2r$，可取其中一个解满足

$$
T\le q<T+2r,\qquad
\frac pq=\frac sr+\frac{\sigma}{rq}.
$$

任何公因子都整除 $\sigma$，所以 $p,q$ 已互素；由 $s\ge1$、$r-s\ge1$ 及 $q>2r$ 得 $0<p<q$。同一个 $r<q/2$ 因而正是这个分数的中心化模逆，没有约分导致的尺度改变。

**在同一个极限处实现每个指数。** 普通连分数的行列式恒等式保证相邻渐近分数不可能最终全为奇／奇，否则行列式模二为零。因此可选分母趋于无穷的异奇偶渐近分数 $s_n/r_n$，最终满足 $0<s_n<r_n$ 及 $|\alpha_0-s_n/r_n|<r_n^{-2}$。这个标准误差界也可直接从完全商 $x>1$ 算出：第 $j$ 个渐近分数的误差绝对值为 $1/[Q_j(Q_jx+Q_{j-1})]$。把上述提升用于这些影子，得到

$$
\epsilon_n=|p_n/q_n-\alpha_0|
\le r_n^{-2}+\frac1{r_nq_n}.
$$

给定 $0<\gamma\le1/2$，令 $a=1/(2\gamma)\ge1$，并取 $T=3r^a$。于是

$$
\begin{aligned}
3r^a&\le q<3r^a+2r\le5r^a,\\
\epsilon&\le\frac4{3r^2},\\
E_n&\longrightarrow\frac1{2a}=\gamma.
\end{aligned}
$$

若目标指数为零，改取 $a_n\to\infty$；此时 $\log q_n=a_n\log r_n+O(1)$，仍有 $E_n\to0$。所有分数始终趋于最初固定的 $\alpha_0$。在有精度约束时，$\gamma\ge\kappa/4$ 等价于 $a\le2/\kappa$，从而有一个共同的有限常数

$$
\epsilon q^\kappa
\le\frac43\,5^\kappa r^{a\kappa-2}
\le\frac{100}{3}.
$$

对目标对子 $L\le U$，在偶数与奇数指标分别采用目标指数 $L,U$ 的构造；零端点用趋于无穷的 $a_n$。两个子列各有指定极限，故全列的上下极限正是 $L,U$；有精度约束时上式提供同一个 $C$。若要求 $q_n$ 严格增加，每次选下一个影子满足 $r_{n+1}>q_n$ 即可，因为可用的影子分母无界。这证明了两组完整的可达范围。

为证明 $0<\kappa<2$ 时任意指定 $C$ 的加强版，选 $\lambda>0$ 使 $\lambda^\kappa<C$，将目标改为 $T=\max(3r,\lambda r^a)$。当 $a=1$ 时，$q$ 与 $r$ 同阶，故 $\epsilon q^\kappa\to0$。当 $a>1$ 时，$q/r^a\to\lambda$；误差第一项乘以 $q^\kappa$ 后，在 $a\kappa<2$ 时趋零，在 $a\kappa=2$ 时趋于 $\lambda^\kappa<C$。第二项是 $q^{\kappa-1}/r$：$\kappa\le1$ 时直接趋零；$1<\kappa<2$ 时，由 $a(\kappa-1)-1\le1-2/\kappa<0$ 仍趋零。两个交替子列最终均满足同一个指定常数。

**没有精度约束时，可比任意指定发散尺度更慢。** 固定同一个 $\alpha_0$，给定任意正的非减函数 $h(x)\to\infty$，还可选择提升使

$$
Z_n\longrightarrow\infty,\qquad
\frac{Z_n}{h(1/\tau_n)}\longrightarrow0.
$$

取 $\alpha_0$ 周围的固定紧区间 $K\subset(0,1)$。一致展开保证充分大的分母及落在 $K$ 内的频率满足 $1/\tau\ge c_Kq^2$、$Z\le B_Kr$，其中 $c_K,B_K>0$。对每个充分靠后的影子，沿无界提升级数把 $q_n$ 选得足够大，使频率仍在 $K$ 内且 $h(c_Kq_n^2)\ge nB_Kr_n$。单调性给出所需比值至多 $1/n$；影子误差仍使频率收敛，且 $r_n\to\infty$ 保证碰撞确实逃逸。这是依赖给定 $h$ 的存在性选择，不声称任意实数输入下的可计算算法。即使固定坏逼近极限，也不能只从阈值裕度推出统一的最终发散下界；明确的精度前提恰好恢复上述正的下指数。

## 真正渐近分数上的两种逃逸尺度

上述提升通常不再是 $\alpha_0$ 的渐近分数。下面两个例子保留这一额外的序列限制，分别展示稳定的平方根尺度与快部分商造成的慢逃逸。

例如 $\alpha_0=(\sqrt5-1)/2=[0;1,1,\ldots]$ 的奇／奇指标恰为 $n\equiv1\pmod3$。去掉 $n=1$，Fibonacci 递推给出 $Q_{n-2}/Q_n\to\alpha_0^2$：其分母显式式为 $Q_n=(\varphi^{n+1}-(-\varphi)^{-n-1})/\sqrt5$，其中 $\varphi=1/\alpha_0$，可由初值与递推直接核对。由于 $1-\alpha_0^2=\alpha_0$，上面的归一化公式给出正极限

$$
\lim_{n\equiv1\ (3)}Z_n\sqrt{\tau_n}
=\frac{\pi^2\alpha_0}{\sqrt2}.
$$

**一个固定可计算无理数的慢逃逸。** 反过来，取 $a_1=a_2=a_3=1$，此后递归定义

$$
a_n=
\begin{cases}
2Q_{n-1}^{\,n}+1,&n\equiv1\pmod3,\\
1,&\text{其他情形},
\end{cases}
\qquad n\ge4.
$$

所有部分商均为奇数。模二的渐近分数向量从 $(0,1),(1,1),(1,0)$ 周期循环，故恰在 $n\equiv1\pmod3$ 时为奇／奇。首个选中项为 $327/491$；去掉有限初项后，渐近分数均在 $(1/2,3/4)$ 内。无限正尾的连分数确定该区间内的一个无理数：相邻渐近分数夹出的嵌套区间长度趋零，而有理极限 $A/B$ 会使严格误差界 $|\alpha_0-P_n/Q_n|<1/(Q_nQ_{n+1})$ 与不同有理数的间距下界 $1/(BQ_n)$ 矛盾。无限正尾保证极限不等于任何有限渐近分数。递推是整数算法，计算这些区间直到长度小于任意给定正有理容差，就给出了这个实数的可计算名字；不声称算法高效。

在选定指标上 $r_n=Q_{n-1}$ 且 $Q_n>Q_{n-1}^{n+1}$。固定紧区间上的一致展开于是给出，对每个固定 $\eta>0$，

$$
\begin{aligned}
Z_n&\asymp Q_{n-1}\longrightarrow\infty,\\
Z_n\tau_n^\eta
&\le C_\eta Q_{n-1}Q_n^{-2\eta}
\le C_\eta Q_{n-1}^{1-2\eta(n+1)}\longrightarrow0.
\end{aligned}
$$

最后一步只需取充分大 $n$，使指数至多为 $-1$。对这同一个无理极限、任意 $\eta>0$ 和 $C>0$，沿所选子列最终成立的下界 $Z_n\ge C\tau_n^{-\eta}$ 都不可能存在。这些手工结论定位的是有理逼近模型的临界碰撞；它们没有把 $Z_n$ 等同于极限无理模型在时刻 $-\tau_n$ 的首个非实零点，也没有给出算术 $H_t$ 的逃逸率或零点单重性。
