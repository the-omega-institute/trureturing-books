# D.8.3 有限零点样本中的门深度与首返拍

## 有限零点前缀改变门深度的判别边界 {#ou-finite-signed-depth-and-noise}

`ARGUED` 由 [@thm-ou-ch03-imported-rh]，等权抽取前 $N$ 枚正零点中的一个，按解析重数计。分别以 $\gamma$ 和 $2\gamma$ 给六个素数取余弦符号，组成先后两道门。若早门为 $(a_0,b_0)$、晚门为 $(a_1,b_1)$，一步报告使用 $[a_0,b_0]$，两步报告使用 $[a_1a_0,b_1b_0]$。比较一步和两步时取等先验。给定合并后的动作标签 $g$，最优规则比较两类计数 $n_1(g),n_2(g)$。给定整道动作标签时，总成功率为 $1-\sum_g\min(n_1(g),n_2(g))/(2N)$。

在 $N=4096$ 时，保留整体符号的 64 道一步算子都仍偏向一步，最小计数优势为四，最优成功率为 $7489/8192$。有向双轴保留射影类，在该商上有两道在均匀门律下偏向一步的标签改判两步，计数分别是 $21$ 对 $27$ 和 $13$ 对 $14$。由两项计数差得到最优成功率 $7169/8192$。这两个标签有相同右旋子，左旋子的相对标量部绝对值为 $1/2$。

这个有限修正改变了仪器要分开的相对动作。理想均匀律下，一步支持的右稳定子是两个克莱因四元群的直积。去掉上述两道改判标签后，能保持剩余一步判别集的非恒等右平移必须交换这两道标签。两者的相对动作已在原稳定子之外，故稳定子缩为恒等元。于是全部 143 个非恒等射影相对动作都跨越判别边界。在符号商欧氏距离下，最大跨界平方距为 $1/(4+\sqrt5)$，由 $(\phi+3,\phi,1,0)$ 的归一化达到，其中 $\phi=(1+\sqrt5)/2$。若扩大到前 16384 枚零点，两种报告的严格判别都恢复理想均匀律的标签，射影跨界最大平方距回到 $1-1/\sqrt2$。在这两个前缀上，保持各自最优成功率的误差上限分别是对应弦长的一半，且必须取严格不等式。 [计数、稳定子证明与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7287435509)

若符号参考以已知概率 $\eta\in[0,1/2]$ 独立翻转报告，记中心翻号为 $z=-I$。原判别余量为 $m_g=n_1(g)-n_2(g)$ 时，翻转后的余量是 $(1-\eta)m_g+\eta m_{zg}$。两种深度随后共用一个作用于翻转后报告的扰动通道，报告误差按 $\mathbb R^4$ 的欧氏范数计。在理想均匀门律下，一步对两步的最优成功率在 $\eta\le1/10$ 时为 $59/64-15\eta/32$，其后恒为 $7/8$。在 $\eta=1/10$，一步标签的相反符号恰好平局，严格跨界动作的集合缩小。追加噪声的锐半径在这个点由 $1/(2\sqrt{4+\sqrt5})$ 变为 $\sqrt{1-1/\sqrt2}/2$，保留对应最优率须严格小于半径。 [符号参考的概率与误差证明](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7287791598)

前 4096 枚实际零点的余量只有 61 个有理切点，计入两端。对每个切点和每个相邻开区间进行整数四元数复算，得到全部 286 个非中心有符号相对动作始终跨越严格判别边界。中心翻号在 $\eta=9/19$ 时退出边界，它的距离恒为二。因而这个零点前缀在所有翻转概率下都保留同一个最优平方分辨距 $1/(4+\sqrt5)$。 [实际零点的符号翻转复算](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7287859348)

## 零点高度有标定误差时辨认起始标架 {#ou-depth-four-height-calibration}

`MODEL` 每次试验的六个素数时钟共用一个正零点纵标 $g$。给定 $g$ 与估计值 $\hat g$，按相对于六维环面归一化 Haar 测度 $\mu$ 的密度 $1+\epsilon\cos(n\cdot v+\hat g\log X)$ 抽取相位偏移向量 $v$。其中素数依次为 $(2,3,5,7,11,13)$，$n=(a,b,0,-c,-e,0)$，$X=2^a3^b/(7^c11^e)$，$a,b,c,e\in\{1,\ldots,8\}$，振幅 $0<\epsilon\le1$ 已知。第 $j=0,1,2,3$ 步从总相位 $t_p=v_p+g\log p$ 读取 $\cos(2^jt_p)$ 的符号，遇零取正。前三个与后三个符号分别按 $(u_1,u_2,u_3)\mapsto(1+u_1\mathbf i+u_2\mathbf j+u_3\mathbf k)/2$ 给出单位四元数 $A_j$ 与 $B_j$。从 $L_0=R_0=1$ 出发，取 $L_{j+1}=A_jL_j$ 与 $R_{j+1}=B_jR_j$。把同一次抽样所得的门词 $q\mapsto L_4q\overline{R_4}$ 作用两次。对起始 Hurwitz 射线 $F$，以 $Y_F(t)$ 表示该射线与两次所得的像两两正交这一事件的指示量。解码器只接收精确的无条件事件概率。估计误差可服从支撑在 $[-H,H]$ 上的任意分布。

`ARGUED` 定义 $C_F=\int_{\mathbb T^6}Y_F(t)\cos(n\cdot t)\,d\mu(t)$ 与 $\lambda=|\log X|>0$。以总相位表示的密度为 $1+\epsilon\cos(n\cdot t-(g-\hat g)\log X)$。门所用的符号关于每个坐标均为偶函数，事件的正弦系数因此为零。概率等于 $75/512+\epsilon C_F m$，其中 $m=\mathbb E\cos(\lambda(g-\hat g))$。取常值误差便可实现区间 $[\cos(\min(\lambda H,\pi)),1]$ 内的每个衰减因子。存在同一个解码器，对所有标架和所有容许误差律都有效，当且仅当所得十二个概率区间两两不交。两个候选标架可以采用不同的容许误差律。相等的系数在 $H=0$ 已重合。两个同号非零系数若有绝对值 $u<v$，则首次相交于 $H=\arccos(u/v)/\lambda$。绝对值较小者取零误差，较大者取临界误差。两系数异号，或其中恰有一个为零时，首次相交于 $H=\pi/(2\lambda)$。

