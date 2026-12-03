# 有理弧体状态与等钟输运

腰线标架与正则弧体上的控制见边界输运附录。[离开腰线的闭合控制](appendix-a-arc-body-transport.md#ou-actual-off-waist-controls)

## 哪些精确有理旋转可以共用逐腿钟？ {#ou-rational-ordered-clock-classification}

`ARGUED` 固定奇数 $G>1$，令 $R$ 为分母与 $G$ 互素的有理数环。在腰线登记单位法向 $i$，以该处的左标架表示切向旋子。各腿取急角短法线弧。每个顶点的单位法向模 $G$ 余 $i$，且该法向与登记的弧体射线均有理。闭路的投影旋子属于群 $H_G$，可取代表 $1+t$，其中虚部 $t\in G^2R^3$。反过来，若目标属于 $H_G$，且对子午向量的偏转角为 $O(h)$，便可在带 $|s|\le h$ 内精确实现，总长度和弧段数一致有界。记 $K_G$ 为具有模 $G^2$ 余 $1$ 的有理单位旋子的旋转。对满足统一 $O(h)$ 子午偏转界的固定有限组目标，共用有序实际弧长和有序重叠钟的充要条件是相对于同组的一项 $Q_*$，每个 $Q_jQ_*^{-1}$ 都属于 $K_G$。

在左标架内把法向球面左乘 $\bar i$，使基点成为 $1$，并写法向顶点 $n_j=1+G\Delta_j$。单位范数给出 $G(\Delta_j+\bar\Delta_j)=0\pmod{G^2}$，所以每腿旋子因子 $(1+\bar n_{j+1}n_j)/2$ 模 $G^2$ 余 $1+G(\Delta_j-\Delta_{j+1})/2$。闭路中一次项相消，因子积模 $G^2$ 余 $1$，其实部是 $R$ 的单位。每个因子的范数平方为 $(1+n_j\cdot n_{j+1})/2$。有序重叠逐腿相同就给出因子积范数平方相同。一个因子积右乘参照因子积的逆，便是所需同余类中的有理单位旋子。

为构造精确输运，对纯虚四元数 $x$ 记 $n(x)=(1+x)/(1-x)$。三角形 $1,n(x),n(y),1$ 的旋子因子除一个标量外为

$$
(1+y)(1+\overline{n(y)}n(x))(1-x)=2(1+x\cdot y+x\times y).
$$

取 $x\cdot y=0$、$x\times y=t$ 即得到目标。为同时保持两种有理性，把环境法向写为 $(d,W)$，且 $c=|W|$。弧体射线的仿射坐标为 $(c+d)W/[c(c-d)]$，所以在正则带内，有理法向给出有理弧体射线当且仅当 $c$ 有理。在左标架里，水平球极参数给出 $c=1$，短的纯子午参数 $x=be$ 给出 $c=(1-b^2)/(1+b^2)$。下文只用这两类顶点。

对一般目标 $1+ue+v$，其中 $v\perp e$，右乘 $1-ue$。在投影意义下得到分解 $(1+w)(1+ue)$，其中水平分量 $w=(v-uve)/(1+u^2)$。两因子保留同余条件。腰线因子固定 $e$，所以目标的子午偏转给出 $|w|=O(h)$。在各自的轴上，用该有理同余类的元素逼近实分次根并取精确末因子，便把两种角都分成固定数目的足够小的旋转。对小腰线因子，沿水平坐标轴取 $x$，使 $|x/G|^2$ 在 $R$ 中可逆，再令 $y=-x\times(ue)/|x|^2$。则 $x,y\in GR^3$，且 $x\times y=ue$。对混合因子，取 $y=be$，使 $b/G$ 在 $R$ 中可逆，再令 $x=(e\times w)/b$。则 $x\times y=w$，两个参数均属于 $GR^3$。把 $|b|$ 取在 $|w|$ 除以固定短水平长度的附近。此时顶点纬度为 $O(|w|)$，归一化弦插值在共同的小角区域有统一界。混合角的系数足够小时，每条短弧都留在带内。这样得到的三角形只用两类有理顶点，长度也统一有界。

为精确配平钟，取相对旋转的单位旋子 $u\equiv1\pmod {G^2}$，先把它分成有界个处于同一同余类的小有理单位旋子。可先去掉逼近其归一轴向分量的有理腰线旋子，再逼近实分次根并取精确末因子。$G^2R^3$ 中的球极参数给出所需单位旋子。每个小旋子 $w$ 还可写成 $zv$，其中 $v,z\equiv1\pmod {G^2}$，且 $|v_\perp/G^2|^2$ 与 $|z_\perp/G^2|^2$ 在 $R$ 中均为单位。对每个 $p\mid G$，把 $b=w_\perp/G^2\pmod p$ 写成 $a+(b-a)$，要求两项范数都非零。在各向异性平面，只需避开 $a=0,b$。在分裂平面上，两个零范数方向给出两个坐标，每个坐标避开 $0$ 和 $b$ 的对应值即可。按这些余数取 $v$ 的球极参数，并使 $v$ 在实数上接近 $1$，然后令 $z=wv^{-1}$，使其具有互补余数，且仍为小旋转。

对这样得到的因子 $r$，平方根的投影向量为 $t=\operatorname{Im}(r)/(1+\operatorname{Re}(r))$。用上述有理三角形得到该平方根的闭路 $P$。在腰线切标架中，以垂直于 $b=e\times(t_\perp/G^2)$ 的平面为镜面。反射矩阵属于 $R$，固定 $i$ 及子午方向，且保持弧体度量。反射固定 $t$ 并反转切向定向，所以反射共轭使旋转取逆。反射路线 $P^*$ 保持顶点同余和两种有理性。在 $P$ 的开头沿 $b$、末尾沿 $a=t_\perp/G^2$ 各加一段短腰线往返。于是两条路线的入口切向相反，出口切向相同且垂直于两种入口切向。先走共同参照路线。各区段的第一遍均走 $P$，启用时第二遍走 $P$，其余走 $P^*$。在同一速率下，逐腿重叠、实际弧长和带符号子午历程相同。两种区段的中间接合都是实际直角，且出口切向相同。各处无向接合角相同，包括相邻区段之间的接合，登记输运仍可不同。

例如取 $G=15$，沿单位坐标轴 $a$ 取有理单位旋子 $(1+xa)/(1-xa)$，其中 $x=9/(25m)$，$m$ 与 $15$ 互素。它模 $9$ 余 $+1$，模 $25$ 余 $-1$。全局符号的两种选择各有一个素数检验不通过。这一旋转属于 $H_{15}$ 且随 $m$ 增长趋于恒等，可在任意窄的带内单独实现。按同样的顶点同余条件，它与恒等旋转无法共用逐腿钟。

### 接近上界的净转角能把每圈钟时和两腿之差约束到什么范围？ {#ou-arc-clock-near-equal-loop-costs}

`MODEL` 在[有限次三角回路扫描](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-right-loop-frame-budget)中，记两腿的无量纲钟时为 $r_i=-\log\cos a_i$、$s_i=-\log\cos b_i$。一圈耗时 $L_i=2K(r_i+s_i)$。对 $N\ge2$，令 $X=T/(4K)$、$x_i=L_i/(4K)$、$v_i=(r_i-s_i)/2$、$\mu=X/N$，于是 $\sum_i x_i=X$、$|v_i|\le x_i$。置 $\psi(x)=f(4Kx)=\arctan(\sinh x)$，设 $S=N\psi(\mu)\le\pi$。若测得的主转角保证 $A\ge S-\epsilon$，则任意一圈的耗时与两腿失衡量 $(x,v)$ 满足
$$
 \arccos\frac{\cosh v}{\cosh x}+(N-1)\psi\!\left(\frac{X-x}{N-1}\right)\ge S-\epsilon .
$$
第一项是这一圈的球面盈角。由凹性，第二项是其余回路的转角之和所能达到的上界。给定该圈两腿后，令其余各圈均分总剩余钟时，每圈内两腿等长，再让各圈法向对齐。这一构造同时达到两项，其和不超过 $S\le\pi$。因此，对实测角的下界，上式给出的区域是精确的，含零长度腿的边界取作极限。[两腿钟时与球面盈角](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#square-ou-rational-lag-rank)

`ARGUED` 同一读数还能给出全部偏差的联合界
$$
 \sum_i\left[\frac{(x_i-\mu)^2(x_i+2\mu)}{6\cosh^2 X}
      +\frac{v_i^2}{2\sinh x_i}\right]\le\epsilon .
$$
当 $x_i=0$ 时第二项取零。因为在 $[0,X]$ 上有 $-\psi''(x)=\sinh(x)/\cosh^2(x)\ge x/\cosh^2 X$，函数 $\psi(x)+x^3/(6\cosh^2 X)$ 为凹函数。对它在 $\mu$ 处的切线界求和即得第一项。记第 $i$ 圈转角为 $\Phi_i$，则 $(\cosh v_i-1)/\cosh x_i=\cos\Phi_i-\cos \psi(x_i)\le(\psi(x_i)-\Phi_i)\tanh x_i$。用 $\cosh v_i-1\ge v_i^2/2$ 并把两种损失相加，再用 $A\le\sum_i\Phi_i$ 即得所示界。

在总时间缩小、偶数 $N$ 固定时，取两腿平衡、法向对齐的各圈，将耗时交替设为 $x_i=(1\pm c)\mu$，其中 $0<c<1$ 固定。由展开 $\psi(x)=x-x^3/6+O(x^5)$ 得 $S-A=Nc^2\mu^3/2+O(N\mu^5)$。此时 $A/S\to1$，各圈耗时仍偏离均值固定的比例。还可直接读出 $N^{-1}\sum_i[(x_i-\mu)/\mu]^2\le3\cosh^2(X)\epsilon/(N\mu^3)$。若 $X$ 有界且 $\epsilon=o(N\mu^3)$，前述界保证各圈耗时的相对均方偏差趋于零。若 $S>\pi$，则精确达到主角 $A=\pi$ 也允许各圈耗时不等。将等时分配稍微调成不等，仍有 $\sum_i \psi(x_i)>\pi$。在保持法向对齐时连续调节两腿之比，即可把转角之和降到 $\pi$。

`CERT` 取 $K=1$、$N=3$、$T=12$、$\epsilon=0.001$ 弧度，各圈耗时的精确可行区间两端近似为 $3.79225810$ 和 $4.20811941$。在第一个不等式中取 $v=0$，分别在 $x=1$ 的两侧二分求根即可复算。若所选一圈恰好耗时 $4$，则两腿耗时差的绝对值至多为 $2\operatorname{arcosh}[\cosh(1)\cos(\psi(1)-0.001)]$，约为 $0.09693177$。

[朝向损失界](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-finite-loop-orientation-loss)控制各回路法向不同所造成的其余角度亏损。

### 接近上界的净转角能把每圈钟时和两腿之差约束到什么范围？ {#ou-arc-clock-near-equal-loop-costs}

`MODEL` 在[有限次三角回路扫描](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-right-loop-frame-budget)中，取实数腿角并允许独立定向各圈法向。若另要求有理余弦，给定总钟时须满足 $e^{-T/(2K)}\in\mathbb Q$。记两腿的无量纲钟时为 $r_i=-\log\cos a_i$、$s_i=-\log\cos b_i$。一圈耗时 $L_i=2K(r_i+s_i)$。对 $N\ge2$，令 $X=T/(4K)$、$x_i=L_i/(4K)$、$v_i=(r_i-s_i)/2$、$\mu=X/N$，于是 $\sum_i x_i=X$、$|v_i|\le x_i$。置 $\psi(x)=f(4Kx)=\arctan(\sinh x)$，设 $S=N\psi(\mu)\le\pi$。若测得的主转角保证 $A\ge S-\epsilon$，则任意一圈的耗时与两腿失衡量 $(x,v)$ 满足
$$
 \arccos\frac{\cosh v}{\cosh x}+(N-1)\psi\!\left(\frac{X-x}{N-1}\right)\ge S-\epsilon .
$$
第一项是这一圈的球面盈角。由凹性，第二项是其余回路的转角之和所能达到的上界。给定该圈两腿后，令其余各圈均分总剩余钟时，每圈内两腿等长，再让各圈法向对齐。这一构造同时达到两项，其和不超过 $S\le\pi$。因此，对实测角的下界，上式给出的区域是精确的，含零长度腿的边界取作极限。[两腿钟时与球面盈角](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-right-loop-frame-budget)

`ARGUED` 同一读数还能给出全部偏差的联合界
$$
 \sum_i\left[\frac{(x_i-\mu)^2(x_i+2\mu)}{6\cosh^2 X}
      +\frac{v_i^2}{2\sinh x_i}\right]\le\epsilon .
$$
当 $x_i=0$ 时第二项取零。因为在 $[0,X]$ 上有 $-\psi''(x)=\sinh(x)/\cosh^2(x)\ge x/\cosh^2 X$，函数 $\psi(x)+x^3/(6\cosh^2 X)$ 为凹函数。对它在 $\mu$ 处的切线界求和即得第一项。记第 $i$ 圈转角为 $\Phi_i$，则 $(\cosh v_i-1)/\cosh x_i=\cos\Phi_i-\cos \psi(x_i)\le(\psi(x_i)-\Phi_i)\tanh x_i$。用 $\cosh v_i-1\ge v_i^2/2$ 并把两种损失相加，再用 $A\le\sum_i\Phi_i$ 即得所示界。

在总时间缩小、偶数 $N$ 固定时，取两腿平衡、法向对齐的各圈，将耗时交替设为 $x_i=(1\pm c)\mu$，其中 $0<c<1$ 固定。由展开 $\psi(x)=x-x^3/6+O(x^5)$ 得 $S-A=Nc^2\mu^3/2+O(N\mu^5)$。此时 $A/S\to1$，各圈耗时仍偏离均值固定的比例。还可直接读出 $N^{-1}\sum_i[(x_i-\mu)/\mu]^2\le3\cosh^2(X)\epsilon/(N\mu^3)$。若 $X$ 有界且 $\epsilon=o(N\mu^3)$，前述界保证各圈耗时的相对均方偏差趋于零。若 $S>\pi$，则精确达到主角 $A=\pi$ 也允许各圈耗时不等。将等时分配稍微调成不等，仍有 $\sum_i \psi(x_i)>\pi$。在保持法向对齐时连续调节两腿之比，即可把转角之和降到 $\pi$。

`CERT` 取 $K=1$、$N=3$、$T=12$、$\epsilon=0.001$ 弧度，各圈耗时的精确可行区间两端近似为 $3.79225810$ 和 $4.20811941$。在第一个不等式中取 $v=0$，分别在 $x=1$ 的两侧二分求根即可复算。若所选一圈恰好耗时 $4$，则两腿耗时差的绝对值至多为 $2\operatorname{arcosh}[\cosh(1)\cos(\psi(1)-0.001)]$，约为 $0.09693177$。

[朝向损失界](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-finite-loop-orientation-loss)控制各回路法向不同所造成的其余角度亏损。

### 三坐标圆的观测等价可以保留哪些符号？ {#ou-rational-coordinate-circle-normal-core}

`ARGUED` 令 $G$ 为有理单位四元数群，$K$ 为三条有理坐标圆生成的子群，观测类为 $gK$。如果只保留那些能逐槽替换的原有等价，最终还能把哪些有理状态视作同一个？单位元的等价类须是包含于 $K$ 的正规子群，最大的一个是所有共轭的交 $\bigcap_{g\in G}gKg^{-1}$。这里它恰为 $\{1,-1\}$。取其中元素 $x$，设最小公分母为 $D$。分别用 $r=(1+2i+2j)/3$ 和 $s=(1+2i+2k)/3$ 反复共轭。取任一 $t=r,s$，则 $t^{-n}xt^n$ 的坐标分母整除 $D3^{2n}$，而每项属于 $K$，分母与 3 互素。因此分母都整除 $D$。单位球上这样的格点有限，某两个共轭相等，于是 $x$ 与 $t$ 的某个正幂交换。为查这个幂的轴，置 $U_n=3^n(t^n+t^{-n})$。由 $t+t^{-1}=2/3$，有 $U_0=U_1=2$、$U_{n+2}=2U_{n+1}-9U_n$，故 $n\ge1$ 时 $U_n\equiv2^n\pmod3$。正幂若为实数就只能是 $\pm1$，这将使 $3\mid U_n$。所以两个幂分别保有 $i+j$ 和 $i+k$ 方向的非零虚部。与两者都交换的 $x$ 只能是实数，因为四元数交换要求虚部叉积为零。反过来，中心符号确实属于 $K$。保留这两个符号的商 $G/\{\pm1\}$ 因而给出原观测等价中最粗的可替换细化。 [核的计算与有理数例子](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7366483900)

### 两个有理旋转能到达多少个观测类？ {#ou-rational-coordinate-circle-free-orbits}

`ARGUED` 以三条有理坐标圆生成的子群 $K$ 为单位类的稳定子，在有理单位四元数群 $G$ 的类 $gK$ 上逐次左乘。从任一个观测类起步，只给两种旋转及其逆，走 $n$ 步以内能到几个不同的类？选择 $a=(1+2i+2j)/3$、$b=(1+2i-2j)/3$，答案在每个起点都是 $2\cdot3^n-1$。把两个相邻的互逆旋转删去后，每条剩下的路径都有不同的终点。可从分母看出这一点。将 $a,a^{-1},b,b^{-1}$ 的四元数分子模 $3$，用满足四元数关系的矩阵 $i\mapsto\left(\begin{smallmatrix}0&1\\2&0\end{smallmatrix}\right)$、$j\mapsto\left(\begin{smallmatrix}1&1\\1&2\end{smallmatrix}\right)$ 表示。四个分子的像直线分别由 $(1,2),(1,0),(1,1),(0,1)$ 张成，每个的核是其逆字母的像。相邻字母不互逆时，秩一矩阵的乘积一直保有首字母的像和末字母的核。故每个长度 $m$ 的约化字至少有一个分子不被 $3$ 整除，最小公分母恰为 $3^m$。

换到起点 $gK$，稳定子变为 $gKg^{-1}$。设 $g$ 的最小公分母中 $3$ 的指数为 $d$。由于 $K$ 的分母与 $3$ 互素，稳定子全体的分母指数至多为 $2d$。一个非空约化字可写为 $vuv^{-1}$，其中 $u$ 非空且循环约化。其 $t$ 次幂的分母指数为 $2|v|+t|u|$，随 $t$ 无界，故这个字不可能固定 $gK$。从任一起点出发，长度 $m\ge1$ 的一层遂有 $4\cdot3^{m-1}$ 个类。把各层与起点相加即得计数。 [模三矩阵与路径计数](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7366873194)

`ARGUED` 从一个起点只能走遍其中一棵四正则树。以 $p=7$ 为例，三条坐标圆的分母都与 $7$ 互素，因为 $A^2+B^2\equiv0\bmod7$ 迫使两项均为零。四个字母也都在 $7$ 处整。由左右乘及再乘逆元，$d_7(g)=v_7(\operatorname{den}(g))$ 在每个双陪集 $\langle a,b\rangle gK$ 上恒定。令 $P=2+3i+6j$。它的范数为 $49$、迹为 $4$，故 $P^m\equiv4^{m-1}P\bmod7$ 对 $m\ge1$ 非零。于是 $(P/7)^m$ 的标号恰为 $m$，全图有可数无穷个树分支。对每个 $p\equiv3\bmod4,\ p\ne3$ 都有同样的分支不变量。四平方定理给出范数为 $p$、实部 $h\ne0$ 的整数四元数 $\alpha$。此时 $0<h^2<p$，$\alpha^2$ 的实部 $2h^2-p$ 是模 $p$ 的单位。把同一幂递推用于 $\alpha^2/p$，即可沿这个素数取任意标号，而在其他素数处保持整性。选有限个不同素数并将对应旋子幂相乘，就能同时指定完整的一组有限支撑标号。 [分支标号及整数复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7367983953)

`ARGUED` 现在用这些旋转共轭一个非中心状态，几步能让坐标分母首次出现因子 $3$？设 $x=(A+Bi+Cj+Ek)/D$ 已取最小正分母且 $3\nmid D$，令 $s=\min(v_3(B),v_3(C),v_3(E))$，其中 $v_3(0)=+\infty$。沿至多 $n$ 个字母，有
$$
\max_{|w|\le n}v_3\!\left(\operatorname{den}(w^{-1}xw)\right)=\max(0,2n-s).
$$
共轭保留标量部，每个字母与其逆的分母均为 $3$，给出右侧上界。为使它取等，先从虚部分子中除掉共同的 $3^s$。余下的纯虚四元数模 $3$ 为非零迹零矩阵 $Y$，因为上述表示把 $1,i,j,k$ 映为四个线性无关的矩阵。在四条像直线中选一条不受 $Y$ 保持的 $L$，这总能做到，因为非标量二阶矩阵至多保持两条直线。令 $P$ 为对应字母的分子矩阵，$Q$ 为其逆字母的分子矩阵。两者秩一、迹为 $2$，故 $P^n=2^{n-1}P$、$Q^n=2^{n-1}Q$，且 $\ker Q=L=\operatorname{im}P$。于是 $Q^n Y P^n\ne0$ 对每一 $n\ge1$ 都成立。同一字母反复使用便达到上界。若在长度恰为 $n$ 的约化字中均匀选择一条路径，还能算出读数达到上界的比例。令 $r$ 为本原虚部的三个坐标中模 3 非零的个数。当 $2n>s$，对 $r=1,2,3$，所求比例依次为 $1,1/2,3/4$。写 $w=t_1\cdots t_n$，每个字母分子的秩一矩阵都是列乘行。相邻字母不互逆时两者的中间行列积非零，所以整字分子 $P$ 仍有秩一，像为首字母的直线 $L_{t_1}$。因此 $\operatorname{adj}(P)YP\ne0$ 等价于 $Y$ 不保持这条直线。由特征多项式 $\lambda^2+u^2+v^2+z^2$，三种情形各保有零、二、一条直线。每个首字母有 $3^{n-1}$ 个约化延伸，所以上述比例也给出一条无限非回头路径在所有 $2n>s$ 的深度同时达到上界的概率。 [约化路径的首字母计数](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7368519395) 首次出现分母因子 $3$ 恰需 $\lfloor s/2\rfloor+1$ 步。这提供离开 $K$ 的证据。取 $h=3^s$，第一条坐标圆上的状态 $((1-h^2)+2h\,i)/(1+h^2)$ 说明这项等待可以任意长。 [最短检出深度与整数复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7367620290)

分母指数究竟比上界低多少，也可沿着同一路径读出。令 $E=2n-s>0$，记实际指数为 $e(w)$，给定 $1\le m\le E$。先取纯虚整数四元数 $Y_{\mathbb Z}=(Dx-A)/3^s$。在 $\mathbb Z/3^m\mathbb Z$ 中取满足 $z^2=-2$ 且 $z\equiv1\pmod3$ 的唯一根。以 $i=\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)$、$j=\left(\begin{smallmatrix}1&z\\z&-1\end{smallmatrix}\right)$ 表示四元数，$k_{\mathbb H}=ij$。记 $Y$ 为 $Y_{\mathbb Z}$ 在此表示下的矩阵。取前 $k=\lceil m/2\rceil$ 个字母的整数分子乘积 $P_k$，记其矩阵的像为 $L$。则 $E-e(w)\ge m$ 恰在 $Y L\subseteq L$ 时成立。事实上 $P_k$ 有一个可逆元素，行列式 $3^{2k}$ 在此模数下为零，故其像是一个自由秩一的直和项。延伸约化字后，$P_n$ 的像包含于 $L$ 且模 3 非零，所以仍为 $L$，也正是 $\operatorname{adj}(P_n)$ 的核。

在初态 $x=(-17+6i+6j)/19$ 上，所需前缀长度可以逐档检验。设 $J$ 是字首连续 $a^{\pm1}$ 的个数。这些字母与 $x$ 交换，余字若非空就从 $b^{\pm1}$ 起步并达到自身的上界，故 $e(w)=\max(0,2(n-J)-1)$。对均匀约化字，$\Pr(J=0)=1/2$，内档 $\Pr(J=j)=3^{-j}$（$1\le j<n$），而 $\Pr(J=n)=1/(2\cdot3^{n-1})$。比较 $a^n$ 与 $a^{k-1}b^{n-k+1}$，二者损失分别为 $2n-1$ 和 $2k-2$。它们共享前 $k-1$ 个字母，正好说明再少看一步便不足以判别这档损失。 [模素数幂的证明与整数算例](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7369162795)

沿一条无限路径，把各层像线按模数相容地拼起来，得到一条三进直线 $\ell$。若两条路径在共同的 $j$ 个字母后分开，余字的首字母给出模 3 不同的方向。左乘共同前缀的分子后，两根本原列向量的行列式恰含 $2j$ 个因子 3。所以路径在模 $3^{2j+1}$ 已经可区分。记 $M$ 为像线仍受 $Y$ 保持的最大模数指数，第一层即失败取零。若 $\ell$ 是特征线，则所有层都保持，分母指数始终为零。这样的路径至多两条。其余路径在全部深度满足 $e(w_n)=\max(0,2n-s-M)$。均匀非回头路径因而几乎必然以固定的损失进入斜率为二的增长。

损失的尾概率可由平方同余估计。令 $N=u^2+v^2+z^2$，$R_m$ 为 $t^2\equiv-N\pmod{3^m}$ 的根数。由于 $Y$ 模三非标量，取一组基 $(v_0,Yv_0)$ 后，不变线的坐标正是 $(t,1)$。不同的 $\lceil m/2\rceil$ 字母前缀已在该模数下分开，故 $\Pr(M\ge m)\le R_m/(4\cdot3^{\lceil m/2\rceil-1})$。上述 $i+j$ 方向逐档达到此界，$\mathbb E M=3/2$。把虚部改成 $6j+6k$，保留同一标量部和分母，则平方和不变；模三有两条不变首线，模九却无一条首线不变，$M$ 以相同概率取零或一。 [不变线的计数与两种尾分布](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7369422679)

## 哪些正整数标量输入能按两种次序执行四分之一转？ {#ou-registered-quarter-turn-integer-words}

`MODEL` 在有理直角回路 $t=m/n$ 的切标架内，取本原高斯步 $U=1+i$、$V=1+j$、$X=n+mi$、$Y=n+mj$，其中 $0<m<n$ 互素，$S=n^2+m^2$。正向字母使整数四元数状态右乘相应步；逆字母使状态右乘其共轭，再除以平方范数，四个坐标均须整除。给定当前状态 $\psi$、整数四元数分子 $G$、正整数分母 $p$ 和下一整数状态 $z$，一步满足 $\psi G=pz$。[整数右乘步骤的原定义](https://github.com/the-omega-institute/trureturing/blob/3c2b40898227cb21e1bb59aaa3060dec83c488d8/src/OmegaMath/Computability/QuaternionFractran.lean#L25)

`ARGUED` 按执行顺序，两个词为 $A=U^{-1}VU$ 与 $B=Y^{-1}X^{-1}UVU^{-1}XY$，其有理右乘子分别为 $1-k$ 与 $1+v_B$。事实上 $UVU^{-1}=1+k$。令 $a=(n^2-m^2)/S$，$b=2mn/S$。计算 $Y^{-1}X^{-1}$ 的共轭作用时，先绕 $i$ 轴反转，将 $k$ 送到 $b\,j+a\,k$，再绕 $j$ 轴反转，将其送至 $v_B=-ab\,i+b\,j+a^2k$。这两个右乘子分别表示绕 $v_A=-k$ 和 $v_B$ 的正四分之一转，两条轴均取自[注册切标架](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#ou-signed-ordinate-quarter-turns)。非零旋子代表元 $Q$ 通过 $u\mapsto QuQ^{-1}$ 作用在纯四元数方向 $u$ 上。

从正整数标量 $D$ 起步，$AB$ 和 $BA$ 两种次序的所有前缀均可整除，当且仅当 $\operatorname{lcm}(2,S^2)$ 整除 $D$。词 $A$ 的首个前缀分母为二。词 $B$ 的第二个前缀分子为本原四元数 $(n^2,-mn,-mn,-m^2)$，分母为 $S^2$。由 $m,n$ 互素可知 $\gcd(n^2,m^2)=1$，故这两个前缀迫使两个整除条件同时成立。反之，设 $\operatorname{lcm}(2,S^2)\mid D$。初始状态的四个坐标均为偶数，故可从 $D$ 执行 $A$。由 $S^2\mid D$，便可执行 $B$ 的头两个字母。中段 $UVU^{-1}$ 的正向前缀均为整数，整段乘积为 $1+k$，余下两个字母也是整数。执行 $AB$ 时，$A$ 的最终乘子 $1-k$ 给随后每个前缀加上一个整数左因子。执行 $BA$ 时，$B$ 作用于 $D$ 的端点是

$$
\frac{D}{S^2}\bigl(S^2,-2mn(n^2-m^2),2mnS,(n^2-m^2)^2\bigr).
$$

若 $S$ 为奇数，$D$ 为偶数，故 $D/S^2$ 为偶数。若 $S$ 为偶数，则 $m,n$ 均为奇数，括号内四个分量全为偶数。因此随后都可执行 $A$ 的首个逆步。对这些斜率，四元数乘法给出 $D(AB-BA)=2Db(i+aj)$。两个端点的标量部同为 $D(1+a^2)>0$，平方范数同为 $4D^2$。由 $b>0$ 可知两条射线不同。取 $t=1/2$，最小输入为 $50$，$AB,BA$ 的端点分别为 $(68,16,64,-32)$ 与 $(68,-64,16,-32)$。二者平方范数同为 $10{,}000$，射线不同。该最小值针对这里写出的两个词及标量输入。[推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7343998917) · [分母不超过 64 的全部 1,259 个既约斜率的整数重放](https://github.com/the-omega-institute/trureturing-experiments/blob/5867565c1a1bb6768ff9ca7882c54875d938d82a/experiments/ch39-omega-research/replay/native-axis-order/registered-quarter-turn-guards.py) 在程序目录运行 `python3 registered-quarter-turn-guards.py --max-denominator 64` 即可核验全部 1,259 个斜率。

## 每对只读一次轴向即可恢复相对有符号旋量 {#ou-axial-paired-signed-spin}

`MODEL` 在共同登记的腰部切标架中取单位子午方向 $e$，令 $E$ 为投影到实平面 $\operatorname{span}(1,e)$ 的正交投影。两条可重复路线给出有符号单位提升 $g_A,g_B$。每次配对试验制备 $X=g_A m$ 与 $Y=g_B m$，两端共用沿 $e$ 轴的右相位 $m=\exp(\kappa\tau\gamma e)$，其中零点 $\rho=1/2+i\gamma$ 的形式由已冻结的临界线输入给出，$m$ 为单位相位。制备需要共同曝露量及有符号相干参考。其概率律可以依赖先前历史。[临界线输入](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [素数幂的相干校准](appendix-a-arc-body-transport.md#ou-short-orthogonal-signed-spin-clock)

`ARGUED` 记 $r=g_A\bar g_B$。逐次试验有 $X\overline{EY}=rY\overline{EY}$。令 $N,D$ 分别是 $X\overline{EY}$ 与 $Y\overline{EY}$ 的均值，则

$$
N=rD,\qquad \Re D=\mathbb E|EY|^2.
$$

若轴向二阶矩至少为 $a>0$，$ND^{-1}$ 给出完整相对提升，包含中心符号。对于宽度 $h$ 的窄带内、长度有上限的回程，$g_B$ 的横向分量为 $O(h)$。右乘 $m$ 分别保持轴向平面和它的正交补，所以每次试验都有 $|EY|^2=1-O(h^2)$。公共相位在对保留零点取平均之前已经消去。

以期望为 $\Re(cq)$ 的有符号二值测量为例，采用四个已校准的控制，即恒等、一个小而固定的轴向旋转，以及绕两条独立横向轴、角度与 $h$ 同阶的旋转。取 Cayley 参数在正同余类内的有理单位提升。在上面的逐腿钟构造中，$1+r_0$ 的两个单位提升平方都等于所选的小提升 $r_0$，反射后的平方根路线给出其逆提升。因此在共同逐腿钟下，所选区块给出 $r_0$，中性区块给出 $+1$。四个实读数行组成的矩阵逆范数为 $O(h^{-1})$，前两行对轴向坐标的逆有一致界。均匀抽取一行，将符号结果乘对应逆矩阵列及行数，即得无偏的四元数估计，范数至多 $C/h$。只用前两行可得到范数至多 $C$ 的无偏轴向估计。

这四个控制有显式的十八腿排程。给定沿坐标轴的 Cayley 参数 $t$，选取与它垂直的水平坐标单位向量 $z_0$。取小而固定的 $\lambda\in GR$，使 $\lambda/G$ 为 $R$ 中的单位，再令 $p=\lambda z_0$、$q=-p\times t/\lambda^2$。此时 $p,q\in GR^3$、$p\cdot q=0$ 且 $p\times q=t$。经过 $n(p),n(q)$ 的三角形给出 $1+t$ 的正实部有符号提升。关于 $z_0$ 的垂直平面反射将 $p$ 换成 $-p$，固定 $q$，给出逆提升。每个非恒等控制对应六腿区块，取同一三角形走两遍，或一遍三角形加一遍反射。四个设置共用三个区块的第一遍，第二遍也共用逐腿钟。混合三角形的非零纬度为 $O(|t|/\lambda)$，所以取足够小的横向 $h$ 系数，整个区块便留在窄带。固定的 64 个地址可选择这些排程，双侧因子由有理法线顶点给出。

估计 $N$ 时，将第一条路线的完整估计乘上第二条路线轴向估计的共轭。估计 $D$ 时，两项都从第二条路线取得。每个乘积需要在同一制备相位下条件独立的读数。可每次独立选择估计哪个乘积，再乘以指派概率的倒数，也可在共同曝露下使用独立副本。每个乘积的范数至多 $C/h$。有界鞅集中界给出 $n$ 次试验后以至少 $1-\delta$ 的概率得到 $O(h^{-1}\sqrt{\log(1/\delta)/n})$ 的坐标误差。相对提升固定且条件轴向二阶矩的平均值至少为 $a$ 时，历史依赖也适用。两项估计误差均小于 $a/2$ 时，有

$$
|\widehat N\widehat D^{-1}-r|\le\frac{2}{a}\bigl(|\widehat N-N|+|\widehat D-D|\bigr).
$$

在轴向 RH 制备中，缩小 $h$ 时 $a$ 可固定。达到有符号旋量误差 $\varepsilon$ 需要 $O(h^{-2}\varepsilon^{-2}\log(1/\delta))$ 次试验。若两臂收到不同的轴向相位 $m_A,m_B$，记 $z=Eg_B$。逐次试验的分母为 $g_B\bar z$，分子为 $g_A m_A\bar m_B\bar z$。两项均值采用相同的保留权重时，精确均值比为 $g_A\mathbb E[m_A\bar m_B]\bar g_B$。偏差的四元数范数为 $|\mathbb E[m_A\bar m_B]-1|$。由于 $1-\Re(m_A\bar m_B)$ 非负且仅在相位相等时为零，偏差为零当且仅当有符号相位在保留权重下几乎处处相等。这允许两臂曝露之差为所保留零点的整周期。

### 用投影子回路辨别端点符号 {#ou-projector-cycle-signed-clock}

把实单位旋子 $q_i$ 的射线写成秩一投影子 $P_i=q_iq_i^{\mathsf T}$。展开这些矩阵的乘积得到

$$
\operatorname{tr}(P_{i_0}\cdots P_{i_m})
=\left(\prod_{k=0}^{m-1}\langle q_{i_k},q_{i_{k+1}}\rangle\right)
\langle q_{i_m},q_{i_0}\rangle.
$$

每个顶点的符号在回路中出现两次，所以该迹在各旋子换号下不变。沿已校准的非零重叠树选择各边为正的提升，根的选符只留一个整体符号。若仪器可读有序投影子的回路迹，则除以已校准的路径乘积，就得到同一提升中闭合弦的带号重叠。路径含零重叠时，迹对弦的符号失去辨别力。

若路径重叠精确且迹的误差至多为 $\varepsilon$，除法把误差放大到 $\varepsilon/A$，其中 $A$ 为路径边的绝对重叠乘积。各条可用路径有相同的迹误差界时，最大 $A$ 的路径就是边代价 $-\log|\langle q_i,q_j\rangle|$ 下的最短路。单条迹报告的绝对值大于 $\varepsilon$ 时，报告所允许的真值同号。

对正提升下两条急角腿 $a,b$，带号直达重叠可取的区间是 $[\cos(a+b),\cos(a-b)]$。取正数 $r$ 为绝对重叠时，两种符号都可实现的充要条件为 $r\le-\cos(a+b)$。若直达射影钟恰等于逐腿钟，则 $r=\cos a\cos b$。这时正、负两种符号对应切向内积 $0$ 与 $2\cot a\cot b$，第二种恰在 $2\cot a\cot b\le1$ 时可行。等长时的临界角是 $\arccos(1/\sqrt3)$。

例如两条腿各长 $\pi/3$，两条路线的带号直达重叠可为 $+1/4$ 和 $-1/4$。逐腿钟和直达射影钟一致，但两种三投影子迹是 $+1/16$ 和 $-1/16$。同一尺度下若迹的误差严格小于 $1/16$，两个报告区间分离，直角路线可被辨出。

## 有限高度下的约数测试 {#ou-hurwitz-height-cap-proof}

`MODEL / ARGUED` 设 $I_X$ 是高度实验允许的无平方因子乘积集合，记 $w(n)=2^{\omega(n)}$。对两个输入分布之差 $\mu$，令 $F(t)=\sum_{n\in I_X:t\mid n}\mu(n)$，于是 $F(1)=0$。允许的乘积对取约数封闭，故反演为 $(JF)(s)=\sum_{s\mid t}(-1)^{\omega(t/s)}F(t)$。固定共同的单位和观察者种子，各个可通过的前缀便是嵌套的整除要求。相邻的存活质量之差给出首次失败的质量，再计入末端存活结果，就得到单次运行的链公式。对任意整除链 $t_1\mid\cdots\mid t_j$，依次施加标量指令 $1/t_1,t_1/t_2,\ldots,t_{j-1}/t_j$ 即可实现。因此 $0,F(t_1),\ldots,F(t_j),0$ 的变差的一半在所有链上的最大值 $D(F)$ 恰好等于最优记录距离，特别有 $|F(t)|\le D(F)$。[单次运行与制备高度上限](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-hurwitz-height-cap)

对支撑不交的两类分布，$\|JF\|_1=2$。每一项 $F(t)$ 至多贡献给 $w(t)$ 个约数，而 $F(1)=0$，故 $2\le D(F)(A_b(X)-1)$。另取反链 $\mathcal A=I_X\cap(X/p_*,X]$，记其总权为 $W$。以概率 $w(t)/W$ 抽中其中的 $t$ 之后，在其素因子中分别抽一个均匀偶子集或奇子集。对任意真子乘积，翻转一个未要求的素因子就把两类配对，存活质量相同。在 $t$ 本身的差则是 $(-1)^{\omega(t)}2/W$。任意链至多触及一个非零项，而用任何反链成员作标量除数就达到 $2/W$ 的距离。这一构造适用于由非平凡乘积组成的任何非空反链。

反演的精确范数等于下集 $D$ 的加权宽度。给每个支撑 $S$ 赋权 $2^{|S|}$，令 $W(D)$ 为最大反链权重。求算子范数时，$F$ 可取 $D$ 上的任一实值函数，在空支撑处的值也可自由选取。链两端补入的零都位于 $D$ 之外。从链首补入的零开始，设 $D(F)\le1$。对终点为 $T$ 的每条链，累积上升量减去累积下降量等于 $F(T)$，所以分别对这两个量取最大所得的 $P(T)$、$N(T)$ 也满足 $P(T)-N(T)=F(T)$。两者都随包含关系单调增加，且把链闭合回零可知两者均至多为一。对 $P$ 和 $N$ 用同一个在 $[0,1]$ 上均匀抽取的阈值取上水平集，其示性函数之差的平均值就是 $F$。由反演范数的凸性，只须处理这样一个示性函数之差。它的正、负支撑各自都是序凸的，即含有其任意两成员之间的整个区间。正支撑和负支撑之间没有可比的元素。

分开处理每种符号的支撑。对支撑 $S$，为每个子集 $R\subseteq S$ 建立一个副本 $(S,R)$。每个坐标有缺席、出现但无标记、出现且有标记三种状态。缺席小于两种出现状态，两种出现状态互不可比。序凸支撑集的全体副本在此偏序下仍是序凸集。副本 $(S,R)$ 对反演坐标 $R$ 的贡献为 $(-1)^{|S|-|R|}F(S)$。按固定顺序处理各坐标。若两个留存副本只在当前坐标有区别，一者缺席、一者出现且无标记，就删去这一对。它们对同一个 $R$ 的贡献恰好抵消。

考察已处理坐标的一个固定前缀。处理下一坐标前，该前缀中的留存集序凸，且在其余每个坐标上交换有标记与无标记的出现状态都保持不变。记当前坐标的缺席切片为 $A$，两个相同的出现切片为 $B$。删去配对后，三个切片依次是 $A\setminus B$、$B\setminus A$ 和 $B$。它们仍然序凸。若 $x\le y\le z$，$x,z\in A\setminus B$ 而 $y\in B$，则 $x$ 的无标记出现副本位于 $x$ 的缺席副本与 $y$ 的无标记出现副本之间，会迫使 $x\in B$。若 $x,z\in B\setminus A$ 而 $y\in A$，则 $z$ 的缺席副本位于 $y$ 的缺席副本与 $z$ 的无标记出现副本之间，会迫使 $z\in A$。其余情况由 $A$ 和 $B$ 的序凸性涵盖。此外，若缺席副本 $x$ 与出现副本 $y$ 都留存，就不能有 $x\le y$，否则原来 $y$ 的无标记出现副本会迫使 $x$ 的无标记出现副本存在，从而 $x$ 已被配对删去。以后坐标的标记对称性仍然成立。对前缀归纳可知，最终留存的两个不同副本不可能可比，因为在第一个不同坐标上只能从缺席升到出现。不同符号的留存者也不可比。

严格 Lean 实验在任意有限维数上证明了上述组合步骤。若一个集合在擦去标记后保持不变且对偏序区间凸，`Omega.MarkedCancellation.remainingAntichain` 断言两个可比的留存者一定相等。将这条定理与剩余切片序凸、跨切片不可比、标记对称和纤维反链拼合四个根放入严格 OmegaInit 后端的全新内核重放，共涉及 62 个传递声明，公理数为零。反演范数、概率归一化和高度极限由这里的书面论证给出。[Loning，trureturing-experiments 中 `OmegaMarkedCancellation.lean` 的 `remainingAntichain` 定理](https://github.com/the-omega-institute/trureturing-experiments/blob/99fce273b1f8b253b7e883811ccff7662913ce13/experiments/ch39-omega-research/replay/native-axis-order/OmegaMarkedCancellation.lean#L150) · [五个重放根与内核入口](https://github.com/the-omega-institute/trureturing-experiments/blob/99fce273b1f8b253b7e883811ccff7662913ce13/experiments/ch39-omega-research/replay/native-axis-order/ReplayMarkedCancellation.lean)

为每个素数选一个二元标记，所有支撑共用这一组标记。在上文的序凸性与标记不变性条件下，`selectedSupports` 证明，对任一符号的留存者，同一次赋值选中的两个规范支撑若可比就相等。符号相反的支撑本来就互不可比。对一个装饰副本，若 $n$ 个坐标中有 $k$ 个出现，`completionCount` 和 `indicatorSelects` 计算选中它的赋值数。每个缺席坐标使计数加倍，每个出现坐标固定其标记，故共有 $2^{n-k}$ 个赋值。在严格 OmegaInit 后端的全新内核中重放这三个根，涉及 110 个传递声明，公理数为零。[Loning，trureturing-experiments 中 `OmegaConsistentMarks.lean` 的投影与赋值计数](https://github.com/the-omega-institute/trureturing-experiments/blob/6bf588531693e04671f7e19f867e72ac9123558b/experiments/ch39-omega-research/replay/native-axis-order/OmegaConsistentMarks.lean) · [三个重放根](https://github.com/the-omega-institute/trureturing-experiments/blob/6bf588531693e04671f7e19f867e72ac9123558b/experiments/ch39-omega-research/replay/native-axis-order/ReplayConsistentMarks.lean) · [投影重放结果](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7331368960)

对任一装饰副本的有限列表，在全部 $2^n$ 个赋值上合计选中的权重。列表中每一项贡献 $2^k2^{n-k}=2^n$，重复项按出现次数计入。因此总和等于 $2^n$ 乘以列表长度。严格定理 `sumSelectedWeight` 给出这个等式，`lengthLeOfSelectedWeight` 给出其推论，即所有赋值下选中权重的一致上界也界定列表长度。在严格 OmegaInit 后端的全新内核中重放这两个根，涉及 161 个传递声明，公理数为零。在这里将每个留存者恰好列一次。同一赋值对每个支撑至多选中一种装饰，而选中的支撑在 $D$ 中构成反链。因此其总权重至多为 $W(D)$，留存者的数目也至多为 $W(D)$。再由前面的有符号配对抵消得到 $\|JF\|_1\le W(D)$。[Loning，trureturing-experiments 中 `OmegaMarkAveraging.lean` 的有限恒等式与长度上界](https://github.com/the-omega-institute/trureturing-experiments/blob/c2f5137b3b9647d78f3ec9a397e4429c2320ec80/experiments/ch39-omega-research/replay/native-axis-order/OmegaMarkAveraging.lean) · [两个重放根](https://github.com/the-omega-institute/trureturing-experiments/blob/c2f5137b3b9647d78f3ec9a397e4429c2320ec80/experiments/ch39-omega-research/replay/native-axis-order/ReplayMarkAveraging.lean) · [有限求和重放结果](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7331614787)

要取等号，在最大权反链上置 $F(S)=(-1)^{|S|}$，其余取零。每条链至多读到一个非零项，而反演到任意 $R$ 的各项符号都是 $(-1)^{|R|}$，故 $\|JF\|_1=W(D)$。只要 $D$ 含非空支撑，就有权重为二的单点，其权重大于空支撑的一，所以最大权反链不含空支撑。此时 $F(\varnothing)=0$，正负反演质量各有 $W(D)/2$。归一化就得到距离为 $2/W(D)$ 的两种不交分布。$F(\varnothing)=0$ 说明总有符号质量为零。若从制备中删去基准高度，则还须满足 $(JF)(\varnothing)=0$。例如，只有一个素数 $p$ 时，取 $F(\varnothing)=0$、$F(\{p\})=-1$，反演所得的质量为 $(JF)(\varnothing)=1$、$(JF)(\{p\})=-1$。只有一个支撑的族没有不交分布对。[任意有限下集的定理与配对证明](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7330586350)

### 素因子重复时的指数下集 {#ou-hurwitz-height-power-proof}

`MODEL` 取相异的 $b,p_1,\ldots,p_k\equiv1\pmod4$，均为素数。允许的指数向量构成有限非空下集 $B\subseteq\mathbb Z_{\ge0}^k$，逐坐标排序，且保留 $x=0$。例如，对 $d=b\prod_i p_i^{x_i}$ 加乘积上限就得到下集。在总半角 $\pi/4$ 的公共壳上制备 $2d^2u$，其中 Hurwitz 单位 $u$ 固定，或按两个总体共用且与 $x$ 独立的分布抽取。两个总体各自可在 $B$ 上取任意联合分布 $P,Q$。观察者用独立随机种子选择带标号的非零有理四元数右乘，从归一化 Hopf 图像与过去的守卫结果作决定。成功要求结果的四坐标均为整数，单次运行由首次失败或主动停止结束。标量除法也属于允许的指令。[公共壳的首败实验](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-hurwitz-stopped-height-parity) · [四坐标守卫的单步确定性](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_deterministic)

`ARGUED` 固定 $u$ 和随机种子。沿全通过路径，第 $j$ 个形式状态是 $d^2 v_j$，其中 $v_j=2uC_1\cdots C_j$，$C_i$ 是已选右乘因子。读数 $q\mathbf i\bar q/\|q\|^2$ 对正尺度不变，所以该路径上的指令与读数均已确定。以 $L_j$ 记到第 $j$ 步为止所有既约坐标分母的最小公倍数。该前缀通过当且仅当 $L_j\mid d^2$。在 $p_i$ 处这要求 $x_i\ge s_{j,i}=\lceil v_{p_i}(L_j)/2\rceil$，其余素数处只检验共同的 $b^2$。可行的 $s_j$ 依次非降。比如连续三次乘 $1/13$，各前缀对 $13$ 的指数要求依次为 $1,1,2$。用 $1/13^2$ 则每步提高一，因为 $2u$ 的四坐标公因数为 $1$ 或 $2$。[归一化 Hopf 投影与四元数守卫的几何设置](https://github.com/the-omega-institute/trureturing-books/blob/2d8e1fa9c58ec55882ff80e066bf8cb1e608b9fc/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

令 $\mu=P-Q$，$F(s)=\sum_{x\in B,\ x\ge s}\mu(x)$。首败的有符号质量是相邻 $F$ 值之差，最后一个记录格收取末个可行前缀的 $F$ 值。令 $D(F)$ 为链值在首尾补零后的最大半变差。细化链只会增加或保持变差，对共同的单位与种子取平均仍给出同一上界。反过来，沿一条饱和链每提升坐标 $i$ 一次就乘 $1/p_i^2$。对每个单位都实现同一链，停止步编号给出这些概率差，因此最佳记录距离恰为 $D(F)$。这里的几何输入是正尺度齐次性和精确整除。有限格论证只用这些输入，实际零点读数与等时判断分别需要各自的制备或校准。

以 $|x|=\sum_i x_i$ 记秩，将 $F$ 在 $B$ 外补零。逐坐标取相邻差，求和望远镜相消，得到上向 Möbius 反演

$$
(JF)(x)=\sum_{\varepsilon\in\{0,1\}^k}(-1)^{|\varepsilon|}F(x+\varepsilon)=\mu(x).
$$

一列 $F(y)$ 对 $x=y-\varepsilon$ 有贡献，每个正坐标有两种装饰，零坐标只有一种。故列的绝对权为 $w(y)=2^{\#\{i:y_i>0\}}$。设 $W(B)$ 是两两不可比的指数向量所组成的反链的最大总权。仍可用前面的共同阈值法。沿抵达 $y$ 的链，累计升量减降量总是 $F(y)$。两者各自取最大值得 $U(y),V(y)$，故 $U-V=F$。延长链使两者非降，末端补零使 $U,V\le D(F)$。在 $[0,D(F)]$ 上积分 $\mathbf 1_{U>t}-\mathbf 1_{V>t}$ 即得 $F$。对每个阈值，这两个上集指标之差记为 $g$。同号支撑各自包含其两点之间的整个序区间，异号支撑互不可比。

对一种符号的支撑 $y$，列出所有合法装饰 $(y,\varepsilon)$，即 $\varepsilon\le y$。按固定次序处理各坐标。在坐标 $i$ 上，若两个尚存副本其余指数和装饰都相同，且该坐标分别为 $(a,0)$ 和 $(a+1,1)$，同时删去两者。每个副本至多进入一对。它们在同一反演位置 $y-\varepsilon$ 的贡献符号相反。

固定已经处理的指数与装饰前缀，设 $A_a$ 是当前指数为 $a$ 时的余坐标切片。归纳假设是这些剩余支撑在未处理坐标上序凸，所有合法的未处理装饰都可用。消去后，当前标记为 $0$ 的切片是 $A_a\setminus A_{a+1}$，标记为 $1$ 的是 $A_a\setminus A_{a-1}$，第二种只在 $a\ge1$ 时存在。两者仍序凸。若第一差集的两端之间有一点落在 $A_{a+1}$，将该中点的当前指数提高一后，与原切片的下端连成区间。原序凸性会迫使下端也在 $A_{a+1}$。第二差集用降一后的中点与上端，给出同样的矛盾。配对不限制后续坐标的合法装饰，故归纳成立。

给每个坐标统一选一个二元标记，每个正指数坐标照用，零指数坐标取唯一的合法标记。若选中的两个同号支撑可比，取它们首个不同的坐标，其指数为 $a<a'$。在处理这一坐标前，两者的前缀相同。若统一标记是 $0$，较小支撑在该坐标升一仍落在原序区间内，所以小者被配对。若标记是 $1$，较大支撑在该坐标降一仍在区间内，所以大者被配对，即使 $a=0$ 也成立。异号支撑原本互不可比。于是每组统一标记选中的支撑构成反链。

均匀抽取这组标记，每个幸存副本被选中的概率为 $1/w(y)$。所选反链的期望总权恰等于幸存副本数，至多为 $W(B)$。反演的绝对质量至多是此数。对阈值积分即得 $\|JF\|_1\le W(B)D(F)$。若 $B$ 至少有两个元素，任一非零点的权至少为二，故最大权反链 $\mathcal A$ 避开原点。令 $F(y)=(-1)^{|y|}$ 于 $\mathcal A$ 上，其余取零。$D(F)=1$，同一反演位置的所有贡献都带符号 $(-1)^{|x|}$，故 $\|JF\|_1=W(B)$。总质量为 $F(0)=0$，分别除以 $W(B)/2$ 归一化其正负部分，就得到两个支撑不交的高度律。最佳记录距离达到 $2/W(B)$。对任意两总体，$\|JF\|_1=2\,\mathrm{TV}(P,Q)$ 给出相应下界。若只有一个允许状态，记录距离为零，也没有支撑不交的两种制备。

### 整个指数盒的最重秩层 {#ou-hurwitz-height-power-box}

在完整盒 $B=\prod_i\{0,\ldots,m_i\}$ 中，第 $r$ 层的总权 $c_r$ 是 $\prod_i(1+2\sum_{a=1}^{m_i}t^a)$ 的 $t^r$ 系数。要证明 $W(B)=\max_r c_r$，构造一条随机饱和链，使它在每一层按权 $w(y)$ 取样。这样每个反链至多被命中一次，故 $\sum_{y\in\mathcal A}w(y)/c_{|y|}\le1$。这就给出上界，整层取到等号。

各坐标权序列 $(1,2,\ldots,2)$ 连续支撑且对数凹。有限卷积保持这两个性质。为见对数凹性，给序列 $f$ 作 Toeplitz 矩阵 $T_{ab}=f(b-a)$，在支撑外取零。相邻正项的比值非增，故所有二阶子式非负。若子式的副对角乘积非零，主对角的两个指标夹在副对角的两个指标之间，由相邻比值相乘即可比较两个乘积。副对角乘积为零时不等式直接成立。矩阵乘法对应卷积，二阶 Cauchy–Binet 公式保留子式的非负性，特别给出卷积序列的相邻对数凹不等式。

在第 $r$ 层按权取样，首坐标为 $a$ 的概率正比于 $w_1(a)H(r-a)$，其中 $w_1(0)=1$、$w_1(a)=2$（$1\le a\le m_1$），$H$ 是余坐标的权卷积。记首坐标的两层分布为 $X_r,X_{r+1}$。在公共支撑上，同位置的概率比 $\Pr(X_{r+1}=a)/\Pr(X_r=a)$ 随 $a$ 非降，由 $H(r+1-a)/H(r-a)$ 的比值给出。移位后的比 $\Pr(X_{r+1}=a+1)/\Pr(X_r=a)$ 随 $a$ 非增，由 $w_1(a+1)/w_1(a)$ 给出。前一个比较的支撑端点向右移动或不动，后一个把新层左移一格后端点向左移动或不动。因此两次概率比较都至多跨过一次比值 $1$，连同端点处的零概率给出随机序 $X_r\le_{\mathrm{st}}X_{r+1}\le_{\mathrm{st}}X_r+1$。也就是同取一个均匀分位数时，首坐标保持或增加一。

若首坐标保持，余坐标的条件秩增加一，递归使用同一构造。若首坐标增加一，余坐标的条件秩相同，令它们共用一次按权抽样。单坐标情形由秩确定坐标，递归在此结束。把这些相邻层耦合作为转移，从零向量出发，就得到所需的随机链。

盒中至少有两个点时，这一宽度也给出含原点的下集指标经 $J$ 变换后的 $\ell^1$ 直径。两个下集指标之差在每条链上至多有一个非零区间，故 $D(F)\le1$。取最重层 $r>0$ 前后的两个下集 $\{|y|\le r\}$ 与 $\{|y|\le r-1\}$，其差为整层的指标，取到 $c_r$。

取 $b=5$ 和五个可重复的素数 $13,17,29,37,41$。表中的数可逐项从 $c^{(0)}_r=\mathbf 1_{r=0}$ 递推 $c^{(j)}_r=c^{(j-1)}_r+2\sum_{a=1}^{m_j}c^{(j-1)}_{r-a}$，越界项取零。

| 统一上限 | 最重层 $r$ | $c_{r-1},c_r,c_{r+1}$ | 正、负反演质量各为 | 最佳记录距离的最小值 |
| ---: | ---: | ---: | ---: | ---: |
| 2 | 6 | $592,720,640$ | 360 | $1/360$ |
| 3 | 9 | $2720,2800,2432$ | 1400 | $1/1400$ |

可用下文的整数匹配法独立核对两盒的宽度。将 $x<y$ 接为从左侧 $x$ 到右侧 $y$ 的边，两侧的顶点容量均为 $w$。两盒的总权分别为 $3125$ 和 $16807$，最大流分别为 $2405$ 和 $14007$。各自相减就得到表中的宽度。[两种五素数盒的有限计算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7330868214)

可直接重建两种制备。令 $F=\mathbf 1_{|y|=r}$。对每个 $x$，枚举 $\varepsilon\in\{0,1\}^5$，计数满足 $x+\varepsilon$ 在盒内且 $|x+\varepsilon|=r$ 的项，再乘 $(-1)^{r-|x|}$。得到的整数就是 $(JF)(x)$。按表中的质量分别归一化正部与取反的负部。沿从原点到完整盒顶点的极大链执行标量指令，累计通过概率之差（$P$ 减 $Q$）在第 $r$ 步后为 $2/c_r$，在其余步后为零。因此第 $r$ 步与第 $r+1$ 步的首败概率差分别为 $-2/c_r$ 和 $+2/c_r$。用标量指令即可逐步复算这一记录距离。若改在第 $r$ 步通过后主动停止，正差计入主动停止记录。若预定在到达第 $r$ 步前主动停止，两种记录的分布相同。

乘积截断时仍用 $W(B)$。例如将可选素数改为 $13,17,29,1009$，指数上限均为 $1$，并要求 $d/b\le6409$。允许支撑是前三个素数的所有子集，外加单独的 $1009$。最重整层的权为 $12$，而前三个素数的三个二元乘积与 $1009$ 可组成权为 $14$ 的反链。这三个坐标的盒宽为 $12$，加上孤立的 $1009$ 恰给 $W(B)=14$。这个截断的最佳距离最小值是 $1/7$。

### 平方自由乘积的高度上限 {#ou-hurwitz-squarefree-height-count}

若至少有一个顶点，且没有可行的三素数乘积，$2/W(D)$ 化为 $1/(2e+v_0)$，其中 $e$ 是边数，$v_0$ 是孤立点数。对 $b=5$，图公式适用于 $13\le X<6409$，取 $X=6408$ 得到 $1/615$。[Loning，trureturing-experiments 中 `hurwitz-height-cap.py` 的模块入口 `__main__`](https://github.com/the-omega-institute/trureturing-experiments/blob/9a475b187a6425b73788c081c4d9b3ecbf91ba0b/experiments/ch39-omega-research/replay/native-axis-order/hurwitz-height-cap.py)

加权计数的误差可以直接估计。以 $\chi_{-4}$ 表示模四的非主 Dirichlet 特征，记 $z_p=p^{-s}$。加权计数的 Dirichlet 级数为 $\zeta(s)L(s,\chi_{-4})G_b(s)$，其中

$$
G_b(s)=(1-z_2)(1-z_b)^2
\prod_{p\equiv1\ (4),\ p\ne b}(1-3z_p^2+2z_p^3)
\prod_{p\equiv3\ (4)}(1-z_p^2).
$$

$G_b$ 的系数 $g(d)$ 在 $\sigma>1/2$ 时满足 $\sum_d |g(d)|d^{-\sigma}<\infty$，而收敛乘积的各因子为正，故 $G_b(1)>0$。乘积 $\zeta L$ 的系数是 $r_2(n)/4$，其中 $r_2$ 计入顺序与正负号，统计两平方和表示。计算圆盘边界上的单位正方形，得到 $\sum_{n\le y}r_2(n)/4=(\pi/4)y+O(\sqrt y)$。与 $g$ 卷积时，圆盘误差至多是 $O(\sqrt X\sum_{d\le X}|g(d)|/\sqrt d)$，主项的尾部至多是 $O(X\sum_{d>X}|g(d)|/d)$。在 $1/2<\sigma<1$ 时两者都是 $O_{b,\sigma}(X^\sigma)$。所以 $A_b(X)=C_bX+O_{b,\varepsilon}(X^{1/2+\varepsilon})$，其中 $C_b=(\pi/4)G_b(1)>0$。由顶端区间所得的两个渐近端点之比是 $p_*/(p_*-1)$。[NIST《数字数学函数库》第 27.13 节，Jacobi 恒等式 (27.13.7)](https://dlmf.nist.gov/27.13.E7)

对任意固定基准 $b$，归一化宽度存在极限。取整数 $q>1$，将支撑限制到乘积带 $X/q<n\le X$，记其加权宽度为 $W_q(X)$。删去其余乘积至多损失权重 $A_b(X/q)$。保留的两个乘积若可相互整除，商就严格小于 $q$，所以它们中所有不小于 $q$ 的素因子都相同。按这些大素数的乘积 $m$ 分块，在块内写 $n=md$，其中 $d$ 遍历小于 $q$ 的允许素数的子集乘积。令 $g_q(t)$ 为满足 $t/q<d\le t$ 的反链最大权重，带内没有元素时取零。不同块的元素互不可比，故各块的最优权重相加。

$$
W_q(X)=\sum_m 2^{\omega(m)}g_q(X/m),\qquad
L_q=\lim_{X\to\infty}\frac{W_q(X)}{C_bX}
=\prod_{p<q,\ p\ \mathrm{eligible}}(1+2/p)^{-1}\sum_t\frac{\Delta g_q(t)}{t}.
$$

跳跃量之和只有有限项。把 $g_q$ 展为阈值示性函数之和，再应用排除小于 $q$ 的有限个允许素数后的高度计数，就得到此式。因此 $W(D_X)/(C_bX)$ 的下极限至少为 $L_q$，上极限至多为 $L_q+1/q$。因为 $q$ 可以任意大，极限 $\kappa_b$ 存在，且 $0\le\kappa_b-L_q\le1/q$。顶端带 $(X/p_*,X]$ 中的所有乘积互不可比，归一化权重趋于 $1-1/p_*$，所以极限为正。由精确反演范数，便有 $X d_b(X)\to2/(C_b\kappa_b)$。

对 $b=5$、$X\ge13$，写作 $M(X)=W(D_X)$，于是 $d_5(X)=2/M(X)$。令 $P$ 为小于 $q$ 的允许素数集，$B$ 为其子集乘积，$c(t)$ 为 $B\cap[1,t]$ 的不限区间加权宽度。根据反演范数定理，$c(t)$ 也是局部链范数至多为一时的最大反演质量范数。局部底元的值可自由选取，它对应于大素数部分为 $m$ 的块中的 $F(m)$。令 $g(t)=g_q(t)$ 为 $B\cap(t/q,t]$ 的加权宽度。带内反链给出下界，将全局反链限制到每个完整块则得到上界。因此 $\sum_m w(m)g(X/m)\le M(X)\le\sum_m w(m)c(X/m)$。上面的跳跃公式应用于任一阶梯函数 $h=g,c$，得到以 $C_5X$ 为单位的系数 $K\sum_v\Delta h(v)/v$，其中 $K=\prod_{p\in P}p/(p+2)$。$c$ 的断点在 $B$ 中，$g$ 的断点在 $B\cup qB$ 中，计算带内宽度时排除严格下边界 $t/q$。

| $P$ | $q$ | 由 $c$ 得到的上界系数 | 由 $g$ 得到的下界系数 | 端点之比 |
| --- | ---: | ---: | ---: | ---: |
| $13,17,29,37$ | 41 | $319108/344565$ | $2164/2337$ | $3270857/3270345$ |
| $13,17,29,37,41$ | 53 | $1524604/1646255$ | $13988/15105$ | $60603009/60599513$ |

在 $d_5=2/M$ 中取倒数，质量范数的上界系数进入距离的下界。在首个允许的三素数乘积处，四素数分块给出的上下界重合，得到 $M(6409)=1230$。在 $X=9061$ 处，该分块给出 $1728\le M(9061)\le1732$。全部 183 个可行素数对与不属于任何可行对的 500 个素数构成一条反链，其权重 $4\cdot183+2\cdot500=1732$ 恰好达到上界。[四素数枚举与有限上下界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7329584537) · [Loning，trureturing-experiments 中 `hurwitz-four-prime-cap.py` 的模块入口 `__main__`](https://github.com/the-omega-institute/trureturing-experiments/blob/9a475b187a6425b73788c081c4d9b3ecbf91ba0b/experiments/ch39-omega-research/replay/native-axis-order/hurwitz-four-prime-cap.py)

在带标号的五个坐标上，另一次有限枚举比较了局部反演范数与不加区间限制的最大反链权重。在含空下集的全部 7,581 个下集上二者相等，坐标置换下的 210 个代表覆盖了这 7,581 个下集。区间限制会改变这个有限问题的值。取 $t=11713$ 时，不限区间的反链权重和局部范数均为 40，而带区间限制的权重为 36。[五素数证明与精确系数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7329705241) · [Loning，trureturing-experiments 中 C++17 程序 `hurwitz-five-prime-cap.cpp` 的 `main` 入口](https://github.com/the-omega-institute/trureturing-experiments/blob/94609f50a9e496341fed76c5ae51edc64d875634/experiments/ch39-omega-research/replay/native-axis-order/hurwitz-five-prime-cap.cpp)

对 $b=5$，取 $q=97$，其下九个允许素数为 $13,17,29,37,41,53,61,73,89$。合并两组截点所得的 $B\cup97B$ 共有 1,024 个不同的值。计算局部加权宽度时，将每个支撑 $S$ 替换为 $2^{|S|}$ 个互不可比的副本，把每个真子面的所有副本置于较大面的所有副本之下。由 Dilworth 定理与二部图匹配，宽度是总权重减去最大匹配数。将相同副本压缩后，顶点容量为 $2^{|S|}$，严格包含关系对应容量充分大的边。所得 $\kappa_5$ 的精确区间端点为 $88731700/95812041$ 和 $9833118193676/10617727404375$。若改取 $q=90$，下端点为 $14359588/15505425$。[R. P. Dilworth，*A Decomposition Theorem for Partially Ordered Sets*（1950）](https://doi.org/10.2307/1969503) · [Loning，trureturing-experiments 中 C++17 程序 `hurwitz-antichain-width.cpp` 的 `main` 入口](https://github.com/the-omega-institute/trureturing-experiments/blob/f638cb55a4f51e622d6b7700a2f103c2112dd44f/experiments/ch39-omega-research/replay/native-axis-order/hurwitz-antichain-width.cpp)

### 高度规律以多快的速度趋近极限？ {#ou-hurwitz-height-rate-proof}

记 $W_b(X)=W(D_X)$、$K_b=C_b\kappa_b>0$。上文的两个极限都可用一个对素数分块截点一致的误差来估计。取整数 $q\ge2$，令 $E$ 为小于 $q$ 的允许素数集，写 $n=ms$，其中 $s$ 的素因子属于 $E$，$m$ 不含 $E$ 中的素因子。取 $t=X/m$，记 $h(t)$ 为 $s\le t$ 的完整局部宽度，$g(t)$ 为 $t/q<s\le t$ 的带内宽度。取 $H=g,h$ 得到的两个和 $S_H(X)=\sum_m w(m)H(X/m)$ 夹住 $W_b(X)$。将删去的元素放回一块，其宽度的增加量至多是这些元素的总权重。因此 $0\le S_h(X)-S_g(X)\le A_b(X/q)$。对每个固定的 $q$，极限系数 $k_H(q)=\lim_{Y\to\infty}S_H(Y)/Y$ 夹住 $K_b$，且相差至多 $C_b/q$。这对每个整数 $q$ 都成立。

令 $R_E(t)=\sum_{m\le t}w(m)$，其中 $m$ 遍历上述不含 $E$ 素因子的部分。其 Dirichlet 级数为 $\zeta(z)L(z,\chi_{-4})G_E(z)$。记 $v=p^{-z}$，则 $G_E$ 在 $2$ 处的因子为 $1-v$，在 $3\bmod4$ 素数处为 $1-v^2$，在 $b$ 与 $E$ 中素数处为 $(1-v)^2$，在其余分裂素数处为 $1-3v^2+2v^3$。写 $G_E(z)=\sum_n a_E(n)n^{-z}$。对 $3/4\le\sigma<1$，系数绝对值之和满足

$$
M_E(\sigma)=\sum_n |a_E(n)|n^{-\sigma}
\ll_b \prod_{p\in E}(1+p^{-\sigma})^2 .
$$

在 $2,b$ 之外，未排除的局部因子的绝对系数范数为 $1+O(p^{-3/2})$，故其乘积有一致上界。与前文的计数 $\sum_{j\le y}(1*\chi_{-4})(j)=(\pi/4)y+O(\sqrt y)$ 卷积。对 $t\ge1$，平方根误差与线性主项省略的尾部之和至多为常数倍的 $t^\sigma M_E(\sigma)$。这是因为 $d\le t$ 时有 $\sqrt{t/d}\le(t/d)^\sigma$，而 $d>t$ 时有 $t/d\le(t/d)^\sigma$。因此 $R_E(t)=C_Et+O_b(M_E(\sigma)t^\sigma)$，其中 $C_E=C_b\prod_{p\in E}(1+2/p)^{-1}$。对 $0<t<1$，有 $R_E(t)=0$ 且 $C_E\le C_b$，同一估计也成立。

加入或删去一个小素数乘积 $s$，局部宽度至多改变 $w(s)$。候选截点为 $s$ 与 $qs$。用三角不等式合计同一点的变化，得到 $\sum_u|\Delta H(u)|u^{-\sigma}\le 2\prod_{p\in E}(1+2p^{-\sigma})$。按有限个跳跃展开，有 $S_H(X)=\sum_u\Delta H(u)R_E(X/u)$，其线性系数为 $k_H(q)=C_E\sum_u\Delta H(u)/u$。代入 $R_E$ 的一致误差，再用两端极限系数的差界。令 $\ell=\log X$、$\delta=1-\sigma$，得到

$$
\left|W_b(X)/X-K_b\right|
\ll_b q^{-1}+\exp\!\left(-\delta\ell+4\sum_{p\in E}p^{-1+\delta}\right).
$$

令 $Q=\sqrt{\ell\log\ell/2}$、$q=\lfloor e^Q\rfloor$、$V=\log q$、$\delta=Q/\ell+1/Q$。当 $X$ 充分大时，$\sigma=1-\delta\ge3/4$，且 $T=\delta V=\tfrac12\log\ell+1+o(1)$。对 Chebyshev 素数计数估计 $\pi(y)\ll y/\log y$ 应用分部求和，得到

$$
\sum_{p<q}p^{-1+\delta}\ll e^T/V+
\int_{\log 2}^V e^{\delta v}\,\frac{dv}{v}
\ll \log V+e^T/T .
$$

在 $1/\delta$ 以下，被积函数至多为 $e/v$。在其上方令 $y=\delta v$ 并在 $T/2$ 处拆分，两段分别是 $O(e^{T/2}\log T)$ 和 $O(e^T/T)$。因此素数和为 $O(\log\ell+\sqrt{\ell}/\log\ell)=o(\ell/Q)$。由 $\delta\ell=Q+\ell/Q$ 及 $1/q=O(e^{-Q})$ 得 $W_b(X)/X=K_b+O_b(e^{-Q})$。再由 $K_b>0$ 和 $d_b(X)=2/W_b(X)$，$Xd_b(X)$ 以同一速率趋向 $2/K_b$。此宽度的最优误差以及能否节省一个固定幂次仍未确定。[高度收敛速率的推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7331646880)

取 $b=5$、$q=20$ 可以直接检验带的严格下边界。小素数乘积为 $1,13,17,221$。在 $X=4419.5$，下界之和、上界之和与真实宽度均为 $852$。到 $X=4420$ 时，条件 $X/q<s$ 从 $m=1$ 的块中删去 $s=221$。下界之和降至 $848$，上界之和与真实宽度仍为 $852$。

## 立方根项的留数与四次根误差的障碍 {#ou-hurwitz-height-heat-proof}

`MODEL / ARGUED` 对指数加权的高度计数，记 $\chi=\chi_{-4}$、$\beta(s)=L(s,\chi)$。本书引用的零点定位结论将 zeta 的非平凡零点及 Dirichlet $L$ 函数在开临界带内的零点置于直线 $\Re s=1/2$ 上，并给出 $\Re s>1/2$ 时的非消失性，其中主特征在 $s=1$ 处例外。这些输入在官方 Mathlib 后端的冻结登记列出 `Classical.choice`、`Quot.sound` 和 `propext`。下述分解与估计均为书面推导。[第 3.1 节的形式化输入](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [带量词的声明](https://github.com/the-omega-institute/trureturing/blob/93394d06a301dd998426a4ae852714d756ead3f8/D5/S3/Zeros/GRH/Statements.lean#L20) · [官方冻结登记](https://github.com/the-omega-institute/trureturing/blob/93394d06a301dd998426a4ae852714d756ead3f8/Golden/Frozen/state/D5/S3/Zeros/GRH.lean.json)

在 $\Re s>1$ 时，权重的 Dirichlet 级数为 $D(s)=\prod_{p\equiv1\ (4),\ p\ne5}(1+2p^{-s})$。写 $z=p^{-s}$，对这些素数取 $d_p(z)=1+2z$，其余素数取 $d_p(z)=1$。逐个比对 Euler 因子，得到

$$
D(s)=\frac{\zeta(s)\beta(s)\zeta(3s)\beta(3s)}{\zeta(2s)^2\beta(2s)}G(s),\qquad
G_p(s)=d_p(z)\frac{(1-z)(1-\chi(p)z)(1-z^3)(1-\chi(p)z^3)}{(1-z^2)^2(1-\chi(p)z^2)}.
$$

每个保留的分裂素数处有 $G_p=1+O(z^4)$，惰性素数处有 $G_p=(1-z^6)/(1-z^4)$，所列局部公式也包括 2 和 5。因此 $G=\prod_pG_p$ 在 $\Re s>1/4$ 内局部绝对收敛，在实数 $s>1/4$ 处为正。分母在此半平面没有零点。其 zeta 因子在 $s=1/2$ 处的极点使商为零。$D$ 在该半平面内的两个简单极点为 $1$ 和 $1/3$。用核 $e^{-x}$ 作 Mellin 反演，分别将它们的留数乘以 $\Gamma(1)=1$ 和 $\Gamma(1/3)$。首个留数是高度计数的 $C_5$，另一个系数为

$$
B_5=\frac{\Gamma(1/3)\zeta(1/3)\beta(1/3)\beta(1)G(1/3)}{3\zeta(2/3)^2\beta(2/3)}<0 .
$$

beta 的交错级数在这里的正实参数处给出正值，交错 eta 级数给出 $\zeta(1/3)<0$。分母中的 3 来自 $\zeta(3s)$ 的极点。将反演积分从 $\Re s>1$ 移至 $1/4<\sigma<1/3$ 的直线。在 $1/2$ 右侧的每个固定闭竖带上，当 $|t|$ 足够大时，zeta 和 beta 的倒数至多按多项式增长。以 $2+it$ 为圆心，在无零半平面内部的圆盘上取解析对数，由绝对收敛的 Euler 乘积确定中心值。多项式增长给出其实部的上界 $O(\log(2+|t|))$。在覆盖所需直线的较小同心圆盘上，Borel–Carathéodory 不等式给出解析对数的模的同阶上界，更靠右的部分直接用绝对收敛。由 $\Gamma$ 沿竖直方向的指数衰减，移线后积分为 $O_\sigma(X^\sigma)$。取 $\sigma$ 充分靠近 $1/4$ 即得余项估计。[平滑计数与双尺度预测](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-hurwitz-height-heat)

若要排除保留的分裂素数中的一个有限集合 $P$，先在 $G_p$ 的局部公式中对每个 $p\in P$ 置 $d_p(z)=1$，然后再移线。这样就在乘积中约去了被移除的 Euler 因子 $1+2p^{-s}$，包括它们的复零点。有限个改动后的因子都在 $\Re s>1/4$ 上全纯，因此同一移线估计适用于反演质量的有限分块上下界。写 $V_h(Y)=\sum_m a(m)h(Y/m)$，其中 $m$ 的素因子避开 $P$，$h$ 是高度证明里两个非零非负阶梯函数之一。在 $X^{-1}\int_0^\infty e^{-Y/X}V_h(Y)\,dY$ 中，对每个 $m$，函数在 $v$ 处的跳跃量 $\Delta h(v)$ 会在乘以 $a(m)$ 前贡献 $\Delta h(v)e^{-mv/X}$。因此在两个极点 $j\in\{1,1/3\}$ 处，完整计数的相应系数都要乘以

$$
\frac{\sum_v\Delta h(v)v^{-j}}{\prod_{p\in P}(1+2p^{-j})}.
$$

由分部求和，分子等于 $j\int_0^\infty h(t)t^{-j-1}\,dt>0$。两个五素数估计的指数平均都有负立方根项。两者的一次项系数不同，真最优值的次主项系数仍未确定。[有限分块估计](#ou-hurwitz-height-cap-proof)

要看四次根指数的障碍，先展开 $G_p$。在保留的分裂素数处，$z^4$ 的系数为 $-3$，惰性素数处则为 $+1$。提取 $\zeta(4s)^{-1}\beta(4s)^{-2}$ 后，这些四次项消去，除有限个素数外，剩余因子为 $1+O(p^{-5s})$，乘积在 $\Re s>1/5$ 内局部绝对收敛。固定非实 zeta 零点 $\rho$，取 $s_0=\rho/2$，于是 $\Re s_0=1/4$。由开临界带的零点定位，$s_0$ 和 $3s_0$ 处的 zeta、beta 因子都非零。$4s_0$ 位于 $\Re s=1$ 的非实部分，该处的因子也非零。其余有限与一般局部因子在 $s_0$ 处同样非零，特别是 $1+2p^{-s_0}=0$ 将要求 $p^{1/4}=2$，即 $p=16$。因而绝对收敛的剩余乘积在此处非零。$\zeta(2s)$ 的零点使 $\Gamma(s)D(s)$ 在 $s_0$ 处有至少二阶的极点。

当 $\Re s>1$ 时，Mellin 变换 $\int_0^\infty S(X)X^{-s-1}\,dX$ 等于 $\Gamma(s)D(s)$。由于指数衰减，$X<1$ 的积分为整函数。对 $X\ge1$，两个显式幂项的积分延拓为在 $s_0$ 处正则的有理函数。若剩余误差的上界为 $O(X^{1/4})$，将 $s=s_0+\delta$ 代入它的变换并令实数 $\delta\downarrow0$，增长至多为 $O(1/\delta)$。这与至少二阶的极点矛盾。[完整推导与 Euler 因子](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7329942427)

## 删除正交接点时的有符号投影回路 {#ou-projector-cycle-right-join-coarsening}

取至少三个单位射线组成有序回路，令 $P_j=q_jq_j^{\mathsf T}$，迹是相邻提升重叠的循环乘积，包含闭合一边。假设各重叠非零。记 $\tau=\operatorname{tr}(P_0\cdots P_{n-1})$，以 $\tau_{\setminus i}$ 表示删除 $P_i$ 后的迹。第二个等号要求两条相接弧段的角长均在 $(0,\pi/2)$。约去未受影响的边因子得

$$
\frac{\tau_{\setminus i}}{\tau}
=\frac{q_{i-1}\cdot q_{i+1}}{(q_{i-1}\cdot q_i)(q_i\cdot q_{i+1})}
=1-\tan\alpha_i\,\tan\beta_i\,t_i .
$$

最后一个式子对与 $q_i$ 重叠为正的两个相邻提升使用急角 $\alpha_i,\beta_i$。$t_i$ 是前向到达和出发单位切向的点积。写成 $q_{i-1}=\cos\alpha_i\,q_i-\sin\alpha_i\,u$、$q_{i+1}=\cos\beta_i\,q_i+\sin\beta_i\,v$，可知端点点积为 $\cos\alpha_i\cos\beta_i-\sin\alpha_i\sin\beta_i\,u\cdot v$。两个角均为正时，删除单个顶点保持有符号迹，当且仅当该接点正交。若其中一个角为零，删除仍保持有符号迹，但该边的单位切向无定义。

若删除多个互不相邻的顶点，总因子是各局部因子的乘积。若各接点正交，因子均为一。非零缺陷也可在乘积中恰好补偿。例如取 $q_0\cdot q_2=1/2$，令 $q_1$ 与 $q_0,q_2$ 的重叠均为 $\sqrt{2/5}$，令 $q_3$ 与两者的重叠均为 $\sqrt{5/8}$。两个平方重叠均低于平分方向的平方读数 $3/4$，所以都能在单位球面实现。删除 $q_1,q_3$ 的两个因子分别为 $5/4$ 和 $4/5$。回路迹相同，但两个被删除的接点均有非零缺陷。

范数十一的原生轨道有一个精确的八段负提升回路，相邻重叠交替为 $1/2$ 和 $7/11$。在相干提升中，所有跨两边重叠为乘积 $7/22$。细回路和两种隔点四顶点回路的有符号迹均为 $-(7/22)^4=-2401/234256$。 平方范数 $44$ 的带符号整数提升依次为 $(2,2,6,0)$、$(5,-3,3,-1)$、$(1,-3,3,-5)$、$(0,-6,-2,-2)$、$(0,-6,2,2)$、$(1,-3,-3,5)$、$(5,-3,-3,1)$、$(2,2,-6,0)$ 和 $(-2,-2,-6,0)$。八段双地址词依执行顺序为 $(1,15015),(3,66),(3,30030),(1,33),(6,10010),(1,55),(2,5005),(2,110)$。地址沿用[《量子几何》§38.18](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates) 的六素数约定。

对角长已定的单点删除，读出比值的误差 $\delta$ 使 $t_i$ 的误差至多为 $\delta/(\tan\alpha_i\tan\beta_i)$。由[临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，正高零点可写为 $1/2+i\gamma$。若两个角取自同一零点的 Cayley 标定，则反演因子渐近于 $\gamma^2$。同角的 $O(\gamma)$ 段回路满足 $|\tau|=(\cos\alpha_i)^n\to1$，所以有符号迹保持一阶量级时，局部反演仍会放大误差。

若要辨别多个局部缺陷，在各标记接点设 $\lambda_i=\tan\alpha_i\tan\beta_i\in(0,1)$，并要求各标记点的三顶点邻域两两无公共顶点。对子集 $S$ 的删除读数取正比值的实对数，得到 $\sum_{i\in S}\log(1-\lambda_i t_i)$。固定各删除子集后，线性系统的矩阵就是子集关联的零一矩阵。在指定角小于 $\pi/4$ 时，各局部缺陷可独立变化。以同一点作为每个标记接点，独立选择两条切向并按指定角放置两邻点。各三点块可用急边连接，因为桥接端点距公共中心均小于 $\pi/4$。在此制备族上，仅从比值辨别全部缺陷当且仅当矩阵列满秩。逐点读出达到由此得到的最小读数，即每个标记接点一个。
