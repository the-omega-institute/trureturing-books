# J.5 接上双叶信道的一拍：两叶、二十四个顶点与一个分界 {#sec-klein64-two-sheet-beat}

[§39.11.3](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-3) 里，双叶信道与一拍并排放着。[J.3](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames) 与 [J.4](appendix-j-s04-klein64-mixed-frames.md#sec-klein64-mixed-frames) 的一拍只用了去相干 $D_\eta$；$\eta>0$ 时，信道单独走，无条件态的纯度趋于 $\tfrac18+\tfrac12(a-\tfrac12)^2$，回路没有闭合。把 $\Theta$ 接在信道的每一步之后，闭合在哪里？

答案要看门标签留不留，可以先分条说出。

- 丢掉标签时，一拍之后的态恰是两叶上的一个 $2\times2$ 态与叶内完全混合的乘积，此后就是 J.3 两个槽的一拍，只多一次换叶，全部轨道可以写出：两叶权重不等时纯度趋于 $\tfrac14$，$\eta>0$ 时权重整个落到较重的一叶并逐拍换叶；两叶等权时，跨叶块的迹不为零且 $\eta<\tfrac12$ 就落到一对带跨叶相干的闭合帧之一，否则回到视界 $I_8/8$。
- 门平均之后叶内没有结构，八个槽的问题只剩两个有效的槽，所以带相干的闭合帧撑到的强度是两个槽的 $\tfrac12$。
- 只留门标签的一半（只知道 $u$，或只知道 $v$）时，对另一半平均一次就抹掉了叶内的结构：归宿与丢掉标签时相同，从第二拍起逐拍相同。其余的部分读法什么时候也归结为丢掉标签，见 [J.5.7](appendix-j-s05-s07-klein64-partial-readings.md#sec-klein64-partial-readings)。
- 保留标签时，六十四个门把二十四胞的二十四个顶点互换，也把九个迹为零、平方为一的实对称矩阵排成的三行三列的方阵行换成行、列换成列；三行对应三个顶点标架，三列对应三个根标架。
- 换到随着门转动的坐标里，一拍只剩一件事：当拍的那一行的三个系数不受去相干，另两行的六个系数乘以 $1-\eta$，再平方、归一；当拍是哪一行，是三行上的一条马尔可夫链。
- 由此，分界 $1-\eta=2^{-3/2}$ 对权重全在一叶的一切态都成立：低于它，几乎必然落到平谱的一叶，与丢掉标签的归宿相同；在它及其上方而 $\eta>0$ 时，不是平谱的态几乎必然无穷多次离开平谱的一个只依赖 $\eta$ 的邻域，本征值几乎必然不收敛，除平谱外一拍不在任何态上闭合；其中 $\eta>\eta_c(4)$ 时，几乎每条门序列都无穷多次把一切单叶的态同时带进平谱的任意小的邻域（这个概率为一的事件与初态无关），所以这样的态既不趋于平谱，也不与平谱保持正的距离；$\eta\le\eta_c(4)$ 时顶点族里有的态对每一条门序列与平谱保持正的距离，所以 $\eta_c(4)$ 这个门槛是锐利的。$\eta<\tfrac12$ 时，每个不是平谱的单叶的态，对每一条门序列，离平谱的距离的下极限都不小于一个只依赖 $\eta$ 的正数，这个数不能改大；$\eta\ge\tfrac12$ 时有不是平谱的态沿某条门序列趋于平谱（[J.5.9](appendix-j-s05-s09-klein64-flat-neighborhood.md#sec-klein64-flat-neighborhood)）。恰在分界处，系数只在方阵的一行上不为零的态，离开平谱任何固定距离的拍所占的份额几乎必然趋于零；前 $N$ 拍里这样的拍数的期望不超过 $\sqrt N$ 的常数倍，顶点族里对小于 $\sqrt3$ 的每个距离恰是这个量级（J.5.9）。
- 从单叶基向量出发的态始终是叶内平谱与一个顶点纯态的混合，只带一个极化参数：在分界处及其上方它几乎必然无穷多次接近一；$\eta\le\eta_c(4)$ 时它几乎必然最终不低于不施门的四槽闭合帧的极化，$\eta_c(4)<\eta\le1-2^{-3/2}$ 时它又无穷多次接近零。在线性化里这一族是鞍：$0.6\le1-\eta<1$ 时，在极化最终所在的区间上（正文的初态一直在其中），单叶的态的九个切向分成沿族一个、标架内两个与三列各一对；前三个对每一条门序列收缩，每一对里几乎必然一个奇异值增长（把顶点朝同一标架里的另一个顶点倾斜的方向就这样增长）、另一个收缩，增长率夹在两个首项都是 $\eta^2/12$ 的正的界之间，$\eta$ 小时是 $\tfrac1{12}\eta^2+\tfrac5{48}\eta^3+\tfrac{85}{768}\eta^4+O(\eta^5)$；$2^{-3/2}<1-\eta<1$ 时每列从正锥出发的横向扰动几乎必然按正的速率增长，有手工推导（[J.5.6](appendix-j-s05-s06-klein64-vertex-family.md#sec-klein64-vertex-family)「横向失稳的恒等式与下界」；$1-\eta\ge2\sqrt3-3$ 时下界显式，更低时不显式）；$1-\eta\ge2\sqrt3-3$ 时从 $v_+$ 出发的增长率另有两侧的界，下界在 $1-\eta>c_{\mathrm A}$（$c_{\mathrm A}\approx0.5720$）时为正。顶点族也在 [J.5.3](appendix-j-s05-s03-klein64-closed-families.md#sec-klein64-closed-families) 的大六边形族里，是那一族四个不变卦限的边界的一部分；卦限里的长时间行为（平稳概率、尾与开弧两端的往返）见 [J.5.10](appendix-j-s05-s10-klein64-great-hexagon-long-time.md#sec-klein64-great-hexagon-long-time)。
- 顶点族与根标架之间有十八个四维的不变族（通道），每个含两个顶点族与一整个根标架。在通道里，朝根倾斜的分量与沿顶点的分量之比每拍只乘以一个由当拍的行定出、另带一个小修正的因子：顶点族的横向增长率与根标架旁的横向衰减率是这同一个因子的对数沿两端的轨道的时间平均，所以两者到 $\eta^3$ 相同，在 $\eta^4$ 才分开，差是 $\tfrac1{256}\eta^4+O(\eta^5)$，并给出后者的显式双侧界（下界在 $1-\eta$ 大于约 $0.669$ 时为正）。$1-\eta$ 大于约 $0.678$ 时，通道里一个显式的不变区域里的态（其中有把正文的初态朝同一标架里的另一个顶点倾斜任意小的角度得到的纯态）几乎必然按指数落到一个根标架旁。另有一条对一切单叶的态、每一条门序列成立的纯度下界：$1-\eta\ge0.7712$ 时，最大本征值足够大的态永远如此。
- 在根标架上对角、最大与最小本征值之和超过中间两个之和的态，在分界处及其上方对每一条门序列都不趋于平谱；$2^{-3/2}\le1-\eta\le\tfrac12$ 时它们几乎必然无穷多次任意接近平谱，$2^{-3/2}\le1-\eta<1$ 时正区上有平稳概率（[J.5.8](appendix-j-s05-s08-klein64-root-low-retention.md#sec-klein64-root-low-retention)）；在这些态附近，$\eta>0$ 时三行较大的横向乘子的累计之积对每一条门序列趋于零，分界以上按指数衰减，衰减率有一个与门序列无关的正的下界。$\tfrac12<1-\eta<1$ 时，这些态的其余三个本征值与最大本征值之比，上极限对每一条门序列都不超过一个只依赖 $\eta$ 的常数 $r_*$。$0.55\le1-\eta<1$ 时，这些态，以及每个根标架旁四个区域（共十二个，一拍把它们互换，态进入之后不再离开）里的态，对每一条门序列最终都只记得门的历史，同一个根标架上最大本征值落在同一个向量上的不同初态按几何级数重合，而且每换一次当拍的行，态就相当于从同一条纯的根线重新出发，差一个四阶小量；三行的横向指数相等且为负，有显式的级数，$\eta$ 小时是 $-\bigl(\tfrac1{12}\eta^2+\tfrac5{48}\eta^3+\tfrac{11}{96}\eta^4\bigr)+O(\eta^5)$，所以几乎必然吸引一个邻域，但这种吸引很弱，也不是对每一条门序列的。它们的三个比对每一条门序列按指数贴近三个一拍映射的吸引子，一个康托集，几乎必然以它为 $\omega$ 极限集，位置记着最近若干拍的行（[J.5.4](appendix-j-s05-s04-klein64-root-limit-set.md#sec-klein64-root-limit-set)）。$0.5001\le1-\eta<0.55$ 时，对从正区出发的态，同步只是几乎必然的，三行的横向指数仍存在、相等且为负（计算机辅助的证明，[J.5.5](appendix-j-s05-s05-klein64-root-basin.md#sec-klein64-root-basin)）。
- 每条根线有一个由线性不等式定义的锥（在每个顶点标架里，与这条根线相邻的两个顶点上的布居不低于另两个），对每一条门序列、每一个 $\eta$ 都不变，原因在矩阵元的符号：在另两个根标架的适当取号的基里，锥里的态的非对角元全不为负，去相干只把非对角元乘以 $1$ 或 $1-\eta$，平方保持这些符号。纯态在某条根线的锥里，当且仅当这条根线是离它最近的根线之一；锥里的态有一个最大本征向量以这条根线为最近的根线之一。所以从纯态出发，这条根线（随门搬动）永远是离态的某个最大本征向量最近的根线之一，态若趋于某个根标架而不趋于平谱，只能是它所在的那一个。$\eta<1$ 时，态所在的锥的集合一旦不空就不再变化；$0.55\le1-\eta<1$ 时，态若最终留在某个根标架旁，它进入的第一个锥就是最终那条根线的锥（[J.5.5](appendix-j-s05-s05-klein64-root-basin.md#sec-klein64-root-basin)）。两条根线打平的态（四十八个公共面）永远打平，其中不是平谱的在分界处及其上方几乎必然不趋于任何根标架；面里的十五个不变块、哪些块上法向指数已经证明为正、在哪些块旁已经证明轨道不趋于它们，见 [J.5.11](appendix-j-s05-s11-klein64-common-face.md#sec-klein64-common-face)。
- 两叶都有权重而没有跨叶相干时，两叶权重之比的对数每拍翻倍，外加一个绝对值不超过 $\ln4$ 的修正，所以领先超过四倍的一叶对每一条门序列都胜出，而且除了至多可数个初始权重之比以外，几乎必然有一叶胜出。$2^{-3/2}\le c<1$ 时，态几乎必然落到平谱的一叶，当且仅当胜出的那一份叶内本来就是平谱。
- 带跨叶相干时，较轻一份的权重与较重一份的最大本征值之比小于 $\tfrac1{16}(1-c)(1+7c)$，或 $c<\sqrt{4/7}$ 而两份的权重之比大于一个显式的常数 $r_Q(c)$（$c=0$ 时是 $4$），较轻一份的权重就对每一条门序列按几何级数消失，分界以下这样的态几乎必然落到平谱的一叶。最好的常数没有求出：对每个 $c>0$ 它大于 $4$，$c\to0$ 时它是 $4+\tfrac{75}{32}c^2+\tfrac{39975}{8192}c^4+\tfrac{225}{64}c^5+O(c^6)$，$0<c\le0.44$ 时它严格小于 $r_Q(c)$，对每个 $0<c<1$ 它小于 $19$，$c\to1^-$ 时它趋于 $19$（[J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant)），更准地是 $19-24(1-c)\log_2\tfrac1{1-c}+O(1-c)$（[J.5.15](appendix-j-s05-s15-klein64-rate-near-one.md#sec-klein64-rate-near-one)）。
- 分界以上：$\tfrac12<c\le1$ 时，不是 $I_8/8$ 的态对每一条门序列都不趋于视界 $I_8/8$；$2^{-3/2}<c<1$ 时，勒贝格几乎所有的初态几乎必然不落到平谱的一叶，而带跨叶相干的态要落到平谱的一叶，几乎必然地跨叶块必须渐近正比于一个正交矩阵。
- 两份等权、彼此相差一个负号个数为偶数的带符号置换的态（带跨叶相干时按同样的对称），对每一条门序列都永远分不出胜负。两叶各自平谱、跨叶块正比于正交矩阵的等权的态也永远分不出胜负，守住它们的是平谱，一般不是上面的对称。
- 平谱的一叶处线性化的九个李雅普诺夫指数全都恰是 $\ln2+\tfrac23\ln(1-\eta)$，分界由它定出。
- 一叶的四维就是两个旋量：左乘与右乘各给出一组泡利矩阵，门是局域酉变换，至多再交换两端；纠缠与 CHSH 的读数都只是谱的函数，单叶的态纠缠当且仅当最大本征值超过 $\tfrac12$，顶点族是 Werner 族；J.3 闭合帧分支的端点在一叶之内恰是可分的边界（[J.5.12](appendix-j-s05-s12-klein64-two-spinors.md#sec-klein64-two-spinors)）。
- 带跨叶相干时的领先常数：一个对称的五槽族里有前向不变的陷阱区域，进入它的态只用带符号置换的门时第一份不胜出，由此得到闭式的下界（含两拍的闭式下界）、多拍的证书与 $c\to1^-$ 时的下界 $19$，同一个族里还有一个第一份胜出的前向不变区域；一个势函数与一个比较系统给出严格小于 $r_Q(c)$ 的上界（$0<c\le0.44$），一个最大本征值势与它的加细给出对每个 $0<c<1$ 都小于 $19$ 的上界，两侧合起来 $c\to1^-$ 时最好的常数趋于 $19$；用 $u$ 说，最好的门槛不超过 $\tfrac14$，$c\to1^-$ 时趋于 $\tfrac15$（[J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant)）。
- 保留率趋于一时的速率与随机门：$c\to1^-$ 时最好的领先常数是 $19-24(1-c)\log_2\tfrac1{1-c}+O(1-c)$；下界 $19-24(1-c)\log_2\tfrac1{1-c}-53(1-c)$ 对 $0<1-c\le2^{-10}$ 成立，上界 $19-24(1-c)\log_2\tfrac1{1-c}+174(1-c)$ 对足够小的 $1-c$ 成立（范围没有显式的值），带显式范围的上界是 $0<1-c\le2^{-12}$ 时的 $19-\tfrac{96}5(1-c)\log_2\tfrac1{1-c}+138(1-c)$。门每拍独立均匀地抽取时，初态近纯、最大本征向量在第二份上的份额小于 $\tfrac12$，$c\to1^-$ 时第一份胜出的概率就趋于 $1$；秩至多 $k$ 的态的领先常数在 $c\to1$ 时的极限是 $5k-1$（$k=1$ 已证，$k=2,3$ 有条件）（[J.5.15](appendix-j-s05-s15-klein64-rate-near-one.md#sec-klein64-rate-near-one)）。
- 换叶对称类（在 $U_Q$ 的共轭下不变的态）是两个四阶块的系统，两块都不消失；$\tfrac12<c<1$ 时 $O=\pm Q^{\!\top}$（$Q$ 是态当拍所在的类）的那一对闭合帧在类里是鞍点：对每一条门序列，类里勒贝格几乎所有的态不趋于它们；门独立均匀时，$\mathcal M$ 之外的每一个类里的态几乎必然不趋于它们；族中其余的成员、$I_8/8$ 与类里态的长时间去向另有部分结果与数值（[J.5.14](appendix-j-s05-s14-klein64-swap-symmetric-class.md#sec-klein64-swap-symmetric-class)）。

两种接法（以及“只留一半标签”一节的第三种）本身是 `MODEL`，本页的结论都是由它们出发的手工推导，其中门平均一步有冻结定理，另用到 J.3 的闭合帧分类与收敛结论，以及六条文献结果（有限马尔可夫链的强大数律、莱维零一律、有界增量的鞅差的强大数律、有界增量的鞅的收敛二分、均值为零的一维随机游动的振荡、富比尼定理）；方阵与文献中的 Mermin–Peres 方阵相同，这一指认是文献结果。只有浮点证据（`NUM`）或尚未证明的部分在最后两节列出。

记号沿用 J.3：$c=1-\eta$ 是保留率，$D_\eta$ 把计算基下每个非对角元乘以 $c$，$\Theta(R)=R^2/\operatorname{Tr}R^2$，$T_\eta=\Theta\circ D_\eta$，$\Phi_m$ 与 $\eta_c(m)$ 见 [J.3 临界强度一节](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames)。八个坐标分成两叶，每叶四个四元数坐标 $1,i,j,k$；$8\times8$ 密度矩阵的对角块记为 $A,D$，跨叶块记为 $B$。正文记 $a=\operatorname{Tr}A$、$c=\operatorname{Tr}B$；本页 $c$ 留给 $1-\eta$，跨叶块的迹改记 $g=\operatorname{Tr}B$。两叶上的 $2\times2$ 态 $M=\bigl(\begin{smallmatrix}a&g\\g&1-a\end{smallmatrix}\bigr)$ 是把叶内四个坐标取偏迹得到的态；再记 $s=2a-1$（两叶权重之差）、$x=2g$（跨叶相干），半正定给出 $s^2+x^2\le1$。$X$ 是交换两叶的 $2\times2$ 置换矩阵。两叶各自平谱、跨叶块正比于正交矩阵的态组成的族记为 $\mathcal M$，见「从第二拍起门标签不起作用」。

门沿用正文：$S=\{(1\pm i\pm j\pm k)/2\}$，$T_{u,v}(q)=uq\bar v$，$J(q)=\bar q\,i$。带标签 $(u,v)\in S\times S$ 的一步是：两叶同施 $T_{u,v}$，换叶，各叶施 $J$，再施 $D_\eta$。记 $G_{u,v}=J\circ T_{u,v}$（$4\times4$ 正交矩阵），整步的正交部分 $O_{u,v}=X\otimes G_{u,v}$；一步是 $\rho\mapsto D_\eta\bigl(O_{u,v}\rho O_{u,v}^{\!\top}\bigr)$。

**两种接法（`MODEL`）。** 正文的一拍是先去相干、再施 $\Theta$。把去相干换成双叶信道的一整步，有两种读法。

- 丢掉门标签：$\bar{\mathcal T}(\rho)=\Theta\Bigl(\tfrac1{64}\sum_{u,v}D_\eta\bigl(O_{u,v}\rho O_{u,v}^{\!\top}\bigr)\Bigr)$。
- 保留门标签：每拍独立均匀地抽一个门，$\mathcal T_{u,v}(\rho)=\Theta\bigl(D_\eta(O_{u,v}\rho O_{u,v}^{\!\top})\bigr)$。

## 丢掉标签：只剩两个槽

**结论 1（手工推导）。** 对任何 $\rho$，

$$
\bar{\mathcal T}(\rho)=M'\otimes\frac{I_4}{4},\qquad M'=\Theta\bigl(X\,D_\eta(M)\,X\bigr),
$$

右边的 $D_\eta$、$\Theta$ 是两个槽上的。用 $(s,x)$ 写：

$$
(s',x')=\frac{(-2s,\;2cx)}{1+s^2+c^2x^2}.
$$

$M\otimes I_4/4$ 的八维纯度是 $(1+s^2+x^2)/8$。只走信道时是 $(s,x)\mapsto(-s,cx)$，这就是正文的 $\mathcal P_n$；$\Theta$ 多出的是公共因子 $2/(1+s^2+c^2x^2)$。

证明。正文 §39.11.3 的门平均把每个四阶块 $Y$ 换成 $\operatorname{Tr}(Y)I_4/4$，对跨叶块也成立（有理矩阵的情形是冻结定理 [`uniform_gate_twirl`](lean:D5/S3/Quantum/AURICOmega/Klein64TwoSheetPurity.uniform_gate_twirl)）；换叶把 $a$ 与 $1-a$ 对调，$J$ 保持标量块。跨叶块的元都是八维矩阵的非对角元，$D_\eta$ 把它们乘以 $c$；叶内的块已是标量阵，不受 $D_\eta$ 影响。所以平均之后的态是 $\widetilde M\otimes I_4/4$，$\widetilde M=X\,D_\eta(M)\,X$。$(\widetilde M\otimes I_4/4)^2=\widetilde M^2\otimes I_4/16$，归一即得第一式。代入 $M$ 的元：$\widetilde M^2$ 的对角元之差是 $-s$，非对角元是 $cx/2$，迹是 $(1+s^2+c^2x^2)/2$。

**从第二拍起门标签不起作用；两叶各自平谱的族（手工推导）。** 对 $M\otimes I_4/4$ 这一族，$G\,I_4\,G^{\!\top}=I_4$，所以每一个门单独作用的结果都等于平均：这一族在带标签的一拍下也不变，两种接法在其上相同。它在一个更大的不变族里：

$$
\mathcal M=\Bigl\{\tfrac14\begin{pmatrix}aI_4&\hat gO\\ \hat gO^{\!\top}&(1-a)I_4\end{pmatrix}:\ 0\le a\le1,\ \hat g^2\le a(1-a),\ O\in O(4)\Bigr\}.
$$

$O=I_4$ 就是 $M\otimes I_4/4$，$\hat g=g$；一般地 $g=\tfrac14\hat g\operatorname{Tr}O$。记 $\hat x=2\hat g$。下面三条设 $0<\eta<1$。

1. 不变。带标签的一拍把 $\mathcal M$ 映进自身：$(s,\hat x)$ 按结论 1 的式子走，$O$ 换成 $G_{u,v}O^{\!\top}G_{u,v}^{\!\top}$。所以 $(s,\hat x)$ 的轨道与门序列无关，就是结论 2 的轨道。丢掉标签时结论 1 照常适用，一拍之后是 $M'\otimes I_4/4$。
2. 没有族外的原像：$\mathcal T_{u,v}(\rho)\in\mathcal M$ 推出 $\rho\in\mathcal M$。
3. 相干不会消失：对每一个态、每一个门，跨叶块不为零时，一拍之后的跨叶块也不为零。

证明。第 1 条：$O_{u,v}$ 把两个对角块 $aI_4$、$(1-a)I_4$ 对调而不改变它们，把跨叶块换成 $\tfrac14\hat g\,G_{u,v}O^{\!\top}G_{u,v}^{\!\top}$；$D_\eta$ 不动标量块，把跨叶块乘以 $c$；由 $OO^{\!\top}=I_4$，平方之后两个对角块是 $\tfrac1{16}\bigl((1-a)^2+c^2\hat g^2\bigr)I_4$ 与 $\tfrac1{16}(a^2+c^2\hat g^2)I_4$，跨叶块是 $\tfrac1{16}c\hat g\,G_{u,v}O^{\!\top}G_{u,v}^{\!\top}$，系数与结论 1 证明里 $\widetilde M^2$ 的元相同。第 2 条：叶的指标在前、叶内的坐标在后，$\mathcal M$ 里的态是 $U(\hat M\otimes I_4)U^{\!\top}$，$U=\operatorname{diag}(I_4,O^{\!\top})$，$\hat M$ 是两个槽上的态。设 $R=D_\eta(O_{u,v}\rho O_{u,v}^{\!\top})$ 满足 $R^2\propto U(\hat M\otimes I_4)U^{\!\top}$；半正定的平方根唯一，所以 $R\propto U(\sqrt{\hat M}\otimes I_4)U^{\!\top}$。$D_\eta$ 只把非对角元乘以 $c>0$，所以原像的两个对角块的非对角元为零、对角元与 $R$ 的相同，即仍是标量块，跨叶块是 $R$ 的 $1/c$ 倍，仍正比于正交矩阵；再以 $O_{u,v}$ 共轭回去，仍在 $\mathcal M$ 里。第 3 条：记 $R$ 的对角块为 $R_{11},R_{22}$、跨叶块为 $R_{12}$，它是 $B$ 经门与换叶的像乘以 $c$，不为零。平方之后的跨叶块是 $R_{11}R_{12}+R_{12}R_{22}$，它与 $R_{12}$ 的迹内积 $\operatorname{Tr}(R_{12}^{\!\top}R_{11}R_{12})+\operatorname{Tr}(R_{12}^{\!\top}R_{12}R_{22})$ 是两个非负数之和，为零时 $R_{11}R_{12}=0$。对半正定的 $Y$，$D_\eta(Y)=cY+(1-c)\operatorname{diag}Y\ge cY$，所以 $R_{11}$ 不小于 $c$ 乘以 $O_{u,v}\rho O_{u,v}^{\!\top}$ 的左上块，而 $R_{12}$ 的列在后者的像空间里（结论 8 第 1 条证明里的 $B=A^{1/2}KD^{1/2}$），从而在 $R_{11}$ 的像空间里；所以 $R_{11}R_{12}=0$ 推出 $R_{12}=0$，矛盾。

由第 1 条与结论 2：$\mathcal M$ 里 $s\ne0$ 的态对每一条门序列都落到平谱的一叶，其中 $\hat g\ne0$ 的就是带跨叶相干而确实落到平谱的一叶的态；$s=0$ 的态两叶永远等权，$\eta<\tfrac12$、$\hat g\ne0$ 时 $\hat x_n\to\pm x_*$，$\eta\ge\tfrac12$ 时趋于 $I_8/8$。由第 2、3 条，族外的态永远不进入 $\mathcal M$，带跨叶相干的态永远带相干。

**结论 2（手工推导）：全部轨道。** 前三条设 $0<\eta\le1$。

1. $s_0\ne0$（两叶权重不等）：$\lvert s_n\rvert$ 递增到 $1$（$\lvert s_0\rvert<1$ 时严格递增，$\lvert s_0\rvert=1$ 时已在二周期上），$x_n\to0$，$s_n$ 逐拍变号；$x_0\ne0$、$c>0$ 时 $s_n/x_n=(-1/c)^n\,s_0/x_0$。归宿是二周期：权重整个在一叶、叶内平谱（$E_{11}\otimes I_4/4$ 与 $E_{22}\otimes I_4/4$ 交替），纯度 $\tfrac14$；偶数拍权重在初始较重的一叶。$x_0=0$ 时有封闭式 $\dfrac{1-\lvert s_n\rvert}{1+\lvert s_n\rvert}=\Bigl(\dfrac{1-\lvert s_0\rvert}{1+\lvert s_0\rvert}\Bigr)^{2^n}$。
2. $s_0=0$（两叶等权）：$s_n=0$，$x_{n+1}=2cx_n/(1+c^2x_n^2)$。$\eta<\tfrac12$、$x_0\ne0$ 时 $x_n\to\pm x_*$（符号同 $x_0$），$x_*=\sqrt{2c-1}/c=\sqrt{1-2\eta}/(1-\eta)$，纯度趋于 $\tfrac18+\tfrac{1-2\eta}{8(1-\eta)^2}$；这就是 J.3 两个槽的闭合条件 $c^2x^2=2c-1$。$\eta\ge\tfrac12$ 时 $x_n\to0$，回到视界 $I_8/8$：$\eta>\tfrac12$ 时最终按公比 $2c$ 几何衰减；$\eta=\tfrac12$ 时 $1/x_{n+1}^2=1/x_n^2+\tfrac12+x_n^2/16$，$x_n^2\sim2/n$。
3. 周期轨道只有：视界 $(0,0)$；$\eta<\tfrac12$ 时两个带跨叶相干的闭合帧 $(0,\pm x_*)$；二周期 $(\pm1,0)$。乘子：视界处 $s$ 方向 $-2$、$x$ 方向 $2c$；$(0,\pm x_*)$ 处 $s$ 方向 $-1/c$、$x$ 方向 $(1-c)/c$；二周期处 $x$ 方向每拍乘 $c$，$s$ 方向是二阶的：$1-\lvert s'\rvert=\bigl((1-\lvert s\rvert)^2+c^2x^2\bigr)/(1+s^2+c^2x^2)$。带标签时，这一对闭合帧是一族的成员：$\mathcal M$ 里 $s=0$、$\hat x=\pm x_*$ 的态以 $O\in O(4)$ 为参数，每一拍把这一族映回自身，只把 $O$ 换成 $G_{u,v}O^{\!\top}G_{u,v}^{\!\top}$；丢掉标签时，门平均把 $\hat x$ 换成 $\tfrac14\hat x\operatorname{Tr}O$，闭合的只有 $O=\pm I_4$ 这一对。
4. $\eta=0$ 时没有去相干：$r=\sqrt{s^2+x^2}$ 满足 $r'=2r/(1+r^2)$，方向只把 $s$ 变号；纯的 $M$（$r=1$）都在二周期 $(s,x)\leftrightarrow(-s,x)$ 上，$s=0$ 时是不动点。

证明。$\lvert s'\rvert/\lvert s\rvert=2/(1+s^2+c^2x^2)\ge1$，因为 $s^2+c^2x^2\le s^2+x^2\le1$；$c<1$ 时等号只在 $\lvert s\rvert=1$、$x=0$ 取到。$\lvert s_n\rvert$ 单调有界，相邻之比趋于一，所以 $s_n^2+c^2x_n^2\to1$；又 $s_n^2\le1-x_n^2$，得 $(1-c^2)x_n^2\to0$，于是 $x_n\to0$、$\lvert s_n\rvert\to1$。$s'/x'=-(s/x)/c$ 给出比值的式子。$x=0$ 时 $\lvert s'\rvert=2\lvert s\rvert/(1+s^2)$，记 $\lvert s\rvert=\tanh t$，这是 $t\mapsto2t$，而 $(1-\tanh t)/(1+\tanh t)=e^{-2t}$。$s=0$ 时是一维的映射 $x\mapsto2cx/(1+c^2x^2)$，它是奇函数，在 $[0,1]$ 上递增；$2c>1$ 时它在 $(0,x_*)$ 上大于 $x$、在 $(x_*,1]$ 上小于 $x$，$2c\le1$ 时在 $(0,1]$ 上小于 $x$，所以轨道单调地趋于 $x_*$ 或 $0$。$\eta=\tfrac12$ 时 $1/x'=1/x+x/4$，平方即得。周期轨道：$s\ne0$ 时 $\lvert s_n\rvert$ 严格递增，除非已在 $(\pm1,0)$；$s=0$ 时一维映射递增，没有二周期。乘子在各点直接求导；$(0,\pm x_*)$ 处分母是 $2c$。

**读法。** 门平均之后叶内没有结构，八个槽的问题只剩两个有效的槽，也就是两叶；所以带相干的闭合帧撑到的强度是 $\eta_c(2)=\tfrac12$，不是八个槽的 $\eta_c(8)\approx0.602$。两叶之间，较重的一叶必胜，没有门槛；这是 J.3 的“两个槽之间，对角元大的一定赢”。带相干的闭合帧只在两叶等权时存在，对两叶权重的失衡以乘子 $-1/c$ 失稳：闭合仍是靠换叶的对称守住的，与 [J.3 对称保护一节](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames)一致。正文说只走信道时“趋于 $\tfrac18$ 要求 $a=\tfrac12$”；接上 $\Theta$ 之后，$a=\tfrac12$ 正是闭合帧所在的不变线。

**例（有理，可以手验）。** $\eta=\tfrac38$（$c=\tfrac58$）：$x_*=\tfrac45$，闭合帧的纯度是 $\tfrac{41}{200}$。从正文的两叶首坐标等幅同相的纯态出发（$a=g=\tfrac12$，即 $s=0$、$x=1$），$x$ 依次为 $1,\ \tfrac{80}{89},\ \tfrac{8900}{10421},\dots\to\tfrac45$；只走信道时同一个态的纯度是 $(1+c^{2n})/8\to\tfrac18$。失衡的例子：$\eta$ 任意、$x_0=0$、$s_0=\tfrac15$，$\lvert s\rvert$ 依次为 $\tfrac15,\ \tfrac5{13},\ \tfrac{65}{97},\ \tfrac{6305}{6817},\dots$，对应的 $(1-\lvert s\rvert)/(1+\lvert s\rvert)$ 是 $\tfrac23,\ \tfrac49,\ \tfrac{16}{81},\ \tfrac{256}{6561}$。

## 双叶输出平面的正交对称 {#sec-klein64-output-plane-symmetry-proof}

这里证明 [§39.11.3 的输出平面对称命题](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#prop-ch39-klein64-output-plane-symmetries)。沿用该节的叶分块和坐标列 $(Z,X)$。

写 $B=\bigl(\begin{smallmatrix}Z&X\\X&-Z\end{smallmatrix}\bigr)$，则 $N=(I_8+B\otimes I_4)/8$，纯度为 $(1+Z^2+X^2)/8$。共轭固定中心并保持 Frobenius 范数，故平面作用为有理正交变换。核元素与 $B$ 的两个坐标基矩阵分别张量 $I_4$ 后所得的矩阵交换，先得分块对角，再得两块相等。令 $L=\bigl(\begin{smallmatrix}0&-1\\1&0\end{smallmatrix}\bigr)$、$F=\operatorname{diag}(1,-1)$，并取 $K=L\otimes(L\oplus L)$、$P_\pm=(I_8\pm K)/2$。将有理旋转 $R$ 提升为 $P_++(R\otimes I_4)P_-$，将反射 $F$ 提升为 $F\otimes(F\oplus F)$。$R$ 与 $L$ 交换，因此旋转提升保持群乘法。因为 $B\otimes I_4$ 与 $K$ 反交换，旋转提升把 $B$ 送到 $RB$，即在坐标列上施 $R$。反射提升诱导 $F$，且平方为恒等、共轭旋转提升取逆，故两种提升定义一个群截面。

同一非零半径上的两个有理坐标列 $v,w$ 可用有理旋转连接，其余弦和正弦分别为 $v\cdot w/\|v\|^2$ 和 $\det(v,w)/\|v\|^2$。零半径只含中心。严格保留时，椭圆区域内离中心最远的点只有 $(\pm1,0)$，故保持椭圆的正交作用须保持两条坐标轴。四种变号都保持椭圆，也保持制备亏量 $1-Z^2-(X/r^n)^2$。

令 $W$ 交换两叶，沿用上文由双侧门与 $J(q)=\bar q i$ 生成的带符号载荷群 $G$。双侧门保定向并在两叶施同一变换，穿喉的载荷反定向且伴随换叶，因此八维可逆门恰为 $W^{e(g)}\otimes g$，其中 $e(g)$ 是载荷行列式的符号位。这个嵌入保留 $G$ 的 $576$ 个矩阵，整体相反的矩阵诱导相同的共轭。载荷部分固定 $I_4$，所以两个行列式陪集分别给恒等与 $Z$ 变号，退相干收缩另由信道施加。完整纯度的轨道判据另有本地 Lean 内核核验。群截面、椭圆与原生门作用采用书面证明。[书面原文与本地核验记录](https://gist.github.com/loning/66161d4f118d9eb3afbabf4c2c189c89/90d42e954a9d76ba4321a9fea3d2b104b91878c1)

## 保留标签：二十四个顶点与九个矩阵的方阵 {#保留标签二十四个顶点与本征值的一拍}

**门把二十四胞的顶点互换（手工推导）。** $\pm1,\pm i,\pm j,\pm k,(\pm1\pm i\pm j\pm k)/2$ 这二十四个单位四元数在乘法与共轭下封闭，是二十四胞的顶点；$G_{u,v}$ 把它们映到自身。不计正负号是十二条线：四条轴线（$1,i,j,k$）与八条半整线。$64$ 个 $G_{u,v}$ 两两不同，其中 $32$ 个是带符号的置换矩阵（$u\bar v\in\{\pm1,\pm i,\pm j,\pm k\}$：$u=v$ 的 $8$ 个，加上 $u=\pm iv,\pm jv,\pm kv$ 的各 $8$ 个），其余 $32$ 个的各元都是 $\pm\tfrac12$。从一个轴顶点出发，像是轴顶点的概率是 $\tfrac12$；从一个半整顶点出发，是 $\tfrac14$。所以顶点的类型（轴／半整）自己是一条两个状态的马尔可夫链，平稳分布是 $(\tfrac13,\tfrac23)$。

证明。$T_{u,v}(e_t)=(ue_t\bar u)(u\bar v)$，$ue_t\bar u$ 是带符号的基单位；所以 $u\bar v$ 是基单位时整个门是带符号的置换，否则各元为 $\pm\tfrac12$。$J$ 是带符号的置换，不改变这些，也不改变顶点的类型。对固定的顶点 $h$ 与 $u$，$z=uh$ 是二十四个单位之一；$z\bar v$ 落在轴上当且仅当 $v\in\{\pm e_tz\}$。$z$ 是基单位时这八个元都不在 $S$ 里；$z$ 是半整单位时，$e_tz$ 的实部是 $z$ 的各坐标带符号的 $\pm\tfrac12$，八个元里恰有四个实部为 $+\tfrac12$，落在 $S$ 里。$h$ 是轴顶点时 $uh$ 总是半整的，概率为 $\tfrac48$。$h$ 是半整顶点时，$uh=\pm e_t$ 等价于 $u=\pm e_t\bar h$，八个候选里恰有四个在 $S$ 里，所以八个 $u$ 中恰有四个使 $uh$ 成为基单位，概率为 $\tfrac12\cdot\tfrac48=\tfrac14$。平稳分布由 $\pi=\tfrac12\pi+\tfrac14(1-\pi)$ 解出。

**九个矩阵的方阵（手工推导）。** 把四个坐标 $1,i,j,k$ 记作 $e_1,\dots,e_4$，按 $e_1=e_0\otimes e_0$、$e_2=e_0\otimes e_1$、$e_3=e_1\otimes e_0$、$e_4=e_1\otimes e_1$ 看成两个二维因子的乘积。记 $Z=\operatorname{diag}(1,-1)$，$X$ 同上是交换两个坐标的矩阵，$W=XZ$（实的反对称矩阵）。九个实对称矩阵 $P_{b,k}$ 排成三行三列：

| | 第 1 列 $\{13\mid24\}$ | 第 2 列 $\{12\mid34\}$ | 第 3 列 $\{14\mid23\}$ |
| --- | --- | --- | --- |
| 第 1 行：轴标架 | $I\otimes Z$ | $Z\otimes I$ | $Z\otimes Z$ |
| 第 2 行：偶的半整标架 | $X\otimes I$ | $I\otimes X$ | $X\otimes X$ |
| 第 3 行：奇的半整标架 | $X\otimes Z$ | $Z\otimes X$ | $-W\otimes W$ |

1. 每个 $P_{b,k}$ 平方为 $I$、迹为零；九个两两在迹内积下正交，连同 $I$ 张成全部 $4\times4$ 实对称矩阵（$1+9=10$ 维）。所以叶内的态可以写成 $\tau=\tfrac14\bigl(I+\sum_{b,k}\zeta_{b,k}P_{b,k}\bigr)$，$\zeta_{b,k}=\operatorname{Tr}(\tau P_{b,k})$，纯度是 $(1+\lvert\zeta\rvert^2)/4$，平谱就是 $\zeta=0$。
2. 同一行的三个两两交换，乘积是 $I$，公共本征基正是表头写的那个顶点标架（十二条顶点线组成三个正交标架：轴标架 $\{1,i,j,k\}$，负号个数为偶数的四条半整线，与为奇数的四条；两条半整线正交当且仅当恰有两个符号不同）。同一列的三个两两交换，公共本征基是一个根标架：十二条根线 $(\pm e_a\pm e_b)/\sqrt2$ 即对偶二十四胞的顶点，按把四个坐标分成两对的三种分法组成三个正交标架，列头写的就是那种分法，如第 2 列的 $\{(e_1\pm e_2)/\sqrt2,\ (e_3\pm e_4)/\sqrt2\}$。乘积在前两列是 $I$，在第 3 列是 $-I$。不同行也不同列的两个矩阵反交换。
3. 所以六个标架就是方阵的六条线：一个态在某个标架上对角，当且仅当它的系数只落在那一条线上。每个顶点标架与每个根标架恰好共有一个矩阵，它在根标架的四个向量中的两个上取 $+1$、另两个上取 $-1$。
4. 记 $L_a$、$R_a$ 为四元数 $a$ 的左乘与右乘在坐标 $1,i,j,k$ 下的矩阵（$L_aq=aq$，$R_aq=qa$）。九个矩阵恰是 $\pm L_aR_{a'}$（$a,a'\in\{i,j,k\}$）：第 1 行依次是 $-L_jR_j,\ -L_iR_i,\ -L_kR_k$，第 2 行是 $-L_iR_k,\ -L_kR_j,\ -L_jR_i$，第 3 行是 $L_kR_i,\ L_jR_k,\ -L_iR_j$。把一条线读成“右指标 $a'$ 对应左指标 $a$”，它就是 $\{i,j,k\}$ 的一个置换：三行是三个偶置换（恒等与两个三轮换），三列是三个奇置换（三个对换）。门的两半各管一个指标：$T_{u,v}=L_uR_{\bar v}$ 把 $L_aR_{a'}$ 共轭成 $L_{ua\bar u}R_{va'\bar v}$，$u$ 只转左指标，$v$ 只转右指标；$J$ 把左右对调，$JL_iJ^{\!\top}=-R_i$，$JL_jJ^{\!\top}=R_j$，$JL_kJ^{\!\top}=R_k$，$JR_aJ^{\!\top}=-L_a$。$S$ 的八个元素在 $\{i,j,k\}$ 上是绕四条体对角线的八个三阶转动，带符号地轮换三个指标，所以 $u$、$v$ 不改变置换的奇偶，$J$ 把置换换成它的逆：这就是下面枚举里的“行换成行、列换成列”。按左右指标把九个系数排成 $3\times3$ 矩阵，平方归一就成了带余子式的闭式，见 [J.5.3](appendix-j-s05-s03-klein64-closed-families.md#sec-klein64-closed-families)；经过左乘与右乘给出的同构 $\mathbb R^4\otimes\mathbb C\cong\mathbb C^2\otimes\mathbb C^2$，九个矩阵都是两个旋量上的两体关联，这个 $3\times3$ 矩阵就是关联矩阵（[J.5.12](appendix-j-s05-s12-klein64-two-spinors.md#sec-klein64-two-spinors)）。

证明。$X^2=Z^2=I$，$W^2=-I$，$XZ=-ZX$；两个张量积交换还是反交换，看两个因子里反交换的有几对（偶数对交换，奇数对反交换），各项逐一核对即得第 2 条的交换关系；乘积如 $(X\otimes Z)(Z\otimes X)(-W\otimes W)=-(XZW)\otimes(ZXW)=-(-I)\otimes I=I$，$(Z\otimes Z)(X\otimes X)(-W\otimes W)=-(ZXW)\otimes(ZXW)=-I$。反交换的两个矩阵乘积的迹为零；同一条线上的两个矩阵的乘积是那条线上的第三个，迹也为零：这就是正交性。交换的三个矩阵各有两个 $+1$、两个 $-1$ 的本征值，乘积为 $\pm I$，公共本征基各向量上的三个本征值由此确定，直接写出即是表头的标架。第 4 条逐项相乘核对；$L$ 与 $R$ 交换，$L_a^2=R_a^2=-I$，$a\ne b$ 时 $L_a$ 与 $L_b$ 反交换、$R_a$ 与 $R_b$ 也反交换，所以 $L_aR_{a'}$ 与 $L_bR_{b'}$ 交换当且仅当两个指标都相同或都不同，两两交换的三元组恰是 $\{i,j,k\}$ 的六个置换，与第 2 条一致。$J=R_iC$（$C$ 是四元数共轭），$CL_xC=R_{\bar x}$，$CR_xC=L_{\bar x}$，所以 $JL_xJ^{\!\top}=R_{\bar i\bar xi}$、$JR_xJ^{\!\top}=L_{\bar x}$，代入 $x=i,j,k$ 即得那几个符号。

这个方阵是文献中的 Mermin–Peres 方阵（文献结果，不在本书形式化）。出处是 N. D. Mermin，*Simple unified form for the major no-hidden-variables theorems*（1990），[10.1103/PhysRevLett.65.3373](https://doi.org/10.1103/PhysRevLett.65.3373)；同一作者的综述 *Hidden variables and the two theorems of John Bell*（1993）第 V 节把两个自旋上的九个可观测量排成这个方阵（核对的是 [arXiv:1802.10119v1](https://arxiv.org/abs/1802.10119v1)），用的是 $\sigma_x$、$\sigma_y$ 与它们的乘积，把那里的 $\sigma_y$ 改名为 $Z$（两个因子各换一次坐标轴）就是上面的九个实矩阵，其中 $\sigma_z\otimes\sigma_z$ 变成 $Y\otimes Y=-W\otimes W$。十二条顶点线与十二条根线合起来，是 A. Peres，*Two simple proofs of the Kochen-Specker theorem*（1991），[10.1088/0305-4470/24/4/003](https://doi.org/10.1088/0305-4470/24/4/003) 里 $\mathbb R^4$ 中的二十四条射线；M. Waegell 与 P. K. Aravind，*Parity proofs of the Kochen-Specker theorem based on the 24 rays of Peres*（2011），表 1 与“Geometry of the Peres rays”一节（[arXiv:1103.6058v2](https://arxiv.org/abs/1103.6058v2)）把它们列为六组两两交换的可观测量的公共本征态，并指出其中两组各十二条分别是一个二十四胞与它的对偶的顶点。这里只用到对象相同，不用到这些文章的结论。

**门在方阵上的作用（手工推导，枚举）。** 每个门 $G$ 把九个矩阵各自换成带符号的另一个，$GP_{b,k}G^{\!\top}=\pm P_{\hat b,\hat k}$，行换成行、列换成列。$32$ 个半整型的门：三列都不动，轴的那一行与一个半整行对调，另一个半整行不动（两种对调各 $16$ 个）。$32$ 个带符号置换的门：轴的那一行不动，两个半整行对调，三列作三轮换（两个方向各 $16$ 个）。所以门把顶点标架换成顶点标架，把根标架换成根标架；半整型的门把每个根标架映回它自己，带符号置换的门把它换成另外两个根标架之一，各 $16$ 个。

**随动坐标里的一拍（手工推导）。** 设权重全在一叶，记 $\Gamma_n=G_n\cdots G_1$ 为前 $n$ 拍的门之积，$\tilde\tau_n=\Gamma_n^{\!\top}\tau_n\Gamma_n$；它与 $\tau_n$ 的本征值、纯度、离平谱的距离都相同。则

$$
\tilde\tau_n=\Theta\bigl(E_{a_n}(\tilde\tau_{n-1})\bigr),
$$

$E_a$ 是在第 $a$ 行的顶点标架上的去相干（把那个标架下的非对角元乘以 $c$），$a_n$ 是 $\Gamma_n^{-1}$ 把轴标架送到的那一行。

- $a_n$ 是三行上的马尔可夫链：留在原行的概率 $\tfrac12$，换到另外两行各 $\tfrac14$；平稳分布是均匀的。
- $E_a$ 保持第 $a$ 行的三个系数，把另外两行的六个系数乘以 $c$。
- 记 $d_a=1$，$d_{b}=c$（$b\ne a$），$\mu_{b,k}=d_b\zeta_{b,k}$。一拍是

  $$
  \zeta'_{b,k}=\frac{2\bigl(\mu_{b,k}+\mu_{b,k'}\mu_{b,k''}+\epsilon_k\,\mu_{b',k}\mu_{b'',k}\bigr)}{1+\lvert\mu\rvert^2},\qquad \epsilon=(1,1,-1),
  $$

  $\{k,k',k''\}$ 是三列，$\{b,b',b''\}$ 是三行。

证明。$\tau_n=\Theta\bigl(D_\eta(G_n\tau_{n-1}G_n^{\!\top})\bigr)$，$\Theta$ 与正交共轭可交换，所以 $\tilde\tau_n=\Theta\bigl(\Gamma_n^{\!\top}D_\eta(\Gamma_n\tilde\tau_{n-1}\Gamma_n^{\!\top})\Gamma_n\bigr)$，而 $\Gamma_n^{\!\top}D_\eta(\Gamma_n Y\Gamma_n^{\!\top})\Gamma_n$ 是在标架 $\Gamma_n^{-1}\{e_t\}$ 上的去相干。$\Gamma_n^{-1}=\Gamma_{n-1}^{-1}G_n^{-1}$；在 $64$ 个门里，$G^{-1}$ 把轴标架送到轴标架的有 $32$ 个，送到两个半整标架的各 $16$ 个，$\Gamma_{n-1}^{-1}$ 再把轴标架送到 $a_{n-1}$、把两个半整标架一对一地送到另外两行，$G_n$ 又与过去独立：这就是那条链。在一个标架上取对角部分，是向在那个标架上对角的矩阵所成的四维空间的正交投影；这个空间由 $I$ 与第 $a$ 行张成，其余六个矩阵与它正交，所以 $D_\eta=c\,\mathrm{id}+(1-c)\operatorname{diag}$ 保持第 $a$ 行而把其余乘以 $c$。最后，$E_a(\tilde\tau)=\tfrac14(I+\sum\mu_{b,k}P_{b,k})$，平方时 $\sum\mu^2$ 给出 $I$ 的系数，反交换的一对互相抵消，交换的一对同在一条线上，乘积是那条线上的第三个，带那条线的符号；又 $\operatorname{Tr}\bigl(I+\sum\mu P\bigr)^2=4(1+\lvert\mu\rvert^2)$，归一即得。

从一个顶点看，它所在的标架是一行 $b$，它被送到轴顶点当且仅当 $a_n=b$；这条链在“是不是 $b$”上的投影就是上面顶点类型的两状态链。

**六个标架上的本征值（手工推导）。** 系数只在一条线上的态，一拍之后仍只在那条线上：只支在第 $b$ 行（在那个顶点标架上对角）时只有行内项，只支在第 $k$ 列（在那个根标架上对角）时只有列内项。用本征值写，取那个标架的一个向量作标号 $0$，其余三个向量按“与向量 $0$ 只在第 $l$ 个矩阵上同号”标作 $l=1,2,3$（$l$ 沿着那条线走），记三个模

$$
m_l=\lambda_0+\lambda_l-\lambda_{l'}-\lambda_{l''},
$$

它们就是那条线上的三个系数分别乘以向量 $0$ 上的本征值。一拍是 $m'=Q(D\,m)$，

$$
Q_l(\mu)=\frac{2\bigl(\mu_l+\mu_{l'}\mu_{l''}\bigr)}{1+\lvert\mu\rvert^2},
$$

$D$ 由标架与当拍的行定出：顶点标架那一行是当拍的行时 $D=I$，否则 $D=cI$；根标架上 $D$ 恰好不缩当拍那一行的模，另两个乘以 $c$。第 3 列的符号 $\epsilon=-1$ 被向量 $0$ 上三个本征值之积 $-1$ 吸收，所以 $Q$ 对六条线是同一个式子；换一个向量作标号 $0$，只是把两个模变号，$Q$ 对此不变。等价的写法是

$$
\lambda_i'\propto\bigl(c\lambda_i+(1-c)\,\bar\lambda_{[i]}\bigr)^2,
$$

$\bar\lambda_{[i]}$ 是 $\lambda$ 在 $i$ 所在的块里的平均：顶点标架那一行是当拍的行时每个本征值自成一块（不平均），否则四个一块（向 $\tfrac14$ 收缩）；根标架上，当拍那一行的矩阵取同一个本征值的两个向量一块。在原来的坐标里，这就是按像标架的种类分块：像是轴标架、半整标架或根标架。两种写法是同一件事：去相干之后的本征值是 $c\lambda_i+(1-c)\bar\lambda_{[i]}$，它的沃尔什变换就是 $D\,m$，$\Theta$ 把本征值平方再归一，换成模就是 $Q$。

**顶点族：只剩一个极化（手工推导）。** 取 $\tau=(1-p)\,I_4/4+p\,qq^{\!\top}$，$q$ 是顶点，$0\le p\le1$，纯度 $(1+3p^2)/4$。以 $q$ 作标号 $0$，它的三个模都是 $p$，$Q(p,p,p)=\Psi(p)$。所以一拍之后是同样的形式，顶点 $q'=G_{u,v}q$，极化

$$
p'=\Psi(p)\ \ (q'\ \text{是轴顶点}),\qquad p'=\Psi(cp)\ \ (q'\ \text{是半整顶点}),\qquad \Psi(y)=\frac{2y(1+y)}{1+3y^2}.
$$

$\Psi$ 是 J.3 的 $\Phi_4$ 在 $c=1$ 时的样子，$\Psi(cp)=\Phi_4(p)$。$\Psi$ 在 $[0,1]$ 上递增（导数的分子是 $2(1-y)(1+3y)$），$\Psi(y)>y$（$0<y<1$），$1-\Psi(y)=(1-y)^2/(1+3y^2)$。正文双叶模型的初态，第一叶的单位基向量，就在这一族里：轴顶点，$p=1$。另一个化为一维映射的族是“平面族”：一条线上只有一个模 $y$ 不为零，$Q$ 给 $\chi(y)$ 或 $\chi(cy)$，$\chi(y)=2y/(1+y^2)$；它在顶点标架与根标架里都是不变的一族；由带符号置换的对称给出的全部不变族见 [J.5.3](appendix-j-s05-s03-klein64-closed-families.md#sec-klein64-closed-families)。

例（$c=\tfrac12$，可以手验）：从 $p=1$ 的轴顶点出发，下一个顶点是轴顶点（概率 $\tfrac12$）时 $p$ 仍为 $1$，是半整顶点时 $p=\Psi(\tfrac12)=\tfrac67$；从 $p=\tfrac67$ 再走一拍，轴顶点给 $\Psi(\tfrac67)=\tfrac{156}{157}$，半整顶点给 $\Psi(\tfrac37)=\tfrac{15}{19}$。

## 分界 $1-\eta=2^{-3/2}$

分界从哪里来：在平谱附近，一拍近似是 $\zeta'\approx2D_a\zeta$，$D_a$ 把当拍那一行以外的系数乘以 $c$：当拍的那一行的系数乘以 $2$，另两行的乘以 $2c$。记 $\Pi_b(n)$ 为第 $b$ 行前 $n$ 拍的乘子之积；三行的乘子之积每拍恰是 $8c^2$，所以 $\Pi_1\Pi_2\Pi_3(n)=(8c^2)^n$，与门序列无关。链的平稳分布均匀，每一行有 $\tfrac13$ 的时间是当拍的行，所以 $\ln\Pi_b(n)$ 的平均漂移是

$$
\Lambda=\tfrac13\ln2+\tfrac23\ln(2c)=\ln2+\tfrac23\ln c,
$$

$\Lambda<0$ 当且仅当 $8c^2<1$。下面多处用到有限马尔可夫链的强大数律（文献结果）：$\tfrac1n\ln\Pi_b(n)\to\Lambda$ 几乎必然成立，$0<c\le1$。

**结论 3（手工推导）：平谱的一叶经得起哪些扰动。** 在平谱的一叶 $I_4/4$ 处把带标签的一拍线性化，$0<c\le1$。叶内九个方向（迹为零的对称矩阵）上，随机乘积的九个李雅普诺夫指数全等于 $\Lambda=\ln2+\tfrac23\ln c$。跨叶的相干每拍恰乘以 $c$（一阶）；另一叶上的权重是二阶小量。所以丢掉标签时的归宿（二周期）在保留标签时的线性化的指数都为负，当且仅当 $c<2^{-3/2}$；$c=2^{-3/2}$ 时叶内的九个恰为零。

证明。由一拍的式子，$\zeta'=2D_a\zeta+O(\lvert\zeta\rvert^2)$；在随动坐标里线性化是对角的，第 $(b,k)$ 个系数在 $n$ 拍后乘以 $\Pi_b(n)$。随动坐标是正交共轭，不改范数，所以每个系数方向的指数都是 $\lim\tfrac1n\ln\Pi_b(n)=\Lambda$。跨叶：$\rho$ 的跨叶块 $B$ 是一阶小量时，换叶与门把它换成同范数的块 $B'$，$D_\eta$ 乘以 $c$；拍中态的平方的跨叶块到一阶是 $\tfrac14cB'$，迹到一阶是 $\tfrac14$，所以一拍把它换成 $cB'$。另一叶上的块到一阶为零。

**结论 4（手工推导）：分界两侧，一切单叶的态。** 设权重全在一叶。带标签的一拍下：

1. $c<2^{-3/2}$（$\eta>1-\tfrac{\sqrt2}4\approx0.6464$）时，任何态几乎必然落到平谱的一叶：几乎每条门序列都与丢掉标签的归宿相同。
2. $2^{-3/2}\le c\le1$ 时，有只依赖 $c$ 的 $r_c>0$，使任何不是平谱的态（无论起始的行是哪一行）几乎必然有无穷多个 $n$ 满足 $\lvert\zeta(n)\rvert>r_c$；特别地，它几乎必然不趋于平谱。
3. $0<c<1$ 时，几乎必然地：$\tau_n$ 的本征值若收敛，极限只能是平谱。所以 $2^{-3/2}\le c<1$ 时，任何不是平谱的态的本征值几乎必然不收敛：保留标签、在分界处及其上方，除平谱外一拍不在任何态上闭合。
4. 设 $0<c<2\sqrt3-3$（即 $\eta>\eta_c(4)$）。对单叶的初态 $\tau$，记 $\zeta(n;\tau)$ 为从 $\tau$ 出发、沿给定的门序列走 $n$ 拍之后的系数。(i) 对每个起始的行，在一个与初态无关的概率为一的事件上，$\liminf_n\sup_\tau\lvert\zeta(n;\tau)\rvert=0$，上确界取遍一切单叶的初态 $\tau$、沿同一条门序列；特别地，一切态同时满足 $\liminf_n\lvert\zeta(n)\rvert=0$。回到平谱旁的拍还有正的频率：对每个 $\delta>0$，前 $N$ 拍里满足 $\sup_\tau\lvert\zeta(n;\tau)\rvert<\delta$ 的 $n$ 所占的比例，几乎必然在 $N\to\infty$ 时有正的下极限。(ii) 所以 $2^{-3/2}\le c<2\sqrt3-3$ 时，不是平谱的态几乎必然 $0=\liminf_n\lvert\zeta(n)\rvert<r_c\le\limsup_n\lvert\zeta(n)\rvert$：既不趋于平谱，也不与平谱保持正的距离。(iii) 只支在第 $b$ 行（在那个顶点标架上对角）的态，当拍的行不是 $b$ 时 $\lvert\zeta'\rvert\le\frac{c}{2\sqrt3-3}\lvert\zeta\rvert$，是 $b$ 时 $\lvert\zeta'\rvert\le\frac1{2\sqrt3-3}\lvert\zeta\rvert$；第一个常数在 $c\ge(2-\sqrt3)/\sqrt3$ 时不能改小（顶点方向上取等），第二个常数对每个 $c$ 都不能改小（极化为 $(2-\sqrt3)/\sqrt3$ 的顶点族的态取等）。(iv) 门槛是锐利的：$2\sqrt3-3\le c<1$ 时，顶点族里 $p_0\ge x_+$ 的态（$x_+$ 见结论 5）对每一条门序列都有 $\lvert\zeta(n)\rvert=\sqrt3\,p_n\ge\sqrt3\,x_+>0$（结论 5 第 3 条；$c=2\sqrt3-3$ 时 $x_+=\tfrac13$ 是重根），所以对每一条门序列都有 $\inf_n\sup_\tau\lvert\zeta(n;\tau)\rvert\ge\sqrt3\,x_+$。于是在 $0<c<1$ 上恰好二分：$c<2\sqrt3-3$ 时几乎必然 $\liminf_n\sup_\tau\lvert\zeta(n;\tau)\rvert=0$，$c\ge2\sqrt3-3$ 时对每一条门序列 $\inf_n\sup_\tau\lvert\zeta(n;\tau)\rvert>0$。$2\sqrt3-3=1-\eta_c(4)$ 正是 J.3 四个槽上等幅闭合帧出现的强度。

$c=0$ 时，第一拍之后只剩当拍那一行的系数，此后第一次换行就是平谱（$E_{a'}$ 把其余两行全部抹去）。分界本身属于上侧：$c=2^{-3/2}$ 时，由第 2、3 条，任何不是平谱的单叶的态的本征值几乎必然不收敛。所以分界两侧的二分是完整的：$c<2^{-3/2}$ 时一切单叶的态几乎必然落到平谱，$c\ge2^{-3/2}$ 时不是平谱的单叶的态几乎必然不落到平谱；根标架正区的态（结论 6）在分界处对每一条门序列都不趋于平谱，比几乎必然更强。不趋于平谱不等于与平谱保持正的距离：$c<2\sqrt3-3$ 时这样的态又几乎必然无穷多次任意接近平谱，而且是一切态同时（第 4 条 (i)、(ii)）；$2\sqrt3-3\le c\le\tfrac12$ 时根标架正区里的每个态也几乎必然无穷多次任意接近平谱（对每个初态各自成立）（[J.5.8](appendix-j-s05-s08-klein64-root-low-retention.md#sec-klein64-root-low-retention)）。三个门槛各管一件事：$2^{-3/2}$ 处 $\Lambda=0$；$2\sqrt3-3$ 处顶点族的等幅闭合帧出现，此后顶点族里有态对每一条门序列与平谱保持正的距离（第 4 条 (iv)）；$\tfrac12$ 对平面族与量子比特族起同样的作用：$c>\tfrac12$ 时半径不小于 $x_*$ 的态对每一条门序列保持如此，$c\le\tfrac12$ 时下极限几乎必然为零（[J.5.3](appendix-j-s05-s03-klein64-closed-families.md#sec-klein64-closed-families)「量子比特族」一节第 4、5 条），对一切态也是它分开两种情形：$c>\tfrac12$ 时每个不是平谱的态对每一条门序列都有 $\liminf_n\lvert\zeta(n)\rvert\ge z_\circ(c)$，$z_\circ(c)=\bigl(\sqrt{c^2+6c-3}-c\bigr)/(\sqrt3\,c)>0$ 不能改大，$c\le\tfrac12$ 时有不是平谱的态沿某条门序列趋于平谱（[J.5.9](appendix-j-s05-s09-klein64-flat-neighborhood.md#sec-klein64-flat-neighborhood) 结论三、四）；分界处根标架上的平面族几乎必然无穷多次任意接近平谱，又无穷多次任意接近 $y=1$（[J.5.5](appendix-j-s05-s05-klein64-root-basin.md#sec-klein64-root-basin)「保留率低于 0.55 时的根标架」第 5 条），而它与一切只支在一行上的态一样，离开平谱任何固定距离的拍所占的份额几乎必然趋于零（J.5.9 结论八）。第 3 条里的 $c<1$ 不能去掉：$c=1$ 时没有去相干，随动坐标里一拍就是 $\tau\mapsto\tau^2/\operatorname{Tr}\tau^2$，纯态不动，其余的态的本征值收敛到最大本征值所在本征空间上的平谱；不是平谱的态，本征值收敛，极限却不是平谱。

证明。第 1 条，$0<c<2^{-3/2}$，分三步。

(i) 局部：从平谱附近出发，以不小于 $\tfrac12$ 的概率落定。记 $v_{b,k}=\lvert\zeta_{b,k}\rvert$，$h_{b,k}(n)=v_{b,k}(n)/\Pi_b(n)$，$H_n=\max_{b,k}h_{b,k}(n)$。一拍的式子的分母不小于 $1$，所以

$$
v'_{b,k}\le2\bigl(d_bv_{b,k}+d_b^2v_{b,k'}v_{b,k''}+d_{b'}d_{b''}v_{b',k}v_{b'',k}\bigr).
$$

除以 $\Pi_b(n+1)=2d_b\Pi_b(n)$，用 $d_b\le1$、$d_{b'}d_{b''}\le d_b$ 与 $\Pi_{b'}\Pi_{b''}=(8c^2)^n/\Pi_b$，得

$$
h_{b,k}(n+1)\le h_{b,k}(n)+H_n^2\,\beta_n,\qquad \beta_n=\max_b\Bigl(\Pi_b(n)+\frac{(8c^2)^n}{\Pi_b(n)^2}\Bigr).
$$

由强大数律，$\tfrac1n\ln\beta_n\to\Lambda<0$，所以 $\bar\beta=\sum_n\beta_n<\infty$ 几乎必然。若 $4H_0\bar\beta\le1$，归纳得 $H_n\le2H_0$ 对一切 $n$ 成立：$H_{n+1}\le H_0+\sum_{j\le n}H_j^2\beta_j\le H_0+4H_0^2\bar\beta$。于是 $v_{b,k}(n)\le2H_0\Pi_b(n)\to0$。三行在链下地位对称，$\bar\beta$ 的分布与起始的行无关；取 $\beta_*$ 使 $\Pr(\bar\beta\le\beta_*)\ge\tfrac12$，则 $\max\lvert\zeta\rvert\le1/(4\beta_*)$ 的态以不小于 $\tfrac12$ 的概率落定。

(ii) 整体：从任何态出发，有一条有限的行序列把它送进上面的小球。先让同一行 $a$ 连续出现 $N$ 拍：在第 $a$ 行的顶点标架里，这就是四个槽上的 J.3 的一拍 $T_\eta$（补零即嵌进八个槽），由 [J.3 收敛一节](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames)，每条轨道收敛到单独一个闭合帧。$c<2\sqrt3-3$（即 $\eta>\eta_c(4)$）时，四个槽上没有带相干的闭合帧：J.3「闭合帧长什么样」里，大小为 $m$、$\lambda_+$ 重数为 $k$ 的块由二次式 $k\mu^2-m\mu+(m-k)\eta^2/c^2=0$ 定出，它有实根当且仅当

$$
c^2\ge4\eta^2\,\frac km\Bigl(1-\frac km\Bigr);
$$

$m\le4$、$1\le k<m$ 时右边至少是 $\tfrac34\eta^2$（$m=4$、$k=1$ 取到），所以需要 $c\ge\tfrac{\sqrt3}2(1-c)$，即 $c\ge2\sqrt3-3$。于是极限只有平谱的块，是那个标架上对角、在若干个槽上等权的态。再让另一行 $a'$ 连续出现 $K$ 拍：在标架 $a$ 上对角的态，系数只在第 $a$ 行，每拍是 $Q(c\,m)$，即本征值 $\lambda_i'\propto\bigl(c\lambda_i+\tfrac{1-c}4\bigr)^2$。记 $f(t)=\bigl(ct+\tfrac{1-c}4\bigr)^2$，$p=(4\lambda_{\max}-1)/3$。$f$ 递增，最大的本征值的像仍最大；$f$ 凸，琴生不等式给 $\sum_{j\ne\max}f(\lambda_j)\ge3f\bigl(\tfrac{1-\lambda_{\max}}3\bigr)$，所以 $p'\le\Psi(cp)=\Phi_4(p)$，等号恰在顶点族上取到。$\Phi_4$ 递增，$K$ 拍之后 $p\le\Phi_4^K(1)$，而 $\eta>\eta_c(4)$ 时 $\Phi_4(y)<y$ 在 $(0,1]$ 上成立，$\Phi_4^K(1)\to0$（J.3 临界强度一节）。$K$ 拍的映射连续，所以那个极限的一个邻域被送进小球；再取 $N$ 使 $N$ 拍之后落在这个邻域里，且对初态的一个邻域也如此。态空间是紧的，所以有限条这样的序列就够；在任何时刻，给定此前的历史，接下来走其中适用的那一条的条件概率至少是 $4^{-(N+K)}$，它们有共同的正下界 $\gamma$。

(iii) 任何时刻，给定此前的历史，落定的条件概率不小于 $\gamma/2$；由莱维零一律（文献结果），落定的概率是一。

第 2 条。$c>0$ 时不是平谱的态一拍之后仍不是平谱（$E_a(\tau)=I/4$ 推出 $\tau=I/4$，$\Theta(R)=I/4$ 推出 $R\propto I$）。先给 $2^{-3/2}<c\le1$ 时每 $N$ 拍看一次的证明（结论 8 第 6 条用到其中的漂移 $\delta_0$），再给对整个闭区间成立、并给出 $r_c$ 的证明。一拍是 $\zeta'=2D_a\zeta+O(\lvert\zeta\rvert^2)$，$N$ 拍是 $A^{(N)}\zeta+O(\lvert\zeta\rvert^2)$，$A^{(N)}$ 把第 $b$ 行乘以 $\Pi_b(N)$，余项的常数对有限多条长为 $N$ 的行序列一致。记 $\varphi_b=\lvert\zeta_b\rvert^2/\lvert\zeta\rvert^2$ 为第 $b$ 行所占的份额，对数是凹的，所以

$$
\ln\frac{\lvert A^{(N)}\zeta\rvert}{\lvert\zeta\rvert}=\tfrac12\ln\sum_b\varphi_b\,\Pi_b(N)^2\ \ge\ \sum_b\varphi_b\ln\Pi_b(N).
$$

链的转移矩阵是 $\tfrac14(I+J_3)$，第二个本征值是 $\tfrac14$；从任何一行出发，第 $j$ 拍是第 $b$ 行的概率是 $\tfrac13+\tfrac23\cdot4^{-j}$（$b$ 是起始的行）或 $\tfrac13-\tfrac13\cdot4^{-j}$（否则），不小于 $\tfrac13(1-4^{-j})$，所以 $N$ 拍里第 $b$ 行当拍的期望次数不小于 $\tfrac N3-\tfrac19$，

$$
\mathbb E\ln\Pi_b(N)\ \ge\ N\Lambda-\tfrac19\ln\tfrac1c ,
$$

无论从哪一行出发。取 $N$ 使 $\delta_0=N\Lambda-\tfrac19\ln\tfrac1c>0$。又 $\lvert A^{(N)}\zeta\rvert\ge(2c)^N\lvert\zeta\rvert$，余项相对于它是 $O(\lvert\zeta\rvert)$，所以有 $r_0>0$，使 $\lvert\zeta(n)\rvert\le r_0$ 时，给定此前的历史，$\ln\lvert\zeta(n+N)\rvert-\ln\lvert\zeta(n)\rvert$ 的条件期望不小于 $\tfrac12\delta_0$，且这个增量的绝对值不超过一个常数。固定 $n_0$，每隔 $N$ 拍看一次，令 $Y_j=\ln\lvert\zeta(n_0+jN)\rvert$，直到第一次 $\lvert\zeta\rvert>r_0$ 为止，此后令 $Y_{j+1}=Y_j+\tfrac12\delta_0$。$Y_j$ 的增量有界，条件期望不小于 $\tfrac12\delta_0$；减去条件期望之后是有界增量的鞅差，由它的强大数律（文献结果），$Y_j/j$ 的下极限不小于 $\tfrac12\delta_0$，$Y_j\to+\infty$ 几乎必然。在“从 $n_0$ 起一直有 $\lvert\zeta\rvert\le r_0$”的事件上 $Y_j\le\ln r_0$，所以这个事件的概率是零。趋于平谱的轨道必在某个 $n_0$ 之后一直留在 $\lvert\zeta\rvert\le r_0$ 里，对 $n_0$ 取可数并，它的概率是零。

闭区间上的证明，$2^{-3/2}\le c\le1$。分界处 $\Lambda=0$，上面的 $\delta_0$ 不再为正：$\ln\lvert\zeta\rvert$ 的线性漂移只是非负，而非线性余项可以为负，要靠加在对数上的一个正项的严格增益来补；$c>2^{-3/2}$ 时也可以取 $K_3=0$、不用下面的第三步，$\Lambda>0$ 已经压过余项。记 $\zeta_b$ 为第 $b$ 行的三个系数，$d_b^{(a')}$ 为当拍是第 $a'$ 行时的 $d_b$，$[\cdot]$ 在条件成立时为 $1$、否则为 $0$；$a$ 是当拍的行，对下一拍的行 $a'$ 按链的转移概率取平均，记作 $\mathbb E^{(a)}f=\tfrac12f(a)+\tfrac14\sum_{a'\ne a}f(a')$（与结论 8 证明里的去相干 $\mathbb E_a$ 无关）。以 $a$ 定义加权范数

$$
\lVert\zeta\rVert_a^2=\lvert\zeta\rvert^2+\bigl(c^{-2/3}-1\bigr)\lvert\zeta_a\rvert^2 ,
$$

即当拍那一行的权重是 $c^{-2/3}$、另两行是 $1$，$\lvert\zeta\rvert\le\lVert\zeta\rVert_a\le c^{-1/3}\lvert\zeta\rvert$。分六步。

第一步（泊松方程）。记 $\delta_b(a,a')=\ln\bigl(2d_b^{(a')}\bigr)-\tfrac13\bigl([b=a']-[b=a]\bigr)\ln c$，则对每一行 $b$ 与每个 $a$ 都有 $\mathbb E^{(a)}\delta_b(a,\cdot)=\Lambda$：$a=b$ 时左边是 $\tfrac12\ln2+\tfrac12\bigl(\ln2c+\tfrac13\ln c\bigr)$，$a\ne b$ 时是 $\tfrac34\ln2c+\tfrac14\bigl(\ln2-\tfrac13\ln c\bigr)$，都等于 $\ln2+\tfrac23\ln c$。也就是说，在线性化的一拍下，$\ln\lvert\zeta_b(n)\rvert-\tfrac13[b=a_n]\ln c-n\Lambda$ 对每一个不为零的行都是鞅。

第二步（琴生）。$\ln\lVert\zeta\rVert_a=\tfrac12\ln\sum_be^{2t_b}$，$t_b=\ln\lvert\zeta_b\rvert-\tfrac13[b=a]\ln c$，只对不为零的行求和，右边是 $(t_b)$ 的凸函数；线性化的一拍 $\zeta\mapsto2D_{a'}\zeta$ 把每个 $t_b$ 换成 $t_b+\delta_b(a,a')$，为零的行仍为零。所以由琴生不等式与第一步，$\Delta_{a\to a'}=\ln\bigl(\lVert2D_{a'}\zeta\rVert_{a'}/\lVert\zeta\rVert_a\bigr)$ 满足 $\mathbb E^{(a)}\Delta_{a\to\cdot}\ge\tfrac12\ln\sum_be^{2(t_b+\Lambda)}-\tfrac12\ln\sum_be^{2t_b}=\Lambda\ge0$。用上面的份额 $\varphi_b$ 写出来，

$$
\Delta_{a\to a'}=\tfrac12\ln\frac{4c^2+4\bigl(c^{-2/3}-c^2\bigr)\varphi_{a'}}{1+\bigl(c^{-2/3}-1\bigr)\varphi_a}.
$$

第三步（严格增益）。$c<1$ 时 $c^{-2/3}>c^2$，分母与 $a'$ 无关，$\Delta_{a\to a'}$ 随 $\varphi_{a'}$ 严格递增，所以三个 $\Delta_{a\to a'}$ 相同只在 $\varphi=(\tfrac13,\tfrac13,\tfrac13)$ 时发生，那时它们都等于 $\tfrac12\ln\bigl((8c^2+4c^{-2/3})/(c^{-2/3}+2)\bigr)>0$；$c=1$ 时 $\Delta_{a\to a'}\equiv\ln2$。所以三个值不全为零，而每一行在下一拍当拍的概率至少是 $\tfrac14$，$\mathbb E^{(a)}\Delta_{a\to\cdot}^2>0$；它是 $(\varphi,a)$ 的连续函数，$\varphi$ 跑遍单形、$a$ 跑遍三行，有正的最小值 $\gamma_0$。分子在 $4c^2$ 与 $4c^{-2/3}$ 之间，分母在 $1$ 与 $c^{-2/3}$ 之间，所以 $\lvert\Delta_{a\to a'}\rvert\le\Delta_{\max}=\tfrac12\max\bigl\{\ln(4c^{-2/3}),\ \ln(\tfrac14c^{-8/3})\bigr\}$。由 $e^y\ge1+y+\tfrac12y^2e^{-\lvert y\rvert}$ 与 $\mathbb E^{(a)}\Delta_{a\to\cdot}\ge0$，$\mathbb E^{(a)}e^{\Delta_{a\to\cdot}}\ge1+\gamma_1$，$\gamma_1=\tfrac12\gamma_0e^{-\Delta_{\max}}$。

第四步（非线性余项）。一拍的分子里的二次项 $\mu_{b,k'}\mu_{b,k''}+\epsilon_k\mu_{b',k}\mu_{b'',k}$ 组成的九维向量，范数不超过 $\tfrac2{\sqrt3}\lvert\mu\rvert^2$：行内那一项的平方对一行的三列求和，是三个数 $\mu_{b,k}^2$ 的两两乘积之和，不超过它们的和的平方的三分之一，再对三行求和不超过 $\tfrac13\lvert\mu\rvert^4$；列内那一项同样，两部分用一次 $(s+t)^2\le2s^2+2t^2$。$\zeta'-2D_{a'}\zeta$ 是二次项减去 $\mu\lvert\mu\rvert^2$ 再乘以 $2/(1+\lvert\mu\rvert^2)$，而 $\lvert\mu\rvert\le\lvert\zeta\rvert$，所以 $\lvert\zeta\rvert\le1$ 时 $\lvert\zeta'-2D_{a'}\zeta\rvert\le K_1\lvert\zeta\rvert^2$，$K_1=\tfrac4{\sqrt3}+2$。又 $\lVert2D_{a'}\zeta\rVert_{a'}\ge2c\lvert\zeta\rvert$，加权范数至多是欧氏范数的 $c^{-1/3}$ 倍，所以 $\lVert\zeta'\rVert_{a'}\ge\lVert2D_{a'}\zeta\rVert_{a'}\bigl(1-K_2\lvert\zeta\rvert\bigr)$，$K_2=K_1/(2c^{4/3})$；$\lvert\zeta\rvert\le1/(2K_2)$（它小于 $1$）时 $\ln\lVert\zeta'\rVert_{a'}\ge\ln\lVert2D_{a'}\zeta\rVert_{a'}-2K_2\lvert\zeta\rvert$。

第五步（漂移）。令 $\mathcal J(\zeta,a)=\ln\lVert\zeta\rVert_a+K_3\lVert\zeta\rVert_a$，$K_3=4K_2/\gamma_1$，$\hat r_c=\min\bigl\{\gamma_1/\bigl(4K_2(1+\gamma_1)\bigr),\ 1/(2K_2)\bigr\}$，$\zeta'$ 为当拍是第 $a'$ 行时的一拍。$0<\lVert\zeta\rVert_a\le\hat r_c$ 时，由第二至第四步，

$$
\mathbb E^{(a)}\mathcal J(\zeta',\cdot)-\mathcal J(\zeta,a)\ \ge\ \Lambda-2K_2\lvert\zeta\rvert+K_3\lVert\zeta\rVert_a\bigl[(1+\gamma_1)\bigl(1-K_2\lvert\zeta\rvert\bigr)-1\bigr]\ \ge\ K_2\lVert\zeta\rVert_a ,
$$

因为方括号不小于 $\gamma_1-K_2(1+\gamma_1)\hat r_c\ge\tfrac34\gamma_1$，$K_3\cdot\tfrac34\gamma_1=3K_2$，又 $\Lambda\ge0$、$\lvert\zeta\rvert\le\lVert\zeta\rVert_a$。这一拍里 $\mathcal J$ 的增量有界：$\lVert\zeta'\rVert_{a'}$ 夹在 $c^{4/3}\lVert\zeta\rVert_a$ 与 $3c^{-1/3}\lVert\zeta\rVert_a$ 之间（下界由第四步与 $1-K_2\lvert\zeta\rvert\ge\tfrac12$；上界由 $\lvert\zeta'\rvert\le2\lvert\zeta\rvert+K_1\lvert\zeta\rvert^2\le3\lvert\zeta\rvert$），所以 $\ln$ 与 $K_3\lVert\cdot\rVert$ 两项的增量都有界。

第六步（停时与鞅的二分）。由第 2 条证明的第一句，不是平谱的态的 $\zeta(n)$ 永不为零，$\mathcal J$ 沿轨道有限。固定 $n_0$，令 $\hat n$ 为第一个使 $\lVert\zeta(n)\rVert_{a_n}>\hat r_c$ 的 $n\ge n_0$（没有就记 $\hat n=\infty$），$\mathcal J_n=\mathcal J\bigl(\zeta(\min\{n,\hat n\}),a_{\min\{n,\hat n\}}\bigr)$（$n\ge n_0$）。给定此前的门历史，下一拍的行按 $\mathbb E^{(a_n)}$ 的权重分布（「随动坐标里的一拍」），所以由第五步，$\mathcal J_n$ 是增量有界的下鞅（$\mathcal J_{n_0}$ 只取有限多个有限值，可积）。由杜布分解，$\mathcal J_n=\mathfrak Z_n+(\mathcal J_n-\mathfrak Z_n)$，$\mathfrak Z_n$ 是鞅，$\mathcal J_n-\mathfrak Z_n$ 可料、不减、在 $n_0$ 处为零，它的增量是 $\mathcal J_n$ 的增量的条件期望，有界，所以 $\mathfrak Z_n$ 的增量也有界。增量有界的鞅几乎必然二者必居其一：收敛到有限的极限，或上极限为 $+\infty$、下极限为 $-\infty$（文献结果，未在本书形式化：R. Durrett，*Probability: Theory and Examples*，第 5 版（2019），[10.1017/9781108591034](https://doi.org/10.1017/9781108591034)，鞅一章“Examples”一节里关于有界增量的那一条定理，内容是：若鞅 $X_n$ 的增量一致有界，则“$\lim_nX_n$ 存在且有限”与“$\limsup_nX_n=+\infty$ 且 $\liminf_nX_n=-\infty$”两个事件之并的概率是一；它唯一的前提是增量一致有界，$\mathfrak Z_n$ 满足）。在 $\{\hat n=\infty\}$ 上 $\mathcal J_n\le\ln\hat r_c+K_3\hat r_c$，所以 $\mathfrak Z_n\le\mathcal J_n$ 有上界，只能收敛；于是 $\mathcal J_n-\mathfrak Z_n$ 有上界，它不减，收敛到有限的极限，$\mathcal J_n$ 也收敛到有限的极限。但在这个事件上 $\mathcal J_n-\mathfrak Z_n\ge K_2\sum_{n_0\le j<n}\lVert\zeta(j)\rVert_{a_j}$，所以 $\lVert\zeta(n)\rVert_{a_n}\to0$，$\mathcal J_n\to-\infty$，矛盾。故 $\Pr(\hat n=\infty)=0$。对 $n_0$ 取可数并：几乎必然有无穷多个 $n$ 使 $\lVert\zeta(n)\rVert_{a_n}>\hat r_c$，从而 $\lvert\zeta(n)\rvert>r_c=c^{1/3}\hat r_c$。$r_c$ 只依赖 $c$，$c=2^{-3/2}$ 时约为 $5.7\times10^{-4}$（数值见「一般的初态」一节），最好的值没有估计。

第 3 条，$0<c<1$。记 $F_a=\Theta\circ E_a$ 为随动坐标里第 $a$ 行当拍的一拍（$\operatorname{Tr}R^2\ge\tfrac14$，所以 $F_a$ 连续），$r_a=\sum_k\zeta_{a,k}^2$ 为第 $a$ 行的系数平方和，$\Omega$ 为 $(\tilde\tau_n,a_n)$ 的极限点全体，它是闭集。分四步。

(a) 几乎必然地，$(\tau^*,a)\in\Omega$ 推出 $(F_{a'}\tau^*,a')\in\Omega$，$a'=1,2,3$。取态空间的一组可数开集基。对基里的每个 $U$ 与每对 $(a,a')$：在 $(\tilde\tau_n,a_n)\in U\times\{a\}$ 的每一拍，给定此前的历史，$a_{n+1}=a'$ 的条件概率不小于 $\tfrac14$，所以由莱维零一律（用法同结论 5 的证明），前者无穷多次发生时，“前者发生且紧接着 $a_{n+1}=a'$”也几乎必然无穷多次发生。这是可数多个几乎必然事件，取它们的交。在交上，给定 $F_{a'}\tau^*$ 的一个邻域 $V$，由连续性取基里含 $\tau^*$ 的 $U$ 使 $F_{a'}(U)\subset V$；$(\tilde\tau_n,a_n)$ 无穷多次落在 $U\times\{a\}$，紧接其后 $\tilde\tau_{n+1}=F_{a'}\tilde\tau_n\in V$、$a_{n+1}=a'$ 也无穷多次。

(b) 设本征值（按大小排列）收敛到 $\lambda^*$，则 $\Omega$ 里每个态的本征值都是 $\lambda^*$，并且三行的系数平方和相等。对 $(\tau^*,a)\in\Omega$ 与每个 $a'$，由 (a)，$F_{a'}\tau^*$ 的本征值是 $\lambda^*$；$E_{a'}\tau^*$ 半正定、迹为一，$\Theta$ 把本征值平方再归一，所以 $E_{a'}\tau^*$ 的本征值是 $\sqrt{\lambda^*_i}/\sum_j\sqrt{\lambda^*_j}$，由 $\lambda^*$ 唯一定出，$\operatorname{Tr}(E_{a'}\tau^*)^2$ 对三行相同。而 $\operatorname{Tr}(E_{a'}\tau)^2=\tfrac14\bigl(1+c^2\lvert\zeta\rvert^2+(1-c^2)r_{a'}\bigr)$，$c<1$，所以 $r_1=r_2=r_3=\tfrac13\lvert\zeta\rvert^2$。

(c) 取 $(\tau^*,a)\in\Omega$。由 (a)，$(F_a^N\tau^*,a)\in\Omega$ 对一切 $N$ 成立。$F_a$ 在第 $a$ 行的顶点标架里是四个槽上的 J.3 的一拍，由 J.3 收敛一节，$F_a^N\tau^*$ 收敛到一个四槽闭合帧 $\nu$；$\Omega$ 是闭的，$(\nu,a)\in\Omega$。于是 $\nu$ 的本征值是 $\lambda^*$，三行的系数平方和相等，并且 $b\ne a$ 时 $F_b\nu$ 的本征值也是 $\lambda^*$。

(d) 这样的 $\nu$ 只能是平谱，所以 $\lambda^*$ 是平谱。先证 $\nu$ 满秩。由 J.3「闭合帧长什么样」，带相干的块 $\lambda_->0$，平谱块与单点块的对角元为正，所以 $\nu$ 的核恰由对角元为零的槽张成。$b\ne a$ 时两个顶点标架互相无偏：第 $b$ 行标架的每个向量 $f$ 在第 $a$ 行标架下的四个坐标的绝对值都是 $\tfrac12$，不落在若干个槽张成的真子空间里，所以 $f^{\!\top}\nu f>0$。于是 $E_b\nu=c\nu+(1-c)\operatorname{diag}_b\nu\ge(1-c)\operatorname{diag}_b\nu$ 正定（$\operatorname{diag}_b$ 是在第 $b$ 行的标架上取对角部分），$F_b\nu$ 也正定；它与 $\nu$ 本征值相同，所以 $\nu$ 满秩。再在第 $a$ 行的标架里写 $\nu$ 的矩阵元：$\sum_i\nu_{ii}^2=\tfrac14(1+r_a)$，$\operatorname{Tr}\nu^2=\tfrac14(1+\lvert\zeta\rvert^2)$，$\lvert\zeta\rvert^2=3r_a$，再用 $4\sum_ix_i^2-\bigl(\sum_ix_i\bigr)^2=\sum_{i<j}(x_i-x_j)^2$，三行相等化为

$$
\sum_{i<j}(\nu_{ii}-\nu_{jj})^2=4\sum_{i<j}\nu_{ij}^2 .
$$

由 J.3，对角元不同的两个槽之间没有相干，所以左边只含对角元不同的槽对，右边只含对角元相同的槽对。按 J.3 的分类，满秩的四槽闭合帧只有下面几型（平谱块与单点块的对角元都等于 J.3 的归一常数，彼此相同；两个带相干的两槽块的对角元也相同，因为二次式的两个根给出的块只是 $\lambda_\pm$ 对调）：四个对角元都相同；一个带相干的两槽块加两个单槽；一个带相干的三槽块（$\lambda_+$ 的重数 $k=1$ 或 $2$）加一个单槽。第一型左边为零，于是右边为零，$\nu=I_4/4$。其余三型，以带相干的块的对角元为单位，记 $\varkappa=\eta^2/c^2$，$\mu=1+w$，$w>0$（$\lambda_+$ 大于块的对角元），单槽的对角元是 $Z=(c\mu+\eta)^2/\mu$。

- 两槽块：$w^2=1-\varkappa$，块的非对角元的平方是 $1-\varkappa$，$Z=2c$；等式是 $4(1-2c)^2=4(1-\varkappa)=4(2c-1)/c^2$，即 $(2c-1)(c-1)(2c^2+c+1)=0$，在 $0<c<1$ 里只有 $c=\tfrac12$，那时 $\varkappa=1$、$w=0$，矛盾。
- 三槽块，$k=1$：$w^2-w=2(1-\varkappa)$，块里每对槽的非对角元的平方是 $w^2/4$，$Z=2c+\tfrac12c^2w$；等式是 $3(1-Z)^2=3w^2$。$1-Z=w$ 给出 $w=2(1-2c)/(2+c^2)$，代回得 $(2c-1)(c^3-c^2-1)=0$；$1-Z=-w$ 给出 $w=2(2c-1)/(2-c^2)$，代回得 $(2c-1)(c-1)(c^2+c+1)=0$。
- 三槽块，$k=2$：$2w^2+w=1-\varkappa$，每对槽的非对角元的平方是 $w^2$，$Z=2c-c^2w$；等式是 $3(1-Z)^2=12w^2$。$1-Z=2w$ 给出 $w=(1-2c)/(2-c^2)$，代回得 $(2c-1)(c-1)(c^2+c+1)=0$；$1-Z=-2w$ 给出 $w=(2c-1)/(2+c^2)$，代回得 $(2c-1)(c^3-c^2-1)=0$。

$c^3-c^2-1$ 在 $(0,1)$ 上为负，所以后两型在 $0<c<1$ 里只剩 $c=\tfrac12$，那时 $w=0$，矛盾。所以本征值收敛时极限是平谱；$2^{-3/2}\le c<1$ 时再用第 2 条。满秩一步不能省：$c=\tfrac12$ 时，三个槽上 $\tfrac13\bigl(\tfrac12I_3+\tfrac12J_3\bigr)$、第四个槽为空的态（本征值 $\tfrac23,\tfrac16,\tfrac16,0$）是闭合帧，三行的系数平方和也恰好相等，它由满秩一步排除。

第 4 条。先证 (iii)。系数只在第 $a$ 行的态（在第 $a$ 行的顶点标架上对角的态）组成的族对每个 $F_b$ 不变（列内那一项要两行都不为零）。$b\ne a$ 时 $\mu=c\zeta$ 只在第 $a$ 行，$\zeta'$ 的分子里只剩 $\mu$ 与行内那一项，后者的范数不超过 $\lvert\mu\rvert^2/\sqrt3$（第 2 条闭区间上的证明第四步），所以 $\lvert\zeta'\rvert\le2\lvert\mu\rvert(1+\lvert\mu\rvert/\sqrt3)/(1+\lvert\mu\rvert^2)$。$z\mapsto(1+z/\sqrt3)/(1+z^2)$ 的导数的分子正比于 $1-2\sqrt3z-z^2$，在 $z=2-\sqrt3$ 处取最大值 $(2+\sqrt3)/(2\sqrt3)$，又 $\lvert\mu\rvert=c\lvert\zeta\rvert$，所以 $\lvert\zeta'\rvert\le c(1+2/\sqrt3)\lvert\zeta\rvert=\frac{c}{2\sqrt3-3}\lvert\zeta\rvert$；$b=a$ 时 $\mu=\zeta$，同样得 $\frac1{2\sqrt3-3}$。取等要求三个 $\lvert\mu_k\rvert$ 相等、行内那一项与 $\mu$ 同向，即顶点方向，并且 $c\sqrt3\,p=2-\sqrt3$；$p\le1$，这只在 $c\ge(2-\sqrt3)/\sqrt3$ 时可能。再证 (i)，$0<c<2\sqrt3-3$，分五步。第一步（常行下的线性化）。在第 $a$ 行的顶点标架里写 $\tau=P+X$，$P=\operatorname{diag}_a\tau$ 仍是态，$X$ 的非零元由另两行的六个系数给出；记 $\lVert X\rVert$ 为 $X$ 的弗罗贝尼乌斯范数，它是这六个系数的欧氏范数的一半。$E_a(P+X)=P+cX$，$(P+cX)^2=P^2+c(PX+XP)+c^2X^2$，$PX+XP$ 的 $(i,j)$ 元是 $(p_i+p_j)X_{ij}$（$p_k$ 是 $P$ 的对角元），对角为零，$\operatorname{Tr}(P+cX)^2=\sum_kp_k^2+c^2\operatorname{Tr}X^2$。所以对角的态在 $F_a$ 下仍对角，$p_k\mapsto p_k^2/\sum_lp_l^2$；$F_a$ 在对角的 $P$ 处的导数把对角方向送到对角方向，把 $X_{ij}$ 乘以 $c(p_i+p_j)/\sum_kp_k^2$。由链式法则，$F_a^n$ 在 $P$ 处的导数把 $X_{ij}$ 乘以这些因子沿 $P,F_aP,\dots,F_a^{n-1}P$ 的累计之积。第二步（累计之积）。记 $p(t)$ 为 $F_a^tP$ 的对角元，$\bar p$ 为 $p(0)$ 除以它的最大分量，$s_t=\sum_k\bar p_k^{2^t}$。逐分量 $p(t)$ 正比于 $\bar p^{2^t}$，$\sum_kp_k(t)^2=s_{t+1}/s_t^2$，所以第 $t$ 拍的因子是 $c\bigl(\bar p_i^{2^t}+\bar p_j^{2^t}\bigr)s_t/s_{t+1}$，累计之积望远镜消去：

$$
\prod_{t<n}\frac{c\bigl(p_i(t)+p_j(t)\bigr)}{\sum_kp_k(t)^2}=(2c)^n\,\frac{s_0}{s_n}\prod_{t<n}\tfrac12\bigl(\bar p_i^{2^t}+\bar p_j^{2^t}\bigr)\le2\,(2c)^n .
$$

右边的界：把分量按大小排成 $\bar p_1=1\ge\bar p_2\ge\bar p_3\ge\bar p_4$，每个因子随 $\bar p_i,\bar p_j$ 递增，所以只需看 $(i,j)=(1,2)$。$n=0$ 时乘积是一。$n\ge1$ 时 $s_0\le1+3\bar p_2$，$s_n\ge1+\bar p_2^{2^n}$，所以乘积不超过 $\tfrac12(1+\bar p_2)(1+3\bar p_2)/(1+\bar p_2^2)$ 乘以 $\prod_{1\le t<n}\tfrac12\bigl(1+\bar p_2^{2^t}\bigr)\cdot(1+\bar p_2^2)/\bigl(1+\bar p_2^{2^n}\bigr)$；后者在 $n=1$ 时是一，$n$ 每加一就乘以 $\bigl(1+\bar p_2^{2^n}\bigr)^2/\bigl(2(1+\bar p_2^{2^{n+1}})\bigr)\le1$，所以不超过一；$(1+y)(1+3y)/(1+y^2)$ 在 $[0,1]$ 上递增（导数的分子是 $4(1+y-y^2)$），$y=1$ 时是 $4$。常数 $2$ 不能改小：$\bar p=(1,1,r,r)$、$(i,j)=(1,2)$ 时乘积恰是 $(2c)^n(1+r)/(1+r^{2^n})$，与 $2(2c)^n$ 之比在 $n\to\infty$ 时趋于 $\tfrac12(1+r)$，再令 $r\to1$ 趋于一。单拍的因子却可以到 $(1+\sqrt2)c$，在 $\bar p=(1,1,\sqrt2-1,\sqrt2-1)$ 处取到。第三步（$c<\tfrac12$ 时局部一致吸引）。迹为一的实对称矩阵 $R$ 满足 $\operatorname{Tr}R^2\ge(\operatorname{Tr}R)^2/4=\tfrac14$，$E_a$ 保持迹，所以 $F_a$ 在迹为一的实对称矩阵的超平面上光滑。取 $N$ 使 $2(2c)^N\le\tfrac12$，记 $G$ 为先作 $F_a^N$ 再取非对角部分的映射。$G(P)=0$；$G$ 在 $P$ 处的导数把 $X$ 逐元乘以第二步的累计之积，范数不超过 $\tfrac12\lVert X\rVert$。态空间紧而凸，线段 $[P,P+X]$ 在其中，泰勒展开给出 $\lVert G(P+X)\rVert\le\tfrac12\lVert X\rVert+C_N\lVert X\rVert^2$，$C_N$ 是 $G$ 的二阶导数在态空间上的上确界的一半，只依赖 $c$ 与 $N$，与 $P$ 无关。取 $\delta_N=1/(4C_N)$：$\lVert X\rVert\le\delta_N$ 时 $N$ 拍之后的非对角部分不超过 $\tfrac34\lVert X\rVert$，新的对角部分仍是态，可以重复。记 $\mathfrak L\ge1$ 为 $F_a$ 在态空间上的利普希茨常数；$F_a^jP$ 对角，所以中间各拍的非对角部分不超过 $\mathfrak L^j\lVert X\rVert$。于是从 $\lVert X\rVert\le\delta_N$ 出发，$k$ 拍之后的非对角部分不超过 $\mathfrak L^N(\tfrac34)^{\lfloor k/N\rfloor}\delta_N$。

第四步（$c<2\sqrt3-3$ 时一致收敛）。在第 $a$ 行的顶点标架里 $E_a=c\,\mathrm{id}+(1-c)\operatorname{diag}_a$ 正是 $D_\eta$，所以 $F_a$ 是四个槽上的 J.3 的一拍 $T_\eta$。J.3 的单调量、闭合帧的分块与二次式、收敛一节的证明都与维数无关，四个槽照搬（也可以补零嵌进八个槽：$T_\eta$ 保持支撑，八槽的收敛与分类直接给出四槽的结论）；由收敛一节（手工推导，用到一条文献结果），$F_a^n\tau$ 收敛到一个四槽闭合帧 $\nu$。由「闭合帧长什么样」，大小为 $m$、$\lambda_+$ 重数为 $k$ 的非平谱块要求 $k\mu^2-m\mu+(m-k)\eta^2/c^2=0$ 有实根，即 $\eta/c\le m/\bigl(2\sqrt{k(m-k)}\bigr)$；右边在 $m=2$ 时是 $1$，$m=3$ 时是 $3/(2\sqrt2)$，$m=4$ 时是 $2/\sqrt3$（$k=1,3$）与 $1$（$k=2$），而 $c<2\sqrt3-3$ 就是 $\eta/c>2/\sqrt3$。所以 $\nu$ 在第 $a$ 行的顶点标架上对角（同第 1 条证明 (ii)）。于是每个态 $\tau$ 有 $n_\tau$ 使 $F_a^{n_\tau}\tau$ 的非对角部分小于 $\delta_N$；$F_a^{n_\tau}$ 连续，这对 $\tau$ 的一个开邻域成立；态空间是紧的，有限个这样的邻域盖住它，$n_\tau$ 有上界 $N_1$。由第三步（$2\sqrt3-3<\tfrac12$），对一切单叶的态 $\tau$ 与 $n\ge N_1$，$F_a^n\tau$ 的非对角部分不超过 $\mathfrak L^N(\tfrac34)^{\lfloor(n-N_1)/N\rfloor}\delta_N$，与 $\tau$ 无关地趋于零。$2\sqrt3-3\le c<1$ 时这一步不成立：取第 $b\ne a$ 行的一个顶点 $q$，(iv) 里 $p=x_+$ 的态 $\tfrac14(1-x_+)I+x_+qq^{\!\top}$ 在第 $a$ 行当拍时极化变为 $\Psi(cx_+)=\Phi_4(x_+)=x_+$，是 $F_a$ 的不动点，而它在第 $a$ 行的标架上不对角。

第五步（通用的行的词与零一律）。给定 $\delta>0$ 与两行 $a\ne b$。先取 $m$ 使 $\sqrt3\bigl(c/(2\sqrt3-3)\bigr)^m<\delta/2$：由 (iii) 与 $\lvert\zeta\rvert\le\sqrt3$（纯度不超过一），$F_b^m$ 把第 $a$ 行的族送进 $\{\lvert\zeta\rvert<\delta/2\}$。再由 $F_b^m$ 在紧的态空间上一致连续取 $\varepsilon$：系数相差小于 $\varepsilon$ 的两个态，像的系数相差小于 $\delta/2$。最后由第四步取 $n$，使一切态 $\tau$ 的 $F_a^n\tau$ 另两行的六个系数的欧氏范数都小于 $\varepsilon$；$\operatorname{diag}_aF_a^n\tau$ 在第 $a$ 行的族里，与 $F_a^n\tau$ 恰差这六个系数。三个量依次取定，都与态无关，所以行的词 $a^nb^m$（先 $n$ 拍第 $a$ 行当拍，再 $m$ 拍第 $b$ 行）把每一个态送进 $\{\lvert\zeta\rvert<\delta\}$。给定此前的历史，接下来 $n+m$ 拍恰走这个词的条件概率不小于 $4^{-(n+m)}$（链的每个转移概率至少是 $\tfrac14$），由莱维零一律（用法同第 1 条证明 (iii)），几乎每条行序列都无穷多次走完它；在走完的那一拍 $T$，每个初态 $\tau$ 都有 $\lvert\zeta(T;\tau)\rvert<\delta$，因为 $\tau$ 在第 $T-n-m$ 拍的像也是一个态。把相继 $n+m$ 拍的行看成有限马尔可夫链的状态，由它的强大数律（文献结果），走完这个词的拍所占的比例几乎必然趋于 $\tfrac13(\tfrac12)^{n-1}\tfrac14(\tfrac12)^{m-1}>0$。这些事件只由行序列决定，与初态无关；对 $\delta=1/j$ 取交即得 (i)。$\tau\mapsto\zeta(n;\tau)$ 连续，上确界可以只取在一个可数稠密集上，所以它是可测的。(ii) 由 (i) 与第 2 条。(iv) 是结论 5 第 3 条：顶点族的三个模都是 $p$，$\lvert\zeta\rvert=\sqrt3\,p$；二分由 (i) 与 (iv)。

**结论 5（手工推导）：顶点族的极化落在哪里。** 设 $\tau_0$ 在顶点族里，$0<p_0\le1$，$0<c<1$。记

$$
x_\pm=\frac{c\pm\sqrt{c^2+6c-3}}{3c}\qquad(c\ge2\sqrt3-3),
$$

$\Phi_4$ 除 $0$ 以外的不动点就是它们（$c<\tfrac12$ 时两个都是正的，$c\ge\tfrac12$ 时只有 $x_+$ 是正的），$x_+$ 就是 J.3 四个槽上等幅闭合帧的极化。几乎必然地：

1. $c<2^{-3/2}$：$p_n\to0$。
2. $2^{-3/2}<c<2\sqrt3-3$：$\liminf p_n=0$，$\limsup p_n=1$，极化无穷多次任意接近零，又无穷多次任意接近一。
3. $2\sqrt3-3\le c<1$：从某一拍起 $p_n\ge x_+$，且 $\liminf p_n=x_+$，$\limsup p_n=1$。若 $p_0\ge x_+$（例如正文的初态 $p_0=1$），则对每一条门序列、每一拍都有 $p_n\ge x_+$。
4. $c=2^{-3/2}$：$\liminf p_n=0$，$\limsup p_n=1$。所以在分界处，顶点族几乎必然不落定，本征值不收敛。第 2、4 条的下极限为零，对一切单叶的态在一个与初态无关的概率为一的事件上同时成立（对一般的态以 $\lvert\zeta\rvert$ 计，结论 4 第 4 条 (i)）。离开平谱的拍虽有无穷多，对每个固定的 $0<\varepsilon\le\tfrac13$，前 $N$ 拍里 $p_n\ge\varepsilon$ 的拍数的期望却只是 $\sqrt N$ 的量级，所占的份额几乎必然趋于零（[J.5.9](appendix-j-s05-s09-klein64-flat-neighborhood.md#sec-klein64-flat-neighborhood) 结论八）。

$c=1$ 时 $\Psi(y)>y$，$p_n$ 单调增到 $1$（或恒为 $1$）。例：$c=\tfrac12$ 时 $x_+=\tfrac23$，从 $p=1$ 出发，极化永远不低于 $\tfrac23$；这时轴的一拍之后 $p\ge\Psi(\tfrac23)=\tfrac{20}{21}$，半整的一拍之后 $p\le\Psi(\tfrac12)=\tfrac67$，所以 $(\tfrac67,\tfrac{20}{21})$ 里的值从第一拍起不会出现。极化的长时间分布（$2\sqrt3-3\le c<1$ 时在 $(0,1]$ 上唯一、无原子、奇异、维数为零的平稳分布）见 [J.5.6](appendix-j-s05-s06-klein64-vertex-family.md#sec-klein64-vertex-family)。

证明。第 1 条是结论 4 第 1 条的特例。$\Phi_4(y)<y$ 当且仅当 $3c^2y^2-2c^2y+(1-2c)>0$，两根即 $x_\pm$；$c<2\sqrt3-3$ 时判别式为负，$\Phi_4(y)<y$ 在 $(0,1]$ 上处处成立；$c=2\sqrt3-3$ 时 $x_\pm=\tfrac13$，二次式是 $3c^2(y-\tfrac13)^2$。$\Phi_4(1)<1=\Psi(1)$，两个映射都递增，所以连续 $N$ 拍半整给出 $p\le\Phi_4^N(1)$，它单调降到 $\Phi_4$ 在 $[0,1]$ 上最大的不动点（$c<2\sqrt3-3$ 时为 $0$，否则为 $x_+$）；连续 $N$ 拍轴给出 $p\ge\Psi^N(\varepsilon)$，它在 $p\ge\varepsilon>0$ 时趋于 $1$。给定此前的历史，接下来连续 $N$ 拍都是轴或都是半整的条件概率分别不小于 $\tfrac14(\tfrac12)^{N-1}$ 与 $\tfrac12(\tfrac34)^{N-1}$，由莱维零一律，对每个 $N$ 这两件事都无穷多次发生；$p_n>\varepsilon$ 无穷多次时，“$p_n>\varepsilon$ 且其后连续 $N$ 拍都是轴”也无穷多次发生（对“某个 $n\ge n_0$ 处如此”这一事件用零一律：在 $p_n>\varepsilon$ 的每一拍，它的条件概率不小于上面的下界）。这给出各条的下极限不超过所说的值。$c\ge2^{-3/2}$ 时 $p_n$ 不趋于零（结论 4 第 2 条），所以有某个有理数 $\varepsilon>0$ 使 $p_n>\varepsilon$ 无穷多次，其后接 $N$ 拍轴，得 $\limsup p_n=1$；$c=2^{-3/2}$ 时 $\Phi_4$ 的最大不动点也是 $0$，得 $\liminf p_n=0$。第 4 条的上极限：$\ln\Psi(y)=\ln2+\ln y+\ln(1+y)-\ln(1+3y^2)$，而 $0<y\le\tfrac13$ 时 $1+y\ge1+3y^2$，所以 $\Psi(y)\ge2y$。$p_n>0$ 始终成立；$p_n\le\tfrac13$ 时（半整的一拍也有 $cp_n\le\tfrac13$），

$$
\ln p_{n+1}\ \ge\ \ln p_n+\xi_{n+1},\qquad \xi_{n+1}=\ln2\ \ (q_{n+1}\ \text{是轴顶点}),\qquad \xi_{n+1}=\ln(2c)=-\tfrac12\ln2\ \ (\text{否则}).
$$

$W_n=\sum_{j\le n}\xi_j$ 只由顶点类型的两状态链决定，与 $p$ 无关。按链每次到达轴顶点分段：一段里先有 $K$ 个半整拍，最后是一个轴拍，增量是 $(1-\tfrac K2)\ln2$；从轴顶点出发，$K=0$ 的概率是 $\tfrac12$，$K=k\ge1$ 的概率是 $\tfrac12\cdot\tfrac14\bigl(\tfrac34\bigr)^{k-1}$，$\mathbb EK=2$。由马尔可夫性，从任何一拍 $n_0$ 起，第一次到达轴顶点之后的各段独立同分布，增量的均值为零、方差有限、不恒为零。均值为零、不恒为零的一维独立同分布随机游动几乎必然上下振荡，上极限为 $+\infty$（文献结果，见本证明末）；所以 $\limsup_n(W_n-W_{n_0})=+\infty$ 几乎必然，对每个 $n_0$。若从某个 $n_0$ 起一直有 $p_n\le\tfrac13$，则 $\ln p_n\ge\ln p_{n_0}+W_n-W_{n_0}$ 对一切 $n\ge n_0$ 成立，上极限为 $+\infty$，与 $p_n\le1$ 矛盾。对 $n_0$ 取可数并：几乎必然 $p_n>\tfrac13$ 无穷多次，其后接 $N$ 拍轴，得 $\limsup p_n=1$。下界：$p\ge x_+$ 时 $\Phi_4(p)\ge\Phi_4(x_+)=x_+$，$\Psi(p)\ge p$，所以 $[x_+,1]$ 不变；又 $\Psi^N(\varepsilon)\ge x_+$ 对足够大的 $N$ 成立，在某个 $p_n>\varepsilon$ 之后接 $N$ 拍轴，就进了这个区间。

第 4 条用到的随机游动的振荡是文献结果，未在本书形式化：均值为零的一维随机游动是常返的（Chung–Fuchs 定理），而一维随机游动只有四种可能，必居其一（恒为零；趋于 $+\infty$；趋于 $-\infty$；下极限为 $-\infty$、上极限为 $+\infty$），常返且不恒为零就只剩最后一种。出处是 R. Durrett，*Probability: Theory and Examples*，第 5 版（2019），[10.1017/9781108591034](https://doi.org/10.1017/9781108591034)，第 5.4 节定理 5.4.8 与习题 5.4.1（核对的是作者公开的 2019 年 1 月 11 日版本）。

**结论 6（手工推导）：根标架的正区。** 根标架上对角的态，模 $m_1,m_2,m_3$ 如上，一拍是 $m'=Q(D\,m)$，$D$ 恰好不缩当拍那一行的模。称最大与最小本征值之和大于中间两个之和的态在“正区”里；等价地，以最大本征值的向量作标号 $0$ 时三个模都为正。

- 正区在一拍下不变（$c>0$）：$\mu>0$ 推出 $Q(\mu)>0$（它的闭的版本见下面「根的锥」第 7 条，那里的锥把它推广到一切单叶的态）。恰有两个模不为零的态，一拍之后三个模都不为零且乘积为正，进入正区；只有一个模不为零的是平面族。三个模都不为零、乘积为负的态，$2^{-3/2}\le c<1$ 时几乎必然在有限拍内进入正区（[J.5.5](appendix-j-s05-s05-klein64-root-basin.md#sec-klein64-root-basin)「根标架上对角的一片」）。
- 在正区里，对每一拍、每一种当拍的行，

  $$
  \sum_l\ln m_l'\ \ge\ \sum_l\ln m_l+3\Lambda+\ln(1+\mu_{\max})-3\ln\bigl(1+\lvert\mu\rvert^2\bigr),\qquad \mu=D\,m.
  $$

**陈述。** 设 $2^{-3/2}\le c\le1$。根标架上对角、在正区里的态，对每一条门序列都不趋于平谱。$c>2^{-3/2}$ 时，称 $\lvert m\rvert^2\ge\Lambda/2$（即纯度不低于 $\tfrac14(1+\tfrac12\Lambda)$）的拍为远拍。远拍不只有无穷多个，还占正的份额：对每一条门序列，前 $n$ 拍里的远拍数 $N(n)$ 满足 $\liminf_nN(n)/n\ge\Lambda/(4\ln2-\Lambda)$。$2^{-3/2}\le c\le\tfrac12$ 时这些态几乎必然无穷多次任意接近平谱，$2^{-3/2}\le c<1$ 时正区上的平稳概率及其尾见 [J.5.8](appendix-j-s05-s08-klein64-root-low-retention.md#sec-klein64-root-low-retention)。

证明。$m_l'=2\mu_l\bigl(1+\mu_{l'}\mu_{l''}/\mu_l\bigr)/(1+\lvert\mu\rvert^2)$。$\sum_l\ln\mu_l=\sum_l\ln m_l+2\ln c$，与当拍的行无关，$3\ln2+2\ln c=3\Lambda$；每个 $\ln(1+\mu_{l'}\mu_{l''}/\mu_l)\ge0$，对最小的那个模，$\mu_{l'}\mu_{l''}/\mu_l\ge\mu_{\max}$。这是不等式。若 $m(n)\to0$，从某拍起 $\mu_{\max}\le\tfrac1{36}$，这时 $\ln(1+\mu_{\max})-3\ln(1+\lvert\mu\rvert^2)\ge\tfrac12\mu_{\max}-9\mu_{\max}^2>0$，而 $3\Lambda\ge0$，所以 $\sum_l\ln m_l$ 从某拍起不减、有下界；但 $m\to0$ 时它趋于 $-\infty$，矛盾。远拍的份额：不是远拍时 $\lvert\mu\rvert^2\le\lvert m\rvert^2<\Lambda/2$，$\sum_l\ln m_l$ 这一拍至少增加 $3\Lambda-3\lvert\mu\rvert^2\ge\tfrac32\Lambda$；远拍时 $\lvert\mu\rvert^2\le3$，它至多减少 $3\ln4-3\Lambda$。而 $\sum_l\ln m_l\le0$（每个模的绝对值是一个系数 $\lvert\operatorname{Tr}(\tau P_{b,k})\rvert\le1$），所以 $\tfrac32\Lambda\,\bigl(n-N(n)\bigr)-(3\ln4-3\Lambda)\,N(n)\le-\sum_l\ln m_l(0)$，即 $N(n)\ge\bigl(n\Lambda+\tfrac23\sum_l\ln m_l(0)\bigr)/(4\ln2-\Lambda)$。下一节的浮点检验里每一拍都是远拍。

这与顶点标架不同：那里三个模同乘 $2$ 或同乘 $2c$，对数之和的线性部分是随机的；根标架上每拍恰有一个模乘 $2$、两个乘 $2c$，对数之和的线性部分每拍恰增加 $3\Lambda$，是确定的。所以在分界处，根标架的正区对每一条门序列都已判定；顶点族要靠随机游动的振荡，只是几乎必然地判定（结论 5 第 4 条）。分界以下，这些态几乎必然落定（结论 4），上面的不等式说明为什么慢：在正区里，只要 $12\lvert\Lambda\rvert<\mu_{\max}\le\tfrac1{36}$，对数之和就在增加；要落定，三个模必须一起小到 $\lvert\Lambda\rvert$ 的量级以下并待在那里。二阶项里，两个模的乘积会重新激发第三个模。这是解释，不是定理；下一节的落定时间是它的数值旁证。

**根标架的横向（手工推导）。** 设态在第 $k$ 列的根标架上对角：系数只在第 $k$ 列，$\zeta_{b,k}$ 与三个模只差符号，$m_b=s_b\zeta_{b,k}$，$s_b$ 是 $P_{b,k}$ 在标号 $0$ 的向量上的本征值。其余两列的六个系数 $t_{b,j}$（$j\ne k$）是横向。记 $\{k,j,\bar j\}$ 为三列。到一阶，横向按行成对演化：第 $b$ 行的一对 $(t_{b,j},t_{b,\bar j})$ 一拍乘以

$$
\frac{2d_b}{1+\lvert\mu\rvert^2}\begin{pmatrix}1&\mu_{b,k}\\ \mu_{b,k}&1\end{pmatrix},\qquad \lvert\mu\rvert^2=\sum_b\mu_{b,k}^2,
$$

本征方向 $(1,\pm1)$ 与态、与门都无关，乘子是 $2d_b(1\pm\mu_{b,k})/(1+\lvert\mu\rvert^2)$。所以六个横向指数就是这些乘子的对数沿轨道的时间平均（极限存在时），不需要矩阵乘积。

在正区里以最大本征值的向量作标号 $0$，三个模 $m_l>0$，沿用结论 6 的 $\mu=D\,m$（各分量为正）。第 $b$ 行较大的乘子是 $2d_b(1+\mu_b)/(1+\lvert\mu\rvert^2)$，本征方向是 $(1,s_b)$；正区不变，标号 $0$ 的向量在随动坐标里不动，所以这个方向沿轨道不变。记 $M_b^{+}(n)$ 为它前 $n$ 拍的乘子之积，$\omega_b=\mu_b(1+\mu_b)/(\mu_b+\mu_{b'}\mu_{b''})$ 取当拍的 $\mu$。则对每一条门序列、每一个 $n$：

$$
M_b^{+}(n)=\frac{m_b(n)}{m_b(0)}\prod_{j<n}\omega_b(j),\qquad
\prod_bM_b^{+}(n)\le\frac{m_1m_2m_3(n)}{m_1m_2m_3(0)}\le\frac1{m_1m_2m_3(0)} .
$$

每拍 $\omega_1\omega_2\omega_3\le1$，等号恰在三个 $\mu_l$ 相等时取到；较小的三个乘子的绝对值更小。所以这个积有界。$0<c<1$ 时更强：对每一条门序列，$\prod_bM_b^{+}(n)\to0$；$2^{-3/2}<c<1$ 时它按指数衰减，

$$
\limsup_{n\to\infty}\frac1n\ln\prod_bM_b^{+}(n)\ \le\ -\,\delta_c\,\frac{\Lambda}{4\ln2-\Lambda}\ <\ 0,
$$

其中 $\delta_c>0$ 只依赖于 $c$（由紧性得到，没有给出数值）。所以在正区里，横向的三个主要方向的累计乘子不可能都保持在同一个正数之上；分界以上，三个对应的指数（若存在）之和是负的，并且有一个与门序列无关的负的上界。$c=1$ 时不成立：三个模相等的态一直相等，$\omega_1\omega_2\omega_3\equiv1$，积趋于 $1/m_1(0)^3$。

证明。在一拍的式子里取 $j\ne k$：$\zeta'_{b,j}=2\bigl(\mu_{b,j}+\mu_{b,k}\mu_{b,\bar j}+\epsilon_j\mu_{b',j}\mu_{b'',j}\bigr)/(1+\lvert\mu\rvert^2)$，其中 $\mu_{b,j}=d_bt_{b,j}$。中间一项是一阶的 $\mu_{b,k}d_bt_{b,\bar j}$，最后一项是二阶，分母与底轨道的只差二阶；行内的乘积不带符号，所以 $\epsilon$ 不出现。这就是上面的矩阵。正区里 $\mu_{b,k}=s_b\mu_b$，较大的乘子是 $1+\mu_b$ 的那个。模的一拍是 $m_b'=2(\mu_b+\mu_{b'}\mu_{b''})/(1+\lvert\mu\rvert^2)$，$\mu_b=d_bm_b$，与 $2d_b(1+\mu_b)/(1+\lvert\mu\rvert^2)$ 相除得 $\omega_b\,m_b'/m_b$，逐拍相乘即得第一式。不等式：$x,y,z\ge0$ 时 $(x+yz)(y+xz)=xy(1+z^2)+z(x^2+y^2)\ge xy(1+z)^2$，等号在 $z=0$ 或 $x=y$ 时取到；三个这样的式子相乘再开方，得 $\prod_l(\mu_l+\mu_{l'}\mu_{l''})\ge\mu_1\mu_2\mu_3\prod_l(1+\mu_l)$，即 $\omega_1\omega_2\omega_3\le1$，$\mu_l>0$ 时等号恰在三者相等时取到。最后 $m_l\le1$。

趋于零与指数衰减。把恒等式写成 $(x+yz)(y+xz)=xy(1+z)^2+z(x-y)^2$，三对相乘：

$$
(\omega_1\omega_2\omega_3)^{-2}=\prod\Bigl[1+\frac{z\,(x-y)^2}{xy\,(1+z)^2}\Bigr],
$$

积取遍 $\mu$ 的三对分量 $\{x,y\}$，$z$ 是剩下的那个。只留最大与最小分量的那一对，这时 $z$ 是中间的分量，$z\ge\mu_{\min}$，$(1+z)^2\le4$，所以 $\ln\bigl(1/(\omega_1\omega_2\omega_3)\bigr)\ge\varphi(\mu)$，$\varphi(\mu)=\tfrac12\ln\bigl(1+(\mu_{\max}-\mu_{\min})^2/(4\mu_{\max})\bigr)$。$\varphi$ 只在三个分量相等时为零，而相等撑不过一拍：三个分量都等于 $\bar\mu$ 时 $Q(\mu)=\Psi(\bar\mu)\,(1,1,1)$，下一拍的 $\mu$ 是它乘以 $(1,c,c)$ 的一个排列，最大与最小分量相差 $(1-c)\Psi(\bar\mu)>0$。对 $\varepsilon>0$，函数 $\varphi(\mu)+\min_a\varphi\bigl(D_aQ(\mu)\bigr)$（$D_a$ 是当拍为第 $a$ 行时的 $D$）在紧集 $\{\mu\in[0,1]^3:\ \mu_{\max}\ge\varepsilon\}$ 上连续（那里 $Q(\mu)$ 的最大分量不小于 $\varepsilon/2$，$D_aQ(\mu)$ 的最大分量不小于 $c\varepsilon/2>0$）、处处为正，所以有正的下界 $2\delta(\varepsilon)$。于是凡 $\mu_{\max}\ge\varepsilon$ 的拍，这一拍与下一拍的 $\ln\bigl(1/(\omega_1\omega_2\omega_3)\bigr)$ 之和不小于 $2\delta(\varepsilon)$；每一拍至多被算两次，所以前 $n+1$ 拍的 $\ln\bigl(1/(\omega_1\omega_2\omega_3)\bigr)$ 之和不小于 $\delta(\varepsilon)$ 乘以前 $n$ 拍里 $\mu_{\max}\ge\varepsilon$ 的拍数。若 $m(n)\to0$，则 $m_1m_2m_3(n)\to0$；否则有 $\varepsilon>0$ 使 $\mu_{\max}\ge\varepsilon$ 的拍有无穷多个（$\mu_{\max}\ge c\max_lm_l$），各拍的 $\omega_1\omega_2\omega_3$ 之积趋于零。两种情形下 $\prod_bM_b^{+}(n)\to0$。$c>2^{-3/2}$ 时，远拍有 $\max_lm_l\ge\sqrt{\Lambda/6}$；取 $\varepsilon=c\sqrt{\Lambda/6}$、$\delta_c=\delta(\varepsilon)$，则 $\ln\prod_bM_b^{+}(n+1)\le-\ln\bigl(m_1m_2m_3(0)\bigr)-\delta_cN(n)$，由结论 6 的远拍份额得所述的界。

三行在链下地位对称。$0.55\le c<1$ 时，对正区里的一切轨道（以及进入十二个区域 $U$ 的轨道，两者见下面「根标架旁的同步」），那里证明三行的这个指数存在而且相等，与上面的界合起来，三个都是负的；$0.5001\le c<0.55$ 时，对从正区出发的轨道，三行的这个指数存在、相等且为负由 [J.5.5](appendix-j-s05-s05-klein64-root-basin.md#sec-klein64-root-basin)「保留率低于 0.55 时的根标架」第 3 条给出（计算机辅助的证明；那里的同步只是几乎必然的，不是对每一条门序列）；$2^{-3/2}<c<0.5001$ 时，三行的指数相等仍只是数值观察（下一节），那里“每一行的指数为负”还不是定理。顶点标架见下面「顶点族的横向」。

**根标架旁的同步（手工推导）。** 上面的乘子都沿根标架上的轨道取值。$0.55\le c<1$ 时，这条轨道本身可以说清：它只记得门的历史，三行的横向指数由此存在而且相等（$0.5001\le c<0.55$ 时几乎必然的同步见 [J.5.5](appendix-j-s05-s05-klein64-root-basin.md#sec-klein64-root-basin)「保留率低于 0.55 时的根标架」）。设态在某个根标架上对角，以最大本征值的向量作标号 $0$，其余三个标号同「六个标架上的本征值」：第 $l$ 行在这一列的矩阵在向量 $0$ 与向量 $l$ 上取同一个本征值。记 $r_l=\lambda_l/\lambda_0\in[0,1]$，于是 $m_l=(1+r_l-r_{l'}-r_{l''})/(1+r_1+r_2+r_3)$。当拍是第 $a$ 行、另两行是 $b,\bar b$ 时，按那里的等价写法，$\{0,a\}$ 与 $\{b,\bar b\}$ 两块的本征值各自和不变、差乘以 $c$，再平方、归一，所以

$$
r_a'=g(r_a),\qquad r_b'=\Bigl(\frac{(1+c)r_b+(1-c)r_{\bar b}}{N}\Bigr)^2,\qquad r_{\bar b}'=\Bigl(\frac{(1-c)r_b+(1+c)r_{\bar b}}{N}\Bigr)^2,\qquad N=(1+c)+(1-c)r_a,
$$

$$
g(r)=\Bigl(\frac{(1-c)+(1+c)r}{(1+c)+(1-c)r}\Bigr)^2 .
$$

记这一拍为 $F_a$，$\lVert\cdot\rVert$ 为 $r$ 的上确界范数。

1. 一维的映射。$\tfrac12<c<1$ 时，$g$ 在 $[0,1]$ 上递增、凸，不动点是 $1$ 与 $r_*=s_*^2$，$s_*=(1-c)/(c+\sqrt{2c-1})$；$0\le r<r_*$ 时 $g(r)>r$，$r_*<r<1$ 时 $g(r)<r$；$g'(r_*)=(1-c)/c$，$g'(1)=2c$。$(1-r_*)/(1+r_*)=\sqrt{2c-1}/c$，正是结论 2 与 J.3 两个槽的 $x_*$。例：$c=\tfrac35$ 时 $s_*=\tfrac12(3-\sqrt5)$，$r_*=\tfrac12(7-3\sqrt5)\approx0.146$，$x_*=\tfrac13\sqrt5$。$c\le\tfrac12$ 时 $g(r)>r$ 在 $[0,1)$ 上处处成立，同一行一直当拍时 $r_a\to1$，下面这样的立方体不存在；正区本身仍不变（结论 6），而几乎必然地，正区里的每一条轨道都有 $\limsup_n\max_lr_l(n)=1$（[J.5.5](appendix-j-s05-s05-klein64-root-basin.md#sec-klein64-root-basin)「保留率低于 0.55 时的根标架」第 4 条）；$2^{-3/2}\le c\le\tfrac12$ 时更进一步，几乎必然地每个比的上极限都是一，态无穷多次任意贴近某个压扁的态（本征值 $(\tfrac12,\tfrac12,0,0)$），也无穷多次任意接近平谱（[J.5.8](appendix-j-s05-s08-klein64-root-low-retention.md#sec-klein64-root-low-retention)「分界到 $\tfrac12$」第 2 条）。
2. 不变的区域，两片。(a) 正区。设 $\tfrac12<c<1$。根标架上对角、在结论 6 的正区里的态，最大本征值是唯一的；以它的向量作标号 $0$，记 $R=\max_lr_l<1$。对每一种当拍的行，一拍之后 $\max_lr_l'\le g(R)$。正区不变，标号 $0$ 一拍之后仍是最大本征值的向量，所以对每一条门序列 $\max_lr_l(n)\le g^n\bigl(\max_lr_l(0)\bigr)$；右边在 $\max_lr_l(0)>r_*$ 时严格递减趋于 $r_*$，否则不超过 $r_*$。于是 $\limsup_n\max_lr_l(n)\le r_*$，到达 $[0,\rho]^3$（$\rho>r_*$）所需的拍数只依赖于 $c$、$\rho$ 与 $\max_lr_l(0)$；对 $\rho\ge r_*$，正区与 $[0,\rho]^3$ 的交不变。$c\le9-6\sqrt2\approx0.515$ 时 $r_*\ge\tfrac12$，$[0,r_*]^3$ 不全在正区里，不变的是这个交。(b) 十二个区域。设 $0.55\le c<1$，这时 $r_*<0.27$。记 $h(\rho)=\max\{g(\rho),\,4\rho^2/(1+c)^2\}$。对 $r_*\le\rho\le\tfrac14(1+c)^2$，每个 $F_a$ 把立方体 $[0,\rho]^3$ 映入 $[0,h(\rho)]^3$，而 $h(\rho)\le\rho$，在 $r_*<\rho<\tfrac14(1+c)^2$ 时严格成立；三个比仍小于一，所以标号 $0$ 一拍之后仍是最大本征值的向量。记 $U$ 为三个比都小于 $\tfrac14(1+c)^2$ 的态，即第二大的本征值小于最大本征值的 $\tfrac14(1+c)^2$ 倍；每个根标架上标号 $0$ 有四种取法，三个根标架共有十二个这样的区域。对每一条门序列，从 $U$ 出发，$\max_lr_l(n)\le\max\{r_*,h^n(\max_lr_l(0))\}\to r_*$；$U$ 与 $T=[0,r_*]^3$ 都不变。两片各管一部分：$U$ 不在正区里（例：$c=0.9$、$r=(0,0.8,0.8)$ 在 $U$ 里，标号 $1$ 的模为负），正区也不在 $U$ 里（例：$r=(r_1,0,0)$，$\tfrac14(1+c)^2\le r_1<1$）。但 $r_*<\tfrac14(1+c)^2$ 时（$c$ 大于约 $0.5098$），正区里的态由 (a) 在有限拍内进入 $U$。$\rho<\tfrac12$ 时 $[0,\rho]^3$ 在结论 6 的正区里，每个模不小于 $(1-2\rho)/(1+2\rho)$。
3. 压缩与同步。在 $[0,\rho]^3$ 上（$r_*\le\rho\le\tfrac14(1+c)^2$），每个 $F_a$ 按 $\lVert\cdot\rVert$ 的李普希茨常数不超过

   $$
   q(\rho)=\max\Bigl\{g'(\rho),\ \frac{2t\,(2+(1-c)t)}{1+c}\Bigr\},\qquad t=\frac{2\rho}{1+c}.
   $$

   $q(r_*)$ 随 $c$ 递减，$c=0.55$ 时两项是 $0.818$ 与 $0.969$，所以 $q(r_*)<0.97$。$\tfrac12<c<0.55$ 时不变的区域仍有（第 2 条 (a)），缺的是压缩：这里的粗的界的第二项在 $\rho=r_*$ 处小于一要 $c$ 大于约 $0.5481$（$U$ 的论证另要 $r_*<\tfrac14(1+c)^2$，即 $c$ 大于约 $0.5098$）。$0.5001\le c<0.55$ 时，[J.5.5](appendix-j-s05-s05-klein64-root-basin.md#sec-klein64-root-basin)「保留率低于 0.55 时的根标架」第 3 条改用按块的区间算术，给出几乎必然的同步，不是对每一条门序列的（计算机辅助的证明）：$0.51\le c<0.55$ 时用那里第 1、2 条随上一拍的行而定的区域；$0.5001\le c<0.51$ 时改用模的坐标里一个紧的凸多面体作吸收集，在模的对数坐标里算块界，只对从正区出发的轨道。取 $\rho_1\in(r_*,\tfrac12)$ 使 $q_1=q(\rho_1)<1$。从正区或 $U$ 出发的轨道在有限拍之后进入 $[0,\rho_1]^3$，拍数只依赖于 $c$ 与出发时的 $\max_lr_l$；在同一个根标架上以同一个向量作标号 $0$、各从正区或 $U$ 里出发的两条轨道，在同一条门序列下满足 $\lVert r(n)-\tilde r(n)\rVert\le C\,q_1^{\,n}$，$C$ 只依赖于 $c$ 与两条轨道出发时的 $\max_lr_l$。态最终只是门的历史的函数，初态被忘掉。同一行 $a$ 一直当拍时，$r_a\to r_*$，另两个比趋于零，本征值趋于 $\tfrac12(1\pm x_*),0,0$：在第 $a$ 行的顶点标架里，这是 J.3 两个槽上带相干的闭合帧。行不断更换时，态在三个这样的闭合帧之间被拉来拉去，几乎必然不收敛（结论 4 第 3 条），但只依赖门的历史；第 7 条把这句话说成定量的：每换一次行，态就相当于从这个根标架里标号 $0$ 的根线（纯态，对三行是同一条）重新出发，沿两个槽的轨道朝新的那一行的闭合帧走，误差见那里。$0.55\le c<1$ 时，对每一条门序列，$r(n)$ 按指数贴近三个 $F_a$ 的吸引子，它是康托集，每一点唯一决定整条过去的行序列；位置能读回多少拍，见 J.5.4。
4. 横向指数相等且为负。几乎必然地，对从正区与这十二个区域出发的一切轨道同时成立：对每一行 $b$，

   $$
   \lim_{n\to\infty}\frac1n\ln M_b^{+}(n)=-\gamma_c,\qquad \gamma_c\ \ge\ \frac{\delta_c}3\cdot\frac{\Lambda}{4\ln2-\Lambda}\ >\ 0,
   $$

   $\gamma_c$ 与初态、与行、与起始的行都无关，$\delta_c$ 是上面的那个常数；$M_b^{+}$ 从轨道进入 $[0,\rho_1]^3$ 的那一拍起计，有限个因子不影响极限。较小的三个乘子的累计之积，取 $\tfrac1n\ln$ 的上极限不超过 $-\gamma_c$。所以六个横向指数全为负。$\gamma_c$ 有显式的级数。记 $x^{(0)}=1$，$x^{(i+1)}=\chi\bigl(c\,x^{(i)}\bigr)$：这是 J.3 两个槽的一拍从纯的、相干最大的态出发的轨道，$x^{(1)}=2c/(1+c^2)$，$x^{(i)}$ 递减趋于 $x_*$。记

   $$
   \mathcal G(x)=\tfrac12\ln\frac{2c^2(1+cx)^2}{(1+c^2x^2)^3}+\tfrac12\ln\frac{8c^2(1+c)(1+x)(1+cx)}{(1+c^2)^3(1+x^2)^3},\qquad \hat\gamma_c=-\tfrac13\sum_{\mathfrak n\ge1}2^{-\mathfrak n}\,\mathcal G\bigl(x^{(\mathfrak n)}\bigr),
   $$

   则 $\lvert\gamma_c-\hat\gamma_c\rvert\le16\,r_*^2$（[J.5.4](appendix-j-s05-s04-klein64-root-limit-set.md#sec-klein64-root-limit-set) 第 6 条；第 7 条的 $\mathcal B_*=4r_*^2/(1+c)^2$ 给出稍弱的 $16\,\mathcal B_*$；$0.51\le c<0.55$ 时 $16\,\mathcal B_*$ 的界也成立，见 [J.5.5](appendix-j-s05-s05-klein64-root-basin.md#sec-klein64-root-basin)「保留率低于 0.55 时的根标架」第 3 条，但那里 $16\,\mathcal B_*>1.9$，没有数值意义），$c\to1$ 时 $r_*^2=\tfrac1{16}\eta^4+O(\eta^5)$。更准一步，$\hat\gamma_c=\tfrac1{12}\eta^2+\tfrac5{48}\eta^3+\tfrac5{32}\eta^4+O(\eta^5)$，$\gamma_c=\hat\gamma_c-\tfrac1{24}\eta^4+O(\eta^5)$。于是

   $$
   \gamma_c=\tfrac1{12}\eta^2+\tfrac5{48}\eta^3+\tfrac{11}{96}\eta^4+O(\eta^5).
   $$

   $c$ 大于约 $0.579$ 时还有显式的双侧界 $\delta_-(\xi_{\mathrm r})\le\gamma_c\le\delta_+(\xi_{\mathrm r})$，下界在 $c$ 大于约 $0.669$ 时为正，两端的首项都与此相同，$\eta^3$ 项一个是 $0$、一个是 $\tfrac16$，夹住 $\tfrac5{48}$（「从顶点到根的通道」第 5 条）。
5. 这种稳定不是对每一条门序列的。在第 3 条的闭合帧处（$m_a=1$，另两个模是 $x_*$，$1+\lvert\mu\rvert^2=4c$），第 $a$ 行较大的横向乘子恰是 $1/c>1$，另两行的是 $\tfrac12(1+cx_*)<1$；较小的分别是 $0$ 与 $\tfrac12(1-cx_*)$；纵向（$F_a$ 的雅可比矩阵）是 $(1-c)/c$ 与两个 $0$。这些值与 [J.3「骨架」一节](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames)「顶点与棱」表里带相干的两槽闭合帧的乘子 $\tfrac1c$、$\tfrac{1-c}c$、$\tfrac{1\pm cx}2$、$0$ 相同（那里是八个槽，重数不同）。所以同一行连续当拍时，那一行的横向每拍被放大到接近 $1/c$ 倍，单独一行的 $M_b^{+}(n)$ 对门序列没有一致的上界；三行之积每拍乘以接近 $\tfrac1{4c}(1+cx_*)^2<1$ 的数，仍趋于零，与上面的界一致。第 4 条的收缩靠的是行的更替，只在几乎必然、按时间平均的意义下成立。
6. 几乎必然吸引一个邻域。对几乎每一条门序列与每个 $\gamma<\gamma_c$，有 $\delta>0$（依赖于两者），使得：任何单叶的态，只要它在某个根标架上的对角部分（以最大本征值的向量作标号 $0$）落在 $[0,\rho_1]^3$ 里，其余两列的六个系数在各行本征方向 $(1,\pm1)$ 上的分量的绝对值都不超过 $\delta$，这些系数就以不慢于 $e^{-\gamma n}$ 的速度趋于零，对角部分与从它出发的根标架上的轨道同步。$c>c_3\approx0.6328$（数值根）时，半径可以取成与门序列无关的显式数，并有显式的失败概率，代价是速率换成另一个显式的速率、盒子变小，也不给出同步（[J.5.5](appendix-j-s05-s05-klein64-root-basin.md#sec-klein64-root-basin)「随机的行序列」）；由这一条还得到一个对 $0.55\le c<1$ 成立的几乎必然的二分：每个单叶的态要么最终留在某个根标架旁，要么一切极限点都在一个闭的、向前不变的永不到达集里（同页「二分」）。
7. 只记得当前这一段。设 $\tfrac12<c<1$，$\rho\ge r_*$，轨道从第 $n_0$ 拍起在 $[0,\rho]^3$ 里（正区里的轨道，$0.55\le c<1$ 时也包括 $U$ 里的，对每个 $\rho>r_*$ 都如此，第 2 条）。记 $\mathcal B(\rho)=4\rho^2/(1+c)^2$，$\mathcal B^{i}$ 为它的 $i$ 次迭代，$\mathcal B_*=\mathcal B(r_*)$。设第 $n$ 拍之前最近的 $\mathfrak n\ge1$ 拍当拍的都是第 $a$ 行、再前一拍不是，再往前同一行连续当拍的那一段长 $\mathfrak n'$ 拍，且从第 $n_0$ 拍或之后开始。则

   $$
   g^{\mathfrak n}(0)\ \le\ r_a(n)\ \le\ g^{\mathfrak n}(0)+g'(\rho)^{\mathfrak n}\,\mathcal B^{\mathfrak n'}(\rho),\qquad r_b(n),\ r_{\bar b}(n)\ \le\ \mathcal B^{\mathfrak n}(\rho),\qquad \mathcal B^{i}(\rho)=\tfrac14(1+c)^2\Bigl(\frac{4\rho}{(1+c)^2}\Bigr)^{2^i}.
   $$

   $r_a=g^{\mathfrak n}(0)$、另两个比为零的态，在第 $a$ 行的顶点标架里支在两个槽上，对角元各 $\tfrac12$，相干是 $\pm\tfrac12x^{(\mathfrak n)}$（$x^{(i)}$ 见第 4 条）：它是 J.3 两个槽的一拍从纯的、相干最大的态，即这个根标架里标号 $0$ 的根线，出发走了 $\mathfrak n$ 拍的轨道。所以每换一次当拍的行，态就相当于从标号 $0$ 的根线重新出发（对三行是同一条根线，误差由上面两个界给出），此后沿两个槽的轨道朝带相干的闭合帧走，直到下一次换行；更早的历史对 $r_a$ 只通过它在这一段开始时的值进入，$4\rho<(1+c)^2$ 时这个值对上一段的长度 $\mathfrak n'$ 是双指数地小（$\rho$ 可以取得接近 $r_*$，这要 $c$ 大于约 $0.5098$）。$g'(r_*)=(1-c)/c<1$；取 $\rho$ 接近 $r_*$ 使 $g'(\rho)\le1$，再令 $\rho\downarrow r_*$：对上述轨道与每一条门序列，$r(n)$ 与由上一拍的行 $a_{n-1}$ 及它已连续当拍的拍数 $\mathfrak n$ 定出的态（$r_{a_{n-1}}=g^{\mathfrak n}(0)$，另两个比为零）之差，按 $\lVert\cdot\rVert$ 的上极限不超过 $\mathcal B_*$；$c=0.7,\ 0.8,\ 0.9$ 时 $\mathcal B_*$ 约为 $3.6\times10^{-3},\ 3.2\times10^{-4},\ 1.1\times10^{-5}$；$0.55\le c<1$ 时这个上极限不超过 $r_*^2$（[J.5.4](appendix-j-s05-s04-klein64-root-limit-set.md#sec-klein64-root-limit-set) 第 6 条），$\tfrac12<c<0.55$ 时仍只有 $\mathcal B_*$。平稳时当拍的行等可能，上一拍的行已连续当拍 $\mathfrak n$ 拍的概率是 $2^{-\mathfrak n}$。

证明。第 1 条：$\sqrt g$ 的导数是 $4c/N^2$（这里 $N=(1+c)+(1-c)r$），所以 $g'=8c\sqrt g/N^2>0$，$g''=16cN^{-4}\bigl[2c-(1-c)\bigl((1-c)+(1+c)r\bigr)\bigr]\ge16cN^{-4}\bigl(2c-2(1-c)\bigr)\ge0$。令 $s=\sqrt r$，$g(r)=r$ 化为 $(s-1)\bigl((1-c)s^2-2cs+(1-c)\bigr)=0$；$c>\tfrac12$ 时二次式的两根之积为一，较小的是 $s_*$；$c\le\tfrac12$ 时它在 $[0,1)$ 里没有根。$g$ 减去恒等映射是凸的，在 $r_*$ 与 $1$ 处为零，$g(0)>0$，由此得符号。在 $s_*$ 处 $N=2c(1+s_*)$，$(1+s_*)^2=2s_*/(1-c)$，所以 $g'(r_*)=8cs_*/N^2=(1-c)/c$；$x_*$ 的式子由 $1+s_*^2=2cs_*/(1-c)$ 与 $s_*=(c-\sqrt{2c-1})/(1-c)$ 直接验证。

第 2 条 (a)：若最大的两个本征值相等，“最大加最小大于中间两个之和”给出最小的大于第三大的，矛盾，所以最大本征值唯一，$R<1$。以它的向量作标号 $0$，三个模为正；反过来三个模为正时 $m_l+m_{l'}=2(\lambda_0-\lambda_{l''})>0$，向量 $0$ 的本征值严格最大，所以正区不变（结论 6）时标号 $0$ 保持。当拍的行为 $a$ 时 $r_a'=g(r_a)\le g(R)$（$g$ 递增）。对 $b\ne a$：$m_a>0$ 就是 $r_b+r_{\bar b}<1+r_a$，所以 $(1+c)r_b+(1-c)r_{\bar b}<2c\,r_b+(1-c)(1+r_a)$，$\sqrt{r_b'}$ 小于 $\bigl(2c\,r_b+(1-c)(1+r_a)\bigr)/N$；这个式子对 $r_b$ 递增，对 $r_a$ 的偏导数的分子是 $2c(1-c)(1-r_b)\ge0$，在 $r_a=r_b=R$ 处等于 $\bigl((1-c)+(1+c)R\bigr)/\bigl((1+c)+(1-c)R\bigr)=\sqrt{g(R)}$；$r_{\bar b}'$ 同理。由第 1 条，$R>r_*$ 时 $g(R)<R$，$R\le r_*$ 时 $g(R)\le r_*$，$g$ 递增，归纳即得。$r_*$ 随 $c$ 递减，$c=9-6\sqrt2$ 时 $s_*=1/\sqrt2$。(b)：$r_a'=g(r_a)\le g(\rho)$，$r_b',r_{\bar b}'\le(2\rho/N)^2\le4\rho^2/(1+c)^2$。在 $[0,1]$ 里，$g(\rho)\le\rho$ 当且仅当 $\rho\ge r_*$，$4\rho^2/(1+c)^2\le\rho$ 当且仅当 $\rho\le\tfrac14(1+c)^2$。$r_*$ 随 $c$ 递减（$s_*$ 的分子递减、分母递增），$c=0.55$ 时 $r_*\approx0.2699<\tfrac14(1.55)^2$。所以 $\max_lr_l(n+1)\le h\bigl(\max\{\max_lr_l(n),r_*\}\bigr)$；$h$ 递增、$h(r_*)=r_*$，归纳即得所说的界，而 $h^n(\rho_0)$ 递减到 $h$ 在 $[r_*,\rho_0]$ 里唯一的不动点 $r_*$。$m_l$ 对 $r_l$ 递增、对另两个比递减，得模的下界。

第 3 条：$F_a$ 的雅可比矩阵在第 $a$ 行只有 $g'(r_a)\le g'(\rho)$（$g$ 凸）；第 $b$ 行的三个偏导数是 $2\sqrt{r_b'}(1+c)/N$、$2\sqrt{r_b'}(1-c)/N$ 与 $-2r_b'(1-c)/N$，绝对值之和是 $2\sqrt{r_b'}\bigl(2+(1-c)\sqrt{r_b'}\bigr)/N$，而 $\sqrt{r_b'}\le2\rho/N\le t$，$N\ge1+c$；第 $\bar b$ 行相同。行和的最大值就是按 $\lVert\cdot\rVert$ 的算子范数，立方体是凸的，由中值不等式即得。$q(r_*)$ 的两项都随 $c$ 递减（$r_*$、$1-c$ 与 $1/(1+c)$ 都递减）；$q$ 对 $\rho$ 连续，所以有 $\rho_1$。设 $\rho_0=\max_lr_l(0)$：$h(\rho)/\rho$ 在 $[\rho_1,\rho_0]$ 上连续且小于一（从正区出发时用 $g$ 代替 $h$，$\rho_0<1$），$\max_lr_l$ 不低于 $\rho_1$ 时每拍至少乘以它的最大值。进入之后用压缩，进入之前两条轨道之差不超过一。同一行一直当拍时，$r_a$ 按第 1 条单调地趋于 $r_*$，$\max\{r_b,r_{\bar b}\}$ 每拍至少乘以 $4\max\{r_b,r_{\bar b}\}/(1+c)^2<1$，趋于零。极限态的两个非零本征值的向量在第 $a$ 行这一列的矩阵的同一个本征空间里，它由第 $a$ 行顶点标架的两个向量张成；根线与顶点线夹角的余弦是 $0$ 或 $1/\sqrt2$，所以在那个顶点标架里极限态支在两个槽上，对角元各为 $\tfrac12$，相干是 $\pm\tfrac12x_*$，满足 J.3 的 $c^2x^2=2c-1$。

第 4 条：记 $\psi_b(r,a)$ 为当拍是第 $a$ 行时第 $b$ 行较大乘子的对数。在 $[0,\rho_1]^3$ 上 $d_b\ge c$、$1+\mu_b\ge1$、$1+\lvert\mu\rvert^2\le4$，乘子在 $c/2$ 与 $4$ 之间，$\psi_b$ 对 $r$ 李普希茨，常数记为 $L$。$r(n)$ 是第 $n$ 拍之前的态，$r(n+1)=F_{a_n}\bigl(r(n)\bigr)$。对固定的 $k$，令 $X_n^{(k)}=F_{a_{n-1}}\circ\cdots\circ F_{a_{n-k}}(0)$，它在 $T$ 里；轨道进入 $[0,\rho_1]^3$ 之后，由第 3 条，$n$ 足够大时 $\lVert r(n)-X_n^{(k)}\rVert\le q_1^k\rho_1$。$\psi_b(X_n^{(k)},a_n)$ 是 $(a_{n-k},\dots,a_n)$ 的函数，这些 $k+1$ 元组是一条有限、不可约的马尔可夫链，由强大数律，它的时间平均几乎必然收敛到平稳均值 $\ell_k^{(b)}$，与起始的行无关。于是 $\tfrac1n\ln M_b^{+}(n)$ 的上、下极限都在 $\ell_k^{(b)}\pm Lq_1^k\rho_1$ 之间。这对每个 $k$ 与 $b$ 成立（可数个几乎必然事件），事件本身与初态无关，所以 $\ell_k^{(b)}$ 收敛，记极限为 $-\gamma^{(b)}$，$\tfrac1n\ln M_b^{+}(n)\to-\gamma^{(b)}$ 对一切初态同时成立。行的置换 $\pi$ 保持链的转移概率，$F_{\pi a}(\pi r)=\pi F_a(r)$，$\psi_{\pi b}(\pi r,\pi a)=\psi_b(r,a)$，起点 $0$ 不动，所以 $\ell_k^{(b)}$ 与 $b$ 无关，三行的 $\gamma^{(b)}$ 相同，记为 $\gamma_c$。$[0,\rho_1]^3$ 在正区里、$c>2^{-3/2}$，上面的指数衰减给出 $-3\gamma_c\le-\delta_c\Lambda/(4\ln2-\Lambda)$。较小的乘子的绝对值不超过较大的。

级数与下一阶。记 $\mathfrak n_n$ 为 $a_{n-1}$ 在第 $n$ 拍之前已连续当拍的拍数，$Y_n$ 为第 7 条里由 $a_{n-1}$ 与 $\mathfrak n_n$ 定出的态（$r_{a_{n-1}}=g^{\mathfrak n_n}(0)$，另两个比为零），它在 $T$ 里；由第 7 条，对每一条门序列 $\limsup_n\lVert r(n)-Y_n\rVert\le\mathcal B_*$。记 $\Sigma_\psi(r,a)=\sum_b\psi_b(r,a)$。在 $[0,\rho]^3$（$\rho<\tfrac12$）上 $0<m_l\le1$；$\partial\Sigma_\psi/\partial m_l=d_l/(1+\mu_l)-6d_l\mu_l/(1+\lvert\mu\rvert^2)$ 的绝对值不超过 $1+3$（$2\mu_l\le1+\lvert\mu\rvert^2$）；$\partial m_l/\partial r_j=(\pm1-m_l)/(1+r_1+r_2+r_3)$（$j=l$ 取正号），对 $j$ 的绝对值之和不超过 $4$；所以 $\Sigma_\psi$ 按 $\lVert\cdot\rVert$ 的李普希茨常数不超过 $48$，与 $c$ 无关。在 $Y_n$ 处 $m_{a_{n-1}}=1$，另两个模是 $x=x^{(\mathfrak n_n)}$（第 7 条的证明）。下一拍留在 $a_{n-1}$ 时 $\mu=(1,cx,cx)$、$1+\lvert\mu\rvert^2=2(1+c^2x^2)$；换到另一行 $a$ 时 $\mu_{a_{n-1}}=c$、$\mu_a=x$、第三个是 $cx$，$1+\lvert\mu\rvert^2=(1+c^2)(1+x^2)$。代入较大乘子 $2d_b(1+\mu_b)/(1+\lvert\mu\rvert^2)$，两种情形下三行之积就是 $\mathcal G$ 里的两个分式，按 $\tfrac12$ 与 $\tfrac14,\tfrac14$ 平均即 $\mathcal G(x)$。对每个正整数 $\mathfrak N$，$(a_{n-1},\min\{\mathfrak n_n,\mathfrak N\},a_n)$ 是一条有限、不可约的马尔可夫链，平稳时 $\min\{\mathfrak n_n,\mathfrak N\}=i$ 的概率是 $2^{-i}$（$i<\mathfrak N$）与 $2^{-(\mathfrak N-1)}$（$i=\mathfrak N$）；把 $Y_n$ 里的 $\mathfrak n_n$ 换成 $\min\{\mathfrak n_n,\mathfrak N\}$，$Y_n$ 至多移动 $r_*\bigl((1-c)/c\bigr)^{\mathfrak N}$，因为 $0\le r_*-g^i(0)\le g'(r_*)^ir_*$（$g$ 凸）。由强大数律与 $\tfrac1n\sum_b\ln M_b^{+}(n)\to-3\gamma_c$，几乎必然 $3\lvert\gamma_c-\hat\gamma_c\rvert$ 不超过 $48\mathcal B_*$ 加上一个由截断带来、$\mathfrak N\to\infty$ 时趋于零的项；令 $\mathfrak N\to\infty$，得 $\lvert\gamma_c-\hat\gamma_c\rvert\le16\mathcal B_*$；用 [J.5.4](appendix-j-s05-s04-klein64-root-limit-set.md#sec-klein64-root-limit-set) 第 6 条的上极限 $r_*^2$ 代替第 7 条的 $\mathcal B_*$，同样的论证给出 $16r_*^2$。展开：记 $u_i=1-x^{(i)}$。$u_1=(1-c)^2/(1+c^2)=\tfrac12\eta^2+\tfrac12\eta^3+\tfrac14\eta^4$，$u_2=\tfrac12\eta^2+\eta^3+\tfrac98\eta^4$，$1-x_*=\tfrac12\eta^2+\eta^3+\tfrac{13}8\eta^4$（各加 $O(\eta^5)$）；$z\mapsto\chi(cz)$ 在 $[x_*,1]$ 上的导数是 $O(\eta)$，所以 $i\ge3$ 时 $x^{(i)}-x_*=O(\eta^5)$，$i\ge2$ 时 $x^{(i)}$ 在 $x_*$ 与 $x^{(2)}$ 之间。于是 $\sum_{\mathfrak n}2^{-\mathfrak n}u_{\mathfrak n}=\tfrac12\eta^2+\tfrac34\eta^3+\tfrac{13}{16}\eta^4+O(\eta^5)$，$\sum_{\mathfrak n}2^{-\mathfrak n}u_{\mathfrak n}^2=\tfrac14\eta^4+O(\eta^5)$。$\mathcal G(1)=-\tfrac54\eta^2-\tfrac54\eta^3-\tfrac{29}{32}\eta^4+O(\eta^5)$，$\mathcal G'(1)=-2+\tfrac98\eta+\tfrac9{16}\eta^2+O(\eta^3)$，$\mathcal G''(1)=-\tfrac12+O(\eta)$，$\mathcal G'''$ 在 $[0,1]$ 上有界。所以 $\sum_{\mathfrak n}2^{-\mathfrak n}\mathcal G\bigl(x^{(\mathfrak n)}\bigr)=\mathcal G(1)-\mathcal G'(1)\sum_{\mathfrak n}2^{-\mathfrak n}u_{\mathfrak n}+\tfrac12\mathcal G''(1)\sum_{\mathfrak n}2^{-\mathfrak n}u_{\mathfrak n}^2+O(\eta^6)=-\tfrac14\eta^2-\tfrac5{16}\eta^3-\tfrac{15}{32}\eta^4+O(\eta^5)$；乘以 $-\tfrac13$ 得 $\hat\gamma_c$ 的展开。四阶的修正：由第 7 条，$c\to1$ 时 $r_{a_{n-1}}(n)=g^{\mathfrak n_n}(0)+O(\eta^5)$（$g'(\rho)=O(\eta)$，$\mathcal B(\rho)=O(\eta^4)$）；$\mathfrak n_n\ge2$ 时另两个比是 $O(\eta^8)$；$\mathfrak n_n=1$ 时，上一段的那一行的比在换行之前是 $\tfrac14\eta^2+O(\eta^3)$（它在 $g(0)$ 与 $r_*$ 之间，至多差 $O(\eta^5)$），第三个比是 $O(\eta^4)$，$N=2+O(\eta)$，所以换行的一拍之后它是 $\tfrac1{16}\eta^4+O(\eta^5)$，第三个比是 $O(\eta^6)$。在 $Y_n$ 处 $\partial\Sigma_\psi/\partial m_l=\tfrac12-\tfrac32+O(\eta)$，$\partial m_l/\partial r_j=-2+O(\eta^2)$（$j\ne l$）与 $O(\eta^2)$（$j=l$），所以对每个 $j$，$\partial\Sigma_\psi/\partial r_j=4+O(\eta)$；二阶导对 $c$ 一致有界。$\mathfrak n_n=1$ 的平稳概率是 $\tfrac12$，由同一条强大数律，$\tfrac1n\sum_b\ln M_b^{+}(n)$ 的极限是 $\sum_{\mathfrak n}2^{-\mathfrak n}\mathcal G\bigl(x^{(\mathfrak n)}\bigr)+\tfrac12\cdot4\cdot\tfrac1{16}\eta^4+O(\eta^5)$，即 $\gamma_c=\hat\gamma_c-\tfrac1{24}\eta^4+O(\eta^5)$。「从顶点到根的通道」第 6 条从另一条路得到同样的 $\eta^3$ 项。

第 5 条：$r=(r_*,0,0)$（$r_*$ 在第 $a$ 位）时 $m_a=1$、另两个模是 $x_*$，$\mu=(1,cx_*,cx_*)$，$1+\lvert\mu\rvert^2=2+2c^2x_*^2=4c$，代入乘子的式子即得；$F_a$ 的雅可比矩阵在第 $a$ 行是 $g'(r_*)$，另两行带因子 $\sqrt{r_b'}=0$。连续当拍时乘子趋于这些值。$(1+cx_*)^2=2c+2\sqrt{2c-1}<4c$ 等价于 $2c-1<c^2$，即 $(1-c)^2>0$。

第 6 条：在「随动坐标里的一拍」的精确式里，对角部分的三个系数 $\zeta_{b,k}$ 的分子多出 $\mu_{b,j}\mu_{b,\bar j}$，分母多出六个横向的 $\mu^2$，都是横向的二阶；横向的一拍是上面的那个矩阵（用带扰动的对角部分的 $\mu_{b,k}$；分母更大只使它变小）加上二阶项 $2\epsilon_jd_{b'}d_{b''}t_{b',j}t_{b'',j}/(1+\lvert\mu\rvert^2)$。记 $e_{b,n}$ 为第 $n$ 拍第 $b$ 行横向在两个本征方向上的分量的较大绝对值，$e_n=\max_be_{b,n}$；$\Delta_n$ 为带扰动的对角部分与从同一对角部分出发的根标架上的轨道在 $r$ 坐标下的距离；$A_b(j\to n)$ 为后者上第 $b$ 行较大乘子从第 $j$ 拍到第 $n-1$ 拍的积。$F_a$ 把 $[0,\rho_1]^3$ 映入 $[0,h(\rho_1)]^3$，$h(\rho_1)<\rho_1$，所以 $e_n$ 足够小时带扰动的对角部分也留在 $[0,\rho_1]^3$ 里。乘子是 $\mu$ 的光滑函数且不小于 $c/2$，较小乘子的绝对值不超过较大的，所以有只依赖 $c$ 的常数 $K$ 使

$$
\Delta_{n+1}\le q_1\Delta_n+Ke_n^2,\qquad e_{b,n+1}\le A_b(n\to n+1)\,(1+K\Delta_n)\,e_{b,n}+Ke_n^2 .
$$

由第 4 条，对 $0<\varepsilon<\gamma_c/8$，几乎必然有 $C<\infty$ 使 $A_b(j\to n)\le Ce^{-\gamma_c(n-j)+\varepsilon n}$ 对一切 $0\le j\le n$ 与一切 $b$ 成立（$\ln A_b(j\to n)=\ln A_b(0\to n)-\ln A_b(0\to j)$）；由第 3 条，两条根标架上的轨道的对数乘子之差按几何级数可和，所以 $C$ 对 $[0,\rho_1]^3$ 里一切出发点可取同一个。设 $e_0\le\delta$，归纳假设 $e_j\le4C\delta e^{-(\gamma_c-2\varepsilon)j}$ 对 $j<n$ 成立，且 $\prod_{i<n}(1+K\Delta_i)\le2$。逐行展开递推（每一行只乘自己那一行的乘子），

$$
e_n\le2\Bigl[C\delta e^{-(\gamma_c-\varepsilon)n}+\sum_{j<n}Ce^{-\gamma_c(n-j-1)+\varepsilon n}\cdot16KC^2\delta^2e^{-2(\gamma_c-2\varepsilon)j}\Bigr]\le2C\delta e^{-(\gamma_c-\varepsilon)n}\Bigl[1+\frac{16KC^2\delta\,e^{\gamma_c}}{1-e^{-\gamma_c/2}}\Bigr],
$$

而 $\sum_i\Delta_i\le\dfrac{K}{1-q_1}\sum_ie_i^2\le\dfrac{16KC^2\delta^2}{(1-q_1)\bigl(1-e^{-2(\gamma_c-2\varepsilon)}\bigr)}$。$\delta$ 足够小时右边的方括号不超过 $2$，$K\sum_i\Delta_i\le\ln2$，归纳闭合。于是 $e_n\le4C\delta e^{-(\gamma_c-2\varepsilon)n}$，$\Delta_n\le K\sum_{j<n}q_1^{\,n-1-j}e_j^2\to0$。逐行展开这一步不能换成每拍取三行乘子的最大值：当拍那一行的乘子不小于一，最大值之积并不衰减。

第 7 条：$r_b'=\bigl((1+c)r_b+(1-c)r_{\bar b}\bigr)^2/N^2$ 只含不当拍的两个比，$N\ge1+c$，所以不当拍的两个比的较大者一拍之后不超过它在一拍之前的值的 $\mathcal B$；一段的第一拍从 $[0,\rho]^3$ 出发得 $\mathcal B(\rho)$，此后逐拍迭代。$\mathcal B(t)=\tfrac14(1+c)^2\bigl(4t/(1+c)^2\bigr)^2$，迭代即得封闭式。这一段开始时 $r_a$ 是上一段里不当拍的比，在 $0$ 与 $\mathcal B^{\mathfrak n'}(\rho)$ 之间；段内 $r_a\mapsto g(r_a)$，$g$ 递增，所以 $r_a(n)\ge g^{\mathfrak n}(0)$；两条迭代都不超过 $\rho$，$g$ 凸，中值不等式每拍给一个不超过 $g'(\rho)$ 的因子。两个槽：$(1+c)+(1-c)r$ 与 $(1-c)+(1+c)r$ 之差是 $2c(1-r)$、和是 $2(1+r)$，代入 $g$ 得 $\dfrac{1-g(r)}{1+g(r)}=\chi\Bigl(c\,\dfrac{1-r}{1+r}\Bigr)$；$r=0$ 对应 $x=1$，所以 $x^{(i)}=\bigl(1-g^i(0)\bigr)/\bigl(1+g^i(0)\bigr)$，由第 1 条递减趋于 $x_*$；支在两个槽上的理由同第 3 条证明里的极限态。上极限：$\rho$ 接近 $r_*$ 时 $g'(\rho)\le1$；$4\rho\le(1+c)^2$ 时 $\mathcal B^{i}(\rho)\le\mathcal B(\rho)$（否则 $\mathcal B(\rho)\ge\rho$，而各个比都不超过 $\rho$，结论是平凡的）；换行无穷多次时，从某拍起当前这一段与上一段都在第 $n_0$ 拍之后开始，差不超过 $\mathcal B(\rho)$；只换行有限次时两边的 $r_a$ 都趋于 $r_*$，另两个比都趋于零。平稳概率：$\Pr(a_{n-1}=\dots=a_{n-\mathfrak n}=a\ne a_{n-\mathfrak n-1})=\tfrac13\cdot2^{-(\mathfrak n-1)}\cdot\tfrac12$，对 $a$ 求和。

**解释，不是定理。** 第 4 条的收缩很弱，起伏却大。$c\to1$ 时，到领头阶，第 $b$ 行较大乘子的对数每拍是 $+\eta$（当拍，平稳概率 $\tfrac13$）或 $-\tfrac12\eta$（不当拍），均值为零，到二阶才有 $-\tfrac1{12}\eta^2$ 的漂移（下一阶见第 4 条）。所以 $\ln M_b^{+}$ 像一个带小的负漂移的随机游动，长时间的方差每拍约是 $\tfrac56\eta^2$：当拍与否的示性函数方差是 $\tfrac29$，链的另两个本征值都是 $\tfrac14$，相关使它乘以 $1+2\cdot\tfrac13=\tfrac53$，再乘以两种取值之差的平方 $\tfrac94\eta^2$。按布朗运动近似，这样的游动从任一时刻起向上爬升超过 $x$ 的概率约为 $e^{-\theta x}$，$\theta$ 是漂移的两倍除以方差，即 $\tfrac15$。所以大小为 $\varepsilon$ 的横向偏离在最终衰减之前被放大到量级一的概率约是 $\varepsilon^{1/5}$ 的量级：$\varepsilon=10^{-5}$ 时约十分之一。浮点运算每拍重新注入 $10^{-16}$ 量级的横向偏离，这说明了下一节浮点检验里“间歇地被放大后又回落”的现象；衰减到 $e^{-1}$ 平均要约 $12/\eta^2$ 拍，这也说明了 $c$ 接近一时贴近根标架为什么要很多拍。这里的 $\tfrac15$ 只是布朗运动近似的估计；在通道的两端它是一个精确的指数，并有下一阶的展开，见 [J.5.1](appendix-j-s05-s01-klein64-channel-random-walk.md#sec-klein64-channel-walk)。

**一阶为什么处处抵消（手工推导，末句是解释）。** 上面的 $+\eta$ 与 $-\tfrac12\eta$ 不是根标架特有的。对单位向量 $v$，记 $\lvert\zeta_a\rvert^2(v)$ 为纯态 $vv^{\!\top}$ 第 $a$ 行三个系数的平方和。纯度为一给出 $\sum_a\lvert\zeta_a\rvert^2=3$；$vv^{\!\top}$ 在第 $a$ 行顶点标架上的对角部分是 $\tfrac14\bigl(I+\sum_k\zeta_{a,k}P_{a,k}\bigr)$，所以 $v$ 在这个标架的四个向量 $\hat e_i$ 上的分量的四次方之和是 $\tfrac14\bigl(1+\lvert\zeta_a\rvert^2\bigr)$。当拍是第 $a$ 行时，去相干在这个标架上，之后是 $vv^{\!\top}+\eta\,(\hat D-vv^{\!\top})$，$\hat D=\sum_i(\hat e_i\cdot v)^2\hat e_i\hat e_i^{\!\top}$；最大本征值 $1$ 单重、与其余的相距一，一阶微扰给出本征向量 $v+\eta\bigl(\hat Dv-(v^{\!\top}\hat Dv)\,v\bigr)+O(\eta^2)$，而 $\hat Dv=\sum_i(\hat e_i\cdot v)^3\hat e_i$，$\hat Dv-(v^{\!\top}\hat Dv)\,v$ 是四次方之和在单位球面上的梯度的四分之一，即 $\tfrac1{16}\nabla\lvert\zeta_a\rvert^2$；$\Theta$ 不改本征向量，把最大本征值变成 $1-O(\eta^2)$。所以纯态一拍之后最大本征值的向量是

$$
v+\tfrac1{16}\,\eta\,\nabla\lvert\zeta_a\rvert^2(v)+O(\eta^2),
$$

$O(\eta^2)$ 的常数对 $v$ 一致，这一拍在单位球面上的切映射到一阶是 $I+\tfrac1{16}\eta\,\nabla^2\lvert\zeta_a\rvert^2$（球面上的黑塞矩阵）。三行之和是常数，所以三个梯度之和与三个黑塞矩阵之和都是零。三个梯度同时为零的单位向量恰是十二条顶点线与十二条根线：在一个标架的坐标里，四次方之和在球面上的临界点是非零坐标的绝对值全相等的向量，共四十条线，即这个标架的四条轴线、另两个顶点标架的八条线、十二条根线与十六条恰有三个非零坐标的线；前三类对三个标架都是临界的，后十六条在另两个顶点标架的坐标里都不是（分量的绝对值是一个 $\tfrac{\sqrt3}2$ 与三个 $\tfrac1{2\sqrt3}$）。顶点线上所在那一行的 $\lvert\zeta_a\rvert^2$ 取最大值 $3$、另两行是 $0$；根线上三行都是 $1$。根线上 $\tfrac1{16}\nabla^2\lvert\zeta_a\rvert^2$ 的本征值是 $1,-\tfrac12,-\tfrac12$，$1$ 沿第 $a$ 行较大的横向方向，这就是上面的 $+\eta$ 与 $-\tfrac12\eta$；顶点线上，所在那一行是三重的 $-1$，另两行是三重的 $\tfrac12$，就是下面顶点族里 $\ln c$ 与 $\ln\tfrac{1+c}{2c}$ 的领头阶 $-\eta$ 与 $\tfrac12\eta$。行的链平稳时三行等可能，所以一拍的一阶位移与一阶切映射对平稳分布平均处处为零；给定上一拍的行，平均是 $\tfrac1{64}\eta\nabla\lvert\zeta_{a_{n-1}}\rvert^2$，不为零，相邻两拍的这种相关与二阶项同阶。由此读出“纯态附近一切增长率与衰减率都从 $\eta^2$ 起，不只是 $\gamma_c$ 与顶点族的增长率”，这是解释，不是定理：上面说的是一拍的一阶部分的平均，没有对指数本身给出新的结论。

**顶点族的横向（手工推导）。** 正文双叶模型的初态，第一叶的单位基向量，在顶点族里（「顶点族：只剩一个极化」），结论 5 说清了族内的极化。这一族经得起族外的扰动吗？设系数只在第 $a$ 行：$\zeta_{a,k}=p\,s_k$，$s_k=\pm1$ 是 $P_{a,k}$ 在顶点 $q$ 上的本征值，同一行的三个矩阵之积是 $I$，所以 $s_1s_2s_3=1$；$\mu_{a,k'}\mu_{a,k''}=y^2s_k$，所以 $s_k$ 在随动坐标里不随拍改变。记 $d=d_a$、$y=d\,p$，于是 $p'=\Psi(y)$。横向是另两行 $b,\bar b$ 的六个系数，到一阶按列成对：第 $k$ 列的一对 $(t_{b,k},t_{\bar b,k})$ 一拍乘以

$$
\frac2{1+3y^2}\begin{pmatrix}d_b&\sigma_ky\,d_{\bar b}\\ \sigma_ky\,d_b&d_{\bar b}\end{pmatrix},\qquad \sigma_k=\epsilon_ks_k .
$$

（系数只在第 $a$ 行的任意态，这一对的一拍矩阵是 $\tfrac2{1+\lvert\mu\rvert^2}\bigl(\begin{smallmatrix}d_b&\epsilon_k\mu_{a,k}d_{\bar b}\\ \epsilon_k\mu_{a,k}d_b&d_{\bar b}\end{smallmatrix}\bigr)$，下一节顶点标架上一般的态的数值用的是它；顶点族上 $\mu_{a,k}=y\,s_k$、$\lvert\mu\rvert^2=3y^2$，就是上式。）当拍是第 $a$ 行时两个对角元都是 $c$，否则一个是 $1$、一个是 $c$；各拍的矩阵一般不能同时对角化。但在与态、与门都无关的基 $v_\pm=(1,\pm\sigma_k)$ 下，它是一个标量乘一个二阶矩阵：

$$
M=\frac{\Psi(y)}{y}\operatorname{diag}\bigl(1,\varkappa(y)\bigr)\,K,\qquad \varkappa(y)=\frac{1-y}{1+y},
$$

当拍是第 $a$ 行时 $K=cI$；是 $b$ 时 $K=\tfrac12\bigl(\begin{smallmatrix}1+c&1-c\\ 1-c&1+c\end{smallmatrix}\bigr)$，是 $\bar b$ 时非对角元变号。$v_+$ 与 $v_-$ 正交、长度都是 $\sqrt2$，所以在 $v_\pm$ 下量出的长度与原坐标里的只差一个公共的因子 $\sqrt2$。记 $n_a$ 为前 $n$ 拍里当拍是第 $a$ 行的拍数，

$$
\bar\varkappa=\varkappa(c\,x_+),\qquad \varsigma_0=\frac{1-\sqrt c}{1+\sqrt c},\qquad \varphi(\varsigma)=\frac{(1-c)+(1+c)\varsigma}{(1+c)-(1-c)\varsigma},
$$

$\varsigma_*$ 为 $\varsigma=\bar\varkappa\varphi(\varsigma)$ 的较小根，$\nu_\pm=\tfrac12\bigl((1+c)\pm(1-c)\varsigma_*\bigr)$。设 $0.6\le c<1$，$p_0\ge x_+$（$x_+$ 见结论 5；正文的初态 $p_0=1$ 在内）。

1. $\varsigma_*<\varsigma_0$，于是 $\nu_->\sqrt c$。
2. 记 $\ell_n$ 为从 $v_+$ 出发的横向扰动 $n$ 拍之后在 $v_\pm$ 下的长度（初始为一）。对每一条门序列、每一个 $n$，

   $$
   \frac{p_n}{p_0}\,c^{\,n_a}\Bigl(\frac{\nu_-}{c}\Bigr)^{n-n_a}\ \le\ \ell_n\ \le\ \sqrt{1+\varsigma_*^2}\;\frac{p_n}{p_0}\,c^{\,n_a}\Bigl(\frac{\nu_+}{c}\Bigr)^{n-n_a} .
   $$

   这不是对每一条门序列的增长：第 $a$ 行一直当拍时 $\ell_n=(p_n/p_0)\,c^n$，按 $c^n$ 收缩；$p_0=1$ 时 $p_n$ 保持为一，这就是 J.3 里对角槽的乘子 $c$。
3. 几乎必然

   $$
   \delta_-\le\liminf_{n\to\infty}\frac1n\ln\ell_n\le\limsup_{n\to\infty}\frac1n\ln\ell_n\le\delta_+,\qquad \delta_\pm=\tfrac23\ln\frac{\nu_\pm}{\sqrt c},\qquad \delta_->0 .
   $$

4. $\varsigma_*=\tfrac14\eta^2+O(\eta^3)$，$\delta_-=\tfrac1{12}\eta^2+O(\eta^4)$，$\delta_+=\tfrac1{12}\eta^2+\tfrac16\eta^3+O(\eta^4)$。两个界之间还有更准的值：几乎必然，这一列的最大增长率（乘积的范数取 $\tfrac1n\ln$ 的上、下极限，各与下式相差不超过 $C\eta^5$，$C$ 与轨道、门序列无关）是

   $$
   \tfrac23\ln\frac{1+c}{2\sqrt c}+\tfrac1{48}\eta^3+\tfrac{29}{768}\eta^4=\tfrac1{12}\eta^2+\tfrac5{48}\eta^3+\tfrac{85}{768}\eta^4+O(\eta^5),
   $$

   主项是两个保留率 $1$ 与 $c$ 的算术平均对几何平均之比的对数的 $\tfrac23$。例：$c=0.6,\ 0.8,\ 0.9$ 时 $[\delta_-,\delta_+]$ 约为 $[0.0017,\,0.041]$、$[0.0030,\,0.0053]$、$[0.00082,\,0.00103]$。
5. 其余的方向，与各列里收缩的那一个。沿族的方向每拍乘以 $d\,\Psi'(y)\le\tfrac{40}{49}$，对每一条门序列按 $(\tfrac{40}{49})^n$ 收缩。标架内的两个方向（第 $a$ 行三个系数的绝对值不全相等）$n$ 拍的乘子恰是 $\dfrac{p_n}{p_0}\prod_{j<n}\varkappa(y_j)$，对每一条门序列不超过 $\bar\varkappa^{\,n}/p_0$。每一列的一对，$n$ 拍的乘积的行列式是 $\bigl(\tfrac{p_n}{p_0}\bigr)^2c^{\,3n_a-n}\prod_{j<n}\varkappa(y_j)$，几乎必然其增长率不超过 $\ln\bar\varkappa<0$，所以那一对的较小的奇异值几乎必然按不低于 $\delta_-+\lvert\ln\bar\varkappa\rvert$ 的速率收缩。线性化在一组正交分解下分块对角（第 $a$ 行里沿 $(s_1,s_2,s_3)$ 的方向、与它正交的两个方向、三列各一对），所以它的九个奇异值里几乎必然恰有三个增长（每列一个），其余六个趋于零。每列里收缩的不是 $v_-$，也不是任何固定的方向：一个扰动在 $v_\pm$ 下的两个分量，只要在某一拍 $v_-$ 的分量与 $v_+$ 的分量之比的绝对值小于 $\bar\varkappa/\varsigma_*$（$\varsigma=\bar\varkappa\varphi(\varsigma)$ 的较大根），此后几乎必然按 $[\delta_-,\delta_+]$ 里的速率增长。
6. 失稳的方向。$P_{a,k}$ 在 $q$ 所在标架的四个顶点上两个取 $+1$、两个取 $-1$，把它们配成两对；记与 $q$ 同对的顶点为 $\hat q_k$。把 $q$ 朝 $\hat q_k$ 倾斜（$q\to q+\varepsilon\hat q_k$）的切向量 $q\hat q_k^{\!\top}+\hat q_kq^{\!\top}$ 只落在第 $k$ 列的这一对上，方向恰是 $v_+$；同一标架里另两个顶点之间的相干是 $v_-$。$(q\pm\hat q_k)/\sqrt2$ 是第 $k$ 列的根标架的两个向量，所以沿 $v_+$ 就是沿大圆朝根标架里的根倾斜，三列各一个。在 $q$ 所在的顶点标架里看，六个非对角元恰是六个横向方向：涉及 $q$ 的三个是 $v_+$，不涉及 $q$ 的三个是 $v_-$；对角元的变化是沿族与标架内的三个方向。$v_-$ 并不收缩：当拍不是第 $a$ 行时，$K$ 的非对角元把它混进 $v_+$，那一拍之后两个分量之比的绝对值是 $\varkappa(y)(1+c)/(1-c)<\bar\varkappa/\varsigma_*$（因为 $\varsigma_*<\varsigma_0<(1-c)/(1+c)$），由第 5 条它此后同样增长；只有 $p=1$ 且当拍是第 $a$ 行时 $\varkappa(y)=0$，那一拍把 $v_-$ 抹掉。例：$q=e_1$、$k=2$（$\{12\mid34\}$）时 $\hat q_2=e_2$，$E_{12}+E_{21}=\tfrac12(I\otimes X+Z\otimes X)$ 是 $v_+$，$E_{34}+E_{43}=\tfrac12(I\otimes X-Z\otimes X)$ 是 $v_-$。

这些都是线性化的结论：说的是切向量的增长率，不是扰动之后的轨道离开顶点族的邻域。$0.6$ 是这里的粗的界的要求（第 1 条的不等式两边约在 $c\approx0.589$ 相等），不是失稳本身的门槛：把 $\beta/\alpha$ 的粗的界换成精确的一拍递推，正的两侧界推到 $c>c_{\mathrm A}\approx0.5720$（[J.5.6](appendix-j-s05-s06-klein64-vertex-family.md#sec-klein64-vertex-family)「锐化的横向锥」）；增长率为正对整个 $2^{-3/2}<c<1$ 有手工推导（J.5.6「横向失稳的恒等式与下界」，$c\ge2\sqrt3-3$ 时下界显式），$2^{-3/2}<c<0.6$ 时浮点检验里增长率也为正（下一节）。$p_0<x_+$ 时，由结论 5 第 3 条，几乎必然从某一拍起 $p_n\ge x_+$，此后第 2 至 4 条照样成立；$p<1$ 时各拍的矩阵都可逆，所以这一列的最大增长率几乎必然仍不低于 $\delta_-$。与根标架对照：那里三行较大的横向指数是 $-\gamma_c$，$\gamma_c=\tfrac1{12}\eta^2+\tfrac5{48}\eta^3+\tfrac{11}{96}\eta^4+O(\eta^5)$（「根标架旁的同步」第 4 条），到 $\eta^3$ 恰好相反，在 $\eta^4$ 分开：$\gamma_c$ 减去顶点族的增长率是 $\tfrac1{256}\eta^4+O(\eta^5)$。所以 $\eta$ 足够小时两者不相等，顶点族的增长率较小，相对差是 $O(\eta^2)$；$\eta$ 不小时只有数值，两者相差不到百分之二（下一节）；J.5.6 用同一组窗口给出 $0.55\le c\le0.95$ 若干点上两个指数的窄包络（数值），表中各点都是 $\gamma_c$ 较大。为什么这么近，见下面「从顶点到根的通道」第 6 条：两者是同一个因子的对数沿两端的轨道的时间平均。

证明。在「随动坐标里的一拍」的式子里取 $b\ne a$：分子里 $\mu_{b,k'}\mu_{b,k''}$ 是横向的二阶，$\epsilon_k\mu_{a,k}\mu_{\bar b,k}$ 的一阶部分是 $\epsilon_ks_ky\,d_{\bar b}t_{\bar b,k}$，分母与底轨道的 $1+3y^2$ 只差二阶：这就是上面的矩阵。第 $a$ 行的系数的一阶变化只来自第 $a$ 行（$\epsilon_k\mu_{b,k}\mu_{\bar b,k}$ 与分母里横向的平方都是二阶），横向的一阶变化也不含第 $a$ 行的扰动（那些项都乘着为零的横向系数），所以线性化按第 $a$ 行与三列各一对分块对角。$\bigl(\begin{smallmatrix}1&\sigma_ky\\ \sigma_ky&1\end{smallmatrix}\bigr)$ 在 $v_\pm$ 上的本征值是 $1\pm y$，$\operatorname{diag}(d_b,d_{\bar b})$ 在 $v_\pm$ 下的矩阵是 $\tfrac12\bigl(\begin{smallmatrix}d_b+d_{\bar b}&d_b-d_{\bar b}\\ d_b-d_{\bar b}&d_b+d_{\bar b}\end{smallmatrix}\bigr)$，即 $K$；再用 $2(1+y)/(1+3y^2)=\Psi(y)/y$ 即得 $M$。标量的账：$d\,\Psi(y)/y=p'/p$，所以 $\prod_{j<n}\Psi(y_j)/y_j=(p_n/p_0)\,c^{-(n-n_a)}$，加上第 $a$ 行当拍时的 $K=cI$，合计 $(p_n/p_0)\,c^{\,2n_a-n}$。去掉它，记这一对在 $v_\pm$ 下的分量为 $(\alpha,\beta)$：第 $a$ 行当拍时 $\alpha$ 不变、$\beta$ 乘以 $\varkappa(y)$；否则 $\alpha'=\tfrac12\bigl((1+c)\alpha\pm(1-c)\beta\bigr)$，$\beta'=\tfrac12\varkappa(y)\bigl(\pm(1-c)\alpha+(1+c)\beta\bigr)$。由结论 5 第 3 条（$0.6>2\sqrt3-3$），一切 $p_n\ge x_+$，所以 $y\ge c\,x_+$，$\varkappa(y)\le\bar\varkappa$（$\varkappa$ 递减）。记 $\varsigma=\lvert\beta/\alpha\rvert$。第 $a$ 行当拍时 $\varsigma'=\varkappa\varsigma\le\varsigma$；否则，只要 $\varsigma<(1+c)/(1-c)$，$\lvert\alpha'\rvert$ 在 $\tfrac12\lvert\alpha\rvert\bigl((1+c)\mp(1-c)\varsigma\bigr)$ 之间，$\varsigma'\le\bar\varkappa\varphi(\varsigma)$；$\varphi$ 在 $[0,(1+c)/(1-c))$ 上递增（导数的分子是 $(1+c)^2+(1-c)^2$）。

第 1 条：$(1-c)\varsigma_0=(1-\sqrt c)^2$，所以 $(1+c)-(1-c)\varsigma_0=2\sqrt c$，$(1-c)+(1+c)\varsigma_0=2\varsigma_0(1+\sqrt c+c)$，$\varphi(\varsigma_0)=\varsigma_0(1+\sqrt c+c)/\sqrt c$。于是 $\bar\varkappa\varphi(\varsigma_0)<\varsigma_0$ 等价于 $\bar\varkappa<\sqrt c/(1+\sqrt c+c)$，即 $c\,x_+>(1+c)/(1+\sqrt c)^2$。左边是 $\tfrac13\bigl(c+\sqrt{c^2+6c-3}\bigr)$，随 $c$ 递增；右边记 $s=\sqrt c$ 是 $(1+s^2)/(1+s)^2$，对 $s$ 的导数是 $2(s-1)/(1+s)^3<0$，递减；$c=0.6$ 时左边约 $0.5266$、右边约 $0.5081$，所以对 $0.6\le c<1$ 都成立。二次式 $(1-c)\varsigma^2-(1+c)(1-\bar\varkappa)\varsigma+\bar\varkappa(1-c)$ 等于 $\bigl((1+c)-(1-c)\varsigma\bigr)\bigl(\bar\varkappa\varphi(\varsigma)-\varsigma\bigr)$，在 $0$ 处为正、在 $\varsigma_0$ 处为负，所以它在 $(0,\varsigma_0)$ 里恰有一个根，就是较小根 $\varsigma_*$。最后 $\nu_->\tfrac12\bigl((1+c)-(1-c)\varsigma_0\bigr)=\sqrt c$。

第 2 至 4 条：$\varsigma\le\varsigma_*$ 时 $\bar\varkappa\varphi(\varsigma)\le\bar\varkappa\varphi(\varsigma_*)=\varsigma_*$，所以 $[0,\varsigma_*]$ 不变；从 $\varsigma=0$ 出发，归纳得一切 $\varsigma_n\le\varsigma_*$。于是第 $a$ 行当拍时 $\lvert\alpha\rvert$ 不变，否则乘以 $[\nu_-,\nu_+]$ 里的数；长度在 $\lvert\alpha\rvert$ 与 $\lvert\alpha\rvert\sqrt{1+\varsigma_*^2}$ 之间，乘回标量即得第 2 条。第 $a$ 行一直当拍时 $\beta$ 保持为零、$\alpha$ 不变，长度就是标量 $(p_n/p_0)\,c^n$。$p_n\in[x_+,1]$，所以 $\tfrac1n\ln(p_n/p_0)\to0$；由行的链的强大数律，几乎必然 $n_a/n\to\tfrac13$；代入第 2 条，$\tfrac13\ln c+\tfrac23\ln(\nu_\pm/c)=\tfrac23\ln(\nu_\pm/\sqrt c)$。$c\to1$ 时 $1-x_+=\tfrac14\eta^2+O(\eta^3)$，$\bar\varkappa=\tfrac12\eta+O(\eta^2)$，$\varsigma_0=O(\eta)$，$\varphi(\varsigma_0)=O(\eta)$，所以 $\varsigma_*\le\bar\varkappa\varphi(\varsigma_0)=O(\eta^2)$，而 $\varphi(\varsigma)=\tfrac12\eta+O(\eta^2)$ 对 $\varsigma=O(\eta^2)$ 一致，于是 $\varsigma_*=\bar\varkappa\varphi(\varsigma_*)=\tfrac14\eta^2+O(\eta^3)$；$\ln\bigl(1\pm\tfrac{1-c}{1+c}\varsigma_*\bigr)=\pm\tfrac18\eta^3+O(\eta^4)$，又 $\tfrac23\bigl(\ln(1-\tfrac12\eta)-\tfrac12\ln(1-\eta)\bigr)=\tfrac1{12}\eta^2+\tfrac1{12}\eta^3+O(\eta^4)$，得 $\delta_\pm$ 的展开。最大增长率：记 $\varsigma=\beta/\alpha$（带符号），$\mathfrak s_j=+1$ 或 $-1$ 表示第 $j$ 拍当拍的是 $b$ 或 $\bar b$；$K$ 的非对角元、$\alpha'$ 与 $\beta'$ 里的 $\pm$ 是同一个 $\mathfrak s_j$，所以 $\ln\lvert\alpha_{j+1}/\alpha_j\rvert$ 在第 $a$ 行当拍时是 $0$，否则是 $\ln\tfrac12\bigl((1+c)+\mathfrak s_j(1-c)\varsigma_j\bigr)$。$p\in[x_+,1]$，记 $\delta_j=1-p_j$（第 $j$ 拍之前的值）。$\Psi(1-\epsilon)=1-\epsilon^2/(4-6\epsilon+3\epsilon^2)$，所以第 $a$ 行的一拍之后 $\delta=O(\eta^4)$，不是第 $a$ 行的一拍之后 $\delta=\tfrac14\eta^2+O(\eta^3)$：$\delta_j=\tfrac14\eta^2[a_{j-1}\ne a]+O(\eta^3)$。于是 $\varkappa(p)=O(\eta^2)$，$\varkappa(c\,p)=\tfrac12\eta\bigl(1+\tfrac12\eta+\delta/\eta\bigr)+O(\eta^3)$，又 $\tfrac{1-c}{1+c}=\tfrac12\eta(1+\tfrac12\eta)+O(\eta^3)$、$\lvert\varsigma\rvert\le\varsigma_*$；代入 $\varsigma$ 的一拍：第 $a$ 行的一拍之后 $\varsigma=O(\eta^4)$；第 $j-1$ 拍不是第 $a$ 行时 $\varsigma_j=\tfrac14\eta^2(1+\eta)\,\mathfrak s_{j-1}+\tfrac1{16}\eta^3\bigl(\mathfrak s_{j-1}+2\mathfrak s_{j-2}\bigr)[a_{j-2}\ne a]+O(\eta^4)$（第二项里前一个来自 $\delta_{j-1}$，后一个来自 $\varsigma_{j-1}$）。不是第 $a$ 行的一拍里 $\ln\tfrac12\bigl((1+c)+\mathfrak s_j(1-c)\varsigma_j\bigr)=\ln\tfrac{1+c}2+\tfrac12\eta(1+\tfrac12\eta)\,\mathfrak s_j\varsigma_j+O(\eta^5)$，误差对一切 $j$ 一致。除误差外右边只依赖相邻三拍的行，相邻三拍的行是一条有限、不可约的马尔可夫链；行的链可逆、平稳分布均匀，所以给定当拍是 $b$，上一拍是 $b$、$\bar b$、$a$ 的条件概率是 $\tfrac12$、$\tfrac14$、$\tfrac14$，$\bar b$ 同样。平稳时 $\mathfrak s_j\mathfrak s_{j-1}[a_j,a_{j-1}\ne a]$ 的均值是 $\tfrac23(\tfrac12-\tfrac14)=\tfrac16$，再要求 $a_{j-2}\ne a$ 时是它的 $\tfrac34$，即 $\tfrac18$；$\mathfrak s_j\mathfrak s_{j-2}[a_j,a_{j-1},a_{j-2}\ne a]$ 的均值是 $\tfrac23\cdot\tfrac14\cdot\tfrac14=\tfrac1{24}$。由强大数律，几乎必然 $\tfrac1n\ln\lvert\alpha_n\rvert$ 的上、下极限与 $\tfrac23\ln\tfrac{1+c}2+\tfrac12\eta(1+\tfrac12\eta)\bigl(\tfrac1{24}\eta^2(1+\eta)+\tfrac1{128}\eta^3+\tfrac1{192}\eta^3\bigr)=\tfrac23\ln\tfrac{1+c}2+\tfrac1{48}\eta^3+\tfrac{29}{768}\eta^4+O(\eta^5)$ 相差 $O(\eta^5)$；加上标量 $\tfrac1n\ln\bigl((p_n/p_0)\,c^{\,2n_a-n}\bigr)\to-\tfrac13\ln c$，又 $\tfrac23\ln\tfrac{1+c}{2\sqrt c}=\tfrac1{12}\eta^2+\tfrac1{12}\eta^3+\tfrac7{96}\eta^4+O(\eta^5)$，得第 4 条的值。$\ell_n$ 与 $\lvert\alpha_n\rvert$ 只差有界的因子。由第 5 条，进入锥的向量最终有 $\lvert\varsigma\rvert\le2\varsigma_*$，同样的估计成立；$v_-$ 在第一次不是第 $a$ 行的一拍之后进入锥（第 6 条），或被第 $a$ 行的一拍抹掉；$v_\pm$ 张成那个平面，所以乘积的范数的上、下极限也是这个值。

第 5 条：沿族的乘子是 $d\,\Psi'(y)$，$\Psi'(y)=2(1-y)(1+3y)/(1+3y^2)^2$ 的分子在 $y\ge\tfrac13$ 时递减、分母递增，而 $y\ge c\,x_+>\tfrac12$，所以 $d\,\Psi'(y)\le\Psi'(\tfrac12)=\tfrac{40}{49}$。标架内：在 $m=(p,p,p)$（以 $q$ 作标号 $0$ 的三个模）处把 $Q(d\,m)$ 线性化，对三个分量之和为零的扰动 $\delta$，分母的导数项与 $\sum_l\mu_l\delta_l=y\sum_l\delta_l=0$ 成正比而消失，又 $\delta_{l'}+\delta_{l''}=-\delta_l$，剩下 $2d(1-y)\delta_l/(1+3y^2)=d\,\dfrac{\Psi(y)}{y}\varkappa(y)\,\delta_l$；而 $\prod_jd_j\Psi(y_j)/y_j=p_n/p_0$。行列式：$\det M=(\Psi(y)/y)^2\varkappa(y)\det K$，$\det K=c^2$（第 $a$ 行当拍）或 $c$（否则），逐拍相乘即得，几乎必然 $(3n_a-n)/n\to0$。较大的奇异值不小于 $\ell_n$，较小的等于行列式的绝对值除以较大的，所以它的增长率的上极限不超过 $\ln\bar\varkappa-\delta_-$。锥：第 1 条证明里的二次式在两根 $\varsigma_*$ 与 $\bar\varkappa/\varsigma_*$ 之间为负，两根之和是 $(1+c)(1-\bar\varkappa)/(1-c)$，所以较大根小于 $(1+c)/(1-c)$，在两根之间 $\bar\varkappa\varphi(\varsigma)<\varsigma$。设某一拍 $\varsigma\le b<\bar\varkappa/\varsigma_*$，$b\ge\varsigma_*$：第 $a$ 行当拍时 $\varsigma$ 不增，否则 $\varsigma'\le\bar\varkappa\varphi(b)$；$\bar\varkappa\varphi$ 的迭代从 $b$ 递减到 $\varsigma_*$，而几乎必然有无穷多拍不是第 $a$ 行，所以 $\varsigma_n$ 的上极限不超过 $\varsigma_*$。当拍不是第 $a$ 行时 $\lvert\alpha\rvert$ 乘以 $\tfrac12\bigl((1+c)\mp(1-c)\varsigma_n\bigr)$ 之间的数，两端都为正，与第 2 至 4 条同样得到 $[\delta_-,\delta_+]$。

第 6 条：$\operatorname{Tr}\bigl((qq'^{\!\top}+q'q^{\!\top})P_{b,j}\bigr)=2q^{\!\top}P_{b,j}q'$。第 $a$ 行的矩阵以 $q'$ 为本征向量，而 $q\perp q'$，所以第 $a$ 行的系数为零。$j\ne k$ 时 $P_{b,j}$ 与 $P_{a,k}$ 反交换，$q$、$\hat q_k$ 都是 $P_{a,k}$ 的本征值 $s_k$ 的本征向量，所以 $q^{\!\top}P_{b,j}\hat q_k=s_k\,q^{\!\top}P_{a,k}P_{b,j}\hat q_k=-s_k\,q^{\!\top}P_{b,j}P_{a,k}\hat q_k=-q^{\!\top}P_{b,j}\hat q_k$，为零。第 $k$ 列的三个矩阵两两交换、乘积是 $\epsilon_kI$，所以 $P_{\bar b,k}=\epsilon_kP_{a,k}P_{b,k}$，$q^{\!\top}P_{\bar b,k}\hat q_k=\epsilon_ks_k\,q^{\!\top}P_{b,k}\hat q_k$：方向是 $(1,\sigma_k)=v_+$。它不为零：$P_{b,k}$ 与 $P_{a,k}$ 交换，保持平面 $\operatorname{span}\{q,\hat q_k\}$，又与 $P_{a,j}$（$j\ne k$）反交换，把 $q$ 送到这个平面里与 $q$ 正交的单位向量 $\pm\hat q_k$；于是 $(q\pm\hat q_k)/\sqrt2$ 是第 $k$ 列三个矩阵的公共本征向量，在第 $k$ 列的根标架里。另两个顶点是 $P_{a,k}$ 的本征值 $-s_k$ 的本征向量，同样的计算给出方向 $(1,-\sigma_k)=v_-$。

一句话的机制：根标架横向的一对同在一行，三拍里平均只有一拍一起不受去相干；顶点标架横向的一对分在同一列的两行，三拍里平均有两拍其中一个不受去相干，沿 $v_+$ 取两者的算术平均 $\tfrac12(1+c)$。对顶点族，这已是上面的结论：$n$ 拍的标量因子合计 $(p_n/p_0)\,c^{\,2n_a-n}$，平均每拍 $c^{-1/3}$，二阶矩阵在三分之二的拍里乘以约 $\tfrac12(1+c)$，合起来就是第 4 条的主项。对顶点标架上其余的态，$c>c_{\mathrm G}\approx0.5852$ 时 [J.5.6](appendix-j-s05-s06-klein64-vertex-family.md#sec-klein64-vertex-family)「顶点标架上其余的态」证明了同样形式的两侧界；其余情形仍是解释，不是定理。

**从顶点到根的通道（手工推导）。** 线性化不回答顶点族失稳之后态去哪里，也不解释上面两个指数为什么这么近。方阵里有一类四维的不变族，把一个顶点族与一个根标架连起来；在它里面有一个精确的恒等式，两件事都由它回答。取一行 $a$、一列 $k$ 与符号 $s=\pm1$，记 $k',k''$ 为另两列，$b,\bar b$ 为另两行。通道 $\mathcal C_{a,k,s}$ 是系数满足

$$
\zeta_{a,k'}=s\,\zeta_{a,k''},\qquad \zeta_{b,k'}=\zeta_{b,k''}=\zeta_{\bar b,k'}=\zeta_{\bar b,k''}=0
$$

的态，共 $3\times3\times2=18$ 个。记 $\sigma=\epsilon_ks$，四个坐标是

$$
\xi=s\,\zeta_{a,k},\qquad w=\zeta_{a,k''},\qquad \alpha=\tfrac12\bigl(\zeta_{b,k}+\sigma\zeta_{\bar b,k}\bigr),\qquad \beta=\tfrac12\bigl(\zeta_{b,k}-\sigma\zeta_{\bar b,k}\bigr).
$$

1. 它是什么。$P_{a,k}$ 与通道里出现的五个矩阵都交换，所以通道里的态在 $P_{a,k}$ 的两个二维本征空间上分块（在第 $k$ 列根标架的基里，这是下面「根的锥」第 6 条的一种分块）。本征值为 $s$ 的平面由第 $a$ 行标架里 $P_{a,k}$ 取 $s$ 的两个顶点 $q,\hat q$ 张成（「顶点族的横向」第 6 条里配成一对的两个），也含第 $k$ 列根标架的两个向量 $(q\pm\hat q)/\sqrt2$；另一个平面由同一标架的另两个顶点张成，含那个根标架的另两个向量。前一块是这个平面里任意的实二阶态：权重 $\tfrac12(1+\xi)$，在 $q,\hat q$ 的基下对角元之差正比于 $w$、非对角元正比于 $\alpha$，本征值 $\tfrac14(1+\xi)(1\pm\varrho)$，$\varrho=2\sqrt{w^2+\alpha^2}/(1+\xi)$ 是这一块的极化。后一块在根基上对角，本征值 $\tfrac14(1-\xi\pm2\beta)$。所以通道含整个第 $k$ 列（$w=0$：在那个根标架上对角的态）、第 $a$ 行里满足第一个等式的态（$\alpha=\beta=0$：在顶点标架上对角的一部分），其中有 $q$ 与 $\hat q$ 的顶点族（$\xi=p$，$w=\pm p$），也含平面族。纯态只有前一个平面里的一圈大圆（$q$、根、$\hat q$、根，相邻两点相隔 $45^\circ$）与后一个平面里的两条根线。对照「顶点族的横向」：$s$ 是 $q$ 与 $\hat q$ 的 $s_k$，$\sigma$ 是那里的 $\sigma_k$，$(\alpha,\beta)$ 是那里第 $k$ 列一对横向在 $v_+,v_-$ 下的分量。九个矩阵的十八个本征平面各含两条顶点线与两条根线，每条线在三个这样的平面上：十八个大圆把二十四条线连起来。
2. 一拍。对每一种当拍的行，一拍把通道映回自身。记 $y=d_a\xi$，$\tilde w=d_aw$；当拍是第 $a$ 行时 $(\tilde\alpha,\tilde\beta)=c\,(\alpha,\beta)$，是 $b$ 或 $\bar b$ 时 $(\tilde\alpha,\tilde\beta)=K(\alpha,\beta)$，$K$ 同「顶点族的横向」；$\mathcal N=1+y^2+2\tilde w^2+2(\tilde\alpha^2+\tilde\beta^2)$。则

   $$
   \xi'=\frac{2\bigl(y+\tilde w^2+\tilde\alpha^2-\tilde\beta^2\bigr)}{\mathcal N},\qquad w'=\frac{2(1+y)\,\tilde w}{\mathcal N},\qquad \alpha'=\frac{2(1+y)\,\tilde\alpha}{\mathcal N},\qquad \beta'=\frac{2(1-y)\,\tilde\beta}{\mathcal N}.
   $$

3. 恒等式。$w$ 与 $\alpha$ 带同一个因子 $2(1+y)/\mathcal N$，所以对通道里每一个 $w\ne0$、$\alpha\ne0$ 的态、每一拍，不要求任何量小，

   $$
   \frac{\alpha'}{w'}=f\,\frac{\alpha}{w},\qquad f=c\ \ (\text{当拍是 }a),\qquad f=\frac{(1+c)\pm(1-c)\,\beta/\alpha}{2c}\ \ (\text{当拍是 }b\text{ 或 }\bar b).
   $$

   $\beta/\alpha$ 的一拍就是「顶点族的横向」证明里 $\beta/\alpha$ 的递推，只是 $y$ 取当前的态的值：$\beta'/\alpha'$ 是 $\varkappa(y)\,\beta/\alpha$ 或 $\varkappa(y)\bigl(\pm(1-c)+(1+c)\beta/\alpha\bigr)/\bigl((1+c)\pm(1-c)\beta/\alpha\bigr)$，$\lvert\beta/\alpha\rvert<1$ 时绝对值不超过 $\varkappa(y)\lvert\beta/\alpha\rvert$ 或 $\varkappa(y)\varphi(\lvert\beta/\alpha\rvert)$。几何上，前一块的极化向量与顶点轴夹角的正切是 $\lvert\alpha/w\rvert$，它每拍只乘以 $f$；$\beta=0$ 时 $f$ 只取 $c$ 与 $(1+c)/2c$ 两个值，与态无关，$\beta/\alpha$ 只带来小的修正。这个乘积的起伏、回摆的概率与通过所需的拍数见 [J.5.1](appendix-j-s05-s01-klein64-channel-random-walk.md#sec-klein64-channel-walk)。
4. 顶点一端。底轨道在顶点族里（$w=\pm p$，$\alpha=\beta=0$，$\xi=p$，$y$ 就是那里的 $y$），在 $(\alpha,\beta)$ 上把这一拍线性化，就是「顶点族的横向」的矩阵 $M$；那里第 2 至 5 条是这个恒等式在顶点一端的读法，证明不再重复。
5. 根一端。设底轨道在第 $k$ 列的根标架上、在正区里（$w=0$），以最大本征值的向量作标号 $0$，$s_l$ 为 $P_{l,k}$ 在它上面的本征值，取 $s=s_a$。则 $\xi=m_a$，$\alpha=\tfrac12s_b(m_b+m_{\bar b})$，$\beta=\tfrac12s_b(m_b-m_{\bar b})$；$w$ 的方向正是「根标架的横向」里第 $a$ 行较大的乘子的方向 $(1,s_a)$，它在 $w=0$ 处的乘子 $2d_a(1+y)/\mathcal N$ 就是那里的 $2d_a(1+\mu_a)/(1+\lvert\mu\rvert^2)$。所以对每一条门序列

   $$
   M_a^{+}(n)=\frac{\alpha_n}{\alpha_0}\prod_{j<n}\frac1{f_j},
   $$

   并且 $\lvert\beta/\alpha\rvert<1$ 恒成立。对 $0<\xi_0\le1$，记 $\varsigma_*(\xi_0)$、$\nu_\pm(\xi_0)$、$\delta_\pm(\xi_0)$ 为把「顶点族的横向」里的 $\bar\varkappa$ 换成 $\varkappa(c\xi_0)$ 得到的量（那里是 $\xi_0=x_+$）；$\varkappa(c\xi_0)<c$ 时较小根存在且小于一，$\delta_-(\xi_0)>0$ 当且仅当 $c\xi_0>(1+c)/(1+\sqrt c)^2$。记

   $$
   \xi_{\mathrm r}=\frac{1-2r_*}{1+2r_*} .
   $$

   $\varkappa(c\xi_{\mathrm r})<c$ 时（$c$ 大于约 $0.579$），几乎必然地，对正区里的一切轨道与每一行 $a$，$\tfrac1n\ln M_a^{+}(n)$ 的上下极限都在 $[-\delta_+(\xi_{\mathrm r}),-\delta_-(\xi_{\mathrm r})]$ 里。$0.55\le c<1$ 时这个极限存在，是 $-\gamma_c$，于是 $\delta_-(\xi_{\mathrm r})\le\gamma_c\le\delta_+(\xi_{\mathrm r})$。下界为正当且仅当 $c>c_{\mathrm r}$，$c_{\mathrm r}\approx0.6692$ 是 $c\xi_{\mathrm r}=(1+c)/(1+\sqrt c)^2$ 的数值根（左边随 $c$ 递增，右边递减）。这是「根标架旁的同步」第 4 条里含 $\delta_c$ 的下界的显式版本，而且是双侧的：$c=0.7,\ 0.8,\ 0.9,\ 0.95$ 时区间约为 $[0.0026,\,0.0184]$、$[0.0028,\,0.0055]$、$[0.00081,\,0.00104]$、$[0.00021,\,0.00023]$。两端的首项都是 $\tfrac1{12}\eta^2$，与那里的展开相同：$\varsigma_*(\xi_{\mathrm r})=\tfrac14\eta^2+O(\eta^3)$，下界是 $\tfrac1{12}\eta^2+O(\eta^4)$，上界是 $\tfrac1{12}\eta^2+\tfrac16\eta^3+O(\eta^4)$，那里的 $\tfrac5{48}\eta^3$ 在两者之间。
6. 两个指数为什么近。顶点族的增长率与 $\gamma_c$ 都是 $\ln f_j$ 的时间平均（顶点一端 $\lvert w\rvert=p$ 最终在 $[x_+,1]$ 里，根一端 $\lvert\alpha\rvert$ 有界且最终离零有距离）：同一个 $f$，只是 $\beta/\alpha$ 沿两条不同的底轨道取值。$f$ 只通过 $(1-c)\beta/\alpha$ 依赖于态，而 $\beta/\alpha$ 在两端有相同的展开：不是第 $a$ 行的一拍之后是 $\pm\tfrac14\eta^2+O(\eta^3)$（那一拍是 $b$ 取正号，是 $\bar b$ 取负号），第 $a$ 行的一拍之后是 $O(\eta^4)$。顶点一端见「顶点族的横向」第 2 至 4 条的证明。根一端由「根标架旁的同步」第 7 条：上一拍是第 $b$ 行、已连续当拍 $\mathfrak n$ 拍时，到 $O(\eta^4)$ 有 $m_b=1$、$m_{\bar b}=x^{(\mathfrak n)}$，$\beta/\alpha=(m_b-m_{\bar b})/(m_b+m_{\bar b})=g^{\mathfrak n}(0)$，它在 $g(0)=\bigl(\tfrac{1-c}{1+c}\bigr)^2$ 与 $r_*$ 之间，两者都是 $\tfrac14\eta^2+O(\eta^3)$；是第 $\bar b$ 行时变号，是第 $a$ 行时 $m_b=m_{\bar b}$。当拍是 $b$ 时，上一拍也是 $b$ 的条件概率是 $\tfrac12$，是 $\bar b$ 的是 $\tfrac14$，所以两端都是 $\tfrac23\ln\tfrac{1+c}{2\sqrt c}+\tfrac1{48}\eta^3+O(\eta^4)=\tfrac1{12}\eta^2+\tfrac5{48}\eta^3+O(\eta^4)$：到 $\eta^3$ 相同。在根一端，这是「根标架旁的同步」第 4 条的级数之外的另一条推导，两者的 $\eta^3$ 项相同。两端在 $\eta^4$ 分开：由那里与「顶点族的横向」第 4 条的展开，$\gamma_c$ 减去顶点族的增长率是 $\bigl(\tfrac{11}{96}-\tfrac{85}{768}\bigr)\eta^4+O(\eta^5)=\tfrac1{256}\eta^4+O(\eta^5)$，$\eta$ 足够小时两者不相等。下一节测到的差与此相符。
7. 纯度引理（对一切单叶的态，不限于通道）。设 $\lambda$ 是态的最大本征值，$\varpi=\tfrac14(1+3c)$，$\mathcal F(t)=t^2/\bigl(t^2+(1-t)^2\bigr)$。对每一个门，一拍之后

   $$
   \lambda'\ \ge\ \mathcal F(\varpi\lambda).
   $$

   $\lambda=\mathcal F(\varpi\lambda)$ 的非零解满足 $2\varpi^2\lambda^2-(2\varpi+\varpi^2)\lambda+1=0$，即 $\hat\lambda_\pm=\bigl((2+\varpi)\pm\sqrt{(2+\varpi)^2-8}\bigr)/(4\varpi)$，有实根当且仅当 $\varpi\ge2\sqrt2-2$，即 $c\ge c_1=\tfrac13(8\sqrt2-9)\approx0.7712$。于是 $c\ge c_1$ 时，对每一条门序列：$\lambda\ge\hat\lambda_+$ 的态永远如此；$\lambda>\hat\lambda_-$ 的态的最大本征值的下极限不小于 $\hat\lambda_+$。例：$c=0.8$ 时 $\hat\lambda_+=\tfrac{16}{17}$、$\hat\lambda_-=\tfrac{25}{34}$；$c=0.9$ 时约为 $0.9920$、$0.5891$。结论 4 对一切单叶的态说的是几乎必然的事；这一条对每一条门序列成立，代价是只管 $c\ge c_1$ 与足够纯的初态：这样的态的最大本征值永远不低于 $\hat\lambda_+$，特别地永远离平谱有一段距离。$c_1$ 只是这个简单的界给出的门槛。在通道里，最大本征值在前一块时 $\xi\ge2\lambda-1$（因为 $\varrho\le1$）；$c=0.8$ 时 $2\hat\lambda_+-1=\tfrac{15}{17}\approx0.882$ 本身满足下一条对 $\xi_0$ 的两个条件，但比那里最大的 $\xi_0\approx0.962$ 小，所以下一条的界更好。
8. 通过。设 $\tfrac12<c<1$，记

   $$
   \mathcal Q(\xi)=(3c^2+2c-1)\,\xi^3+(c^2-1)\,\xi^2+4(1-2c)\,\xi+2(1-c),
   $$

   设 $\xi_0\in(0,1]$ 满足 $\mathcal Q(\xi_0)\le0$ 与 $c\xi_0>(1+c)/(1+\sqrt c)^2$，记 $\varsigma_*=\varsigma_*(\xi_0)$、$\nu_\pm=\nu_\pm(\xi_0)$、$\delta_\pm=\delta_\pm(\xi_0)$。则通道里的区域 $\mathcal R=\{\xi\ge\xi_0,\ \varrho\ge x_*,\ \lvert\beta\rvert\le\varsigma_*\lvert\alpha\rvert\}$（$x_*=\sqrt{2c-1}/c$ 同结论 2）对每一种当拍的行不变，$\alpha$ 与 $w$ 的符号不变（在通道与锥的交上，前者也是下面「根的锥」第 1 条的特例）。从 $\mathcal R$ 里 $w_0\ne0$、$\alpha_0\ne0$ 的态出发，对每一条门序列、每一个 $n$，$c^{\,n_a}(\nu_-/c)^{n-n_a}\le\lvert\alpha_n/w_n\rvert/\lvert\alpha_0/w_0\rvert\le c^{\,n_a}(\nu_+/c)^{n-n_a}$；几乎必然 $\tfrac1n\ln\lvert\alpha_n/w_n\rvert$ 的上下极限在 $[\delta_-,\delta_+]$ 里，$\delta_->0$。又 $\lvert\alpha\rvert\le1$，所以 $w_n\to0$ 按指数，前一块的最大本征值的向量趋于 $\alpha$ 的符号所指的那条根线：在随动坐标里态趋于第 $k$ 列的根标架，在原来的坐标里它到“在某个根标架上对角的态”的距离趋于零。这些近旁的根标架上的态在正区里（$m_a=\xi\ge\xi_0$，$m_b,m_{\bar b}=\lvert\alpha\rvert\pm s_b\beta>0$）；此后是否进入「根标架旁的同步」第 6 条的邻域，那里的邻域依赖于门序列，这里不推出。这不是对每一条门序列的：第 $a$ 行一直当拍时比值每拍乘以 $c$，态回到顶点标架，与 J.3 里纯的闭合帧稳定一致。这种趋于是慢的，而且有回摆：$\ln\lvert\alpha_n/w_n\rvert$ 是各拍 $\ln f_j$ 的和，平均每拍只增加 $[\delta_-,\delta_+]$ 里的一个量，而单拍的取值是 $\ln c$ 或约 $\ln\tfrac{1+c}{2c}$，所以累计的漂移盖过起伏之前，贴近根标架的轨道还会回到顶点旁（数值见下一节）。

   满足两个条件的 $\xi_0$ 存在，当且仅当 $c>c_2$，$c_2\approx0.6780$（数值根：在 $c=c_2$ 处 $\mathcal Q$ 最大的根恰使第二个条件取等号）；这时最好的 $\xi_0$ 是 $\mathcal Q$ 在 $(0,1]$ 里最大的根，$c$ 降到 $c_2$ 时它趋于约 $0.744$。可以手验的一个选择是 $\xi_0=\tfrac45$：$\mathcal Q(\tfrac45)=\tfrac2{125}(136c^2-461c+253)$，它对 $c\ge\tfrac1{272}(461-\sqrt{74889})\approx0.6888$ 不为正。最大的 $\xi_0$ 与 $[\delta_-,\delta_+]$：$c=0.7$ 时 $0.8370$、$[0.0031,\,0.0180]$；$c=0.8$ 时 $0.9616$、$[0.0029,\,0.0054]$；$c=0.9$ 时 $0.9934$、$[0.00082,\,0.00103]$。正文的初态朝同一标架里的另一个顶点倾斜：纯态 $q\cos\theta+\hat q\sin\theta$（$0<\theta<\tfrac\pi2$）有 $\xi=1$、$\varrho=1$、$\beta=0$，$\lvert w\rvert=\lvert\cos2\theta\rvert$，$\lvert\alpha\rvert=\sin2\theta$（两者的符号取决于 $k',k''$ 的次序与 $\hat q$ 的符号），在 $\mathcal R$ 里；$\theta=\tfrac\pi4$ 时 $w=0$，态已在根线上。所以 $c>c_2$、$\theta\ne\tfrac\pi4$ 时，轨道几乎必然按指数离开顶点族，在随动坐标里趋于含 $(q\pm\hat q)/\sqrt2$ 的根标架，最大本征值的向量在随动坐标里趋于 $(q+\hat q)/\sqrt2$（$\theta$ 可以任意小）；在原来的坐标里这个向量随累计的门在根线之间搬动。

证明。不变与一拍：代入「随动坐标里的一拍」的式子。第 $b$、$\bar b$ 行在 $k',k''$ 两列的系数，分子的三项各含一个为零的因子。第 $a$ 行：$\zeta'_{a,k'}$ 与 $\zeta'_{a,k''}$ 的分子是 $2d_aw(s+\mu_{a,k})$ 与 $2d_aw(1+s\mu_{a,k})$，比为 $s$。其余：$\mu_{a,k}=sy$，$\mu_{a,k'}\mu_{a,k''}=s\tilde w^2$，$\mu_{b,k}=\tilde\alpha+\tilde\beta$，$\sigma\mu_{\bar b,k}=\tilde\alpha-\tilde\beta$，所以 $\epsilon_k\mu_{b,k}\mu_{\bar b,k}=s(\tilde\alpha^2-\tilde\beta^2)$，$\lvert\mu\rvert^2=y^2+2\tilde w^2+2(\tilde\alpha^2+\tilde\beta^2)$，乘以 $s$ 即得 $\xi'$；又 $\epsilon_k\mu_{a,k}=\sigma y$，$\zeta'_{b,k}$ 与 $\sigma\zeta'_{\bar b,k}$ 的分子是 $2(\mu_{b,k}+y\,\sigma\mu_{\bar b,k})$ 与 $2(\sigma\mu_{\bar b,k}+y\,\mu_{b,k})$，相加、相减得 $\alpha'$、$\beta'$。$(\tilde\alpha,\tilde\beta)$ 由 $\operatorname{diag}(d_b,d_{\bar b})$ 在 $v_\pm$ 下的矩阵给出，同「顶点族的横向」的证明。分块：$P_{a,k}$ 与同一行、同一列的矩阵交换。$q$ 与 $\hat q$ 在 $P_{a,k'}$、$P_{a,k''}$ 上的本征值都相反，另两个顶点在 $P_{a,k}$ 上取 $-s$，所以 $sP_{a,k'}+P_{a,k''}$ 在 $q,\hat q$ 上是 $\pm2$，在另一个平面上是零；$P_{\bar b,k}=\epsilon_kP_{a,k}P_{b,k}$ 在两个平面上分别是 $\pm\sigma P_{b,k}$，而 $P_{b,k}$ 把 $q$ 送到 $\pm\hat q$（「顶点族的横向」第 6 条的证明），在两个平面上的本征向量是根。秩一的态有一块为零：$\xi=1$、$\varrho=1$，或 $\xi=-1$、$\lvert\beta\rvert=1$。每条顶点线在它那一行三个矩阵的各一个本征平面上，每条根线在它那一列三个矩阵的各一个本征平面上。

根一端：第 $k$ 列三个矩阵之积是 $\epsilon_kI$，所以 $s_as_bs_{\bar b}=\epsilon_k$，$\sigma s_{\bar b}=s_b$，代入 $\zeta_{l,k}=s_lm_l$ 即得 $\xi,\alpha,\beta$。$w$ 方向在 $(\zeta_{a,k'},\zeta_{a,k''})$ 上是 $(s,1)$，即第 $a$ 行的本征方向 $(1,s_a)$；$w=0$ 时 $\mathcal N=1+\lvert\mu\rvert^2$、$y=\mu_a$。$w$ 的乘子除以 $\alpha'/\alpha$ 是 $d_a\alpha/\tilde\alpha=1/f$，逐拍相乘得 $M_a^{+}$ 的式子。由「根标架旁的同步」第 2 条 (a)，对 $r_*<\rho<\tfrac12$，轨道从某拍起在 $[0,\rho]^3$ 里，那里每个模不小于 $(1-2\rho)/(1+2\rho)$，所以 $y\ge c(1-2\rho)/(1+2\rho)$、$\lvert\alpha\rvert\ge(1-2\rho)/(1+2\rho)$，且 $\lvert\alpha\rvert\le1$。记 $\bar\varkappa_\rho=\varkappa\bigl(c(1-2\rho)/(1+2\rho)\bigr)$。「顶点族的横向」第 1 条证明里的二次式在 $\varsigma=1$ 处的值是 $2(\bar\varkappa_\rho-c)$，$\rho$ 接近 $r_*$ 时为负，所以 $1$ 在两根之间，$[0,1)$ 整个在第 5 条的锥里；几乎必然有无穷多拍不是第 $a$ 行，所以 $\lvert\beta_n/\alpha_n\rvert$ 的上极限不超过 $\varsigma_*$（用 $\bar\varkappa_\rho$ 算）。于是当拍是第 $a$ 行时 $\ln f_j=\ln c$，否则 $\ln f_j$ 最终在 $\ln(\nu_-/c)$ 与 $\ln(\nu_+/c)$ 之间（$\nu_\pm$ 用略大于这个上极限的数算），由行的链的强大数律，$n_a/n\to\tfrac13$，$\tfrac1n\sum_{j<n}\ln f_j$ 的上下极限在 $[\delta_-,\delta_+]$ 里；$\tfrac1n\ln(\alpha_n/\alpha_0)\to0$。用到的几乎必然事件与初态无关；令 $\rho\downarrow r_*$，各量对 $\rho$ 连续。$\xi_{\mathrm r}$ 随 $c$ 递增，因为 $r_*$ 递减；$(1+c)/(1+\sqrt c)^2$ 递减见「顶点族的横向」第 1 条的证明。首项：$r_*=O(\eta^2)$，$c\xi_{\mathrm r}=1-\eta+O(\eta^2)$，与那里第 4 条的证明相同。$\delta_-(\xi_0)>0$ 的条件：那里第 1 条的证明只用到 $\bar\varkappa$ 的值，$\bar\varkappa<\sqrt c/(1+\sqrt c+c)$ 等价于 $c\xi_0>(1+c)/(1+\sqrt c)^2$；而 $c>\tfrac12$ 时 $\sqrt c/(1+\sqrt c+c)<c$，所以这时也有 $\varkappa(c\xi_0)<c$。

纯度引理：设 $\tau_{\mathrm d}$ 是态被门搬运、再经去相干之后的矩阵，$t$ 是它的最大本征值。结论 8 第 2 条的证明的第二步（$\lambda_{\max}(\sigma_A)\ge\tfrac14(1+3c)\lambda_{\max}(A)$；那里的论证对任意半正定的 $A$ 成立，$\sigma_A$ 就是这里的 $\tau_{\mathrm d}$）给出 $t\ge\varpi\lambda$。$\operatorname{Tr}\tau_{\mathrm d}=1$，其余本征值非负、和为 $1-t$，所以 $\operatorname{Tr}\tau_{\mathrm d}^2\le t^2+(1-t)^2$；$\Theta$ 之后的最大本征值是 $t^2/\operatorname{Tr}\tau_{\mathrm d}^2\ge\mathcal F(t)\ge\mathcal F(\varpi\lambda)$（$\mathcal F(t)=1/\bigl(1+(1-t)^2/t^2\bigr)$ 在 $[0,1]$ 上递增）。$\mathcal F(\varpi\lambda)-\lambda$ 与 $-\bigl(2\varpi^2\lambda^2-(2\varpi+\varpi^2)\lambda+1\bigr)$ 同号（$\lambda>0$），在两根之间为正、在 $\hat\lambda_+$ 之上为负。$\lambda\ge\hat\lambda_+$ 时 $\lambda'\ge\mathcal F(\varpi\hat\lambda_+)=\hat\lambda_+$；$\hat\lambda_-<\lambda<\hat\lambda_+$ 时，$\mathcal F(\varpi\,\cdot)$ 从 $\lambda_0$ 起的迭代递增到 $\hat\lambda_+$，由单调性归纳，它是 $\lambda_n$ 的下界。$\xi\ge2\lambda-1$：$\lambda=\tfrac14(1+\xi)(1+\varrho)\le\tfrac12(1+\xi)$。

通过。先看极化。由第 2 条的式子，记 $\mathcal E=4(\tilde w^2+\tilde\alpha^2)$，

$$
1+\xi'=\frac{(1+y)^2+\mathcal E}{\mathcal N},\qquad \varrho'=\chi\Bigl(\frac{\sqrt{\mathcal E}}{1+y}\Bigr),\qquad \xi'=\frac{4y+\mathcal E-4\tilde\beta^2}{2+2y^2+\mathcal E+4\tilde\beta^2},
$$

$\chi(z)=2z/(1+z^2)$ 是 J.3 两个槽的映射，$\sqrt{\mathcal E}/(1+y)$ 是去相干之后前一块的极化。去相干之后的态仍在通道里、仍半正定，所以 $\sqrt{\mathcal E}\le1+y$、$4\tilde\beta^2\le(1-y)^2$。设 $\xi\ge0$、$\lvert\beta\rvert\le\lvert\alpha\rvert$。当拍是 $a$ 时 $\tilde w=w$、$\tilde\alpha=c\alpha$；否则 $\tilde w=cw$，$\lvert\tilde\alpha\rvert\ge\tfrac12\lvert\alpha\rvert\bigl((1+c)-(1-c)\bigr)=c\lvert\alpha\rvert$。两种情形都有 $\mathcal E\ge4c^2(w^2+\alpha^2)=c^2\varrho^2(1+\xi)^2$，又 $1+y\le1+\xi$，所以 $\sqrt{\mathcal E}/(1+y)\ge c\varrho$，$\chi$ 在 $[0,1]$ 上递增，$\varrho'\ge\chi(c\varrho)$。$c^2x_*^2=2c-1$ 给出 $\chi(cx_*)=x_*$，所以 $\varrho\ge x_*$ 保持，并且 $\mathcal E\ge(2c-1)(1+\xi)^2$。其次比 $\beta/\alpha$：由第 3 条，$\lvert\beta'\rvert\le\varkappa(y)\varphi(\varsigma_*)\lvert\alpha'\rvert$ 或 $\le\varkappa(y)\varsigma_*\lvert\alpha'\rvert$，$y\ge c\xi_0$，$\varkappa(c\xi_0)\varphi(\varsigma_*)=\varsigma_*$；$\varsigma_*<1$，所以 $\tilde\alpha$ 与 $\alpha$ 同号，$\tilde w$ 与 $w$ 同号。最后 $\xi'$：它对 $4\tilde\beta^2$ 递减（导数的分子是 $-2(1+y)^2-2\mathcal E$），代入 $4\tilde\beta^2=(1-y)^2$ 之后对 $\mathcal E$ 递增（导数的分子是 $4(1-y)^2$），所以

$$
\xi'\ \ge\ \Xi(y,\xi)=\frac{\mathcal E_0-1+6y-y^2}{\mathcal E_0+3-2y+3y^2},\qquad \mathcal E_0=(2c-1)(1+\xi)^2 .
$$

$\partial_y\Xi$ 的分子是 $8(1-y)(\mathcal E_0+2+2y)\ge0$，$\partial_{\mathcal E_0}\Xi$ 的分子是 $4(1-y)^2\ge0$，所以 $y=d_a\xi\ge c\xi$ 时 $\xi'\ge\Xi(c\xi,\xi)$，而 $\Xi(c\xi,\xi)$ 对 $\xi$ 递增。直接展开，$\Xi(c\xi,\xi)-\xi$ 等于 $-\mathcal Q(\xi)$ 除以正的分母。于是 $\xi\ge\xi_0$ 时 $\xi'\ge\Xi(c\xi_0,\xi_0)\ge\xi_0$。区域不变；比值的界同「顶点族的横向」第 2、3 条，只是 $\bar\varkappa$ 换成 $\varkappa(c\xi_0)$；$\lvert\alpha\rvert\le\tfrac12\varrho(1+\xi)\le1$；$\varrho\ge x_*$ 使 $\lvert\alpha_n\rvert$ 最终不小于 $\tfrac12x_*$，最大本征值在前一块（$\xi>0$，$\lvert\beta\rvert<\lvert\alpha\rvert$）。$c$ 的范围：$\partial_c\mathcal Q=(6c+2)\xi^3+2c\xi^2-8\xi-2<8\xi^3+2\xi^2-8\xi-2=2(\xi^2-1)(4\xi+1)\le0$（$0\le\xi\le1$，$c<1$），$\mathcal Q(1)=4(1-c)^2\ge0$，所以 $\mathcal Q$ 在 $(0,1]$ 里最大的根随 $c$ 增大，两个条件对更大的 $c$ 仍成立。$\xi_0=\tfrac45$ 时 $c\xi_0=0.551>0.505$ 已在 $c\approx0.6888$ 处成立。倾斜的纯态：$P_{a,k''}$ 在 $q$、$\hat q$ 上取相反的值，$q^{\!\top}P_{b,k}\hat q=\pm1$，直接代入。

**根的锥（手工推导）。** 上面的结论各管一类态：根标架上对角的态、顶点族、通道。对一切单叶的态，另有一组更粗、却对每一条门序列都成立的约束：每条根线有一个由线性不等式定义的锥，态进去之后不再出来。先换一组基看一拍。取第 $k$ 列根标架的四个根向量作基，第 $a$ 行在这一列的矩阵 $P_{a,k}$ 在这组基里对角，两个 $+1$、两个 $-1$，把四个根向量配成两对；三行给出四个向量的三种配对，第 $a$ 行顶点标架的四个向量是每一对的和与差除以 $\sqrt2$（「从顶点到根的通道」第 1 条）。当拍是第 $a$ 行时，随动坐标里的去相干在这组基里是：同一对里的非对角元不动，同一对里两个对角元之和不动、差乘以 $c$，跨对的四个非对角元乘以 $c$；一拍是再平方、归一。

取第 $k$ 列的一条根线 $r$（单位向量），记 $\iota_b=\pm1$ 为 $P_{b,k}$ 在 $r$ 上的本征值，$\{k,k',k''\}$ 为三列；第 $k$ 列三个矩阵之积是 $\epsilon_kI$，所以 $\iota_1\iota_2\iota_3=\epsilon_k$，每列的四组符号恰是那个根标架的四条根线。$rr^{\!\top}=\tfrac14\bigl(I+\sum_b\iota_bP_{b,k}\bigr)$，所以 $r^{\!\top}\tau r=\tfrac14\bigl(1+\sum_b\upsilon_b\bigr)$，$\upsilon_b=\iota_b\zeta_{b,k}$。这一块里 $r$ 是根向量、$\psi$ 是纯态的向量，不是「根标架旁的同步」里的比 $r_l$ 与对数乘子 $\psi_b$；希腊字母 $\upsilon$ 也不是「顶点族的横向」的 $v_\pm$。在随动坐标里记

$$
\mathcal A_r^{(k')}=\bigl\{\tau:\ \upsilon_b\ge\lvert\zeta_{b,k'}\rvert\ \text{对每一行 }b\bigr\},\qquad \mathcal A_r=\mathcal A_r^{(k')}\cap\mathcal A_r^{(k'')},
$$

共二十四个 $\mathcal A_r^{(k')}$ 与十二个锥 $\mathcal A_r$。不同根标架的两条根线总是相隔 $60^\circ$，所以 $r$ 在第 $k''$ 列的四个根向量上的坐标都是 $\pm\tfrac12$；取这四个根向量的符号使 $r=\tfrac12(z_1+z_2+z_3+z_4)$，记作 $z_1,\dots,z_4$。

1. 不变。$\tau\in\mathcal A_r^{(k')}$ 当且仅当 $\tau$ 在 $z_1,\dots,z_4$ 这组基里的非对角元全不为负。所以对 $0\le c\le1$ 与每一种当拍的行，一拍把每个 $\mathcal A_r^{(k')}$ 映进自身：去相干把每个非对角元乘以 $1$ 或 $c$，非对角元不为负的半正定矩阵的平方仍是如此。也就把每个锥映进自身。于是对每一条门序列，包含态的这些集合只增不减：在某几个锥里的态永远在这几个锥里。$c>0$ 时更强：这个集合从第一次不空起不再变化，并且除一个零测的初态集外，态每一拍至多在一个锥里（[J.5.5](appendix-j-s05-s05-klein64-root-basin.md#sec-klein64-root-basin)「所在的锥不再变化」）。在原来的坐标里，锥随累计的门搬到相应的根线上。每个根标架的四个根向量有八种取号（整体符号不计），给出八个这样的集合，即另两列的八条根线各一个，三个根标架共二十四个。
2. 读法。在每个顶点标架里，$r$ 是两个顶点之和除以 $\sqrt2$，这两个顶点与 $r$ 相隔 $45^\circ$，另两个与 $r$ 正交。$\tau\in\mathcal A_r$ 当且仅当在三个顶点标架里，与 $r$ 相邻的两个顶点上的布居都不低于另两个。锥里的态在 $r$ 上的布居 $r^{\!\top}\tau r$ 是十二条根线里最大的。
3. 纯态与卦限。$\psi\psi^{\!\top}\in\mathcal A_r^{(k')}$ 当且仅当 $\psi$ 在 $z_1,\dots,z_4$ 上的四个坐标同号（允许为零），即 $\psi$ 在第 $k''$ 个根标架里 $r$ 所在的卦限里。每个根标架把纯态分成八个卦限（对径点等同），卦限的中心是另两列的八条根线；$\psi\psi^{\!\top}\in\mathcal A_r$ 当且仅当 $\psi$ 在另两个根标架里 $r$ 所在的两个卦限之交 $\mathcal H_r$ 里，也就是 $r$ 是离 $\psi$ 最近的根线之一。所以每个纯态至少在一个锥里，一般的纯态恰在一个。$\mathcal H_r$ 称为 $r$ 的胞，在球面上是以 $r$ 为心的八面体，六个角是与 $r$ 相邻的六条顶点线（三个顶点标架各两条）。
4. 最大本征向量。$\mathcal A_r$ 里的每个态把 $\mathcal H_r$ 映进自身，并有一个最大本征值的本征向量在 $\mathcal H_r$ 里，最大本征值不必单重。所以从 $\mathcal H_r$ 里的纯态出发，对每一个 $c$、每一条门序列，在随动坐标里 $r$ 始终是离态的某个最大本征向量最近的根线之一；在原来的坐标里换成累计的门把 $r$ 送到的根线。反过来不成立：$(z_1-z_2)/\sqrt2$ 是与 $r$ 正交的一条顶点线，$\tfrac35rr^{\!\top}+\tfrac15(z_1-z_2)(z_1-z_2)^{\!\top}$ 的最大本征向量恰是 $r$，却不在 $\mathcal A_r$ 里。锥里的态若趋于“在某个根标架上对角的态”的集合而不趋于平谱，那个根标架只能是第 $k$ 列的，并且极限点在 $r$ 上的本征值最大。
5. 两条根线的比较。取第 $k'$ 列的一条根线 $\check r$，$\check\iota_b$ 为 $P_{b,k'}$ 在它上面的本征值，$\check\upsilon_b=\check\iota_b\zeta_{b,k'}$，$\upsilon_b^\pm=\upsilon_b\pm\check\upsilon_b$。不同根标架的根线共 $48$ 对。对一切单叶的态与每一种当拍的行（$\{b,b',b''\}$ 是三行，同「随动坐标里的一拍」），

   $$
   \begin{aligned}
   (\upsilon_b^-)'&=\frac{2}{1+\lvert\mu\rvert^2}\Bigl[(1-\iota_b\check\iota_b\,\mu_{b,k''})\,d_b\upsilon_b^-+\tfrac12d_{b'}d_{b''}\bigl(\upsilon_{b'}^+\upsilon_{b''}^-+\upsilon_{b''}^+\upsilon_{b'}^-\bigr)\Bigr],\\
   (\upsilon_b^+)'&=\frac{2}{1+\lvert\mu\rvert^2}\Bigl[(1+\iota_b\check\iota_b\,\mu_{b,k''})\,d_b\upsilon_b^++\tfrac12d_{b'}d_{b''}\bigl(\upsilon_{b'}^+\upsilon_{b''}^++\upsilon_{b'}^-\upsilon_{b''}^-\bigr)\Bigr].
   \end{aligned}
   $$

   $\upsilon^-$ 的一拍对 $\upsilon^-$ 是线性的，系数由态的其余部分给出；$\upsilon^+\ge0$（逐分量）时九个系数全不为负，$\{\upsilon^+\ge0,\ \upsilon^-\ge0\}$ 就是 $\mathcal A_r^{(k')}$。$\{\upsilon^-=0\}$ 对每一种当拍的行不变；取 $\check r$ 的符号使 $r^{\!\top}\check r=\tfrac12$，则 $r-\check r$ 是第 $k''$ 列的一条根线，$\{\upsilon^-=0\}$ 恰是以它为本征向量的态，一个六维的族。关于它的反射把 $r$ 与 $\check r$ 对调，把 $P_{b,k}$ 换成 $\iota_b\check\iota_bP_{b,k'}$，保持 $P_{b,k''}$。这样的族共十二个，每个对应四对 $(r,\check r)$。
6. 分块。去相干不产生新的非零非对角元，平方保持分块，所以对一个根标架的四个向量的每一种分划，按它分块对角的态是不变族。四个单点就是在那个根标架上对角的态；一个二元块加两个单点就是十八个通道（二元块是第 $a$ 行的一对，即 $q$、$\hat q$ 所在的平面）；一个三元块加一个单点就是第 5 条的十二个族，单点是 $r-\check r$。
7. 与前面的关系。
   - 根标架上对角的态：只有第 $k$ 列不为零的态在 $\mathcal A_r$ 里，当且仅当以 $r$ 作标号 $0$ 时三个模都不为负。所以结论 6 的正区（标号 $0$ 是 $r$）的闭包就是这个锥与这个根标架的交，第 1 条在其上给出正区不变的闭的版本。「根标架的横向」与「根标架旁的同步」的结论只对根标架上对角的态成立，不能读成对整个锥成立。
   - 顶点族与倾斜：顶点族里 $p>0$ 的态恰在与顶点 $q$ 相邻的六条根线的锥里。把 $q$ 倾斜成纯态 $q+\varepsilon\sum_ja_j\hat q_j$（$\hat q_j$ 同「顶点族的横向」第 6 条），$\varepsilon>0$、$\lvert a_k\rvert$ 严格最大且其余的 $\varepsilon\lvert a_j\rvert<1$ 时，它恰在 $(q+\operatorname{sgn}(a_k)\hat q_k)/\sqrt2$ 这一条根线的锥里。所以“倾斜分量最大的那一列胜出”在如下意义上成立：对每一条门序列，态永远在这个锥里，某个最大本征向量永远在这条根线的胞里；由第 4 条与结论 4 第 2 条，$c\ge2^{-3/2}$ 时几乎必然地，在随动坐标里态若趋于某个根标架，只能是第 $k$ 列的那一个。是否趋于，只对通道里区域 $\mathcal R$ 的态（$c>c_2$）与 $\eta$ 不超过一个没有估计的 $\eta_*$ 时镜面之外的纯态（[J.5.2](appendix-j-s05-s02-klein64-slow-diffusion.md#sec-klein64-model-root-attraction)）证明了。在顶点族旁（$q$ 在第 $a$ 行，$r,\check r$ 都与 $q$ 相邻，$b,\bar b$ 为另两行），第 5 条的 $(\upsilon_b^-,\upsilon_{\bar b}^-)$ 一拍乘以的矩阵，恰是「顶点族的横向」里一列的那一对的矩阵（两个分量各乘以 $\iota_b$、$\iota_{\bar b}$，$\sigma_k$ 就成为 $1$），$\upsilon_a^-$ 乘以标架内方向的乘子 $2d_a(1-y)/(1+3y^2)$：打平的偏离在顶点旁按与倾斜本身相同的矩阵演化，这就是“线性化不选列”的确切含义。由那里第 3、5 条，$0.6\le c<1$、$p_0\ge x_+$ 时，这个二维偏离只要在某一拍 $v_-$ 的分量与 $v_+$ 的分量之比的绝对值小于 $\bar\varkappa/\varsigma_*$（由倾斜产生的偏离沿 $v_+$，属于此类），它的长度此后几乎必然以 $[\delta_-,\delta_+]$ 里的速率增长；$p_0=1$、偏离沿 $v_-$ 而第一拍当拍是第 $a$ 行时，它被整个抹掉（那里第 6 条）。离开顶点旁之后没有这样的界。
   - 通道：$r$ 在 $P_{a,k}$ 取 $s$ 的平面里（$\iota_a=s$）时，$\mathcal A_r$ 与通道 $\mathcal C_{a,k,s}$ 的交是 $\{\xi\ge\lvert w\rvert,\ \iota_b\alpha\ge\lvert\beta\rvert\}$。在这个交上，「从顶点到根的通道」第 8 条里 $\alpha$ 的符号不变是第 1 条的特例；区域 $\mathcal R$ 不全在锥里（那里 $\xi$ 可以小于 $\lvert w\rvert$），在 $\mathcal R$ 上它另有证明。
8. 公共面。设 $r,\check r$ 在不同的根标架。$\mathcal A_r\cap\mathcal A_{\check r}$ 对每一条门序列不变，含在第 5 条的六维族 $\{\upsilon^-=0\}$ 里。其中的纯态是球面上的一个三角形，三个角是与 $r$、$\check r$ 都相邻的三条顶点线（三个顶点标架各一条，两两相隔 $60^\circ$），这三个顶点族都在其中。它不含在任何根标架上对角的态，平谱除外。所以对每一条门序列，这里的态若趋于“在某个根标架上对角的态”的集合，就趋于平谱；由结论 4 第 2 条，$2^{-3/2}\le c\le1$ 时，这里不是平谱的态几乎必然不趋于任何根标架。“一般的单叶的态几乎必然趋于某个根标架”因此不能对一切态成立，这四十八个公共面都是例外，各是九维态空间里测度为零的一块。
9. 剖分。由第 3 条，按离纯态最近的根线把球面分区，得到以十二条根线为心的 Voronoi 剖分，$r$ 的胞是它在另两个根标架里所在的两个卦限之交（它比三个根标架的卦限的公共加细粗：第 $k$ 列里与另三条根线正交的三张超平面都过 $r$，把 $\mathcal H_r$ 切成八块）：$12$ 个八面体胞（一般的纯态恰在一个锥里）；$48$ 个三角形面（恰在两个锥里，两条根线在不同的根标架）；$48$ 条棱（恰在三个锥里，三个根标架各一条根线），每条是两条相隔 $60^\circ$ 的顶点线之间的大圆弧，这些弧落在 $16$ 个大圆上，每个大圆含三条顶点线，三个顶点标架各一条；$12$ 个角，就是顶点线（各在六个锥里，三个根标架各两条根线）。$12-48+48-12=0$。由第 1 条，包含态的锥的集合只增不减（$c>0$ 时从第一次不空起不再变化），所以从某一层的纯态出发，态永远在这一层的那几个锥里；分层说的是纯态的位置，混合态所在的锥不必对应其中的一层（第 7 条里根标架上对角的态可以恰在同一列两条根线的锥里）。已知的：胞的三条轴（从角 $q$ 经胞心 $r$ 到对面的角 $\hat q$）是通道里的纯态，轴上除两端以外的纯态 $c>c_2$ 时几乎必然在随动坐标里趋于第 $k$ 列的根标架，通道前一块的最大本征向量趋于胞心，态本身成为混合态（「从顶点到根的通道」第 8 条）；面见第 8 条；棱上是三列打平的态；角是顶点族。各层在 $\eta\to0$ 的极限扩散里的长时间行为见 [J.5.2](appendix-j-s05-s02-klein64-slow-diffusion.md#sec-klein64-slow-diffusion)。
10. 不是什么。锥不变不等于收敛：锥里的态是否几乎必然趋于它的根线所在的根标架，除通道里区域 $\mathcal R$ 的态、$\eta\le\eta_*$ 时镜面之外的纯态与 $\eta\le\eta_{**}$ 时勒贝格几乎所有的态（J.5.2）以外没有证明。一般的混合态可以不在任何一个锥里（第 4 条的那个例子就是），它是否几乎必然进入某个锥，除 $\eta\le\eta_{**}$ 时勒贝格几乎所有的态外也没有证明（J.5.2；数值见下一节）。全局问题由此分成两步：进入某个锥；锥里的态趋于那条根线。$0.55\le c<1$ 时两步相连：态若最终留在某个根标架旁，它从某拍起在最终那条根线的锥的内部，进入的第一个锥就是这条根线的锥（[J.5.5](appendix-j-s05-s05-klein64-root-basin.md#sec-klein64-root-basin)「二分」第 1 种情形）；J.5.3 的线性不变族里有 $83$ 个整个在那里的永不到达集里，从其中出发的态对每一条门序列都不出现这种情形（J.5.5「永不到达集里的线性族」）。行与列对调的不等式不给出不变集：顶点 $q$（第 $a$ 行，$P_{a,j}q=s_jq$）的 $\{s_j\zeta_{a,j}\ge\lvert\zeta_{b,j}\rvert,\ b\ne a\}$ 含与 $q$ 相邻的第 $k$ 列根线上的纯态（在边界上），而当拍是另一行 $b$ 的一拍之后，第 $a$ 行的那个系数是 $2c\,s_k/(1+c^2)$，第 $b$ 行的是 $\pm1$，$c<1$ 时出界。

证明。去相干：在一对根向量 $z_i,z_j$ 张成的平面里，记 $\tau_{ij}=z_i^{\!\top}\tau z_j$，在两个顶点向量 $(z_i\pm z_j)/\sqrt2$ 上的对角元是 $\tfrac12(\tau_{ii}+\tau_{jj})\pm\tau_{ij}$、非对角元是 $\tfrac12(\tau_{ii}-\tau_{jj})$；跨平面的块在顶点标架里整个是非对角元。去相干保持顶点标架里的对角元、把非对角元乘以 $c$，即得。第 1 条：$P_{b,k}$ 与 $P_{b,k''}$ 交换、与另两行在第 $k''$ 列的矩阵反交换，所以它把每个 $z_i$ 送到 $\pm z_j$，$j$ 是 $i$ 在第 $b$ 种配对里的伙伴；又 $P_{b,k}r=\iota_br$，$r=\tfrac12\sum_iz_i$，所以 $P_{b,k}z_i=\iota_bz_j$。设第 $b$ 种配对是 $\{i,j\}\cup\{l,m\}$，则 $\upsilon_b=2(\tau_{ij}+\tau_{lm})$；$P_{b,k'}=\pm P_{b,k}P_{b,k''}$，$P_{b,k''}$ 在两对上分别取 $\pm1$，所以 $\zeta_{b,k'}=\pm2(\tau_{ij}-\tau_{lm})$。$\upsilon_b\ge\lvert\zeta_{b,k'}\rvert$ 就是 $\tau_{ij}\ge0$、$\tau_{lm}\ge0$；三行合起来是全部六个非对角元。平方：$(R^2)_{ij}=R_{ii}R_{ij}+R_{ij}R_{jj}+\sum_{l\ne i,j}R_{il}R_{lj}$，半正定矩阵的对角元不为负。第 2 条：第 $b$ 行顶点标架里的顶点 $q$（$P_{b,j}q=s_jq$）上的布居是 $\tfrac14\bigl(1+\sum_js_j\zeta_{b,j}\bigr)$（另两行的矩阵与这一行的某个矩阵反交换，在 $q$ 上的期望为零）；与 $r$ 相邻的一个顶点与不相邻、$s_{k''}$ 相同的那个顶点，布居之差的四倍是 $2\bigl(\upsilon_b+s_{k'}\zeta_{b,k'}\bigr)$（$s_{k'}$ 取前者的），$s_{k'}$ 相同的两个给出第 $k''$ 列。第 $k'$ 列的根线 $\check r$（记号同第 5 条）有 $\check r^{\!\top}\tau\check r=\tfrac14\bigl(1+\sum_b\check\upsilon_b\bigr)\le r^{\!\top}\tau r$，第 $k''$ 列相同；同一列的另一条根线的符号恰在两行与 $\iota$ 相反，$\upsilon\ge0$ 时那两行的项只会变小。第 3 条：秩一时第 1 条的条件是 $(z_i^{\!\top}\psi)(z_j^{\!\top}\psi)\ge0$，即四个坐标同号。另两列的八条根线是 $\tfrac12(\pm z_1\pm z_2\pm z_3\pm z_4)$，它们与 $\psi$ 的重叠的绝对值取到最大值 $\tfrac12\sum_i\lvert z_i^{\!\top}\psi\rvert$ 的恰是 $\psi$ 所在卦限的中心，所以 $\psi$ 在第 $k''$ 个根标架里 $r$ 的卦限里，当且仅当 $r$ 在第 $k$、$k'$ 列的八条根线里离 $\psi$ 最近；第 $k'$ 个根标架管住第 $k$、$k''$ 列，两者合起来就是十二条。八面体：在一个顶点标架里取坐标（向量的符号适当选取）使 $r=(1,1,0,0)/\sqrt2$，十二条根线的坐标都是两个 $\pm1$、两个 $0$ 再除以 $\sqrt2$；$\mathcal H_r$ 是前两个坐标都不小于后两个坐标的绝对值的向量（对径点等同），由 $(1,0,0,0)$、$(0,1,0,0)$ 与另两个顶点标架里的 $(1,1,\pm1,\pm1)/2$ 张成。第 4 条：在两组取了号的基里 $\tau$ 的元全不为负（对角元也不为负），所以把两个卦限都映进自身，也把它们的交 $\mathcal H_r$ 映进自身。设 $\lambda_{\max}>0$ 是最大本征值；$\mathcal H_r$ 含内点 $r$，张成 $\mathbb R^4$，所以有 $\psi\in\mathcal H_r$ 在它的本征空间上的投影不为零，而 $\tau^n\psi/\lambda_{\max}^n$ 趋于这个投影（其余本征值在 $[0,\lambda_{\max})$ 里），$\mathcal H_r$ 是闭锥，所以这个投影在 $\mathcal H_r$ 里。反例：$\{1,2\}$ 是某一行的一对，所以 $(z_1-z_2)/\sqrt2$ 是顶点线；那个态的本征值是 $\tfrac35$（在 $r$ 上）、$\tfrac25$ 与两个 $0$，$\tau_{12}=\tfrac35\cdot\tfrac14-\tfrac15<0$。极限点：锥是闭的；第 $k'\ne k$ 列上对角的态在 $\mathcal A_r$ 里时 $0=\upsilon_b\ge\lvert\zeta_{b,k'}\rvert$，只能是平谱；第 $k$ 列上，$\upsilon\ge0$ 时 $r$ 上的本征值 $\tfrac14(1+\sum_b\upsilon_b)$ 最大。第 5 条：由 $\iota_b\epsilon_k=\iota_{b'}\iota_{b''}$，$\iota_b\zeta'_{b,k}$ 的分子是 $2\bigl(d_b\upsilon_b+\iota_b\check\iota_b\mu_{b,k''}d_b\check\upsilon_b+d_{b'}d_{b''}\upsilon_{b'}\upsilon_{b''}\bigr)$，$\check\iota_b\zeta'_{b,k'}$ 的是把 $\upsilon$ 与 $\check\upsilon$ 对调；相减、相加，用 $\upsilon_{b'}\upsilon_{b''}\mp\check\upsilon_{b'}\check\upsilon_{b''}=\tfrac12\bigl(\upsilon_{b'}^+\upsilon_{b''}^\mp+\upsilon_{b'}^-\upsilon_{b''}^\pm\bigr)$。$\check r$ 也是 $\tfrac12(\pm z_1\pm z_2\pm z_3\pm z_4)$，$r^{\!\top}\check r=\tfrac12$ 时恰有一个符号与 $r$ 不同，$r-\check r$ 就是那个 $\pm z_i$。关于它的反射只改那个基向量的符号，保持第 $k''$ 列的矩阵；它把 $r$ 送到 $\check r$，在每个顶点标架里只对调两个顶点（带符号），所以保持三个顶点标架与十二条根线，把第 $k$、$k'$ 列的根标架对调。$\mathcal SP_{b,k}\mathcal S$（$\mathcal S$ 为这个反射）在第 $b$ 行的顶点标架与第 $k'$ 列的根标架上都对角、平方为 $I$、迹为零，所以是 $\pm P_{b,k'}$，在 $\check r$ 上取值得符号 $\iota_b\check\iota_b$。与 $\mathcal S$ 交换的态满足 $\zeta_{b,k}=\iota_b\check\iota_b\zeta_{b,k'}$，即 $\upsilon^-=0$；两者都是九维系数空间里的六维子空间，所以相等。第 6 条：去相干把非对角元乘以 $1$ 或 $c$，平方不把零块变成非零；二元块的两个根向量是第 $a$ 行的一对，即 $P_{a,k}$ 的一个本征平面，与通道第 1 条的分块相同，维数都是四。第 7、8 条：直接代入第 2、3 条；倾斜的纯态在第 $a$ 行标架的坐标里，绝对值最大的两个坐标在 $q$ 与 $\hat q_k$ 上。顶点族旁，$\upsilon^-_b=\upsilon^-_{\bar b}=0$、$\upsilon^+_b=\upsilon^+_{\bar b}=0$、$\upsilon^+_a=2p$、$\iota_a\check\iota_a\mu_{a,k''}=y$，第 5 条的系数在这里就是所说的矩阵。公共面：两条根线在每个顶点标架里共用一个顶点；第 $k$ 列上对角的态要在 $\mathcal A_{\check r}$ 里，须 $0=\check\upsilon_b\ge\lvert\zeta_{b,k}\rvert$，第 $k'$ 列对称，第 $k''$ 列上对角的态要在 $\mathcal A_r$ 里须 $0\ge\lvert\zeta_{b,k''}\rvert$。第 9 条的计数可以直接验算：二十四胞的对偶剖分有 $24$ 个胞、$96$ 个面、$96$ 条棱、$24$ 个顶点，对径点等同后各减半。第 10 条：根线上的纯态只有第 $k$ 列不为零，$\lvert\zeta_{l,k}\rvert=1$，代入一拍的式子。

**结论 7（手工推导）：没有跨叶相干时两叶怎样分胜负。** 设 $\rho=w_1\,E_{11}\otimes\tau_1+w_2\,E_{22}\otimes\tau_2$，$w_1+w_2=1$，两叶都有权重，没有跨叶块。带标签的一拍下：

1. 跨叶块一直为零；两份的叶内态 $\tau_1,\tau_2$ 各按单叶的一拍演化（同一条门序列），互不影响。
2. 跟着换叶走，记 $L_n$ 为起初在第一叶的那一份与另一份的权重之比的对数。则

   $$
   L_{n+1}=2L_n+\kappa_n,\qquad \kappa_n=\ln\frac{\operatorname{Tr}\sigma_1^2}{\operatorname{Tr}\sigma_2^2},\qquad \sigma_s=D_\eta\bigl(G\tau_sG^{\!\top}\bigr),
   $$

   $\tau_s$ 是当拍之前两份各自归一的态。$\tfrac14\le\operatorname{Tr}\sigma_s^2\le1$，所以 $\lvert\kappa_n\rvert\le\ln4$。
3. 对每一条门序列，$L_n/2^n$ 收敛到 $L_\infty=L_0+\sum_{j\ge0}\kappa_j/2^{j+1}$。$L_\infty\ne0$ 时，符号与 $L_\infty$ 相同的那一份拿走全部权重，另一份的权重像 $e^{-\lvert L_\infty\rvert2^n}$ 那样衰减。
4. 领先超过四倍必胜：权重之比大于 $4$ 时，较重的一份对每一条门序列都胜出。$4$ 不能再小：较轻的一份是轴顶点的纯态、较重的一份叶内平谱、比值恰为 $4$ 时，只用带符号置换的门，比值永远是 $4$（跟着门与换叶走，这是 J.3 的五个槽上等权的闭合帧）；比值小于 $4$ 时，沿同样的门序列是较轻的那一份胜出。
5. 与结论 4 合起来：$c<2^{-3/2}$ 时，几乎必然地，要么 $L_\infty\ne0$，态落到平谱的一叶，权重在胜出的那一份；要么 $L_\infty=0$。$L_\infty=0$ 确实会出现，而且有一整族。记 $\mathcal W$ 为负号个数为偶数的 $4\times4$ 带符号置换矩阵的全体，共 $192$ 个；它们恰是把三个顶点标架各自映回自身的带符号置换（带符号置换保持轴标架，负号个数为偶数的保持两个半整标架，为奇数的把这两个对调），所以每个门把 $\mathcal W$ 共轭回 $\mathcal W$。两份权重相等、$\tau_2=Q\tau_1Q^{\!\top}$（$Q\in\mathcal W$）时，对每一条门序列 $\kappa_n\equiv0$，$L_n\equiv0$：跟着换叶走，一拍之后第二份仍是第一份经 $GQG^{\!\top}\in\mathcal W$ 的共轭。这时两份权重永远相等，$c<2^{-3/2}$ 时几乎必然回到视界 $I_8/8$，而不是落到一叶。两份是极化相同的顶点族、两个顶点属于同一个顶点标架，是一个特例：$\mathcal W$ 在每个顶点标架的四条线上可迁，有 $Q\in\mathcal W$ 把一个顶点送到另一个。负号个数为奇数的带符号置换一般不行（除非 $\tau_1$ 另有对称，使它与某个 $\mathcal W$ 里的共轭给出同一个 $\tau_2$）：半整型的门把轴标架与一个半整标架对调，共轭之后的矩阵把轴标架送到半整标架，不再是带符号置换；例如两个顶点分属两个半整标架时，半整型的门恰把其中一个送到轴顶点，像的类型不同，权重之比随之改变。两个顶点属于不同的顶点标架时都是如此，这个例外不成立。这一族在权重方向上不稳定：两份的叶内态仍差一个 $\mathcal W$ 的共轭而权重不等时，$\kappa_n\equiv0$，$L_n=2^nL_0$，偏差逐拍翻倍。
6. 不分胜负只在至多可数个初始权重之比上发生。由第 1 条，$S=\sum_{j\ge0}\kappa_j/2^{j+1}$ 只由两份的叶内初态与门序列决定，与权重无关，$\lvert S\rvert\le\ln4$，而 $L_\infty=L_0+S$。固定两份的叶内初态：第一份胜出的概率是 $\Pr(S>-L_0)$，随 $L_0$ 单调不减，$L_0<-\ln4$ 时为零，$L_0>\ln4$ 时为一；$L_\infty=0$ 的概率是 $\Pr(S=-L_0)$，只在 $S$ 的分布的原子处为正，而原子至多可数个。所以除了至多可数个 $L_0$ 以外，几乎必然有一份拿走全部权重。第 5 条的例子里 $S\equiv0$，例外恰是 $L_0=0$。
7. 分界处及其上方谁落到平谱的一叶。$2^{-3/2}\le c<1$ 时，几乎必然地：态落到平谱的一叶，当且仅当 $L_\infty\ne0$，且胜出的那一份的叶内初态恰是 $I_4/4$。所以两份的叶内初态都不是平谱时，几乎必然不落到平谱的一叶：要么一份拿走全部权重而它的叶内态不趋于平谱，要么永远分不出胜负。分界以下则相反（第 5 条）：几乎必然地，分出胜负就落到平谱的一叶。

证明。$\rho$ 是块对角的；$O=X\otimes G$ 把两块对调并各自共轭，$D_\eta$ 不产生跨叶块，平方也不产生。平方之后两块的迹正比于 $w_s^2\operatorname{Tr}\sigma_s^2$，取比值的对数即得递推；$\operatorname{Tr}\sigma_s=1$ 给出 $\operatorname{Tr}\sigma_s^2\ge\tfrac14$。$L_n/2^n=L_0+\sum_{j<n}\kappa_j/2^{j+1}$，级数绝对收敛；$L_\infty\ne0$ 时 $L_n=2^n\bigl(L_\infty-\sum_{j\ge n}\kappa_j/2^{j+1}\bigr)$，尾项不超过 $2^{-n}\ln4$。第 4 条：$\lvert L_0\rvert>\ln4\ge\bigl\lvert\sum_j\kappa_j/2^{j+1}\bigr\rvert$。取等的例子里，纯的一份在带符号置换的门下保持是轴顶点的纯态，去相干不动它，$\operatorname{Tr}\sigma^2=1$；平谱的一份是 $\tfrac14$；以较轻的一份为第一份，$\kappa_j\equiv\ln4$，于是 $L_{n+1}+\ln4=2(L_n+\ln4)$：比值恰为 $4$ 时 $L_n\equiv-\ln4$，小于 $4$ 时 $L_n\to+\infty$。第 5 条：带符号置换的共轭把对角元互相置换、把非对角元送到非对角元，所以与 $D_\eta$ 可交换；$Q'=GQG^{\!\top}$ 把每个顶点标架 $F$ 送到 $GQ(G^{-1}F)$，而 $G^{-1}F$ 是顶点标架、$Q$ 不动它，所以 $Q'$ 保持三个顶点标架，尤其保持轴标架，是 $\mathcal W$ 里的带符号置换。于是 $\sigma_2=Q'\sigma_1Q'^{\!\top}$，$\operatorname{Tr}\sigma_2^2=\operatorname{Tr}\sigma_1^2$，$\Theta$ 与正交共轭可交换，归纳即得。改变一个半整顶点的 $k$ 个坐标的符号，负号个数的奇偶随 $k$ 的奇偶而变，置换坐标不改变它，这给出 $\mathcal W$ 的刻画。第 6 条：$\kappa_j$ 只依赖于当拍之前两份归一的叶内态与当拍的门，而这两个态的演化与权重无关（第 1 条）；一个概率分布至多有可数个原子。第 7 条：$L_\infty=0$ 时，由上面的尾项估计 $\lvert L_n\rvert\le\ln4$，两份的权重都不低于 $\tfrac15$，不落到一叶。$L_\infty\ne0$ 时，胜出那一份的叶内态按单叶的一拍演化（第 1 条）：初态是 $I_4/4$ 时它一直是 $I_4/4$，态落到平谱的一叶；否则对两份的叶内初态各用一次结论 4 第 2 条，它几乎必然不趋于平谱。

**结论 8（手工推导）：带跨叶相干时两叶怎样分胜负。** 设 $\rho$ 是任意的八维态，对角块 $A,D$，跨叶块 $B$。跟着换叶走，称起初是 $A$ 的那一块为第一份，$D$ 为第二份。设 $\operatorname{Tr}A>0$，记

$$
u=\frac{\operatorname{Tr}D}{\lambda_{\max}(A)},\qquad \alpha=\frac{4c}{1+3c},\qquad \vartheta=\frac{4c^2}{1+3c^2}.
$$

一拍之后（跟着换叶），两份的块分别正比于（同一个归一因子）

$$
\sigma_A^2+c^2B'B'^{\!\top},\qquad \sigma_D^2+c^2B'^{\!\top}B',\qquad \sigma_A=D_\eta(GAG^{\!\top}),\quad \sigma_D=D_\eta(GDG^{\!\top}),\quad B'=GBG^{\!\top}.
$$

记 $x=\operatorname{Tr}\sigma_A^2$，$y=\operatorname{Tr}\sigma_D^2$，$\Delta=c^2\operatorname{Tr}(BB^{\!\top})$。一拍之后第一份与第二份的权重之比是 $R'=(x+\Delta)/(y+\Delta)$；$x/y$ 是把跨叶块抹去后同一拍给出的比值（结论 7 里的 $e^{2L_n+\kappa_n}$），记 $t=\sqrt{x/y}$。

1. 相干只把领先往回拉，至多拉回一半。$0\le\Delta\le\vartheta\sqrt{xy}$；$t\ge1$ 时

   $$
   \frac{t\,(t+\vartheta)}{1+\vartheta t}\ \le\ R'\ \le\ t^2 ,
   $$

   $t\le1$ 时对称（两份对调）。所以一拍之后谁更重与没有相干时相同；领先的对数从 $\ln t^2$ 往回拉，但不低于 $\ln t+\ln\dfrac{t+\vartheta}{1+\vartheta t}\ge\tfrac12\ln t^2$。右端在没有跨叶块时取到（结论 7）。左端在整个态是纯态 $\psi=(v,w)$（$A=vv^{\!\top}$，$D=ww^{\!\top}$，$B=vw^{\!\top}$）、门把 $v$、$w$ 都送到半整顶点方向时取到，例如 $v$、$w$ 沿两个轴顶点、门是半整型的：这时 $x=\tfrac14(1+3c^2)\lvert v\rvert^4$，$y=\tfrac14(1+3c^2)\lvert w\rvert^4$，$\Delta=c^2\lvert v\rvert^2\lvert w\rvert^2=\vartheta\sqrt{xy}$。$c=1$ 时 $\vartheta=1$，左端是 $t$：领先的对数可以完全不增长，纯态正是如此。这是一拍的说法；多拍之后有无相干的两种情形的 $A,D$ 已经不同，不能逐拍比较。
2. 一拍的不等式。$0<c\le1$ 时，对每一个 $\operatorname{Tr}A>0$ 的态、每一个门，

   $$
   u'\le\alpha^2u+\frac{16}{(1+3c)^2}\,u^2 .
   $$

   $\alpha^2$ 不能换成更小的数：整个态是纯态 $\psi=(v,w)$、门把 $v$ 送到半整顶点方向、把 $w$ 送到轴顶点方向时，$u=\lvert w\rvert^2/\lvert v\rvert^2$，而

   $$
   u'=\frac{u^2+c^2u}{\tfrac1{16}(1+3c)^2+c^2u},
   $$

   $u\to0$ 时 $u'/u\to\alpha^2$。第一份在平谱上（$A$ 正比于 $I_4$）时 $\lambda_{\max}(\sigma_A)=\lambda_{\max}(A)$，界改进为 $u'\le c^2u+u^2$：平谱的一叶附近是 $c^2$ 而不是 $\alpha^2$，与结论 3 里跨叶的相干每拍乘以 $c$ 一致；$\alpha^2$ 是对一切态的界。
3. 领先足够多必胜，有三个充分条件。
   - 记 $u_*=\tfrac1{16}(1-c)(1+7c)$。若 $u_0<u_*$，则 $\theta=\alpha^2+16u_0/(1+3c)^2<1$，且对每一条门序列 $u_n\le\theta^nu_0$；第二份的权重不超过 $u_n$，跨叶块满足 $\operatorname{Tr}(B_nB_n^{\!\top})\le u_n$，都按几何级数消失。用权重说，$\operatorname{Tr}A/\operatorname{Tr}D>64/\bigl((1-c)(1+7c)\bigr)$ 就够。
   - $c<\sqrt{4/7}$ 时，与另一份的权重之比大于

     $$
     r_Q(c)=\frac{48-30c^2+\sqrt{(48-30c^2)^2+36c^2(12-21c^2)}}{2(12-21c^2)}
     $$

     的一份对每一条门序列都胜出：权重之比逐拍增大，至少按几何级数增长，较轻一份的权重随之按几何级数消失。$r_Q(c)$ 是二次式 $(12-21c^2)r^2-(48-30c^2)r-9c^2$ 的正根，$r_Q(c)=4+\tfrac{75}{16}c^2+O(c^4)$，$c=0$ 时就是结论 7 的 $4$。由 $u\ge\operatorname{Tr}D/\operatorname{Tr}A$，$u_0<1/r_Q(c)$ 也够。
   - 较轻一份的权重与整个八维的态的最大本征值之比 $\operatorname{Tr}D/\lambda_{\max}(\rho)$ 小于一个显式的门槛 $U_c(c)\in(0,\tfrac15)$，较轻一份的权重就对每一条门序列按几何级数消失。这个比不超过 $u$；$U_c(c)$ 在 $c>0.45094$ 时大于 $u_*$，$c\to1^-$ 时趋于 $\tfrac15$；由它得到所需领先的一个上界，它随 $c\to1$ 保持有界（[J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant)）。

   第二个条件在 $0<c<1/\sqrt5$ 上严格好于由同一个一拍不等式（第 1 条）直接得到的 $4(1+c^2)/(1-5c^2)$，并把适用范围从 $c<1/\sqrt5$ 推到 $c<\sqrt{4/7}\approx0.756$。前两个条件约在 $c\approx0.7293$ 处相等，$c$ 较小时第二个更好；$c\ge\sqrt{4/7}$ 时第二个不给结论。记 $r_{\mathrm{best}}(c)$ 为最好的常数，即使“权重之比大于 $r$ 的一份对每一条门序列都胜出”成立的 $r$ 的下确界。它满足

   $$
   \max\bigl(\varrho_1(c),\ R_3(c)\bigr)\ \le\ r_{\mathrm{best}}(c)\ \le\ \min\Bigl(r_Q(c),\ \frac{64}{(1-c)(1+7c)}\Bigr),\qquad \varrho_1(c)=\tfrac12\Bigl(3c^2+\sqrt{9c^4+27c^2+64}\Bigr),
   $$

   （$c\ge\sqrt{4/7}$ 时右端只取第二项，它随 $c\to1$ 发散），[J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant) 在许多 $c$ 上给出更好的两端，精确值没有求出；第三个条件给出的上界在 $0<c<1$ 上一致有界（不超过 $77.31$），J.5.13 把它加细到对每个 $0<c<1$ 都小于 $19$，在所算的点上从 $c$ 约 $0.68$ 起好于右端，例如 $r_{\mathrm{best}}(0.9)\le16.7222$。$c=0$ 时两端都是 $4$；对每个 $c>0$ 有 $\varrho_1(c)>4$，所以跨叶相干对每个 $c>0$ 都抬高了所需的领先。多拍的证书给出更大的下界，例如 $r_{\mathrm{best}}(0.6)\ge6.0013$，$c\to1^-$ 时下极限不小于 $19$，与第三个条件给出的上界合起来 $\lim_{c\to1^-}r_{\mathrm{best}}(c)=19$；上界一侧，$0<c\le\tfrac1{10}$ 时 $r_{\mathrm{best}}(c)\le4+\tfrac{75}{32}c^2+\tfrac{39975}{8192}c^4+\tfrac{225}{64}c^5+86.4c^6$，与一个两拍的闭式下界合起来，$r_{\mathrm{best}}(c)=4+\tfrac{75}{32}c^2+\tfrac{39975}{8192}c^4+\tfrac{225}{64}c^5+O(c^6)$（下界一侧是计算机辅助的证明），$0<c\le0.44$ 时 $r_{\mathrm{best}}(c)$ 严格小于 $r_Q(c)$（$c>0.1$ 的部分是计算机辅助的证明）。这些下界都来自只用带符号置换的门时不胜出的态：$\varrho_1$ 来自一个对称的五槽族，$R_3$ 来自下面的闭合帧。$R_3(c)$ 只在 $c\ge6\sqrt2-8\approx0.4853$ 时出现：$R_3(c)=2+\tfrac c2\bigl(8+c+\sqrt{(8+c)^2-72}\bigr)$；在 $c=0.5,\ 0.6,\ 0.8,\ 0.9$ 是 $4.25,\ 5,\ 6.453,\ 7.213$，$c$ 大于约 $0.569$ 时它大于 $\varrho_1(c)$（数值根）。例子是八个槽上 J.3 的一个闭合帧：$\lambda_+$ 的重数为 $1$ 的三槽块 $y_-^2I_3+\tfrac13(y_+^2-y_-^2)J_3$，$y_\pm=\bigl(1\pm\sqrt{1-8c\eta/(R_3-2)}\bigr)/(2c)$，它的对角元是 $2/(R_3-2)$，三个槽是第一叶的 $e_1,e_2$ 与第二叶的 $e_1$；另在第一叶的 $e_3,e_4$ 上各放一个对角元为 $1$ 的单槽；再归一。只用带符号置换的门时，随动坐标里当拍的一直是轴的那一行（「门在方阵上的作用」），一拍就是八个槽上 J.3 的 $T_\eta$，这个闭合帧不动，权重之比永远是 $R_3(c)$。用 $u$ 说，这些例子在上面四个 $c$ 有 $u=0.667,\ 0.545,\ 0.449,\ 0.384$，下面的对称族有 $u\ge1$；$u$ 的最好门槛不低于 $u_*$、$1/r_Q(c)$ 与 $U_c(c)$，对每个 $c$ 不超过 $\tfrac14$，$c\to1^-$ 时趋于 $\tfrac15$（[J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant)）。$c=1$ 时 $u_*=0$，而且确实没有任何有限的领先能保证胜出：$D_\eta$ 是恒等，纯态在 $\Theta$ 下不变，每拍只是换叶加正交共轭，两份权重之比永远不变。

   另一端，领先不够的态里确实有对每一条门序列都永远分不出胜负的。设 $Q\in\mathcal W$（结论 7 第 5 条），$U_Q=\bigl(\begin{smallmatrix}0&Q^{\top}\\Q&0\end{smallmatrix}\bigr)$，$\rho$ 在 $U_Q$ 的共轭下不变，即 $D=QAQ^{\!\top}$ 且 $QB$ 对称。$O\,U_Q\,O^{\!\top}=U_{Q'}$，$Q'=GQ^{\!\top}G^{\!\top}\in\mathcal W$；$U_{Q'}$ 是八个坐标上的带符号置换，它的共轭与 $D_\eta$、$\Theta$ 可交换，所以一拍之后的态在 $U_{Q'}$ 的共轭下不变，两叶权重永远相等。这时 $u_0=\operatorname{Tr}A/\lambda_{\max}(A)\ge1$。正文的两叶首坐标等幅同相的纯态（$Q=I$）就是一例；没有跨叶块时，这就是结论 7 第 5 条的族。两叶等权而一般不由这种对称解释的态也有：$\mathcal M$ 里 $s=0$ 的态（「从第二拍起门标签不起作用」）两叶永远等权，守住它们的是两叶各自的平谱。这样的态若 $\hat g\ne0$，在 $U_Q$ 的共轭下不变当且仅当 $QO$ 对称，即 $O$ 是 $Q^{\!\top}$ 乘以一个对称的正交矩阵；对称的正交矩阵在六维的 $O(4)$ 里组成维数至多为四的子集，$\mathcal W$ 有限，所以对 $O(4)$ 上几乎所有的 $O$（按哈尔测度），没有 $Q\in\mathcal W$ 使它在 $U_Q$ 下不变。在 $U_Q$ 的共轭下不变的态（换叶对称类）是 $\rho_\pm=A\pm BQ$ 两块的系统（叶空间里经 $Q$ 扭过的 $\lvert\pm\rangle$ 分量，不是两叶），一拍之后较轻一块的权重不低于较重一块的 $(1-c)^2/(1+2c+13c^2)$ 倍；$\tfrac12<c<1$ 时 $O=\pm Q_n^{\!\top}$ 的那一对闭合帧（$Q_n$ 是第 $n$ 拍的态所在的类）在类里是双曲的鞍点，对每一条门序列类里勒贝格几乎所有的态不趋于它们，门独立均匀时 $\mathcal M$ 之外的每一个类里的态几乎必然不趋于它们（[J.5.14](appendix-j-s05-s14-klein64-swap-symmetric-class.md#sec-klein64-swap-symmetric-class)）。
4. 分界以下的归宿。$0<c<2^{-3/2}$ 时，$u_0<u_*$ 的任何态几乎必然落到平谱的一叶：第二份的权重（对每一条门序列）趋于零，第一份的叶内态几乎必然趋于 $I_4/4$。由第 3 条的第二个条件，权重之比大于 $r_Q(c)$ 的态也是如此。于是结论 4 第 1 条不只对单叶的态成立（它们在八维态空间里是一个低维的子集），而对它们的一个邻域成立。
5. $c>\tfrac12$ 时不趋于视界。$\tfrac12<c\le1$ 时，不是 $I_8/8$ 的态对每一条门序列都不趋于 $I_8/8$。
6. 分界以上，勒贝格几乎所有的初态不落到平谱的一叶。$2^{-3/2}<c<1$ 时，对几乎每一条门序列，落到平谱的一叶的初态在八维态空间（$35$ 维）里组成勒贝格零测集；由富比尼定理，勒贝格几乎所有的初态几乎必然不落到平谱的一叶。零测的例外确实存在：$\mathcal M$ 里 $s\ne0$ 的态对每一条门序列都落到平谱的一叶，没有跨叶相干、胜出的一份本来就是平谱的态几乎必然也是（结论 7 第 7 条）。
7. 落到平谱的一叶的必要条件。$2^{-3/2}<c<1$ 时，对每一个跨叶块不为零的态，几乎必然地，在“态落到平谱的一叶”这一事件上（以第一份胜出为例；记 $\lVert B_n\rVert_{\mathrm F}^2=\operatorname{Tr}(B_nB_n^{\!\top})$，由「从第二拍起门标签不起作用」第 3 条它恒为正；$\zeta_n$ 是第一份归一的叶内态的九个系数；都在随动坐标里）：$u_n=O(\lVert B_n\rVert_{\mathrm F}^2)$，$\zeta_n=O(c^n\lVert B_n\rVert_{\mathrm F}^2)$，$B_nB_n^{\!\top}/\lVert B_n\rVert_{\mathrm F}^2=\tfrac14I_4+O(\lVert B_n\rVert_{\mathrm F}^2)$，并且 $D_{n+1}=c^2\lVert B_n\rVert_{\mathrm F}^2I_4+O(\lVert B_n\rVert_{\mathrm F}^4)$。也就是说，带跨叶相干的态要落到平谱的一叶，只能以 $\lVert B_n\rVert_{\mathrm F}^2$ 的相对速率贴近 $\mathcal M$：跨叶块的四个奇异值必须渐近相等。

证明。第 1 条：$R=D_\eta(O\rho O^{\!\top})$ 的两个对角块是 $\sigma_D,\sigma_A$（换了位置），跨叶块是 $cB'^{\!\top}$ 与它的转置：跨叶块的每个元都是八维矩阵的非对角元，$D_\eta$ 把它整个乘以 $c$。$R^2$ 的两个对角块就是上面两式，$\operatorname{Tr}(B'B'^{\!\top})=\operatorname{Tr}(B'^{\!\top}B')=\operatorname{Tr}(BB^{\!\top})$。记 $M=GAG^{\!\top}$，$\sigma_A=cM+(1-c)\operatorname{diag}M$，所以 $x=c^2\operatorname{Tr}M^2+(1-c^2)\sum_iM_{ii}^2$；$\sum_iM_{ii}^2\ge\tfrac14(\operatorname{Tr}M)^2\ge\tfrac14\operatorname{Tr}M^2$，得 $x\ge\tfrac14(1+3c^2)\operatorname{Tr}A^2$，$y$ 同理。$\rho\ge0$ 推出 $B=A^{1/2}KD^{1/2}$，$\lVert K\rVert\le1$（$A,D$ 正定时取 $K=A^{-1/2}BD^{-1/2}$，$\rho\ge0$ 等价于 $\bigl(\begin{smallmatrix}I&K\\K^{\top}&I\end{smallmatrix}\bigr)\ge0$，即 $\lVert K\rVert\le1$；一般情形取极限）。于是 $\operatorname{Tr}(BB^{\!\top})=\operatorname{Tr}(A\,KDK^{\!\top})\le\sqrt{\operatorname{Tr}A^2\operatorname{Tr}(KDK^{\!\top})^2}\le\sqrt{\operatorname{Tr}A^2\operatorname{Tr}D^2}$（$KDK^{\!\top}$ 的非零本征值是 $D^{1/2}K^{\!\top}KD^{1/2}\le D$ 的本征值），合起来 $\Delta\le\vartheta\sqrt{xy}$。$x\ge y$ 时 $(x+\Delta)/(y+\Delta)$ 对 $\Delta$ 递减，代入 $\Delta=\vartheta\sqrt{xy}=\vartheta ty$ 得左端；$(t+\vartheta)/(1+\vartheta t)\ge1$（$t\ge1$，$\vartheta\le1$）。取等的例子直接代入：$D_\eta(hh^{\!\top})=c\,hh^{\!\top}+\tfrac{1-c}4I_4$ 对半整顶点 $h$ 成立，其平方的迹是 $c^2+\tfrac14(1-c^2)$。

第 2 条，三步。由 $B=A^{1/2}KD^{1/2}$，$\operatorname{Tr}(B^{\!\top}B)\le\lambda_{\max}(A)\operatorname{Tr}D$；又 $\operatorname{Tr}\sigma_D^2\le(\operatorname{Tr}\sigma_D)^2=(\operatorname{Tr}D)^2$。于是第二份的新的迹不超过 $(\operatorname{Tr}D)^2+c^2\lambda_{\max}(A)\operatorname{Tr}D$。其次 $\lambda_{\max}(\sigma_A)\ge\tfrac14(1+3c)\lambda_{\max}(A)$：记 $\lambda=\lambda_{\max}(M)=\lambda_{\max}(A)$，$v$ 是 $M$ 的单位本征向量，$v^{\!\top}\sigma_Av=c\lambda+(1-c)\sum_iv_i^2M_{ii}$，而 $M\ge\lambda vv^{\!\top}$ 给出 $M_{ii}\ge\lambda v_i^2$，$\sum_iv_i^4\ge\tfrac14$。最后，第一份的新块的最大本征值不小于 $\lambda_{\max}(\sigma_A)^2$。相除即得；$A$ 正比于 $I_4$ 时 $\sigma_A=A$，第二步换成等式。例子：$v$ 被送到 $\lvert v\rvert h$（$h$ 是半整顶点），$h$ 是 $D_\eta(hh^{\!\top})$ 的最大本征值 $\tfrac14(1+3c)$ 的本征向量，也是第一份新块的最大本征向量，其本征值是 $\tfrac1{16}(1+3c)^2\lvert v\rvert^4+c^2\lvert v\rvert^2\lvert w\rvert^2$；$w$ 被送到 $\lvert w\rvert e$（$e$ 是轴顶点），$D_\eta$ 不动 $ee^{\!\top}$，第二份新块的迹是 $\lvert w\rvert^4+c^2\lvert v\rvert^2\lvert w\rvert^2$。

第 3 条：$u_0<u_*$ 等价于 $\theta<1$，因为 $(1+3c)^2-16c^2=(1-c)(1+7c)$；由第 2 条归纳，$u_{n+1}\le u_n(\alpha^2+16u_n/(1+3c)^2)\le\theta u_n$。归一的态有 $\operatorname{Tr}D_n\le u_n\lambda_{\max}(A_n)\le u_n$，$\operatorname{Tr}(B_nB_n^{\!\top})\le\lambda_{\max}(A_n)\operatorname{Tr}D_n\le u_n$；$\lambda_{\max}(A)\ge\tfrac14\operatorname{Tr}A$ 给出权重的说法。第二个条件：以 $\operatorname{Tr}D=1$ 归一（只差一个公共因子），记 $r=\operatorname{Tr}A>r_Q(c)$，$\lambda=\lambda_{\max}(A)\le r$；$r_Q(c)\ge4$。三个界：$y\le(\operatorname{Tr}D)^2=1$；$\Delta\le c^2\lambda$（第 2 条的证明）；由上面 $x$ 的式子与 $\operatorname{Tr}A^2\ge\lambda^2+\tfrac13(r-\lambda)^2$，$x\ge x_\lambda=\tfrac14(1-c^2)r^2+c^2\bigl(\lambda^2+\tfrac13(r-\lambda)^2\bigr)\ge\tfrac14r^2>1$。$x>1\ge y$ 时 $R'\ge(x+\Delta)/(1+\Delta)$，它对 $\Delta$ 递减、对 $x$ 递增，所以 $R'-r\ge\bigl(x_\lambda+c^2\lambda-r-c^2\lambda r\bigr)/(1+c^2\lambda)$。分子是 $\lambda$ 的二次式，在 $\lambda=\tfrac18(5r-3)$ 取最小值，最小值是 $\tfrac1{48}\bigl((12-21c^2)r^2-(48-30c^2)r-9c^2\bigr)$；$c<\sqrt{4/7}$ 时首项系数为正，$r>r_Q(c)$ 时它为正。于是 $R'/r\ge1+\bigl((12-21c^2)r^2-(48-30c^2)r-9c^2\bigr)/\bigl(48r(1+c^2r)\bigr)$；$c>0$ 时右边在 $r\ge r_0>r_Q(c)$ 上连续、大于一，$r\to\infty$ 时趋于 $1+(12-21c^2)/(48c^2)$，所以从初始的比值 $r_0$ 起，比值每拍至少乘以一个固定的大于一的数。$r>4/u_*$ 之后用第一个条件。与旧的界比较：二次式在 $4(1+c^2)/(1-5c^2)$ 处的值是 $9c^2(103+10c^2-129c^4)/(1-5c^2)^2>0$，而这一点在二次式的顶点右侧，所以 $r_Q(c)$ 更小。一拍的界可以取到：取 $v$ 为半整顶点、$e$ 为轴顶点、$\lambda=\tfrac18(5r-3)$，$A=\lambda vv^{\!\top}+\tfrac13(r-\lambda)(I_4-vv^{\!\top})$，$D=ee^{\!\top}$，$B=\sqrt\lambda\,ve^{\!\top}$。$B$ 的行在 $D$ 的像里，舒尔补 $A-BD^{+}B^{\!\top}=\tfrac13(r-\lambda)(I_4-vv^{\!\top})\ge0$，所以这是一个态；$r\ge1$ 时 $\lambda\ge\tfrac14r$，$\lambda$ 是 $A$ 的最大本征值。门把轴标架映到自身时（$64$ 个门里有 $32$ 个），$Gv$ 仍是半整顶点、$Ge$ 仍是轴顶点，所以 $M=GAG^{\!\top}$ 的对角元都是 $\tfrac14r$，又 $\operatorname{Tr}A^2=\lambda^2+\tfrac13(r-\lambda)^2$，得 $x=x_\lambda$；$D_\eta$ 不动 $Ge(Ge)^{\!\top}$，$y=1$；$\Delta=c^2\lambda\lvert v\rvert^2\lvert e\rvert^2=c^2\lambda$。三处都取等，$R'-r$ 恰是二次式的 $\tfrac1{48}$ 除以 $1+c^2\lambda$：$r=r_Q(c)$ 时 $R'=r$，$1\le r<r_Q(c)$ 时 $R'<r$。所以 $r_Q(c)$ 是逐拍单调这一论证能给出的最好常数；多拍的论证见 [J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant)：$0<c\le0.44$ 时，权重之比大于某个严格小于 $r_Q(c)$ 的显式的数的一份也对每一条门序列胜出。

第 4 条，$0<c<2^{-3/2}$，沿用结论 4 第 1 条证明的三步，改动如下。

随动坐标对整个八维态成立：两个对角块与跨叶块都用 $\Gamma_n$ 共轭（并跟着换叶），一拍是 $\Theta\circ\mathbb E_{a_n}$，$\mathbb E_a$ 在两个对角块上是 $E_a$，把跨叶块乘以 $c$；所以八维的过程由同一条行的链驱动，$u$、两份的权重与跨叶块的范数在随动坐标里不变。第一份归一的叶内态 $\tau=A/\operatorname{Tr}A$ 的九个系数，一拍是 $\zeta'=(T\zeta'_0+e)/(T+\varepsilon)$：$\zeta'_0$ 是没有跨叶块时 $\tau$ 的一拍，$T=\operatorname{Tr}\bigl(E_a(\tau)\bigr)^2\ge\tfrac14$，$\varepsilon=c^2\operatorname{Tr}(BB^{\!\top})/(\operatorname{Tr}A)^2\le c^2u$（第 2 条的证明里 $\operatorname{Tr}(BB^{\!\top})\le\lambda_{\max}(A)^2u$），$e_{b,k}$ 是 $c^2\operatorname{Tr}(B'B'^{\!\top}P_{b,k})/(\operatorname{Tr}A)^2$，$\lvert e_{b,k}\rvert\le\varepsilon$（$P_{b,k}$ 的本征值是 $\pm1$）。所以 $\lvert\zeta'_{b,k}\rvert\le(T\lvert\zeta'_{0,b,k}\rvert+\varepsilon)/(T+\varepsilon)\le\lvert\zeta'_{0,b,k}\rvert+\varepsilon/T\le\lvert\zeta'_{0,b,k}\rvert+4c^2u$。

(i) 局部。沿用记号 $v_{b,k}$、$h_{b,k}$、$H_n$、$\beta_n$、$\bar\beta$，上式给出 $h_{b,k}(n+1)\le h_{b,k}(n)+H_n^2\beta_n+4c^2u_n/\Pi_b(n+1)$。取 $\theta_1=\tfrac12(\alpha^2+2c^{2/3})$。$\alpha^2<2c^{2/3}=e^{\Lambda}$ 对一切 $0<c\le1$ 成立（$8c^{4/3}\le8c<(1+3c)^2$，因为 $9c^2-2c+1>0$），而 $c<2^{-3/2}$ 时 $e^{\Lambda}<1$，所以 $\alpha^2<\theta_1<e^\Lambda<1$。取 $u_1\in(0,u_*)$ 使 $\alpha^2+16u_1/(1+3c)^2\le\theta_1$；$u_0\le u_1$ 时 $u_n\le\theta_1^nu_0$。由强大数律，$\tilde\beta=\sum_n\theta_1^n\max_b\Pi_b(n+1)^{-1}<\infty$ 几乎必然（各项像 $(\theta_1e^{-\Lambda})^n$）。令 $\tilde H_0=H_0+4c^2u_0\tilde\beta$；$4\tilde H_0\bar\beta\le1$ 时同样的归纳给出 $H_n\le2\tilde H_0$，于是 $v_{b,k}(n)\le2\tilde H_0\Pi_b(n)\to0$，又 $u_n\to0$。$(\bar\beta,\tilde\beta)$ 的分布与起始的行无关，两者几乎必然有限，取 $\beta_*$ 使 $\Pr(\bar\beta\le\beta_*,\ \tilde\beta\le\beta_*)\ge\tfrac12$。称 $\max\lvert\zeta\rvert\le1/(8\beta_*)$、$u\le\min\{u_1,\,1/(32c^2\beta_*^2)\}$ 的态组成好的集合：从它出发，在 $\bar\beta,\tilde\beta\le\beta_*$ 的事件上 $\tilde H_0\le1/(4\beta_*)$，所以以不小于 $\tfrac12$ 的概率落定。

(ii) 整体。$u_n\le\theta^nu_0$ 确定性地趋于零，所以对任给的 $\delta>0$，从某个确定的拍 $n_1$ 起 $\operatorname{Tr}D\le u\le\delta$。权重全在第一份的态（单叶的态）组成紧集 $\mathcal K$。对每个 $\nu\in\mathcal K$，结论 4 的 (ii) 给出一条有限的行序列，把 $\nu$ 送到 $\max\lvert\zeta\rvert<1/(8\beta_*)$ 的单叶的态。八维态空间是紧的，每一拍在它上面连续（$\operatorname{Tr}R^2\ge\tfrac18$），$\zeta$ 在 $\operatorname{Tr}A\ge\tfrac12$ 处连续，所以这条序列把 $\nu$ 在八维态空间里的一个开邻域也送进 $\max\lvert\zeta\rvert<1/(8\beta_*)$；有限个这样的邻域盖住 $\mathcal K$。紧集 $\{\operatorname{Tr}D\le\delta\}$ 随 $\delta\downarrow0$ 递减到 $\mathcal K$（$\operatorname{Tr}D=0$ 推出 $B=0$），所以 $\delta$ 足够小时它落在这有限个邻域的并里；取 $\delta\le\min\{u_1,1/(32c^2\beta_*^2)\}$。$u$ 沿途不增，所以走完相应的序列之后态在好的集合里。

(iii) 对 $n\ge n_1$，给定此前的历史，落定的条件概率不小于 $\gamma/2$（$\gamma$ 是这有限条序列的概率的公共下界）；由莱维零一律，落定的概率是一。权重之比大于 $r_Q(c)$ 的态在确定的有限拍之后满足 $u<u_*$（第 3 条），从那一拍起用上面的论证。

第 5 条，$\tfrac12<c\le1$。$8\times8$ 实对称矩阵取 $\{I,Z,X,W\}^{\otimes3}$ 中对称的 $36$ 个作基（第一个因子作用在两叶上，其余两个是叶内的两个二维因子）：它们平方都是 $I_8$，两两交换或反交换，交换的一对之积带符号地仍是其中之一。把随动坐标里的态写成 $\tfrac18(I_8+\sum_j\hat\zeta_jV_j)$，$V_j$ 是除 $I_8$ 以外的 $35$ 个，一拍的式子与单叶相同：$\hat\zeta'=2\bigl(\hat\mu+O(\lvert\hat\mu\rvert^2)\bigr)/(1+\lvert\hat\mu\rvert^2)$，$\hat\mu$ 是 $\mathbb E_a$ 之后的系数。$\mathbb E_a$ 保持 $\{I_2,Z\}\otimes\{I_4,P_{a,k}\}$ 中除 $I_8$ 以外那 $7$ 个的系数，把其余 $28$ 个乘以 $c$，所以 $\lvert\hat\mu\rvert\ge c\lvert\hat\zeta\rvert$，$\lvert\hat\zeta'\rvert\ge2c\lvert\hat\zeta\rvert(1-C\lvert\hat\zeta\rvert)$；$2c>1$，所以在 $I_8/8$ 的一个邻域里 $\lvert\hat\zeta\rvert$ 每拍严格增大。又 $\Theta(\mathbb E_a\rho)=I_8/8$ 推出 $\rho=I_8/8$（同结论 4 第 2 条证明的第一句），所以不是 $I_8/8$ 的态既不会在有限拍到达 $I_8/8$，也不会趋于它。

第 6 条，$2^{-3/2}<c<1$，两步；以第一份胜出为例，$\zeta$ 是第一份归一的叶内态的九个系数，$x^*$ 是第一份平谱、其余为零的态。(i) 逐态：几乎必然地，在“落到平谱的一叶”上，从某拍起 $\lvert\zeta_n\rvert<C_0u_n$。在 $x^*$ 附近，第 2 条证明的三步给出 $u'\le(c^2+u)(1+C\lvert\zeta\rvert)^2u$；第 4 条证明的式子给出 $\lvert\zeta'-\zeta'_0\rvert\le Cu$，$\zeta'_0$ 是单叶的一拍，$\lvert\zeta'_0\rvert\ge(2c-C\lvert\zeta\rvert)\lvert\zeta\rvert$。所以 $C_0$ 足够大、离 $x^*$ 足够近时，锥 $\{\lvert\zeta\rvert\ge C_0u\}$ 向前不变，$\lvert\zeta\rvert/u$ 每拍至少乘以 $(2/c)(1-C\lvert\zeta\rvert-C/C_0)$；在锥里，跨叶块带来的修正相对于 $\lvert\zeta\rvert$ 不超过 $C/C_0$，结论 4 第 2 条证明里 $N$ 拍的漂移 $\delta_0$ 扣去它仍为正，同样由有界增量的鞅差的强大数律，从锥里出发、此后一直留在 $x^*$ 附近的概率为零。所以几乎必然地，落到平谱的一叶的轨道从某拍起一直在锥外。(ii) 固定一条行序列，使三行都有 $\tfrac1n\ln\Pi_b(n)\to\Lambda>0$（几乎每一条都如此）。在 $x^*$ 附近用坐标 $(\zeta,B,D)$，共 $9+16+10=35$ 维；$x^*$ 处一拍的导数是 $\operatorname{diag}(2D_a,\,c,\,0)$（结论 3）。取定 $0<\varepsilon_0<\ln\tfrac1c$，考虑从某拍 $n_0$ 起离 $x^*$ 不超过 $e^{-\varepsilon_0 n}$ 的轨道（由 (i) 与 $u_n$ 按几何级数衰减，落到平谱的一叶的轨道除一个零测集外都是这样）。两条这样的轨道之差满足 $\delta\zeta'=2D_a\delta\zeta+O(e^{-\varepsilon_0 n})\bigl(\lvert\delta\zeta\rvert+\lvert\delta_\perp\rvert\bigr)$ 与 $\lvert\delta_\perp'\rvert\le(c+Ce^{-\varepsilon_0 n})\lvert\delta_\perp\rvert+Ce^{-\varepsilon_0 n}\lvert\delta\zeta\rvert$，$\delta_\perp=(\delta B,\delta D)$。因为 $2c>c$，锥 $\{\lvert\delta\zeta\rvert>C\lvert\delta_\perp\rvert\}$（$C$ 足够大）向前不变；在锥里 $\max_{b,k}\lvert\delta\zeta_{b,k}(n)\rvert/\Pi_b(n_0,n)$（$\Pi_b(n_0,n)$ 是第 $b$ 行从第 $n_0$ 拍到第 $n$ 拍的乘子之积）每拍至多缩小一个因子 $1-Ce^{-\varepsilon_0 n+o(n)}$，乘积收敛到正数，所以 $\lvert\delta\zeta_n\rvert\to\infty$，与两条轨道都趋于 $x^*$ 矛盾。所以在第 $n_0$ 拍，这些态落在一张以 $(B,D)$ 为自变量、余维数为 $9$ 的利普希茨图上，是勒贝格零测集。一拍在满秩的态上是单射、导数可逆（$\Theta$ 在迹为一的态上有逆 $S\mapsto\sqrt S/\operatorname{Tr}\sqrt S$，它在满秩处光滑；$\mathbb E_a$ 在 $c>0$ 时可逆），秩亏的态组成零测集，所以零测集在前 $n_0$ 拍下的原像仍是零测集。对 $n_0$ 取可数并，(i) 里的例外集由富比尼定理对几乎每一条行序列是零测的，即得。

第 7 条。由第 6 条的 (i)，从某拍起 $\lvert\zeta_n\rvert<C_0u_n$。一拍之后跨叶块正比于 $c(\sigma_AB'+B'\sigma_D)$，而 $\operatorname{Tr}\bigl(B'^{\!\top}(\sigma_AB'+B'\sigma_D)\bigr)\ge\lambda_{\min}(\sigma_A)\operatorname{Tr}(B'^{\!\top}B')$，所以 $\lVert B_{n+1}\rVert_{\mathrm F}^2\ge c^2(1-o(1))\lVert B_n\rVert_{\mathrm F}^2$；第二份新的迹不超过 $4(\operatorname{Tr}D_n)^2+4c^2\lVert B_n\rVert_{\mathrm F}^2(1+o(1))$（第 2 条的证明），所以 $u_n=O(\lVert B_n\rVert_{\mathrm F}^2)$，$\hat w_n=\zeta_n/\lVert B_n\rVert_{\mathrm F}^2$ 有界。记 $\tilde g_{n,bk}=\operatorname{Tr}(B_nB_n^{\!\top}P_{b,k})/\lVert B_n\rVert_{\mathrm F}^2$。由第 4 条证明里 $\zeta'$ 的式子与 $\lVert B_{n+1}\rVert_{\mathrm F}^2=c^2\lVert B_n\rVert_{\mathrm F}^2\bigl(1+O(\lvert\zeta_n\rvert+\lVert B_n\rVert_{\mathrm F}^2)\bigr)$，

$$
\hat w_{n+1}=\tfrac2{c^2}D_{a_n}\hat w_n+4\tilde g_n+O(\lVert B_n\rVert_{\mathrm F}^2),\qquad \tilde g_{n+1}-\tilde g_n=O(\lVert B_n\rVert_{\mathrm F}^2),
$$

所以 $\tilde g_n\to\tilde g_\infty$。$\tfrac2{c^2}D_a$ 的乘子不小于 $2/c>1$，有界的解由将来唯一确定：$\hat w_{n,bk}=-4\tilde g_{n,bk}\varSigma_b^{(n)}+O(c^n)$，$\varSigma_b^{(n)}=\sum_{m\ge0}\prod_{i=0}^{m}\hat t_b(a_{n+i})$，$\hat t_b(a)$ 在 $a=b$ 时是 $c^2/2$、否则是 $c/2$。给定此前的历史，$\varSigma_b^{(n)}$ 的条件分布只依赖于 $a_{n-1}$，只有三种，都没有原子：若有原子，取其中概率最大的一个，由 $\varSigma=\hat t_b(a_n)(1+\varSigma')$，每一条有正概率的路径上都有同样大小的原子，位置逐拍由 $v\mapsto v/\hat t-1$ 确定；$\varSigma$ 有界，所以沿一直是第 $b$ 行的路径，原子只能在不动点 $c^2/(2-c^2)$，沿一直不是第 $b$ 行的路径只能在 $c/(2-c)$，两者相等推出 $c=1$。于是这三个分布函数一致连续；$\hat w_n$ 与 $\tilde g_n$ 由此前的历史决定，所以在 $\tilde g_{\infty,bk}\ne0$ 上，“$\lvert\hat w_{n,bk}+4\tilde g_{n,bk}\varSigma_b^{(n)}\rvert\le Cc^n$ 从某拍起一直成立”的概率为零。所以 $\tilde g_\infty=0$，$\tilde g_n=O(\lVert B_n\rVert_{\mathrm F}^2)$，$\hat w_n=O(c^n)$。最后，第二份的新块是 $\bigl(E_{a_n}(D_n)^2+c^2B_n^{\!\top}B_n\bigr)/\operatorname{Tr}R^2$，而 $E_{a_n}(D_n)=O(\lVert B_n\rVert_{\mathrm F}^2)$，$\operatorname{Tr}R^2=\tfrac14+O(\lvert\zeta_n\rvert+\lVert B_n\rVert_{\mathrm F}^2)$，所以 $D_{n+1}=4c^2B_n^{\!\top}B_n+O(\lVert B_n\rVert_{\mathrm F}^4)$；$B_n^{\!\top}B_n$ 与 $B_nB_n^{\!\top}$ 的谱相同，都是 $\tfrac14\lVert B_n\rVert_{\mathrm F}^2\bigl(1+O(\lVert B_n\rVert_{\mathrm F}^2)\bigr)$，即得 $D_{n+1}$ 的式子。

**几个强度放在一起。** $\eta=\tfrac12$：两叶之间的跨叶相干（丢掉标签）；$\eta_c(4)\approx0.536$：不施门时叶内四个槽的等幅块；$\eta_c(8)\approx0.602$：不分叶的八个槽；$1-2^{-3/2}\approx0.646$：保留标签时叶内的分界。保留标签时，顶点族的极化有三段：$\eta\le\eta_c(4)$ 时它有一个正的下界，恰是不施门的四槽闭合帧的极化；$\eta_c(4)<\eta\le1-2^{-3/2}$ 时下界消失，但极化不死，在零与一之间反复；$\eta>1-2^{-3/2}$ 时一切单叶的态都几乎必然落到平谱的一叶。分界最大：当拍的行不断更换，每一行的系数只在当拍时乘 $2$，其余时候乘 $2c$，三拍里平均只有一拍不受去相干。

## 只留一半标签

**第三种接法（`MODEL`）。** 观察者知道每一步的 $u$、不知道 $v$（“只留 $u$”）：$u$ 每拍独立均匀地抽取，一拍是

$$
\rho\ \longmapsto\ \Theta\Bigl(D_\eta\Bigl(\tfrac18\sum_{v\in S}O_{u,v}\,\rho\,O_{u,v}^{\!\top}\Bigr)\Bigr).
$$

“只留 $v$”与它对称：$u$ 与 $v$、左乘与右乘互换，下面的结论照样成立。

**结论 9（手工推导）：只留一半，与丢掉标签归宿相同。** $L_a$、$R_a$ 同九个矩阵的方阵第 4 条。只留 $u$ 时，令 $b=\sum_{e\in\{1,i,j,k\}}\tfrac14\operatorname{Tr}(L_e^{\!\top}B)\,e$，即跨叶块在左乘矩阵上的分量；它是一个四元数，有四个参数，不只是迹，$\operatorname{Re}b=\tfrac14\operatorname{Tr}B=g/4$。沿用 $s=2a-1$、$x=2g$，再记 $y=8\lvert\operatorname{Im}b\rvert$，于是 $x^2+y^2=64\lvert b\rvert^2$，半正定给出 $s^2+x^2+y^2\le1$。

1. 对 $v$ 平均一次，两个对角块就成为标量块 $\tfrac14\operatorname{Tr}(\cdot)\,I_4$，九个系数全部为零；跨叶块只剩一个右乘型的块 $R_\beta$，四元数 $\beta$ 与 $b$ 的模相同、实部相同。所以结论 1 的门平均里，只对 $v$ 平均就已经把叶内的结构抹掉了。
2. 第一拍之后

   $$
   (s_1,x_1)=\frac{(-2s,\;2cx)}{1+s^2+c^2x^2+c^2y^2},
   $$

   与当拍的 $u$ 无关；与结论 1 相比只是分母多了 $c^2y^2$，$s_1/x_1$ 与丢掉标签时相同。跨叶块里另有一个右乘型的纯虚部分，随 $u$ 而变。
3. 从第二拍起，一拍与结论 1 的一拍逐拍相同：$\rho_{n+1}=\bar{\mathcal T}(\rho_n)$ 对 $n\ge1$ 成立，轨道是结论 2 从 $(s_1,x_1)$ 出发的轨道。
4. 所以归宿作为 $(s_0,x_0)$ 的函数与丢掉标签时完全相同：$(s_1,x_1)$ 是丢掉标签时的第一拍乘以 $(1+s^2+c^2x^2)/(1+s^2+c^2x^2+c^2y^2)\in(0,1]$，$s$、$x$ 是否为零、符号如何、$\eta=0$ 时的方向都与丢掉标签时相同，而结论 2 的分类只看这些。
5. 乘积型的读法。设读法把 $S\times S$ 分成若干格 $F_u\times F_v$，每拍只告诉观察者门落在哪一格，在格内平均。把叶内态在九个 $L_aR_{a'}$ 上的系数按“行是左指标 $a$、列是右指标 $a'$”排成 $3\times3$ 矩阵 $\zeta^{LR}$（这不是方阵的排法），记 $\bar r(F)$ 为 $F$ 里的元素在 $\{i,j,k\}$ 上的三维转动的平均。格内平均把 $\zeta^{LR}$ 换成 $-\bigl(\bar r(F_u)\,\zeta^{LR}\,\bar r(F_v)^{\!\top}\bigr)^{\!\top}\operatorname{diag}(-1,1,1)$，转置与符号来自 $J$ 的左右对调。$S$ 的八个转动按轮换的方向分成两组各四个，每组是克莱因四元群（恒等与绕三条坐标轴的三个半周转动）的一个陪集，组内之和为零。所以，若每一格的 $F_v$ 都是一组或整个 $S$，第 1 至 4 条照样成立，只是 $\beta$ 的虚部按 $\bar r(F_u)$ 缩短，$y$ 换成 $8\lvert\bar r(F_u)\operatorname{Im}b\rvert$，随当拍的格而变；每一格的 $F_u$ 都是一组或整个 $S$ 时对称。哪怕只丢掉 $v$（或 $u$）在组内是哪一个这两位，叶内的结构也在第一拍被抹掉：保留标签一节的方阵、马尔可夫链与分界 $2^{-3/2}$，都离不开两半标签的组内信息。

证明。$O_{u,v}=X\otimes(J\,L_uR_{\bar v})$。十六个矩阵 $I$、$L_a$、$R_{a'}$、$L_aR_{a'}$（$a,a'\in\{i,j,k\}$）在迹内积下两两正交，范数的平方都是 $4$，张成全部 $4\times4$ 实矩阵（$1+3+3+9$）；$L_a$、$R_{a'}$ 反对称且互相交换，$L_aR_{a'}$ 对称，所以实对称矩阵恰由 $I$ 与九个 $L_aR_{a'}$ 张成。$R_{\bar v}(\cdot)R_{\bar v}^{\!\top}$ 不动 $I$ 与 $L_a$，把 $R_{a'}$ 换成 $R_{va'\bar v}$；$S$ 的八个转动之和为零（第 5 条的两组各自为零），所以对 $v$ 平均保留 $I$ 与 $L_a$ 两项，抹掉 $R_{a'}$ 与 $L_aR_{a'}$ 两项。对角块对称，平均后只剩 $\tfrac14\operatorname{Tr}(\cdot)I_4$，$L_u$ 与 $J$ 的共轭保持它。换叶之后右上的跨叶块是 $GB^{\!\top}G^{\!\top}$；$B^{\!\top}$ 的左乘分量是 $L_{\bar b}$，平均后经 $L_u$ 共轭成 $L_{u\bar b\bar u}$，再由方阵第 4 条的 $JL_xJ^{\!\top}=R_{\bar i\bar xi}$ 成为 $R_\beta$，$\beta=\bar i\,ub\bar u\,i$，模与实部同 $b$。平均之后的态是 $\bigl(\begin{smallmatrix}\frac{1-a}4I_4&R_\beta\\R_\beta^{\top}&\frac a4I_4\end{smallmatrix}\bigr)$，仍是态，而 $R_\beta$ 是 $\lvert b\rvert$ 乘以一个正交矩阵，所以半正定等价于 $\lvert b\rvert^2\le a(1-a)/16$，即 $x^2+y^2\le4a(1-a)=1-s^2$。$D_\eta$ 不动标量块，把跨叶块乘以 $c$。平方时 $R_\beta R_\beta^{\!\top}=\lvert b\rvert^2I_4$，两个对角块是 $\bigl(\tfrac{(1-a)^2}{16}+c^2\lvert b\rvert^2\bigr)I_4$ 与 $\bigl(\tfrac{a^2}{16}+c^2\lvert b\rvert^2\bigr)I_4$，跨叶块是 $\tfrac c4R_\beta$；迹是 $\tfrac18(1+s^2+c^2x^2+c^2y^2)$，两个对角块的迹之差是 $-\tfrac s4$，跨叶块的迹是 $c\operatorname{Re}b=\tfrac{cg}4$，归一即得第 2 条。第 3 条：$\rho_1$ 的对角块是标量块，跨叶块是右乘型；下一拍里它的转置也是右乘型，$R_{\bar v}R_\gamma R_{\bar v}^{\!\top}=R_{v\gamma\bar v}$ 对 $v$ 平均只剩实部，那个纯虚部分在这次平均里消失，不再进入任何量。于是对 $v$ 的平均已与对全部 $64$ 个门的平均相同，$\rho_2=\bar{\mathcal T}(\rho_1)$，此后态在 $M\otimes I_4/4$ 这一族里，门标签不起作用。第 4 条直接比较两个式子。第 5 条：$L_uR_{\bar v}\,L_aR_{a'}\,(L_uR_{\bar v})^{\!\top}=L_{ua\bar u}R_{va'\bar v}$，格是乘积，两半分别平均，得 $\bar r(F_u)\,\zeta^{LR}\,\bar r(F_v)^{\!\top}$；$JL_aR_{a'}J^{\!\top}=(JL_aJ^{\!\top})(JR_{a'}J^{\!\top})$ 用方阵第 4 条的符号。克莱因四元群的三个半周转动是 $\operatorname{diag}(1,-1,-1)$ 等，四个之和为零，陪集 $gV$ 之和是 $g$ 乘以零。$\bar r(F_v)=0$ 时，对角块与跨叶块里带右指标的部分都被抹掉，跨叶块的左乘部分是 $L$ 共轭下的平均，纯虚部分乘以 $\bar r(F_u)$，以下与只留 $u$ 时逐字相同；下一拍的 $\bar r(F_v)=0$ 又把右乘型的跨叶块抹到只剩实部。

## 一般的初态（`NUM`）

下面是浮点检验。“落定”指 $\max_i\lvert\lambda_i-\tfrac14\rvert<10^{-10}$，迭代按 $\delta=\lambda-\tfrac14$ 或九个系数的形式做，以免舍入误差停在 $10^{-16}$ 附近，也免得当拍那一行方向上的舍入误差每拍翻倍。

- 根标架上对角的一般的态（本征值取狄利克雷分布，四个两两不同）落定要多久，只迭代本征值与标号的配对：越靠近分界越慢。$c=0.30$ 的 $8$ 个样本在 $270$ 到 $490$ 拍之间落定；$c=0.32$ 的 $16$ 个在 $964$ 到 $22348$ 拍之间；$c=0.33$ 的 $5$ 个里 $4$ 个在 $6.0\times10^4$ 到 $1.6\times10^6$ 拍之间落定，$1$ 个在三百万拍内没有落定；$c=0.345$ 的 $5$ 个在三百万拍内都没有落定。它们几乎必然落定（结论 4）；慢的原因见结论 6 后的解释。
- 随机取的叶内 $4\times4$ 初态（权重在一叶）：$c=0.4$、$0.5$ 各 $12$ 个样本，四千拍后离每个样本最近的标架都是某个根标架，即系数集中到方阵的一列上；在那个标架上的非对角部分与偏离平谱之比，大多数拍里在舍入误差的量级，间歇地被放大到 $10^{-3}$ 左右后又回落（定性的原因见「根标架旁的同步」后的解释；$c=0.4$ 时另取 $4$ 个样本迭代两万拍，这个比低于 $10^{-6}$ 的拍占 $93\%$ 到 $98\%$）。在分界以上，根标架也吸引随机的初态，只是要更长的迭代。判据取“到那一拍为止的最后一千拍里，系数平方和落在方阵的某一条线（一行或一列）之外的份额一直低于 $10^{-6}$”。$c=0.6$ 的 $12$ 个样本两万拍时都贴近某个根标架（这个份额在舍入误差的量级），四千拍时只有 $8$ 个；$c=0.8$ 的 $12$ 个两万拍时有 $10$ 个、六万拍时全部如此，四千拍还不够；$c=0.9$ 的 $12$ 个六万拍时有 $6$ 个贴近某个根标架，其余没有贴近任何标架，其中 $2$ 个两万拍时贴近某个顶点标架（份额低于 $10^{-8}$），六万拍时份额已回升到 $10^{-5}$ 以上。更长的迭代（在随动坐标里迭代九个系数，份额直接按线外各系数的平方和计算，不用总和相减）：$c=0.8$ 的 $44$ 个样本各二十万拍、$c=0.9$ 的 $40$ 个各四十万拍，全部最终贴近某个根标架并留下，最迟的样本分别从第 $4.1\times10^4$ 拍与第 $1.3\times10^5$ 拍起份额一直低于 $10^{-6}$；此前多数样本（$44$ 个里 $35$ 个，$40$ 个里 $32$ 个）至少有一拍贴近某个顶点标架（那一拍某一行之外的份额低于 $10^{-6}$；这里按单独的拍计，不是上面的千拍判据，按后者另取的各 $16$ 个样本里只有 $1$ 个与 $4$ 个），累计从几拍到近五万拍不等，有的在顶点标架旁与根标架旁之间来回不止一次。$c<2^{-3/2}$ 时这些态最终落定（结论 4），所以这条观察只对 $c\ge2^{-3/2}$ 有意义。
- 随机取的八维初态（两叶都有权重，带跨叶相干）：$c=0.3,\ 0.5,\ 0.625,\ 0.8,\ 0.95$ 各 $8$ 个样本，三千拍后较轻一叶的权重都低于 $10^{-64}$，权重落到单独一叶；领先足够多之后的部分已由结论 8 证明。
- 带跨叶相干时谁胜出（结论 8 第 3 条）：随机的八维初态（$GG^{\!\top}$ 归一，$G$ 是标准高斯矩阵，$8\times1$ 与 $8\times8$ 各半；读数依赖这个分布，只取满秩时 $c=0.5$ 在 $8u_*$、$16u_*$ 是 $1.00$、$0.22$），以合同变换把 $u_0$ 调到 $u_*$ 的若干倍，每格 $150$ 个样本，迭代到较轻一份的权重下溢为零；下表是第一份胜出的比例。所有样本都分出了胜负；分界上下没有可见的跳变，一半对一半的位置在 $u_0\approx8u_*$ 到 $16u_*$，即 $u_0\approx1$ 到 $2$。$c=0.95$ 时六百拍不够，走八千拍后 $60$ 个样本全部分出：$32u_*$ 时 $60$ 个、$64u_*$ 时 $28$ 个是第一份胜出。

  | $c$ | $u_*$ | $2u_*$ | $4u_*$ | $8u_*$ | $16u_*$ | $32u_*$ | $64u_*$ |
  | --- | --- | --- | --- | --- | --- | --- | --- |
  | $0.2$ | $1.00$ | $1.00$ | $0.99$ | $0.79$ | $0.29$ | $0$ | $0$ |
  | $0.3$ | $1.00$ | $1.00$ | $1.00$ | $0.66$ | $0.12$ | $0$ | $0$ |
  | $2^{-3/2}$ | $1.00$ | $1.00$ | $1.00$ | $0.61$ | $0.09$ | $0$ | $0$ |
  | $0.4$ | $1.00$ | $1.00$ | $0.99$ | $0.65$ | $0.11$ | $0$ | $0$ |
  | $0.5$ | $1.00$ | $1.00$ | $1.00$ | $0.58$ | $0.11$ | $0$ | $0$ |
  | $0.6$ | $1.00$ | $1.00$ | $1.00$ | $0.65$ | $0.18$ | $0$ | $0$ |
  | $0.8$ | $1.00$ | $1.00$ | $1.00$ | $1.00$ | $0.51$ | $0.03$ | $0$ |

- 分界以上带相干的态（结论 8 第 6、7 条）：随机的八维初态（秩一与满秩各半），每个 $c$ 各 $16$ 个，两万拍。$c=0.3$ 时全部落到平谱的一叶；$c=0.36,\ 0.4,\ 0.5,\ 0.6,\ 0.8$ 时较轻一份的权重都下溢为零，胜出一份的 $\lvert\zeta\rvert$ 在后一万拍里的最小值（跨样本取最小）是 $0.003,\ 0.17,\ 1.11,\ 1.45,\ 1.70$，没有一个趋于平谱。在 $\mathcal M$ 里的一个态旁（$c=0.6$，$s=0.6$，$\hat x=0.4$，$O$ 取有理的凯莱正交矩阵）以九十位有效数字迭代：不扰动时四百拍内 $\zeta$ 恒为零；沿 $A$ 的形状、跨叶块的对称无迹部分、$D$ 的形状扰动 $10^{-10}$ 与 $10^{-20}$，$\lvert\zeta\rvert$ 第一次超过 $0.1$ 分别在第 $52$ 与 $119$、$63$ 与 $131$、$73$ 与 $138$ 拍，扰动每小十个数量级约晚 $66$ 拍，即增长率约 $23/66\approx0.35$，与 $\Lambda=\ln2+\tfrac23\ln0.6\approx0.353$ 相符；沿切于 $\mathcal M$ 的反对称方向扰动 $10^{-20}$ 与 $10^{-40}$，要到二阶才离开（第 $134$ 与 $265$ 拍）。
- 领先的常数（结论 8 第 3 条）：在 $r=1.0001\,r_Q(c)$ 处对一拍之后的 $R'/r$ 做数值最小化（$64$ 个参数），$c=0.1$ 到 $0.75$ 时最小值与一拍的界只差优化误差，没有找到小于一的（这个界可以取到，见结论 8 第 3 条的证明）。$R_3$ 的闭合帧在一拍下的不动误差不超过 $6\times10^{-17}$，比值与式子一致；它不稳定：只用轴的那一行，沿单槽扰动 $\pm10^{-6}$ 两个方向都使第一份胜出，随机的门序列下 $c=0.6,\ 0.8$ 各 $200$ 次全部是第一份胜出。逐拍在 $64$ 个门里前瞻两拍、取最利于较轻一份的门（贪心的对手），从比值 $4$ 到 $8$ 的随机初态出发，$60$ 个样本没有一个守住较轻的一份。五槽族的临界比、$c\to1$ 时的数值与族外的搜索见 [J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant)。
- 横向李雅普诺夫指数：在随动坐标里按转移概率抽取当拍的行，底轨道取根标架或顶点标架上本征值服从狄利克雷分布的态（根标架上取在正区里），横向的 $6\times6$ 雅可比矩阵的乘积用 QR 分解，每个 $c$ 各四次独立运行，每次二十万拍。最大的一个指数，根标架上 $c=0.36,\ 0.45,\ 0.5,\ 0.6,\ 0.7,\ 0.8,\ 0.9$ 时是 $-0.096,\ -0.061,\ -0.046,\ -0.024,\ -0.011,\ -0.0040,\ -0.0007$，四次运行的标准差从 $0.001$ 降到 $6\times10^{-5}$，与上面乘子的对数的时间平均一致（QR 给出的最大指数是三个相等的指数的有限时间估计里最大的一个，略偏高）。直接算三行较大乘子的对数的时间平均（每次一百万拍）：$c=0.5$ 时八次运行里每一行都在 $-0.0486$ 与 $-0.0462$ 之间，三行之和是 $-0.1426\pm0.0002$；三行之和在 $c=2^{-3/2},\ 0.36,\ 0.6,\ 0.8,\ 0.9,\ 0.95$ 时是 $-0.302,\ -0.295,\ -0.0747,\ -0.0132,\ -0.0029,\ -0.0007$。$c>2^{-3/2}$ 的这些运行里每一拍都是远拍，结论 6 的份额下界很松。顶点标架上最大的一个指数是 $+0.051,\ +0.064,\ +0.047,\ +0.025,\ +0.012,\ +0.0037,\ +0.0012$，标准差从 $0.003$ 降到 $9\times10^{-5}$。
- 根标架旁的横向指数与爬升高度（「根标架旁的同步」）：在 $r$ 坐标里迭代根标架上的轨道，按转移概率抽取当拍的行。$\gamma_c$ 取三行较大乘子对数的时间平均之和的三分之一（三行之和里领头阶的起伏恰好抵消），每个 $c$ 三次独立运行、各一千万拍：$c=0.55,\ 0.6,\ 0.7,\ 0.8,\ 0.9,\ 0.95$ 时是 $0.03479,\ 0.02489,\ 0.01165,\ 0.004398,\ 0.000950,\ 0.000222$，三次运行的标准差不超过 $0.03\%$；单独一行的时间平均与它相差不超过 $1\%$（$c\le0.6$）到 $8\%$（$c=0.95$），是有限长度的起伏。与 $\tfrac1{12}(1-c)^2$ 之比在 $c=0.95,\ 0.97,\ 0.98,\ 0.99$（后三个各三百万拍）是 $1.066,\ 1.039,\ 1.026,\ 1.013$；第 4 条的展开给出 $1+\tfrac54(1-c)+O\bigl((1-c)^2\bigr)$，即 $1.0625,\ 1.0375,\ 1.025,\ 1.0125$ 加上更高阶。第 4 条的 $\hat\gamma_c$ 是有限和，不是随机运行：在 $c=0.55,\ 0.6,\ 0.7,\ 0.8,\ 0.9,\ 0.95$ 是 $0.04622,\ 0.03030,\ 0.012689,\ 0.004531,\ 0.000956,\ 0.000222$，比上面的运行大约三分之一（$c=0.55$）、百分之三（$c=0.8$）与不到千分之二（$c=0.95$），都在 $16\mathcal B_*$ 之内；$\hat\gamma_c/(\tfrac1{12}\eta^2)-1$ 在 $c=0.97,\ 0.98,\ 0.99,\ 0.995,\ 0.999$ 是 $1.309\eta,\ 1.289\eta,\ 1.269\eta,\ 1.259\eta,\ 1.252\eta$，趋于 $\tfrac54\eta$。$\hat\gamma_c$ 只记当前这一段；把最近 $k$ 段的行与长度都按平稳概率精确求和（最早一段从 $r=0$ 出发，$k=1$ 就是 $\hat\gamma_c$；按段长递归枚举，舍去概率低于 $10^{-12}$（$k=2$）与 $10^{-9}$（$k=3$）的分支，舍去的总概率不超过 $3\times10^{-6}$），$k=2$ 在同样的六个 $c$ 上是 $0.03665,\ 0.02561,\ 0.011746,\ 0.004406,\ 0.000950,\ 0.000222$，$k=3$ 是 $0.03513,\ 0.02498,\ 0.011658,\ 0.004398,\ 0.000950,\ 0.000222$：$c=0.7,\ 0.8$ 时每多算一段，与运行之差缩小一个数量级以上，$c\ge0.8$ 时 $k=3$ 与运行在所列的位数上一致，$c=0.55$ 时仍差 $1\%$。第 7 条的两个界在 $[0,r_*]^3$ 里出发的根标架轨道上（$c=0.55,\ 0.6,\ 0.7,\ 0.8,\ 0.9$ 各两百条链、四百拍）扣除舍入误差之后没有被越过，$\mathcal B_*$ 依次是 $0.121,\ 0.033,\ 0.0036,\ 3.2\times10^{-4},\ 1.1\times10^{-5}$。爬升高度 $W_{n+1}=\max\{0,\,W_n+\psi_b\}$（$\psi_b$ 是第 $b$ 行较大乘子的对数）超过 $x$ 的时间份额，在 $x=4$ 到 $16$ 上按 $e^{-\theta x}$ 拟合，同样的运行给出的 $\theta$ 都在 $0.185$ 与 $0.212$ 之间，$c=0.55$ 到 $0.95$ 都接近领头阶的 $\tfrac15$（$c=0.95$ 时拟合对运行更敏感，另取的三次运行给出 $0.16$ 到 $0.21$）；分块估计的长时间方差在 $c=0.6,\ 0.8,\ 0.95$ 是 $\tfrac56(1-c)^2$ 的 $1.76,\ 1.29,\ 1.06$ 倍，漂移的两倍除以方差是 $0.21,\ 0.20,\ 0.20$。
- 顶点族的横向（「顶点族的横向」）：约化的二维模型（只迭代 $p$ 与一列的那一对，按转移概率抽取当拍的行），每个 $c$ 四千条链，舍去开头两千拍之后各五万拍，从 $v_+$ 出发的增长率在 $c=0.36,\ 0.40,\ 0.45,\ 0.50,\ 0.55,\ 0.60,\ 0.70,\ 0.80,\ 0.90,\ 0.95$ 时是 $0.0499,\ 0.0811,\ 0.0632,\ 0.0471,\ 0.0344,\ 0.0246,\ 0.0117,\ 0.00439,\ 0.00094,\ 0.000222$，标准误不超过 $7\times10^{-5}$；$c\ge0.6$ 时都落在 $[\delta_-,\delta_+]$ 里，$2^{-3/2}<c<0.6$ 时也为正。用真实的门迭代整个 $4\times4$ 的态（底轨道每拍按族的式子取，切向量按一拍的精确导数推进，从 $q=e_1$ 朝 $e_2$ 倾斜出发），四千条链各两万拍，$c=0.6,\ 0.8,\ 0.9$ 时是 $0.0247,\ 0.00443,\ 0.00093$，与约化模型一致。与根标架的 $\gamma_c$ 对照：用同一条行的序列同时驱动两者（领头阶两者的起伏恰好相反，和的起伏小得多），四千条链，舍去开头两千拍之后取五万拍里每拍对数增量的平均（不舍去时，初值留下约 $0.3$ 除以拍数的边界项，$c\ge0.9$ 时比和本身还大），两者之和在 $c=0.55,\ 0.6,\ 0.7,\ 0.8,\ 0.9,\ 0.95$ 时是 $-4.04\times10^{-4},\ -2.55\times10^{-4},\ -6.7\times10^{-5},\ -1.04\times10^{-5},\ -5.0\times10^{-7},\ -2.8\times10^{-8}$，标准误都不到和的千分之一；在 $c=0.6,\ 0.9$ 上按同样的估计把迭代长度从五千拍改到五万拍，和不变。所以两者相差不到百分之二（相对差从 $1.2\%$ 降到 $0.01\%$），顶点族的增长率略小于 $\gamma_c$；和除以 $\eta^4$ 在 $c=0.8,\ 0.9,\ 0.95$ 是 $-0.0065,\ -0.0050,\ -0.0045$，与「顶点族的横向」里的 $-\tfrac1{256}\eta^4+O(\eta^5)$ 相符（$\tfrac1{256}\approx0.0039$）。两个指数另按最近八拍的行的平稳概率精确求和（五十位有效数字，不是随机运行）：差除以 $\eta^4$ 在 $\eta=0.1,\ 0.05,\ 0.02,\ 0.01,\ 0.005$ 是 $-0.005008,\ -0.004416,\ -0.004101,\ -0.004002,\ -0.003954$。按相邻两拍的行分类取条件平均再按平稳概率加权（去掉 $n_a/n$ 的起伏），三次各四十万拍，顶点族的增长率除以 $\tfrac1{12}\eta^2$ 再减一在 $c=0.8,\ 0.9,\ 0.95,\ 0.98,\ 0.99$ 是 $1.58\eta,\ 1.40\eta,\ 1.32\eta,\ 1.28\eta,\ 1.26\eta$，趋于 $\tfrac54\eta$；减去 $\tfrac1{12}\eta^2+\tfrac5{48}\eta^3$ 之后的余项在 $0.11\eta^4$ 与 $0.14\eta^4$ 之间（展开的系数是 $\tfrac{85}{768}\approx0.111$）。为什么这么近，见「从顶点到根的通道」第 6 条。
- 通道（「从顶点到根的通道」）：约化的四维映射与随动坐标里九个系数的一拍逐点相同（三千个随机的态、行与 $c$，误差 $3\times10^{-16}$）。从倾斜角 $\theta=10^{-6}$ 的纯态出发，$c=0.6,\ 0.7,\ 0.8,\ 0.9$ 各 $100$ 条链（各自独立的行序列，不舍去任何拍）全部到达根标架：第一次 $2w^2/\lvert\zeta\rvert^2<10^{-6}$ 的拍数中位数是 $587,\ 1401,\ 3422,\ 17756$，最多 $2690,\ 8736,\ 18609,\ 109404$；第 $b$、$\bar b$ 行的系数平方的份额第一次超过 $1\%$ 的拍数中位数是 $313,\ 797,\ 1868,\ 7935$。沿途 $\alpha$ 不变号，$\lvert\beta/\alpha\rvert$ 最大为 $0.146,\ 0.051,\ 0.016,\ 0.0031$（后三个低于 $\varsigma_*(\xi_0)$）。$c=0.6<c_2$ 时没有证明。在第 8 条的区域里（$c=c_2,\ 0.68,\ 0.7,\ 0.8,\ 0.9$ 取 $\mathcal Q$ 最大的根作 $\xi_0$，$c=0.69$ 取 $\tfrac45$；区域的不变不用第二个条件，所以 $c=c_2$ 也在内）各抽十万个偏向边界的态，三种当拍的行，一拍之后都留在区域里。用真实的门迭代 $4\times4$ 的态，从 $e_1$ 朝 $e_2$ 倾斜 $\theta=0.02,\ 0.3,\ 0.6$ 出发，$c=0.7,\ 0.8$ 各两万拍、$c=0.9$ 六万拍，九条轨道最后都在根标架 $\{12\mid34\}$ 旁：随动坐标里在那个标架下非对角部分的弗罗贝尼乌斯范数，$c=0.9$、$\theta=0.02$ 那条是 $5\times10^{-5}$，其余不超过 $2\times10^{-10}$；最大本征值的最小值在三个 $c$ 上是 $0.9518,\ 0.9841,\ 0.9969$。非对角部分到了舍入误差的量级之后，读数没有意义。这九条是一次抽样的结果，贴近根标架之后还会回摆：在约化的四维映射里从 $\theta=0.3$ 出发，各 $400$ 条链、两万拍，$\ln\lvert\alpha/w\rvert$ 超过 $7$ 之后又回到 $0$ 以下的链在 $c=0.7$ 有 $85$ 条、$c=0.8$ 有 $105$ 条；第两万拍时仍在 $0$ 以下的，$c=0.7$ 没有，$c=0.8$ 有 $2$ 条，$c=0.9$（从 $\theta=0.02$ 出发）有 $58$ 条。
- 纯度引理（「从顶点到根的通道」第 7 条）：一拍的不等式在二十万个随机的态（$c$ 在 $(0,1)$ 里均匀，本征值取不同集中度的狄利克雷分布）与随机的门上没有例外，最小余量 $7\times10^{-9}$。逐拍在 $64$ 个门里取使最大本征值最小的那个（贪心的对手，不是下确界），从二十个随机的纯态出发各三百拍，最大本征值的最小值在 $c=0.7,\ 0.78,\ 0.8,\ 0.9,\ 0.95$ 是 $0.95177,\ 0.97972,\ 0.98417,\ 0.99695,\ 0.99933$，都略高于 $\tfrac12(1+x_*)$（$0.95175,\ 0.97970,\ 0.98412,\ 0.99690,\ 0.99931$），在 $c\ge c_1$ 时远高于 $\hat\lambda_+$。$\tfrac12(1+x_*)$ 是从根标架上的纯态出发、同一行一直当拍时最大本征值的极限（「根标架旁的同步」第 3 条），所以对每一条门序列都成立、又对纯态适用的下界不会高于它。
- 通道之外的倾斜：把 $e_1$ 朝 $\varepsilon(a_1e_3+a_2e_2+a_3e_4)$ 倾斜（三列各自与 $e_1$ 配对的顶点，$\varepsilon=10^{-3}$），在随动坐标里用精确的一拍迭代。「顶点族的横向」里三列的矩阵 $M$ 相同，所以到一阶三个分量按同一个因子增长，$a_1:a_2:a_3$ 不变，线性化不选列。方向在球面上均匀抽取，$c=0.6$（八千拍）与 $c=0.8$（四万拍）各 $400$ 个样本；落定（其余两列的系数平方按各系数直接相加，低于 $\lvert\zeta\rvert^2$ 的 $10^{-6}$）的有 $400$ 与 $398$ 个，全部落在 $\lvert a_k\rvert$ 最大的那一列的根标架上。把最大与第二大的 $\lvert a_k\rvert$ 之比取成 $1.1,\ 1.01,\ 1.001$（各 $200$ 个样本，符号与次序随机）：$c=0.6$ 时落定 $200,\ 198,\ 193$ 个，$c=0.8$ 时 $200,\ 190,\ 182$ 个，落定的仍全部在 $\lvert a_k\rvert$ 最大的那一列。不落到别的列由「根的锥」第 7 条保证，对每一条门序列成立；落定本身没有证明。
- 根的锥（「根的锥」）：球面上均匀的纯初态，随动坐标里用精确的一拍迭代，每五十拍检查一次是否落定（其余两列的系数平方之和低于 $\lvert\zeta\rvert^2$ 的 $10^{-6}$）：$c=0.45$、$0.6$ 各 $400$ 个，$c=0.8$ 的 $200$ 个（三十万拍内），$c=0.9$ 的 $100$ 个（四十万拍内）全部落定，终点全部是离初态最近的那条根线；落定的拍数中位数是 $600,\ 1300,\ 6700,\ 28725$，最多 $2300,\ 5250,\ 23250,\ 117250$。「根的锥」只保证终点（若落定）是这条根线，落定本身是数值。随机的混合初态 $GG^{\!\top}/\operatorname{Tr}GG^{\!\top}$（$G$ 的十六个元独立、服从标准正态分布）：二十万个里 $23.5\%$ 起初在某个锥里；$c=0.6$ 的 $400$ 个里起初在锥里的有 $97$ 个，其余在第 $1$ 到第 $9$ 拍之间进入某个锥（中位数 $2$）；另取 $200$ 个，在 $c=0.4,\ 0.8,\ 0.9$ 时最迟分别在第 $13,\ 6,\ 6$ 拍进入。进入之后没有一个离开；落定的（$c=0.6,\ 0.4,\ 0.8$ 全部，$c=0.9$ 二十万拍内 $199$ 个）全部落在进入的那个锥的根线上。以“离初态的最大本征向量最近的根线”预测终点，依次对 $378/400$、$173/200$、$192/200$、$196/199$：锥外的态没有这样的结论。用真实的门在原来的坐标里迭代纯态（$c=0.4,\ 0.6,\ 0.9$ 各 $300$ 个初态、$200$ 拍），每一拍态都在随门搬动的那个锥里，最大本征向量在相应的胞里（误差不超过 $7\times10^{-16}$）。
- 公共面与棱（「根的锥」第 8、9 条）：从 $e_1$ 朝 $\varepsilon(a_1e_3+a_2e_2+a_3e_4)$ 倾斜，$\varepsilon=10^{-3}$，两列打平（$a=(1,1,0.3)$、$(1,1,0)$）与三列打平（$a=(1,1,1)$、$(1,-1,1)$），随动坐标里用精确的一拍迭代，$c=0.6$ 二十万拍、$c=0.8$ 六十万拍，各两个种子：打平逐拍精确保持（浮点下打平的两列的系数平方和逐位相等），没有一条落定。两列打平时，最大本征向量反复贴近面的三个角上的顶点线（重叠的平方超过 $0.98$），连续贴近两百拍以上的停留每条轨道有 $175$ 到 $401$ 次，最长 $4340$ 拍（$c=0.6$）与 $14300$ 拍（$c=0.8$）；三列打平时态在一条棱上，只贴近棱两端的两条顶点线，不贴近同一大圆上的第三条。末拍的最大本征值在 $0.914$ 与 $1$ 之间（最大的与 $1$ 相差不到 $10^{-4}$）。“每个角都被无穷多次贴近”“有平稳分布”都没有证明；$\eta\to0$ 的极限扩散在棱与面上的平稳密度与法向增长率见 [J.5.2](appendix-j-s05-s02-klein64-slow-diffusion.md#sec-klein64-slow-diffusion)。沿两列打平的轨道（$a=(1,1,0.3)$），用「根的锥」第 5 条的线性式迭代偏离 $\upsilon^-$（每拍归一、取对数的平均，舍去开头五千拍），$c=0.5,\ 0.6,\ 0.7,\ 0.8,\ 0.9$ 各三个种子（四十万到两百万拍）：增长率在 $0.0043$–$0.0046$、$0.0023$–$0.0024$、$0.0010$–$0.0011$、$0.00041$–$0.00042$、$0.00008$–$0.00009$ 之间，都为正，约为顶点族横向增长率的十分之一；系数全程不为负，偏离的方向最终三个分量同号。解释，不是定理：在一个角旁增长的是另两行的那一对，轨道换到另一个角之后，其中一个分量成为那里标架内的方向而被压缩，所以净增长比单个角旁的小。在角旁偏离增长是线性化的结论（「根的锥」第 7 条），离开角之后没有证明。
- 全态检验（「根标架旁的同步」第 6 条与其后的解释）：用真实的门迭代整个 $4\times4$ 的态。从 $T$ 里的根标架对角态出发（三个比取 $0.3r_*$ 到 $r_*$ 之间的均匀随机数），加一个弗罗贝尼乌斯范数为 $\varepsilon$ 的纯横向偏离（在那个根标架下对角元为零的随机对称矩阵）；记 $o_n$ 为离最近的根标架的非对角部分的弗罗贝尼乌斯范数。$o_n$ 在第一次降到 $10^{-12}$ 以下之前超过 $0.1$ 的比例，$c=0.6$（每个 $\varepsilon$ 两千个样本，一万拍）在 $\varepsilon=10^{-3},\ 10^{-5},\ 10^{-7}$ 时是 $0.74,\ 0.33,\ 0.14$，$c=0.8$（每个 $\varepsilon$ 一千个样本，三万拍）是 $0.76,\ 0.38,\ 0.12$；$\varepsilon$ 每小两个数量级，比例降为原来的 $0.3$ 到 $0.5$ 倍，与 $100^{-1/5}\approx0.4$ 同一量级。$c=0.6$ 时每个样本都降到过 $10^{-12}$ 以下（逃逸过的也回到某个根标架旁），$c=0.8$ 时至少 $99.8\%$。同一个对角态加两个不同的偏离、走同一条门序列，最后一拍相差不到 $10^{-10}$ 的在 $c=0.6$ 时约占 $98\%$，在 $c=0.8$ 时约占 $84\%$；最后一拍 $o_n<10^{-10}$ 的约占 $88\%$ 与 $82\%$：舍入误差不断重新注入的横向偏离仍间歇地被放大。
- 根标架上的纵向与 $c<0.5001$ 时的同步（没有证明）：在模的坐标里用 QR 算雅可比矩阵的乘积，二十万拍，纵向最大的李雅普诺夫指数在 $c=2^{-3/2},\ 0.4,\ 0.5,\ 0.6,\ 0.7,\ 0.8,\ 0.9,\ 0.95$ 是 $-0.286,\ -0.553,\ -1.19,\ -1.91,\ -2.72,\ -3.69,\ -5.17,\ -6.52$。在正区里随机取两个态（本征值取狄利克雷分布），走同一条行序列，直到模之差降到 $10^{-15}$ 以下：每个 $c$ 两百对，$c=2^{-3/2},\ 0.4,\ 0.5,\ 0.6,\ 0.9$ 时最多用了 $219,\ 117,\ 56,\ 37,\ 16$ 拍。所以 $c<0.55$ 时同步在数值上也成立；$0.5001\le c<0.55$ 时几乎必然的同步有计算机辅助的证明（[J.5.5](appendix-j-s05-s05-klein64-root-basin.md#sec-klein64-root-basin)「保留率低于 0.55 时的根标架」第 3 条）。
- 分界处的顶点族（结论 5 第 4 条）：$p$ 会低到任何浮点下界以下再回来，直接迭代 $p$ 会被误判为落定，所以在对数域里迭代 $\ln p$。四条轨道各三百万拍，$\ln p$ 最低到 $-940$ 至 $-1722$，其间仍反复回到 $p>\tfrac13$。
- 分界处的加权范数（结论 4 第 2 条闭区间上的证明）：$c=2^{-3/2}$ 时 $\gamma_0=0.1613$（单形上格点的最小值）、$\Delta_{\max}=1.0397$、$\gamma_1=0.0285$、$K_2=8.62$、$K_3=1209$、$\hat r_c=8.04\times10^{-4}$、$r_c=5.69\times10^{-4}$。用精确的一拍，在 $\lVert\zeta\rVert_a$ 从 $\hat r_c$ 到 $10^{-6}\hat r_c$ 的四个球面上取 $4000$ 个方向（只支一行、一列、稀疏、顶点族与一般的方向）与三种当拍的行，$\bigl(\mathbb E^{(a)}\mathcal J(\zeta',\cdot)-\mathcal J(\zeta,a)\bigr)/\lVert\zeta\rVert_a$ 的最小值是 $286$，在证明的下界 $K_2=8.62$ 之上；$c=0.36,\ 0.45,\ 0.6,\ 0.9,\ 1$ 时最小值是 $299,\ 381,\ 332,\ 161,\ 126$，下界是 $8.41,\ 6.25,\ 4.26,\ 2.48,\ 2.15$。
- 结论 4 第 4 条的行的词：直接迭代 $4\times4$ 矩阵时，双精度的舍入误差在第二段每拍放大两倍（当拍那一行在平谱旁的乘子是 $2$）；用九个系数的递推时误差是相对的，双精度的读数与高精度一致。下面用 $80$ 到 $180$ 位有效数字，三十个随机的态加上若干结构态（其中有 $p=1$ 的顶点），两组行对；词 $a^nb^m$ 之后的 $\max\lvert\zeta\rvert$ 在 $c=2^{-3/2},\ 0.37,\ 0.40,\ 0.42,\ 0.44,\ 0.46$、$(n,m)=(200,30),\ (400,60),\ (600,80),\ (1000,110),\ (1600,150),\ (3000,230)$ 时是 $8.7\times10^{-5},\ 4.5\times10^{-8},\ 7.2\times10^{-8},\ 2.7\times10^{-8},\ 6.2\times10^{-8},\ 1.3\times10^{-5}$（$c=0.46$ 时第二段很慢，顶点方向的极化从 $1$ 降到 $10^{-3}$ 要 $171$ 拍）。$c=0.47>2\sqrt3-3$ 时（六十个随机的态，$120$ 位，$(600,30)$）是 $0.845$，没有降下来；常行下另两行六个系数的欧氏范数的上确界停在 $\sqrt3\,x_+\approx0.8258$（即第三步的 $\lVert X\rVert$ 停在 $\tfrac{\sqrt3}2x_+\approx0.4129$），不衰减，与 (iv) 的门槛和第四步证明里的不动点一致。
- 结论 4 第 3 条的旁证：$c=0.4,\ 0.6,\ 0.9$ 各 $6$ 个随机的单叶初态，第两万到四万拍之间，最大本征值在 $c=0.4$ 时于 $0.38$–$0.43$ 与 $0.79$–$0.80$ 之间来回，在 $c=0.6$ 时于 $0.873$ 与 $0.937$ 之间来回，在 $c=0.9$ 时的变动幅度是 $3\times10^{-4}$ 到 $3\times10^{-3}$，没有一个收敛。
- 结论 3 的指数：九维随机乘积（每拍投影掉迹，否则舍入误差里的迹分量按 $2^n$ 增长），二十万拍的估计在 $c=0.2,\ 0.5,\ 0.8$ 是 $-0.3766,\ 0.2311,\ 0.5447$，$\ln2+\tfrac23\ln c$ 是 $-0.3798,\ 0.2310,\ 0.5444$。
- 只留一半标签（结论 9）：$c=0,\ 0.2,\ 0.5,\ 2^{-1/2},\ 0.9,\ 1$ 各 $200$ 个随机的八维初态（一半是纯态），只留 $u$，第一拍的式子误差不超过 $9\times10^{-16}$，$s^2+x^2+y^2-1$ 不超过 $7\times10^{-16}$（纯态取等），第二到第六拍与丢掉标签的一拍逐元之差不超过 $5\times10^{-16}$。只留 $v$、$F_u$ 取一组而 $v$ 全留、$F_v$ 取一组而 $u$ 全留各 $100$ 个样本，$F_v$ 取一组而 $F_u$ 随机分组 $200$ 个样本，误差都不超过 $9\times10^{-16}$。
- 永远分不出胜负的族（结论 7 第 5 条与结论 8 第 3 条）：$c=0.3,\ 0.7,\ 0.95$，$Q$ 在 $\mathcal W$ 里随机取，有无跨叶相干各 $40$ 个样本，二十拍内两叶权重之差不超过 $2\times10^{-10}$，$D=QAQ^{\!\top}$ 与 $QB$ 的对称性按 $Q\mapsto GQ^{\!\top}G^{\!\top}$ 逐拍保持到同样的精度。这些态在权重方向上不稳定，没有相干时舍入误差每拍翻倍，所以浮点检验只能做到二十拍左右。$Q$ 取负号个数为奇数的带符号置换、没有跨叶块时，三拍之内两叶权重之差的最大值在这三个 $c$ 上是 $0.96,\ 0.62,\ 0.12$。从 $10^{-9}$ 的权重偏差出发，十五拍里每拍的几何平均倍率没有相干时是 $2$；带相干时 $40$ 个样本的中位数在 $c=0.3,\ 0.5,\ 0.7,\ 0.9$ 是 $2.00,\ 1.75,\ 1.34,\ 1.15$，$c$ 接近一时远小于 $2$。丢掉标签时，闭合帧处权重方向的乘子是 $-1/c$（结论 2 第 3 条）。$\mathcal M$ 里 $s=0$ 的态（$c=0.7$，$O$ 随机取，没有 $Q\in\mathcal W$ 使 $QO$ 对称）用真实的门走 $40$ 拍，两叶权重之差不超过 $4\times10^{-11}$（舍入误差每拍约乘以 $1/c$），$\hat x$ 趋于 $x_*\approx0.9035$。

## 尚未证明的部分

- $\liminf_n\lvert\zeta(n)\rvert$：$0<c<2\sqrt3-3$ 时在一个与初态无关的概率为一的事件上对一切态同时为零，并且 $\liminf_n\sup_\tau\lvert\zeta(n;\tau)\rvert=0$（结论 4 第 4 条 (i)）；回访的频率是正的，但它的下界与所用的词长都没有显式的值（第五步的 $n$ 来自紧性）。$\tfrac12<c\le1$ 时每个不是平谱的态对每一条门序列都有 $\liminf_n\lvert\zeta(n)\rvert\ge z_\circ(c)>0$，$z_\circ$ 不能改大（[J.5.9](appendix-j-s05-s09-klein64-flat-neighborhood.md#sec-klein64-flat-neighborhood) 结论三）。没有证明的是：$2\sqrt3-3\le c\le\tfrac12$ 时顶点族之外哪些态的下极限为正。各族已知为正的有（$c>\tfrac12$ 的几条另给出那一族自己的界）：在一个顶点标架上对角、最大本征值单重的态（几乎必然；$\mathfrak p_0\ge x_+$ 时对每一条门序列；[J.5.3](appendix-j-s05-s03-klein64-closed-families.md#sec-klein64-closed-families)「顶点标架族」第 4 条与结论 5 第 3 条，再用 J.5.9 结论五里的 $\lvert\zeta\rvert\ge\sqrt3\,\mathfrak p$），$\tfrac12<c<1$ 时根标架正区的态与 $0.55\le c<1$ 时十二个区域 $U$ 里的态（对每一条门序列，「根标架旁的同步」第 2 条；正区的态离平谱的显式的界见 [J.5.8](appendix-j-s05-s08-klein64-root-low-retention.md#sec-klein64-root-low-retention)「分界到 $\tfrac12$」第 4 条），$c\ge c_1$ 时最大本征值大于 $\hat\lambda_-$ 的态（对每一条门序列，「从顶点到根的通道」第 7 条），以及 $\tfrac12<c<1$ 时 J.5.3「量子比特族」一节第 5 条的量子比特族（下极限几乎必然是 $x_*$；$0<c\le\tfrac12$ 时为零）。三行都不为零不足以使下极限为正：根标架正区的态三行都不为零，$2\sqrt3-3\le c\le\tfrac12$ 时下极限却几乎必然为零（J.5.8「分界到 $\tfrac12$」第 2 条）。另一件没有证明的是分界处不只支在一行上、也不在根标架正区里的态长时间的分布（根标架正区在分界处有平稳概率，J.5.8「恰在分界处：正区上仍有平稳概率」）；只支在一行上的态（顶点族与平面族都是）在分界处离开平谱任何固定距离的拍所占的份额几乎必然趋于零（其中最大本征值单重的几乎必然又无穷多次任意接近纯态，J.5.9 结论八第 5 条），距离小于 $\sqrt3$ 时顶点族里这样的拍数的期望是 $\sqrt N$ 的量级（J.5.9 结论八；根标架上的平面族另见 J.5.5「保留率低于 0.55 时的根标架」第 5 条）。数值迹象（`NUM`，对数域迭代，各四十万拍）：$c=2^{-3/2}$ 时随机的三行都不为零的态后半段 $\lvert\zeta\rvert$ 不低于约 $0.04$（六个从 $10^{-6}$ 出发的随机初态），与已证的下极限为零（结论 4 第 4 条 (i)）一致，只说明四十万拍内没有见到它们回到平谱附近。
- $c>2^{-3/2}$ 时长时间的分布。已经证明的是：$2^{-3/2}<c<1$ 时根标架正区上存在平稳概率，到三足与到平谱的尾有幂次上界，$c<\tfrac12$ 时到三足的尾另有幂次下界（[J.5.8](appendix-j-s05-s08-klein64-root-low-retention.md#sec-klein64-root-low-retention)）；$\tfrac12<c<1$ 时根标架正区里的态三个比的最大值的上极限不超过 $r_*$；$0.55\le c<1$ 时正区里与十二个区域 $U$ 里的态的同步、三行横向指数相等且为负、几乎必然吸引一个邻域（「根标架旁的同步」），它们的三个比贴近的康托集（[J.5.4](appendix-j-s05-s04-klein64-root-limit-set.md#sec-klein64-root-limit-set)），以及每个单叶的态几乎必然的二分（[J.5.5](appendix-j-s05-s05-klein64-root-basin.md#sec-klein64-root-basin)「二分」）；$0.5001\le c<0.55$ 时从正区出发的态几乎必然的同步（J.5.5「保留率低于 0.55 时的根标架」第 3 条，计算机辅助的证明）；每条根线的锥对每一条门序列不变，并约束态能趋于哪一个根标架（「根的锥」）；$2^{-3/2}<c<1$ 时大六边形族的四个开卦限里都有平稳概率，到卦限边界的尾有幂次上界，两正一负型里最大本征向量几乎必然无穷多次任意接近开弧的两端（[J.5.10](appendix-j-s05-s10-klein64-great-hexagon-long-time.md#sec-klein64-great-hexagon-long-time)）。没有证明的是：$\eta$ 不小时，一般的单叶的态是否几乎必然趋于某个根标架（$\eta$ 不超过一个没有估计的 $\eta_{**}$ 时，[J.5.2](appendix-j-s05-s02-klein64-slow-diffusion.md#sec-klein64-mixed-initial-states) 证明了勒贝格几乎所有的单叶初态都是如此）；它分成的两步各自只在「根的锥」第 10 条列出的情形下证明了，其余只有浮点检验。这个命题不能对一切态成立：四十八个公共面上不是平谱的态几乎必然不趋于任何根标架（「根的锥」第 8 条），$0.55\le c<1$ 时 $83$ 个线性族里的态也不最终留在根标架旁（「根的锥」第 10 条），所以要证的是对勒贝格几乎所有的单叶初态的命题；永不到达集里还有什么，见 J.5.5「尚未证明的部分」；面与棱上的态长时间怎样只有浮点检验（$\eta\to0$ 的极限见 [J.5.2](appendix-j-s05-s02-klein64-slow-diffusion.md#sec-klein64-slow-diffusion)），面的法向指数（线性化）只在平谱、中心块、角与片上证明为正，轨道不趋于这些块只在中心块与片（含角、负顶点线与平谱）旁、对 $\mathcal A_r$（更一般地 $\mathcal A_r^{(k')}$，「根的锥」）里法向分量为正的态证明了，并且不排除反复回到这些块旁（[J.5.11](appendix-j-s05-s11-klein64-common-face.md#sec-klein64-common-face)）。另外没有证明的是：$2^{-3/2}<c<0.5001$ 时的同步与每一行各自的指数（$2^{-3/2}<c<\tfrac12$ 时根标架正区上已有弱同步，J.5.8），大六边形族各卦限里的平稳概率是否唯一与尾的精确指数（J.5.10），根标架正区上的平稳概率是否唯一（$0.5001\le c<0.55$ 时唯一由 J.5.5「保留率低于 0.55 时的根标架」第 3 条给出），$0.5001\le c<0.55$ 时对每一条门序列的同步与吸引邻域（级数界在 $0.51\le c<0.55$ 时成立，但那里没有数值意义）；J.5.4 的压缩（$c$ 大于约 $0.5323$）不给出轨道的同步，极限集的维数等见那里的最后一节；爬升高度的尾的精确渐近（[J.5.1](appendix-j-s05-s01-klein64-channel-random-walk.md#sec-klein64-channel-walk) 对从 $[0,r_*]^3$ 出发的底轨道、$0.55\le c<1$ 时证明了爬升超过 $K$ 倍的概率在 $K^{-\kappa_\circ}$ 的两个常数倍之间，$\kappa_\circ=\tfrac15+\tfrac1{500}\eta+O(\eta^2)$ 的定义见那里；渐近常数只有浮点检验，$c<0.55$ 时没有结论）。顶点族线性化的横向失稳在 $0.6\le c<1$ 时已经证明（「顶点族的横向」），[J.5.6](appendix-j-s05-s06-klein64-vertex-family.md#sec-klein64-vertex-family) 推到整个 $2^{-3/2}<c<1$（正锥里的横向初值；$c<2\sqrt3-3$ 时下界不显式，没有两侧界）；顶点族的增长率与 $\gamma_c$ 谁大，$\eta$ 足够小时已经定出（$\gamma_c$ 较大，差是 $\tfrac1{256}\eta^4+O(\eta^5)$），$\eta$ 不小时只有数值；顶点标架上其余的态的横向只在 $c>c_{\mathrm G}\approx0.5852$ 时证明（J.5.6）。由线性化的失稳到“扰动之后的轨道离开顶点族的邻域”，只对通道里区域 $\mathcal R$ 的态、$c>c_2$ 时证明了（「从顶点到根的通道」第 8 条）；通道之外的态若趋于某个根标架，趋于哪一个已由锥定出，是否趋于，除 $\eta\le\eta_*$ 时镜面之外的纯态（J.5.2）外只有浮点检验。纯度引理的门槛 $c_1$ 只来自一个简单的界：有纯度门槛的 $c$ 恰是 $\tfrac12<c\le1$（J.5.6「纯度门槛的下界」与 J.5.9 结论六），给定 $\lambda_{\mathrm a}$ 时最好的 $\lambda_{\mathrm b}$ 没有求出；顶点族极化的平稳分布（$2\sqrt3-3\le c<1$）唯一、无原子、奇异、维数为零，没有封闭式（J.5.6）。
- 带跨叶相干、领先不够（第 3 条的三个充分条件都不满足）的态谁胜出仍没有一般的证明；最好的领先常数夹在 [J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant) 的上下界之间：$c\to0$ 时 $r_{\mathrm{best}}(c)=4+\tfrac{75}{32}c^2+\tfrac{39975}{8192}c^4+\tfrac{225}{64}c^5+O(c^6)$，$c=0.3$ 时 $4.2623\le r_{\mathrm{best}}(c)\le4.30537$，$c\to1^-$ 时它是 $19-24(1-c)\log_2\tfrac1{1-c}+O(1-c)$（[J.5.15](appendix-j-s05-s15-klein64-rate-near-one.md#sec-klein64-rate-near-one)），对每个 $0<c<1$ 有 $r_{\mathrm{best}}(c)<19$，但在固定的 $c$ 上两端仍可以差得远，例如 $c=0.9$ 时 $11.9059\le r_{\mathrm{best}}(c)\le16.7222$；精确值只有猜想（等于一个对称的五槽族的临界比）。$2^{-3/2}<c<1$ 时，已经证明勒贝格几乎所有的初态几乎必然不落到平谱的一叶（结论 8 第 6 条），逐个的态是否如此（$\mathcal M$ 之外、带跨叶相干的态是否几乎必然不落到平谱的一叶）没有证明：由结论 8 第 7 条，这样的态要落到平谱的一叶，跨叶块必须渐近正比于正交矩阵，证明卡在这一情形的高阶；$c=2^{-3/2}$ 时带跨叶相干的态没有讨论。$\tfrac12<c<1$ 时，换叶对称类（在 $U_Q$ 的共轭下不变的态）里 $\mathcal M$ 之外的态，对每一条门序列勒贝格几乎所有、对随机门每一个都几乎必然，不趋于 $O=\pm Q_n^{\!\top}$ 的那一对闭合帧（$Q_n$ 是第 $n$ 拍的态所在的类；[J.5.14](appendix-j-s05-s14-klein64-swap-symmetric-class.md#sec-klein64-swap-symmetric-class)）；它们是否趋于族中其余的成员（$OQ_n$ 有一、二或三个负本征值），以及类之外、带跨叶相干而永远等权的态是否趋于这一族，没有证明。类里至少有一族显式的、勒贝格零测的态（两块都在同一个根标架上对角，在 $\mathcal M$ 之外、带跨叶相干），在 $c=\tfrac45$ 时对每一条门序列都不趋于这一族闭合帧的任何成员（J.5.14，计算机辅助的证明）；一般的类里的态只有数值。$2^{-3/2}<c\le\tfrac12$ 时 $\mathcal M$ 之外不是 $I_8/8$ 的态是否会趋于 $I_8/8$ 也没有证明；在换叶对称类里，$2^{-3/2}<c<\tfrac12$ 时 $I_8/8$ 是鞍点（九个正指数、十个负指数），类里勒贝格几乎所有的态几乎必然不趋于它只有证明梗概，数值上对固定的门序列可以找到 $\mathcal M$ 之外、长时间贴近 $I_8/8$ 的类里的初态（J.5.14）。没有跨叶相干时，已知不分胜负的初始权重之比至多可数个（结论 7 第 6 条）；不分胜负的态（有无跨叶相干）的完整分类没有证明，猜想是：恰为结论 7 第 5 条与结论 8 第 3 条里那些对称的族，再并上 $\mathcal M$ 里两叶等权的态。
- 只留一半标签的读法，以及一半标签的每一格都是一组或整个 $S$ 的乘积型读法，已经归结为丢掉标签（结论 9）。任意一种部分读法都可以写成一拍；[J.5.7](appendix-j-s05-s07-klein64-partial-readings.md#sec-klein64-partial-readings) 把“归结为丢掉标签”分成三层（每一拍都与丢掉标签的一拍相同；第一拍就抹掉叶内的结构；从第二拍起逐拍相同），各给出充要条件。那里没有证明的有两件：叶内平均不为零、又不满足第三层条件的读法的归宿；网格读法里不满足第三层条件的读法，在各自至多两个例外的 $c$ 上是否仍不满足它。按拍的完全分类也没有给出（J.5.7「尚未证明的部分」）。
