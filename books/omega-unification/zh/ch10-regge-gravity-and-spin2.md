# 第十章 四维单纯形雷吉作用、自旋二传播子与有限铰链负载 {#sec-ch10-regge-gravity-and-spin2}

前三卷已经把贝伦德球壳、双时钟算术与黎曼零点谱推到了粒子物理的边界：规范耦合交汇、希格斯门户、手征三代与质子三重保护逐一露出精确的算术门槛。现在，我们把望远镜从内部规范空间转向时空几何本身，直面全书第四问：**离散圆弧与单纯形角亏怎样产生无质量自旋二引力子、牛顿常数与微小暗能量？**

如果把连续广义相对论比作一张光滑绷紧的橡胶膜，离散雷吉（Regge）引力就是一张由刚性四维单纯形拼成的折纸多面体：每个单纯形内部完全平直，全部曲率集中在二维三角面（称为**铰链**）周围的二面角盈亏之中。这个图景看似朴素，却立刻抛出四道硬检验：

1. 单纯形配分函数中的裸引力参数能否被观测量反演出来，物质场又能否感知比角亏直方图更精细的几何关联？
2. 长波极限下是否真的出现两个正留数、满足时间反射正性的洛伦兹自旋二螺旋度，而不被欧氏共形不稳定或时间切片缺陷吞噬？
3. 如果把每个铰链上的权重还原成有限整数计数或有限维玻恩（Born）测量，平直时空驻点会不会撞上无法逾越的算术墙壁？
4. 从自由传播子迈向三引力子相互作用顶点时，离散负载能否守住规范瓦尔德（Ward）恒等式与洛伦兹协变性？

本章按这条逻辑链逐一检验四道关卡。

## 10.1 欧氏雷吉作用、帕赫纳移动与全谱物质分辨 {#sec-ch10-regge-pachner-matter}

先从最透明的离散几何实验室出发：在闭合的四维等边单纯流形上，所有棱长统一取 $a$，曲率完全由围绕每张三角面 $h$ 汇合的四单形个数 $q_h$ 决定。

