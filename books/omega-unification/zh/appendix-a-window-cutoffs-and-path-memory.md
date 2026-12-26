# D.9 谱截断与三时刻路径记忆 {#ou-app-window-derivations}

[平滑窗口的实验设置](ch03-s04-s11-composable-smoothing-windows.md#window-composable-prime-windows)使用同一组原生门比较正序与逆序。本附录推导有限带宽的误差，并计算在折路顶点采样时区分两台标签钟所需的记录数。

## 截断零点谱在临界带宽附近的误差 {#ou-app-window-tail}

[临界谱带宽上的素数幂权重](appendix-a-prime-weights-at-critical-bandwidth.md)。时钟的顺序投影也受截高影响，见[只保留末次通过的腰面读数](appendix-a-prime-weights-at-critical-bandwidth.md#ou-unread-waist-terminal-pass)和[二值记录同报时的到达滤波](appendix-a-prime-weights-at-critical-bandwidth.md#ou-waist-binary-tie-arrival-filter)。

<a id="ou-appc-pooled-direction-bins"></a>

**三个有向时长档的固定窗读数。** 窗宽固定而档距缩小时，方向差会在合报中相互抵消。取 $0<h\le1/1024$，在三个时长档的镜像点 $\pm jh$（$j=1,2,3$）各放质量 $1/6$。另一制备在这些点各加 $\pm d_j$，其中 $d=(5,-4,1)/60$。两制备有相同的时长分布、零均值和二阶矩。一维输运距离为 $W_1=h/5$，由有向质量差的累积分布在五段上的绝对积分得到。单独保留各档时，钟时长确定，方向质量仍可改变。

`ARGUED / CERT` 令 $\mu$ 在每个 $\pm\log n$ 处赋质量 $\Lambda(n)/\sqrt n$（$n\ge2$），取固定半宽 $w=1/16$、峰高为一的核 $K(u)=(1-u^2/w^2)_+^6$。设 $M=\sum_\gamma(1/4+\gamma^2)^{-1}$，按带号零点纵标和重数求和。把两制备各自的位移律与 $\mu$、$K$ 卷积，再除以 $M$，得到完整合报。写 $zf(s)=f(s-h)$，有向质量差对应的移位算子为 $z^{-3}(z+1)(z-1)^5/60$。因此在 $s\in[1/2,17/8]$，合报的最大绝对差至多为 $78336(h/w)^5/M$。在 $s=\log 2+w/2$ 只有素数二有贡献，核的五阶导数非零，故该差确为五阶。逐档报告则在同一点保留非零的一阶差。对这一缩小档距的制备族，从合报反求位移律的 Lipschitz 常数至少按 $h^{-4}$ 增长。

按斯捷潘诺夫方法构造高重零的步骤，先使低阶矩消失，再验首个非零项。冻结的经典 RH 定理给出 $\operatorname{Re}\rho=1/2$。[正时延显式公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)中的频率是纵坐标 $\gamma=\operatorname{Im}\rho$。对两制备取差后，截到 $|\gamma|\le T$（$T\ge2$）的零点尾在乘 $M$ 的单位下为 $O_w(h^5\log(2+T)/T)$，因核的频谱按 $|\gamma|^{-7}$ 衰减，移位因子至多为 $h^5|\gamma|^5/30$。将实际正交路径的有向钟偏移识别为这两个制备律，需要独立标定。[斯捷潘诺夫的构造](https://github.com/the-omega-institute/riemann-hypothesis-book/blob/7fe3e8cd6906a12c5dc4158d5c8e7842cc2cda0c/books/riemann-hypothesis/zh/ch03-differentiating-integers.md#sec-ch03-stepanov) · [精确差分、首项与复算](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7289641772)

## 跨射影接缝的算术得分标定

同一三角窗的得分可区分在射影读数上重合的直达弧与折弧。先求最坏报告的判别阈值，再控制零点截断与参考读数的误差。

### 围绕射影接缝的三类得分阈值 {#ou-wrapped-fold-algebraic-score}

**手工推导。** 沿用[正文的相位带与原生比较器](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#ou-fold-overlap-vertical-margin)，令 $F=(\pi-D-\eta)/2$。在 $F\le\epsilon<u$ 时，只需检验 $\theta\in T=[\pi-D-\epsilon,\eta+\epsilon]$ 的三类共报及其镜像。三类实际相位分别落在
$$
I_0=[\max(-\eta,\theta-\epsilon),\eta],\qquad
I_+=[u,\min(D,\theta+\epsilon)],\qquad
I_-=[-D,\min(-u,\theta+\epsilon-\pi)].
$$
两类折线独自共报时，正弦比较的归一化半间距至少为 $b\sin u$。普通的直达与折线共报由最近相位对 $\eta,u$ 决定，半间距为 $H_{\rm df}$。跨接缝的三类共报也都容许这对相位，所以它们的最优半间距至多为 $H_{\rm df}<b\sin u$。

固定 $\theta$ 后，每类相位经同一斜率 $d$ 映到一个得分区间。对每种得分顺序取两个相邻间隔的较小者，再在斜率菱形上最大化。所得全间距的一半记作 $H(\theta)$。正弦比较给出正间距，因此可把斜率取到菱形边界。写四条边为 $d=(\sigma_x a(1-s),\sigma_y bs)$，其中 $0\le s\le1$、$\sigma_x,\sigma_y=\pm1$。令 $\rho(s)=\sqrt{a^2(1-s)^2+b^2s^2}$。

对由单位端点 $P,Q$ 界定的短弧，检验非零方向 $z$ 是否在弧内，只需 $\det(P,z)\ge0$、$\det(z,Q)\ge0$ 及 $(P+Q)\cdot z\ge0$。最后一项也处理 $P=Q$。因此每类得分的上端只需比较两个端点及合格的 $\rho(s)$，下端只需比较两个端点及合格的 $-\rho(s)$。候选资格分别由 $d$ 和 $-d$ 的方向检验给出。

一次固定报告上，方向条件与端点得分比较按 $s$ 线性分段。每段的相邻间隔形如 $A+Bs+C\rho(s)$。在分段端点、两间隔交点及各自的驻点上核算较小间隔，便得到 $H(\theta)$。交点和驻点方程经平方至多二次，须用原式筛除额外根。$\epsilon=F$ 时 $T$ 只有一个点，这便给出完整精确阈值。

对于整个 $T$，先在角域裁剪切换处分段，再令 $w=\tan(\theta/2)$。清去正分母后，方向条件、区间间隔与 $\rho$ 的关系都成为实多项式条件。对每个报告 $w$，要求存在一条菱形边上的斜率及一种得分顺序，使每对相邻区间的合格端点或极值之间至少相隔 $2h$。当端点与相移的正弦、余弦为实代数数时，可用实量词消去求最大的 $h$。这就是 $H_*=\min_T H(\theta)$。区间端点连续变动，最小值可达，所以精确条件为 $\delta<D_QH_*$。在等号处，最坏报告的两个误差区间可相接。

例如取 $\eta=\pi/12$、$m=M=5\pi/12$ 与 $\epsilon=F=5\pi/24$。把得分除以同一个 $D_Q$，最优半间距约为 $0.08342298$，正弦比较给出约 $0.07590079$。最优斜率的两个分量均非零。 [分段公式、量词消去与闭式算例](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7303318792)

### 用有限报告网格与零点截断夹住得分阈值 {#ou-wrapped-fold-margin-certificate}

**手工推导。** 在上述短弧条件下，$T$ 与各相位区间非空。在 $T$ 上取有限网格，覆盖半径为 $r$。逐点将 $H(\theta)$ 算到误差至多 $e$，记所得近似值的最小值为 $\widehat H$。则
$$
H_{\rm lo}=\max(0,\widehat H-e-2a\sin(r/2))\ \le H_*\le\
H_{\rm hi}=\widehat H+e.
$$
报告角移动 $t$ 时，上面的每个相位区间端点至多移动 $t$。将原相位夹到新闭区间中，两个单位相位向量的弦距至多为 $2\sin(t/2)$。斜率的欧氏范数至多为 $a$，所以每个得分区间的上下端点至多改变 $2a\sin(t/2)$。相邻间隔的半值保有同一个界。依次比较各顺序与斜率时，这个界仍成立。对包含两端的均匀网格，$r$ 是网格间距的一半。$T$ 为单点时 $r=0$。

在[同一三角窗实验](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#ou-fold-overlap-vertical-margin)中，令 $D_Q=R_Q(2)-R_Q(-2)$，并用 $D_\infty$ 表示保留全部零点时的同一差值。窗口常数 $M,S,d,g$ 为正。把 $|\gamma|>Q$ 的读数置零，沿用原采样分布和同一个归一化 $MS$。[冻结的临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)给出非平凡零点的实部 $1/2$。当 $Q\ge4096$ 且 $Q>Y$ 时，由正纵坐标计数上界 $N_+(t)\le t\log t$ 分部求和，得 $\sum_{\gamma>Q}\gamma^{-4}\le4Q^{-3}((\log Q)/3+1/9)$。两项平方 sinc 窗的乘积至多为 $16/(d^2g^2|\gamma-Y|^4)$。把正负纵坐标均计入，两端余弦读数之差的绝对值至多为 $2$，所以
$$
|D_\infty-D_Q|\le E_Q=
\frac{256}{MS\,d^2g^2(1-Y/Q)^4Q^3}
\left(\frac{\log Q}{3}+\frac19\right).
$$
这个界用于两个固定滞后读数，随 $Q$ 的阶为 $O(\log Q/Q^3)$。

设 $c>0$ 是该实验已有的割线斜率下界。全谱的同一判别阈值 $D_\infty H_*$ 落在
$$
[\max(4c,D_Q-E_Q)H_{\rm lo},\ (D_Q+E_Q)H_{\rm hi}]
$$
中。截断实验的区间为 $[D_QH_{\rm lo},D_QH_{\rm hi}]$。得分误差严格小于相应下端时，任何允许报告都可分辨路径。达到或超过上端时，存在共用报告和得分。 [网格界与固定滞后谱尾推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7303685903)

### 两个参考读数也有误差时的判别阈值 {#ou-wrapped-fold-noisy-references}

**模型内推导。** 沿用三类相位带。收到射影线报告后、读取算术分数前，选定一个斜率并得到点击概率 $p=1/2+d_x\cos\phi+d_y\sin\phi$。同一三角窗给出不点击和点击的参考均值 $A$ 与 $A+D$，路线均值为 $A+Dp$。仪器报告这三个均值，每个报告可独立偏离至多 $\delta$。设 $A$ 落在半径为 $\beta$ 的区间，$D$ 独立落在 $[D_-,D_-+w]$，其中 $D_->0$。$\beta=\infty$ 表示偏置没有先验上界。

对于 $0\le p<q\le1$，两条候选路线能给出同一个三项报告，当且仅当
$$
D_-(q-p)\le 2\delta+x_0+p\min(w,2\delta-x_0),
\qquad x_0=\min(2\beta,2\delta).
$$
比较两组参数并写 $x=A-A'$、$s=D-D'$。参考读数要求 $|x|\le x_0$、$|x+s|\le2\delta$。当 $s\le0$ 时，$x+ps\le x_0$。当 $s\ge0$ 时，$s\le\min(w,2\delta-x)$，代入后的上界随 $x$ 不减。路线均值之差 $x+ps-D'(q-p)$ 至少为 $-2\delta$ 才能共报，因此 $D'\ge D_-$ 给出必要界。反之，取 $x=x_0$、$s=\min(w,2\delta-x_0)$ 与 $D'=D_-$ 达到上界。若上式成立，这组三项均值之差都在 $[-2\delta,2\delta]$ 中，逐项取中点就是共同报告。

给定射影线报告和斜率，只需检验排序后相邻概率区间的最近端点。若 $\beta\ge\delta$，条件简化为 $D_-(q-p)\le4\delta$。在跨接缝区间对斜率和报告优化，严格判别条件为 $\delta<D_-H_*/2$，等号已经允许共报。若增益 $D$ 已知，任意偏置半径下的严格判别条件为 $\delta+\min(\beta,\delta)<DH_*$。偏置也已知时，恢复 $\delta<DH_*$。

全谱标定可用 $A_Q=R_Q(-2)$ 作区间中心。一项固定滞后的余项只含一个余弦，故 $|A_\infty-A_Q|\le E_Q/2$。由[冻结的临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)定位谱和中的零点，再沿用上节零点计数与相同归一化，得到 $\beta=E_Q/2$、$D_-=\max(4c,D_Q-E_Q)$ 和 $D_-+w=D_Q+E_Q$ 的外包区间。共同报告的构造适用于偏置与增益可独立变化的矩形模型。若已有两参数的联合可行域，就在该域中各取一组参数，检验三个均值的逐项差的绝对值是否都能不超过 $2\delta$。对固定概率和多面体可行域，这是线性可行性检验。 [推导、等号见证与精确算例](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7304336604)

两个滞后的余项也可直接用于两个参考均值。令 $B=A+D$，$B_Q=R_Q(2)$，并设 $A$ 和 $B$ 分别落在以 $A_Q$ 与 $B_Q$ 为中心、半径为 $\beta$ 的区间。这个模型在偏置和增益之间保留了约束 $D=B-A$。取 $\beta=E_Q/2$ 可覆盖全谱的两个参考均值。若 $D_Q=B_Q-A_Q>2\beta$，写 $h=q-p$、$X=2\min(\beta,\delta)$。在两项参考读数均可共报的条件下，路线均值之差的最大值是 $-h(D_Q-2\beta)+(1-h)X$。取 $A=A_Q+\beta$、$A'=A-X$、$B'=B_Q-\beta$、$B=B'+X$ 达到它。此最大值不超过 $2\delta$，因此共报恰在它至少为 $-2\delta$ 时发生。

用最坏相邻概率间隔 $2H_*$ 代入，当 $\delta\ge\beta$ 时，严格判别条件化为 $\delta+\beta<D_QH_*$。当 $\delta\le\beta$ 时，条件是 $\delta<H_*(D_Q-2\beta)/(2(1-H_*))$。两式在 $\delta=\beta$ 一致，等号都允许共报。判别保证适用于全谱标定，等号见证在给定的参考区间内构造。 [两项参考区间的精确分离界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7304416888)

即使先读两项参考值，再自适应选择斜率，这两种标定模型的最坏情形阈值也相同。在各自的等号构造中，给两组候选标定报出的参考中点都与斜率及 $p,q$ 无关。先给出这同一对参考报告，所选斜率就已确定。若该斜率的相邻概率区间允许共报，同一构造中的路线均值中点继续给出第三项共同读数。任何有限次数的参考重读都可以重复这对中点，因而在逐次误差可独立取值的模型中也有相同的阈值。 [自适应比较器的共同报告见证](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7304992485)

### 共同漂移下需要几项参考读数 {#ou-wrapped-fold-common-offset}

**模型内推导。** 收到射影线报告后选定一个原生比较器。路线的点击概率为 $p=1/2+d_x\cos\phi+d_y\sin\phi$。仪器给不点击参考、点击参考和路线均值加上同一未知实数偏置。把不点击参考的原均值并入偏置，三项理想读数即 $A,A+D,A+pD$，其中 $A$ 可取任意实数，增益 $D\in[L,U]$，$0<L\le U$。三项报告的剩余误差可独立取值，绝对值分别至多为 $\delta_0,\delta_1,\delta_R$。

只读路线时，调节共同偏置即可使两种路线共报。只读不点击参考时，路线与参考之差的理想区间为 $[Lp,Up]$，误差至多 $\delta_0+\delta_R$。因此 $p<q$ 的两个状态恰在 $Lq-Up\le2(\delta_0+\delta_R)$ 时可共报。只读点击参考时，用参考减路线，条件变为 $L(1-p)-U(1-q)\le2(\delta_1+\delta_R)$。在各自的区间交集中取同一个差值，再用自由偏置选取同一个参考报告，便得到原始的两项共同读数。比如 $[L,U]=[1,2]$、$p=2/5$、$q=3/5$ 时，任取一项参考，即使误差为零仍可共报。两项精确参考的差给出 $D$，此时能区分这对概率。

两项参考都读时，令 $h=q-p$、$t_i=2\delta_i$、$a=t_0+t_R$、$b=t_1+t_R$、$T=\min(U-L,t_0+t_1)$。比较两组增益 $D,D'$，写 $s=D-D'$ 与 $r=pD-qD'$。共同报告要求相对偏置同时落在以 $0,-s,-r$ 为中心、半径为 $t_0,t_1,t_R$ 的三个区间。同一直线上的三个闭区间两两相交就有公共点，因此只需检验
$$
|s|\le t_0+t_1,\qquad |r|\le a,\qquad |r-s|\le b .
$$
存在这样的增益对，当且仅当
$$
hL\le
\begin{cases}
\min(a+pT,\ (1-p)a+pb),& a\le b,\\
\min(b+(1-q)T,\ qb+(1-q)a),& b\le a .
\end{cases}
$$
第一种情形中，$hL\le a$ 可取两组增益都等于 $L$。若 $hL>a$，则须有 $s>0$，而 $r\ge-a$、$r-s\ge-b$ 要求 $ps\ge hL-a$、$(1-p)s\le b-hL$。连同 $s\le T$ 给出第一行。条件成立时取 $D'=L$、$s=(hL-a)/p$，便有 $r=-a$ 且 $r-s\ge-b$。取三个闭区间的公共点作为相对偏置，再逐项取两组读数的中点。交换两参考并把概率改成 $1-q,1-p$，即得第二行。

增大较小概率或减小较大概率会让共报更容易，因此只须检验相邻概率区间的最近端点。若三项报告共用误差上限 $\delta$，则两参考的共报条件为 $hL\le4\delta$，与 $U-L$ 无关。在前述三类相位带中，最坏报告的最优相邻间隔为 $2H_*$，故严格判别要求 $\delta<LH_*/2$，等号处可构造共同报告。

对同一三角窗的全谱读数，可取 $L=\max(4c,D_Q-E_Q)$、$U=D_Q+E_Q$。谱和所需的非平凡零点实部由[已冻结的临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)给出。共同漂移模型中的可行增益区间沿用上节的归一化和截断界。 [参考读数的完整推导与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7305963790)

### 从三项读数反演精确的概率区间 {#ou-common-offset-probability-inversion}

设观测值为 $z_0,z_1,z_R$，分别对应两项参考与路线。令 $u=z_R-z_0$、$v=z_1-z_R$、$z=u+v$。这两个差值确定了共同平移下的读数等价类。写 $x=pD$、$y=(1-p)D$，再令
$$
\begin{aligned}
x_0&=\max(0,u-\delta_0-\delta_R),& x_1&=u+\delta_0+\delta_R,\\
y_0&=\max(0,v-\delta_1-\delta_R),& y_1&=v+\delta_1+\delta_R,\\
d_0&=\max(L,z-\delta_0-\delta_1),& d_1&=\min(U,z+\delta_0+\delta_1).
\end{aligned}
$$
共同偏置须同时落在以 $z_0,z_R-x,z_1-x-y$ 为中心的三个误差区间。两两相交恰等价于 $x\in[x_0,x_1]$、$y\in[y_0,y_1]$、$d_0\le x+y\le d_1$。所以三段区间都须非空，且 $[x_0+y_0,x_1+y_1]$ 必须与 $[d_0,d_1]$ 相交。

若这些条件成立，令
$$
(x_-,y_+)=(\max(x_0,d_0-y_1),\min(y_1,d_1-x_0)),\qquad
(x_+,y_-)=(\min(x_1,d_1-y_0),\max(y_0,d_0-x_1)).
$$
第一点同时取到最小 $x$ 与最大 $y$。若 $x_-=x_0$，它的坐标和恰为 $\min(x_0+y_1,d_1)\ge d_0$。否则 $y_+=y_1$，坐标和恰为 $d_0$。交换两个坐标可验证第二点。因此 $p=x/(x+y)$ 的可行区间精确为 $[x_-/(x_-+y_+),\,x_+/(x_++y_-)]$。两端都可达，两点之间的线段给出所有中间概率。

将此区间与给定射影报告和比较器下每条路线的概率区间相交。只有一项相交时便可识别路线。两项相交时，同一组三项读数与两种路线都相容。若交集全为空，则这组报告与模型不相容。例如 $z_0=0,z_1=1,z_R=1/4$、已知 $D=1$、$\delta_0=0$、$\delta_1=\delta_R=1/16$，精确区间为 $[3/16,5/16]$。若丢掉 $x+y=1$，则区间扩大为 $[3/17,1/3]$。 [概率反演的闭式推导与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7306276657)

在 $p$ 可取遍 $[0,1]$ 的标定模型中，记 $c_*=\min(a,b)$、$m_*=\min(T,|a-b|)$。同一组三项读数可容纳的最大概率差为
$$
J=\min\{1,(c_*+m_*)/(L+m_*)\}.
$$
给定间隔 $h=q-p$，若 $a\le b$，共报条件的右端为 $a+pm_*$，在 $p=1-h,q=1$ 达到最大。若 $b\le a$，右端为 $b+(1-q)m_*$，在 $p=0,q=h$ 达到最大。两种情形都给出 $(L+m_*)h\le c_*+m_*$。当 $J>0$ 时，可在 $h=J$ 用前面的中点方法构造共报。$J=0$ 时，每个非空区间都是单点。因此可行概率区间的最大长度恰为 $J$。用区间中点估计，最坏绝对误差为 $J/2$。当同一报告允许相差 $J$ 的两种概率时，任何估计在其中至少一种情形下的误差都达到或超过 $J/2$。三项误差上限均为 $\delta$ 时，最坏误差恰为 $\min(1/2,2\delta/L)$。具体路线的相位区间还会限制可取概率。 [最大误差及达到上界的构造](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7306627380)

### 选定有向提升后的相位分辨率 {#ou-signed-arc-phase-threshold}

**模型内推导。** 沿用横向霍普夫圆和共用标架。射影线报告给出角度 $\theta$，已标定的取向选定一个提升，真实相位落在 $I=[\theta-\epsilon,\theta+\epsilon]$，其中 $0<2\epsilon<\pi$。射影线给两个相反提升同一个报告。太极 S 弧上，反射点切向相同也会掩去弧长符号。 [《量子几何》§38.18.2 的切向读数](https://github.com/the-omega-institute/trureturing-books/blob/5dece6a073cb842917b01ebe3283a73e0125280c/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-2)

取 $v(\phi)=(\cos\phi,\sin\phi)$ 和 $t(\phi)=(-\sin\phi,\cos\phi)$。按绝对斜率权重混合两项原生比较及其补位，取 $|d_x|/a+|d_y|/b\le1$、$a=1/2$、$b=1/4$，余下权重用公平比特补齐。每个已选比较器给出概率 $p_d(\phi)=p_0+d\cdot v(\phi)$，其中 $p_0$ 是该混合的基线。两相位的概率差消去基线。两项参考与一项路线读数的残余误差上限同为 $\delta$ 时，沿用上面的精确共报条件 $L|p_d(\phi)-p_d(\psi)|\le4\delta$。

给定目标间隔 $0<h\le2\epsilon$，令 $\nu=\epsilon-h/2$、$P=t(\theta-\nu)$、$Q=t(\theta+\nu)$。定义
$$
M=\min_{x\in[P,Q]}\max(a|x_x|,b|x_y|).
$$
一个最优斜率能区分 $I$ 中任意相距至少 $h$ 的两相位，当且仅当 $\delta<(L/2)\sin(h/2)M$。在等号处，每个斜率都容许一对间距恰为 $h$ 的相位共报。

间距为 $\Delta$、中点角为 $m$ 的有序相位对，其概率差为 $2\sin(\Delta/2)d\cdot t(m)$。间距为 $h$ 时，若内积在中点区间内有零点，就有一对概率相同的相位。否则翻转斜率可使内积为正。这时内积是凹函数，最小值在 $P,Q$ 处取得。间距再增大时，中点区间收缩而 $\sin(\Delta/2)$ 增大，所以最小概率差在间距 $h$ 处取得。取沿 $t(\theta)$ 的斜率可得到正间隔。再对斜率菱形与线段 $[P,Q]$ 使用双线性极小极大交换，最优概率间隔即 $2\sin(h/2)M$。计算 $M$ 只需检查线段两端及它与 $ax_x=\pm bx_y$ 的交点。

$\theta=0$ 时，纯正弦给出 $M=b\cos\nu$，而纯余弦给反射相位相同的读数。对固定 $\epsilon$，正弦的误差阈值随 $h$ 缩小为 $(Lb\cos\epsilon)h/4+O(h^2)$。当 $\theta=\arctan(b/a)$ 时，两加权坐标在弦中点同幅，沿 $t(\theta)$ 的混合斜率达到 $M=ab\cos\nu/\sqrt{a^2+b^2}$。此处的增益下界 $L$ 仍由上文的固定算术窗给出。 [相位阈值及达到等号的构造](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7307298791)

### 用一次比较同时分辨提升与局部相位 {#ou-joint-lift-and-phase-threshold}

**模型内推导。** 若取向尚待测量，真实相位可在 $I$ 或 $I+\pi$。一个合格的比较器须区分两种提升上的任意相位对，并区分同一提升内相距至少 $h$ 的相位。仍用上节的比较器菱形、两项参考和相同的残余误差上限。令 $k=\sin(h/2)$，对 $\sigma=\pm1$ 定义
$$
C_\sigma=\operatorname{conv}\{v(\theta-\epsilon),v(\theta+\epsilon),
  \sigma k\,t(\theta-\nu),\sigma k\,t(\theta+\nu)\},\qquad
M_\sigma=\min_{x\in C_\sigma}\max(a|x_x|,b|x_y|).
$$
精确判别条件为 $\delta<(L/2)\max(M_+,M_-)$。

若 $d\cdot v$ 在 $I$ 内有零点，则该点的两个相反提升已共报。否则可翻转整个斜率，使 $d\cdot v$ 在 $I$ 内为正。两种提升之间的最小概率差等于 $d\cdot v$ 的最小值的两倍，并由同一端点的两个提升达到。同一提升内，若 $d\cdot t$ 在间距 $h$ 所对应的中点区间有零点，便有一对相距 $h$ 的相位共报。否则取其恒定符号 $\sigma$，沿用上节对切向两端的最小值计算。联合最小概率差因此为这四个内积的最小值的两倍。对两个符号分别用凸包与斜率菱形作极小极大交换，即得上述判别界。等号处，取得最小值的跨提升相位对或同提升间距 $h$ 的相位对可共报。

设 $\alpha$ 为斜率方向相对 $\theta$ 的角度。选定 $d\cdot v$ 的正号后，跨提升严格分离要求 $|\alpha|<\pi/2-\epsilon$，而同提升的切向内积保持严格同号要求 $|\alpha|>\nu$。两条件有解恰在 $\epsilon+\nu<\pi/2$ 时。在等号及其以上，每个斜率即使在零误差下也有上述一种共报。

在 $\theta=0$ 且 $\epsilon+\nu<\pi/2$ 时，令正象限斜率的长度为 $r=(\cos\alpha/a+\sin\alpha/b)^{-1}$。两种半间距分别为 $r\cos(\alpha+\epsilon)$ 与 $rk\sin(\alpha-\nu)$。以 $\tan\alpha$ 为变量，前者严格递减而后者严格递增。令二者相等，得到
$$
M_+=M_-=\frac{k\cos(\epsilon+\nu)}
 {(\sin\epsilon+k\cos\nu)/a+(\cos\epsilon+k\sin\nu)/b}.
$$
这里须沿用同一固定算术窗的增益下界。 [联合判别界与等号见证](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7307504190)

### 用圆周短弧距离衡量分辨率 {#ou-native-circular-resolution}

现在只要求区分两条允许弧中圆周短弧距离至少为 $h$ 的相位对，其中 $0<h\le\pi$。跨提升的最小得分差由同一端点的两个相反提升达到。它们的圆周距离是 $\pi$，所以删去距离小于 $h$ 的跨提升相位对，最小差仍相同。如果 $d\cdot v$ 在某处为零，那个相位及其相反提升也仍在检验范围内。

因此 $h\le2\epsilon$ 时，圆周距离的精确阈值就是上面的四点凸包界。当 $2\epsilon<h\le\pi$ 时，只有跨提升相位对达到目标距离。令 $V_\pm=v(\theta\pm\epsilon)$，两端凸组合的加权范数给出恒定阈值
$$
\delta<\frac{L}{2}\min_{x\in[V_-,V_+]}\max(a|x_x|,b|x_y|).
$$
在等号处可用一对相反提升构造共报。以 $\theta=0$ 为例，超过 $2\epsilon$ 后，纯余弦给出的阈值为 $(L/2)a\cos\epsilon$。在 $h=2\epsilon$，同一提升的端点对仍须区分，前一小节的四点最小值为 $\sin\epsilon\cos\epsilon/(2\sin\epsilon/a+\cos\epsilon/b)$，严格小于 $a\cos\epsilon$。这给出 $h=2\epsilon$ 处向右的阈值跳跃。 [完整圆周阈值与端点构造](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7307864978)

### 用六十四个双侧门址安排比较权重 {#ou-native-64-label-slope-grid}

在共用标架中，从六十四个门址均匀抽取一个控制标签。标签的抽取独立于候选相位和算术得分的抽样。在斜率菱形的一条有符号边上，把 $n$ 个门址分给已选符号的余弦比较，把其余门址分给已选符号的正弦比较。得到斜率 $d(s)=(\sigma_xas,\sigma_yb(1-s))$，其中 $s=n/64$，$0\le n\le64$。对同一安排下的两项概率取差，混合基线消去。 [《量子几何》§38.18.3 的六十四个双侧旋子门址](https://github.com/the-omega-institute/trureturing-books/blob/79d3970974ce7dee229c07d4cde7ede2198725a3/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3)

设 $M$ 为上述任一角距问题的最优概率半间距。若 $M>0$，最优斜率可取在菱形边上。该边上目标函数是若干线性函数的最小值，各系数向量的范数至多为 $1$，所以目标函数关于 $s$ 的利普希茨常数至多为 $\sqrt{a^2+b^2}$。将最优权重舍入到最近的 $n/64$，权重误差至多 $1/128$。有限安排的各符号分支若都没有正间距，就取阈值为零。所得概率半间距的损失至多为 $\sqrt{a^2+b^2}/128$。由两项参考的精确共报条件，取 $a=1/2$、$b=1/4$ 时，得分误差阈值 $LM/2$ 的损失至多为 $L\sqrt5/1024$。在取向已知的单提升问题中，切向系数的范数为 $\sin(h/2)$，损失界还可乘以这一因子。若纯正弦或纯余弦在均匀安排下已最优，有限门址可精确达到该阈值。

若预先选定的标签分布距均匀分布的总变差至多为 $\tau$，所选门址集的概率至多再偏离 $\tau$。在两候选状态共用该分布时，概率半间距至多额外损失 $\tau\sqrt{a^2+b^2}$，单提升情形仍有同一个 $\sin(h/2)$ 因子。若用算术标签，抽取过程仍须独立于候选相位和算术得分的抽样，$\tau$ 则由其标签分布给出。 [有限安排和总变差界的推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7308229720)

模 $128$ 的奇素数幂也可以给六十四个门址分配控制权重。用一次线性平滑后，主特征在精确归一化中相消。冻结的经典 RH 和狄利克雷 GRH 给出 $O(X^{-1/2})$ 的附加阈值损失，其中 $X$ 为素数幂截止。 [用平滑素数幂分配门址](appendix-a-native-gate-calibration-and-clocks.md#ou-smoothed-prime-power-native-scheduling)

## 随高度收窄的费耶尔相位快门 {#ou-app-height-dependent-fejer-shutters}

`MODEL` 固定窗会使相邻时长档的方向差相消。若让相位快门随零点高度收窄，陆道公式则能分辨两种角度分辨率随零点高度提高的快门。由 [@thm-ou-ch03-imported-rh]，非平凡零点的实部均为 $1/2$。取其正纵坐标 $\gamma\le T$，按解析重数计数，原总体中的各次出现等权。固定素数 $p$，令 $\theta_\gamma=\gamma\log p$，钟读数为 $b_\gamma=\gamma/(\gamma^2+1/4)$。在高度区间 $[2^k,2^{k+1})$ 内令 $M=\max(1,\lfloor c\log(2^k)\rfloor)$。给定高度后，在圆上按归一化到积分为一的 $M$ 阶费耶尔核抽取独立角噪声 $U$，只保留 $\cos(\theta_\gamma+U)>0$ 的记录。记 $B_0(T)$ 为全部记录的钟均值，$B_+(T)$ 为按此机制条件化后的总体均值。若 $0<c<2/\log p$，则

$$
T(B_+(T)-B_0(T))=-\pi A+2\pi D\,\frac{\log\log T}{\log T}+O_{p,c}(1/\log T),\qquad
A=\frac{2\log p}{\pi^2}\arctan r,\quad D=\frac{2\log p}{\pi^2 c}\frac{r}{1+r^2},\quad r=p^{-1/2}.
$$

`ARGUED` 素数 $3$ 给出极限 $-\pi A\approx-0.3662041$。若用积分归一的平方费耶尔核并取 $0<c<1/\log p$，极限相同，余项为 $O_{p,c}(1/\log T)$。差别来自符号函数的奇次谐波。普通核将第 $m$ 项乘以 $(1-m/(M+1))_+$，其中 $x_+=\max(x,0)$。对下端为 $V$ 的每个倍频程（含截于 $T$ 的末段），在 $p^m$ 处用一致陆道公式，素数项带有 $r^m$ 因子。谐波至多取到 $M$（普通核）或 $2M$（平方核）。给定的 $c$ 使 $p^{m/2}$ 连同对数因子可由 $O_{p,c}(V^{1-\eta})$ 控制，取某一 $\eta>0$ 即可对该段全部谐波求和。由 $\sum_{m\ {\rm odd}}(-1)^{(m-1)/2}r^m/m=\arctan r$ 得主项，乘子的线性损失给出 $D$。令 $n=M+1$、$u_j=(1-|j|/n)_+$。平方核的乘子是归一化自相关 $J_m=\sum_j u_j u_{j-m}/\sum_j u_j^2$。把 $u_j-u_{j-m}$ 写作 $m$ 个一阶差分之和，应用柯西不等式，再代入 $\sum_j(u_{j+1}-u_j)^2=2/n$ 与 $\sum_j u_j^2=(2n^2+1)/(3n)$，得到 $0\le1-J_m\le3m^2/(2(M+1)^2+1)$，因此这一次损失从二阶起算。再按 $b_\gamma$ 分部求和就得到上述两个误差阶。[一致陆道公式，引理 1](https://arxiv.org/abs/math/0405459) · [两个符号噪声模型的钟差推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297275307)

快门的宽度决定哪些谐波进入平均值。取素数 $2$ 的一个固定带宽算例，设 $H=2^{208}$，对 $H<\gamma\le2H$ 的正零点纵坐标按解析重数计数，每次出现的权重为 $2\pi/H$。在相位 $\phi=4\gamma\log2\bmod 2\pi$ 上，未知快门 $f$ 非负，阶数至多 $22$，哈尔均值为一。只用一个固定位置，第一谐波读数可以为零。让同一快门在位移 $0$ 和 $\pi$ 处等量曝光，各通道保持同一复增益和相位原点，先平均按 $e^{i\phi}$ 读出的复数再取模。这样只保留 $f$ 的偶次系数。沿用经典 RH，用尖截断陆道和控制各谐波，再把平均后的快门分解成 $e^{2i\phi}$ 的多项式的模平方。所得 $12\times12$ 托普利茨矩阵给出下界，乘增益与曝光量之前，第一谐波读数的模总大于 $0.00427134$。与同尺度下的未加权计数相比，计数的最坏绝对偏差从约 $0.454$ 降至约 $0.0893$。 [尖截断陆道估计](appendix-c.md#尖截断的陆道和)

在圆腰面上，直路 $e_3\to e_2$ 与折路 $e_3\to e_1\to e_2$ 的端点和计数相同。平行输运把共同初始切向 $e_2$ 分别送到 $-e_3$ 和 $-e_1$，沿 $2e_1+e_3$ 所在直线的平方投影分别为 $1/5$ 和 $4/5$。两路共用快门、探测器、曝光量和参考增益，模型把参考读数的模乘以该投影作为记忆读数的模。曝光量与参考增益模都为一时，每项记忆读数的绝对误差至多为 $0.00128140$ 仍可辨路。若把记忆线改为 $e_1+e_3$ 所在直线，两路的平方投影都是 $1/2$。 [腰面的平行输运](appendix-a-actual-body-transport.md#ou-waist-central-refinement) · [有限维证书与误差单位](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7321716265)

若以每次制备的交换总变差衡量辨路能力，局部相位还可用来[擦除最坏有符号差为负的记录](appendix-g-fixed-clock-shutters.md#ou-prime-phase-signed-exchange-shutter)。在已知的正零点高度上，若最初三个不同高度的概率都为正，比较共用高度与独立重抽所得的正弦、余弦读数，则任一开延迟区间上的精确有向协方差都能[确定各高度的概率](#ou-app-two-axis-weight-recovery)。

## 有限曝光如何辨认斜时钟的反射负值？ {#ou-tilted-zero-reflection-shutters}

取[斜时钟上的零点读数](appendix-a-transfer-spectrum.md#ou-same-tilt-zero-reflection) $G_r(t)=\sum_j p_j e^{-h_jt}\cos(rh_jt)$，其中 $h_j$ 是按升序排列的不同绝对零点高度，$p_j$ 是相应概率。反射矩阵把两次曝光时间之和代入同一只钟。

把同一只钟向实时方向倾一点，会怎样改变反射读数？取斜率 $r>0$，把实部钟速归一为一，令 $G_r(t)=\Re L((1+ir)t)$。记 $h_1<h_2$ 为最低两个不同的绝对零点高度，$p_1$ 为最低层的全部概率。若在反射的两端使用相同斜率，则在单个时刻 $t/2$ 就可能读到负的对角元。取 $t=(2k+1)\pi/(rh_1)$，最低层贡献 $-p_1e^{-h_1t}$，其余各层的总绝对值至多为 $(1-p_1)e^{-h_2t}$。当 $(h_2-h_1)t>\log((1-p_1)/p_1)$ 时，最低层决定负号。对同样的复时间 $z_j=(1+ir)t_j$，一端取共轭得到的 $L(\bar z_i+z_j)$ 却是向量 $(\sqrt{p_\lambda}e^{-\lambda z_j})_\lambda$ 的 Gram 矩阵。两种配对可以用同一份真实零点谱实现。

小倾角时，单点的反射负值极难测出。定义 $N(r)=\sup_{t\ge0}[-G_r(t)]_+$。令 $x=r h_1t$，最低层的最深负值在 $x_r=\pi/2+\arctan r$，其深度为 $p_1r e^{-x_r/r}/\sqrt{1+r^2}$。取 $\pi h_1/(2h_2)<\beta<\pi/2$。在 $x\ge\beta$，其余谱层的贡献至多为 $(1-p_1)\exp[-h_2\beta/(h_1r)]$，比上述深度低阶。在 $x\le\beta$，最低层的余弦至少为 $\cos\beta>0$，故在充分大的固定时刻以后支配余项。在剩余的有界时间区间，$|G_r(t)-L(t)|\le r/e$ 来自 $ye^{-y}\le1/e$，而 $L(t)$ 有严格正的下界。于是 $N(r)\sim(p_1/e)r\exp[-\pi/(2r)]$。用[局部素数幂读数的零点权重](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#ou-local-prime-power-recovery)，$p_1\approx0.21644665$。在 $x_r$ 处，$r=1/8$ 的读数约为 $-3.47619\times10^{-8}$，$r=1/16$ 时约为 $-6.04854\times10^{-14}$。两处数字都计入了未列出零点的误差。[全时段推导与谱尾区间界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297727536)

能否在三个原始读数都为正时辨认这种倾斜？**ARGUED。** 固定两次观测的间隔 $d>0$。令 $u=2s$，在 $s,s+d$ 读取同号反射矩阵，其三项为 $A=G_r(u)$、$B=G_r(u+d)$、$C=G_r(u+2d)$。写 $g=h_2-h_1$，$p_2$ 为第二个不同高度的总质量。行列式 $AC-B^2$ 首次变负的谱时间下确界为

$$
u_c+o(1),\qquad u_c=\frac{2\log(1/r)+\log\!\left[p_2(1-e^{-gd})^2/(p_1(h_1d)^2)\right]}{g},\qquad r\downarrow0 .
$$

把三个读数分别除以最低层的衰减因子 $p_1e^{-h_1(u+kd)}$，$k=0,1,2$。归一行列式中的最低层贡献恰为 $-\sin^2(rh_1d)$，前两层的交叉项在 $u=u_c+O(1)$ 为 $(p_2/p_1)e^{-gu}[(1-e^{-gd})^2+o(1)]$。正负两项相抵的时间因而只按 $\log(1/r)$ 增长。这个窗口内 $A,B,C$ 仍全为正。若 $AC<B^2$，使三项相容于任何实半正定矩阵所需的最小逐项改变量恰为 $(B^2-AC)/(A+2B+C)$。将两对角元同时上调并将非对角元下调同一数值即可取到。以 $d=1/h_1$、$r=1/16$ 为例，在 $s\approx0.23546938$ 读一次、过 $d$ 再读一次，此逐项距离约为 $3.31833\times10^{-8}$。[首次负行列式的界与全谱复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7298048267)

增加到 $m$ 个等距快门时，哪些谱层决定可见精度？固定 $m\ge2$ 与 $d>0$，令 $z_j=e^{-h_jd}$。取次数小于 $m$ 的实多项式 $P_m$，使它在 $z_1,\ldots,z_{m-1}$ 处为零，在 $z_m$ 处为一。它可以直接作为快门读数的线性组合。记 $g_m=h_m-h_1$、$b=h_1d z_1P'_m(z_1)$。由这些时刻组成的反射矩阵首次失去半正定性的谱时间为下确界

$$
u_m+o(1),\qquad u_m=\frac{2\log(1/r)+\log[p_m/(p_1 b^2)]}{g_m}.
$$

在 $r=0$ 时，该组合消去最低的 $m-1$ 层。稍微倾斜时，最低节点移到 $z_1e^{-irh_1d}$，原来的单根留下一个一阶虚部。在同号反射的二次型里，这个虚部给出二阶负项，与第 $m$ 个高度的正质量竞争。在 $u=u_m+y$ 固定 $y>0$，矩阵到半正定读数的最小逐项距离渐近于 $p_me^{-h_m u}(e^{g_my}-1)/P_m(-1)^2$。分母来自 $P_m$ 的系数绝对值之和的平方，它计入线性组合对原始测量误差的放大。以实际零点为输入，二、三、四个快门的逐项距离依次按 $r$ 的幂次衰减，相应指数约为 $6.10457$、$4.59922$、$3.73537$。[插值基推导与三份实际零点矩阵](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7298227612)

`CERT` 加一张快门后，整场测量会更早结束吗？取 $r=1/16$、$d=1/h_1$，让每道经门增益标定后的谱读数的绝对误差至多为 $3\times10^{-8}$。两时刻试验在 $0.45108876<u<0.45109176$ 之间首次能保证每份报告矩阵都有负方向；三时刻的对应区间为 $0.15952<u<0.159533$。末次曝光发生在 $u/2+(m-1)d$，三时刻把它从约 $0.29629$ 提前到约 $0.22126$ 个谱时单位。此时五道单独读数均为正。区间下端以前可用同一交替符号扰动得到正定报告；在上端，固定三项线性组合的负余量超过全部容许读数误差。实际原生门的等步时钟另需谱时标定。泰卦 $q\mapsto vqv$、$v=(1+i+j+k)/2$ 在 $2d,3d,4d$ 的同号反射实验还能容许 $7\times10^{-8}$ 的共同偏差，条件是每步标定为 $d$，且读头保留共享高度的相位和。[全谱早期时间覆盖、原生门时刻与误差复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7300362850)

`ARGUED / CERT` 在泰卦地址 30 的等步时钟上，$2d,3d,4d$ 三次曝光可以共用同一个相位读头。若偏置的绝对值至多为 $7\times10^{-8}$，五道归一化读数各有至多 $3\times10^{-8}$ 的绝对误差，则保证报告仍有负方向的共同相位半宽临界值介于 $0.00844789042$ 与 $0.00844789046$ 弧度之间。若两次曝光在第 $n_i,n_j$ 拍，则共享零点高度 $h$ 的相位和为 $(n_i+n_j)dh/16$。每一对的相位和都只加一次共同偏移 $\phi$，理想读数为 $H_{ij}=\sum_h p_h e^{-(n_i+n_j)dh}\cos((n_i+n_j)dh/16+\phi)$。因此只需在最坏相位上检验一个三阶行列式。若用 Lipschitz 上界 $|\Delta G_k|\le\delta L(kd)$ 分别包住每道误差，其中 $L(kd)=\sum_j p_j e^{-h_jkd}$，这个保守估计认证的相位半宽约为 $2.08\times10^{-6}$ 弧度。[共同相位、最早整数快门与全谱复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7301004774)

对三个曝光时刻，六个对称矩阵端口各给一份原始 ADC 报告 $g_{ij}(H_{ij}+b)+\eta_{ij}$，其中 $H_{ij}$ 是理想读数，$g_{ij}$ 是两端投影振幅的乘积。共同偏置在衰减前满足 $|b|\le7\times10^{-8}$，衰减后的端口误差彼此独立可变，满足 $|\eta_{ij}|\le3\times10^{-8}$。从单位四元数 $q_0=1$ 开始，反复施加地址 30 的 $q\mapsto vqv$。取归一化四元数 $q_n$ 在 $\operatorname{span}_{\mathbb R}\{1,i\}$ 上的投影功率 $\kappa_+(q_n)$，两端投影振幅取正平方根。这样，第 1、2、3、4 拍的投影功率依次为 $1/2,1/2,1,1/2$。因此取第 1、2、4 拍曝光时，六个 $g_{ij}$ 均为 $1/2$，反校准使端口误差加倍。同一组 $2d,3d,4d$ 快门在零相位就能得到正定报告，即使延迟 $6d$ 的两个端口都准确也是如此。改在 $d,2d,4d$ 曝光，保证负方向的共同相位半宽临界值介于 $0.194564$ 与 $0.194567$ 弧度之间。这是三次不同非负整数曝光中最早能保证分辨的末次时刻。[原始端口、投影增益与最早快门](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7302184738)

## 从有向协方差恢复正高度的概率 {#ou-app-two-axis-weight-recovery}

`ARGUED` 设 $\mu=\sum_jp_j\delta_{g_j}$ 是不同正零点高度上的概率律，$g_1<g_2<\cdots$，且 $p_1p_2p_3>0$。同一时延下，共用高度减去独立重抽给出 $\sin(tG),\cos(tG)$ 的协方差块。写 $m(t)=\mathbb E e^{itG}$，将 $e^{itG}=\cos(tG)+i\sin(tG)$ 的中心化值平方再取均值，得

$$
\begin{aligned}
D(t)&=C_{cc}-C_{ss}+i(C_{sc}+C_{cs})\\
&=m(2t)-m(t)^2=\int e^{itx}\,d\nu(x),\\
\nu&=(g\mapsto2g)_*\mu-\mu*\mu .
\end{aligned}
$$

两个概率测度之差满足 $\|\nu\|_{\mathrm{TV}}\le2$。它在不同高度之和 $g_i+g_j$ 处有系数 $-2p_ip_j$，条件是没有其他无序高度对（含两个相同高度）给出这个和。前三个高度的两两和满足这一条件，间隔界见下文。令 $B_{ij}=-\nu(\{g_i+g_j\})$。用 $B_{12}B_{13}/B_{23}=2p_1^2$ 取正根求出首权。对于 $n>1$ 令 $\sigma=g_1+g_n$。除 $(1,n),(n,1)$ 外，凡和为 $\sigma$ 的有序对，其两指标都小于 $n$。而 $\sigma/2<g_n$，故它上面的质量也已知，包括其并非零点高度时取零这一情形。于是可以递推

$$
2p_1p_n=\mu(\{\sigma/2\})-
\sum_{\substack{i,j<n\\g_i+g_j=\sigma}}p_ip_j-\nu(\{\sigma\}).
$$

任意非空开时延区间上的精确复数 $D$ 已确定这个递推的输入。若两组读数在该区间相同，则对应的有符号测度 $\nu_1,\nu_2$ 之差的傅里叶变换在该区间为零。由于支撑在正半轴，该变换在上半平面全纯，且连续到实轴。沿零值区间作 Schwarz 反射，恒等定理给出上半平面处处为零。由边界连续性及有限测度傅里叶变换的唯一性，得 $\nu_1=\nu_2$。再用递推得到两种制备的概率律相同，即 $\mu_1=\mu_2$。这一步的前提是整个开区间上的精确读数。

**有限时延能分开哪些谱线？** 利用 $D(-t)=\overline{D(t)}$，在 $0\le t\le T$ 的有向观测已够计算下式。设 $d>0$ 是目标频率 $\sigma$ 到其他可能谱线距离的下界。三角窗使频率 $x$ 的线乘上 $\operatorname{sinc}^2(T(x-\sigma)/2)$，其中 $\operatorname{sinc}(u)=\sin(u)/u$ 且 $\operatorname{sinc}(0)=1$。由总变差界可得

$$
\begin{aligned}
A_T(\sigma)&=\frac1T\int_{-T}^T(1-|t|/T)e^{-i\sigma t}D(t)\,dt,\\
|A_T(\sigma)-\nu(\{\sigma\})|&\le\frac{8}{T^2d^2}.
\end{aligned}
$$

若平均系数本身的测量误差至多为 $\eta$，取其实部再取负作为 $B_{ij}$ 的估计，误差至多为 $\eta+8/(T^2d^2)$。

`CERT` 用 FLINT 3.6.0 的 `acb_dirichlet_hardy_z_zeros` 从索引 $1$ 起以 $128$ 位精度计算 $129$ 个球区间，将第 $j$ 个球的中点舍入至小数点后 $18$ 位，记为 $r_j$。算例的输入为 $I_j=[r_j-10^{-18},r_j+10^{-18}]$（$1\le j\le129$）。这些区间在 $(0,285)$ 内两两不交，用 `acb_dirichlet_hardy_z` 以相同精度验证每个区间两端的 Hardy $Z$ 函数符号相反。`acb_dirichlet_zeta_nzeros` 以相同精度验证按解析重数计的 $N(285)=129$，因此每个 $I_j$ 恰含一个单零点的高度 $g_j$，并穷尽 $285$ 以下的正零点。[FLINT 3.6.0](https://github.com/flintlib/flint/releases/tag/v3.6.0)

以这些已验证的区间为输入，对前 $128$ 个高度组成的所有无序对（含重复高度）作区间比较，每次排除目标高度对本身。目标 $g_1+g_2,g_1+g_3,g_2+g_3$ 到其他高度对之和的距离分别大于 $3.98881,2.89849,1.03688$。在目标 $g_1+g_j$（$2\le j\le128$）中，最小间隔落在 $(0.00036042417546,0.00036042417548)$，出现在 $g_1+g_{115}$ 与 $g_{42}+g_{52}$ 之间。任何含第 $129$ 个或更高高度的和至少为 $g_1+g_{129}$，它与上述任一目标的距离都至少为 $g_{129}-g_{128}>1.62477$，比算得的最小间隔大三个数量级以上。对前三个高度的两两和，$g_1+g_{129}$ 也比有限搜索所得的最近谱线更远。

在第一 Li 制备下，由前 $128$ 个零点的单重性，$p_j=1/[W(g_j^2+1/4)]$（$1\le j\le128$），其中 $W=1+\gamma_E/2-\log(4\pi)/2$。取 $T=10^7$、$\eta\le10^{-6}$。对首权公式中的 $B_{12},B_{13},B_{23}$，分别用 $d=3.98881,2.89849,1.03688$ 计算各自的误差界 $\eta+8/(T^2d^2)$。把分子的两条振幅各减去其误差界、分母的振幅加上其误差界，即得 $\widehat p_1$ 的正下界。反向取端点给出上界。以 $128$ 位精度用上述零点区间计算端点，得 $|\widehat p_1-p_1|<1.42\times10^{-5}$。对 $2\le j\le128$，以 $\widehat p_j=\widehat B_{1j}/(2\widehat p_1)$ 求其余概率。计算各 $B_{1j}$ 的误差界时统一取 $d=0.00036042417546$，将所得 $\epsilon=\eta+8/(T^2d^2)$ 代入 $|\widehat p_j-p_j|\le(\epsilon/2+p_j|\widehat p_1-p_1|)/\widehat p_1$。用未取整的首权区间及 $p_j\le p_2$，所得各误差均小于 $1.02\times10^{-5}$。

若前三个权重没有共同的正下界，就能找到两列制备，使读数越来越近而概率律仍相距很远。取只占前两个高度、质量分别为 $q,1-q$ 的概率律，其中 $0<q<1/2$。交换两权，所有有向协方差仍相同，因为两点律的协方差块等于 $q(1-q)$ 乘两读数之差向量的外积。将两律各乘 $1-\delta$，分别补上同一份质量为 $\delta$ 且在其余每个高度都为正的尾部。因正弦和余弦有界，两组协方差曲线之差随 $\delta\downarrow0$ 一致趋于零，而两概率律的总变差距离趋于 $1-2q$。 即使单对读数在某一时延失去方向，两个探头共用高度仍可通过正弦方差分辨两路。[盲时延处的定向参照](appendix-d-agreement-counts-and-height-reuse.md#ou-blind-delay-shared-reference)

### 登记高度箱的功率读数与素数 2 附近的相位读数 {#ou-registered-height-four-shutters}

绝对高度登记使两组功率读数能区分上升与下降权重。 素数 $2$ 附近的半档偏移提供相位读数。两对交点中点之差还能消去共同的失谐偏置。 [测量条件与误差界](appendix-a-prime-weights-at-critical-bandwidth.md#ou-registered-height-four-shutters-details) 若只问零点是否恰在右端，以及在那里有多少重，可以把[同频的右闭与开带相干相减](appendix-g-fixed-clock-shutters.md#ou-coherent-landau-endpoint-multiplicity)，利用[经典黎曼猜想的冻结定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)给出的临界线定位，采用上升锥窗并分别制备以上段右端为共同上端的右闭带与开带，在截断配准、端点相位已知且参考场、功率误差、载波失配都满足所引计算的条件时，六项功率便可恢复端点重数。


## 正高度 Li 权的双轴读数 {#ou-app-li-two-axis}

### 相位支撑、平面秩与近返 {#ou-app-li-two-axis-rank}

沿用正文的有向读数模型。取固定右手正交标架，先绕 $x$ 轴转 $tG_1$，再绕 $y$ 轴转 $tG_2$。两种制备分别共用一次高度和按同一边缘律独立重抽。各不同高度的概率为 $p_\gamma=n_\gamma w_\gamma/Z$，其中 $n_\gamma$ 是解析重数，$w_\gamma\ge0$ 且 $Z=\sum_{\gamma>0}n_\gamma w_\gamma$ 满足 $0<Z<\infty$。连续转角和联合抽样是 `MODEL` 输入。[素数频率与时钟筛选](ch03-s04-s04-prime-frequency-clock-filters.md)

`ARGUED` 记 $u_\gamma=(\sin(t\gamma),\cos(t\gamma))^{\mathsf T}$、$\mu=\mathbb E u_G$。旋转均值差只有输出 $(x,z)$、输入 $(y,z)$ 的块 $C(t)=\mathbb E[u_Gu_G^{\mathsf T}]-\mu\mu^{\mathsf T}$ 可能非零。对任意平面向量 $v$，有 $v^{\mathsf T}C(t)v=\operatorname{Var}(v^{\mathsf T}u_G)$。非零 $v$ 落在核内恰当所有正概率相位点都在同一条垂直于 $v$ 的直线上。直线与圆至多相交于两点。因此一个、恰好两个、至少三个不同相位分别给出秩 $0,1,2$，有限或可数窗口均适用。不同高度也会在 $t(\gamma_i-\gamma_j)\in2\pi\mathbb Z$ 时相位重合。完整三维矩阵的输入 $x$ 轴恒在核内。

设 $\lambda_-\le\lambda_+$ 为 $C(t)$ 的两个特征值，也是该块的奇异值。对任一单位输入 $v$，若 $C(t)v\ne0$，沿 $C(t)v$ 的单位方向分析，可得最大绝对均值差 $\|C(t)v\|$。取所有平面单位输入的最小值就得到 $\lambda_-(t)$。正文的反相两点窗在最佳有向分析轴上的逐次投影为 $+1$ 或 $-1$。在这个算例中，两种制备若先逐次平方再平均，都会读到 $1$。

**三角面积下界。** 枚举正概率高度，简记 $u_i=u_{\gamma_i}$、$p_i=p_{\gamma_i}$，以 $A_{ijk}$ 表示三相位点围成的面积。令 $b_i=(1,u_i^{\mathsf T})^{\mathsf T}$。增广二阶矩 $\sum_i p_i b_i b_i^{\mathsf T}$ 的左上角为 $1$，对应的 Schur 补为 $C(t)$。有限头部的增广矩是以 $\sqrt{p_i}\,b_i$ 为列的矩阵与其转置的乘积。Cauchy–Binet 公式把行列式展开为各三列子式的平方和。对可数窗口，有限头部用原概率求和，逐项逼近完整矩阵，右侧非负项也单调求和。于是

$$
\begin{aligned}
\det C(t)&=\sum_{i<j<k}p_i p_j p_k(2A_{ijk})^2,\\
\operatorname{tr}C(t)&=1-\|\mu\|^2\le1.
\end{aligned}
$$

因 $\lambda_+\le1$，由 $\det C=\lambda_-\lambda_+$ 得 $\lambda_-\ge\det C$。保留任一三角形即得 $\lambda_-(t)\ge p_i p_j p_k(2A_{ijk})^2$。若报告块的算子范数误差至多 $\eta$，奇异值的极值刻画与三角不等式给出两个奇异值各自的偏差至多 $\eta$。若每一项由两个绝对误差各至多 $\varepsilon$ 的坐标均值相减而来，Frobenius 范数至多 $4\varepsilon$，可取 $\eta=4\varepsilon$。

**有理相位算例。** 取三组 $(p_i,\cos(t\gamma_i),\sin(t\gamma_i))$ 为 $(1/2,1,0)$、$(1/3,0,1)$、$(1/6,3/5,4/5)$。这些是合成相位。共用时只取三个配对 $(i,i)$，独立时取九个有序配对 $(i,j)$，相应权为 $p_i$ 和 $p_i p_j$。按 $R_yR_x$ 的顺序，每个配对在指定块上贡献 $u_j u_i^{\mathsf T}$。三项共用给出 $\mu=(7/15,3/5)^{\mathsf T}$ 和二阶矩 $\left(\begin{smallmatrix}11/25&2/25\\2/25&14/25\end{smallmatrix}\right)$，九项独立之和为 $\mu\mu^{\mathsf T}$。相减得

$$
C=\begin{pmatrix}2/9&-1/5\\-1/5&1/5\end{pmatrix},
\qquad \det C=\frac{1}{225}.
$$

三角形的两倍面积为 $2/5$，代入面积公式也得到 $1/225$。若把第三个相位改成第一个，保持三项概率，块变为 $\frac29\left(\begin{smallmatrix}1&-1\\-1&1\end{smallmatrix}\right)$，沿 $(1,1)^{\mathsf T}$ 的输入对所有分析轴均无差异。若三相位全相同，块为零。

**实际正零点高度。** 固定 $t>0$。对 $k=1,2$，令 $x=e^{kt}$。附录 C.1 的闭端点 Landau 界给出按重数的 $\sum_{0<\gamma\le T}x^\rho=O_x(T)$。最近素数幂项所含的积分模长至多 $T$，包括 $x$ 本身是素数幂的情形。由冻结的临界线定理 [@thm-ou-ch03-imported-rh]，$x^\rho/\sqrt{x}=e^{ikt\gamma}$。再除以 $N(T)\sim T\log T/(2\pi)$，两个经验 Fourier 模式都趋于零。因此按高度计重取平均时，正弦和余弦的一阶矩趋于零，平方矩各趋于 $1/2$，交叉矩趋于零。经验协方差趋于 $I_2/2$。若全谱只有至多两个相位，所有这些有限协方差的行列式都为零，与极限矛盾。这里使用计数概率来证明相位至少有三个。制备窗对每个不同实际正高度赋严格正权，保证这些相位在实验模型中也有正概率。[闭端点 Landau 和](appendix-c.md#尖截断的陆道和) · [零点计数](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)

也可以从素数幂的斜率跃量独立排除有限相位。取第一 Li 权的余弦读数 $F(y)=W^{-1}\sum_{\gamma>0}n_\gamma\cos(y\gamma)/(\gamma^2+1/4)$，其中 $W$ 是这组正高度权的总质量。由共轭配对，积分显式公式给出 $2W e^{y/2}F(y)=U(e^y)-\log(2\pi)+\mathrm{trivialT}(y)$（$y>0$）。临界线上没有零高度项，因为交错级数 $\eta(1/2)$ 为正且 $\zeta(1/2)=\eta(1/2)/(1-\sqrt2)$。从 $U(x)$ 的局部折线项 $\sum_{n\ge2}(\Lambda(n)/n)(x-n)_+$ 可见 $F$ 在 $\log p$（$p$ 为素数）处的右导数减左导数为 $\log p/(2W\sqrt p)$。离开素数幂的对数时，正半轴上的 $F$ 局部解析。[余弦读数的局部推导](#ou-app-li-two-axis-prime-two) · [冻结的积分显式公式](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula)

若 $t\gamma$ 只取有限个圆周相位 $\theta_i$，置 $P(z)=\prod_i(z^2-2\cos(\theta_i)z+1)=\sum_{j=0}^d P_j z^j$。每个正负频率的平移乘子 $e^{\pm it\gamma}$ 都是 $P$ 的根。由绝对收敛，$\sum_{j=0}^d P_j F(y+jt)=0$。从有限个有理数 $e^{jt}$（$1\le j\le d$）的既约分子、分母的素因子之外选取素数 $p$。若 $e^{jt}$ 无理，则 $p e^{jt}$ 无理。若它是既约分数 $a/b$，$b>1$ 时乘 $p$ 后仍非整数，$b=1$ 时 $a>1$ 且乘 $p$ 后至少有两个不同素因子。因此 $y=\log p$ 处只有零位移项有导数跃量。它的系数 $P_0=1$，与恒等式矛盾。第一 Li 窗在此充当证明实际算术谱相位支撑的工具。满秩结论适用于任何覆盖同一正高度谱的严格正权有限质量窗。

**紧区间与任意晚的近返。** 有界三角函数和 $\sum_\gamma p_\gamma=1$ 保证 $C(t)$ 连续。固定全支撑窗后，$\lambda_-(t)>0$ 在非空紧区间 $K\subset(0,\infty)$ 上取得正最小值。第一 Li 窗 $w_\gamma=(\gamma^2+1/4)^{-1}$ 满足这些条件，由 $N(T)=O(T\log T)$ 分部求和可得有限质量。

考察晚时刻度时，给定 $B>0$，取整数 $M>B$ 和有限非空头部 $I$，令 $\tau=\sum_{\gamma\notin I}p_\gamma$。给定整数 $Q\ge2$，将 $0$ 到 $Q^{|I|}$ 的各个整数倍向量 $(M\gamma/(2\pi))_{\gamma\in I}$ 取逐坐标小数部分，放进单位立方的 $Q^{|I|}$ 个小盒。同盒中两向量的倍数之差给出 $1\le q\le Q^{|I|}$。取 $t=Mq$，头部每一项的弦长 $|e^{it\gamma}-1|$ 至多 $2\pi/Q$。均值使到常向量的期望平方距离最小，因此

$$
\begin{aligned}
0\le\lambda_-(t)\le\lambda_+(t)
&\le\operatorname{tr}C(t)\\
&\le\mathbb E\|u_G-(0,1)^{\mathsf T}\|^2\\
&\le(1-\tau)(2\pi/Q)^2+4\tau.
\end{aligned}
$$

任给 $\varepsilon>0$，取头部使 $\tau<\varepsilon/8$，再选 $Q$ 使 $(2\pi/Q)^2<\varepsilon/2$，即得 $t>B$ 且两个奇异值同时小于 $\varepsilon$。这一步只用可数离散概率窗。它控制的总迹就是两个相位坐标的方差之和。实际谱的全支撑窗还保证每个正刻度的分辨严格非零。

### 短时矩阵与移动截止 {#ou-app-li-two-axis-short-time}

`ARGUED` 沿用前文的旋转顺序。在固定右手正交标架中，先主动绕 $x$ 轴转 $tG_1$，再绕 $y$ 轴转 $tG_2$。共用与独立抽样下，各臂的边缘律均为全体正零点纵坐标的 Li 权 $n_\gamma/[W(\gamma^2+1/4)]$。第一步的 $z$ 分量是 $y\sin(tG_1)+z\cos(tG_1)$，再乘 $\sin(tG_2)$ 或 $\cos(tG_2)$ 便得到进入输出 $x$ 或 $z$ 的项。单臂项在相减时抵消，独立抽样使乘积的期望分解。因此共用减独立的子块为 $C(t)=\operatorname{Cov}(f(tG),f(tG))$，其中 $f(u)=(\sin u,\cos u-1)^{\mathsf T}$。把余弦坐标平移一个常数，协方差保持原值。[素数频率与时钟筛选](ch03-s04-s04-prime-frequency-clock-filters.md)

由 [@thm-ou-ch03-imported-rh]，$\rho=1/2+i\gamma$，于是 $\rho(1-\rho)=\gamma^2+1/4$。在实轴上，$\eta(1/2)=\sum_{j\ge1}(-1)^{j-1}j^{-1/2}>0$，因为交错级数的前两项之和为正且后续成对项亦为正。由 $\zeta(1/2)=\eta(1/2)/(1-\sqrt2)$ 排除零高度。共轭配对和全谱求和给出 $2W=M=2+\gamma_E-\log(4\pi)$。以下计数 $N(X)=\sum_{0<\gamma\le X}n_\gamma$ 始终包含解析重数与上端点。[全谱系数和](https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Weil/Mertens/IntegratedExplicit/ActualZeroLaplace.lean#L217-L225) · [黎曼–冯·曼戈尔特计数](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)

由 $N(X)\sim X\log X/(2\pi)$ 部分求和，得到 $0<W<\infty$，并对充分大的 $X$ 有

$$
\mathbb E[G;G\le X]=O(\log^2 X),\qquad
\mathbb E[G^2;G\le X]=O(X\log X),\qquad
\Pr(G>X)=O(\log X/X).
$$

取 $L=\log(1/t)$。用 $|\sin u|\le\min(|u|,1)$、$|1-\cos u|\le\min(u^2/2,2)$ 在 $G=1/t$ 处分开求和，可得 $\mathbb E|f_1(tG)|=O(tL^2)$、$\mathbb E|f_2(tG)|=O(tL)$，因而中心化的均值外积为 $o(t)$。在任一固定区间 $(u,v]$（$0<u<v$）上，$t[N(v/t)-N(u/t)]/L\to(v-u)/(2\pi)$。在这样的紧区间内乘以 Li 权后，$tG$ 的分布除以 $tL/(2\pi W)$，弱收敛到密度 $du/u^2$。

写 $K(u)=f(u)f(u)^{\mathsf T}$。它在零附近逐项为 $O(u^2)$，在无穷端有界。借助上述矩与尾质量界，归一化后 $0<u\le\delta$ 的贡献的极限上界为 $O(\delta)$，$u>R$ 的为 $O(1/R)$。因此全谱极限为 $\int_0^\infty K(u)\,du/u^2$。由 $\int_0^\infty(1-\cos(cu))\,du/u^2=\pi|c|/2$ 得两条对角积分均为 $\pi/2$。这个积分恒等式可将 $1/u^2$ 写作 $\int_0^\infty v e^{-vu}\,dv$，再积分得到 $\int_0^\infty c^2/(v^2+c^2)\,dv$（$c=0$ 时原积分为零）。非对角元的分子为 $\sin(2u)/2-\sin u$。分部积分后得到 $\int_0^\infty(\cos(2u)-\cos u)\,du/u$。在 $[\epsilon,R]$ 上换元，差化为 $[R,2R]$ 与 $[\epsilon,2\epsilon]$ 上两段余弦积分之差，分别趋于 $0$ 与 $\log 2$。

计数余项还给出正文所用的 $O(1/L)$。取 $N_*(x)=x[\log(x/(2\pi))-1]/(2\pi)$。对 $K$ 的任一元素 $k$，以 $\gamma^{-2}$ 代替 $(\gamma^2+1/4)^{-1}$ 的总误差是 $O(t^2)$，因为 $|k(t\gamma)|\ll t^2\gamma^2$ 且 $\sum n_\gamma/\gamma^2<\infty$。对 $k(tx)/x^2$ 作 Stieltjes 分部积分。其导数在 $x\le 1/t$ 为 $O(t^2/x)$，在 $x>1/t$ 为 $O(t/x^2+x^{-3})$。由于 $N-N_*$ 在原点为 $O(x(1+|\log x|))$，在 $x\ge1$ 为 $O(\log(2+x))$，两个端点项消失，余项积分为 $O(t^2L^2)$。主项积分由 $u=tx$ 化为

$$
\frac{t}{2\pi W}\left[
L\int_0^\infty k(u)\frac{du}{u^2}
+\int_0^\infty k(u)\log\!\frac{u}{2\pi}\frac{du}{u^2}
\right].
$$

两积分均绝对收敛。中心化时减去均值外积，该项为 $o(t)$，因此得到上述误差阶。极限矩阵的特征方向 $(1,-1)$、$(1,1)$ 对应两个正特征值。等刻度的协方差半正定，矩阵极限给出两个奇异值的首阶系数。

设截止窗 $G\le B(t)$ 有正质量，记其条件协方差为 $C_{B(t)}(t)$。若 $tB(t)\to\beta\in(0,\infty]$，则接受质量趋于一，中心化仍是低阶项。有限 $\beta$ 时，可用 $\beta$ 两侧紧邻的固定端点夹住移动端点附近的质量。由极限密度在 $\beta$ 无原子，并用上述端点界，有

$$
\frac{C_{B(t)}(t)}{tL/(2\pi W)}\ \longrightarrow\
\int_0^\beta K(u)\,\frac{du}{u^2}.
$$

若 $tB(t)\to0$ 且 $B(t)\to\infty$，弦长不超过转角给出 $\|C_{B(t)}(t)\|_{\rm op}\le t^2\mathbb E[G^2\mid G\le B(t)]$，除以 $tL$ 后为 $O(tB(t)\log B(t)/L)=o(1)$。对 $B(t)$ 有界的子列可直接用 $t^2 B(t)^2$ 控制。用这两种情形处理任意子列，即得 $\beta=0$ 的零极限及固定非空窗的 $O(t^2)$ 界。

令 $H_\beta(c)=\int_0^\beta(1-\cos(cu))\,du/u^2$。有限正 $\beta$ 的两对角元之差为 $H_\beta(2)-2H_\beta(1)>0$，因为 $H_\beta(c)/c=\int_0^{c\beta}(1-\cos v)\,dv/v^2$ 在 $c>0$ 上严格递增。全谱两对角元相同。若 $tB(t)$ 不趋于无穷，它就有一条趋于有限 $\beta$ 的子列。零极限给零块，有限正极限给不等的对角元，故只有 $tB(t)\to\infty$ 能恢复全谱矩阵。

**双纵坐标窗的算例。** 取 $B=23$。证书给出前两个单零点的纵坐标范围 $\gamma_1\in[14.134724,14.134726]$、$\gamma_2\in[21.022039,21.022041]$，并确认第三个纵坐标高于 $23$。证书穷尽了 $285$ 以下的正零点，因此窗内恰有这两个单零点，$N(23)=2$。[正零点纵坐标证书](#ou-app-two-axis-weight-recovery)

对任意如此取 Li 权且重数均为一的双点窗，第一高度的条件概率为 $p=(\gamma_2^2+1/4)/(\gamma_1^2+\gamma_2^2+1/2)$（用区间中心计算得 $p\approx0.6885156$）。写 $d=f(t\gamma_2)-f(t\gamma_1)$，则 $C_B(t)=p(1-p)dd^{\mathsf T}$。在上述输入区间内，当 $t=1/32$，两个转角在第一象限，$d_1>0>d_2$，所以 $C_{12}$ 为负。当 $t=1/8$，两个转角在第二象限，$d_1,d_2<0$，所以 $C_{12}$ 为正。以所述输入为条件作区间运算，分别得到 $-0.0044069<C_{12}<-0.0044067$ 和 $0.0709476<C_{12}<0.0709480$。可在各中心转角用 23 阶 Taylor 多项式计算正弦与余弦，误差半宽取 $t10^{-6}+3^{24}/24!$，再代入 $p(1-p)d_1d_2$ 做区间乘法。因此有向交叉项可随刻度改变符号。任意固定非空窗在短时归一化下均趋于零，这一结论与本算例的数值输入无关。

### 素数 $2$ 的半时滞与两种计数对照 {#ou-app-li-two-axis-prime-two}

`ARGUED` 写 $F(y)=\mathbb E\cos(yG)$、$S(y)=\mathbb E\sin(yG)$。两级数在实轴上一致绝对收敛。对 $y>0$，在积分显式公式中合并共轭项，得到

$$
M e^{y/2}F(y)=U(e^y)-\log(2\pi)+\mathrm{trivialT}(y),\qquad
\mathrm{trivialT}(y)=\sum_{j\ge1}\frac{e^{-2jy}}{2j(2j+1)}.
$$

平凡零项及其各阶导数在 $y>0$ 的紧区间上一致收敛。在局部恢复公式中，$U$ 的铰链项 $(x-n)_+$ 的系数为 $\Lambda(n)/n$。令 $a=\log 2$。在 $a$ 处，$U(e^y)$ 的右导数减左导数为 $2\Lambda(2)/2=\log 2$。于是 $F$ 连续且在 $a$ 两边分别解析，导数跃量为 $J=\log 2/(M\sqrt2)$。在 $a/2$ 的邻域，因 $1<e^y<2$，$F$ 解析。[局部素数幂恢复](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#ou-local-prime-power-recovery) · [积分显式公式](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula)

Hilbert 核取 $1/[\pi(x-u)]$，在这一符号约定下正频率的余弦转为正弦。由于 $F$ 有界，在 $x,b$ 附近又满足 Lipschitz 条件，可使用增量形式

$$
S(x)-S(b)=\frac1\pi\operatorname{PV}\int_{\mathbb R}
F(u)\left(\frac1{x-u}-\frac1{b-u}\right)du .
$$

为证此式，先将 $1/(\pi v)$ 换成 $q_\varepsilon(v)=v/[\pi(v^2+\varepsilon^2)]$。核差绝对可积，故可对 $F$ 中的余弦逐项积分。由 Cauchy 核的傅里叶积分，$\int_{\mathbb R}q_\varepsilon(v)\sin(\gamma v)\,dv=e^{-\varepsilon\gamma}$（对称广义积分，$\gamma>0$）。于是结果为各项按 $e^{-\varepsilon\gamma}$ 阻尼的正弦增量。令 $\varepsilon\downarrow0$，右侧级数由概率总质量控制。在两个核中心分别减去当地的 $F$ 值，用局部 Lipschitz 界控制奇点，远处用 $O(|x-b|/u^2)$ 的核差，得到所写主值。

在 $a$ 附近从 $F(a+v)$ 取出 $Jv_+\mathbf1_{|v|<r}$，取 $r>0$ 足够小，只覆盖 $2$ 的对数。剩余函数在 $a$ 邻域为 $C^{1,1}$，因为两侧一阶导接合且二阶导有界。乘光滑截取后，对紧支撑的 $C^{1,1}$ 函数 $g$，Hilbert 积分可写成 $\pi^{-1}\int_0^\infty[g(x-v)-g(x+v)]\,dv/v$。由 $g'$ 的 Lipschitz 界，可在积分内求导得到连续导数。截取之外的部分远离核中心，其核导数在无穷端绝对可积，亦给 $C^1$ 增量。铰链部分在 $x=a+d$ 的主值为

$$
\frac{J}{\pi}\operatorname{PV}\int_0^r \frac{v}{d-v}\,dv
=\frac{J}{\pi}\bigl[-r+d(\log|d|-\log|r-d|)\bigr].
$$

所以 $S(a+d)-(J/\pi)d\log|d|$ 局部为 $C^1$。在 $t_0=a/2$ 附近对解析的 $F$ 用同一局部论证，得 $S$ 也为 $C^1$。投影差 $C_{12}(t)=S(2t)/2-S(t)F(t)$ 在 $d=2h$ 处只从倍频项取得奇性。于是所求系数 $\kappa=J/\pi$ 为正，附带的 $(J/\pi)h\log 2$ 并入 $C^1$ 余项。

计数对照取 $\bar N(x)=x[\log(x/(2\pi))-1]/(2\pi)+7/8$。连续对照在 $x>2\pi$ 用 $d\bar N(x)$，离散对照取上升支上满足 $\bar N(g_j)=j-1/2$ 的正中点（$j\ge1$）。两者各乘 $(x^2+1/4)^{-1}$ 后归一化为概率，计数的主项与实际谱相同，所以各自以本身的质量 $W$ 归一化时，仍有同一个短时矩阵系数。

对连续对照，其复相位均值的时间导数由振荡积分给出，除去常数因子的振幅为 $A(x)=x\bar N'(x)/(x^2+1/4)$。由于 $A(x)\to0$ 且 $A'(x)=O(\log x/x^2)$，对 $e^{itx}$ 分部积分，导数积分在任一远离零的紧时间区间上一致收敛。

对离散对照，令 $g=\bar N^{-1}$ 取上升支。除去常数因子，导数和为 $\sum_{j\ge1}b_t(j-1/2)$，其中 $b_t(u)=g(u)e^{it g(u)}/(g(u)^2+1/4)$。对应的积分经 $x=g(u)$ 换元就是连续对照的导数积分，低端的有限差异光滑。写 $x=g(u)$，由 $g'=2\pi/\log(x/(2\pi))$ 得 $g^{(j)}=O(x^{1-j}/\log^{j+1}x)$（$j=2,3,4$）。对有界时间区间，复合求导给出 $b_t'\to0$、$b_t^{(4)}=O(1/(x\log^4 x))$，二者皆对时间一致。在每个单位区间上，围绕中点作三阶 Taylor 展开，积分与中点值之差是两端一阶导数之差的 $1/24$，再加一个由区间内 $\sup|b_t^{(4)}|$ 控制的误差。求和时一阶导数项相消，只剩边界项。四阶误差的尾和可由换元 $du=\bar N'(x)\,dx$ 后的 $\int^\infty dx/(x\log^3 x)$ 控制。于是导数和在任一远离零的紧时间区间一致收敛，原相位和绝对一致收敛。因此两种计数对照的 $F,S$ 在 $t_0$ 与 $2t_0$ 附近都是 $C^1$，相应的 $C_{12}$ 在 $t_0$ 也是 $C^1$。

**双尺度读数。** 对 $h>0$ 取中心割线 $D(h)=[C_{12}(t_0+h)-C_{12}(t_0-h)]/(2h)$。实际全谱给 $D(h)-D(2h)\to-\kappa\log 2\approx-2.3411258354$，因为光滑余项的两条割线趋于同一个导数。两种计数对照的极限均为零。例如只计算上式的局部铰链贡献，取 $r=0.1$、$4h<r$，得到

$$
-\kappa\log 2+\frac{\kappa}{2}\log\!\frac{r^2-16h^2}{r^2-4h^2}.
$$

当 $h=2^{-8},2^{-12}$ 时，这一项约为 $-2.37252810,-2.34124663$。完整有限步长读数还含有光滑余项的两条割线之差。

若把实际谱限制到 $G\le T$ 后重新归一化，设遗漏质量为 $\tau_T=\Pr(G>T)$。每个正弦或余弦均值的误差至多 $2\tau_T$，故单次 $C_{12}$ 的误差至多 $5\tau_T$。若每次有向投影差另有绝对读数误差上界 $\varepsilon$，则 $D(h)-D(2h)$ 的总误差至多 $3(5\tau_T+\varepsilon)/(2h)$。取 $T=h^{-2}$ 与 $\varepsilon=o(h)$ 足以使这个上界趋于零，因为 $\tau_T=O(\log T/T)$。若要在固定非零 $h$ 处分辨两条谱，可用认证的纵坐标区间或计数中点根区间，加上显式的尾界，分别包住各自的有限步长读数，再检验所得区间是否相交。若要把这个比较交给离散卦门或实际仪器，还需给出旋转可达性、两种联合制备和有向投影的标定。

### 从一个实读数分离两项素数幂权 {#ou-li-five-delay-prime-weights}

`ARGUED` 沿用全正高度的第一 Li 律，令 $m(t)=F(t)+iS(t)$、$M=2+\gamma_E-\log(4\pi)$。对 $a>0$，若 $e^a$ 为素数幂，令 $J(a)=\Lambda(e^a)/(M e^{a/2})$，否则令 $J(a)=0$。记 $A=J(a)$、$B=J(2a)$。在相同时延下，协方差块的正弦对角元为 $C_{11}(t)=[1-F(2t)]/2-S(t)^2$。对每个 $0<h<a/2$，在 $u=h,2h$ 处计算对称差 $D(u)=C_{11}(a+u)+C_{11}(a-u)-2C_{11}(a)$。五时延读数族给出的两个极限如下。

$$
B=-\lim_{h\downarrow0}\frac{D(h)}h,\qquad
A=\frac{\pi}{2}\sqrt{-\lim_{h\downarrow0}
\frac{D(2h)-2D(h)}{h^2\log^2h}} .
$$

为求两项系数，在各自中心附近取不含其他素数幂对数的小邻域。按积分显式公式，将 $U(e^{a+h})$ 中的算术折项乘以 $e^{-(a+h)/2}/M$，得到 $F(a+h)=f(h)+2A\sinh(h/2)\mathbf1_{h>0}$，其中 $f$ 实解析。正频率支撑确定正弦读数的 Hilbert 变换符号，得到 $S(a+h)=s(h)+(2A/\pi)\sinh(h/2)\log|h|$，其中 $s$ 实解析。在局部积分中，将解析因子在 $h$ 处的值从分子中减去，余下的差商解析，正半区间上核 $1/[\pi(h-v)]$ 的积分产生对数。远处的核减去在 $h=0$ 的值后，可在 $h=0$ 附近展开成幂级数，且增量受可积的 $O(|v|^{-2})$ 控制。[积分显式公式](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula) · [余弦斜率跃量](ch03-s04-s09-s01-prime-jump-calibration.md#jump-local-prime-power-recovery)

对称差中，倍时延的折点贡献 $-B\sinh h$，正弦平方中含 $S(a)h\log|h|$ 的奇项消失。两侧剩下的平方项相加，得

$$
D(h)=-Bh+h^2[-2(A/\pi)^2\log^2h+c_1\log h+c_0]+O(h^3).
$$

将 $h$ 加倍再减去原式的两倍，最高对数项的系数变为 $-4(A/\pi)^2$。由于 $A\ge0$，取非负平方根即可恢复其值。若 $a=\log(p^k)/2$，则 $B=\log p/(M p^{k/2})$。奇数 $k$ 给出 $A=0$，偶数 $k$ 给出 $A=\log p/(M p^{k/4})$。在 $a=\log2$ 处，$[D(2h)-2D(h)]/(h^2\log^2h)$ 的极限约为 $-45.6308527023$。

按 $a-2h,a-h,a,a+h,a+2h$ 排列，$D(2h)-2D(h)$ 的读数系数为 $(1,-2,2,-2,1)$。若各读数的绝对误差至多为 $\eta$，则该组合的最大绝对误差恰为 $8\eta$，误差取对应系数的符号且绝对值为 $\eta$ 时达到。故 $\eta=o(h^2\log^2h)$ 足以保留两个极限。截断到 $G\le H$ 并重新归一化，记 $\tau=\Pr(G>H)$。对 $X=\sin(tG)$ 及其独立副本 $X'$，有 $\operatorname{Var}(X)=\mathbb E[(X-X')^2/2]$。被积量在 $[0,2]$ 内。截断后的独立双抽样相当于在两次抽样都满足截断条件的事件上取条件分布，该事件的概率为 $(1-\tau)^2$。因此每个 $C_{11}$ 读数的变化至多为 $2[1-(1-\tau)^2]\le4\tau$。Li 尾质量为 $O(\log H/H)$，取 $H=h^{-2}$ 就使每个读数的截断误差为 $O(h^2\log(1/h))=o(h^2\log^2h)$。固定高度截断产生光滑三角和，其局部差分无法读出上述非零极限。[五时延展开与算例复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296011339)

## 有限等距余弦读数与方差 {#ou-app-finite-cosine-variance}

[正文的有向探针](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-cosine-variance-alias)在两臂共用高度时读得 $\mathbb E\sin^2(tG)$，独立重抽时读得 $(\mathbb E\sin(tG))^2$。`ARGUED` 令 $X_t=\sin(tG)/t$，则 $|X_t|\le G$、$|X_t-G|\le t^2G^3/6$。第一条给出方差的支配收敛。第二条给出 $|\mathbb E X_t^2-\mathbb E G^2|\le t^2M_4/3$。均值平方之差也至多为 $t^2M_4/3$，因为 $\mathbb E G\,\mathbb E G^3\le M_4$。两个界相加就是正文的有限增益余项。

对固定中心，记 $A(\mu)$ 为律 $\mu$ 的余弦读数向量，$V(\mu)$ 为方差。令报告误差在每坐标至多为 $\eta\ge0$。报告 $y$ 的可行律满足 $\|A(\mu)-y\|_\infty\le\eta$，估计可取可行方差上、下确界的中点。两律能产生同一份报告当且仅当它们的读数向量相距至多 $2\eta$，此时可取两读数向量的中点。因此固定中心的最优最坏误差为

$$
\frac12\sup_{\|A(\mu)-A(\nu)\|_\infty\le2\eta}|V(\mu)-V(\nu)|,
$$

其中两律都满足给定的支撑与矩约束。若中心有 $d$ 个不同的非零绝对值，每律可换成至多 $d+4$ 个原子。保留 $d$ 个余弦期望及 $G,G^2,G^4$ 的期望。这个 $d+3$ 维期望向量属于取值向量的凸包。若它落在闭凸包的相对边界，支撑超平面上的非负线性差的期望为零，故取值几乎处处落在该面。逐次降维到相对内部后，应用 Carathéodory 定理即可。

### 一般正高度的上下界 {#ou-app-cosine-positive-rate}

`ARGUED` 写 $M_2=247$、$M_4=73653$。用 $2(1-A_1)/h^2$ 估计二阶矩，余弦的四阶 Taylor 余项给出误差 $M_4h^2/12$。用周期折返函数 $F_h(x)=\operatorname{dist}(x,(2\pi/h)\mathbb Z)$ 估计均值。它在 $[0,\pi/h]$ 上等于 $x$，在正轴上介于 $0$ 与 $x$ 之间。其绝对收敛的余弦展开可写为

$$
F_h(x)=\frac{4}{\pi h}\sum_{j\ge1,\ j\ \mathrm{odd}}\frac{1-\cos(jhx)}{j^2}.
$$

截取前 $N$ 个谐波并代入 $A_j$，均值误差至多 $M_4(h/\pi)^3+8/(\pi Nh)$。第一项来自 $\mathbb E[G\,\mathbf 1_{G>\pi/h}]$，第二项用 $\sum_{j>N}j^{-2}\le1/N$。将均值估计截到 $[0,\sqrt{M_2}]$，取平方至多放大误差 $2\sqrt{M_2}$ 倍。取 $h=N^{-1/3}/8$，二阶矩及均值两项合成的方差误差至多 $900N^{-2/3}$，代入后的系数小于 $882.071$。

下界要覆盖估计者可能预选的每个 $h$。先取 $s=(2\pi/h)\max(1,\lceil h/(2\pi)\rceil)$ 及 $p=(1+s)^{-4}$。$\delta_1$ 与 $(1-p)\delta_1+p\delta_{1+s}$ 在所有网格点同读，四阶矩均至多 $2$。因 $1\le s\le(1+2\pi)/\min(1,h)$，半个方差差 $p(1-p)s^2/2$ 至少为

$$
\frac{15}{512(1+2\pi)^2}\min(1,h^2).
$$

很小的 $h$ 用集中在 $\theta=0$ 附近的正核。令 $m=\max(2,N,\lceil1/h\rceil)$、$K=4m$、$Q(\theta)=|\sum_{r=0}^{m-1}e^{ir\theta}|^6$。所有积分在 $[-\pi,\pi]$ 上以 $d\theta/(2\pi)$ 计算，令 $D=\int Q$、$J=Q/D$。$J$ 有非负对称的 Fourier 系数，次数为 $3(m-1)$。$J(1+\cos K\theta)$ 与 $J(1-\cos K\theta)$ 都是概率密度，且 $0$ 至 $N$ 次余弦矩相同，因为调制后的最低频率为 $m+3>N$。把两律分别推到 $G=|\theta|/h$，再各与同一个 $\delta_b$ 等权混合，其中 $b=1$ 或 $2$。连续部分在零处的质量为零。

为核对矩约束，几何和的模至多为 $\min(m,\pi/|\theta|)$，在 $|\theta|\le1/m$ 上至少为 $2m/\pi$。由此 $(2/\pi)^6m^5/\pi\le D\le m^5$。在 $|\theta|=\pi/m$ 分段积分给出 $\int\theta^4 J\le(6\pi^{11}/320)m^{-4}<5600m^{-4}$。混合律的四阶矩至多 $8+5600/(mh)^4\le5608$，二阶矩至多 $\sqrt{5608}<247$。

记 $I_r=\int|\theta|^rJ\cos K\theta$、$J_1=\int|\theta|J$。设 $\Delta_b$ 为两混合律按正调制减负调制的方差差。展开两均值的平方得 $\Delta_b=I_2/h^2-(b+J_1/h)I_1/h$，所以 $|\Delta_2-\Delta_1|=|I_1|/h$。$|\theta|$ 的非零次 Fourier 系数在奇数频率 $j$ 为 $-2/(\pi j^2)$，偶次为零。卷积到偶频率 $K$ 时，同号项对应 $J$ 的奇次系数，所用频率的绝对值至多 $7m$。这些奇次系数之和为 $(J(0)-J(\pi))/2$，而 $J(0)\ge m$、$J(\pi)\le J(0)/m^6$。所以 $|I_1|\ge(1-1/64)/(49\pi m)$。两个 $b$ 中至少一个给出不小于 $|I_1|/(2h)$ 的绝对方差差。共同报告使最坏误差至少为 $(1-1/64)/(196\pi mh)$。当 $h\ge N^{-1/3}$ 时用周期构造。否则 $mh\le 2N^{2/3}$，用正核构造。两支的系数均大于 $0.00055$。

取 $N=m=4$、$h=1/4$、$b=2$ 可手算这两个同读律。把 $(1+z+z^2+z^3)^3$ 的系数与自身作自相关，$0$ 至 $9$ 次依次为 $(580,546,456,336,216,120,56,21,6,1)$。除以 $580$ 得 $\widehat J_j$，负次取镜像。两律四项读数均为 $(\widehat J_j+\cos(j/2))/2$，$j=1,\ldots,4$。以 $\theta^2$ 的非零次系数 $2(-1)^j/j^2$ 及上述 $|\theta|$ 的系数求矩，两个方差分别约为 $0.605581787980$ 和 $0.484976175261$。复算可用 $\int|\theta|J=\pi/2+\sum_{j\ne0}\widehat J_j\widehat{|\theta|}_j$，并以常数项 $\pi^2/3$ 同样求 $\int\theta^2J$。求 $I_r$ 时将所取的系数频率改为 $16-j$。

### 支撑离零的间隙 {#ou-app-cosine-support-gap}

`ARGUED` 已知 $G\ge a>0$，取 $Y$ 为 $k\ge1$ 个独立的 $[-a/k,a/k]$ 均匀变量之和。令 $T=\pi/h-a$。对 $a\le g\le T$，有 $F_h(g+Y)=g+Y$，取 $Y$ 的均值得 $g$。对所有 $g\ge a$，有 $0\le F_h(g+Y)\le g+Y$。令 $Y$ 与 $G$ 独立。当 $T>0$ 时，平均后的偏差至多为 $\mathbb E[G\mathbf 1_{G>T}]\le M_4/T^3$。平均只改变估计系数。令 $\operatorname{sinc}x=\sin(x)/x$ 且 $\operatorname{sinc}0=1$，则每个余弦模乘上 $\operatorname{sinc}(ajh/k)^k$，仍只需原始的 $A_j$。采用以 $\pi/(2h)$ 为常数项的展开，前 $N$ 项估计为

$$
b_N=\frac{\pi}{2h}-\frac{4}{\pi h}
\sum_{1\le j\le N,\ j\ \mathrm{odd}}
\frac{\operatorname{sinc}(ajh/k)^k A_j}{j^2}.
$$

选 $k=\lceil2\log_2N\rceil$、$h=2k/(aN)$，$N\ge16$。由 $ah=2k/N\le(4\log_2 N+2)/N\le 9/8<\pi/2$，可得 $T\ge\pi/(2h)$，且 $j>N$ 的乘子绝对值至多 $2^{-k}$。所以均值误差至多 $M_4/T^3+4\cdot2^{-k}/(\pi Nh)$。仍用第一读数估计二阶矩并截断均值，得到一致方差上界

$$
\frac{M_4h^2}{12}+2\sqrt{M_2}\left(\frac{M_4}{T^3}+\frac{4\cdot2^{-k}}{\pi Nh}\right).
$$

主项为 $O(h^2)$，即 $O((\log N)^2/N^2)$。例如取 $a=14$、$N=2^{32}$、$k=64$，用 $\pi>3$、$\sqrt{247}<16$ 作有理数比较，上界小于 $3\times10^{-14}$。同一 $N$ 在一般正支撑类的下界超过 $10^{-10}$。经典 RH 把实际零点置于临界线，$\zeta$ 在 $1/2$ 处解析且零点孤立，因此某个 $a>0$ 存在。首枚正纵标的认证区间允许取 $a=14$。[@thm-ou-ch03-imported-rh] · [正零点纵坐标证书](#ou-app-two-axis-weight-recovery)

### 四分之一圈相位与任意大的步长 {#ou-app-cosine-quarter-phase}

`ARGUED` 实际正纵标组成无界离散集。固定有限网格后，函数 $\gamma$ 在该集合上不属于 $1,\gamma^2,\gamma^4$ 与有限个余弦函数的线性张成。沿无界纵标依次除以 $\gamma^4$、$\gamma^2$ 和 $\gamma$ 即见矛盾。因此有限多个纵标上存在一个有号向量 $q$，消去上述函数但 $\sum_\gamma\gamma q_\gamma\ne0$。这是线性代数结论。若每个有限子集都能把 $\gamma$ 表为上述函数的线性组合，先选使这些函数的取值矩阵达到最大秩的有限集，再逐点加行，就会给出全支撑上的同一线性关系。固定高斯权在每个纵标上严格为正，故可加减足够小的 $\varepsilon q$，保留质量、余弦读数及两个偶矩。原均值为 $\mu_1>0$，两方差之差的绝对值为 $4\varepsilon\mu_1|\sum_\gamma\gamma q_\gamma|>0$。

现在假定每个有限整数零关系 $\sum_i k_i\gamma_i=0$ 的系数和均在 $4\mathbb Z$ 中。选 $K\ge1$，在有限块 $\gamma\le R=K^2$ 上指定相位 $\pi/2-\gamma/K$。连续 Kronecker 定理把轨道闭包刻画为满足全部整数零关系的相位向量，以上模 $4$ 条件正使这些目标相位满足关系。正时轨道有同一闭包，由紧环面上的回返还可取任意大的正时刻。因此可以在观察前选 $h$ 使该块上的 $\cos(h\gamma)$ 与 $\sin(\gamma/K)$ 相差至多 $K^{-4}$。

用 $KA_1$ 与 $K^2(1+A_2)/2$ 估计一、二阶矩，后者利用 $\cos^2 u=(1+\cos2u)/2$。在有限块上，Taylor 余项及相位近似给出平均误差至多 $(1+\sqrt{M_2M_4}/6)K^{-2}$、$(2+M_4/3)K^{-2}$。尾部概率至多 $M_4/R^4$，均值和二阶矩尾分别至多 $M_4/R^3$、$M_4/R^2$。故尾部另给两估计增添至多 $M_4/R^3+KM_4/R^4$ 和 $M_4/R^2+K^2M_4/R^4$。截断均值再取平方，方差误差在所有允许权重上一致为 $O(K^{-2})$。例如 $K=2^{20}$ 时上界小于 $4.4\times10^{-8}$，前提是 $h$ 达到上述有限块容差。若两项报告各有误差至多 $\eta$，仅报告扰动就给上界增添至多 $(K^2/2+2\sqrt{M_2}K)\eta$。

对任何固定的全支撑高斯权 $p_\gamma>0$，令 $S_v(h)=\sum_\gamma p_\gamma\sin(h\gamma)$。相同的模 $4$ 条件允许用 Kronecker 定理在有限块逼近常相位 $\pi/2$。令该块外的质量趋零，就得到 $\sup_{h>0}S_v(h)=1$。反之，若存在一个违例关系，令 $d=\operatorname{dist}(\sum_i k_i,4\mathbb Z)>0$，取 $h\gamma_i-\pi/2$ 的主值余数 $u_i\in[-\pi,\pi]$。则 $|\sum_i k_i u_i|\ge\pi d/2$。由 $1-\cos u_i\ge 2u_i^2/\pi^2$ 及加权 Cauchy–Schwarz 不等式，对每个 $h$ 有

$$
1-S_v(h)\ge\frac{d^2}{2\sum_i k_i^2/p_{\gamma_i}}>0.
$$

这样，模 $4$ 条件与全支撑高斯读数的正弦分量能任意逼近 $1$ 等价。对有限时段，[相位支撑结论](#ou-app-li-two-axis-rank)给每个 $h>0$ 至少三个相位，故 $S_v(h)<1$。由连续性与 $S_v(0)=0$，$1-S_v$ 在每个 $[0,H]$ 上有正下界。这一界针对正弦亏量。一个模 $4$ 违例关系本身也无法给出方差误差的正下界。例如在合成支撑 $\{1,3\}$ 上，关系 $3\cdot1-3=0$ 的系数和为 $2$，但取 $h=\pi/3$ 就有 $A_1=3p/2-1$，可精确恢复高度 $1$ 的质量 $p$ 及方差。

`CERT` 取书中八个半宽 $10^{-6}$ 的纵标区间。把区间中心以 $10^{-6}$ 为单位写成整数向量 $c$，则 $10^6|\sum_i k_i\gamma_i|\ge|k\cdot c|-\|k\|_1$。对所有 $\|k\|_1\le17$ 且系数和不被 $4$ 整除的向量，这一整数下界最小为 $14$，共排除 $50{,}170{,}384$ 个向量。复算时把 $k$ 拆成两个四元组，将右组按范数及系数和模 $4$ 分桶，按与 $c$ 对应部分的点积排序。对每个左组，在每个容许桶中数入全桶，并以二分查找取最接近负左点积的值。若把范数上限增到 $18$，向量 $(-3,-2,-1,4,1,2,-4,1)$ 的区间为 $[-12,24]\times10^{-6}$，仍含零。全谱条件需要超出这个有限表的证据。[八个输入包围区间](https://github.com/the-omega-institute/trureturing-books/blob/6c7e8b2d7555bc553d444a4fb603d6e35acbc50a/books/omega-unification/zh/appendix-a-transfer-spectrum.md#L321)

**有噪报告能分辨多少尾部方差？** `ARGUED` 记 $R(N,H,\eta)$ 为在 $0<h\le H$ 中选择步长、用前 $N$ 项余弦报告估计方差时的极小极大绝对误差。设 $g=\gamma_1$ 是第一正纵标，$0<\eta<1$。从 $\delta_g$ 移走质量 $\eta$，把它放在不超过 $X_\eta=(g^4+(M_4-g^4)/\eta)^{1/4}$ 的最大正纵标 $b_\eta$ 上。这样四阶矩至多为 $M_4$。黎曼–冯·芒戈尔特计数公式给出 $b_\eta/X_\eta\to1$，因为对每个固定 $0<\varepsilon<1$，对所有充分大的 $X$，区间 $((1-\varepsilon)X,X]$ 都含有纵标。移动后的二阶矩为 $g^2+O(\sqrt\eta)$，故对充分小的 $\eta$ 也满足 $M_2=247>g^2$ 的上界。任一余弦的期望最多改变 $2\eta$，两组读数的中点与两种分布都相容。它们的方差相差 $\eta(1-\eta)(b_\eta-g)^2$，所以一致于 $N,H$ 有

$$
R(N,H,\eta)\ \ge\ \left(\tfrac12\sqrt{M_4-g^4}-o(1)\right)\sqrt\eta
\qquad (\eta\downarrow0).
$$

取 $h=\eta^{1/4}\le H$，$a=14$，$k=\lceil\log_2(1/\eta)\rceil$。当 $N\ge2k/(ah)$ 时，[折叠均值估计](#ou-app-cosine-support-gap)的截断误差至多为 $4\cdot2^{-k}/(\pi Nh)$，对充分小的 $\eta$，折叠偏差至多为 $M_4/(\pi/h-a)^3$。逐项报告误差给该均值另加至多 $\pi\eta/(2h)$，因为奇数平方倒数之和为 $\pi^2/8$。把均值截到 $[0,\sqrt{M_2}]$ 后平方，误差至多放大 $2\sqrt{M_2}$ 倍。二阶矩估计的误差至多为 $M_4h^2/12+2\eta/h^2$。在这个步长和测点预算下，两项合计给出 $R(N,H,\eta)=\Theta(\sqrt\eta)$；$h$ 换成 $\eta^{1/4}$ 的固定倍数时，均值部分仍只贡献 $O(\eta^{3/4})$。 **首项常数。** 记 $L=M_4-g^4$。下界的常数是 $\frac12\sqrt L\approx91.84$；上面的二阶矩估计按 $h$ 取最优，常数是 $\sqrt{2M_4/3}\approx221.6$。因为 $G\ge g$，二阶矩估计的偏差可以定中心。取有限个 $\tau_i>0$ 与实数 $w_i$，$\sum_iw_i\tau_i^2=2$，记 $\varkappa(y)=\bigl(\sum_iw_i(1-\cos\tau_iy)-y^2\bigr)/y^4$，并设 $y>0$ 时 $-\lambda\le\varkappa(y)\le\lambda'$，$\lambda,\lambda'\ge0$。取尺度 $\vartheta>0$ 使各 $\vartheta\tau_i$ 都是 $h$ 的整数倍。精确读数下 $\vartheta^{-2}\sum_iw_i\bigl(1-\mathbb E\cos(\vartheta\tau_iG)\bigr)=\mathbb EG^2+\vartheta^2\,\mathbb E[G^4\varkappa(\vartheta G)]$，而 $\mathbb E[G^4\varkappa(\vartheta G)]=g^4\,\mathbb E\varkappa(\vartheta G)+\mathbb E[(G^4-g^4)\varkappa(\vartheta G)]$。余弦的六阶 Taylor 余项给出 $\lvert\varkappa(y)-\varkappa(0^+)\rvert\le y^2\sum_i\lvert w_i\rvert\tau_i^6/720$，所以第一项与常数 $g^4\varkappa(0^+)$ 相差 $O(\vartheta^2)$；第二项落在 $[-\lambda L,\lambda'L]$ 里。从估计里减去 $\vartheta^2\bigl(g^4\varkappa(0^+)+\frac{\lambda'-\lambda}2L\bigr)$ 后，偏差至多为 $\frac{\lambda+\lambda'}2L\vartheta^2+O(\vartheta^4)$，报告误差至多贡献 $\eta\sum_i\lvert w_i\rvert/\vartheta^2$。取 $\vartheta^2=\sqrt{2\eta\sum_i\lvert w_i\rvert/((\lambda+\lambda')L)}$，上界的常数成为 $\sqrt{2(\lambda+\lambda')L\sum_i\lvert w_i\rvert}$。只用一项读数（$\tau_1=1$，$w_1=2$）时 $-\frac1{12}\le\varkappa\le0$，常数是 $\sqrt{L/3}\approx106.05$。 `ARGUED` 这一族的常数至少是 $2\cdot3^{-5/4}\approx0.50656$，且可以取到。对任意 $s>0$，由 $\varkappa(3s)\ge-\lambda$ 与 $\varkappa(s)\le\lambda'$ 相减得 $8s^2\le\sum_iw_i(\cos s\tau_i-\cos3s\tau_i)+(81\lambda+\lambda')s^4$。由 $\cos u-\cos3u=4\cos u\sin^2u$，每个 $\cos s\tau_i-\cos3s\tau_i$ 都落在 $[-8/(3\sqrt3),\,8/(3\sqrt3)]$ 里，取到端点当且仅当 $\cos s\tau_i=\pm1/\sqrt3$。令 $s\to\infty$ 可知 $81\lambda+\lambda'>0$；取 $s^2=4/(81\lambda+\lambda')$ 得 $(81\lambda+\lambda')\sum_i\lvert w_i\rvert\ge6\sqrt3$，于是 $\sqrt{2(\lambda+\lambda')\sum_i\lvert w_i\rvert}\ge2\cdot3^{-5/4}$。这不只是分析的界。固定节点与权，令 $\lambda,\lambda'$ 取最小的可行值。尺度 $\vartheta$ 趋于零时，把质量 $L/(\gamma^4-g^4)$ 放到使 $\varkappa(\vartheta\gamma)$ 接近上、下确界的纵标上（上面的计数事实使 $\vartheta\gamma$ 能逼近任一正数），报告误差随权取号，再减去误差为 $o(\sqrt\eta)$ 的均值估计的平方；不论定中心常数怎样取，最坏误差都至少是 $\bigl(\sqrt{2(\lambda+\lambda')\sum_i\lvert w_i\rvert}-o(1)\bigr)\sqrt{L\eta}$。尺度不趋于零时，$\delta_g$ 与把小质量放到一个足够高的纵标上的律给出不趋于零的误差。所以这一族与下界常数之比不能低于 $4\cdot3^{-5/4}\approx1.0131$。取等号要求 $\lambda'=0$，且对上面的 $s$，每个 $s\tau_i$ 都形如 $\pi m\pm\theta_0$，其中 $\theta_0=\arccos(1/\sqrt3)$，$w_i$ 的符号为 $(-1)^m$。$2\cos\theta_0=2/\sqrt3$ 不是代数整数，故 $\theta_0/\pi$ 是无理数，这样的节点两两不可公度。 `CERT` 节点 $(\theta_0,\pi-\theta_0,\pi+\theta_0,2\pi-\theta_0)$ 取到等号。记 $\Phi(y)=\sum_iw_i(1-\cos\tau_iy)$，由 $\sum_iw_i\tau_i^2=2$、$\Phi(1)=1$、$\Phi'(1)=2$、$\Phi(3)=5$ 解出 $w\approx(2.53997,-0.02062,-0.02842,0.00907)$，且 $\sum_i\lvert w_i\rvert=3\sqrt3/2$。后三个条件就是 $\varkappa(1)=\varkappa'(1)=0$ 与 $\varkappa(3)=-\frac4{81}$；又因 $\sin3\tau_i=\frac13\sin\tau_i$，有 $\Phi'(3)=\frac13\Phi'(1)=\frac23$，即 $\varkappa'(3)=0$。区间算术给出 $[\frac58,\frac{23}{16}]$ 上 $\varkappa''<0$、$[\frac74,\frac{17}4]$ 上 $\varkappa''>0$；$y\le\frac18$ 用上面的 Taylor 界，$y\ge5$ 用 $\Phi$ 的有界性，其余区间直接包络，于是 $y>0$ 时 $-\frac4{81}\le\varkappa(y)\le0$。格点读数取不到等号，但可以任意接近。 `CERT` 取 $\tau=(7,16,30,39)$，比例来自 $\pi/\theta_0$ 的渐近分数 $23/7$；$w_2,w_3,w_4$ 依次为 $-0.00038862949039$、$-0.000530112405121$、$0.000169378287026$，$w_1$ 由 $\sum_iw_i\tau_i^2=2$ 确定。记 $E(u)=(1-\cos u-u^2/2)/u^4$，则 $\varkappa(y)=\sum_iw_i\tau_i^4E(\tau_iy)$。在 $2^{-7}\le y\le1$ 的小区间上用区间算术包络 $\varkappa$ 及其导数，更小的 $y$ 用上面的 Taylor 界，$y\ge1$ 时用 $\bigl\lvert\sum_iw_i(1-\cos\tau_iy)\bigr\rvert\le2\sum_i\lvert w_i\rvert<y^2$。得 $\lambda\le2.650066$、$\lambda'\le10^{-6}$，而 $\sum_i\lvert w_i\rvert<0.04841396$：常数不超过 $0.50655746\sqrt L<93.043$，与下确界之比小于 $1.000001$。这时 $\vartheta=h\approx0.0323\,\eta^{1/4}$：二阶矩部分只用第 $7$、$16$、$30$、$39$ 项读数，连同均值部分需要 $N\ge\max(39,\,2k/(ah))$。[证明](https://github.com/the-omega-institute/trureturing-experiments/blob/967f745bc6437b8f461323b1cd124517e23528f1/experiments/ch39-omega-research/replay/cosine-variance-leading-constant.md) · [区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/967f745bc6437b8f461323b1cd124517e23528f1/experiments/ch39-omega-research/replay/cosine-variance-leading-constant-certificate.py)

`ARGUED` 只知道 $G\ge g$、律可以放在任意实数高度上时，$2\cdot3^{-5/4}\sqrt L$ 就是精确的首项常数。取 $c=3\sqrt3\,\eta/4$、$b^4=(L/c+g^4)/81$，比较 $(1-c)\delta_g+c\delta_{3b}$ 与 $(1-c)\delta_g+c\delta_b$。两者在每个实数时刻的余弦读数相差至多 $c\cdot8/(3\sqrt3)=2\eta$，方差之差的一半却是 $(2\cdot3^{-5/4}+o(1))\sqrt{L\eta}$。上面的估计只用到 $G\ge g$、$G\ge a$ 与两条矩界，在这个模型里同样成立。

`ARGUED` 在实际纵标上，剩下的差距是算术问题。若不同正纵标之间的整数线性关系只有有限秩（例如它们在 $\mathbb Q$ 上线性无关，这一点未知），首项常数就等于下界的常数：对每个 $H>0$，$\lim_{\eta\downarrow0}\inf_NR(N,H,\eta)/\sqrt\eta=\frac12\sqrt L$。依据是[两律刻画](#ou-app-finite-cosine-variance)。四阶矩有界使合规的律弱紧、方差弱连续，所以 $N\to\infty$ 时最优最坏误差收敛到全部 $j\ge1$ 的读数都受限时的值。秩有限时，全部关系只涉及某个有限集 $F_0$ 中的纵标。除可数个 $h$ 外，Kronecker 定理让 $\cos(jh\gamma)$ 在 $F_0$ 上同时接近 $1$，并在 $F_0$ 外任意有限个纵标上同时逼近预先指定的符号。$\mu-\nu$ 的总质量为零，所以两个律 $\mu,\nu$ 的全部读数相差不超过 $2\eta$ 时，其差在 $F_0$ 外的正、负部分质量都不超过 $\eta$。再令 $F_0$ 外的相位为 $\pi/2$；$F_0$ 上可达的相位包含全部 $(t\gamma)_{\gamma\in F_0}$，不同正频率的余弦线性无关，所以这些相位给出 $F_0$ 上符号测度的一个范数，差在 $F_0$ 上的部分为 $O(\eta)$，常数只依赖 $F_0$。把两律写成公共部分加上各自在 $F_0$ 外多出的质量 $e\le\eta$：多出部分的四阶矩至多为 $L+eg^4$，Cauchy–Schwarz 不等式给出二阶矩之差至多为 $\sqrt{\eta L}+O(\eta)$，均值平方之差为 $O(\eta^{3/4})$。这里的估计取可行方差上、下确界的中点，没有显式公式，也没有给出 $N$ 随 $\eta$ 增长的界；纵标线性无关时的显式估计与读数时刻见下一段。反过来，若有无穷多对纵标满足 $\gamma'=3\gamma$，对每对取 $c=L/(81\gamma^4-g^4)$，像上一段那样比较 $(1-c)\delta_g+c\delta_{\gamma'}$ 与 $(1-c)\delta_g+c\delta_\gamma$，得 $\limsup_{\eta\downarrow0}\inf_NR(N,H,\eta)/\sqrt\eta\ge2\cdot3^{-5/4}\sqrt L$。格点节点的常数可以任意接近 $2\cdot3^{-5/4}$，所以这个上极限无条件地不超过 $2\cdot3^{-5/4}\sqrt L$，此时两者相等。因此首项常数的上、下极限都落在 $[\frac12\sqrt L,\,2\cdot3^{-5/4}\sqrt L]$ 里；抬高下端会推翻线性无关，压低上端要排除无穷多对比为 $3$ 的纵标。最大读数时刻 $T=Nh$ 趋于零或不超过固定的 $T_0$ 的估计，常数至少为 $2\cdot3^{-5/4}\sqrt L$。把纵标 $\gamma$ 与离 $3\gamma$ 最近的纵标 $\gamma'$ 配对，取 $c=L/(\gamma'^4-g^4)$，时刻 $t$ 处两律读数之差至多 $c\bigl(8/(3\sqrt3)+t\lvert\gamma'-3\gamma\rvert\bigr)$。只要 $T\lvert\gamma'-3\gamma\rvert\to0$，选 $\gamma$ 使这个界在所用时刻上不超过 $2\eta$、且与 $2\eta$ 之比趋于 $1$（由上面的计数事实，这样的 $\gamma$ 存在），方差之差的一半就是 $(2\cdot3^{-5/4}+o(1))\sqrt{L\eta}$。[第三章零点计数](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)的对数余项使 $\lvert\gamma'-3\gamma\rvert$ 有界，这就处理了 $T\to0$；把临界线定理 [@thm-ou-ch03-imported-rh] 用于 Littlewood 的辐角项估计，纵标间隙趋于零（见[固定时滞恢复高度的局部检验常数](#ou-app-fixed-lag-local-testing)），这就处理了有界的 $T$。要达到 $\frac12\sqrt L$，读数时刻必须趋于无穷。

`ARGUED` 显式估计与读数时刻。纵标线性无关时，上一段的中点估计可以换成显式公式。取整数 $K\ge1$，令 $\lambda=(1+\frac1K)\sqrt{\eta/(4L)}$、$M=\frac1{4\lambda}+\lambda g^4$，把 $G^2$ 截成 $\min(G^2,M)$；由 $x-M-\lambda(x^2-g^4)=-\lambda(x-\frac1{2\lambda})^2$，截断偏差在 $0$ 与 $\lambda L$ 之间。高度 $X=\sqrt{(2K+1)/(K+1)}\,(L/\eta)^{1/4}$ 以下的 $n$ 个纵标组成 $F$，记 $\min(\gamma^2,M)=\alpha+\beta\cos\varphi_\gamma$，$\alpha,\beta=(M\pm g^2)/2$。读数时刻取 $jh$（$1\le j\le N$），权 $\rho_j$ 正比于 Fejér 核 $\kappa(x)=\lvert\sum_{r=0}^Ke^{irx}\rvert^2/(K+1)$ 的乘积 $\prod_{\gamma\in F}\kappa(jh\gamma-\varphi_\gamma)$，二阶矩估计为 $\alpha+\frac{K+1}K\beta\sum_j\rho_jy_j+\frac{\lambda L}2$，均值仍用上面的折叠均值。设 $F$ 中的纵标之间没有系数绝对值都不超过 $K+1$ 的非零整数关系，记这类整数组合绝对值的最小非零值为 $\varepsilon_F>0$。取 $h$ 为折叠均值步长的整数分之一，且 $h\le\pi/((K+1)\sum_{\gamma\in F}\gamma)$，再取 $Nh\ge3\pi K(K+1)^n/(\eta\varepsilon_F)$。指数和的几何级数估计使这些权在 $F$ 上把 $\cos(jh\gamma)$ 平均到 $\frac K{K+1}\cos\varphi_\gamma$ 的 $\eta/K$ 以内，$X$ 以上的纵标由截断吸收，方差的最坏误差至多 $\frac12(1+\frac1K)\sqrt{L\eta}+O(\eta^{3/4})$。纵标线性无关时（这一点未知）令 $K\to\infty$，显式估计就取到 $\frac12\sqrt L$，所用最大读数时刻满足 $\log T=n\log(K+1)+\log(1/\varepsilon_F)+O(\log(K/\eta))$，其中 $n\sim0.763\,\eta^{-1/4}\log(1/\eta)$。关系秩为正而有限时，显式估计同样取到 $\frac12\sqrt L$，误差的界不变。设全部关系只涉及有限集 $F_0$ 中的纵标。先看 $F_0$ 中的纵标都是同一个 $\omega$ 的整数倍的情形，例如 $\gamma'=3\gamma$ 或 $\gamma'/\gamma=p/q$。取整数 $Q$ 大于 $F_0$ 中最大倍数的两倍，并使步长 $h=2\pi/(Q\omega)\le H$，折叠均值的步长取 $h$ 的整数分之一，并按 $j$ 模 $Q$ 的余数 $r$ 把读数分组；$F_0$ 上的 $\cos(jh\gamma)$ 在每组内是常数。$F\setminus F_0$ 上的 Fejér 核中心移到 $\varphi_\gamma+\pi$，在每组内归一化，权取负号；组权取 $\frac1{(K+1)Q}-\frac{2K}{(K+1)Q\beta}\sum_{\gamma\in F_0}(\gamma^2-g^2)\cos\frac{2\pi r\gamma}{Q\omega}$，余数 $r=0$ 的一组再加 $\frac K{K+1}$。$\eta$ 足够小时组权非负、和为 $1$，所以权的绝对值之和仍是 $1$，而估计在 $F_0$ 上恰好复现 $\gamma^2$。最坏误差仍至多 $\frac12(1+\frac1K)\sqrt{L\eta}+O(\eta^{3/4})$。最大读数时刻的界与上面同形，只是 $n$ 换成 $F\setminus F_0$ 中纵标的个数，$\varepsilon_F$ 换成 $F\setminus F_0$ 上同样小系数的非零整数组合到 $\omega\mathbb Z$ 的最小距离。一般的有限秩把余数分组换成 $F_0$ 所生成的群的一组基频上的 Fejér 核；读数时刻多一个只依赖 $F_0$ 与 $K$ 的因子，$\varepsilon_F$ 换成把这组基频也算进去的同类最小值。[显式估计的证明](https://github.com/the-omega-institute/trureturing-experiments/blob/d7ad2e4d90404fc06e6fa983fad4cb8afb7eeac2/experiments/ch39-omega-research/replay/cosine-variance-explicit-estimator.md) · [正有限秩的证明](https://github.com/the-omega-institute/trureturing-experiments/blob/a3988a9700562f2d2525b1495cff4be74c967500/experiments/ch39-omega-research/replay/cosine-variance-finite-rank-and-odd-relations.md)

`ARGUED` 读数时刻与纵标关系。上面的读数时刻依赖 $\varepsilon_F$，即纵标被小系数整数关系同时逼近的程度；对这类逼近程度的依赖去不掉。设某个估计的最坏误差至多 $(\frac12+\varepsilon)\sqrt{L\eta}$，$0<\varepsilon<2\cdot3^{-5/4}-\frac12$。在临界高度 $(4L/(9(\frac12+\varepsilon)\sqrt{L\eta}))^{1/2}$ 下方取一个固定比例的窗口，让纵标 $a$ 取遍窗口、纵标 $b$ 任取，像上一段那样比较两律：$\eta$ 足够小时，$T$ 至少是只依赖 $\varepsilon$ 与窗口比例的正常数除以 $\min\lvert a-3b\rvert$，而 $K\ge2$ 时 $\varepsilon_F$ 不超过这个最小值。只排除比为 $3$ 的纵标对也不够。对奇数 $p\ge3$，若有无穷多组纵标满足 $a=b_1+\cdots+b_p$（$b_i$ 可以重复），且 $\rho=\frac1p\sum_i(b_i/a)^2\le\bar\rho$，比较 $(1-c)\delta_g+c\delta_a$ 与 $(1-c)\delta_g+\frac cp\sum_i\delta_{b_i}$，得到上极限至少 $\frac12(1-\bar\rho)\sqrt{2/S_p}\,\sqrt L$，其中 $S_p=\max_{0\le u\le\pi}\lvert\cos pu-\cos u\rvert$：$p$ 个相位之和的余弦与这些相位余弦的平均相差至多 $S_p$，相位相等时取到。$\bar\rho<1-\sqrt{S_p/2}$ 时这个常数大于 $\frac12\sqrt L$。纵标对 $\gamma'=p\gamma$ 是 $\rho=p^{-2}$ 的情形，常数为 $\frac12(1-p^{-2})\sqrt{2/S_p}$，由 $S_p<2(1-p^{-2})^2$ 它大于 $\frac12$；$p=3$ 时，$a=2b_1+b_2$ 只要 $b_1/a\in(0.2575,0.4091)$ 就够。项数为偶数的关系（例如 $a=b_1+b_2$ 或 $\gamma'=2\gamma$）用这种比较抬不高常数：一块纵标上的整数关系只有它的倍数时，两个律之差只落在这块上、一切时刻的读数相差至多 $2\eta$ 的比较，给出的方差之差的一半至多 $(\frac12+o(1))\sqrt{L\eta}$。读数时刻的下界随之推广到近似关系：$\min\lvert a-3b\rvert$ 换成 $\min\lvert a-\sum_ib_i\rvert$，最小值取遍窗口中的 $a$ 与满足 $\rho\le\bar\rho$、各项不超过 $a$ 的 $p$ 项组合，窗口与常数还依赖 $p$ 与 $\bar\rho$。候选组合多得多，下界也大得多：把正纵标按高度排成 $\gamma_1<\gamma_2<\cdots$，$\eta=10^{-10}$、误差 $0.501\sqrt{L\eta}$ 时，纵标对给出 $T\ge0.2253$，三项近似关系 $\gamma_{3486}\approx\gamma_{775}+\gamma_{852}+\gamma_{1168}$（相差 $1.06\times10^{-7}$）给出 $T\ge1.85\times10^4$。反过来，若全体正纵标之间没有系数绝对值都不超过 $13$ 的非零整数关系，把 Fejér 核换成 $\lvert\sum_{r=1}^{13}\sin(r\pi/14)e^{irx}\rvert^2$ 的归一化，上极限至多 $\frac12\sqrt{\sec(\pi/14)}\,\sqrt L=0.50639\ldots\sqrt L<2\cdot3^{-5/4}\sqrt L$。[读数时刻下界与小系数关系的证明](https://github.com/the-omega-institute/trureturing-experiments/blob/d7ad2e4d90404fc06e6fa983fad4cb8afb7eeac2/experiments/ch39-omega-research/replay/cosine-variance-explicit-estimator.md) · [奇数项与偶数项关系的证明](https://github.com/the-omega-institute/trureturing-experiments/blob/a3988a9700562f2d2525b1495cff4be74c967500/experiments/ch39-omega-research/replay/cosine-variance-finite-rank-and-odd-relations.md)

`ARGUED` 测点数。在任意实数高度的模型中，$\delta_g$ 与 $(1-p)\delta_g+p\delta_{g+2\pi/h}$ 在所有 $jh$ 上读数相同。取 $p=L/((g+2\pi/h)^4-g^4)$，两者方差之差的一半为 $\frac12L(h/2\pi)^2(1+O(h))$，所以误差 $C\sqrt\eta$ 要求 $h\le2\pi\sqrt{2C/L}\,\eta^{1/4}(1+o(1))$；$h$ 不小时把 $2\pi/h$ 换成它的适当整数倍，就得到与 $\eta$ 无关的正下界。由 Descartes 符号法则，$1,x,x^2,x^4,\ldots,x^{2K}$ 的非零组合至多有 $K+1$ 个正根，所以在 $K+2$ 个固定高度上有与 $1,x^2,\ldots,x^{2K}$ 都正交、与 $x$ 不正交的扰动。它不改变二阶矩，却使方差改变一个与 $\eta$ 无关的量，而时刻 $t$ 处的读数只改变 $O(t^{2K+2})$；所以误差趋于零时，两种模型中最大读数时刻 $Nh$ 对每个 $K$ 终将超过 $c_K\eta^{1/(2K+2)}$。合起来，任意实数高度的模型需要 $N\ge\eta^{-1/4+o(1)}$，与上面的预算 $O(\eta^{-1/4}\log(1/\eta))$ 只差因子 $\eta^{o(1)}$。[证明](https://github.com/the-omega-institute/trureturing-experiments/blob/967f745bc6437b8f461323b1cd124517e23528f1/experiments/ch39-omega-research/replay/cosine-variance-leading-constant.md)

**固定有限个精确读数。** `ARGUED` 对每个固定整数 $N\ge1$ 和 $0<H<\infty$，有 $R(N,H,0)>0$。为同时处理趋于零的步长，置 $x_h(\gamma)=2(1-\cos(h\gamma))/h^2$，并以 $x_0(\gamma)=\gamma^2$ 作连续延拓。正步长下，由切比雪夫恒等式，$1,x_h,\ldots,x_h^N$ 与常数及前 $N$ 项余弦张成同一空间。

取下节的固定高斯律 $p$，均值记为 $m>0$。它在每个实际正纵标上有正质量，二、四阶矩相对于 $M_2,M_4$ 都有严格余量。记 $F(\gamma)=\gamma^2-2m\gamma$。对每个 $h>0$，[相位支撑论证](#ou-app-li-two-axis-rank)给出无限多个相位，因而 $x_h$ 也取无限多个值。它的前 $N$ 次幂连同常数线性无关，且均有界，而 $F$ 在纵标上无界。对 $h=0$，偶次幂与 $F$ 也线性无关，因为 $F$ 的一次项系数为 $-2m$，而在无限多个纵标上相等的两个多项式恒等。

固定 $h_0\in[0,H]$。由上述线性无关性，可取 $N+2$ 个纵标，使以 $1,x_h,\ldots,x_h^N,F$ 各为一行的取值矩阵在 $h_0$ 行列式非零。将末行的代数余子式组成向量 $q(h)$，并归一化到 $\sum_i|q_i(h)|=1$。在 $h_0$ 的一个邻域内，该向量连续，消去前 $N+1$ 行，且 $|q(h)\cdot F|\ge c>0$。在所选纵标之外令扰动为零。记最大所选纵标为 $B$，最小所选点质量为 $p_*$，两项矩余量为 $s_r=M_r-\mathbb E_p G^r$（$r=2,4$）。取 $0<\varepsilon<\min(p_*,s_2/B^2,s_4/B^4)$，则整个邻域内 $p\pm\varepsilon q(h)$ 均为合规概率律。两者在正步长上的报告完全相同，方差之差的绝对值却为 $2\varepsilon|q(h)\cdot F|$。因此该邻域的最坏误差至少是 $\varepsilon c$。用有限个这样的邻域覆盖 $[0,H]$ 并取最小下界即可。

::: {.problem #prob-ou-cosine-variance-budget title="实际正纵标上的有限时间与有限精度反演"}
给定 $0<h\le H$ 且每项余弦报告的绝对误差至多 $\eta$，在两条原始矩上界下，实际正纵标可变权的最优最坏方差误差在上述测点预算之外如何依赖 $N,H,\eta$？在达到平方根误差阶的情形，首项常数的上、下极限落在 $\frac12\sqrt{M_4-g^4}$ 与 $2\cdot3^{-5/4}\sqrt{M_4-g^4}$ 之间：纵标关系秩有限时取前者，且有显式估计取到它；无穷多对比为 $3$ 的纵标会使上极限等于后者；对某个奇数 $p$，无穷多组 $\rho\le\bar\rho<1-\sqrt{S_p/2}$ 的关系 $a=b_1+\cdots+b_p$ 会使上极限大于前者；没有系数绝对值都不超过 $13$ 的关系会使上极限小于后者。它在实际纵标上等于多少？左边系数大于 $1$ 的关系（例如 $2a=b_1+b_2$）会不会抬高上极限？达到平方根阶所需的最大读数时刻与测点数最慢怎样随 $\eta$ 增长？纵标线性无关时，上面的显式估计所用读数时刻满足 $\log T=(0.763+o(1))\,\eta^{-1/4}\log(1/\eta)\log(K+1)+\log(1/\varepsilon_F)$，已知的必要条件只有 $T\ge\eta^{o(1)}$ 与 $T\gtrsim1/\min\lvert a-\sum_ib_i\rvert$（最小值取遍上文的 $p$ 项组合）；任意实数高度的模型中测点数是 $\eta^{-1/4+o(1)}$。首项常数恰为 $\frac12\sqrt{M_4-g^4}$ 时，读数时刻是否必须比 $1/\eta$ 的任何幂增长得更快？实际纵标是否也迫使 $h=O(\eta^{1/4})$？若全谱满足模 $4$ 条件，允许任意大步长时，两项精确读数的最坏误差对步长取下确界为零。 [双正交轴与同边缘制备的研究问题](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7290611564)
:::

### 固定高斯窗的矩上界 {#ou-app-cosine-gaussian-moments}

`ARGUED` 在 $v=1/64$，令 $Z_r=\sum_{\gamma>0}n_\gamma\gamma^r e^{-\gamma^2/128}$，$r=0,2,4$。经典 RH 提供 $1/2+i\gamma$ 的位置，$\zeta(1/2)\ne0$ 可由交错 $\eta$ 级数的成对正和得到。对偶检验函数 $f_r(x)=x^re^{-x^2/128}$，取 Fourier 变换 $\widehat f_r(u)=\int_{\mathbb R} f_r(x)e^{-iux}\,dx$。高斯形式的 Guinand–Weil 显式公式给出

$$
\begin{aligned}
Z_r &= f_r(i/2)+\frac{1}{2\pi}\int_0^\infty
       f_r(x)\bigl(\operatorname{Re}\psi(1/4+ix/2)-\log\pi\bigr)\,dx\\
    &\quad-\frac{1}{2\pi}\sum_{n\ge2}\frac{\Lambda(n)}{\sqrt n}\widehat f_r(\log n),
\end{aligned}
$$

其中 $\psi=\Gamma'/\Gamma$。取 $r=0$ 并将检验函数乘以 $\cos(tx)$，半谱公式给出 $Z_0(t)=\sum_{\gamma>0}n_\gamma e^{-\gamma^2/128}\cos(t\gamma)$，其中 $Z_0(0)=Z_0$。正文在素数侧扣除全谱的极点项与伽马项，所得余量为 $R_v(t)=-2Z_0(t)$，在 $t=0$ 时约为 $-0.50022771753570884$。因此归一化读数 $A_j=R_v(jh)/R_v(0)=Z_0(jh)/Z_0(0)$，因子 $-2$ 在比值中消去。高斯窗的二、四阶矩为 $Z_2/Z_0$、$Z_4/Z_0$。[@thm-ou-ch03-imported-rh] · [Guinand–Weil 显式公式，命题 5](https://doi.org/10.1007/s00209-021-02820-9)

`CERT` 复算时枚举 $p^\ell\le4096$，在 $[0,96]$ 上用步长 $1/64$ 的梯形和，以 180 位 Arb 求 $\psi$。将 $\sqrt{128\pi}\,e^{-32u^2}$ 分别乘以 $1$、$64-(64u)^2$ 与 $(64u)^4-384(64u)^2+3\cdot64^2$，即得三项变换。条带 $|\operatorname{Im}x|\le1/4$ 内，将伽马因子的实部延拓为两个 $\psi(1/4\pm ix/2)$ 的平均。由 $\psi$ 的级数，该平均减 $\log\pi$ 的模至多为 $14+|\operatorname{Re}x|$。对三个被积函数，两条边界的绝对积分之和均小于 $10^{10}$。无限梯形和的误差至多 $10^{10}/(e^{32\pi}-1)$。被省略的实轴节点及末节点的半权由 $(14+x)x^4e^{-x^2/128}$ 的递减尾积分与首项控制，半轴误差小于 $10^{-21}$。将定义 Fourier 变换的积分向下移 $16i$，得到 $|\widehat f_r(u)|\le10^9 e^{-16u}$（$u\ge0$）。于是素数幂尾用 $10^9\int_{4096}^\infty (\log x)x^{-33/2}\,dx<10^{-45}$ 控制。三个 $Z_r$ 各外扩 $10^{-18}$ 足以覆盖这些余项，给出 $0.2501138587678544<Z_0<0.2501138587678545$、$246.2171069434733<Z_2/Z_0<246.2171069434734$ 和 $73652.251473549440<Z_4/Z_0<73652.251473549442$。 [python-flint 0.9.0](https://pypi.org/project/python-flint/0.9.0/) · [实轴无限梯形和的条带界，定理 5.1](https://doi.org/10.1137/130932132)

## 单条门词的零点高度门槛 {#ou-s3-native-single-word-zero-height-proof}

`ARGUED` 由 [@thm-ou-ch03-imported-rh]，按解析重数等权抽取一个正零点纵坐标 $0<\gamma\le T$，整条路线共用这个纵坐标。未圆滑的有理闭路对与已固定的圆角闭路对使用相同的首素数相位 $x=\gamma\log 2/(2\pi)\bmod 1$，记其分布为 $\nu_T$。第 $j$ 步从 $j=0$ 起计，$\cos(2\pi 2^j x)\ge0$ 时选 $g$，为负时选 $h$。[同钟闭路的二元选择](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-native-holonomy-mixing)

将圆折叠为 $u=2\operatorname{dist}(x,\mathbb Z)\in[0,1]$。圆上的加倍在折叠后成为帐篷映射 $u\mapsto 2\min(u,1-u)$。第一步在 $u\le1/2$ 时选 $g$，在 $u>1/2$ 时选 $h$。从 $[0,1]$ 出发，按门词从末位向首位逐步取逆像。遇到 $g$ 取逆支 $v\mapsto v/2$，其中 $0\le v\le1$。遇到 $h$ 取 $v\mapsto1-v/2$，其中 $0\le v<1$，因为 $u=1/2$ 处余弦为零，归 $g$。每步把区间长度减半，端点也按此规则唯一归属。故深度 $d\ge1$ 的每个词 $w$ 对应一个长 $2^{-d}$ 的折叠区间 $I_w$。其圆上逆像 $A_w$ 由 $x=u/2$ 与 $x=1-u/2\bmod1$ 两支给出，各支将长度减半，合起来至多两个圆弧，总圆长为 $2^{-d}$。

沿用六素数门词律中带宽 $H\asymp\log T$ 的归一化平方 Fejér 核 $K_m$，只取素数 $2$ 的边缘分布。显式公式在该坐标的非零低频上给出 $\sum_{1\le |k|\le H}|\widehat\nu_T(k)|=O(1/\log T)$。因此 $\nu_T*K_m$ 相对于均匀圆周概率的密度一致为 $1+O(1/\log T)$。从 $K_m$ 独立抽取位移 $Z$，以 $\|Z\|$ 表示圆周距离，则 $\Pr(\|Z\|\le H^{-1})\ge c_0>0$ 且 $\mathbb E\|Z\|=O(H^{-1})$。[六素数显式公式与光滑核估计](ch03-s04-poisson-preparations-and-clock-readouts.md)

记 $B_r$ 为 $A_w$ 至多四个端点的闭 $r$ 邻域，其圆长至多为 $8r$。从 $B_r$ 出发，长度至多 $H^{-1}$ 的位移必落入 $B_{r+H^{-1}}$，故 $c_0\nu_T(B_r)\le(\nu_T*K_m)(B_{r+H^{-1}})=O(r+H^{-1})$。固定一个位移 $z$，只有从 $B_{\|z\|}$ 出发才可能改变对 $A_w$ 的判定，包括恰遇端点的情形。对位移取平均，再在 $A_w$ 上积分光滑后的密度，得到

$$
\left|\nu_T(A_w)-2^{-d}\right|=O(1/\log T).
$$

常数与 $w,d$ 无关。因此 $\log T\ge C2^d$ 时，每个指定词的质量至少为 $2^{-d-1}$，同一高度覆盖所有 $1\le d\le\lfloor\log_2(\log T/C)\rfloor$。六素数门词律对任意深度 $d$ 的 $64$ 门词事件仍给出 $O((2^d+1)/\log T)$ 的总变差界，此时一个事件可以涉及各步的全部切点。

为使代表纵坐标容许读数误差，取 $I_w$ 的中央一半。其圆上逆像总长为 $2^{-d-1}$，仍至多有四个端点。沿用同一估计，增大 $C$ 即可使这部分质量至少为 $2^{-d-2}$。中央一半距 $I_w$ 的两端至少 $2^{-d-2}$，而折叠映射是 $2$-Lipschitz 的。因此初始相位的圆周误差小于 $2^{-d-3}$ 时，整条词保持不变。若直接估计纵坐标，只需 $|\widehat\gamma-\gamma|<(2\pi/\log 2)2^{-d-3}$。

黎曼–冯·曼戈尔特计数给出 $N(T)\asymp T\log T$。将带 $O(\log t)$ 余项的计数公式在 $\gamma+1$ 与 $\gamma-1$ 处相减，得 $m_\gamma\le N(\gamma+1)-N(\gamma-1)=O(\log(T+2))$，其中 $m_\gamma$ 为单个纵坐标的解析重数。在上述高度条件下，将中央一半中按重数计的零点数除以这个重数上界，每个词至少有 $cT2^{-d}$ 个容许上述误差的不同纵坐标。设 $R$ 是等权表中任一完整词出现次数的最大值。再要求 $T\ge C'R2^d$，同一词的各次出现便可各选不同的纵坐标。不同完整词的相位集合互不相交，故全表的纵坐标两两不同。[第三章的黎曼–冯·曼戈尔特计数](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)

## 完整带符号零点谱下的有理旋转步进 {#ou-app-pade-arc-error}

[欧拉步进与凯莱步进的比较](ch03-s04-poisson-preparations-and-clock-readouts.md) 取完整带符号泊松零点谱的一个抽样，以 $\phi=\omega\Gamma$ 为不折回的角度，其中 $\omega\ne0$ 固定。对有限的固定中心混合，令每个带符号零点出现对应通常的概率 $W(\gamma)$，并记 $A=\sum_j p_j a/Z_a(u_j)>0$。正纵坐标处的配对权重为 $W(\gamma)+W(-\gamma)=2A/\gamma^2+O(\gamma^{-4})$。由临界线定理，带符号纵坐标可表示此制备所用的全部非平凡零点。正零点计数满足 $N_+(T)=T\log T/(2\pi)+O(T)$。

`ARGUED` 令 $B\to\infty$。若测试函数族 $F_B(x)$ 在 $(0,\infty)$ 的紧子区间上一致趋于连续函数 $F(x)$，且对某个固定 $p>1$ 有 $|F_B(x)|\le C\min(x^p,1)$，则

$$
\frac{B}{\log B}\mathbb E F_B(|\Gamma|/B)\longrightarrow
\frac A\pi\int_0^\infty F(x)\frac{dx}{x^2}.
$$

在远离零的紧区间内，由区间端点的计数式可知，正纵坐标 $\gamma/B$ 的计数测度除以 $B\log B$ 后趋于 $dx/(2\pi)$。该区间上的配对权重一致为 $2A/(B^2x^2)+O(B^{-4})$。黎曼和给出紧区间极限。其余和式分成二进区块，利用配对权重上界 $C/(1+\gamma^2)$ 及 $N_+(T)=O(T\log(e+T))$，归一化后 $x\le\delta$ 的部分有上界 $O(\delta^{p-1})+o(1)$，$x\ge M$ 的部分有极限上界 $O(1/M)$。再令 $\delta\downarrow0$、$M\uparrow\infty$。

`MODEL` 以实增量 $y=\phi/N$ 施行 $N$ 次相同的保范数有理旋转步进。设其连续不折回的奇相位函数 $f(y)$ 在零附近满足 $y-f(y)=\kappa y^m+o(y^m)$，其中 $m\ge3$ 为奇整数且 $\kappa>0$。取 $B=N^{(m-1)/m}/|\omega|$。端点弦误差平方为 $4\sin^2(N(y-f(y))/2)$。用 $x=|\Gamma|/B$ 表示时，它在紧区间趋于 $4\sin^2(\kappa x^m/2)$，局部相位差及全局弦界又给出上界 $C\min(x^{2m},1)$。因此其精确的期望主项为

$$
\mathbb E\,|e^{iN f(\phi/N)}-e^{i\phi}|^2
\sim\frac A\pi\frac{\log B}{B}\,
2\kappa^{1/m}\Gamma(1-1/m)\cos\frac{\pi}{2m}.
$$

其中 Gamma 积分由换元 $t=\kappa x^m$，对 $(1-\cos t)t^{-1-1/m}$ 分部积分，得到 $m\int_0^\infty t^{-1/m}\sin t\,dt$。引入指数阻尼，并由狄利克雷尾项界取零阻尼极限，即得所列系数。增长的角度带 $|\phi|\le P_N$ 上的弦误差一致趋零，当且仅当 $P_N=o(N^{(m-1)/m})$。在该临界角度尺度的固定非零比例处，局部相位差趋于非零常数，取充分小的比例使弦误差也非零。

**对角有理步进的完整族。** 对正整数 $r$ 定义指数函数的 Padé 多项式及其对应旋转

$$
P_r(z)=\sum_{k=0}^r\frac{(2r-k)!r!}{(2r)!(r-k)!k!}z^k,\qquad R_r(y)=\frac{P_r(iy)}{P_r(-iy)}.
$$

该比值对所有实 $y$ 均有定义，且模长为一。从 $f_r(0)=0$ 出发取连续相位 $f_r$，有

$$
1-f_r'(y)=\frac{[r!/(2r)!]^2 y^{2r}}{|P_r(iy)|^2}.
$$

`ARGUED` 记 $h(t)=t^r(1-t)^r$。由于 $h$ 是 $2r$ 次多项式，有限次分部积分即终止，得到

$$
e^zP_r(-z)-P_r(z)=\frac{(-1)^r z^{2r+1}}{(2r)!}\int_0^1 e^{tz}t^r(1-t)^r\,dt.
$$

低于 $r$ 阶的端点导数均为零，而 $h^{(r+k)}(0)=(r+k)!(-1)^k\binom rk$、$h^{(r+k)}(1)=(-1)^{r+k}h^{(r+k)}(0)$。对端点和式用 $r-k$ 重新编号即得上式。所以 $P_r(z)/P_r(-z)$ 的对数导数在零附近为 $1+O(z^{2r})$。因而多项式

$$
P_r(z)P_r(-z)-P_r'(z)P_r(-z)-P_r(z)P_r'(-z)
$$

在低于 $2r$ 次的各项均消失。它至多为 $2r$ 次且首项系数为 $(-1)^r[r!/(2r)!]^2$。代入 $z=iy$ 即证导数恒等式。若 $P_r(iy)=0$，此多项式恒等式迫使 $y=0$，与 $P_r(0)=1$ 矛盾。多项式系数为实数，使分子分母互为共轭，故步进准确保范数。对有理 $y$，其笛卡尔坐标均为有理数。

局部相位差为 $[r!/(2r)!]^2y^{2r+1}/(2r+1)+o(y^{2r+1})$。因此完整谱下均方根误差的阶为 $N^{-r/(2r+1)}\sqrt{\log N}$，准确系数如上。普通凯莱步进对应 $(m,\kappa)=(3,1/12)$，四阶比值 $(1+iy/2-y^2/12)/(1-iy/2-y^2/12)$ 对应 $(m,\kappa)=(5,1/720)$。这计算的是对不折回的连续旋转反复作有理近似时的误差。准确弧旋转可以无积分误差地复合。这两类有理步进在每个增量处均保范数，此处剩余误差来自相位。

**固定总有理次数的最优速率。** 保留同一带符号零点谱。允许任意预先固定的有理响应 $U$，其既约分母次数至多为 $K$，系数为复数，在实轴无极点，且对实数 $x$ 满足 $|U(x)|=1$。在该类中，对原不折回输入 $\phi$，最优均方根弦误差与平均射影保真度亏损的平方根均为 $\sqrt{\log K/K}$ 量级。这也包括预先指定的有理旋转步进在总次数至多为 $K$ 时的复合。一次 $K$ 阶 Padé 步进达到二者的最优量级。

`ARGUED` 为取得一致估计，使用正系数的范数多项式。$P_r$ 的系数比给出 $zP_r''-(2r+z)P_r'+rP_r=0$。令 $f=P_r(z)$、$g=P_r(-z)$，并记 $H=fg$、$J=f'g-fg'$、$S=f'g'$，导数均对 $z$ 取。两个多项式方程给出 $H''=(2r/z)H'+J+2S$、$J'=(2r/z)J+H'-(2r/z)H$ 和 $S'=(4r/z)S+(r/z)J$。消元得

$$
z^2H'''-6rzH''+(2r+8r^2-z^2)H'+2rzH=0.
$$

令 $H(z)=\sum_{k=0}^r(-1)^k a_k z^{2k}$。其中 $a_0=1$，对 $n=2k$ 比较 $z^{n-1}$ 的系数得

$$
\frac{a_k}{a_{k-1}}=\frac{2r-n+2}{n(n-2r-1)(n-4r-2)}>0\quad (1\le k\le r).
$$

因此 $|P_r(iy)|^2\ge1$。相位导数恒等式给出全局界 $|y-f_r(y)|\le\kappa_r|y|^{2r+1}$，其中 $\kappa_r=[r!/(2r)!]^2/(2r+1)$。当 $r=K,N=1$ 时，用 $K!/(2K)!\le(K+1)^{-K}$ 得 $\kappa_K K^{2K+1}\le1/2$。弦误差平方的上界为 $4\min((|\phi|/K)^2,1)$。计数 $K/|\omega|$ 以下的零点并对其余泊松尾项求和，得到期望上界 $\log K/K$ 量级。

为取下界，记 $U^*(z)=\overline{U(\bar z)}$。有理恒等式 $UU^*=1$ 使每个极点 $z_j=a_j+ib_j$ 与其共轭零点按重数配对。因为在实轴满足 $|U|=1$，分子分母次数相同。既约形式为

$$
U(x)=c\prod_{j=1}^m\frac{x-\bar z_j}{x-z_j},\qquad |c|=1,\quad m\le K.
$$

对连续提升相位 $F$，导数为 $F'(x)=-\sum_j2b_j/[(x-a_j)^2+b_j^2]$。每个和项在实轴上的绝对积分为 $2\pi$，故 $F$ 的总变差至多为 $2\pi K$。若 $\omega<0$，在正半轴用 $\overline{U(-x)}$ 代替 $U(x)$，两种亏损及变差界均保留。

将 $[192\pi K,384\pi K]$ 划成 $48K$ 个长度为 $4\pi$ 的区间。相位变差超过 $\pi/12$ 的区间至多有 $24K$ 个。在其余每个区间 $[a,a+4\pi]$ 中，相位 $x-F(a)$ 完整穿过 $[5\pi/12,7\pi/12]$ 的某个 $2\pi$ 整数平移。保留该长度为 $\pi/6$ 的 $x$ 区间。由于 $|F(x)-F(a)|\le\pi/12$，实际相位差 $D=x-F(x)$ 模 $2\pi$ 位于 $[\pi/3,2\pi/3]$。其弦误差平方至少为一，实射影保真度亏损 $\sin^2D$ 至少为 $3/4$。

此处还用到由临界线定理推出的局部零点计数界。第三章所用计数余项 $O(\log T/\log\log T)$ 表明，每个保留的纵坐标区间长度均为 $\pi/(6|\omega|)$，高度为 $K$ 量级，因此均含 $\log K$ 量级的零点出现，且对位置一致。其中每个零点出现的泊松权重至少为 $K^{-2}$ 的固定正倍数。对至少 $24K$ 个互不相交的保留区间求和，两种亏损的期望均至少为 $\log K/K$ 的正倍数，对预先固定的响应一致。由于 $\sin^2D\le4\sin^2(D/2)$，前述弦误差上界也适用于射影亏损。[RH 零点计数界](https://arxiv.org/pdf/1503.00955)

此比较固定了多项式次数代价及原泊松概率律。有理系数的构造、比特复杂度与不折回相位的实际制备仍是实施层面的具体问题。

**固定近似阶的第二系数。** 保持固定 Padé 阶 $r$，记 $m=2r+1$、$\kappa=[r!/(2r)!]^2/m$、$B=N^{(m-1)/m}/|\omega|$ 及 $\eta=2/[(m-1)(m+2)]$。令 $E_N$ 为原不折回的两端点的有向弦误差均方，记 $J=2\kappa^{1/m}\Gamma(1-1/m)\cos(\pi/(2m))$，$\psi$ 为 Euler Gamma 函数的对数导数。其下一系数为

$$
E_N=\frac{AJ}{\pi B}(\log B+C_r)+O(B^{-1-\eta}\log B),\qquad
C_r=1-\log(2\pi)+\frac{\psi(1-1/m)-\log\kappa+(\pi/2)\tan(\pi/(2m))}{m}.
$$

`ARGUED` 记 $g(x)=2(1-\cos(\kappa x^m))$、$\epsilon=N^{-1/m}$。Padé 相位恒等式与偶次范数多项式给出零附近的 $y-f_r(y)=\kappa y^m+O(y^{m+2})$。因此在 $x\le B^\eta$ 时，实际 $N$ 步相位与 $g(x)$ 的弦平方差为 $O(\epsilon^2 x^{m+2})$。利用零点计数界，该差对高度不超过 $B^{1+\eta}$ 的配对权重求和，代价为 $O(\epsilon^2 B^{\eta(m+1)}\log B/B)$。超过该高度，弦误差有界使尾项为 $O(B^{-1-\eta}\log B)$。所选 $\eta$ 平衡这两个误差。

将配对权重换为 $2A/\gamma^2$ 的代价为 $O(B^{-3}\log B)$，因为 $g(x)=O(\min(x^{2m},1))$。把正零点计数写为 Riemann–von Mangoldt 主项加 $O(\log t)$ 余项。对截到 $B^{1+\eta}$ 的 $g(t/B)/t^2$，将余项分部积分，代价为 $O(B^{-2}\log B[1+B^{\eta(m-2)}])$。其中重标度函数的导数在零附近为 $O(x^{2m-3})$，在无穷远为 $O(x^{m-3}+x^{-3})$。由于 $\eta(m-1)<1$，计数误差在所列余项内。将主积分延伸到无穷，得到

$$
\frac{A}{\pi B}\int_0^\infty g(x)\big[\log B+\log(x/(2\pi))\big]\frac{dx}{x^2}.
$$

对一附近的 $s$，同样用上文引入阻尼的 Gamma 积分可得

$$
M(s)=\int_0^\infty g(x)x^{-1-s}dx
=\frac{2\kappa^{s/m}}{s}\Gamma(1-s/m)\cos\frac{\pi s}{2m}.
$$

无穷远的有界性与零处的 $x^{2m}$ 阶保证可在带有附加对数的积分内求导。大括号内的常数项系数为 $-M'(1)-\log(2\pi)M(1)=JC_r$，即证公式。

对同一对单位旋子的实射影保真度，亏损为 $1-\kappa_{\rm proj}=\sin^2D$，其中 $D$ 为不折回相位差。由于 $4\sin^2D$ 恰为两端点各作平方后的有向弦误差平方，其期望恰为频率取 $2\omega$ 时 $E_{2N}$ 的四分之一。步进参数相同，新尺度为 $2^{-1/m}B$，故

$$
\mathbb E[1-\kappa_{\rm proj}]=\frac{2^{1/m}AJ}{4\pi B}\big[\log B+C_r-\tfrac1m\log2\big]+O(B^{-1-\eta}\log B).
$$

两种亏损有不同的精确系数，共用同一个原始完整谱概率律。由临界线定理确定带符号的全谱概率律后，此固定阶展开的证明采用通常的全局零点计数余项。

## 分离频带上的精确有理相位预算 {#ou-app-rational-band-coefficient}

`ARGUED` 有限有理次数在彼此分离的频带间分配总相位变差。沿用前述带符号 Poisson 零点律，取固定的有限有界区间并 $S$，各区间长度为正，合并相交或相接的分量。当 $K\to\infty$ 时，在抽样之前选定一个约化分母次数不超过 $K$、无实极点、且对实数 $x$ 满足 $|U(x)|=1$ 的有理函数。记 $F$ 为连续相位提升，$D(x)=x-F(x)$。损失取 $\ell(d)=2-2\cos d$ 或 $\ell(d)=\sin^2d$，周期平均 $b$ 分别为 $2$ 与 $1/2$。定义频带未归一化损失的最优值

$$
R_{K,\ell}(S)=\inf_U\mathbb E[\mathbf 1_{\{\phi\in KS\}}\ell(D(\phi))].
$$

若 $|S|<2\pi$，则 $R_{K,\ell}(S)=o(\log K/K)$。若 $|S|\ge2\pi$，取满足 $|S\cap[-\rho,\rho]|=2\pi$ 的最小 $\rho$，则

$$
\lim_{K\to\infty}\frac{K}{\log K}R_{K,\ell}(S)
=\frac{A|\omega|b}{2\pi}\int_{S\cap\{|s|>\rho\}}\frac{ds}{s^2}.
$$

所有正负频带共享临界总长度 $2\pi K$。等号时首项系数为零，超过临界值时最优损失仍保有上式给出的正加权贡献。整个区间并共用一个以展开相位为输入的有理函数。

**一致的零点谱转移。** 对离零有正距离的固定有限区间并 $C$，带符号零点的权重满足 $W(\gamma)=A/\gamma^2+O(|\gamma|^{-3})$。将[临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)用于 Riemann–von Mangoldt 公式的辐角项估计。换用坐标 $x=\omega\gamma$，在 $KC$ 内任一子区间上，零点计数与平滑密度的差为 $O(\log K/\log\log K)$。由恒等式 $U(z)\overline{U(\bar z)}=1$，$U$ 分解为单位常数与不超过 $K$ 个因子 $(x-\bar z_j)/(x-z_j)$ 的乘积，非实极点计入重数。因此 $\int_{\mathbb R}|F'|\le2\pi K$。$C$ 上有界测试函数 $s^{-2}\ell(D(Ks))$ 的变差为 $O(K)$，常数对所有响应一致，因为 $\ell$ 满足 Lipschitz 条件。对计数误差作 Stieltjes 分部积分，并用 $\log K/(2\pi|\omega|)$ 替代平滑密度，得到

$$
\frac K{\log K}\mathbb E[\mathbf 1_{\{\phi\in KC\}}\ell(D(\phi))]
=\frac{A|\omega|}{2\pi K}\int_{KC}\frac{\ell(D(x))}{(x/K)^2}\,dx+o(1).
$$

余项在总次数约束下对响应一致。在非零的缩放边界处，同一计数误差界也保证单点的贡献为 $o(\log K/K)$，已包含重数。

**下界。** 将 $\ell$ 的原函数写作 $bd+P(d)$，其中 $P$ 有界且周期。由 $D'=1-F'$ 得

$$
\ell(D)=b+(\ell(D)-b)F'+(P(D))'.
$$

在 $C$ 上取有界非负且有界变差的权重 $q(s)$。末项与 $q(x/K)$ 相乘后积分，经分部积分得到 $O(1)$。由 $|\ell-b|\le b$，可得 $K^{-1}\int_{KC}q(x/K)\ell(D(x))dx\ge b(\int_C q(s)ds-2\pi\|q\|_\infty)-O(K^{-1})$。当 $|S|\ge2\pi$，取 $C=S\cap\{|s|\ge\varepsilon\}$ 与截顶权重 $q(s)=\min(s^{-2},\rho^{-2})$。应用零点谱转移，令 $\varepsilon\downarrow0$，再用中央区间并长度 $2\pi$，得到所述下界系数。

**严格相位预算内的构造。** 取满足 $|T|<2\pi$ 的固定 $r$ 个目标区间之并 $T$，选 $\eta>0$ 使 $|T|+2r\eta<2\pi$。令 $h=3\log(K+2)$、$\delta=h^{-3}$、$M=h^2$。因子 $(x-c-ih)/(x-c+ih)$ 的相位导数为 $p_h(x-c)$，其中 $p_h(u)=2h/(u^2+h^2)$。$p_h$ 的 $2\pi$ 格点周期化之 Fourier 系数为 $e^{-h|j|}$，故一致等于 $1+O(e^{-h})$。保留距 $KT$ 不超过 $\eta K$ 的格点因子，个数至多为 $(|T|+2r\eta)K/(2\pi)+O(r)$。将 $[-MK,MK]$ 分成长度至多 $\delta K$ 的块，把每块剩下的 $v$ 个格点替换为中心取其中之一、宽度为 $vh$ 的单个因子，舍去大区间外的中心。对 $x\in KT$，原块的导数和与替换后的导数均等于 $2vh/(x-c)^2$，相对误差 $O_\eta(\delta+(h\delta+h/K)^2)$。全部远端导数和为 $O_\eta(h/K)$，舍去的尾部为 $O(h/(MK))$。故有限乘积 $Q$ 的相位提升 $H$ 满足 $\sup_{KT}|H'-1|=o(K^{-1})$，其次数为保留的格点因子数再加 $O(h^5)=o(K)$ 个替换因子。

各区间的常相位可进一步校准而保持此界。在每个分量 $KT_j$ 取 $x_j$，若含零则取 $x_j=0$，并取 $\theta_j\in[-\pi,\pi]$ 满足 $e^{i\theta_j}=e^{ix_j}/Q(x_j)$。在包含 $T$ 和零的有界区间上选实 $C^1$ 函数 $g_j$，在 $T_j$ 上等于 $1$，在其他分量上等于 $0$。用次数至多 $\lfloor\sqrt K\rfloor-1$ 的实多项式一致逼近各导数，误差为 $o(1)$，再从零积分并加上精确初值，得 $C^1$ 收敛的多项式 $P_j$。令 $P_K=\sum_j\tan(\theta_j/4)P_j$，将 $Q(x)$ 乘以

$$
\left(\frac{1+iP_K(x/K)}{1-iP_K(x/K)}\right)^2.
$$

此乘子最多增加 $2\lfloor\sqrt K\rfloor$ 的分母次数。在各频带上，其相位一致趋向所需常数，导数为 $o(K^{-1})$。所得单个有理响应在 $KT$ 上的弦误差一致为 $o(1)$。若分量含零，则在零处校准精确，故其损失至多为 $o(1)x^2/K^2$。实际截断二阶矩为 $O(K\log K)$，因为 $\gamma^2W(\gamma)$ 有界且零点计数为 $O(K\log K)$。其余离零区间的概率质量为 $O(\log K/K)$。这给出了严格次临界情形的估计。

**匹配加权首项系数。** 当 $|S|\ge2\pi$，取 $0<r_0<\rho$ 并令 $r_0$ 接近 $\rho$，对 $T=S\cap[-r_0,r_0]$ 应用上述构造。$KT$ 消耗的相位变差至少为 $K|T|-o(1)$，因此外侧至多剩下 $K(2\pi-|T|)+o(1)$ 的变差预算。在 $C=S\cap\{|s|>r_0\}$ 用权重 $s^{-2}$ 应用同一原函数恒等式，导数项从上方用剩余变差乘以 $b r_0^{-2}$ 控制。由零点谱转移得

$$
\limsup_{K\to\infty}\frac K{\log K}R_{K,\ell}(S)
\le\frac{A|\omega|b}{2\pi}\left[\int_C\frac{ds}{s^2}+r_0^{-2}(2\pi-|T|)\right].
$$

令 $r_0\uparrow\rho$，第二项消失。结合下界即得极限，也涵盖等号情形。例如 $S=[-2\pi,-\pi]\cup[\pi,3\pi]$ 时 $\rho=2\pi$，首项系数为 $A|\omega|b/(12\pi^2)$。下一节求这个临界总长度下的损失衰减率。

## 临界有限频带首项消失后的损失尺度 {#ou-app-critical-band-rate}

`ARGUED` 沿用完整带符号 Poisson 零点律、固定非零钟增益 $\omega$ 以及前述有理次数预算。对任一固定有限个正长度有界区间组成的并集 $S$，若分量间正分离且总长度为 $2\pi$，存在 $0<c<C$，使任一弦损失或投影损失在充分大整数 $K$ 下满足

$$
 c\frac{(\log K)^3}{K^2}
 \le R_{K,\ell}(S)\le C\frac{(\log K)^3}{K^2}.
$$

这些估计使用实际零点、重数及其原始概率权重。两界给出每个上述临界并集上的精确阶，常数可依赖固定零点律、钟增益及各区间。端点可取开或闭。下界允许两种半平面上的极点。

**计数与相位绕数。** 置 $T=\log K$、$t=\log T$、$x=\omega\gamma$、$I=KS$，其总长度为 $2\pi K$。带符号零点权重与 $(1+x^2)^{-1}$ 同阶，故在 $I$ 上至少为 $c_1/K^2$。应用上文由临界线定理得到的辐角项估计，在高度与 $K$ 同阶的任意区间内，换为 $x$ 坐标的计数与密度 $(2\pi|\omega|)^{-1}\log(|x|/(2\pi|\omega|))$ 的积分之差为 $O(T/t)$。所以取充分大的固定 $A_0$，长度 $\delta=A_0/t$ 的每个区间均含一个零点。计数公式的左右极限处理端点及全部重数。高度趋于无穷时，固定长度区间的计数至少是其高度对数的正倍数。

将 $U=B_+/B_-$ 分解为因子 $b_j(z)=(z-a_j-ih_j)/(z-a_j+ih_j)$ 的乘积，$h_j>0$，单位常数归入 $B_+$。含重数的总因子数至多为 $K$。记 $p_j(x)=2h_j/((x-a_j)^2+h_j^2)$、$P=P_++P_-$ 为全部核之和，相位导数为 $F'=P_+-P_-$。故 $\int_{\mathbb R}P\le2\pi K$。记 $D=x-F(x)$，损失周期 $p=2\pi$ 或 $\pi$，则 $\ell(D)\ge(4/\pi^2)\operatorname{dist}(D,p\mathbb Z)^2$。

假设选定响应的损失 $Q\le\kappa T^3/K^2$，其中 $0<\kappa\le1$ 待选小。置 $M=1+K^2Q/T=O(T^2)$、$\lambda=1+K^2Q/T^2\le1+\kappa T$。在 $I$ 的各分量分别使用长度 $s=p/16$ 的完整小区间，每个含有相位损失距离 $p\mathbb Z$ 至多 $\eta=s/16$ 的零点的小区间选取一代表点。不满足条件的零点至多 $O(K^2Q)$ 个，充分大 $K$ 时，$|x|\le2\sqrt K$ 内的每个零点均满足。该范围内除有界中央区间外，固定长度小区间均含零点。其余小区间各含 $\gg T$ 个零点，故没有代表点的完整小区间仅 $O(M)$ 个。各分量均有代表点。令 $C$ 为各分量首尾代表点所夹区间的并集，略去的长度 $E=2\pi K-|C|=O(M)$，同一分量内相邻代表点间长于 $2s$ 的间隙总长为 $O(M)$。

在代表点写 $D=pn+e$，其中 $n$ 为整数、$|e|\le\eta$。对长度至多 $2s$ 且 $\Delta n>0$ 的间隙，有 $p\Delta n\le2s+2\eta+\int P_-$，故 $p(\Delta n)_+\le\alpha\int P_-$，其中 $\alpha=p/(p-2s-2\eta)<2$。长间隙上界为其长度加 $2\eta+\int P_-$。仅在各分量夹区间内求和，给出各区间端点相位差之和的上界 $\alpha\int_C P_-+O(M)$，计入各分量两端有界误差。记 $V=\int_{\mathbb R\setminus C}P$，直接积分及次数预算给出同一差值和的下界 $V+2\int_C P_--E$。因此 $V+\int_C P_-=O(M)$。负因子仅 $O(M)$ 个，各分量内绕数跳跃绝对值之和为 $O(M)$，同一分量内任意两个有序代表点 $u,v$ 满足 $\int_u^v P\le v-u+O(M)$。

**选择正因子极点。** 必要时反射 $x$，使 $I$ 的最右端点 $L$ 非零，响应变为 $\overline{U(-\bar z)}$，权重相应反射，估计保持成立。于是 $|L|$ 与 $K$ 同阶，下文区间 $[L-5d,L-d/4]$ 均在此分量内部。对 $[K^{1/3},K^{2/3}]$ 内的二进尺度 $d$，取壳区间 $J_d=[L-2d,L-d]$。称满足 $d/2\le L-a_j\le4d$ 的因子为局部因子，每因子至多归入四个尺度。令 $\tau_j=\int_L^\infty p_j$。由 $\sum\tau_j\le V$，存在一个壳使局部尾质量总和为 $O(M/T)=O(\lambda)$。对局部因子有 $\tau_j=2\arctan(h_j/(L-a_j))$。局部高度至多 $d$ 者的高度和为 $O(d\lambda)$，高度超过 $d$ 者只有 $O(\lambda)$ 个。局部高度至多 $d$ 者共 $O(d)$ 个，因为每个在 $[L-5d,L-d/4]$ 内贡献固定的正核质量，而由代表点夹住的此区间质量为 $O(d)$。对 $J_d$ 上各非局部核有 $p_j(x)\le C\tau_j/d$。事实上，若中心 $a_j\ge L$，则 $\tau_j\ge\pi$ 且距离至少 $d$。其他非局部中心距壳至少 $d/2$，当 $L-a_j>4d$ 时还至少为 $(L-a_j)/2$。若 $h_j\le L-a_j$，用平方反比界及 $\tau_j\gg h_j/(L-a_j)$；否则用 $\tau_j\ge\pi/2$ 及 $p_j(x)\le1/|x-a_j|$。故全部非局部因子的核质量为 $O(V)=o(d)$。

选固定的大 $J_0$ 和固定的小 $\varepsilon>0$，删去局部因子中 $h_j<\varepsilon$ 者各半径 $J_0h_j$ 的区间。它们与 $J_d$ 交集总长为 $O(J_0\varepsilon d)$，含有 $O(J_0\varepsilon dT+dT/t)$ 个零点。另有不满足条件的 $O(K^2Q)=o(dT)$ 个零点。在 $J_d$ 内每个完整 $s$ 小区间取第一、第三四分之一窗口，每个均有 $\gg T$ 个零点。固定 $J_0$ 后取充分小的 $\varepsilon$，至少 $d/(3s)$ 个小区间的两窗口各留有满足条件的点。其不相交点对 $u,v$ 满足 $s/4\le v-u\le3s/4$。由 $F(v)-F(u)=v-u-p\Delta n-\Delta e$ 与 $|\Delta e|\le s/8$，这些相位增量到 $2\pi\mathbb Z$ 的距离之和至少为 $d/24$。

每个删去的窄因子之删区间，要么被某点对夹在其间，要么与各点对内部不相交。把该因子对各点对的带符号相位增量，用含其中心的点对的整周转和其他点对的零代替。误差总和至多为删区间外尾质量的两倍，至多 $8/J_0$。故 $O(d)$ 个窄因子的总误差对充分大的 $J_0$ 至多 $d/100$。非局部因子贡献 $o(d)$。取 $H=C_H\lambda$，其中 $C_H$ 为充分大的常数。高度超过 $H$ 的局部因子个数 $O(d\lambda/H+\lambda)$，故总质量至多 $d/100+o(d)$。利用到 $2\pi\mathbb Z$ 的距离的次可加性，至少 $c_2d$ 个局部因子满足 $\varepsilon\le h_j\le H$。删去 $O(M)$ 个负因子后仍有 $d$ 量级的正候选因子。

长度 $b$ 的区间含候选中心至多 $O(b+H+M)$ 个，包含重数。将区间两侧扩展 $H$ 并用代表点夹住，多出的长度为 $O(M)$。每个被夹住的候选因子至少贡献 $\pi$ 核质量，再应用代表点区间界。固定 $a_0=1/20$，取 $R=\beta T/t$，其中 $\beta>0$ 为小的固定常数，置 $B=H+10R+10$。排除距 $I$ 中损失大于 $K^{-2a_0}$ 的任一零点 $B$ 以内的中心、距长于 $2s$ 或绕数跳跃非零的间隙 $B$ 以内的中心，以及距任一负因子中心 $B+T^4$ 以内的中心。第一类涉及 $O(K^{2a_0}T^3)$ 个零点，其他类别涉及 $O(M)$ 个长度 $O(M)$ 的间隙或中心。这里 $B=O(T)$ 且 $2a_0<1/3$，故由中心计数界，排除的候选总数为 $o(d)$。取剩余的 $w=c+ih$，使 $B_+(w)=0$ 且 $\varepsilon\le h\le H$。在 $[c-B,c+B]$ 内每个零点损失至多 $K^{-2a_0}$。对留出 $2s$ 边距的此邻域内任一子区间 $J'$，用代表点夹住，两端超出长度各至多 $2s$。绕数恒定且夹区间内 $P_-=O(M/T^4)$，因此 $\int_{J'}P\le C(|J'|+1)$。

**增长圆盘内的邻近极点控制。** 令 $G(z)=B_+(z)^m-e^{imz}B_-(z)^m$，弦损失取 $m=1$，投影损失取 $m=2$。它在上半平面全纯且模至多 $2$。实轴上其模平方等于弦损失或投影损失的四倍。选定邻域内每个零点有 $|G|\le2K^{-a_0}$。对实区间 $J=[c-h/2,c+h/2]$，记 $q_j=a_j-ih_j$ 为两个乘积各因子的下半平面极点，重复指标计入重数。对 $x\in J$，令 $n_x(r)$ 计数满足 $|q_j-x|\le r$ 的极点。当 $0<r\le4R$，每个被计因子在 $[x-2r,x+2r]$ 内贡献 $\pi$ 的核质量，故 $n_x(r)\le C(r+1)$。当 $0<r\le1$，在 $J$ 任一点可能进入该计数的指标总数仅 $O(h+1)$，因为每个在两侧扩展二后的 $J$ 中贡献 $\pi$ 质量。每个指标的计数作用范围长度至多 $2r$，故 $\int_J n_x(r)dx\le C(h+1)r$。

置 $S(x)=\sum_{|q_j-x|\le4R}\log(8R/|q_j-x|)$。积分计数函数得到

$$
 S(x)=n_x(4R)\log2+\int_0^{4R}n_x(r)\frac{dr}{r}.
$$

大小 $r$ 的两界给出 $\int_J S(x)dx\le ChR$，其中用到了 $h\ge\varepsilon$ 与 $R\ge1$。且 $\int_J P\le Ch$。因此 $J$ 内有长度至少 $h/2$ 的可测集 $E_*$，其上 $P(x)\le C_1$ 且 $S(x)\le C_1R$。

对每个 $x\in E_*$ 置 $Q_x(z)=\prod_{|q_j-x|\le4R}((z-q_j)/(8R))^m$，令 $H_x=Q_xG$。此乘子清除所有邻近极点及其完整重数，故 $H_x$ 在圆盘 $|z-x|\le R$ 及其邻域全纯。消去分母后，$H_x$ 每项的各局部因子模长至多一，因为 $|z-q_j|$ 与 $|z-\bar q_j|$ 均至多 $5R$。对外侧因子有 $|z-q_j|\ge3|x-q_j|/4$。恒等式 $|b_j(z)|^2=1-4h_j\operatorname{Im}(z)/|z-q_j|^2$ 给出 $|b_j(z)|^2\le\exp(CR p_j(x))$。将各界相乘，由 $P(x)\le C_1$，圆盘上 $|H_x|\le2e^{C_2R}$。实区间 $|y-x|\le R/4$ 内 $|Q_x(y)|\le1$，故其上各实际零点 $|H_x(y)|\le2K^{-a_0}$。

**由实际零点网格作插值。** 置 $N_*=\lfloor R/(4\delta)\rfloor$，其增长如 $\beta T/(4A_0)$。从各区间 $[x-R/4+2j\delta,x-R/4+(2j+1)\delta]$ 选一实际零点，$0\le j<N_*$。它们均在精确邻域中且距 $x$ 至多 $R/4$，彼此至少相隔 $|i-j|\delta$。记这些结点的多项式 $W_*(z)=\prod_j(z-y_j)$。若 $x$ 为结点，直接应用样本界。否则在 $x$ 处作 $H_x$ 的 Lagrange 插值，其围道余项为

$$
 \frac{1}{2\pi i}\oint_{|z-x|=R}\frac{H_x(z)W_*(x)}{(z-x)W_*(z)}\,dz.
$$

余项模至多 $2e^{C_2R}3^{-N_*}$。插值系数绝对值之和至多 $(R/(4\delta))^{N_*-1}2^{N_*-1}/(N_*-1)!\le(6e)^{N_*}$。选 $\beta$ 使 $(\beta/(4A_0))\log(6e)<a_0/2$，则样本贡献至多 $2K^{-a_0/2}$。由 $R=o(T)$，余项为 $O(K^{-c_3})$，其中 $c_3>0$ 固定。在求值点 $|Q_x(x)|=e^{-mS(x)}\ge e^{-mC_1R}$，故恢复邻近极点的代价仅为 $e^{O(R)}=e^{o(T)}$。于是对每个 $x\in E_*$ 有 $|G(x)|\le C K^{-c_4}$，其中 $c_4>0$ 固定。

上半平面在 $w$ 处的 Poisson 测度于 $J$ 上密度至少为 $4/(5\pi h)$，故赋予 $E_*$ 至少 $2/(5\pi)$ 的质量。对有界次调和函数 $\log(|G|+K^{-c_4})$ 作 Poisson 次平均。它在 $E_*$ 上至多为 $-c_4T+O(1)$，其余处有固定上界。因此 $|G(w)|\le C K^{-c_5}$，其中 $c_5>0$ 固定。在选定正因子零点处有 $|G(w)|=e^{-mh}|B_-(w)|^m$。各负因子由上半平面模长公式满足 $1-|b_j(w)|^2\le2h/|c-a_j|$。故 $1-|B_-(w)|^2\le2h n_-/T^4=O(1/T)$，充分大 $K$ 时 $|B_-(w)|\ge1/2$。这迫使 $h\ge(c_5/m)T-O(1)$，当固定 $\kappa$ 充分小时与 $h\le H=C_H(1+\kappa T)$ 矛盾。所有估计对允许的响应一致，得匹配下界。

**临界构造。** 取 $h_0=4\log(K+2)$ 与 $w_0=C_0(\log K)^2$。从 $I$ 各分量的非零端点向内裁去长度 $2w_0$，若有零端点则保留之，得到精确逼近区间并集 $I_0$。中心为 $2\pi j$、宽度 $h_0$ 的无穷正因子格点具有相位导数 $1+O(K^{-4})$。保留距 $I_0$ 至多 $w_0/2$ 的因子中心。若有 $r$ 个分量，扩展后的并集长度至多 $2\pi K-rw_0$，故节省 $rw_0/(2\pi)-O(r)$ 个次数。舍去 $|c_j|>K^4$ 的中心，导数代价为 $O(h_0/K^4)$。将各补集间隔从中点分开，剩余中心按最近端点归入一侧，每个边界中心仅计一次。在各侧及外部射线上按距端点的距离 $[d,(1+1/16)d)$ 分块，从 $d=w_0/2$ 开始，共 $O_S(\log K)$ 块。对每一块，在所属一侧距 $I_0$ 端点 $d$ 处取 $c$。于是 $\operatorname{dist}(c,I_0)=d$，块内各中心均满足 $|c_j-c|\le d/16$。置 $y=1/(x-c)$、$a_j=c_j-c$，在 $|y|\le2/d$ 上定义

$$
 E(y)=\exp\left(\tfrac12\sum_j[\log(1-(a_j+ih_0)y)-\log(1-(a_j-ih_0)y)]\right).
$$

对数取在一处的解析分支。此处 $|a_j|,h_0\le d/16$，每个中心的对数差为 $O(h_0/d)$。一块含 $O(d)$ 个中心，故圆盘上 $|E|\le e^{C_5h_0}$。实 $y$ 时 $|E|=1$，它与其复共轭的比即为精确块乘积。用 $E$ 的次数 $m_0=\lceil C_6\log K\rceil$ 的 Taylor 多项式与其系数共轭多项式的比替换该乘积。清去 $x-c$ 的幂后得到次数不超过 $m_0$ 的有理响应，实零点与极点相消。$|y|\le1/d$ 上的 Cauchy 估计给出 Taylor 误差至多 $H_0 2^{-m_0}$、导数误差至多 $C H_0d(m_0+1)2^{-m_0}$，其中 $H_0=e^{C_5h_0}$。固定且充分大的 $C_6$ 使该多项式在此实区间的模至少 $1/2$。由 $|dy/dx|\le d^{-2}$，相位导数误差至多 $CH_0^2(m_0+1)2^{-m_0}/d$，充分大的 $C_6$ 使分子为 $O(K^{-5})$。全部替换仅需 $O((\log K)^2)$ 个次数，取固定的大 $C_0$ 即可由节省的预算支付。

每块估计在整个并集上成立，因为其参考点距 $I_0$ 至少为 $d$。所得乘积 $U_0$ 在各保留分量上满足 $|F'_0-1|=O(K^{-3})$。在第 $j$ 分量内取一点，选 $\theta_j\in[-\pi,\pi]$，使乘以 $e^{i\theta_j}$ 后该点相位精确，置 $v_j=\tan(\theta_j/4)$。将包含 $S$ 的固定区间仿射映到 $[0,1]$，在各相邻分量间隙中选固定阈值 $u_j$。实 Bernstein 多项式

$$
 B_{n,u}(z)=\sum_{k\ge\lceil nu\rceil}\binom nk z^k(1-z)^{n-k}
$$

由二项尾概率估计，在距阈值正距离的各分量上一致指数逼近阶跃函数 $1_{z>u}$。取充分大的 $n=O_S(\log K)$，则多项式 $P(x/K)=v_1+\sum_{j<r}(v_{j+1}-v_j)B_{n,u_j}(z(x/K))$ 在第 $j$ 分量一致逼近 $v_j$，误差 $O(K^{-3})$。将 $U_0$ 乘以 $((1+iP)/(1-iP))^2$，该因子在实轴为单位模，约化次数至多 $2n$，相位 $4\arctan P$ 逼近 $\theta_j$。取充分大的固定 $C_0$ 支付全部分块及相位校准次数。从各标定点积分 $U_0$ 的导数界，得保留并集上模 $2\pi$ 相位误差 $O(K^{-2})$，归一化零点律下该处损失至多 $O(K^{-4})$。仅在非零端点舍去条带，其上 $|x|$ 与 $K$ 同阶，零点计数 $O_S((w_0+1)\log K)$，权重为 $O(K^{-2})$，由有界损失得上界。零端点也适用此构造。抽样前选定的同一有理响应适用于全部分量，总约化次数不超过 $K$。

## 三枚高度能识别哪些共钟分划？ {#ou-app-three-heights-clock-partitions}

`MODEL` 另一种测量只需三枚标定的零点高度。把四个有序位置看成两条路线上的各两次施门，每次制备独立选择一个分划。其每块各自独立抽取前三个正零点之一，同块各位置共用这一高度。三个高度的已知概率为 $a,b,c>0$，和为 $1$。在每个位置对素数 $p=11,13$ 各读一个 $\pm1$ 符号，条件均值为 $\cos(\gamma\log p)$。给定四个高度后，各符号独立。对三个高度取行 $(1,\cos(\gamma\log11),\cos(\gamma\log13))$ 得到的行列式介于 $0.04512312$ 与 $0.04512313$ 之间。将这一矩阵逐位置求逆，可从观测乘积的总体均值恢复四个高度标签的有序联合分布。[双素数读数与零点标定](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295564603)

`ARGUED` 当三种高度等概率时，每个分划给出的标签序列概率只取决于哪些位置标签相同。三个标签能实现 $14$ 种相等模式。选取每种模式的一个代表，与至多三块的 $14$ 个分划配成矩阵；按分划细化排序，矩阵为对角元非零的三角阵，故秩恰为 $14$。若概率不全相等，把其中两个不等的概率记作 $a,b$，并依次以 $0,1,2$ 标记三个高度。设 $d$ 是四块全独立的混合权重，$s$ 是仅前两位置相连的权重。观测矩阵解码后的序列概率满足 $P(0012)=abc(ad+s)$、$P(1102)=abc(bd+s)$，两式相减即可恢复 $d$。对其余每个分划，给不同块指派不同标签，先减去已求出的较细分划所贡献的概率，再除以各块标签概率之积。如此可恢复全部 $15$ 个权重。

误差也随标定改变。由上述两个序列的概率差求 $d$，差值误差被放大 $1/(abc|a-b|)$ 倍。取 $(a,b,c)=(1/2,1/4,1/4)$ 时放大倍数为 $128$。这是对完成素数读数解码后的一个差值的估计。[三高度反演、秩与误差计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295680472)

`CERT` 若再给这四个位置加一个参考位置，仍在每一位置读同样两个素数信号，权重的选择就会改变可见的制备。此时有 $52$ 种共享分划，解码得到 $3^5=243$ 个有序标签序列的概率。三个高度的权重依次取 $(1,1,1)/3$、$(1,1,2)/4$、$(1,2,3)/6$，三张概率表的列秩依次为 $41,51,52$。例如在中间这组配重下，按块大小型 $5,41,32,311,221,2111,11111$，给每个有标号分划赋系数 $-3,3,1,-4,-2,8,-32$（$311$ 表示一个三元块和两个单元块）。正系数和与负系数绝对值之和各为 $105$。分别除以 $105$，便得到两种不同的混合制备，却给出相同的 $243$ 个序列概率。这可以逐词检验：每个块内若有不同标签，该分划对这个词的概率为零，否则每块乘一次其标签权重。这个例子说明，四位置实验中的非均匀标定可能在增加参考位置后丢失一个可辨方向。[五位置系数与秩的推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296293276)

`CERT` 若仪器按已经读到的符号舍弃一部分序列，应从逐拍能解码的观测量出发。另取第一、第二、第四个正零点纵坐标；在第 $j$ 拍，对每个所选素数 $\ell$ 记录确定的符号 $\operatorname{sgn}\cos(2^{j-1}\gamma\log\ell)$。从 $2,3,5,7,11,13$ 中选素数，前四拍每拍均能分清这三个高度的唯一两素数组合为 $\{5,13\}$；到第五拍最少需三个，$\{3,5,11\}$ 或 $\{3,5,13\}$ 均可。现在只保留前两拍解码高度相同的记录。五拍剩下 $81$ 种标签串，若以每次发起的制备为分母计其概率，三种高度全等权重、恰有两项权重相等、三项互异时，所得矩阵的秩依次为 $14,29,30$。例如取 $(1,1,3)/5$，筛选前可恢复全部 $52$ 种分划权重，筛选后有 $23$ 个不可辨方向。为何再给总通过率也无法找回它们？记前两拍原本属于同一块的概率为 $\alpha$，高度权重为 $p_i$。首拍为 $i$ 且通过的原始概率是 $p_i[\alpha+(1-\alpha)p_i]$。若只知通过后的首拍频率，以 $p_i$ 相除后对 $p_i$ 拟合直线，其截距加斜率恰为总通过率的倒数；两项不同权重已足以定出这条线。[素数符号解码、筛选秩与通过率](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296790797)

<a id="ou-two-clock-jensen-cutoff"></a>

两段等时，速率分别为零与一。用共同延迟 $t$ 探测抽中一段的速率，把期望读数与以两段平均速率探测所得读数比较。精确取 $H=\kappa\log(1/t)/t$，当 $t\downarrow0$ 时，混合与平均速率的读数之差在 $\kappa>2/(\pi\log2)$ 时最终为正，在 $0<\kappa\le2/(\pi\log2)$ 时最终为负。[临界谱带宽上的截尾计算](appendix-a-prime-weights-at-critical-bandwidth.md#ou-two-clock-jensen-cutoff-proof)

## 三时刻记忆与独立记录数 {#ou-app-window-memory}

用首三对零点等概率制备标签 $i$。在保留该标签时，两档相位增益的反转对比读数分别为 $v_1(i)=D(\gamma_i)$ 和 $v_2(i)=D(\gamma_i/2)$。两者与常数函数张成全部三标签函数，所以可以用独立的相位读出噪声分别测量下文字符的实部和虚部。

`ARGUED` 将首三对零点按以下两种平稳方法编入时钟。把三个已选零点标签编号为 $\mathbb Z/3$。第一台钟在双向无限序列的每个位置独立均匀赋值。第二台钟每三个位置为一组，独立均匀抽取 $U,V$，依次写入 $U,V,-U-V$，不同组独立。再独立均匀选取三个可能的组起始偏移，使序列在位置平移下平稳。两台钟均在独立的速率 $\lambda$ 的 Poisson 时刻前进一个位置，每个时刻读当前位置。

第二台钟的任意两个不同位置都是独立均匀的，因为同组内任意两个位置已经决定另外一个，但它们自己的联合律仍然均匀。于是两台钟的全部双时刻转移矩阵均为 $P_\tau=e^{-\lambda\tau}I+(1-e^{-\lambda\tau})\Pi$，其中 $\Pi$ 的每个元素都为 $1/3$。这些矩阵在所有分割处精确拼接。

三时刻实验能区分两台钟。令 $\chi(j)=e^{2\pi i j/3}$，它可由前述两个增益与常数的线性组合作为条件均值读出，实部与虚部分别测量。在三个时刻独立施加测量噪声，求三个字符的乘积均值。对相邻两段时长 $s,t>0$，记 $u=\lambda s,v=\lambda t$。第一台钟的均值为 $e^{-(u+v)}$。第二台钟的均值多出

$$
\frac{uv}{3}e^{-(u+v)} .
$$

两段都无跳时三个标签相同，乘积为一。只出现两个不同位置时，字符均值为零。三个位置各不相同时，第二台钟仅在三者恰好组成一个完整组时有非零均值，此时字符乘积恒为一。为此两段须各跳一次，且第一个位置恰在组首，其概率给出上式。取 $u=v=1$ 时额外项达到最大值 $e^{-2}/3$。所以，即使端点转移矩阵精确拼接，三时刻记录仍能揭示路径记忆。还可固定一套门律，只改变起始制备。

`MODEL / ARGUED` **等时会合后共用一套门律。** 外接装置用抵达时的切向比较量的绝对值制备寄存器，单转置于根态 $s=0$，双转置于根态 $s=1$。两个根态各在一个七态分量内，颜色均为 $0$。从每个根以对称权重 $1/2$ 连到颜色 $a=0,1$ 的两个邻态，再从每个邻态以对称权重 $1/4$ 连到颜色 $b=0,1$ 的两个专属叶态。当 $a=s$ 时，每个叶态有权重 $3/4$ 的自环。否则把两叶以该权重相连。在三个同步检查点前各独立抽取一次门，两路共用同一套等权配对的置换及其逆。采用经典 RH，两路用同一个实际非平凡零点 $\rho=1/2+i\gamma$（$|\gamma|\ge14$）作标定。令 $z=(\rho-1)/\rho$、$A=1-\lvert(1+z^2)/2\rvert^2$，以固定且不扰动寄存器的折叠投影给颜色 $0,1$ 分别报 $A,3A$。第二步回到根态的概率为 $1/2$。回根的路径与最后一步从叶态折回邻态的路径合占 $5/8$，在两路上给出相同的词分布。其余 $3/8$ 均布在奇偶性为 $s$ 的词上。因此任意两个检查点的联合律都相同，完整词 $000$ 的概率却分别为 $1/4,5/32$，三时刻记录的总变差为 $3/8$。把已施的门按相反顺序逐一求逆，寄存器即复位。[腰面等长路线](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [凯莱判据](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-fejer-gap) · [门的分解与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7386344669) 对以共用相位控制预备圈数的腰面路线，[只读奇偶性也能保留有限高度的判路差](appendix-g-fixed-clock-shutters.md#ou-waist-shared-offset-odd-clicks)。

`ARGUED` 上一段的三时刻检验可以直接放在极小正交弧的拐点上。取单位 $S^3$ 上的正交球面三角形，两直角边为 $a,b\in(0,\pi/2)$，直达角为 $d$，满足 $\cos d=\cos a\cos b$。用 $T(x)=-K\log\cos x$、$K>0$ 标定时长，所以 $T(d)=T(a)+T(b)$。按两台钟的制备，在起点、拐点和终点采样。设 $w=\lambda T(d)$，固定 $d$ 与标签跳率 $\lambda$。与独立标记钟相比，区块钟的三点额外项在所有允许的直角边分割中恰有一个最大值，

$$
\frac{w^2 e^{-w}}{12},\qquad
\cos a=\cos b=\sqrt{\cos d}.
$$

事实上，两边的无量纲时长之和固定为 $w$，乘积只在各等于 $w/2$ 时取最大值。对这个最优拐点，若保持 $\lambda$ 固定并令 $d\downarrow0$，额外项为 $\lambda^2K^2d^4/48+O(d^6)$。若每个 $d$ 都能调节标签钟，则取 $\lambda=2/T(d)$ 可使额外项保持 $e^{-2}/3$，代价是所需跳率按 $4/(Kd^2)$ 发散。

`ARGUED` 若实际采用的恒速钟按每条短弧的长度记时，在相同的等边直角几何中令速度为 $v>0$，两段各耗时 $a/v$。同一个三点检验此时的额外项为 $(\lambda a/v)^2e^{-2\lambda a/v}/3=\lambda^2d^2/(6v^2)+O(d^3)$，因为 $a/d\to1/\sqrt2$ 且 $a=d/\sqrt2+O(d^3)$。两段总时长与直达时长的比值趋于 $\sqrt2$。因此在角度可独立标定、实际跳率固定的这两种制备下，测得的三点信号按二次或四次衰减，可以检验给正交弧选用的计时律。

`ARGUED` 极小弧上三点额外项的测量代价取决于能否读出标签。先假设每条独立记录能在三个时刻无误识别实际标签。在前述两台钟的等边实验中，置 $u=v=m$、$\alpha=m^2e^{-2m}/3$、$d_0=1-e^{-m}$。以 $P$ 表示独立标记钟的三标签律，$Q$ 表示区块钟的三标签律。对任一有序三元组 $x,y,z\in\mathbb Z/3$，有

$$
Q(x,y,z)-P(x,y,z)=\frac{\alpha}{27}\big(3\mathbf1_{x+y+z=0}-1\big).
$$

两台钟仅在两段各跳一次且踩中组首的分量上有区别。该分量占 $\alpha$；区块内三标签均匀取在九个和为零的三元组上，独立制备则在全部 $27$ 个上均匀。特别地，三个标签全不相同时必有和为零。该事件在两台钟下的概率依次为 $2d_0^2/9$ 与 $2d_0^2/9+4\alpha/9$。用事件频率在两概率的中点作判别，因其二项方差也是 $O(m^2)$，对任一固定的正误差容许值，$O(m^{-2})$ 条记录已经足够。

这个量级对能读出完整三标签的观察者也不能再降低。独立标记钟的核为 $K=(1-d_0)I+d_0\Pi$，故 $P(x,y,z)=K_{xy}K_{yz}/3$。对 $x\ne y,\ y\ne z$ 的 $12$ 个格子，此概率均为 $d_0^2/27$；其中 $6$ 个是全不同，另 $6$ 个是首尾相同。在 $\chi^2(Q\Vert P)=\sum(Q-P)^2/P$ 中，这些格子合计贡献 $30\alpha^2/(27d_0^2)$。其余格子的概率至少为常数乘以 $m$（当 $m$ 充分小时），贡献仅为 $O(m^3)$。因此

$$
\chi^2(Q\Vert P)\sim 10m^2/81 .
$$

独立重复 $n$ 次后，总变差至多为 $\tfrac12\sqrt{(1+\chi^2(Q\Vert P))^n-1}$。若两类判错率均至多为 $1/4$，则须 $n=\Omega(m^{-2})$。因此在固定跳率和理想标签读出的条件下，所需记录数按弧角 $d$ 的量级，在对数钟下为 $\Theta(d^{-4})$，在恒速钟下为 $\Theta(d^{-2})$。只读带噪的相位均值时能否达到同样代价，还需考察相应的记录分布。

`ARGUED` 如果每个时刻只能读出一个相位符号，可以直接计算探测路径记忆的代价。等概率选取上文两档增益中的一档 $k$，记录所选档位。再等概率选窗口 $B,F$，在 $F$ 中将二元相位读数反号，最后以一半概率换成一个独立公平符号。保留零点标签 $i$ 时，所得符号的条件均值为 $v_k(i)/4$。记一次输出为 $y=(k,\sigma)$，其条件概率矩阵为 $G_{iy}=(1+\sigma v_k(i)/4)/4$。同一条记录在三个时刻的仪器噪声条件独立。

令 $U_{ij\ell}=(3\mathbf1_{i+j+\ell=0}-1)/27$，下标按模 $3$ 相加。对每个输出三元组 $(a,b,c)$ 记

$$
L_{abc}=\sum_{ij\ell}U_{ij\ell}G_{ia}G_{jb}G_{\ell c},\qquad
p^*_{abc}=\tfrac13\sum_i G_{ia}G_{ib}G_{ic}.
$$

两钟的输出概率之差恰为 $\alpha L_{abc}$。当 $m\downarrow0$ 时，两钟大概率保留起点标签，独立标记钟的输出概率趋于 $p^*_{abc}>0$。记输出分布为 $P_G,Q_G$，逐格相除得 $\chi^2(Q_G\Vert P_G)/\alpha^2\to C=\sum_{abc}L_{abc}^2/p^*_{abc}$。

`CERT` 在首三对零点上，对全部 $64$ 个输出格计算得 $0.000014948<C<0.000014949$。因而至少有一格的概率相差固定非零常数乘 $\alpha$。重复独立记录并统计该格频率，配合前述乘积分布下界，把两种错误率都压到 $1/4$ 所需的记录数恰为 $\Theta(m^{-4})$。固定跳率与这个读数方案，对数计时要求 $\Theta(d^{-8})$ 条，恒速计时要求 $\Theta(d^{-4})$ 条。这里估计的是指定仪器探测三时刻记忆的代价。

`ARGUED` 如果同一时刻能保留标签并重复读数，增加多少读数才能恢复理想标签的记录数？每个时刻固定作 $r$ 次单位增益读数，每次沿用公平符号替换，且给定标签时噪声独立。标签 $i$ 给出正号的概率为 $p_i=(1+v_1(i)/4)/2$。

`CERT` 首三对零点给出 $0.03385<\delta<0.03386$，其中 $\delta=\min_{i\ne j}|p_i-p_j|$。将正号频率归给最近的 $p_i$，Hoeffding 界给出每条记录中至少一个标签误判的概率至多 $6\exp(-r\delta^2/2)$。取足够大的常数乘 $\log(1/m)$ 作为重复深度，便能把此界压到 $\alpha/18$ 以下。三标签各异的事件在每种钟下的概率误差均至多为此值，原本的 $4\alpha/9$ 差异仍保留固定比例，事件概率仍为 $O(m^2)$。于是 $O(m^{-2})$ 条记录足以分辨两钟。

`ARGUED` 在这个逐次独立且限幅的相位读数模型中，对数阶深度也是必要的。对固定的符号记录，任意标签三元组下的似然至多是另一三元组下的 $3^{3r}$ 倍，因为任一符号的条件概率落在 $[1/4,3/4]$。记观测后的分布为 $P_r,Q_r$。利用 $\sum|U_{ij\ell}|=4/3$ 和输出概率是条件似然的凸组合，逐格有 $|Q_r-P_r|/P_r\le(4/3)\alpha\,3^{3r}$。平方并对 $P_r$ 取平均即得单条记录的卡方散度上界。如果 $r=o(\log(1/m))$，用 $O(m^{-2})$ 条独立记录得到的总变差仍趋于零。要把两种错误率都压到 $1/4$ 且保住理想记录数，固定于每个时刻的读数深度因此恰需 $\Theta(\log(1/m))$ 阶。实验前提是在重复读数期间标签保持不变。

### 共同高度制备能让两条路线同读几次？ {#ou-four-click-shared-preparation}

还可调节路线本身，问两个不同的末端旋子能否在**同一套制备和保留率**下给出全部相同的三位概率。取对称的等时、等长腰球路线，使两转路线的外腿角长同为 $\epsilon$，一转路线与之共端点。安装初值与每次重抽均服从 Haar 分布。给定安装、高度与地址，点击逐次独立，每次独立重抽高度并按该高度抽地址。以概率 $\lambda$ 取窗 $[992,1008]$ 内的五零点制备，其余取同窗均匀制备。两路共用安装保留率 $\rho\in(0,1]$。在 $\epsilon\approx0.0510458512781165$ 弧度、$\lambda\approx0.5212318912268274454$ 邻近存在一组精确解，两枚末端旋子角参数的正切分别约为 $0.00758705$、$0.00629340$。`ARGUED / CERT` 对给定安装，将点击概率对高度和地址取平均，再减去 $2/3$。在 $0\le t\le1/20$ 上，两路线参数随 $\epsilon$ 严格增大，混合制备的安装方差满足 $a_\lambda^{\prime\prime}(t)<-0.0048$。两参数间的割线斜率严格减小，在 $\epsilon=1/256,1/8$ 异号，故每个待检 $\lambda$ 有唯一、连续变化的方差匹配角长。沿此匹配角长，所得三阶中心矩差在一个 $\lambda$ 小区间的两端严格异号，因此区间内有一点使两个矩同时匹配。[对称路线与二阶匹配](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7338209290)

安装一经重抽，前后各段便独立。每段只有三个或更少的点击时，其联合概率只用到已经匹配的一至三阶矩，所以任意三个固定取时均给出逐项相同的概率。若四个取时的相邻间隔为正整数 $k,l,m$，只有安装从头保留到尾，四阶中心矩差 $d_4$ 才会进入。较低阶边缘都相同，十六个单元格的有符号差依奇偶交替，故总变差恰为 $8\rho^{k+l+m}|d_4|$。两个圆角各取 17 个等距节点、径向取五点 Gauss 求积，可精确积分最高十六次的安装多项式。用笛卡尔单项式矩另算一遍，两者均给 $d_4\in(-2.2180180,-2.2180179)\times10^{-10}$。连续四次的总变差约为 $1.77441437\times10^{-9}\rho^3$。[双参数存在证书与四位总变差](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7339227386)

### 一个点击怎样改变下一脉冲的概率？ {#ou-post-click-prediction}

一次点击能把下一脉冲的预测概率提高多少？考虑每次独立重抽高度和地址、只保留安装的情形。记 $p$ 为给定安装后，对高度和地址平均所得的点击概率，$B=1$ 表示点击。每个间隙以概率 $r\in(0,1)$ 保留 $p$，否则从固定分布独立重抽，该分布的头两矩为 $e=\mathbb E p>0$ 和 $v=\mathbb E p^2$。给定当前 $p$ 和已有全部记录，本次用独立的伯努利随机量发出该位，成功概率为 $p$。各间隙保留或重抽的决定独立于当前隐变量、过去记录及发射随机量。记间隙开始前、上一次观测后的隐变量后验分布的一、二阶矩为 $z,w$。若观测到当前脉冲点击 $B=1$，按似然重新赋权所得的后验均值为 $Q=(b+rw)/(a+rz)$，其中 $a=(1-r)e$，$b=(1-r)v$。再经过一个间隙，下一脉冲也点击的概率为 $a+rQ$。固定此前记录，记发射前 $p$ 的条件均值为 $u=a+rz>0$、方差为 $\sigma^2=b+rw-u^2$。与跳过当前观测相比，看到点击使下一脉冲的预测概率增加 $r(Q-u)=r\sigma^2/u$。当 $p$ 已确定时，增量为零。若当前观察到 $B=0$，要预测再次未点击，应将潜在概率换为 $1-p$，用它的制备矩和后验矩代入同一公式。

::: {.theorem #ou-binary-refresh-post-click-image lean="D5/S3/Observer/Conditioning/BinaryRefreshExactImage.attainable_interval"}
设实数 $a>0$、$0\le b\le a$、$r>0$，令 $c=(\sqrt{a^2+rb}-a)/r$。当 $0\le z\le1$、$z^2\le w\le z$ 时，$Q(z,w)=(b+rw)/(a+rz)$ 的值域恰为 $[2c,(b+r)/(a+r)]$。对区间中每个 $y$，恰有一个 $z\in[c,1]$ 使 $Q(z,z^2)=y$。
:::

::: {.proof}
由 $b=2ac+rc^2$ 得 $(a+rz)(Q-2c)=r[(z-c)^2+w-z^2]\ge0$。为得到上界，将 $w$ 换成 $z$，所得比值因 $a\ge b$ 随 $z$ 单调不减。在确定性支 $w=z^2$ 上，$z$ 从 $c$ 增至 $1$ 时，曲线连接区间两端。导数 $r(z-c)[2a+r(z+c)]/(a+rz)^2$ 在 $z>c$ 时严格为正，这就给出该支上参数的唯一性。完整证明由 Lean 内核检查。
:::

作为抽象二元模型的算例，令重抽时等概率取 $p=1/4$ 或 $3/4$，保留概率为 $1/2$。于是 $a=1/4$、$b=5/32$、$c=1/4$。允许全部可行的保留矩时，$Q\in[1/2,7/8]$，下一位的预测概率落在 $[1/2,11/16]$。上端点由 $p=1$ 的点质量实现。若从上述两点分布平稳启动，实际记录中的 $p$ 始终取原来的两个值，仅由这两个支撑点已可将下一位的预测限制在 $[1/2,3/5]$。若继承分布给高点击率的质量为 $s\in[0,1]$，下一位概率为 $(3+3s)/(6+4s)$。 更一般地，隐态 $S=\pm1$ 等概率，给定 $S$ 后点击率为 $(1+hS)/2$。两次曝光之间以概率 $r$ 保留隐态，否则独立重抽，且给定轨迹后各次发射独立，其中 $0<h,r<1$。若 $x$ 是发射前的条件状态均值，看到一次点击或落空后，下次发射前的均值分别为 $F_\pm(x)=r(x\pm h)/(1\pm hx)$。

`ARGUED` 从平稳初值 $x=0$ 出发，两种更新都递增。令 $s_n=F_+^n(0)$，长度为 $n$、末位为点击的历史，能达到的极端均值就是 $F_+(-s_{n-1})$ 和 $s_n$。无限过去的极限取 $s=\lim s_n$，满足 $hs^2+(1-r)s-rh=0$。在 $\operatorname{arctanh}x$ 坐标下两种更新的压缩率至多为 $r$。两幅 $F_\pm([-s,s])$ 在 $r\ge(1+h^2)/2$ 时相接或重叠，极限预测填满区间；低于门槛时每层都分出两个互离的小区间，给出 Cantor 集。原例 $h=r=1/2$ 的末位点击预测，凸包约为 $[0.520498268,0.591506351]$。令 $L,U$ 为末位点击、过去无限长时预测概率支撑的下端和上端。对这个模型产生的精确端点，取 $A=2U-1=hs$、$B=2L-1=hF_+(-s)$，故 $0<A<1$、$-A<B<A$。从固定点与末位更新得到 $r=[1+A-(1-A)B/A]/2$、$h=\sqrt{A(1+A)/r-A}$。 [极值历史与预测支撑](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7343639780) · [由极端概率反演](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7344084850)

只保留最近 $n$ 个符号时，为什么交替串让更早的历史最难忘掉？以两个极端先验计算该后缀的似然 $P_+,P_-$。分式更新的行列式恒为 $r(1-h^2)$，故预测跨度正比于 $(P_+P_-)^{-1}$，比例仅依赖 $n,h,r$。固定两份似然各自的重抽分段，令 $\phi=\operatorname{arctanh}h$。除去公共因子，重抽后每段的因子是 $\cosh(k\phi)$，其中 $k$ 是段内符号和。互换两份分段再平均，首段符号和为 $u,v$ 时得到 $[(1-s^2)\cosh((u+v)\phi)+(1+s^2)\cosh((u-v)\phi)]/2$。以各段长度的奇偶性核对，交替串使偶段和为零、奇段和为 $\pm1$，两奇首段同号，同时最小化每一项。因此交替串达到最大跨度 $W_n$。在交替坐标下单步矩阵为 $\bigl(\begin{smallmatrix}-r&-rh^2\\1&1\end{smallmatrix}\bigr)$，其特征值 $\lambda_\pm=(1-r\pm\sqrt{(1+r)^2-4rh^2})/2$ 给出 $W_n^{1/n}\to\theta=|\lambda_-|/\lambda_+$。中点预测的最坏绝对误差为 $W_n/2$。用自然对数评分时，在同一后缀可达的完整历史上最小化最坏超额损失，最优报告使两端的 Bernoulli 散度相等。负熵在整个预测区间上的二阶导数介于 $4$ 与 $4/(1-A^2)$，故对所有后缀取最大的最小风险 $R_n$ 满足 $W_n^2/2\le R_n\le W_n^2/[2(1-A^2)]$，从而 $R_n^{1/n}\to\theta^2$。 [后缀宽度的交替极值](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7345416995) · [两端预测的最优对数评分](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7346924673)

`ARGUED` 若观察者已看过全部历史，只需把下一次点击概率传给别人，应该传多少个标签？误差至多 $\varepsilon$ 时，最少标签数 $M(\varepsilon)$ 就是用半径 $\varepsilon$ 的闭区间覆盖预测支撑所需的个数。在预测坐标 $y=2p-1$ 上，两更新是 $f_\sigma(y)=r(y+\sigma h^2)/(1+\sigma y)$，$\sigma=\pm1$，凸包为 $[-A,A]$。前述双曲坐标收缩和 $r<(1+h^2)/2$ 时的严格分离给出下面的圆柱区间。支撑是整段时，$M(\varepsilon)=\lceil A/(2\varepsilon)\rceil$。若两个首层区间分离，空隙可以节约报告值。记每个后缀像相对于全区间的长度为 $L_w$，令 $d$ 是 $\lim_n n^{-1}\log\sum_{|w|=n}L_w^d=0$ 的唯一解。此时 $0<d<1$，$M(\varepsilon)$ 与 $\varepsilon^{-d}$ 同阶。原因是分式线性映射在任何后继区间内的长度倍率与在父区间上的平均倍率之比，始终介于 $(1-s)/(1+s)$ 与其倒数之间。在长度首次达到误差尺度时停止细分，得到大小相当、互不相交的一批区间，且其相对长度的 $d$ 次幂之和有统一正下界和有限上界。`CERT` 以 $h=1/2,r=7/15$ 为例，十六位词的导数和给出 $0.67890<d<0.68160$。再取一个严格正的十二次偶多项式，检查一次传递后相对原函数的残差在两个候选指数下处处异号，可把夹区收紧到 $0.68013824020<d<0.68013824025$。具体地，将 $[0,1/6]$ 分为 2,048 个闭区间，对文末所引七个有理系数构成的 $g(y)=\sum_{j=0}^6a_j(6y)^{2j}$ 用二阶导数余项作逐格 Taylor 外包。两个指数下带正确符号的残差分别大于 $2.09\times10^{-11}$ 与 $1.70\times10^{-11}$。因此在此模型中，知道完整过去后一次编码下一次预测，只需 $d\log_2(1/\varepsilon)+O(1)$ 位。[预测支撑的覆盖数与可复算的指数夹区](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7347551184) · [正多项式的单步区间证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7347934199)

`ARGUED` 若接收者按对数损失评分，标签的放置还要考虑概率靠近边缘时的代价。整段支撑上令 $U=\arcsin A$。用 $N$ 个标签传一次预测时，最优的最坏超额损失为 $R_N=U^2/(2N^2)+U^4[1/36-\tan(U)/(9U)]/N^4+O(N^{-6})$。取 Fisher 坐标 $x=\arcsin(2p-1)$，一个中点为 $x$、半长为 $a$ 的单元，其两端的最优风险为 $a^2/2-(1/12+\tan^2(x)/9)a^4+O(a^6)$。因而等距网格给出首项。令 $h_0=U/N$，将每个网格点 $t$ 移至 $t+h_0^2[\tan t-t\tan(U)/U]/9$，就能使各单元的四阶代价也相等。对可达支撑上任意编码器和 $N$ 个接收端报告取极小值，最坏值遍及全部可达概率。上界对各单元取其最优报告。任一编码器都须让 $N+1$ 个网格端点中的两点共用标签，其两点最优风险至少等于某一相邻单元的风险。校正网格上各单元风险的最小值与最大值有相同的二阶、四阶系数，夹出所列展开。若支撑为前述 Cantor 集，由可达区间上散度的二次界，保证最坏超额损失不超过 $\varepsilon$ 所需的标签数与 $\varepsilon^{-d/2}$ 同阶。[有限报告的四阶对数损失](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7348184897)

`ARGUED` 探测器若只能保存最近 $n$ 个符号，并且只能从 $N$ 个读数中选一个，该怎样放置读数？设后缀 $w$ 的预测端点为 $l_w,u_w$。为了保证绝对误差不超过 $e$，可把所有报告限制在全局预测区间 $[a,b]=[(1-A)/2,(1+A)/2]$，因为投影到这个区间只会缩短与真值的距离。因此分给它的可行读数构成 $[u_w-e,l_w+e]\cap[a,b]$。有一个这样的区间为空，就需要更长的记忆。否则取最靠左的右端点作读数，删去所有包含它的区间，直至没有区间为止。每次决定读数的区间与以后选中的区间都不相交，因而这个过程用了最少的读数。

只发一位时，考虑两个全局端点。两个读数必须分别照顾两端，可把它们推到 $a+e,b-e$ 来使覆盖尽量向内延伸。最佳误差因此恰为 $\max_w\min(u_w-a,b-l_w)/2$。当两首层区间分离或刚接触时，保存最后一个符号即可达到完整历史的一位精度。若两区间严格交叠，则每个有限深度都有后缀区间把 $1/2$ 包在内部，误差严格大于完整历史的 $A/4$。这是因为对任意 $h^2<A'<A$，两次更新把偏差区间 $[-A',A']$ 的像并起来仍覆盖它，故中心始终有一条留在该内区间的逆轨。若分别计入原始记忆的 $n$ 位和一次报告的 $\lceil\log_2 N\rceil$ 位，达到误差 $e$ 的最小合计为 $[1/\log(1/\theta)+d/\log 2]\log(1/e)+O(1)$，整段支撑取 $d=1$。最长后缀区间宽度 $W_n$ 与 $\theta^n$ 的比值趋于正的常数，故令其至多为 $2e$ 所需的记忆长度只差常数位。完整历史的覆盖数给出另一项下界。反过来令后缀宽度至多 $e/2$，再把每个后缀的一个可达端点报告到距它至多 $e/2$ 的覆盖中心，两次误差相加就给出保证。[有限后缀与有限报告的联合误差](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7349085327) 在刚相接的临界点，$N$ 个报告恰在每个等距内切点都是后缀端点时达到完整历史的误差 $A/(2N)$。$N\ge3$ 时有理校准无法取等，而一个二次校准恰用四位达到四报告精度。[临界分割的证明与算例](appendix-d.md#ou-critical-grid-finite-suffix)

改用对数评分仍可沿用同一条一位编码规则。若 $l_w+u_w\le1$，把后缀归到较小报告，其余归到较大报告。写 $T=\max_w\min(u_w,1-l_w)$，$R(a,T)$ 为区间 $[a,T]$ 上的最优等散度风险。此一位规则恰以 $R(a,T)$ 为最坏风险：较小报告若负责 $w$，须同时照顾 $a,u_w$，较大报告须照顾 $l_w,b$。散度在同时取补后不变，故后者等价于照顾 $a,1-l_w$。用 $[a,T]$ 的等散度报告及其补数即可达到下界。[一位对数评分的最优后缀划分](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7349433895)

## 六个位置的共钟标定与双次接受读数 {#ou-app-six-position-weight-calibration}

`MODEL` 误差放大也可以从准备阶段控制。取六个标号位置，固定 $203$ 种共享分划的未知混合。每次制备中，各分块独立地从三种高度按权重 $p$ 取一个标签，块内位置共用它；每条记录可读出完整标签串。例如取第一、第四、第十一个正零点纵坐标，在第 $j$ 拍记录 $\cos(2^{j-1}\gamma\log\ell)$ 的符号，素数 $\ell=5,13$ 的两位在六个位置都可解码。给定分划，由各块颜色权重相乘即可算出每个记录的概率，得到 $729\times203$ 矩阵 $T(p)$。均匀时列秩为 $122$；三个正权重互异且足够接近均匀时为 $198$，其中有十个方向的信号比一阶偏移更弱。[六位置矩阵与零点读出](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297047036)

`ARGUED` 怎样分配标定次数才能使这些薄弱方向尽量可见？令 $p_0=(1,1,1)/3$，各设置为 $p_j=p_0+t q_j$，其中 $\sum_i(q_j)_i=0$、$\|q_j\|_2\le1$，$t>0$ 充分小。逐次保留设置标签，设置 $j$ 占试验比例 $h_j$，以各设置的记录概率误差的欧氏范数平方作加权平均。因此观测矩阵纵向叠放 $\sqrt{h_j}T(p_j)$。设计间的比较固定同一个 $198$ 维子空间，即五维共同核的正交补。若某设计还丢失该子空间内的方向，其最小奇异值记为零。每 $89$ 次中取 $25$ 次用 $p_0$，另 $64$ 次用 $p_0+t(1,0,-1)/\sqrt2$。在可辨子空间上，这个分配使最小奇异值的 $t^2$ 首项系数达到可实现的最大值 $32/(125\sqrt{89})\approx0.027136$。例如置 $t=1/80$，直接计算叠放矩阵的最小正奇异值并除以 $t^2$，得到约 $0.0271073$。五个不可见方向仍存在；分配次数改善的是可辨方向上的精度。在这个预算下，写 $u=\sum_j h_j\|q_j\|^2$，最弱方向首项系数的平方至多为 $(128u-89u^2)/62500$，其顶点在 $u=64/89$。上述两档分配达到该界。[两设置的分配系数与证明](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297636889)

`MODEL / ARGUED` 三色制备可以直接用六个素数门位实现。[经典 RH 定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) 给出非平凡零点的实部 $1/2$。在不高于 $T$ 的正纵坐标中按重数均匀抽取 $\gamma$，给定它以后独立抽取六个符号 $b_p$，各自均值为 $\cos(\gamma\log p)$，其中 $p=2,3,5,7,11,13$。把 $64$ 个地址等分成三个色箱与一个弃箱，落入弃箱便重新抽取。每个分划块独立制备一个被接受的颜色，同块的位置共用它。令 $N(T)$ 为按重数计的正纵坐标数，$L=2\pi N(T)/T$。对六个余弦乘积使用固定频率的陆道公式，地址概率的一阶偏差正比于 $-s(b)/L$，其中 $s(b)=\sum_p b_p\log(p)/\sqrt p$。

在每 $89$ 次已接受的带设定标记试验中，取 $25$ 次用各箱均含八对相反地址的译码。另 $32$ 次按 $s$ 从小到大等分四箱，弃去一个内侧箱，再有 $32$ 次先将所有符号反转后送入同一译码。按上述欧氏误差度量，$L^2$ 乘最弱可见奇异值趋于 $0.0268890$，在等容分箱和固定配比下达到最大值。在 $203$ 个分划的均匀混合处，多项抽样的 Fisher 信息按各词概率的倒数对平方误差加权。在这个参考混合处，令高度上限 $T\to\infty$，使最弱 Fisher 信息首项最大的两种反向排序设定的合计份额约为 $0.6817233$，两者平分。改变分划混合会改变词概率及其 Fisher 权重。这些份额按已接受的试验计；原始零点抽取成本还取决于每次试验要独立制备多少个块。[分箱、信息矩阵与精确配比](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7298007518)

`MODEL / ARGUED` 保留弃箱作第四个标签，还可以检验两次制备是否共用谱高。两次门字用同一译码分成四个各含 $16$ 个地址的箱，在每次选定的纵坐标下独立重抽各符号，记录有序的两个标签。比较整对共用一个纵坐标和各自重抽纵坐标两种协议，不对任何标签筛选。两种协议在任一截断高度下具有相同的单标签边缘律。在 $T\to\infty$ 时，联合律的总变差在所有此类译码中最大为 $5/16$，两种协议先验等可能时一次判对的最高概率为 $21/32$。只读素数 $11,13$ 的两个符号就能达到：共谱高时，两个标签相同、相差一位、相差两位的每个有序表格项分别为 $9/64,3/64,1/64$；独立谱高给每项 $1/16$。判决只须检查两标签是否相同。[共享与独立谱高的最优四标签判别](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7298426713)

若两次都通过否决筛选才保留，这三个标签该怎样分配？`MODEL / ARGUED / CERT` 在上述共谱高制备的极限中，所有均衡译码的条件同色概率最高为 $9/13$。任选三个符号坐标，把三立方体的一对对顶点定为否决，其余六点围成六边形，取任一组交替的三条边作为三个保留标签。其他三个坐标自由。这样有 $160$ 个无序最优三元组。两次都通过的概率为 $39/64$，通过后每个对角表项为 $3/13$，每个非对角项为 $2/39$。若各自重抽谱高，极限条件表的九项均为 $1/9$。因此这套译码的完整条件表给出总变差 $14/39$。全局同色上界的整数核查用六立方体上的核 $3^{6-d}$，其中 $d$ 为汉明距离。用核对还可取的第三个箱作整数上界，取等迫使三个保留箱都是余维二的坐标面。再计数这些面的不交三元组便得上述取等情形。[均衡否决的极值与整数证据](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7299374468)

到有限谱高 $T$ 时，令 $N(T)$ 按重数计数正纵坐标，$t=T/(2\pi N(T))$。在上述三坐标最优族中，条件同色概率的一阶修正为 $-(20/169)t\sum_{p}\log(p)/p$，求和遍历所选三枚素数，余项为 $O(t^2+\log^2(3T)/N(T))$。在本仪器六枚素数中，充分大的 $T$ 选出 $7,11,13$。 若只保留无序谱箱，同箱也可能来自独立重抽。[五箱比较器](appendix-d-agreement-counts-and-height-reuse.md#ou-unordered-heat-bin-copy-moment)可在乘积均值里消掉这部分贡献。

## 临界窗中的高度标签与成对点击 {#ou-retained-critical-height-readouts}

取[第 592 个零点进入临界窗的固定腰球路线](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md)。两枚末端旋子分别正比于 $(745,144,0,0)$、$(756,65,0,0)$。

两路的单次点击同律后，还能检验其高度制备吗？ `ARGUED / CERT` 在恰好容纳第 592 至 706 个零点的临界窗内，额外记录“抽中第 592 个零点”这一位。设两路的单次点击率已在所有安装上一致。在线性约束给出的全部高度权重上，第一路减第二路的标记率填满一个闭区间，两个端点约为 $0.1683934134$ 和 $0.2468372462$。若不预设两路已匹配，每路仍须在全部坐标上使用同一份固定高度分布。此时使用下方区间证书中列出的 21 个四元数方向 $H$，同时读取各方向的原始点击概率和这个标记率，两组可达报告的最小最大坐标差约为 $0.0002412128057044358$。各坐标可各自加有界误差时，首次可能共报的误差半径为该距离的一半。两路在 115 个高度上共有 230 个非负权重。标记率的两个端点各用 23 个非零权重满足 21 个点击率等式和两个质量归一化等式。用同一方阵的转置求对偶读数后，其余 207 列的最小松弛量分别大于 $0.01694$ 和 $0.02353$。对于联合报告，取两路分别含 10 和 13 个高度的制备，使 22 个坐标差的绝对值相等；一个系数绝对值和为一的对偶读数给出相同的距离下界，其余 207 列的松弛量均大于 $0.00002194$。[高度标记与 22 项概率读数的区间证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7340209281)

也可以只看点击。令两次曝光间以共同概率 $0<\eta\le1$ 保留高度，其余时候按同一路线原制备独立重抽。是否保留的选择独立于高度，给定两次高度和事先选好的安装，两次分别独立抽取门地址与点击随机量。若 $f_s(n,h)$ 是路线 $s$ 在高度 $n$、安装 $h$ 的点击率，两路全部安装的单次点击率相同时，两次均点击的概率差为 $\eta\Delta_{hk}$，其中 $\Delta_{hk}=E_1[f_1(n,h)f_1(n,k)]-E_2[f_2(n,h)f_2(n,k)]$，每个期望按各自路线的高度权重计算。两个单次边缘已经匹配，四种二位报告的差为两个 $+\eta\Delta_{hk}$ 与两个 $-\eta\Delta_{hk}$，因此总变差恰为 $2\eta|\Delta_{hk}|$。在这一临界闭窗，先装在 $j$、再装在 $1$，对全部单次全角度同读制备，最小总变差约为 $0.007052107421436576\,\eta$。若固定 $(1-i-j-k)/2$ 连读两次，相应最小值约为 $0.003076397345245946\,\eta$。这两个下界都能达到。分别最大化 $\Delta_{hk}$，使它在负半轴上最接近零。对这两个安装次序，最优值分别为 $-0.003526053710718288$ 和 $-0.001538198672622973$（近似值）。每组最优解有 23 个严格正的支撑权重，其余 207 列的对偶松弛量分别全部大于 $0.0006485$ 和 $0.0007875$。[两种安装次序的可达端点和对偶证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7340359818) 若两组点击共用的是同一次零点抽样的有序档位，[三个同步总体矩可恢复分段计数](appendix-d-agreement-counts-and-height-reuse.md#ou-paired-click-bin-count-recovery)。

## 一根探测轴怎样分辨两张高零点表？ {#ou-app-two-high-zero-tables-one-axis}

沿用[有限字典的霍普夫弦判据](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)，固定 $s=\lambda/2=1/2$，读出 $W(h)$ 的 $(k,j)$ 两分量。实际零点由 [@thm-ou-ch03-imported-rh] 落在临界线上。取 Odlyzko 的 `zeros4` 与 `zeros5`，每表各有 $10\,000$ 行，编号分别从第 $10^{21}+1$ 与第 $10^{22}+1$ 枚正零点起。按表头补回整数偏移后，允许每个印刷高度独立地在 $\pm10^{-6}$ 的闭区间内变动。表头把这个精度描述为可能精度，以下保证以该误差盒为条件。两表共用已标定的 $(k,j)$ 标架，探测轴可取任意单位方向。分辨半径是两个不同行标签首次可以共用一个报告时的误差上界。它等于最坏间距的一半，两分量用欧氏误差，标量用绝对误差。 [原表 zeros4](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros4) · [原表 zeros5](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros5)

`ARGUED` 对两个相邻行，把较低高度移到其误差区间的上端 $a$，把较高高度移到其区间的下端 $b$。两表均在 $h>s$，$k$ 随高度严格增加而 $j$ 严格减少。沿 $k$ 分量非负、$j$ 分量非正的单位轴，最坏投影差由这两个内端点给出。两分量的最坏欧氏弦也在同一对端点取得。由于两坐标单调，比较相邻行便足以排除所有远隔行对。弦的半长为

$$
\frac{\|W(b)-W(a)\|_2}{2}=\frac{s(b-a)}{\sqrt{(s^2+a^2)(s^2+b^2)}}.
$$

`CERT` 两表各自的唯一最短弦分别来自 `zeros4` 的第 $1635,1636$ 行与 `zeros5` 的第 $6442,6443$ 行，行号从 $1$ 起。记两弦的单位方向为 $u_4,u_5$，均朝高度增加的方向。用精确有理内积比较，在这两个方向上，每表仍由自己的同一行对限制间距，其余相邻对都有严格余量。这个次序对两方向系数非负的非零线性组合也成立。因此各表沿自身最短弦就能达到两分量的分辨半径，分别约为 $1.27438439\times10^{-43}$ 与 $2.34360426\times10^{-45}$。 [逐表证书与复算](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7292492681)

**合并目录的绝对间距。** 沿 $u_5$ 读出，`zeros4` 的最小投影差以及两表交界处的投影差都严格大于 `zeros5` 的最短弦长。因此合并目录的分辨半径仍为约 $2.34360426\times10^{-45}$。单位投影至多保留这条最短弦的全长，取等要求轴沿 $u_5$，所以该轴在反号意义下唯一。

**逐表保留的比例。** 把每表在共用轴上的分辨半径除以其自身的最佳半径，再取两者较小值。任一单位轴与两条最短弦的绝对夹角余弦给出各表比例的上界。两弦的锐夹角记为 $\Delta$。给 $u_4,u_5$ 各选一个符号，使它们在轴 $n$ 上的投影均非负。较小投影的两倍至多是两投影之和，再由柯西不等式，这个和至多为 $\max(\|u_4+u_5\|,\|u_4-u_5\|)=2\cos(\Delta/2)$。轴沿 $u_4+u_5$ 时两项同为 $\cos(\Delta/2)$，且其余行对仍留有余量，所以这个角平分线达到最优值。最小比例损失 $1-\cos(\Delta/2)$ 落在 $[4.81505973815431,4.81505973815433]\times10^{-42}$。沿 $u_5$ 读出时，较差的逐表比例是 $\cos\Delta$。转到角平分线才使这个比例达到 $\cos(\Delta/2)$。 [共用轴证书与复算](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7292805883)

## 三个带标签均值的有向面积 {#ou-app-labelled-common-delay-area}

`MODEL / CERT` 由经典黎曼猜想的冻结定理，全部非平凡零点可写成 $\rho=1/2+i\gamma$。沿用素数幂扫描所用的四次窗，取 $B=1/16$，给满足 $|\gamma|\le T$ 的带符号零点按重数赋权 $h(\gamma)=(3B/4)\operatorname{sinc}^4(B\gamma/4)$。记总权重为 $Z_T$，余弦加权和为 $V_T(s)=\sum_{|\gamma|\le T}h(\gamma)\cos(\gamma s)$，完整谱的总权重记为 $Z_\infty$。在直达弧和正交折路的终点相同的算例中，给两路分别指定制备权重 $h(\gamma)(1-\sigma\sin(B\gamma)/2)$，其中 $\sigma=+1$ 对应直达弧，$\sigma=-1$ 对应折路。这个指定是仪器假设。[经典黎曼猜想的冻结定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [素数幂扫描所用的四次窗](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) · [正交转弯与续接路径](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-isotropic-continuations)

每种归一化制备分别读取 $\mathbb E e^{i\gamma t}$ 的实部与虚部。在所有信号送入共同的仿射探测器之前，只对第二个参考的谱均值施加标定的 $\pi$ 相移，第一个参考与路线制备均采用零附加相位。三个带标签的均值依次为 $(u,0),(-u,0),(u,\sigma v)$。这里 $u=V_T(t)/Z_T$，$v=[V_T(t+B)-V_T(t-B)]/(4Z_T)$，三次读数共用 $t=\log 2+Bx$、截高 $T$ 及探测映射 $y\mapsto Ay+b$。若 $\det A>0$，以第二点为原点取两条差向量，行列式为 $2u\sigma v\det A$。只保留任意两个带标签的读数时，取两路的滞后和截高相同时，两条差向量互为镜像，可用旋转配齐，再用平移配齐起点。整个三点算例允许两条候选路线各自拟合滞后、截高、探测矩阵和平移。

取 $x\in[29/64,37/64]$，先对完整谱使用四次窗的显式公式：中心为 $t$ 和 $t-B$ 的窗只含 $\log 2$ 处的素数幂原子，中心为 $t+B$ 的窗内没有原子。再对略去的带符号纵坐标的总权重作界，便有 $u<0<v$，对每个 $T\ge8192$ 及完整谱均成立。例如 $x=1/2$ 且取完整谱时，$-Z_\infty u$ 在 $(0.0650,0.0654)$ 内，$Z_\infty v$ 在 $(0.0325,0.0328)$ 内，故直达弧的行列式为负。若探测矩阵的最小奇异值至少为 $g>0$，三次读数合计的 Frobenius 误差低于 $0.017g/Z_\infty$ 时，在上述整个范围内均可按行列式定向判别。[素数窗围界与锐误差半径](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7300442495) 若仪器只报告功率，两档参考光也能辨别带符号的倾斜制备。[四个带标签端口功率](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#ou-labelled-port-power-radius)

## 固定时滞恢复高度的局部检验常数 {#ou-app-fixed-lag-local-testing}

在[固定算术时滞实验](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)中，固定谱截断以及给定比较器两种结果后的记录条件律 $K_0,K_1$。点击概率 $p$ 对应记录律 $P_p=(1-p)K_0+pK_1$，各次重复相互独立。记录可保留另行抽取的谱标签，两个候选高度必须共用该标签的抽样与接受规则。

`ARGUED` 令 $\mu=K_0+K_1$ 和 $k_i=dK_i/d\mu$。记录关于 $p$ 的 Fisher 信息为

$$
I(p)=\int\frac{(k_1-k_0)^2}{(1-p)k_0+pk_1}\,d\mu .
$$

取 $q$ 处的值就得到 $\chi^2(P_p\Vert P_q)$ 中 $(p-q)^2$ 的系数。保留条件均值相差 $D_Q>0$ 的有界得分，可得 $D_Q^2\le I(1/4)\le16/3$。

正向折线的点击概率是 $p(h)=1/4+h^{-2}/[8(1+h^{-4}/16)]$。取两个高度 $h_0=U+o(b_U)$ 与 $h_1=U+t b_U+o(b_U)$，其中 $t\ne0$ 固定，$0<b_U=o(U)$ 且 $U\to\infty$。若重复 $N_U$ 次且 $N_U b_U^2/U^6\to\kappa\in(0,\infty)$，两类误判率中较大者的最小可能值趋于

$$
\Phi\!\left(-\frac{|t|\sqrt{\kappa I(1/4)}}8\right),
$$

其中 $\Phi$ 是标准正态分布函数。

点击概率差为 $\Delta p\sim-tb_U/(4U^3)$。在第一条记录律下，单条记录的似然比为 $1+\Delta p\,g$，其中得分函数 $g=(k_1-k_0)/[(1-p(h_0))k_0+p(h_0)k_1]$ 零均值、一致有界，二阶矩趋于 $I(1/4)$。展开对数似然比后，三阶余项之和为 $O(N_U|\Delta p|^3)=o(1)$。线性项的中心极限定理和二次项的集中给出均值 $-v/2$、方差 $v=\kappa t^2 I(1/4)/16$ 的正态极限。交换两条记录律可知，在第二条记录律下，原对数似然比的极限均值为 $v/2$，方差相同。以一为阈值的似然比检验达到上述极限。等先验下的最小平均误判率给出较大误判率的下界。

把临界线定理 [@thm-ou-ch03-imported-rh] 用于 Littlewood 的辐角项估计，由零点计数公式可知，每个目标附近 $O(1/\log\log U)$ 内存在实际零点。若 $b_U\log\log U\to\infty$，可以取两个不同的实际纵坐标，仍满足同一局部尺度。 [推导及实际零点对](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7290679063)
