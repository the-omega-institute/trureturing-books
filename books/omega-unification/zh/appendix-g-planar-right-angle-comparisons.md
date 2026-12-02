# 直角接合的平面比较

[原生门的标架回返检验](appendix-a-native-frame-return-tests.md)

## 直角接合的平面比较 {#ou-fiber-planar-comparison-fibers}

**ARGUED。** 取《量子几何》§38.18 克利福德—霍普夫模型的有向正交轴 $i,j,k$，其中 $k=i\times j$。单位旋子 $q$ 和 $-q$ 给出同一姿态 $R(v)=qv\bar q$。对有向单位轴使用 AXIOM-Ω 的带符号比较 $\kappa(u,v)=(1+\langle u,v\rangle)/2$。取 $u,v\in\{i,j\}$ 的四项报告 $\kappa(u,Rv)$ 即可得到 $R$ 的平面块 $A$。写成

$$
R=\begin{pmatrix}A&b\\c^{\mathsf T}&d\end{pmatrix},\qquad
d=\det A,\qquad bb^{\mathsf T}=I_2-AA^{\mathsf T},\qquad
c=-\operatorname{adj}(A)b.
$$

由于 $R^{-1}=R^{\mathsf T}$ 且 $\det R=1$，取余因子得到第一和第三个恒等式，行正交给出中间的恒等式。这些公式也适用于 $\det A=0$。给定可实现的 $A$，只有 $b$ 与 $-b$ 两种选择，绕 $k$ 轴半转 $D=\operatorname{diag}(-1,-1,1)$ 的共轭交换两者。$b=0$ 时两者重合。迹 $\operatorname{tr}A+\det A$ 已经决定主旋转角，因此再报告该角仍留下同样的歧义。

在任一固定主旋转角 $\theta\in(0,\pi)$ 下，一项连续标量补报必有碰撞。令旋转轴 $n$ 沿 $i,j$ 平面的单位圆移动，两种候选 $R_n(\theta),R_{-n}(\theta)$ 在整个圆上始终不同。任意一项连续报告在两者上的差关于 $n$ 是连续奇函数，故必有零点。补报 $\kappa(i,Rk),\kappa(j,Rk)$ 便读出 $b$，在无误差时可消歧。若 $A$ 精确已知且 $b\ne0$，两个补报向量相距 $\|b\|_2$，闭欧氏误差球首次相交的半径为 $\|b\|_2/2=\sqrt{1-(\det A)^2}/2$。

§38.18 原生 64 个门地址已经有这种歧义。记 $u_\sigma=(1+\sigma_1i+\sigma_2j+\sigma_3k)/2$，对单位旋子 $1$ 作用双侧门。共用 $\tau=(-,+,-)$，分别取 $\sigma=(-,+,+)$ 和 $(-,-,-)$，得到 $u_\sigma\bar u_\tau$ 为 $(1+i+j+k)/2$ 和 $(1-i-j+k)/2$。两者由 $k$ 的共轭联系，且 $\det A=0$，所以补报的锐误差半径为 $1/2$。

当初始旋子为 $1$ 且只用原生门时，一项标量补报已足以恢复终点姿态。八个射影卦旋子占据四面体群中对角半转子群 $V_4$ 的两个非单位陪集。在三阶商群上，$V_4$ 元素的平移保留两个陪集，其余元素的平移与原集合只重叠一个陪集。因此四个对角姿态各有八个地址，其余八个姿态各有四个地址。对角姿态有 $b=0$。其余姿态把 $k$ 送到 $\pm i$ 或 $\pm j$，$k$ 的共轭在同一 $A$ 下配对正负方向。共有八种平面报告，每种对应八个地址。

对固定单位参考 $a=a_1i+a_2j$，一项补报 $\kappa(a,Rk)$ 在两类镜像对中的差分别为 $|a_1|$ 和 $|a_2|$。在最坏情形下，两个闭误差区间首次相交的半径经优化可达 $1/(2\sqrt2)$，由 $a=(i+j)/\sqrt2$ 取到。若要求单位参考的坐标有理，这个值是上确界，因为取等要求两个分量的绝对值均为 $1/\sqrt2$。有理参考 $(3i+4j)/5$ 给出半径 $3/10$。

沿用 §38.18 恒速模型的做法，每条腿用弧长参数化。给两个旋子输入取相同的角长 $a\in(0,\pi/4)$。直角接合给出

$$
q=(\cos a+i\sin a)(\cos a+j\sin a)=s+xi+yj+zk,\quad
s=\cos^2a,\quad x=y=\cos a\sin a,\quad z=\sin^2a .
$$

