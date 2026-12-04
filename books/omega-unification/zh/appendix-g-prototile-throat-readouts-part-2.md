# 原胞喉道的截面测量与贝里相位（续 2）

## 继承截面与闭合弧

<a id="mirror-arc-qomega-octarcon-four-state-path-memory"></a>

在[地址配对实验](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-octarcon-registered-graph)中，取四个地址 $0,1,2,3$，每一对至多比较一次。三条边从 $0$ 指向其余顶点，外侧三边定向为 $1\to2\to3\to1$。每份历史记录这六条边各用过没有。终点相位给出各顶点的净流量。独立枚举得到，$38$ 种相位中有 $24$ 种各对应一份记录，$8$ 种各对应两份，$6$ 种各对应四份。例如取直边 $0\to3$、取直边再加外三角的完整一圈、走 $0\to2\to3$、走 $0\to1\to2\to3$ 这四份记录给出同一读数。所以要逐次无误恢复历史，除终端相位之外，至少还需四种可分辨的记忆状态。若 $64$ 份记录等概率，给定终端相位后剩余的条件熵平均为一比特。

取循环四态指针，从零出发。每使用一条定向的外边，指针前进一步；三条辐边不拨动指针。同相位的两份不同记录相减，得到各边系数为 $-1,0,1$ 的非零环流。非零支撑上各顶点度数为偶数，而原图每个顶点的度数仅为三，故支撑只能是一个三角形或一个四边形。经过中心的三角形、外三角形、四边形分别使两指针读数相差 $\pm1,\pm3,\pm2$，模四均非零。这样一个预先设定的指针便达到最小值。

两个常规比特允许进位，足以实现模四指针。若每条边只许触发固定的两位异或掩码，则三维二元循环空间映到两位，必有非零核。核中的无向环定向后，把正、负部分各作一份合法历史，它们的净流量和异或读数都相同。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7422769196)

<a id="mirror-arc-qomega-octarcon-noisy-four-state"></a>

**MODEL · 四态观察者能容忍多大的读数误差？** 在[四地址比较](#mirror-arc-qomega-octarcon-four-state-path-memory)中选取素数帧 $p=2,3,5,7$，依次标为 $0,1,2,3$。各帧继承的角为 $a_p=\arcsin(1/(18p^2+1))$。把六位历史按有向边 $01,02,03,12,23,31$ 排列，使用一条边就累加起点帧角减终点帧角。设四态指针可准确读取，终点角的加性误差至多为 $\epsilon$ 弧度。怎样让全部 $64$ 条历史都能辨认？

将 $64$ 个真角从小到大排列，保留重数。同一指针读数下能保证的最小角间距，至多等于连续五项的最小跨度 $D$，因为其中至少两项共用一种读数。按排序循环标记 $0,1,2,3$ 即可达到此上界。在这四帧上，区间运算给出 $D=a_5-a_7\approx0.00108479364$ 弧度。例如五条历史 $010001,100101,001001,010011,100000$ 落在这样宽的区间内，所有真角的总跨度小于半圈。观察者还能在沿途达到上界。指针从零出发，每使用一条边就按上述边序加上相应权重 $(0,1,0,2,0,1)$，模四计数。穷举 $4^6$ 个加性方案，其中 $128$ 个能在精确读数下区分全部历史，$36$ 个达到 $D$。因此 $\epsilon<D/2\approx0.00054239682$ 弧度时可保证恢复每一条历史；等号处两个真角可读成同一中点。原来的外圈计数器也能区分精确读数，但最小间距只有约 $0.00027137139$ 弧度。这里的误差界取决于选定的四帧、读数及指针更新规则。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7423887814)

<a id="mirror-arc-qomega-octarcon-joint-calibration"></a>

