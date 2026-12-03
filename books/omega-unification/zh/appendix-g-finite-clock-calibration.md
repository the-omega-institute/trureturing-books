# 用有限分拆与角速度标定时钟

[正交时钟的可加性](appendix-a-two-shape-tangent-clocks.md#ou-shape-isotropic-speed-transport)

## 只用有限分拆标定 {#ou-clock-discrete-splits}

`ARGUED` 取 $L>0$、整数 $M\ge2$，置 $d=L/M$。在网格 $kd$ 上记读数为 $F_k$，其中 $0\le k\le M$ 且 $F_0=0$。若所有 $i+j\le M$ 的分拆误差均至多为 $\varepsilon$，网格最佳一致拟合的锐界为 $\varepsilon(1-2/(2M-1))$。两读数的界按 $\gcd(i,j)$ 个网格步长修正。两个不同的正指标满足 $i+j\le2M-1$，所以允许的最大界出现在 $(M-1,M)$。取 $F_0=0$、$F_k=\varepsilon$（$0<k<M$）及 $F_M=3\varepsilon$ 即可达到该界。

若只测试单位腿分拆，设每个 $1\le k<M$ 都满足 $|F_{k+1}-F_k-F_1|\le\varepsilon$，并记 $e_k=F_{k+1}-F_k-F_1$。于是 $jF_i-iF_j=(j-i)\sum_{k<i}e_k-i\sum_{i\le k<j}e_k$。在两个指标段上取相反的极端符号，可以使任意一对取等。取 $F_1=\varepsilon$ 时读数非降。此时网格最佳拟合的最坏误差为

$$
\varepsilon\max_{1\le i<M}\frac{(M-i)(2i-1)}{M+i}.
$$

较大指标在 $j=M$ 处取得最大值。剩余的最优指标由 $\sqrt{2M^2+M}-M$ 两侧的可用整数给出。当 $\varepsilon>0$ 时，误差除以 $\varepsilon M$ 后趋于 $6-4\sqrt2$。 [锐网格拟合与插值](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7291363765)

## 有限范围内的常速钟 {#ou-clock-constant-speed-band}

`ARGUED` 若角速率为常数 $v>0$，对数坐标下的用时是 $f(x)=\arccos(e^{-x})/v$。由严格凹性，$x+y\le L$ 上的一致拼接缺陷恰为 $\varepsilon_L=2f(L/2)-f(L)$。这类凹读数的两点拟合目标随较大坐标 $y$ 递增，故在 $y=L$ 处取最大值。最优斜率为 $K=f'(x_*)$，其中 $x_*$ 是 $(L+x_*)f'(x_*)=f(x_*)+f(L)$ 的唯一解。残差在 $x_*$ 和 $L$ 取得符号相反的两个极值。

令 $s=\sqrt2-1$。当 $L\downarrow0$，最优坐标满足 $x_*/L\to s^2$，一致误差为

$$
E_L=\frac{\sqrt{2L}}v\left[\frac{s}{2}+\frac{s^2}{12}L+O(L^2)\right].
$$

代入 $x=tL$ 并展开 $\arccos(e^{-x})$，首项目标是 $(\sqrt t-t)/(1+t)$，在 $t=s^2$ 取得非退化最大值。该处的第一修正项系数为 $s^2/12$。又因 $\varepsilon_L\sim s\sqrt{2L}/v$，故 $E_L/\varepsilon_L$ 趋于二分之一。 [取等斜率与渐近系数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7291074910)

## 未知噪声律下的参考读数 {#ou-orthogonal-unknown-noise-reference}

零增量参考将带符号弧段比较扩展到噪声律未知的仪器。见[高斯仪器的参考钟](appendix-a-two-shape-tangent-clocks.md#ou-orthogonal-variance-reference-clock)。

`ARGUED` 沿用带符号的一段和两正交段制备，设腿长为 $\ell_1,\ell_2>0$，异号概率为 $0<q\le1$。一段信号 $X_1$ 在 $\pm\epsilon(\ell_1+\ell_2)$ 等权取值。两腿信号 $X_2$ 把总质量 $1-q$ 平分给这两点，把总质量 $q$ 平分给 $\pm\epsilon(\ell_1-\ell_2)$，重合点的质量相加。每项实验中，$n$ 个信号读数的独立噪声及 $m$ 个独立的零增量参考读数服从同一未知对称律 $\nu$，其二阶矩至多为 $V>0$。两个假设各自在容许的仪器律上取最坏误判概率。记允许随机化的检验所能达到的最小最大误判率为 $R_{n,m}(\epsilon)$。

当 $\epsilon$ 足够小且 $n,m$ 均为正时，存在仅依赖于固定制备及 $V$ 的常数 $c,C>0$，使
$$
\frac14e^{-C\epsilon^4\min(n,m)}
\le R_{n,m}(\epsilon)
\le \min\left(\frac12,\exp\left[-\frac{c\epsilon^4}{1/n+1/m}\right]\right).
$$

取 $t=1/\sqrt V$。对服从 $\nu$ 的 $Z$，余弦均值 $\phi_\nu(t)$ 至少为 $1-t^2\mathbb E Z^2/2\ge1/2$。记 $f_j=\mathbb E\cos(tX_j)$，则 $f_2-f_1=2q\ell_1\ell_2t^2\epsilon^2+O(\epsilon^4)$，信号的余弦均值为 $\phi_\nu(t)f_j$。从信号的余弦样本均值中减去参考的余弦样本均值乘 $(f_1+f_2)/2$。所得统计量在两假设下的期望异号，且其绝对值至少为 $(f_2-f_1)/4$。对独立有界读数应用 Hoeffding 不等式即得上界。

求下界时，以 $G$ 表示方差为 $V/2$ 的高斯量，以 $p_j$ 表示 $G+X_j$ 的密度。两假设共用仪器律 $G$ 时，只有 $n$ 个信号读数携带判别信息。另一对实验分别用 $G+X_2'$ 与 $G+X_1'$ 作仪器律，其中撇号表示独立副本。$\epsilon$ 足够小时两律都合规，两次实验的信号律为同一个卷积，只有 $m$ 个参考读数携带判别信息。令 $g$ 为 $G$ 的密度，$\sigma^2=V/2$，当 $\epsilon>0$ 时令 $W_j=X_j/\epsilon$。取独立副本 $W_j'$ 得
$$
\int (p_j/g-1)^2g
=\mathbb E\exp(\epsilon^2W_jW_j'/\sigma^2)-1
=O(\epsilon^4).
$$
中心化使线性项消失，Jensen 不等式给出 $p_j/g$ 的下界 $\exp(-\epsilon^2\mathbb E W_j^2/(2\sigma^2))$。因此 $D_{\mathrm{KL}}(p_1\Vert p_2)\le\int(p_1-p_2)^2/p_2=O(\epsilon^4)$。用 KL 散度的可加性及检验下界 $\max(\text{两种误判率})\ge e^{-D_{\mathrm{KL}}}/4$，选携带信息的一批较少的实验即得下界。

若任意一批缺失，在充分小的 $\epsilon$ 下上述构造使可观测律完全相同，误判率为 $1/2$。当 $\epsilon\to0$ 时，一致可分辨的充要条件是 $\epsilon^4\min(n,m)\to\infty$。以 [@thm-ou-ch03-imported-rh] 的冻结 RH 为输入，实际零点高度 $\gamma$ 给出 $\epsilon=2\arctan(1/(2\gamma))\asymp\gamma^{-1}$。在此制备下，达到固定且充分小的目标误判率需要两批都达到 $\gamma^4$ 的读数阶。

## 正交绕行的钟差、单增益与重构阈值

<a id="schedule-orthogonal-octant-clock-matching"></a>

**在 $S^3$ 上，直接走一个正交弧段与经另一个方向走两个正交弧段，何时能在同一终点对时？** `MODEL` 取超静态时空 $ds^2=-dt^2+R^2d\Omega_3^2$，光速为一。在单位旋子坐标中令 $p=1,\ q=i,\ m=j$。比较直达 $p\to q$ 与绕行 $p\to m\to q$，各腿均沿短大圆弧。每一腿连接内积为零的两点，长 $L=\pi R/2$；绕行在 $m$ 处的两切向也正交。这里的端点互相正交。两钟从同一事件出发，在坐标时间 $T$ 时抵达 $q$。允许原地等待和理想瞬时变速，沿导轨单向行进，速限为 $0<w\le1$。

`ARGUED` 令 $f(v)=v/(1+\sqrt{1-v^2})$，取 $f(0)=0$。在弧长 $\ell$ 上只要 $T\ge\ell/w$，最大固有时为 $T\sqrt{1-(\ell/T)^2}$，由凹性在匀速时取到。钟损为 $\int f(v)\,ds$，所以最小固有时为 $T-\ell f(w)$，由以速限走完全程、其余时间等待取到。在平均速率与速限之间连续改变巡航速率，用等待补足 $T$，可以取到中间各值。因此在绕行可行的条件 $T\ge2L/w$ 下，两路能对时当且仅当
$$
2 f(2L/T)\le f(w).
$$
这是直达钟的最大损失至少等于绕行钟的最小损失。允许光速段、取 $w=1$ 时，阈值是 $T\ge5L/2$，等号需要直达路线包含一段零固有时的光速运动。

纯类时例子可取 $T=10L/3,\ w=12/13$。绕行全程用 $3/5$，直达先等 $9L/4$，再用 $12/13$ 走完，两钟读数都为 $8L/3$。若另按空间圆度规平行输运一个初始指向 $i$ 的单位矢量，则直达后指向 $-1$，经 $j$ 后指向 $-j$。两终端指针的欧氏距离为 $\sqrt2$，初始指向 $k$ 的指针则在两路均保持 $k$。这样就能在相同起讫事件和相同固有时下，逐一指定能区分路线的观测方向。

<a id="schedule-arc-relative-detour-finite-order-trigram"></a>

**两条绕行的完整速率记录都相同，哪几类有理中点会使相对平行输运在有限次后复原？** `MODEL` 在[圆球正交弧实验](#schedule-orthogonal-octant-clock-matching)中固定 $p=1,q=i$。取 $\operatorname{span}(j,k)$ 内的单位中点 $m,n$。两条路线分别经过 $m$ 和 $n$，沿各自两段短大圆弧采用完全相同的速度表。路程、实验室时间、固有时及所有仅对速率积分的读数都相同。记 $P_m$ 为经 $m$ 的空间 Levi–Civita 平行输运，$D$ 为直达短弧的输运，均从 $T_pS^3$ 到 $T_qS^3$。在有向正交基 $(i,j,k)$ 中比较 $P_n^{-1}P_m$。

`ARGUED` 大圆弧的切向沿弧平移，弧平面以外的常向量保持不变。由此 $D^{-1}P_m$ 将 $i$ 送到 $-m$，将 $m$ 送到 $i$，并固定与两者正交的方向。这是绕 $a_m=m\times i$ 正转四分之一圈，取自旋提升 $h_m=(1+a_m)/\sqrt2$。相对提升 $\bar h_n h_m$ 的实部为 $(1+m\cdot n)/2$。若 $m\cdot n$ 有理，有限阶要求 $1+m\cdot n$ 是一个根单位与其逆之和。因此它是位于 $[0,2]$ 的有理代数整数，只能取 $0,1,2$。反过来，这三种情形都出现。当 $m\cdot n=-1,0,1$ 时，相对向量输运的阶分别为 $2,3,1$，所取提升的阶分别为 $4,6,1$。其他有理点积给出无限阶输运。

例如 $m=j,n=k$ 时，$\bar h_k h_j=(1-j)(1-k)/2=(1+i-j-k)/2$，恰为 §38.18 的一个三爻旋子。对它的共轭作用可以直接取六十四卦表中左右因子相同的门。向量框架三次复原，这一有号自旋提升的三次幂为 $-1$，六次幂为 $1$。此处取的是圆球的空间联络。比较重复实验时使用同一参考架与同一回路方向。[§38.18 原生门](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

<a id="schedule-arc-one-clock-complete-range-threshold"></a>

**在给定时长和速限下，一只可调速率仪什么时候就足以辨认绕行？** `MODEL` 保持[正交弧实验](#schedule-orthogonal-octant-clock-matching)的长度 $L,2L$ 和共同实验室时长 $T$。设 $0<w<1$ 为速限，$r=L/(Tw)\in(0,1/2]$。选定增益 $0<\lambda\le1$，仪器读取时间平均 $A=\langle\sqrt{1-\lambda v^2}\rangle$。$\lambda=1$ 给出固有时与实验室时长之比。

`ARGUED` 令 $F(v)=1-\sqrt{1-\lambda v^2}$。这是 $[0,w]$ 上严格凸的函数，$F(0)=0$。若路线平均速度为 $b$，损失 $1-A$ 的完整区间是 $[F(b),(b/w)F(w)]$。匀速给出下端点，在静止与速限之间分时给出上端点，两种速度分布的任意混合都保持平均速度 $b$。因此两条路线的所有可能读数彼此分离，当且仅当 $F(2rw)>rF(w)$。写 $u=1-\sqrt{1-\lambda w^2}$，平方时 $1-ru>0$，化简后条件为
$$
r>\frac{2}{5+3\sqrt{1-\lambda w^2}}.
$$
严格不等式给出邻近读数之间的正余量 $F(2rw)-rF(w)$，取等时两个闭区间恰好接触。

右端随 $\lambda$ 严格递增，$\lambda\downarrow0$ 时趋于 $1/4$，故存在一只可预先校准、对所有允许速度表都有效的探测器，当且仅当 $L/(Tw)>1/4$。例如 $w=12/13,\ T=10L/3$ 时 $r=13/40$，固有时读数的两个区间在一端恰好相等。任意 $0<\lambda<1$ 则使区间严格分离。这个结论涉及整类速度表，且允许每条路线按自己的速度表通过同一几何终点。

<a id="mirror-arc-clock-optimal-single-gain-gap"></a>

**面对有误差的速率读数，一只仪器应调到哪个增益？** `MODEL` 在[单表判别实验](#schedule-arc-one-clock-complete-range-threshold)中令 $r=L/(Tw)$，其中单弧长 $L$，公共时长 $T$，速限 $0<w<1$。设 $1/4<r\le1/2$，使某个设置足以分开两类完整速度表。归一化读数为 $T^{-1}\int_0^T\sqrt{1-\lambda v^2}\,dt$。记 $x=\lambda w^2$。两类损失区间之间的有向间隔为
$$
G(x)=1-\sqrt{1-4r^2x}-r(1-\sqrt{1-x}).
$$

`ARGUED` 导数的符号等于 $4r\sqrt{1-x}-\sqrt{1-4r^2x}$ 的符号。两项均非负，比较平方得到唯一可能的转折点 $x_0=(16r^2-1)/(12r^2)$，在其左侧 $G$ 递增，右侧递减。因此最大最坏情形间隔的设置是 $\lambda_*=\min(1,x_0/w^2)$。若 $x_0\le w^2$，最大间隔可化成 $1-r-(\sqrt3/2)\sqrt{1-4r^2}$。若 $x_0>w^2$，取实验的固有时设置 $\lambda_*=1$，间隔为 $G(w^2)$。

在 $w=12/13,\ T=10L/3$ 时，固有时区间恰好接触。最佳辅助设置为 $\lambda_*=23/36$，得到精确间隔 $(27-3\sqrt{77})/40$。两边最近的读数都可由允许的路线达到，故逐次绝对误差严格小于该间隔的一半时可以可靠分类。在误差恰等于一半时，两类输出可以给出相同的观测值。

<a id="schedule-arc-finite-gain-speed-reconstruction-bound"></a>

**固定实验时长后，怎样实际选取一组有限增益，并把读数误差换算为弧长误差？** `MODEL` 设实验室速度分布为 $\mu$，$0\le v\le w<1$，$w>0$。在有理设置 $\lambda=jh,\ j=1,\ldots,N$ 上读取归一化损失 $D(\lambda)=1-\int\sqrt{1-\lambda v^2}\,d\mu(v)$，$D(0)=0$ 已知。这里 $h>0,\ Nh\le1$。写 $1-\sqrt{1-x}=\sum_{k\ge1}b_kx^k$，有 $b_k>0,\ \sum b_k=1$。用第 $i$ 阶前向差分 $\Delta_h^iD(0)/(i!\,b_i h^i)$ 估计速度矩 $\int v^{2i}d\mu$，$1\le i\le N$。

`ARGUED` 写 $T_k(\cos\theta)=\cos(k\theta)$。对 $|y|$ 的切比雪夫展开截取
$$
P_N(y)=\frac2\pi+\frac4\pi\sum_{k=1}^N\frac{(-1)^{k+1}T_{2k}(y)}{4k^2-1}=\sum_{i=0}^N a_i y^{2i}.
$$
系数来自 $|\cos\theta|$ 的余弦级数。利用 $|T_{2k}|\le1$ 和望远镜求和得到 $||y|-P_N(y)|\le 2/[\pi(2N+1)]$，$|y|\le1$。把上面的矩估计代入 $w\int P_N(v/w)d\mu(v)$，得到平均速度估计 $\widehat m$。每个实测损失的绝对误差若至多为 $\epsilon$，则
$$
|\widehat m-\textstyle\int v\,d\mu|\le
\frac{2w}{\pi(2N+1)}+
\sum_{i=1}^N \frac{|a_i|\,w^{1-2i}2^i}{i!b_i h^i}
\left[(ihw^2)^{i+1}+\epsilon\right].
$$
因为对设置 $jh,\ j\le i$，损失的第 $i$ 阶泰勒余项至多为 $(ihw^2)^{i+1}$，而差分系数的绝对值总和为 $2^i$。差分消去低于 $i$ 次的项，并把 $\lambda^i$ 变为 $i!h^i$。

在已知时长 $T$ 下，估计弧长 $T\widehat m$ 的绝对误差至多为上式右端乘以 $T$。对于长度 $L$ 与 $2L$ 的路线，依次选择 $N$、足够小的有理 $h$ 与允许的 $\epsilon$，使上述平均速度误差界小于 $L/(2T)$，等价地使弧长误差界小于 $L/2$，即可用平均速度门槛 $3L/(2T)$ 分类。第一项随 $N$ 增大而减小，固定 $N$ 后，截断差分的误差随 $h$ 线性趋零，而高阶噪声因子会按 $h^{-i}$ 增长。这些参数同时决定所需的观测精度。
