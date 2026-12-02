# 三个切面的观测历史能辨认什么？ {#ou-prime-octant-itinerary}

让观察者每次只记有向射线的三个坐标符号。在《量子几何》§30.6 的四分之一转实验中，24 个立方体旋转把起点 $(1,1,1)$ 送到全部八条有向体对角线，§30.7 的八个开八分体都已占到。加入模方为五的字母 $q=1+2i$，同一起点被送到 $(5,-7,1)/5$。原有的 $(1,-1,1)$ 与它同号，但新方向与任何原有对角线的归一化点积平方至多为 $169/225$。八个占位读数已经饱和，更细的角度读数仍揭示了一条原先不可达的方向。[§30.6](https://github.com/the-omega-institute/trureturing-books/blob/c9367175d4b4cd10c88fc143dae21d827b20540a/books/quantum-geometry/zh/ch30-s06-information-generability-and-missing-arc-gaps.md) · [§30.7](https://github.com/the-omega-institute/trureturing-books/blob/c9367175d4b4cd10c88fc143dae21d827b20540a/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)

`ARGUED` 固定这个字母反复施加，每步记录一次八分体。它保持 $x>0$，把 $y+iz$ 乘以 $z_0=(-3+4i)/5$。写 $z_0=e^{2\pi i\beta}$，取 $0<\beta<1$。若 $z_0$ 是单位根，则 $z_0+z_0^{-1}=-6/5$ 应为有理代数整数。因此每步转过的圈数是无理数，轨道在可达的四个八分体上各有 $1/4$ 的访问频率。长度为 $k$ 的连续记录恰有 $4k$ 种。它们在角度圆周上的分界点是 $j/4-r\beta$，其中 $0\le j<4$，$0\le r<k$。这些点两两不同。每个词对应若干四分之一圆弧的交集，在其首个圆弧内连通；稠密轨道访问每段开区间。起点相位 $1/8$ 避开所有边界。这里的操作始终是同一个门。

旋子提升还能读出另一项信息。对 §30.8 双覆盖实验中的 $u=(1+i)/\sqrt2$，有 $u^4=-1$、$u^8=1$。用 $u^4$ 作共轭时，每条空间射线都回到原位。整条轨道的旋子同时改号，也保持逐步的方向记录。另设有符号的参考旋子，就能在第四步和第八步读出相反的重叠符号。[§30.8](https://github.com/the-omega-institute/trureturing-books/blob/c9367175d4b4cd10c88fc143dae21d827b20540a/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md)

§30.9 的膨胀矩阵把 $(S,M)$ 变为 $(7S+6M,S+M)$，两类计数中 Mystic 的极限占比为 $4-\sqrt{15}$。若固定一个规则，每步从有限长八分体记录输出一个符号，该符号的频率必在 $\tfrac14\mathbb Z+\beta\mathbb Z$ 中，因为每个被选记录对应以上述分界点为端点的区间。由盖尔丰德–施奈德定理，$\beta$ 是超越数：若 $2\beta$ 为无理代数数，取 $\log(-1)=i\pi$，则 $(-1)^{2\beta}=z_0$ 应为超越数。这个频率群不含无理代数数，从而排除了用这种规则产生上述 Mystic 占比的途径。Chair44 的八个单位立方格中占七格，计量的是原型的空间体积；相邻原型怎样拼合还取决于接触规则。这些推导依赖指定的旋子与观测规则，独立于冻结的经典黎曼猜想。[§30.9](https://github.com/the-omega-institute/trureturing-books/blob/c9367175d4b4cd10c88fc143dae21d827b20540a/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) · [盖尔丰德原文](https://www.mathnet.ru/eng/im4924) · [整数复算](https://github.com/the-omega-institute/trureturing-books/blob/f8d665c4bb202da05e50fa71dd6ce9386a6ff90e/books/omega-unification/replay/prime-octant-itinerary.py)

**素数幂能为这些观测记录提供样本吗？** 取周期为 $T=\log(5)/\beta$ 的对数钟，在起始尺度 $X$ 把相位零点放在四分之一圆弧的边界上。尺度 $x$ 的相位为 $\log(x/X)/T$ 圈，故 $x\mapsto5x$ 恰好前进一个模方为五的旋子步。在完整一圈 $(X,Xe^T]$ 中，把边界归入以它为右端点的区间。每种长度为 $k$ 的记录选出一段长度为 $\ell$ 的起始相位区间，对应尺度区间 $(a,b]$。从素数幂中抽取的是起始样本，后续符号由已知旋转读出。

给 $n=p^j$ 赋权 $\Lambda(n)/n=\log(p)/n$，再把区间总权重除以 $T$。用连续测度 $dx/x$ 作同一计算，结果是 $\ell$。[冻结的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) 提供[冻结的切比雪夫界](lean:D5/S3/Weil/Mertens/Cryptids/Schoenfeld.abs_psi_sub_self_le_seven_eighths_of_five_thousand_le) 所需的输入。令 $C=7/8$、$f(X)=\log^2(X)/\sqrt X$。对 $X\ge5000$，以 $E(x)=\psi(x)-x$ 作分部积分，得到
$$
\left|\frac1T\sum_{a<n\le b}\frac{\Lambda(n)}n-\ell\right|
\le C f(X)\left(\frac2T+\ell\right).
$$
在除以 $T$ 之前，两个端点的误差合计至多 $2Cf(X)$；$|E(x)|/x^2$ 的积分至多为 $Cf(X)\log(b/a)$。这个界对任意长度的单个记录成立。要取得概率频率，还须用实测总权重归一化。

`ARGUED / CERT` 若记录的两个端点满足 $b-a>C(\sqrt a\log^2a+\sqrt b\log^2b)$，其中必有算术样本。取 $X=10^{12}$，此判据覆盖**全部 1908 种长度为 477 的记录**。长度增至 478 时，有区间超出该估计的分辨能力。在较小尺度可由精确筛法直接判定。取 $X=5000$，39578 个素数幂样本覆盖长度 92 的全部 368 种记录。长度 93 时恰缺一种，其区间包含的整数是 7130 至 7147。取 $X=10000$，第一种缺失记录的长度为 330。长度 329 时，归一化后的实测频率与几何区间长度之间的总变差为 $0.05313862$。对数钟属于模型选择，大尺度覆盖保证使用冻结的算术界，有限尺度的占位数由筛法给出。[区间界与筛法复算](https://github.com/the-omega-institute/trureturing-books/blob/547f6096b24559f7070254507fdd370d910d9973/books/omega-unification/replay/prime-octant-log-clock.py)

若要在区间 $(a,b]$ 中找到素数，可以从同一个下界中扣除高次素数幂的贡献。对每个 $j\ge2$，满足 $a<m^j\le b$ 的正整数 $m$ 至多有 $1+(b-a)/(j\sqrt a)$ 个，每个素底数的权重 $\log p$ 至多为 $(\log b)/j$。对 $2\le j\le\lfloor\log b/\log 2\rfloor$ 求和，利用 $\sum_{j\ge2}1/j^2<1$，可从切比雪夫增量的下界中扣去
$$
(\log b)\left(\frac{b-a}{\sqrt a}+\log\frac{\log b}{\log 2}\right).
$$
取 $X=10^{12}$，扣除后上述 1908 个区间各自的素数权重 $\sum_{a<p\le b}\log p$ 仍超过 $267496534$，因此每种记录都有素数起点。长度增至 478 时，其中 1911 个区间仍通过这个素数判据。剩余区间含有整数 $1960285590217$，试除至其平方根可验证它是素数。由此全部 1912 种记录都有素数起点。在有限筛查中，两种起点已经可以辨别。取 $X=5000$，首次出现“有高次素数幂而无素数”的记录长度为 457，区间内的整数为 6230 至 6245，唯一的素数幂是 $79^2$。取 $X=10000$，这种区别首次出现于长度 335，区间内的整数为 12166 至 12196，唯一的素数幂是 $23^3$。[素数与高次幂分别复算](https://github.com/the-omega-institute/trureturing-books/blob/a4737ddafe1a14fa7c632b26b9c39a61a9ba271f/books/omega-unification/replay/prime-octant-log-clock.py)

## 两圈的记录能分辨旋子在哪一层吗？ {#ou-two-turn-prime-spin}

在上面的对数钟上连续观测两圈，将相位写为 $j+u$，其中 $j\in\{0,1\}$、$0<u\le1$。固定 §30.8 所用的初始符号参考，在单位复数子群取连续提升 $q(j+u)=(-1)^j(\cos\pi u+i\sin\pi u)$。相同 $u$ 的两个提升互为相反数。它们共轭作用于每条空间射线的结果相同，此后再施加任意相同的旋子步，八分体符号仍逐步相同。这里的一圈是对数钟走过空间旋转的一整圈，给定的是有向提升的起点。[§30.8 的历史提升](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)

`ARGUED / CERT` 给两圈相等的先验概率。在每圈内部，用该圈的 $\sum\Lambda(n)/n$ 归一化，记 $P_j(w)$ 为观测到长度 $k$ 的记录 $w$ 的概率。只读记录时，每种记录都应猜较常产生它的那一圈，因此最优成功率为
$$
A_k=\tfrac12\sum_w\max(P_0(w),P_1(w))
=\tfrac12+\tfrac14\sum_w|P_0(w)-P_1(w)|.
$$
取 $X=5000$，两圈分别包含 39578 和 2753443 个素数幂起点。只看一个符号时 $A_1=0.50038160\ldots$，看 93 个符号时 $A_{93}=0.51751053\ldots$。这个统计优势来自两圈的算术采样。令 $X_j=Xe^{jT}$，每种记录对应的相位区间长度为 $\ell_w$。由上面的冻结切比雪夫界，除以 $T$ 的区间质量与 $\ell_w$ 相差至多 $C f(X_j)(2/T+\ell_w)$，总质量与 $1$ 相差至多 $C f(X_j)(2/T+1)$。按实测总质量归一化后，对 $4k$ 个区间求和，就得到 $A_k-1/2=O(k\log^2 X/\sqrt X)$。因此当 $k=o(\sqrt X/\log^2 X)$ 时，最优成功率趋于 $1/2$。

`MODEL` 若仪器还能相对已校准的旋子参考读取一个带符号内积，判别条件随之改变。观测记录把 $u$ 定位到长度为 $\ell$ 的区间。选该区间中点的提升作单位参考，第一圈的内积至少为 $\cos(\pi\ell/2)$，第二圈的内积至多为其相反数。两端的提升相隔 $\pi\ell$，任取单位参考，至少一个端点到参考的角距不小于 $\pi\ell/2$。因此整个连续区间上可保证的符号裕量恰为 $\cos(\pi\ell/2)$，半开端点按极限计。加性误差的绝对值严格小于该裕量时，符号判别一定正确。对所有记录取最宽区间，所得最佳一致裕量在 $k=1$ 时为 $0.92387953\ldots$，在 $k=93$ 时为 $0.99998767\ldots$。这里需要可测的相对符号和按记录选取参考的能力。[两圈素数幂筛法与符号裕量](https://github.com/the-omega-institute/trureturing-books/blob/b87c52a1e02becb8ba78c435f97624efb1d48cac/books/omega-unification/replay/prime-octant-log-clock.py)

### 参考只能由 64 卦门制备时 {#ou-native-spin-reference}

在上述带符号读数中，现从单位种子出发，用 §38.18 的双侧门制备参考。仪器保留校准好的相对符号，可以在输出端反转读数极性。枚举 $h_a\bar h_b/4$ 得到 23 个不同输出。加入反向极性恰得 24 个 Hurwitz 单位，含八个有符号坐标轴向量和十六个四坐标皆为 $\pm1/2$ 的向量。单位种子的一步输出只缺 $-1$。每个门的左右因子 $h_a/2,\bar h_b/2$ 都是 Hurwitz 单位，这个有限群对乘法封闭。任意长度的原生门字给出的参考也落在其中。若要求每步整除，留下的单位整点都在坐标轴上。[§38.18 的门表](https://github.com/the-omega-institute/trureturing-books/blob/e8b813180f3fb7adcc364fc41f05bb5376d1af94/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

`ARGUED / CERT` 对任意单位提升 $m$，从这组参考取得的最大内积绝对值为
$$
H(m)=\max\{\|m\|_\infty,\tfrac12\|m\|_1\}\ \ge\ 1/\sqrt2 .
$$
选取最大坐标或逐坐标选半单位的符号即可达到最大值。下界来自 $1=\sum m_i^2\le\|m\|_\infty\|m\|_1\le2H(m)^2$。等号恰在两个非零坐标的绝对值均为 $1/\sqrt2$ 时成立。在 $q(u)=(\cos\pi u,\sin\pi u,0,0)$ 上，首个八分体符号已足以选中绝对值最大的坐标并校准其极性。相位 $u=1/4$ 恰达到等号。因而每个记录长度 $k\ge1$ 的连续最坏误差裕量都等于 $1/\sqrt2$，只用整除门也能达到。相比之下，上段长度 93 的 $0.99998767\ldots$ 需要可自由选择的中点参考。

`MODEL / CERT` 固定最不利中点 $m=(e_0+e_1)/\sqrt2$，改变穿过该点的弧的方向。令 $b_1=(e_0-e_1)/\sqrt2$、$b_2=(e_2+e_3)/\sqrt2$、$b_3=(e_2-e_3)/\sqrt2$。弧为 $m\cos s+t\sin s$，其中 $t$ 为垂直于 $m$ 的单位切向，$|s|\le\delta\le\pi/8$。在中点具有正内积的六个单位参考是 $(m\pm b_j)/\sqrt2$，其他参考线在中点的读数为零或可由反转极性得到。选择一个参考覆盖整条弧，最佳一致符号裕量恰为
$$
\frac{\cos\delta-\sin\delta\min_j|\langle t,b_j\rangle|}{\sqrt2}.
$$
这是六个参考各自较差端点读数的最大值。只用整除门时，式中的最小值换成 $|\langle t,b_1\rangle|$。例如取 $(\cos\delta,\sin\delta)=(24,7)/25$。当 $t=b_1$ 时，整除门和全部有理门的裕量平方分别为 $289/1250$ 和 $288/625$。把切向改为 $(b_1+2b_2+2b_3)/3$，中点、弧长与两端对中点的保真度都相同，两种门表的裕量平方却都变为 $169/450$。两个例子的端点各有有理齐次坐标。这里测出的是弧相对固定参考装置的方向。

`ARGUED / CERT` **把弧转到任意方向，整个读数最弱时是多少？** 固定半角 $0<\delta\le\pi/8$。先给定弧的中点与切向，再从上述 24 个带极性的单位中选一个参考，沿整条弧保持不动。即使允许中点在 $S^3$ 上任取，所有弧中最小的最佳读数仍有精确值
$$
M(\delta)=\frac{\cos\delta-\sin\delta/\sqrt3}{\sqrt2}.
$$
等号要求中点恰有两个绝对值相等的非零坐标。把这两个坐标移到前两位并调成正号后，切向在 $b_1,b_2,b_3$ 上的三个分量必须等模。例如，两端取 $(3,2,1,0)/\sqrt{14}$ 和 $(2,3,-1,0)/\sqrt{14}$，则 $\tan\delta=\sqrt3/5$。使最小端点读数最大的参考恰有六个，读数平方为 $2/7$。这给出了有理齐次端点可以达到等号的例子。

上界来自前面的固定中点公式。下界需要控制同时改变中点与切向的情形。令 $\alpha=\tan\delta$，将中点坐标的绝对值排成 $p_0\ge p_1\ge p_2\ge p_3$。换到正交基 $(m_0,b_1,b_2,b_3)$，其中 $m_0=(e_0+e_1)/\sqrt2$。中点的新坐标为 $(a,x)$，其中 $a=(p_0+p_1)/\sqrt2$，$x=(p_0-p_1,p_2+p_3,p_2-p_3)/\sqrt2$。记 $r=\|x\|_2$。若 $r\ge3\alpha/4$，单靠最佳中点读数及其可能的最大下降量，已有严格强于 $M(\delta)$ 的下界。若 $0<r<3\alpha/4$，同时压低靠近中点的六个参考会迫使单位切向的后三个坐标的绝对值之和超过 $\sqrt3$，与柯西不等式矛盾。因此只有 $r=0$ 可以取等，再由固定中点公式得到切向条件。推导只用欧氏内积和这张门表。要将有符号读数用于 §30.8 的双覆盖实验，仪器还须保留相对极性的校准。[两种情形的逐步估计](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7359358994)

在有限算术样本中，最不利读数由最接近分界相位 $1/4$ 或 $3/4$ 的素数幂给出，距离按对数钟计算。取 $X=5000$，第一圈的最不利样本为 $15661$，裕量 $0.707116254243\ldots$；第二圈为 $14786221$，裕量 $0.707106784384\ldots$。这些值来自逐个核验分界两侧的相邻素数幂。对增大的 $X$，冻结的经典 RH 通过上述切比雪夫界控制相同的几何读数。令 $a=Xe^{T/4}$、$\epsilon=Cf(a)$。当 $\epsilon<1/3$ 时，取 $b=a(1+3\epsilon)$，由 $f$ 递减可得 $\psi(b)-\psi(a)\ge a\epsilon(1-3\epsilon)>0$。因此有样本在分界右侧至多 $\log(1+3\epsilon)/T$ 圈处。由坐标内积的连续性及其有界导数，样本最坏裕量高于 $1/\sqrt2$ 的量为 $O(\log^2 X/\sqrt X)$。门表的几何界独立于 RH。[整数门表、弧端点与素数幂复算](https://github.com/the-omega-institute/trureturing-books/blob/2d0b39933d6d42b622b7d1ec8fc1021cad08465b/books/omega-unification/replay/prime-octant-log-clock.py)

`ARGUED / CERT` **允许时钟跳拍或一拍输出多个符号，能否读出 §30.9 的 Mystic 比例？** 取范数为五的旋子，对它的每个长度为 $k$ 的八分体记录 $w$ 指定一个有限输出串。记串长为 $L_w$，其中的 Mystic 标签数为 $A_w$，允许空串。若平均输出长度 $D=\sum_w L_w\ell_w$ 为正，由起始相位的等分布性，依输出符号数计的比例为
$$
F=\frac{\sum_w A_w\ell_w}{\sum_w L_w\ell_w}.
$$
每个单元的长度 $\ell_w$ 都属于 $\tfrac14\mathbb Z+\beta\mathbb Z$，故可将 $F$ 写成有理系数的 $(a+b\beta)/(c+d\beta)$。若 $F$ 为无理代数数，交叉相乘便会使 $\beta$ 成为代数数，除非所得方程的两个系数同时为零。后一情形由分母非零可知 $F$ 为有理数。因此原有切面配合任意这种变长时钟，都无法产生 $4-\sqrt{15}$。若在一圈的 $4-\sqrt{15}$ 处增加一刀，统计相位落入 $(0,4-\sqrt{15}]$ 的次数，即可得到这个比例。目标数值由新增切面的位置给出。要重建铺砌的空间邻接规则，还需要额外的观测。

例如，让连续记录 $(0,1)$ 输出 $MM$，$(0,2)$ 输出 $S$，其余均输出空串。两个有效单元的长度为 $u=1/2-\beta$、$v=\beta-1/4$，故比例 $F=2u/(2u+v)=0.74240291\ldots$。按上文给每个素数幂起始样本赋权 $\Lambda(n)/(nT)$，在 $X=5000$ 后的第一圈测得 $0.74314597\ldots$。令各单元的误差界为 $e_w=(7/8)f(X)(2/T+\ell_w)$。当 $D>\sum_w L_w e_w$ 时，由冻结的切比雪夫界可得
$$
|F_X-F|\le\frac{\sum_w|A_w-FL_w|e_w}{D-\sum_w L_w e_w}.
$$
从实测分子减去 $F$ 倍的实测分母，其连续比较量恰为零，对余项逐项取界即可。取 $X=10^{12}$，本例的误差界小于 $0.001185$。这个采样估计通过切比雪夫界使用冻结的经典 RH。排除 Mystic 比例则只用到原有切面的位置和 $\beta$ 的超越性。

实测输出的总权重为正时，还能在每个有限样本上精确排除 Mystic 比例。将两个带 Mangoldt 权重的计数同时乘以 $T$ 和样本整数 $n$ 的一个公倍数，所得都是 $\log p$ 的非负整数系数和，分别等于 $\log A$、$\log B$，其中 $A\ge1$、$B>1$ 为整数。于是 $B^{F_X}=A$。由格尔丰德–施奈德定理，$F_X$ 不可能是无理代数数，因而也不可能等于 $4-\sqrt{15}$。 [复算变长时钟](https://github.com/the-omega-institute/trureturing-books/blob/2d0b39933d6d42b622b7d1ec8fc1021cad08465b/books/omega-unification/replay/prime-octant-log-clock.py)
