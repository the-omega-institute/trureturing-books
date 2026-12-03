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