**MODEL · 四帧的校准也有误差时，数步还管用吗？** 沿用[四地址的角度实验](#mirror-arc-qomega-octarcon-noisy-four-state)。在一次实验内，每帧角度有一个固定的未知偏差，四项各在 $[-\beta,\beta]$ 内任取。终点另有 $[-\epsilon,\epsilon]$ 的读数误差。解码者只知标称角及两个误差界，指针只记录所走的边。对一条历史 $h$，记各点出边数减入边数为 $d_h$。它能给出的终点读数恰好构成以 $d_h\cdot a$ 为中心、半径为 $\epsilon+\beta\lVert d_h\rVert_1$ 的区间（角度在同一张展开图内读出）。四帧共有的漂移因 $\sum_i d_{h,i}=0$ 完全抵消。

令 $D=a_5-a_7$，下标指素数帧。精确恢复全部历史的充要条件为 $2\epsilon+10\beta<D$。条件成立时，只需每走一条边就把指针加一，模四计数。对步数模四相同的任意两条不同历史，逐对核验给出真角间距至少为 $D\max\{1,(\lVert d_h\rVert_1+\lVert d_k\rVert_1)/10\}$，足以分开两个读数区间。反向看，四条历史 $011001,101101,110000,110111$ 的散度同为 $(2,-1,-1,0)$，第五条 $110101$ 的散度为 $(2,-1,-2,1)$。两中心相距 $D$，两类区间半径分别为 $\epsilon+4\beta$ 和 $\epsilon+6\beta$。二者之和达到 $D$ 时，同一角读数可对应这五条历史，任意四个指针标签都必有重复。这也说明了系数 $10$ 来自哪两条误差界。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7423992057)

<a id="mirror-arc-qomega-octarcon-crowded-frames"></a>

**MODEL · 哪些路径历史会在一阶线性校准中消失？** 在[四地址比较实验](#mirror-arc-qomega-octarcon-noisy-four-state)中取继承角点深度 $3(X+jt)$，其中 $j=0,1,2,3$，$t$ 是固定正整数。记 $a(x)=\arcsin(1/(18x^2+1))$。六位历史的边序仍为 $01,02,03,12,23,31$。对充分大的整数 $X$，任何四标签观察者能保证的最大同标签角间距恰好等于
$$D_X=a(X+t)-2a(X+2t)+a(X+3t)\sim\frac{t^2}{3X^4}.$$
每用一条边把指针加一，模四计数，就能达到这个上界。若将 $a$ 换成任意仿射函数，五条不同历史会给出同一真角，即使终点读数精确，四个标签也不足以恢复历史。

如何看出首先起作用的是二阶差分？记 $d_j$ 为地址 $j$ 上出边数减入边数，置 $m_k=(-1)^k\sum_j d_j j^k$。零阶矩恒为零，前三个矩连同零阶矩能唯一确定四个散度。由于 $(-1)^k a^{(k)}(X)\sim(k+1)!/(18X^{k+2})$，两个角及任意两个有向角差的最终大小顺序，由前三矩中第一个不同的数决定。按矩排序，五条历史 $001001,010011,100000,100111,010101$ 一阶矩相同，两端的矩差为 $(0,2,-12)$。其跨度为 $D_X$，故四标签必有两个相遇。逐对检查又给出，同一步数模四的不同历史都至少相隔 $D_X$；只走边 $23$ 与只走边 $12$ 就取到等号。这里的渐近式适用于固定步长的整数深度。在素数帧 $251,257,263,269$ 上也可直接算出该间距，约为 $2.51035\times10^{-9}$ 弧度。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7424172924)

<a id="mirror-arc-qomega-native-mesh-orthogonal-return"></a>

从三个坐标轴出发，作三轮球面三角形四分。每条边的新顶点取两端本原向量之和并约去公因子，将所得正射影网点 $(x,y,z)$ 嵌作纯四元数射线 $[xi+yj+zk]$。两个条件同时成立时画一条有向边：端点垂直，且存在原生门 $q\mapsto u q\bar v$ 将起始射线送到目标射线。$u,v$ 独立取自八个 $(1\pm i\pm j\pm k)/2$。这可以与[有理半脉冲六边形](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-rational-octant-hexagon)的指定路径比较。[§39.11](https://github.com/the-omega-institute/trureturing-books/blob/2313e95b0b9f2d624b55fc82c8d84cb0d11d2248/books/quantum-geometry/zh/ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md?plain=1#L120-L127) · [§38.18](https://github.com/the-omega-institute/trureturing-books/blob/2313e95b0b9f2d624b55fc82c8d84cb0d11d2248/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L245-L258)`ARGUED` 两个非负三元组垂直时支撑不交，故至少一个在坐标轴上。原生门及其逆都置换 $24$ 个 Hurwitz 单位，其中纯虚单位只有 $\pm i,\pm j,\pm k$。因此即使允许任意长的原生门字，正交端点也只能是两个母轴。单门已能实现三个母轴之间的全部六个有向连接，其余 $42$ 个顶点均孤立。若每次还须沿第三级的一条网格边移动，全部 $108$ 条边的两端内积严格为正，原生正交步数为零。

取 $A,B$ 分别为 $(1-i-j-k)/2$、$(1-i+j-k)/2$ 的共轭作用，两者都是左右卦相同的原生门。两种次序给出 $i\to k\to i$ 与 $i\to-j\to-i$，各两步正交，末态是同一射影点 $[i]$。在 $i$ 点取切向量 $V=j+k$，其方向也是网格已有的边中点。按门的微分推动，第一种次序在 $i$ 得 $-j-k$，第二种在 $-i$ 得 $-j+k$。对径投影 $\pi$ 满足 $d\pi_{-i}(v)=d\pi_i(-v)$。统一在 $i$ 代表元比较，两个切向量为 $-j-k$ 和 $j-k$，恰好正交。

另一种终点读法可预先制备独立的探针态 $[j+k]$，对它执行同一门字。固定有向坐标轴，测 $h_j(u)=uju^{-1}$，两个探针输出分别为 $+k,-k$。若仪器只记无向轴，这两个 Hopf 输出重合。只测基本态的 $h_j(\pm i)$，两路均得 $-j$。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7424182730)

