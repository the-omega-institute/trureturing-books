# 盲观测轴附近最优滚转的灵敏度

反射三阶路线在盲观测轴附近很难区分。[配准传输的计算](appendix-g-reflected-route-transport.md)给出了该区域的精确四零点极小极大半径。由此可确定最优滚转，以及辨识该滚转所需的读数精度。

## 最优相对滚转的量级

令 $\lambda=J/w^2$、$r=z/g$、$k=L/g>1$。设 $\lambda\to0$ 且 $0<r=O(\lambda^2)$。记对齐滚转的最小半径为 $E_{\rm align}$，允许独立滚转的精确最小半径为 $E_*$。最优横向差范数 $D_*$ 和相对滚转角的绝对值 $|\delta_*|$ 满足
$$
\begin{aligned}
D_*/g-1&\sim (1-k^{-2})\lambda^4r^2,\\
|\delta_*|&\sim (2\sqrt2/k)\lambda^2r,\\
(E_{\rm align}-E_*)/g&\sim\sqrt2(1-k^{-2})\lambda^4r^2 .
\end{aligned}
$$
这些相对渐近式对 $1<k<\infty$ 一致成立。由 $r=L/(2J)$ 和 $L^2-g^2=4R_1R_2$，在原几何量中有 $|\delta_*|\sim\sqrt2 Jg/w^4$ 和 $(E_{\rm align}-E_*)/g\sim\sqrt2 J^2R_1R_2/w^8$。在固定的非盲三阶极点坐标下，记 $d_\pm=\sqrt{(u\mp1)^2+v^2}$、$G=|d_+-d_-|$。若两个 $d_\pm$ 都为正，则相对角渐近于 $\sqrt2 BaG$，半径降低量渐近于 $\sqrt2 B^2a^3Gd_+d_-$，分别为 $x^8$ 和 $x^{22}$ 阶。

为展开精确极小式，令 $D/g=\sqrt{1+u^2}$、$y=(X-Y)/g$（$X\ge Y$）、$h=H/g=\sqrt{2(1+u^2)-y^2}$，并记 $q(u)=\sqrt{k^2-1-u^2}/k$。两个归一化项为
$$
h+y,\qquad
P=(h-r)\left[1+\lambda+\frac{\lambda r}{1+u^2}\bigl(h-u y q(u)\bigr)\right].
$$
固定 $u$ 时，内层最小值在两项交点达到。倍轴项给出下界 $\sqrt{2(1+u^2)}$，而取 $u=0$ 给出上界 $\sqrt2+O(\lambda)$，故所有全局最小点都满足 $u=O(\sqrt{\lambda})$。若 $k\ge3/2$，由隐函数定理，该邻域内的相交方程 $h+y-P=0$ 定义解析函数 $y(u)$。在 $\lambda=r=0$ 时，方程为 $y=0$，对 $y$ 的导数为一。此时归一化交点值 $V(u)=h+y(u)$ 满足 $V''(0)=\sqrt2$，当参数小且 $u$ 落在固定小区间内，二阶导数保持正值。将 $q(u)=\sqrt{1-(1+u^2)/k^2}$ 写成紧参数 $1/k\in[0,2/3]$ 的函数，估计对 $k\ge3/2$ 一致成立。

在 $u=0$ 时，由交点方程与 $r=O(\lambda^2)$ 得 $y_0\sim\sqrt2\,\lambda$。该点的偏导数 $h_u$ 为零，且
$$
V'(0)=
\left.\frac{(1+h_y)P_u}{1+h_y-P_y}\right|_{(0,y_0)}
\sim -2\lambda^2r\sqrt{1-k^{-2}},
$$
因为 $P_u(0,y_0)=-(h_0-r)\lambda r y_0q(0)$。严格凸性和全局最小点的定位给出唯一的最优 $u_*>0$。在零点作 Taylor 展开，得到 $u_*\sim\sqrt2\lambda^2r\sqrt{1-k^{-2}}$ 及 $V(0)-V(u_*)\sim\sqrt2\lambda^4r^2(1-k^{-2})$。再用 $D/g-1\sim u^2/2$ 与 $u=\sqrt{k^2-1}\sin(|\delta|/2)$ 即得其余两个式子。