同时反转两根有向轴会保留平面块。交换两腿的作用顺序只使 $z$ 变号，可从 $A$ 的反对称部分检出。与同终点极角、旋转轴限制在参考平面内的单轴旋子 $p=s+ui+vj$ 比较。记 $\rho^2=x^2+y^2+z^2=u^2+v^2$、$w=(x,y)^{\mathsf T}$ 及 $h=(u,v)^{\mathsf T}$。令 $J$ 为平面内的正向四分之一转，则

$$
A_q=(1-2\rho^2)I_2+2ww^{\mathsf T}+2szJ,\qquad
A_p=(1-2\rho^2)I_2+2hh^{\mathsf T}.
$$

对称部分与反对称部分在 Frobenius 内积下正交。$\|ww^{\mathsf T}-hh^{\mathsf T}\|_F^2$ 的最小值为 $z^4$，由 $h$ 平行于 $w$ 达到。四项 $\kappa$ 报告的最小欧氏间隔因此是 $|z|\sqrt{z^2+2s^2}$，首次出现共同噪声报告的误差半径为该间隔的一半。若单轴可以指向任意空间方向，选择 $q$ 的旋转轴可在同极角下得到完全相同的姿态。

按经典 RH 的冻结声明 [@thm-ou-ch03-imported-rh]，将非平凡零点写为 $\rho=1/2+i\gamma$，其中 $\gamma>0$。定义观测角 $a=2\arctan(1/(2\gamma))$。在高位极限，平面单轴的最小间隔渐近于 $\sqrt2/\gamma^2$。平面报告精确已知时，两项补报的反射歧义阈值渐近于 $\sqrt2/\gamma$。这里比较的是终点旋子。固有时比较还需要指定时空度量和速度剖面。

### 含噪平面报告的锐反演界 {#ou-fiber-planar-comparison-inverse}

记旋量复坐标为 $w=s+\mathrm{i}z$ 和 $v=x+\mathrm{i}y$。平面向量用复坐标 $\zeta$ 表示时，平面块作用为 $A\zeta=w^2\zeta+v^2\bar\zeta$。旋子整体变号会同时改变两个坐标的符号，$k$ 的共轭会改变 $v$ 的符号。所以比较等价类之间的弦距平方为 $X=x_++x_-$，其中 $x_+=\min_\pm|w\pm w'|^2$、$x_-=\min_\pm|v\pm v'|^2$，范围是 $[0,2]$。

令 $r=\|A-A'\|_F$，并令 $S=|w|^2+|w'|^2$。在 Frobenius 内积下，乘以复数的线性项与先共轭再相乘的项正交。分解两个平方差可得

$$
\frac{r^2}{2}=x_+(2S-x_+)+x_-(4-2S-x_-),\qquad
x_+\le S\le 2-x_- .
$$

必要时交换两对坐标，使 $x_+\ge x_-$。右侧对 $S$ 的最小值在 $S=x_+$ 取得。固定 $X$ 后，在 $0\le x_-\le X/2$ 上化为 $X^2+4(1-X)x_-+2x_-^2$，最优点是 $x_-=\max(0,X-1)$。为取等，可选 $|w|=|w'|=\sqrt{x_+/2}$、$w'=\mathrm{i}w$，再选 $|v|=|v'|=\sqrt{(2-x_+)/2}$ 并使相对相位的余弦为 $1-x_-/(2-x_+)$。所以弦距平方给定为 $X$ 时的最小读数差满足

$$
r_{\min}^2(X)=
\begin{cases}
2X^2, & 0\le X\le 1,\\
4-2(2-X)^2, & 1\le X\le 2 .
\end{cases}
$$

当两个状态各自的四项 $\kappa$ 报告都有至多 $\varepsilon$ 的联合欧氏误差时，出现共同报告当且仅当 $r\le4\varepsilon$。对小 $\varepsilon$，能共报的最大弦距为 $2^{3/4}\sqrt{\varepsilon}$。固定任一主旋转角 $\theta\in(0,\pi)$ 后，平方根量级仍可取到。取充分小的 $t>0$，令 $w=w'=\cos(\theta/2)+\mathrm{i}\sqrt{\sin^2(\theta/2)-t^2}$、$v=t$、$v'=\mathrm{i}t$。两状态转角相同，且 $X=2t^2$、$r=\sqrt2 X$。主旋转角也可以由 RH 零点高度固定。

若 $|w|,|w'|,|v|,|v'|$ 均至少为 $m>0$，每对坐标在两种符号下的距离较大者至少是 $\sqrt2m$。分解平方差便给出 $\sqrt X\le r/(2m)$。在 $0<m\le1/\sqrt2$ 内，取 $w=w'=\sqrt{1-m^2}$、$v=m$、$v'=\mathrm{i}m$ 可达到这个线性系数。

另见[霍普夫纤维时钟](appendix-a-hopf-fiber-clocks.md#ou-fiber-planar-navigation)。