::: {.definition #def-ou-ch10-regge-action title="四维等边单纯形雷吉作用与裸引力权重"}
设 $T$ 为棱长一致为 $a$ 的闭四维等边单纯流形，含 $N_4$ 个四单纯形与 $N_2$ 张二维三角面（铰链）。单个三角面的面积为 $A = \sqrt{3}\,a^2/4$，单个四单纯形的四维体积为 $v = \sqrt{5}\,a^4/96$，等边四单纯形沿任一三角面的二面角为 $\theta = \arccos(1/4)$。记三角面 $h$ 周围汇合的四单纯形数为 $q_h$，定义总四体积 $V(T)$ 与总角亏面积和 $K(T)$ 为

$$
V(T) = v N_4, \qquad K(T) = A \sum_h (2\pi - q_h\theta) = A\bigl(2\pi N_2 - 10\theta N_4\bigr).
$$

在欧氏爱因斯坦—雷吉（Einstein–Regge）裸系数约定下（取 $\hbar = c = 1$），给每个几何 $T$ 赋予基准权重 $w(T)$ 与引力指数因子组成的配分权重

$$
W(T) = w(T)\exp\bigl[-s\,V(T) - b\,K(T)\bigr], \qquad b = -\frac{1}{8\pi G}, \qquad s = \frac{\Lambda}{8\pi G}.
$$

在保持流形拓扑不变的前提下，将若干共享内部面的四单纯形替换为互补剖分的局域操作称为四维**帕赫纳（Pachner）移动**（如 $1\to 5$ 与 $2\to 4$ 移动）；比较移动前后的配分概率即可反演裸耦合 $(b, s)$。
:::

::: {.viz src="curvature-and-vacuum" preset="hinge-deficit" height="500"}
改变围绕同一铰链的等边四维单纯形数。从四个加到五个时，法截面里原先留下的角隙变为重叠，角亏随之变号。 [观看本章影片](ch10-s03-finite-hinge-loads.md#watch-deficit-angles-and-spin-two)。
:::

[@def-ou-ch10-regge-action] 立刻揭示一条容易被忽视的识别律：如果只在固定 $(V, K)$ 的条件系综内测量任意外源物质观测量，因子 $\exp[-sV - bK]$ 会在归一化中精确相消——即便测尽该系综内的全部谱数据，$(s, b)$ 仍可任意平移；仅固定总体积时，至少 $s$ 依旧不可辨识。要想真正读出裸牛顿常数 $G$ 与裸宇宙学常数 $\Lambda$，必须跨过不同 $(N_4, N_2)$ 的几何比较配分权重。

::: {.example #ex-ou-ch10-pachner-and-dual-walks title="两次帕赫纳移动反演裸耦合与全谱物质的六步闭走分辨"}
从五单纯形边界 $T_0$（四维球面 $S^4$，$(N_4, N_2) = (6, 20)$）出发，先对 $\{0,1,2,3,4\}$ 作一次 $1\to 5$ 帕赫纳移动引入顶点 $6$ 得 $T_1$（$(10, 30)$），再在共享四面体 $\{0,1,2,3\}$ 处作 $2\to 4$ 移动连出边 $(5, 6)$ 得 $T_2$（$(12, 34)$）。两步的体积与角亏增量组成 $2\times 2$ 矩阵

$$
\Delta = \begin{pmatrix} 4v & A(20\pi - 40\theta) \\ 2v & A(8\pi - 20\theta) \end{pmatrix}, \qquad \det \Delta = -8\pi vA \neq 0.
$$

记三者的配分概率为 $p_0, p_1, p_2$，相对对数权比为 $d_1 = \log[(p_1/w_1)/(p_0/w_0)]$ 与 $d_2 = \log[(p_2/w_2)/(p_1/w_1)]$，于是 $(d_1, d_2)^{\mathsf T} = -\Delta\,(s, b)^{\mathsf T}$。将第一行减去第二行的两倍，体积增量 $4v - 2(2v)$ 与二面角项 $-40\theta - 2(-20\theta)$ 同步消去，立得（[四维角亏与球壳谱权重](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-%E5%9B%9B%E7%BB%B4%E8%A7%92%E4%BA%8F%E4%B8%8E%E7%90%83%E5%A3%B3%E8%B0%B1%E6%9D%83%E9%87%8D.md)）

$$
d_1 - 2d_2 = -4\pi A b \quad \Longrightarrow \quad G = \frac{A}{2(d_1 - 2d_2)},
$$

再代回 $d_2$ 即解出 $s$ 与 $\Lambda = -s/b$。
:::

然而，一旦把贝伦德球壳上的真实物质场耦合进来，几何的分辨力远远超出 $(N_4, N_2)$ 乃至全部局部角亏直方图。在每个四单纯形上放置实高斯标量，经共享四面体连接成 $5$-正则对偶图，图拉普拉斯算子记作 $L_T = 5I - \mathrm{Adj}_T$。单个无量纲平方质量 $x > 0$ 在几何权重中贡献 $\det(xI + L_T)^{-1/2}$。把第 $35$ 枚正黎曼零点双时钟窗、共同惯性 $d = 460^2/1.04$ 的整座球壳全谱代入，以对 $T_2$ 再作一次 $1\to 5$ 移动所得的 $16$-单形四维球面为共同母体，可以得到两对层层递进的分辨实例（同上复算记录）：

| 对比四维球面对 | $(N_4, N_2)$ | 局部角亏计数比较 | 消去公因子后多项式差 $p - r$ | 全塔对数配分比 $\log(Z_2/Z_1)$ | 几何分辨根源 |
| --- | :---: | --- | --- | :---: | --- |
| 细分 $\{0,1,4,5,7\}$ vs $\{1,2,3,4,5\}$ | $(20, 54)$ | 同 $V, K$；$\sum_h q_h^2 = 776$ vs $784$ | $17$ 次差为 $14$ 次、首系数 $8$、全正 | $(0.1170699,\, 0.1209196)$（尾 $\le 1.139\times 10^{-10}$） | 角亏二阶矩不等 |
| 两步路径 A vs 路径 B | $(24, 64)$ | 价数 $q = 3,4,5,6$ 均精确为 $(33, 21, 3, 7)$ | $22$ 次差为 $16$ 次、首系数 $42$、全正 | $(0.00194428,\, 0.00210545)$（尾 $< 7.904\times 10^{-22}$） | 对偶图多 $252$ 条有向六步闭走 |

第二对 $24$-单形四维球面的价数直方图逐项相等，任何单铰链泛函 $\sum_h F(2\pi-q_h\theta)$、体积项与拓扑不变量都给出相同的读数。大质量展开 $\log(p/r)=42/x^6+O(x^{-7})$ 则显示，两张对偶图的拉普拉斯算子前五阶迹相同，第六阶迹之差（A 减 B）为 $-252$。物质行列式由此读到了对偶图中六步闭走的排列信息。

在同一对 $24$-单形球面上，固定标量扩散边权的总和，也能使单个高斯标量的几何权重换序。在路径 A 最后细分 $\{0,1,2,5,7\}$ 时，将分别删去顶点 $7,5$ 所得的两个子单形之间的对偶边权改为 $1+\varepsilon$，将分别删去 $2,1$ 所得的两个子单形之间的边权改为 $1-\varepsilon$。其余扩散边权取一。记改权后的拉普拉斯算子为 $L_A(\varepsilon)$，并令 $\Delta_\varepsilon(x)=\log\det(xI+L_B)-\log\det(xI+L_A(\varepsilon))$，其中 $x>0$ 为无量纲平方质量。

对 $0<\varepsilon\le 10^{-4}$，$\Delta_\varepsilon$ 恰有一个正的单零点 $x_*(\varepsilon)$，其下为负，其上为正。因此单个标量的高斯权重在低质量侧偏向 B，在高质量侧偏向 A。在 $\varepsilon=10^{-4}$ 时，精确有理数给出 $182.836<x_*<182.837$。当 $\varepsilon=0$ 时，$\Delta_0(x)$ 在整个正轴为负。

令 $s=1/x$。两行列式之差除以 $x^{24}$ 后得到 $s$ 的多项式。更新矩阵秩为二，所以关于 $\varepsilon$ 的二阶有理 jet 已包含全部系数。次数 $2,3$ 的系数分别为 $4\varepsilon^2$ 与 $432\varepsilon^2$，次数 $4$ 的系数为 $-2\varepsilon+22040\varepsilon^2$。次数 $5$ 至 $23$ 的系数在所给权重区间严格为负，其余系数为零。无扰动时，只有次数 $6$ 至 $23$ 的系数非零，且全为负。笛卡尔符号法则给出唯一的正单根。取 $x=c/\sqrt{\varepsilon}$ 后，首阶由 $4\varepsilon^2s^2-2\varepsilon s^4-42s^6$ 共同决定，从而 $\sqrt{\varepsilon}\,x_*(\varepsilon)\to\sqrt{7/2}$。这个换序描述有限对偶图上的单个标量读数。 [系数、根区间与独立行列式复算](https://github.com/the-omega-institute/trureturing-books/issues/2916#issuecomment-7246408065)

若允许扩散总权重略增，单个高斯标量的权重可随平方质量换序两次。沿用路径 A 的两条对偶边，取 $\varepsilon=h^2$，再给连着删去顶点 $7$ 和 $5$ 所得子单形的那条边增加 $\eta h^5$，其中 $0<h<1$、$\eta>0$。这两条边的权重因而分别为 $1+h^2+\eta h^5$ 和 $1-h^2$。其余边以及路径 B 的边权仍取一。路径 A 的扩散总权重增加 $\eta h^5$，拉普拉斯算子的迹增加 $2\eta h^5$，常数模仍为零。固定 $\eta$，记两条路径的行列式差为 $P_h(x)=\det(xI+L_B)-\det(xI+L_A(h,\eta))$。两行列式在 $x>0$ 时均为正，因此 $P_h(x)>0$ 时标量给路径 A 的权重较大。

在 $h=1/100$、$\eta=1/3$ 时，两个单根分别落在 $(206.39,206.41)$ 与 $(579.78,579.79)$，随平方质量增加，标量依次偏好 B、A、B。同一 $h$ 下把偏置增至 $\eta=2/3$，则路径 B 在全部 $x>0$ 上占优。消去共有的常数模因子 $x$ 后，有理 Sturm 序列在 $0$ 与 $+\infty$ 处的符号变化数在第一种情形是 $(6,4)$，在第二种情形是 $(5,5)$，故正根数分别为二与零。第一种情形中，多项式与其导数互素。直接计算整数行列式也复现了两个根区间端点的异号。

令 $s=1/x$。每条边给拉普拉斯算子加上一个秩一项，所以 $P_h(x)/x^{24}$ 的各个 $s$ 系数对两条边的权重增量分别是仿射的。将两个增量各取 $0$ 或 $1$，由矩阵幂的迹和牛顿恒等式求出四组系数。代入实际增量并取 $x=c/h$，最低阶由四项 $-2\eta h^5s+4h^4s^2-2h^2s^4-42s^6$ 给出，从而

$$
\lim_{h\to0^+}\frac{c^6}{h^6}\,\frac{P_h(c/h)}{(c/h)^{24}}
=4c^4-2c^2-42-2\eta c^5,\qquad c>0 .
$$

极限式的符号由 $g(c)-\eta$ 决定，其中 $g(c)=2/c-1/c^3-21/c^5$。唯一的极大点满足 $2c^4-3c^2-105=0$，极大值严格介于 $1/3$ 与 $2/3$ 之间。为控制整个正轴，考察缩放多项式 $c^{23}P_h(c/h)/(h^6(c/h)^{24})$。当 $h$ 充分小时，从 $c^0$ 到 $c^{17}$ 的系数全为负，且 $c^{17}$ 的系数趋于 $-42$。其余系数有界，所以该项在小 $c$ 端保证负号，首项 $-2\eta c^{22}$ 则在大 $c$ 端保证负号。在中间的紧区间上，多项式及其导数一致收敛，极限中的单根及其两侧符号得以保留。因此，当 $h$ 充分小时，$\eta=1/3$ 仍给出两个单根，其缩放值 $hx$ 分别趋于极限方程在 $(2,3)$ 与 $(5,6)$ 内的根。取 $\eta=2/3$ 时，整个正轴上没有交点。[偏置扩散的原始计算](https://github.com/the-omega-institute/trureturing-books/commit/334d38fc95c1f623b0569e4411b71af5a4511efc)

**两处平方质量交点在临界扩散偏置处合并。** 对表中的 $24$ 单形球面对，从共同的 $16$ 单形母体出发，路径 A 和 B 分别先细分 $\{0,1,2,4,6\}$ 和 $\{0,1,2,4,7\}$，引入顶点 $8$，再各自细分 $\{0,1,2,5,7\}$，引入顶点 $9$。在路径 A 的末次细分中，以被省去的旧顶点标记子单形。连接子单形 $7,5$ 的对偶边增重 $h^2+\eta h^5$，连接子单形 $2,1$ 的对偶边减重 $h^2$，其中 $h=1/100$、$\eta>0$。其余权重均为 $1$。这里的观测量是无量纲平方质量 $x>0$ 的单个实高斯标量权重。

取 $c=h x$，令 $M=xI+L_A(h,0)$ 为平衡更新后的质量矩阵，$u$ 为增重边的有向关联向量。秩一行列式恒等式给出临界偏置曲线

$$
\Phi(c)=
\frac{\det(xI+L_B)-\det M}{h^5\det M\,u^{\mathsf T}M^{-1}u},
\qquad x=c/h .
$$

分母严格为正，所以 $\Phi(c)>\eta$ 时路径 A 权重较高，$\Phi(c)<\eta$ 时路径 B 权重较高。有理算例给出唯一的正偏置极大点及临界值

$$
2.7958361019<c_*<2.7958361020,\qquad
0.5435212078<\eta_*=\Phi(c_*)<0.5435212079 .
$$

对 $0<\eta<\eta_*$，恰有两处简单交点，随 $x$ 增大，优势依次为 B、A、B。$\eta=\eta_*$ 时只在 $c_*$ 处相等，该零点为二重，且两侧均为 B 占优。$\eta>\eta_*$ 时 B 在整个正质量轴上占优。在临界值下方，两条交点分支满足

$$
c_\pm=c_*\pm K\sqrt{\eta_*-\eta}+O(\eta_*-\eta),\qquad
2.525162<K<2.525163 .
$$

可用整数系数复算这个例子。将两个拉普拉斯矩阵乘以 $10^4$，记平衡后的 A 与未更新的 B 的特征多项式为 $p_A(z),p_B(z)$，这里的符号约定为 $p(z)=\det(zI+10^4L)$。记向缩放后的 A 再加 $uu^{\mathsf T}$ 得到的多项式为 $p_+(z)$。约去共有的零模因子 $z$ 后，令 $N(c)=10^6(p_B(z)-p_A(z))/z$，$D(c)=(p_+(z)-p_A(z))/z$，其中 $z=10^6c$，故 $\Phi=N/D$。牛顿恒等式从矩阵幂迹给出系数。$D$ 的系数均为正，$N(0)<0$，且 $\Phi$ 在无穷远从正侧趋于零。$N'D-ND'$ 的系数按幂次递增依次为 $2$ 个负、$38$ 个正、$3$ 个负。它分别在 $(0.001,0.005)$ 和 $(2.5,3.25)$ 的端点变号。笛卡尔符号法则由此给出恰好两个简单驻点。$N$ 的系数只有一次变号，且 $N(0.005)<0$，所以第一个驻点是负偏置区的极小点。第二个驻点是上述极大点。有理区间代入得 $-0.31365447<\Phi''(c_*)<-0.31365446$，于是 $K=\sqrt{-2/\Phi''(c_*)}$。整数消元直接验算了临界点两侧的行列式差符号。[配对球面与平衡权重的复算](https://github.com/the-omega-institute/trureturing-books/issues/2916#issuecomment-7246408065)

同一个差异也可以用一次扩散读数测出。记 $M_X=\mathrm{Adj}_X$，在无量纲时间 $t$ 取未归一化热迹之差 $D(t)=\operatorname{tr}e^{-tL_B}-\operatorname{tr}e^{-tL_A}$。矩阵幂的迹计数带起点和方向的闭走，故 $e^{5t}D(t)$ 的 $k$ 阶系数为 $(\operatorname{tr}M_B^k-\operatorname{tr}M_A^k)/k!$，首个非零项为 $(7/20)t^6$。按邻接关系逐步计数到 $40$ 阶，提出 $t^6$ 后所得多项式在 $[0,1]$ 上的 Bernstein 系数最小值为 $7/20$。每阶闭走数至多为 $24\cdot5^k$，因此提出 $t^6$ 后的尾项绝对值小于 $10^{-19}$。精确有理数计算给出

$$
D(t)>\frac{349}{1000}e^{-5t}t^6\quad(0<t\le1),\qquad
0.00400871827083<D(1)<0.00400871827084 .
$$

在 $t=1$，两条路径各自的热迹允许至多 $0.002$ 的绝对测量误差，所得区间仍不相交。[闭走计数、尾界与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/2460#issuecomment-7243087434)

对这两张无权对偶图，未归一化热迹在正的无量纲时间内恰好换序一次。路径 B 的热迹在 $t=2.919$ 较大，路径 A 在 $t=2.920$ 较大。到 $t=4$，路径 A 领先 $0.003087501$ 至 $0.003087502$。两次热迹读数各允许 $0.0015$ 的绝对误差，预测区间仍然分离。

短时的顺序由最先出现计数差的六步闭走决定。晚时则由衰减最慢的模主导。消去两图共有的特征值 $0$ 与 $6$ 各一份后，路径 A 的最小剩余特征值落在 $(0.60802,0.60803)$ 内，路径 B 的落在 $(0.63064,0.63065)$ 内。用路径 B 最小的三个剩余特征值估计它的热迹余项，可知从 $t=5$ 起路径 A 始终领先。[谱区间与端点复算](https://github.com/the-omega-institute/trureturing-books/issues/2478#issuecomment-7243266141)

在两段之间，整数闭走计数给出热迹差及其导数的级数。截取到 $100$ 阶，在各区间用最小伯恩斯坦系数扣除有理尾界，可证路径 B 在 $[1,2.9]$ 领先，路径 A 在 $[3,5]$ 领先，而两者之差（B 减 A）在 $[2.9,3]$ 的导数严格为负。因此交点位于 $(2.919,2.920)$ 内且为单根。[全区间有理证书与复算代码](https://github.com/the-omega-institute/trureturing-books/issues/2494#issuecomment-7243426694)

**早期热迹交点（手工推导与有理区间证书，ARGUED / NUM）。** 对于同一对四维球面，在路径 A 的两条不共端点的对偶边上施加近乎平衡的权重改动，会在更短的时间内改变热迹的先后顺序。从上述 $T_2$ 细分 $\{0,1,2,4,5\}$ 引入顶点 $7$，得到共同的 $16$ 单纯形母体。路径 A 细分 $\{0,1,2,4,6\}$，路径 B 细分 $\{0,1,2,4,7\}$，均引入顶点 $8$，再细分 $\{0,1,2,5,7\}$ 引入顶点 $9$。在路径 A 中，把连接 $\{0,1,2,5,9\}$ 和 $\{0,1,2,7,9\}$ 的边权升至 $1+h^2+\eta h^5$，把连接 $\{0,1,5,7,9\}$ 和 $\{0,2,5,7,9\}$ 的边权降至 $1-h^2$。其余扩散权重均为 $1$，取 $0<h,\eta\le1/100$。

记这两条边的坐标差向量为 $u,v$，设 $P=uu^{\mathsf T}$、$Q=vv^{\mathsf T}$、$b=\eta h^5$、$E=h^2(P-Q)+bP$。在这个有限图算例中，未归一化热迹差 $H(t)=\operatorname{tr}e^{-tL_B}-\operatorname{tr}e^{-t(L_A+E)}$ 的第一次正时间换序位于

$$
0.499\,\eta h<t_{\mathrm{first}}<0.501\,\eta h.
$$

路径 B 起初领先，随后路径 A 在交点处反超。将时间写成 $t=\eta h\tau$，用迹的前两阶得到

$$
\frac{H(t)}{bt}
=2-(4+12\eta h+4\eta h^3+2\eta^2h^6)\tau+R(\tau).
$$

这里 $PQ=QP=0$，且两条边在 $L_A$ 上的二次型均为 $12$，故 $\operatorname{tr}E=2b$，$\operatorname{tr}(L_AE)=12b$，而 $\operatorname{tr}E^2=4[(h^2+b)^2+h^4]$。直接乘矩阵得到 $u^{\mathsf T}L_A^j u-v^{\mathsf T}L_A^j v$ 在 $j=0,1,2,3$ 时依次为 $0,0,0,-2$，故平衡权重的额外线性项在提出 $bt$ 后从 $\eta^2\tau^3/3$ 开始。

为控制余项，用 $\|L_A\|,\|L_B\|\le10$、$\|L_A+sE\|<11$（$0\le s\le1$）及 $\|E\|_F^2\le10h^4$。迹的 $k$ 次幂对权重作一次展开后，余项至多为 $5h^4 k(k-1)11^{k-2}$。这是因为二阶导数的每项迹都含有两份 $E$，可用 Frobenius 范数估计。把无权差、平衡权重在四次项之后的线性尾、净偏置在二次项之后的线性尾、以及权重的二次及更高项分别求和。除以 $bt$ 后，四个尾和的首项上界分别为

$$
\frac{48\cdot10^6}{6!}\eta^4\tau^5,\qquad
\frac{4\cdot10^4}{4!}\eta^3h\tau^4,\qquad
100(\eta h)^2\tau^2,\qquad
55\eta h\tau^2.
$$

这些上界序列及其导数的相邻项之比都不超过 $22t$。加上单独提出的 $\eta^2\tau^3/3$，在 $0\le\tau\le0.501$ 得 $|R|<1/500$、$|R'|<1/100$。因此归一化热迹差在整个区间严格递减，在 $\tau=0.499$ 为正，在 $\tau=0.501$ 为负，第一次换序对应单根。

取 $h=\eta=1/100$，将有理权重的拉普拉斯矩阵幂算到八阶，并以 $48(11t)^9/9!$ 控制两热迹之差的截断误差，得到 $0.000049999<t_{\mathrm{first}}<0.000050001$。在更宽的两个端点 $t=0.0000499$ 与 $t=0.0000501$，热迹差分别大于 $10^{-19}$、小于 $-10^{-19}$。因此每次热迹读数的绝对误差至多为 $5\cdot10^{-20}$ 时，两端仍能判定相反的顺序。 [四个端点读数与热迹余项的有理复算](https://github.com/the-omega-institute/trureturing-books/pull/3607#issuecomment-7254774671)

只改标量场的一条扩散权重，换序次数就会改变。取路径 B 中连接四单纯形 $\{0,1,2,5,9\}$ 与 $\{0,1,2,7,9\}$ 的对偶边，把权重由 $1$ 提到 $1+\varepsilon$。在同一等边剖分上，扩散算子于是增加 $\varepsilon vv^{\mathsf T}$，其中 $v$ 是这两个单纯形的坐标向量之差。无权热迹差从 $(7/20)t^6$ 起步。加权后的差在 $t=0$ 的斜率为 $-2\varepsilon$，因为新增的拉普拉斯迹是 $2\varepsilon$。对 $0<\varepsilon\le 10^{-6}$，有理区间界给出恰好两次换序。路径 A 先领先，路径 B 随后领先，最后路径 A 再占优，两次交点都是单根。早交点随 $\varepsilon\to 0^+$ 渐近于 $(40\varepsilon/7)^{1/5}$。取 $\varepsilon=10^{-6}$ 时，它落在 $(0.08,0.12)$。晚交点在整个权重范围内都落在 $(2.9,3)$。[有理证书与复算代码](https://github.com/the-omega-institute/trureturing-books/issues/2532#issuecomment-7243909959)

同一对偶图的标量热迹还能读出扩散权重的空间分布。保持等边几何与扩散总权重，在路径 A 最后细分的四单形 $\{0,1,2,5,7\}$ 中，取分别去掉顶点 $7$ 或 $5$ 并加入顶点 $9$ 得到的两个子单形，把它们之间的对偶边权增至 $1+\varepsilon$。再取分别去掉顶点 $2$ 或 $1$ 得到的另两个子单形，把它们之间的边权减至 $1-\varepsilon$。记两个端点坐标差为 $u,v$，则路径 A 的拉普拉斯算子增量为 $\varepsilon(uu^{\mathsf T}-vv^{\mathsf T})$。两条边的端点互不重合，拉普拉斯算子的一阶迹保持不变。

以路径 B 的热迹减去加权路径 A 的热迹，得到差值 $D_\varepsilon(t)$。无权差从 $(7/20)t^6$ 起步。权重重分配新增的最低时间阶为 $-4\varepsilon^2t^2$，而关于 $\varepsilon$ 的线性项从 $(\varepsilon/3)t^4$ 起步。令 $t=c\sqrt{\varepsilon}$ 后，这三项同阶，给出 $D_\varepsilon(c\sqrt{\varepsilon})/\varepsilon^3$ 的极限

$$
-4c^2+\frac13c^4+\frac7{20}c^6.
$$

对 $0<\varepsilon\le 10^{-4}$，有理区间证书给出恰好两次正时间换序，两次交点均为单根。路径 A 先领先，路径 B 随后领先，最后路径 A 再领先。早交点渐近于 $c_*\sqrt{\varepsilon}$，其中 $c_*\approx1.714001074$ 是上述多项式唯一的正根。取 $\varepsilon=10^{-4}$ 时，早交点位于 $(0.017,0.018)$。在整个权重范围内，晚交点位于 $(2.9,3)$。[有理证书与复算代码](https://github.com/the-omega-institute/trureturing-books/issues/2654#issuecomment-7245353090)

**同一剖分上的扩散权重互换。** 沿路径 A，从前述 $12$-单形球面起，依次在四单纯形 $\{0,1,2,4,5\}$、$\{0,1,2,4,6\}$、$\{0,1,2,5,7\}$ 中插入顶点 $7,8,9$，各作一次 $1\to5$ 移动。取对偶边 $u$，连接 $\{0,1,2,5,6\}$ 与 $\{0,1,2,5,9\}$，再取对偶边 $v$，连接 $\{0,1,2,4,7\}$ 与 $\{0,1,2,4,8\}$。也用 $u,v$ 表示相应的端点坐标向量之差。令 $L_+$ 在这两条边上的权重依次为 $3/2,1/2$，$L_-$ 则互换这两个权重，其余边权均为 $1$。两种配置的边权多重集与加权度数多重集完全相同。

从 $u,v$ 出发反复作用无权算子 $L_A$，所得 $j=0,\ldots,4$ 的二次型 $u^{\mathsf T}L_A^ju$ 与 $v^{\mathsf T}L_A^jv$ 分别为 $(2,12,80,550,3834)$ 和 $(2,12,80,550,3840)$。按共有四个顶点重建对偶邻接，再取整数矩阵 $2L_\pm$ 的幂，可直接核对 $\operatorname{tr}(L_+^k-L_-^k)$ 在 $k=1,\ldots,4$ 时为零，在 $k=5$ 时为 $-30$。因此热迹差 $H(t)=\operatorname{tr}e^{-tL_+}-\operatorname{tr}e^{-tL_-}$ 的首项为 $t^5/4$。四阶以内的热迹矩无法分辨这次权重互换。

两种配置的最大加权度均为 $11/2$，所以谱落在 $[0,11]$。用 $11I-L_\pm$ 的幂将 $e^{11t}H(t)$ 展开到 $20$ 阶。提出 $t^5$ 后，多项式在 $[0,1/10]$ 上的最小 Bernstein 系数为 $1/4$，尾项绝对值小于 $8\cdot10^{-13}$，故 $H(t)>0$ 在 $0<t\le 1/10$ 恒成立。另用 $L_\pm$ 的幂直接计算端点，按谱界估计指数函数的 Taylor 余项，得

$$
0.00000152181831<H(1/10)<0.00000152181832 .
$$

在 $t=1/10$，两次热迹读数各允许 $7.5\cdot10^{-7}$ 的绝对误差，仍可分辨哪种配置的热迹较大。

**弱偏置下的大平方质量交点（有理数计算）。** 取表中等价数的两条路径。对 $T_2$ 的 $\{0,1,2,4,5\}$ 插入顶点 $7$ 作细分，得到共同母体。路径 A、B 分别对 $\{0,1,2,4,6\}$ 和 $\{0,1,2,4,7\}$ 插入顶点 $8$ 作细分，再各自对 $\{0,1,2,5,7\}$ 插入顶点 $9$。用末次细分中被省去的旧顶点为子单纯形编号。只在路径 A 上，将连接子单纯形 $7$ 与 $5$ 的对偶边权改为 $1+h^2+\eta h^5$，将连接 $2$ 与 $1$ 的边权改为 $1-h^2$，其余边权均为 $1$。当 $0<h,\eta\le 1/100$ 时，单个高斯标量权重相等处的最大平方质量 $x$ 满足

$$
-\frac{3\eta}{10}< hx-\left(\frac{2}{\eta}-6h+2h^3\right)<-\frac{\eta}{5}.
$$

令 $P_\eta=\det(xI+L_{A,\eta})$、$Q=\det(xI+L_B)$。两行列式为正，故 $Q-P_\eta$ 的符号给出 A 相对 B 的标量权重次序。秩一更新使 $P_\eta=P_0+\eta(P_1-P_0)$。令 $y=1/(hx)$，用 $x^{24}h^6y$ 分别除 $Q-P_0$ 和 $P_1-P_0$，得到多项式 $N,D$。等权条件化为 $N-\eta D=0$。

可用 Newton 递推复算。给 A 的两条边权各加 $a,b$，记 $\det(I+sL)$ 的 $s^k$ 系数为 $p_k+a u_k+b v_k+ab m_k$，记 B 的对应系数为 $q_k$。在 $(a,b)=(0,0),(1,0),(0,1),(1,1)$ 由幂迹递推各组系数，再取差。递推从 $e_0=1$ 起，满足 $k e_k=\sum_{j=1}^k(-1)^{j-1}\operatorname{tr}(L^j)e_{k-j}$。代入 $s=hy$，得

$$
\begin{aligned}
[y^{k-1}]N&=(q_k-p_k)h^{k-6}+(v_k-u_k)h^{k-4}+m_k h^{k-2},\\
[y^{k-1}]D&=u_k h^{k-1}-m_k h^{k+1},\qquad 1\le k\le23 .
\end{aligned}
$$

负次幂的系数全为零。由 $N=4y+432hy^2+O(y^3)$、$D=2+(228h-4h^3)y+O(y^2)$，令 $A_0=N/y$、$c=-6h+2h^3$、$B_0=(A_0-2D)/y$、$E=(B_0-cA_0)/y$，各次多项式除法均无余项。在交点上 $\eta=yA_0/D$，从而

$$
\frac{hx-2/\eta-c}{\eta}=\frac{ED}{A_0^2}.
$$

在 $0\le h\le1/100$、$0\le y\le3/500$ 的闭矩形上，合并各多项式的同类项，用各单项式的端点值逐项夹估再求和，得 $3.999<A_0<4.03$、$1.999<D<2.02$、$-2.03<E<-1.99$。这些有理界给出所述误差。用同一方法估计导数，得到 $\partial_y(N-\eta D)>3$。差在 $y=0$ 为 $-2\eta$，在 $y=3/500$ 大于 $0.003$，故该区间内唯一的单根对应最大的 $x$。在 $h=\eta=1/100$ 时，直接计算两端点的行列式差得到正、负两种符号，交点落在 $(19993.7002,19993.8002)$ 内。 [有理预解式、质量端点与二进容差复算](https://github.com/the-omega-institute/trureturing-books/pull/3607#issuecomment-7254774671)

同一单纯形剖分还承载着离散规范变分。其代数基础是单纯形上边缘算子的幂零性（离散比安基与无旋恒等式的原型）。以下两条恒等式的公理闭包为空。

::: {.theorem #thm-ou-ch10-coboundary-zero title="单纯形上边缘算子的零公理幂零律" lean="D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0 D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1"}
设 $V$ 为任意顶点类型，$(A, G)$ 为满足加法交换群律 `G.Laws` 的代数结构，记 $C^0(V, A) = V \to A$、$C^1(V, A) = V \to V \to A$ 与 $C^2(V, A) = V \to V \to V \to A$，并在其上定义单纯形上边缘算子

$$
\begin{aligned}
(d^0 f)(x, y) &:= f(y) - f(x), \\
(d^1 e)(x, y, z) &:= \bigl(e(y, z) + e(x, y)\bigr) - e(x, z), \\
(d^2 F)(x, y, z, w) &:= \bigl(F(y, z, w) + F(x, y, w)\bigr) - \bigl(F(x, z, w) + F(x, y, z)\bigr).
\end{aligned}
$$

则对一切 $f \in C^0(V, A)$、$e \in C^1(V, A)$ 及任意顶点 $x, y, z, w \in V$，两条零公理等式严格成立：

$$
d^1(d^0 f)(x, y, z) = 0, \qquad d^2(d^1 e)(x, y, z, w) = 0.
$$

:::

::: proof
第一式直接展开 $(d^1(d^0 f))(x, y, z) = \bigl((f(z) - f(y)) + (f(y) - f(x))\bigr) - (f(z) - f(x))$，中间项 $f(y)$ 在交换群加减下两两消去，归零。第二式展开 $(d^2(d^1 e))(x, y, z, w)$ 的四个三角面项后，利用交换群结合律与交换律重排，正部与负部均精确化简为 $\bigl(e(z, w) + e(y, z) + e(x, y)\bigr) - e(x, w)$，相减恒为零。该声明在 Lean 4 内核中的公理闭包为空（`axioms: []`）。完整证明由 Lean 内核检查。
:::

[@thm-ou-ch10-coboundary-zero] 奠定了单纯形复形上的零公理正合骨架；但要从离散几何真正走向物理引力子，必须检验动力学传播子、时间反射正性与外曲率剪切。

## 10.2 长波自旋二传播子、时间反射正性与剪切约束 {#sec-ch10-spin2-reflection-shear}

离开等边拓扑模型，转向允许平方边长连续微扰的四维周期弗罗伊登塔尔—库恩（Freudenthal–Kuhn）坐标链剖分。在平直背景度量 $g = I - J/5$ 上（每个平移胞含 $15$ 条无向边、$50$ 张三角面与 $24$ 个四单纯形，所有角亏 $\delta_h = 0$），取裸欧氏雷吉作用 $S_R = \sum_f A_f\delta_f$ 与标准线性源耦合，将 $15$ 个胞内边长自由度拆为 $10$ 个慢变度量方向 $h$ 与 $5$ 个在零动量处严格有隙的非度量方向。下文的交叉动能符号及铰链修正所用的平直背景下的平方边长动能矩阵为 $K_{\rm full}=-D^2S_R/\sqrt5$。

在这个平直背景上，哪些边长变化会留下可读的曲率？`CERT` 先看长波极限。五个生成方向两两张成十个平面，其截面读数在十维 Weyl 张量空间上的秩为五。对纯 Weyl 曲率，或扣除已知的 Ricci 贡献后，这十个读数能恢复 Weyl 曲率的五个独立组合。剖分还含另一类三角形，一条边沿单个生成方向，另一条边沿另外两个生成方向之和。加入这十五个平面后，读数能恢复一点处代数曲率张量的全部二十个分量。在有限晶格间距上，二十五个读数由顶点星内的角亏一阶变分加权得到，作用于每个傅里叶特征标的十五个平方边长振幅。在例外的非平凡特征标上，读数的秩为七，因而漏掉四个额外的边长方向。在平凡特征标上，读数全为零。若保留顶点周围全部 150 个铰链角亏的一阶变化，则在每个非平凡傅里叶特征标上，十五个平方边长振幅中，恰有四个由移动顶点产生的方向不可见。[平面的两条对称轨道、局部角亏构造与逐动量秩](appendix-a-regge-stability.md#ou-regge-sectional-curvature-rank)

`CERT` 第 10.3.2 节另一个主阶反演把平移胞内 50 个铰链按交换链式三角形的两个相继步长配对。每对取一个角亏的一阶变分并乘以 $\sin(\theta_h^0)$，其中四价代表有十五个（$\theta_h^0=\pi/2$），六价代表有十个（$\theta_h^0=\pi/3$）。对以三角形首顶点为原点的黎曼正规坐标二阶曲率微扰和常值非度量微扰，每对的两行相等。在复算所用的基下，有理 $25\times25$ 矩阵的行列式为 $-2{,}660{,}511{,}744$，可反求二十个曲率分量和五个非度量分量。[第 10.3.2 节](ch10-s03-finite-hinge-loads.md#sec-ch10-curved-5432-cubic) · [曲率反演复算](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-hinge-curvature-inverse.py)

### 10.2.1 守恒源极点、两螺旋度与十种时间切片的反射正性 {#sec-ch10-propagator-slices}

下文的带符号极点和静态势核均沿用上述线性源耦合，采用平方边长的 Hessian $K=-D^2(S_R/\sqrt5)$。精确展开其中点傅里叶（Fourier）符号并作舒尔消元后，重非度量块仅从 $O(|k|^4)$ 起修正度量动能。施加四维规范固定函数 $F(h) = h k^\sharp - \tfrac{1}{2}k\operatorname{tr}_g(h)$ 并加入 $2\|F(h)\|_g^2/20$，二次型化为标准菲尔茨—泡利（Fierz–Pauli）张量 $k^2\bigl(h:h - \tfrac{1}{2}(\operatorname{tr}_g h)^2\bigr)/20$。对一对有界守恒边源，分别以 $T$ 和 $S$ 表示它们在傅里叶动量 $-k$ 和 $k$ 处诱导的度量应力。把中点坐标下的源配对限制在度量扰动 $\delta q_e=e^{\mathsf T}he$ 上，就得到这两个应力。求逆给出下式的长波传播子。[守恒源长波核证书](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-regge-conserved-source.py)

$$
\frac{20}{k^2}\!\left(T:S - \frac{1}{2}\operatorname{tr}_g T\,\operatorname{tr}_g S\right) + O(1), \qquad k^2 = k^{\mathsf T} g^{-1} k.
$$

极点分母中的逆度量 $g^{-1}=I+J$ 也出现在质量参数为 $139/40$ 的五步外尔算子的三个轻分支上。在规范场的导数主部取 $k=(1,-1,0,0)^{\mathsf T}$，由这个逆度量算得[两个横向色场偏振](appendix-h-native-principal-geometry.md#sec-ou-apph-native-principal-periodic)的代价分别为 $40$ 和 $8$。无论六类坐标元方格各取何种正刚度，裸规范作用量都给这两个偏振相同的代价 [@thm-ou-apph-native-principal-geometry]。现在回到守恒源传播子，对其长波首项作标准威克（Wick）延拓至洛伦兹度规 $\eta = \operatorname{diag}(-1, 1, 1, 1)$，沿零锥动量 $k \propto (1, 0, 0, 1)$ 施加源守恒 $T^{0\nu} = T^{3\nu}$，极点留数分子精确化为

$$
\frac{1}{2}\lvert T^{11} - T^{22}\rvert^2 + 2\lvert T^{12}\rvert^2 \ge 0.
$$

它在物理源空间上严格半正定且秩恰为 $2$；绕传播轴转动角度 $\theta$ 时，双分量 $(T^{11} - T^{22}, 2T^{12})$ 以二倍角 $2\theta$ 旋转，正好给出两个正留数的**无质量自旋二洛伦兹螺旋度 $\pm 2$**。在静态单位质量密度源下，分子取 $1/2$，于该归一化下给出静态势核 $10/|p|^2$（实空间 $10/(4\pi r)$）。这一计算确认了：只要给定欧氏雷吉作用，长波线性极限确实承载两个自旋二自由度。

附录从平方边内积推导裸高斯场的留数，并用三层守恒源检验几何反射。 [平方边内积与时间反射](appendix-h-regge-edge-norm.md#ou-regge-tt-edge-norm)

要检验两个横向无迹（TT）偏振的极点留数是否相等，固定镜面与横向方向。设各尺度的守恒源交换 $G(w)=\gamma E(-1+\gamma w)$ 由反射偶接触项与谱项 $\int_{[0,\infty)}\gamma\,d\nu(u)/(1-u+\gamma uw)$ 组成，其中 $\gamma\downarrow0$，$\nu$ 是有限半正定矩阵测度，接触项在平方频率中至多为仿射，因而在 $w$ 中也是如此。对 $u>0$ 令 $x=(1-u)/(\gamma u)$。记 $L$ 为 $G$ 在 $\pm3i$ 的仿射插值。对 $f_x(w)=1/(x+w)$，按有向差 $(\delta_0 f)(a,b)=f(b)-f(a)$ 取 $3i$ 与 $-3i$ 处的值之差，再除以 $6i$，得斜率 $-1/(x^2+9)$，故插值式为 $(x-w)/(x^2+9)$。[《OMEGA 数学》§9.2 的零阶上边缘](https://github.com/the-omega-institute/trureturing-books/blob/af3f5e04e7c13c6cad271f0374e5ada7c871e6f4/books/omega-math/zh/ch09-telescoping-stokes-and-arc-manifold.md#L70)

扣除仿射项后，$H(w)=(G(w)-L(w))/(w^2+9)$。由核函数计算可得正谱表示及其锐误差界。 [横向无迹通道在非实频率处的锐误差界](appendix-h-regge-edge-norm.md#ou-regge-tt-nonreal-bound)

令 $P$ 为双 TT 投影，$b>0$。目标 $bP/w$ 的插值为 $-bwP/9$，相应的 $H$ 为 $bP/(9w)$。因此，允许扣除仿射项时，$G$ 在非实域局部一致趋于 $bP/w$ 的充要条件是 $R_1\to bP/9$、$I_1\to0$ 且 $\operatorname{tr}(R_2-R_1)\to0$。插值及在 $-i,-2i$ 处求值给出必要性。用误差界并从 $G$ 扣除 $L+bwP/9$，即得充分性。

在几何镜面 $y_1=y_2$ 上，横向 $(1,-1,-1)$ 的物理因子在 $X+X^{-1}$ 中的根包括 $10$ 和 $62/5$。[几何镜面上的极点位置复算](https://github.com/the-omega-institute/trureturing-experiments/issues/259#issuecomment-7253233047)

取 $z=(2-X-X^{-1})/8$、$\gamma=3/10$ 和 $w=(z+1)/\gamma$，两处位置就是 $w=0,-1$。算例取留数 $P$ 和 $10S$，其中 $S=I-P$ 投影到横向迹通道。代入得 $H=P/(9w)+S/(1+w)$，故 $R_1=P/9+S/2$、$I_1=-S/2$、$R_2-R_1=3S/10$。这组读数检出了距壳一个展宽单位的迹极点。对实际旋转后的雷吉交换，仍须由守恒源核建立正矩阵转移谱和统一的一层接触界。

若极点位置可自由取值，前三项读数相容于秩二与秩三的壳上留数。**手工推导。** 在滤波后的正矩阵谱类中，考虑

$$
H_*(w)=\frac{P/9+3S/8}{w}+\frac{17S/8}{4+w}.
$$

按 $u=(1+\gamma x)^{-1}$，以质量位置 $x=0,4$ 的各滤波权 $W$ 对应原权 $u(x^2+9)W$，故它也是原正谱表示的一个例子。原算例与 $H_*$ 的迹通道读数 $e^*R_1e$、$e^*I_1e$、$e^*R_2e$ 都是 $1/2,-1/2,4/5$，其中 $e$ 为横向迹的单位向量，$S=ee^*$。TT 块相同，三个矩阵读数也相同，但 $H_*$ 的滤波壳上留数具有第三条正方向，迹通道权为 $3/8$。

再读同一展宽下的 $e^*I_2e$，就能辨认原算例。令 $d\rho_e=e^*d\rho\,e$。直接通分得到

$$
0\le\int\frac{(x-1)^2}{(1+x^2)(4+x^2)}\,d\rho_e(x)
=e^*\left(\frac{R_2}{4}+\frac{2I_1-I_2}{3}\right)e.
$$

只固定 $\operatorname{tr}(R_2-R_1)=3/10$ 也够，因为 $R_2-R_1\succeq0$ 蕴含 $e^*R_2e\le4/5$。若附加读数为原算例的 $e^*I_2e=-2/5$，右边至多为零。于是迹谱支撑在 $x=1$，并用尽 $R_2-R_1$ 的迹。TT 块在 $R_2-R_1$ 中为零，而其积分核只在 $x=0$ 处为零，故 TT 谱支撑在 $x=0$。两个支撑不交，矩阵谱的正性迫使交叉块为零。再由 $R_1$ 读出两处权 $P/9$、$S$，唯一恢复 $H$。若前三项准确、附加项误差至多为 $\varepsilon$，滤波在壳迹权的锐上确界在小容差下为 $4\varepsilon/3-10\varepsilon^2/9$。固定矩阵增量时此式覆盖 $0\le\varepsilon\le9/20$，只固定增量的迹时覆盖 $0\le\varepsilon\le3/10$。[全部容差的锐界与正谱构造](appendix-a-regge-stability.md#sec-ou-regge-trace-readout-tolerance)

在四维平直线性极限中，设实欧氏曲率协方差旋转协变，具有正的洛伦兹质量谱，允许有限次局域紫外减除，并在两个插入端满足包含接触项的微分 Bianchi 恒等式。把曲率的任一对反对称指标视为二形式 $\omega$，在全部有序三元组上取 $F(x,y,z)=(p(x)+p(y)+p(z))\omega(y-x,z-x)$。展开 $\delta_2F(0,x,y,z)$ 的四项，得到 $(p\wedge\omega)(x,y,z)$，由 Bianchi 恒等式知其为零。取 $p(v)=1$，在 $(0,v,x,y)$ 上代入同一恒等式，得 $\omega=p\wedge\omega(v,\cdot)$。对两对指标各用一次便得 $R=D(p)h$，其中 $D(p)h$ 由 $p_a p_c h_{bd}/2$ 对 $a,b$ 与 $c,d$ 分别交换取交错和得到。[《OMEGA 数学》§9.2 的四项上边缘](https://github.com/the-omega-institute/trureturing-books/blob/d01076093b6a89f08f3a2ec594b89956ade25285/books/omega-math/zh/ch09-telescoping-stokes-and-arc-manifold.md#L70)

取 $p=t e_0$、$s=t^2$，横向迹 $X=2\sum_{i=1}^3R_{0i0i}=s\operatorname{tr}h_\perp$，其中 $h_\perp$ 是空间块。自旋二投影的扣迹系数在无质量极化平面上为 $1/2$，在有质量静止系中为 $1/3$。$D$ 消去含 $p$ 的纵向项，故延拓后的分子用 $I_3$ 收缩分别给出 $3-9/2$ 和 $3-9/3=0$。按 $h_{\mu\nu}=\phi\eta_{\mu\nu}$ 归一化的零质量标量给出 $9$。

局域接触项从 $s^2$ 起。固定非零 $p$ 后，旋转将横向对称张量分为迹与无迹两块，因此 $k$ 次齐次接触项可写成 $s^{k/2-2}N$，其中 $N=D(\alpha I+\beta\,\delta\otimes\delta)D^\top$，$I$ 为对称张量空间上的恒等算子。旋转 $-I_4$ 排除奇次项。零次或二次项若为多项式，则 $N$ 必须可被 $s$ 整除。在复零模长点 $(1,i,0,0)$，以 $2(R_{0202}-R_{0303})$ 和 $2(R_{0202}+R_{0303})$ 收缩 $N$，分别得到 $2\alpha$ 与 $2\alpha+4\beta$，两者都必须为零。

记双螺旋度与零质量标量的极点权重为 $a,b$，并以 $u=m^2$ 记质量变量。洛伦兹零模长动量 $(1,1,0,0)$ 附近，$2R_{0202}$ 的标量谱系数有正下界，故曲率谱的局部有限性给出 $\rho_0((0,u_*])<\infty$，其中 $\rho_0$ 是正质量标量测度，$u_*>0$ 充分小且固定。于是

$$
\frac{\langle XX\rangle_E}{s}=-\frac{3a}{2}+9b+9\int_{(0,u_*]}\frac{s}{s+u}\,d\rho_0(u)+O(s).
$$

即使正质量谱在零处累积，积分也由支配收敛趋于零。因此完整曲率协方差的普通正性要求 $b\ge a/6$。短边与长边的平方长度扰动按 $3:1$ 加权时，谱旋转后的裸高斯场给出一个算例。由二十五个截面差分式重建的线性化 Riemann 曲率协方差在两个插入端都满足微分 Bianchi 恒等式，对严格支撑在正时侧的曲率检验函数（包括只检验 Weyl 分量的函数）满足时间反射正性。这一归一化给出 $a=20$、$b=20/3=a/3$，满足上述下界。对含物质耦合的完整手征–雷吉相互作用理论，其缩放极限中的 Bianchi 恒等式与分离点 Weyl 协方差的时间反射正性仍待验证。[曲率重建与反射正性](appendix-h-regge-edge-norm.md#ou-regge-tt-edge-norm)

在平直手征–雷吉原胞中，取两个同一时间片内的铰链曲率读数。令 $e_i$ 为坐标基，$h=e_1+e_2$，$x=vh-ue_3$，$y=wh-ue_4$，$g_0=I-\mathbf1\mathbf1^{\mathsf T}/5$。计算取三条有限支撑亏角行 $R_i$ 的主符号 $P_3=xx^{\mathsf T}$、$P_4=yy^{\mathsf T}$、$P_{34}=(x+y)(x+y)^{\mathsf T}$ 为输入，并取它们与几何删除列 $v_0$ 配对的首项为 $20\operatorname{tr}(P_i g_0)$。令 $J=3(R_3+R_4)-4R_{34}$。标量 Laurent 符号可交换，所以 $L_3=(R_3v_0)J-(Jv_0)R_3$ 和 $K=(R_3v_0)R_4-(R_4v_0)R_3$ 都消去 $v_0$。记 $\alpha=x^{\mathsf T}g_0x$、$\beta=x^{\mathsf T}g_0y$、$\gamma=y^{\mathsf T}g_0y$、$\Delta=\alpha\gamma-\beta^2$，并令 $U=xy^{\mathsf T}+yx^{\mathsf T}$。$J$ 的主符号为 $-P_3-P_4-4U$，代入即得 $L_3,K$ 的主应力 $S,T$：

$$
T/20=\alpha P_4-\gamma P_3,\qquad (S+T)/20=-4\alpha U+8\beta P_3.
$$

用张量内积 $(M,N)=\operatorname{tr}(Mg_0Ng_0)$，两个秩一项的配对为 $(ab^{\mathsf T},cd^{\mathsf T})=(b^{\mathsf T}g_0c)(d^{\mathsf T}g_0a)$。逐项展开得到 $S,T$ 的 Gram 矩阵：

$$
G=800\alpha\Delta\begin{pmatrix}\gamma+16\alpha+8\beta&-\gamma-4\beta\\-\gamma-4\beta&\gamma\end{pmatrix}.
$$

括号内矩阵的行列式为 $16\Delta$。展开三个向量内积得 $\Delta=4u^2F/5$，其中 $F=\tfrac12[u^2/2+v^2+w^2+(u+v+w)^2]$ 对非零动量 $\xi=(u,v,w)$ 为正。因此 $u\ne0$ 时 $G$ 的秩为二。在载波轴 $v=w=0$ 上，代入 $(\alpha,\beta,\gamma)=u^2(4,-1,4)/5$，得到 $G=u^8\operatorname{diag}(4608,1536/5)$。两条轴向读数正交，点动量谱强度之比为 $15:1$。[原胞的秩与轴向强度复算](https://github.com/the-omega-institute/trureturing-experiments/blob/63208158b4e5e50b6008a59bf8a7555805617352/experiments/ch39-omega-research/replay/ch39-regge-flat-cell.py)

当 $u\ne0$ 时，由第三、四分量可见 $x,y$ 线性无关，又都湮灭协向量 $(1,-1,0,0)$ 和 $(u/2,u/2,v,w)$，故张成这两个约束切出的二维屏面。$S,T$ 的 $g_0$ 迹均为零，结合 Gram 秩可知，它们张成屏面上的对称无迹张量空间。在有向正交标架 $q_1,q_2$ 中，圆偏振向量 $q_1\pm i q_2$ 的旋转相位经张量平方给出自旋权 $\pm2$。

设零温缩放先取大盒，再以固定 $p>0$ 令 $r=pa\to0$，并假定两读数的联合极点为 $fG/[2(s^2+F)]$，其中共同平方包络 $f$ 几乎处处为正，并使两包方差有限。$e^{-\sqrt F|z|}$ 的傅里叶变换为 $2\sqrt F/(s^2+F)$，故用相位 $e^{ispt}$ 和测度 $ds/(2\pi)$ 作逆变换，得到时间核 $e^{-E|t|}/(4\sqrt F)$，其中 $E=p\sqrt F$。裸谱 $G/(4\sqrt F)$ 按 $O(|\xi|^7)$ 连续趋于零。固定宽度包的两种强度分别由 $fG_{ii}/(4\sqrt F)$ 对动量积分给出。

从该极点重建的一粒子内积，是屏面张量内积对 $d\mu=f\,d^3\xi/(4\sqrt F)$ 的积分。空间平移在动量中乘以傅里叶相位。若某向量与 $S,T$ 的所有平移正交，则它与 $S,T$ 的逐点配对乘上 $d\mu$ 给出两个有限测度，有限性由柯西–施瓦茨不等式保证。两测度的傅里叶变换都为零，故两种配对几乎处处为零。逐点张成性迫使该向量为零，因此无质量壳 $E=p\sqrt F$ 上的动量重数几乎处处为二。仍须从完整手征–雷吉积分导出这个联合极点，验证完整曲率协方差的 Bianchi 恒等式与分离点外尔协方差的时间反射正性，并计算含物源插入的混合关联以确定普适耦合。

然而，在欧氏格点上构造正定希尔伯特空间还需要**时间反射正性**。在 $g = I - J/5$ 的四维单纯形格上，若要求每个四单纯形只跨越相邻两层时间片，忽略正负号后恰有 **$10$ 种**无向原始时间切片 $h(x) = g(v_i - v_j, x)$（$1 \le i < j \le 5$，其中 $v_1,\dots,v_4$ 为坐标基，$v_5 = -\sum_{m=1}^4 v_m$）。对任何保持该层反射对称的非负玻色局域权重，两层法向平移的转移算子精确分解为 $T = AA^\dagger \ge 0$，包含紧支撑及分数次零点面权。[十种切片与两层 Gram 示例 `slice_checks`、`transfer_example`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-simplex-reflection-slices.py#L6)

另取单份零点规范模型。原计算给出有限切片上的全体非真空转移谱界 $\lambda_j/\lambda_0\le q^2$，其中 $q$ 是单边条件影响的上界。对第 11485 至 11490 个正零点分别作如下条件计算。假设在每个满足规范与牛顿标定的高度上均有 $0\le q\le 3735/10^8$，且每个面只用一份未放大的权重，则无量纲能隙满足 $a\Delta E=-\log(\lambda_1/\lambda_0)\ge-2\log(3735/10^8)>20.39$，其中 $\lambda_1$ 为最大的非真空转移本征值。这是对所设影响界的数值推论，与转移本征值重数无关。六个真实零点的输入区间及相应影响界尚未核验。[有限切片转移能隙的出处](https://github.com/the-omega-institute/trureturing-experiments/blob/f4f7604fcbd6830b8671ff7b1af7f00773aeceaa/experiments/ch39-omega-research/README.md#L1937) · [转移能隙复算](https://github.com/the-omega-institute/trureturing-experiments/blob/f4f7604fcbd6830b8671ff7b1af7f00773aeceaa/experiments/ch39-omega-research/replay/ch39-transfer-gap.py)

在无限裸交叉链上，投影动量为 $(t+s,t+s,t-s,t-s)$，精确动能为 $K=(12-2T^2-TV)/20$，其中 $T=2\cos t$、$V=2\cos s$。当 $|V|<2$ 时，时间特征根 $a=(-V+\sqrt{V^2+96})/4$、$b=(-V-\sqrt{V^2+96})/4$ 满足 $a>2$、$b<-2$。两点函数为 $C_n=c x^{|n|}+d y^{|n|}$，其中 $c,d>0$、$0<x<1$、$-1<y<0$。在偶数片上取两步传递，两支的传递本征值 $x^2,y^2$ 均为正。令格距 $\ell\to0$，固定物理横向动量 $p\ne0$，取 $s=\ell p$，沿偶数片使 $\ell|n|\to\tau$，则 $\ell C_n\to(\sqrt5/|p|)\exp(-|p|\tau/\sqrt5)$。在 $V=2$ 和 $V=-2$，根对 $(a,b)$ 分别为 $(2,-3)$ 和 $(3,-2)$。各端点的无质量传递因子落在单位圆上，未投影协方差因而奇异。

原始切片 $n=x_1-x_2=0$ 上的三层边源检验的是经谱旋转的完整裸高斯场。上面的转移算子分解适用于所述的非负局域权重。固定非零空间动量，设一个时间反射偶的守恒 TT 源具有归一化协方差 $C_m=\mathbb E\Re(\zeta^m)$。每条历史抽取一枚纵标满足 $|\gamma|>14$ 的非平凡黎曼零点，各拍复用同一旋转。临界线结论给出 $\rho=1/2+i\gamma$。取凯莱尺度 $1/2$，令 $q=2\gamma+\mathbf k$，其中 $\mathbf k$ 为传播轴上的单位纯虚四元数。对横向向量 $v$ 有 $qv\bar q=q^2v$，故齐次伴随作用 $qv\bar q/|q|^2$ 在横向平面的相位是 $z=(2\gamma+i)/(2\gamma-i)=1-1/\rho$。TT 偏振转过两倍角，故 $\zeta=z^2$，且 $0<|1-\zeta|=2|\gamma|/(\gamma^2+1/4)<1/7$。在第 $1,2$ 层取系数 $(1,-1)$，反射 $n\mapsto\epsilon-n$ 的配对是 $Q_\epsilon=C_{2-\epsilon}-2C_{3-\epsilon}+C_{4-\epsilon}$，其中站点反射取 $\epsilon=0$，链路反射取 $\epsilon=1$。由 $(1-\zeta)^2=-|1-\zeta|^2\zeta$，得 $Q_\epsilon=-\mathbb E[|1-\zeta|^2\Re(\zeta^{3-\epsilon})]$。再由 $|1-\zeta^k|\le k|1-\zeta|$ 得 $\Re(\zeta^k)=1-|1-\zeta^k|^2/2\ge1-k^2/98$。因此，对这些纵标上的任意概率权，$B=\mathbb E|1-\zeta|^2>0$，且 $Q_0\le-89B/98$、$Q_1\le-94B/98$。仍须从雷吉–球壳耦合作用量导出同一源的欧氏时间协方差和极点绝对留数，并用导出的协方差检验反射配对。[三层边源的反射见证](appendix-h-regge-edge-norm.md#ou-regge-geometric-three-layer) · [《OMEGA 数学》§5.3 的齐次伴随公式](https://github.com/the-omega-institute/trureturing-books/blob/2c1bff7593f8085ff5ac9667624e4c8f0c0c2b7d/books/omega-math/zh/ch05-rational-cayley-rotations.md#L189) · [临界线冻结声明](https://github.com/the-omega-institute/trureturing/blob/a0438196a25284549862cd6600de7567d1a355ba/D5/S3/Zeros/GRH.lean)

反射正性也可以直接用格上的一组尺子检验。取时间 $n=y_1-y_2$，在每一片对步长 $(1,1,0,0)$ 的边平方长度扰动求和，再取相邻三片的二阶差分。对每个铰链放一个伯努利标记，并把共轭二次作用的两支负逆等权平均。在三十周期格上，用十二个连续的正侧差分作源，反射矩阵在每个 $0<\eta\le1/250$ 都有六个正方向和六个负方向，其中 $\eta$ 是角亏方差项的系数。原系数约为 0.0036932，落在这个区间内。即使只看这些守恒边源，这一具体传播核也无法给所选时间切片定义正的反射内积。直接读一个同片三角铰链的角亏，在十六周期格也得到严格的负反射量。格上的五个生成向量可任意置换，因而十种相邻层原始时间切片都能读到相应负方向。[有限格的反射矩阵与惯性复算](https://github.com/the-omega-institute/trureturing-experiments/blob/b84ff28160734a6bfe71fa378b9d1808cfd3d9fa/experiments/ch39-omega-research/replay/ch39-regge-reflection-inertia.py) · [角亏复算](https://github.com/the-omega-institute/trureturing-experiments/blob/127310b717a4a17ad14b7f998c28743b83d38d55/experiments/ch39-omega-research/replay/ch39-regge-hinge-time-reflection.py) · [十种切片的整数等距](https://github.com/the-omega-institute/trureturing-experiments/blob/35748ba7e5b2ae9157bebc8ce8c3ff90c0b2dd3c/experiments/ch39-omega-research/replay/ch39-regge-ten-reflection-sources.py)

交叉扇区定义在对角时间 $n=\sum_i x_i$ 与横向坐标 $m=x_1+x_2-x_3-x_4$ 同奇偶的棋盘子格上。固定 $m$ 的半片映射 $(n,m)\mapsto(1-n,m)$ 将格点送出该子格。横向动量 $s$ 和 $s+\pi$ 表示同一切片动量，且 $C_n(s+\pi)=(-1)^n C_n(s)$。因此 $y(s)=-x(s+\pi)$，两步传递谱保持不变。令 $H_{ij}(s)=C_{i+j+1}(s)$、$D_{ij}=(-1)^i\delta_{ij}$，则 $H(s+\pi)=-D H(s)D$，所以动量代表换成 $s+\pi$、源相应换成 $Df$ 时，二次型变号。裸核在 $s=\pi/2$ 的八片周期链上，两种动量代表的首个 $2\times2$ 块均为对角元零、非对角元 $5/6$。两处都用同一固定源 $(1,-1)$ 时，两次读数均为 $-5/3$。[八片固定横坐标计算 `verify`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-regge-cross-transfer.py#L9)

枚举剖分与度量的 $240$ 阶点群可知，保持该扇区并反转 $n$ 的格点对合分为两类。站点型 $(n,m)\mapsto(c-n,m)$，其中 $c$ 为偶数。PT 型 $(n,m)\mapsto(c-n,d-m)$，其中 $c\equiv d\pmod 2$。在站点型反射下，裸雷吉交叉扇区对每个 $0<s<\pi$ 都反射正。取时间周期为偶数 $N$、横向反周期长度 $M$ 为四的倍数的棋盘子格。设标量协方差 $C$ 平移不变，满足 $C(\Delta n,\Delta m+M)=-C(\Delta n,\Delta m)$，且分别关于时间和横向位移为偶。半片 PT 反射可选取原点写成 $(n,m)\mapsto(1-n,d-m)$，其中 $d$ 为奇数。取正半边 $1\le n\le N/2$ 和它模 $N$ 的反射像。反射正性成立当且仅当 $C$ 在每个模 $N$ 非零的时间间隔处为零。切片动量没有自共轭模式，改变构成实值检验的复模式的相位可使反射型变号，因此反射正性迫使每个反射傅里叶块为零。正半边给出的时差 $n+n'-1$ 遍历模 $N$ 的所有非零剩余类。

在约化棋盘上，只在两点放置源就能分辨这两种格点反射。在 $(n,m)=(2,2)$ 与 $(2,-2)$ 放置符号相反的单位权重，两个方向均取周期边界。在 $8\times8$ 盒上，裸交叉偏振的反射配对除以普通方差，对站点反射 $(n,m)\mapsto(-n,m)$ 为 $19/51$，对兼有空间反转的半片反射 $(n,m)\mapsto(1-n,1-m)$ 为 $-13/51$（`NUM`）。两个周期共同趋于无穷时，采用裸符号 $K$ 或修正符号 $K'$ 的投影交叉协方差都保留这两个符号（`ARGUED`）。[有限盒与无限体积的计算](appendix-a-regge-stability.md#ou-regge-two-point-cross-source)

裸雷吉交叉扇区的第二模式在长波极限的能隙为 $\operatorname{arcosh}(3/2)$。修正符号 $K'=(6+V^2)/10-VT/4$ 消去该模式，在棋盘子格上保持局域性及长波主项 $t^2/2+s^2/10$。当 $0<|V|<2$ 时，唯一的时间特征根为 $T=2(6+V^2)/(5V)$，在 $|V|=2$ 时到达无质量端点 $T=V$。当 $V=0$（$s=\pi/2$）时，所有时间动量上均有 $K'=3/5$，其逆只有时间接触项，时间特征方程没有有限根。[反射分类与第二模式的消去](https://github.com/the-omega-institute/trureturing-experiments/blob/0987c3cc83f40918fedaa72d271eab91cb526646/experiments/ch39-omega-research/replay/%E4%BA%A4%E5%8F%89%E6%89%87%E5%8C%BA%E8%B4%9F%E6%AF%94%E7%8E%87%E6%94%AF%E7%9A%84%E8%A7%84%E8%8C%83%E6%9C%AC%E6%80%A7%E4%B8%8E%E5%AF%B9%E8%A7%92%E5%88%87%E7%89%87%E5%8F%8D%E5%B0%84%E5%88%86%E7%B1%BB.md) · [精确复算 `point_group`、`check_chains`、`check_checkerboard`、`check_modified`](https://github.com/the-omega-institute/trureturing-experiments/blob/0987c3cc83f40918fedaa72d271eab91cb526646/experiments/ch39-omega-research/replay/ch39-cross-branch-reflection-classification.py)

`MODEL` 为匹配 $K'$，取铰链角亏加权和的平方项系数为 $1/20$。四维作用 $-S_R/\sqrt5+S_{\rm hinge}$ 在二次阶给出这一标量修正，并作用于全部 15 种边。这十个加权角亏和的线性化行探测由两两生成元张成的第一轨平面上的截面曲率。铰链修正在局部平坦的四维实现上为零。用十族三角片的内禀角亏平方的加权和替换铰链修正，在平坦背景上得到相同的 Hessian。如何从共同的微观物质–引力测度推出这一系数，以及如何证明连续统重建，仍是开放问题。[附录 A 的第一轨铰链构造](appendix-a-regge-stability.md#ou-regge-ten-sheet-action)

`NUM` 取对角时间，在时间周期、横向反周期的投影 $8\times4$ 棋盘子格上，若高斯处方保留修正作用的混合向量扇区协方差，则两种站点反射均不满足反射正性。所用正侧平方边长观测量的边中点满足 $0<n<4$，其见证边的端点可以落在固定切片 $n=0$ 和 $n=4$。双偶扇区的两个负模也使完整的未旋转投影高斯权无法归一化。[铰链构造与有限盒反射证书](appendix-a-regge-stability.md#ou-regge-ten-sheet-action)

以上站点正性只属于交叉扇区，而且只针对对角时间 $n = \sum_i x_i$。这条切片不在前述 $10$ 种原始切片之内：每个四单纯形沿 $n$ 跨越五层，原始切片上的分解 $T = AA^\dagger$ 在这里不适用。在同一投影动量族上，点式对称 $(12)$、$(34)$ 还分出两个与交叉扇区解耦的螺旋度 $\pm 1$ 向量扇区。其中的度规分量 $u \otimes k_\perp$ 在连续极限只剩接触项；物理螺旋度 $\pm 2$ 位于交叉偏振与正偏振 $u_1 u_1 - u_2 u_2$。两个站点型反射互换这两个向量扇区并满足 $\Theta(12)\Theta = (34)$，所以对任何协方差在这两个点式置换下不变的理论，向量扇区的站点反射型式都是纯非对角的：反射正当且仅当跨面的规范不变关联全部为零。裸雷吉的向量扇区可归一，规范不变行列式 $c = (2T^2 + 7 - 2\sin t\sin s)/25 \ge 1/5$，不含无质量极点；但在每个横向动量上，它都带有两个截断尺度的有隙格点模，能隙满足 $\ln 2 \le E \le \operatorname{arcosh}(3/2)$，二步传递本征值为负。因此它在对角切片的两个站点型反射下不反射正，横向反周期 $8 \times 4$ 盒上的局域见证给出反射期望 $-17/282$。只要共形模的处理不改变向量扇区的协方差，这一结论就与该处理无关；它不涉及长波螺旋度 $\pm 2$ 引力子，也不否定原始切片、其他单纯形作用，或无限体积中 PT 型反射的可能（[向量扇区的反射分类](https://github.com/the-omega-institute/trureturing-experiments/blob/6c0c783f5f6b1a0691611ae65607a3f018d4cebb/experiments/ch39-omega-research/replay/%E8%9E%BA%E6%97%8B%E5%BA%A6%E6%AD%A3%E8%B4%9F%E4%B8%80%E5%90%91%E9%87%8F%E6%89%87%E5%8C%BA%E7%9A%84%E6%A0%BC%E7%82%B9%E6%9C%89%E9%9A%99%E6%A8%A1%E7%A0%B4%E5%9D%8F%E5%AF%B9%E8%A7%92%E5%88%87%E7%89%87%E7%AB%99%E7%82%B9%E5%8F%8D%E5%B0%84%E6%AD%A3%E6%80%A7%E8%80%8C%E6%AD%A3%E5%81%8F%E6%8C%AF%E6%89%80%E5%9C%A8%E6%89%87%E5%8C%BA%E5%9B%A0%E5%90%AB%E5%85%B1%E5%BD%A2%E6%A8%A1%E4%B8%8D%E5%AE%9A.md) · [精确证书](https://github.com/the-omega-institute/trureturing-experiments/blob/6c0c783f5f6b1a0691611ae65607a3f018d4cebb/experiments/ch39-omega-research/replay/ch39-regge-vector-sector-reflection.py)）。正偏振所在的扇区含共形模，二次型不定，高斯权不可归一，反射正性须先指定共形模的处理才有提法。在去掉零动量的整个约化环面上，这一扇区的惯性恒为五正、一负、二零，核恰为规范方向，所以把唯一的负方向作围道旋转在每个非零动量处都良定；取逐顶点的外尔重标度方向作负方向时，这一选择还在零动量处连续，而谱意义下的负本征线在零动量处没有连续延拓。旋转之后仍不反射正：对翻转外尔重标度方向的迹旋转（吉本斯—霍金—佩里共形因子旋转的格点类比）与在平方边长平直度量下取 $\lvert K \rvert$ 的谱旋转，在 $n$ 方向周期为 $8$ 的盒上，横向动量 $s = \pi/6, \pi/4, \pi/3, \pi/2$ 的四个块在两个站点型反射下全部失败；横向反周期 $8 \times 4$ 盒上的局域见证给出反射期望 $-270721840955/3088612034704$（迹旋转）与小于 $-0.137$（谱旋转）。迹旋转的失败在湮灭全部外尔重标度方向的观测量上已经出现，与旋转项无关。两种旋转都是模型选择。这组有限盒检验采用对角时间和投影动量族上的降维理论（[正偏振扇区的共形围道旋转](https://github.com/the-omega-institute/trureturing-experiments/blob/69984f1cb28f4d691551bc34867ee203e243fd2e/experiments/ch39-omega-research/replay/%E6%AD%A3%E5%81%8F%E6%8C%AF%E6%89%87%E5%8C%BA%E7%9A%84%E5%85%B1%E5%BD%A2%E5%9B%B4%E9%81%93%E6%97%8B%E8%BD%AC%E5%9C%A8%E6%8A%95%E5%BD%B1%E5%8A%A8%E9%87%8F%E6%97%8F%E4%B8%8A%E8%89%AF%E5%AE%9A%E8%80%8C%E4%B8%A4%E7%A7%8D%E6%A0%BC%E7%82%B9%E6%97%8B%E8%BD%AC%E4%B8%8B%E7%9A%84%E5%8D%8F%E6%96%B9%E5%B7%AE%E5%9C%A8%E6%89%80%E6%A3%80%E6%9C%89%E9%99%90%E7%9B%92%E4%B8%8A%E5%AF%B9%E5%AF%B9%E8%A7%92%E5%88%87%E7%89%87%E4%B8%A4%E7%B1%BB%E7%AB%99%E7%82%B9%E5%8F%8D%E5%B0%84%E5%9D%87%E4%B8%8D%E5%8F%8D%E5%B0%84%E6%AD%A3.md) · [精确证书](https://github.com/the-omega-institute/trureturing-experiments/blob/69984f1cb28f4d691551bc34867ee203e243fd2e/experiments/ch39-omega-research/replay/ch39-regge-plus-sector-conformal-rotation.py)）。把对角时间方向取成整条格链后，这一失败并不消失。固定横向动量，反射期望是单位圆上一个实解析函数的平均，有限盒是它的等距求和：迹旋转下被积函数是有理函数，谱旋转下另加一项由负本征投影给出的解析项。横向周期或反周期、横向长度为偶数 $M\le12$ 的盒共给出 $12$ 个非零横向动量类。在这些类上，迹旋转的局域见证在对角时间方向的无限体积中给出负期望，对各类的所有偶时间周期 $N\ge8$ 也有与 $N$ 无关的负上界。例如，$s=\pi/4$ 块的 $f_1$ 见证给出小于 $-0.0566$ 的一致上界。谱旋转在 $s=\pi/6,\pi/4,\pi/3,\pi/2$ 四个块上的无限体积值也为负。有限盒的负见证覆盖所有偶周期 $8\le N\le64$，以及各块分别从 $N=5118,2368,1246,474$ 起的偶周期。各块在 $64$ 与相应门槛之间的偶周期仍待判定。有限盒上的单个见证未必随盒增大保持：谱旋转下 $s = \pi/3$ 块上的那个局域见证在盒长 $14$ 至 $64$ 以及无限体积中翻为正，该块的失败由另一个局域见证承担。如果迹旋转或其他围道处方尚未指定全晶格协方差，这些降维检验仍无法判定横向无限体积的反射正性（[对角时间方向的无限体积](https://github.com/the-omega-institute/trureturing-experiments/blob/63208158b4e5e50b6008a59bf8a7555805617352/experiments/ch39-omega-research/replay/%E6%AD%A3%E5%81%8F%E6%8C%AF%E6%89%87%E5%8C%BA%E4%B8%A4%E7%A7%8D%E6%A0%BC%E7%82%B9%E5%85%B1%E5%BD%A2%E5%9B%B4%E9%81%93%E6%97%8B%E8%BD%AC%E5%9C%A8%E5%AF%B9%E8%A7%92%E6%97%B6%E9%97%B4%E6%96%B9%E5%90%91%E5%8F%96%E6%97%A0%E9%99%90%E4%BD%93%E7%A7%AF%E5%90%8E%E5%AF%B9%E6%89%80%E6%A3%80%E6%A8%AA%E5%90%91%E5%8A%A8%E9%87%8F%E4%BB%8D%E4%B8%8D%E5%8F%8D%E5%B0%84%E6%AD%A3%E4%B8%94%E8%BF%B9%E6%97%8B%E8%BD%AC%E4%B8%8B%E7%9A%84%E8%B4%9F%E6%9C%9F%E6%9C%9B%E6%9C%89%E4%B8%8E%E5%AF%B9%E8%A7%92%E6%97%B6%E9%97%B4%E6%96%B9%E5%90%91%E7%9B%92%E9%95%BF%E6%97%A0%E5%85%B3%E7%9A%84%E4%B8%8A%E7%95%8C.md) · [区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/63208158b4e5e50b6008a59bf8a7555805617352/experiments/ch39-omega-research/replay/ch39-regge-plus-sector-infinite-volume-reflection.py)）。

守恒源传播子的长波极点要给出牛顿单极，物质顶角须提供非零的常度量应力。记坐标基为 $e_i$，取时间步 $s=e_1-e_2$ 与空间基 $(b_1,b_2,b_3)=(e_1+e_2,e_3,e_4)$。令 $p_j=e^{i\theta_j}$，设 $K(p)$ 是连续的有限维正自伴转移矩阵，具有一个孤立、重数固定的本征值 $k(p)>0$，在三维空间动量的零点连通邻域内实解析且非常数。

对相位为 $q$ 的位移，记 $q^e=\prod_\mu q_\mu^{e_\mu}$、$p'_j=p_jq^{b_j}$。把平方边长变分的公因子二吸收入位移参数，边位移行就是 $G_e(q)=(q^e-1)e^{\mathsf T}$。假定连续的边顶角 $\mathcal J$ 与端点生成元 $\mathcal D$ 满足完整线性 Ward 恒等式。末端变换在传播之后作用，给出 $q^s\mathcal D K(p)$，初端变换在传播之前作用，给出 $K(p')\mathcal D$。用带的正交投影 $Q(p)$ 在两侧相乘，得到

$$
Q(p')\bigl[\mathcal JG(q)\bigr]Q(p)
=Q(p')\bigl[q^s\mathcal D K(p)-K(p')\mathcal D\bigr]Q(p)
=\bigl[q^s k(p)-k(p')\bigr]Q(p')\mathcal DQ(p).
$$

取投影后两行的任一固定矩阵元，分别记为 $J,D$。令 $u=\sum_j b_j\partial_{\theta_j}\log k$、$V=k(s+iu)$、$\tau=\sum_e J_e(p,1)ee^{\mathsf T}$。沿 $q_\mu=e^{ith_\mu}$，Ward 标量因子为 $it h^{\mathsf T}V+o(t)$。比较一次项得 $h^{\mathsf T}\tau=(h^{\mathsf T}V)D$。非零空间转移所对应的方向稠密，故该式对所有 $h$ 成立。对称性给出 $VD=D^{\mathsf T}V^{\mathsf T}$，左乘 $s^{\mathsf T}$ 得 $2kD=(Ds)V^{\mathsf T}$。记 $m=s^{\mathsf T}\tau s/2=kDs$，这里所有转置均为双线性转置，于是

$$
\tau=\frac m2(s+iu)(s+iu)^{\mathsf T}.
$$

另作一个模型假设，物理商删去空间伸缩 $e\mapsto e+10\epsilon P_s e$，其中 $P_s=I-ss^{\mathsf T}/2$。对 $g_0=I-\mathbf1\mathbf1^{\mathsf T}/5$，记 $\mathbf1=(1,1,1,1)^{\mathsf T}$，平方边长对 $\epsilon$ 在零处的导数为 $20e^{\mathsf T}g_0P_s e=2e^{\mathsf T}Ce$，其中 $C=10P_s^{\mathsf T}g_0P_s$。假定每个邻近入射动量的顶角在零转移时都湮灭此列 $v_e(1)=2e^{\mathsf T}Ce$。由 $Cs=0$ 得

$$
0=J(p,1)v(1)=2\operatorname{tr}(C\tau)=-m\,u^{\mathsf T}Cu.
$$

$C$ 在非零实空间向量上的二次型严格为正，所以 $u\ne0$ 处必有 $m=0$。解析性与非恒定性使这些点稠密，连续性遂给出带内各矩阵元的常应力均为零，包括零空间动量。带交叉需要另行分析。若修改物理商以保留牛顿单极，所得耦合仍须验证联合反射正性。

若物质普适地耦合到三比一边权方案的度量，弱引力透镜给出一项检验。假设在透镜尺度上自由极点保持无屏蔽，光沿度量的零锥传播。用围绕同一质量的非相对论运动标定牛顿常数，所得线性光偏折是爱因斯坦预言的 $3/5$，后牛顿空间曲率参数为 $\gamma=1/5$。以太阳引力场中卡西尼无线电时延实验报告的拟合值 $\gamma-1=(2.1\pm2.3)\times10^{-5}$ 为依据，这一预言与该尺度上的数据不相容。自由仿射 Higgs 模式的计算采用固定平直几何和恒等规范联络，并令铰链耦合为零。当 $0<\mu^2<12$ 时，径向模对均匀共形扰动的前向顶点非零。洛伦兹物质谱和跨物种普适耦合仍待建立。[极点比较、局域顶点与径向模](appendix-a-regge-stability.md#ou-regge-lens-monopole) · [B. Bertotti, L. Iess, P. Tortora, *A test of general relativity using radio links with the Cassini spacecraft* (2003), 摘要](https://doi.org/10.1038/nature01997)

若所有探针均通过守恒应力与同一无屏蔽度量耦合，加入正质量的张量和标量交换后，光偏折仍有上界。假设平直背景上的线性化曲率协方差满足两端微分 Bianchi 恒等式、普通欧氏正性，以及上文带局域减项的正洛伦兹谱表示。对静态点源，沿同一条光线积分实测径向加速度，得到相应的爱因斯坦偏折推断。一阶光偏折至多为该推断的 $3/4$，且此界可达。若只用一个半径标定爱因斯坦点质量公式，标定半径不超过光线的冲击参数（未偏折光线到点源的最短距离）时仍有同一上界。在更远处标定，偏折比可以任意大。[上界的证明与标定半径的反例](appendix-a-regge-stability.md#ou-regge-spectrum-lensing)

在这一无屏蔽线性点源模型中，固定共同的源归一化 $C>0$ 后，完整的径向加速度与偏折曲线确定两种有质量自旋谱及其零质量权重。若 $C$ 未知，观测只能确定各谱测度和权重与 $C$ 的乘积。正的源外汤川谱要求变换后的两条曲线 $V$ 和 $X$ 完全单调。检验使用任一变换曲线在三个等距正半径上的值。$V$ 由源外偏折剖面积分得到，$X$ 还用到源外加速度剖面的积分。即使同一加速度标定下的偏折在每个冲击参数处都达到上界，负行列式也能排除正谱。[谱反演与三半径检验](appendix-a-regge-stability.md#ou-regge-exterior-spectral-inversion)

有限个变换后的外场读数可以约束长程极点的权重。对重建的任一剖面 $f=V,X$，在 $r_j=r_0+jh$ 处的每个值都由外场曲线从该半径直到无穷远的径向积分得到。在正谱模型中，取 $H_{ij}=f(r_{i+j})$，其中 $0\le i,j\le n$，以 $\mathbf1$ 表示全一向量。当 $H$ 正定时，与这些数据相容的最大端点权重（对 $V$ 为张量权重 $a$，对 $X$ 为标量超额 $b-a/6$）为 $(\mathbf1^TH^{-1}\mathbf1)^{-1}$。固定 $a$ 时，给 $X$ 的界加上 $a/6$ 即得标量权重 $b$ 的锐上界。在半径 $1,2,3$ 处，一个没有零质量原子的连续谱，可以与一个无质量权重为 $1/6$ 的正双原子张量谱给出相同的变换读数。[有限样本的锐界与两种谱](appendix-a-regge-stability.md#ou-regge-massless-christoffel)

在四维平直雷吉格上，一个三层源可以把固定横向动量的负反射平均变成对全边场反射正性的检验。记 $z_i=e^{ik_i}$，以 $q_i,q_{ij}$ 表示从同一顶点出发的单轴边与双轴边的平方长度扰动。若 $u_i$ 是顶点位移的度量分量，则 $\delta q_i=2(z_i-1)u_i$，$\delta q_{ij}=2(z_i z_j-1)(u_i+u_j)$。令 $d_{ij}=z_j-z_i$，$L_{ij}=q_{ij}-(1+z_j)q_i-(1+z_i)q_j$，代入得 $\delta L_{ij}=2d_{ij}(u_i-u_j)$。取

$$
J=-\frac{d_{13}d_{23}L_{12}-d_{12}d_{23}L_{13}+d_{12}d_{13}L_{23}}{2z_3}.
$$

分子的变分提出公因子 $2d_{12}d_{13}d_{23}$ 后，余下 $(u_1-u_2)-(u_1-u_3)+(u_2-u_3)=0$。每个 $L_{ij}$ 的系数沿对角时间净平移一层，故 $J$ 的所有端点都在 $1\le n\le3$。

取时间圆 $z_1=z_2=XY$、$z_3=z_4=X/Y$，其中 $X=e^{it}$、$Y=e^{i\pi/4}$。此时 $d_{12}=0$，$d_{13}=d_{23}=X(Y^{-1}-Y)$。令 $f=-z_1L_{12}/2$，便有 $J=(Y-Y^{-1})^2 f$。两个站点反射都固定这个横向特征标，故圆上 $J$ 的反射型是 $f$ 的 $|(Y-Y^{-1})^2|^2=4$ 倍。计算谱旋转时，若 $E$ 的列为双偶子空间的轨道指示向量、$K$ 为全边海森矩阵，则应在 $D^{-1/2}E^*KE D^{-1/2}$ 上取绝对值，其中 $D=E^*E$。

设平移不变的实边协方差使局部规范不变源具有有限方差，并在整条时间圆的横向邻域内与连续的迹旋转或谱旋转协方差符号相符。若 $f$ 按 $dt/(2\pi)$ 计算的反射平均实部严格为负，连续性使 $J$ 在一个较小的横向邻域内仍有负反射平均。中心特征标与其共轭在 $e_1-e_3$ 上分别取 $i$ 与 $-i$。在这两个特征标的互不相交邻域中取非零、实、偶且反射不变的光滑滤波函数 $H$。平移不变性与滤波函数的反射不变性给出权重 $|H|^2$。两处贡献互为共轭，故 $HJ$ 的反射型严格为负。$H$ 的实傅里叶系数 $c_x$ 绝对可和。截断到 $\|x\|\le R$ 保留规范不变性和三层时间支撑。由柯西–施瓦茨不等式，反射型的改变量至多为

$$
2\sqrt{\operatorname{Var}(J)\operatorname{Var}(\Theta J)}\,\|c\|_1\sum_{\|x\|>R}|c_x|.
$$

此界趋于零，因此每个满足假设的协方差都有有限支撑的负见证。给定有限组协方差可取共同截断半径，半径可依赖邻域外的方差。对其他围道处方作同样的延拓，须有满足这些条件的全晶格协方差。

前面按固定横向动量求得的正偏振读数依赖所选的源。对裸四维雷吉作用，谱旋转的模型约定（`MODEL`）是在十五个平方边长坐标 $q$ 的标准欧氏内积下取 $C=|K|^+$，其中 $K=-H$，$H=D_q^2(S_R/\sqrt5)$。这一符号使交叉偏振为正。每个非零动量上，$K$ 恰有十个正、一个负和四个零本征值（`NUM` 与 `ARGUED`）。红外估计（`ARGUED`）表明，趋近零动量时，六个非零本征值的绝对值均与 $|k|^2$ 同阶，另外五个有正的统一下界。因此谱旋转协方差 $|K|^+$ 的奇性在四维可积，每条边在无限晶格上的高斯方差有限。

平移后的守恒源在两个站点反射下的时间平均配对均小于 $-0.100$。[两个站点反射的区间复算](appendix-a-regge-stability.md#ou-regge-double-reflection-interval-replay)

取对角时间 $n=\sum_i x_i$ 和站点反射 $\Theta x=-(13)(24)x$。在这一归一化下，两个向量扇区的边源在一条横向动量固定的时间圆上给出的反射配对（`NUM`）恰为 $-2(1263375/64-8828\sqrt5)<0$。在邻近横向动量上作平滑滤波，再对空间滤波系数作截断（`ARGUED`），可得到一个有限支撑实源。它的全部边端点均在 $1\le n\le7$，对顶点位移不变，且反射配对仍严格为负。这就给出了该无限晶格高斯场违反对角站点反射正性的实例。相互作用测度与晶格间距趋零时的连续极限仍待确定。[全动量谱与七层边源](appendix-a-regge-stability.md#ou-regge-infinite-gaussian-reflection)

### 10.2.2 共形不稳定、固定体积反例与外曲率剪切检验 {#sec-ch10-conformal-shear}

从线性展开进入非微扰路径积分，两道欧氏障碍接踵而至。第一道是**共形模不稳定**：在 $4^4$ 周期格上采用平方边长勒贝格（Lebesgue）测度 $\prod_e dq_e$，只要固定任意总四体积 $V_0 > 0$ 与任一非零实雷吉系数 $\beta$，截断积分 $Z_R = \int_{\max q_e \le R}\delta(V - V_0)e^{\beta S}\prod dq_e$ 可借高瘦乘积底空间无界发散——即使限定在任意窄的局部等体积带并乘上六个零点的固定规范面权也无济于事（[固定体积发散证书](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-regge-fixed-volume.py)）。在平直背景上，对 $4^4$ 盒的全部 $255$ 个非零动量逐一计算精确整数特征多项式，每个非零动量的海森矩阵惯性指数严格为 **一正、十负、四零**（零动量为五负、十零）：共形变分 $u_{xy} = q_{xy}(\phi_x + \phi_y)$ 在每个非零动量都给出唯一相反符号方向，这正是连续欧氏引力共形模发散的离散再现（[逐动量共形模证书](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-regge-conformal-mode.py)）。

第二道是**体积约束与反射正性的冲突**：加入逐单纯形无量纲形状约束 $\chi_\sigma = (24 V_\sigma)^2/Q_\sigma^4 \ge 1/16$（其中 $Q_\sigma$ 为单形最大平方边长）与正宇宙学系数 $\Lambda > 0$，可构造能归一、具时间反射正性且平均体积唯一可调的有限格测度。但若试图改为**精确锁定总体积** $V = V_0$，由于两半区体积涨落满足逐构型恒等式 $F(\Theta F) = -(V_+ - V_0/2)^2$，反射正性立即失效——在仅保留两条互为反射可变边、半区体积取 $v_0 < v_1$ 的四构型计数例中精确给出反射期望 **$-1$**，在软有理体积权 $w(V) = [1 + (V - v_0 - v_1)^2/(v_1 - v_0)^2]^{-1}$ 下仍给出 **$-1/3$**（[体积与反射证书](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-regge-volume-reflection.py)）。由维德（Widder）双边拉普拉斯表示定理，连续总体积权 $w(V)$ 保持时间反射正性当且仅当它是正宇宙学系数的非负指数混合 $\int_{(0,\infty)} e^{-\lambda v}\,\nu(d\lambda)$，固定平均体积时单一指数给出最小方差（$\beta = 0$ 时相对方差 $\ge 1/1920$，见[体积涨落下界](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-volume-fluctuations.py)）。

**有限半体积检验（手工推导，`ARGUED`）。** 当两半在给定接缝后独立粘合，总体积权 $w$ 在半体积样点 $u_i$ 上给出反射矩阵 $K_{ij}=w(u_i+u_j)$。对连续正权，所有二点矩阵半正定恰好要求 $\log w$ 凸。二阶行列式给出 $w(u+v)^2\le w(2u)w(2v)$，取对数得到中点凸性，连续性将它推广到任意凸组合。

取三个半体积 $u_1=1,u_2=2,u_3=3$。两半的体积之和 $u_i+u_j$ 有五个不同取值 $2,3,4,5,6$，依次赋权 $1,1/2,1/3,1/4,19/100$。在这些总体积节点之间对 $\log w$ 作线性插值，两端沿相邻直线延伸到整个 $v\ge0$。相邻权重比 $1/2,2/3,3/4,19/25$ 递增且小于一，所以 $w$ 为正、对数凸，且尾部指数衰减。两次应用《OMEGA 数学》第十二章的有理舒尔配方，得到

$$
(s,t,r)K(s,t,r)^{\mathsf T}
=\left(s+\frac{t}{2}+\frac{r}{3}\right)^2
+\frac{(t+r)^2}{12}-\frac{r^2}{225}.
$$

系数 $(1/6,-1,1)$ 消去前两个平方，给出严格负值。这里复用的是标量有理配方，体积核的结论来自上述手工推导。[有理配方与点值证书](https://github.com/the-omega-institute/trureturing-books/issues/3049#issuecomment-7247379447)

这个方向也可以在无扭结周期双带的有限格积分中检出。取标准基 $e_i$，以 $4(e_1+e_2),\,2(e_1-e_2),\,4e_3,\,4e_4$ 为周期。交换前两坐标使顶点 $x$ 平移 $-(x_1-x_2)(e_1-e_2)$。因此在 $x_1-x_2\equiv0,2\pmod4$ 的两条接缝上，每个顶点及每条接缝边都保持原位。每个单纯形只在一侧，固定共享平方边长 $b$ 后，形状约束与 Lebesgue 测度按两半分开。把铰链项 $2\pi A_h$ 均分给关联单纯形，其余二面角项已属于单个单纯形，故固定曲率系数的雷吉因子也分开。反射使两半在乘总体积权之前的半体积推前测度同为 $\mu_b$。取全部平方边长为 $1$，这时形状比为 $5/16$。只改变一条从接缝伸入一侧的边，其关联单纯形的 Gram 行列式为 $q(8-3q)/16$，其中 $q$ 为该边的平方长度。它在 $q=1$ 处导数严格为正，故半体积支持包含一个开区间。可在这个开区间内另选三个等距半体积。[双带剖分与单边变形](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-regge-volume-reflection.py)

在新选的三个半体积的五个和上依序放置同样的插值权，再围绕这三个半体积取互不重叠的小区间。接缝长度在等边值的一个共同邻域中变化时，每个区间仍有正且有限的 $\mu_b$ 质量。用各区间的质量归一化指标函数，反射矩阵的各项就是 $w(u+v)$ 在对应区间内的平均。缩小区间即可保留同一负方向，因为 $w$ 连续且点值的负号严格。两个有序区间则有非负二阶行列式。把行列式写成对两组有序样点的积分，凸性给出 $w(a+c)w(b+d)\ge w(a+d)w(b+c)$，其中 $a\le b$、$c\le d$。将三点观测限制在上述接缝邻域，再对接缝积分，负号仍成立。该检验使用接缝数据来归一化三个区间。指数衰减与下文的曲率径向界保证完整测度可以归一。

在 $\beta=0$ 时，三个半体积指标本身就能检出负号。令 $p(v,b)$ 为固定接缝 $b$ 时半体积 $v$ 的密度。沿一个固定方向同时增加半区的私有平方边长，令每条边的增量率等于其内部端点数。以各单形的接缝顶点为 Gram 原点，这只在内部顶点的对角项加上同一个参数。从每个单形至少有一个内部顶点，且形状约束在半体积 $v\le M$ 时给出 $\lambda_{\max}(G_\sigma)\le4\sqrt{96M}$，可得该方向上的体积导数至少为 $v/(8\sqrt{96M})$。逐直线换元得到 $p$，它在固定正体积附近有界且对 $b$ 有紧支撑。等边构型附近严格的形状余量与正导数又使 $p(v_*,b)$ 在某个接缝开邻域内为正，其中 $v_*$ 为等边半体积。

所有平方边长同乘 $a>0$ 时，半体积乘 $a^2$，形状约束保持。若每半有 $m$ 条私有边，则 $p(a^2v,ab)=a^{m-2}p(v,b)$。由 $L^2$ 中伸缩的强连续性，$p(v,\cdot)$ 在 $v_*$ 处连续。因此接缝积分因子 $C(v,u)=\int p(v,b)p(u,b)\,db$ 在 $(v_*,v_*)$ 附近趋于 $C(v_*,v_*)>0$。把五个有理权的插值节点移到任意充分近的等距总体积，在相应半体积中心取三个等宽小窗。把未归一的反射矩阵除以窗宽平方与 $C(v_*,v_*)$，九个条目就能同时任意接近同一个 $K$。严格负值因此保留。此处两个有序窗的检验仍通过，因为固定接缝时的二阶矩阵半正定，对接缝积分也保留半正定。

**周期格上的尺度闭合（手工推导，`ARGUED`）。** 设每个四单纯形 $\sigma$ 的有限读数给出带标号的平方边长比例，选一份代表 $q^\sigma$。若共有四面体的六条平方边在两侧成比例，则每条共有边 $e$ 给出同一个过渡比 $t_{\sigma\tau}=q^\sigma_e/q^\tau_e$。要把这些局部形状拼成一份周期平方边度量，须为各单纯形选择正尺度 $s_\sigma$，使 $s_\tau/s_\sigma=t_{\sigma\tau}$。因此沿每条闭合对偶路径，过渡比之积必须等于 $1$。反过来，若所有闭路的积都是 $1$，便可从一个单纯形出发沿路径定标，所得尺度与路径无关。包含同一条边的单纯形可经包含该边的共有面连通，故每条平方边长只有一个取值。

绕任一三角铰链时，可一直取铰链上的同一条边来计算过渡比，闭路乘积便逐项约去。在 $4^4$ 周期格上，还须检验四个坐标绕行。对偶胞腔分解的二维胞腔以铰链环为边界，因此这些环上的单位乘积使闭路乘积降为第一同调群上的乘法同态。四个坐标绕行生成这个群，故四个乘积都为 $1$ 就足以定标。

取覆盖格上的边 $\{u,v\}$，赋予平方边长 $r^{\min(u_1,v_1)}$，其中 $r=101/100$。在基点为 $b$ 的每个坐标链四单纯形内，再除以 $r^{b_1}$。所得平方边长只有 $1$ 和 $r$，且从链的起点出发的四条边均取 $1$。其四阶 Gram 矩阵相对等边情形 $G_0=(I+J)/2$ 的改变量，绝对行和至多为 $3(r-1)/2$。由于 $G_0$ 的最小特征值为 $1/2$，故 $G\ge (1-3(r-1))G_0$，这里的不等式按二次型理解。于是 $\chi_\sigma\ge(5/16)(97/101)^4>1/4$。相邻单纯形在覆盖格上共享原始边值，所以归一化后的四面体两侧仍成比例。

从步序 $(1,2,3,4)$ 开始，越过链起点所对的面，进入沿第一坐标前进一格的立方体，步序变为 $(2,3,4,1)$。在新立方体内用三次相邻交换恢复原步序。每组四次过面的乘积为 $r$。重复四组后回到周期格上的起始单纯形，乘积却为 $(101/100)^4=1.04060401$。因此这些形状虽在所有四面体上相似且绕每个铰链闭合，却无法由一份周期平方边度量实现。

**有限格点形状读数的容差（手工推导，`ARGUED`）。** 对刚才这组局部代表 $q^\sigma$，路径积分所用的一份周期度量至少要容许多大的比值误差？记候选度量的全局平方边长为 $L$。容差因子 $F$ 是所有单纯形内有序边对 $(e,f)$ 的 $(L_f/L_e)/(q^\sigma_f/q^\sigma_e)$ 的最大值。选取两个次序，就同时约束了比值的偏大与偏小。

由于局部平方边长只取 $1$ 和 $r$，全局取 $L_e=1$ 就给出 $F=r$，且每个单纯形均有 $\chi_\sigma=5/16$。

为了检验锐性，记 $x$ 为第一坐标向量，$a,c,d$ 为其余三个。从 $b=0$ 开始，在顺序 $(a,x,c,d)$ 的链中比较第一条链边和第三条链边，得到目标比值 $r$。第三条边是以 $b+a+x$ 为起点、顺序为 $(c,x,a,d)$ 的下一条链的第一条边。交替使用这两个顺序，八步后的位移是 $8x+4a+4c$，第一条边在周期商格上回到了原处。全局度量在这圈上的八个边长比依次相消，乘积为 $1$。而每一步的候选比值至少为 $r/F$，故 $1\ge(r/F)^8$。这组有限读数恰在 $F\ge101/100$ 时可由满足 $\chi_\sigma\ge1/16$ 的周期度量实现。
相应的可实现边比与 Gram 正定证书见[附录 A.10](appendix-a.md#sec-ou-appa-regge-edge-ratios)。

固定引力的裸权重，给物质加上常数能量密度 $b$，平均四体积会怎样响应？在上述 $4^4$ 格上取 $\beta=0$，只保留无量纲的形状约束、平方边长的 Lebesgue 测度和正宇宙学系数的混合。把全部 $3840$ 个平方边长同乘 $a>0$，四体积同乘 $a^2$，测度同乘 $a^{3840}$。所以体积小于 $v$ 的形状受限区域的测度正比于 $v^k$，其中 $k=1920$。固定系数 $\lambda>0$ 时，归一化的体积密度正比于 $v^{k-1}e^{-\lambda v}$，均值为 $k/\lambda$。

**五个偏移体积箱的分离（手工推导与区间证书，`ARGUED / CERT`）。** 先问一个有限精度问题。在同一 $4^4$ Kuhn 格上，令 $x=V-1920$，在 $x=1/2,3/2,5/2,7/2,9/2$ 处依次放置权重 $1,1/2,1/3,1/4,19/100$，沿用前面的对数线性插值和两端延拓。按共同的偏移 $d$ 取五个相邻单位宽度箱 $[d+j,d+j+1)$，$j=0,\ldots,4$。每个数字是权函数在该箱内按本侧径向曝光归一的平均。目标与任意可归一的正速率非负指数混合可各自取 $\beta\in[0,1/(3840\pi)]$，并用各自的曝光。

在这些条件下，$0\le d\le1/8$ 时，两种权的五箱平均至少有一项相差超过 $0.0007526853309$。因此两侧每箱各允许 $0.000376342$ 的绝对误差，报告仍可分开。下界来自一个五项有号对比，其系数绝对值之和为一。对两条试验速率各取响应与一阶导数组成四列，以交错余子式选对比系数。五箱内的点有固定次序，实指数的 Rolle 递推保证加上第三速率时的行列式保号，跨过任一双重接触仍同号。逐箱积分后，对比对每条正速率均非负，故也对其任意正混合非负。以形状界控制曝光的对数曲率后，区间计算给出对目标的统一负间隙。在 $d=1/8$ 且两侧零曲率时，一组两速率混合已使五项最大差小于 $0.0007708199179$，低于 $d\le1/16$ 时的统一下界 $0.0008631320854$。箱位容差加倍后，分离仍成立，最坏余量严格缩小。这一读法需要给定曝光及箱内平均的测量误差。若从原始构型取样，取得这些读数所需的构型数还取决于落箱概率。[两速率见证、曝光界与独立积分复算](https://github.com/the-omega-institute/trureturing-books/issues/3266#issuecomment-7287571876)

**原始构型的抽样代价（手工推导，`ARGUED`）。** 取前述总体积权 $w$，固定其五个节点 $2,3,4,5,6$ 与两端延拓。目标权为 $e^{\beta S_R}w(V)$，对照类在同一已知 $\beta$ 下以任意可归一的非负正速率指数混合替换 $w$。把两类误判都限制在 $5\%$，最小固定预算以未经筛选的独立完整构型数计。在零曲率下，把四周期格放到偶数边长 $L\ge4$ 的周期 Kuhn 格族中，每胞的 15 条平方边长给出径向指数 $K=15L^4/2$，体积密度正比于 $v^{K-1}w(v)$。记此时的预算为 $N_L$。直接用有限样本误判率得到如下严格区间。[有限格的区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3266#issuecomment-7253742790)

| 周期边长 $L$ | $\log_{10}N_L$ 下界 | $\log_{10}N_L$ 上界 |
| ---: | ---: | ---: |
| 4 | 5218.55518 | 5218.97106 |
| 6 | 33217.18030 | 33217.58033 |
| 8 | 120306.04825 | 120306.44584 |

令 $b_*=\log(25/19)$，$c=\log(4/3)-b_*>0$，$m=5/K$，并记 $p_K=e^{-5b_*}(5b_*)^K/\Gamma(K+1)$。当偶数 $L$ 增大而体积节点保持固定时，

$$
\lim_{L\to\infty} N_L\,p_K(cm)^2
=2[\Phi^{-1}(0.95)]^2
=5.41108690819\ldots ,
$$

其中 $\Phi$ 是标准正态分布函数。由 Stirling 公式，$\log N_L=K\log K-[1+\log(5b_*)]K+\frac{5}{2}\log K+O(1)$。阶乘尺度来自原始构型落到末折点附近的稀有概率，额外的 $K^2$ 来自折点两侧的斜率差在宽度 $m$ 上只积累出 $cm$ 量级的相对偏差。

下界取一个允许的纯速率，把 $w$ 在 $v\ge5$ 的指数段延拓为 $g(v)=e^{-b_*(v-5)}/4$。给定 $V$ 后，两律的条件形状分布相同。折点左侧以 $v=5-my$ 重标体积，对照的概率元趋于 $p_K e^{-y}dy$ 的尺度。在 $4\le v<5$，权重比满足 $w/g-1=e^{cmy}-1$。于是单个归一对数似然比的方差渐近于 $I_K=2p_K(cm)^2$，其中 $2=\int_0^\infty y^2e^{-y}dy$。两律下的均值分别渐近于 $-I_K/2$ 与 $I_K/2$。当 $NI_K$ 趋于有限正数时，独立和的正态极限给出阈值为一的似然比检验两侧误判率的首项 $\Phi(-\sqrt{NI_K}/2)$。该检验使两类误判之和最小。[折点矩与似然下界](https://github.com/the-omega-institute/trureturing-books/issues/3266#issuecomment-7253742790)

达到同一首项只需读总体积。在宽度 $hm$、左端 $5+jhm$ 的有限个箱里，用分数 $s(v)=c_j e^{b_*jhm}(5/v)^{K-1}$，窗外取零。径向幂消去后，纯速率 $\lambda$ 的分数期望与 $C(t)=\sum_j c_j t^j$ 同号，其中 $t=e^{(b_*-\lambda)hm}$。取 $C(1)=0$ 且 $C(t)\le0$ 于整个正轴，就同时控制全部混合。令 $-C$ 为正系数 Laurent 多项式乘上平方，并用因子 $(1-t^M)^2$ 保证单位根。奇次谐波的 Fejér 和的平方在复圆上趋于负常数，Parseval 恒等式便能控制全部箱系数，使目标均值平方与二阶矩之比除以 $p_K(cm)^2$ 后的极限可以任意接近 $2$。效率上界来自加权柯西—施瓦茨，有限和的平方结构与《OMEGA 数学》第十二章的有理 Gram 计算相同。检验先用占比趋零的独立样本作二阶矩预检。二阶矩过大的对照由预检筛掉，其余对照在主样本上有一致的正态误差控制，从而达到上述极限常数。[全混合的分数构造与预检证明](https://github.com/the-omega-institute/trureturing-books/issues/3266#issuecomment-7253784414)

**同一构型的双档体积箱（手工推导与区间证书，§10.2.2 的零曲率模型）。** 在四周期格上，假如只能收到箱号，两个错开的读头也能保留末折点的信号。令 $h=10^{-6}$、$d=3/500$。两个读头 A、B 的四个箱分别从 $5-h+jd$、$5-2h+jd$ 起，宽均为 $d$，其中 $j=0,1,3,5$。给定同一份原始构型，每个读头命中时各用一枚独立公平位决定是否公开箱号。阈值、空号与判分规则在两个假设下相同。

收到 B 的箱号就按箱给分，空号给零。如果两个读头同时报告首箱，就将首箱分数翻号。在首箱重叠区，B 报出的概率为 $1/2$，其中两头同时报出的概率为 $1/4$，所以条件均值恰为零。首箱只剩下 B 独占的窄段 $[5-2h,5-h)$。令四个有效区间上的期望分数交错取正负，由三行有序积分的余子式选系数。这样对比的 Laplace 变换在 $b_*$ 有二重零，在速率 $3800$ 有一重零。四个区间的三次换号已用尽实零点数。结合大速率的密度上界，略减一个常数即可使全部可归一正速率混合的期望非正。

只按箱给分与翻号时，每份构型的分数绝对值至多为一。记 $D_K=f_{\operatorname{Gamma}(K,b_*)}(5)$，扣去常数之后，区间积分给目标期望严格大于 $3.6440015406\times10^{-21}D_K$。在 $K=1920$ 时 $\log_{10}D_K\approx-5206.31$。这个读出保留了最左窄段的影响，采到该段的原始构型仍然极少。 [构造、全速率守号与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3266#issuecomment-7302083069)

**固定格上的漏判损失（手工推导，`ARGUED`）。** 在四周期格上取 $\beta=0$，目标律 $Q$ 的体积密度正比于上文的 $v^{1919}w(v)$。固定对手 $P$ 为零假设，另取同一混合类中的锚律 $A$。两者用同样的四个分量 $\operatorname{Gamma}(1920,b_*+J_i)$，其中 $J=(0,192,4992/25,1008/5)$，混合权各自固定。给定总体积，$P$ 与 $Q$ 的条件形状律相同。从待判的体积律独立抽取 $n\ge2$ 个原始体积 $V_i$，另独立抽取 $r\ge1$ 个辅助体积 $W_j$，两类下的辅助律均为 $\operatorname{Gamma}(1920,b_*)$。记 $\ell_B(v)=\log\bigl((dQ/dB)(v)\bigr)$，其中 $B\in\{P,A\}$，似然比按体积律计算。总得分 $S=\sum_{i=1}^n\ell_A(V_i)+\sum_{j=1}^r\ell_A(W_j)$ 合用两批样本。任选有限个有界体积区间 $I_1,\ldots,I_D$，允许重叠，并只用原始体积计数 $C_\ell=\sum_{i=1}^n\mathbf{1}_{I_\ell}(V_i)$。[固定混合权与样本数](https://github.com/the-omega-institute/trureturing-books/issues/3266#issuecomment-7266909566)

辅助样本与两类的似然比无关。即使另行给出辅助得分，让观察者精确读出原始样本的锚得分 $H=\sum_i\ell_A(V_i)$，有限箱计数仍会遗漏检验所需的信息。对这两组给定的混合权，只要 $n\ge2$，在每个误报率上限 $0<\alpha<1$（包括 $5\%$）下，用 $(H,C_1,\ldots,C_D)$ 的最小漏判率严格高于读取全部原始体积时的最小漏判率，允许随机化时也成立。原因在于两个体积就能在同一计数单元里分别改变锚得分与真实对数似然 $L=\sum_i\ell_P(V_i)$。在每个检验阈值上都有这样的点，二者的雅可比秩为二。阈值上下的样本遂在同一段锚得分上都有正密度。只读得分和计数时，这两侧无法完全分开。样本数条件也有实际作用。只有一个体积时，对给定阈值，可把真实似然穿越该阈值的所有位置作为分箱边界，精确恢复判决。对于固定的 $n$，逐步扩大分箱范围并细分可逼近完整最优漏判率，$L$ 本身也达到这个最优值。这给出了固定格上的损失。上文的大格首项使用随格大小变化的体积得分。 [秩二判据、单样本边界与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3266#issuecomment-7269102592)

上表的充分预算来自宽度 $2.33m$ 的十八箱检验。在固定四周期格上，还可固定箱宽以补偿曲率。取 $d=3/500$，在十八个箱 $[5+jd,5+(j+1)d)$（$-7\le j\le10$）内用分数 $s(v)=c_j e^{b_*jd}(5/v)^{1919}$，窗外取零。系数由 $\sum_j c_j t^{j+7}=(t-1)^2P(t)$ 给出。[^regge-raw-score] $P$ 在 $[0,501/500]$ 上严格为负。检验在 $\prod_i(1+\eta s(V_i))\ge20$ 时判为目标，其中 $\eta=3.894\times10^{-6}$。对照侧用乘积的期望，目标侧用倒数乘积的期望，可直接得到一个有限的充分预算，并可将这一检验用于以下固定格曲率估计。

在 $0\le\beta\le1/2800$ 上，已知曲率耦合且能读取构型的 $S_R$ 时，同一检验改用 $s_\beta=e^{-\beta S_R}s(V)$ 与步长 $\eta/135$，整个闭窗可用同一个固定预算，满足 $\log_{10}N<5222.53$。指数补偿在一阶矩中准确消去曲率权。分数支撑上 $e^{-\beta S_R}<135$，目标配分函数只需将零曲率用的上界乘以 $19$。因此正曲率的充分样本预算至多放大 $19\cdot135$ 倍（取整前）。这个界用到本节后述的 $S_R/\sqrt V<98$，以及下界 $S_R/\sqrt V>-6100$。后者由每个链单形恰有五个四重铰链面与五个六重铰链面、$A_h\le\sqrt3 Q_\sigma/4$ 和 $Q_\sigma^2\le96V_\sigma$ 得到。反射矩阵用的是两半体积，原始抽样的代价则由总体积窄窗在完整径向律下的概率控制。

[^regge-raw-score]: 按升幂排列，$10^6 P$ 的系数为

    $$
    \begin{aligned}
    (&-340,-1577,-4847,-8827,21331,341682,1657867,2200987,\\
     &421799,-8326602,-37928382,-129412270,\\
     &-400315845,-1158501243,-2998953354,-5644872893).
    \end{aligned}
    $$

    在 $[0,501/500]$ 上将 Bernstein 系数未全部小于 $-1.9\times10^{-6}$ 的区间对半细分，九个叶区间即覆盖全域。定义 $r_i=Z_w\mathbb E_w[s^i]/5^{1919}$。逐箱指数积分给 $r_1>1.19108\times10^{-7}$，每箱 $128$ 等分的单调上和给 $r_2<0.014942$，且 $|s|<3604$。由 $(1+x)^{-1}=1-x+x^2/(1+x)$，目标侧单次倒数因子的期望至多 $1-5^{1919}G/Z_w$，其中 $G=\eta(1.19108\times10^{-7}-\eta\cdot0.014942/(1-3604\eta))>0$。零曲率用 $Z_u=Z_g+4\cdot5^{1920}/1920$ 上包 $Z_w$，取 $N=\lceil Z_u\log(400)/(5^{1919}G)\rceil$。正曲率用 $Z_{w,\beta}<19Z_u$，它来自 $w=g$ 于 $v\ge5$、$w\le4$ 于 $v<5$，以及在纯指数的 Gamma 积分中使用 $\sqrt v\le(v+r^2)/(2r)$，其中 $r=\sqrt{1920/b_*}$。用含曲率权的未归一化积分比较，补偿后的二阶分数积分至多放大 $135$ 倍，因而单次倒数因子界将 $G$ 换成 $G/135$，并以 $Z_{w,\beta}$ 代替 $Z_w$。

同一抽样问题可以在偶周期格族上允许曲率未知。固定一个有界闭实耦合窗 $B$，目标与正速率混合各自从 $B$ 取一个耦合。记 $P_K$ 为零曲率下的归一形状律，$T=S_R/\sqrt V$ 只随形状变化，$M_\beta(v)=\mathbb E_{P_K}e^{\beta T\sqrt v}$。设 $X$ 服从形状参数为 $K$、速率为 $b_*$ 的 Gamma 分布。定义
$$
\Lambda_K=\sup_{\beta\in B}\frac{\mathbb E M_\beta(X)}{M_\beta(5)}.
$$
在五个体积节点及两端延拓固定、两类误判仍各至多 $5\%$ 时，最小原始独立样本数 $N_*(K)$ 满足
$$
\lim_{L\to\infty}\frac{N_*(K)\,p_K(cm)^2}{\Lambda_K}
=2[\Phi^{-1}(0.95)]^2 .
$$
同一首项适用于仅观测总体积和观测完整构型。若曲率已知，$B$ 取相应单点即可。形状约束给出 $|\beta T|\le C\sqrt K$，故在折点附近 $O(K^{-1})$ 的体积窗内，$M_\beta(v)/M_\beta(5)$ 一致趋于 $1$。起决定作用的变化是归一化后的折点概率，由 $p_K$ 变为 $p_K M_\beta(5)/\mathbb E M_\beta(X)$。在最难耦合上，用同耦合的纯尾速率给出似然下界。[未知曲率下的似然下界](https://github.com/the-omega-institute/trureturing-books/issues/3266#issuecomment-7253994171)

为使同一检验适用于所有曲率，在上述体积分数中乘入 $e^{-C\sqrt K(\sqrt v-\sqrt5)}$。余下的曲率因子按形状分解后是 $v$ 的非负指数混合，所以 Laurent 分数在正实轴上的符号仍能控制误报。把单位根提高到四重，恰可消掉各箱共同的低阶背景项，余项小于折点带来的 $K^{-1}$ 级信号。平方分数的独立预检调节主检验的阈值，保留零曲率时的最优正态常数。[共同分数、四重零点和方差预检](https://github.com/the-omega-institute/trureturing-books/issues/3266#issuecomment-7253994171)

几何归一因子本身可以按体积指数 $K$ 增长。记 $N_\beta(K)$ 为已知耦合 $\beta$ 的最小预算。在实际偶周期 Kuhn 格上，可行边长盒与 Gamma 径向积分给出
$$
\liminf_{L\to\infty}\frac1K\log\frac{N_{84}(K)}{N_0(K)}>0.44687,
\qquad
\liminf_{L\to\infty}\frac1K\log\frac{N_{-1.33}(K)}{N_0(K)}>0.32005 .
$$
这两个固定耦合用于展示形状的影响。对较窄的未知窗 $0\le\beta\le1/(3840\pi)$，同一对数比的上极限小于 $0.000353836$。这些界来自加权真实形状体积。给定非零耦合的归一化精确增长率仍有待求出。[局部 Gram 认证、体积成本与径向鞍点](https://github.com/the-omega-institute/trureturing-books/issues/3266#issuecomment-7254048382)

**手工推导（`ARGUED`）。** 先假设未平移的配分函数满足 $0<Z(0)<\infty$。令 $X=1/\lambda$ 按各组分在未平移配分函数中的占比取值，记 $S(b)=\mathbb E_0[(1+bX)^{-k}]$。这是平移后与平移前配分函数之比。对 $b>0$，平均体积 $m_b=-S'(b)/S(b)$。若在一段开区间知道整个 $m_b$，便可确定 $S$。两条相同的均值曲线使其 $S$ 成常数比，解析性把此关系延伸至所有 $b>0$，而 $S(0)=1$ 固定该比例。拉普拉斯变换唯一性确定 $V$ 的分布。写 $V=XG$，其中 $G$ 是独立的单位速率 Gamma 变量。$\log G$ 的特征函数 $\Gamma(k+it)/\Gamma(k)$ 处处非零，因此 $\log V$ 的特征函数可唯一确定 $\log X$ 的分布。

若只给出有限个 $b_j\ge0$ 处的均值，则将每个观测值 $m_{b_j}$ 乘回其分母，对混合概率给出一个线性约束。取 $n+2$ 个不同尺度和严格正的初始概率，记录其中 $n$ 个平移读数。包括概率和为一，至多有 $n+1$ 个线性约束。沿其共同零空间作足够小的正反扰动，就得到两个不同的正混合，逐点保留所有已记录读数。连续均值曲线确定的是归一化组分分布，配分函数的整体乘法常数仍自由。

若已知 $k$ 且 $X$ 至多取 $r$ 个正尺度，观测可集中在 $b=0$ 一点。均值曲线在该点的零至 $2r-2$ 阶导数已经确定组分分布。由 $S'=-m_bS$ 与 $S(0)=1$，这些读数逐阶给出 $S$ 的一至 $2r-1$ 阶导数。对 $S(b)=\mathbb E_0[(1+bX)^{-k}]$ 逐项求导，得到
$$
S^{(j)}(0)=(-1)^j(k)_j\,\mathbb E_0[X^j],
\qquad (k)_j=k(k+1)\cdots(k+j-1).
$$
两个候选分布相减后，在至多 $2r$ 个不同尺度上得到一个有符号分布。它的零至 $2r-1$ 阶矩全为零。取前几阶矩组成方程，方程数取不同尺度的个数，其范德蒙德矩阵可逆，因此全部差权重为零。

对 $r\ge2$，少一阶一般不足。取 $n=2r-1$，将 $1+j$（$j=0,\ldots,n$）按 $j$ 的奇偶分成两个各有 $r$ 个尺度的混合，并各给权重 $\binom{n}{j}/2^{n-1}$。两组权重和各为一。$n$ 阶有限差分在次数小于 $n$ 的多项式上为零，在最高项为 $x^n$ 时等于 $n!$，故两个混合直到 $2r-2$ 阶的尺度矩都相同，第 $2r-1$ 阶矩不同。换回均值曲线，两者的导数直到 $2r-3$ 阶都相同，第 $2r-2$ 阶已有区别。$r=1$ 时，唯一尺度直接等于 $m_0/k$。

若仍限制为至多 $r$ 个正尺度，也可以分开测量。任意 $2r-1$ 个预先指定的不同非负平移只需各读一次均值。对两个候选，把共同或各自独有的尺度合并为 $x_1<\cdots<x_M$，其中 $M\le 2r$。记 $\phi_i(b)=(1+bx_i)^{-k}$，并令 $F=S_1+S_2$。两条均值曲线相等的点正是 $(S_1/F)'$ 的零点。对任意递增的下标列，核函数的 Wronskian（由零阶起逐阶导数组成的行列式）提出行列公因子后，就是节点 $x_i/(1+bx_i)$ 的范德蒙德行列式。因此对 $0\le j<M$，$W(F,\phi_1,\ldots,\phi_j)$ 均非零。展开第一列时，余下的核下标都大于 $j$，各项同号，且 $F$ 的权重为正。

各列同除以 $F$，只给 $m$ 列的 Wronskian 乘上 $F^{-m}$。第一列变为常数 $1$。按此列展开，就得到函数族 $(\phi_1/F)',\ldots,(\phi_{M-1}/F)'$ 各首段的非零 Wronskian。对这样的函数族，任一非零线性组合至多有 $M-2$ 个不同零点。证明是先除以首函数，再求导，使用 Rolle 定理递推。由于 $(S_1/F)'$ 属于该族的线性张成，若它有 $M-1$ 个不同零点，就恒为零。结合 $S_1(0)=S_2(0)=1$ 及核函数的线性无关性，两混合相同。$M=1$ 时，两个候选直接具有相同的唯一尺度。

这个点数也最小。恰有 $r$ 个有序正尺度、全部权重严格为正的混合参数构成 $2r-1$ 维开集。用更少的平移读数建立光滑观测映射，在达到最大 Jacobian 秩的邻域内由常秩定理可得正维数的等读数参数集。

**固定曲率下的有限读数（手工推导，`ARGUED`）。** 固定共同的曲率耦合 $\beta$ 后，径向密度的改变仍允许有限次体积识别。令 $\rho_\beta$ 是形状约束下将 $e^{\beta S_R}\prod_e dq_e$ 按总体积 $V$ 推前的测度，记 $L_\beta(t)=\int e^{-tv}\rho_\beta(dv)$。形状比下界给出每条边的 $q_e\le\sqrt{96V}$，每个三角铰链面积至多为 $\max_e q_e/2$，亏角的绝对值在固定有限格上有界。因此 $|S_R|\le C\sqrt V$，其中 $C$ 只取决于格。曲率耦合为零时的体积密度正比于 $v^{1919}$，乘上 $e^{\beta S_R}$ 后，径向测度仍在倍数 $e^{\pm |\beta|C\sqrt v}$ 给出的上下界之间。$L_\beta(t)$ 对所有 $t>0$ 有限，且 $\rho_\beta$ 的支持含整个正半轴。该体积密度的比例常数严格为正。在平直坐标链单纯形上，最大平方边长为 $6/5$，$(24V_\sigma)^2=1/5$，所以形状比 $125/1296$ 严格大于 $1/16$，容许边长在一个开邻域内变化。

若混合至多有 $r$ 个正宇宙学系数，任意 $2r-1$ 个事先选定的不同非负平移处的平均四体积，便可识别这些系数及其归一化权重。同一速率的正权先合并。若 $c_i$ 是合并后的原始权重，恢复的是未平移配分份额 $p_i=c_iL_\beta(\lambda_i)/\sum_j c_jL_\beta(\lambda_j)$。这里的核是 $\phi_i(b)=L_\beta(b+\lambda_i)$。对递增的 $\lambda_1,\ldots,\lambda_m$，将核的导数写成积分，再对体积变量作置换平均，得到由各阶导数组成的行列式

$$
W(\phi_1,\ldots,\phi_m)(b)
=\frac{1}{m!}\int
\det[(-v_a)^j]_{j=0,\ldots,m-1;\,a=1,\ldots,m}
\det[e^{-\lambda_i v_a}]_{a,i=1,\ldots,m}
\prod_{a=1}^m e^{-bv_a}\rho_\beta(dv_a).
$$

在严格递增的体积上，范德蒙德行列式和指数行列式的符号均为 $(-1)^{m(m-1)/2}$。指数行列式的非零性来自实指数族的零点界，符号可将体积节点聚到同一点再用 Taylor 展开确定。两行列式之积在有序体积上严格为正，置换不改变其符号，故积分为正。

对两个候选的合并速率，正 Wronskian 将前面的归一化与 Rolle 论证直接推广到 $\rho_\beta$。因此 $2r-1$ 个等读数确定同一速率分布，常秩论证仍给出点数的锐性。

**速率并合时的精度（`ARGUED`）。** 两种混合的读数略有差别时，速率分布能相差多远？先看相距 $h$ 的四个速率 $\lambda_j=\lambda_0+jh$（$0\le j\le3$）。把未平移配分函数的份额 $(1,3)/4$ 放在 $\lambda_0,\lambda_2$，把 $(3,1)/4$ 放在 $\lambda_1,\lambda_3$，得到两个双组分混合 $P,Q$。从左到右三个间隙各需搬运 $1/4,1/2,1/4$ 的质量，故按单位质量乘速率移动距离计费，最小总代价恰为 $W_1(P,Q)=h$。零曲率时利用 $m_P(0)=k\int\lambda^{-1}dP$ 通分，可得
$$
m_P(0)-m_Q(0)=\frac{3kh^3}{2\lambda_0\lambda_1\lambda_2\lambda_3}.
$$
对任一固定平移，两个配分函数之差及其一阶导数之差都是速率的三阶有限差分。因此速率分布相距 $h$，而均值读数之差只有 $O(h^3)$。

这一精度损失有锐界。沿用上面共同已知的 $\beta$，把 $\rho_\beta,L_\beta$ 简记为 $\rho,L$。所需条件是 $\rho\ge0$、支撑至少含 $2r$ 个不同体积、且对一切 $t>0$ 有 $L(t)<\infty$。 设 $P,Q$ 均由至多 $r$ 个速率组成，支撑在给定的 $[a,A]\subset(0,\infty)$，其中 $a<A$，权重均取未平移配分函数的归一化份额。给定任意 $n=2r-1$ 个不同的非负平移，若两组均值读数的最大绝对差为 $\delta$，则
$$
W_1(P,Q)\le C\delta^{1/n}.
$$
$C$ 依赖于区间、平移、$\rho$ 与 $r$。速率间距和正权重都可以任意小。若每个读数的绝对误差至多为 $\varepsilon$，与同一组观测相容的两种混合满足 $\delta\le2\varepsilon$。

单速率时可以直接算出误差常数。取 $b=0$、$\lambda\in[1,2]$、$\beta=1/(3840\pi)$。设 $n_h$ 个四单纯形共用铰链 $h$，则 $|\delta_h|\le n_h\pi$，而每个入射单纯形都给出 $A_h\le Q_\sigma/2\le\sqrt{24V_\sigma}$。按单纯形计数，每个单纯形有十个三角面，故 $|S_R|\le10\pi\sqrt{24}\sum_\sigma\sqrt{V_\sigma}\le3840\pi\sqrt V$，最后一步用了 $6144$ 个单纯形的柯西–施瓦茨不等式。于是形状变量 $d=\beta S_R/\sqrt V$ 满足 $|d|\le1$。

令 $t=\lambda+b$，$\mu=\mathbb E_t V$。共同缩放平方边长时 $d$ 保持不变，故在每个形状下，体积缩放律给出的径向密度正比于 $v^{k-1}e^{-tv+d\sqrt v}$。记 $D=tv-d\sqrt v/2-k$。对 $v$ 分部积分，再对形状取平均，得 $\mathbb E_t[fD]=\mathbb E_t[v\,\partial_v f]$。依次令 $f=1,v,D$，可得 $\mathbb E_t D=0$、$\mathbb E_t[(V-\mu)D]=\mu$ 和 $\mathbb E_t D^2=(k+t\mu)/2$。柯西–施瓦茨不等式因此给出均值曲线的斜率界
$$
-\mu'(t)=\operatorname{Var}_t V\ge\frac{2\mu^2}{k+t\mu}.
$$
在所选区间上，第一条恒等式给出 $1920\le2\mu+\sqrt\mu/2$。因 $\sqrt{952}<32$，故 $\mu>952$，从而 $-\mu'(t)>2(952)^2/(1920+2\cdot952)>474$。积分可知，平均体积相差 $\delta$ 的两个候选速率至多相差 $\delta/474$。零耦合时上式取等号，直接给出 $\mu(t)=k/t$ 的精确斜率。[任意已知耦合与速率区间上的单速率常数](https://github.com/the-omega-institute/trureturing-books/issues/1597#issuecomment-7234392256)

多速率上界的推导从归一化的单组分核 $K(b,\lambda)=L(b+\lambda)/L(\lambda)$ 出发。在两组速率的并集上对 $K$ 作牛顿插值。速率并合时，用关于速率的导数延拓差商。令 $U=S_P-S_Q$。在采样点有 $U'+m_Q U=S_P(m_Q-m_P)$，所以均值之差给出关于 $U$ 的插值系数的线性方程组。在体积变量下展开 Wronskian，各速率的连续阶导数给出合流指数行列式。指数和按重数计的零点界保证它非零，前述除法与 Rolle 论证遂给出方程组的非奇异性。在包含重合节点与零权重的紧集上，逆矩阵一致有界。把速率区间缩放为 $[0,1]$ 后，在任一宽为 $g$ 的间隙左侧取值一、右侧取值零。其 $j$ 阶差商至多为 $2^{j-1}g^{-j}$（$j\ge1$），故跨间隙的质量差至多为 $\min(1,C_1\delta/g^n)$。乘以 $g$ 再对至多 $n$ 个间隙求和，即得上界。[合流行列式、常数与搬运估计的推导](https://github.com/the-omega-institute/trureturing-books/issues/1597#issuecomment-7234188498)

要看出指数为何不能再大，在 $\lambda_0+jh$（$0\le j\le n$）的偶数与奇数下标上分别放置权重 $\binom nj/2^{n-1}$。每种混合恰有 $r$ 个速率，跨各间隙搬运的质量之和为一，故 $W_1=h$。整数节点 $j$ 上的交错二项权消去所有低于 $n$ 阶的单项式。在每个采样点分别对 $K$ 和 $\partial_b K$ 关于速率作 Taylor 展开，首个可能保留的项均为 $O(h^n)$，配分函数则保持正下界。这样，同一固定曲率下已经出现 $\delta=O(h^n)$ 的正权混合。下文的六点算例还给出曲率未知时的速率输运指数。[整数节点的差商恒等式](lean:D5/S3/Quantum/Dynamics/ParityNodeDividedDifference.sum_eval_div_nodal_eq_coeff)

即使只知道未平移测度可归一且均值有限，仍能用 $m_0=k\mathbb E_0 X$ 控制平移后的均值。加上 $b>0$ 后，每个组分的体积权重多出 $e^{-bv}$，其配分函数乘以 $h(X)=(1+bX)^{-k}$，均值变为 $k g(X)$，其中 $g(X)=X/(1+bX)$。$h$ 递减、$g$ 递增，故 $\mathbb E_0[hg]\le\mathbb E_0[h]\mathbb E_0[g]$。再由 $g$ 的严格凹性得到
$$
m_b=k\frac{\mathbb E_0[hg]}{\mathbb E_0[h]}
\le k g(\mathbb E_0 X)=\frac{m_0}{1+b m_0/k}.
$$
仅当混合集中在一个 $\lambda$ 上时取等。比如 $b=k/m_0$ 时，即使选取响应最小的权重，平均四体积也会减半。反向平移 $b=-s<0$ 时，平均体积存在要求几乎处处 $\lambda>s$，因而 $s<k/m_0$。更精确地，在 $sX<1$ 几乎处处的条件下，平移后的配分函数和均值均有限，当且仅当 $\mathbb E_0[(1-sX)^{-k}]$ 与 $\mathbb E_0[X(1-sX)^{-k-1}]$ 均有限。此时$h,g$ 同增且 $g$ 严格凸，同一计算给出 $m_{-s}\ge m_0/(1-s m_0/k)$。

**单尺度与双尺度的带误差检验（`ARGUED`）。** 在曲率耦合为零时，用均值和初始斜率区分这两类。尺度 $X=1/\lambda$ 仍按未平移配分函数的组分占比取值。归一化的体积可写成 $V=XG$，其中 $G$ 独立于 $X$，服从单位速率、形状 $k$ 的 Gamma 分布。由指数倾斜，$m_0=\mathbb E V$。当 $\mathbb E X^2<\infty$ 时，零点的右导数满足 $-m'_{0+}=\operatorname{Var}(V)$。在此条件下，若尺度均值为 $\mu$，这两个读数分别为 $k\mu$ 和 $k\mu^2+k(k+1)\operatorname{Var}(X)$。单尺度的方差项为零。若恰有两个正尺度，各权重至少为 $\eta\in(0,1/2]$ 且间距至少为 $d>0$，则方差项至少为 $C=k(k+1)\eta(1-\eta)d^2$。双尺度均值必须满足 $\mu>\eta d$。在每个这样的均值，把权重 $\eta$ 放在较高尺度、另一权重放在 $\mu-\eta d$，并取间距 $d$，恰好达到 $C$。

设两类的尺度均值都在 $[A,B]$（$0<A\le B$），两读数的绝对误差分别不超过 $e$、$f$。$B\le\eta d$ 时，双尺度类为空。否则令 $q=2e/k$、$h=\min\{B-\max(A,\eta d),q\}$，并记 $D=kh(2B-h)$。两类允许的观测集合在 $C>D+2f$ 时分离，在 $C<D+2f$ 时相交。等号时，恰在 $q>0$ 且 $B-h=\eta d$ 的情形仍能区分，临界的双尺度均值被严格正性排除。若已知读数来自这两类之一，且上述观测集合分离，误差矩形与单尺度曲线 $(k\nu,k\nu^2)$（$\nu\in[A,B]$）相交时判为单尺度，否则判为双尺度。

为看出阈值为何是锐的，设单尺度为 $\nu$、双尺度均值为 $\mu$。两个均值的误差区间相交要求 $|\nu-\mu|\le q$。在这一约束下，$k(\nu^2-\mu^2)$ 的上确界为 $D$。对固定的 $\mu$，最大 $\nu$ 为 $\min(B,\mu+q)$。当 $q>0$ 时，相应的平方差先随 $\mu$ 增大，越过 $B-q$ 后减小，最坏点为 $\mu=B-h,\nu=B$，若该点被排除就从右侧逼近。固定 $\nu=B$，取 $\mu=B-t$ 和最小方差的双尺度配置，随 $t$ 从零增至允许的上限，第二个读数之差从 $C$ 连续降至或趋近 $C-D$。当差的绝对值降到 $2f$ 以内，两个读数的逐项中点就是共同观测。若 $q=0$，取任一可行的相同均值即可达到差值 $C$。

这个有限格上的响应取决于零曲率耦合时的体积标度；非零曲率耦合会改变径向密度。

固定平均四体积还能比较整个体积分布。令 $G$ 服从形状 $k$、速率 $1$ 的 Gamma 分布，独立于尺度 $X=1/\lambda$。混合体积可写成 $V=XG$。记 $m=k\mathbb E X$，则固定为单一速率 $k/m$ 时的体积是 $V_*=(m/k)G$。给定 $G$ 有 $\mathbb E[V\mid G]=V_*$，所以对每个期望存在的凸函数 $\phi$，有 $\mathbb E\phi(V)\ge\mathbb E\phi(V_*)$。对严格凸且期望有限的 $\phi$，取等恰好要求尺度 $X$ 为常数。例如对 $t>0$，得到锐界 $\mathbb E e^{-tV}\ge(1+tm/k)^{-k}$。任意仍可归一化且具有有限均值的平移，只需把 $X$ 换成平移后的随机尺度，把 $m$ 换成平移后的均值，即适用同一比较。

**未知曲率耦合（手工推导，`ARGUED`）。** 将同样的体积平移实验用于固定形状律、有限宇宙学系数混合的情形，并把共同的实曲率系数 $\beta$ 也视为未知量。记 $T=S_R/\sqrt V$。平方边长同乘 $a$ 时，$S_R$ 乘 $a$ 而 $V$ 乘 $a^2$，所以 $T$ 只依赖形状。在无曲率权重的形状域内，限制 $V\le v$ 后的边长测度，对任一形状集合都按 $v^{1920}$ 缩放。因此 $(V,T)$ 的推前测度是 $v^{1919}dv\,P(dT)$ 的常数倍，其中 $P$ 是 $V\le1$ 时归一化的 $T$ 分布。形状约束给出 $q_e\le\sqrt{96V}$。铰链面积至多为 $\max_e q_e/2$，有限格上的亏角有界，所以 $T$ 有界。

写 $M(t)=\int e^{tT}P(dT)$。对有限个正宇宙学系数 $\lambda_i$，把同一系数的权重合并，令 $\lambda_i$ 两两不同，$a_i$ 为该系数的归一化指数权重。从归一化体积密度中提出 $v^{1919}$，其余因子在 $v=w^2>0$ 处为

$$
H(w)=M(\beta w)\sum_i a_i e^{-\lambda_i w^2},\qquad a_i>0.
$$

在任一非空的正 $b$ 开区间上，精确的平均体积响应决定归一化体积密度。均值是体积拉普拉斯变换的负对数导数，解析延拓和零平移处的归一化固定变换。拉普拉斯变换的唯一性给出密度，进而确定实解析函数 $H$。

指数混合只依赖 $w^2$，因此 $\log H$ 的奇次系数来自 $\log M(\beta w)$。若 $P$ 关于零不对称，$\log M$ 的某个奇次系数非零，否则紧区间上的全部奇矩为零将推出 $P$ 对称。相应的读数给出 $\beta$ 的一个奇次幂，于是大小和符号都唯一。若 $P$ 对称且 $T$ 并非恒零，令 $a_*=\operatorname{ess\,sup}|T|>0$。当 $w\to+\infty$，$\log H(w)=-\lambda_{\min}w^2+a_*|\beta|w+o(w)$，因为有限正指数和由最小 $\lambda_i$ 主导，而 $\log M(\beta w)/w$ 趋于 $\operatorname{ess\,sup}(\beta T)$。二次项和线性项分别给出 $\lambda_{\min}$ 和 $|\beta|$。此时两个符号给出同一 $M$。 下文的尾部上界验证了周期格取不对称情形。

确定 $M(\beta w)$ 后从 $H$ 中除掉它。由指数函数线性无关，可唯一确定各不同的 $\lambda_i$ 及其合并权重 $a_i$，顺序任意。将每个 $a_i$ 乘以该系数的配分函数后归一，即得该系数的合计配分占比。譬如两个组分的宇宙学系数相同时，只要正权之和 $c_1+c_2$ 固定，任意拆分都给出同样的响应。

若裸速率可以任意大，辨认曲率所需的尾部信息由形状律决定（手工推导，`ARGUED`）。仍取同一已知、有界且关于零不对称的 $T$。设它的首个非零奇矩次数为 $d=2n+1$，记 $\alpha=d/2$。每个候选在形状抽样之前独立选取裸速率，其概率律 $\nu$ 支撑于 $[\lambda_0,\infty)$，其中 $\lambda_0>0$。写 $L_\nu(v)=\int e^{-\lambda v}\,d\nu$，则 $H(\sqrt v)=M(\beta\sqrt v)L_\nu(v)$。开区间上的精确均值仍决定这个因子，比例由 $H(0)=1$ 固定。若已知 $x^\alpha\Pr_\nu(\lambda>x)\to c$，其中 $c$ 有限，从 $H(\sqrt v)$ 减去至 $n$ 次的整数幂项后，$v^\alpha$ 的系数为
$$
\frac{\beta^d\,\mathbb E T^d}{d!}-c\,\Gamma(1-\alpha).
$$
为求第二项，在 $L_\nu(v)=1-v\int_0^\infty e^{-vx}\Pr_\nu(\lambda>x)\,dx$ 中减去相应的泰勒项，再令 $u=vx$。余项除以 $v^\alpha$ 后由支配收敛与 $n$ 次分部积分得到 $-c\Gamma(1-\alpha)$。形状因子的低阶奇矩全为零，故所读系数唯一给出带号的 $\beta$，继而由拉普拉斯反演恢复 $\nu$。只要裸速率的 $\alpha$ 阶矩有限，就有 $c=0$。下文的周期格证书给出 $d\le15277$，所以裸速率的 $15277/2$ 阶矩有限即已足够。该格实际需要的最低矩阶取决于尚未确定的 $d$。

这个矩阶是锐的。对每个固定的 $h>0$，可为 $\beta=+h,-h$ 分别选取正的裸速率密度，使两者在所有 $b\ge0$ 的体积律完全相同。两种速率密度在无穷远都渐近于 $x^{-1-\alpha}$ 的正倍数，因此所有低于 $\alpha$ 的正阶矩均有限。例如取 $\Pr(T=-1)=2/3$、$\Pr(T=2)=1/3$ 和 $\beta=\sigma/10$，其中 $\sigma=\pm1$。此时 $d=3$，两侧可取
$$
L_\sigma(v)=e^{-v}\bigl(2e^{-\sqrt v}-e^{-2\sqrt v}\bigr)M(-\sigma\sqrt v/10).
$$
乘回各自的形状因子，所得乘积一致。为看出这两个速率律都是正的，用 $r e^{-r^2/(4x)}/(2\sqrt\pi\,x^{3/2})$ 反演 $e^{-r\sqrt v}$。在速率 $1+x$ 处，令 $z=1/(4x)$、$r_j=j+\sigma T/10$。密度的符号由 $2\mathbb E[r_1e^{-zr_1^2}]-\mathbb E[r_2e^{-zr_2^2}]$ 决定。两项在 $z=0$ 都等于 $2$，而 $r_1\le1.2<1.8\le r_2$，故差对每个 $z>0$ 严格为正。两侧还有相同的裸速率均值 $199/100$，可从 $L_\sigma(v)$ 的一次项读出。一般的 $d$ 可用 $n+1$ 个分离区间构造，使密度中的指数和在 $z=0$ 处恰从 $z^n$ 项开始。

多点体积矩匹配给出有限速率混合的显式误差界。若速率个数固定，两种曲线仍有正的一致间隔。推导见[附录 A.11](appendix-a.md#sec-ou-appa-regge-rate-mixtures)。

靠近最慢速率的可积边界，体积响应还有一个可直接读取的尺度（手工推导，`ARGUED`）。设 $k>0$，径向幂为 $v^{k-1}$，$\lambda_1$ 是已标定的最小裸速率。令 $\delta=b+\lambda_1\downarrow0$，取 $\beta=z\sqrt\delta$，则固定 $z$ 时曲率耦合趋于零。换元 $y=\delta v$ 后，最慢组分在 $y$ 中的权重正比于 $y^{k-1}e^{-y}M(z\sqrt y)$。第 $i>1$ 个组分多出因子 $e^{-(\lambda_i-\lambda_1)y/\delta}$。固定正速率差和正的最慢组分权重时，较快组分在归一化质量中占 $O(\delta^k)$，在归一化一阶矩中占 $O(\delta^{k+1})$。因此 $\delta m_b$ 收敛到最慢组分的 $y$ 均值 $f(z)$，在有界的 $z$ 区间上误差一致为 $O(\delta^k)$。

记 $Q(z)=\mathbb E M(z\sqrt G)$，其中 $G$ 服从形状 $k$、速率一的 Gamma 分布。对 $y$ 分部积分得 $f(z)=k+zQ'(z)/(2Q(z))$。若 $n$ 是形状律首个非零奇矩的阶数，则 $f(z)-f(-z)$ 首项为 $n\Gamma(k+n/2)\mathbb E[T^n]z^n/(n!\Gamma(k))$。因此在共同最慢速率、相同耦合大小 $h$ 下，固定足够小的 $z>0$ 并取 $\delta=(h/z)^2$，两种符号的归一化读数之差趋于非零值。对同一固定混合，固定平移时的正负读数差随 $h^n$ 衰减。把最慢速率的标定误差控制在 $o(h^2)$，即可保留这个边界极限。 [归一化体积与辨号推导](https://github.com/the-omega-institute/trureturing-books/issues/1604#issuecomment-7248503313)

即使最慢速率只能标定到 $h^2$，两次平移仍可消去辨号时的主要误差。以单速率、$k=1$ 的形状律 $P(T=-1)=2/3$、$P(T=2)=1/3$ 为例（手工推导，`ARGUED`）。取 $h>0$、$\widehat\lambda>h^2$，令各候选独立选择 $\lambda=\widehat\lambda+ah^2$、$\beta=uh$，其中 $|a|,|u|\le1$。在 $b_c=-\widehat\lambda+ch^2$ 处测量平均体积，记 $y_c=h^2m_{b_c}$。两个平移都在可积域内。辨号量为

$$
D=\frac{1}{y_{64}}-\frac{1}{y_{16}}-48.
$$

取均值倒数的原因可由上面的 Gamma 积分看出。令 $s=c+a$、$z=u/\sqrt{s}$，则 $y_c^{-1}=s/f(z)$。本例中 $1/f(z)=1-z^2-z^3 L(z)$，其中 $L(0)=3\sqrt{\pi}/8$。故倒数中的共同项 $a-u^2$ 在相减时消去，余下 $D=u^3(C_{16}-C_{64})$，其中 $C_c=L(z)/\sqrt{s}$。在整个参数区间上，有理区间估计给出 $C_{16}-C_{64}>1/80$，所以 $D$ 与 $\beta$ 同号。若 $h/2\le|\beta|\le h$，则正支有 $D>0.006295$，负支有 $D<-0.011789$。由 $y_c\ge1/(c+1)$ 控制取倒数时的误差，每个 $y_c$ 可容许 $1/500000$ 的绝对误差。用带误差读数计算 $D$，大于 $-11/4000$ 判为正，小于该值判为负。

只保留其中一个平移时，对每个固定的 $0<|u|\le1$，正负两支都能通过调节 $a$ 实现 $y_c^{-1}=c-u^2$。两个平移一起也允许大小不同的正耦合。固定 $y_{16}^{-1}=15$ 后，连续调节速率，$y_{64}^{-1}$ 在 $u=1/2,9/10,1$ 处依次低于、高于、低于 $63.017$，故两个不同的 $u$ 精确给出同一对读数。这一辨号误差界使用了指定的两点形状律，实际周期格的相应误差界仍待确定。 [倒数展开、误差界与同号双解的区间验算](https://github.com/the-omega-institute/trureturing-books/issues/1604#issuecomment-7249899975)

若 $T=0$ 几乎处处，体积响应仍确定这一混合，但与曲率系数无关。在这里的 $4^4$ 周期格上，两个曲率符号都有正概率。将公共边写成 $y=x+\mathbf1_J$，其中 $J$ 是非空坐标子集，$k=|J|$。先令 $q_{xy}$ 只依赖步数 $k$，依次取 $(1,1,3242533/10^7,1)$。再取一组带顶点棋盘形变的长度，令 $\epsilon(x)=(-1)^{\sum_i x_i}$，并设

$$
q_{xy}=b_k\left(1+\frac{11}{100}[\epsilon(x)+\epsilon(y)]\right),\qquad
(b_1,b_2,b_3,b_4)=(1,13/10,59/40,6/5).
$$

每条共享边都有一致的长度。前一形状的链单形彼此全等，后一形状按起点奇偶性分成两类。三角形的两段连续坐标步数为 $p,q$ 时，相邻单形数为 $n=p!q!(5-p-q)!$。将各单形中这个铰链的贡献写成 $A_h(2\pi/n-\theta_{\sigma h})$，即可按单形累加整圈亏角。区间计算给出两形状的最低脂肪度分别大于 $0.06250002$、$0.0636659$，均通过 $1/16$ 的门槛，且其 $T$ 分别约为 $-153.825201281$、$2.23077469674$。

两个中心附近均可让全部 $3840$ 条平方边长独立变化。依次取坐标半宽 $10^{-10}$ 和 $10^{-8}$，再把各盒全部边的平方长度都除以 $16$，即可满足 $V<1$ 并保持 $T$。脂肪度给出 $Q_\sigma^2\le96V_\sigma$，故归一化所需的总体积可用正卦限椭球 $\sum_e n_e q_e^2\le960$ 的体积从上方控制，其中 $n_e$ 为边 $e$ 所属的四单形数。用两个可行盒的体积除以这一上界，分别得到 $P(T<-153.825)>10^{-39656}$ 和 $P(T>2)>10^{-31976}$。[形状盒、体积与尾概率的区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/3403a6a7a373e7d177d6b877766845104cc2a77e/experiments/ch39-omega-research/replay/ch39-regge-shape-support.md) · [Arb 复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/3403a6a7a373e7d177d6b877766845104cc2a77e/experiments/ch39-omega-research/replay/ch39-regge-shape-support.py)

更进一步，$P$ 绝对连续，支撑是包含 $[-153.825,2.23]$ 的有界闭区间。各单形的 Gram 矩阵 $G_\sigma$ 随平方边长线性变化。严格脂肪度条件为 $\det(G_\sigma)^{1/4}>Q_\sigma/2$，正定锥上左边凹、右边凸，故全格的严格可行锥凸。沿两个可行点的线段，$T$ 连续取遍中间值；按比例缩小使任一严格形状进入 $V<1$，所以它的任一读数邻域都有正概率。脂肪度边界是有限个非零多项式零集的一部分，体积截面 $V=1$ 亦为零测集。支撑就是严格锥的像的闭包。$T$ 在该连通开锥上实解析且非常数，所以至少一个偏导数的零集为零测集。在其余点可用 $T$ 作局部坐标，故一维零测集的原像也是零测集。

::: {.remark #prob-ou-ch10-regge-shape-symmetry title="曲率负尾的反射具有零概率"}
记单个四单形的贡献为 $F_\sigma=\sum_{h\subset\sigma} A_h(2\pi/n_h-\theta_{\sigma h})$。每个容许单形都满足局部上界 $F_\sigma<(5/4)\sqrt{V_\sigma}$。为覆盖全部形状，先将最大平方边长归一化为一。沿任一边的正交补作投影，余下的四面体直径至多为一，Gram 行列式至多为 $1/2$。于是 $\det G_\sigma\le q_e/2$，脂肪度条件给出 $1/8\le q_e\le1$。五个顶点按循环标号，最长边只需考虑跨一步或两步两种情形，每种情形的另外九条平方边长落在一个盒内。

在这两个盒上，区间细分同时包围 Gram 行列式及其一阶偏导。将边 $ij$ 两端相对其对面三角形的向量投影到该三角形的正交补，得到 $\cot\theta=(\partial_{q_{ij}}\det G_\sigma)/(2A_h\sqrt{\det G_\sigma})$。再由欧氏 Schläfli 恒等式，$dF_\sigma=\sum_h(2\pi/n_h-\theta_{\sigma h})\,dA_h$。对微分逐项取区间界，即可控制每个小盒中容许点与盒心之间的分数差。将局部上界对全部 $6144$ 个单形求和，再用柯西–施瓦茨不等式，得到

$$
 T=\frac{\sum_\sigma F_\sigma}{\sqrt{\sum_\sigma V_\sigma}}
   <\frac54\sqrt{6144}<97.98 .
$$

事件 $T<-153.825$ 有正概率，其反射的概率为零，因此该格的已知形状律关于零不对称。对上文的有限正混合模型，任一正平移开区间上的完整精确平均体积响应由此可确定带符号的耦合 $\beta$，以及每个不同率值对应的合并权重。[全域证明与区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/7e1ff8cd38daec5d94d481c4f79028935c00e09e/experiments/ch39-omega-research/replay/ch39-regge-global-upper.md)

首个非零奇矩出现在多低的阶数？记 $a=(5/4)\sqrt{6144}$，取三步边的平方长度为 $0.34650$，其他边为一，允许全部 $3840$ 条边独立扰动 $\pm0.01047$。在此盒心线性化 $S_R+b\sqrt V$，其中 $b=137.59358$。盒心值加上整个盒内的二阶余项上界仍为负，而线性项在中心反射下变号。因此至少半个盒子满足 $T<-b$。统一缩放使全盒满足 $V\le1$。为包围截断内的容许体积，每个单形贡献一个十边因子，以及一个只涉及五条二步或三步边的因子。每条边恰好出现在二十四个因子中，可以逐边使用 Hölder 不等式。在各自最长平方边长为一的截面上估计这两个积分，并在十边积分里保留 Gram 行列式权，得到 $P(T<-b)>4.22\cdot10^{-6334}$。对每个奇数 $k\ge42951$，单是这段负尾的贡献在绝对值上就超过整个正侧的上界 $a^k$，所以 $\mathbb E[T^k]<0$。

把负曲率阈值略微调低，可以在更宽的盒中取得更多尾部概率。三步边起点的坐标和为偶数时，平方长度取 $[0.3422,0.3597]$，奇数时取 $[0.3412,0.3587]$；其余平方边长取 $[0.96,1]$。两种局部盒的所有角点均通过脂肪度检验。用盒中的独立均匀分布计算 $S_R+b\sqrt V<0$ 的体积比例，这次取 $b=133.867$。单形行列式对每条平方边长分别为凹，逐边平均可用盒心值包住 $\mathbb E\sqrt V$。对作用量，每条边的中点余项至多为该边二阶偏导上界乘以区间宽度的平方再除以 $24$。所得平均得分为负，结合得分的统一下界，盒中至少有 $1.08\cdot10^{-6}$ 的体积满足 $T<-b$。将盒缩入 $V\le1$，再用十边与五边投影积分包住分母，得 $P(T<-b)>1.61\cdot10^{-5622}$。与 $a^k$ 比较，现在每个奇数 $k\ge41479$ 都有 $\mathbb E[T^k]<0$。

若 $C_d(\cos t)=\cos(dt)$ 且 $d$ 为奇数，$C_d$ 在 $[-1,1]$ 上至多为一，在 $x>1$ 上等于 $\cosh(d\operatorname{arcosh}x)$。以 $p$ 表示宽盒证书给出的概率下界，便有 $\mathbb E[C_d(T/a)]<1-p[1+C_d(b/a)]$。取 $d=15565$ 时右端为负，因此至多这一阶便有非零奇矩。取对数保留 $M$ 首个非零奇次项的阶数与系数，所以已知形状律时，$\log H(w)$ 至多到这一阶就有能确定带号耦合的系数。一阶矩与三阶矩是否为零仍待确定。对任一奇数 $d$ 满足 $p[1+C_d(b/a)]<1$，切比雪夫极值节点上的插值可构造满足同一尾部约束、且至 $d$ 阶奇矩均为零的绝对连续分布。

同时控制作用量和体积可进一步将阶数上界降至 $15277$。令 $v_0=67.624$，在另一个按步数和起点奇偶性划分的乘积盒上取 $W=S_R+126.101(V-v_0)/(2\sqrt{v_0})$。逐坐标中点积分及其二阶余项包住均值，将每条边在全格的带符号导数相加可得 $\operatorname{Var}W<4.41831$、$\operatorname{Var}V<0.006661$。单侧方差不等式给出，盒内超过 $0.03144$ 的体积同时满足 $W<-126.101\sqrt{v_0}$ 与 $V\le68.015$。平方根的切线上界使该事件落在 $T<-126.101$ 内。平方边长缩放到物理截断后，雅可比为 $68.015^{-1920}$；用投影归一化上界计算得到 $\Pr(T<-126.101)>10^{-4913.315}$。于是 $\mathbb E[C_{15277}(T/97.98)]<-0.072$，但首个非零奇矩的确切阶数仍待确定。[精确盒端点、联合事件与区间积分](https://github.com/the-omega-institute/trureturing-experiments/blob/8803143b3a65aa93cff4e022683a08bf443786df/experiments/ch39-omega-research/replay/ch39-regge-first-odd-moment.md)

物理形状测度的大部分集中在紧邻脂肪度边界的一层。把最大平方边长归一到一，从所有平方边长均为一的形状出发，沿一条射线走到边界点 $b=\mathbf1-r_*u$，其中 $u$ 的最小分量为零、最大分量为一。射线内侧的形状可写成 $(b+s\mathbf1)/(1+s)$，$0\le s<\infty$。在 $V\le1$ 的截断下积掉共同尺度，每个坐标片的测度为 $r_*^{3839}V(b+s\mathbf1)^{-1920}\,ds\,du/3840$。合并不同边界方向时要保留权重 $r_*^{3839}$。

固定射线，同时增加所有平方边长。每个单形的格拉姆矩阵增加 $sH$，其中 $H=(I+\mathbf1\mathbf1^{\mathsf T})/2$。相对于 $H$ 的四个特征值之和至多为 $4(1+s)$，故它们的倒数之和至少为 $4/(1+s)$，从而 $d\log V/ds\ge2/(1+s)$。在条件径向积分中换元，得到 $s>a$ 的概率至多为 $(1+a)^{-3839}$，对每个 $u$ 都成立。保留 $s\le1/64$ 时，舍去的概率小于 $1.5\times10^{-26}$。利用 $-6100<T<97.98$，对保留层重新归一化后，一阶矩的绝对误差小于 $9\times10^{-23}$，三阶矩的绝对误差小于 $3.3\times10^{-15}$。判断两者的符号，还需要在各边界方向上带着物理权重计算带号曲率积分。[边界积分与尾部常数的精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/74ac573fe356a5d08c430587fb8001848ffa3edd/experiments/ch39-omega-research/replay/ch39-regge-boundary-shift.md)

在这一层内，物理体积本身也变化很小。在同一条射线上记 $X=V(b+s\mathbf1)/V(b)$。对每个单形取 $w_\sigma=\sqrt{V_\sigma}$ 与 $\alpha=(5/16)^{1/4}/\sqrt{24}$，四个相对格拉姆特征值给出 $\alpha\le w_\sigma'\le5^{3/4}\alpha$。由于 $V'=2\sum_\sigma w_\sigma w_\sigma'$ 且各 $w_\sigma$ 递增，较晚处的 $V'$ 至少为较早处的 $5^{-3/4}$ 倍。在条件积分中从 $s$ 换到 $X$，可得 $\Pr(X>x\mid b)\le5^{3/4}x^{-1919}$，其中 $x\ge1$。体积增幅超过百分之一的概率小于 $1.705\times10^{-8}$，相对增幅的均值小于 $0.001151$。导数沿射线可以下降。例如将全部体对角线的平方边长设为 $2/15$、其余设为一，在共同缩放到物理截断以前有 $V''/V=-1280/361$。[体积增幅与允许格点上的反例](https://github.com/the-omega-institute/trureturing-experiments/blob/dbbc8264dcabcd9dd2de5b7d621649c3a30fd00b/experiments/ch39-omega-research/replay/ch39-regge-boundary-volume-excess.md)

还能同时积去 $512$ 条边。每条正向跨越三个坐标轴的边，若其起点的坐标和为偶数，就选中它。一个四单形是依次沿四个坐标轴各走一步的链。它的两条三步边分别从第一、第二个顶点出发，起点奇偶性相反，故每个单形恰好含一条选中边。在 $3840$ 条边中固定其余 $3328$ 条后，每个单形的脂肪度约束只限制一个自由变量，允许的条件区域是 $512$ 个区间的乘积。给每个单形分配铰链项 $A_h(2\pi/n_h-\theta_{\sigma h})$，其中 $n_h$ 为铰链的总关联数。按选中边分组，体积和作用量都变成单变量函数之和。用一个拉普拉斯变量展开 $V^{-1920-k/2}$ 后，一阶、三阶曲率矩的内层积分化为一维积分的乘积与有限项求和。去掉共同尺度，外层还须在 $3327$ 维区域上积分。

固定保留边之后，胖度边界也能改变窄窗概率的幂次。在同一四周期格的两个截面上，只把一条保留边的平方边比从 $1$ 改为 $999/1000$。以共同锚归一另一条边，考察它在各自可行上端点以下宽为 $h$ 的窗口。零曲率下，归一化的条件概率分别按 $h^4$ 和 $h^{3/2}$ 衰减。原因是前一个端点同时压缩六条独立自由边，后一个只压缩一条。每条受压边的允许区间都以离端点距离的平方根收缩。固定这些保留比的截面在原始构型空间中测度为零。若用有限宽筛选来估计原始样本的命中率，还须对保留比积分。[端点的胖度证书与条件概率](appendix-a-regge-stability.md#sec-ou-regge-conditional-endpoint)

这一分解也给出归一化误差。把每个允许区间等分成 $4096$ 段，在每段上用割线插值该组单形的体积。利用单边变化时格拉姆行列式的二次表达式，可证插值归一化常数与真值之比介于 $1$ 和 $1.000458$ 之间。采用该近似权重时，曲率 $T$ 的分布与物理分布的总变差小于 $0.000115$。要判断低阶奇矩的符号，还须控制带号积分本身。[独立边、单变量积分与插值界](https://github.com/the-omega-institute/trureturing-experiments/blob/74a492d1bd2c7ade017805ab5b70c27d1fc1a153/experiments/ch39-omega-research/replay/ch39-regge-parity-fibers.md)

若保留的 $3328$ 条边的平方长度全都相等，曲率会怎样？将这些平方长度同时缩放为一。在每个单形中，设自由边的平方长度为 $t$，经过它的三角形面积为 $A(t)=\sqrt{t(4-t)}/4$。这样的三角形有三个，其中两个铰链的关联数为四，另一个为六，三者的二面角都满足 $\cos\theta=(2-t)/(2(3-t))$。由施莱夫利恒等式，单形铰链和的导数化为 $F'(t)=A'(t)(4\pi/3-3\theta)$。在脂肪度允许的整个区间 $t(8-3t)\ge\max(1,t)^4$ 上，最大值取在 $\theta=4\pi/9$ 处。此处的十个铰链项之和仍小于 $-0.0325$。每个单形的体积至多为 $1/(24\sqrt3)$。对全部 $6144$ 个单形求和，即使 $512$ 条自由边各自独立变化，仍有 $T<-16.42$。因此按物理权重 $V^{-1920}$ 计算的条件一阶矩、三阶矩均为负。再对其余保留形状取平均后的符号仍待求。[铰链二面角与全区间界](https://github.com/the-omega-institute/trureturing-experiments/blob/71b553b3c7ef1fa9d2c6821fb919c5f30eca1c1a/experiments/ch39-omega-research/replay/ch39-regge-equilateral-fiber.md)

也有一族保留形状，使 $512$ 条自由边在整个允许区域中怎样取值都得到正曲率。设一条保留边从奇偶符号 $\epsilon=(-1)^{\sum x_i}$ 的格点出发，正向跨过 $j$ 个坐标轴。令其平方长度与 $L_j[1+0.11\epsilon(1+(-1)^j)]$ 相差至多 $10^{-8}$，其中 $(L_1,L_2,L_3,L_4)=(1,1.3,1.475,1.2)$。每条自由边属于六个偶起点单形和六个奇起点单形。把含同一自由边的奇、偶单形配对，逐个估计各自的十个铰链项。在共同允许的整个区间，每对的作用量之和都大于 $0.005$，体积之和都小于 $0.075$。对 $3072$ 对求和便有 $T>1$。若所有保留边的平方长度都与一相差至多 $10^{-8}$，同样的计算给出 $T<-16$。固定共同尺度后，两族外边配置在物理测度下都有正概率，因为各自都容纳一个严格满足脂肪度约束的全维盒。可见条件一阶矩、三阶矩在外边形状的两个开集上分别取正值和负值。[两种外边配置与区间核验](https://github.com/the-omega-institute/trureturing-experiments/blob/f45961157cc0c6b8c4c877398dcb6b2564ce7b5a/experiments/ch39-omega-research/replay/ch39-regge-signed-fibers.md)

全格点采样给出了全局均值的数值读数。把 $3840$ 条边按跨越的坐标轴集合分为 $15$ 组，同一四单形内每组至多一条边。在密度正比于 $e^{-V}$ 的允许锥上，同时提议把一组内各条边的平方长度乘以各自的 $e^\delta$。在脂肪度允许时以 $\min(1,e^{\delta-\Delta V_e})$ 的概率接受，提议的雅可比贡献了指数中的 $\delta$。每轮更新再从形状参数为 $1920$、率为一的伽马分布重抽共同体积。四条链从正曲率、深负曲率和等边形状出发，各扫过全格 $2048$ 次。舍弃前半后每八轮保留一次，所得 $512$ 个曲率都低于 $-27$，$T$ 和 $T^3$ 的样本均值分别为 $-29.4374$ 和 $-25551.8$。在这一转移律下，$T$ 的积分自相关时间约为十轮，两个样本均值的统计标准误约为 $0.05$ 和 $120$。固定其余边时，同一组边的条件律可以逐边精确积分；在统计精度内，这一转移律和逐组精确条件抽样都保持该条件律。两种更新的 $18$ 条链合并给出 $\mathbb ET=-29.365\pm0.005$、$\mathbb ET^3=-25363\pm14$（`NUM`），新链的样本中 $T\le-27$ 的比例约为 $0.9998$。这些自相关读数尚无严格混合误差界，但两个符号可以改用独立样本判定，不需要混合假设。令 $Z(\lambda)=\int e^{-V+\lambda S_R}\,dq$，积分取遍允许锥。共同体积与形状独立，所以若 $\log Z(\lambda)\le\log Z(0)-g$ 且 $g>0$，就有 $\Pr(T\ge0)\le e^{-g}$ 和 $\mathbb ET\le-g/(\lambda\,\mathbb E\sqrt V)$（`ARGUED`）。取 $\lambda=3/2$。先用 Hölder 与 Finner 不等式把 $Z(\lambda)$ 化到只含四个单形的积分，再用独立样本给两侧定界，得到 $\mathbb ET\le-1.26$、$\mathbb ET^3\le-2.0$、$\Pr(T\ge0)\le e^{-82.9}$（`NUM`）。这组不等式出错的概率不超过 $2\times10^{-10}$，前提是把伪随机数当作真随机数，并忽略双精度舍入；它是抽样证书，不是证明。按这份证书，这张格在零耦合处属于下文形状均值非零的情形：任取 $2r$ 个互异正平移，局部读数雅可比都满秩（`NUM`）。更强的断言 $\Pr(T\le-27)>98^3/(98^3+27^3)$ 既无证明，也没有这样的证书。[判据、块积分与抽样证书](appendix-h-regge-volume-readings.md#sec-ou-apph-zero-coupling-sign) · [转移律、四链数据与符号判据](https://github.com/the-omega-institute/trureturing-experiments/blob/23f84aaad536a1204fa654020d78a87e3eca1b98/experiments/ch39-omega-research/replay/ch39-regge-lattice-sampler.md) · [单组精确对照与多链合并](https://github.com/the-omega-institute/trureturing-experiments/blob/d8a8033061dea2532eb68efb5139f5fa5fd6f9da/experiments/ch39-omega-research/replay/ch39-regge-sampler-crosscheck.md)

在这 $512$ 条偶起点边上再加 $97$ 条奇起点边，仍可逐条积分。两个选中边若同属一个单形，就在两者之间连一条线。逐单形核对得到 $609$ 个变量、$582$ 条连线，分成 $27$ 棵树。此时同一单形可以同时限制两个变量。把这种单形的体积、带号铰链项和允许性条件都保留在对应的双变量因子里。从叶节点开始，将其变量积分掉，传给父节点的结果只依赖父边的平方长度。反复消去叶节点，得到每棵树的积分，最外层形状区域的维数降为 $3230$。若保留原来的全部偶起点边，每加一条奇起点边就增加六条连线。由森林的边数界，至多可加 $102$ 条；上述构造距此上界五条。双变量积分的数值误差和低阶曲率矩的符号仍待确定。[树积分与全部单形的复算](https://github.com/the-omega-institute/trureturing-experiments/blob/0be09533540401854d0a9ca89da5458d0613307b/experiments/ch39-omega-research/replay/ch39-regge-forest-integral.md)

负尾也能在有限耦合下区分作用量的两个符号。在同一 $V\le1$ 的归一化测度下取 $Z_\pm(s)=\mathbb E[e^{\pm s S_R}]$。尺度齐次性使 $R=\sqrt V$ 与 $T$ 独立，且 $R$ 在 $[0,1]$ 上的密度为 $3840r^{3839}$。用 $b=133.867$ 及其尾部概率下界 $p$ 积分这一径向密度可得 $Z_-(s)/Z_+(s)>p(a/b)e^{s(b-a)}$，故在 $s\ge360.730$ 时负耦合的配分函数超过正耦合的两倍。[盒中平均、有限响应与尾部信息界](https://github.com/the-omega-institute/trureturing-experiments/blob/feedc5df869f72b9cba5b51a3383f87f64a2c0b9/experiments/ch39-omega-research/replay/ch39-regge-first-odd-moment.md)

这个比值还能确定充分大的耦合强度。其对数导数在 $s\ge360.52$ 时大于 $0.001$，在 $s\ge400$ 时大于 $3.54$。负尾为何能控制斜率？令 $Y=-S_R$，对所求斜率下界 $\eta$ 取 $c=a+\eta$，并在起始耦合 $s_0$ 取 $r_0=1-1/(s_0b)$。以大于 $p(1-r_0^{3840})$ 的概率，差值 $Y-c$ 超过 $g=br_0-c>0$。函数 $u e^{su}$ 在整条实线上的最小值为 $-1/(es)$，所以 $\mathbb E[(Y-c)e^{s(Y-c)}]>p(1-r_0^{3840})g e^{sg}-1/(es)$。对上述两组起点和斜率，右端在起点为正，此后递增。故负号配分函数的对数导数超过 $c$，正号的对数导数则是 $S_R<a$ 的倾斜平均。若对数比的测量误差至多为 $\epsilon$，则 $[400,\infty)$ 上任意两个与读数相容的耦合至多相差 $2\epsilon/3.54$。[斜率与反演误差界](https://github.com/the-omega-institute/trureturing-experiments/blob/987679bc030d58a7480312f150ddfc7cac368a99/experiments/ch39-omega-research/replay/ch39-regge-response-slope.md)

要计算均值，可以先把总体积积分掉。以 $e^{-V}$ 对允许锥内的平方边长加权并归一化，形状的分布与截在 $V\le1$ 的原分布相同，体积独立服从形状参数 $1920$、速率一的 Gamma 分布。全格的 $6144$ 个单形等价。故只需对一个指定单形的局部曲率贡献 $F_\sigma$ 求加权平均，再乘以 $6144\,\Gamma(1920)/\Gamma(1920+1/2)\approx140.2261$。给定邻居后，该单形的十条平方边长只涉及 $106$ 个单形因子。这些因子另含 $200$ 条边，其联合分布仍由全格确定。在这个加权积分里把所有平方边长截在 $160$ 并重新归一化，对形状均值的误差小于 $10^{-124}$，对三阶矩的误差小于 $10^{-117}$。三阶矩使用总曲率的立方，须保留不同单形之间的相关性。[条件积分、等边背景算例与截断误差](https://github.com/the-omega-institute/trureturing-experiments/blob/ba28a975c44816e0278a7f0ad0cb0abba44ece71/experiments/ch39-omega-research/replay/ch39-regge-local-moment-integral.md)

能否利用形状的凸性估计这个平均值？平方边长的容许锥是凸的，因为各单形的 $(\det G_\sigma)^{1/4}$ 为凹函数，而脂肪度条件要求它至少等于最长平方边长的一半。但在 $V\le1$ 截断下，两个正测度开球的整个中点集都可以落在截断之外。令普通边的平方边长为一，体对角线取 $4/3+u_x$。每个格点 $x$ 发出的体对角线属于 $24$ 个四单形，其 Gram 行列式均为 $d_x=1/3-3u_x^2/16$，故 $V=\sum_x\sqrt{d_x}$。将 $u_x$ 全取 $1/6$ 或全取 $-1/6$，再将两组平方边长同乘 $7/85$，两端的 $V^2=51631104/52200625<1$，中点的 $V^2=157351936/156601875>1$。脂肪度严格通过，因而这些读数给出全维的反例。

任取在非零容许锥上为正的线性归一化 $\ell(q)=1$。积分掉尺度后，相对于截面上欧氏面积的形状密度为 $f\propto V^{-1920}$。在 $256$ 条体对角线方向上保持 $\ell$ 不变，只需满足一个线性方程。它与以零为中心的立方体 $|u_x|\le1/6$ 的交集有顶点，在顶点处至少 $255$ 个坐标达到界限，否则可沿两个自由坐标作双向扰动。取该扰动及其相反数，再同除以中心构型的 $\ell$ 值，两端密度相等，中点与端点的密度之比至多为 $[(1+255\sqrt{63/64})/256]^{1920}<2.89\times10^{-7}$。每种这样的截面都有非凸的密度上水平集。用形状密度的拟凹性控制低阶曲率矩的路线由此排除；一阶和三阶矩的符号仍由全格积分决定。[体对角线与截面密度的精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/70eb120d2380f4b1f6cfe5259bd70e53847d4efc/experiments/ch39-omega-research/replay/ch39-regge-local-moment-integral.md)
:::

**未知曲率下的全局有限读数（`ARGUED`）。** 固定一个已知的有界形状律、$k>0$ 与支撑上限 $r$，并取任意非空正开区间 $I$。在每个候选中，共同曲率耦合 $\beta$ 为实数，至多有 $r$ 个互异正速率，裸权重为正且归一化。对 $I$ 中 $4r+1$ 个平移组成的几乎每一个互异点组 $(b_1,\ldots,b_{4r+1})$，任意两个完整均值响应不同的候选都能由这组读数区分。因此，点组可以在候选参数揭示之前选定。

支撑数为 $s,t$ 的候选对共有 $2s+2t\leq4r$ 个参数。有界形状律与正速率给出配分积分的局部一致可积控制，故均值关于参数和平移联合实解析。对完整响应不同的一对候选，差函数 $D(b)$ 的每个零点都有有限重数。若在 $b_j$ 的零点重数为 $m_j$，就使用方程 $D^{(m_j-1)}(b_j)=0$。这些方程关于各个平移的雅可比为对角矩阵，第 $j$ 个对角元 $D^{(m_j)}(b_j)$ 非零。隐函数定理把这一重数层局部包含在一个至多 $2s+2t$ 维的光滑图中。参数与平移的联合空间是第二可数的，取可数图覆盖并投影到 $4r+1$ 维平移空间，所得集合为零测集。再对重数向量和支撑数配对取并，就得到一个对所有候选对通用的零测例外集。

对上面已证形状律不对称的周期 $4^4$ 格，一般点组因此确定带符号的 $\beta$、所有互异速率及对应的合并归一化裸权重。对非退化的对称形状律，曲率只可识别到 $|\beta|$。形状变量恒为零时，均值读数与 $\beta$ 无关。

**速率与形状相关时的有限读数（手工推导，`ARGUED`）。** 在三速率模型中固定两点形状边缘 $P(T=-1)=2/3$、$P(T=2)=1/3$，允许每个候选各自选择速率和形状的联合律。取 $k=1$、补偿速率 $x_i\in[15/8,5]$、$|\beta|\le10^{-3}$。完整均值曲线仍确定提出体积幂后的密度因子 $H(w)=\sum_{i,t}p_{i,t}e^{-(x_i+\beta^2)w^2+\beta tw}$，其中 $p_{i,t}$ 是配分倾斜前的联合质量，$w=\sqrt V$，$t\in\{-1,2\}$。密度因子的尺度由 $H(0)=1$ 固定。不同指数对线性无关。先提出最小二次衰减率中的最大线性指数，再令 $w\to+\infty$，就能逐项分离系数。两个形状边缘均为正，所以当 $\beta\ne0$ 时，出现的线性指数恰为 $-\beta,2\beta$，两者之和读出带号耦合。$\beta=0$ 时只出现零指数，体积曲线只能确定速率边缘。

完整均值曲线还能标定绝对配分。由 $H(0)=1$ 得 $bZ(b)\to1$，所以 $\log Z(b)=\lim_{B\to\infty}\bigl[-\log B+\int_b^B m(s)\,ds\bigr]$。有限区间上的积分给出精确的比值 $Z(b)/Z(B)$。令两支共用同一联合律，取等模异号耦合 $\beta_\pm=\pm h$，其中 $0<h\le10^{-3}$。记 $L(b)=\log[Z_+(b)/Z_-(b)]$，$\Delta m=m_+-m_-$。在 $-15/8<b\le B$、$B\ge100$ 时，截止积分和一项末端读数满足

$$
\left|L(b)-\int_b^B\Delta m(s)\,ds-\frac23 B\Delta m(B)\right|
\le 15000\,hB^{-5/2}.
$$

对正平移 $\sigma$，在配分积分中换元 $y=\sigma V$，写 $z=\sigma^{-1/2}$，则 $z\mapsto-z$ 对换两支的归一化配分函数。写 $L(\sigma)=L_0(z)$。$L_0$ 的展开只含奇次项，而 $\mathbb ET=0$ 消去一次项。在末端取 $z_B=B^{-1/2}$，链式求导给出 $B\Delta m(B)=(z_B/2)L_0'(z_B)$，即末端量对第 $n$ 次项乘以 $n/2$。因此修正恰好消去原先的 $B^{-3/2}$ 项。用复圆 $|z|=1/5$ 上的柯西估计可界住余项。例如，把质量 $2/3,1/3$ 分别放在 $(X,T)=(2,-1),(4,2)$，修正仍留下非零的 $B^{-5/2}$ 项。 [系数余项界与锐阶算例](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7273032994)

**形状各占一枚速率时的均值次序（手工推导，`ARGUED`）。** 固定 $k,h>0$，两支共用倾斜前的两点制备 $(x_1,-1),(x_2,2)$，权重为 $2/3,1/3$，耦合取 $\beta_\pm=\pm h$，裸速率为 $x_i+h^2$。在 $b>-\min(x_1,x_2)-h^2$ 上，若 $d=(x_2-x_1)/h^2\ge1/2$，则 $L=\log(Z_+/Z_-)$ 严格递增、$m_+<m_-$。因此每个 $b_j<B$ 的差 $L(b_j)-L(B)$ 为负，五个比值的分离应取 $\max_j|L(b_j)-L(B)|$。若 $d\le0$，两均值的次序相反。若 $0<d<1/2$，$m_--m_+$ 在唯一的 $b_*$ 处由正转负。任取两个互异平移，至少一处精确均值可辨号。在 $b_*$ 处，$m_\pm'=-\operatorname{Var}_\pm(V)$ 给出严格的方差间隔 $\operatorname{Var}_-(V)-\operatorname{Var}_+(V)>0$。当 $d\uparrow1/2$，固定 $h,k$，这个间隔按 $(1/2-d)^{9/2}$ 衰减。[交叉证明、方差首项与复算](appendix-h-regge-volume-readings.md#sec-ou-apph-two-rate-crossing)。下面参考配分的展开取 $k=1$。 若两支共用制备、各自的仪器零点在各平移间固定但未知，在 $k=1920$、$x_i\in[15/8,5]$ 和 $0\le x_2-x_1\le h^2/2$ 的两槽模型下，任意两个 $b\ge-7/4$ 的报告都可能相合。三点 $(-7/4,0,17/16)$ 消去常量后，在 $0<h\le10^{-3}$ 上仍有大于 $9700h^5$ 的最小最大范数间隔。[三点弦差与有理证书](appendix-h-regge-volume-readings.md#ou-regge-additive-zero-three-mean-shifts)

令 $u=h\sqrt v$、$d=(x_2-x_1)/h^2$、$E=e^{du^2}$。未归一的体积密度比是 $r(u)=e^{-2u}(2E+e^{3u})/(2E+e^{-3u})$。$\log r$ 的导数乘一个正因子后等于 $\cosh(3u)-2du\sinh(3u)-2E+E^{-1}$。当 $d\ge1/2$、$u>0$，前两项不超过 $\cosh(3u)-u\sinh(3u)$，其四次及以上系数全负，故小于 $1+3u^2/2$。而 $2E-E^{-1}>1+3u^2/2$，由 $2e^{u^2/2}-e^{-u^2/2}$ 的正系数得到。因此 $r(h\sqrt v)$ 随体积严格递减。配分比是它在负支体积律下的期望，对 $b$ 求导给 $-\operatorname{Cov}_-(V,r(h\sqrt V))>0$，符号可用两个独立体积样本的差积得到。

要看这个阈值为何精确，提出共同的 $e^{-(b+x_1)v}$ 后，两支径向因子的差为 $(4/3)e^{-u^2}\sinh u(e^{-du^2}\cosh u-1)$。三次系数为 $(4/3)(1/2-d)$，在 $d=1/2$ 时首项变为 $-u^5/9$。以 $y=(b+x_1)v$ 换元，$z=h/\sqrt{b+x_1}$。在足够小的复圆上，可用 $e^{-y/2+C\sqrt y}$ 支配积分，所以可逐项积分，再用两支在 $z=0$ 的正配分值选定局部解析对数。若 $d<1/2$，$L$ 的首项为 $(4/3)(1/2-d)\Gamma(5/2)z^3$，大平移时 $L$ 递减。阈值上首项为 $-\Gamma(7/2)z^5/9$。例如 $x_1=2,x_2=5$ 在整个 $0<h\le10^{-3}$ 上都给出严格递增，因而任意五个在参考点左侧的有符号差都无法给出正的统一下界。 在 $k=1$、$x_1,x_2\in[15/8,5]$、$0\le d\le1/2$、$0<h\le10^{-3}$ 的共同制备下，原布局前两个平移 $-7/4,17/16$ 上的两支均值差至少有一项绝对值超过 $h^5/1200$，五阶可达。若 $x_1\le5-h^2/2$，任一探针单独使用都可因调节 $d$ 而精确相合。[双均值的五阶界和锐系数](appendix-h-regge-volume-readings.md#ou-regge-two-fixed-means)

**共用相关律与远端参考的五项辨号（手工推导，`ARGUED`）。** 只记录每支相对于同一远端平移 $B$ 的对数配分，比较量便是 $f(b)=L(b)-L(B)$。在任一固定紧窗 $J\subset(-15/8,\infty)$ 内，依次取五个探针 $b_0,\ldots,b_4$，用 $f[b_0,\ldots,b_j]$（$0\le j\le4$）作读数。重复节点用 Hermite 差商。五点全重合时，第 $j$ 项是第 $j$ 阶导数除以 $j!$。若 $B$ 超过只依赖 $J$ 的有限门槛，则在上述 $k=1$、共用同一倾斜前三槽联合律与 $0<h\le10^{-3}$ 的条件下，五项最大绝对值至少为 $c(J)h^{11}$，其中 $c(J)>0$。此界同时覆盖 $L(B)$ 的两种符号和任意探针合流。十一阶可达。对每个固定四项布局，充分小的 $h$ 可使四项精确相合。例如 $J=[-7/4,2201/100]$，可取 $B\ge10^{180}$、$c(J)=2\cdot10^{-108}$。若两支每条差商误差至多 $\eta$，$2\eta<c(J)h^{11}$ 即排除共报。误差预算作用于差商坐标。从五份相近的普通读数计算差商时，还须计入间距的放大。 [合流行列式与正权算例](appendix-h-regge-volume-readings.md#sec-ou-appa-regge-distant-reference) 若速率槽数可随耦合调整，固定槽数给出的幂次精度便会失效（手工推导）。至多 $1+\lceil3/h^2\rceil$ 槽就可使两支完整体积律的总变差和绝对配分差在该例的 $J$ 上分别至多为 $84h^3e^{-3\pi^2/(8h^2)}$ 和 $3h^3e^{-3\pi^2/(8h^2)}$。有界速率下单点的完整体积律仍可精确辨号。因为立方差是 $2h^3$，这类制备没有一致的正 Hölder 误差指数。[截尾构造与正求积](appendix-h-regge-volume-readings.md#sec-ou-appa-regge-distant-reference)

当两支共用同一套形状与速率的制备时，能否辨号还取决于怎样标定速率带宽。仍取六个平移 $b_j=(j-1/(2j))^2-2$、$\beta_\pm=\pm h$，取 $k=1$，固定 $T=-1,2$ 的边缘概率为 $2/3,1/3$，并设补偿速率为 $7/2+h^2U$，两种形状的速率支撑并集至多三点。在 $0\le U\le D_*$ 内，$D_*\simeq1.944370656$ 是固定制备能同时消去配分核差的三、五、七、九次项的临界带宽。一次项因这组固定的形状边缘概率恒为零。令 $G(h)$ 是制备可随 $h$ 调整时六点均值差的最小无穷范数。两种标定皆有 $G(h)=h^{11}(C_0+C_2h^2+O(h^4))$，其中 $C_0\simeq6.77658\times10^{-8}$。仅限制 $U$ 落在区间内时，最优制备容许最高速率向内移动，$C_2\simeq-2.43259\times10^{-7}$。若两个端点都必须有质量，达到该阶系数的制备在最高速率增加少量 $T=-1$ 的条件质量，$C_2$ 升至约 $-1.30432\times10^{-7}$。比较同一制备的正负两支预测时，若两支各自在每个平移点的绝对误差都小于 $G(h)/2$，仍可辨号。 [临界带宽与两种标定的推导](appendix-h-regge-volume-readings.md#sec-ou-appa-regge-exact-span)

三枚速率、两列各两个自由质量和一枚耦合共八个参数。沿用上面的零点重数论证，碰撞点组来自维数至多十六的模型对。在任一非退化的紧平移区间 $J\subset(-15/8,\infty)$ 上，碰撞条件由解析等式和不等式给出，半解析分层使入射集的闭包也至多十六维。因此，$J$ 的内部中选取十七个互异平移，有开稠密且满测度的点组可从精确读数辨识 $\beta$，其中包含有理点组。对任一这样的点组，在参数闭盒上应用 Łojasiewicz 不等式还得到 $|\beta-\beta'|\le C\|m-m'\|_\infty^\alpha$，其中 $C,\alpha>0$ 依赖布点。此处给出存在性，最少读点、可用的误差常数与实际周期格的相关形状律仍待确定。 [半解析分层与误差界](https://doi.org/10.1007/BF02699126)

单速率时，任意两个预先固定的正平移 $b_1<b_2$ 都会漏掉曲率符号。设已知有界形状律在两个方向的端点 $a_\sigma=\operatorname{ess\,sup}(\sigma T)$ 均为正，其中 $\sigma=\pm1$。令 $X=m_{b_1}$，$\rho=m_{b_2}/X$。在 $((b_1/b_2)^2,1)$ 内任选一个闭区间。只要 $X$ 充分大，区间内每个 $\rho$ 都使同一对精确读数 $(X,\rho X)$ 同时容许正、负耦合。

原因在于，大耦合时控制体积的是对应方向的形状端点。对上面的单位速率 Gamma 变量 $G$，令 $L_\sigma(z)=\log\mathbb E e^{z\sigma T\sqrt G}$，$G$ 与 $T$ 独立。将 $\sqrt G$ 换成 $zx$，指数中的二次式为 $z^2(-x^2+\sigma T x)$。其上界由 $a_\sigma$ 给出；限制到 $\sigma T>a_\sigma-\epsilon$ 并在 $x=(a_\sigma-\epsilon)/2$ 的小邻域积分，即得相应下界。因此 $L_\sigma(z)/z^2\to a_\sigma^2/4$。凸性给出的左右割线界又推出 $L_\sigma'(z)/z\to a_\sigma^2/2$。由分部积分，单位速率均值 $f_\sigma(z)=k+zL_\sigma'(z)/2$ 满足 $f_\sigma(z)\sim a_\sigma^2z^2/4$。由于 $L_\sigma''\ge0$ 且最终 $L_\sigma'>0$，此均值在尾部严格递增。

现在固定第一项读数 $X$，让 $t=\lambda+b_1>b_1$ 变化。在递增支上解 $f_\sigma(z)=Xt$，取 $\beta=\sigma z\sqrt t$。记 $d=b_2-b_1$，则第二项读数满足
$$
\frac{m_{b_2}}{X}=\frac{t}{t+d}\frac{f_\sigma(z\sqrt{t/(t+d)})}{f_\sigma(z)}
\longrightarrow H(t)=\left(\frac{t}{t+d}\right)^2 .
$$
当 $X\to\infty$ 时，收敛在 $t>b_1$ 的任一紧区间上一致。$H$ 严格递增，值域恰为 $((b_1/b_2)^2,1)$。在目标比值区间两侧各取一个 $H(t)$ 值，两种符号的连续读数比都在其间穿过每个目标。特别地，固定正支速率 $\lambda_0>0$ 后，每个充分大的 $\beta_+$ 都有精确匹配的负支，且可取 $\lambda_-\to\lambda_0$、$|\beta_-|/\beta_+\to a_+/a_-$。上面的格点证书给出 $a_+/a_-\le40\sqrt6/153.825<0.637$。因此，对这个周期格，全局恢复单个速率与带符号耦合至少要三个固定正平移，几乎任意五个就足够。三个能否做到仍是开放问题。[端点极限、精确匹配与积分复算](https://github.com/the-omega-institute/trureturing-books/issues/1604#issuecomment-7250049167)

对一般支撑上限 $r$，$4r+1$ 的锐性、明确可验证的全局点组、重建算法和定量噪声界仍是开放问题。

**未知曲率下的局部有限读数（手工推导，`ARGUED`）。** 若共同曲率耦合 $\beta$ 也未知，几个正平移的精确均值能在给定参数附近把曲率与宇宙学系数分开？固定已知的 $k>0$ 和有界形状变量 $T=S_R/\sqrt V$ 的分布，记 $M(s)=\mathbb E e^{sT}$。平移后的体积密度正比于 $v^{k-1}e^{-bv}M(\beta\sqrt v)\sum_{i=1}^r a_i e^{-\lambda_i v}$，其中恰有 $r$ 个有序不同的正速率，$a_i>0$ 且权重和为一。先看单速率、零耦合。令 $t=b+\lambda$，均值对速率与耦合的导数分别为 $-k/t^2$ 和 $C/t^{3/2}$，其中 $C=(\mathbb ET)\Gamma(k+1/2)/(2\Gamma(k))$。第二列来自 Gamma 分布的 $\operatorname{Cov}(V,\sqrt V)$ 乘以 $\mathbb ET$。当 $C\ne0$ 时，两列的比随 $\sqrt t$ 改变，任意两个不同平移即能局部分辨这两个参数。

一般有 $2r$ 个自由参数。在 $\beta\ne0$ 且 $T$ 非恒零时，一般的 $2r$ 个读数就够了。若所有均值的一阶变分为零，未归一化配分函数的对数变分独立于平移，拉普拉斯唯一性遂使未归一化权重的对数变分也为常数。在大体积端，最慢速率的变分给出线性于 $v$ 的项；消去它，耦合项除以 $\sqrt v$ 后趋于所选形状端点。若所选端点为零，非平凡单侧形状的均值非零，小体积端的 $\sqrt v$ 项仍可检出耦合。逐项消去不同速率后，读数微分张成整个参数对偶空间。因此对每个固定参数，可逆的平移组开稠密且满测度；由不变域定理，更少读数不能在开邻域上单射。

**零耦合且形状均值非零时的选点（手工推导，`ARGUED`）。** 单速率的任意选点性质延续到多个速率。在 $\beta=0$ 且 $\mathbb ET\ne0$ 时，任取 $2r$ 个互异正平移，局部读数雅可比都满秩。把配分函数的权重和速率变分写成 $(b+\lambda_i)^{-k}$ 及其速率导数，成对的列给出合流 Vandermonde 行列式。曲率变分多出一个 $\sqrt v$ 因子。将它写成 $(2\sqrt\pi)^{-1}\int_0^\infty(1-e^{-uv})u^{-3/2}\,du$，曲率列便是平移速率列的积分。每对原速率列贡献一个平方差，故积分中的行列式同号且不恒为零。以正配分函数归一化后再对平移求导，Rolle 定理将非零读数变分的不同零点数限制为 $2r-1$。[行列式推导与双速率有理复算](https://github.com/the-omega-institute/trureturing-books/issues/1817#issuecomment-7238122005)

零耦合且形状均值为零时，令 $c=\mathbb ET^2/2$，把共同的二次项吸收到 $\widetilde\lambda_i=\lambda_i-c\beta^2$。若 $K(s)=e^{-cs^2}M(s)$ 的首个非常数项为奇次 $m$，带号坐标 $u=\beta^m$ 在零点给出正比于 $v^{m/2}$ 的未归一化权重对数变分，与至多线性增长的混合变分独立；一般 $2r$ 个读数仍能恢复符号。

五次首项说明了选点为何会依赖混合（手工推导，`ARGUED`）。设 $K(s)=1+\kappa s^5+O(s^6)$，$\kappa\ne0$。给定 $k>0$ 和任意四个互异正平移，固定第一个补偿速率 $x>0$。存在间距 $d_*>0$，使零耦合、速率为 $x,x+d_*$、裸权重相等的混合具有如下性质：在它的每个邻域内，都有耦合分别为 $+h,-h$ 的两个模型，在四处给出完全相同的平均体积，且 $h>0$ 可任意小。一个满足假设的形状律在 $-2,0,1,3$ 上的概率依次为 $(4,8,5,1)/18$，给出 $c=5/6$、$\kappa=1/18$。周期格点的低阶奇矩仍待确定。

为看清第四个读数何时丢失符号，沿等权混合改变速率间距 $d$。前三项均值对两个速率和权重比的雅可比可逆，因而负支可重拟合这三项。取 $u=\beta^5$，在 $u=0$ 处，第四项正负支读数差对 $u$ 的导数等于完整雅可比行列式的两倍除以前三项的混合子式。子式始终同号。令 $t=b+x$，将列中消去的同阶项扣除后，小间距处完整行列式的符号由幂次 $(-2,-3,-4,-7/2)$ 决定，大间距处则由 $(-2,k,k-1,-7/2)$ 决定，两处的公共符号因子相同。[指数和零点界](lean:D5/S3/Analytic/ExponentialSum/DescartesRule.zero_bound)保证四列互异幂在四个节点上的行列式非零。两组幂次的排列奇偶相反，故第四项读数差在两个有限间距处异号。对每个充分小的 $h>0$，连续性给出使它恰为零的中间间距。[行列式推导、有理区间与体积积分复算](https://github.com/the-omega-institute/trureturing-books/issues/1785#issuecomment-7247138485)

**三阶形状律的选点（手工推导，`ARGUED`）。** 若 $\mathbb ET=0$ 且 $\mathbb ET^3\ne0$，取 $u=\beta^3$。任取 $2r$ 个互异平移 $b_j>-\lambda_1$，均值映射在 $(a_1,\ldots,a_{r-1},\widetilde\lambda_1,\ldots,\widetilde\lambda_r,u)$ 中都有局部 $C^1$ 逆。这里 $-\lambda_1$ 是零耦合配分函数的可积下界，达到或低于它时最慢速率项的积分发散。允许的零平移和负平移也可用正平移的证明。把所有 $b_j$ 增加同一个常数，把所有速率等量减小，使两者均为正，密度和参数变分都保持不变。

在正平移的证明中，三阶曲率列来自 $v^{3/2}=\frac{3}{4\sqrt\pi}\int_0^\infty(e^{-zv}-1+zv)z^{-5/2}\,dz$。两个扣减项落在原有配分函数与混合变分的张成空间内，剩余的平移速率列给出同号的合流行列式。归一化后使用同样的 Rolle 零点界，便得到任意允许选点的满秩性。局部逆由 $u$ 恢复 $\beta$ 的符号，读数个数达到维数下界。[完整推导与精确有理复算](https://github.com/the-omega-institute/trureturing-books/issues/1847#issuecomment-7238512079)

任意选点的满秩性是逐个混合成立的。若 $\beta=0$、权重固定且严格为正，所有速率沿 $\lambda_i=L+h\xi_i$ 合拢到 $L>0$（$\xi_i$ 固定且互异，$h\downarrow0$），固定 $2r$ 个互异的 $b_j>-L$。上述坐标下的均值雅可比奇异值从大到小按 $h$ 的幂次衰减，指数依次为 $0,0,1,\ldots,r-1,r+1,\ldots,2r-1$（空区间省略）。行列式除以 $h^{2r(r-1)}$ 趋于有限非零值。双速率时，最小奇异值按 $h^3$ 衰减，行列式按 $h^4$ 衰减。

对速率作泰勒展开，可将混合变分改写为前 $2r-1$ 阶速率矩的变分。第 $n$ 阶的权重列带 $h^n$，速率列带 $h^{n-1}$。去掉这些幂后，取值与一阶导数组成合流矩阵，其子式给出各奇异值的阶。变换后的读数列在极限中正比于 $(b+L)^{-n-1}$，而立方坐标的列正比于 $(b+L)^{-5/2}$。这些相异幂函数在固定读数点上形成可逆矩阵。于是基点线性反演中，读数误差传到 $u$ 的放大系数趋于有限正值，即使联合反演对混合参数已变得病态。[碰撞极限推导与双速率复算](https://github.com/the-omega-institute/trureturing-books/issues/1888#issuecomment-7238618354)

这个有限极限也可能很大。取 $k=1$，令 $T$ 以概率 $2/3$、$1/3$ 分别取 $-1$、$2$，并在 $b_j=(j-1/(2j))^2-2$（$1\le j\le6$）处读取均值。若三原子混合的补偿速率限制在 $[15/8,5]$，则任一 $\rho>0$ 的窗口 $|\beta|,|\beta'|\le\rho$ 内的统一界 $\lvert u-u'\rvert\le C\|m-m'\|_\infty$ 都要求 $C>3\,811\,441$（手工推导，`ARGUED`）。让三个速率从区间内部合拢到 $5$，并记 $\tau_j=(b_j+5)^{-1}$。把各读数变分除以 $\tau_j^2$ 后，五个混合方向张成采样的次数不超过四的多项式，曲率方向正比于 $\sqrt{\tau_j}$。五阶差商消去这五个混合方向。将它在原读数上的权重绝对值之和除以剩余的曲率信号，即得合流时的放大率。[完整推导与有理区间复算](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7239159894)

记 $\mathcal A(\beta;x,a)$ 为这个六点布局中读数无穷范数误差对 $u=\beta^3$ 的局部放大率。在基点 $(\beta;x,a)$ 处，三枚补偿速率 $x_i$ 和两个独立权重给出雅可比的五个混合方向。当雅可比可逆时，消去这五列的余子式向量 $\ell_\beta$ 与 $u$ 的读数变分列 $c_\beta$ 给出 $\mathcal A=\|\ell_\beta\|_1/|\ell_\beta c_\beta|$。固定严格正的概率权重，让三枚互异的补偿速率从区间内部合流于 $5$，记放大率的极限为 $\mathcal A_5(\beta)$。

《OMEGA 数学》§8.1 的射流给出 $K(s)=e^{-s^2}\mathbb E e^{sT}=1+s^3/3-s^4/4+O(s^5)$。代入 $s=\beta\sqrt v$，配分积分中对 $u$ 的变分便有零耦合项 $v^{3/2}/3$ 和关于 $\beta$ 的一次项 $-\beta v^2/3$。 [射流代数](https://github.com/the-omega-institute/trureturing-books/blob/74e53372782e78594192a0a4e943fdcf4141d5b6/books/omega-math/zh/ch08-dfinite-jets-and-cayley-unification.md#sec-ch08-dfinite-jet-ring)

沿用上述 $k=1$、两点形状律和六个平移 $b_j$。取带宽 $0<r\le25/8$，正负两支各自在 $[5-r,5]$ 上独立选取至多三原子的补偿速率概率律，裸权重在每支内归一。用三枚速率和闭权重单纯形参数化时，允许原子合并或消失。这类概率律因而紧致，连续的读数距离可取到最小值。对异号等模的耦合 $\beta_\pm=\pm h$，固定 $q=2h^3/r^5>0$ 后令 $r$ 趋零。两组六点读数向量的最小无穷范数距离除以 $r^5$，趋于下式（手工推导，`ARGUED`）。

$$
D(q)=\min_{\lvert d_5\rvert\le 1/256,\ d_1,\ldots,d_4\in\mathbb R}
\max_j\left\lvert q\,\frac{3\sqrt\pi}{8}\tau_j^{5/2}
+\sum_{n=1}^5 n\tau_j^{n+1}d_n\right\rvert.
$$

这里 $d_n$ 来自两组标准化速率亏量 $(5-x_i)/r$ 的第 $n$ 阶矩差乘以 $r^{n-5}$。配分函数的射流给出五个矩方向。要让读数差保持在 $r^5$ 量级，前四阶矩在极限必须相合。用首一多项式 $T_5(2y-1)/512$ 代替 $y^5$，低阶矩相消，该多项式在 $[0,1]$ 的取值范围给出第五矩差上界 $1/256$。六个交错极值点分给两组三原子概率律即可取到等号。按需将六点向中点收缩，可得到任意 $0<|d_5|\le1/256$，负号由交换两组得到。固定六点，微调权重，使两组质量各为一，并使前四阶矩差（正支减负支）为 $r^{5-n}d_n$。齐次解的带符号权重消去零至四次幂，因而只能是五阶差商权重的倍数。差商权重在每组内同号，零质量条件迫使该倍数为零。权重改变量为 $O(r)$，故保持正性，第五矩差趋于 $d_5$。$d_5=0$ 时的上界由非零目标连续逼近。 [矩匹配与阈值的完整推导](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7248503854)

去掉第五矩约束时，合流差商给出 $q/\mathcal A_5(0)$。达到该读数差所需的第五矩差随 $q$ 线性增加，在 $q_*\approx 2.48131\times10^{-4}$ 达到 $1/256$。因此 $0<q\le q_*$ 时有限混合可在极限达到合流放大率，$q>q_*$ 时 $D(q)>q/\mathcal A_5(0)$。这个阈值适用于上述异号等模、速率带收窄的极限。

在 $\beta=0$，对任意三枚互异的 $x_i\in[15/8,5]$ 及严格正的概率权重，$\mathcal A(0;x,a)$ 都严格小于 $\mathcal A_5(0)\in(3\,811\,441.155351,\,3\,811\,441.155352)$（手工推导，`ARGUED`）。零耦合配分函数的三个极点和两个交错零点生成五个平方 Cauchy 列。用余子式消去这五列并选定余子式向量的符号后，若对所有 $j$ 有 $b_j+y>0$，附加速率 $y$ 的取值列留下 $\prod_i(y-x_i)^2$ 乘以严格正的因子。把 $v^{3/2}/3$ 写成带两项扣减的平移速率积分，两项扣减都被消去，剩下同号的曲率信号。

对互异速率，先用 Borchardt 恒等式约去信号和噪声权重和共有的 Cauchy 行列式因子，其中含有速率合流时消失的 Vandermonde 因子。将约简后的两量同除以一次 Cauchy 矩阵删去第六行后的永久式，再各自除以相应的正合流极限。逐行比较及 $181$ 个有理闭盒给出归一化信号超过归一化噪声权重和的量严格大于 $r/2000$，其中 $r=\max_i(5-x_i)>0$。内点速率可以从下方任意逼近 $5$，所以 $\mathcal A_5(0)$ 正是零耦合局部放大率的上确界，前述统一常数须满足 $C\ge\mathcal A_5(0)$。 [完整推导与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7242364436)

在上端点的合流极限中，对整个 $0<|\beta|\le10^{-3}$ 有严格的二阶界（手工推导，`ARGUED`）

$$
0.159\beta^2<1-\frac{\mathcal A_5(\beta)}{\mathcal A_5(0)}<0.160\beta^2.
$$

合流时，在曲率列上加上 $\beta/3$ 倍的二阶速率导数列，消元后的信号保持原值，修正列关于 $\beta$ 的一次系数恰为零。用二十阶截断射流计算余子式的系数，再用拉普拉斯矩和加权级数范数控制实积分与行列式的余项。有理证书保证余子式和曲率信号保号，并在除以 $\beta^2$ 后仍给出严格余量，因此合流极限在整个窗口中于零耦合严格最大。 [射流代数](https://github.com/the-omega-institute/trureturing-books/blob/b0a22a8bfe4517c58a91aae98f7f38208adb1f4a/books/omega-math/zh/ch08-dfinite-jets-and-cayley-unification.md#sec-ch08-dfinite-jet-ring) · [完整推导与精确有理区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/e8d23923bcdf25b2502618004d76f0e785b5281c/experiments/ch39-omega-research/replay/upper-endpoint-coalescence/README.md)

沿耦合改变基点时，固定三枚互异的内点补偿速率 $x_i\in(15/8,5)$ 和严格正的概率权重。混合列对 $\beta$ 的一次项为零。曲率列的 $-\beta v^2/3$ 项在消去混合方向后，由附加速率列在各 $y=x_i$ 处的二阶导数给出。每个导数含有 $\prod_{l\ne i}(x_i-x_l)^2$ 乘以严格正的因子，因而这一项使正的曲率信号随 $\beta$ 起初下降。于是 $\partial_\beta\log\mathcal A(0;x,a)>0$，充分小的正耦合会增大该混合自身的局部放大率（手工推导，`ARGUED`）。例如 $x=(2,7/2,19/4)$、$a=(1/5,3/10,1/2)$ 时，有理区间将零点斜率夹在 $(0.66109971477969,\,0.66109971477970)$ 内。 [完整推导与斜率复算](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7242657644)

沿 $x_i=5-hd_i$ 合流，固定互异的 $d_i>0$ 和严格正的概率权重，零点斜率除以 $h^4$ 趋于有限正值。利用合流曲线在零点的严格负二阶导数和混合列的合流延拓，对充分小的 $h>0$，该混合在 $|\beta|\le10^{-3}$ 内的唯一最大点为 $\beta_h>0$，且 $\beta_h/h^4$ 趋于有限正值。最大点带来的对数增益为 $O(h^8)$，零耦合时距上端点极限的亏量至少为 $h$ 的一个正倍数。因此沿这类固定偏移族，$\mathcal A(\beta_h;x,a)$ 仍严格低于 $\mathcal A_5(0)$（手工推导，`ARGUED`）。 [固定偏移族的比较](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7242657644)

在上面的六点模型中，固定共同耦合 $|\beta|\le10^{-3}$，令 $x_i=5-r\xi_i$，其中 $0\le\xi_i\le1$、$\max_i\xi_i=1$，并固定概率权重 $a_i\ge0$、$\sum_i a_i=1$。每枚速率重复两次，用 Hermite–Newton 差商表示五个混合方向。记 $Z_j$ 为第 $j$ 点的配分函数，令 $X_j=(13/4)/(b_j+5)$，将读数变分的第 $j$ 行乘以 $Z_j^2 X_j^{-4}$。记 $S(r)$ 为五列消元后的曲率信号绝对值，$N(r)$ 为折回原读数坐标后的绝对余子式噪声权重之和。于是 $\mathcal A=N/S$，而 $F(r)=S(r)/S(0)-N(r)/N(0)$ 比较信号和噪声相对于合流端点的增长。在整个耦合窗口内，$0\le r\le11/10$ 上有 $F'(r)>0.00328$，其中 $1\le r\le11/10$ 上有 $F'(r)>0.139$。由 $F(0)=0$，当三枚补偿速率都在 $[39/10,5]$ 且至少一枚低于 $5$ 时，得到 $\mathcal A(\beta;x,a)<\mathcal A_5(\beta)\le\mathcal A_5(0)$。重节点和零权处取保留五个混合列的差商延拓（手工推导，`ARGUED`）。 [内段径向界](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7246716974) · [外段推导与有理证书](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7247015620) · [合流曲线的有理证书](https://github.com/the-omega-institute/trureturing-experiments/blob/e8d23923bcdf25b2502618004d76f0e785b5281c/experiments/ch39-omega-research/replay/upper-endpoint-coalescence/README.md) 在更小的子区间上，$F'(r)>0.01029$ 对 $17/20\le r\le9/10$ 成立，$F'(r)>0.0811$ 对 $9/10\le r\le21/20$ 成立。

在上面的六点模型中，固定共同耦合 $|\beta|\le10^{-3}$，令 $x_i=5-r\xi_i$，其中 $0\le\xi_i\le1$、$\max_i\xi_i=1$，并固定概率权重 $a_i\ge0$、$\sum_i a_i=1$。每枚速率重复两次，用 Hermite–Newton 差商表示五个混合方向。记 $Z_j$ 为第 $j$ 点的配分函数，令 $X_j=(13/4)/(b_j+5)$，将读数变分的第 $j$ 行乘以 $Z_j^2 X_j^{-4}$。记 $S(r)$ 为五列消元后的曲率信号绝对值，$N(r)$ 为折回原读数坐标后的绝对余子式噪声权重之和。于是 $\mathcal A=N/S$，而 $F(r)=S(r)/S(0)-N(r)/N(0)$ 比较信号和噪声相对于合流端点的增长。

对整个耦合窗口，$0\le r\le27/20$ 上有 $F'(r)>0.00328$，其中 $13/10\le r\le27/20$ 上有 $F'(r)>0.01$。由 $F(0)=0$，当三枚补偿速率均在 $[73/20,5]$ 且至少一枚低于 $5$ 时，$\mathcal A(\beta;x,a)<\mathcal A_5(\beta)\le\mathcal A_5(0)$。在重节点和零权处，差商延拓保留五个混合列（手工推导与有理区间证书，`ARGUED`）。 [内侧径向界](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7247538683) · [外侧径向界与原配分积分复算](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7247735802) · [合流曲线](https://github.com/the-omega-institute/trureturing-experiments/blob/e8d23923bcdf25b2502618004d76f0e785b5281c/experiments/ch39-omega-research/replay/upper-endpoint-coalescence/README.md)

在上面的六点模型中，固定共同耦合 $|\beta|\le10^{-3}$，令 $x_i=5-r\xi_i$，其中 $0\le\xi_i\le1$、$\max_i\xi_i=1$，并固定概率权重 $a_i\ge0$、$\sum_i a_i=1$。每枚速率重复两次，用 Hermite–Newton 差商表示五个混合方向。记 $Z_j$ 为第 $j$ 点的配分函数，令 $X_j=(13/4)/(b_j+5)$，将读数变分的第 $j$ 行乘以 $Z_j^2 X_j^{-4}$。记 $S(r)$ 为五列消元后的曲率信号绝对值，$N(r)$ 为折回原读数坐标后的绝对余子式噪声权重之和。于是 $\mathcal A=N/S$，而 $F(r)=S(r)/S(0)-N(r)/N(0)$ 比较信号和噪声相对于合流端点的增长。

对整个耦合窗口，$0\le r\le13/10$ 上有 $F'(r)>0.00328$，其中 $5/4\le r\le13/10$ 上有 $F'(r)>0.07$。由 $F(0)=0$，当三枚补偿速率均在 $[37/10,5]$ 且至少一枚低于 $5$ 时，$\mathcal A(\beta;x,a)<\mathcal A_5(\beta)\le\mathcal A_5(0)$。在重节点和零权处，差商延拓保留五个混合列（手工推导与有理区间证书，`ARGUED`）。 [内侧径向界](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7247362773) · [外侧径向界与原配分积分复算](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7247538683) · [合流曲线](https://github.com/the-omega-institute/trureturing-experiments/blob/e8d23923bcdf25b2502618004d76f0e785b5281c/experiments/ch39-omega-research/replay/upper-endpoint-coalescence/README.md)

在上面的六点模型中，固定共同耦合 $|\beta|\le10^{-3}$，令 $x_i=5-r\xi_i$，其中 $0\le\xi_i\le1$、$\max_i\xi_i=1$，并固定概率权重 $a_i\ge0$、$\sum_i a_i=1$。每枚速率重复两次，用 Hermite–Newton 差商表示五个混合方向。记 $Z_j$ 为第 $j$ 点的配分函数，令 $X_j=(13/4)/(b_j+5)$，将读数变分的第 $j$ 行乘以 $Z_j^2 X_j^{-4}$。记 $S(r)$ 为五列消元后的曲率信号绝对值，$N(r)$ 为折回原读数坐标后的绝对余子式噪声权重之和。于是 $\mathcal A=N/S$，而 $F(r)=S(r)/S(0)-N(r)/N(0)$ 比较信号和噪声相对于合流端点的增长。

将《OMEGA 数学》§8.1 的指数流与速率差商逐阶代入配分矩，保留前八阶的方向依赖，再用绝对矩控制高阶耦合与径向余项。对整个耦合窗口，$0\le r\le5/4$ 上有 $F'(r)>0.00328$，其中 $6/5\le r\le5/4$ 上有 $F'(r)>0.46$。由 $F(0)=0$，当三枚补偿速率都在 $[15/4,5]$ 且至少一枚低于 $5$ 时，得到 $\mathcal A(\beta;x,a)<\mathcal A_5(\beta)\le\mathcal A_5(0)$。重节点和零权处取保留五个混合列的差商延拓（手工推导与有理区间证书，`ARGUED`）。 [内侧径向界](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7247188177) · [外侧径向界与独立积分复算](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7247362773) · [合流曲线](https://github.com/the-omega-institute/trureturing-experiments/blob/e8d23923bcdf25b2502618004d76f0e785b5281c/experiments/ch39-omega-research/replay/upper-endpoint-coalescence/README.md)

在上面的六点模型中，固定共同耦合 $|\beta|\le10^{-3}$，令 $x_i=5-r\xi_i$，其中 $0\le\xi_i\le1$、$\max_i\xi_i=1$，并固定概率权重 $a_i\ge0$、$\sum_i a_i=1$。每枚速率重复两次，用 Hermite–Newton 差商表示五个混合方向。记 $Z_j$ 为第 $j$ 点的配分函数，令 $X_j=(13/4)/(b_j+5)$，将读数变分的第 $j$ 行乘以 $Z_j^2 X_j^{-4}$。记 $S(r)$ 为五列消元后的曲率信号绝对值，$N(r)$ 为折回原读数坐标后的绝对余子式噪声权重之和。于是 $\mathcal A=N/S$，而 $F(r)=S(r)/S(0)-N(r)/N(0)$ 比较信号和噪声相对于合流端点的增长。在整个耦合窗口内，$0\le r\le6/5$ 上有 $F'(r)>0.00328$，其中 $11/10\le r\le6/5$ 上有 $F'(r)>0.38$。由 $F(0)=0$，当三枚速率都在 $[19/5,5]$ 且至少一枚小于 $5$ 时，得到 $\mathcal A(\beta;x,a)<\mathcal A_5(\beta)\le\mathcal A_5(0)$。重节点和零权处取保留五个混合列的差商延拓（手工推导，`ARGUED`）。 [径向界的推导与有理证书](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7246012259) · [有理证书及原配分复算](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7247188177) · [合流曲线的有理证书](https://github.com/the-omega-institute/trureturing-experiments/blob/e8d23923bcdf25b2502618004d76f0e785b5281c/experiments/ch39-omega-research/replay/upper-endpoint-coalescence/README.md)

固定共同耦合 $|\beta|\le10^{-3}$，沿速率亏量比较六点放大率与合流值。写 $x_i=5-r\xi_i$，其中 $r=\max_i(5-x_i)$、$0\le\xi_i\le1$、$\max_i\xi_i=1$，并固定方向和概率权重 $a_i\ge0$、$\sum_i a_i=1$。每枚速率重复两次，用 Hermite–Newton 差商表示五个混合方向。记 $Z_j$ 为第 $j$ 点的配分函数，令 $X_j=(13/4)/(b_j+5)$，将读数变分的第 $j$ 行乘以 $Z_j^2 X_j^{-4}$。记 $S(r)$ 为五列消元后的曲率信号绝对值，$N(r)$ 为折回原读数坐标后的绝对余子式噪声权重之和。于是 $\mathcal A=N/S$，而 $F(r)=S(r)/S(0)-N(r)/N(0)$ 比较信号和噪声相对于合流端点的增长。重节点和零权处取保留五个混合列的差商延拓。以下实积分、行列式比较及误差界均为手工推导（`ARGUED`）。

合流点的一阶亏量只依赖两个量。令 $\Sigma=\sum_i(5-x_i)$、$\mu=\sum_i a_i(5-x_i)$，则当 $r\to0$ 时，一致地有

$$
\log\frac{\mathcal A_5(\beta)}{\mathcal A(\beta;x,a)}
=p_1(\beta)\Sigma+q_1(\beta)\mu+O(r^2).
$$

《OMEGA 数学》§8.1 的形式射流给出补偿形状因子与速率平移的系数。在差商基中，前四个混合列的一阶变动各可由下一列消去。在整个耦合窗口，有 $p_1\in(0.15979612,0.15979728)$、$q_1\in(-0.15639491,-0.15639469)$，且 $p_1+q_1>0.0034$。由 $0\le\mu\le r\le\Sigma$，一阶项严格大于 $0.0034r$（$r>0$）。对数亏量与 $F$ 在 $r=0$ 的一阶导数相同，故 $F'(0)>0.0034$。 [一阶系数的推导与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7242909893)

加入附加速率列后，平方 Cauchy 分解使信号行列式在每枚速率上带有平方因子。曲率射流的一次耦合项来自 $v^2$，等于在原速率处对该列求二阶导数后取加权和再乘一个常数。每个二阶导数保留与另两枚速率的平方差，合成 $r^4$ 因子，一次耦合对 $F'(r)$ 的贡献因而可由 $r^3$ 乘一个有界函数控制。消去幂次重复的采样列后，前二十阶的零耦合 Bernstein 下界、平移积分的绝对矩尾界和二次及以上的耦合矩界，在 $0\le r\le3/5$ 的六个径向区间上给出 $F'(r)>0.002$。在这段半径内，六个归一化噪声余子式的耦合扰动均小于 $0.00002$。 [五分之三径向界的推导与有理证书](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7244780274)

加入附加速率列后，信号行列式在每枚速率上带有平方因子。在其中一枚速率处求二阶导数，仍留下与另外两枚速率的平方差，可控制一次耦合项。二次耦合项用平移积分估计，平方因子消去常数与线性扣减项，二次扣减使平移量趋于零时的积分保持可积。零耦合径向展开的前二十八阶由伯恩斯坦系数验证为正。将方向排为 $(1,s,t)$，其中 $s\le t$。前十二阶方向下包围多项式的两个偏导在 Bernstein 基中的系数均为正，因而每个方向盒的左下角给出这些项的下界。右上角控制差商矩，并收紧平方 Cauchy 尾界中的两枚速率因子。两枚方向都接近零时，细分方向盒可减小径向尾界。扣除耦合误差及径向尾项后，归一化信号的增长仍快于噪声。平方 Cauchy 分解与耦合矩界同时保证六个噪声余子式保号。

加入附加速率列后，信号行列式在每枚速率上带有平方因子。在其中一枚速率处求二阶导数，仍留下与另外两枚速率的平方差，可控制一次耦合项。二次耦合项用平移积分估计，平方因子消去常数与线性扣减项，二次扣减使平移量趋于零时的积分保持可积。零耦合径向展开的前二十八阶由伯恩斯坦系数验证为正。将方向排为 $(1,s,t)$，其中 $s\le t$。在方向盒的左下角估计前八阶正项，在右上角控制差商矩及平方 Cauchy 尾界。两枚方向都接近一时，细分方向盒可在误差预算中保留更多方向信息。扣除耦合误差及径向尾项后，归一化信号的增长仍快于噪声。平方 Cauchy 分解与耦合矩界同时保证六个噪声余子式保号。

加入附加速率列后，信号行列式在每枚速率上带有平方因子。在其中一枚速率处求二阶导数，仍留下与另外两枚速率的平方差，可控制一次耦合项。二次耦合项用平移积分估计，平方因子消去常数与线性扣减项，二次扣减使平移量趋于零时的积分保持可积。将方向排为 $(1,s,t)$，其中 $s\le t$。《OMEGA 数学》§8.1 的射流卷积给出零耦合展开的系数。对前八阶，在概率权重的七次齐次表示中，伯恩斯坦系数保证各方向下界多项式随 $s,t$ 递增。因此每个闭盒的左下角给出这八阶的下界，右上角则控制差商矩和尾项。保留其余至第二十八阶的正性，再从径向导数中扣除耦合误差与径向尾项。平方 Cauchy 分解与耦合矩界同时保证六个噪声余子式保号。

在零耦合的全合流点，五个混合列化为 $1,X,\ldots,X^4$。展开两个归一化行列式并相减后，$[r^2]F$ 只依赖方向分量的和、平方和及前两个加权矩。保留这些项的符号，得到零耦合时的下界 $0.0089174$。在曲率配分列中加入一个到径向二阶为止可由混合列消去的修正，抵消耦合的一次项。有理矩界将整个耦合窗口内 $[r^2]F$ 相对零耦合的变动控制在 $0.000024$ 以内，因此 $[r^2]F>0.00889$。 [二阶项的推导与有理证书](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7243573695)

用未修正的曲率列，将两个有号行列式分别除以同一耦合下各自在 $r=0$ 的值。所得解析差在复圆 $|r|=1/4$ 上的模小于 $20$，实区间内的保号界使该差等于 $F$。利用二次项为正，从一阶下界中扣除三次及以上各项的柯西导数尾界，即得 $0\le r\le9\times10^{-4}$ 上的 $F'(r)>2.7\times10^{-4}$。 [近合流导数界](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7243573695) · [复圆与余子式证书](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7243399985)

平方 Cauchy 分解把导数界扩展到 $0\le r\le1$。在同一耦合窗口内，全段有 $F'(r)>0.00328$，在 $17/20\le r\le9/10$ 上有 $F'(r)>0.01029$，在 $9/10\le r\le1$ 上有 $F'(r)>0.0811$。由 $F(0)=0$，当三枚补偿速率都在 $[4,5]$ 且至少一枚小于 $5$ 时，$S(r)/S(0)>N(r)/N(0)$，因此 $\mathcal A(\beta;x,a)<\mathcal A_5(\beta)\le\mathcal A_5(0)$。 [十分之九径向界的有理证书](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7246012259) · [单位径向界的有理证书](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7246536267) · [合流曲线的有理证书](https://github.com/the-omega-institute/trureturing-experiments/blob/e8d23923bcdf25b2502618004d76f0e785b5281c/experiments/ch39-omega-research/replay/upper-endpoint-coalescence/README.md)

在 $0\le r\le1/16$ 内，更细的近合流证书给出 $F'(r)>0.00339775$。 近合流处，径向二阶项在 $r=1/16$ 对导数的贡献大于 $0.0011117625$。四至十阶与复圆 $|r|=3/10$ 所控制的尾项造成的总损失小于 $0.00076864$。向合流点缩放时，损失至少按二阶项导数的比例缩小，因此在 $1/16$ 窗口内，径向一次项系数的下界也给出 $F'(r)$ 的下界。四分之一窗口另有证书给出 $F'(r)>0.00056467>0.0005$（$0\le r\le1/4$）。展开行列式时，普通列若取到相同的采样幂，该项便为零。伯恩斯坦系数控制零耦合径向四至十二阶，积分矩界控制耦合扰动和十三至二十二阶，复圆 $|r|=4/5$ 控制二十三阶起的尾项。计入二、三阶的正贡献后，所得下界随 $(4r)^2$ 仿射变化，在区间两端均大于 $0.00056467$。 [十六分之一窗口的推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7243892730) · [四分之一窗口的推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7244309775)

加入附加速率列后，信号行列式在每枚速率上带有平方因子。在其中一枚速率处求二阶导数，仍留下与另外两枚速率的平方差，可控制一次耦合项。二次耦合项用平移积分估计，平方因子消去常数与线性扣减项，二次扣减使平移量趋于零时的积分保持可积。零耦合时，伯恩斯坦系数证书给出径向一次至二十八次项的正性。将方向排为 $(1,s,t)$，其中 $0\le s\le t\le1$，再按 $s$ 分段。每段上端同时收紧差商矩和平方 Cauchy 尾界中对应于 $s$ 的两枚因子。每段下端通过 $s+t\ge2s$ 为径向一次和二次项对导数的贡献提供正余量。扣除耦合误差及径向尾项后，归一化信号的增长仍快于噪声。平方 Cauchy 分解与耦合矩界同时保证六个噪声余子式保号。

为在更大半径上控制误差，将二次耦合项写成带三项扣减的平移积分。平方因子消去常数和线性扣减项，保留的二次扣减使积分在零平移处可积。Bernstein 系数验证零耦合径向展开的前二十八阶为正，余项从第二十九阶起估计。将最大方向分量排在首位，再按其余两枚中较小的一枚分段。方向分段的上端点通过完全齐次对称多项式收紧差商矩，下端点给出额外的一阶导数余量。用径向区间的左端点下界估计正的低阶导数，再减去右端点给出的径向尾项与耦合误差上界。平方 Cauchy 分解结合耦合矩界保证六个噪声余子式在 $0\le r\le9/10$ 保号，其归一化扰动均小于 $0.00032$。带符号的信噪差从零严格递增，噪声比为正，信号也因此保号。 [二次耦合积分与内段证书](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7245201274) · [方向分段与外段证书](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7246012259)

加入附加速率列后，信号行列式在每枚速率上带有平方因子。在其中一枚速率处求二阶导数，仍留下与另外两枚速率的平方差，可控制一次耦合项。二次耦合项用平移积分估计，平方因子消去常数与线性扣减项，二次扣减使平移量趋于零时的积分保持可积。《OMEGA 数学》§8.1 的射流卷积给出带符号的零耦合径向系数。将方向排为 $(1,s,t)$，其中 $s\le t$。按两枚较小方向分区，各自的上界收紧平方 Cauchy 分母与差商矩，下界通过 $s+t$ 保留前三阶的导数余量。大方向闭盒需要保留更强的三阶方向项，才能在扣除耦合扰动和径向尾后证明归一化信号增长快于噪声。平方 Cauchy 分解与耦合矩界同时保证六枚噪声余子式保号。

加入附加速率列后，信号行列式在每枚速率上带有平方因子。在其中一枚速率处求二阶导数，仍留下与另外两枚速率的平方差，可控制一次耦合项。二次耦合项用平移积分估计，平方因子消去常数与线性扣减项，二次扣减使平移量趋于零时的积分保持可积。零耦合径向展开的前二十八阶由伯恩斯坦系数验证为正。将方向排为 $(1,s,t)$，其中 $s\le t$。按 $s$ 分段，带上端同时收紧差商矩和平方 Cauchy 尾界中的两枚速率因子，带下端通过 $s+t\ge2s$ 给出一、二阶导数余量。扣除耦合误差及径向尾项后，归一化信号的增长仍快于噪声。平方 Cauchy 分解与耦合矩界同时保证六个噪声余子式保号。 [径向导数的分段估计](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7246536267)

还可以用较窄的耦合邻域覆盖整个速率盒 $x_i\in[15/8,5]$。零耦合时，平方 Cauchy 比较中的归一化噪声至多为 $1$。结合信噪差的 $r/2000$ 余量，得到 $\log(\mathcal A_5(0)/\mathcal A(0;x,a))\ge r/(2000+25/8)$。差商延拓使亏量在整个速率盒的统一零点邻域内光滑。由紧性，亏量对耦合与速率亏量的混合偏导一致有界，因此耦合从零移到 $\beta$ 只造成 $O(|\beta|r)$ 的变动。故存在对速率与权重一致的 $\epsilon>0$，使 $\mathcal A(\beta;x,a)<\mathcal A_5(\beta)$ 在整个速率盒内的 $r>0$、$|\beta|\le\epsilon$ 上成立（手工推导，`ARGUED`）。把同耦合比较推广到整个速率盒与整个 $|\beta|\le10^{-3}$ 窗口，以及确定两组独立混合在该窗口内的全局锐常数，仍待判定。 [零耦合的严格比较](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7242364436) · [近零耦合的一致比较](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7242909893)

固定共同耦合时，还可沿速率亏量定量比较端点（手工推导，`ARGUED`）。写 $x_i=5-r\xi_i$，其中 $r=\max_i(5-x_i)$，$0\le\xi_i\le1$，$\max_i\xi_i=1$，并固定方向和概率权重。每枚速率重复两次，用 Newton 差商表示五个混合方向。令 $Z_j$ 为第 $j$ 点的配分函数，$X_j=(13/4)/(b_j+5)$，将读数变分的第 $j$ 行乘以 $Z_j^2 X_j^{-4}$。记 $S(r)$ 为消元后的曲率信号绝对值，$N(r)$ 为计入行缩放的噪声权重之和，则 $\mathcal A=N/S$。在零耦合的全合流点，五个混合列化为 $1,X,\ldots,X^4$。射流的二次项只留下方向的和、平方和及两个加权矩。保留这些项的符号，并以有理余量控制耦合扰动，得到 $F(r)=S(r)/S(0)-N(r)/N(0)$ 的二次系数大于 $0.00889$。对整个 $|\beta|\le10^{-3}$ 和 $0\le r\le9\times10^{-4}$，还有 $F'(r)>2.7\times10^{-4}$。因此在这个速率邻域内，只要 $r>0$，就有 $\mathcal A(\beta;x,a)<\mathcal A_5(\beta)$。重节点和零权处采用保留五列的差商延拓。 [推导与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7243573695)

固定 $|\beta|\le10^{-3}$。若三枚补偿速率都在 $[5-1/8,5]$ 内，且至少一枚小于 $5$，则局部放大率 $\mathcal A(\beta;x,a)$ 严格低于同耦合的上端合流值 $\mathcal A_5(\beta)$（手工推导，`ARGUED`）。边界上的重节点和零权按保留五个混合方向的 Hermite–Newton 差商延拓理解。

写 $x_i=5-r\xi_i$，固定概率权重与方向 $0\le\xi_i\le1$、$\max_i\xi_i=1$。将每枚速率记两次，取差商基，并用配分函数的平方缩放各行。记 $S(r)$ 为消元曲率信号的绝对值，$N(r)$ 为按原读数计的余子式绝对值之和。零耦合时，平方 Cauchy 行列式将五行余子式拆成有理因子与正的永久式。普通列的耦合修正从三阶开始，有理扰动界保证各余子式在整个窗口内保号。速率平移的指数射流给出 $F(r)=S(r)/S(0)-N(r)/N(0)$ 的径向系数。保留低阶系数的符号并控制高阶余项，可得 $0\le r\le1/8$ 上 $F'(r)>0.00339$。由 $F(0)=0$ 即得放大率 $N/S$ 的比较。耦合充分接近零时，同一比较覆盖整个速率盒，耦合邻域可对速率和权重统一选取。完整速率盒与完整耦合窗口的联合比较仍待判定。 [余子式保号、导数界与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7244093386) · [近零耦合的全速率盒比较](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7242909893)

$K$ 的四阶项在曲率列中产生关于 $\beta$ 的一次项，合流时可用二阶速率导数对应的混合切向消去它。用截断射流计算余子式的系数，并用拉普拉斯矩控制实积分余项，得到信号与噪声权重和之比的二阶比较。精确有理证书在除以 $\beta^2$ 后仍给出严格余量，因而合流极限在整个窗口中于零耦合严格最大。非零耦合下互异速率的最优性，以及两组独立混合的全窗口锐常数，仍需另行判定。 [射流代数](https://github.com/the-omega-institute/trureturing-books/blob/b0a22a8bfe4517c58a91aae98f7f38208adb1f4a/books/omega-math/zh/ch08-dfinite-jets-and-cayley-unification.md#sec-ch08-dfinite-jet-ring) · [完整推导与精确有理区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/e8d23923bcdf25b2502618004d76f0e785b5281c/experiments/ch39-omega-research/replay/upper-endpoint-coalescence/README.md)

**三阶曲率的有限误差（手工推导，`ARGUED`）。** 若 $\mathbb ET=0$ 且 $\mathbb ET^3\ne0$，即使两组混合的体积衰减速率分属不同中心，仍能在带噪读数中稳定地分辨 $u=\beta^3$。把补偿速率限制在任意预先固定的正紧区间 $[a,A]$，取任意 $2r$ 个互异的平移 $b_j>-a$。对两组各至多 $r$ 个原子的归一化正混合，只要两组耦合都充分接近零，就有 $\lvert u-u'\rvert\le C\|m-m'\|_\infty$。常数和零耦合邻域可对两组混合统一选取，涵盖速率任意靠拢和权重趋零。

按三阶曲率变分的正向选取相减次序，把配分函数之差拆成固定耦合的混合差与固定混合的曲率差。除以参照配分函数 $Z$ 再取负导数，相当于将均值差逐点乘以两个配分函数的正比值。将每枚参照速率 $x_i$ 记两次，构造消去其归一化取值列与速率导数列的采样泛函。只要共同的体积权为正，各读点的积分有指数余裕，且体积支集含至少 $2r+1$ 点，将读点按平移递增排序、将 Newton 混合列按阶排序时，行列式泛函在额外速率 $y$ 的归一化导数列上的值就是 $\prod_i(y-x_i)^2$ 乘以严格为正的合流行列式。因而固定共同耦合时，混合差的投影非负，且恰在另一组混合的全部正权速率都落在参照槽时为零。

这个符号来自体积积分。以 $Z$ 为首列，从速率两端向内加入完整的合流指数块，最后加入一枚有正权速率的高阶列。展开首列时，仍能贡献的指数在各前缀中具有相同的插入位置。把各列做拉普拉斯变换后，连续的 Cauchy–Binet 展开保留 Wronskian 的非零性。除以 $Z$ 再用 Rolle 定理，得到归一化导数列的有序采样子式保号。最后，Newton 余量给出每个速率差的平方因子。 [《OMEGA 数学》§6.2 的有限矩阵展开](https://github.com/the-omega-institute/trureturing-books/blob/7e68b975c66e9682a620892e3910753388e59eec/books/omega-math/zh/ch06-bargmann-gram-spherical-trigonometry.md#thm-ch06-lagrange-gram-identity) [共同测度、合流余子式与等号条件](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7250711586)

若一致误差界失效，可取两组耦合趋零且读数差为 $o(\lvert u-u'\rvert)$ 的序列。两组在极限有相同读数，由归一化取值列的零点界可知它们具有相同的极限速率分布。在该极限处，将三阶曲率列写成平移速率核的积分。每个原子处的取值和一阶扣减项都被泛函消去，留下严格为正的积分。混合差在这个泛函下无法抵消曲率差，从而得到统一界。若 $a<A$，少于 $2r$ 个固定读数时，取 $r$ 个互异内点速率和严格正的权重，混合参数的读数雅可比具有满行秩。因而可用隐函数保持读数固定，同时改变 $u$。$2r$ 个读数也达到识别曲率所需的下界。[完整推导与双中心六点复算](https://github.com/the-omega-institute/trureturing-books/issues/1969#issuecomment-7238956267)

在一个六点算例中，可以直接给出整个耦合窗口的统一误差常数（手工推导，`ARGUED`）。取 $k=1$，令 $T$ 以概率 $2/3$、$1/3$ 分别取 $-1$、$2$，并在 $b_j=(j-1/(2j))^2-2$（$1\le j\le6$）处读取均值。两组概率混合各至多有三个原子，补偿速率均在 $[15/8,5]$ 内，支撑和权重可独立选择。若 $\lvert\beta\rvert,\lvert\beta'\rvert\le10^{-3}$，则

$$
\lvert u-u'\rvert\le 3\,874\,999\|m-m'\|_\infty,\qquad u=\beta^3,\quad u'=(\beta')^3 .
$$

两个立方坐标相等时，误差界直接成立。否则取立方坐标较小的一组作参照，先令其三个速率槽互异且权重严格为正，再将每个槽记两次。对另一组的任一求值速率 $x$，从配分积分提出共同形状权。重复速率槽给出六阶体积微分算子，把剩余列化为速率差的平方积、曲率二次型和交叉项。求值速率落在槽上时，平方积与交叉项同时为零。在体积截断 $V_b=200/(b+15/8)$ 以内，离槽时可用平方积吸收可能为负的交叉项，留下严格正的余量。截断区间外用拉普拉斯指数矩控制绝对尾界。扣除尾部损失后，积分仍有严格正的下界。 [体积尾部与取样权](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7239824730) · [随平移量变化的截断](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7239871055) · [逐点估计的适用范围](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7243205539)

截断段上的曲率矩阵一次修正只涉及一个矩阵元。按体积积分时，伽马矩给出归一化的一阶体积矩上界 $7/(b+x)$。从尚未入列的参考速率两端向内排列取值列，使各前缀的展开同号，再由 Rolle 定理将逐列下界传给六点行列式。 [体积矩估计、取列顺序与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7240672816)

在辅助速率取 $33$ 的零耦合比较中，三个参考速率槽合流于上端点 $5$ 时，六个余子式的绝对值与正向辅助行列式之比都取到最大值。记参考槽为 $q_j$，它们到 $5$ 的总距离为 $D=\sum_{j=1}^3(5-q_j)$。若求值速率 $x$ 较小而三个槽都靠近 $5$，平方速率差乘积会提高信号下界。按辅助列所占的行拆分零耦合 Cauchy 永久式，可将同一个 $D$ 保留在逐行余子式界中。 [零耦合端点极值](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7240229703) · [余子式与平方速率差估计](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7240880342)

改变辅助速率，可用零耦合辅助行列式之比求出末层 Rolle 积分的权重。在 $(b+33)^{-1}$ 坐标下，分布是六个分量的混合，权重 $p_i$ 是辅助列占第 $i$ 行的永久式份额。第 $i$ 个分量取六个变换后的读数点并重复第 $i$ 个点，再用六维单纯形上的均匀重心坐标取平均。合流差商给出各平移区间的精确质量。取六个分量积分下界的最小值，并在同一 $(x,D)$ 闭盒内与逐行噪声预算比较，足以取统一常数 $4\,200\,000$，有理证书的上界向上取整为 $4\,199\,897$。 [加权 Rolle 积分与精确有理区间证书](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7241095458)

把每行的零耦合余子式比除以该行的零耦合参照配分函数，两个交错根因子恰好约去，留下三个参考槽的因子 $\prod_{j=1}^3(b_i+q_j)^2$。于是信号下界和噪声上界使用同一组权重 $p_i$。三个槽与两个交错根合计五个普通速率，各自到 $5$ 的距离至多为 $D$，总距离至多为 $2D$。以第六行占辅助列的排列为基准，将辅助列与另一行交换，用同一排列的缺量预算控制权重变化。信号估计同时利用近槽处的曲率二次型下界与远槽处的平方积下界。由此，精确有理证书在每个闭盒内验证噪声预算严格小于 $3\,990\,000$ 倍的信号下界。若最小分量下界已给出所需的严格裕量，可直接使用它。 [共同永久式权重、配分函数约分与精确有理区间证书](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7241350317)

要得到 $3\,899\,000$，仍以辅助列固定在第六行为条件。交换其余两行的普通列并对排列权重求和，用普通速率的区间端点夹住每个普通列落在各行的条件概率。在每个闭盒内，记第 $i$ 个分量的信号积分下界和对应的噪声上界分别为 $I_i$ 和 $N_i$，两者均计入 Wronskian 扰动因子。以 $M_i=C I_i-N_i$ 为带符号的行余量。对由辅助列换位产生的损失按普通列取条件平均，保留行余量正负项之间的抵消。对需要带符号估计的闭盒，精确有理证书在 $C=3\,899\,000$ 时给出 $\sum_i p_i M_i>0$。若最小分量与逐行噪声预算的比较已足以给出该常数，可直接使用该比较。 [带符号行权重推导与精确有理区间证书](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7241540152)

要达到 $3\,874\,999$，在余量较小的闭盒内细分平移区间，仍以合流差商计算各段的精确质量，用加权下和收紧 $I_i$。同时按次序 $q_1\le\zeta_1\le q_2\le\zeta_2\le q_3$ 将普通列分为 $(q_1,\zeta_1)$、$(q_2,\zeta_2)$ 和 $(q_3)$ 三组，其中 $\zeta_1,\zeta_2$ 是交错根对应的速率。若 $D_{\max}$ 是盒内 $D$ 的上端点，则第 $j$ 组每个速率距 $5$ 至多 $\min(25/8,D_{\max}/j)$。这些逐列下端点收紧条件概率区间，再用有序缺量 $5-q_1\ge 5-q_2\ge 5-q_3$ 的共同预算控制换位损失。精确有理证书用 $5\,799$ 个闭盒覆盖整个 $(x,D)$ 域，在 $C=3\,874\,999$ 时逐盒验证 $\sum_i p_i M_i>0$。 [细分平移积分、逐列换位界与精确有理证书](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7241882931)

这些比较在同一求值速率 $x$ 和参照槽总距离 $D$ 下进行，再按另一组混合的概率权重对 $x$ 取平均。在给定的紧参数域内，配分积分及其一阶平移导数的被积函数有共同的可积上界，配分函数严格为正。读数因而连续，误差界也涵盖速率合流、零权和少于三个原子的混合。

**未知曲率时的速率输运误差（手工推导，`ARGUED`）。** 沿用这六项读数及其整个耦合窗口，令 $\delta=\|m-m'\|_\infty$。若按移动距离的 $p$ 次幂计费，两组补偿速率概率律满足 $W_p\le C_p\delta^{1/\max(5,p)}$，其中 $1\le p<\infty$。概率权取体积倾斜前的份额。同一指数也适用于裸速率。

先保留第二组的补偿速率律，将其耦合换成第一组的耦合。由于 $K(s)=e^{-s^2}(2e^{-s}+e^{2s})/3$ 的 $\log K(s)$ 的一、二阶导数在零点消失，且三阶导数有界，$\partial_{\beta^3}\log K(\beta\sqrt v)$ 由常数乘 $v^{3/2}$ 控制。对均值求导得到该量与 $v$ 的协方差。所有 $b_j+x\ge1/8$，故指数余裕给出统一协方差界。已有立方曲率界遂把换到共同耦合后的六项读数差控制在 $O(\delta)$。对两组速率的并集使用合流 Newton 消元。归一化 Laplace 导数的采样矩阵在重节点和零权上仍可逆，故矩阵逆一致有界。每道宽 $g$ 的相邻间隙上，累积质量差模满足 $s_g\le\min(1,Q\delta/g^5)$，这里至多有五道间隙。

单调分位数耦合在每道间隙搬运 $s_g$ 的质量。一段运输最多跨五道，故 $W_p^p\le5^{p-1}\sum_g s_g g^p$。当 $p\le5$，逐项以 $g=(Q\delta)^{1/5}$ 分界，得到$1/5$ 次幂。当 $p\ge5$，用区间直径控制 $g^{p-5}$，得到 $1/p$ 次幂。改回裸速率至多另加 $|\beta^2-(\beta')^2|\le|\beta^3-(\beta')^3|^{2/3}$，保留同一指数。

这两个限制都能取到。在零耦合下，六个等间距速率上的交错二项权使每段运输距离恰为间距 $h$，而均值差为 $O(h^5)$。若只把 $\varepsilon$ 的质量从速率 $2$ 移到 $4$，均值差为 $O(\varepsilon)$，$W_p=2\varepsilon^{1/p}$。后一例的最大必需运输距离 $W_\infty$ 始终为 $2$，即使 $\delta$ 趋于零。

若一组模型的参照耦合为零，另一组满足 $0\le\beta\le10^{-3}$，两组各至多三个原子的支撑仍可独立选取。单侧论证给出的六点误差常数为 $47\,000\,000$。零耦合参照下的 Wronskian 可直接用速率差的平方项控制曲率交叉项，再用辅助 Newton 列及各读数的余子式给出常数。[单侧界的完整推导与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7239468603)

在速率与形状独立的模型中，物理耦合满足 $\lvert\beta-\beta'\rvert^3\le 4\lvert u-u'\rvert$。若每个读数的误差至多为 $\varepsilon$，任何误差预算内的拟合与真实模型的读数相距至多 $2\varepsilon$。因此 $u$ 与 $\beta$ 的最坏误差分别为 $O(\varepsilon)$ 与 $O(\varepsilon^{1/3})$，且两阶都是锐的。固定一个容许的补偿速率，比较 $\beta=\pm h$。读数差按 $h^3$ 缩小，而带号立方坐标与物理耦合的差分别为 $2h^3$ 与 $2h$，故允许达到读数差一半的噪声时，两组都能给出相同的观测。[有限差商推导与有理区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1906#issuecomment-7238707033)

取径向幂 $k=1$，固定充分小的耦合 $+h,-t$（$h,t>0$）。正耦合参照支在补偿速率区间 $[15/8,5]$ 的三个互异内点上赋予严格正权。负耦合竞争支的补偿速率律支撑于同一区间。两支沿用与速率独立的两点形状律，在相同六个平移处读取体积均值。六个均值精确相合时，裸速率均值与方差的最小值由同一四原子律唯一达到，最大值亦然。接近均值极值时，速率律到相应端点律的最大输运距离按缺额的平方根缩小。[端点律与输运误差](appendix-h-regge-volume-readings.md#sec-ou-regge-rate-mean-variance)

若六个体积均值和裸速率均值同时精确相合，裸方差差仍可用来比较两支（手工推导与有理证书，`ARGUED`）。沿用 [附录 A.11](appendix-a.md#sec-ou-appa-regge-rate-mixtures) 的耦合带算例，取 $k=1$，形状 $T=S_R/\sqrt V$ 在 $-1,2$ 上的概率分别为 $2/3,1/3$，与裸速率独立。正支的补偿速率为 $(5/2,7/2,9/2)$，概率为 $(1/5,3/10,1/2)$。正负耦合为 $h>0$ 和 $-t<0$，负支补偿速率律 $\nu$ 支撑于 $I=[l,u]=[15/8,5]$，令 $s=h^3+t^3$。使用联合坐标
$$
X=\frac{t^2-h^2}{s},\qquad Y=\frac{\operatorname{Var}_\nu(w)-61/100}{s}.
$$
裸均值相合给出 $X=(19/5-\int w\,d\nu)/s$。随着两耦合趋零，$(X,Y)$ 的所有聚点是曲线 $\bigl(-A(y),B(y)\bigr)$（$y\in I$）的闭凸包。横坐标固定时，下边是严格凸曲线，上边是端点连线。例取 $y=3$，在 $X\approx0.0433089609$ 处，$Y$ 的极限可达区间约为 $[1.4817909954,1.4822979456]$。任一精确可行点到该凸包的最大范数距离至多为 $C\max(h,t)^2$，$C$ 对负支概率律一致，耦合须充分小。

为算出曲线，使用附录耦合带的 $B_l$，其三个速率导数列采用 $R'(x_i)$。对标量函数 $g$，把这六列中的 $R$ 替换为 $g$ 得到行 $v_g$。令 $\ell=e_6^{\mathsf T}B_l^{-1}$、$\mathcal L=v_{\mathrm{id}}B_l^{-1}$、$\mathcal N=v_qB_l^{-1}$，并令 $P=\prod_j(b_j+w)^2$、$p=\prod_i(w-x_i)^2$、$q=(w-19/5)^2-61/100$。定义
$$
J=P\ell R/p,\qquad H=P(w-19/5-\mathcal L R)/p,\qquad G=P(q-\mathcal N R)/p.
$$
取附录的三次残差方向 $U$。以 $c=\ell U>0$ 得 $A(y)=\mathcal L U+cH(y)/J(y)$、$B(y)=\mathcal N U+cG(y)/J(y)$。有理长除后，在 $I$ 上将 $J$、$H_1=H'J-HJ'$、$G_1=G'J-GJ'$ 及 $G_1'H_1-G_1H_1'$ 写成 Bernstein 基，最小系数依次大于 $182342393$、$74697659377941$、$3359048218715607$、$5\times10^{27}$。这些正号给出 $A'>0$ 和 $(B'/A')'>0$，所以凸包的两个边界由曲线和端点弦给定。

四次项解释了误差阶。形状核展开为 $1+z^3/3-z^4/4+O(z^5)$。六点相合先给 $r=\int R\,d\nu=O(s)$。由附录的 Hermite 余项，裸均值相合给 $|h-t|=O(\max(h,t)^2)$。同一余项控制三、四次配分系数从参照到负支的变化。于是 $r=sU+(h^4-t^4)W+O(s^2+\max(h,t)^5)$，其中 $W$ 是参照的四次残差系数。除以 $s$ 得 $r/s=U+O(\max(h,t)^2)$。概率测度 $\ell R\,d\nu/(\ell r)$ 将 $(X,Y)$ 写成曲线点的平均加上同阶误差，方差中扣除的均值差平方除以 $s$ 为 $O(s)$。若用 $d=(t-h)/h^2$ 作横坐标，换元带来 $X=d-d^2h+O(h^2)$。

固定任一不同于三个旧槽的 $y$，在 $B_l$ 末列用 $y$ 替代 $l$，行 $\ell$ 对该列给出严格正值，故新矩阵可逆。隐函数定理给六点相合的四原子支，新权的首项为 $sc/\ell R(y)>0$。同一耦合下对这些分支取凸组合，再令 $t=h+dh^2$，裸均值差除以 $h^3$ 在 $h=0$ 对 $d$ 的导数为 2，可以精确校准。旧槽处的曲线点由逼近得到。有限耦合窗的显式余项和实际周期格的形状律仍待确定。

**速率与形状相关时的辨号误差（手工推导，`ARGUED`）。** 固定形状边缘仍容许更小的辨号信号。取 $k=1$、$\beta=\pm h$，两支共用补偿速率 $7/2+h^2S$ 和同一联合律。令 $S=-1/2,1$、$T=-1,2$，按这两个顺序排列联合质量

$$
\frac1{27}\begin{pmatrix}14&4\\4&5\end{pmatrix}.
$$
两个边缘均为 $(2/3,1/3)$，$0<h\le10^{-3}$ 时两枚速率都在原区间内。写 $t=b+7/2$、$H(z)=\mathbb E[e^{Tz-(1+S)z^2}]$。展开两个指数，$H$ 的一次项为零，三次项为 $1/3-\mathbb E[TS]=0$。再由 $T^3=3T+2$、$\mathbb ES=0$、$\mathbb E[TS^2]=1/6$ 得五次项为零，七次项为 $1/120-11/360+1/8-1/24=11/180$。

以 $y=tv$ 换元，配分函数为 $t^{-1}Q(\pm h/\sqrt t)$，其中 $Q(z)=\int_0^\infty e^{-y}H(z\sqrt y)\,dy$。在 $|z|\le1/2$ 上，被积函数由 $e^{-y/2+\sqrt y}$ 支配，逐阶积分将第 $n$ 项乘以 $\Gamma(1+n/2)$。$Q(0)=1$，所以对数保留首个非零奇次项。对 $b$ 取负导数得到

$$
m_+(b)-m_-(b)=\frac{77}{180}\Gamma(9/2)\,h^7t^{-9/2}
+O(h^9t^{-11/2}).
$$
余项在 $b\ge-7/4$ 上一致。立方曲率之差是 $2h^3$，即使观察整条半直线上的均值，相关混合的统一误差界也无法取大于 $3/7$ 的 Hölder 指数。把联合律换成相同边缘的乘积，三次项恢复为 $1/3$。实际周期格能否实现这种随 $h^2$ 合流的相关速率仍待确定。 [有限体积读数的适用条件](https://github.com/the-omega-institute/trureturing-books/issues/2020)

**条件速率保序时的单点辨号（手工推导，`ARGUED`）。** 仍取两支共用同一倾斜前联合律、$\beta=\pm h$、$T=-1,2$ 的概率 $2/3,1/3$，令 $X\in[15/8,5]$ 为补偿速率，裸速率是 $X+h^2$。给定体积 $v$，分别在两种形状的速率律上以 $e^{-vX}$ 倾斜再归一。假设较大形状的倾斜速率均值对每个 $v\ge0$ 都不超过较小形状的均值。例如，较大形状的所有速率都可位于较小形状的速率左侧。此时 $k=1$、$b\ge-7/4$、$0<h\le10^{-3}$ 给出

$$
m_+(b)-m_-(b)\ \ge\ \frac{24}{25}\frac{3\sqrt\pi}{4(b+5)^{5/2}}\,h^3.
$$

原设计的任一平移即可比较两个匹配制备的均值。每支的绝对读误差小于右端的一半时，排序保持。去掉因子 $24/25$ 后的三次系数在 $h\to0$ 时是锐的。

记 $A(v),B(v)$ 为 $T=-1,2$ 的条件速率拉普拉斯变换。假设给 $r=B/A$ 从 $1$ 非减。提出共用的径向权和曝光，正负体积密度之比为 $R=e^{-2z}(2+r e^{3z})/(2+r e^{-3z})$，其中 $z=h\sqrt v$。固定 $z$，$\partial_r\log R\ge0$，而 $\partial_z\log R=-2+3\sum_{\pm}r e^{\pm3z}/(2+r e^{\pm3z})$ 随 $r$ 增加。把 $r$ 置为 $1$ 时，$\partial_z\log R=4(\cosh(3z)-1)/(5+4\cosh(3z))\ge2z^2e^{-3z}$。由 $R\ge1$ 得到 $v>w$ 时

$$
R(v)-R(w)\ \ge\ \tfrac23 h^3(v^{3/2}-w^{3/2})e^{-3h\sqrt v}.
$$

交叉相乘后，均值差的分子是 $(v-w)(R(v)-R(w))f_-(v)f_-(w)$ 在 $v>w$ 上的积分，$f_-$ 为负支未归一密度。令 $a=b+15/8$、$t=b+5$、$u=h/\sqrt a$、$\delta=h^2+(5/2)h\sqrt a$。用 $2\sqrt{av}\le1+av$ 控制指数，分子下界是 $(2/3)h^3 e^{-7u/2}Z_0(b+\delta)^2$ 乘零耦合、平移 $b+\delta$ 下的 $\operatorname{Cov}(V,V^{3/2})$。分母至多为 $e^{2u}Z_0(b-h\sqrt a)^2$。这里 $Z_0$ 沿用同一联合律，并取 $h=0$。

零耦合体积律是 Gamma 混合。在速率 $\lambda\le t+\delta$ 内，条件协方差为 $(3/2)\Gamma(5/2)\lambda^{-5/2}$。速率间的协方差也非负，因为两条件矩都随速率递减。用 $Z_0(b)=\mathbb E(b+X)^{-1}$ 比较两个平移的配分，得到相对于三次首项的下界因子

$$
e^{-11u/2}\left(\frac{1-u}{1+\delta/a}\right)^2(1+\delta/t)^{-5/2}.
$$

窗内 $u<0.003$、$\delta/a<0.00751$、$\delta/t<0.000751$，对四个正因子用一次下界即得因子大于 $24/25$。把两种形状都置于 $X=5$，形状指数与补偿指数的乘积为 $1+z^3/3-z^4/4+O(z^5)$。逐项积分并取对数的奇部给出三次首项，下一项为 $O(h^5)$。实际周期格能否给出此处的两点形状律和条件速率次序仍待确定。

若两支可各选速率边缘，六个互异平移上的体积均值可以全部相合。仍取 $k=1$、两点形状边缘与 $\beta_\pm=\pm h$，令补偿速率为 $7/2+h^2U$，两支各用至多三个槽，且 $0\le U\le D$。对充分小的正 $h$，使六项相合的最小 $D$ 由唯一一对联合律达到。两支最高槽相等，低形状 $T=-1$ 只在正支从最低槽分出质量到中槽。对原六个平移，$D_{\min}(h)=0.9+\sqrt{294}/30-\kappa h^2+\chi h^3+O(h^4)$，其中 $\kappa\approx2.32014014849$、$\chi\approx0.05780019593$。因而低于该带宽便排除这一类精确重合（手工推导，ARGUED）。 [最窄带的推导与唯一性](appendix-h-regge-volume-readings.md#sec-ou-appa-regge-narrowest-band)

对共用支撑至多含三个槽的速率边缘的等模反号比较，七个体积均值的采样节点也可以重合。两支沿用上述两点形状边缘，使用同一个径向幂 $k\ge1$，补偿速率为 $7/2+h^2U$，其中 $0\le U\le D$。用 $t=b+7/2$、$s=t^{-1/2}$，把读数写成 $tm_\pm(b)$ 关于 $s$ 的前缀差商。在任一固定的正 $s$ 紧区间上，令 $H=\sqrt{k}h$。当 $H$ 充分小时，七项差的最大模至少为 $cH^{11}$，其中 $c>0$ 与窗口可对 $k$ 和允许重节点的整个布局统一。七点全合流时，读数是同点均值与六阶以内导数的可逆三角换算。若 $D\ge4$，十一阶可达到，且任意六项设计在充分小的 $H$ 内可精确相合。噪声预算作用于差商坐标。取 $k=1920$ 时，仍需另行检验周期格是否实现这一形状与速率模型。 [七项差商下界的推导与六项重合构造](appendix-h-regge-volume-readings.md#sec-ou-appa-regge-seven-reading-bound)

**三个共用速率槽的五点辨号（手工推导，`ARGUED`）。** 取任意固定径向幂 $k>0$、$L\ge2$，让两支在 $\beta_\pm=\pm h$ 下共用倾斜前的速率与形状联合律。补偿速率为 $7/2-h^2Y$，其中 $Y\in[-L,L]$ 至多取三个值，形状边缘仍为 $P(T=-1,2)=(2/3,1/3)$。以下只在依赖 $k,L$、与读点无关的充分小 $h>0$ 内成立，并要求 $h\le10^{-3}$、$Lh^2\le3/2$、$b_j\ge-7/4$。四项均值读数可以精确相合，五项则能辨号。同点重复时，读数依次为均值及其平移导数。

五个互异平移写成 $w_j=(b_j+7/2)^{-1}$。令 $D=\sum_j w_j^{-5/2}/\prod_{i\ne j}|w_j-w_i|$。遍历共用联合律，五点最大逐项差的最小值为 $h^{11}(K_k+O_{k,L}(h^2))/D$。[Regge 专题附录](appendix-h-regge-volume-readings.md#sec-ou-appa-regge-five-reading-bound)给出 $K_k$ 和达到首项的构造。固定读点时，在这类成对比较中，立方曲率的锐局部 Hölder 指数为 $3/11$。若读点间距按 $h^2$ 缩小，原始信号可降至十九阶。$k=1920$ 可代入公式，实际格是否具有这些相关槽与两点形状边缘仍待确定。

在固定六点 $b_j=(j-1/(2j))^2-2$（$1\le j\le6$）处，这种歧义可持续到 $h=10^{-3}$。两支共用形状与速率各自的边缘，允许槽内形状概率随支别变化。只需三枚补偿速率，跨度小于 $1.9964\cdot10^{-6}$，十二枚条件概率均至少为 $3/2500$，六点均值就能完全相同。仅凭这些均值与两个边缘估计带号立方，最坏绝对误差至少为 $10^{-9}$。 [固定耦合的闭盒证书](appendix-h-regge-volume-readings.md#sec-ou-appa-regge-fixed-coupling-certificate)

回到速率与形状独立、各速率分量共用同一形状律的模型。若首项为偶次 $j$，而首个奇次 $m>j$，固定 $2r-1$ 个读数以消去混合参数后，一个剩余读数在零点折返。再加一个一般读数就能分开两支，因为未归一化权重的两个对数变分方向 $v^{j/2}$ 与 $v^{m/2}$ 在混合切向空间和常数之外仍线性独立。因此一般的 $2r+1$ 个读数足够。对刚得到的格点形状律，某个有限阶的奇次系数必非零。其首现阶数与形状均值决定适用哪一种局部情形。[高阶分支推导](https://github.com/the-omega-institute/trureturing-books/issues/1611#issuecomment-7230292091) · [精确三点算例](https://github.com/the-omega-institute/trureturing-books/issues/1611#issuecomment-7230342324)

**偶次首项下的锐下界（`ARGUED`）。** 任意固定的 $d=2r$ 个正平移都无法在零耦合参数的开邻域内给出单射。令 $\theta$ 记录 $d-1$ 个独立混合参数，取 $p=j/2>1$。在零耦合处把混合导数与偶次方向并为行函数 $F_\theta(b)=(\partial_\theta\mu_\theta(b),\operatorname{Cov}_{\theta,b}(V,V^p))$，其中 $\mu_\theta$ 是平均体积。其分量解析且线性无关。恒为零的读数变分经拉普拉斯唯一性给出常数对数变分。$v^p$ 比混合变分增长更快，故其系数为零。再按速率从慢到快消去混合变分，最后由权重归一化消去常数方向。

固定互异的 $b_1,\ldots,b_d>0$。在某个 $s>0$，这些解析分量的 Wronskian 非零。行 $F_\theta(s+\rho b_i)$ 的行列式首项是该 Wronskian 乘以 Vandermonde 因子及 $\rho^{d(d-1)/2}/\prod_{h=0}^{d-1}h!$，故充分小的 $\rho>0$ 给出可逆矩阵。将 $F_\theta(s+\rho b_i)$ 中的旧体积记为 $v$，取新体积 $w=\rho v$ 和新速率 $\lambda'_i=(\lambda_i+s)/\rho$。等式 $(\lambda_i+s+\rho b_i)v=(\lambda'_i+b_i)w$ 把检验移回原先指定的 $b_i$。权重、速率、协方差三类列分别乘以 $\rho,\rho^2,\rho^{p+1}$。所以每组固定平移的采样行列式在连通的混合参数域上解析且某处非零。其非零点在任一目标混合的每个邻域内都存在。

在这样的邻近参数处，选取混合雅可比满秩的 $d-1$ 个读数固定，并用隐函数消去混合参数。余下读数的首个变化项为 $a\beta^j$，其中 $a\ne0$，故在零处有严格极值。两侧的值域重叠，原参数的任一开邻域内都有一对异号耦合给出全部相同读数。更少或重复的平移可补足为 $d$ 个互异平移。在偶次首项之后还有奇次项时，$2r+1$ 因此是局部单射的最少读数。

`ARGUED` 在单速率模型中，若已知有界形状律的首个非零奇矩为 $m$ 阶，任取三个互异的正平移即可在零点附近辨别曲率符号。在补偿速率的紧正区间上，带号耦合具有锐误差指数 $1/m$。[反演推导、平移的选取与格点例](appendix-h-regge-volume-readings.md#ou-regge-single-rate-coupling-stability)。

::: {.problem #prob-ou-ch10-zero-coupling-sampling title="有限格在零曲率耦合下的局部采样"}
计算此处形状受限格的相关形状矩，判定零耦合时哪种局部采样门槛适用。
:::

**有限形状读数的首个转折点（手工推导与精确枚举，`ARGUED / NUM`）。** 在同一 $4^4$ 周期格上，沿四个坐标轴各走一步，按步序取五个顶点，组成一个四单纯形。记第一坐标轴为 $x$。在每个单纯形 $\sigma$ 内，若一条边的起点在步 $x$ 之后，就取局部平方边长读数 $q_e^\sigma=r=101/100$，其余边取 $1$。给每条全局边赋一个正平方边长 $L_e$，要求每个单纯形的 Gram 矩阵正定，且 $\chi_\sigma\ge1/16$。对同一单纯形的每个有序边对，要求 $L_e/L_f\le Fq_e^\sigma/q_f^\sigma$。记 $u=F/r$。在沿其余三个坐标轴中的一个或两个方向延伸的 $1536$ 条边上，当 $1\le u\le r^{1/7}$ 时，可能的最大平方边长比恰为 $u^{12}$。当 $u>r^{1/7}$ 时，所有此类边比都严格小于 $u^{12}$。

把有序比较 $e\to f$ 的上界写成 $r^k u$，其中 $k=1+\log_r(q_e^\sigma/q_f^\sigma)\in\{0,1,2\}$。沿一条 $n$ 步路径相乘，OmegaMath 的端点消去律约去中间边值，留下上界 $r^m u^n$，其中 $m$ 是路径上的 $k$ 之和。先只走 $k=0$ 的弧。对给定起边，将其在第零层的代价设为零，其余为无穷。每层通过 $M_{n+1}(f)=\min_{e\to f}(M_n(e)+k)$ 递推，限制 $k=0$ 就得到只走零指数弧的层。按平移和横向轴置换，只需考察从原点出发、分别沿一个和两个横向轴延伸的起边。两者到横向边的最大零指数距离分别为 $11$ 和 $12$，后者有 $49$ 条终边距离恰为 $12$。对每条这样的终边，全图中都有一条总指数为 $1$ 的五步路。给全图各弧赋整数权 $1+7k$，所得最短路距离对这 $49$ 条终边均为 $12$。因此，对这些终边，无论采用哪条 $n<12$ 的路，都有 $n+7m\ge12$，而五步路恰在 $u=r^{1/7}$ 时与十二步路的上界相等。零指数弧有回路，沿回路相乘得到 $1\le u$。此后所有横向边比均受 $\max(u^{11},ru^5)<u^{12}$ 约束。

为实现临界点及其左侧的等号，取一条沿两个横向轴延伸的起边 $s$，记 $D_s(e)$ 为从 $s$ 到全局边 $e$ 的最小路径因子 $r^m u^n$，并取 $L_e=1/D_s(e)$。接上一条弧，便得 $D_s(f)\le D_s(e)r^ku$，所以每条有序比较都成立。任取上述 $49$ 条终边之一，都有 $D_s(e)=u^{12}$。临界点的整数最短路覆盖全部 $3840$ 条边，最大距离为 $18$。因此整个区间上都有 $r^{-3}\le L_e\le 1$，因为路径因子随 $u$ 单调增加，且 $r^{18/7}<r^3$。

对每个单纯形，将其空心平方距离矩阵与边值全为 $(1+r^{-3})/2$ 的正单纯形作比较。差矩阵的绝对行和至多为 $2(1-r^{-3})$。居中取负半倍后，在四维零和子空间上的最小特征值至少为 $(5r^{-3}-3)/4>0$。该子空间上的行列式乘以 $5$ 即为边 Gram 行列式，故 $\chi_\sigma\ge (5/16)((5r^{-3}-3)/2)^4>1/16$。在临界点，也可用整数比较逐一核对 $614400$ 条有序约束，再用有理区间核对全部 $6144$ 个单纯形的 Gram 主子式与形状界。

写 $t=\log_r u$ 时，最大横向平方边长比的对数在形状阈值 $t_*\approx39.86506$ 处由斜率四转为斜率三。分段表和可达性证书见[附录 A.10](appendix-a.md#sec-ou-appa-regge-edge-ratios)。

即便欧氏空间曲率项已经完全确定，要确立真正的四维洛伦兹自旋二传播子，还必须独立检验跨时刻的**外曲率剪切**。在单位直减函数（lapse）与零移位矢量的空间三环面上，置空间度规 $h = a(t)^2\bigl[dz^2 + H_{AB}(t, z)\,dx^A dx^B\bigr]$（$H$ 为单位行列式 $2\times 2$ 正定对称矩阵），记 $J_\mu = H^{-1}\partial_\mu H$、$h_0 = \dot{a}/a$，则空间标量曲率与外曲率二次不变量精确满足（[四维角亏与球壳谱权重](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-%E5%9B%9B%E7%BB%B4%E8%A7%92%E4%BA%8F%E4%B8%8E%E7%90%83%E5%A3%B3%E8%B0%B1%E6%9D%83%E9%87%8D.md)）：

$$
{}^{(3)}R = -\frac{1}{4a^2}\operatorname{tr} J_z^2, \qquad K^2 - K_{ij}K^{ij} = 6h_0^2 - \frac{1}{4}\operatorname{tr} J_t^2.
$$

用显式参数化 $H_{11} = e^p,\; H_{12} = e^p q,\; H_{22} = e^{-p} + e^p q^2$ 一行手算即可验明 $\tfrac{1}{2}\operatorname{tr}(J_\mu^2) = (\partial_\mu p)^2 + e^{2p}(\partial_\mu q)^2$：两个无迹对称横张量偏振在空间转动下按二倍角变换。然而，仅仅固定相同的空间角亏系数 $B$ 与同一比较钟，仍允许时间剪切项前的系数 $A > 0$ 自由浮动——横波波速平方为 $B/A$，源响应极点留数依赖 $1/A$。因此，**必须由离散时间转移动力学本身锚定时间项，单靠空间角亏无法断定洛伦兹引力子**。此外，在满足爱因斯坦—希尔伯特直减变分的连续极限中，哈密顿约束要求

$$
6h_0^2 = 2\Lambda + 16\pi G\rho + \frac{1}{4}\operatorname{tr} J_t^2 + \frac{1}{4a^2}\operatorname{tr} J_z^2.
$$

若冻结尺度因子 $a$、取真空且 $\Lambda \ge 0$，则该截断只容许 $\Lambda = 0$ 与恒定 $H$；取周期初始剪切 $H(z) = R(\omega z)^{\mathsf T}\operatorname{diag}(e^p, e^{-p})R(\omega z)$ 与 $\partial_t H = 0$ 时，$\operatorname{tr} J_z^2 = 8\omega^2\sinh^2 p$ 给出 $h_0^2 = \Lambda/3 + \omega^2\sinh^2 p/(3a^2)$，说明相同三维空间几何与算术壳仍无法在不确定初始外曲率或量子态的前提下独立锁定 $\Lambda$。

[10.3 有限铰链负载的算术障碍、整数基态与三阶曲率检验](ch10-s03-finite-hinge-loads.md)