当 $1<k\le3/2$，令 $\alpha=k^2-1$、$u=\sqrt\alpha\,s$，其中 $0\le s\le1$。相交值可写成 $W(A,C)$，其中 $A=\alpha s^2$、$C=\alpha s\sqrt{1-s^2}/k$。定义 $W$ 时取 $h=\sqrt{2(1+A)-y^2}$，将 $1+u^2$ 与 $u q(u)$ 分别换成 $1+A$ 与 $C$。在包含这些 $(A,C)$ 的有界矩形上，隐式求导一致给出 $W_A\ge c_0>0$、$|W_C|\le C_0\lambda^2r$。零参数时 $W_A=1/\sqrt{2(1+A)}$，而第二式来自 $P$ 对 $C$ 的偏导含因子 $\lambda r y$，以及 $y=O(\lambda)$。于是 $W(A,C)-W(0,0)\ge \alpha(c_0s^2-C_0\lambda^2r s)$，所有最小点均满足 $s=O(\lambda^2r)$。在这个小区间上，关于 $s$ 的二阶导数除以 $\alpha$ 后一致趋于 $\sqrt2$。由于 $\alpha=0$ 时相交值与 $s$ 无关，该商解析延拓至 $\alpha=0$。零点的一阶导数除以 $\alpha$ 渐近于 $-2\lambda^2r/k$。由 Taylor 展开得到 $s_*\sim\sqrt2\lambda^2r/k$ 及 $V(0)-V(u_*)\sim\sqrt2\alpha\lambda^4r^2/k^2$，范数与角度的公式也随之成立。在 $k=1$ 时，一个横向投影消失，相对滚转对读数无影响，单根公式即为完整半径。

## 有限尺度下最优滚转幅值的唯一性

沿用四个零点给出的精确极点公式。设 $\rho/w\le1/16$、$0<r\le\lambda/4$、$\lambda=J/w^2$、$k=L/g>1$。此时两个横向投影均非零。最优横向差的两个坐标绝对值降序排列后唯一，由它们也可唯一确定相对滚转角的绝对值。

记 $x=X/g$、$y=Y/g$、$T=x^2+y^2$、$h=x+y$、$q=x-y$。精确公式中，归一化后的角点项为
$$
C(x,y)=(1+\lambda)(h-r)+\lambda r(A-PB),\quad
A=\frac{(h-r)h}{T},\quad P=\frac{(h-r)q}{T},\quad
B=\frac{\sqrt{(T-1)(k^2-T)}}{k}.
$$
归一化倍轴项为 $2x$。令 $x_A=E_{\rm align}/(2g)$，它由对齐滚转的交点给出。固定 $1/\sqrt2<x\le x_A$，令 $M(x)$ 为 $C(x,y)$ 在区间
$$
\sqrt{1-x^2}\le y\le\min(x,\sqrt{k^2-x^2})
$$
上的最小值。对齐滚转取对角线时，角点项 $(\sqrt2-r)[1+\lambda(1+\sqrt2 r)]<8/5$，故 $x_A<4/5$。因此 $1/2<y\le x<4/5$、$1\le T\le32/25<2$，也满足精确公式对横向差范数的上界。

对每个这样的 $x$，角点项在区间内部恰有一个最小点。以撇号表示对 $y$ 求导，则
$$
P'=\frac rT-\frac{2y(2x^2-rq)}{T^2}<0 .
$$
直接对有理项求导可得 $0\le P\le1/2$、$|A'|\le8$、$|A''|\le32$、$|P''|\le12$。具体可对两个分子分别代入 $|N_A|\le64/25$、$|N_A'|\le16/5$、$|N_A''|=2$，以及 $|N_P|\le12/25$、$|N_P'|\le8/5$、$|N_P''|=2$，再用 $T\ge1$、$|T'|\le8/5$、$T''=2$。另有 $0\le B\le\sqrt{T-1}<3/5$。

若 $C_y=0$，则 $\lambda r P B'\ge1-8\lambda r\ge127/128$，由此 $B'\ge2032$。记 $M_0=(k^2+1-2T)/k^2\le1$，求导得
$$
B'=\frac{yM_0}{B},\qquad B''=\frac{M_0-4y^2/k^2-(B')^2}{B}.
$$
由于 $-2P'B'\ge0$，每个驻点都满足
$$
C_{yy}\ge -\lambda r(32+12B)
+\frac{127}{128 B}\left(B'-\frac1{B'}\right)>0 .
$$
在左端点处，$B'\to+\infty$ 且 $P>0$，所以 $C_y$ 在其附近为负。若右端点为 $y=x$ 且 $T<k^2$，则 $P$ 趋于零，$C_y$ 在其附近为正。若右端点满足 $T=k^2$，则其附近 $B'<0$，由 $P'<0$ 和 $|A'|\le8$ 仍得 $C_y>0$。每个零点处的导数均严格为正，故 $C_y$ 只穿过零点一次。