<a id="mirror-arc-qomega-native-mesh-neighbor-cycle"></a>

沿用[三级网格与原生门作用](#mirror-arc-qomega-native-mesh-orthogonal-return)。两个不同射线的无序对须同时满足两项条件才予以保留。两个顶点共用第三级三角形的一条边，且存在单个原生门将其中一个射线送到另一个射线。这个门的逆也在门表内。两端夹角可以是锐角。`CERT` 在 $45$ 个正射影顶点的 $108$ 条邻边中，恰有六条能用 §38.18 的单个双侧门连接。三条孤立边由置换坐标得到，每条连接 $(0,1,3)$ 的两个排列，并保持坐标 $3$ 所在的位置。其余三条组成中心胞 $333$ 的三角形，顶点依次为 $a=(2,3,3), b=(3,2,3), c=(3,3,2)$。这就是可达邻边图唯一的简单环。扩大到左右各取全部 $24$ 个 Hurwitz 单位后，枚举仍只给出这六条边；任意原生门字的两个因子都在这个扩大集内。

令 $u=(1+i+j+k)/2$。按 $u$ 共轭作用三拍走 $a,b,c,a$，按 $u^{-1}$ 共轭三拍走反向。两圈都有 $u^{\pm3}=-1$，双侧门的微分把标架带回原处。`MODEL / ARGUED` 若每段沿单位球的短大圆弧平行输运，取起始切向量 $v=(0,1,-1)$。三个顶点的模方都是 $22$，相邻顶点内积都是 $21$。每段 $x\to y$ 在上述未归一化坐标上将标记 $t$ 送至 $t-(t\cdot y)(x+y)/43$。正向和反向的终点标记与起始向量所夹角的余弦均为 $79443/79507$，而有向读数 $a\cdot(v\times v_{\rm end})$ 分别为 $29920/79507$ 和 $-29920/79507$。这个读数在同一网点分辨方向。两倍余弦是非整数有理数，所以转角的复相位具有无限阶。每条从三角形出发的闭行走在删去原路折返后只剩整圈绕行，因此这些平行输运生成无限循环群。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7424260863)

<a id="mirror-arc-qomega-octarcon-native-return-group"></a>

**MODEL · 两次正交回到同一网点，切标架共有几种终态？** 采用[原生正交网点实验](#mirror-arc-qomega-native-mesh-orthogonal-return)的端点规则。每步用一个 §38.18 双侧门，将当前射线送到与它正交的八分球网点，允许一步跨越整条母胞边。从 $[i]$ 出发，基点只会经过 $[i],[j],[k]$。在 $[i]$ 重合时，统一取代表元 $i$，在环境射影三空间的切空间 $i^\perp=\operatorname{span}(1,j,k)$ 比较标架。任意长度的闭路在此恰有 **12 种切向作用**，全部在两步内出现。

具体地，把闭路的整体符号选成 $H(i)=i$。若 $H(q)=aq\bar b$，就有 $ai=ib$，从而对每个纯虚四元数 $v$ 有 $H(iv)=ibv\bar b$。右因子 $b$ 属于 $24$ 个 Hurwitz 单位，对径两个单位给出同一共轭旋转，故切向作用包含在正四面体的 $12$ 元旋转群内。精确枚举 $64^2$ 个两门词，得到 $128$ 个合法正交返回，其中四种切向作用各出现 $16$ 次，余下八种各出现 $8$ 次。给定带方向的切标记 $j+k$，终点能读出全部 $12$ 种。若只在纯虚球面的切平面 $\operatorname{span}(j,k)$ 内制备标记，允许在整个环境切空间中读取输出无向直线，则再多标记也至多辨认六种：原生返回 $\operatorname{diag}(1,1,-1,-1)$ 同时反转此平面的每个向量。单个 $[j+k]$ 就达到六种，输出为 $[j\pm k],[1\pm j],[1\pm k]$。若可在环境切空间中准备 $[1+j+2k]$，一条无向直线又能辨全 $12$ 种。此项计数比较双侧门的微分；弧上平行输运与经过时间各有自己的观测规则。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7424257353)

