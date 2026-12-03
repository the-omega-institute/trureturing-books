# G.8.4 原生门间相位与有限目录读数

## 两道门之间的相位误差会留下什么读数？ {#ou-fiber-intergate-phase-drift-details}

用六爻门 $1\to1001$ 从未知初相 $q_he^{i\alpha}$ 制备。若两门之间多出相位 $q\mapsto qe^{i\beta}$，且 $|\beta|\le\eta$，则有效输入轴在以 $i$ 为中心、半径 $\delta=\min\{2\eta,\pi\}$ 的闭球冠上取遍。第一道门的右因子把中途转轴搬回 $i$ 的横轴，转角 $2\beta$ 给出极角，未知初相补齐方位。令 $s=\lambda/2$、$\Theta(h)=2\arctan(s/h)$。在临界线校准下，名义终点标量是 $W_k=\cos\Theta$。闭球冠在实验室轴上的投影区间为

$$
\bigl[\cos\min\{\pi,\Theta(h)+\delta\},\
\cos\max\{0,\Theta(h)-\delta\}\bigr].
$$

对 $x<y$，令 $\gamma=(\Theta(x)-\Theta(y))/2$、$\mu=(\Theta(x)+\Theta(y))/2$。清洁标量间距是 $2\sin\mu\,\sin(\max\{0,\gamma-\delta\})$。在 $[H,2H]$ 内要求分辨间距至少 $Hd$ 时，尺度 $s=H\sqrt{4-2d}$ 使顶端对的 $\mu=\pi/2$，并最大化其 $\gamma$。全带达到相同保证。设 $t=\sin(\min\{\arcsin(1/3),\,\delta+\arcsin(\min\{\epsilon,1\})\})$，逐项闭误差半径为 $\epsilon$ 时，最小最坏高度误差为 $2Ht/(1+t)$。 [球冠报告与二比一带的最坏误差](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293534708)

在任意带 $[H,KH]$ 内，固定目标差 $Hd$ 后，最小清洁标量间距由顶端或底端的合格对给出。固定长度的割线差乘上相位因子 $\cos\delta-\cot\gamma\sin\delta$，正间距在带内至多先升后降。因此只需比较两端。若在顶端对最佳尺度 $H\sqrt{K(K-d)}$ 处，底端间距至少等于顶端间距，则该尺度已最优。否则在两端各自的最佳尺度之间，取两者距离相等且为正的唯一尺度。 [任意带宽的端点化与尺度方程](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293591932)

在 §38.18 的 4096 个有序两道门词中，512 个给出 $W_k$ 的球冠投影，512 个给出 $W_j$ 的球冠投影。两类门词的有效输入轴都返回 $\pm i$，有效输出分别落在 $\pm k$ 和 $\pm j$。其余词允许每个高度产生零报告。$W_j=\sin\Theta$ 对应的中心夹角为 $|\Theta-\pi/2|$，折叠会减小或保留两高度的夹角差。当最优间距为正时，$W_k$ 型词达到任意单点对的最优标量间距，也达到整个二比一带的最优保证。 [门词枚举和分类](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293650185)

### 完整方向和完整旋子能分开同一组高度吗？ {#ou-fiber-intergate-full-reports-details}

若保留完整终点霍普夫向量，两个候选的球冠中心相距 $2\gamma$。沿两中心之间的最短弧取点，得到最小清洁欧氏间距 $2\sin(\max\{0,\gamma-\delta\})$。若保留完整旋子，撤掉已知的左右门因子后，候选集合是 $q_he^{i\alpha}e^{v\beta}$，其中 $v\perp i$。两个候选的相对旋子可分解为两个 $\mathbb C_i$ 坐标，模长为 $\cos\gamma,\sin\gamma$。两侧自由初相对齐两个坐标的相位，中间横轴角差至多 $2\eta$，故最小旋子弦距为 $2\sin(\max\{0,\gamma-2\eta\}/2)$。两种读数的零误差分辨条件相同。 $\eta\ge\pi/4$ 时，任意两高度已可共享完整旋子。 [完整霍普夫向量](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293680416) · [完整旋子](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293681030)

在 $[H,KH]$ 内，两种完整读数的最小半夹角都由顶端对决定，其最佳尺度为 $H\sqrt{K(K-d)}$。设 $\xi=\sin(\min\{\arcsin((K-1)/(K+1)),\omega\})$。若报告欧氏误差半径为 $\epsilon$，完整霍普夫读数取 $\omega=\delta+\arcsin(\min\{\epsilon,1\})$，完整旋子取 $\omega=2\eta+2\arcsin(\min\{\epsilon,1\})$。最小最坏高度误差均为 $HK\xi/(1+\xi)$，两种公式分别以各自的报告单位计量误差。

### 哪些门间边界可以重置相位？ {#ou-fiber-intergate-checkpoints-details}

对六爻门词，令 $R^{(m)}=R_m\cdots R_1$。在第 $m$ 道门后插入的右相位搬回制备坐标，其轴为 $\overline{R^{(m)}}iR^{(m)}$。若每个重置边界的轴都平行于 $i$，重置相位可合并到初相。若某处横轴允许任意重置，则根据 $i$ 轴、该横轴、$i$ 轴的三因子分解，任意两个高度都可产生同一个完整终点旋子。要容纳 $r$ 个任意重置边界并使终点输入轴返回 $\pm i$，每个非空区段至少需要两门。互逆右因子配对给出 $2(r+1)$ 道门，其中最后一对可用 $1\to1001$ 保留 $W_k$ 读数。 [边界条件与最短门数](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293764411)

若有两个边界且它们搬回后的横轴互相正交，令各相位幅值上界为 $\eta_1,\eta_2$。相对旋子的允许横向角是 $\Gamma=\arccos(\cos D\cos V)$，其中 $D=\min(2\eta_1,\pi/2)$、$V=\min(2\eta_2,\pi/2)$。它给出最小完整旋子弦距 $2\sin(\max\{0,\gamma-\Gamma\}/2)$。两轴重合时角预算可直接相加。小正交预算给出首项 $2\sqrt{\eta_1^2+\eta_2^2}$。 [两个正交横轴的精确合成角](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293765093)