$M(x)$ 严格递减。内点满足 $C_{yy}>0$，故最小点局部解析依赖于 $x$。由 $C_y=0$，求 $M'(x)$ 时可以固定 $T$。固定 $T$ 时，$h_x=1-x/y<0$、$q_x=1+x/y>0$，故 $h-r$ 和正乘数 $1+\lambda+\lambda r(h-qB)/T$ 的导数均为负。

当 $x=1/\sqrt2$，只有 $y=x$ 可行，且角点项超过 $2x$。在 $x_A$ 处，对齐滚转给出 $C=2x_A$，内点最小值严格更小。因此 $M(x)=2x$ 恰有一解，且对应的 $y$ 唯一。精确两变量公式的最小点同时达到倍轴项与角点项，故必为这组解。相对滚转角可由 $T-1=(k^2-1)\sin^2(|\delta|/2)$ 求出。

在正极点，四个所选零点给出四对最优滚转，角度按整圈取模。两种横向符号关系各有一种朝向满足 $c_\perp\cdot d_\perp=H$，而较大的坐标各可放在两个轴之一。相反朝向会严格增大对应角点项。由于 $1<T<k^2$ 且 $x>y$，每个合格朝向都唯一确定重建 $S_\perp$ 时垂直分量的符号。第 82 至第 87 个零点的完整前缀也由这四对滚转达到。同号情形的中性行至多给出 $H+z$，第 56、70 行的正逆绝对半差与第 48 行相同，纯正向绝对半差更小。第 88 行的角点是 $c=(1,1,-1)$，正向乘数为 $1-c\cdot S/w^2$。该行在同号滚转给出 $(H+z)(1+(J-\alpha)/w^2)$，其中 $\alpha=c_\perp\cdot S_\perp$，这严格大于最优半径 $(H-z)(1+(J+\alpha)/w^2)$。从第 88 至第 142 个零点，完整前缀只留下两对横向异号的最优滚转。把 $d,S$ 同时取反即得负极点的正逆面板计数。

## 最优相对滚转的辨识精度

固定相对滚转角的绝对值 $\delta\in[0,\pi]$，将共同方位和相对角的符号取到最优，所得共报半径记作 $E(\delta)$。沿用四零点极点条件，设 $\lambda=J/w^2\to0$、$0<r=z/g=O(\lambda^2)$，且两个横向投影均非零。令 $k=(R_1+R_2)/g>1$、$\alpha=k^2-1$，记精确最小值为 $E_*=E(\delta_*)$。允许独立滚转带来的半径降低量为 $\Delta=E(0)-E_*$。

假设两条路线的每项原始迹在所有滚转下误差均不超过 $\eta$。半差的误差至多为 $\eta$，取绝对值和最大值后仍保留此界，再对共同方位与相对角符号取最小也保留此界。因此，按受扰读数得到的任一最优角 $\widehat\delta$ 满足 $E(\widehat\delta)-E_*\le2\eta$。若允许优化后的半径函数受任意不超过 $\eta$ 的扰动，则次水平集中的每个 $\delta_0$ 都能成为最优角。取连续扰动 $\widehat E(\delta)=\max\{E(\delta)-\eta,E(\delta_0)-\eta\}$ 即可。在这个半径误差模型中，对齐滚转在所有允许扰动下都被排除，当且仅当 $2\eta<\Delta$。

若 $\eta=o(g\min(1,\alpha))$，则对所有 $k>1$ 一致有
$$
|\widehat\delta-\delta_*|
\le (1+o(1))\,2^{7/4}\sqrt{\frac{\eta}{g\alpha}} .
$$
在半径误差模型下，取次水平集右端的角度可达到这个首项常数。这里扰动作用于测得的半径，真实几何参数 $g,\alpha$ 固定。