<a id="mirror-arc-qomega-octarcon-native-round-joint"></a>

**MODEL · 同一条正交返回路，门微分与圆弧平行输运何时一致？** 在[原生正交返回实验](#mirror-arc-qomega-octarcon-native-return-group)中，每个门将当前单位四元数轴 $u$ 送到垂直的带符号轴 $v$。在单位三维球面上用这两个实际端点之间的短大圆弧作为插值。在同一起点准备两个相同的切标记，一个按门的微分 $N$ 移动，另一个沿弧作圆度规的平行输运 $P$。圆弧将 $u$ 旋到 $v$、将 $v$ 旋到 $-u$，其余垂直方向保持不动。回到射影网点 $[i]$ 时，两个标记统一在代表元 $i$ 处比较。

逐步枚举得到 $96$ 对返回标架。十二种门微分与八种平行输运的每种组合都可在至多四步内实现。在 $128$ 个两步返回词中，有 $32$ 个使两标架完全相同。三个正交步的 $1024$ 个返回词中，无一使两者相同。原因也适用于开路径：每段圆弧交换两个坐标轴，每个合法原生门在四个坐标上的置换却是偶置换。因此相对作用 $P^{-1}N$ 在起点三个切坐标上的置换符号恒为 $(-1)^n$，其中 $n$ 为步数。射影端点可以重合，这项标架读数仍能区分一步与两步。四步的界来自有限状态遍历；这些计数只使用给定门和圆度规。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7424635758)

<a id="mirror-arc-qomega-octarcon-prescribed-path-law"></a>