`CERT` 完美标定且各阶数在 $\{1,\ldots,8\}$ 内时，十二条射线两两之间的最小概率间距最大约为 $9.77508590512\times10^{-7}\epsilon$。$(a,b,c,e)=(3,6,5,7)$ 达到该值，交换两侧或在两侧同时互换前两轴可得到其余三个最优设定。误差律未知时，最能容忍高度误差的唯一设定为 $(5,3,1,2)$，此时 $X=864/847$。首次相交半径为 $H_*=16.770154471713936\ldots$。当 $0\le H<H_*$ 时，十二个标架全能辨认。在等号处，$(0,0,0,1)$ 与 $(1,1,-1,1)$ 所代表的两条射线分别取临界误差和零误差，即得相同概率。次优设定 $(1,5,2,1)$ 首次相交于 $5.699542729100342\ldots$。取 $H=5.69$，除最优和次优外的 4094 个设定中，有 4053 个允许衰减为零。在该误差界下，尚未归类的设定中有 23 个存在两个同号非零系数，其概率区间严格重叠。最后 18 个在 $H=0$ 时已有系数精确相等。有界误差复算用 192 位 Arb 算术比较带符号区间，并用 $z=e^{i\pi/16}$ 的整数多项式模 $z^{16}+1$ 证实最后一类系数相等。[完美标定，Loning 的 `depth-four-frame-gap.py` 中的 `main()`](https://github.com/the-omega-institute/trureturing-experiments/blob/060cb3a882fd75d67c807f1db478b6f0dc1b29bb/experiments/ch39-omega-research/replay/native-axis-order/depth-four-frame-gap.py#L94) · [有界误差，Loning 的 `depth-four-height-tolerance.py` 中的 `main()`](https://github.com/the-omega-institute/trureturing-experiments/blob/5739ca26f8f70c9ebb0f77c5fa8bdf6446b4f609/experiments/ch39-omega-research/replay/native-axis-order/depth-four-height-tolerance.py#L94)

`ARGUED` 固定参考值 $\hat g=0$，按解析重数对截至 $T$ 的所有正零点纵标取平均。令 $x=\max(X,X^{-1})$，[钉版临界线声明](lean:D5/S3/Zeros/GRH.riemannHypothesis) 给出 $x^\rho/\sqrt x=e^{i\gamma\log x}$。由于分子、分母的素因子互不相同且各阶数为正，$x>1$ 且为非整数，故 $\Lambda(x)=0$。经典定频 Landau 公式给出 $\sum_{0<\gamma\le T}x^\rho=O_x(\log T)$。由 $N(T)\sim T\log T/(2\pi)$，除以 $\sqrt x N(T)$ 后取实部，得概率偏离 $75/512$ 的量为 $O_{x,F}(\epsilon/T)$。在补偿模型中，素数 $5$ 和 $13$ 的时钟仍参与门词，其在偏移密度中的阶数为零。改变这两个时钟的高度并平移各自独立均匀的偏移，可保持整个总相位分布。检验这两个时钟的同步性需要对它们的高度敏感的观测。 [K. Ford 与 A. Zaharescu，*On the distribution of imaginary parts of zeros of the Riemann zeta function*（2004 年预印本），式 (1.1) 和 (1.6)](https://arxiv.org/abs/math/0405459v2) · [高度平移论证](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7354520331)

## 一跳正交与两跳正交何时一致？ {#ou-orbit-overlap-criterion}

`MODEL` 固定单位四元数 $L,R$，从单位起始射线反复施加同一门 $F(x)=Lx\bar R$。设 $a=\operatorname{Re}L$、$b=\operatorname{Re}R$、$h_1=\langle x,Fx\rangle$、$h_2=\langle x,F^2x\rangle$。

`ARGUED` 把观测整体向前平移一步，相邻内积保持不变，所以 $\langle Fx,F^2x\rangle=h_1$。起点与两跳端点的内积则为

$$
h_2=4ab\,h_1+1-2(a^2+b^2).
$$

`ARGUED` 用起始射线对左转子的虚部作共轭，得到 $h_1=ab+u\cdot v$，其中 $|u|=\sqrt{1-a^2}$、$|v|=\sqrt{1-b^2}$。改变起始射线便能取得点积的整个容许区间。冻结声明 `kappa_mul_mul` 保证两侧乘单位四元数时读数 $\kappa(p,q)=(1+\langle p,q\rangle)/2$ 不变，因而内积不变。冻结声明 `exists_unitary_mul_eq_mul` 保证实部相同的实单位四元数可由单位四元数共轭。[读数不变性](lean:D5/S3/Quantum/AURICOmega/QuaternionTwoPointHomogeneity.kappa_mul_mul) · [读数定义](lean:D5/S3/Quantum/AURICOmega/QuaternionComparisonModel.quaternionModel) · [单位共轭](lean:D5/S3/Quantum/AURICOmega/QuaternionTwoPointHomogeneity.exists_unitary_mul_eq_mul)

`ARGUED` 存在首跳正交的射线当且仅当 $a^2+b^2\le1$。在首跳正交的射线上，两跳端点也正交当且仅当 $a^2+b^2=1/2$。对满足此式的门，内积绝对值的增益为 $4|ab|\le1$，且恰在 $|a|=|b|=1/2$ 时等于一。取 $x=1$ 为例，左转子 $i$ 与单位右转子的首跳内积为零，两跳端点内积却为 $-1$。若改用分别与 $(1,1,1,1)$、$(1,-1,1,-1)$ 成比例的单位转子，两个内积都为零。

`CERT` 所引实验报告用 Lean 4.35.0 在新内核中重放四个整数四元数根及其传递闭包，共 236 个声明，公理数为零。四个根分别为 `adjacent` 与 `endpoint`（无除法恒等式）、`endpoint_zero_iff`（整数四元数 $x$ 非零且首跳内积为零）以及 `same_first_distinct_endpoints`（两个整数见证）。重放使用钉版 [`3c2b40898227cb21e1bb59aaa3060dec83c488d8`](https://github.com/the-omega-institute/trureturing/tree/3c2b40898227cb21e1bb59aaa3060dec83c488d8) 的 trureturing 严格库与宿主库。严格证明导入 `OmegaInit.Data.Int.Basic` 和 `OmegaMath.Algebra.Quaternion` 及其依赖，宿主运行器调用 `OmegaChecks.InitPort.StrictReplay`。[整数四元数证明](https://github.com/the-omega-institute/trureturing-experiments/blob/ffe126b23c9c5107c7854a38273c9a34c822dae3/experiments/ch39-omega-research/replay/native-axis-order/OmegaOrbitOverlaps.lean) · [新内核重放程序](https://github.com/the-omega-institute/trureturing-experiments/blob/ffe126b23c9c5107c7854a38273c9a34c822dae3/experiments/ch39-omega-research/replay/native-axis-order/ReplayOrbitOverlaps.lean) · [重放结果与复现说明](https://github.com/the-omega-institute/trureturing-experiments/blob/ffe126b23c9c5107c7854a38273c9a34c822dae3/experiments/ch39-omega-research/replay/native-axis-order/arbitrary-starting-ray-counts.md#when-does-a-second-orthogonality-test-add-information) · [重放结果报告](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362754846)

`ARGUED` 已知具体的门后，能选出多接近正交的三元组？设 $m=ab$、$q=\sqrt{(1-a^2)(1-b^2)}$、$d=4ab$、$c=1-2(a^2+b^2)$。三对内积的绝对值取最大，再对起始射线取最小，所得为

$$
\delta=\max\left\{0,|m|-q,|dm+c|-|d|q,\frac{|c|}{1+|d|}\right\}.
$$

首跳内积的范围是 $[m-q,m+q]$。给定容差 $e$，首跳内积 $s$ 须在该区间内，同时满足 $|s|\le e$ 和 $|ds+c|\le e$。当 $d$ 非零时，这三个闭区间两两相交当且仅当它们有公共点；若 $d=0$，两跳端点内积为常数。

`ARGUED` 对深度 $k$ 的 $64^k$ 个原生有序门址均匀抽样，等价于取六个服从乘积 Haar 测度的独立相位坐标的倍频余弦符号。记 $p_k=(1+2(-1/2)^k)/3$。单侧累积转子属于八个坐标单位或者 16 个半整数 Hurwitz 单位。从坐标单位出发，任何一个原生步都会到达半整数单位；从半整数单位出发，八个原生步中有四个给出坐标单位。于是坐标单位的概率满足 $p_{k+1}=(1-p_k)/2$，初值为 $p_0=1$。当两侧的半整数转子个数依次为二、一、零时，最优容差分别为 $0,1/2,1$。两侧独立，三类的概率便为 $(1-p_k)^2,2p_k(1-p_k),p_k^2$。深度为二时，4,096 个门址分别有 1,024、2,048、1,024 个属于这三类。容差为零的 1,024 个门址允许按每个门分别选取实起始射线。固定起始射线 $[1]$ 时，有 384 个门址给出两两正交。同一单侧概率也出现在[无向第一坐标轴回返计数](appendix-g-waist-spin-calibration.md#thm-ou-native-two-frame-order)中。深度趋于无穷时，三类的比例趋于 $4/9,4/9,1/9$。对每个固定深度，按解析重数均匀抽样 $0<\gamma\le T$ 的正 ζ 零点。临界线输入 [@thm-ou-ch03-imported-rh] 与[六素数门字定律](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words)给出高度极限 $T\to\infty$ 中相同的频率。[精确转移与容差证明](https://github.com/the-omega-institute/trureturing-experiments/blob/ffe126b23c9c5107c7854a38273c9a34c822dae3/experiments/ch39-omega-research/replay/native-axis-order/arbitrary-starting-ray-counts.md#closest-achievable-orthogonal-triple-at-any-word-depth) · [原生转移证书](https://github.com/the-omega-institute/trureturing-experiments/blob/ffe126b23c9c5107c7854a38273c9a34c822dae3/experiments/ch39-omega-research/replay/native-axis-order/nearest-orthogonal-triple.py) · [六素数结果](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362754846)

## 从标量读数辨认首返拍 {#ou-finite-scalar-first-return}

[有理单位探针的奇偶判据与 Pell 边界](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-3)说明怎样从一拍读数判断是否回整。若只读到前 $m$ 拍，能否提前辨认整个 $d$ 拍窗口的首返标签？从 $q_0=1$ 出发，允许半整中间态。第 $b$ 拍按 $p=2,3,5,7,11,13$ 的顺序读取 $\cos(2^{b-1}\gamma\log p)$ 的符号，零归正号，前三位和后三位分别选定左右三爻门。每条轨迹固定一个高度 $\gamma$。标签为窗口内首次到达整态的正拍号，若没有则记为 $>d$。

两种探针每拍各读一个标量。设 $R_qx=qx\bar q$。同轴用 $v=(2,3,6)/7$，读 $v\cdot R_qv$。对任意 $v$，将旋转换成逆旋转只会转置矩阵，点积不变。这个探针恰好分开四个整态和四对互逆半整态，共八类。异轴用 $s=(1,4,8)/9$ 发射、$w=(4,7,4)/9$ 接收，读 $w\cdot R_qs$。转置会交换发射与接收方向，因此不再强制互逆态同值。直接代入十二个端态，此异轴读数各不相同，可以确定射影态 $[q]=\{q,-q\}$。每拍报告与精确读数的绝对误差至多为 $1/242$，等号允许。即使改读绝对值，两种探针的最小间距仍分别为 $1/49$ 与 $1/81$，都大于两倍误差半径 $2/242$。因此两条记录可以共用一份带噪报告，当且仅当逐拍同类。[读数与分离间距](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7297401093)

`CERT` 对 Odlyzko 的两张一万行表分别取 $d=12$。将每张原表表头的整数基数加上该行的印刷偏移，得到印刷高度。用表头给出的可能精度 $\pm10^{-6}$ 作为每行印刷高度周围的闭敏感性区间。每份允许目录在各行自己的闭区间内独立选定一个高度，该行全程使用这个固定值。解码器只收到所抽中行前 $m$ 拍的标量报告，行号隐藏。表中给出在相应目录信息下，对每个可能抽中的行及其每份允许报告都能辨认首返标签的最少观测拍数。

| 解码器掌握的目录信息 | zeros4 同轴 | zeros4 异轴 | zeros5 同轴 | zeros5 异轴 |
| --- | ---: | ---: | ---: | ---: |
| 高度取印刷值 | 9 | 7 | 8 | 7 |
| 知道该次实际目录，拍数须适用于每份允许目录 | 9 | 7 | 8 | 7 |
| 只知道印刷值与高度带 | 12 | 12 | 12 | 12 |

用有理区间定位前十二拍余弦的全部变号点，把每段允许高度的门字乘到第十二拍并记下标签，再查同一读数前缀下是否有不同标签。知道实际目录时，两个不同标签的候选必须来自该目录中不同的数据行。逐行独立选定高度使不同行的盒内候选能在同一份允许目录中同时实现。只知道高度带时，取 zeros4 第 2956 个数据行和 zeros5 第 1587 个数据行（从 1 起算）。对每一行，将印刷高度减去或加上 $10^{-6}$，前十一拍的带符号四元数逐拍相同，标签却分别为 $>12$ 和 $12$。每对高度都是同一行在两份可能目录中的两种解释。读完十二拍就能逐拍分开整态和半整态，得到标签。[zeros4 原表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros4)、[zeros5 原表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros5)、[精确枚举与最短性见证](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7297401093)

`ARGUED` 由经典临界线定理 [@thm-ou-ch03-imported-rh]，取 $0<\gamma\le T$ 的正零点纵坐标，按解析重数编号，记总索引数为 $N(T)$。当 $N(T)\ge2$ 时，从所有索引互异的有序对中等权抽取一对。对任意固定 $1\le m\le d$，记 $F$ 为前 $m$ 拍报告相容且 $d$ 拍首返标签不同的极限频率。沿用以上两种探针和误差半径，得到

$$
F_\parallel=\frac1{16}\left(\frac9{64}\right)^{m-1} B_{d-m},\qquad
F_\times=\frac1{32}\left(\frac5{64}\right)^{m-1} B_{d-m},\qquad
B_k=\frac67\left[1-\left(\frac9{16}\right)^k\right].
$$

相容的两条路径若在已观测段回整，首返必在同一拍。故前两个因子只数“报告仍相容，且两路都还未回整”的前缀。均匀门对的首拍有 $128$ 对落在相同半整态，另有 $128$ 对落在不同而互逆的半整态，共有 $64^2$ 对可选。随后同轴在“相同、互逆”两类间的保留转移为 $\left(\begin{smallmatrix}5&4\\4&5\end{smallmatrix}\right)/64$，行和为 $9/64$。异轴只保留相同态，故每拍乘 $5/64$。剩余 $k=d-m$ 拍里，只要路径仍在半整态，下一拍的回整概率就是 $1/4$。$B_k$ 是它们首返标签不同的概率，已扣除同一拍回整和两路均未回整。若 $m=d$，混淆精确为零。

当 $\log T\ge C2^d$ 时，逐词估计给每个长度为 $d$ 的门词质量 $64^{-d}(1+O(2^d/\log T))$，其中 $C$ 和误差常数对门词与深度一致。[逐词频率](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words)将两个词的质量相乘，再对目标词对求和。同一门词的首返标签相同，去掉同一索引的配对只需乘归一化因子 $N(T)/(N(T)-1)$。因此在有限 $T$ 下，当 $1\le m<d$、$\log T\ge C2^d$ 且 $N(T)\ge2$ 时，实际频率等于上式乘 $1+O(2^d/\log T+1/N(T))$，误差对 $m,d$ 一致。在 $2^d=o(\log T)$ 时也允许 $d$ 增长。RH 用于零点位置和逐词估计，配对因子来自书面组合计数。[配对计数与相对误差](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7297434323)

## 选取七个标记即可判定回返等价 {#ou-seven-mark-return-choice-proof}

读数协议见 [选取七个标记即可判定回返等价](appendix-a-transfer-spectrum.md#ou-native-seven-selected-marks).

`ARGUED` 从任何预先给定的无限正标记集中，可以选出七个互异标记，使精确两步报告判定所有单位起点的扩展 $F_4$ 轨道。第 3.1 节的黎曼猜想冻结定理给出每个非平凡零点的实部为 $1/2$。`MODEL` 读出取固定标定 $\kappa>0$，以正纵坐标 $\gamma$ 给出标记 $s=\kappa\gamma$。`ARGUED` 可从该无限集中选出七个标记。[临界线冻结定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

概率 $p_q(s)$ 在实指数域 $\mathbb R_{\exp}$ 中可定义。其守卫和端点重数由 $q$ 的多项式符号及等式条件指定，正权重的幂写成 $u^s=\exp(s\log u)$。不同轨道的点对构成 $S^3\times S^3$ 中维数至多六的可定义集 $X$。不同扩展 $F_4$ 轨道的回返概率函数不同，见[自由轨道的识别](appendix-a-transfer-spectrum.md#ou-native-two-step-overlap-quotient)及[非自由轨道的识别](appendix-a-transfer-spectrum.md#ou-native-two-step-nonfree)。因此两步回返概率的指数交叉乘积不恒为零。其零点数有限，所以每个点对仅在有限个正标记上同报。

设 $X_j$ 为选过 $j$ 个标记后仍无法区分的点对集。若 $X_j$ 维数为 $d\ge0$，点对与其额外同报标记的关联集维数至多 $d$，因为每个点对的标记纤维有限。极小结构的纤维维数定理给出，点对纤维维数至少 $d$ 的标记构成维数至多零的可定义集。该集合有限。从预设的无限集中排除它与已选标记，再取一个，即有 $\dim X_{j+1}<d$。在零维时这一步清空所有剩余点对，故至多七次足够。实指数域的极小性用到 Wilkie 定理。

允许任取正标记时，不同轨道点对与七项同报列表的关联集同样维数至多六，因为点对上的纤维有限。把它投影到七维标记空间，再取闭包，维数仍至多六。因此一个开稠密的七项互异正标记集合可用。选取的列表可精确判定。也可直接使用[任意 $13{,}824$ 个互异正标记的保证](appendix-a-transfer-spectrum.md#ou-native-return-arbitrary-marks)。

## 用三个符号确定登记后的原生类 {#ou-three-sign-return-class-proof}

读数协议见 [用三个符号确定登记后的原生类](appendix-a-transfer-spectrum.md#ou-native-return-registered-three-signs).

`ARGUED` 取首个非零坐标为正的短根和长根方向，略去正的归一化常数后，其乘积分别为
$$
P_{\mathrm S}(q)=q_0q_1q_2q_3\prod_{\epsilon_i=\pm1}(q_0+\epsilon_1q_1+\epsilon_2q_2+\epsilon_3q_3),
\qquad
P_{\mathrm L}(q)=\prod_{i<j}(q_i^2-q_j^2).
$$
两者次数均为十二，故在反足 lift 上符号相同。$W$ 的元素在各根长度内置换带符号的因子，因此两乘积各按一个特征标变换。短根反射只改变短根特征标，长根反射只改变长根特征标。可在反射墙附近取一般位置比较前后各线性因子，只有该墙的因子越过零，而仅有对应长度的乘积含此因子。联合核的阶为 $288$，包含由三阶字面地址生成的 $G\subset W$，因为每个三阶地址在两个符号特征标下均平凡。故联合核就是 $G$。

在同一 $W$ 轨道内，两种墙符号区分全部原生轨道。若 $q'=wq$ 且某个墙乘积非零，符号相等使 $w$ 的相应特征标为正。若乘积为零，存在通过 $q$ 的相应类型反射墙。在 $w$ 右侧复合这个固定 $q$ 的反射，只调整该类型的特征标。因此两墙符号相等就给出从 $q$ 到 $q'$ 的原生作用。

回返数据确定 $(A,C)$ 到共同符号。取首个非零坐标的符号，两项均为零时记零。对非零对，$\sigma$ 同时反号，故此符号确定扩展轨道中的 $W$ 轨道。两项均零时，$q$ 与 $\sigma q$ 的四个 $W$ 生成量相同，属于同一 $W$ 轨道。再加两个墙符号即可精确恢复原生射影轨道。泛型起点的回返纤维含八个原生轨道，所以至少需要三个额外二值读数，这三个符号恰达到该数。齐次式可直接施于有理射线代表。

实际登记先检验 $P_{\mathrm S}=0$。一切满足此式的起点均登记为同一合并尖点类。若 $P_{\mathrm S}\ne0$，登记类由回返剖面和三个符号确定。[由急性词可达性得到的登记](appendix-a-actual-body-transport.md#ou-boundary-full-acute-orbits)

## 深度二时，四个相位足以分辨两个原生标架 {#ou-even-depth-four-phase-orthogonality-detail}

`MODEL` 按素数 $2,3,5,7,11,13$ 的顺序取六个圆周相位。深度二时，每轴给出 $\cos\theta,\cos 2\theta$ 的符号 $s_0,s_1$，恰为零时取正。前三轴驱动左侧四元数门字 $L$，后三轴驱动右侧门字 $R$。每步由三轴符号 $u,v,w$ 取得单位门 $(1+ui+vj+wk)/2$，后一步从左相乘。沿用同一次抽样，将 $F(x)=Lx\bar R$ 连用两次。令 $Y_x$ 表示 $x,F(x),F^2(x)$ 两两正交这一事件的指示量。换射线代表元保持零内积，所以这个事件定义在射线上。[三点正交与深度一制备](ch03-s04-s16-individual-gate-word-frequencies.md#ou-native-frame-orthogonal-triples)

`CERT` 在乘积 Haar 测度下，每轴四种符号对各以 $1/4$ 的概率出现。要让**两个原生起始标架**的事件概率不同，偏移密度至少须依赖四个相位坐标。下界可用整数复算。地址位按左第一步、左第二步、右第一步、右第二步排列，每组按 $i,j,k$ 轴顺序占三位，从最低位数起；置一表示负号。枚举 $2^{12}$ 个地址及 $1,i,j,k,(1\pm i\pm j\pm k)/2$ 代表的十二条射线。对每个标架取整数 Walsh 变换 $W_x(h)=\sum_zY_x(z)(-1)^{\operatorname{popcount}(z\mathbin{\&}h)}$。各行都有 $W_x(0)=384$。按掩码涉及的不同相位坐标数 $0,\ldots,6$ 分组，系数随标架改变的掩码数依次为 $0,0,0,0,162,108,18$。对未选的 Haar 坐标积分，含其符号的 Walsh 项全部消去。这个下界对所选坐标上的任意高次谐波也成立。[整数复算](https://github.com/the-omega-institute/trureturing-experiments/blob/1ec35a2af690c88b639d0bc6eb5e7b1478bc803a/experiments/ch39-omega-research/replay/native-axis-order/even-depth-frame-harmonics.py)

`ARGUED / CERT` 达到下界的制备是在载波上加偏移 $v$，相对于归一化 Haar 测度取密度 $1+\epsilon\cos(v_2+v_3-v_7-v_{11})$，其中 $0<\epsilon\le1$，下标为素数。各单坐标边缘均匀。将圆分成八段积分，单轴四个 Walsh 函数 $1,s_0,s_1,s_0s_1$ 对 $e^{i\theta}$ 的积分为 $0,a,0,b$，其中 $a=2/\pi$、$b=2(\sqrt2-1)/\pi$。对所选四轴，把能留下的乘积按其中 $s_0s_1$ 的个数分组，整数系数差 $W_k-W_1$ 的组内总和为 $0,0,256,0,0$。故固定载波 $\theta$ 时，以 $[k]$ 的事件概率减去 $[1]$ 的事件概率，得 $\epsilon D\cos(\theta_2+\theta_3-\theta_7-\theta_{11})$，其中 $D=256a^2b^2/4096=(\sqrt2-1)^2/\pi^4>0$。

`MODEL / ARGUED` 令 $\theta_p=\gamma\log p$，一次试验内共用同一正零点纵标。取 $\omega=\log(77/6)$，在 $0<\gamma<T$ 上按解析重数和权重 $w_\gamma=(\gamma/T)^2(1-\gamma/T)^2$ 抽样，记 $\langle f\rangle=\sum w_\gamma f(\gamma)/Z_T$、$Z_T=\sum w_\gamma>0$。原始概率差为 $\epsilon D\langle\cos(\omega\gamma)\rangle$。另取随机符号，给定 $\gamma$ 时与门偏移独立，条件均值为 $\cos((\omega+\log2)\gamma)$。报告该符号与 $2Y_x-1$ 是否相同，所得一致概率差为 $\epsilon D\langle\cos(\gamma\log2)+\cos(\gamma\log(5929/18))\rangle/2$。应用所引的临界线定理，定频 Landau 公式与分部求和给出 $T\to\infty$ 时带标记的概率差 $-\epsilon D T\log2/(120\pi\sqrt2\,Z_T)+O(\epsilon D\log^2(3T)/Z_T)$。只有频率所对应的 $2$ 贡献素数幂主项，权函数在单位区间的积分为 $1/30$。`NUM` 取 $T=284,\epsilon=1$，目录内 128 个经舍入的纵标给出原始概率差 $0.00008357446$、带标记概率差 $-0.00016886290$。这些概率差对应于上述两种观察律。比较实际路线的用时，还需在路线上测量时钟。[冻结的 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [Landau 和](appendix-c.md#尖截断的陆道和) · [纵标目录](https://github.com/the-omega-institute/trureturing-books/blob/9822d4b3b78ad95acef2a7dd41da2c8dc2dfa9b1/books/omega-unification/films/two-quaternion-clocks/data/zeros.json) · [推导与有限样本读数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7351701327)

## 前 384 个零点纵标的时钟校准 {#ou-zero-clock-affine-calibration}

`MODEL` 有限个零点能否给出**每条实起始射线**形成正交三元组的准确概率？在高度 $u$ 处读取 $\cos(ku\log p)$ 的符号，其中 $k=1,2$，$p=2,3,5,7,11,13$，余弦为零时取正号。把所得深度二的双侧门连续作用两次，检验起始射线及其两个像是否两两正交。参照概率取六个独立均匀相位，每个相位的两阶谐波一起读取。采样时从前 384 个正 ζ 零点纵标 $\gamma_i$ 中选出不同索引，赋予固定正权重，总和为一。共同钟差 $t$ 和相对钟速误差 $s$ 把输入改为 $(1+s)\gamma_i+t$。

`CERT` 在有效门址上，两个累积旋子的实部绝对值均为 $1/2$。分别选择实部为 $+1/2$ 的提升。记两个旋子的虚部符号三元组为 $(S,T)$，并按 $(S,T)\sim(-S,-T)$ 识别，因为同时变号不改变任何立方顶点对的入射指标。所得 32 个有效旋子类各占 4,096 个参照门址中的 32 个。每类都有一条只检测该类的起始射线。第 384 个零点的门址为 3845，补齐最后一个缺类。只检测该类的射线 $[3,-2,-1,2]$ 在 384 次观察中恰命中一次，其参照概率为 $1/128$。因此能检出所有可行射线的最短连续前缀长度为 384。 `ARGUED` 精确采样必须给每个有效类 $1/128$ 的权重，其余 $3/4$ 分给无效索引。这至少需要 33 个正权节点，若所有权重相同，则至少需要 128 个不同节点。[支撑与整数见证](https://github.com/the-omega-institute/trureturing-experiments/blob/eee49e79efedeeece48f284d753d819db8a85c9b/experiments/ch39-omega-research/replay/native-axis-order/zero-clock-orthogonal-support.md)

`ARGUED` 给定 $A,B\ge0$，要求所有 $|t|\le A$、$|s|\le B$ 都精确。可行域为闭多边形
$$
A+\gamma_{96}B\le \frac{749\pi}{4\log 13}-\gamma_{96},\qquad
A+\gamma_{328}B\le \gamma_{328}-\frac{407\pi}{2\log 3}.
$$
仅有钟差时，截距为谱高度 $0.009502520866446398\ldots$。仅有钟速误差时，截距为百万分之 $30.58657748266\ldots$。一批固定的 33 个正权节点或 128 个等权节点能覆盖整个多边形，即使各节点的误差可以独立变化也能达到。

为什么只需两条边界线？第 $i$ 个节点的最大高度位移为 $A+\gamma_iB$。 `CERT` 在各个顶点上，除第 96、328 个节点所代表的两类外，每个有效类均可选到同一个有严格余量的代表。正号平局约定使这两个特殊节点在临界切点上仍属原类。另有 273 个节点在整个多边形内始终保持无效，其中 227 个节点的十二个符号都保持严格余量，足以构造两种采样。 `ARGUED` 反过来，在名义设置下，只有第 96 个节点代表它所在的类。射线 $[1,2,2,-3]$ 只检测另一类，它只有第 328、359 个节点代表。若第二个不等式失效，因 359 的退出距离更短且纵标更高，两者的退出直线都穿过 $A,B>0$ 的共同误差矩形内部。各节点的纵标不同，因而切换直线的斜率不同。在一条退出直线上可取一点避开其余节点的有限个切点，两侧读数只差该节点的贡献，迫使它的权重为零。因此任一不等式失效，都将消去一个必需类在名义设置下的全部权重。在两条坐标轴上，区间算术可直接隔离相应的切换。[校准证明与区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/2b095dec9d782569cf0ce953fe44b5029989aeaa/experiments/ch39-omega-research/replay/native-axis-order/zero-clock-calibration.md) · [六个素数的零点门字频率](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words)

若允许从全部正纵标中选点，容许误差还能增大多少？当绝对钟差为零，各点相对钟速误差可独立变化时，容许半径构成半开区间
$$
0\le B<1-\frac{4461\pi}{4\gamma_{1036}\log11}
=0.00007201492746583029\ldots .
$$
`CERT` 任一有效门址的十二个符号只要翻掉一个，都会转为无效门址。在任何高度，倍频 $\log13$ 时钟都有一个距离至多 $\pi/(4\log13)$ 的切点，因而超过 $4251.955$ 的所有纵标都无法在临界速率下保持有效类。Arb 核到第 3,800 个零点，已覆盖余下高度。整数射线 $[1,-3,2,-2]$ 只检测一个类，该类只有第 1,036 个零点达到临界余量。在它左侧的切点上，名义负位按约定取正。 `ARGUED` 因此在端点处，各节点独立的误差可以移走该类的全部名义代表，让其余节点保持名义设置。两种最小规模的采样都能从前 1,325 个零点中各选一批固定节点，适用于每个严格更小的半径。更短前缀若有名义精确采样，其上确界严格更小。[全部零点的区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/9e89fdb82ed8fd388521c2cd2950547e809e8158/experiments/ch39-omega-research/replay/native-axis-order/unrestricted-zero-rate.py)

`ARGUED` 允许各节点的加性钟差独立变化，并从全部正零点纵标中选点。误差半径的上确界为 $A_*=\pi/(4\log13)=0.3062041599818315\ldots$。对每个满足 $A<A_*$ 和 $A\ge0$ 的半径，都可选 33 个正权节点或 128 个等权节点。构造时让六个基频符号自由变化，倍频符号除素数二可任选外均取正。所得 128 个门址对每个有效类各取一次，另有 96 个无效门址。倍频符号为正时，相位可取零或 $\pi$ 为中心，角度裕量为 $\pi/4$。在素数二处，倍频符号为负时可取 $3\pi/8$ 或 $5\pi/8$ 为中心，裕量为 $\pi/8$。由 $\pi/(8\log2)>A_*$，每个中心都有一个开邻域，允许的高度位移在其中保持全部符号。定频 Landau 公式、临界线定理 [@thm-ou-ch03-imported-rh] 与 Weyl 判据保证各邻域内都有任意高的零点纵标。代表节点可随容许误差变化。

素数 13 的倍频切点间距为 $2A_*$。单独移动某个正权有效节点时，它必须留在自己的有效类中。因此，在闭端点其纵标必须恰为 $k\pi/\log13$，且处于倍频正符号区间的中心。其余五个素数的两种谐波在整个位移区间内均不能有切点。32 个有效类各自都须有至少一个满足这些条件的 ζ 零点。这些条件也已足够。左侧基频符号取 $(-,+,+)$、倍频符号均取正时，仅靠左侧时钟就能在相位中心附近取得稳定的无效节点。

::: {.problem #prob-ou-additive-endpoint-lattice-zeros title="加性端点的格点零点"}
每个有效类是否都有满足所述格点高度与切点排除条件的正 ζ 零点，仍是开放问题。
:::

[证明与闭端点判据](https://github.com/the-omega-institute/trureturing-experiments/blob/46cdd607c97fb952e98416cdfd089d88c4b3f09c/experiments/ch39-omega-research/replay/native-axis-order/unrestricted-zero-offset.md) · [128 个相位盒的枚举](https://github.com/the-omega-institute/trureturing-experiments/blob/46cdd607c97fb952e98416cdfd089d88c4b3f09c/experiments/ch39-omega-research/replay/native-axis-order/unrestricted-zero-offset.py)

`CERT` 有限门址在切点处的变化有严格 OmegaMath 重放。单侧两拍的三元符号若有 $d$ 个坐标不同，其有序 Hamilton 乘积的实部分子为 $2d-2$。双侧门址的两个实部分子若绝对值均为二，翻转十二位中的任一位即使门址失效。三个整数射线 $[1,0,2,2]$、$[1,2,2,-3]$、$[1,-3,2,-2]$ 各自恰好检测一类允许同时反号的立方顶点对。对纯符号四元数 $S,T$，检测条件为 $\langle\bar x Sx,T\rangle+\langle x,x\rangle=0$。三类分别给出第 96 个、第 328 与 359 个、第 1,036 个零点所用的见证。钉定在 trureturing 提交 [`3c2b40898227cb21e1bb59aaa3060dec83c488d8`](https://github.com/the-omega-institute/trureturing/tree/3c2b40898227cb21e1bb59aaa3060dec83c488d8) 上，Lean 4.35.0 重放使用该提交的 strict 根 `$TRURETURING_DIR/.lake/build/omega-strict/lib/lean` 与 hosted 根 `$TRURETURING_DIR/.lake/build/lib/lean`。六个选定根为 `Omega.ActiveGateFlip.scalar_from_distance`、`Omega.ActiveGateFlip.flip_active_address`、`Omega.ActiveGateFlip.isolate_offset`、`Omega.ActiveGateFlip.isolate_prefix_rate`、`Omega.ActiveGateFlip.isolate_all_rate` 和 `Omega.ActiveGateFlip.count_first_signs`。严格内核导入 `OmegaActiveGateFlip` 及其经由 `OmegaInit.Data.Int.Basic`、`OmegaMath.Algebra.Quaternion` 的证明依赖。宿主驱动程序导入 `OmegaChecks.InitPort.StrictReplay` 执行检查。使用上述库运行钉定的驱动程序，在新内核中重放了全部六个根，共接受 153 个传递声明，公理数为零。输出列出了全部 14 个导入模块。[整数四元数证明](https://github.com/the-omega-institute/trureturing-experiments/blob/449f8d2bffb3d6bed674302293206ba0903c6f3e/experiments/ch39-omega-research/replay/native-axis-order/OmegaActiveGateFlip.lean) · [新内核重放](https://github.com/the-omega-institute/trureturing-experiments/blob/449f8d2bffb3d6bed674302293206ba0903c6f3e/experiments/ch39-omega-research/replay/native-axis-order/ReplayActiveGateFlip.lean)

`ARGUED` 两条射线的正交频率相同，能否用小钟差将它们区分？取整数射线 $x_+=[1,0,2,2]$ 与 $x_-=[1,2,2,-3]$。若一个纵标的三元组在所有绝对值不超过 $A$ 的加性位移下均保持正交，就在该点记一次成功。设 $P_\pm(A)$ 为按解析重数计数的全部正零点中相应的极限频率。零误差时两者均为 $1/128$。对 $0\le A\le\pi/(8\log13)$，其精确差值为
$$
P_+(A)-P_-(A)=\frac{A^6}{\pi^6}\prod_{p\in\{2,3,5,7,11,13\}}\log p .
$$
两条曲线在零点的右导数直至五阶均相同。固定六个倍频符号后，六符号乘积相符的 16 个有效类恰好各出现一次。在素数 $p$ 处指定基频符号，把容许弧的两端按钟差内缩后，正、负倍频符号的质量分别为 $u_p=(1/4-A\log p/\pi)_+$ 与 $v_p=(1/4-2A\log p/\pi)_+$，其中 $(z)_+=\max(z,0)$。分别对两种符号乘积求和再相减，得到 $\prod_p(u_p-v_p)$。两条射线分别隔离 $x_+$ 的正六符号乘积类和 $x_-$ 的负六符号乘积类。区间内缩检验第一处符号切点，而这些盒子的有限并的边界具有哈尔测度零。均匀分布将相位盒体积之和转为零点纵标上的极限频率。Landau–Weyl 步骤使用钉定的 `D5/S3/Weil/ZetaExplicit/LandauUniformCutoff.actual_cutoff_landau_envelope` 定理，并显式传入 RH 参数 `riemannHypothesis`，为每个固定非零频率提供所需的 $O_m(T)$ 截断估计。[冻结的截断估计](https://github.com/the-omega-institute/trureturing/blob/62fa73c32c7791f376b5f423df539f8b7d4fcae6/D5/S3/Weil/ZetaExplicit/LandauUniformCutoff.lean#L572-L577) · [临界线输入](https://github.com/the-omega-institute/trureturing/blob/62fa73c32c7791f376b5f423df539f8b7d4fcae6/D5/S3/Zeros/GRH.lean#L18)。严格根 `count_first_signs` 验证了整数门的重数公式。[全部半径上的公式与证明](https://github.com/the-omega-institute/trureturing-experiments/blob/449f8d2bffb3d6bed674302293206ba0903c6f3e/experiments/ch39-omega-research/replay/native-axis-order/robust-parity-density.md)

临界线输入 [@thm-ou-ch03-imported-rh] 控制真实零点上逐门字频率的渐近误差。在深度二，把这一致估计对接受给定起始射线的所有门址求和，便得到同样的正命中概率相对误差界。上面的有限前缀则可通过选择节点和权重给出精确的参照概率。[逐门字频率](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words) · [零点采样与校准](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362754846)

## 偶数深度下，两个标架的四相位读数至少能相差多少？ {#ou-even-depth-matched-harmonic-bound}

`ARGUED` 固定正偶数深度 $d$，记 $m=2^d$。仍用同一门字连续作用两次，读出起始射线和两次到达的射线是否两两正交。对整数 $1\le a,b<m$，取偏移密度 $1+\epsilon\cos(a v_2+b v_3-a v_7-b v_{11})$，其中 $0<\epsilon\le1$。四个指定相位的每个真子集均服从乘积 Haar 分布。载波为零时，以起点 $[k]$ 的正交概率减去起点 $[1]$ 的正交概率，记作 $\epsilon C_{ab}$。这组有限阶数中至少有一对满足 $C_{ab}\ge 1/[8m^2(m-1)^4]$。深度 $d$ 的完整地址有 $2^{6d}$ 个相位格。

固定单侧前两轴的相位 $t,u$，对第三轴取平均，记虚四元数上的平均旋转矩阵为 $B(t,u)$。投影 $\Pi$ 只保留第 $13,23,31,32$ 项。若前两轴在所有步取正号，第三轴在各步的符号独立且等概率，故这块相位格上的 $B=(A/2)^d$，其中 $A$ 的三行为 $(0,1,1),(1,0,-1),(-1,1,0)$。模二约化后 $A^2=A$，四个所选分子均为奇数，所以 $\|\Pi B(0,0)\|_F\ge2/m$。仅固定一根轴 $i$ 的相位时，平均旋转是 $J_i^d$ 的标量倍数，$J_i z=e_i\times z$。偶数次幂为对角阵，所以 $\Pi B$ 对任何一个变量积分都得零。[单轴条件旋转](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-rational-seed-parity)

令 $K_{ab}=\mathbb E[B(t,u)\cos(at)\cos(bu)]$。各相位单独反号保持门字，所以积分中可用四个余弦的乘积。左右端点各自在 $A_4$ 上得到同一有符号测度 $\mu$。一个三分之一转端点取实部为正的四元数代表，用虚部的三个符号标记。对左右两个标记，正交事件恰好接受同一符号乘积类中相差两位的情形，也就是该类中除相同标记以外的全部配对。起点改成 $[k]$，左标记在各类内发生置换，恒等元和三个半转逐个固定。因此两概率的余弦系数之差为 $C_{ab}=\|\mu-\mu^k\|_2^2/2$，此处在 $A_4$ 上取计数范数。共轭对一维特征无影响，旋转表示中的矩阵之差为 $K_{ab}-O K_{ab}O$，其中 $O=\operatorname{diag}(-1,-1,1)$。Plancherel 公式的系数为 $3/12$，得到 $C_{ab}=\|\Pi K_{ab}\|_F^2/2$。

每轴的符号把 $[0,\pi]$ 分成 $m$ 个等长格。$\cos(at)$ 的格均值等于中点值乘以 $\operatorname{sinc}(\pi a/(2m))$，其中 $\operatorname{sinc}(s)=\sin(s)/s$，并连续延拓到零。用格中点上的二维离散余弦反变换恢复全正格的 $\Pi B$。含零阶的项全消失。在该格的中点，除正阶的因子二外，单轴反演因子为 $\cos(s)/\operatorname{sinc}(s)=s\cot s\le1$，其中 $s=\pi a/(2m)$ 或 $\pi b/(2m)$。三角不等式给出 $\|\Pi B(0,0)\|_F\le4(m-1)^2\max_{a,b}\|\Pi K_{ab}\|_F$，与全正格下界合用即得首段估计。若只用中点余弦的绝对值至多为一，则得到复算程序输出的较弱下界 $2/[\pi^4m^2(m-1)^4]$。

`CERT` 折叠倍角映射在单轴的两个逆分支是 $t'/2$ 和 $\pi-t'/2$。逐轴代入复指数的积分，选定一对阶数后，每个深度层只需保留四种频率符号组合的 $3\times3$ 矩阵。对 $(d,a,b)=(2,1,1)$，Arb 区间包含前段的 $(\sqrt2-1)^2/\pi^4$。在 $(4,8,15)$ 处系数位于 $(0.00014698443986414112,0.00014698443986414114)$，在 $(32,1,1)$ 处位于 $(5.35756071987003,5.35756071987004)\times10^{-40}$。在深度二直接枚举全部 4096 个地址，所得 $(d,a,b)=(2,1,1)$ 系数与此相同。原始计算报告还记录了逐对枚举的结果，深度二的 9 对和深度四的 225 对均与递推一致。[枚举结果记录](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7352949325)。[区间复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/64a1ccdd064a46471477048ddc4ad522860c06e1/experiments/ch39-omega-research/replay/native-axis-order/even-depth-matched-harmonics.py) · [深度二的地址枚举](https://github.com/the-omega-institute/trureturing-experiments/blob/cf65d4afd1b9d365edbeaeac36c20fc742574e92/experiments/ch39-omega-research/replay/native-axis-order/even-depth-frame-harmonics.py)

`MODEL / ARGUED` 在同一次试验中令 $\theta_p=\gamma\log p$，固定一对满足上述下界的阶数并置 $x=(7/2)^a(11/3)^b$。原始条件概率差为 $\epsilon C_{ab}\cos(\gamma\log x)$。令 $Y$ 表示正交事件的示性变量。给定 $\gamma$，取一个与门偏移独立的随机符号，其均值为 $\cos(\gamma\log(2x))$。它等于 $2Y-1$ 的条件概率差为 $\epsilon C_{ab}[\cos(\gamma\log2)+\cos(\gamma\log(2x^2))]/2$。$x$ 和 $2x^2$ 的分母都留有因子三，所以只剩 $2$ 贡献素数幂主项。将 $0<\gamma<T$ 内的正纵标按解析重数逐个计入，对每一项以概率 $w_\gamma/Z_T$ 抽取共用纵标，其中 $w_\gamma=(\gamma/T)^2(1-\gamma/T)^2$、$Z_T=\sum_{0<\gamma<T}w_\gamma>0$。对频率对应的底数 $y>1$，临界线定理 [@thm-ou-ch03-imported-rh] 给出 $\rho=1/2+i\gamma$，从而 $y^\rho/\sqrt y=\exp(i\gamma\log y)$。对带标记的两个频率应用[尖截断的陆道和](appendix-c.md#尖截断的陆道和)，再作分部求和。固定 $d,a,b$，令 $T\to\infty$，带标记的平均概率差为 $-\epsilon C_{ab}T\log2/(120\pi\sqrt2\, Z_T)+O_{a,b}(\epsilon C_{ab}\log^2(3T)/Z_T)$。这里 $\int_0^1u^2(1-u)^2\,du=1/30$，换到高度区间 $(0,T)$ 上积分为 $T/30$。固定阶数时，余项常数与深度无关。当阶数随高度变化时，还须对相应频率给出一致的误差界。这一读数比较的是两个标架的事件概率。若要从中推知路线耗时，还须指定时钟规律。[深度二的推导、RH 输入与纵标约定](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7351701327) · [推导与核验](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7352949325)

## 退相干端口、素数平方偏差与共轭指针

<a id="mirror-arc-zero-catalogue-dephasing-invisible-total"></a>

**有限零点表上，所有相干性都丢掉了，总点击率还能与完全相干时一模一样吗？** `MODEL` 用[两拍门的有符号路径和](appendix-a-native-haar-moment-denominators.md#mirror-arc-swapped-gates-dark-port)，取前 128 个正纵标为等幅行标签，路径相位是左右三爻六个符号的乘积。制备完成后只让地址寄存器退相干：以概率 $\eta$ 保留原态，以概率 $1-\eta$ 完全去掉不同行之间的非对角元，$0\le\eta\le1$。然后将地址投回等幅态，既记录成功旗标，也可在成功时读取旋子标签。

`ARGUED` 若一个末端有 $n_q$ 行，路径符号和为 $b_q$，同时点击并读出 $q$ 的概率是 $[(1-\eta)n_q+\eta b_q^2]/128^2$。

`CERT` 在 $(1,+i,-i,+j,-j,+k,-k)$ 的固定次序下，实际计数为 $n=(24,16,25,21,18,9,15)$，而 $b^2=(4,36,1,1,4,1,81)$。两组数的和恰好都为 128。因此用这张有限零点表做实验，只记录成功旗标时，任何 $\eta$ 都给出同一个点击率 $1/128$。

`ARGUED` 给成功样本添加一位末端读数即可恢复参数。若旋子标签属于 $\{+i,-k\}$ 就点亮它，其条件亮灯概率为 $(31+86\eta)/128$。这两个标签正好是 $b_q^2-n_q>0$ 的全部位置，故在完全退相干与完全相干两端，成功样本上这个二值仪表的概率差 $43/64$ 达到完整末端分布的总变差。用全体试次做分母，记录“成功且亮灯”，差值相应为 $43/8192$。这里可见性取决于保存哪一位末端信息，也取决于成功样本如何归一化。相等的总点击率是这 128 行的精确算术性质。

<a id="mirror-arc-dark-port-best-memory-bit"></a>

**记录哪一位路径信息，才能使六十四门的全暗端口最亮？** `MODEL` 在[两拍等时的暗端口](appendix-a-native-haar-moment-denominators.md#mirror-arc-swapped-gates-dark-port)中，64 个地址等幅制备，每行相位 $w_j$ 为左右三爻六个符号的乘积。末端 $q$ 收到 $n_q$ 行，其中正负相位各半。观察者将一个确定的地址比特 $m_j\in\{+1,-1\}$ 复制到两个正交记忆态，保留全部试次。在记忆未被读取时对地址寄存器作原来的等幅投影。记录行为只复制比特，不另加相位。

`ARGUED` 对每个终点，原有带符号行和为零。令 $t_q=\sum_{j\to q} w_jm_j$。两个记忆分支内的带符号行和分别为 $t_q/2,-t_q/2$，因此总点击率是

$$
P(m)=\frac{1}{2\cdot64^2}\sum_q t_q^2
 \ \le\ \frac{1}{2\cdot64^2}\sum_q n_q^2=\frac5{64}.
$$

等号恰好要求对每一个终点都存在符号 $s_q$ 使 $m_j=s_qw_j$ 对所有到达该点的行成立。这样一个比特就能达到上界。完整复制六位地址时，每一行都有自己的记忆标签，总点击率为 $1/64$；粗细不同的记忆分别保留了不同的路径干涉项。

若只容许读取六个地址位中某些位的奇偶性，忽略固定的整体翻转，一共有 63 种非空选择。把每个选择的符号乘积代入 $t_q$，所得点击率 $0,1/256,1/128,1/64,3/128,5/128,5/64$ 依次出现 $20,24,6,6,3,3,1$ 次。复算时枚举两组三爻的全部符号，按交换子 $q=RLR^{-1}L^{-1}$ 分组，对每个掩码累加 $w_jm_j$ 即可。单独记录六爻中的任意一爻，端口都保持全暗；记录六爻的总奇偶性达到唯一的奇偶读数最大值。

<a id="mirror-arc-smooth-gate-prime-square-bias"></a>

**平滑地选取三爻符号时，黎曼显式公式能预测两拍旋子返回率的偏差吗？** `MODEL` 两拍地址依次为 $(L,R)$、$(R,L)$。在纵标 $\gamma$ 上，给素数 $p$ 的符号取值 $\pm1$，条件均值设为 $c_p=\cos(\gamma\log p)$，即取正号的概率为 $(1+c_p)/2$。这是一种可调的随机读出。记左右三爻的三对符号乘积为 $d_1,d_2,d_3$。末态回到 $+1$ 恰好要求三个 $d_i$ 全相同，因为两个旋子的虚部必须平行。回到 $+1$ 的指标等于 $(1+d_1d_2+d_1d_3+d_2d_3)/4$。余弦在正负纵标上的取值相同。用 $N(T)$ 表示高度 $T$ 以内的正纵标数，按解析重数计；下文对各行的条件返回概率取等权平均。

`ARGUED` 先给左卦的三爻分配素数 $2,3,5$，右卦为 $7,11,13$，给定 $\gamma$ 后六次随机取号独立。每个非恒定期望项都是四个不同素数余弦的乘积。展开成指数后，各项频率为 $\lambda=\sum_{j=1}^4\pm\log p_j$。唯一分解给出 $\lambda\ne0$，且 $x=\exp|\lambda|$ 不是素数幂。用[书中冻结的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)将[附录 C.1 的 Landau 和](appendix-c.md)除以 $\sqrt x$。对每个固定的非共振 $x$，最近素数幂给出的振荡积分有界，余项为 $O_x(\log^2 T)$。因 $N(T)\sim T\log T/(2\pi)$，六枚不同素数的平均返回概率为 $1/4+O(\log T/T)$。

仅改变取号方式即可留下素数平方的贡献。第一对直接共用一个符号，令 $d_1=1$。第二对由两个独立取号器共读素数 $p=2$ 的同一相位；第三对各读 $q=3,r=5$，这些取号器在给定 $\gamma$ 后独立。条件返回概率化为 $(1+c_p^2)(1+c_qc_r)/4$。由于 $c_p^2=(1+\cos(2\gamma\log p))/2$，唯一非恒定的素数幂共振是 $x=p^2$，系数为 $1/8$。故第二种制备的平均返回概率为

$$
\frac38-\frac{\log p}{16\pi p}\frac{T}{N(T)}
   +O\!\left(\frac{\log T}{T}\right).
$$

`CERT` 在 $p=2$ 时，以 128 位区间算术计算前 128 个正纵标的条件返回概率，两种平均值分别落在 $(0.246910,0.246912)$ 与 $(0.368944,0.368946)$。这里的样本量以零点行数计，重复取号的随机性已在每行内求了期望。

<a id="mirror-arc-swapped-prime-conjugate-optimal-probe"></a>

**两拍交换地址后，哪一根探针最能读出共轭零点留下的方向差？** `MODEL` 在[两拍交换左右卦的实验](appendix-a-native-haar-moment-denominators.md#mirror-arc-prime-clocks-reused-trigram-returns)中，用前六个素数给同一正零点编出 $L,R$。分别用这枚零点与其共轭另做一次制备。假定各个 $\gamma\log(p)/\pi$ 均非整数，则换 $\gamma$ 为 $-\gamma$ 使每一比特翻转，三爻旋子变为各自的共轭。固定带符号的四元数标架。要在一对已知候选之间辨认所用零点的符号，只准读取一个实数 $\langle a,\operatorname{Im}q\rangle$，其中单位方向 $a$ 对全部地址相同。

`ARGUED` 两个候选末态分别为 $C=RLR^{-1}L^{-1}$ 与 $C'=R^{-1}L^{-1}RL$。它们分别是 $(RL)(R^{-1}L^{-1})$ 和反序乘积，彼此共轭，实部始终相等。

`CERT` 在全部 64 个 $(L,R)$ 中，16 对给出同一末态，24 对给出互为负号的纯虚末态，余下 24 对落在不同坐标轴。可直接对八组符号三元组的两个独立选择，用前述整数四元数乘法复算。非零的虚部差全部是 $\pm2e_i$ 和 $\pm e_i\pm e_j$（$i<j$），其中每个带符号的单轴差出现四次，每个带符号的双轴差出现两次。在前 128 个正零点上，逐项以区间算术确认六枚素数的相位都严格避开比特边界。这三类的实测行数依次为 $24,53,51$。

`ARGUED` 对 $a$ 的坐标绝对值重新排序，写为 $0\le x\le y\le z$。要让所有不重合的候选都至少相隔 $d$，必须有 $2x\ge d,\ y-x\ge d,\ z-y\ge d$；差向量的完整清单也保证这三个条件充分。平方相加给出 $1\ge(1^2+3^2+5^2)d^2/4$，方向 $a=(1,3,5)/\sqrt{35}$ 达到最大值 $d=2/\sqrt{35}$。故对任何一对不同候选，单个标量读数的绝对误差严格小于 $1/\sqrt{35}$ 即可辨认符号；到该误差时最近两读数的中点变得含混。这项解码以已知候选地址和有符号参照为条件。
