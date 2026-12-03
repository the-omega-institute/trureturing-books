# 有理分支读数与零点钟

<a id="mirror-quarter-native-bridge-observation"></a>

**在相同总时长内，中途记录一次正交连通分支，会改变最后重逢的概率吗？** `MODEL` 把[三模相干结点](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-three-axis-coherent-cut)放到双侧旋子门可以执行的整数壳上。取 24 个有符号 Hurwitz 单位作为正交量子基。在整数寄存器中用 $2x$ 表示测站 $x$。令 $A$ 为实内积为零的测站之间的邻接矩阵，它在[三个正交分支](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-path-three-classes)之内移动。在 §38.18 的六素数编码中，地址 $1001=7\cdot11\cdot13$ 的左右旋子为 $(\bar H,H)$，地址 $30=2\cdot3\cdot5$ 给出逆门。前者在归一化测站上执行 $Vx=\bar Hx\bar H$，其中 $H=(1+i+j+k)/2$。双倍测站的中间和最终旋子乘积均为整数坐标，因为 Hurwitz 单位在乘法下封闭。$V^3=I$，每步的分支标签前进一位，24 个点组成八个三循环。

规定哈密顿量 $\mathsf H=aA+b(V+V^{-1})$，$a,b$ 为实数，取 $\hbar=1$。这里选定的跃迁振幅和探测器给出了有限路径求和实验。任取初态支撑在一个分支上。每个分支含有八个模式。$A$ 保持分支又与等距变换 $V$ 对易，其演化不影响分支概率。置 $B=V+V^{-1}$，则 $B^2=B+2I$。故 $e^{-ibtB}$ 中 $I$ 的系数为 $(e^{-2ibt}+2e^{ibt})/3$，$V,V^{-1}$ 的系数各为 $(e^{-2ibt}-e^{ibt})/3$。三个像分别位于三个分支，对任意初始内部态，到另两个分支的概率各为 $c(t)=4\sin^2(3bt/2)/9$，留在原分支的概率为 $1-2c(t)$。

`ARGUED` 设 $b\ne0$，在 $T=2\pi/(3|b|)$ 读出分支。只在终点探测时，返回原分支的概率为一。若在 $T/2$ 再作一次分支投影并丢弃结果，走完半程后各分支的概率为 $(1,4,4)/9$，以初始分支居首。每个被选中的态又支撑在单个分支上，所以第二程服从相同转移律。重逢时返回原分支的概率为 $(1^2+4^2+4^2)/81=11/27$，另两支各为 $8/27$。推广至任意总时长 $s$ 和 $n$ 个等时段，每段后读取分支，共有 $n-1$ 次中途记录和一次终端读数，最终返回概率为

$$
P_n(s)=\frac{1+2\big[(1+2\cos(3bs/n))/3\big]^n}{3}.
$$

这是每段三态转移矩阵在常量方向上有特征值一、在零和子空间上有特征值 $(1+2\cos(3bs/n))/3$ 的结果。在固定 $s$ 下，$1-P_n(s)=2b^2s^2/n+O(n^{-2})$。此处“观察”的可执行含义是记录分支的投影仪器；它可让同一分支内的八个测站继续相干。单独读到终端频率 $11/27$，也与[其他相干损失机制](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-three-axis-record-tomography)相容。

<a id="mirror-quarter-native-zero-clock-three-returns"></a>