**MODEL · 逐步记录网点后，还有多少切标架信息留到终点？** 在[原生返回的十二种切向作用](#mirror-arc-qomega-octarcon-native-return-group)中，预先给定从 $[i]$ 出发再回到 $[i]$ 的整条正交网点路线。每步在能把当前射线送到指定下一点的原生门中独立等概率取一个。设步数为 $n\ge2$，$u=(-1/2)^n$。十二种终态中，四种只翻转坐标符号的旋转各有概率 $(1+2u)/12$，另八种各有概率 $(1-u)/12$。两条指定路线只要步数相同，终态切标架的分布就相同。其与十二态均匀分布的总变差距离为 $\tfrac23\,2^{-n}$。

这个公式来自门表中的八个选择。忘掉门矩阵的符号，其偶置换会循环置换“四个坐标分成两对”的三种方式。将循环位移记为模三的类 $c$。固定当前标架和下一网点，八种不同终态恰有四种使类加一，四种使类减一。在给定网点，每类包含四个标架，因此执行第一步以后，给定类内的四种结果等概率。各类概率从零类出发，满足 $p'_c=(p_{c-1}+p_{c+1})/2$。两步返回时，即使知道经过哪个网点，四种翻号旋转仍各占 $1/8$，其余各占 $1/16$。这里等概率选择缺失的门地址是实验的明示条件。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7424311418)

<a id="mirror-arc-qomega-octahedral-parity-fidelity-optimum"></a>

**一条实标记最多能把八面体转动的两种置换奇偶性分开多远？** `MODEL` 在[同一步搬运两根标记](#mirror-arc-qomega-octarcon-native-round-joint)的实验中，让原生搬运 $N$ 与圆球平行搬运 $P$ 沿同一回路作用于同一单位实标记 $v$ 的两个副本。单独看时，$N$ 有 $12$ 种作用，$P$ 有 $8$ 种。它们的相对作用 $R=P^{-1}N$ 遍历全部 $24$ 个保向带符号置换矩阵。两枚返回标记的保真度为 $F_R=((Pv)^\top Nv)^2=(v^\top Rv)^2$。把坐标置换为偶、奇的各十二个转动分作两类，考察两类保真度读数之间的最小绝对差。`ARGUED` 它在所有实射线上的最大值是 $1/8$。取等射线恰为 $(0,1,\sqrt3)$ 的带符号坐标置换像。有理射线可任意逼近此值。

把标记写成与 $(x,y,1)$ 成比例，$0\le x\le y\le1$。`ARGUED` 在 $y-x-xy\ge y^2$ 的区域，比较一个偶三循环与绕中轴的奇四分之一转。未归一化的内积分别为 $y-x-xy$、$y^2$，故归一化后的平方差至多 $y^2(1-y^2)/(1+x^2+y^2)^2\le1/8$，取等要求 $x=0$、$3y^2=1$。`CERT` 将有序区域按二进中点细分，最深四层，六个盒满足上述解析条件，另二十个盒各有一对读数的区间距离严格小于 $1/8$。最优射线上偶类读数为 $\{1,1/4,3/16\}$，奇类为 $\{0,1/16,9/16,3/4\}$。整数标记 $(0,1,2)$ 的跨类最小间距为 $3/25$。`ARGUED` 若保真度估计值的绝对误差严格小于 $3/50$，它保证判对奇偶类；误差等于该值时两个容许区间相交。最优实标记的对应门限为 $1/16$。只作一次成功概率为 $F_R$ 的伯努利测量时，两类可以产生同一个二元结果。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7424683989)

<a id="mirror-arc-qomega-octarcon-six-curvature-directions"></a>

**模型 · 观察者能从等端点、等长、等旋量输运的路径对读出当地曲率吗？** 在[等输运路径对的几何构造](appendix-g-closed-gate-errors.md#ou-actual-geodesic-one-two-offwaist-equivalence)中，取弧体离腰部的正则点，沿单位方向 $v$ 安装一次和两次正交的[等输运短程路径对](https://github.com/the-omega-institute/trureturing-books/pull/7607)。设物理总长为 $L$，三段路径中最短一段占比为 $m$，且 $\beta_v=\lim m/L^2>0$。$L$、半径 $f$ 和曲率均按书中同一固定长度单位取数值。$C_2,C_3$ 分别是两段、三段路径上 $-\log(N_{\rm start}\cdot N_{\rm end})$ 的逐段累加，每到接点便重置参考法向。[谱实验](appendix-g-closed-gate-errors.md#ou-actual-geodesic-one-two-rh-phase)在两条完整路径上共用一次带号零点抽样，按解析重数给每个 $\gamma$ 配置以零为中心、宽度 $1/2$ 的权重 $1/[2Z(1/4+\gamma^2)]$，所有安装共用未知增益 $\kappa>0$。记 $D_v$ 为 $1-\mathbb E\cos(\kappa\gamma(C_2-C_3))$ 除以 $L^4\log(1/L)$ 后的极限。路径构造给出累计钟差 $C_2-C_3\sim 2\beta_v |dN_p(v)|^2L^4$。用书中[积分显式公式](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula)，可将观测归一化为

$$
Y(v)=\frac{Z D_v}{2\beta_v}=\kappa\bigl[T-(T-2)(v\cdot U)^2\bigr],\qquad Z=(2+\gamma_{\rm E}-\log(4\pi))/2 .
$$

其中 $U$ 为单位子午方向，$T=K_t$ 为角向截面曲率。书中定标给出 $|dN_p(U)|^2=2$ 和 $T=(2+1/f)^2/2$。选一组正交轴 $v_i$ 及三个两轴和的平分方向，使六次安装均满足 $\beta_v>0$。对称矩阵的对角元为 $M_{ii}=Y(v_i)$，非对角元为 $M_{ij}=Y((v_i+v_j)/\sqrt2)-(M_{ii}+M_{jj})/2$。最小特征值给出 $2\kappa$，相应的特征直线给出子午轴。二重最大特征值给出 $\kappa T$，于是当地球面纤维半径为 $f=1/(\sqrt{2T}-2)$。每项归一化读数若误差至多为 $\epsilon$，则三个特征值各自的误差至多为 $5\epsilon$。令 $\eta=5\epsilon$、$g=\kappa(T-2)$。当 $\eta<\min(2\kappa,g/2)$ 时，以最小特征值的一半估计增益，以最大与最小特征值之比的两倍估计 $T$，两项绝对误差分别至多为 $\eta/2$ 和 $(T+2)\eta/(2\kappa-\eta)$。估计子午轴与真轴夹角的正弦至多为 $\eta/(g-\eta)$。原始数据若满足 $|\widehat D-D|\le d$、$|\widehat\beta-\beta|\le b<\beta$，则归一化误差至多为 $Z(d+|D|b/\beta)/[2(\beta-b)]$。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7426414338)
