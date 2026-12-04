# G.5.9 两条路线的抵达时刻与固有时

<a id="clock-ou-proper-time-spacetime-routes"></a>

可以构造两路抵达时刻与固有时均严格相等的时空模型。取时间与半径为 $R$ 的圆球面的静态直积度规，速率为 $v$ 的点钟积累 $d\tau=dt\sqrt{1-v^2/c^2}$。记一条八分球面边的长度为 $L=\pi R/2$，令 $b=L/c$。允许分段类时行进和停留，沿每条指定路线不折返。对长度为 $L$ 与 $2L$ 的两路，若共同抵达时刻为 $T$，则能取得相同固有时的充要条件是 $T>5b/2$。折行路线能取得的最大固有时为 $\sqrt{T^2-4b^2}$，由匀速行进达到。直达路线的固有时下确界为 $T-b$，通过停留并以越来越接近光速的速率走完全弧可以逼近。直达路线匀速行进时的固有时大于折行路线的最大值，连续调整直达速率与停留时间即可取遍中间值。

一组精确见证取 $T=10b/3$。折行路线以 $3c/5$ 匀速行进。直达路线先等候 $9b/4$，再以 $12c/13$ 走完全弧。两钟在同一时空事件记录 $8b/3$，此时两根经平行输运的空间切向量相差四分之一圈。若配对零点时钟只耦合固有时之差，其可见度为一。静态度规、速率安排和时钟耦合方式都是物理 `MODEL` 输入。

