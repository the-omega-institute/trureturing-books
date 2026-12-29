# 八分球路径的分段时钟与素数读数

<a id="ou-octant-corner-projection-orders"></a>

**沿同一角胞细分时的两种投影（MODEL / ARGUED）。** 在 [G.11 的等腿球面直角](appendix-a-two-shape-tangent-clocks.md#ou-shape-isotropic-speed-transport)上，按[本原整数边和的细分规则](ch15-s05-s02-prime-octant-records.md)反复保留 $e_2$ 角胞。每层给另外两根本原射线各加一个 $e_2$。深度 $L$ 的射线是 $(1,L,0)$ 和 $(0,L,1)$，单位化得起点 $A$ 和终点 $C$。两腿的角长 $\epsilon$ 满足 $\cot\epsilon=L$。令 $H=1+L^2$、$D=1+2L^2$，起点取指向拐点的单位切向量 $v=(-L,1,0)/\sqrt H$。

在共同标架中，圆球面的列维–奇维塔输运沿 $A\to e_2\to C$ 给出 $B=-e_1$，沿直达短弧给出 $T=v-\frac{v\cdot C}{1+A\cdot C}(A+C)=(-2LH,1,-L)/(\sqrt H D)$。两路均把径向方向 $A$ 送到 $C$。由经典 RH [@thm-ou-ch03-imported-rh] 和凯莱单位圆判据 [@thm-ou-ch03-fejer-gap]，非平凡零点 $\rho$ 的相位 $z=(\rho-1)/\rho=a+ib$ 具有单位模。用 $aA+bv$ 作共同初态。两路和各深度采用同一组归一化零点权重，计入重数且正负纵坐标配对等权。于是 $ab$ 的均值为零，共同的径向项在差值中消去，切向平方差只乘上 $W=\mathbb E[b^2]>0$。

投影到 $e_1$，折行减直达恰为 $W/D^2$。投影到 $(e_1+e_3)/\sqrt2$，直达减折行为 $W(D^2-2)/(2HD^2)$。第二项还保留第一和第三坐标的交叉乘积。深度 $L=3$ 时两差依次为 $W/361$ 与 $359W/7220$。取首个正零点和其共轭零点等权，NUM 算例给出约 $1.3830\times10^{-5}$ 和 $2.4825\times10^{-4}$。

固定 $W$ 时，两个对比度依次按 $L^{-4}$ 与 $L^{-2}$ 衰减。逐层等角二分时，以 $\cot(\pi/2^{L+1})$ 代入同一几何系数，两个阶数变为 $16^{-L}$ 与 $4^{-L}$。若每份报告可分别带至多 $\varepsilon$ 的绝对误差，两条标量预测的差模超过 $2\varepsilon$ 时才保证区分。[输运公式与有理数复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7356623284)

<a id="ou-octant-gram-clock-splice"></a>

**三级子胞成为新根时，两段读钟何时等于一次直读？**  `MODEL / ARGUED` 在三对夹角均为锐角的有理射线 $A,B,C$ 上，用同一台钟 $s(X,Y)=-g\log\cos\angle(X,Y)$，$g>0$。在 $B$ 重新起算，分段总数减直读恰为 $g\log H$，其中
$$
  H=\frac{(A\cdot C)(B\cdot B)}{(A\cdot B)(B\cdot C)}.
$$
[§30.10](https://github.com/the-omega-institute/trureturing-books/blob/a649d8cc7c5cd35968a34542256dc94e3d2b897a/books/quantum-geometry/zh/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md) 的重置将局部层数归零，原球夹角须用继承的 $M^{\mathsf T}M$ 计算。按实验室原列序，以每个子三角的第二顶点作 $B$，64 胞中有 **8** 胞分段读数较小、**5** 胞相等、**51** 胞较大。相等地址为 100、101、111、121、122，此时指向两端的切向量正交。113 取最小比 $162/169$，000 等四胞取最大比 $10/9$。对同一短大圆弧的内部切点，两条切向量反向，故分段读数严格较小。逐次合并多段时保留每次的比值 $H$，其乘积与合并顺序无关。

取本原整坐标，记 $V=(A\cdot B)(B\cdot C)>0$，$J=(A\cdot C)(B\cdot B)-V$。若 $J\ne0$，乘积公式给出 $|J|\ge1$，故 $|g\log H|\ge g\log(1+1/V)$。在素数 2 的校准 $g=2\log2/\log(263/256)$ 下，可以同时逼近 $\log2$ 并逐次取到这个下界。一个佩尔方程构造使观测高度 $T$ 趋于无穷时，直读的 $T(s-\log2)$ 趋于 $-\pi$，两段读数的同一量趋于 $-1273\pi/1799$。代入经典 RH 零点上的兰道公式，极限实部分别为零与严格负数。这条算术读数能区分两种计时规则。它取决于指定的对数钟、转角和谱分析方式。物理固有时及引力的对应仍需独立的动力学输入。[逐项推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7392759441)

**沿同一分支反复重置，可以直接检验线性化。** 连续 $m$ 轮选 000，按原球度量，两段钟差除以 $g$ 恰为 $w_m=\log(1+z_m)$，其中 $z_m=1/(9m^2)$。线性读数 $z_m$ 每次都偏高，其余项 $r_m=z_m-w_m$ 夹在 $z_m^2/[2(1+z_m)]$ 与 $z_m^2/2$ 之间。以冯·曼戈尔特权 $\Lambda(m)$ 求 $m>x$ 的尾和，冻结的经典 RH 给出 $w_m$ 尾和主项 $1/(9x)$，而 $r_m$ 尾和主项为 $1/(486x^3)$。误差依次为 $O(x^{-3/2}\log^2(2x))$ 和 $O(x^{-7/2}\log^2(2x))$。反过来，任一尾和扣去相应主项，只要能在全部充分大的 $x$ 上给出这个量级的一侧界，补偿后即为单侧非负，兰道实奇点定理便回收到临界线约束。[八分球素数记录中的单侧论证](ch15-s05-s02-prime-octant-records.md)

逐一累加至 $10^6$ 的素数幂，再用舍恩费尔德界包住无穷尾部，得到误差尾和与其主项 $1/(486x^3)$ 的比值。在 $x=523$，比值落在 $(0.95748604,0.95748606)$。在 $x=5000$，它落在 $(1.0000395,1.0000399)$。每项线性化误差都为正，扣主项后的尾和在这两个截点异号。

[§38.18 的双侧旋子门](https://github.com/the-omega-institute/trureturing-books/blob/a649d8cc7c5cd35968a34542256dc94e3d2b897a/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)给出一个可以实际整除的观测切面例子。对子胞 300 的三个本原纯虚顶点都施以内卦 $(-,-,-)$、外卦 $(-,-,+)$，三个输出均通过模四检验。观察者把切面一起旋转，保留 $H=14/13$。若观察者继续使用原纯虚切面，投影回去恰得 $H=1$，同一门的输出于是给出相等的分段与直读钟数。

<a id="ou-octant-inherited-turns"></a>

**下一轮看见相同的地址，能否恢复上一轮的钟差？**  `MODEL / ARGUED` 延用[两段读钟的格拉姆比](#ou-octant-gram-clock-splice) $H$，以 $g\log H$ 记录分段读数减直读。固定 §30.10 的原始列序，对前后各一个完整四拍字逐一复算。下表按旧符号分行、新符号分列，覆盖全部 $64^2$ 条路径。

| 前一轮 | 后一轮负 | 后一轮零 | 后一轮正 |
| --- | ---: | ---: | ---: |
| 负 | 268 | 2 | 242 |
| 零 | 177 | 13 | 130 |
| 正 | 428 | 8 | 2828 |

重复选择中间角胞字 `111` 可保留任意久的历史差异。设原来的三个顶点为 $A,B,C$，记 $a=A\cdot B$、$c=C\cdot B$、$n=B\cdot B$、$J=n(A\cdot C)-ac$。再走 $m$ 个 `111` 后，$H_m=1+J/[(a+3mn)(c+3mn)]$。以 011、111、131 起步分别保留正、零、负三种结果，即使此后的地址完全一样。对 64 个候选起点，已知整数 $m\ge1$ 时，一次精确的 $H_m$ 可区分全部 30 类钟差曲线。最相近两类的对数钟差间距渐近为 $g/(6534m^3)$。对每个 $J\ne0$ 的起点，令 $D=J/(9n^2)$，线性化误差 $H_m-1-\log H_m$ 为正。把冻结的经典 RH 用于 Schoenfeld 的切比雪夫函数估计，再作分部求和，得到冯·曼戈尔特加权尾和的主项 $D^2/(6x^3)$，误差为 $O(x^{-7/2}\log^2(2x))$。

再给观察者一条固定在 $\log2$ 的参考臂。以 $g=2\log2/\log(263/256)$ 比较两个时延 $\log2+g\log H_m$ 与 $\log2$ 在高度 $T$ 的零点正弦和，均除以 $T$，再作差。在 $T/m^2$ 趋于正的有限常数的模型中，约 $19.7576960211$ 的比例给出三种符号类别间最大的最小极限间距，其一半约为 **0.00276237549616**，对应作差后读数可容许的加性噪声。对相同比例向下取整，以有限零点实际复算，$m=3,T=177$ 时 67 个正零点已使全部 64 胞符合极限判号。$m=4,T=316$ 时，148 个正零点却使 003、223、331 三胞判号反转。局部层数、保留的初始度量及有限谱截点各自影响观测。[逐项推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7393745668)

参考臂也可在同一初始子胞内制备。保留第二顶点作为枢轴，沿包含目标的邻边取原生中项细分，只在完整四拍结束时读取下端点。选择最先使时延低于 $\log2$ 且误差小于 $1/(16T^2)$ 的边，同深时按顶点序取第一条。$T=177$ 时各胞另用 5 至 20 轮，仍全部判对，作差后加性噪声半径约为 $0.000266016334347$。$T=316$ 时另用 5 至 21 轮，仍是同三个地址反转。此读法要求观察者保留原枢轴，并能从同一个初始子胞分别制备参考路径与受测路径。

<a id="ou-octant-exact-prime-path"></a>

**观察者能在同一条有理轨迹上取得精确的素数 2 时延吗？**  `MODEL / ARGUED` 用[中角重置的对数钟](#ou-octant-inherited-turns) $s=-g\log\cos\theta$。设从本原整射线 $A$ 到 $C$ 的有限路径由锐角有理步组成，各步重新计时，总读数为 $S$。路径各段的余弦相乘时，每个内部顶点的范数出现两次。因此 $e^{-S/g}=p/(q\sqrt M)$，其中 $M=\lVert A\rVert^2\lVert C\rVert^2$，$p/q$ 是正的既约有理数。在原增益 $g=2\log2/\log(263/256)$ 下，$S=\log2$ 要求 $263M$ 为完全平方。对 64 个初始胞中任意一个，再走任意轮 `111`，取其第一、第三顶点作端点，乘积公式和有限剩余类检验排除了这个平方条件。只要 $263M$ 非平方，便有 $|S-\log2|\ge g/(526Mq^2)$。

换一段较早的历史就能精确取到目标。路径 `000-120-111` 的两个外顶点是 $A=(67,14,7)$ 和 $C=(73,15,8)$。经由原生顶点 $B=(17095,4799,202)$ 走两段，其有限制备地址为 `000-110-000-030-000-000-212-000-022` 的第三列。整数点积给出 $(A\cdot B)(B\cdot C)/(B\cdot B)=5088$，而 $\sqrt M=318\sqrt{263}$，故两段读数恰好相加为 $\log 2$。这个中间点位于保留的祖先胞 `0001`。继续把它限制在 `00012` 内，连实数方向所能达到的最小商也升至 $195003/38>5088$，这个两段校准随即失效。

若只能在当前子胞移动，允许往返并记住起点，则可以在一次行程中制备近似参考。先在当前胞内沿边往返补足已知的直读时延，再经过中间顶点到达同一终点。比较时给直读与分段读数加上同一段行程的时延。以 $1/(16T^2)$ 为校准误差上限，在 $T=177$ 的 64 个实例中，前缀用了 2 至 194 段，选取最后一个有理转向点另用了 2 至 92 轮四拍。67 个正零点的作差正弦读数全部判对，容许的加性噪声半径约为 $0.000264968287714$。在 $T=316$ 时需要 4 至 330 段及 3 至 357 轮，反转地址仍为 003、223、331。此处显式赋予观察者往返、保留起点和读取带符号谱的能力。物理时钟或给定的 FRACTRAN 指令表能否实现这些操作，仍需另行验证。[推导与整数复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7394104974)

<a id="ou-octant-quantum-prototile"></a>

**基础量子时空原胞能否读出一条圆弧路径？**　`MODEL / ARGUED` 给 §30.12 的八个卦限槽选一组振幅。令 $q=(w,x,y,z)\ne0$，矩阵 $H$ 的八行取遍 $(1,\epsilon_1,\epsilon_2,\epsilon_3)$，其中 $\epsilon_i=\pm1$。定义 $P(q)=(Hq)(Hq)^\mathsf T/(8\,q^\mathsf Tq)$。八个符号相加给出 $H^\mathsf TH=8I_4$，所以 $P(-q)=P(q)$，且 $\operatorname{Tr}(P(q)P(r))=\kappa(q,r)$。这把有理射影保真度原样写入 §38.18 的八个符号标签。它只使用四维列空间。对一条路径逐段作秩一投影、记录每次都通过的联合概率，即得各段保真度的乘积。

取同一起点 $q_0=(1,0,0,0)$、中间射线 $q_1=(1,1,0,0)$ 和终点 $q_2=(0,1,0,0)$。直测终点的概率是 $0$。在中间检验 $P(q_1)$，先通过再命中终点的联合概率是 $1/4$。若作同一个二值测量后忽略中间记录，两种结果都贡献 $1/4$，终点概率变成 $1/2$。若改按八个卦限槽彻底捏合并忽略槽号，终点概率为 $1/8$。起点和终点的八个布居均为 $1/8$，完整的两个投影却正交。这给出了“同一原胞、不同观测切面”的可区分实验。

同一原胞在两个完整观测基下还有一条约束。令 $\mathcal P_{\rm oct}$ 和 $\mathcal P_{\rm W}$ 分别为八卦限槽基和完整沃尔什基彻底捏合后的纯度。对上述编码中的每个纯态，都有 $8\mathcal P_{\rm oct}+2\mathcal P_{\rm W}=3$。例如 $q_0$ 在两基下的纯度分别是 $1/8$ 和 $1$，$q_1$ 则是 $1/4$ 和 $1/2$。同一条射线给两位观察者的纯度可不同，两种读数之间仍保留确定的线性关系。

在地址 000-120-111 的闭胞内，固定外顶点 $A=(67,14,7), C=(73,15,8)$，以 $w=0$ 嵌入上述算符。沿短大圆弧逐段计时 $s=-g\log\cos\theta$，其中 $g=2\log 2/\log(263/256)$。在这个标定下，累计时延恰为 $\log 2$ 对应全程通过概率 **256/263**。648 段实数路径的最大时延仍低于目标。先从 $A$ 到 $C$，再从 $C$ 经 324 个不同的胞内有理点各往返一次，恰以 649 段达到目标。所有转向点均可用本胞后续有限地址的体对角读出 $[1:1:1]$ 制备。这个结论允许观察者保留端点并返回。地址制备与实际走过的圆弧分别计数。若额外用同一通过率控制等权种子的非选择性去相干，则八个布居各为 $1/8$，非对角元各为 $32/263$，纯度为 $527921/553352$。这个通道选择与逐段筛选的联合概率有不同的观测含义。[整数路径、算符与下界复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7394947306)

<a id="ou-angular-prime-jump"></a>

**同一根射线的前后两次观测能留下怎样的算术信号？** 在根三角形 $x+y+z=1$ 的非负部分按面积均匀取一点。沿射线连续读四个角向数字，中央子胞记作 $3$。前三位组成地址 $g\in\{0,\ldots,63\}$，第四位为 $h\in\{0,1,2,3\}$。记联合面积为 $J_{gh}$，行、列边际分别为 $p_g,p'_h$。与连续读同一射线比较的实验分别独立抽取这两个边际。两种实验使用同一张四位查找表，十个输出依次取相位 $1,-1,i,-i,(3+4i)/5,(3-4i)/5,(-3+4i)/5,(-3-4i)/5,(-4+3i)/5,(-4-3i)/5$。复算使用来源中的中央末位表 `rows`。令 $ab=a+b$、$bc=b+c$、$ca=c+a$，四个子胞依次为 $(a,ab,ca),(ab,b,bc),(ca,bc,c),(bc,ca,ab)$。按行展平后，索引 $4g+h$ 给出相位标签，将对应相位记为 $z_{gh}$。[四位查找表和中央子胞编号](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7435940303)

书中经典黎曼猜想定理 [@thm-ou-ch03-imported-rh] 将每个非平凡零点写成 $1/2+i\gamma$。取其带符号纵坐标 $\gamma$。按重数，对每次出现的 $\gamma$ 赋予概率 $1/[Z(1+\gamma^2)]$，其中 $Z=\xi'(3/2)/\xi(3/2)>0$。每次试验都独立于角向地址抽一次 $\Gamma$，全次试验共用这个读数，记 $F(t)=\mathbb E e^{it\Gamma}$。

::: {.proposition #prop-ou-angular-prime-jump title="素数幂处的斜率跳跃区分两种角向观测" lean="D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/AngularFourthTable.same_marginals D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/AngularFourthMoment.actual_fourth_moments D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/AngularFourthMoment.actual_prime_power_jump D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/AngularForwardDiscrimination.actual_optimal_forward_discrimination"}
在同一射线和独立抽取边际的实验中，复相位 $z_{gh}e^{it\Gamma}$ 的四阶矩分别为 $0$ 和 $LF(4t)$，其中

$$
L=-\frac{221140365143}{6575631562500}-i\frac{92140796161}{17177160000000}.
$$

对于素数幂 $m>1$，在 $t=(\log m)/4$ 处，四阶矩右导数减左导数分别等于 $0$ 和 $4L\Lambda(m)/(Z\sqrt m)$，其中 $\Lambda$ 是冯·曼戈尔特函数。再乘一次试验共享的独立均匀四分之一圈相位 $i^K$，令 $z=i^K z_{gh}e^{it\Gamma}$。对于等先验的两种制备，三次以内正向查询 $\operatorname{diag}(1,z)$ 的最优判别成功率为 $1/2$，四次查询则为 $1/2+|LF(4t)|/4$。该上界适用于在每个单位相位下输出都归一化的有限维电路。查询间允许使用有限维辅助系统和与相位无关的等距操作。
:::

::: {.proof #pf-ou-angular-prime-jump}
若子胞三根整数顶点列为 $a,b,c$，每列除以自己的坐标和便落在根平面上。以子胞和整个根三角形分别为底、以原点为顶点的两个锥体同高。子胞占整个根三角形的面积比 $J_{gh}$ 因而是 $|\det(a,b,c)|/[(\boldsymbol1^\top a)(\boldsymbol1^\top b)(\boldsymbol1^\top c)]$。按四位表合计 $256$ 项，得到 $p'_0=p'_1=p'_2=15187119361/57715257600$、$p'_3=4051299839/19238419200$。用 $J_{gh}$ 加权求和 $z_{gh}^4$ 得零，改用 $p_gp'_h$ 则得 $L$。独立零点钟贡献因子 $F(4t)$。对宽度一的配对零点显式公式，在正素数幂位置的斜率跳跃为 $\Lambda(m)/(Z\sqrt m)$，自变量乘四再给出因子四。[显式公式与跳跃](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) [整数面积、相位矩和区间复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7435940303) 以下冻结检验给出保留联合分布及重抽分布的精确四阶矩、单位总质量和非负性；不将上列单独的列边际分数作为公开冻结定理。[保留矩](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/AngularFourthTable.held_fourth) · [重抽矩](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/AngularFourthTable.shuffled_fourth) · [保留总质量](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/AngularFourthTable.held_total) · [重抽总质量](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/AngularFourthTable.shuffled_total) · [保留非负性](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/AngularFourthTable.held_nonnegative) · [重抽非负性](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/AngularFourthTable.shuffled_nonnegative)。

掩码使两种制备的一至三阶矩均为零，保留四阶矩。经 $q$ 次正向查询，给定 $z$ 的纯化输出可写成 $\sum_{j=0}^q z^j v_j$。当 $q\le3$ 时平均密度矩阵逐项相等。当 $q=4$ 时，对所有单位相位展开归一化条件得到 $\sum_j\|v_j\|^2=1$ 与 $\langle v_0,v_4\rangle=0$。两个平均态只在首末项的交叉项上有差异，差的迹范数为 $2|LF(4t)|\|v_0\|\|v_4\|\le |LF(4t)|$。对四位态 $(|0000\rangle+|1111\rangle)/\sqrt2$ 的每一位各查询一次即取到等号，再用等先验的最优二元判别公式。 非负且总质量为一的有理胞表产生支撑于单位相位的概率测度，其四阶矩等于所述观测。对至多四次调用的归一化电路，多项式系数平方范数的总和为一；少于四次调用时掩码判别成功率恰为二分之一。冻结最优值由物理双臂四次调用电路达到，上述并行四比特是这里单独描述的显式实现。[概率律](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/AngularFourthMoment.probability_law) · [单位相位](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/AngularFourthMoment.unit_law) · [四阶矩律](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/AngularFourthMoment.fourth_moment_law) · [归一化系数](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/AngularForwardDiscrimination.normalized_coefficients) · [短电路](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/AngularForwardDiscrimination.normalized_short_circuit) · [物理取等](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/AngularForwardDiscrimination.physical_attainment)。
:::

例如 $m=2$ 时，独立抽取边际的实验给出实部跳跃约 $-1.42909712$，$m=4$ 时为前者的 $1/\sqrt2$。该数值对应带符号的矩。固定的正增益同比缩放两个跳跃，可微且导数连续的加性背景在斜率差中抵消。这里测量的是两次角向读取的相关性，要把测量同引力钟速联系起来，还需要给出时钟与路径的物理耦合。

<a id="ou-angular-clock-mixture"></a>

**同一个角向信号能否分清“共用零点”“使用其共轭”和“另抽零点”？** 使用[四位角向查找表](ch15-s05-s02-prime-octant-records.md#ou-nested-phase-address)，用同一条射线分别在原坐标和循环坐标 $(y,z,x)$ 下读出 $z_0,z_3$。两种制备都在第四层角向子胞的内部抽取射线，边界的概率为零。两种制备的 $256$ 个胞概率相差 $\epsilon W$。$W$ 仅在地址 $51,55,59$ 的三行分别取 $(0,1,-1,0),(-1,0,1,0),(1,-1,0,0)$，四列按末位排序。取非零 $\epsilon$ 使两表都非负。使用共用相位基准，逐项相加给出 $\mathbb E(z_0\overline{z_3})$ 的增量 $i\delta$，其中 $\delta=16\epsilon/5$。[六个胞的相位值与符号](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7436566197) [共用相位基准相消](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/ClockMixture.spatial_reference_cancels) · [精确六格空间对比](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/ClockMixture.spatial_contrast)。

沿用[宽度一的零点钟](#ou-angular-prime-jump)。书中经典 RH 定理 [@thm-ou-ch03-imported-rh] 给出临界线上的带符号纵坐标，制备按重数赋予每次出现概率 $1/[Z(1+\gamma^2)]$。记 $F(t)=\mathbb E e^{it\Gamma}$。两种角向制备均先以固定概率 $d,c,r$ 独立于角向地址选择钟分支，其中 $r=1-d-c$。在每个正概率分支内，独立于角向地址，从上述完整带符号零点律抽取 $\Gamma_1$。直接分支令 $\Gamma_2=\Gamma_1$，共轭分支令 $\Gamma_2=-\Gamma_1$，重抽分支从同一分布再独立抽取 $\Gamma_2$，允许偶然重合或互为相反数。带符号延迟 $(u,v)$ 在相对相位中引入因子 $e^{iu\Gamma_1-iv\Gamma_2}$。 [带标签概率律归一化](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/ClockBranchLaw.labelled_law_normalized) · [精确分支特征函数](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/ClockBranchLaw.branch_characteristic) · [实特征函数正交分量](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/ClockBranchLaw.branch_quadrature)。

::: {.proposition #prop-ou-angular-clock-mixture title="从素数 2 的斜率跳跃或六个有限读数辨认三种零点钟制备" lean="D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/ClockMixture.actual_detector_jumps D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/ClockMixture.actual_finite_identification D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/ClockMixture.actual_six_readings_robust D5/S3/Weil/Mertens/IntegratedExplicit/PoissonTrace/WidthOneCalibration.actual_calibration_intervals D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/ClockBranchLaw.labelled_branch_laws D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/ClockBranchLaw.labelled_first_draw"}
记 $t_*=(\log 2)/3$。测两种角向制备在虚部读数上的均值之差。沿 $(3t,0),(t,2t),(t,-2t)$ 三种设置，其读数在 $t_*$ 处的右导数减左导数之比为 $1:c:d$。三条曲线可共用在该点非零的连续可微增益，各自可有连续可微的加性背景。

若六种设置共用一个固定的非零增益，且每一设置的加性偏置在两种角向制备间相同，在 $(0,0),(t_*,0),(2t_*,0),(3t_*,0),(t_*,2t_*),(t_*,-2t_*)$ 的六个总体均值差也唯一确定 $d,c,r$。每个均值差的绝对误差若不超过真实零延迟均值差绝对值的 $10^{-4}$，则下述反演给出的 $d,c$ 绝对误差均小于 $0.00267$，$r$ 的绝对误差小于 $0.00175$。
:::

::: {.proof #pf-ou-angular-clock-mixture}
由钟与几何独立，且 $F$ 为实偶函数，增益取一时的虚部均值差为

$$
 A(u,v)=\delta\,[dF(u-v)+cF(u+v)+rF(u)F(v)].
$$

配对零点显式公式给出 $F'$ 在 $\log 2$ 的跳跃 $J=\log 2/(Z\sqrt2)$，而 $F$ 在 $(0,\log 2)$ 光滑。在 $t_*$ 处，只有 $3t$ 碰到素数幂位置。三次跳跃分别为 $3\delta J,3\delta cJ,3\delta dJ$。乘以共同增益只将三者同乘该点的增益值，连续可微背景没有导数跳跃。[显式公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) [分支符号和跳跃复算](https://github.com/the-omega-institute/trureturing-requests/issues/1604#issuecomment-7436643637)

有限读数除以零延迟读数后，三个单端设置分别给出 $x=F(t_*),y=F(2t_*),z=F(3t_*)$。归一化的两种双端读数为 $u_+=dx+cz+rxy,\ u_-=dz+cx+rxy$。相减与相加给出 [非零分母下的有限读数代数反演](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/ClockMixture.finite_reconstruction)。

$$
 d-c=\frac{u_- -u_+}{z-x},\qquad d+c=\frac{u_++u_--2xy}{x+z-2xy}.
$$

用前一万个正纵坐标及其 $3\cdot10^{-9}$ 误差界，对各共轭对的权重与余弦做区间运算。由对数导数算得的总权重给出未列归一质量小于 $0.00584$，以此包住其余余弦的总贡献。得到 $|z-x|>0.225$、$|x+z-2xy|>0.458$ 且 $|x|+|y|<0.291$。令 $\eta=10^{-4},\ e=2\eta/(1-\eta)$，除以实测基准后每个归一化读数的误差至多为 $e$，乘积 $xy$ 的误差至多为 $(0.291+e)e$。将真实的 $d-c,d+c$ 分别代入实测两式，两个分子减去对应真实参数乘实测分母的绝对值均至多为 $4e$。第二式用到 $0\le d+c\le1$。两个实测分母的绝对值下界分别为 $0.225-2e$、$0.458-(2.582+2e)e$。代入半和、半差和补概率即得所述误差。这些精度条件作用在均值差上，单次测量的统计误差另计。[零点表及精度说明](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) [区间与反演误差复算](https://github.com/the-omega-institute/trureturing-requests/issues/1604#issuecomment-7436702089) 命题所引校准定理同时给出 x、y 的绝对值分别不超过 0.144、0.147。冻结的比值误差界及稳定性定理使用这两界、分母下界与所述归一化误差。[基准比值误差](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/ClockMixture.baseline_ratio_error) · [有限反演稳定性](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/ClockMixture.stability)。
:::

<a id="ou-height-dependent-angular-clock"></a>

**分支概率随零点高度变化时，双端口能读出什么？** 沿用 [@prop-ou-angular-clock-mixture] 的同射线角向双端口。两种角向制备均在第四层胞的内部取样，边界射线概率为零。对四位查表的六个带符号单元作概率扰动，使两个角向制备的 $z_0\overline{z_3}$ 均值之差为 $i\delta$，其中 $\delta\ne0$，两端口共用相位参考。钟的制备独立于几何地址。延迟 $(u,v)$ 引入相对相位因子 $e^{i(u\Gamma_1-v\Gamma_2)}$。各设置共用一个固定的非零增益，同一设置的两种角向制备共用加性偏置。取两种制备的虚部总体均值之差，再除以非零的零延迟对比值，读出标定量 $Y(u,v)$。 [角向对比的六单元构造](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7436566197)

以书中已冻结的经典黎曼猜想 [@thm-ou-ch03-imported-rh] 为输入。设 $0<\gamma_1<\gamma_2<\dots$ 为零点的不同正高度，$m_k$ 为 $\gamma_k$ 处的重数。宽度一的完整带符号零点律在 $\pm\gamma_k$ 各放一半的配对质量 $w_k=2m_k/[Z(1+\gamma_k^2)]$，其中 $Z=\xi'(3/2)/\xi(3/2)$ 为全谱归一化常数，故 $\sum_k w_k=1$。记 $\Gamma$ 为从此律所抽的纵坐标，$F(t)=\mathbb E\cos(t\Gamma)=\sum_k w_k\cos(t\gamma_k)$。

先从该完整律抽取 $\Gamma_1$。在 $|\Gamma_1|=\gamma_k$ 时，分别以 $d_k,c_k,r_k$ 的概率令第二只钟取 $\Gamma_1$、$-\Gamma_1$ 或从原完整律独立重抽。这三个概率之和为一，且只依赖高度。分支按制备方式计数，独立重抽偶然落在同一高度或同一纵坐标时仍计为重抽。记 $d=\sum_k w_kd_k$、$c=\sum_k w_kc_k$、$r=\sum_k w_kr_k$。

::: {.proposition #prop-ou-height-dependent-angular-clock title="高度依赖的零点钟制备与对角读数" status="written-proof" proof="pf-ou-height-dependent-angular-clock" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix G.8.1, Height-dependent zero-clock preparations and diagonal readouts" request="https://github.com/the-omega-institute/trureturing-requests/issues/1607"}
1. 两只钟的带符号边缘律相同，当且仅当 $r_k=r$ 对权重 $w_k$ 几乎处处成立，即在每个正质量的不同高度上成立。此时各高度可任意分配 $d_k+c_k=1-r$。
2. 在上述等边缘条件下，只在有限个实际零点共轭对的高度改变直接与共轭的分配，沿任意仿射延迟扫描只会给 $Y$ 加上有限三角多项式。故凡两侧斜率存在之处，斜率跳跃均相同，任取有限个跳跃坐标所得读数也相同。在 $r=0$ 时，改变按重数计的前 $10\,000$ 个正纵坐标所及的不同高度，可使两个制备的 $d$ 相差超过 $0.99416$。
3. 假定两只钟的带符号边缘律相同。当 $\Delta_a=1+F(2a)-2F(a)^2=2\operatorname{Var}(\cos(a\Gamma))>0$ 时，两种对角设置 $(a,a)$ 与 $(a,-a)$ 精确给出重抽率

   $$
   r=\frac{1+F(2a)-Y(a,a)-Y(a,-a)}{\Delta_a}.
   $$

   在同一等边缘条件下，取 $a=(\log 2)/3$ 时，$\Delta_a>1.0940$。令 $B(t)=Y(t/2,t/2)-rF(t/2)^2$。对任意 $T>0$，其归一化三角窗平均 $M_T=\frac{2}{T}\int_0^T (1-t/T)B(t)\,dt$ 满足

   $$
   0\le M_T-d\le c\min\!\left(1,\frac{4}{(\gamma_1T)^2}\right).
   $$

   取 $T=10$ 时，上界可取 $0.000201c$，也涵盖 $c=0$。当 $e=4/(\gamma_1T)^2<1$ 时，读数给出区间

   $$
   \max\!\left(0,\frac{M_T-e(1-r)}{1-e}\right)
   \le d\le \min(M_T,1-r).
   $$
:::

::: {.proof #pf-ou-height-dependent-angular-clock}
第二只钟保留在高度 $\gamma_k$ 的质量是 $w_k(1-r_k)$，所有重抽贡献 $rw_k$。这两部分在正负号间均分。因此两个带符号边缘律相同恰好等价于 $w_k(r-r_k)=0$ 对每个 $k$ 成立。

令 $D(t)=\sum_k w_kd_k\cos(t\gamma_k)$、$C(t)=\sum_k w_kc_k\cos(t\gamma_k)$。钟与几何独立，且两只钟的联合律在同时反号下不变，所以归一化虚部对比等于相对相位因子的实均值。在 $r_k=r$ 的条件下，按高度及分支求期望，得到

$$
Y(u,v)=D(u-v)+C(u+v)+rF(u)F(v),\qquad D+C=(1-r)F.
$$

若有限个高度的直接概率改变量为 $\Delta d_k$，共轭概率便改变量 $-\Delta d_k$。于是 $Y$ 的变化是这些高度上 $w_k\Delta d_k[\cos(\gamma_k(u-v))-\cos(\gamma_k(u+v))]$ 的有限和。代入任何仿射扫描后，此和处处解析，在跳跃位置给左右斜率加上同一个数。取 $r=0$，比较处处共轭的制备与在所选高度全部改为直接的制备。两者的 $d$ 之差是这些高度的全谱归一化质量之和，至少等于按重数计的前 $10\,000$ 个正纵坐标所贡献的配对质量。

两种对角读数相加给出 $(1-r)[1+F(2a)]+2rF(a)^2$。倍角公式给出 $\mathbb E\cos^2(a\Gamma)=[1+F(2a)]/2$，从而得到分母的方差式。标定所需的 $F$ 也可由同一仪器读出，因为 $Y(u,0)=F(u)$。在等延迟设置，扣除重抽项后有 $B(t)=d+C(t)$。

级数绝对且一致收敛，故可逐项作窗平均。积分余弦得到

$$
M_T-d=\sum_k w_kc_k
   \left(\frac{\sin(\gamma_k T/2)}{\gamma_k T/2}\right)^2 .
$$

每项非负，平方因子至多为 $\min(1,4/(\gamma_1T)^2)$。因 $c=1-r-d$，解不等式 $M_T-d\le e(1-r-d)$ 并与 $0\le d\le1-r$ 合并，即得区间。因此 $T$ 趋于无穷时，$M_T$ 收敛到 $d$。若 $c=0$，则对每个 $T>0$ 都有 $M_T=d$。

区间核算用 Odlyzko 零点表的前 $10\,000$ 个正纵坐标，每项以 $3\cdot10^{-9}$ 为半径，按重数用 $2/[Z(1+\gamma^2)]$ 作配对权。对数导数独立确定 $Z$，给出所列质量 $>0.99416$、未列质量 $<0.00584$。把未列质量作为余弦和的双侧误差加到 $F(a),F(2a)$ 的区间上，得到 $\Delta_a>1.0940$。首个正纵坐标的区间 $14.134725142\pm0.000000003$ 又给出 $4/(10\gamma_1)^2<0.000201$。这些界作用于标定后的总体读数。 [区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9db4eed870d1fdbce9e1e434148443d8c622c12b/experiments/omega-unification/written-proof-certificates/height-dependent-clock.py) · [零点表及精度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)
:::

<a id="ou-octant-matched-delay-packet-readout"></a>

**等延迟包态读数。** `MODEL` 取八分球面直达路线 $i\to k$ 与折路 $i\to j\to k$。两路均抵达 $k$，却把初切向 $k$ 分别送到 $-i$ 与 $-j$。在[尖锐 theta 提升](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge)的有限等级窗上，假设有交织的酉 $\mathrm{SU}(2)$ 作用，且含初轴环面权 $\pm1$。用 $L(L^*L)^{-1/2}$ 归一化提升。另假设能在包态的两个因子上分别相干施加相对旋转器及其逆，使两条包线的相对符号在直达时为 $r=+1$、折行时为 $r=-1$。制备两包的振幅分别为 $(1,re^{ia})/\sqrt2$ 和 $(1,e^{ib})/\sqrt2$。固定共同相位参考与正对比增益 $\kappa\le1$。奇 Bell 扇区的两个概率之差为 $\kappa r\cos(a-b)/2$。按同一符号合并偶 Bell 扇区，再增加 $\kappa r\cos(a+b)/2$，故联合包线交换观测的两种概率之差为 $\kappa r\cos a\cos b$。

对经典 RH 的全部带符号纵坐标按重数赋予正比于 $2(1-\cos(w\gamma))/(w\gamma^2)$ 的三角窗权，其中 $w=1/32$，零处权为 $w$。记归一化谱律的特征函数为 $F(s)=\mathbb E e^{is\Gamma}$。分别以概率 $p,q,1-p-q$ 取 $\Gamma'=\Gamma$、$\Gamma'=-\Gamma$ 或独立重抽。当两延迟相同，即 $a=s\Gamma,b=s\Gamma'$，联合交换读数为 $\kappa r[(p+q)J(s)+(1-p-q)F(s)^2]$，其中 $J(s)=(1+F(2s))/2$。正延迟显式公式给出唯一零点 $s_*=\log2+x$，其中 $w/2<x<w$。有理区间核算给出 $0.02882064<x<0.02882066$，且 $1/2<J(s_*)<19/32$。

用两项奇扇区读数作对照，取延迟 $t=\log(7/2)+d$ 与 $\tau=\log(7/4)$，分别保持参考相位和对它取共轭。记 $D=\mathbb E F(t-\tau+u-v)$、$B=\mathbb E F(t+\tau+u+v)$ 与 $R=\mathbb E[F(t+u)F(\tau+v)]$。共同的时偏误差满足 $|u|,|v|\le\delta$，与纵标抽样及分支选择独立，且 $|d|+2\delta<w$。两项对比度为 $c_+=\kappa r[pD+qB+(1-p-q)R]/2$ 及 $c_-=\kappa r[pB+qD+(1-p-q)R]/2$。时偏为零时，$d$ 从零趋近 $w$ 的过程中，$D+B-2R$ 变号。在它的零点，全独立重抽与均分复用（$p=q=1/2$）在同一路线上给出完全相同的前两项对比度。等延迟设置在全独立重抽时读零，取增益 $3/5$，直达路线的均分复用读数介于 $3/10$ 与 $57/160$ 之间。折路使该对比度反号。

在上述时偏范围内，素数侧估计给出 $B>D$、$R>0$ 及 $D+B+2J(s_*)>0$。故即使不知道时偏分布和增益，三项之和 $c_++c_-+c_3$ 的符号仍确定路线，其中 $c_3=\kappa rJ(s_*)(p+q)$。$r(c_--c_+)$ 的符号确定哪种复用分支较多。每种设置下，把已制备的两包相位共同转过四分之一周会保持奇扇区读数，却使均分复用的等延迟读数归零，因而两相之和的参考标定不可缺。这些是指定制备和标定测量下的总体读数。具体自守窗口内的控制实现仍需构造。[等延迟推导与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7315384888)

<a id="ou-octant-three-width-component-frames-calculation"></a>

**独立分量标架中的三档辨路（`MODEL / ARGUED / CERT`）。** 沿用同一个有向探头及直达、折行的中心 $c=-1,+1$，由 [@thm-ou-ch03-imported-rh] 取实际零点的实纵坐标。现在记录 Hermite–Biehler 分量比的模长与有序相对相位。两路各自给每对 $\pm g$ 的两端赋同一非负权重 $w_g$，各自的整组权重在三档上保持固定，归一化谱增益满足 $\mu=2\sum_{g>0}w_g/g^2\in[1/4,1]$。探头方向、分量标架的手性及宽度次序保持标定，用时舍去。[八分球面末端标架](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-octant-frame-routes)

$$
H(z)=\sum_{g>0}\frac{2w_g z}{g^2-z^2},\qquad
S(h)=\frac{(2\operatorname{Re}h,2\operatorname{Im}h,1-|h|^2)}{1+|h|^2}.
$$

按 $b=1,2,4$ 读 $h_b=H(c+ib)$。三个模长和相对第一档的两个相位足以在任意共同相位原点重建三个球面向量。实正交分量标架的保向变换在球面上绕第二轴转动，改变共同相位原点则绕第三轴转动。因此，以 $S(h_b)$ 为有序行的行列式 $D(c)$ 不受两路分别拟合标架和相位原点的影响。配权相同时，中心反号使 $h_b\mapsto-\overline{h_b}$，翻转球面向量的第一坐标，故 $D$ 反号。

证书对每组允许的配权给出 $D(-1)>16/1155$ 和 $D(1)<-16/1155$。令 $\delta=g^{-2}$，以 $2w_g/(\mu g^2)$ 为概率权。将 $H(1+ib)/\mu$ 的实、虚部记为 $A_b,V_b$，令 $N_b=A_b^2+V_b^2$。把三行的分母提出后，行列式分子为 $4\mu^2(P-\mu^2 Q)$，其中 $P=\det[A,V,\mathbf1]$、$Q=\det[A,V,N]$。以 $z=1+ib$ 展开 $z/(1-\delta z^2)=z+\delta z^3+\delta^2z^5/(1-\delta z^2)$，在 $g>14$ 下用 $\mathbb E\delta$ 的 $128$ 个区间包住这些期望，得 $Q-16\max(P,0)>27/10$。分母不超过 $(1+2\mu^2)(1+5\mu^2)(1+17\mu^2)$，将所得下界在增益区间取最小值即得所述界。若直接给三个重建球面向量加误差，逐行展开行列式可得 $\sqrt3$ 的乘积欧氏弦距 Lipschitz 界，每路的弦距误差小于 $16/(1155\sqrt3)$ 即可保住符号。[统一界与有理区间计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7304633785)

对匹配的谱权，共报要求保留的向量张成至多二维，因为保向旋转无法在张成三维的向量组上与反射一致。为证充分性，取平面方程 $aX+dY+c_0Z=0$。条件 $Y>0$ 保证 $(a,c_0)\ne(0,0)$。两路绕第二轴取相反角度，使转后第三坐标相同，水平分量各与 $(k,1)$、$(-k,1)$ 成正比，$k$ 只由平面决定。再绕第三轴转一次就能对齐所有档。任取两档都满足平面条件。若放宽增益限制，只给首对 $\pm g$ 取权重 $\mu g^2/2$，则取 $\delta=g^{-2}$ 和

$$
\mu_*=\sqrt{\frac{\delta(3-6\delta+221\delta^2-170\delta^3)}{1-13\delta}}
\in(0.1262122,0.1262123)
$$

会使三档行列式同时为零，三档也就精确共报。同一首对在 $\mu=1/2$ 时给出 $-0.070976<D(1)<-0.070975$。这里的分量比受谱增益控制，[三档相干核的环积](ch03-s04-s04-prime-frequency-clock-filters.md#ou-octant-three-coherent-kernel-cycle)在特征向量归一化后消去了共同增益。[首枚纵坐标证书](ch03-s04-s01-finite-signed-hopf-grid.md#ou-hopf-first-ordinate-certificate) · [三档碰撞与标架配平](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7304633785)

<a id="ou-zero-controlled-tangent-frame"></a>

**一种零点钟读数何时把两种输运看成同一个？** 固定返回点处的保定向立方正交标架 $(e_1,e_2,e_3)$。设 $A$ 是待测实 $3\times3$ 切向响应，所有输入和参考设置使用同一制备。采用本页[宽度一的零点钟](#ou-angular-prime-jump)，按重数抽取带符号纵坐标 $\gamma$。给定 $\gamma$，仪器以概率 $(1-\cos(\gamma s))/2$ 触发一次标架变化，其中 $s$ 是谱延迟。触发后，在六个带方向的坐标四分之一圈转动中独立均匀选择 $U$，否则取 $U=I$。对一个输入，同一 $U$ 用于共轭 $U^\top A U$。对每个已知立方旋转 $R$，按相同分布重复制备，测三个有符号重叠 $\langle e_i,RU^\top A Ue_i\rangle$ 的总体均值之和。这样得到 $\operatorname{tr}(R M_s A)$，其中 $M_s A=\mathbb E(U^\top A U)$。这项二值制备给出了具体的仪器模型。

::: {.proposition #prop-ou-zero-controlled-tangent-frame title="零点控制的标架何时丢失三个分量，双延迟何时恢复输运" status="written-proof" proof="pf-ou-zero-controlled-tangent-frame" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix G.8.1, Loss of three tangent components and recovery at double delay" request="https://github.com/the-omega-institute/trureturing-requests/issues/1616"}
记 $F(s)=\mathbb E\cos(\gamma s)$。平均响应算子 $M_s$ 仅在 $F(s)=-1/2$ 时降秩，此时恰好丢失三个非对角对称分量。任一实延迟 $s$ 和它的两倍 $2s$ 中至少有一个给出满秩算子。实际宽度一零点律在 $(182.47,182.48)$、$(182.49,182.50)$ 中各有奇异延迟。对整个 $182.47\le s\le182.50$，倍延迟算子 $M_{2s}$ 的弗罗贝尼乌斯条件数小于 $2.26$。
:::

::: {.proof #pf-ou-zero-controlled-tangent-frame}
坐标四分之一圈的六种共轭平均把对角矩阵变为其标量部分，对 $i\ne j$ 把矩阵单位 $E_{ij}$ 变为 $-E_{ji}/3$。因而在标量、无迹对角、反对称、零对角对称四个相互正交的空间上，$M_s$ 的增益依次为
$$
1,\qquad (1+F(s))/2,\qquad (2+F(s))/3,\qquad (1+2F(s))/3 .
$$
用全部保定向立方旋转测迹即可读出平均矩阵。固定一个坐标置换时，四种允许的行符号在三个相应矩阵位置上张满三维，让置换遍历即可覆盖九个位置。奇异时，绕 $(1,1,0)$ 和 $(1,-1,0)$ 各转半圈的两个矩阵只相差零对角对称分量，因此所有平均读数一致。

取书中的经典 RH [@thm-ou-ch03-imported-rh] 与固定底数兰道公式 [@thm-ou-fixed-base-landau-cutoff]。若 $s\ne0$，对每个正整数 $n$ 取底数 $\exp(n|s|)$，高度 $H$ 内的第 $n$ 阶相位和为 $O_{n,s}(H)$，而按重数计的正纵坐标数渐近于 $H\log H/(2\pi)$。由 Weyl 判据，$\gamma s$ 的相位等分布。每个零点对的钟权重都为正，故 $|F(s)|<1$ 且 $\cos(\gamma s)$ 的钟加权方差严格为正。在 $F(s)=-1/2$ 处，倍角公式给出 $1+2F(2s)=4\operatorname{Var}(\cos(\gamma s))>0$。在 $s=0$ 两个算子都是恒等。

把前一万个正纵坐标各包入半径 $3\cdot10^{-9}$ 的区间，用独立算出的完整归一化总量扣除已列权重，把全部遗漏权重计入余弦误差。在上述四个端点分别得到 $(-.467,-.454),(-.515,-.502),(-.548,-.535),(-.480,-.467)$；绝对一致收敛保证 $F$ 连续。对整段作 $300$ 个等宽区间，用前一千对零点及其余权重作同样包围，得到 $.1644<F(2s)<.4103$。把这个界代回四个增益即得条件数。此处的延迟与条件数针对给定的观测制备。[零点表及精度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) · [逐项区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9db4eed870d1fdbce9e1e434148443d8c622c12b/experiments/ch39-omega-research/replay/route-readout-certificates/tangent_frame_clock.py)
:::

<a id="ou-singular-route-continuation"></a>

**在两条看起来相同的路后接上同一个转动，还能分清它们吗？** 上一段通过把延迟加倍恢复了输运。现在固定原来的延迟，改变第二组实验所走的路。取[零点控制标架](#ou-zero-controlled-tangent-frame)的一个奇异延迟，记其平均算子为 $M$。在同一副已标定的原生立方切向标架中反复制备实矩阵 $A$。第一组测量读出 $M(A)$。第二组先走 $A$，再接已知旋转 $R$，最后才用同一个随机标架变换整个复合，读出 $M(RA)$。两组采用相同的标架抽样律，每组用全部保定向立方参考的带符号迹重构平均矩阵。若先把读数平均，再从实验台上转动这个平均矩阵，所得 $R M(A)$ 对原读数相同的两条路仍然相同。

::: {.proposition #prop-ou-singular-route-continuation title="奇异延迟处保留观测等价的续接与恢复输运的转动" lean="D5/S3/Geometry/UnitQuaternions/Holonomy/SingularTangentContinuation/Kernel.singular_average_eq_read, D5/S3/Geometry/UnitQuaternions/Holonomy/SingularTangentContinuation/Kernel.scalar_preserves_relation, D5/S3/Geometry/UnitQuaternions/Holonomy/SingularTangentContinuation/NativeRotations.all_native_residual_dimensions"}
定义 $A\sim B$ 为 $M(A)=M(B)$。实矩阵 $L$ 对所有这样的矩阵对均满足 $LA\sim LB$ 的充要条件是 $L$ 为标量矩阵。联合读数 $(M(A),M(RA))$ 的剩余核维数，对恒等、半圈、四分之一圈、三分之一圈立方旋转依次为 $3,1,0,0$。
:::

::: {.proof #pf-ou-singular-route-continuation}
核中矩阵为
$$
 D=\begin{pmatrix}0&a&c\\a&0&b\\c&b&0\end{pmatrix}.
$$
记此空间为 $K$，所求条件为 $LK\subset K$。在 $D=E_{ij}+E_{ji}$ 上考察 $LD$，零对角要求 $L_{ij}=L_{ji}=0$。遍历所有不同的 $i,j$，$L$ 只能是对角矩阵。对称性再要求 $L_{ii}=L_{jj}$。标量矩阵显然满足条件。

联合读数的核由 $D\in K$ 且 $RD\in K$ 给出。对按行写为 $(e_1^\top,-e_3^\top,e_2^\top)$ 的四分之一圈，零对角要求 $b=0$，对称性要求 $a=c=-a$。对三根轴的循环置换，$RD$ 的三个对角元依次读出 $a,b,c$ 的一个排列。对坐标半圈 $\operatorname{diag}(1,-1,-1)$，仅 $b$ 自由。对按行写为 $(e_2^\top,e_1^\top,-e_3^\top)$ 的边轴半圈，剩下 $a=0,\ b=-c$。保定向立方换轴保持 $K$，这些代表覆盖全部旋转类。因此同一奇异延迟下，追加一个已标定的四分之一圈就能再读出原先缺失的三个分量。[代表矩阵、核与条件数复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7437657228)
:::

<a id="ou-positive-lag-frame"></a>

**若只保留一个平均读数，该怎样选择时延？** 沿用上面的四分之一圈标架实验。同一轮只从 $s,2s,\ldots,ns$ 中选一次延迟，选中 $ks$ 的概率为 $p_k$，独立于零点、切向响应和参考。三个基输入及所有参考均使用相同的制备。把带符号的迹读数合并求均值后，四个增益中的 $F(s)$ 都换成 $G_p(s)=\sum_{k=1}^n p_k F(ks)$。以下最坏情形允许任意对称钟概率律，实际宽度一零点律也在其中。可选的倍数指标为 $1,\ldots,n$。

::: {.proposition #prop-ou-positive-lag-frame title="只用正整数倍延迟的最优标架标定" lean="D5/S3/Geometry/UnitQuaternions/Holonomy/PositiveLagFrame.pooled_response_decomposition,D5/S3/Geometry/UnitQuaternions/Holonomy/PositiveLagFrame.frobenius_condition_eq,D5/S3/Geometry/UnitQuaternions/Holonomy/PositiveLagFrameDesign.triangle_positive_square,D5/S3/Geometry/UnitQuaternions/Holonomy/PositiveLagFrameDesign.triangular_minimax_weights,D5/S3/Geometry/UnitQuaternions/Holonomy/PositiveLagFrameDesign.minimax_attaining_clock,D5/S3/Geometry/UnitQuaternions/Holonomy/PositiveLagFrameDesign.one_or_two_singular,D5/S3/Geometry/UnitQuaternions/Holonomy/PositiveLagActualClock.actual_width_one_three_lag_bound"}
设 $n\ge3$。在所有固定的延迟抽样分布中，唯一使最坏弗罗贝尼乌斯条件数最小的分布为 $p_k=2(n+1-k)/[n(n+1)]$，最优值为 $3n/(n-2)$。对 $n=1,2$，任何固定分布都允许某个钟律和延迟使合并的平均响应奇异。特别地，按 $3:2:1$ 抽取 $s,2s,3s$，条件数始终不超过九。实际宽度一零点钟在每个非零延迟处严格低于这个三倍数上界。
:::

::: {.proof #pf-ou-positive-lag-frame}
写 $f(\theta)=\sum p_k\cos(k\theta)$。按 loning 的权重推导，展开等比和的模平方时，差为 $k$ 的有序下标对恰有 $n+1-k$ 组。合并差为 $k$ 和 $-k$ 的项可得
$$
\frac1n+f(\theta)=\frac{1}{n(n+1)}
 \left|\sum_{j=0}^n e^{ij\theta}\right|^2
$$
对上述三角权重恒成立。取 $\theta=\gamma s$ 的期望即得 $G_p(s)\ge-1/n$。此范围内最小增益为 $(1+2G_p)/3$，最大增益是一。对任意权重，把概率均分给除 $1$ 外的所有 $n+1$ 次单位根，共有 $n$ 个；可用成对的正负纵坐标实现在一个固定非零延迟处的这些相位。其前 $n$ 阶余弦矩全为 $-1/n$，给出所述最坏值的下界。该构造在 $n=2$ 时使非对角对称增益为零；在 $n=1$ 时取余弦为 $-1/2$ 的对称相位对即可。

若另一组权重也达到最优，由对称两点钟律能实现任意 $f(\theta)$。从 $f(0)=1$ 出发，连续性要求 $f(\theta)\ge-1/n$，否则在达到 $-1/2$ 前就已有更坏的条件数。$f$ 在所有非平凡 $n+1$ 次单位根上的平均值为 $-1/n$，故 $f+1/n$ 在每个这样的根上均为零。非负性给出一阶导数也为零。令 $z=e^{i\theta}$，乘 $z^n$ 后的代数多项式次数不超过 $2n$，已有 $n$ 个不同二重根，只能是 $(1+z+\cdots+z^n)^2$ 的常数倍。$f(0)=1$ 确定该常数与全部权重。由上节的固定底数兰道结论，在实际零点钟和 $s\ne0$ 下至少有一个正权相位使模平方严格为正，因而上界是严格的。
:::

<a id="ou-prime-delay-audit"></a>

**不给每次观测保留延迟标签，还能检查各档延迟的抽取概率吗？** 在 [@prop-ou-positive-lag-frame] 的正延迟实验中，令 $a_k$ 为抽取 $ks$ 的概率，$1\le k\le n$。先独立于零点抽取延迟，再测量结果，整次扫描使用同一组概率。以本书冻结的经典黎曼猜想 [@thm-ou-ch03-imported-rh] 为输入，记 $F$ 为全谱、单位宽度、带符号零点钟的归一迹，合并读数为 $G(s)=\sum a_kF(ks)$。取素数 $p$，在 $s_j=\log(p)/j$ 比较 $G(s)$ 与参考钟 $F(js)$ 的右导数减左导数，把两跳之比记为 $Y_j$。两次扫描可带同一个在 $s_j$ 非零的可微增益，各自也可带可微加性背景。

::: {.proposition #prop-ou-prime-delay-audit title="素数幂斜率对延迟概率的识别与一致稳定边界" lean="D5/S3/Weil/Mertens/IntegratedExplicit/PoissonTrace/PrimeDelayAudit/Calibration.actual_pooled_prime_reading D5/S3/Weil/Mertens/IntegratedExplicit/PoissonTrace/PrimeDelayAudit/Calibration.recover_normalized_readings D5/S3/Weil/Mertens/IntegratedExplicit/PoissonTrace/PrimeDelayAudit/Threshold.prime_uniform_stability_iff D5/S3/Weil/Mertens/IntegratedExplicit/PoissonTrace/PrimeDelayAudit/Stability.stable_from_eleven D5/S3/Weil/Mertens/IntegratedExplicit/PoissonTrace/PrimeDelayAudit/Stability.stable_at_thirteen D5/S3/Weil/Mertens/IntegratedExplicit/PoissonTrace/PrimeDelayAudit/Threshold.small_prime_probability_instability"}
对每个有限 $n\ge1$，任一素数都能通过以下上三角系统唯一恢复全部延迟概率，$q=p^{-1/2}$。

$$Y_j=(T_na)_j=\sum_{m\le n/j}m q^{m-1}a_{jm},\qquad 1\le j\le n.$$

在输入和归一斜率跳都取最大范数时，存在独立于 $n$ 的逆误差界当且仅当 $p\ge11$。这些素数均可取常数 $9.231$，在 $p=13$ 时可取 $4.785$。在 Octarcon 的前六个素数 $2,3,5,7,11,13$ 中，恰有 $11,13$ 满足此条件。即使只比较两种概率制备，前四个素数的一致界仍然失效。这是已校准跳值的误差界，逐次实验估计导数需另给采样模型。
:::

::: {.proof #pf-ou-prime-delay-audit}
实际零点钟的 $F'$ 在 $\log h$ 处有跳 $\Lambda(h)/(Z\sqrt h)$，其中 $h$ 为整数素数幂，$Z>0$ 是全谱归一因子。在给定的 $s_j$ 处，第 $k$ 项恰在 $p^{k/j}$ 为整数素数幂时有跳。唯一分解给出 $k=jm$。链式法则引入 $k$，各幂的冯·曼戈尔特权重均为 $\log p$。除以参考跳 $j\log(p)/(Z\sqrt p)$ 即得公式。由于钟迹连续，可微增益在斜率差中成为公共因子，可微背景贡献为零。对角系数为 $1$，由 $j=n$ 递减即可逐项回代。例如三档概率 $(1/2,1/3,1/6)$ 给出 $Y_3=1/6$、$Y_2=1/3$ 和 $Y_1=1/2+2q/3+q^2/2$。[钟迹斜率与归一](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

定义 $(U_m x)_j=x_{jm}$，越界补零。直接的非对角行和界为 $(1-q)^{-2}-1$；它从素数 $13$ 起小于一。要判定 $11$，用 $H=I-2qU_2$ 左乘。由于 $U_kU_l=U_{kl}$，$HT_n-I$ 的 $U_2$ 项相消，奇数 $m\ge3$ 的系数为 $m q^{m-1}$，偶数 $2k\ge4$ 的系数为 $2k(q^{2k-1}-q^k)<0$。将绝对值求和得到

$$L(q)=\frac1{(1+q)^2}-1+\frac{2q}{(1-q)^2},\qquad \|T_n^{-1}\|_\infty\le\frac{1+2q}{1-L(q)}\quad(L(q)<1).$$

$L$ 随 $q$ 递增，例如其导数为 $2(1+q)/(1-q)^3-2/(1+q)^3>0$。代入 $p=11$ 得 $L<0.82634$，代入 $11,13$ 所得逆范数界分别小于 $9.231,4.785$。

对较小的四个素数，令 $\lambda(k)=(-1)^{\Omega(k)}$，其中 $\Omega$ 按重数计素因子，$\lambda(1)=1$。连续函数 $B_p(\sigma)=\sum_{m\ge1} m q^{m-1}\lambda(m)m^{-\sigma}$ 在正半轴有零点。按 $p=2,3,5,7$ 排列，分别可取 $\sigma$ 在 $(1.0953,1.0954)$、$(0.7416,0.7417)$、$(0.3260,0.3261)$、$(0.0610,0.0611)$ 内。用前 $96$ 项作区间计算，尾绝对值用 $q^{96}(97-96q)/(1-q)^2$ 控制，每个区间均左负右正。令 $x_j=\lambda(j)j^{-\sigma}$。完全乘性使无限行和为零，截去的项满足 $jm>n$，故 $\|T_nx\|_\infty\le (1-q)^{-2}n^{-\sigma}$，而 $x_1=1$。

最后补上 $n$ 项，每项取 $-\sum_{j\le n}x_j/n$。新向量总和为零，首项仍为一。补入项的最大绝对值是 $O(n^{-\min(1,\sigma)})$，因为上述各区间均避开 $1$；其输出至多再乘以行和界 $(1-q)^{-2}$。原向量补零延长时输出也只是尾部添零。将总和为零的新向量的正负部分除以共同质量，得到两种真正的概率制备，输入差与输出差之比仍无界。[素数幂读数](https://github.com/the-omega-institute/trureturing-requests/issues/1617#issuecomment-7437496788) · [逆误差界](https://github.com/the-omega-institute/trureturing-requests/issues/1617#issuecomment-7437518506) · [定量反例与区间复算](https://github.com/the-omega-institute/trureturing-requests/issues/1617#issuecomment-7437537987)
:::

<a id="ou-prime-register-selection"></a>

**只读几个素数寄存器，哪些组合足以稳定审计延迟？** 让每个寄存器对同一组固定的延迟概率测量 [@prop-ou-prime-delay-audit] 的归一斜率跳。设 $S$ 为所选素数集合，$x$ 为两种制备的概率差，联合读数误差取 $\max_{p\in S}\|T_{p,n}x\|_\infty$。每个有限 $n$ 的单寄存器系统都可以回代。现在问的是，当延迟档数增多时，能否一直使用同一个误差放大上界。

::: {.proposition #prop-ou-prime-register-selection title="六个素数寄存器中稳定审计所需的极小组合" status="written-proof" proof="pf-ou-prime-register-selection" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix G.8.1, Minimal stable selections of the six prime registers" request="https://github.com/the-omega-institute/trureturing-requests/issues/1625"}
在 $\{2,3,5,7,11,13\}$ 的非空子集 $S$ 上，存在一个仅依赖 $S$ 的常数 $C$，使下式对所有有限档数 $n$ 及任意两种概率制备的差 $x$ 同时成立

$$\|x\|_\infty\le C\max_{p\in S}\|T_{p,n}x\|_\infty$$

当且仅当 $S$ 包含 $\{11\},\{13\},\{3,7\},\{5,7\}$ 四者之一。前两项的充分性由单素数结论给出。后两对可分别取 $C=48$ 和 $20$。
:::

::: {.proof #pf-ou-prime-register-selection}
写 $q_p=p^{-1/2}$，令 $U_j$ 将第 $i$ 个输出对应到第 $ij$ 个输入，越界补零。取 $P=\sum_{j=1}^4 c_jU_j/1000$、$Q=\sum_{j=1}^4 d_jU_j/1000$。下表给出两对寄存器的系数，以及 $PT_{p,n}+QT_{s,n}-I$ 的最大范数上界 $D$。

| $(p,s)$ | $(c_1,c_2,c_3,c_4)$ | $(d_1,d_2,d_3,d_4)$ | $D$ 小于 |
| --- | --- | --- | --- |
| $(3,7)$ | $(-225,118,71,-47)$ | $(1225,-503,-371,133)$ | $0.943874$ |
| $(5,7)$ | $(-1042,680,262,-513)$ | $(2042,-1292,-512,813)$ | $0.639427$ |

利用 $U_jU_m=U_{jm}$，对乘积指标至 $80$ 的各项先合并系数再取绝对值。每个 $j$ 的尾由 $\sum_{m>\lfloor80/j\rfloor}m q_p^{m-1}$ 及相应滤波系数的绝对值控制。于是 $C=(\sum_j(|c_j|+|d_j|))/(1000(1-D))$ 是可用上界。增加寄存器只会增加右端的最大值。

任何不包含上述四种组合的子集，都包含于 $\{2,7\}$ 或 $\{2,3,5\}$。对于这两种集合，可分别构造同一个完全乘性函数 $\chi$ 同时消去集合内的所有级数 $B_p=\sum_{m\ge1}m q_p^{m-1}\chi(m)$。对 $\{2,7\}$，在素数 $2,3,5,7$ 上取坐标 $(-0.9741999071,-0.99,-0.99,0.7515936022)$，首末坐标允许在各自中心的 $10^{-6}$ 半径内调整。对 $\{2,3,5\}$，在 $2,3,5,7,11,13,17,19$ 上取 $(-0.95742403,-0.99312445,0.05005393,0.52527,-0.99261,-0.83093,-0.99859,-0.99285)$，允许调整前三个坐标，半径相同。其余素数坐标取零。这些坐标定义未知输入的数学见证。

两份区间证书用中心雅可比逆的二进有理近似 $A$ 校正 $B=(B_p)_{p\in S}$。两素数盒内 $z\mapsto z-AB(z)$ 的最大范数压缩系数小于 $0.000041$，三素数盒内小于 $0.000269$。中心位移分别小于 $5.1\cdot10^{-11}$、$3.663\cdot10^{-9}$，因此两者均将盒映入自身。证书验证 $\det A\ne0$，故不动点为共同零点。前 $160$ 项以后，用 $\sum_{m>160}m q_p^{m-1}$ 盖住函数尾，逐坐标导数的尾用 $\sum_{m>160}m^2q_p^{m-1}$ 盖住。

两组见证均满足 $|\chi(k)|\le k^{-0.0001}$。截取 $x_j=\chi(j)$ 到第 $n$ 项，完全乘性将每个输出化为 $jm>n$ 的负尾和，大小至多 $(1-q_p)^{-2}n^{-0.0001}$，而 $x_1=1$。在后面平均补入总量 $-\sum_{j\le n}x_j$ 的 $n$ 项，新添的最大绝对值也是 $O(n^{-0.0001})$。所有测量输出仍趋零。将正负两部分按共同质量归一，便得到误差比无界的两种概率制备。[滤波范数与共同零点的区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/9db4eed870d1fdbce9e1e434148443d8c622c12b/experiments/omega-unification/written-proof-certificates/prime-register-selection.py)
:::

<a id="ou-octant-gate-tomography"></a>

**从八槽原胞能反读多少素数权重？**　`MODEL / ARGUED` 将 §38.18 的八条体对角射线按三个符号的乘积分成两组，每组四条。再加四条坐标轴，得到三个两两互无偏的实正交基。把 §30.12 的八个槽用于上文的四维编码，一次观察覆盖两个基，每个基的权重各为一半。64 个双侧门中，32 个保留三个基，另外两组各 16 个按相反方向循环置换三基。对任意实四维密度矩阵，先按原槽读一次，再在独立制备上加一个循环门读一次，即可重建全矩阵。只读第一组时，四个不同的坐标轴纯态都有完全相同的八个布居。复态的虚反对称部分也超出这些实测量的范围。

以单位四元数为种子，将 $(x,2x]$ 分成 64 个等宽小区间，各区间按冯·曼戈尔特权重选择一门。均匀选门输出 $I_4/4$。由冻结的经典 RH 和 Schoenfeld 的切比雪夫函数估计，实际输出与它的希尔伯特—施密特距离为 $O(x^{-1/2}\log^2 x)$。在对每个累计端点误差使用同一绝对上界的模型中，最优门排序的系数为 $\sqrt{40}$。取 $x=65536$，按书中地址顺序实算距离为 $0.00407434$；一种最优上界排序实算为 $0.00266853$。

反向读出时，将 64 个归一化权重都当作未知量。每换一套门排序，完整实密度矩阵给九个独立差值，只读八槽给六个。相应的最少排序数是 **7 和 11**。在 $65$ 至 $128$ 的 64 个整数位置，以 $128=2^7$ 标定总尺度。从高度 $16384$ 以下 **17905** 个正零点和显式尾界生成读数，两种仪器均恢复出 17 个非空位置，其中四个合数位置对应 $81\mapsto3,\;121\mapsto11,\;125\mapsto5,\;128\mapsto2$。其余 47 个位置的权重为零。这里的 7 和 11 统计不同排序；一次实验所需的制备次数还取决于测量精度。[门作用、逆矩阵与显式公式区间复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7395289010)

<a id="ou-octant-native-address-controls"></a>

**只改六个地址位，观察者能分清哪些素数权重？**　`MODEL / ARGUED` 把三次四分得到的分支写成六位地址。选择 §38.18 的旋子门之前，允许重排地址位、翻位，以及有限次受控异或（把一位加到另一位，模二计算）。64 个权重归一化后有 63 个独立差值。穷尽允许的观察设置，单靠换位与翻位能读出 50 个；每套设置增至一次受控异或可读出 62 个；增至两次可以读全 63 个。完整的四维实密度读数用 7 套设置即可，只读八槽布居需 11 套。两者均达到相应下界。这里给选门器增添了明确的地址操作。

一次受控异或唯一读不出的量是六位的总奇偶差，即地址中有偶数个 1 的总权重减去有奇数个 1 的总权重。若两类中各有一个空槽，则非负性恰好把这个差值钉死。以冯·曼戈尔特权重读 $65$ 至 $128$，两类各有 25 和 22 个空槽，差值为 $-0.231656555444\ldots$。若把 $(65536,131072]$ 等分为同样的 64 槽，每槽都有正权重，差值实算为 $-0.00939734446\ldots$。仅凭一次异或的全套精确读数及非负性，它仍可在宽约 $1.82278$ 的区间内变化。固定做两次异或，再测四套翻位设置，即可直接测出该差值。

冻结的经典 RH 通过切比雪夫函数的端点余项约束同一读数。在 $(x,2x]$ 的 64 个等宽槽内，奇偶符号相邻翻转 42 次，逐项求和给出实际奇偶差 $O(x^{-1/2}\log^2 x)$。因此在大尺度上，真实的算术差趋于零，同时一次异或读数与非负性所允许的区间宽度趋于 2。[整数电路、读数与端点余项的复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7395659465)

<a id="ou-hexagram-depth-inputs"></a>

**一个门和两个门可以有同一端点，只凭端点能以多大把握猜对走了哪条路？** 前一读数允许控制地址位。现在保持门词可复位，只改变输入方向。比较一步与指定的 $d\ge2$ 步，两者先验各半；各步独立地从全部 $64$ 门中等概率抽取一门。每个抽到的门都作为有理旋子作用。若用整数寄存器实现，将每个输入的整数代表先乘 $4^d$，中间各步保持所得尺度。每个基本门矩阵的分母均整除四，因此较长门词的每一步都通过整除触发。同一次实验的各次输入都经过已抽定的同一门词，使用同一副已标定标架，每次记下完整的射影输出方向。这样可以改变输入，继续观察同一条隐藏路线。记 $T\simeq A_4$ 为十二个射影正四面体旋转，$V=\{1,i,j,k\}$ 取射影类，$S=T\setminus V$ 为八个卦旋子。

::: {.proposition #prop-ou-hexagram-depth-inputs title="用端点判别一次通过和较长路线" lean="D5/S3/Quantum/AURICOmega/ProjectiveDepth/OrderThreeReadout.word_native_single_optimum D5/S3/Quantum/AURICOmega/ProjectiveDepth/OrderThreeReadout.word_native_third_turn_pair_optimum D5/S3/Quantum/AURICOmega/ProjectiveDepth/NativePreparations.word_native_half_turn_pair_attains D5/S3/Quantum/AURICOmega/ProjectiveDepth/FullEndpointOptimum.shared_word_full_endpoint_optimum D5/S3/Quantum/AURICOmega/ProjectiveDepth/NormFiveOptimum.norm_five_word_optimum D5/S3/Quantum/AURICOmega/ProjectiveDepth/RealSingleProbeOptimum.word_real_single_probe_optimum D5/S3/Quantum/AURICOmega/ProjectiveDepth/SharpPrimitiveHeight.sharp_primitive_height"}
令 $p=(1+2(-1/2)^d)/3$。取一个 $T$ 中的输入，最佳猜中率为 $L_d=1/2+p(2-3p)/4$。取两个原生输入 $u,v$，若 $vu^{-1}$ 为三阶元，最佳猜中率仍为 $L_d$；若为二阶元，猜中率升至 $U_d=1-(1-p)^2/2$，达到已知完整端点算子的上限。判别一步与两步时，这两个值为 $9/16$ 和 $7/8$。取一个由互素整数四元组 $(2,1,0,0)$ 表示的射影方向，一次读数便能达到 $U_d$。 对任意非零实四元数 $q$，公共射影侧群 $T\cap q^{-1}Tq$ 的阶为 $1$、$2$、$3$ 或 $12$。用 $q$ 作一次读数，群阶为 $1$ 或 $2$ 时最优猜中率为 $U_d$，为 $3$ 或 $12$ 时为 $L_d$。在能以一次读数达到 $U_d$ 的本原整数代表中，最小平方范数为 $5$。
:::

::: {.proof #pf-ou-hexagram-depth-inputs}
两种深度的似然由门的两侧剩余类决定。单个原生读数可以区分单位陪集，三阶相对转动的双输入仍把这些剩余类混在一起。二阶相对转动的双输入可以恢复两侧剩余类，探针 $(2,1,0,0)$ 的输出射影线也能做到这一点。 对每个实探针，证明构造一个有理探针，使两条路线在实探针下读数相等恰好等价于在有理探针下读数相等。因此两个探针有相同的最优猜中率。按公共侧群分情形计算得到两种最优值。平方范数至多为四的本原整数探针均只能达到较低的最优值。

完整证明由 Lean 内核检查。
:::

本节的原始推导与复算由 loning 贡献。

端点对 $(a,b)$ 的每一侧都在 $T/V\simeq C_3$ 上行走，单步等概率选取两个非零剩余类。第 $d$ 步剩余类为零的概率满足 $p_1=0$、$p_{d+1}=(1-p_d)/2$，解得上式的 $p$。每一陪集内部均匀。一步时两侧剩余类必均非零，$d$ 步时此事件的概率为 $(1-p)^2$。在该事件下，两种深度在 $S^2$ 上有相同的均匀条件分布。因此只要知道两侧剩余类即可达到 $U_d$。 精确分类保持每个实输入上的端点函数及其有理限制；非零输入的带符号商读数相等恰当且仅当输出直线相等。因此固定同一个门词，对完整端点函数作任意固定观测时，其贝叶斯猜中率恰等于独立射影类对分布的猜中率。[端点函数](lean:D5/S3/Quantum/AURICOmega/ProjectiveDepth/EndpointObservation.wordEndpoint_eq_classified) · [有理限制](lean:D5/S3/Quantum/AURICOmega/ProjectiveDepth/EndpointObservation.realEndpoint_on_rational) · [输出直线等价](lean:D5/S3/Quantum/AURICOmega/ProjectiveDepth/EndpointObservation.wordEndpoint_eq_iff_sameLine) · [门词至射影类的精确贝叶斯猜中率](lean:D5/S3/Quantum/AURICOmega/ProjectiveDepth/BayesDecision.wordSuccess_eq_classified)。

将输入和输出都右乘 $u^{-1}$ 并用 $u$ 共轭右因子，首个输入便归一为恒等元，读出 $h=ab^{-1}$。在 $V$ 与 $S$ 的各自内部，两种深度的读数都等概率。读到 $h\in V$ 的概率分别为 $1/2$ 和 $p^2+(1-p)^2/2$。因 $0<p\le1/2$，读到 $V$ 时猜一步，其余猜 $d$ 步，得到 $L_d$。 更一般地，对有限短路质量 $s_i$ 和长路质量 $a s_i+r_i$，若 $s_i,r_i\ge0$、$0\le a\le1$、$\sum_i s_i=1$、$\sum_i r_i=1-a$，任意基于观测的确定性判别在等先验下的猜中率 $P$ 满足精确差值 $2(1-a/2-P)=\sum_i c_i$，其中猜长时 $c_i=(1-a)s_i$，否则 $c_i=r_i$。在上述深度判别中，公共事件给出 $a=(1-p)^2$。故 $P\le1-a/2$，且取等恰当且仅当每个 $c_i=0$。[差值恒等式](lean:D5/S3/Quantum/AURICOmega/ProjectiveDepth/BayesDecision.successProbability_mixture_gap) · [上界](lean:D5/S3/Quantum/AURICOmega/ProjectiveDepth/BayesDecision.successProbability_le_of_mixture) · [等号判据](lean:D5/S3/Quantum/AURICOmega/ProjectiveDepth/BayesDecision.successProbability_eq_iff_zero_cost)。

取 $x=vu^{-1}$，第二次读数剥去已知左因子 $h$ 后为 $bxb^{-1}$。若 $x$ 为二阶元，因商群 $C_3$ 循环置换 $V$ 中的三个非恒等元，可从此读数得到 $b$ 的剩余类，再用 $h$ 求出 $a$ 的剩余类。若 $x$ 为三阶元，映射 $b\mapsto bxb^{-1}$ 的每一条纤维都是三阶中心化子的陪集，在每个剩余类中恰取一个元素。给定 $h$ 和两侧剩余类，第二次的四种读数在两种深度下都等概率。于是这次观测对判断步数的增益恰为零。

取 $q=(2,1,0,0)$，其共轭固定 $i$ 轴，在 $j,k$ 平面的旋转余弦为 $3/5$、正弦为 $4/5$；它也不把任何体对角线送到另一条或原来那条体对角线上，故 $T\cap q^{-1}Tq=\{1,i\}$。射影类中 $aqb^{-1}=a'qb'^{-1}$ 蕴含 $b^{-1}b'$ 属于此交集且 $a^{-1}a'=q(b^{-1}b')q^{-1}$。因此同一读数的两侧剩余类相同，足以达到 $U_d$。这些猜中率以指定先验为准。若两段历史具有相同的端点作用，要辨认实际步数，还需要[中点读数](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-midpoint-rational-marker)一类的观测。[似然计算与全部原生输入对的精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/448cc098bee4cd2d0d6b2b617d548f8f70d6e5c1/experiments/ch39-omega-research/replay/route-readout-certificates/query-notes/projective-depth.md)


<a id="ou-prime-clock-hexagram-depth"></a>

**同一个黎曼零点能同时产生一道门的左右两个卦吗？** 对正虚部 $\gamma$ 和素数 $r$，读出 $j_r(\gamma)=\lfloor 8\{\gamma\log(r)/(2\pi)\}\rfloor$。三位符号按 $-$ 先于 $+$ 的字典序编号。每一步从高度 $H$ 以内的正虚部中按重数等概率抽取一个，各步独立有放回。变更输入时仍重放原来的门词。同一步的左右标签均来自刚抽到的同一个零点。

::: {.proposition #prop-ou-prime-clock-hexagram-depth title="用同一零点的两个素数相位标定双侧门" lean="D5/S3/Quantum/AURICOmega/NativeClock/ZetaPrimePairEndpoint.zeta_sameOrdinate_label_limits D5/S3/Quantum/AURICOmega/NativeClock/ZetaPrimePairEndpoint.zeta_sameOrdinate_endpoint_limits"}
$(j_2,j_3)$ 的分布趋向全部 $64$ 个地址的均匀分布，$(j_2,j_2)$ 的分布趋向八个对角地址的均匀分布。若一步与两步等先验，已知完整射影端点算子的极限最佳猜中率依次为 $7/8$ 和 $3/4$。先输入恒等元，再复位输入射影类 $i$，即可分别达到这两个极限。在这两种设定中，同一个固定的复位判别规则在所有充分大的高度 $H$ 上都达到完整端点算子的最佳猜中率。
:::

::: {.proof #pf-ou-prime-clock-hexagram-depth}
本节的原始推导与复算由 loning 贡献。

采用本书的经典 RH [@thm-ou-ch03-imported-rh] 和冻结的定底兰道极限 [@thm-ou-fixed-base-landau-cutoff]。对非零整数对 $(m,n)$，唯一分解给出 $2^m3^n\ne1$。在此数与其倒数中取大于一者作为底数，得到正虚部相位和为 $O_{m,n}(H)$，取倒数只使相位和共轭。按重数计的正虚部数渐近于 $H\log H/(2\pi)$。由 Weyl 判据，两个相位在二维环面上等分布，$64$ 个半开矩形的极限质量均为 $1/64$。两次读同一时钟则只得到八个对角标签。固定深度时，每种读数的似然是门址概率的多项式，最佳猜中率是若干对似然取最大值后的有限和，故也收敛。

独立双侧情形由[前一端点计算](#ou-hexagram-depth-inputs)给出 $7/8$。重复时钟所得门只用一个乘积 $a$ 作共轭。单门在 $T/V$ 中的剩余类非零。两个门的乘积以 $1/2$ 概率落入零类，在非零类上与单门具有相同的条件分布。恒等输入的读数固定，而 $i$ 的像能读出剩余类，故猜中率为 $3/4$。

完整证明由 Lean 内核检查。
:::

取前一万个正虚部，底数 $(2,3)$ 与 $(2,2)$ 的完整算子最佳猜中率分别恰为 $0.87499748$ 与 $0.749996$。复算时给每个表列虚部取半径 $3\cdot10^{-9}$ 的区间，核定 $\lfloor4\gamma\log(r)/\pi\rfloor\bmod8$；再按地址次数统计一步输出及两步有序乘积的重数。对每种读数取两种深度中较大的先验加权质量，最后求和。所有区间均能唯一判定标签，复位再输入 $i$ 也达到这两个有限表数值。这里的概率对应从该表有放回独立抽取的实验。[零点数据表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) · [区间核验与整数计数](https://github.com/the-omega-institute/trureturing-experiments/blob/448cc098bee4cd2d0d6b2b617d548f8f70d6e5c1/experiments/ch39-omega-research/replay/route-readout-certificates/query-notes/prime-phase-depth.md)

<a id="ou-quantum-depth-queries"></a>

**一个量子信号能带出多少步数信息？** 在前文双素数时钟的极限实验中，比较一步与指定的 $d\ge2$ 步，给两者相等先验。每一步独立等概率抽取一个双侧门 $T_{a,b}(q)=aqb^{-1}$，共 $64$ 种。装置将所得实正交矩阵 $U$ 作用在复四能级信号上。一次查询对一个信号施门，并行查询重放已抽定的同一门词。观察者可联合制备输入并测量联合输出。此处实际获得的是可供测量的量子态，前面的端点实验则在每次读取时给出完整的输出方向。

::: {.proposition #prop-ou-quantum-depth-queries title="对同一双侧门词作一次与两次量子查询" lean="D5/S3/Quantum/AURICOmega/QuantumDepth/OneCall.physical_positive_depth_one_call D5/S3/Quantum/AURICOmega/QuantumDepth/OneCall.one_call_success D5/S3/Quantum/AURICOmega/QuantumDepth/ResidueLaw.residue_experiment_optimal_probe D5/S3/Quantum/AURICOmega/QuantumDepth/EndpointBound.arbitrary_endpoint_strategy_upper D5/S3/Quantum/AURICOmega/QuantumDepth/TwoCallDensities.physicalWordOutput_eq_sharedWordOutput D5/S3/Quantum/AURICOmega/QuantumDepth/TwoCallOptimum.physical_two_call_optimal_lines D5/S3/Quantum/AURICOmega/QuantumDepth/TwoCallOptimum.physical_two_call_upper D5/S3/Quantum/AURICOmega/QuantumDepth/OptimalEntanglement.exact_depth_two D5/S3/Quantum/AURICOmega/QuantumDepth/OptimalEntanglement.optimal_pure_input_entanglement"}
以相同先验判别深度 $1$ 与指定的深度 $d\ge2$。一次查询的最佳猜中率为 $1/2$，即使可配备任意量子参考系也是如此。两次并行查询的最优猜中率为 $U_d=1-(1-p_d)^2/2$，其中 $p_d=(1+2(-1/2)^d)/3$。判别一步与两步时，猜中率为 $7/8$。若只用这两个信号，达到 $U_d$ 的纯输入态恰有九条射影线。 这九条射影线上的态均有四阶 Schmidt 秩。
:::

::: {.proof #pf-ou-quantum-depth-queries}
本节的原始推导与复算由 loning 贡献。

记 $T/V=C_3$ 为射影正四面体旋转群模其克莱因四元子群。每个非零剩余类中的四个单位四元数忽略符号后构成一组正交基。左右各取一类便得到 $16$ 个两两正交的酉矩阵，因为地址 $(a,b),(c,e)$ 的希尔伯特–施密特内积除以四为 $\langle a,c\rangle\langle b,e\rangle$。由这组矩阵的完备性，$UXU^\dagger$ 对它们的平均为 $\operatorname{Tr}(X)I_4/4$。单步与任一较长门词的平均信道因此相同，这对联合态的一个子系统也成立。

在两个信号上制备 $\operatorname{vec}(T_{i,i})/2$，其中 $i$ 是一根已知的四元数虚轴。因 $U$ 为实矩阵，$U\otimes U$ 的输出是 $UT_{i,i}U^\top$ 保持相同归一的向量化，其矩阵等于 $T_{aia^{-1},bib^{-1}}$。两根输出轴忽略符号后各为 $i,j,k$ 之一，九个向量两两正交，所以两侧模 $V$ 的剩余类都可无误读出。这已达到前文已知完整端点算子时的上限 $U_d$。

为刻画所有最优输入，取 $16$ 个基矢 $\operatorname{vec}(T_{u,v})/2$，其中 $u,v\in\{1,i,j,k\}$。四个射影轴单位的共轭作用在单侧四个标签上给出四个不同的符号特征标。固定两侧剩余类后，对左右独立均匀的 $V$ 因子取平均便消去这组基中的所有非对角项。剩余类循环置换各自的三个非恒等标签，固定标签 $1$。设输入的基支撑集为 $C$，用 $sC$ 表示剩余类对 $s$ 作用后的像。完整算子在 $E=(C_3\setminus\{0\})^2$ 上判作一步，在其补集上判作较长门词，两处的似然比较均严格。要取得同一成绩，从两类决定分别得到的 $sC$ 的并集就必须不交。含恒等标签的坐标会隐去该侧的剩余类，使两个并集相交。在余下九个胞上，作用自由且传递。若有两个不同的胞被占，其非零位移必须把 $E$ 平移到自身，但两侧的 $C_3\setminus\{0\}$ 都没有非零平移对称。因此最优纯态只占一个轴对胞。相应的九个矩阵都是信号空间的正交算子，各自产生一个最大纠缠的双信号输入。[完整论证与整数复算](https://github.com/the-omega-institute/trureturing-experiments/blob/448cc098bee4cd2d0d6b2b617d548f8f70d6e5c1/experiments/ch39-omega-research/replay/route-readout-certificates/query-notes/quantum-depth-query.md) 完整证明由 Lean 内核检查。
:::

若装置以概率 $\alpha$ 重放同一门词，其余时候在同一深度独立重抽，则猜中率超出 $1/2$ 的部分为 $\alpha(U_d-1/2)$，因为重抽分支使两个信道独立地完全去极化。若施门后每个信号还以概率 $\eta$ 独立替换为 $I_4/4$，只要迹掉其中一个，输出便与门词深度无关。此时只有同词重放且两信号都保留的分支贡献辨识增益，结果为 $\alpha(1-\eta)^2(U_d-1/2)$。 交换两个信号并应用共同输出的对称性，可知仅替换第二个信号也得到上述与深度无关的输出。 [独立重抽](lean:D5/S3/Quantum/AURICOmega/QuantumDepth/Replacement.redraw_output) · [替换第一信号](lean:D5/S3/Quantum/AURICOmega/QuantumDepth/Replacement.replace_first_eq_redraw) · [共同输出的交换对称性](lean:D5/S3/Quantum/AURICOmega/QuantumDepth/Replacement.common_output_swap) · [重抽与替换并存时的最优猜中率](lean:D5/S3/Quantum/AURICOmega/QuantumDepth/NoisyOptimum.noisy_two_call_optimum)

[有限零点表与卦门频矩](appendix-g-finite-trigram-channel-moments.md)

<a id="ou-octant-two-frame-memory"></a>

**一次四拍结束后，最后的状态还保留多少父胞信息？**　`MODEL / ARGUED` 连续两帧各选 §38.18 的一枚有理旋子门，第二枚作用在第一枚的输出上。两次选门的联合权重形成 $64\times64$ 表。固定一侧地址，均匀平均另一侧的门，给出的实密度矩阵总是 $I_4/4$。因此只观察终态时，对各自的边际总量有 126 个独立差值不可见。沿用上文每帧至多两次地址受控异或的操作，可以测得其余全部 **3969** 个行列交互差值。若允许一个父地址位控制子地址的选门，终态还能测出子帧的 63 个边际差值。倒过来读取父帧则需要额外的记录或事先编排的反向控制。

算术数据会改变这项限制。将 $(4096,8192]$ 逐整数分入两帧的 4096 个地址，冯·曼戈尔特权重恰有 **474** 个非零槽。在行列交互读数中找到两组各 64 个空槽，每组的总量均由读数确定，两组连成覆盖所有行列的一圈。非负性迫使圈上的每个权重为零，于是沿圈可以逐个还原行、列总量，用 $8192=2^{13}$ 标定后可读回每个非空槽的素数底。在 $(2^{20},2^{21}]$ 的同样分槽中，每槽都有正权重，完全相同的终态读数允许首行总量从约 $0.015335$ 改为 $0.619895$。

两帧地址的联合奇偶差仍可直接从最后的八槽布居读出，在 $(4096,8192]$ 为 $-0.04418831$。按整数顺序，4096 个地址的符号翻转 2730 次，把冻结的经典 RH 对切比雪夫函数的端点界逐项求和，即得该差值随尺度按 $O(x^{-1/2}\log^2 x)$ 趋零。这里传递的是同一四元数状态，几何子胞的夹角另由继承的格拉姆矩阵确定。[两帧门作用、空槽证书与算术复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7395993763)

<a id="ou-paired-fejer-four-apertures-calculation"></a>

**两路各自拟合时滞时，四个孔径怎样辨路？** `MODEL` 在四元数标架 $(e_1,e_2,e_3)=(j,k,i)$ 中从 $e_3$ 出发。直达路绕 $-e_1$ 转 $\pi/2+h\gamma V$，折路先绕 $e_2$ 转相同角度，再绕 $e_3$ 转 $\pi/2+h\gamma W$。快门 $V,W$ 在 $-1/2,0,1/2$ 上的概率为 $1/4,1/2,1/4$。两路共用第一道快门值时，轴向坐标都等于 $\cos(\pi/2+h\gamma V)$。仪器另读两个横向坐标之和 $v_1+v_2$，再乘各自的时钟余弦。

`ARGUED` 由 [@thm-ou-ch03-imported-rh]，按解析重数给每次出现的带符号零点纵标 $\gamma$ 赋第一 Li 权 $w_\gamma=1/[M(\gamma^2+1/4)]$，其中 $M=2+\gamma_{\rm E}-\log(4\pi)$。取 $h=c/T$、$0<c\le3$，截断 $|\gamma|\le T$ 须留有非零纵标，带外抽样记零。每项读数取同一路线两副本的两倍协方差。它们共用纵标，也共用独立于纵标和快门的均匀四分相位 $0,\pi/2,\pi,3\pi/2$。所有快门在给定纵标后独立。给定纵标，$v_1+v_2$ 的两种均值分别为 $\cos^2(h\gamma/4)$ 及其平方，每个独立快门给出一个这样的因子。相位平均消去共同滞后并留下相位差的余弦。两路可各自拟合一个差分时滞 $x\in[-\delta,\delta]$ 以及一个跨孔径固定的背景 $\alpha e^{hs/2}+\beta e^{-hs/2}$，其中 $s$ 是相对参考孔径 $9/8$ 的偏移。令 $q=h|\gamma|$、$A=\cos^4(q/4)$，则无背景读数为 $\sum_{|\gamma|\le T}w_\gamma A^m\cos(q(s+x))$，直达取 $m=1$，折路取 $m=2$。若两副本改用独立的均匀相位，这个协方差恰为零。

取 $0<d\le1/4$，记 $H_d=\cosh(hd/2)$。三个孔径 $(-d,0,d)$ 消去背景后只剩权重为 $(1,-2H_d,1)$ 的偶对比。当 $\delta=1/2$，改变直达时滞会经过折路的零时滞对比。逐频比较时，直达在零时滞处有 $A>A^2$，在半时滞处有 $\cos(q/2)-A=-\sin^4(q/4)$。两端严格异号，所以两个可独立拟合背景的模型能给出完全相同的三项报告。

四个孔径 $(-3d,-d,d,3d)$ 同时留住奇、偶对比。取 $\kappa_d=4H_d^2-3$、$\eta_d=4H_d^2-1$，两行权重分别为 $(-1,\kappa_d,\kappa_d,-1)$ 与 $(-1,\eta_d,-\eta_d,1)$，各除以自身的 $\ell^1$ 范数。三倍角公式使两行共同核恰为采样背景空间。记 $B(q)=4[H_d^2-\cos^2(qd)]$，归一对比为

$$
\begin{aligned}
E_m(x)&=\sum_{|\gamma|\le T}w_\gamma A^m B(q)\cos(qd)\cos(qx)/(1+\kappa_d),\\
O_m(x)&=\sum_{|\gamma|\le T}w_\gamma A^m B(q)\sin(qd)\sin(qx)/(1+\eta_d).
\end{aligned}
$$

若 $c\delta\le\pi/2$，$E_m$ 随 $|x|$ 严减，$|O_m|$ 随 $|x|$ 严增。若偶对比相同，直达时滞的绝对值至少等于折路的值，且直达时滞非零。端点允许两者相等。由于每个保留频率上 $0<A^2<A$，直达奇对比的绝对值仍严格较大。四项报告因此精确分离。

若两路都允许每项原始报告有绝对误差 $R$，首次可共报的 $R_{T,d}$ 是两路在背景商空间中最小 $\ell^\infty$ 距离的一半。对比差 $(u,v)$ 的商范数为

$$
\max\!\left\{\frac{1+\kappa_d}{1+\eta_d}|u|+|v|,\quad
|u|+\frac{\kappa_d(1+\eta_d)}{\eta_d(1+\kappa_d)}|v|\right\}.
$$

这是把原始误差立方体投影到奇偶平面所得的两个菱形的和。令 $n_T$ 按重数数出保留的纵标，$K_T=h^2n_T/M$。收窄孔距时，偶、奇对比分别按 $K_Td^2$、$K_Td^3$ 缩小。因为 $B(q)=4[\sinh^2(hd/2)+\sin^2(qd)]$ 的首项消去 Li 权的分母，归一化极限只需对保留的频率等权平均。令 $\mu$ 为该经验频率律，并置 $F_m(x)=\int A^m\cos(qx)\,d\mu$、$J_m=-F_m^\prime$。偶、奇首项分别为 $2F_m$、$J_m$。对 $\delta=1/2$，首项半径是偶匹配 $F_1(a)=F_2(b)$ 上最小奇差的一半。该分支上 $J_1(a)-J_2(b)$ 随非负直达时滞 $a$ 递减，所以在 $a=1/2$ 处取最小。

零点计数的主项使 $\mu$ 随 $T\to\infty$ 趋于 $[0,c]$ 上的均匀律。在 $c=2.56027707$、$T\to\infty$ 且 $d\to0$ 的联合极限下，`NUM` 折路的对应时滞绝对值约为 $0.188988587$，$R_{T,d}/(K_Td^3)$ 的极限落在 $(0.2076653731,0.2076653735)$。[有限截断分离、商范数与区间计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293148674)

轴向坐标的纤维是绕轴的连续旋转轨道。若改用模方五的算术旋子字母 $1\pm2i,1\pm2j,1\pm2k$，其共轭轨道与“同记忆功率且同实 Gram 秩”的等价关系不可比。以 $i$ 为记忆轴，在 $(i,j,v)$ 上取秩。`ARGUED` $j$ 和 $u=(0,-3,4)/5$ 都给出记忆功率 $(0,1)$，且 $1+2i$ 把 $j$ 共轭到 $u$，实秩却从 $2$ 变成 $3$。另一方面，$u$ 与 $w=(0,32039,-6840)/32761$ 的记忆功率相同，实秩皆为 $3$，Gram 行列式等于第三坐标的平方，在 $j,u,w$ 处依次为 $0,16/25,46785600/1073283121$。从 $j$ 出发，模方五的整数旋子每一步最多给分母添一个因子 $5$。$w$ 的既约分母为 $181^2$，所以 $u,w$ 分属不同轨道。[两个有理反例](appendix-g-waist-spin-calibration.md#ou-waist-gram-rank-rotor-orbits)

<a id="ou-octant-hidden-route-prime"></a>

**两条等时路线给出相同的中点和终点直线读数，观察者怎样判断终点切向量与初始切向量的有向重叠是正是负？** 在三级子三角 $000$ 上重复走两个半程，每个半程都由闭路组成，长度固定。在两段末尾各添一对母八分球边界圈，第一对按正反向相消。最后一对按正反向走给出正号，连续正向走则使最终切向量反号，两种走法的时长相等。取 $G=(16385/16384)^{4096}$。控制器在窗口 $(X,GX]$ 内按冯·曼戈尔特权重取素数幂 $n$。奇数输入的路径符号取 $H=\chi_4(n)$，即 $n\bmod 4$ 为 $1$ 时取正，为 $3$ 时取负。每条路线在半程时都回到同一个顶点。标签 $j$ 决定此时切向量的方向。探测器报告一个经校准的平方重叠值。若报告的绝对误差至多为 $1/5000$，就能从中点读出 $j$。用二元探测器实现它时，还需估计命中概率。控制器随机化标签，使 $\chi_4(j)$ 以概率 $t\le 1/2$ 翻转 $H$，同一余数类内的标签均匀分布。输入为二的幂时标签为零，路径符号已知。若中点平方重叠的真值为 $P_j$，则终点有向重叠为 $H(2P_j-1)$。**MODEL**

以 $W$ 记窗口总权重，$M$ 记奇数输入权重，$F$ 记两个奇余数类的权重之差。在每个标签上作最优判断，实际可达到的最低误判率为 $\min\{tM,(M-|F|)/2\}/W$。在 $X=4096$ 的窗口内，读出几何标签与始终采用算术多数之间的判法切换点约为 $t=0.493609$。取 $t_X=1/2-c/\sqrt X$ 且 $0<c<0.4258$，兰道的双向振荡界与相邻整数窗口的增量界共同保证，两种判法各自在无穷多个窗口严格占优。经典黎曼猜想给出总权重的余项控制，两个奇余数类的权重差另用模四特征的零点信息。**ARGUED** [等时路径、最优误判率与整数窗口的切换证明](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7419852489)

## 登记高度箱的功率读数与素数 2 附近的相位读数 {#ou-octant-registered-height-prime-phase}

**从登记高度箱读取四次功率（算例）。** 直达弧 $e_3\to e_2$ 与折线 $e_3\to e_1\to e_2$ 在极轴及其正交补上的端点投影权重均为 $(0,1)$。独立标定两条路线，分别配上升权重 $w_+(u)=2u$ 与下降权重 $w_-(u)=2(1-u)$。取 $H=2^{64}$。在素数 $2$ 处，$2H$ 与 $5H/2$ 的带符号和之差的主项大于两项余差之和。因此，高于 $2H$ 的第一枚零点纵坐标落在该段内。取它的向上取整值为 $b$，登记高度箱 $(a,b]=(b-5,b]$ 的绝对高度。令 $U=b+1/2$、$L=U-H$、$m=(a+b)/2$、$\alpha=\log 2$、$a_2=\alpha/(2\pi\sqrt2)$。 [素数 $2$ 的尖截断陆道和](appendix-c.md#尖截断的陆道和)

让 $q$ 分别在 $[a-1/2,a]$、$[m-1/4,m+1/4]$、$[b,U]$ 上均匀变化，对含端点的截断 $\mathbf1_{\gamma\le q}$ 取平均，得到三道快门 $G_0,G_1,G_2$。令 $u_\gamma=(\gamma-H)/L$，对正零点纵坐标按解析重数 $m_\gamma$ 计，读取功率
$$
P_{w,k}(z)=\left|-\frac{1}{a_2L}\sum_{H<\gamma\le U}m_\gamma w(u_\gamma)G_k(\gamma)e^{i\alpha\gamma+iz(u_\gamma-1/2)}\right|^2 .
$$

两段快门增量的支撑中心为 $c_1=m-11/8$、$c_2=m+11/8$，半宽均为 $13/8$。对 $j=1,2$，在 $[-2\pi,2\pi]$ 上选 $z_j^*$，使 $C(z_j^*)e^{i\alpha c_j}$ 为实数，其中 $C(z)=\int_0^1 2(1-t)e^{izt}\,dt$。这样一来，每段增量内各零点的实部投影同号，并留有角度余量。若两个失谐绝对值相差小于 $1/4$，将较大的绝对值增大 $1/4$，相等时任选一档。记所得设置为 $z_1,z_2$，令 $D_0=\big||C(z_1)|^2-|C(z_2)|^2\big|$。在第 $j$ 档仅读快门 $j-1,j$，记报告为 $Y_{j,-},Y_{j,+}$。

每种候选解释的四份报告共用正增益 $g$ 和加性背景。每一对报告共用实际失谐，与标称值相差至多 $1/64$。每份报告还可有至多 $d$ 的额外失谐漂移和至多 $g\eta$ 的加性误差。两对报告同时给出快门差和增益标尺。
$$
S=D_0L\,\frac{\max_j|Y_{j,+}-Y_{j,-}|}{|Y_{1,-}-Y_{2,-}|}.
$$

在误差预算 $\eta+(101/100)d\le1/(5L)$ 下，由经典临界线结果 [@thm-ou-ch03-imported-rh] 与上面的带符号截断估计，实测分母非零。此时上升权重给出 $S>8/13$，下降权重给出 $S<41/74$。即使两种解释各自拟合标定参数，阈值 $3/5$ 也能区分两条路线。快门差只涉及六单位高的支撑区间，上升权重在那里接近 $2$，下降权重则至多为 $12/L$。[有限高度估计与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7299824208)

**用成对交点消去共同失谐偏移（算例）。** 仍取同终点、同到达时刻的两条路线，改用同一个功率标尺。另取 $H\ge2^{80}$，把 $(H,2H]$ 等分成四个左开右闭的箱。每箱按重数相干求和，取相位 $\alpha\gamma+w(\gamma/H-3/2)$，乘归一化系数 $-4/(a_2H)$。直达弧等权叠加内侧两箱，折路等权叠加外侧两箱。令 $w=z+m+J$，其中未知偏移满足 $|m|\le1/32$，每条记录两路共用同一个 $J$，各次扫描沿用同一分布。$J$ 以概率 $1/3$ 取 $1/32$、以概率 $2/3$ 取 $-1/64$。先取模平方再求均值。在 $\pm2\pi$ 和 $\pm6\pi$ 各自的 $1/8$ 邻域内，两路的平均功率各恰好相等一次。记两对交点的中点为 $M_2,M_6$。共同偏移平移全部交点，故从 $M_2-M_6$ 中消去。在连续峰形中，抖动所致的二阶和四阶位移在每对中抵消，两个中点之差的首项正比于 $\mathbb E[J^3]$。计入有限高度误差，$2.91\times10^{-7}<M_2-M_6<2.98\times10^{-7}$。若每档以两路共同功率报告选定交点、每路的绝对报告误差至多为 $10^{-10}$，中点之差仍为正。[交点位移推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7323783099)

**半档频率的相位读数（算例）。** 直达路线取权重 $w_+(u)=2u$，折线路线取 $w_-(u)=2(1-u)$。取 $H\ge2^{64}$，按解析重数 $m_\gamma$ 对 $H<\gamma\le2H$ 的正零点求和，记 $\sum_{H<\gamma\le2H}m_\gamma w((\gamma-H)/H)e^{i\gamma[\log 2+(d+2\pi j)/H]}$ 的有向相位为 $\theta_j$，其中 $|d|\le2\pi$，$j=0,1/2,1,2$。在 $d=2\pi$ 的素数 $2$ 连续主项中，三个整数档的相位只需平移一个常数就能重合。加入半档后，$\theta_0-2\theta_{1/2}+\theta_1$ 在直达路线上约为 $-0.41821$ 弧度，在折线路线上约为 $+0.41821$ 弧度。将它与 $2\theta_1-\theta_0-\theta_2$ 一起按模 $2\pi$ 读取。取经典 RH 为输入，即使两种解释各自拟合失谐 $d$、仿射相位零点 $a+bj$ 及各路正增益，且每路允许至多 $1.8$ 毫弧度的圆周误差，这两项组合仍能在整个失谐范围内区分路线。[带符号陆道估计与相位分离的推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7312075312)

<a id="ou-tent-two-labelled-powers-calculation"></a>

**未知共同增益下的两项带标签功率（`MODEL`）。** 沿用第三章标定的四臂、$E=0,\pi/2$ 和帐篷窗。令 $a=d/3\in[a_-,a_+]$，端点由 $3a_-=d_-$、$3a_+=\log4+3/80$ 给出。两路可独立拟合 $a$ 及各臂在至少二维的共同复正交补内的分量。一次报告任选两条不同的边，读 $P_{jk}=|C_{a_j,a_k}|^2=|\kappa((k-j)a)|^2|\langle u_{a_j},u_{a_k}\rangle|^2$，两项乘以同一个任意正增益。若和非零，两项各除以和即可消去增益。 [原帐篷窗与路线制备](ch03-s04-s04-prime-frequency-clock-filters.md#ou-tent-two-labelled-powers)

`ARGUED` 记 $r=2/15$。滞后 $\ell$ 的空间重叠在以 $m(1+e^{-i\ell E})$ 为中心、半径 $r$ 的圆盘内取值。两条边若有共端，可先固定共端的余向量，再分别选邻端在该方向上的分量，并沿第二个正交方向补足范数。两边不相交时分别构造。因此两个圆盘的极值可同时达到。一个滞后一、一个滞后二时，直达的两个重叠模均在 $[2m-r,1]$ 内，折行分别在 $[\sqrt2m-r,\sqrt2m+r]$ 与 $[0,r]$ 内。

`ARGUED / CERT` 两个短滞后的 $S$ 均为正，$\alpha(a)=S(a)/S(2a)$ 严格递增。设 $F(x)=x^2/(1+x^2)$，$b_{\mathrm d}=\alpha(a_+)/(2m-r)$、$b_{\mathrm b}=\alpha(a_-)(\sqrt2m-r)/r$。滞后一的归一化份额，直达最大为 $F(b_{\mathrm d})$，折行最小为 $F(b_{\mathrm b})$。两路分别取相反的间距端点，并使两个空间重叠模各取所需端点，可达到锐间隔

$$
D=F(b_{\mathrm b})-F(b_{\mathrm d})\in[0.443584428763,\,0.443584491765].
$$

对归一化份额加绝对误差时，每份报告的共报半径为 $D/2$，由中点取到。若每项原始功率带独立的相对误差 $\eta<1$，份额与其补份额之比可乘上介于 $(1-\eta)/(1+\eta)$ 及其倒数的任一因子。令两边的极端比值相等，锐半径为 $(b_{\mathrm b}-b_{\mathrm d})/(b_{\mathrm b}+b_{\mathrm d})$。若改用原始功率的绝对误差，增益可趋零，所以任意正误差上界都允许共报。[极值、误差与区间证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7303838627)

三条滞后为一的边与两条滞后为二的边给出六种可辨识的固定选法。其余九种有精确同报。四种等滞后组合可用各臂同向的余分量，使两路均读 $(1/2,1/2)$。五种含滞后三边 $03$ 的组合取 $3a=d_4$，该边功率归零，同向余分量使另一项严格为正。单读一项时，两路均可给出正功率，共同增益可将其配成任意正数。在 $E\in\{0,\pi/2\}$ 的二元标定模型内，六种可辨组合也确定环积虚部为零还是正。若允许镜像角 $-\pi/2$，全部臂共轭保持功率，却反转该虚部的符号。

<a id="ou-octant-coherent-order"></a>

**终点是同一条射线，还能读出两条路径的次序差吗？**　`MODEL / ARGUED` 给 §38.18 的两枚有理旋子门加一个相位参考，让一条分支先作 $A$ 再作 $B$，另一条先作 $B$ 再作 $A$。对单位四元数，地址 011 后接 012 得到 $-1$，次序互换得到 $+1$。两路每一步都通过模四整除门，终点的射影保真度为 1，干涉仪的正端口概率却为 0。每枚门单独换号会同时改变两路，正端口概率保持不变。

另取地址 000 和 300。对于输入 $q=(w,x,y,z)$，正端口概率恰为 §38.18 的克利福德分账 $p_+=(w^2+x^2)/\|q\|^2$。两种次序的相对变换 $C$ 将 $y,z$ 换号。若 $m=q+Cq\ne0$，整数四元数恒等式 $m\bar q m=\|m\|^2Cq$ 说明经 $[m]$ 倍弧确实到达 $[Cq]$。因此中间一步的保真度就是 $p_+$，两种次序的终点保真度为 $(2p_+-1)^2$。取 $q=(2,0,1,0)$ 或 $(1,0,2,0)$，终点读数都为 $9/25$，相干端口却分别读出 $4/5$ 和 $1/5$。取 $(1,0,1,0)$，两段各为 $1/2$，终点严格正交。[《Ω 数学》的冻结倍弧定理](https://github.com/the-omega-institute/trureturing/blob/d5c400a96791976b4bef6048c6db3339564687db/D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.lean#L36)

均匀选择 4096 个有序门对，拿两个独立制备的实态在同一门对上分别干涉。两个端口符号乘积的期望等于 $\operatorname{Tr}(\rho\sigma)/4$，纯态时即为原胞保真度的四分之一。用 $(4096,8192]$ 上的素数幂权重替代均匀权重，单位种子的单次正端口读数为 $0.54133092$；只接受两路都可逐步整除的门对，读数为 $0.55898989$。冻结的经典 RH 给出全体实输入态上一致的算术余项，随尺度增加，未经整除筛选的正端口概率以 $O(x^{-1/2}\log^2x)$ 趋于 $17/32$。这项实验给出路径与投影的可检验差异，其时间刻度仍需独立标定。[全体门对、整数判据与算术误差复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7396377853)

<a id="ou-octant-rational-window"></a>

**原胞能用同一个纯态读出 S 弧上的位置和素数窗口的刻度吗？** `MODEL / ARGUED` 取相邻刻度比 $t=16385/16384$。在第 $j$ 个端点令 $g=t^j$，写 $T=(g-g^{-1})/2$、$U=(g+g^{-1})/2$。把四元态 $q=(T,0,U,1)$ 编进原胞的八个符号槽，对同态的独立制备分别测量。§38.18 的 000/300 正端口读出横坐标 $u=T^2/(2U^2)$，000/210 的有符号干涉对比度给出纵坐标 $Y=T/(2U^2)$ 的 $-2$ 倍。它们满足 $(u-1/4)^2+Y^2=1/16$。另用 000 分别与 201、021 配对，得到 $v=T/U$ 和 $b=1/U$，于是能从观测值恢复 $g=(1+v)/b$。这组有理态覆盖第一段半圆的起始部分。弧顶 $(1/4,1/4)$ 本身也是有理点，然而该正端口若由纯有理态精确输出 $1/4$，就要求 $1/3$ 为高斯有理数的范数。它在素数 3 处的赋值为奇数，排除了这种制备。

把两帧的 $64^2=4096$ 个地址对应到相邻端点之间。令每个槽的质量为 $\psi(t^{j+1}x)-\psi(t^jx)$，按地址二进制中 1 的个数取奇偶符号 $h_j$。对比度乘以窗口总质量就得到有符号和 $H(x)$，空窗读零。平滑主项为 $xK(1)$，其中 $K(s)=(t^s-1)\prod_{r=0}^{11}(1-t^{2^rs})$。即便 $K(1)$ 仅约为 $1.36\times10^{-35}$，在任意大尺度上分析读数仍须扣除它。仓库冻结的经典 RH [@thm-ou-ch03-imported-rh] 给出余项 $R(x)=H(x)-xK(1)$ 的平方根乘对数平方界。反向看，只要在所有充分大的 $x$ 上控制 $R$ 的上界或下界中的任一侧，兰道非负性就能回收临界线约束。相邻等宽槽有一族逐渐缩窄的窗口可以做到这一点。这里一个固定窗口已经足够，因为 $K(s)$ 的每个因子在 $\operatorname{Re}s>0$ 都非零。[切比雪夫函数的端点界，定理 10](https://doi.org/10.1090/S0025-5718-1976-0457374-X)

可以在有限尺度上直接测出线性化的代价。取 $x=4096$，精确乘法刻度覆盖到整数 5259，归一化奇偶读数约为 $-0.151534$。改用一阶刻度 $1+j(t-1)$，最后一个整数变为 5120，读数约为 $-0.0465534$。生成精确刻度需要额外的有理条件操作，连续 4096 步成功的模型概率约为 $0.645243$。由这个操作确定的观测刻度与物理钟速之间仍需动力学标定。[有理纯态、单侧判据与数值复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7396688368)

<a id="ou-octant-clock-sheets"></a>

**抹去八分球的槽号后，纯度还能告诉观察者哪一份是时间吗？** `MODEL / ARGUED` 对上一组 S 弧纯态，把书中的路径参数取为 $\nu=(g-1)/(g+1)$。空间分量 $v=2\nu/(1+\nu^2)$ 与模型钟速 $z=(1-\nu^2)/(1+\nu^2)$ 满足 $v^2+z^2=1$。测量原胞的八个槽，每个事件给出三个符号 $(a,b,c)$。展开有理态的振幅平方就得到 $8p(a,b,c)=(1+bv)(1+bcz)$。因此保留槽号的观察者用同一组记录就能读出 $\mathbb E[b]=v$、$\mathbb E[bc]=z$。完全去相干后的纯度为 $P=1/4+v^2z^2/8$，从而 $(z^2-v^2)^2=9-32P$。只读纯度能确定两个份额及其差的绝对值，区分哪一份是时间还需保留标签或给定分支。

取 $\nu=1/3$ 和 $1/2$。两态的钟速分别为 $4/5$ 和 $3/5$，空间分量正好互换，纯度同为 $697/2500$。若保留槽号，$(+,+,-)$ 的出现概率分别是 $1/25$ 和 $9/100$。这两个态还给出一次倍弧对照。沿平面 S 弧从刻度 $g=2$ 走到 3，再沿同一弧长走一步，会到 $g=11/2$，对应射线 $(117,0,125,44)$。在原胞的四元射影几何中将第一步倍弧，得到 $(121,0,120,47)$。两终点的单位内积是 $1249/1250$，全槽分辨可以检出这点差异。[射影倍弧的冻结声明](https://github.com/the-omega-institute/trureturing/blob/d5c400a96791976b4bef6048c6db3339564687db/D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.lean#L36)

也可以给两组态完全相同的素数幂记录。以 $G=(16385/16384)^{4096}$，在 $(X,GX]$ 内取 $g=n/X$ 或其镜像 $(g+1)/(g-1)$，两者各赋相同的冯·曼戈尔特权 $\Lambda(n)$。对每个 $n$，镜像把槽号按 $(a,b,c)\mapsto(a,bc,c)$ 置换。若观测者既未保留槽号，也不知道采用了哪种制备，所得八项概率排序后完全相同。取 $X=4096$，136 个素数幂给出同一加权平均纯度 $0.25258012$，两组带标签的平均钟速却分别为 $0.98919200$ 和 $0.12858475$。冻结经典 RH [@thm-ou-ch03-imported-rh] 控制这些均值趋于 $0.98910160$ 和 $0.12882115$ 的余项。将这些模型钟速用于物理引力红移，还需给出与实测钟频相连的动力学。[槽号、倍弧与素数加权的推导和复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397040524)

<a id="ou-octant-stable-readout"></a>

**有限精度能让相距很远的两条纯态射线在八槽观察者眼中任意接近吗？** `MODEL / ARGUED` 除了记录八个带标签的槽概率 $p$，再记录一次正端口概率 $m$。对同态的独立制备，以三分之一的概率选 000/300，以三分之二的概率选 000/030。四条坐标轴的 $m$ 依次为 $1,1/3,2/3,0$。对保真度为 $\kappa$ 的两个纯态，定义观测距离 $\delta^2=4\sum_{i=1}^8(p_i-p_i')^2+(m-m')^2$，则
$$\tfrac13\sqrt{1-\kappa}\le\delta\le\sqrt2\sqrt{1-\kappa}.$$
两端都能取到。下界由端口读数相差 $1/3$ 的两条坐标轴取到，上界由 $(1,1,0,0)$ 和 $(1,-1,0,0)$ 取到。相对于同一已知锚点，半保真态与正交态的总体读数因而至少相距 $1/(3\sqrt2)$。换成一般混合态，观察者可能丢失更多信息。分别在第 $\{0,3\}$ 轴和第 $\{1,2\}$ 轴上等权混合，得到的两态支撑正交，八个概率、附加读数和纯度却逐项相同。

若制备限于前面的 S 弧族，观察者仍能重建一个混合态。在 $(X,GX]$ 内给每个素数幂 $n$ 配上刻度 $g=n/X$ 的 S 弧态，其中 $G=(16385/16384)^{4096}$，用 $\Lambda(n)$ 除以窗口总质量 $D_X$ 加权平均各投影。由于一个分量恒零，另一个分量的振幅平方恒为 $1/2$，八槽及附加端口就能确定三坐标矩阵块的每个元素。只要有三个互异刻度，这个块的行列式就严格为正。冻结经典 RH [@thm-ou-ch03-imported-rh] 保证对每个 $X\ge32157$，三个彼此分开的子区间都含正质量。在 $X\ge74$ 的非空窗口上，它还把该矩阵与均匀弧平均投影之间的弗罗贝尼乌斯距离控制在 $2L E(GX)/D_X$ 内，其中 $L=2\arctan((G-1)/(G+1))$，$E(y)=\sqrt y\log^2y/(8\pi)$。取 $X=4096$，实际距离约为 $0.00026009$，界为 $0.092374$。纯态之间的精度界来自有限维几何，跨素数尺度的估计用到了算术余项。[最优常数、混合态反例与矩阵估计](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397414262)

<a id="ou-octant-commuting-clocks"></a>

**一个四坐标原胞内部，能直接从旋子门读出两组互相兼容的观测吗？** `MODEL / ARGUED` 取 §38.18 的四组有序比较。每组都把 000 与另一门按两种顺序相干叠加，A 组选 003、012，B 组选 120、300。所得四个有符号观测均为对合。A 组内两算子反对易，B 组内亦然，每个 A 与每个 B 却都对易。选择公共正本征向量 $w=(1,0,0,1)$，按 $w,B_1w,A_1w,A_1B_1w$ 排列得到四个相互正交且等长的有理列。在这组基上，四个观测分别为 $Z\otimes I,X\otimes I,I\otimes Z,I\otimes X$。由此在单胞中辨认出两套互为交换子的有理矩阵代数。要把这两个因子分别定位于两个可独立操作的空间区域，还需给出跨原胞的制备与局域操作。

联合读数也有具体操作。两条门序分别记作 $U,V$，一次正负端口选择后的算子是 $(U\pm V)/2$。追加 $U^{-1}$ 就得到该观测的正交投影，所以任一 A 与 B 可按两种先后次序测量，全部联合概率相同。对有理射线 $(3,-1,3,1)$，按 A、B 的字典序，四个相关量为 $3/5,4/5,4/5,-3/5$，前三项之和减去末项的 CHSH 读数恰为 $14/5$。复算逐支检查了正反两序和恢复用到的原生门；本原代表同时乘二即可使检验中各条分支的有理坐标全为整数。

交换这两套观测的算子还给出了一个精确的倍弧实例。在原四元坐标中，交换算子是关于八卦旋子 $u=(1,-1,-1,-1)$ 的反射 $H=I-uu^\mathsf T/2$。取起点 $q=(1,-1,0,0)$，交换后得到与之正交的 $Hq=(0,0,1,1)$。中点射线 $m=q+Hq=(1,-1,1,1)$ 也是八卦旋子。两段保真度均为 $1/2$，首尾保真度为零，直接相乘得到 $m\bar q m=(0,0,4,4)$。对任意态，原胞的 CHSH 总读数在这次标签交换下守恒。标记的起点仍能辨别两个终点。该反射行列式为 $-1$，实现它需要相干条件控制；单纯复合保向的双侧旋子门只能给出正行列式。[冻结的射影倍弧律](https://github.com/the-omega-institute/trureturing/blob/e325a5ebfa65b3c3ee36f006869012c6031d1137/D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.lean#L36)

同一组门还能读出前面的钟速与空间分量。给 $(X,GX]$ 中的每个素数幂 $n$ 制备射线 $(n,-X,n,X)$，其中 $G=(16385/16384)^{4096}$、$g=n/X$。四个相关量依次为 $z,v,v,-z$，$z=2g/(1+g^2)$、$v=(g^2-1)/(g^2+1)$。每个刻度的读数 $S=2(z+v)$ 与原 S 弧态的八槽完全去相干纯度 $P$ 满足 $(S^2-4)^2=512(P-1/4)$。用 $\Lambda(n)$ 加权，取 $X=4096$ 得 $S$ 的平均值约为 $2.23555351$。若先用成功率为 $(1+v)/2$ 的滤波操作转换 S 弧态，再把所有成功记录直接合并，平均值升至 $2.24312355$。冻结经典 RH [@thm-ou-ch03-imported-rh] 给出原权重的平均值趋于 $2.23584551$ 的平方根余项。这个单胞算例可由联合概率逐项复核；空间分离的贝尔检验还需要独立实验站。[四个门、联合投影和素数窗口的复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397818500)

还可把每个刻度超出两分的部分单独交给兰道判据。将 $f(g)=S(g)-2=4(g-1)/(1+g^2)$ 按素数幂权求和，保留未归一化总量 $H(X)$。平滑项为 $X\int_1^G f(g)\,dg$。由于 $f(1)=0$ 且该窗内 $f$ 严格递增，梅林乘子 $\int_1^Gf(g)g^{s-1}\,dg$ 在 $\operatorname{Re}s\ge0$ 没有零点。对扣除平滑项后的同一读数，只要在所有充分大的整数尺度上获得平方根乘对数平方量级的上界或下界中的一侧，兰道非负性即可回收临界线约束。在整数尺度，每种素数的系数均为有理数，可按素数分别登记。[单侧判据、乘积公式与整数尺度复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397818500)

<a id="ou-octant-observer-parity"></a>

**交换原胞中的两组观测之后，哪些路径关系仍能读出？** `MODEL / ARGUED` 记四元射线的有向迁移为 $[a,b,c]=[a\bar b c]$。上文的交换反射 $H$ 对每一对射线保持保真度。它对有向迁移满足 $H([a,b,c])=[H(c),H(b),H(a)]$。倍弧 $[m,q,m]$ 的两个外侧参数相同，因此交换观察者后，可以按原顺序复现两个半步。对一般路径，左右传递的约定也须随观察者交换。例如取 $a=1+i,b=1,d=j$，则 $[a,b,d]=j+k$。交换后若仍把 $H(a)$ 写在首位，所得射线与正确终点恰好正交。[倍弧、左右传递与反例](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398098577)

在同一原胞中取算术刻度 $g>0$，制备射线 $q(g)=(g,-1,g,1)$。两个矩阵因子的局部密度都等于 $I/2$，所以任一侧的秩一投影总以 $1/2$ 的概率通过。把两侧的观测 $A_0,B_1$ 配对，只记符号是否相同，同号概率就变为 $p_g=g^2/(1+g^2)$。这个二值记录保留了整族纯态的两两保真度：
$$\left(\sqrt{p_g p_h}+\sqrt{(1-p_g)(1-p_h)}\right)^2
=\frac{(1+gh)^2}{(1+g^2)(1+h^2)}=\kappa(q(g),q(h)).$$
从 $g=1$ 到 $h=5/4$，两侧单独测量的通过率均为一半，同号率由 $1/2$ 升至 $25/41$，两态保真度为 $81/82$。每个算术刻度单独制备时，这个公式直接适用。若把多个刻度混合，端点按适当比例混合也能产生中间刻度 $g=9/8$ 的同号率 $81/145$。再读一组相关量 $A_0B_0$，即可区分这两个制备，并重建该实二维子空间中的实对称密度矩阵。物理解释还须给出观测因子到空间区域的定位，以及实物钟的校准。[局部读数、同号概率与混合态复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398098577)

<a id="ou-octant-source-discrimination"></a>

**一个原胞能以多大把握辨别素数刻度与平滑刻度？** `MODEL / ARGUED` 在同一个窗口 $1<g\le G$ 制备上文的 $q(g)$。第一种来源按 $\Lambda(n)$ 抽取 $g=n/X$，第二种在 $g$ 上均匀抽取。两种来源等可能，制备后忘掉刻度。两个观测因子单独给出的密度都等于 $I/2$。记 $r(g)=(z,v)=(2g,g^2-1)/(1+g^2)$，以 $\Delta$ 表示两个来源的平均 $r$ 之差。两种密度的迹距离恰为 $D_X=\lVert\Delta\rVert_2/2$。在原胞模型中，一侧测 $A_0$，另一侧沿 $\Delta$ 的方向测量，再传回一个符号位，即可按两侧是否同号作出最佳单次判断，成功率为 $(1+D_X)/2$。这个最优值允许校准实观测轴。对 $X=4096$ 的 $136$ 个素数幂，最优成功率约为 $0.50006327$；限用一次平衡的原生门序比较时，穷举 $4096$ 个有序门对所得最高值为 $0.50005910$。[观测轴、门集与两种来源的复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398414682)

冻结经典 RH [@thm-ou-ch03-imported-rh] 给出 $D_X\le L E(GX)/M_X$，其中 $M_X=\psi(GX)-\psi(X)>0$，$X\ge74$，$L=2\arctan((G-1)/(G+1))$，$E(y)=\sqrt y\log^2 y/(8\pi)$。为检验还能把同一距离压到多小，先从 $r$ 减去其平滑均值，再取梅林变换。前 $16$ 个正零点及其共轭处的留数给出
$$\limsup_{N\to\infty,\;N\in\mathbb N}\sqrt N\,D_N>0.0637483.$$
计算先对这些不同频率的指数函数作有限维正交投影，再用区间算术包住留数。首个正零点处，两个分量的实部与虚部组成的矩阵已满秩。因此任意**固定**的实联合观测轴都能在某些尺度上读到正偏差，在另一些尺度上读到负偏差。若在每个尺度重新选取垂直于 $\Delta$ 的轴，就能使当次偏差为零。这里比较的是同一制备在不同切面上的概率，两地物理钟的定位与校准仍待给出。[同一距离的上下界与切面条件](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398414682)

<a id="ou-octant-single-port-criterion"></a>

**只保留一个原生观测端口，会丢掉临界线信息吗？** `MODEL / ARGUED` 在前述固定窗口内，选 $A_0B_0$ 或 $A_0B_1$ 中的任意一组，并在所有尺度上沿用这一组。令 $p(N)$ 为素数幂来源的同号概率，$p_{\rm flat}$ 为在 $g$ 上均匀采样时的同号概率。冻结经典 RH [@thm-ou-ch03-imported-rh] 给出差值的双侧平方根余项。反过来，只要在所有充分大的整数 $N$ 上，对这个差的某一固定侧给出 $O((1+\log N)^m/\sqrt N)$ 的界，其中 $m$ 为固定非负整数，兰道判据就能恢复临界线约束。

单个端口之所以够用，在于从它的刻度函数 $f$ 减去均值后，梅林乘子 $K_f(s)=\int_1^G(f(g)-\bar f)g^{s-1}\,dg$ 在 $1/2\le\operatorname{Re}s\le1$ 只在 $s=1$ 取零。低频处，中心化函数的积分在窗口内部始终同号。高频处，两端的项有可量出的模差。两段之间用区间算术覆盖整个闭条带，$z$ 端口用了 $452$ 个矩形，$v$ 端口用了 $1351$ 个。于是离线零点若存在，就会在所选端口留下极点。单个尺度上可以用有理数独立核验偏差的方向。在 $N=4096$，将阈值夹在两个有理数之间，逐素数登记有理系数，清分母后以乘积公式保存正负指数。两个阈值都给出 $z$ 偏高、$v$ 偏低。判定符号只用整数与有理界，最大公分母占 $2784$ 位。这个窗口的有限证书验证该窗口的读数；逆向判据用到所有充分大的尺度。[完整条带、单侧判据与逐素数证书](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398743653)

<a id="ou-octant-pinching-records"></a>

**保住两个半步的保真度，能否认出整段倍弧的终点？** `MODEL / ARGUED` 对上文的 $1\to 1+i\to i$，把每条射线按 §30.12 在八槽基中完全去相干，只保留槽号。中点均匀占四槽，首尾都均匀占八槽。用两个概率分布的平方保真度 $(\sum_i\sqrt{p_iq_i})^2$ 比较，每个半步仍给 $1/2$，首尾却给 $1$。换用完整 Walsh 基，两段仍各给 $1/2$，首尾分占不同槽，给 $0$。冻结的射影倍弧公式作用于相干射线；要把它用于观察记录，须核对该记录是否还区分终点。[倍弧与去相干后的记录](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399027206)

对算术射线 $q(g)=(g,-1,g,1)$，还有一种去相干后能实测的 RH 读数。每次从同一来源**独立抽两个刻度**，在 Walsh 基读出两个槽号，并记录是否相同。令 $v$ 为该来源对 $(g^2-1)/(1+g^2)$ 的平均，$z$ 为对 $2g/(1+g^2)$ 的平均。碰撞概率为 $P_{\rm W}=(1+v^2)/4$；若改读八槽基，则 $P_{\rm oct}=(3+v^2+2z^2)/16$。因而 $8P_{\rm oct}+2P_{\rm W}=1+2\operatorname{tr}(\rho^2)$，对单个纯态给出 $3$。固定窗口上，平滑参考值 $\bar v>0$，每个素数刻度的分量也非负。因此碰撞率偏差与 $v-\bar v$ 同号，比例 $(v+\bar v)/4$ 有正下界，前述单端口临界线判据同样适用。在 $X=4096$，素数来源的 Walsh 碰撞率为 $0.25413351$，平滑来源为 $0.25414872$。若只抽一个素数刻度并按它制备两份，碰撞率升到 $0.25535440$，增量恰为该分量方差的四分之一。[八槽分布、纯度与双次制备复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399027206)

<a id="ou-octant-signed-records"></a>

**八分弧元的八个槽，能分清哪两条正交射线？** $\mathcal Q_\Omega$ 的这个读数采用八行 $s=(1,\pm1,\pm1,\pm1)$，射线 $q$ 落入第 $s$ 槽的概率为 $(s\cdot q)^2/(8\|q\|^2)$。`MODEL / ARGUED` 两条射线的槽分布保留相干保真度，恰在所有非零的 $(s\cdot q)(s\cdot r)$ 同号时成立。因为保真度开方后，两边分别是逐项取绝对值再求和与先求和再取绝对值，并共用同一分母。对正交射线，完美区分要求各槽支撑不相交。把八个乘积按三个符号展开，得到 $q_i r_j+q_j r_i=0$（$i<j$）。矩阵 $qr^\top+rq^\top$ 因此对角且秩为二，在它的二坐标平面解此式，恰得六对 $\{e_i+e_j,e_i-e_j\}$。[符号判据与正交分类](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399307766)

对倍弧 $1\to1+i\to i$，可在每份新制备上先施加 §38.18 的双侧有理旋转，再读八槽。每个旋转对所有输入都执行。单门的 64 种设置中，32 种使两端分布完全相同，另 32 种各有一半概率给出辨认端点的专属槽，公共槽对两端等概率。容许任意有限门序列，整条有序端点对轨道只有 36 项，仍只有这两类结果。两端等先验、每次独立制备同一未知端点，做 $r$ 次后的最优辨认率为 $1-2^{-r-1}$。四次给出 $31/32$。在四次都读到公共槽的分支上，两种端点仍然等可能。这里统计的是指定仪器的辨认能力；把它读作固有时还需独立的钟标定。[端点轨道与重复辨认](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399307766)

若装置只执行这 64 枚门，在整数四元数上逐门检验零余数，并在每份制备结束时读一次八槽，整寄存器的尺度也能改变结果。32 枚门是带符号的坐标置换。另 32 枚门的每个矩阵元为 $\pm1/2$，其整数输入域恰为坐标和为偶数的指数二子格 $D_4$。各门保持模方，故 $D_4$ 对全部门封闭。给定同一对射影端点 $[1],[i]$，以 $1,i$ 制备时，只有坐标置换能通过，八槽及通过标记对两端始终同分布，等先验辨认率恒为 $1/2$。以 $2,2i$ 制备并保留整数尺度时，全部门可连续通过，四份制备达到 $31/32$。若每次先化为互素代表，后一种制备会还原到前者。这个差异完全发生在素数 $2$ 处。[整数代表、整除门与八槽读数](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399307766)

同一整除门还能直接读一个素数位。取既约刻度 $g=a/b$、原胞寄存器 $(a,-b,a,b)$。连续使用地址为 $001$ 的门，并在两次之间把寄存器约成互素代表。第一次总能通过，给出 $(0,a-b,0,-a-b)$。第二次恰在 $a,b$ 均为奇数时拒绝。例如 $17/15$ 与 $9/8$ 的射影保真度高达 $74529/74530$，第二次门却分别拒绝和通过。这里的保真度取实射影编码的平方内积。若先按 $H_i(q)=qi\bar q/\|q\|^2$ 投影，由 $q=(1+j)(a-bi)$ 可知所有刻度都读成 $-k$。对 $g=n/X$，拒绝条件等价于 $v_2(n)=v_2(X)$。在上文窗口 $(X,GX]$ 按 $\Lambda(n)$ 取样，偶数 $X$ 的拒绝率为零；奇数 $X$ 时，只有 $2$ 的幂能通过。沿 $X=2^k-1$ 且 $k$ 充分大，恰有一个这样的刻度，故通过率为 $\log 2/[\psi(GX)-\psi(X)]$。代入冻结经典 RH 的切比雪夫余项，得到 $\log 2/[(G-1)X]+O(X^{-3/2}\log^2X)$。这里的跨尺度误差界作用于窗口总权重。两拍间保留原整数尺度时，第二次对所有这些输入都通过。[原胞两拍整除读数与 RH 余项](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399307766)

**同一对原生测量轴能多精确地分辨素数源与平滑源？** 沿 $z,v$ 两轴各作 $n\ge2$ 次独立制备，每次等概率选一个来源，按来源给测得的正负号乘上 $+1$ 或 $-1$。记每轴的符号和为 $S_i$，期望单次符号为 $\mu_i=(r_{\mathrm{prime,i}}-r_{\mathrm{smooth,i}})/2$。在上文的实二维编码中，迹距离平方 $D^2=\sum_i\mu_i^2$ 的无偏估计为
$$
\widehat{D^2}=\sum_{i=z,v}\frac{S_i^2-n}{n(n-1)}.
$$
每份制备可与同轴其他制备配对，误差按实际的 $2n$ 份独立制备计算。在 $X=4096$ 的固定窗口，$D^2\simeq1.6013821\times10^{-8}$。与两源相同的情形作等先验检验，仅保留轴和上述符号时，要达到 95% 成功率，每轴至少需要 414824470 份。对两类错误分别控制到 5%，每轴 4378244654 份已足够，共 8756489308 份。这是理论样本界。若按 §30.12 直接读固定八槽，轴标签随机；收齐每轴同样多的样本时，额外制备数的期望小于 74663。经典 RH 的冻结输入用于前文跨尺度的算术界，这里的有限样本预算由该窗口的实际素数幂权重给出。[样本界、来源约定与随机标签](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399307766)

<a id="ou-octant-finite-resolution"></a>

**同一原胞的相位在哪个霍普夫截面可见？** `MODEL / ARGUED` 取 $H_u(q)=qu\bar q/\|q\|^2$，其中 $u$ 为单位纯虚轴。对于倍弧 $1\to1+i\to i$，$H_i$ 始终读出 $i$，$H_j$ 依次读出 $j,k,-j$，两段的量子保真度均为 $1/2$，首尾为零。对算术刻度 $g=a/b$，同一换轴也有效。射线 $q=(1+j)(a-bi)$ 在 $H_i$ 下恒为 $-k$，而 $H_j$ 给出 $(-z(g),v(g),0)$，其中 $z=2g/(1+g^2)$、$v=(g^2-1)/(1+g^2)$。在投影前施加 §38.18 中任一枚已知的双侧旋子门，可把 $i$ 的读数转到横向。64 枚门中，等效读出 $+j,-j,+k,-k$ 的各有 16 枚。若每次均匀随机选门且丢掉门号，左旋子在三个方向上的平均作用为零，所有输入给出同一个混合态 $I/2$。[射影相位、换轴与门号记录](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399729406)

观察者也可让一份素数源制备和一份 $g=1$ 参考制备共用同一个随机门，投影后沿固定 $Z$ 轴分别读正负。保留两次读数是否相同，就得到 $p_X=1/2+z_X/4$，其中 $z_X$ 是按窗口权重计算的 $z(g)$ 均值。因此 $p_X-p_{\rm flat}=(z_X-\bar z)/4$。冻结 RH 给出的双侧余项和前述单端口兰道判据的固定单侧界，都可按这一比例传递。这里每一对共用门号，下一对重新抽门；若两份制备各自独立抽门，同号率恒为 $1/2$。[共用门号的参考制备与单侧读数](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399729406)

**同一批素数幂可以给出相反的整除标记。** 比较两个窗口 $(X,GX]$ 与 $(X+1,G(X+1)]$，仍按 $\Lambda(n)$ 抽取刻度。取偶数 $X$，要求两窗中的素数幂完全相同且都为奇数。两拍整除门在中间化为互素代表后，前窗全部通过、后窗全部拒绝。这样的相邻对成批出现。对 $T=2^j$ 充分大，$[T,3T/2]$ 中只有 $O(T/\log T)$ 个偶数可能例外。转到保留相位的横向量子读数，令 $D_X$ 为两源混合态的迹距离。因为抽取权重相同，差异只来自刻度由 $n/X$ 变为 $n/(X+1)$。将冻结经典 RH 的切比雪夫余项用于加权平均，可得
$$
X D_X=\tfrac12\left\|\frac{1}{G-1}\int_1^G g\,(z,v)'(g)\,dg\right\|+O(X^{-1/2}\log^2 X).
$$
主项约为 $0.49329383$。在 $X=4096$，两窗共享全部 136 个素数幂。来源等先验、每份制备都重新抽取刻度，观察者只收到量子态，辨认率达到 95% 至少需要 114481764 份；只测 $v$ 轴，419949536 份已足够。两数均为理论界。[相邻素数源、误差及样本数](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399729406)

对同一个未知刻度反复制备，分母上限 $H$ 给出另一种可测精度。在 $[1,G]$ 内，令 $K_H$ 为两拍门结果相反的既约刻度间最大的平方保真度。八槽的振幅沿这段圆弧各自保持符号，槽分布的亲和度恰为两射线内积的绝对值。随着 $H$ 增长，$H^4(1-K_H)\to(1+G^2)^{-2}$。在 $H=16$，最近的一对为 $19/15$ 与 $14/11$。要求对每个允许刻度都至少有 95% 的把握判对，用任意联合量子测量至少需要 308500 份；对每份只读八槽再做最大似然判别，1370504 份已足够。这一分母界来自有理射线的行列式以及有限测量的误差。[高度受限的八槽辨认](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399729406)

<a id="ou-octant-hidden-address"></a>

**忘掉门号，还能比较同一圆弧的两个位置吗？** `MODEL / ARGUED` 从 §38.18 的 64 枚双侧旋子中均匀抽一枚，施加后作 $i$ 轴霍普夫投影。倍弧 $1\to1+i\to i$ 的三个位置给出完全相同的方向分布。即使让这枚未报告的门作用于同一未知位置的多份制备，整组读数也无法辨认位置。原因是右乘 $1+i$ 将四个等可能的横向观测轴转过四分之一圈，只交换其标签。现在取路径上两个位置，各制备一份，让它们通过**同一枚**未报告的门，测量两量子比特的反对称子空间。重复同一位置时，命中概率为 $0$；相邻半步为 $1/4$；首尾为 $1/2$。概率公式是 $(1-\operatorname{tr}(\rho\sigma))/2$。若两份各自抽门，所有位置对均给 $1/4$。[倍弧上的共同门与相对观测](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400065740)

还可以把 §30.10 的八分球相位接到一个素数读数上。按顺序制备参考射线 $1$、$h=(1,1,1,1)$ 和刻度射线 $q(g)$，三者共用一个随机门。所得量子比特的巴格曼不变量恰为 $B=(1+v(g)\pm i z(g))/4$。在 $g=1$，正向八分球回路的巴格曼辐角为 $+\pi/4$。§30.10 按反序投影算输运，贝里相位为 $-\pi/4$。要给虚部定向，控制器需额外给出一位。有效轴 $+j,-j,+k,-k$ 分别取 $-1,+1,+1,-1$。即使丢掉这一位，测量三份输出是否落入全对称子空间，命中概率仍为 $(1+2\operatorname{Re}B)/3=1/2+v(g)/6$。在 $X=4096$ 的素数幂来源上概率为 $0.52143079$，平滑参考为 $0.52147019$。前述单端口兰道判据可直接按正比例 $1/6$ 传递。[八分球几何相位与三份制备的算术投影](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400065740)

**一个刻度最早在哪次重复时可读？** 在固定算术窗口 $1\le g\le G$ 内，同一刻度制备四份，共用一个隐去的门号。前三份的联合态对所有刻度相同。第四份使四次 $Z$ 轴正负号的乘积期望成为 $1/2-f(g)$，其中 $f(g)=z(g)^2v(g)^2$ 在窗口内严格递增。对分母不超过 $H$ 的既约刻度，设 $\delta_H$ 是两拍整除结果相反的两刻度之间最小的 $f$ 值差，则 $H^3\delta_H\to8$。每组四份、组间重新抽门，要求所有允许刻度的判错概率至多为固定的 $5\%$，所需独立组数为 $\Theta(H^6)$。例如 $H=16$ 时至少要 1700308 组，13536668 组足够；这些是理论样本界。[四份制备的联合态与辨认精度](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400065740)

**这个四次读数也能承接兰道单侧判据。** 每组先按 $\Lambda(n)$ 抽一个刻度 $g=n/X$，用它制备四份；下一组再抽刻度和门号。四个符号乘积为正的概率是 $p_X=3/4-\mathbb E_X f/2$。冻结经典 RH 给出 $p_X-p_{\rm flat}$ 的平方根余项，其中平滑参考在 $g$ 上均匀取样。对于前述孔径，中心化梅林乘子在 $1/2\le\operatorname{Re}s\le1$ 上只有 $s=1$ 的简单零点。因此对所有充分大的整数尺度，若差值的任一固定侧满足 $O((1+\log X)^b/\sqrt X)$（$b$ 固定非负），兰道论证能恢复临界线约束。低频由中心化原函数的同号性处理，高频由两端差控制，余下的闭矩形用 25 个区间盒核验。在 $X=4096$，素数源的正号概率为 $0.73967954$，平滑参考为 $0.73960294$。用有理分隔值 $207/10000$ 逐素数清分母，也能认证此次偏差的方向。[四份同刻度制备、乘积公式与单侧界](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400065740)

<a id="ou-octant-orientation"></a>

**一位门号信息能把八分球的正反方向分得多清？** `MODEL / ARGUED` 正向输入依次制备 $1,h,\bar h$，反向输入交换后两份，$h=(1,1,1,1)$。两个方向等可能，三份制备共用一枚均匀随机的 §38.18 双侧门，再作 $i$ 轴霍普夫投影。按 §30.10 的输运次序，正向八分球的贝里相位为 $-\pi/4$，顺序迹 $\operatorname{tr}(\rho_0\rho_1\rho_2)$ 的辐角为 $+\pi/4$。若门号完全隐去，两种三比特密度矩阵都等于 $I_8/8$，单次判对率为 $1/2$。保留有效横轴正负这一位，测量循环置换可达 $1/2+1/(4\sqrt3)$；利用同一位信息作最优联合测量，可达 $1/2+\sqrt6/16$。若六位门号全部给出，最优值为 $1/2+\sqrt3/4$。[有向八分球与三份制备的辨认率](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400328123)

在只许保留一位的条件下，观察者还可以选择**怎样编码这枚门**。对所有门号二分法和相应联合测量，最高判对率是 $1/2+\sqrt{10}/16$，约为 $69.76\%$。一个达到上界的编码把 64 个门号均分为两组。验证先把每个门的正反密度差作用在后两比特的反对称子空间，再合并相同的 24 类整数矩阵。对任意二分，两列所得格拉姆矩阵的迹都不超过 10240；达到上界的编码给出两个相等的特征值 5120。这一位只依赖随机门，发出它的控制器无需知道输入方向。[一位编码、达到上界的门号表与整数核验](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400328123)

**§30.12 的八槽去相干会抹掉多少定向信息？** 把三个输出比特的计算基选作原胞的八个布居槽。对角布居照常读出，56 个非对角矩阵元统一乘以 $t=1-\eta$。将这一通道置于最终联合测量之前，同一组 32 个门号在所有强度上都给出一位记录的最优判对率 $1/2+\sqrt{9+t^2}/16$。完全去相干时，这一位与完整六位门号都达到 $11/16$；只保留几何轴的正负号则降至 $1/2$。原因可直接计数。64 个门中，两种方向的对角布居差有 24 个取同一非零矩阵，24 个取其负矩阵，余下 16 个为零。只需保留能区分两个符号的一位信息，就能利用全部布居差。[八槽去相干与方向辨认的上界](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400328123)

**不给门号，也可以把另一条回路当作方向参考。** 对算术三角形 $(1,h,q(g))$，循环置换虚部的期望为 $\epsilon z(g)/4$。$\epsilon$ 由有效轴决定，$+j,-j,+k,-k$ 依次给 $-1,+1,+1,-1$。再制备固定方向的参考三角形 $(1,h,q(1))$，让两组三角形共用同一门。两边分别测循环置换的厄米虚部，读数乘积的期望恰为 $z(g)/16$；只反转算术三角形时，期望变号。每个样本用六份制备。按素数幂权重抽取刻度时，与平滑来源的差值是 $(z_X-\bar z)/16$。在 $X=4096$，两者期望分别为 $0.06182450$ 和 $0.06181885$。冻结经典 RH 的余项和前文的单侧兰道判据由这个正比例传递。[共同门下的相对定向与素数源读数](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400328123)

算术回路与参考回路的八槽去相干还给出另一种检验。固定 $g=1$，两组三比特每组都有一半机会保留相干。若两组总是轮流去相干，循环读数乘积的期望为 $0$；若独立去相干，期望为 $1/64$；若同时去相干，则为 $1/32$。三个实验的单组去相干率相同。对一般 $g$，两组同时保留相干的概率 $q$ 将素数源与平滑源的差值缩放为 $q(z_X-\bar z)/16$，这里的去相干选择独立于刻度和来源。[两组八槽记录的联合读数](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400328123)

<a id="ou-calibrated-octant-axis"></a>

**换观测轴后，同一段有理圆弧的体积怎样改变？**　`MODEL / ARGUED` 取 $h=[1:1:1:1]$。三态 $1,h,h^2$ 形成三拍回路，两段依次向前的弧满足 $[1,h,h^2]=h$。三对射影保真度均为 $1/4$，源四元数只张成二维空间。用有理单位虚轴 $u=(x,y,z)$ 作霍普夫投影后，三条布洛赫方向为 $u$ 及其两次坐标循环置换。令 $S=x+y+z$，则三对量子比特保真度均为 $(1+S^2)/4$，有向行列式为 $D=S(3-S^2)/2$，观测方向的格拉姆行列式为 $D^2$。坐标轴给出正交三角形，轴 $(2,2,1)/3$ 给出 $D=5/27$。这里取单位坐标本身有理的轴。若最简分母为 $d$，则 $D^2\ge(3d^2-2)/d^6$，并有轴精确取到该界。一族佩尔方程解满足 $d^2D\to\sqrt3$，所以这个衰减幂次可以达到。源态和两段弧的等价关系在两种观察中相同。若轴已知，每次独立制备三个量子比特并测循环置换，判错概率至多为 $e^{-n/(12d^2)}/2$，这里 $n$ 是试验次数。沿上述佩尔族，即使允许跨试验的联合测量，达到固定的小于一半的误差也至少需要与 $d^2$ 同阶的次数。[有理轴与格拉姆行列式](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400643731)

**把素数刻度写进观测轴。** 三份源态固定，控制器在已校准的共同标架中设置 $u(g)=(z,-v,0)$，其中 $z=2g/(1+g^2)$、$v=(g^2-1)/(1+g^2)$。这要求能设置随刻度变化的有理轴。顺序循环观测的虚部均值为 $D(g)/4$。由 $1-D=z^2(g-1)^2(S+2)/2$，在 $g=1$ 附近，正向读数从二阶起变化，反读刻度具有平方根敏感性。同一循环测量还给出完整的顺序迹 $B=-(1-iS)^3/8$。在 $g=1$，其实部对刻度的导数为 $-3/4$，连续辐角的导数为 $3/2$。这里失去一阶变化的是虚部的均值；保留三个循环测量结果的频数仍能读出一阶变化。按本书沿正向回路的输运约定，贝里相位为 $-\arg B$。在固定窗口 $1<g\le(16385/16384)^{4096}$，中心化的梅林核在 $1/2\le\operatorname{Re}s\le1$ 仅有归一化零点 $s=1$。中段用 144 位区间积分覆盖了 385 个矩形。冻结经典 RH 给出素数源读数偏离平滑均值的平方根余项。反向用单侧兰道判据，一侧读数在所有充分大整数尺度满足相应对数幂平方根界，即可恢复临界线结论。在 $X=4096$，两种来源的虚部均值分别为 $0.24105104508$ 和 $0.24097040995$。素数源减平滑源的有符号差值在 $X=4096$ 为正，在 $X=5000$ 为负。[有向体积读数与单侧判据](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400643731)

**只校准一次，观察者能保留多少辨向能力？** 在前文均匀 64 门、一位门号、正反等可能的实验中，令 $t=1-\eta$ 为八槽去相干后的相干保留率。取固定校准值 $t_0$，在判别算子的零空间里等概率选择方向，判对率为 $1/2+(9+t t_0)/(16\sqrt{9+t_0^2})$。若要使未知 $t$ 下的最低判对率尽量高，取 $t_0=0$ 可恒得 $11/16$。若要尽量接近在各个 $t$ 单独调校的最优表现，取 $t_0\approx0.493373$，最坏只损失约 $0.248529$ 个百分点。任意预先固定的一位编码与测量在 $t$ 上的成功率均为仿射函数，最优曲线的端点割线和同斜率的切线给出此界。[固定观测器的两种最优准则](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400643731)

在共用一枚门的六份制备实验中，若两组三比特同时保留相干的概率 $q(g)$ 随刻度变化，只统计成功的随机刻度会改变素数源的权重。若源能保留同一刻度并在它上面独立重试，每次通过都作相同的循环测量，最多尝试 $m$ 次、连续失败记零，则均值为 $z(g)[1-(1-q(g))^m]/16$。若 $q(g)\ge1/4$，选最小的满足 $X\,9^m\le16^m$ 的 $m$，两种来源的均值差最多偏移 $1/(16\sqrt X)$，保留前文的单侧余项判据。在 $X=4096$，维持这个误差界需取 $m=15$。按同一系统误差界辨认该尺度算出的微小正差，需取 $m=33$。有限样本另有统计误差。[同刻度重试、制备成本与素数余项](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400643731)

<a id="ou-native-octant-compass"></a>

**门号隐去后，同一路径的方向能否从重复观测中恢复？** `MODEL / ARGUED` 在 §38.18 的 64 枚双侧门中均匀抽一枚。按 $1,h,\bar h$ 制备正走，交换后两槽制备反走，两者等可能。一组三比特在两种方向上都给出 $I_8/8$。若两组独立制备共用这一枚门，六比特的联合态便可区分。允许输出任一方向时，最优判对率为 $11/16$。若每个报出的方向都必须正确，允许其余试验报“未定”，最优确定率为 $1/4$。计算中两种联合密度矩阵对易，同时对角化即可达到这两个界。若第二组重新独立抽门，联合态在两个方向上又都为 $I_{64}/64$。若同一枚未知门持续作用于 $n$ 组，最优联合判错概率的指数为 $\log 4$ 每组。正反次序各产生 24 个不同纯态，两组之间的保真度只有 $0$ 与 $1/4$ 两种。若以概率 $\lambda$ 共用门、其余试验独立重抽而不报告这次选择，最优判对率变为 $1/2+3\lambda/16$。任意 $\lambda<1$ 都会使两个联合态满秩，零误报的确定率随即降为零。[原生门的六比特联合谱](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400973700)

一种局部读法是对两组三比特的三个对应位置分别作贝尔测量。每次测量共同读出 $X\otimes X,Y\otimes Y,Z\otimes Z$ 的三个符号，按三个槽位记为 $A_i,B_i,C_i$。令 $W=\sum_i A_i(B_{i+1}-C_{i+1})$，坐标下标循环。在原生门的正走试验中，$W=4,0,-4$ 的概率依次为 $3/8,1/2,1/8$，反走交换正负两端，仅用 $W$ 的判对率为 $5/8$。对共同四面体左标架和有理单位轴 $u$，正走均值为 $J=\tfrac12\sum_i(u_i^2-u_{i+1}^2)^2$，反走取其负。三坐标同时反号仍保持这个读数。[成对贝尔测量与四面体标架](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400973700)

**观察者需要哪种方向参考？** 若接收者掌握实验室旋子 $P(x,y,z)=(z,x,y)$，即使没有收到轴号，也可以对一组输出联合测量循环置换与已知旋子，零误报地判定方向。每组能给出确定答案的概率是 $1-k$，其中 $k=[1+(x+y+z)^2]/4$。若共同标架可作任意未报告的有理旋转，存在正走和反走给出完全相同三态的配置。另一种实验直接交给接收者两个有序参考量子比特和一个数据比特，三者共享同一未知标架。Bergou–Hillery 判别器给出 $(1-k)/3$ 的零误报确定率。这里的资源是两份参考制备和一份数据制备。[已知旋子与未知标架的证明](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400973700) · [可编程判别器原文](https://arxiv.org/abs/quant-ph/0504201)

在前文标记轴 $u(g)=(z,-v,0)$ 上，写 $f=zv$。可编程判别器的确定率为 $(1+f)/6$，正走的贝尔统计量均值为 $1-3f^2$。冻结经典 RH 为两条素数源读数都提供平方根余项。两条读数的反向检验有不同结果。对 $f^2$，前文已核验的中心化梅林核承接单侧兰道判据。对 $f$，鲁歇定理给出无穷多个核零点：以实部 $0.543830050866477$ 的精确对应值、虚部 $(2j+1)\pi/\log G$ 为中心，从 $j=500$ 起每个半径 $1/100$ 的圆盘恰含一个零点。这些是观测核的零点，核零点本身不足以给出 ζ 函数的零点。在 $X=4096$，可编程确定率的素数均值约为 $0.18776386$，平滑均值约为 $0.18779744$；贝尔统计量的两个均值分别约为 $0.93807722$ 和 $0.93761763$。[端点抵消、区间核验与素数余项](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400973700)

<a id="ou-octant-split-rotors"></a>

**复用同一个原胞的左旋子和右旋子，留下了多少方向信息？** `MODEL / ARGUED` 取 §38.18 的 64 个双侧门。把三条输入射线 $1,h,\bar h$ 按正序或交换后两个位置制备，每个方向各占一半。制备两组三比特，都沿同一 $i$ 轴作 Hopf 读出。两组可以共用左三爻、右三爻、整枚门，或两侧都重新抽。重新抽的三爻独立均匀，允许偶然重合。接收者知道制备规则，门号隐去。下表给出对六比特作联合测量的最优结果。最后一列允许回答“未定”，每个给出的方向都必须正确。[密度矩阵与联合谱](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401308178)

| 两组按规则共用的三爻 | 每次都判方向的正确率 | 零误报时给出方向的概率 |
| --- | ---: | ---: |
| 无 | $1/2$ | $0$ |
| 仅左 | $85/128$ | $1/8$ |
| 仅右 | $39/64$ | $0$ |
| 左和右 | $11/16$ | $1/4$ |

在每一种复用规则下，单独任取一组，约化态都是 $I_8/8$，纯度恰为 $1/8$。即使合看两组，正走与反走的联合纯度也始终相同。仅复用左侧时，两种方向的联合态之差的希尔伯特–施密特范数平方却为 $15/1024$；仅复用右侧时为 $5/1024$。因此 §30.12 的单个纯度读数会漏掉仍可测出的路径方向。

**观察者丢的是哪一条记录？** 实验者用公平硬币选择仅复用左侧或仅复用右侧。报告硬币结果时，最优判对率是 $163/256$。隐去结果时，两个方向的平均密度矩阵给出判对率约 $0.58604131$。若以概率 $e$ 擦除设计记录，并给接收者一个可见的擦除标志，零误报时给出方向的概率是 $(1-e)/16$。若保留标签却以概率 $0<q<1$ 把左右互换，两种显示标签都可能来自满秩的仅右制备，零误报时只能回答“未定”。这给 §30.12 的观察者模型指定了可以分别实施的两种读出。$e$ 描述经典制备标签的擦除率，密度算符的去相干强度另行给定。[记录信道与零误报界](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401308178)

**怎样从读数估计两侧的复用率？** 沿用标记轴 $u=(z,-v,0)$，置 $H=(zv)^2$。贝尔统计量 $W$ 使用两组同向制备。另开一批制备，让第二组沿已知正向作参考，以两组三循环虚部的乘积乘 $16$ 得到 $T$。令 $p_L,p_R,p_B,p_0$ 为仅左、仅右、双侧、两侧均重抽的设计概率，要求各标记、取样尺度、正反方向与两项实验共用同一组概率。在已知正向的校准批次，$\mathbb EW=A-BH$，$\mathbb ET=C(1-3H)$，其中 $A=p_B+p_L/2$，$B=3p_B+p_L/2$，$C=p_B+p_R$。用 $H=0$ 的两项均值和另一已知 $H_*>0$ 的贝尔均值可恢复全部四个概率。例如取 $g=5/4$，则 $H_*=129600/2825761$。两个贝尔均值各有至多 $\varepsilon$ 的绝对误差时，斜率误差至多 $2\varepsilon/H_*$，两次误差反向时取等号。[有理校准与容差](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401308178)

把同一实验用于前文的素数源与平滑参照，两个均值之差分别是 $H$ 的源差乘 $-B$ 和 $-3C$。冻结的经典 RH 通过源侧余项进入这个式子。各读数在相应系数非零时承接前文平方坐标的单侧兰道判据。四种制备一直使用同一组三条射线；观测方向的能力随复用方式改变。将这种读数与物理固有时对应，还需要给出时钟的耦合与校准。[素数读出的传递条件](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401308178)

<a id="ou-dephased-prototile-traversal"></a>

**保持原胞制备相同，逐个抹去相位后还能读出路径方向吗？** `MODEL / ARGUED` 用上一节的两组三比特，在固定 $Z$ 基中对每个输出独立施加通道 $\rho\mapsto t\rho+(1-t)\operatorname{diag}\rho$，$0\le t\le1$。此处 $t$ 是单比特非对角元的保留比例。两种遍历顺序由交换每组的后两个槽位相互变换，通道也满足这个交换对称性。因此正反两种联合态具有相同的谱，包括相同的纯度与熵。方向信息可以留在本征空间相对于实验室的取向中。[正反态与逐比特去相干](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401634353)

令 $\Delta$ 为正走联合密度减去反走联合密度。仅共用左三爻时，$\operatorname{Tr}\Delta^2=(10t^4+5t^8)/1024$；仅共用右三爻时为 $5t^8/1024$。后一设计的最优判对率恰为 $1/2+7t^4/64$。在每种设计中，只要 $t<1$，正反两态就有同一支撑空间，要求零误报时只能给出“未定”。原因是通道以正权重 $(1-t)^6$ 包含完全对角化，而两态的正对角位置相同。[支撑空间与误差界](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401634353)

**共用整枚门时出现一个可复算的判决阈值。** 写 $u=t^2$。等先验的最优判对率在 $u\le1/5$ 时为 $(9+u)/16$，在 $u\ge1/5$ 时为 $(35+9u)/64$。两段在 $23/40$ 相接。按二进制槽号的汉明距离分解 $\Delta$，距离 $0,2,4$ 的三个矩阵对易。在同时测量它们的实验里，两个本征空间的最优方向标签在 $u=1/5$ 处翻转。完全去相干时仍有 $9/16$ 的判对率，此时直接读取对角布居就已足够。[联合谱与阈值的精确推导](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401634353)

**素数余项可以接到同一个判决器上。** 固定 $i$-Hopf 轴，以素数标记 $g=n/X$ 仅调节可见度 $t=2g(g^2-1)/(1+g^2)^2$。当前窗口内始终有 $t^2<1/16$，全窗可以使用第一段中同一个测量和同一套标签。令 $H=t^2$，素数源相对均匀参照的判对率差恰为 $(\mathbb E_X H-\bar H)/16$。冻结经典 RH 提供源侧平方根余项，前文的平方坐标证书给出全尺度单侧兰道判据。在 $X=4096$，两端的判对率分别约为 $0.56379006$ 与 $0.56379963$。实验给出从算术源到方向读数的已指定耦合，把它解释成固有时还需要独立的时钟定律。[素数窗与平方坐标证书](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401634353)

<a id="ou-common-phase-double-arc"></a>

**两组原胞需要共用哪一个角度原点？** `MODEL / ARGUED` 取上一节共用整枚门的六比特制备。若实验室原点绕 $Z$ 轴有未知的均匀相位，两组共用一个原点时，正走与反走的平均密度矩阵各有秩 $26$。让两组各有独立的均匀原点，两个秩便都升至 $50$。在没有施加相对相位的基准试验中，两套装置的等先验最优判对率却同为 $9/16+\sqrt2/128$。按每组三比特的激发数分块，块内的最优测量在两套装置上都能达到这个概率。六个比特各有独立原点时，判对率降至 $9/16$。[激发数分块与联合谱](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402012172)

**相邻两弧等价，读完整倍弧又会得到什么？** 取有理单位旋子 $s=z+iv$，只给第二组三比特逐个施加相位门 $\operatorname{diag}(1,s^2)$。在 $a=110000$ 和 $b=000110$ 张成的子空间上，分别测量两种叠加 $(|a\rangle\pm|b\rangle)/\sqrt2$，记为 $+1,-1$，其余结果记零。两个字都有两个激发，六个比特的共同相位每次都相消。第二组三比特在两个字里分别有零个和两个激发，因而保留相对因子 $s^4$。用已知正走与反走的两批试验分别取均值，记它们之差为 $C_x$。原生门给出
$$64C_x=\operatorname{Re}(s^4)=2\kappa(1,s^2)-1=1-8z^2v^2.$$
右乘 $s$ 将弧 $(1,s)$ 送到 $(s,s^2)$，两段保真度同为 $z^2$。从起点直接比较两步后的终点，保真度则为 $(2z^2-1)^2$。例如取 $s=(3+4i)/5$，两段各自为 $9/25$，倍弧为 $49/625$，测得的 $64C_x$ 为 $-527/625$。这里的 $\kappa$ 是射影空间的平方重叠度，仪器的不变群是绕实验室 $Z$ 轴的共同 $U(1)$。倍弧信息由指定相位门编码。若两组三比特各有独立的均匀相位，测量同一对字时均值差为零。[倍弧读数与精确矩阵元](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402012172)

所选两字子空间的命中率在正走时是 $1/32$，反走时是 $1/64$，均与标记无关。命中后两种遍历给出同一归一化态，读到正号的条件概率恰为 $(1+\operatorname{Re}s^4)/2=\kappa(1,s^2)$。因此这一个端口可直接估计倍弧保真度，命中的频率另外携带方向信息。

交换到相差四分之一圈的测量基，用新的一批输出可读出 $64C_y=\operatorname{Im}(s^4)$。已知相对相位时，两项读数合给 $s^4$。若另有随机组间相位 $\chi$，复读数会乘上 $m=\mathbb E e^{2i\chi}$。用 $g=1$ 的参考制备可以除掉非零且稳定的 $m$。另一种方案使用十二比特，同批再作一套独立抽门的已知正走参考制备，两套共用当次的 $\chi$。将信号的跃迁 $|a\rangle\langle b|$ 与参考的反向跃迁配对，并加上厄米共轭，均值差为 $\operatorname{Re}(s^4)/4096$。更一般地，复读数测到信号与参考两组间相位差的二次谐波。两套偏移即使相差半圈，也给出与完全相同偏移一样的结果。这种比较以两倍制备和较小的信号换取逐次消去未知组间相位。[相位校准和同时参考](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402012172)

**哪一项读数能辨认小的线性偏移？** 取前文素数标记 $g=n/X$ 的 $z=2g/(1+g^2)$、$v=(g^2-1)/(1+g^2)$。在 $g=1$ 附近，$C_x(1)-C_x(g)\sim(g-1)^2/8$，而 $C_y(g)\sim(g-1)/16$。实部对平方坐标 $H=(zv)^2$ 的素数源与平滑参照之差有精确增益 $-1/8$。虚部需要独立检验其中心化梅林核。区间复算覆盖中频条带的 $1538$ 个矩形，结合端点界和低频正性，证明在 $1/2\le\operatorname{Re}s\le1$ 上只有归一化零点 $1$。冻结经典 RH 给出两项均值的正向余项，两项据此各有全尺度的单侧兰道检验。在 $X=4096$，实部均值差 $C_x$ 的素数读数约 $0.01304488$，平滑参照约 $0.01302573$。这些读数依赖指定的相位门、制备和测量，将它们换算为固有时还需独立的时钟校准。[有向测量、素数窗与梅林证书](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402012172)

<a id="ou-coherent-octant-handoff"></a>

**从 $L=3$ 转入新原胞时，怎样保留两帧的相位乘积？** `MODEL / ARGUED` 在上一节先检验是否命中两字子空间，同时保留其中的叠加。命中后逻辑比特为 $(|0\rangle+x|1\rangle)/\sqrt2$，其中 $x=s^4$。再取一帧相位为 $y$ 的独立制备，假定两帧使用已校准的相对角度原点。把偶校验字 $00,11$ 分别解码为 $0,1$，留下的相位恰为 $xy$，成功概率为 $1/2$。奇校验结果可以读出商 $y/x$。对于两次独立的正走原始制备，计入各自 $1/32$ 的端口命中率，这个乘积协议的总成功率是 $1/2048$。[保留相干的跨帧操作](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402361956)

这里假定制备者保留标记，合成仪器只收到各帧命中后的量子态。奇偶标签和相位相干须一起交给下一帧。模型中的输出是一个编码好的逻辑比特；若要把它嵌入真实八分胞，还需指定保留有向标架与父度规的物理通道。

若一次只给每帧的一份已命中制备，要求对独立未知的相位精确输出乘积，则 $1/2$ 已达最优。成功分支的两个输出振幅是 $x,y$ 的多项式，各变量次数至多一。目标纯态要求 $P_1=xyP_0$。在两帧可以各自选择的无穷多个有理标记上，这就是多项式恒等式，迫使 $P_0$ 为常数。对所有成功分支求和，量子操作的迹约束便给出上界。对 $k$ 帧同理，对每个输入都要精确时，命中后合成乘积的最优概率为 $2^{1-k}$。这项资源计算说明了原胞坐标重新编号以后，继续传递相干读数需要怎样的制备和操作。[精确合成上界](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402361956)

**第几帧开始会把相距很远的原始读数压到一起？** 对独立同分布的标记，设 $\mu=\mathbb E(s^4)$，合成后的条件可见度是 $\mu^k$。若各帧实际复用同一个标记，两帧给出的是 $\mathbb E(s^8)$。在素数窗 $X=4096$，这两个两帧读数的实部分别约为 $0.47113133$ 和 $0.43066500$。当前标记弧宽约为 $0.98971361$ 弧度，介于 $2\pi/7$ 和 $2\pi/6$ 之间。至多六帧时，可从合成值连续反推出弧内的平均可见度。七帧时，即使只用有理纯态，也能让输入弦距保持在 $0.8677$ 以上，同时让输出弦距趋于零。有理输入仍可精确区分，因为两个高斯有理数的比若为单位根，只能是 $1,-1,i,-i$，而原始弧宽小于四分之一圈。[窗口边界与有理反例列](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402361956)

**读数变小能否单独检验素数余项？** 对固定帧数 $k$，素数定理给出 $\mu_X\to\mu_*$，其中平滑参照满足 $0<|\mu_*|<63/64$。分解 $\mu_X^k-\mu_*^k$ 后，乘在 $\mu_X-\mu_*$ 上的因子趋于非零的 $k\mu_*^{k-1}$。因此合成后两个正交读数的全尺度双侧平方根界可以传回单帧，接上前节的兰道检验；冻结经典 RH 给出带 $\log^2 X$ 的正向界。若改取 $k(X)=\lceil32\log X\rceil$，单由素数定理已可在充分大尺度界定 $|\mu_X^k-\mu_*^k|\le2/\sqrt X$。这时可见度随深度衰减本身就能产生平方根量级。[固定深度和增长深度的推导](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402361956)

<a id="ou-octant-repeat-program"></a>

**保留奇偶结果，再给一份程序态，能补回失败的相位乘法吗？** `MODEL / ARGUED` 信号帧携带未知相位 $x$，程序帧携带独立未知的 $y$。用上一节的偶校验分支得到 $xy$。将奇校验分支解码为 $x/y$ 后，一份额外的 $y^2$ 程序可以再试一次。若依次供给 $y,y^2,\ldots,y^{2^{r-1}}$，连续 $j$ 次失败后留下 $x/y^{2^j-1}$，共 $r$ 次机会的成功率是 $1-2^{-r}$。这要求制备端能够提供倍角程序。若只给 $m$ 份相同的 $y$，并要求各角度的成功率恒定，最优值为 $1-2^{-m}\binom{m}{\lfloor m/2\rfloor}$。两份相同程序给出 $1/2$，第三份将它提高到 $5/8$。这里的资源数指已经命中端口的逻辑比特。[二项权重与奇偶操作](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402815076) · [重复程序态的原始研究](https://arxiv.org/abs/quant-ph/0505202)

**只在书中规定的角度窗口操作，两份相同程序可以保证多少成功率？** 相位 $y=s(g)^4$ 的辐角落在 $[0,A]$。取中点 $c=A/2$，令 $\xi=e^{ic}=s(G)^2$。允许成功率随标记变化，同时要求每次报成功都精确输出 $xy$。最差标记上的最优成功率为 $(1+\cos c)/3\approx0.62667891$。在角度中点，成功率达到 $2/3$。证明把所有成功分支的系数放在一个二阶格拉姆矩阵里。它同时受程序态相邻汉明重量的两个对角矩阵约束。窗口的反射对称性给出上界；一个秩一操作达到同一个值。该操作逐标记的成功率为 $p(y)=(1+\operatorname{Re}(y/\xi))/3$。[最差标记的上下界与达到它的操作](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402815076)

**成功样本改变了什么？** 把信号相位置为 $1$，以同一素数标记制备两份程序。$X=4096$ 时，原始输出相位的实部均值约为 $0.83487258$。只统计成功样本则约为 $0.83549188$，因为各标记的入选概率不同。若只想用成功与失败两种记录读出整个源均值，可分两批把仪器中心设为 $\xi e^{\pm i\gamma}$，其中 $e^{i\gamma}=(12+5i)/13$。两个设置在全窗的成功率均至少为 $0.54322852$。设 $P_+,P_-$ 是各设置下计入全部尝试的成功频率所估计的概率，则
$$\operatorname{Re}(\mathbb E y/\xi)=\frac{3(P_++P_-)-2}{2\cos\gamma},\qquad
\operatorname{Im}(\mathbb E y/\xi)=\frac{3(P_+-P_-)}{2\sin\gamma}.$$
两个概率各有至多 $\varepsilon$ 的误差时，这两个坐标的误差分别至多为 $3.25\varepsilon$ 和 $7.8\varepsilon$。两批需要使用同一标记分布。[入选偏差、成对计数与校准](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402815076)

只保留最优中心的成功标志也能作一次标量素数检验。中心化成功概率的两个端点相等，窗口内先升后降。将其梅林核在 $s=1$ 的归一化零点除去后，低频证书在 $16$ 个矩形上验证非零。中频使用 $1536$ 个矩形，高频从 $|\operatorname{Im}s|=859$ 起由端点界控制。冻结经典 RH 给出该成功率对平滑参照的正向平方根余项。固定窗口内，任一固定侧的平方根界乘固定对数幂若在所有充分大的整数尺度成立，相应的兰道论证也能从这一个计数传回临界线判据。此处读数依赖标记窗口与指定的量子操作。[成功计数的独立梅林证书](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402815076)

<a id="ou-octant-clock-exposure"></a>

**钟走慢了，还是某些标记比较容易入选？** `MODEL / ARGUED` 为 [§30.10 的时钟解释](https://github.com/the-omega-institute/trureturing-books/blob/a649d8cc7c5cd35968a34542256dc94e3d2b897a/books/quantum-geometry/zh/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md) 指定一次曝光实验。设实验室每单位固有时可供应 $\lambda$ 次已制备好的逻辑输入，固有时与坐标曝光之比为 $a$，于是每单位坐标时间的尝试率为 $D=\lambda a$。上一节的成功标志有方向依赖。对均值 $u+iv=\mathbb E y/\xi$，仪器参照为 $\xi e_j$ 时，每单位坐标曝光的期望成功数满足 $3r_j=D(1+u\operatorname{Re}e_j+v\operatorname{Im}e_j)$。这个实验只能辨认乘积 $D$。比较两地的 $D$ 来估计钟速比，需要独立校准两地的 $\lambda$ 及制备效率。[曝光模型与可辨认量](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403128362)

以下只使用成功计数。若另有完整尝试计数，可直接测 $D$。若只读 $D$，两个相反方向即可；若同时要读 $D,u,v$，一般混合源需要三个不同方向。取 $e_0=1$、$e_\pm=(-3\pm4i)/5$。它们按 $w=(3/8,5/16,5/16)$ 加权之和为零，故 $D=3\sum w_jr_j$。三项率各带至多 $\varepsilon$ 的绝对误差时，最坏误差为 $3\varepsilon$，达到所有精确线性估计器的下界。若用三个较亮而相近的设置 $1,(12\pm5i)/13$，同一误差会放大到 $75\varepsilon$。这是对指定绝对误差的比较。在 $a(\nu)=(1-\nu^2)/(1+\nu^2)$ 的路径模型内，$\nu=1/3$ 与 $1/2$ 的单站速率分别为 $4/5$ 与 $3/5$，等本地尝试频率时两站计数给出钟速比 $3/4$。[有理设置、路径算例与精确误差界](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403128362)

**一批事件可以同时测曝光和素数源吗？** 假定尝试服从齐次泊松过程，各次尝试独立抽取路径和算术标记，并与按 $w$ 随机分派的设置独立，每次只记录成功事件及其设置。曝光 $T$ 内的总数 $N$ 服从均值 $DT/3$ 的泊松分布。若 $N=n>0$，按三种设置分别得到 $n_0,n_+,n_-$ 个事件，则 $8n_0/(3n)-1$ 与 $2(n_+-n_-)/n$ 分别是 $u,v$ 的条件无偏估计。$n=0$ 的试验仍提供曝光信息。在相同 $D,T$ 下，素数源与平滑源的总数分布相同。两源留下的设置标签比例不同，例如 $X=4096$ 时零号标签在两个源中的条件概率分别约为 $0.73515997$ 与 $0.73480645$。在入射均值与坐标源均值相等时，两项坐标经标定旋转后承接前文冻结经典 RH 的余项界。[条件计数及其方差](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403128362)

**观察路径与算术标记相关时，读到的是哪一种平均？** 若局部尝试率随路径改变，入射源变成 $\mathbb E(ay)/\mathbb E a$。一个有理反例取标记 A、B 分别为 $g=1,5/4$。第一种制备所有路径取 $a=4/5$，两个标记各占一半坐标曝光。第二种制备一半曝光取 $a=1$，其中五分之一用 B；另一半取 $a=3/5$，全部用 B。两种制备中两个标记的尝试强度都各为 $2\lambda/5$。到达仪器的有标记泊松记录完全同分布，而 B 占坐标曝光的份额分别为 $1/2$ 和 $3/5$。要把冻结 RH 所控制的坐标源余项传给路径钟，需要给出路径曝光或标记与钟速的独立性。[不可辨认的两种路径制备](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403128362)

<a id="ou-octant-inverse-path-exposure"></a>

**沿原路返回，能抵消时钟对素数记录的取样偏差吗？** 在[八分弧元的路径模型](https://github.com/the-omega-institute/trureturing-books/blob/df5f44cf93c50c005c1d2d8f1d6d40dfb0bffec8/books/quantum-geometry/zh/ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md)中，时间与横向分量为 $a=(1-\nu^2)/(1+\nu^2)$、$b=2\nu/(1+\nu^2)$。沿弧反向时 $b$ 变号，$a$ 保持原值。若仪器以路径钟速 $a$ 取样，反向再测仍会偏重快钟。即便另设两个已校准的通道，分别测同一标记的累计时间分量 $T$ 与横向分量 $S$，当 $0\le\nu\le1/2$ 时，原标记总量 $M$ 也只能限定在 $\sqrt{T^2+S^2}\le M\le T+S/2$。例如 $20$ 份 $(4/5,3/5)$ 和由 $7$ 份 $(1,0)$ 加 $15$ 份 $(3/5,4/5)$ 组成的混合，都给出 $(T,S)=(16,12)$。下界来自三角不等式，上界来自 $a+b/2\ge1$，两种制备各达到一端。**ARGUED** [两端可达的条件与互易曝光实验](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403485650)

**什么额外读数能恢复坐标源的均值？** 对每个已到达的事件，若制备器能在同一个潜在路径上独立重制 $a|T\rangle+b|S\rangle$，可逐次测量直至首次读出时间端口。设此前共读到 $N$ 次横向端口，给事件的算术标记乘以 $w_N=\sum_{j=0}^N\binom{2j}{j}/4^j$。由于 $\Pr(N\ge j\mid a)=(1-a^2)^j$，二项级数给出 $\mathbb E(w_N\mid a)=1/a$。在已知总曝光且算术标记的测量与辅助制备在给定路径后独立时，期望加权总数正好补偿入射事件率中的 $a$。每次事件平均用 $1/a^2$ 个辅助态。在本孔径 $a\ge3/5$ 时，最多为 $25/9$ 个。**MODEL / ARGUED** [停止规则、二阶矩与标记的方差](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403485650)

给 $g=n/X$ 指定 $\nu=(g-1)/(g+1)$，在前文同一素数幂窗口测四副本奇偶标志。所测符号积 $Z$ 的条件均值为 $1/2-H$，其中 $H=(ab)^2$。标定后从 $1/2$ 减去符号均值便得到算术读数。这四个标记副本另计，且与各次辅助测量在给定路径后独立。$X=4096$ 时，路径钟加权均值约为 $0.02048646$，坐标源均值约为 $0.02064093$。每次至多测四个辅助态，连同达到上限的事件一起计分，在期望总量的比值上得到 $0.02064092707$，与坐标目标相差约 $-4.87\times10^{-10}$。若需在所有容许路径上控制截断偏差，可取 $m=\lceil\log X/(2\log(25/16))\rceil$。这样传到理想算术标记的额外偏差为 $O(X^{-1/2})$，可与冻结经典 RH 给该标记的余项合并。对单次实验还须计入有限曝光的统计误差。**CERT / ARGUED** [素数幂全枚举、截断上界与曝光成本](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403485650)

<a id="ou-octant-clock-purity"></a>

**只记录时间端口，会把八分弧元的纯度读数改变多少？** [§39.11 的八分弧元](https://github.com/the-omega-institute/trureturing-books/blob/f4eb3468fe5bff08100682897d9fb28c865ce423/books/quantum-geometry/zh/ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md)给出八个卦限和一个 $8\times8$ 密度矩阵。令第 $i$ 个地址控制路径态 $a_i|T\rangle+b_i|S\rangle$，其中 $a_i^2+b_i^2=1$。记录时间端口后只保留成功事件，得到 $K\rho K/\operatorname{tr}(\rho K^2)$，其中 $K=\operatorname{diag}(a_i)$。若 $0<l\le a_i\le h$，任一测量事件的概率相对原态最多改变 $(h-l)/(h+l)$。对纯态，写 $s=\langle K^2\rangle$。由 $s+lh\le(l+h)\langle K\rangle$ 和 $s+lh\ge2\sqrt{lhs}$ 即得迹距离上界。对混态，在纯化后使用同一计算。**MODEL / ARGUED** [上界、取等条件与测量协议](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403852033)

取八个等振幅地址。把符号三元组中恰有一个负号的三个地址指定为快钟，取 $a_i=1$，其余五个取 $a_i=3/5$。时间端口的成功率为 $3/5$。快钟组的份额从 $3/8$ 上升至 $5/8$，一个分组计数就读足迹距离上界 $1/4$。在同一组地址上完全去相干，原态的纯度为 $1/8$，条件态的纯度为 $3(5/24)^2+5(3/40)^2=19/120$。对强度为 $\eta$ 的部分去相干，纯度差为 $\eta(2-\eta)/30$。八个对角位置与五十六个非对角位置的计数给定后，实际读到的线性熵仍取决于选择了哪些事件。**ARGUED** [分账与其他观察基的检验](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403852033)

[§38.18 的双侧门](https://github.com/the-omega-institute/trureturing-books/blob/f4eb3468fe5bff08100682897d9fb28c865ce423/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)给出另一项检验。在原四元数坐标内，六十四门中八门保留纯虚三维切面，其中两门还保留上述快钟组三个标签。若改在输出锚点 $u=LR^{-1}$ 重置标架，从左乘 $u^{-1}$ 后得到 $RxR^{-1}$，有十六门保留快钟组。从右乘 $u^{-1}$ 则得到 $LxL^{-1}$。两种约定同时保留原快钟组的有四门。**CERT / ARGUED** [全部 64 门的有理枚举](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403852033)

要把这个切面接到冻结经典 RH 控制的算术量，使用前文四副本符号积 $Z$，记 $H=(zv)^2$，则 $\mathbb E(Z\mid g)=1/2-H(g)$。读到 $+1$ 时以 $5/16$ 的概率分派至快钟组，读到 $-1$ 时用 $9/16$。这是一次经典随机制备。经时间端口选择后，成功事件中快钟组的概率为 $Q(x)=25(3+x)/(120+16x)$，其中 $x=\mathbb E H$。因 $Q(x)-Q(y)=1800(x-y)/[(120+16x)(120+16y)]$ 且 $0\le x,y\le1/4$，素数源与平滑源之差的符号以及原有余项的量级均可从该读数恢复。$X=4096$ 时两源分别给出 $0.62757303$ 与 $0.62759208$。这个实验指定的是无量纲的概率分派，实际钟速和引力场还需要独立标定。**CERT / ARGUED** [两处算术窗口与逆公式](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403852033)

<a id="ou-octant-equal-cuts"></a>

**同一个八分弧元换观察坐标，哪些钟速分配能保留？** 以 $(x,y,z)\in\{\pm1\}^3$ 标记八个地址，把输出锚点平移回原点后，[§38.18 的六十四门](https://github.com/the-omega-institute/trureturing-books/blob/f4eb3468fe5bff08100682897d9fb28c865ce423/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)给出八种卦旋子的共轭作用。每种作用都保持符号积 $xyz$，同一符号积的四个地址彼此可达。因此要让全部门都保留各地址的钟速，充要条件是在两个四地址集合内各取一个常数。单位种子的模四整除门恰在内、外卦符号积相等时通过，共 $4^2+4^2=32$ 对。若两类振幅取 $1$ 和 $3/5$，对八个等振幅地址测时间端口，成功事件中快钟组的份额从 $1/2$ 变成 $25/34$。**ARGUED / CERT** [门作用、分组条件与部分去相干](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404205368)

**一次与两次正交，在哪一种观察下等效？** 固定四元数步 $r=[1:1:0:0]$。右移一步把有向弧 $(1,r)$ 送到 $(r,r^2)$，两条相邻弧具有完全相同的投影保真度。若都从 $1$ 出发，位移 $r$ 与 $r^2$ 相对起点的保真度则分别为 $1/2$ 与 $0$。在 Hopf 投影中，它们绕第一坐标轴转过 $90^\circ$ 与 $180^\circ$。观察轴与第一轴的点积为 $c$ 时，测得的量子比特返回概率分别为 $(1+c^2)/2$ 与 $c^2$。一个固定观察轴只有在 $c^2=1$ 时才给出相同读数，此时两条投影都静止。**ARGUED** [原始有向弧与投影测量](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404205368)

给两种程序各选一个有理观察轴。对一步程序取 $(31,12,36)/49$，对双步程序取 $(41,12,24)/49$。第一拍后两者的返回概率恰为 $1681/2401$。保持各自观察轴，连续走两拍后才测量，返回概率变成 $961/2401$ 与 $1$。一般地，若第一拍的读数相等，再要求第二拍也相等，就会迫使两个观察轴都与旋转轴平行。**ARGUED / CERT** [四拍分数表](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404205368)

还可用前文的四副本素数标记选择这两个程序。固定四副本实验的制备与测量轴，随后只传递经典标签。对测得的符号积 $+1,-1$，分别以 $5/16,9/16$ 的概率选择一步程序，因而在标记 $g$ 上其概率为 $(3+H(g))/8$。下游只读相对于各自起始方向的返回测试位，所有试验有相同的外部曝光。第一拍在每个 $g$ 都产生相同的返回概率。第二拍才出现算术信号，正交输出的概率为 $180(3+\mathbb E H)/2401$，精确传递原标记的单侧符号和冻结经典 RH 余项。$X=4096$ 时，素数源与平滑源的第二拍概率差约为 $-0.0000114850$。读出的是这个测量协议的差异，换算为物理钟差还需要时钟标定。**MODEL / ARGUED / CERT** [路径选择和两处素数幂窗口](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404205368)

<a id="ou-octant-two-cycle-power"></a>

**保持第一拍相同，第二拍最多能分开多少？** 延续前文的两种旋转程序。要求两个观察轴都是有理单位向量，并严格匹配第一拍返回概率。若它们的轴向分量为 $c,d$，就有 $2d^2=1+c^2$。第二拍出现正交输出的概率分别为 $e=1-c^2$ 与零。以轴坐标的最小公分母计算制备成本，能出现非静止匹配的最低分母是 $49$。若允许分母 $137$，可取轴 $(7,36,132)/137$ 与 $(97,84,48)/137$。首拍返回概率都是 $9409/18769$，第二拍的 $e$ 达到 $18720/18769$。从 $137$ 到 $4096$ 的每个整数预算下，这都是最大值。证明将匹配条件化为本原勾股数组，再检验横向两坐标的平方和。对一族勾股参数做有理二分，还能让 $e$ 任意接近 $1$；恰取 $1$ 时会要求有理数 $d$ 满足 $d^2=1/2$。这里的成本只计公共分母。**ARGUED / CERT** [整数穷举与有理轴构造](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404661798)

**哪一个四副本符号该送进可见的程序？** 保留时间顺序，外部给每次试验相同曝光，下游只收第二拍输出的一位。记负符号的概率为 $t=1/4+\mathbb E H/2$。只在负符号时启动一步程序，否则启动双步程序，正交概率就是 $et$。在所有固定的随机分派方法里，这个选择使两个候选算术源输出的亲和度最小，也给出最大的局部费舍尔信息。对任意 $t\in[1/4,3/8]$，分母 $137$ 的观察轴保留至少 $11700/11749$ 的直接符号测量信息。冻结经典 RH 约束原标记的余项，计数分布另由这里的独立制备和测量设置确定。**MODEL / ARGUED** [最优分派与信息界](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404661798)

两个候选源的微小差异需要多少次观测才能分辨？在 $X=4096$ 的指定窗口，正交概率分别约为 $0.2596408483$（素数源）和 $0.2597172470$（平滑源）。两源等先验，设置已标定，重复独立制备。仅用这一个比特判别源时，最优平均误判率在 $356451249$ 次后仍大于 $5\%$，在 **356451250** 次后首次低于 $5\%$。这些风险由两侧二项尾和的区间界给出。若两源另有各自未知的相对效率漂移，绝对值上限须小于约 $0.01471\%$ 才能保证这个窗口的期望差仍取原符号；两源共用同一个正增益时，符号自动保留。**CERT / ARGUED** [相邻次数的误判率与标定界](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404661798)

<a id="ou-projective-scale-prime-gate"></a>

**同一条射影射线能决定整数门是否通过吗？** 在 §38.18 中，32 个双侧门是带符号的置换，其余 32 个门的矩阵元都是 $\pm1/2$。对非零整数四元数 $q$，后一类门通过当且仅当 $\eta=\lVert q\rVert^2\bmod2$ 为零。门通过时保持范数。若观察者只读取每步的射影射线及整除结果，并完整保留中间整数寄存器，则任意长程序的全部读数由初始射线和 $\eta$ 决定。两者也都是必需的：例如取 $q=(1,0,0,0)$，任一半整门都拒绝 $q$、接受 $2q$。同一门对 $2q$ 与 $4q$ 均放行。**MODEL / ARGUED** [整数寄存器的等价类](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7417177698)

在前述三级八分球中，根轴 $y,z$ 各只属于一个末级三角，即 $111$ 与 $222$。把三个角向观察方向反演，能到达这两处的唯一奇地址是模 64 的余数 $21$。保留原来的素数幂取样和射影态，只在余数 $21$、方向 $0$ 或 $1$ 时把输入整数寄存器再乘二，两根轴就都能接受等待时间比较。这里规定倍率取正整数，最小值为 2。若原寄存器为本原向量的三倍，允许有理倍率时，乘 $4/3$ 就能得到可整除的四倍向量。窗口左端点 $X=4096$ 时，该余数恰由素数 $4373,5077$ 提供。比较图的秩从 42 变为 44。若每次在读取地址后选择一个方位，同一窗口需要 317 次独立尝试，才有至少 95% 的机会访问两根轴各一次；预先独立均匀选方位时需要 739 次。次数衡量访问机会。钟速差的误差仍取决于读出噪声和定标。**MODEL / ARGUED** [两个素数与最小整数倍率](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7417177698)

<a id="ou-octant-two-native-gates"></a>

**能直接用 §38.18 的整除门做出首拍等效、第二拍可分的实验吗？** 取 $h_0=(1,1,1,1)/2$、$h_1=(1,1,1,-1)/2$，令一条指令 $W$ 先作用双侧门 $(h_1,h_0)$，再作用 $(h_0,h_0)$。因此 $W(q)=j q\overline{h_0^2}$。甲程序每拍执行 $W$，乙程序每拍执行 $W^2$。两者共用整四元数种子 $(1,0,1,0)$ 和分析射线 $(1,1,3,-1)$，在指定拍数结束时读一次平方保真度。第一拍的两个读数都是 $0$。连续两拍后，甲仍是 $0$，乙为 $2/3$。每个中间门的四个分子都可被 $4$ 整除，输出保持为互素整数坐标。若只用一枚原生门 $G$，因 $G^3=I$，第二拍只会交换 $G$ 与 $G^2$ 在第一拍产生的两种状态。于是对同一初态和固定分析器，要让首拍同分布而第二拍有差异，至少需把两枚原生门组成一条重复执行的指令。**ARGUED / CERT** [门序、分析器与逐步整除复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405191744)

**哪些种子可以一直走下去？** 整四元数若满足范数平方 $S\equiv2\pmod4$，任意双侧门都将它送到具有两个奇坐标的整四元数。理由是赫尔维茨整数环在乘法下封闭，其中四个坐标全为半整数的元素具有奇范数平方。若种子互素，输出也互素，因为逆门只有二的幂次分母。对上面的 $W$，用有理分析射线消去第一拍的两种状态后，对乙程序第二拍的响应至多为 $3/4-1/[4(S^2-1)]$。这个上界可由一列佩尔方程的本原整数解逐个达到。例如种子 $(2,5,2,5)$ 有 $S=58$，取合适的共用分析射线就读到 $2522/3363$。这里测量的是四元数记忆寄存器的投影；换成 Hopf 投影后的三维方向，需要重新指定分析器。**ARGUED / CERT** [相同读数的上下界与有理种子序列](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405191744)

用前文四副本的负符号选择乙程序，并对每次制备给定相同的试验次数。设上述第二拍的乙读数为 $s$，算术标记均值为 $x=\mathbb E H$。按平方保真度给出点击概率时，第一拍的正输出始终为零，第二拍的期望读数为 $s(1/4+x/2)$。因此冻结经典 RH 控制的素数源余项在原生门读数中乘以确切因子 $s/2$。在 $X=4096$、$S=2$ 时，素数源与平滑源的读数分别为 $0.17354698$ 和 $0.17359804$。每拍的门调用数由程序选择决定，把这些概率换成每单位时间的计数率需要另测每次调用的耗时。**MODEL / ARGUED / CERT** [算术分派与两处有限窗口](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405191744)

本例按给定次序调用整除门。所选复合门在射影态上的阶为六，在保留四元数符号时阶为十二，且 $W^6=-I$。自选第一枚可整除分式的程序还需给出优先表与停机规则。

<a id="ou-octant-signed-path-sum"></a>

**把全部原生门路径算进去，还能读出第二拍吗？** 从 §38.18 的六十四门中均匀、独立选两枚，合成 $W$，一条路径有 $64^2=4096$ 个可能地址。每次试验固定已选的 $W$。若观察者只看四元数记忆，且不知道经典抽取的地址，则 $W^2$ 与 $W^4$ 的输出在每个输入上完全同分布。因为词与逆词等概率，而在射影作用中 $W^6=I$、$W^4=W^{-2}$。即使重复抽样，也不会显出此前固定词实验中的算术差异。**ARGUED / CERT** [逆词配对与地址选择](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405703574) 若控制器能告诉观察者一位与路径方向有关的信息，经典抽样也能留下信号。在初态 $(1,0,1,0)$ 上读四元数的标量坐标，筛出首拍两程序和第二拍单倍词都必定读零的路径，再要求第二拍双倍词有非零读数。4096 条路径中有 512 条满足条件。对其余路径记零，双倍词按全部试验计的第二拍点击率为 $1/16$。

现在把这 4096 个地址制备成等幅叠加，保留每个受控门的四元数符号。每侧两枚卦旋子的乘积 $U$ 若为整数单位，就给该侧地址相位 $-1$，若为半整数单位则给 $+1$。在左右地址寄存器上投影到这个已标定的等幅参照态。对固定输入记忆，每个试验计一次。地址各侧在幂次 $1,2,4$ 的带符号振幅均值分别为 $0,0,-3/4$，故双侧指定端口的点击概率分别为 $0,0,81/256$。在 $X=4096$，用前文四副本负符号选择每拍执行双倍门词的程序，第二拍素数源与平滑源的点击率分别约为 $0.08236702$ 与 $0.08239126$。两源期望差为原算术标记差的 $81/512$，从而接上冻结经典 RH 的余项。这个测量需要相干控制和地址间的相位参照。**MODEL / ARGUED / CERT** [带符号的有限路径和与素数幂复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405703574)

**八个对角块和五十六个非对角块在这里怎样被测量？** 只对四个三爻地址寄存器中的一个施加强度 $\eta$ 的去相干，保留其余寄存器。对纯联合制备，地址与记忆的联合纯度为 $\mathcal P_\eta=1/8+(7/8)(1-\eta)^2$。指定端口的素数差相对完全相干时的比值为 $R=1-7\eta/8$，其中两次采用同一对源且相干时的差非零。因此可用两个不同的测量检验 $\mathcal P_\eta=1/8+(8R-1)^2/56$。若把全部 4096 个地址完全去相干，每次指定端口的概率都是 $1/4096$，素数差消失。**ARGUED / CERT** [单个卦寄存器与全部地址去相干的计算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405703574)

保持首拍两个程序的输出均为零，第二拍能读到多少取决于可用的测量。对十二个地址位做 Walsh 测量，只报告左右两侧是否**至少有一侧**六个位都显示负号，就能把双倍词的点击概率提高到 $207/256$。允许在地址上任意联合测量、并要求对未知记忆普遍有效时，投影扣除前两种状态的共同支撑空间，最优值为 $1139397/1360216$。若连记忆也可一起测量，格拉姆投影给出可达上界 $15/16$。三者使用相同的门词分布和输入；实现这些投影所需的门数还要另行标定。**ARGUED / CERT** [三种观察权限的精确界](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405703574)

<a id="ou-octant-reflection-transfer"></a>

**原胞的一拍路径是否保持反射正性？** 每次从 §38.18 的 64 个双侧旋子门中独立均匀抽一门。沿有限射影轨道行走，从均匀平衡分布出发，以 $T$ 表示一步转移。将时间切面放在相邻两次记录的中点，对未来读数 $F$，镜面两侧的相关量等于 $\langle f,Tf\rangle$，其中 $f(x)$ 是给定首个未来状态 $x$ 的条件均值。因此每个读数都有非负相关，当且仅当 $T$ 半正定。初态 $(3,2,1,0)$ 的轨道有 48 态，转移谱为 $1,1/4,0$，重数为 $1,2,45$。初态 $(2,5,2,5)$ 的 72 态轨道则多出四个 $-1/2$ 模式。这两个本原初态都准许逐门整除；隔两步记录，两条轨道的转移都变成半正定的 $T^2$。书中每个子胞内部的格拉姆正性，和相邻两次观测之间的正性，在这里各有可重做的检验。**MODEL / ARGUED / CERT** [轨道、时钟与谱的推导](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406078503)

**怎样在同一原胞上读出素数余项？** 令 $x$ 为前文素数幂窗或平滑参照的算术标记均值。每个记录间隔重新抽取独立四副本符号，其为负的概率是 $t=1/4+x/2$。符号为负就连续抽两次门，符号为正就抽一次。在 48 态轨道上，两种源在每个单独时刻都给均匀分布。观察者只要比较相邻两态是否重合，就可读得
$$\Pr(X_{j+1}=X_j)=\frac{\operatorname{tr}((1-t)T+tT^2)}{48}=\frac{15}{512}-\frac{x}{256}.$$
这个等式把冻结经典 RH 在上游给出的算术余项原样乘上 $-1/256$。在算术窗尺度 $4096$，素数源的返回率约为 $0.02921625$，高出平滑源约 $5.9843\times10^{-7}$。**ARGUED / CERT** [素数幂枚举与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406078503)

在 72 态轨道上取有理阈值 $a=207/10000$，记 $t_a=1/4+a/2$。遇到正、负源符号时，分别以 $(2-t_a)/3$、$(3-t_a)/3$ 的概率运行两步，其他情况下运行一步。四个原本为负的模式获得本征值 $(x-a)/8$。其余模式都非负，故所有相邻记录满足反射正性恰在 $x\ge a$ 时成立。在尺度 $4096$ 的素数窗，这四个本征值约为 $-7.3841\times10^{-6}$；到了 $65536$ 则为正。将两步的总概率提高到至少 $2/3$，可以用同一组门修复正性；转移算子所需的最小改变量恰为 $\max(0,a-x)/8$（平衡分布的算子范数）。这项结果用到指定的路由和观测时钟。从有限路径过程得到洛伦兹时空、因果传播和物理时间单位，仍是独立的证明义务。**MODEL / ARGUED / CERT** [同量上下界与修复代价](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406078503)

固定有理阈值检验的是这一水平。若要跟踪随尺度收紧的平滑余项，把平滑均值围入有理区间 $[l,u]$，改用中点标定，所得负部的误差至多为 $(u-l)/16$。在不同记录间隔复用同一标记会产生记忆，需要单独计算镜面相关。

**同一条路径，只看八个卦限时还能看见负模式吗？** 取初态 $(1,2,4,9)$ 的 144 条射影射线，将首坐标定为正，只记录其余三个坐标的正负。轨道上没有零坐标。四个偶校验槽各含 12 态，四个奇校验槽各含 24 态。逐态枚举全部 $144\times64$ 次转移，得到同槽内每个起点都有相同的出槽概率。偶槽向每一槽分配 $1/8$；奇槽向每一偶槽分配 $1/16$，向每一奇槽分配 $3/16$。八槽记录本身构成马尔可夫链，其一步谱为 $1,1/4,0$，所以观察者用任意长的八槽记录做镜面对照，都得到非负反射形式。给同一观察者增加一位信息，记录左旋子是否位于四元单位所成的四元子群，就可在同一轨道和同一时钟上检出 $-1/2$ 模式。**MODEL / ARGUED / CERT** [八槽与附加一位的逐态检验](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406078503)

现将 144 条射线标签制备成振幅均为 $1/12$ 的纯态，把八槽标记写入寄存器，再去掉槽间相干。八个对角块的权重为四个 $1/12$ 和四个 $1/6$。联合态剩余纯度是 $5/36$，纯度损失是 $31/36$，比八槽等权时的 $7/8$ 小 $1/72$。这个纯度底值还能从上述经典路径的远间隔重复读数得到。沿用两步概率 $p=2/3+(x-a)/6$，记 $\lambda=1/8-(x-a)/32$。对相隔 $k\ge1$ 次记录的同槽概率，有 $C_k=5/36+\lambda^k/9$。相邻同槽概率把算术差乘上 $-1/288$；在尺度 $4096$，素数源比平滑源高约 $5.31935\times10^{-7}$。**ARGUED / CERT** [纯度、五个间隔与双窗复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406078503)

**只转动观察者的正交切面。** 保持同一初态、同一组门、同一单步时钟，改为读取 $(1+2k)q(1-k)$ 的三个虚坐标符号，仍将实坐标定为正。这个变换将模方乘以 $10$，在射影空间给出一组旋转后的正交轴。144 态中有 14 态落入三个虚坐标均负的槽 $A$。9216 次等权有向转移中，有 80 次两端都在 $A$。同一事件隔一步的协方差因此为 $80/9216-(14/144)^2=-1/1296$。原坐标下的八槽记录通过反射正性检验，转动探测器后只读一位就能检出负值。两种观测的输出统计不同；要把它们解释为同一物理过程的等效描述，还需给出门动力学与观察者共同变换的对称律。**MODEL / ARGUED / CERT** [正交切面、逐次计数和算术阈值](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406078503)

<a id="ou-two-stationary-clocks"></a>

**同一个观察者第一拍看到相同结果，能否在第二拍读出两种时钟？** 仍取 $(1,2,4,9)$ 的 144 态平衡轨道。每个基本门的左、右旋子各有一个模三陪集坐标，记射线相对初始参照的两坐标为 $i,j$。在九格中对 $(0,0),(0,1),(1,0),(2,2)$ 报一，其余格报零。从平衡态开始，只读起点与指定终点。两套程序每个记录间隔分别走一个或两个独立抽取的原生门。第一间隔结束时，两位输出的整个联合分布相同，同值概率都是 $5/9$。第二间隔结束时，两者分别给出 $5/9$ 与 $37/72$，同值概率相差 $1/24$。同一观察者在第三个基本门处读到的中心化协方差是 $-1/324$。这明确指定了“第一拍等效”所针对的观测量与记录时刻。**MODEL / ARGUED / CERT** [九格观察者与精确联合分布](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7407604140)

在所有固定二元探测器中，这个 $1/24$ 是可达上界。允许探测器读取完整射线，并在两端独立随机报位。给定各陪集的平均报一概率，在九个等权格上分解为行列均值变化和剩下的交互项，其方差分别为 $A,B$。对应转移本征值是 $-1/2,1/4$。第一间隔两程序同分布恰要求 $B=4A$。九个 $[0,1]$ 内数的方差至多是 $20/81$，故第二间隔同值概率差 $27A/32\le 1/24$。上述四格取得等号。若按前文算术标记均值 $x$ 以 $1/4+x/2$ 的概率选择双步程序，并在本次试验的两个间隔内维持这一选择，第二间隔的同值概率为 $157/288-x/48$。在窗口尺度 $4096$，素数源的同值概率约 $0.54470887$，比平滑源高约 $3.19161\times10^{-6}$。**ARGUED / CERT** [同量上下界与素数幂窗复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7407604140)

若保留中间一拍，读取起点、中点、终点的三位记录，同样的第一间隔校准给出单次试验总变差上界 $1/24$，上述四格探测器仍达到它。对固定的次优探测器，中间位却可以增加信息。例如按行取报一概率 $(0,1,1;1,0,4;1,4,0)/4$，两种时钟的端点记录总变差为 $3/128$，保留中间位后为 $5/192$。此处每次报位独立用当地概率抽取。**ARGUED / CERT** [三位记录的上界与连续参数证书](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7407604140)

<a id="ou-matched-orthogonal-routes"></a>

**一次正交与两次正交，什么时候到达同一个终点？** 取 §38.18 的一枚单侧卦旋子 $g$，用共轭作用观察一根有向坐标轴 $u$。它将 $u$ 送到与之垂直的轴 $v$。在八枚卦旋子中，恰有四种有序分解 $(h,k)$ 给出 $kh=\pm g$。四条绕行都先从 $u$ 转到第三根轴 $z$，再从 $z$ 转到 $v$，每段都是直角。三种分解给 $+g$，一种给 $-g$。于是对每枚双侧门 $(g_L,g_R)$，十六条两步路线在**每个四元数输入**上都与直接路线射影等效，其中十条保留带符号输出，六条反号。在三维方向球面取最短弧，直接路线长四分之一圈，绕行长半圈。把这两个过程称作同一拍，还要指定采样或传播时钟。**MODEL / ARGUED / CERT** [八枚旋子的分解与等终点检验](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7408135587)

**沿同一组弧核对贝里相位。** 令 $F_{uv}=(1+u\times v)/\sqrt2$ 表示沿最短弧的平行输运提升，$E_u(s)=(1+su)/\sqrt2$ 表示绕输入轴加上的扭转。直接门有精确分解 $g=F_{uv}E_u(s_g)$，其中 $s_g=2\langle\operatorname{Im}g,u\rangle=\pm1$。绕行和直接最短弧的相对提升是 $E_u(\sigma)$，$\sigma=\det(u,z,v)=\pm1$ 是八分球取向。在正自旋本征线上，这给出 §30.10 约定下的几何相位 $e^{-i\sigma\pi/4}$。再计入两步门的轴向扭转 $s_1,s_2$ 和直接门的扭转，整数 $\sigma+s_1+s_2-s_g$ 只取 $-4,0,4$，正好决定双路线在旋量层的相对符号。**ARGUED / CERT** [192 个有向选择的整数等式](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7408135587) 从完整射线恢复左右两根轴，用的是 $(1,2,4,9)$ 所在的 144 态轨道，其稳定子平凡。对其他初态，仍有射影终门恒等式。若沿每枚卦旋子的恒定生成元连续执行，方向绕体对角线走过小圆弧，每段长 $(2\pi/3)\sqrt{2/3}$；最短大圆弧的贝里相位需要相应的输运约定。

**相位标尺有偏移时还能读到算术差吗？** 均匀选同一个双侧目标。直接程序在干涉仪两臂执行同一直接门，标定暗端概率为零。绕行程序让两臂各自独立、等概率地选择该目标的一条两步分解。即使 64 枚门各自带任意固定复相位，只要相位在各次调用中稳定且两臂匹配，绕行的全试验暗端率 $S$ 仍满足 $3/8\le S\le1/2$，两个端值都能达到。规范实提升给出 $S=15/32$。以素数标记均值 $x$ 按 $1/4+x/2$ 的概率调用绕行程序，故素数与平滑源的暗端差等于标记差乘以 $S/2\in[3/16,1/4]$。在尺度 $4096$、规范提升下，素数源的暗端率约为 $0.12202522$，比平滑源低约 $3.59056\times10^{-5}$。用全绕行试验标定 $S$ 后即可反推 $x$。这条界依赖两臂共用相位稳定的有控旋子实现和均匀的目标分布。**MODEL / ARGUED / CERT** [相位界的证明、等号例与两个素数窗](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7408135587)

**同一拍抵达，也能让两条路线的内部时钟相同吗？** 采用给定的有理速率律，$v=2\nu/(1+\nu^2)$，$c=(1-\nu^2)/(1+\nu^2)$，允许途中停留和分段匀速。把实验室一拍定为单位时长，以最高速一拍可走的距离为长度单位。直接弧长 $r$、绕行弧长 $2r$。直接路累计钟读数至少是 $1-r$，绕行路至多是 $\sqrt{1-4r^2}$。两个钟能精确校准到相同读数，当且仅当 $r\le2/5$。在临界值，直接路用 $2/5$ 拍以单位速移动，其余时间停留。绕行路全程以 $4/5$ 移动，两路内部时钟都走 $3/5$ 拍。若仪器只允许在 **64 个等时刻度**的边界改速，此时直接钟最少走 $97/160$ 拍，绕行钟最多走 $3/5$ 拍，最小差恰为 $1/160$。这是对时钟另加的采样约定。把 $r$ 降为 $3/8$，同一台仪器又能精确给出 $5/8$ 对 $5/8$。**MODEL / ARGUED / CERT** [有理调速、等钟界与 64 刻度证书](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7408135587)

<a id="ou-crt-matched-detours"></a>

**让素数幂本身选路。** 固定上文的双侧目标和规范实旋子提升。对与 $40$ 互素的素数幂 $n$，左侧按 $n\bmod5$、右侧按 $n\bmod8$ 各选一条两步路线。两侧都把单位剩余类 $1$ 分配给唯一反号的分解，其余三类分配给三个正号分解。取一枚模 $40$ 单位 $a$ 作仪器设置，改用 $an$ 编址。直接参考臂与绕行臂到达相同射影终点；两项整除 $5\mid an-1$ 和 $8\mid an-1$ **恰有一项成立**时，干涉仪的暗端报一。以冯·曼戈尔特权重统计，在尺度 $4096$ 和 $65536$，设置 $a=1$ 给出的单位样本暗端率分别约为 $0.37842061$ 和 $0.37768678$。第二个窗内 $5^7$ 的权重 $\log 5$ 另行记账。**MODEL / ARGUED / CERT** [实际素数幂的原生门寻址](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7408825313)

把十六个单位剩余类写成 $4\times4$ 方格。每个设置点亮六格，任意两个不同设置共有两格。令 $A_{ar}$ 表示设置 $a$ 是否点亮剩余类 $r$，$M$ 为单位样本总权重，$D_a$ 为暗端原始权重。由 $A^\top A=4I+2J$（$J$ 为全一矩阵），可从记录恢复逐类权重 $w_r=(\sum_a A_{ar}D_a-2M)/4$。若全部设置只给出单侧界 $D_a-3M/8\le B$，利用十六项中心化读数之和为零，还可推出 $-5B/2\le w_r-M/16\le3B/2$。**ARGUED / CERT** [反演公式、单侧界与逐类复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7408825313) 这里十六个设置是仪器可选择的十六种寻址规则。模 $40$ 的剩余信息进入受控门的编程输入。若要求把未知剩余类先存入一份量子态，随后才任选设置，并要求每种设置都给出精确确定的暗位，则不同剩余类对某项设置必然给出相反结果。相应态的支撑须两两正交，这种一次制备、零误差的编程寄存器至少需要十六维。直接从已知整数经典编址时可用四位存储。

同一批记录区分两种数论输入。把每次暗端事件再按已有几何标记 $H(n/X)$ 加权，汇总十六个设置并除以六，即恢复单位样本的全部标记权重。补回 $2,5$ 的幂便得到原先由冻结经典 RH 控制的平均数。若要对**每个剩余类**给出所有大尺度上的平方根余项，使用冻结的狄利克雷零点定理和等差数列的显式公式估计。在固定窗宽比例下，反过来给出十六个设置的全部单侧平方根界，也可通过上述反演、逐窗求和和对数导数的解析延拓，控制模 $40$ 各非主特征的零点位置。有限两窗只复算实际数值。**ARGUED** [输入定理、正向估计与逆向论证](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7408825313)

此处的全尺度逆命题使用十六个设置的全部单侧原始读数。若仪器只扫描干涉条纹而未标定相位原点，测得的是绝对可见度 $|1-2D_a/M|$，还须用相干参考臂确定符号，才能恢复暗端率。

<a id="ou-octarcon-rational-clock-parity"></a>

**同一拍内，两条路线的有理钟数能否精确相等？** 把八分弧元的一次直接转向与两次正交转向放在同一实验室节拍内。沿用前文的等弧长约定，每条正交边长 $r$。另将一拍均分为 $N$ 个时段，单段速度 $v$ 和钟速 $c$ 都取非负有理数，满足 $v^2+c^2=1$。直接路线和绕行路线的速度总和分别为 $R=Nr$ 和 $2R$，各自的固有钟读数为 $N^{-1}\sum c$。这里时段数是观察者的取样选择。原胞的 $4^3=64$ 计数本身只给出角向地址数。**MODEL** [《量子几何》§39.11 八分弧元与克莱因 64 胞](https://github.com/the-omega-institute/trureturing-books/blob/d43eb5b4d6f757fa4b12f1d0f893870890a4ab6a/books/quantum-geometry/zh/ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md)

写 $(v,c)=(a/h,b/h)$ 为本原勾股三元组。平方模四说明 $h$ 为奇数，$a,b$ 一奇一偶。因此在奇分母有理数中 $v+c\equiv1\pmod2$。逐时段相加，两路钟数完全相同的必要条件是 $R\equiv0\pmod2$。在 $N=64,\ r=25/64$ 时，实速率允许两路等钟，有理速率则留下非零钟差。若全部坐标有共同分母 $L$，其绝对值至少为 $1/(64L)$。**ARGUED** [同量比较、实数可行区间与模二证明](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7409520584)

只用速度 $0,3/5,4/5,1$ 就能使差值从两侧取到这个下界。按这四种速度依次列出时段数量，直接路线为 $(39,0,0,25)$。绕行的每条边可选 $U=(0,4,27,1)$ 或 $V=(0,3,29,0)$，两者都有 32 段、速度和都是 25，钟速和分别为 $97/5$ 与 $99/5$。于是 $UU$ 和 $UV$ 对直接路线的固有钟差分别为 $-1/320$、$+1/320$。若一拍细分为 $64J$ 段，将各副本的第一边全部走完再转一次，在 $J$ 条第二边中使用 $h$ 次 $V$，钟差为 $(2h-J)/(320J)$。取 $J=2,h=1$，两路同拍抵达，固有钟都精确读出 $39/64$。本例允许钟速为零的光速段，也允许在刻度交界瞬时换速。若保持 64 段、放开坐标分母，则两侧钟差都可任意逼近零。书面证明用 $y^2=x(x-49)(x+51)$ 上的无穷阶有理点构造所有这些有限时序。**ARGUED / CERT** [有理时序、椭圆曲线构造与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7409520584)

本实验把八个卦限编号写成八个可区分的正交记录。§38.18 的八枚四元数旋子自身的格拉姆矩阵秩为四。八卦限密度矩阵还提供一个能实际比较的读数。测量前四个卦限的总概率 $p$，命中选 $UV$，其余选 $UU$。只压低非对角元的去相干保留 $p$。八卦限等幅制备时，平均钟差为零，每次钟差的绝对值均为 $1/320$，而完全去相干把纯度从 $1$ 降到 $1/8$。对实际素数幂 $n$，按上文的几何标记 $H(n/X)$ 制备 $p(n)=1/2+(H(n/X)-207/10000)/4$。以冯·曼戈尔特权平均，带符号钟差恰为 $(x_X-207/10000)/640$，其中 $x_X$ 是归一化标记均值。在 $X=4096$ 与 $65536$，区间复算分别给出约 $-9.23007\times10^{-8}$ 和 $+5.81144\times10^{-8}$。冻结的经典 RH 通过分部求和控制 $x_X$ 的平方根余项。逐路的奇偶阻碍和密度矩阵的纯度公式均由有理模型独立算出。**MODEL / ARGUED / CERT** [八卦限制备、两窗结果与冻结输入](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7409520584)

若要从钟数重建整张实密度矩阵的纯度，可以改变选路测量。在三位卦限地址上，实对称泡利算子有 35 个非恒等项，其中 7 个为对角项，28 个读出成对的非对角元。对每个算子 $W$，按其 $\pm1$ 结果选 $UV$ 或 $UU$，平均钟差便是 $d_W=\operatorname{tr}(\rho W)/320$。迹正交给出 $\operatorname{tr}(\rho^2)=(1+320^2\sum_W d_W^2)/8$。在这套实泡利联合测量中，若保留完整联合结果，六组设置即可得到全部读数，任意五组最多覆盖 31 项。允许有理正交基的一般测量时，标准基加上四组只用 $3/5,4/5$ 混合坐标的基就足够；五组也是下界。扣除已知对角贡献后，复算得到 $28$ 阶系数行列式模 $101$ 等于 $5$。若可同时制备两份独立同态，交换算子的正负结果经同一对路线读出，单一设置便能给出 $\operatorname{tr}(\rho^2)/320$。**MODEL / ARGUED / CERT** [单份制备、双份制备与精确枚举](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7409520584)

<a id="ou-octant-native-resolved-populations"></a>

**能用原生旋子门看到两条路线之间的相干吗？** 为八个有向卦限 $(0,\pm1,\pm1,\pm1)$ 各设一个正交记录，按双侧四元数运算移动标签。记录保留方向，因而一对对径标签可承载两个独立振幅。用一条空参考臂与一枚原生门干涉，分别记下输出标签和明暗端口。64 枚门中，八枚将八个标签全部送回原集合，其余 56 枚将它们全部送出。这八枚共轭门分别置换两个四面体内的标签，最多读到 $6+6=12$ 对相干项。一个纯度为 $1$ 的态和一个纯度为 $1/2$ 的态可以给出完全相同的单门记录。即使再给出任意长度门字的汇总端口率，这两个态仍然同读。这个纯度差在实态、共同零相位和完整单门记录的条件下达到上界。**MODEL / ARGUED / CERT** [有向标签、两组四面体和不可见的纯度](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7410201068)

让其中一臂连续走两枚门，再把每个输出标签的明、暗概率分别保留，便能补齐另外 16 对。七种两门设置使每对不同标签恰好以两种顺序各出现一次。所有设置对八个输入都逐步通过整数门。在共同参考相位 $(3+4i)/5$ 下，若 $\rho_{ij}=u+iv$，正向与反向端口差为 $(3u-4v)/5$ 和 $(3u+4v)/5$。端口和还给出成对布居之和。由此七种设置能恢复整个复密度矩阵；在这套单份制备、空参考臂、逐标签读数的仪器里，少一次设置就缺少至少一个相干方向。若观察者另要求末端保持固定霍普夫轴 $i$ 的等价类，右旋子须满足 $\bar r i r=\pm i$。此时两拍能读 24 对，恰好漏掉四对对径标签。第三拍可实现全体对径交换，遂补齐 28 对。这个约束施于末端；每一拍都保持同一固定轴会排除本节的全部单门。若两个端口差的误差各至多为 $\epsilon$，相应矩阵元在复平面中的误差至多为 $5\epsilon/3$，且可取到。**ARGUED / CERT** [整除门表、七种设置和误差界](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7410201068)

**用同一个素数幂制备两次，会留下什么可观测的差别？** 取 $t=n/X$，在一对对径记录上制备振幅 $C=(1-t^2)/(1+t^2)$ 与 $V=2t/(1+t^2)$。两枚已标定的原生门交换这两个标签，零参考相位的端口符号均值即为 $2CV$。对同一 $n$ 独立制备两份，以两次符号之积选择上一节钟差为 $\pm1/320$ 的路线，平均钟差为 $x_X/80$，其中 $x_X$ 是几何标记 $H=(CV)^2$ 的冯·曼戈尔特加权均值。若两份制备各自重新抽取 $n$，钟差减少 $\operatorname{Var}_X(CV)/80$。在 $X=4096,65536$ 两窗，减少量分别约为 $5.77203\times10^{-5}$ 和 $5.90035\times10^{-5}$。若原胞布居相同而去相干程度未知，测两份制备的标签是否相异也能读出 $H$，条件是固定同一 $n$ 且两份制备独立。**MODEL / ARGUED / CERT** [同源双份制备与两窗复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7410201068)

冻结的经典 RH 控制乘回窗口总质量后的原始信号 $A(X)=\sum_{X<n\le GX}\Lambda(n)H(n/X)$，给出 $A(X)=X\int_1^G H(t)\,dt+O_G(\sqrt X\log^2(2X))$。在此固定窗内 $H$ 严格递增，其梅林乘子在 $\operatorname{Re}s>0$ 无零点。反过来，只要对所有充分大的实尺度给出这一原始信号同量级的单侧余项界，兰道实奇点定理就回收到经典临界线约束。这里进入数论的是实际素数幂质量；原生门的整除性另行保证两拍选路能执行。**ARGUED** [梅林乘子、单侧界与冻结声明](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7410201068)

正性下界也可落实到同一个探测量。把 $n/X=a/b>1$ 约到互素，令 $h=(a^2+b^2)/\gcd(a^2+b^2,2)$。在纯态、零相位且没有衰减的校准下，单次端口符号均值的既约分母恰为 $h^2$，两份同源制备的乘积均值 $4H$ 的既约分母恰为 $h^4$。原始整数与乘积公式给出有限素位约束，而同窗中的毕达哥拉斯关系进一步给出 $H\ge (h-1)^2(2h-1)/h^4$。取素数幂 $n$ 与整数尺度 $X=n-1$ 就能达到等号。**ARGUED / CERT** [逐原子的整除下界与取等证据](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7410201068)

若只知道相干损失会压低逐原子的正标记，并按全部输入计数，则一条足够高的原始读数下界仍可沿用上述单侧论证。贴近窗左端时，$H(t)$ 按 $(t-1)^2$ 消失，观察误差会偏向这些小标记。在两个实际窗中，若允许损失正标记总量的 $1\%$，从窗左端起抑制可见度，最多分别可遮住原始冯·曼戈尔特质量的 $20.2275\%$ 和 $20.2343\%$。两个数字均由保留质量的对偶上界与可取到它的分配共同确定。**ARGUED / CERT** [逐原子的损失、平方根余项与窗口边界](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7410201068)

<a id="ou-quaternion-octant-frame"></a>

**八枚卦旋子来自四个四元数坐标，这会改变观测次数吗？** 取八行 $W_s=(1,s_1,s_2,s_3)/\sqrt8$，其中 $s_i=\pm1$。直接内积给出 $W^\mathsf TW=I_4$。这样，四坐标态 $\sigma$ 对应八个卦限记录上的 $W\sigma W^\mathsf T$。有理密度矩阵在两边都有有理条目。对一个实混合态，只要使一臂经过循环三根轴的旋子共轭，另一臂保持原状，一种设置就能重建整个 $\sigma$。每个输出保留卦限编号与明暗端口。先从每条奇数长度置换环上的端口和解出八个布居，再对符号作傅里叶分解，读出六个非对角元。端口差补齐四个对角元。**MODEL / ARGUED / CERT** [四元数编码、构造性逆公式与十个基矩阵的复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7410867119)

对一般复密度态，门的位置会改变最少设置数。若先编码，再用原生门置换有向标签，与空参考臂干涉，三种设置足够；任意两种至多给出 15 个实线性方向，完整厄米矩阵有 16 个。若先让一臂的四个坐标通过门，再对两臂使用同一个 $W$ 读出，两种设置就足够。在对一切整数坐标均能整除的 32 枚门中，496 对不同设置里恰有 96 对满秩。上述最少次数要求各设置共用已知参考相位 $(3+4i)/5$，并保留完整输出。若允许逐设置改变参考相位，编码后分别取 $(3+4i)/5$ 和 $(5+12i)/13$，两种不同轴的旋子也可达到秩 16。**ARGUED / CERT** [两种门序的可观测秩与整除检验](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7410867119)

**相位漂移时，可以把算术标记夹在两条实测读数之间。** 对同一个素数幂 $n$，令 $t=n/X$，四元数前两项为 $C=(1-t^2)/(1+t^2)$ 和 $V=2t/(1+t^2)$。记 $J=C^2$，目标信号为 $H=J(1-J)$。循环旋子把输出分成两组，每组概率恰为一半。第一组的条件端口差是 $(2J-1)\cos\phi$，第二组直接读出参考值 $\cos\phi$。这一分组只要求两坐标布居保持，允许退相干。每个 $n$ 独立制备两份，对两臂装置分别使用共同附加相移 $0$ 和 $\pi/2$。在每种相移下，记 $U$ 为两份都落入第一组且端口不同的**无条件**概率的两倍，$T$ 为第二组的对应量。令 $B=U_0+U_{\pi/2}-1/4$、$R=T_0+T_{\pi/2}-1/4$，则
$$
R=\frac{1-\mathbb E\cos(\phi_1-\phi_2)}4,\qquad B=H+(1-4H)R,\qquad B-R\le H\le B.
$$
同一对制备若经历相同漂移，便有 $B=H$。两份漂移的联合分布须在两种附加相移下相同，且每份制备的参考相位在各输出标签上共用。**MODEL / ARGUED / CERT** [条件独立、无条件计数与参考相位](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7410867119)

取第一份相位为零、第二份余弦为 $1-2J$，让漂移随素数幂变化。按实际冯·曼戈尔特质量平均，在 $X=4096$ 窗的模型期望上下界约为 $0.01915347$ 和 $0.02986227$，中间的理想值约为 $0.02064093$。固定单个 $n$ 可用 $(B-R)/(1-4R)$ 校准。先汇总再取商会受协方差影响，在 $4096$ 和 $65536$ 两窗分别低估约 $0.00063030$ 和 $0.00065320$。将两条实测界乘回同一窗口的原始质量，它们就夹住上文由冻结经典 RH 控制的同一个算术和。因而足够高的实测下界或足够低的实测上界，只要在全部充分大的实尺度达到平方根余项，都能应用前文的兰道判据。**ARGUED / CERT** [两窗区间、加权协方差与冻结输入](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7410867119)

一次非负线性读数逼近圆弧标记 $H$，在这个连续窗口上至少会留下 **3.0918% 的最坏相对误差**。因为圆弧起点 $J=0$ 处 $H=0$，任何相对误差有界的正测量都必须湮灭起点态，在这两坐标上只剩 $aJ$。令 $j=J(G)$，两端的读数比值为 $a$（端点极限）和 $a/(1-j)$，取 $a=2(1-j)/(2-j)$ 使两端偏差相等，最坏误差恰为 $j/(2-j)$。同一素数幂的两份独立制备，在共相位下可从端口不一致的频率精确恢复 $H$ 的期望。这里的百分数随窗口改变。**ARGUED / CERT** [正测量误差的下界与取等构造](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7410867119)

以上读数使用带卦限标签的双端口。有限窗的数字是按素数幂权重计算的模型期望。若做实验，每对独立制备随机选取共同相移，分别统计两类端口不一致的次数，就可用二项分布的单侧置信界把抽样误差传递到 $H$ 的上下界。

<a id="ou-octarcon-dephasing"></a>

**八分弧元的 $56+8$ 分账，能读出多少方向信息？** 在[四坐标编码](#ou-quaternion-octant-frame)中，记 $W_s=(1,s_1,s_2,s_3)/\sqrt8$，$\rho=W\sigma W^\mathsf T$。观测者以强度 $\eta$ 将非对角项乘上 $1-\eta$。用投影 $P=WW^\mathsf T$ 检查输出是否仍在编码子空间，落在外部的概率恰为 $\eta/2$，对每个输入态都成立。另一个可观测量是两次独立测量得到相同卦限的概率。写 $d_s=\rho_{ss}$，符号正交性给出
$$
D=\sum_s d_s^2=\frac18+\frac12\sum_{i<j}(\operatorname{Re}\sigma_{ij})^2,\qquad \frac18\leq D\leq\frac5{16}.
$$
坐标态取下界，等幅四元数 $(1,1,1,1)/2$ 取上界。因而这类纯态经完全去相干后的线性熵 $1-D$ 从 $11/16$ 到 $7/8$。这个范围取决于实际制备。**MODEL / ARGUED / CERT** [两端取等的有理原胞态与解码后的密度矩阵](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7411553203)

在《量子几何》§30.10 的根八分球，正走或倒走 $\mathbf e_1\to\mathbf e_2\to[1:1:1]\to\mathbf e_1$，曲率份额都是 $1/3$，贝里相位分别为 $-\pi/12$ 与 $+\pi/12$。用干涉仪把两种方向的相位分别编码为四元数的两个实坐标，第一根霍普夫轴对这两态给出相同读数。观察卦限符号 $s_1$ 却可在等先验下以 **$3/4$** 的最优单次成功率辨向，直至完全去相干。若先将参考相位转过四分之一圈，再作同样的去相干，保留完整输出时的最优成功率降为 $1/2+(1-\eta)/4$。在完全去相干处，两种设置分别给出 $3/4$ 与 $1/2$。这是同一个回路的方向信息如何依赖读出切面的例子。把相位转换为钟表时间还需要动力学标定。**MODEL / ARGUED / CERT** [带方向的两态、参考相位与精确谱](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7411553203)

若要求密度矩阵每一项都在有理数域中，可改取 §30.10 的枢轴 $[2:2:1]$。这里 $\tan|\beta|=1/7$，两种方向给出四元数射线 $[7:\pm1:0:0]$，非零密度块的对角元为 $49/50,1/50$，非对角元为 $\pm7/50$。完全去相干时，两种参考相位下的最优辨向率分别为 $16/25$ 和 $1/2$。作对照，$[1:1:1]$ 例虽有有理的成功率，其密度块的对角元含 $\sqrt3$。

同一素数幂的两份独立制备也给出一个全正事件。取上文的有理圆弧 $(C,V,0,0)$，只记录两次卦限是否相同，概率恰为 $1/8+(CV)^2/2$。在 $X=4096$ 窗，同源配对的模型期望约为 $0.13532046$，两次独立抽取素数幂则约为 $0.13301165$。若制备先损失相干，再做四元数编码，读数还会改变。用原始冯·曼戈尔特权汇总同源碰撞，所得正核在 $\operatorname{Re}s>0$ 的梅林变换无零点，可以沿用冻结经典 RH 的平方根余项和前文的兰道单侧判据。**ARGUED / CERT** [两窗复算、抽样规则与正核积分](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7411553203)

写 $n/X=a/b>1$ 为最简分数，$L_o$ 为 $a^2+b^2$ 的奇数部分。上述碰撞概率 $F$ 的最简分母恰为 $8L_o^4$，而 $F-1/8$ 至少为 $8/L_o^4$。每个整除 $L_o$ 的奇素数在余量分母中恰出现四倍的赋值，且均模四余一。例如 $n=5,X=4$ 时唯一的奇分母素数是 $41$。这将同一观测量接到有理乘积公式，逐个素数幂都可核对。

<a id="ou-octarcon-inherited-berry-density"></a>

**沿同一局部地址继续走，能保留根原胞的辨向率吗？** 在根八分球，枢轴 $[2:2:1]$ 的正、反贝里回路可用有理射线 $[7:\pm1:0:0]$ 制备，单次最优辨向率为 $16/25$。保留前三次切割实际产生的度量，将顶点列记为 $a,b,c$，在子胞内用同一个局部地址 $v=2a+2b+c$。对附录 G 的 64 个有序地址逐一计算，最低成功率约为 **0.50076889**，最高约为 **0.50719613**。两端各有两个地址取到。这里沿用前面的实相位参考、等先验和完整卦限记录。主动重新制备正交根胞会恢复根胞实验的数值。**MODEL / ARGUED / CERT** [继承度量、64 个地址和两端的精确比较](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7412289930)

更一般地，取 $v=m(a+b)+nc$，其中 $t=n/m>0$ 为有理数。令 $A=a\cdot a, B=b\cdot b,V=v\cdot v,N=n\det[a,b,c]$，则
$$
S=\sqrt{ABV}+(a\cdot b)\sqrt V+(b\cdot v)\sqrt A+(v\cdot a)\sqrt B,\qquad y=\tan|\beta|=N/S.
$$
归一化格拉姆行列式 $N^2/(ABV)$ 仍为有理数。对这 64 个地址，辨向率 $F=(1+y)^2/[2(1+y^2)]$ 对**每个正有理 $t$** 都是无理数。54 个地址有两个独立的平方类，已足以排除 $S$ 满足有理辨向率所要求的二次方程。另八个地址的两个锚点具有相同非平凡平方类，余下两个地址各有一根有理长度的锚。对这十种情况，取共轭后只需检验一元整系数多项式有无正有理根。这项结论固定了回路族、锚点列序和测量方式。**ARGUED / CERT** [平方类证明与例外地址的符号核验](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7412289930)

有理制备仍能夹住同一个算术读数。令 $j=\lfloor 2^k y\rfloor$，分别以斜率 $j/2^k$ 和 $(j+1)/2^k$ 制备两条射线。它们的辨向率夹住 $F$，宽度至多为 $2^{-k}$。以同一素数幂窗口的原始冯·曼戈尔特质量加权，取 $k\ge\lceil(\log_2 X)/2\rceil$，两条界的总宽度为 $O(\sqrt X)$。例如 $X=4096$、地址 000 时，12 位制备给出的概率下界约为 $0.51207170$，理想值约为 $0.51219868$。固定地址的 $F(t)$ 随 $t$ 严格增加，其正窗核在 $\operatorname{Re}s>0$ 的梅林变换无零点，于是可在相同主项上应用仓库冻结经典 RH 的余项和兰道单侧判据。这里衡量的是方向识别；把概率换算成固有时仍需物理标定。**ARGUED / CERT** [有理制备、逐素数分母与两个窗口的复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7412289930)

**若只需要这一位方向读数的概率，也可用 64 进制接力精确取样。** 对已知的子胞和正有理枢轴，逐帧比较 $F$ 的 64 进制数字与独立均匀的随机数字，小于目标数字就报成功，大于就报失败，相等才进入下一帧。第 $h$ 帧后恰有一个未决前缀，概率为 $64^{-h}$，平均使用 $64/63$ 帧。用整数平方根即可算出每个目标数字。固定帧数的决策树只能产生分母整除 $64^h$ 的概率；即便允许反复重置，几乎必停且只有有限状态、有理转移概率的控制器仍只能产生有理吸收概率。这里每帧只比较一个数字，但控制器需能继续增加精度。两次独立卦限测量若给出不同标签，按次序大小即可取一枚公平位；重复取得六位便有一个均匀数字。这个过程复现单个已知查询的二元统计规律。**MODEL / ARGUED / CERT** [精确前缀、停止概率和取样成本](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7412289930)

该有理性障碍有明确的深度边界。地址 232 进入下一帧后再取第 2 个角胞，得到 2322。此时两个锚点的长度均为 7；取 $t=5/3$ 后枢轴长度在整数代表下恰为 54，两个方向对应射线 $[5251:\pm5:0:0]$，辨向率精确恢复为有理数 $6906384/13786513$。这一过程沿用原有度量。

<a id="ou-rational-octant-common-arrival"></a>

**原书 §30.10 的短弧与绕行何时能够等时到达？** 在单位球面以单位恒速从 $e_1$ 去往 $e_2$。地板短弧长 $\pi/2$，经 $c=[q:q:p]$ 的绕行长 $2\alpha$，其中 $\tan\alpha=\sqrt{p^2+q^2}/q$。允许两臂各自在路径上插入有限次折返，去程沿有理顶点间的大圆劣弧行进，返程原路返回，转向耗时为零。这样的补时保留两臂各自的平行移动与贝里相位。对正整数 $p,q$，若 $p^2+q^2$ 为平方数，最短共同路长是 $2\alpha$。其余情形精确为 $\pi$。此时地板臂往返 $[1:1:0]$，绕行臂在 $c$ 处往返 $[0:q:p]$，便可同时到达。最短共同路长也适用于任意有限条首尾闭合的有理大圆弧折线。每条折线以原路径上的一点为起终点，各边取劣弧。闭合使沿边相乘的顶点模方各出现两次，因而总乘积为平方数。这个下界允许折线改变平行移动；达到下界的上述折返则保留各自的贝里相位。**MODEL / ARGUED** [闭合路径的平方类下界](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7421996092)

在 $p=q=1$ 时只给地板臂加一次折返，理想反转点的斜率是 $3-2\sqrt2$。以 $1/6,6/35,35/204,\dots$ 为斜率，抵达时间任意逼近原来的绕行时间。对既约斜率 $u/v$，$v^2$ 乘时间误差的下极限约为 $0.34344336$。该常数适用于一个反转点的分母预算。**ARGUED** [最短共同路长、平方类障碍与可复算的逼近](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7421341924)

<a id="ou-octarcon-hidden-pivot"></a>

**若观测者只能得到枢轴态，几份制备足以读出同一贝里概率？** 在[继承度量的子胞](#ou-octarcon-inherited-berry-density)内，把 $v(t)=a+b+tc$ 的归一化射线交给观测者，并对 $t$ 保密。对任意固定的 $k$，在 $k$ 份独立制备上做与 $t$ 无关的测量，其概率都是 $P(t)/\|v(t)\|^{2k}$，其中 $P$ 的次数至多为 $2k$。即使只保留某个成功端口的样本，条件概率仍是 $t$ 的有理函数。实际回路的辨向率 $F(t)$ 含有 $\sqrt{v(t)\cdot v(t)}$。将该根变号后，表达式发生变化，所以这些测量无法在一个开区间上准确给出 $F$。这个结论允许仪器使用任意固定的实系数。**MODEL / ARGUED** [有限副本的函数形式及共轭检验](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7413039719)

提供一条带已知相对相位的参考臂后，观测者可从一次成功记录中精确得到目标分布。令 $\hat a,\hat b,\hat v$ 为单位向量，$c_0=1+\hat a\cdot\hat b$。制备带参考分量的 $(1,\hat v)/\sqrt2$，再施加两行分别正比于 $(c_0,\hat a+\hat b)$ 与 $(0,\hat a\times\hat b)$ 的滤波器。使用同一个归一化系数时，成功端口的振幅比恰为有向贝里半角的正切，成功概率至少为 $1/6$。根胞 $[2:2:1]$ 还可使用一个系数全有理的滤波器，其成功率为 $25/36$，成功后按两端口读出的辨向率为 $16/25$。若枢轴来自素数幂窗口，第一次失败后要对同一素数幂重新制备。若每次失败都换一个新的素数幂，保留的样本就会按成功率重新加权。**MODEL / ARGUED / CERT** [参考臂、条件归一化与两窗偏差](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7413039719)

只给射线且要求逼近时，可测量枢轴落在两个锚点所张平面的法向概率 $x(t)$。该概率在算术窗口随 $t$ 严格递增。对同一个枢轴作 $k$ 次试验，由命中频率估算 $F$，再把接受概率舍入到 $b$ 位有理数。固定子胞时，模型期望的一致偏差为 $O(1/k+2^{-b})$。选择 $k$ 为 $\sqrt X$ 量级、$b\ge\lceil(\log_2 X)/2\rceil$，按实际冯·曼戈尔特质量加权后的总偏差为 $O(\sqrt X)$，可与冻结经典 RH 给出的同一主项比较。**ARGUED / CERT** [二项观测、区间界和实际读数](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7413039719)

直接走一段圆弧与经枢轴走两段圆弧，是另一组可检验的路径。取同样的 $[2:2:1]$，两路有相同起点和终点；直达弧为直角，两段绕行弧的总角余弦为 $-1/9$，绕行更长。若只读终点射线，两种假设给出相同密度矩阵。消去动力学相位、保留相干参考臂后，两路的相对贝里角满足 $\tan|\beta|=1/7$，最优单次区分率为 $(1+\sin(|\beta|/2))/2$。把两条路径都安排在一个全局节拍内，仍需另外指定沿途怎样测量时间。

还可保留两份带共同参考相位的制备，在交换检验中只数反对称端口。直达路触发率为零，绕行路为 $W=(1-\cos\beta)/4$。若两份的参考相位有相对漂移，在相同素数幂上随机取正反绕行，并用直达路校准。令 $C_d,C_0$ 为两次实验各自的平均触发率，则 $C_d-C_0\le W\le C_d$。对同一批素数幂使用原始权重，这两条实测界夹住绕行信号自己的主项与余项。

正走与倒走给出相同的裸枢轴密度。仅凭这些输入猜外部实际选了哪个方向，等先验成功率为 $1/2$。上面的法向抽样复现给定仪器的标量输出概率。其副本数估计适用于所写的二项近似。若允许随机停止，对固定子胞可由解析伯努利工厂定理从同一隐藏枢轴的独立观测精确生成这一标量，停止次数有指数尾界。

<a id="ou-octant-integer-turn-threshold"></a>

**能否只用整数判定两条等时路线的误判率是否低于给定目标？** 取整数 $X\ge64$ 且窗口总权重为正。两拍中点重叠的绝对标定误差各至多 $1/5000$，只使用解码的相对指数与陪集记录。在这个八分球实验中，参考制备按 $\Lambda(n)$ 加权抽取 $(X,GX]$ 内的素数幂，$G=(16385/16384)^{4096}<2$。两条路线先验各半，正号陪集上的源权重为 $1/32\pm(-1)^e/64$，负号陪集每个权重均为 $1/32$。按奇数输入的 $(\chi_4,\chi_8)$ 符号依次分为 $(+,+),(+,-),(-,+),(-,-)$ 四组，把每组素数幂的底素数分别相乘得 $A,B,C,D$，总乘积 $T$ 还计入偶数输入。保留参考陪集时取 $U=\max(A,B)\max(C,D)$、$V=\min(A,B)\min(C,D)$。擦除该陪集时取 $U=\max(AC,BD)$、$V=\min(AC,BD)$。两个实验都有同一个整数判据：最优误判率低于 $499/1000$ 当且仅当 $U^{125}>V^{125}T$。在 $X=16384$ 的 $472$ 个素数幂上，保留陪集通过，擦除陪集后不通过。在 $X=4096$ 的 $136$ 个素数幂上，两者都通过。因每颗素数至多出现一次，$T$ 无平方因子，任取严格介于 $0$ 与 $1$ 的有理信号阈值都能用素数赋值排除平局。把[冻结的有理乘积公式](lean:D5/S3/Factorization/Embeddings/RationalPadicProductFormula.rational_padic_product_formula)用于非零整数 $A-B$，可得有输入的该行满足 $|A-B|\ge 2^{v_2(A-B)}$。**MODEL / ARGUED** [窗口、整数比较与乘积公式给出的下界](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7421565364)

<a id="ou-octarcon-pell-frames"></a>

**经历多少个完整三刀帧，有理方向态还会回来？** 从[地址 2322](#ou-octarcon-inherited-berry-density)起，连续 $r$ 次保留第三个角。两个锚点的平方长度同时变成 $6r^2+34r+49$，三列行列式始终是 2。佩尔方程给出无限多个 $r$，使这个长度和一个内部枢轴的长度同时为有理数，且总深度 $4+r$ 恰为三的倍数。例如 $r=27320$ 时已经走完 **9108 个完整帧**。在这同一继承度量中，正反方向的射线和最优辨向率都能精确地回到有理数域。另可直接确定首次恢复的完整帧。**MODEL / ARGUED / CERT** [两条范数方程、模三递推与整帧证书](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7413707205)

构造可以直接复算。令 $X_j+H_j\sqrt6=(17+7\sqrt6)(49+20\sqrt6)^j$，$Y_j+W_j\sqrt6=(22+9\sqrt6)(49+20\sqrt6)^j$，取 $r_j=(X_j-17)/6$ 和 $t_j=(Y_j-X_j)/3$。两个锚点的长度恰为 $H_j$，枢轴长度恰为 $2W_j$。当 $j\equiv2\pmod3$ 时，$4+r_j$ 都是完整帧的深度。固定这样的 $r_j$ 后，再用有理直线截取同一范数圆锥曲线，可把有理枢轴放进素数读出的固定算术窗口。**ARGUED / CERT** [窗口内的有理枢轴与确切平方根](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7413707205)

在固定窗口 $1\le t\le G$ 内，最优辨向率高于随机猜测的幅度满足 $F_r(t)-1/2=t/(24\sqrt6\,r^3)+O(r^{-4})$。因此精确有理的方向仍可很难分辨。若只读每次辨向成功与否，固定置信度需要 $r^6$ 量级的独立试验；用原始冯·曼戈尔特权求和，整个方向信号的量级为 $X/r^3$。在 $r\asymp X^{1/6}$ 时，整个方向信号 $X/r^3$ 降至未加权计数的平方根尺度。若减去**同一窗口实际权重**的一半，分部求和给出中心化方向信号的算术余项 $O(r^{-3}\sqrt X\log^2(2X))$，相对精度随深度保持。有理性可在不同帧重现，各帧的非零方向密度可以不同。 **ARGUED** [信号强度和试验次数](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7413707205)

在有序地址 232 322 222 233 222，两根锚的长度都为 615。取 $t=1253/15$，两个方向的有理斜率为 $\pm1253/18413487579$。在同一帧，整数尺度 $X=180007$ 的实际素数 $n=193261$ 也给出窗口内的有理方向态。深度 3、6、9、12 的全部地址均无两根有理长度的锚；固体角分母中各平方根的系数为正，因此两个锚长度有理是方向密度矩阵有理的必要条件。由此，在规定的有序锚和枢轴族中，首次完整帧有理方向态恰在第 5 帧。

<a id="ou-octant-prime-reference-inversion"></a>

**怎样在同一八分球上区分一次和两次正交转动？** 取单位球面坐标八分区的有向边界 $O$。沿它走一圈，切向量平行移动后转过四分之一圈，记为 $J$。令 $m$ 是 $e_1+e_2$ 的方向。折返路线 $D=e_1\to e_2\to m\to e_2\to e_1$ 与 $O$ 等长，切向量沿原路返回。接在同一段路径后面的 $OD$ 和 $OO$ 以同一恒速同时回到 $e_1$，末端切向分别为 $Jv$ 和 $J^2v$。沿两者的角平分线测平方重叠，都读到 $1/2$。探测轴与 $Jv$ 夹角为 $\beta$ 时，两读数相差 $|\cos(2\beta)|$。若每个报告的绝对误差至多 $\eta$，保证辨向的充要条件是这个差严格大于 $2\eta$。这个结论使用球面的平行移动与已标定的切向标架。**MODEL / ARGUED**

在同一组的两个中点读数中，可让第一拍从已知素数幂窗口抽取参考标签，第二拍读未知制备，两拍共享一个均匀隐藏的模 $16$ 初相位。把已知参考的两行权重按陪集 $a=\pm1$ 编号，记各行第 $k$ 个傅里叶系数为 $R_a(k)$。对保持两行总质量不变的扰动，完整相对指数记录在频率 $k\ne0$ 的增益为 $\sqrt{|R_+(k)|^2+|R_-(k)|^2}$。在 $X=4096$ 的窗口，最坏反演误差倍率为 $22.8230$。若用两行均值擦除参考陪集，在同一平方和范数下倍率升至 $45.6433$。经典 RH 给出总权重的控制，冻结的狄利克雷结论约束非恒定频率的余项。具体路径与标签制备之间的关联需要在观测模型中指定。**ARGUED** [等时路线、反演增益与两种算术判向读数](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7421087523)

<a id="ou-octarcon-paired-depth-signal"></a>

**怎样把深层原胞的微弱方向信号从素数计数本身的波动中读出来？** 沿[佩尔回返原胞](#ou-octarcon-pell-frames)，设成功率 $F_r(t)=1/2+b_r(t)$，$t=n/X$，$r$ 为连续保留第三角的次数。把成功率乘以原始冯·曼戈尔特权后，扣去**同一窗口实际总质量** $[\psi(GX)-\psi(X)]/2$。余下的正是方向优势的加权和。若扣去平滑背景 $(G-1)X/2$，在 $X=4096$ 一窗就会额外留下约 $-14.30018592$ 的背景偏差。由仓库冻结经典 RH 对切比雪夫函数的界，对方向优势在自身主项处有
$$
\left|\sum_{X<n\le GX}\Lambda(n)b_r(n/X)-X\int_1^G b_r(t)\,dt\right|
=O\!\left(r^{-3}\sqrt X\log^2(2X)\right).
$$
这里 $b_r$ 和它在窗口内的导数同时按 $r^{-3}$ 衰减。对每个窗口固定所选帧，该式允许不同窗口使用不同深度。**ARGUED / CERT** [同源扣除、分部求和与两窗原始读数](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7414917225)

所选深度也可进入单侧判据。若所有充分大的实数 $X$ 都取 $r(X)\ge cX^\epsilon$，$c,\epsilon>0$，则 $r^3 b_r(t)$ 连同一阶导数以 $O(1/r)$ 趋近 $t/(24\sqrt6)$。在深度自己的主项处，归一化方向信号只要有平方根乘对数平方的单侧余项，便可转移到这一固定极限权。每次转移把已有的素数余项幂指数 $q$ 改进为 $\max(1/2,q-\epsilon)$。固定权的梅林乘子在右半平面无零点，有限次使用兰道判据与截断显式公式即可到达临界线。**ARGUED** [变深度估计、非负性与指数迭代](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7414917225)

观测成本随实验输入改变。独立制备方向态时，达到固定辨向优势需 $r^6$ 量级的副本。若仪器可让同一素数幂的带符号回路保持相干并连续运行 $10r^3$ 次，两臂累积相位，辨向优势可保持在常数量级。对 $X=4096,r=27320$，两种模型的窗口平均优势分别约为 $9.52\times10^{-16}$ 和 $0.18921966$。后者要求通行期间保持相位并消去动力学相位。若由已知地址作经典标量模拟，还可让 $F_r$ 与 $1/2$ 共用一个均匀随机数，两者输出不同的概率恰为 $b_r$。**MODEL / ARGUED / CERT** [独立副本、相干回路与共用随机数的成本](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7414917225)

<a id="ou-octant-relative-phase-tomography"></a>

**只看八分球中点，能否找回被时钟初相位遮住的算术分布？** 每拍从 $(X,GX]$ 独立取一个素数幂，权重为 $\Lambda(n)/W$，$G=(16385/16384)^{4096}$，$W=\psi(GX)-\psi(X)>0$，整数 $X\ge64$。模 $64$ 的奇数标签唯一写成 $a5^e$，其中 $a=\pm1$、$e\in\mathbb Z/16$。中点平方重叠的绝对读数误差至多 $1/5000$ 时可解码标签。比较两种等先验的时钟设置，一种从均匀隐藏初相位逐拍前进，另一种每拍独立重抽相位。对于 $X=4096$ 的同一对独立制备，只记两拍的模八特征时，最低误判率约为 $0.499041$。保留扣除已知时钟步进的相对指数时，误判率约为 $0.495880$。再保留两次读数各自的 $a$，误判率降至 $0.493787$。**MODEL / ARGUED**

固定逐拍前进的时钟，每组观测共享一个均匀隐藏的起点。若目标是从联合分布恢复未知输入权重，两拍确定每个频率上两行权重的傅里叶系数的两两乘积（首项取共轭），三拍还能比较相邻频率的相位。窗口宽度比 $G<2$ 保证一颗素数最多贡献一个幂。由贝克的对数线性无关定理，每个有权重的奇数行在全部十六个频率上的系数都非零，因此三拍联合分布能把输入确定到共同的循环平移。在 $X=4096$，正号行最小系数模大于 $0.02733$。若允许任意输入概率，存在到十五拍仍无法分开的两个分布，十六拍对所有分布足够。这里的拍数是联合分布的阶数，估计它还要独立重复制备。经典 RH 控制总素数权重，模 $64$ 的余项使用另行冻结的狄利克雷结论。**ARGUED** [两拍误判率、三拍重建与十六拍下界](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7420631492)

<a id="ou-octarcon-sparse-prime-frames"></a>

**素数幂样本有多常给出条目全为有理数的贝里方向态？** 保留八分原胞的有向标架和继承度规。在整数尺度 $X$ 上取枢轴的整数代表 $v=Xu+(2rX+n)c$，其中 $r\ge0$ 是沿同一角连续切割的次数，$X<n\le GX$。在这族观测中，方向密度矩阵的条目全为有理数，要求枢轴长度为整数。[第五帧原胞](#ou-octarcon-pell-frames)的两个锚点长度都是有理数，因此这个条件也充分。取 $X=180007$，整个窗口内只有素数 $193261$ 满足条件，约占窗口原始冯·曼戈尔特权重的 0.00023730。沿同一条射线取 $X_k=180007\cdot193261^{k-1}$，就得到素数幂 $193261^k$，每个样本的权重均为 $\log 193261$。**CERT** [整数窗口重放与锚点条件](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7415349173)

记 $A=c\cdot c$、$B=c\cdot u$、$\Delta=A(u\cdot u)-B^2>0$、$x=A(2rX+n)+BX$。整数长度 $z$ 满足 $x^2-Az^2=-\Delta X^2$。利用理想因子的个数和实二次单位的间距，得到窗口内候选整数的数量对每个 $\epsilon>0$ 至多为 $O_\epsilon(X^\epsilon)$，常数与 $r$ 无关。$A$ 为平方数时可直接在整数中分解。全窗权重渐近为 $(G-1)X$。即使允许上述整数代表的长度平方距完全平方数最多 $L\le X^{1-\delta}$，对每个固定 $\delta>0$，筛选后保留的权重占比仍趋于零。**ARGUED** [范数方程、统一计数与容差单位](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7415349173)

若奇素数 $p\mid X$ 且 $A$ 是模 $p$ 的二次非剩余，$z^2\equiv An^2\bmod p$ 就迫使 $p\mid n$。只要 $X$ 有两个不同的这类素因子，各切割深度都没有符合条件的素数幂。第五帧的 $A=19794$ 对 $7$ 和 $13$ 都是非剩余，因此每个 $91$ 的倍数都可直接排除。对每个固定的非平方 $A$，含有至少两个这类素因子的正整数尺度集合，自然密度为一。若用有理区间包住各样本的密度，所有样本仍可携原权重参与测量。局部筛选只用到同余关系。冻结的经典 RH 在全窗对照中给出平方根余项。**ARGUED** [整除障碍与密度论证](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7415349173)

基础量子几何原胞的 $8\times8$ 密度矩阵为同一个枢轴提供了另一种观测。把八个读数分成两组，每组四个位置等幅相干，两组总权重取 $1/2+b$ 和 $1/2-b$，其中 $b=y/(1+y^2)$、$y=\tan\beta$。圆弧反向时两组权重互换。把 $56$ 个非对角项都乘以 $1-\eta$，两个方向的线性熵都等于 $1-\operatorname{Tr}(\rho_\eta^2)=\eta(2-\eta)(7/8-b^2/2)$。即使完全去相干，两组权重之差仍分别为 $+2b$ 和 $-2b$。同一批八路读数算出的纯度对方向不敏感，保留组标签的观察者却能从中读出方向。这一构造给出了观测基；将读数换算成钟面经过的时间，还需要独立校准。**MODEL / CERT** [八路观测与有理矩阵重放](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7415349173)

<a id="ou-octant-rational-four-moments"></a>

**时钟隐藏初相位时，一个有限寄存器的权重能恢复到什么程度？** 将八分球中点的模 $64$ 奇数标签写作 $a5^e$，其中 $a=\pm1$、$e\in\mathbb Z/16$，另有零标签。每拍独立制备标签，保留陪集 $a$，扣除已知时钟步进后读到 $e+K$。同一组内共享均匀的隐藏相位 $K$。若寄存器按有理权重制备，四拍联合分布能确定全部权重，余下的歧义是两行共同平移。三拍确实可能少一拍。在正号行重复四次使用 $(13,14,7,6)/320$ 或 $(15,10,5,10)/320$，负号行都取常数 $1/32$。两种制备经任何平移仍相异，三拍联合分布却完全相同，四拍读数的总变差距离为 $93/320000$。**MODEL / ARGUED**

设全部权重为已知网格 $1/D$ 的整数倍。要求以至少 $3/4$ 的成功率精确恢复到共同平移，若每四拍重抽相位，最坏情形需要 $\Theta(D^8)$ 个独立四拍块；若整次实验保留同一相位，需要 $\Theta(D^2)$ 拍。单块四拍的正向观测在总变差距离下至多放大四倍。允许有理分母任意增大时，存在保持固定正距离的两组制备，其四拍观测分布可以任意接近。这给出了在该切面下反演误差放大的具体机制。**ARGUED** [四拍恢复、两种采样成本及反例](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7421174049)

<a id="ou-octarcon-observer-parity-memory"></a>

**先记录八分原胞的落点，后决定怎样比较，观察者至少要记住多少信息？** 给[去相干原胞](#ou-octarcon-sparse-prime-frames)的八个读数编号为三比特 $x$。任选非零三比特掩码 $u$，按 $u\cdot x$ 的奇偶把八个位置分成两组。圆弧方向为 $s=\pm1$ 时，读到 $x$ 的概率取 $(1+2sb(-1)^{u\cdot x})/8$。观察者先记录一个落点，再收到七种询问中的一种。两种方向先验等可能。把辨向成功率写作 $1/2+bD$，$D=1$ 表示保留全部方向信号。如果事先给出 $u$，只记它的一个奇偶位就足够。七种询问是读出标签的七种方法；要从 §38.18 的旋子实现其中一种，还须指定门与测量的对应关系。

给定 $k$ 个可能的记录值，对每种询问分别选取最佳解码，再考察最难的一种。对全部 4,140 种分组逐一计算可得，$k=1,\ldots,8$ 时，固定分组能保证的最大保留比例依次为 $0,1/4,1/4,1/2,1/2,3/4,3/4,1$。只有一个比特时，记录方独自使用随机数仍至多保留 $1/4$。如果记录方和读出方共享同一次随机选择，可以轮换一个“三个位置对五个位置”的分组，将最佳比例提高到 $9/28$。若只询问三个坐标符号，用一个比特记下多数符号就能保留 $1/2$。可询问哪些分组会直接改变所需的记忆量。**MODEL / CERT** [分组穷举、符号模式与共享校准](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7415978085)

观察者还可以把同一个落点编码到一个辅助量子比特中，等收到 $u$ 再选测量。允许一般量子比特制备和测量时，最难询问的最佳保留比例为 $1/\sqrt7$。仅使用实有理矩阵也能达到 $29/90$，超过共享随机数的经典单比特上限，精确差值为 1/1260。对原素数窗口的每个素数幂，校准后的辨向优势为 $b_r(n/X)D_u$。减去同一批样本实际总权重的一半，余下的信号与中心化算术余项都乘以同一个 $D_u$，从而可沿用前文由已冻结经典 RH 给出的估计。把这个读数换算为经过的时间仍需独立的钟面校准。**ARGUED / CERT** [量子比特构造、有理测量与素数窗传递](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7415978085) · [七种询问的广义随机存取码原始研究，表 II–III](https://arxiv.org/pdf/2105.03932)

这七种询问中哪些可用 §38.18 的 64 个原生门实现？把测得的落点编码成模方为四的整旋子 $(1,(-1)^{x_0},(-1)^{x_1},(-1)^{x_2})$，并认同整体正负号。每个门作用于八个壳层输入及另外四个轴向输出时，都满足模四整除。所有门词在这十二条射线上共给出 144 种置换，其中 48 种将整个八点壳层送回自身。先走这些门词再读一个坐标，可实现七种询问中的六种，方向符号由校准确定。三位总奇偶需要第二种读法。十二条射线分成三个四元组；读取三位总奇偶，要求选中的两个输出组分别命中零次和四次，其余六种询问却要求两个输出组各命中两次。一个固定探测器在三个组上的命中数无法同时满足这四个要求。**MODEL / CERT** [整旋子、144 种置换与两种读法](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7415978085)

<a id="ou-octant-counter-correlation"></a>

**同一台十六步乘数时钟连续走两拍，能从两次几何读数辨认出它的初相位曾被保留吗？** 每次独立地从 $(X,GX]$ 按冯·曼戈尔特权重取素数幂 $n$，其中 $G=(16385/16384)^{4096}$。控制器用模 $64$ 的乘数 $U$ 形成标签 $j=Un\bmod64$。由等时八分球路线的中点平方重叠恢复标签后，探测器只保留 $Y=\chi_8(j)$。这个模八特征在余数 $1,7$ 上取正，在 $3,5$ 上取负，在偶数上为零。比较两种设置：从均匀随机初相位起依次使用 $5$ 的连续幂，或每拍独立地重抽均匀相位。两者的单拍读数分布完全相同。设 $s$ 为窗口内 $\chi_8(n)$ 的加权均值。由于 $\chi_8(5)=-1$，在两种设置先验各半时，两拍读数可达的最低误判率是 $1/2-s^2/4$。在 $X=4096$ 时约为 $0.499041$。若两拍改用同一个素数幂，该窗口的误判率降至 $1/4$。**MODEL / ARGUED**

记 $m$ 为奇数输入的权重份额，$u=s^2/m>0$。沿途保留同一个隐藏初相位，要把等先验误判率降至 $1/4$，小信号下所需拍数为 $\Theta(1/u)$。每对读数前都换新初相位时，需要 $\Theta(1/u^2)$ 对独立读数。对独立素数输入的一对读数，兰道单侧正性比较和模八特征的一个非实零点给出更精确的算术界。把最优误判率距 $1/2$ 的差乘以 $X$，沿整数窗口的下极限为零，上极限至少为 $0.19364$。总权重与特征余项分别用到冻结的经典 RH 和狄利克雷零点结论。**ARGUED** [成对分布、观测次数与零点区间证书](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7420227414)

<a id="ou-octarcon-same-gate-arc"></a>

**§38.18 的同一枚门连续作用两次，两段有向圆弧何时等价？** 记 $Gq=LqR^{-1}$、$v=Gq$、$w=G^2q$。每枚门保持内积并满足 $G^3=I$，所以任意非零有理起点都满足 $\kappa(q,v)=\kappa(q,w)$。有向圆弧是否等价还可直接检验。第一段位移为 $d=q^{-1}v$，第二段为 $RdR^{-1}$；两段等价当且仅当 $R$ 与 $q^{-1}Lq$ 可交换。对十二条射影赫尔维茨射线逐一计算，每个起点的 64 枚门中有八枚固定起点，八枚产生相同的非恒定位移，其余 48 枚产生不同位移。这三种情形下，两次相对于起点的保真度都相等。**MODEL / CERT** [可交换判据与 768 个实例](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7417596516)

还可以完全在射影读数中找回有向位移。取 $K=\kappa(q,v)$，并测三点不变量 $B=\langle q,v\rangle\langle v,w\rangle\langle w,q\rangle/(\|q\|^2\|v\|^2\|w\|^2)$。给任意一条射线改换齐次代表，$B$ 都不变。两次位移的保真度恰为 $4K^2+K-4B$，两段圆弧等价当且仅当三点归一化格拉姆行列式 $1-3K+2B$ 为零。十二条赫尔维茨起始射线都给出同样的区分：在 $K=1/4$ 的 32 枚门中，八枚给出 $B=-1/8$、行列式为零；另外 24 枚给出 $B=1/8$、行列式为 $1/2$。因此在这个有歧义的类别中，多保留一个三点读数的符号位就足以判断有向等价。**ARGUED / CERT** [三点格拉姆判据与有理数核对](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7417596516)

对任意保持有理范数的原生门词 $U$ 和非零有理起点 $q$，格拉姆保真度是有理数的平方 $(\langle q,Uq\rangle/\|q\|^2)^2$。精确的半步值 $1/2$ 在这个集合之外。用同一枚门重复两次去匹配目标 $(1/2,0)$，两项绝对误差中较大者的最小值恰为 $1/4$。射影平移 $q\mapsto q(1+i)$ 则实现了 $1\to1+i\to i$，两次相对于起点的读数恰为 $1/2,0$，两段有向位移也相等。这个平移的有理代表将模方乘以二。因此，核对一阶与二阶正交关系时，需要指明允许的操作与归一化方式。**ARGUED / CERT** [精确误差下界与射影平移实例](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7417596516)

用[七种观察者询问](#ou-octarcon-observer-parity-memory)还可以测出两类操作的差异。先保存十二态寄存器，问题公布后选择门词，最后使用一个固定的二值探测器。依次允许零枚门、一枚门、同一枚门走两次、两枚独立选择的门时，最难询问所保留的方向信号依次为 1/4, 1/2, 1/2, 3/4。各比例都针对正反方向的同一批样本，也按同一因子缩放中心化素数窗余项。**CERT** [全部探测器枚举与有理数重放](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7417596516)

<a id="ou-octarcon-triple-gram-measurement"></a>

**用三个量子寄存器做一次测量，能多准确地判断[两段有向弧是否等价](#ou-octarcon-same-gate-arc)？** 取两点读数有歧义的 $K=1/4$ 类，并令 $B$ 的两种符号先验等可能。分别制备对应于 $q,Gq,G^2q$ 的三个寄存器。记它们的循环置换为 $C$，用 $(I+C+C^2)/3$ 投影到循环置换的不变子空间。等价弧的命中率为 $1/4$，不等价弧为 $5/12$。命中时判为第二类，单次辨别成功率为 $7/12$。也可以只测全反对称分量；等价弧的命中率为零，另一类为 $1/12$，因此命中一次就能排除等价。**MODEL / CERT** [全部候选三元组的投影概率](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7419849212)

若观察者缺少共同的酉参考标架，在两类先验等可能时，单组三寄存器的最佳成功率就是 $7/12$。重复三组且每组独立随机选取共同基时，保留全部三个置换扇区的读数，成功率可达 $2255/3456$；只保留循环投影是否命中，成功率为 $1057/1728$。这两种统计对应不同的记录成本。若均匀抽取满足条件的 32 枚原生门，两类先验权重也会改变。**ARGUED** [酉不变性、扇区似然与先验权重](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7419849212) · [用置换测量量子态函数的原始研究](https://arxiv.org/abs/quant-ph/0203016)