为求曲率，令 $u=\sqrt\alpha\sin(\delta/2)$。在 $u\le1$ 内，前述四零点化简可逐点使用，因为符号变换和均值向量垂直分量的选择都保持 $D=g\sqrt{1+u^2}$。固定 $u$ 后，倍轴项与所选角点项的唯一交点给出归一化半径 $V(u)=E(\delta)/g$。在其余区域，仅倍轴项就给出 $E(\delta)\ge g\sqrt{2(1+u^2)}$。

由倍轴界与 $E_*/g=\sqrt2+O(\lambda)$，次水平集内有 $u^2=O(\lambda+\eta/g)=o(1)$。若 $k\ge3/2$，由交点方程的解析性，在此区间上一致有 $V''(u)=\sqrt2+o(1)$，因为 $1/k$ 可取在紧区间内。若 $1<k\le3/2$，令 $s=u/\sqrt\alpha$，用 $V(u)=W(\alpha s^2,\alpha s\sqrt{1-s^2}/k)$。由 $W_A,W_C$ 的界，次水平集内满足 $c_0s^2-C_0\lambda^2rs\le2\eta/(g\alpha)$，得 $s=o(1)$。在此区间上，对 $s$ 的二阶导数除以 $\alpha$ 后一致为 $\sqrt2+o(1)$。因此在两种情形下，次水平集内的 $\delta$ 和 $\delta_*$ 都一致趋零，在驻点展开得
$$
E(\delta)-E_*=
\left(\frac1{4\sqrt2}+o(1)\right)g\alpha(\delta-\delta_*)^2.
$$
由此得到角度误差界。为证常数可达，同一定位论证保证在较大角一侧，任一固定的小正角偏移最终落在次水平集之外。由连续性可取半径恰高出 $2\eta$ 的边界点，再用上述扰动达到首项常数。

在固定非盲三阶极点坐标下，若两个横向投影的首项均为正，则 $g\alpha$ 为 $x^6$ 阶，最优相对角为 $x^8$ 阶，$\Delta$ 为 $x^{22}$ 阶。因此 $o(x^{22})$ 的误差使角度相对误差趋零，$x^{22}$ 阶的误差则可使对齐滚转与测量相容。一般几何量下，半径误差阈值的首项为 $J^2gR_1R_2/(\sqrt2 w^8)$。

在实际零点的 Cayley 标定 $x\sim1/(4\gamma)$ 下，固定同一偏斜量与极点坐标，阈值渐近于
$$
\frac{|u_0|^3\,G d_+d_-}{32\sqrt2\,4^{22}}\,\gamma^{-22}.
$$
此处 $u_0$ 是装配控制的首项，$d_\pm$ 是两个缩放横向距离，$G=|d_+-d_-|$。系数由 $B\sim x^2/2$、$a\sim |u_0|x^6/2$ 与极点投影极限得到。

