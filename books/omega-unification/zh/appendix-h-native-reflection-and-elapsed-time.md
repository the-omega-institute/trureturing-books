# H.2.1 原生圆弧路径的反射正性与真实用时

## 两步原生圆弧路径的链路反射正性 {#ou-native-pell-link-reflection-detail}

`MODEL` 考虑[原生壳计算](appendix-a-rational-orthogonal-gates.md#ou-native-integral-clock-gap)中的 96 状态有理单位 Pell 轨道。记 $H$ 为 24 个 Hurwitz 单位。奇数模整数前缀作用群 $K$ 由 $q\mapsto Aq\bar B$ 构成，其中 $A,B\in H$ 且 $A\bar B\in Q_8$，将 $(A,B)$ 与 $(-A,-B)$ 认同。等价地，它是置换奇偶性及符号奇偶性均为偶的 96 个带符号坐标置换。$K$ 自由地作用于该轨道。32 个整数原生地址的左右符号三元组 Hamming 距离为偶数，其作用的坐标置换是三轮换。这个字母表含其逆，并在 $K$ 的共轭下保持。

固定原始锐角内积 $u\in(0,N)$ 的任一正函数 $w$，令合法指令边 $X\to gX$ 的权重为 $w(X\cdot gX)$，剔除内积不在 $(0,N)$ 的边。例如对数圆弧钟 $-\log(u/N)$ 给出实参数 $\beta\ge0$ 的 Boltzmann 权重 $(u/N)^\beta$。按重数纳入每个可用地址及其逆。令 $A(X,Y)$ 为所有将 $X$ 送到 $Y$ 的地址权重之和。规范点 $(1,0,t,t)$ 至少有一条锐角出边，因为地址 1 的内积为 $1+t^2$，由传递性每点均有正总权重。逆封闭与正交性给出 $A(X,Y)=A(Y,X)$。共轭不变性与传递性给出每点相同的正行和 $d$。因此 $P=A/d$ 为对称随机转移矩阵，平稳测度 $\mu$ 为均匀测度。

在这一单指令时间选择下存在一个规范的三类正性障碍。将每个状态标为把规范点送到该状态的唯一 $k\in K$，以其底层坐标置换模 Klein 四元子群所得的群同态 $K\to A_4/V_4\simeq\mathbb Z/3\mathbb Z$ 划分三类，每类 32 状态。每条锐角指令将类改变 $+1$ 或 $-1$。共轭不变性使任一类增量的一步概率与初始状态无关。反向指令交换两种增量，且均匀测度平稳，根据逆对称性，两种概率相等。因此各为 $1/2$。此论证适用于每个指定的正内积权重 $w$。

在三类上分别取值 $2,-1,-1$ 的实观测量 $f$ 满足 $Pf=-f/2$，在 $L^2(\mu)$ 中模平方为 2，故

$$
\langle f,Pf\rangle=-1,\qquad \langle f,P^2 f\rangle=1/2.
$$

独立精确检验可用倍增符号三元组 $(1,\pm1,\pm1,\pm1)$，将其左右及共轭右因子作用于四个基向量，再将所得矩阵除以四。恰有 32 个整数矩阵，其类增量均非零。对 $t=2,12,70$，无权锐角行度分别为 $22,24,24$。权重 $u$ 对应行和为 $100,3460,117604$，权重 $u^2$ 则为 $548,503428,576436004$。每种情形的 $f$ 都满足精确整数行恒等式 $2Af=-df$。

`ARGUED` 对转移为 $P$ 的有限可逆平稳 Markov 链，考虑在时间 0 与 1 之间的链路反射。对时间至少为 1 的未来路径的任一观测量 $F$，以 $g(x)$ 表示给定 $X_1=x$ 时 $F$ 的条件期望。平稳性、反向对称性与 Markov 性质给出反射配对

$$
\mathbb E[\overline{F\circ\vartheta}\,F]=\langle g,Pg\rangle_{L^2(\mu)},\qquad \vartheta(n)=1-n.
$$

因此对此类全部路径观测量的链路反射正性等价于转移正性。上述 $f$ 是原生单指令载体上的实际负配对。现在只在同一平稳路径的两指令块末端取样。此时转移为 $T=P^2$，中间原生状态按指定圆弧权重求和。任意未来路径观测量的链路配对均为 $\langle g,Tg\rangle=\|Pg\|^2\ge0$。这证明包括钟依赖权重在内的整个分块有限路径测度具有链路反射正性。以时间点为反射中心的配对为 $\|g\|^2$，对应无需穿过转移的不同反射。

分块长度具有精确奇偶判据。每个奇数幂 $P^{2m+1}$ 保有负类特征值 $(-1/2)^{2m+1}$，每个偶数幂 $P^{2m}$ 均正半定。给出链路正性的最小正分块长度为二。在其三类扇区，非恒定模式的转移特征值为 $1/4$，无量纲能量为 $-\log(1/4)=\log4$。同一轨道上的规范 Pell 有向门词前缀比较也给出此数值，其归一化钟差为 $\Delta_{\mathrm{prefix}}=2\log(N/(t^2+2t))$，满足精确关系

$$
\log4-\Delta_{\mathrm{prefix}}=2\log\!\left(1+\frac{4t-1}{N}\right),\qquad
\sqrt N(\log4-\Delta_{\mathrm{prefix}})\longrightarrow4\sqrt2.
$$

能量来自选定的两指令转移，钟差来自所述逐指令路径。其大壳极限下的定量一致性与转移的正内积权重无关。两种标定的物理等同还需要能量及路径钟观测之间的交织映射。

在两指令模型中，OS Hilbert 空间是未来观测量按配对零空间取商后的完备化，由 $F\mapsto T^{1/2}g$ 等价表示为 $L^2(\mu)$ 中 $T^{1/2}$ 的像。因为任意 $g$ 都可取为单时间点观测量的条件期望，此等价是满射。对称性与随机性使 $P$ 的谱在 $[-1,1]$ 中，故像上的正重构转移谱在 $(0,1]$ 中。若每块指定物理时长 $a>0$，可定义有限维自伴非负 Hamiltonian $\mathsf H=-a^{-1}\log(T|_{\operatorname{ran}T})$ 与酉演化 $e^{-it\mathsf H}$。这是具有指定时间分块及圆弧权重的有限路径构造。扩展至整个极小圆弧体、推导微观时间及权重选择并证明 Lorentzian 场重构，仍是[第二条红线](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#prob-ou-ch15-three-unclosed-red-lines)中的分析问题。 在 24 个 Hurwitz 单位的等拍钟上，[相关双卦的转移谱](appendix-a-transfer-spectrum.md#ou-hurwitz-shared-trigram-reflection)给出单拍正性的精确阈值。

**带锐角守卫的圆弧钟扩展至有理单位球。** 现允许任意有理单位四元数和全部 64 个原生双侧地址，包括坐标分母改变的中间状态。有限群 $G=(H\times H)/\{(1,1),(-1,-1)\}$ 作用于这一可数球面，将其分成大小至多 288 的有限轨道。对各轨道 $O$，以 $h(O)$ 表示其最小正公共坐标分母。最小高度为 $h$ 的轨道数至多 $(2h+1)^4$，因为可为每轨道选择该分母的一个分子。令 $O$ 中每点质量为 $h(O)^{-6}/Z$，其中 $Z$ 为所有有理点上的权重和。由于 $|O|\le288$ 且 $\sum_{h\ge1}h^4/h^6<\infty$，$Z$ 有限，得到对 $G$ 不变的全支撑概率。

在此扩大载体的每点都有正锐角边度。事实上对单位四元数 $q$，取 $\alpha\in\{\pm1\}^3$，令 $\alpha'=\operatorname{Ad}_{\bar q}\alpha$。选 $\beta\in\{\pm1\}^3$ 与之符号对齐，使 $\alpha'\cdot\beta=\|\alpha'\|_1$。相应半单位三元组门的内积为 $(1+\|\alpha'\|_1)/4$。由 $\|\alpha'\|_2=\sqrt3$，此值在 $(0,1]$。若等于一，则 $\alpha'$ 本身为符号三元组，翻转 $\beta$ 的一个符号使内积变为 $1/2$。故每点至少有一个正且非平凡内积。$G$ 的共轭保持 64 地址字母表及内积，故各轨道内加权行和为正且恒定，转移在轨道内对称。所得 Markov 算子在按上述轨道质量加权的有限 $L^2$ 空间直和上为自伴压缩。其平方由同一条件期望恒等式在整个平稳有理路径模型上具有链路反射正性。

单指令障碍仍在这一载体上成立。奇数模 Pell 点的完整 $G$ 轨道有 288 状态，因为固定奇数模整数四元数的算子必须属于整数子群 $K$，且该点的 $K$ 稳定子平凡。对其唯一群标签使用左因子的类同态 $G\to H/Q_8$。全 64 字母均使类增量为两个非零剩余之一，由共轭与逆对称性两种概率相等。类反差再次给出特征值 $-1/2$。将其在其余轨道置零，由测度全支撑其模平方严格正，所以得到严格负的单指令配对。偶数分块因而也是整个有理路径模型正性的精确判据。

对两指令模型，重构空间为加权直和中 $P$ 的像之闭包。在各有限轨道上对角化，保留 $P^2$ 中特征值 $\lambda>0$ 的特征向量。对指定分块时长 $a$，各模式能量定义为 $-a^{-1}\log\lambda$。其定义域由能量加权系数平方可和的向量组成。这个稠密定义的对角 Hamiltonian 自伴且非负，各分量乘单位相位 $e^{it\log\lambda/a}$ 给出实时酉群，即使非零特征值积聚于零。构造也可按同一高度处方归一化限制在任一非空完整原生轨道并集。若要将原定义 $\mathcal B_\Omega$ 选定的子午线认同为这些路径，还须给出保持定义域及联络的映射，并推导物理时长及权重。高度指数六是此存在性构造中指定的测度选择。

<a id="ou-native-body-support-retention-detail"></a>

**正支撑上保留哪些实际体信息？** `ARGUED` 对[两个完整恒时长例外分量](appendix-a-actual-body-transport.md#ou-native-exception-body-algebras)，最大等距可重构体读数代数分别是 Hurwitz 分量的三类代数 $\mathcal A_H\cong\mathbb C^3$ 与第二个实旋子例外分量的常量 $\mathcal A_R=\mathbb C1$。关键是将上述正支撑对数构造的支撑与实际注册纤维相交；正的两指令转移本身并不保留全部等时信息。[共同钟的零谱原子判据](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7281924890)给出同一机制的一般形式，以下给出本例所需的完整有限维论证及精确损失。

先固定其中一个完整分量 $O$，保留二十四个带符号单位状态、全部 64 地址及重数、严格带符号守卫、有限严格正权和原持久标记准备。体读数反极不变，故可在十二条射线上计算，原分量概率为 $\pi(x)=1/12$，内积为 $\langle f,g\rangle_\pi=\frac1{12}\sum_{x\in O}\bar f(x)g(x)$。记 $P$ 为此射影转移，$T=P^2$，$\mathcal B=\{f\circ\rho:f:\rho(O)\to\mathbb C\}$ 为全部体读数的拉回空间。读数与其拉回沿用同一符号。原始时长恒为 $\ell=\log2$；对任一有限有效标记 $z=\kappa\lambda$，合法权共有正因子 $w(1/2)e^{-z\ell}$，它在逐行归一化时消去，所以原完整持久标记混合在这些分量上也给出同一个核，$z=0$ 时亦然。原平稳源保持射线过程 $X(t)$ 在间隔 $a=2\ell$ 上恰前进两次 $P$ 转移，也适用于平稳随机相位；令 $Y(t)=\rho(X(t))$。

精确保留合同如下：对含常量且在共轭下封闭的子代数 $\mathcal A\subseteq\mathcal B$，存在到 Hilbert 空间 $\mathscr H$ 的线性等距映射 $J$，以及 $S(0)=I$ 的强连续半群 $S(t)$，其中每个 $S(t)$（$t\ge0$）都是正自伴压缩，使全部 $f,g\in\mathcal A$ 和 $n\in\mathbb Z$ 满足

$$
\langle Jf,S(|n|a)Jg\rangle_{\mathscr H}
=\mathbb E[\overline{f(Y(0))}g(Y(na))]
=\langle f,T^{|n|}g\rangle_\pi.
$$

$n=0$ 保留原等时内积；平稳可逆性给出负采样间隔的同一公式。这是两时刻重构合同，观测过程的自主 Markov 因子及未采样路径的认同是另外的要求。

**从字面地址得到三类转移。** 在 Hurwitz 输入 $1$ 处，每个合法后继 $h=(1+\epsilon_1i+\epsilon_2j+\epsilon_3k)/2$ 有内积 $1/2$。令右因子 $B=(1+\beta_1i+\beta_2j+\beta_3k)/2$，则左因子必须是 $A=hB$。条件 $\operatorname{Re}A=1/2$ 等价于 $\sum_j\epsilon_j\beta_j=-1$，恰有三个符号三元组解；相应的 $A$ 均为字面半单位因子。左乘任一 Hurwitz 单位经共轭置换左因子字母表，所以每点都有相同计数。$H/Q_8$ 的三类正是 $C_0,C_+,C_-$，八个合法增量各到达另外两类中的一条射线。因此每个异类后继恰有三个地址，概率为 $3/24=1/8$，同类转移为零。

第二个实轨道的带符号单位提升为 $rH$，其中 $r=(1+i)/\sqrt2$。$r$ 的共轭是坐标轴的带符号置换，故保持 Hurwitz 因子及字母表；左乘 $r$ 将上述地址计数和内积原样运到这个轨道。直接相乘把三个类送到 $D_1,D_2,D_3$，即三种互补坐标支撑配对，每类四条射线。这个比较映射不把 $r$ 加入原生门集。两个分量上的共同转移因而为完全三部图转移。记 $\mathcal Q$ 为各四射线类内平均的正交投影，$\Pi$ 为十二条射线上的总平均，则

$$
P=\frac{3\Pi-\mathcal Q}{2},\qquad
T=\frac{3\Pi+\mathcal Q}{4}
=\Pi+\frac14(\mathcal Q-\Pi),\qquad
\operatorname{ran}T=\operatorname{ran}\mathcal Q.
$$

这里 $P$ 的谱为 $1,-1/2,0$，重数依次为 $1,2,9$；这是十二射线上的反极偶扇区谱，不是完整二十四状态带符号算子的谱。全部原生带符号路径及地址重数仍被保留。

**等距保留的必要性与充分性。** 对合同中的 $R=S(a)$，若 $Rv=0$，则 $\|S(a/2)v\|^2=\langle v,Rv\rangle=0$。逐次二分并用强连续性得到 $v=0$，故 $R$ 单射。取实多项式 $h(t)=(t-1)(t-1/4)$。上述转移有 $Th(T)=0$ 及 $h(T)=(I-\mathcal Q)/4$。采样合同给出所有非负整数矩，因而对任意 $v=Jf$ 有

$$
\|Rh(R)v\|^2=\|Th(T)f\|_\pi^2=0,\qquad
\|h(R)v\|^2=\|h(T)f\|_\pi^2
=\frac1{16}\|(I-\mathcal Q)f\|_\pi^2.
$$

这些等式由展开实多项式平方得到。单射性先迫使 $h(R)v=0$，再迫使 $(I-\mathcal Q)f=0$。因此扩大目标 Hilbert 空间也不能保留带零模分量的体读数。反之，在 $\operatorname{ran}\mathcal Q$ 上，原内积下的正支撑对数给出

$$
S(t)=\Pi+e^{-t}(I-\Pi),\qquad
\mathsf H=I-\Pi,\qquad e^{-a}=1/4.
$$

取 $J$ 为包含映射即可满足全部合同。故精确保留恰要求 $\mathcal A\subseteq\mathcal B\cap\operatorname{ran}\mathcal Q$。Hurwitz 的注册纤维包含于各类，交集是三类函数代数；第二个实分量的未来尖端纤维同时遇到三个类，交集恰为常量。这证明两个最大性结论。Hurwitz 保留空间的原始钟能量为 $0,1,1$；常量空间上 $S(t)=I$。

**等时 Gram 矩阵的精确损失。** 正支撑正交投影在应用对数前删除的信息为

$$
\begin{aligned}
L(f,g)&=\langle f,g\rangle_\pi-\langle\mathcal Qf,\mathcal Qg\rangle_\pi
=\langle(I-\mathcal Q)f,(I-\mathcal Q)g\rangle_\pi,\\
D(f)&=L(f,f)=\frac1{12}\sum_{E}\sum_{x\in E}|f(x)-m_E|^2,
\qquad m_E=\frac14\sum_{x\in E}f(x).
\end{aligned}
$$

这里 $E$ 遍历所选分量的三个类。全部正采样间隔有 $\langle f,T^ng\rangle=\langle\mathcal Qf,T^n\mathcal Qg\rangle$，$n\ge1$，而 $n=0$ 的差恰为 $L(f,g)$。任意有限读数列的损失 Gram 矩阵 $[L(f_i,f_j)]$ 正半定，且为零恰当且仅当每个 $f_i$ 都类常值。$\mathcal Qf$ 在第二个实分量上未必是体读数：它可以区分同一未来尖端的隐藏代表元；只有上述交集内的读数等距保留。

在 Hurwitz 体上，令 $p,c$ 分别为过去、未来尖端值，$b_\epsilon$ 为八分区值，$m_\sigma=\frac14\sum_{\epsilon_1\epsilon_2\epsilon_3=\sigma}b_\epsilon$。因 $C_0$ 的四个射线值为 $p,c,c,c$，精确损失为

$$
D_H(f)=\frac{|p-c|^2}{16}
+\frac1{12}\sum_{\sigma=\pm1}\sum_{\epsilon_1\epsilon_2\epsilon_3=\sigma}|b_\epsilon-m_\sigma|^2.
$$

十维体空间因此有七个独立的丢失方向；零损失恰要求 $p=c$ 且每个符号积组内四值相同，也就是 $f\in\mathcal A_H$。

在第二个实分量的注册体上，令 $c=f(C)$、$x_{j,\pm}=f(\rho[1\pm e_j])$，$u_j=(x_{j,+}+x_{j,-})/2$、$d_j=(x_{j,+}-x_{j,-})/2$、$\bar u=\frac13\sum_j u_j$，并记 $\operatorname{Var}_\pi(f)=\|f-\Pi f\|_\pi^2$。类平均为 $m_j=(u_j+c)/2$。将各类的四值代入上式，得到

$$
\begin{aligned}
D_R(f)&=\frac1{12}\sum_j|u_j-c|^2+\frac16\sum_j|d_j|^2,\\
\operatorname{Var}_\pi(f)&=\frac16\sum_j|u_j-\bar u|^2+\frac16\sum_j|d_j|^2+\frac14|\bar u-c|^2,\\
D_R(f)-\tfrac12\operatorname{Var}_\pi(f)&=\frac18|\bar u-c|^2+\frac1{12}\sum_j|d_j|^2,\\
\operatorname{Var}_\pi(f)-D_R(f)&=\frac1{12}\sum_j|u_j-\bar u|^2.
\end{aligned}
$$

所以 $\operatorname{Var}_\pi(f)/2\le D_R(f)\le\operatorname{Var}_\pi(f)$。下界取等恰当且仅当每对普通点同值且 $\bar u=c$；上界取等恰当且仅当三个对均值相同。零损失恰为常量。在七维体空间内，$u_j=-c$ 与任意 $d_j$ 给出四维完全零转移空间；$c=0,d_j=0,\sum_j u_j=0$ 给出另外二维中心化空间，其正支撑投影恰保留一半模平方。因此损失二次型的秩为六，而不是六个体方向全为转移零模。

两分量共享一个实际坐标见证：[连续体读数](appendix-a-actual-body-transport.md#ou-boundary-body-reflection-dependencies) $k=(1+|W|-U)^2=q_0^2/\|q\|^2$。Hurwitz 上它在四轴类的值为 $1,0,0,0$，在半单位类恒为 $1/4$；第二个实分量的每类值为 $1/2,1/2,0,0$。因此两者均有 $\mathcal Qk=1/4$、$\|k-1/4\|_\pi^2=1/16$ 及 $P(k-1/4)=0$。这 $1/16$ 等时信息在每个正采样间隔完全消失，故完整体代数均不满足等距合同。

进一步偶数分块仍有相同零模。Hurwitz 的非零中心化保留读数 $g$（$\Pi g=0$）在原始时刻 $\ell$ 的关联为 $-\|g\|^2/2$，而重构 $S(\ell)$ 给出 $+\|g\|^2/2$。因此所得半群精确插值所述偶历元关联，未将源保持原生路径在采样之间认同为该半群。这些是原 `MODEL` 上的书面推导；经典 RH 保持为 [@thm-ou-ch03-imported-rh] 的已证冻结输入，原过程与实际体动力学之间的完整交织映射仍须另行构造。

<a id="ou-native-endpoint-continuous-limit-detail"></a>

**有限端点值域的连续极限。** `ARGUED` 原生端点路径的静态观测至多取 288 个值；
反极不变时至多取 144 个值，这也适用于实单位载体。在同一个度量目标中，
这些观测的任何联合有限维极限，只要几乎必然路径连续，就必为随机常量。
观测沿各条路径固定时，随机准备与持久标记、端点时间变换、分块及停止均保持此路径值域界。
[完整的有限值域证明与原生实例](appendix-a-actual-body-transport.md#ou-boundary-native-endpoint-limit)
给出精确采样假设、带符号锐角守卫，以及体注册与插值的适用边界。

沿同一根连续指针计时，观测者能自由选择从哪里开始一拍吗？取第 $1,2,6,7,11$ 枚正零点所定的素数二相位 $z_j$，配权使 $E z=E z^2=0$。每拍有一半概率等待，其余时候独立取两站的相位差。记单位圆上的指针为 $U_t$，拍长为 $T$，其滑动一拍增量为 $R_t=U_{t+T}\bar U_t$。设在每个起点都测得这组相位差的同一概率律，其支撑 $D$ 只有二十一个点。以概率一，所有有理起点的 $R_t$ 都在 $D$ 内。若可见指针连续，滑动增量也连续，就只能沿整条时间轴保持同一个随机值 $A$。

这时两拍的首谐波读数为 $E A^2=1/2$；独立重复整拍则给出 $(E A)^2=1/4$。只在预先约好的钟沿取样时，各段可沿独立抽取的短弧匀速转动，精确复现独立整拍。把起点在一拍内均匀移动后，窗口通常跨过两段转速不同的弧。按实际五站正权计算，滑动增量落在 $D$ 外的概率约为 $0.610721$。用同一圆弧承载两种观测时，是否保留了钟沿的位置会改变可复算的预测。[五站相位律、滑动钟窗与限速误差界](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7334353954) 对于两种太极行时，六站增量律与匀速指针的最优平均角误差见[太极弧钟的分布比较](appendix-a-arc-body-taiji-subarc-clocks.md#ou-taiji-six-station-transport)。

**边界观测的商转移。** [注册纤维上的完整证明](appendix-a-actual-body-transport.md#ou-boundary-native-observation)给出：对每个严格正锐角权重和每个有限 $n\ge1$，此全有理核 $P^n$ 不可强集总，且所述全支撑平稳律的边界观测非 Markov；同处保留十二条 Hurwitz 射线的可集总例外及实 Haar 准备的几乎处处 Markov 因子。保留地址与实际锐角原始钟时，最粗细化是射影相等，完整论证见[守卫下的返回层析](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-guarded-addressed-state)。

<a id="ou-raw-duration-coarsening-detail"></a>

**原始总时长阻止进一步粗化。** `ARGUED` 对任意 $n\ge1$ 及任意比 $\rho$ 更粗的状态观测 $\sigma=\phi\circ\rho$，原全有理单位载体都不存在与代表元无关的联合因子律 $(\sigma(X_n),S_n)$，其中 $S_n$ 是这 $n$ 条实际锐角指令的原始时长之和。即使 $\sigma$ 为常量，时长边缘律仍已给出障碍。

沿用[注册纤维证明](appendix-a-actual-body-transport.md#ou-boundary-native-observation)中的 $x=i,v=(3i+4j)/5$、Hurwitz 单位群 $H$ 和地址 $g(q)=Aq\bar B$，其中 $A=(1+i+j+k)/2,B=(1+i+j-k)/2$。$x$ 的整个轨道位于 $H$，其中不同单位的内积只可能为 $0,\pm1/2,\pm1$，所以每条合法边的内积均为 $1/2$，$S_n=n\log2$ 几乎必然。另一方面，直接乘法给出 $gv=(-1+7i+7j+k)/10$ 及 $v\cdot gv=49/50$。交替使用 $g,g^{-1}$ 的任意 $n$ 步都是合法路径，且各边内积均为 $49/50$。严格正权重使这条路径有正概率，故事件 $S_n=t_n:=n\log(50/49)$ 在 $v$ 处有正概率，在 $x$ 处为零。两点却有相同 $\sigma$，已否定每个这样的联合因子律。

此差异也存在于指定的双向平稳可逆准备。令 $S_n^-,S_n^+$ 分别为紧邻时刻零之前、之后的 $n$ 条指令时长之和，$r_n(q)=\Pr(S_n^+=t_n\mid X_0=q)$，$C_\sigma=\sigma(x)=\sigma(v)$。给定 $X_0$ 后过去、未来独立；逐地址反向采用逆字母，内积与时长不变，可逆性使两侧条件概率均为 $r_n(X_0)$。因此

$$
\operatorname{Cov}\!\left(1_{\{S_n^-=t_n\}},1_{\{S_n^+=t_n\}}
\mid\sigma(X_0)=C_\sigma\right)
=\operatorname{Var}_\mu\!\left(r_n(X_0)\mid\sigma(X_0)=C_\sigma\right)>0.
$$

严格性来自同纤维的 $x,v$ 质量均正及 $r_n(x)=0<r_n(v)$。这排除给定当前粗状态后独立的过去／未来原始块钟，也排除仅以该状态为条件预测下一端点与块时长的转移描述；它不声称每个粗状态序列自身非 Markov，例如常量序列仍为 Markov。

[有限 Hurwitz 与 Haar 例外](appendix-a-actual-body-transport.md#ou-boundary-native-observation)保留其原始钟联合因子：前者的 $S_n$ 恒为 $n\log2$；后者在不变余零域 $\mathcal D$ 上由单射注册恢复状态及全部合法边时长。

**零点谱钟与正 Euclidean 伴随读数。** 沿用完整含重数带符号 Poisson 零点律。由导入的 RH 定理 `D5.S3.Zeros.GRH.riemannHypothesis`，其支撑给出实际临界线上的非平凡零点。以 $p_\lambda$ 表示绝对虚部 $\lambda>0$ 的汇总概率，故 $\sum_\lambda p_\lambda=1$。其标定后的实时间余弦读数为 $C(t)=\sum_\lambda p_\lambda\cos(\lambda t)$。它不能直接作为正时间上的反射正 Euclidean Hankel 核 $C(s+t)$。事实上由绝对收敛与余弦的初等长区间积分，

$$
\lim_{R\to\infty}\frac1R\int_0^R C(t)dt=0,\qquad
\lim_{R\to\infty}\frac1R\int_0^R C(t)^2dt=\frac12\sum_\lambda p_\lambda^2>0.
$$

若充分大时间上 $C$ 恒非负，则在其上 $C^2\le C$，与两极限矛盾。因此任意大时间之后仍可取到 $C(t)<0$，将两个时间均取 $t/2$ 违反对角反射不等式。此障碍使用完整离散谱律，对任意固定正钟增益也由时间缩放成立。

正能量 Euclidean 伴随读数为 $L(t)=\sum_\lambda p_\lambda e^{-\lambda t},t\ge0$。对任意有限个非负时间 $t_j$ 及复系数 $v_j$，其精确反射配对为

$$
\sum_{i,j}\bar v_i v_j L(t_i+t_j)=\sum_\lambda p_\lambda\left|\sum_j v_j e^{-\lambda t_j}\right|^2\ge0.
$$

此和在开右半平面给出解析函数，由可和概率权重延至连续边界值。在时间 $it$ 处的实部即为 $C(t)$。等价地，在平方可和谱空间上取正乘法 Hamiltonian $H_\Gamma(\lambda)=\lambda$ 及坐标 $\sqrt{p_\lambda}$ 的向量，其实时酉关联的实部为 $C(t)$。正能量处方给出了这一指定谱观测的精确时间延拓。

### 同斜率的零点谱反射 {#ou-same-tilt-zero-reflection-detail}

将同一只钟按正斜率 $r$ 向实时方向倾斜，一端取共轭时的反射矩阵仍是 Gram 矩阵。两端使用同号斜率时，最低层可使反射读数出现负值。[零点谱的证据与有限曝光](appendix-a-window-cutoffs-and-path-memory.md#ou-tilted-zero-reflection-shutters)

一种联合原生模型取固定增益 $\kappa>0$ 及分块转移 $T=P^2$。在乘积 Hilbert 空间上，$T\otimes e^{-a\kappa H_\Gamma}$ 为正，且在谱支撑上的能量为 $\mathsf H\otimes I+I\otimes\kappa H_\Gamma$。另一种联合模型在整条路径上保留同一零点虚部，以实际对数内积钟 $\tau(X,Y)=-\log((X\cdot Y)/N)$ 重加权每条锐角边。对于绝对虚部 $\lambda$，将 $w(u)$ 替换为 $w(u)e^{-\kappa\lambda\tau(X,Y)}$。由于此权重仅依赖内积，条件原生转移 $P_\lambda$ 仍在各轨道对称且已归一化。沿用完整谱概率及轨道测度，扩大后的持久谱标签载体具有自伴压缩 $\bigoplus_\lambda P_\lambda$。两指令的正转移为 $\bigoplus_\lambda P_\lambda^2$，反射配对为各标签上的和 $\sum_\lambda p_\lambda\|P_\lambda g_\lambda\|^2$。隐藏标签的观测也保持非负。Pell 轨道上各条件类反差在分块前仍有特征值 $-1/2$，分块后为 $1/4$。两种构造明确指定了谱与路径的耦合。将重构分块时间物理认同为可变边时长之和，还需进一步构造其时间演化。

`ARGUED` 这个已有的正持久谱耦合也保留[上述 $x,v,D_n$ 的支撑障碍](appendix-a-actual-body-transport.md#ou-boundary-native-observation)。每个有限 $\lambda$ 上的 $w(u)e^{-\kappa\lambda\tau}$ 都严格正，所以对每个有限 $n$，同一 $D_n$ 仍满足 $P_\lambda^n(x,\rho^{-1}D_n)>0$、$P_\lambda^n(v,\rho^{-1}D_n)=0$。若标签可见，对每个有正谱概率的固定标签应用上述条件方差证明。若标签隐藏，在平稳隐藏空间 $(q,\lambda)$ 上保留原乘积律 $\mu(q)p_\lambda$，转移为 $T=\bigoplus_\lambda P_\lambda^n$，观测仅为 $\rho(q)$。给定 $(q,\lambda)$ 的两侧概率为 $r(q,\lambda)=P_\lambda^n(q,\rho^{-1}D_n)$，同一条件方差恒等式仍成立，并由 $x$ 上为正、$v$ 上为零而严格正。因 $0\le r,r^2\le1$ 且 $\sum p_\lambda=1$，全部混合期望绝对收敛，任何尾部误差都至多为该尾的谱质量；未作零点截断，也未重抽持久标签。RH 在这里仍是已证明的 [@thm-ou-ch03-imported-rh]，其冻结记录采用 `Classical.choice`、`Quot.sound`、`propext` 三个标准公理。新支撑与条件方差论证是书面推导；正谱磨光没有消除被尖端注册隐藏的轨道信息。

同样，令 $r_{n,\lambda}(q)=\Pr_\lambda(S_n=n\log(50/49)\mid X_0=q)$，则每个有限标签上均有 $r_{n,\lambda}(x)=0<r_{n,\lambda}(v)$，因为重加权不删除任何合法边。可见标签时，前述原始钟条件方差在每个正概率标签上严格正；隐藏标签时，它是在 $\mu(q)p_\lambda$ 上给定 $\sigma(q)$ 的 $r_{n,\lambda}(q)$ 之方差，亦严格正。因此完整持久 RH 重加权保留每个粗于 $\rho$ 的状态的联合端点／总时长障碍。$0\le r_{n,\lambda}\le1$ 保证无限标签混合收敛。射影相等保留每条已给地址的几何后继与时长；当前射线本身并不确定隐藏持久标签的预测律。几何 $F$ 在这个未塌缩的完整射影载体上也没有通过 $\rho$ 的对合提升，证明见[尖端纤维检验](appendix-a-actual-body-transport.md#ou-boundary-native-geometric-reflection)；普通域的有理公式及其平方类限制保持原有范围。

<a id="ou-native-persistent-posterior-detail"></a>

**同一持久原生过程的预测状态。** `ARGUED` 当前完整射线与隐藏标记各自保留多少预测信息？[旋子重建中的精确分类](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-native-mark-erasure)给出答案：除二元八面体的 24 条实射线外，保留射线的最小确定性预测状态还须保留有效标记 $z=\kappa\lambda$；原有理单位准备只含其中 12 条 Hurwitz 例外射线。观察者不直接读取标记时，状态改为当前射线及其历史条件后验。以下从原归一量推导这个后验。

保持上述全有理单位球、轨道高度律 $\mu$、完整绝对纵坐标概率 $p_\lambda$ 和固定正增益 $\kappa$。$p_\lambda$ 仍由原 Poisson 中心、宽度及全部带符号出现按 $|\gamma|=\lambda$ 汇总，计入重数；没有截断、重抽或刷新。观察在逐指令历元进行，记录每个完整射线 $x_j=[q_j]$ 及每条实际原始时长，地址标签可以保留或擦去。射线只识别反足点，不塌缩整个纯虚子空间。相邻合法射线给出唯一正重叠 $u=|q_j\cdot q_{j+1}|$ 和 $\tau=-\log u$，因为实际守卫要求带符号重叠为正。本段不涉及仅记录最终端点、隐藏中间指令或随机物理时刻切片的观测。

[源保持切口的联合后验](appendix-a-actual-body-transport.md#ou-native-raw-cut-prediction)与
[年龄删失滤波](#ou-native-censored-epoch-filter-detail)另行给出该观测及准备合同。

在单位载体写 $a=(\ell,r)$、$g_aq=L_\ell q\overline{R_r}$，其中 $L_\ell=(1+\ell_1i+\ell_2j+\ell_3k)/2$，$R_r$ 同式。只接受 $0<u_a(q)=q\cdot g_aq<1$，不将负重叠翻成合法边。沿用有限严格正的原权重 $w(u)$，对原生 $G$ 轨道 $O$ 定义

$$
\begin{aligned}
D_O(z)&=\sum_{a\text{ 合法于 }q}w(u_a(q))e^{-z\tau_a(q)},\\
K_z(q,a)&=\frac{w(u_a(q))e^{-z\tau_a(q)}}{D_O(z)},\qquad q\in O.
\end{aligned}
$$

每个地址及其重数都在和中。前述锐角存在性保证 $0<D_O(z)<\infty$。若 $h\in G$，则 $a\mapsto hah^{-1}$ 双射实际字母表，且 $u_{hah^{-1}}(hq)=u_a(q)$。因此合法地址的整个时长直方图在 $O$ 上恒定，不只是行和恒定。记有限时长集为 $T_O$，时长 $t$ 的地址数为 $c_O(t)$。给定同一持久标记及全部过去，每条下一时长的条件律都是

$$
f_{O,z}(t)=\frac{c_O(t)w(e^{-t})e^{-zt}}{D_O(z)},\qquad t\in T_O.
$$

逐步相乘证明相继时长在给定标记和起始轨道后独立同分布。射线本身不必独立，也不需要锐角图不可约。这个条件复合律来自原核，不能由相同的单步边缘律替代。

对一条长为 $n$ 的合法记录，置 $S_n=\sum_{j=1}^n\tau_j$。给定初始射线与标记，其似然为

$$
\left(\prod_{j=1}^n w(e^{-\tau_j})\right)
\frac{e^{-zS_n}}{D_O(z)^n}.
$$

擦去地址时，到同一后继射线的合法地址都有同一正重叠，只需在前面的乘积中乘入各步已知地址重数；这个因子仍与标记无关。初始射线与标记在指定乘积准备下独立，Bayes 公式因此给出

$$
\pi_n(\lambda)=
\frac{p_\lambda e^{-\kappa\lambda S_n}D_O(\kappa\lambda)^{-n}}
{\displaystyle\sum_\nu p_\nu e^{-\kappa\nu S_n}D_O(\kappa\nu)^{-n}}.
$$

分母严格正且有限：乘回上述共同正因子后，各项就是先验质量乘以不超过一的实际记录概率。$n=0$ 时 $\pi_0=p$。在二元八面体例外上，每行有 24 个等权地址、每步时长为 $\log2$，故全部标记的记录似然相同，始终 $\pi_n=p$。

在任一当前射线，下一地址的预测律为 $\sum_\lambda\pi_n(\lambda)K_{\kappa\lambda}(q_n,a)$；读到下一记录后，再以该记录的条件概率更新后验。于是 $(x_n,\pi_n)$ 闭合全部未来预测，$(x_n,n,S_n)$ 从指定先验实现它，因为当前射线也确定原生轨道。截去后验尾的预测误差由当前后验尾质量控制；通常不能用初始先验尾质量代替。

这里的最小性针对全部未来律。[原始钟的无限历史证明](appendix-a-hopf-fiber-clocks.md#ou-native-clock-history-identification)表明，在非例外轨道上，未来时长样本均值几乎必然恢复 $z$。不同后验因而给出不同的无限未来混合律；若全部有限柱事件相同，其所确定的可数乘积路径律也相同，与恢复标记后的不同分布矛盾。因此在保留当前射线时，后验相等恰是预测等价；例外上则可整个丢弃后验。

还可精确说明有限历史统计的等价关系。记 $\ell_O(z)=\log D_O(z)$。有限和微分给出 $\ell_O''(z)=\operatorname{Var}_{O,z}(\tau)>0$，严格性恰在非例外轨道成立。同一 $n$ 下，两个后验相等时比较任意两项正先验质量的比值，就得相同 $S_n$。若 $(n,S)$、$(n',S')$ 给出相同后验，则在全部支持标记上

$$
-(S-S')z-(n-n')\ell_O(z)=\text{常数}.
$$

至少三个不同标记使严格凸性排除 $n\ne n'$；继而 $S=S'$。原完整零点律有无穷多个不同标记，故适用。只有两个支持标记时，一个后验赔率即可跨不同 $n$ 表示状态；只有一个时无隐藏标记不确定性。这些是预测等价分类，不是数值存储寄存器数的下界。

上述结论假定 $w$ 的相对值与 $\kappa$ 精确已知，射线及钟也精确读出。若 $\kappa$ 未知，一条持久路径能识别的参数是 $z$；它不区分原带符号纵坐标的符号或同一绝对纵坐标内的出现标签。若相对权重也未知，变换 $z\mapsto z+c$、$w(u)\mapsto w(u)u^{-c}$ 在 $z+c>0$ 时保持每个条件核，产生进一步标定歧义。实单位球的推广沿用有限严格正 Borel 权重。这里的分类、似然与极限是指定 `MODEL` 上的书面推导，对任意有限或可数的不同有限正标记及其正概率成立；已证 RH [@thm-ou-ch03-imported-rh] 提供原模型的实际临界线零点身份，不充当这些概率推导的新证明。

### 完整 Poisson 标记下的轨道回返松弛 {#ou-native-poisson-return-relaxation}

`ARGUED` 隐去一个始终不重抽的零点标记后，原生源状态能否在指令历元趋向均匀，而路径仍保留该标记的记忆？答案是可以。固定一条完整有限有符号轨道或完整射线轨道 $O$，大小为 $d$，始终保留全部 64 地址、严格守卫与地址重数。下文给出历元回返的精确慢首项、同一源保持钟的 Abel 回返首项，以及一个有界跳跃读数的非零长期平均协方差；[真实时间的逐点证明](appendix-h-native-pointwise-return.md#ou-native-pointwise-return-law)给出相同慢首项。本节结论在固定轨道上条件化；整个原几何准备的[准确基线、充分控制与速率障碍](appendix-h-native-pointwise-return.md#ou-native-geometric-return-baselines)另行证明，不由此处交换轨道极限。

**先确定实际标记尾。** 沿用[完整有符号 Poisson 准备](ch03-s04-poisson-preparations-and-clock-readouts.md)，固定 $a>0$、$u\in\mathbb R$。若正纵坐标 $\lambda$ 的重数为 $m_\lambda$，则绝对标记的质量为

$$
p_\lambda=\frac{a m_\lambda}{Z_a(u)}
\left[\frac1{a^2+(u-\lambda)^2}+\frac1{a^2+(u+\lambda)^2}\right].
$$

经典 RH 的冻结定理 [@thm-ou-ch03-imported-rh] 提供这些实际零点的临界线位置；它不提供原生采样或物理标定。此处另用计重数的 Riemann–von Mangoldt 零点计数律

$$
N_+(T)=\frac{T}{2\pi}\log\frac{T}{2\pi}-\frac{T}{2\pi}+O(\log T).
$$

这是[谱截断论证](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-spectrum-cutoff-refinement)所用计数律的含余项形式。对固定中心与宽度，两符号核之和为 $2a/t^2+O(t^{-4})$。Stieltjes 分部求和给出

$$
\begin{aligned}
\int_{(T,\infty)}t^{-2}dN_+(t)
&=-\frac{N_+(T)}{T^2}+2\int_T^\infty\frac{N_+(t)}{t^3}dt\\
&=\frac{\log(T/(2\pi))+1}{2\pi T}
+O\!\left(\frac{\log T}{T^2}\right),\\
q(T):=\sum_{\lambda>T}p_\lambda
&=\frac{a}{\pi Z_a(u)}\frac{\log(T/(2\pi))+1}{T}
+O\!\left(\frac{\log T}{T^2}\right).
\end{aligned}
$$

边界项在无穷远趋零，核余项的积分为 $O(\log T/T^3)$；计数余项给显示的较大误差。因此 $q(T)\sim A\log T/T$，其中 $A=a/(\pi Z_a(u))$。$p$ 已合并正负号与重数，没有假定零点单重，也没有用有限窗口重新归一化。

**谱层决定首项。** 以 $P_z$ 表示上面的实际地址核在 $O$ 上的状态转移矩阵；权始终为 $w(v)e^{-z(-\log v)}=w(v)v^z$，固定 $0<w(v)<\infty$，且 $z=\kappa\lambda$、$\kappa>0$。沿用[重叠层定义](appendix-a-actual-body-transport.md#ou-boundary-native-acute-spectral-levels)：$U=v_1>\cdots>v_k$，$n_0=d$，$n_j$ 为重叠至少 $v_j$ 的图的分量数，$n_k=1$，令 $b_j=\log(U/v_j)$。归一行和为 $m_U w(U)U^z(1+o(1))$；同一极小极大证明给各非恒定谱隙

$$
\begin{aligned}
\nu_{j,\ell}(z)&=c_{j,\ell}e^{-b_jz}(1+o(1)),\\
c_{j,\ell}&=\frac{w(v_j)\mu_{j,\ell}}{m_Uw(U)}>0,
\qquad 1\le\ell\le n_{j-1}-n_j.
\end{aligned}
$$

这里 $\mu_{j,\ell}$ 仍来自逐地址计数的层拉普拉斯。固定正权改变首系数 $c$，不改变指数、分量维数或以下混合首项。共轭传递性使任一点的回返等于归一迹。原历元乘积准备下，隐藏标记的回返超额为

$$
\begin{aligned}
E_n&:=\sum_\lambda p_\lambda(P_{\kappa\lambda}^n)(x,x)-\frac1d,\\
E_n&=C_O\frac{\log\log n}{\log n}
+o\!\left(\frac{\log\log n}{\log n}\right),\\
C_O&=\frac{a\kappa}{\pi Z_a(u)d}
\sum_{j=1}^k(n_{j-1}-n_j)b_j.
\end{aligned}
$$

为证明无限混合的极限，先取一个 $b>0$ 的模式，令 $L=\log n/(\kappa b)$。固定 $0<\epsilon<1$，其谱隙在充分大标记上夹于 $c_-e^{-\kappa b\lambda}$ 与 $c_+e^{-\kappa b\lambda}$。在 $\lambda\le(1-\epsilon)L$ 的该范围，正转移特征值的 $n$ 次幂至多为 $\exp(-c_-n^\epsilon)$；有限剩余标记各有严格正谱隙。在 $\lambda>(1+\epsilon)L$，该幂一致趋一，误差至多 $c_+n^{-\epsilon}$。中带贡献由其概率质量控制。$q((1\pm\epsilon)L)/q(L)\to(1\pm\epsilon)^{-1}$，故上下夹逼后令 $\epsilon\downarrow0$，该模式贡献渐近于

$$
q(L)\sim A\kappa b\,\frac{\log\log n}{\log n}.
$$

逆地址对给所有 $P_z$ 的谱下界 $-1/2$，负转移模式的贡献绝对值至多 $2^{-n}$。$b=0$ 的模式在大标记下远离一，在有界标记区间亦有一致谱隙，故指数衰减。模式总数有限，求和即得 $C_O$。该常数为正当且仅当最高重叠图不连通，即 $n_1>1$。若 $n_1=1$，$P_z$ 在 $z\to\infty$ 时趋于连通顶层核；连续性、有限区间的连通性与 $-1/2$ 谱界给某个固定 $r<1$，使所有 $n\ge1$ 都有 $|E_n|\le(d-1)r^n/d$。若 $k=1$，则 $b_1=0$，故 $C_O=0$，同样适用此界。

**正系数的完整原生实例。** 取前述 Pell 输入 $q=(1+2j+2k)/3$ 的完整有符号轨道，不取 96 状态的整数前缀限制。它在 $G$ 下自由，故 $d=288$。直接将八个 $s_\alpha=(1+\alpha_1i+\alpha_2j+\alpha_3k)/2$ 两两配对，计算 $q\cdot s_\alpha q\bar s_\beta$，合格重叠及逐地址重数为

$$
\begin{array}{c|rrrrrrrr}
v&17/18&8/9&5/6&2/3&5/9&1/2&5/18&2/9\\
c(v)&4&2&4&8&4&2&8&8
\end{array}.
$$

最高层的四个 $(\alpha,\beta)$ 为 $(---,+--)$、$(-++,+++)$、$(+--,---)$、$(+++,-++)$；此处每个符号串有三项。下一层两对为 $(--+,-+-)$、$(++-,+-+)$。这些计数可由上述四元数乘法式逐项复核。下面直接确定分量，避免从受限字母表移植计数。令 $R$ 为 Hurwitz 自同构 $i\mapsto-i,j\mapsto k,k\mapsto j$，$p=s_{---}$、$r=s_{-++}$。最高层恰为 $(p,Rp),(r,Rr)$ 及其逆。因 $\bar p r=k$，而 $p$ 的共轭循环三个坐标轴，$p,r$ 生成 $H$。故最高层生成图子群 $\{(A,RA):A\in H\}/\{\pm(1,1)\}$，阶为 12。对下一层 $A=s_{--+},B=s_{-+-}$，乘掉图子群中同左因子的元素，得到 $(1,(RA)^{-1}B)=(1,p)$。在图子群下共轭这些右因子，得到 $p$ 在 $H$ 内的正规闭包；它是全部 $H$：与坐标单位的非中心交换子及其共轭生成 $Q_8$，$p$ 再生成三阶商。因此加入该层生成整个 $G$。自由性将陪集数转成 $n_1=24,n_2=1$，其余 $n_j=1$；因此

$$
C_O=\frac{23a\kappa}{288\pi Z_a(u)}\log\frac{17}{16}>0.
$$

这里使用完整字母表重新计算了最高层；整数前缀的度数或三类计数没有移植到完整轨道。

### 同一源保持钟的 Abel 回返 {#ou-native-source-held-abel-return}

`ARGUED` 保持[平稳源保持准备](appendix-a-actual-body-transport.md#ou-native-raw-clock-preparations)的实际路径、持时与切口相位。仍固定 $O$，记 $\tau_{\min}=-\log U>0$、$\tau_{\max}=\max T_O$、$m_z=m_O(z)$、$\bar m_O=\sum p_\lambda m_{\kappa\lambda}$。在此轨道条件下，分量准备的时间标记律为 $\alpha_\lambda=p_\lambda$，原 Palm 准备则为 $\alpha_\lambda=p_\lambda m_{\kappa\lambda}/\bar m_O$。对二者分别置

$$
\begin{aligned}
R_\alpha(t)&=\Pr_\alpha(X(t)=X(0)\mid O),\\
\mathcal A_\alpha(s)&=s\int_0^\infty e^{-st}\left(R_\alpha(t)-\frac1d\right)dt.
\end{aligned}
$$

这里 $X$ 读当前有符号状态或完整射线，与 $d$ 的选取一致。$s\downarrow0$ 时

$$
\begin{aligned}
\mathcal A_{p}(s)&=C_O\frac{\log\log(1/s)}{\log(1/s)}
+o\!\left(\frac{\log\log(1/s)}{\log(1/s)}\right),\\
\mathcal A_{\mathrm{Palm}}(s)&=\frac{\tau_{\min}}{\bar m_O}C_O
\frac{\log\log(1/s)}{\log(1/s)}
+o\!\left(\frac{\log\log(1/s)}{\log(1/s)}\right).
\end{aligned}
$$

这是 Abel 时间平均的首项；[逐点回返](appendix-h-native-pointwise-return.md#ou-native-pointwise-return-law)由真实时长层的独立乘积估计证明，以下 Abel 证明不承担 Tauberian 推断。

**精确持时变换。** 令 $Q_z(t)_{xy}$ 为从 $x$ 以时长 $t$ 到 $y$ 的单步概率，逐一累加地址。每个 $Q_z(t)$ 对称且行和为 $f_{O,z}(t)$。定义

$$
\begin{aligned}
B_z(s)&=\sum_{t\in T_O}e^{-st}Q_z(t),\qquad P_z=\sum_tQ_z(t),\\
\phi_z(s)&=\sum_t e^{-st}f_{O,z}(t),\qquad
g_z(s)=\frac{1-\phi_z(s)}{s m_z},\qquad L_z=I-P_z.
\end{aligned}
$$

从历元开始，尚未完成第一条边的存活变换为 $(1-\phi_z(s))I/s$。按第一条完成边分解，更新方程给源状态转移矩阵的变换为 $(1-\phi_z(s))(I-B_z(s))^{-1}/s$。从平稳切口开始，待完成边及残时 $r$ 的联合密度为 $Q_z(t)\,dr/m_z$，$0<r<t$。因此首条完成边的变换为 $(P_z-B_z(s))/(m_zs)$，首残时的存活变换为 $1/s-(1-\phi_z(s))/(m_zs^2)$。将此首段接到历元更新方程，得到精确恒等式

$$
\begin{aligned}
s\widehat F_z(s)&=I-g_z(s)L_z(I-B_z(s))^{-1},\\
F_z(t)_{xy}&=\Pr_z(X(t)=y\mid X(0)=x).
\end{aligned}
$$

由于 $\phi_z(s)<1$，逆矩阵存在。这一步保留源保持观测，并未将它替换成指数持时链。

**控制全部标记的有限矩阵论证。** 各 $Q_z(t)$ 的行和恒定，所以

$$
I-B_z(s)=(1-\phi_z(s))I+L_{B,z},\qquad
L_{B,z}:=\phi_z(s)I-B_z(s)\ge0.
$$

图能量逐边比较，连同 $1-e^{-st}=s\int_0^t e^{-sr}dr$，给出二次型界

$$
\begin{aligned}
e^{-s\tau_{\max}}(s m_z I+L_z)
&\le I-B_z(s)\le s m_z I+L_z,\\
e^{-s\tau_{\max}}&\le g_z(s)\le1.
\end{aligned}
$$

在常数的正交补上取逆，再与 $L_z\ge0$ 相乘取迹。即使这些矩阵不交换，$\operatorname{tr}(L_zD^{-1})=\operatorname{tr}(L_z^{1/2}D^{-1}L_z^{1/2})$ 仍保序，且 $\operatorname{tr}[L_z(s m_zI+L_z)^{-1}]\le d-1$。所以精确变换给

$$
\frac1d\operatorname{tr}s\widehat F_z(s)-\frac1d
=\frac1d\sum_{\ell=2}^d\frac{s m_z}{s m_z+\nu_\ell(z)}+O(s),
$$

误差对所有 $z\ge0$ 一致，常数只依赖固定轨道的 $d,\tau_{\max}$。对任意概率标记律混合仍是 $O(s)$。这里的分式只是证明中的比较量，实际过程仍由 $F_z$ 描述。

现有 $\tau_{\min}\le m_z\le\tau_{\max}$ 使每个 $b>0$ 模式的分式在 $\lambda=(1\pm\epsilon)\log(1/s)/(\kappa b)$ 两侧分别一致趋于零与一。较低标记侧的误差为 $O(s^\epsilon)$，有限标记部分亦如此；沿用上面的尾部夹逼即可得到相同首系数。$b=0$ 模式贡献 $O(s)$。最后，有限时长律在 $z\to\infty$ 集中于 $\tau_{\min}$，故 $m_z\to\tau_{\min}$，而

$$
\sum_{\lambda>T}\frac{p_\lambda m_{\kappa\lambda}}{\bar m_O}
\sim\frac{\tau_{\min}}{\bar m_O}q(T).
$$

用 $\sup_{\lambda>T}|m_{\kappa\lambda}-\tau_{\min}|\to0$ 直接控制差即可，不需谱矩。所有拉普拉斯积分和标记求和因转移概率有界且 $\sum\alpha_\lambda=1$ 可交换。顶层连通时，一致正谱隙还给 $\mathcal A_\alpha(s)=O(s)$；其逐点指数界另由[停止乘积证明](appendix-h-native-pointwise-return.md#ou-native-pointwise-boundaries)给出。

### 源状态松弛之后仍可见的跳跃记忆 {#ou-native-window-memory}

`ARGUED` 在同一固定轨道的任一上述平稳准备下，取 $0<h<\tau_{\min}$，用有限窗有界读数

$$
J_h(t)=\mathbf1\{X(t+h)\ne X(t)\}
$$

记录是否发生一次跳跃。窗内至多一次指令完成，且严格合格边总改变完整射线，所以擦去地址后仍可读此量。平稳残时公式给 $\mathbb E_zJ_h(0)=h/m_z$。每次完成在时间轴上贡献长为 $h$ 的读数区间；这些区间不交，边界误差至多 $2h$。给定标记后，完整时长独立同分布且有界，强律给 $S_n/n\to m_z$；初残时有界，逆计数不等式给完成计数 $C(T)/T\to1/m_z$。因此

$$
\frac1T\int_0^T J_h(t)dt\longrightarrow\frac h{m_z}
\quad\text{几乎必然}.
$$

$$
\lim_{T\to\infty}\frac1T\int_0^T
\operatorname{Cov}_\alpha(J_h(0),J_h(t))dt
=h^2\operatorname{Var}_\alpha(1/m_{\kappa\lambda}).
$$

第二式的证明只需将第一式乘以 $J_h(0)$，以有界收敛取期望，再用条件均值 $h/m_z$，减去无条件均值的平方。因此无需假定逐点混合或非算术持时，也不把 Cesàro 协方差误作逐点极限。原完整多标记律在非恒定时长轨道上给严格正值：有限和微分得 $m'_z=-\operatorname{Var}_z(\tau)<0$，两种 $\alpha$ 都保留全部标记。常时长例外、单标记准备或边界 $\kappa=0$ 时方差为零；一般准确判据是 $m_{\kappa\lambda}$ 在所用 $\alpha$ 下是否几乎处处恒定。

这给[持久后验](#ou-native-persistent-posterior-detail)与[平稳路径记忆](appendix-a-actual-body-transport.md#ou-native-stationary-mark-memory)一个显式观测后果：历元与[真实时间逐点回返](appendix-h-native-pointwise-return.md#ou-native-pointwise-return-law)的超额消失，并不使相隔很远的跳跃窗失去共同标记。结论针对完整射线与固定轨道；圆弧体注册可隐藏跳跃，不同轨道也没有共同正的时长下界。源保持规则、正权 $w$、增益 $\kappa$、时间准备及物理钟校准都是既定 `MODEL` 合同。RH 提供算术谱的位置，不选择这些动力学合同，也不由此推出物理统一。

<a id="ou-native-censored-epoch-filter-detail"></a>

**未完成指令的年龄删失。** `ARGUED` 将历元记录延至一个
[源保持原始钟切口](appendix-a-actual-body-transport.md#ou-native-raw-cut-prediction)，
并采用其中没有提前预览未完成边的合同。若门址已经披露，应使用[完整门址记录的密度与后验](appendix-h-native-record-posteriors.md)，其中首尾待完成选择、同窗短慢比较与付费回返采用同一个固定原生模型。
从原历元乘积准备出发，已完成 $n$ 条指令、总时长 $S_n$，当前已观测年龄为 $a$，
且此后没有新跳跃时，$H_{O,z}(a)=\sum_{t>a}f_{O,z}(t)$ 给出精确后验

$$
\pi_{n,a}(\lambda)=
\frac{\pi_n(\lambda)H_{O,\kappa\lambda}(a)}
{\sum_\nu\pi_n(\nu)H_{O,\kappa\nu}(a)}.
$$

将前述 $\pi_n$ 代入，即得似然
$p_\lambda e^{-\kappa\lambda S_n}D_O(\kappa\lambda)^{-n}H_{O,\kappa\lambda}(a)$
的归一化；已完成射线／地址记录的其他因子与标记无关。
可行年龄满足 $0\le a<\max T_O$，每个有限标记的存活因子均正且至多一，
所以分母有限且正。在 $a=0$ 时 $H=1$，恢复原历元后验；
在支持时长处用严格 $t>a$。切口后的首条边按存活条件化，完成后仍用原持久核。

平稳准备须采用自己的初始律。
令 $\bar m_O=\sum_\lambda p_\lambda m_O(\kappa\lambda)$。
给定完整当前射线，
[两种平稳准备](appendix-a-actual-body-transport.md#ou-native-raw-clock-preparations)
的标记／年龄联合密度分别为

$$
\begin{aligned}
P^{\mathrm{Palm}}(\lambda,A\in da\mid x)
&=\frac{p_\lambda H_{O,\kappa\lambda}(a)}{\bar m_O}\,da,\\
P^{\mathrm{comp}}(\lambda,A\in da\mid x)
&=\frac{p_\lambda H_{O,\kappa\lambda}(a)}{m_O(\kappa\lambda)}\,da.
\end{aligned}
$$

因为 $\int_0^\infty H_{O,z}(a)da=m_O(z)$，两式均归一。
观察年龄时，标记后验分别正比于 $p_\lambda H_{O,z}(a)$ 和
$p_\lambda H_{O,z}(a)/m_O(z)$；隐藏年龄时，积分所得分别正比于
$p_\lambda m_O(z)$ 和 $p_\lambda$。年龄条件式是几乎处处的正规条件密度，
存活公式在每个可行年龄给出自然版本。实际历史改变后须继续条件化其联合律。

**有限记录、总体律与无界流逝时间。** 在原历元准备或这两种平稳准备下，
有限数据仍不证明实际标记：给定初始射线，合法有限词及可行存活因子对每个标记均正。
平稳未知年龄的精确等待时间应使用 Lebesgue 密度，而非声称每个精确读数有正点概率；
在任意有限时间窗，各标记的记录律互相绝对连续。
固定轨道的正最小时长使该窗只含有限跳跃，合法词可数，密度的可行支撑与标记无关。
任何几乎必然有限、非预见的停止规则也无零错误证书：
若证书事件有正概率，它与某个有限时间停止事件的交集已有正概率，
上述绝对连续性使同一事件在另一标记下仍有正概率。

已知年龄时，精确首跳总体律在两个不同存活总时长 $t_1,t_2>a$ 上的概率比
仍按[历元总体反演公式](appendix-a-hopf-fiber-clocks.md#ou-native-clock-history-identification)恢复 $z$，
其中 $f_j$ 换为 $f_{O,z}(t_j)/H_{O,z}(a)$。
若只存活一种时长，首跳总体律不识别 $z$，其后完整指令仍可识别。
在明确的平稳相位合同下，给定 $x,z$、隐藏年龄时则有

$$
\Pr(R>r\mid x,z)=\frac{\sum_t(t-r)_+f_{O,z}(t)}{m_O(z)},\qquad
\Pr(R\le r\mid x,z)=\frac r{m_O(z)}\quad(0<r<t_*(O)).
$$

这是对边内相位积分，故精确条件总体律先给出 $m_O(z)$，再在例外外恢复 $z$。
它不把未观测年龄当作数据，也不适用于任意另选的年龄律或已混合标记的个体归属。

从任一切口到第 $n$ 次完成的时间为 $U_n=R_0+\sum_{j=1}^{n-1}\tau_j$。
首残余有界，故 $R_0/n\to0$；复用[完整时长极限](appendix-a-hopf-fiber-clocks.md#ou-native-clock-history-identification)得 $U_n/n\to m_O(z)$。
若 $C(t)$ 为切口后已完成数，非爆炸及有限最大时长使 $C(t)\to\infty$，
而 $U_{C(t)}\le t<U_{C(t)+1}$ 推出 $C(t)/t\to1/m_O(z)$ 几乎必然。
这需要 $t\to\infty$；在例外外，它连隐藏初始年龄时也恢复 $z$。
例外质量在原历元准备及 $P^{\mathrm{comp}}$ 下仍为 $24/Z$，
在 $P^{\mathrm{Palm}}$ 下为 $(24/Z)\log2/M_\mu$，恢复结论分别作用于其补集。
已知增益才给出 $\lambda=z/\kappa$；正负号、同绝对纵坐标的出现标签和相对权重未知时的
$z\mapsto z+c$、$w(u)\mapsto w(u)u^{-c}$ 校准歧义仍如原历元论证。
源保持切口没有改变原有几何、连续端点极限或最近端点反射检验的观测合同。

<a id="ou-native-source-holding-reflection-detail"></a>

**源保持原始钟的反演与全射线反射形式。** `ARGUED`
在[原始钟的平稳准备](appendix-a-actual-body-transport.md#ou-native-raw-clock-preparations)中，
每条指令完成之前始终读其源射线。这个完整射线过程的普通用时反演恰在准备集中于
[恒时长例外 $\mathcal E$](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-native-mark-erasure)时成立。
然而，包括这些可逆例外在内，每个指定的平稳分量概率都在完整射线柱代数上有严格负的
OS 配对，且两个正时刻的读数已足够。问题在于保持区间归属哪一个端点，以及实际时间切口所见的区间长度。

保持时间与后继方向的依赖是半 Markov 反演理论中的既有问题，参见 Ertel、van der Meer 与 Seifert，
[*Operationally Accessible Uncertainty Relations for Thermodynamically Consistent Semi-Markov Processes*, §II.5](https://arxiv.org/html/2111.13113#S2.SS5)
的方向—时间独立性条件。以下直接证明此原生过程的精确结论，包含原子时长及隐藏标记混合，不借用该文连续密度表述的未核对推广。

沿用全部 64 地址及重数、带符号守卫 $0<u<1$、有限严格正权重、每条路径上的有限标记值
$z=\kappa\lambda$（保留完整可数谱混合）和原逐指令条件复合律；实载体的权重为 Borel 函数。
以 $i=(O,\lambda)$、$m_i=m_O(z)$、$\delta(O)=\min T_O>0$ 表示既有分量数据，
$p_i(x,y)$ 为擦去地址后的完整射线历元核，$\pi_O$ 为轨道上均匀射线律。
逆地址使 $p_i$ 对称，完整时长直方图在轨道上恒定，故在 $P_i$ 的时间切口，
源射线律也为 $\pi_O$：每个源点的总长度偏置恰为同一 $m_i$。
取任意分量概率 $\alpha(di)$，允许轨道与标记相关，记 $P_\alpha=\int P_i\alpha(di)$。
不假设 $J_\alpha=\int m_i^{-1}\alpha(di)$ 有限，也不假设跨轨道的统一时长下界。

这里反射为 $(\Theta X)(t)=X(-t)$，不插入空间反射 $F$。
完整射线未来柱代数包含任意有限个正时刻射线的所有有界 Borel 函数；
OS 正性指其上每个 $F$ 都有 $Q_\alpha(F)=\mathbb E_{P_\alpha}[\overline{F(\Theta X)}F(X)]\ge0$。
每个确定时刻为历元的概率在各分量上为零，混合后仍为零。
若在右连续、有左极限的路径空间上定义反射，则用 $X((-t)-)$；它与上述约定给出相同的确定时刻柱律。
以下全路径的全变差也采用这个右连续版本。
每个合法地址都改变完整射线，否则绝对重叠为一，违反守卫。
相邻合法射线因而给出时长
$\tau(x,y)=-\log|q_x\cdot q_y|$，其中 $q_x,q_y$ 为单位代表。
绝对值只解码已合法的正重叠，不增加负重叠边。

**反演的精确分类。** 令 $\mathscr S$ 为这样的双侧射线路径事件：每个保持 $x_n$ 的完整区间，
其长度为 $L_n=\tau(x_n,x_{n+1})$。
各路径在紧时间窗内只有有限次真实跳跃，故稠密有理时刻的完整射线读数恢复这些区间、相邻射线及长度；
$\mathscr S$ 因而为可测事件，且 $P_\alpha(\mathscr S)=1$。
反演后同一区间的后继是 $x_{n-1}$，所以反演路径满足 $\mathscr S$ 恰要求
$L_n=\tau(x_n,x_{n-1})=L_{n-1}$ 对每个 $n$ 成立。
在 $\mathcal E$ 外，[原条件时长律](#ou-native-persistent-posterior-detail)为含至少两个正概率值的独立同分布律。
全部未来完整时长相等的概率为零：若各值概率为 $a_j$，前 $N$ 条相等的概率为
$\sum_j a_j^N\to0$。平稳切口只将当前边按其长度偏置；后续完整指令仍服从原条件律。
故 $\Theta_*P_i(\mathscr S)=0$ 在例外外成立。
在 $\mathcal E$ 上全部时长为 $\ell=\log2$，核与标记无关且可逆；
反向排列平稳历元射线并令均匀相位 $r\mapsto\ell-r$ 保持 $P_i$。
写 $e_\alpha=\alpha\{i:O\subset\mathcal E\}$，即得

$$
P_\alpha=\Theta_*P_\alpha\quad\Longleftrightarrow\quad e_\alpha=1,
\qquad
\|P_\alpha-\Theta_*P_\alpha\|_{\mathrm{TV}}=1-e_\alpha,
\quad \|P-Q\|_{\mathrm{TV}}:=\sup_B|P(B)-Q(B)|.
$$

全变差下界由 $\mathscr S$ 给出，因为 $\Theta_*P_\alpha(\mathscr S)=e_\alpha$；
上界由两律共有的、质量为 $e_\alpha$ 的例外子测度给出。
该事件不读标记，因此隐藏标记、显示标记及分量混合均有同一结论。
有理时刻柱集生成这些路径的可测结构，故非反演不变性也必在某个有限柱律上出现。
精确全变差公式针对完整无限路径，并不声称每个有限窗口或每种稀疏采样都奇异，亦不给出有限记录的判别速率。

**没有统一时长下界时的负柱函数。** 对任一有界实射线读数 $f$，在固定分量及
$0\le u<\delta(O)$ 上至多跨过一次跳跃。相位积分中，跨过下一历元的区间长度恰为 $u$，故

$$
\begin{aligned}
\mathbb E_{P_i}(f(X_u)-f(X_0))^2
&=\frac{u}{m_i}\mathbb E_{Q_i}(f(x_1)-f(x_0))^2,\\
R_i^f(u):=\mathbb E_{P_i}[f(X_0)f(X_u)]
&=\pi_O(f^2)-\frac{u}{2m_i}\mathbb E_{Q_i}(f(x_1)-f(x_0))^2.
\end{aligned}
$$

第二式仅用平稳性把平方增量展开，不要求源保持路径本身反演不变或为 Markov 过程。
为得到同一个混合律上的检验，令 $B_n=\{O:\delta(O)\ge1/n\}$。
有限合法重叠公式使 $\delta$ 为完整当前射线可读的 Borel 不变量；$B_n$ 递增覆盖全部轨道。
选 $\alpha(B_n)>0$，置 $\epsilon=1/n$。
十个投影坐标 $\phi_{ab}([q])=q_aq_b$（单位 $q$，$0\le a\le b\le3$）分离完整射线。
每条合法边都改变至少一个坐标，所以至少一个 $\phi=\phi_{ab}$ 满足

$$
\begin{aligned}
A&=\int_{B_n}\pi_O(\phi^2)\,\alpha(di)>0,\\
b&=\int_{B_n}\frac{\mathbb E_{Q_i}(\phi(x_1)-\phi(x_0))^2}{2m_i}\,\alpha(di)>0.
\end{aligned}
$$

取 $h(x)=1_{B_n}(O(x))\phi(x)$。这是原律中的当前射线观测，不是另行条件化的物理准备。
在 $B_n$ 外它沿整条路径为零；在 $B_n$ 上 $m_i\ge\epsilon$，故
$b\le2\|\phi\|_\infty^2/\epsilon<\infty$。
积分上述恒等式得到 $R_h(u)=A-bu$，$0\le u<\epsilon$。
这个步骤只积分有界局部强度，适用于 $J_\alpha=\infty$，无需交换发散的全局导数与积分。

给定任意未来窗口 $(0,T)$，选不同的正时刻 $s,t<T$，足够小使
$2\max(s,t)<\epsilon$ 且 $R_h(2t)>0$。
由平稳性，$h(X_s),h(X_t)$ 的普通反射矩阵及其行列式为

$$
H=\begin{pmatrix}A-2bs&A-b(s+t)\\A-b(s+t)&A-2bt\end{pmatrix},
\qquad \det H=-b^2(s-t)^2<0.
$$

因此实际两时刻柱函数
$F=h(X_s)-R_h(s+t)h(X_t)/R_h(2t)$ 满足
$Q_\alpha(F)=\mathbb E_{P_\alpha}[\overline{F(\Theta X)}F(X)]=\det H/R_h(2t)<0$。
上述负性甚至在完整连续射线柱代数和投影坐标多项式柱代数中成立。
确实，时间切口边际是紧空间 $\mathbb{RP}^3$ 上的 Borel 概率，有理支撑情形也如此。
连续函数在其 $L^2$ 中稠密，而投影坐标分离点且含常数，Stone–Weierstrass 定理使其多项式一致稠密于连续函数。
故可用这些多项式逼近 $h$，取该 $L^2$ 范数。平稳性给出各正、负测试时刻相同的逼近误差；
Cauchy–Schwarz 不等式使有限个反射乘积收敛，足够好的有限次逼近仍有严格负配对。
这个论证不要求跳跃路径连续。固定已知完整轨道时，[统一有限证书](appendix-h-native-uniform-reflection-certificate.md#ou-native-uniform-certificate)将这个仿射证明推进为预定时间、系数与几何负裕量，并给出合法体多项式、读数／时间误差和独立整记录的置信界；任意轨道混合仍保留这里的存在性范围。

**可逆例外也有显式负值。** 在有理单位载体上，例外为十二条 Hurwitz 射线。
置 $h_H(x)=1_{\{x=[1]\}}$，它在其他原生轨道上为零。
若该轨道的时间质量为 $e_H>0$，均匀源律及恒时长 $\ell$ 给出
$R_H(u)=(e_H/12)(1-u/\ell)$，$0\le u<\ell$：一次合法跳跃必离开 $[1]$。
取 $s=\ell/8,t=\ell/4$，则

$$
Q_\alpha\bigl(4h_H(X_s)-5h_H(X_t)\bigr)=-\frac{e_H}{24}.
$$

Hurwitz 单独准备因而给出 $-1/24$，尽管其路径可逆且标记可擦去。
对原有理高度律，三种准备的精确例外时间质量分别为

$$
e_{\mathrm{comp}}=\frac{24}{Z},\qquad
e_{\mathrm{Palm}}=\frac{24\ell}{ZM_\mu},\qquad
e_{\mathrm{mark}}=\frac{24\ell}{Z}\sum_\lambda\frac{p_\lambda}{B_\mu(\kappa\lambda)}.
$$

这些数均严格介于零一之间，因为非例外轨道亦有正质量，且所有准备密度有限、严格正。
上述显式负值依次为 $-1/Z$、$-\ell/(ZM_\mu)$ 及
$-(\ell/Z)\sum_\lambda p_\lambda/B_\mu(\kappa\lambda)$；全路径反演距离分别为 $1-e$。
实载体例外有 24 条射线，在另行指定的 Haar 准备中为零测，三种绝对连续悬挂均有 $e=0$。
它们的正、反完整路径律因而互相奇异；其 OS 负性由 $B_n$ 的正质量局部化证明，不能用 Haar 零测的 Hurwitz 原子代替。

对一般局部化读数，斜率为零恰当条件是几乎每个选定分量上每条合法边的读数差为零；
[锐角连通性](appendix-a-actual-body-transport.md#ou-boundary-full-acute-orbits)使之等价于轨道常值。
轨道不变量及单独可见的持久标记沿各路径恒定，其代数有 $Q(F)=\mathbb E|F|^2$。
行列式在此零能量情形或 $s=t$ 时为零；完整射线代数总能选出上述 $b>0$ 的读数。
所以结论不排除更小代数的正性。单一有限标记、隐藏标记或 $\kappa=0$ 均不改变这些几何支撑与负性论证；
零权重或删去边的无限倾斜极限则已改变前提。

本段计算使用平稳源保持准备；零年龄的历元起始实验仍是另一实验。
两指令历元的 $P_\lambda^2$ 链路正性使用其 Markov 切口；下述 Pell 最近端点观测使用反向不变的块中点约定。
两者都不把出边相关的源保持区间变成普通用时上的正反射形式。
[真实位置的局部绝对连续判据](#ou-actual-position-os-obstruction-detail)适用于连续路径，不能直接用于这里的跳跃路径。
经典 RH 仍为 [@thm-ou-ch03-imported-rh] 的已证输入；这里对指定原生过程的概率推导不增加物理认同或新的 Lean 验证声明。

<a id="ou-native-registered-body-reflection-detail"></a>

**实际注册体上的反演与两时刻负配对。** `ARGUED` 塌缩未来尖端会隐藏部分指令；
它是否也会隐藏普通用时反演的障碍？对上述同一个过程，答案由下列精确结论给出。
采用[整个虚部空间的实际边界与几何依赖](appendix-a-actual-body-transport.md#ou-boundary-body-reflection-dependencies)，
令 $Y(t)=\rho(X(t))\in K$、$P_\alpha^Y=\rho_*P_\alpha$，这里推前逐时作用于路径。
沿用原 64 地址、重数、严格带符号守卫 $0<u<1$、原时长 $\tau=-\log u$、有限严格正权重
（实载体上为 Borel）、每路径一个有限持久标记 $z=\kappa\lambda$ 及原条件逐指令组合。
允许 $\kappa=0$、任意轨道／标记相关的分量概率 $\alpha$、隐藏标记、无统一时长下界及 $J_\alpha=\infty$。
有理单位准备与另行指定的实／Haar 准备各在自己的载体上使用相同论证，不增加其他平方类的有理准备。
反射仍为普通时间反射 $\Theta Y(t)=Y((-t)-)$，不含几何 $F$。
沿用 $e_\alpha=\alpha\{i:O\subset\mathcal E\}$，则

$$
P_\alpha^Y=\Theta_*P_\alpha^Y\ \Longleftrightarrow\ e_\alpha=1,
\qquad
\|P_\alpha^Y-\Theta_*P_\alpha^Y\|_{\mathrm{TV}}=1-e_\alpha,
\quad \|P-Q\|_{\mathrm{TV}}=\sup_B|P(B)-Q(B)|.
$$

此外，对每个 $\alpha$ 及每个 $T>0$，存在不同的 $s,t\in(0,T)$、实际环境坐标
$(U,W_1,W_2,W_3)$ 的实多项式 $p$ 及实数 $c$，使

$$
F=p(Y_s)-c\,p(Y_t),\qquad
Q_\alpha^Y(F):=\mathbb E_{P_\alpha^Y}[\overline{F(\Theta Y)}F(Y)]<0.
$$

下面分别证明全路径事件与有限柱函数的结论。

**只读取非塌缩区间的路径事件。** 令 $\mathscr S_K$ 要求：每个完整的、极大的恒值区间，
若当前体状态 $b\ne C$ 且紧接着的体状态 $c\ne C$，其长度必须等于
$\tau(\rho^{-1}b,\rho^{-1}c)=-\log|q_b\cdot q_c|$，其中取单位射线代表。
在正向过程的这些区间上，相邻原像是一条已经合法的边；绝对值仅复原其正重叠，不接纳负重叠边。
该事件完全不约束 $C$ 的保持区间：一个这样的区间可以合并多条不可见的尖端内指令。
非塌缩纤维是单点，且合法边改变完整射线，所以每个被检验的非塌缩区间恰为一条原始源保持区间。
由此 $P_\alpha^Y(\mathscr S_K)=1$。

这个事件是体路径可测的。每个紧时间窗内只有有限次原始跳跃，故也只有有限次可见跳跃。
每个非空恒值开区间都含有理时刻；从这些读数可用有理上下确界复原该区间的两端、长度及紧接着的状态。
例如，对区间内有理时刻 $r$，右端是满足所有 $v\in[r,a)\cap\mathbb Q$ 都有 $Y(v)=Y(r)$ 的有理 $a>r$ 的上确界，
左端同理；右端后的有理读数极限给出后继。按有理时刻枚举并去重，便得到全部完整区间。
所有这些运算及非塌缩逆映射均为 Borel，因此对全部这些区间施加所列等式定义可测事件。
未完成或无穷长区间不参加检验；在所述分量律下，有限不可约链反复到达非塌缩点，尖端内的连续隐藏运行也几乎必然终止。

对每个非例外分量，体页证明的非塌缩路径 $Ly\to Lq\to Lz$ 几乎必然反复出现，且
$\tau(Ly,Lq)\ne\tau(Lq,Lz)$。正向中央区间保持 $\rho(Lq)$，长度是 $\tau(Lq,Lz)$；
反向后其后继变为 $\rho(Ly)$，所以 $\mathscr S_K$ 要求另一个不等的长度 $\tau(Lq,Ly)$。
因此 $\Theta_*P_i^Y(\mathscr S_K)=0$。
在 $\mathcal E$ 上，已有的全射线反演证明给出恒时长 $\ell=\log2$ 的可逆平稳律，
逐时确定性注册保持这个反演不变性，即使若干尖端区间合并亦然。
故 $\Theta_*P_\alpha^Y(\mathscr S_K)=e_\alpha$。
这个事件给出全变差下界 $1-e_\alpha$；正反两律共有的可逆例外子测度质量为 $e_\alpha$，给出相同上界，
并证明所列充要条件。事件无需读取标记、轨道标签、地址或尖端内方向，任意隐藏分量混合也不能抵消此障碍。

**在原准备中局部化体读数。** 保留全射线证明的 $\delta(O)=\min T_O>0$、
$B_n=\{O:\delta(O)\ge1/n\}$。它们是有限合法重叠公式定义的 Borel 轨道不变量，递增覆盖所有轨道。
选 $\alpha(B_n)>0$，置 $\epsilon=1/n$，使用体页的连续读数 $k$，并定义

$$
h(b)=\begin{cases}
1_{B_n}(O(\rho^{-1}b))\,k(b),&b\ne C,\\
0,&b=C.
\end{cases}
$$

这是有界 Borel 体读数。由于 $k(C)=0$，其拉回在所有射线上恰为 $1_{B_n}(O(x))k(\rho x)$，
包括来自不同轨道而注册到同一尖端的输入。
它在未选分量的整条路径上为零，没有改换或条件化物理准备；以下历元表达式中将 $k(\rho x)$ 简写为 $k(x)$。
对选中分量及 $0\le u<\epsilon$，前述平稳相位积分的至多一次原始跳跃公式适用，给出

$$
\begin{aligned}
R_h(u)&=\mathbb E[h(Y_0)h(Y_u)]=A-bu,\\
A&=\int_{B_n}\pi_O(k^2)\,\alpha(di)>0,\\
b&=\int_{B_n}\frac{\mathbb E_{Q_i}(k(x_1)-k(x_0))^2}{2m_i}\,\alpha(di)>0.
\end{aligned}
$$

正性由 $k$ 在每个轨道的严格正边能量保证，且 $0\le k\le1$、$m_i\ge\epsilon$ 给出 $b\le1/(2\epsilon)<\infty$。
尖端到尖端的隐藏边贡献零增量，未把合并的体保持区间当作单条原始指令。
因此即使全局强度发散，此积分也只使用受控的局部强度。
在任意 $(0,T)$ 内选不同的充分小正数 $s,t$，使 $2\max(s,t)<\epsilon$ 及 $A-2bt>0$。
平稳性给出反射矩阵的行列式 $-b^2(s-t)^2$，故取 $c=(A-b(s+t))/(A-2bt)$ 就有

$$
Q_\alpha^Y\bigl(h(Y_s)-c h(Y_t)\bigr)
=-\frac{b^2(s-t)^2}{A-2bt}<0.
$$

最后将这个实际体读数换为坐标多项式。时间切口边际 $\mu_K$ 是紧 $K$ 上的 Borel 概率，
即使准备只在有理单位射线上支撑也如此。
连续实函数在 $L^2(\mu_K)$ 中稠密；环境坐标分离 $K$ 的点且含常数，
Stone–Weierstrass 定理使坐标多项式一致稠密于连续函数。
故可取实多项式 $p_j\to h$ 于该 $L^2$，并令 $F_j=p_j(Y_s)-c p_j(Y_t)$。
平稳性给出正向及反射两侧的误差均至多 $(1+|c|)\|p_j-h\|_2$；
Cauchy–Schwarz 将 $Q(F_j)-Q(F)$ 控制为这两个误差乘以有界的 $L^2$ 范数之和。
于是 $Q(F_j)\to Q(F)<0$，某个有限次多项式便是所需见证。
次数、测试时间和负值大小可依赖 $\alpha$；这里没有统一实验分辨率或次数上界。

在有理 Hurwitz 例外上，原来的 $h_H$ 正是过去尖端的指示函数，因其原像只有 $[1]$，
所以已有显式值 $Q(4h_H(Y_{\ell/8})-5h_H(Y_{\ell/4}))=-e_H/24$ 原样成立。
实载体例外中的其他平方类即使有不可见尖端内边，也由一般 $k$ 论证覆盖。
原有三种有理准备的 $e$ 及其 $1-e$ 公式均保留；三种实 Haar 悬挂仍有 $e=0$，所以完整正反体路径律互相奇异。
这一个无穷路径结论不表示每个有限窗口、每种稀疏采样都奇异，也不给出有限记录辨别速率。
当 $e<1$，有理时刻柱事件生成路径可测结构，故至少某个有限确定时刻体柱律不反演不变。
当选定读数边能量为零或 $s=t$，行列式为零；沿路径恒定的不变量代数仍有 $Q(F)=\mathbb E|F|^2$。
完整体代数始终包含上面构造的正能量读数，故包括 $e=1$ 在内都不满足普通 OS 正性。
这些是已有 `MODEL` 上的书面推导；经典 RH 保持为 [@thm-ou-ch03-imported-rh] 的已证冻结输入。
[四项零拟合物理推导](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-4)仍为 $0/4$。

**实际总弧钟的哪些筛选保持正性？** 在有限状态空间上取对称非负边核 $A$ 及对称正边时长 $\tau_{xy}$。对正总时长上的实函数 $f$，构造未归一化两指令核

$$
K_f(x,y)=\sum_z A(x,z)A(z,y)f(\tau_{xz}+\tau_{zy}).
$$

筛选对每一种此类对称边核及时钟保持正半定，当且仅当每个正时长有限列表 $s_i$ 对应的 $[f(s_i+s_j)]_{i,j}$ 均正半定。充分性来自每个固定中间点 $z$，其贡献矩阵 $[f(\tau_{xz}+\tau_{zy})]_{x,y}$ 在两指标乘以非负边权后仍正半定，并可求和。必要性只需取以一个中心连接时长列表对应各叶点的星图，单位边权与时长 $s_i$，则 $K_f$ 限制于叶点的两指令块恰为 $[f(s_i+s_j)]$。特别地，$\lambda\ge0$ 的指数筛选 $e^{-\lambda t}$ 的任意正混合均满足此判据。上述 Euclidean 伴随读数 $L$ 即为这种混合，其对实际弧钟的重加权无需选取恒定边时长。

对实际原生 Pell 弧，若按指定总时长精确条件化，也有严格的失效例。由 $X$ 到 $Y$ 的有向两地址路径 $(1,26)$ 的相邻正整数内积为 $u=t^2+2t,v=t^2+t$，故总时长 $\tau_*=-\log(uv/N^2)$。取精确总时长筛选 $f=1_{\{\tau_*\}}$。由于 $uv=t^2(t+1)(t+2)$，而 $(t+1)(t+2)$ 严格处于相邻平方数 $(t+1)^2,(t+2)^2$ 之间，整数 $uv$ 非平方。任意返回两步原生路径 $x\to z\to x$ 由对称性在两边具有同一内积，其内积乘积必为平方。这类路径的总时长均不等于 $\tau_*$。因此筛选矩阵每个状态的对角项为零，而给定两地址路径使 $K_f(X,Y)>0$。在仅于 $X,Y$ 分别取值 $1,-1$ 的反差上，其二次配对严格为负。此障碍对任意正锐角边权成立。偶分块与正 Laplace 筛选具有精确反射正性，实际逐指令总弧钟的精确选择则存在具体原生障碍。

**物理弧钟平稳化仍会失去反射正性。** 固定一个 Pell 轨道及持久绝对虚部标签 $\lambda$，使用 $P_\lambda^2$ 的平稳含地址两指令链。每块时长为实际总钟长 $\ell$，记 $a_\lambda=\mathbb E_\lambda\ell$。此有限载体上的块时长具有正的最小值 $m$。在块历元律上积分均匀相位 $r\in[0,\ell)$ 并除以 $a_\lambda$，得实际时间的平稳路径律。短于 $m$ 的时间平移可分为仍在本块的区间及进入下一块的区间，对后者用历元律的平移不变性，故保持该概率。重复及取逆得到任意时间平移的平稳性。沿路径反向且令相位 $r\mapsto\ell-r$ 时也保持该律，因为每个含地址块及其逆序逆地址块有相同平稳概率和时长。

在端点为 $Y_0,Y_1$ 的块内，观测前半段的 $F=f(Y_0)$ 与后半段的 $F=f(Y_1)$，其中三类反差 $f=(2,-1,-1)$。这一最近端点观测在反向同一物理时刻保持不变。对 $0<q<m/2$，正向实际时间平移 $q$ 仅在块中点前长为 $q$ 的相位区间改变 $F$，单独跨过块边界时两侧读同一端点。因此平稳自相关满足

$$
R_\lambda(q)=R_\lambda(0)-\frac{q}{2a_\lambda}\mathbb E_\lambda[(f(Y_1)-f(Y_0))^2]
=R_\lambda(0)-\frac{3q}{2a_\lambda}.
$$

最后一期望使用块历元下 $\|f\|^2=2,\langle f,P_\lambda^2 f\rangle=1/2$。取不同正测试时刻 $s,t$ 且 $2\max(s,t)<m/2$，Hankel 行列式为 $R_\lambda(2s)R_\lambda(2t)-R_\lambda(s+t)^2=-(3/(2a_\lambda))^2(s-t)^2<0$。因观测在反向下为偶，这是实际负 Euclidean 反射检验。混合各标签平稳时间律时同样成立，因 $a_\lambda\ge m$，平均斜率有限且严格负。在持久标签模型中，对一个状态的全部锐角出指令有 $a_\lambda=2\sum_e\tau_e w_e e^{-\kappa\lambda\tau_e}/\sum_e w_e e^{-\kappa\lambda\tau_e}$。其导数为 $-2\kappa\operatorname{Var}_\lambda(\tau_e)<0$，因为轨道上存在不同锐角内积。因此用于分块能量标定的平均时长也严格依赖谱标签。

**几何认同的 Haar 与选定射线约束。** 上述全有理平稳律无法实现全部标量 Omega Haar 矩。在实归一化 Haar 实现中，$k(q)=(\operatorname{Re}q)^2$ 的任意非负整数阶矩为 $C_j/4^j$，其中 $C_j$ 是 Catalan 数。其分布无原子，因为任一等值面是有限个纬面或极点的并，表面测度为零。可数支撑概率的标量分布必有原子 $s$。在 $[0,1]$ 上多项式 $[1-(x-s)^2]^n$ 值介于零一之间，点态趋于 $s$ 的指示函数。全部矩相等意味着这些多项式的期望相等，取极限得原子质量相等，矛盾。在有理状态时这些多项式的系数也是有理数。对有理射线的齐次标量读数障碍仍成立。实载体的权重 $w$ 取有限、严格正的 Borel 函数，以定义可测转移核。在实单位球上，实际归一化 Haar 测度通过各正交门作变量代换并与逆门配对而为这些原生对称内积权重的平稳测度，偶分块正性证明可扩展到该实载体。

上述既定有理高度律与实 Haar 律均有 $\mathbb E k=1/4$，而 $\mathbb E(k\circ F)=3/4$；[几何反射的原生路径检验](appendix-a-actual-body-transport.md#ou-boundary-native-geometric-reflection)给出这两个均值的 $G$ 不变性证明，以及全支撑有理律下固定两指令链路配对 $-\|Ph\|^2<0$（$h=k-1/2$）和持久 RH 标签扩展的完整论证。普通时间指标的链路反射正性仍由本节证明。

选定极小圆弧体还有独立的精确顶点约束。有理单位四元数的字面射影映射遗漏两个指定半拍射线 $[1:1:0:0]$、$[1:0:1:0]$，因为归一化要求有理数 $c$ 满足 $2c^2=1$。更一般地，有理射线的模平方的平方类在全部 64 原生正交门下不变。从平方类一的 $[1:0:0:0]$ 出发，即使允许整个有理射影载体，也不能到达平方类二的半拍射线。因而原定义选定子午线需要包含此平方类的顶点与连接映射，并将其指定过去–未来对合与物理反射交织。分块模型、实载体的 Haar 测度以及实际弧钟障碍给出了该映射的具体约束。

## 反足接通与至多三个谱带 {#ou-boundary-native-acute-three-bands}

`ARGUED` 固定一条完整有符号 Hurwitz 轨道，旋量与其反足第一次接通的阈值等于全轨道连通阈值 $B$。在接通之前，有符号分量总是反足成对。自由轨道的分量数可从 $288$ 经 $96$ 和 $24$ 降到 $1$，固定非自由轨道还可能跳过其中的递减。因此至多三个重叠层实际减少分量数并产生谱带。 [重叠层与回返概率](appendix-a-actual-body-transport.md#ou-boundary-native-acute-spectral-levels)

取符号积为 $+1$ 的四个四面体向量 $\alpha_i$，平方范数为三。设 $R$ 是四元数共轭旋转，令 $D_{ij}=\alpha_i^\mathsf{T}R\alpha_j$，$O_{ij}=(1+D_{ij})/4$。以 $(1,\alpha_i^\mathsf{T})/2$ 为行的矩阵是正交矩阵，它把 $\operatorname{diag}(1,R)$ 共轭为 $O$。于是 $O$ 正交、行列式为一，行和与列和都为一。阈值 $v>1/2$ 下，若 $O_{ij}\ge v$ 或 $O_{ij}\le 1/2-v$，该位置贡献一对互逆地址。前者左右符号积相同，后者反转右侧符号并取重叠 $1/2-O_{ij}$。此处可把重叠为一的地址计为自环。群坐标中的这类右增量固定起点，从而也固定对应的平移状态。

一行或一列若含两个入选位置，就同时出现两类地址。两项若属同一类，则和为一迫使剩余两项中至少一项属另一类。同一行的两个入选位置还迫使另一行有入选。令 $c=(4v-1)/3$。$D/3$ 的各行列和为零，平方范数为 $4/3$。若其余行均无入选，其他行每项绝对值都小于 $c$，故 $c^2>1/3$。从有入选的一行去掉两个合格项，取剩余中绝对值较小的 $p$，则 $p^2\le2/3-c^2<c^2$。其所在列的另外三项位于 $(-c,c)$，和为 $-p$，平方和严格小于 $2c^2+p^2$。在固定和的闭立方体截面上，最大值取在有两个坐标为 $c,-c$ 的顶点。按列平方范数和 $p$ 的上界，这三项的平方和为 $4/3-p^2\ge2c^2+p^2$，矛盾。转置即得列的结论。

两类地址均出现且左右各用到至少两个不同轴时，合格地址生成全群。在每对逆地址中取左侧符号积为正的代表，两类地址相除，左因子落入 $Q_8$，右因子在 $Q_8$ 外。取四次幂，左因子成为恒等元，右因子仍在 $Q_8$ 外。两侧都生成 $H$，因为两个不同轴在 $A_4$ 中给出不同的三阶子群。$Q_8$ 外的元素正规生成 $H$，其与一个坐标单位的交换子是 $Q_8$ 的非中心元，再经共轭得到其余坐标轴。于是生成群包含整个右因子，再由左投影满射得到全直积。这覆盖有重复行列的情形，以及单一匹配中混合两类的情形。

只有一类地址的部分匹配能扩为保定向的四面体轴映射，并满足指定符号。同号要求偶置换，反号要求奇置换后把四个向量取负。至多两条匹配时，可用未占位置选定奇偶性。若三条或四条匹配的奇偶性错误，按被迫的置换重排列，并在反号情形用 $J/2-O$ 代替 $O$，其中 $J$ 是全一矩阵。所得 $F$ 正交、行列式为负一，且固定全一向量。它的匹配对角元都不小于 $v$。其迹至多为二，故不可能有四条。若有三条，第四行无入选，中心化后各项绝对值小于 $v-1/4$，平方和为 $3/4$。因此 $v>(1+\sqrt3)/4>2/3$。

取 $F$ 在全一向量正交补中的单位 $-1$ 特征向量 $u$，以 $t$ 表示其余二维平面上的旋转余弦。对角元为
$$
F_{ii}=(1+3t)/4-(1+t)u_i^2.
$$
三个匹配对角元给出相应的 $u_i^2\le(1-v)/2<1/6$。设 $m=\max_{i\le3}|u_i|$，前三坐标具有同一弱符号。否则它们的绝对值位于 $[0,m]$，用零和条件表示第四坐标，在八个立方体角点取最大可得 $\|u\|^2\le6m^2<1$。同号时 $u_4^2+m^2\ge5/6$。将前三项绝对值写作 $m,a,b$ 后，此式等价于 $2m^2-4(a^2+b^2)+2m(a+b)+2ab\ge0$。左端对 $a,b$ 分别凹，且在 $[0,m]^2$ 四角非负。于是最小匹配对角元与 $F_{44}$ 之和至多为 $(1+3t)/2-(5/6)(1+t)\le1/3$。因此 $F_{44}\le1/2-v$，出现反类地址，排除了错误奇偶性。

轴映射提升为 $H$ 的正规化子，因为它置换八个字面半单位。由此可将匹配地址化为对角作用。单一互逆地址对生成三阶群，无法交换反足。两个匹配轴生成对角 $A_4$，并唯一确定轴映射。它们的共轭作用保持变换后起点的实坐标，该坐标必非零。若单位起点 $p$ 为纯虚，两轴的重叠均大于 $1/2$ 将要求两个平方投影 $|\langle p,\alpha_i\rangle|^2>2$，由 $4u_a-1=-3+2|\langle p,\alpha_i\rangle|^2$ 即得。两个秩一形式之和的最大特征值为四，所以平方投影和至多为四。因此未连通的分量均不含反足对，对非自由轨道也成立。

连通下界 $B\ge1/2$ 覆盖最后一次接通。在此之前，生成群只可能从平凡群到三阶群，再到十二阶对角群。实际轨道的分量数减少要求相应群包含为严格包含。每个未连通层的有符号与射影回返平台相同，因为射影的分量数和顶点数同时减半。对自由种子 $(6,3,1,0)/\sqrt{46}$，精确四元数运算给出 $44/46$、$40/46$、$39/46$ 三次递减。

### 三个谱带都出现时的自由轨道回返曲线 {#ou-boundary-native-acute-three-band-return}

`ARGUED` 设三个实际降低分量数的重叠层从高至低为 $U,V,B$，依次给出子群链 $1<C_3<D<G$，其中 $D$ 是扭对角的 $A_4$。顶层只有一对互逆地址，分量均为三角形。固定时间 $\tau$ 下，有符号与射影回返均趋于 $1/3+(2/3)e^{-3\tau/2}$。

在 $V$ 层，每个 $D$ 分量中的四个 $C_3$ 分量构成 $A_4$ 的自然四点作用。固定一点的稳定子循环置换其余三点。$C_3$ 外的 $r$ 条临界地址每次都离开当前分量，故压缩邻接的非对角权均为 $r/3$。计数拉普拉斯在每个 $D$ 分量上有三重特征值 $4r/3$。顶层行权重数为二，所以在时间 $\tau(U/V)^s$ 下，两种表示的回返均趋于 $1/12+(1/4)e^{-2r\tau/3}$。

到 $B$ 层，用正规化子把 $D$ 化为普通对角群。$(l,r)$ 的分量以 $x=l\bar r\in H$ 表示。当前分量混匀后，临界增量 $(a,b)$ 把 $x$ 送到 $l k a\bar b\bar k\bar r$，其中 $k$ 在 $H$ 上均匀。这等于在左侧乘以 $a\bar b$ 的一个均匀共轭元。记 $r_d$ 为新坐标中两个符号三元组的 Hamming 距离等于 $d$ 的临界字面地址数。$d=1,2,3$ 时，$a\bar b$ 的实部分别为 $1/2,0,-1/2$。距离零给出停留。

| 反足奇偶性 | 表示 | 计数拉普拉斯特征值 | 重数 |
| --- | --- | --- | --- |
| 偶 | 常数 | $0$ | 1 |
| 偶 | 非平凡商特征标 | $3(r_1+r_3)/2$ | 2 |
| 偶 | 伴随表示 | $r_1+4r_2/3+r_3$ | 9 |
| 奇 | 自然旋量 | $r_1/2+r_2+3r_3/2$ | 4 |
| 奇 | 两个商特征标扭转 | $5r_1/4+r_2+3r_3/4$ | 8 |

均匀共轭类平均按特征标除以维数作用。在逆元配对后，两个非平凡 $H/Q_8$ 特征标在奇数距离上的比值为 $-1/2$，在偶数距离上为一。实部为 $x$ 时，伴随表示与自然旋量表示的比值分别为 $(4x^2-1)/3$ 与 $x$，两个扭转再把旋量比值乘以商特征标。从行权和减去加权比值，得到表中谱值。所列表示的维数平方和为 $24$，给出整个正则表示。

对 $q=(6,3,1,0)/\sqrt{46}$，前两层分别使用一对和两对反号地址。按 $(-1,-1,1),(-1,1,-1),(1,-1,-1),(1,1,1)$ 编排四面体方向，其位置为 $(3,2)$ 及 $(1,3),(2,4)$。共同正规化子把匹配扩成置换 $(3,4,2,1)$ 并反转符号。到 $39/46$，同号位置 $(1,1),(4,4)$ 在对角坐标中加入四个距离一的地址。中间回返曲线为 $1/12+(1/4)e^{-8\tau/3}$。时间 $\tau(U/B)^s$ 下，偶与奇热迹分别趋于 $T_+=1+2e^{-3\tau}+9e^{-2\tau}$ 与 $T_-=4e^{-\tau}+8e^{-5\tau/2}$。有符号回返趋于 $(T_++T_-)/288$，射影回返趋于 $T_+/144$。给定返回起始射线时，反号回返概率趋于 $(1-T_-/T_+)/2$。

### 经过对角阶段后的首个反号回返项 {#ou-boundary-native-acute-critical-sign-onset}

`ARGUED` 若较强地址群经正规化变换已成对角群，则 $B$ 层只有 Hamming 距离一的地址在其分量之间移动。此时 $O$ 的同号对角线上至少两项大于 $B$，所有较强地址均在该对角线上。距离二地址将给出非对角元 $O_{ij}=B$。若 $i$ 或 $j$ 有较强对角元，相应行或列两项之和大于 $2B$，另有一项小于 $1/2-B$，给出更强的非对角地址。否则 $i,j$ 是余下两轴，两行在 $B$ 以上均无入选，由中心化平方范数得 $B\ge(1+\sqrt3)/4>2/3$。交换第 $i,j$ 两列，得到前述行列式为负的正交矩阵，三个对角元不小于 $B$。第四个至多为 $1/3-B<1/2-B$，同样给出更强的非对角地址。

若 $B$ 层有距离三的地址，某一行会有 $O_{ii}=1/2-B$。此行在 $B$ 以上无入选，因而 $B\ge(1+\sqrt3)/4$。写变换后的单位旋量为 $w+\mathbf v$，令 $r=\|\mathbf v\|$。两个较强对角重叠之和至多为 $2-r^2$，因为对应两个秩一形式之和的最大特征值为四。两项均大于 $B$，所以每个对角元至少为 $1-3r^2/2>3B-2>1/2-B$。距离三也被排除。

固定非自由轨道若有对角阶段，同样适用此压缩。稳定子经共轭保持各地址重叠，因此正规化较强子群。正规化对角群的地址对，其两个因子只差一个中心符号。相差负号的对会反转变换后起点的非零实坐标，所以有符号稳定子包含在对角群内。收缩后的有符号状态仍是 $24$ 个等权分量。在 $B$ 的时间尺度上，取 $\theta=\tau r_1/m_U$。收缩游走以 $\theta$ 为时间时，以单位速率在八个正实部半单位中均匀选跳。

给定返回起始射线，极限反号概率为
$$
\frac12\left(1-\frac{4e^{-\theta/2}+8e^{-5\theta/4}}{1+2e^{-3\theta/2}+9e^{-\theta}}\right)
=\frac{\theta^3}{384}+O(\theta^4)
\qquad(\theta\downarrow0).
$$
公式使用奇热迹与偶热迹之比。从几何上看，对角分量混匀后，反号需要三次正实部半单位跳跃。八个同一半单位连乘三次的有序三元组，乘积均为 $-1$。任意能以第三个正实部半单位补到 $-1$ 的前两项，其乘积实部必为 $-1/2$，故前两个符号三元组必须相同。因此三次项系数是 $(8/8^3)/3!$。

## 原生 Pell 类反差的精确真实用时更新律 {#ou-pell-elapsed-renewal-law-detail}

`ARGUED` 在上述 96 状态带符号 Pell 轨道与真实用时最近端点读数中，固定持续标记 $z=\kappa\lambda$。置 $D(z)=\sum_e w(u_e)e^{-z\tau_e}$，其中 $\tau_e=\log(N/u_e)>0$，求和遍历共同锐角邻接行并保留地址重数，且每步遵循原定条件转移律。对每个未归一化内积，两个非零类增量的出边数相等，这来自共轭不变性、逆向对称及可迁轨道上的计数。故给定任意过去，时长与类增量的条件分布为固定乘积分布，增量均匀取 $\{-1,1\}$。逐步迭代给出在给定标记下相继指令的这些变量独立。双步块时长 $L=\tau_1+\tau_2$ 有有限正支集、均值 $a$，Laplace 变换 $\phi(s)=[D(z+s)/D(z)]^2$。反差的块因子为 $\alpha=1/4$，模平方为二。

从平稳真实时间原点出发，记 $B(t)$ 为时长 $t$ 内跨过的块中点数。给定时长及初相后，反差相关为 $R_z(t)=2\mathbb E\alpha^{B(t)}$。从块中点观察时，时长分布为原来的独立块分布。第 $n$ 个后继中点的位移为 $L_0/2+L_1+\cdots+L_{n-1}+L_n/2$。从该中点原点的后继计数 $N(t)$ 定义 $G_P(t)=\mathbb E\alpha^{N(t)}$。由 $\alpha^N=(1-\alpha)\sum_{n>N}\alpha^{n-1}$ 得 $G_P(t)=\Pr(Y>t)$，其中 $Y=L_0/2+L_1+\cdots+L_J+L_{J+1}/2$，$J$ 独立且 $\Pr(J=j)=(1-\alpha)\alpha^j,j\ge0$，式中各块时长独立。

平稳中点过程的强度为 $1/a$。在当前块均匀相位积分中，遍历中点序号，并将平稳块记录重新编号到指定中点。所得相位区间分割实轴，给出原块分布与 Lebesgue 强度 $1/a$。将此恒等式用于逐路径望远镜求和 $1-\alpha^{B(t)}=(1-\alpha)\sum_{u\in(0,t]\ \mathrm{midpoint}}\alpha^{\#\mathrm{midpoints\ in\ }(u,t]}$，得到精确公式

$$
\frac{R_z(t)}2=1-\frac{1-\alpha}{a}\int_0^t G_P(v)\,dv=\frac{1-\alpha}{a}\mathbb E[(Y-t)_+].
$$

第二个等号使用 $t\to\infty$ 时 $\mathbb E\alpha^{B(t)}\to0$。特别地，置 $m=\min L>0$，在整个 $0\le t\le m$ 区间相关严格仿射，初始斜率为 $-2(1-\alpha)/a$。其归一化 Laplace 变换在实 $s>0$ 时为

$$
\int_0^\infty e^{-st}\frac{R_z(t)}2\,dt=\frac1s-\frac{1-\alpha}{as^2}+\frac{(1-\alpha)^2\phi(s/2)^2}{as^2(1-\alpha\phi(s))}.
$$

由 $\alpha\mathbb E e^{rL}=1$ 定义 $r>0$，等价于 $D(z-r)=2D(z)$，正时长保证根唯一。该分布为非格点分布。事实上 $N=2k^2+1=h^2$ 中 Pell 参数 $k\ge2$ 为偶数。精确原生词计算给出共同邻接行的正锐角内积 $w=k^2+1,u=k(k+2),v=k(k+1)$。任一素数 $p\mid k+1$ 为奇数，整除 $v$ 而不整除 $u,w$，因为 $k\equiv-1\pmod p$。故 $v/w,u/w$ 的 $p$ 阶分别为正及零。两者正对数的比例若为有理数，就能产生正整数幂等式，与赋值比较矛盾。于是三个可取块时长 $2\log(N/w),2\log(N/u),2\log(N/v)$ 的两个差值互不共度，甚至排除了包含该支集的仿射格点。

为求精确前因子，将块分布 $F$ 倾斜为 $F_r(dx)=\alpha e^{rx}F(dx)$，它是均值 $\mu_r=\alpha\mathbb E[L e^{rL}]$ 的概率。令 $H_r(dx)=e^{rx}\operatorname{Law}(L/2)(dx)$，$U_r=\sum_{j\ge0}F_r^{*j}$。几何求和恒等式给出 $e^{rx}\operatorname{Law}(Y)(dx)=(1-\alpha)H_r*U_r*H_r(dx)$。由 Blackwell 更新定理，对固定 $\delta>0$，$U_r((t,t+\delta])\to\delta/\mu_r$。按宽度 $\delta$ 分区，用两个端点指数夹逼更新指数尾积分。最小步长 $m$ 一致控制每区间的更新质量，可用几何级数控制尾部，再令 $\delta\downarrow0$ 得 $1/(r\mu_r)$。两个有限半块测度的总质量各为 $\phi(-r/2)$，故 $e^{rt}G_P(t)\to(1-\alpha)\phi(-r/2)^2/(r\mu_r)$。应用上述平稳尾积分得

$$
R_z(t)\sim C_z e^{-rt},\qquad C_z=\frac{2(1-\alpha)^2\phi(-r/2)^2}{a r^2\mu_r}>0.
$$

固定 Pell 壳上存在对全部标记一致的指数界。从块端点出发置 $T=\min\{n\ge1:S_n>t\}$，其中 $S_n$ 为前 $n$ 个时长之和。对均值为一的鞅 $\alpha^n e^{rS_n}$ 用有界停止恒等式给出 $\alpha^{-1}e^{-r(t+M)}\le\mathbb E\alpha^{T-1}\le\alpha^{-1}e^{-rt}$，其中 $M=\max L$。平稳原点的残余时长在 $[0,M]$ 内，端点与中点计数至多相差一。故 $2\alpha e^{-rM}e^{-rt}\le R_z(t)\le2\alpha^{-1}e^{rM}e^{-rt}$。由 $r\le\log(4)/m$ 可选一致常数。时长方差严格为正，给出 $\partial_z\log[D(z-r)/D(z)]=\mathbb E_z\tau-\mathbb E_{z-r}\tau<0$，所以衰减根随标记严格增加。对完整 RH 零点绝对纵坐标出现分布，混合平稳相关的主项遂为 $p_{\lambda_1} C_{\kappa\lambda_1}e^{-r_{\kappa\lambda_1}t}$，第二个不同纵坐标以上的贡献之和为 $O(e^{-r_{\kappa\lambda_2}t})$。此处权重对应平稳观察下的持续标记。

条件原生抽样前提是此律的必要动力学输入。另一可逆抽样保持第一地址原分布，而第二地址取原分布在与第一步相反类增量上的条件分布。该符号类条件质量为 $1/2$，故时长分布保持、每个单指令边缘分布仍为原分布，双边路径分布等于原分布乘以总类增量为零的指示函数之两倍。该乘子在块反演下恒定，给出可逆性。尽管真实时长仍独立且同分布，所有块反差都恒定。因此几何弧钟与原单指令边缘分布留下动力学复合条件待定；上述精确衰减使用指定条件复合律。

**后续 Pell 壳的尾幅无法同时由归一化正半群实现。** 记 $K=C_z/2,Y=e^{r\tau},M_1=\mathbb E\log Y,J_1=\mathbb E(Y\log Y),V_1=\mathbb E\sqrt Y$。独立双指令时长律给出 $\mathbb EY=2,a=2M_1/r,\mu_r=J_1/r$，故 $K=9V_1^4/(32M_1J_1)$。初始归一化斜率为 $-b$，其中 $b/r=3/(8M_1)$。

对每个后续 Pell 参数 $k\ge12$，最小及最大锐角内积分别为 $U_-=k^2-2k,U_+=k^2+2k$。时长比 $\tau_{\max}/\tau_{\min}\le5/3$ 来自 $U_+^5\le N^2U_-^3$。在 $k=12$ 两侧比恰为 $9680832/10440125$，其后 $(U_+/U_-)^3$ 与 $(U_+/N)^2$ 均下降。置 $A=\min Y,B=\max Y$，则 $B\le A^{5/3},A\le2\le B$，给出 $A\ge a_0=2^{3/5}>3/2$。方差 $\sigma^2$ 至多为 $(2-A)(B-2)$。在 $[a_0,2]$ 上用凸函数 $A^{5/3}-2$ 的割线上界得

$$
\sigma^2\le (2^{5/3}-2)(2-a_0)/4<3/20.
$$

此外 $M_1\ge(3/5)\log2>3/8$，故 $r>b$。在 2 处的精确平方根余项给出 $V_1/\sqrt2=1-\mathbb E[(Y-2)^2/(4(\sqrt Y+\sqrt2)^2)]>497/500$。对 $h(y)=(y+2)\log y$ 有 $h''(y)=(y-2)/y^2\le1/8$。在 2 处的 Taylor 上界推出 $M_1+J_1/2\le2\log2+\sigma^2/32<279/200$，其中 $\log2<25/36$ 来自 $1/3$ 处反双曲正切级数的几何尾界。由 $M_1J_1\le(M_1+J_1/2)^2/2$ 及 $(497/500)^4\ge122/125$，得到显式一致差界

$$
 K>\frac{9760}{8649}>\frac98.
$$

此界对这些壳上每种严格正重叠权重及每个持续标记成立。非负自伴 Hamilton 量的归一化矩阵系数为概率测度的 Laplace 变换。若其主衰减率为 $r$，主前因子即在 $r$ 处的谱质量，至多为一。因此该指定真实时长相关的精确衰减率及尾幅不能同时由这种归一化正半群实现。在所有主衰减率为 $r$ 的归一化拟合中，渐近缩放绝对误差最小值为 $K-1$，由单谱率 $r$ 取得。Pell 壳增长时此差仍存在，因锐角时长聚于 $\log2$，对权重一致有 $K\to9/[16(\log2)^2]$。

首壳 $k=2$ 的时长范围更宽，可出现阈值两侧。取精确例 $e=1/100000,p_5=p_6=e,p_2=50952933697/52282968750000,p_8=3264435634808/3267685546875$。四个正有理概率和为一，且 $\sum p_u(9/u)^4=2$，所以 $r=4$。置 $M_0=4p_8/9,J_0=(4/9)p_8(9/8)^4+(16/3)p_2(9/2)^4,V=\sum p_u(9/u)^2$。由 $\log(9/8)>1/9,\log(9/2)>4/3$ 得 $M_1>M_0,J_1>J_0$。精确有理交叉乘法给出 $27V^4<64M_0J_0$，故 $K<2/3$。反之，正权重聚于任一重叠时给出大于一的确定性极限前因子。连续性亦实现等号。无论处于哪个区间，真实短时仿射相关的归一化反射正性障碍均保持。

## 真实物理位置全代数的反射正性 {#ou-actual-position-os-obstruction-detail}

`ARGUED` 考虑紧位置空间 $K\subset\mathbb R^d$、连续对合 $R:K\to K$，以及同一个真实用时钟中的连续双侧路径 $X$ 的平稳概率律。假设路径几乎必然局部绝对连续。过去—未来映射为 $(\Theta X)_t=R(X_{-t})$。对任意固定 $T>0$，以 $0<t<T$ 内有限个时刻的位置坐标所生成多项式代数，赋予反射形式

$$
Q(F)=\mathbb E[\overline{F(\Theta X)}F(X)].
$$

在所述整个位置代数上此形式非负当且仅当几乎所有路径恒定于 $R$ 的不动点。证明还给出关于单一反射偶标量位置读数的局部障碍，无需要求速度可积或各制备间一致有界的速率。

首先，连续函数 $g_j(x)=x_j-(Rx)_j$ 为反射奇函数。由紧空间上的多项式逼近，在每个 $h\in(0,T)$ 正性假设推出 $Q(g_j(X_h))\ge0$。当 $h\downarrow0$，由连续性与有界收敛得到极限 $-\mathbb E[g_j(X_0)^2]$。故 $RX_0=X_0$ 几乎必然，再由平稳性及路径连续性得到同时对所有时刻成立。实际纺锤边界的反射 $R(U,W)=(1-U,W)$ 中，坐标多项式 $U-1/2$ 已能检验切面上的第一条件。

现令 $Y_t=f(X_t)$ 为任意有界实反射偶读数，在零时几乎必然可微，导数为 $d$。若 $\Pr(d\ne0)>0$，取 $\eta>0$，置 $b(a)=\max(-1,\min(1,a))$。两个时刻的观测割线给出有界探针 $B_h=b((Y_{2h}-Y_h)/(h\eta))$。反射形式中的两个因子分别趋于 $b(-d/\eta)$ 及 $b(d/\eta)$，故

$$
\lim_{h\downarrow0} Q(B_h)=-\mathbb E\min(1,d^2/\eta^2)<0.
$$

为建立多项式探针，固定 $|Y_t|$ 的上界 $M>0$。函数 $x\mapsto b(x/(h\eta))$ 在 $[-2M,2M]$ 上的 $n$ 次 Bernstein 逼近模长至多一、一致误差至多 $2M/(h\eta\sqrt n)$，这可由二项分布均值解释及截断函数的 Lipschitz 常数与二项方差推出。令 $n$ 满足 $h\sqrt n\to\infty$，两个标量位置的多项式即给出同一严格负反射极限。若读数 $f$ 连续，则所得两时刻函数在 $K^2$ 连续，可在此紧集上一致逼近为坐标多项式。若 $f$ 是有界 Borel 函数，则对正向与反射两时刻位置律之和使用 $K^2$ 上连续函数的 $L^2$ 稠密性及坐标多项式一致稠密性，再用 Cauchy–Schwarz 使反射乘积收敛。故即使 $Y$ 的两点协方差正，也尚不足以建立其完整多项式柱代数的正性。

第一切面测试之后，坐标读数在支集上本身为反射偶函数。局部绝对连续给出几乎每条路径在几乎处处时刻可微。Fubini 及平稳性推出在确定切面几乎必然可微。若全位置代数为正，两读数测试迫使各坐标导数于此几乎必然为零。再用平稳性、Fubini 及局部绝对连续函数基本定理得路径恒定。反之，恒定于 $R$ 不动点的路径给出 $Q(F)=\mathbb E|F|^2$。

将局部偶读数测试应用于真实纺锤体子午弧度规，其线元为 $d\theta/\sqrt2$。有理径向不变量 $J=\cos^2\theta\sin^2\theta=4U^2(1-U)^2$，故坐标多项式 $Y=1-32U^2(1-U)^2=\cos(4\theta)$ 为反射偶。在真实弧长速率 $w>0$ 的往返子午线上以均匀相位平稳制备，得到 $Y_t=\cos(\Phi+4\sqrt2wt)$。中心双半圆 S 弧上取 $x=U-1/2,y=W,\rho=1/4$。两圆方程给出 $x^2+y^2=2\rho|x|$，故偶坐标多项式 $Y=(x^2+y^2)/(2\rho^2)-1=|x|/\rho-1=\cos(s/\rho)$，其中 $s$ 为自过去尖端起的弧长。相同平稳往返恒速构造适用。参数 $\lambda>0$ 的半 Cauchy 频率制备有 $\mathbb E[Y_0Y_t]=e^{-\lambda|t|}/2$，所以其线性位置扇区通过全部正时 Hankel 测试。然而各路径几乎必然具有有限速率和导数 $d=-\omega\sin\Phi$。上述两读数多项式障碍仍成立，限制于 $\omega\ge2\eta$ 与 $|\sin\Phi|\ge1/2$ 得负极限绝对值至少为 $(2/3)(1-(2/\pi)\arctan(2\eta/\lambda))$。精确恒速 S 实验及实际圆弧钟因而约束可支持非平凡正性重构的观测量及时间律。有限两指令原生和联合 Regge 反射形式对应各自指定切面与观测代数。

对平稳连续时间齐次 Markov 路径，无需绝对连续假设，全位置多项式正性恰要求支集在 $R$ 的不动集合且所有转移可逆。切面证明给出不动集合，$h<T$ 的单时刻探针给出 $\langle g,P_{2h}g\rangle$。多项式稠密、收缩性及极化推出 $P_{2h}$ 自伴，再用半群律推广至任意正时间。反之，细致平衡与切面条件化给出平方条件范数。实际旋转体赤道圆在不动集合上允许可逆 Brownian 运动，而中心 S 分隔弧的不动集合只有接头。该 S 弧仍允许反射对商代数上的运动弧长扩散，将周长 $2L$ 圆上的平稳 Brownian 运动由 $s=\min(q,2L-q)$ 折叠到 $s\in[0,L]$（$L$ 为 S 弧长）。由对称热核知投影为 Markov 且对于均匀 $ds/L$ 可逆。弧反射为 $s\mapsto L-s$，读数 $Z=(U-1/2)^2$ 分辨反射对，故 $Z$ 的全部多项式柱函数由普通 Markov 条件平方式获得正性。上述偶反差 $Y$ 的弧长余弦频率为 $2\pi/L$，所以扩散系数 $D=\lambda(L/(2\pi))^2$ 精确给出与半 Cauchy 有限速率混合相同的两点指数协方差。其全商代数反射形式可由截断割线测试区分。

## 有符号 Hopf 比较的反射正性 {#ou-native-hopf-orientation-reflection}

ARGUED。在有符号 Hurwitz 轨道上使用 64 个双侧地址。每步从有符号重合量位于 $(0,1)$ 的地址中选择，权重只依赖重合量与保留标记。轨道上唯一合格的重合量是 $1/2$。从任一单位 $q$ 出发，把一步输出写成 $qw$，其中 $w=\bar q a q\bar b$，$a,b$ 是地址给出的因子。Hurwitz 单位的共轭置换八个正实部半单位。固定 $w=(1+s)/2$，令 $b=(1+\beta)/2$，则 $\Re(wb)=1/2$ 等价于 $s\cdot\beta=-1$。与 $s$ 的汉明距离为二的三个 $\beta$ 给出每个合格 $w$ 的重数。因此即使倾斜权重取自实际临界线标记，转移在八个相对因子上仍均匀，每条指令的耗时都是 $K\log 2$。

固定 Hopf 读数 $v=qi\bar q$ 取六个带符号的坐标方向。八个相对半单位把 $i$ 送到四个垂直的带符号方向，每个方向出现两次。因此读数本身构成马尔可夫链，每个垂直方向的转移概率为 $1/4$，平稳律均匀。转移在常数、以无向轴为变量的中心化函数及反号奇函数上，特征值分别为 $1,-1/2,0$。对单臂的确定性粗粒化，全柱集代数具有普通链路反射正性，当且仅当每个标签在各对反向坐标轴上的计数相同。计数不等时，中心化的标签指示函数给出负型。计数相同时，记录或者为常数，或者有两个标签，每个标签在每对反向方向中各取一个，逐步均匀独立。

取两份独立的带符号方向链。若保留共同标记，则在给定标记后保持两份链独立。固定 $u=k$，记录定向量 $S=u\cdot(v_-\times v_+)$。取 $f=\mathbf1_{\{S\ne0\}}$ 及 $g=f-2/9$。以 $J$ 记三阶全一矩阵，则无向轴转移为 $(J-I)/2$。在其乘积链上，$f$ 恰好标记 $(i,j),(j,i)$ 两个有序轴对。$g$ 的两个中心化单轴边际均为 $(1/9,1/9,-2/9)$，合计平方范数为 $4/81$，双中心化分量的平方范数为 $10/81$。两个分量的乘积转移特征值分别是 $-1/2$ 与 $1/4$。$S$ 对两臂分别为奇函数，特征值为零。因而由 $S$ 生成的所有单时刻函数的反射型为半正定，且 $g$ 的反射值为 $1/162$。

双时刻观测 $F=f(S_1)-f(S_0)$ 在反射正半边首状态上的条件均值为 $(P-I)g$，这里 $P$ 为乘积转移。反射切口上的条件独立性和可逆性给出
$$
-\frac12\left(\frac32\right)^2\frac4{81}
+\frac14\left(\frac34\right)^2\frac{10}{81}
=-\frac{11}{288}.
$$
这条负见证只使用 $|S|$。若每两条指令记录一次，转移为 $P^2$，此时所有定向记录的柱集均具有普通链路反射正性。

以单条指令为观测间隔时，相对点积 $v_-\cdot v_+$ 也生成正的柱集代数。它本身对两臂分别为奇函数，其中心化平方的两个单轴边际均为零，故落在特征值为 $1/4$ 的子空间。这两个函数与常数张成点积标签的所有函数。该空间对转移和标签指示函数的乘法封闭，故任一未来柱集在边界状态上的条件均值仍处于同一个正子空间。有符号定向和相对点积使用的是同一有限双副本载体。[原生链路的普通反射](#ou-native-pell-link-reflection-detail)
