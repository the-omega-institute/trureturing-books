# 第二章 四元数双时钟、非交换逆谱与零点哈尔积分 {#sec-ou-ch02}

[第一章](ch01-behrend-shell-and-frequencies.md)把十九点贝伦德球壳的静态算术底盘交代清楚了：$19$ 个整点、$135$ 条原边、$529$ 个三角面、$22$ 个有理独立频率。但只要时钟相位还停留在普通复数单位圆 $e^{i\theta} \in \mathrm{U}(1)$ 上，所有相位因子就都是彼此交换的——先走边 $A$ 再走边 $B$，与先走边 $B$ 再走边 $A$ 毫无差别。然而弱相互作用 $\mathrm{SU}(2)_L$、色相互作用 $\mathrm{SU}(3)_C$ 与三维空间自旋的命门恰恰在于**次序不可互换**。

于是本章把问题猛推进一步：当我们把球壳上两类时钟边（$d^2 = 724$ 与 $d^2 = 804$）承载的相位从交换复数提升为**一对单位四元数双时钟 $(U, V) \in \mathrm{Sp}(1)^2$** 时，三个根本问题同时摆到台面：

1. **谱能听出非交换性吗？** 如果只把一台双分量量子球壳算子的全部本征值（含重数）摆在你面前，不告诉你内部的四元数轴向，你能唯一还原出 $(U, V)$ 吗？用有限个实数读数就能做到全局单射吗？
2. **零点能替我们做规范群积分吗？** 不用任何伪随机数发生器，单凭黎曼正零点纵坐标 $\gamma$ 驱动第一章证明的 $22$ 个球壳独立频率，能否在某个精确最优密度的零点子序列上，以无权算术平均精确复现整个标准模型规范群 $\mathrm{U}(1)\times\mathrm{SU}(2)\times\mathrm{SU}(3)$ 的哈尔积分？
3. **几何积分器能否替代物理动力学？** 当我们把同一套零点采样推进到带相互作用的二维面积律与有限威尔逊圈检验时，什么地方会撞上指数级密度坍缩，又在哪个确切数字上与 $1\,\mathrm{TeV}$ 物理现实迎面相撞？

## 2.1 四元数双时钟、巴格曼—格拉姆凸体与自由群刚性 {#sec-ou-2-1}

两枚单位四元数 $U, V \in \mathrm{Sp}(1) \cong \mathrm{SU}(2)$ 表面上各有三个实自由度，合计六维；但物理谱只依赖它们在**同时共轭** $(U, V) \mapsto (g U g^{-1}, g V g^{-1})$ 下的等价类，而 $\mathrm{SO}(3)$ 共轭恰好吃掉三个角向自由度，留下整整三个不变量——三个实半迹。我们把这套几何结构与零点挑选规则一并定格为本章核心定义。

