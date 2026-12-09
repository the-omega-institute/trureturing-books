# 有限射流与全局单重性的边界 {#sec-appm-finite-jets-and-simplicity}

[Nyman 重数取样](appendix-m-nyman-multiplicity-sampling.md)在给定重数上限时能用足够多的精确读数恢复权重。若不先限制整个谱，有限信息会遇到另一种边界：即使精确保留原点的任意预定有限阶 Taylor 数据和一个圆盘内的全部零点及重数，仍能在远处插入重零点。下面给出完整的手工推导，未另经 Lean 核验。它说明解析模型中哪些信息不足以推出全局单重性；实际算术函数还带有额外约束。

## 保留什么，改变什么 {#sec-appm-finite-jets-statement}

考虑实偶整函数

$$
F(z)=C\prod_{j\ge1}(1-u_jz^2)^{m_j},\qquad
C\in\mathbb R\setminus\{0\},\quad u_j>0,\quad
m_j\in\mathbb Z_{\ge1},\quad \sum_jm_ju_j<\infty,
$$

其中 $u_j$ 两两不同且有无穷多个。加权可和性保证乘积在紧集上一致收敛，零点恰为 $\pm u_j^{-1/2}$，重数为 $m_j$。它本身不保证整函数的阶为一。

固定 $R\ge0$、整数 $N\ge0$ 与 $M\ge2$。我们将构造同类函数 $F_n$，使 $F_n\to F$ 在紧集上一致成立，所有 $0\le k\le N$ 均有 $F_n^{(k)}(0)=F^{(k)}(0)$，且 $|z|\le R$ 中的零点及其重数完全相同。同时，$F_n$ 在 $\pm T_n$ 有恰为 $M$ 的重数，$T_n\to\infty$。所有零点仍为实数；若原函数全为单零点，则除插入的一对以外，新函数的零点也全为单零点。原函数若有有限正阶，新函数保留同一阶。

## 有限多项式如何精确补偿射流 {#sec-appm-finite-jets-compensator}

令 $q=\max\{1,\lceil N/2\rceil\}$。选取 $q$ 个零点在圆盘外的不同参数，重新记为 $u_1,\ldots,u_q$，并置

$$
P_0(w)=\prod_{i=1}^q(1-u_iw)=\sum_{j=0}^qa_jw^j,
\qquad H(z)=F(z)/P_0(z^2).
$$

这里的商表示消去这些因子后得到的整函数；每个因子只移除一份。$P_0$ 的根 $b_i=1/u_i$ 均为大于 $R^2$ 的不同正数。围绕各 $b_i$ 取互不相交的闭区间 $[\ell_i,r_i]\subset(R^2,\infty)$，使 $P_0(\ell_i)P_0(r_i)<0$，且区间内没有 $H$ 的平方零点，可能残留的 $b_i$ 除外。零点没有有限聚点，故能这样选取；若 $F$ 全为单零点，则这些区间中 $H$ 完全无零点。

对实参数 $\epsilon$ 定义有限多项式

$$
P_\epsilon(w)=\sum_{n=0}^qw^n
 \sum_{j=0}^na_j\binom{M+n-j-1}{n-j}\epsilon^{n-j}.
$$

它是形式幂级数 $P_0(w)(1-\epsilon w)^{-M}$ 截至 $q$ 次的部分。将 $M$ 份几何级数相乘，次数 $h$ 的系数为 $\binom{M+h-1}{h}$；因此乘回 $(1-\epsilon w)^M$ 后，所有不超过 $q$ 次的系数精确相消。存在多项式 $Q_\epsilon$，满足

$$
(1-\epsilon w)^MP_\epsilon(w)-P_0(w)
=w^{q+1}Q_\epsilon(w).
$$

置

$$
\begin{aligned}
F_\epsilon(z)&=H(z)P_\epsilon(z^2)(1-\epsilon z^2)^M,\\
F_\epsilon(z)-F(z)&=z^{2q+2}H(z)Q_\epsilon(z^2).
\end{aligned}
$$

最后一个等式是整函数恒等式，故两者原点处直到 $2q+1$ 阶的导数完全相同，涵盖所需的 $N$ 阶射流。这一步没有近似误差。

当 $\epsilon\to0$ 时，$P_\epsilon$ 的系数趋于 $P_0$ 的系数。对充分小的 $|\epsilon|$，各区间端点的非零符号保持不变。介值定理在每个区间中给出一根。因 $\deg P_\epsilon\le q$，这 $q$ 个不同实根已经耗尽次数，所以每根均单重，且没有其他复根。又因 $P_\epsilon(0)=1$，它可写为 $\prod_i(1-v_i(\epsilon)w)$，其中 $v_i(\epsilon)>0$。在任意更小的固定隔离区间中重复同一论证，还得 $v_i(\epsilon)\to u_i$。

取 $B$ 大于全部 $r_i$，再限 $0<\epsilon<1/B$，并避开可数集合 $\{u_j:j\ge1\}$。此时 $\epsilon^{-1}$ 超过全部替换根，$H(\pm\epsilon^{-1/2})\ne0$，$P_\epsilon(\epsilon^{-1})\ne0$。因 $1-\epsilon z^2$ 在这两点的零点单重，$F_\epsilon$ 在 $\pm\epsilon^{-1/2}$ 的重数恰为 $M$。可取这样的 $\epsilon_n\downarrow0$，令 $T_n=\epsilon_n^{-1/2}$。