<a id="ou-right-corner-quartic-echo"></a>直角回声也能由实际零点驱动。 [直角回声的四次读数](appendix-g-native-clock-angles.md#ou-right-corner-quartic-echo)

## 分界种子上的同纤维复测 {#ou-divider-hopf-fiber-repeat-timing}

`MODEL` 取分界种子 $q_0$，所有坐标都在同一初始相对标架中表示。原制备为 $q_0$（相对坐标 $z=1$），复测制备为同一初始纤维上的 $q_0i$（$z=i$）。两次执行同一门字，保持共同速率 $v$ 与逐腿最短弧规则。复测只报告总时。

`ARGUED` 对原制备上同总时、同有向末轴且各腿均为正长的一门与两门路线，复测的一门总时为 $\pi/(3v)$，两门总时至少为 $2\pi/(3v)$。因此阈值 $T=\pi/(2v)$ 可判定一门或两门，总时报数允许的绝对误差严格小于 $\pi/(6v)$。 在初始标架中，每腿的起点为 $z$，门为 $z\mapsto az\bar b$。腿的内积等于 $\operatorname{Re}(z^{-1}az\bar b)=(1+A\cdot B)/4$，其中 $A,B$ 是 $z^{-1}az$ 与 $b$ 的三位虚部符号。Hurwitz 单位的共轭对坐标轴作带符号置换，故每腿的正弧长只能是 $\pi/3,\pi/2,2\pi/3$。原同钟的一腿对两腿只能取 $2\pi/3=\pi/3+\pi/3$，三腿的符号错位数依次为三、一、一。换制备后，同一门腿的起点变为 $zs$，其中 $s=hi\bar h$，$h$ 是已执行前缀的右因子。$s$ 是一根带符号坐标轴，共轭恰翻转 $A$ 的两位。三处错位于是变为一处，一处错位变为一处或三处，给出上述总时间隔。

`CERT` 在 $z=1$，门 $6$ 与门词 $(21,22)$ 的带符号轨迹重合，双门路线的中点为 $(1+i+j+k)/2$。门 $6$ 与门词 $(21,22)$ 达到这个间隔。按两倍坐标计算，输入 $1$ 与 $i$ 时，两词的共同末态分别为 $(-1,1,1,1)$ 与 $(-1,1,-1,-1)$，双门接点分别为 $(1,1,1,1)$ 与 $(1,1,-1,-1)$。 [分界种子的地址、接点和端点](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7354927345)

`ARGUED` 由门的实线性，任取同纤维制备 $z=e^{i\theta}$，这对词仍共享末态。单腿的余弦为 $-\cos(2\theta)/2$，双腿的余弦为 $(1\pm\sin(2\theta))/2$。由 $\arccos$ 在 $[0,1]$ 上的凹性，两腿总弧长在 $[\pi/2,2\pi/3]$ 内，单腿弧长在 $[\pi/3,2\pi/3]$ 内。两路总时间差的绝对值至多为 $\pi/(3v)$，仅在 $\theta=\pi/2\bmod\pi$ 时达到。因此即使同时再读末轴，这一对词也给出全体同钟候选的最坏间隔上界，最优的复测制备在对径等价下唯一。 当报数误差半径达到 $\pi/(6v)$，两种总时的中点可由两路同时报告。

## 用两个原生参考定向折叠的 Hopf 直线 {#ou-fold-two-native-derivation}

下述两次参考读数沿用有理三角形中正交折叠的两种定向，以及由两次算术时滞取得的直达参考标架。 [路线、折角与时滞](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)

<a id="ou-fold-two-native-orientation"></a>

**只用两个原生参照给霍普夫线定向（手工推导）。** 在共同的直达标架中，记横向霍普夫向量为 $v=(\cos\psi,\sin\psi)$。取直达参照 $q_D$ 和三地址门字 $1\to1001\to1$ 给出的 $q_D(1+i+j+k)/2$，两次比较的点击概率分别为 $(1+\cos\psi)/2$ 和 $(1+\sin\psi)/4$。因此中心化后的两种均值得分增益是 $D_Q a,D_Q b$，其中 $a=1/2,b=1/4$，$D_Q=R_Q(2)-R_Q(-2)$。沿用直达相位带 $[-\eta,\eta]$ 与折线相位带 $\pm[u,D]$，取 $u=m-\eta$、$D=M+\eta$、$G=m-2\eta$，其中 $0<m\le M<\pi/2$、$0\le\eta<m/2$。取补位时改变相应基线并翻转增益符号。

若线报告的角度误差至多为 $\epsilon<\pi/4$，先投影到已知的横向平面，再归一化。绝对内积只增不减。设投影后线代表在折入第一象限的角度为 $\alpha$。只选一个参照时，中心化得分的最小符号裕量由 $a\cos(\alpha+\epsilon)$ 与 $b\sin(\alpha-\epsilon)$ 中较大者给出，单位是 $D_Q$。对 $\alpha$ 取最坏值，两个表达式在内部配平。保证给实圆上任意候选定向的得分绝对误差阈值为
$$
\delta<D_Q\,\frac{\cos(2\epsilon)}{2\sqrt{5+4\sin(2\epsilon)}}.
$$

也可对每个比较位随机选择参照，最后只报告一个汇总均值。记线代表为 $w=(w_x,w_y)$，按 $|w_x|/a$ 与 $|w_y|/b$ 的比例混合，并按分量符号取补位。减去基线后，均值是 $D_Q(w\cdot v)/(|w_x|/a+|w_y|/b)$。这时实圆上的精确统一阈值为 $\delta<D_Q\cos\epsilon/(2\sqrt5)$。任一这种混合的中心化斜率 $(d_x,d_y)$ 都满足 $|d_x|/a+|d_y|/b\le1$。取 $w=(b,a)/\sqrt{a^2+b^2}$，两个角误差端点的平均为 $\cos\epsilon\,w$，得到同一个上界。两种协议达到各自阈值时，均可使一对反向候选共报。若再有 $\epsilon<G/2$，其中 $G=m-2\eta$ 是两个角度带的最小角距，正确取向后的报告足以区分直达与两种折线。折线子集上达到同样阈值需要相应的反向见证属于不同标签。 [线报告的角度带](appendix-c.md#ou-fold-native-line-signed-score) · [有限参照、混合权重及取等条件](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7300465178)

<a id="ou-fold-clipped-native-margin"></a>

**已知折线角度带时的最优混合（手工推导）。** 当 $0\le\epsilon<G/2$ 且 $D\ge\pi/2$ 时，直达与任一折线在线读数上的最小射影角距至少为 $G$，因为最短正向间距是 $G$，而 $\pi-(D+\eta)>G$。若投影到横向平面后的报告线同时容许两类折线，记其角度为 $\theta\in[0,\pi]$。正折线相位和负折线的反向代表分别落在
$$
J_+=[u,D]\cap[\theta-\epsilon,\theta+\epsilon],\qquad
J_-=[\pi-D,\pi-u]\cap[\theta-\epsilon,\theta+\epsilon].
$$
两区间都非空的报告角正好组成 $T=[A-\epsilon,\pi-A+\epsilon]$，其中 $A=\max(u,\pi-D)$。用两区间的端点 $p,q$ 组成至多四个点 $(v(p)+v(q))/2$，令 $C_\theta$ 为这些点的凸包。归一化最优得分半间距为
$$
h(\theta)=\min_{x\in C_\theta}\max\{a|x_x|,b|x_y|\}.
$$
以 $v(\theta)$ 的正倍数为斜率可得正间距。若一条使四点间距最大的斜率的反向落在任一区间内，所有端点与它的反向夹角至多为 $2\epsilon<\pi/2$，四个得分差便都为负。因此实际最小值都由区间端点给出。对允许的斜率和四点凸包交换最大最小值，再用 $|d_x|/a+|d_y|/b\le1$，即得上式。对每条报告线按此选择混合比例并报告一个均值时，准确误差条件为 $\delta<D_Q\min_{\theta\in T}h(\theta)$。等号时，取到最小值的报告线允许两条折线共报。例若 $\epsilon=0$ 且 $D=\pi/2$，归一化阈值为 $1/4$。 [端点最小化、最优性及等号判别](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7300576506)

<a id="ou-fold-clipped-margin-equality"></a>

**折线角度带何时提高阈值（手工推导）。** 记 $H=\min_T h$、$H_0=\cos\epsilon/(2\sqrt5)$ 和 $\alpha_0=\arctan 2$。在上述角度域中，$H\ge H_0$，且
$$
H=H_0
\quad\Longleftrightarrow\quad
u\le\alpha_0-\epsilon,\qquad D\ge\pi-\alpha_0-\epsilon.
$$
对报告方向 $w=v(\theta)$，沿 $w$ 取允许的最大斜率即可得到 $h(\theta)\ge\cos\epsilon/(|w_x|/a+|w_y|/b)\ge H_0$。柯西不等式取等时，$\theta$ 为 $\alpha_0$ 或其关于 $\pi/2$ 的镜像。以 $\theta=\alpha_0$ 为例，两项界同时取等要求凸包包含 $\cos\epsilon\,v(\alpha_0)$。两个裁剪区间须各贡献一个相反端点，平均后才得到该点。由于正带的两个边界都早于负带的反向代表，可把左端点放在正带、右端点放在反向负带。这恰好给出上面的两个条件。若条件失败，$h$ 在紧区间 $T$ 上取到严格较大的最小值。

对固定报告角，$C_\theta$ 是两个端点线段的平均和，可退化为线段或点。它在上半平面内，赋权范数的最小值出现在边界上。逐边只需比较端点和与 $ax_x=\pm bx_y$ 的交点。若给定角度数据的正弦和余弦均为实代数数，则按裁剪端点切换分段，代入 $t=\tan(\theta/2)$。每一候选值都是分子与分母次数至多为四的有理函数。由可行分段的边界和驻点即可得到全局最小值，驻点方程次数至多为六。 [取等条件、分段与退化情形的推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7300913807)

<a id="ou-fold-touching-bands-margin"></a>

**两条线带相接或分离时的闭式阈值（手工推导）。** 令 $\ell=\pi/2-u$、$\beta=\arctan(b/a)$。当 $D\le\pi/2$ 时，取 $g=\pi/2-D$。两条折线带沿无向角在 $\pi/2$ 两侧相隔 $2g$。在 $\epsilon<G/2$ 下，若 $\epsilon<g$，仅凭无向读数便可区分直达与两类折线。若 $\epsilon\ge g$，则精确得分阈值为 $\delta<D_QH$，其中
$$
H=\begin{cases}
b\cos\ell,&\ell\le\epsilon,\\
b\cos\epsilon\,\cos\!\bigl(\min\{\epsilon-g,\ell-\epsilon\}\bigr),&g\le\epsilon<\ell.
\end{cases}
$$
共报角可取 $\pi/2+r$，$0\le r\le\epsilon-g$。两侧最远的可行偏差为 $-h,k$，其中 $h=\min(\ell,\epsilon-r)$、$k=\min(\ell,\epsilon+r)$，端点平均的纵坐标给出下界。若 $\ell\le\epsilon$，中心报告恰好取到这个界。否则，最不利报告可取 $r=\min(\epsilon-g,\ell-\epsilon)$。在此之前纵坐标随 $r$ 下降，且 $2\epsilon+\ell<\pi/2$ 保证该段的 $r<\pi/8<\beta$，因此它也决定端点平均的赋权范数。若还能继续偏转，右弧保持而左弧收缩，最小范数不降。$\epsilon=g$ 时首次共报，阈值为 $D_Q b\cos g$。 [分离线带、共报边界与匹配见证](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302225135)

<a id="ou-fold-overlap-vertical-margin"></a>

**两条线带重叠时，纵向读数何时决定阈值？（手工推导）** 当 $D\ge\pi/2$，令 $w=D-\pi/2$。两条线带相对于 $\pi/2$ 的偏差分别在 $[-\ell,w]$ 与 $[-w,\ell]$ 内。设 $B=\min(\ell,w+2\epsilon)$、$L=\min(\ell,2\epsilon)$、$K=\min(\ell,\max(0,2\epsilon-\ell))$。同一报告容许的两偏差相差至多 $2\epsilon$。余弦在偏差域内严格凹，所以两种最小纵坐标分别由同侧的一对 $(-B,-w)$ 和异侧的一对 $(-L,K)$ 给出，也可同时反射两对。
$$
Y_s=\frac{\cos B+\cos w}{2},\qquad Y_o=\frac{\cos L+\cos K}{2},\qquad
H\ge b\min(Y_s,Y_o).
$$
当 $Y_s\le Y_o$ 且 $(B+w)/2\le\beta$，或 $Y_o\le Y_s$ 且 $(L-K)/2\le\beta$，下界取等。前一条件检验同侧点对，后一条件检验异侧点对。两种纵坐标打平时，共用同一报告的混合仍无法把横坐标的绝对值降到异侧点对以下。特别地，$\ell\le\beta$ 时，$\delta<D_Q b\min(Y_s,Y_o)$ 是精确判别阈值。这里的 $D_Q$ 沿用同一素数平滑窗。 [端点最小值、取等及混合情形](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7301672995)

**裁剪决定的剩余情形（手工推导）。** 整圆阈值 $H=H_0$ 与纵向下界的取等条件同时失效，当且仅当 $\ell<\beta+\epsilon$、$2\epsilon<\ell+w$、$B+w>2\beta$。最不利的报告可取在距 $\pi/2$ 为 $r_*=\ell-\epsilon$ 的位置，此时外端点刚进入报告角域。令 $\phi_*=(\ell+w)/2-\epsilon$，则 $H=\cos\epsilon\cos((\ell-w)/2)/(\sin\phi_*/a+\cos\phi_*/b)$。在此之前，最优混合得分随报告偏离而不增。越过此点，两段可行弧都收缩，最小赋权范数不降。合并三个情形，可直接用 $\delta<D_QH$ 判别这两条线带。 [闭式阈值、匹配见证与边界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7301919189) 若角误差已达 $G/2$，但仍有 $\epsilon<\min\{u,(\pi-D-\eta)/2\}$，则每份报告至多容许两类路径。直达与正折线的任何共报都容许最近相位 $\eta,u$。在同一素数平滑窗下，较优的原生余弦或正弦比较器达到精确得分阈值 $\delta<D_Q\sin(G/2)\max\{a\sin(m/2),b\cos(m/2)\}$。两条折线共报时，正弦比较的半间距至少为 $D_Qb\sin u$，严格大于该阈值。等号处，报告角 $m/2$ 与最近相位对给出歧义。 [直达与折线首次共报的推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302370362) 当 $\epsilon\ge u$，角度零的报告同时容许三类路径，精确得分界变为 $\delta<D_Q b(\sin u-\sin\eta)/2$。正弦比较在所有报告上达到该界。反向利用共报的两条折线和直达相位的连续区间，限制任一混合比较的最小类间隔。 [三类共报与最优正弦比较](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302616889) 三类路径首次共报的角误差是 $\min\{u,(\pi-D-\eta)/2\}$。后一项对应跨过射影角接缝的报告，其角域包含实际相位 $\eta,u,-D$，其中 $-D$ 只在检验角域时换成 $\pi-D$。若 $(\pi-D-\eta)/2\le\epsilon<u$ 且 $D\le\pi/2$，同一报告还容许 $+D$。在此范围内，若余弦分量严格决定直达与折线的阈值，三类共报会降低可容许的得分误差。等角折线 $m=M=2\pi/5$、$\eta=0$ 在首次共报时的精确阈值为 $D_Qb\sin(2\pi/5)/2$。 [跨接缝的首次共报、得分界与算例](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302886153) · [跨接缝区间的精确计算](appendix-a-native-gate-calibration-and-clocks.md#ou-wrapped-fold-algebraic-score)

## 两条霍普夫方向如何共用制备误差？ {#ou-fiber-shared-rotor-two-directions}

### 共同旋子与联合盒距 {#ou-fiber-shared-rotor-box}

沿用 [同钟太极路径的侧向霍普夫读出](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7264712398)，取校准端点为 $1,-i$。使用同一旋子制备的两条正交报告 $H_j,H_k$。把 $j$ 探针经 Hurwitz 右因子的三循环改为 $k$，就能在同一实验室标架读取第二条方向。要求每个候选的两条报告共用一次 $\operatorname{SO}(3)$ 转角误差。两球中心是恒等与绕 $i$ 的半转，半径为 $\alpha-\nu/2$ 和 $\pi-\alpha-\nu/2$。在 $i,j,k$ 的轴向坐标中，逐坐标误差预算使用六坐标的最大绝对值。写 $s=\sin\alpha$、$c=\cos\alpha$。

联合清洁盒距满足 $D_{\rm joint}/\nu\to\max(s,|c|)$。只读一个方向时转角球的投影是完整球冠，故单次清洁盒距的一次系数为 $\max(s,|c|/\sqrt2)$。当 $s<|c|/\sqrt2$，两正交报告的闭误差阈值在首阶提高 $\sqrt2$ 倍。取绕 $i$ 的两个测地线边界报告可达联合上界。反向由所读的两列恢复第三列，报告最近对趋向绕 $i$ 的 $\pm\alpha$ 两个接触旋转之一。相对扰动的 $i$ 分量至少补足角隙 $\nu$。观察两列的 $jk$ 块便得同一首阶下界。当 $s\ge|c|$，$jk$ 块的对角差给出精确有限盒距 $2s\sin(\nu/2)$。 [联合下界和对角取等](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297045597)

### 共享制备的二次项 {#ou-fiber-shared-rotor-quadratic}

取 $0<\alpha<\pi/4$，记 $C=\cos(\alpha/2)$、$r=\tan(\alpha/2)$、$P=r^{-1}-r$。非对角读数给出的首阶系数为 $c$，而横向旋子分量可以降低二次项。两报告的横向差为 $O(\nu)$。把非对角元的边界差完成平方，得到两个横向分量本身均为 $O(\nu)$。将其分别除以 $\nu$ 得到向量 $u,v$。令 $w=v-u$ 和 $K=r^{-1}+r$。前两坐标的盒预算限制旋转后的 $w$，其转动矩阵两行为 $(\sin(\alpha/2),-C)$、$(C,\sin(\alpha/2))$。其余非对角差包含一个绝对值。先把它写成 $|z|\le1$ 上的最大值，再用二次极小极大式对 $u$ 完全平方。得目标 $[-(1+z^2)\|w\|^2+2Kzw_1w_2]/P$。 [二次极小极大推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297148119)

令 $\xi$ 为较小的横向绝对分量与较大的分量之比。比较符号及坐标交换，最优点有 $0<\xi<r$。比值满足唯一根方程 $r(r^2-\xi^2)(1+\xi^2)=\xi(1+r^2)(1-r^2\xi^2)$。此时

$$
D_{\rm joint}
=2c\sin(\nu/2)
-\frac{c^2}{4C^2P}\,
\frac{1+r\xi}{1-r\xi}\frac{1-\xi^2/r^2}{1+\xi^2}\,\nu^2
+O(\nu^3).
$$

该根来自正有理因子的对数导数，该导数从正值严格降至负无穷。$\alpha>3\pi/4$ 时先交换两制备并左乘半转，便把公式中的 $\alpha$ 换为 $\pi-\alpha$。若 $\alpha-\pi/4=O(\nu)$，对角与非对角读数同阶限制误差，需在同一横向盒约束下同时比较两项。 [四次根](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297196180) · [两块共同限制时的过渡](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297286062)

### 有限角间隙中的探针倾角 {#ou-fiber-taiji-finite-probe}

若只读取一条可倾斜的几何探针，保持球冠半径 $\alpha-\nu/2,\pi-\alpha-\nu/2$。令两名义方向为 $\pm n\cos\epsilon+l\sin\epsilon$，$\epsilon=\lambda\nu/2$，$0\le\lambda\le1$。写 $F(\lambda)$ 为接触圆上的完整盒距一次系数。将最近报告的中点投向接触圆，其差向量向切平面的投影只改变 $O(\nu^2)$。反向用切向差并留出二次高度余量，构造两个球冠报告。于是 $D_3=\nu F(\lambda)+O(\nu^2)$，余项在整个闭区间一致。

取 $n=(a,b,0),l=(b,-a,0)$，$a>b>0$、$a^2+b^2=1$。当 $\tan\alpha\le\min(b/a,(a-b)/\sqrt{1+(a+b)^2})$ 且 $0<\alpha<\pi/2$ 时，$F$ 在 $\lambda_*=sb/(ca)$ 两侧均有线性下降下界。因此任何有限间隙的最优物理角为 $\lambda_*\nu/2+O(\nu^2)$。反之平面盒距在充分小的 $\nu$ 下的精确值为

$$
D_{\rm p}
=\frac{2\sin(\nu/2-\epsilon)\sin(\alpha+\epsilon)}
       {(a+b)\cos\epsilon+(a-b)\sin\epsilon}.
$$

平面最近对由第一球冠的短弧边界点与第二球冠的投影弦取得。对数导数由 $-\cot(\nu/2-\epsilon)$ 项支配，故平面最优倾角恰为零。 [有限倾角和精确平面式](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297148119)

## 两条读数共用一个正交标架时的阈值 {#ou-common-frame-corner-threshold}

在[右角输运实验](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-native-gates)中，取两条有向正交输入轴 $e_1,e_2$。两张无噪读数由主相对转角为 $\theta\in[0,\pi]$、单位转轴为 $n$ 的两个转动给出。用中点标架配准后，无噪转动为 $Q^{\pm1}$，其中 $Q$ 绕 $n$ 转过 $\theta/2$。实际两条读数必须为同一个 $R\in SO(3)$ 的 $Re_1,Re_2$。误差取四个欧氏方向弦距的最大值。这是克利福德—霍普夫读数的共同旋子共轭模型。两条有向列确定转动，将互相反号的两个旋子提升视为同一类。

令 $c=\cos(\theta/2)$、$s=\sin(\theta/2)$、$h=1-c$，并按 $a=n_1^2\le b=n_2^2$ 排列两轴。单独在 $e_1$ 上用单位球面读数时，歧义半径是 $\sqrt{2-2\sqrt{c^2+s^2a}}$。它恰在下式成立时等于共同标架的半径。
$$
b-a\ge s^2b(1-a).
$$
若 $a=0$ 或转角为零，取测地中点时两种半径相等。判据包含等号。

下证 $a>0$ 且 $s>0$ 的情形。无噪列向量的平均与半差分别为 $m_j=ce_j+h n_jn$、$d_j=s(n\times e_j)$。第一轴的较小内积至多为 $\sqrt L=\|m_1\|$，其中 $L=c^2+s^2a>0$。取到该值就确定了 $Re_1=m_1/\sqrt L$。以 $P$ 记它的垂直平面投影。第二轴两项内积的较小值所能达到的最大值，是原点到线段 $Pm_2+[-1,1]Pd_2$ 的距离。最近点非零时，取其单位方向即达到此值。如果线段含原点，垂直方向达到零。令 $P_0=1-s^2b$、$U=\|Pm_2\|^2$、$V=\|Pd_2\|^2=s^2aP_0/L>0$、$W=Pm_2\cdot Pd_2$，整条直线的距离平方为
$$
U-W^2/V=L+\frac{s^2}{P_0}\bigl(b-a-s^2b(1-a)\bigr).
$$
此时 $W^2=s^6c^2ab(1-a-b)/L^2$。若 $|W|>V$，则 $s^2c^2b(1-a-b)>aP_0^2$，又有 $s^2(1-a-b)\le P_0$，故 $c^2b>aP_0$，修正项已经为正。若修正项为负，最近点必在线段上，此时两种半径不能相等。

### 两轴并列时的全角度结果

在两条或三条正交测量轴中，若至少两条的转轴投影平方并列最小，记最小值为 $m^2$。测地中点达到共同标架半径 $\sqrt{2h(1-m^2)}$。转角为零时，唯一精确标架是 $I$。若 $m=0$，由并列轴的平均向量得到分数上界 $c$，而 $I$ 达到该界。对正值并列且 $\theta>0$ 的情形，单位读出列 $u_j$ 的较小内积为 $f_j(c)=m_j\cdot u_j-s|(n\times e_j)\cdot u_j|$。减去中点分数得 $h(f_j(0)-n_j^2)-c(1-e_j\cdot u_j)-(s-h)|(n\times e_j)\cdot u_j|$。故在两条并列轴达到中点分数，必有两轴的 $f_j(0)\ge m^2$。

选取两条并列轴的符号，使 $n_j=m>0$。当 $c=0$，写 $u_j=z_j(n+t_j)$，其中 $z_j=n\cdot u_j>0$、$t_j\perp n$。令 $k=\sqrt{1-m^2}$、$a_j=(e_j-mn)/k$、$p_j=n\times a_j$、$t_j=x_j a_j+y_j p_j$。由 $f_j(0)\ge m^2$ 得 $m\sqrt{1+x_j^2+y_j^2}+(k/m)|y_j|\le1$。对 $(1,k/m,0)$ 应用柯西–施瓦茨不等式，可知 $t_j$ 落在 $\pm(e_j/m-n)$ 和 $\pm m(n\times e_j)$ 的凸包内。跨两轴取顶点，第一类与第一类、两类混合、第二类与第二类的内积绝对值依次为 $1,|n_3|,m^4$。正交要求 $t_1\cdot t_2=-1$，强制取两个同号的第一类顶点，故读出转动只能是 $I$ 或绕 $n$ 的半转。当 $c>0$，只有 $I$ 保持中点分数。当 $c=0$，两者在并列轴上取到界，并在不并列的第三轴上满足共同误差界。

代入 Cayley 直角折角的转角 $\theta=2\arctan(1/(4\gamma^2))$ 后，$0<a<b$ 时的等价条件为 $\gamma^4\ge a(1-b)/(16(b-a))$。投影平方正值并列时，共同标架半径平方相对独立球面读数多出的量渐近为 $m^2(1-m^2)/(1024\gamma^8)$。这是因为 $2(\sqrt{c^2+s^2m^2}-c-hm^2)=2h^2m^2(1-m^2)/(\sqrt{c^2+s^2m^2}+c+hm^2)$。经典 RH [@thm-ou-ch03-imported-rh] 为此标定模型提供临界线上的零点纵坐标。

### 半程正交双列的共报阈值 {#ou-clifford-half-time-frame-radius}

`MODEL` 回到原生门的 Clifford 分界实验。带符号的初态 $x$ 已知，折行的 $y=Fx,z=Gy$ 与 $x$ 都在分界上，两条非退化短大圆弧在 $y$ 正交。直达门 $H$ 沿短大圆弧到达 $Hx$。末时的有序有向轴 $i,k$ 精确同读，故 $Hx=\pm z$。两路共用外部总时长 $T$，各自以恒定球面弧速走完，弧的内部可以离开分界。半程探针为事先固定的有序正交单位列 $(n_1,n_2)$，法向为 $p=n_1\times n_2$。仪器也须报告有序正交单位列，逐路的误差平方取两列欧氏弦距平方之和。两种路径各自使用同一误差半径。[分界分类与单轴半程读数](appendix-a-rational-orthogonal-gates.md#sec-ou-gate-coincidences)

`ARGUED` 由分界分类，$x,y,z$ 两两正交。折行在 $T/2$ 到达 $y$，直达在同一时刻到达 $m=(x+Hx)/\sqrt2$。相对旋子 $\bar y m$ 由两根不同的带符号坐标虚单位相加并归一，对应绕六条无向面斜轴之一 $u$ 的半转 $R=2uu^{\mathsf T}-I$。撤去共同的输出转动 $Q_y(v)=yv\bar y$ 后，直接比较输入双列与 $R$ 作用后的双列。两列的平方间距之和为 $4[1+(u\cdot p)^2]$，因为 $\sum_{\ell=1}^2(u\cdot n_\ell)^2=1-(u\cdot p)^2$。任意六坐标报告可取两真值的算术中点，首次共报的平方半径为 $1+(u\cdot p)^2$。

在探针平面内换正交基，第一列 $e$ 沿 $u$ 在该平面的投影，第二列 $n$ 垂直于 $u$。设 $s=\sqrt{1-(u\cdot p)^2}$。若 $s=0$，可任选平面内的正交基。两副真值 $(e,n)$ 与 $(Re,-n)$ 的逐列平均是 $(su,0)$。合法报告 $(w_1,w_2)$ 的两项平方误差的平均因此为 $4-2s(u\cdot w_1)$，至少为 $4-2s$。取 $(u,u\times n)$，第一列与 $e,Re$ 的内积同为 $s$，第二列与 $n,-n$ 的内积均为零，所以两项误差相等并达到下界。恢复原探针基和 $Q_y$ 保持正交与弦距。若 $s>0$，达到最小最大误差必有 $w_1=u$ 且两项误差相等，所以适配基中的两副取等报告恰为 $(u,\pm u\times n)$。

令 $p$ 的绝对坐标为 $a\ge b\ge c\ge0$，$d=\min(a-b,b-c)$。六条轴的最小平方投影恰为 $d^2/2$。由于 $1=a^2+b^2+c^2\ge(2d+c)^2+(d+c)^2+c^2\ge5d^2$，最优法向的绝对坐标恰为 $(2,1,0)/\sqrt5$ 的排列，最小平方投影为 $1/10$。六轴在同一带符号制备下便可取遍。两种报告的共报半径都随平方投影递增，故在最优安装下，任意六坐标和合法正交报告的锐平方半径分别为 $11/10$ 和 $4-6/\sqrt{10}$。用两根坐标探针时，合法报告的锐半径为 $\sqrt2$。

半程误差若严格小于 $\sqrt{4-6/\sqrt{10}}$，采用最优安装的合格折行报告就能排除与末态相容的全部原生单门。首末射线不同，空词也被排除。产生记录的两门折行给出最短相容字长二，单看末态则允许一门。锐界约为 $1.450046$，在闭误差界处可同时容纳两种字长。

`CERT` 取 $x=(i-j)/\sqrt2$，依执行顺序走 $(13,13)$、$(13,1001)$、$(11,1001)$，分别用直达门对 $(273,11)$、$(7,715)$、$(13,154)$ 取正负末态提升。由 $\bar y(x+Hx)$ 依次读出 $j\pm k,i\pm j,i\pm k$ 的方向。第一组的 $273$ 给出 $Hx=z=(1-k)/\sqrt2$，接点为 $y=(1+k)/\sqrt2$。在撤去 $Q_y$ 的输出坐标中，分别归一化 $(-2,4,5),(1,-2,2)$ 作探针，分别归一化 $(0,1,1),(4,1,-1)$ 作共报。探针法向为 $(2,1,0)/\sqrt5$。用 $u=(0,1,1)/\sqrt2$ 求 $R$ 作用后的两列，直接核对两真值各与共报的对应列内积为 $3/\sqrt{10},0$。

`CERT` 复算全表时，在每条分界射线上选首个非零坐标为正的整数代表。八条取 $(1,\pm1,\pm1,\pm1)$，另八条在 $(1,i)$ 与 $(j,k)$ 中各取一个坐标，非零分量均为 $\pm1$。以 $N=x\cdot x$ 记录该尺度。从素数 $2,3,5,7,11,13$ 生成 $64$ 个整除地址，整除位为正爻，前后三位分别给四元数因子 $a,b$ 的虚部符号，实部分量均为 $1$，各因子除以 $2$。用 $q\mapsto a q\bar b$ 枚举有序门对及直达门。保留三个分界顶点、两腿重叠绝对值小于 $N$、$N(x\cdot z)=(x\cdot y)(y\cdot z)$ 且存在 $Hx=\pm z$ 的折行。$N=2,4$ 各得 $3072$ 个，合计 $6144$ 个。每个折行有八枚同末射线的单门，两个提升各四枚。每个提升只计一次时，每条轴出现 $2048$ 次。对上述法向，两真值的平方间距 $22/5,28/5,38/5$ 分别出现 $6144,4096,2048$ 次。

`ARGUED` 若半程姿态也有误差，令 $q,r$ 为单位旋子，$w=|q\cdot r|$，$d_\pm=\min(\|q-r\|,\|q+r\|)$。相对转动轴为 $v$ 时，双列距离 $E$ 满足 $E^2=4(1-w^2)[1+(v\cdot p)^2]$。结合 $d_\pm^2=2(1-w)$，得 $\sqrt2\,d_\pm\le E\le2\sqrt2\,d_\pm$。实际半程姿态距标称射线至多 $\delta$，报告距实际双列至多 $\eta$ 时，充分预算是 $2\sqrt2\,\delta+\eta<\sqrt{4-6/\sqrt{10}}$，仍要求端点、标架与快门时刻按协议标定。

`MODEL` 此处两路的球面总角长为 $\pi/2,\pi$，外钟同步由各自弧速实现。六枚素数只用于标记地址。圆弧体内禀度规下的固有时实现，以及实际零点调度能否覆盖所需门词，仍需各自建立。

## 怎样同时选择两条探针和实验室标架？ {#ou-fiber-shared-single-rotor-frame}

在同一旋子制备中读取 $Rj,Rk$，两转角球仍以恒等与绕 $i$ 的半转为中心，半径分别为 $\alpha-t,\pi-\alpha-t$。实验室的三条坐标轴共用于两条报告。把两份六坐标报告的最大绝对差最小化，得到该标架的清洁盒距。再在所有标架上取最大值，记为 $D_{\rm best}(\alpha,t)$。

### 任意正交标架的首阶系数 {#ou-fiber-joint-frame-linear}

两个球在 $t=0$ 时接触于绕 $i$ 的 $\pm\alpha$ 转角。记接触列为 $p_\sigma=R_i(\sigma\alpha)j$ 和 $r_\sigma=R_i(\sigma\alpha)k$，$\sigma=\pm1$。对任意实验室标架令 $N_i(x)=\inf_{z\in\mathbb R}\|x+zi\|_\infty$。固定标架的联合盒距除以 $2t$ 的极限是

$$
\min_{\sigma=\pm1}\max\{N_i(p_\sigma),N_i(r_\sigma)\}.
$$

两个已测列确定完整旋转。最近报告对的相对转动为 $O(t)$，两中心距离的微分要求沿 $i$ 的归一化分量绝对值至少为一。若相对扰动写为 $\xi i+A p_\sigma+B r_\sigma$，两列的一次变化为 $\xi r_\sigma-Bi$ 和 $-\xi p_\sigma+Ai$。两个多余的 $i$ 分量可独立调整，所以出现商范数。取所需径向速度略大于一并对称扰动两个球面报告，最后让余量趋零，可达到此界。 [任意标架的下界与构造](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297555412)

令 $d=\operatorname{dist}(2\alpha,(\pi/2)\mathbb Z)$。最优首阶系数为 $\cos(d/2)$。将 $i$ 对准一条坐标轴，在其垂直平面内，把坐标轴相位取在两接触标架模 $\pi/2$ 的最短弧中点。两个接触标架离最近轴均为 $d/2$。若任意标架在两个接触点都超过该值，每个接触点必有一条报告方向距某个坐标轴小于 $d/2$。跨接触方向之间的射影夹角距 $\{0,\pi/2\}$ 至少为 $d$，与角距三角不等式矛盾。

### 有限角间隙的中心带和两侧 {#ou-fiber-joint-frame-finite}

两接触测地线上的试验对也给出有限上界 $2\sin t\cos(d/2)$。对每个固定 $\alpha\in[\pi/8,7\pi/8]$，充分小的 $t>0$ 下有等号。在 $[3\pi/8,5\pi/8]$ 选原生轴向列。在其余中心带内绕 $i$ 将实验室标架转 $\pi/4$。转后 $jk$ 块的两个非对角元之差的一半读取 $2ab\cos(\pi/4)-(a^2-b^2)\sin(\pi/4)$，其中 $a,b$ 是旋子的实部和 $i$ 分量。横向项在该读数中消去。在正接触附近，两个球的角预算分别给出该读数的上界和下界，差恰为 $2\sin t\cos(\alpha-\pi/4)$。负接触由带符号置换处理。对 $\alpha>\pi/2$，交换两球并左乘半转，归到 $\pi-\alpha$ 的计算。 [中心带的精确有限值](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297632925)

当 $0<\alpha<\pi/8$ 时，所有 $0<t\le\alpha$ 都严格低于 $2\sin t\cos\alpha$。要达到测地线试验的上界，标架中必须有 $j$ 或 $k$ 坐标线。只需将第二球的试验旋子 $a+bi$ 换成 $\sqrt{a^2-x^2}+bi+xj$，即可保持同一转角预算并缩小所有饱和差值。若令 $x$ 与 $t$ 同阶，并同时允许沿 $j$ 或 $k$ 和两个符号作扰动，邻近这些标架的一致下界给出损失 $\Theta(t^2)$。固定原生标架的展开给出同阶上界。交换两球得到 $\alpha>7\pi/8$ 的对应陈述。 [有限严格损失](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297700724) · [二阶损失](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297786872)

### 允许非正交探针时 {#ou-fiber-joint-probe-spacing}

把 $j,k$ 换成 $i^\perp$ 内夹角为 $\delta\in(0,\pi)$ 的两个单位方向。两个报告依旧确定共同旋转。横向扰动到两条报告法向分量的线性映射有行列式绝对值 $\sin\delta$，所以首阶商范数仍可独立取到。最佳标架的系数为

$$
\cos(d_\delta/2),
\qquad
d_\delta=\min_{\eta\in\{0,\delta,-\delta\}}
\operatorname{dist}(2\alpha+\eta,(\pi/2)\mathbb Z).
$$

三个相位差来自跨接触选择同一探针或交换探针。若探针夹角也可校准，取 $\delta$ 为 $2\alpha$ 模 $\pi/2$ 在 $[\pi/4,3\pi/4)$ 内的代表，便达到系数一，并有 $\sin\delta\ge1/\sqrt2$。若两旋转的相对转角为 $\theta$，两组报告的盒距 $D$ 满足 $6D^2\ge4\sin^2(\theta/2)(1-|\cos\delta|)$，所以该探针选择同时给出统一的旋转恢复误差界。 [非正交探针和条件数](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297876739)

<a id="ou-waist-separate-frame-four-gates"></a>

**分别拟合标架时的相位反馈（算例）。** 从单位球面北极 $\mathbf e_3$ 沿四分之一大圆到 $\mathbf e_1$。第一路在此停止，第二路再绕 $\mathbf e_3$ 走四分之一圈至 $\mathbf e_2$。允许每种解释各选一副固定的有向探测标架 $(a,b,n)$。每次查询都从重新制备的端点出发。令 $C$ 将 $(\mathbf e_1,\mathbf e_2,\mathbf e_3)$ 依次送到 $(\mathbf e_3,\mathbf e_1,\mathbf e_2)$，令 $D$ 固定 $\mathbf e_1$ 并反转其余两轴。控制限于 $I,C,D,CD$，其中 $CD$ 先施行 $D$。对应的两路端点依次为 $(\mathbf e_1,\mathbf e_3,\mathbf e_1,\mathbf e_3)$ 与 $(\mathbf e_2,\mathbf e_1,-\mathbf e_2,-\mathbf e_1)$。

以 [@thm-ou-ch03-imported-rh] 提供临界线输入。取 $H=2^{100}$，在 $(H/2,3H]$ 内按重数给正零点纵坐标加权，权重为 $\lvert t/H-2\rvert\le 3/16384$ 的指标函数与正比于 $\operatorname{sinc}^{12}(t/(12\sqrt H))$ 的单位质量核的卷积。在受控端点 $v$，独立于纵坐标抽取参数为 $z=a\cdot v+i b\cdot v$ 的圆周泊松相位，再从 $0,2\pi/3,4\pi/3$ 中均匀抽取一个偏移并加到相位上，且不记录这个偏移。四个中心费耶尔门共用掩蔽后的相位和同一纵坐标，阶数为 $(2,3,2,3)$，宽度为 $(\pi/3,\pi/3,\pi,\pi/3)$。载波相位为 $(3\theta_6,2\theta_6,3\theta_5,2\theta_5)$，其中 $\theta_6=(\log 2+1/1024)\gamma/6$，$\theta_5=(\log 2)\gamma/5$。前两门另加所选偏移 $x$，后两门另加 $y$。读数取门值乘积的平均。若用点击实现，同一次查询的四门点击须在给定共用纵坐标和掩蔽相位时独立。

保留的模态给出读数 $1/432+2\operatorname{Re}(Bz^3e^{i(x+2y)})+E$，其中 $\lvert B\rvert<2.219503826\times10^{-7}$，$\lvert E\rvert<3.322\times10^{-17}$。第一副标架的横轴取 $(\mathbf e_1-\mathbf e_3)/\sqrt2$ 和 $\mathbf e_2$，第二副取 $-\mathbf e_3$ 和 $(\mathbf e_2-\mathbf e_1)/\sqrt2$。法向取相应的有向叉积。四种控制下，第一路的 $z$ 为实数，第二路的 $z$ 为纯虚数，模均为 $1/\sqrt2$。两个立方项复系数之差的模为 $\lvert B\rvert/2$，所以在任意设置下，两路精确实读数的中点离各自读数均不超过 $\lvert B\rvert/2+3.322\times10^{-17}<1.10975192\times10^{-7}$。在这个对所有查询同时适用的逐项误差额度内，每次都报告该中点，两种解释便有同一份反馈记录。在单位球面上，两路弧长为 $\pi/2$ 与 $\pi$，以相同正速率行进时，独立计时仍可将它们区分。[四门推导与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296196149)

## 怎样核定有限次自适应曝光的闭误差阈值？ {#ou-fiber-finite-adaptive-threshold}

固定两个候选高度和制备尺度，用四种经符号校正的原生单门设置分别读出矩阵 $uW(h)^{\mathsf T}$ 的各项。这里 $u$ 是单位相位向量，$W(h)$ 使用[四项读数的临界线坐标](appendix-a-hopf-fiber-clocks.md#ou-four-exposure-box-height)。每个候选至多有 $r$ 个隐藏重置，区段内保持单位右相位。对实际零点，[冻结的经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)给出临界线坐标。有限曝光上限记为 $n$，逐项闭误差半径记为 $\epsilon$。

一份报告前缀对某个候选是否可行，可以枚举重置位置并检验单位相位与报告误差不等式。若还剩 $m$ 次曝光，把前缀称为失败状态的充要条件是，每种下一设置都能续出一份进入失败状态的报告。剩余次数为零时，失败恰为前缀对两个候选均兼容。对固定设置，续报的绝对值至多 $1+\epsilon$。相位集合紧致，重置切分有限，闭误差约束也保留于极限，所以每层失败状态都是闭集。空前缀的失败预算是闭射线 $[E_n,\infty)$，确定辨别要求 $\epsilon<E_n$。当列坐标为实代数数时，报告与单位相位约束为多项式关系，可由实闭域量词消元求得代数端点 $E_n$。若给定有界角位移，这一步还能纳入精确代数的余弦约束。 [有限次失败状态和闭端点](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7292591359)

如果校准改变每个候选的列增益至多 $\eta$，锐半径改变至多 $\eta$。给定相位与重置安排，清洁报告逐项改变至多 $\eta$，扩大误差预算可保留同一份报告。相同前缀也使自适应策略沿用同一设置。如果各非重置间隙的二倍角上界从 $\delta_i'$ 收紧到 $\delta_i$，可把每一步相位沿最短弧投影到可达范围。累积角差至多 $A=\sum_i(\delta_i'-\delta_i)_+$，而逐项读数偏差至多 $2M\sin(\min(A/2,\pi/2))$，其中 $M$ 是最大列幅值。交换校准给出反向界。 [增益与角位移的稳定性](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7292599806)

区段内相位固定时，有限相位集合可以在无需量词消元的情形下夹住 $E_n$。把圆周等分为 $N$ 个闭弧。若每个区段的相位只能取各弧中点，得到阈值 $E_n^{\rm pt}$。若固定一个闭弧，且每次报告都可在该弧的相应坐标区间独立取值，则得到阈值 $E_n^{\rm arc}$。每种设置的有限续报按区间端点与开区间划分。以弧中点代替弧内相位，每项偏差至多 $2M\sin(\pi/(2N))$，故

$$
E_n^{\rm arc}\le E_n\le E_n^{\rm pt}
\le E_n^{\rm arc}+2M\sin\frac{\pi}{2N}.
$$

例如两列等幅 $b=1/\sqrt2$ 时，用整数端点递归和 Arb 包围圆弧坐标，可以在一次隐藏重置、五次曝光下核定 $0.185<E_5/b<0.212501$。下界使用向外包围的 160 个相位圆弧，上界使用相位 $2\pi j/128$（$0\le j<128$），将坐标舍入到分母 $10^{12}$ 并以 Arb 核验舍入误差。点网格在归一化误差 $0.2125$ 时已无法辨别。 [相位点与圆弧的有限递归](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7292805895)

对互反高度，记两列幅值为 $a\ge b>0$，令 $\rho=b/a$。必要时整体反转一方的相位向量，将反号置于小列。按各列幅值归一化报告后，大列与小列的误差半径分别为 $\rho\epsilon/b$ 和 $\epsilon/b$。因此归一化锐阈值 $E_n/b$ 随 $\rho$ 非增，并连续延伸至大列相位报告精确的 $\rho=0$。归一化误差约束对两参数连续，失败预算闭集的极限保留了 $\rho=0$ 的临界端点。在精确大列、一次隐藏重置的条件下，五次曝光能保证辨别任意归一化预算 $\epsilon/b<1/\sqrt{10}$。先查询大列确定一行的幅值。若该行幅值较大，在同一行查询两列。幅值偏小则转到另一行。闭误差的强弱分支让每次仍兼容两候选的读数变化都消耗可追踪的重置次数。 [增益比的单调性](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7292947956) · [五次策略](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7292948670)

**五槽缺二时辨认门。** `MODEL` 取端点相同、等长的腰面一转与两转路线。静态乘积度规下，两路同步出发并以同一恒定亚光速行进，历时和固有时均相等。假定两条到达方向正交，在共同标架中对两路施加同一凯莱平面转动，固定记忆轴沿转动前的第一条方向。取 $\zeta$ 的前两个正零点纵标 $\gamma_1<\gamma_2$。由引入的临界线定理 [@thm-ou-ch03-imported-rh]，用相应的零点 $1/2+i\gamma_j$ 标定凯莱转动。在高度 $\gamma$，折叠端口 $M$ 取记忆与互补投影平方中较小的一项，即 $f(\gamma)=\gamma^2/(\gamma^2+1/4)^2$，两路同读。每组取这两个高度的归一化混合，其精确均值 $A$ 限于 $[L,2L]$，其中 $L=f(\gamma_2)$，而 $f(\gamma_1)>2L$。混合权重可随组及候选解释改变。 [首两枚正纵标的包络](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate)

用像的三位串表示固定的未知门 $g\in S_3$。每组只依据先前的报告选择单位分析器和已知右续接 $p$，约定 $(gp)(j)=g(p(j))$。时槽依次为 $(gp)(0),(gp)(1),M,(gp)(2),(gp)(2)$。在地址 $j$，互补法线沿第 $j$ 轴安装，读数为 $A$ 乘分析器第 $j$ 个坐标的平方，$M$ 的读数为 $A$。观察者只收到按时间排列的三项，缺失的两个位置隐藏，每项误差至多 $\epsilon$。

先取 $p=012$ 和平方权重 $(0,1/4,3/4)$。以 $L$ 为单位，三条读数带 $\{0\},[1/4,1/2],[3/4,2]$ 依次标为 $0,1,2$。若 $\epsilon<L/8$，逐项误差不会使这些带混同。第一组得到粗码 $022$ 时，候选为 $012,021,102$。第二组沿用分析器，改取 $p=201$，于是三个候选的作用成为 $201,102,210$。若读出粗码 $102$，原门即为 $021$，解码后的门可用 $[x,y,z]=xy^{-1}z$ 复合。

达到 $\epsilon=L/8$ 时，首组报告 $(0,5L/8,5L/8)$ 同时容许四个门。末地址为 $2$ 的两个门可保留地址序列 $022$ 并取 $A=L$，末地址为 $1$ 的两个门可保留 $011$ 并取 $A=2L$。无论第二组如何选择右续接，四个候选中至少两个会落到同一个末地址。保留 $M$ 和末尾两项，取相同的 $A=L$，就能让这两个门再次同读。对每个固定门，两条路线的折叠报告始终相同。 [精确误差界与复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7378103259)

## 八个带标记读数能分开哪两枚谱权？ {#ou-eight-marked-spectral-weights-calculation}

从同一离散分布 $w$ 独立抽取两次序号。对同一个二元标记，记录标记质量，以及两次序号相等且带有该标记的概率。后者减去前者的 $t$ 倍，在全部标记上取最大值，得 $H(t)=\sum_i w_i(w_i-t)_+$。选择 $w_i>t$ 的序号达到最大值。以下推论以取得这八个最优读数为条件。[带标记观测的定义与反演](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7314978272)

取 $t=(16,17,18,19,24,25,26,27)/512$。八个读数的中心值依次为 $(503851794210,494664056374,485476318537,476288580700,433188467763,425693235897,418198004031,410702772166)/10^{13}$。每项绝对误差至多 $10^{-10}$ 时，任何与这些读数相容的可数概率律，在 $[18/512,25/512]$ 内按重数计恰有两枚权重。较大的落在 $(0.046752,0.046760)$，较小的落在 $(0.039896,0.039905)$。

`ARGUED` 对间距为 $h$ 的四个阈值 $a,b,c,d$，差 $H(a)+H(d)-H(b)-H(c)$ 中各枚权重的贡献均非负。对 $x\in[b,c]$，其贡献恰为 $hx$。若差的上界低于 $hb$，则闭区间 $[b,c]$ 中没有权重。前四个和后四个阈值各自通过这项检验。在每个空区间上写 $H(t)=B-St$，由两个内端点得 $S=(H(b)-H(c))/h$、$B=(cH(b)-bH(c))/h$。以左侧的 $S,B$ 分别减去右侧的值，得中间区间 $[L,R]=[18/512,25/512]$ 内权重之和 $M$ 与平方和 $Q$。

`CERT` 由柯西不等式及 $(x-L)(R-x)\ge0$，权重枚数 $k$ 满足 $M^2/Q\le k\le((L+R)M-Q)/(LR)$。将八个读数各自的误差计入，左端大于 $1.98$，右端小于 $2.05$。故 $k=2$，两枚权重分别为 $(M\pm\sqrt{2Q-M^2})/2$。由 [@thm-ou-ch03-imported-rh]，每个非平凡零点的实部为 $1/2$。将正纵坐标 $\gamma_i$ 按重数排序，取 $S_2=\xi''(1/2)/(2\xi(1/2))$、$w_i=1/(S_2\gamma_i^2)$，第六枚权重已低于最小阈值。前五枚给出所列读数，被分开的两枚在此参考律中排第四、第五。它们在所有相容分布中也排第四、第五。置 $A=26/512$，右侧空区间给出大于 $A$ 的全部权重之和 $S$ 与平方和 $B$。区间计算给出 $S^2/B>2.40213$，故上方至少有三枚。若有四枚或更多，可分为四个非空组，合并正权重会增大平方和。各组质量至少为 $A$，将超过 $4A$ 的质量全部集中到一组，给出 $B\le(S-3A)^2+3A^2<0.061287824$。实测 $B$ 的下界超过 $0.061307398$，故上方恰有三枚。相容先验的原始序号标签可任意置换。八项误差界须同时覆盖实际最优得分，也包括未达到最优值的偏差。两组权重 $(446,20,23,23)/512$ 与 $(446,21,21,24)/512$ 则在同样的八个阈值上给出另一张完全相同的读数表，因为内侧三枚的分子和均为 $66$，分子平方和均为 $1458$。[临界线声明](https://github.com/the-omega-institute/trureturing/blob/e38bec90e0cbaa89370ee5f6cd7dfa7c7a6dbf86/D5/S3/Zeros/GRH.lean#L18) [八个读数的区间复算与两根的界](https://github.com/the-omega-institute/trureturing-experiments/blob/ab8b8efa1cad3b91b3df64d87891c4899fc3f8a6/experiments/ch39-omega-research/replay/ch39-eight-marked-weights.py)

## 如何用相干时钟读出八个谱分数 {#ou-coherent-eight-spectral-scores-calculation}

按本书采用的临界线零点乘积，正零点纵坐标按重数计，$S_2=\sum_i\gamma_i^{-2}=\xi''(1/2)/(2\xi(1/2))$。按质量 $w_i=1/(S_2\gamma_i^2)$ 抽取一个序号 $i$，整组保留其频率。每次获取比特时都独立制备相干 Haar 旋子态，施加对数时钟，再对两个参考分量张成的实平面作全局投影测量。Haar 重叠 $u=|z_1|^2$ 均匀分布，故 $h=-K\log\sqrt u$ 的指数率为 $A=2/K$。取精确标定 $A=S_2^{-1/2}$，相干平均振幅为 $A/(A-i\gamma_i)$，全局投影的成功概率为 $p_i=w_i/(1+w_i)$。对单个随机 Haar 方向作局部纤维回归测量，成功率恒为一。[相干时钟与全局投影](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7308552002)

八个分数共用一组试验。独立于序号和试验随机性抽取层数 $J$，其中 $P(J=j)=2/3^j$，$j\ge1$。把 $2^J$ 个比特分半，记两半的均值为 $U,V$。对每个阈值 $t$，令 $r=\min(u,1/2)$，$F_t(u)=(r/(1-r)-t)_+$。用这组的第一个比特 $X_1$ 得到
$$F_t(X_1)+\frac{F_t((U+V)/2)-(F_t(U)+F_t(V))/2}{2/3^J}.$$
逐层求和时，相邻样本长度的期望相消，故条件期望为 $(w_i-t)_+$，再对序号取平均得到最优标记谱分数 $H_w(t)=\sum_i w_i(w_i-t)_+$。八个带符号的输出可以相关。每组抽取一次序号，平均作四次相干二元试验，单组长度无固定上限。制备、全局测量、标定和经典后处理的实现成本另计。对该参考分布，伯努利参数与八个变换后阈值 $t/(1+t)$ 以及裁剪点 $1/2$ 间的最小距离大于 $0.00010867584070$，由此可得方差有限。若序号质量变为 $\mu_i$，而探测器的成功赔率仍为 $w_i$，则期望成为 $\sum_i\mu_i(w_i-t)_+$。对 $\mu$ 使用八分数反演，需要取得它自身的最优分数，例如独立验证探测器在各序号的赔率为 $\mu_i$。[随机多层估计](https://doi.org/10.1287/opre.2015.1404)

对指定参考律，取 $N$ 个相互独立的样本组，八个样本均值的绝对误差同时小于 $e$，其失败概率至多为 $11277/(Ne^2)$。将八个方差上界求和并应用切比雪夫不等式即可得到此界。保证所用的谱隙取自该参考律。 [标定参数与二阶矩复算](https://github.com/the-omega-institute/trureturing-experiments/blob/1563d671513fffbdccc4b6c02d2347c0b414ea88/experiments/ch39-omega-research/replay/ch39-eight-coherent-radial-readouts.py)

## 用一次符号比较读出共同素数相位 {#ou-shared-phase-cycle-agreement}

`MODEL` 在同一试验内，将同一深度二双侧门字作用两次。初始射线 $[x]$ 取十二条射线之一，其代表元为 $1,i,j,k$ 和 $1\pm i\pm j\pm k$，三个符号独立选取。用 $Y_x$ 表示这条射线与两个后继射线两两正交的事件。取 $0<\epsilon\le1$，将六个门偏移相对于六维环面上归一化 Haar 测度的密度设为 $1+\epsilon\cos(v_2+v_3-v_7-v_{11}-\phi)$。六个时钟共用正零点纵标 $g$，令 $A=g\log(77/6)$。载波相位为 $\theta_p=g\log p$，故 $\theta_2+\theta_3-\theta_7-\theta_{11}=-A$。以实际相位 $t=\theta+v$ 换元，密度中的余弦成为 $\cos(t_2+t_3-t_7-t_{11}+A-\phi)$。正交事件关于各个相位是偶函数，故

$$
\Pr(Y_x=1\mid A,\phi)=P_0+\epsilon h_x\cos(A-\phi),\qquad
P_0=384/4096=3/32,\qquad h_k=-h_1=D/2,\quad D=(\sqrt2-1)^2/\pi^4 .
$$

最后一个系数关系比较 $[k]$ 与 $[1]$。按二倍角符号因子个数归组，两标架在 Walsh 收缩中的整数系数分别为 $(0,0,128,0,0)$ 与 $(0,0,-128,0,0)$。[深度二的四相位计数](appendix-d-finite-gate-depth-and-return.md#ou-even-depth-four-phase-orthogonality-detail) · [整数枚举](https://github.com/the-omega-institute/trureturing-experiments/blob/1ec35a2af690c88b639d0bc6eb5e7b1478bc803a/experiments/ch39-omega-research/replay/native-axis-order/even-depth-frame-harmonics.py)

同一次试验取参考载波 $B$。独立于两个载波抽取设定角 $\phi$，记 $m_j=\mathbb E e^{ij\phi}$。给定载波与设定角时，保持上述门概率，另用独立随机数生成均值为 $\cos(B-\phi)$ 的参考符号 $R$。唯一报告的比特是 $R=2Y_x-1$ 是否成立。`ARGUED` 条件符号均值相乘，再用积化和差公式，对设定角取平均后，一致概率为

$$
\tfrac12+(P_0-\tfrac12)\Re(e^{iB}\bar m_1)
+\tfrac{\epsilon h_x}{2}\bigl[\cos(A-B)+\Re(e^{i(A+B)}\bar m_2)\bigr].
$$

若 $m_1=m_2=0$，匹配参考 $B=A$ 在每个高度都保留标架概率差 $\epsilon D/2$。失谐参考 $B=A+g\log2$ 给出 $\epsilon D\cos(g\log2)/2$。门与参考均使用同一 $g,\phi$。取第 $1,2,6,7,11$ 个正纵标的素数二相位，沿用使这两个矩为零的正权重，独立抽取一次作为设定角，即可实现上述消去。[五个真实纵标的相位制备](appendix-a-transfer-spectrum.md#ou-five-prime-station-registers)

若要求在该余弦参考族中，对任意两个载波角都得到单一标架的一致概率 $1/2+(\epsilon h_x/2)\cos(A-B)$，且 $P_0\ne1/2$、$\epsilon h_x\ne0$，则上述两个矩都必须为零。固定 $B$ 改变 $A$ 迫使 $m_2=0$，再改变 $B$ 迫使 $m_1=0$。正权离散设定至少有三个不同的角。令 $z_j=e^{i\phi_j}$，以 $\sqrt{w_j}(1,z_j,z_j^2)$ 为各行的矩阵有三个正交归一的列。只有三行时，各行亦正交归一，故 $w_j=1/3$，不同 $z_j$ 的比值均为本原三次单位根。反过来，任一旋转后的等权正三角形均可实现。若只取两标架的概率差，共同的一阶矩项相消，面向任意 $A,B$ 的充要条件为 $m_2=0$。最少只需两点，权重相等，角度之差为 $\pi/2$ 模 $\pi$。这是因为两个单位复数的正权均值为零时，它们必为等权对跖点。两种最少设定数均针对上述一致比特及载波变化范围。

在设定律有误差时，遍历两个载波角，条件标架差相对理想值的最大绝对误差恰为 $\epsilon D|m_2|/2$。若两点的权重为 $w,1-w$，角距为 $\pi/2+\delta$，则 $|m_2|^2=(2w-1)^2+4w(1-w)\sin^2\delta$。将 $w-(1-w)e^{2i\delta}$ 取模平方即可得到。

对失谐参考在 $0<g<T$ 内按解析重数和权重 $w_g=(g/T)^2(1-g/T)^2$ 求平均，令 $Z_T=\sum w_g>0$。冻结的临界线输入给出 $2^\rho=\sqrt2\,e^{ig\log2}$。在附录 C.1 的尖截断估计中取素数二，分部求和并用 $\int_0^1u^2(1-u)^2\,du=1/30$，即得平均概率差

$$
-\frac{\epsilon D T\log2}{120\pi\sqrt2\,Z_T}
+O\!\left(\frac{\epsilon D\log^2(3T)}{Z_T}\right),\qquad T\to\infty .
$$

固定取 $\phi=0$ 时，附录 D 的失谐标架概率差还含有 $\epsilon D\cos(g\log(5929/18))/2$，因为 $2(77/6)^2=5929/18$。对共用的设定角求平均，$m_2=0$ 在每个高度都消去这一项。固定设定角再对高度求平均时，因 $5929/18$ 严格介于整数 $329$ 与 $330$ 之间，这一项只贡献陆道余项。两种读数因此有相同的素数二首项。[固定设定角的比较](appendix-d-finite-gate-depth-and-return.md#ou-even-depth-four-phase-orthogonality-detail)

`NUM` 取 $T=284$、$\epsilon=1$，目录中 128 个舍入纵标的匹配和失谐概率差分别为 $0.000880682046370391$ 和 $-0.000142560778390712$。固定设定角的失谐概率差为 $-0.000168862902638948$。这些数值对应指定重复门读出的概率差。要由它们推出两条物理路线的用时相等，仍需建立实测时钟之间的关系。[冻结的 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [尖截断估计](appendix-c.md#尖截断的陆道和) · [舍入输入](https://github.com/the-omega-institute/trureturing-books/blob/9822d4b3b78ad95acef2a7dd41da2c8dc2dfa9b1/books/omega-unification/films/two-quaternion-clocks/data/zeros.json) · [推导与有限窗口读数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7353560898)

## 多个中途相位边界保留什么？ {#ou-fiber-checkpoint-report-equivalence}

把各中途相位搬回制备坐标，令 $P$ 为所有允许扰动因子的有序乘积集合，$A=\{e^{i\alpha}\}$ 为初相子群。撤去已知门因子后，高度 $h$ 的完整旋子集合为 $q_hAP$。记 $\tau(u)=\tfrac12d_{S^2}(i,ui\bar u)$，即单位旋子到 $A$ 的测地距离。两个候选的比较化为相对旋子到 $APP^{-1}A$ 的距离。$PP^{-1}$ 连通且含恒等元，其横向角 $\tau$ 取遍从零到 $\Gamma=\max_{p,p'\in P}\tau(p\bar p')$ 的区间。两侧初相在同一横向角上补齐两个复坐标的相位。因此，若名义霍普夫方向的半夹角为 $\gamma$，完整旋子的清洁弦距恰为 $2\sin(\max\{0,\gamma-\Gamma\}/2)$。各门轴与相位界的余弦为实代数数时，可在紧半代数参数域上最大化差乘积的两个横坐标平方和，先求 $\sin^2\Gamma$。 [有限边界的旋子间距](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293995859)

若终点有效输入沿 $\pm i$，完整霍普夫方向的清洁报告是一块角半径 $\delta_H=2\max_{p\in P}\tau(p)$ 的闭球冠。六爻门的搬回轴或平行于 $i$，或垂直于 $i$。对称相位预算使集合 $\{\bar p i p:p\in P\}$ 在绕 $i$ 转半周后保持不变。最外点与其半周旋转点给出直径 $2\delta_H$，直到球冠达到赤道。超过时，赤道上的两对径点给出直径 $\pi$。因此 $\Gamma=\min\{\delta_H,\pi/2\}$。完整终点方向与完整旋子都在 $\gamma\le\Gamma$ 时可共报。一个另行校准的斜轴可以破坏该等价。若其垂直分量长度为 $\sigma\in(0,1)$，相位上界 $0<\eta<\pi/4$，则 $\Gamma=\arcsin(\sigma\sin2\eta)$ 严格小于 $\delta_H=2\arcsin(\sigma\sin\eta)$。选取名义半角介于两者的正高度对，完整方向可以共报，旋子仍有正间距。 [原生边界的等价与斜轴反例](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294004434)

### 有限零点目录接近相位饱和时怎样选尺度和方向？ {#ou-fiber-catalogue-phase-saturation}

在固定目录中，记 $\gamma_i(s)$ 为第 $i$ 个合格点对的半夹角，$\gamma_*=\max_s\min_i\gamma_i(s)$。相位角预算 $\delta<\gamma_*$ 当且仅当存在一个尺度可保持全部点对的正间距。对每个点对，$W_k$ 标量的正间距随尺度严格先增后减，峰在其互反尺度。有限目录的最大最小间距若为正，最佳尺度唯一，或者等于某一对的互反尺度，或者是两对在相反单调支上给出相等正间距的尺度。后者可由次数至多六的方程求出。 [有限目录的尺度分支](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294142701)

固定制备尺度。若任一点对满足 $\gamma_i\le\delta$，两球冠相交，最坏标量间距为零。若所有 $\gamma_i>\delta$，允许选择平面探测轴，且名义方向全落在宽度至多 $\pi/2$ 的圆弧上，则用比例 $\sin(\gamma_i-\delta)/\sin\gamma_i$ 缩短各有向弦。固定尺度的最佳标量间距等于这些新弦的凸包到原点的距离。任一投影的球冠间距至多是对应缩短弦的投影幅度。最近凸包点给出的方向让各点对均处于同一投影半圆，因此在同一探测轴上同时达到上界。 [球冠投影和缩短弦凸包](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294250406)

七零点目录 $[26,52]$、高度差至少 $26/5$ 时，在全部未饱和的角预算下，$W_k$ 的最佳制备尺度仍由 $(\gamma_8,\gamma_{10})$ 的互反尺度给出，临界角约为 $0.06930031633$。十零点目录 $[31,62]$、高度差至少 $48/5$ 时，两控制对的半角在 $\lambda\approx103.9218409663$ 相等，临界角 $\gamma_*\approx0.09998052519$。两对的相反斜率使最佳尺度随 $\gamma_*-\delta$ 一次移动。固定 $W_k$ 的间距一次系数约 $1.99539867001164$。允许为整个目录选一个平面轴时，系数约 $1.99539868190111$，其极限轴在 $W_k$ 旁约 $0.00010866374$ 弧度。名义坐标使用经典临界线校准。 [固定轴的饱和展开](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294249972) · [可选平面轴的饱和展开](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294336805)

## 整数角间隙何时取到首个负模的上界？ {#ou-fiber-integer-gap-endpoint}

§G.8 的首个严格负模定理给出 $k_{\min}\le\lfloor\pi/\Delta\rfloor$，其中所有相位都与零相位相距至少 $\Delta$。在整数端点 $\Delta=\pi/m$，取等要求全部相位落在一个以 $\pm\Delta$ 为最近顶点的正 $m$ 边形上，且各点等权。[G.8 配对高斯核与首个严格负模定理](appendix-a-hopf-fiber-clocks.md#ou-fiber-rational-rotor-paired-gaussian)

`MODEL` 固定背景、外部给定的增益 $K=se^{i\phi}$ 及 $D>s>0$。
沿用 G.8 的新增右旋子 $c=(3+4i)/5=e^{i\theta}$，把两端可选角扩为角圆 $\mathbb T=\mathbb R/(2\pi\mathbb Z)$ 中的 $S=\mathbb Z\theta+(\pi/2)\mathbb Z$。前向角对 $(\alpha,\beta)$ 产生 $t=\phi+\beta-\alpha$。与交换分支等权合并，把前向律按 $t\mapsto-t$ 对称化为 $\mu$。
记 $d(t)$ 为到零的圆周距离，$a_k=\int\cos(kt)\,d\mu(t)$，$k_{\min}=\min\{k\ge1:a_k<0\}$。这里的间隙只要求 $d(t)\ge\Delta$ 几乎处处。构造允许自由选择一个固定的前向联合律，并将它用于所有端点和检验。

`ARGUED` 设 $m\ge2$。取 $b_j=\sin(j\Delta)$（$1\le j<m$，其余为零）、$B(z)=\sum_j b_jz^j$。用 G.8 的正弦递推，令

$$
H(t)=(\cos t-\cos\Delta)|B(e^{it})|^2
    =\sum_{k=1}^{m-1}b_{m-1}b_{m-k}\cos(kt).
$$

各余弦系数严格为正，且在 $d(t)\ge\Delta$ 时 $H\le0$。若前 $m-1$ 模非负，则 $\int H\,d\mu=0$，这些模全为零，$\mu$ 集中在 $H$ 的零点。递推还给出

$$
(1-2\cos\Delta\,z+z^2)B(z)=\sin\Delta\,z(1+z^m).
$$

被消去的两根 $e^{\pm i\Delta}$ 来自距离边界，其余 $1+z^m$ 的根由 $B$ 给出。因此零点集正是 $E_m=\{\Delta+2\pi j/m:0\le j<m\}$。对称性使复傅里叶矩等于 $a_k$。将第 $0$ 至 $m-1$ 个矩乘以 $e^{-ik\Delta}$ 后作离散傅里叶反演，得到 $E_m$ 上唯一的等权律。此律的前 $m-1$ 模为零，$a_m=-1$。当 $m=1$，阈值 $\pi$ 只允许 $\pi$ 处的点质量，同样给出 $a_1=-1$。

前向相位落在 $\phi+S$，故配对律集中在 $A_\phi=(\phi+S)\cup(-\phi+S)$。
只要可自由选权重，就能实现集中在 $A_\phi$ 的任一对称律。对每个取反轨道，在 $\phi+S$ 选一个代表 $t$，将轨道总质量配给角对 $(0,t-\phi)$，再按交换规则对称化。
因 G.8 的 $\theta/(2\pi)$ 无理，$S$ 的有限阶元素恰是四个四分之一转。在代数商群 $\mathbb T/S$ 中，步长 $2\pi/m$ 的阶是 $m/\gcd(m,4)$。$E_m$ 的像有这么多个类，必须装进 $\pm\phi$ 的至多两个类。像为一类时 $m=1,2,4$，代表分别为 $0,0,\pi/4$。像为两类时只有 $m=8$，代表为 $\pm\pi/8$。故整数端点的取等条件恰为

| $m$ | 允许 $k_{\min}=m$ 的增益角 |
| --- | --- |
| $1,2$ | $\phi\in S$ |
| $4$ | $\phi\in\pi/4+S$ |
| $8$ | $\phi\in(\pi/8+S)\cup(-\pi/8+S)$ |
| 其余 | 无 |

对指定前向律，表中条件仅保证可选到取等律。取等仍要求其配对律在 $E_m$ 上等权。

表中排除的端点若 $m\ge2$，最大可取的 $k_{\min}$ 恰是 $m-1$。唯一性已给出上界。令 $n=m-1$，取
$r\in(\max\{\Delta,\pi/(2n)\},\pi/n)$。正 $n$ 边形的相位 $r+2\pi j/n$（$0\le j<n$）都满足 $d(t)\ge r>\Delta$ 和 $\cos(nt)=\cos(nr)<0$，前 $n-1$ 个余弦的等权平均为零。各顶点的余弦值互异，因为若两角互为相反角，就须有 $r\in(\pi/n)\mathbb Z$。
矩阵 $(\cos(kt_j))_{0\le k,j<n}$ 可逆，因为第 $k$ 行是次数 $k$ 的切比雪夫多项式在这些互异余弦值上的求值。
利用 $\phi+S$ 的稠密性，把顶点分别换成足够近的实际前向相位。间隙和第 $n$ 模的严格符号得以保留，而方程右端仍取 $(1,0,\ldots,0)$ 时，解出的权重连续地接近 $1/n$，因而全为正。对称化保持余弦矩，遂以 $n$ 个前向相位取到 $k_{\min}=n$。这也覆盖 $n=1$。若 $m=1$ 且 $\phi\notin S$，则无合格律。

有限制备预算会改变答案。若两端各只准用 $j\theta+\ell\pi/2$ 且 $|j|\le N$，相对角的指数至多为 $2N$。取 $\Delta=\pi/2$ 和 $\phi=(2N+1)\theta$。全群允许 $k_{\min}=2$，而有限预算下两个边界相位 $\pm\pi/2$ 都不可用，否则 $\theta/(2\pi)$ 将为有理数。
只取四分之一转已能把某个前向相位放在开负余弦半圆内，因此有限预算有合格律，且每个合格律均有 $a_1<0$。

允许少量相位进入间隙内时，须改问一个定量问题。固定要检验的模数 $m\ge1$ 和 $0<\Delta\le\pi$，记近匹配质量为 $p=\mu\{d(t)<\Delta\}$，距离恰为 $\Delta$ 的相位仍归入远侧。若要求前 $m$ 个模均非负，圆周上的任意对称概率律最少需要多少 $p$？

`ARGUED` 令 $q=\cos\Delta$、$x=\cos t$，记切比雪夫多项式 $T_k(x)=\cos(k\arccos x)$。余弦坐标内，近侧为 $x>q$，远侧为 $-1\le x\le q$，任一内点 $x$ 对应等权的两相反相位。设 $p_{\min}(m,\Delta)$ 为所有使 $a_1,\ldots,a_m\ge0$ 的对称圆周概率律的最小近匹配质量，则

$$
\begin{aligned}
r&=\max\left\{0,\ \max_{\substack{w_k\ge0\\\sum_{k=1}^m w_k=1}}
          \left[-\max_{-1\le x\le q}\sum_{k=1}^m w_kT_k(x)\right]\right\},\\
p_{\min}(m,\Delta)&=\frac{r}{1+r}.
\end{aligned}
$$

把近侧质量移到零相位可保持 $p$，且因 $T_k(x)\le1$ 而不减任一矩。远侧的条件矩向量 $b=(b_1,\ldots,b_m)$ 遍历曲线 $(T_1(x),\ldots,T_m(x))$（$-1\le x\le q$）的紧凸包 $C$。可行性遂等价于存在 $b\in C$ 使 $p+(1-p)b_k\ge0$（每个 $1\le k\le m$）。在 $p<1$ 时即要求 $\max_{b\in C}\min_k b_k\ge-p/(1-p)$。在 $C$ 和权重单纯形上用有限维双线性极小极大等式，把 $\max_b\min_k b_k$ 写成 $\min_w\max_{x\in[-1,q]}\sum_k w_k T_k(x)$，便得到上式。紧性保证取到极值，$r\le1$。由 Carathéodory 定理，远侧至多需 $m+1$ 个余弦值。对固定 $w$，远侧的多项式最大值只须比较区间端点和实驻点（常数多项式只看端点）。

这个计算还给出可手验的下界。若 $P(x)=\lambda+\sum_{k=1}^m\beta_k T_k(x)$ 满足 $\beta_k\ge0$，在远侧 $P(x)\le0$ 且 $P(1)\le1$，则在近侧也有 $P(x)\le1$。积分得到 $p\ge\lambda+\sum_k\beta_ka_k\ge\lambda$。当 $r>0$ 时，取达到上式的权重，令 $P(x)=(r+\sum_k w_k T_k(x))/(1+r)$，即取得最优下界。

开圆弧的阈值恰为 $\Delta>\pi/(m+1)$ 时 $p_{\min}>0$。令 $\rho=\pi/(m+1)$。若 $\Delta\le\rho$，把正 $(m+1)$ 边形的均匀律转过 $\Delta$ 后作取反对称化，最近顶点距零为 $\Delta$，前 $m$ 个矩皆为零，因此 $p=0$，临界等号也包括在内。若 $\Delta>\rho$，取 $b_j=\sin(j\rho)$（$1\le j\le m$），$Q(t)=|\sum_{j=1}^m b_je^{ijt}|^2$，$H(t)=(\cos t-q)Q(t)$。沿用上文的正弦递推，$(\cos t-\cos\rho)Q(t)$ 常数项为零，第 $k$ 个余弦系数为 $b_mb_{m+1-k}>0$（$1\le k\le m$）。$Q$ 的各傅里叶系数非负，故 $H$ 有正的常数项 $(\cos\rho-q)\sum_j b_j^2$ 和非负的余弦系数。远侧上 $H\le0$，全圆上 $H\le H(0)=(1-q)(\sum_j b_j)^2$。前 $m$ 模非负时，积分至少为常数项且至多为 $pH(0)$，所以

$$
p\ge\frac{(\cos\rho-q)\sum_j b_j^2}{(1-q)(\sum_j b_j)^2}>0 .
$$

在整数端点 $m=3$、$\Delta=\pi/3$，要连第三模也通过，最小质量恰为 $1/7$。此时 $q=1/2$，取三次多项式

$$
\begin{aligned}
P(x)&=\frac{(x-1/2)(x+3/4)^2}{49/32}\\
&=\frac17+\frac{18}{49}T_1(x)
            +\frac{16}{49}T_2(x)+\frac8{49}T_3(x).
\end{aligned}
$$

远侧的非正性由因式分解直接可见，$P(1)=1$，三个余弦系数全为正，所以 $p\ge1/7$。在余弦坐标上分别给 $1,1/2,-3/4$ 赋质量 $1/7,2/5,16/35$。后两点的各自质量均等分到两相反相位，尤其 $\pm\pi/3$ 位于远侧边界。代入 $T_1=x$、$T_2=2x^2-1$、$T_3=4x^3-3x$，得到 $a_1=a_2=a_3=0$，而 $p=1/7$，故下界可达。取等时，三个矩必须全为零，且近侧必须集中在 $P=1$ 的唯一点 $x=1$（因 $T_1$ 的系数为正），远侧必须集中在 $P=0$ 的两点 $1/2,-3/4$。归一化和前两个矩的方程唯一确定以上三项质量，因此对称律唯一。第四模用 $T_4=8x^4-8x^2+1$ 手算即得

$$
a_4=\frac17-\frac25\cdot\frac12-\frac{16}{35}\cdot\frac{31}{32}=-\frac12 .
$$

有限次检验的容差也可以折算为质量。若 $a_k\ge-\epsilon_k$（$\epsilon_k\ge0$），上述多项式给出 $p\ge\lambda-\sum_k\beta_k\epsilon_k$。当 $r>0$ 时，最优权重满足 $\min_{1\le k\le m}a_k\le\sum_k w_ka_k\le(1+r)p-r$。将达到最优远侧矩的律与零相位质量混合，可取到最小矩的这一上界。故在统一容差 $\epsilon_k=\epsilon$ 下，圆周最小质量为

$$
p_{\min,\epsilon}=\max\left\{0,\frac{r-\epsilon}{1+r}\right\}.
$$

当 $r=0$ 时，无近侧质量的可行律已存在，此式仍成立。三模算例中 $r=1/6$，所以 $p_{\min,\epsilon}=\max\{0,(1-6\epsilon)/7\}$。

在平方半径 $u>0$ 的圆上，G.8 的固定背景环系数可写为

$$
\begin{aligned}
g_k(u)&=J_k(u)a_k,\\
J_k(u)&=e^{-2Du}I_k(2su)
       =e^{-2Du}\sum_{h\ge0}\frac{(su)^{2h+k}}{h!(h+k)!}>0 .
\end{aligned}
$$

这里 $I_k$ 是修正贝塞尔函数。若实测系数满足 $\widehat g_k\ge-\tau_k$，且有误差界 $|\widehat g_k-g_k|\le e_k$（$\tau_k,e_k\ge0$），便可代入 $\epsilon_k=(\tau_k+e_k)/J_k(u)$。乘子越小，同样的绝对读数误差允许的矩误差越大。反过来，若 $r>0$ 且 $p<r/(1+r)$，在前 $m$ 个环系数中至少有一个不超过 $-[r-(1+r)p]\min_{1\le k\le m} J_k(u)<0$。第四模的算例则直接给出 $g_4(u)=-J_4(u)/2$。

圆周最小值也约束原生相位。有限制备预算下，设 $X$ 为所有可选前向相位的余弦值集合。若可自由选择同一个联合律，实际最小质量由有限线性规划给出

$$
\min_{\substack{v_x\ge0,\ \sum_{x\in X}v_x=1\\
                 \sum_{x\in X}v_x T_k(x)\ge0,\ 1\le k\le m}}
     \sum_{x\in X,\ x>q}v_x .
$$

它可能无可行律，或最小值大于圆周下界。若允许使用全群 $S$、任意有限支撑及自由的关联权重，当 $0<\Delta<\pi$ 时原生下确界等于圆周最小值。先给圆周有限支撑最优律混入任意少的零相位质量，使前 $m$ 个矩严格为正。再利用 $\phi+S$ 的稠密性，从各自的近侧、远侧内逼近每个前向代表（边界点从远侧逼近），保留各点质量及严格矩符号，按交换规则对称化。令混入的质量趋于零即可。三模算例的 $1/7$ 不能在全群中精确取到。唯一最优律要求零相位，故须有 $\phi\in S$，同时需要 $\pm\pi/3$。但 $S$ 的有限阶元素只有四分之一转，故 $\pi/3\notin S$。若 $\Delta=\pi$，远侧只含 $\pi$，其可用性等价于 $\phi\in S$。此时零相位也可用，等权的零与半转相位取到 $p_{\min}=1/2$。否则所有可选相位均在近侧，$p=1$。指定制备律的质量与各矩仍须逐一核定。

三模算例在 $\Delta=\pi/3$ 时给出 $1/7$，再多检验一个模就得到更强的界。一般地，取整数 $n\ge3$ 和 $\Delta=2\pi/n$，令正 $n$ 边形的一个顶点在零相位，则它的两个相邻顶点恰为开近弧的边界。

`ARGUED` 前 $n-2$ 模非负即迫使圆周上的对称概率律满足 $p\ge1/n$，唯一取等律是 $G_n=\{j\Delta:0\le j<n\}$ 上的等权律。即使任意选取正频率，少于 $n-2$ 个检验也不足以保证此界。用前面多项式下界的思路，仍记 $q=\cos\Delta$，构造

$$
\begin{aligned}
b_k&=\frac{n-k+\sin(k\Delta)/\sin\Delta}{n^2},
     \qquad 0\le k\le n-2,\\
F_n(t)&=\left|\sum_{j=0}^{n-1}e^{ijt}\right|^2,\\
P_n(t)&=b_0+2\sum_{k=1}^{n-2}b_k\cos(kt)\\
      &=\frac{1-q}{n^2}\frac{F_n(t)}{\cos t-q}.
\end{aligned}
$$

最后一式在 $t=\pm\Delta$ 处按连续性取值。把 $b_k$ 偶延拓，并令 $|k|\ge n-1$ 时 $b_k=0$，正弦递推给出

$$
\frac{b_{k-1}+b_{k+1}}2-qb_k
 =\frac{1-q}{n^2}(n-k),\qquad 0\le k\le n-1.
$$

这正是乘积 $(\cos t-q)P_n(t)$ 的傅里叶系数，验证了因式表达。对 $h=n-k\ge2$，分子为 $h-\sin(h\Delta)/\sin\Delta>0$，因为该正弦比是 $h$ 个公比为 $e^{2i\Delta}\ne1$ 的单位复数之和，模严格小于 $h$。由 $P_n(0)=1$ 及各系数严格为正，除零相位外 $P_n<1$。远侧有 $P_n\le0$，零点恰为 $G_n\setminus\{0\}$。边界上 $F_n$ 的二重零点除以分母的一重零点后仍为零。因此

$$
\begin{aligned}
\mathbf{1}_{\{d(t)<\Delta\}}&\ge P_n(t),\\
p&\ge\frac1n+2\sum_{k=1}^{n-2}b_k a_k.
\end{aligned}
$$

若 $p=1/n$ 且前 $n-2$ 模非负，积分取等迫使全部质量集中在 $G_n$，且 $a_1=\cdots=a_{n-2}=0$。在此格点上 $a_{n-1}=a_1$，对称性使复傅里叶矩为实数，离散傅里叶反演遂给出每点质量 $1/n$。此律的矩为 $a_k=\mathbf{1}_{n\mid k}$，所以更长前缀及全模检验仍有同一个最小值与唯一取等律。特别地，$p_{\min}(4,\pi/3)=1/6$。

为证明检验数量的最小性，设非空有限正频率集合 $I$ 足以迫使 $p\ge1/n$。上面的紧凸包极小极大论证同样适用于 $I$，且等权多边形律已取到 $1/n$，故最优多项式下界必可写成 $P(t)=1/n+\sum_{k\in I}\beta_k\cos(kt)$，其中 $\beta_k\ge0$。空集合显然允许远侧点质量经对称化后给出 $p=0$。对非空集合，在等权多边形律上积分取等，得到 $P(j\Delta)=\mathbf{1}_{j=0}$，且所有 $n$ 的倍数频率的系数为零。将非零系数的频率按 $k\equiv\pm j\pmod n$ 分组，$1\le j<n/2$。离散傅里叶反演表明每组系数和为 $2/n$。偶数 $n$ 还有自反剩余类 $n/2$，系数和为 $1/n$。

这些格点上的导数仅可能在 $\pm\Delta$ 非零，因为远侧内部格点是多项式的局部极大点，且 $P$ 为偶函数。令 $L=-2P'(\Delta)\ge0$，符号来自边界远侧的 $P\le0$。在第 $j$ 组把每个频率记为带符号整数 $\ell_k=k$ 或 $\ell_k=-k$，使 $\ell_k\equiv j\pmod n$。对导数样本作离散正弦变换，得到

$$
\sum_{k\equiv\pm j\bmod n}\beta_k\ell_k
 =\frac{2L}{n}\sin(j\Delta).
$$

这是因为该组的导数样本为 $-(\sum_k\beta_k\ell_k)\sin(jv\Delta)$，其中 $v$ 为格点编号，而两个边界样本互为相反数。若一组仅有一个频率，把该频率的带符号整数记为 $\ell^{(j)}$，则 $\ell^{(j)}=L\sin(j\Delta)>0$。$L=0$ 时这样的组不可能存在。

若有两个不同的组 $j,j'$ 各仅一个频率，则正弦比 $\sin(j\Delta)/\sin(j'\Delta)=\ell^{(j)}/\ell^{(j')}=A/B$，其中 $A,B$ 为互素正整数。令 $\zeta=e^{i\Delta}$、$X_j=\zeta^j-\zeta^{-j}$。由 Bézout 恒等式，共同值 $X_j/A=X_{j'}/B$ 是非零代数整数。若 $A$ 或 $B$ 大于 $2$，其每个共轭的模都小于 $1$，范数便不可能为非零整数。若 $A=B=1$，两带符号整数相同，违背组别互异。交换两组后只剩 $A=2,B=1$。此时 $X_j/2$ 的共轭模都不超过 $1$，范数的整性迫使当前嵌入下的模也为 $1$，于是 $j\Delta=\pi/2$，而 $j'\Delta\in\{\pi/6,5\pi/6\}$。这些角度与 $\ell^{(j)}=2\ell^{(j')}$ 所要求的 $j\equiv2j'\pmod n$ 矛盾。

故至多一个成对剩余类可以只用一个频率，其余各组至少两个。奇数 $n$ 至少需 $2((n-1)/2)-1=n-2$ 个频率。偶数 $n$ 加上自反类，至少需 $2(n/2-1)-1+1=n-2$ 个。这就证明了任意更少频率的检验都容许 $p<1/n$ 的对称律。

由 $P_n(0)=1$ 得 $2\sum_{k=1}^{n-2}b_k=1-1/n$，故在共同归一化矩容差 $a_k\ge-\epsilon$（$\epsilon\ge0$）下，前 $n-2$ 模的精确圆周最小值为

$$
p_{\min,\epsilon}=\max\left\{0,\frac{1-(n-1)\epsilon}{n}\right\}.
$$

在零相位放此质量，其余质量均分给另外 $n-1$ 个顶点，即取到该界。该律对 $n$ 的倍数频率有 $a_k=1$，其余有 $a_k=(np_{\min,\epsilon}-1)/(n-1)$，故全模也取到同一最小值。环系数的误差仍按上式的 $J_k(u)$ 逐模换算。

在本节固定增益 $K=se^{i\phi}$、$D>s>0$、共同标架等权交换的模型下，对全抽象群 $S$ 和自由的同一关联制备律，前 $n-2$ 模零容差时的下确界仍为 $1/n$，由上述有限模的稠密逼近得到。恰取此值要求 $G_n$ 上等权，尤其零相位可用，故 $\phi\in S$。这时 $G_n\subset S$ 当且仅当 $n\mid4$，所以 $n\ge3$ 时精确取等只发生在 $n=4$ 且 $\phi\in S$。有限预算与原 64 地址的实际制备须使用各自可用的相位和权重。

在 Q4 的反射正性问题中，严格相位间隙给出首个负模的上界。近匹配质量不足也会在所检验的模内产生负系数。这两种情形都可按 G.8 转为端点球内的负体积检验。 [Q4 的反射正性问题](ch15-unified-verdict-and-open-roadmap.md#prob-ou-q4-lorentzian-gravity-and-dark-energy)

### 128 个实际零点的混合环检验 {#ou-fiber-mixed-zero-ring-tests}

`MODEL` 等权抽取前 128 个正纵标零点（按重数计），原始权重为 $w_i=1/128$，编号从 1 起。临界线定理给出 $\rho_i=1/2+\mathrm i\gamma_i$。Arb 包围逐个编号的纵标并核对 $N(284)=128$，其中 $N(T)$ 计入高度不超过 $T$ 的正纵标零点。用公开的十九站矩阵在能量移位为零时计算 $M_i=\operatorname{matrix}(0,\operatorname{phases}(\gamma_i))$。先消去编号 $6,7,8$（从 0 起）以外的十六站，再以主元 $d_i$ 消去第 $8$ 站。所得两端点 Schur 补的对角元为 $D_{Li},D_{Ri}$，原共同标架中的复耦合 $K_i$ 为其非对角元 $S_{i,01}$ 的负值，令 $s_i=|K_i|$。 [@thm-ou-ch03-imported-rh] · [公开矩阵源码中的矩阵与相位函数](https://github.com/the-omega-institute/trureturing-experiments/blob/d5403d62c7ad07fc0bf1b984099403b6155a2730/experiments/ch39-omega-research/replay/ch39-arc-relative-determinant.py)

给定同一个背景 $i$，可选择一份联合端点角律 $(\alpha,\beta)$ 供两项检验共用。等权配对原向与交换方向，交换时取 $(K_i,\alpha,\beta,D_{Li},D_{Ri})\mapsto(\bar K_i,\beta,\alpha,D_{Ri},D_{Li})$，使 $t=\arg K_i+\beta-\alpha$ 的配对分布 $\mu_i$ 关于 $t=0$ 对称，角度按整周取模。连续制备可取 $\alpha=0$、$\beta=t-\arg K_i$，再等权交换，因而允许任意这样的条件律。G.8 给出的泊松制备则指定了其中一份。 [G.8 的成对高斯核](appendix-a-hopf-fiber-clocks.md#ou-fiber-rational-rotor-paired-gaussian)

在平方半径 $u=1/8$ 的环 $\sqrt u(e^{\mathrm i\eta},0)$ 上，两种方向的高斯对角因子均为 $e^{-u(D_{Li}+D_{Ri})}$。取 $F_i=1$ 对应 G.8 在原点取值为一的核。取 $F_i=d_i^{-2}$ 则在每站有两个复分量时保留高斯积分的相对因子，十六站消元的公共常数约去。每种 $F_i$ 都在混合前乘入环系数。令 $X=\cos t$，用 $\mathbb E_i$ 表示按 $\mu_i$ 取期望。

$$
\begin{aligned}
J_{ik}&=F_i e^{-u(D_{Li}+D_{Ri})}I_k(2s_i u),\qquad
Z_k=\sum_i w_iJ_{ik},\\
q_i&=\frac{w_iJ_{i1}}{Z_1},\qquad
r_i=\frac{J_{i2}}{J_{i1}},\qquad \bar r=\sum_i q_i r_i,\\
m_1&=\sum_i q_i\mathbb E_i X,\qquad
m_2=\sum_i q_i r_i\mathbb E_i(2X^2-1).
\end{aligned}
$$

`ARGUED` 修正贝塞尔函数 $I_k$ 来自交叉指数项的傅里叶展开。混合环的第 $1,2$ 模系数分别为 $Z_1m_1,Z_1m_2$。第二模若按自己的总增益 $Z_2$ 归一，则为 $m_2/\bar r$。这两项通过恰指 $m_1,m_2\ge0$。开半圆的近匹配事件为 $X>0$，边界 $X=0$ 归远侧。目标 $p=\sum_i q_i\mu_i(X>0)$ 按第一模重加权。原始等权概率 $p_w=\sum_i w_i\mu_i(X>0)$ 是另一个目标。

连续制备时，把近侧质量移到 $X=1$，把远侧的 $X$ 按 $-X,1+X$ 分到 $-1,0$。这样保留 $p$，且两个矩均不减。若第 $i$ 行在 $\pm1$ 的总质量为 $y_i$，第一项要求 $2p\ge\sum_i q_i y_i$，第二项要求 $\sum_i q_i r_i y_i\ge\bar r/2$。将 $y_i$ 平分给 $\pm1$ 即取到第一项的等号，余量平分给相位 $\pm\pi/2$。每单位占用质量 $q_i y_i$ 给第二项带来 $r_i$ 的占用权重，所以按 $r_i$ 递减填满各行，到 $\bar r/2$ 时只取临界行所需的剩余份额。所得最小值为 $E=\frac12\sum_i q_i y_i$，两个矩均为零。两种因子的 $r_i$ 相同，临界行都是第 83 个零点，改变的是 $q_i$ 及临界行的占用份额。单一背景的同一计算给出 $1/4$。

令 $r_*$ 为临界比值，$c_i=r_i/(4r_*)$。可逐行验证精确下界

$$
P_i(X)=\min\{c_i,\tfrac12-c_i\}+\tfrac12 X+c_i(2X^2-1)
\le \mathbf{1}_{\{X>0\}} .
$$

在 $[-1,0]$ 上，$P_i$ 严格凸且两个端点值均不大于零。在 $0<X\le1$ 上，$P_i(X)\le P_i(1)\le1$，第一个不等式在 $X<1$ 时严格。按 $q_i$ 积分后，常数项之和即为 $E$，因为上述分配只用取等点且两个矩为零。

若端点只用四分之一转，正向角差为 $j\pi/2$，$j=0,1,2,3$。令 $z_i=K_i/s_i$，四个余弦 $x_{ij}$ 依次为 $(\Re z_i,-\Im z_i,-\Re z_i,\Im z_i)$。交换方向给出相反相位，两个矩和近侧指标保持相同。用每行四个非负概率 $v_{ij}$（总和为一）对这些余弦取期望，就得到一个有限线性规划。约束仍为 $m_1,m_2\ge0$，目标仍为 $p$，每行等权时两矩为零。这里全部 512 个余弦均满足 $0<|x_{ij}|<1$，所以每个可选点都在 $P_i$ 的严格不等式处。逐行取四点的最小正差再按 $q_i$ 求和，即给出四分之一转最小值 $E_{\rm QT}$ 相对 $E$ 的严格正下界。

`ARGUED` 四分之一转最优值可用如下对偶条件复核。记各行正余弦为 $0<B_i<A_i<1$，对任意 $\lambda,\nu\ge0$ 计算四个分数
$L_{ij}=\mathbf{1}_{\{x_{ij}>0\}}-\lambda x_{ij}-\nu r_i(2x_{ij}^2-1)$。
则 $p\ge\sum_i q_i\min_j L_{ij}$。取行 $h$ 的 $+A_h,-A_h$ 并列、行 $\ell$ 的 $+A_\ell,-B_\ell$ 并列，解得

$$
\lambda=\frac{1}{2A_h},\qquad
\nu=\frac{1-\lambda(A_\ell+B_\ell)}{2r_\ell(A_\ell^2-B_\ell^2)} .
$$

用 Arb 核对乘子为正、指定并列点是行最小值，其余各行取唯一最小点。在两条并列行先取负余弦，再解 $m_2=0$ 求第 $\ell$ 行移向正余弦的份额，继而解 $m_1=0$ 求第 $h$ 行的份额。第 $h$ 行的转移不改变 $m_2$。两个份额都在 $(0,1)$ 时，这份分配取到对偶下界。对下表每种因子，按此计算并对结果作区间包围。

| 因子 | 连续 $E$ | 四分之一转 $E_{\rm QT}$ | 增量 |
| --- | ---: | ---: | ---: |
| $1$ | $0.207530329568$ | $0.227002674344$ | $0.019472344776$ |
| $d_i^{-2}$ | $0.206854934076$ | $0.227028383229$ | $0.020173449153$ |

表中为原共同标架下四舍五入到小数点后 12 位的值。两种因子的并列行 $(h,\ell)$ 依次为 $(50,123)$ 和 $(23,118)$。连续最优分配的原始等权读数 $p_w$ 约为 $0.140091484798$ 和 $0.139859976639$，是该分配下的概率。从零钟相位的耦合 $C_0$ 得到的固定旋转 $\bar C_0/|C_0|$ 可被连续角差吸收，故 $E$ 相同。若旋转耦合而保持四个端点角差不动，就改变了四个余弦，以上两种因子的四分之一转最小值分别变为约 $0.226874733622$ 和 $0.226966881272$。

这些下界只针对所给半径的第 $1,2$ 模和可选的条件权重。低于相应下界必有一项严格为负。反射正性仍需其余检验，指定制备和带误差的读数须核对各自的矩和误差界。门字 $1\to330$ 及其重复给出了四分之一转的代数支持。原始 64 地址上的零点索引取样、逐背景的配对权重、等权端点交换和与高斯环矩相联系的读出还待实现。 [四分之一转的原生门字](appendix-a-hopf-fiber-clocks.md#ou-fiber-phase-native-word-readouts)

## 五个一次作用概率确定三对射线的容差曲线 {#ou-five-threshold-joint-orthogonality}

`MODEL` 在 4,096 个深度二原生双侧门字地址上固定任意联合分布。抽取门字 $F$，独立抽取一条 Haar 起始射线 $x$，连续两次使用同一门字。取单位代表，记 $S(t)$ 为 $|\langle x,Fx\rangle|\le t$ 的概率，记 $T(t)$ 为 $x,Fx,F^2x$ 的三对射线都通过该测试的概率。令 $a=1/2$、$b=\sqrt3/2$。例如，左右实部的绝对值分别为 $0$ 和 $1$ 的门字把每条射线送到正交射线，第二次作用后返回原射线。这类门字总能通过第一对测试，却在每个 $t<1$ 处都无法通过联合测试。[六类条件概率](https://github.com/the-omega-institute/trureturing-experiments/blob/6c716be6165625ae4f007795f82b346eb5596fc4/experiments/ch39-omega-research/replay/native-axis-order/haar-ray-angular-tolerance.md)

`ARGUED` 在 $0\le t<1$ 时，六个无序类别 $(0,0),(0,a),(0,1),(a,a),(a,1),(1,1)$ 的第一对通过概率依次为 $t,\min(t/b,1),1,(\min(t,a)+t)/(1+a),\mathbf1_{t\ge a},0$。混合曲线 $S$ 在 $[0,a)$、$[a,b]$ 和 $[b,1)$ 上分段仿射。零点的值、$a$ 处的跳量、两处斜率变化和剩余的斜率，为归一化类别权重给出五个独立线性坐标。在 $0,1/4,a,3/4,15/16$ 处读取含等号的通过概率，插值和外推恰能恢复这五个量。将所得权重代入三对联合概率表，就得到整条 $T$。在阈值一以下，$T$ 确定 $(0,a),(a,a),(a,1)$ 三类的权重。另两类对应的干扰列 $1,t$ 在任意两个不同的有效阈值上线性独立。扣除这两列，若仍要分辨三个独立坐标，至少需要五个固定阈值。沿缺失方向从严格正的概率向量向两侧作小扰动，即得到读数相同的实际分布。[反演公式与下界](https://github.com/the-omega-institute/trureturing-experiments/blob/3c27b4a802d11284bc7f3df2d9f261667edf7f48/experiments/ch39-omega-research/replay/native-axis-order/one-step-tolerance-inversion.md)

`ARGUED` 现在容许每个 $S$ 的总体读数带有绝对值至多为 $\varepsilon$ 的未知误差。观察读数前在 $[0,1]$ 内固定五个普通阈值，阈值位置精确，比较包含等号。允许用任意分布函数估计 $T$，以到真实 $T$ 的一致距离为损失，对所有类别分布和允许的读数误差取最坏情形。记 $h=2\varepsilon$、$k=b/(1-b)$，则最坏一致误差在这类设计和估计量上的下确界为

$$
\frac12\min\{(6+2k)h,\ b+(6-5b)h,\ 1\}.
$$

当 $0<h<1/(7+2k)$ 时，取 $0,a-d,a,b,1-d$ 并令 $d\downarrow0$ 可以逼近下确界，每个固定有限组阈值都留下严格差距。小噪声增益是极小极大误差与 $\varepsilon$ 的比值在 $\varepsilon\downarrow0$ 时的极限。其下确界为 $12+4\sqrt3$，约为 $18.93$。前述有理五点设计的精确小噪声增益为 $(180+140\sqrt3)/11$，约为 $38.41$。当 $1/(7+2k)\le h\le1/(6+k)$ 时，只读 $S(0),S(a),S(b)$ 三处就达到最优界。更大噪声下，一个固定分布函数就能达到误差 $1/2$。若进一步要求输出自身来自一个原生门字混合分布，则在 $\varepsilon\ge1/2$ 时，精确误差为 $8/15$。[小误差推导](https://github.com/the-omega-institute/trureturing-experiments/blob/00e583c91b6e594e2ed74e1cc46f0e8f2023c4a5/experiments/ch39-omega-research/replay/native-axis-order/tolerance-error-amplification.md) · [全噪声推导](https://github.com/the-omega-institute/trureturing-experiments/blob/bd6e79319d2df537f6c7e5648bda8dbc9f35f29d/experiments/ch39-omega-research/replay/native-axis-order/tolerance-finite-noise-risk.md)

`ARGUED` 两条曲线的一致距离由各仿射段的端点或单侧极限处的最大绝对差给出。对见证分布作插值，可得中间噪声水平的下界。给定可由模型产生的带误差读数，相容目标曲线的上下包络的中点仍为分布函数，其最坏一致误差至多为相容曲线族在一致距离下的直径的一半。

`CERT` 符号程序核对了两个分段交界处的极端分布对、由 $0,a,b$ 三处读数行给出的 $a-,a,b,1-$ 四处目标行的残差界，以及大噪声下的原生混合中心。[精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/bd6e79319d2df537f6c7e5648bda8dbc9f35f29d/experiments/ch39-omega-research/replay/native-axis-order/tolerance-finite-noise-risk.py)

`MODEL` 在每个非空的高度截断 $H$，对每个满足 $0<\gamma\le H$ 的 ζ 非平凡零点按解析重数计数，每次出现赋予相同权重。对六个素数相位 $\gamma\log p+\phi_p$ 按附录 D 的规则编码，其中 $\phi_p$ 为固定偏移。起始射线独立按 Haar 测度抽取。[附录 D 的六素数符号门字编码](appendix-d-finite-gate-depth-and-return.md#ou-even-depth-four-phase-orthogonality-detail)

`ARGUED` 无噪声反演适用于每个截断所得的类别分布。由冻结的素数对数有理线性独立定理，六个素数对数的每个非零整系数组合都给出非零傅里叶频率。Hlawka 关于固定 $\alpha\ne0$ 时 $\{\alpha\gamma\}$ 的无条件等分布定理表明当 $H\to\infty$ 时，每个非常数傅里叶项的平均趋于零。由 Weyl 判据，六相位联合 Haar 等分布。门字单元的边界为 Haar 零测集，故经验类别分布收敛到 Haar 相位下的类别分布。两条曲线各自是取值于 $[0,1]$ 的条件概率曲线的混合，因此它们各自到极限的一致距离至多为两种类别分布的总变差距离。[冻结的素数对数线性独立定理](lean:D5/S3/Weil/PrimeAddress/PrimeLogIndependence.prime_log_rational_independence) · [Ford 与 Zaharescu，*On the Distribution of Imaginary Parts of Zeros of the Riemann Zeta Function*（2004），§1](https://arxiv.org/abs/math/0405459v2)

这些零点由第三章的冻结 RH 定理定位于临界线 [@thm-ou-ch03-imported-rh]。

## 只测两端会错过哪一段素数相位？ {#ou-four-multiple-endpoint-only}

`MODEL` 固定一个素数 $p$，从黎曼 $\zeta$ 函数的非平凡零点高度 $0<\gamma\le T$ 中按重数均匀取样，读出相位 $x=\{\gamma\log p/(2\pi)\}$。当 $|mx-j|>t$ 对 $m=1,2,3,4$ 和所有整数 $j$ 都成立时，相位才通过。仪器把同一个起始相位向前平移预设的 $d$ 圈。比较两端都通过与闭线段上每一点都通过。若 $x+d>1$，两种实验都判未通过，分母始终为按重数计的 $N(T)$。[上游 `clearance_volume` 的连续扫描及零位移长度](https://github.com/the-omega-institute/trureturing/blob/7e4de48a511d408669e5e0ffe7256794091e932f/D5/S3/Observer/Conditioning/FourMultiplePhaseClearance.lean#L196-L203)

`ARGUED` 当 $0<t<1/7$ 且 $0\le d\le t/2+\min(t/6,(1-7t)/12)$，两端通过而整段未通过的起点总长度为 $2\max(0,d-t/2)$。把 $j/m$ 化为既约分数 $a/q$ 后，同心禁区中最宽的一条半宽为 $t/q$。四阶 Farey 邻点 $a/q,b/r$ 之间便留下长度 $(1-(q+r)t)/(qr)$ 的开放窗口。六个窗口的最短长度是 $(1-7t)/12$。内部禁区中，只有 $1/4$ 和 $3/4$ 附近的两条宽为 $t/2$，其余宽至少 $2t/3$，所以 $d\le2t/3$ 时跨不过它们。跨过闭禁区 $[u,v]$ 要有 $v-d<x<u$。相邻窗口各长至少 $d-t/2$，所以在所给步长范围内，这两条窄带各贡献 $\max(0,d-t/2)$，对应起点互不相交。于是步长不超过 $t/2$ 时两种判定一致，刚超过便会在正测度的起点上分歧。[原始区间推导](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7377421891) · [有理参数复算](#ou-four-multiple-endpoint-only-exact)

`ARGUED` 固定 $p,t,d$。由冻结定理 [@thm-ou-ch03-imported-rh]，非平凡零点写成 $\rho=1/2+i\gamma$。对每个固定整数 $k>0$，在尖截断的 Landau 公式中取底数 $p^k$，再除以 $p^{k/2}$，得到 $\sum_{0<\gamma\le T}e^{ik\gamma\log p}=O_{p,k}(T)$。负频取共轭。按重数计的 $N(T)\sim T\log T/(2\pi)$ 使每个非零频率的平均趋零。Weyl 判据将这些边界有限的通过集及漏检集的长度转为以所有 $N(T)$ 为分母的极限频率。[附录 C.1 的尖截断公式](appendix-c.md#尖截断的陆道和) · [固定频率推导](https://github.com/the-omega-institute/trureturing/issues/38714#issuecomment-7361978540)

### 指定步长的有理复算 {#ou-four-multiple-endpoint-only-exact}

`CERT` 取 $t=1/40$、$d=1/64$ 圈。六个开放窗口的长度按对称性成对，分别是 $7/32$、$11/160$、$7/48$。每个窗口都长于 $d$，整段通过的长度为 $2(7/32+11/160+7/48)-6/64=371/480$。两条窄带各增加 $1/64-1/80=1/320$ 的端点通过起点，所以两端均通过的长度是 $371/480+1/160=187/240$。三个数都以一整圈为分母，适用于这组容差和步长。

`ARGUED` 用同一组参数和任一固定素数 $p$，由上面的 Landau 与 Weyl 推导，按重数计的正零点上，两端和整段通过比例分别趋于 $187/240$ 和 $371/480$，漏检比例趋于 $1/160$。

## 有限零点高度下的两次对称相位测量 {#ou-native-two-symmetric-finite-phase-tests-detail}

`MODEL` 按解析重数均匀抽取正零点高度 $\gamma\le T$，对 $(p_j)=(2,3,5,7,11,13)$ 取 $\theta_j=\gamma\log p_j$。等概率选无序对 $a,b$，以 $(1+\cos(\theta_a-\theta_b))/2$ 的概率接收第一次比较。再独立地等概率选一个时钟，以 $(1+\cos\theta_j)/2$ 的概率接收第二次比较。给定高度与选中的时钟，两次比较的接收结果用相互独立的伯努利抽样生成。对两次都通过的试验，测量原来的深度一重复门字正交事件。给定高度后，其相关门偏移与两次比较独立生成。`CERT` 在 $T=284$ 以内有 128 个正零点高度。接收概率介于 $0.18682281670224314$ 和 $0.18682281670224315$ 之间。十二个标架的条件正交概率两两不同，最小间距介于 $0.00000545379605506208$ 和 $0.00000545379605506209$ 之间。

`ARGUED` 写 $V=1+\sum_{a<b}\cos(\theta_a-\theta_b)/15$、$M=1+\sum_j\cos\theta_j/6$。给定 $\theta$ 时的接收概率是 $VM/4$。对 $h=\cos(\theta_a-\theta_b+\delta)$，Haar 积分给出 $\int VM=1$、$\int VMh=\cos\delta/30$。展开三个有限多项式，$VMh$ 在 $e_j$ 的傅里叶系数实部在 $j$ 是端点时为 $\cos\delta/20$，其余为 $\cos\delta/180$。令 $P_-$、$P_+$ 分别为符号 $(-1,-1,1)$、$(1,-1,-1)$ 的循环位移一标架在通过两次比较的条件下的正交概率。二者的 Haar 极限相等。令 $c=1/(18\pi^2)$、$w(p)=\log(p)/\sqrt p$，临界线上的含高度端点 Landau 公式给出

$$
 \lim_{T\to\infty}\frac{2\pi N(T)}T(P_--P_+)
 =-\frac{8c}{45}\cos(43\pi/32)\{w(2)+w(11)-w(5)-w(7)\}
 =-0.00011421751831542566\ldots .
$$

`CERT` 在 $T=284$，概率差介于 $-0.00015575329052460$ 和 $-0.00015575329052459$ 之间。`ARGUED / CERT` 对每个实数 $T\ge10^{20}$，该概率差严格为负。上述多项式中每个有理频率的最简分子与分母之积至多为 $13^5$。按上文次序将六个素数从一开始编号，记 $h_{ab,\delta}=\cos(\theta_a-\theta_b+\delta)$，置 $g=2cVM(h_{1,5,-43\pi/32}-h_{3,4,43\pi/32})$。用常数 $10^6$ 的含端点尖锐截断估计，将 $(2\pi/T)\sum_{0<\gamma\le T}g(\gamma)$ 与上式极限值之差的绝对值控制在 $1.4\cdot10^{-8}$ 以内。再将此带因子的和除以 $\langle VM\rangle_T=N(T)^{-1}\sum_{0<\gamma\le T}VM(\gamma)$，即得 $(2\pi N(T)/T)(P_--P_+)$。因 $VM\ge0$ 且前 128 个纵标的总权重已为正，分母严格为正。这里使用原生门的相关偏移和上文的共同高度。[区间枚举、系数与高度界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302786694) [含端点的尖截断估计](appendix-c.md#尖截断的陆道和) · [临界线定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) [按高度标定的原生事件](ch03-s04-s16-individual-gate-word-frequencies.md#ou-native-frame-height-coded-bit)

**同一组读头能跨几个实际高度比较六钟？** `MODEL / ARGUED` 在前 $m=1,2,3$ 个正零点纵标 $t$ 上，各取全部 $64$ 个地址 $\epsilon\in\{\pm1\}^6$。用地址的第 $i$ 个符号选择素数钟 $p_i$ 的走向，角度为 $\epsilon_i2t\log p_i$，其中 $p_i$ 依次取 $2,3,5,7,11,13$。令 $c_{t,i}=\cos(2t\log p_i)$、$s_{t,i}=\sin(2t\log p_i)$，于是单位向量 $F=(c_t,\epsilon\odot s_t)/\sqrt6$ 给出任意两个制备的比较值 $(1+\langle F,F'\rangle)/2$。仪器要用单位四元数读头 $q_j$ 的读数 $(1+\langle q_j,q'_j\rangle)/2$ 重现全部比较。每个读头的正权在不同高度与地址之间保持固定，总和为一。若可调权，$m=1,2,3$ 所需读头的最少数分别是 **2、2、3**。若必须等权，则是 **2、3、3**。

在一个高度对地址取平均留下余弦行，只翻转一个地址位再取差便抽出对应的正弦坐标。三个高度的六个正弦坐标均非零，前三根钟的三行余弦子式约为 $-0.07908329$，故三个实验的 Gram 秩依次为 $7,8,9$。一个四元数容纳四个实坐标。三只等权读头在所有高度都够用，将六钟两两配对，每只读出该对的两个复相位并除以 $\sqrt2$ 即可。在一个高度，两组三钟各把带符号正弦放入三个虚坐标，把该组余弦向量的长度放入实坐标，再除以 $\sqrt3$，两只等权便够。[秩界与读头构造](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7373350130)

在前两个高度，若两只读头能精确复现读数，带权拼接就给出八维特征空间的正交坐标变换。投到第一只读头的四维子空间后，每个制备的平方长度须等于该只读头的权重。展开关于六个独立符号的平方长度，其一次项和混合二次项都须为零。因此正弦坐标之间、正弦与余弦平面之间均无交叉项。对六根钟的子集用区间算术枚举，排除了任一读头独占四根正弦轴的情形。余下每个三根正弦轴的选择都须配上一条余弦轴，两高度等长给出两条可行的轴线。共得 $40$ 个相异的第一读头权重，最接近等权的互补一对约为 $0.4981931411$ 与 $0.5018068589$。这些计数使用指定高度的全部地址。允许六相位在开集上连续独立变化会改变被比较的制备集。[权重分类与区间枚举](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7373418422)

**一个探头保留箭头，另一个只保留直线。** `MODEL / CERT` 六根钟也可以直接制备左右两个 Hurwitz 门。取等时腰球上一次和两次直角转弯的末端 $q_1=(745+144i)/\sqrt{575761}$、$q_2=(756+65i)/\sqrt{575761}$。在实际零点纵标 $t$ 处，按 $p=2,3,5,7,11,13$ 的次序独立抽取六个符号，第 $p$ 位取 $\sigma$ 的概率为 $[1+\sigma\cos(8t\log p+\beta_p)]/2$。前三位组成 $L=(1,\sigma_1,\sigma_2,\sigma_3)/2$，后三位同样组成 $R$。把 $Q=Lq_r\bar R$ 送入探头，一个仪器读 $Qi\bar Q$ 的有向均值，另一个读其所在无向直线的完整分布。能否给高度一组非负归一权重，使每种初相 $\beta$ 下的读数都等于均匀抽取 $64$ 个地址时的读数？对每个可能输出的指示函数或每个向量分量作符号展开，两种仪器分别保留 $24$ 和 $11$ 个非空 Walsh 子集，对应 $216$ 和 $188$ 个须消去的实三角矩。两条路线留下的子集逐项相同。[六种末端仪器可见的频率](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7375972756)

在 $(500,1000]$ 的 $380$ 个正零点上，无向直线分布有一组支撑于 $189$ 个高度的严格正权，使全部 $188$ 个矩精确为零。有向均值则在这个窗内无法校准。一组整数系数将每个高度的 $216$ 维向量严格分到过原点的同一超平面的一侧，故任何高度权重仍让至少一个可见复矩的模大于 $0.0029192$。这个下界度量频率残差。到了 $(1000,2000]$ 的 $868$ 个零点，有向均值可用 $217$ 个高度校准，保留整张有向分布也有一个 $405$ 点方案。这些点数来自经区间计算核实的可行方案，最小支撑仍待确定。[两个窗口的正权和分离证书](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7376192632)

**能否校正单向延迟，又保住原来的直方图？** `MODEL / CERT` 对上述两个路线末端都采用斜极 $n=(1,2,3)/\sqrt{14}$。在下面两个零点窗口中，两条路线的六只素数钟都取零初相 $\beta_p=0$，所以钟相位为 $8\gamma\log p$。给定同一高度 $\gamma$，两路独立抽取原生门，第二路的六钟使用 $\gamma+\tau$。这次读两支有向 Hopf 向量的内积，共有 $168$ 个可能值。仪器只能向前延迟。为使各格概率在 $\tau=0$ 处的右导数全为零，可以按高度减少曝光，再将保留的曝光归一化。在 $380$ 个零点的低窗 $(500,1000]$，只校正导数时，最少舍弃约 $58.72\%$；若同时要求零延迟的每格概率都等于原来等权采样的概率，则任意非负重配都不可行。将 $153$ 个独立导数与 $81$ 个独立的基线概率偏差并列，每个高度给出一个向量。一条整数线性组合在所有 $380$ 个向量上都严格为正，任何归一化正组合都无法回到原点。

在 $868$ 个零点的高窗 $(1000,2000]$，这两项要求可以同时满足。每个高度的保留率在 $[0,1]$ 内时，最优方案完整保留 $422$ 个高度，部分保留 $234$ 个，舍弃其余 $212$ 个，最小弃用比例为 $0.3727815383330036\ldots$。只校正导数时该比例为 $0.289657665225785\ldots$。这项差额量出了在消去一阶漂移的同时保持原直方图所需的曝光成本。部分保留行给出一个方阵，其区间解核实保留率，配套对偶解给出全部可行方案的下界。[两窗原直方图与导数的联合证书](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7376969761) · [仅校正导数的对照](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7376849082)

## 高度带变宽后如何选择尺度？ {#ou-four-exposure-wide-band}

在 $[H,KH]$ 上，$K>1$，要求区分高度差至少为 $Hd$ 的两次制备，其中 $0<d\le K-1$。将高度除以 $H$，以下用 $p=(\lambda/(2H))^2$ 表示归一化后的平方尺度。令 $p_0=K(K-d)$。在 $W$ 的单位圆上，顶端对 $(K-d,K)$ 和整带端点 $(1,K)$ 的半端角差分别为

$$
a(p)=\arctan\frac{d\sqrt p}{p+p_0},\qquad b(p)=\arctan\frac{(K-1)\sqrt p}{p+K}.
$$

若 $a(p_0)+b(p_0)\le\pi/2$，唯一的最佳尺度为 $p_{\rm opt}=p_0$。若该和大于 $\pi/2$，则取方程 $(p+p_0)(p+K)=d(K-1)p$ 的较大根 $p_{\rm opt}>p_0$。后一情形在 $d=K-1$ 时还有一个最佳尺度 $p_0^2/p_{\rm opt}$。最大化后的最小盒距离是 $g(d)=\sin(2a(p_{\rm opt}))/\sqrt2$。取原制备尺度时用 $\lambda=2H\sqrt{p_{\rm opt}}$。 [任意高度带的尺度推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7290391275)

端角对高度的导数绝对值随高度递减，所以任一合格对的半端角差 $\beta$ 都在 $[a,b]$ 内。顶端对和整带端点的平衡项给出上界 $\min\{\sin(2a),\sin(2b)\}/\sqrt2$。它在 $a+b\le\pi/2$ 时取自顶端对，超过 $\pi/2$ 时取自整带端点。$a$ 在 $p_0$ 达到最大，$b$ 在 $K\le p_0$ 达到最大。两角在 $p>p_0$ 时都递减，且在 $p=K^2$ 时都小于 $\pi/4$。若 $a(p_0)+b(p_0)>\pi/2$，则这一上界随 $p$ 先严格增大再严格减小，在 $a+b=\pi/2$ 处达到最大。否则上界从 $p_0$ 起严格递减。对 $p<p_0$，反射到 $q=p_0^2/p$ 保持 $a$，并使 $b$ 不增。事实上设 $s=\sqrt p$，则 $\tan b$ 的分母由 $s+K/s$ 增至 $p_0/s+Ks/p_0$，两者之差为 $(p_0-K)(1/s-s/p_0)$。固定 $a$ 时，上界在 $b\ge a$ 上不增。当 $d<K-1$ 时分母之差为正。若反射后的尺度恰为较大根，原尺度有 $a+b>\pi/2$，从而上界严格较小。当 $d=K-1$ 时，反射使端点的 $W$ 向量交换并对第一坐标取反，故两尺度的盒距离相同。

验证上界可达时，取所定的 $p=p_{\rm opt}\ge p_0$。合格对 $x<y$ 满足 $xy\le p$。若 $\mu$ 是两端角的平均，则 $\pi/2\le\mu\le\pi-\beta$。因此 $\|S\|_\infty\ge\sqrt2\cos\beta\ge1$ 当 $\beta\le\pi/4$，而 $\|S\|_\infty\ge 2\cos\beta\sin\mu\ge\sin(2\beta)$ 当 $\beta>\pi/4$。这两种界以及平衡项都至少为 $\sin(2a)$，因为 $\beta\in[a,b]$ 且所选尺度满足 $a+b\le\pi/2$。

对差向量，设 $s=\sqrt p$、$X=x/s$、$Y=y/s$、$z=Y-X$、$\ell=d/s$。在固定 $z\ge\ell$ 时，可把 $X$ 的检验区间扩展为 $[0,K/s-z]$，其中 $XY\le1$。差向量的两个坐标为

$$
D_k=\frac{2z(X+Y)}{(1+X^2)(1+Y^2)},\qquad
D_j=\frac{2z(1-XY)}{(1+X^2)(1+Y^2)}.
$$

$D_j$ 随 $X$ 递减。写 $D_k=f(X+z)-f(X)$，其中 $f(u)=(u^2-1)/(u^2+1)$，则 $f'$ 在 $1/\sqrt3$ 左侧增、右侧减。跨过此点时，差的导数 $f'(X+z)-f'(X)$ 随 $X$ 递减。因此 $\max(D_k,D_j)$ 的最小值可在区间端点或两坐标的交点取得。右端 $D_k$ 随 $z$ 严格增大，所以它至少为顶端对的第一坐标差。

若 $p=p_0$，所需下界为 $\sin(2a)=4\ell/(4+\ell^2)$，且 $\ell\le2$。区间右端的坐标差至少为顶端对的弦长 $2\sin a$。区间左端在 $z\le1$ 时给出 $\max(D_k,D_j)\ge 4z/(4+z^2)$，在 $z\ge1$ 时至少为 $1$。若两坐标相等，则 $X+Y=1-XY$，由 $(X+Y)^2\ge4XY$ 得 $XY\le3-2\sqrt2$，所以

$$
\max(D_k,D_j)=\frac{\sqrt2\,z}{\sqrt{(1+XY)^2+z^2}}
\ge\frac{\sqrt2\,\ell}{\sqrt{(4-2\sqrt2)^2+\ell^2}}
>\frac{4\ell}{4+\ell^2}.
$$

最后一个严格不等式平方后化为 $\ell^4+128\sqrt2-176>0$。

若 $p=p_{\rm opt}>p_0$，有 $\tan a=1/\tan b>s/K$，故 $dK>p+p_0$，即 $2d>K+p/K\ge2s$。于是 $z\ge\ell>1$，从坐标式得到 $D_k\ge D_j$。在区间左端有 $D_k=2z^2/(1+z^2)>1$。在区间右端，$D_k$ 至少为顶端对的第一坐标差。因 $K-d<s<K$，两端角分居 $\pi/2$ 两侧，其平均不超过 $\pi/2+a$，该坐标差至少为 $2\sin a\cos a$。由此三项均达到所需下界，上界便可取到。

在 $p_0$ 处，$\tan a\tan b=d(K-1)/(2K(K-d+1))$，此积随 $d$ 严格增大。在 $d=K-1$ 时，它等于 $(K-1)^2/(4K)$。因此只有当 $K>K_*=(1+\sqrt2)^2$ 时才出现第二种尺度，转换的差距是 $d_c=2K(K+1)/(3K-1)$。 [锐带宽](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7290280712)

## 闭误差下何时能达到最佳误差？ {#ou-four-exposure-wide-band-minimax}

令 $g(0)=0$。$g(d)$ 连续且严格递增。在 $p_0$ 分支，$a=\arctan(d/(2\sqrt{K(K-d)}))$ 随 $d$ 增大。在较大根分支，固定 $p$ 时 $a$ 随 $d$ 增大，而 $p_0(d)$ 随 $d$ 减小，所以使 $a+b=\pi/2$ 的较大根随 $d$ 增大。该根处 $b$ 减小，$a$ 增大。当两分支都出现时，它们在 $d_c$ 接合，且 $a\le\pi/4$。于是当 $0<2\epsilon<g(K-1)$ 时，有唯一 $d$ 满足 $g(d)=2\epsilon$。

在固定尺度下，清洁报告 $uW(h)^{\mathsf T}$ 对紧高度带上的 $h$ 和单位圆上的相位向量 $u$ 连续。因此在相距至少 $Hd$ 的全部高度对及两组相位中，最小距离可取到。给定任一允许报告，清洁报告落入其误差盒的高度和相位构成闭集，向高度轴投影后所得的兼容高度集仍是紧集。

对任何尺度，都有相距至少 $Hd$ 的点对能共享最近的两份清洁报告的中点。因此所有制备尺度与估计器的最坏误差下确界至少为 $Hd/2$。取任意 $d'>d$ 的最佳尺度，则共享报告的点对相距小于 $Hd'$。取与报告兼容的最小和最大高度的中点可使误差小于 $Hd'/2$，并让 $d'$ 趋向 $d$，所以该下确界正好是 $Hd/2$。

当 $a(p_0)+b(p_0)<\pi/2$ 时，尺度 $p_0$ 达到下确界。此时高度差大于 $Hd$ 给出 $\beta>a$ 及 $z>\ell$。平衡项严格大于 $\sin(2a)$，和向量的界也严格。差向量在扩展区间左右端的界严格，交点处已是严格不等式。于是相距更远的制备无法共享报告。

在宽带 $K>K_*$ 上，若 $d_c\le d<K-1$，下确界无法取到。唯一使 $g(d)$ 取到的尺度满足 $a+b=\pi/2$，其整带端点距离恰为 $2\epsilon$，可以共享最近两份清洁报告的中点。任何其他尺度的最小间距严格小于 $2\epsilon$，若见证对恰好相距 $Hd$，仍可让其一端向带边稍移，在保有共同报告的同时增大距离。因此所有尺度的最坏误差都严格超过 $Hd/2$。当 $\epsilon=0$ 时读数精确识别高度。当 $2\epsilon\ge g(K-1)$ 时，返回带中心可达到半带宽误差。宽带的饱和预算是 $1/(2\sqrt2)$。 [闭误差反演](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7290449412)

反演时令 $\theta=\sqrt{(1-\sqrt{1-8\epsilon^2})/(1+\sqrt{1-8\epsilon^2})}$，即 $\tan a$。若 $d$ 在 $p_0$ 分支，记 $t=\theta/\sqrt{1+\theta^2}$，便有 $d=2Kt/(1+t)$。若 $d$ 在较大根分支，$\tan b=1/\theta$ 给出

$$
s=\frac{(K-1)\theta+\sqrt{(K-1)^2\theta^2-4K}}{2},\qquad
d=\frac{\theta(s^2+K^2)}{s+K\theta},
$$

其中 $s=\sqrt{p_{\rm opt}}$。此尺度最大化规定高度差的分离保证，在闭误差预算下，估计器可用稍大 $d'$ 所对应的尺度来逼近最坏误差下确界。

## 交换两半程后测量中点重抽概率 {#ou-midpoint-ordinate-redraw-echo}

`MODEL` 两臂的终态和累计钟时都相同，能否用一次终端读出检验谱参考在中途是否刷新？取[佩尔族的两条原生闭路](appendix-a-rational-orthogonal-gates.md)，记折线闭路为 $B=(30030,14,33)$、直达闭路为 $D=(910,33)$。每圈都回到起始旋子，归一化钟差为 $d_H>0$。一臂执行 $B^mD^m$，另一臂执行 $D^mB^m$。两臂互换前后的钟差恰为 $t=md_H$ 和 $-t$，各自总钟时完全相等。假定零点纵坐标在半程内保持固定，两臂共享该参考。以独立于纵坐标的概率 $r$ 在中点重新从同一对称律抽样。取理想余弦点击读出，记只做前半程的点击概率为 $p$，完整交换实验的点击概率为 $p_{\rm e}$。中心谱的特征函数 $F$ 为实值，故

$$
p=(1-F(t))/2,\qquad p_{\rm e}=r[1-F(t)^2]/2=2r p(1-p).
$$

只要 $0<p<1$，这两项记录率就能在模型中确定 $r$。同一纵坐标在两半程产生的相位严格抵消，独立重抽则给特征函数的模平方。这个检验要求两臂共享半程参考，并假定仪器没有额外相位漂移。

`CERT` 取 $H=25,\ m=1805$，则 $t=1805\log(1+16/673^2)$。由临界线定理 [@thm-ou-ch03-imported-rh]，采用宽度 $1/2$ 的中心泊松制备时，$|F(t)|<0.0015$。对前 $100000$ 个表列正纵坐标 $g$ 使用半宽 $0.000000003$ 和配对质量下界 $w_g=[0.023096(1/4+(g+0.000000003)^2)]^{-1}$。将区间余弦的加权和取绝对值，再加全部未分配质量 $1-\sum_gw_g$，即得上述界。在每个中点都重抽时，$10$ 个独立记录全部没有点击的概率小于 $0.001$。全程保留同一参考时，理想仪器的点击概率严格为零。

## 三段回波能辨认平稳转移的方向吗？ {#ou-midpoint-stationary-direction-echo}

`MODEL` 中点前后若是一般的平稳转移，只测两个等长半程能辨认转移方向吗？令 $(X,Y)$ 为两半程的带符号零点纵坐标，边缘分布相同。交换实验在任意延迟 $t$ 下都只读出 $\mathbb E\cos(t(X-Y))$，交换 $X,Y$ 后数值相同。在前述宽度 $1/2$ 的中心谱中，取最初三对零点的正纵坐标 $g_i$，按循环顺序编号。在每对原来保持原值的质量中取 $0.06$，平分给两种符号，将这一部分由 $\pm g_i$ 转移至同号的 $\pm g_{i+1}$，其余保持原值。每对的质量均超过 $0.06$，而各对流入流出的质量相等。沿反方向循环给出具有相同边缘分布的另一种转移。它们在全部两段等时交换实验中给出相同的余弦曲线。

仍可保持两臂同终态、同总钟时。取 $H=25$，置 $s=11200d_H,\ t=10600d_H$。用上面的原生闭路顺序实现相对延迟 $(s,-t,t-s)$，在第三段独立重抽一个中心谱纵坐标。再用另一组独立记录执行 $(t,-s,s-t)$。两组的总延迟皆为零，第三段的共同实因子为 $F(s-t)$。对于前向转移，第一组余弦均值减去第二组余弦均值为

$$
0.06F(s-t)\sum_i[\cos(sg_i-tg_{i+1})-\cos(sg_{i+1}-tg_i)] .
$$

反向转移给出相反符号。对角质量对两组余弦均值的贡献相同，因而在相减时完全抵消。

`CERT` 在上述全谱与精度下，$F(600d_H)>0.43$，方括号之和大于 $1.97$，故两个设置的理想点击概率相差超过 $0.025$。前一界可用同一张 $100000$ 对零点表和所有未分配质量计算，后一界只涉及前三对。每个设置各做 $7500$ 个独立记录，按两组点击率之差的符号判方向，由有界独立读数的 Hoeffding 不等式，判错概率至多 $\exp[-7500(0.025)^2]<0.01$。这检验的是所构造的两种转移方向；第三段的独立重抽是一项可单独标定的观测假设。

两组各取 $a,b$ 个独立读数，把点击率相等也计入误判。若两组点击概率之差的绝对值超过 $\Delta$，则两个方向的误判率均至多为 $\exp[-2\Delta^2ab/(a+b)]$。固定总数 $N=a+b$ 时，两组大小相差至多 $1$ 即使此界最小。取 $\Delta=0.025$，在 $N=14736,14737$ 时最优上界分别约为 $0.01000170,0.00999858$。由点击概率 $(1-C)/2$ 与两项谱界可取 $\Delta=0.06\cdot0.43\cdot1.97/2=0.025413$。正向循环在第一组的余弦均值较大，点击概率较小。反向循环的次序相反。用较大的 $\Delta$，在 $N=14261,14262$ 时最优上界分别约为 $0.01000147,0.00999824$。因此，把这一误判上界压到百分之一以下所需的最少读数由 $14737$ 降至 $14262$，后者两组各取 $7131$ 个。

## 重置右相位后要重复多少次曝光？ {#ou-fiber-clock-exposure-resets}

`ARGUED` 在固定尺度 $s=\lambda/2$，四种单门设置经符号校正，读取 $uW(h)^{\mathsf T}$ 的四项。这里 $W(h)=((h^2-s^2)/(h^2+s^2),2hs/(h^2+s^2))$，$u$ 是单位相位向量。把两行的设置分别记为 $A,B$ 和 $C,D$。至多有 $r$ 个重新制备边界，每个区段内相位固定，跨边界可重新选择相位。对实际零点应用同一经典 RH 定理。 [临界线读数与原生曝光](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)

若候选含相异互反高度 $xy=s^2$，则两高度的第一列反号，第二列同号，列幅值分别为 $k,j>0$。同一区段内，若某行读齐两列，而两个互反候选的报告完全一致，该行的相位分量必同时为零。区段至多读三种设置时，将相位取在缺项所在行的轴上。该行最多读一列，可用相位符号使报告一致。因而边界已记录时，至少要有一个区段读齐四项。周期顺序 $A,C,B,D$ 取 $3r+4$ 次即可，任意更短序列都可分为每段至多三次。

边界未记录时，两个候选可采用不同边界。先按候选共有边界分区，再按单边边界细分。同一区间内，每次重合的报告约束一行幅值，单位长度约束另一行，而单边边界处有一方延续原相位，故两行的相位幅值在区间内恒定。若区间内两行各有一个小段读齐两列，就迫使两个幅值都为零。周期顺序取 $4r+4$ 次时总会出现这样的区间。任何更短序列中必有一行至多换列 $2r$ 次，可为每次换列分配一个单边断点，每个候选至多 $r$ 个，从而构造重合报告。非互反对只要一个共同小段有三种不同设置即可区分。 [最少固定曝光次数的证明](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291512464)

对已知的互反高度对，允许根据报告选择设置时，两种边界条件下的最少最坏次数都是 $2r+3$。按各列幅值归一化报告后，有非零读数便在同一行换列，读数为零则换行。若两个候选仍可共享报告，每次有非零读数后的换列都需要至少一方重置。每两个无需重置的换行之间都需要一次双方同时重置。少一次曝光时，可令每段至多两次并将首个报告置零，让双方都与同一份报告兼容。在逐项闭误差预算 $\epsilon/\min(k,j)<1/\sqrt{(4r+7)^2+9}$ 时，带阈值的同一策略仍能用 $2r+3$ 次确定辨别。 [自适应下界与闭误差](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291692674)

边界已记录时，最短固定周期序列的最小清洁报告盒距离为 $\sqrt2\,kj$。边界隐藏时，令 $m=\min(k,j)$、$M=\max(k,j)$，则对 $r\ge1$，最短固定周期序列的最小盒距离满足

$$
\frac{m}{\sqrt{(2r+1)^2+2}+2r+1}
\le D_r\le
\min\left\{\sqrt2\,kj,\ 2M\sin\frac{\pi}{4(2r-1)}\right\}.
$$

下界来自同一区间内对两行幅值平方变化的控制。上界来自让两候选交替重置，并在 $2r-1$ 个小段把相位幅值从一轴逐步旋到另一轴。逐项闭误差预算小于 $D_r/2$ 时可确定辨别。 [两侧距离界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291587205)

对连续带 $[H,KH]$，可取 $s\ge KH$ 使 $W_j=2hs/(h^2+s^2)$ 随高度严格递增。始终交替读第二列的两行。已记录边界时，$r+2$ 次便有一个未重置的间隙。隐藏边界时，$2r+2$ 次便有一个两候选都未重置的间隙。两种次数都是最少的。对共同间隙的两次读数，最小盒距离等于半径 $W_j$ 之差的 $1/\sqrt2$。优化尺度后，逐项闭误差上界 $\epsilon$ 对应的最小最坏高度误差为

$$
\min\left\{\frac{2\sqrt2\,HK\epsilon}{1+2\sqrt2\,\epsilon},\ \frac{H(K-1)}2\right\}.
$$

[带外尺度、最少次数及最坏误差](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291640183)

## 边地址的有限转向误差与相干累积

<a id="mirror-arc-octant-finite-turn-leakage"></a>

**用 64 种固定转向覆盖任意深度的边地址，调暗误差能有多小？** `MODEL / ARGUED` 沿用[单根边的地址与正交端口](appendix-g-octant-gate-area.md#mirror-arc-octant-dark-port-address-bits)，让控制器按地址从 $K$ 种有效平面旋转中挑选一种。把误差定义成送到暗端口的强度除以该地址的入射强度。容许任意实旋转时，所有地址上的最坏误差的最小值恰为 $\sin^2(\pi/(2K))$。

输入的双角射影方向在周长为 $\pi$ 的射影圆上稠密。理由是边中项枚举每条非负有理斜率，取反正切再加倍保持稠密性。对一张转向表，将亮端口的直线拉回得到至多 $K$ 个中心。最远方向到最近中心的射影角距离是最大空隙的一半。最大空隙至少 $\pi/K$，而等距中心达到该值。暗端口强度为此距离的正弦平方，稠密地址上的上确界等于整个圆上的最大值。

限定每一旋转都有有理矩阵条目时，有理单位圆参数的稠密性给出同一下确界。对 $K=64$，理想下界约为 $0.0006022718974$。一张可直接校验的有理表取 $j=0,\ldots,63$，先将 $65536\tan(j\pi/128)$ 四舍五入再除以 $65536$ 得 $t_j$，取中心 $c_j=((1-t_j^2)/(1+t_j^2),2t_j/(1+t_j^2))$。按角度排列，补上 $c_{64}=-c_0$。最大误差等于 $\max_j(1-c_j\cdot c_{j+1})/2=731701634400256/1213766581646805385<0.000603$。这给出跨任意多帧的统一强度误差上界。谱延拓到复零点后，那里复系数的误差仍需另行估计。

<a id="mirror-arc-octant-coherent-read-frame-errors"></a>

**同一个局部转向误差跨 64 帧后会留下多少强度？** `MODEL / ARGUED` 把每一帧的理想转向吸收到参考坐标中。从亮端口出发，设第 $j$ 个独立编排的增量转向留下有符号的角误差 $\delta_j$，单步漏入暗端口的强度为 $e_j=\sin^2\delta_j$。[64 种转向的单步界](#mirror-arc-octant-finite-turn-leakage)只给出 $e_j$ 的尺度。比较两个具体协议，一种保留全部振幅到末端才读，另一种每帧都在同一对参考轴读出正交端口，丢弃标签，以两路强度继续传递。终端暗强度分别为
$$
P_{\rm coh}=\sin^2\left(\sum_{j=1}^n\delta_j\right),\qquad
P_{\rm read}=\frac{1-\prod_{j=1}^n(1-2e_j)}2.
$$
第一式由平面旋转角相加。第二种协议每帧把亮暗强度差乘以 $\cos2\delta_j=1-2e_j$，两路之和为一。取半角参数 $t=1/82$，令 $\cos\delta=(1-t^2)/(1+t^2)$、$\sin\delta=2t/(1+t^2)$。用分数计算，每步 $e\simeq0.0005947071$。64 个同向误差给出 $P_{\rm coh}\simeq0.99990203$、$P_{\rm read}\simeq0.03666966$。若符号逐帧交替，前者精确为零，后者仍为 $0.03666966\ldots$。两种布局共享每步强度预算。

对[携带边地址的控制器](appendix-g-octant-gate-area.md#mirror-arc-octant-adaptive-rational-dark-port)，还有第三种编排方法。把每个全局地址需要的纠正转向存成近似单位旋子 $\widehat u_j$，相邻帧实际执行 $\widehat u_{j+1}\widehat u_j^{-1}$。各帧保持相干，从根处执行 $\widehat u_0$ 后，总乘积就是 $\widehat u_n$。因此终端强度误差只取决于最后一个地址的绝对标定误差。这一等式给出多帧保持单步界的可检验条件。

## 分辨标架交换的相干探针

<a id="mirror-arc-octant-coherent-reference-detects-every-exchange"></a>

**若观察者能相干保留输入标签，一次通过未知门就能确定是否交换过两个半拍吗？** `MODEL / ARGUED` 取一个原门和[九个改变端点的倒序门](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-ten-replacements-read-backwards)。给四维实旋量载荷附加实参考寄存器，在它上面保持恒等作用。对一次纯态输入，若要把原门与九个改变门都完美区分，参考维数至少是四，且四维可达到此界。

在给定原门下，九个相对算子 $K_{ij}:q\mapsto L_iq\bar R_j$ 的左右因子各是三条带符号的正交纯虚单位轴。它们是实对称无迹矩阵，且 $\mathrm{tr}(K_{ij}^tK_{kl})=4\delta_{ik}\delta_{jl}$，由双侧乘法迹公式 $\mathrm{tr}(q\mapsto aq\bar b)=4\mathrm{Re}(a)\mathrm{Re}(b)$ 可直接验证。因此它们构成四阶实对称无迹矩阵的九维基。设输入的载荷约化态为 $\rho$。若原门输出和每个改变门的纯态输出都正交，则 $\mathrm{tr}(\rho K_{ij})=0$ 对全部九对成立。因 $\rho$ 实对称且迹为一，只可能有 $\rho=I/4$。约化态秩为四，纯态参考空间维数须至少为四。

反过来取单位输入 $\frac12\sum_{\ell=0}^3 e_\ell\otimes e_\ell$。任意两个门的输出内积为 $\mathrm{tr}(H^tH')/4$。固定左右三元符号乘积，各侧的四个 Hurwitz 旋量构成实正交基，故这一块的十六个门输出都是相互正交的单位向量。对它们作一次正交测量即可读出整个门标签，包括原门与九个改变门的区分。这项可辨性使用附加的相干标签；那条与原门算子完全相同的重复门表示仍给出同一个输出。

<a id="mirror-arc-octant-minimax-reversal-probe"></a>

**能否用同一枚输入探针，辨认所有会改变端点的双步倒序？** `MODEL / ARGUED` 用[双步倒序表](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-ten-replacements-read-backwards)。输入与输出按单位射线比较，重叠为归一化内积的平方。对一个固定原门，左端的三个变化标签给出三个纯虚单位 $L=\bar u_a u_{a'}$。三个 $u_{a'}$ 两两正交，因此三个 $L$ 正好组成带符号坐标轴。右端的三个 $R=\bar u_b u_{b'}$ 同样如此。对单位探针 $q$，原门和改变后的门输出内积为 $\langle\bar q Lq,R\rangle$。故九个变化的平方重叠正是同一三维旋转矩阵 $M$ 的九个元素平方，差别仅在轴的符号和排列。

最坏重叠对所有探针的最小值是 $4/9$。令 $v=i+j+2k$ 并取其单位方向。其旋转是在 $(1,1,2)$ 轴上的半周转动，矩阵是
$$
\frac13\begin{pmatrix}-2&1&2\\1&-2&2\\2&2&1\end{pmatrix}.
$$
该探针对每个门同时给出六个 $4/9$ 和三个 $1/9$。原始整数载荷 $(0,1,1,2)$ 坐标和为偶数，所有原生门均可执行；各中间态保持偶数平方范数六，故也可继续执行第二门。读射线时才归一。

为看清下界，设三维正交矩阵各元素绝对值都小于 $2/3$。行归一便使每个元素绝对值大于 $1/3$。二阶余子式的绝对值也大于 $1/3$，因为它等于余下的矩阵元素绝对值。若某个余子式的两个乘积同号，它们都落在绝对值区间 $(1/9,4/9)$，差的绝对值小于 $1/3$。故取固定两行后，任意两列中上下元素的符号比必须相反。三列的三个符号无法两两相反。此余子式论证给出 $\max|M_{ij}|\ge2/3$，与上面的整数例合起来即得最优值。[三阶矩阵的余子式证明，Meyer，经 Teixeira 登载](https://mathoverflow.net/a/508799)

<a id="mirror-arc-octant-reversal-two-probe-planes"></a>

**同一对路径在一个观察切片上完全相等，在另一个切片上能否给出相反的振幅？** `MODEL / ARGUED` 对[交换半拍后改变门](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-ten-replacements-read-backwards)的任一对 $H,H'$，两组左标签相差两位，右标签也相差两位。记 $L=\bar u_a u_{a'}$、$R=\bar u_b u_{b'}$，则相对作用为 $K=H^{-1}H':q\mapsto Lq\bar R$。由于内积 $(1+a\cdot a')/4=0$，$L$ 是纯虚 Hurwitz 单位，$R$ 亦然。于是 $K^2=I$。算子迹为零，可由 $\mathrm{tr}(q\mapsto Lq\bar R)=4\mathrm{Re}(L)\mathrm{Re}(R)$ 得到，也可分别改变左右正交基将两个单位都校准为 $i$，此时相对作用固定 $1,i$ 而反转 $j,k$。故四维输入空间分解为正交的两个二维平面 $E_+,E_-$。

对单位输入 $q$，用等强、锁相的两条路径合束，亮、暗端口强度为
$$
\frac{\|Hq\pm H'q\|^2}{4}=\|\operatorname{proj}_{E_\pm}q\|^2 .
$$
在 $E_+$ 上两路带符号振幅相同，在 $E_-$ 上两路互为负值。只看射线时，两个平面上的路径终点均相同。若在单位三球均匀抽取输入，亮强度在 $[0,1]$ 上均匀。取四维标准高斯向量再归一即可验证：两个平面投影长度平方在归一前为独立的 $\chi^2_2$，第一项占总和的比例服从 $\mathrm{Beta}(1,1)$。这是同一对原生算子和同一外部总时长下由输入切片引起的可测差别。

<a id="mirror-arc-octant-two-probe-isotropic-reversal"></a>

**允许观察者交替选择两个输入切片时，最坏的路径区分能力究竟提高多少？** `MODEL / ARGUED` 给[同一个探针的九个倒序读数](#mirror-arc-octant-minimax-reversal-probe)增加一个经典选择寄存器。每次记录所选探针下原门与倒序门的平方射线重叠，然后对这些强度取平均。每个探针产生的九个数是三维正交矩阵逐项平方，故每行和每列之和都是一。平均矩阵也有此性质，至少一个元素达到 $1/3$。

这一界可以用两个方向取到。以 $1/4$ 的概率用实标量方向 $1$，以 $3/4$ 的概率用 $(i+j+k)/\sqrt3$。在固定坐标轴序下，前一个旋转矩阵是 $I$，后一个是 $2\mathbf1\mathbf1^t/3-I$，其中 $\mathbf1=(1,1,1)^t$。其对角元素平方为 $1/9$，非对角为 $4/9$。混合后得到
$$
\tfrac14+\tfrac34\cdot\tfrac19=\tfrac13,\qquad
\tfrac34\cdot\tfrac49=\tfrac13 .
$$
原门引起的行列置换同时作用于两个读数矩阵，所以每个原门的全部九个改变次序的结果都精确给出 $1/3$。原始整数载荷取 $2$ 或 $2(i+j+k)$ 即可执行所有门。还可固定四次曝光，第一种测一次、第二种测三次。单探针的最优最坏值为 $4/9$，故两种设置是达到 $1/3$ 所需的最少种数。上述规定平均的是逐次读得的强度。

<a id="mirror-arc-octant-complex-two-state-reference"></a>

**若观察者还能保存独立的复相位，识别次序交换所需参考维数会改变吗？** `MODEL / ARGUED` 将[原门与九个改变门的一次读出](#mirror-arc-octant-coherent-reference-detects-every-exchange)复化。门矩阵保持实数，允许输入是载荷与参考的联合复纯态，目标只判定“原门”或“任一改变门”。此时所需最小参考复维数是二。

设约化态为 Hermitian 矩阵 $\rho$。九个相对算子 $K_{ij}$ 都实对称，因此 $\mathrm{tr}(\rho K_{ij})$ 只取决于逐项实部 $\mathrm{Re}\,\rho$。它们张成实对称无迹空间，原输出正交于九个改变输出的充要条件为 $\mathrm{Re}\,\rho=I/4$。于是 $I/2=\rho+\bar\rho$，秩次可加性给出 $4\le2\,\mathrm{rank}\,\rho$，单态参考不够。取 $\psi_0=(e_0+\mathrm{i}e_1)/\sqrt2$ 与 $\psi_1=(e_2+\mathrm{i}e_3)/\sqrt2$，其中 $\mathrm{i}$ 是复数标量。以二态参考纯化它们的等权混合，约化态恰有秩二和逐项实部 $I/4$。对原门预期输出的射线投影就能完美作二元判定。

这项节省依赖问题只需一个是非答案。要唯一报出同一符号乘积块的十六个标签，输出空间至少有十六个可正交方向，故四维复载荷仍至少需四维复参考。此前的四态输入也适用于该任务。

## 中点历史、干涉与信息

<a id="mirror-arc-octant-midpoint-ten-equal-histories"></a>

**同一目标的十条双步历史，能在半拍处一次读出而让它们仍抵达同一末态吗？** `MODEL / ARGUED` 固定[原生目标门及其十种双步表示](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-each-gate-ten-two-step-words)，先只允许这十种历史。取符号 $a$ 的旋量 $u_a=(1+a_1i+a_2j+a_3k)/2$。在单侧，输出为 $u_a$ 的三个有序分解，其第一因子的符号各自只翻转 $a$ 的一位；输出为 $-u_a$ 的唯一第一因子是 $u_{-a}$。前三项和反足 $-a$ 组成同一符号乘积的正四面体。可由 $u_yu_x$ 的四倍坐标 $(1-y\cdot x,\ x+y+y\times x)$ 遍历八种 $x,y$ 核验。两侧同时取正号给九种第一门，同时取负号给第十种。它们都是不同门，所在左右符号乘积块相同。

向载荷和参考输入 $\Omega=\frac12\sum_{\ell=0}^3e_\ell\otimes e_\ell$，在第一门刚通过时观测。两中间态内积等于两侧对应因子内积的乘积；不同四面体顶点的旋量相互正交。因此十个中间态两两正交，可以相干地把各自标签复制到一枚初始空白的十态记忆，且保留原中间态。随后执行各自第二门，载荷和原参考都抵达同一个 $(H_{a,b}\otimes I)\Omega$，额外记忆却能准确报告所走历史。末端等价由此与保留中点记录相容。

若再加入单步排程，并规定它在中点前空闲、其后才施目标门，则中点还有状态 $\Omega$。它与上述每个中间态的振幅内积都是 $1/4$，因为双侧门迹为四倍的两因子实部之积。对这套输入，十条双步历史的无扰标签复制无法同时把空闲态也复制到第十一个正交标签。

<a id="mirror-arc-octant-midpoint-idle-overlap-bound"></a>

**换用任意相干参考，能把延迟单步与十种双步在中点的重叠同时降到多少？** `MODEL / ARGUED` 固定[十条等末态历史](#mirror-arc-octant-midpoint-ten-equal-histories)和在中点前空闲的单步排程。将任意联合纯输入的载荷约化态记为 $\rho$，并将对 $H_{x,y}$ 的中点空闲振幅重叠写为 $c_{xy}=\mathrm{tr}(\rho H_{x,y})$。已知目标时，十个候选的最坏平方重叠的最优值恰为 $1/25$。

记 $x_0=-a,\ y_0=-b$ 为负积分解的反足。其余三种左、右第一标签分别求和为 $-x_0,-y_0$。定义 $K(x,y)q=xq\bar y$，这里把三维符号当作纯虚四元数。展开门矩阵后，两个线性项实反对称，故即使 $\rho$ 是复 Hermitian 态，
$$
4\mathrm{Re}\,c_{xy}=1+\mathrm{tr}(\rho K(x,y)).
$$
在九个正积组合上求和，由双线性恰得 $\sum_{i,j=1}^3\mathrm{Re}\,c_{x_i y_j}-\mathrm{Re}\,c_{x_0 y_0}=2$。因此十个振幅模中至少一个达到 $1/5$。

取目标相关的实态 $\rho=(I-K(x_0,y_0)/5)/4$。$K(x_0,y_0)$ 是实对称矩阵，迹为零且平方为 $9I$，故 $\rho$ 的特征值为 $2/5,1/10$，各两重，可用四维参考纯化。由 $\mathrm{tr}(K(x_0,y_0)K(x,y))/4=(x_0\cdot x)(y_0\cdot y)$，九个正积候选的振幅恰为 $+1/5$，重复门候选的振幅为 $-1/5$。于是所有平方重叠都达到同一界。这个数给出优化后的几何重叠；具体判决的误判概率还取决于读出和先验。

<a id="mirror-arc-octant-ten-path-rh-memory-readout"></a>

**若十条等端点路径共享一个终点强度读数，能从中恢复中点究竟记录了多少路径信息吗？** `MODEL / ARGUED` 对[十条等输运历史](#mirror-arc-octant-midpoint-ten-equal-histories)等幅相干合束。给第 $j$ 条路径一个已知的不同素数时钟 $p_j^{i\gamma}$ 和固定单位记忆标签 $m_j$。在经典黎曼零点的正纵坐标 $\gamma$ 记录单个实数
$$
V(\gamma)=\frac1{100}\left\|\sum_{j=1}^{10}p_j^{i\gamma}m_j\right\|^2 .
$$
复内积取第二项线性，记 $G_{jk}=\langle m_j,m_k\rangle$。对 $j\ne k$ 有
$$
\frac1Y\sum_{0<\gamma\le Y}\left[100 V(\gamma)(p_j/p_k)^{i\gamma}-G_{jk}\right]\longrightarrow0 .
$$
因此将 $100V(\gamma)$ 与已知参考作相关、按零点数取平均，可读出全部 $45$ 对非对角复条目，对角为一。格拉姆矩阵决定在标签张成空间内能实施的路径判别统计。

展开强度时，$G_{jk}$ 的频率为 $p_k/p_j$。这些有序比由素因子分解唯一确定。乘以参考后只有所选条目给出常数。其他每个基数都是正有理数，所有素数的指数和为零，故它与其倒数都不可能是非平凡素数幂。[书中冻结的经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)与固定频率兰道公式给出非常数项各为 $o(Y)$，且只有有限多项。按重数计入零点，$N(Y)\sim Y\log Y/(2\pi)$ 即给出相关反演。

不保留参考时，平均强度趋于 $1/10$。中心化强度的二阶矩趋于 $\sum_{j\ne k}|G_{jk}|^2/10^4$，因为两个非平凡比的乘积为一当且仅当彼此倒数。完全正交记忆与全同记忆的平均强度相同，而二阶矩分别是零和 $9/1000$。

<a id="mirror-arc-octant-fresh-record-bright-floor"></a>

**观察者把一次或多次正交切割的全部结果保留下来，能把两个同终点路线的亮口压低到多少？** `MODEL / ARGUED` 两条等幅同相路线有共同的带符号终端酉算子 $E$。每次切割以理想吕德斯投影写入一个新指针；各结果标签正交、没有另加依结果而定的相位，后续预定输运不依赖读到的标签。终点共有 $m$ 个完整的候选记录，可把零分支保留在表中。设 $M_{r,h}$ 是路线 $r$ 对记录 $h$ 的未归一终端算子。逐次用各投影之和为 $I$ 消去切割，得到 $\sum_h M_{r,h}=E$。这对前后不对易的切面也成立。

两路终态写作 $\sum_h M_{r,h}\psi\otimes|h\rangle$。相同完整记录在两路使用同一正交指针态 $|h\rangle$，其他装置态也逐记录匹配。这里 $m$ 数这些完整记录，只在一路出现的标签在另一路取零算子。等幅入射给每路 $1/\sqrt2$，投影到平衡的同相出口再乘 $1/\sqrt2$。

对单位输入 $\psi$ 令 $b_h=(M_{1,h}+M_{2,h})\psi/2$。保留指针而只读同相亮口时，

$$
P_+=\sum_h\|b_h\|^2\ \ge\ \frac1m\left\|\sum_h b_h\right\|^2=\frac1m .
$$

差恰为 $\sum_h\|b_h-E\psi/m\|^2$，故所有 $b_h=E\psi/m$ 时取等。一个二值正交记录给下界 $1/2$。在三个四分层级各记一个子胞标签，至多有 $4^3=64$ 个完整地址，给下界 $1/64$。这里的结论要求写入相位已经标定。复用记忆、按记录反馈、或给支路附加相位，都应先重新核对算子求和式。[同末端的路径实验](#mirror-arc-octant-ten-path-rh-memory-readout)

该界在允许任意有理正交读出框架的模型中最优。取 $m$ 个坐标标签、$w=(1,\ldots,1)/\sqrt m$，以及有理正交反射 $T=2ww^*-I$，初始态为 $w$。第一路直接读坐标，第二路在读坐标前后各作一次 $T$。两路无切割时都是恒等输运。令 $P_h=e_he_h^*$，便有 $P_hw=e_h/\sqrt m$ 和 $TP_hTw=2w/m-e_h/\sqrt m$。所以恰好每个 $b_h=w/m$。对 $m=64$，$w$ 和 $T$ 均为有理；可用三个连续的四值坐标投影读出三位四进地址，所得联合投影正是 $P_h$。这里的取等例使用指定的 $64$ 维读出框架；它给出了观察协议的实现条件。

<a id="mirror-arc-octant-entangled-two-midpoint-payloads"></a>

**一次调用隐藏的两位符号，能否让两枚载荷同过该门后在中点无误读出？** `MODEL / ARGUED` 沿用[原生双侧门的符号乘积](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-parity-hidden-in-one-query)。两枚四维实载荷接受同一个未知门 $H=H_{a,b}$，或者两枚都空闲。把实四阶矩阵 $X$ 的各项排为向量 $\operatorname{vec}(X)$，则 $H\otimes H$ 把它送到 $\operatorname{vec}(HXH^t)$。定义 $K_{s,t}q=sq\bar t$，输入为 $\operatorname{vec}(K_{i,i})/2$。这个态已归一，完全由两枚载荷组成。输出为
$$
\tfrac12\operatorname{vec}\big(K_{u_a i\bar u_a,\;u_b i\bar u_b}\big).
$$
对任一符号三元组 $a$，旋转后的 $i$ 轴在 $j,k$ 上的坐标分别是 $(a_1a_2+a_3)/2$ 与 $(a_1a_3-a_2)/2$，在 $i$ 上的坐标为零。因此符号乘积为 $+1$ 时读作带符号的 $j$ 轴，为 $-1$ 时读作带符号的 $k$ 轴。左右两位由此对应四条射线 $K_{j,j},K_{j,k},K_{k,j},K_{k,k}$；空闲对应第五条 $K_{i,i}$。双侧迹公式给出这五条向量化射线两两正交。一次正交测量就能读出空闲或具体的两个符号，也可将五值结果复制到记忆并保留原中间态。

在一步延迟至后半拍、双步则先走第一门的排程中，以这组相干输入同步重放两份同一历史，便能无误识别“一步或两步”，同时允许后半拍继续抵达各自原定的末态。该实验使用同一个未知第一门的两次并行调用。另一种抽样先固定同一个未知的左右符号乘积块，然后为两枚载荷各自在该块的十六个门中独立等权抽样，允许偶然抽到同一个门。由单次块平均的完全退极化，每枚载荷通道都是 $X\mapsto\mathrm{tr}(X)I_4/4$。两次独立抽样的联合平均输出因此是 $I_{16}/16$，与隐藏的符号块无关。该抽样下这两位仍只能按先验猜测。

<a id="mirror-arc-octant-ten-route-information-and-interference"></a>

**在中点写入路径记忆后，十条等端点历史还能在终点保留多少相干合束强度？** `MODEL / ARGUED` 相干地控制[同一门的十种双步历史](#mirror-arc-octant-midpoint-ten-equal-histories)，等幅、同初相出发。共同的终点载荷可提出，留下路径与归一化记忆标签的联合态 $\Psi=10^{-1/2}\sum_j|j\rangle|m_j\rangle$。令 $s=10^{-1/2}\sum_j|j\rangle$。终点读等幅端口的概率为 $V=\|\sum_jm_j\|^2/100$；若改读记忆来猜等先验的路径，最优正确率 $P$ 满足可取等的界
$$
P\le\frac{(\sqrt V+3\sqrt{1-V})^2}{10}.
$$
例如合束强度为 $9/10$ 时，哪怕采用最优记忆测量，也只能以至多 $9/25$ 的概率猜中具体路径。要完全读出路径，等幅端口只能得到 $1/10$。

将任意记忆测量等距扩张为正交投影 $\Pi_j$，令 $C=\sum_j|j\rangle\langle j|\otimes\Pi_j$ 表示猜中，$B=|s\rangle\langle s|\otimes I$ 表示等幅端口。由 $\Pi_i\Pi_j=\delta_{ij}\Pi_j$ 得 $CBC=C/10$，故 $\|CB\|=1/\sqrt{10}$、$\|C(I-B)\|=3/\sqrt{10}$。将 $C\Psi$ 按 $B,I-B$ 分解并取范数即得上界。

取十维记忆及其等幅单位向量 $s_M$，设 $f_j=(|j\rangle-s_M/\sqrt{10})/\sqrt{9/10}$。用标签 $m_j=\sqrt V\,s_M+\sqrt{1-V}\,f_j$，它们均已归一且 $\sum_j f_j=0$。在标准记忆基读出 $j$ 取得上述正确率，因而 $0\le V\le1$ 的每个值都有显式最优实现。这一规律需要等幅相干控制、指定输出端口及可操控的记忆标签。

## 端口波动、注意力权重与观察者记忆

<a id="mirror-arc-octant-zero-variance-memory-dimension"></a>

**只测终点强度的波动，能对观察者记忆窗的维数作什么判断？** `MODEL / ARGUED` 用[经典零点上的十路径读数](#mirror-arc-octant-ten-path-rh-memory-readout)，令 $S$ 为 $[V(\gamma)-1/10]^2$ 的零点计数平均极限。十个单位记忆标签取等权平均态 $\rho_M=10^{-1}\sum_j|m_j\rangle\langle m_j|$。由上文的有序素数比正交关系，
$$
\mathrm{tr}(\rho_M^2)=\tfrac1{10}+100S,\qquad
\mathrm{rank}(\rho_M)\ge\frac{1}{1/10+100S}.
$$
第二式由迹一正矩阵的非零特征值应用柯西不等式得到。若记忆复维数至多为 $d$，$1\le d\le10$，则 $S\ge(10-d)/(1000d)$。例如三维记忆不可能把这项波动压到 $7/3000$ 以下。波动为零时十个标签相互正交，达到 $9/1000$ 时标签都在同一条射线上。

每个 $d$ 都能取到其下界。取 $\xi=e^{2\pi i/10}$ 和 $m_j=(1,\xi^j,\ldots,\xi^{(d-1)j})/\sqrt d$，$j=0,\ldots,9$，按十个不同素数分别标记。傅里叶正交性给出 $\rho_M=I_d/d$。测量算子 $(d/10)|m_j\rangle\langle m_j|$ 在该空间上和为单位，正确报出每一条路径的概率都是 $d/10$。任何测量的等先验正确率都至多是各测量算子迹之和除以十，即 $d/10$。因此最小波动与有限维数所允许的最大平均猜路率可由同一个标签设计同时达到。

<a id="mirror-arc-octant-weighted-qubit-attention-threshold"></a>

**注意力集中到一条等端点历史上时，二态记忆怎样分配才能让终点波动最小？** `MODEL / ARGUED` 在[十路径素数钟](#mirror-arc-octant-ten-path-rh-memory-readout)中给发射和合束参考都取已知振幅 $\sqrt{w_j}$，其中 $w_j>0$ 且 $\sum_jw_j=1$。这样端口强度为 $\|\sum_j w_jp_j^{i\gamma}m_j\|^2$。写 $r_j=w_j^2,\ t=\sum_jr_j$；零点计数平均为 $t$。令 $S_w$ 为围绕 $t$ 的二阶中心矩，并把单位记忆标签限于复二维。则
$$
\min S_w=\frac{t^2+\max(0,\,2\max_jr_j-t)^2}{2}-\sum_jr_j^2 .
$$
由不同素数有序比的正交性，$S_w=\mathrm{tr}(T^2)-\sum r_j^2$，其中 $T=\sum r_j|m_j\rangle\langle m_j|$。用各纯态的单位布洛赫向量 $n_j$，可得 $\mathrm{tr}(T^2)=(t^2+\|\sum r_j n_j\|^2)/2$。固定边长 $r_j$ 的向量和最短为 $\max(0,2\max r_j-t)$。若最长边超过其余之和，令其余全部反向即可取到；否则平面闭多边形给出零和。每个所选单位向量都对应可实现的记忆纯态。

给重复门那条历史权重 $a\ge1/10$，其余九条各取 $b=(1-a)/9$。当 $1/10\le a<1/4$ 时可以达到 $T=tI/2$，此时零和要求九条较轻路径不能都取同一记忆射线。阈值来自 $a^2\ge9b^2\iff a\ge3b\iff a\ge1/4$。在 $1/4\le a<1$，三角不等式取等要求九个较轻向量全部平行且与重标签反向，包括最长边恰等于其余之和的边界情形。九个标签都处于同一条与重标签正交的记忆射线上，$S_w=72b^4$；在 $a=1/4$ 这给出 $1/288$ 且 $T=tI/2$。阈值由观察者在两端采用的同一权重及二态记忆共同确定。在重标签占优时，实现最小波动的观察者能够把这条路径从其余九条中挑出，却不能再靠该记忆细分那九条。

<a id="mirror-arc-octant-ninety-path-memory-readings"></a>

**一个实强度端口要采多少个固定设置，才能恢复十条路径上固定单位记忆标签的完整格拉姆矩阵？** `MODEL / ARGUED` 在[十路径记忆矩阵](#mirror-arc-octant-ten-path-rh-memory-readout)中仅已知十个对角元均为一，允许记忆维数达到十。该矩阵将标签确定到它们所张成空间的共同等距映射。令 $D=(0,8,11,24,28,33,34,70,72,84)$。其九十个有序差 $d_k-d_j$ 在模 $91$ 下恰好各覆盖一个非零余数；复核时对每一对不同位置给余数桶加一即可。取 $\omega=e^{2\pi i/91}$，在第 $r$ 次按 $\omega^{rd_j}$ 给路径 $j$ 加相位，读合束强度 $V_r$。则
$$
100 V_r=10+\sum_{j\ne k}G_{jk}\omega^{r(d_k-d_j)}.
$$
完整九十一点的强度和已知为 $91/10$，故只需采 $r=1,\ldots,90$，用总和补 $V_0$，再作离散傅里叶反演。完整傅里叶矩阵的非零频率列互相正交，平方列范数为九十一。删去第零行后，其系数格拉姆矩阵为 $91I-\mathbf1\mathbf1^*$，特征值为 $91$ 与 $1$。少测一次后未归一化系数矩阵的二范数条件数因此为 $\sqrt{91}$。

也可将全部参考相位限制为有理实部和虚部。用 $\lambda=(3+4i)/5$ 代替 $\omega$，改采 $r=0,\ldots,89$ 并先减去已知常数十。因为 $2\mathrm{Re}\,\lambda=6/5$ 是非整数有理数，$\lambda$ 不可能是单位根。九十个不同的整数差因此产生九十个不同节点 $\lambda^{d_k-d_j}$，范德蒙德矩阵可逆；前述条件数仅属于循环设计。反过来，零对角 Hermitian 矩阵有九十个实自由度，单位矩阵附近的小扰动保持正定且可由单位记忆标签实现。每个预定强度设置只有一个实线性读数，少于九十个设置必有非零核方向。因此九十是精确最少次数。

<a id="mirror-arc-octant-midpoint-unambiguous-labels"></a>

**中点观察者允许报告“无法判定”时，能保证多大概率无误标出十一路中的实际路径？** `MODEL / ARGUED` 固定[相干标签探针与中点排程](#mirror-arc-octant-midpoint-ten-equal-histories)。候选是一路空闲和十条不同第一门；后十个态相互正交，空闲态与每个的内积都是 $1/4$。允许十一种确定结果和一种弃答，确定结果必须无误。若每条历史都需达到同一下界，最优保证为
$$
p_{\rm guaranteed}=1-\sqrt{10}/4 .
$$
十一态的格拉姆矩阵由对角单位阵和空闲行列的十个非对角重叠组成，特征值为九个 $1$ 以及 $1\pm\sqrt{10}/4$。若第 $i$ 态的确定成功率为 $p_i$，可行的充要条件是 $G-\mathrm{diag}(p_i)\succeq0$。这是因为可将测量写成等距映射，把每个输入送到独有的成功标签和公用弃答空间，余下的格拉姆矩阵必须半正定，反之任一这样的矩阵都可实现为弃答向量的内积。于是最小特征值限制共同保证值，而所有 $p_i$ 取该值即可达到。

若另选十一种历史等先验并只最大化平均正确报告率，对十条第一门作置换平均后，记空闲与单条双步的弃答率分别为 $q_0,q$。余下矩阵半正定等价于 $q_0q\ge10/16=5/8$。要在 $0\le q_0,q\le1$ 内最小化 $q_0+10q$，最优为 $q_0=1,q=5/8$，给出平均无误报告率 $15/44$。第一种目标照顾每条路径，第二种目标会把所有空闲读数交给弃答。两者都固定了探针，并对无误报告作了明确约束。

<a id="mirror-arc-octant-untimed-forest-memory-ranks"></a>

**只留下终点强度的整个直方图，还能识别中点记忆需要几维吗？** `MODEL / ARGUED` 用[十路径素数时钟](#mirror-arc-octant-ten-path-rh-memory-readout)。取对角元均为一的两个实格拉姆矩阵，三条标出的无向边填入权重 $1/3,2/3,2/3$，其余非对角元为零。星形方案的边依次是 $12,13,14$，链形方案的边依次是 $12,23,34$。两者都有另外六个独立单位标签。星形中三个边权组成长度为一的向量，故其四阶块的特征值为 $2,1,1,0$，十阶矩阵秩为九。链形按二分图重排后的非对角块为
$$
C=\begin{pmatrix}1/3&0\\2/3&2/3\end{pmatrix}.
$$
其两个奇异值均为正，平方和为一，故二者都小于一。链的格拉姆特征值为 $1\pm\sigma_1,1\pm\sigma_2$，十阶矩阵正定，秩为十。

在正零点纵坐标上按重数等权采样，当高度增长时，十个不同素数的相位联合趋于均匀环面测度。引入的临界线定理 [@thm-ou-ch03-imported-rh] 给出零点 $1/2+i\gamma$。对每个非零整指数向量用固定频率兰道公式，再除以零点数，即得所有非常数字符的平均趋于零。对树上的均匀顶点相位，选一根后，用根相位和各有向边的相位差代替原坐标，这一变换有整数逆。故三个边相位差独立且都均匀。两种方案的终点强度都有同一极限分布
$$
\frac1{10}+\frac1{50}\left(\tfrac13\cos U_1+\tfrac23\cos U_2+\tfrac23\cos U_3\right),
$$
其中 $U_j$ 独立均匀于圆周。即使全部强度矩都可获得，仅靠这种丢掉时钟标签的极限统计也无法判定秩九或秩十。保留纵坐标时，有向素数比的相关读数能够分别定位三条边。

<a id="mirror-arc-octant-clockless-bargmann-orientation"></a>

**当记忆窗丢掉时钟纵坐标后，多少种实符号切割能读出八分球三角的贝里手性？** `MODEL / ARGUED` 在[十路径单端口](#mirror-arc-octant-ten-path-rh-memory-readout)取一组固定单位记忆标签及其复共轭。给各路径施加任意多组已知的实符号 $\pm1$，每组读一次强度并保持同一时钟下读数的配对。对隐藏顶点相位 $\theta$，共轭标签的整列读数等于原标签在 $-\theta$ 的整列读数。在经典零点诱导的均匀环面极限中，这两套实符号观测的全部联合分布相同。

允许再施有方向的四分之一转，就可在单个隐藏时钟设置精确恢复三角输运。写 $H_{jk}=G_{jk}e^{i(\theta_k-\theta_j)}$，$V_A$ 表示把集合 $A$ 中路径取反后的强度。双差分
$$
\frac{100}{8}(V_\varnothing-V_{\{j\}}-V_{\{k\}}+V_{\{j,k\}})=\mathrm{Re}\,H_{jk}
$$
只留下边 $jk$。先给路径 $k$ 乘 $i$，再做同一差分，读数为 $-\mathrm{Im}\,H_{jk}$。沿三条有向边合成复读数，便有 $H_{12}H_{23}H_{31}=G_{12}G_{23}G_{31}$，隐藏时钟逐项消去。此法需要各次曝光共用同一相位，并分辨外加四分之一转的方向。

取三枚记忆态 $(1,0),(1,1)/\sqrt2,(1,i)/\sqrt2$，其余七枚放在与它们正交的空间并两两正交。前三态的布洛赫方向是北极和两条正交赤道轴，巴格曼乘积为 $(1+i)/4$；共轭态给 $(1-i)/4$。由此读出的辐角分别为 $\pi/4,-\pi/4$。这给出了在每个终点强度均为实数的装置中识别八分球定向的具体参考操作。

<a id="mirror-arc-octant-measured-attention-fixed-point"></a>

**在有限观察者中，怎样给“自指角”一个能用端口和路径记录共同测量的定义？** `MODEL / ARGUED` 对[十路径的相干与记忆权衡](#mirror-arc-octant-ten-route-information-and-interference)另加一条可检验的标定规则。沿可达上界工作，要求当前的等幅端口强度 $V$ 等于该设置下最优猜路正确率 $P$。在 $1/10\le V\le1$ 这段增强相干的分支上，写 $V=\cos^2\theta$，令 $\theta_0=\arccos(1/\sqrt{10})$，则
$$
P=f(V)=\cos^2(\theta_0-\theta),\qquad
\theta_{\rm bal}=\theta_0/2,\qquad V_{\rm bal}=P_{\rm bal}=\frac{1+1/\sqrt{10}}2 .
$$
原因是 $\cos\theta_0=1/\sqrt{10}$，$\sin\theta_0=3/\sqrt{10}$，而 $\cos^2$ 在 $[0,\theta_0]$ 上严格单调。平衡时，两种读数均约为 $0.658114$。

若把本次最优猜路率直接写作下一轮强度，更新 $V_{r+1}=f(V_r)$ 在角坐标中只作反射 $\theta\mapsto\theta_0-\theta$。因此 $f^2(V)=V$；除唯一平衡点外，每个初值都形成二周期，包括 $1$ 与 $1/10$ 的交替。唯一性本身无法给出耗散或吸引的时间律。这里的平衡角取决于十条等幅路径与所选标定。§30.10 的对角目录构造规定了函数、目录和捕获条件，提供另一种可逐项比较的自指检验。把两种角或物理引力量相联系还需给出对应的观测映射。[《量子几何》对角捕获条件](https://github.com/the-omega-institute/trureturing-books/blob/acf106ed000b955adcfb7d1f075a7f7a3ad630e5/books/quantum-geometry/zh/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md?plain=1#L312)

## 无时标记忆的相位、纯度与环矩

<a id="mirror-arc-octant-untimed-paired-sign-cut"></a>

**若记忆窗无法保存零点纵坐标，怎样区分[同直方图的星形和链形记忆](#mirror-arc-octant-untimed-forest-memory-ranks)？** `MODEL / ARGUED` 在同一个素数时钟设置作两次端口读数，第一次按原相位得 $V$，第二次将集合 $A$ 中每条路径的相位乘 $-1$ 得 $V_A$。只需保留这两次读数的配对关系。令 $D(A)$ 为 $(V-V_A)^2$ 在正零点纵坐标上的计数平均极限。正反素数比的字符正交给出
$$
D(A)=\frac8{10^4}\sum_{j\in A,\,k\notin A}|G_{jk}|^2 .
$$
同侧边在相减时消去，每条跨割边留下其振幅实部的 $4/100$ 倍。平方平均时不同无向边的交叉项为零，单边实部平方平均为 $|G_{jk}|^2/2$。因此只翻转路径一时，星形的结果为 $1/1250$，链形为 $1/11250$。用前十个素数按升序编号，给前十万个表列纵坐标各取半径 $3\cdot10^{-9}$、以 $96$ 位实球复算，两个有限平均分别约为 $0.00080009682$ 和 $0.000088888052$。[纵坐标原表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

更一般地，$D(\{j\})+D(\{k\})-D(\{j,k\})=16|G_{jk}|^2/10^4$，所以成对的正交切割可恢复所有记忆重叠的模。这个操作保留同一隐藏相位下两种观测的对应关系，单独对两列读数各作直方图会丢失这种对应。

<a id="mirror-arc-octant-finite-memory-dimension-witness"></a>

**能否用有限帧的强度波动给记忆维数作带误差界的判定？** `MODEL / ARGUED` 在[九十一点循环设置](#mirror-arc-octant-ninety-path-memory-readings)中，九十个非零频率对应的傅里叶系数分别为 $G_{jk}/100$。故单帧的实数统计
$$
S_{\rm cyc}=\frac1{91}\sum_{r=0}^{90}(V_r-1/10)^2
=\frac1{10^4}\sum_{j\ne k}|G_{jk}|^2
$$
由离散帕塞瓦尔恒等式精确给出，与十个不同素数在经典零点上的极限二阶矩相同。记忆平均态的纯度为 $1/10+100S_{\rm cyc}$。若每次实测强度绝对误差至多为 $\epsilon$，以实测值求得二阶矩 $\widehat S$，则均方根的三角不等式给出
$$
\mathrm{rank}(\rho_M)\ \ge\
\left\lceil [\,1/10+100(\sqrt{\widehat S}+\epsilon)^2\,]^{-1}\right\rceil .
$$
若只读九十点，利用已知总和补出第零点，补出的误差至多 $90\epsilon$。整帧误差均方根因此至多为 $\sqrt{90}\epsilon$，在上式中作此替换即可继续认证维数。

即使只想精确计算一个标量 $S_{\rm cyc}$，在任意十维记忆标签都允许时，九十次仍是最低要求，包括按此前读数确定下一次相位的确定性方案。沿着 $G=I$ 的读数分支固定这些设置。若少于九十个实约束，存在非零零对角 Hermitian 方向 $X$ 使这一分支全部读数都不变。取足够小的实数 $t\ne0$，则 $I+tX$ 正定且仍是合法的单位标签格拉姆矩阵，每一步也会导致同一后续设置。它的二阶矩严格为正，而 $I$ 的为零。

<a id="mirror-arc-octant-fourth-moment-cycle-sign"></a>

**若非零记忆重叠构成一个无对角线的方环，观察者需要几阶强度统计才能从终点认出闭环符号？** `MODEL / ARGUED` 在[十路径素数钟](#mirror-arc-octant-ten-path-rh-memory-readout)中，格拉姆矩阵对角为一，让边 $12,23,34$ 的权重均为 $1/2$，边 $41$ 的权重取 $\sigma/2$，$\sigma=\pm1$，其余重叠全为零。两种方案所有边的模都相同，每个由三个不同顶点组成的巴格曼乘积都为零。沿四环的乘积则为 $\sigma/16$。四阶块的特征值是 $1+\cos((\phi+2\pi k)/4)$，$k=0,1,2,3$，其中 $\phi=0$ 或 $\pi$ 对应两种符号。这来自一步循环平移的边界条件 $z^4=\sigma$。正号的十阶矩阵秩为九，负号的秩为十。

令 $X=100(V-1/10)$。其各阶零点计数平均极限由均匀顶点相位计算。展开 $X^r$，只有在每一顶点进出次数相同的有向边序列有贡献。长度小于四时，任何平衡序列都逐边正反抵消，因此看不见闭环符号。具体地，一阶矩和三阶矩为零，二阶矩为二。四阶时，同一无向边各向走两次有 $4\binom42$ 项，两条不同无向边分别正反各一次有 $\binom42\,4!$ 项，每项权重 $1/16$。此外绕环一周的两个方向各有 $4!$ 种边排列，权重均为 $\sigma/16$。故
$$
\lim_{Y\to\infty}\frac1{N(Y)}\sum_{0<\gamma\le Y}X(\gamma)^4
=\frac{21}2+3\sigma .
$$
两种值分别是 $27/2$ 和 $15/2$。四阶矩是本对例子中首个能区分记忆秩的原始强度中心矩；以 $V$ 计算须再除以 $100^4$。