::: {.definition #def-ou-ch02-dual-clocks title="四元数双时钟、交换子亏量与四阶原弧零点挑选规则"}
设 $U = x + \mathbf{u}$、$V = y + \mathbf{v}$ 为两枚单位四元数（$x, y \in [-1, 1]$ 为标量部，$\mathbf{u}, \mathbf{v} \in \mathbb{R}^3$ 为纯虚部，满足 $x^2 + |\mathbf{u}|^2 = y^2 + |\mathbf{v}|^2 = 1$）。定义三项同时共轭不变半迹与**交换子亏量** $E$：

$$
x := \operatorname{Re} U, \qquad y := \operatorname{Re} V, \qquad z := \operatorname{Re}(UV^{-1}) = xy + \mathbf{u}\cdot\mathbf{v},
$$

$$
E := 1 + 2xyz - x^2 - y^2 - z^2 = |\mathbf{u}\times\mathbf{v}|^2 \ge 0.
$$

在标准二维复表示中，三者分别等于矩阵半迹，且群交换子实部与线性交换子模方精确满足

$$
\operatorname{Re}(UVU^{-1}V^{-1}) = 1 - 2E, \qquad |UV - VU|^2 = 4E.
$$

可行域 $\{ (x, y, z) \in [-1, 1]^3 : |z - xy| \le \sqrt{(1 - x^2)(1 - y^2)} \}$ 是三维紧凸体（欧氏体积 $\pi^2 / 2$），其边界恰为交换子流形 $E = 0$。

进一步，在[第一章](ch01-behrend-shell-and-frequencies.md)的十九点贝伦德球壳（[@def-ou-ch01-behrend-shell]）上，对正黎曼零点纵坐标 $\gamma > 0$，保留原双钟角 $p := (\theta_{724} - \theta_{244})\gamma$、$q := (\theta_{804} - \theta_{244})\gamma$，以**最短原弧** $d^2 = 12$ 引入第三个相对轴转角 $v := \theta_{12}\gamma$，构造单位四元数对

$$
U(\gamma) := \cos p + \mathbf{i}\sin p, \qquad V(\gamma) := \cos q + (\mathbf{i}\cos v + \mathbf{j}\sin v)\sin q;
$$

再以原边 $d^2 = 200$ 给出第四个挑选角的小数部分 $u := \{\theta_{200}\gamma / (2\pi)\} \in [0, 1)$，定义无拟合参数的**哈尔零点挑选规则**：保留全部满足

$$
u < \sin^2 p\,\sin^2 q\,|\sin v|
$$

的实际正黎曼零点。
:::

::: {.viz src="phase-readouts" preset="quaternion-axes" height="500"}
转动第二根虚轴，观察两轴张成的平行四边形。两轴垂直时，面积的平方为 $16/25$；两轴平行时它降到零。
:::

若观察者只保留单位四元数的对跖类，可在同一实四维框架中记下秩一投影 $P_a=aa^{\mathsf T}$。这把《量子几何》§38.18 的双轴霍普夫读出接到双钟的比较量上。以 $e=\mathbf 1$ 为共同参照，三个两两读数 $\operatorname{tr}(P_eP_U)$、$\operatorname{tr}(P_eP_V)$、$\operatorname{tr}(P_UP_V)$ 分别是 $x^2,y^2,z^2$。它们来自同一个弗罗贝尼乌斯格拉姆核，且三重读数

$$
\operatorname{tr}(P_eP_UP_V)=xyz
$$

在任一代表元换号时都保持。把这四个读数代回 $E=1+2xyz-x^2-y^2-z^2$，便可从投影恢复交换子亏量。

取太极门字典中的 $U=(1+i+j+k)/2$，并分别用 $V_+=(1+i+j-k)/2$ 与 $V_-=\bar U$ 作第二只钟。两组平方读数都为 $(1/4,1/4,1/4)$，三重读数分别为 $1/8$ 与 $-1/8$，从而 $E$ 分别为 $1/2$ 与 $0$。因此，仅给三个平方读数时，任何估计在这两组输入上的最坏误差至少为 $1/4$。这一界对整个精确读出模型也是可达到的。记 $S=x^2+y^2+z^2$、$p=|xyz|$。两种符号同时可行当且仅当 $1-S-2p\ge0$，这是单位对角三阶格拉姆矩阵的行列式条件。此时 $S\ge3p^{2/3}$，所以 $3p^{2/3}+2p\le1$，从而 $p\le1/8$。取两种亏量 $1-S\pm2p$ 的中点可将误差控制在 $2p\le1/4$，若只有一种可行值便直接恢复。若可观测量提供同一校准框架下的投影，且重建的秩一正交投影分别有弗罗贝尼乌斯误差至多 $\eta_e,\eta_U,\eta_V$，则恢复的 $E$ 误差至多为 $(\eta_e+\eta_U+\eta_V)/\sqrt2$。固定两向量后，舒尔补将 $E$ 写成这两向量的二阶格拉姆行列式乘以第三向量到其张成空间的距离平方。一次只变动第三个投影，差矩阵的两枚可能非零的特征值为 $\pm\eta/\sqrt2$（$\eta$ 为该次的弗罗贝尼乌斯误差）。正交补投影在两枚单位特征向量上的二次型都介于 $0$ 与 $1$，故距离平方变化至多 $\eta/\sqrt2$。逐个替换即得所述界。取两枚正交的固定向量，并把第三向量从其正交补移到其张成空间上，可达到该系数。计算适用于给定的旋子，独立于经典 RH。

**只读三只共轴钟的余弦，能知道三个实部的乘积符号吗？** 共轴旋量可交换，故上式的 $E=0$。令 $U=U_1$、$V=U_2^{-1}$，记 $c_j=\Re U_j$。当 $U_1U_2U_3=-1$ 时，三个坐标为 $x=c_1$、$y=c_2$、$z=-c_3$。把它们代入 $E=1+2xyz-x^2-y^2-z^2$，原由第四项读数确定的乘积 $xyz=-c_1c_2c_3$ 便可从三个平方读数恢复。取其相反数给出三钟实部的乘积。固定共同参照 $1$ 与单位纯虚轴 $i$，取

$$
z_1=(33+56i)/65,\qquad z_2=(3+4i)/5,\qquad z_3=(5+12i)/13 .
$$

这三枚种子分别是有理球极凯莱提升 $\Phi(7,4,0,0)$、$\Phi(2,1,0,0)$、$\Phi(3,2,0,0)$。在同一个奇素数拍 $\ell$，写 $U_j=z_j^\ell$、$c_j=\Re U_j$。横向单位向量与其共轭像之间的夹角余弦为 $s_j=\Re(U_j^2)=2c_j^2-1$，即固定参照的射影核 $c_j^2$ 的线性换算。这里采用 AXIOM-Ω 有号旋量模型的固定坐标。见[《OMEGA MATH》§4.3.2 的有理旋量与二次核桥](https://github.com/the-omega-institute/trureturing-books/blob/c2e6900068b4333df2028a5c5439d8bf7d332f3c/books/omega-math/zh/ch04-heaps-and-lie-triple-curvature.md?plain=1#L252)。

`ARGUED` 手工推导给出三读数的精确恢复式。因为 $z_1z_2z_3=-1$，奇数拍有 $U_1U_2U_3=-1$。写 $U_1=e^{ia}$、$U_2=e^{ib}$，则 $c_3=-\cos(a+b)$，余弦加法给出 $c_1^2+c_2^2+c_3^2+2c_1c_2c_3=1$，故

$$
4c_1c_2c_3=-(1+s_1+s_2+s_3).
$$

各 $z_j+z_j^{-1}$ 都是有理非整数，而单位根的迹为代数整数，因此各种子均非单位根，奇素数拍上的三个实部都非零。只用三个余弦就能求出乘积及负号个数的奇偶。给定满足 $U_1^2U_2^2U_3^2=1$ 的连续物理相位 $U_j^2$，保持 $U_1U_2U_3=-1$ 的四种提升由前两枚的独立换号确定。在连续二维环面的均匀哈尔先验下，给定物理相位时这四种提升几乎处处等权，因而在三个余弦确定的非零乘积符号类别中，四种相容符号模式等权。素数拍的极限负乘积比例为 $3/4$。确实，$z_2=(2+i)/(2-i)$、$z_3=(3+2i)/(3-2i)$，且 $z_1=-(z_2z_3)^{-1}$。高斯素数 $3+2i$ 与 $2+i$ 处的赋值使 $z_1^m z_2^n$ 为单位根仅在 $m=n=0$ 时成立，Vinogradov 的定理给出每个固定无理 $\alpha$ 的 $\alpha\ell\bmod1$ 沿素数等分布，再由 Weyl 判据得 $(a,b)$ 的哈尔等分布。把前两枚提升换号至右半圆，所得角方形中 $|a+b|<\pi/2$ 的面积占 $3/4$，正对应负乘积。所以每种奇数个负号的模式极限比例为 $3/16$，每种偶数个负号的模式为 $1/16$。实部为零的边界测度为零。[I. M. Vinogradov, *The Method of Trigonometrical Sums in the Theory of Numbers*, Dover 2004, 第 XI 章](https://books.google.com/books?id=VT0sA-gE6f4C) · [符号乘积、提升与素数拍的论证](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7302262229)

手工推导（ARGUED）。若把同一批素数拍交给三个可以转动的观察窗，哪些拍会被同时看见？这三个观察窗使用共同标定的零方向和转向，测量 $W_j=U_j^2$ 的完整物理相位。在连续相位模型中，单个余弦读数会把相位与其镜像合在一起。以圈为单位，把三个物理相位分别同窗心 $\xi_j$ 比较，开窗半宽依次为 $a,b,c\in(0,1/2)$。前两相位相对各自窗心的偏移记作 $x,y$。因为 $W_1W_2W_3=1$，第三窗要求 $|x+y+\delta-k|<c$ 对某个整数 $k$ 成立，其中 $\delta=\xi_1+\xi_2+\xi_3$。因此，对前两个物理相位取均匀哈尔测度时，共同通过率就是矩形 $(-a,a)\times(-b,b)$ 被这些斜带截出的面积。哈尔面积只取决于三个窗心的和；有限目录里，单个拍仍要逐窗判定。例如半宽取 $(1/6,1/8,1/4)$，窗心取 $(0,1/4,-1/4)$ 时，矩形面积为 $1/12$，两角被各切去一个直角边长 $1/24$ 的等腰三角形，余下面积 $47/576$。只将第三窗心移到零，斜带在矩形内截出半边，面积降为 $1/24$。

对非空的有限奇素数目录，记 $D$ 为前两枚**有向**相位落入任意半开弧盒的经验比例与该盒面积之差的绝对值上确界。物理读数的双倍角映射在有向环面上有四片提升。令 $w=\min(a,b)$，把每片沿短边等分为 $K$ 列。斜带边界斜率为 $-1$，内外矩形逼近的面积差共为 $O(w^2/K)$，这些矩形的计数误差共为 $O(KD)$。把半开矩形端点从内外两侧逼近开窗端点，夹逼对落在边界上的拍也成立。取 $K=\max(1,\lceil w/\sqrt D\rceil)$，所得经验通过率与上述面积相差 $O(w\sqrt D+D)$。再读取第三钟有向实部的符号，筛选 $\Re U_3<0$ 的拍。任一前钟的有向相位平移半圈会交换第三钟的符号，并保持全部物理读数。联合事件的哈尔面积减半，经验比例仍以整份目录为分母。额外的符号边界也是同方向的斜线，误差界同阶。[三窗交叠面积与模八素数拍复算](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7303912088)

已知种子且保留精确有理读数时，离散拍还携带更多信息。令 $a_m=\Re(3+4i)^m$，由 $a_1=3,\ a_2=-7$ 与 $a_{m+2}=6a_{m+1}-25a_m$ 得 $a_m\equiv3\pmod5$（$m\ge1$）。所以第二只钟在任意正整数拍 $n$ 的读数 $s_2(n)=a_{2n}/5^{2n}$ 的最简分母恰为 $5^{2n}$。精确分母唯一确定拍号，进而可计算各提升。分母随拍号指数增长，而所有三读数仍位于紧立方体 $[-1,1]^3$。任意正误差半径下，必有不同拍号容许同一报告，因此不能保证唯一反演。[最简分母的推导](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7302262229)

若报告 $\tilde s_j=s_j+e_j$，三个误差可分别在 $[-r,r]$ 内任取，报告无需截断或满足物理相位的相容关系。固定判据取 $-\operatorname{sgn}(1+\sum_j\tilde s_j)$，零归不确定。对给定真实读数，存在允许的报告使判据失去严格正确的符号，当且仅当 $|1+\sum_js_j|=4|c_1c_2c_3|\le3r$，因为误差之和恰遍历 $[-3r,3r]$。记 $B(r)$ 为这些可失判拍在全部奇素数拍中的极限比例，先固定 $r>0$ 令素数采样上限趋于无穷，再令 $r\downarrow0$。`ARGUED` 手工推导得到

$$
B(r)=\frac{9}{\pi^2}r\log(1/r)+O(r).
$$

其非线性次序来自三条零线的相交。绝对积 $|\cos a\cos b\cos(a+b)|$ 在边长 $\pi$ 的环面上，两两横截的零线共有三个交点，无三重交点。每个交点以一个消失因子为局部坐标 $u$、其余两因子的积为 $v$，面积因子为 $1+O(|u|+|v|)$，因而 $|uv|\le\delta$ 的局部面积主项为 $4\delta\log(1/\delta)$，其中 $\delta=3r/4$。其余简单零线只贡献 $O(r)$，归一面积为 $\pi^2$。零线和固定正阈值的边界均为零测，故连续哈尔面积也给出上述素数拍比例。取 $r=1/100$，极限比例积分约为 $0.05374$，在不超过 $10\,000$ 的 $1\,228$ 个奇素数拍中精确比较得 $69$ 个可失判拍。这里计算的是固定判据在允许误差盒下的最坏情形可失判比例，随机噪声的实际误判率或限制报告仍来自同一环面的判定需另指定模型。[交点面积推导、积分与整数复算](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7302268106)

若还要分辨同一投影的两个旋量 $j,-j$，可以在 $(1,i)$ 平面和 $(j,k)$ 平面各放一个带符号的参照，用 $(1+w\cdot x)/2$ 读出旋量 $x$ 与参照 $w$ 的重叠。第一平面与 $j$ 正交，两个读数都是 $1/2$。第二平面的参照起初为 $(j+3k)/\sqrt{10}$，两个概率相差 $1/\sqrt{10}$。取临界线上一个零点的正虚部 $\gamma$ 给两枚参照计时，各自在所在平面转过 $\gamma t$。当 $\gamma t=\arctan(1/3)$ 时，第二枚参照恰好转到 $k$，两枚参照对 $j,-j$ 读出的概率都变成 $1/2$。已知钟相位时，将参照反向校准同一角度即可恢复原有间距。 [24 个 Hurwitz 输出的手工推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7265215821)

如果可观测量直接给出旋转矩阵，四个迹就能完成同一比较。设参照和两只钟的矩阵 $T_e,T_U,T_V$ 共用一对输入与输出框架，令 $X=T_e^{-1}T_U$、$Y=T_e^{-1}T_V$。输出框架在相对矩阵中相消，输入框架的变动只给四个矩阵 $X,Y,XY^{-1},XY$ 施加同一个共轭。对它们分别取 $a(R)=(1+\operatorname{tr}R)/4$，得到 $x^2,y^2,z^2,w^2$，其中 $w$ 是相对四元数乘积的实部。四元数相乘给出 $z+w=2xy$，因此

$$
xyz=x^2y^2+\frac{z^2-w^2}{4},
\qquad
E=1-x^2-y^2-\frac{z^2+w^2}{2}+2x^2y^2 .
$$

前三个迹在上面的太极旋子对中相同，第四个读数 $w^2$ 分别为 $0$ 和 $1$。对已经落在 $\mathrm{SO}(3)$ 上的重建矩阵，若三个弗罗贝尼乌斯误差分别为 $\delta_e,\delta_U,\delta_V$，则 $|\Delta E|\le(\delta_e+\delta_U+\delta_V)/(2\sqrt2)$。这是因为旋转矩阵差的弗罗贝尼乌斯范数恰为相应秩一投影差的两倍。取 $(e,U,V)=(1,i,j)$ 并将 $V$ 换为 $i$ 时，亏量的差为 $1$，唯一变动的矩阵差为 $2\sqrt2$，达到该系数。

四个标量读数也能用来检验两只钟是否与同一参照相容。将读数依次记为 $(a,b,c,d)$，令 $p=ab+(c-d)/4$，并把上式的亏量写成 $E(a,b,c,d)$。立方体 $[0,1]^4$ 中恰好满足下列两式的读数可以由一对有序旋转实现。

$$
p^2=abc,\qquad E(a,b,c,d)\ge0 .
$$

第一式来自 $p=xyz$，第二式是 $1$ 和两枚单位四元数的格拉姆行列式非负。反过来，若 $ab>0$，取 $x=\sqrt a$、$y=\sqrt b$、$z=p/\sqrt{ab}$。这给出 $z^2=c$，且 $(2xy-z)^2=d$。若 $ab=0$，则 $p=0$、$c=d$，可取 $x=\sqrt a$、$y=\sqrt b$、$z=\sqrt c$。三阶格拉姆矩阵的二阶主子式为 $1-a,1-b,1-c$，其行列式为 $E$，故矩阵半正定。它可在实四维空间中由三个单位向量实现，并将第一个向量选为 $1$。同一读数还确定一个同时共轭类。平方半迹和三重乘积把两组提升的符号对齐，随后两组虚部向量的格拉姆数据相同，张成空间至多二维，因而可用同一个保向旋转对齐。[共轭类与全域误差界的推导](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7265153816)

若原始四读数的欧氏误差至多为 $\eta$，可选一个最近的可行读数。可行集是紧的，修正后的读数与真实读数相距至多 $2\eta$。按两枚旋转矩阵在共同共轭下的最小乘积弗罗贝尼乌斯距离计，恢复共轭类的误差为 $O(\eta^{1/3})$。立方根阶是全域最优的。取可行半迹 $(h,h,h)$ 与 $(h,h,-h)$，其中 $0<h\le1/4$。两组读数的差只有第四项，大小为 $8h^3$，而两共轭类的距离至少为 $2\sqrt2\,h$。读数中点因此可由两组输入在同一误差预算下产生。若只恢复 $E$，可把原始读数逐项截到 $[0,1]$ 后代入多项式。截取不增大到真值的距离，且 $\|\nabla E\|_2\le\sqrt{5/2}$，故误差至多为 $\sqrt{5/2}\,\eta$。这些误差界适用于共同框架中的旋转读出，独立于经典 RH 和 AXIOM-Ω。

同样的读法可用于《量子几何》§38.18 的双侧算子 $H_{a,b}(q)=a q\bar b$。对有序算子对 $X=H_{U_L,U_R}$、$Y=H_{V_L,V_R}$，分别读取左、右两侧的四个伴随旋转迹。单独把 $X$ 或 $Y$ 取负不改变这八个读数。要判断两组有序算子对是否能通过同一个保向框架变换对齐，还须比较这些中心符号。令 $(x_s,y_s,z_s)$ 为侧 $s$ 的三个带符号半迹，并取普通复数

$$
C_s=(x_s+i y_s z_s,\ y_s+i x_s z_s,\ z_s+i x_s y_s),
\qquad Z_j=C_{L,j}\overline{C_{R,j}}\quad(j=1,2,3).
$$

更换 $X,Y$ 的提升符号 $(\epsilon,\delta)$ 时，两侧对应的三项都分别乘以 $\epsilon,\delta,\epsilon\delta$，故 $Z_j$ 保持。若改变的是算子本身的中心符号，可只换一侧提升，三项 $Z_j$ 就分别带出这三个符号。

八迹固定后，每侧的带符号半迹至多相差这个符号作用。共轭保持半迹，反之同侧两虚部的 Gram 数据相同就可用保向旋转对齐。故一侧能用共轭实现的换号，恰是保持该侧全部非零半迹的换号。某个符号因子在这一侧被约束，当且仅当它对应的半迹非零，或者其余两个同时非零。这也正是相应 $C_{s,j}$ 非零的条件。可以在任一侧吸收的换号给出同一个四维共轭类，因此只有两侧都约束的符号因子需要读出。它们正由非零的 $Z_j$ 判别。两侧都约束的因子有零个、一个或三个，分别留下一个、两个或四个共轭类。[完整的符号判据与误差证据](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7265963148)

例如，令 $U_L=V_R=i$，$V_L=U_R=(1+i+j+k)/2$。这时 $(X,Y)$ 与 $(-X,-Y)$ 的四个普通迹 $\operatorname{tr}X,\operatorname{tr}Y,\operatorname{tr}(XY^{-1}),\operatorname{tr}(XY)$ 均为 $(0,0,1,1)$，而 $Z_1,Z_2$ 的符号相反。固定八迹，对三项复数读出计联合欧氏噪声，噪声严格低于最小类间距的一半时，最近类恢复才有统一保证。两个类时该半径为唯一非零的 $|Z_j|$。四个类时每个非平凡换号恰改变两项，半径为最小两个 $|Z_j|$ 的平方和开方。达到该半径时，两类读出的中点无法区分。这是校准的双侧旋转模型中的有限比较，独立于 RH 与 AXIOM-Ω。

若所有读数都有噪声，可保留八个归一化伴随迹，补入三个乘积 $x_Lx_R$、$y_Ly_R$、$z_Lz_R$，再读取普通复数

$
W=(x_L+i x_R)(y_L+i y_R)(z_L+i z_R)
$

的实部与虚部，合计十三个实数读出。每次更换提升的符号都会改变三个复因子中的两个，故乘积保持。前十一个读数决定三个实二维向量 $(x_L,x_R)$、$(y_L,y_R)$、$(z_L,z_R)$ 各自的秩一格拉姆矩阵。设两组完整读数的欧氏距离为 $0<\delta\le1$。三个秩一矩阵的误差均为 $O(\delta)$，逐个换号可将向量差压到 $O(\sqrt{\delta})$。奇数次换号会把一组的 $W$ 变号。若每个因子的模都大于 $\delta^{1/3}$ 的充分大常数倍，对齐后两组乘积的差就小于原乘积模长的一半。这使原读数中两组 $W$ 的差大于 $\delta$，与完整读数的距离矛盾。所以可反转一个 $O(\delta^{1/3})$ 的小因子修正奇偶性。读数完全一致时，如须反转，其因子必为零。

同一个提升换号由此给出六个带符号半迹的 $O(\delta^{1/3})$ 误差。每侧虚部的格拉姆矩阵还有由四个平方读数直接控制的迹与行列式。取二阶矩阵的正平方根可把误差传给同一平面里的两个虚部向量，秩下降时也成立。格拉姆迹很小时，带符号半迹远离零，平方读数可在这里给出所需的更强标量误差界。两侧的保向平面对齐可提升为共同的四维共轭。按所有这类共轭下的最小乘积弗罗贝尼乌斯距离计，共轭类误差为 $O(\delta^{1/3})$。原始读数的欧氏噪声至多为 $\eta$ 时，任何最近可行读数距真值都至多为 $2\eta$。

匹配的下界在一个状态的两侧均取半迹 $(h,h,h)$，另一个状态的两侧均取 $(h,h,-h)$，其中 $0<h\le1/4$。每侧第四个平方读数相差 $8h^3$，而 $W$ 的变化模为 $4\sqrt2 h^3$。十三个读数的联合欧氏距离为 $4\sqrt{10}h^3$，两四维共轭类的距离至少为 $2h$。在两个读数之间取中点，便能用同一半间距噪声预算产生同一观测。最优的最坏共轭类误差是 $\eta^{1/3}$ 阶。这一比较在校准的四元数旋转中成立，独立于 RH 与 AXIOM-Ω。[推导与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7266058607)

最短原弧给出了轴角 $v$。若要移动两只原始钟的标量相位，改动多短的边就够了？固定单位荷的背景边输运，允许所有顶点重定相，并令 $D$ 为可改边的平方弦长上限。闭路上的相位乘积消去了顶点相位。$D<372$ 时两钟都不能移动（最短弦的平方长为 $12$），$372\le D<724$ 时恰可让两钟同移任意角，$D\ge724$ 时可让两钟独立移动。按同一单位荷比较[第七章](ch07-chiral-three-generations.md)选取的两枚正零点，两个钟移不同，故所需的最小上限恰为 $724$，在这一上限下最少须改动 $42$ 条无向壳边。[闭路与最少改边数](https://github.com/the-omega-institute/trureturing-experiments/blob/78d69c0ea72a7e4e1b8b63562031d5bf35e5e655/experiments/ch39-omega-research/replay/%E5%8D%81%E4%B9%9D%E7%82%B9%E5%A3%B3%E4%B8%A4%E9%92%9F%E8%81%94%E7%BB%9C%E7%9A%84%E5%B1%80%E9%83%A8%E5%BC%A6%E9%95%BF%E9%98%88%E5%80%BC.md)

**临界弦长的改边数（手工推导，`ARGUED`）。** 把实际零点换成任意目标钟移，仍可精确计算最少改边数。令 $\alpha,\beta$ 分别为 $724,804$ 两组边的钟移，并记 $\delta=\alpha-\beta$。角度都按 $2\pi$ 取模。固定上限 $D=724$ 后，最少改边数为

| 目标条件 | 最少无向改边 |
| --- | ---: |
| $\beta=\delta=0$ | $0$ |
| $\beta=0$ 且 $\delta\ne0$ | $6$ |
| $\delta=0$ 且 $\beta\ne0$ | $36$ |
| $\beta=\delta=\pi$ | $40$ |
| 其余 $\beta$ 与 $\delta$ 均非零的点 | $42$ |

在双半周点，三个主分量之间的边束偏好相差半周。恰有一个主分量取半周时，这些边束节省的改边数超过它通往单点分量的额外改边数，故最优值由 $42$ 降到 $40$。对于第 7 章上型第 $2\,345\,666$ 枚和下型第 $964\,890$ 枚正零点，从下型移到上型的读数给出 $\beta\approx0.09687$、$\delta\approx2.93212$ 弧度，因而落在 $42$ 边一类。[附录 A.5 的计数推导](appendix-a.md#sec-ou-appa-clock-bundle-count)

十九站的 Voronoi 短边既给出两钟的几何频率，也能传递它们的相位比。在三维实空间中固定共同球心和半径平方 $867$，$42$ 条带标号短边的实长度便唯一确定十九站的 Gram 矩阵，包括两种钟所用的角差。若再给定未取模的零点高度 $\gamma$，就能算出 $z_{724}=e^{i\gamma(\theta_{724}-\theta_{244})}$ 和 $z_{804}=e^{i\gamma(\theta_{804}-\theta_{244})}$。将比值 $r=z_{804}/z_{724}$ 乘到极点引出的三条有向辐边上，再给三条短边施加与高度无关的几何修正，沿固定短边路径的乘积便在一组全图相容的端点换相下精确恢复十二条原长钟边的输运，对所有整数荷同时成立。[短边长度的几何重建](https://github.com/the-omega-institute/trureturing-experiments/blob/c2cb235e1e5eb82bce1b343c73af71a532cec3fa/experiments/ch39-omega-research/replay/%E5%9B%9B%E5%8D%81%E4%BA%8C%E6%9D%A1%E7%9F%AD%E8%BE%B9%E9%95%BF%E5%BA%A6%E5%94%AF%E4%B8%80%E7%A1%AE%E5%AE%9A%E5%8E%9F%E4%B8%89%E7%BB%B4%E5%A3%B3%E7%9A%84%E4%B8%A4%E7%A7%8D%E9%92%9F%E9%A2%91.md) · [短边上的双钟输运构造](https://github.com/the-omega-institute/trureturing-experiments/blob/5f41aae25793096d158f27f0bf9a99eb99f11bdd/experiments/ch39-omega-research/replay/%E4%B8%89%E6%9D%A1%E5%B1%80%E9%83%A8%E8%BE%90%E8%BE%B9%E7%B2%BE%E7%A1%AE%E4%BC%A0%E9%80%92%E5%8D%81%E4%BA%8C%E6%9D%A1%E9%95%BF%E8%BE%B9%E7%9A%84%E9%9B%B6%E7%82%B9%E9%92%9F.md) 给定实际零点高度，在十八个外站—内站对的定向大圆上分别从两端发出单位角速的波。从外站到内站走短弧，从内站到外站走余弧，各通道在交叉处独立。以平方弦长 $244$ 的传播时间为各方向的参考，并校准自旋 $1/2$ 绕圈一次的 Berry 符号 $-1$，首达读数就同时给出两钟的单位荷输运 $B(x,y)z_d$ 及其逆，其中 $B(x,y)$ 是短弧的裸 Berry 输运。若要求这些高度本身是图的固有频率，总传播时间与固定结点的散射律还会约束读数。等导纳 Kirchhoff 结点不另加相移时，第 $11430$ 至 $11432$ 枚正零点到最近固有频率的距离均大于 $0.005$。[大圆往返与自旋输运](https://github.com/the-omega-institute/trureturing-experiments/blob/590041ce4d224ab5a06e6eaf4c250ef6ae99dca5/experiments/ch39-omega-research/replay/%E5%AF%B9%E8%B7%96%E8%BF%94%E5%9B%9E%E7%9A%84%E8%87%AA%E6%97%8B%E7%8E%AF%E9%87%8F%E4%B8%8E%E5%AE%9A%E5%90%91%E5%A4%A7%E5%9C%86%E7%9A%84%E6%9C%AC%E5%BE%81%E9%A2%91%E7%8E%87.md) · [固定散射的时延界](https://github.com/the-omega-institute/trureturing-experiments/blob/3c2ab48d631152d8e2b93bedd38db52cc72c39e5/experiments/ch39-omega-research/replay/%E4%B8%AD%E9%80%94%E4%BB%BB%E6%84%8F%E9%85%89%E6%95%A3%E5%B0%84%E4%B8%8B%E5%AE%9A%E5%90%91%E5%BC%A7%E8%B0%B1%E5%AF%B9%E5%AE%9E%E9%99%85%E9%9B%B6%E7%82%B9%E7%9A%84%E8%A6%86%E7%9B%96%E4%B8%8A%E9%99%90.md) · [等导纳结点的读数](https://github.com/the-omega-institute/trureturing-experiments/blob/1635f3226692dc5b29a9f1caf2236ee1854da5ff/experiments/ch39-omega-research/replay/%E7%AD%89%E5%AF%BC%E7%BA%B3%E7%BB%93%E7%82%B9%E7%9A%84%E5%8D%81%E5%85%AB%E5%9C%88%E9%A2%91%E8%B0%B1%E4%B8%8E%E5%8D%81%E5%85%AD%E5%80%8D%E5%B0%8F%E7%AA%97%E5%BE%8B.md)

在同一等导纳十八圈模型中（MODEL/NUM），把各站的支路振幅分为等幅分量和站内和为零的分量。每类分量在全图共用一个标量被动响应，可含任意有限个非负权重的共振极点，内频在 $[0,M]$ 内，$M\approx164.40083$ 为十九站平方质量上界。以正零点虚部为中心取半宽 $0.005$ 的闭窗。要使第 $11430$ 至 $11432$ 枚的三个窗内各有一个传播本征频率，最小耦合范数约为 $286.16627858$。这里的范数取两类极点权重分别求和、开平方后的较大者。两类都只取极点 $M$，等幅耦合取 $107.5$、零和耦合取该最小范数，即可达到。两类强度由三窗校准。无论怎样重新选取极点和强度，凡仍命中这三窗的响应，都同时错过第 $11429$ 和第 $11433$ 枚的两个邻窗。若改为读取每站支路振幅的总和，同一局域耦合便使度六内站与度三外站的等幅增益平方之比为 $2:1$。配上共享的零和增益，第 $11430$ 至 $11433$ 枚四窗可以同时命中。即使内外站的等幅和零和响应四者都可独立选择，第 $11429$ 至 $11433$ 枚五窗中也最多同时命中四个。 [被动响应的最小耦合与邻窗排除](https://github.com/the-omega-institute/trureturing-experiments/blob/c514f219452f135830236d424ce818cea3d5ad08/experiments/ch39-omega-research/replay/%E4%B8%A4%E7%A7%8D%E5%85%A8%E5%9B%BE%E5%85%AC%E5%85%B1%E7%AB%AF%E5%8F%A3%E5%93%8D%E5%BA%94%E7%9A%84%E4%B8%89%E7%AA%97%E9%94%90%E8%8C%83%E6%95%B0%E4%B8%8E%E4%B8%A4%E4%BE%A7%E6%95%B4%E7%AA%97%E6%8E%92%E9%99%A4.md) · [按站点度数区分响应的四窗界](https://github.com/the-omega-institute/trureturing-experiments/blob/95d846e4fbcb8f131e788741d2e466bb71557b45/experiments/ch39-omega-research/replay/%E5%86%85%E5%A4%96%E7%AB%99%E5%88%86%E5%88%AB%E5%93%8D%E5%BA%94%E6%97%B6%E4%BA%94%E4%B8%AA%E8%BF%9E%E7%BB%AD%E9%9B%B6%E7%82%B9%E7%AA%97%E6%9C%80%E5%A4%9A%E5%91%BD%E4%B8%AD%E5%9B%9B%E4%B8%AA.md)

五窗读数的物理解释还取决于仪器能否分辨夸克味（MODEL/NUM）。令每个味的场在结点严格连续，并在各站使用相同的归一化无耗散被动负载。若同一味在第 $11431$ 与 $11432$ 枚零点窗内都有传播模，两次命中的频率之间必有一个正权的负载极点。若仪器只记录各味传播谱的并集，每窗可以由不同味命中。对书中采用的 $1\,\mathrm{TeV}$ 汤川输入，两味共用结点质量、弹簧和希格斯增益 $g$，第 $j$ 味的接触权重为 $g^2y_j^2$，就能覆盖第 $11429$ 至 $11433$ 枚五窗，即使所有内部频率都取为 1。以粲、顶两味标定负载后，六味并谱在第 $11428$ 与 $11434$ 枚的两个邻窗均为空。这里的负载用目标零点窗校准。由物质作用独立给出这些零点高度与高能交汇尺度，仍待推导。 [两味并谱与六味邻窗](https://github.com/the-omega-institute/trureturing-experiments/blob/ce16e8d25e9c2c59073868baada497f5e957ab13/experiments/ch39-omega-research/replay/%E4%BD%8E%E5%86%85%E9%A2%91%E6%97%B6%E4%B8%A4%E4%B8%AA%E5%A4%B8%E5%85%8B%E5%91%B3%E7%9A%84%E5%B9%B6%E8%B0%B1%E5%8D%B3%E5%8F%AF%E8%A6%86%E7%9B%96%E4%BA%94%E4%B8%AA%E7%9B%B8%E9%82%BB%E9%9B%B6%E7%82%B9%E7%AA%97.md) · [希格斯顶角与各味接触权重](https://github.com/the-omega-institute/trureturing-experiments/blob/9c257eb5a02d1e71c647868c9cd98c53553091fe/experiments/ch39-omega-research/replay/%E5%90%8C%E4%B8%80%E5%B8%8C%E6%A0%BC%E6%96%AF%E6%B1%A4%E5%B7%9D%E9%A1%B6%E8%A7%92%E5%9C%A8%E4%BA%94%E4%B8%AA%E9%9B%B6%E7%82%B9%E7%AA%97%E6%9C%80%E5%A4%9A%E5%AE%B9%E7%BA%B3%E4%B8%80%E4%B8%AA%E5%A4%B8%E5%85%8B%E5%91%B3%E9%80%9A%E9%81%93.md)

十八个圆中的每个圆，两条有向段的总传播时间为 $2\pi$。对任意固定酉散射，本征相位计数给出每单位高度 $18$ 的外尔斜率。带静态通道相位的对角直通散射可使五个目标纵坐标都精确落入谱中。对严格核定编号的零点纵坐标作区间检验，证实无附加相位的 Kirchhoff 结点漏掉中间三窗。在场值严格连续、具单一归一化公共通道 Foster 负载、固定反射差分通道且正内频位置不受限的模型中（区别于上文有界内频双响应模型），五窗跨度内的最少极点数，单味为一，双味并谱为零，而计及所有正内频时单味恰需两个极点。 [#3596](https://github.com/the-omega-institute/trureturing-books/issues/3596#issuecomment-7255416279)

这个输入能否从其余弧钟读出？把截止外的站对也计入，十九站间三十种弧角的全部有理线性关系由 $\theta_{136}=\theta_{12}+\theta_{68}$ 生成。第三章的冻结 RH 定理 [@thm-ou-ch03-imported-rh] 给出每个正虚部非平凡零点的形式 $\rho=1/2+i\gamma$。将它代入朗道显式公式，再用韦伊判据，得到三十种弧钟沿按重数计的正零点在这条关系规定的二十九维环面上联合等分布。设固定的连续规则仅从 $724,804$ 以外的二十八种弧钟 $e^{i\gamma\theta_d}$ 预测 $r$，其中 $\gamma$ 为零点高度。对任意 $0\le\epsilon\le\pi$，角误差不超过 $\epsilon$ 的渐近比例恰为 $\epsilon/\pi$。由作用量选出这两种角差与零点高度的原理仍是开放问题。[二十八种弧钟的预测界](https://github.com/the-omega-institute/trureturing-experiments/blob/51c36e18488f3e53061d6b9ba91b111878368583/experiments/ch39-omega-research/replay/%E5%85%B6%E4%BD%99%E4%BA%8C%E5%8D%81%E5%85%AB%E7%A7%8D%E5%BC%A7%E9%92%9F%E4%B8%8D%E8%83%BD%E8%BF%9E%E7%BB%AD%E9%A2%84%E6%B5%8B%E4%B8%A4%E6%9D%A1%E5%8E%9F%E9%9B%B6%E7%82%B9%E9%92%9F.md) · [Alpöge 原证明的 RH 声明](https://github.com/the-omega-institute/riemann-hypothesis/blob/b14f2bd19e5e12a4ba6b1d207e3c5fbb06e49ed6/src/Main.lean) · [独立核验回执](https://math.mit.edu/~drew/grh/audit.log)

`MODEL` 同一个正零点可以驱动两种自旋转动。设最低正谱高为 $\gamma_1$，令 $\lambda=\pi/\gamma_1$，按 $(1/4+\gamma^2)^{-1}$ 的归一化权重抽取正谱高 $\gamma$。取偶维读头，用 $C_d(x)=\sin(dx)/(d\sin x)$ 读取两种旋子符号的归一化差值。一次转动走过 $x=\lambda\gamma/d$；绕两根垂直轴依次各转 $x/\sqrt2$，终点角为 $\theta=\arccos(\cos^2(x/\sqrt2))$。保留每次抽到的谱高，就能按谱高分别比较两路并取差的绝对值。若只记录一个比特，哪个相位最值得保留？`ARGUED` 当 $d$ 增大时，按 $\cos(\lambda\gamma-\pi/6)$ 的正负分组，在每组中先对 $C_d(\theta)-C_d(x)$ 求加权和，再把两组和的绝对值相加，可以保留完整谱高标签首项的约 $79.07\%$。先对缩放高度积分，固定相位 $\phi=\lambda\gamma\bmod 2\pi$ 的带符号首项密度正比于 $-\cos(\phi-\pi/6)$。在轨道闭包上取 Haar 测度，每个分区单元贡献该密度积分的绝对值。按正负号分组即取到绝对值积分，三角不等式给出一切固定、边界零测的有限相位分区的上界。只观察二倍频 $2\lambda$ 时，带符号首项在每一组中抵消；观察半频 $\lambda/2$ 时，先把相位加倍即可读回这个比特。[两次正交转动的谱带](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7267716935) · [最优比特与整数频率关系](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7267808094)

如果高度未知，能否从壳自身的响应反推两只钟？在十九站静态模型中消去十个重站，余下九站的矩阵记作 $S$。测量它的行列式，再测量只向第零站施加单位源时该站的响应。两项读数在第 38 枚正零点附近可反推出两个小角位移，但整张相位环面上恰有四组相位给出完全相同的读数。把单位源移到第一站，四种响应便两两分开。第 36 至 43 枚各自都能用这三个静态数选定相位。若允许相位在整个环面上取值，即使行列式和九个同站响应完全相同，两组相位在同一纯规范两圈模型中的匹配能标仍可相差超过 21 819 GeV。在第零站加源、第一站接收，就能分开这对输入。把行列式与三个轨道代表（第零、第一和第六站）的同站响应，以及六对固定站之间的零频传输强度 $|(S^{-1})_{ij}|^2$ 合起来，便能在整张环面上唯一确定两只钟的相位，最少需要几对站仍未知。由主联络选出物质作用和绝对能标仍是统一问题的一部分。[八个零点的全环面区间检验](https://github.com/the-omega-institute/trureturing-experiments/blob/71cbf72168491d76316de111b6136c79e0597755/experiments/ch39-omega-research/replay/ch39-global-schur-two-reading-fibers.py) · [同站响应相等的能标反例](https://github.com/the-omega-institute/trureturing-experiments/blob/71cbf72168491d76316de111b6136c79e0597755/experiments/ch39-omega-research/replay/ch39-three-reading-schur-collision.py) · [六对站的全环面辨认](https://github.com/the-omega-institute/trureturing-experiments/blob/f64f46efdeba522ff2816a5efacbcc928306a3a9/experiments/ch39-omega-research/replay/ch39-global-port-intensity-inverse.py)

`MODEL` 在三站高斯模型中，用直达输运配准共同霍普夫端点的标架，把相对纤维相位作为闭路增益 $\eta$。设两条有效跃迁的权为 $1,2$。消去中间站后，两端各有两个复分量，在所有背景下共用精度 $D>3$，交叉系数为 $C=1+2\eta$。平凡闭路 $\eta=1$ 的概率为 $p$。在扭转支，按任意概率律抽取正 ζ 零点纵坐标 $\gamma$，等权取 $\eta=i(\rho-1)/\rho$ 或其共轭。临界线定理给出 $\rho=1/2+i\gamma$，故 $|\rho-1|^2-|\rho|^2=1-2\Re\rho=0$，所选增益在纤维上只改变相位。[临界线定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [相对霍普夫相位示例](https://github.com/the-omega-institute/trureturing-books/blob/e3a49d210c2c7b11e0dc6595b8a3b9ae1ed0437f/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-2)

记 $t=|C|^2$、$M=\mathbb E\Re(C^2)$，期望按场积分前的背景权计算。增益圆 $|C-1|^2=4$ 给出 $2\Re C=t-3$，所以 $2\Re(C^2)=t^2-8t+9$。在扭转支，令 $s=\gamma/(\gamma^2+1/4)$，由 $\eta=i(1-1/\rho)$ 得 $\Re\eta=-s$，因而 $t=5-4s$、$-\Re(C^2)=g(s)=3+4s-8s^2$。所有正纵坐标都满足 $\gamma>14$，故 $0<s<1/14$、$t<5$、$g(s)>3$。[首零点包围](https://github.com/the-omega-institute/trureturing-books/blob/e3a49d210c2c7b11e0dc6595b8a3b9ae1ed0437f/books/omega-unification/zh/appendix-a-transfer-spectrum.md#L712)

反射交换配准后的两端。在 $\mathbb C^2$ 的归一高斯测度 $\mu_D(dz)=(D/\pi)^2e^{-D\|z\|^2}\,d^4z$ 下，展开背景平均核 $\mathbb E\exp(Cx^*y+\bar C y^*x)$。由于 $|C|\le3<D$，有界测试的绝对级数可积。各项为

$$
\frac{\mathbb E(C^m\bar C^n)}{\alpha!\beta!}\left|\int f(z)z^\alpha\bar z^\beta\,d\mu_D(z)\right|^2,\qquad m=|\alpha|,\ n=|\beta|.
$$

共轭等权使系数为实数，中心偶条件 $f(-z)=f(z)$ 消去奇次数。二次纯项未除阶乘的系数为 $M$，混合项为 $\mathbb E t$。对偶次数 $q=m+n\ge4$，扭转项的绝对值至多为 $t^{q/2}\le3^q(25/81)<3^{q-2}g(s)$。计入平凡支的 $p3^q$ 后，平均系数至少为 $3^{q-2}M$。反过来，在半径 $\epsilon$ 的球内取 $f(z)=\bar z_1^{\,2}$，球外取零。角积分在二次项中只留下系数为 $M/2$ 的纯项。其矩平方的首项为正的 $\epsilon^{16}$ 阶，高次项总计为 $O(\epsilon^{20})$。因此，所有中心偶测试的反射二次型均非负，当且仅当 $M\ge0$。[反射判据的推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7344070685)

单个复分量的端点行列式给出相对于无跃迁情形的高斯积分比 $D^2/(D^2-t)$。两个分量使此比值平方，再按固定背景权平均。令 $h=9/D^2$，归一化配分函数为 $V(h)=\mathbb E(1-ht/9)^{-2}$。在零点展开，前两项泰勒系数为 $c_1=2\mathbb E t/9$、$c_2=3\mathbb E(t^2)/81$。代入圆恒等式得 $2M/9=1-4c_1+3c_2$，所以两项理想系数判定整个中心偶扇区是否反射正。

在 $\gamma>14$ 上，$s$ 随 $\gamma$ 严格递减，$g$ 随 $s$ 严格递增。因此在 $M=9p-(1-p)\mathbb E_{\rm tw}g(s)$ 中，扭转支均值在谱权全集中于首零点时最大。对任意扭转谱权都成立的平凡闭路最小概率恰为

$$
p_* = \frac{g(s_1)}{9+g(s_1)},\qquad s_1=\frac{\gamma_1}{\gamma_1^2+1/4}.
$$

将首零点包围 $\gamma_1\in[14.134724,14.134726]$ 的两端按单调方向代入，得到 $0.26486776<p_*<0.26486778$。[首零点门槛的有理数复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7344070685)

要把判据用于十九站作用，还须导出跃迁权和背景概率，并逐谱高验证消元后两端精度相等、有效跃迁落在同一个固定增益圆上。

**十九站核的有限半径反例。** 在[十九站零移位作用](https://github.com/the-omega-institute/trureturing-experiments/blob/d5403d62c7ad07fc0bf1b984099403b6155a2730/experiments/ch39-omega-research/replay/ch39-arc-relative-determinant.py)中，先用零相位跃迁 $C_0$ 配准纤维标架，再在这个标架中将每个双钟背景的两端核与端点交换核等权配对。令 $D$ 为两端的公共有效精度，$C$ 为配准前的跃迁，$r=|C|$，$\varphi=\arg(C/C_0)$。消去十六个外站会留下三个内站构成的厄米循环矩阵。记其对角元为 $d$、有向 $01$ 元为 $b$，再消去一个内站便得到 $D=d-|b|^2/d$、$C=\overline b^{\,2}/d-b$。两个复分量使随背景变化的高斯积分权为 $d^{-2}$。

两端取同一平方半径 $u$，将第二个复分量限制在零附近。第一分量环上的第 $k$ 角系数与下式同号，其中 $I_k$ 是修正贝塞尔函数，$\mu$ 是双钟环面的归一化 Haar 测度。

$$
\int d^{-2} e^{-2Du} I_k(2ru)\cos(k\varphi)\,d\mu.
$$

大半径放大衰减率 $D-r$ 的差异。三站化约只含 $1,\cos\theta,\cos\vartheta,\cos(\vartheta-\theta)$。区间方格核对给出 $6<d\le8$，且 $D-r\le4.300$ 的区域上 $\cos(8\varphi)<-0.03$。在 $(\pi,\pi)$ 附近半边长 $0.002$ 的方格上还有 $D-r<4.298$、$1.2<r<1.3$。取 $u=128^2$，用 $e^x/(24\sqrt x)\le I_8(x)\le e^x$（下界适用于 $x\ge512$），除以 $e^{-2\cdot4.298u}$ 后，该方格的负贡献绝对值大于 $3.83\times10^{-14}$，整个反号区的正贡献小于 $9.60\times10^{-31}$。严格负值经连续性传给有界窄环测试，故这个配对核违反反射正性。

将两只钟接到正零点纵标时，[完整泊松窗口的宽窗极限](appendix-a-native-ckm-clock-harmonics.md#ou-ckm-four-center-poisson-clocks)把有限半径的严格负值传给充分宽的谱窗。此处固定了背景制备、配准与交换，物理作用如何选定这些操作仍须推导。

若两端按同一概率律 $\nu$ 独立旋转，并擦去角度记录，第 $k$ 角二次型乘 $|\widehat\nu(k)|^2$。同一半径处的第十角模也严格为负。其低衰减区域上 $\cos(10\varphi)<-0.4$，复算分别给出归一化负贡献绝对值下界 $5.11\times10^{-13}$ 和正贡献上界 $9.60\times10^{-31}$。要消去这两个负方向，必须有 $\widehat\nu(8)=\widehat\nu(10)=0$。

这两个约束给出二次角保留量的锐界。将 $\widehat\nu(2)$ 调到非负实轴，写 $x=\cos(2\theta)$、$h=\cos(\pi/9)$、$t=\cos(2\pi/9)$、$s=(1-t)/(1+h)$。设 $A=1-s$、$B=(2h+5s)/9$、$F=s-B$，$T_j$ 为切比雪夫多项式。因 $T_4(t)=T_5(t)=-h$、$4B-5F=2h$，有

$$
A+BT_4(x)+FT_5(x)-x=(1-x)(x-t)^2(Ux^2+Vx+W),
$$

其中 $U=-16F$、$V=(1+2t)U-8B$、$W=(A+B)/t^2$。区间复算给 $U>0$、$V^2-4UW<-2.89$。两条角约束消去左边的两个切比雪夫均值，故二次角二次型的保留比例至多为 $A^2=0.7733184030943\ldots$。在 $0$ 处取权 $h/(1+h)$，在 $\pm\pi/9$ 各取权 $1/[2(1+h)]$，两个约束同时取零且达到该上界。其他角模仍须检验。 [区间复算程序](../assets/hopf-paired-ring-certificate.py)

细看交换子亏量 $E = 1 + 2xyz - x^2 - y^2 - z^2$：它并不是临时拼出的多项式，而是三个比较锚点 $(1, U, V)$ 所张成的 $3 \times 3$ 巴格曼—格拉姆行列式！只要把两对纯虚轴拉离共线，$E > 0$ 就化作三维球面 $S^3$ 上不可消去的非交换面积平方与恒常单位截面曲率 $K \equiv +1$。下面这条 Lean 4 冻结定理在纯整数与有理分数层面上把这两条几何铁律一起钉死：

::: {.theorem #thm-ou-ch02-bargmann-gram title="三锚巴格曼—格拉姆行列式非负性与利雅三元恒常单位截面曲率" lean="D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.lieTriple_unit_sectional_curvature"}
1. **三锚格拉姆行列式非负性**（[`detGram3_nonneg`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg)）：设 $a, b, c \in \mathrm{Quad4}$ 为任意三枚非零整四元数（$a \neq 0, b \neq 0, c \neq 0$）。在有号分数类型 `Omega.IntRatio` 及其序关系 `IntRatio.Le` 下，归一化 $3 \times 3$ 巴格曼—格拉姆闭合行列式普遍非负：

   $$
   0 \;\le\; \det\mathbf{G}_3(a, b, c) \;=\; 1 + 2B(a, b, c) - \bigl(\kappa(a, b) + \kappa(b, c) + \kappa(c, a)\bigr).
   $$

2. **利雅三元恒常单位截面曲率**（[`lieTriple_unit_sectional_curvature`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.lieTriple_unit_sectional_curvature)）：对任意整三维向量 $u, v : \mathrm{Vec3}$，定义利雅三元括号 $\{u, v, w\} := \langle u, w\rangle v - \langle v, w\rangle u$ 与格拉姆面积平方 $\operatorname{gramAreaSq}(u, v) := \langle u, u\rangle\langle v, v\rangle - \langle u, v\rangle^2$。则精确成立

   $$
   \bigl\langle \{u, v, u\},\, v \bigr\rangle \;=\; \operatorname{gramAreaSq}(u, v).
   $$

:::

::: proof
第一款在 $a$ 的正交补方向构造两条整向量 $w := \|a\|^2 b - \langle a, b\rangle a$ 与 $v := \|a\|^2 c - \langle a, c\rangle a$。展开 $\|w\|^2 \|v\|^2 - \langle w, v\rangle^2$ 时，四次交叉项精确抵消，余下 $\|a\|^6 \det G_{\mathrm{raw}}(a, b, c) = \frac{1}{2}\sum_{i,j=1}^4 (w_i v_j - w_j v_i)^2 \ge 0$；因 $a, b, c$ 非零，平方范数与公有分母严格为正，遂得有理序下的非负性。第二款按定义直接展开得 $\langle \langle u, u\rangle v - \langle v, u\rangle u,\, v\rangle = \langle u, u\rangle\langle v, v\rangle - \langle u, v\rangle^2 = \operatorname{gramAreaSq}(u, v)$。完整证明由 Lean 内核检查。
:::

除了两只连续角度时钟之外，纯整数四元数本身也能生成彻底摆脱交换坍缩的稠密非交换旋转群。取六枚模方为 $5$ 的赫维茨（Hurwitz）整四元数生成元 $(1, \pm 2, 0, 0)$、$(1, 0, \pm 2, 0)$、$(1, 0, 0, \pm 2)$；它们在三维有理空间上的伴随旋转 $\operatorname{Ad}(p)(v) = p v \bar{p} / \|p\|^2 \in \mathrm{SO}(3, \mathbb{Q})$ 之间没有任何隐藏代数关系——哪怕仅仅检验两串既约词在 $x, y$ 两条坐标轴上的像，就足以迫使两串词逐字母完全一致：

::: {.theorem #thm-ou-ch02-free-group-f3 title="模方 5 赫维茨既约词的伴随单射定理" lean="D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.reduced_words_adjoint_injective"}
设 $u, v : \mathrm{Word}$ 为由六枚模方 $5$ 赫维茨生成元组成的两条既约词（满足 `IsReduced u` 与 `IsReduced v`，即相邻字母互不为共轭逆元），记 $\operatorname{evalQuat}(w)$ 为整四元数连乘求值，$\operatorname{Ad}$ 为有理伴随旋转，$\mathrm{axisX} := (1, 0, 0)$、$\mathrm{axisY} := (0, 1, 0)$。若在有理向量等价关系 `RatVec3.Equiv` 下同时成立

$$
\operatorname{Ad}\bigl(\operatorname{evalQuat}(u)\bigr)(\mathrm{axisX}) \equiv \operatorname{Ad}\bigl(\operatorname{evalQuat}(v)\bigr)(\mathrm{axisX}), \qquad \operatorname{Ad}\bigl(\operatorname{evalQuat}(u)\bigr)(\mathrm{axisY}) \equiv \operatorname{Ad}\bigl(\operatorname{evalQuat}(v)\bigr)(\mathrm{axisY}),
$$

则两条既约词字面完全相等：$u = v$。
:::

::: proof
记 $p := \operatorname{evalQuat}(u)$、$q := \operatorname{evalQuat}(v)$，由生成元模方为 $5$ 知 $\|p\|^2 = 5^{|u|} > 0$ 与 $\|q\|^2 = 5^{|v|} > 0$。交叉去分母并左右乘 $\bar{p}, q$，得出 $\bar{p}q$ 同时与纯虚基元 $\mathbf{i}, \mathbf{j}$ 交换，从而 $\bar{p}q$ 必为整标量四元数。对词 $u$ 施归纳，剥去长度为 $k$ 的公共前缀会同步从 $\bar{p}q$ 中消去标量因子 $5^k$；若两词仍不相等，则把前词余部反序取逆再拼接后词余部所得的非空既约词其求值为约去 $5^k$ 后的整标量 $\bar{p}q / 5^k$；然而模 $5$ 秩一外积分裂给出任意既约词的四坐标绝不同时被 $5$ 整除，与该标量平方等于 $5^L$（$L \ge 1$）矛盾。因此 $u = v$。完整证明由 Lean 内核检查。
:::

<a id="ou-norm17-corner-decoding"></a>

知道最终空间标架，能恢复两种标定直角回路的拼接次序吗？在 $t=1/2$ 处固定共同的有向标架，每步记录回路类型与遍历方向。对应的四个自旋输运字母为 $(4\pm i)/\sqrt{17},(4\pm k)/\sqrt{17}$。消去紧邻的正反回路后，精确的空间旋转能确定整个剩余词。这里每个字母记录沿 §38.18 的门所构成回路的平行输运。[两条标定回路](appendix-a-native-gate-calibration-and-clocks.md#ou-native-corner-haar-gap)

这两个转角的余弦同为 $15/17$。由 Świerczkowski 关于正交轴等角旋转的判据，也可得知它们自由生成一个群。下面的模运算给出这对旋转的解码方法。[Świerczkowski，*A class of free rotation groups*](https://doi.org/10.1016/0019-3577%2894%2990026-4)

`ARGUED` 将未归一化的字母写作 $a=4+s$，把长为 $n$ 的既约词乘成整数四元数 $P$。模 $17$ 时，用 $\operatorname{diag}(4,-4)$ 表示 $i$，用 $\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)$ 表示 $k$。对应于 $1,i,k,ik$ 的矩阵线性无关。每个字母的矩阵秩为一，与下一个字母相乘恰在后者为其共轭时为零。这是因为 $a\bar a=17$、$a^2=8a-17$，而跨轴乘积的标量部为 $16$。将每个秩一矩阵分解为列向量乘行向量，可见总乘积非零当且仅当每个相邻乘积非零。因此 $P$ 的四个坐标互素。其模方为 $17^n$，而坐标不能全被 $17$ 整除。若 $n>0$，模方为 $17^n$ 的纯标量要求 $n$ 为偶数，且标量能被 $17$ 整除。故每个非空既约词都改变空间标架。

群中每个精确空间旋转都确定一个本原整数四元数代表元，整体符号任取。依次试四个字母的分子 $a$，恰有一个使 $P\bar a$ 的每个坐标都能被 $17$ 整除，它就是末字母。接上其他共轭都会得到既约词。以 $P\bar a/17$ 替换 $P$，重复至标量 $\pm1$ 即可读回全词。对于长度至多 $L\ge1$ 的两个不同既约词，相对旋转的既约词长满足 $1\le n\le2L$。其整数向量部的模至少为一，故空间主角差至少为 $2\arcsin(17^{-L})$。若角测量误差小于此界的一半，从有限词表中选取最近的旋转即可唯一识别。上面的冻结声明处理模方为 $5$ 的六个字母，此处模方为 $17$ 的推导适用于这两条标定回路轴。

回到球壳上的具体几何轴选择（`CERT / ARGUED`，见[四元数双时钟专题](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-%E5%9B%9B%E5%85%83%E6%95%B0%E5%8F%8C%E6%97%B6%E9%92%9F%E4%B8%8E%E6%9E%81%E5%B0%8F%E5%9C%86%E5%BC%A7.md)）：若不引入第三钟 $v$，而是直接以外点 $P = (1, 5, 29)$ 出发的两条时钟边叉积法向 $n_1 \parallel P \times (13, 23, 13)$ 与 $n_2 \parallel P \times (23, 13, 13)$ 作为 $U, V$ 的固定转轴，两轴内积为 $c = \sqrt{8741547 / 12563572}$。在第 $35$ 枚正零点（$\gamma_{35} \approx 111.87466$）处，这立刻给出 $E = (1 - c^2)\sin^2 p_1 \sin^2 p_2 \approx 0.17056379$、交换子半迹 $1 - 2E \approx 0.65887242$，以及五个比较锚点 $1, U, U^{-1}, V, UV$ 恰好达到特征秩 $5$（五阶格拉姆行列式 $(1 - x)^2 E^2 / 8 \approx 0.00844423$）。更关键的一点概念辨析则关系到“开弧操作”：如果最短弧 $d^2 = 12$（自旋提升 $T$，满足 $\sin(\theta/2) = 1/17$）作为同一寄存器的独立操作与两只共轴时钟复合，立即在所有正高度上生成稠密的 $\mathrm{Sp}(1)$；但如果它仅充当不同顶点纤维之间的平行输运 $T_{ij} n_j T_{ij}^{-1} = n_i$，则任意基点闭路积仍稳定起点径向轴、被锁死在单一交换圆内。从最小弧获得可观测非交换性，离不开明确的纤维识别（`ARGUED`）。

### 一根无向标定轴能否读回一整条既约回路词？ {#ou-norm17-single-ray-decoder}

`MODEL` 在这两个范数 $17$ 的回路中，选与生成轴 $i,k$ 都正交的单位向量 $j$。仪器在同一已标定的三维坐标系记录像轴 $Rj$ 的三个单位向量坐标。即使它只记录无向直线，也可任选一个整体符号。设已执行回路经相邻逆步消去后的代数乘积为 $a_1\cdots a_n/17^{n/2}$，其中 $a_s\in\{4+i,4-i,4+k,4-k\}$，记 $P=a_1\cdots a_n$。则读数为 $\pm Q/17^n$，其中 $Q=Pj\bar P$ 是纯整数四元数。[模 17 表示和既约词判据](#ou-norm17-corner-decoding)

`ARGUED` 这三个有理坐标的最小公分母恰为 $17^n$。为证这一点，设 $n>0$，在 $\mathbb F_{17}$ 的二阶矩阵表示中工作。既约乘积 $P$ 的像是首字母的像线，核是末字母的核线。$\bar P$ 对应伴随矩阵，像正是 $\ker P$。末字母为 $4+s$ 时，它的核与像分别是 $s$ 的两个不同特征线。因 $j$ 与 $s$ 反交换，$j$ 把核线送到另一条特征线，所以 $Pj\bar P$ 非零，像线就是首字母的像线。$Q$ 的三个整数分量至少有一个不能被 $17$ 整除，所示分母便无法约去。空词的像轴为 $j$、分母为一。

从读数的最小公分母得到 $n$，清除分母后将整数分子模 $17$ 化为矩阵。在上述表示里，按 $4+i,4-i,4+k,4-k$ 排列的四条像线分别由 $(1,0),(0,1),(1,4),(1,-4)$ 张成。读出对应的首字母 $a$ 后，把分子换成 $\bar aQa/17^2$，分母换成 $17^{n-1}$。因为 $P=aP'$ 且 $\bar aa=17$，新分子正是后缀的 $P'j\bar P'$。对输入整体换号只会将每一步的分子换号，像线不变。重复到 $\pm j$ 就得到全部既约字母。例如乘积 $(4+i)(4+k)/17$ 把 $j$ 送到 $(-136i+225j+120k)/289$，第一次去掉 $4+i$ 后的读数为 $(-8i+15j)/17$。

若已知既约长度至多为 $d$，三坐标同在 $17^{-d}\mathbb Z$ 上。对同一个单位代表元，若各坐标的绝对误差都严格小于 $1/(2\cdot17^d)$，把读数乘以 $17^d$ 后逐项舍入即可恢复精确射线，再按上法解码。这给出了本回路模型的充分精度，是 AXIOM-Ω 有理精度契约的一个有限高度实例。[《Omega 数学》第一章，有理精度与有限高度](https://github.com/the-omega-institute/trureturing-books/blob/412bf0c6be8745920f4dda695df3bff0b45d7461/books/omega-math/zh/ch01-axiom-omega-and-cic.md)

若仪器报告观测直线的角误差，能容许多大的偏差？用单位代表元之间的射影角 $\arccos|u\cdot v|$ 衡量误差。在长度至多为 $D\ge1$ 的全部既约词中，两个不同输出首次容许同一读数的临界误差半径 $r_D$ 等于最小线间角的一半。将长为 $n$ 的非空既约词的整数四元数分子写作 $P=a+b i+c j+e k$，则
$$
\sin^2 r_D=\min_{1\le n\le 2D,\;P}\frac{\min(a^2+c^2,b^2+e^2)}{17^n}.
$$
这是因为 $j\cdot R_P j=(a^2+c^2-b^2-e^2)/17^n$。两个候选的相对词约化后长至多为 $2D$。反过来，把这样的词分成长度各至多为 $D$ 的两段，取第一段的逆为第一个候选，第二段为第二个候选，即得到这一相对词。角误差严格小于 $r_D$ 时可唯一解码。等号处，最近两条直线之间最短射影弧的中点同时与两个候选相容。

`CERT` 从 $P=1$ 开始，每步接上 $4\pm i,4\pm k$ 中的一项，排除前一字母的共轭。在第一层至第 $2D$ 层之间，保留上式分数的最小值。$D=1,2,3,4$ 时，$\sin^2 r_D$ 依次为 $1/17,\ 128/83521,\ 128/83521,\ 524288/6975757441$。也可直接对原词表中 $5,17,53,161$ 个输出逐对计算点积的绝对值。词表从 $17$ 个候选增至 $53$ 个，精确的临界角误差均约为 $2.244$ 度。两张表都有同一对最近的词 $B^{-1}A^{-1}$ 与 $A^{-1}B^{-1}$，其中 $A=(4+i)/\sqrt{17}$、$B=(4+k)/\sqrt{17}$ 以共轭作用于标架。

<a id="ou-norm17-coordinate-clock-and-word"></a>

**输运轴的哪些坐标能读出钟时，哪些能读出全词？** `MODEL / ARGUED` 制备带符号单位向量 $j$，对长为 $n$ 的既约词写 $R_Wj=(x,y,z)=(X,Y,Z)/17^n$。把 $y$ 化为最简分数，其分母恰为 $17^n$。若非空词的首字母绕 $i$ 轴旋转，按其整数分子矩阵有 $X\equiv0\bmod17$。上面的单射线计算说明三个分子不能全被 $17$ 整除。又因 $X^2+Y^2+Z^2=17^{2n}$，$Y,Z$ 模 $17$ 都非零。若首字母绕 $k$ 轴，则同理有 $Z\equiv0$，而 $X,Y$ 模 $17$ 非零。空词给出 $y=1$。因此，只测 $|y|$ 就能读出既约长度。若每一完整回路的钟时为 $\tau=4K\log(5/3)$，且不允许停顿，给定这一读数之后，全部可能的耗时恰为 $\tau(n+2h)$，其中 $h$ 为非负整数。每消去一对相邻的正反回路，长度就减少二。反过来插入任意多对，就能达到列出的每个钟时。

**带符号的** $(x,z)$ 足以恢复全词。由同一个模 $17$ 检验，这两个坐标的最小公分母仍为 $17^n$。由初始分子 $(0,1,0)$ 出发，每个字母的分子矩阵都保持 $X\equiv Z\equiv0\bmod8$，并使 $Y$ 变为 $-Y\bmod8$。其对角元为 $15$ 或 $17$，中间对角元恒为 $15$，非对角元为 $0$ 或 $\pm8$。恢复 $X,Z$ 后，对 $17^{2n}-X^2-Z^2$ 取整数平方根。两种符号恰有一种使 $Y\equiv(-1)^n\bmod8$，从而补齐单射线解码所需的全部坐标。在三种带符号的坐标对中，$(x,y)$ 对绕 $i$ 轴的正反单圈已给出同一读数，$(y,z)$ 对绕 $k$ 轴的正反单圈也给出同一读数。

若探测器把 $(x,z)$ 和 $(-x,-z)$ 视为同一读数，保留两个幅值及其相对符号，则每个非空输入恰剩两个可能的既约词。绕 $j$ 轴的半转固定初始向量，在共轭作用下将每个生成元与其逆元互换。它保持字母次序，把输出变为 $(-x,y,-z)$。因 $x,z$ 至少一个非零，两个带符号读数都可实现，所解出的词各异。空词单独给出 $(0,0)$。

### 一个有符号标量能否读回回路词？ {#ou-norm17-single-scalar-code}

`MODEL` 对上述有向制备 $R_Wj=(x,y,z)$，取标定的线性读数 $s_\lambda=x+\lambda z$。因为 $x,z$ 有理，固定斜率 $\lambda=\sqrt2$ 时，两个不同的有符号坐标对给出不同标量。结合两坐标解码，这个实数唯一确定任意有限既约词。只报绝对值的仪器会失去顺逆方向。例如绕 $i$ 的正逆两个单圈都有 $x=0$，而 $z=\pm8/17$。[两坐标的判别](#ou-norm17-coordinate-clock-and-word)

`ARGUED` 设已知深度上限 $d\ge1$，写 $H=17^d$。每个单圈的旋转矩阵乘以 $17$ 后，非对角项均为 $0$ 或 $\pm8$。从 $j$ 出发归纳，$U=Hx/8$ 和 $V=Hz/8$ 都为整数。对不同坐标对，记这两个整数的差为 $m,n$。代数范数 $m^2-2n^2$ 为非零整数，且单位圆盘内两点的距离至多为 $2$，故 $|m-\sqrt2n|\le\sqrt3 H/4$。因此固定斜率的有符号读数间距满足
$$
|\Delta s_{\sqrt2}|=\frac8H|m+\sqrt2n|\ge\frac{32}{\sqrt3 H^2}.
$$
若仪器实际斜率与 $\sqrt2$ 相差至多 $\beta$，附加读数误差至多 $\eta$，则相对于理想读数的误差至多为 $\eta+\beta$，因为 $|z|\le1$。当这一和严格小于 $16/(\sqrt3 H^2)$ 时，从有限目录中选最近的理想读数即可解码。

完全有理的单读数也可按已知深度构造。取 $K=\lfloor H/8\rfloor$、$M=2K+1=(H+3)/4$ 和 $\lambda=1/M$。缩放后的理想读数为
$$
\frac{HM}{8}s_{1/M}=MU+V,\qquad -K\le V\le K.
$$
若相对此斜率的标定误差和读数误差满足 $\eta+\beta<4/(HM)$，把缩放读数舍入为整数 $c$，取 $c$ 模 $M$ 在 $[-K,K]$ 中的代表就得到 $V$，再由 $(c-V)/M$ 得到 $U$。例如 $d=1$ 时 $M=5$，四个单圈的读数是 $\pm8/17,\pm8/85$，空词给出零。两个正向线性读数对坐标扰动的欧氏增益分别为 $\sqrt3$ 和 $\sqrt{1+M^{-2}}$。逆解所需的精度则依赖深度，末式给出了有限高度下直接用整数舍入的充分条件。[AXIOM-Ω 的有限高度精度契约](https://github.com/the-omega-institute/trureturing-books/blob/412bf0c6be8745920f4dda695df3bff0b45d7461/books/omega-math/zh/ch01-axiom-omega-and-cic.md)

### 标架精确回归和落入角度窗口的概率有何不同？ {#ou-norm-seventeen-random-frame-returns}

`MODEL / ARGUED` 从单位标架出发，每圈独立等概率选取 $(4\pm i)/\sqrt{17}$、$(4\pm k)/\sqrt{17}$ 所给的回路及方向，每圈对数钟时为 $\tau=4K\log(5/3)$。精确回归等价于约化为空词。两圈和四圈的回归概率分别为 $1/4$、$7/64$，奇数圈不能精确回归。离开后曾经精确回归的概率为 $1/3$。三圈后若读到指定的单字母词，仍有七条等概率路线。给定钟时与最终标架后，路线的条件熵率为 $2-\tfrac12\log_2 3$ 比特每圈。固定角窗 $0<\varepsilon<\pi$ 时，命中概率趋于 $(\varepsilon-\sin\varepsilon)/\pi$。若第 $m$ 圈（$m\ge1$）的窗口半径严格小于 $2\arcsin(17^{-m/2})$，命中恰等价于精确回归。[回归概率、路线计数与 Haar 极限的推导](appendix-a-native-frame-return-tests.md#ou-app-norm17-random-frame-returns)

### 两圈以后，哪些轴向读数能分辨正交回路的方位？ {#ou-norm17-two-lap-azimuth}

`MODEL` 从 $j$ 出发，每圈读出输运后单位向量在 $j$ 上的有符号投影 $Y_m$。在两种原生正交回路中独立等概率选取回路和正反方向，相当于从 $i,k,-i,-k$ 四个有向轴中抽取一个，转动同一角度，其余弦与正弦分别为 $c=15/17$、$s=8/17$。另设一个对照实验，每次独立地从 $i,k$ 平面整圆上均匀抽取有向轴，约定每步用相同钟时 $\tau$、转过相同角度。两圈后都读到 $2\tau$。对照实验的连续方位是观察模型的选择。[原生回路及其转角](#ou-norm17-corner-decoding)

`ARGUED` 设头两步轴方位为 $\phi_1,\phi_2$。第一步后 $Y_1=c$，第二步旋转的投影为 $Y_2=c^2-s^2\cos(\phi_2-\phi_1)$。同向连走两步给 $2c^2-1$，反向折返给 $1$，两轴正交给 $c^2$。令 $U=(c^2-Y_2)/s^2$。原生回路中 $U=-1,0,1$ 的概率依次为 $1/4,1/2,1/4$。对照实验中 $U$ 是均匀圆角的余弦。因此 $T_4(U)=8U^4-8U^2+1$ 在原生回路中总取 $1$，在对照中均值为零。原始投影的四阶矩之差为 $s^8/8$。

即使多设几个整圈读数时刻，总次数至多三的联合多项式均值也完全相同。给定上一单位向量 $(x,y,z)$，下一次投影形如 $cy+s(x\sin\phi-z\cos\phi)$。对总次数至多三的多项式，四个方位的平均精确积分了其中的各个角频率。线性横向项及其三次幂均值为零，平方的均值为 $(x^2+z^2)/2=(1-y^2)/2$。一步取均值因此得到同次数以内的 $y$ 的多项式。在最后一个观察时刻先取条件均值，再乘上前一时刻的因子，逐步向前回推，即得联合矩结论。

两圈观测能鉴定哪些方位制备？若各圈从同一分布 $\mu$ 独立抽取，切比雪夫恒等式 $T_h(\cos v)=\cos(hv)$ 给出
$$
\mathbb E T_h(U)=\left|\int e^{ih\phi}\,d\mu(\phi)\right|^2 .
$$
若 $\mathbb E T_4(U)=1$，则 $e^{4i\phi}$ 几乎处处为同一常数，方位集中在四个等间隔方向上。若 $\mathbb E T_1(U)=\mathbb E T_2(U)=0$，一阶条件给出两对相反方向各自等权，二阶条件给出两对总权相同，故各方向权重都是 $1/4$。反过来，旋转后的等权四方向制备确实给出这三个均值。故三项总体均值把原生制备鉴定到整体转角。

一般制备会有更大的歧义。把圆周等分为 $24$ 格，在 $\{0,1,4,6\}+\{0,12\}$ 上等概率取向，或在 $\{0,1,3,7\}+\{0,12\}$ 上等概率取向。模 $12$ 的两个四元组中，无序点对的圆周距离 $1$ 到 $6$ 都各出现一次。提升到 $24$ 格时，每个模 $12$ 的有向差的两个提升获得相同次数。两种制备遂有完全相同的 $Y_2$ 分布。但第一组相邻方向的最大空档为六格，第二组为五格，旋转与反射都无法把它们重合。[Amiot 与 Sethares，例 9，圆周上有相同差分计数的点集](https://sethares.engr.wisc.edu/paperspdf/AlgofScales.pdf)

### 三项读数有误差时，方位分布离均匀正方形有多远？ {#ou-norm17-two-lap-square-stability}

`MODEL` 在[两圈方位试验](#ou-norm17-two-lap-azimuth)中，两圈各自独立从同一分布 $\mu$ 抽取方位。写 $m_k=\int e^{ik\phi}\,d\mu$、$t_k=\mathbb E T_k(U)=|m_k|^2$。假设三个总体均值满足 $t_4\ge1-\delta$、$t_1\le\varepsilon_1$、$t_2\le\varepsilon_2$，误差参数都在 $[0,1]$ 内。用圆周最短弧长为搬运代价定义 $W_1$，所有角均以弧度计。记 $\sigma_\theta$ 为在 $\theta+j\pi/2$、$j=0,1,2,3$ 上的均匀分布。则某个方位 $\theta$ 满足
$$
W_1(\mu,\sigma_\theta)\le a+\frac{\pi}{2}
\sqrt{2(\sqrt{\varepsilon_1}+a)^2+(\sqrt{\varepsilon_2}+2a)^2},
\qquad a=\frac{\pi}{4\sqrt2}\sqrt{1-\sqrt{1-\delta}} .
$$

`ARGUED` 取 $\theta=\arg(m_4)/4$，若 $m_4=0$ 则任选。把每个方位移到最近的正方形顶点，记移动弧长为 $r\le\pi/4$。因为 $1-\cos(4r)\ge32r^2/\pi^2$ 且其均值为 $1-|m_4|$，平均移动代价至多为 $a$。所得四点权重为 $p_j$，其傅里叶系数为 $b_k$。函数 $e^{ik\phi}$ 的 Lipschitz 常数为 $k$，故 $|b_k|\le\sqrt{\varepsilon_k}+ka$，$k=1,2$。四点 Parseval 恒等式给出 $4\sum_j(p_j-1/4)^2=2|b_1|^2+|b_2|^2$。把多余权重移到不足的顶点，每单位质量的代价至多为 $\pi$，由柯西不等式便得上界。两圈读数只给 $|m_4|$，这个界认证到某个旋转正方形的距离。

三个平方根误差阶分别能达到。先把 $\sigma_t,\sigma_{-t}$ 等量混合，$0<t\le\pi/8$。此时 $m_1=m_2=0$、$\delta=\sin^2(4t)$，到最近均匀正方形的距离恰为 $t$。事实上，在模 $\pi/2$ 的圆上两个方位相距 $2t$，到任一单点的平均距离至少为 $t$，移回原正方形即取等。再固定正方形顶点，取 $0<t<1/4$。权重 $(1/4+t,1/4,1/4-t,1/4)$ 仅有 $|m_1|=2t$ 的低阶偏差。交替权重 $1/4+(-1)^jt$ 仅有 $|m_2|=4t$ 的低阶偏差。任一均匀旋转正方形的前两系数为零，由 Lipschitz 界，两例的距离分别至少为 $|m_1|$、$|m_2|/2$。

若用 $N$ 条相互独立的两圈记录估计总体均值，设 $c=15/17$、$s=8/17$ 已标定，每条 $Y_2$ 的绝对读数误差至多为 $e$。把 $(c^2-Y_2)/s^2$ 截到 $[-1,1]$。由于 $\max_{[-1,1]}|T_k'|=k^2$，仪器给第 $k$ 项均值带来的误差至多为 $k^2e/s^2$。给定 $0<\alpha<1$，Hoeffding 不等式及并集界给出至少 $1-\alpha$ 的同时置信度，各项样本均值到真实均值的误差至多为 $k^2e/s^2+\sqrt{2\log(6/\alpha)/N}$。先将各置信区间与 $[0,1]$ 相交，再用第一、二项上限和第四项下限代入距离界。

#### 接上两个参照回路，能否恢复两圈观测丢失的方位信息？ {#ou-norm17-three-lap-heading-tomography}

`MODEL` 在 $i,k$ 平面采用可重复制备的未知方位 $\phi$。从 $j$ 出发，绕 $(\cos\phi,0,\sin\phi)$ 走第一圈后得到 $r=(-s\sin\phi,c,s\cos\phi)$，其中 $c=15/17$、$s=8/17$。再接两个已知原生回路，测终态的有符号 $j$ 坐标。在第一种设置中，后两圈的合成旋转为 $W_1=A^{-2}$，第二种为 $W_2=(AB)^{-1}$，$A,B$ 分别是上述绕 $i,k$ 的旋转，最右因子先作用。两种设置分别对同一制备重复采样，按模型约定，都在 $3\tau$ 结束。[两圈轴向读数](#ou-norm17-two-lap-azimuth)

`ARGUED` 把探头方向逆推到参照回路之前，分别得到 $W_\ell^{-1}j=(0,161,240)/289$ 和 $(-136,225,120)/289$。把其中一个写作 $(u,v,w)$。标量读数就是它与 $r$ 的内积，减去 $cv$ 再除以 $s\sqrt{u^2+w^2}$，得到 $\cos(\phi-\beta_\ell)$。两个有效观察角分别为 $\beta_1=0$ 和 $\beta_2=\beta=\arg(15+17i)$。

把未知分布 $\mu$ 的傅里叶系数记为 $a_h+i b_h=\int e^{ih\phi}\,d\mu$。对归一化读数取 $T_h$ 再求均值，第一种设置给出 $a_h$，第二种给出 $a_h\cos(h\beta)+b_h\sin(h\beta)$。这里 $2\cos(2\beta)=-64/257$。若 $\beta/\pi$ 为有理数，右边就应为有理代数整数，从而为整数。因此对每个整数 $h\ge1$ 都有 $\sin(h\beta)\ne0$。两份读数分布给出全部傅里叶系数，从而唯一确定圆周上的任意方位概率测度，点质量也包括在内。[Gröchenig 与 Jaming 关于二次曲面上两个投影的定理](https://www.cambridge.org/core/journals/journal-of-the-institute-of-mathematics-of-jussieu/article/abs/cramerwold-theorem-on-quadratic-surfaces-and-heisenberg-uniqueness-pairs/39E037579DBAC3760E33444900D054E0)

例如均匀方位与密度 $(1+\lambda\sin(2\phi))/(2\pi)$（$0<|\lambda|\le1$）在第一种设置下因反射对称给出相同的读数分布。在第二种设置下，两者的 $T_2$ 均值分别为 $0$ 和 $255\lambda/514$。若两种设置对某一阶 $T_h$ 的均值误差都不超过 $\epsilon$，则 $b_h$ 的误差不超过 $(1+|\cos(h\beta)|)\epsilon/|\sin(h\beta)|$。分母有保守下界 $17/514^{h/2}$，因为 $(15+17i)^h$ 的虚部是能被 $17$ 整除的非零整数。精确鉴定用到了总体分布，有限实验的误差界适用于实际测得的各阶矩。

#### 两组参照只读到有限阶时，整圆方位律能确定到什么精度？ {#ou-norm17-finite-heading-law-confidence}

`MODEL` 沿用[等时参照试验](#ou-norm17-three-lap-heading-tomography)的两个方向 $0,\beta=\arg(15+17\mathrm i)$，两组试验具有相同的未知方位律 $\mu$。只保留 $1\le h\le H$ 的切比雪夫均值。设第 $\ell$ 组、第 $h$ 阶真实均值与报告值相差至多 $e_{\ell h}$。用圆周最短弧长（弧度）为代价，定义 Wasserstein 距离 $W_1$。取任一满足全部区间的概率律 $\nu$，记
$$
D_h=2\sqrt{e_{1h}^2+
\left(\frac{e_{2h}+|\cos(h\beta)|e_{1h}}{|\sin(h\beta)|}\right)^2}.
$$
则其与真实方位律的距离满足
$$
W_1(\mu,\nu)\le 2\pi\sin\frac{\pi}{2(H+2)}
+\left(2\sum_{h=1}^H\frac{D_h^2}{h^2}\right)^{1/2}.
$$

`ARGUED` 第一参照给出傅里叶系数的实部，第二参照给出实部乘 $\cos(h\beta)$ 与虚部乘 $\sin(h\beta)$ 的和。两份可行律在各组均值上的差不超过相应区间半径的两倍，第 $h$ 个复系数之差因而至多为 $D_h$。为控制更高阶，取 $c_j=\sqrt{2/(H+2)}\sin((j+1)\pi/(H+2))$，$0\le j\le H$。相对圆上概率 Haar 测度，$K(t)=|\sum_{j=0}^H c_j e^{ijt}|^2$ 是次数 $H$ 的概率密度。正弦递推给出 $\int\cos t\,K(t)\,dt/(2\pi)=\sum_{j=0}^{H-1}c_jc_{j+1}=\cos(\pi/(H+2))$。对主值 $|t|\le\pi$ 有 $|t|\le\pi|\sin(t/2)|$。向方位加上按 $K$ 抽取的扰动，平均角代价因此至多为 $\pi\sin(\pi/(2(H+2)))$。分别平滑两份律后，剩余差只含前 $H$ 阶，每一阶的差至多为 $D_h$。对一切实值、Lipschitz 常数为一的检验函数 $f$，Parseval 给出 $\sum_{h\in\mathbb Z}h^2|\widehat f_h|^2\le1$。在 Wasserstein 对偶公式中用柯西不等式，再加上两次平滑的代价，便得到上界。

即使前 $H$ 阶完全精确，截断仍可留下 $1/H$ 阶的不确定性。两个均匀正 $(H+1)$ 边形相差 $\pi/(H+1)$ 的转角，两组前 $H$ 阶均值全相同。它们的距离恰为 $\pi/(H+1)$，因为每个顶点到另一组的最近距离就等于此值。对给定 $h\le H$，密度 $(1\pm t\sin(h\phi))/(2\pi)$ 也揭示小分母的影响。第一参照均值全同，第二参照只有第 $h$ 阶均值不同，分别为 $\pm t\sin(h\beta)/2$。取 $t=\min(1,2e_{2h}/|\sin(h\beta)|)$，两份律允许同一记录，而由检验函数 $\sin(h\phi)/h$ 得其距离至少为 $t/h$。

实验中，若第 $\ell$ 组每次折叠方位角的绝对误差至多为 $\eta_\ell$ 弧度，则第 $h$ 阶余弦读数的仪器误差至多为 $h\eta_\ell$。若仪器标定的是归一化余弦读数，截到 $[-1,1]$ 后其误差至多为 $\xi_\ell$，则可用 $h^2\xi_\ell$。每组使用 $N_\ell$ 次独立试验，在相应仪器界上加 $\sqrt{2\log(4H/\alpha)/N_\ell}$，由 Hoeffding 不等式及并集界得到至少 $1-\alpha$ 的同时置信度。取这样得到的 $e_{\ell h}$ 代入，即可为整圆方位律给出置信半径。

## 2.2 从双分量全谱听出非交换性：逆谱唯一性与三点全局单射 {#sec-ou-2-2}

现在检验第一道物理问题：**只看球壳上的能级（全谱含重数），能分辨 $(U, V)$ 是否交换、甚至把同时共轭类 $(x, y, z)$ 全部反推出来吗？**

先让每枚零点只提供一个可以在本地量到的角。由临界线定理 [@thm-ou-ch03-imported-rh]，正高度 $\gamma_n$ 对应的凯莱相位是 $e^{i\alpha_n}=(\rho_n-1)/\rho_n$，其中 $\rho_n=1/2+i\gamma_n$，$\alpha_n=2\arctan(1/(2\gamma_n))$。把它装到单位虚四元数轴 $v_n$ 上，得到 $q_n=\cos\alpha_n+v_n\sin\alpha_n$。无论怎样选轴，单步本征值都是 $e^{\pm i\alpha_n}$。现在将全部旋子按三元比较 $[x,y,z]=xy^{-1}z$ 组合，并取通常拓扑闭包。各轴共线时得到一整个圆，只要有两轴不平行，闭包就是整个 $\mathrm{SU}(2)$（手工推导）。

在双钟比较中，若两个给定高度均至少为 $3/2$，则两枚凯莱角 $\alpha,\beta$ 都小于 $\pi/4$。设 $A=\sin\alpha\sin\beta$、$m=\cos(\alpha+\beta)>0$，两轴夹角余弦为 $c$。此时 $z=\cos\alpha\cos\beta+Ac\ge m$，平方读数 $s=z^2$ 唯一确定 $z$。固定凯莱角时，归一化交换子亏量 $E/A^2=1-c^2$ 关于 $s$ 的最佳绝对误差系数为 $1/(Am)$。对两个可行读数，记相应的值为 $z,z'$ 和 $c,c'$。把平方差因式分解可得

$$
\frac{|c^2-c'^2|}{|s-s'|}=\frac{|c+c'|}{A(z+z')}\le\frac{1}{Am}.
$$

令 $c,c'$ 从可行区间内趋于 $-1$ 即逼近该系数。由于 $\sin\alpha=4\gamma_1/(4\gamma_1^2+1)$，当两个高度都增大时，归一化误差系数按 $\gamma_1\gamma_2$ 增长，未归一化亏量的系数 $A/m$ 则按其倒数衰减。RH 在此给出零点的单位凯莱角，轴向角度仍由选定的几何配置给出。

原因在于 $\alpha_n\to0$。沿着 $v_{n_j}\to A$ 的子列，将 $q_{n_j}$ 提到最接近 $u/\alpha_{n_j}$ 的整数次幂，极限是 $e^{uA}$。这些幂都在闭包内，因为 $1$ 已是极限，三元比较随即给出乘法与求逆。如果还有一枚 $q$ 的轴不平行于 $A$，共轭便给出第二个圆，其轴 $B=qAq^{-1}$ 与 $A$ 不平行，因为每个共轭转角都在 $(0,\pi)$ 内。再绕 $A$ 将 $B$ 转过直角，得到第三轴 $C$。三个圆的乘积在单位元处有三个独立切向方向，因而含一个邻域，生成整个连通群。相对轴是这个提升额外放入的几何数据。[闭包的推导与实际零点复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7264337592)

在有误差的观测中，要花多少步才能看见两种闭包的差异？让原本共轴的第 $N\ge2$ 枚旋子改绕一条垂直轴，每一步只调用一枚旋子或其逆，最后读乘积的半迹。两种模型调用第 $N$ 枚一次的弦长差是 $\sqrt2\sin\alpha_N$，左右乘单位旋子又都保持距离。故 $L$ 步的半迹差至多为 $L\sqrt2\sin\alpha_N$。反过来，$q_1^{22}q_N^k$ 的半迹差是 $|\sin(22\alpha_1)\sin(k\alpha_N)|$。取 $k=\lceil\arcsin(1/(2\sin(22\alpha_1)))/\alpha_N\rceil$，此差至少为 $1/2$。由于 $\alpha_N\sim1/\gamma_N$，辨出这个固定差值所需的最少步数与 $\gamma_N$ 同阶。下面的球壳算子把两只钟放进同一个闭走，正可读出相对轴。[步数界与三个高度的复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7264364446)

先用固定坐标的读数看清“区分”的含义。《量子计算的几何直觉》§38.18 给出双侧门 $G_{ab}(q)=u_a q\bar u_b$，其中 $u_a=(1+a_1i+a_2j+a_3k)/2$，三个符号各取 $\pm1$。取 $a=(+,+,+)$、$b=(+,-,-)$，从 $1$ 出发，连走两步依次到 $k,-j$。三点在四维实空间两两正交，固定霍普夫读头 $P_i(q)=qiq^*$ 却在后两点都读到 $-i$。把 $b$ 改为 $(-,+,-)$，两步依次到 $i,-k$，读头便从 $+i$ 翻到 $-i$。手算这两例背后的规律只须注意，恰有两个符号不同时，两步落在那两个坐标轴上，各占一轴。因此满足这个条件的 $24$ 个门中，唯一相同符号在第一坐标的 $8$ 个门给出相同读数，余下 $16$ 个给出相反读数。要给步数作标记，可以改用 $n=(i+k)/\sqrt2$ 为霍普夫轴，以 $m=(-i+k)/\sqrt2$ 为分析方向，读出概率 $(1+m\cdot qnq^*)/2$。在 $i,j,k$ 三根终点轴上，概率依次为 $0,1/2,1$。已知门地址，就能从这一个数辨认一步和两步。若隐藏地址，并给每个门和它的逆门相同权重，两步与一步的终点分布相同，因为 $G_{ab}^2=G_{-a,-b}$。 [读数间距与地址对称性](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7265404635)

若两条路线终点相同，还能读出经过的弧吗？在这 $24$ 个门中，记 $U=u_a\bar u_b$，再施一次双侧门得 $V=u_aU\bar u_b$。由两处符号不同，$1,U,V$ 两两正交，每一边的短弧长皆为 $\pi/2$。沿旋子球面的短大圆弧从 $1$ 直达 $V$，或经 $U$ 到达 $V$。将各弧投影到轴为 $n$ 的霍普夫球面，用标准连接从同一起点水平搬运标架。终点的 $P_n$ 读数相同，搬运后的两个旋子却相差右乘 $\exp(n\pi\,b\cdot n/2)$，其中 $b$ 是门的三个右侧符号。取 $n=i$，相对相位便是 $\pm\pi/2$，两条路线的 $j$ 轴读数指向相反方向。若门地址也隐藏，取 $n=(4i+3j)/5$，用两根不平行的轴读出完整终端旋转。枚举这 $24$ 个门，直达与折线两类旋转之间最小的相对转角是 $36^\circ$。若重建旋转与真实旋转在 $SO(3)$ 上的测地距离严格小于 $18^\circ$，每次读数都能判定路线。[三角形的水平相位](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7268003932) · [隐藏门地址的标架间距](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7268063828)

在同一组三点 $1,k,-j$ 上，还可以把“正交”直接代入 Ω 公理的比较式。任取其中两点 $q,p$，都有 $x=\langle q,p\rangle=0$，秩五读数 $(1+x)/2$ 因此等于 $1/2$。若要求仪器在这三对点上都读零，必须改变比较式。保留连续性、双侧不变性、Gram 正性、非负读数和满刻度分点性，允许放宽公理的极小秩要求，则 $f(x)=x^2(1+x)/2$ 就是一个读头。它只在两点重合时读到一。它用到维数 $1,2,3,4$ 的四个不可约表示，特征秩为 $1^2+2^2+3^2+4^2=30$。在有符号单位四元数上，要求 $f(0)=0$ 的这类读头至少需要这个秩。[秩下界与门表复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7266280306)

要连续改变钟相位，沿用上式，将 $G_{ab}$ 实线性延拓到 $\mathbb{H}(\mathbb{R})$。选一个正零点纵坐标 $\gamma$，取 $\phi=\gamma t$，制备实单位四元数 $q=\exp(i\phi/2)$。记 $A,B$ 为 $u_a,u_b$ 的共轭旋转，$n=Ai$、$w=AB^{-1}i$，则读数为 $w\cos\phi+(n\times w)\sin\phi$。$n$ 有 $\pm j,\pm k$ 四种取值，每种又容许四个与其垂直的带符号坐标轴 $w$，所以 $64$ 个门在这只钟上给出 $16$ 条轨迹，每条对应四个标签。若改用 §38.18 太极 S 弧的切向转角拨钟，接点两侧曲率为 $-4,+4$，故相对接点的转角为 $4|s|$，其中 $s$ 是有向弧长。距接点等远的两侧仍给出相同读数。

若要认出全部门标签，可以对同一制备 $q$ 读两根轴。令 $M$ 为输出 $u_a q\bar u_b$ 的共轭旋转，记录 $(Mi,Mk)$ 的六个实坐标。取有理单位旋量 $q=(i+2j+2k)/3$，枚举 64 个门，最接近的两组读数的欧氏距离平方为 $44/81$。把制备放宽到整个单位球面，再求上述最小距离平方的最大值，计算机辅助证明将它夹在 $0.830637492803591$ 与 $0.830637492803592$ 之间。因此最优制备下，六维误差小于约 $0.45569658$ 时即可唯一解码。这个数字取决于读出的两根轴和六维欧氏误差。 [分离界与独立重算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7265027859)

**无高度标签的平方投影（手工推导）。** 另取共同尺度 $\lambda>0$，用 $\theta=2\arctan(\lambda/\gamma)$ 作第一步极角，再绕 $e_3$ 转 $90^\circ$。以 $e_3$ 为霍普夫输入轴，两步的端点依次为 $(r,0,z)$ 与 $(0,r,z)$，其中 $r=\sin\theta$、$z=\cos\theta$。固定探针 $(e_1-e_2+e_3)/\sqrt3$ 给出两个平方投影 $(1\pm U)/3$，其中 $U=2rz$。给模型高度 $3,20$ 各半权，在 $\lambda=5$ 或 $12$ 时，两个倾角相差 $90^\circ$，两点的 $2rz$ 分别为 $-240/289$ 与 $240/289$。只记录各条历史的读数分布时，两条历史都以等概率给出 $49/867$ 和 $529/867$。

逐个试用上面的双侧门，按右因子搬运霍普夫输入轴，探针仍固定。左因子的共轭只作带符号的坐标置换，每个门拉回的探针三分量仍各为 $\pm1/\sqrt3$。前两分量同号时逐点读数相同，异号时两条历史的读数分别取 $(1+U)/3$ 与 $(1-U)/3$（或互换）。只要 $U$ 的分布关于零对称，各门即使保留标签，也无法从边际分布分辨两条历史。

任取两个不同的实际正零点纵坐标 $a<b$，给各半权，取共同尺度 $\lambda=\sqrt{ab}$。记 $t=\gamma/\lambda$，则 $r=2t/(1+t^2)$、$z=(t^2-1)/(1+t^2)$。两点的 $t$ 互为倒数，故 $U$ 互为相反数且均非零。原固定探针可在每个高度单独分辨两条历史，但所有 $64$ 个门的边际分布都重合。用模型比值 $t=1/2,2$ 手算，$U=\mp24/25$，两个读数为 $1/75,49/75$，各占一半。

若两次制备共用上述两个高度中的同一个，便可用原门族中的两个读数来区分历史，因为这两个高度各自满足 $U\ne0$。若恰取 $t=1$，则 $U=0$，两条历史在所有门上都读作 $1/3$。固定探针不动，选左因子符号 $(-,-,+)$、$(-,+,-)$，右因子都为 $(+,+,+)$，按右因子搬运输入轴。两门等效的探针为 $(e_1+e_2+e_3)/\sqrt3$ 与 $(e_1-e_2+e_3)/\sqrt3$（整体换号无影响）。一折的两次读数相等，二折的两次读数之和为 $2/3$。在上述模型比值下，两种历史的读数乘积均值分别为 $1201/5625$ 与 $49/5625$，差为 $128/625$。若第二次独立重抽高度，两均值都回到 $1/9$。

边际分布也可以只在有限阶矩上重合。异号门的前四阶矩相同，等价于 $\mathbb E U=\mathbb E U^3=0$。在每个非零绝对值处，用正值处的权重减去负值处的权重，再乘以该绝对值。若不同的非零绝对值至多有两个，这两条矩条件就迫使每个绝对值处的正负权重相等，因而所有阶矩相同。[有限矩映射的单射性](lean:D5/S3/Analytic/GoldenTomography/FiniteVandermondeTomography.finite_moment_readout_injective)

将不同的正零点纵坐标按升序从 $\gamma_1$ 起编号。取前三枚，按 $\gamma_2,\gamma_1,\gamma_3$ 排列，并选共同尺度 $\lambda=18$。代入上式，$U_1,U_2,U_3$ 的符号依次为 $+,-,+$，平方 $x_\ell=U_\ell^2$ 严格递增。取权重 $w_\ell$ 分别与下式的三项成正比，并归一化使权重之和为一。

$$
\frac{x_3-x_2}{U_1},\qquad \frac{x_1-x_3}{U_2},\qquad \frac{x_2-x_1}{U_3}.
$$

三项均为正，归一化的权重约为 $0.386409,0.458238,0.155353$。把分子分别求和及乘以对应的 $x_\ell$ 后求和，结果均为零，正好消去 $\mathbb E U$ 与 $\mathbb E U^3$。两条历史在每个高度的端点都不同。两条历史共用上述权重、隐藏高度，并按右因子搬运输入轴时，每个门的前四阶边际矩均重合。将所引三个纵坐标的输入区间代入后，用原探针直接读两条历史，第五阶矩的一折减二折之差介于 $0.0000312922$ 与 $0.0000312923$ 之间。这是给定尺度和可选权重下的制备算例。[前三个零点的推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7271372113)

`ARGUED` 取四个高度，最早的矩差还可推迟到第七阶。在同一端点模型中取 $\lambda=24$、$n=(1,-1,1)/\sqrt3$，读取中心投影强度 $(n\cdot v)^2$。两端读数为 $(1+U)/3$ 和 $(1-U)/3$，其中 $U=2rz$。将高度排作 $\gamma_3,\gamma_2,\gamma_4,\gamma_1$，对应的 $U_i$ 从正开始交替变号，$x_i=U_i^2$ 严格递增。取 $b_i=-1/[U_i\prod_{j\ne i}(x_i-x_j)]$、$S=\sum_i b_i$，则每个 $b_i$ 都为正。按概率 $b_i/S$ 制备，在四点插值 $1,x,x^2,x^3$，得 $\mathbb E U=\mathbb E U^3=\mathbb E U^5=0$、$\mathbb E U^7=-1/S$。两路前六阶矩相同，第七阶的有符号差 $-2/(3^7S)$ 落在 $(-4.045042,-4.045041)\times10^{-7}$。若非零幅值的绝对值至多有三种，上述三条零矩条件对各幅值处的有符号质量构成范德蒙德方程组，因此所有奇数阶矩都为零。

探测器和制备权重都参与这个消去。若加偏置，改读 $(1+n\cdot v)^2/3$，每个正高度处的读数差 $4r(\sqrt3+z)/9$ 都严格为正。仍取 $\lambda=24$ 并保留中心投影，改按通常的 $1/[Z(\gamma^2+1/4)]$ 权重抽取全部正零点纵坐标，则一阶矩之差在 $(0.12371,0.12751)$ 内。由临界线定理 [@thm-ou-ch03-imported-rh] 将共轭零点配对，经典零点求和公式给出归一化常数 $Z=(2+\gamma_{\rm E}-\log(4\pi))/2$，按解析重数计。前 512 个连续编号零点的包围给出有限和，遗漏高度均有 $0<U<96/\gamma_{512}$，乘上剩余总权重即可控制尾项。若独立给 $r$ 配对称正负号，两路中心投影的分布便相同。[零点包围与矩的复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7289548295)

`CERT` 改变全谱 RH 制备的尺度，可以消去低阶矩差。在 $[32,33]$ 内有且仅有一个尺度使均值相同，它落在 $(32.63,32.70)$ 内。一、二阶矩差分别是 $2\mathbb E U/3$ 和 $4\mathbb E U/9$。在其共同零点，三阶矩差为 $2\mathbb E U^3/27\in(-0.00438,-0.00326)$。包围 2,048 个零点并估计剩余权重，可得均值在所给窄区间两端异号，且在整个 $[32,33]$ 上有 $-0.02110<d\mathbb E U/d\lambda<-0.01442$。[尺度和三阶矩的区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7289610616) · [高精度实轴求积](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7290186594)

在整个 $[32,33]$ 上，一个中心化三阶读数还能同时辨认路线与尺度。记 $T=\mathbb E[(3Y-1)^3]$、$F(\lambda)=\mathbb E[U^3]$。在 $Y=(1+U)/3$ 的路线上有 $T=F$，另一条路线有 $T=-F$。全谱区间计算给出 $F(32)<-0.04147$ 和 $-0.016<F'(\lambda)<-0.014$。故即使两路各自拟合尺度，$T$ 的符号仍能辨认路线，而 $|T|$ 的大小唯一确定尺度。三阶总体读数的绝对误差若小于 $0.04147$，符号判别仍有效。将估计的绝对值裁到可达区间后反演，尺度误差至多为总体读数误差除以 $0.014$。对于成功概率为 $Y$ 的二值仪器，让每组三次试验共用同一隐藏高度、给定高度后独立，则 $\prod_{j=1}^3(3B_j-1)$ 的期望为 $T$。在均值相合的尺度处，两路的一、二阶原始矩相同，任何一到两次的组内记录都同分布。因此覆盖全区间的这项二值实验，最小组长为三。 [三阶读数、单调性与最小组长](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7290873208)

固定任意 $\lambda>0$，只要制备在无界的正纵坐标集上有质量，总有某个有限阶矩可以分辨两路中心投影。令 $A$ 收集具有正质量的负 $U$ 值的不同绝对值。只有低于 $\lambda$ 的高度参与，故 $A$ 有限。奇多项式 $P(x)=x\prod_{a\in A}(x^2-a^2)^2$ 在这些负原子上为零，在所有正原子上非负。任意高处仍有占据的纵坐标，且 $U>0$ 趋于零，因而总有正项留下。两路的 $P(3Y-1)$ 期望异号，从多项式次数知最早的普通矩差至迟出现在第 $4|A|+1$ 阶。[无界支撑上的有限阶分辨](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7289672337)

回到最初的互补倾角例，另取两条尚未经双侧门作用的原始历史，在原实验坐标系中直接各绕 $e_3$ 转 $45^\circ$，两种平方投影变为 $z^2/3$ 与 $(z-\sqrt2 r)^2/3$，均值分别为 $1/6$ 与 $1/2$。

取实际正零点纵坐标 $a<b$ 且 $b/a>3+2\sqrt2$，取等权，并选 $\lambda^2-(b-a)\lambda+ab=0$ 的任一根。两个正根都使倾角相差 $90^\circ$，故也得到相同的初始分布和 $45^\circ$ 转动后的同一对均值。这里的尺度和权重均由制备者选定。[互补倾角的推导与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7265859207)

回到球壳能级时，观测量换成整个双分量谱，下面要辨认的是双钟的同时共轭类。

在平方半径 $867$ 的十九点连续弧图上，给每个顶点与弧上的场赋予两个内部复分量；沿外向内的统一方向，给全部 $d^2 = 724$ 边右乘 $U$，给全部 $d^2 = 804$ 边右乘 $V$（反向取逆），其余端点势、惯性与自旋因子在两分量上作标量作用。对这套双分量算子族，有两项极强的逆谱结论（`ARGUED / CERT`，见[四元数双时钟专题](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-%E5%9B%9B%E5%85%83%E6%95%B0%E5%8F%8C%E6%97%B6%E9%92%9F%E4%B8%8E%E6%9E%81%E5%B0%8F%E5%9C%86%E5%BC%A7.md)）：

1. **双分量全谱唯一决定同时共轭类**：两组双分量算子具有相同全谱（含重数），**当且仅当两对时钟 $(U, V)$ 与 $(U', V')$ 同时共轭**。证明利用负能量端点行列式的闭走展开：在弧长截断 $0.016810$ 以内，任何闭走至多包含两条时钟边（三条最短时钟边总长已逾 $0.0203$）。经逐条认证的全部简单环中，按总弧长先后首次出现的三类有绕数闭走，依次携带（i）一条 $724$ 边、（ii）一条 $724$ 边与一条反向 $804$ 边、（iii）一条 $804$ 边。在两套算子的负能量大极限首项比较中，三类闭走之差依次正比于 $2(x - x')$、$2(z - z')$ 与 $2(y - y')$，于是逐层迫使 $(x, y, z) = (x', y', z')$！特别地，双分量全谱恰等于原复标量谱的两份拷贝，**当且仅当 $E = 0$（两只时钟交换）**。
2. **三个负能量行列式读数在整个共轭类空间全局单射**：取归一化移位行列式探针

   $$
   Y_u(x, y, z) := \frac{\det D_{U, V}^{(2)}(-u)}{\det D_{I, I}^{(2)}(-u)} - 1.
   $$

   在以极点 $(17, 17, 17)$ 为基准的自旋标架中，先消去内层三顶点以外的标量块，再对内层三点施三阶离散傅里叶变换，矩阵块干净分解为三个 $2 \times 2$ 块 $b I + \sum_{j=1}^3 (c_j Z_j + \bar{c}_j Z_j^{-1})$（其中 $(Z_1, Z_2, Z_3) = (U, V, U^{-1}V)$）。由此立得每个 $Y_u$ 都是 $X = (x, y, z)$ 的**至多六次实多项式**！把三个不同移位 $u_1, u_2, u_3$ 的读数组成列向量，拆分一次线性部 $A_1 X$ 与高次余项 $R(X)$；利用严格区间算术在 $[-1, 1]^3$ 上估算压缩常数 $\operatorname{Lip}_\infty(A_1^{-1} R)$，得到如下两组获证方案：

| 无量纲移位组 $(u_1, u_2, u_3)$ | $\operatorname{Lip}_\infty(A_1^{-1} R)$ 上界 | 从读数到 $(x, y, z)$ 的误差放大上界 |
| :--- | :---: | :---: |
| $(15000,\; 20000,\; 60000)$ | $\le 0.400$ | $\le 1.187 \times 10^{16}$ |
| $(-1000,\; -204000,\; -215000)$ | $\le 0.331$ | $\le 5.196 \times 10^{10}$ |

因为 $\operatorname{Lip}_\infty(A_1^{-1} R) \le 0.331 < 1$，由三角不等式立证这三个实读数在整个三维紧凸共轭类空间上**全局单射**！而由区域不变性定理，含三维开集的紧凸体绝不可能连续单射映入 $\mathbb{R}^2$，故 **$3$ 个实读数也是全空间的绝对下限**。若相位已经锚定在具体零点（如第 $35$ 枚正零点），则单凭一次零移位比较即可区分共轴与双轴构造：双轴行列式比共轴增加 $0.0154019\ldots$（半宽 $0.01$ 方格内始终处于 $(0.0146267, 0.0161849)$），且该零移位读数在任意保边输运乘积的有限弧细分下精确不变。

**从首达概率反演独立时钟数的分布（手工推导，`ARGUED`）。** 双钟的逆问题用有限读数辨识几何参数。对哈尔制备，也可以用有限读数辨识有多少枚独立时钟参与首达。把 $n\ge1$ 个位置随机划分成带符号的块。给定整个划分，各块独立抽取一枚哈尔代表，块内各位置使用该代表的指定带符号副本。设每个代表给出一枚速率为已知 $A>0$ 的指数钟，$p_r$ 为恰有 $r$ 块的概率。给定 $r$ 时，首达时间 $T$ 满足 $\Pr(T>t\mid r)=e^{-rAt}$（$t\ge0$），因为 $r$ 枚钟都必须晚于 $t$。在相干投影模型中，频率 $\gamma$ 的振幅为 $\mathbb E[e^{i\gamma T}]=L_p(-i\gamma)$，其中

$$
a_r=rA,\qquad L_p(z)=\sum_{r=1}^n\frac{p_r a_r}{a_r+z}.
$$

偶有理函数 $J(z)=L_p(z)L_p(-z)$ 在 $-a_r$ 的留数为 $p_ra_rL_p(a_r)$，且在无穷远趋于零。按极点展开，得到

$$
J(z)=\sum_{r=1}^n\frac{w_ra_r^2}{a_r^2-z^2},\qquad w_r=2p_rL_p(a_r).
$$

由 $J(0)=1$ 知 $\sum_r w_r=1$，且 $w_r>0$ 当且仅当 $p_r>0$。无噪声概率 $J(i\gamma)$ 因而是核 $a_r^2/(a_r^2+\gamma^2)$ 的正权混合。

权重 $w$ 唯一确定 $p$。只保留正权重，将 $J$ 写成关于 $u=z^2$ 的函数 $\sum_r w_ra_r^2/(a_r^2-u)$。它在相邻极点间严格递增，从负无穷增到正无穷。分子次数恰比极点数少一，所以这些区间中的根给出全部零点。$L_p$ 在闭右半平面的实部严格为正，故它只能取 $J$ 的负实零点，并取负极点，最后由 $L_p(0)=1$ 定标。反过来，任给概率权重 $w$，用这些负零点和负极点构造同样的有理函数。零点与极点交错，故分母取首一时，各留数与分子首项系数同号。该函数在零点处的取值 $L(0)$ 是各留数除以相应 $a_r$ 的和，归一化为 $L(0)=1$ 后各留数均为正。把各留数除以对应的 $a_r$ 即得概率权重 $p$。此时 $L(z)L(-z)$ 与 $J(z)$ 有相同零极点，且在 $z=0$ 同取 $1$，因而相等。

把 $x=\gamma^2$。两份混合概率之差乘上 $\prod_r(x+a_r^2)$ 后，是次数至多 $n-1$ 的多项式。归一化给出根 $x=0$，任意 $n-1$ 个互异正频率的相同读数再给出 $n-1$ 个根，故差恒为零，各权重也相同。若固定频率少于 $n-1$ 个，读数和归一化对 $w$ 的线性约束存在非零齐次解。沿这个方向对均匀权重作充分小的扰动，可得同读数的两份正权重，进而得到两份不同的块数分布。因此 $n-1$ 是精确的最少读数。这里的频率是可选的投影参数。[首达读数的原推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7310709667)

## 2.3 最优密度 $1/(2\pi)$ 的零点驱动标准模型规范群哈尔积分 {#sec-ou-2-3}

解决了双时钟的逆谱辨识，现在把[第一章](ch01-behrend-shell-and-frequencies.md)证明的 $22$ 个有理独立球壳频率全部发动起来，直取本章最具冲击力的算术—群论合流：**用实际黎曼正零点做确定性无权采样，精确计算标准模型规范群 $G = \mathrm{U}(1)\times\mathrm{SU}(2)\times\mathrm{SU}(3)$ 上的双元哈尔积分。**

群积分与热核展开的底层分析基石，是紧群不可约表示矩阵元的舒尔正交关系。下面这条 Lean 4 冻结定理为紧群上的特征标积分与奇扭曲热核归一化提供内核支撑：

::: {.theorem #thm-ou-ch02-schur-orthogonality title="紧群不可约表示矩阵元的舒尔正交关系" lean="D5/S3/Quantum/Analysis/CompactGroups/SchurOrthogonality.integral_dual_mul_dual_inv_eq_zero D5/S3/Quantum/Analysis/CompactGroups/SchurOrthogonality.integral_dual_mul_dual_inv_self"}
设 $G$ 为配备有限左不变哈尔测度 $\mu$ 的紧拓扑群。

1. **不等价不可约表示的矩阵元正交消去**（[`integral_dual_mul_dual_inv_eq_zero`](lean:D5/S3/Quantum/Analysis/CompactGroups/SchurOrthogonality.integral_dual_mul_dual_inv_eq_zero)）：设域 $\mathbb{k}$ 为实数域或复数域（`[RCLike 𝕜]`），$V$ 为 $\mathbb{k}$ 上有限维赋范空间，$W$ 为 $\mathbb{k}$ 上向量空间；设 $\rho$（作用在 $V$ 上）与 $\sigma$（作用在 $W$ 上）是 $G$ 两个互不等价的不可约表示（`IsEmpty (ρ.Equiv σ)`），满足对任意 $v \in V$ 映射 $g \mapsto \rho(g)v$ 连续；对给定的 $\varphi \in V^*$、$\psi \in W^*$，若对任意 $w \in W$ 映射 $g \mapsto \psi(\sigma(g)w)$ 连续，则对一切 $v \in V, w \in W$，

   $$
   \int_G \varphi\bigl(\rho(g)v\bigr)\,\psi\bigl(\sigma(g^{-1})w\bigr)\,d\mu(g) \;=\; 0.
   $$

2. **同一复不可约表示的自积分公式**（[`integral_dual_mul_dual_inv_self`](lean:D5/S3/Quantum/Analysis/CompactGroups/SchurOrthogonality.integral_dual_mul_dual_inv_self)）：设 $V$ 为有限维复赋范空间，$\rho$ 为 $G$ 在 $V$ 上的不可约连续复表示。则对一切 $\varphi, \psi \in V^*$ 与 $v, w \in V$，

   $$
   \int_G \varphi\bigl(\rho(g)v\bigr)\,\psi\bigl(\rho(g^{-1})w\bigr)\,d\mu(g) \;=\; \frac{\mu(G)}{\dim_{\mathbb{C}} V}\,\varphi(w)\,\psi(v).
   $$

:::

::: proof
对 $v \in V, \psi \in W^*$ 定义线性缠绕算子 $T(w) := \int_G \psi(\sigma(g^{-1})w)\,\rho(g)v\,d\mu(g)$。利用测度 $\mu$ 的左不变性直接验证 $\rho(h)T(w) = T(\sigma(h)w)$，故 $T$ 是从 $\sigma$ 到 $\rho$ 的表示同态。在第一款中，$\rho$ 与 $\sigma$ 不可约且互不等价，舒尔引理迫使 $T = 0$，再作用 $\varphi$ 即得积分为零。在第二款中，$\rho = \sigma$ 为复数域上的有限维不可约表示，舒尔引理迫使 $T$ 为标量倍 $c\,I_V$；两端取迹并利用 $\operatorname{Tr}(\rho(g)\circ (v\otimes\psi)\circ\rho(g^{-1})) = \psi(v)$，得到 $c\,\dim_{\mathbb{C}} V = \mu(G)\,\psi(v)$，再作用 $\varphi(w)$ 即得所求公式。完整证明由 Lean 内核检查。
:::

按 [@def-ou-ch02-dual-clocks] 的四角规则筛选正零点后，所选序列的无权平均收敛到哈尔积分（`ARGUED`，详见[规范群积分专题](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-%E9%9B%B6%E7%82%B9%E4%B8%8E%E6%A0%87%E5%87%86%E6%A8%A1%E5%9E%8B%E8%A7%84%E8%8C%83%E7%BE%A4%E7%A7%AF%E5%88%86.md)）：

1. **三半迹上的常数哈尔体积密度**：对两枚独立哈尔随机单位四元数 $U, V$，各自标量部服从半圆律 $\frac{2}{\pi}\sqrt{1 - x^2}\,dx$；给定标量部后，两根单位虚轴在 $S^2$ 上独立均匀，故其内积在 $[-1, 1]$ 上均匀。由 $z = xy + \sqrt{(1-x^2)(1-y^2)}\cos\psi$ 做雅可比变换，平方根因子竟神奇地全数相消，留下**整个三维凸可行域上的常数密度 $2/\pi^2$**！
2. **从均匀环面角到最优相对密度 $1/(2\pi)$**：然而当 $p, q, v$ 各自沿圆周均匀分布时，$x = \cos p$、$y = \cos q$ 与 $\cos v$ 服从反正弦律。要把反正弦律折算成上述常数哈尔密度，必须乘上归一化雅可比权重

   $$
   w(p, q, v) = 2\pi\sin^2 p\,\sin^2 q\,|\sin v| = 2\pi\sqrt{1 - x^2}\sqrt{1 - y^2}\sqrt{E}.
   $$

   此时第四个独立原弧角 $u = \{\theta_{200}\gamma / (2\pi)\}$ 登场充当无参数拒绝采样门槛：$u < w / (2\pi) = \sin^2 p\,\sin^2 q\,|\sin v|$。对任一固定的非零整数傅里叶模态，令 $\lambda$ 为[原弧频率基](ch01-behrend-shell-and-frequencies.md#sec-ou-1-2)与该模态的内积，采用弧度频率。频率基的有理独立性保证 $\lambda\ne0$。因为 $e^{i\lambda}$ 是原弧代数相位的整数幂之积，$X=e^{|\lambda|}$ 必为超越数。若 $X$ 为代数数，按实对数取幂所得的 $X^i=e^{i|\lambda|}$ 由盖尔丰德–施奈德定理必为超越数。这个值是 $e^{i\lambda}$ 或其逆，因而是代数数。因此兰道公式的素幂主项为零。[盖尔丰德原文，第 630 页](https://www.mathnet.ru/eng/im4924)

   记 $W_X(T)=\sum_{0<\gamma\le T}X^\rho$ 与 $S_\lambda(T)=\sum_{0<\gamma\le T}e^{i\lambda\gamma}$，其中 $\rho=\beta+i\gamma$ 遍历非平凡零点，含上端点并按重数计。对固定的 $\lambda$，兰道公式给出 $W_X(T)=O_\lambda(\log T)$。将 Selberg 的零点密度界代入 [@thm-ou-ch07-zeta-density-transfer]，得到 $W_X(T)/\sqrt X$ 与 $S_{|\lambda|}(T)$ 之差为 $O_\lambda(T/\log T)$。因此 $S_\lambda(T)$ 无条件为 $O_\lambda(T/\log T)$，负频率由共轭得到。由临界线定理，$W_X(T)/\sqrt X=S_{|\lambda|}(T)$，纵坐标和的上界随之收紧到 $O_\lambda(\log T)$。[Ford 与 Zaharescu，式 (1.1)、(1.6)、(3.8) 及引理 2](https://arxiv.org/pdf/math/0405459v2) · [经典 RH 的冻结定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

   可以从硬截断和恢复零点计数，从而得到对数阶下界。记 $M(U)=\sup_{U\le t\le 2U}|S_\lambda(t)|$。对 $e^{-i\lambda t}$ 与阶梯函数 $S_\lambda(t)$ 在 $(U,2U]$ 上作 Stieltjes 分部积分，左端是区间内按重数计的零点数 $N(2U)-N(U)$，两端值与积分项的和的模至多为 $(2+|\lambda|U)M(U)$。黎曼–冯·曼戈尔特公式给出 $N(2U)-N(U)\sim U\log U/(2\pi)$，所以

   $$
   \liminf_{U\to\infty}\frac{M(U)}{\log U}\ge\frac{1}{2\pi|\lambda|}.
   $$

   对 $W_X$ 作同样的分部积分，左端换成 $\sum_{U<\gamma\le2U}X^\beta$。同高反射配对给出 $X^\beta+X^{1-\beta}\ge2\sqrt X$，临界线上的每项恰为 $\sqrt X$，故同型下界常数至少为 $\sqrt X/(2\pi|\lambda|)$。这就给出了 $W_X$ 的无条件对数阶锐度，并由临界线定理得到 $S_\lambda$ 的同阶锐度。

   将每个固定非零模态的和除以 $N(T)$，外尔判据遂给出 $\mathbb{T}^{22}$ 上的联合等分布。挑选区域的边界在门槛坐标的圆周接缝和连续门槛的图像上，因而具有零测度。对门槛函数积分得到该子序列的**精确相对密度**

   $$
   \rho_{\max} = \frac{1}{2\pi} \approx 0.159154943091895\ldots
   $$

   这个最优密度也给出了提高命中率的代价（手工推导，`ARGUED`）。记 $Q$ 为均匀的前三相位给出的三半迹提议律，$H$ 为目标 Haar 三半迹律，$F=\sin^2p\sin^2q|\sin v|$。上面的体积换元给出 $dH/dQ=w=2\pi F$。若保留相对密度为 $r$，则读数的任一弱极限 $\nu$ 都满足 $r\nu\le Q$，因为保留计数逐集合至多为原计数。取见证集 $\{rw>1\}$，得到最小概率总变差

   $$
   \inf_\nu\sup_B|\nu(B)-H(B)|=\frac1r\int(rw-1)_+\,dQ.
   $$

   等号由同一第四相位的严格门 $u<\min(cF,1)$ 达到。取唯一的 $c>0$ 使门的平均开启比例等于 $r$（$0<r<1$），而 $r=1$ 时保留全谱。当 $r\le1/(2\pi)$ 时 $c=2\pi r$，上式为零。当 $r>1/(2\pi)$ 时 $c>2\pi r$。在见证集上门已全开，在补集上保留律密度至少为 $w$，所以欠缺的质量恰是上式。

   设 $\epsilon=\log(2\pi r)\downarrow0$。在峰附近，取三个角相对峰点的偏移 $(x',y',z')$，有 $-\log F=x'^2+y'^2+z'^2/2+O(\|(x',y',z')\|_2^4)$。峰值邻域的体积按 $\epsilon^{3/2}$ 缩小，积分中的正部又带一个 $\epsilon$。把二次型化为球径后积分，最小总变差为 $\frac{16\sqrt2}{15\pi}\epsilon^{5/2}+O(\epsilon^{7/2})$。这个量比较固定 $r$ 时的极限读数律。有限高度可单独数见证集内有多少全谱零点与保留零点。原门不加偏置时，前 $128$ 枚正零点命中 $16$ 枚，前六枚编号为 **$8,15,28,31,38,50$**（`CERT`）。

   **单零点窗的漏选阈值（手工推导，`ARGUED`）。** 固定右闭窗 $(T,U]$，其中 $T>2\pi$。设 $N$ 为非递减、右连续的整数累计计数，且 $N(U)-N(T)=1$。窗内唯一一次跳跃的跳幅为 $1$，位置为 $t\in(T,U]$。记 $M(t)=t(\log(t/(2\pi))-1)/(2\pi)$、$y(t)=M(t)-M(T)$、$B=y(U)$。把 $N-M$ 减去其在 $T$ 的值，沿窗起点、跳前左极限、跳后右值和窗终点依次得到 $0,-y(t),1-y(t),1-B$。相邻差分只留下总端差 $1-B$。余项在跳间随 $M$ 下降，所以其振幅（上确界减下确界）恰为 $\max\{1,y(t),B-y(t),B-1\}$。若预算为 $V\ge\max\{1,B-1\}$，可行跳点恰由 $y(t)\in(0,B]\cap[B-V,V]$ 给出。[《OMEGA 数学》的有限链端点恒等式](https://github.com/the-omega-institute/trureturing-books/blob/576606ec5b76fcd4bd7a9e00091547d323f6ca4d/books/omega-math/zh/ch09-telescoping-stokes-and-arc-manifold.md#thm-ch09-chain-telescope-and-nilpotency)

   对第 $50$ 枚零点所在的窗 $(T,U]=(141.25,145.25]$，取 $a=\theta_{724}-\theta_{244}$、$b=\theta_{804}-\theta_{244}$、$c=\theta_{12}$、$d=\theta_{200}/(2\pi)$。门恰在 $[s,r)$ 开放，其中 $s=11/d$，$r\in(143.96487518,143.96487519)$ 是严格门槛的等号点。下述区间计算给出 $B<2$ 和 $y(s)<B/2<y(r)$。所以取 $y(t)=B/2$，只用振幅 $1$ 就可命中。在 $t<s$ 漏选需要 $V>B-y(s)>1.37254$。在 $t\ge r$ 有 $y(t)\ge y(r)>1$ 且 $y(t)>B/2$，最小振幅为 $V_*=y(r)\in(1.34905981133627,1.34905981133629)$，恰在 $r$ 取得。故此单跳计数模型在 $V<1$ 时无解，在 $1\le V<V_*$ 时必命中，在 $V\ge V_*$ 时两种读数都可达到。[第 1 章的弦角定义](ch01-behrend-shell-and-frequencies.md#def-ou-ch01-behrend-shell)

   可用有理区间复算整个窗。用 $\pi=16\arctan(1/5)-4\arctan(1/239)$，各反正切保留前 $40$ 项，以首个略去项定尾界。对输入区间减去最近于其中点的整圈 $2k\pi$，保留约化区间的半宽。约化中点处用截至 $47$ 次的正弦、余弦 Taylor 多项式，误差界为 $4^{48}/48!$ 加上半宽，因所用中点的绝对值小于 $4$，两函数的 Lipschitz 常数均为 $1$。据此在 $[0,2]$ 上用余弦单调性二分 $74$ 次夹住各弦角。区间运算可用精确有理数，或每步向外取整至 $10^{-29}$ 的网格。

   写 $g_k(t)=\sin^2(at)\sin^2(bt)|\sin(ct)|-dt+k$。计算给出 $10<dT<11<dU<12$、$142.49<s<142.50$，以及 $a+b+c+d<2$，后者界住 $g_k$ 的 Lipschitz 常数。对 $[T,142.50]$、$[142.49,143.90]$、$[144.05,U]$ 各取 $64$ 个等分小段，分别用 $-g_{10},g_{11},-g_{11}$ 的最小中点下界减去一格宽，所得下界大于 $0.744,0.00078,0.00906$。在余下的 $[143.90,144.05]$，中点正弦值 $\sin(143.975c)$ 加 $0.075c$ 仍为负，故可对 $g_{11}$ 作两次微分。乘积求导给出 $|g_{11}''|\le2a^2+2b^2+c^2+2(ab+ac+bc)<2$。中点的 $g_{11}'<-0.28$，故整个区间严格下降，且在给定的 $r$ 包络两端异号。再二分 $20$ 次后代入 $M$。对 $x=t/(2\pi)$ 写 $\log x=4\log 2+\log(x/16)$。用 $z=(w-1)/(w+1)$，以 $2\sum_{j=0}^{39}z^{2j+1}/(2j+1)$ 求 $\log w$，这里 $w$ 为 $2$ 或 $x/16$，余项介于 $0$ 与 $2z^{81}/(81(1-z^2))$。这样即可复算 $B$、$y(s)$ 和 $y(r)$ 的比较及预算界。

   Odlyzko 数表的第 $49$ 至 $51$ 项中只有第 $50$ 项落在该窗。以随书表中的 $143.111845808$ 向两侧各放宽 $10^{-8}$ 计算，实际跳点在开门段，余项振幅小于 $1.06621522$，可用 $V=1.07$。若容许把同一总质量拆分，闭门段 $[141.25,142.4]$ 与 $[144.15,145.25]$ 的平滑质量都大于 $1/2$，各放半单位且密度至多为 $dM$ 的密度即可。余项单调下降 $B-1<1$，命中质量为零。[Odlyzko 数表第 49–51 项](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros2) · [随书固定数表](https://github.com/the-omega-institute/trureturing-books/blob/576606ec5b76fcd4bd7a9e00091547d323f6ca4d/books/omega-unification/films/two-quaternion-clocks/data/zeros.json)

   **太极门目标的零点矩（手工推导）。** 把 §2.1 的四迹读出写成 $F(\gamma)$。《量子几何》§38.18 中，同侧两枚体对角旋子的三位符号若有 $k$ 位不同，其四迹为 $F_k=(1/4,1/4,(1-k/2)^2,(k/2-1/2)^2)$。零点双钟能任意逼近这些目标，因为三个钟角沿正零点联合等分布，取 $p=q=\pi/3$、$\cos v=(3-2k)/3$ 即得到目标的一个环面原像。精确命中会使 $\cos^2 p=\cos^2 q=1/4$，从而 $p/\pi$ 和 $q/\pi$ 都为非零有理数。这与两条差频的有理独立性冲突。 [弧钟频率基](ch01-behrend-shell-and-frequencies.md#sec-ou-1-2)

   可以用到目标的平方距离 $\|F(\gamma)-F_k\|_2^2$ 衡量逼近。更一般地，取原始零点四迹中在读出像上非常数的固定实多项式，减去均匀环面均值后记为 $f(\gamma)$。它只含有限个非零频率，故上面的纵坐标兰道估计给出 $S_f(T):=\sum_{0<\gamma\le T}f(\gamma)=O_f(\log T)$。为控制同一误差的下界，用 $f$ 对累加和 $S_f$ 做 Stieltjes 分部积分。若 $M_f(U)=\sup_{U\le t\le2U}|S_f(t)|$，则

   $$
   \sum_{U<\gamma\le2U} f(\gamma)^2
   \le \bigl(2\|f\|_\infty+U\|f'\|_\infty\bigr)\,M_f(U).
   $$

   左边由等分布及零点计数公式为 $(V/(2\pi)+o(1))U\log U$，其中 $V>0$ 为中心化多项式平方的环面均值。因此累计平均误差 $|S_f(t)|/N(t)$ 在每个 $[U,2U]$ 上的最大值为 $\Theta_f(1/U)$。这里使用筛选前的全部正零点，并按重数计。四迹描述的是单侧旋转比较，双侧门的共同校准仍待建立。[推导与依赖](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7265597913)

   **门能连续关闭多久（手工推导）。** 把同一筛选规则作用在每个正实高度，门在整个 $[7980,7992]$ 上都关闭。这样的区间长度的上确界恰为第四相位的一周 $P=2\pi/\theta_{200}=12.95415029\ldots$。每当 $t=nP$（正整数 $n$），第四坐标归零，而三个正弦因子都非零，否则第一章的原弧角之间就有有理关系。因而每个长于 $P$ 的区间都含有开门点。

   要让门经过几乎一周才重新打开，写 $t=(n+x)P$，$0\le x<1$，并记 $\Delta=P(\theta_{804}-\theta_{724})<3/4$、$\nu=P\theta_{12}<31/20$。给定 $0<\varepsilon<1$，若 $n\nu$ 到 $\pi\mathbb Z$ 的距离小于 $\varepsilon/8$，且 $(n+1/2)\Delta$ 到 $\pi/2+\pi\mathbb Z$ 的距离小于 $1/8$，则整个周期中 $q-p=(n+x)\Delta$ 到后一个集合的距离都小于 $1/8+\Delta/2<1/2$。积化和差给出 $|\sin p\sin q|\le(1+|\cos(q-p)|)/2<3/4$。当 $x\ge\varepsilon$ 时，$|\sin v|\le\varepsilon/8+\nu x$，故接受阈值至多为 $(603/640)x<x$。

   两个周初相位以 $(\Delta,\nu)$ 为步长，按模 $\pi$ 旋转。整数关系 $h\Delta+k\nu=m\pi$ 会给出 $2h(\theta_{804}-\theta_{724})+2k\theta_{12}=m\theta_{200}$，故只有零关系。于是轨道在整个二维环面稠密。由[闭子群上整数幂的哈尔等分布](lean:D5/S3/Fourier/Asymptotics/TorusOrbitEquidistribution.result)，上述两个开区间的边界零测，满足条件的周期比例趋于 $\varepsilon/(16\pi^2)$。从任一起相都能到达这个开矩形，其逆向平移覆盖紧环面，取有限子覆盖即得每个固定 $\varepsilon$ 的等待周数有界。取 $n=616$、$\varepsilon=1/125$ 即得开头的实例。取 $\varepsilon=1/16$，有理数格点核验还保证每连续 $51{,}172$ 周都有一段长于 $12$ 的闭门区间。[有限覆盖与实高度区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7253350170)

   **校准后的连续闭门与零点空窗（手工推导，`ARGUED`）。** 把第四相位改为 $\{t/P+\tau\}$，其余三相位用同一高度钟。只有可数个校准能使某个正高度接缝恰逢一个正弦为零。对其余校准，每个接缝都开门，因而连续闭门区间长至多为 $P$。接缝改到 $(n-\tau)P$ 只改变前述二维旋转的初相，步长仍为 $(\Delta,\nu)$。同一个开矩形仍能被轨道命中，所以连续闭门长度的上确界恰为 $P$。

   在实际零点上读门，可以给全部校准一个较宽的统一上界。取上文的 $P$，记 $a=P(\theta_{724}-\theta_{244})$、$b=P(\theta_{804}-\theta_{244})$、$c=\nu$。以连续三个接缝中的第一个为 $x=0$，令 $x$ 以 $P$ 为单位。前三相为 $(p+ax,q+bx,v+cx)$，第四相为 $\{x\}$。设 $\eta=1/100$、$\mu=(1/200)^5$。若在某个接缝三个角到 $\pi\mathbb Z$ 的距离均至少为 $\eta$，由 $\sin\eta>\eta/2$ 得门槛至少为 $\mu$。否则每个接缝至少有一角小于 $\eta$。同一个角两次靠近零点要求其一步或两步增量到 $\pi\mathbb Z$ 的距离小于 $2\eta$，而这六个距离都大于 $9/100$。因此三个角必须各自对应不同的接缝。

   将每个近零角移至恰好为零。按 $(p,q,v)$ 顺序，接缝编号的六种排列 $(0,1,2),(0,2,1),(1,0,2),(1,2,0),(2,0,1),(2,1,0)$ 分别在 $x=1/4,1/5,1/5,5/4,1/10,6/5$ 给出大于 $1/30$ 的开门裕量。有理核验可取 $(a,b,c)$ 的近似 $(5.338509,6.059752,1.524898)$，各误差小于 $10^{-6}$，对绝对值小于 $13$ 的正弦输入用 $39$ 次 Taylor 展开及余项 $13^{40}/40!$。三个角复位的总裕量损失至多 $3\eta$。所以无论哪种情形，都有完整开门区间 $(r,r+w)$，其中 $0\le r\le2$ 且 $w=\mu/28$。这里在同一周内，门槛减去第四相位的 Lipschitz 常数小于 $14$，而六个内点到右接缝的距离都大于 $w$。

   由冻结的经典黎曼猜想定理与所引的零点计数估计，全谱正零点的计数余项为 $O(\log t/\log\log t)$，按解析重数计。因此任意固定正长度的开区间在充分高处都包含零点。任取高处起点 $t$，让第一个接缝落在 $[t-wP/2,t+(1-w/2)P)$。刚得到的开门段与 $(t,t+(3-w/4)P)$ 的交长至少为 $wP/4$，所以每个这样的窗口都含入选零点。高度要求对 $\tau$ 一致。三个接缝保证每个上述窗口至少命中一次。对固定校准，累计计数的次线性余项仍待证明。[经典黎曼猜想的冻结定理](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [全谱计数余项，定理 1](https://arxiv.org/pdf/1503.00955#page=2)

   **近整周闭门的比例（手工推导，`ARGUED`）。** 矩形条件只选出一部分闭门周。若把所有在 $[(n+\varepsilon)P,(n+1)P)$ 内持续关门的周期都算进去，比例 $D(\varepsilon)$ 为

   $$
   D(\varepsilon)=C\sqrt{\varepsilon}\log(1/\varepsilon)+O(\sqrt{\varepsilon}),\qquad
   C=\frac{2}{\pi^3}\int_E|\sin r|^{-1/2}\,dr>0.
   $$

   这里 $a=P(\theta_{724}-\theta_{244})$、$b=P(\theta_{804}-\theta_{244})$、$c=\nu$，而 $E$ 是满足 $\sin^2(ax)\sin^2(bx)|\sin(r+cx)|\le x$ 对所有 $0<x\le1$ 成立的第三相位 $r\bmod\pi$ 的集合。先固定 $\varepsilon$ 取周数极限，再让 $\varepsilon$ 趋零。下一周的接缝不算在窗口内，把上周的提升延伸到 $x=1$ 仅添加恒真的不等式。由原弧角的有理独立性，三相位的周初步长 $(a,b,c)$ 在模 $\pi$ 下没有非零整数关系，故三个初相联合趋于乘积哈尔分布。固定前两相，开门的第三相位是沿 $x$ 移动的开弧之并。弧心连续，且两钟平方正弦的乘积与 $x$ 之差只有有限个解析根，故这个并只有有限个边界点。若门槛在弧宽为零时取等，也只增加有限个相位。由此全闭事件的边界为零测集。[《OMEGA 数学》§10.1 的矩阵元一致稠密性](https://github.com/the-omega-institute/trureturing-books/blob/1aae2f84a8763a34171f25732e2154d6bb943740/books/omega-math/zh/ch10-peter-weyl-rational-spin-shells.md#thm-ch10-matrix-coeff-density)

   把相位原点移到 $x=\varepsilon$。对 $s=|\sin r|>0$，左端关门恰要求两个钟的绝对正弦乘积不超过 $z=\sqrt{\varepsilon/s}$。$s=0$ 时左端条件自动成立，这个零测纤维仍须另检后段。两钟都近零时，近段门槛的斜率绝对值小于一，左端一旦关门便不会在这段重开。远段由 $E$ 判定其极限可行性。若 $r\notin E$，某个固定的正 $x$ 严格超标，在两个小相位和左端平移的扰动下仍超标。若一个钟离零有固定距离，左端条件迫使另一钟进入长度 $O(z)$ 的小区间。两个钟都近零时，两绝对正弦的密度在原点各为 $2/\pi$。双曲线下的面积给出乘积小于 $z$ 的概率 $(4/\pi^2)z\log(1/z)+O(z)$。按 $dr/\pi$ 积分便给出 $C$。在 $s<\varepsilon$ 的纤维直接用概率至多一，其总弧长为 $O(\varepsilon)$。

   远段的可行性在边界附近需要额外估计。设两钟绝对正弦的较大值处于 $(h/2,h]$ 且 $h\ge\varepsilon$，远段的最大超标量只会改变 $O(h)$。用上下两个阈值夹住开门弧并，宽度不退化的弧端点移动至多 $O(\sqrt h)$，其余可能受影响的短弧靠近两钟乘积与 $x$ 取等时的弧心。解析根的有限重数使这些邻域的总弧长为 $O(h^\beta)$，其中 $\beta>0$。每层满足左端乘积条件的概率为 $O(z)$。在这些邻域对 $s^{-1/2}$ 积分为 $O(h^{\beta/2})$，各二进尺度的误差相加为 $O(\sqrt{\varepsilon})$。$E$ 包含 $|r+c/4|\le1/200$（模 $\pi$）的弧。前四分之一周用 $|\sin y|\le|y|$，后段用 $\sin((31/20)(x-1/4))$ 在 $x=3/4$ 的切线上界即可核对。这些全闭窗保证零命中。让起点自由滑动时，还要估计开门的窗口有多少漏过了零点。

   **自由滑动的近整周窗（手工推导，`ARGUED`）。** 现在让起点 $t$ 在 $[X,2X]$ 上均匀取样，窗取 $(t,t+P(1-\varepsilon)]$，按重数计入实际正零点。由[临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，每个这样的零点都可写为 $1/2+i\gamma$。固定 $\varepsilon$，先令 $X\to\infty$，零命中率的极限为

   $$
   Q(1-\varepsilon)=\int_0^\varepsilon D(u)\,du+O(\varepsilon^{5/2})
   =\frac{2C}{3}\varepsilon^{3/2}\log(1/\varepsilon)+O(\varepsilon^{3/2}).
   $$

   滑动窗若从第四相位 $u>\varepsilon$ 出发，途中就遇到重置。重置时，前三相位的乘积几乎处处为正，门随即开启。其余起点均匀分布在 $0<u<\varepsilon$。关门至整周末给出 $D(u)$，而滑动窗可以提前结束。两种判据有别时，周末最后 $\varepsilon$ 段内必有门槛超过 $1-\varepsilon$。三个正弦的绝对值因此同时接近 $1$，相位各在峰值的 $O(\sqrt{\varepsilon})$ 邻域内。这部分的三相位体积为 $O(\varepsilon^{3/2})$，再乘可用的起点相位长度 $\varepsilon$。

   从实高度转到实际零点时，对全谱应用临界线上的零点计数估计，所得余项为 $O(\log t/\log\log t)$，所以在 $[X,2X+P]$，每个长度至少为充分大常数乘 $1/\log\log X$ 的开区间都含有零点。在不跨接缝的窗内，最大开门裕量是前三相位的函数减去起始第四相位 $u$，时间方向上有统一的 Lipschitz 界。裕量足够大即给出一段必被采到的开区间。其余有开门而未采到的起相只占一条随 $X$ 变薄的相位带。跨接缝时，除去接缝太靠近右端的起点，漏采要求接缝处的门槛趋近于零。此门槛的零集在三相位环面上测度为零。由五个原弧角的有理独立性，沿实高度的起相等分布，以上两类漏采的比例都趋零。这给出了零命中率的极限。$C$ 仍由重置窗的三相位积分决定。 [经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [全谱计数余项，Carneiro、Chandee 与 Milinovich，定理 1](https://arxiv.org/pdf/1503.00955#page=2)

   **短高度窗的两点律。** 让实起始高度 $t$ 在 $[X,2X]$ 上均匀取样。记 $D$ 为 $(t,t+h]$ 内全部非平凡正零点的纵坐标数，$A$ 为通过同一固定门的数，两者均按重数计。记 $Z=A/D$，空窗约定 $Z=0$。对充分大的 $X$ 和 $0<h\le1$，令 $m=h\log X/(2\pi)$。则有如下手工推导（`ARGUED`）。

   $$
   d_{\mathrm{TV}}\bigl(\operatorname{Law}(Z),\operatorname{Bernoulli}(\rho_{\max})\bigr)
   \ll h+\frac{1}{\log X}+\frac{\log(2+m)}{m^2}.
   $$

   记 $W=\{u<\sin^2p\sin^2q\,|\sin v|\}$，$I$ 为起相是否入门的指示值。门界包含于第四坐标的接缝与门槛图像，两者沿 $u$ 积分均为零测集。沿 $u$ 积分得到门槛函数。按圆周的归一化矩，两个平方正弦因子各平均为 $1/2$，绝对正弦因子平均为 $2/\pi$，所以 $\mu(W)=(1/2)^2(2/\pi)=\rho_{\max}$。[《OMEGA 数学》§11.1 的圆周矩](https://github.com/the-omega-institute/trureturing-books/blob/34201fefd63dc910601f9b9ffc0409b22e4f396f/books/omega-math/zh/ch11-pi-free-haar-integration.md#sec-ch11-pi-cancellation-miracle)

   取带宽 $K=\lfloor\log X/500\rfloor$。[附录 C.2](appendix-c.md#带限夹逼和求和常数)的频率下界 $|\lambda_k|\ge2^{-31}e^{-240\|k\|_\infty}$ 与实高度上的单模积分界 $2/(X|\lambda_k|)$ 使有界系数多项式的平均误差为 $O(K^4X^{-0.52})$。以该附录的带限夹逼应用到 $W$，得到 $\Pr(I=1)=\rho_{\max}+O(1/\log X)$。同一平方 Fejér 乘积核 $J$ 在半径 $1/n$ 的盒内有至少 $3/4$ 的质量，其中 $n=\lfloor K/2\rfloor+1$。故 $4/3$ 倍的 $J$ 与扩大了 $1/n$ 的边界管指标的卷积逐点盖住原管指标，管半径 $r$ 的实高度概率为 $O(r+1/n)$。相位速度有界，长度 $h$ 的窗碰到边界的概率因而为 $O(h+1/\log X)$。

   黎曼–冯·曼戈尔特公式与藤井的无条件均方界给出 $\mathbb E(D-m)^2\ll\log(2+m)$，所以空窗概率至多为 $\mathbb E(D-m)^2/m^2$。非空且未碰到门界时 $Z=I$。对任意可测事件比较这两个同起点读数，再将 $\operatorname{Law}(I)$ 与参数 $\rho_{\max}$ 的伯努利分布比较，即得全变差界。特别地，若 $h\to0$ 且 $h\log X\to\infty$，短窗的命中比例趋于只在 $0$ 与 $1$ 取值的分布。这里的随机性来自实起始高度的平均。[藤井二阶矩，Goldston 等，arXiv:2503.15449v4，命题 2，式 (5.6)](https://arxiv.org/pdf/2503.15449v4#page=4)

   **整条短窗读数的均方误差（手工推导，`ARGUED`）。** 短窗终值给出入选比例，逐个前缀则能读出命中随时间怎样累积。取 $L=\log X$、$0<H\le1$，仍在 $[X,2X]$ 上均匀取实起点 $T$。把 $(T,T+s]$ 内入选零点数乘 $2\pi/L$，在 $[0,H]$ 的 $\lceil HL\rceil$ 等分格上作线性插值，记得 $\widetilde C_T$。按重数计数，临界线上的纵标由 [@thm-ou-ch03-imported-rh] 给出。记 $\Phi_s$ 为四相位流，$D_z(s)=\int_0^s\mathbf1_W(\Phi_v z)\,dv$ 为从相位 $z$ 出发的累计驻留时间。以整条曲线的上确界距离为代价，$W_2$ 为耦合中均方代价开方的下确界。取 $Z$ 为均匀 Haar 起相，则一致于上述窗宽有

   $$
   W_2\bigl(\operatorname{Law}(\widetilde C_T),\operatorname{Law}(D_Z)\bigr)
   \ll \frac{\log(2+HL)}{L}+\frac{H^{3/4}}{L^{3/4}}.
   $$

   取第四圆上到 $0$ 或 $F(p,q,v)$ 的距离至多 $r$ 的边界管 $U_r$。只用单时刻的管体积 $O(r)$，累计管驻留时间的平方均值至多是 $O(H^2r)$。两时刻相遇给出更小的界。设时差为 $h\in(0,1]$、第四角速度为 $d=\theta_{200}/(2\pi)$。给定 $q,v$，两条管的第四圆中心若靠得够近，必有 $B\sin^2(p+ah)-A\sin^2p$ 落在 $dh+n$ 的 $2r$ 邻域，$a=\theta_{724}-\theta_{244}$，$n$ 为整数。$A,B$ 是相应时刻其余两因子的乘积，接缝一侧取零。左式的余弦振幅 $R=|Be^{2iah}-A|/2$ 至少与常数项的绝对值一样大。因 $0<dh<1/2$，若 $dh>4r$，相遇必有 $R\ge dh/4$。余弦落入宽 $w$ 的任一小带的概率为 $O(\sqrt w)$，由密度 $1/(\pi\sqrt{1-y^2})$ 积分即得。乘上第四纤维的交长至多 $2r$，两时刻的管交体积为 $O(r\min(1,\sqrt{r/h}))$。对两个时刻积分，平方均值便至多为 $O(H^{3/2}r^{3/2})$。若第四钟停走，仅接缝管就给出 $2rH^2$。

   在前三角取整周覆盖，用上述平方 Fejér 核给实际起相加一个独立位移。位移的 $3/2$ 阶矩是 $O(L^{-3/2})$。标签变化只能发生在半径为位移大小固定倍数的边界管内。将两时刻的管同时加宽 $O(1/L)$，卷积可逐点盖住原管交指标到一个固定倍数，因为核有固定质量落在 $O(1/L)$ 的小盒中。平滑起相密度与 Haar 一致相差 $O(K^4X^{-13/25})$，这里 $K=\lfloor L/500\rfloor$ 约束的是整周角色。由此对两时刻的管交可用刚证的 Haar 体积界。再把平滑起相与 Haar 在共同密度上配成相同起相，其余路径代价至多 $H$。这些步骤给出上式的第二项。

   同起相的计数误差给出第一项。取 $k=\lceil\log(2+HL)\rceil$。足够大的 $X$ 保证 $k\le L/1760000$。显式 Selberg 近似把 $S(T+s)-S(T)$ 化成截止于 $X^{3/(88k)}$ 的素数正弦多项式之差，加一个 $L^{2k}$ 范数为 $O(k)$ 的误差。素数 $p$ 的复系数为 $(p^{is}-1)/\sqrt p$，其平方和为 $O(\log(2+HL))$，由 $|p^{is}-1|\le\min(2,s\log p)$ 按对数带求和可得。展开 $k$ 次幂，将相同整数乘积合并得到对角矩界。不同乘积的对数距离至少为 $X^{-3/88}$，起点积分给出相对代价 $O(X^{6/88-1})$。于是每个全谱归一化前缀误差的 $L^{2k}$ 范数为 $O(k/L)$。取格点最大值只乘以 $\lceil HL\rceil^{1/(2k)}$，计数单调性处理格间。门后前缀由同一全谱余项对有限个开门段及切点取端差。段数在 $H\le1$ 一致有界，因为分开接缝与绝对正弦的两个符号后，门差是固定有限频率的三角和减非零斜率的直线。紧初相族的各个解析分支均非恒零，可在复平面取无边界根的轮廓并用有限覆盖给出一致根数界。窗内原子按严格门值归属。于是第一项仍为 $O(k/L)$。若整条曲线再除以 $H$，当 $HL\to\infty$ 时该距离趋零。[显式 Selberg 近似，定理 5 与推论 1–2](https://arxiv.org/pdf/2010.10675#page=7)

   **相邻开门的整周间隔（手工推导，`ARGUED`）。** 沿同一严格门按高度读出全部正零点，在标签由 $0$ 变成 $1$ 时记下开门高度 $b_j$。同高的重数有相同标签。取 $b_j\in[X,2X)$，对间隔 $b_{j+1}-b_j$ 等权取样。令 $P=2\pi/\theta_{200}$、$\mathbf v=P(\theta_{724}-\theta_{244},\theta_{804}-\theta_{244},\theta_{12})$，且 $F(p,q,w)=\sin^2p\sin^2q|\sin w|$。第 $n$ 周的起相为 $z_n=n\mathbf v\bmod\pi$。周内比例 $u\in[0,1)$ 的门由 $F(z_n+u\mathbf v)>u$ 决定。记 $\mu$ 为前三相的归一化 Haar 测度，$E_0$ 为一周内没有内部开门穿越的正则起相集，其中正则表示端点接缝非退化且内部交点均横截。间隔的经验分布弱收敛，极限在 $[0,P]$ 上，且在 $P$ 处有质量

   $$
   \frac{\mu(E_0)}{1+\int(\mathbf v\cdot\nabla F-1)_+\,d\mu}>\frac{1}{55000000}.
   $$

   对几乎每个起相，每个接缝都从关门变为开门。内部阈值点对应 $z=y-\mathbf v F(y)\bmod\pi$，其中 $0<F(y)<1$。雅可比行列式为 $1-\mathbf v\cdot\nabla F(y)$，所以切触相位是零测临界值。由面积公式，内部开门的平均次数是分母的积分项，因为该方向要求 $\mathbf v\cdot\nabla F>1$。内部开门离下一接缝不足一周。从接缝起算，只有该周没有内部开门才会等满一周。

   §1.2 的角度独立性使周起相等分布。在有限个周内，阈值交点数对起相一致有界。分开绝对正弦的两个符号后，等号是紧参数族的解析函数之根。每个函数在实轴上都是有界项减去斜率非零的直线。取边界无根的复矩形，再用 Rouché 定理和有限覆盖即得一致界。避开异常起相的任意小闭邻域后，有限窗内的横截彼此分离。在普通接缝的两侧及每个内部横截的两侧，只要全谱零点网格足够密，就能逐一匹配连续和离散开门。由临界线定理 [@thm-ou-ch03-imported-rh]、黎曼–冯·曼戈尔特公式与下引 $S(t)$ 界，$[X,2X]$ 附近的最大零点空隙为 $O(1/\log\log X)$。两次记录各延迟至多这一空隙，所以间隔误差也至多一个空隙。用半周错开的窗归集开门，并排除其边界恰遇阈值的零测起相，便可逐窗核对配对。坏窗比例趋近其起相测度，每窗遗漏数一致有界。对有界连续测试函数先取高度极限再缩小异常邻域，便得到上述分布。 [弧角的独立性](ch01-behrend-shell-and-frequencies.md#sec-ou-1-2) · [Carneiro、Chandee 与 Milinovich，定理 2](https://arxiv.org/abs/1309.1526)

   **正质量的区间复算（`CERT`）。** 在弧度坐标中心 $z_*=(1/2,5/4,3/2)$ 处，令 $g(u)=F(z_*+u\mathbf v)-u$。对 $[0,1/5]$ 的 $128$ 格及 $[1/4,1]$ 的 $384$ 格，用中点代入和 Lipschitz 常数 $15$ 夹逼，分别得 $g>0.1779$ 和 $g<-0.1202$。在 $[1/5,1/4]$ 的 $64$ 格，第三正弦为正，用乘积求导和 $|g''|\le256$ 得 $g'<-5$。可从 $\theta_j=2\arcsin\sqrt{j/3468}$ 复算这些界。各平方根以 $10^{-24}$ 格包围，反正弦展开保留前 $32$ 项，对 $2\arcsin s$ 的尾界用 $2s^{65}/(1-s^2)$。以 $\pi=3\theta_{867}$ 归约三角输入，再用 $13$ 次正弦 Taylor 多项式，按 $10^{-7}$ 计入每个三角值的误差，按 $10^{-4}$ 计入中点导数的算术误差。若各相位移动至多 $1/100$，函数值移动至多 $3/100$，中段导数移动至多 $60/100$。整个盒内因而只有一次关门，盒的归一化体积为 $(1/(50\pi))^3$。积分项小于 $\sum_i v_i<13$，给出上式的下界。

   **略短于整周的开门间隔（手工推导，合用区间复算）。** 记上述极限分布为 $\nu$，分母为 $D$，写 $\mathbf v=(a,b,c)$、$A=\sin^2p\sin^2q$。取 $E$ 为满足 $cA>1$ 且函数
   $g_{p,q}(s)=\sin^2(p+as)\sin^2(q+bs)\sin(cs)-s$ 在 $0<s<1$ 内没有开门穿越的底相。则
   $$
   \nu((P(1-\varepsilon),P))=C\varepsilon+o(\varepsilon),\qquad
   C=\frac{1}{D\pi^3}\int_E (c-A^{-1})\,dp\,dq>10^{-9}.
   $$
   临近周尾，$F>1-\varepsilon$ 迫使三个因子都临近峰值，$|\mathbf v\cdot\nabla F|$ 小于 $1$，所以没有内部开门。这样，略短于一周的间隔只能从周初 $0<u<\varepsilon$ 的最后一次内部开门延续至下一接缝。在 $F=u$ 的这一段，前两钟对方向导数的贡献至多 $2(a+b)\sqrt u$。开门要求 $\mathbf v\cdot\nabla F>1$，故小 $u$ 时必有 $A>1/(2c)$，第三角在上升支 $r=\arcsin(u/A)$。面积公式的方向权 $(\mathbf v\cdot\nabla F-1)_+$ 乘上 $dr/du=(A^2-u^2)^{-1/2}$，极限为 $(c-A^{-1})_+$。

   由一次这样的开门追到下一接缝时，还要排除其后的开门。起相随 $u\downarrow0$ 趋于 $(p,q,0)$。当 $cA>1$，开门后的一小段严格上升，其余交点在简单根处延续。若 $g=g_p=g_q=0$，前两因子都是 $1$，而 $\sin(cs)/s$ 严格递减，所以至多留下一个底相。其余根面上的切触投影是零测临界值。于是最后一次开门的指标几乎处处趋于 $E$ 的指标，且变元替换后的权有统一上界。支配收敛给出上式。以 $(1.05,1.44)$ 为中心、每边半宽 $0.001$ 的底相盒上，$g'$ 在 $[0,0.025]$ 大于 $0.1197$，$g$ 在 $[0.025,0.09]$ 为正，$g'$ 在 $[0.09,0.15]$ 为负，$g$ 在 $[0.15,1]$ 为负。区间复算分别用 $80,128,128,1536$ 格，沿用弧角级数并在每格向外舍入。整个盒只有一次关门，结合 $D<14$ 即得所列下界。

   用实际零点读这项质量时，可取窗口 $(P(1-\varepsilon),P(1-\eta))$，其中 $0<\eta<\varepsilon$。先取高度极限，再令 $\eta$ 下降到零。整周期质量的离散记录可因两个端点的采集延迟落到 $P$ 的任一侧，因此必须隔开上边界，才能用已有弱收敛检验这项首项。

   **临界短窗的跨门间隙修正（手工推导，`ARGUED`）。** 沿用均匀实起点 $t\in[X,2X]$ 和右闭窗 $(t,t+h]$，记 $P_X(h)$ 为两类零点标签均出现的概率。写 $L=\log X$，$h=c_*L^{-2/3}$（$c_*>0$ 固定），$r=L^{-8/11}$，$\omega=(\theta_{724}-\theta_{244},\theta_{804}-\theta_{244},\theta_{12})$、$d=\theta_{200}/(2\pi)$、$F=\sin^2p\sin^2q|\sin v|$。在 $[X,2X]$ 保留距其他边界遭遇超过 $4r$ 的单一横穿 $b_i$，且横穿每一严格侧距离 $r$ 内有零点。门槛图的横穿须光滑，接缝横穿须有 $0<F<1$。最近的两侧不同纵坐标记为 $\ell_i,z_i$。横穿本身若为零点，按实际严格门标签归入对应一侧。令 $S_h$ 为连续相位流在时间 $[0,h]$ 内遇接缝或门槛图的起相集合，$\mu$ 为归一化四环面 Haar 测度。则

   $$
   P_X(h)=\mu(S_h)-\frac1X\sum_i(z_i-\ell_i)+O\!\left(L^{-34/33}(\log L)^2\right).
   $$

   固定三个底相 $x=(p,q,v)$ 后，$S_h$ 的第四圆截面是 $[-dh,0]$ 与 $F(x+y\omega)-dy$ 在 $0\le y\le h$ 上的值域区间的并，均按一圈取模。整段避开接缝和正弦折点时，同一光滑分支的两个图根或一个切触给出宽 $O(s^2)$ 的门槛夹层。遇折点与图根时，两相关角均在 $O(s)$ 小邻域。同一片段内遇接缝与图根时，第四相位距接缝 $O(s)$，且 $\min(F,1-F)=O(s)$。独立底相下 $\Pr(F\le z)=O(\sqrt z\log(2/z))$，由绝对正弦乘积的两次条件化得到。峰端概率为 $O(z^{3/2})$。每单位高度的遇界数一致有界，故各类近邻或异常遭遇数除以 $X$ 为 $O(\sqrt s\log(2/s)+X^{-\delta}/s)$，其中 $\delta>0$ 来自五原弧代数相位的非零对数线性型下界以及 Fejér 核夹逼。[Baker–Wüstholz，1993](https://geodesic.mathdoc.fr/item/JRAM_1993__442_153550/)

   保留横穿 $b_i$ 本可贡献起点区间 $(b_i-h,b_i)$，采样要求收缩为 $[z_i-h,\ell_i)$。收缩量为跨门间隙 $z_i-\ell_i$。起点区间重叠时，按各自同序端点计算并集，每对相邻横穿的重叠改变量至多为 $2r$，且只在两穿越相隔小于 $h$ 时发生。舍弃的近邻与异常遭遇贡献 $O(h\sqrt r\log(2/r))$，重叠修正为 $O(r\sqrt h\log(2/h))$。用固定四阶矩即可控制缺少夹持零点的遭遇。长度 $r/4$ 的空窗概率由 Tsang 四阶增量矩和黎曼–冯·曼戈尔特公式界为 $O(\log^2(2+rL)/(rL)^4)$。每个缺侧的遭遇给出一段长度至少 $r/4$ 的空窗起点，所以其归一化贡献至多为该概率乘 $O(h/r)$。三项的衰减幂分别是 $34/33,35/33,34/33$，共同相位平均的幂误差也被上述余项覆盖。[Tsang 矩估计，Simonič 等，定理 2](https://arxiv.org/pdf/2010.10675#page=3)

   这两列区间也给出有限高度上随窗宽变化的精确漏报长度。取起点带 $A=[T,U]$ 和 $0<h_1<h_2$，在 $[T,U+h_2]$ 上用严格门 $\{dt\}<F(t\omega)$，其中 $F(p,q,v)=\sin^2p\sin^2q|\sin v|$。若门标只有有限次换标且无孤立的异标点，连续读数同时见到两标的起点集是第一列的并与 $A$ 的交，此时第一列取全部实际换标点，忽略零测端点。采样读数用第二列，但取所有相邻异标零点对 $(\ell_i,z_i)$。一个窗只要同时见到两标，就含有这样一对。两列可各自排序，无须逐项配对。

   把任一列写成 $[p_i-h,q_i)$，两个端点序列各自递增或持平。在起点片 $A\cap[q_{i-1},q_i]=[L_i,R_i]$ 的内部，先前区间已经结束，后续区间的最早左端为 $p_i-h$。于是窗宽从 $h_1$ 增至 $h_2$ 时，这一片新增的覆盖长度为
   $$
   \bigl|[h_1,h_2]\cap[p_i-R_i,p_i-L_i]\bigr|.
   $$
   第一片从 $A$ 的左端起算，最后一个右端之后始终未覆盖。两列各自求和再相减，就是连续可见而采样漏报的长度改变量。

   取 $h_1=5/2$ 和 $h_2=3$。在起点带 $[100.6,105]$，用下文的第八个接缝和关门根，以及第 30 至 33 枚正零点。四枚的门标依次为 $0,1,0,0$。两条连续区间相交，两个采样区间各自非空且互不相交，四区间均落在带内。因此连续覆盖增加 $1/2$，采样覆盖增加 $1$，漏报长度减少 $1/2$。若改用起点带 $[100.65,100.67]$，宽 $3$ 时每扇窗都越过开门接缝，宽 $5/2$ 时都未到达它。两宽在此带内都未到达首枚开标零点，故漏报长度增加 $1/50$。将四个纵坐标分别以 $101.317851006,103.725538040,105.446623052,107.168611184$ 为中心包围至 $10^{-9}$，这些次序关系在整组区间内成立。 [正零点表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros2) · [低高度目录完整性](https://maths-people.anu.edu.au/~brent/pub/pub047.html)

   此推导按全条带正纵坐标计重数，由 [@thm-ou-ch03-imported-rh] 得到临界线上的谱读数。实际跨门间隙和乘以 $\log X/X$ 后是否收敛仍需零点与门边界的联合统计。给定固定配对，两端高度的最大误差若为 $\eta$，归一化间隙和的误差至多为 $2m\eta/X$（$m$ 为配对数）。重配或标签变动需要另外控制。

   **固定短窗中第三枚零点的计数阈值（手工推导，`ARGUED`）。** 上述两点律对起始高度取平均。现在固定一个右闭窗 $(T,U]$，比较同一门的计数与全窗余项预算。由[临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，正高度的非平凡零点都在临界线上。按解析重数计这些正纵坐标。把全谱计数的平滑主项记作 $M(t)=t(\log(t/(2\pi))-1)/(2\pi)$，用 $y=M(t)-M(T)$ 作质量坐标，设 $T>2\pi$，$B=M(U)-M(T)$。给定全窗计数 $D$，若 $N-M$ 的振幅至多为 $V$，将相对余项放入宽 $V$ 的带 $[l,l+V]$，首末状态是 $0,D-B$。在第 $i$ 次单位跳的两侧，余项为 $i-1-y_i,i-y_i$，故 $i-l-V\le y_i\le i-1-l$。重合跳的中间状态仍夹在真实两侧状态之间。跳间余项递减，因此只需检查首末和跳的两侧。[《OMEGA 数学》的链端点恒等式](https://github.com/the-omega-institute/trureturing-books/blob/ce9c776c49bddb029d9844d670503639d60821c4/books/omega-math/zh/ch09-telescoping-stokes-and-arc-manifold.md#L86-L93)

   用这些位置区间也能约束同一窗内的逆平方加权分布（手工推导，`ARGUED`）。具体给定余项带 $[l,l+V]$，并记 $I_i=(0,B]\cap[i-l-V,i-1-l]$。在各 $I_i$ 任取一点再排序，每个点仍在其新编号的区间内。因为区间的左右端点都随编号不降，两个逆序点可以交换。反复交换即可排序，重合的点按重数保留。

   固定 $x$，把开门位置分为集合 $E$（满足 $T/t\le x$）和其余开门位置 $J$。两边权重和分别为 $P,Q$，每枚权重为 $t^{-2}$，窗内分布函数为 $P/(P+Q)$。求上确界时，若交集 $I_i\cap E$ 非空，则取其中权重的上确界。其余区间优先取闭门位置，只能落入 $J$ 时取权重的下确界。这个选择同时增大 $P$、减小 $Q$，排序后仍满足余项带。交换 $E$ 与 $J$ 求补比例的上确界，从一中减去便得到下确界。若所选各点均为闭门，则 $E$ 不可达，任何有命中的谱的分布函数在该截点为零。若无可行命中，分布无定义。开端点用允许位置逼近。所得锐界针对给定带内的整数点谱，应用于实际零点需要独立确定余项带。

   在 $(103,118]$，用本节四角严格门，接受集是 $[s,r)\cup[q,118]$，其中 $s=8/d$、$q=9/d$、$d=\theta_{200}/(2\pi)$，$r$ 是两接缝之间的关门根。弦角公式与区间计算给出 $104.85586415639<r<104.85586415640$。三个端点的质量坐标记为 $S,R_1,Q$。按顺序，$(S,R_1,Q,B)$ 约为 $(0.282168265,0.828751187,6.184921952,6.842953343)$。以下结论在端点分别落入 $(0.28,0.29),(0.82,0.84),(6.18,6.19),(6.84,6.85)$ 的整个范围内成立，门保持 $[S,R_1)\cup[Q,B]$ 的端点归属。

   若逐段记录重数，同一个余项带可以给出精确门槛。把 $(0,B]$ 分成依次排列的非空区间 $I_j$，切点可以单列为单点。设第 $j$ 段要放 $n_j$ 枚跳，令 $p_j=\sum_{i<j}n_i$、$q_j=p_j+n_j$，且 $\sum_j n_j=D>0$。记 $I_j$ 的端点为 $a_j,b_j$。用 $z=-l$ 表示带的位置。首末余项要求 $z\ge\max(0,B-D)$、$V-z\ge\max(0,D-B)$。对 $n_j>0$ 的一段，第 $p_j+1$ 枚跳的许可区间右端为 $p_j+z$，须达到 $a_j$。第 $q_j$ 枚跳的许可区间左端为 $q_j+z-V$，须至多为 $b_j$。若相应端点属于段外，该侧就改用严格不等式。于是两个下界为

   $$
   L=\max\{0,B-D,\max_{j:n_j>0}(a_j-p_j)\},\qquad
   H=\max\{0,D-B,\max_{j:n_j>0}(q_j-b_j)\}.
   $$

   当 $V\ge1$ 时，这些条件也充分。给定满足端点要求的 $z$，每枚跳的许可区间都与其指定段相交。在交集两端的中点放入该跳。两端随编号非减，所以段内的跳有序，重合时照计重数。所需振幅的下确界因此为 $\max(1,L+H)$。若 $V=L+H$，任一取到最大值的开端点都会排除等号，包括并列取最大值的情形。若 $V>L+H$，可把 $z$ 选在两个下界之间。无跳时，振幅就是 $B$。

   例如，在上述四段 $(0,S),[S,R_1),[R_1,Q),[Q,B]$ 中，布置 $(0,1,5,1)$ 和 $(1,0,4,2)$ 都命中两枚。前者用 $y_i=i-1+2/5$ 达到振幅 $1$。后者要求 $z\ge Q-5$ 且 $V-z>1-S$。代入各端点，恰得到严格门槛 $V>Q-S-4$，约为 $1.903$。同一总命中数因此对应不同的振幅要求。若质量端点的最大标定误差为 $\varepsilon$，端点归属及各段重数固定，则 $L,H$ 各移动至多 $\varepsilon$，振幅下确界移动至多 $2\varepsilon$。后一个布置中，$Q$ 与 $S$ 向相反方向移动可取到这个系数。对实际零点，这个判据用已知的全谱振幅排除某些逐段重数。

   固定 $D=7$、$1\le V\le 1.4$。相隔 $j$ 个编号的跳至少相距 $j+1-V$，故两段分别至多容纳一枚和两枚。末段若命中两枚，则第六枚已达到 $Q$，迫使 $l\le5-Q$。首段的一枚必须严格低于 $R_1$，而它的下界是 $Q-4-V$。反过来，取 $l=5-Q$，把首跳放在 $Q-4-V$、中间五跳放在 $Q-4,\ldots,Q$、末跳放在 $Q+2-V$，只要 $V>Q-R_1-4$ 就能命中三枚。取 $y_i=i-1+0.1$、$i-1+0.2$ 或 $i-1+0.4$ 则分别给出零、一、二枚，三种摆法的振幅都是一。因此三枚恰在 $V>V_*=Q-R_1-4$ 时可达，原门的 $V_*\approx1.3561707655$。在等号处，闭门段 $[R_1,Q)$ 的质量至少是 $Q-R_1-V_*=4$，这里用的是两端的左极限。若允许质量可分，在四段分别按 $dM$ 均匀放入 $0,1,4,2$ 就能取等，给出命中质量三，整数计数却至多是二。

   若两个内边界的质量标定误差各至多为 $\varepsilon$，且误差盒仍在上述范围内，名义阈值 $\widehat V_*$ 的误差至多为 $2\varepsilon$。两个边界可以向相反方向移动，故这个系数取到。$V\le\widehat V_*-2\varepsilon$ 时，每种标定都排除第三枚。$V>\widehat V_*+2\varepsilon$ 时，每种标定都允许三枚。误差盒内的可达性描述自由安置的整数谱，实际零点还需要该窗的独立 $D,V$ 证据。

   **三次命中的逆平方读数（手工推导，`ARGUED`）。** 在同一窗口取 $V_*<V\le7/5$ 并给定三次命中。以 $\gamma^{-2}$ 为权，仅在该窗的入选谱上归一。取闭门段内部的高度 $t_0$，则 $T/\gamma$ 在 $T/t_0$ 处的累计概率等于后段两枚的权重占比。令 $w(y)=t(y)^{-2}$，其中 $t(y)$ 反解质量坐标，并写 $P(u,v,w_0)=(w(v)+w(w_0))/(w(u)+w(v)+w(w_0))$。所有可能读数恰为

   $$
   [P(Q-4-V,Q,B),\ P(R_1,Q,Q+2-V)).
   $$

   为看出带的位置如何约束这个读数，令 $z=-l$。第六枚在后段给出 $z\ge Q-5$。此时第二枚已超过 $R_1$，故早段命中是第一枚，且 $z<V+R_1-1$。在端点盒内，三个命中可独立取于 $[1+z-V,R_1)$、$[Q,5+z]$、$[7+z-V,B]$。其余四枚取 $y_i=i-1+z$ 即在闭门段内。固定 $z$ 时，概率下端是 $P(1+z-V,5+z,B)$，上确界是 $P(R_1,Q,7+z-V)$。后者随 $z$ 下降。前者随 $z$ 上升，因为 $-(\log w)'=2/(t M'(t))$ 随高度下降，早段权重的相对衰减快于后段权重之和。两端因此都在 $z=Q-5$ 计算。第一枚可趋近 $R_1$，其严格排除使右端只能逼近。该带内连续移动命中点可取遍中间的读数。

   取原门、$V=7/5$、$t_0=110$，两端分别约为 $0.6147208951$ 和 $0.6154097579$。只知同样的逐段重数时，两端为 $P(S,B,B)$ 和 $P(R_1,Q,Q)$，分别约为 $0.6067075652$ 和 $0.6179931777$。全谱振幅将所容许的概率区间缩到原来宽度的 $6.11\%$ 以下。窗内归一化与三次命中是此读数的条件。

   整窗的两点律也有一个逐零点的对应量。把正零点纵坐标按重数排序，令 $K(X)$ 数右端点在 $(X,2X]$ 中的相邻对里标签不同的对数。沿用原来的四相位，写 $\omega=(\theta_{724}-\theta_{244},\theta_{804}-\theta_{244},\theta_{12})$、$d=\theta_{200}/(2\pi)$ 及 $F=\sin^2p\sin^2q|\sin v|$。令 $\mu_3$ 为三个周期 $\pi$ 的底相上的归一化哈尔测度。实高度的门边界穿越率给出下面的无条件极限（`ARGUED`）。

   $$
   \frac{K(X)}{X}\longrightarrow
   \Phi=d+\int_{(\mathbb R/\pi\mathbb Z)^3}|\omega\cdot\nabla F(z)-d|\,d\mu_3(z).
   $$

   对几乎每个起相，连续门的变差计入第四相位接缝和阈值图面的每一次横截。沿第四圆先积分，接缝贡献 $d$，图面贡献阈值相对第四相位的速度绝对值。相切、端点触边和边界重合的起相为零测。变差在每单位高度内一致有界。切开接缝和折线后，阈值交点来自一族紧参数的解析函数，其中有界三角项和非零斜率的线性项保证任一极限函数不恒为零。实高度的外尔平均给出每单位高度的连续变差极限 $\Phi$，也就给出离散换标率的上界。

   为得下界，用前一枚全谱零点的标签填满相邻零点间隙。对任意固定短宽，藤井均方界使无零点的窗口比例趋零。其余高度处，标签只有在短窗碰到门边界时才可能填错，所占比例随短宽趋零。将两条标签曲线在固定滞后下的失配积分取极限，每次离散换标最多贡献一个滞后长度。把滞后缩到零，第四圆上两条半开弧的平均失配长度除以滞后恰趋于 $\Phi$，给出反向界。

   所以相邻全谱对的换标比例渐近于 $2\pi\Phi/\log X$。命中段的起点和终点交替出现，块内每段平均含 $(\rho_{\max}/(\pi\Phi)+o(1))\log X$ 枚纵坐标。

   **跨第四钟接缝后回到首枚零点的标签（手工推导，`ARGUED`）。** 让起点 $t$ 在 $[X,2X]$ 上均匀取样，在 $(t,t+h]$ 内按重数读全谱正零点。把门的开、关记为 $1,0$。只数首末零点严格分居同一次第四相位重置两侧、首末同标而中间有反标的窗。按共同的首末标签 $j$ 记概率 $R_j(X,h)$。由[临界线定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)，这里的零点是 $1/2+i\gamma$。固定 $\kappa>0$ 和 $0<\alpha<1$，取 $h=\kappa(\log X)^{-\alpha}$，则

   $$
   \begin{aligned}
   R_1(X,h)&=\frac{8\sqrt{2}}{15\pi^2}(dh)^{5/2}+o(h^{5/2}),\\
   R_0(X,h)&=\frac{4\Gamma(1/4)}{3\pi^{5/2}\Gamma(3/4)}(dh)^{3/2}
       \left[\log\frac{1}{dh}+4\log 2-\frac{\pi}{2}+\frac83\right]+o(h^{3/2}).
   \end{aligned}
   $$

   在重置前读到 $1$ 要求门槛接近峰值。令 $b$ 为重置处的三相，$w$ 为从窗左端到重置的距离。记 $D=1-F$。重置左边距离 $r$ 处开门，当且仅当 $D(b-r\omega)<dr$。靠近峰值时，沿轨道的 $D$ 导数为 $O(\sqrt D)$。所以短窗里只出现一次从开到关的穿越，重置后则一直开。连续高度的回返条件是 $D(b-w\omega)<dw$。起相的哈尔元为 $d\,dw\,d\mu_3(b)$，平移 $b$ 后给出 $\int(dh-D)_+\,d\mu_3$。在峰值附近，$D$ 的二次项为 $x^2+y^2+z^2/2$。半径 $\sqrt u$ 的对应椭球给出小值体积 $4\sqrt{2}\,u^{3/2}/(3\pi^2)+O(u^{5/2})$，积分即得第一式。

   回到 $0$ 的窗在重置后又关门，连续条件改为 $F(b+(h-w)\omega)\le d(h-w)$，相应的积分为 $\int(dh-F)_+\,d\mu_3$。变量 $-\log\sin^2p$ 的密度为 $e^{-u/2}(1-e^{-u})^{-1/2}/\pi$。两个同分布变量卷积后，去掉 $e^{-u/2}/\pi^2$ 的因子，余下 $u+4\log 2+o(1)$。第三个变量 $-\log|\sin v|$ 乘指数权 $e^{u/2}$ 后总质量为 $\Gamma(1/4)/(\sqrt\pi\,\Gamma(3/4))$，归一化均值为 $\pi/2$。余下积分使用权 $(1-e^{-u})e^{-u/2}$，其质量和均值分别为 $4/3$ 和 $8/3$，给出第二式的常数。

   从连续高度转到零点时，三个标签段的内部都长于 $s=A\log\log X/\log X$ 就足以读出回返，取固定的 $A$ 足够大。全谱辐角的移位高阶矩使碰到更长零点间隙的起点比例为 $O((1+h/s)(\log X)^{-8})$。实高度上的相位掩膜可用费耶尔斜坡夹逼。原弧代数相位的对数线性型下界控制模态误差，带宽取 $\lceil(\log X)^{18}\rceil$ 时转移余项为 $O((\log X)^{-6})$。靠峰值的一支中，太短的中段要求重置附近的亏量为 $O(s)$，代价 $O(hs^{3/2})$。太短的两端段落各只削去宽 $O(s)$ 的起相，代价 $O(sh^{3/2})$。低端用 $F\le u$ 的体积 $O(\sqrt u\log(2/u))$ 控制短段，两端的损失为 $O(s\sqrt h\log(2/h))$，中段为 $O(h\sqrt s\log(2/s))$。另舍去面积 $O(h^2)$ 的图面相切和绝对正弦折点带。所有低端损失合为 $o(h^{3/2})$，所以对数首项和次项的常数都保留下来。若只记窗内是否混合，再减去首末异标的指标，得到的是合并回返率，其主项来自回到 $0$。 [对数线性型下界](https://geodesic.mathdoc.fr/item/JRAM_1993__442_153550/) · [移位矩，定理 5 与推论 1–2](https://arxiv.org/pdf/2010.10675v1#page=8) · [跨重置回返与抽样余项](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7334490685)

   **有限高度的换标误差（手工推导，`ARGUED`）。** 令 $C(X)$ 为同一门在 $[X,2X]$ 的点态总变差，$L=\log X$。在一个完整零点间隙内，若开门 $A$ 次、关门 $B$ 次，两端只保留净变化 $A-B$。因此连续变差 $V=A+B$ 与抽样变差 $|A-B|$ 相差 $2\lfloor V/2\rfloor$。实际零点也会漏掉这样的成对变化。第 $20$ 和 $21$ 枚正零点约在 $77.144840069$ 和 $79.337375020$。原门在两枚之间的 $77.724901743\ldots$ 处打开，在 $78.658029067\ldots$ 处关闭，两枚零点都读到关门（区间复算，`CERT`）。[临界线定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [有限链端点相消](https://github.com/the-omega-institute/trureturing-books/blob/011a1e698ad337aa947a7c74e7ced2d57e49e667/books/omega-math/zh/ch09-telescoping-stokes-and-arc-manifold.md#L86-L93) · [零点对照表](https://github.com/the-omega-institute/trureturing-books/blob/011a1e698ad337aa947a7c74e7ced2d57e49e667/books/omega-unification/films/two-quaternion-clocks/data/zeros.json)

   取 $0<h<1/2$ 且令 $hL\to\infty$。有漏计且长度至多 $h$ 的每个间隙，都给出至少长 $h$ 的起点带，使宽 $2h$ 的窗含有两次变差。窗内各间隙分得的变差和一致有界。用上文短窗的接缝、折点与临界根管估计，这部分损失除以 $X$ 为 $O(\sqrt h\log(2/h)+X^{-\delta}/h)$，其中 $\delta>0$。把宽 $h$ 的连续窗变差换成窗首尾标签差时，也只有遇到至少两次变差的窗才会出错。首尾差的边界在原门边界与其平移的并中，故同一带限近似适用。Haar 平均窗变差为 $h\Phi$，于是 $|C(X)/X-\Phi|$ 受同一个界控制，另加块端误差 $O(X^{-1})$。

   长度 $g>h$ 的间隙至少给长 $g/2$ 的空窗起点带，空窗宽 $h/2$。这些带互不重叠，而间隙上至多有 $O(g/h)$ 次变差。黎曼–冯·曼戈尔特主项在空窗上的增量量级为 $hL$，所以用上文的 Tsang 四阶矩，空窗比例为 $O(\log^2(2+hL)/(hL)^4)$。长间隙损失除以 $X$ 至多再乘 $O(1/h)$。块端截断的间隙长度一致有界，只贡献 $O(1)$ 次变差。平衡两类误差，取 $h=L^{-8/11}(\log L)^{2/11}$，得到

   $$
   \left|\frac{K(X)}{X}-\Phi\right|
   \ll L^{-4/11}(\log L)^{12/11}.
   $$

   用二阶增量矩时同法给出 $O(L^{-2/7}\log L)$。换标率控制相邻全谱标签的变化次数。下文固定起点的命中数还取决于零点在各开门段中累积的质量。

   **命中段的长度分布（手工推导，`ARGUED`）。** 在 $(X,2X]$ 内把连续命中的零点归为一段，按解析重数计段内零点，再除以 $m_X=\log X/(2\pi)$，把枚数换成高度长度。每段取等权。由经典 RH [@thm-ou-ch03-imported-rh]，每枚正非平凡零点写成 $1/2+i\gamma$，用同一纵坐标 $\gamma$ 读四相位。归一化后的段长分布在一阶 Wasserstein 距离中趋于连续门的段长律 $\nu_+$。它无原子，支撑在 $[0,1/d]$。取归一化 Haar 初相，让 $J(h)$ 表示其后宽度 $h$ 的窗口始终开门的概率，则

   $$
   J(h)=\frac{\Phi}{2}\int(\ell-h)_+\,d\nu_+(\ell),\qquad
   \nu_+((h,\infty))=-\frac{2}{\Phi}J'_+(h).
   $$

   长为 $\ell$ 的开门段给整窗保留 $(\ell-h)_+$ 的可用起点长度。实高度的外尔平均把这些长度送到 $J(h)$。连续开段的起始速率为 $\Phi/2$，其中接缝给出速率 $d$，图面给出密度 $(\omega\cdot\nabla F-d)_+\,d\mu_3$。每个第四相位周的接缝前都有关门段，除去 Haar 零测的退化初相。指定正段长 $h$ 后，接缝开门和图面开门分别要求 $F(z+h\omega)=dh$ 和 $F(z+h\omega)-F(z)=dh$。分开绝对正弦的正负支，两式的左侧都是在整圈上均值为零的三角多项式，故取固定正值 $dh$ 的集合为零测。零点计数的两个端点余项给出一致误差 $O(1/\log\log X)$，用来比较每个连续开段的长度和其中的归一化零点数。空段可以丢失，彼此之间没有闭标零点的开段可以合并。连续和离散的开段数除以 $X$ 都趋于 $\Phi/2$，故丢失和合并的段数合计为 $o(X)$。先配对同一开段的长度与计数，再搬移这部分段的权重，即得上述收敛。[辐角界，定理 2](https://arxiv.org/pdf/1309.1526#page=2)


   **固定起点的计数误差（手工推导，`ARGUED`）。** 固定高度窗 $(T,U]$，其中 $U>T>2\pi$，令 $w$ 为同一严格门的指示值。设 $\nu$ 为 $[0,\infty)$ 上的局部有限非负测度，记右连续累计 $N(t)=\nu((0,t])$、平滑主项 $M(t)=t(\log(t/(2\pi))-1)/(2\pi)$、余项 $R=N-M$ 和命中质量 $A=\int_{(T,U]}w\,d\nu$。在 $[T,U]$ 上以 $\sup R-\inf R$ 定义振幅。对实际零点，$\nu$ 在各纵坐标处按重数取质量，$A$ 就是窗内命中数。

   把窗切成门值恒定的开区间和切点单点，再合并相邻同值部分。$T$ 处若有原子，其质量已计入 $N(T)$。$U$ 按严格门的实际取值归属。第四相位的接缝和 $\sin v$ 的零点都只有有限个。两者之间的门差延拓为有界三角多项式与斜率非零的仿射函数之差，所以在各段闭包上只有有限个零点。依次记开门段的 $dM$ 质量为 $B_i$，相邻开门段之间的闭门质量为 $G_i$。令 $B=\sum_i B_i$。若存在开门部分，振幅至多为 $V$ 时有
   $$
   -\sum_i\min(V,B_i)\ \le\ A-B\ \le\ V+\sum_i\min(V,G_i).
   $$
   全闭窗有 $A=B=0$。

   开区间 $(l,r)$ 的误差为 $R(r-)-R(l)$，单点 $\{r\}$ 的误差为 $R(r)-R(r-)$。平滑质量为 $m$ 的一段，其误差至少为 $-\min(V,m)$。把开门段的下界相加即得左端。从首开门段的起点加到末开门段的终点，所有差分之和至多为 $V$，再扣掉中间闭门段的差分即得右端。[《OMEGA 数学》§9.2 的有限链端点相消](https://github.com/the-omega-institute/trureturing-books/blob/63b2830684ed07264178e1beab4b2780988f3851/books/omega-math/zh/ch09-telescoping-stokes-and-arc-manifold.md#L86-L93)

   两端都可在上述非负测度模型中达到。将余项状态限制在 $[0,V]$，窗前累计提供一个共同加法常数。为取下界，使每个开门段从 $V$ 尽量下降，再由闭门间隔升回 $V$。为取上界，使首开门段从 $0$ 升至 $V$，随后让闭门间隔尽量下降，由下一开门段升回 $V$。窗首尾其余部分可保持相邻状态。若一段的平滑质量为 $m>0$、状态变化为 $\delta$，用 $(1+\delta/m)dM$ 实现，段内单点可取零质量。若 $m=0$，在该单点放非负质量 $\delta$。

   若振幅要求恰为 $V$，只有全开且 $B<V$ 时下端改变，此时最小误差为 $V-B$。全开时任意正向差 $R(t)-R(s)$ 都在 $[-B,A]$ 内，所以 $V>B$ 强制 $A\ge V$。仅在 $U$ 放质量 $V$ 即达到此界，余项相对初值的下确界为 $-B$，上确界为 $V-B$。再添 $\lambda\,dM$（$0\le\lambda\le1$），振幅仍为 $V$，误差恰好遍历 $[V-B,V]$。若有闭门部分，可在首个闭门段从 $0$ 升至 $V$，令其前的开门段以最大下降量降到 $0$，其后的开门段继续从 $V$ 作最大下降。若全开且 $V\le B$，原下界构造的下降量就是 $V$。只要有开门部分，原上界构造的极差已经是 $V$，首开门段为单点时也可用一次跳跃实现。全闭窗可用增加密度实现任意振幅。

   在平滑质量坐标 $y\in(0,2]$ 中比较两种门型。取 $V=3$，只在 $y=2$ 放质量 $3$。全开时误差为 $1$，只在右端点闭门时误差为 $-2$。这些取等构造允许实权和可选的原子位置。对实际零点，相同不等式可用已知的全谱振幅约束逐窗计数。

3. **二十二个频率全额装配 $G = \mathrm{U}(1)\times\mathrm{SU}(2)\times\mathrm{SU}(3)$**：$22$ 个球壳独立频率丝毫不浪费——先拨出 $4$ 个角给上述弱双钟 $(U, V)$ 与挑选门槛 $u$；再拨出 $\theta_{32}, \theta_{52}$ 给出两枚独立 $\mathrm{U}(1)$ 相位；余下恰好 **$16$ 个原弧频率**（平方弦长 $56, 68, 72, 152, 172, 216, 224, 244, 292, 296, 372, 392, 504, 512, 544, 632$）均分为两组各 $8$ 个角，每组经“概率单纯形 $(1-\sqrt{1-s}, \sqrt{1-s}\,t, \sqrt{1-s}(1-t))$ $\to$ $\mathbb{C}^3$ 单位球面 $S^5$ 均匀列向量 $v$ $\to$ 共轭叉积补全 $S(v) \in \mathrm{SU}(3)$ $\to$ 右乘稳定子 $\operatorname{diag}(1, H)$（$H \in \mathrm{SU}(2)$ 哈尔分布）”生成一枚完整的 $\mathrm{SU}(3)$ 哈尔随机矩阵！于是对任意连续同时共轭不变函数 $F : G^2 \to \mathbb{C}$（及任意有限中心商，如标准模型商群 $G/\mathbb{Z}_6$），沿**同一批密度 $1/(2\pi)$ 的正黎曼零点**，无权算术平均精确收敛至 $\int_{G^2} F(g, h)\,dg\,dh$。
4. **奇数中心扭曲的二维 $\mathrm{SU}(2)$ 热核权重**：借助 [@thm-ou-ch02-schur-orthogonality] 给出 $\int \chi_n(UVU^{-1}V^{-1})\,dU\,dV = 1/(n+1)$，二维环面单格奇扭曲热核 $K_t(-[U, V])$（其中 $K_t(g) = \sum_{n\ge 0}(n+1)e^{-n(n+2)t}\chi_n(g)$）的配分函数与单位元峰值为

   $$
   Z_-(t) = \sum_{n \ge 0} (-1)^n e^{-n(n+2)t}, \qquad K_t(I) = \sum_{n \ge 0} (n + 1)^2 e^{-n(n+2)t}.
   $$

   直接把挑选门槛改为 $u < w K_t(-[U, V]) / (2\pi K_t(I))$，便获得该相互作用规范分布的无权零点采样，其最大可达相对密度为 $Z_-(t) / (2\pi K_t(I))$，并在 $t \downarrow 0$ 时按泊松求和渐近于 $(t/\pi)^{3/2}$（`ARGUED / CERT`）：

| 无量纲热时间 $t$ | 奇扭曲配分积分 $Z_-(t)$ | 可达最大零点相对密度 $Z_-(t)/(2\pi K_t(I))$ |
| :---: | :---: | :---: |
| $1/4$ | $0.64177727725\ldots$ | $0.02244015826\ldots$ |
| $1$ | $0.95054808840\ldots$ | $0.12584254589\ldots$ |
| $2$ | $0.99752136036\ldots$ | $0.15720164049\ldots$ |

这里的 $1/(2\pi)$ 是截止高度趋于无穷时的相对密度。取上确界距离时，距接受域边界 $r$ 以内的体积至多是 $(6+16/\pi)r$，且当 $r$ 趋零时这个系数取到极限。沿垂直方向看，每条非退化截面只有一段弧。若四个坐标的 Fourier 次数都至多为 $K$，阈值图面的陡坡还会增加水平方向的跳点。对逐点上、下夹逼，$K$ 乘以每侧平均误差的下极限均大于 $1.73005$。[附录 C.2](appendix-c.md#带限夹逼和求和常数)

固定门的计数还有一项可以精确分离。将第四相位的原点平移 $\tau\in[0,1)$，用 $\{u+\tau\}<F(p,q,v)$ 筛选。记高度 $T$ 以内按重数计的命中数为 $A_\tau(T)$，全谱计数为 $N(T)$。每枚零点允许的平移形成一条长为 $F=\sin^2p\sin^2q\,|\sin v|$ 的半开弧，所以 $\int_0^1 A_\tau(T)\,d\tau=\sum_{0<\gamma\le T}F(p,q,v)$。这一平均计数无条件满足

$$
\int_0^1 A_\tau(T)\,d\tau=\frac{N(T)}{2\pi}+o(T).
$$

对 $|\sin v|$，以 $e^{2iv}$ 为基、次数不超过 $n$ 的最优单侧夹逼均值误差分别为 $\frac{2}{\pi}-\frac1m\cot\frac{\pi}{2m}$ 与 $\frac1m\csc\frac{\pi}{2m}-\frac{2}{\pi}$，其中 $m=n+1$。在均匀网格及其半步平移上作 Hermite 插值可得两侧夹逼，网格求积的精确性给出最优性。两个平方正弦各贡献三个模态，频率落在九列 $2(ia+jb+k\theta_{12})$ 上，其中 $a=\theta_{724}-\theta_{244}$、$b=\theta_{804}-\theta_{244}$、$i,j\in\{-1,0,1\}$。在零点计数中，作用于由 $i$ 与四个原生弧相位生成的 $32$ 次域上的自包含 Gelfond–Hermite–Vandermonde 下界控制这九列近素幂项各自的前 $O(\log\log T)$ 个模态，尾项由指数衰减控制。平方 Fejér 核夹逼的二阶导数集中在尖点附近。一致兰道估计控制刻画这种集中的非负三角多项式在零点上的总和，从而经 [@thm-ou-ch07-zeta-density-transfer] 可用同高反射整体转移夹逼和。取 $n\asymp\log T/\log\log T$ 且带宽常数足够小，相位平均的无条件误差为 $O(T(\log\log T)^2/\log T)$。固定相位原点的计数还涉及第四相位的非零模态。 [#3679](https://github.com/the-omega-institute/trureturing-books/issues/3679#issuecomment-7258772530)

`MODEL` 第四相位的平均保留了每枚零点的接受弧长。若允许给一些相位更多的权重，读数能偏离整圈平均多少？固定同一高度截止 $T$，记 $f(\tau)=A_\tau(T)-\int_0^1 A_x(T)\,dx$。以积分为一的非负圆周密度 $w$ 曝光，限制它的圆周总变差至多为 $V$，并令 $E(V)=\sup_w|\int wf|$。由经典 RH 的临界线结论，实际样本的谱位置为 $1/2+i\gamma$，仍按解析重数计。本节的有限预算计算只需这些样本给出的半开接受弧。[@thm-ou-ch03-imported-rh]

置 $P(y)=\int_0^y f$、$D=\max P-\min P$、$H=\|f\|_\infty$，其中范数取本质上确界。若 $H>0$，记 $\ell_*$ 为连接 $P$ 的最小值点与最大值点的最短圆弧长度，$L_*$ 为 $f=H$ 或 $f=-H$ 的最长同号常值弧长。则 $E(V)\le\min(VD/2,H)$。第一条界恰在 $0\le V\le 2/\ell_*$ 取得，第二条界恰在 $V\ge 2/L_*$ 取得。若 $H=0$，偏差恒为零。（手工推导，ARGUED）

在 $f$ 的每个常值格用 $w$ 的格均值代替它。这样保持质量与读数，且由逐格取点再平均，圆周变差不会增加。逐层分解格均值，整圈层给常数，其余每条端点弧 $I$ 的系数 $a_I\ge0$ 消耗 $a_I|I|$ 的质量和 $2a_I$ 的变差。于是精确优化是最大化 $|\sum_I a_I\int_I f|$，约束为 $\sum_I a_I|I|\le1$ 与 $\sum_I a_I\le V/2$。每个可行解可用这些弧指示的加权和加均匀背景实现。分别取正负号求极值，两个线性约束使极点至多使用两条弧。每条弧的积分绝对值至多为 $D$，要使总偏差达到 $VD/2$，正权弧须同号且各自把 $P$ 的两极值连起来。要达到 $H$，密度须集中在同号极值平台上。取最短极值连弧或最长同号平台分别实现两条界。

`MODEL` 两条曝光弧能比一条读出更大的偏差吗？先给每枚合成样本指定接受弧。对圆周弧 $[a,a+\ell)$（$0<\ell<1$），取 $p=q=\pi/2$、$v=\arcsin\ell$、$u=-a\pmod 1$。代入严格门 $\{u+\tau\}<F(p,q,v)$，左端通过，右端排除。给三枚样本指定 $[0,1/9)$，另两枚指定 $[1/3,2/3)$。这里的相位可逐样本选定。对实际零点，固定频率后，四相位均由同一纵坐标 $\gamma$ 给出。[@def-ou-ch02-dual-clocks]\
（`ARGUED`）整圈平均为 $1$。中心化后的 $f$ 在以 $0,1/9,1/3,2/3$ 为起点的四格上依次为 $2,-1,1,-1$。每个正值段对 $f-1/2$ 的积分均为 $1/6$。与两个正值段均有正长交叠的弧至少经过长 $2/9$ 的负值间隔，对 $f-1/2$ 的负贡献绝对值至少为 $1/3$，故任意弧都满足 $\int_I(f-1/2)\le1/6$。由质量和变差两条预算，在 $V=9$ 时有 $\int wf\le1/2+(9/2)(1/6)=5/4$。在两段正值弧上各用系数 $9/4$ 正好达到上界。下界 $-1$ 由 $f\ge-1$ 给出，在 $[2/3,1)$ 上用密度 $3$ 达到。若只用一弧 $I$ 加均匀背景，偏差为 $a_I\int_I f$，其中 $a_I\le\min(9/2,1/|I|)$。弧只遇到一个正值段时，其积分至多为 $\max(2/9,|I|)$。弧遇到两个正值段时，负值间隔使其积分至多为 $|I|$。因此单窗最大绝对偏差为 $1$，在 $[0,1/9)$ 上取系数 $9/2$、背景密度取 $1/2$ 便达到正向上界。[五弧算例，严格分离单窗口](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7338312582)

相位制备若有偏差，可以用接受弧的端点位移控制最坏读数。若匹配好的两份计数曲线为 $A,A'$，同向提升下的端点移动总量为 $\delta$，则 $\|A-A'\|_1\le\delta$。圆周变差至少是密度振幅的两倍，故 $\|w-1\|_\infty\le V/2$。对中心化读数使用同一密度，两份最坏偏差相差至多 $V\delta/2$。

**只平均一段相位弧（手工推导，`ARGUED`）。** 取弧心 $\tau$ 和弧宽 $0<\ell\le1$，令 $B_{\tau,\ell}(T)=\ell^{-1}\int_{-\ell/2}^{\ell/2} A_{\tau+s}(T)\,ds$，并令 $B_{\tau,0}(T)=A_\tau(T)$。由临界线定理 [@thm-ou-ch03-imported-rh]，对所有弧心与 $0\le\ell\le1$，充分大 $T$ 时有同一个误差界

$$
\left|B_{\tau,\ell}(T)-\frac{N(T)}{2\pi}\right|
=O\!\left(\frac{T}{1+\ell\log T}\right).
$$

短弧读数是相位窗与接受弧的交长除以 $\ell$。在四相位环面上，用带宽 $n\asymp\log T$ 的偶 Jackson 核逼近这个读数。远离接缝、阈值折线和可能交换的弧端点，偶核使一阶误差抵消。靠近这些折面时，管内零点数至多为 $O(N(T)(r+n^{-1}))$，其中 $r$ 是最大圆周距离。兰道公式和代数对数线性型的下界统一控制这条管和读数所用的非零模态。于是硬门的逼近误差为 $O(N(T)/n)$，弧平均的误差还可用 $O(N(T)/(\ell n^2))$ 控制。两者取小即得上式。比如 $\ell=(\log T)^{-1/2}$ 给 $O(T/\sqrt{\log T})$。这个界在固定原点的硬门处仍为 $O(T)$。在奇数 $n_0$ 点等距的合成网格上，半圈阈值的计数偏差虽消去第一至第 $n_0-1$ 阶，宽 $1/(2n_0)$ 的弧平均仍可达到硬门的最大偏差 $1/2$。[增长频带估计、边界管证明与复算](https://github.com/the-omega-institute/trureturing-books/issues/1637)

若用单位质量的 $K$ 阶费耶尔核作带限卷积，平移平均照旧，读数只含 $|m|\le K$ 的第四相位模态。取合成相位 $p=\pi/4$、$q=\pi/3$、$v=\pi/2$，门槛为 $3/8$。令两组第四相位分别为 $1/16+j/4$ 和 $3/16+j/4$，其中 $j=0,1,2,3$。在 $\tau=0$ 处，直接计数分别为 $2$ 和 $1$。两组四等分网格都抵消了第一至第三阶模态，所以三阶平滑在每个平移量下都给出 $4\cdot(3/8)=3/2$。

到四阶时，单弧的第四傅里叶系数为 $\int_0^{3/8}e^{-8\pi it}\,dt=1/(4\pi i)$，费耶尔核将它乘以 $1/5$。两组网格的第四阶指数和分别为 $4i$ 和 $-4i$，所以两条读数曲线是 $3/2+(2/(5\pi))\cos(8\pi\tau)$ 和 $3/2-(2/(5\pi))\cos(8\pi\tau)$。[相位平滑的推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7262566752)

同样的有限频带歧义也出现在原四角门（手工推导，`ARGUED`）。取三个底角独立服从周期为 $\pi$ 的均匀分布，第四相位等权取 $j/m+\sigma$，$0\le j<m$。对任意网格平移 $\sigma$，所有逐坐标次数小于 $m$ 的非恒定 Fourier 矩都为零。固定读数原点，以 $s=\{m\sigma\}$、$R_m=\{mF\}$ 记圈内位置和门槛的小数部分。每个底相上有 $\lfloor mF\rfloor+\mathbf1_{s<R_m}$ 个格点通过严格门，故命中比例减去 Haar 质量为
$$
\frac{\Pr(R_m>s)-\mathbb E R_m}{m}.
$$
固定另两个底角时，$\sin^2 p$ 具有反正弦密度，所以门槛 $F$ 具有绝对连续分布。于是 $\sigma=0$ 与从左侧逼近该平移时的读数差趋于 $1/m$。任何只用上述精确矩估计原点命中比例的规则，对这类概率样本的最坏绝对误差至少为 $1/(2m)$。

随 $m$ 增大，$R_m$ 的分布函数一致趋于均匀分布。把 $F$ 的密度用分段常数在 $L^1$ 中逼近即可看到这一点。每个完整的 $1/m$ 格给出恰好均匀的小数部分，每个常值段至多留下两个残格。因而上式沿 $s$ 一致为 $(1/2-s+o(1))/m$。对长 $\ell>0$ 圈的弧作平均，完整的 $1/m$ 周期相消。令 $r=\{m\ell\}$，余下积分取绝对值后随弧起点的最大值为 $\bigl(r(1-r)/2+o(1)\min(r,1-r)\bigr)/(m^2\ell)$。其中 $r(1-r)/2$ 是从 $0$ 到 $r$ 积分 $1/2-s$ 所得。这个模型同时产生按 $1/m$ 的二阶衰减的固定宽度弧平均误差和按一阶衰减的硬门误差。将这项下界转移到实际零点，还须控制四个相位沿同一高度轨道靠近门界的方式。

**在同一高度窗分辨硬计数（手工推导）。** 对各含至多 $N$ 枚样本的两批，记半开接受弧的计数差为 $f$，重数按重复弧计。若两批前三阶读数相同，四点算例表明原点仍可能相差一。一般地，$f$ 的圆周总变差至多 $4N$。略过零段后，每次从正组过渡到负组或反向过渡都消耗至少两单位变差。若有 $2r$ 次变号，就在每处变号或相邻异号间的零段选根 $s_j$，将 $\prod_j\sin(\pi(\tau-s_j))$ 的整体符号定到与 $f$ 一致。这就是 Sturm–Hurwitz 的变号检验。该多项式仅含 $-r$ 至 $r$ 阶，故匹配至第 $N$ 阶（含均值）迫使 $f=0$。只匹配到第 $N-1$ 阶时，若 $f\ne0$ 则必须有 $r=N$，每个非零格值只能是 $\pm1$。[变号论证，Eremenko–Novikov §1](https://arxiv.org/pdf/math/0301060#page=1)

当端点离读数原点至少 $\delta$ 圈且 $f(0)\ne0$，同一试函数在中心长度 $\delta$ 的弧上给出分离下界。若 $r<N$，积分至少为 $\delta^{2r+1}$。若 $r=N$，能放在离原点至少四分之一圈处的根给出一个模至少 $1/4$ 的因子。若所有可选根都在近半圈，变差已被变号耗尽，远半圈内便没有正长度零段，在对径点附近长 $1/4$ 圈的弧上积分至少为 $4^{-2N-1}$。同号差直接用均值。试函数的傅里叶系数绝对值之和至多为一，因此对 $0<\delta\le1/4$，$\max_{0\le k\le N}|\widehat f(k)|\ge\delta^{2N}/4$。

固定 $K\ge N$，令 $\delta=\delta(Y)\to0$ 且 $(\log Y)^2\delta^{10N-1}\to\infty$。无需以黎曼假设为前提，每个充分高的 $(Y,2Y]$ 中都能挑出两批各 $N$ 枚、互不相交的实际正零点纵坐标。它们在原点的硬计数相差一，端点裕量仍至少为 $\delta$，而 $K$ 阶费耶尔读数的最大差只有 $\delta^{2N}$ 阶。先将第二类切比雪夫多项式 $U_{2N-1}$ 的正负区间压成原点附近的交替短弧，给端点留出 $2\delta$ 的裕量。代入 $x=\cos\vartheta$ 后，$\operatorname{sgn}(\sin(2N\vartheta))$ 与次数低于 $2N$ 的正弦和正交，消去次数 $0$ 至 $2N-2$ 的矩。逐弧积分并展开指数，得到低模态差的 $\delta^{2N}$ 阶上界。[《OMEGA 数学》的切比雪夫递推](lean:D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev)

长度为 $\ell$ 的目标弧可把两钟角置于 $p=q=\pi/2$，并用 $v=\arcsin\ell$ 和第四角设置终点和起点。令 $\eta=\delta^{2N}/(4N)$。因为 $p,q$ 在平方正弦的峰顶，端点误差控制在 $\eta$ 内时，这两个角的盒宽可以取 $\sqrt{\eta/\delta}$ 阶，另两角取 $\eta$ 阶。盒内放一个用区间密度的六重卷积构造的非负光滑窗，其平均质量为 $\mu\asymp_N\eta^3/\delta$。在 $J\asymp\log Y$ 的频带内，兰道和的频率分离给出近素幂项的归一化界 $O(\sqrt{\mu}(1+\log J)^{3/2}/\log Y)$。Selberg 密度转移给出 $O_N(\eta^{-2}/(\log Y)^2)$，窗的频带外尾项为 $O_N((J\eta)^{-5})$，其余兰道项按高度的幂衰减。两端前缀相减后主项为 $\mu(N(2Y)-N(Y))$，归一化误差除以 $\mu$ 后趋于零，故每个目标盒有零点。两批各 $N$ 条弧，端点扰动造成的积分绝对误差合计至多 $\delta^{2N}$。这里用相位邻域的实际到访代替独立设相，所选两批可随高度变化。[一致兰道公式，引理 1](https://arxiv.org/pdf/1511.06814v2#page=5) · [指数尾的纵坐标转移](ch07-chiral-three-generations.md#thm-ou-ch07-zeta-density-transfer)

这一读出尺度适用于固定批量与固定频带。第 12.4 节已有固定原点的无条件 $O(T)$ 硬计数余项。若用这里的读出法推进到 $o(T)$，仍须控制全谱的端点距离、增长的带宽和近似读数的误差。[固定哈尔相位窗的显式计数余项](ch12-shared-arithmetic-clock.md#prob-ou-ch12-windowed-haar-rate)

这个四点例说明，少读一个谐波，确实可能差一次命中。更一般地，比较两批各至多 $N\ge1$ 枚的样本，将重数作为重复样本。对每枚样本，严格门把可接受的 $\tau$ 写成圆周上的右连续半开弧 $[-u,F-u)$，长度 $F=0$ 和 $F=1$ 分别表示空弧和整圈。记两组硬计数之差为 $f$。费耶尔核在 $|k|\le K$ 内的乘子 $1-|k|/(K+1)$ 均为正，所以精确的 $K$ 阶平滑读数相同，等价于这些复 Fourier 模态完全相同。

若两组读数在 $K=N-1$ 时相同，则每个相位都有 $|f|\le1$（手工推导，`ARGUED`）。每组总变差至多 $2N$，所以 $f$ 的圆周总变差至多 $4N$。均值相同意味着非零的 $f$ 必须兼有正负值。略去零值后沿圆周共有 $2r$ 个交替的同号组。在每对相邻组间取一处分界 $s_j$，则 $\prod_{j=1}^{2r}\sin(\pi(\tau-s_j))$ 是次数 $r$ 的三角多项式。取合适的整体符号后，它与 $f$ 的积分配对严格为正，因而消失的低阶模态强制 $r\ge N$。任从每组选一个值 $a_j$，循环变差至少为 $2\sum_j|a_j|\ge4r$。整数取值使这串不等式只能取等，所以任意非零值的绝对值都是一，半开弧的右连续约定也给出端点值。补入第 $N$ 阶时，同一变号论证要求 $r\ge N+1$，故两条硬计数全同。[Sturm–Hurwitz 变号论证，Eremenko 与 Novikov §1](https://arxiv.org/pdf/math/0301060#page=1) · [弧并集的辨识先例，Courtney 定理 1](https://nyjm.albany.edu/j/2010/16-11.html)

若整圈平均的绝对差 $\int_0^1|f(\tau)|\,d\tau$ 也达到一，差值恰在 $2N$ 段等长半开弧上交替取 $+1,-1$。此时 $f$ 处处取这两个值，而上面的取等给出 $r=N$，故取正的区域由 $N$ 条弧组成，弧长和为 $1/2$。以 $e^{-2\pi it}$ 编码正弧的入点和出点。消失的模态使两组端点的前 $N-1$ 个幂和相同，而总弧长使两组端点的乘积互为相反数。记每组的初等对称函数为 $e_j$。Newton 恒等式使两组的 $e_j$ 在 $1\le j<N$ 时相同，单位模恒等式 $e_{N-j}=e_N\overline{e_j}$ 又迫使这些共同系数全为零。两个端点多项式因此仅剩首项和常数项，对应两套相差半格的正 $N$ 边形。反过来，这种交替差值具有周期 $1/N$ 和零均值，确实消去前 $N-1$ 阶。上面的四点例在整圈取到此界。[用端点幂和重建圆弧，Diederichs 等 §2.1](https://link.springer.com/article/10.1007/s00605-022-01792-0)

**批量不等时的精确频带（手工推导，`ARGUED`）。** 比较同一相位原点下完整、精确的 $K$ 阶费耶尔曲线。对自由设置相位的两批未归一化计数，若批量分别至多为正整数 $A,B$，最小通用阶数是 $r=\lfloor(A+B)/2\rfloor$。若差值 $f$ 非零且低模相同，上述变号检验给出至少 $2(K+1)$ 个交替符号组。把最大绝对值纳入循环取样，其余组的绝对值至少为一，由 $2(A+B)$ 的变差预算得到 $\|f\|_\infty\le A+B-2K-1$。因此在 $K=r$ 时硬计数逐点相同。少一阶时，偶总量的锐界为一，奇总量为二。若一批为空，均值已经足够。

当 $A+B=2r$ 时，用 $2r$ 个等长半开格组成正负交替的方波。较小一批设为 $A\le r$，用一条弧覆盖前 $r-A+1$ 个正格及其间的负格，剩余正格各用一条弧。另一批覆盖每个负格，并对被长弧跨过的负格再各覆盖一次。这样恰用 $A,B$ 条弧。方波的周期为 $1/r$，均值为零，所以前 $r-1$ 阶都抵消。

当 $A+B=2r+1$ 时，令第一批至少有两枚，从批量 $A-1,B$ 的方波出发，将第一批的一个正格放在接缝之后。给第一批加一条居于该格中央、长度为 $1/(512r^2)$ 圈的弧。固定接缝，其余格端点各移动至多 $R=1/(256r^2)$ 圈，就能使均值及前 $r-1$ 阶仍精确抵消。在等距格上，端点导数是跳幅为 $\pm2$ 的离散傅里叶变换，去掉了固定端点及第 $r$ 阶。补回第 $r$ 阶使逆变换在固定端点为零，即可反解。用系数最大模和端点最大位移作范数，线性逆的范数至多为一。在半径 $R$ 内，端点积分扣去线性项后的 Lipschitz 常数不超过 $4\pi(r-1)(2r-1)R<1/8$。新弧的各模态至多为 $R/2$，因而迭代线性逆给出球内的唯一修正。以新弧的中点为共同读数原点，硬计数相差二。例如两条 $[0,1/3)$ 与一条 $[1/3,1)$ 的平均计数均为 $2/3$，在 $1/6$ 处相差二。

把每条目标弧的长度 $\ell$ 设为门槛 $F$，例如取 $p=q=\pi/2$ 与 $v=\arcsin\ell$，再用第四相位定位端点。固定批量和原点裕量时，本节的零点等分布允许在同一高处窗口选取实际零点子批任意逼近这些相位。若每个端点的移动不超过 $\eta$ 圈，且 $\eta$ 小于原点裕量，原点硬计数差保持，平滑曲线的上确界误差至多为 $2(K+1)(A+B)\eta$。精确锐界的构造属于自由相位类。

`OPEN` 取同一个相位原点，在上述批量限制下，能否找到两个由实际零点组成的子批，使所保留的带内模态完全相同，而硬门计数不同？[实际零点的近似界与精确匹配问题](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7339633668)

这个读出结论针对有限批次的精确模态，四点锐例的相位可独立设定。

**全谱硬计数与局部矩（手工推导，`ARGUED`）。** 在同一相位轨道上，即使保留真实全谱的累计计数到一枚零点以内，并保留每个固定频率的兰道首项，把少量真实纵标替换为模型纵标，就能使硬门计数改变线性阶。写 $d=\theta_{200}/(2\pi)$。在第四相位回零的接缝 $s=k/d$，用 $F(s)$ 简记沿轨道代入的门槛。取 $B=\log\log s$、$h=4/B$、$D=\sqrt h$、$n=\lfloor\sqrt{\log B}\rfloor$ 和 $W=2nD$。由 [@thm-ou-ch03-imported-rh] 和 Carneiro、Chandee 与 Milinovich 的辐角界，充分高处接缝附近每个长度为 $h$ 的开区间都有零点。其平滑计数增量为 $(2/\pi+o(1))\log s/B$，大于两端误差之和 $(1/2+o(1))\log s/B$。用左右极限便可按重数取点，且无需将端点计入。[计数公式与定理 2](https://arxiv.org/pdf/1309.1526v1#page=2)

三个底相在接缝处等分布，因为 [§1.2](ch01-behrend-shell-and-frequencies.md#sec-ou-1-2) 的五个原弧角之间没有非平凡的有理线性关系。若 $C$ 为沿高度的 $F$ 的 Lipschitz 常数，则除去 $o(T)$ 个接缝后，至 $T$ 的接缝均有 $1-F(s)>(C+d)W$。这是因为 $W\to0$，而 $F=1$ 的底相集合为零测。在这样的接缝上，$[s-W,s)$ 严格闭门。每个正接缝有 $F(s)>0$，所以接缝右侧留有严格开门的区间。

在 $(s-jD-h,s-jD)$ 各选一枚原零点 $x_j$，其中 $0\le j<n$。取严格开门的 $z\in(s,s+h)$，并令 $P_s(X)=\prod_{j=0}^{n-1}(X-(x_j-s))$。用 $P_s(X)-P_s(z-s)$ 的根加回 $s$ 替换这 $n$ 枚纵标。对 $j\ge1$，$P_s$ 在 $x_j-s\pm D/4$ 的两端异号，模均至少为 $(D/4)^n$。而 $|P_s(z-s)|\le2h(3nD)^{n-1}=o((D/4)^n)$，因为 $n\log(12n)=o(\log B)$。所以每个补偿根都留在各自旧纵标的闭门邻域。唯一的开门新根是 $z$。各对新旧纵标的区间彼此分离，故任意高度的累计计数差至多为一。多项式只变动常数项，Newton 恒等式给出零至 $n-1$ 次的中心幂和完全相同。

对 $e^{i\lambda t}$ 在 $s$ 作 Taylor 展开，完整块的差至多 $2n(|\lambda|W)^n/n!$。由于 $n\to\infty$ 且最终 $W\le B^{-1/3}$，对每个固定 $\lambda$ 和 $A>0$，全谱和的变化为 $O_{\lambda,A}(1+T/(\log\log T)^A)$。这里 $s\le\sqrt T$ 的块用累计差界和分部求和估计为 $O_\lambda(\sqrt T)$，其余完整块用 Taylor 余项，截止点至多截断一块。硬门差却是 $dT+o(T)$。在模型中新增的通过点在 $H$ 以上贡献逆平方质量 $d/H+o(1/H)$，由该硬计数差分部求和得到。这给出固定模态首项的分辨限制。若要进一步约束真实零点的硬门余项，仍需控制随高度增长的模态，或使用实际零点结构的其他信息。[固定频率兰道公式，引理 1](https://arxiv.org/pdf/1511.06814v2#page=5)

第 12.4 节已有固定原点的无条件 $O(T)$ 计数余项。若要用这里的读出法得到固定原点的 $o(T)$ 余项，仍须控制随高度增长的带宽及近似读数传给硬计数的误差。[固定哈尔相位窗的显式计数余项](ch12-shared-arithmetic-clock.md#prob-ou-ch12-windowed-haar-rate)

**两种窗宽的费耶尔方位读数（手工算例）。** 同样可以扫动相位原点来读出某一个谐波。令 $Y\ge 2^{96}$，在 $(Y,(1+a)Y]$ 内对正的 $\zeta$ 零点纵坐标按重数等权取样，其中 $a=1,\sqrt2$。另取圆周门 $[-\pi/6,\pi/6)$，分别用单位质量的二阶与三阶费耶尔核平滑。两路在同一窗内使用同一批零点，校准相对相位原点，并以 $\omega\gamma/d+\tau+\phi$ 入门，其中 $d=2,3$，$\omega=\log 2+2\pi/Y$，$\tau$ 是扫动的原点，$\phi$ 是待辨认的方位。

在 $\tau=2\pi j/(4d)$（$0\le j<4d$）取样，以 $i^{-j}$ 加权求平均，提取归一化计数的最高复系数 $C_{a,d}$。门在两路的最高系数分别为 $\alpha_2=\sqrt3/(12\pi)$ 和 $\alpha_3=1/(12\pi)$。若窗内计数为 $M_a$，重标后的读数为

$$
D_{a,d}=\frac{2\pi M_a}{Y\alpha_d}C_{a,d}=B_a e^{id\phi},
\qquad B_a=\frac{2\pi}{Y}\sum_{Y<\gamma\le(1+a)Y}e^{i\omega\gamma}.
$$

在这个失谐处，尖截断公式的主项正比于 $\int_1^{1+a}e^{2\pi iv}\,dv$。单位宽度的积分为零，宽度为 $\sqrt2$ 的积分模为 $\lvert\sin(\pi\sqrt2)\rvert/\pi>1/4$。将尖截断误差换为 $B_a$ 的尺度时，两项误差之和还要乘 $2\pi/(Y\sqrt{x})$，其中 $x=e^\omega$。由 $3/2<x<5/2$，附录 C.1 给出的误差界为 $14\cdot10^6[(5/2)\log^2(32Y)+4\log(8Y)]/Y<1/512$，所以 $|B_1|<1/512$ 而 $|B_{\sqrt2}|>1/10$。 [附录 C.1](appendix-c.md#尖截断的陆道和) · [冻结的窗积分模长公式](lean:D5/S3/Fourier/WindowDiffraction.window_fourier_amplitude)

取得两路最高复系数后，取 $\sum_a D_{a,3}\overline{D_{a,2}}$ 的单位复相位。每个窗内的乘积等于 $|B_a|^2 e^{i\phi}$，即使两路同乘一个单位复数也一样。先从 $\mathbf e_3$ 转到 $\mathbf e_1$，再绕 $\mathbf e_3$ 转到 $\mathbf e_2$，两次端点读数分别为 $1$ 和 $i$。若以端点为单位状态，已知记忆窗为 $\mathbf e_1$ 张成的直线，则两个端点的投影平方分别为 $1$ 和 $0$。 [双窗推导与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7266951999)

**未知权重下的三设置读数（ARGUED）。** 若共同谱权未知，提取最高复系数也需要付出设置代价。另在 $(Y,2Y]$ 内按重数计入正零点纵坐标，令 $z_\gamma=e^{i\gamma\log 2/6}$。两路以 $(\log 2)\gamma/d+t+\phi$ 入同一个宽为 $\pi/3$ 的中心门，仍用二阶与三阶费耶尔核平滑。记 $M_k=\langle w z_\gamma^k\rangle$，其中未知正权 $w$ 的均值为一，每次准备后在两路及所有设置中保持固定。令 $Q_d$ 为归一化计数，$U=Q_2-1/6$、$V=\sqrt3(Q_3-1/6)$，并记 $a_0=\alpha_2/9600$。

对方位 $\phi=0$，取 $M_6=i/9600$、$M_2=M_3=M_4=0$。对方位 $\phi=\pi/2$，另取 $M_6=-i/9600$、$M_2=-(1+i)/43200$、$M_3=M_4=0$。这些小矩可在充分高的同一真实零点窗上实现。具体地，令 $X$ 收集 $z_\gamma^k$ 的实部与虚部（$k=2,3,4,6$），均值与协方差分别为 $\mu$ 和 $S$。由附录 C.1，$\mu\to0$、$S\to I/2$。以 $m$ 表示所需实矩向量，取 $w=1+(X-\mu)^{\mathsf T}S^{-1}(m-\mu)$ 即可实现所需矩，且充分高时 $1/2\le w\le3/2$。

写 $z=e^{it}$，两种准备均有 $U=2a_0\operatorname{Re}(iz^2)$，而三阶读数分别为 $V_0=2a_0\operatorname{Re}(iz^3)$、$V_{\pi/2}=2a_0\operatorname{Re}(-z^3+(1-i)z)$。在 $t=0,\pi,\pi/2$ 三个设置下，两个方位的有序读数均为 $(0,0),(0,0),(0,2a_0)$。

改用接近等边三点的设置 $t_j=\Theta+2\pi j/3+s h_j$，其中 $\Theta$ 在准备完成后均匀抽取并记录，$s>0$。取 $h_0=0$，并令

$$
h_1=\frac29\cos\Theta-\frac{2}{3\sqrt3}\sin\Theta,\qquad
h_2=-\frac29\cos\Theta-\frac{2}{3\sqrt3}\sin\Theta.
$$

按循环下标令 $\lambda_j=\sin(t_{j+2}-t_{j+1})$，则 $\sum_j\lambda_j e^{it_j}=0$。组合读数

$$
R_s=\frac16\sum_j V(t_j)-\frac1{2s}\sum_j\lambda_j U(t_j)
$$

在上述两组准备中分别趋于 $0$ 与 $a_0(\sin3\Theta-\cos3\Theta)$。数值复算（NUM）取 $\Theta=0$、$s=0.01$ 时，两个残差除以 $a_0$ 后约为 $0$ 与 $-1.001267$。若每个原始归一化计数有至多 $\epsilon$ 的误差，残差中由此产生的误差至多为 $(3/(2s)+\sqrt3/2)\epsilon$。这一比较保留了两路各自的读数。减小 $s$ 使残差接近极限，同时会放大计数误差。[三设置的随机判决界、不可达到性证明与复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7268655064)

**用八组费耶尔设置比较两个方位（算例）。** 在任一非空窗 $(Y,2Y]$ 对正零点纵坐标按重数取样，令 $\theta=\gamma\log 2/6$。两次扫描共用同一份任意非负、均值为一的零点权重。沿用上面的二阶和三阶平滑门 $g_2,g_3$。一组设置 $(\alpha,\beta)$ 对同一纵坐标读出 $g_2(3\theta+\alpha+\phi)g_3(2\theta+\beta+\phi)$。若把这个乘积读作两门同时通过的概率，须假设给定纵坐标与设置时两门独立。用表中的八组设置定位一份加权扫描，$\alpha,\beta$ 以弧度计，$p$ 为设置权重。精确设置和归一化权重逐坐标距表中数值小于 $10^{-9}$。

| $\alpha$ | $\beta$ | $p$ |
| ---: | ---: | ---: |
| 0.0495985856043 | -0.7072259437855 | 0.1092954817149 |
| 0.8324850056195 | 1.5687973903405 | 0.2072352664616 |
| -2.6863407102528 | -1.2456435117565 | 0.2287661440393 |
| -0.3323080993561 | 2.8356757816144 | 0.0638415225258 |
| 1.4603638485932 | -2.1828218627122 | 0.0383776781980 |
| 2.3155989463795 | -3.0897904435006 | 0.1878817302329 |
| -1.3266000325042 | 0.5619580678815 | 0.1329262755917 |
| -2.4243059674477 | 1.5235857653890 | 0.0316759012358 |

令 $R_\phi$ 为设置和零点两重平均。将 $\phi$ 从 $0$ 改为 $\pi/2$，乘积中索引为 $(m,n)$ 的傅里叶项乘以 $i^{m+n}$。在这份扫描的精确设置下，两次平均相减时，纵坐标的所有非零模态都抵消，只留下索引 $(2,-3)$ 与 $(-2,3)$ 的配对。所得 $R_0-R_{\pi/2}$ 为负，绝对值在 $(0.38891G_9,0.38892G_9)$ 内，其中 $G_9=\sqrt6/(72\pi^2)$ 是九组等权设置可达到的差值幅度。两次平均中的共同加性偏移也在相减时消去。[精确设置与差值复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7270271588)

取第一步与第二步的校准端点为 $(3/5,0,4/5)$ 与 $(0,3/5,4/5)$。轴向读数同为 $4/5$。用表中的八组设置，双门平均的差值幅度大于 $1/800$。每次平均读数的误差至多为 $1/2000$ 时，差值符号仍可确定。若端点就是同一标架内的单位状态，记忆窗为 $\mathbf e_1$ 轴，则这两个端点的记忆与正交补份额分别为 $(9/25,16/25)$ 和 $(0,1)$。

**正负失谐的等权零点扫描（算例）。** 沿用这两个校准端点。在 $(H,2H]$ 内按重数等权取正零点纵坐标。两门共用纵坐标 $\gamma$ 与方位 $\phi$，将门相位中的 $\theta$ 换为 $(\log 2+\sigma\delta/H)\gamma/6$，其中 $\sigma=\pm1$，$0\le\delta\le D$，$D>0$ 固定。设置 $(\sigma,\alpha,\beta)$ 的概率独立于纵坐标，并在两个端点和整个失谐区间内固定。

正负符号各占一半，每个符号下再等概率选取 $(\alpha,\beta)=(\pi/8,\pi/6)$ 与 $(5\pi/8,\pi/2)$，共四组设置。差值的首项计数误差来自第 $6$ 和第 $12$ 模态，对应素数幂 $2$ 和 $4$。两组相位使素数幂 $2$ 的系数在各自的符号内抵消，并留下相同的纯虚数作为素数幂 $4$ 的系数。素数幂 $4$ 的两个失谐首项 $F(2\delta)$、$F(-2\delta)$ 互为共轭，其中 $F(v)=\int_1^2 e^{ivs}\,ds$，因此对实数差值的首阶贡献抵消。在有限 $H$ 下，陆道主项还分别带有实因子 $e^{\mp\delta/H}$，所余的归一化贡献为 $O_D(1/(H\log H))$。因此在整个区间内，$R_0-R_{\pi/2}=G_9+O(\log H/H)$。[附录 C.1](appendix-c.md#尖截断的陆道和)

三组设置也能达到同一哈尔差值。一个失谐符号用两组相位，另一个只用一组。双相位一侧的总概率为 $1/(1+s)=0.6348784368\ldots$，其中 $s$ 是 $2s^3+147s^2-49=0$ 在 $(0,1)$ 内的根。两个圆周矩确定两组相位及各自的概率。[两种扫描的推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7272482958)

把同一对零点用于两份记录，还能用四个相位设置比较配对奇偶性。差相位与和相位的正交分量分别平方相加后，零点耦合从两项和的比值中消去。在 D.7 指定的探测器法向及四分之一大圆路线下，直路与折路得到的平方根分别约为 $0.31665$ 与 $0.999997$。[四个设置与误差界](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#ou-shared-haar-parity-quadratures)

**带宽内最高三个谐波的偏移读数。** 取均匀的相位原点 $\tau$，独立地以已知概率 $p_i$ 选取并记录标签 $i$。从相应的非负归一化三角多项式密度 $J_i$ 抽取一个偏移 $h$，对所有零点共用这个偏移。密度的次数至多为 $K$。给定原点和标签的 $A_{\tau+h}(T)$ 条件均值，把 $A_\tau(T)$ 的第 $k$ 个 Fourier 系数乘以 $\widehat J_i(-k)$。保留标签时，第 $k$ 个模态的平方增益为 $\sum_i p_i|\widehat J_i(k)|^2$。

对固定的 $h$，两个半开弧的对称差长为 $2\min(\operatorname{dist}(h,\mathbb Z),F,1-F)$。由兰道—外尔论证，三个基钟在零点上联合趋于哈尔分布，对这段弧长取哈尔平均即得改判损失函数 $M(h)$。取足够大的 $n=K+1$，将同一列系数分别正序和倒序放在长度为 $n$ 的多项式两端，使总平方范数为一。该多项式的模平方给出一种偏移密度 $J$，滞后 $n-1,n-2,n-3$ 的自相关就是三个增益。[冻结的自相关恒等式](lean:D5/S0/Asymptotics/Interference/FiniteAutocorrelation.finite_autocorrelation_normSq)

系数比取 $(1,1/2,3/8)$ 时，三个增益均为 $32/89$。添上第四项 $1/10$ 后，三个增益均为 $800/2241$。两端远离时，平均改判损失 $\int_0^1 M(h)J(h)\,dh$ 除以平方增益，前者落在 $(0.962967,0.962968)$，后者落在 $(0.944565,0.944566)$。四项系数列所需的单位平方增益代价更低。在两端分离的极限中，记模板 $i$ 的端点判决损失为 $E_i$，从端部数第 $\ell$ 个滞后的自相关为 $q_{i,\ell}$。对有限组非负强度 $a_i$ 极小化 $\sum_i a_iE_i$，分别约束 $\ell=1,2,3$ 时 $\sum_i a_i|q_{i,\ell}|^2\ge1$。这些强度的总量可以自由变化。若在优化中将每个模板的两端分别限制为至多 $400000$ 个系数，所得下确界的增加量小于 $0.01$。[代价计算与端点长度界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7263953888)

对固定原点的门，仍可在给定高度逐个检验窗条件，再用全谱计数控制未检验的尾部。第十二章用这一方法给出起始高度 $H=100$ 时逆平方加权的共同钟读数的上下界，并从窗口计数余项推出按对数高度平均的一阶偏差（[@rem-ou-ch12-windowed-rate]、[@prob-ou-ch12-windowed-haar-rate]）。

对第四相位取原点的筛选门，令 $A_0(T)$ 计高度 $T$ 以内通过原点窗的正纵坐标零点数（计重数）。将四维平方 Fejér 夹逼的二阶导数局部化，结合一致兰道估计与零点密度界，得到 $A_0(T)=N(T)/(2\pi)+O(T\log\log T)$。应用[临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)后，可在同一夹逼中取更大带宽，得到 $A_0(T)=N(T)/(2\pi)+O(T)$。在本章的四维环面上，令 $E_K^\pm$ 为各原坐标的傅里叶次数至多为 $K$ 时逐点上、下夹逼的最优平均误差。[附录 C.2](appendix-c.md#带限夹逼和求和常数) 证明两侧均有 $\liminf_{K\to\infty}K E_K^\pm\ge C_W$，其中 $C_W=\frac12(1+\int_{\mathbb T^3}\max(1,|F_x|,|F_y|,|F_z|)\,da)>1.73005$。四个坐标同时限制带宽时，该节留下了能否达到 $C_W$ 的问题。 [#3869](https://github.com/the-omega-institute/trureturing-books/issues/3869#issuecomment-7338600623)

## 2.4 最短原弧的无穷分裂素数细分与二维面积律密度坍缩 {#sec-ou-2-4}

单靠十九点球壳的 $22$ 个原频率，只能驱动两个标准模型群元（一条两回路规范积分）。倘若要扩展到任意大规模有限格点规范场，新的独立频率从哪里来？难道必须丢弃原球壳吗？

不必——**单单一小段最短原弧 $d^2 = 12$（从 $P = (11, 11, 25)$ 到 $Q = (13, 13, 23)$）里，就埋着无穷多个与原有 $22$ 频率全部 $\mathbb{Q}$-线性无关的有理细分角！**（`ARGUED / CERT`）

构造法美得像一首数论小诗：在平面 $x_1 = x_2$ 上，将球壳点写成高斯型复整数 $z + x\sqrt{-2}$，满足范数 $z^2 + 2x^2 = 867$。环 $\mathbb{Z}[\sqrt{-2}]$ 是范数欧几里得整环（任意复数就近取整后余范数至多 $1/4 + 2/4 = 3/4 < 1$）。任取 $m$ 个不等于 $17$ 且满足 $p_j \equiv 1 \pmod 8$ 的有理素数；它们在 $\mathbb{Z}[\sqrt{-2}]$ 中全部完全分裂为 $p_j = \pi_j \bar{\pi}_j$。对任意网格上限 $h > 0$，令 $K = \lceil 4\pi\max(m, h^{-1})/\theta_{12}\rceil$，由圆周鸽巢原理对每个 $p_j$ 存在非零整数 $|k_j| \le K$ 使范数为 $1$ 的有理旋转元 $(\pi_j/\bar{\pi}_j)^{k_j}$ 的正主角不超过 $2\pi/K$，全部 $m$ 段角总和不超过 $\theta_{12}/2$，依次旋转所得的有理点全数落在原弧 $PQ$ 内部！因为原有 $22$ 个相位的分母只含素因子 $2, 3, 17$，而第 $j$ 个新相位 $(\pi_j/\bar{\pi}_j)^{k_j}$ 在 $(\pi_j)$ 处赋值为 $+k_j$、在共轭素理想 $(\bar{\pi}_j)$ 处赋值为 $-k_j$、在其余全部素理想处赋值为零，故在每个互异有理素数 $p_j$ 上方各检一枚素理想 $(\pi_j)$ 即可迫使全部整数系数归零，从而证得这 $m$ 个新频率与原有 $22$ 个频率整体 $\mathbb{Q}$-线性无关！递归选取无穷多个分裂素数，即可得到可数无穷张有理独立频率表，为任意有限格点的全部独立边提供乘积哈尔积分。对每个固定的有限角组，所有整数模态的相位仍是代数数，§2.3 的无条件等分布论证因此仍适用。

当然，这种精确算术坐标是有位长代价的：在 $m = 12, h = 0.01$ 的显式有理算例中，选出的 $12$ 个新角仅占原弧 $PQ$ 长度的 $2.30222\%$，但清分母所需的共同整数放大倍数已长达 **$360{,}297$ 位十进制数字**。

更深刻的一道物理分水岭出现在**带相互作用的二维面积律格点细分**上。考虑自由边界二维圆盘上的 $N$ 个等面积小面，总热时间为 $t$，每个面带 $\mathrm{SU}(2)$ 热核权重 $K_{t/N}(g_f)$（积分为 $1$）：

- **路线一（固定坐标拒绝采样 $\to$ 超指数密度坍缩）**：若坚持沿用原有独立的哈尔面坐标，仅靠筛选实际零点子序列来获得相互作用面分布 $\prod_{f=1}^N K_{t/N}(g_f)$，则相对哈尔样本的最大可达零点密度为 $\rho_N = K_{t/N}(I)^{-N}$。由高斯泊松求和立得

  $$
  \log \rho_N \;=\; -\frac{3}{2} N\log N \;+\; N\log\!\left(\frac{4t^{3/2}}{\sqrt{\pi}}\right) \;-\; t \;+\; o(1).
  $$

  随着网格细分 $N \to \infty$，零点子序列的相对密度在领头对数标度上按 $N^{-3N/2}$ 灾难性崩塌（并带有上式中的显式指数前因子 $e^{N\log(4t^{3/2}/\sqrt{\pi}) - t}$），**不存在任何正密度零点子序列能同时实现任意细的相互作用边缘分布**（`ARGUED`）。
- **路线二（条件热核映射 $\to$ 逐零点精确保持面积律）**：反过来，若把面积作用直接写进“新独立角 $\to$ 子面回路”的条件反演映射中——先用三个角采样根面 $K_t(g)\,dg$，再把热时间 $s + s'$ 的父面 $g$ 剖分时，用新的三个独立角从精确条件律

  $$
  h \sim \frac{K_s(h)\,K_{s'}(h^{-1}g)}{K_{s+s'}(g)}\,dh, \qquad (g_1, g_2) = (h,\; h^{-1}g)
  $$

  抽取子面——由热核卷积律，子面联合分布精确成为两个独立热核律，且在**每一个零点上逐点满足 $g_1 g_2 = g$**！由此在任意有限二分层上迭代保持相容柱分布，并在面积 $A$ 的简单收缩回路上精确给出第 $n$ 阶不可约表示的威尔逊圈期望 $e^{-n(n+2)\tau A}$。零点与这些代数相位提供确定性无权采样器。弦张力系数 $\tau$ 与二维格点作用本身仍是外部输入（`MODEL`）。

## 2.5 有限威尔逊扩散判据：$D = 0$ 耦合统一检验与 $1\,\mathrm{TeV}$ 现实对照 {#sec-ou-2-5}

本章最后把目光从“怎么算规范积分”转向“怎么用有限个可观测量检验统一动力学”。在完整标准模型商群 $G = (\mathrm{U}(1)\times\mathrm{SU}(2)\times\mathrm{SU}(3))/\mathbb{Z}_6$（取整数超荷 $q = 6Y$）上，考察盘上面回路的连续卷积半群分布（共轭不变、取逆不变、小面积弱收敛至单位元）。每个不可约表示 $R$ 的归一化实威尔逊圈读数必呈指数衰减 $W_R(A) = \exp(-A\lambda_R)$。

取忠实夸克双重态表示 $Q = (q = 1, \mathbf{2}, \mathbf{3})$（$\dim Q = 6$），记归一化实特征标 $\phi_Q := \operatorname{Re}\operatorname{tr} Q / 6$，考察仅在单位元处归零且三阶导数全消的四阶检验函数 $f := (1 - \phi_Q)^2$。直接展开张量积 $Q \otimes Q$ 与 $Q \otimes \bar{Q}$ 的八个不可约分量，立得非负**跳跃亏量泛函**（`ARGUED`）：

$$
D \;:=\; \lim_{a \downarrow 0} \frac{\mathbb{E}_a[f]}{a} \;=\; 2\lambda_Q - \frac{1}{72}\sum_{R \subset Q\otimes Q\text{ 或 }Q\otimes\bar{Q}} (\dim R)\,\lambda_R \;\ge\; 0.
$$

这一有限线性组合是一台极锐利的动力学听诊器：

1. **$D = 0$ 唯一锁死纯高斯二次卡西米尔扩散**：因为 $Q$ 在商群上忠实，单位元附近有 $1 - \phi_Q \asymp |X|^2$。若 $D = 0$，则大跳跃与四阶矩全部在 $o(a)$ 阶消失，整个半群由三个独立二次扩散系数 $(a_Y, a_2, a_3)$ 唯一决定：对允许表示 $(q, j; p, r)$（满足商群相容律 $q + 6j + 2(p + 2r) \equiv 0 \pmod 6$），

   $$
   \lambda_{q, j; p, r} \;=\; a_Y q^2 \;+\; a_2\,j(j + 1) \;+\; \frac{a_3}{3}(p^2 + r^2 + pr + 3p + 3r).
   $$

   反之，若存在非零跳跃测度 $\nu$，则 $D = \int f\,d\nu$，幅度 $\|Q(g) - I\|_{\mathrm{HS}} \ge u$ 的大跳跃率严格受 $144 D / u^4$ 控制。
2. **耦合统一的有限威尔逊等式 vs. $1\,\mathrm{TeV}$ 跑动耦合输入**：令 $C, W, e$ 依次为超荷零色伴随、超荷零弱伴随与 $q = 6$ 双单态轻子表示，其衰减率依次为 $3a_3$、$2a_2$、$36a_Y$。在规范归一 $g_1^2 = \frac{5}{3}g_Y^2$ 下，三支耦合相等对应 $a_Y : a_2 : a_3 = 1/60 : 1 : 1$，从而在 $D = 0$ 且 $\lambda_W > 0$（排除使两式比值无定义的平凡半群）条件下，**耦合统一等价于两条零参数威尔逊圈幂律恒等式**：

   $$
   W_C(A)^2 = W_W(A)^3, \qquad W_e(A)^{10} = W_W(A)^3 \qquad \Longleftrightarrow \qquad \frac{\lambda_C}{\lambda_W} = 1.5, \quad \frac{\lambda_e}{\lambda_W} = 0.3.
   $$

   现在把 $1\,\mathrm{TeV}$ 处的标准模型跑动耦合输入对直接代入这一二维热扩散假设，算得的比值却是

   $$
   \frac{\lambda_C}{\lambda_W} \approx 4.1259\;\;(4.12589\ldots), \qquad \frac{\lambda_e}{\lambda_W} \approx 0.1610\;\;(0.160993\ldots),
   $$

   与统一边界 $(1.5,\; 0.3)$ 相距万里！这一简洁而冷峻的对照再次提醒我们：零点哈尔测度容许三系数 $(a_Y, a_2, a_3)$ 各自独立游走，它自身绝不会白送你高能耦合交汇，也无法替代四维重整化群跑动（这正是[第二卷](ch04-gauge-crossings-and-monotone-barriers.md)的核心战场）。进一步地，在这一组固定的 $1\,\mathrm{TeV}$ 比值（归一至 $\lambda_W = 1$）下，无论是纯跳跃半群还是统一裸扩散半群（$a \ge 0$，$a_Y : a_2 : a_3 = 1/60 : 1 : 1$），分轴小跳跃都能使跳跃亏量任意逼近零却始终保持 $D > 0$，即下确界 $D_{\inf} = 0$ **不可达**（追踪议题 `#2646`）。
3. **色弱关联的精确单纯锥与等号完全分类（`ARGUED`）**：记 $CW$ 为色伴随与弱伴随的外张量积，令 $K := \lambda_C + \lambda_W - \lambda_{CW}$、$u := |\operatorname{tr}_3|/3$、$v := |\cos\alpha|$、$h := \phi_Q$，精确逐点恒等式

   $$
   (1 - h)^2 - (1 - u^2)(1 - v^2) \;=\; (u - v)^2 + (uv - h)(2 - h - uv) \;\ge\; 0
   $$

   给出 $(1 - \phi_C)(1 - \phi_W) \le \frac{3}{2}(1 - \phi_Q)^2$，并表明 $(C, W, K, D)$ 上的投影联合锥恰好是由四条极射线 $(1,0,0,0)$、$(0,1,0,0)$、$(0,0,0,1)$ 与 $(9/8, 4/3, 3/2, 1)$ 生成的精确单纯锥：

   $$
   K \;\ge\; 0, \qquad C \;\ge\; \frac{3}{4}K, \qquad W \;\ge\; \frac{8}{9}K, \qquad D \;\ge\; \frac{2}{3}K.
   $$

   上界 $K \le \frac{3}{2}D$ 中的常数 $3/2$ 饱和**当且仅当** Lévy 测度 $\nu$ 在单位元外几乎处处支承在同模长、同相位对齐共轭类 $u = v$ 且 $h = uv$ 上（同时允许任意裸高斯扩散乃至无穷活动度对齐测度，而绝非仅限于基本迹为零的复合泊松跳跃：例如取 $\theta = 0$、$\cos\alpha = 1/2$、$\cos\beta = 1/4$ 与色提升 $\operatorname{diag}(1, e^{i\beta}, e^{-i\beta})$，弱、色基本迹分别为 $1$ 与 $3/2$ 均非零，轻子率为 $0$，却有 $C = 27/32, W = 1, K = 27/32, D = 9/16 = \frac{2}{3}K$）。在固定的 $1\,\mathrm{TeV}$ 比值（$\lambda_W = 1$）下，纯跳跃与统一裸扩散（$a \ge 0$）精确实现 $0 \le K \le 9/8$ 且严格满足 $D > \frac{2}{3}K$（取等会迫使 $C/W \le 3/2$；端点 $K = 9/8$ 迫使 $a = 0$，但下确界 $D \downarrow \frac{2}{3}K$ 依然锐紧；追踪议题 `#2646`）。

将轻子衰减率 $e=\lambda_e$ 加入投影，只给此锥增加一个独立的高斯扩散坐标。对外张量积的关联亏量 $K_{eW}=\lambda_e+\lambda_W-\lambda_{eW}$ 和 $K_{eC}=\lambda_e+\lambda_C-\lambda_{eC}$，尖锐界为 $K_{eW}\le24D$ 和 $K_{eC}\le81D/4$。归一化关联量的尖锐联合界为 $(2/3)K+K_{eW}/24+4K_{eC}/81\le(4/3)D$。任一界取等时 Lévy 测度均为零。小跳跃在超荷与弱方向、超荷与归一化色方向、三个方向上的平方长度分别趋于相等，且其余方向可忽略时，依次逼近这三个常数。 [#3679](https://github.com/the-omega-institute/trureturing-books/issues/3679#issuecomment-7258772530)

把跑动耦合给出的归一化衰减率记为 $(r_C,1,r_e)$。统一裸扩散恰在 $0\le a\le5r_e/3$ 时可行。固定 $a$ 后，恰能实现满足 $0\le K\le9(1-2a)/8$ 和 $D>2K/3$ 的数对。若最小跳跃幅度为 $u_0$ 且测度可行，则有正下界 $D\ge u_0^2(r_C-3a)/27$。在每个可行的正跳跃间隙下，加入色弱混合跳跃可严格改进纯轴向跳跃的最优分配。端点 $u_0=2\sqrt6$ 与这些衰减率不相容。 [#3679](https://github.com/the-omega-institute/trureturing-books/issues/3679#issuecomment-7258772530)

三重外张量积的关联亏量 $K_{eCW}=\lambda_e+\lambda_C+\lambda_W-\lambda_{eCW}$ 满足尖锐界 $K_{eCW}\le24D$。取等迫使 Lévy 测度为零，且超荷与弱方向平方长度相等、色方向可忽略的小跳跃逼近此界。在固定的跑动耦合比值以及上一段允许的任意裸扩散 $a\in[0,5r_e/3)$ 下，可行的忠实夸克 Hilbert–Schmidt 跳跃间隙 $u_0=\|Q-I\|_{\mathrm{HS}}$ 恰为 $0<u_0<2\sqrt6$：将小轴向跳跃乘以满足 $Q=-I$ 的中心类，三个衰减率亏量保持不变而跳跃幅度趋近端点。对每个可行的正间隙，至多三个跳跃类即可达到 $D$ 的最小值，而在 $u_0=\sqrt{12}$ 时一个跳跃类即可达到 $D=8(r_C-3a)/9$。 [#3869](https://github.com/the-omega-institute/trureturing-books/issues/3869#issuecomment-7338600623)

::: {.example #ex-ou-ch02-commutator-and-wilson title="八分量夸克张量分解中 D = 0 的手算核验"}
直接把纯二次卡西米尔谱 $\lambda_{q,j;p,r}$ 代回跳跃亏量公式，检验为何三个独立系数 $(a_Y, a_2, a_3)$ 的贡献全部精确相消。对夸克双重态 $Q = (1, \frac{1}{2}; 1, 0)$，有 $\lambda_Q = a_Y + \frac{3}{4}a_2 + \frac{4}{3}a_3$，故 $2\lambda_Q = 2a_Y + \frac{3}{2}a_2 + \frac{8}{3}a_3$。另一方面，$Q \otimes Q$ 拆为 $(q = 2,\; \mathbf{1}\oplus\mathbf{3},\; \bar{\mathbf{3}}\oplus\mathbf{6})$（维数 $3 + 6 + 9 + 18 = 36$），$Q \otimes \bar{Q}$ 拆为 $(q = 0,\; \mathbf{1}\oplus\mathbf{3},\; \mathbf{1}\oplus\mathbf{8})$（维数 $1 + 8 + 3 + 24 = 36$），总维数恰为 $72$。逐扇区加权求平均：

- **$a_Y$ 扇区**：仅 $Q \otimes Q$ 携带 $q^2 = 4$，故 $\frac{36 \times 4}{72} = 2$；
- **$a_2$ 扇区**：弱三重态（$j(j+1) = 2$）总维数为 $(9 + 18) + (3 + 24) = 54$，故 $\frac{54 \times 2}{72} = \frac{3}{2}$；
- **$a_3$ 扇区**：色卡西米尔为 $0$（$\mathbf{1}$）、$\frac{4}{3}$（$\bar{\mathbf{3}}$，维数 $12$）、$\frac{10}{3}$（$\mathbf{6}$，维数 $24$）与 $3$（$\mathbf{8}$，维数 $32$），加权和为 $\frac{12\cdot(4/3) + 24\cdot(10/3) + 32\cdot 3}{72} = \frac{16 + 80 + 96}{72} = \frac{192}{72} = \frac{8}{3}$。

三项与 $2\lambda_Q$ 逐一相等，因此 $D \equiv 0$ 恒等成立；任何非零 Lévy 跳跃测度都会立刻把 $D$ 推离零点。
:::

至此，我们已看清十九点贝伦德球壳与黎曼零点如何通过四元数双时钟和 $22$ 个独立频率构筑起完整的非交换逆谱与规范群积分框架。下方影片展示了借助 RH 推出极限密度的路线，§2.3 则给出了同一密度的无条件推导。

::: {.film src="two-quaternion-clocks"}
**两只四元数时钟：交换子亏量、格拉姆凸体、赫维茨词与零点骰子（2 分 48 秒）。** 青色的 $U = (1 + 2i)/\sqrt{5}$ 与品红的 $V = (1 + 2j)/\sqrt{5}$ 两根虚轴张出白色平行四边形，琥珀色法向 $u \times v$ 标出交换子亏量 $E = 16/25$，账本给出 $x = y = 1/\sqrt{5}$、$z = 1/5$、$|UV - VU|^2 = 4E = 64/25$（屏幕上的计算）。青色线框是允许的 $(x, y, z)$ 凸体，表皮 $E = 0$ 是两钟交换之处，琥珀点是样本；绿色标签是三锚格拉姆行列式非负与利雅三元曲率恒等式（[@thm-ou-ch02-bargmann-gram]），算例 $16/25$ 与 $16$ 是屏幕上的计算。球面上的点是长度不超过 $3$ 的 $186$ 个赫维茨既约词转出的 $x$ 轴像，$186$ 个标架互不相同（屏幕上的计算），绿色标签是既约词伴随单射定理（[@thm-ou-ch02-free-group-f3]）。紫色面板是逆谱唯一性与“谱加倍当且仅当 $E = 0$”（书面论证），闭走三角形与球壳环是示意；青色面板是三读数区间证书 $\operatorname{Lip}_\infty \le 0.331$。柱状图是前 $128$ 个正黎曼零点：青柱高 $\sin^2 p\,\sin^2 q\,|\sin v|$，琥珀点是 $u$，保留 $16$ 个，开头为 $8, 15, 28, 31, 38, 50$（屏幕上的计算）；紫色面板中的极限密度 $1/(2\pi)$ 由临界线定理推出（该定理已有外部 Lean 证明）。$22$ 个频率色块按 $4 + 2 + 16$ 分配；绿色标签是舒尔正交关系（[@thm-ou-ch02-schur-orthogonality]），交换子特征标平均 $1/(n+1)$ 由它论证得到，并对 $n = 0, 1, 2, 3$ 精确重算；末尾紫色条重申零点只给出采样器，耦合与格点作用量仍是外部输入（`MODEL`）。
:::

然而，本章的零点等分布依赖的是**全局渐近平均**——当我们把镜头推近，追问 Lean 内核对有限截止零点谱的定量相位抵消、费耶尔碰撞极限、兰道围道竖边以及具体候选零点窗口（如第 $11431$ 枚与第 $8236$ / $8359$ 枚）究竟证明了什么、又留下了哪一道诚实缺口时，我们便踏入了第一卷收官之章：[第三章 黎曼零点谱底座：费耶尔碰撞、兰道围道与候选零点窗](ch03-riemann-zeros-fejer-and-landau.md)。