新引入或移动的零点均在圆盘外；圆盘内因子的乘积非零，所以原零点及其重数原样保留。只有有限因子改变，故新的参数仍满足加权可和性。固定的 $H$、多项式系数收敛及 $(1-\epsilon z^2)^M\to1$ 给出整个复平面上的局部一致收敛，包括原锚点所在的紧集。若原函数全为单零点，替换根所在的区间中 $H$ 无零点，故没有额外碰撞。

有限因子的移除与乘入也保持有限正阶：在充分大的圆周上，固定多项式的模上下界都是其最高次幂的正常数倍，所以这些运算只给最大模的对数增加 $O(\log r)$。若按重数计数正零点，旧计数与新计数在每个高度的差的绝对值至多为 $q+M$；超过所有变化位置后，差恰为 $M$。于是主项趋于无穷的渐近等价和误差尺度趋于无穷的计数渐近类别均保留，但不保证原有的尖锐数值误差常数不变。

## 两种严格正性都容许重零点 {#sec-appm-finite-jets-positivity}

对上半平面的 $z$ 定义 $h_F(z)=-F'(z)/F(z)$。必须按正负零点配对求和：

$$
\begin{aligned}
h_F(z)&=\sum_j\frac{2m_ju_jz}{1-u_jz^2},\\
K_F(z,w)&=\frac{h_F(z)-\overline{h_F(w)}}{z-\overline w}
=\sum_jm_j\sum_{\sigma\in\{-1,1\}}
 \frac1{(\sigma u_j^{-1/2}-z)(\sigma u_j^{-1/2}-\overline w)}.
\end{aligned}
$$

配对对数导数在避开实零点的紧集上一致收敛；核级数绝对收敛，因为尾项被常数倍的 $m_ju_j$ 控制。对不同的上半平面节点 $z_1,\ldots,z_d$，二次型为

$$
\sum_{i,k}c_i\overline{c_k}K_F(z_i,z_k)
=\sum_jm_j\sum_{\sigma\in\{-1,1\}}
 \left|\sum_i\frac{c_i}{\sigma u_j^{-1/2}-z_i}\right|^2.
$$

若此和为零，则有理函数 $\sum_i c_i/(x-z_i)$ 在无穷多个不同实点为零。通分后的分子次数至多为 $d-1$，故恒为零；再在各 $z_i$ 处代入清分母恒等式，得到所有 $c_i=0$。所以每个这样的有限核矩阵都严格正定。有限因子修改后仍有无穷支撑，同一证明适用于 $F_n$。严格正性需要正原子质量与足够支撑，不要求质量都是一。

对任意固定 $a>0$，置 $E_a(z)=F(z+ia)$，$E_a^\#(z)=\overline{E_a(\overline z)}=F(z-ia)$。若 $z=x+iy$ 且 $y>0$，对每个实零点 $\lambda$ 都有

$$
|z+ia-\lambda|^2-|z-ia-\lambda|^2=4ay>0.
$$

分子 $F(z+ia)$ 非零；若分母 $F(z-ia)=0$，严格不等式立即成立。否则，在配对乘积的模之比中，每个根因子的比均大于一。保留其中任意一个，就给所有充分长的部分乘积一个严格大于一的固定下界；乘积收敛使比的极限存在且非零。因此

$$
|E_a(z)|>|E_a^\#(z)|\qquad(\operatorname{Im}z>0).
$$

正整数次幂保留此不等式，所以它也适用于每个 $F_n$，不论所插入的 $M$ 多大。这是移位函数的严格 Hermite–Biehler 不等式，不是未移位函数的单重性条件。

## 一个显式基例与算术边界 {#sec-appm-finite-jets-arithmetic-boundary}

取 $F(z)=\sin(\pi z)/(\pi z)$，并在原点补值一。[正弦的配对乘积](https://dlmf.nist.gov/4.22.E1)给出 $u_j=1/j^2$、$m_j=1$，所以原函数的阶为一且全部零点单重。选取圆盘外的整数锚点，再取趋于无穷的半整数 $T_n$ 并令 $\epsilon_n=T_n^{-2}$，从满足上述小量条件的尾段开始使用。插入点不会与原来的整数零点相撞。所有 $P_\epsilon$ 系数均为有理数，射流恒等式可以直接用有限有理运算核对。

对于 $\Xi(z)=\xi(1/2+iz)$，[经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)给出实零点定位，其经典配对乘积提供上述解析类，而不需要预设单重性。这个构造也能保留它的指定有限射流与紧圆盘零点除子，却不保留其 Dirichlet 级数、Euler 乘积、完整算术显式公式或作为同一个算术函数的身份。因此它没有证明实际 $\Xi$ 存在重零点，也不否定利用这些额外算术结构的单重性方法。

有限阶射流、固定圆盘内的完整零点数据、实零点定位、有限正阶、两种严格正性以及主导计数渐近，可以共同容许远处的重零点。这与已知有限次数时的有限迹重构不同，也与完整解析芽不同：若所有阶 Taylor 系数都相同，整函数的恒等定理便强迫函数相同。[Burnol–Li 缺陷](appendix-m.md#rem-appm-burnol-li-multiplicity-penalty)所要求的全高度控制仍然是额外的全局信息。

