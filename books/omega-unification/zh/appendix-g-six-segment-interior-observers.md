# 六段路径的内部观测

[固定三拍排程](appendix-g-finite-clock-calibration.md#mirror-arc-six-segment-uncalibrated-hopf-three-ticks)与[自适应两拍排程](appendix-g-finite-clock-calibration.md#mirror-arc-six-segment-adaptive-hopf-ticks)都使用同一条未知轴。先考察观测误差与边界提示如何影响读数，再允许两份副本以未知概率共用一条轴。

## 从霍普夫投影判读路径

<a id="mirror-arc-six-segment-linear-frame-error"></a>

**在三拍辨路中，哪一步线性运算会怎样改变误差？** `MODEL / ARGUED` 设[未知轴实验](appendix-g-finite-clock-calibration.md#mirror-arc-six-segment-uncalibrated-hopf-three-ticks)的三个报告为 $y_2,y_3,y_4$，三拍都读取公用标架中的完整向量，真路线在三拍上共用同一根未知单位轴，解码时给出边界类。对每条候选路线 $j$，沿其已知的旋转逆向输运并求平均，得到 $v_j=\sum_k R_{j,k}^{\mathsf T} y_k/3$。任意单位轴 $u$ 的均方残差等于 $\sum_k\|y_k\|^2/3+1-2u^{\mathsf T}v_j$，最小值为 $\sum_k\|y_k\|^2/3+1-2\|v_j\|$。若 $v_j\ne0$，最优轴为 $v_j/\|v_j\|$；为零时任意单位轴都最优。模较大的唯一候选即为最近预测解，两模相等时出现平局。统一的三拍均方根误差半径 $\varepsilon<1/\sqrt{27}$ 保证选中真路线，达到该半径时最近预测的中点可使两路并列。若无噪声，真实路线得到原轴，另一条的模至多为 $25/27$，因交叉矩阵的最大奇异值至多 $25/9$。

写 $y_k=R_{j,k}u+e_k$。在真实路线上，未归一的轴估计满足

$$
\|v_j-u\|=\left\|\tfrac13\sum_k R_{j,k}^{\mathsf T}e_k\right\|
\le \sqrt{\tfrac13\sum_k\|e_k\|^2}.
$$

三支误差若都是同一向量 $e$ 经各自旋转得到的 $R_{j,k}e$，即取等，故线性回推的该范数增益恰为一。正向的叠放映射 $u\mapsto(R_{j,k}u)_k$ 在对应的均方根度量下也是等距的。若另假定三支误差独立、中心化且协方差各为 $\sigma^2\mathbf1$，轴估计的协方差为 $\sigma^2\mathbf1/3$。这两条计算分别说明同向偏差和独立噪声怎样传播。若再把 $v_j$ 归一化为方向，原估计落在真轴周围半径 $\varepsilon<1$ 的球内，最大角偏差为 $\arcsin\varepsilon$，由从原点向该球所作的切线给出。实际测量是否满足独立噪声模型，须由制备与标定决定。

直接在实验室标架中求普通平均会怎样？对[六段见证对](appendix-g-finite-clock-calibration.md#mirror-arc-six-segment-orthogonal-splice-equivalence)取同一根轴 $(7,2,-1)/\sqrt{54}$。以 $36\sqrt{54}$ 放大，中间三拍在一次正交路线上为 $(36,72,-252),(-180,-72,-180),(28,184,-188)$，两次正交路线上为 $(-36,-72,-252),(-108,216,-108),(28,40,-260)$。两者的和都是 $(-116,184,-620)$。普通平均把两段历史合在一起，候选各自的逆向输运平均则保留最近预测解码所用的两个分数。

<a id="mirror-arc-six-segment-boundary-hint-colors"></a>

**观察者在选下一拍以前，知道几个关于边界的位就够？** `MODEL / ARGUED` 沿用[第 $2$ 拍之后选择第 $3$ 或 $4$ 拍](appendix-g-finite-clock-calibration.md#mirror-arc-six-segment-adaptive-hopf-ticks)的实验。送给采集者的提示是边界类的确定函数，同一类的一次与两次正交路线必得相同提示；解码者稍后仍可取到完整边界。提示能帮助采集者避开该组候选共同的不利观察方向。固定最坏情形和每拍欧氏误差上界，三位已可达到事先知道完整边界类的抗噪水平。

`CERT / NUM` 将每一类记成两拍例外轴向量的有序对 $(v_i,w_i)$，各向量整体变号等价。$152$ 类中出现 $50$ 个不同的有序对；向量对相同的类可共用采样规则。写 $m(v,w)$ 为[自适应两拍测量所得的最小最大弦距平方](appendix-g-finite-clock-calibration.md#mirror-arc-six-segment-adaptive-hopf-ticks)。如果要求弦距平方至少 $T$，则同一提示组里的每个类须有 $m(v_i,w_i)\ge T$，且任意两个类都须满足 $m(v_i,w_j),m(v_j,w_i)\ge T$。这一条件也是充分的，因为最坏首读方向可与两组各自的有限极小交换顺序。把违反跨类条件的点对连边，在每个类都满足 $m(v_i,w_i)\ge T$ 时，能用 $k$ 种提示达到 $T$ 当且仅当此图能用 $k$ 色着色。

按所有有理断点建图，对最饱和顶点逐一尝试剩余可用颜色，检查到完整着色或穷尽全部分支。用 $1,2,4,7,8$ 个提示符号得到的最大 $T$ 分别是 $2/981,\ 37858/3435777,\ 44/243,\ 178/657,\ 86/291$。最后一个也等于 $\min_i m(v_i,w_i)$，即完整边界在先时的上限。每拍闭误差半径须严格小于 $\sin(\tfrac12\arcsin(\sqrt{T}/2))$。对应零、一、二、三位的阈值约为 $0.01128881,0.02625162,0.10699499,0.13720487$。七个符号仍未达到最后一档，因此最少需要八个可区分的提示值。这里计算的是可预先提供的边界信息量；每个提示对类内的真实转数都取相同值。[有理数复算与着色程序](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7390754748)

<a id="mirror-arc-six-segment-hopf-gram-mixtures"></a>

**没有公共外部标架，若连纤维轴也随制备改变，哪些读数仍可辨路？** `MODEL / ARGUED` 沿用[六段路线与布洛赫观测](appendix-g-finite-clock-calibration.md#mirror-arc-six-segment-uncalibrated-hopf-three-ticks)。一次制备内的纤维单位轴 $u$ 固定，不同制备可以有不同的轴。在每次制备内先取各时刻向量的成对点积，再对制备取平均。实验若能取得这类点积，整套坐标的整体旋转不影响它们。令 $U=\mathbb E[uu^{\mathsf T}]$，则 $U$ 半正定且迹为一；反过来每个这样的矩阵都可按其谱分解用单位轴的概率混合实现。时刻 $i,j$ 的报告为 $\operatorname{tr}(R_i^{\mathsf T}R_j U)$，其中 $R_i$ 是由该顶点给出的三维共轭旋转。比较两路线时，允许候选分别使用可能不同的 $U,V$。

`CERT / NUM` 五个时刻给十个不同的非对角点积。把两条路线的十个报告设为相等，再加 $\operatorname{tr}U=\operatorname{tr}V=1$，对两个对称矩阵的共十二个未知数作有理行消元。在第 $0,1,2,3,4$ 拍，全部 $152$ 个同边界候选对都只有一个形式解，而每对至少有一个矩阵不满足半正定。因而这些时刻能区分任意允许的轴混合。改取第 $0,2,3,4,6$ 拍，$148$ 对仍因半正定条件被排除，另外 $4$ 对却有两边均半正定的解。再检验这些解的二阶子式，四对都不能同时取秩一。所以这四个重合需要真正的轴混合，若每条候选跨越全部制备都用自己的同一条无向轴，则两个矩阵都须为秩一，四种重合均被排除。公开程序从双侧门重建路线，给每个重合证据代回原方程并核验两个矩阵的主子式。[可执行的有理碰撞证书](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7390381106)

再取连续的前六拍 $0,\ldots,5$。即使只保留对称与迹一，两个候选的十五维报告仿射空间也全部不相交。计算保守的噪声界时，可将第三个对角元用迹条件消去，以零自由坐标的报告差记为 $d$，以十个自由坐标对报告差的系数列组成 $L$。令 $w$ 为 $d$ 到 $L$ 列空间的正交残差，则仿射空间间距为 $\|w\|$。在全部候选对上用有理消元求 $\min\|w\|^2/(4\cdot15)$，其平方根位于 $(0.04135885,0.04135886)$。十五个归一化点积报告的闭均方根误差小于 $0.04135885$ 就足以辨开。这是放宽半正定约束所得的保证值。

<a id="mirror-arc-six-segment-minimum-gram-ticks"></a>

**同一个观察者要预先选定哪些时刻，才能在所有同边界路线中辨路？** `CERT / NUM` 采用[混合轴格拉姆实验](#mirror-arc-six-segment-hopf-gram-mixtures)。观察者从第 $0,\ldots,6$ 拍中一次选定采样时刻，每次制备内测这些时刻的两两点积，再报告制备总体的精确均值。解码时知道边界类，两条候选路线各允许自己的迹一半正定轴矩阵。对全部 $152$ 个一次与两次正交的歧义类，通用方案最少需要五个时刻。

四个时刻的 $\binom{7}{4}=35$ 种选择各有一个反例。取两轴矩阵的独立坐标为 $(U_{11},U_{22},U_{33},U_{12},U_{13},U_{23})$ 及 $V$ 的同序坐标，记为 $x$。六个相等点积与两个迹条件经有理消元化为行独立系统 $Hx=b$。从有理向量 $z$ 得到候选

$$
x=z+H^{\mathsf T}(HH^{\mathsf T})^{-1}(b-Hz).
$$

令 $z$ 的两块均为 $I/3$，遍历路线对即可给 $31$ 种方案找到证据。其余四种只需再试三组轴方向对 $((-1,3,-2),(3,2,3))$、$((-2,-3,-2),(0,-1,2))$、$((1,1,1),(-1,-2,-2))$，每个方向 $v$ 对应 $vv^{\mathsf T}/(v^{\mathsf T}v)$。对每种方案的证据逐项代回原方程，并检查两个三阶矩阵各自的七个非空主子式均非负。更少时刻的预定读数都可由某个四拍读数删除分量得到，同一个反例随之保留。

五个时刻的 $21$ 种选择中，有 $13$ 种能区分全部歧义类，含最早的连续五拍。具体可用的序列为 $01234,01235,01246,01345,01346,02345,02356,02456,12345,12346,12356,13456,23456$，每位数字代表一拍。对这些方案，十个点积方程加两个迹条件对每个候选对均只给出一个有理解，且至少一侧有负主子式。其余八种各存在两边半正定的同报告证据。上述最小性针对事前统一选时且仅保留平均点积的观察者，若允许依边界类改变选时或保留逐次制备的数据，则观测任务随之改变。

[可执行复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/route-readout-certificates/gram_witnesses.py) · [输入表、SHA-256 与复算命令](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/route-readout-certificates/README.md) · [35 个精确见证](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/route-readout-certificates/four-tick-witnesses.json)

<a id="mirror-arc-six-segment-swap-pair-clock"></a>

**没有公共方位标尺，怎样实际读取[混合轴实验](#mirror-arc-six-segment-hopf-gram-mixtures)中的点积？** `MODEL / ARGUED` 假设源可以用同一个随机单位轴 $u$ 同时制备两个量子比特，给定 $u$ 时双体态为乘积态。两个副本沿同一条候选路线分别走到第 $i,j$ 拍，使其布洛赫向量成为 $a=R_i u$ 和 $b=R_j u$，然后一起送至交换测量。令 $F$ 为交换两比特的算子，$\rho_a=(I+a\cdot\sigma)/2$。恒等式 $\operatorname{tr}(F(\rho_a\otimes\rho_b))=\operatorname{tr}(\rho_a\rho_b)=(1+a\cdot b)/2$ 给出反对称结果的概率。对制备取平均后，

$$
p_{ij}=\Pr(F=-1)=\frac{1-G_{ij}}4,\qquad G_{ij}=\mathbb E[(R_i u)\cdot(R_j u)].
$$

交换算子与施于两副本的相同旋转对易，因此共用的未知实验方位不影响读数。使两个副本共用轴是此处的制备条件。若分别独立抽取均值为零的轴，双体平均态即为 $I/2\otimes I/2$，任意两拍均给 $p_{ij}=1/4$，一次和两次正交的路线都给同一计数律。[Ekert 等，交换测量与双态重叠](https://arxiv.org/abs/quant-ph/0203016)

`MODEL / ARGUED` 在连续六拍 $0,\ldots,5$ 取全部十五对时刻。对每对各做 $n$ 次独立的双副本实验，各次共用轴独立抽自同一路线的固定分布。以反对称相对频率 $\widehat p_{ij}$ 给出 $\widehat G_{ij}=1-4\widehat p_{ij}$。赫夫丁界与并集界给出

$$
\Pr\!\left(\max_{i<j}|\widehat G_{ij}-G_{ij}|\ge\varepsilon\right)\le30\exp(-n\varepsilon^2/8).
$$

取 $\varepsilon=0.0413$、$n=37552$，右侧小于 $0.01$。此精度小于前述六拍可保证辨路的均方根半径 $0.04135885$。已知边界类时，将报告配给均方根距离最近的候选模型，每条路线都有超过 $99\%$ 的成功保证。这个充分预算共用 $563280$ 次双副本实验，适用于理想门、共同潜在轴与所述抽样条件。

<a id="mirror-arc-six-segment-hidden-axis-sharing"></a>

**源有时会丢掉两副本之间的共轴关系，能从读数中查出丢失了多少吗？** `MODEL / ARGUED` 限定于同时含一条一次正交路线与一条两次正交路线的 $152$ 个边界类。解码时给出所属类，恢复的路线是该类两条候选中的一条。在[双副本实验](#mirror-arc-six-segment-swap-pair-clock)中，设各时刻对共用同一个未知参数 $0\le\eta\le1$。以概率 $\eta$，两副本由共同轴制备，其二阶矩为 $U$；其余制备分别抽取均值为零且相互独立的轴。因此平均点积由 $W=\eta U$ 决定，且 $\operatorname{tr}W=\eta$。这里观测的是两体相关性。两个边际可以从始至终都为完全混合态。

`CERT / NUM` 七拍中任取六拍，记路线 $a$ 的十五个归一化非对角格拉姆读数为 $D_a w$，其中 $w$ 为 $W$ 的六个独立矩阵元。对每个取时方案与每对同边界候选 $(a,b)$，将 $[D_a,-D_b]$ 乘以 $1296$ 后作整数或有理行消元，$7\times152$ 个矩阵均有列秩十二。因而两条路线读数的线性空间只在原点相交。若 $\eta>0$，精确报告既能选定路线，也能从该路线唯一解出的 $W$ 的迹读回共轴率。$\eta=0$ 时，各路线给出同一个零报告。

对于上述已知类内的两条候选，若读前六拍，可量化信号变弱时的误差容限。对真路线先令 $\operatorname{tr}W=1$，放宽半正定；另一候选矩阵允许任意对称矩阵。用迹条件消去一个对角元后，十五维报告差写作 $d+Lx$，其中 $x$ 有十一个自由元。求 $d$ 到 $L$ 列空间的正交残差，将其长度除以 $2\sqrt{15}$。遍历 $304$ 个有序候选对，最小值在 $(0.02340571,0.02340572)$。另一候选的读数空间对缩放封闭，故真共轴率为 $\eta$ 时，闭均方根误差小于 $0.02340571\,\eta$ 足以用最近子空间辨路。即使解码时尚不知道 $\eta$，仍可使用同一个解码器；若要预先保证固定的绝对误差容限，就需要 $\eta$ 的正下界。

[可执行复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/route-readout-certificates/shared_axis_rank.py) · [输入表、SHA-256 与复算命令](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/route-readout-certificates/README.md)

<a id="mirror-arc-six-segment-five-tick-visibility"></a>

**五拍足以辨路时，还需要预先标定双副本的共轴率吗？** `CERT / NUM` 在[共轴率未知](#mirror-arc-six-segment-hidden-axis-sharing)且严格为正的模型中，七拍选五拍仍有 $11$ 种方案能区分全部 $152$ 对路线，包括连续的前五拍。共轴率固定为一时原有的[十三种方案](#mirror-arc-six-segment-minimum-gram-ticks)中，恰有 $01346$ 与 $02356$ 失去这项能力，每种恰有两对路线可以用不同共轴率给出同样的报告。此前每种四拍方案都有取相同共轴率的碰撞，在此仍然有效。

检验一对路线时，把两边的矩阵统一除以真路线的共轴率，得到 $\operatorname{tr}U=1$、$\operatorname{tr}V>0$，十个等报告方程不变。两矩阵都半正定是可行性的充要条件，任何有限的正迹比都可通过共同缩放还原到两个不超过一的实际共轴率。对声称可区分全部路线的每一种方案，十个方程加第一个迹条件都将矩阵元化为同一实参数 $t$ 的仿射函数。迹一与半正定给出 $0\le U_{ii}\le1$、$|U_{ij}|\le1/2$（$i\ne j$），据此把可能的 $t$ 限在有理闭区间。两矩阵的各个主子式随 $t$ 都是至多三次的多项式。

在区间 $[l,h]$ 上，多项式 $f$ 的三次伯恩斯坦系数为 $f(l),\, f(l)+(h-l)f'(l)/3,\, f(h)-(h-l)f'(h)/3,\, f(h)$。若某个主子式的四个系数全负，则整个闭区间都不可行。对尚未排除的区间作有理二等分，十一种通用方案的每个候选对都可完全排除。另外十种方案各有至少一个有理半正定同报告见证。此处恢复的是路线标签，五拍的这个判别不要求解出唯一的仪器参数。