**标量零位未知的三快门算例。** 沿 $e_1\to e_3$ 与 $e_1\to e_2\to e_3$ 输运同一初始方向，同时携带切向与径向分量。在共同的重逢标架中，用 $v$ 表示任一路的终端方向。记 $R_\theta$ 为绕 $e_3$ 的旋转，取 $E(x,y,z)=x^2y^2+y^2z^2+z^2x^2$。取至少含一个正纵坐标的截止高度 $H$，在 $0<\gamma\le H$ 内按重数均匀抽取 $\Gamma$，与方向的制备独立。两路各自的三个同步读数 $A_i=E(R_{\alpha+a_i+\Gamma\log 2}v)$ 共用同一次抽样，安装角 $\alpha$ 固定。取 $(\cos 4a_i,-\sin 4a_i)$ 为 $(1,0),(0,1),(-3/5,-4/5)$。折行路线多转的四分之一圈保持 $E$ 不变，所以两路读数逐条相等。[经典 RH 输入](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

只保留无序中心化值 $Y_i=8(\bar A-A_i)$。即使每条记录的共同标量偏置不同，中心化也会消去它。令 $\mathcal L=3\sum_iY_i^2/2$，$\mathcal K=27Y_1Y_2Y_3$。由于 $\sum_iY_i=0$，对称多项式读数由原读数的二次式 $\mathcal L$ 和三次式 $\mathcal K$ 生成。

用直达终端方向加钟前的坐标记 $q=1-z^2$，方位角记为 $\phi$。相对于归一化球面面积，制备严格为正的密度 $1+q^2P(q)\cos(4\phi)/8$，其中 $P(q)=q^2-1954q/1073+884/1073$。设 $M_4=\mathbb E e^{4i\Gamma\log 2}\ne0$，选安装角使 $e^{4i\alpha}M_4$ 的实部与虚部沿 $(57,-69)$ 方向。由方位角上的奇偶性，偶次读数的均值残差为零。八次以内的奇次读数中，所选方向消去 $\mathcal K$ 的残差，而 $q^{12}P(q)$ 和 $q^{16}P(q)$ 的纬度积分为零，消去 $\mathcal L\mathcal K$ 和 $\mathcal L^2\mathcal K$ 的残差。九次读数 $\mathcal L^3\mathcal K$ 在两路的均值都比球面均匀值高 $\frac{43877111018029056}{22635776104363296875\sqrt{8010}}|M_4|$。[矩计算与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7379659011)

`MODEL` 若实验另有共同速度上限 $\beta c$，其中 $0<\beta<1$，最早何时能让两钟一起到达且固有时相等？以光走过两路的时间 $\ell<h$ 表示路长，令 $k=\beta/(1+\sqrt{1-\beta^2})$。仍允许等待和分段变速。在给定到达时间 $T\ge h/\beta$ 时，短路固有时的最小值 $T-k\ell$ 由等待与最高速行走达到，因为 $\sqrt{1-v^2/c^2}$ 在允许区间上高于连接两端的弦。长路的最大值 $\sqrt{T^2-h^2}$ 由匀速达到。短路的可达读数连续填满极值之间，故同到达、同固有时的充要条件为

$$
T\ge\frac{h^2+k^2\ell^2}{2k\ell}.
$$

`ARGUED` 等号已经可达。取八分球的 $h=2\ell$ 与速度上限 $3c/5$，有 $k=1/3$。最早共同到达时间是 $37\ell/6$。短路先等 $9\ell/2$，再以 $3c/5$ 行走；长路以 $12c/37$ 匀速行走。两钟都记录 $35\ell/6$。速限和等待许可在此是物理模型的输入。耦合到共同固有时的黎曼零点相位钟在此阈值处逐条给出相同相位。

<a id="ou-mirrored-routes-synchronous-clock"></a>

对[三处霍普夫采样重合的镜像折路](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-mirrored-right-arcs)，取直弧圆心角 $\pi/3$、正交折路的两腿各为 $\pi/4$。以直路的光行时为单位，$\ell=1,h=3/2$。限速 $3c/5$ 给出 $k=1/3$，故三路最早同到为 $85/24$，共同固有时为 $77/24$。直路先等待 $15/8$，再以 $3c/5$ 行进，两条折路均以 $36c/85$ 匀速行进。沿圆球 Levi-Civita 联络输运的标架相对于直路仍各转过 $\pm E$，其中 $\tan(E/2)=\tan^2(\pi/8)$。若把标架差另行校准成相位滞后，同步乘积会保留折路差的平方。[同步锚点读数](ch03-s04-s04-prime-frequency-clock-filters.md#ou-synchronous-anchor-product)

**合用完整速度钟读数。** 保持八分体折路，令归一速率区间为 $[a,b_*]$，其中 $0\le a<1<b_*$。速度响应 $F$ 给出累计读数 $P_F(t)=\int_0^t F(u(s))\,ds$。仅限制速率范围时，有限族连续响应能一致稳定地恢复注册，当且仅当恒等函数 $u$ 属于它们与常数的线性张成。表示式 $u=c_0+\sum_jc_jF_j(u)$ 中的 $\sum_j|c_j|$ 取最小值，给出锐 Lipschitz 常数。若无这种表示，可找到钟均值相同、平均速率不同的两份有限分布。在短格内实现并光滑拼接，能使所有累计钟曲线任意接近，同时让最坏轴位置分离量保有正差。对统一有界且等度连续的钟族，判据改用一致闭线性张成。 [张成判据与有限钟族的锐常数](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296969548)

取全部 $0\le\beta\le\beta_*$ 的响应 $F_\beta(u)=\sqrt{1-\beta^2u^2}$，其中 $0<\beta_* b_*<1$。由偶性与解析唯一性，任意有限子族均不满足张成判据。完整钟族的闭张成含 $u$ 的所有偶次幂，在非负速率区间上足以一致逼近 $u$。记 $\mathcal M(\delta)$ 为累计钟误差至多 $\delta$ 时的最大注册误差。若 $a=0$，锐阶为 $\mathcal M(\delta)=\Theta(1/\log(1/\delta))$。上界用解析延拓恢复有限个偶矩，再在速率平方区间上逼近平方根。下界用调制的 Fejér 核消去这些矩，并保留与截断次数成反比的平均速率差。

若 $a>0$，锐对数斜率为

$$
 \lim_{\delta\downarrow0}\frac{\log \mathcal M(\delta)}{\log\delta}
 =\frac{\mathrm F(\arcsin(a/b_*),k)}{\mathrm K(k)},\qquad
 k^2=\frac{\beta_*^{-2}-b_*^2}{\beta_*^{-2}-a^2}.
$$

$\mathrm F$ 与 $\mathrm K$ 分别是第一类不完全和完全椭圆积分。该比值等于裂隙盘中观测线段的调和测度。两常数定理给出上界。沿观测线段排布零点的 Blaschke 积与 Legendre 矩重构给出匹配的对数斜率。固定直达钟时，最坏轴位置分离量也满足上述两个稳定阶。 [矩变分与两种锐稳定率](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297135421)

`MODEL` 若限制固有加速度，公共顶点还会直接影响到达时刻。沿用静态乘积时空，要求两路都从静止出发并在终点停下，空间轨迹严格沿指定测地弧。允许的运动速度连续，且每段上的动量绝对连续。给定 $g>0$，固有加速度模长几乎处处不超过 $g$，每段允许有限次加速度切换。折线的两段在公共顶点成直角，连续速度在那里只能为零。对长为 $d$ 的单段，设 $p=\gamma v$ 是每单位静质量的动量。沿空间测地线运动时 $|dp/dt|\le g$，因此 $p(t)\le g\min(t,T-t)$。将 $v=p/\sqrt{1+p^2/c^2}$ 积分，前半程以固有加速度 $g$ 加速、后半程等幅减速即可达到上界。反解所得最早坐标用时为 $T_{\min}(d)=\sqrt{d^2/c^2+4d/g}$。

`ARGUED` 取半径 $R$ 的圆球上两段等角长 $\epsilon$ 的正交折线。直达弧的角长为 $a_\epsilon=2\arcsin(\sin\epsilon/\sqrt2)$。折线必须在中点停下，其最早用时与直达弧最早用时之比是 $2T_{\min}(R\epsilon)/T_{\min}(Ra_\epsilon)$。固定 $R,g,c$ 并令 $\epsilon$ 趋零，该比值趋于 $2^{3/4}$。两条路线的端点可以相同，而在这一加速度和端点速度标定下，最早到达时间在任意小尺度上仍有可辨别的相对差异。实际允许把折角圆滑化时，需要指定新的轨迹。

**需要多少个速度钟标定？** 固定八分体折路和直达参考路。以 $t\in[0,1]$ 为归一化坐标时刻，令 $\phi(t)=\int_0^t u(s)\,ds$ 表示折路上的注册进度，满足 $\phi(1/2)=1/2$、$\phi(1)=1$。只限制速率 $u\in[a,b_*]$，其中 $0\le a<1<b_*$。预先选定 $m$ 个标定 $0\le\beta_j\le\beta_*$，各读出完整累计曲线 $P_{\beta_j}(t)=\int_0^t\sqrt{1-\beta_j^2u(s)^2}\,ds$，其中 $0<\beta_*b_*<1$。比较每个标定下两条曲线一致差至多为 $\delta$ 的注册对。

`ARGUED` 当 $a=0$ 时，取足够小的正噪声预算 $\delta$，在所有 $m$ 点标定设计中，最小的最坏注册差具有量级

$$
\Theta\!\left(\max\!\left\{\frac1m,\frac1{\log(e/\delta)}\right\}\right).
$$

最坏轴位置分离量的误差也具有这一量级。上界取 $z=(\beta b_*)^2$ 的切比雪夫–洛巴托节点。对每个时间前缀，两响应之差在 $|z|<1$ 内解析。将其泰勒级数截到不超过 $(m-1)/4$ 次，余项随 $m$ 指数衰减。节点角等距，三角多项式的 Bernstein 不等式给出截断多项式的一致范数小于最大节点值绝对值的两倍。因此全参数族的累计曲线差至多为 $O(\delta+e^{-cm})$，其中 $c>0$。代入全族反演上界即得所示量级。对任意节点，用常数和 $\sqrt{1-z_jy}$ 的线性组合一致逼近 $\sqrt y$，其中 $y=(u/b_*)^2$，误差至少为 $1/m$ 量级。用对偶性和反复拼接的短速率单元，可将这个差转成观测曲线任意接近、注册却有差异的一对速度方案。全族下界另给出第二项。

若速率有固定正下限 $a>0$，同一逼近误差关于 $m$ 的指数型下界说明，要保留任何固定正的对数斜率，标定数至少为 $\log(1/\delta)$ 量级。取足够大固定倍数的 $\log(1/\delta)$ 个洛巴托节点即可保留全族斜率。这里的下界均针对正噪声。在任一非零标定下，一条精确的完整曲线可经求导和反解确定几乎处处的非负速率。 [全族上下界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297135421) · [有限节点证明](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297925667)

`MODEL` 若时钟连续累积局部行进时间，极小尺度上还有一项无需假定各向同性的限制。设切向时间代价 $F(v)>0$（$v\ne0$）随位置和方向连续变化，且 $F(tv)=tF(v)$ 对 $t>0$ 成立。对任一切平面，取一对正交单位向量 $u,v$。两段等长短弧与其直达短弧的耗时比，随尺度趋零而趋于 $[F(u)+F(v)]/F(u+v)$。这里两条路线都按各自的局部代价连续行进。`ARGUED` 每个切平面内总有一个有向正交对，使这一极限至少为 $\sqrt2$。在平面内令 $e_k$ 依次转过 $\pi/4$，并记 $f_k=F(e_k)$，指标以 $8$ 为周期。中心方向为 $e_k$ 的那一对给出比值 $(f_{k-1}+f_{k+1})/(\sqrt2 f_k)$。把所有分子与所有分母分别求和，所得比值恰为 $\sqrt2$，故至少一个方向的耗时比不小于 $\sqrt2$。

界限是尖锐的。在一个平面内，最大耗时比恰为 $\sqrt2$ 当且仅当方向代价具有 $\pi/4$ 周期，因为取等要求每组循环都满足 $2f_k=f_{k-1}+f_{k+1}$。在三维切空间内，所有平面同时达到这一最优上界，则单位球上的代价必为常数。事实上，相距至多 $\pi/2$ 的两个方向都能找到一个与两者分别成 $\pi/4$ 的共同方向，逐段相连即可覆盖整个球面。因此，即使允许方向相关的时间代价，若要求每一种极小等边直角路线都与直达路线同耗时，正的一次齐次局部时钟仍有可测的相对偏差。

`ARGUED` 若待确定的是极小位移的读数，等价条件还可以选出它的标度。设某一点的短位移读数满足 $T(\varepsilon v)=\varepsilon^p J(v)+o(\varepsilon^p)$，其中 $p>0$，$J$ 连续、非零方向上严格为正，且为 $p$ 次齐次函数。若分段读数相加，则八方向计算中每项的分母改为 $2^{p/2}J(e_k)$。在所有等边正交对上，折行与直达的领先项之比偏离 $1$ 的最大绝对值至少为 $|2^{1-p/2}-1|$，取各向同性读数即可达到该界。要求所有方向精确匹配领先项，遂强制 $p=2$。在三维切空间内，上述共同方向论证进一步强制 $J(v)=K\|v\|^2$，其中 $K>0$ 可随基点而变。这确定了局部主项；跨位置的标度以及沿路径的实际计时仍需另外标定。

`MODEL` 在三维切空间内，还可以固定直达方向，只记录绕它旋转后折行读数的平均值。设 $w$ 是直达的单位方向，两个等长正交向量关于 $w$ 对称，绕 $w$ 的方位角均匀抽取。在单位方向球面上记 $f(w)=J(w)$，以 $Sf(w)$ 表示在距 $w$ 的角度为 $\pi/4$ 的圆上取均值。两段的平均读数与直达读数的主项相等，正好要求 $2Sf=2^{p/2}f$。球面均匀测度在这个平均下保持，积分两边并用 $f>0$，仍得到 $p=2$。

`ARGUED` 在这个次数上，平均值也能标定方向误差。用均匀概率测度取均方根范数，记 $\bar f$ 为全球平均，则

$$
\|f-\bar f\|_2\le(2+\sqrt2)\|f-Sf\|_2 .
$$

一阶方向变化 $f(w)=1+\eta w_z$（$0<|\eta|<1$）即取等。计算时，次数为 $\ell$ 的球谐在圆平均下的特征值是 $P_\ell(1/\sqrt2)$。前三个非常数特征值依次为 $1/\sqrt2,1/4,-1/(4\sqrt2)$。从 $\ell=4$ 起，勒让德积分的绝对值至多为 $[(1+\cos^2\phi)/2]^2$ 对方位角的平均，即 $19/32$。因此平均读数完全匹配就强制方向代价恒定，有限精度下的均方根误差由上式控制。[球谐定义与加法公式](https://dlmf.nist.gov/14.30)；[勒让德积分表示](https://dlmf.nist.gov/18.10.E5)

**从完整随行钟读数恢复注册。** 在固定八分体折路上，以 $t\in[0,1]$ 表示坐标时长的比例，以 $\phi(t)$ 表示注册，$u=\phi'$。固定 $\phi(0)=0$、$\phi(1/2)=1/2$、$\phi(1)=1$。每腿长 $L$，总坐标时长为 $T$，光速为 $c$。取 $\beta=2L/(Tc)$，假设速率落在同一区间 $[a,b_*]\subset(0,1/\beta)$，且 $a<1<b_*$。于是 $P(t)=\tau(t)/T=\int_0^t F(u(s))\,ds$，其中 $F(u)=\sqrt{1-\beta^2u^2}$。精确连续曲线用 $F^{-1}(P')$ 确定 $u$。比较两钟时记 $D=P-P_0$、$\delta=\|D\|_\infty$、$k=1/[-F'(u_0)]$。凹性给出非负余项 $\mathcal R=F(u_0)+F'(u_0)(u-u_0)-F(u)$，故 $u-u_0=-k(D'+\mathcal R)$。速率差在每个半区间上的积分为零。若参考速率有界变差，分部积分将注册误差界为 $\delta(2\|k\|_\infty+\operatorname{Var}k)$。恒速参考 $u_0=1$ 时，注册误差的锐常数是 $2/[-F'(1)]$。 [单边稳定界和恒速锐性构造](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296670457)

若参考速率有共同的 $\alpha$-Hölder 半范数界，$0<\alpha\le1$，该类参考的一致锐指数为 $2\alpha/(1+\alpha)$。用格长 $h$ 的阶梯函数近似 $k$。对 $D'$ 的部分积分至多为 $C[\delta(1+h^{\alpha-1})+h^\alpha\sqrt{\int\mathcal R}]$，因为强凹性以 $\int\mathcal R$ 控制 $\|u-u_0\|_2^2$。总端点关系将同一表达式用于控制 $\int\mathcal R$。取 $h=\delta^{1/(1+\alpha)}$ 得到注册及全程最坏轴位置分离的上述指数。逐格匹配固有时均值而将平均速率改变 $h^{2\alpha}$ 量级可达到该阶。若只限制速率范围，两条光滑注册的累计曲线可以一致逼近彼此，而它们的全程最坏轴位置分离量仍保持正差。 [锐指数与逐格共同均值构造](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296581493)

`MODEL` 在切空间中，假定观测者能固定单位方向 $u$、选取与它正交的单位方向 $v$，且折线读数为两段读数之和。取 $r_0=R>0$、$r_1=R/\sqrt2$，在这两个半径上指定正的可逆读数 $T(r_jn)=r_j^2f_j(n)$，其中 $f_j(n)=1+a_jP_4(n\cdot e_3)$，$e_3$ 为单位方向，$(a_0,a_1)=(1/4,-13/88)$。 `ARGUED` 用上文的圆平均乘子计算，对每个固定的 $u$，直达与折线的读数差 $T(r_1(u+v))-T(r_1u)-T(r_1v)$ 对 $v$ 的圆平均恰为零。对这个剖面，五个等间隔方位的平均就能精确给出圆平均。 `CERT` 再取单位方向 $e_1\perp e_3$，令 $w_\pm=(e_3\pm e_1)/\sqrt2$，在每个半径测量四向对比 $C_j=[f_j(e_3)+f_j(e_1)-f_j(w_+)-f_j(w_-)]/2$，得到 $(C_0,C_1)=(35/128,-455/2816)$。 `ARGUED` 用同一个正定矩阵规定两尺度的二次型读数也给出零圆平均，但其两项对比均为零。若每个归一化读数的绝对误差至多为 $1/1024$，则每项对比的误差至多为 $1/512$，两种预测在任一半径上的误差区间均不相交。[球谐加法公式](https://dlmf.nist.gov/14.30)

计时安排可以在每条有向边上只给一次，随后用于任意拼接。在由等长正交圆弧构成的有限有向无环网络上，给每个顶点赋整数等级，使之沿每条边严格递增。设最小和最大等级增量为 $1$ 与 $D$。以 $b=L/c$ 为单位，为跨越 $d$ 级的边指定坐标时长 $dA$ 与固有时 $dS$，记 $x=A-S>0$。用类时行进和停留实现这套时标的充要条件是 $Dx<1$ 且 $2Ax-x^2\ge1$。事实上，走完一条边要求 $dA-1<dS\le\sqrt{(dA)^2-1}$，最大增量给出关于 $x$ 的严格不等式，最小增量给出平方不等式。因此每级坐标时长的下确界为 $b(D+1/D)/2$。

一套通用构造取 $x=1/(D+1)$、$A=(1+x^2)/(2x)$、$S=A-x$。对跨越 $d$ 级的边，以速率 $c\,2dx/(1+d^2x^2)$ 走完圆弧，分配的坐标时长中其余时间用于停留。两种时长沿每条有向路径相加都只依赖首尾等级。因此，端点相同的路径在两项时钟读数上均严格相等，续接同一条未来路径后等式也保持。取 $D=2$ 即得到八分球面上两路均在 $T=10b/3$ 抵达的有理速率安排。这一 `MODEL` 采用因果等级与局部计时规则，切向量的平行输运仍可记录路径差别。

在六个带符号的坐标轴顶点上，观察者能提供哪些因果等级？无法在全部边上静态指定未来方向，同时保持所有八面体正旋转的对称性。对任一条边，绕两端点的角平分轴旋转半圈便交换两端。现在把观察方向 $n$ 纳入数据，要求三个分量的绝对值互异且非零。按带符号投影 $n\cdot u$ 的增大方向给正交边定向，可得 $24$ 种边定向。改按投影平方 $(n\cdot u)^2$ 定向，则有 $6$ 种。带符号时，绝对值最大与居中的两个分量各有一个影响边向的符号，而最小分量反号只交换一对不相邻的对顶点。取平方后只剩三个绝对值的次序。

在上述等级时钟模型中，两项选择的计时代价不同。对带符号投影，按分量绝对值从大到小排列并选轴向使分量为正。链 $-e_1,-e_2,e_3,e_2$ 有三条边，首末两点又彼此相邻，因此在整数等级下这条捷径至少跨三级。依投影递增次序取等级 $-2,-1,0,0,1,2$，即可达到 $D=3$。对投影平方，将每对对顶点置于同一等级。一个三角形迫使某条边至少跨两级，而三对顶点各占一级即可达到 $D=2$。在最小等级增量为一时，对应每级坐标时长的下确界分别为 $5b/3$ 与 $5b/4$。静态等级的选择及其计时解释都是 `MODEL` 输入。

## 等钟时，相位滑移能抹去哪种路线信号？ {#ou-equal-clock-mask-slip}

`MODEL` [实际边界上的直达路和直角折行](appendix-a-arc-body-transport.md#ou-actual-body-holonomy-transport)长短不同，输运角相差 $J$，其中 $0<ab/2\le J<10^{-4}$。记两路的光行时为 $\ell_D<\ell_F$。在边界度规的静态直积时空中，取共同到达时刻 $T>(\ell_D^2+\ell_F^2)/(2\ell_D)$。折行匀速，直达先等候 $T-t$ 再匀速行进，随 $\ell_D<t\le T$ 变化，固有时填满 $(T-\ell_D,\sqrt{T^2-\ell_D^2}]$，其中包含折行的 $\sqrt{T^2-\ell_F^2}$。在共同终点以法线为记忆窗，法向与切向振幅取 $3/5,4/5$，两路便有相同的带标签份额 $(9/25,16/25)$。另假定仪器把输运后的有向切角 $\phi$ 以单位增益送入同一相位参考。

用 [@thm-ou-ch03-imported-rh] 的临界线输入，在全体带符号纵坐标上以解析重数乘 $h\operatorname{sinc}^2(h\gamma/2)$ 为权重，归一化后独立抽取 $\Gamma_1,\Gamma_2$，其中 $h=1/20$，$\operatorname{sinc}(x)=\sin(x)/x$ 在零处连续延拓。允许抽到同一纵标。置 $s=\log 2$、$X=s(\Gamma_1-\Gamma_2)\bmod 2\pi$。取独立于零点对的三个独立均匀圆周相位 $U,V,Y$。滑移前登记 $B=\operatorname{sgn}(\cos Y)$。给定这些潜变量及滑移 $\lambda$，再独立记录三个符号 $x_1,x_2,x_3$，其均值依次为下列三角的余弦。

$$
U+s\Gamma_1,\qquad V-s\Gamma_2,\qquad
-U-V+Y+\lambda+\alpha+\phi,\qquad \alpha\in\{0,\pi/2\}.
$$

`ARGUED` 两路、两档偏置共用一条滑移规则，且 $|\lambda|\le\delta$。若规则只见零点对和独立随机量，对 $U,V,Y$ 平均后，十六种报告的概率为 $(1+B x_1x_2x_3 q_\alpha)/16$，其中 $q_\alpha=\operatorname{Re}(e^{i(\alpha+\phi)}C)/(2\pi)$、$C=\mathbb E e^{i(X+\lambda)}$。令 $r=|\operatorname{Arg}e^{iX}|$。把每个相位朝对径点移动至多 $\delta$，可使 $C$ 取到最小实部 $m(\delta)=\mathbb E\cos(\min(\pi,r+\delta))$。交换两个抽样保持其联合律，故可使最优滑移的虚部相消，在 $X=0$ 处公平选向。重复抽到同一纵标的正概率使 $m$ 严格递减至 $m(\pi)=-1$。唯一的根就是抹除阈值。根以下，两档中较大的一档总变差至少为 $|1-e^{iJ}|m(\delta)/(4\pi\sqrt2)$。若两路可分别拟合滑移，共报只需两条大小为 $J/2$、方向相反的常值偏移。

若规则还见完整的 $Y$，可用标签折叠为 $e^{iY}=B e^{iV_0}$，其中 $V_0$ 在 $[-\pi/2,\pi/2]$ 均匀且独立于 $B$。两标签支都把 $X+V_0$ 朝其对径点移动，分别计算最小带标签相位均值。因两支对 $V_0$ 采用同一规则，无标签的三符号积均值仍为零。此时把 $m$ 的输入角改为 $|\operatorname{Arg} e^{i(X+V_0)}|$，其根处两档同时成为均匀报告。

`CERT` 用显式公式计算全谱谐波 $\mathbb E\cos(nX)=|\mathbb E e^{ins\Gamma_1}|^2$，再对截到对径点的余弦作 Fourier 展开和尾界估计。仅见零点对的阈值在 $(0.1062,0.109)$ 弧度，能看见完整掩码相位的阈值在 $(0.06665,0.06674)$ 弧度。取 $\delta=0.09$，前一种规则至少有一档总变差大于 $2\times10^{-8}$，后一种有一条规则可同时抹去两档信号。这些是给定制备与仪器的总体报告律。[阈值推导与区间计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7311062090)

`ARGUED` 只知道第一谐波无法确定零点对模型的阈值。分别用相位 $(0,\pi)$ 上的权重 $(3/4,1/4)$ 和相位 $(-\pi/3,\pi/3)$ 上的等权律作两次独立抽样，再取相位差。两种差值律都有 $\mathbb E\cos X=1/4$，但在 $\delta=\pi/4$ 时的 $m(\delta)$ 分别为 $5\sqrt2/16-3/8>0$ 和 $(\sqrt2-\sqrt6)/8<0$。

## 同一路径的钟差与干涉

<a id="mirror-minimal-arc-time-profile"></a>

**固定一条空间圆弧，同时出发、同时经过弧长中点、同时到达，两只随行钟能差多少？** `MODEL` 在静态直积时空中取 $c=1$，令紧致圆球面上的一段定向圆弧长为 $1$。两只钟共用外部时长 $T=5/3$。钟甲全程以速率 $3/5$ 行走。钟乙在行走时使用速率 $4/5$，在弧长的四分之一和四分之三处各停 $5/24$。两钟都在 $t=5/6$ 经过弧长中点，并在 $t=5/3$ 首次抵达终点，当场对表。

`ARGUED` 按 $d\tau=dt\sqrt{1-v^2}$，甲的读数为 $(5/3)(4/5)=4/3$，乙的读数为 $5/12+(5/4)(3/5)=7/6$。两钟相差 $1/6$。圆弧的像、最大横向半径与三个共同事件都已固定。一般地，固定时长 $T$ 与无折返弧长 $L<T$，由 $v\mapsto\sqrt{1-v^2}$ 的严格凹性，
$$
\int_0^T\sqrt{1-v(t)^2}\,dt\ \le\ \sqrt{T^2-L^2}.
$$
等号要求速率几乎处处恒定。把横向半径 $R(\nu)$ 与钟速放入同一单位圆恒等式之前，需要给出把半径换算成相对于指定观察者的速率的物理定律。若再令相位与固有时成正比，比例常数和干涉读出同样属于仪器模型。

<a id="mirror-arc-rational-travelling-clock-range"></a>

**在[同一条空间圆弧的两钟实验](#mirror-minimal-arc-time-profile)里，还能读出哪些钟时？** `MODEL` 保持弧长 $L=1$、坐标时长 $T=5/3$ 和首次通过中点的时刻 $5/6$，行走无折返，速率上限为 $4/5$。取 $c=1$。令 $\nu=v/(1+\sqrt{1-v^2})$，于是 $v=2\nu/(1+\nu^2)$ 且 $\dot\tau=(1-\nu^2)/(1+\nu^2)$。把 $1-\dot\tau=\nu v$ 对坐标时间积分，便得到
$$
T-\tau=\int_{\rm arc}\nu\,d\ell .
$$
这里的 $\nu$ 由局部行走速率计算，停留时不增加弧长。一次钟差测量给出沿弧长积分的速率信息。

`ARGUED` 可达固有时的全体恰为 $[7/6,4/3]$。速限给出 $\nu\le1/2$，故钟差不超过 $1/2$。另一端由匀速时固有时最大给出。为取得区间内的指定值 $\tau_*$，令移动段参数恒为 $q=T-\tau_*\in[1/3,1/2]$，以 $v_q=2q/(1+q^2)$ 行走。把余下的时间 $T-1/v_q$ 均分，在弧长的四分之一、四分之三处停留。前后半程均耗时 $T/2$，输运的空间轨迹相同，钟差精确为 $q$。每个有理目标读数都能以有理速度和有理等待时间实现。若要从极小圆弧体的赤道宽度预言其中哪一个读数，还需给出宽度如何决定逐点速率的规则。

<a id="mirror-arc-clock-delay-and-memory-fringes"></a>

**在[两只钟沿同一圆弧行走](#mirror-minimal-arc-time-profile)的例子中，如何用干涉读出钟差？** `MODEL` 设两条行程可以相干制备，权重相等，给定受控相位 $\theta$，钟相位与固有时的耦合为 $\omega\tau$。两路在装置中留下归一化记忆态 $m_A,m_B$。记 $q=\langle m_A|m_B\rangle$，前例给出 $\delta=\tau_B-\tau_A=-1/6$。以等幅加法合束，则正输出口的概率为
$$
p_+(\theta,\omega)=\tfrac12[1+\mathrm{Re}(q e^{i(\theta+\omega\delta)})].
$$
若两份记忆正交，只看合束端口时两边各占一半。若在 $(m_A\pm m_B)/\sqrt2$ 基底上读取记忆，按两个结果分组的正端口概率分别为 $(1\pm\cos(\theta-\omega/6))/2$。两个子样本的条纹错开半个周期，合在一起正好抵消。

`ARGUED` 每个频率各测两种受控相位，组合
$$
z(\omega)=2p_+(0,\omega)-1+i[1-2p_+(\pi/2,\omega)]=q e^{i\omega\delta}.
$$
若记忆重叠在两次制备间恒定且非零，则 $z(\omega_2)/z(\omega_1)=e^{i(\omega_2-\omega_1)\delta}$。由此能把未知钟差定位到模 $2\pi/|\omega_2-\omega_1|$ 的同余类；事先知道的钟差区间宽度小于该周期时可唯一恢复。若记忆相位随频率漂移，漂移量会进入同一个比值。这个两路模型为“观察者切割”指定了可记录的量、记忆读出的基底和能复算的概率。

## 同一批零点怎样支持三槽钟的反馈判路？ {#ou-three-slot-adaptive-clock-sampling}

`MODEL` 取单位四元数球面上的直达弧 $1\to Q$ 和折路 $1\to(1+i)/\sqrt2\to Q$，其中 $Q=(1+i+j+k)/2$。两路的霍普夫终点读数皆为 $QkQ^{-1}=i$。以 $\mathbb Ri$ 为记忆轴，弦 $Q-1$ 的轴向与余向能量是 $(1/4,3/4)$。另行把三槽钟律标定到两条路线。直达路每槽抽取 $DJ$，折路抽取 $-DJ$，其中 $D=1/128$、$J=2X_1-X_2-X_3$，独立的 $X_i$ 在 $-2,1,3$ 上的概率分别为 $4/10,5/10,1/10$。名义槽和名义块各自独立。每槽可受绝对值至多为 $D(1-h)/2$ 的扰动，$0<h<1$。扰动可以依赖所有名义块，也可以彼此相关。排序后仍保留较低两槽与较高两槽的相邻间距标签，再以当次共用的未知尺幅 $a\in[\alpha,1]$ 缩放，$0<\alpha<1$。每路可有自己的 $a$，记录和尺幅在谱抽样前固定。

`ARGUED` 令 $w=\alpha Dh/2$、$\ell=\log2$、$m_2=\ell/\sqrt2$。把 $[\theta,22D]$ 的指示函数与两个 $[-w/2,w/2]$ 上的均匀概率密度卷积成 $K_\theta$。对缩放后间距 $G$，以 $\varphi(u)=K_\theta(\ell+G-u)$ 测试。支撑在 $[1/2,1]$，只有素数幂地址 $\ell$。由 [@thm-ou-ch03-imported-rh] 和正时延 Guinand–Weil 公式，已知背景积分减去 $2\operatorname{Re}\sum_{\gamma>0}\widehat\varphi(\gamma)$ 即为 $m_2K_\theta(G)$，其中 $\widehat\varphi(\gamma)=\int\varphi(u)e^{i\gamma u}\,du$，按解析重数求和。参考窗取半宽 $D$、中心分别为 $\ell-2D$、$\ell$ 的区间，以相同两次卷积平滑，理想读数为 $0,m_2$。各窗背景均可在保存的记录上计算。[正时延显式公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

在高度档 $(2^j,2^{j+1}]$ 内，单枚正纵标的配对实数项（包括对记录取平均的项）绝对值不超过

$$
b_j=2\min(1/4,2/2^j)\min(1,4/(w2^j)^2).
$$

它来自区间指示函数的傅里叶界与两个均匀核的平方 sinc 因子。令 $n_j$ 为按重数计的档内数目。由正纵标大于 $6$，$j<2$ 的档皆空。单位高计数 $64\log(k+3)$（$k\ge4$）给 $n_j\le64\log(2)(j+2)2^j$。截到 $H=2^{J_0}$ 时，令 $K=\max(J_0,2)$。低于第二档的各档为空，故从 $j=K$ 起对 $n_jb_j$ 求和得到绝对尾界

$$
e_*=\frac{1024\log(2)}{(w2^K)^2}\left[\frac{4(K+2)}3+\frac49\right].
$$

可以取更大的 $e_*$ 作为尾误差预算。固定该预算时，取足够大的二次幂 $H=O(w^{-1}\sqrt{\log(1/w)})$ 即可。令 $B=\sum_{j<J_0}n_jb_j$，若 $B=0$，截断谱和为零，可直接取该值。若 $B>0$，先以概率 $n_jb_j/B$ 选档，再均匀抽取档内一个按重数编号的位置。每次出现的概率 $p_i=b_j/B$，单次贡献为该项除以 $p_i$，绝对值至多 $B$，条件期望恰为截断后的谱和。每个抽中纵标只须存两种标签各自的经验均值 $\operatorname{avg} e^{i\gamma G}$。改动阈值时给均值换傅里叶系数，沿用同一批抽样。此预算以认证计数、档内索引及相位正交分量可用为前提，计数和相位的取得成本另计。[单位高度计数界](appendix-c.md#尖截断的陆道和)

直达路的上间距是强标签，折路的下间距是强标签。名义强间距至少为 $16D$ 的概率为 $q_s=0.001001088$，名义弱间距至少为 $15D$ 的概率为 $q_w=0.000726528$。两个相邻次序统计量各最多移动一个槽误差。记 $t=15Da$，由于 $aDh\ge2w$，强事件在 $\theta\le t+w$ 时强制 $K_\theta=1$，弱事件之外在 $\theta\ge t-w$ 时强制 $K_\theta=0$。对 $n$ 个独立名义块，单侧 Bernstein 界使这两道经验界 $q_s-d$、$q_w+d$ 同时成立，失败概率至多 $2\exp[-nd^2/(2(q_s+d/3))]$。这两道界容许任意满足槽误差上限的扰动。

令每个输出的加性误差至多为 $\eta g_0$，且所有输出和参考共用增益 $g\ge g_0>0$ 与偏置。以 $(R-R_0)/(R_1-R_0)$ 归一化。若谱抽样误差至多为 $s$，置 $\tau=\eta+e_*+s$，归一化误差至多 $E=2\tau/(m_2-2\tau)$。要求 $m_2>2\tau$ 及 $d+E<(q_s-q_w)/2$。在 $t$ 的当前区间中点 $\theta$，将两项读数与 $(q_s+q_w)/2$ 比较。一高一低时，高者就是强标签。两项都高则把下界改为 $\theta+w$，两项都低则把上界改为 $\theta-w$。区间宽 $W$ 加上 $2w$ 后每次减半，到 $W\le2w$ 时下一读必判。由 $[15D\alpha,15D]$ 起步，至多用 $L=1+\max(0,\lceil\log_2((15D(1-\alpha)+2w)/(4w))\rceil)$ 个阈值。

当 $B=0$ 时，精确的空谱和使谱抽样失败概率为零。当 $B>0$ 时，同一批谱样本上的反馈读数相关。固定钟记录后，对所有可能查询的预定阈值分别应用 Hoeffding 界。整棵二叉树连同两项参考最多有 $Q_0=2^{L+1}$ 个候选标量报告，故 $N$ 次独立有放回谱抽样的失败概率至多 $2Q_0\exp[-Ns^2/(2B^2)]$。与钟块的失败界相加即可控制总失败概率。固定置信度、尺幅范围和可用误差预算时，$L=O(\log(1/h))$，由分档和得 $B=O(\log^2(1/h))$，因此 $O(\log^5(1/h))$ 次谱抽样足够，钟块预算可保持不变。

`NUM` 取 $\alpha=1/2$、$h=2^{-20}$、$\eta=10^{-5}$、$d=1/25000$、$s=10^{-5}$，截高 $H=2^{47}$ 时可用 $e_*=5/2097152$。代入两项失败界，$5\,600\,000$ 个名义块、至多 $24$ 个阈值设置和 $\lceil4.4\times10^{11}B^2\rceil$ 次谱抽样给出至少 $95\%$ 的成功概率。[推导、整数计数与误差预算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7305212795)

## 三次标记能否分辨分别拟合钟速的折行？ {#ou-mellin-fold-independent-scale}

**各自拟合钟倍率时的三标记读数。** `MODEL` 沿用[有理法向的实际直角接头](appendix-a-arc-body-transport.md#ou-body-normal-right-join-transport)、共同端点与总法线钟量 $L_*$。沿路标记起点、一个中间位置和终点。直路的中标记在 $L_*/2$，折路在接头 $L_*/2-d$，其中 $d=\tfrac12\log(984/575)$，逆行时偏离中点的符号反转。每次三个标记共用一个带符号零点纵标 $\gamma$。相位速率取每单位法线钟量 $\gamma k/2$，每条候选路线可选择自己的 $k\in[k_{\min},1]$，其中 $k_{\min}>0$。

`ARGUED` 三个单位相位 $z_j$ 的二阶乘积 $I_\gamma=z_0z_2\overline{z_1}^{\,2}$ 消去随标记序号仿射变化的任意相位原点。令有效滞后误差 $|e|\le h=1/128$，每份记录中的 $k,e$ 都在整次谱平均中固定。于是 $I_\gamma=e^{i\gamma s}$，直路有 $s=e$，折路有 $s=\pm kd+e$。若 $k_{\min}d\le 2h$，给两路同取 $k=k_{\min}$，直路取 $e=kd/2$，正向折路取 $e=-kd/2$。将误差施在中标记，相位校正为 $-\gamma e/2$，便使两路的三个相位逐个相等，对每个 $\gamma$ 同时成立。

若 $k_{\min}d>2h$，用 [@thm-ou-ch03-imported-rh] 给出的临界线纵标构成有限谱。在 $|\gamma|\le2048$ 内计入正负号、重数与端点，取 $w(\gamma)=\operatorname{sinc}^6(\gamma/120)$、$Z=\sum_\gamma w(\gamma)$。读取

$$
R(s)=Z^{-1}\sum_\gamma w(\gamma)\cos(\gamma\log2)\Re I_\gamma.
$$

`NUM` 六重均匀卷积在正频率的显式公式中隔离素数 $2$，用光滑项与谱尾界可知 $R$ 在 $[0,1/80]$ 递增，在 $h\le s\le1/80$ 有 $R'(s)>0.3558$，在 $1/80\le |s|\le d+h$ 有 $R(s)-R(h)>0.00225$。由偶性，直路读数至多为 $R(h)$。折路至少高出 $\min\{(k_{\min}d-2h)/3,1/500\}$。因此 $k_{\min}d=2h$ 是这个模型的精确相交边界。[素数窗、截高与区间界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7316345692)

`ARGUED` 取 $k_{\min}=1/16$，此时可用间距 $1/3072$。标定 $\tau=R(h)+1/6144$，设置三个电平 $-1$、$1/2+(R(s)-\tau)/8$、$1$。每份记录给三档施加同一未知偏置与同一标量增益 $g$，且 $|g|\ge g_0>0$。即使擦去标签，把实测值排序为 $y_1\le y_2\le y_3$，量 $D=|2y_2-y_1-y_3|-(y_3-y_1)/2$ 的理想值仍为 $|g|(R(s)-\tau)/4$。每标记角误差至多 $\kappa$ 弧度时，二阶相位至多移 $4\kappa$。每电平绝对误差至多 $\epsilon$ 时，排序后的 $D$ 至多变动 $4\epsilon$。因此在 $\kappa+4\epsilon/g_0<1/24576$ 下，直路的 $D$ 为负，折路的 $D$ 为正。此界使用已标定的参考电平与谱均值，抽样实现须将均值的估计误差计入预算。[无标签电平与误差界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7316345692)

## 由中途站与素数钟辨别速度次序

<a id="mirror-clock-stations-invisible-speed-orders"></a>

**若观察者在同一条弧上多次切割，同时记录每次到站的坐标时刻与固有时，能够恢复行走次序吗？** `MODEL` 沿用[按弧长积分的钟差](#mirror-arc-rational-travelling-clock-range)，把定向弧任分为 $N$ 段。每段各自选一个顺序，前后两半分别走 $3/5$ 和 $4/5$，或把二者倒过来。各站读取首次到站时的钟，空间输运沿固定的定向弧进行。

`ARGUED` 每个长为 $L$ 的区间，无论次序怎样，坐标时长都是 $(5/3+5/4)L/2=35L/24$，固有时都是 $(4/3+3/4)L/2=25L/24$。因此全部 $2^N$ 种次序在原有各站给出相同读数。在这些站把同一个零点纵坐标 $\gamma$ 耦合为相位 $\gamma\tau$，每个频率的读数也相同。若在本区间离入口弧长 $x$ 处加一站，两种次序首次到达它的坐标时差与固有时差分别为
$$
\frac5{12}\min(x,L-x),\qquad \frac7{12}\min(x,L-x).
$$
两种差都在区间中点达到最大，每段各加一个内部站即可恢复全部次序。对于这族独立二选一的行程，任何未增站区间的次序仍可单独翻转而保持全部其他读数。即使后续站位依先前精确读数选择，最坏情况下也需要逐段观测。

<a id="mirror-arc-clock-reconstruct-speed-resolution"></a>

**从[有限站点的读数](#mirror-clock-stations-invisible-speed-orders)逼近逐点速率，误差来自哪里？** `MODEL` 令 $x$ 为无折返圆弧的弧长，$D(x)=t(x)-\tau(x)$ 表示首次到站时的钟差，允许有限次停留。沿移动段取 $\nu(x)=v/(1+\sqrt{1-v^2})$。任意两站都有 $D(b)-D(a)=\int_a^b\nu(x)\,dx$。停留时两钟积累相等，因而改变停留安排仍可给出同一条 $D$ 曲线。稠密的精确钟差通过连续性确定 $D$，微分便给出几乎处处的移动参数 $\nu$，进而得到 $v=2\nu/(1+\nu^2)$。

`ARGUED` 若先验上 $|\nu(x)-\nu(y)|\le K|x-y|$，用距离为 $h$ 的两站估计中点的 $\nu$。对区间内点到中点的距离作平均得 $h/4$，所以用两站之间的平均参数代替中点值，偏差至多 $Kh/4$。只看此区间的平均值 $m$ 时，取 $\nu(x)=m\pm K(|x-h/2|-h/4)$，其中 $0\le x\le h$ 且选取 $m,h$ 使两个剖面都在容许速率范围内。两者同均值，中点分居 $m\mp Kh/4$，说明该界可以达到。

若两站的钟差读数各有至多 $\epsilon$ 的绝对误差，差分估计的中点误差至多 $Kh/4+2\epsilon/h$。当 $K,\epsilon>0$ 且观测范围允许时，取 $h=\sqrt{8\epsilon/K}$ 使这个上界降至 $\sqrt{2K\epsilon}$。正向求平均会把逐点输入的最大误差控制在原界内。反求速率时，两站读数的误差相减再除以 $h$，间距越小，这一项越大。

<a id="mirror-arc-clock-cuts-first-prime-ratio"></a>

**在[快慢顺序相反的两次行程](#mirror-clock-stations-invisible-speed-orders)间，能否用采用经典 RH 冻结结果的零点钟模型定位观察切面？** `MODEL` 区间长 $L$，中途站的弧长坐标为 $0<x<L$，记 $m=\min(x,L-x)$。两次首次到站的坐标时差 $d_t=5m/12$，固有时差 $d_\tau=7m/12$。将钟差送入两路等幅相干的暗端口，两路共享一次零点抽样，不留可区分的路径记录。装置将两路的首次到站读数相干存储，补偿抵达时差，以同一增益单位在同一事件合束，并在零增益时标定为全暗。选取完整的带重数正负零点谱，权重为 $1/[Z(1+\gamma^2)]$，记 $F(s)=\mathbb E\cos(\gamma s)$。两种钟各给出 $P_X(g)=[1-F(gd_X)]/2$。此耦合使用[经典 RH 冻结声明](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)所确定的临界线谱。[上游冻结项 GRH.riemannHypothesis](https://github.com/the-omega-institute/trureturing/blob/074c85a26518083daac921bba2e56bbcc98d66e4/Golden/Frozen/state/D5/S3/Zeros/GRH.lean.json)

`ARGUED` 由[显式公式的素数折点](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)，首次正增益跳变的位置与导数跃量为
$$
g_X=\frac{\log2}{d_X},\qquad J_X=-\frac{d_X\log2}{2Z\sqrt2}.
$$
故 $g_t/g_\tau=J_\tau/J_t=7/5$，且两个通道都满足 $g_XJ_X=-(\log2)^2/(2Z\sqrt2)$。固有时通道给出 $m=12\log2/(7g_\tau)$，两个镜像站位 $x,L-x$ 仍给出相同读数。若仪器只在开区间 $0<g<G$ 记录尖点，须有 $m>12\log2/(7G)$ 才能检出这个素数折点。弧长中点最早可检出，条件为 $G>24\log2/(7L)$。有限零点截断给出的光滑曲线需要另行规定有限精度下的检测程序。

### 随机双时标下的首次点击率重合 {#ou-waist-click-frequency-crossing}

`MODEL / ARGUED` 取[实际边界上同时抵达、总固有时相同的一转与二转路线](appendix-a-actual-normal-frame-dynamics.md#ou-actual-boundary-joined-clock-calibration)，深度 $0<a\le1/100$。记 $g=T/\tau$，在行进腿上，$z=r^2/(2f(u)^2)\in[1/2,501/1000)$，$L_2/L_1$ 是 $\sqrt{1-z}+\sqrt2\,z$ 按一转路弧长加权的平均。因此 $2\le (L_2/L_1)^2<201/100$，从而 $113/88<g\le9/7$。以 $x_i(u)$ 表示外时 $uT$ 时的累计固有时除以 $\tau$。$\Gamma_2$ 有 $x_2(u)=u$，$\Gamma_1$ 的居中等待段斜率为 $g$，两侧行进段为 $3g/5$。令 $b=(5-3g)/4$，则等待段在归一化固有时上的像为 $[1/2-b,1/2+b]$。

从实际共轭零点 $1/2\pm i\gamma$ 制备两个正交模的等幅相干叠加，以该初态直线为记忆窗。两路共用独立均匀的外时标签 $U,V\in[0,1]$，并加上同一个与标签独立且满足 $|J|\le1/4$ 的归一化时差误差。以 $U$ 为制备参考，用共同尺度 $A>0$ 将 $d_i=x_i(V)-x_i(U)+J$ 转为相对相位 $\omega d_i$，其中 $\omega=2\gamma\tau/A$。窗外点击率为 $p_i=\mathbb E\sin^2(\omega d_i/2)$，仪器只保存该二值结果。这个读数需要可重复的相干制备和已标定的投影测量。[经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [带符号谱的泄漏读数](ch12-shared-arithmetic-clock.md#def-ou-ch12-shared-clock)

设 $\phi_i(\omega)=\mathbb E\cos(\omega(x_i(U)-1/2))$。分段积分与两标签的独立性给出

$$
\begin{aligned}
\phi_2(\omega)&=\frac{2\sin(\omega/2)}{\omega},\\
\phi_1(\omega)&=\frac{2[5\sin(\omega/2)-2\sin(b\omega)]}{3g\omega},\\
p_1-p_2&=\tfrac12\mathbb E\cos(\omega J)\,[\phi_2(\omega)^2-\phi_1(\omega)^2].
\end{aligned}
$$

两条钟曲线以中点为对称中心，且同一内部标签到固有时中点的距离在一转路上更大（中心标签除外）。所以 $0<\omega\le2\pi$ 时 $\phi_1<\phi_2$，而 $\phi_1+\phi_2$ 从 $2$ 严降到负值。独立时差误差在 $|\omega|<2\pi$ 只乘以正因子。首个正重合频率 $\omega_*$ 是 $\phi_1+\phi_2$ 的唯一零点（在 $(0,2\pi)$ 内），满足 $(5+3g)\sin(\omega_*/2)=2\sin(b\omega_*)$。有理界给出 $5.80<\omega_*<5.85$。在 $\omega=2$，两 Bernoulli 律的总变差 $|p_1-p_2|$ 至少为 $35/3072$。在 $\omega=6$，二转路反而点击更多。故取 $A=2\gamma\tau/\omega_*$ 可得到精确同报，尽管此时 $G=\operatorname{diag}(-\gamma,\gamma)$ 将初态完全送入记忆的正交补。[推导与有理频率界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7330237640)

对一般有限相干制备，按谱权 $p_jp_k$ 汇总各有序模对的上式，去掉等幅双模公式中的因子 $1/2$，把 $\omega$ 换成各自的 $\omega_{jk}=(\gamma_j-\gamma_k)\tau/A$。只要存在非零占据频差，且所有占据频差的绝对值都小于 $\omega_*$，一转路点击更多。在谱直径不超过 $\omega_*$ 的边界上，同报恰在所有非零占据频差的绝对值都等于 $\omega_*$ 时成立（单一占据高度也同报）。若缩放后的直径至多为 $2$，总变差至少为 $(35/3072)(\tau/A)^2\operatorname{Var}_{p}(G)$。这个界用到两路到中点的距离平方之均值相差大于 $1/64$，以及 $|\omega|\le2$ 时 $\mathbb E\cos(\omega J)\ge7/8$。概率本身若另有报告误差，两路误差上界之和须小于用来判别的概率差。

### 怎样从九圈后的点击奇偶性读出素数幂？ {#ou-nine-lap-prime-power-contrast}

**只保留点击总数，怎样在同一截高读出素数幂？** `MODEL` 沿用配对零点读数的[闭路与探测方向](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-unlabeled-native-spectral-probe)，取增益 $1,r$，其中 $r=11379757/30460357$。每槽从同一切指针复位，按带号指令 $t=\pm1$ 走 $(3+t)/2$ 圈并测一次，再补走 $(3-t)/2$ 圈。三个槽共九圈。共同恒定亚光速、理想接合与相同辅助耗时使两路的坐标时和固有时分别相同。给定圈数指令，各槽独立点击，带号点击 $Y=2X-1$ 的条件均值为 $gt$，其中 $g=1$ 或 $r$。

每条记录按 $(1+\gamma^2)^{-1}$ 抽取一个 $|\gamma|\le H$ 的带符号零点纵标，计入重数，记总权重为 $Z_H$。取 $d=\log(9/8)$，令 $J$ 为两个独立均匀 $[0,\tfrac12\log(33/32)]$ 变量之和，独立于纵标。在设置 $(m,\sigma)$（$\sigma=\pm1$）取 $s=\log m+\sigma J$。以 $D=\cos(\gamma(s-d))+\cos(\gamma(s+d))-2\cosh(d)\cos(\gamma s)$ 的五分之一作随机符号 $S$ 的条件均值，因为 $|D|<5$。取两个相互独立的公平符号 $A,B$，且令符号对 $(A,B)$ 独立于 $(\gamma,J,S)$。令三个圈数指令为 $(A,B,ABS)$。随机平移用于算术滞后，实际总时长由九圈和复位开销决定。[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [三点窗与背景](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`ARGUED` 若 $\beta=\mathbb E S$，则 $\Pr_g(Y=y)=(1+g^3\beta y_1y_2y_3)/8$。任一槽和任意两槽的边缘均匀。点击总数 $C$ 为奇数恰在 $y_1y_2y_3=1$ 时成立，故奇数概率差 $G_m^\sigma=(1-r^3)\beta/2$（一转减两转）的绝对值就是原有序记录的全变差。保留计数或只保留奇偶性都达到这个值。合并 $C=k$ 和 $C=3-k$ 时，反号项等权抵消，两路整个读数同分布。

取宽度一的泊松权所对应的窗 $W_d(x)=\sinh(d-|x|)$（$|x|\le d$，窗外为零）。令 $I_m^\sigma=\mathbb E\int W_d(x)B(\log m+\sigma J+x)\,dx$，其中 $B$ 为 G.5.2 的解析背景。记 $C_m^\sigma(H)=\sum_{|\gamma|\le H}\mathbb E_J D/(1+\gamma^2)$，则 $G_m^\sigma=(1-r^3)C_m^\sigma(H)/(10Z_H)$。全谱显式公式给出 $C_m^\sigma(\infty)=A_m^\sigma-I_m^\sigma$，$A_m^\sigma$ 是相应的平移平均素数幂权。两种移向的 $\log6$ 窗都为空，故同一截高、同一移向可用 $Q_m^\sigma=I_m^\sigma-I_6^\sigma G_m^\sigma/G_6^\sigma$ 消去未知 $Z_H$，估计 $A_m^\sigma$。 在下述截高，区间计算给出 $G_6^\sigma<-1/20$。正移时 $3,9$ 各是对应窗口内唯一的素数幂。同一衰减 $\kappa=\mathbb E\sinh(d-J)$ 乘在原权重 $\Lambda(m)/\sqrt m$ 上，故理论比值为 $1/\sqrt3$。反移不改变中心的因子，却在 $\log9$ 窗纳入 $8$，多出 $(\log2/\sqrt8)\mathbb E\sinh J$。

`CERT` 三角平移的特征函数额外衰减 $O(|\gamma|^{-2})$，配合泊松权和单位窗零点计数，未归一化尾和为 $O(H^{-3}\log H)$。在 $H=32768$ 且每项奇数点击概率差的绝对误差至多 $10^{-6}$ 时，正移所得 $9$ 对 $3$ 的权重比落在 $(0.5771,0.5776)$，各衰减权重的误差小于 $0.000002756$。计入背景与尾界后，$\log9$ 处未扣背景的概率差正移小于 $-0.0089$，反移大于 $0.000073$。这些界针对标定模型中的总体概率差及其读数误差。由有限次点击估计总体概率时，须另控制抽样误差。[空窗标定、截断界与概率证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7337615074)

### 用三次相干重叠读取素数折点 {#ou-waist-prime-midpoint-overlap}

`MODEL / ARGUED` 沿用[点击率首次相交实验的抵达标定](#ou-waist-click-frequency-crossing)，改用第 12.1 节的带符号全谱逆平方制备，每个 $\pm\gamma$ 模的权重为 $m_\gamma/(2Z\gamma^2)$，其中 $m_\gamma$ 是解析重数，$Z=\sum_{\gamma>0}m_\gamma/\gamma^2$。以精确的外时中点 $u_0=1/2$ 为相干参考。一次转弯路线的半等待宽度是 $w=b/g$，选名义读出标签 $u_0+D$，其中 $D=w/2$。把归一化固有时乘以共同尺度 $q=\log 2/(gD)$，则名义相位滞后分别为 $d_1=\log 2$、$d_2=(\log 2)/g$。共用正交记忆保留参考态，因此未归一化的投影重叠等于原始读数 $K(y)=Z^{-1}\sum_{\gamma>0}m_\gamma\cos(\gamma y)/\gamma^2$，其中 $y$ 是相对参考的相位滞后。[第 12.1 节的双时刻读数](ch12-shared-arithmetic-clock.md#def-ou-ch12-shared-clock)

在每路以 $u_0+D+\beta_i$ 为中心保留三个标签，间距为 $v>0$。三点共享同一偏移 $\beta_i$，两路可分别偏移，且 $|\beta_i|\le v/4$。记 $\delta=qgv$、$y_1=d_1+qg\beta_1$、$y_2=d_2+q\beta_2$，相位间距分别为 $\delta_1=\delta$、$\delta_2=\delta/g$。读出的中心差商为

$$
S_i=\frac{K(y_i-\delta_i)-2K(y_i)+K(y_i+\delta_i)}{2\delta}.
$$

积分显式公式在 $d=\log 2$ 给出局部绝对值项。令 $A_2=\log 2/(4\sqrt2)$，则 $ZK(y)-A_2|y-d|$ 在 $[1/2,3/4]$ 上的一阶导数具有 Lipschitz 界 $4$。从积分公式的 $(\gamma^2+1/4)^{-1}$ 权换回 $\gamma^{-2}$ 权增加的修正项为 $C^2$，二阶导数有界。其系数为两个谱权之差，逐项求两次导数后仍绝对可和。$d_2\in(0.539,0.541)$，其附近没有素数幂折点。无时偏时，$S_1\to A_2/Z$ 而 $S_2\to0$。共同偏移把一转路的首项乘以 $1-|\beta_1|/v\ge3/4$。对 $0<\delta\le2^{-12}$，三次采样都留在等待时段，两路滞后都在上述区间，且 $Z(S_1-S_2)\ge3A_2/4-4\delta>0.09$（有理误差界，`NUM`）。各项重叠若另有确定性绝对误差上界 $\epsilon$，差商间隔最多改变 $4\epsilon/\delta$。用原权保留有限高度 $H$ 则另有 $O(\log H/(H\delta))$ 的间隔误差。[素数幂斜率跳跃](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) · [冻结的积分显式公式](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula) · [推导与误差核验](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7333287240)

在参考态与滞后 $\log 2$ 的钟态张成的平面上，对生成元先截取 $|\gamma|\le H$ 再压缩。在这对生成态上，带符号谱的对角项相消，非对角项是固定滞后的 $\sin(\gamma\log 2)/\gamma$ 加权和乘以 $i/Z$。兰道零点和的线性主项为实数，故其虚部经分部求和给出 $O(\log^2 H/H)$ 的尾界，截断矩阵在算子范数下收敛。该极限生成元的矩阵指数在这两个滞后处光滑，代入同一差商所得读数都趋于零。极限保留了奇的一阶部分，素数折点来自偶的绝对值项。对于固有时曲线处处相同的等速腰球面路线，这一纯钟协议在相同的实际标签给出相同读数，若要利用指针输运则须另作相位编码。[带高度截断的兰道零点和](appendix-c.md#尖截断的陆道和) · [共同标架中的指针相位](appendix-a-waist-design-corrections.md#ou-waist-two-arm-memory-switch)

## 以卦门和带符号自旋保存次序

<a id="mirror-arc-clock-schedule-hexagram-parity"></a>

**各站的两只钟都给出[相同读数](#mirror-clock-stations-invisible-speed-orders)时，如何记录速率的先后？** `MODEL` 给每个慢半段、快半段各配一枚在该半段执行一次的双侧门。取卦旋子 $a=(1+i+j+k)/2$ 与 $b=(1+i+j-k)/2$，把慢段、快段分别耦合到 $p\mapsto apa^{-1}$ 和 $p\mapsto bpb^{-1}$。它们都使用同一旋子作左、右卦标号。速率触发门是对实验装置的额外规定。[《量子几何》§38.18 的六十四卦门](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

`ARGUED` 乘法给出 $ab=j$ 与 $ba=i$。先慢后快的指针变换是 $i$ 的共轭作用，先快后慢则是 $j$ 的共轭作用。出发前把有向指针置于 $i$，前者使它仍朝 $i$，后者使它转向 $-i$；只记录无向轴时读数相同。连续 $N\ge1$ 段中，设后种次序出现了 $r$ 次，最终指针为 $(-1)^r i$。绕 $i,j$ 的半圈共轭作用可交换且各自平方为恒等，所以给定 $N$，整项终端变换也只依赖 $r$ 的奇偶。末端两种读数各对应 $2^{N-1}$ 条行程。在每一段末记录有向指针，再与上一段末的符号相较，就能读出该段的快慢次序。

<a id="mirror-arc-clock-schedule-spin-lift"></a>

**[双侧门指针](#mirror-arc-clock-schedule-hexagram-parity)记录快慢次序的奇偶时，还能推测自旋提升的正负吗？** `MODEL` 各段独立等概率选取先慢后快或先快后慢。为每枚门标定带符号的自旋提升，并提供相干参考以定义提升符号。每段的提升乘数是 $i$ 或 $j$，积为 $Q_N$。末端仅披露其射影类 $\{Q_N,-Q_N\}$ 时，问能以多大概率猜中具体的 $Q_N$。

`ARGUED` 两个可能的射影类各占一半。独立取样给出 $\mathbb E Q_N=((i+j)/2)^N$，因为按次序展开这个幂恰好列出全部 $2^N$ 个词。若 $N=2m\ge2$，两类为 $\{\pm1\},\{\pm k\}$；若 $N=2m+1$，则为 $\{\pm i\},\{\pm j\}$。由 $(i+j)^2=-2$，在偶数段时 $+1$ 与 $-1$ 的概率差为 $(-1)^m2^{-m}$，而两种 $k$ 符号等概率。在奇数段时，两类各自的正负概率差均为 $(-1)^m2^{-m-1}$。每类取较常见的符号，最佳平均正确率为
$$
\frac12+2^{-\lfloor N/2\rfloor-1},\qquad N\ge1 .
$$
一段时为 $1$，两段和三段时均为 $3/4$。普通双侧共轭使 $q$ 与 $-q$ 给出相同的指针变换，只有另行标定的提升及其参考才定义这里要推测的正负。

<a id="ou-ordered-three-packet-cycle"></a>

**等时比较环上的有向三包读数。** `MODEL` 沿用实际边界上的折行路线 $\Gamma_1,\Gamma_2$ 和双钟标定，另取 $f(a)=181r/199$。余弦界给出 $0<a<1/5$，在实际积分区间 $[-a,0]$ 上 $f\ge181r/199>0.9r$，故方位角被积函数至多为 $100/(9r\sqrt{62})<7$，故 $b<14/5<\pi$。由输运公式得 $e^{iJ}=(32039+6840i)/32761$。先给两路接上逆行的 $\Gamma_1$，再共同走一圈 $\Gamma_2$ 去、逆 $\Gamma_1$ 回。两条复合路线每圈的到达时刻与累积固有时分别相等，标架转角分别为 $J$ 与 $2J$。以经典 RH 为输入，按重数等权抽取不超过 $23$ 的正零点纵标，取整数部分为圈数 $n$。前两个单零点给出等权的 $14,21$ 圈。[实际边界的双钟和比较环](appendix-a-actual-normal-frame-dynamics.md#ou-actual-boundary-joined-clock-calibration) · [经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [低零点计数与包围](appendix-a-window-cutoffs-and-path-memory.md#ou-app-two-axis-weight-recovery)

在 Rallis 单射性适用的共同等级取两条独立提升，按 Petersson 内积正交归一为 $e_0,e_1$。假设可相干制备三个有序包位、将输运转角传给相位，并按玻恩规则测量。令 $a_z=(e_0+ze_1)/\sqrt2$，制备 $e_0\otimes a_\alpha\otimes a_{\alpha\beta_k}$。两个相位臂共用抽样和单位相位 $\alpha$，后者可随纵标变化。第 $k$ 路的参考臂、信号臂每圈分别施加 $J$ 与 $k(J+\epsilon)$，所以 $\beta_1=e^{in\epsilon}$、$\beta_2=e^{in(J+2\epsilon)}$。$\epsilon$ 是两路共用的固定每圈失谐。测量只读包态，纵标、圈数和可推断圈数的累计钟读数都隐去。[theta 提升及 Rallis 内积](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge)

`ARGUED` 记 $D=\mathbb E(\beta_1-\beta_2)$。对共同对角相位取平均，只留下 $|001\rangle$、$|010\rangle$ 间的两个共轭非对角差，系数为 $D/4$ 及其共轭。再对相位臂交换取平均，系数变成 $\operatorname{Re}D/4$。此时若 $\operatorname{Re}D=0$，所有同时对共同酉标架与两臂交换不变的测量都给出同一分布。保留臂序时，测量 $C(x\otimes y\otimes z)=y\otimes z\otimes x$ 的谱投影。$C$ 的期望为 $(1+\beta_k)/4$，故特征值 $e^{2\pi i/3}$ 的结果概率在两路的差为 $(\sqrt3\,\operatorname{Im}D-\operatorname{Re}D)/12$。

令 $t=\tan(\epsilon/2)$，以 $e^{i\epsilon}=(1+it)^2/(1+t^2)$ 计算相位。$\operatorname{Re}D$ 在 $t=0.0347$ 为正，在 $t=0.0349$ 为负，连续性给出区间内的精确相消点。上述循环概率差在整个区间大于 $0.13$，在相消点约为 $0.13963$（`NUM`）。若保留圈数，两个条件实部差异号，交换读数也能辨路。在具体自守等级实现相位传递和循环测量仍是仪器模型的条件。[相消区间、谱投影和数值界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7330742678)

接续阅读[固定耗时下的闭合门字](ch03-s04-s03-native-directions-and-loop-calibration.md#calibration-ou-native-clock-loops)。

<a id="ou-recurrent-exchange-phase-estimate"></a>

**用一个固定交换设置分辨等时路线。** `MODEL / ARGUED` 取[等时等主角、轴向输运不同的两路](appendix-a-arc-body-transport.md#ou-equal-clock-route-frame-details)，在超静态时空中以同一恒定亚光速同步行进。取端点法线所定的直达切向量，在它的垂面选定共同的有向标准正交基 $e,f$。闭路输运 $U_R$ 在这对基上的分量为 $\chi_R=(\langle f,U_Re\rangle-\langle e,U_Rf\rangle)/2$。假设有两条 Petersson 正交归一的提升态 $e_0,e_1$ 可相干制备，共用相位基准。提升态的配对依据见 [§3.1.1](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge)。将路线相位 $\theta_R=g\chi_R$ 标定为相差 $\pi/3$，分析器按两相位的中点正交标定，取单位可见度。端点、两种经过时间、闭路主角及零点实部读数相同。

沿用 [C.8 帐篷窗](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-triangular-window)，取 $h=1/128$ 及 [@thm-ou-ch03-imported-rh] 的全谱，按重数赋予带符号纵坐标权 $H(\gamma)=h\operatorname{sinc}^2(h\gamma/2)$，以 $Z=\sum_\gamma H(\gamma)$ 归一化。两臂 $\Gamma_1,\Gamma_2$ 有同一边缘律，耦合任意但两路共用。设 $F(s)=\mathbb E e^{is\Gamma}$，取 $s_1=m\log2+t$、$|t|\le2^{-40}$、$s_2=\log5$，令 $a=s_1\Gamma_1,b=s_2\Gamma_2$。制备

$$
\frac{(e_0+r_Re^{ia}e_1)\otimes(e_0+e^{ib}e_1)}2,
$$

其中单位路线因子满足 $r_2-r_1=1$。向 $(e_1\otimes e_0+e_0\otimes e_1)/\sqrt2$ 投影，其他结果合并为一位。点击率差的绝对值为 $|\mathbb E\cos(a-b)|/4$，连续锁定第一臂时为 $|F(\log5)|/4$。任意共用耦合下，解除锁相引起的余弦均值改变量至多 $\|e^{ia}-1\|_2$。

由帐篷显式公式，$19/10<Z<7/2$，且 $-1<\sum_\gamma H(\gamma)\cos(\gamma\log5)<-311/512$，故 $|F(\log5)|>311/1792$。小延迟满足 $1-F(t)\le(5/3)(|t|/h)(\log(1/|t|)+9)$（$0<|t|\le h/2$）。对 $0\le t\le2^{-40}$ 平均后利用 sinc 尾部界，在 $|\gamma|>2^{41}$ 的质量小于 $185/12884901888$。

保留绝对高度至多 $2^{41}$ 的正权纵标，设不同正纵标数为 $M$。把每个相位圆周等分成 $4096$ 格。两个整数倍 $\log2$ 的相位向量位于同一个乘积格时，其差 $m\log2$ 的保留相位距零至多一格。对前 $n$ 个整数倍，同格无序对至少 $(n^2/4096^M-n)/2$，每个差至多出现 $n$ 次，故良好正整数 $m$ 的下密度至少 $1/(2\cdot4096^M)$。负纵标由共轭共享此界。结合截尾与时偏，小延迟范数估计给出 $\|e^{ia}-1\|_2<69/40960$。于是点击率差超过连续锁相间隔的 $99\%$，并严格大于 $30789/716800$。

回归时滞的选择有实质作用。在 $s_1=s_2=\log5$、零时偏和独立耦合时，任意固定分析角的最佳间隔至多为 $|F(\log5)|^2/4$，只保留不到 $10/19$ 的理想锁相间隔。参见 [C.7.2 单路可见度的回归](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-rational-quarter-turn-parity)。具体可用的回归时滞以及交换控制的自守实现仍是开放问题。 [回归推导与有理界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7323605269)

先由终点读数反演两段推进，再从瞬时转向过渡到光滑操纵的时限。 [重逢中的标架输运与光滑转向](ch03-lorentz-reunion-and-smooth-steering.md)

## 有理钟速与分段次序的有符号矩

<a id="mirror-arc-rational-clock-dispersion"></a>

**[有理极小圆弧分配](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget)在每个时刻都满足平方和一。走完整条路后，两项平均读数在什么条件下仍满足同一个等式？** `MODEL` 采用书中的随行钟标定，取光速为一。令 $r=2\nu/(1+\nu^2)$ 为沿导轨的空间速率，$q=(1-\nu^2)/(1+\nu^2)$ 为钟速，其中 $0\le\nu\le1$。按实验室时长 $T$ 均匀抽样。设 $M=(Q,R)=(\tau/T,\ell/T)=\mathbb E(q,r)$，分别由沿途固有时与路程得到。

`ARGUED` 在两个独立均匀时刻读取参数 $u,v$。将有理分式通分，得到
$$
\Delta=1-Q^2-R^2
=2\,\mathbb E\frac{(u-v)^2}{(1+u^2)(1+v^2)}.
$$
这是两时刻单位圆读数的平均平方弦长的一半。故平均读数仍在单位圆上，当且仅当分配几乎处处恒定。还有 $\operatorname{Var}(\nu)\le\Delta\le4\operatorname{Var}(\nu)$：分母介于一与四，两次独立抽样的平方差均值是方差的两倍。用集中于一或零附近的两个不同有理值可分别逼近两端的系数。

若一条路先后使用两段，时长占比为 $p,1-p$，段内平均向量和亏量分别记为 $M_j,\Delta_j$。将两段合起来恰得
$$
\Delta=p\Delta_1+(1-p)\Delta_2+p(1-p)\|M_1-M_2\|^2 .
$$
末项可由两段的钟面读数与路程算出，是两段均值不同带来的额外亏量。若两段的均值均为 $(7/10,7/10)$，末项为零，合并后的亏量仍为 $1/50$。

<a id="mirror-arc-four-rates-endpoint-clock-match"></a>

**同一条导轨、同一实验室总时长、同一终点固有时，能由两套完全不同的[有理速率](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget)实现吗？** `MODEL` 在平直惯性实验室取总时长一、光速一，只固定两个端点事件，中途经过各处的时刻由速率调度决定。两钟从同一起点向前行进，瞬时读数 $(r,q)$ 分别为空间速率和固有时速率，满足 $r^2+q^2=1$。以下时间份额均按实验室时钟计。

| 路线 | 第一段 $(r,q)$ 与时间份额 | 第二段 $(r,q)$ 与时间份额 |
| --- | --- | --- |
| 甲 | $(5/13,12/13)$，$13/48$ | $(4/5,3/5)$，$35/48$ |
| 乙 | $(3/5,4/5)$，$35/48$ | $(12/13,5/13)$，$13/48$ |

`ARGUED` 对两行分别求加权和，路程与固有时都为 $11/16$，故两钟在同一导轨上同时到达同一点。若将同一个零点频率只耦合到总固有时，终点相位逐频相同。若另记速率平方的时间平均，甲比乙大 $7/520$。两路线异速的时间分布由此可以区分。

为何四个速率已经足够？若所有可能速率预先给定且至多有三个，则对应的三个不同圆点不共线。总时长、路程与固有时唯一决定这三点的时间份额。圆上四个不同点的四个时间份额只有三个独立线性约束，恰有一个可能的差分方向。表中的两行在这个方向上给出了非负、归一且支撑互不相交的具体解。时间份额本身仍容许重新排列分段。

<a id="mirror-arc-clock-spatial-signed-order-area"></a>

**[终点钟与路程](#mirror-arc-four-rates-endpoint-clock-match)相等时，怎样从沿途记录中读出两段的先后？** `MODEL` 在同一导轨上记累积路程 $X$ 和累积固有时 $\Theta$，均从零开始。在 $(X,\Theta)$ 读数平面记录有向面积 $A=\tfrac12\int(X\,d\Theta-\Theta\,dX)$。用直线弦把终点接回原点，这段弦在积分中贡献零。实验所需输入是随时间登记的两个读数。

`ARGUED` 若一段 $P$ 的终点读数向量为 $D_P$，再走 $Q$ 时须把第二段记录平移 $D_P$。因此
$$
A(PQ)=A(P)+A(Q)+\tfrac12\det(D_P,D_Q).
$$
对两个恒速段，每段自身的面积为零。互换次序保留总路程和总固有时，把面积变为相反数。例取两段 $(r,q)=(3/5,4/5),(4/5,3/5)$，各走半拍。两种顺序的终点均为 $(7/10,7/10)$，先慢后快的面积是 $-7/200$，先快后慢则是 $7/200$。以终点的线性和替代路径拼接时，丢失的正是这个有向行列式项。

<a id="mirror-arc-two-segment-shared-zero-covariance"></a>

**[快慢两段倒置](#mirror-arc-clock-spatial-signed-order-area)后，总固有时逐频相等。若观察者在半拍处切开，共用一个零点还能留下什么？** `MODEL` 两个半段的钟速分别为 $4/5,3/5$，两路的施行顺序相反。甲减乙的分段钟差为 $D_1=1/10,D_2=-1/10$。用同一带符号纵坐标 $\gamma$ 对这两个差值分别做带参考的相位测量，每段的正交分量读数 $Y_j$ 取 $\pm1$，其条件均值为 $\sin(g\gamma D_j)$。两件探针在给定 $\gamma$ 后独立制备。总路程和总固有时相同，合并路径的相对相位恒为一。

`ARGUED` 配对使两项单独的均值为零。共用纵坐标时，乘积的均值却是
$$
\mathbb E(Y_1Y_2)=-\mathbb E\sin^2(g\gamma/10)
=-\frac{1-F_\eta(g/5)}2 .
$$
若各段独立抽取零点，乘积均值为零。依[全谱显式公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)，共用零点的协方差在 $g=5\log2$ 遇到首个正素数折点，右导数减左导数为 $\eta\log2/(10Z\sqrt2)$。检验需要保留每次实验的两段配对记录；只留下两份独立的均值会丢失这项关联。

<a id="mirror-arc-palindrome-clock-order-moment"></a>

**两条路径若连[钟与路程的有向面积](#mirror-arc-clock-spatial-signed-order-area)都相同，还能记录什么？** `MODEL` 取一拍时长为一，使用 $a=(r,q)=(3/5,4/5)$ 与 $b=(4/5,3/5)$。甲依次走四分之一拍 $a$、半拍 $b$、四分之一拍 $a$；乙把 $a,b$ 全部交换。两条路每种速率各用半拍，终点都是 $(X,\Theta)=(7/10,7/10)$。两个速率调度都关于半拍对称，拼接行列式中每项都有一个倒序项，故有向面积均为零。

`ARGUED` 令 $U(t)=5[X(t)-\Theta(t)]$。实验室时间也能由 $t=5[X(t)+\Theta(t)]/7$ 复原。在甲上，$U'$ 在三段分别是 $-1,+1,-1$；乙上的值逐点取反。当场积累一个带时间权的数 $C=\int_0^1 t\,U(t)\,dt$。因为 $U(0)=U(1)=0$，分部积分给出
$$
C=-\tfrac12\int_0^1 t^2 U'(t)\,dt.
$$
甲的积分结果为 $C=1/32$，乙为 $-1/32$。所以总路程、总固有时、速率出现的时间份额与有向面积全都相同时，一个保留先后权重的沿途读数仍能分出两种调度。

<a id="mirror-arc-arbitrary-finite-clock-signature"></a>

**保留[有向面积及更高阶记录](#mirror-arc-palindrome-clock-order-moment)，读到某一固定阶就足以确定所有路径吗？** `MODEL` 时长一，以 $a=(3/5,4/5)$、$b=(4/5,3/5)$ 作为两种恒定的 $(r,q)$。第零对调度 $P_0,Q_0$ 各用一个设置 $a,b$。构造下一对时，各把原调度压入半拍且保持速率，按 $P_m Q_m$ 与 $Q_m P_m$ 拼接。记录由 $dX,d\Theta$ 依时序组成的各阶迭代积分；第零阶约定为一。

`ARGUED` 切分有序积分域可知，拼接的积分序列按张量乘法相乘。压入半拍使第 $j$ 阶分量乘 $2^{-j}$。若两序列 $S,T$ 至 $m$ 阶相同，则倒序拼接之差 $ST-TS=(S-T)(T-1)-(T-1)(S-T)$ 至 $m+1$ 阶都为零。归纳可知 $P_m,Q_m$ 在所有不高于 $m$ 阶的读数上一致。

要找到实际有别的下一项，取 $u=5(r-q)$，在 $P_m$ 的第 $j$ 个等长小格上它等于 $-(-1)^{b(j)}$，其中 $b(j)$ 为二进制一的个数。利用 $\sum_{j<2^m}(-1)^{b(j)}z^j=\prod_{k=0}^{m-1}(1-z^{2^k})$ 在 $z=1$ 处的 $m$ 重零点，逐格积分得到
$$
\int_0^1 t^m u_{P_m}(t)\,dt=(-1)^{m+1}m!\,2^{-m(m+3)/2}.
$$
$Q_m$ 给出相反数。这里 $dt=5(dX+d\Theta)/7$、$u\,dt=5(dX-d\Theta)$，故该积分是 $m+1$ 阶读数的线性组合。每给定一个有限读出阶数，都能用有理速率和二进制分点造出一对到该阶完全相同的走法。

## 换速次数有界时的时间矩

<a id="mirror-arc-bounded-switch-clock-moments"></a>

**若事先知道一拍最多换速 $s$ 次，[有限个矩](#mirror-arc-arbitrary-finite-clock-signature)能否辨认路径上的全部变速时刻？** `MODEL` 使用两种已知速率，令 $u(t)=5(r-q)\in\{-1,1\}$。容许任意实数切换时刻，忽略在单个分点的取值。观察者保留连续一组读数 $L_j=\int_0^1 t^j u(t)\,dt$。

`ARGUED` 两套不同调度之差在非零区间上的符号最多改变 $s$ 次。因为每从一种先后符号转到另一种，两套调度在这两个取样点之间都必须各换速至少一次。取一个至多 $s$ 次的实多项式，在每个变号间隙放一个根，并选定总符号，就能使其乘以差值后几乎处处非负且在正长度区间上为正。若两套记录的 $L_0,\dots,L_s$ 完全相同，这个积分却必须为零，矛盾。这些矩因此唯一确定整拍调度到几乎处处相等。

而只读 $L_0,\ldots,L_{s-1}$ 时，对 $s\ge1$ 可取分点 $t_j=[1-\cos(j\pi/(s+1))]/2$，在各段上交替使用正负号。令 $t=(1-\cos\theta)/2$，符号函数即 $\operatorname{sgn}\sin((s+1)\theta)$。对 $k<s$，$(1-\cos\theta)^k\sin\theta$ 只含频率不高于 $s$ 的正弦项，均与上述符号函数在 $[0,\pi]$ 上正交。故这套调度和它的反号调度在前 $s$ 个矩上全给零。两个瞬时速率均可取有理值，锐性例的换速时刻容许无理数。

## 所有半程安排的共端点钟记录

<a id="mirror-arc-all-half-route-clock-equivalence"></a>

**允许把半段沿第一轴的时间拆成许多段，所有共端点路线合起来还会漏掉什么？** `MODEL` 在[移动时间窗的终点钟](appendix-a-native-transverse-probe-resolution.md#mirror-arc-common-endpoint-clock-reconstruction)中保留相同的度规、速度和终点，允许任意连续的 $T$ 周期时程 $|d(t)|<1$。把第一轴使用的时段换成有限个区间的并 $S\subset[0,T]$，总长度恒为 $T/2$，其余时间沿第二轴行进。记钟率差为 $r=f_1-f_2$，两率之和在一周期的积分为 $H=\int_0^T(f_1+f_2)\,dt$。每条路线都有配对路线 $S^c$。

`ARGUED` 对各个拼接顺序，末钟的精确读数都是

$$
R(S)=\frac H2+\int_0^T\left(\mathbf1_S(t)-\frac12\right)r(t)\,dt .
$$

两种时程在所有这些路线上的读数逐一相等，当且仅当它们的 $H$ 相同且 $r$ 相差一个常数。加上互补路线的读数就得到 $H$。要比较时刻 $t,u$，取分别位于两处的等长度小区间 $I,J$，再在两者之外选相同的有限区间并 $E$ 使 $E\cup I$ 和 $E\cup J$ 的总长均为 $T/2$。相减后除以小区间长度，令长度趋零，得到 $r(t)-r(u)$。连续性给出端点的单侧值。反向判断由公式中权函数的积分为零直接得到。

即使没有规定半周反号，这里至多还剩两种完整的度规时程。选定 $t_0$，由各段交换确定 $r_0(t)=r(t)-r(t_0)$。设 $a=1-s^2$，则任意可行常数 $c$ 必满足

$$
H=\int_0^T\sqrt{4a-(r_0(t)+c)^2}\,dt .
$$

因为 $f_1^2+f_2^2=2a$，右侧就是正的两率之和的积分。可行 $c$ 落在一个区间内，上式右侧作为 $c$ 的函数严格凹，故同一高度至多有两个解。每个解唯一给出 $d=-r\sqrt{a-r^2/4}/s^2$。两种可能确能出现：恒定时程 $d=\delta$ 与 $d=-\delta$（$0<\delta<1$）使所有这些末钟逐一相同。在 $t_0$ 再读一次沿第一轴的瞬时钟率即可确定 $d(t_0)$ 和 $c$，从而恢复整段时程。

下一步将[共端点钟装在克利福德环面上](appendix-a-native-transverse-probe-resolution.md#mirror-arc-clifford-common-endpoint-clock-carrier)。

## 克利福德环面上的代数见证与短窗稳定性

<a id="mirror-arc-clifford-one-two-turns-clock-and-transport"></a>

**一条路线拐一次直角，另一条拐两次：同钟和同输运能否各自单独成立？** `MODEL` 使用[克利福德环面的两组坐标圆弧](appendix-a-native-transverse-probe-resolution.md#mirror-arc-clifford-common-endpoint-clock-carrier)，第一轴运行的时间集合分别取 $S_1=[0,T/2]$ 和 $S_2=[0,T/4]\cup[3T/4,T]$。第一条路线先走第一轴再走第二轴；第二条依次走第一、第二、第一轴。两轴对每一时刻的空间度规 $h_t$ 都正交，故这两条分段光滑路线在开时间段内分别有一次、两次直角转向。两者在相同的实验室时刻走到同一旋子；标准圆球霍普夫联络的积分也相同。

`ARGUED` 两个时序的差只发生在 $I=[T/4,T/2]$ 与 $J=[3T/4,T]$，各长 $h=T/4$。令 $a=1-s^2$、$g(v)=\sqrt{a-s^2v}-\sqrt{a+s^2v}$。第一条减第二条的固有时差为 $\int_I g(d)-\int_J g(d)$，度规所定联络积分之差为 $\sqrt2s(\int_I d-\int_J d)$。固定 $0<c<1$ 和 $0<\eta<\min(c,1-c)$，令 $J$ 上的时程为 $d(t)=c+\eta\sin(2\pi(t-3T/4)/h)$。

先令 $I$ 和其余时间上的 $d=c$。两区间的 $d$ 均值同为 $c$，所以度规联络给出相同的水平末端。因 $g$ 在 $(0,1)$ 上严格递减且严格凹，$J$ 上 $g(d)$ 的均值严格小于 $g(c)$。这一次，两只随身钟给出不同的读数。

再保留 $J$ 的时程，在 $I$ 上用常值 $c_*$，使 $g(c_*)$ 等于 $J$ 上 $g(d)$ 的均值。单调性及严格凹性保证恰有一个 $c<c_*<c+\eta$。在其余两个时间段连续连接 $c$ 与 $c_*$，使时程以 $T$ 为周期。这样两条路线严格同钟，却有非零的联络积分差 $\sqrt2 s h(c_*-c)$。取 $\sqrt2 s h\eta<2\pi$ 即可保证水平末端连模 $2\pi$ 也不同。这两种制备给出同一对正交转向路径上，固有时与所选输运各自独立的可检验条件。

<a id="mirror-arc-clifford-two-turn-algebraic-witness"></a>

**一次与两次直角转向的钟差、相位差，能给出带单位标定的精确数值吗？** `MODEL` 取[同一克利福德环面上的两条路线](#mirror-arc-clifford-one-two-turns-clock-and-transport)，用实验室时间单位标定 $T=4$、基准速度 $s=1/2$。两段不同的时间窗是 $I=[1,2]$ 与 $J=[3,4]$。在 $J$ 上，从 $d=1/2$ 匀速升至 $3/4$，再匀速降至 $1/4$，最后升回 $1/2$，三段斜率的绝对值均为一。于是 $d$ 在 $[1/4,3/4]$ 上的停留时间密度恒为二。定义 $g(v)=(\sqrt{3-v}-\sqrt{3+v})/2$。

`ARGUED` 对 $J$ 直接积分，钟率差的均值为

$$
m=2\int_{1/4}^{3/4}g(v)\,dv
=\frac{11\sqrt{11}+13\sqrt{13}-27-15\sqrt{15}}{12}.
$$

若 $I$ 上置 $d=1/2$，则两条路线的度规联络积分差为零，第一条减第二条的钟差为 $g(1/2)-m$。若 $I$ 上改置 $d=x_*=-2m\sqrt{3-m^2}$，则 $g(x_*)=m$，两只钟严格相同，联络积分差为 $(x_*-1/2)/\sqrt2$ 弧度。两种制备均可在 $[0,1]$ 和 $[2,3]$ 上作线性连接，使整个度规时程连续且首尾相接；这些连接段对路线间的两个差值都没有贡献。

`CERT` 将上述根式以 128 位区间算术求值，得到 $0.00013097<g(1/2)-m<0.00013099$，$0.50044893<x_*<0.50044896$，以及 $0.00031744<(x_*-1/2)/\sqrt2<0.00031747$。因此以已标定的绝对钟读数辨认第一种制备中的两条候选路线时，单次误差小于钟差的一半足以保证区分。对第二种制备使用有参照的水平相位读数，同一判据以相位差的一半为阈值。

<a id="mirror-arc-common-endpoint-phase-noise"></a>

**相位只有有限精度时，交换两段短圆弧能把局部时程读到多准？** `MODEL` 在[克利福德环面的水平输运](appendix-a-native-transverse-probe-resolution.md#mirror-arc-clifford-common-endpoint-clock-carrier)中，设 $d$ 在一个周期的时间圆上为 $L$-Lipschitz，$L>0$。用一次独立钟标定给出 $d(t_0)$ 的精确值。每条路线的水平末端相位有至多 $\delta$ 弧度的圆周误差。取分别以 $t,t_0$ 为中心的两个不相交时间窗 $I,J$，各长 $h$。选两条共端点路线，第一轴的时间集合仅交换 $I$ 与 $J$，总长度仍为 $T/2$。

`ARGUED` 选择相减的定向后，两条路线的真实相位差等于 $\sqrt2 s\int_I d-\sqrt2 s\int_J d$ 模 $2\pi$。因 $|d|<1$，在 $2\sqrt2s h+2\delta<\pi$ 时，主值可解出真实小角及至多 $2\delta$ 的读数误差。用相位差除以 $\sqrt2 s h$ 并加回 $d(t_0)$。每个居中窗的平均值和中心值之差至多是 $Lh/4$，故得到的 $d(t)$ 有绝对误差界

$$
\frac{\sqrt2\,\delta}{s h}+\frac{Lh}{2}.
$$

若 $h=(2\sqrt2\,\delta/(sL))^{1/2}$ 符合窗口分离、大小及解缠条件，此界成为 $2^{3/4}\sqrt{L\delta/s}$。它适用于固定的两个不同时间点和足够小的正角误差。

对这一测量协议，平方根阶无法被一个统一的更小阶替代。以零时程为参照，在远离 $t_0$ 处取一个峰高 $x$、两侧斜率绝对值 $L$ 的三角脉冲，底宽 $2x/L$、面积 $x^2/L$。对每条容许路线，其相位变化至多 $s x^2/(\sqrt2 L)$。取 $x=(2\sqrt2 L\delta/s)^{1/2}$，并令 $\delta$ 足够小使脉冲可容纳且 $x<1$。全部路线的两组相位读数逐一相距至多 $2\delta$，故可同时报告各对角度的中点。两种时程在 $t_0$ 的钟标定相同，在峰处却相差 $x$，任一估计器在其中一种情形有至少 $x/2$ 的误差。本下界使用全部水平相位与一次局部钟标定这组数据。

<a id="mirror-arc-clifford-clock-quadratic-invisibility"></a>

**共端点时钟与相位能唯一辨认时程时，有限精度能否统一保证辨认？** `MODEL` 对连续非恒定时程，钟与霍普夫相位的联合精确读数唯一确定时程。对于常值时程，读数保留正负歧义。 在[同一霍普夫纤维的联合读数](appendix-a-native-transverse-probe-resolution.md#mirror-arc-joint-clock-hopf-phase-history)中取 $u(t)=\cos(2\pi t/T)$。固定 $0<c<1$，比较两个光滑、非常数的度规时程 $d_\pm(t)=\pm c+\epsilon u(t)$，其中 $0<\epsilon<1-c$。仍用第一轴占半个总时长的所有有限区间并 $S$。记 $a=1-s^2$、$g(x)=\sqrt{a-s^2x}-\sqrt{a+s^2x}$，用钟读数的上确界差比较两种制备。

`ARGUED` 所有度规联络的末端相位在这两种制备间逐条相同，因为 $\int_0^T(2\mathbf1_S-1)\,dt=0$ 消掉了恒定差 $2c$。两轴钟率之和是 $d$ 的偶函数。由 $u(t+T/2)=-u(t)$，两制备的钟率之和在整个周期上的积分精确相等。因而每条路线的钟差等于 $\int_0^T(\mathbf1_S-1/2)[g(c+\epsilon u)+g(c-\epsilon u)]\,dt$。固定 $c,s,T$ 并令 $\epsilon\downarrow0$，方括号内的函数一致展开为 $2g(c)+g''(c)\epsilon^2 u^2+O(\epsilon^4)$。常数项被权函数消去；又因 $u^2=(1+\cos(4\pi t/T))/2$，有

$$
\sup_{|S|=T/2}|R_{d_+}(S)-R_{d_-}(S)|
 =\frac{T|g''(c)|}{2\pi}\epsilon^2+O(\epsilon^4).
$$

取 $\cos(4\pi t/T)>0$ 的时段即达到二阶项的最大值；这是容许的有限区间并。对 $c>0$ 有 $g''(c)<0$，故二阶系数非零。两种时程本身始终相差 $2c$。所以当允许非常数时程任意逼近常值时，全部精确记录的可辨识性并不给出统一的有限误差恢复界。在此例中相位通道完全重合，最灵敏的终点钟差只按变化振幅的平方出现。
