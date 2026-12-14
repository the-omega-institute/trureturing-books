# 原生门逐因子对半后的路径、时钟与平稳律

把一个原生双侧门的左右旋子各沿主值弧走一半，再照原样走一次，会保留什么？两步精确到达原来的有符号终点。第一步的算子是群中唯一的极小弧中点。可是对每条合法原边，第一步到达的状态都偏离圆球短弧中点，两段短弧合起来更长，原始对数钟读出的总时间反而更短。原因在于旋转固定了向量的一个分量。取弦中点时这个分量与转动分量的比例变了。

**平稳准备也随之改变。** 在有理单位球和全体有理射线上，新门的每个沟通类都可数无穷且稠密。对于逐点有限、严格正的 Borel 重叠权，能承载平稳历元概率的恰是总加权度有限的类。资格与有限的非负倾斜量无关。常权下没有一个类合格。我们将从重叠的分母读出一个权，使所有类都合格，并能在任一预先指定的倾斜量上恢复有理单位球原来的逐点高度律。

若以固定正增益将整条路径系于同一次零点抽样，要求所有零点共用一个权，两个可数载体上都没有独立的状态与零点乘积平稳律。但在有理单位球上，按重叠分配可逆边流，使初始状态与零点相关，就能在[指令历元同时保住原高度律和完整零点律](#ou-factor-half-margins)。固定下文的带址边流、零点律和增益后，这种缩放给出的[共用权在实际重叠上只差一个正倍数](appendix-h-native-weight-canonicality.md#ou-native-weight-ray)，所以各门址的抽取概率也随之确定。

**若换成在普通时间看一眼，看到的还是同一份分布吗？** 在每条边的整个用时内都读出指令的有符号起点，把所有路径按原始时长一起归一化，逐点高度律就必然改变。任取允许的权、零点准备和有限正增益，任意平稳相关性都无法消除这个差别。[相隔一步的两个状态](#ou-factor-half-global-clock)就能说明原因。平稳性限制了从 $1$ 走短时指令的概率，而在另一个状态，每条指令的用时都短于从 $1$ 出发的平均用时。

即使只看零点，也能分辨这两种抽样。在历元同时保有上述两个边缘的前提下，全局原始钟使[零点绝对高度的尾概率](#ou-factor-half-mark-clock)在每个充分高的门槛上都严格减小。门槛可随共用权而变。

这里从[原生路径的分块与有理球准备](appendix-h-native-reflection-and-elapsed-time.md#ou-native-pell-link-reflection-detail)出发，比较不同的单步指令。字母表和抽样约定属于 `MODEL`，下文结论均为模型内的手工推导 `ARGUED`。

## 同一门址的两个算子 {#ou-factor-half-operators}

在 Hamilton 四元数中记 $N(q)=q\bar q$，$q\cdot p=\operatorname{Re}(q\bar p)$。把纯虚部看作三维向量，则 $ab=-a\cdot b+a\times b$ 对纯虚 $a,b$ 成立。每个门址是有序对 $(\alpha,\beta)$，其中 $\alpha,\beta$ 都是纯虚四元数，各自在 $i,j,k$ 上的三个坐标独立取 $\pm1$，合计 $8^2=64$ 个门址。用单位因子对 $(l,r)$ 表示 $q\mapsto lq\bar r$。复合时两侧同序相乘。

对任一符号三元组 $\alpha$，置

$$
\begin{aligned}
u_\alpha&=(1+\alpha)/2,\\
v_\alpha&=(3+\alpha)/\sqrt{12},\\
A&=(u_\alpha,u_\beta),\\
M&=(v_\alpha,v_\beta).
\end{aligned}
$$

$A$ 是原门，$M$ 是提议的半步门。两套字母表分别使用，每套保留全部门址，后继重合时仍按门址计重数。由于 $\alpha^2=-3$，沿单位轴 $\alpha/\sqrt3$ 的两个因子角分别为 $\pi/3,\pi/6$，故 $v_\alpha^2=u_\alpha$ 且 $M^2=A$。两套的逆门址都是 $(-\alpha,-\beta)$。

逆门址翻转的是虚部。若同时把两个单位因子取负，作用不变，这正是 Spin 覆盖的核所给的歧义。事实上恒等作用在 $1$ 处要求 $l=r$，再与所有四元数交换便得 $l=r=\pm1$。只把一侧取负会反转输出的符号。

### 有理矩阵与提升

单位乘法保范数，因子从 $1$ 连续转来，故行列式为 $+1$。直接相乘得到

$$
\begin{aligned}
Aq&=(1+\alpha)q(1-\beta)/4,\\
Mq&=(3+\alpha)q(3-\beta)/12.
\end{aligned}
$$

矩阵及其转置都在 $\mathbb Z[1/6]$ 上，$A$ 只需二的幂作分母。单个 $v_\alpha$ 却是无理的。它所在的有理射线有范数平方类 $[12]=[3]$，两侧相乘时这两个类相消。$M$ 的两种 Spin 提升都没有有理单位因子。

保留三个不同的载体，即有符号实球 $S^3$，有理单位球 $Q=S^3\cap\mathbb Q^4$，以及[全部有理射线](appendix-a-actual-body-transport.md#ou-revolved-projective-reflection) $\mathcal R=\mathbb H_{\mathbb Q}^{\times}/\mathbb Q^\times$。$A,M$ 在三者上都是双射。对射线 $[P]$，$N(P)$ 模非零有理数平方的类不变。恰好类一有两种有理单位提升，例如 $[1+i]$ 属于类二。

对任一门 $T$，在射线上读 $P\cdot TP/N(P)$，与代表无关。任选一个实单位提升并一贯地作用下去，读到的正是这个带符号重叠。取绝对值或在终点重选符号都会改变规则。若已给定有限门字及整数输入，把初始提升乘以各步分母之积即可逐步清分母。这没有给出指令优先级或自动选门法。

### 矩阵的最小公分母

对四个基向量 $e=1,i,j,k$，将像右乘 $\bar e$ 只会作带符号的坐标置换。计算遂化为在 $1$ 处把 $\beta$ 换成 $\beta'=e\beta\bar e$，恰好走遍四种偶数次翻号。若 $\alpha,\beta'$ 有 $d$ 处不同，两个标量坐标分别为 $1-d/2,1-d/6$。记除数为 $D$，虚部分子为

$$
\begin{aligned}
&t(\alpha-\beta')-\alpha\times\beta',\\
&(t,D)=(1,4),(3,12).
\end{aligned}
$$

$d=0$ 时两个像都为 $1$。$d=2$ 时叉积在两处不同的坐标上各为 $\pm2$，另一处为零，故虚部分子都被四整除。奇数 $d$ 时各分子都是偶数。原三元组的 Hamming 距离为偶数时四列的 $d$ 为 $0,2,2,2$，为奇数时为 $1,1,1,3$，次序可变。标量坐标已要求达到以上分母界。因此 $(A,M)$ 的最小公分母分别为偶类的 $(1,3)$ 和奇类的 $(2,6)$。固定 $\alpha$ 后两类各有四种 $\beta$，故各占 32 个门址。

## 群中点、球面中点与弧体读数 {#ou-factor-half-midpoints}

### 固定平面与转动平面

取单位四元数 $d$ 使 $d\beta\bar d=\alpha$。绕轴旋转可把两条等长向量重合，后面还会给出归一化前的有理解。在坐标 $q=dy$ 下，两门都化为绕 $\beta/\sqrt3$ 轴的共轭。若 $e$ 是单位虚轴，$\cos t+e\sin t$ 的共轭固定 $1,e$。对垂直于轴的纯虚 $b$，由 $eb=-be$ 得像 $b\cos(2t)+eb\sin(2t)$。

因此有两个正交的实二维平面

$$
\begin{aligned}
V&=\{q:\alpha q=q\beta\},\\
W&=V^\perp=\{q:\alpha q=-q\beta\}.
\end{aligned}
$$

这里 $V$ 表示固定平面。两门在其上逐点不动。在 $W$ 上，若 $R$ 是相应方向的 $\pi/3$ 旋转，$A,M$ 分别作用为 $R^2,R$，因而阶为三和六。这也给出[原生门的平面分解](appendix-a-arc-body-transport.md#ou-body-retained-native-raw-limit)在逐因子对半时的变化。

按 [Spin 章的度量](ch15-s05-s03-spin-minimizing-arc-signs.md#ou-spin-setting) $\langle X,Y\rangle=-\operatorname{tr}(XY)/2$，$I,A$ 同属 $\mathrm{SO}(4)$ 且 $A$ 无特征值 $-1$，适用[极小对数的无割点情形](ch15-s05-s03-spin-minimizing-arc-signs.md#ou-spin-minimal-logarithms)。具体地，实斜对数与其指数交换，故保持这两个平面。在定向基下可取的频率为

$$
\begin{aligned}
&2\pi k,\\
&2\pi/3+2\pi j,\\
&k,j\in\mathbb Z.
\end{aligned}
$$

长度平方等于两频率的平方和，只在 $k=j=0$ 最小。最短弧长 $2\pi/3$，走到一半恰得 $M$。

从 $(1,1)$ 作[相干提升](ch15-s05-s03-spin-minimizing-arc-signs.md#ou-spin-clifford-lifts)，两因子各绕自己的轴走 $t\pi/3$，$0\le t\le1$。对纯虚生成元 $a,b$，可独立共轭使两方向都沿 $i$，零生成元任选方向。此时在 $\operatorname{span}(1,i)$ 与 $\operatorname{span}(j,k)$ 上的有向速度可取 $|a|-|b|,|a|+|b|$。拉回的速度平方即 $2(|a|^2+|b|^2)$，是乘积圆球度量下的两倍。

到指定两个因子的短弧长各为 $\pi/3$，到同时取负的因子则各为 $2\pi/3$。对两个分速组成的向量用积分三角不等式，各分路长度又不小于球面距离。两侧同步匀速走唯一短弧便取等，故两个提升距离为 $2\pi/3,4\pi/3$。极小弧没有另一种提升符号。

若只问代数平方根，$\mathrm{SO}(4)$ 中恰有 $M,-M,A^{-1},-A^{-1}$。任一根的提升平方是 $(u_\alpha,u_\beta)$ 或其同时负值。每个因子与自己的非实平方交换，故在相应轴的复平面中，只有一对互为负值的根。$u_\alpha$ 可取根 $v_\alpha$，而 $u_\alpha^3=-1$ 让 $-u_\alpha$ 可取根 $u_\alpha^{-1}$，右侧同理。商去同时负号后得到上述四个作用，在 $V,W$ 上即可区分。只有 $M$ 是极小弧中点。

### 圆球上实际经过哪一点

令单位状态 $q=f+n\in V\oplus W$，置 $x=|n|^2$，$y=Rn$，$p=Aq$，$h=Mq=f+y$。由两个旋转角及 $p=Mh$ 得

$$
\begin{aligned}
c&=q\cdot p=1-3x/2,\\
s&=q\cdot h=h\cdot p=1-x/2=(2+c)/3.
\end{aligned}
$$

$c\ge-1/2$ 保证端点不反足。从 $q$ 量极角，圆球线元平方是 $d\theta^2+\sin^2\theta\,d\Omega^2$。路径长度至少为极角变化量，取等要求极角单调且内部无横向运动。经过反足点已耗长至少 $\pi$。因此不同端点唯一确定短子午弧，相同端点则取常值。设 $\omega=\arccos c>0$，把 $p$ 沿 $q$ 和端点平面内垂直于 $q$ 的单位方向分解，得到匀速短弧

$$
\begin{aligned}
&\gamma(t)=\frac{\sin((1-t)\omega)q+\sin(t\omega)p}{\sin\omega},\\
&0\le t\le1.
\end{aligned}
$$

在 $W$ 上 $I+R^2=R$，故弦和为 $2f+y$。圆球中点 $m$ 满足

$$
\begin{aligned}
m&=\frac{q+p}{|q+p|}=\frac{2f+y}{\sqrt{4-3x}},\\
h\cdot m&=\frac{2-x}{\sqrt{4-3x}}>0.
\end{aligned}
$$

比较正交分量可见 $h=m$ 当且仅当 $x=0$ 或 $1$。前者路径恒定，后者群弧作用于 $q$ 确实走短大圆弧，但 $c=-1/2$。在 $0<x<1$ 时，群弧在状态空间画出圆心 $f\ne0$ 的小圆弧。甚至 $h\notin\operatorname{span}(q,p)$，因为在 $W$ 上用独立的 $n,R^2n$ 合成 $y=n+R^2n$ 要两个系数都为一，这会在 $V$ 上给出 $2f$。

若改为依次走 $q,h,p$ 之间的两段圆球短弧，总长为 $2\arccos s$。由

$$
\begin{aligned}
&2s^2-1-c=-x(1-x)/2,\\
&0\le 2\arccos s\le 2\pi/3
\end{aligned}
$$

及余弦在此区间严格递减，总长恰在 $0<x<1$ 时严格超过 $\arccos c$，两端取等。

### 尖端会抹去哪一种差别 {#ou-factor-half-body}

按[弧体边界公式](appendix-a-actual-body-transport.md#ou-revolved-projective-reflection)和[原生观测的注册约定](appendix-a-actual-body-transport.md#ou-boundary-native-observation)，将 $q=a+b$ 分成实部与虚部，逐点读取

$$
\widehat\rho(q)=\left(\frac{1+|b|-|a|}{2},
                          \frac{ab}{1+|a|+|b|}\right).
$$

第一坐标与 $a^2+|b|^2=1$ 确定两个模长。除尖端外，第二坐标把代表确定到反足对。过去尖端只有 $\pm1$，未来尖端包含所有纯虚单位。因为 $h\cdot m>0$，除相等之外只能在未来尖端合并。令 $f+y,2f+y$ 的实部同时为零便得到

$$
\begin{aligned}
&\widehat\rho(h)=\widehat\rho(m)\\
&\iff x\in\{0,1\}\ \text{or}\ \operatorname{Re} f=\operatorname{Re} y=0.
\end{aligned}
$$

对不同的 $q,p$，因二者不反足，读数相同也恰好要求二者都纯虚。每条移动的半步边同理。例如取 $\alpha=\beta=i+j+k$ 与 $q=(2i+2j+k)/3$。$A$ 的共轭循环置换三轴，故 $c=8/9$。此时原边合法，两个中点都是纯虚的。

再比较[逐段短弧](appendix-a-actual-body-transport.md#ou-boundary-native-literal-arc-pair)注册后的无参数迹。$x=0,1$ 时两条迹相同。$0<x<1$ 时，迹相同当且仅当 $q,h,p$ 全是纯虚的。充分性来自各段全塌到未来尖端。否则，至少一条非恒定折线段有非纯虚端点，含有一段避开两尖端的开弧。若迹相同，由普通纤维的反足性质，这一小段的提升都在原大圆平面中。取两点线性独立即迫使整条腿的大圆平面与原平面相同，从而包含 $h$，与上面的张成空间检验矛盾。

中点合并却不保证迹相同。取 $\alpha=-\beta=i+j+k$，此时 $V$ 是虚部中垂直于 $\alpha$ 的平面，$W=\operatorname{span}(1,\alpha)$。取

$$
\begin{aligned}
f&=(i-j)/2,\\
y&=\alpha/\sqrt6,\\
n&=R^{-1}y.
\end{aligned}
$$

$|f|^2=|n|^2=1/2$，$c=1/4$。两个中点都读作未来尖端，然而逆转 $\pi/3$ 后 $q=f+n$ 的实部非零，两迹不同。

### 度量和全局下降

在普通图中为注册选代表 $q=\cos\theta+\sin\theta\,v$，$0<\theta<\pi/2$，$v\in S^2$。用 $(\cos\theta+\sin\theta)^2-1=2\cos\theta\sin\theta$ 化简横向半径，得到

$$
\begin{aligned}
g_{\rm round}&=d\theta^2+\sin^2\theta\,g_{S^2},\\
g_{\rm body}&=\tfrac12 d\theta^2+r(\theta)^2g_{S^2},\\
r(\theta)&=(\cos\theta+\sin\theta-1)/2.
\end{aligned}
$$

轮廓第一坐标和 $r$ 的导数平方和为 $1/2$。又 $0<r<\sin\theta/2$，所以 $g_{\rm body}(\xi,\xi)=g_{\rm round}(\xi,\xi)/2$ 恰在角向分量为零时成立。

取[双方向大圆截面](appendix-a-arc-body-transport.md#ou-actual-body-holonomy-transport)的角坐标 $\varphi$。度量 $du^2+F(u)^2d\varphi^2$ 给出 $\Gamma^\varphi_{u\varphi}=F'/F$，故在正交单位标架内

$$
\nabla\partial_u=F'(u)\,d\varphi\, (F^{-1}\partial_\varphi).
$$

弧体取 $u=(\theta-\pi/4)/\sqrt2$，系数 $(\cos\theta-\sin\theta)/\sqrt2$ 严格小于圆球以 $\theta$ 为径向坐标时的 $\cos\theta$。这里注册的是球面上的点与路径，没有在弧体度量下重新极小化，也没有在尖端定义输运。群中点和注册重合均不足以推出弧体的 Levi-Civita 输运，实际的[法线联络](appendix-a-arc-body-transport.md#ou-body-normal-bilateral-rotor-transport)另有定义。

正交作用能在这个商上全局下降，当且仅当保持实轴。射影化后唯一含多点的纤维是纯虚射影平面。由单射性必须将其送入自身，等维性和正交性便要求保持实轴，反向也足够。因此 $l\bar r=\pm1$，两因子实部相同且为正，故只能 $l=r$。每套恰有八个这样的门址，均旋转方向、保持度量且固定两尖端。

在只取 $i,j$ 方向的纺锤体上，全局下降还要先保持其环境子空间，再保持其中的实轴。因而等因子共轭还须保持 $k$ 轴。绕立方体对角线转 $\pi/3$ 或 $2\pi/3$ 只有旋转轴这一条实不变直线，故两套均无这样的门址。逐点读取仍然可用。

## 有理边界与严格锐角钟 {#ou-factor-half-clock}

对任一有理代表 $P$，圆球中点射线是 $[P+AP]$。这个有理向量非零，其范数平方为 $N(P)(2+2c)$，故有理单位提升存在当且仅当该数为有理平方。特别地，若 $q\in Q$，要检验的是 $4-3x=2+2c$。相比之下 $Mq$ 总在 $Q$ 中。

### 哪些边界能在有理单位球上达到

若三元组的 Hamming 距离为偶数，取轴向单位 $t\in\{\pm1,\pm i,\pm j,\pm k\}$ 作偶数次翻号，可使 $t\beta t^{-1}=\alpha$。若距离为奇数，先以 $1+i$ 共轭，将 $(b_1,b_2,b_3)$ 变成 $(b_1,-b_3,b_2)$，翻转符号乘积，再作偶数次翻号。这样 $N(t)$ 在两种情形下分别为一和二。

于是 $V=t\operatorname{span}_{\mathbb R}(1,\beta)$，有理范数型为 $N(t)(a^2+3b^2)$。基有理且正交，故有理向量的系数及有理输入的正交投影都是有理的。对 $W$ 用 $-\beta$ 做同样的构造，两种比例因子一和二互换。

非零 $a^2+3b^2$ 的二进赋值必为偶数。从两系数中提出共同的二的幂并清去奇分母，使两整数至少有一个奇数。若恰有一个奇数则和为奇数，若都是奇数则和为 $4\bmod 8$。由此可判定三个边界。

- $x=0$ 要求 $Q$ 交 $V$，恰在偶类成立。$x=1$ 要求 $Q$ 交 $W$，恰在奇类成立。两者都可用范数为一的上述 $t$ 实现。
- $c=0$ 即 $x=2/3$，要求 $N(f)=1/3$，在 $Q$ 上只容许偶类。此时在两平面各取系数 $(a,b)=(0,1/3)$，得到范数平方 $1/3,2/3$。
- 全部有理射线在两类中都能达到三个边界。两平面本身都有有理基，奇类的正交例可在归一化前分别取范数平方 $2,4$，即系数 $(1,0),(2,0)$。

实球上 $x$ 走遍 $[0,1]$。两个有理载体也都能进入每个开子区间，因为纯虚有理 $b$ 给出的 $(1-|b|^2+2b)/(1+|b|^2)$ 稠密于球面，实参数版覆盖除 $-1$ 外的整个球面。

### 两次经过同一门址

严格守卫始终是 $0<q\cdot Tq<1$，只对合法边赋时。$x=0$ 时两个作用都不动，均被排除。$0<x<2/3$ 时 $A$ 合法。$x=2/3$ 时 $c=0$，其后 $c<0$ 直至 $x=1$ 时的 $-1/2$，原门都禁用。两个同址 $M$ 步却在整个 $0<x\le1$ 上合法，因为第一步保持 $x$，且 $1/2\le s<1$。

在共同合法域内，按[原始圆弧钟](appendix-a-arc-body-transport.md#ou-body-raw-clock-marked-suspension)逐段用 $\tau=-\log(\text{overlap})$ 的时间匀角速走有符号短弧。第一段在 $-\log s$ 到达 $h=Mq$，正值两步用时的一半。第二段在 $-2\log s$ 到达 $p=Aq$。尽管折线路径严格更长，却有

$$
\begin{aligned}
s^2-c&=x(2+x)/4,\\
\tau_A-\tau_{MM}&=\log(s^2/c)>0.
\end{aligned}
$$

形式上的零差只在不动边界出现，那里没有指令。$x\downarrow0$ 时由 $-\log(1-t)/t\to1$ 得 $\tau_{MM}/\tau_A\to2/3$。$x\uparrow2/3$ 时两步用时趋于 $2\log(3/2)$，原步用时发散，比值趋于零。若仅作几何比较，真正平分圆球短弧的两段重叠之积为 $(1+c)/2$，由长度比较式知它还大于 $s^2$，所以对数总用时更短。

### 手算检验

取 $q=1$，$\alpha=i+j+k$，$\beta=-i+j+k$。逐项乘得

$$
\begin{aligned}
p&=\frac{1+i+j-k}{2},\\
h&=\frac{5+3i+j-k}{6},\\
m&=\frac{3+i+j-k}{\sqrt{12}}.
\end{aligned}
$$

$\tau_A=\log2$，$\tau_{MM}=2\log(6/5)$，且 $m\notin Q$。偶类也能给出无理中点。取 $\alpha=\beta=i+j+k$ 与 $q=(3+4i)/5$，则 $c=9/25$，$2+2c=68/25$。

两类中也都有通过平方检验的合法混合点。按上面的有理基给 $f,n$ 依次取下列系数。

- 偶类取 $(27,4)/45,(24,4)/45$。范数平方依次为 $777/2025,1248/2025$，$4-3x=(22/15)^2$。
- 奇类取 $(9,1)/15,(3,4)/15$。范数平方依次为 $168/225,57/225$，$4-3x=(9/5)^2$。

每对范数平方和为一且 $0<x<2/3$，因此有理中点的存在仍不使第一步走到它。

## 从生成群到合法门字 {#ou-factor-half-words}

### 原生群与半步群

记 $H$ 为 24 个 Hurwitz 单位，即八个轴向单位 $Q_8$ 与十六个坐标全为 $\pm1/2$ 的单位，令 $G=(H\times H)/\{\pm(1,1)\}$。原门生成 $G$。事实上 $s_0=(1+i+j+k)/2$ 共轭时循环置换三轴，$s_0^3=-1$，故 $Q_8s_0^j$，$0\le j\le2$，正好给出三个陪集。固定一侧取两个门之比可在另一侧单独实现 $u_\alpha\bar u_{\alpha'}$。取 $s_0,-i s_0$ 得 $i$，循环得到 $j,k$。取 $s_0,\bar s_0$ 得 $s_0^2$，再用 $-1$ 便可生成 $s_0$。左右两侧都能如此生成。

[原生锐角词可达性](appendix-a-actual-body-transport.md#ou-boundary-full-acute-orbits)对任意有符号单位种子、同一严格守卫及允许四坐标自由变化的中间态，给出恰为 $Gq$ 的合法终点。这里的假设完全相同，因矩阵保有理性也适用于 $Q$，并可投影到射线。下文另证半步的可达性。

令 $L=\langle v_\alpha\rangle\subset S^3$，$L_0,L_1$ 分别由偶长、奇长的因子词给出。逆元本身是字母。偶长积的坐标有理，奇长积的坐标为有理数除以 $\sqrt3$ 且至少有一个非零，故奇偶性定义良好。在覆盖群中生成的子群恰为

$$
(L_0\times L_0)\ \cup\ (L_1\times L_1).
$$

的确两侧词长相同，反过来同奇偶时可用逆元对将短词补到等长，再逐位配对。平方已给出原门，故此群含 $H\times H$。商去同时中心负号所得的作用群记为 $\Gamma$。

### 两个独立的圆

为用[单侧圆的稠密性方法](appendix-a-arc-body-transport.md#ou-body-single-dense-bilateral-gate)，固定另一侧来实现 $v_\alpha\bar v_{\alpha'}$。分别取符号对 $(+++, +--)$ 与 $(++-, +-+)$，得到

$$
\begin{aligned}
&(2+j+2k)/3,\\
&(2+2j-k)/3.
\end{aligned}
$$

相乘时除以 12 前实部为 $9+\alpha\cdot\alpha'$，虚部为 $3(\alpha-\alpha')-\alpha\times\alpha'$。两轴垂直。在各自轴的复平面中，单位数与其逆之和为 $4/3$。若有有限阶 $r>0$，这个数就满足首一整系数方程 $T_r(X)-2=0$，因为各次幂与其逆之和满足

$$
\begin{aligned}
T_0&=2,\\
T_1&=X,\\
T_{r+1}&=XT_r-T_{r-1}.
\end{aligned}
$$

有理根必为整数，故两转角与 $\pi$ 之比都无理。把一周分成任意多等份，总能找到两个不同的幂落在同一份内，取差得任意小的正转角。其整数倍能逼近任意角，故闭包含整圆。

若 $e,b$ 是两条正交单位虚轴，在 $\mathbb C_e+\mathbb C_e b$ 中

$$
\exp(eu)\exp(bv)\exp(ew)
=e^{e(u+w)}\cos v+e^{e(u-w)}\sin v\,b.
$$

两个相位可独立指定，两个模长由 $0\le v\le\pi/2$ 给出，零分量也包括在内。因此两圆生成单位球。左右独立，覆盖群中的闭包为 $\mathrm{Spin}(4)$，作用闭包为 $\mathrm{SO}(4)$。满射性也可直接看出。对任意特殊正交作用，先左乘单位四元数将 $1$ 的像送回 $1$，余下的作用在虚部是三维旋转，有一条固定轴，垂直平面上的旋转由前面的共轭公式给出。

### 逐步合法地实现算子

从任意有符号种子出发，包括空字，合法终点恰为 $\Gamma q$。因为 $M$ 的每个非不动步骤都合法，为证明终点可达，在任意群字中跳过当下不动的步骤即可。反向包含显然。但跳步可能改变算子本身。

要保住整个算子，对纯左比使用从右向左作用的

$$
M_{\alpha,\beta}M_{\alpha',\beta}^{-1}.
$$

终点 $q'$ 与 $\beta$ 无关。第一步不动要求 $\alpha'q=q\beta$，至多排除一种 $\beta$。第二步不动等价于其逆固定终点，要求 $\alpha q'=q'\beta$，又至多排除一种。八种里必有可用者。纯右比用共同左侧，起点与终点各至多排除一种。逆因子也是字母，每个偶长词可两两配成比，所以所有偶对都可从指定种子逐步合法实现。奇对先走任一移动字母，再从新点实现目标右乘首字母之逆所得的偶对。移动字母总存在，因为固定一侧至多有一个伙伴使它不动。这是在选门字，转移字母表仍然完整。

群可数，闭包传递，故每个有符号轨道可数无穷且稠密于实球，射影轨道 $\Gamma[P]$ 稠密于实射影空间。$(-1,1)\in H\times H$ 使反足点互通。但有理点并不传递。从 $1$ 出发坐标始终在 $\mathbb Z[1/6]$，连 $(3+4i)/5$ 的射线也达不到，因为单位代表只有相反的两个。

### 不会在有限时间内走完无穷多步

沿用[有限等距族的论证](appendix-a-arc-body-transport.md#ou-body-acute-dense-extension)。若总用时有限，步长弦 $\sqrt{2(1-e^{-\tau})}$ 趋零。由球面紧性取聚点。在聚点附近，每个不固定该点的字母的位移都有共同正下界，因为只有有限个字母。足够晚进入该小球后只能用固定聚点的字母，等距性使到聚点的距离恒定，故留在球内。既然该点是聚点，恒距只能为零，下一步便违反守卫。若所有字母都固定聚点，从起点就有恒距结论。此证对两套都成立，逆门址给出双侧门字向后的结论，射线用一致提升即可。

## 给定重叠权时的平稳概率 {#ou-factor-half-degree}

### 哪一种两步转移

固定逐点有限、严格正的 Borel 函数 $w:(0,1)\to(0,\infty)$ 和有限 $z\ge0$。分别对两套字母表记门址 $a$ 的作用为 $T_a$，用一致单位提升写 $u_a(q)=q\cdot T_aq$。置

$$
\begin{aligned}
b_z(q,a)&=
\begin{cases}
w(u_a(q))u_a(q)^z & 0<u_a(q)<1,\\
0 & \text{otherwise},
\end{cases}\\
D_z(q)&=\sum_a b_z(q,a),\\
K_z(q,a)&=b_z(q,a)/D_z(q).
\end{aligned}
$$

守卫外不求 $w$ 的值。每行都有合法原门。确实，取 $Aq\bar q$ 的标量部得 $c=(1+\alpha\cdot\operatorname{Ad}_q\beta)/4$，其中 $\operatorname{Ad}_q b=qb\bar q$。固定 $\alpha$，令 $\beta$ 逐位跟随 $\operatorname{Ad}_{\bar q}\alpha$ 的符号，零位任选。点积为正且由 Cauchy–Schwarz 不超过三。若为三，两向量重合，翻转 $\beta$ 的一位使点积为一。故总能取到 $0<c<1$，同址半步也合法。有限字母表于是给出可测的 $0<D_z(q)<\infty$。

在可数载体或单条轨道上写

$$
\begin{aligned}
C_z(q,r)&=\sum_{a:T_aq=r}b_z(q,a),\\
P_z(q,r)&=C_z(q,r)/D_z(q).
\end{aligned}
$$

实球上每行就是按 $K_z(q,a)$ 加权的后继点质量之和。等距性与逆门址配对保持守卫、重叠、时长和重数，故 $C_z$ 对称，射线上也成立。

按原核抽取一个门址，指定在该址连走两个半步，仍到达同一有符号终点 $p=Aq$。对每条合法原边，分别取原步用时的一半和两步总用时的一半。此时，原短弧上的有符号状态是 $m$，两步路径上的则是 $h=Mq\ne m$。即使这两点在弧体上都读作未来尖端，两步的总用时也严格短于原步。

若两次用独立随机数按各自当下的 $M$ 行抽样，合法一步后再抽到其逆的概率严格正，所以 $P_{M,z}^2$ 处处有正对角元。$P_{A,z}$ 的对角元却全为零，回到反足点也过不了守卫。[链路反射正性中的分块](appendix-h-native-reflection-and-elapsed-time.md#ou-native-pell-link-reflection-detail)用的是原转移 $P_{A,z}^2$，保留两次原抽样。

### 原来的逐点准备

$G$ 的共轭置换原门址，因为 Hurwitz 共轭在虚部由偶数次翻号和循环置换生成。整个重叠直方图以及 $D_z$ 在每条有限 $G$ 轨道上恒定，故对称性给出轨道内均匀平稳律。[有理单位球的原准备](appendix-h-native-reflection-and-elapsed-time.md#ou-native-pell-link-reflection-detail)在每一点给出

$$
\begin{aligned}
\mu(q)&=h(Gq)^{-6}/Z,\\
Z&=\sum_{q\in Q}h(Gq)^{-6}.
\end{aligned}
$$

这里 $h(Gq)$ 是轨道中能达到的最小正公共坐标分母。高度为 $h$ 的轨道至多 $(2h+1)^4$ 条，因为能各取一个不同的分子向量。每条至多 $24^2/2=288$ 点，与 $\sum h^{-2}$ 比较得 $0<Z<\infty$。因此 $\mu$ 对所有原倾斜核平稳，高度没有进入 $b_z$。

两个可数载体上都不存在对整个 $\Gamma$ 不变的概率，否则每个无穷轨道上各点质量相同。但对一个转移核平稳只要求每点流入等于流出。

### 总度判据与两种支撑

以下用 $M$。从给定起点走任意有限合法词的概率是有限个正数之积，[合法可达性](#ou-factor-half-words)遂给出全部闭不可约类 $C$。这里的闭指没有概率流向类外。置

$$
\begin{aligned}
&S_C(z)=\sum_{q\in C}D_z(q),\\
&2^{-z}D_0(q)\le D_z(q)\le D_0(q).
\end{aligned}
$$

界来自 $1/2\le s<1$。于是总度有限与否与有限 $z\ge0$ 无关。类上存在平稳概率当且仅当 $S_C(0)<\infty$。此时唯一的类内平稳概率为

$$
\pi_{C,z}(q)=D_z(q)/S_C(z)\quad(q\in C),
$$

类外延拓为零。所有平稳概率恰为这些概率的任意概率混合。

证明沿用[加权计数与严格凹性](appendix-a-arc-body-transport.md#ou-body-rational-epoch-obstruction)，并包括有限总度时的唯一性。由电导对称性，$m_z(q)=D_z(q)$ 是不变测度，每个原子有限且正。设 $\pi$ 为类上的任一平稳概率，令

$$
\begin{aligned}
f(q)&=\pi(q)/m_z(q),\\
R(y,x)&=m_z(x)P_z(x,y)/m_z(y).
\end{aligned}
$$

不变性使 $R$ 每行和为一，$P_z$ 的行归一化给出 $m_zR=m_z$，平稳性给出 $Rf=f$。严格凹函数 $\phi(t)=t/(1+t)$ 在 $t\ge0$ 时满足 $0\le\phi(t)\le t$，故 $\phi(f)$ 对 $m_z$ 的积分至多一。Jensen 给出 $R\phi(f)\le\phi(f)$，Tonelli 和不变性使两边积分相等且有限。每个原子质量都正，故逐点取等。严格凹性使每条正概率边两端的 $f$ 相等，不可约性使 $f$ 恒定。归一化即得判据和唯一性，无须预设 $\pi$ 可逆。反之有限总度可直接归一化，且所得律可逆。因类可数且类间无边，对每个正质量类归一化限制就得到上述混合分类。

只要有一个合格类便有平稳概率。若要求**可数载体上每个状态的质量都正**，则须且只须所有类合格且各分到正质量。若问**继承拓扑下的全支撑**，单个合格类的平稳律已经足够，因为每个非空相对开集都遇到该稠密类，其中各点的质量都正。

$w=1$ 时每点 $D_z\ge2^{-z}$，故每个无穷类的总度都无穷。合法半步重叠上的权有统一正下界也一样。一般权不必满足此界。[65 与 66 地址的障碍](appendix-a-arc-body-transport.md#ou-body-rational-epoch-obstruction)靠一个无理旋转字母给出无穷多个具有同一正边权的状态。每个 $M$ 却只有六阶。稠密性本身无法判定总度，下面从分母直接计算。

## 在一个指定倾斜量上恢复高度律 {#ou-factor-half-height}

对给定 $w,z$，$\mu$ 在 $Q$ 上对半步核平稳，当且仅当 $h(Gq)^6D_z(q)$ 在每条 $\Gamma$ 轨道上分别为常数。必要性来自 $\mu$ 处处为正及类内唯一性。反过来，每类上的 $D_z$ 是 $\mu$ 的有限正倍数，故类内总度也有限。要用重叠实现这个判据，先看高度中哪些素因子真会随半步变动。

### 去掉分母中的二

写 $q=P/d$，其中 $d$ 是最小正分母。$N(P)=d^2$，整数四元数 $P$ 本原，因为分子各坐标若有公共素因子，它也整除 $d$。$G$ 的矩阵及其逆都只有二的幂分母，在任一奇素数处，分母指数正反向都不能增大，故保持不变。

若 $d$ 偶，由平方模四及本原性，四个分子坐标必全奇。模八的平方和为四，所以 $d$ 中恰有一个因子二。取坐标全为 $\pm1$ 的 $B$ 使 $B\equiv\bar P\pmod4$，则 $BP\equiv d^2\equiv0\pmod4$。左乘 Hurwitz 单位 $B/2$ 后 $BP/(2d)$ 可消去这个二。因此

$$
\begin{aligned}
h(Gq)&=d_0\,3^n,\\
n&=\nu_3(d),\\
d_0&=d/(2^{\nu_2(d)}3^n).
\end{aligned}
$$

$\nu_p$ 表示素数指数，对非零有理数用分子指数减分母指数。$d_0$ 在 $\Gamma q$ 上恒定，因两方向的矩阵都在 $\mathbb Z[1/6]$ 上。

### 从重叠读出三进层数

先对任一有理射线选本原整数代表 $P$。记 $N=N(P)$，$j=\nu_3(N)$，$g=P\beta\bar P$ 为纯虚向量。由 $Mq\bar q$ 的标量部与范数乘法，

$$
\begin{aligned}
s&=\frac{9N+\alpha\cdot g}{12N},\\
|g|^2&=3N^2,\\
e(s)&=\max(0,-\nu_3(s)).
\end{aligned}
$$

先把 $s=1$ 也计入 64 个位置。把左三元组换成其负值将 $s$ 换成 $3/2-s$，所以不动位置和 $s=1/2$ 的位置一一配对，两者都在 $e=0$ 层。

**零层。** $j=0$ 时 $P$ 模三可逆，故 $g$ 模三非零但平方范数为零。每个非零平方同余于一，所以三个坐标都非零。固定 $\beta$，只有与 $g$ 模三同号或整体反号的两个 $\alpha$ 使点积被三整除，给出 $e=0$。其余六个点积为模三单位，给出 $e=1$。共计 16 与 48 个位置。

**正层。** $j\ge1$ 时由本原性与范数同余，$P$ 恰有三个坐标模三非零。左乘一个轴向单位可将零剩余放在标量位。这只把 $g$ 作轴向共轭，在点积中相当于置换左三元组，故不改直方图。写 $P=\delta+3B$，其中 $\delta$ 为纯虚符号三元组，$B$ 为整数四元数。

若 $\beta\ne\pm\delta$，则

$$
g\equiv 2(\delta\cdot\beta)\delta-3\beta\pmod3
$$

是 $\delta$ 的非零倍数。若 $\beta=\delta$，展开式首项为 $3\delta$，两交叉项借 $\delta^2=-3$ 合为 $9(B-\bar B)$。故 $\beta=\pm\delta$ 时 $g\equiv\pm3\delta\pmod9$。称等于 $\pm\delta$ 的一侧为对齐。置 $k=\mathbf1_{\{\beta=\pm\delta\}}$，则

$$
\begin{aligned}
Y&=g/3^k\in\mathbb Z^3,\\
Y&\equiv t\delta\pmod3,\\
t&=\pm1,\\
\nu_3(|Y|^2)&=1+2j-2k.
\end{aligned}
$$

左侧未对齐时 $\alpha\cdot Y$ 为模三单位。左侧对齐时，点积可被三整除，且在 $9\mid |Y|^2$ 时赋值恰为一。事实上写 $Y=t\delta+3X$，则

$$
\begin{aligned}
0&\equiv3+6t\,\delta\cdot X\pmod9,\\
\delta\cdot X&\equiv t\pmod3.
\end{aligned}
$$

于是 $\delta\cdot Y=3(t+\delta\cdot X)$ 不能被九整除。

$j\ge2$ 时上述范数条件总成立，$\alpha\cdot g$ 的赋值就是对齐侧数。它小于 $\nu_3(9N)=j+2$，而分母赋值为 $j+1$。两侧分别有两种对齐、六种未对齐的选择，故得下表。

| 对齐侧数 | 位置数 | $e(s)$ |
| --- | --- | --- |
| 0 | $6^2=36$ | $j+1$ |
| 1 | $2\cdot6\cdot2=24$ | $j$ |
| 2 | $2^2=4$ | $j-1$ |

此时 $e(s)\ge1$，所有位置都合法。$j=1$ 时，剔除不动位置之前表仍成立。$k=0$ 时范数论证仍适用。$k=1$ 且左侧未对齐时，点积 $\alpha\cdot g$ 的赋值为一。若两侧都对齐，点积至少被九整除，已足以得到 $e=0$，无需排除进一步相消。此时不动位置仍与 $1/2$ 配对。这一奇层出现在全体射线上，在 $Q$ 上则不出现。

### 补偿不动位置

对 $1/2\le s<1$ 的有理重叠，取

$$
F(s)=
\begin{cases}
27^{-e(s)} & e(s)\ge1,\\
74/9 & e(s)=0,\ s\ne1/2,\\
148/9 & s=1/2.
\end{cases}
$$

在 $(0,1)$ 其余各处取一。可数点修改给出逐点有限严格正的 Borel 权。记 $D_F$ 为其零倾斜合法行和。零层中 $1/2$ 的双倍权恰好补回与它配对的被排除位置，禁用边自身仍为零权。因此

$$
\begin{aligned}
j=0:\quad D_F&=48/27+16(74/9)=400/3,\\
j\ge2:\quad D_F&=(36/27+24+4\cdot27)27^{-j}\\
&=(400/3)27^{-j}.
\end{aligned}
$$

在 $Q$ 上 $j=2n$，故在每个类 $C$ 上

$$
\begin{aligned}
D_F(q)&=(400/3)3^{-6n},\\
\mu(q)&=c_C D_F(q),\\
c_C&=\frac{d_0^{-6}}{(400/3)Z}.
\end{aligned}
$$

每给定一个有限 $z_*\ge0$，取一个固定权 $w(s)=F(s)s^{-z_*}$，在 $z=z_*$ 时就恢复 $\mu$。类常数 $c_C$ 只用于准备。保持这个权而改变有限倾斜量时，每个类仍合格，归一化度分布却未必保持。

### 全体射线上的可和性

对同一个 $F$，每条有理射线轨道的总度也有限。将本原 $P$ 施以 $M$，在二、三以外的每个素数处仍是局部整数向量，至少一个坐标是单位，否则用同样局部整的逆矩阵就与本原性矛盾。因此重新本原化只会让 $N$ 改变二、三的因子。又 $\nu_2(N)\le2$，因为奇坐标有一个或三个时 $N$ 为奇数，有两个时 $N\equiv2\pmod4$，有四个时 $N\equiv4\pmod8$。

故固定类内有 $N\le B_C3^j$，其中 $B_C$ 有限。四个整数坐标的绝对值各不超过 $\sqrt{B_C3^j}$，每层至多 $O_C(3^{2j})$ 个代表。头两层有限，其上每行质量为 $(400/3)3^{-3j}$，总和由 $\sum 3^{-j}$ 控制。这给出所有类在任一有限倾斜下的可和性，也适用于上述补偿了 $z_*$ 的权，因为 $s^{-z_*}\le2^{z_*}$。原 $\mu$ 只定义在 $Q$ 上，其投影只见范数平方类一。

## 整条路径只抽一次零点 {#ou-factor-half-product}

### 保留符号与解析重数

经典 RH [@thm-ou-ch03-imported-rh] 在这里给出的算术输入是每个非平凡零点形如 $1/2+i\gamma_\ell$。同一高度按解析重数逐次编号，正负两侧各自保留。Dirichlet 级数的系数为实数，故由解析延拓有 $\zeta(\bar s)=\overline{\zeta(s)}$。共轭处的局部展开逐项共轭，零点阶数相同。

还须排除 $\gamma_\ell=0$。在 $\operatorname{Re}s>1$ 将偶数项分出，得到

$$
(1-2^{1-s})\zeta(s)
=\sum_{j\ge1}\big((2j-1)^{-s}-(2j)^{-s}\big).
$$

每个括号等于 $\int_{2j-1}^{2j}s x^{-s-1}\,dx$。在 $\operatorname{Re}s>0$ 的任一紧集上，取 $\operatorname{Re}s\ge\sigma>0$ 和 $|s|\le B$，各项的模就至多为 $B(2j-1)^{-1-\sigma}$。因此级数局部一致收敛，等式由解析延拓在这个半平面去掉 $s=1$ 后仍成立。在 $s=1/2$ 各项严格为正，左侧因子 $1-\sqrt2$ 非零，故 $\zeta(1/2)\ne0$。

沿用 [C.7 的泊松准备](ch03-s04-poisson-preparations-and-clock-readouts.md)，对原实中心 $u_0$ 和宽度 $a>0$，每个出现项 $\ell$ 的质量为

$$
\begin{aligned}
b_\ell&=\frac{a}{a^2+(u_0-\gamma_\ell)^2},\\
p_\ell&=\frac{b_\ell}{\sum_j b_j}.
\end{aligned}
$$

若原准备混合多个中心，就混合各自已经归一化的律。这里使用[完整标记的正绝对高度](appendix-a-arc-body-transport.md#ou-body-real-epoch-preparation)，$0<|\gamma_\ell|<\infty$。支撑无界与归一化另由[右闭计数式 (9) 与 (10)](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-premises)得到。其经典输入是 Brent、Platt 与 Trudgian 的 *Accurate estimation of sums over zeros of the Riemann zeta-function*（2021，[10.1090/mcom/3652](https://doi.org/10.1090/mcom/3652)，[arXiv:2009.13791v1](https://arxiv.org/pdf/2009.13791v1) §2 式 (4) 至 (6)）。按重数计入高度至 $T$ 的所有正高度出现项，有

$$
N_+(T)=\frac{T}{2\pi}\left(\log\frac{T}{2\pi}-1\right)
       +\frac78+O(\log T)\qquad(T\to\infty).
$$

具体说，所引计数式在端点处计半。把它用在 $T-1$ 和 $T+1$，所得两数夹住 $N_+(T)$，即使 $T$ 处有重零点也包括其全部重数。主项的导数是 $\log(T/(2\pi))/(2\pi)$，移动一个单位只改变 $O(\log T)$。这就给出上式。每个有界区间内只有有限多项，而 $N_+(T)$ 随 $T\to\infty$ 趋于无穷，故两侧出现项合成可数集，绝对高度无界。

对整数 $n\ge0$，当 $2^n>2|u_0|$ 时，由共轭配对，$2^n\le|\gamma_\ell|<2^{n+1}$ 内至多有 $2N_+(2^{n+1})=O((n+1)2^n)$ 项。每项都有 $|u_0-\gamma_\ell|>2^{n-1}$，故 $b_\ell\le4a\,2^{-2n}$。有限首段与 $\sum_{n\ge0}(n+1)2^{-n}<\infty$ 给出有限且正的分母。

各 $b_\ell$ 对准备参数连续，分母是可数个非负可测函数之和，故每个 $p_\ell$ 可测。对原准备指定的概率混合，先在每个分量内归一化，再积分。Tonelli 允许将对出现项的求和移到积分内，故混合后总质量仍为一。每项在每个分量中都严格为正，积分后也严格为正。

固定有限增益 $\kappa>0$，置 $z_\ell=\kappa|\gamma_\ell|$。按[持久耦合](appendix-h-native-reflection-and-elapsed-time.md#ou-same-tilt-zero-reflection-detail)只抽一次 $\ell$，以后每步都保持它，使用同一个 $w$ 下的 $K_{z_\ell}$。条件核只看绝对高度，故[原生后验](appendix-h-native-reflection-and-elapsed-time.md#ou-native-persistent-posterior-detail)可以合计同一绝对高度的概率。这里的标记 $\ell$ 仍逐项保留符号与出现编号。

### 条件律的完整分类

在平稳方程中，标记 $\ell$ 的切片只从自身流入，且 $p_\ell>0$。故联合律平稳当且仅当逐个条件状态律平稳。记 $\mathcal C_*=\{C:S_C(0)<\infty\}$。在任一个可数载体上，半步核的全部答案为

$$
\begin{aligned}
\Pi(q,\ell)&=p_\ell\sum_{C\in\mathcal C_*}a_{\ell C}\pi_{C,z_\ell}(q),\\
a_{\ell C}&\ge0,\\
\sum_{C\in\mathcal C_*}a_{\ell C}&=1.
\end{aligned}
$$

存在性恰等于这个共同的类集非空。权 $F$ 与常权一给出相反答案。这里用到的只有每项质量为正、总和为一和逐项有限的倾斜量，无须高度矩。

### 一个固定的度比为何不可能

原门对每个倾斜量都保持 $\mu$，故保持 $\mu\otimes p$。对半步门，在两个可数载体上，任取一个共同的允许权 $w$，**没有任何状态律能与这个完整标记律独立且联合平稳**。

假设存在这样的乘积律。固定一个状态质量为正的类 $C$ 和其中一点 $q$。该类的归一化限制对每个 $\ell$ 都必须等于 $\pi_{C,z_\ell}$，在类中处处为正。因此类内任意两点的质量比都必须与 $\ell$ 无关。

$q$ 行的最大合法重叠 $s_*(q)$ 因门址有限而严格小于一。固定一个门址，在其不动圆附近，$s=1-x/2$ 落入 $(s_*(q),1)$ 的点构成非空开集，射线上也如此。由同类稠密性，可固定 $r\in C$ 在此开集中，记该重叠为 $s'$。只取这一项作分子下界，便有

$$
\frac{D_z(r)}{D_z(q)}\ge
\frac{w(s')}{D_0(q)}\left(\frac{s'}{s_*(q)}\right)^z .
$$

前因子固定、有限且正。沿支撑中一列 $z_\ell\to\infty$，右边发散，与同一个有限质量比矛盾。不需要 $w$ 在不同重叠之间有任何一致的界，也没有用无穷倾斜的核。

在 $Q$ 上可以直接看到这个差别。在 $1$ 处按距离 $0,1,2,3$ 分组，剔除前重叠 $1,5/6,2/3,1/2$ 的重数分别是 $8,24,24,8$。取[前例](#ou-factor-half-clock) $h=(5+3i+j-k)/6$ 和 $\beta=-i+j+k$。右因子与 $\beta$ 交换，左因子绕 $\alpha$ 转 $\pi/3$，故 $\operatorname{Ad}_h\beta=(-i-j+5k)/3$。与 $-i-j+k$ 配对给出 $s'=17/18$。于是 $D_z(h)/D_z(1)$ 至少按正常数乘 $(17/15)^z$ 增长，而 $\mu(h)/\mu(1)=3^{-6}$。只有一个有效倾斜量时，包括另行考虑的零倾斜，则适用[指定倾斜量的构造](#ou-factor-half-height)。

## 同时保留两个边缘 {#ou-factor-half-margins}

现在放松独立性，仍要求一次抽样、同一个权和指令历元上的两个精确边缘。若 $w,\kappa,p$ 都已指定，则在 $Q$ 上还要使状态边缘为 $\mu$，充要条件是每个类都合格，且能选取[条件分类](#ou-factor-half-product)中的概率系数，使每类逐点满足

$$
\sum_\ell p_\ell a_{\ell C}\frac{D_{z_\ell}(q)}{S_C(z_\ell)}=\mu(q)
\qquad(q\in C).
$$

必要性来自 $\mu>0$ 及求状态边缘，充分性来自将这些系数代回联合律。常权一不满足。对每个给定的 $p,\kappa$，我们先固定由高度律构造的带址边流，再求一张把它分给各零点出现项的缩放表。这样既能实现两个边缘，又能问这份分配是否依赖求表时所取的有限矩形。

### 按重叠拆分可逆边流

先用[高度恒等式](#ou-factor-half-height)构造合法有向带址边上的概率

$$
\begin{aligned}
L(q,a)&=c_{C(q)}F(s_a(q)),\\
s_a(q)&=q\cdot M_a q,
\end{aligned}
$$

其中 $C(q)$ 是 $q$ 所在的类，非法边上 $L=0$。起点边缘是 $\mu$，反转边并换成逆门址保持类与重叠，故保持 $L$。令 $I$ 为 $Q$ 上所有实际达到的合法重叠组成的可数集，$r_s$ 为 $L$ 给重叠 $s$ 的总质量，每个 $r_s>0$。

希望在保持这份边流的同时把零点分给各重叠。由于每行条件权必须包含 $s^{z_\ell}$，我们求行边缘 $r$、列边缘 $p$ 的表

$$
\begin{aligned}
T_{s\ell}&=A_s B_\ell J_{s\ell},\\
J_{s\ell}&=s^{z_\ell}>0,
\end{aligned}
$$

其中 $A_s,B_\ell$ 是有限正数。这个缩放无需 $J$ 有统一正下界。

### 从有限矩形到可数表

用递增的非空有限集分别穷竭行列，各自将 $r,p$ 的限制归一到一。对每个有限矩形，具有这两边缘的非负表组成非空紧集，因为每格在 $[0,1]$ 内、约束闭且边缘乘积表严格正。在其上极小化

$$
\sum_{s,\ell} X_{s\ell}\log(X_{s\ell}/J_{s\ell}),
$$

约定零处连续延拓为零。若极小表有零格，向乘积表移动比例 $t\downarrow0$，原零格的总变化为 $c t\log t+O(t)$，其中 $c>0$ 是乘积表在这些格上的质量。原正格只改变 $O(t)$，总值严格下降，矛盾。因此极小表处处正。

在任一二乘二矩形的两个对角格同时加同一小量，另两格减去它。正负两个方向都可行，一阶导数必为零。四个常数项抵消，$\log(X_{s\ell}/J_{s\ell})$ 的交错和为零。取指数得逐格商 $X/J$ 的每个二阶子式都为零。

将有限表在矩形外补零。按可数格逐次在 $[0,1]$ 中取收敛子列，再取对角子列 $X^{(n)}$，逐格极限记为 $T$。固定任一有限列集 $E$，因被保留的列边缘总质量趋于一，充分大时每一行都有

$$
\sum_{\ell\notin E} X^{(n)}_{s\ell}\le 2\sum_{\ell\notin E}p_\ell .
$$

有限部分和可逐项过极限，再取尾内有限部分和的上确界，故同一尾界对 $T$ 成立。有限表的第 $s$ 行和趋于 $r_s$，先对 $E$ 内的和取极限，再令 $E$ 穷竭列集，尾界趋零，得到 $\sum_\ell T_{s\ell}=r_s$。反过来，对有限行集 $D$，每列在 $D$ 外的质量最终至多 $2\sum_{s\notin D}r_s$。同样取有限部分和极限和上确界，再让 $D$ 穷竭行集，得 $\sum_s T_{s\ell}=p_\ell$。

每个固定矩形最终都在截取范围内，四个固定的 $J$ 值均正，故子式等式传到 $U=T/J$。若有一个零格，其行、列因各自边缘为正，各有一个正格。用这三个格组成矩形，子式等式会令两个正商的乘积为零，矛盾。故 $U$ 逐格有限且正。任选基准格 $(s_0,\ell_0)$，令

$$
\begin{aligned}
A_s&=U_{s\ell_0},\\
B_\ell&=U_{s_0\ell}/U_{s_0\ell_0}.
\end{aligned}
$$

子式等式给出 $U_{s\ell}=A_sB_\ell$，行或列只有一个时此式也直接成立。至此只用了一条子列。事实上，两张缩放表的差在每行每列的和都为零，用有界严格递增函数比较因子之比，就能迫使每格差也为零。由此可证，行列无论以怎样的相对速度穷竭，[补零后的整列有限表都依全变差收敛到同一张表](appendix-h-native-weight-canonicality.md#ou-native-weight-limit)。

### 从表恢复一套共同的转移权

取

$$
w(s)=
\begin{cases}
F(s)A_s/r_s & s\in I,\\
1 & s\in(0,1)\setminus I.
\end{cases}
$$

这又是可数点修改，逐点有限、正且 Borel 可测。在合法边上定义带标记的边概率，令 $s=s_a(q)$，则

$$
\begin{aligned}
E(q,a,\ell)&=L(q,a)\frac{T_{s\ell}}{r_s}\\
&=c_{C(q)}B_\ell w(s)s^{z_\ell}.
\end{aligned}
$$

对出现项求和，由行边缘恢复 $L$，故起点边缘是 $\mu$。按重叠归组对边求和，每组贡献 $T_{s\ell}$，故列边缘给出 $p_\ell$。所有重排都只涉及非负项。同一标记下反转边保持各因子，所以起点律 $\Pi(q,\ell)=\sum_a E(q,a,\ell)$ 也等于终点律。给定 $q,\ell$，行归一化消去 $c_{C(q)}B_\ell$，恰得 $K_{z_\ell}$。

实际准备先按 $p$ 抽一次 $\ell$，再按 $\Pi(q,\ell)/p_\ell$ 抽 $q$，此后始终保持该标记。拆分边流只在构造初始平稳律时使用。两个边缘都精确，保留全部符号和重数，不截断、不重抽。由度比障碍，此联合律必相关。核有反足对称性，所以还可推到有单位有理提升的射线上。

## 从指令历元到普通时间 {#ou-factor-half-suspension}

在指令交界处，每条被抽到的边记一次。若连续记录当前指令的起点，用时长一倍的边就在记录中多占一倍时间。能否利用状态与零点的相关性，恰好抵消这种时长偏置？

**全局原始钟下的高度律障碍。** 在有符号有理单位球 $Q$ 上，取[完整的持久零点律](#ou-factor-half-product) $p$。实中心任意，宽度为正，也允许将各中心的律分别归一化后再混合。任取固定增益 $0<\kappa<\infty$ 和一个共用的、逐点有限且严格正的 Borel 重叠权 $w$。使用全部 64 个有序半步门址及其重数，按[半步核](#ou-factor-half-degree) $K_{z_\ell}$ 抽样，$z_\ell=\kappa|\gamma_\ell|$。记满足 $0<s_a(q)<1$ 的门址集为 $\mathcal A(q)$，仅对其中的门址取 $\tau(q,a)=-\log s_a(q)$。

设 $\Pi(q,\ell)\ge0$ 是任一边缘为 $\mu,p$ 的平稳历元联合律。在 $0\le v<\tau(q,a)$ 内始终读出起点 $q$，到右端点改读下一条边的起点。对整个历元律作一次全局时长偏置后，**起点边缘必定不同于 $\mu$**，因而两个边缘不可能同时保留。这里容许[全部类混合](#ou-factor-half-margins)的系数 $a_{\ell C}$ 随标记变化，包括零系数和联合律中的零格。这个读数不沿球面弧插值，也不给指令添加等待时间。

### 两种归一化

先对任一标记边缘为 $p$ 的平稳历元律写出悬挂。给定 $q,\ell$，由核算出平均用时 $t_\ell(q)$。再对给定标记下的起点取平均，得到 $m_\ell$。最后对标记取平均，得到全局均值 $T$（与缩放表 $T_{s\ell}$ 区分）。

$$
\begin{aligned}
t_\ell(q)&=\sum_{a\in\mathcal A(q)}K_{z_\ell}(q,a)\tau(q,a),\\
m_\ell&=\frac{1}{p_\ell}\sum_q\Pi(q,\ell)t_\ell(q),\\
T&=\sum_\ell p_\ell m_\ell\\
 &=\sum_{q,\ell}\Pi(q,\ell)t_\ell(q).
\end{aligned}
$$

每条合法边有 $0<\tau\le\log2$，等号 $\tau=\log2$ 恰在 $s=1/2$ 取得。不动位置 $s=1$ 已由守卫排除。故三个均值都在 $(0,\log2]$ 内，求和非负，可用 Tonelli 换序，无须零点高度矩。若 $T=\log2$，就必须几乎必然只走重叠为 $1/2$ 的边。起点律为 $\mu$ 时，$1$ 有正质量，那里还有重叠为 $5/6,2/3$ 的合法门址，在每个标记下都以正概率抽到，故 $T<\log2$。

令 $\mathcal Q$ 为平稳双侧带址链律，$\mathcal Q_\ell$ 为给定 $\ell$ 的条件链律。具体地，在任一有限指令区间的左端按 $\Pi$ 取状态和标记，逐步乘上门址概率，按 $q\mapsto M_a q$ 更新，标记不变。对末步求和用行归一化，对首步求和用平稳性，所得有限维律相容。各坐标空间可数，故由 Kolmogorov 扩张定理得到双侧律。有限维律与起始编号无关，故链律在历元移位下不变。标记持久且 $p_\ell>0$，条件律也有此性质。

由类内度公式及逆门址配对，每个条件律都可逆，混合类也保持详细平衡。配合[双向不爆炸](#ou-factor-half-words)，这正满足[带标记原始钟悬挂](appendix-a-arc-body-transport.md#ou-body-raw-clock-marked-suspension)的条件。

记 $\tau_0$ 为当前边时长。给定 $\ell$，按 $\tau_0/m_\ell$ 偏置整条链，再在当前边均匀取年龄 $v$。均匀密度中的 $1/\tau_0$ 消去偏置中的 $\tau_0$，所得测度为

$$
\begin{aligned}
&\mathcal Q_\ell(d\omega)\,\frac{dv}{m_\ell},\\
&0\le v<\tau_0(\omega).
\end{aligned}
$$

逐出现项归一后按 $p_\ell$ 混合，每个条件概率都积分为一，故保留 $p$。若先混合历元律，再用 $\tau_0/T$ 偏置整条链并均匀取年龄，得到的是全局悬挂

$$
\mathcal Q(d\omega)\,\frac{dv}{T},
\qquad 0\le v<\tau_0(\omega).
$$

两种准备都在普通时间平稳。记 $\sigma$ 为向下一条边的移位，以 $S_0=0$ 和 $S_{n+1}-S_n=\tau_0\circ\sigma^n$ 定义所有整数 $n$ 的交界时刻。双向不爆炸保证 $[S_n,S_{n+1})$ 恰把实轴分割一次。将时间平移 $h$，对任一非负可测观测量，按 $v+h$ 所在的区间拆开积分。在第 $n$ 项中换元

$$
\begin{aligned}
\omega'&=\sigma^n\omega,\\
v'&=v+h-S_n(\omega).
\end{aligned}
$$

链律移位不变，每条路径上年龄的 Lebesgue 测度平移不变。新年龄在 $[0,\tau_0(\omega'))$ 内。由各段时长相加，$S_j(\omega')=S_{j+n}(\omega)-S_n(\omega)$，故旧年龄的限制变成

$$
v'-h\in[S_{-n}(\omega'),S_{1-n}(\omega')).
$$

用 Tonelli 对 $n$ 求和，每个 $v'-h$ 恰被计一次，交界点也一样。这就恢复了全局悬挂的原积分。对 $\mathcal Q_\ell,m_\ell$ 同样成立，再混合即可。这里用不到跳跃强度的矩，也不对保持起点的空间读数断言时间可逆性。

### 全局悬挂的两个边缘

现在取历元边缘为 $\mu,p$ 的任意 $\Pi$。在全局悬挂中，先在每条合法边上对年龄积分，再对门址求和。读到起点 $q$ 与标记 $\ell$ 的联合概率为

$$
\begin{aligned}
\rho(q,\ell)
 &=\frac{\Pi(q,\ell)}{T}
   \sum_{a\in\mathcal A(q)}K_{z_\ell}(q,a)\int_0^{\tau(q,a)}dv\\
 &=\frac{\Pi(q,\ell)t_\ell(q)}{T}.
\end{aligned}
$$

记 $d(q)$ 为在历元已知起点是 $q$ 时的平均用时。按行、列分别求和得到

$$
\begin{aligned}
d(q)&=\frac{1}{\mu(q)}\sum_\ell\Pi(q,\ell)t_\ell(q),\\
\sum_\ell\rho(q,\ell)&=\mu(q)\frac{d(q)}{T},\\
\sum_q\rho(q,\ell)&=p_\ell\frac{m_\ell}{T}.
\end{aligned}
$$

由于 $\mu(q),p_\ell$ 逐项为正，保留起点律恰要求每个 $q$ 都有 $d(q)=T$。保留标记律恰要求每个 $\ell$ 都有 $m_\ell=T$，因为 $T=\sum_j p_jm_j$，这等价于支撑上各标记均值相同。零格在偏置后仍为零，全程无须除以 $\Pi(q,\ell)$，也没有要求 $\rho=\Pi$。

### 为什么全局时钟必改变高度律 {#ou-factor-half-global-clock}

只看第一个条件。把起点为 $q$、门址为 $a$ 的历元概率对标记求和，记所得边流为

$$
\Phi(q,a)=\sum_\ell\Pi(q,\ell)K_{z_\ell}(q,a).
$$

行归一化给出流出量，平稳性给出流入量。各项非负，用 Tonelli 合并标记得

$$
\begin{aligned}
\sum_a\Phi(q,a)&=\mu(q),\\
\sum_{q,a:\,M_aq=r}\Phi(q,a)
 &=\sum_\ell\Pi(r,\ell)=\mu(r).
\end{aligned}
$$

因此每条边的流量都不超过终点的总流入量。即使几个门址通向同一点，每个门址仍各占和中的一项。于是

$$
\begin{aligned}
\Phi(q,a)&\le\mu(M_aq),\\
d(q)&=\sum_{a\in\mathcal A(q)}\frac{\Phi(q,a)}{\mu(q)}\tau(q,a).
\end{aligned}
$$

隐去标记后，起点序列是否仍为 Markov 链对这两式没有影响。

**从 $1$ 出发，短时指令能分到多少概率？** 若两符号三元组有 $k$ 处不同，则 $s_a(1)=1-k/6$，有 $8\binom{3}{k}$ 个门址。剔除八个不动位置后，重叠 $5/6,2/3,1/2$ 依次占 $24,24,8$ 个位置。最后一组用满 $\log2$。

前两组的终点 $r=M_a1$ 的实部就是相应的重叠，既约分母含因子三。由[高度计算](#ou-factor-half-height)可知，$G$ 的矩阵及其逆都只有二的幂分母。若 $Gr$ 中有一点的分母不含三，逆变换就会让 $r$ 的分母也不含三。因此 $h(Gr)\ge3$，而 $h(G1)=1$。按逐点高度律，前两组的每个门址都满足

$$
\frac{\Phi(1,a)}{\mu(1)}
\le\frac{\mu(r)}{\mu(1)}
\le 3^{-6}=\frac1{729}.
$$

一次用时比 $\log2$ 少了 $\log(2s)$，在 $s=1/2$ 时差额为零。即使前两组每个门址都取到流量上界，平均差额仍满足

$$
\begin{aligned}
\log2-d(1)
 &\le\frac{24}{729}\left(\log\frac53+\log\frac43\right)\\
 &<\frac8{243}<\frac1{28}<\log\frac{28}{27}.
\end{aligned}
$$

对 $x>0$，在 $[0,x]$ 上积分 $1/(1+t)$ 得 $x/(1+x)<\log(1+x)<x$。在 $2/3,1/3$ 处用上界，在 $1/27$ 处用下界，中间用 $8\cdot28=224<243$。于是 $d(1)>\log2-\log(28/27)=\log(27/14)$。

**走一步后，最长的指令能用多久？** 取 $(\alpha,\beta)=(+++,--+)$。直接相乘得

$$
q_* = M_a1=\frac{8+4i+8j}{12}=\frac{2+i+2j}{3}.
$$

其范数为一，重叠为 $2/3$，这一步合法。在 $q_*$ 重新考察全部门址。取 $P=2+i+2j$，则 $N(P)=9$。写 $P=2+u$，用四元数乘法和[重叠公式](#ou-factor-half-height)得

$$
\begin{aligned}
g=P\beta\bar P
 &=(4-|u|^2)\beta+2(u\cdot\beta)u+4u\times\beta\\
 &=\begin{pmatrix}
 1&4&8\\
 4&7&-4\\
 -8&4&-1
 \end{pmatrix}\beta,\\
s_a(q_*)&=\frac{81+\alpha\cdot g}{108}.
\end{aligned}
$$

将右三元组取负只会使 $g$ 取负，故只需算首位为正的四组。

| $\beta$ | $g$ | $\|g\|_1$ |
| --- | --- | --- |
| $+++$ | $(13,7,-5)$ | $25$ |
| $++-$ | $(-3,15,-3)$ | $21$ |
| $+-+$ | $(5,-7,-13)$ | $25$ |
| $+--$ | $(-11,1,-11)$ | $23$ |

对每个 $\beta$，八种 $\alpha$ 中逐位取反号或同号就能使点积达到 $-\|g\|_1$ 或 $\|g\|_1$。所以全部 64 个门址的重叠都满足

$$
\frac{14}{27}=\frac{81-25}{108}
\le s_a(q_*)\le\frac{81+25}{108}=\frac{53}{54}.
$$

两端都能达到，所有位置都合法。最长用时为 $\log(27/14)$，故

$$
d(q_*)\le\log(27/14)<d(1).
$$

左边取等要求从 $q_*$ 出发的全部流量都落在最小重叠上。因 $\mu(q_*)>0$，至少有一个标记在该点有正联合质量。它给每个合法门址正概率，包括重叠更大的门址，故此处实际也是严格不等式。

两点都带正质量，甚至在同一个沟通类内。它们的平均用时不可能同为 $T$。

左边的弱不等式已经足够。因此结论适用于这些合法边上任何流入量和流出量逐点都等于 $\mu$ 的非负带址边流。将每条边的质量乘以原时长，再按总质量归一，起点律必然改变。即便单独固定一个有限非负倾斜量（包括零），在历元恢复 $\mu$ 后也一样。这里无须像证明[独立乘积障碍](#ou-factor-half-product)时那样取一列趋于无穷的有限倾斜量。

### 只读零点标记能看出差别吗 {#ou-factor-half-mark-clock}

起点的比较只用到了行均值 $d(q)$。现在单独看列均值 $m_\ell$，不再对普通时间的起点律提出要求。仍取本节的完整持久零点准备、有限正增益和任一允许的共用权 $w$。对每个历元边缘为 $\mu,p$ 的平稳联合律 $\Pi$，令 $\rho_{\rm mark}(\ell)=\sum_q\rho(q,\ell)$。存在可依赖于 $w$ 的有限 $y_0>0$，使每个有限 $y\ge y_0$ 都满足

$$
\begin{aligned}
E_y&=\{\ell:\kappa|\gamma_\ell|\ge y\},\\
\rho_{\rm mark}(E_y)&=\frac1T\sum_{\ell\in E_y}p_\ell m_\ell
<p(E_y).
\end{aligned}
$$

所以只保留标记律也做不到。比较的是尾部总质量，不能据此逐项比较各个高处的出现项。关键在于高处的标记可以分配到不同的沟通类。[尾概率不等式的证明](appendix-h-native-mark-tails.md#ou-mark-tail-law)先在每个类内比较尾部与全类的平均用时，再用[高度计数和底层方向](appendix-h-native-mark-tails.md#ou-mark-tail-gap)控制除有限多个类以外的全部类。由此得到尾部的平均用时严格小于 $T$。

若沿用逐标记归一的悬挂，混合后自然保留 $p$。只有一个有效倾斜量时，包括零增益，指定倾斜量的乘积准备让各列用时均值相同，[全局归一也保留标记](appendix-h-native-mark-tails.md#ou-mark-tail-boundary)。这与起点律必变相容。

**若还能读出当前指令的完整时长呢？** 仍用全局原始钟。设读数为带符号、计重数的出现项 $\ell$ 与完整时长 $r$。对年龄积分使每条边的历元质量乘上 $r/T$。用 $1/r$ 给读数加权，再除以权的均值，就能[恢复整个历元标记律](appendix-h-native-mark-tails.md#ou-mark-duration-recovery)，无须知道 $m_\ell$ 或 $T$。短指令的权可以任意大，但逐点高度律给出[统一的均方误差界](appendix-h-native-mark-tails.md#ou-mark-duration-risk)。从同一平稳悬挂独立读 $N\ge1$ 次，估计事先选定的有界复值标记函数 $f$ 的历元均值，均方误差至多为 $45(\log 2)\|f\|_\infty^2/N$。校正读数并不改变原始钟下的尾概率。

**若完整时长只能向上取整呢？** 预先固定 $0<\epsilon\le\log 2$，只报告 $(\ell,u)$，其中 $u=\epsilon\lceil r/\epsilon\rceil$。落在同一格的两条边可能有不同的实际用时。用 $1/u$ 加权后，每条边还留下因子 $r/u$。即使第一格中的这个比值可以任意小，[高度给出的倒数矩](appendix-h-native-mark-tails.md#ou-mark-duration-moment)仍能控制各格合计损失的质量。归一后，[总体标记律与 $p$ 的全变差距离](appendix-h-native-mark-tails.md#ou-mark-rounded-loss)小于 $45\epsilon/(4+45\epsilon)$。

当 $\epsilon=\log 2$ 时，权全相等，仍会看到上面的严格尾差。要恢复 $p$，可以逐渐缩小格宽。对同一平稳悬挂的独立副本各读一次，[用读数计算的比值](appendix-h-native-mark-tails.md#ou-mark-rounded-recovery)在原均方误差上界上只需加 $4\|f\|_\infty^2(45\epsilon/(4+45\epsilon))^2$。[抽样次数趋于无穷与格宽趋零](appendix-h-native-mark-tails.md#ou-mark-rounded-limits)可按任意相对速度进行。整个过程中，全局悬挂都用实际的 $r$ 计时。

### 实球准备与几何比较的范围

另在实球上取 $w=1$。对 Haar 概率 $m$，密度 $D_z/\int D_z\,dm$ 由 $2^{-z}\le D_z\le64$ 可归一。按[实球的逆门址换元](appendix-a-arc-body-transport.md#ou-body-real-epoch-preparation)，每个保测作用与其逆配对给出可逆性。由传递性和球面的无穷性，Haar 单点质量为零，因此这份准备给 $Q$ 零质量。[固定原始钟的增量限制](appendix-a-arc-body-transport.md#ou-body-fixed-raw-clock-path-boundary)与[变化的 70 地址极限](appendix-a-arc-body-transport.md#ou-body-retained-native-raw-limit)各有自己的字母表。后者保留原门，另加缩小的单侧旋子并指定实准备与增益，不能移用来证明这里的有理过程保持不变。

回到[群弧中点的应用](ch15-s05-s03-spin-minimizing-arc-signs.md#ou-spin-factor-halving)。一条合法原边就能分辨两种过程。即使注册在尖端抹去差别，原始用时仍然不同。正交变换与端点正交 $c=0$ 是两个条件，后者恰被原守卫排除。这里没有重标时间、插入等待或更换提升符号。这个比较不能决定一般的正交一次与正交两次是否物理等价，也没有选定物理准备、增益、权、时钟认同或主联络，四项零拟合推导仍待完成。