[归档门行与误差复算](https://github.com/the-omega-institute/trureturing-experiments/blob/7fe6122bdd95437f2f647c73a330a431021b0a82/experiments/ch39-omega-research/replay/cubic-clock-fibre-finite-roll-unique.py)

## 单项原始迹误差的精确阈值

沿用四零点极点条件，令 $\lambda\to0$、$0<r=O(\lambda^2)$，并令 $k=(R_1+R_2)/g$ 位于 $(1,\infty)$ 内的紧区间。所用面板可以是第 82 至 142 个零点的正逆前缀、轴向均值为正的纯正向前缀，或对应读数约定下所选的四个零点。记 $F(\theta_1,\theta_2)$ 为两滚转下的最大绝对原始迹半差。记对齐最小值为 $E_A$、独立滚转最小值为 $E_*$、半径增益为 $\Delta=E_A-E_*>0$。允许每项原始迹受到幅度至多为 $\eta$ 的连续误差，且该误差只依赖本路线的滚转角。当 $\lambda$ 充分小时，存在使对齐滚转成为全局最优的误差，当且仅当 $\eta\ge\Delta/2$。因此，在固定非盲极点坐标且两个横向投影首项都为正的三阶族中，上一节的阈值可以直接在原始迹上达到。

### 固定最佳对齐方向中的任一滚转

取一个达到标量交点的对齐方向 $\theta_A$，轴向均值为正时取第 82 行对应的横向符号。在负极点的正逆面板中，沿用上一公式对两个加权观测向量同时取反的变换。对充分小的 $\lambda$，固定任一滚转所得的两个截面都在对齐处取最小值。
$$
F(\theta_A,\theta)\ge E_A,\qquad F(\theta,\theta_A)\ge E_A.
$$
若有反例，上一节以 $\Delta$ 为容差的次水平集估计给出相对角 $\delta=O(\lambda^2r)$，因为 $\delta_*=O(\lambda^2r)$、$\Delta/g=O(\lambda^4r^2)$。置 $u=\sqrt{k^2-1}\sin(\delta/2)$，令 $\mathcal H(u)$ 为该 $u$ 下内层交点的 $H/g$。交点的解析性给出
$$
\mathcal H(u)-\mathcal H(0)=O(u^2+\lambda^2r\,|u|),\qquad
E(\delta)-E_A=O\bigl(g(u^2+\lambda^2r\,|u|)\bigr).
$$
对角点项求导时，因子 $\lambda r y(0)$ 使得交点坐标 $y$ 和交点值 $V$ 在零处的导数都是 $O(\lambda^2r)$。在 $k$ 的紧参数区间内，两者的二阶导数一致有界。

固定一个滚转后，横向差的方向相对 $\theta_A$ 偏移 $\pm(R_i/g)\delta+O(\delta^2)$，其中 $R_i$ 是移动向量的半径。这可由 $R_1e^{i\theta_1}-R_2e^{i\theta_2}$ 在对齐处求导得到。两个比值 $R_i/g$ 都有正下界。横向单位方向的两个坐标绝对值之和在 $\theta_A$ 处的导数绝对值为 $\lambda$ 阶，因为 $\big||\cos\theta_A|-|\sin\theta_A|\big|=y(0)\sim\sqrt2\lambda$。方向偏移为 $o(\lambda)$，故导数保持符号和量级。再用 $D/g=1+O(\delta^2)$，得到 $|H/g-\mathcal H(0)|\ge c\lambda\delta$，而当 $\delta>0$ 时也有 $|H/g-\mathcal H(u)|\ge c'\lambda\delta$。

给定该路线对的 $D,H$，四零点公式的规范两项给出 $F$ 的下界。在 $H$ 到交点的区间内，归一化角点项对 $H/g$ 的斜率至少为一，倍轴项的斜率至多为负一。后者可对 $H+\sqrt{2D^2-H^2}$ 求导并用 $H/D\to\sqrt2$ 得到。因此 $F\ge E(\delta)+c'g\lambda\delta$。结合 $E(\delta)-E_A$ 的界可知 $\delta>0$ 时严格大于 $E_A$。$\delta=0$ 时截面点就是对齐点。

### 直接构造两条路线各自的误差

记 $f_{ij}(\theta)$ 为第 $i$ 条路线在通道 $j$ 的原始迹。通道包括读数所用的遍历方向。令 $h_j=(f_{1j}-f_{2j})/2$，取 $\eta=\Delta/2$。令 $M>0$ 为每个 $h_j$ 对任一滚转角的 Lipschitz 常数上界，角度距离按圆周计算。定义
$$
b(\theta)=\max\{0,1-M\,\operatorname{dist}(\theta,\theta_A)/\eta\},\qquad
s_j(\theta)=\operatorname{clip}_{[-1,1]}\bigl(2h_j(\theta,\theta)/g\bigr).
$$
给路线一的通道 $j$ 加上 $\eta s_j(\theta)(1-2b(\theta))$，给路线二加上其相反数。每个误差只依赖本路线的滚转角。

在对齐目标处，满足 $|h_j|\ge g/2$ 的各通道绝对值减少 $\eta$，其余各通道低于 $g/2+\eta<E_A-\eta$。故受扰半径为 $E_A-\eta$。任意满足 $F\ge E_A$ 的路线对也有受扰半径至少为 $E_A-\eta$。若 $F<E_A$，达到最大值的通道原本至少为 $E_*\sim\sqrt2g$。由于相对角为 $O(\lambda^2r)$，且两个半径都是 $O(g)$，每个半差对任一滚转的 Lipschitz 常数为 $O(g)$。因而该通道在两处对齐读数 $h_j(\theta_i,\theta_i)$ 中符号相同，绝对值都至少为 $g/2$，两个截断值都达到同一饱和符号。

若两个滚转都在局部扰动区外，达到最大值的通道增加 $\eta$，至少为 $E_*+\eta=E_A-\eta$。若恰有一个滚转位于局部扰动区内，其与 $\theta_A$ 的距离至多为 $\eta/M$。由截面不等式与 Lipschitz 界有 $F\ge E_A-\eta$，且该最大通道绝对值的修正非负。若两个滚转都在区内，记各自距离为 $d_i$。原半径 $F\ge E_A-M(d_1+d_2)$，而该通道沿原符号的修正为 $-\eta+M(d_1+d_2)$，故受扰半径仍至少为 $E_A-\eta$。因此对齐点成为全局最优。一般的 $2\eta$ 最优值差上界排除了更小的误差。允许更大误差时，同一个构造仍然可用。

### 可微的原始迹误差

对连续可微的误差，同一阈值为下确界。若在精确预算 $\eta_0=\Delta/2$ 下有对齐点成为受扰最优，则其真实半径必为 $E_A$，受扰半径必为 $E_A-\eta_0$。原来达到 $E_A$ 的每一通道都必须在两条路线用尽误差预算。相应误差函数在对齐角取得极值，所以导数为零。

在原始最优对齐方位，零点行表给出达到 $E_A$ 的两类通道，即较大坐标的倍轴行与匹配的放大角点，以及读数约定下和它们等价的重复行。规范比较强制取对齐交点及匹配角点的优选符号。其余通道的余量至少为 $g\lambda$ 阶。较小倍轴行少 $2gy(0)\asymp g\lambda$。含纯实因子的角点和匹配中性行少了放大角点的 $g\lambda$ 阶乘数增量，匹配非实角点受抑制的遍历方向也少同阶量。其余不匹配行有 $g$ 阶余量。若完整前缀含第 88 行，则该行排除同号方位。小尺度下这些余量都超过 $2\eta_0$，故受扰对齐点处只有原本达到上界的通道可能成为最大值。沿选取有利相对符号的精确交点曲线增大 $u$，这些通道同时下降，因为 $V'(0)<0$。饱和误差的零导数保留了下降方向，所以可微误差在精确预算处无法使对齐成为最优。

任意严格更大的预算都允许用光滑误差使对齐成为最优。取 $0<\epsilon\le\eta_0$，使 $\eta_+=\eta_0+\epsilon$ 在预算内。在以 $\theta_A$ 为中心、半径 $d=\epsilon/(4M)$ 的角区间外，采用幅度为 $\eta_+$ 的向外误差，并用在 $|h_j(\theta,\theta)|\ge g/2$ 时达到饱和的光滑符号函数。区间内用光滑截断系数把这个受扰读数与常数目标迹 $f_{1j}(\theta_A)-\eta_0s_j(\theta_A)$、$f_{2j}(\theta_A)+\eta_0s_j(\theta_A)$ 插值，在中心取常数迹。原始迹在该区间的变化至多为 $2Md$，故总误差不超过 $\eta_+$。对齐点仍给出半径 $E_A-\eta_0$。

若 $F\ge E_A+\epsilon$，由误差预算直接得到所需下界。其余路线对中，最大通道在两个对齐读数中的符号仍一致饱和。两个滚转都在区间外时，该通道增加 $\eta_+$。恰有一个在区间内时，截面给出 $F\ge E_A-Md$，带符号修正至少为 $(\epsilon-2Md)/2$。两个都在区间内时，取一个在目标处达到上界的通道。两个常数迹给出目标半径，而任一常数迹被向外受扰的迹替换时，其有符号半差增加，因为 $\eta_0+\eta_+>2Md$。各情形下半径均至少为 $E_A-\eta_0$。

### 原始迹误差可实现整个近最优角度集合

允许 $k>1$ 变化，保持 $0<r=O(\lambda^2)$，面板与上节相同。记 $\alpha=k^2-1$，设 $\eta=o(g\lambda^2\min(1,\alpha))$。逐路线施加幅度至多为 $\eta$ 的连续原始迹误差后，可能成为受扰半径最小点的相对角，恰好是
$$
\{\delta\in[0,\pi]\mid E(\delta)-E_*\le2\eta\}.
$$
因此，在这个误差范围内，角度误差界的常数 $2^{7/4}$ 对单项原始迹模型也可达到。取 $\delta_0=0$ 时，由 $\Delta/g\asymp(1-k^{-2})\lambda^4r^2$ 和 $1-k^{-2}\le\min(1,\alpha)$ 可知，所需预算 $\Delta/2$ 一致落在上述范围。故当一个横向投影趋于消失，或两横向半径趋于相等时，连续误差的精确对齐阈值仍成立。

一致误差界给出必要条件。反之，取次水平集中的目标 $\delta_0$，选一对达到其规范交点的滚转 $(\theta_1^0,\theta_2^0)$，记 $U=E(\delta_0)$。由之前的次水平集估计与最优角量级，所有满足 $F\le U$ 的路线对均有 $k\delta=o(\lambda)$。具体地，$k\delta_*=O(\lambda^2r)$，且误差条件给出 $k\sqrt{\eta/(g\alpha)}=o(\lambda)$。

经过目标点的两个单滚转截面，真实半径均至少为 $U$。若截面存在更小的半径，记活动滚转相对目标的圆周位移为 $a$。另一滚转固定，故 $k|a|=o(\lambda)$。记活动向量的归一化半径为 $m_i=R_i/g$。当路线一或路线二的滚转变化时，横向差方向的导数分别是
$$
\frac{R_1(R_1-R_2\cos\delta)}{D^2},\qquad
\frac{R_2(R_2-R_1\cos\delta)}{D^2}.
$$
导数的绝对值为 $m_i(1+o(1))$，符号固定，这也覆盖 $m_2\to0$。由于 $\alpha/m_i\le2(k+1)$，$D/g$ 的导数为 $O(\alpha\delta)=o(\lambda m_i)$。交点坐标 $y(u)=\sqrt2\lambda+o(\lambda)$，故目标的横向差方向距对角线为 $\lambda$ 阶。路径上的方向变化为 $O(m_i|a|)=o(\lambda)$，归一化横向坐标和的导数因此保持符号且绝对值至少为 $c\lambda m_i$。

同一条路径上，归一化交点和与交点值的变化均为 $o(\lambda m_i)|a|$。若 $k\ge3/2$，两者对 $u$ 的导数一致为 $O(|u|+\lambda^2r)$，而 $u$ 的 Lipschitz 常数为 $\sqrt\alpha/2=O(m_i)$。若 $k\le3/2$，将两者写成解析参数 $A=\alpha s^2$、$C=\alpha s\sqrt{1-s^2}/k$ 的函数，其中 $s=\sin(\delta/2)$。它们对 $A$ 的导数有界，对 $C$ 的导数因含 $\lambda r y$ 而为 $O(\lambda^2r)$，所以对滚转的导数为 $O(\alpha(|s|+\lambda^2r))=o(\lambda m_i)$。若跨越零相对角，同样可用对应的 Lipschitz 界。故假设的更小点偏离其交点和至少 $c'\lambda m_i|a|$，而 $E(\delta)$ 最多下降 $o(g\lambda m_i)|a|$。由两项下界得 $a\ne0$ 时 $F>U$。

若 $U=E_*$，目标本已最优。否则取 $\eta_0=(U-E_*)/2\le\eta$，用上节的连续误差构造，幅度取 $\eta_0$，两个局部扰动的中心分别设为 $\theta_1^0,\theta_2^0$。当 $F<U$，每个滚转的 Lipschitz 界为 $O(kg)$ 且 $k\delta=o(\lambda)$，故最大通道在两个对齐读数中保持同一饱和符号。目标中的两个对齐读数与目标半差相差 $o(g)$，因此所有绝对值至少为 $3g/4$ 的目标通道也保持同一饱和符号，其余通道扰动后低于目标半径。目标的受扰半径为 $U-\eta_0$。两个滚转都在局部扰动区外时，最大通道至少为 $F+\eta_0\ge U-\eta_0$。恰有一个在区内时用对应截面下界，两个都在区内时用目标点的 Lipschitz 界。三种情形与上节相同，只需以 $U$ 代替 $E_A$。因此目标可由预算内的逐路线原始迹误差实现。

[归档单项原始迹复算](https://github.com/the-omega-institute/trureturing-experiments/blob/31594b6e0c8500092c956632084ef7e41bfd421f/experiments/ch39-omega-research/replay/cubic-clock-fibre-raw-roll-noise.py)

[归档角度次水平集复算](https://github.com/the-omega-institute/trureturing-experiments/blob/8b9fcc40fbd653c004abfc39b84ae0629c74326c/experiments/ch39-omega-research/replay/cubic-clock-fibre-trace-error-sublevel.py)
