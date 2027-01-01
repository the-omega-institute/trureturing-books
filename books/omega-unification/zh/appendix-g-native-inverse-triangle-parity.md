# 原生逆三角形与精确四回路奇偶差

原始 64 门字母表中的互逆对角字母，恰在整数种子 $n=u+vi\ne0$ 满足 $v^2>2u^2$ 时，给出同一个正则逆高斯三角形的相反遍历。在实际极小圆弧体上，它们的 Levi–Civita 和乐是互逆旋转。我们证明，四回路均匀偶词减奇词的各向同性读数差为 $\frac43\sin^4\theta$，给出其精确非腰部值，并在按体上弧长计的经过时间下达到普适绝对界 $4/3$，其达到位置为已注册的腰部种子 $i$。一个固定的五规则标量除法程序按指定顺序执行全部十六种四符号输入，随后停机；在下述规则类中，五条规则最少。有限零点窗口使用继承的证书；极限算术陈述则单独使用所钉版本的经典 RH 输入。这里的新结论均为书面证明，并由内嵌精确计算支持，没有新增 Lean 验证。

::: {.theorem #thm-ou-native-inverse-triangle-parity title="原生逆三角形与精确四回路奇偶差" status="written-proof" proof="pf-ou-native-inverse-triangle-parity" repository="https://github.com/the-omega-institute/trureturing-books" source="Native inverse triangles and an exact four-circuit parity gap" request="https://github.com/the-omega-institute/trureturing-requests/issues/4676"}
对整数种子 $n=u+vi\ne0$，下文定义的互逆对角原生字母 $G_\pm$ 恰在 $v^2>2u^2$ 时，沿同一个正则逆高斯三角形作相反定向的遍历。令 $z=u^2/(v^2+2u^2)$、$\theta=3\arccos z-\pi$。在反向对应的弧长位置采用相同速率，并将一个独立、各向同性的单位切向量连续携带过全部四回路，则均匀偶词减奇词的均值差为 $\delta(u,v)=\frac43\sin^4\theta$。它满足 $0<\delta\le4/3$，且按体上弧长计的经过时间下达到 $4/3$ 当且仅当 $u=0$。对这一固定回路对，在所有真标记边缘律相同的分布对中，绝对差的锐界为 $\delta$，且等号恰由两种均匀奇偶律以任意先后次序达到。对任意 $A,B\in SO(3)$，普适绝对锐界为 $4/3$；等号所需的谱条件和奇偶矩条件见证明。

在 $1+7i$ 处，有限证书中的八次零点出现给出差 $1229969906610958240000/928888033126864246803$。在下述冻结算术前提下，随高度增长的极限差为 $\delta/3$，取值为 $1229969906610958240000/2786664099380592740409$（在 $1+7i$ 处）及 $4/9$（在腰部）。下述固定五规则列表在本原种子 $1+7i$ 或 $i$ 处，以 12 个原生步骤按指定顺序执行每个四符号词，然后停机。在规则映射为 $G^s/d$、整数 $d>1$、唯一守卫为输出逐坐标整性、输入可按词选取正整数尺度的固定列表类中，五条规则最少。
:::

::: {.proof #pf-ou-native-inverse-triangle-parity}
下面给出完整书面证明，随后附上精确复算代码。

**1. 带符号的原生顶点与正则性判据。** 在 Hamilton 四元数中，$i^2=j^2=k^2=ijk=-1$。令

$$
h_+=1+i+j+k,\qquad h_-=1-i-j-k,\qquad
G_\pm(Q)=h_\pm Q\bar h_\pm/4.
$$

它们分别是左右三爻标签对为 $(+++,+++)$ 和 $(---,---)$ 的原始对角字母，并非额外字母。其原生守卫要求分子的每个坐标都能被 4 整除。直接相乘得

$$
G_+(a,b,c,d)=(a,d,b,c),\quad
G_-(a,b,c,d)=(a,c,d,b),\quad G_-=G_+^{-1},\quad G_\pm^3=I.
$$

因此每个原生步骤都保持整性，三个正向步骤依次访问 $n_0=u+vi,n_1=u+vj,n_2=u+vk,n_0$；负向步骤按相反顺序访问。全文保留这些带符号的顶点，包括负的 $u$ 或 $v$。

下面明确体上注册，以区分顶点作用与切向量作用。令 $S=u^2+v^2$，将 $n_j$ 注册为外向单位法向量 $N_j=n_j/\sqrt S$。在体上写成

$$
X=(U,r\omega),\quad U=(1-h)/2,\quad r=(M-1)/2,\quad
N=(-h,M\omega)/\sqrt2,
$$

其中 $h=x-y,M=x+y,x^2+y^2=1,x,y>0$，且 $\omega\in S^2$。高斯逆映射的定义域恰为正则带 $|N_0|<1/\sqrt2$：置 $h=-\sqrt2N_0$、$M=\sqrt{2-h^2}$、$\omega=N_{\rm vec}/|N_{\rm vec}|$，以及 $x=(M+h)/2,y=(M-h)/2$。用小大圆弧连接三个法向量，再施加这一逆映射。这指定了体上路径，并不假设它们使体上度量长度最小。

当 $v\ne0$ 时，相邻法向量的内积为 $c=u^2/S\in[0,1)$。小弧由 $(1-t)N_j+tN_{j+1}$ 归一化得到，其中 $0\le t\le1$。其实部分子恒定，范数平方为 $1-2t(1-t)(1-c)$，在 $t=1/2$ 处最小。因此每条边上实坐标平方的最大值为

$$
\max N_0(t)^2=\frac{2u^2}{v^2+2u^2}.
$$

它小于 $1/2$ 当且仅当 $v^2>2u^2$。这既是整个三角形正则的充分条件，也是必要条件。等号处，一条边的中点到达正则带边界；当 $v^2<2u^2$ 时正则性失效，即便顶点本身仍在带内。非零整数 $(u,v)$ 不可能达到等号，但等号刻画了实参数的边界。零种子排除在外；$v=0$ 是退化情形，也不在正则带内。腰部 $u=0,v\ne0$ 包含在内。三个法向量线性无关，因为其 Gram 行列式为 $(1-c)^2(1+2c)>0$。

非腰部本原种子 $1+7i$ 给出平方范数为 2 的清分母法向量 $(1,7,0,0)/5,(1,0,7,0)/5,(1,0,0,7)/5$。对应体上顶点是有理点 $(3/5,(1/5)i),(3/5,(1/5)j),(3/5,(1/5)k)$，且 $(x,y)=(3/5,4/5)$。腰部种子 $i$ 注册在 $X=(1/2,((\sqrt2-1)/2)i)$。它的单位法向量为有理向量，虽然书中的圆坐标 $x=y=1/\sqrt2$ 并非有理数。

**2. 实际平行输运与锐差。** 对法向路径定义 $A=N'N^T-N(N')^T$。方程 $Q'=AQ,Q(0)=I$ 保持欧氏度量，将初始法向量携带到 $N$，并对被携带的切向量 $V$ 给出 $V'=-N(N'\cdot V)$。其导数的切向分量为零，恰为体上诱导度量的 Levi–Civita 平行输运条件。在小法向弧上，精确输运为

$$
C(P,N)=I+B+\frac{B^2}{1+P\cdot N},\qquad B=PN^T-NP^T.                 \tag{1}
$$

这正是 $\operatorname{span}(N,P)$ 内将 $N$ 送到 $P$ 并固定正交补的旋转；沿弧的生成元就是上面导出的生成元。因此，式 (1) 给出实际体上输运，而不是将原生共轭作用直接用于切向量。

法向三角形位于其三维线性张成空间中的一个大二球面上。每个式 (1) 的因子都固定同一条垂直直线。在剩余切平面上，和乐角等于球面超额。为完整起见，一个顶点处两条向外单位边切向量的内积为 $(c-c^2)/(1-c^2)=c/(1+c)$，故所有内角都等于 $\alpha=\arccos(c/(1+c))$。沿三条边的平行标架与多边形切向量相比，外转角总和为 $3(\pi-\alpha)$；从一整周中减去它，得到超额

$$
\theta=3\arccos z-\pi,\qquad z=\frac{u^2}{v^2+2u^2}\in[0,1/4).
$$

对该大二球面的单位曲率积分也得到此式。选定切平面定向，使正向回路的旋转为 $L=R_\theta$。反向回路精确满足 $R=L^{-1}$。在反向对应的弧长位置匹配速率，即得到相同回路时长；共同的正的常速已经足够。每次四回路试验都有相同的有限总时长。这里的时间按体上弧长计。若还采用参考代价 $-K\log c$，$K>0$，则在 $u\ne0$ 时各遍历具有相同有限代价；但这一额外代价在腰部 $c=0$ 发散，体上经过时间仍然有限。独立于符号，各向同性地抽样一个物理单位切向量 $V$，并连续携带它经过全部回路。中途返回时不重置。对按时间顺序排列的符号 $s$，

$$
W_s=M_{s_4}\cdots M_{s_1},\quad M_+=L,M_-=R,\qquad
\mathbb E_V\langle V,W_sV\rangle=\operatorname{tr}(W_s)/3.             \tag{2}
$$

最后一个恒等式使用物理切度量下的 $\mathbb E VV^T=I/3$。

对四个**标记位置**的每个真子集上分布均相同的两种律 $p_+,p_-$，令 $C_\pm=\mathbb E_{p_\pm}\prod_j s_j$。这里的边缘律是路线标签的边缘律；累积切向状态保留此前的历史，并不声称它也具有这种相同边缘律。展开点示性函数 $2^{-4}\prod_j(1+s_jt_j)$ 得

$$
p_+(t)-p_-(t)=\frac{C_+-C_-}{16}\prod_jt_j,\qquad
\Delta\mu=\frac{C_+-C_-}{48}\operatorname{tr}((L-R)^4).              \tag{3}
$$

先分配展开有序乘积、再取迹，即得矩阵恒等式，无须交换性假设。因为 $L-R$ 在固定轴上为零，在正交平面上为 $2\sin\theta\,J$，其中 $J^2=-I$，所以其四次幂的迹为 $32\sin^4\theta$。均匀偶词与奇词满足 $C_+=1,C_-=-1$，故有符号差为

$$
\boxed{\delta(u,v)=\frac43\sin^4\theta
=\frac43\left[1-(3z-4z^3)^2\right]^2.}                            \tag{4}
$$

这里 $\cos\theta=3z-4z^3$。在 $0\le z<1/4$ 上，它从零递增且始终小于一，故 $0<\delta\le4/3$，并且达到 $4/3$ 当且仅当 $u=0$。对这一固定回路对，由式 (3) 和 $|C_+-C_-|\le2$ 得到锐界 $|\Delta\mu|\le\delta$。等号要求且可由两种均匀奇偶律以任意先后次序达到：矩差为 2 迫使两者支撑在相反奇偶类上，再由式 (3) 的点质量恒等式，迫使每个受支持的词具有质量 $1/8$。

在 $1+7i$ 处，$z=1/51$、$\cos\theta=7799/132651$，且

$$
\sin^2\theta=\frac{17535463400}{17596287801},\qquad
\delta(1,7)=\frac{1229969906610958240000}{928888033126864246803}.       \tag{5}
$$

此值严格为正，且严格小于 $4/3$。

还有一个锐的普适比较：对**任意**两个有向三维切旋转 $A,B\in SO(3)$，式 (3) 的奇偶差为 $\operatorname{tr}((A-B)^4)/24$，绝对值至多 $4/3$。将式 (3) 中的 $L,R$ 换成 $A,B$，也得到任意真标记边缘律相同的两种律的同一个普适界。对这些任意律，等号还要求奇偶矩差达到最大值 $|C_+-C_-|=2$。事实上，$A^TB$ 固定一条轴，故 $D=A-B$ 的秩至多为二，且 $\|D\|\le2$。它至多有两个非零特征值，满足 $|\lambda_j|\le2$，所以 $|\operatorname{tr}D^4|\le|\lambda_1|^4+|\lambda_2|^4\le32$。谱界取等号当且仅当有两个非零特征值，模均为 2，且它们的四次幂是同一个实数 $+16$ 或 $-16$。这是谱等号判据，并不声称每个最优回路对都互逆。原生腰部回路对具有特征值 $0,2i,-2i$（对 $D$ 而言），达到正向锐界：偶词均值为 1，奇词均值为 $-1/3$。对这一原生对，$LR=RL=I$；有符号读数检测四标签奇偶性，不声称检测不交换的次序敏感性。此前任意选取的不交换回路对是另一项实验。

**3. 有限证书与极限算术是不同输入。** 使用继承的认证窗口 $(1571.8,1580.4]$，按解析重数计数的零点出现编号为 1133–1140。按底数顺序 $7,11,13,1001$，负号位编码为

$$
12,15,5,10,6,3,0,9.
$$

来源证书使用 FLINT 3.6.0、112 位区间算术、端点计数 1132 和 1140、不相交的根隔离区间，以及严格大于 $10^{-3}$ 的余弦绝对值。这里使用这些已认证根数据；下面独立重放其有限组合部分，不重新运行根隔离。这八个编码恰为全部偶词。翻转第四位置得到全部奇词。删除任意一个标记位置，都将任一奇偶类双射到全部八个三元组；所有更小的真边缘律随之成立。因此，均匀抽样零点出现，对这一原生回路对精确给出式 (5)，在腰部给出 $4/3$。这一有限推导不使用 RH 输入。

对增长高度，使用所钉算术输入作为冻结前提：在来源的经典 RH 转换之后，固定底数的 Landau 相位和为 $O_x(H)$，按重数计数满足 $N(H)\sim H\log H/(2\pi)$。对非零 $k\in\mathbb Z^3$，唯一分解保证 $\lambda=k\cdot(\log7,\log11,\log13)\ne0$。在 $x=e^{|\lambda|}>1$ 处应用 Landau，当 $\lambda<0$ 时取共轭，再除以 $N(H)$。每个非平凡相位特征标都趋于零。Weyl 判据给出 $(x_1,x_2,x_3)=(\gamma\log7,\gamma\log11,\gamma\log13)\bmod2\pi$ 的 Haar 分布。在 $x_1,x_2,x_3,x_1+x_2+x_3$ 中任选三个，整数坐标矩阵行列式都为 $\pm1$，所以每个三元组都服从 Haar 分布。因此，对 $f(t)=\operatorname{sgn}\cos t$，在余弦精确为零处任意固定选取 $\{-1,+1\}$ 中的一个二元符号，两种制备

$$
(f(x_1),f(x_2),f(x_3),\ \pm f(x_1+x_2+x_3))
$$

都具有极限均匀真标记边缘律。平局集合的 Haar 测度为零。傅里叶系数为 $\widehat f(0)=0$ 和 $\widehat f(k)=2\sin(k\pi/2)/(\pi k)$。它们的四重乘积积分为

$$
C_+=\sum_{k\in\mathbb Z}\widehat f(k)^4
=\frac{32}{\pi^4}\sum_{k>0\text{ odd}}k^{-4}=\frac13,\qquad C_-=-\frac13.
$$

有界 Fejér 逼近保证逐项积分成立：支配收敛处理零测度的不连续边界，$\sum k^{-4}<\infty$ 处理系数极限。因此，极限均值差为

$$
\delta(u,v)/3,\qquad
\frac{1229969906610958240000}{2786664099380592740409}\text{ at }1+7i,
\quad \frac49\text{ at the waist}.                                \tag{6}
$$

极限律不是有限的纯奇偶律，其真边缘律也不必在每个有限高度精确相同。这里的 RH 仅通过 Landau 前提中的冻结临界线转换使用；几何、控制、有限组合以及 Haar 矩计算都不使用它。本节不重新证明该前提，也不对它重新作内核检查。

**4. 字面执行障碍与最小五规则控制。** 对字面的 64 个分式，直接展开坐标得到 32 个带符号置换矩阵，以及 32 个每项都为 $\pm1/2$ 的矩阵。对后者，矩阵的两倍模 2 为全一矩阵，故其精确整数定义域为 $\sum Q_j\equiv0\pmod2$。每个启用字母都保持 $\sum Q_j^2\equiv\sum Q_j\pmod2$，因此整个启用集合不变。不作扩充的固定优先级列表始终执行初始时第一个启用字母 $G$。所有字面字母的阶都为三，因为其单位因子的三次幂为 $-1$，故累积作用只有 $I,G,G^2$。完整 64 字母列表总有一个整字母可启用，并且永不停机。仅改变初始标量无法消除这一障碍。这是逐坐标首次可整除执行的限制，不是自由选取原生词的限制。

现在固定本原种子 $n_*=1+7i$，或用 $i$ 达到腰部锐界。下面是一个实际的有序整数四元数规则列表，对所有输入词都不作改变：

$$
\left[\frac{h_+Q\bar h_+}{8},\quad
       \frac{h_-Q\bar h_-}{12},\quad
       \frac{h_+Q\bar h_+}{20},\quad
       \frac{h_-Q\bar h_-}{28},\quad
       \frac{h_+Q\bar h_+}{44}\right].                            \tag{7}
$$

其映射依次为 $G_+/2,G_-/3,G_+/5,G_-/7,G_+/11$。每一步都从头扫描，执行第一个四个输出坐标均为整数的规则。没有其他步骤守卫。
从头重启、取首次匹配的扫描语义借自 Omega Math §16.2 的[固定版本][semantics]。这里的分子则是 64 门字母表中的双边原生形式 $h_\pm Q\bar h_\pm$；借用扫描语义，并不把这些形式认作 Omega Math 的规则分子。

将四符号词中连续相同的符号合并为游程。若一个游程有 $r$ 个符号，就赋予指数 $3r$，位置取为规则符号序列 $+,-,+,-,+$ 中下一个匹配符号的最靠左未用位置。所有未分配的指数为零。置 $(p_1,\ldots,p_5)=(2,3,5,7,11)$，从 $Q_0=m n_*$ 开始，其中 $m=\prod p_j^{e_j}>0$。这些选定的符号标签属于初始整数尺度，而非额外运行时测试。

每个可达状态均为 $aG_+^k n_*$，其中 $a$ 是正整数。置换后的种子本原，所以第 $j$ 条规则通过当且仅当 $p_j\mid a$。它将 $a$ 除以 $p_j$，并保持种子的本原性。因此首次匹配执行会先消耗最早剩余素数的全部副本，再进入下一个素数。它精确执行所分配的游程长度，从而按给定顺序为每个输入符号执行三个原生步骤。指数之和为 12；此后 $a=1$，所有规则失败，输出为 $n_*$，因为每个三步块都是恒等。原始模 4 原生守卫在每一步都满足。式 (7) 中额外的标量除数是加在冻结分式之外的外部控制。

下表是在 $n_*=1+7i$ 处对全部十六种输入的精确重放。指数指定尺度，无须写出十进制展开；轨迹记录规则序号。每行都在 12 步后回到 $n_*$，随后五个守卫全部为假。

| 符号 | $(e_1,e_2,e_3,e_4,e_5)$ | 首次匹配规则轨迹 |
| --- | --- | --- |
| ++++ | (12,0,0,0,0) | 111111111111 |
| +++- | (9,3,0,0,0) | 111111111222 |
| ++-+ | (6,3,3,0,0) | 111111222333 |
| ++-- | (6,6,0,0,0) | 111111222222 |
| +-++ | (3,3,6,0,0) | 111222333333 |
| +-+- | (3,3,3,3,0) | 111222333444 |
| +--+ | (3,6,3,0,0) | 111222222333 |
| +--- | (3,9,0,0,0) | 111222222222 |
| -+++ | (0,3,9,0,0) | 222333333333 |
| -++- | (0,3,6,3,0) | 222333333444 |
| -+-+ | (0,3,3,3,3) | 222333444555 |
| -+-- | (0,3,3,6,0) | 222333444444 |
| --++ | (0,6,6,0,0) | 222222333333 |
| --+- | (0,6,3,3,0) | 222222333444 |
| ---+ | (0,9,3,0,0) | 222222222333 |
| ---- | (0,12,0,0,0) | 222222222222 |

为证明最小性，允许任意固定列表，其规则映射精确为 $G^s/d$，$s\in\{+,-\}$，整数 $d>1$，且唯一守卫为逐坐标输出整性。允许按词选取任意正整数输入尺度。本原性仍使每个守卫等价于 $d\mid a$，标量变成 $a/d$。后续标量整除当前标量，因此一个已禁用规则此后不可能启用。所以执行的规则序号非递减，每个序号只形成一个连续块。所需词 $+-+-$ 和 $-+-+$ 各有四个符号游程，因而各自至少需要四个不同规则序号按其符号顺序出现。若只有四条或更少规则，列表就必须同时具有符号序列 $+,-,+,-$ 和 $-,+,-,+$，这不可能。因此至少需要五条规则，而式 (7) 达到最小值。因为 $v\ne0$，在每个已访问轴处，相反原生步骤给出不同的带符号顶点，故此论证也适用于精确投影路径。这一下界针对所述标量除法类，不针对更一般的调度机器。

**来源与 G.10 中的应用。** 原始带符号字母和模 4 守卫继承自[§15.5.3，第 208–227 行][gates]及 [G.6.1.1，第 18–49 行][orbits]。[Cayley 标签附录，第 203–211 行][triangles]已在圆形参考模型中描述原生互逆对的三角形顶点作用。[G.10，第 19–46 行][body]给出实际高斯注册和法向弧联络；其[第 471–493 行][execution]给出已注册腰部法向量 $i$、字面执行障碍和此前的一般标量标签编译器。[Omega Math §16.2，第 116–124 行][semantics]规定首次可整除的逐坐标语义。[四阶定理，第 20–74 行][phase]给出真边缘律恒等式、有限证书和渐近相位律。该处此前的回路数值 $484/250563$ 和 $484/751689$ 对应另一个不交换回路对，并非式 (5)–(6)。

这里的数学应用对象是 G.10 的实际法向弧输运：将这一原生互逆对代入继承的四标签实验，得到式 (4)–(6)，并明确正则性与精确执行。三个层次分别是原生**顶点**作用、标量控制的**首次匹配选择**，以及连续切向量的环境**度量输运**。规则 (7) 消费一个已经选定的符号词。字面冻结机器如何从零点相位中提取这些符号仍未建立；这里没有提供这种机器，也未将 Levi–Civita 边映射认作某个固定原生门。

渐近输入定位于冻结的 [Landau 截断定理，第 86–98 行][landau]、[经典 RH 声明，第 18 行][rh]，以及[按重数计数的 Riemann–von Mangoldt 来源，第 41–56 行][rvm]。这些来源陈述已在指定版本读过。其认证状态是继承的；下面的检查则是本地精确算术。

**紧凑复算。** 使用 Python 3 标准库运行下列代码。它检查全部 64 个矩阵及每个矩阵的全部十六个剩余类、两个精确边乘积差、每个真标记边缘律，以及两个种子处全部十六个词的每个逐坐标首次匹配转移。不使用浮点算术。

```python
from fractions import Fraction as F
from itertools import product, combinations

def mul(a, b):
    w,x,y,z = a; v,i,j,k = b
    return (w*v-x*i-y*j-z*k, w*i+x*v+y*k-z*j,
            w*j-x*k+y*v+z*i, w*k+x*j-y*i+z*v)
def bar(a): return (a[0], -a[1], -a[2], -a[3])
def native(a, b, q):
    return tuple(F(t, 4) for t in mul(mul(a, q), bar(b)))
def integral(q): return all(F(t).denominator == 1 for t in q)
def gp(q, s):
    a,b,c,d = q
    return (a,d,b,c) if s == 1 else (a,c,d,b)

hs = [(1,)+s for s in product((-1,1), repeat=3)]
types = [0, 0]
for a,b in product(hs, repeat=2):
    cols = [native(a,b,tuple(int(i == j) for i in range(4)))
            for j in range(4)]
    whole = all(integral(col) for col in cols)
    types[int(not whole)] += 1
    assert whole or all(abs(t) == F(1,2) for col in cols for t in col)
    for q in product((0,1), repeat=4):
        y = native(a,b,q)
        assert integral(y) == (whole or sum(q) % 2 == 0)
        assert native(a,b,native(a,b,y)) == q
assert types == [32,32]
hp, hm = (1,1,1,1), (1,-1,-1,-1)
for q in product((-1,0,1), repeat=4):
    assert native(hp,hp,q) == gp(q,1)
    assert native(hm,hm,q) == gp(q,-1)

def mm(A, B):
    return [[sum(a*b for a,b in zip(row,col)) for col in zip(*B)]
            for row in A]
def edge(p, n):
    s = sum(t*t for t in n)
    c = F(sum(a*b for a,b in zip(p,n)), s)
    B = [[F(p[i]*n[j]-n[i]*p[j], s) for j in range(4)]
         for i in range(4)]
    B2 = mm(B,B)
    return [[F(i == j)+B[i][j]+B2[i][j]/(1+c) for j in range(4)]
            for i in range(4)]
gaps = []
for u,v in [(1,7), (0,1)]:
    n = [(u,v,0,0), (u,0,v,0), (u,0,0,v)]
    A = mm(edge(n[0],n[2]), mm(edge(n[2],n[1]), edge(n[1],n[0])))
    AT = list(zip(*A))
    D = [[a-b for a,b in zip(r,s)] for r,s in zip(A,AT)]
    D2 = mm(D,D); D4 = mm(D2,D2)
    gap = sum(D4[i][i] for i in range(4))/24
    z = F(u*u, v*v+2*u*u)
    assert gap == F(4,3)*(1-(3*z-4*z**3)**2)**2
    gaps.append(gap)
assert gaps == [F(1229969906610958240000,928888033126864246803), F(4,3)]

codes = [12,15,5,10,6,3,0,9]
assert sorted(codes) == [w for w in range(16) if bin(w).count('1') % 2 == 0]
for k in range(4):
    for sub in combinations(range(4), k):
        for cell in product((0,1), repeat=k):
            counts = [sum(tuple((w >> j) & 1 for j in sub) == cell
                          for w in words) for words in (codes,[w^8 for w in codes])]
            assert counts == [8//(2**k)]*2

ps = [2,3,5,7,11]; ss = [1,-1,1,-1,1]
for signs in product((1,-1), repeat=4):
    es = [0]*5; j = 0
    for s in signs:
        while ss[j] != s: j += 1
        es[j] += 3
    m = 1
    for p,e in zip(ps,es): m *= p**e
    want = [s for s in signs for _ in range(3)]
    for seed in [(1,7,0,0), (0,1,0,0)]:
        q = tuple(m*x for x in seed); ray = seed
        fired = []; trace = []
        for step in range(13):
            enabled = [(j,native(h,h,q)) for j,(p,s) in enumerate(zip(ps,ss))
                       for h in [hp if s == 1 else hm]
                       if integral(tuple(t/p for t in native(h,h,q)))]
            if not enabled: break
            j,g = enabled[0]
            q = tuple(int(t/ps[j]) for t in g)
            fired.append(ss[j]); trace.append(j+1)
            assert step < 12
            ray = gp(ray,want[step])
            scale = next(F(qi,ri) for qi,ri in zip(q,ray) if ri)
            assert scale > 0 and scale.denominator == 1
            assert q == tuple(scale*x for x in ray)
        assert fired == want and q == seed and step == 12
    print(''.join('+' if s == 1 else '-' for s in signs), tuple(es),
          ''.join(map(str,trace)), 'HALT')
print('PASS: 64 native gates; 15 proper subsets; 32 exact 12-step replays.')
print('finite gaps:', *gaps, '; limiting gaps:', *(g/3 for g in gaps))
```
:::

[gates]: https://github.com/the-omega-institute/trureturing-books/blob/348c89cf0efc9c59940525ed307302b27ef2a31b/books/omega-unification/en/ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#L208-L227
[orbits]: https://github.com/the-omega-institute/trureturing-books/blob/348c89cf0efc9c59940525ed307302b27ef2a31b/books/omega-unification/en/appendix-a-native-integer-guard-orbits.md#L18-L49
[triangles]: https://github.com/the-omega-institute/trureturing-books/blob/348c89cf0efc9c59940525ed307302b27ef2a31b/books/omega-unification/en/appendix-a-cayley-label-information.md#L203-L211
[body]: https://github.com/the-omega-institute/trureturing-books/blob/348c89cf0efc9c59940525ed307302b27ef2a31b/books/omega-unification/en/appendix-a-arc-body-transport.md#L19-L46
[execution]: https://github.com/the-omega-institute/trureturing-books/blob/348c89cf0efc9c59940525ed307302b27ef2a31b/books/omega-unification/en/appendix-a-arc-body-transport.md#L471-L493
[semantics]: https://github.com/the-omega-institute/trureturing-books/blob/31ca62e13aefed1802c1fb0e38df5f2dd981b10d/books/omega-math/en/ch16-omega-fractran-and-nonabelian-stack.md#L116-L124
[phase]: https://github.com/the-omega-institute/trureturing-books/blob/b789ac1f07af7f177485475b341acda7f2cdb09d/books/omega-unification/en/appendix-g-actual-holonomy-phase-relations.md#L20-L74
[landau]: https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaExplicit/LandauFixed/Cutoff.lean#L86-L98
[rh]: https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Zeros/GRH.lean#L18
[rvm]: https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZeroData/UnconditionalCanonicalZeroData.lean#L41-L56