**同一段钟时能否分辨中途观测与重抽谱纵标？** `MODEL` 在[双侧卦门分支实验](#mirror-quarter-native-bridge-observation)中，校准两段相等的时长 $t$ 和跃迁系数 $b=\gamma$。每次试验从宽度一的带符号泊松零点律独立抽样，独立于初态和分支测量；固定制备机制。写 $F(u)=\mathbb E\cos(u\gamma)$，每个正零点及其负伴合计的权重为 $2/((1+\gamma^2)Z)$，计入重数。冻结的经典 RH 声明给出临界线实部 $1/2$，谱纵标采用实际虚部。把纵标作为跃迁系数是额外的制备。记录两段后是否回到初始分支。[冻结声明](https://github.com/the-omega-institute/trureturing/blob/ff409e59b8acf5f6afc39e42e69426c07693a0bf/D5/S3/Zeros/GRH.lean#L18)

设 $f=F(3t),g=F(6t)$。同一抽样贯穿两段、只在终点观测时，返回概率为 $P_0=(5+4g)/9$。在中点作一次分支投影并丢弃结果时，每段的分支转移矩阵在零和子空间上的特征值为 $\lambda=(1+2\cos(3\gamma t))/3$。两段保持同一纵标时，返回概率为 $P_1=(1+2\mathbb E\lambda^2)/3$；第二段独立重抽纵标时为 $P_2=(1+2(\mathbb E\lambda)^2)/3$。因此
$$
 P_0-P_1=\frac8{27}(g-f),\qquad
 P_1-P_2=\frac8{27}\operatorname{Var}(\cos(3\gamma t)).
$$
第二个式子度量投影后跨两段的谱关联。第一个式子比较保持同一谱样本时中途是否测量分支，其符号取决于时长。

`CERT` 取 $t=\log(2)/3$。用[前 10142 个表列正高度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)，每个高度留 $3\cdot10^{-9}$ 半径，累加 $Z_n=\sum w_\gamma$、$S_n(u)=\sum w_\gamma\cos(u\gamma)$，其中 $w_\gamma=2/(1+\gamma^2)$。两种 $u$ 各自的遗漏分子绝对值都至多为 $0.04614-\inf Z_n$。将所得分子区间除以 $Z\in[\inf Z_n,0.04614]$，代入返回率后有
$$
 0.53241<P_0<0.53777,\quad 0.43449<P_1<0.44042,\quad 0.33742<P_2<0.33846.
$$
在这一个时长设置下，机制的总体返回率区间相距均大于 $0.09198$。若返回频率与真概率之差小于 $0.0459$，取最近区间即可鉴别。在理想投影与独立重复试验的模型下，880 次返回比特已足以使误判概率小于 $5\%$，由 $2\exp(-2\cdot880\cdot0.0459^2)<0.05$。该次数是充分界。[完整谱质量界](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

<a id="mirror-quarter-bridge-mixture-two-times"></a>

**只看末端分支，怎样估计三种制备各占多少？** `MODEL` 每次试验先用固定概率 $(w_0,w_1,w_2)$ 选择[三种制备](#mirror-quarter-native-zero-clock-three-returns)之一，依次为只测终点且保持纵标、中点投影且保持纵标、中点投影且重抽纵标。两种时长使用同一组概率，给定机制后的谱抽样及投影均沿用前节的标定。对半段时长 $t_q=\log(q)/3$，写 $f=F(\log q),g=F(\log(q^2))$，则三个纯制备的末端返回率分别为
$$
 P_{0q}=(5+4g)/9,\quad P_{1q}=(15+8f+4g)/27,\quad P_{2q}=(9+2(1+2f)^2)/27 .
$$
只用一个时长时，观测值在二维权重单纯形内部留下一个自由方向。用两个时长，令 $a_q=P_{0q}-P_{2q}$，$b_q=P_{1q}-P_{2q}$，从实测返回率 $y_q$ 得 $z_q=y_q-P_{2q}$。把两行 $(a_q,b_q)$ 依次写作 $(a,b),(c,d)$，相应的 $z_q$ 写作 $z,z'$。只要 $D=ad-bc\ne0$，反演式为
$$
 \widehat w_0=(dz-bz')/D,\quad \widehat w_1=(az'-cz)/D,\quad
 \widehat w_2=1-\widehat w_0-\widehat w_1.
$$
在谱模板精确标定时，各返回率的绝对误差至多为 $\delta$，则各权重绝对误差至多为 $K\delta$。此线性反演的精确最大范数放大倍数为 $K=\max\{|d|+|b|,|c|+|a|,|c-d|+|a-b|\}/|D|$，包括从归一条件求出的第三个权重。

`CERT` 固定第一行 $q=2$。完整宽度一谱在第二行取 $q=3$ 时有 $-0.00772<D<-0.00296$ 且 $54.24<K<150.04$。改取 $q=121=11^2$ 时，第二行三个纯返回率分别位于 $(0.47437,0.48007)$、$(0.59452,0.60031)$、$(0.48814,0.49382)$，且 $0.02074<D<0.02402$、$K<10.88$。两个设置下均独立抽取同一机制混合，前一个时长已足以让三个纯制备给出相异返回率，而第二个时长提供辨认三项比例所需的另一行。

复算时，用前 10142 个正高度的 $3\cdot10^{-9}$ 区间计算 $F$ 的相应余弦分子，逐项加入前节的遗漏质量界。对每一行直接计算 $a_q=(4+12g-8f-8f^2)/27$、$b_q=(4+4g-8f^2)/27$ 和 $a_q-b_q=8(g-f)/27$，再做行列式及 $K$ 的区间运算。若只用此零表重新归一来标定 $(2,121)$ 的模板，其逆放大倍数小于 $9.765$。比较归一前缀和完整谱的六个纯返回率区间，各项误差小于 $0.00331$；非负混合的每个返回率因而也满足同一界。用这个前缀反演完整谱数据时，各权重误差至多为 $9.765(\delta+0.00331)$。前项来自返回率测量，后项是采用有限校准表的确定性预算。[零点表及全谱尾界](#mirror-quarter-native-zero-clock-three-returns)

<a id="mirror-native-bridge-signed-revival"></a>

**任意多次分支读数都相同，两种传播还能在终点分开吗？** `MODEL` 在[24 个有符号测站](#mirror-quarter-native-bridge-observation)上比较两个作用。一个是双侧门 $Vx=\bar Hx\bar H$，满足 $V^3=I$。另一个是左乘 $Sx=Hx$，满足 $S^3=P$，其中 $P|x\rangle=|-x\rangle$ 对换对跖点。两者都将分支前移一位。对 $Z=V,S$ 分别取哈密顿量 $aA+b(Z+Z^{-1})$。初态位于一个给定分支，每次投影只读分支。

`ARGUED` $P$ 与分支投影及两种演化均对易。在 $P=+I$ 的子空间上，$S$ 满足与 $V$ 相同的三循环恒等式。在 $P=-I$ 的子空间上改用 $-S$，它的立方也是 $I$，只把耦合 $b$ 的符号翻转。每段到各分支的概率仅依赖 $\sin^2(3bt/2)$，而分支探测消去两个奇偶子空间之间的交叉项对概率的贡献。每次分支记录后，给定结果的态又支撑在单一分支。因此两种传播在任意指定的读数时刻都给出相同的整串分支记录分布。

改在终点分辨有符号测站。设 $a=0$、$b>0$，等待 $\tau=2\pi/(3b)$，中途保持相干。写 $\Pi_\pm=(I\pm P)/2$、$\omega=e^{2\pi i/3}$。双侧门演化为 $\omega I$，左乘演化为 $\omega\Pi_++\bar\omega\Pi_-$。输入 $|1\rangle$ 时，前者读到 $|-1\rangle$ 的概率为零，后者为 $|\omega-\bar\omega|^2/4=3/4$。等先验下，单次最优测量的错误率是 $(2-\sqrt3)/4$。理由是两输出态的内积绝对值最小为 $1/2$，由两个奇偶分量等重的输入达到，随后用二元纯态的 Helstrom 测量。

两次并行调用还可完全区分。令 $|\pm\rangle=(|1\rangle\pm|-1\rangle)/\sqrt2$，制备 $(|++\rangle+|+-\rangle+|--\rangle)/\sqrt3$。两个探针各自在同一初始分支。忽略已知公共相位，三项在两种演化下的相对相位为 $1,\omega,\omega^2$，所以两输出的内积为零。这个检验要求保留对跖点的相干性，并在终点联合测量两个探针。

<a id="mirror-quarter-zero-clock-frequent-observation"></a>

**在固定总时长内越来越频繁地读出分支，两种零点钟是否都会回到出发分支？** `MODEL` 沿用[双侧卦门与零点钟](#mirror-quarter-native-zero-clock-three-returns)。总时长为 $s\ne0$，分为 $n$ 个等时段，各段末端作理想分支投影。给每个正纵标及其负伴以概率 $2/[Z(1+\gamma^2)]$，按重数计，$Z$ 为全部配对权之和。令 $\lambda(x)=(1+2\cos x)/3$。给定纵标时，转移矩阵在零和子空间的特征值为 $\lambda(3s\gamma/n)$。整程保留同一次抽样与逐段独立重抽的返回率分别为

$$
P_{\rm keep}=\tfrac13+\tfrac23\mathbb E[\lambda(3s\gamma/n)^n],\qquad
P_{\rm draw}=\tfrac13+\tfrac23[\mathbb E\lambda(3s\gamma/n)]^n.
$$

`ARGUED` 在完整谱上，保持纵标使 $P_{\rm keep}\to1$，逐段重抽使 $P_{\rm draw}\to1/3$。两者还有可比较的速率。固定 $s$ 时，
$$
1-P_{\rm keep}\sim\frac{|s|}{Z\sqrt{3\pi}}\frac{\log n}{\sqrt n},
\qquad P_{\rm draw}-\tfrac13=n^{-|s|/Z+o(1)}.
$$

对第一式取 $L=\sqrt n$。[正纵标计数公式](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)给出 $N(T)\sim T\log T/(2\pi)$。在任意紧区间 $0<\varepsilon\le y\le R$，测度 $(L/\log L)\Pr(|\gamma|/L\in dy)$ 弱收敛到 $dy/(\pi Z y^2)$。令 $y=|\gamma|/L$，则 $1-\lambda(3sy/L)^n$ 局部一致趋于 $1-e^{-3s^2y^2}$。由 $|\lambda|\le1$ 及幂差分解，该核全局受 $\min(2,3s^2y^2)$ 控制。用同一计数公式分部求和，缩放后的两端积分分别为 $O_s(\varepsilon)$ 和 $O((1+\log R)/R)$。因而可取极限，使用 $\int_0^\infty(1-e^{-3s^2y^2})\,dy/y^2=|s|\sqrt{3\pi}$ 得首式。对第二式，将同一计数代入中心余弦核，得 $1-\mathbb E\cos(u\gamma)\sim |u|\log(1/|u|)/(2Z)$，其中 $\int_0^\infty(1-\cos y)\,dy/y^2=\pi/2$。代入 $u=3s/n$ 后取 $n$ 次幂即得。全程使用同一测量，极限的分化来自纵标跨时段的关联。

<a id="mirror-quarter-zero-clock-memory-scale"></a>

**记录次数增加时，同一个零点钟要保留多少段，才能在终点看出记忆？** `MODEL` 保持[逐段读取分支](#mirror-quarter-zero-clock-frequent-observation)的装置、完整配对谱和非零总时长 $s$。每 $k$ 段共用同一次纵标抽样，各块独立重抽，取 $k\mid n$。令 $\theta_{n,k}=\mathbb E[\lambda(3s\gamma/n)^k]$。全部 $n/k$ 个块的转移矩阵在零和子空间上相乘，返回概率为 $(1+2\theta_{n,k}^{\,n/k})/3$。

`ARGUED` 记 $C_s=|s|\sqrt{3/\pi}/Z$。当 $k/(\log n)^2$ 分别趋于零、有限正数 $v$ 和无穷时，返回率分别趋于
$$
\frac13,\qquad \frac{1+2e^{-C_s/\sqrt v}}3,\qquad 1 .
$$
因此固定总时长和同一观测频率后，只改变跨段复用同一纵标的次数便能产生三种极限。

对于 $k\to\infty$，取 $L=n/\sqrt k$。把纵标写为 $Ly$ 时，单块核为 $1-\lambda(3sy/\sqrt k)^k$。它局部一致趋于 $1-e^{-3s^2y^2}$，且受 $\min(2,3s^2y^2)$ 控制。用前节的缩放计数及尾界，得 $1-\theta_{n,k}\sim C_s\log(L)/L$。这是趋零量，取 $n/k$ 次幂后的指数主项为 $-C_s\log(n/\sqrt k)/\sqrt k$。在临界尺度上 $\log(n/\sqrt k)\sim\log n$。若 $k=K$ 固定，令 $S_K$ 为 $K$ 个独立均匀取值于 $\{-1,0,1\}$ 的整数之和，$\lambda(x)^K=\mathbb E\cos(x S_K)$。代入中心余弦核的短时式，得 $1-\theta_{n,K}\sim3|s|\mathbb E|S_K|\log n/(2Zn)$。因 $\mathbb E|S_K|>0$，有界块长也给出第一种极限。

<a id="mirror-quarter-zero-clock-height-scale"></a>

**同样逐段重抽，有限零点表和完整谱为什么会给出不同的返回率？** `MODEL` 在[频繁分支读出](#mirror-quarter-zero-clock-frequent-observation)中，每次独立抽样只取 $0<\gamma\le H$ 的零点对，并用这段目录自己的权重和 $Z_H$ 归一。令 $\mathbb E_H$ 表示这种抽样，$m_{n,H}=\mathbb E_H\lambda(3s\gamma/n)$。终点返回率为 $(1+2m_{n,H}^{\,n})/3$。总时长 $s\ne0$ 固定。

`ARGUED` 同时增加观测次数 $n$ 和截止高度 $H$。若 $H\log H/n\to v$，其中 $0\le v\le\infty$，则
$$
P_{n,H}\ \longrightarrow\ \frac{1+2\exp[-3s^2 v/(\pi Z)]}{3}.
$$
无穷端点的指数因子按零计。临界高度约为常数倍的 $n/\log n$。若只用一份固定且非空的零点目录，返回率趋于一。

证明从截断谱二阶矩开始。因为 $\gamma^2/(1+\gamma^2)=1-1/(1+\gamma^2)$，有 $\mathbb E_H\gamma^2=2N(H)/Z_H-1\sim H\log H/(\pi Z)$。当 $H=o(n)$，余弦的二阶展开在全部保留纵标上一致，故 $n(1-m_{n,H})\sim3s^2\mathbb E_H\gamma^2/n$。这给出有限 $v$ 的结论。对于 $H\log H/n\to\infty$，只用 $h=\min(H,n/\sqrt{\log n})$ 以下的非负损失；$h=o(n)$ 且 $h\log h/n\to\infty$，这部分已使 $n(1-m_{n,H})\to\infty$。同时 $m_{n,H}\to1$，因为先固定一个有限低频目录再控制其上方的完整谱尾即可。于是 $m_{n,H}^{\,n}\to0$。此界使用投影后逐段独立重抽的机制，故实验上可分别调节可用谱带和观测频率。

<a id="mirror-quarter-class-finite-resolution"></a>

**有理正交路径的三个分支，能用有限精度的方向读数分辨吗？** `ARGUED` 从 $p=1$ 标定角度。在[有理正交图](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-components)中，$K$ 含有约分后公分母为奇数的测站，另两类的公分母都为 $2\bmod4$。若终点的公分母至多为 $B\ge2$，记 $T$ 为不超过 $B$ 且模四余二的最大整数。则从 $1$ 到另外任一类的最近角距恰为
$$
\arccos(1-1/T).
$$
事实上，任一这样的终点 $q=(a,x,y,z)/D$ 有 $a\le D-1$，故 $\langle1,q\rangle\le1-1/T$。对每个 $D\equiv2\bmod4$，$2D-1\equiv3\bmod8$ 可由三个奇数平方相加得到。取 $q=(D-1,x,y,z)/D$，便有范数一，首坐标保证公分母已约分。四元数共轭交换非平凡的两个分支，并保持实部。取 $D=T$ 同时证明两类均能达到等号。例如 $B=14$ 时，$(13,5,1,1)/14$ 和它的共轭达到该界。[三平方表示的形式化证明](https://isa-afp.org/entries/Three_Squares.html)

取消分母上限后，这个精确离散标签无法由连续角度函数读出。将有理三元组 $t=(2u,2v,2w)/m$（$m$ 为正奇数）代入球极参数 $((1-\lVert t\rVert^2),2t)/(1+\lVert t\rVert^2)$，得到的单位四元数分母为奇数。这些 $t$ 在 $\mathbb R^3$ 稠密，所以 $K$ 在实单位球面稠密；左乘 $H$ 或 $H^2$ 使其余两个分支也稠密。任何在每条有理正交边上取值不变、又能连续延拓到整个实球面的实标量，都因在稠密分支上恒定而处处恒定。实验若比较两侧都含误差的方向，判断阈值还要计入双方的角误差。

<a id="mirror-quarter-class-two-station-distance"></a>

**如果出发与到达的有理测站都可选择，哪两个不同正交分支能靠得最近？** `ARGUED` 记三个分支为 $C_0=K,C_1=HK,C_2=H^2K$。对 $j\ne k$，指定两端公分母的奇数部分 $d,e$。在 $C_0$ 中分母为该奇数，在 $C_1,C_2$ 中为它的两倍。取 $p\in C_j,q\in C_k$，则两点间最小弦长平方恰为 $1/(de)$。事实上，相对四元数 $r=\bar p q$ 属于非平凡分支，约分分母只含一个因子二，其奇数部分整除 $de$。于是 $\operatorname{Re}r<1$ 且 $1-\operatorname{Re}r\ge1/(2de)$，弦长平方是后者的两倍。

为达到此界，令 $M=2de$，如[固定端点构造](#mirror-quarter-class-finite-resolution)那样取 $x^2+y^2+z^2=2M-1$ 的奇数解。目标相对单位为 $r=(M-1,x,y,z)/M$。必要时取共轭，便可指定它的分支为 $C_{k-j}$，下标按模三计算。Hurwitz 整环 $R=\mathbb Z^4\cup(\mathbb Z+1/2)^4$ 中的 $\alpha=de\,r$ 具有范数 $N(\alpha)=(de)^2$。对每个奇素数 $\ell\mid de$，$\ell$ 均不能整除 $\alpha$，因为两倍实部 $M-1$ 与 $\ell$ 互素。

可在 $R$ 中写 $\alpha=\beta\delta$，其中 $N(\beta)=d^2$、$N(\delta)=e^2$。理由如下。$R$ 按范数可作欧几里得除法：将商的四坐标舍入到整数，平方误差至多一；若等于一，商本身就是半整数格点，可精确选取。对于 $\ell\mid N(a)$ 且 $a\notin\ell R$，右理想 $aR+\ell R=gR$ 的生成元是公共左因子，故 $N(g)\mid\ell^2$。若 $N(g)=1$，有 $au+\ell v=1$，取范数模 $\ell$ 得矛盾。若 $N(g)=\ell^2$，则 $\ell$ 为 $g$ 乘以一个单位，迫使 $a\in\ell R$。所以 $N(g)=\ell$。按重数剥下 $d^2$ 的每个素因子即可；若余因子可被 $\ell$ 整除，中心性将推出 $\alpha$ 也可被整除。此步骤也适用于 $d,e$ 含有公共素因子。

现在取 $p_0=\bar\beta/d,\ q_0=\delta/e$，其相对单位正是 $r$。同时左乘 $H$ 的同一次幂，把两点移入 $C_j,C_k$。两端的奇分母部分各自整除 $d,e$，而相对实部 $(M-1)/M$ 已约分，迫使两者恰为 $d,e$。这同时验证了所需高度和最小弦长。

若只规定两个高度均至多为 $B\ge2$，令 $O$ 为不超过 $B$ 的最大奇数，$T$ 为不超过 $B$ 的最大模四余二整数。$C_0$ 到另一类的最小弦长为 $\sqrt{2/(OT)}$，两个非平凡类之间为 $2/T$。例如 $B=14$，测站 $(12,5,0,0)/13$ 到 $(13,5,1,1)/14$ 的弦长平方为 $1/91$。将后一测站的第三坐标变号，则两个分母为 14 的测站弦长平方为 $1/49$。两个测站可变时的最小距离随 $1/B$ 缩小，而固定在 $1$ 的标定距离随 $1/\sqrt B$ 缩小。

<a id="mirror-quarter-zero-clock-joint-resolution"></a>

**频繁测量时，谱带变窄和同一零点被多次复用，都能增加返回率。怎样区分两者？** `MODEL` 同时调节[探测高度](#mirror-quarter-zero-clock-height-scale)和[零点复用段数](#mirror-quarter-zero-clock-memory-scale)。总时长为 $s$，每段结束都记录分支。每 $k$ 段独立抽取一次截至高度 $H$ 的纵标，$k\mid n$。考虑 $k\sim v(\log n)^2$、$H\sim c\,n/\log n$，其中 $c,v$ 有限且为正。令 $P(s)$ 为极限返回率，其对比度的负对数为
$$
D(s)=-\log\frac{3P(s)-1}{2}
=\frac{I_s(c\sqrt v)}{\pi Z\sqrt v},\qquad
I_s(b)=\int_0^b\frac{1-e^{-3s^2y^2}}{y^2}\,dy.
$$

`ARGUED` 在块长计算中令 $L=n/\sqrt k$，谱只截取到 $y=H/L\to c\sqrt v$。缩放零点计数的极限密度连续，截点没有原子，而 $Z_H\to Z$。单块损失与 $(\log L/L)I_s(c\sqrt v)/(\pi Z)$ 等价，乘以 $n/k$ 后得到上式。固定 $v$ 增加 $c$ 至无穷时，积分趋于 $|s|\sqrt{3\pi}$。固定 $c$ 令 $v\downarrow0$，则 $D(s)\to3cs^2/(\pi Z)$，与单独调节两个参数的极限相接。

若 $Z$ 已知，两个绝对值不同且非零的时长足以求回 $c,v$。取 $0<s_1<s_2$，观察比值 $D(s_2)/D(s_1)=I_{s_2}(b)/I_{s_1}(b)$，其中 $b=c\sqrt v$。对 $a_i=3s_i^2$，函数 $(1-e^{-a_2z})/(1-e^{-a_1z})$ 在 $z>0$ 上严格递减，因为其对数导数为 $a_2/(e^{a_2z}-1)-a_1/(e^{a_1z}-1)<0$。积分之比是被积函数之比在 $(0,b)$ 上的正权平均，也随 $b$ 严格下降，端值分别为 $(s_2/s_1)^2$ 和 $s_2/s_1$。测得内点比值便唯一确定 $b$，继而 $\sqrt v=I_{s_1}(b)/(\pi ZD(s_1))$，$c=b/\sqrt v$。这一反演使用已标定的极限返回率。

<a id="mirror-quarter-zero-clock-calibration-corners"></a>

**若相干可见度也有误差，哪些素数幂读数能辨认中途发生了什么？** `MODEL` 在[三种零点钟制备](#mirror-quarter-native-zero-clock-three-returns)中依次记权重为 $w_0,w_1,w_2$，总和为一。它们对应整程相干保持、中途测量并保留纵标、中途测量后重抽纵标。扫描 $x=3t$，其中 $t$ 为每个半程的时长。读数为 $Y(x)=V\sum_iw_iP_i(x)+g(x)$，可见度 $V>0$ 固定且未知，背景 $g$ 连续可微。令 $\Delta(x)$ 为 $Y$ 的右导数减左导数。显式公式在 $x=\log m$ 给 $F'$ 的跃变 $J_m=\Lambda(m)/(Z\sqrt m)$。[完整谱中的素数幂斜率](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`ARGUED` 置 $C_i=Vw_i$、$L=\log2$。在 $L/2$ 只有 $F(2x)$ 产生折点。在 $\log p$（$p=2,4$）处，$F(x)$ 与 $F(2x)$ 都有折点，其跃变量分别为 $J_p$ 与 $2J_{p^2}$。由于背景的一阶导数连续，得到
$$
A=\frac{27\Delta(L/2)}{8J_2}=3C_0+C_1,\qquad
B_p=\frac{27\Delta(\log p)}{8J_p}-\frac{J_{p^2}}{J_p}A
=C_1+[1+2F(\log p)]C_2.
$$
两式相减给 $C_2=(B_2-B_4)/(2[F(L)-F(2L)])$。将它代回即可求 $C_1=B_2-[1+2F(L)]C_2$、$C_0=(A-C_1)/3$、$V=\sum_i C_i$、$w_i=C_i/V$。已校准的谱界给出 $0.31648<F(2L)-F(L)<0.34252$，所以该反演也适用于某个制备权重为零的情况。若 $V$ 已知，只需前两个扫描位置，$C_2=(3V-A-2B_2)/(1-4F(L))$。[配对零点余弦的区间标定](#mirror-quarter-native-zero-clock-three-returns)

固定有限零点表给出光滑的余弦多项式。上述跃变使用完整谱的总体读数。有限采样若以对称差分估计折点，高度值的绝对误差 $\epsilon$ 在半宽 $h$ 上最多贡献 $4\epsilon/h$；控制其余偏差还需要给出一侧曲率界和背景导数在窗口内的变化量。

<a id="mirror-quarter-class-local-resolution"></a>

**只考察某个实方向附近的测站，能改善最难区分的两个分支之间的距离吗？** `ARGUED` 固定实单位球面上的任一非空开集 $U$。把两端测站都限制在 $U$ 中，分母上限仍为 $B$。则[全局最小弦长](#mirror-quarter-class-two-station-distance)的首项系数在这个窗口内也能达到。$C_0$ 与任一非平凡类之间为 $\sqrt2/B+O_U(B^{-3/2})$，两个非平凡类之间为 $2/B+O_U(B^{-3/2})$。

先取正奇数 $n$、$D=(n^2+1)/2$，构造三点
$$
p=(D-1,n,0,0)/D,\qquad q_\pm=(D,n,\pm1,1)/(D+1).
$$
它们分别占据三个分支并都趋于 $1$。将原始测站 $A/E$ 提升为 $X=(E,A)$；双线性型 $\ell(X,Y)=E_XE_Y-A_X\cdot A_Y$ 给出弦长平方 $2\ell(X,Y)/(E_XE_Y)$。从 $p$ 到两点的配对均为一，两点之间为二。

在 $U$ 中选一有理方向，其原始提升为 $u$。以 $P=(1,1,0,0,0)$ 表示参考提升。若 $P$ 的方向已经落在 $U$，直接用上述三点。否则，选非零整向量 $w=(0,\mathbf w)$ 满足 $\ell(w,u)=0$，置 $d=-\ell(w,w)>0$。对 $m\in4\mathbb Z$ 作变换
$$
S_m X=X+m[\ell(X,u)w-\ell(X,w)u]+\tfrac12m^2d\,\ell(X,u)u .
$$
这是先对 $w$ 再对 $w+(md/2)u$ 作双线性型反射的复合，故保持 $\ell$。它与逆 $S_{-m}$ 都是整矩阵且模四等于单位阵，保持提升的原始性、测站的分支标签及未来零锥。因 $\ell(P,u)>0$，$S_mP$ 的方向随 $m\to\infty$ 趋于 $u$ 的方向。固定一个使其落入 $U$ 的 $m$。

把此变换同时用于三点的提升。所得三方向都趋于 $S_mP$ 的方向，各高度都有相同正首项 $a n^2$，余项为 $O_U(n)$。于是对所有充分大的 $B$ 都可选奇数 $n$ 使三个高度均在 $[B-O_U(\sqrt B),B]$。配对仍为一、一、二。代入弦长公式给出所述上界，再用全局下界即可。该结论固定了开窗口，允许达到误差项所需的高度随窗口变化。
